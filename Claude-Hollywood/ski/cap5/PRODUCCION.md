# Las desventuras de SKI · Capítulo 5 «Los Huecos» · contrato de producción

Las mismas reglas y la misma forma de trabajar que en los capítulos 1 a 4 (`../cap4/PRODUCCION.md`). Antes de escribir una línea, léete:
- `GUION.md`, el guion aprobado por el director (las frases exactas y los tiempos mandan en `dialogos.py`: al pasarlo a tiempos se recortaron algunas líneas);
- `dialogos.py` → `src/07_dialogos.js`, los tiempos y las marcas (`python dialogos.py` imprime la línea de tiempo; cada escena lleva encima un comentario que explica sus marcas). Dura **13:16** (tabla al final);
- `../BIBLIA.md`, la biblia de la serie (el éter, Grímr y su secreto, los Huecos, la Recolectora, el tono);
- `src/05_base.js`: `skiEstadoSK(t)` (cómo va vestido SKI en cada momento) y **el dominó**, el reloj del capítulo (`dominoSK(t)`, `clacsSK()`);
- el código del capítulo 4 que se parezca a lo tuyo (`../src/14_reparto4.js`, `15_recolectora.js`, `24_bajamar.js`, `25_negociados.js`, `../cap4/src/5*.js`, `65_musica.js`): es el nivel mínimo;
- el final de `../../LECCIONES.md` (las secciones de SKI, sobre todo «Pulido tras la revisión del director (cap. 3)» y «Notas del director tras la primera proyección (cap. 4)»).

El director aprobó los capítulos 1 a 4. Este tiene que estar a la misma altura con un reto nuevo: **pasa entero en un solo sitio y es el más hablado de la serie**. Para que no canse:
- **El almacén tiene secciones, y cada una tiene su luz y su color.** Es madera de pino, polvo y niebla al fondo de cada pasillo, sin ventanas, pero:
  - **los frascos** (donde aterrizan): el pasillo de siempre (`almacenSK`), cálido de lámpara de campana, con el reflejo morado del éter en el cristal;
  - **las baldas vacías**: una sala de estanterías **exentas, en fila, como las de una biblioteca**, vacías, con todas las etiquetas en blanco. Gris, pálida y fría, con mucho polvo en el aire. Aquí pasa el dominó;
  - **las cajas con runas**: madera más vieja y más oscura, telarañas, runas que guardan un rescoldo ámbar. La sección de los portadores antiguos;
  - **la nave de los Huecos**: se abre el techo. Alta como una iglesia, con luz azul de hielo que cae de arriba (como la cueva del capítulo 1) y el borde violeta de las figuras. En medio, una isla cálida y ridícula: la mesa de té de la Recolectora.
- **El polvo es el «agua» de este mundo:** motas en los haces de luz, nubes al caer algo, huellas en el suelo (las de la bota izquierda de SKI dicen **DENEGADO**), siluetas limpias donde había algo. Y las **pelusas**, bolas de polvo con ojos, que dan vida a todos los planos.
- **Comedia de tiempos y de pausas.** Grímr no sabe mentir: cuando no quiere contestar dice **«Hace frío.»** (siete veces; cada vez con un golpe de luz en las runas de la máscara, y una vez, `SKVIS.FRIO`, con todas encendidas y enorme). El público lo pilla a la segunda.
- **La tristeza llega por sorpresa**, en `SKBUL`: la música se para (`SKBUL.para`), y hay un silencio de seis segundos (`SKBUL.silencio`) con la mano de éter de SKI junto a la de un Hueco. Ese plano es el del capítulo.
- **El reloj es el dominó:** el clac, clac, clac se oye todo el capítulo, se aleja por detrás y vuelve por delante. `dominoSK(t)` dice lo lejos que está; `clacsSK()` da el instante de cada clac.
- **SKI lleva la máscara, a Ganga y los parches de éter** de los capítulos 1 a 4, con la bota izquierda que sella DENEGADO. En `SKVUE.crac` se rompe el **hombro derecho** y el éter lo cubre (`skiEstadoSK`).
- **Dos a la vez:** hay dos momentos en que dos personajes dicen lo mismo a la vez (`SKPAR.silencio`, Grímr y Pliego; `SKVIS.frio4`, Grímr y la Recolectora). La segunda voz va en `DLG2` y se pinta en el lado contrario de la pantalla (lo hace `99_pelicula.js`).

