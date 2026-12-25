# Las desventuras de SKI · Capítulo 12 ½ «Papel mojado» · contrato de producción

El único capítulo de cartón de la serie. **Léete primero**, en este orden:
1. `GUION.md`, entero: es corto y es la película.
2. `dialogos.py`: los tiempos. **El comentario encima de cada escena explica cada marca: es la lista de lo que pasa.** Si no coincide con el guion, manda `dialogos.py`. `python3 dialogos.py` imprime la línea de tiempo.
3. `src/05_base.js`: `tintaSK`, `eterSK`, `gotasSK`, `vuelvenSK`, `PASAN_SK`, `pasaSK`, `paginaSK`, `clacSK`, `lluviaSK`, `nubeSK`, `tardeSK`, `cercoSK`, `mojadaSK`, `skiEstadoSK`, `TMK`. Todo lo que cambia con el capítulo sale de ahí.
4. `src/carton/05_kit.js` y `src/carton/10_libro.js`: las ayudas y el libro. `src/carton/20_pueblo.js` y `35_pasa.js`: ejemplos cortos que funcionan.
5. El corto del que nace todo, `../papel-mojado/src/`, que el director puntuó con un 10/10: es la vara de medir.
6. La referencia del motor de cartón: `/home/user/Claude-Hollywood/plugins/almagre-2-5d/skills/almagre-2-5d/references/{API,ESCENA,PERSONAJES}.md`. **El motor no se edita.**

## Cómo está montado
Dos motores en un HTML. El **anfitrión** es el de la serie (reproductor, bocadillos, sonido, el almacén, los personajes de siempre): `src/*.js`. Dentro va encerrado el de **cartón**: `src/carton/*.js`, en un cierre `CARTON`. Lo de dentro ve los nombres de fuera (`SKI`, `ELENCO`, `elencoCanvas`, `ski12SK`, `tintaSK`, las marcas `SKRET`…); lo de fuera solo ve `CARTON`. `build.py` falla si un nombre se repite dentro del mismo ámbito: **pon tu prefijo a todo**.

**El libro** es una sola escena de cartón, `libro`. La página que se pisa va de x −660 a 660 y de z −70 (delante) a 760 (el lomo); el fondo es la otra página, de pie, de 830 cm. La cubierta asoma 66 cm por delante, a y −15. 1 unidad = 1 cm; x derecha, y arriba, z hacia el fondo; la cámara mira hacia +z.
- `actua(t0, t1, (t, D) => …)`: lo que pasa sobre el libro entre dos instantes (es como se escriben las escenas).
- `toma(t0, 'libro', cámara | t => cámara, { nombre, entra, post })`: los planos. `travel`, `orbita`, `encuadra`, `temblor` del motor.
- `levanta(n, [[pieza, x, z, espejo, giro, esc]…], t => i => 0…1)`: los desplegables de la página n (0 plano, 1 de pie, −1 no existe).
- `PAGS[n] = { suelo, fondo }` y `LUCES[n] = t => luz`.
- **Un personaje:** `D.persona(id, pieza, { en: [x, z], giro, vuelta, anda, rec, inclina, alabeo, gira, fijo, quien, base })` → `{ punto('mano') }`. `quien` es el id que habla (si no, el propio id): con eso el bocadillo se coloca solo.
- **SKI:** `D.ski({ en, vista, anim, i, u, t0, tinta, …ruta(t, puntos) })`: el mismo dibujo del capítulo 12 (`../cap12/src/10_ski12.js`), con la tinta que le toque. Vistas: `frente`, `tres4`, `lado`, `espalda`.
- **Doblar a alguien** por donde haga falta: `D.plegado(id, pieza, { cortes: [cm…], angs: [grados…] })`. **Colgado del borde y resbalando** al pasar la página: `D.cuelga`, `D.resbala`.
- **Dibujar:** `new Px(ancho, alto)` con `rect`, `bola`, `linea`, `pon`, `contorno`, y `.acaba(2.6, [columna, fila] del pie)`; `rampa(color, n)`, `tri`, `muerde`, `unaVez(f)`. Todo recorte que se use más de una vez se guarda (`unaVez` o un mapa por postura): crear una pieza por cuadro atasca la gráfica.
- `bocaC(quien, t)`: si tiene la boca abierta en ese instante. `claves(t, [[t, v]…])`, `en01`, `muelle`, `entre`.
- **Para la música:** `TMK.<escena> = { … }` con los instantes finos y nombres claros.

