# Las desventuras de SKI · Capítulo 1 «Fuego de cobertura» · contrato de producción

Es el piloto de una serie nueva, una comedia de aventuras para adultos en YouTube. Antes de escribir una línea, léete:
- `../BIBLIA.md`, la biblia de la serie;
- `GUION.md`, el guion;
- `dialogos.py` → `src/07_dialogos.js`, el guion hablado con los tiempos.

La prioridad es que **parezca el comienzo de algo grande**: luz de cine, nieve que pesa, una guerra que se siente sin enseñar sangre, y comedia en el timing (pausas, reacciones, la cara de los ojos de la máscara). Es el mismo motor que las películas de Ramiro Lagos, pero otro mundo: frío, nocturno, nórdico.

## Reglas de la casa (no se negocian)
- **Busca cada nombre con grep en todo `Claude-Hollywood/` antes de declararlo.** Los módulos se concatenan y `build.py` falla si un nombre se repite.
  - Todo lo tuyo lleva el sufijo **`SK`**.
  - Si es un ayudante privado, además lleva el prefijo de tu módulo (`rep…SK`, `dec…SK`, `son…SK`, `gue…SK`, `rui…SK`).
- **Nunca uses `ctx.filter` en cada cuadro.** Desenfoca, tiñe o pasa a gris una vez en la carga (`LOAD_SK` o `LOAD_SERIE_SK`) y guárdalo en caché.
- **Todo es función de `t`.** Nada de estado entre cuadros: se tiene que poder saltar a cualquier segundo (`?t=SEG`, `__seek`).
- **`dialogos.py` es mío.** No lo ejecutes ni lo edites, y no toques `src/07_dialogos.js`. Si necesitas una marca, una pausa más larga o una línea, pídemelo en tu informe.
- **Solo tocas tus archivos.** Si `build.py` falla por un archivo que no es tuyo, espera un minuto y reintenta; no arregles archivos ajenos.
- **Memoria:** un navegador a la vez por agente, y mira `free -m` (más de 3000 libres) antes de abrirlo. Nunca mates procesos ajenos.
- **No hagas commits.**
- **Sin gore:** las heridas se insinúan con oscuridad, un fogonazo y una mancha pequeña. Después de la máscara, todo es éter negro con reflejo violeta.

## Cómo está montado
- **`build.py`:** motor (`laboratorio/src/01_base.js` + `escenarios/src/*` + `personajes/src/elenco.js` + `marcas/src/marcas.js`) + lo común de la serie (`../src/ski.js` y los numerados de `../src/`) + este capítulo (`src/`). No se prestan decorados de Almagre.
  - Se construye con `python build.py` y sale en `dist/ski-cap1.html`.
- **Pruebas:** `node pruebas/fotos.js 10 40.5 …` hace fotos a 1280×720 en `pruebas/out/`. Con `BARRIDO=0.5 node pruebas/fotos.js` recorre toda la película y cuenta errores. Con `SK_TAG=x` usa una construcción con etiqueta (`python build.py --tag x`), para no pisar a los demás.
- **Montaje:** `src/99_pelicula.js` (`ESCENAS_SK`). Cada escena es una función `sceneXxxSK(t)`; si aún no existe, sale una tarjeta negra con su nombre.
- **Tiempos:** cada escena es un objeto `SKxxx = { A, END, marcas }`. Una marca de línea `k` da su comienzo y `kE` su cierre; las pausas con nombre (`P(2.4, 'clava')`) son la marca donde empieza esa acción.
- **Bocadillos:** `bocPrep`/`bocDraw` (`escenarios/src/17_bocadillos.js`, y la guía «Bocadillos con carácter» en `../../ESCENARIOS.md`).
  - Pon en `POS[who]` la y en pantalla de la cabeza de quien habla; si está en la mitad de abajo, el bocadillo sube.
  - `face` lleva la expresión (`expr: 'sarcasmo'|'alarma'|'risa'|'triste'|'dolor'`) y `casco: true` para SKI antes de la máscara.