## Lo que el director devolvió en los capítulos 3 y 4 (aquí no pasa)
- **Nadie flota ni se hunde:** lo pintado y lo pisado salen de la misma función; quien está de pie tiene sombra de contacto.
- **Lo que un personaje enseña se ve entero:** el lienzo del sprite se dimensiona para lo que sostiene; ni el decorado ni los bocadillos tapan lo que se nombra (`POS[who]`).
- **Un objeto que comparten dos personajes se dibuja aparte**, anclado a los dos (aquí: SKI con un Hueco a la espalda, la estantería que sujetan diez, la lengua de Pliego midiendo a SKI).
- **Un plano general sin vida está vacío:** pelusas, motas, lámparas que se mecen, el reloj. En bucle, función de `t`, baratas.
- **Nadie queda tapado** por el decorado ni cortado por el borde. Repasa tus escenas enteras, cuadro a cuadro, no solo los instantes de las marcas.
- **Los textos que se leen, se leen:** etiquetas, carteles y papeles van en un inserto o a un tamaño legible a 720p. Sin faltas y con tildes.
- **El género de cada uno:** SKI es un hombre; la máscara y la Recolectora, femenino; Pliego, masculino.

## Las reglas de la casa (no cambian)
- **Sufijo `SK`** y el prefijo de tu módulo. Busca con grep antes de declarar un nombre (`build.py` falla si se repite), en `ski/src`, `ski/cap5/src`, `escenarios/src`, `laboratorio/src`, `personajes/src` y `marcas/src`. **Ojo con los capítulos 1 a 4:** si tu módulo va en `../src/`, tampoco puede repetir un nombre de `ski/cap1/src` … `ski/cap4/src` (el capítulo 1 ya tiene `ruiHuecoGridSK` y compañía).
- **Sin `ctx.filter` en cada cuadro.** Desenfoca una vez en la carga. Todo es función de `t`. `drawImage(ctx.canvas, …)` cuesta ~40 ms: evítalo por cuadro.
- **La carga:** lo que pintes al cargar va condicionado a este capítulo (`typeof SKBUL !== 'undefined'`) o se pinta perezoso al primer uso, para no cargar a los capítulos 1 a 4. Y al revés: lo de Bajamar no se pinta aquí. Si algo del capítulo 4 que necesitas está condicionado a `SKBAJ` (la Recolectora, el almacén de pie), amplía la condición sin cambiar lo que hace en el 4.
- **Los capítulos 1 a 4 tienen que seguir construyendo y viéndose igual** si tocas algo de `../src/`: construye el que más se parezca con tu etiqueta (`cd ../cap4 && python build.py --tag X`) y compara cuadros antes y después.
- `dialogos.py`, `src/05_base.js` y `src/99_pelicula.js` son míos: pide en tu informe las marcas o los segundos que necesites.
- Solo tocas tus archivos. Si necesitas algo de otro módulo, lo pides en tu informe y mientras tanto pones una guarda y un respaldo sencillo (`typeof fn === 'function'`).
- **Guarda tu archivo solo cuando pase `node --check`**, porque los demás construyen con él a la vez que tú. Cambios grandes: prepáralos aparte y cópialos de una vez.
- Construye con tu etiqueta: `python build.py --tag k1` (o la tuya) y prueba con `SK_TAG=k1 node pruebas/fotos.js …` / `pruebas/hojas.js`.
- **Un navegador a la vez** (el tuyo), y antes de abrirlo, `free -m`: más de 3000 libres. Ciérralo siempre (también si falla). La máquina tiene 4 núcleos y la compartís: las pruebas esperan hasta 900 s.
- Borra tus `dist/ski-cap5-<tag>*.html` y tus capturas de prueba al terminar. Deja solo las hojas que cites en tu informe.
- **Mira tus hojas de contacto** (con la herramienta de leer imágenes) antes de dar nada por bueno: lo que no has visto no está hecho.
- Nada de commits ni de `git`.
- En audio, dentro de `at(t, a => …)` la `a` es tiempo de audio: las duraciones se calculan con tiempos de película.
- Sin gore. El éter es negro con reflejo morado. Los Huecos dan frío y pena, no asco.

