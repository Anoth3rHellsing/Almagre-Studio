# Las desventuras de SKI · Capítulo 7 «La Compañía Gris» · contrato de producción

Las mismas reglas y la misma forma de trabajar que en el capítulo 5. **Léete primero `../cap5/PRODUCCION.md`**, las secciones «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa», «Cómo está montado» e «Informe»: valen aquí palabra por palabra, cambiando `cap5` por `cap7` y la condición de carga por **`typeof SKRUE !== 'undefined'`** (el detector de este capítulo). Después:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`: los tiempos y las marcas (`python3 dialogos.py` imprime la línea de tiempo). Dura **12:12**. La lista completa de marcas, explicadas, está en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap78-esqueletos.md`;
- `src/05_base.js`: `skiEstadoSK(t)`, `gangaSK(t)` (quién tiene la espada), `templadaSK(t)`, `bolsasSK(t)`, **`albaSK(t)`** (0…1: el color de la boca del cráter) y **`lavaSK(t)`** (por qué marca va la lava en el tubo), `filaClacsSK()`;
- `../BIBLIA.md` y **el capítulo 1**, de donde vienen Brann, Pim, el ogro y los trasgos: `../cap1/GUION.md`, `../cap1/src/50_guerra.js` (cómo se rodaron) y `../src/10_reparto.js` (cómo están dibujados);
- el final de `../../LECCIONES.md` (las secciones de SKI).

## Qué tiene de especial este capítulo
- **Es el más serio de la temporada.** Menos chistes por minuto, y casi todos de contabilidad. Brann no es cruel: es contable. La comedia va seca; la emoción, sin subrayar.
- **Un volcán por dentro.** La Fragua Honda: piedra negra, luz roja y naranja que sube de abajo, cientos de ascuas, humo, chispas que suben. Todo lo ilumina el fuego desde abajo (sombras hacia arriba, bordes al rojo). La **compuerta de bronce**, del tamaño de una muralla, suda y gotea; detrás hay un lago de lava.
- **El reloj es el alba**, y se ve en dos sitios: **la boca del cráter**, arriba del todo, que hace de cielo (`albaSK(t)`: negra con dos estrellas → azul → rosa; en `SKRUE.alba` entra **un rayo rosa** hasta el fondo), y **el tubo de vidrio** junto a la rueda, por donde sube la lava marca a marca (`lavaSK(t)`: 1…5). Todos los decorados admiten `o.alba` 0…1.
- **Los martillos son la percusión**: todo el capítulo va a su compás. Los Tiznes no paran de trabajar nunca (en bucle, función de `t`, baratos: son cientos).
- **Dos silencios:** Brann colgando (`SKRUE.silencio` → `SKRUE.nose`: solo la lava) y **la caída** (`SKCAI`: es el único salto de la serie sin música).
- **La escala:** los Tiznes son pequeños (los yunques le llegan a SKI por la rodilla; Chispa, por el tobillo). Brann y el ogro son enormes. La compuerta, una muralla.
- **SKI lleva la máscara, a Ganga y casi todo el brazo derecho de éter** (parches hasta `antebrazoD`). En `SKRUE.crac` pierde **la pierna derecha entera** (`piernaD`, con `piernaU`; `humea` mientras está caliente). Ganga cambia: hasta `SKGUA.agua` suena a lata; desde ahí está **templada** (no se dobla, tiene una nota limpia: un brillo azulado en el filo) (`templadaSK`). Lleva las **bolsas** de paga (`bolsasSK`: 0, 1, 2).
- **La mano que no nota:** `SKTAR.agarra` → `escurre`. Pim le agarra la mano derecha, la de éter, y a SKI se le escapa porque no la siente. Es un plano corto de dos manos: cuídalo.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **K5** | `src/12_compania.js` | `cia` | La Compañía Gris: lo nuevo de Brann, Pim, el ogro y los trasgos; su utilería y sus papeles |
| 1 | **K6** | `src/14_tiznes.js` | `tiz` | Los Tiznes: Maese Rescoldo, Chispa y el coro; sus bocadillos y voces; su utilería |
| 1 | **K7** | `src/10_ski7.js` | `sk7` | Lo nuevo de SKI, Brusca, Pliego y la Recolectora, **sin tocar `../src/`** |
| 1 | **E5** | `src/22_fragua.js` | `fra` | La cornisa, la Fragua Honda desde arriba y la fragua a ras de suelo |
| 1 | **E6** | `src/24_pasarela.js` | `psr` | La pasarela, la rueda, el tubo, la compuerta y el lago de lava; la caída |
| 1 | **C7** | `src/65_musica.js` | `son` / `m7` | La música y el sonido |
| 2 | **D9** | `src/50_pagas.js` | `pag` | `scenePagasSK` (SKTPD) y `sceneEncargoSK` (SKENC) |
| 2 | **D10** | `src/53_guardia.js` | `gua` | `sceneGuardiaSK` (SKGUA) |
| 2 | **D11** | `src/56_rueda.js` | `rue` | `sceneRuedaSK` (SKRUE) |
| 2 | **D12** | `src/58_cuentas.js` | `cue` | `sceneContabilidadSK` (SKCUE) y `sceneTarroSK` (SKTAR) |
| 2 | **D13** | `src/59_caida.js` | `cai` | `sceneCaidaSK` (SKCAI) y `sceneFinSK` (SKFIN) |
| 3 | integración | `src/97_integracion.js` | `ig7` | Lo que se arregla al juntar las piezas (las luces de los sprites en una sola copia) |
| 4 | segunda vuelta | `src/54_pelea.js` | `pl7` | Las animaciones propias de la pelea (el salto, la carga con el mazo, el palo cortado, el ogro que carga y se atonta) y el parón de impacto `pl7TiempoSK` |
| 4 | segunda vuelta | `src/55_detalle.js` | `dt7` | Los insertos en píxel (160 × 90) del rescate: `dt7SK(nombre, t, st)`, tabla `DT7_FN_SK` |
| 4 | segunda vuelta | `src/57_detalle2.js` | `dt7` | Los primeros planos: SKI, Pim, Brann (con y sin casco), Rescoldo; el brazo, la uña en Ganga, la bolsa, la hoja que no se dobla |

