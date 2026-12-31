# ESCENARIOS · el estándar nuevo para mapas

Desde «Entre el Vapor y el Bit», los mapas se hacen desde cero con este motor (`escenarios/src/`). Apunta al nivel de detalle del Invernadero y lo convierte en un kit reutilizable. El Atlas (`fondos/`) y los fondos de Lo-Fi Codes (`lofi-codes/`) quedan como **motores legacy**. Siguen funcionando, pero no se amplían.

## La idea en una frase

Toda superficie es una **textura pintada una vez** puesta en un **rectángulo 3D**. Todo lo que tiene profundidad se ordena junto. La luz se calcula de verdad: el sol entra por una ventana y se proyecta sobre cada superficie con su perspectiva. Los personajes son **pixel art nítido** que el mundo ilumina, sombrea y refleja.

## El contrato (igual que el Invernadero)

- `x` va de izquierda a derecha, `y` hacia abajo (el suelo es 0) y `z` es la profundidad desde la cámara. **1 unidad ≈ 1 cm.**
- `PJ(x, y, z)` proyecta a pantalla: alto = 1000 unidades, origen en el centro.
- La cámara es `CAM = {x, y, z, zoom, tx, ty}` y se fija con `camSet({...})`.
- `put(z, f)` añade algo a la lista de profundidad; `flush()` la dibuja de atrás adelante.
- Los personajes vienen de `personajes/src/elenco.js` y las marcas de `marcas/src/marcas.js`.

## Módulos (`escenarios/src/`, en orden)

| Archivo | Qué hace |
|---|---|
| `00_wc.js` | Acuarela para pintar una vez. Reservar papel, dos veladuras, borde húmedo, floración, granulado, plumilla con bordes perdidos. Lienzos de sprite en unidades de mundo (`spr`). |
| `01_luces.js` | Capas de luz aditiva a media resolución: `LGT` (escenario) y `LGF` (encima de todo). |
| `10_mundo.js` | Cámara y lista de profundidad. **`vplane`**: pared, puerta o frente de mueble en cualquier orientación. **`hplane`**: suelo, techo o sobre de mesa. **`box3`**: mueble con las caras que se ven. **`bill`**: sprite pintado de pie, con giro sobre un pivote. `clipNear`, `poly3`, `clip3`. |
| `11_materiales.js` | Pintores de material: ladrillo visto con cal vieja, salitre y hollín; yeso con llana y grietas; madera con veta y nudos; parqué en espiga; lino; concreto de acera (juntas, grietas con hierba, chicles); grava suelta sobre tierra con hojas secas; césped; asfalto con parches; baldosa hidráulica (roseta de 8 puntas); mármol veteado; azulejo biselado de metro (`matSubway`); acero cepillado con bandas de brillo (`matSteel`); baldosa de barro cocido (`matQuarry`); lavado liso. **`texShade`** hornea la sombra ambiente en la textura. **`sprBlur`** desenfoca un sprite una vez (primer plano fuera de foco). |
| `12_sol.js` | Sol (o luna) por una ventana con persiana. Rendijas proyectadas sobre cada receptor (`solOn`), sombras de oclusores con agujeros (hojas de monstera), haces en el aire (`solShafts`) y la pregunta «¿este punto está en un haz?» (`solIn`). |
| `13_particulas.js` | Polvo sin estado: el ambiente y las nubes que se levantan (`dustBurst`). Brilla solo dentro de los haces y se reparte en la lista de profundidad. **`dapple`/`dappleAt`**: komorebi, manchas de sol entre las copas que tiemblan (y la luz que reciben los personajes). **`godRays`**: rayos en el aire húmedo. **`kickBits`**: piedritas y hojas secas que levantan los pasos. **`steamCols`**: vapor en columnas estrechas cuyas ondas suben con el tiempo (calderas, rejillas, lancetas de cafetera, vasos). |
| `14_tela.js` | **Tela horneada**: malla Verlet 3D simulada una vez en la carga (reposo, golpe, caída) y guardada a 60 Hz. Colisiones con cajas, esferas y suelo; sombreado por normal suavizada; proyecta sombra. |
| `15_pixel.js` | Personajes pixel en el mundo: escala en píxeles enteros, sombra cuadrada, recorte (asomarse), giro, estela, luz del haz sobre sus píxeles, reflejo fila a fila. |
| `16_dialogo.js` | **Fuente pixel propia** (5×7 con minúsculas, tildes, ñ, ¿ ¡). Caja de diálogo estilo RPG (la de las películas antiguas) con retrato y bleeps por letra según el ánimo, y **rótulos de hora**. |
| `17_bocadillos.js` | **Bocadillos con carácter, el estándar desde 2026.** Cada personaje habla en su propio material (ficha, papel timbrado, pantalla LED, pósit, neón…), con pestaña de nombre en castellano o inglés, entrada, reposo, efecto de letra y timbre propios. `bocPrep`/`bocDraw` sustituyen a `dlgPrep`/`dlgDraw` con la misma firma. Ver «Bocadillos con carácter». |
| `17_audio.js` | Núcleo WebAudio: buses (música, efectos, voz, ambiente), reverb, lechos, voz de 8 bits, bostezo y foley (pasos, zuecos, golpes, tela, puerta, tope de goma, marco que traquetea, despertador). Programación con anticipación y grabación sin conexión. |
| `18_post.js` | Papel, grano, viñeta y tono en una sola pasada, más fundidos y viñeta de cámara lenta. |
| `22_interiores.js` | **Habitaciones 3D detrás de las ventanas** (ver «Interiores» abajo): `interiorAtlas`, `interiorWindow`, `interiorWindows`, `interiorsOf`, `interiorNightVeil`. |
| `23_fachadas.js` | **Fachadas con volumen y tiendas** (ver «Fachadas» abajo): `facadeStreet`, `facadePaint`, `facadesDraw`, `facadesMirror`, `facBox`. |
| `21_agua.js` | **`waterPlane`**: agua quieta como espejo (estanques, charcos grandes): cielo, reflejos (`billMirror`), ondas concéntricas, brillos y tono. |
| `24_vida.js` | **Vida para todos los decorados:**<ul><li>**`vplaneC`**, `texTri` y `quad3T`: paredes y bóvedas sin dientes;</li><li>**`wallHoles`** y `holeReveal`: paredes con huecos y su jamba;</li><li>**`mirrorScene`**: suelos pulidos que reflejan la sala entera;</li><li>**`charcoPx`** y `reflejoPx`: charcos que reflejan el cielo, a los personajes (`reflDe`), un edificio (`o.mirror`) y las farolas, con ondas y gotas;</li><li>**viento** (`VIENTO`, `vientoAt`): árboles y plantas que se doblan por tiras (`billViento`), banderas (`banderaViento`) y farolillos que se mecen;</li><li>**`luzVentana`**: el haz de una ventana con su mancha en el suelo y el polvo dentro;</li><li>**`sombraReja`**: la retícula de un invernadero o una claraboya proyectada en el suelo;</li><li>cielo vivo: **`nubesVivas`** y **`bandada`**.</li></ul> |
| `25_vertical.js` | **Vertical 9:16 y clips para móvil.** Si el lienzo es más alto que ancho:<ul><li>cada plano se reencuadra deslizando la ventana dentro del 16:9 original, siguiendo a quien habla (la pareja si cabe; si no, plano y contraplano);</li><li>`pxDraw` anota dónde está cada personaje y `dlgDraw` dice quién habla; en un corte el fotograma se dibuja dos veces;</li><li>los capítulos «Títulos» y los tramos de `FILM.vertFit` se encajan en 16:9 sobre su propia imagen difuminada;</li><li>`CLIP = {t0, t1, title, film}` añade el rótulo de gancho y la tarjeta «episodio completo».</li></ul> |
| `20_transiciones.js` | **`pxWipe`**: transición de mosaico pixel entre dos escenas (desde un borde o desde el centro, con ruido). |
| `26_estructuras.js` | **Estructuras con volumen y luces con cuerpo:** `cil3` (barrote, tubo), `jaula3D`, `escalera3D`, `conoLuz`/`conoVol`/`volIn` (una lámpara colgada: su charco en el suelo, el cono en el aire y el polvo que brilla dentro), `vplaneSW` (pared en perspectiva exacta píxel a píxel). |
| `27_calidad.js` | **El acabado compartido** (ver «La pasada de calidad» abajo): materiales nuevos (`matCobble`, `matSand`, `matBoardwalk`, `matRoofTiles`, `matWallpaper`, `matTile`, `matMetalPanel`, `matVelvet`, `matAshlar`), **`texDesgaste`** (oclusión en los bordes, mugre, polvo, regueros, rozaduras, manchas), **`sombraContacto`** y `mueble3D`, **`rinconSombra`**, `zocalo3D`, `cornisa3D`, **`lamparaColgante`**, `farola3D`, `parpadeo`, `reflejoVidrio`, `polvoSala`, `goteraCae`, `hojasPut`, `humoSube`, `hierbaViento`, `brumaSuelo`, `cieloHora` y `cieloVivo`. |
| `28_gl.js` | **Entornos con GPU (WebGL2 nativo, sin librerías)** para lo que el Canvas 2D no alcanza (ver «Entornos GPU» abajo): **`glMar`** (mar abierto con oleaje, espuma, el sol en el agua e islas) y **`glBosque`** (pinos que se mecen, rocas con musgo, hierba al viento, niebla, rayos de luz y luciérnagas). Se dibujan en un lienzo aparte y se pegan en `ctx`; todo lo demás del motor va encima. |
| `19_reproductor.js` | Carga por pasos (`FILM.load`), bucle, controles y modo prueba (`?t=`, `__seek`, `__perf`, `__audioTest`, `__renderSong`). La película llama a `bootFilm()` al final. |