## Qué tiene de especial (manda sobre todo lo demás)
1. **La cara de SKI, de cerca: NINGUNA VEZ.** Norma del director. Ni primer plano ni inserto de la máscara. Acercar la cámara al muñeco sí vale. En «No lo noto» se ven el brazo blanco y la mano izquierda; en «Gracias» se ve a Doña Doblez. Los primeros planos de los demás le encantan.
2. **Es papel, y el papel tiene sus gracias:** cae de lado a lado, se dobla por una línea, se ve de canto, se marca, se moja, resbala. Cada escena necesita al menos una cosa que solo pueda pasar aquí.
3. **El canto (SKI de lado que desaparece) sale cuatro veces como mucho** en todo el capítulo: `SKRET.gira` (es suyo), `SKMAR` una, `SKPA7` una, y una de reserva. Nadie más lo usa.
4. **Todo es de papel menos la nube y la pelusa.** La nube tiene volumen de verdad (esferas) y da un poco de miedo. Pliego es una caja: tiene seis lados, pero es cartón.
5. **La tinta es suya y se ve irse.** `tintaSK(t)` manda. La **mano izquierda es de carne y con guante** y no pierde nada: nunca se confunde con la derecha. La que toca, coge, dobla y encuentra el pliegue es la izquierda.
6. **Blanco sobre blanco** (página 4): se lee por la sombra, el canto y el contorno a lápiz. Ninguna sombra negra: azulada o tostada.
7. **Nadie es malo y nadie llora a gritos.** El pueblo es amable de verdad: no hay truco. Lo gracioso y lo tierno, sin subrayar.
8. **Sin gore.** La tinta es tinta.
9. **Los tres planos del capítulo:** la página que se levanta con todos resbalando; la cola de vecinos con cucuruchos sobre el blanco; la cuerda de tender al atardecer. Que se quieran enmarcar.
10. **Prohibido:** escribir el nombre que SKI tenía antes; gastar «Porque alguien tiene que hacerlo» (es del 16); el chiste de las sobras; comentar en ningún texto visible que el tema de SKI va perdiendo notas. SKI es hombre.

## Medidas
SKI, 156. Doña Doblez, 112. Brusca, 127. Pliego, 72 de alto y 74 de ancho. La pelusa, 30. Tía Factura, una tira de 40 de ancho y hasta 620 de largo; de pie, 170. Abuelo Pergamino, enrollado 66 de alto; abierto, 150 de ancho. Primo Avión, 120 de largo. Un confeti, 22–30. La vecina, 140; los demás vecinos, 100–155. Don Secante, 150 de alto y 118 de ancho. El dragón, 430 de largo y 330 de alto. El caballero, 195.

**Estilo.** Píxel de 2,6 cm, luz desde arriba a la izquierda, rampas de 4–6 tonos con trama, contorno oscuro de su propio color (no negro) y colores de imprenta infantil antigua: crema, coral, mostaza, verde agua, azul lavado, malva. Que cada personaje parezca **hecho de su papel**: la factura, con columnas de números; el pergamino, tostado y con lacre; el confeti, un círculo con cara; los vecinos, recortables de vestir con sus pestañas blancas en los hombros. Ojos sencillos, mucha postura.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **DOB** | `src/carton/12_doblez.js` | `dob` | Doña Doblez, la hoja abierta, los siete pasos y el pato |
| 1 | **VEC** | `src/carton/13_vecinos.js`, `src/16_bocadillos.js` | `vec`, `boc` | La familia, los confetis, los vecinos, Don Secante; todos los bocadillos |
| 1 | **VIA** | `src/carton/14_viajeros.js` | `via` | SKI de cartón y sus posturas, la careta y su goma, Brusca, Pliego y la pelusa |
| 1 | **PUE** | `src/carton/20_pueblo.js`, `23_blanco.js` | `pue`, `bla` | El pueblo, la fuente, la nube, la lluvia, la página en blanco, la cuerda de tender y el abanico |
| 1 | **MAR** | `src/carton/21_mar.js`, `17_insertos.js` | `mar`, `ins` | La página del mar; los primeros planos dibujados aparte |
| 1 | **CAS** | `src/carton/22_castillo.js` | `cas` | La página del castillo, el dragón y el caballero |
| 1 | **INT** | `src/carton/60_mesa.js`, `src/45_intro.js`, `src/62_tarjeta.js` | `mes`, `tar` | `sceneIntroSK` y `sceneTarjetaSK`, enteras |
| 1 | **ALM** | `src/50_almacen.js` | `amc` | `sceneMitadSK` y `sceneCaeSK`, enteras (motor de la serie) |
| 1 | **MUS** | `src/65_musica.js` | `m13` | La música y el sonido |
| 2 | **RET** | `src/carton/50_retiro.js` | `ret` | SKRET |
| 2 | **FAM** | `src/carton/51_familia.js` | `fam` | SKFAM y SKPAL |
| 2 | **TEC** | `src/carton/53_techo.js` | `tec` | SKTEC |
| 2 | **OTR** | `src/carton/54_otras.js` | `otr` | SKMAR y SKCAS |
| 2 | **BCO** | `src/carton/55_blanco.js` | `bco` | SKBCO |
| 2 | **PA1** | `src/carton/56_paso1.js` | `pa1` | SKPA1 y SKSOL |
| 2 | **PA7** | `src/carton/57_paso7.js` | `pa7` | SKPA7 |