En las escenas, un plano cuyo nombre empieza por `d` y mayúscula (`dSki1`, `dUna`) es un inserto; lo que se ve en él lo decide `pagDetSK`, `guaRueDetSK`, `guaFraDetSK`, `rueDetalleSK` o la propia escena.

**Todo lo de este capítulo va en `cap7/src/`.** Nadie edita `../src/` (lo están tocando otros capítulos): si necesitas un cambio allí, descríbelo exacto en tu informe y deja un respaldo. Busca cada nombre con grep antes de declararlo en `ski/src`, `ski/cap7/src`, `laboratorio/src`, `escenarios/src`, `personajes/src` y `marcas/src`.

## Qué hace falta

### K5 · `src/12_compania.js`
Brann, Pim, el ogro y los trasgos existen (`monstruoSK(put_, t, id, x, z, o)` en `../src/10_reparto.js`, con `REP_ANIM_SK[id]`, `repBrannSK`, `repOgroSK`, `repTrasgoSK`): **no edites ese archivo**. Mira cómo están hechos sus cuadros y amplía desde el tuyo (si las tablas de animación son accesibles desde fuera, añade las tuyas; si no, construye tus cuadros con sus mismas funciones de dibujo y paletas y píntalos con tu propia función `ciaSK(put_, t, id, x, z, o)`, que para lo que ya existe llama a `monstruoSK`). Ojo: si esas animaciones se cargan solo en el capítulo 1 (`SKNAD`), aquí tienen que cargarse también: hazlo desde tu archivo. Tienen que ser **los mismos del capítulo 1**, reconocibles al primer cuadro.
- **Brann Hollvard:** `espaldas` (la silueta con cuernos contra el fuego; es el plano con el que acabó el capítulo 6: mira `tabPasadaSK` en `../src/29_tabique.js` si existe), `gira` (se gira sin prisa), **el cuaderno** bajo el brazo y en la mano: `abre`, `paginas` (pasa páginas con el dedo), `linea` (la encuentra, la señala), `lee`, `cierra` (despacio), `copias` (mira una, otra, la de los impuestos), `firma` (en tres copias); `saca` la bolsa y `da` (la pone en la mano de SKI: anclaje); `habla` («buenas noticias» / «malas noticias»: abre un brazo u otro); `cuentas` (calcula mirando al techo) y `dedo` (levanta un dedo: «Artillería.»); `cae` (el suelo cede), **`cuelga`** (colgando del borde con una mano, el cuaderno en la otra, las patas en el aire sobre la lava; mira hacia arriba: anclaje de la mano del borde y de la muñeca que agarra SKI), `sube` (izado), `tumbado` y `sentado` resoplando, `miraPierna`, `levanta`, **`sinCasco`** (se quita el casco, que con los cuernos es difícil: es un gag de tres tiempos, y debajo se le ve la cara entera por primera vez), `disculpa` (de pie, con el casco en la mano), `apunta` (escribe en el cuaderno).
- **Pim:** `abraza` (a la pierna de SKI: anclaje), `sentado` (al pie de la rueda), `miraBrazo`, `toca` (la mano de SKI con un dedo), `rie`, `sonrie` (con todos los dientes), `quieto` (cuando los demás atacan), `platos` (los ojos como platos: por una vez se le ven bajo el casco), `tapa` (sujeta la tapa de un tarro, abierta), `agarra` (la mano de SKI con las dos: anclaje) y `seEscurre`, `miraAgujero` (con la tapa en la mano).
- **El ogro de la olla:** `levanta` (a SKI del suelo, de alegría: anclaje), `olla` (**la olla calada hasta la barbilla**: desde `SKRUE.olla` va a ciegas el resto de la pelea), `ciegas` (manotea), `aprieta` (agarra a SKI; Ganga cruzada entre los dos: anclaje) y `zumban` (suelta: le zumban las manos), `dosTarros` (no cabe: medio en cada uno).
- **Los trasgos** (los tres del capítulo 1 y **relleno** con semilla hasta completar la Compañía: baratos): `ojos` (solo ojos en lo oscuro; luego muchos), `celebra` (se le echan encima), `remanga`, `persigue` (en fila alrededor de la rueda) y `amontona` (frenan en seco: un montón), `fila` (en fila ante Pliego, con su número en la mano), `domino` (caen uno detrás de otro: `filaClacsSK()` da los seis instantes), `mazazo` (uno con un mazo), `canon` (dos destapan el cañón y lo apuntan; mecha), `tarro` (se meten de cuatro en cuatro), `aparta` (uno se aparta del martillo de Chispa).
- **Utilería** (en el mundo y, donde se lee, en inserto):
  - **el cuaderno de Brann:** el inserto de la página («**SKI · Tres pagas y una disculpa**», con columnas de debe y haber, letra de contable), las tres copias del contrato (la tercera, «IMPUESTOS»), la página de más atrás («**Una disculpa. Pendiente desde Hvítmark.**»), **el recibo de la disculpa** con la firma de SKI, y la última anotación: «**SKI. Plaza de vuelta: sin usar. Se le guarda.**»;
  - **las bolsas de paga** (una, dos; con el escudo de Hvítmark; suenan a moneda de verdad);
  - **los tarros de transporte:** enormes, de cristal, con tapa de rosca y agujeros para respirar; en fila, vacíos; con la etiqueta de letra de la Recolectora «**Compañía Gris · 40 uds. · Agítese antes de usar**» (inserto) y la de «**Hvítmark**»; con trasgos dentro (cuatro por tarro, apretados contra el cristal); **la caravana**: tarros con ruedas enganchados en fila detrás de la Recolectora, y cargados de escoria;
  - **el cañón de campaña** (pequeño, con ruedas, tapado con una lona; el fogonazo y el humo);
  - el **cuerno** de la Compañía, el **mazo**, los **números** que reparte Pliego.