## Cómo hacer un mapa nuevo

1. **Planta en cm**, escrita arriba del archivo del mapa: paredes, ventanas, muebles y el recorrido del personaje.
2. **Pintar** las texturas una vez (`tex`, `mat*`) y los sprites (`spr` + `wcWash`). El detalle sale de pintar **pieza por pieza lo que el material es**: cada ladrillo, cada tabla, cada libro, cada post-it. Después se desgasta con lo que le pasó.
3. **Hornear la sombra ambiente** (`texShade` y `texShadeKeep` para sprites con transparencia). El sol se suma en vivo.
4. **Arquitectura primero**: lo de fuera de la ventana, techo, vigas y suelo; luego las paredes. Las paredes van *después* del suelo y del techo y tapan sus bordes.
5. **Receptores de sol** (`solOn`) justo después de pintar cada superficie, con sus oclusores (`occ`) y los dinámicos (`SOL.dyn`: tela, personaje).
6. **Muebles y personajes** a la lista con `put(z, …)`. Lo que está en el suelo (una sábana caída) se ordena como suelo.
7. **Polvo y haces** al final.

## La pasada de calidad (`27_calidad.js`): el listón de A.L.M.A. para todos los mapas

El almacén de A.L.M.A. y el cuartel de *Agua pasada* marcaron el nivel: cada superficie es un material pintado pieza a pieza y después **desgastado** (oclusión horneada en los bordes, mugre que sube del suelo, regueros bajo las ventanas), todo lo que se apoya en el suelo tiene su **sombra de contacto**, la luz tiene **cuerpo** (lámparas con su cono, su charco y el polvo que brilla dentro) y el aire está **vivo** (polvo, goteras, humo). `27_calidad.js` lo convierte en un kit para que cualquier mapa, de una película o del juego, llegue ahí sin repetir el trabajo:

- **Materiales:** `matCobble` (adoquín con camino gastado y musgo), `matSand` (arena con ondas, huellas y conchas; `wet` para la orilla), `matBoardwalk` (tablones blanqueados con clavos y arena en las rendijas), `matRoofTiles` (teja árabe), `matWallpaper` (papel pintado: `rombos`, `rayas`, `flores`, `damasco` o un motivo propio), `matTile` (azulejo con damero por `cols`), `matMetalPanel` (chapa con remaches, desconchones y óxido), `matVelvet` (terciopelo con pliegues) y `matAshlar` (sillería con líquenes). Todos devuelven una `tex` en cm, como los de `11_materiales.js`.
- **`texDesgaste(T, {ao, mugre, polvo, regueros, rozaduras, manchas, grano})`:** lo que le pasó a una textura ya pintada. Va después de pintar y antes de `texShade`. El `ao` ([arriba, abajo, izquierda, derecha] en cm) es la oclusión horneada que antes se escribía a mano en cada decorado (`cqAO`).
- **Lo que pega las cosas al mundo (cada cuadro, barato):** `sombraContacto(x0, x1, z0, z1, {y, r, a, round})` bajo cada mueble (o `mueble3D(B, caras)`, que es `box3` con su sombra); `rinconSombra(a, b, {h, d})` donde una pared toca el suelo (o bajo un alféizar, un mostrador); `zocalo3D` y `cornisa3D` como molduras con volumen a lo largo de una pared. Las tres leen la cámara para saber hacia dónde está la sala.
- **Luz con cuerpo:** `lamparaColgante(t, {x, y, z, y0, kind: 'cono' | 'campana' | 'bombilla' | 'fluor', col, k, r, rf, sway})` dibuja cable, pantalla, bombilla, el charco en el suelo (`conoLuz`) y registra el volumen para el polvo; después de `flush()` se pinta el cono en el aire con `conoVol`. `farola3D(t, x, z, {k, h, luz})` es la farola de hierro con polillas. `parpadeo(t, semilla, 'fluor' | 'vela' | 'bombilla' | 'neon')` da el 0…1 de cada luz sin estado. `reflejoVidrio(pts, {sky, band})` pone en un cristal el reflejo del cielo según el ángulo y una banda de brillo.
- **Vida:** `polvoSala(t, caja)` reparte el polvo en la lista de profundidad; `goteraCae(t, x, yTecho, ySuelo, z, periodo, fase)` es una gotera entera (la gota que se hincha, cae y sus anillos); `hojasPut(t, caja)` hojas que caen; `humoSube(t, x, y, z)` humo de una chimenea o una olla; `hierbaViento(t, x0, x1, z)` matas que se doblan con `VIENTO`; `brumaSuelo(t, R)` la niebla baja del amanecer.
- **El cielo de Almagre:** `cieloHora(h)` da la luz de cada hora (cielo, noche, sol, ambiente) y `cieloVivo(t, {hour})` pinta el cielo entero hasta el horizonte con sol o luna, estrellas y nubes vivas.

**Cómo se aplica a un mapa que ya existe** (sin mover su planta ni cambiar su firma `draw*(t, o)`):
1. Mira el mapa en su banco o en su película y anota lo que es plano: suelos o paredes de un solo color, muebles que flotan sin sombra, luces sin origen, nada que se mueva.
2. Sustituye los rellenos lisos por un material pintado (los de `11_materiales.js` o los nuevos), desgástalo con `texDesgaste` y hornea el ambiente con `texShade`.
3. Añade `rinconSombra` al pie de las paredes, `sombraContacto` bajo cada mueble y las molduras que tendría el sitio.
4. Dale a la luz un origen: una ventana con `solOn` o `luzVentana`, lámparas con `lamparaColgante`, farolas con `farola3D`; y el polvo o la bruma que la hagan visible.
5. Pon vida: lo que gotea, humea, se mece o cae en ese sitio. Y los detalles que cuentan quién vive ahí.
6. Mide (`__perf`): el coste por cuadro no debe subir más de un 20 %; la carga, unas décimas. Las texturas se pintan una vez.

**Banco:** `escenarios/banco-calidad/` (`python build.py` → `dist/banco-calidad.html`): un interior con todos los materiales, molduras y lámparas (0–20 s) y un exterior con el cielo de las 5 a las 23, farolas, hierba, hojas y humo (20–40 s).