## Cómo está montado
- `build.py`: el motor, lo común de la serie (`../src/`: `ski.js` y los módulos numerados) y `src/`.
- `src/99_pelicula.js` (`ESCENAS_SK`): las funciones de cada escena. Mientras una no existe, sale una tarjeta negra con su nombre.
- `src/45_intro.js`: la cabecera (ya está). Su iris se abre sobre `sceneInventarioSK` clavada en su primer cuadro.
- `src/05_base.js`: `LOAD_SK`, `POS`, `SKK`, `skiEstadoSK(t)`, `dominoSK(t)` y `clacsSK()`.
- **La segunda vuelta (dirección):** el escenario a contraluz y los planos nuevos viven en módulos propios, sobre las piezas de `../src/`:
  - `src/51_apertura.js`: la luz de los frascos, el cartel **CERRADO POR INVENTARIO**, la sombra con chistera y la carrera del dominó (`apeCarreraSK`);
  - `src/52_baldas.js`: la isla de luz de las baldas vacías y el plano del pasillo redondo (`balAnilloSK`);
  - `src/53_estampida.js`: la estampida (de frente, de perfil, el río);
  - `src/55_te.js`: la visita en la nave a contraluz (`teNaveSK`), la balda vista hacia fuera (`teBaldaSK`) y el ojo de la Recolectora (`teOjoSK`);
  - `src/56_ola.js`: el escenario (`olaEscenaSK`, `olaMontonSK`) y sus piezas (halo, polvo, astillas, golpe);
  - `src/57_climax.js`: los planos de `SKVUE` y `sceneVueltaSK`;
  - `src/59_regreso.js`: `SKNUE`, `SKDEC` y `SKSAL` a contraluz, el dominó al revés (`regSubeSK`) y la luz por debajo de la puerta (`regPuertaSK`).
  - Para que una silueta negra se lea: halo (`olaAuraSK`) pintado justo detrás de la figura. `LGT`/`LGF` se suman por encima de todo y la lavan.
- Pruebas en `pruebas/`: `fotos.js` (fotos y `BARRIDO=0.5`), `hojas.js` (hojas de contacto), `audio.js` (LUFS, pico y voz) y `coste.js`.
- Quién habla (`who` en los diálogos): `ski`, `grimr`, `pliego`, `recolectora`. Brusca, los Huecos y las pelusas no hablan.

## Reparto
Dos tandas. La primera hace las piezas; la segunda rueda con ellas ya hechas.

| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **K1** | `../src/16_huecos.js` | `hue` | Los Huecos, las pelusas, la utilería y los insertos |
| 1 | **K2** | `../src/ski.js`, `../src/10_reparto.js`, `../src/11_reparto2.js` y `../src/15_recolectora.js` | (los suyos) | Lo nuevo de SKI, Brusca, Pliego y la Recolectora |
| 1 | **E1** | `../src/26_almacen.js` | `alm` | El almacén recorrido: las cuatro secciones, sus sitios y sus encuadres |
| 1 | **E2** | `../src/27_domino.js` | `dom` | Lo que se mueve: el dominó de estanterías, el salto y la cara de porcelana |
| 1 | **C** | `src/65_musica.js` y `../src/30_musica.js` | `son` / `m5` | La música y el sonido |
| 2 | **D1** | `src/50_inventario.js` | `inv` | Escenas 1–3: `sceneInventarioSK`, `scenePartidaSK`, `scenePaseoSK` |
| 2 | **D2** | `src/54_visita.js` | `vis` | Escenas 4–6: `sceneVisitaSK`, `sceneBultosSK`, `sceneDocumentacionSK` |
| 2 | **D3** | `src/58_vuelta.js` | `vue` | Escenas 7–11: `sceneVueltaSK`, `sceneNueveSK`, `sceneDecimoSK`, `sceneSaltoSK`, `sceneFinSK` |

## Qué hace falta

