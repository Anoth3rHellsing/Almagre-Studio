"""Las desventuras de SKI · construye un capítulo en un solo HTML.
uso:  python build.py [--tag X] [--keep]  → dist/ski-cap13[-X].html (+ -artifact.html)
Cadena: el motor (laboratorio/01_base.js + escenarios/src + elenco + marcas) + lo común de la serie (ski/src: SKI y los módulos
numerados: monstruos, decorados, éter…) + este capítulo (src/, en orden). PRESTADOS: del capítulo 9 se trae el SKI de la temporada 2 (ski9SK y compañía); no se copia ni se toca. Lo que haga falta del 10, del 11 o del 12, se copia con prefijo nuevo.
Falla si un nombre se declara dos veces (los módulos se concatenan)."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..', '..')); SERIE = os.path.join(HW, 'ski', 'src')
CAP = os.path.basename(here)
J = os.path.join
def rd(p): return open(p if os.path.isabs(p) else J(HW, p), encoding='utf-8').read() + '\n'
def mods(d): return [J(d, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
PRESTADOS = [J(HW, 'ski', 'cap9', 'src', '10_ski9.js')]
def main():
    tag = ('-' + sys.argv[sys.argv.index('--tag') + 1]) if '--tag' in sys.argv else ''
    propios = mods(J(here, 'src')); i = next(k for k, p in enumerate(propios) if os.path.basename(p)[:2] >= '08'); propios[i:i] = PRESTADOS   # detrás de 05_base y 07_dialogos
    parts = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js')] + \
        [J(SERIE, 'ski.js')] + mods(SERIE) + propios
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {os.path.relpath(seen[n], HW)} y {os.path.relpath(p, HW)}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    js = ''.join(rd(p) for p in parts)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', f'_all{tag}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    nombre = f'ski-{CAP}{tag}'
    open(J(here, 'dist', nombre + '.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', nombre + '-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
if __name__ == '__main__': main()
