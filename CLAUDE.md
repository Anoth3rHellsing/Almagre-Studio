# CLAUDE.md · Almagre Studio

Este repositorio es un estudio de películas animadas hechas solo con código: un HTML, Canvas 2D y WebAudio, sin librerías. Aquí vive el skill `sumi-e-canvas-film`, sus motores y las películas hechas con él.

## Por dónde empezar
- **El skill (edición pública):** `plugins/sumi-e-canvas-film/skills/sumi-e-canvas-film/SKILL.md`. Es el procedimiento completo: guion, mapas, personajes, sonido y verificación.
- **La variante 3D:** `plugins/almagre-3d/skills/almagre-3d/SKILL.md` (motor WebGL2 propio, con su versión y su `sync.py`). `motor/base/` es copia de Claude-Hollywood; lo demás se edita allí.
- **Almagre 2D y 2.5D (pixel art):** `plugins/almagre-2d/` (plano con profundidad, series SKI y Ramiro Lagos) y `plugins/almagre-2-5d/` (los mismos personajes como recortes en el mundo 3D). `motor/mundo` y `motor/reparto` se editan en almagre-2d y `motor/3d` en almagre-3d; la 2.5D solo tiene propio `motor/25d`.
- **Almagre Música (canciones para juegos y películas):** `plugins/almagre-musica/skills/almagre-musica/SKILL.md`. Motor propio en `assets/plantilla/motor`, que se edita ahí; `scripts/verifica.py` mide y dibuja cada canción.
- **Manuales:**
  - `Claude-Hollywood/ESCENARIOS.md`: mapas 3D, el estándar actual;
  - `Claude-Hollywood/FONDOS.md`: acuarela y papel;
  - `Claude-Hollywood/RIG.md`: personajes 2.5D;
  - `Claude-Hollywood/LEGADO.md`: acuarela, papel, siluetas, rig y magia de tinta (Almagre lo usa para árboles y entorno);
  - `Claude-Hollywood/REGLAS.md`: lo mínimo para arrancar una producción;
  - `Claude-Hollywood/LECCIONES.md`: todo lo aprendido y el catálogo de errores. Son 100 000 tokens: búscalo por síntoma con `python Claude-Hollywood/herramientas/lecciones.py síntoma`.