**Herramientas:** `herramientas/nombres.py` repite la comprobación de nombres repetidos del juego leyendo de este árbol (lo que fallaría al hacer `traer.py`); `herramientas/duplicados.py pelicula.html` busca nombres declarados dos veces en una película ya construida.

## Entornos GPU (`28_gl.js`): el mar y el bosque

Hay paisajes que el Canvas 2D no puede dar: un mar abierto que se mueve de verdad hasta el horizonte o un bosque con miles de árboles, hierba y niebla. Para eso, `28_gl.js` usa **WebGL2 del navegador** (no es una librería: viene con el navegador, igual que el Canvas). Lo pinta en un lienzo aparte (`GLX.c`) y lo pega en el 2D con `drawImage`, así que encima siguen funcionando los personajes pixel, los diálogos, las luces, `postFx` y los fundidos. Todo es función de `t`, como siempre.

- **`glMar(t, o)`:** cielo con sol y nubes; olas que avanzan con su velocidad real según su tamaño (la ola grande corre más), con crestas afiladas; espuma rota en encaje solo en las crestas; la luz que atraviesa la ola (turquesa en la cresta a contraluz); el camino del sol en el agua; islas con nieve al horizonte y bruma. Se dibuja por rayos en un solo *shader* de pantalla completa.
  `o = {preset: 'tarde' | 'tormenta' | 'noche', cam, k, olas, espuma, nubes, islas}`. Sin `cam`, la cámara va en un bote que cabecea y avanza.
- **`glBosque(t, o)`:** terreno con un sendero que serpentea (`GL_SENDA(z)`, `glAltura(x, z)`), unos 1700 pinos con pisos de ramas dentados que se mecen con rachas, rocas abolladas con musgo arriba, 26 000 matas de hierba al viento, niebla de altura que se enciende hacia el sol, **rayos de luz entre los troncos** (pasada final que muestrea lo que deja ver el cielo) y luciérnagas. Geometría instanciada, MSAA 4×.
  `o = {preset: 'oscuro' | 'dia', cam, k, seed, viento}`. Sin `cam`, la cámara camina por el sendero. Llama a `glBosquePrep(seed)` en `FILM.load` para que el primer cuadro no se trabe sembrando el bosque.
- **La cámara es propia, en metros y con y hacia arriba:** `o.cam = {p: [x, y, z], at: [x, y, z], fov, roll}`. No es el contrato en cm de `10_mundo.js`: un personaje pixel encima se coloca en pantalla, no en el mundo GPU.
- **`k`** es la escala del lienzo GPU respecto a la pantalla (1 por defecto; .6–.75 si un equipo va justo).
- **Sin WebGL2** (navegador muy viejo), las dos funciones pintan un degradado y avisan una vez por consola: la película no se rompe.
- **Para hacer otro entorno** (un lago, una cueva, nieve): copia el patrón de `glBosque`. Programas con `glProg`, mallas instanciadas con `glMesh`, cielo primero con alfa 1, geometría con alfa 0 y la pasada final con los rayos. Comparte la luz y la niebla con `GL_COMUN` y `GL_LUZ`.

- **Preset como objeto:** `preset` acepta también un objeto con los mismos campos que `GL_MAR_PRE` o `GL_BOSQUE_PRE` (`sun`, `sunC`, `skyA`, `skyB`, `fog`, `amb`, `gnd`, `fogK`…). Así la luz puede cambiar con `t` (un sol que baja): `{ ...GL_MAR_PRE.atardecer, sun: [-.1, y(t), -1] }`. Hay preset `atardecer` para el mar.
- **Una playa:** `glMar(t, { playa: {z0, pend, curva} })` levanta la arena como un plano inclinado con dunas donde está seco. El agua la ve en el *shader* (`arena()`: aguas someras, espuma de la resaca) y la arena se pinta como malla (`glPlayaPrep(P)` en `FILM.load`) con arena mojada, ondas y destellos. `glArena(x, z, P)` da la altura del suelo en JS para apoyar cosas.
- **Cosas tuyas dentro del 3D:** `o.extra(C, U)` en `glMar` y `glBosque` se llama con la cámara y los *uniforms* comunes después de pintar el entorno y antes de la pasada final. Lo que dibujes ahí (personajes en malla, utilería) comparte profundidad, niebla y rayos de luz. El mar escribe `gl_FragDepth`, así que lo tuyo queda delante o detrás del agua según donde esté. `o.rayos` (0–1) enciende los rayos de luz también en el mar. Si haces tu propia pasada, termina con `glResolve(C, sun, S, t, r)`.
- **Claros en el bosque:** `glBosquePrep(seed, claros)` con `claros = [[x, z, radio], …]` deja sin árboles, rocas ni hierba los sitios donde pasa algo. La primera llamada fija el bosque: hazla en la carga.

- **Ejemplo completo:** `la-ultima-tarde/` (un lobo en malla con pelo y huesos, una tela que se ata, la playa al atardecer). El lobo, la tela y las sombras de contacto son de la película, no del motor: cópialos de ahí.

**Banco:** `escenarios/banco-gl/` (`python build.py` → `dist/banco-gl.html`): 0–5 s el mar a media tarde, 5–10 s el bosque oscuro, 10–15 s la playa al atardecer.

## Interiores detrás de las ventanas (`22_interiores.js`)

No hace falta fingir el interior como en los juegos (*interior mapping*): el motor ya tiene cámara 3D, así que detrás de cada ventana va **una habitación de verdad** (fondo, paredes laterales, suelo, techo, muebles, lámpara y, a veces, alguien que pasa) proyectada con `PJ` y recortada al hueco. Al moverse la cámara, las paredes se abren y se cierran solas.

**Cómo se usa en un mapa:**
1. El pintor de la fachada guarda sus ventanas en `S.wins` (`[x, y, w, h]` en cm del sprite) y, con `o.holes`, **troquela el vidrio** (`destination-out`). Así lo que va delante de la ventana (marco, escalera de incendios, aire acondicionado, maceta) se queda delante sin hacer nada.
2. `interiorAtlas()` en la carga: pinta una vez cinco tipos de habitación (salón, cocina, dormitorio, oficina, escalera), dos variantes de color cada uno. Con `interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))` pinta también cinco tiendas (floristería, colmado, librería, electrónica, lavandería), que solo salen si se piden por su nombre.
3. `interiorsOf(S, x, z)` convierte las ventanas de cada edificio a rectángulos del mundo.
4. Los interiores se dibujan **antes que las fachadas** (en la calle Almagre, con el gancho `drawCalle(t, { behind })`): `interiorWindows(lista, { night, t })`.
5. De noche: `interiorNightVeil(col, a, st.lit)` en vez de `tint`. Oscurece todo menos las ventanas encendidas, que conservan su detalle; su brillo hacia fuera va a la capa `LGF` (`lightsComp(1)` después del velo).
6. **Si algo pasa por delante** (coches, vecinos), el velo va por capas: `put(zCorte, nightLayerSplit)` en la lista de profundidad, justo delante de las fachadas, y al final del cuadro `nightLayerCompose(col, a, st.lit)` en lugar de `interiorNightVeil` + `lightsComp(1)`. El fondo recibe el velo con huecos y el brillo de las ventanas; el primer plano, el mismo velo sin huecos y por encima del brillo. Cuesta cuatro copias de pantalla completa (baratas con GPU; ~15–30 ms en CPU).

**Nivel de detalle** por ancho del hueco en pantalla: desde `INT.LOD_FULL` (54 px), la habitación completa; desde `INT.LOD_CARD` (20 px), solo el fondo y los muebles a su profundidad real (el paralaje sigue siendo correcto); por debajo, un tono plano. Se fuerza con `o.lod`.

**Lo que lo hace creíble:**
- **De día el interior es oscuro** y el vidrio refleja el cielo, más cuanto más de lado se mira (Fresnel), con una franja de brillo que corre al revés que la pared.
- **De noche** se encienden unas 45 % (de día, 14 %); algunas con la tele puesta (parpadeo azul, función de t).
- **El grosor del muro** (jambas de 22 cm) y una cortina justo detrás del vidrio.

