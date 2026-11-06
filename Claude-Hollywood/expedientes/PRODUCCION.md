# Producción de los Expedientes · instrucciones para quien construye

Lee primero `GUION.md` (qué se hace y por qué) y después esto (cómo). El modelo es la campaña de *Agua pasada*: `campana-final/build.py` y `campana-final/src/80_campana.js`, con sus lecciones en `LECCIONES.md` («Campaña del final de temporada» y «Vertical para móvil y clips»). Las reglas generales de la casa están en `REGLAS.md`.

## Arquitectura

```
expedientes/
  GUION.md            el guion de los ocho shorts y los textos para publicar
  PRODUCCION.md       esto
  build.py            python build.py [película…]  → dist/expedientes-<película>.html (+ -artifact.html)
  src/
    shell.html        la página 9:16 (copiar la de campana-final/src/shell.html y cambiar título, descripción y aria-label)
    80_expedientes.js la capa común: línea de tiempo, gancho, etiqueta, parpadeos, tarjeta del archivo y su sonido
  casos/
    graznar.js        const EXP_CASOS = [ {…expediente 1…}, {…expediente 2…} ]
    nada-dos-veces.js, desde-rejilla.js, servicio-secreto.js, planta-99.js, pato-de-oro.js, agua-pasada.js
  pruebas/
    vertical.js       node pruebas/vertical.js dist/x.html --dlg | --cap pre t… | --barrido t0 t1 dt | --audio
  dist/               no se versiona
```

**Orden de concatenación por película:** las mismas partes que el `build.py` de la película (núcleo `laboratorio/src/01_base.js`, `escenarios/src/*.js`, elenco, marcas, sus `PRESTADOS`, `mapas/src/*.js` si la película los usa, y su `src/*.js`), después `casos/<película>.js` y, al final, `src/80_expedientes.js`. `build.py` saca los `PRESTADOS` de cada película con el mismo truco de `campana-final/build.py` (`exec` del tramo entre `PRESTADOS` y `def main`) y mira si su `build.py` incluye `mods('mapas', 'src')`. *Licencia para graznar* no usa `mapas/`.

**Películas y archivos de salida:**

| clave | carpeta de la película | salida |
|---|---|---|
| `graznar` | `graznar/` | `dist/expedientes-graznar.html` (expedientes 1 y 2) |
| `nada-dos-veces` | `nada-dos-veces/` | `dist/expedientes-nada-dos-veces.html` (3) |
| `desde-rejilla` | `desde-rejilla/` | 4 |
| `servicio-secreto` | `servicio-secreto/` | 5 |
| `planta-99` | `planta-99/` | 6 (la película es vertical de origen: `FILM.vertical = true`, no se reencuadra) |
| `pato-de-oro` | `pato-de-oro/` | 7 |
| `agua-pasada` | `agua-pasada/` | 8 |

## Los datos de un expediente (`casos/<película>.js`)

```js
/* Expedientes de Ramiro Lagos · Licencia para graznar: expedientes 1 y 2 (tiempos en la película, en segundos) */
const EXP_CASOS = [
  { n: 1, total: 8, id: 'ramiro-lagos', villano: 'RAMIRO LAGOS', pelicula: 'LICENCIA PARA GRAZNAR',
    hook: ['TODOS CREEN', 'QUE ES SOLO UN PATO'],
    shots: [[10.1, 7.0], [19.6, 8.6], [44.0, 1.5], [55.4, 7.9], [88.1, 8.9], [115.9, 2.9], [131.5, 4.8]],   // [hora en la película, duración]
    pregunta: ['¿QUÉ ARTILUGIO QUIERES?', 'MIGAS · PARAGUAS · FEDORA'], preguntaChica: 'RESPONDE EN COMENTARIOS',
    proximo: 'EL DOCTOR BEIGE' },
  { n: 2, … },
];
```
- Para el 8: `proximo: null` y `final: ['TEMPORADA 1 COMPLETA EN EL CANAL', 'RAMIRO VOLVERÁ... CON A.L.M.A.']` (sin «…» tipográfico en la fuente pixel: tres puntos).
- Opcional por toma: `[src, dur, { fade: .3 }]` si la toma necesita entrar desde negro (p. ej. la gota del 8).
- Nada de números sueltos en el módulo común: todo lo que cambia entre shorts vive aquí.

## La capa común (`src/80_expedientes.js`)

