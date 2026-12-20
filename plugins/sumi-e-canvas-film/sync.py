"""Sincroniza el skill publicado con el código vivo de Claude-Hollywood y arma el zip para claude.ai.

Uso (desde la raíz del repo):
  python plugins/sumi-e-canvas-film/sync.py          # sincroniza archivos, prueba la plantilla y genera el zip
  python plugins/sumi-e-canvas-film/sync.py --check  # verifica sin escribir que todo (archivos, versiones y zip) está al día

Pasos:
  1. Copia el motor (núcleo, Escenarios, elenco, marcas, zonas compartidas) a la plantilla,
     las guías a references/ (atribuyendo notas personales al «director») y las herramientas a scripts/.
  2. Sincroniza la versión de plugin.json hacia SKILL.md (§0), README.md y README.en.md,
     y verifica que exista sección en CHANGELOG.md.
  3. Construye la plantilla (comprueba sintaxis y que el motor funciona).
  4. Crea dist/sumi-e-canvas-film.zip de forma determinista con la carpeta del skill en la raíz.
"""
import glob
import io
import json
import os
import re
import shutil
import subprocess
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
HW = os.path.join(ROOT, 'Claude-Hollywood')
SK = os.path.join(HERE, 'skills', 'sumi-e-canvas-film')
PL = os.path.join(SK, 'assets', 'plantilla')
ZIP_PATH = os.path.join(ROOT, 'dist', 'sumi-e-canvas-film.zip')

# Herramientas internas del monorepo que no se incluyen en el skill público
EXCLUIR_SCRIPTS = {'construir.py'}

VERSION_TARGETS = [
    (os.path.join(SK, 'SKILL.md'), r'(Esta copia es la versión \*\*)[0-9.]+(\*\*)', 'SKILL.md (§0)'),
    (os.path.join(ROOT, 'README.md'), r'(Versión actual: \*\*)[0-9.]+(\*\*)', 'README.md'),
    (os.path.join(ROOT, 'README.en.md'), r'(Current version: \*\*)[0-9.]+(\*\*)', 'README.en.md'),
]


def _read_bytes(path):
    with open(path, 'rb') as fh:
        return fh.read()


def _sanitizar_guia(path):
    txt = open(path, encoding='utf-8').read()
    txt = (
        txt.replace('Notas de dirección de Nico', 'Notas de dirección')
        .replace('el PC de Nico', 'el PC del director')
        .replace('Nico', 'el director')
    )
    return txt.encode('utf-8')


def _plan_archivos(ver):
    """Devuelve {ruta_destino: contenido_bytes} y carpetas limpias para todos los archivos sincronizados."""
    esperados = {}

    def add_copy(src, dst):
        esperados[dst] = _read_bytes(src)

    # 1. Motor de la plantilla
    add_copy(os.path.join(HW, 'laboratorio', 'src', '01_base.js'), os.path.join(PL, 'motor', '01_base.js'))
    for f in sorted(glob.glob(os.path.join(HW, 'escenarios', 'src', '*.js'))):
        add_copy(f, os.path.join(PL, 'motor', 'escenarios', os.path.basename(f)))
    add_copy(os.path.join(HW, 'personajes', 'src', 'elenco.js'), os.path.join(PL, 'motor', 'elenco.js'))
    add_copy(os.path.join(HW, 'marcas', 'src', 'marcas.js'), os.path.join(PL, 'motor', 'marcas.js'))
    for f in sorted(glob.glob(os.path.join(HW, 'mapas', 'src', '*.js'))):
        add_copy(f, os.path.join(PL, 'motor', 'mapas', os.path.basename(f)))

    # 2. Guías de referencia
    for n in ['ESCENARIOS.md', 'LECCIONES.md', 'FONDOS.md', 'RIG.md', 'LEGADO.md', 'REGLAS.md']:
        esperados[os.path.join(SK, 'references', n)] = _sanitizar_guia(os.path.join(HW, n))

    # 3. Versión en SKILL.md, README.md y README.en.md
    for path, patron, etiqueta in VERSION_TARGETS:
        txt = open(path, encoding='utf-8').read()
        nuevo, nv = re.subn(patron, lambda m: m.group(1) + ver + m.group(2), txt)
        if nv != 1:
            print(f'ERROR: no encuentro marcador de versión único en {etiqueta}')
            sys.exit(1)
        esperados[path] = nuevo.encode('utf-8')

    # Copia interna de SKILL.md en Claude-Hollywood/skill/
    esperados[os.path.join(HW, 'skill', 'SKILL.md')] = esperados[os.path.join(SK, 'SKILL.md')]

    # 4. Tiquetes y licencias
    add_copy(os.path.join(HW, 'tiquetes', 'tiquete.html'), os.path.join(SK, 'assets', 'tiquete.html'))
    add_copy(os.path.join(HW, 'tiquetes', 'ticket.html'), os.path.join(SK, 'assets', 'ticket.html'))
    add_copy(os.path.join(ROOT, 'LICENSE'), os.path.join(HERE, 'LICENSE'))
    add_copy(os.path.join(ROOT, 'LICENSE'), os.path.join(SK, 'LICENSE.txt'))

    # 5. Herramientas públicas
    for f in sorted(glob.glob(os.path.join(HW, 'herramientas', '*'))):
        nombre = os.path.basename(f)
        if os.path.isfile(f) and nombre not in EXCLUIR_SCRIPTS:
            add_copy(f, os.path.join(SK, 'scripts', nombre))

    return esperados