**Banco de pruebas:** `escenarios/banco-interiores/` (`python build.py`) usa la calle Almagre sin tocar la película. Teclas: I (interiores), L (detalle), N (noche), F (fachadas), C (noche por capas); `?interiores=0`, `?fachadas=0` y `?capas=0` para comparar con las fachadas originales.

## Fachadas con volumen y tiendas (`23_fachadas.js`)

Una fachada pintada en un sprite se nota plana en cuanto la cámara se mueve: las cornisas no sobresalen y las sombras no cambian. Aquí la pared es un plano con los huecos troquelados y **todo lo que sobresale es geometría**.

**Cómo se usa en un mapa:**
1. `facadeStreet(semilla, x0, x1, { z })` reparte edificios con una gramática por estilo: `tenement` (ladrillo, escalera de incendios, cornisa con ménsulas), `brownstone` (piedra parda, escalinata, frontones), `loft` (hierro fundido, pilastras, ventanales pareados, dentículos) y `deco` (estuco, pilares que pasan la cornisa, antepechos de color). Los retranqueos van solo hacia atrás (0, 18, 40 o 70 cm), así la acera nunca se mete en un edificio.
2. `facadePaint(B)` en la carga: la pared (ladrillo, piedra o estuco a la acuarela), los huecos troquelados y el rótulo de la tienda (`marcaLogo` o letras pintadas).
3. `facadesDraw(lista, t, { night, lod, stats, litRects })` manda las piezas a la lista de profundidad: interiores y escaparates (z + 500), pared y sombras (z + 0,5), relieve (z − 2), rótulo, escalera de incendios (z − 60), escalinata, género en la acera y toldo (z − 130); azotea y depósitos de agua detrás. `facadeSides` añade las medianeras que deja ver un retranqueo o un edificio más alto.
4. En los charcos, `facadesMirror(lista)` refleja cada pared.
5. En la calle Almagre entra con los ganchos `drawCalle(t, { facades, facadesMirror })`. Sin ellos la película sale idéntica.

**Relieve:** `facBox(x0, x1, y0, y1, zDelante, zPared, color, noche)` dibuja solo las caras que ve la cámara, con un tono por orientación. Cada pieza deja su sombra en la pared con el mismo sol (`FAC.SUN`): un único `Path2D` por edificio y un solo `fill`. La escalera de incendios es un trazo único (plataformas de reja, barandillas, tramos en zigzag y escalera colgante) y su sombra es el mismo trazo proyectado sobre la pared.

**Tiendas:** escaparate hundido 44 cm con su interior (`interiorWindow(…, { shop: true })`: mostrador con caja, alguien atendiendo, género delante y suelo hidráulico en el colmado), zócalo, dintel, montantes y travesaño. Encima, el rótulo y un toldo de lona a rayas con su faldón y su sombra. De noche el escaparate queda fuera del velo **desde el faldón del toldo hacia abajo** y alumbra la acera (`LGT`).

## Recursos de «Entre el Vapor y el Bit» que conviene copiar

- **Insertos a pantalla completa** (`vapor-y-bit/src/46_recetas.js`): se dibujan en unidades de pantalla, sin cámara 3D, para el detalle que solo se lee de cerca (una sartén, un plato). El personaje pixel se asoma por un borde.
- **Ganchos de un mapa** (`drawCocina(t, o)`): `power(t)` para cada luz, `fog`, `dark`, `flare`, `door`, `clock`, `floor` y callbacks por mueble (`onRange`, `onPass`). Un mismo mapa sirve para la mañana, el servicio, el avance rápido y la cocina a oscuras.
- **De día a noche** (`drawParque(t, { night: true })`): cielo nocturno, un `multiply` azul después de la lista de profundidad y luces encima (farolas con polillas, luciérnagas, brillo bioluminiscente).
- **Una película dentro de otra** (`corten/`):
  - **Cada toma es una función de su tiempo de acción** (`toma1(t, tl, v, o)` devuelve `items`, `fx` y la cámara `film`). La misma toma sirve para el rodaje, con el equipo alrededor, y para la película del festival, vista desde la cámara del personaje y sin el equipo.
  - **El cine mudo** (`corten/src/20_mudo.js`) va encima del cuadro ya dibujado, sin `ctx.filter`:
    - el blanco y negro es `saturation` con gris; luego un `multiply` sepia suave;
    - el grano es un patrón pintado una vez y desplazado cada cuadro;
    - encima van rayas, polvo, parpadeo y la viñeta;
    - el iris es un círculo en `evenodd`, y el formato 4:3 se hace con bandas;
    - los rótulos son negros, con marco de doble línea;
    - el movimiento a saltos se consigue con `mudoT(t)` (12–16 cuadros por segundo).
- **Interiores con muebles a la altura del elenco** (`sin-sustos/src/20_sets.js`: oficina, piso cápsula, el 4.º B):
  - `frz`/`ctEnc` ponen la cámara a 1,5 m; con personajes de 55–65 cm y mesas de 56, la mesa los tapa. `cEnc(x, z, ps, yc, sy, cz, cy)` encuadra igual pero con la cámara a la altura de los personajes (`cy` ≈ −85);
  - el alto real de un personaje es filas × `cell` de su sprite (un becario mide unos 55 cm), no el `ALTO` de los diálogos. En la oficina se sientan en taburetes (`y` 32);
  - lo que el personaje tiene encima o detrás (sofá, cama) va a la lista con su `z` del fondo, para que se dibuje antes que él.
- **Invierno y montaña** (`servicio-secreto/src/`):
  - `drawEstanque(t, o)`: el estanque del parque helado, con el hielo recortado a la elipse (`clip3` + `hplane`), juncos, pantalán, el Invernadero y Almagre nevados y el Pico Nevado al fondo. Admite `night`, `fiesta` (farolillos en hilo, puestos, brasero, pancarta), `dawn`, `freeze` (la ola de escarcha) y `snow`;
  - `paintCordilleraVox(w, h, o)` (`21_cumbres.js`): montañas de verdad, un mapa de alturas alpino dibujado por columnas, con:
    - luz en bandas, nieve según la pendiente, roca en las paredes, bosque abajo y bruma;
    - las opciones `seed`, `pal` (`tarde` | `noche` | `dia`), `horizon`, `hs` (altura), `camH`, `start`/`near`/`far`, `snow`, `trees` y `relief`;
    - el lienzo devuelto guarda `bot`, la línea de base, para plantar el bosque encima.

    `paintValle()` compone con ella el valle de tarde y de noche, con Almagre, el estanque y el río. `pinitos()` y `bosque()` plantan bosques de pinos pequeños con tronco;
  - `drawBalnearioExt` (un palacio de hielo con torres), `drawSalonHielo`, `drawSalonProfesor` y `drawCamara`:
    - paredes con `vplaneC` (sin dientes);
    - texturas de `23_hielo.js`: `paintMuroHielo` (bloques con luz dentro, juntas de nieve, zócalo y friso), `paintSueloPulido`, `paintPanelFrio` y `paintChapaFrio`;
    - el suelo pulido refleja la sala con `mirrorScene` y a los personajes con `SUELO_ESPEJO`;
    - piezas: pilastras con apliques de vela, alfombras de piel, estanterías de rejilla de pie, cortina de tiras y luces enjauladas;
  - `telefericoExt`: torres de celosía plantadas en la ladera y cable combado entre ellas (`teleCable`), con el carro sobre el cable;
  - `laderaDraw`: una ladera vista de lado en coordenadas de pantalla (sin la cámara 3D), con pendiente, la franja de montaña de detrás con sus pinos, pinos delante, cornisa y un alud de nubes de dibujo animado;
  - los personajes helados (`heladoCanvas`) y la nieve que cae (`nieve`) son función de `t`, sin estado.
- **Apagón en cadena** (`drawRJ(t, { off: i => … })`): cada torre y cada bloque de oficinas tienen su hora; `facadeDraw` se llama por edificio con `litP · (1 − off)`, así las ventanas se apagan de una en una. Para la luz que vuelve se hace lo mismo al revés.