Cada uno toca solo sus archivos y su prueba en `pruebas/`. `dialogos.py`, `05_base.js`, `05_kit.js`, `10_libro.js`, `35_pasa.js`, `99_pelicula.js` y `build.py` son del montaje: lo que necesites cambiar, pídelo en tu informe (y mientras, resuélvelo en tu archivo).

## Tanda 1: qué hace falta
Cada agente decide el cómo. Lo que sigue es lo que no se puede olvidar.

### DOB · `12_doblez.js`
`ELENCO.doblez` para que hable (`voz` como en el corto) y `dobQ(postura, o)` → pieza. Parte de la grulla del corto (`../papel-mojado/src/10_piezas.js`, `grullaPx`), más fina y con más vida.
- **La grulla:** `reposo`, `habla`, `salta` (a saltitos, con las alas), `gacha`, `mira` (arriba, a un lado, disimulando), `alza`, `ala` (0…1: despliega un ala), `tapa` (bajo la lluvia), `cuello` (0…1: se le vence por el agua y se lo endereza con el ala), `caida` (de lado, empapada: tonos más oscuros y blandos con `mojada` 0…1), `tiende` (ofrece la punta de un ala), `miraAla` (**abre el ala ella sola y mira lo que hay impreso dentro**). Vista de frente para su primer plano en «Gracias» y en «Ah. Pues no era para tanto»: rejilla más grande, el plano más expresivo del capítulo. En SKPA7, con un **mordisco pequeño en la cola**.
- **Abrirla pliegue a pliegue** (`SKPA1.abre`, 9 s): 6 o 7 estados, con el mismo papel: un ala, la otra, el cuello, la cola, y queda **una hoja cuadrada** (118 cm de lado, tumbada en el suelo) con todas las marcas de los pliegues. `dobHoja({ cara: 'fuera' | 'dentro', mordida, marca })` como pieza de suelo. Por la cara de dentro está **impreso «CÓMO SE HACE UNA GRULLA»** con siete dibujitos numerados y flechas, que se entiendan; donde va el paso siete, un mordisco.
- **Doblarla** (`SKPA7.pasos`): los pasos 1 a 6, cada uno reconocible y parecido a su dibujito; **el PATO** (`dobPato`: un pato de papel inconfundible, con dignidad; habla y mueve el pico), que se deshace un pliegue y acaba en grulla. El pato también sale doblado en papel blanco en la tarjeta (`dobPato({ blanco: true })`).
- `dobPasos(t0, dur)` o lo que haga falta para que la escena solo tenga que llamarlo. Muestras: `grulla`, `hoja`, `pasos`. Banco: `doblez`.