def _build_zip_bytes(skill_dir):
    """Construye el zip de forma determinista (ordenado, timestamp y permisos fijos)."""
    buf = io.BytesIO()
    base = os.path.dirname(skill_dir)
    with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as z:
        for d, dirs, fs in os.walk(skill_dir):
            dirs[:] = sorted(x for x in dirs if x != '__pycache__' and x != 'dist')
            for f in sorted(fs):
                p = os.path.join(d, f)
                arc = os.path.relpath(p, base).replace(os.sep, '/')
                zi = zipfile.ZipInfo(arc, date_time=(2026, 1, 1, 0, 0, 0))
                zi.compress_type = zipfile.ZIP_DEFLATED
                zi.external_attr = 0o644 << 16
                z.writestr(zi, _read_bytes(p))
    return buf.getvalue()


def _verificar_changelog(ver):
    cl_path = os.path.join(ROOT, 'CHANGELOG.md')
    if not os.path.isfile(cl_path):
        print('ERROR: falta CHANGELOG.md')
        sys.exit(1)
    txt = open(cl_path, encoding='utf-8').read()
    if f'## [{ver}]' not in txt:
        print(f'ERROR: CHANGELOG.md no contiene la sección «## [{ver}]»')
        sys.exit(1)


def _probar_plantilla():
    r = subprocess.run([sys.executable, os.path.join(PL, 'build.py')], capture_output=True, text=True)
    print('plantilla:', (r.stdout + r.stderr).strip())
    shutil.rmtree(os.path.join(PL, 'dist'), ignore_errors=True)
    if r.returncode:
        sys.exit(1)


def main():
    check_only = '--check' in sys.argv
    ver = json.load(open(os.path.join(HERE, '.claude-plugin', 'plugin.json'), encoding='utf-8'))['version']
    print('versión:', ver)
    _verificar_changelog(ver)

    esperados = _plan_archivos(ver)
    carpetas_limpias = [
        os.path.join(PL, 'motor', 'escenarios'),
        os.path.join(PL, 'motor', 'mapas'),
        os.path.join(SK, 'scripts'),
    ]

    if check_only:
        desfases = []
        for dst, contenido in sorted(esperados.items()):
            rel = os.path.relpath(dst, ROOT)
            if not os.path.isfile(dst) or _read_bytes(dst) != contenido:
                desfases.append(rel)
        # Verificar archivos sobrantes en carpetas sincronizadas por completo
        esperados_set = set(os.path.abspath(k) for k in esperados)
        for carpeta in carpetas_limpias:
            if os.path.isdir(carpeta):
                for f in sorted(os.listdir(carpeta)):
                    p = os.path.abspath(os.path.join(carpeta, f))
                    if os.path.isfile(p) and p not in esperados_set:
                        desfases.append(f'{os.path.relpath(p, ROOT)} (sobrante)')

        _probar_plantilla()

        zip_esperado = _build_zip_bytes(SK)
        if not os.path.isfile(ZIP_PATH) or _read_bytes(ZIP_PATH) != zip_esperado:
            desfases.append(os.path.relpath(ZIP_PATH, ROOT))

        if desfases:
            print('DESFASE DETECTADO (ejecuta `python plugins/sumi-e-canvas-film/sync.py`):')
            for d in desfases:
                print('  -', d)
            sys.exit(1)
        print('sync --check: ok')
        return

    for carpeta in carpetas_limpias:
        shutil.rmtree(carpeta, ignore_errors=True)

    for dst, contenido in esperados.items():
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        with open(dst, 'wb') as fh:
            fh.write(contenido)

    _probar_plantilla()

    os.makedirs(os.path.dirname(ZIP_PATH), exist_ok=True)
    zip_bytes = _build_zip_bytes(SK)
    with open(ZIP_PATH, 'wb') as fh:
        fh.write(zip_bytes)
    print('zip:', os.path.relpath(ZIP_PATH, ROOT), round(len(zip_bytes) / 1e3), 'KB')


if __name__ == '__main__':
    main()
