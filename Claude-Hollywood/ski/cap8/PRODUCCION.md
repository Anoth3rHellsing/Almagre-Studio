# Las desventuras de SKI · Capítulo 8 «La factura» · contrato de producción

**Final de la primera temporada.** Las mismas reglas y la misma forma de trabajar que en el capítulo 5. **Léete primero `../cap5/PRODUCCION.md`**, las secciones «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa», «Cómo está montado» e «Informe»: valen aquí palabra por palabra, cambiando `cap5` por `cap8` y la condición de carga por **`typeof SKCOT !== 'undefined'`** (el detector de este capítulo). Después:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`: los tiempos y las marcas (`python3 dialogos.py` imprime la línea de tiempo). Dura **12:46** con el plano del espejo. La lista completa de marcas, explicadas, está en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap78-esqueletos.md`;
- `src/05_base.js`: `skiEstadoSK(t)` (parches hasta `piernaD`, y `orejaI` desde `SKVER.oreja`), `bolsasSK(t)`, **`facturaSK()`** (las diez líneas: texto, etiqueta, mundo, capítulo, motivo, cuándo la lee Pliego y cuándo la da SKI por buena), **`frascosSK(t)`** (cuántos frascos están encendidos: 0…11), **`grietaGrimrSK(t)`** (la grieta del bocadillo de Grímr: 0…2) y **`sordoSK(t)`** (el lado izquierdo, sordo desde la oreja);
- `../BIBLIA.md` y **el capítulo 5**, de donde viene el almacén entero: `../cap5/GUION.md`, `../src/26_almacen.js`, `../src/16_huecos.js`, `../src/15_recolectora.js`, y sus informes (`/tmp/claude-0/s/817139543542/scratchpad/informes/cap5-E1.md`, `cap5-K1.md`, `cap5-K2.md`);
- el final de `../../LECCIONES.md` (las secciones de SKI).

## Qué tiene de especial este capítulo
- **No hay pelea ni mundo nuevo.** Es el capítulo de los de casa: cinco personajes hablando en un almacén. Lo sostienen el texto, las pausas y la cámara. Cada escena necesita su idea visual (la factura que rueda y no se acaba; el pasillo que se va encendiendo frasco a frasco; el mostrador como frontera; el frasco que se llena solo).
- **Las pausas mandan.** Hay silencios largos marcados en `dialogos.py` (`SKHUE.larga`, `SKPRE.silencio`, `SKPRE.espera`, `SKPRE.calla` + `seria`: siete segundos). No se llenan con gags: se sostienen con un plano bien compuesto y un gesto mínimo (una pelusa que no respira, una mota).
- **La temporada entera, por piezas.** En `SKCOT` cada línea de la factura enciende un frasco y trae un recuerdo de su mundo (cuatro compases de su tema en caja de música; en imagen, **el color de aquel mundo** en la luz del frasco y un detalle en la etiqueta). No se usan planos de los otros capítulos: se evoca.
- **El nombre de antes de SKI no se lee nunca, y no está escrito en ningún sitio:** ni en el código, ni en un comentario, ni en una prueba. En el reverso de las etiquetas hay **trazos de letra de mano que no forman letras** (garabato procedimental con forma de palabra), y además siempre lo tapa algo: el pulgar de SKI, el polvo, el borde del plano. El público tiene que querer leerlo y no poder.
- **La oreja:** sin pelea, sin golpe. Un hilo negro por el cuello y un chasquido «casi educado». Y por primera vez **SKI ve lo que pasa después**: el frasco vacío del mostrador se llena solo. Sin gore: algo pequeño y rosa, al otro lado de un cristal grueso; la tapa se enrosca sola; la etiqueta se escribe sola. Desde ahí el sonido cambia (`sordoSK`).
- **La grieta:** al «...Por favor.» de Grímr (`SKHUE.crac`) a su bocadillo de piedra le sale una grieta, que se queda todo el capítulo en todos sus bocadillos y crece en «Para que no se pierdan.» (`SKPRE.pierdan`).
- **SKI lleva la máscara, Ganga templada (envainada hasta `SKSAL.desenvaina`), el brazo y la pierna derechos de éter y las dos bolsas de Brann** (hasta `SKABO.vuelca`).
- **El último plano** (`SKESP`, después de la tarjeta): el espejo tapado al fondo del pasillo y, en el trozo que queda al aire, los once frascos reflejados, **colocados por orden de arriba abajo, casi con la forma de alguien**. Es lo más oscuro de la serie: que dé un escalofrío sin enseñar nada.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **E7** | `../src/32_ventanilla.js` | `ven` | La ventanilla abierta, el pasillo de los frascos encendidos con la factura, el fondo con el espejo |
| 1 | **K8** | `src/14_papeles.js` | `pap` | Utilería, papeles e insertos; la grieta del bocadillo de Grímr |
| 1 | **K9** | `src/10_ski8.js` | `sk8` | Lo nuevo de SKI, Brusca, Pliego, la Recolectora y las pelusas, **sin tocar `../src/`** |
| 1 | **C8** | `src/65_musica.js` | `son` / `m8` | La música y el sonido |
| 2 | **D14** | `src/50_huelga.js` | `hlg` | `sceneHuelgaSK` (SKHUE) y `sceneVentanillaSK` (SKMOS) |
| 2 | **D15** | `src/53_cotejar.js` | `cot` | `sceneCotejarSK` (SKCOT) |
| 2 | **D16** | `src/55_pagar.js` | `abo` | `scenePagarSK` (SKABO) y `sceneVerloSK` (SKVER) |
| 2 | **D17** | `src/57_pregunta.js` | `pre` | `scenePreguntaSK` (SKPRE) y `scenePedidoSK` (SKPED) |
| 2 | **D18** | `src/59_sitio.js` | `sit` | `sceneSitioSK` (SKSIT), `sceneSaltoSK` (SKSAL), `sceneFinSK` (SKFIN) y `sceneEspejoSK` (SKESP) |