### K1 · `../src/16_huecos.js`
Al nivel del reparto de los capítulos 1 a 4, en el mundo 2.5D, con lo necesario para pintarlos con `put_`.
- **Los Huecos** (nueve). Figuras de éter negro con el borde violeta, **con la misma planta que SKI** (parte de la rejilla de SKI, como hizo el capítulo 1 en `../cap1/src/60_ruinas.js`: `ruiHuecoGridSK`; aquel código es del capítulo 1 y no se puede llamar desde aquí: haz el tuyo, mejor). El pecho y el vientre abiertos y vacíos, los ojos vacíos. Duros como el hierro. Que den frío: un brillo de escarcha en los bordes, ningún movimiento.
  - **Nueve distintos** con semilla: cada uno parado en una postura (guardia, tajo, golpe, reposo…), con pequeñas diferencias de silueta (uno con capucha, otro con casco, otro más bajo). **Uno es más pequeño** (el que la Recolectora lleva dentro). Se parecen a SKI porque «la máscara da la forma»: tiene que notarse el parecido cuando SKI pone uno de pie delante de él.
  - Cada uno con su **etiqueta de runas** atada a la muñeca (`skuggi`) y, opcional, la **etiqueta de frasco** de la Recolectora pegada en la frente (`o.lote`: 1…9; sin ella cuando Brusca se la ha comido).
  - Uno lleva **una familia de pelusas anidada en el pecho** (`o.nido`).
  - Posiciones: de pie en su nicho; **a la espalda de SKI** y **uno en cada hombro** (anclajes documentados para K2 y los D); **volcándose rígido** (`o.vuelco` 0…1, sin doblarse: es una estatua) y **encajado de puntal** entre una estantería inclinada y el suelo (cada postura es un puntal distinto); **recién salido de la Recolectora**, brillante de baba (`o.baba` 0…1).
  - La **mano** del Hueco junto a la mano de éter de SKI: un inserto en grande (`hueManosSK`), las dos iguales. Es el plano del capítulo: cuídalo.
  - La **silueta limpia en el polvo** que deja cada uno en su nicho.
- **Las pelusas.** Bolas de polvo con ojos (dos puntos brillantes, sin boca), de varios tamaños, con semilla.
  - Animaciones: `asoma` (ojos bajo una balda), `esconde`, `huele` (se acerca a una huella, la «lee» y **la rodea**), `anda`, `susto`, `familia` (en el nido: una grande y tres pequeñas mirando), `estampida` (**cientos** cruzando el plano: tiene que ser barato, sprites horneados), `cuadrilla` (empujando entre muchas una estantería caída para levantarla), `aterriza` (una cae sobre la cabeza de SKI y se queda).
- **Utilería** (en el mundo y, donde se lee, en inserto):
  - la **caja con runas** abierta, con una **bota**, una **cuchara** y un **contrato antiguo** doblado (y la etiqueta de la caja, que Brusca se come);
  - las **etiquetas en blanco** de las baldas vacías (una que Brusca arranca);
  - la **mesa plegable** con mantel, la **tetera** humeante (con y sin tapa), **dos tazas** (una que tiembla en su plato, las dos que saltan), la **romana** de bolsillo; la mesa plegada;
  - las etiquetas **LOTE 1** … **LOTE 9**;
  - la **etiqueta de runas** en inserto: **skuggi** (grande, a la luz), y su reverso con lo que escribe SKI con el dedo: **SKI** y, debajo, **NO HAY PRISA** (`o.u` 0…1: se va escribiendo en negro de éter); colgada de un clavo;
  - el **contrato** de Pliego en la lengua: «Porte de nueve bultos», con la firma de SKI (inserto);
  - el **libro de Pliego**, la página de las dos columnas: **ENTRA: éter, un hombro.** / **SALE:** y un hueco en blanco (inserto);
  - el cartel **PEDIDOS · CERRADO** (lo coloca E1; tú, el dibujo, si E1 no lo trae).
- **Hoja:** `pruebas/huecos.js` (copia `../cap4/pruebas/reparto4.js`) → `pruebas/out/hoja_huecos.png` (los nueve, las posiciones, las pelusas) y `pruebas/out/hoja_utileria5.png`.