### VEC · `13_vecinos.js` y `src/16_bocadillos.js`
- **Tía Factura** (`ELENCO.factura`): una tira de caja registradora larguísima, con números, sumas y un «GRACIAS POR SU VISITA» al final; la cabeza es la punta, con gafitas y un tampón de pelo. `D.vecFactura({ puntos, … })`: la tira de verdad, en 3D, que ondula, cae en zigzag, se echa encima de Pliego y le da una vuelta. Y `vecQ('factura', postura)` de pie: habla, se inclina, le coge la cara al sobrino, se emociona.
- **Abuelo Pergamino** (`pergamino`): enrollado y desenrollado 0…1 (`abre`), sujeto por dos vecinos; se cierra de golpe (*fsss*) y rebota. **Primo Avión** (`avion`): de lado, de frente y desde abajo; cara de susto; estela de puntitos. **Los confetis** (`confeti`): círculos de colores con cara y piernitas; andan, saltan, corren, tiran de la goma, llevan un cucurucho más grande que ellos, tosen. `D.vecConfetis(lista)` barato: hasta 40 en cuadro.
- **Los vecinos:** por lo menos ocho recortables distintos (la **vecina** del codo: `ELENCO.vecina`; el panadero, el cartero, una niña, dos viejos, una señora con paraguas de papel, un músico con organillo…) con `reposo`, `anda`, `mira`, `asiente`, `senala`, `lleva` (un cucurucho en alto, con cuidado de que no se derrame), `espalda` (vueltos por educación), `aplaude`, `plegado` (plano). `vecQ(id, postura, i)`. Para la **cola de los cucuruchos**, `D.vecCola(t, puntos, …)`: treinta o cuarenta, que dan la vuelta a la página, cada uno con su gota.
- **Don Secante** (`secante`): papel secante rosa pálido, gordo, blando, bueno; `hinchado` y **negro de tinta** de arriba abajo (`tinta` 0…1), y vacío otra vez; `habla`, `aprieta` (pone la mano y presiona, como se seca una firma), `anda` (chof). Primer plano.
- **Bocadillos** (anfitrión: `BOCADILLOS`, `BOCADILLO_FAMILIAS`, `BOCADILLO_NOMBRES`, `BOCADILLO_TIMBRES`; mira `../cap12/src/16_utileria12.js` y `../../escenarios/src/17_bocadillos.js`): `doblez` (papel de seda con las esquinas dobladas; «DOÑA DOBLEZ»), `factura` (tira de caja con borde de sierra; «TÍA FACTURA»), `pergamino` (se desenrolla al hablar y se cierra; «ABUELO PERGAMINO»), `avion` (una estela, inclinado; «PRIMO AVIÓN»), `confeti` («UN CONFETI»), `vecina` («UNA VECINA»), `secante` (al revés, como en un espejo el marco y la pestaña, **pero la letra se tiene que leer**; «DON SECANTE»), `dragon` y `caballero` (cartón troquelado; «EL DRAGÓN», «EL CABALLERO»). SKI, Grímr y Pliego, los de siempre. Las voces ya están en `MOODS` (05_base.js): define `ELENCO[…].voz` (base y onda) para que se distingan.
- Muestras: `vecinos`, `familia`, `secante`. Bancos: `factura`, `cola`, `plaza`. Hoja con un bocadillo de cada.

