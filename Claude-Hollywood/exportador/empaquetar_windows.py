"""Exportador · empaqueta la app para Windows: un instalador .exe y un .zip portátil.

Uso:  python exportador/empaquetar_windows.py      → exportador/dist/Exportador-Claude-Hollywood-<versión>-setup.exe
                                                     y Exportador-Claude-Hollywood-<versión>-windows.zip

Se hace desde cualquier sistema con NSIS (Linux: sudo apt install nsis · Mac: brew install makensis):
  · «Exportador Claude Hollywood.exe» es un lanzador pequeño (NSIS en modo silencioso) con el icono de la casa. Busca
    Python 3 (py, python o el registro), crea la primera vez un entorno propio en %USERPROFILE%\\.claude-hollywood\\
    exportador\\venv (como el de Mac: «Instalar lo necesario» no toca el Python del sistema) y abre exportador.py con
    pythonw, sin consola. Si no hay Python, abre python.org. Se le pueden arrastrar películas .html encima;
  · el instalador va por usuario (sin permisos de administrador) a %LOCALAPPDATA%\\Programs, crea los accesos directos
    del menú Inicio y del Escritorio y se desinstala desde Configuración → Aplicaciones;
  · el .zip es lo mismo sin instalar: se descomprime y se hace doble clic en el .exe.
Nada va firmado: la primera vez Windows SmartScreen avisa («Más información» → «Ejecutar de todas formas»)."""
import os, shutil, subprocess, sys, zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.normpath(os.path.join(AQUI, '..'))
sys.path.insert(0, AQUI)
from empaquetar_mac import icono_png, version, NOMBRE, DIST   # noqa: E402

