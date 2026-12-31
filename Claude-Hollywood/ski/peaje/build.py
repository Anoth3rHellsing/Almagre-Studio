"""«Peaje»: la misma historia rodada con dos motores, Almagre 2D y Almagre 2.5D.   uso: python build.py [2d|25d]
Junta comun/ + la carpeta del motor con la plantilla del plugin (el motor no se copia al repo) y construye.
Salida: dist/2d/dist/peaje-2d.html y dist/25d/dist/peaje-25d.html (+ -artifact). Verificar: python3 <plugin>/scripts/verifica.py dist/2d"""
import os, shutil, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); PLUG = os.path.abspath(os.path.join(AQUI, '..', '..', '..', 'plugins'))
QUE = {'2d': 'almagre-2d', '25d': 'almagre-2-5d'}
def main():
    for v in [a for a in sys.argv[1:] if a in QUE] or list(QUE):
        pl = os.path.join(PLUG, QUE[v], 'skills', QUE[v], 'assets', 'plantilla'); d = os.path.join(AQUI, 'dist', v)
        for sub in ('motor', 'src'): shutil.rmtree(os.path.join(d, sub), ignore_errors=True)
        os.makedirs(os.path.join(d, 'src')); shutil.copytree(os.path.join(pl, 'motor'), os.path.join(d, 'motor')); shutil.copy(os.path.join(pl, 'shell.html'), d)
        s = open(os.path.join(pl, 'build.py'), encoding='utf-8').read().replace("else 'pelicula'", f"else 'peaje-{v}'"); open(os.path.join(d, 'build.py'), 'w', encoding='utf-8').write(s)
        for c in ('comun', v):
            for f in sorted(os.listdir(os.path.join(AQUI, c))):
                if f.endswith('.js'): shutil.copy(os.path.join(AQUI, c, f), os.path.join(d, 'src', f))
        r = subprocess.run([sys.executable, os.path.join(d, 'build.py')]); 
        if r.returncode: sys.exit(r.returncode)
main()