- **Hojas:** `pruebas/compania.js` (copia `../cap5/pruebas/huecos.js` o `ski5.js`) → `pruebas/out/hoja_compania.png` (todos, con SKI al lado para la escala; todas las animaciones) y `hoja_utileria7.png`.

### K6 · `src/14_tiznes.js`
Al nivel del reparto de los capítulos 1 a 5 (`../src/14_reparto4.js`, `16_huecos.js`), en el mundo 2.5D, con `put_` y anclajes documentados.
- **Los Tiznes.** Cíclopes pequeños, de hollín: cuerpo negro mate con el borde tiznado, mandil de cuero, brazos fuertes y cortos, **un solo ojo que es un ascua**: se aviva (más grande, más amarillo, con resplandor) cuando soplan o se emocionan y casi se apaga cuando están tristes. Miden lo que la rodilla de SKI… hasta su cintura (Rescoldo). Iluminados desde abajo por su fuego.
- **Maese Rescoldo.** El más viejo: encorvado, barba de ceniza, **el ojo apagado** (gris, con un rescoldo mínimo al fondo): es ciego y conoce el metal por el sonido. Se guía tocando. Animaciones: `trabaja` (martillo sobre yunque, a compás: da el instante del golpe), `para` (el martillo se detiene en el aire), `ladea` (la cabeza: escucha), `alarga` (la mano), `una` (le da un golpecito a Ganga con la uña: clonc; luego: la nota), `fuego` (mete la espada en el fuego), `forja` (trabaja la hoja: martillo, chispas), `agua` (la saca del agua: vapor), `devuelve`, `tantea` (anda tocando), **`hombro`** (le pone la mano en el hombro a SKI y la deja ahí: anclaje) y **`leeBrazo`** (le recorre el brazo con los dedos, como si leyera: anclajes a lo largo del brazo de SKI), `habla`, `subeBrazo` (del brazo de Chispa), `mano` (levanta una mano hacia donde cree que está SKI: un poco desviada).
- **Chispa.** Su aprendiz: muy pequeña, el ojo enorme y vivísimo, un mandil que le arrastra y **un martillo del tamaño de una cuchara**. `fuelle` (le da al fuelle con todo el cuerpo), `pelear` («¡Yo voy a pelear!»: salta), `martillito` (lo enseña, orgullosa), `guia` (lleva a Rescoldo del brazo), `ensena` (le enseña el martillo a un trasgo), `mira`.
- **El coro:** cientos de Tiznes trabajando en sus yunques (sprites horneados; martillo arriba / abajo a compás, desfasados por filas como una ola; el ojo que se aviva al golpear; una chispa en cada golpe). `tizCoroSK(put_, t, o)` para sembrarlos en los sitios que dé E5; que ninguno levante el ojo cuando pasa SKI. Y `cargan` (a paladas, la escoria en la caravana, encantados).
- **Bocadillos y voces** (regístralos desde tu archivo; mira cómo lo hacen `pliego` y `recolectora` en `../src/` y `escenarios/src/17_bocadillos.js`; no edites `17_bocadillos.js`): `rescoldo` y `chispa`, **chapa negra batida a martillo, con el borde al rojo**; bleep: **un golpe de martillo pequeño por sílaba** (Chispa, agudo y rápido; Rescoldo, más grave y con eco de fragua). Los ánimos `fragua` (13 cps) y `tizne` (24 cps) están provisionales en `src/05_base.js`: pásalos a tu archivo y dime que ya puedo quitarlos.
- **Utilería:** el **mandil** que se come Brusca; **Ganga en la fragua**: en la mano del viejo, en el fuego (al rojo), bajo el martillo, en el agua, templada (sigue curva, con un filo azulado); la **pasta negra de escoria** a paladas (es éter: negro con reflejo morado) y la pala; el martillo y las tenazas de Rescoldo.
- **Hojas:** `pruebas/tiznes.js` → `pruebas/out/hoja_tiznes.png` (con SKI al lado para la escala; el coro de 200 con lo que cuesta; los dos bocadillos).