## Zonas compartidas de Almagre (`mapas/src/`)
Mapas completos y listos, hechos para reutilizarse entre películas. Cada uno tiene su función `draw*(t, o)` con `o.items(put, t)` para los personajes, su `*Paint()` para la carga y una cabecera con la planta en centímetros (dónde se pone la gente).
- **La Plaza Mayor y el Ayuntamiento** (`drawPlaza`, `plazaPaint`):
  - fuente, quiosco, naranjos, bancos, faroles, balcón con bandera y fachadas vecinas con interiores;
  - opciones: `ren` (0 abandonada … 1 renovada), `water`, `night`, `fiesta` (papel picado y bombillas), `lit`, `lampRot` (farolas dobladas), `balcony(t)` (quién habla en el balcón; ahí la gente está en y 640) y `hour` (el reloj).
  - `snow` (0…1, con `plazaNievePaint()` en la carga): suelo nevado con huellas, la fuente helada con carámbanos y gorros de nieve en el quiosco, los naranjos, los bancos, los faroles y la cornisa.
- **La playa** (`drawPlaya`, `playaPaint`):
  - paseo marítimo, arena, orilla que va y viene, muelle, torre del socorrista, chiringuito «La Ola», sombrillas, faro y gaviotas;
  - opciones: `ren`, `sunset` (0 mediodía … 1 atardecer) y `tide` (0 … 1: el mar se retira hasta 36 m y deja el fondo al aire, con charcas, estrellas y peces que saltan).
  - En el paseo, la gente está en y 40.
- **La Reserva Natural del Invernadero** (`drawReserva`, `reservaPaint`):
  - el invernadero del parque por dentro: bóveda de hierro y vidrio, pasarela, estanque con carpas y puente, el rincón de Hortensia, macetas colgantes, mariposas y pájaros;
  - opciones: `ren` (vidrios rotos y plantas secas … reserva viva) y `dusk`.
- **El Teatro Principal** (`drawTeatro`, `drawPlatea`, `drawBastidores`, `teatroPaint`):
  - la sala: embocadura dorada con marquesina de bombillas, reloj y aplausómetro; telón de terciopelo con flecos que se abre (`curtain` 0…1); bambalina, candilejas, foso con atriles y piano opcional, mesa del jurado, siete filas de butacas con público en silueta, palcos, apliques, araña y señales de salida; detrás, varas de focos, patas negras y una pantalla LED de fondo (`screen`: `logo`, `fiesta`, `llamas`, `corazon`, `taza`, `luna`, `estrellas`, `dojo`, `disco`, `ecualizador`, `jardin`, `reloj` o una función `(g, w, h, t)`);
  - opciones de luz: `house` (luces de sala), `wash` (luz general del escenario), `spots`, `follow` (cañón de seguimiento desde la cabina), `movers` y `moverMode` (`barrido`, `abanico`, `centro`, `publico`), `lasers`, `mirror` (bola de espejos), `fog`, `haze`, `ghostLight` (la luz fantasma) y `dark`;
  - la caja de efectos se puede llamar desde `fx0` y `fx`: `teConfetti`, `teSparks`, `teFire`, `teStreamers`, `teBeam`, `tePool`;
  - la oscuridad es un velo con agujeros (`teHole`, `teHoleRect`): lo que brilla abre su agujero; la capa de luz se compone antes del velo;
  - en el escenario la gente está en y 110 (`TE.SY` = −110); el público, en z 300–960; el jurado, en z 1144;
  - para planos del escenario, cámara en el pasillo (`frz` con `cz` 1000) para que las cabezas del patio no tapen el número;
  - `drawPlatea` es la vista inversa desde el escenario (público con nombre, palco, cabina) y `drawBastidores` el lado de detrás del telón (mesa del regidor con luces de aviso, espejo de camerino, burro de vestuario, mesa de utilería, peine con sacos).
- **La Ribera y la casita de Tito** (`drawRibera`, `oriPaint`, `drawCasita`, `casitaPaint`):
  - la orilla del río a las afueras: prado con sendero, sauce llorón, huerto de ciruelos, banco de carpintero, horno de barro, tendedero, puente de madera arqueado, río con corriente, hojas y peces, el molino con su rueda y, al fondo, las colinas con los tejados de Almagre;
  - la casita sobre pilotes es geometría viva: porche con barandilla, escalera, contraventanas, jardineras, chimenea con humo, farolillos en el alero y en una guirnalda hasta el sauce;
  - opciones de luz y tiempo: `hour` (amanecer, día, atardecer, noche), `mist`, `storm`, `rain`, `wind`, `flash`;
  - el río: `flood` (sube y cubre el prado), `fish`, `debris`; después, `mud`;
  - la casa: `house` ('ok', 'gone', 'new', 'build' con `build` 0…1 por fases), `hpos` (arrastrada: `dx`, `dz`, `dy`, `roll`, `snap`), `lit`, `shut`, `smoke`, `sign`, `bunting`;
  - lo de Tito: `lanterns` ({n, k, garland}), `scarves`, `birdhouses`, `hung`, `oven`, `plums`, `shake`, `fireflies`;
  - lo que brilla de noche se guarda en `ORX.emit` y se pinta después del tinte;
  - `drawCasita` es la habitación de dentro: cocina con olla, baldas que se llenan de regalos (`gifts`, `kinds`), mesa, cama con colcha de retales, farol, ventana al río (con la lluvia y los relámpagos), gotera y agua que entra (`flood`).
- **El mundo de la Academia Cirial** (`juramento-almagre/comun/`, decorados de la trilogía «El Juramento Roto» que se proyecta en el Teatro Principal):
  - `drawPorche` (el porche de Velilla: nieve, abandono, primavera, farol), `drawLago` (el lago y el castillo de torres-vela), `drawPatio` (el claustro con antorchas y pista de duelo), `drawSalon` (gran salón, biblioteca y Casa Lacre), `drawTorre` (azotea almenada con lluvia, tormenta o nieve), `drawCelda`, `drawParamo` y `drawVerdin` (la sala común bajo el lago, con ojos de buey y fuego verde);
  - todos usan `putz` (descarta lo que queda detrás de la cámara) y la lista `EMIT` para lo que brilla después del tinte de noche;
  - la magia (`comun/10_magia.js`): el hilo rojo (`hiloRojo`, con `gold`, `cut`, `tug`), rayos, bolas, escudos de celdas, choques, el Soplo Negro y las varitas;
  - el cine (`comun/30_cine.js`): la pantalla, el haz, la cinta inaugural, las bandas de la película, el contraplano del público y el montaje (`drawSeq`);
  - para encuadrar personajes pequeños, `fcm(x, z, ps, …)` fija la escala de pantalla a la profundidad del sujeto (ver LECCIONES).

Para verlas: `python mapas/build.py` construye `mapas/dist/mapas.html`, un banco que recorre las zonas (las tres primeras de abandonadas a renovadas y de día a noche, y el teatro con sus luces). Admite `?zona=plaza|playa|reserva|teatro|platea|ribera|casita`, `?ren=` y `?noche=`. En una película basta con añadir `mods('mapas', 'src')` a la lista de módulos y llamar a su `*Paint()` en `load`. En la plantilla del skill ya van incluidas (`motor/mapas/`).

## Vertical (Reels, Shorts, TikTok)
- **No hace falta otra película.** Con un lienzo 9:16 el motor reencuadra cada plano solo (`25_vertical.js`). Para verla: `?t=SEG` en una ventana estrecha, o `video.py --vertical`.
- **Cómo encuadra:** se aleja lo justo para que quepa el grupo (sin que los sprites bajen de `VERT_ALTO` = 90 unidades ni pase de 0,35) y desliza la ventana hacia el grupo más grande, con ventaja para quien habla. En un plano general no se aleja. El encuadre cambia con zona muerta, tiempo mínimo y doble suavizado, y corta en vez de barrer si salta a otro grupo; solo un cambio de cámara lo recoloca de golpe.
- **Lo que hay que revisar en cada película** (capturas en 540×960):
  - las escenas que dibujan a los personajes en pantalla sin `pxDraw` (la bajada en trineo): pasan su foco como en `laderaDraw(t, {focus})`;
  - los títulos fuera de un capítulo «Títulos»: se marcan en `FILM.vertFit = [[t0, t1]]`.