Salvo el archivo de E7, que es nuevo y lo comparte el capítulo 7, **todo va en `cap8/src/` y nadie edita lo que ya hay en `../src/`** (lo están tocando otros capítulos): si necesitas un cambio allí, descríbelo exacto en tu informe y deja un respaldo. Busca cada nombre con grep antes de declararlo.

## Qué hace falta

### E7 · `../src/32_ventanilla.js`
Con la paleta, la madera y las lámparas de `../src/26_almacen.js` (no lo edites: envuelve o dibuja al lado), con coordenadas, sitios, encuadres (`VEN_ENC_SK`) y rendimiento documentados. Lo que pintes al cargar, condicionado a `typeof SKCOT !== 'undefined' || typeof SKRUE !== 'undefined'` (el capítulo 7 acaba delante de tu ventanilla) o perezoso.
- **`venVentanillaSK`: la ventanilla, abierta.** Es la de la nave del capítulo 5 (`almNaveSK`: la puerta sin pomo en x 778…882 y la ventanilla al lado, entonces con la persiana echada y el cartel PEDIDOS · CERRADO): **la misma, ahora con la persiana subida, el cartel limpio, PEDIDOS · ABIERTO**, luz cálida de dentro, un **mostrador** de madera gastada con un **timbre** de recepción, y en el cristal un papel con el polvo de varios siglos: «Vuelvo en un momento.» (el timbre y el papel en inserto son de K8: da las anclas). Detrás del mostrador, el despacho: casilleros, rollos, un ábaco, un calendario en el que siempre es **jueves**. Sitios: SKI sentado en el suelo delante (la huelga), Brusca tumbada, Pliego; SKI de pie ante el mostrador; **la Recolectora detrás del mostrador** (se le ve medio cuerpo: da el recorte); la puerta sin pomo, que se abre (`o.puerta` 0…1). Encuadres: el general (el plano con el que acaba el capítulo 7: solo la ventanilla encendida en el almacén oscuro), el dos planos a través del mostrador, el contraplano desde dentro (SKI enmarcado por la ventanilla), el picado del mostrador (para las monedas, el impreso y el frasco), el corto del timbre.
- **`venPasilloSK`: el pasillo de los frascos, encendiéndose.** El pasillo cálido y violeta del capítulo 5 (`almFrascosSK`), ahora con **los once recipientes de SKI en fila**, uno por tramo, cada uno con su etiqueta (los textos, en `facturaSK()`: «Costado dcho.», «Pierna izq. (parcial)», «Antebrazo izq.», «Hombro izq.», «Índice dcho.» (la caja), «Mano dcha.», «Pie izq.», «Hombro dcho.», «Antebrazo dcho.», «Pierna dcha.» y, desde `SKVER.etiqueta`, «Oreja izq.»). **`o.encendidos` (de `frascosSK(t)`)**: cada frasco se enciende con una luz propia, **del color de su mundo** (Hvítmark, azul de hielo; las setas, verde y violeta; las dunas, ámbar; Bajamar, turquesa; el almacén, cálido de lámpara; la Casa, rosa de papel pintado; la Fragua, rojo de fuego). **La factura por el suelo como una alfombra** (el papel es de K8: da el camino, del mostrador al fondo). Encuadres: el travelling del cotejo (de frasco en frasco), el corto de cada frasco con SKI delante, **el general de los diez encendidos hasta donde llega la luz** (`SKCOT.diez`: el plano de la escena), el corto de una etiqueta (para darle la vuelta: el inserto es de K8).
- **`venFondoSK`: el fondo del pasillo y el espejo.** El final del pasillo, en penumbra; un bulto alto y estrecho tapado con una sábana (`o.sabana` 0…1: resbala por una esquina); y **en el trozo de espejo que queda al aire, los once frascos reflejados, colocados por orden de arriba abajo, casi con la forma de alguien** (la cabeza arriba: la oreja; los hombros; los brazos; el costado; las piernas; el pie): tiene que poder leerse como una figura y como una estantería. `o.reflejo` 0…1.
- La nave de los Huecos con el décimo sitio ya existe (`almNaveSK`, vista `'balda'`): no la rehagas.
- **Hoja:** `../cap8/pruebas/ventanilla.js` (copia `../cap5/pruebas/almacen5.js`) → `../cap8/pruebas/out/hoja_ventanilla.png`, con todos los sitios y encuadres, `encendidos` a 0, 5, 10 y 11, y lo que cuesta cada uno. Comprueba que los capítulos 5 y 7 siguen construyendo.