- **Película de referencia:** `Claude-Hollywood/vapor-y-bit/`, con su guion por tiempos en `GUION.md`.
- **Plantillas que funcionan** (en `plugins/sumi-e-canvas-film/skills/sumi-e-canvas-film/assets/`): `plantilla/` (Escenarios) y `plantilla-2d/` (Lienzo: acuarela, tinta, papel y gouache). El motor Lienzo se edita en `Claude-Hollywood/lienzo/src/` y `sync.py` lo copia; su guía es `references/LIENZO.md`.
- **Otros repositorios de Almagre Studios:**
  - [AlmagreStudios-peliculas](https://github.com/Anoth3rHellsing/AlmagreStudios-peliculas): el archivo. Películas terminadas (HTML), versión archivada de los juegos y capturas de revisión. Aquí no se versionan `dist/`, `peliculas/*.html` ni `capturas/`.
  - [AlmagreStudios-ArchivosdeAgua](https://github.com/Anoth3rHellsing/AlmagreStudios-ArchivosdeAgua): los juegos (*Archivos de A.G.U.A.* y el arcade de *Agua pasada*), con una copia de lo que toman de aquí en `vendor/` que se actualiza con su `traer.py`.

## Comandos
```bash
python Claude-Hollywood/vapor-y-bit/build.py            # construye una película → dist/*.html (+ -artifact.html)
python Claude-Hollywood/mapa-almagre/build.py           # el mapa de Almagre en el datapad de Ramiro → dist/mapa-almagre.html; node pruebas/capturas.js saca capturas
python plugins/sumi-e-canvas-film/sync.py               # copia motor y guías al skill público, sincroniza la versión en SKILL.md y READMEs, prueba la plantilla y rehace dist/sumi-e-canvas-film.zip
python Claude-Hollywood/herramientas/verifica.py CARPETA|pelicula.html  # revisa una película entera (Lienzo, 3D o un HTML de Escenarios) y deja una hoja de contacto
python plugins/sumi-e-canvas-film/sync.py --check       # comprueba sin modificar archivos que el skill público, las versiones y el zip están al día (usado en CI)
python plugins/almagre-3d/sync.py                         # lo mismo para la variante 3D (también con --check); hay que pasarlo si cambia algo que copia de Claude-Hollywood
python plugins/almagre-2d/sync.py && python plugins/almagre-2-5d/sync.py   # las variantes de pixel art, en este orden y después de almagre-3d (también con --check)
python plugins/almagre-musica/sync.py                      # el skill de música (también con --check)
cd Claude-Hollywood/peliculas && python ../herramientas/video.py   # cada película de la carpeta → .mp4 (YouTube); la carpeta es local: copia ahí los HTML del archivo o de dist/
python Claude-Hollywood/herramientas/convertir-a-mp4.pyw          # lo mismo con ventana (o doble clic en «Claude-Hollywood/Convertir a MP4»)
python Claude-Hollywood/exportador/exportador.py                 # el Exportador: vista previa, cola, progreso, 1080p60/1440p/4K/vertical y reanudación si se corta (o doble clic en «Claude-Hollywood/Exportador»)
cd Claude-Hollywood/peliculas && python ../herramientas/video.py --vertical   # en vertical 9:16 (Reels, Shorts, TikTok) → *-vertical.mp4
python Claude-Hollywood/herramientas/clips.py      # los clips de herramientas/clips.json → peliculas/clips/*.mp4 (verticales, con gancho); --serie risas: los 22 momentos graciosos
claude plugin validate . && claude plugin validate plugins/sumi-e-canvas-film --strict
```
Modo prueba de cualquier película: abrir con `?t=SEG`. Funciones disponibles: `window.__seek(t)`, `__perf(t)`, `__audioTest()`, `__renderSong(t0, dur)`.

## Reglas de la casa
- **Busca un nombre antes de declararlo.** Los módulos se concatenan, así que una función repetida pisa a otra sin aviso (ya pasó con `paintShelf`).
- **Para episodios nuevos que encadenan módulos de la temporada:** usa el constructor compartido `Claude-Hollywood/herramientas/construir.py` (`construir(..., desde=...)`) en vez de duplicar `PRESTADOS` y `PARCHES`.
- **Nunca uses `ctx.filter` en cada cuadro.** Desenfoca una vez en la carga (`sprBlur`).
- **Todo es función del tiempo `t`.** Nada de estado que dependa de los Hz de la pantalla.
- **Verifica antes de entregar:**
  - capturas por escena en hojas de contacto;
  - barrido de errores por toda la línea de tiempo;
  - prueba de todos los eventos de audio;
  - volumen medido en LUFS.
- **Al tocar el motor o las guías:**
  - ejecuta `sync.py`;
  - sube `version` en `plugins/sumi-e-canvas-film/.claude-plugin/plugin.json` (`sync.py` la copia al §0 del `SKILL.md` y a `README.md` / `README.en.md`, y actualiza `CHANGELOG.md`).
- **Propón actualizar la skill.** Si el usuario tiene el skill instalado (plugin de Claude Code o zip en claude.ai) y su versión es menor que la de `plugin.json` en `main`, propónle actualizarlo una vez, en una frase. Los comandos están en el §0 del `SKILL.md` y en «Actualizar» del README. Nunca actualices sin su permiso.
- **Cada película nueva deja sus lecciones** en `Claude-Hollywood/LECCIONES.md`.
- **Al terminar una película:** su HTML completo va a `peliculas/` de AlmagreStudios-peliculas (y las capturas que valga la pena guardar, a `capturas/<película>/`). Aquí queda solo el código.
- **Si cambias algo que usan los juegos** (motor, zonas de `mapas/`, elenco, marcas o un decorado prestado): avisa para ejecutar `python traer.py` en AlmagreStudios-ArchivosdeAgua y volver a pasar su bot.

## Aportar lecciones (recomendado, nunca obligatorio)
Si usas este repositorio o el skill para crear algo, lo que aprendas puede mejorar la próxima película de todos. Se agradece mucho, pero es opcional.

- **Pregunta una sola vez**, al terminar la primera entrega:
  > ¿Te gustaría que, cuando aprendamos algo útil, te proponga compartirlo con el proyecto? Siempre te enseñaré el texto antes y no incluye datos personales.
- **Guarda la respuesta** en `~/.claude/sumi-e-canvas-film/aportes.json` (o en la memoria de Claude) y mírala antes de preguntar.
- **Si dice que no, no se insiste.** Solo se retoma si el usuario lo pide.
- **Si dice que sí, cada aporte se aprueba por separado:**
  1. Redacta la lección: qué pasó, por qué y la regla, con el fragmento mínimo de código si ayuda.
  2. Quita cualquier dato personal:
     - nombres, correos, rutas y enlaces privados;
     - clientes y proyectos;
     - el contenido propio del usuario;
     - material con derechos de terceros.
  3. Enséñale el texto exacto y envíalo solo con un sí explícito.
  4. Abre un issue con la plantilla «Aportar una lección» (`.github/ISSUE_TEMPLATE/leccion.yml`, etiqueta `leccion`). Si no hay acceso a GitHub, dale el enlace: https://github.com/Anoth3rHellsing/Almagre-Studio/issues/new?template=leccion.yml
  5. Como mucho, propón un aporte por entrega.

Quien colabora directamente en el repo puede abrir un pull request que añada su lección a `Claude-Hollywood/LECCIONES.md`, con las mismas reglas sobre datos personales.

El procedimiento detallado está en `references/PRODUCCION.md` del skill.