### K2 · `../src/ski.js`, `10_reparto.js`, `11_reparto2.js` + `../src/15_recolectora.js`
**`ski.js` es el corazón de la serie.** Los capítulos 1 a 4 tienen que seguir viéndose igual: construye `../cap4` con `--tag k2` y compara cuadros antes y después.
- **El parche nuevo:** `hombroD` (el hombro derecho), simétrico del izquierdo, con `o.hombroU` 0…1 (el éter sube por la tela y se cierra, con su reflejo morado).
- **Grímr, la máscara:** el golpe de runas de «Hace frío» (`o.runas` 0…1: un destello; a 2, todas encendidas, la máscara casi blanca de ámbar, para `SKVIS.FRIO`).
- **Animaciones nuevas de SKI** (en 3/4 y de lado o de espaldas donde haga falta):
  - `cruz`: de pie con los brazos en cruz, como en el sastre (aburrido; se cuenta los dedos: `o.cuenta`);
  - `apoyado`: apoyado con chulería en una estantería, y el susto cuando cede;
  - `agachado`: en cuclillas, mirando algo en el suelo; y señalar el suelo;
  - `abreCaja`: abrir una caja, sacar un papel, guardarlo; y `mano`: poner la mano delante de Brusca («Ese no.»);
  - `senala`: señalar atrás y adelante; `escucha`: parado, con la cabeza ladeada;
  - `firma`: firmar sin leer sobre la lengua de Pliego;
  - `trepa`: trepar a una balda alta; `bajaBalda`: bajar;
  - `carga`: cargarse una figura rígida a la espalda; `carga2`: llevar una en cada hombro (los Huecos los dibuja K1: documenta los anclajes);
  - `miraPecho`: asomarse al agujero del pecho de una figura; `ponePie`: ponerla de pie delante de él;
  - `miraMano`: mirarse la mano de éter y ponerla junto a otra (el silencio);
  - `leeEtiqueta`: coger una etiqueta de una muñeca y girarla hacia la luz; ir de una a otra cada vez más deprisa;
  - `aguanta`: de espaldas contra una estantería que se le cae encima, aguantando, resbalando un palmo (`o.resbala`); con **Ganga clavada de puntal**, que se dobla hacia el otro lado y un segundo está **recta** (`o.recta` 0…1) y vuelve (¡boing!); el crac del hombro; mover un hombro y luego el otro;
  - `limpia`: quitarle el polvo a una figura con la manga;
  - `palpa`: palpar una puerta buscando el pomo;
  - `escribeDedo`: descolgar una etiqueta, darle la vuelta y escribir con el índice derecho (que es de éter y pinta negro); colgarla;
  - `sentadoBalda` (ya existe del capítulo 4): ahora con los pies colgando en la balda de los Huecos, y `rasca`: rascarle la cabeza a Brusca sin mirar, con la mano izquierda;
  - `miraAtras`: mirar atrás por encima del hombro antes de caer.
- **Brusca** (`10_reparto.js`): `comeEtiqueta` (arranca una etiqueta de una balda, de una caja o de una frente, y se la come), `estira` (el cuello hacia un papel), `digna`, `subida` (subida a una balda, como se suben las cabras), `masticaMira` (mastica mirando fijamente a alguien), `lameton` (un lametón de prueba y **cara de asco**), `carrerilla` y `topetazo`, `empuja` (saltar por la balda empujando figuras con la cabeza), `apoyaHombro` y `apoyaPierna` (apoya la cabeza; cierra los ojos).
- **Pliego** (`11_reparto2.js`): `encantado` (abre la tapa de golpe), `mide` (la lengua como cinta métrica, tocando a SKI con la punta), `pluma` (esperando con la pluma en alto), `saltitos` (andar), `prueba` (probar un papel con la punta de la lengua), `contrato` (la lengua desenrollada con el contrato), `calzo` (metido debajo de una pata, aguantando), `leeLengua`, `escribe` y `cierra` (cerrar la tapa con el libro dentro).
- **La Recolectora** (`15_recolectora.js`; amplía su carga a este capítulo):
  - **con una figura dentro** (`o.dentro`: un Hueco pequeño flotando de pie entre los frascos, como en gelatina; lo dibuja K1 si existe, y si no una silueta) y sin ella;
  - `sirve` (sirve una taza con un seudópodo), `costados` (enseña los costados: no tiene con qué), `senalaFrasco` (se señala un frasco de dentro con un papel enrollado: la «copia»), `tapa` (le pone la tapa a la tetera), `blup` (expulsa la figura por un costado), `verguenza` (se quita la chistera, avergonzada), `pliega` (pliega la mesa), `aplana` (se aplana y **pasa por debajo de una puerta**: `o.u`);
  - el tarro con **`o.kg`**: '6,3 kg' y, tachado, '7,1 kg';
  - su rastro, ya en el suelo del almacén (existe: `recRastroSK`).
- **Hojas:** `pruebas/out/hoja_ski5.png` (lo nuevo de SKI), `hoja_brusca_pliego5.png` y `hoja_recolectora5.png`.