### K7 · `src/10_ski7.js`
**No toques `../src/`.** Las animaciones de SKI son tablas (`SKI.ANIM.tres4[anim]`, `SKI.UNA`, `SKI.FASE`, `SKI.SITIO`…) que se amplían desde fuera con el mismo vocabulario de poses; lo que no se pueda, por encima, en un envoltorio `ski7SK(put_, t, x, z, o)` que llama a `skiSK` y pinta lo suyo en los anclajes de `R`. Lee los informes de quienes lo hicieron antes: `/tmp/claude-0/s/817139543542/scratchpad/informes/cap5-K2.md` y, cuando exista, `cap6-K4.md` (trae los parches `piernaD` / `piernaU`, que ya estarán en `ski.js`, y cómo ampliar las tablas).
- **Lo que `skiEstadoSK` entrega y `skiSK` no pinta:** `humea` 0…1 (la pierna nueva humea: volutas desde la pierna derecha), `templada` (Ganga con el filo azulado y un destello al moverla; sin ella, como siempre) y `bolsas` 0, 1, 2 (colgadas del cinto o al hombro).
- **SKI:** `desenvaina` (se nota que lo ha ensayado), `discurso` (espada en alto, señalando), `bolsaMano` (la espada en alto y la bolsa en la otra mano; `pesa`: la sopesa), `levantado` (en brazos del ogro, pataleando), `sentadoRueda` (al pie de la rueda, con Pim al lado), `miraMano`, `bajaYunques` (anda con cuidado entre yunques que le llegan por la rodilla), `daEspada`, `sentadoYunque`, `tiembla` (la mano derecha, sola), `hombro` (quieto, con la mano del viejo en el hombro) y `brazoLeido` (ofrece el brazo), `sube` (cuesta arriba, sin hablar), `planta` (de pie ante la rueda, brazos abiertos: «No.»), los cinco trucos: `corre` y `frenaSeco`; `calaOlla` (con la curva de Ganga engancha el borde de la olla y tira hacia abajo); `senalaPliego` («¿Traéis la orden por escrito?»); `empujaFila` (un dedo en el pecho del primero); `tentetieso` (recibe el mazazo, se va al suelo rígido **y vuelve**, como el del capítulo 6); `gangaCruzada` (aguanta el abrazo del ogro con la espada cruzada: no se dobla), `blanco` (se queda blanco ante el cañón), `borde` (se acerca al borde y mira abajo), `alzaGanga` (la levanta y la mira), `suelta` (la deja caer), **`agarra`** (se tira al suelo y agarra a Brann con las dos manos), `resbalaBorde`, **`apoyaPierna`** (la pierna derecha contra el marco al rojo: tssss), el **crac**, **`palanca`** (planta la pierna negra entera contra el marco y tira), `caeEspalda`, `tumbado`, `firmaRecibo`, `rie`, `bolsasHombro`, **`pieTarro`** (un pie dentro del tarro, el otro en la piedra), `manoEscurre` (alarga la derecha; se le escurre) y `cae` (existe en la serie: aquí **sin aspavientos**, de espaldas, mirando arriba), `aterriza`.
- **Brusca:** `comeMandil`, `enTarro` (dentro del tarro, comiéndose la etiqueta), `saltaTarro` (con media etiqueta en la boca).
- **Pliego:** `huele` y `desmayo` (los hace K4 para el capítulo 6: úsalos si existen; si no, hazlos tú con otro nombre), `numero` (reparte números con la lengua), `leeContrato`, `salta` («¡Mi autónomo!»).
- **La Recolectora** (`../src/15_recolectora.js` es de la serie: no lo edites): llega con la caravana (los tarros son de K5: da el enganche), `asoma` (mira abajo, a la fragua), `gira` (muy despacio, hacia Brann), el tarro con `kg: '7,1 kg'`, `kg2: '9,4 kg'`. Amplía su carga a este capítulo desde tu archivo si está condicionada.
- **Hojas:** `pruebas/out/hoja_ski7.png` y `hoja_reparto7.png`, con Brann, Pim y el ogro al lado en las que comparten.