LANZADOR_NSI = r'''Unicode true
!include "LogicLib.nsh"
!include "FileFunc.nsh"
Name "${NOMBRE}"
OutFile "${SALIDA}"
Icon "${ICONO}"
RequestExecutionLevel user
SilentInstall silent
SetCompressor /SOLID lzma
VIProductVersion "${V4}"
VIAddVersionKey "ProductName" "${NOMBRE}"
VIAddVersionKey "FileDescription" "${NOMBRE}"
VIAddVersionKey "CompanyName" "Almagre Studios"
VIAddVersionKey "LegalCopyright" "Almagre Studios"
VIAddVersionKey "FileVersion" "${V}"
VIAddVersionKey "ProductVersion" "${V}"

Var PY
Var ARGS
Var APP
Var DATOS
Var VENV

; quita los saltos de línea del final (lo que devuelve nsExec)
Function Recorta
  Exch $R0
  Push $R1
  bucle:
    StrCpy $R1 $R0 1 -1
    ${If} $R1 == "$\r"
    ${OrIf} $R1 == "$\n"
    ${OrIf} $R1 == " "
      StrCpy $R0 $R0 -1
      Goto bucle
    ${EndIf}
  Pop $R1
  Exch $R0
FunctionEnd

; prueba un intérprete: si es Python 3.9 o más nuevo, deja su ruta en $PY
!macro PRUEBA CMD
  ${If} $PY == ""
    nsExec::ExecToStack '${CMD} -c "import sys; assert sys.version_info >= (3, 9); print(sys.executable)"'
    Pop $0
    Pop $1
    ${If} $0 == 0
      Push $1
      Call Recorta
      Pop $1
      ${If} ${FileExists} "$1"
        StrCpy $PY $1
      ${EndIf}
    ${EndIf}
  ${EndIf}
!macroend

; Python instalado con el instalador de python.org (aunque no esté en el PATH)
!macro REGISTRO RAIZ
  StrCpy $2 0
  ${Do}
    ${If} $PY != ""
      ${Break}
    ${EndIf}
    EnumRegKey $3 ${RAIZ} "Software\Python\PythonCore" $2
    ${If} $3 == ""
      ${Break}
    ${EndIf}
    ReadRegStr $4 ${RAIZ} "Software\Python\PythonCore\$3\InstallPath" ""
    ${If} $4 != ""
    ${AndIf} ${FileExists} "$4\python.exe"
      !insertmacro PRUEBA '"$4\python.exe"'
    ${EndIf}
    IntOp $2 $2 + 1
  ${Loop}
!macroend

Section
  ${GetParameters} $ARGS
  StrCpy $APP "$EXEDIR\app\exportador\exportador.py"
  ${IfNot} ${FileExists} "$APP"
    MessageBox MB_ICONSTOP "No encuentro los archivos del Exportador junto a este programa ($EXEDIR\app).$\r$\nVuelve a instalarlo o a descomprimir el .zip entero."
    Quit
  ${EndIf}
  StrCpy $DATOS "$PROFILE\.claude-hollywood\exportador"
  StrCpy $VENV "$DATOS\venv"
  CreateDirectory "$DATOS"

  ${IfNot} ${FileExists} "$VENV\Scripts\pythonw.exe"
    StrCpy $PY ""
    !insertmacro PRUEBA "py -3"
    !insertmacro PRUEBA "python"
    !insertmacro PRUEBA "python3"
    !insertmacro REGISTRO HKCU
    !insertmacro REGISTRO HKLM
    ${If} $PY == ""
      MessageBox MB_OK|MB_ICONINFORMATION "Para exportar las películas hace falta Python 3 (es gratis).$\r$\n$\r$\nSe abrirá python.org: descarga el instalador para Windows, instálalo (marca «Add python.exe to PATH») y vuelve a abrir el Exportador."
      ExecShell "open" "https://www.python.org/downloads/windows/"
      Quit
    ${EndIf}
    Banner::show "Preparando el Exportador (solo la primera vez)…"
    nsExec::ExecToStack '"$PY" -m venv "$VENV"'
    Pop $0
    Pop $1
    Banner::destroy
    ${IfNot} ${FileExists} "$VENV\Scripts\pythonw.exe"
      ; sin entorno propio (Python sin venv): se usa el Python del sistema
      FileOpen $5 "$DATOS\arranque.log" a
      FileSeek $5 0 END
      FileWrite $5 "no se pudo crear el entorno con $PY ($0): $1$\r$\n"
      FileClose $5
      RMDir /r "$VENV"
      ${GetParent} "$PY" $2
      ${If} ${FileExists} "$2\pythonw.exe"
        Exec '"$2\pythonw.exe" "$APP" $ARGS'
      ${Else}
        Exec '"$PY" "$APP" $ARGS'
      ${EndIf}
      Quit
    ${EndIf}
  ${EndIf}
  Exec '"$VENV\Scripts\pythonw.exe" "$APP" $ARGS'
SectionEnd
'''