- **Cargas:** las de la serie van en `LOAD_SERIE_SK` (en `ski/src`) y las del capítulo en `LOAD_SK` (`src/05_base.js`).
- **Motor:** lee `../../ESCENARIOS.md` (cámara, luz, partículas, tela, agua, estructuras) y mira cómo están rodadas `../../dr-no-consta/src/53_boveda.js` y `54_tejado.js`.
  - Ya existen: `camSet`, `cEnc(x, z, ps, yc, sy, cz, cy)` (en `../src/06_util.js`), `fill`, `fadeTo`, `postFx` y `pxDraw(id, f, x, y, z, o)` para cuadrículas de `ELENCO`.

## SKI (ya hecho: `../src/ski.js`)
- `SKI.frame({ vista: 'tres4'|'lado'|'frente'|'espalda', anim, i|t, expr, dir: -1 })` devuelve la cuadrícula.
  - `SKI.ANIM[vista][anim]` y `SKI.ANIM_T[vista][anim]` dan los cuadros y los segundos por cuadro.
  - `SKI.AVANCE[vista][anim]` es cuánto avanza por cuadro, para que los pies no patinen.
  - `SKI.PIES` es el ancla en el suelo. Está registrado como `ELENCO.ski`.
- **Animaciones a 3/4:** reposo, andar, correr (huida cómica), tajo, guardia, golpe, éter, caída, arrastrarse, levantarse y las expresiones.
- **La vista de diseño** (`../diseno/ski.html`) enseña cada animación.

## Reparto de la producción
| Agente | Archivo | Qué |
|---|---|---|
| **K** | `../src/10_reparto.js` | Los monstruos, SKI con casco, los bocadillos y el dibujo en escena (firmas abajo) |
| **E** | `../src/20_decorados.js` | Los decorados del capítulo y sus efectos (firmas abajo) |
| **C** | `src/65_musica.js` | Toda la música y el sonido del capítulo |
| **D1** | `src/50_guerra.js` | Escenas 1–5: `sceneTrincheraSK`, `scenePagaSK`, `sceneNadieSK`, `sceneContabilidadSK`, `sceneArrastreSK` |
| **D2** | `src/60_ruinas.js` | Escenas 6–11: `sceneRuinasSK`, `sceneEterSK`, `scenePimSK`, `sceneEnganoSK`, `sceneSalaSK`, `sceneFinSK` |

K, E y C trabajan a la vez que D1 y D2. **Las escenas llaman a lo de K y E con guarda** (`typeof repX === 'function'`) y un respaldo sencillo, y al final se encuentran.

## Firmas

### `../src/10_reparto.js` (K)
- **`skiSK(put_, t, x, z, o)`:** SKI en el mundo, con su animación por tiempo (`o.anim`, `o.t0` = cuándo empieza, `o.vista`, `o.dir`, `o.expr`, `o.casco`, `o.k` = escala, `o.luz`).
  - `put_` es la lista de profundidad de la escena: `put_(z, () => dibujo)`.
  - Anota `POS.ski` con la altura de su cabeza en pantalla.
- **`o.casco`:** SKI antes de la máscara. Lleva un casco abollado de soldado con la visera bajada bajo la capucha, y en la sombra solo dos puntos que brillan (blancos o ámbar apagado). Se hace sobre los cuadros de `SKI.frame`, sin tocar `ski.js`.
  - Tiene que funcionar en todas las animaciones de 3/4, incluidas caer y arrastrarse.
- **`monstruoSK(put_, t, id, x, z, o)`** con `id` en: `brann` (minotauro enorme y simpático, con capa gris de capitán y cuaderno de cuentas), `pim` (trasgo pequeño y nervioso, con casco grande), `ogro` (con una olla por casco), `trasgo1`/`trasgo2`/`trasgo3` (la Compañía Gris), `escarchero` (trol de hielo pequeño, de cristal azulado, torpe y resbaladizo) y `brusca` (la cabra: gris, barba, ojos de pupila horizontal, siempre masticando).
  - Todos en pixel art al nivel de SKI y en 3/4, con reposo, andar y lo que pida el guion:
    - Brann: apuntar en el cuaderno, señalar.
    - Trasgos: ¡hurra!, arrastrar el carro.
    - Escarchero: atacar, resbalar, caer.
    - Pim: atrapado y correr.
    - Brusca: masticar y mirar.
  - Cada uno en ELENCO, con su voz.
