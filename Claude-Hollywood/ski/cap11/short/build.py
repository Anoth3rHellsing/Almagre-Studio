"""Las desventuras de SKI · capítulo 11 · el short vertical (9:16) y las miniaturas, compuestos con las escenas del capítulo.
uso:  python build.py [--keep]  → dist/ski-cap11-short.html (+ -artifact.html)
Cadena: la misma que ../build.py (motor + lo común de la serie + el capítulo) MENOS el montaje del capítulo (src/99_pelicula.js),
y encima los módulos de short/src (50_short.js: tramos, gancho y cartel; 60_miniaturas.js: las miniaturas; 99_film.js: el FILM).
El guion del capítulo (DLG) se queda como está: las escenas y la música lo leen a la hora de la película. El short lleva el suyo (DLG_SKS).
En vertical, el motor reencuadra solo cada plano (escenarios/src/25_vertical.js); FILM.vertical no se pone a propósito.
PRESTADOS: del capítulo 9 se trae el SKI de la temporada 2, como en ../build.py. PARCHES: los primeros planos de 320 × 180 se pintan centrados en el
lienzo; en vertical solo cabe un tercio del dibujo, así que aquí se les suma ppxSKS() (50_short.js) para mover la ventana hacia quien importa. Si el
texto que se cambia ya no está en el módulo, falla.
Con ?mini=note|charla|hilo|short la misma página dibuja una miniatura en vez del short (pruebas/miniaturas.js las exporta).
No toca nada de ../src ni de ../../src. Falla si un nombre se declara dos veces."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); CAPD = os.path.dirname(here); HW = os.path.abspath(os.path.join(CAPD, '..', '..')); SERIE = os.path.join(HW, 'ski', 'src')
J = os.path.join
def rd(p): return open(p, encoding='utf-8').read() + '\n'
def mods(d, sin=()): return [J(d, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit() and f not in sin]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
PRESTADOS = [J(HW, 'ski', 'cap9', 'src', '10_ski9.js')]
PARCHES = {   # módulo: [(función, lo que hay, lo que se pone, cuántas veces)]
    '16_utileria11.js': [('function uteRejaSK', 'ox = Math.round((W - 320 * e) / 2)', 'ox = Math.round((W - 320 * e) / 2) - ppxSKS(e)', 1)],
    '14_nobles.js': [('function nobPilaPpSK', 'Math.round(W / 2)', '(Math.round(W / 2) - ppxSKS(e))', 2)],
    '12_damas.js': [('function damPilaPpSK', 'Math.round(W / 2)', '(Math.round(W / 2) - ppxSKS(e))', 2)]}
def lee(p):
    s = rd(p)
    for fn, a, b, n in PARCHES.get(os.path.basename(p), []) if os.path.dirname(p) == J(CAPD, 'src') else []:
        i = s.index('\n' + fn + '(') + 1; j = s.index('\n', i); l = s[i:j]
        if l.count(a) != n: print(f'parche: en {fn} hay {l.count(a)} «{a}», se esperaban {n}'); sys.exit(1)
        s = s[:i] + l.replace(a, b) + s[j:]
    return s
def main():
    propios = mods(J(CAPD, 'src'), sin=('99_pelicula.js',)); i = next(k for k, p in enumerate(propios) if os.path.basename(p)[:2] >= '08'); propios[i:i] = PRESTADOS
    parts = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js')] + \
        [J(SERIE, 'ski.js')] + mods(SERIE) + propios + mods(J(here, 'src'))
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {os.path.relpath(seen[n], HW)} y {os.path.relpath(p, HW)}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    js = ''.join(lee(p) for p in parts)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="formato" content="9:16">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', 'ski-cap11-short.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', 'ski-cap11-short-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
if __name__ == '__main__': main()
