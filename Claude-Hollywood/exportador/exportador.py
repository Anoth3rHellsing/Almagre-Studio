"""Claude Hollywood · Exportador de vídeo.

Una ventana para pasar las películas HTML (motor Escenarios) a MP4: 1080p a 60 fps, 1440p, 4K o vertical, con vista previa,
cola de trabajos, barra de progreso, pausa y reanudación (si se corta, se sigue donde iba).

Abrir: doble clic en «Exportador de vídeo» (carpeta Claude-Hollywood), o:  python exportador/exportador.py [película.html …]
Opciones: --sin-ventana (solo el servidor; imprime la dirección) · --puerto N · --chrome RUTA (Chromium para renderizar)

Cómo está hecho: un servidor local (solo 127.0.0.1, con una clave por sesión) sirve interfaz.html y una API JSON; la ventana es
Edge, Chrome o el Chromium de Playwright en modo aplicación (sin barras de navegador). El trabajo lo hace motor.py."""
import asyncio, http.server, importlib, importlib.util, json, os, queue, re, secrets, shutil, subprocess, sys, threading, time, urllib.parse, urllib.request, webbrowser

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.normpath(os.path.join(AQUI, '..'))                   # Claude-Hollywood/Claude-Hollywood
REPO = os.path.normpath(os.path.join(RAIZ, '..'))                   # el repositorio
CONF = os.path.join(os.path.expanduser('~'), '.claude-hollywood', 'exportador')
os.makedirs(CONF, exist_ok=True)
sys.path.insert(0, AQUI)
import motor as M   # noqa: E402
V = M.V
VERSION = '1.0'

if sys.executable.lower().endswith('pythonw.exe') or not sys.stderr:   # sin consola: los errores, a un archivo
    sys.stdout = sys.stderr = open(os.path.join(CONF, 'exportador.log'), 'a', encoding='utf-8', buffering=1)

PREAJUSTES = [
    {'id': 'yt1080p60', 'nombre': 'YouTube 1080p · 60 fps', 'detalle': 'El estándar de la casa: fluido y nítido.', 'w': 1920, 'h': 1080, 'fps': 60, 'calidad': 'alta', 'recomendado': True},
    {'id': 'yt1080p30', 'nombre': 'YouTube 1080p · 30 fps', 'detalle': 'Tarda la mitad que a 60 fps.', 'w': 1920, 'h': 1080, 'fps': 30, 'calidad': 'alta'},
    {'id': 'yt1440p60', 'nombre': '1440p · 60 fps', 'detalle': 'YouTube le da más calidad de imagen. Tarda casi el doble.', 'w': 2560, 'h': 1440, 'fps': 60, 'calidad': 'alta'},
    {'id': 'uhd30', 'nombre': '4K · 30 fps', 'detalle': 'La máxima resolución. Lento y pesado.', 'w': 3840, 'h': 2160, 'fps': 30, 'calidad': 'alta'},
    {'id': 'vert60', 'nombre': 'Vertical 9:16 · 60 fps', 'detalle': 'Shorts, Reels y TikTok (1080×1920).', 'w': 1080, 'h': 1920, 'fps': 60, 'calidad': 'alta'},
    {'id': 'borrador', 'nombre': 'Borrador 720p · 30 fps', 'detalle': 'Para revisar rápido.', 'w': 1280, 'h': 720, 'fps': 30, 'calidad': 'equilibrada'},
]
ACTIVOS = ('preparando', 'renderizando', 'uniendo', 'comprobando')


def carpeta_videos():
    for d in (os.path.join(os.path.expanduser('~'), 'Videos'), os.path.join(os.path.expanduser('~'), 'Movies'), os.path.join(os.path.expanduser('~'), 'Vídeos')):
        if os.path.isdir(d): return os.path.join(d, 'Claude Hollywood')
    return os.path.join(os.path.expanduser('~'), 'Claude Hollywood')


def leer_json(p, defecto):
    try:
        with open(p, encoding='utf-8') as f: return json.load(f)
    except Exception: return defecto


def escribir_json(p, d):
    tmp = p + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f: json.dump(d, f, ensure_ascii=False, indent=1)
    os.replace(tmp, p)


def abrir_en_sistema(ruta, carpeta=False):
    """Abre un archivo con su programa, o muestra la carpeta (con el archivo señalado si se puede)."""
    try:
        if carpeta and os.path.isfile(ruta):
            if sys.platform == 'win32': subprocess.Popen(['explorer', '/select,', os.path.normpath(ruta)]); return True
            if sys.platform == 'darwin': subprocess.Popen(['open', '-R', ruta]); return True
            ruta = os.path.dirname(ruta)
        if sys.platform == 'win32': os.startfile(ruta)
        elif sys.platform == 'darwin': subprocess.Popen(['open', ruta])
        else: subprocess.Popen(['xdg-open', ruta])
        return True
    except Exception: return False


