"""Prepara el skill almagre-3d: trae de Claude-Hollywood lo que comparte con el motor 2D, regenera la referencia de la API, prueba la plantilla y arma el zip.

  python plugins/almagre-3d/sync.py            # sincroniza, genera references/API.md, construye la plantilla y hace dist/almagre-3d.zip
  python plugins/almagre-3d/sync.py --check    # no escribe nada: falla si algo está desfasado (CI)

Lo propio del 3D se edita aquí mismo (assets/plantilla/motor/3d, references, scripts). motor/base/ es COPIA: se edita en Claude-Hollywood.
Los nombres de los archivos copiados y sus orígenes están en BASE y HERR."""
import io, json, os, re, shutil, subprocess, sys, zipfile
J = os.path.join
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(J(HERE, '..', '..')); HW = J(ROOT, 'Claude-Hollywood')
SK = J(HERE, 'skills', 'almagre-3d'); PL = J(SK, 'assets', 'plantilla'); ZIP = J(ROOT, 'dist', 'almagre-3d.zip')
BASE = {'01_base.js': 'laboratorio/src/01_base.js', '02_acuarela.js': 'escenarios/src/00_wc.js', '10_materiales.js': 'escenarios/src/11_materiales.js',
        '20_dialogo.js': 'escenarios/src/16_dialogo.js', '21_audio.js': 'escenarios/src/17_audio.js', '22_transiciones.js': 'escenarios/src/20_transiciones.js',
        '30_elenco.js': 'personajes/src/elenco.js', '31_marcas.js': 'marcas/src/marcas.js'}
# funciones sueltas de módulos que mezclan pintura (sirve) y dibujo en 2D (no sirve aquí)
TROZOS = {'11_materiales_extra.js': ('escenarios/src/27_calidad.js', r'^mat\w+$|^texDesgaste$|^cieloHora$'), '23_clips.js': ('escenarios/src/25_vertical.js', r'^clip(Box|Draw)$')}
HERR = ['navegador.py', 'video.py', 'duplicados.py', 'verifica.py', 'inspector-escenarios.js', 'api.py', 'lecciones.py']

def rb(p):
    with open(p, 'rb') as f: return f.read()

def funciones(ruta, patron):
    """Funciones del nivel superior cuyo nombre encaja, con el comentario de bloque que llevan justo encima."""
    src = open(ruta, encoding='utf-8').read().split('\n'); out = []; i = 0
    while i < len(src):
        m = re.match(r'function (\w+)', src[i])
        if m and re.match(patron, m.group(1)):
            j = i
            if not src[i].rstrip().endswith('}') or src[i].count('{') != src[i].count('}'):
                while src[j] != '}': j += 1
            k = i
            if k and src[k - 1].rstrip().endswith('*/'):
                k -= 1
                while not src[k].lstrip().startswith('/*'): k -= 1
            out.append('\n'.join(src[k:j + 1])); i = j
        i += 1
    return '\n'.join(out)

def api():
    """references/API.md: sale de los comentarios del código, así no se queda vieja."""
    r = subprocess.run([sys.executable, J(SK, 'scripts', 'api.py'), '--md'], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(r.stderr)
    return r.stdout.encode()

def lecciones():
    t = open(J(HW, 'LECCIONES.md'), encoding='utf-8').read()
    return t.replace('Notas de dirección de Nico', 'Notas de dirección').replace('el PC de Nico', 'el PC del director').replace('de Nico', 'del director').replace(' a Nico', ' al director').replace('Nico', 'el director').encode()

def plan(ver):
    e = {}
    for n, o in BASE.items(): e[J(PL, 'motor', 'base', n)] = rb(J(HW, *o.split('/')))
    for n, (o, p) in TROZOS.items(): e[J(PL, 'motor', 'base', n)] = (f'/* COPIA parcial de Claude-Hollywood/{o} (la hace sync.py; no se edita aquí) */\n' + funciones(J(HW, *o.split('/')), p) + '\n').encode()
    for n in HERR: e[J(SK, 'scripts', n)] = rb(J(HW, 'herramientas', n))
    e[J(SK, 'references', 'LECCIONES-2D.md')] = lecciones()
    for d in (HERE, SK): e[J(d, 'LICENSE' if d == HERE else 'LICENSE.txt')] = rb(J(ROOT, 'LICENSE'))
    p = J(SK, 'SKILL.md'); t = open(p, encoding='utf-8').read(); n, k = re.subn(r'(Versión \*\*)[0-9.]+(\*\*)', lambda m: m.group(1) + ver + m.group(2), t)
    if k != 1: sys.exit('SKILL.md: falta «Versión **x.y.z**»')
    e[p] = n.encode(); return e

def zip_bytes():
    b = io.BytesIO(); base = os.path.dirname(SK)
    with zipfile.ZipFile(b, 'w', zipfile.ZIP_DEFLATED) as z:
        for d, ds, fs in os.walk(SK):
            ds[:] = sorted(x for x in ds if x not in ('__pycache__', 'dist'))
            for f in sorted(fs):
                zi = zipfile.ZipInfo(os.path.relpath(J(d, f), base).replace(os.sep, '/'), date_time=(2026, 1, 1, 0, 0, 0)); zi.compress_type = zipfile.ZIP_DEFLATED; zi.external_attr = 0o644 << 16; z.writestr(zi, rb(J(d, f)))
    return b.getvalue()

def igual_zip(a, b):
    """Compara contenidos, no bytes: zlib comprime distinto según la versión."""
    f = lambda x: {i.filename: i.CRC for i in zipfile.ZipFile(io.BytesIO(x)).infolist()}
    return f(a) == f(b)

def main():
    chk = '--check' in sys.argv; ver = json.load(open(J(HERE, '.claude-plugin', 'plugin.json'), encoding='utf-8'))['version']; e = plan(ver); mal = []
    for p, c in e.items():
        if chk:
            if not os.path.isfile(p) or rb(p) != c: mal.append(os.path.relpath(p, ROOT))
        else:
            os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(c)
    mal += ['motor/base/' + f + ' (sobrante)' for f in os.listdir(J(PL, 'motor', 'base')) if J(PL, 'motor', 'base', f) not in e]
    a = J(SK, 'references', 'API.md'); c = api()
    if chk: mal += [] if os.path.isfile(a) and rb(a) == c else ['references/API.md']
    else: open(a, 'wb').write(c)
    r = subprocess.run([sys.executable, J(PL, 'build.py')], capture_output=True, text=True); print('plantilla:', (r.stdout + r.stderr).strip()); shutil.rmtree(J(PL, 'dist'), ignore_errors=True)
    if r.returncode: sys.exit(1)
    z = zip_bytes()
    if chk:
        if not os.path.isfile(ZIP) or not igual_zip(rb(ZIP), z): mal.append('dist/almagre-3d.zip')
        if mal: sys.exit('DESFASE (ejecuta python plugins/almagre-3d/sync.py):\n  - ' + '\n  - '.join(mal))
        print('almagre-3d', ver, '· sync --check: ok'); return
    if mal: print('avisos:', mal)
    open(ZIP, 'wb').write(z); print('almagre-3d', ver, '· zip', round(len(z) / 1e3), 'KB')
main()
