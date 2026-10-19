"""Convierte una película HTML (motor Escenarios) en un MP4 listo para YouTube.

No graba la pantalla: dibuja cada fotograma a su tiempo exacto con drawFrame(t) (la película es función de t),
renderiza el sonido sin conexión con __renderSong y une las dos cosas con ffmpeg. Sale idéntico a verla en el
navegador, sin tirones, aunque el ordenador sea lento.

Uso (lo más sencillo: entra en la carpeta de las películas y ejecútalo):
  cd peliculas
  python ../herramientas/video.py                               # convierte TODAS las películas .html de la carpeta
  python ../herramientas/video.py tiembla-fermin.html            # solo esa → tiembla-fermin.mp4 a su lado
Más opciones:
  python video.py ruta/pelicula.html salida.mp4                 # 1080p a 30 fps, toda la película
  python video.py pelicula.html prueba.mp4 --desde 50 --hasta 70  # un tramo
  python video.py pelicula.html salida.mp4 --fps 60 --jobs 4      # 60 fps, cuatro navegadores en paralelo
  python video.py pelicula.html salida.mp4 --w 2560 --h 1440      # 1440p (YouTube le da más bitrate)

Opciones: --fps (30) · --w/--h (1920×1080) · --desde/--hasta (s) · --jobs (núcleos − 1, máx. 6) · --crf (18; menor = mejor)
          --calidad (calidad JPEG de transferencia, 0,95) · --sin-audio · --chrome RUTA (otro Chromium/Chrome)
Requiere: pip install playwright (con Chromium) y ffmpeg en el PATH.
Funciona con las películas que exponen drawFrame, __seek y __renderSong (motor Escenarios: vapor-y-bit, tiembla-fermin…)."""
import asyncio, base64, os, pathlib, shutil, struct, subprocess, sys, tempfile, time
from playwright.async_api import async_playwright

def args(a):
    if a and a[0] in ('-h', '--help'): print(__doc__); sys.exit(0)
    pos = []
    while a and not a[0].startswith('--'): pos.append(a.pop(0))
    o = {'src': pos[0], 'out': pos[1] if len(pos) > 1 else os.path.splitext(pos[0])[0] + '.mp4', 'fps': 30, 'w': 1920, 'h': 1080, 'desde': 0.0, 'hasta': None, 'jobs': max(1, min(6, (os.cpu_count() or 2) - 1)), 'crf': 18, 'calidad': .95, 'audio': True}
    i = 0
    while i < len(a):
        k = a[i].lstrip('-')
        if k == 'sin-audio': o['audio'] = False; i += 1; continue
        v = a[i + 1]; i += 2
        o[k] = v if k == 'chrome' else float(v) if k in ('desde', 'hasta', 'calidad') else int(v)
    return o

class OtroMotor(Exception): pass   # películas del motor antiguo (motor/, juramento…): no tienen drawFrame(t)

LAUNCH = ['--autoplay-policy=no-user-gesture-required', '--disable-renderer-backgrounding', '--disable-background-timer-throttling']

async def launch(p, o):
    """Chromium de Playwright; si no está la versión que espera, prueba --chrome, $CHROME o los que haya en PLAYWRIGHT_BROWSERS_PATH."""
    cands = [o.get('chrome'), os.environ.get('CHROME')]
    root = os.environ.get('PLAYWRIGHT_BROWSERS_PATH', os.path.expanduser('~/.cache/ms-playwright'))
    if os.path.isdir(root): cands += sorted([os.path.join(root, d, 'chrome-linux', 'chrome') for d in os.listdir(root) if d.startswith('chromium-')], reverse=True)
    try:
        if not o.get('chrome'): return await p.chromium.launch(args=LAUNCH)
    except Exception as e: err = e
    for c in cands:
        if c and os.path.exists(c): return await p.chromium.launch(executable_path=c, args=LAUNCH)
    raise SystemExit('No encuentro Chromium: ejecuta «playwright install chromium» o pasa --chrome RUTA')

async def open_film(b, url, w, h):
    pg = await b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=1)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(url + '?t=0')
    if not await pg.evaluate("typeof drawFrame === 'function' && typeof window.__seek === 'function' && typeof FILM === 'object'"):
        await pg.close(); raise OtroMotor()
    await pg.wait_for_function('window.__ready === true', timeout=600000)
    # el lienzo a la medida pedida (sin el tope de 1080p del reproductor) y el bucle del reproductor en reposo
    await pg.evaluate('''([w, h]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
      resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
        PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); return true; };
      resize(); READY = false; }''', [w, h])
    return pg, errs

async def video_part(b, url, o, k0, k1, path, prog, idx):
    pg, errs = await open_film(b, url, o['w'], o['h'])
    fps, t0 = o['fps'], o['desde']; ticks = max(1, round(60 / fps))
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(fps), '-i', '-',
                            '-c:v', 'libx264', '-preset', 'medium', '-crf', str(o['crf']), '-pix_fmt', 'yuv420p', '-r', str(fps), path], stdin=subprocess.PIPE)
    # calentar medio segundo antes del primer fotograma (telas y física quedan como si viniera de atrás)
    await pg.evaluate('t => { for (let i = 30; i > 0; i--) drawFrame(t - i / 60, 1); }', t0 + k0 / fps)
    k, B = k0, 6
    while k < k1:
        n = min(B, k1 - k)
        frames = await pg.evaluate('''([ts, ticks, q]) => ts.map(t => { drawFrame(t, ticks); return cv.toDataURL('image/jpeg', q).slice(23); })''',
                                   [[t0 + (k + i) / fps for i in range(n)], ticks, o['calidad']])
        for f in frames: enc.stdin.write(base64.b64decode(f))
        k += n; prog[idx] = k - k0
    enc.stdin.close(); enc.wait(); await pg.close()
    if errs: print('  errores en la página (tramo %d):' % idx, errs[:3])
    if enc.returncode: raise SystemExit('ffmpeg falló en el tramo %d' % idx)