# ---------------------------------------------------------------- diálogos del sistema (tkinter, en el hilo principal)
class Dialogos:
    def __init__(self):
        self.q, self.salir = queue.Queue(), threading.Event()
        self.ok = importlib.util.find_spec('tkinter') is not None and os.environ.get('EXPORTADOR_SIN_TK') != '1'

    def pedir(self, tipo, inicial=None, nombre=None):
        if not self.ok: return {'nativo': False}
        r = {'listo': threading.Event()}; self.q.put((tipo, inicial, nombre, r)); r['listo'].wait(600)
        return {'nativo': True, 'rutas': r.get('rutas') or []}

    def bucle(self):
        """Hilo principal: atiende los diálogos hasta que se pida salir."""
        root = None
        if self.ok:
            try:
                import tkinter as tk
                from tkinter import filedialog
                root = tk.Tk(); root.withdraw()
            except Exception: self.ok = False
        while not self.salir.is_set():
            try: tipo, inicial, nombre, r = self.q.get(timeout=.2)
            except queue.Empty:
                if root:
                    try: root.update()
                    except Exception: pass
                continue
            try:
                top = tk.Toplevel(root); top.withdraw(); top.attributes('-topmost', True); top.update()
                ini = inicial if inicial and os.path.isdir(inicial) else os.path.expanduser('~')
                if tipo == 'abrir':
                    rr = filedialog.askopenfilenames(parent=top, title='Elige una o varias películas', initialdir=ini, filetypes=[('Películas HTML', '*.html'), ('Todos los archivos', '*.*')])
                    r['rutas'] = list(rr)
                elif tipo == 'carpeta':
                    d = filedialog.askdirectory(parent=top, title='¿Dónde se guardan los vídeos?', initialdir=ini); r['rutas'] = [d] if d else []
                elif tipo == 'guardar':
                    d = filedialog.asksaveasfilename(parent=top, title='Guardar el vídeo como', initialdir=ini, initialfile=nombre or 'video.mp4', defaultextension='.mp4', filetypes=[('Vídeo MP4', '*.mp4')])
                    r['rutas'] = [d] if d else []
                top.destroy()
            except Exception as e: r['error'] = str(e)
            r['listo'].set()
        if root:
            try: root.destroy()
            except Exception: pass


