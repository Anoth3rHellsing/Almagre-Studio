# Las desventuras de SKI · Capítulo 4 «Precio por kilo» · contrato de producción

Las mismas reglas y la misma forma de trabajar que en los capítulos 1 a 3 (`../cap3/PRODUCCION.md`). Antes de escribir una línea, léete:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`, los tiempos y las marcas (`python dialogos.py` imprime la línea de tiempo). Dura **11:46** (tabla al final);
- `../BIBLIA.md`, la biblia de la serie (el éter, Grímr, la Recolectora, el tono);
- el código del capítulo 3 que se parezca a lo tuyo (`../src/12_reparto3.js`, `13_vieja.js`, `22_dunas.js`, `23_varadero.js`, `../cap3/src/50_mercado.js`, `60_ballena.js`, `65_musica.js`): es el nivel mínimo;
- el final de `../../LECCIONES.md` (las secciones de SKI, sobre todo «Pulido tras la revisión del director (cap. 3)»): el director devolvió el capítulo 3 por fallos que aquí no se repiten.

El director aprobó los capítulos 1 a 3. Este tiene que estar a la misma altura y ser **más rico**:
- **Un mundo nuevo, frío, azul y vertical:** Bajamar, la capital administrativa del fondo del mar. Azul profundo y verde botella, con el ámbar de los farolillos de los rapes, el latón de las básculas y el azul de tinta de los sellos. Contrasta con el naranja abierto del desierto.
- **Todo está bajo el agua:** rayos de luz desde la superficie, cáusticas en el suelo, partículas en suspensión, burbujas que suben, algas que se mecen. Nada cae: todo se posa. La ropa de SKI, el lazo de Ganga y la propia Ganga ondean. Se anda a saltos lentos. Las burbujas son el «polvo» de este mundo.
- **Comedia de ventanilla:** colas, impresos, números, sellos, el funcionario que mira de reojo. El humor es seco y de tiempos. La Recolectora es educadísima y da miedo por eso: nunca amenaza.
- **El reloj es la burbuja de SKI**, que encoge durante todo el capítulo: `burbujaSK(t)` en `src/05_base.js` da su tamaño en cada instante. Todas las escenas la usan (`skiSK` con `o.burbuja`).
- **SKI lleva la máscara, a Ganga** (oxidada, torcida, con lazo rosa; bajo el agua ondea) **y los parches de éter** del pecho, el antebrazo, el hombro izquierdo y la **mano derecha** entera. En la escena 7 se añade el **pie izquierdo**, y desde `SKSEL.alisa` su bota izquierda lleva la suela **DENEGADO**.

## Lo que el director devolvió en el capítulo 3 (aquí no pasa)
- **Nadie flota ni se hunde:** lo pintado y lo pisado salen de la misma función. Bajo el agua los personajes pueden flotar *a propósito* (con burbujas y pose de flotar); si están de pie, pisan el suelo y tienen sombra de contacto.
- **Lo que un personaje enseña se ve entero:** el lienzo del sprite se dimensiona para lo que sostiene; ni los postes del decorado ni los bocadillos tapan lo que se nombra. El bocadillo va donde no tape (`POS[who]`).
- **Un objeto que comparten dos personajes se dibuja aparte**, anclado a los dos.
- **Un plano general sin vecinos está vacío:** Bajamar es una ciudad de colas. Figurantes en bucle función de `t`, en varios planos de profundidad, baratos (sprites horneados una vez, sin luz por sprite).
- **Nadie queda tapado** por el decorado ni cortado por el borde. Repasa tus escenas enteras, cuadro a cuadro, no solo los instantes de las marcas.
- **Un suelo con relieve no se pinta con tiras afines.** Si hay relieve, campo de alturas (mira `22_dunas.js`).

## Las reglas de la casa (no cambian)
- **Sufijo `SK`** y el prefijo de tu módulo. Busca con grep antes de declarar un nombre (`build.py` falla si se repite), en `ski/src`, `ski/cap4/src`, `escenarios/src`, `laboratorio/src`, `personajes/src` y `marcas/src`.
- **Sin `ctx.filter` en cada cuadro.** Desenfoca una vez en la carga. Todo es función de `t`. `drawImage(ctx.canvas, …)` cuesta ~40 ms: evítalo por cuadro.
- **La carga:** lo que pintes al cargar va condicionado a este capítulo (`typeof SKBAJ !== 'undefined'`) o se pinta perezoso al primer uso, para no cargar a los capítulos 1 a 3. Y al revés: lo del capítulo 3 no se pinta aquí.
- **Los capítulos 1, 2 y 3 tienen que seguir construyendo y viéndose igual** si tocas algo de `../src/`.
- `dialogos.py` es mío: pide en tu informe las marcas o los segundos que necesites.
- Solo tocas tus archivos. Si necesitas algo de otro módulo, lo pides en tu informe y mientras tanto pones una guarda y un respaldo sencillo (`typeof fn === 'function'`).
- **Guarda tu archivo solo cuando pase `node --check`**, porque los demás construyen con él a la vez que tú. Cambios grandes: prepáralos aparte y cópialos de una vez.
- Construye con tu etiqueta: `python build.py --tag k1` (o la tuya) y prueba con `SK_TAG=k1 node pruebas/fotos.js …` / `pruebas/hojas.js`.
- **Un navegador a la vez**, y antes de abrirlo, `free -m`: más de 3000 libres. Ciérralo siempre (también si falla). La máquina tiene 4 núcleos y la compartís: las pruebas esperan hasta 900 s.
- Borra tus `dist/ski-cap4-<tag>*.html` y tus capturas de prueba al terminar. Deja solo las hojas que cites en tu informe.
- Nada de commits ni de `git`.
- En audio, dentro de `at(t, a => …)` la `a` es tiempo de audio: las duraciones se calculan con tiempos de película.
- Sin gore. El éter es negro con reflejo morado.

## Cómo está montado
- `build.py`: el motor, lo común de la serie (`../src/`: `ski.js` y los módulos numerados) y `src/`.
- `src/99_pelicula.js` (`ESCENAS_SK`): las funciones de cada escena. Mientras una no existe, sale una tarjeta negra con su nombre.
- `src/45_intro.js`: la cabecera (ya está). Su iris se abre sobre `sceneMarSK` antes de `SKMAR.tunel`.
- `src/05_base.js`: `LOAD_SK`, `POS`, `SKK` y **`burbujaSK(t)`**.
- Pruebas en `pruebas/`: `fotos.js` (fotos y `BARRIDO=0.5`), `hojas.js` (hojas de contacto) y `audio.js` (LUFS, pico y voz).
- Las voces nuevas ya están en `../src/05_voces.js`: `viscoso` (la Recolectora), `impreso` (los funcionarios) y `estoque` (don Estoque).
- Quién habla (`who` en los diálogos): `ski`, `grimr`, `pliego`, `recolectora`, `lenguado`, `globo`, `octavia`, `funcionario` (el de la ventanilla 9), `burbujero`, `estoque`.

## Reparto
Dos tandas. La primera hace las piezas; la segunda rueda con ellas ya hechas.

| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **K1** | `../src/14_reparto4.js` | `rep4` | Los funcionarios y vecinos de Bajamar, sus bocadillos y su utilería |
| 1 | **K2** | `../src/ski.js`, `../src/10_reparto.js`, `../src/11_reparto2.js` y `../src/15_recolectora.js` | `rec` | Lo nuevo de SKI, Brusca y Pliego, y la Recolectora |
| 1 | **E1** | `../src/24_bajamar.js` | `baj` | El mar, el fondo, la ciudad de Bajamar y el borde del abismo; el agua de todo el capítulo |
| 1 | **E2** | `../src/25_negociados.js` | `neg` | Los interiores: la aduana, el depósito, las ventanillas, la sala de subastas, la Sala del Sello; y el almacén del final |
| 1 | **C** | `src/65_musica.js` y `../src/30_musica.js` | `son` / `m4` | La música y el sonido |
| 2 | **D1** | `src/50_aduana.js` | `adu` | Escenas 1–5: `sceneMarSK`, `sceneBajamarSK`, `sceneBasculaSK`, `sceneRecolectoraSK`, `sceneVentanillasSK` |
| 2 | **D2** | `src/60_sello.js` | `sel` | Escenas 6–11: `sceneDueloSK`, `sceneSelloSK`, `scenePersonaSK`, `sceneQuedaSK`, `sceneSaltoSK`, `sceneFinSK` |

## Qué hace falta

### K1 · `../src/14_reparto4.js`
Al nivel del reparto de los capítulos 1 a 3 (`12_reparto3.js` es el más parecido): pixel de rejilla, en 3/4, en el mundo 2.5D, con `monstruoSK` o con su propia función, y con lo necesario para `POS[who]`. Todos son peces y bichos de mar **vestidos de oficina**: corbata, manguitos, visera, cartera. Lienzos dimensionados para lo que enseñan.
- **Don Lenguado** (el aduanero): un lenguado plano como un impreso, con los dos ojos en el mismo lado: siempre mira de reojo. Visera verde y manguitos.
  - Animaciones: reposo, hablar, `pesa` (leer la báscula), `escribe` (la tasación) y `gira` (gira el papel hacia SKI), `cuelga` (colgar la etiqueta), `sella`, `descuelga`, `martillo` (el de la subasta, en alto), `reojo` (leer un papel de reojo, que es como lee todo).
- **Don Estoque** (el Alguacil Mayor): un pez espada con fajín. Caballeroso y elegante; su espada es su cara. Tiene que poder **batirse a cámara lenta**: es el rival del duelo.
  - Animaciones: reposo, hablar, `saluda` (con la cara), `guardia`, `estocada` (con fase `o.u` 0…1, para que D2 la lleve a cámara lenta), `para` (mirando el reloj de bolsillo), `giro` (el desarme), `ceja` (la levanta), `clavado` (la espada hundida en una columna de expedientes hasta los ojos) y `desclava`, `tocado`, `seva`, `cafe` (asomarse a ofrecer un café).
- **El Negociado 14** (el pez globo): funcionario que **se hincha** cada vez que le llevan la contraria: `o.hinchado` 0…1…2 (a 2 ya no cabe en su ventanilla). También hace de árbitro: `arbitro` y `deshincha` (de la impresión).
- **Doña Octavia:** una pulpa con **ocho sellos de caucho**, uno en cada brazo. Animaciones: reposo, `sella8` (¡pam-pam-pam-pam!, los ocho a la vez sobre impresos), `duerme` (abrazada a una palanca; el anclaje documentado), `ojo` (abre un ojo y mira tres cosas: `o.mira` 0/1/2), hablar.
- **El burbujero:** un caballito de mar con gorra, en su quiosco (el quiosco lo dibuja E1; tú, a él). Animaciones: reposo, hablar, `encaja` (poner la burbuja: ¡POP!), `mira` (mira el frasco, el mar, a SKI: `o.mira` 0/1/2).
- **El funcionario de ventanilla** (`funcionario`): un pez con corbata tras un cristal, con variantes con semilla.
- **Los peces de la cola:** peces con corbata y cartera, con su número en la aleta. Variantes con semilla (especie, color, corbata, cartera, gafas). Animaciones: `cola` (esperar, mirando el reloj), `suspira` (todos a la vez: `o.t0`), `gira` (se giran a mirar: `o.t0`), `aparta` (se apartan para dejar paso), `sienta` (en las gradas), `seva`. Uno con **telarañas de alga** (lleva años en la cola). Dos **peces mirones** que miran pasar a Pliego emocionados. Baratos: van a salir muchos a la vez.
- **Utilería:** el **número de la cola** (papelito: 8.412 y 9.760), el **marcador** de turno (17, 18), los **impresos** (B-12, por triplicado), la **póliza**, los **sellos** (la moneda: timbres de colores), la **tasación** (un papel con muchos ceros), la **etiqueta** «DECOMISADO · LOTE 31 · SUBASTA A LAS DOCE», el impreso de la **Fe de Vida** (con la casilla «Nombre anterior» vacía), el **acta** (y sus copias; con el sello DENEGADO y con el APROBADO), el **martillo** de subasta, la **taza de café**.
- **Bocadillos** (familias nuevas de `17_bocadillos.js`, como en `12_reparto3.js`): `lenguado`, `globo`, `octavia`, `funcionario` y `burbujero` comparten el **impreso** (papel con casillas y un sello de tinta azul); `estoque`, **bando oficial con orla**. Con sus nombres en `BOCADILLO_NOMBRES` (DON LENGUADO, NEGOCIADO 14, DOÑA OCTAVIA, VENTANILLA 9, EL BURBUJERO, DON ESTOQUE) y su timbre. (El de la Recolectora lo hace K2.)
- **Hoja de reparto:** `pruebas/reparto4.js` (copia `../cap3/pruebas/reparto3.js`) → `pruebas/out/hoja_reparto4.png`.

### K2 · `../src/ski.js`, `10_reparto.js`, `11_reparto2.js` + `../src/15_recolectora.js`
**`ski.js` es el corazón de la serie.** Los capítulos 1 a 3 tienen que seguir viéndose igual: construye `../cap3` con `--tag k2` y compara cuadros antes y después.
- **La burbuja** (`skiSK` con `o.burbuja`, 0…1,15): una escafandra de aire alrededor de la cabeza, con brillo y reflejo; a 1 es holgada, a .1 es una pompa pegada a la nariz. Con el POP de ponérsela (`o.pop` t0).
- **Bajo el agua** (`o.agua: true`): la capucha, la capa y el lazo de Ganga ondean despacio; Ganga misma ondea como un alga (`o.onda` 0…1, además de `o.doblez`); salen burbujitas.
- **El parche nuevo:** `pieI` (el pie izquierdo), y el **relieve** DENEGADO del revés sobre el éter recién puesto (`o.relieve` 0…1, que Grímr alisa). La **suela** de la bota izquierda con DENEGADO (para un plano de la suela y para la huella: `huellaSK`, la huella en el polvo).
- **Animaciones nuevas** (en 3/4 y de lado donde haga falta):
  - `hundirse`: baja aguantando el aire, con los mofletes (la capucha) hinchados, braceando;
  - `andarAgua`: andar bajo el agua, a saltos lentos de astronauta;
  - `flotarAtras`: esquivar flotando hacia atrás;
  - esgrima lenta, con fase `o.u` 0…1 para que D2 la lleve a cámara lenta: `guardia`, `tajoLento`, `paradaRampa` (para con la hoja curva haciendo de rampa), `estocadaLenta`; y `noSuelta` (le giran la muñeca y la mano de éter no suelta);
  - `sentadoBalda`: sentado en una estantería, con las piernas colgando y la **etiqueta** colgada de la capucha (`o.etiqueta`);
  - `sentadoBorde`: sentado en lo alto de una farola, con los pies sobre el abismo, mirando un papel en la mano;
  - `pisado`: el pie bajo el sello (dolor) y mirarse el pie;
  - `giraRueda`: girar una rueda grande con las dos manos;
  - `sinAire`: agobiado, con la pompa en la nariz; y `respira`: el alivio.
- **Brusca** (`10_reparto.js`): `hundirse` (de pie, masticando, burbujas por la nariz), `comeNumero`, `traga`, `muerdeSoga` y tira (mira la pose `tira` del capítulo 3), `ofendida`, pastar algas. **Pliego** (`11_reparto2.js`): `plomo` (se llena de agua y baja a plomo), `cangrejito` (escupe uno), `emocionado` (la lengua le tiembla; «¿estás llorando?»), `cuadra` (cuadra un papel con tres dedos de lengua), `planta` (planta un acta en un mostrador), `cuentas`, y cerrarse de golpe (ya existe).
- **La Recolectora** (`15_recolectora.js`): un **limo babosa enorme**, translúcido, verde grisáceo pálido, educadísimo, con **chistera**. Es el doble de alta que SKI y mucho más ancha. Dentro del cuerpo le flotan **frascos de éter negro** con reflejo morado, despacio, como en una despensa; se ven a través de ella, deformados. Dos antenas-ojo lentas. Deja un **rastro brillante**. No amenaza nunca. Con su propio dibujo (no cabe en la rejilla), a gran escala y con el anclaje documentado.
  - Animaciones: `desliza` (avanza ondulando), reposo (respira despacio; los frascos derivan), hablar, `chistera` (se la quita y se la pone: `o.u`), `tarjeta` (alarga un seudópodo con la tarjeta), `examina` (se inclina y rodea), `tarro` (saca de dentro un tarro del tamaño de SKI), `inclina` (hacia la máscara, muy cortés), `lapiz` (tacha y escribe en la etiqueta), `sentada` (ocupando una butaca de la sala, con el tarro en la de al lado), `paga` (desliza la tarjeta con los sellos).
  - Su **sombra** (para la puerta) y su **rastro** (`recRastroSK`, también para el suelo del almacén).
  - Utilería: la **tarjeta** («LA RECOLECTORA · Compro éter · Todos los mundos · Pago al peso»), legible en un inserto; el **tarro** con la etiqueta **SKI (aprox.)** y el peso (`o.kg`: '4,9 kg' y, tachado, '6,3 kg').
  - Su **bocadillo** (`recolectora`): etiqueta de frasco, con letra inglesa. Nombre: LA RECOLECTORA.
- **Hojas:** `pruebas/out/hoja_ski4.png` (lo nuevo de SKI, Brusca y Pliego) y `pruebas/out/hoja_recolectora.png`.

### E1 · `../src/24_bajamar.js`
Mundos 2.5D del motor, al nivel de `22_dunas.js` y `23_varadero.js`, con coordenadas, sitios, encuadres (`BAJ_ENC_SK`) y rendimiento documentados. `ciudadHundidaSK` (en `22_dunas.js`) fue el vistazo del final del capítulo 3: la ciudad tiene que reconocerse.
- **El agua de todo el capítulo** (la usan también los interiores de E2 y las escenas): `bajAguaSK(t, o)`: el tinte de profundidad, los rayos desde la superficie, las cáusticas, las partículas en suspensión y las burbujas que suben; por capas (detrás y delante de los personajes) y barato. Y `bajBurbujasSK` (un chorro de burbujas en un punto, para estelas y golpes).
- **`marAbiertoSK`:** la caída. La superficie vista desde abajo (el ¡CHOF! con su corona de espuma: `o.chof` t0), la columna de agua azul que se oscurece al bajar (`o.prof` 0…1), rayos de sol, bancos de peces lejanos.
- **`fondoSK`:** el fondo junto a la ciudad: arena clara, rocas, algas, y el **quiosco de burbujas** (una caseta con burbujas de varios tamaños colgadas como globos y un cartel BURBUJAS · CORTESÍA 15 MIN). La ciudad, al fondo, entre las algas.
- **`bajamarSK`:** la ciudad. Torres de coral con **ventanillas**, archivadores gigantes como edificios, **tubos neumáticos** por los que viajan cápsulas con expedientes, **farolas que son rapes dormidos** con el farolillo encendido (una ronca), relojes, carteles (NEGOCIADO, VENTANILLA, COJA NÚMERO, SILENCIO), cuerdas de cola con postes. Con sitio para **colas en todas las direcciones, hasta en vertical** (los peces los pone K1; tú, los sitios documentados).
  - El cartel **BAJAMAR · CAPITAL ADMINISTRATIVA DEL FONDO · COJA NÚMERO**.
  - El **dispensador de números** y el **marcador** de turno (`o.turno`: 17, 18).
  - La **fachada de la aduana** (DECLARE SU EQUIPAJE), al fondo de una calle.
  - Vistas: la revelación entre las algas, la calle de las colas, el dispensador.
- **`bordeSK`:** el borde de la ciudad sobre el abismo: una farola-rape grande que ronca (con sitio para que SKI se siente encima; coordenadas), la ciudad detrás con sus luces, y delante el azul que cae a negro, con algo lejano que brilla. **`o.brilla`** t0: el fondo empieza a brillar (el salto).
- **Hoja:** `pruebas/bajamar.js` → `pruebas/out/hoja_bajamar.png`, con todos los sitios y encuadres, y lo que cuesta cada uno.

### E2 · `../src/25_negociados.js`
Igual: mundos 2.5D, encuadres `NEG_ENC_SK`, coordenadas, sitios y rendimiento documentados. Son interiores **bajo el agua** (usa `bajAguaSK` de E1 con guarda; mientras no exista, un respaldo sencillo): arquitectura de ministerio antiguo, con coral, latón, madera hinchada y archivadores hasta el techo.
- **`aduanaSK`:** una sala altísima con una **báscula de latón del tamaño de una plaza** (plato con sitio para un personaje; coordenadas), su **aguja** enorme (`o.aguja` 0…1, tiembla y salta), la **campana** y la **luz roja** de alarma (`o.alarma` t0), el pupitre de don Lenguado, y gradas o colas con sitio para peces.
- **`depositoSK`:** el depósito de decomisos: estanterías con cosas con etiqueta (un ancla, una lámpara, una dentadura, un timón, una jaula), con una **balda con sitio para SKI** entre el lote 30 y el 32 (coordenadas), y una **puerta** grande al fondo por la que entra una sombra (`o.sombra` 0…1 oscurece el umbral).
- **`ventanillasSK`:** un pasillo de ventanillas numeradas (3, 9, 14…) con huecos para funcionarios (coordenadas de cada una), el marcador (`o.turno`), el dispensador y carteles. La ventanilla 14 tiene que dejar sitio a un pez globo que se hincha hasta no caber. Y la **puerta** por la que entra don Estoque (primero su espada).
- **`subastasSK`:** la sala de subastas, que es también la del duelo: estrado con mostrador y martillo, **gradas** llenas (sitios para peces), una **primera fila de butacas** (sitio para la Recolectora y su tarro), una pista central amplia para el duelo y la **columna de expedientes** del árbitro (donde se clava don Estoque; coordenadas). Un **reloj** grande (`o.hora`: las doce menos algo, las doce en punto). La **sirena** del desayuno (`o.sirena` t0).
- **`selloSK`:** la Sala del Sello, **una catedral de la burocracia**: naves de archivadores, vidrieras de impresos, y en el centro el **Sello Mayor**, una prensa del tamaño de una casa con dos caras de caucho, **APROBADO** y **DENEGADO**, que gira con una **rueda** (`o.cara`: 0 = DENEGADO, 1 = APROBADO, con el giro) y cae al tirar de una **soga** (`o.cae` t0: baja, ¡PLOM!, polvo de tinta, y se levanta dejando la palabra en azul, enorme). La mesa del sello (coordenadas del papel y de dónde queda el pie de SKI), la palanca donde duerme doña Octavia (coordenadas) y el cabo de la soga (para Brusca).
- **El almacén del final** (`almacenSK` está en `20_decorados.js`; ya se le han añadido opciones envolviéndolo, en `21_setas.js` y `22_dunas.js`: haz lo mismo aquí, sin tocar esos archivos y sin cambiar nada cuando no se pasan tus opciones):
  - el frasco nuevo y brillante **«Pie izq.»** en la caída;
  - el almacén **como sitio donde se está de pie**: el pasillo entre estanterías que no se acaban, sin ninguna luz al fondo, con suelo (coordenadas) para SKI, Brusca y Pliego;
  - el **polvo del suelo** con sitio para la huella (la dibuja K2: `huellaSK`) y para el rastro de babosa (`recRastroSK`, de K2);
  - **un Hueco:** al fondo, en una balda alta, una figura negra con forma de persona, quieta, de éter, hueca (`negHuecoSK`). Que dé frío. No se le ve la cara.
- **Hoja:** `pruebas/negociados.js` → `pruebas/out/hoja_negociados.png`.

### C · `src/65_musica.js` + `../src/30_musica.js`
Mismo sistema que el capítulo 3 (`../cap3/src/65_musica.js`): `filmEventsSK`, `filmAudioInitSK`, `filmBedsSK` y `SON_SK`, con la cabecera (`sonCabeceraSK`).
- **Lo nuevo de la serie** (en `30_musica.js`, si lo pueden usar otros capítulos): arpa, vibráfono, celesta, tuba, clave, castañuelas, la **máquina de escribir** como percusión (tecla, campanilla y retorno de carro), el timbre de mostrador. Los capítulos 1 a 3 tienen que seguir sonando igual: mídelos antes y después.
- **Este capítulo:**
  - **Bajamar:** arpa y vibráfono sobre un colchón grave, con burbujas; todo con un poco de eco de piscina (un filtro de «bajo el agua» en la mezcla que no ensucie las voces);
  - **la burocracia:** un vals de máquinas de escribir, timbres de mostrador y el retorno de carro como platillo; en el montaje de ventanillas (`SKVEN.sale` → `SKVEN.letra`) se acelera hasta el galope y se para en seco;
  - **la Recolectora:** un vals lento y viscoso de tuba y celesta, educadísimo. **Su tema entra antes que ella** (`SKREC.sombra`) y vuelve cada vez que habla;
  - **el duelo:** el tema de SKI a mitad de tempo, con clave y castañuelas a cámara lenta (`SKDUE.lento`), y a tempo normal en el toque (`SKDUE.tic`);
  - **la hora del desayuno:** sirena y un hilo musical de sala de espera;
  - **lo que queda:** el tema de SKI en arpa sola;
  - **el almacén, al final:** el acorde de Grímr y nada más. Silencio con peso;
  - **los sonidos:** el ¡CHOF!, hundirse, el POP de la burbuja (y el «pif» cada vez que encoge), el suspiro colectivo de la cola, el dispensador de números, el marcador, la báscula (aguja, campana de alarma), sellos de caucho (uno y ocho a la vez), el pez globo hinchándose y deshinchándose, el deslizar de la Recolectora, los frascos que tintinean dentro de ella, las espadas bajo el agua (lentas, apagadas), el «tic» del toque, la espada clavándose en los expedientes, la sirena, la soga, el ¡PLOM! del Sello Mayor (dos veces), el éter cubriendo el pie, el martillo de subasta, el lápiz, el ronquido del rape.
- **−14 LUFS ±1** por escena, pico por debajo de 0,85 (el MP4 tiene que salir por debajo de −1 dBTP: en el capítulo 3 hubo que limitarlo después), y la voz ≥ 9 dB sobre el resto (mediana) con `VOZ=1 node pruebas/audio.js`.
- Los instantes finos los publicarán D1 (`aduTiemposSK()`) y D2 (`selTiemposSK()`) en la segunda tanda. Léelos con guarda; mientras no existan, usa las marcas. Te avisaré cuando estén para que ajustes.

### D1 · `src/50_aduana.js` y D2 · `src/60_sello.js` (segunda tanda)
Ruedan como en los capítulos 1 a 3, con las piezas de la primera tanda ya hechas (sus informes van en el encargo):
- planos con intención y cámara con oficio (`cEnc`, los encuadres de E1 y E2), con al menos un plano memorable por escena;
- comedia en los tiempos: las pausas son parte del chiste;
- `POS[who]` para los bocadillos, sin tapar lo que se nombra;
- la burbuja de SKI con `burbujaSK(t)` en todos los planos;
- vida: colas, peces que pasan, cápsulas por los tubos, burbujas;
- sus tiempos publicados para C: `aduTiemposSK()` (D1) y `selTiemposSK()` (D2);
- **D1:** el túnel al principio de `sceneMarSK` tiene que casar con el iris de la cabecera (ver `src/45_intro.js` y cómo lo hacía `../cap3/src/50_mercado.js`). La entrada de la Recolectora es el plano del capítulo: primero su sombra y su música, luego ella. El montaje de ventanillas, con cortes con ritmo.
- **D2:** el duelo a cámara lenta es la escena grande: legible, elegante y gracioso, con estelas de burbujas en cada tajo. El ¡PLOM! del Sello Mayor. El silencio de «Lo que queda». El final en el almacén, que da frío: la huella, el rastro y el Hueco sin que la cámara se pare. La tarjeta final de piedra (**ÉTER: 9 %** · Se anota) y los créditos («4 · Precio por kilo») portando los del capítulo 3 (`../cap3/src/60_ballena.js`, `sceneFinSK`).

## Informe
Al terminar, en tu respuesta final:
- lo que has hecho, con las funciones que exportas y sus opciones (la API exacta, con coordenadas y anclajes: los demás la van a usar);
- las hojas de contacto que hay que mirar;
- lo que pides a los demás (o a mí: marcas, segundos);
- lo que no te ha dado tiempo o queda flojo.

## Los tiempos (de `dialogos.py`)
| Escena | De | A |
|---|---|---|
| SKINT · Intro | 0,0 | 16,8 |
| SKMAR · Aterrizaje | 16,8 | 82,7 |
| SKBAJ · Bajamar | 82,7 | 133,3 |
| SKBAS · La báscula | 133,3 | 226,8 |
| SKREC · La Recolectora | 226,8 | 320,9 |
| SKVEN · Vuelva usted mañana | 320,9 | 388,4 |
| SKDUE · Juicio por esgrima | 388,4 | 474,1 |
| SKSEL · La hora del desayuno | 474,1 | 541,2 |
| SKPER · Persona | 541,2 | 605,8 |
| SKQUE · Lo que queda | 605,8 | 647,2 |
| SKSAL · El siguiente salto | 647,2 | 689,7 |
| SKFIN · Se anota | 689,7 | 705,9 |
