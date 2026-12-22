"""Las desventuras de SKI · especial de cruce «El hombre de la espada barata» · el short vertical (9:16) y las miniaturas, compuestos con
las escenas del especial.
uso:  python build.py [--keep]  → dist/ski-cruce-short.html (+ -artifact.html)
Cadena: la misma que ../build.py (motor + lo común de la serie + lo primero del especial + la caja ALMAGRE con lo prestado + el resto del
especial) MENOS el montaje de la película (src/99_pelicula.js), y encima los módulos de short/src (50_short.js: tramos, gancho y cartel;
60_miniaturas.js: las miniaturas; 99_film.js: el FILM). La lista de prestados, los parches y EXPORTA NO se copian aquí: se importan de
../build.py, así que lo que cambie allí llega solo.
El guion de la película (DLG) se queda como está: las escenas y la música lo leen a la hora de la película. El short lleva el suyo (DLG_SKS).
En vertical, el motor reencuadra solo cada plano (escenarios/src/25_vertical.js); FILM.vertical no se pone a propósito.
Con ?mini=a|b|c|short la misma página dibuja una miniatura en vez del short (pruebas/miniaturas.js las exporta).
No toca nada de ../src ni de ../../src. Falla si un nombre se declara dos veces (fuera o dentro de la caja)."""
import os, sys, subprocess, importlib.util
sys.dont_write_bytecode = True
here = os.path.dirname(os.path.abspath(__file__)); CAPD = os.path.dirname(here); J = os.path.join
_s = importlib.util.spec_from_file_location('build_cruce', J(CAPD, 'build.py')); B = importlib.util.module_from_spec(_s); _s.loader.exec_module(B)
rd, mods, parche, nombres, rel, HW, SERIE, CAJA, EXPORTA = B.rd, B.mods, B.parche, B.nombres, B.rel, B.HW, B.SERIE, B.CAJA, B.EXPORTA
def main():
    motor = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js')]
    serie = [J(SERIE, 'ski.js')] + mods(SERIE)
    antes = mods(J(CAPD, 'src'), lambda n: n < 20)
    despues = [p for p in mods(J(CAPD, 'src'), lambda n: n >= 20) if os.path.basename(p) != '99_pelicula.js'] + mods(J(here, 'src'))
    seen, dup = {'ALMAGRE': 'la caja de build.py'}, []
    for p in motor + serie + antes + despues:
        for n in nombres(rd(p)):
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n] if seen[n][0] != "/" else rel(seen[n])} y {rel(p)}')
            seen.setdefault(n, p)
    dentro = {}
    for p in CAJA:
        for n in nombres(parche(p, rd(p))):
            if n in dentro and dentro[n] != p: dup.append(f'{n} (dentro de ALMAGRE): {rel(dentro[n])} y {rel(p)}')
            elif n in seen and seen[n] in motor: dup.append(f'{n}: la caja ALMAGRE taparía el del motor ({rel(seen[n])}) con el de {rel(p)}')
            dentro.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    falta = [n for n in EXPORTA if n not in dentro]
    if falta: print('EXPORTA pide nombres que la caja no declara: ' + ', '.join(falta)); sys.exit(1)
    caja = 'const ALMAGRE = (() => {\n' + ''.join(parche(p, rd(p)) for p in CAJA) + '\nreturn { ' + ', '.join(EXPORTA) + ' };\n})();\n'
    js = ''.join(rd(p) for p in motor + serie + antes) + caja + ''.join(rd(p) for p in despues)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="formato" content="9:16">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', 'ski-cruce-short.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', 'ski-cruce-short-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(motor + serie + antes + despues), 'módulos +', len(CAJA) - 2, 'prestados en la caja ALMAGRE')
if __name__ == '__main__': main()
