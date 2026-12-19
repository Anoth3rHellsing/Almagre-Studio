# Las desventuras de SKI · Especial «El hombre de la espada barata» · contrato de producción

El cruce con Ramiro Lagos. Las mismas reglas y la misma forma de trabajar que en el capítulo 5. **Léete primero `../cap5/PRODUCCION.md`**, las secciones «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa» e «Informe»: valen aquí palabra por palabra, cambiando `cap5` por `cruce`. Después:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`: los tiempos y las marcas (`python3 dialogos.py` imprime la línea de tiempo). Dura **9:15**;
- `src/05_base.js`: `skiEstadoSK(t)` (parches hasta el hombro derecho, `mojado`, `nenufar`);
- **`src/20_prestamos.js`**, la fachada de todo lo que viene de las películas de Ramiro (decorados, personajes, utilería, cámaras `CAM_CR`), y su informe: `/tmp/claude-0/s/817139543542/scratchpad/informes/cruce-esqueleto.md`. Su hoja: `pruebas/out/prestamos.png` (y las viñetas `pruebas/out/prestamo_*.png`); su banco: `node pruebas/prestamos.js` (`VINETAS=/ruta/mis.js OUT=nombre` para probar planos propios);
- las películas de donde sale cada cosa, para el tono y la puesta en escena de Ramiro: `../../panorama-para-mordisquear/` (el bar, Tequila), `../../dr-no-consta/` (el tejado, el Gran Escáner, las copias), `../../sin-tiempo-para-marchitarse/` (la planta cien, la megafonía, el becario), `../../operacion-toner/` (la Copia), `../../alta-voz/GUION.md` (los bocadillos con carácter).

## Qué tiene de especial
- **Dos mundos en un plano.** Los decorados y los vecinos son los de Almagre, tal cual; SKI, Brusca y Pliego son los de su serie, tal cual. No se redibuja a nadie al estilo del otro: el chiste es que no pegan. SKI mide 161 cm y Ramiro 49: **`SKI_K_CR = 1`, sin escalar a nadie**. En cada plano con los dos tiene que verse esa diferencia (planos a la altura del pato con SKI cortado por la cintura; planos a la altura de SKI con el pato abajo del todo).
- **Aquí el monstruo es SKI.** Los vecinos lo saludan como a uno más; el raro es él.
- **Ramiro gana todas las peleas y no hace el ridículo nunca.** Es el de sus películas: seco, elegante, mínimo. Habla lo justo y a veces solo dice «Cuac» (y Grímr lo traduce en un bocadillo debajo).
- **Los decorados grises** (bar, planta cien, oficina, tejado, Rejilla) pintan en gris lo que va dentro; **SKI y los suyos van siempre en color** (se repintan en `o.color`): en Rejilla son lo único con color del plano. Las copias de SKI son grises de verdad.
- **Formato de SKI:** cabecera (ya está: «ESPECIAL · EL HOMBRE DE LA ESPADA BARATA», «* Este capítulo no consta.»), bocadillos y tarjeta final de piedra, con un sello de tinta torcido: **ÉTER: NO CONSTA · No se anota.**
- **El puesto de flores es de Carmen** (la cebolla morada), como en sus películas; y el SKI gris ficha en la oficina de la **planta treinta** (`oficinaCR`).
- La condición de carga de lo que vaya en `../src/` es `typeof SKRET !== 'undefined'`. Aquí casi todo va en `cruce/src/` y no hace falta.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **KC1** | `src/22_grises.js` | `gri` | Los SKI grises: nacer del folio, la pata coja, la turba, deshacerse en la lluvia, quedarse en blanco y doblarse; el becario |
| 1 | **KC2** | `src/24_utileria.js` | `uti` | Utilería, insertos y lo que les falta a los decorados: el anuncio de la tele, el vale, el Gran Escáner con tapa, cristal y bandeja, los folios negros, la mesa del becario, la tarjeta final |
| 1 | **KC3** | `src/21_ski_cruce.js` | `skc` | SKI, Brusca y Pliego en Almagre: lo nuevo de los tres, **sin tocar `../src/`** |
| 1 | **CC** | `src/65_musica.js` | `son` / `mc` | La música y el sonido |
| 2 | **DC1** | `src/50_estanque.js` | `est` | `sceneEstanqueSK` (SKEST) |
| 2 | **DC2** | `src/52_noventa.js` | `nov` | `sceneNoventaSK` (SKNOV) |
| 2 | **DC3** | `src/54_tres.js` | `tre` | `sceneTresSK` (SKTRE) |
| 2 | **DC4** | `src/56_original.js` | `ori` | `sceneOriginalSK` (SKORI) y `sceneRetirarSK` (SKRET) |
| 2 | **DC5** | `src/58_diez.js` | `die` | `sceneDiezSK` (SKDIE) y `sceneFinSK` (SKFIN) |

Todos los nombres nuevos acaban en `CR` o en `SK`. Busca cada nombre con grep antes de declararlo en `ski/src`, `ski/cruce/src`, `laboratorio/src`, `escenarios/src`, `personajes/src`, `marcas/src` **y en los archivos prestados** (la lista está en `build.py`: `python3 build.py --tapados` enseña lo que la caja ALMAGRE tapa). `build.py`, `adaptadores/`, `src/20_prestamos.js`, `dialogos.py`, `src/05_base.js` y `src/99_pelicula.js` son míos: pide en tu informe lo que necesites (una exportación más de la caja, una marca, segundos).

## Qué hace falta

### KC1 · `src/22_grises.js`
Los SKI grises son **copias de papel de SKI a las que les faltan las piezas de éter**: donde SKI lleva éter (pecho, antebrazo izquierdo, los dos hombros, la mano y el índice derechos, el pie izquierdo) la copia tiene **un agujero**: se ve el fondo a través. Gris de fotocopia, con rayas de tóner, un poco de grano, el canto blanco del folio. Parte del cuadro real de SKI (`skiSK` / `SKI.frame` con las mismas animaciones: mira cómo lo hace el provisional `skiGrisCR` de `20_prestamos.js`, que pasa el cuadro de SKI «por la fotocopiadora», y cómo hacen sus copias `../../dr-no-consta/src/10_copias.js`), horneado y en caché: tiene que haber **cuarenta en un plano** sin que cueste.
- `grisCR(put_, t, x, z, o)`: uno. Animaciones: `nace` (un folio sale de la bandeja, se levanta, se despliega y es un SKI gris: `o.u`), `cojea` (a la pata coja: le falta un pie; saltitos con las manos por delante, buscando), `cae` (da un salto y se cae: el primero), `gira` (la cabeza: los doce a la vez), `agarra` (le agarra el brazo a SKI: da el anclaje), `empujado` y `vuela` (sale despedido por un ala o una patada), `chof` (**se deshace en la lluvia**: se ablanda, se corre la tinta, se dobla y queda una pasta de papel en el suelo; `o.u`), `blanco` (**se queda en blanco**: se le va el tóner de arriba abajo, `o.u`) y `dobla` (se dobla por la mitad, y otra vez, y es un folio en el suelo), `quieto`.
- `grisTurbaCR(put_, t, o)`: la turba (12 → 40), con semilla: cada uno con su fase y su pequeño defecto de copia (más claro, más oscuro, torcido, una raya), viniendo hacia un punto; con huecos para los que Ramiro y SKI van sacando. Barato.
- **El becario:** el único que queda. Con **corbata** y tarjeta de fichar. `ficha` (mete la tarjeta en el reloj: clac), `cafe` (va a la máquina de café a la pata coja, con el vaso), `sentado` (en su mesa, tecleando con la mano que tiene), `mira` (a cámara, un segundo).
- **Hoja:** `pruebas/grises.js` (copia `pruebas/prestamos.js`) → `pruebas/out/hoja_grises.png`: uno al lado de SKI (los agujeros en su sitio), todas las animaciones, la turba de 12 y de 40 en el tejado con lo que cuesta, el becario en la oficina.

### KC2 · `src/24_utileria.js`
En el mundo y, donde se lee, en inserto (textos legibles a 720p, sin faltas, con tildes). Mira antes qué existe ya en `20_prestamos.js` (`vasoCR`, `torrijaCR`, `sombreroCR`, `foliosCR`…) y en las películas de Ramiro para copiar su trazo.
- **El anuncio de Sinergia en la tele** del escaparate (Kronotek, `plazaCR`, ancla `A.tele`, cámaras 'tele' y 'teleCerca'): lo que sale en la pantalla (el logotipo de Sinergia, gris sobre gris, una espada tachada o un pato en silueta con una flecha «retirar», «PLANTA CIEN», «LLUEVE»), con líneas de tubo y el ding-dong; un inserto a pantalla completa y la versión dentro del televisor.
- **El vale de comedor:** anverso («VALE POR UN MENÚ», Sinergia) y reverso («Vale por un menú. Canjeable en la planta cien. **Presentar original.**»); en la mano de SKI, en la lengua de Pliego, sobre el cristal del escáner; con el **sello** de la Copia; mordido por Brusca.
- **El Gran Escáner** (`tejadoCR` trae el aparato de «Dr. No Consta», sin tapa suelta ni cristal): la **tapa** del tamaño de una puerta (abierta, crujiendo, soltándose de la bisagra y cayendo: `o.u`), el **cristal** con la barra de luz que pasa (por el vale, por SKI: `o.barra`), la **bandeja** de salida escupiendo folios (`o.ritmo`), la **consola** con su luz roja y el texto de tóner; y **el inserto de la mano de éter sobre el cristal** (la mano negra con su reflejo morado, vista desde dentro del escáner, y la barra de luz que la recorre y no saca nada: es el plano del especial).
- **Los folios negros:** saliendo, amontonándose, volando por el tejado (baratos).
- **La cartulina de Dirección** (la Copia existe: `copiaCR`; aquí solo lo que le falte: el boli pegado con celo, la firma).
- **La mesa de becario con reloj de fichar** y la máquina de café (mira qué trae `oficinaCR`: quizá solo falte el reloj), el cartel **«EMPLEADO DEL MES»** con el SKI gris en la foto.
- **El nenúfar**, el **clavel mordido**, el **charco** del taburete, la torrija en la mano de SKI (con y sin mordisco).
- **La tarjeta final:** la piedra tallada de la serie (porta la de `../cap4/src/58_queda.js`, `sceneFinSK`, a una función `utiTarjetaCR(t, o)` con tus nombres) con el texto **ÉTER: NO CONSTA** / **No se anota.** y, encima, torcido, un sello de tinta **COMPULSADO** que cae (`o.sello` t0).
- **Hoja:** `pruebas/utileria.js` → `pruebas/out/hoja_utileria.png`.

### KC3 · `src/21_ski_cruce.js`
**No toques `../src/ski.js`, `10_reparto.js` ni `11_reparto2.js`:** otro agente los está editando para el capítulo 6. Las animaciones de SKI son tablas (`SKI.ANIM.tres4[anim] = [cuadros]`, `SKI.UNA`, `SKI.FASE`, `SKI.SITIO`, `SKI.DESPLAZA`…): **se pueden ampliar desde fuera**, desde tu archivo, con el mismo vocabulario de poses. Lee cómo lo hizo el capítulo 5 (`/tmp/claude-0/s/817139543542/scratchpad/informes/cap5-K2.md` y las `ski5…` de `ski.js`) y las de Brusca y Pliego (`monstruoSK`, `seresSK`). Lo que no se pueda expresar con lo que hay, píntalo por encima con un envoltorio (`skiCR(put_, t, x, z, o)`, que llama a `skiSK` y añade lo suyo en los anclajes de `R`). Si de verdad hace falta un cambio dentro de `../src/`, no lo hagas: descríbelo en tu informe.
- **`mojado` (0…1) y `nenufar`** (ya los pasa `skiEstadoSK`): gotas que caen de la capucha y de la espada, el brillo de la tela mojada, un charquito a los pies cuando está quieto; el nenúfar en la cabeza (el dibujo es de KC2 si existe; guarda y respaldo), que se le cae en `SKEST.nenufar`.
- **SKI:** `flota` (sale a la superficie, solo cabeza y hombros, con el nenúfar; gira sobre sí mismo con la espada fuera del agua), `saleAgua` (sale por su pie), `torrija` (la mira, mira alrededor, se la come; le gusta), `salto` (da un salto del susto: la cartulina), `patadaPuerta` (abre de una patada), `cogeVaso` (lo coge al vuelo por reflejo y se queda mirándolo) y `sueloVaso` (en el suelo, con el vaso en alto, sin derramar una gota), `tajoDos` (descarga a Ganga con las dos manos: la hoja, que es curva, **rodea** al pato sin tocarlo: da la curva en `R`), `vuela` (sale despedido) y `fuente` (sentado dentro de la fuente, chorreando), `banco` (sentado en un banco que le queda pequeño, las rodillas arriba, chorreando; habla con las manos), `miraMano` (existe), `escudo` (empuja con el escudo... SKI no lleva escudo: usa el antebrazo izquierdo, que es de éter), `tropieza` (y se lleva a tres por delante), `manoCristal` (planta la mano negra entera sobre el cristal), `placaje` (se tira y se lleva al pato por delante; los dos en el suelo), `tumbado`, `cae` (la caída entre mundos existe en la serie: reutiliza).
- **Brusca:** `nada` (cabeza fuera del agua, con tres patitos detrás), `comeClavel`, `comeVale` (existe `comeEtiqueta`: adapta), con los patitos siguiéndola en tierra (`patitosCR`).
- **Pliego:** `flota` (como una barca), `escupeAgua` («Me ha entrado agua en el debe»), `derretido` («Por triplicado...»: la tapa se le cae de gusto), `cuadruplicado` (la lengua larga, con cuatro copias colgando), `leeVale` (le da la vuelta al vale y lee), `leeTapa` (abre la tapa y lee el contrato).
- **El «Cuac» traducido:** `cuacCR(t, d, o)` o lo que haga falta para que, cuando Ramiro dice «...Cuac.» y Grímr traduce, la traducción salga como **subtítulo pegado debajo del bocadillo del pato** (más pequeño, en el estilo de Grímr), no como un bocadillo más. Mira cómo pinta `99_pelicula.js` `DLG` y `DLG2` y `escenarios/src/17_bocadillos.js`; dime en el informe qué línea tengo que añadir a `99_pelicula.js`.
- **Hoja:** `pruebas/ski_cruce.js` → `pruebas/out/hoja_ski_cruce.png`, con Ramiro al lado en las que comparten (`ramiroCR`), y la comprobación de que los capítulos 4 y 5 construyen igual (no deberías haberlos tocado).

### CC · `src/65_musica.js`
Mismo sistema que la serie (`../cap5/src/65_musica.js`, `../cap4/src/65_musica.js`): `filmEventsSK`, `filmAudioInitSK`, `filmBedsSK`, `SON_SK`, con la cabecera de SKI (`sonCabeceraSK`). No toques `../src/30_musica.js`. Las músicas de Ramiro no están en el montaje (solo se prestaron decorados y personajes): **escucha cómo suenan en sus películas** (`../../panorama-para-mordisquear/src/*musica*`, `../../dr-no-consta/src/`, `../../alta-voz/src/`: el tema de Ramiro, el del Bar Tequila, el ding-dong y la megafonía) y **reescríbelas aquí con tus nombres** con los instrumentos del motor.
- **Almagre:** el tema de Ramiro (contrabajo, escobillas, metales con sordina): género de espías. **SKI en Almagre:** su tema tocado por la banda de Ramiro, a destiempo.
- **Rejilla:** la lluvia (todo el tiempo que estén allí; más fuerte fuera de la marquesina), el ding-dong, la cinta lenta de la megafonía. El **atasco**: ding, ding, ding (`SKNOV.ding1…3`, `SKRET.ding1…3`).
- **Tres maneras** (`SKTRE.musica`): una pieza en tres partes, y cada una acaba en el mismo golpe de platillo (`platillo1`, `platillo2`, `platillo3`); el tercero llega sin golpe previo («¡En esta no me ha pegado!»).
- **El tejado:** los dos temas a la vez, por fin a compás, sobre el chuc-chuc del escáner, que acelera. `SKORI.silencio`: solo la lluvia («El éter no se copia»). La mano en el cristal: la máquina se ahoga (tóner bajo, muy bajo, ninguno) y se para.
- **El bar:** piano y saxo. **La caída:** el túnel de la serie.
- **Los sonidos:** chof (tres, de tamaños distintos: SKI, la cabra y el cofre), los patitos (¿pío?), desenvainar, el cuac de Ramiro (seco, uno; mira su voz en sus películas), la torrija, el clavel, la tele, el siete, el ascensor, la lengua de Pliego, el boli y el sello, la patada a la puerta, el vaso que desliza y se para en una mano, el ala (toc), el cuerpo al suelo, el tajo que no da, la patada voladora y la fuente, el banco mojado, el escáner (barra, chuc-chuc, bandeja), el papel que se levanta, los saltitos a la pata coja (muchos), papel mojado (chof blando), folios al vuelo, la tapa que cruje y cae (enorme), el placaje, el reloj de fichar, la máquina de café, y el sello COMPULSADO de la tarjeta.
- **−14 LUFS ±1** por escena, pico por debajo de 0,85, y la voz ≥ 9 dB sobre el resto (mediana) con `VOZ=1 node pruebas/audio.js`.
- Los instantes finos los publicarán los DC en la segunda tanda (`estTiemposSK()`, `novTiemposSK()`, `treTiemposSK()`, `oriTiemposSK()`, `dieTiemposSK()`). Léelos con guarda.

### DC1…DC5 (segunda tanda)
Ruedan como en la serie (`../cap4/src/5*.js`), con las piezas de la primera tanda ya hechas, y **con la puesta en escena de las películas de Ramiro en sus decorados** (mira cómo se rodó cada sitio en su película). Cada uno publica sus tiempos.
- **DC1 · SKEST:** el estanque al amanecer, el pato dormido y los tres patitos; chof, chof, chof; el nenúfar; «Peligro. Máximo.»; el pato mirando por debajo del ala del sombrero; «Lagos.»; el cuac traducido; la Plaza Mayor (el cazo que barre, la tetera con prisa, Carmen en su puesto), todos saludan; la torrija de Doña Paz; Brusca y el clavel. El primer cuadro casa con el iris de la cabecera.
- **DC2 · SKNOV:** la tele del escaparate; el siete (`sieteCR`), Rejilla con lluvia (`torreCR`, `rejillaCR`), la planta cien (`cienCR`): la megafonía en su LED, el salto de SKI con la cartulina, la Copia devolviendo cada frase, Pliego derretido, el cuadruplicado y el atasco, el vale, las firmas.
- **DC3 · SKTRE:** tres palizas, tres platillos. El bar (Tequila narra; el vaso; el ala: toc), la plaza (el tajo que rodea, «Está torcida», la patada voladora, la fuente), el banco (la conversación, el vale, «Tú.»).
- **DC4 · SKORI y SKRET:** el tejado. El escáner que copia a SKI, los grises con agujeros, la turba, espalda con espalda (Ramiro elegante, SKI a su manera), la mano negra en el cristal, el tóner; la tapa, el placaje, «Retirado.», Pliego leyendo, el atasco, la Copia que devuelve «Cumplido» y sella, el suelo que brilla, «Mercenario.» «Pato.», la caída.
- **DC5 · SKDIE y SKFIN:** el bar a las diez, el charco en el taburete, «...Curva.» y casi sonríe; la oficina: el becario gris ficha y va a por café, «Empleado del mes»; la caída entre dos mundos; la tarjeta con el sello y los créditos («Especial · El hombre de la espada barata»; en los agradecimientos, a Ramiro Lagos y a los vecinos de Almagre).

## Los tiempos (de `dialogos.py`)
| Escena | Función | De | A |
|---|---|---|---|
| SKINT · Cabecera | `sceneIntroSK` (hecha) | 0,0 | 16,8 |
| SKEST · Peligro máximo | `sceneEstanqueSK` | 16,8 | 98,9 |
| SKNOV · A noventa días | `sceneNoventaSK` | 98,9 | 208,2 |
| SKTRE · Tres maneras | `sceneTresSK` | 208,2 | 323,4 |
| SKORI · Presentar original | `sceneOriginalSK` | 323,4 | 422,5 |
| SKRET · Retirar un ánade | `sceneRetirarSK` | 422,5 | 488,2 |
| SKDIE · Las diez | `sceneDiezSK` | 488,2 | 539,2 |
| SKFIN · No se anota | `sceneFinSK` | 539,2 | 554,9 |
