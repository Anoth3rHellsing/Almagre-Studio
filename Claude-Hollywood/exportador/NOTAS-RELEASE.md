Pasa las películas HTML de Claude Hollywood a MP4: 1080p a 60 fps, 1440p, 4K o vertical 9:16, con vista previa, cola, barra de progreso, pausa y reanudación (si se corta, sigue donde iba). Al terminar comprueba los fotogramas y mide el volumen en LUFS.

## Descargas

| Sistema | Archivo |
|---|---|
| **Mac** (macOS 11 o posterior) | `Exportador-Claude-Hollywood-__V__.dmg` · de reserva, `…-mac.zip` |
| **Windows** (10 y 11) | `Exportador-Claude-Hollywood-__V__-setup.exe` · sin instalar, `…-windows.zip` |

## Instalar

**Mac**
1. Abre el `.dmg` y arrastra **Exportador Claude Hollywood** a **Aplicaciones**.
2. No va firmada, así que la primera vez macOS la bloquea:
   - macOS 15 o posterior: Ajustes del Sistema → Privacidad y seguridad → «Abrir igualmente»;
   - macOS 14 o anterior: clic derecho → Abrir.

**Windows**
1. Abre el `-setup.exe`. Tampoco va firmado: en SmartScreen pulsa «Más información» → «Ejecutar de todas formas».
2. Se instala solo para tu usuario, sin pedir permisos de administrador, y deja accesos directos en el menú Inicio y en el Escritorio.
3. Se desinstala desde Configuración → Aplicaciones.

**En los dos**
- Hace falta Python 3.9 o posterior. Si no lo tienes, el Exportador abre python.org para descargarlo (en Windows, marca «Add python.exe to PATH»).
- La primera vez, si arriba pone «Falta: …», pulsa **«Instalar lo necesario»**. Se hace una sola vez: unos minutos y unos 300 MB (Playwright, su Chromium y un ffmpeg propio).
- Todo queda en `~/.claude-hollywood/exportador`.

## Usar
«Añadir» → elige una película `.html` → elige el formato → «Exportar ahora». También puedes arrastrar películas sobre el icono.

Si algo falla, mira `arranque.log` y `exportador.log` en `~/.claude-hollywood/exportador`.