### K8 · `src/14_papeles.js`
En el mundo y, donde se lee, en inserto (legible a 720p, sin faltas, con tildes). Mira los papeles del capítulo 5 (`hueInsertoSK` en `../src/16_huecos.js`) y los del 4 (`../src/14_reparto4.js`): es la misma mano.
- **El timbre** del mostrador (y su ¡ding!: el botón que baja) y el papel **«Vuelvo en un momento.»** con polvo de siglos.
- **La factura:** el **rollo** bajo el mostrador; rodando por el mostrador, cayendo al suelo y desenrollándose por el pasillo hasta perderse (`o.u`); extendida como alfombra (por tramos, barata); **el inserto**: letra de la Recolectora, columnas (pieza, mundo, estancias, importe), **cada línea se ilumina cuando Pliego la lee** (`facturaSK()[i].t`) y lleva una marca cuando SKI la da por buena (`t2`); **la columna «Motivo»** que Pliego va escribiendo al margen con la lengua (casi todas «Por otro»; «Un cañón» y «Un cactus»); el total, que **no se lee** (el papel gira hacia SKI: el público ve el reverso y la cara de Pliego); el sello **PAGADO**.
- **Las etiquetas de los frascos**, por delante (el texto) y **por detrás: el nombre, que no se lee.** Trazos de letra de mano que no forman letras (garabato procedimental con forma de palabra, siempre el mismo para que se reconozca de un frasco a otro), y encima lo que lo tapa: `o.pulgar` (el pulgar de SKI, de éter), `o.polvo`, o el borde. **El nombre no se escribe en ningún sitio: tampoco en tu código ni en tus comentarios.** El inserto de la etiqueta girando (`o.u`) y el del dedo de SKI pasando por las letras.
- **Las monedas de Hvítmark** (con su runa; volcadas en el mostrador, en pilas, la que muerde la Recolectora, las tres últimas) y el **ábaco de frascos pequeños**.
- **El impreso del pedido** (PEDIDO · titular, concepto, pago por adelantado: 2 %), en blanco y con lo que escribe SKI con el lápiz de la Recolectora: **«Un espejo.»** y debajo **«De cuerpo entero.»** (`o.u`), y el sello.
- **El frasco de la oreja:** vacío en el mostrador; dentro, despacio, aparece algo pequeño y rosa (tras un cristal grueso que lo deforma: sin detalle, sin gore); la tapa se enrosca sola; la etiqueta en blanco se escribe sola, **«Oreja izq.»** (`o.u` por fases; las marcas son `SKVER.frasco`, `rosa`, `tapa`, `etiqueta`).
- **Los dos contratos** en la lengua de Pliego, con **la runa que aparece sola** debajo de la firma de SKI (la segunda vez, un poco más deprisa): «El mercenario entregará un pedido en ventanilla. La máscara responderá a una pregunta. Sin frío.» y el nuevo, con sus tres cláusulas.
- **La etiqueta del décimo sitio:** la del capítulo 5 (**SKI** · **NO HAY PRISA**) con lo que añade ahora: **NI GANAS** (`o.u`).
- **Los manguitos** de la Recolectora y el lápiz; el **acta** de Pliego.
- **El espejo y la sábana** si E7 te los pide (lee su ficha cuando exista).
- **La grieta de Grímr:** `grietaGrimrSK(t)` va de 0 a 2. Averigua cómo pinta el motor el bocadillo de piedra de `grimr` (`../../escenarios/src/17_bocadillos.js`, `../src/10_reparto.js`) y cómo pintar encima **una grieta que sigue al bocadillo** (misma posición y tamaño, en todos los bocadillos de Grímr desde `SKHUE.crac`; a nivel 2, más larga y con un desconchón). Sin editar el motor: una función `papGrietaSK(t)` que yo llamaré desde `99_pelicula.js` después de `bocDraw` (dime la línea exacta), o un registro de bocadillo propio si el motor lo permite.
- **Hoja:** `pruebas/papeles.js` → `pruebas/out/hoja_papeles.png`.