- **`BOCADILLOS` y nombres:**
  - `ski`: papel de contrato rasgado, tinta negra; su retrato sale de `SKI.frame` con la expresión (y con casco si `face.casco`).
  - `grimr`: piedra tallada con runas ámbar en el borde; el retrato es la máscara sola, encendida.
  - `brann`: cuero con remaches. `pim`: papel de estraza. `ogro`: hierro de olla. `trasgos`: estraza, para el coro.
  - Los nombres: SKI, GRÍMR, BRANN, PIM, OGRO, LA COMPAÑÍA.
- **`eterFxSK(x, y, z, t0, o)`:** el efecto del éter sobre cualquier punto (brota, cubre, brilla y se alisa, con reflejo violeta), para la escena del éter y para cada herida.
- **`carroPagaSK(put_, t, x, z, o)`:** el carro de la paga, con cofres y ruedas que crujen.

### `../src/20_decorados.js` (E)
Todos son mundos 2.5D del motor (suelo, profundidad, luz). Usa `escenarios` (`10_mundo`, `01_luces`, `13_particulas`, `26_estructuras`).
- **`trincheraSK(put_, t, o)`:** trinchera nevada de noche, con sacos terreros, tablones, faroles y alambre. Al fondo, en el horizonte, la refinería con chimeneas que arden. Nieve que cae. Con `o.bengala` (t0) se ilumina con una luz blanca que baja colgada, y las sombras se mueven.
- **`tierraNadieSK(put_, t, o)`:** cráteres, alambradas, nieve sucia, humo y restos. `o.explosiones` = `[[t, x, z], …]` da fogonazos, nieve que sube y temblor de cámara (`tiembleSK(t, …)`).
- **`grietaSK(t, t0)`:** la nieve que cede y la caída a oscuras.
- **`ruinasSK(put_, t, o)`:** la cueva de hielo con luz azul, columnas nórdicas con runas que se encienden con `o.runas` (t0), y los Huecos: estatuas de éter negro con forma de gente, en las paredes. El pedestal con la máscara (`o.mascara`: si está en él).
- **`lomaSK(put_, t, o)`:** la loma al amanecer, con la guerra entera abajo (ejércitos diminutos, refinerías, humo) y el sol saliendo detrás. `o.circulo` (t0): la nieve se abre en un círculo de luz ámbar.
- **`tunelMundosSK(t, t0)`:** la caída entre colores (franjas de mundos que pasan).
- **`almacenSK(put_, t, o)`:** el almacén, decorado recurrente de la serie. Es un pasillo infinito de estanterías con frascos y cajas etiquetados que se pierden en la niebla, suelo de madera, y un reloj de pared. Con `o.frasco` se ve el frasco «Pierna izq. (parcial)» bien legible donde diga la escena. `o.brilla` (t0): el suelo brilla para el siguiente salto.
- **`nieveSK(t, o)`:** nieve que cae, en capas, por delante y por detrás.

### `src/65_musica.js` (C)
- **La infraestructura:** `filmEventsSK()`, `filmAudioInitSK()` y `filmBedsSK(t, n)`.
- **Música:**
  - un tema de SKI silbable, que se oye en versión de huida (pizzicato y metales cómicos) y en versión épica;
  - para Hvítmark, folk nórdico (tambores de marco, zanfona, voces graves);
  - el acorde de Grímr: una sola nota grave de piedra;
  - en la cueva, coro sin palabras y campanas de hielo;
  - la épica del engaño, cortada con un disco rayado;
  - en la sala de espera, un reloj y una caja de música desafinada.
- **Sonido:** artillería lejana y cercana, bengalas, nieve, espadas, el obús con pitido de oídos, el éter (viscoso y brillante), runas que se encienden, el salto entre mundos y la cabra.
- **Volumen:** −14 LUFS en conjunto, con pico por debajo de 0,85.
- Publica en `SON_SK` los tiempos que las escenas quieran seguir: los golpes de la épica, el disco rayado y los fogonazos de la artillería.
