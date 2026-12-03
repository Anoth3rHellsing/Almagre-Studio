"""Exportador · el motor: película HTML (motor Escenarios) → MP4, por bloques que se pueden reanudar.

Como herramientas/video.py, no graba la pantalla: dibuja cada fotograma a su tiempo exacto con drawFrame(t) y renderiza el
sonido sin conexión con __renderSong. La diferencia es cómo reparte el trabajo:
  · la imagen va en bloques de 30 s; cada bloque es su propio MP4 y se marca hecho (.ok) al cerrarse bien;
  · varios navegadores toman bloques de una misma cola (el que acaba antes coge el siguiente: nadie se queda esperando);
  · el sonido va en tramos de 30 s, cada uno guardado en disco con su .ok;
  · todo vive en «<salida>.partes/» junto al vídeo: si se corta (se cierra la ventana, se apaga el ordenador, se acaba la
    memoria), al volver a exportar con los mismos ajustes se rehace solo lo que faltaba;
  · al final une los bloques sin recodificar, comprueba que están todos los fotogramas y mide el volumen (LUFS y pico real).
Lo usa exportador.py; también se puede llamar solo:  python motor.py pelicula.html salida.mp4 [--fps 60] [--w 1920 --h 1080]"""
import asyncio, base64, collections, json, os, pathlib, re, shutil, struct, subprocess, sys, tempfile, threading, time

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.normpath(os.path.join(AQUI, '..', 'herramientas')))
import video as V   # noqa: E402  (open_film, compatible, es_vertical, ffmpeg_exe…: lo que ya funciona se reutiliza)

BLOQUE_S = 30.0                                   # segundos de vídeo por bloque (como mucho; en tramos cortos, menos: ver bloque_s)
LOTE = 6                                          # fotogramas por viaje al navegador
SR = 48000
SEG_AUDIO, PRE_AUDIO, XF_AUDIO = V.SEG_AUDIO, V.PRE_AUDIO, V.XF_AUDIO
NOWIN = V.NOWIN
CALIDADES = {'maxima': 14, 'alta': 18, 'equilibrada': 21, 'ligera': 24}   # CRF de x264


class Detenido(Exception): pass


# ---------------------------------------------------------------- la gráfica
# Codificar con la gráfica (NVENC, AMF, Quick Sync, VideoToolbox) quita a la CPU todo el trabajo de x264, y esos núcleos
# quedan para los navegadores que dibujan. Dibujar con la gráfica (Chromium con aceleración) es aparte y experimental:
# cada fotograma hay que leerlo de vuelta de la gráfica, así que en unas películas gana y en otras no. «Probar la gráfica» lo mide.
HW = [('h264_nvenc', 'NVIDIA (NVENC)', 5), ('h264_amf', 'AMD (AMF)', 3), ('h264_qsv', 'Intel (Quick Sync)', 3), ('h264_videotoolbox', 'Apple (VideoToolbox)', 3)]
NOMBRES_COD = dict([('libx264', 'Procesador (x264)')] + [(c, n) for c, n, _s in HW])
SESIONES = {c: s for c, _n, s in HW}


def args_codificador(cod, calidad='alta', preset='medium'):
    """Los argumentos de ffmpeg de cada codificador, con la calidad equivalente al CRF de x264 de cada nivel."""
    crf = CALIDADES.get(calidad, 18)
    if cod == 'h264_nvenc':
        return ['-c:v', 'h264_nvenc', '-preset', {'veryfast': 'p3', 'medium': 'p5', 'slow': 'p7'}.get(preset, 'p5'), '-tune', 'hq', '-rc', 'vbr', '-cq', str(crf + 1), '-b:v', '0',
                '-spatial-aq', '1', '-temporal-aq', '1', '-rc-lookahead', '20', '-bf', '3', '-profile:v', 'high', '-pix_fmt', 'yuv420p']
    if cod == 'h264_amf':
        q = crf + 1
        return ['-c:v', 'h264_amf', '-quality', {'veryfast': 'speed', 'medium': 'balanced', 'slow': 'quality'}.get(preset, 'balanced'), '-rc', 'cqp',
                '-qp_i', str(q), '-qp_p', str(q + 2), '-qp_b', str(q + 4), '-profile:v', 'high', '-pix_fmt', 'yuv420p']
    if cod == 'h264_qsv':
        return ['-c:v', 'h264_qsv', '-preset', {'veryfast': 'veryfast', 'medium': 'medium', 'slow': 'slower'}.get(preset, 'medium'), '-global_quality', str(crf + 2),
                '-profile:v', 'high', '-pix_fmt', 'nv12']
    if cod == 'h264_videotoolbox':
        return ['-c:v', 'h264_videotoolbox', '-q:v', str({14: 80, 18: 68, 21: 58, 24: 48}.get(crf, 68)), '-allow_sw', '0', '-profile:v', 'high', '-pix_fmt', 'yuv420p']
    return ['-c:v', 'libx264', '-preset', preset, '-crf', str(crf), '-pix_fmt', 'yuv420p']


