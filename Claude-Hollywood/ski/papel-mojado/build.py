"""«Papel mojado»: corto de SKI rodado con Almagre 2.5D (el motor de cartón).   uso: python build.py
Junta src/ con la plantilla del plugin (el motor no se copia al repo) y construye dist/dist/papel-mojado.html (+ -artifact).
Verificar: python3 ../../../plugins/almagre-2-5d/skills/almagre-2-5d/scripts/verifica.py dist"""
import os, shutil, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(AQUI, 'dist')
PL = os.path.abspath(os.path.join(AQUI, '..', '..', '..', 'plugins', 'almagre-2-5d', 'skills', 'almagre-2-5d', 'assets', 'plantilla'))
for sub in ('motor', 'src'): shutil.rmtree(os.path.join(D, sub), ignore_errors=True)
os.makedirs(D, exist_ok=True); shutil.copytree(os.path.join(PL, 'motor'), os.path.join(D, 'motor')); shutil.copytree(os.path.join(AQUI, 'src'), os.path.join(D, 'src')); shutil.copy(os.path.join(PL, 'shell.html'), D)
s = open(os.path.join(PL, 'build.py'), encoding='utf-8').read().replace("else 'pelicula'", "else 'papel-mojado'"); open(os.path.join(D, 'build.py'), 'w', encoding='utf-8').write(s)
sys.exit(subprocess.run([sys.executable, os.path.join(D, 'build.py')]).returncode)
