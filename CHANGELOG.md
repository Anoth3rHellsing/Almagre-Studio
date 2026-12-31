# Changelog · Almagre Studio (`sumi-e-canvas-film`)

Registro de versiones del skill `sumi-e-canvas-film` y mejoras del estudio. La versión vigente vive en [`plugins/sumi-e-canvas-film/.claude-plugin/plugin.json`](plugins/sumi-e-canvas-film/.claude-plugin/plugin.json) y `plugins/sumi-e-canvas-film/sync.py` la propaga automáticamente a `SKILL.md`, `README.md` y `README.en.md`.

## [1.37.11] — Integración de ramas históricas
- La última tarde (lobo 3D low poly), conservando el motor GPU y el banco de tres planos vigentes.
- Exportación MP4 reanudable, con bloques y firma de ajustes.
- Protecciones de ganancia inicial de koto y ruido, conservando las protecciones actuales.
- Lecciones anteriores conciliadas sin degradar versiones.

## [1.37.10] — Lecciones de «Papel mojado»
- `LECCIONES.md`: un motor dentro de otro, recortar todo al cargar, el mismo papel en el primer plano y en el general, esfuerzos que fallan antes de salir, vacíos con algo pequeño dentro y exportar con la gráfica las películas con WebGL.

## [1.37.9] — Lecciones de «El anterior»
- `LECCIONES.md`: decorados prestados con su luz, bocadillos que se apartan de la boca y de lo que nombran, huecos que se deshacen en rachas y cómo mirar una carga larga antes de recortarla.

## [1.37.8] — Lecciones de «Etiqueta»
- `LECCIONES.md`: insertos en vez de ampliar ropa negra, un plano para quien escucha, luz para quien actúa en penumbra, bocadillos que no saltan en un corte y ensayar en la carga los cuadros lentos.

## [1.37.7] — Primeros planos de SKI
- `LECCIONES.md`: posturas en vez de caras repetidas, girar la cabeza en el parpadeo y volúmenes calculados en hilos aparte durante la carga.

## [1.37.6] — Lecciones de «Hace frío»
- `LECCIONES.md`: decorados de noche pintados de día, una sola fuente por luz, multitudes que crecen con el coro, paredes en corte y cómo bajar la carga y los tirones de una película larga.

## [1.37.5] — Lecciones de «Papel mojado»
- `LECCIONES.md`: cómo contar una historia que aproveche el cartón de Almagre 2.5D (piezas desplegables, planos de lado, manchas en el suelo, colores claros).

## [1.37.4] — Los signos que faltaban
- La letra de píxel de los diálogos tiene «º», «ª», «°», «&», «=», «€», «$», «#», «@», corchetes, «<», «>» y comillas inglesas: antes salían como «?».

## [1.37.3] — Los puntos suspensivos
- La letra de píxel de los diálogos tiene «…»: antes salía «?». Las películas hechas no lo usaban y no cambian.
- Almagre 2D 1.0.1, 2.5D 1.0.1 y 3D 1.0.3: arreglados los fallos encontrados al rodar «Peaje» (cada uno en su changelog).

## [1.37.2] — «Peaje», el mismo corto en 2D y en 2.5D
- Lecciones de rodar una historia de SKI con Almagre 2D y con Almagre 2.5D, y medidas de los tres motores con el mismo método. El motor no cambia.

## [1.37.1] — *Las desventuras de SKI*, hasta el capítulo 9
- Lecciones de las temporadas 1 y 2 de SKI, de *Alta voz* y del Exportador (los números 1.35.17–1.35.23 de su rama). El motor no cambia.

## [1.37.0] — El mar y el bosque con GPU
- Nuevo módulo de Escenarios, `28_gl.js` (WebGL2 del navegador, sin librerías): **`glMar`** (mar abierto con oleaje, espuma, islas y presets de tarde, atardecer, tormenta y noche; con `playa`, también la orilla) y **`glBosque`** (unos 1700 pinos, rocas, hierba al viento, niebla, rayos de luz y luciérnagas). Se pegan en el lienzo 2D y todo lo demás del motor va encima.
- Banco de pruebas en `Claude-Hollywood/escenarios/banco-gl/`: mar, bosque y playa, cinco segundos de cada uno.
- Guía «Entornos GPU» en `ESCENARIOS.md`. Las películas que no los usan no cambian.

## [1.36.1] — Almagre 2D y Almagre 2.5D
- Dos skills nuevos, cada uno con su versión y su changelog: [`almagre-2d`](plugins/almagre-2d/) (pixel art en 2D con profundidad, series SKI y Ramiro Lagos) y [`almagre-2-5d`](plugins/almagre-2-5d/) (los mismos personajes como recortes de cartón en un mundo 3D). Un mismo archivo de escenas funciona en los dos.
- `api.py` conoce los motores nuevos y `verifica.py --t` acepta los segundos separados por comas.
- Los motores Escenarios y Lienzo no cambian.