async def audio(b, url, o, dur, path):
    pg, errs = await open_film(b, url, 640, 360)
    if not await pg.evaluate('typeof window.__renderSong === "function"'): print('  esta película no tiene __renderSong: el vídeo sale sin sonido'); return False
    sr = 48000
    n = await pg.evaluate('([a, d, sr]) => window.__renderSong(a, d, sr)', [o['desde'], dur, sr])
    ch = []
    for c in (0, 1):
        buf = bytearray(); step = 1 << 20
        for i0 in range(0, n, step): buf += base64.b64decode(await pg.evaluate('([c, i, m]) => window.__songChunk(c, i, m)', [c, i0, step]))
        ch.append(memoryview(bytes(buf)).cast('h'))
    inter = bytearray(n * 4)
    mv = memoryview(inter).cast('h')
    mv[0::2] = ch[0]; mv[1::2] = ch[1]
    with open(path, 'wb') as f:
        f.write(b'RIFF' + struct.pack('<I', 36 + len(inter)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 2, sr, sr * 4, 4, 16) + b'data' + struct.pack('<I', len(inter)) + inter)
    peak = await pg.evaluate('window.__songPeak'); await pg.close()
    print('  audio: %.1f s · pico %.2f' % (n / sr, peak)); return True

def films_here():
    """Sin argumentos: todas las películas de la carpeta actual (no las variantes -artifact ni las que ya tienen su .mp4)."""
    fs = [f for f in sorted(os.listdir('.')) if f.endswith('.html') and not f.endswith('-artifact.html')]
    if not fs: raise SystemExit('No hay películas .html en esta carpeta (%s)' % os.getcwd())
    todo = []
    for f in fs:
        if os.path.exists(os.path.splitext(f)[0] + '.mp4'): print('ya existe %s.mp4: me la salto (bórrala para rehacerla)' % os.path.splitext(f)[0])
        else: todo.append(f)
    return todo

async def main(o):
    if not shutil.which('ffmpeg'): raise SystemExit('Falta ffmpeg en el PATH')
    url = pathlib.Path(o['src']).resolve().as_uri(); out = os.path.abspath(o['out'])
    tmp = tempfile.mkdtemp(prefix='video_')
    async with async_playwright() as p:
        b = await launch(p, o)
        try: pg, _ = await open_film(b, url, 640, 360)
        except OtroMotor: print('%s: es del motor antiguo, no se puede convertir con esta herramienta; me la salto' % o['src']); await b.close(); return
        dur_film = await pg.evaluate('FILM.DUR'); await pg.close()
        hasta = min(o['hasta'] if o['hasta'] is not None else dur_film, dur_film); dur = hasta - o['desde']
        nf = int(round(dur * o['fps'])); J = max(1, min(o['jobs'], nf // (o['fps'] * 2) or 1))
        print('%s → %s · %.1f s · %d×%d a %d fps · %d fotogramas · %d tramos' % (o['src'], o['out'], dur, o['w'], o['h'], o['fps'], nf, J))
        cuts = [round(nf * j / J) for j in range(J + 1)]; parts = [os.path.join(tmp, 'p%02d.mp4' % j) for j in range(J)]; prog = [0] * J
        t_start = time.time()
        async def report():
            while True:
                await asyncio.sleep(10); done = sum(prog); el = time.time() - t_start
                if done: print('  %5.1f %% · %d/%d fotogramas · quedan ~%d min' % (100 * done / nf, done, nf, (el / done) * (nf - done) / 60), flush=True)
        rep = asyncio.create_task(report())
        tasks = [video_part(b, url, o, cuts[j], cuts[j + 1], parts[j], prog, j) for j in range(J)]
        wav = os.path.join(tmp, 'audio.wav')
        if o['audio']: tasks.append(audio(b, url, o, dur, wav))
        res = await asyncio.gather(*tasks); rep.cancel()
        has_audio = o['audio'] and res[-1]
        await b.close()
    lst = os.path.join(tmp, 'lista.txt'); open(lst, 'w').write(''.join("file '%s'\n" % q for q in parts))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst]
    if has_audio: cmd += ['-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest']
    else: cmd += ['-c:v', 'copy']
    subprocess.run(cmd + ['-movflags', '+faststart', out], check=True)
    shutil.rmtree(tmp, ignore_errors=True)
    print('listo: %s (%.1f MB, %.1f min de trabajo)' % (out, os.path.getsize(out) / 1e6, (time.time() - t_start) / 60))

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0].startswith('--') and a[0] not in ('-h', '--help'):
        for f in films_here(): asyncio.run(main(args([f] + a)))
    else: asyncio.run(main(args(a)))