- **Clips:** `herramientas/clips.json` (película, desde, hasta y título de gancho) y `python herramientas/clips.py` → `peliculas/clips/*.mp4`. Con el título vacío no se añade rótulo.
- **Películas hechas en vertical** («Planta 99»): `FILM.vertical = true` apaga el reencuadre y se compone para 9:16 (562 × 1000 unidades). La página lleva `<meta name="formato" content="9:16">` y su `.stage` es 9:16; `video.py` la saca siempre en vertical. `portrait()` dice si el lienzo es vertical (diálogos, rótulos) y `vertOn()` si además hay que reencuadrar.

## Bocadillos con carácter (el estándar de diálogo desde 2026)

La caja de siempre (`dlgDraw`: fondo negro, borde blanco, retrato y «\*») se parecía demasiado a la de Undertale. Desde 2026, cada personaje habla en **su propio material**: Ramiro en una ficha mecanografiada, Severino en papel timbrado, la megafonía en una pantalla LED, Blas en un pósit numerado. El motor está en `escenarios/src/17_bocadillos.js`.

Las películas antiguas no cambian: siguen llamando a `dlgDraw` y se ven igual que antes. Las nuevas llaman a `bocDraw`.

### Cómo se usa

Dos cambios respecto a una película con `dlgDraw`. Los eventos de sonido no cambian.

```js
/* en la carga («Afinando los bleeps…») */
const B = bocPrep(DLG);                       // en vez de dlgPrep(DLG): los mismos tiempos y los mismos bleeps
for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
FILM.bleeps = B.concat(...LABELS.map(labelBleeps));

/* en events, igual que siempre */
for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]);

/* en draw */
bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 });   // en vez de dlgDraw, con las mismas opciones
```

- **`bocPrep(D)`** llama a `dlgPrep` línea a línea. Por eso salen los mismos `rev`, `tw`, `end` y bleeps, y `dialogos.py` sigue valiendo para calcular los tiempos. Además, a cada bleep le añade el timbre de su estilo (`b.timbre`) y marca el último de cada línea (`b.fin`). También deja pintados de antemano los lienzos de todos los que hablan, para que la primera aparición de cada uno no cueste un cuadro.
- **`bleep()`** queda envuelto una sola vez. Si un bleep trae `timbre`, suena también ese timbre (un tecleo, una chispa, una burbuja…). Los bleeps de las películas antiguas no traen timbre y suenan igual que antes.
- **`bocDraw(D, t, o)`** tiene la misma firma y las mismas opciones que `dlgDraw`:
  - `o.anchor(d)`: si quien habla está en la mitad de abajo, el bocadillo va arriba;
  - `o.col`: color del texto;
  - `VERT.D = D`, para que el modo vertical sepa quién habla.

  En vertical va siempre arriba (a 0,1·H), con la letra medida por el ancho, como ahora.
- **Idioma:** `BOCADILLO.lang = 'en'` para toda la película, `o.lang` en la llamada o `d.lang` en una línea. El idioma cambia la pestaña con el nombre; el texto es el de `d.txt`.
- **Nombre de una línea:** con `d.nombre = 'Piloto'` (o `{ es: 'Piloto', en: 'Pilot' }`), esa línea lleva otra pestaña. Sirve para un personaje que cambia de nombre a mitad de la serie, como el Octavo, que termina llamándose Piloto.
- **Sin retrato:** `face: false` en la línea, como antes. La familia LED no lleva retrato nunca: en su lugar enseña un altavoz.

### Qué hace por dentro

- **Mismas medidas que la caja de siempre.** La unidad es un píxel de la fuente (`p` px; 3 a 720p, 5 a 1080p y, en vertical, medida por el ancho). Las medidas:
  - el bocadillo mide 205 × 50 unidades (en vertical, lo que quepa en el 90 % del ancho);
  - el retrato va en un hueco de 36 × 36;
  - el texto empieza en x = 49 (en x = 12 si no hay retrato), con tres líneas de 13;
  - la pestaña con el nombre sobresale 7 unidades por arriba. Por eso, cuando el bocadillo sube, baja 8 unidades respecto a la caja antigua.
- **Mismos tiempos.** El bocadillo entra entre `d.t − 0,12` y `d.t + 0,14` (a `d.t` ya se lee; lo que queda es el rebote) y sale entre `end` y `end + 0,15`. La regla de recortar `end` a `siguiente.t − 0,25` sigue igual.
- **Líneas enlazadas.** Dos líneas seguidas del mismo personaje, con menos de 0,8 s entre ellas, no salen y vuelven a entrar: el bocadillo se queda y solo cambia el texto.
- **Tres líneas con desplazamiento, como ahora.** Si el texto es más largo, sube y se ven las tres últimas. Un triangulito del color del estilo avisa de que hay más arriba.
  - El ancho de línea se **mide** con el avance de la letra del estilo, no con un número fijo de letras. Así el inglés y el castellano parten igual.
  - En horizontal caben unas 24 letras por línea; en vertical (720 de ancho), 17.
- **Letra:** FONT5, en su atlas, con su caché de tintes (la de `pxText`). Cada estilo puede cambiar el avance (`L.adv`) y el interlineado (`L.lh`). El temblor de `prisa` es el mismo que en `pxText`. Sin asterisco.
- **Retrato:** sale de `elencoFace`, sin los márgenes vacíos (`bocCara`). Si no hay `faceRect` y el sprite es mucho más alto que ancho (un archivador, un alcalde con chistera), se queda con la parte de arriba. La escala es entera, de hasta `round(1,7·p)`, como antes.
- **Contraste:** cada familia dice cuál es el fondo del texto, y la tinta se oscurece o se aclara sola hasta un contraste WCAG ≥ 7 (`BOCADILLO_KIT.legible`).

### Rendimiento

- **Lo estático se pinta una vez.** El marco, la textura, el hueco del retrato, la pestaña y los sellos se pintan en unidades de píxel en un lienzo pequeño y se pasan a píxel duro: alfa 0 o 255, o en cuatro niveles para el vidrio, la niebla y los fantasmas. Luego se amplían ×p en un lienzo cacheado por estilo, idioma, tamaño y nombre (`BOCADILLO.cache`, como mucho 40 lienzos).
- **Cada cuadro solo compone:** el lienzo, el retrato, unas 70 letras y el reposo (unos rectángulos). Lo que respira entero (las ascuas, el tubo de neón, la niebla, el bajo del fantasma, la rejilla LED) es otra capa cacheada que se pinta con su alfa.
- **Sin `ctx.filter`.** El aire caliente del secamanos se hace con el lienzo en tiras desplazadas.
- **Medido** con `__perfBoc()` del catálogo, con el rasterizado forzado y tras calentar: 0,3 ms de mediana por cuadro y 0,8 ms en el estilo más caro (el neón).

### Cómo se añade un personaje

1. Su ficha en `ELENCO`, como siempre (con `faceRect` si el sprite es alto).
2. Su nombre: `BOCADILLO_NOMBRES.nuevo = { es: 'Doña Grapa', en: 'Mrs. Staple' }`. Don y Doña se quedan en inglés; se traducen los títulos y los nombres que son un juego de palabras (Secamanos → Handdryer, Niebla → Fog).
3. Su estilo: `BOCADILLOS.nuevo = { fam: 'carpeta', c: { carpeta: 'B', acento: 'R' }, sello: 'GRAPADO' }`.
   - `c` da los colores: una letra de su paleta (`ELENCO[pal ?? id].pal`), un `[r, g, b]` o un `'#hex'`.
   - Cada familia lee sus propias claves: `sello`, `num`, `casa`, `variante`.
   - `entrada`, `letra` y `sonido` cambian los de la familia solo para ese personaje.
   - `retrato: false` lo deja sin retrato; `nombre: false`, sin pestaña.
