"""Almagre Studios · imágenes del canal (banner y foto de perfil) dibujadas con el motor Escenarios sobre la calle Almagre.
uso:  python build.py  → dist/canal.html  ·  python render.py → banner y perfil en PNG (la película no se toca: solo se reutiliza su calle)
Concatena el núcleo + el motor Escenarios + elenco y marcas + vapor-y-bit/src/40_calle.js + src/*.js.
Parámetros de la página: ?modo=banner (2560×1440, zona segura 1546×423 en el centro) · ?modo=perfil (800×800, se ve en círculo) · ?guias=1 (marca la zona segura)"""
import os, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit()]
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js'), os.path.join('vapor-y-bit', 'src', '40_calle.js')] + mods('canal', 'src')
    js = ''.join(rd(p) for p in parts)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'canal.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'canal-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts), 'módulos')
main()
