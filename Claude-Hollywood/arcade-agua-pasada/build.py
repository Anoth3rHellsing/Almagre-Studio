"""Agua pasada · el arcade (sala de pruebas) · construye el juego en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/agua-pasada-arcade.html (+ -artifact.html para publicar)
Concatena, sin tocarlos:
  laboratorio/src/01_base.js (núcleo) + el Invernadero de día de otoño de «Claude Hollywood 101» (hollywood101/src/18–24, 30, 31)
  + la fuente pixel de los diálogos (escenarios/src/16_dialogo.js) + el elenco pixel (personajes/src/elenco.js)
  + el reparto de «Agua pasada» (el Gran Grifo, las Gotas y la gabardina de A.L.M.A.: agua-pasada/src/05_reparto.js)
  + las poses de «Cuac-fu» sobre el sprite de siempre (cuac-fu/src/10_ramiro.js)
  + src/*.js (el juego).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
PRESTADOS = [os.path.join('hollywood101', 'src', f) for f in ('18_util.js', '19_wc.js', '20_world.js', '21_floor.js', '22_props.js', '23_light.js', '24_set.js', '30_aguada.js', '31_fx.js')] + \
    [os.path.join('escenarios', 'src', '16_dialogo.js'), os.path.join('personajes', 'src', 'elenco.js'), os.path.join('agua-pasada', 'src', '05_reparto.js'), os.path.join('cuac-fu', 'src', '10_ramiro.js')]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + PRESTADOS + mods('arcade-agua-pasada', 'src')
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n]} y {p}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'agua-pasada-arcade.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'agua-pasada-arcade-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
