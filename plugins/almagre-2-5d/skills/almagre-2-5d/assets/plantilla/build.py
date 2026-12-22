"""Construye la película en un solo HTML.   uso:  python build.py [--nombre mi-pelicula] [--src otra/carpeta]
Concatena las carpetas de motor/ (CAPAS) + src/*.js por orden de nombre. El reparto de SKI (0,4 MB) solo entra si src/ nombra a uno de los suyos;, comprueba nombres repetidos y sintaxis, y escribe
dist/<nombre>.html (completo) y dist/<nombre>-artifact.html (sin <html>/<head>, para publicar como artifact).
El título sale de FILM.titulo si está escrito como cadena literal. Los errores dicen archivo:línea del módulo original."""
import os, re, shutil, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
CAPAS = ('base', '3d', 'mundo', 'reparto', '25d')
REPARTO = re.compile(r"['\"`](?:ski|brann|pim|ogro|trasgo[123s]|escarchero|brusca|grimr)['\"`]|SKI\.")
DECL = re.compile(r'^(?:async\s+)?(?:function\s*\*?\s*([A-Za-z_$][\w$]*)|class\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
SRC = os.path.abspath(sys.argv[sys.argv.index('--src') + 1]) if '--src' in sys.argv else os.path.join(AQUI, 'src')
def ruta(p): return os.path.join(SRC, p[4:]) if p.startswith('src') else os.path.join(AQUI, p)
def lee(p):
    with open(ruta(p), encoding='utf-8') as f: return f.read().rstrip('\n') + '\n'
def main():
    nombre = sys.argv[sys.argv.index('--nombre') + 1] if '--nombre' in sys.argv else 'pelicula'
    usa = any(REPARTO.search(lee('src/' + f)) for f in os.listdir(SRC) if f.endswith('.js'))
    mods = [f'{d}/{f}' for d in [f'motor/{c}' for c in CAPAS if c != 'reparto' or usa] + ['src'] for f in sorted(os.listdir(ruta(d))) if f.endswith('.js')]
    js, mapa, vistos, rep, n = '', [], {}, [], 1
    for m in mods:
        s = lee(m); mapa.append((n, m))
        for q in DECL.finditer(s):
            k = q.group(1) or q.group(2) or q.group(3); at = f'{m}:{s.count(chr(10), 0, q.start()) + 1}'
            if k in vistos: rep.append(f'  {k}: {vistos[k]} y {at}')
            else: vistos[k] = at
        js += s; n += s.count('\n')
    if rep: sys.exit('NOMBRES REPETIDOS (cámbialos en src/, el motor no se toca):\n' + '\n'.join(rep))
    os.makedirs(os.path.join(AQUI, 'dist'), exist_ok=True); tmp = os.path.join(AQUI, 'dist', '_all.js')
    if shutil.which('node'):
        with open(tmp, 'w', encoding='utf-8') as f: f.write(js)
        r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True); os.remove(tmp)
        if r.returncode:
            l = int((re.search(r'_all\.js:(\d+)', r.stderr) or [0, 1])[1]); ini, m = [x for x in mapa if x[0] <= l][-1]; dup = re.search(r"Identifier '([\w$]+)' has already", r.stderr)
            if dup:   # nombre repetido en una lista (let a, b = …): dice dónde está el otro
                otros = [f'{mm}:{i + 1}' for a, mm in mapa for i, x in enumerate(lee(mm).split('\n')) if re.match(r'(?:const|let|var|function|class)\b', x) and re.search(r'[\s,(]' + re.escape(dup[1]) + r'\s*(?:=[^=>]|,|;|\()', x)][:4]
                sys.exit(f'NOMBRE REPETIDO: «{dup[1]}» en {m}:{l - ini + 1}. También en: {", ".join(o for o in otros if o != f"{m}:{l - ini + 1}")}. Cámbialo en src/')
            sys.exit(f'SINTAXIS en {m}:{l - ini + 1}\n' + '\n'.join(r.stderr.split('\n')[1:5]))
    t = re.search(r"titulo:\s*(['\"])(.+?)\1", js); cuerpo = lee('shell.html').replace('/*__JS__*/', js.replace('</script', '<\\/script'))
    if t: cuerpo = re.sub(r'<title>.*?</title>', lambda _: f'<title>{t.group(2)}</title>', cuerpo)
    vert = '<meta name="formato" content="9:16">' if re.search(r'^\s*vertical:\s*true', js, re.M) else ''
    lleno = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + vert + cuerpo.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    for suf, txt in (('', lleno), ('-artifact', cuerpo.replace('<!--BODY-->', ''))):
        with open(os.path.join(AQUI, 'dist', nombre + suf + '.html'), 'w', encoding='utf-8') as f: f.write(txt)
    print(f'ok dist/{nombre}.html · {len(lleno) / 1e6:.2f} MB · {len(mods)} módulos')
main()