### VIA · `14_viajeros.js`
SKI ya sale (`D.ski`, `skiQ`). Tú le das el papel.
- **Un catálogo que funcione:** `viaSki(t, D, 'postura', { en, … })` con todo lo que piden las marcas y qué vista, animación y cuadro lo hace mejor de las que ya existen en `../src/ski.js`, `../cap9/src/10_ski9.js` y `../cap12/src/10_ski12.js` (repásalas todas; muestra `ski`): anda, corre con los brazos abiertos, se tapa el brazo con la capa y lo destapa, se mira el brazo, se mira la mano, estira la mano, firma, señala, se sienta, sentado en el suelo, sentado pensativo, se sienta junto a alguien, de rodillas doblando papel con la izquierda, pasa la yema del dedo, palpa, tira hacia atrás con todo el cuerpo, agarra el borde, cuelga, silba, espera mirando alrededor, no sabe dónde ponerse. Lo que falte se dibuja con las mismas piezas (sin tocar los archivos de otros).
- **Lo que solo pasa en papel**, con `D.plegado` y tiras: **cae como una hoja** (`SKRET.hoja`), se queda plano y **se levanta de una pieza** como una puerta; **de techo** (inclinado sobre Brusca, a dos aguas, con Doblez debajo: `SKTEC`), y andando así; **una pierna que se dobla como un papel, y la otra** (`SKBCO.dobla`); **el brazo blanco** que se levanta con la mano izquierda y cae sin ruido (`SKBCO.levanta`): es el momento del capítulo; pide que el brazo derecho sea una pieza aparte que gira por el hombro (`viaBrazo`): dibújala bien, con y sin tinta; colgado de la cuerda con dos pinzas (`SKSOL`), con la capa cada vez más mordida.
- **La careta de Grímr y su goma:** por detrás se le ve la goma (vista `espalda` y `lado`); un confeti tira de ella y la suelta (*plas*): `viaGoma(u)`. Las runas de la frente que se encienden y se apagan: `runas` 0…1.
- **Pliego** (`ELENCO.pliego` ya existe y su voz también): **una caja de cartón de verdad**, 3D, con `D.viaPliego({ en, giro, tapa: 0…1, lengua, tiembla, boca, mojado, fragil, … })`: cuatro solapas o tapa con bisagra, precinto, la pluma en el sombrero o donde caiga, ojos y boca dibujados en la cara de delante con el gesto de siempre (`../src/12_reparto3.js`); en un lado **FRÁGIL** en rojo, en el otro **ESTE LADO ARRIBA** con la flecha hacia abajo; gira sobre sí mismo; saca la lengua de papel con un contrato; se le corre la letra con la lluvia; anda a botecitos; tiembla.
- **Brusca** (`cuadro('brusca', …)`, `brusca12SK`): anda, mira, huele, mastica, muerde el borde, cuelga de los dientes, sostiene a SKI de techo, tendida, digna. **La pelusa** (`pelusa12SK`): peluda de verdad, la única cosa blanda.
- Muestras: `ski`, `brusca`. Bancos: `hoja`, `techo`, `dobla`, `brazo`, `pliego`, `goma`, `tendido`.

### PUE · `20_pueblo.js` y `23_blanco.js`
- **El pueblo:** ya se abre y se pliega. Hazlo más rico sin perder lo que tiene: calle, plaza en el centro libre (x −260…260, z 0…380), campanario **con muelle**, **la fuente** con espejo de papel de plata (`pueFuente`, 120 de ancho; que pueda reflejar a alguien), tienda de paraguas, farolas, ropa tendida, sol y nubes de cartulina con su hilo, el suelo con líneas de puntos y pestañas numeradas. Capas a distintas profundidades. Que apetezca vivir ahí. Encuadres probados (`PUE_ENC`), por lo menos diez, con la plaza despejada para actuar.
- **La nube** (`pueNube(D, x, y, z, u)`): volumen de verdad, gris, mullida, un poco amenazante; entra despacio; su sombra oscurece la página. **La lluvia** (`pueLluvia(t, D, k)`): gotas enormes (30–50 cm), de papel no: de agua, con salpicadura y **cercos** que se quedan en el papel y crecen (`pueCercos`). Suena cada una: publica sus instantes en `TMK.lluvia`.
- **En blanco:** la página 4 (suelo y fondo) con luz bonita y sombras que dibujen. **`blaCuerda(t, D, o)`:** la cuerda de tender al atardecer, de lado a lado, con **Ganga doblada** haciendo de palo (la espada de SKI: su dibujo está en `../src/ski.js`, `espadaSK`), pinzas, sitio para una hoja cuadrada y para SKI; y **`blaAbanico(D, u)`:** el libro entero abierto en abanico al fondo, con las páginas anteriores secándose. **`blaFiesta(t, D, u)`:** el pueblo que se levanta en la página en blanco, desordenado, cada uno donde quiere, con piezas del mar y del castillo si existen (`typeof marQ === 'function'`), y el dragón en una hamaca.
- **El círculo comido** (`blaCirculo(D, x, z, r, u)`): un agujero redondo perfecto en el suelo alrededor de los cuatro, que se hunde; y la **huella negra** de un pulgar en el papel (`blaHuella`).
- Bancos: `pueblo`, `nube`, `lluvia`, `cuerda`, `abanico`, `fiesta`, `circulo`.

