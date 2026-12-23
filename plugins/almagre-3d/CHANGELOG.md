# Changelog · `almagre-3d`

## [1.0.8]
- `LECCIONES-2D.md` al día, con las lecciones de «Etiqueta».

## [1.0.7]
- `LECCIONES-2D.md` al día, con las lecciones de los primeros planos de SKI.

## [1.0.6]
- `LECCIONES-2D.md` al día, con las lecciones de «Hace frío».

## [1.0.5]
- `LECCIONES-2D.md` al día, con las lecciones de «Papel mojado».

## [1.0.4]
- La letra de los diálogos tiene los signos que faltaban («º», «ª», «°», «&», «=», «€», «#», «@», corchetes…).

## [1.0.3]
- `p.muro` admite `y` (la altura de la base), además de `y0`: así la misma escena vale en 2D y en 2.5D.
- La letra de los diálogos tiene «…» (antes salía «?»).

## [1.0.2]
- Puntos de extensión para las variantes: `EXTRA_D` (añadir o cambiar funciones de `D`), `HABLA` (quién dibuja los diálogos) y `ACABADO0` (acabado por defecto). Las películas existentes se ven igual.
- El inspector ya no llama «muy pequeño» a un personaje que mide menos de 60 cm (Ramiro).
- `verifica.py --t` acepta también los segundos separados por comas.

## [1.0.1]
- `verifica.py`, `api.py` y `lecciones.py` son ahora los compartidos por todos los motores de la casa (viven en `Claude-Hollywood/herramientas/`). `api.py` acepta el prefijo: `D.actor`, `p.suelo`, `M3.ladrillo`.
- `build.py` dice en qué archivo está el otro cuando se repite un nombre declarado en una lista (`let a, b`).

## [1.0.0]
- Primera versión: motor WebGL2 propio, plantilla «La hora dorada», inspector en texto, `verifica.py`, `api.py` y `lecciones.py`. Comparte con `sumi-e-canvas-film` el elenco, los materiales pintados, los diálogos, el sonido y el vídeo.