# ---------------------------------------------------------------- la aplicación
class App:
    def __init__(self, chrome=None):
        self.token = secrets.token_urlsafe(18)
        self.lock = threading.RLock()
        self.ajustes = leer_json(os.path.join(CONF, 'ajustes.json'), {})
        self.ajustes.setdefault('preajuste', 'yt1080p60'); self.ajustes.setdefault('carpeta', carpeta_videos()); self.ajustes.setdefault('biblioteca_extra', [])
        self.ajustes.setdefault('velocidades', {}); self.ajustes.setdefault('bitrates', {})
        self.chrome = chrome or self.ajustes.get('chrome')
        self.motor = M.Motor(chrome=self.chrome, al_terminar=self._terminado)
        self.dialogos = Dialogos()
        self.cola = [M.Trabajo(**d) for d in leer_json(os.path.join(CONF, 'cola.json'), [])]
        for tr in self.cola:
            if tr.estado in ACTIVOS: tr.estado, tr.etapa = 'interrumpido', 'Se cortó: se puede reanudar'
            if tr.estado in ('interrumpido', 'detenido'): tr.hechos = M.progreso_guardado(tr)
        self.cola_activa = False; self.procesando = False
        self.deps = {'ok': None, 'falta': [], 'instalando': False, 'log': []}
        self.graficas = None; self.prueba = None   # codificadores de la gráfica que funcionan; la prueba en marcha
        self.bib, self.bib_version, self.bib_cache = [], 0, {}
        self.info_cache = {}; self.cargando = {}
        self.ultimo_ping = time.time(); self.ventana = None; self.t_ventana = 0; self.salida_pedida = False
        threading.Thread(target=self.comprobar_deps, daemon=True).start()
        threading.Thread(target=self.escanear, daemon=True).start()

    # ---- persistencia
    def guardar(self):
        with self.lock:
            escribir_json(os.path.join(CONF, 'ajustes.json'), self.ajustes)
            escribir_json(os.path.join(CONF, 'cola.json'), [t.a_dict() for t in self.cola if t.estado != 'descartado'])

    # ---- lo necesario
    def comprobar_deps(self):
        falta = []
        if not importlib.util.find_spec('playwright'): falta.append('Playwright')
        else:
            try: self.motor.llama(self.motor.navegador(), 90)
            except Exception as e: falta.append('Chromium'); print('chromium:', e)
        if not V.ffmpeg_exe(): falta.append('ffmpeg')
        self.deps.update(ok=not falta, falta=falta)
        if V.ffmpeg_exe():
            try: self.graficas = M.codificadores_graficos()
            except Exception as e: self.graficas = []; print('gráfica:', e)

    # ---- probar la gráfica
    def probar(self, d):
        if self.motor.activo or self.procesando: return {'error': 'Espera a que termine la exportación en marcha.'}
        if self.prueba and self.prueba.get('estado') == 'probando': return {'ok': True}
        src = os.path.abspath(d.get('ruta') or '')
        if not os.path.isfile(src): return {'error': 'Elige primero una película: la prueba la usa.'}
        w, h = int(d.get('w', 1920)), int(d.get('h', 1080))
        if V.es_vertical(src) and w > h: w, h = h, w
        self.prueba = {'estado': 'probando', 'paso': 'Preparando', 'n': 0, 'total': 3, 'pelicula': os.path.basename(src)}
        def avance(n, total, nombre): self.prueba.update(paso=nombre, n=n, total=total)
        def run():
            try:
                r = self.motor.llama(self.motor.probar_grafica(src, w, h, int(d.get('fps', 60)), d.get('calidad', 'alta'), d.get('preset', 'medium'), avance), 1800)
                r['pelicula'] = os.path.basename(src); self.ajustes['prueba_grafica'] = r; self.guardar()
                self.prueba = {'estado': 'hecho'}
            except Exception as e: self.prueba = {'estado': 'error', 'error': str(e) or e.__class__.__name__}
        threading.Thread(target=run, daemon=True).start()
        return {'ok': True}

    def instalar(self):
        if self.deps['instalando']: return
        self.deps['instalando'] = True; self.deps['log'] = []
        def paso(cmd):
            self.deps['log'].append('$ python ' + ' '.join(cmd[1:]))
            try:
                pr = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, errors='replace', **V.NOWIN)
                for ln in pr.stdout:
                    ln = ln.strip()
                    if ln and '%' not in ln[-6:]: self.deps['log'].append(ln[:220])
                return pr.wait() == 0
            except Exception as e: self.deps['log'].append('error: %s' % e); return False
        def run():
            pip = [sys.executable, '-m', 'pip', 'install', '--upgrade', 'playwright', 'imageio-ffmpeg']
            ok = paso(pip) or paso(pip + ['--user'])
            ok = paso([sys.executable, '-m', 'playwright', 'install', 'chromium']) and ok
            importlib.invalidate_caches(); self.deps['log'].append('instalación %s' % ('terminada ✓' if ok else 'con errores (mira arriba)'))
            self.deps['instalando'] = False; self.comprobar_deps()
        threading.Thread(target=run, daemon=True).start()

    # ---- la biblioteca
    def fuentes(self):
        f = [('Archivo de películas', os.path.normpath(os.path.join(REPO, '..', 'AlmagreStudios-peliculas', 'peliculas'))),
             ('Carpeta peliculas', os.path.join(RAIZ, 'peliculas'))]
        casa = os.path.expanduser('~')   # en la app instalada no hay repositorio al lado: las películas suelen estar aquí
        f += [('Descargas', os.path.join(casa, 'Downloads')), ('Escritorio', os.path.join(casa, 'Desktop')), ('Vídeos', self.ajustes['carpeta'])]
        return f

    def ficha(self, ruta, grupo):
        try: st = os.stat(ruta)
        except OSError: return None
        k = (ruta, st.st_size, int(st.st_mtime))
        if k not in self.bib_cache:
            titulo = None
            try:
                with open(ruta, encoding='utf-8', errors='ignore') as f: cab = f.read(65536)
                m = re.search(r'<title>(.*?)</title>', cab, re.S | re.I); titulo = m.group(1).strip() if m else None
            except OSError: cab = ''
            self.bib_cache[k] = {'titulo': titulo, 'compatible': V.compatible(ruta), 'vertical': 'name="formato" content="9:16"' in cab[:8000]}
        c = self.bib_cache[k]
        return {'ruta': ruta, 'nombre': os.path.splitext(os.path.basename(ruta))[0], 'titulo': c['titulo'], 'grupo': grupo, 'mb': st.st_size / 2 ** 20,
                'fecha': st.st_mtime, 'compatible': c['compatible'], 'vertical': c['vertical']}

    def escanear(self):
        out, vistos = [], set()
        def mete(ruta, grupo):
            r = os.path.normcase(os.path.abspath(ruta))
            if r in vistos: return
            fi = self.ficha(os.path.abspath(ruta), grupo)
            if fi and fi['compatible'] != 'no': vistos.add(r); out.append(fi)
        for ruta in self.ajustes['biblioteca_extra']:
            if os.path.isfile(ruta): mete(ruta, 'Añadidas')
        for grupo, d in self.fuentes():
            if os.path.isdir(d):
                for fn in sorted(os.listdir(d)):
                    if fn.endswith('.html') and not fn.endswith('-artifact.html'): mete(os.path.join(d, fn), grupo)
        # las construidas en esta copia (dist/ de cada película), sin variantes de prueba (-a, -b…), artefactos ni miniaturas
        if os.path.isdir(RAIZ):
            for p in sorted(os.listdir(RAIZ)):
                d = os.path.join(RAIZ, p, 'dist')
                if not os.path.isdir(d) or 'miniatura' in p: continue
                fs = [f for f in os.listdir(d) if f.endswith('.html') and not f.endswith('-artifact.html')]
                for fn in sorted(fs):
                    st = fn[:-5]; m = re.match(r'^(.*)-[a-z0-9]{1,2}$', st)
                    if m and m.group(1) + '.html' in fs: continue
                    mete(os.path.join(d, fn), 'Construidas (dist)')
        with self.lock: self.bib = out; self.bib_version += 1

    def anadir_biblioteca(self, rutas):
        n = 0
        for r in rutas:
            r = os.path.abspath(r)
            if r.lower().endswith('.html') and os.path.isfile(r) and r not in self.ajustes['biblioteca_extra']:
                self.ajustes['biblioteca_extra'].insert(0, r); n += 1
        self.ajustes['biblioteca_extra'] = self.ajustes['biblioteca_extra'][:60]; self.guardar(); self.escanear(); return n

    # ---- información de una película (duración, capítulos…) y fotogramas de muestra
    def info(self, ruta):
        try: k = (ruta, M.huella(ruta))
        except OSError: return {'error': 'No encuentro el archivo'}
        if k in self.info_cache: return self.info_cache[k]
        if self.motor.activo or self.motor.probando: return {'ocupado': True}
        try: d = self.motor.llama(self.motor.insp.info(ruta), 240)
        except Exception as e: return {'error': 'No se pudo abrir la película: %s' % (str(e).splitlines()[0] if str(e) else e.__class__.__name__)}
        d['huella'] = k[1]; self.info_cache[k] = d; return d

    def fotograma(self, ruta, t, vertical):
        if self.motor.activo or self.motor.probando: return None
        return self.motor.llama(self.motor.insp.fotograma(ruta, t, vertical), 120)

    # ---- la cola
    def busca(self, id_):
        for t in self.cola:
            if t.id == id_: return t
        return None

    def anadir_trabajo(self, d):
        src = os.path.abspath(d['ruta'])
        if not os.path.isfile(src): return {'error': 'No encuentro la película'}
        a = d.get('ajustes', {}); w, h = int(a.get('w', 1920)), int(a.get('h', 1080))
        if V.es_vertical(src) and w > h: w, h = h, w
        out = os.path.abspath(d['salida'])
        if not out.lower().endswith('.mp4'): out += '.mp4'
        choque = [t for t in self.cola if os.path.normcase(t.out) == os.path.normcase(out) and t.estado not in ('hecho', 'error', 'descartado')]
        if (os.path.exists(out) or choque) and not d.get('reemplazar'):
            return {'conflicto': True, 'salida': out, 'en_cola': bool(choque)}
        for t in choque: self.cola.remove(t)
        info = self.info_cache.get((src, M.huella(src)))
        tr = M.Trabajo(src=src, out=out, w=w, h=h, fps=int(a.get('fps', 60)), calidad=a.get('calidad', 'alta'), preset=a.get('preset', 'medium'),
                       audio=a.get('audio', True), abr=int(a.get('abr', 256)), desde=a.get('desde') or 0, hasta=a.get('hasta'), fundido=a.get('fundido', True),
                       navegadores=a.get('navegadores', 'auto'), transferencia=a.get('transferencia', 'jpeg'),
                       codificador=a.get('codificador', 'auto'), dibujo=a.get('dibujo', 'cpu'),
                       meta={'dur': info['dur'], 'sonido': info['sonido'], 'titulo': info['titulo'], 'huella': info['huella']} if info and 'dur' in info else None)
        with self.lock:
            if d.get('ahora'):
                i = next((n for n, t in enumerate(self.cola) if t.estado not in ('hecho', 'error') and t.estado not in ACTIVOS), len(self.cola))
                self.cola.insert(i, tr)
            else: self.cola.append(tr)
        self.ajustes['carpeta'] = os.path.dirname(out); self.guardar()
        if d.get('ahora'): self.iniciar()
        return {'ok': True, 'id': tr.id}

    def iniciar(self):
        with self.lock:
            self.cola_activa = True
            if self.procesando: return
            self.procesando = True
        self.motor.llama(self._procesar())

    async def _procesar(self):
        try:
            while self.cola_activa:
                while self.motor.probando: await asyncio.sleep(1)   # la prueba de la gráfica usa los navegadores
                tr = next((t for t in self.cola if t.estado == 'en_cola'), None)
                if not tr: break
                await self.motor.exportar(tr)
                if tr.estado == 'detenido': self.cola_activa = False
        finally:
            self.procesando = False; self.cola_activa = False; self.guardar()

    def _terminado(self, tr):
        if tr.estado == 'hecho' and tr.informe and tr.informe.get('fps_render'):
            k = '%dx%d' % (tr.w, tr.h); v0 = self.ajustes['velocidades'].get(k)
            v = tr.informe['fps_render']   # fotogramas por segundo de reloj, a esa resolución
            self.ajustes['velocidades'][k] = round(v if not v0 else .5 * v0 + .5 * v, 2)
            if tr.informe.get('duracion'):
                kb = '%dx%d@%d:%s' % (tr.w, tr.h, tr.fps, tr.calidad); self.ajustes['bitrates'][kb] = round(tr.informe['mb'] * 8 / tr.informe['duracion'], 2)
        if tr.estado == 'descartado':
            with self.lock:
                if tr in self.cola: self.cola.remove(tr)
        self.guardar()

    def accion_trabajo(self, id_, accion):
        tr = self.busca(id_)
        if not tr: return {'error': 'no existe'}
        if accion == 'pausar' and tr.estado in ACTIVOS: self.motor.en_bucle(tr.pausar)
        elif accion == 'seguir' and tr.estado in ACTIVOS: self.motor.en_bucle(tr.reanudar)
        elif accion == 'detener' and tr.estado in ACTIVOS: self.motor.en_bucle(tr.detener)
        elif accion == 'descartar':
            if tr.estado in ACTIVOS: self.motor.en_bucle(tr.detener, True)
            else:
                shutil.rmtree(tr.carpeta, ignore_errors=True)
                with self.lock: self.cola.remove(tr)
                self.guardar()
        elif accion == 'reanudar' and tr.estado in ('detenido', 'interrumpido', 'error', 'en_cola'):
            tr.estado, tr.error, tr.etapa = 'en_cola', None, ''
            with self.lock:   # que sea la siguiente
                self.cola.remove(tr); i = next((n for n, t in enumerate(self.cola) if t.estado == 'en_cola' or t.estado in ACTIVOS), len(self.cola))
                self.cola.insert(i if not any(t.estado in ACTIVOS for t in self.cola) else i + 1, tr)
            self.guardar(); self.iniciar()
        elif accion == 'rehacer' and tr.estado in ('hecho', 'error', 'detenido', 'interrumpido'):
            tr.estado, tr.error, tr.informe, tr.hechos, tr.segundos = 'en_cola', None, None, 0, 0; self.guardar()
        elif accion == 'quitar' and tr.estado not in ACTIVOS:
            with self.lock: self.cola.remove(tr)
            self.guardar()
        elif accion in ('subir', 'bajar') and tr.estado not in ACTIVOS:
            with self.lock:
                i = self.cola.index(tr); j = i - 1 if accion == 'subir' else i + 1
                if 0 <= j < len(self.cola) and self.cola[j].estado not in ACTIVOS: self.cola[i], self.cola[j] = self.cola[j], self.cola[i]
            self.guardar()
        elif accion == 'abrir' and os.path.exists(tr.out): abrir_en_sistema(tr.out)
        elif accion == 'carpeta': abrir_en_sistema(tr.out if os.path.exists(tr.out) else os.path.dirname(tr.out), carpeta=True)
        return {'ok': True}

    def limpiar(self):
        with self.lock: self.cola = [t for t in self.cola if t.estado not in ('hecho', 'descartado')]
        self.guardar()

    # ---- el estado para la interfaz
    def estado(self):
        self.ultimo_ping = time.time()
        tot, libre = M.memoria()
        cola = []
        for t in self.cola:
            d = t.a_dict(); d['etapa'] = t.etapa; d['activo'] = t.estado in ACTIVOS
            if d['activo'] or t.log: d['vivo'] = t.vivo()
            cola.append(d)
        return {'version': VERSION, 'deps': self.deps, 'sistema': {'cpus': os.cpu_count(), 'ram': tot, 'libre': libre, 'plataforma': sys.platform,
                                                                    'graficas': self.graficas, 'codificadores': M.NOMBRES_COD}, 'prueba': self.prueba,
                'dialogo_nativo': self.dialogos.ok, 'bib_version': self.bib_version, 'cola': cola, 'cola_activa': self.cola_activa or self.procesando,
                'ajustes': self.ajustes, 'preajustes': PREAJUSTES, 'ocupado': bool(self.motor.activo)}

    def navegadores_auto(self, ruta, sonido):
        try: return M.navegadores_auto(ruta, sonido)
        except Exception: return 1

    # ---- explorador propio (si no hay diálogos del sistema)
    def listar(self, d):
        d = os.path.abspath(os.path.expanduser(d or self.ajustes.get('ultima_carpeta') or os.path.expanduser('~')))
        if not os.path.isdir(d): d = os.path.expanduser('~')
        ent = []
        try:
            for fn in sorted(os.listdir(d), key=str.lower):
                if fn.startswith('.'): continue
                p = os.path.join(d, fn)
                if os.path.isdir(p): ent.append({'nombre': fn, 'ruta': p, 'tipo': 'dir'})
                elif fn.lower().endswith('.html'): ent.append({'nombre': fn, 'ruta': p, 'tipo': 'html'})
        except OSError as e: return {'dir': d, 'padre': os.path.dirname(d), 'entradas': [], 'error': str(e)}
        at = [('Inicio', os.path.expanduser('~')), ('Escritorio', os.path.join(os.path.expanduser('~'), 'Desktop')), ('Descargas', os.path.join(os.path.expanduser('~'), 'Downloads')),
              ('Claude Hollywood', RAIZ), ('Archivo de películas', os.path.normpath(os.path.join(REPO, '..', 'AlmagreStudios-peliculas', 'peliculas'))), ('Vídeos', self.ajustes['carpeta'])]
        return {'dir': d, 'padre': os.path.dirname(d) if os.path.dirname(d) != d else None, 'entradas': ent, 'atajos': [{'nombre': n, 'ruta': r} for n, r in at if os.path.isdir(r)]}

    # ---- salir
    def salir(self):
        if self.salida_pedida: return
        self.salida_pedida = True
        tr = self.motor.activo
        if tr:
            self.motor.en_bucle(tr.detener)
            for _ in range(200):
                if not self.motor.activo: break
                time.sleep(.1)
        self.guardar()
        try: self.motor.llama(self.motor.cerrar(), 20)
        except Exception: pass
        try: os.remove(os.path.join(CONF, 'instancia.json'))
        except OSError: pass
        if self.ventana and self.ventana.poll() is None:
            try: self.ventana.terminate()
            except Exception: pass
        self.dialogos.salir.set()


