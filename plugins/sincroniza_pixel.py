"""Lo común de los sync.py de almagre-2d y almagre-2-5d: copia lo compartido, genera references/API.md, prueba la plantilla y arma el zip.
No se ejecuta solo: cada plugin tiene su sync.py, que dice qué copia y de dónde."""
import io, json, os, re, shutil, subprocess, sys, zipfile
J = os.path.join
ROOT = os.path.abspath(J(os.path.dirname(os.path.abspath(__file__)), '..')); HW = J(ROOT, 'Claude-Hollywood')
BASE = {'01_base.js': 'laboratorio/src/01_base.js', '02_acuarela.js': 'escenarios/src/00_wc.js', '10_materiales.js': 'escenarios/src/11_materiales.js',
        '20_dialogo.js': 'escenarios/src/16_dialogo.js', '21_audio.js': 'escenarios/src/17_audio.js', '22_transiciones.js': 'escenarios/src/20_transiciones.js',
        '30_elenco.js': 'personajes/src/elenco.js', '31_marcas.js': 'marcas/src/marcas.js'}
TROZOS = {'11_materiales_extra.js': [('escenarios/src/27_calidad.js', r'^mat\w+$|^texDesgaste$|^cieloHora$')], '23_clips.js': [('escenarios/src/25_vertical.js', r'^clip(Box|Draw)$')]}
HERR = ['navegador.py', 'video.py', 'duplicados.py', 'verifica.py', 'inspector-escenarios.js', 'api.py']

def rb(p):
    with open(p, 'rb') as f: return f.read()

def funciones(ruta, patron):
    """Funciones y constantes de una línea del nivel superior cuyo nombre encaja, con el comentario de bloque que llevan justo encima."""
    src = open(ruta, encoding='utf-8').read().split('\n'); out = []; i = 0
    while i < len(src):
        m = re.match(r'(?:function|const) (\w+)', src[i])
        if m and re.match(patron, m.group(1)):
            j = i
            if src[i].startswith('function') and (not src[i].rstrip().endswith('}') or src[i].count('{') != src[i].count('}')):
                while src[j] != '}': j += 1
            k = i
            if k and src[k - 1].rstrip().endswith('*/'):
                k -= 1
                while not src[k].lstrip().startswith('/*'): k -= 1
            out.append('\n'.join(src[k:j + 1])); i = j
        i += 1
    return '\n'.join(out)

def base(pl, solo=None, trozos=TROZOS):
    e = {J(pl, 'motor', 'base', n): rb(J(HW, *o.split('/'))) for n, o in (solo or BASE).items()}
    for n, L in trozos.items():
        e[J(pl, 'motor', 'base', n)] = (f'/* COPIA parcial de {", ".join("Claude-Hollywood/" + o for o, _ in L)} (la hace sync.py; no se edita aquí) */\n' + '\n'.join(funciones(J(HW, *o.split('/')), p) for o, p in L) + '\n').encode()
    return e

def carpeta(de, a, sin=()):
    return {J(a, f): rb(J(de, f)) for f in sorted(os.listdir(de)) if f.endswith('.js') and f not in sin}

def zip_bytes(sk):
    b = io.BytesIO(); raiz = os.path.dirname(sk)
    with zipfile.ZipFile(b, 'w', zipfile.ZIP_DEFLATED) as z:
        for d, ds, fs in os.walk(sk):
            ds[:] = sorted(x for x in ds if x not in ('__pycache__', 'dist'))
            for f in sorted(fs):
                zi = zipfile.ZipInfo(os.path.relpath(J(d, f), raiz).replace(os.sep, '/'), date_time=(2026, 1, 1, 0, 0, 0)); zi.compress_type = zipfile.ZIP_DEFLATED; zi.external_attr = 0o644 << 16; z.writestr(zi, rb(J(d, f)))
    return b.getvalue()

def igual_zip(a, b):
    f = lambda x: {i.filename: i.CRC for i in zipfile.ZipFile(io.BytesIO(x)).infolist()}
    return f(a) == f(b)

def main(here, nombre, copias, vigiladas):
    """copias(pl) → {destino: bytes}. vigiladas: carpetas de motor/ donde todo es copia (avisa de lo que sobre)."""
    sk = J(here, 'skills', nombre); pl = J(sk, 'assets', 'plantilla'); z_ = J(ROOT, 'dist', nombre + '.zip'); chk = '--check' in sys.argv; mal = []
    ver = json.load(open(J(here, '.claude-plugin', 'plugin.json'), encoding='utf-8'))['version']; e = copias(pl)
    for n in HERR: e[J(sk, 'scripts', n)] = rb(J(HW, 'herramientas', n))
    e[J(here, 'LICENSE')] = e[J(sk, 'LICENSE.txt')] = rb(J(ROOT, 'LICENSE'))
    p = J(sk, 'SKILL.md'); n, k = re.subn(r'(Versión \*\*)[0-9.]+(\*\*)', lambda m: m.group(1) + ver + m.group(2), open(p, encoding='utf-8').read())
    if k != 1: sys.exit('SKILL.md: falta «Versión **x.y.z**»')
    e[p] = n.encode()
    for p, c in e.items():
        if chk:
            if not os.path.isfile(p) or rb(p) != c: mal.append(os.path.relpath(p, ROOT))
        else:
            os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(c)
    for v in vigiladas: mal += [f'motor/{v}/{f} (sobrante)' for f in os.listdir(J(pl, 'motor', v)) if J(pl, 'motor', v, f) not in e]
    r = subprocess.run([sys.executable, J(sk, 'scripts', 'api.py'), '--md'], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(r.stderr)
    a = J(sk, 'references', 'API.md'); c = r.stdout.encode()
    if chk: mal += [] if os.path.isfile(a) and rb(a) == c else ['references/API.md']
    else: os.makedirs(os.path.dirname(a), exist_ok=True); open(a, 'wb').write(c)
    r = subprocess.run([sys.executable, J(pl, 'build.py')], capture_output=True, text=True); print('plantilla:', (r.stdout + r.stderr).strip()); shutil.rmtree(J(pl, 'dist'), ignore_errors=True)
    if r.returncode: sys.exit(1)
    z = zip_bytes(sk)
    if chk:
        if not os.path.isfile(z_) or not igual_zip(rb(z_), z): mal.append(f'dist/{nombre}.zip')
        if mal: sys.exit(f'DESFASE (ejecuta python plugins/{nombre}/sync.py):\n  - ' + '\n  - '.join(mal))
        print(nombre, ver, '· sync --check: ok'); return
    if mal: print('avisos:', mal)
    open(z_, 'wb').write(z); print(nombre, ver, '· zip', round(len(z) / 1e3), 'KB')
