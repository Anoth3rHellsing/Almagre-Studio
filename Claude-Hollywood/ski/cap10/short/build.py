"""Las desventuras de SKI · capítulo 10 · el short vertical (9:16) y las miniaturas, compuestos con las escenas del capítulo.
uso:  python build.py [--keep]  → dist/ski-cap10-short.html (+ -artifact.html)
Cadena: la misma que ../build.py (motor + lo común de la serie + el SKI de la segunda temporada, que vive en ../../cap9/src/10_ski9.js + el capítulo) MENOS el montaje del capítulo (src/99_pelicula.js),
y encima los módulos de short/src (50_short.js: tramos, gancho y cartel; 60_miniaturas.js: las miniaturas; 99_film.js: el FILM).
El guion del capítulo (DLG) se queda como está: las escenas y la música lo leen a la hora de la película. El short lleva el suyo (DLG_SKS).
En vertical, el motor reencuadra solo cada plano (escenarios/src/25_vertical.js); FILM.vertical no se pone a propósito.
Con ?mini=lumbre|candil|peces|short la misma página dibuja una miniatura en vez del short (pruebas/miniaturas.js las exporta).
No toca nada de ../src ni de ../../src. Falla si un nombre se declara dos veces."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); CAPD = os.path.dirname(here); HW = os.path.abspath(os.path.join(CAPD, '..', '..')); SERIE = os.path.join(HW, 'ski', 'src')
J = os.path.join
def rd(p): return open(p, encoding='utf-8').read() + '\n'
def mods(d, sin=()): return [J(d, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit() and f not in sin]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
PRESTADOS = [J(HW, 'ski', 'cap9', 'src', '10_ski9.js')]
def main():
    propios = mods(J(CAPD, 'src'), sin=('99_pelicula.js',)); i = next(k for k, p in enumerate(propios) if os.path.basename(p)[:2] >= '08'); propios[i:i] = PRESTADOS   # como en ../build.py: detrás de 05_base y 07_dialogos
    parts = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js')] + \
        [J(SERIE, 'ski.js')] + mods(SERIE) + propios + mods(J(here, 'src'))
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {os.path.relpath(seen[n], HW)} y {os.path.relpath(p, HW)}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    js = ''.join(rd(p) for p in parts)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="formato" content="9:16">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', 'ski-cap10-short.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', 'ski-cap10-short-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
if __name__ == '__main__': main()