Copia la estructura de `80_campana.js` y generaliza:
- Guarda `FILM.draw / events / beds / DUR` de la película (`const EXP_AP = {…}`) y sustituye `FILM` con `Object.assign` **después** de que la película haya llamado a `bootFilm()` (funciona: la carga lee `FILM.load` tras su primer `await` y el bucle lee `FILM.DUR` en cada cuadro). Rehaz las marcas de capítulo (`chap.innerHTML`), un capítulo por expediente.
- Línea de tiempo: cada expediente empieza donde acaba el anterior (`A`), sus tomas se encadenan (`cuts`) y al final van `CARD = 6` s de tarjeta. `DUR` total = suma.
- Cada fotograma de una toma: `VERT.speaker = vertSpeaker(src); EXP_AP.draw(src);` (la hora de la película, no la del short, o la cámara sigue a quien no habla). En *Planta 99* `vertOn()` es falso y no pasa nada: se dibuja tal cual.
- Parpadeo negro de 0,14 s al empezar cada toma menos la primera; la primera entra desde negro en 0,3 s.
- **Etiqueta** (arriba a la izquierda, desde `0,025·H`): dos líneas pixel: `EXPEDIENTE Nº 1 · DOCTOR BEIGE` y, debajo y más pequeña, `LOS EXPEDIENTES DE RAMIRO LAGOS · 1/8`. Entra en 0,4 s con el golpe. En *Planta 99*, si choca con la etiqueta propia de la película, bájala a `0,09·H` solo ahí (un campo `chipY` en los datos).
- **Gancho**: las dos líneas en grande, centradas, en la mitad de abajo (`0,64·H` como la campaña), con el golpe de escala y la caja oscura con filete; de 0 a 2,9 s.
- **Tarjeta del archivo** (los 6 s finales), en pantalla, dibujada con el estado de `t`:
  - fondo: el archivador metálico verde agua del cuartel de A.G.U.A. (`rgb(86,150,146)` y sombras; un degradado y unos remaches bastan), con un cajón abierto en el tercio de arriba donde se ven **n carpetas** manila de canto, con su pestaña numerada y el sello rojo de la gota en cada una (la gota: un círculo + un triángulo, rojo `rgb(196,40,46)`, torcido; se dibuja una vez en un lienzo pequeño y se estampa);
  - 0–1 s: la carpeta del expediente cae desde arriba (ease-out, con un rebote corto) y recibe el sello `CASO Nº N` y, debajo, torcido, `¿CÓMO ACABA?`; el sello aparece de golpe con un `clac`;
  - 1–1,6 s: `EPISODIO COMPLETO EN EL CANAL` y el nombre de la película;
  - 1,6–3,6 s: la pregunta en grande (2–3 líneas, cada una con su tecla) y `RESPONDE EN COMENTARIOS` en pequeño; se queda hasta el final;
  - 3,6–5,6 s: la banda de abajo (termina en `0,80·H`, no más abajo): el sprite de **Monsieur Botones** a la izquierda (`ELENCO.botones`; mira en `15_pixel.js` y `elenco.js` cómo se obtiene un cuadro y se dibuja en pantalla con `pxBlit` sin pasar por el mundo; con los pilotos rosas si el elenco lo permite) y `SUSCRÍBETE · SOLO UNO` a su lado; `ding` al encenderse; debajo, `PRÓXIMO EXPEDIENTE:` + `proximo` (o las dos líneas de `final`);
  - 5,65–6 s: `fadeTo('#000')`.
  - Toda letra con `pxText` y tamaños en función de `W` (la letra se mide por el ancho en vertical: `cfP` de la campaña es un buen punto de partida). Ninguna línea puede salirse del ancho: calcula el paso de píxel por la línea más larga.
- **Sonido** (`events`): los eventos de la película dentro de cada toma, movidos a su sitio (como `cfEvents`), más los de la capa: golpe grave + `clac` de sello + `tic` de gota al empezar; teclas de máquina de escribir en las líneas del gancho y de la pregunta (`tone` corto con ruido, 1,2–2 kHz); `tic` en cada corte; en la tarjeta: cajón (ruido pasa-banda que sube), carpeta (golpe seco con `noiseHit` brown), `clac` del sello (`thump` corto + `noiseHit` highpass), el `ding` de Botones (dos senos, 1318 y 1760 Hz, 0,6 s) y un acorde que se queda (re mayor en triángulo, como la campaña). `beds`: los lechos de la película a la hora de la toma; en la tarjeta, el lecho de la última toma, apagado en 1 s si el motor lo permite (si no, déjalo).
- `?ap`: la película entera, a su hora, en la página vertical (para elegir tomas y encuadres).
- `FILM.draw` empieza con `T0()`; `fade: () => 1`.

## Nombres
Los módulos se concatenan con la película entera: **busca cada nombre antes de declararlo** (`grep -rn "function nombre\|const nombre" ../*/src ../escenarios/src ../laboratorio/src/01_base.js ../personajes ../marcas ../mapas`). Prefija todo con `exp`/`EXP_` (`expAt`, `expChip`, `expHook`, `expCard`, `expEvents`, `EXP_AP`, `EXP_C`). No toques nada fuera de `expedientes/`: ni el motor, ni las películas, ni `campana-final`. Si algo del motor hace falta de verdad, anótalo en el informe en vez de cambiarlo.

## Verificación de cada expediente (obligatoria antes de dar algo por hecho)
1. `python build.py <película>` sin errores de sintaxis.
2. `node pruebas/vertical.js dist/expedientes-<película>.html --dlg` para confirmar tiempos (los de `GUION.md` son aproximados: ajusta las tomas para que **cada frase citada se oiga entera** y el corte caiga donde dice el guion).
3. Barrido: `--barrido A A+D 0.25` por cada expediente: **cero errores**.
4. Capturas a 540×960 (`--cap`): segundo 0,5 y 2 (gancho y etiqueta), el primer segundo de cada toma, y la tarjeta a +0,5, +1,3, +2,5, +4,5 y +5,9 s. Únelas en una hoja de contacto (Pillow está instalado) y **mírala**: que se lea todo, que la cámara vertical siga a quien habla, que nadie quede cortado por el borde, que ningún texto se pise con la caja de diálogo de la película ni con sus rótulos, que la tarjeta quede dentro de la zona segura.
5. `--audio` (si la película expone `__audioTest`) y, si no, al menos comprobar que `FILM.events()` devuelve una lista sin excepciones.
6. Duración de cada expediente entre 35 y 46 s. Si se pasa, recorta la toma menos necesaria; si falta, alarga la salida del clímax medio segundo, nunca el gancho.
7. En el informe final: la hoja de contacto, la duración de cada expediente, los tiempos definitivos de las tomas (`A`, `D` y la lista `shots`), lo que te desviaste del guion y por qué, y cualquier cosa del motor que te haya estorbado.

Las capturas y hojas van a `dist/capturas/` (no se versionan). Los MP4 no se hacen aquí: se renderizan al final con `herramientas/video.py` (`--chrome /opt/pw-browsers/chromium-1243/chrome-linux64/chrome` en este equipo).