### K9 · `src/10_ski8.js`
**No toques lo que ya hay en `../src/`.** Las animaciones de SKI son tablas que se amplían desde fuera; lo que no se pueda, por encima, en un envoltorio `ski8SK(put_, t, x, z, o)`. Lee los informes de quienes lo hicieron antes (`cap5-K2.md` y `cap6-K4.md`, que trae los parches `piernaD` y `orejaI` ya en `ski.js` y cómo ampliar las tablas). Muchas animaciones del capítulo 5 sirven tal cual (`descuelga`, `escribeDedo`, `cuelga`, `sentadoBalda`, `firma`, `leeEtiqueta`, `limpia`, `miraMano`, `palpa`…): no las repitas.
- **Lo que `skiEstadoSK` entrega y `skiSK` no pinta:** `templada` (Ganga con el filo azulado), `bolsas` (2 → 0), Ganga **envainada**.
- **SKI:** `huelga` (sentado en el suelo, la pierna negra cruzada sobre la otra, brazos cruzados), `casiRie` (se aguanta), `levanta` y `sacude` (el polvo), `bocaAbierta` (abre la boca y la cierra: no lo había pensado nunca; con máscara: se nota en los ojos y los hombros), `timbre` (toca el timbre; otra vez, más fuerte), `brazosMostrador` (apoyado en el mostrador), `miraFrasco` (delante de un frasco, lo comprueba), `tarda` («Por Brann»: se mira la pierna), `pulgar` (sujeta la etiqueta con el pulgar), `gira` (le da la vuelta) y `dedoLetras` (pasa el dedo), `vuelca` (las dos bolsas en el mostrador), `leePapel` (y se queda blanco), `miraManos` (manos, pies) y `tocaCara` (se toca la cara por debajo de la máscara; baja la mano), **`oreja`** (gira la cabeza y se queda quieto; el hilo negro que le sube por el cuello lo pintas tú por encima; un respingo mínimo en el chasquido), `alarga` (coge el frasco) y `deja` (lo deja con mucho cuidado), `pasea` (se pasea dictando, contando con los dedos: uno, dos, tres), `mudo` (la boca abierta; mira a Pliego; mira arriba, hacia su propia máscara), **`calla`** (el silencio que pesa: quieto, la cabeza un poco baja, siete segundos: que respire y nada más), `escribeLapiz`, `rie`, `quitaPelusa` (del hombro del pequeño; se la devuelve), `sentadoBalda` con **una pierna de cada color** (existe: comprueba que el parche se ve), `cuenta` (les habla a los Huecos con las manos), `listo` (quieto: es la primera vez que se lo preguntan), `desenvaina` (suena su nota).
- **Brusca:** `tumbada`, `lametones` (a una etiqueta: se despega por una esquina), `pelusaLomo` (con una pelusa pegada al lomo, sin enterarse).
- **Pliego:** `tiembla` (con la lengua fuera, temblando de emoción), `leeSuelo` (lee la factura del suelo, andando sobre ella), `apunta` (al margen, con la punta de la lengua), `cuentaColumna` y la cara de «salgo tres veces», `tapa` (cierra la tapa un momento; cuando la abre, no dice nada de eso), `lenguaCae` (se le cae la lengua al leer el total), `acta`, `guardaDos` (guarda los dos contratos, uno encima del otro).
- **La Recolectora** (no edites `15_recolectora.js`: envuelve): **detrás del mostrador** (medio cuerpo, con manguitos), `manguitos` (se los pone), `rollo` (lo saca de debajo y lo suelta), `muerde` (una moneda), `abaco`, `cuenta` (aparta pilas), `sella`, `impreso` (lo pone en el mostrador), `hambre` (lo mira con mucha hambre y mucha educación), `apoyada` (en el mostrador, encantada), **`seria`** (deja de sonreír: los ojos de los tentáculos bajan), `mira` (un segundo de más), `empuja` (el bulto tapado, por el pasillo).
- **Las pelusas** (son de `../src/16_huecos.js`: úsalas): `fila` (en fila detrás de Brusca, **barriendo** con escobillas), `ofendidas` (se esconden de golpe), `reconoce` (una sale, reconoce a Brusca y avisa a las demás), `noRespiran` (quietas, con los ojos muy abiertos), la que vive en el hombro del pequeño (`protesta`).
- **Hojas:** `pruebas/out/hoja_ski8.png` y `hoja_reparto8.png`.

