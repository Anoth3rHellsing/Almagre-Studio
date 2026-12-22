# Guía de Escenarios: mapas 3D, sonido, rendimiento y verificación

Léela antes de hacer una película con `assets/plantilla/`. El manual del motor es `ESCENARIOS.md`.

## Escenarios: mapas 3D (el estándar)
Manual en `references/ESCENARIOS.md`; código en `assets/plantilla/motor/escenarios/`. Para una película nueva:
1. Copia `assets/plantilla/`.
2. Escribe un archivo por mapa (`30_mapa.js`), uno por escena (`32_escena.js`), la partitura (`50_partitura.js`) y la película (`60_pelicula.js` con `FILM` y `bootFilm()`).
3. Deja el motor como está.

- **Toda superficie es una textura pintada una vez sobre un rectángulo 3D:**
  - `vplane` (paredes, frentes);
  - `hplane` (suelos, techos, sobres);
  - `box3` (muebles);
  - `bill` (sprites de pie, con giro sobre un pivote).
- **Lista de profundidad** (`put(z, f)` + `flush()`): muebles, personajes y efectos se ordenan juntos. Lo que está **encima** de un mueble se dibuja en el callback de ese mueble, después de la caja.
- **Luz de verdad:**
  - sol o luna por una persiana (`SOL`, `solOn` por receptor, `solShafts`, `solIn`);
  - luces aditivas `LGT`/`LGF`. **Su radio escala con el zoom:** baja el alfa en los primeros planos.
  - Sombra ambiente horneada en las texturas (`texShade`).
- **Materiales con detalle de verdad:**
  - ladrillo con cal y hollín, yeso, madera, espiga, lino, concreto agrietado, asfalto, baldosa hidráulica, mármol, grava, césped, azulejo de metro, acero cepillado, barro cocido;
  - todo pintado **pieza a pieza**: cada ladrillo, cada libro, cada post-it.
- **Partículas sin estado** (funciones de t):
  - polvo que brilla solo dentro de los haces;
  - vapor en columnas estrechas;
  - komorebi, rayos y piedritas que levantan los pasos.
- **Tela horneada** (Verlet simulada en la carga). Se hornea otra vez para cada gesto.
- **Agua espejo:** `waterPlane`, con reflejos de sprites y ondas.
- **Transiciones de mosaico pixel:** `pxWipe`.
- **Interiores detrás de las ventanas** (`22_interiores.js`): habitaciones 3D reales recortadas al hueco, dibujadas antes que la fachada troquelada; nivel de detalle por tamaño, reflejo con Fresnel, oscuras de día y encendidas de noche (`interiorNightVeil`). Ver «Interiores» en `references/ESCENARIOS.md`.
- **Fachadas con volumen y tiendas** (`23_fachadas.js`): cornisas, impostas, dinteles, pilastras, escaleras de incendios y toldos como geometría con su sombra en la pared; retranqueos con medianeras; planta baja con escaparates hundidos, rótulos con las marcas y género en la acera. Ver «Fachadas» en `references/ESCENARIOS.md`.
- **Personajes pixel** (`elenco.js`):
  - escala en píxeles enteros, sombra cuadrada, reflejo fila a fila, luz del haz sobre sus píxeles;
  - transeúntes generados por forma (`npcDef`) para llenar el mundo.
- **Diálogo estilo RPG** (`dlgPrep`/`dlgDraw`):
  - fuente pixel propia con tildes, retrato y bleeps de 8 bits por letra según el ánimo: `prisa`, `normal`, `tecnico`, `sueno`, `agotado`;
  - la caja sube si el que habla está abajo, y el texto sube si pasa de tres líneas;
  - rótulos de hora con `labelDraw`.
- **Audio** (`17_audio.js`):
  - buses, lechos con `bedSet`, eventos con anticipación;
  - prueba de todos los eventos (`__audioTest`) y render sin conexión (`__renderSong`);
  - apunta a −14/−16 LUFS por sección (más baja a propósito de noche, pero no menos de −20).
- **Un mapa con ganchos sirve para varias escenas:**
  - `power(t)` para cada luz, `fog`, `dark`, `flare`, `door`, `clock`, `floor`;
  - la misma cocina para la mañana, el servicio, el avance rápido y la noche;
  - de día a noche: velo `multiply` azul después de la lista y las luces encima.
- **Insertos a pantalla completa** en unidades de pantalla para el detalle que solo se lee de cerca (una sartén, un emplatado). El personaje pixel se asoma por un borde.
- **Errores ya vistos:**
  - nombres repetidos entre módulos (una función pisa a otra sin aviso);
  - `ctx.filter` en cada cuadro (300 ms; desenfoca una vez);
  - puertas y entradas fuera de cuadro (la cámara no gira);
  - estructuras de vidrio sin caras de cierre (se ven huecas);
  - calles sin tráfico ni vecinos (se sienten vacías);
  - vapor donde no tiene origen;
  - sprites reflejados con texto al revés;
  - neblina por luces aditivas grandes.