### MAR · `21_mar.js` y `17_insertos.js`
- **El mar:** `PAGS[2]` (`dibujaFondo` lo usa la hoja que gira: no le cambies el nombre), cinco o seis hileras de olas de cartón que suben y bajan a destiempo con sus bisagras, un faro, una ballena que asoma con un chorro de papel, gaviotas con hilo, **un barco con una lengüeta grande que pone TIRE** (`marBarco(D, { u, en })`: al tirar, da botes; `R.lengua` para la mano de SKI). Se levanta en `SKMAR` (`levanta(2, …)`; en 0,6 s desde `SKTEC.clac`) y se pliega justo antes de `SKMAR.pasa`. El **cerco marrón** que crece (`cercoSK(t, 2)`). Sitio libre delante (z 0…160).
- **Los primeros planos dibujados aparte** (`17_insertos.js`): recortes grandes con píxel fino (celda 0,5–0,8 cm) puestos en el mundo de cartón y fotografiados de cerca, con su sombra y su canto. `insPon(D, 'gota' | 'cucurucho' | 'instrucciones' | 'mordisco' | 'yema' | 'pulgar' | 'secar', { en, u })` y su cámara `insCam(nombre, u)`: (1) la **primera gota de tinta** que baja por el dorso de la mano negra, deja el surco gris y cae: *plic*; (2) el **cucurucho** de papel con una sola gota de tinta que tiembla, en las manitas de un confeti; (3) la **hoja abierta con las instrucciones**, que se lea «CÓMO SE HACE UNA GRULLA» y el paso uno; (4) el **mordisco** donde iba el paso siete; (5) la **yema** del índice de la mano **izquierda** (guante viejo, el dedo al aire) que pasa por las marcas y se para en la honda; (6) el **pulgar negro** en el papel; (7) la mano de Don Secante apretando el brazo blanco y la tinta que entra. Son lo que más se va a mirar: que sean preciosos.
- Muestras: `mar`, `insertos`. Bancos: `mar`, y uno por inserto.

### CAS · `22_castillo.js`
- **La página 3:** castillo de almenas a varias alturas, puente con cadenas de papel, estandartes, luna y montañas moradas, árboles podados en bola; otra luz (tarde violeta). Se levanta desde `SKMAR.clac` y se pliega justo antes de `SKCAS.pasa`. El cerco que ya ocupa medio castillo (`cercoSK(t, 3)`): lo mojado, más oscuro y combado.
- **El dragón** (`ELENCO.dragon`): enorme, con piezas articuladas por remaches (mandíbula, cuello, alas, cola), fauces abiertas; `casDragon(D, t, { boca: 0…1, … })`; cierra la boca por primera vez en cuarenta años y **se la palpa** con la garra; se tumba; en la hamaca. **El caballero** (`caballero`): espada en alto, visera que sube y baja, brazo con lengüeta. Los dos tienen agujetas. Se miran. Dan ganas de abrazarlos. Primeros planos de los dos.
- Las dos lengüetas **TIRE** y dónde pone la mano SKI. Bancos: `castillo`, `dragon`, `caballero`.

### INT · la cabecera y la tarjeta
- **`SKINT`** (14,5 s): la cabecera de la serie (`../src/40_cabecera.js`; mírala funcionando en `../cap12/`), hecha en cartón. Un libro cerrado encima de una mesa, se abre (`tapa`, *clac*), y se levantan los frascos de la cabecera recortados, y **LAS DESVENTURAS DE SKI** letra a letra, con bisagra; `12 ½` y `PAPEL MOJADO`; la nota «* Este lado arriba.» sale del revés y un confeti la gira; el libro se cierra de golpe y casa con el almacén de `SKMIT`. Tiene que dar gusto: es lo primero que se ve.
- **`SKTAR`** (25 s): la losa tallada de la serie (`../cap12/src/17_plata.js`, `plaLosaSK`), en desplegable, que se levanta con un *clac*: **ÉTER: 49 %** · **Igual.** · **Se anota.** Sigue ahí toda la conversación. A negro. Y con el motor de la serie, el **pasillo de los frascos** en penumbra (`almFrascosSK`; `plaEspejoFrascosSK` del 12 como referencia de encuadre): nadie; delante de la balda, en el suelo, un papel doblado: **un pato** (blanco, pequeño, con un hilo de luz). Es inquietante y tierno. Créditos mínimos sobre negro como en el 12.
- `sceneIntroSK(t)` y `sceneTarjetaSK(t)` en el anfitrión llaman a `CARTON.pinta(t)` para lo de cartón (con sus escenas `mesa` y `losa` y sus tomas) y al motor de la serie para lo demás.