### E1 · `../src/26_almacen.js`
Mundos 2.5D del motor, al nivel de `24_bajamar.js` y `25_negociados.js`, con coordenadas, sitios, encuadres (`ALM_ENC_SK`) y rendimiento documentados. El almacén de siempre es `almacenSK` (`20_decorados.js`, envuelto en `21_setas.js`, `22_dunas.js` y `25_negociados.js`, que ya le dio `o.dePie`, `o.polvo`, `o.hueco`): **tiene que reconocerse**, misma madera y mismas lámparas. No toques esos archivos; envuélvelo o haz funciones nuevas con su paleta.
- **El kit, lo primero** (lo usa E2 para el dominó: escríbelo y guárdalo pronto): `almEstanteSK(put_, t, x, z, o)`, **una estantería exenta** (como las de una biblioteca: dos caras, baldas, etiquetas en blanco), que se puede dibujar **volcada** (`o.vuelco` 0…1, girando sobre su base hacia `o.hacia`) y caída sobre otra; y `almPolvoSK` (una nube de polvo en un punto, `t0`) y `almMotasSK` (las motas en el aire de todo el capítulo, por capas, baratas).
- **`almFrascosSK`:** el pasillo de los frascos, donde aterrizan (parte de `almacenSK` con `o.dePie`). Los **cinco recipientes de SKI bien legibles en un plano** detrás de él: **«Pierna izq. (parcial)»**, **«Hombro izq.»**, **«Mano dcha.»**, la caja de **«Índice dcho.»** y **«Pie izq.»**. Y el final de `SKVUE`: un frasco vacío junto a «Hombro izq.» **se llena solo** (`o.llena` t0: plop) y su etiqueta **se escribe sola** con letra de mano, **«Hombro dcho.»** (`o.escribe` t0). La pareja.
- **`almVaciasSK`:** la sala de las baldas vacías: estanterías exentas en fila que se pierden en la niebla, con etiquetas en blanco; pasillo lateral por donde anda el grupo. Sitio para que SKI se apoye en la primera. (La caída la anima E2 con tu kit: deja documentado dónde está cada estantería.)
- **`almCajasSK`:** la sección de las cajas con runas (madera vieja, telarañas, runas con rescoldo ámbar), con una caja a la altura de SKI que se abre (`o.caja` 0…1) y sitio para Pliego y Brusca.
- **`almNaveSK`:** la nave de los Huecos. Alta, con luz azul de hielo desde arriba. Contiene:
  - **la balda de los diez nichos:** larga, de pino, a la altura de la cabeza de SKI (hay que trepar), con **diez sitios** (coordenadas de cada uno y del borde donde se sienta SKI) y polvo; el décimo, a la derecha, **limpio, con un clavo** para la etiqueta;
  - el sitio de **la mesa de té**, en medio, donde acaba el rastro;
  - la **última estantería exenta** en pie, entre el dominó que llega y la balda de los Huecos (coordenadas: es la que sujeta SKI);
  - el lado por donde **llega el dominó** entre la niebla;
  - una **puerta de madera sin pomo**, con una rendija debajo, y al lado una **ventanilla con la persiana echada** y el cartel con polvo **PEDIDOS · CERRADO**. Discretas hasta que la cámara va a ellas.
- **Vistas con oficio:** el plano general de cada sección, el travelling del paseo, el contrapicado de la nave, el plano desde arriba de la balda con la mesa abajo, y el **viaje de la cámara sola** por el pasillo desde la nave hasta los frascos (`SKVUE.viaje`).
- Las **huellas** (`huellaSK`) y el **rastro** (`recRastroSK`) ya existen (K2, capítulo 4): da los sitios (`D.huellas`, `D.rastro`).
- **Hoja:** `pruebas/almacen5.js` (copia `../cap4/pruebas/negociados.js`) → `pruebas/out/hoja_almacen5.png`, con todos los sitios y encuadres, y lo que cuesta cada uno.

### E2 · `../src/27_domino.js`
- **El dominó** (con el kit de E1: `almEstanteSK`, `almPolvoSK`; con guarda y un respaldo propio mientras no exista, con la paleta de `almacenSK`):
  - `domCaeSK`: **la ida**. La primera estantería se vence (SKI apoyado: `SKINV.clac`), cae sobre la siguiente, y esa sobre la otra, en fila hacia la niebla, cada vez más lejos y más pequeñas, con polvo en cada golpe. Los instantes salen de `clacsSK()`.
  - `domLlegaSK`: **la vuelta**. De la niebla, por el otro lado de la nave, llegan cayendo hacia la cámara, cada una más grande en cuadro (`SKVUE.llegan` → `clac1`). Tiene que dar miedo y risa.
  - **el montón**: la que le cae encima a SKI en `clac1`, otra en `nobasta + 0,9`, la última en `clac2`; la estantería que sujeta SKI inclinada, **con los anclajes de los puntales** (los diez sitios de la fila: nueve Huecos y SKI) y cuánto resbala;
  - `domLevantaSK`: al fondo, las pelusas levantando las estanterías caídas, una a una (las pelusas son de K1: guarda y respaldo).
