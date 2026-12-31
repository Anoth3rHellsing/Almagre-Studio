"""Las desventuras de SKI · capítulo 12 ½ «Papel mojado» · el short vertical (9:16) y las miniaturas, compuestos con las escenas del capítulo.
uso:  python build.py [--tag X] [--keep]  → dist/ski-cap12-medio-short[-X].html (+ -artifact.html)
Cadena: la misma que ../build.py (el anfitrión de la serie con el motor de cartón dentro) MENOS el montaje del capítulo (src/99_pelicula.js), y encima:
  · short/src/carton/90_encuadre.js, dentro del cartón: los encuadres en vertical, la carga recortada y CARTON.mira(cámara), para mirar una hora de la película desde otro sitio (miniaturas y cartel);
  · short/src: 50_short.js (tramos, gancho y cartel), 60_miniaturas.js y 99_film.js (el FILM).
Con ?mini=papel|dragon|techo|short la misma página dibuja una miniatura en vez del short (pruebas/miniaturas.js las exporta).
No toca nada de ../src ni de ../../src. Falla si un nombre se declara dos veces en el mismo ámbito."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); CAPD = os.path.dirname(here); HW = os.path.abspath(os.path.join(CAPD, '..', '..')); SERIE = os.path.join(HW, 'ski', 'src')
J = os.path.join
MOTOR = os.path.abspath(J(HW, '..', 'plugins', 'almagre-2-5d', 'skills', 'almagre-2-5d', 'assets', 'plantilla', 'motor'))
def rd(p): return open(p if os.path.isabs(p) else J(HW, p), encoding='utf-8').read() + '\n'
def mods(d): return [J(d, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|class\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
PRESTADOS = [J(HW, 'ski', 'cap9', 'src', '10_ski9.js'), J(HW, 'ski', 'cap12', 'src', '10_ski12.js')]
FUERA = {'00_puente.js', '50_reproductor.js', '60_inspector.js', '05_bocadillos.js'}
def repetidos(parts, que):
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2) or m.group(3)
            if n in seen and seen[n] != p: dup.append(f'{n}: {os.path.relpath(seen[n], HW)} y {os.path.relpath(p, HW)}')
            seen.setdefault(n, p)
    if dup: print(f'nombres repetidos ({que}):\n  ' + '\n  '.join(dup)); sys.exit(1)
def main():
    raras = [x for x in sys.argv[1:] if x.startswith('-') and x not in ('--tag', '--keep')]
    if raras: print('no conozco', ' '.join(raras)); print(__doc__); sys.exit(2)
    tag = ('-' + sys.argv[sys.argv.index('--tag') + 1]) if '--tag' in sys.argv else ''
    dentro_src = mods(J(CAPD, 'src', 'carton')) + mods(J(here, 'src', 'carton')); prim = [p for p in dentro_src if os.path.basename(p)[:2] == '00']; resto = [p for p in dentro_src if p not in prim]
    dentro = prim + [p for d in ('3d', 'mundo', '25d') for p in mods(J(MOTOR, d)) if os.path.basename(p) not in FUERA] + resto
    repetidos(dentro, 'dentro del cartón')
    propios = [p for p in mods(J(CAPD, 'src')) if os.path.basename(p) != '99_pelicula.js']; i = next(k for k, p in enumerate(propios) if os.path.basename(p)[:2] >= '08'); propios[i:i] = PRESTADOS
    j = next((k for k, p in enumerate(propios) if os.path.basename(p)[:2] >= '30' and p not in PRESTADOS), len(propios))   # el cartón va detrás de los módulos 08–29 y delante de las escenas
    propios += mods(J(here, 'src'))   # lo del short, al final
    base = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js'), J(SERIE, 'ski.js')] + mods(SERIE)
    fuera = base + propios; repetidos(fuera, 'anfitrión')
    orden = base + propios[:j] + ['CARTON'] + propios[j:]; js, mapa, n = '', [], 1
    def mete(p):
        nonlocal js, n
        s = rd(p); mapa.append((n, os.path.relpath(p, HW))); js += s; n += s.count('\n')
    for p in orden:
        if p != 'CARTON': mete(p); continue
        js += "const CARTON = (() => { 'use strict';\n"; n += 1
        for q in dentro: mete(q)
        js += 'return CARTON_FUERA; })();\n'; n += 1
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', f'_all{tag}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode:
        m = re.search(r'_all[^:]*\.js:(\d+)', r.stderr); l = int(m[1]) if m else 1; ini, mod = [x for x in mapa if x[0] <= l][-1]
        print(f'SINTAXIS en {mod}:{l - ini + 1}\n' + '\n'.join(x[:300] for x in r.stderr.split('\n')[1:6])); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js.replace('</script', '<\\/script'))
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="formato" content="9:16">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    nombre = f'ski-cap12-medio-short{tag}'
    open(J(here, 'dist', nombre + '.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', nombre + '-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full.encode()) / 1e6, 2), 'MB ·', len(orden) - 1 + len(dentro), 'módulos')
if __name__ == '__main__': main()