### E5 · `src/22_fragua.js`
Mundos 2.5D del motor, al nivel de `../src/26_almacen.js`, con coordenadas, sitios, encuadres (`FRA_ENC_SK`) y rendimiento documentados. Todos con `o.alba` 0…1 y las chispas, el humo y el resplandor en bucle.
- **`fraCornisaSK`: la cornisa de llegada.** Piedra negra, luz roja que sube de abajo, martillos lejos. Es el plano con el que acabó el capítulo 6 (`tabPasadaSK`, `../src/29_tabique.js`, si existe: que case): la silueta con cuernos contra el fuego. Sitio para la Compañía saliendo de lo oscuro (ojos), para la fila de **tarros** (de K5) al fondo, para SKI, Brusca y Pliego. Y **el borde**, desde donde se ve abajo la Fragua.
- **`fraHondaSK`: la Fragua Honda desde arriba.** El interior del cráter: una ciudad de yunques en el fondo (cientos de ascuas, a compás), terrazas, chimeneas, puentes; **encima de la ciudad, la compuerta de bronce**, del tamaño de una muralla, que suda; junto a ella, **la pasarela con la rueda** (pequeñas, lejos: las de cerca son de E6); y arriba del todo **la boca del cráter**, que hace de cielo (negra con dos estrellas, azul, rosa: `o.alba`; el rayo rosa que baja en `SKRUE.alba`). El plano general que explica el capítulo: que impresione.
- **`fraSueloSK`: la fragua a ras de suelo.** Calles de yunques que le llegan a SKI por la rodilla, cada uno con su fragua y su Tizne (los pone K6: da **los sitios del coro**, por filas, y el camino por donde baja SKI); **el puesto de Rescoldo**: su yunque, el fuego, el fuelle (lo mueve Chispa), la pila de agua, un yunque libre donde se sienta SKI; **el pozo de la escoria**, negro, con reflejo morado, adonde echan la pasta a paladas (sitio para que SKI pase cerca). Al fondo y arriba, la compuerta y la pasarela; más arriba, la boca. La **campana** de la fragua.
- **Hoja:** `pruebas/fragua.js` (copia `../cap5/pruebas/almacen5.js`) → `pruebas/out/hoja_fragua.png`, con todos los sitios y encuadres, con `alba` a 0, .5 y 1, y lo que cuesta cada uno.

