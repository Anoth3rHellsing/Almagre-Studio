# Producción: modos, tiquete, archivo y lecciones

Léelo cuando haya un tiquete, cuando el usuario pida el modo auto o asistido, al archivar en los repositorios de Almagre o al proponer una lección.

## Modos de trabajo y tiquete de producción
El modo llega como argumento (`/sumi-e-canvas-film control|auto|asistido`; `assisted` = `asistido`) o en el campo «modo» del tiquete; sin nada, **control**.

**El tiquete** (opcional) es un formulario del usuario para pedir películas. Su fuente está en `assets/tiquete.html` (en inglés, `assets/ticket.html`): se publica como artifact con base de datos, y el usuario comparte su enlace. Las dos versiones guardan los mismos campos y valores; solo cambian los textos de la página.
- **Cómo leerlo:** con `ArtifactData` → `list` de la colección `tickets` (un documento por tiquete; el que está en estado `listo` es el pedido). Si el usuario pega un bloque que empieza por `# TIQUETE` (o `# TICKET`, la versión inglesa), ese es el mismo contenido; con el tiquete en inglés, responde en inglés. Sin tiquete, el pedido llega por el chat.
- **Campos:**
  - ficha: título, duración, estilo, universo, estado, modo;
  - `logline` y `tono`;
  - `sagrado` (no se toca) y `noquiero`;
  - `personajes[]` (nombre, silueta, pelo, magia, quién es);
  - `lugares[]` (cuándo, cómo, qué reacciona);
  - `bloques[]` (desde, hasta, prioridad 1–3, qué se ve, qué se oye, cámara);
  - técnica, `refs` y `notas`;
  - `claude` (`nota`, `preguntas[{q, a}]`, `supuestos[]`), que es donde escribe Claude.
- **Escribir en él:** `update` del documento con el `if_version` leído, cambiando solo `claude` y `estado` y poniendo `updatedAt` a la hora actual (ISO), o la página no lo toma. Nunca se reescriben los campos del usuario.

**Control (por defecto)**
1. Lee el pedido o el tiquete. Si falta algo que cambia el resultado, haz **una sola ronda de 3–5 preguntas** (en el chat y también en `claude.preguntas`). Lo que se pueda decidir sin cambiar mucho, no lo preguntes.
2. Con las respuestas, o sin ellas si no llegan o no convencen, **toma el control**: completa los huecos para que se sienta entero.
3. Deja **a la vista lo que decidiste** antes de construir, en `claude.supuestos` y en una lista corta al empezar. Así se corrige pronto.

**Auto**
- Bastan la idea y lo sagrado. Puedes cambiar casi todo: planos, efectos, escenas nuevas, música, orden de bloques, personajes secundarios.
- **Lo sagrado y lo de «NO quiero» no se tocan sin permiso.** Si una idea lo necesita, o si el resultado se aleja de la `logline`, para y manda un pitch de dos líneas (qué cambia y por qué mejora) y espera el sí.
- Si nadie responde, sigue por el camino que no lo toca.

**Asistido**
- No se construye nada todavía. Primero se conversa:
  - propuesta de enfoque (aspecto, personajes, decorado, guion por planos);
  - riesgos técnicos y lo que el motor aún no hace bien.
- Se itera hasta que los dos estén conformes, rellenando juntos el tiquete.
- **Solo con un sí explícito** («listo», «dale») empieza la creación, ya en modo control con el plan aprobado.

**En los tres:** al entregar, pon el tiquete en `entregado` y escribe en `claude.nota` qué se hizo y dónde está.

