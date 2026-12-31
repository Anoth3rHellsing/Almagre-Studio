"""Prepara el skill almagre-musica.   python plugins/almagre-musica/sync.py [--check]
Aquí se edita todo, salvo scripts/navegador.py (copia de Claude-Hollywood/herramientas). Pone la versión, genera references/INSTRUMENTOS.md, prueba la plantilla y arma dist/almagre-musica.zip."""
import json, os, re, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import sincroniza_pixel as S
J = os.path.join; SK = J(HERE, 'skills', 'almagre-musica'); Z = J(S.ROOT, 'dist', 'almagre-musica.zip')
def corre(*a):
    r = subprocess.run([sys.executable, *a], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(r.stdout + r.stderr)
    return r.stdout
def main():
    chk = '--check' in sys.argv; mal = []; ver = json.load(open(J(HERE, '.claude-plugin', 'plugin.json'), encoding='utf-8'))['version']
    if f'## {ver}\n' not in open(J(HERE, 'CHANGELOG.md'), encoding='utf-8').read(): sys.exit(f'CHANGELOG.md: falta la entrada {ver}')
    p = J(SK, 'SKILL.md'); n, k = re.subn(r'(Versión \*\*)[0-9.]+(\*\*)', lambda m: m[1] + ver + m[2], open(p, encoding='utf-8').read())
    if k != 1: sys.exit('SKILL.md: falta «Versión **x.y.z**»')
    lic = S.rb(J(S.ROOT, 'LICENSE')); e = {p: n.encode(), J(SK, 'scripts', 'navegador.py'): S.rb(J(S.HW, 'herramientas', 'navegador.py')), J(HERE, 'LICENSE'): lic, J(SK, 'LICENSE.txt'): lic, J(SK, 'references', 'INSTRUMENTOS.md'): corre(J(SK, 'scripts', 'instrumentos.py'), '--md').encode()}
    for q, c in e.items():
        if chk: mal += [] if os.path.isfile(q) and S.rb(q) == c else [os.path.relpath(q, S.ROOT)]
        else: open(q, 'wb').write(c)
    tmp = J(SK, 'assets', 'plantilla', 'dist'); habia = os.path.isdir(tmp); print('plantilla:', corre(J(SK, 'assets', 'plantilla', 'build.py')).strip())
    if not habia: shutil.rmtree(tmp, ignore_errors=True)
    z = S.zip_bytes(SK)
    if chk:
        if not os.path.isfile(Z) or not S.igual_zip(S.rb(Z), z): mal.append('dist/almagre-musica.zip')
        if mal: sys.exit('DESFASE (ejecuta python plugins/almagre-musica/sync.py):\n  - ' + '\n  - '.join(mal))
        print('almagre-musica', ver, '· sync --check: ok'); return
    open(Z, 'wb').write(z); print('almagre-musica', ver, '· zip', round(len(z) / 1e3), 'KB')
main()