### E6 · `src/24_pasarela.js`
- **`psrPasarelaSK`: la pasarela.** Una pasarela de hierro remachado pegada a la compuerta, a mucha altura; **la rueda**, como un timón, con sus radios (gira si alguien la toca: `o.giro`; nadie la toca); **el tubo de vidrio** con la lava subiendo por sus cinco marcas (`o.lava`, de `lavaSK(t)`); la escalera por donde sube la Compañía en fila; **el marco de la compuerta, al rojo** (el sitio donde SKI apoya la pierna: ancla); barandilla. Sitios: SKI y Pim sentados al pie de la rueda; SKI de pie delante; el corro de la pelea alrededor de la rueda (el camino de la persecución); la fila ante Pliego; el cañón; Brann al fondo, haciendo cuentas. Encuadres: la guardia (de noche: `o.alba`), el general de la pelea, el contrapicado de la rueda, el plano del tubo.
- **Rota:** `o.rota` 0…1 desde el disparo (el tramo del lado de Brann se parte, cede y cae: `SKRUE.disparo`, `parte`, `cede`): el **hueco** en medio (la Compañía a un lado; SKI y Brann al otro), el **borde** del que cuelga Brann (anclas del borde y de dónde se tumba SKI), el tramo que cae y tarda en llegar abajo.
- **`psrLagoSK`: el lago de lava** bajo la pasarela, visto desde arriba (el picado con Brann colgando en primer término y SKI asomado: «la nieve del capítulo 1, del revés») y desde abajo (el contrapicado desde la lava: Brann colgando, SKI arriba). Lava que respira, costras negras que se abren, calor que deforma (barato: por tiras).
- **El alba:** el rayo rosa que entra por la boca del cráter y cruza hasta la pasarela (`o.alba` → 1), el polvo en el rayo.
- **`psrCaidaSK`: la caída.** El túnel de mundos de la serie (`tunelMundosSK`) pero **callado**: más lento, más oscuro, sin destellos; SKI de espaldas, pequeño; y «mucho rato» (`SKCAI.rato`) casi en negro. La llegada al almacén y **la ventanilla con la persiana subida, PEDIDOS · ABIERTO, y un timbre en el mostrador** la pinta otro módulo (`../src/32_ventanilla.js`, `venVentanillaSK`, lo están haciendo para el capítulo 8): con guarda y un respaldo sencillo con `almNaveSK` de `../src/26_almacen.js`.
- **Hoja:** `pruebas/pasarela.js` → `pruebas/out/hoja_pasarela.png`, con lo que cuesta cada cosa.

