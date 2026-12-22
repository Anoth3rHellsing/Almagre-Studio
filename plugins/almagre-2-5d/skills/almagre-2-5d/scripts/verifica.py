"""Verifica una película entera con UNA orden y un informe corto (los avisos se arreglan antes de mirar ninguna imagen).

  python verifica.py [carpeta]                    # construye, inspecciona cada toma y diálogo, comprueba determinismo y sonido, y deja dist/hoja.jpg
  python verifica.py pelicula.html                # lo mismo con un HTML ya hecho (también las de Escenarios); deja la hoja en ./verifica/<nombre>/
  python verifica.py [carpeta] --t 6.2 9          # solo esos instantes: ficha del cuadro + dist/t-6.2.png (para mirar un detalle)
  python verifica.py [carpeta] --planta taller 6  # una escena en texto a los 6 s (Lienzo y Almagre 3D)
  python verifica.py [carpeta] --js "() => …"     # evalúa algo dentro de la película
Opciones: --vertical (9:16) · --media / --baja (más rápido; por defecto alta en los PNG y media en la inspección) · --sin-sonido · --hoja 24 (nº de cuadros) · --json (fichas completas en fichas.json)
Sale con código 1 si algo falla (errores, no avisos)."""
import base64, json, os, re, subprocess, sys, tempfile, time, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from navegador import Pagina, url_de
def sonido(p, D):
    """dibuja la banda sonora entera sin conexión y la mide: LUFS y pico con ffmpeg si está; si no, pico y media"""
    import array, shutil
    n = p.evaluar('() => __renderSong()'); err = p.evaluar('() => window.__songErr') or []; C = []
    for c in (0, 1):
        b = b''.join(base64.b64decode(p.evaluar('([c, i]) => __songChunk(c, i, 1000000)', [c, i])) for i in range(0, n, 1000000)); C.append(array.array('h', b))
    f = os.path.join(D, 'audio.wav'); m = array.array('h', bytes(4 * n)); m[0::2] = C[0]; m[1::2] = C[1]
    with wave.open(f, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100); w.writeframes(m.tobytes())
    pico = max(max(C[0]), -min(C[0]), max(C[1]), -min(C[1])) / 32767; txt = f'pico {pico:.2f}'
    if shutil.which('ffmpeg'):
        r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; q = re.findall(r'I:\s+(-?[\d.]+) LUFS', r)
        if q: txt = f'{q[-1]} LUFS · ' + txt; av = [] if -18.5 <= float(q[-1]) <= -13.5 else [f'volumen {q[-1]} LUFS: apunta a −16 ± 2: sube o baja AU.vol en FILM.audioInit (2 de fábrica; ×1,26 = +2 dB)']
        else: av = []
    else: av = []
    if pico < .01: av.append('la banda sonora está en silencio')
    if pico >= .999: av.append('la banda sonora satura')
    return txt, av, err
