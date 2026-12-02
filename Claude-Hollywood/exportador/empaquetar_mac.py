"""Exportador · empaqueta la app para Mac: «Exportador Claude Hollywood.app» dentro de un .dmg (y un .zip de reserva).

Uso:  python exportador/empaquetar_mac.py            → exportador/dist/Exportador-Claude-Hollywood-<versión>.dmg y .zip

Se puede hacer desde cualquier sistema (no hace falta un Mac):
  · la app es un paquete normal de macOS: Info.plist, un icono .icns (dibujado aquí con Pillow) y un lanzador de bash en
    Contents/MacOS que busca Python 3, crea la primera vez un entorno propio en ~/.claude-hollywood/exportador/venv
    (así «Instalar lo necesario» no choca con el Python de Homebrew) y abre exportador.py, que va en Contents/Resources;
  · el .dmg es una imagen ISO 9660 con Rock Ridge (conserva los permisos y el acceso directo a Aplicaciones): macOS la
    monta con doble clic igual que un .dmg. Se crea con xorriso.
La app no va firmada: la primera vez macOS la bloquea (ver LEEME.txt, que va dentro del .dmg)."""
import io, os, shutil, stat, struct, subprocess, sys, zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.normpath(os.path.join(AQUI, '..'))
sys.path.insert(0, AQUI)
DIST = os.path.join(AQUI, 'dist')
NOMBRE = 'Exportador Claude Hollywood'


def version():
    import re
    return re.search(r"VERSION = '([^']+)'", open(os.path.join(AQUI, 'exportador.py'), encoding='utf-8').read()).group(1)


