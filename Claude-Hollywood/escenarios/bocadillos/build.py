"""Catálogo de bocadillos · el bocadillo de cada personaje (escenarios/src/17_bocadillos.js) con una línea de ejemplo.
uso:  python build.py  → dist/bocadillos.html (+ -artifact.html)
      node hojas.js    → dist/hojas/*.png (hojas de contacto en horizontal 1280×720 y en vertical 720×1280) y dist/hojas/medidas.json

Para que salgan todos los retratos hace falta el elenco de las películas, que vive repartido por sus src/. Se toma la cadena de
módulos de la película más completa («Dr. No Consta», que ya trae casi todo el reparto y comprueba que no se repita ningún nombre),
sin su montaje (70_pelicula.js), sin tocar nada de esa carpeta: su build.py se carga como módulo y escribe en dist/_cadena/.
Los repartos que no entran en esa cadena (la playa, el especial de Don Nack, el juicio) van al final, cada uno en su propio bloque.
Después, catalogo.js: la «película» del catálogo (un personaje cada pocos segundos) y la galería."""
import os, sys, re, shutil, subprocess, importlib.util
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..', '..'))
J = os.path.join
CADENA = 'dr-no-consta'
EXTRA = [J('a-la-playa', 'src', '05_reparto.js'), J('a-la-playa', 'src', '50_inicio.js'), J('solo-las-puntas', 'src', '05_nack.js'), J('protesto', 'src', '10_reparto.js')]

def cadena():
    """El JS de la cadena de «Dr. No Consta» sin su 70_pelicula.js (lo escribe su propio build.py en dist/_cadena/)."""
    spec = importlib.util.spec_from_file_location('build_cadena', J(HW, CADENA, 'build.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    out = J(here, 'dist', '_cadena'); os.makedirs(J(out, 'src'), exist_ok=True)
    shutil.copyfile(J(here, 'shell.html'), J(out, 'src', 'shell.html'))
    mods0 = m.mods
    m.mods = lambda *p, sin=(): mods0(*p, sin=tuple(sin) + (('70_pelicula.js',) if p == (CADENA, 'src') else ()))
    m.here = out
    argv0 = sys.argv; sys.argv = ['build.py', '--keep', '--tag', 'cat']
    try: m.main()
    finally: sys.argv = argv0
    return open(J(out, 'dist', '_all-cat.js'), encoding='utf-8').read()

def bloque(p):
    """un reparto suelto en su propio ámbito: sus nombres no chocan y, si le falta algo, no tumba el catálogo"""
    src = open(J(HW, p), encoding='utf-8').read()
    return f'\n/* ==== {p} (en su bloque) ==== */\ntry {{ (() => {{\n{src}\n}})(); }} catch (e) {{ console.warn("catálogo: {p}", e); }}\n'

def main():
    base = cadena() + ''.join(bloque(p) for p in EXTRA); cat = open(J(here, 'catalogo.js'), encoding='utf-8').read()
    DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
    nombres = lambda src: {m.group(1) or m.group(2) for m in DECL.finditer(src)}
    dup = sorted(nombres(cat) & nombres(base))   # la cadena ya se comprobó a sí misma; aquí, que el catálogo no pise nada
    if dup: print('nombres repetidos en catalogo.js:', ', '.join(dup)); sys.exit(1)
    js = base + '\n' + cat + '\n'
    jp = J(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    os.remove(jp); shutil.rmtree(J(here, 'dist', '_cadena'), ignore_errors=True)
    shell = open(J(here, 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', 'bocadillos.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', 'bocadillos-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    print('ok', round(len(full) / 1e6, 2), 'MB')

if __name__ == '__main__': main()