def probar_codificador(ff, cod, w=1920, h=1080, fps=60, calidad='alta', preset='medium'):
    """(funciona, error): codifica unos fotogramas de verdad con ese codificador y esos ajustes (que esté en la lista de ffmpeg
    no basta: puede faltar el controlador, la gráfica o la sesión)."""
    n = 6; cmd = [ff, '-hide_banner', '-nostdin', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', '%dx%d' % (w, h), '-r', str(fps), '-i', '-',
                  *args_codificador(cod, calidad, preset), '-f', 'null', '-']
    try:
        r = subprocess.run(cmd, input=bytes(w * h * 3 // 2) * n, capture_output=True, timeout=90, **NOWIN)
        return r.returncode == 0, r.stderr.decode('utf-8', 'replace').strip()[-400:]
    except Exception as e: return False, str(e)


_HW_CACHE = {}
def codificadores_graficos(ff=None):
    """Los codificadores de la gráfica que funcionan en este ordenador: [{'id', 'nombre'}] (se mira una vez)."""
    ff = ff or V.ffmpeg_exe()
    if not ff: return []
    if ff in _HW_CACHE: return _HW_CACHE[ff]
    try: lista = subprocess.run([ff, '-hide_banner', '-encoders'], capture_output=True, text=True, errors='replace', timeout=30, **NOWIN).stdout
    except Exception: lista = ''
    ok = [{'id': c, 'nombre': n} for c, n, _s in HW if re.search(r'\b%s\b' % c, lista) and probar_codificador(ff, c)[0]]
    _HW_CACHE[ff] = ok; return ok


def flags_gpu():
    """Chromium con la gráfica (sin ventana, Chromium suele dibujar con SwiftShader, que es la CPU)."""
    f = ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--enable-accelerated-2d-canvas', '--enable-zero-copy']
    if sys.platform == 'win32': f.append('--use-angle=d3d11')
    elif sys.platform == 'darwin': f.append('--use-angle=metal')
    return f


RENDERER_JS = '''() => { try { const g = document.createElement('canvas').getContext('webgl'); const e = g && g.getExtension('WEBGL_debug_renderer_info');
  return g ? (e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER)) : 'sin WebGL'; } catch (x) { return 'desconocido'; } }'''
def es_software(renderer): return not renderer or any(k in renderer.lower() for k in ('swiftshader', 'llvmpipe', 'software', 'basic render', 'sin webgl'))


# ---------------------------------------------------------------- el sistema
def memoria():
    """(total, disponible) en MB, o (None, None) si no se sabe."""
    try:
        if sys.platform.startswith('linux'):
            d = {}
            for ln in open('/proc/meminfo'):
                k, v = ln.split(':', 1); d[k] = int(v.split()[0]) // 1024
            return d.get('MemTotal'), d.get('MemAvailable', d.get('MemFree'))
        if sys.platform == 'win32':
            import ctypes
            class MS(ctypes.Structure):
                _fields_ = [('dwLength', ctypes.c_ulong), ('dwMemoryLoad', ctypes.c_ulong), ('ullTotalPhys', ctypes.c_ulonglong), ('ullAvailPhys', ctypes.c_ulonglong),
                            ('ullTotalPageFile', ctypes.c_ulonglong), ('ullAvailPageFile', ctypes.c_ulonglong), ('ullTotalVirtual', ctypes.c_ulonglong),
                            ('ullAvailVirtual', ctypes.c_ulonglong), ('ullAvailExtendedVirtual', ctypes.c_ulonglong)]
            m = MS(); m.dwLength = ctypes.sizeof(MS); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
            return m.ullTotalPhys // 2 ** 20, m.ullAvailPhys // 2 ** 20
        if sys.platform == 'darwin':
            tot = int(subprocess.run(['sysctl', '-n', 'hw.memsize'], capture_output=True, text=True).stdout) // 2 ** 20
            vm = subprocess.run(['vm_stat'], capture_output=True, text=True).stdout; ps = 4096; pag = 0
            for ln in vm.splitlines():
                if 'page size of' in ln: ps = int(ln.split('page size of')[1].split()[0])
                if any(ln.startswith(k) for k in ('Pages free', 'Pages inactive', 'Pages speculative', 'Pages purgeable')): pag += int(ln.split(':')[1].strip(' .'))
            return tot, pag * ps // 2 ** 20
    except Exception: pass
    return None, None


def memoria_por_pagina(src):
    """Lo que ocupa una película abierta en un navegador (MB), estimado por el tamaño del HTML: los decorados se pintan al cargar.
    Medido: Alta voz (10,5 MB de HTML) ≈ 3,2 GB por página."""
    try: mb = os.path.getsize(src) / 2 ** 20
    except OSError: mb = 5
    return int(600 + 250 * mb)


def navegadores_auto(src, sonido=True):
    """Cuántos navegadores de imagen en paralelo caben: núcleos − 1 (el sonido y ffmpeg también trabajan) y la memoria libre."""
    cpus = os.cpu_count() or 2; _tot, libre = memoria(); pp = memoria_por_pagina(src)
    j = max(1, min(6, cpus - 1))
    if libre: j = max(1, min(j, int((libre - 1500 - (pp if sonido else 0)) / pp)))
    return j


def buscar_chromium(extra=None):
    """El Chromium de Playwright (o el que se indique): ruta al ejecutable, o None."""
    cands = [extra, os.environ.get('CHROME')]
    raices = [os.environ.get('PLAYWRIGHT_BROWSERS_PATH'), os.path.expanduser('~/.cache/ms-playwright'), os.path.expanduser('~/Library/Caches/ms-playwright'),
              os.path.join(os.environ.get('LOCALAPPDATA', ''), 'ms-playwright') if os.environ.get('LOCALAPPDATA') else None, '/opt/pw-browsers']
    subs = ['chrome-linux64/chrome', 'chrome-linux/chrome', 'chrome-win64/chrome.exe', 'chrome-win/chrome.exe',
            'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', 'chrome-mac/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
            'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-mac-arm64/Chromium.app/Contents/MacOS/Chromium']
    for r in raices:
        if r and os.path.isdir(r):
            for d in sorted((d for d in os.listdir(r) if d.startswith('chromium-') or d == 'chromium'), reverse=True):
                cands += [os.path.join(r, d, s) for s in subs]
    for c in cands:
        if c and os.path.isfile(c): return c
    return None


async def lanzar(p, chrome=None, gpu=False):
    """Chromium sin ventana: el de Playwright si está bien instalado; si no, el que se encuentre. Con gpu, con la gráfica
    (y, si están, Chrome o Edge del sistema, que la aprovechan mejor que el Chromium de pruebas)."""
    args = V.LAUNCH + (flags_gpu() if gpu else [])
    if gpu and not chrome:
        for canal in ('chrome', 'msedge'):
            try: return await p.chromium.launch(channel=canal, args=args)
            except Exception: pass
    if not chrome:
        try: return await p.chromium.launch(args=args)
        except Exception: pass
    c = buscar_chromium(chrome)
    if not c: raise RuntimeError('No encuentro Chromium: pulsa «Instalar lo necesario» (o: python -m playwright install chromium)')
    return await p.chromium.launch(executable_path=c, args=args)


def bloque_s(dur):
    """Segundos por bloque: 30 en películas largas; en tramos cortos, bloques más pequeños (10 s como mínimo) para que trabajen
    varios navegadores a la vez. Depende solo de la duración, así que al reanudar sale el mismo reparto."""
    return round(min(BLOQUE_S, max(10.0, dur / 8)) * 2) / 2


def url(src): return pathlib.Path(src).resolve().as_uri()


def huella(src):
    st = os.stat(src); return '%d-%d' % (st.st_size, int(st.st_mtime))


def hms(s):
    s = int(round(max(0, s))); return '%d:%02d:%02d' % (s // 3600, s % 3600 // 60, s % 60) if s >= 3600 else '%d:%02d' % (s // 60, s % 60)


# ---------------------------------------------------------------- el inspector (información y fotogramas sueltos para la interfaz)
class Inspector:
    """Una película abierta en un navegador pequeño, para leer su duración y capítulos y dibujar fotogramas de muestra."""
    def __init__(self, motor): self.m, self.pg, self.clave, self.lock = motor, None, None, asyncio.Lock()

    async def _abrir(self, src, w, h):
        clave = (src, huella(src), w, h)
        if self.clave == clave and self.pg and not self.pg.is_closed(): return self.pg
        await self.cerrar()
        b = await self.m.navegador()
        self.pg, _errs = await V.open_film(b, url(src), w, h); self.clave = clave
        return self.pg

    async def info(self, src):
        async with self.lock:
            c = V.compatible(src)
            if c == 'no': return {'compatible': 'no'}
            pg = await self._abrir(src, 960, 540)
            d = await pg.evaluate('''() => ({ dur: FILM.DUR, titulo: document.title, capitulos: FILM.CHAPTERS || [],
                sonido: typeof window.__renderSong === 'function' })''')
            d.update(compatible=c, vertical=V.es_vertical(src)); return d

    async def fotograma(self, src, t, vertical_pedido=False):
        """JPEG de un instante. Si la película es horizontal y se pide en vertical, la cámara se reencuadra como en la exportación."""
        async with self.lock:
            v = V.es_vertical(src) or vertical_pedido
            pg = await self._abrir(src, 540 if v else 960, 960 if v else 540)
            b64 = await pg.evaluate('t => { window.__seek(t); return cv.toDataURL("image/jpeg", .82).slice(23); }', float(t))
            return base64.b64decode(b64)

    async def cerrar(self):
        if self.pg:
            try: await self.pg.close()
            except Exception: pass
        self.pg, self.clave = None, None


# ---------------------------------------------------------------- un trabajo de exportación
class Trabajo:
    """Lo que hay que exportar y cómo va. exportador.py lo guarda en la cola (a_dict / de_dict) y lee su estado."""
    CAMPOS = ('id', 'src', 'out', 'w', 'h', 'fps', 'calidad', 'preset', 'audio', 'abr', 'desde', 'hasta', 'fundido', 'navegadores', 'transferencia',
              'codificador', 'dibujo', 'codec_usado', 'nombre', 'estado', 'error', 'informe', 'creado', 'segundos', 'hechos', 'total')

    def __init__(self, **kw):
        self.id = kw.get('id') or '%x' % int(time.time() * 1000)
        self.src, self.out = os.path.abspath(kw['src']), os.path.abspath(kw['out'])
        self.w, self.h, self.fps = int(kw.get('w', 1920)), int(kw.get('h', 1080)), int(kw.get('fps', 60))
        self.calidad, self.preset = kw.get('calidad', 'alta'), kw.get('preset', 'medium')
        self.audio, self.abr = bool(kw.get('audio', True)), int(kw.get('abr', 256))
        self.desde, self.hasta = float(kw.get('desde') or 0), (float(kw['hasta']) if kw.get('hasta') not in (None, '') else None)
        self.fundido = bool(kw.get('fundido', True)); self.navegadores = kw.get('navegadores') or 'auto'
        self.codificador = kw.get('codificador') or 'auto'          # 'auto' (la gráfica si hay), 'cpu' o un codificador de HW
        self.dibujo = kw.get('dibujo') or 'cpu'                     # 'cpu' o 'grafica' (Chromium con aceleración)
        self.codec_usado = kw.get('codec_usado')
        self.cod, self.sem = 'libx264', None                        # en vivo: el codificador elegido y el límite de sesiones de la gráfica
        self.transferencia = kw.get('transferencia', 'jpeg'); self.nombre = kw.get('nombre') or os.path.basename(self.out)
        self.estado, self.error, self.informe = kw.get('estado', 'en_cola'), kw.get('error'), kw.get('informe')
        self.creado = kw.get('creado') or time.time(); self.segundos = float(kw.get('segundos') or 0)   # trabajo acumulado (sin pausas)
        self.hechos, self.total = int(kw.get('hechos') or 0), int(kw.get('total') or 0)
        # en vivo (no se guarda)
        self.etapa, self.audio_hecho, self.audio_total, self.fps_medio, self.eta = '', 0, 0, None, None
        self.vista, self.vista_t, self.vista_png, self.log = None, 0, False, collections.deque(maxlen=400)
        self.meta = kw.get('meta')   # {dur, sonido, titulo} si la interfaz ya los leyó (ahorra abrir la película una vez más)
        self.t_audio = collections.deque(maxlen=8)
        self.continuar = None; self.parar = False; self.descartar = False   # continuar: asyncio.Event, se crea en el bucle del motor al exportar
        self.muestras = collections.deque(maxlen=120); self.t_tramo = None; self.navs = 0; self.bloques = (0, 0); self.h0 = 0

    def a_dict(self): return {k: getattr(self, k) for k in self.CAMPOS}

    @property
    def carpeta(self): return self.out + '.partes'

    def anota(self, txt):
        ln = time.strftime('%H:%M:%S ') + txt; self.log.append(ln)
        try:
            if os.path.isdir(self.carpeta):
                with open(os.path.join(self.carpeta, 'registro.txt'), 'a', encoding='utf-8') as f: f.write(ln + '\n')
        except OSError: pass

    def vivo(self):
        """Lo que la interfaz necesita ver mientras trabaja."""
        return {'etapa': self.etapa, 'hechos': self.hechos, 'total': self.total, 'audio': [self.audio_hecho, self.audio_total], 'fps': self.fps_medio,
                'eta': self.eta, 'segundos': self.segundos + (time.time() - self.t_tramo if self.t_tramo else 0), 'pausado': bool(self.continuar and not self.continuar.is_set()),
                'navegadores': self.navs, 'bloques': list(self.bloques), 'vista_t': self.vista_t, 'log': list(self.log)[-60:]}

    # --- control (desde la interfaz, a través del bucle del motor)
    def pausar(self):
        if self.continuar and self.continuar.is_set(): self.continuar.clear(); self._cierra_tramo(); self.anota('en pausa')
    def reanudar(self):
        if self.continuar and not self.continuar.is_set(): self.continuar.set(); self.t_tramo = time.time(); self.anota('sigue')
    def detener(self, descartar=False):
        self.parar = True; self.descartar = descartar
        if self.continuar: self.continuar.set()
    def _cierra_tramo(self):
        if self.t_tramo: self.segundos += time.time() - self.t_tramo; self.t_tramo = None

    async def _espera(self):
        if self.continuar and not self.continuar.is_set():
            await self.continuar.wait()
        if self.parar: raise Detenido()

    def _velocidad(self):
        """Fotogramas por segundo de los últimos 45 s y lo que queda: lo que tarde más, la imagen o el sonido."""
        now = time.time()
        if self.hechos <= self.h0: self.muestras.clear(); return   # aún abriendo navegadores: no hay velocidad que medir
        self.muestras.append((now, self.hechos))
        while len(self.muestras) > 2 and now - self.muestras[0][0] > 45: self.muestras.popleft()
        if len(self.muestras) >= 2 and now - self.muestras[0][0] > 4:
            df = self.hechos - self.muestras[0][1]
            if df > 0: self.fps_medio = df / (now - self.muestras[0][0])
        eta_v = (self.total - self.hechos) / self.fps_medio if self.fps_medio else None
        eta_a = None
        if self.audio_total and self.audio_hecho < self.audio_total and len(self.t_audio) >= 2:
            eta_a = (self.audio_total - self.audio_hecho) * (self.t_audio[-1] - self.t_audio[0]) / (len(self.t_audio) - 1)
        if self.total and self.hechos >= self.total and self.audio_hecho < self.audio_total: self.etapa = 'Terminando el sonido'
        ts = [x for x in (eta_v if self.hechos < self.total else 0, eta_a) if x is not None]
        self.eta = max(ts) if ts else None


def progreso_guardado(tr):
    """Fotogramas ya hechos de un trabajo cortado, según los bloques terminados de su carpeta (cada .ok guarda «desde hasta»)."""
    n = 0
    try:
        for f in os.listdir(tr.carpeta):
            if f.endswith('.mp4.ok'):
                a, b = open(os.path.join(tr.carpeta, f)).read().split()[:2]; n += int(b) - int(a)
    except (OSError, ValueError): pass
    return n


# ---------------------------------------------------------------- el motor
class Motor:
    """Un bucle asyncio en su propio hilo con un navegador compartido (inspector) y las exportaciones."""
    def __init__(self, chrome=None, al_terminar=None):
        self.chrome, self.al_terminar = chrome, al_terminar
        self.loop = asyncio.new_event_loop(); self._pw = self._b = None; self._b_gpu = False; self.insp = None; self.activo = None; self.probando = False
        self.hilo = threading.Thread(target=self._corre, daemon=True); self.hilo.start()

    def _corre(self):
        asyncio.set_event_loop(self.loop); self.insp = Inspector(self); self.loop.run_forever()

    def llama(self, coro, espera=None):
        """Lanza una corrutina en el bucle del motor; con espera (s), devuelve su resultado."""
        f = asyncio.run_coroutine_threadsafe(coro, self.loop)
        return f.result(espera) if espera else f

    def en_bucle(self, fn, *a): self.loop.call_soon_threadsafe(fn, *a)

    async def navegador(self, gpu=None):
        """El navegador compartido. gpu None: el que haya; True/False: con o sin la gráfica (si no es así, se relanza)."""
        if self._b and self._b.is_connected() and (gpu is None or gpu == self._b_gpu): return self._b
        if self._b:
            await self.insp.cerrar()
            try: await self._b.close()
            except Exception: pass
            self._b = None
        from playwright.async_api import async_playwright
        if not self._pw: self._pw = await async_playwright().start()
        self._b = await lanzar(self._pw, self.chrome, bool(gpu)); self._b_gpu = bool(gpu); return self._b

    async def cerrar(self):
        await self.insp.cerrar()
        try:
            if self._b: await self._b.close()
            if self._pw: await self._pw.stop()
        except Exception: pass
        self._b = self._pw = None

    # ------------------------------------------------ exportar
    async def exportar(self, tr: Trabajo):
        """Hace (o termina) un trabajo. Deja tr.estado en 'hecho', 'detenido' o 'error'."""
        self.activo = tr; tr.parar = tr.descartar = False; tr.continuar = asyncio.Event(); tr.continuar.set(); tr.error = None; tr.t_tramo = time.time(); tr.muestras.clear(); tr.fps_medio = tr.eta = None
        ff = V.ffmpeg_exe()
        try:
            if not ff: raise RuntimeError('Falta ffmpeg: pulsa «Instalar lo necesario»')
            await self.insp.cerrar()                     # la memoria, para los navegadores de la exportación
            tr.estado, tr.etapa = 'preparando', 'Abriendo la película'
            os.makedirs(tr.carpeta, exist_ok=True); tr.anota('exportando %s → %s' % (tr.src, tr.out))
            libre_gb = shutil.disk_usage(tr.carpeta).free / 1e9
            if libre_gb < 4: tr.anota('aviso: quedan %.1f GB libres en el disco; una película larga a 1080p60 necesita unas dos veces su tamaño mientras se exporta' % libre_gb)
            b = await self.navegador(gpu=tr.dibujo == 'grafica')
            if tr.dibujo == 'grafica':
                pg, _e = await V.open_film(b, url(tr.src), 320, 180); rnd = await pg.evaluate(RENDERER_JS); await pg.close()
                tr.anota('dibujo con la gráfica: %s%s' % (rnd, ' (¡ojo!: es por software, no se nota la gráfica)' if es_software(rnd) else ''))
            await self._elige_codificador(tr, ff)
            if tr.meta and tr.meta.get('huella') == huella(tr.src): dur_film, tiene_son, titulo = tr.meta['dur'], tr.meta['sonido'], tr.meta['titulo']
            else:
                pg, _e = await V.open_film(b, url(tr.src), 320, 180)
                dur_film, tiene_son, titulo = await pg.evaluate('[FILM.DUR, typeof window.__renderSong === "function", document.title]'); await pg.close()
            desde = max(0.0, min(tr.desde, dur_film)); hasta = min(tr.hasta if tr.hasta else dur_film, dur_film)
            if hasta - desde < .1: raise RuntimeError('El tramo está vacío (%.2f–%.2f s)' % (desde, hasta))
            dur = hasta - desde; nf = int(round(dur * tr.fps)); tr.total = nf; sonido = tr.audio and tiene_son
            if tr.audio and not tiene_son: tr.anota('esta película no tiene sonido sin conexión: el vídeo sale mudo')
            plan = {'src': os.path.abspath(tr.src), 'huella': huella(tr.src), 'w': tr.w, 'h': tr.h, 'fps': tr.fps, 'crf': CALIDADES.get(tr.calidad, 18),
                    'preset': tr.preset, 'desde': desde, 'hasta': hasta, 'transferencia': tr.transferencia, 'bloque': bloque_s(dur), 'sonido': sonido, 'version': 1}
            if tr.cod != 'libx264': plan['codec'] = tr.cod   # los bloques se unen sin recodificar: todos con el mismo codificador
            pp = os.path.join(tr.carpeta, 'plan.json')
            viejo = json.load(open(pp, encoding='utf-8')) if os.path.exists(pp) else None
            if viejo and viejo != plan:
                tr.anota('los ajustes o la película cambiaron desde el intento anterior: se empieza de cero')
                for f in os.listdir(tr.carpeta):
                    if f != 'registro.txt': os.remove(os.path.join(tr.carpeta, f))
            json.dump(plan, open(pp, 'w', encoding='utf-8'), indent=1)
            fb = int(round(bloque_s(dur) * tr.fps)); bloques = [(i, k, min(nf, k + fb)) for i, k in enumerate(range(0, nf, fb))]
            hechos = [bl for bl in bloques if os.path.exists(self._bloque(tr, bl[0]) + '.ok')]
            tr.hechos = sum(k1 - k0 for _, k0, k1 in hechos); tr.bloques = (len(hechos), len(bloques))
            tr.h0 = tr.hechos
            if hechos: tr.anota('reanudando: %d de %d bloques ya estaban hechos (%d %%)' % (len(hechos), len(bloques), 100 * tr.hechos / nf))
            pend = collections.deque(bl for bl in bloques if bl not in hechos)
            # cuántos navegadores
            j = navegadores_auto(tr.src, sonido) if tr.navegadores == 'auto' else int(tr.navegadores)
            j = max(1, min(j, len(pend))) if pend else 0
            tr.estado, tr.etapa = 'renderizando', 'Imagen y sonido'
            tr.anota('%d fotogramas %d×%d a %d fps · %d bloques pendientes · %d navegador%s de imagen%s' % (nf, tr.w, tr.h, tr.fps, len(pend), j, 'es' if j != 1 else '', ' + 1 de sonido' if sonido else ''))
            tareas = [asyncio.create_task(self._trabajador(tr, b, ff, pend, n, desde)) for n in range(j)]
            if sonido: tareas.append(asyncio.create_task(self._sonido(tr, b, desde, hasta)))
            tic = asyncio.create_task(self._reloj(tr))
            try:
                res = await asyncio.gather(*tareas, return_exceptions=True)
            finally: tic.cancel()
            for r in res:
                if isinstance(r, Detenido) or tr.parar: raise Detenido()
            errs = [r for r in res if isinstance(r, Exception)]
            if errs: raise errs[0]
            if any(not os.path.exists(self._bloque(tr, i) + '.ok') for i, _a, _b in bloques): raise RuntimeError('faltan bloques de imagen tras renderizar')
            # unir
            tr.estado, tr.etapa = 'uniendo', 'Uniendo imagen y sonido'; await tr._espera()
            await self._unir(tr, ff, bloques, sonido, dur, titulo)
            # comprobar
            tr.estado, tr.etapa = 'comprobando', 'Comprobando fotogramas y volumen'
            tr.informe = await asyncio.to_thread(comprobar, tr.out, nf, tr.fps, ff)
            tr._cierra_tramo(); tr.informe['segundos'] = tr.segundos; tr.informe['fps_render'] = nf / tr.segundos if tr.segundos else None
            tr.anota('listo: %s · %s fotogramas · %.0f MB%s' % (tr.out, tr.informe.get('fotogramas'), tr.informe.get('mb', 0),
                                                                  (' · %.1f LUFS · pico %.1f dBTP' % (tr.informe['lufs'], tr.informe['pico'])) if tr.informe.get('lufs') is not None else ''))
            shutil.rmtree(tr.carpeta, ignore_errors=True)
            tr.estado, tr.etapa, tr.eta = 'hecho', 'Listo', 0
        except Detenido:
            tr._cierra_tramo()
            if tr.descartar: shutil.rmtree(tr.carpeta, ignore_errors=True); tr.hechos = 0; tr.estado, tr.etapa = 'descartado', 'Descartado'
            else: tr.estado, tr.etapa = 'detenido', 'Detenido: se puede reanudar'; tr.anota('detenido; lo hecho se conserva en %s' % tr.carpeta)
        except Exception as e:
            tr._cierra_tramo(); tr.estado, tr.etapa, tr.error = 'error', 'Error', str(e) or e.__class__.__name__; tr.anota('error: %s' % tr.error)
        finally:
            self.activo = None
            if self.al_terminar: self.al_terminar(tr)
        return tr

    async def _elige_codificador(self, tr, ff):
        """tr.cod: el codificador de la gráfica si se pide (o si es «auto» y hay uno que funcione con estos ajustes); si no, x264."""
        tr.cod, tr.sem = 'libx264', None
        if tr.codificador not in ('cpu', 'libx264'):
            hw = [c['id'] for c in await asyncio.to_thread(codificadores_graficos, ff)]
            quiero = hw if tr.codificador == 'auto' else [tr.codificador]
            for c in quiero:
                ok, err = await asyncio.to_thread(probar_codificador, ff, c, tr.w, tr.h, tr.fps, tr.calidad, tr.preset)
                if ok: tr.cod = c; break
                tr.anota('%s no sirve para este vídeo (%s): se usa el procesador' % (NOMBRES_COD.get(c, c), (err.splitlines() or ['sin detalle'])[-1][:160]))
            if tr.codificador == 'auto' and not hw: tr.anota('no hay codificador de la gráfica: se codifica con el procesador (x264)')
        if tr.cod != 'libx264': tr.sem = asyncio.Semaphore(SESIONES.get(tr.cod, 3))
        tr.codec_usado = tr.cod; tr.anota('codificador: %s' % NOMBRES_COD.get(tr.cod, tr.cod))

    async def probar_grafica(self, src, w=1920, h=1080, fps=60, calidad='alta', preset='medium', avance=None):
        """Mide los fotogramas por segundo de verdad con el procesador, codificando con la gráfica y dibujando también con ella:
        varios navegadores a la vez (como al exportar), unos segundos cada uno desde puntos distintos de la película."""
        ff = V.ffmpeg_exe()
        if not ff: raise RuntimeError('Falta ffmpeg: pulsa «Instalar lo necesario»')
        if self.activo: raise RuntimeError('Hay una exportación en marcha')
        self.probando = True; res = []; carpeta = tempfile.mkdtemp(prefix='exportador-prueba-'); seg = 3.0
        try:
            hw = await asyncio.to_thread(codificadores_graficos, ff)
            cods = ['libx264'] + [c['id'] for c in hw[:1]]
            pruebas = [(c, False) for c in cods] + [(cods[-1], True)]
            j = max(1, min(4, navegadores_auto(src, False)))
            for n, (cod, gpu) in enumerate(pruebas):
                nombre = NOMBRES_COD[cod] + (' + dibujo con la gráfica' if gpu else '')
                if avance: avance(n, len(pruebas), nombre)
                r = {'codificador': 'cpu' if cod == 'libx264' else cod, 'dibujo': 'grafica' if gpu else 'cpu', 'nombre': nombre}
                tr = Trabajo(src=src, out=os.path.join(carpeta, 'p%d.mp4' % n), w=w, h=h, fps=fps, calidad=calidad, preset=preset, audio=False)
                tr.continuar = asyncio.Event(); tr.continuar.set(); tr.cod = cod
                if cod != 'libx264': tr.sem = asyncio.Semaphore(SESIONES.get(cod, 3))
                os.makedirs(tr.carpeta, exist_ok=True); pgs = []
                try:
                    b = await self.navegador(gpu=gpu)
                    for _k in range(j): pgs.append((await V.open_film(b, url(src), w, h))[0])
                    if gpu: r['renderer'] = await pgs[0].evaluate(RENDERER_JS); r['software'] = es_software(r['renderer'])
                    dur = await pgs[0].evaluate('FILM.DUR'); nf = int(seg * fps)
                    k0s = [int(dur * fps * (k + 1) / (j + 1)) for k in range(j)]
                    t0 = time.time()
                    await asyncio.gather(*(self._render_bloque(tr, pgs[k], ff, (k, k0s[k], k0s[k] + nf), 0.0, k) for k in range(j)))
                    r['fps'] = round(j * nf / (time.time() - t0), 2); r['ok'] = True
                except Exception as e: r['ok'] = False; r['error'] = (str(e).splitlines() or [e.__class__.__name__])[0][:240]
                finally:
                    for pg in pgs:
                        try: await pg.close()
                        except Exception: pass
                res.append(r)
            if self._b_gpu:   # la gráfica, libre otra vez
                try: await self._b.close()
                except Exception: pass
                self._b = None
        finally:
            self.probando = False; shutil.rmtree(carpeta, ignore_errors=True)
        buenos = [r for r in res if r.get('ok')]
        base = next((r['fps'] for r in buenos if r['codificador'] == 'cpu' and r['dibujo'] == 'cpu'), None)
        for r in buenos: r['ganancia'] = round(r['fps'] / base, 2) if base else None
        # lo más rápido, pero solo si gana de verdad (más de un 5 %: menos es ruido) y, al dibujar, si la gráfica se usó de verdad
        mejor = buenos[0] if buenos else None
        for r in buenos[1:]:
            if r['fps'] > mejor['fps'] * 1.05 and not r.get('software'): mejor = r
        return {'resultados': res, 'mejor': mejor, 'navegadores': j, 'segundos': seg, 'w': w, 'h': h, 'fps': fps, 'graficas': hw, 'cuando': time.time()}

    @staticmethod
    def _bloque(tr, i): return os.path.join(tr.carpeta, 'b%04d.mp4' % i)

    async def _reloj(self, tr):
        while True:
            await asyncio.sleep(1)
            if tr.continuar and tr.continuar.is_set(): tr._velocidad()

    async def _trabajador(self, tr, b, ff, pend, n, desde):
        """Un navegador que toma bloques de la cola hasta que no quedan."""
        _tot, libre = memoria()
        if n > 0 and libre is not None and libre < memoria_por_pagina(tr.src) + 1200:
            tr.anota('navegador %d: no hay memoria libre suficiente; los demás siguen' % (n + 1)); return
        pg = None; fallos = 0; tr.navs += 1
        try:
            while pend:
                await tr._espera()
                bl = pend.popleft()
                try:
                    if pg is None or pg.is_closed():
                        pg, _e = await V.open_film(b, url(tr.src), tr.w, tr.h)
                    await self._render_bloque(tr, pg, ff, bl, desde, n)
                    fallos = 0
                except Detenido:
                    pend.appendleft(bl); raise
                except Exception as e:
                    pend.appendleft(bl); fallos += 1
                    tr.anota('navegador %d, bloque %d: %s — se reintenta (%d)' % (n + 1, bl[0] + 1, str(e).splitlines()[0][:160], fallos))
                    try:
                        if pg: await pg.close()
                    except Exception: pass
                    pg = None
                    if fallos >= 3: raise RuntimeError('el bloque %d falló tres veces: %s' % (bl[0] + 1, e))
                    await asyncio.sleep(2)
        finally:
            tr.navs -= 1
            if pg:
                try: await pg.close()
                except Exception: pass

    async def _render_bloque(self, tr, pg, ff, bl, desde, n):
        i, k0, k1 = bl; dst = self._bloque(tr, i); tmp = dst[:-4] + '.tmp.mp4'; fps = tr.fps; ticks = max(1, round(60 / fps))
        png = tr.transferencia == 'png'
        if tr.sem: await tr.sem.acquire()   # la gráfica admite pocas sesiones de codificación a la vez
        try:
            enc = await asyncio.create_subprocess_exec(
                ff, '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png' if png else 'mjpeg', '-framerate', str(fps), '-i', '-',
                *args_codificador(tr.cod, tr.calidad, tr.preset), '-r', str(fps), tmp,
                stdin=asyncio.subprocess.PIPE, stdout=asyncio.subprocess.DEVNULL, stderr=asyncio.subprocess.PIPE, **NOWIN)
        except BaseException:
            if tr.sem: tr.sem.release()
            raise
        contados = 0
        try:
            # medio segundo de calentamiento antes del primer fotograma (telas y física quedan como si viniera de atrás)
            await pg.evaluate('t => { for (let i = 30; i > 0; i--) drawFrame(t - i / 60, 1); }', desde + k0 / fps)
            k = k0; js = ('([ts, ticks]) => ts.map(t => { drawFrame(t, ticks); return cv.toDataURL("image/png").slice(22); })' if png else
                          '([ts, ticks, q]) => ts.map(t => { drawFrame(t, ticks); return cv.toDataURL("image/jpeg", q).slice(23); })')
            while k < k1:
                await tr._espera()
                m = min(LOTE, k1 - k)
                fr = await pg.evaluate(js, [[desde + (k + q) / fps for q in range(m)], ticks, .95])
                for f in fr: enc.stdin.write(base64.b64decode(f))
                await enc.stdin.drain()
                k += m; tr.hechos += m; contados += m
                if n == 0 or time.time() - tr.vista_t > 2.5: tr.vista = fr[-1]; tr.vista_t = time.time(); tr.vista_png = png
            enc.stdin.close(); err = (await enc.stderr.read()).decode('utf-8', 'replace'); rc = await enc.wait()
            if rc: raise RuntimeError('ffmpeg falló en el bloque %d: %s' % (i + 1, err.strip()[-300:]))
            os.replace(tmp, dst); open(dst + '.ok', 'w').write('%d %d\n' % (k0, k1))
            hb = sum(1 for x in os.listdir(tr.carpeta) if x.endswith('.mp4.ok')); tr.bloques = (hb, tr.bloques[1])
        except BaseException:
            tr.hechos -= contados   # lo de este bloque no cuenta: se rehará entero
            if enc.returncode is None:
                try: enc.kill()
                except Exception: pass
                try: await enc.wait()
                except Exception: pass
            try: os.remove(tmp)
            except OSError: pass
            raise
        finally:
            if tr.sem: tr.sem.release()

    async def _sonido(self, tr, b, desde, hasta):
        """El sonido en tramos de 30 s (con 12 s de colchón previo y uniones fundidas en 50 ms), cada uno guardado en disco."""
        dur = hasta - desde; N = max(1, int(-(-dur // SEG_AUDIO))); xf = int(XF_AUDIO * SR); tr.audio_total = N
        hecho = lambda i: os.path.exists(os.path.join(tr.carpeta, 'a%03d.pcm.ok' % i))
        tr.audio_hecho = sum(1 for i in range(N) if hecho(i))
        if tr.audio_hecho < N:
            pg, _e = await V.open_film(b, url(tr.src), 640, 360)
            try:
                if not await pg.evaluate('typeof window.__renderSong === "function"'): raise RuntimeError('la película no tiene __renderSong')
                for i in range(N):
                    if hecho(i): continue
                    await tr._espera()
                    a = desde + i * SEG_AUDIO; e = min(desde + dur, a + SEG_AUDIO); ra = max(0.0, a - PRE_AUDIO); last = i == N - 1
                    n = await pg.evaluate('([a, d, sr]) => window.__renderSong(a, d, sr)', [ra, (e - ra) + (0 if last else XF_AUDIO), SR])
                    k0 = int(round((a - ra) * SR)); k1 = min(n, k0 + int(round((e - a) * SR)) + (0 if last else xf))
                    chans = [base64.b64decode(await pg.evaluate('([c, i, m]) => window.__songChunk(c, i, m)', [c, k0, k1 - k0])) for c in (0, 1)]
                    pico = await pg.evaluate('window.__songPeak')
                    p = os.path.join(tr.carpeta, 'a%03d.pcm' % i)
                    with open(p, 'wb') as f: f.write(struct.pack('<If', len(chans[0]) // 2, float(pico or 0)) + chans[0] + chans[1])
                    open(p + '.ok', 'w').write('ok\n'); tr.audio_hecho += 1; tr.t_audio.append(time.time())
            finally:
                try: await pg.close()
                except Exception: pass
        # montar el WAV con las uniones fundidas (igual que video.py, pero leyendo los tramos del disco)
        total = int(round(dur * SR)); wav = os.path.join(tr.carpeta, 'sonido.wav'); escritos = 0; cola = None; pico = 0.0
        with open(wav, 'wb') as f:
            f.write(b'RIFF' + struct.pack('<I', 36 + total * 4) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 2, SR, SR * 4, 4, 16) + b'data' + struct.pack('<I', total * 4))
            for i in range(N):
                raw = open(os.path.join(tr.carpeta, 'a%03d.pcm' % i), 'rb').read(); m, pk = struct.unpack('<If', raw[:8]); pico = max(pico, pk)
                ch = [memoryview(bytearray(raw[8 + c * 2 * m: 8 + (c + 1) * 2 * m])).cast('h') for c in (0, 1)]
                ini = 0
                if cola is not None:   # fundido: la cola del tramo anterior con la cabeza de este
                    fl = min(len(cola[0]), m)
                    for c in (0, 1):
                        for q in range(fl): w = q / fl; ch[c][q] = int(cola[c][q] * (1 - w) + ch[c][q] * w)
                last = i == N - 1; fin = m if last else max(ini, m - xf)
                cola = None if last else [ch[0][fin:].tolist(), ch[1][fin:].tolist()]
                n = min(fin - ini, total - escritos)
                if n > 0:
                    inter = bytearray(n * 4); mv = memoryview(inter).cast('h'); mv[0::2] = ch[0][ini:ini + n]; mv[1::2] = ch[1][ini:ini + n]
                    f.write(inter); escritos += n
            if escritos < total: f.write(bytes((total - escritos) * 4))   # por si faltara alguna muestra al final: silencio
        tr.anota('sonido listo: %d tramos · pico %.2f' % (N, pico))

    async def _unir(self, tr, ff, bloques, sonido, dur, titulo):
        lst = os.path.join(tr.carpeta, 'lista.txt')
        with open(lst, 'w', encoding='utf-8') as f:
            f.write(''.join("file '%s'\n" % self._bloque(tr, i).replace('\\', '/').replace("'", "'\\''") for i, _a, _b in bloques))
        tmp = tr.out + '.uniendo.mp4'
        cmd = [ff, '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst]
        if sonido: cmd += ['-i', os.path.join(tr.carpeta, 'sonido.wav')]
        cmd += ['-map', '0:v'] + (['-map', '1:a', '-c:a', 'aac', '-b:a', '%dk' % tr.abr] if sonido else []) + ['-c:v', 'copy']
        parcial = tr.desde > 0 or tr.hasta is not None
        if sonido and parcial and tr.fundido: cmd += ['-af', 'afade=t=in:d=0.25,afade=t=out:st=%.3f:d=0.8' % max(0, dur - .8)]
        cmd += ['-t', '%.6f' % dur, '-metadata', 'title=%s' % titulo, '-metadata', 'comment=Exportado con el Exportador de Claude Hollywood', '-movflags', '+faststart', tmp]
        p = await asyncio.create_subprocess_exec(*cmd, stdin=asyncio.subprocess.DEVNULL, stdout=asyncio.subprocess.DEVNULL, stderr=asyncio.subprocess.PIPE, **NOWIN)
        err = (await p.stderr.read()).decode('utf-8', 'replace'); rc = await p.wait()
        if rc: raise RuntimeError('ffmpeg no pudo unir el vídeo: %s' % err.strip()[-400:])
        os.makedirs(os.path.dirname(os.path.abspath(tr.out)), exist_ok=True); os.replace(tmp, tr.out)


def ffprobe_exe(ff):
    """ffprobe junto a ffmpeg (el de imageio-ffmpeg no lo trae: entonces se cuenta con ffmpeg)."""
    d = os.path.dirname(ff); n = 'ffprobe.exe' if os.name == 'nt' else 'ffprobe'
    c = os.path.join(d, n)
    return c if os.path.isfile(c) else shutil.which('ffprobe')


def comprobar(out, nf, fps, ff):
    """Informe del vídeo terminado: fotogramas, duración, tamaño, volumen integrado (LUFS), rango y pico real."""
    inf = {'ruta': out, 'mb': os.path.getsize(out) / 1e6, 'esperados': nf}
    fp = ffprobe_exe(ff)
    try:
        if fp:
            r = subprocess.run([fp, '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,nb_read_packets,width,height:format=duration', '-of', 'json', out],
                               capture_output=True, text=True, **NOWIN)
            j = json.loads(r.stdout); inf['duracion'] = float(j['format']['duration'])
            for s in j['streams']:
                if s['codec_type'] == 'video': inf['fotogramas'] = int(s['nb_read_packets']); inf['ancho'], inf['alto'] = s.get('width'), s.get('height')
                if s['codec_type'] == 'audio': inf['sonido'] = True
        else:   # sin ffprobe: ffmpeg copia el vídeo a ninguna parte y cuenta
            r = subprocess.run([ff, '-nostdin', '-i', out, '-map', '0:v', '-c', 'copy', '-f', 'null', '-'], capture_output=True, text=True, errors='replace', **NOWIN)
            m = re.findall(r'frame=\s*(\d+)', r.stderr); inf['fotogramas'] = int(m[-1]) if m else None
            d = re.search(r'Duration: (\d+):(\d+):([\d.]+)', r.stderr)
            if d: inf['duracion'] = int(d[1]) * 3600 + int(d[2]) * 60 + float(d[3])
            inf['sonido'] = 'Audio:' in r.stderr
        if inf.get('sonido', True):
            r = subprocess.run([ff, '-nostdin', '-i', out, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, errors='replace', **NOWIN)
            t = r.stderr[r.stderr.rfind('Summary:'):]
            g = lambda pat: (lambda m: float(m.group(1)) if m else None)(re.search(pat, t))
            inf['lufs'], inf['lra'], inf['pico'] = g(r'I:\s+(-?[\d.]+) LUFS'), g(r'LRA:\s+(-?[\d.]+) LU'), g(r'Peak:\s+(-?[\d.inf]+) dBFS')
    except Exception as e: inf['aviso'] = 'no se pudo comprobar del todo: %s' % e
    f = inf.get('fotogramas')
    inf['completo'] = f is not None and f >= nf
    return inf


# ---------------------------------------------------------------- uso desde la consola (pruebas)
if __name__ == '__main__':
    import argparse
    ap = argparse.ArgumentParser(description='Exporta una película a MP4 por bloques reanudables.')
    ap.add_argument('src'); ap.add_argument('out'); ap.add_argument('--fps', type=int, default=60); ap.add_argument('--w', type=int, default=1920); ap.add_argument('--h', type=int, default=1080)
    ap.add_argument('--calidad', default='alta', choices=list(CALIDADES)); ap.add_argument('--desde', type=float, default=0); ap.add_argument('--hasta', type=float)
    ap.add_argument('--navegadores', default='auto'); ap.add_argument('--sin-sonido', action='store_true'); ap.add_argument('--chrome')
    ap.add_argument('--codificador', default='auto', help="auto (la gráfica si hay), cpu o h264_nvenc / h264_amf / h264_qsv / h264_videotoolbox")
    ap.add_argument('--dibujo', default='cpu', choices=['cpu', 'grafica']); ap.add_argument('--probar', action='store_true', help='mide procesador y gráfica (out se ignora)')
    a = ap.parse_args()
    m = Motor(chrome=a.chrome)
    if a.probar:
        print(json.dumps(m.llama(m.probar_grafica(a.src, a.w, a.h, a.fps, a.calidad, avance=lambda n, t, s: print('prueba %d/%d: %s' % (n + 1, t, s), flush=True)), 1800),
                         ensure_ascii=False, indent=1))
        m.llama(m.cerrar(), 30); sys.exit(0)
    tr = Trabajo(src=a.src, out=a.out, fps=a.fps, w=a.w, h=a.h, calidad=a.calidad, desde=a.desde, hasta=a.hasta, navegadores=a.navegadores, audio=not a.sin_sonido,
                 codificador=a.codificador, dibujo=a.dibujo)
    if V.es_vertical(a.src) and tr.w > tr.h: tr.w, tr.h = tr.h, tr.w
    f = m.llama(m.exportar(tr)); ultimo = ''
    try:
        while not f.done():
            time.sleep(2); v = tr.vivo(); ln = v['log'][-1] if v['log'] else ''
            if ln != ultimo: print(ln); ultimo = ln
            print('  %s · %d/%d fotogramas · sonido %d/%d · %s fps · quedan %s' % (tr.etapa, tr.hechos, tr.total, tr.audio_hecho, tr.audio_total,
                  '%.1f' % v['fps'] if v['fps'] else '–', hms(v['eta']) if v['eta'] else '–'), flush=True)
    except KeyboardInterrupt:
        m.en_bucle(tr.detener); f.result()
    print(tr.estado, tr.error or '', json.dumps(tr.informe, ensure_ascii=False) if tr.informe else '')
    m.llama(m.cerrar(), 30)