# ---------------------------------------------------------------- el icono
def icono_png(n):
    """Un cuadrado redondeado del color de la casa con el triángulo de «play» y una franja de película."""
    from PIL import Image, ImageDraw
    s = 4; N = n * s; im = Image.new('RGBA', (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    m = int(N * .09); r = int(N * .2)
    d.rounded_rectangle([m, m + int(N * .015), N - m, N - m + int(N * .015)], r, fill=(60, 20, 12, 120))          # sombra
    d.rounded_rectangle([m, m, N - m, N - m], r, fill=(196, 80, 47, 255))
    d.rounded_rectangle([m, m, N - m, int(N * .5)], r, fill=(214, 98, 64, 255))
    d.rectangle([m, int(N * .38), N - m, int(N * .5)], fill=(196, 80, 47, 255))                                  # brillo arriba
    for k in range(6):                                                                                           # perforaciones
        x = m + int((N - 2 * m) * (k + .5) / 6); w = int(N * .045)
        d.rounded_rectangle([x - w, m + int(N * .06), x + w, m + int(N * .1)], int(w * .4), fill=(150, 52, 30, 255))
        d.rounded_rectangle([x - w, N - m - int(N * .1), x + w, N - m - int(N * .06)], int(w * .4), fill=(150, 52, 30, 255))
    cx, cy, h = N * .53, N * .5, N * .2
    d.polygon([(cx - h * .8, cy - h), (cx - h * .8, cy + h), (cx + h * .95, cy)], fill=(255, 250, 244, 255))
    return im.resize((n, n), Image.LANCZOS)


def icns(ruta):
    """.icns con imágenes PNG dentro (lo que entiende macOS desde 10.7)."""
    tipos = [(b'icp4', 16), (b'icp5', 32), (b'icp6', 64), (b'ic07', 128), (b'ic08', 256), (b'ic09', 512), (b'ic10', 1024),
             (b'ic11', 32), (b'ic12', 64), (b'ic13', 256), (b'ic14', 512)]
    partes = []
    for t, n in tipos:
        b = io.BytesIO(); icono_png(n).save(b, 'PNG'); data = b.getvalue(); partes.append(t + struct.pack('>I', len(data) + 8) + data)
    cuerpo = b''.join(partes)
    open(ruta, 'wb').write(b'icns' + struct.pack('>I', len(cuerpo) + 8) + cuerpo)


# ---------------------------------------------------------------- la app
LANZADOR = r'''#!/bin/bash
# Exportador · Claude Hollywood (Mac). Busca Python 3, prepara la primera vez un entorno propio y abre la ventana.
RES="$(cd "$(dirname "$0")/../Resources" && pwd)"
DATOS="$HOME/.claude-hollywood/exportador"; VENV="$DATOS/venv"; LOG="$DATOS/arranque.log"
mkdir -p "$DATOS"; export PYTHONDONTWRITEBYTECODE=1
echo "--- $(date) · arranque" >> "$LOG"
aviso() { osascript -e "display dialog \"$1\" buttons {\"$2\"} default button 1 with title \"Exportador · Claude Hollywood\" with icon caution" >/dev/null 2>&1; }

if [ ! -x "$VENV/bin/python3" ]; then
  PY=""
  for c in /Library/Frameworks/Python.framework/Versions/Current/bin/python3 /opt/homebrew/bin/python3 /usr/local/bin/python3 /usr/bin/python3; do
    [ -x "$c" ] || continue
    if [ "$c" = /usr/bin/python3 ] && ! xcode-select -p >/dev/null 2>&1; then continue; fi   # sin herramientas de Xcode es solo un aviso de instalar
    if "$c" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)' >/dev/null 2>&1; then PY="$c"; break; fi
  done
  if [ -z "$PY" ]; then
    aviso "Para exportar las películas hace falta Python 3 (gratis). Se abrirá python.org: descarga el instalador para macOS, instálalo y vuelve a abrir el Exportador." "Abrir python.org"
    open "https://www.python.org/downloads/macos/"; exit 0
  fi
  echo "creando el entorno con $PY" >> "$LOG"
  "$PY" -m venv "$VENV" >> "$LOG" 2>&1 || { rm -rf "$VENV"; VENV=""; }
  [ -n "$VENV" ] || exec "$PY" "$RES/app/exportador/exportador.py" "$@" >> "$LOG" 2>&1
fi
exec "$VENV/bin/python3" "$RES/app/exportador/exportador.py" "$@" >> "$LOG" 2>&1
'''

PLIST = '''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Exportador</string>
  <key>CFBundleDisplayName</key><string>{nombre}</string>
  <key>CFBundleIdentifier</key><string>studio.almagre.exportador</string>
  <key>CFBundleVersion</key><string>{v}</string>
  <key>CFBundleShortVersionString</key><string>{v}</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleExecutable</key><string>Exportador</string>
  <key>CFBundleIconFile</key><string>Exportador</string>
  <key>CFBundleDevelopmentRegion</key><string>es</string>
  <key>LSMinimumSystemVersion</key><string>11.0</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>CFBundleDocumentTypes</key>
  <array><dict>
    <key>CFBundleTypeName</key><string>Película HTML</string>
    <key>CFBundleTypeRole</key><string>Viewer</string>
    <key>LSHandlerRank</key><string>Alternate</string>
    <key>LSItemContentTypes</key><array><string>public.html</string></array>
  </dict></array>
</dict>
</plist>
'''

LEEME = '''EXPORTADOR · CLAUDE HOLLYWOOD (versión {v}, de prueba)
Pasa las películas HTML de Claude Hollywood a MP4: 1080p a 60 fps, 1440p, 4K o vertical, con vista previa, cola,
barra de progreso, pausa y reanudación (si se corta, sigue donde iba).

INSTALAR
1. Arrastra «{nombre}» a la carpeta Aplicaciones (el acceso directo de al lado).
2. La primera vez, macOS la bloquea porque no va firmada:
   · macOS 15 (Sequoia) o posterior: ábrela; cuando diga que no se puede abrir, ve a Ajustes del Sistema →
     Privacidad y seguridad, baja hasta «Se ha bloqueado “{nombre}”» y pulsa «Abrir igualmente».
   · macOS 14 o anterior: clic derecho sobre la app → Abrir → Abrir.
   · O, en el Terminal:  xattr -dr com.apple.quarantine "/Applications/{nombre}.app"
3. Hace falta Python 3: si no lo tienes, la app abre python.org para descargarlo (el instalador para macOS).
4. En la ventana, si arriba pone «Falta: …», pulsa «Instalar lo necesario» (una sola vez, unos minutos y ~300 MB:
   Playwright, su Chromium y un ffmpeg propio, todo dentro de ~/.claude-hollywood/exportador).

USAR
«Añadir» → elige una película .html → elige el formato → «Exportar ahora». El vídeo va a ~/Movies/Claude Hollywood
(se cambia en «Guardar en»). También puedes arrastrar películas .html sobre el icono de la app.

SI ALGO FALLA
Mira ~/.claude-hollywood/exportador/arranque.log y exportador.log, y manda una captura.
'''


def construir_app(destino, v):
    app = os.path.join(destino, NOMBRE + '.app'); shutil.rmtree(app, ignore_errors=True)
    mac, res = os.path.join(app, 'Contents', 'MacOS'), os.path.join(app, 'Contents', 'Resources')
    os.makedirs(mac); os.makedirs(os.path.join(res, 'app', 'exportador')); os.makedirs(os.path.join(res, 'app', 'herramientas'))
    open(os.path.join(app, 'Contents', 'Info.plist'), 'w', encoding='utf-8').write(PLIST.format(v=v, nombre=NOMBRE))
    open(os.path.join(app, 'Contents', 'PkgInfo'), 'w').write('APPL????')
    lz = os.path.join(mac, 'Exportador'); open(lz, 'w', newline='\n').write(LANZADOR); os.chmod(lz, 0o755)
    icns(os.path.join(res, 'Exportador.icns'))
    for f in ('exportador.py', 'motor.py', 'interfaz.html'): shutil.copy2(os.path.join(AQUI, f), os.path.join(res, 'app', 'exportador', f))
    shutil.copy2(os.path.join(RAIZ, 'herramientas', 'video.py'), os.path.join(res, 'app', 'herramientas', 'video.py'))
    for dp, dn, fn in os.walk(app):
        for d in dn: os.chmod(os.path.join(dp, d), 0o755)
        for f in fn:
            p = os.path.join(dp, f); os.chmod(p, 0o755 if p == lz else 0o644)
    return app


def hacer_dmg(app, dmg, v):
    """Imagen ISO 9660 + Rock Ridge + Joliet con la app, un acceso directo a /Applications y el LÉEME."""
    raiz = os.path.join(DIST, 'dmg-raiz'); shutil.rmtree(raiz, ignore_errors=True); os.makedirs(raiz)
    shutil.copytree(app, os.path.join(raiz, os.path.basename(app)), symlinks=True)
    os.symlink('/Applications', os.path.join(raiz, 'Aplicaciones'))
    open(os.path.join(raiz, 'LEEME.txt'), 'w', encoding='utf-8').write(LEEME.format(v=v, nombre=NOMBRE))
    if os.path.exists(dmg): os.remove(dmg)
    vol = 'Exportador %s' % v
    subprocess.run(['xorriso', '-as', 'mkisofs', '-quiet', '-V', vol[:32], '-R', '-J', '-joliet-long', '-iso-level', '3', '-o', dmg, raiz], check=True)
    shutil.rmtree(raiz)


def hacer_zip(app, zp):
    """El .app en un .zip que conserva los permisos (el lanzador tiene que seguir siendo ejecutable)."""
    base = os.path.dirname(app)
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        for dp, dn, fn in os.walk(app):
            for n in sorted(dn) + sorted(fn):
                p = os.path.join(dp, n); arc = os.path.relpath(p, base) + ('/' if os.path.isdir(p) else '')
                zi = zipfile.ZipInfo(arc); zi.create_system = 3
                modo = os.stat(p).st_mode; zi.external_attr = (modo & 0xFFFF) << 16 | (0x10 if os.path.isdir(p) else 0)
                zi.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(zi, b'' if os.path.isdir(p) else open(p, 'rb').read())


if __name__ == '__main__':
    if not shutil.which('xorriso'): raise SystemExit('Falta xorriso (Linux: sudo apt install xorriso · Mac: brew install xorriso)')
    v = version(); os.makedirs(DIST, exist_ok=True)
    app = construir_app(DIST, v)
    dmg = os.path.join(DIST, 'Exportador-Claude-Hollywood-%s.dmg' % v); hacer_dmg(app, dmg, v)
    zp = os.path.join(DIST, 'Exportador-Claude-Hollywood-%s-mac.zip' % v); hacer_zip(app, zp)
    icono_png(512).save(os.path.join(DIST, 'icono.png'))
    for f in (dmg, zp): print('%s · %.0f KB' % (f, os.path.getsize(f) / 1024))
