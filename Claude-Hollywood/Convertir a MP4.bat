@echo off
rem Claude Hollywood · abre la ventana «Película → MP4». Doble clic, o arrastra una película .html encima.
chcp 65001 >nul
cd /d "%~dp0"
where pyw >nul 2>nul && (start "" pyw -3 "herramientas\convertir-a-mp4.pyw" %* & exit /b)
where pythonw >nul 2>nul && (start "" pythonw "herramientas\convertir-a-mp4.pyw" %* & exit /b)
echo.
echo   Para convertir las peliculas a MP4 hace falta Python (es gratis).
echo   Se abrira la pagina de descarga: instala Python y marca la casilla "Add python.exe to PATH".
echo   Despues vuelve a hacer doble clic en "Convertir a MP4".
echo.
start "" https://www.python.org/downloads/
pause