4. **Las variantes heredan solas:** `ramiroSeco` → `ramiro`, `vela3` → `vela`, `gotaHielo` → `gota`. Se busca la base quitando el sufijo en mayúscula o el número. Solo hace falta una entrada propia si la variante tiene que verse distinta.
5. Si no tiene estilo, sale **papel** (tarjeta de acuarela con una franja de su color). Ponlo en el catálogo (`escenarios/bocadillos/catalogo.js`, una línea en `BCAT`) y mira su hoja.

### Cómo se añade una familia

`BOCADILLO_FAMILIAS.nueva = { … }`. Todo es opcional menos `colores` y `pinta`.

**Lo que se pinta una vez** (en el lienzo cacheado):

| Pieza | Qué hace |
|---|---|
| `colores(S, id, K)` | Devuelve `C`: la tinta (`tinta`), el fondo del texto (`papel` o `fondo`), la tinta de la pestaña (`tabTinta`) y el color de la marca de desplazamiento (`marca`). |
| `medidas(S, wu, conCara)` | Devuelve `L`: el hueco del retrato (`slot`), dónde empieza el texto (`tx`, `ty`, `der`) y dónde va la pestaña (`tabX`, `tabSube`, `tabH`, `tabPad`). |
| `pinta(u, Z, K)` | El marco, en unidades. `(0, 0)` es la esquina del bocadillo; los márgenes dejan sitio para lo que sobresale. |
| `retrato(u, Z, K)` | El marco del retrato. |
| `pestana(u, Z, K)` | El fondo de la pestaña. El nombre lo escribe el motor. |
| `rotulos(g, Z, K, pt)` | Texto fino en px de dispositivo, como el de un sello. |
| `capas(Z, K)` | Capas extra que se cachean igual (`K.capa(Z, fn)`). |

**Lo que se hace en cada cuadro** (siempre en función de `Z.t`):

| Pieza | Qué hace |
|---|---|
| `vivoMarco` | Sustituye el dibujo del lienzo, por ejemplo para ondularlo. |
| `vivoBajo` | Va debajo del texto. |
| `vivoAlto` | Va encima de todo. |
| `mueve` | Desplaza o escala el bocadillo entero (flotar, temblar). |
| `caraClip`, `caraFondo`, `caraEncima` | El retrato: su recorte, lo que va detrás y lo que va delante. |
| `icono` | Lo que va en lugar del retrato. |

**Por nombre** (de las listas del motor):

| Pieza | Dónde están |
|---|---|
| `entrada` | `BOCADILLO_KIT.ANIM` |
| `letra` | `BOCADILLO_EFECTOS` |
| `sonido` | `BOCADILLO_TIMBRES` |

**Más ajustes:** `alfa` (`'duro'` o `'suave'`), `sombra` (su opacidad, o `false`), `mayus` (pestaña en mayúsculas), `sinRetrato`, `contraste` (el mínimo, por defecto 7).

**El kit** (`BOCADILLO_KIT`) pinta en unidades sin suavizado:
- formas: `caja` (redondeada), `marco` y `anillo` (se pintan aparte y no agujerean lo de debajo), `ovalo`, `disco`, `semi`, `linea`;
- texturas y piezas: `ruido`, `tornillo`, `clip`, `cinta`, `encima` (textura solo sobre lo ya pintado);
- en cada cuadro: `RZ` y `capaZ`;
- color: `col`, `mix`, `osc`, `cla`, `contraste` y `legible`.

Un efecto de letra recibe `(Z, K, n, x, y, age, gi, li)`, donde `age` son los segundos desde que le toca. **Tiene que acabar en la letra quieta y en su tinta**: lo propio es cómo llega.

### Las familias

| Familia | Material | Entrada · letra · sonido | Quién |
|---|---|---|---|
| `ficha` | Ficha de detective: cartulina rayada, foto de archivo con clip, etiqueta mecanografiada, sello de goma medio fuera del borde, esquina doblada, carro que parpadea | cae · tecla (golpe y doble impresión) · tecleo y timbre de fin de línea | Ramiro y sus variantes, el Señor Pingüino (ficha negra de gala), el patito |
| `plastico` | Tarjeta plastificada: funda translúcida, tóner, código de barras, holograma en la foto, brillo que pasa cada 3,4 s | gira · escáner (nace en luz verde) · zumbido de escáner | la Copia |
| `led` | Pantalla LED fría: carcasa con tornillos, puntos apagados, rejilla de LED, barrido y parpadeo; altavoz en lugar de retrato | enciende (línea de CRT) · matriz · clic | megafonía, Dirección, Dirección de Reserva, copias grises, nadie |
| `timbrado` | Papel timbrado: guilloché, marca de agua, retrato en camafeo, sello colgado con cintas (el de Severino es un reloj que hace tic; el de Fiel, una balanza que se mece; el de Próspero, una corona y bandas de bando) | sello (golpe) · pluma (tinta mojada que se seca) · tic o papel | Severino, Don Próspero, Su Señoría Fiel |
| `carpeta` | Carpeta de archivo: pestaña de la propia carpeta, hoja que asoma, CONFIDENCIAL, esquineras en la foto, polvo de archivo | abre · censura (la palabra va tachada hasta completarse) · grapa al final | Doctor Beige, la Junta (carpeta negra), Fiscal Trizas (bajo triturado) |
| `brasa` | Plancha de carbón con borde de ascuas que respira y chispas que suben | aviva (de abajo arriba) · ascua (amarilla → naranja → crema) · chispa | el Octavo (Piloto) |
| `vidrio` | Vidrio tintado con brillos, cabeza de cromo y burbujas que suben (por los márgenes) | pop · burbujea (la letra sube) · burbuja | Conde Burbuja, Gota |
| `hielo` | Bloque escarchado de borde dentado, carámbanos, destellos y una gota que cae | crece · congela (azul claro con destello) · cristal | Profesor Témpano, Cubito, Gota y el Gran Grifo congelados |
| `calor` | Chapa cromada de secamanos, rejillas, botón rojo; el aire caliente ondula el bocadillo y salen motas calientes | sopla · onda · soplo | Barón Secamanos |
| `bruma` | Chapa azul de puerto con remaches, ojo de buey de latón y niebla en los bordes que se mueve | niebla · disipa (sale de la niebla) · sirena al final | Capitán Niebla |
| `duplex` | Dos hojas (las dos caras), retrato impreso dos veces, luz de la fotocopiadora que pasa | imprime · doble (segunda copia que se mueve de registro) · bleep doble | Madame Dúplex |
| `neon` | Pared de ladrillo con tubo de neón rosa y verde que zumba y parpadea | enciende · neón (halo, se enciende parpadeando) · zumbido | Tequila |
| `posit` | Pósit con su número en otro pósit, foto con celo y marco a mano, esquina que se levanta | pega · rotulador (a mano) · papel | Blas, los becarios, Lina, Alba |
| `porcelana` | Loza blanca con orla azul y flores, filo de oro, plato de retrato y vapor | pop · vaho · tintineo | la Tetera, Aguada |
| `cocina` | Comanda en el riel (con la mesa y el minutero), bolsa de papel de pan con harina y bramante, ficha de receta de cuadros | cae · térmica / harina / sube · campanilla de cocina o papel | Teo (y Teo recalentado), Rosa, Doña Clemencia |
| `periodico` | Pliego con trama y columnas, tabloide con estrella EXCLUSIVA, revista con aro de luz; foto con pie | despliega · imprenta (el tipo cae en negativo) · papel | Don Cícero, Titular, Portada |
| `terciopelo` | Terciopelo morado, cordón de oro, borlas, marco dorado con corona y joyas | telón · destello · cascabeles | el Rey Artabán |
| `laton` | Placa pulida con tornillos y letra grabada; indicador de planta (Botones), timbre de recepción (Doña Paz), dial de caja fuerte (Don Caudal, en acero) | gira · grabado · metal | Monsieur Botones, Doña Paz, Don Caudal, el Pato de Oro |
| `azulejo` | Azulejo blanco de baño con cenefa azul, grifo de latón que gotea | cae · chorro (la letra cae y salpica) · gota | El Gran Grifo |
| `pizarra` | Pizarra de café con marco de madera, tiza con su polvo, repisa | cae · tiza · tiza | Valeria |
| `cera` | Pergamino quemado con gotas y sello de lacre del color de su casa, llamita en la cinta | despliega · gotea · chispa | las velas de la Academia (la casa sale de `ELENCO[id].house`) |
| `fantasma` | Sábana translúcida que flota, bajo que ondula, perlas (Rosaura) | aparece · eco · eco | los Ulloa |
| `gelatina` | Flan con caramelo que gotea, plato, tiembla | boing · tiembla · boing | Fermín |
| `postal` | Correo aéreo: el retrato es el sello (con su valor) y lleva matasellos de olas; versión sepia de 1962 | cae · trazo (el plumín va delante) · papel | Pipa, la playa, la Tortuga, los perros, Paz niña |
| `mimbre` | Cesto trenzado con paño de cuadros y lo que lleva asomando | cae · salta · mimbre | Tito |
| `aparato` | Radio de baquelita con dial, tele de mueble con barrido, centralita con clavijas y cable, máquina expendedora con precio en LED | pop / enciende / abre / cae · señal · estática, clic o moneda | Lola, Doña Teletienda, Doña Clavija, la línea, Don Tarifa |
| `espejo` | Espejo de peluquería con bombillas en cadena y poste de barbero | gira · espejo (la letra llega del revés) · tijeras | Don Nack, Rulo |
| `herbario` | Pliego de herbario con helecho prensado que se mece (maceta y notas de música para Brote) | cae · brota · hoja | Hortensia, Brote |
| `papel` | Por defecto: tarjeta de acuarela con una franja de su color | desliza · sube · nada | los vecinos, Bruno, el narrador y cualquiera sin estilo |