# ---------------------------------------------------------------- el servidor
def hacer_manejador(app):
    html_path = os.path.join(AQUI, 'interfaz.html')

    class H(http.server.BaseHTTPRequestHandler):
        protocol_version = 'HTTP/1.1'
        def log_message(self, *a): pass

        def _host_ok(self):
            h = (self.headers.get('Host') or '').split(':')[0]
            return h in ('127.0.0.1', 'localhost')

        def _envia(self, code, cuerpo, tipo='application/json; charset=utf-8', extra=None):
            if isinstance(cuerpo, (dict, list)): cuerpo = json.dumps(cuerpo, ensure_ascii=False).encode('utf-8')
            elif isinstance(cuerpo, str): cuerpo = cuerpo.encode('utf-8')
            self.send_response(code); self.send_header('Content-Type', tipo); self.send_header('Content-Length', str(len(cuerpo)))
            self.send_header('Cache-Control', 'no-store'); self.send_header('X-Content-Type-Options', 'nosniff')
            for k, v in (extra or {}).items(): self.send_header(k, v)
            self.end_headers(); self.wfile.write(cuerpo)

        def do_GET(self):
            if not self._host_ok(): return self._envia(403, {'error': 'host'})
            u = urllib.parse.urlparse(self.path); q = dict(urllib.parse.parse_qsl(u.query))
            if u.path in ('/', '/index.html'):
                if q.get('k') != app.token: return self._envia(403, '<p>Abre el Exportador desde su lanzador.</p>', 'text/html; charset=utf-8')
                return self._envia(200, open(html_path, 'rb').read(), 'text/html; charset=utf-8', {'Content-Security-Policy': "default-src 'self' 'unsafe-inline' data: blob:"})
            if q.get('k') != app.token: return self._envia(403, {'error': 'clave'})
            if u.path == '/api/ping': return self._envia(200, {'ok': True})
            if u.path == '/api/vista':
                tr = app.busca(q.get('id', '')) if q.get('id') else app.motor.activo
                if not tr or not tr.vista: return self._envia(204, b'', 'text/plain')
                import base64
                return self._envia(200, base64.b64decode(tr.vista), 'image/png' if tr.vista_png else 'image/jpeg')
            if u.path == '/api/fotograma':
                try: jpg = app.fotograma(q['ruta'], float(q.get('t', 0)), q.get('v') == '1')
                except Exception as e: return self._envia(500, {'error': str(e)})
                if not jpg: return self._envia(204, b'', 'text/plain')
                return self._envia(200, jpg, 'image/jpeg')
            self._envia(404, {'error': 'no existe'})

        def do_POST(self):
            if not self._host_ok() or self.headers.get('X-Clave') != app.token: return self._envia(403, {'error': 'clave'})
            n = int(self.headers.get('Content-Length') or 0)
            try: d = json.loads(self.rfile.read(n) or b'{}')
            except Exception: return self._envia(400, {'error': 'json'})
            ac = urllib.parse.urlparse(self.path).path.rsplit('/', 1)[-1]
            try: r = self._accion(ac, d)
            except Exception as e:
                import traceback; traceback.print_exc(); r = {'error': str(e) or e.__class__.__name__}
            self._envia(200, r)

        def _accion(self, ac, d):
            if ac == 'estado': return app.estado()
            if ac == 'biblioteca':
                if d.get('reescanear'): app.escanear()
                return {'version': app.bib_version, 'peliculas': app.bib}
            if ac == 'info': return app.info(d['ruta'])
            if ac == 'auto': return {'navegadores': app.navegadores_auto(d['ruta'], d.get('sonido', True))}
            if ac == 'dialogo':
                r = app.dialogos.pedir(d.get('tipo', 'abrir'), d.get('inicial'), d.get('nombre'))
                if d.get('tipo', 'abrir') == 'abrir' and r.get('rutas'): app.anadir_biblioteca(r['rutas'])
                return r
            if ac == 'listar': return app.listar(d.get('dir'))
            if ac == 'anadir_biblioteca': return {'n': app.anadir_biblioteca(d.get('rutas', []))}
            if ac == 'quitar_biblioteca':
                app.ajustes['biblioteca_extra'] = [r for r in app.ajustes['biblioteca_extra'] if r != d.get('ruta')]; app.guardar(); app.escanear(); return {'ok': True}
            if ac == 'existe': return {'existe': os.path.exists(d.get('ruta', '')), 'carpeta': os.path.isdir(os.path.dirname(os.path.abspath(d.get('ruta', '.'))))}
            if ac == 'anadir': return app.anadir_trabajo(d)
            if ac == 'iniciar': app.iniciar(); return {'ok': True}
            if ac == 'parar_cola': app.cola_activa = False; return {'ok': True}
            if ac == 'trabajo': return app.accion_trabajo(d.get('id'), d.get('accion'))
            if ac == 'limpiar': app.limpiar(); return {'ok': True}
            if ac == 'ajustes':
                for k in ('preajuste', 'personalizado', 'carpeta', 'navegadores', 'avanzado', 'ultima_carpeta'):
                    if k in d: app.ajustes[k] = d[k]
                app.guardar(); return {'ok': True}
            if ac == 'abrir':
                r = d.get('ruta', '')
                return {'ok': abrir_en_sistema(r, d.get('carpeta', False)) if os.path.exists(r) else False}
            if ac == 'instalar': app.instalar(); return {'ok': True}
            if ac == 'probar': return app.probar(d)
            if ac == 'salir': threading.Thread(target=app.salir, daemon=True).start(); return {'ok': True}
            return {'error': 'acción desconocida: %s' % ac}
    return H