- **El salto:** el suelo del almacén que empieza a brillar (`SKSAL.brilla`; mira cómo lo hacen `almacenSK` con `o.brilla` y los capítulos anteriores), se abre (`SKSAL.abre`), la caída por el túnel de mundos (`tunelMundosSK` existe) y **el vistazo del capítulo 6**: `domPorcelanaSK`, una **cara de porcelana del tamaño de una luna** que abre **un ojo de cristal** (clic), con craquelado fino, colorete y pestañas pintadas; alrededor, un cielo de papel pintado con florecitas. Inquietante y bonita. Es un instante (`SKSAL.porcelana`, 3,6 s), pero es la imagen con la que se va el público.
- **Hoja:** `pruebas/domino.js` → `pruebas/out/hoja_domino.png` (la ida, la vuelta, el montón, la porcelana), con lo que cuesta cada cosa.

### C · `src/65_musica.js` + `../src/30_musica.js`
Mismo sistema que el capítulo 4 (`../cap4/src/65_musica.js`): `filmEventsSK`, `filmAudioInitSK`, `filmBedsSK` y `SON_SK`, con la cabecera (`sonCabeceraSK`). Los capítulos 1 a 4 tienen que seguir sonando igual si tocas `30_musica.js`: mídelos antes y después.
- **El almacén:** el acorde de Grímr, por fin desplegado: un órgano de fuelle muy lento, con madera que cruje. Seco, con un eco largo y lejano (una reverberación de sala grande que no ensucie las voces).
- **El dominó:** **el clac es el metrónomo del capítulo** (`clacsSK()` da cada instante, con `L`, lo lejos que está, y `lado`). Lejos: un golpe sordo y pequeño, con eco, por la izquierda o por la derecha según `lado`. Cerca: madera contra madera, con cuerpo. La música va a su pulso: casi nada cuando está lejos, apretada cuando vuelve. En `SKVUE` (de `llegan` a `clac2`), percusión de madera en acelerando.
- **El inventario** (`SKPAR`): ábaco, lápiz y una campanilla de caja registradora cuando una partida cuadra («Presente.»). Grímr y Pliego juntos: un contrapunto a dos voces muy tieso.
- **La Recolectora:** su vals de tuba y celesta del capítulo 4, ahora con cucharilla y porcelana. Entra en `SKVIS.nave`.
- **Los Huecos:** el tema de SKI tocado con **botellas sopladas**, con notas que faltan. En la fila de diez (`SKVUE.diez`), SKI pone las que faltaban y suena entero.
- **`SKBUL.para`: la música se para en seco.** Hasta `SKBUL.igual` solo queda el clac, lejos, y el aire de la sala. Es el silencio más largo de la serie: que pese.
- **El décimo sitio** (`SKDEC`): el tema de SKI en arpa sola, como al final del capítulo 4, pero terminando en el acorde de Grímr.
- **«Hace frío»:** un golpe seco de carámbano, siempre el mismo, en `frio1`…`frio7` (y enorme en `SKVIS.FRIO`). A la tercera, el público se ríe antes de la frase.
- **Los sonidos:** pasos en tablas con polvo; la bota que sella; Brusca arrancando y masticando papel; la lengua de Pliego; las pelusas (chillidos agudísimos y cortos, a coro; la estampida); la caja que se abre; el deslizar de la Recolectora y sus frascos; la tetera, la taza que tiembla, las tazas que saltan; el lametón; trepar a la balda; un Hueco que se carga (hueco, como una campana sorda); la etiqueta al girar; el ¡boing! de Ganga; el topetazo; los Huecos cayendo rígidos y encajando (golpes de hierro frío, cada uno una nota: al encajar los nueve suenan como un acorde); el ¡blup!; el **crac** del hombro y el éter cerrándose; el **plop** del frasco y el lápiz que escribe solo; el plop con eco; el lápiz de la Recolectora; aplanarse bajo la puerta; la puerta palpada; escribir con el dedo; el suelo que brilla y se abre; el **clic** del ojo de porcelana; y, en la tarjeta final, muy lejos, un último clac (`SKFIN.clac`).
- **−14 LUFS ±1** por escena (el silencio de `SKBUL` se mide aparte), pico por debajo de 0,85 (el MP4 tiene que salir por debajo de −1 dBTP), y la voz ≥ 9 dB sobre el resto (mediana) con `VOZ=1 node pruebas/audio.js`.
- Los instantes finos los publicarán D1 (`invTiemposSK()`), D2 (`visTiemposSK()`) y D3 (`vueTiemposSK()`) en la segunda tanda. Léelos con guarda; mientras no existan, usa las marcas. Te avisaré cuando estén para que ajustes.