### C7 · `src/65_musica.js`
Mismo sistema que el capítulo 5 (`../cap5/src/65_musica.js`). No toques `../src/30_musica.js`.
- **La Fragua:** los martillos son la percusión; todo el capítulo va a su compás (define el pulso y publícalo: `m7PulsoSK(t)`, para que K6 y los directores golpeen con él). Encima, un coro grave de los Tiznes, sin letra.
- **La Compañía Gris:** su tema del capítulo 1 (`../cap1/src/65_musica.js`: tambores de marco y zanfona; reescríbelo aquí con tus nombres), que aquí suena a casa.
- **Brann:** un metal grave, dos notas: «buenas noticias» (sube), «malas noticias» (baja).
- **La guardia:** casi nada. El fuelle, una zanfona lejos.
- **Ganga:** hasta `SKGUA.agua` suena a lata (clonc). Desde `SKGUA.nota` tiene **una nota propia, limpia y larga, y esa nota es la primera del tema de SKI**. Vuelve en `SKRUE.nodobla` y en `SKTAR.ganga` (sola, bajito).
- **La pasarela:** el tema de SKI, **por primera vez tocado entero y bien**, encima de los martillos; un golpe por truco.
- **Brann colgando** (`SKRUE.silencio`): silencio, y la lava. Hasta el crac.
- **El alba:** el rayo rosa, la campana de la fragua.
- **La disculpa** (`SKCUE.losiento`): nada debajo. Luego, el tema de la Compañía muy bajo.
- **La Recolectora:** su vals, con ruedas de carro.
- **El tarro de vuelta:** el tema de Hvítmark (el viento y el cuerno del capítulo 1), que se corta en `SKTAR.brilla`.
- **`SKCAI`: sin música.** Solo aire. Es el único salto de la serie que no la lleva. En la tarjeta final tampoco (`SKFIN.silencio`).
- **Los sonidos:** desenvainar; la bolsa de monedas; páginas; los trasgos (a coro); el ogro; la olla calada (gong sordo); la lengua de Pliego; los martillos (cientos, y el de Rescoldo, que se detiene); el fuelle; el fuego; el vapor de la pila; la uña en la hoja; las paladas de escoria; el cuerno; pasos en hierro; la persecución y el montón; la fila que cae (`filaClacsSK()`); el mazazo y el bong de volver; el zumbido de las manos; el cañón, el hierro que se parte y cae (tarda en llegar abajo); **tssss** y **crac**; el éter; la campana; el casco quitándose; el boli del recibo; los tarros (cristal, tapas de rosca, trasgos dentro); la piedra que brilla; la mano que se escurre; el timbre del mostrador.
- **−14 LUFS ±1** por escena (los silencios se miden aparte), pico por debajo de 0,85, y la voz ≥ 9 dB sobre el resto (mediana).
- Los instantes finos los publicarán los D en la segunda tanda (`pagTiemposSK()`, `guaTiemposSK()`, `rueTiemposSK()`, `cueTiemposSK()`, `caiTiemposSK()`). Léelos con guarda.

### D9…D13 (segunda tanda)
Ruedan como en el capítulo 5, con las piezas de la primera tanda ya hechas (sus informes irán en el encargo).

## Los tiempos (de `dialogos.py`)
| Escena | Función | De | A |
|---|---|---|---|
| SKINT · Cabecera | `sceneIntroSK` (hecha) | 0,0 | 16,8 |
| SKTPD · Tres pagas y una disculpa | `scenePagasSK` | 16,8 | 111,4 |
| SKENC · El encargo | `sceneEncargoSK` | 111,4 | 177,6 |
| SKGUA · La guardia | `sceneGuardiaSK` | 177,6 | 361,1 |
| SKRUE · Que nadie la toque | `sceneRuedaSK` | 361,1 | 501,4 |
| SKCUE · Contabilidad | `sceneContabilidadSK` | 501,4 | 608,7 |
| SKTAR · El tarro de vuelta | `sceneTarroSK` | 608,7 | 666,3 |
| SKCAI · La caída | `sceneCaidaSK` | 666,3 | 715,4 |
| SKFIN · Se anota | `sceneFinSK` | 715,4 | 733,7 |
