# Las desventuras de SKI · Capítulo 6 «Paga doble» · contrato de producción

Las mismas reglas y la misma forma de trabajar que en el capítulo 5. **Léete primero `../cap5/PRODUCCION.md`**, las secciones «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa», «Cómo está montado» e «Informe»: valen aquí palabra por palabra, cambiando `cap5` por `cap6` y la condición de carga por **`typeof SKENR !== 'undefined'`** (el detector de este capítulo). Después:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`: los tiempos y las marcas (`python dialogos.py` imprime la línea de tiempo). Dura **11:25**;
- `src/05_base.js`: `skiEstadoSK(t)`, `atuendoSK(t)` (gorro de papel, tapete o nada), `gorroBruscaSK(t)`, `viajesSK()` (los 28 viajes del montaplatos), `botonesSK(t)`, `sacosSK(t)`, `cuerdaSK(t)` (cuánta cuerda les queda a los juguetes, 1…0) y `cuerdaGeneralSK(t)`;
- `../BIBLIA.md`;
- el código del capítulo 5 que se parezca a lo tuyo (`../src/16_huecos.js`, `26_almacen.js`, `27_domino.js`, `../cap5/src/`): es el nivel mínimo;
- el final de `../../LECCIONES.md` (las secciones de SKI).

## Qué tiene de especial este capítulo
- **La escala.** Es una casa de muñecas del tamaño de un mundo y SKI mide lo que un soldadito de plomo (un botón de camisa, dice Pliego). Todo lo que en una casa es pequeño aquí es paisaje: la alfombra es una pradera de lana roja que llega por la cintura, la pata de una silla es una torre, un dedal es un pozo, una canica es una casa que rueda, la escalera es una cordillera. **Cada plano general tiene que tener algo que dé la escala** (un botón, un alfiler, una cerilla, un hilo, la veta de la madera, la trama de la tela).
- **Materiales de juguete, bien dichos:** hojalata litografiada con la pintura saltada y las pestañas dobladas; porcelana con craquelado y colorete; fieltro, serrín y costuras; lana; papel pintado con florecitas repetidas; madera barnizada. Colores de juguete antiguo, saturados pero gastados.
- **Dos luces.** El sol es la lámpara del techo, que se enciende y se apaga con un clic (`SKGRA.clic`, `SKCOR.clic`, `SKREL.clic`). **De día:** cálida, ámbar, con sombras largas de las patas de los muebles. **De noche:** azul, con la luna, que es la cara de porcelana de la claraboya (la Durmiente). Todos los decorados admiten `o.dia` 0…1.
- **La cuerda es el reloj.** `cuerdaSK(t)` baja todo el capítulo. Los juguetes se mueven cada vez más despacio y se quedan parados a media frase (las líneas con `frena` y `para` en `DLG`; ver abajo). En `SKREL.paran` se para todo: es el silencio del capítulo. Con la cuerda general (`SKREL.gira1`…`gira3`, `SKREL.musica`) la casa entera resulta ser una caja de música y el rellano gira.
- **Farsa de enredo.** La escena 4 es un montaje a doble velocidad con 28 viajes de montaplatos. El ritmo es el chiste: cortes secos, el mismo encuadre repetido cada vez más corto.
- **Una conversación seria en mitad de la farsa:** la Marquesa y SKI en el Salón de Té (`SKCOR.toctoc` … `SKCOR.manonegra`). Sin música casi, sin gags encima.
- **SKI lleva la máscara, a Ganga y los parches hasta el hombro derecho.** En `SKTES.crac` el Ratón le muerde el **antebrazo derecho** (`antebrazoD`, con `antebrazoU`). Lleva el **gorro de papel** o el **tapete de ganchillo** según `atuendoSK(t)`.

## Quedarse sin cuerda (los campos nuevos de `DLG`)
- `frena: K` (K > 1): la frase se escribe cada vez más despacio (la última letra, K veces más lenta que la primera).
- `para: true`: se queda sin cuerda a media palabra. De `d.t + d.tw` a `d.end` el bocadillo se pinta **congelado**: todo el texto escrito, nada se mueve, sin cierre. La marca `kP` es el instante en que se para.
- `cuerdaAfinaSK(D, BL)` (en `src/05_base.js`, ya funciona) recoloca los tiempos y los bleeps: más graves, más largos, con `b.cuerda` y `b.para`.
- Ánimos nuevos, provisionales en `src/05_base.js`: `hojalata`, `biscuit`, `fieltro`, `cuerda`.
- `who` nuevos: `coronel`, `tropa`, `marquesa`, `serrin`.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **K3** | `../src/17_juguetes.js` | `jug` | Los juguetes: el Coronel, la tropa, la Marquesa, las muñecas, Serrín, el Tentetieso, el Ratón; sus bocadillos y voces; la utilería y los insertos |
| 1 | **K4** | `../src/ski.js`, `../src/10_reparto.js`, `../src/11_reparto2.js` | (los suyos) | Lo nuevo de SKI, Brusca y Pliego |
| 1 | **E3** | `../src/28_casa.js` | `cas` | La Casa por fuera del tabique: la pradera de alfombra, la escalera y el montaplatos, el campamento, el Salón de Té, el pasillo y el rodapié |
| 1 | **E4** | `../src/29_tabique.js` | `tab` | Detrás de la pared y lo que gira: el tabique, el tesoro y el cepo; el rellano y la caja de música; el almacén de pasada y la forja |
| 1 | **C6** | `src/65_musica.js` y `../src/30_musica.js` | `son` / `m6` | La música y el sonido |
| 2 | **D4** | `src/50_abajo.js` | `aba` | Escenas 1–2: `sceneGrandeSK`, `sceneRegimientoSK` |
| 2 | **D5** | `src/53_corte.js` | `cor` | Escena 3: `sceneArribaSK` |
| 2 | **D6** | `src/55_enredo.js` | `enr` | Escenas 4–5: `sceneEnredoSK`, `sceneRodapieSK` |
| 2 | **D7** | `src/57_tesoro.js` | `tes` | Escena 6: `sceneTesoroSK` |
| 2 | **D8** | `src/59_rellano.js` | `rel` | Escenas 7–9 y la tarjeta: `sceneRellanoSK`, `scenePagaSK`, `sceneSaltoSK`, `sceneFinSK` |

## Qué hace falta

### K3 · `../src/17_juguetes.js`
Al nivel del reparto de los capítulos 1 a 5 (`../src/14_reparto4.js`, `16_huecos.js`), en el mundo 2.5D, con `put_`, con anclajes documentados. Todos con **su llave de cuerda en la espalda** (menos Serrín y el Ratón) y con una opción común **`o.cuerda` 0…1**: a 1 se mueven normal; al bajar, cada vez más despacio y a tirones; a 0, parados del todo en la pose en que estén (y la llave no gira). Que parado no sea «reposo»: es la pose de la animación, congelada.
- **El Coronel Hojalata.** Soldado de hojalata litografiada, con la pintura saltada, bigote pintado, morrión, charreteras y una llave soldada a la espalda. Marcial y sentimental. Mide como SKI, un poco más. Animaciones: `reposo`, `anda` (rígido, de juguete), `repasa` (mira a SKI de arriba abajo), `daVuelta` (le da la vuelta a SKI: documenta el anclaje), `busca` (le busca la llave en la espalda), `habla`, `sinCuerda` (se queda inclinado a media frase), `sacudido` (lo sacude un ordenanza: traqueteo), `firma` (en tres copias), `poneGorro`, `daBotones`, `pasaRevista`, `cuadra` (se cuadra ante la cabra), `senala` (el clavo), `carga` (a la carga, sable en alto, a un centímetro por minuto), `baila` (tieso, furioso; `o.suelto` 0…1: cada vuelta menos tieso), `sinCasco`.
- **La tropa.** Soldaditos todos iguales (con semilla para los desconchones): `desfila` a cámara lenta, en columna (**barato: docenas**), el último con `pieEnAire` parado; **rígido como una tabla** (para llevarlo entre dos y apilarlo); `firme` en fila; el «ooooh» (cabezas que giran muy despacio); `carga`; `baila` con una muñeca. **Los ordenanzas** (dos, con brazalete): `recogen` a uno rígido, lo apilan en **el carro** (con otros diez), `sacude` al Coronel, `traeSaco`.
- **La Marquesa de Biscuit.** Muñeca de porcelana con craquelado fino, colorete, pestañas pintadas, vestido con puntillas y **una grieta en la mejilla pegada con mimo** (se ve el hilo de cola dorada). No gesticula: **solo mueve los ojos** y, muy de vez en cuando, una mano muy despacio. Animaciones: `sentada` (ojos: `o.mira`), `alarga` (la mano, despacísimo, `o.u`), `toca` (toc, toc en el pecho de SKI; toc en el hombro), `tocaGrieta`, `poneTapete`, `daBotones`, `senala` (el cojín), `baja` (bajando escaleras a la carga, rígida), `baila` (tiesa; `o.suelta` 0…1), `sinCuerda`.
- **Las muñecas de la Corte** (doce, sentadas a la mesa, cada una distinta con semilla: pelo, vestido, grieta): `sentada` con `o.mira` (doce pares de ojos que se giran a la vez), `desmayo` (una se queda sin cuerda del susto: la cabeza cae sobre el plato), `echaTerron` (a Pliego), `traeSaco`, `carga`, `baila`. Suenan huecas: da el sitio donde SKI les da con los nudillos.
- **Serrín.** Oso de peluche viejo, de fieltro pardo con calvas, un ojo de botón distinto del otro y una costura que **pierde serrín** cuando se emociona o se cansa (`o.serrin` 0…1: un hilillo que cae, y un montoncito en el suelo de la cesta que crece). Siempre con una mano en la cuerda del montaplatos. `espera`, `cobra` (alarga la zarpa: un botón), `tira` (de la cuerda, con todo el cuerpo), `cansado`.
- **El Tentetieso.** Un tentetieso con casco y cara pintada de centinela. `quieto`, `empujado` (se inclina hasta el suelo: `o.u`, con `o.fuerza`), `vuelve` (y da el cabezazo). No se le puede tumbar. Física de función del tiempo (un péndulo amortiguado desde `t0`).
- **El Ratón.** El dragón de este mundo: **enorme** al lado de SKI (el lomo como una colina; SKI le llega al hocico), gris, con bigotes como cables, orejas traslúcidas, ojos negros del tamaño de SKI. No es de juguete: es lo único vivo de verdad en la Casa, y se tiene que notar (pelo, respiración, bigotes que tiemblan). `duerme` (enroscado alrededor del cepo; respira y mueve los botones), `abreOjo`, `persigue` (llenando el hueco del tabique entero, bigotes rozando los dos lados), `abreBoca` (encima de Pliego), `muerde` (el antebrazo de SKI: documenta el anclaje), `mastica` (una vez), `caraRara` (la cara que no se le había visto a un ratón), `escupe` (pfff), `retrocede` (frotándose el hocico con las dos patas), `cuenta` (los botones, con una pata), `mira` (ve que falta la Llave), `ordena` (los botones por colores). Sprite grande horneado por partes (cabeza, lomo, patas, cola) para que sea barato.
- **Los bocadillos y las voces nuevos** (regístralos desde tu archivo; mira cómo lo hacen `pliego` y `recolectora` en `../src/` y `escenarios/src/17_bocadillos.js`; no edites `17_bocadillos.js`):
  - `coronel` y `tropa`: **chapa litografiada con remaches**; bleep de **redoble de tambor de juguete**;
  - `marquesa`: **tarjeta de visita con puntilla dorada**; bleep de **caja de música**, una nota por sílaba;
  - `serrin`: **etiqueta de tela cosida**, de las de «lavar a mano»; grave y blando, de fieltro;
  - los ánimos `hojalata`, `biscuit`, `fieltro` y `cuerda` (pásalos de `cap6/src/05_base.js` a tu archivo con el mismo cps; dime en el informe que ya puedo quitarlos de la base);
  - **el bocadillo congelado** de las líneas con `para`: se queda a media palabra, sin cursor, un poco más oscuro y con **una llavecita de cuerda parada** en la esquina; y en las de `frena`, que se note que las letras salen cada vez más despacio. El bleep baja de tono como un disco que se para (`b.cuerda`, `b.para`).
- **Utilería** (en el mundo y, donde se lee, en inserto):
  - el **gorro de papel de periódico** y el **tapete de ganchillo** (puestos en SKI los dibuja K4 con tus sprites o los suyos: acordadlo con anclajes; el gorro también va en la cabeza de Brusca);
  - la **bolsa de botones** con `o.n` (0…40: adelgaza), un **botón** suelto, los **sacos** del final y la **montaña de botones** que crece (`sacosSK(t)`);
  - **la Llave**: de latón, tan grande como SKI, con su anilla; a rastras, en ariete, metida en la pared y girando;
  - el **clavo** roído en la pared y el **cojín** de terciopelo roído (insertos: se ven las marcas de los mismos dientes);
  - el **cepo** viejo y oxidado, con el muelle tenso, la Llave en la tabla, y cerrándose (`o.u`);
  - los **dos contratos** en la lengua de Pliego (insertos): «Recuperación de llave. Precio: el doble de una cantidad desconocida.» y el de la Marquesa;
  - la **taza vacía**, la tetera, las pastas de escayola, la servilleta; el parte de guerra; los terrones;
  - la **placa de latón**: «CUERDA GENERAL · Una llave para toda la casa», con su cerradura del tamaño de una puerta (inserto, y en el mundo para E4);
  - la **canica** (grande como una casa, con su espiral de colores dentro y sus reflejos), el **dedal**, el **hilo** con el que se mide Pliego.
- **Hojas:** `pruebas/juguetes.js` → `pruebas/out/hoja_juguetes.png` (todos, con SKI al lado para la escala; las animaciones; la cuerda a 1, .5 y 0), `hoja_raton.png` y `hoja_utileria6.png`; y una hoja con los cuatro bocadillos nuevos, normal y congelado.

### K4 · `../src/ski.js`, `10_reparto.js`, `11_reparto2.js`
**`ski.js` es el corazón de la serie.** Los capítulos 1 a 5 tienen que seguir viéndose igual: compara cuadros de `../cap5` y `../cap4` antes y después.
- **El parche nuevo:** `antebrazoD`, simétrico del izquierdo (`brazo`), con `o.antebrazoU` 0…1.
- **Lo que lleva puesto:** `o.gorro` (el gorro de papel de periódico) y `o.tapete` (el tapete de ganchillo, de capa, atado al cuello), que tienen que ir bien en todas las poses de este capítulo.
- **Animaciones nuevas de SKI:** `lana` (anda hundido hasta la cintura en la alfombra: solo se ve de cintura para arriba, apartando hebras), `miraArriba` (a algo enorme), `susto` (la canica), `girado` (el Coronel le da la vuelta: de espaldas, mirando por encima del hombro), `firme` (en la fila de soldaditos, el único que respira), `taza` (sentado, con la taza vacía y el meñique estirado; `bebe`: bebe nada), `sentadoMesa`, `nudillos` (da con los nudillos en algo y se le va la mano), `miraMano` (existe: úsala), `cambia` (se quita el gorro y se pone el tapete, y al revés, a la carrera: `o.u`), `empuja` (al Tentetieso) y `cabezazo` (lo recibe), `agachado` (pasa por debajo), `puntillas`, `engancha` (con Ganga, desde lejos, usando la curva: la hoja pasa la anilla), `tira`, `arrastra` (la Llave, tan grande como él), `corre` cargado, `meteBrazo` (vuelve y mete el brazo derecho en la boca del Ratón), `echa` (vuelca la bolsa de botones), `gira` (mete la Llave en la pared como un ariete y la gira con todo el cuerpo: tres vueltas), `cuentaBotones` (mira la bolsa vacía), `llora` de alegría con Pliego.
- **Brusca** (`10_reparto.js`): `pasta` (alfombra), `gorro` (con el gorro de papel, firme en la fila, con mala cara), `comeParte`, `comeServilleta`, `agachada` (pasa por debajo del Tentetieso, tan tranquila), `olfatea` (un rastro de botones), `asiente`, `arrancaPapel` (una tira larga de papel pintado), `comeEtiqueta` (existe).
- **Pliego** (`11_reparto2.js`): `mideHilo` (se mide con un hilo), `huele` (a otro contable; se usará en el capítulo 7), `silla` (sentado en una silla de muñeca, con terrones cayéndole dentro), `tesoro` (sentado en lo alto de un montón, con la tapa entreabierta, lleno de botones: «Es vocacional»), `sueltaBotones` (corriendo y perdiéndolos por la tapa), `pesado` (se queda atrás), `desmayo` de felicidad (se usará también en el 7), `llora` de alegría.
- **Hojas:** `pruebas/out/hoja_ski6.png` y `hoja_brusca_pliego6.png`.

### E3 · `../src/28_casa.js`
Mundos 2.5D del motor, al nivel de `26_almacen.js`, con coordenadas, sitios, encuadres (`CAS_ENC_SK`) y rendimiento documentados. Todos con `o.dia` 0…1 (lámpara encendida o noche azul) y el clic.
- **`casPraderaSK`: la alfombra.** Una pradera de lana roja (hebras gruesas que se mecen al pasar alguien; a SKI le llega por la cintura: da `D.alto` y cómo tapar a los personajes por debajo), con el dibujo de la alfombra visto desde dentro como manchas de color enormes. Alrededor: **la pata de una silla, como una torre**; **un dedal, como un pozo**; el borde con flecos; un botón perdido, un alfiler. Arriba, **el cielo de papel pintado con florecitas repetidas**, y muy arriba **la claraboya del desván con la Durmiente** (la cara de porcelana del tamaño de una luna, con un ojo abierto: usa `domPorcelanaSK` de `27_domino.js` si existe, con guarda y respaldo; `o.ojo` 0…1). **La lámpara del techo**, que es el sol. La **canica** cruzando (la dibuja K3; da el camino y el rumor: la lana que tiembla).
- **`casCampamentoSK`: el Regimiento.** En la misma pradera, junto a una caja de zapatos que hace de cuartel: tiendas de papel doblado, un tambor de hojalata, banderines de palillo, el **carro** de los parados, el sitio del desfile (una calle pisada en la lana), el sitio de la revista (la fila), y en la pared de la caja, **el clavo** (el sitio de la Llave, vacío).
- **`casEscaleraSK`: la escalera y el montaplatos.** La escalera es una pared: escalones como pisos. Al pie, **la cesta colgada de un cordel** (el montaplatos de Serrín) y su polea arriba. El viaje: `o.u` 0…1 y `o.dir`, con los escalones pasando como pisos por detrás; **pensado para repetirse 28 veces cada vez más corto** (un encuadre fijo de la cesta subiendo o bajando). Sitios dentro de la cesta para SKI, Brusca, Pliego y Serrín. El rellano de arriba con la puerta de la Corte y el sitio del Tentetieso.
- **`casSalonSK`: el Salón de Té.** Una mesa larga puesta con todo (mantel de puntilla, tazas, tetera, pastas de escayola), **doce sillas** con sus sitios (y el de SKI, y la silla donde se queda Pliego), la cabecera de la Marquesa, y en una vitrina, **el cojín de terciopelo** vacío. Papel pintado, un reloj de pared parado, cortinas de retal. Encuadres: la mesa entera con los doce pares de ojos, el dos planos de la Marquesa y SKI, el inserto del cojín.
- **`casPasilloSK`: el pasillo y el rodapié.** Un pasillo larguísimo de tablas barnizadas (la veta como surcos), un rastro de botones en el suelo, y al final **el agujero del rodapié**: un arco roído, oscuro, con corriente (pelusa que entra). 
- **Hoja:** `pruebas/casa.js` → `pruebas/out/hoja_casa.png`, con todos los sitios y encuadres, de día y de noche, y lo que cuesta cada uno.

### E4 · `../src/29_tabique.js`
- **`tabDentroSK`: detrás de la pared.** Los montantes suben como columnas de catedral; cables, telarañas, polvo en haces de luz que entran por rendijas; aislante como nubes. Estrecho y altísimo. Sirve para la llegada, para la **persecución** (un travelling largo por el hueco del tabique: da un camino y una forma barata de repetir tramos) y para la salida al rellano.
- **`tabTesoroSK`: el tesoro del Ratón.** Una montaña de cosas perdidas que **brilla como el tesoro de un dragón**: botones de todos los colores, dedales, lápices mordidos, un dado, piezas de puzle, un zapato de muñeca, **un brazo de porcelana**, monedas, un pendiente. Arriba, el sitio del **cepo** con la Llave (los dibuja K3: da el ancla), el sitio del Ratón enroscado alrededor, el sitio donde se sienta Pliego, el camino por donde suben de puntillas, y el sitio lejano desde donde SKI engancha la anilla. `o.respira`: los botones se mueven con la respiración del Ratón. Al final, **los botones ordenados por colores** (`o.ordenado` 0…1).
- **`tabRellanoSK`: el rellano.** El rellano de la escalera, a mitad de camino entre los dos pisos: barandilla de palillos, papel pintado de florecitas, el agujero por donde salen, y los dos ejércitos (los pone la escena con los sprites de K3: da **filas de sitios** para soldados subiendo y muñecas bajando). **La tira de papel pintado arrancada** (`o.papel` 0…1) y debajo **la placa de latón de la cuerda general** con la cerradura (la placa es de K3: guarda y respaldo). **Y gira:** `o.giro` (rad) y `tabParejasSK`: el suelo del rellano es un disco con las figuras atornilladas, que gira como el de una caja de música, por parejas; por los huecos del suelo se ve **el mecanismo** (el cilindro con púas, el peine metálico, engranajes). Tiene que ser el plano bonito del capítulo: la casa entera es una caja de música.
- **`tabPasadaSK`: el siguiente salto.** El almacén de pasada (con `almFrascosSK` de `26_almacen.js`: un frasco nuevo, **«Antebrazo dcho.»**; si `almFrascosSK` no admite un frasco más, dibújalo encima con `almEtiquetaSK` y dilo en el informe; las estanterías del capítulo 5 otra vez de pie y una pelusa que los ve pasar: `huePelusaSK`), y **la forja de un vistazo**: piedra negra, luz roja que sube de abajo, chispas, y **recortada contra el fuego, de espaldas, una silueta enorme con cuernos** (Brann, el minotauro del capítulo 1: mira su sprite en `../cap1/src/` para la silueta; aquí solo la silueta). Es el gancho del capítulo 7: que impresione.
- El brillo del suelo y la caída los tienes en `27_domino.js` (cuando exista) y en los capítulos anteriores: reutiliza; aquí caen **entre una lluvia de botones**.
- **Hoja:** `pruebas/tabique.js` → `pruebas/out/hoja_tabique.png`, con lo que cuesta cada cosa.

### C6 · `src/65_musica.js` + `../src/30_musica.js`
Mismo sistema que el capítulo 5 (`../cap5/src/65_musica.js`). Los capítulos 1 a 5 tienen que seguir sonando igual si tocas `30_musica.js`.
- **La Casa:** una caja de música. Todo el capítulo suena a peine metálico y cilindro, con un tic de engranaje debajo.
- **La cuerda:** la música también se queda sin ella. Lee `cuerdaSK(t)`: el tema pierde tempo y tono cuando baja, da un tirón cada vez que alguien se para (`undosP`, `sepaP`, `desmayo`...) y **en `SKREL.paran` se para del todo** (5,6 s de silencio: `SKREL.silencio`).
- **El Regimiento:** tambor y corneta de juguete, marcha a cámara lenta. **La Corte:** un minué de porcelana (celesta, cucharillas y tazas).
- **El enredo:** el vals de la casa a doble velocidad, alternando la marcha y el minué con cada viaje del montaplatos (`viajesSK()` da cada viaje con su dirección: abajo marcha, arriba minué), cada vez más corto.
- **La conversación de la Marquesa:** casi nada. Una nota de caja de música muy de vez en cuando.
- **El tesoro:** el tema de la casa en grave, con eco de tabique; los bigotes del Ratón, contrabajo con arco. La persecución.
- **Cuerda general:** tres vueltas de llave (cada una sube un escalón) y **el vals de la casa entero por primera vez**, con todo: caja de música, tambor y celesta juntos.
- **Brann:** el final corta el vals con **martillos sobre yunque**, a compás, y el tema de la Compañía Gris del capítulo 1 (`../cap1/src/65_musica.js`).
- **Los sonidos:** caer en lana; la canica (un rumor de cristal enorme); el clic de la lámpara; el tambor; la llave de cuerda que se para; el traqueteo del Coronel sacudido; hojalata contra hojalata; el montaplatos (polea, cuerda, un botón en la zarpa); el Tentetieso (un bong que vuelve); porcelana; el **toc, toc** en el pecho de SKI (lleno), el **toc** en el hombro (otra cosa: éter) y el **toc** en la muñeca (hueca); Brusca comiendo papel; botones (uno, muchos, una lluvia); el cepo: **CLAC** con eco de pared; el Ratón (respiración, uñas, bigotes; el pfff); el **crac** del antebrazo y el éter; la Llave arrastrada, entrando en la cerradura y girando; el mecanismo que arranca; el **clic** del ojo de la Durmiente; la tarjeta final con un martillazo lejos (`SKFIN.martillo`).
- **−14 LUFS ±1** por escena, pico por debajo de 0,85, y la voz ≥ 9 dB sobre el resto (mediana).
- Los instantes finos los publicarán los D en la segunda tanda (`abaTiemposSK()`, `corTiemposSK()`, `enrTiemposSK()`, `tesTiemposSK()`, `relTiemposSK()`). Léelos con guarda.

### D4…D8 (segunda tanda)
Ruedan como en el capítulo 5, con las piezas de la primera tanda ya hechas (sus informes irán en el encargo).

## Los tiempos (de `dialogos.py`)
| Escena | Función | De | A |
|---|---|---|---|
| SKINT · Cabecera | `sceneIntroSK` | 0,0 | 16,8 |
| SKGRA · Es grande | `sceneGrandeSK` | 16,8 | 60,1 |
| SKREG · El Regimiento | `sceneRegimientoSK` | 60,1 | 154,9 |
| SKCOR · Las de arriba | `sceneArribaSK` | 154,9 | 287,7 |
| SKENR · El enredo | `sceneEnredoSK` | 287,7 | 383,5 |
| SKROD · El rodapié | `sceneRodapieSK` | 383,5 | 408,7 |
| SKTES · El tesoro | `sceneTesoroSK` | 408,7 | 499,2 |
| SKREL · El rellano | `sceneRellanoSK` | 499,2 | 619,8 |
| SKCOB · La paga | `scenePagaSK` | 619,8 | 666,5 |
| SKSAL · El siguiente salto | `sceneSaltoSK` | 666,5 | 684,8 |
| SKFIN · Se anota | `sceneFinSK` | 684,8 | 702,6 |

## Segunda vuelta de dirección
- `src/46_poses.js`: poses de SKI solo de este capítulo (encogido, dedo, forcejea, suspira, acapara, patalea, huyeMira, salta, derrapa) y la anilla del ariete más baja.
- `src/54_seccion.js`: la casa en corte (`secCasaSK`), el plano maestro de la ráfaga del enredo. Las dos salas se hornean en la carga.
- La noche: `grado` bajo y un velo azul que solo multiplica el fondo (`abaNocheSK`, `enrTinteSK`), más un halo detrás de SKI (`relHaloSK`). Los personajes conservan su color.
- Tiempos cambiados en `dialogos.py`: la ráfaga del enredo (9,2 s) y el rellano (parada, silencio, vueltas y vals). Los textos no han cambiado.
