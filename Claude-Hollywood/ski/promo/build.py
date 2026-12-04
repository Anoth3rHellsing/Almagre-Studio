"""Las desventuras de SKI · la imagen promocional de la serie (key art), dibujada con el motor de la serie.
uso:  python build.py [--keep]  → dist/ski-promo.html (+ -artifact.html)
Cadena: motor (laboratorio/01_base + escenarios + elenco + marcas) + lo común de la serie (ski/src) + lo compartido del capítulo 3
(cap3/src/05_base.js: POS, LOAD_SK, T_TP) + promo/src (sufijo PRS). No carga ningún capítulo ni el short del capítulo 2: lo que hace
falta de su logo y su letra (logoSKS, letraSKS) está copiado con nombres propios en promo/src/10_letra.js.
Con ?f=16x9|4x5|9x16|banner la página dibuja ese formato (de serie, 16x9); pruebas/promo.js exporta los PNG.
No toca nada fuera de ski/promo. Falla si un nombre se declara dos veces."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); SKID = os.path.dirname(here); HW = os.path.dirname(SKID); SERIE = os.path.join(SKID, 'src')
J = os.path.join
def rd(p): return open(p, encoding='utf-8').read() + '\n'
def mods(d, sin=()): return [J(d, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit() and f not in sin]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def main():
    parts = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js')] + \
        [J(SERIE, 'ski.js')] + mods(SERIE) + [J(SKID, 'cap3', 'src', '05_base.js')] + mods(J(here, 'src'))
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
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', 'ski-promo.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', 'ski-promo-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
if __name__ == '__main__': main()