### D1 · `src/50_inventario.js`, D2 · `src/54_visita.js` y D3 · `src/58_vuelta.js` (segunda tanda)
Ruedan como en los capítulos 1 a 4, con las piezas de la primera tanda ya hechas (sus informes van en el encargo):
- planos con intención y cámara con oficio (`cEnc`, los encuadres de E1), con al menos un plano memorable por escena; **como todo pasa en un sitio, la variedad la pone la cámara:** generales, insertos, contrapicados, planos desde arriba, travellings;
- comedia en los tiempos: las pausas son parte del chiste;
- `POS[who]` para los bocadillos, sin tapar lo que se nombra;
- SKI siempre con `skiEstadoSK(t)`; el golpe de runas en cada «Hace frío»;
- vida: pelusas, motas, lámparas, el dominó oyéndose (y viéndose, cuando toca);
- continuidad entre escenas y entre agentes: los sitios acordados están en `SKK` (`src/05_base.js`);
- sus tiempos publicados para C: `invTiemposSK()`, `visTiemposSK()` y `vueTiemposSK()`;
- **lo acordado entre escenas** está en `src/05_base.js`: `SKK.nave` (dónde está cada uno alrededor de la mesa: así acaba `SKDOC` y así empieza `SKVUE`), `SKK.hueco` (quién es quién), `lotesSK(t)` (qué etiquetas LOTE quedan), `nidoSK(t)` (si la familia de pelusas está en el pecho del Hueco 0) y `runasFrioSK(t)` (el golpe de runas; `skiEstadoSK(t)` ya lo lleva). Al empezar `SKDOC` y `SKVUE`, los Huecos 0…7 están en sus nichos 0…7; el 8, dentro de la Recolectora.
- **D1:** el primer cuadro de `sceneInventarioSK` casa con el final del capítulo 4 y con el iris de la cabecera (con `t < SKINV.A` pinta su primer cuadro, quieto). Los cinco recipientes detrás de SKI, enfocados para el público sin que él los mire. El dominó yéndose es el plano de la escena 1. El recuento, como en el sastre. El paseo es un travelling con secciones.
- **D2:** la mesa de té en mitad de la nave. `SKVIS.FRIO`. Los dos bocadillos a la vez por encima de la cabeza de SKI. **`SKBUL` es el corazón del capítulo:** la balda, el Hueco a la espalda, las pelusas en el pecho, las dos manos, el silencio, las nueve etiquetas cada vez más deprisa. Brusca comiéndose los lotes mirando a la Recolectora. La estampida.
- **D3:** `SKVUE` es la escena grande de acción: el dominó que llega, SKI aguantando, Ganga recta un segundo, los Huecos cayendo de puntales uno a uno, **el plano general de las diez figuras en fila** (nueve negras y una en color), el crac, y la cámara que se va sola hasta el frasco. El montaje de devolverlos de dos en dos. La Recolectora pasando por debajo de la puerta y **PEDIDOS · CERRADO** un segundo de más. El décimo sitio: la etiqueta, Brusca apoyada, la página de Pliego. El salto y la cara de porcelana. La tarjeta final de piedra (**ÉTER: 11 %** · Se anota) y los créditos («5 · Los Huecos») portando los del capítulo 4 (`../cap4/src/58_queda.js`, `sceneFinSK`), con el último clac.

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
| SKINV · Cerrado por inventario | 16,8 | 90,1 |
| SKPAR · Partida doble | 90,1 | 155,6 |
| SKPAS · El paseo | 155,6 | 222,7 |
| SKVIS · La visita | 222,7 | 311,3 |
| SKBUL · Los bultos | 311,3 | 405,6 |
| SKDOC · Documentación | 405,6 | 474,8 |
| SKVUE · La vuelta | 474,8 | 573,9 |
| SKNUE · Nueve bultos | 573,9 | 646,4 |
| SKDEC · El décimo sitio | 646,4 | 707,6 |
| SKSAL · El siguiente salto | 707,6 | 750,0 |
| SKFIN · Se anota | 750,0 | 767,9 |