### ALM · `src/50_almacen.js`
Las dos escenas con el aspecto de siempre, al nivel del 12 (`../cap12/src/50_prestada.js`, `62_como.js`, y el almacén `../src/26_almacen.js`). `sceneMitadSK`: cuatro paseando por el pasillo, un silencio raro, «¿Casi cuánto es?», «Uno.», se para; el libro en la balda; Brusca lo huele y le muerde el canto; se abre y **es más grande por dentro** (luz crema que sale de las páginas y se los traga); acaba en crema limpio, que casa con la página vacía. `sceneCaeSK`: aterrizan (tienen bulto otra vez y SKI se palpa los costados), Pliego con el adhesivo **FRÁGIL** en un lado, SKI anda **silbando**; pasan por delante de los frascos: SKI no los mira, Grímr sí (las runas); «Si se te cae algo. ¿Lo querrías de vuelta?»; las runas se quedan encendidas; deja de silbar. SKI es oscuro: detrás, algo claro. Ningún primer plano de la máscara: runas sí, de lejos o en el cristal de un frasco.

### MUS · `src/65_musica.js`
Parte de `../cap12/src/65_musica.js` (máster, limitador, voces, publicación). `filmEventsSK`, `filmAudioInitSK`, `filmBedsSK`, `m13BleepSK`, `m13TiemposSK()` (lee `TMK` con guarda: las escenas llegan después).
- **El vals de caja de música del corto** (`../papel-mojado/src/`, busca su música) es el tema del libro. Cada página lo toca a su manera: **organillo** en el pueblo, **acordeón** en el mar, **trompetas de cartón** en el castillo; en la última página, nada. En `SKSOL`, muy despacio.
- **La cuenta que baja** (`ETER_CUENTA_SK()`): una escala que sube, una nota por número. En «No lo noto» (`SKBCO.musica`) se corta a la mitad. **Las gotas que vuelven** (`vuelvenSK()`): 21 notas sueltas de marimba que, juntas, tocan la melodía del vals entera, cada vez más seguras; es el corazón del capítulo.
- **El *clac*** (`clacSK()`): el golpe de tambor del capítulo, con aire de cartón. Papel por todas partes: pasos de papel, pliegues, *fsss*, *plas* de la goma, *plic* de tinta, lluvia de gotas gordas, la hoja enorme que se levanta (grave, viento, crujido) y resbalar por ella. El aleteo. Brusca que mastica cartón.
- **El tema de SKI**, silbado en el almacén (`SKCAE.silba`), tal como quedó en el 12: míralo ahí; se corta en `calla`.
- −14 LUFS ±1 por escena con sonido, pico < 0,85, voz ≥ 9 dB sobre el resto en la mediana y ninguna línea por debajo de 6. Adapta `../cap12/pruebas/audio.js` y `claves.js`, en tramos de menos de un minuto.

## Cómo se trabaja en esta máquina
- Hay nueve agentes a la vez con 4 núcleos y 16 GB, y el cartón se dibuja sin gráfica. **Un navegador cada uno**, `free -m` con más de 3000 disponibles antes de abrirlo, `timeout` en todo, y ciérralo. Para solo tus procesos, por su PID.
- **Construye con tu etiqueta y solo con lo tuyo:** `python3 build.py --tag dob --solo 12_doblez` (los módulos de `tanda.txt` que no nombres se quedan fuera, así no te rompe lo que otro tiene a medias). Si de verdad necesitas el de otro, añádelo: `--solo 12_doblez,20_pueblo`. Prueba con `SK_TAG=dob`.
- **Para mirar:** `node pruebas/hoja.js nombre 0:6:0.5` con `BANCO=…` (tu banco), `MUESTRA=…` (tus recortes planos ampliados) o instantes de la película (`SKRET.clac+.4`). `CAL=baja` es lo normal para probar; `CAL=media W=1280 H=720 COLS=2` para juzgar de verdad. Cada hoja, menos de un minuto.
- Sin `git`. Sin identificadores de modelos de IA ni datos personales en los archivos.
- **Mira tus hojas** con la herramienta de leer imágenes antes de dar nada por bueno, y corrige: lo que no has visto no está hecho. Una hoja fea se rehace; no se entrega con una disculpa. Míralo también pequeño, a 320 px de ancho.
- Al acabar, borra tus builds con etiqueta y tus capturas sueltas, y deja tu informe (menos de 6 KB) en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap125-<agente>.md`: la API exacta (nombres, firmas, opciones, anclajes en cm, encuadres), qué hojas mirar, qué pides y qué queda flojo. Lo que no hayas comprobado, dilo.