### C8 · `src/65_musica.js`
Mismo sistema que el capítulo 5 (`../cap5/src/65_musica.js`). No toques `../src/30_musica.js`.
- **El almacén:** el motivo del capítulo 5 (vidrio, madera y polvo), más cálido.
- **La huelga:** nada. Dos voces y un timbre de mostrador.
- **Cotejar:** **cada frasco trae cuatro compases del tema de su mundo, en caja de música** (`facturaSK()[i].t2` y `.cap`: reescribe aquí, con tus nombres, el motivo de cada capítulo a partir de sus `capN/src/65_musica.js`): es el repaso de la temporada en sonido. El último, el de la Fragua, con martillos. En `SKCOT.diez`, los diez a la vez, un acorde.
- **El nombre** (`SKCOT.elnombre`): el tema de SKI con una sola nota, la de Ganga (mira `../cap7/src/65_musica.js` si existe).
- **La oreja** (`SKVER.oreja`): un chasquido pequeño, casi educado. Y **la mezcla cambia** (`sordoSK(t)`): el lado izquierdo se queda un poco sordo (menos agudos, algo menos de nivel a la izquierda) y **la voz de Grímr suena más cerca** (más seca, más presente, un poco a la izquierda). Sigue así hasta el final, tarjeta y espejo incluidos. Averigua cómo panoramizar y filtrar por pista en el motor; si los bleeps no se pueden tocar desde tu archivo, dime qué línea hace falta en `99_pelicula.js`.
- **La pregunta** (`SKPRE` entera): silencio. Solo el aire del almacén.
- **El décimo sitio:** el tema de SKI, despacio, con voces graves. El clac lejano (`SKSIT.clac`).
- **El salto:** «¿Listo?», la nota de Ganga, y **el tema entero, con todo**, por primera vez a favor.
- **Después de la tarjeta** (`SKESP.acorde`): el acorde grave de Grímr. Por primera vez tiene dos notas.
- **Los sonidos:** el timbre (y el timbre sin respuesta); la puerta sin pomo; el blup; los manguitos; el rollo que rueda, cae y sigue (se aleja); las pelusas (barriendo, ofendidas); la lengua de Pliego; cada frasco al encenderse (un vidrio, una nota); las monedas (volcadas, apiladas, mordida); el ábaco; el sello PAGADO; el lápiz; el frasco que se llena (apenas nada), la tapa que se enrosca, la etiqueta que se escribe; la runa que aparece sola; la sábana que resbala.
- **−14 LUFS ±1** por escena (los silencios se miden aparte), pico por debajo de 0,85, y la voz ≥ 9 dB sobre el resto (mediana). `FILM.DUR` y el fundido final van con `SKESP.END`.
- Los instantes finos los publicarán los D en la segunda tanda. Léelos con guarda.