## [1.36.0] — *Lienzo*: el 2D pintado tiene motor
- **Motor Lienzo** (`Claude-Hollywood/lienzo/src/`, plantilla `assets/plantilla-2d/`): una escena se describe una vez, por capas con profundidad, y se pinta en acuarela, tinta sumi-e, papel recortado o gouache. Hasta ahora esas técnicas solo estaban explicadas; el skill no traía código que funcionara.
  - Personajes articulados que caminan sin patinar, con poses, caras, telas al viento y objetos en la mano; viento en las ramas, agua con reflejo, niebla, humo, pétalos, nieve, lluvia y luces.
  - Cámara con encuadre automático (horizontal y vertical), escenas que se pintan solas, transiciones de tinta y de página, letra de cuento sobre tira de papel, instrumentos acústicos sintetizados y partitura en texto.
  - Demo de 66 s: *La carta de las cuatro estaciones*, una estación por material.
- **`verifica.py`**: una orden construye, revisa cada toma y diálogo (cortados, tapados, que flotan, confundidos con el fondo, letra sobre la cara), errores, determinismo y volumen, y deja una hoja de contacto. Sirve para Lienzo, para Almagre 3D y para cualquier HTML de Escenarios ya hecho, sin tocar su motor.
- **`api.py` y `lecciones.py`**: la referencia sale de los comentarios del código, y las lecciones se buscan por síntoma en vez de leerse enteras (100 000 tokens).
- **`SKILL.md` pasa de 33 KB a 8 KB:** lo largo se conserva en `GUIA-ESCENARIOS.md`, `ALMAGRE.md` y `PRODUCCION.md`, y se lee solo cuando toca.
- `sync.py --check` compara el contenido del zip y no sus bytes, que cambian con la versión de zlib.
- El motor Escenarios y las películas no cambian.

## [1.35.23] — *Fuera de cámara* (especial de Navidad)
- Añadido el especial de Navidad de Ramiro Lagos (*Fuera de cámara*, 22:48): decorados con luz horneada, personajes iluminados por píxel y modo ligero para equipos sin tarjeta gráfica.
- Nuevo módulo del motor: bocadillos con carácter (`escenarios/src/17_bocadillos.js`).
- El reparto de SKI (`ski/src/`, `ski/cruce/src/`), sin sus capítulos: lo usa el especial.
- Los números 1.35.17–1.35.22 son de la rama de *Alta voz* y SKI, que todavía no está en `main`.

## [1.35.16] — *Panorama para mordisquear* (ep. 37)
- Añadido el episodio 37 (*Panorama para mordisquear*, Ramiro 20), su short (*Hay un topo*) y sus miniaturas en la tabla de la temporada y en las lecciones.
- Nuevo personaje Tequila, bar de cine negro con lamas en dos pasadas y pared de recortes.
- Infraestructura del repositorio:
  - Constructor compartido [`Claude-Hollywood/herramientas/construir.py`](Claude-Hollywood/herramientas/construir.py) para las 39 producciones que encadenan módulos y parches de la temporada 2+.
  - Sincronización automática de versión hacia `README.md` y `README.en.md` + modo `--check` en `sync.py`.
  - Flujo de CI en GitHub Actions (`.github/workflows/ci.yml`).
  - Eliminado el experimento `civ6-almagre/` para reducir el peso del repositorio.

## [1.35.15] — *Sin tiempo para marchitarse* (short y render)
- Render verificado y lecciones del short vertical (*Una fotocopia no se moja*) y de las miniaturas.

## [1.35.14] — *Sin tiempo para marchitarse* (ep. 36)
- Añadido el episodio 36 (*Sin tiempo para marchitarse*, Ramiro 19): Rejilla en gris con repintado selectivo de color, ventana con goteo sincronizado y circular animada.

## [1.35.13] — *Nunca digas cuac jamás* (short y miniaturas)
- Render verificado y lecciones del short (*Su fotocopia se lo sabe todo*) y sus miniaturas.

## [1.35.12] — *Nunca digas cuac jamás* (ep. 35)
- Añadido el episodio 35 (*Nunca digas cuac jamás*, Ramiro 18): máquina de escribir sincronizada carácter a carácter y corte de sonido de la cabina.

## [1.35.11] — *Un pato nunca es suficiente* (ep. 34)
- Añadido el episodio 34 (*Un pato nunca es suficiente*, Ramiro 17, Carnaval), su short y lecciones verificadas.

## [1.34.x] — `SKILL.md` ligero y aviso de actualización
- Separación de `REGLAS.md` (arranque mínimo) y `LEGADO.md` (motor anterior), manteniendo `SKILL.md` ligero.
- Especial *¿Truco o pato?* en la tabla de la temporada y arreglos en las zonas compartidas de Almagre (La Playa, La Ribera y La Reserva).
- Comprobación automática de versión al inicio de cada sesión (§0 de `SKILL.md`).