INSTALADOR_NSI = r'''Unicode true
!include "MUI2.nsh"
Name "${NOMBRE}"
OutFile "${SALIDA}"
InstallDir "$LOCALAPPDATA\Programs\${NOMBRE}"
InstallDirRegKey HKCU "Software\Almagre Studios\Exportador" "Carpeta"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "Almagre Studios · Claude Hollywood"
VIProductVersion "${V4}"
VIAddVersionKey "ProductName" "${NOMBRE}"
VIAddVersionKey "FileDescription" "Instalador de ${NOMBRE}"
VIAddVersionKey "CompanyName" "Almagre Studios"
VIAddVersionKey "LegalCopyright" "Almagre Studios"
VIAddVersionKey "FileVersion" "${V}"
VIAddVersionKey "ProductVersion" "${V}"

!define MUI_ICON "${ICONO}"
!define MUI_UNICON "${ICONO}"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Exportador · Claude Hollywood ${V}"
!define MUI_WELCOMEPAGE_TEXT "Pasa las películas HTML de Claude Hollywood a MP4: 1080p a 60 fps, 1440p, 4K o vertical, con vista previa, cola, barra de progreso y reanudación.$\r$\n$\r$\nSe instala solo para tu usuario y no pide permisos de administrador. Hace falta Python 3 (si no lo tienes, el Exportador te lleva a python.org al abrirlo)."
!define MUI_FINISHPAGE_RUN "$INSTDIR\${NOMBRE}.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir el Exportador ahora"
!define MUI_FINISHPAGE_SHOWREADME "$INSTDIR\LEEME.txt"
!define MUI_FINISHPAGE_SHOWREADME_TEXT "Ver el LÉEME"
!define MUI_FINISHPAGE_SHOWREADME_NOTCHECKED

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_COMPONENTS
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"

!define DESINST "Software\Microsoft\Windows\CurrentVersion\Uninstall\ExportadorClaudeHollywood"

Section "El Exportador" SecApp
  SectionIn RO
  SetOutPath "$INSTDIR"
  RMDir /r "$INSTDIR\app"
  File /r "${ORIGEN}\*.*"
  WriteUninstaller "$INSTDIR\Desinstalar.exe"
  CreateShortcut "$SMPROGRAMS\${NOMBRE}.lnk" "$INSTDIR\${NOMBRE}.exe" "" "$INSTDIR\${NOMBRE}.exe" 0
  WriteRegStr HKCU "Software\Almagre Studios\Exportador" "Carpeta" "$INSTDIR"
  WriteRegStr HKCU "${DESINST}" "DisplayName" "${NOMBRE}"
  WriteRegStr HKCU "${DESINST}" "DisplayVersion" "${V}"
  WriteRegStr HKCU "${DESINST}" "Publisher" "Almagre Studios"
  WriteRegStr HKCU "${DESINST}" "DisplayIcon" "$INSTDIR\${NOMBRE}.exe"
  WriteRegStr HKCU "${DESINST}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${DESINST}" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
  WriteRegDWORD HKCU "${DESINST}" "NoModify" 1
  WriteRegDWORD HKCU "${DESINST}" "NoRepair" 1
  WriteRegDWORD HKCU "${DESINST}" "EstimatedSize" ${KB}
SectionEnd

Section "Acceso directo en el Escritorio" SecEscritorio
  CreateShortcut "$DESKTOP\${NOMBRE}.lnk" "$INSTDIR\${NOMBRE}.exe" "" "$INSTDIR\${NOMBRE}.exe" 0
SectionEnd

!insertmacro MUI_FUNCTION_DESCRIPTION_BEGIN
  !insertmacro MUI_DESCRIPTION_TEXT ${SecApp} "El programa y su ventana."
  !insertmacro MUI_DESCRIPTION_TEXT ${SecEscritorio} "Un icono en el Escritorio. También se le pueden arrastrar películas .html encima."
!insertmacro MUI_FUNCTION_DESCRIPTION_END

Section "Uninstall"
  Delete "$SMPROGRAMS\${NOMBRE}.lnk"
  Delete "$DESKTOP\${NOMBRE}.lnk"
  RMDir /r "$INSTDIR\app"
  Delete "$INSTDIR\${NOMBRE}.exe"
  Delete "$INSTDIR\LEEME.txt"
  Delete "$INSTDIR\Desinstalar.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${DESINST}"
  DeleteRegKey HKCU "Software\Almagre Studios\Exportador"
  MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "¿Borrar también lo que instaló «Instalar lo necesario» (Python propio, Playwright, Chromium y ffmpeg, unos 300 MB) y los ajustes?$\r$\n$\r$\nLos vídeos que hayas exportado no se tocan." /SD IDNO IDNO fin
    RMDir /r "$PROFILE\.claude-hollywood\exportador"
    RMDir "$PROFILE\.claude-hollywood"
  fin:
SectionEnd
'''