## Entrega y archivo
- **Entregar:** publica la película como artifact y envía también el `.html` completo. Resume actos y escenas y avisa de lo no verificable (balance de audio sin escuchar, FPS con GPU real, fuentes sin internet). Tras la primera entrega, «Aportar lecciones».
- **El código vive en el repo de trabajo** (`Claude-Hollywood/<película>/`: `src/`, `build.py`, `GUION.md`). `dist/` no se versiona: se regenera con `build.py`.
- **Las películas terminadas y las capturas se archivan aparte**, en el repositorio `Anoth3rHellsing/AlmagreStudios-peliculas`:
  - `peliculas/<nombre>.html`: el HTML completo final (no la variante `-artifact`);
  - `capturas/<película>/`: las hojas de contacto y capturas de revisión que valga la pena guardar;
  - añade la película a su `README.md`.

  Así el repo de trabajo no crece con cada versión. Los MP4 no se suben a ningún repositorio.
- **El juego** (*Archivos de A.G.U.A.* y el arcade de *Agua pasada*) vive en `Anoth3rHellsing/AlmagreStudios-ArchivosdeAgua`, con una copia de todo lo que toma de las películas en `vendor/`. Si cambias una zona, el motor o el elenco que el juego usa, avísalo: allí se actualiza con `python traer.py` y se vuelve a probar.
- Si existe la carpeta del usuario, copia ahí código, biblia y lecciones nuevas (y añade a su `LECCIONES.md` lo aprendido).

## Aportar lecciones (opcional, nunca obligatorio)
El skill mejora con lo que aprende cada película (`references/LECCIONES.md`). Quien quiera puede compartir lo que aprendió para que la siguiente película de todos salga mejor. Es una invitación: si no, no pasa nada.

**Preguntar una sola vez:**
- **Cuándo:** al terminar la primera entrega, nunca en medio del trabajo.
- **Qué decir**, en una o dos frases:
  > Este skill se alimenta de lecciones de quienes lo usan. ¿Te gustaría que, cuando aprendamos algo útil (un error y su arreglo, una técnica que funcionó), te proponga compartirlo con el proyecto? Siempre te enseñaré el texto antes y no incluye datos personales.
- **Guardar la respuesta** para no volver a preguntar:
  1. en Claude Code, en `~/.claude/sumi-e-canvas-film/aportes.json` con `{"preguntado": true, "acepta": true|false, "fecha": "…"}`;
  2. si no hay archivos persistentes, en la memoria de Claude si está activa;
  3. si no hay ninguna de las dos, en la biblia o las notas del proyecto («aportes: sí/no»).
  Antes de preguntar, mira si ya existe la respuesta.
- **Si dice que no:** no se vuelve a mencionar. Solo se retoma si el propio usuario lo pide más adelante («quiero aportar esta lección»).

**Si dice que sí, cada aporte se pide por separado:**
1. **Redacta la lección** en el estilo de `LECCIONES.md`: qué pasó o qué funcionó, por qué, y la regla. Añade el fragmento mínimo de código o los valores si ayudan.
2. **Límpiala de datos personales.** Solo debe quedar conocimiento para crear. Quita:
   - nombres de personas, correos, usuarios y rutas del equipo;
   - enlaces privados y nombres de clientes, empresas o proyectos;
   - el guion, los personajes o las marcas propias del usuario, salvo que los ofrezca él;
   - contenido con derechos de terceros.
3. **Enséñale el texto exacto** y pregunta: «¿Lo comparto así?». Sin un sí explícito a ese texto, no se envía nada. Si lo cambia, se envía su versión.
4. **Envíalo como issue** en `Anoth3rHellsing/Almagre-Studio` con la plantilla «Aportar una lección»: título «Lección: …» y etiqueta `leccion`.
   - Con acceso a GitHub (herramientas de GitHub o `gh`), créalo tú.
   - Sin acceso, dale este enlace para que lo abra él: `https://github.com/Anoth3rHellsing/Almagre-Studio/issues/new?template=leccion.yml`
5. **Confirma** con el enlace del issue y sigue con el trabajo. No propongas más de un aporte por entrega.

El mantenedor revisa los issues y pasa a `LECCIONES.md` lo que sirve para todos.
