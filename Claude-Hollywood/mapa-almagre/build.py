"""Mapa de Almagre · el datapad de Ramiro · construye el mapa en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/mapa-almagre.html (+ -artifact.html para publicar)
Concatena el elenco (personajes/src/elenco.js, para que salgan los vecinos de verdad) y src/*.js dentro de src/shell.html.
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(p): return open(os.path.join(HW, p), encoding='utf-8').read() + '\n'
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def main():
    src = os.path.join(here, 'src')
    parts = [os.path.join('personajes', 'src', 'elenco.js')] + [os.path.join('mapa-almagre', 'src', f) for f in sorted(os.listdir(src)) if f.endswith('.js') and f[:2].isdigit()]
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
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True); os.remove(jp)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(src, 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>' + out + '</body></html>'
    open(os.path.join(here, 'dist', 'mapa-almagre.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'mapa-almagre-artifact.html'), 'w', encoding='utf-8').write(out)
    print('ok', round(len(full) / 1e3), 'KB ·', len(parts), 'módulos')
main()