def main():
    A = sys.argv[1:]; op = lambda k: A.index(k) if k in A else -1
    if '-h' in A or '--help' in A: return print(__doc__)
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    C = os.path.abspath(A[0] if A and not A[0].startswith('--') else '.'); D = os.path.join(C, 'dist'); t00 = time.time(); hecho = C.endswith('.html')
    if hecho: D = os.path.abspath(os.path.join('verifica', os.path.basename(C)[:-5])); os.makedirs(D, exist_ok=True)
    r = None if hecho else subprocess.run([sys.executable, os.path.join(C, 'build.py')], capture_output=True, text=True, encoding='utf-8')
    if r and r.returncode: sys.exit('NO CONSTRUYE\n' + (r.stdout + r.stderr).strip())
    htm = C if hecho else max((os.path.join(D, f) for f in os.listdir(D) if f.endswith('.html') and not f.endswith('-artifact.html')), key=os.path.getmtime)
    suelto = op('--t') >= 0; cal = 'baja' if '--baja' in A else 'media' if '--media' in A or not suelto else 'alta'; w, h = (720, 1280) if '--vertical' in A else (1280, 720)
    with Pagina(w, h) as p:
        t0 = time.time(); p.goto(url_de(htm, f'?t=0&calidad={cal}')); logs = []
        while True:   # corta al primer error de carga en vez de esperar al límite
            logs += [l for l in p.registros() if not re.search('GPU stall|willReadFrequently', l)]
            if p.evaluar('() => window.__ready === true') or any(l.startswith('ERR') for l in logs) or time.time() - t0 > 180: break
            p.pausa(250)
        carga = time.time() - t0; f = p.evaluar("() => window.__fallo || (window.__ready ? null : 'no terminó de cargar')")
        logs += [l for l in p.registros() if not re.search('GPU stall|willReadFrequently', l)]
        if f or any(l.startswith('ERR') for l in logs): sys.exit('NO ARRANCA\n' + '\n'.join(([f] if f else []) + logs)[:2500])
        p.evaluar('s => (0, eval)(s)', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'inspector-escenarios.js'), encoding='utf-8').read()); vieja = p.evaluar('() => !!window.__resumen')
        if not p.evaluar('() => !!window.__inspecciona'): sys.exit('Esta película no tiene modo prueba (drawFrame): usa capturas.py')
        if op('--js') >= 0 and op('--t') >= 0: p.evaluar('t => drawFrame(t)', float(A[op('--t') + 1].split(',')[0]))
        if op('--js') >= 0: return print(json.dumps(p.evaluar(A[op('--js') + 1]), ensure_ascii=False, indent=1)[:6000])
        if op('--planta') >= 0: i = op('--planta'); return print(p.evaluar('([a, t]) => __planta(a, t)', [A[i + 1], float(A[i + 2]) if len(A) > i + 2 and not A[i + 2].startswith('--') else 0]))
        if suelto:
            for x in [y for a in A[op('--t') + 1:] for y in (a.split(',') if not a.startswith('--') else [a])]:
                if x.startswith('--'): break
                q = p.evaluar('t => __inspecciona(t)', float(x)); b = p.evaluar("t => { drawFrame(t); return cv.toDataURL('image/png').slice(22); }", float(x)); n = os.path.join(D, f't-{x}.png'); open(n, 'wb').write(base64.b64decode(b)); print(json.dumps(q, ensure_ascii=False), '→', os.path.relpath(n, os.getcwd() if hecho else C))
            return
        F = p.evaluar("() => window.__resumen ? __resumen() : ({ titulo: FILM.titulo, DUR: FILM.DUR, tomas: (FILM.tomas || []).map((q, i) => [q.t0, finToma(i), q.escena, q.nombre || '', q.dur || .8, q.entra || 'corte']), dial: (FILM.dialogos || []).map(q => [q.t, q.end, q.who, q.txt]) })")
        # instantes: principio (pasada la transición), medio y final de cada toma + cada diálogo
        T = {}
        for i, (a, b, *_r) in enumerate(F['tomas']):
            s = a + (_r[2] if _r[3] != 'corte' else 0) + .05
            for t in ((a + b) / 2,) if vieja else (min(s, b - .05), (a + b) / 2, b - .1): T[round(t, 2)] = i
        for a, b, *_r in F['dial']: T[round((a + b) / 2, 2)] = -1
        fallos = list(F.get('errores', [])); av = {}; fich = []; peor = [0, 0]; uds = []
        for t in sorted(T):
            try: q = p.evaluar('t => __inspecciona(t)', t)
            except RuntimeError as e: fallos.append(f'{t} s: {str(e).splitlines()[0][:300]}'); continue
            fich.append(q); peor = [max(a, b) for a, b in zip(peor, list(q['coste'].values()) + [0])]; uds = list(q['coste'])
            for x in q['avisos']: av.setdefault((q['toma'], x.split('(')[0].split(':')[0].strip()), []).append((q['t'], x))
        # barrido de errores entre medias (cada 0,5 s o 60 cuadros)
        paso = max(.5, F['DUR'] / 60); e = [] if vieja else p.evaluar('p => { const E = []; for (let t = 0; t < FILM.DUR; t += p) try { drawFrame(t); } catch (e) { E.push(t.toFixed(1) + " s: " + e.message); if (E.length > 4) break; } return E; }', paso); fallos += [x for x in e if x not in fallos]
        # determinismo: el mismo instante llegando por caminos distintos
        R = [round(F['DUR'] * k, 2) for k in (.13, .47, .82)]; H = p.evaluar("R => { const a = R.map(t => __huella(t)), b = [...R].reverse().map(t => __huella(t)).reverse(); return a.map((x, i) => Math.max(...x.map((v, k) => Math.abs(v - b[i][k])))); }", R)
        for t, d in zip(R, H):
            m = f'{t} s: el cuadro cambia según el camino (dif. {d}): hay estado o Math.random() sin semilla'
            if d > (24 if vieja else 3): av.setdefault((-1, m), []).append((t, m)) if vieja else fallos.append(m)
        son = 'sin comprobar'
        if '--sin-sonido' not in A:
            au = p.evaluar('() => __audioTest()'); fallos += [f'sonido a los {x[0]} s: {x[1][:160]}' for x in au['errs'][:5]]
            s, a2, er = sonido(p, D); son = f"{au['n']} eventos · {s}"; fallos += [f'sonido: {x[:160]}' for x in er[:5]]
            for x in a2: av[(-1, x)] = [(0, x)]
        n = int(A[op('--hoja') + 1]) if op('--hoja') >= 0 else min(16, max(6, 2 * len(F['tomas']))); K = [round((i + .5) / n * F['DUR'], 2) for i in range(n)] if len(F['tomas']) < 2 or op('--hoja') >= 0 else sorted({round(a + (b - a) * k, 2) for a, b, *_r in F['tomas'] for k in ((.3, .8) if len(F['tomas']) <= 8 else (.55,))})[:24]
        open(os.path.join(D, 'hoja.jpg'), 'wb').write(base64.b64decode(p.evaluar('([t, c]) => __hoja(t, c)', [K, 4 if '--vertical' not in A else 6])))
        logs += [l for l in p.registros() if not re.search('GPU stall|willReadFrequently', l)]
    if '--json' in A: json.dump(fich, open(os.path.join(D, 'fichas.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    fallos += sorted({l[:300] for l in logs})[:6]
    print(f"{F['titulo'] or os.path.basename(htm)} · {F['DUR']} s · {len(F['tomas'])} tomas · {len(F['dial'])} diálogos · {os.path.getsize(htm) / 1e6:.2f} MB")
    print(f'carga {carga:.1f} s · hasta {' y '.join(f'{n} {u}' for n, u in zip(peor, uds))} por cuadro · sonido: {son}')
    print(('FALLOS\n  ' + '\n  '.join(fallos)) if fallos else 'fallos: ninguno')
    if av:
        print('AVISOS')
        for (i, _), v in sorted(av.items()):
            q = f"toma {i} «{F['tomas'][i][3] or F['tomas'][i][2]}» " if 0 <= i < len(F['tomas']) else ''; print(f"  {q}{', '.join(str(x[0]) for x in v[:4])} s: {v[0][1]}" if q else f'  {v[0][1]}')
    else: print('avisos: ninguno')
    print(f'imagen: {os.path.relpath(os.path.join(D, "hoja.jpg"), os.getcwd() if hecho else C)} ({len(K)} cuadros) · {time.time() - t00:.0f} s')
    sys.exit(1 if fallos else 0)
main()