### D14…D18 (segunda tanda)
Ruedan como en el capítulo 5, con las piezas de la primera tanda ya hechas (sus informes irán en el encargo).

## Los tiempos (de `dialogos.py`)
| Escena | Función | De | A |
|---|---|---|---|
| SKINT · Cabecera | `sceneIntroSK` (hecha) | 0,0 | 16,8 |
| SKHUE · Huelga | `sceneHuelgaSK` | 16,8 | 132,4 |
| SKMOS · La ventanilla | `sceneVentanillaSK` | 132,4 | 210,5 |
| SKCOT · Cotejar | `sceneCotejarSK` | 210,5 | 353,5 |
| SKABO · Pagar | `scenePagarSK` | 353,5 | 464,4 |
| SKVER · Verlo | `sceneVerloSK` | 464,4 | 499,8 |
| SKPRE · La pregunta | `scenePreguntaSK` | 499,8 | 606,4 |
| SKPED · El pedido | `scenePedidoSK` | 606,4 | 642,0 |
| SKSIT · El décimo sitio | `sceneSitioSK` | 642,0 | 684,0 |
| SKSAL · El siguiente salto | `sceneSaltoSK` (`60_salto.js`) | 684,0 | 725,3 |
| SKFIN · Se anota | `sceneFinSK` | 725,3 | 743,2 |
| SKESP · El espejo | `sceneEspejoSK` | 743,2 | 765,6 |

## Segunda vuelta (lo que cambió)
- **`src/11_salto8.js`** (nuevo): las animaciones propias de la huelga y del salto; la luz (`aire8SK`, `rayos8SK`, `tinte8SK`); la ventanilla y el pasillo de la serie, envueltos con más contraste (`venVentanillaSK`, `venPasilloSK`); y el espejo rehecho (`venEspejoSK`, `venFiguraSK`). Todo se reasigna aquí: `../src` no se ha tocado.
- **`src/60_salto.js`** (nuevo): la escena del salto entera, que antes estaba en `59_sitio.js`.
- **Marcas nuevas:** `SKSAL.salta` (entre `abre` y `cae`). `SKSAL` dura 9,2 s más y `SKESP`, 2,8 s más; todo lo anterior a 684 s queda donde estaba.
- **Los encuadres con bocadillo abajo** ponen la cara 50 o 60 unidades por encima del centro, para que el cuadro no la tape.