# ---------------------------------------------------------------- la ventana
def navegador_para_ventana(chrome=None):
    """Edge o Chrome del sistema (ventana limpia, sin avisos de pruebas); si no hay, el Chromium de Playwright."""
    c = []
    if sys.platform == 'win32':
        for base in (os.environ.get('ProgramFiles(x86)'), os.environ.get('ProgramFiles'), os.environ.get('LOCALAPPDATA')):
            if base: c += [os.path.join(base, 'Microsoft', 'Edge', 'Application', 'msedge.exe'), os.path.join(base, 'Google', 'Chrome', 'Application', 'chrome.exe')]
    elif sys.platform == 'darwin':
        c += ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
              '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser']
    else:
        c += [shutil.which(n) for n in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser')]
    for x in c:
        if x and os.path.isfile(x): return x
    return M.buscar_chromium(chrome)


def abrir_ventana(url, chrome=None):
    nav = navegador_para_ventana(chrome)
    if nav:
        perfil = os.path.join(CONF, 'ventana')
        try:
            return subprocess.Popen([nav, '--app=' + url, '--user-data-dir=' + perfil, '--window-size=1440,920', '--no-first-run', '--no-default-browser-check',
                                     '--disable-features=Translate,TranslateUI', '--lang=es', '--disable-sync', '--test-type', '--disable-infobars'],
                                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)   # --test-type: sin la barra de «Chrome for Testing»
        except Exception as e: print('ventana:', e)
    webbrowser.open(url); return None


def instancia_viva():
    d = leer_json(os.path.join(CONF, 'instancia.json'), None)
    if not d: return None
    try:
        with urllib.request.urlopen('http://127.0.0.1:%d/api/ping?k=%s' % (d['puerto'], d['token']), timeout=1.5) as r:
            if r.status == 200: return d
    except Exception: pass
    return None


def main():
    args = sys.argv[1:]; sin_ventana = '--sin-ventana' in args
    puerto = int(args[args.index('--puerto') + 1]) if '--puerto' in args else 0
    chrome = args[args.index('--chrome') + 1] if '--chrome' in args else None
    pelis = [os.path.abspath(a) for a in args if a.lower().endswith('.html')]
    viva = None if sin_ventana else instancia_viva()
    if viva:   # ya hay una abierta: se le pasan las películas y se abre otra ventana suya
        url = 'http://127.0.0.1:%d/?k=%s' % (viva['puerto'], viva['token'])
        if pelis:
            rq = urllib.request.Request('http://127.0.0.1:%d/api/anadir_biblioteca' % viva['puerto'], data=json.dumps({'rutas': pelis}).encode(),
                                        headers={'Content-Type': 'application/json', 'X-Clave': viva['token']})
            try: urllib.request.urlopen(rq, timeout=5).read()
            except Exception: pass
        abrir_ventana(url); return
    app = App(chrome=chrome)
    if pelis: app.anadir_biblioteca(pelis)
    srv = None
    for p in ([puerto] if puerto else [47150, 47151, 47152, 0]):
        try: srv = http.server.ThreadingHTTPServer(('127.0.0.1', p), hacer_manejador(app)); break
        except OSError: continue
    srv.daemon_threads = True
    port = srv.server_address[1]; url = 'http://127.0.0.1:%d/?k=%s' % (port, app.token)
    escribir_json(os.path.join(CONF, 'instancia.json'), {'puerto': port, 'token': app.token, 'pid': os.getpid()})
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    print('Exportador en', url, flush=True)
    if not sin_ventana: app.ventana = abrir_ventana(url, chrome); app.t_ventana = time.time()

    def vigilar():
        """Cerrar la ventana cierra el programa (si exportaba, se detiene y se podrá reanudar). Sin ventana propia: si nadie mira
        la interfaz durante un buen rato y no hay nada en marcha, también."""
        ultimo_guardado = 0
        while not app.salida_pedida:
            time.sleep(1)
            if app.ventana is not None and app.ventana.poll() is not None:
                if time.time() - app.t_ventana < 8: app.ventana = None   # el navegador pasó la ventana a otro proceso suyo: se vigila por la interfaz
                else: app.salir(); break
            quieto = not app.motor.activo and not app.procesando
            if not quieto and time.time() - ultimo_guardado > 15: app.guardar(); ultimo_guardado = time.time()   # por si se va la luz
            if not sin_ventana and quieto and time.time() - app.ultimo_ping > (120 if app.ventana is not None else 900): app.salir(); break
    threading.Thread(target=vigilar, daemon=True).start()
    try: app.dialogos.bucle()   # hilo principal: los diálogos del sistema (o esperar)
    except KeyboardInterrupt: app.salir()
    srv.shutdown()


if __name__ == '__main__':
    main()