LEEME = '''EXPORTADOR · CLAUDE HOLLYWOOD (versión {v}, de prueba) · Windows
Pasa las películas HTML de Claude Hollywood a MP4: 1080p a 60 fps, 1440p, 4K o vertical, con vista previa, cola,
barra de progreso, pausa y reanudación (si se corta, sigue donde iba).

INSTALAR
1. Abre «Exportador-Claude-Hollywood-{v}-setup.exe». No va firmado, así que Windows SmartScreen avisa la primera vez:
   pulsa «Más información» → «Ejecutar de todas formas». Se instala solo para tu usuario, sin permisos de administrador.
   (Sin instalar: descomprime el .zip entero y haz doble clic en «{nombre}.exe».)
2. Hace falta Python 3 (3.9 o más nuevo). Si no lo tienes, el Exportador abre python.org: descarga el instalador para
   Windows, marca «Add python.exe to PATH», instálalo y vuelve a abrir el Exportador.
3. La primera vez prepara su propio entorno de Python (unos segundos). En la ventana, si arriba pone «Falta: …», pulsa
   «Instalar lo necesario» (una sola vez, unos minutos y ~300 MB: Playwright, su Chromium y un ffmpeg propio, todo dentro
   de %USERPROFILE%\\.claude-hollywood\\exportador).

USAR
«Añadir» → elige una película .html → elige el formato → «Exportar ahora». El vídeo va a Vídeos\\Claude Hollywood
(se cambia en «Guardar en»). También puedes arrastrar películas .html sobre el icono del Exportador.

DESINSTALAR
Configuración → Aplicaciones → «{nombre}» → Desinstalar. Pregunta si quieres borrar también lo que se instaló.

SI ALGO FALLA
Mira %USERPROFILE%\\.claude-hollywood\\exportador\\arranque.log y exportador.log, y manda una captura.
'''


def makensis(nsi, defs):
    cmd = ['makensis', '-V2', '-INPUTCHARSET', 'UTF8'] + ['-D%s=%s' % kv for kv in defs.items()] + [nsi]
    subprocess.run(cmd, check=True)


def construir(v):
    obra = os.path.join(DIST, 'win-obra'); shutil.rmtree(obra, ignore_errors=True)
    origen = os.path.join(obra, NOMBRE); os.makedirs(os.path.join(origen, 'app', 'exportador')); os.makedirs(os.path.join(origen, 'app', 'herramientas'))
    ico = os.path.join(obra, 'Exportador.ico')
    icono_png(256).save(ico, sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    for f in ('exportador.py', 'motor.py', 'interfaz.html'): shutil.copy2(os.path.join(AQUI, f), os.path.join(origen, 'app', 'exportador', f))
    shutil.copy2(os.path.join(RAIZ, 'herramientas', 'video.py'), os.path.join(origen, 'app', 'herramientas', 'video.py'))
    open(os.path.join(origen, 'LEEME.txt'), 'w', encoding='utf-8', newline='\r\n').write(LEEME.format(v=v, nombre=NOMBRE))
    v4 = '.'.join((v.split('.') + ['0', '0', '0', '0'])[:4])
    comun = {'NOMBRE': NOMBRE, 'V': v, 'V4': v4, 'ICONO': ico}
    nsi = os.path.join(obra, 'lanzador.nsi'); open(nsi, 'w', encoding='utf-8').write(LANZADOR_NSI)
    makensis(nsi, dict(comun, SALIDA=os.path.join(origen, NOMBRE + '.exe')))
    kb = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fn in os.walk(origen) for f in fn) // 1024
    setup = os.path.join(DIST, 'Exportador-Claude-Hollywood-%s-setup.exe' % v)
    nsi = os.path.join(obra, 'instalador.nsi'); open(nsi, 'w', encoding='utf-8').write(INSTALADOR_NSI)
    makensis(nsi, dict(comun, SALIDA=setup, ORIGEN=origen, KB=str(kb)))
    zp = os.path.join(DIST, 'Exportador-Claude-Hollywood-%s-windows.zip' % v)
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        for dp, dn, fn in os.walk(origen):
            for f in sorted(fn):
                p = os.path.join(dp, f); z.write(p, os.path.relpath(p, obra))
    shutil.rmtree(obra)
    return setup, zp


if __name__ == '__main__':
    if not shutil.which('makensis'): raise SystemExit('Falta NSIS (Linux: sudo apt install nsis · Mac: brew install makensis)')
    v = version(); os.makedirs(DIST, exist_ok=True)
    for f in construir(v): print('%s · %.0f KB' % (f, os.path.getsize(f) / 1024))