### Reglas

- **Se lee siempre:**
  - tinta con contraste ≥ 7 sobre su fondo, ajustado solo;
  - la letra del tamaño de la caja antigua;
  - tres líneas y, si no caben, desplazamiento;
  - ningún efecto deja la letra a medias cuando ya ha llegado;
  - las texturas fuertes, las burbujas, la niebla y las chispas van por los márgenes, no detrás del texto.
- **Nada tapa el centro del plano.** El bocadillo ocupa lo mismo que la caja de siempre (el 48 % del ancho, abajo o arriba). En vertical, arriba.
- **El rótulo de hora sigue arriba a la izquierda.** Si quien habla está abajo, el bocadillo sube y se pisan, igual que con la caja: la primera frase de una escena con rótulo va después de que el rótulo se vaya.
- **Fuente pixel:** sin «», sin «…» (escribe «...») y sin º ni ª.
- **Lo que sobresale por arriba** (pestaña, sello, dial, timbre) cabe en el bocadillo de 162 unidades del vertical; si el sello de la ficha no cabe junto a la pestaña, no se pinta. Revisa siempre el vertical.
- **Los timbres van muy por debajo del bleep** (≤ 0,3 de su volumen): adornan, no tapan. Mide los LUFS de la película como siempre.
- **Todo es función de `t`:** el reposo, el reloj del sello y el minutero de la comanda. Nada guarda estado entre cuadros.

### Verificación

```bash
python Claude-Hollywood/escenarios/bocadillos/build.py      # el catálogo → escenarios/bocadillos/dist/bocadillos.html
node Claude-Hollywood/escenarios/bocadillos/hojas.js         # hojas de contacto y medidas → escenarios/bocadillos/dist/hojas/
```

El catálogo es una «película» que pasa por todo el reparto, con una línea en castellano y otra en inglés enlazadas, sonido incluido, y debajo una galería en 16:9 y 9:16. Para tener todos los retratos, toma la cadena de módulos de «Dr. No Consta» sin su montaje y los repartos de la playa, de Don Nack y del juicio.

`hojas.js` saca:
- `h-es-*`, `h-en-*` y `v-en-*`: el plano entero;
- `rec-h-*` y `rec-v-*`: el bocadillo a tamaño real, para ver el detalle;
- `anim-h-*` y `anim-v-*`: seis momentos (entra, primera letra, a medias, entera, reposo y sale);
- `medidas.json`: los ms de `bocDraw` por estilo, el contraste de cada tinta, el barrido de errores cada 0,2 s en los dos formatos y la prueba de todos los eventos de audio.

## Diálogos y voz (la caja antigua y los ánimos, que siguen valiendo)

```js
const DLG = [{ t: 23.0, who: 'teo', mood: 'prisa', txt: '¿¡LAS SIETE Y QUINCE!?', face: { wide: true, mouthO: true }, hold: .6 }];
FILM.bleeps = dlgPrep(DLG);   // tiempos de cada letra + un bleep por letra (o cada 2)
dlgDraw(DLG, t, { anchor: d => yEnPantallaDelQueHabla });   // la caja sube arriba si el personaje está abajo
```

| Ánimo | Letras/s | Altura | Onda | Nota |
|---|---|---|---|---|
| prisa | 30 | ×1,28 | cuadrada | letras que tiemblan |
| normal | 22 | ×1 | — | — |
| tecnico | 17 | ×0,9 | pulso 25 % | — |
| sueno | 11 | ×0,66 | triángulo | bajada |
| agotado | 7 | ×0,58 | triángulo | pausas largas (la vuelta a casa) |

La voz base de cada personaje está en su ficha (`ELENCO[id].voz`). La caja admite tres líneas; si el texto sigue, sube como en los RPG.

**Transeúntes:** `personajes/src/elenco.js` genera vecinos por forma (`npcDef`: lista de [medio ancho, carácter] por fila) con contorno, ojos, mejillas y piernas iguales para todos. Sirven para llenar calles y locales sin dibujar cada uno a mano.

## Rendimiento (lo que se aprendió)

- **Nunca uses `ctx.filter` en cada cuadro.** Un `blur(1.5px)` en los cables de la calle subió el cuadro de 26 a 300 ms. Desenfoca una vez en la carga (`sprBlur`).

- **La luz del sol trabaja solo en el rectángulo donde cae.** Componer un búfer a pantalla completa por receptor costaba más de 100 ms en CPU; con el rectángulo, unos 60.
- **Sombra ambiente horneada**, no multiplicada cada cuadro.
- **Papel, grano, viñeta y tono** en un solo lienzo que se arma al cambiar el tamaño.
- **Las tiras de pared se recortan:** `vplane` arma cada tira con su borde más alto y la recorta al cuadrilátero real; sin eso, una pared muy en escorzo y cerca enseña el pie en dientes de sierra.
- **El suelo llega a los pies de la cámara:** si la cámara está detrás del borde del suelo (`CAM.z + 12 < z0`), añade una franja delante con la misma textura; si no, debajo se ve el cielo.
- **Las tiras del suelo se estiran:** son paralelogramos; el ancho sale del borde cercano (el más largo), así cubren la pantalla y dos trozos contiguos se solapan en vez de dejar triángulos vacíos.
- **Luces aditivas y zoom:** el radio de `LGT` va en unidades de mundo; en un primer plano una luz cubre toda la pantalla. Bájale el alfa o el radio en los planos cerrados.
- **Interiores:** unos 3 ms por cuadro con 30 ventanas completas en el travelling de la calle (CPU, 1080p); 48 ventanas en tarjeta, 1,1 ms. El velo de noche con capa `LGF` suma otros ~10 ms en CPU por la composición a pantalla completa.
- **Fachadas con volumen:** en el banco, unos 15 ms más por cuadro que los cartones con interiores (CPU, 1080p): relieve ~2,5 ms, interiores y escaparates ~7 ms (hay más ventanas en pantalla) y el resto, paredes y sombras. La carga suma ~0,4 s (17 edificios) y unos 55 MB de texturas con `FAC.D = .7`.
- Sin GPU las cifras solo sirven para comparar. Planos cerrados: 3–16 ms; abiertos con sol y polvo: ~60 ms.