## Sonido procedural
- Núcleo en `17_audio.js`: buses (música, efectos, voz, ambiente), reverb por convolución, **lechos** con `bedSet` según `t` y **eventos** programados con anticipación (0,2 s), que se rehacen al saltar o pausar. Silencio total justo antes del golpe del clímax. El audio arranca con el botón Comenzar.
- **Temas por personaje o idea** (el tema de Ramiro en las peleas, el de Valeria con swing), reutilizados con otro instrumento u octava según la emoción. Un acorde mayor inesperado para el momento cálido.
- **Diálogos con bleeps** de 8 bits por letra según el ánimo (`prisa`, `normal`, `tecnico`, `sueno`, `agotado`).
- **Volumen:** −14 a −16 LUFS por sección; la noche más baja a propósito, pero no menos de −20. Mide el balance por bandas antes de entregar.
- La partitura se escribe al final, cuando los tiempos ya no cambian. Instrumentos de los mundos anteriores (shakuhachi, koto, caja de música, coro): `LEGADO.md` §6.
- **Voces reales con ElevenLabs (opcional).** Si el conector de ElevenLabs está disponible y el usuario quiere voces de verdad:
  1. Elige la voz con la herramienta de listar voces, o diséñala a partir de su descripción. Di cuál elegiste.
  2. Genera **una línea por llamada**, de una en una: en paralelo da error 429 y puede bloquear un plan gratuito; pide **una sola variación** por línea; nunca repitas una llamada para «reintentar», consulta su estado.
  3. Cuenta los caracteres antes y avisa del coste aproximado.
  4. Baja cada audio y **mide su duración real** al decodificarlo. Saca de ahí los tiempos de subtítulos y animación.
  5. Incrusta los MP3 en base64 en el HTML (sigue siendo un solo archivo) y baja la música mientras hablan (*ducking*).
- Toda nota usada (incluidas las octavas graves de un tema transpuesto) debe existir en la tabla `NOTE`, ampliada con `Object.assign` antes de `auInit`; si falta, el evento falla con un AudioParam no finito (`scripts/notas.js`).

## Rendimiento
- Resolución interna ≤ ~1,9 Mpx (tope de 1080p), DPR ≤ 1,25. Todo lo pintado se pinta **una vez en la carga**; cada cuadro solo pega imágenes y dibuja lo vivo.
- **Nunca `ctx.filter` en cada cuadro** (300 ms): desenfoca una vez con `sprBlur`. `shadowBlur` solo en lo principal.
- Para encontrar un pico, desactiva piezas una a una en la página (`objeto.draw = () => {}`) y mide. En Chromium sin GPU, fuerza el rasterizado (`getImageData(0, 0, 1, 1)`) y mide después de calentar; sin GPU las cifras solo sirven para comparar.

## Verificación
- Modo prueba `?t=SEG`: construye, precalienta y expone `__seek(t)`, `__perf(n)`, `__audioTest()` y `__renderSong(t0, dur)`.
- **Antes de entregar:**
  - **barrido de errores** por toda la línea de tiempo (cada 1–2 s);
  - **hojas de contacto** por escena (`capturas.py` + `hoja.py`);
  - **todos los eventos de audio** con `__audioTest()` y reproducción a saltos; ninguna nota fuera de `NOTE`;
  - **volumen en LUFS** por secciones con `__renderSong`;
  - rendimiento en las escenas más cargadas.
- Revisa en cada hoja: legibilidad de cada texto y caja de diálogo; personajes amontonados, cortados, que flotan o tapados por un mueble; planos lavados por luces aditivas o demasiado oscuros; reflejos y charcos en el plano más cercano; puertas y entradas dentro de cuadro.
- **Las capturas con pasos fijos esconden fallos de tiempo:** reproduce unos segundos a 60, 144 y 240 Hz (con algún fotograma irregular) y compara.
- **Verifica lo que el usuario señala reproduciendo exactamente ese plano.** Sus capturas vienen de reproducción real en pantallas de alta frecuencia.
- **Si algo se ve raro, busca el síntoma con `python scripts/lecciones.py síntoma`** (catálogo de errores y lo aprendido en cada película); si no aparece, lee el §10 de `references/LECCIONES.md` antes de ajustar a ciegas.
- **Al tocar el motor o una zona compartida:** reconstruye **todas** las películas que lo usan (con todos sus episodios), busca nombres duplicados en cada HTML final y compara píxel a píxel con la versión archivada.
- Para vertical (9:16): capturas a 540×960 y revisa las escenas dibujadas en pantalla y los títulos (`ESCENARIOS.md`, «Vertical»).
