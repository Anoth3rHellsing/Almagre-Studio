@echo off
rem Claude Hollywood · abre el Exportador de vídeo (vista previa, cola, 1080p a 60 fps, reanudar). Doble clic, o arrastra películas .html encima.
chcp 65001 >nul
cd /d "%~dp0"
where pyw >nul 2>nul && (start "" pyw -3 "exportador\exportador.py" %* & exit /b)
where pythonw >nul 2>nul && (start "" pythonw "exportador\exportador.py" %* & exit /b)
echo.
echo   Para exportar las peliculas a video hace falta Python (es gratis).
echo   Se abrira la pagina de descarga: instala Python y marca la casilla "Add python.exe to PATH".
echo   Despues vuelve a hacer doble clic en "Exportador".
echo.
start "" https://www.python.org/downloads/
pause
