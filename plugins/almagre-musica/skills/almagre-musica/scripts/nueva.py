"""Empieza un proyecto de música: copia el motor y el constructor, sin las canciones de ejemplo.
  python scripts/nueva.py CARPETA [--con valle,jefe]     --con trae también esas canciones de assets/plantilla/src/ (sin número ni .js)
Después, escribe una canción por archivo en CARPETA/src/ (10_bosque.js, 20_jefe.js…)."""
import os, re, shutil, sys
def main():
    a = sys.argv[1:]
    if not a or a[0].startswith('-'): sys.exit(__doc__)
    de = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'plantilla'); a_ = os.path.abspath(a[0]); con = a[a.index('--con') + 1].split(',') if '--con' in a else []
    if os.path.exists(a_) and os.listdir(a_): sys.exit(f'{a_} ya existe y no está vacía: elige otra carpeta')
    hay = {re.sub(r'^\d+_|\.js$', '', f): f for f in sorted(os.listdir(os.path.join(de, 'src')))}; mal = [c for c in con if c not in hay]
    if mal: sys.exit(f'no hay ejemplo {", ".join(mal)} (hay: {" ".join(hay)})')
    shutil.copytree(os.path.join(de, 'motor'), os.path.join(a_, 'motor')); os.makedirs(os.path.join(a_, 'src'))
    for f in ('build.py', 'shell.html'): shutil.copy(os.path.join(de, f), a_)
    for c in con: shutil.copy(os.path.join(de, 'src', hay[c]), os.path.join(a_, 'src'))
    print(f'listo: {a_}\nescribe tus canciones en src/ y pasa  python scripts/verifica.py {a[0]} --rapido')
main()
