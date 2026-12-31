# Las desventuras de SKI · Capítulo 13 «El desagüe» · contrato de producción

Quinto capítulo de la segunda temporada. **Léete primero**, en este orden:
1. `../cap5/PRODUCCION.md`: solo «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa» y «Cómo está montado» (cambia `cap5` por `cap13`).
2. `GUION.md` de este capítulo, entero: es corto y es la película. Está aprobado tal cual: no se cambia ni una frase.
3. `dialogos.py`: los tiempos. **El comentario encima de cada escena explica cada marca: es la lista de lo que pasa.** Si no coincide con el guion en el orden o en el tiempo, manda `dialogos.py`. `python3 dialogos.py` imprime la línea de tiempo (y reescribe `src/07_dialogos.js`: no lo toques).
4. `src/05_base.js`, entero: `skiEstadoSK`, `respiraSK`, `vahoSK`, `aroSK`, `pfffSK`, `gotasSK`, `nivelSK`, `remolinoSK`, `lucesSK`, `hondoSK`, `latidosSK`, `burbujaSK`, `estiraSK`, `tarroTaraSK`, `chisteraSK`, `mermaSK`, `mateSK`, `capaSK`, `gangaSK`, `dedalSK`, `cartelSK`, `nombresSK`, `etiquetaSK`, `respiraEspejoSK`. Todo lo que cambia con el capítulo sale de ahí: el dibujo y la música leen la misma función.
5. `../../LECCIONES.md`: secciones «Hace frío», «Etiqueta» y «El anterior».

La vara de medir es el capítulo 12 (`../cap12/src/`) y el 11, que el director llamó «perfecto». Sus módulos **no se cargan aquí** (solo `../cap9/src/10_ski9.js`): si quieres algo suyo, cópialo a tu archivo con tu prefijo. La condición de este capítulo en los módulos comunes es **`typeof SKAIR !== 'undefined'`**.

## Qué tiene de especial
1. **La cara de SKI, de cerca: NINGUNA VEZ.** Norma del director. Ni insertos ni ilustraciones de la máscara. Acercar la cámara al muñeco sí vale. Lo que SKI siente lo cuentan su postura, sus manos, lo que mira y la cara de quien tiene delante. Los primeros planos de los demás le encantan: se hacen, y muy bien.
2. **La primera mitad es comedia de niñera de verdad.** Nadie avisa de lo que viene. Los pequeños tienen que ser lo más gracioso y lo más querido de la temporada: si no te los quieres llevar a casa, el capítulo no funciona.
3. **Respirar.** El ciclo de SKI dura 3,6 s (`respiraSK`): los hombros suben y bajan en TODOS los planos en que se le ve, y en el Poso le sale vaho (`vahoSK`). Desde la burbuja no vuelve a moverse nada. El público tiene que notarlo sin que nadie lo diga: quien pinte a SKI pasa siempre la respiración, y quien lo pinte después de `SKTAL.A` comprueba que está quieto como un mueble.
4. **Los pulmones no se ven.** Ni herida, ni gesto de dolor, ni sangre, ni grito. La mano suelta la cadena, él se pierde en lo oscuro y nos vamos con la burbuja.
5. **El éter se acompaña.** La mano negra tiene carácter: en «Lo del aire» es una niña traviesa; en la alcoba es callada y hábil; en el fondo, primero no hace caso y luego se deja la vida. Actúa.
6. **La mano izquierda es suya, de carne** (guante de cuero): en ella duerme Merma, con ella agarra a la Recolectora y gira los nueve tarros. La derecha, negra. **Nunca se confunden.**
7. **La Recolectora no cambia: cambia lo que sabemos.** Contenida, educada, comerciante. Nunca llora ni se enternece con palabras. Se le nota en una antena, en un silencio, en que no mira atrás.
8. **Nada de cursilería.** Lo tierno pasa rápido y se tapa con un chiste.
9. **El tiempo que sobra después del 9:** SKI ya no tiene prisa. Cuando el guion dice que mira el agujero «porque ahora tiene todo el tiempo», el plano se queda.
10. Prohibido: escribir el nombre que SKI tenía antes; «Porque alguien tiene que hacerlo» y «Qué silencio» (son del 16); enseñar los otros siete nombres; explicar el trato entre la Recolectora y Grímr; que alguien diga en voz alta que el nivel ha subido por SKI.

## NEGRO SOBRE NEGRO (se probó antes de empezar: `pruebas/contraste.js` → `hoja_contraste.png`)
- **Detrás de SKI nunca hay negro.** El fondo a su alrededor va de [40, 38, 70] para arriba: bruma, barro, luz del agua, el cuerpo de ella, un tarro encendido. Sobre negro puro solo se le lee la máscara, y de espaldas desaparece.
- Además, el **filo de luz violeta solo por fuera** (`borde: { col: [168, 150, 255], a: .8, fuera: true }`), más fuerte cuanto más oscuro.
- El pantano es negro **pero da su propia luz**: el negro es para el agua lisa donde no hay nadie.
- Se comprueba a 320 px y en gris. Si a ese tamaño no sabes hacia dónde mira SKI, no vale.

**La paleta del Poso** (todos la misma; decorados pintados claros, la oscuridad la pone `18_luz.js`):
agua honda [10, 8, 24] · agua viva [34, 28, 78] · **luces del agua** [126, 232, 214] (verde agua) y [186, 166, 255] (violeta), pocas y pequeñas · bruma [78, 82, 124] arriba, [52, 54, 92] lejos · barro seco [150, 138, 160] con grietas [92, 82, 108], barro húmedo [84, 74, 104] · caños: hierro lavanda [120, 122, 152], boca [22, 20, 40], canto con luz de luna [206, 212, 236] · cristal de la casa y de los tarros [176, 206, 200] · **lo único cálido**: las velas y el farol de la casa [255, 196, 120], los corchos, las etiquetas de papel [232, 224, 196]. Bajo el agua: arriba [70, 96, 150] → abajo [22, 20, 48], y ella, verde pálido, es la luz del fondo.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **L4** | `src/18_luz.js` | `luz` | La luz del Poso, de la alcoba, de debajo del agua y del almacén; el filo de SKI |
| 1 | **K27** | `../src/18_estira.js` y `src/10_ski13.js` | `est` / `sk13` | El brazo que se alarga y el cuerpo que encoge (común a la serie); lo nuevo de SKI; Brusca, Pliego y la pelusa |
| 1 | **K28** | `src/12_peques.js` | `peq` | Bruto, Neto, Tara y Merma, sus charcos y sus primeros planos |
| 1 | **K29** | `src/14_reco13.js` | `rc13` | La Recolectora en su casa, sin chistera, en el agujero, en brazos; sus primeros planos |
| 1 | **K30** | `src/16_utileria13.js` | `uti` | Bocadillos, letra de los caños, papeles, insertos y cosas |
| 1 | **K31** | `src/17_espejo13.js` | `esj` | El almacén: la puerta y la tarjeta, los nueve y el sexto, el espejo que respira y la losa |
| 1 | **E19** | `src/20_canos.js` | `cno` | La tubería con la caravana de tarros y el cielo de caños (el plano del capítulo) |
| 1 | **E20** | `src/22_orilla.js` | `ori` | La orilla: agua, barro, vara, cadena, cartel, remolino, la casa por fuera y la mesa del té |
| 1 | **E21** | `src/24_frasco.js` | `frs` | La casa por dentro y la alcoba |
| 1 | **E22** | `src/26_hondo.js` | `hon` | Bajo el agua: el descenso, el embudo, el fondo y la burbuja |
| 1 | **C13** | `src/65_musica.js` | `m13` / `son` | La música y el sonido |
| 2 | **D44** | `src/50_confianza.js` | `cnf` | `sceneConfianzaSK`, `sceneSentadoSK` |
| 2 | **D45** | `src/52_poso.js` | `pos` | `scenePosoSK`, `sceneEntiendeSK` |
| 2 | **D46** | `src/54_aire.js` | `air` | `sceneAireSK` |
| 2 | **D47** | `src/56_aprox.js` | `apx` | `sceneAproxSK` |
| 2 | **D48** | `src/58_cadena.js` | `cad` | `sceneHastaSK`, `sceneCadenaSK` |
| 2 | **D49** | `src/60_talla.js` | `tal` | `sceneTallaSK` |
| 2 | **D50** | `src/62_caras.js` | `car` | `sceneCarasSK` |
| 2 | **D51** | `src/64_aprendo.js` | `apr` | `sceneAprendoSK`, `sceneAroSK` |

Cada uno toca solo su archivo y su prueba en `pruebas/`. `dialogos.py`, `05_base.js`, `45_intro.js`, `97_integracion.js`, `99_pelicula.js` y `build.py` son del montaje: lo que necesites cambiar, pídelo en tu informe. Sufijo `SK` y tu prefijo en todo; grep antes de declarar un nombre, también en los archivos de los demás de este capítulo y en `../src/`.

## Medidas y sitios
**Alturas (cm del motor).** SKI, 156. La Recolectora, 285 hasta la coronilla y 335 con la chistera (es `recolectoraSK`, `../src/15_recolectora.js`). **Los pequeños** son «del tamaño de un puño» de ella: Bruto 40 (54 con la taza), Neto 28 (34 con el dedal), Tara 28 (36 con la chapa), Merma 18 (28 con la pelusa). Encuadres cerrados para ellos: la cámara baja a su altura; SKI entra en el plano como un gigante. Sus tarros, 50 de alto. El tarro grande, 78 × 120 (`recTarroSK`).
**La orilla** (E20). La cámara mira desde el barro hacia el agua (z hacia el fondo). La casa, a la izquierda (x −900 … −380; su boca, a la derecha, en x −400). La **vara**, en x 0, z 180. El **poste de la cadena** y el **cartel**, en x 420, z 150. El agua empieza en z ≈ 260 y retrocede con `nivelSK`. El agujero, donde se hunde la cadena, en x 420, z 2600. El tarro grande, con Merma, en x 190, z 120 (`SKHAS.cuna`). La mesa del té, delante de la casa, x −250, z 60, con el agua detrás.
**La alcoba** (E21): el fondo del frasco. La balda alta, a 150 de alto, de x −640 a 60: **el tarro grande** en −560 (al final, a oscuras), **Bruto** −430, **Neto** −330, **Tara** −230, **Merma** −130 (vacío, seco). Debajo, a 12 de alto, **los nueve**, cada 76 cm, con la etiqueta hacia la pared. SKI, sentado en el suelo en x 170 mirando a la izquierda: a cuatro metros de Tara. La vela, en un taburete, x 40. La puerta (al cuarto de estar), a la derecha.
**Bajo el agua** (E22): todo va por metros de hondo (`hondoSK`): la cadena mide 20 m y acaba en un aro; ella, a 24, en el fondo del embudo. El agujero mide 91 cm. Al bajar pasan la corona (6), el zapato (9) y el piano (13); la burbuja, al subir, los pasa al revés.
**Quién va dónde.** En la orilla, SKI entra por la izquierda (la casa) y mira a la derecha (la cadena). Bajo el agua, el agujero siempre abajo a la derecha y la luz arriba a la izquierda. En el fondo, SKI a la izquierda y ella a la derecha.

## Tanda 1: qué hace falta
Cada agente decide el cómo. Manda la lista de marcas de `dialogos.py`; lo que sigue es lo que no se puede olvidar.

### L4 · `src/18_luz.js` (lo usan todos: guarda pronto una primera versión que funcione)
Parte de `../cap12/src/18_luz.js` (con su informe `cap12-L3.md`) y de `../cap10/src/18_luz.js` (la noche). Se quedan el mapa pequeño que multiplica el cuadro, los focos en el mundo, `luzActorSK(x, z, t)`, `luzCaraSK`, `luzSkiSK` y el filo solo por fuera.
- `luzEmpiezaSK(t)`, `luzCierraSK(t)`. `luzAmbSK(nombre | {…})`: `almacen`, `tuberia` (velas que pasan, círculos de luz en el hierro), `poso` (bruma de luna sin luna; el agua alumbra desde abajo), `casa` (farol cálido, agua fría detrás del cristal), `alcoba` (una vela), **`alcobaOscura`** (la vela apagada: a la vista se le van haciendo los ojos desde `SKAPR.apaga` hasta `SKAPR.grande`: se ve cada vez más), `agua` (el descenso: arriba azul, abajo casi nada, según `hondoSK`), `fondo` (ella y sus frascos son la luz; con el *clop*, la luz sube), `te` (farol y agua), `horneado`.
- **El pantano se enciende donde algo lo toca:** `luzTocaSK(x, z, t0, t, o)`: anillo de luz verde agua que se abre y se apaga (gotas, pies, la cadena). Y `luzMotasSK(put_, t, zona, o)`: las motas del agua según `lucesSK(t)` (caen, se paran, suben como nieve al revés).
- El filo violeta de SKI, más fuerte cuanto más oscuro (`luzFiloSK(t, amb)`), y una luz de contorno para la mano negra cuando cruza la alcoba: **tiene que verse como una sombra que brilla**.
- Coste total ≤ 8 ms por cuadro sin GPU. Hoja `hoja_luz.png`.

### K27 · `../src/18_estira.js` y `src/10_ski13.js`
**Lo común (se reutiliza en el 16): hazlo bien una vez.**
- **`skiEncogeSK(g, u, vista)`**: pliega el dibujo de SKI quitando filas, no escalando: 0 entero · .35 le faltan dos palmos de pierna (las botas suben, la capa arrastra) · .7 sin piernas · 1 la capucha en el suelo con la máscara entera y las puntas de las botas asomando (unos 60 cm; los ojos, a la altura de Merma). La máscara, Ganga y la cuchara no encogen. Con cualquier animación de pie o sentado y en todas las vistas. Movimiento continuo: que no salte de fila en fila.
- **`estBrazoSK(put_, t, R, destino, o)`**: el brazo de éter que se alarga desde el hombro derecho hasta un punto del mundo: `o.u` (lo que ha andado), `o.curva` (el camino: por el suelo como una sombra, o recto hacia arriba), `o.mano` (`abierta`, `coge`, `dos` (dos dedos), `mecha` (pellizca), `aro`, `puno`), grosor casi constante que adelgaza un poco al estirarse, codo que se mueve, borde violeta, brillo que corre por dentro hacia la mano. Devuelve `{ mano, codo }`. Píxeles del tamaño de los de SKI. Es elegante, no un tentáculo de monstruo.
**`ski13SK`, `brusca13SK`, `pliego13SK`, `pelusa13SK`** envuelven a los del 9; copia de `../cap12/src/10_ski12.js` la capa rota, los bocados, el guante de la izquierda, la cuchara y lo que valga.
- **La respiración** (`respiraSK(t)`): sola, en todas las posturas: hombros y pecho un píxel o dos; `sk13VahoSK(put_, t, R, o)` pinta el vaho en la boca de la máscara, y `sk13AroSK(put_, t, R, o)` el aro. Desde `SKTAL.A`, nada se mueve (salvo el suspiro de `SKARO`).
- **SKI:** `sentado13` (contra la estantería), `cogeTarjeta`, `daVuelta`, `mudo` (sin contestación), `cuentaDedos`; en el tarro: `rodillas` (las rodillas a la altura de las orejas), `depieTarro`, `seSientaTarro`; `sacudeBota` (sentado, un pie descalzo de éter), `susto13`; `cogeChistera` (la mira por dentro), `devuelve`, `firma13`, `giraCabeza`; `mira4` (hacia abajo, a los pequeños), `piensa13`, **`soplaAro`** (coge aire, redondea, sopla), `mandon` (la negra estirada, muy seguro), **`manotazo`** (la mano le pega en la máscara), `examen` (cuenta con los dedos), `nadaQueDecir`, **`llevado`** (la mano negra tira de él: `rasca`, `saluda`, `llama`, `roba`; él detrás, a tirones), `caraBarro`; **`suelo13`** (sentado en el suelo, la izquierda en el regazo, palma arriba, `R.palma`: ahí va Merma), `clavado` (no puede moverse; solo gira la cabeza), `susurra`, `cruza` (quiere cruzar las piernas y no llegan), `cuentaNueve`, `miraMascara` (levanta la cabeza hacia la máscara que lleva puesta); `conMerma` (de pie, la izquierda a la altura del pecho), `dedoVara`, `ruedaTarro`, `acuesta`, `quitaCapa`, `echaCapa`, `daGanga`, **`cogeAire`**; **bajo el agua** (la ropa flota, los movimientos van al 60 %): `bajaCadena` (mano sobre mano, con `brazadaSK`), `carrillos` (los tiene llenos: se le notan en la capucha), `senala`, `senalaArriba`, `muneca` (dos golpecitos), `estiraI`, `mandaNo` (la negra no le hace caso: se mira las uñas), `miraArriba`, `miraAbajo`, `pecho` (se señala), **`parte`** (sujeto con las piernas, parte un palo que no existe: se entiende sin palabras), **`suelta`** (abre la mano y cae hacia atrás, de espaldas, hacia lo oscuro); `quieto` (de pie en el fondo, inmóvil), `habla13` (de un tirón, con las manos), `separa` (se para: se lleva la izquierda al pecho y no lo termina), `miraAlto`, `miraAgujero`, `agarra` (la izquierda en el costado de ella; `R.manoI`), **`encogido`** (de pie, con `estiraSK(t).encoge`), `chico` (a 1: la capucha en el suelo; se miran, Merma y él); `sentadoTe`, `remueve`, `miraManos` (una de cada color), `recogeCapa`, **`giraTarros`** (con la izquierda, en cuclillas), `agachado13`, **`soplaNada`** (dos veces), `quietoVaho` (el hilito le da en la máscara), `anda13`, `suspira`, **`saludo`** (dos dedos al ala de un sombrero que no existe).
- `R.manoI`, `R.manoD`, `R.cabeza`, `R.boca`, `R.palma`, `R.hombroD` en cm.
- **Brusca:** `tarroPie` (de pie en su tarro, digna), `ninera` (los pequeños se le suben: `R.lomo`, `R.testa`), `rascada` (cierra los ojos), `galleta`, `sujetaGanga` (entre los dientes), `comeCartel`, `tira` (de la cadena, con los dientes), `cama` (tumbada, con los cuatro encima; no se atreve ni a masticar). **Pliego:** `lame` (el contrato), `alTrasluz`, `leeCuento` (monótono, con gafitas si quieres), `lenguaTira` (tira de la cadena con la lengua), `sella`, `palido` (blanco, que para una caja es difícil), `cierraTapa` (muy despacio). **La pelusa:** `sombrero` (encima de Merma; `peq` la pide), `tira`.
- Hojas `hoja_estira.png` (la primera de todas), `hoja_ski13.png`, `hoja_agua13.png`, `hoja_reparto13.png`. `sk13HornoSK(t, [...])` para la carga.

### K28 · `src/12_peques.js`
Los que sostienen el capítulo. Babosas translúcidas (gelatina con luz dentro, como la Recolectora en pequeño), con algo flotando: en **Bruto** una moneda y burbujas de llanto; en **Neto** una regla diminuta, muy recta; en **Tara** un cascabel; en **Merma** casi nada, una chispa. Color propio, para distinguirlos a 320 px: Bruto verde agua oscuro y grandote, Neto azul, Tara amarillo verdoso, Merma lila claro. Dos antenas-ojo que lo hacen todo, boca pequeña, **sin brazos**: lo que cogen, lo cogen con la cabeza, con la cola o con su charco. Merma se apaga con `mateSK(t)`: gris, sin brillo, sin luz dentro; nunca enferma ni triste: apagada.
- Sombreros: taza desportillada, dedal, chapa de botella doblada, y la pelusa encima de Merma (con sus ojos).
- `peqSK(put_, t, id, x, z, o) → R { ojos, boca, copa, cuerpo }`, vistas `lado`, `tres4`, `frente`, `espalda`: `reposo`, `habla`, `desliza` (rápidos, como quien patina), `corre` (a por la gota, boca abierta), `bebe` (pelean por ella y gana la de Merma tarde), `esconde` (detrás de su madre), `asoma`, `platillo` (en la romana), `fila`, `mira` (hacia arriba, a SKI: boquiabiertos), **`llora`** (Bruto: a chorro, de pena, sin ruido feo), **`boquiabierto`** (el aro), **`pfff`** (hincha los carrillos y nada; `pfffSK()`), `giraA` (los tres miran a Merma), `juega`, `duerme`, **`caeRedondo`** (se duerme a media palabra), `daVuelta` (en sueños), `enPalma` (Merma: sube, da una vuelta, se queda quieta, tiembla y deja de temblar), `asomada` (al borde del tarro), `tira` (en fila), `quitaDedal`, `ponDedal`, `mideVara`, `sobreCabra` (amontonados), `tiraCapa` (Merma), **`hilito`** (el soplo de verdad).
- **Los charcos** (`peqCharcoSK`): cada uno con su charquito de éter negro que le sigue como un perro: el de Tara se hace escalera, el de Neto un cubo perfecto, el de Bruto una almohada; el de Merma, una manchita que casi no se levanta.
- **Primeros planos en rejilla propia** (`peqCaraSK(t, id, o)`, a pantalla completa o en ventana): los cuatro boquiabiertos con el reflejo del aro en los ojos; Bruto con los ojos llenos; Neto corrigiendo; Tara aguantándose la risa; **Merma**: «Otra vez.», «La mano.», «No se manda. Se acompaña.», asomada al borde en el *pop*, «¿Se le ha acabado?» y «Tenga. Del mío.» Es la cara del capítulo: que se te encoja algo.
- `ELENCO.bruto`, `neto`, `tara`, `merma`, `pequenos` (la voz: sus ánimos de `05_base.js`; publica `NOTAS_PEQUES_SK = { neto, bruto, tara, merma }` de acuerdo con C13: una nota de celesta cada uno, y juntos un acorde). Hojas `hoja_peques.png`, `hoja_peques_pp.png`, `hoja_charcos.png`.

### K29 · `src/14_reco13.js`
`reco13SK(put_, t, x, z, o)` envuelve a `recolectoraSK` (misma API, mismos anclajes; no la edites) y añade:
- **`despeinada`** (las antenas despeinadas, el brillo con rayas: primera vez que se la ve con prisa), `chisteraMano`, `sin` (sin chistera: la coronilla lisa, un poco aplastada: más desnuda que nadie), **`dedal: 1`** (ridículo, chiquito, en lo alto), `llenaPuerta` (llena el hueco de la puerta sin entrar), `cuentaSellos` (el montoncito ya contado), `enTarro` (dentro de su tarro con ruedas, como en un molde), `tapaSal` (con el tarro, como quien caza una araña), `escudo` (los cuatro detrás), `quitaChistera` (a SKI, con mucha educación), **`pesa`** (la romana: platillo, aguja; `R.platillo`), `apunta`, `miraMascara`, `pone` (se pone la chistera), `seVa` (*blup*; por la orilla, sin mirar atrás), `puerta` (en el umbral).
- **En el agujero:** `encajada` (solo la cabeza hasta los ojos, la chistera y las antenas, aplastada por los bordes; los frascos de dentro se le vacían uno a uno, `o.vacia` 0…1), `habla`, `cierraAntenas` (un poco: es todo lo que se le nota), `miraSombrero`, `noDice` («Eso no.»), `cuentaSixten`, `insoportable`, **`quita`** (se quita la chistera, la peina con un dedo que no tiene), **`tapona`** (se escurre fuera y la pone: copa abajo), `fuera` (de pie en el fondo, agitada), `miraOtro` (mira para otro lado), **`agarrada`** (blanda, en el brazo izquierdo de SKI, enorme: se la lleva como a un colchón; `R.costado`).
- **Arriba:** `mojada`, `amable`, `calla` (mira la vara, a SKI y a la máscara, un segundo de más: sin una palabra), `te` (taza y plato), `tiembla` (la taza), `noPuede`, `sacaCopia`, **`inclina`** (hacia SKI, no hacia la máscara), `pregunta`, `mediotaza`, `miraPliego`, `bebe`, `umbral`, `espera`, `tacha` y `escribe` (el lápiz en la etiqueta), `quitaDedal`, `despide`.
- **Primeros planos en rejilla propia** (`rc13CaraSK(t, cual, o)`): «Igual» (la mentira); encajada, con la chistera, mirando a SKI; «Eso me lo dieron»; quitándose la chistera; **sin sombrero, con el dedal: «Muy amable.»**; `calla`; **«¿De quién será lo que quede?»** (es el plano del capítulo de ella: los ojos en los de SKI); «Qué broma tan bien redactada»; «Cuídese.»
- Hojas `hoja_reco13.png`, `hoja_reco13_pp.png`, `hoja_agujero.png`. Ojo al coste: `recolectoraSK` se pinta píxel a píxel y va cacheada; hornea.

### K30 · `src/16_utileria13.js`
- **Bocadillos** (en `BOCADILLOS` y `BOCADILLO_NOMBRES`, sin tocar el motor; mira `../cap12/src/16_utileria12.js`): `bruto`, `neto`, `tara` y `pequenos` (etiqueta de frasco escrita con letra de niño: papel crema, cordel, renglón torcido; «BRUTO», «NETO», «TARA», «LOS CUATRO»), `merma` (la misma, medio despegada). La Recolectora, SKI, Grímr y Pliego, los de siempre (con la gota violeta del 9 en SKI). **Hay dos líneas larguísimas en `SKTAL.tiron`** (casi 100 letras, de un tirón): caben enteras; compruébalo.
- **La letra de los caños** (`utiCanoSK(put_, t, i, boca)`): `CANOS_SK[i]`, letra suelta que sale de la boca del caño, se ondula, crece y se la lleva el eco (dos copias más tenues). Cada uno con su carácter: «CLONC. CLONC.» de hierro al rojo; «Shhh.» de lana blanca; «Bue...» lentísima, color miel; «Hace frío.» de escarcha.
- **Papeles e insertos en rejilla propia, a pantalla completa:** la tarjeta (`recTarjetaSK` está hecha; el anverso húmedo) y **el dorso a lápiz: Necesito a alguien de confianza. No se me ocurre nadie. Venga usted.**; el montoncito de cuarenta sellos; la etiqueta de la chistera (**Talla 91. A mano. S.**, bordada); el contrato: **Cuidar de los pequeños.** y la firma de SKI (con la cuchara no: con pluma); la romana con la aguja que baja; las cuatro etiquetas a lápiz con sus pesos tachados (BRUTO, NETO, TARA, MERMA, «(aprox.)»); **la etiqueta grande: SKI (aprox.) · 4,9 kg, 6,3 kg y 7,1 kg tachados · 9,4 kg** (misma letra, mismo lápiz; luego, con `etiquetaSK(t)`, SKI tachado y **MERMA** escrito encima); **Merma en la palma izquierda** (el guante, la babosa dormida, la chispa); **la vara: las marcas del futuro** (Merma, el año que viene. · Merma, el otro. · Bruto, cuando no quepa en la taza. · Aquí, sombrero nuevo.); el cartel **NO TIRAR DE LA CADENA.**; **la mano que suelta la cadena** (la izquierda, bajo el agua: se abre dedo a dedo); los dedos negros que se cierran en el aro; la taza de té que SKI remueve y no bebe, con su cuchara (**SKI** en el mango); EYVIND (aprox.) y SIXTEN (aprox.), girados por la mano izquierda; el sello CUMPLIDO y la página **Pulmones · Motivo: por alguien que no pensaba volver.** (con las cinco líneas anteriores de la temporada encima: cópialas de `../cap12/src/16_utileria12.js` y añade la del 12).
- **Utilería en el mundo:** el montoncito de sal, la romana, la mesa plegable, tetera, tazas y platos, galletas, la vela, el lápiz, los tarros pequeños (`utiTarroSK(put_, t, id, x, alto, z, o)`: con un dedo de éter, su etiqueta y dentro quien duerma: pasa `o.dentro: fn`), los tarros con ruedas de la caravana, el palo del cartel comido.
- Hojas `hoja_utileria13.png`, `hoja_insertos13.png`, `hoja_bocadillos13.png` (todas las líneas; ninguna se sale).

### K31 · `src/17_espejo13.js`
Parte de `../cap12/src/17_plata.js` y de `../src/26_almacen.js`, `16_huecos.js` y `32_ventanilla.js`.
- **`esjPuertaSK`** (`SKCNF`): un rincón del almacén con la puerta sin pomo, la rendija, SKI sentado delante; fondo claro detrás de SKI; por la rendija entra una tarjeta húmeda, empujada despacio (`o.tarjeta` 0…1); la puerta se abre a una niebla verdosa, y en el hueco cabe ella (K29, `llenaPuerta`). Al menos seis encuadres.
- **`esjNueveSK`** (`SKARO`): los nueve en su balda, de paso; **el sexto** (`capucha`: el antebrazo en alto, a la altura de la frente) en plano medio y cerca: parecía que se tapaba; saludaba. En el cuarto, Eyvind con la bota y la ramita que se le dejaron en el 12.
- **`esjEspejoSK(t)`**: como en el 11 y el 12: dieciséis frascos en su sitio, el nuevo se cierra solo; etiqueta **Pulmones**; detrás del cristal, la sombra. **El cristal se empaña por dentro y se aclara** con `respiraEspejoSK(t)`, primero sin que se sepa qué es; luego **el aro** (`aroSK(t, 'espejo')`): sale de la sombra, sube por el otro lado del cristal, se ensancha y se deshace. Es el último plano con vida de la película: que dé un escalofrío bonito. No se le ve la cara.
- **`esjLosaSK(t)`**: piedra tallada enorme: **ÉTER: 60 %** · **Se anota.** SKI abajo, muy pequeño, de espaldas, quieto. Ni una mota en el aire. No habla nadie.
- Hoja `hoja_almacen13.png`, `hoja_espejo13.png`.

### E19 · `src/20_canos.js`
Mundos 2.5D al nivel de `../cap11/src/22_salon.js` y `../cap12/src/20_posada.js`, con coordenadas, sitios, encuadres (`CNO_ENC_SK`) y coste documentados.
- **`cnoTuberiaSK(put_, t, o)`** (`SKSEN`): por dentro de una tubería inmensa de hierro con remaches y chorretones, en curva suave hacia abajo; la caravana de tarros con ruedas y velas (los tarros los pinta K30; tú das los sitios `D.tarro(i)` y su traqueteo); a los lados pasan bocas de caño con su placa (`CANOS_SK`: LA FRAGUA HONDA con un resplandor rojo dentro, SORDINA blanca y mullida, LA ÚLTIMA color miel, PUERTO TÉMPANO con escarcha) y **HVÍTMARK**, cegado con tablas, por donde se cuela viento y nieve. `D.boca(k)`: el punto de donde sale la letra.
- **`cnoCieloSK(put_, t, o)`** (`SKPOS.cielo`): **EL PLANO.** Un cielo entero de bocas de caño, miles, de todos los tamaños, con su placa, como lunas apagadas, que se pierden en la bruma; y debajo, a doscientos metros, el pantano negro con cuatro luces. Que se abra la boca: profundidad, escala, silencio, y la caravana diminuta saliendo de uno de los caños por un raíl en espiral. Cámara lentísima. Se usa también, barato, como cielo de la orilla (`o.fondo`: horneado).
- **`cnoGotaSK(put_, t, …)`**: la gota que se forma en el borde de un caño, cae (`gotaVivaSK`) y llega.

### E20 · `src/22_orilla.js`
El decorado que más sale: que no se repita el fondo (por lo menos catorce encuadres `ORI_ENC_SK`).
- **`oriOrillaSK(put_, t, o)`**: el barro seco en placas, diez veces más ancho que el agua, con las rayas de las orillas antiguas (como los anillos de un árbol); cosas medio hundidas; el agua negra y lisa con su luz por dentro (con `luzTocaSK`: se enciende donde algo la roza); el cielo de caños en la bruma. `nivelSK(t)` mueve el borde del agua. **La vara** (`oriVaraSK`): por un lado, las rayas del nivel; por el otro, los nombres. **La cadena** gorda del poste, tensa, que se hunde en el centro; **el cartel** (`cartelSK`). **El remolino** (`remolinoSK`): muy despacio, un hoyo en el agua con las luces dando vueltas: tiene que dar un poco de miedo sin levantar la voz. La cadena que se mueve sola (`o.tira`), y el ***BLUP*** (`blupSK`): sale todo del agua, a lo grande.
- **`oriCasaFueraSK`**: un frasco enorme tumbado, medio hundido en el barro, con su boca de puerta, un farol, ropa tendida (guantes de goma, un babero), macetas de barro.
- **`oriMesaTeSK`**: la mesa plegable sacada fuera, con el farol y el agua detrás.
- A ras de suelo, para los pequeños: encuadres a 20 cm de altura, con SKI como un gigante.

### E21 · `src/24_frasco.js`
- **`frsCasaSK`** (`SKENT`): el interior de un frasco tumbado: paredes de cristal curvas y verdosas por las que se ve, borroso, el pantano; suelo de tablas, la mesa plegable, la tetera, baldas con tarros, una silla (la chistera encima), la romana colgada, dibujos de los pequeños pegados al cristal; la boca redonda como puerta. Hogar de comerciante: todo con su etiqueta. Al menos ocho encuadres.
- **`frsAlcobaSK`** (`SKAPR`, `SKMEL`): el fondo del frasco: la balda alta con los tarros, la baja con los nueve (`o.girados: n` 0…9: los que ya enseñan la etiqueta), la alfombra, el taburete con la vela, el móvil de tapones colgado del techo, la luz del agua que ondula por el cristal. Con la vela, íntima; **a oscuras, preciosa**: azul, con las luces de dentro de los pequeños. El final de la balda no se ve hasta que se hacen los ojos (`luzAmbSK('alcobaOscura')`). Al menos doce encuadres: uno muy bajo, detrás de SKI, con los cuatro metros enteros de lado a lado (el del brazo: **uno de los tres planos del capítulo**).

### E22 · `src/26_hondo.js`
- **`honBajaSK(put_, t, o)`** (`SKCAD`): el agua por metros (`o.m`, de serie `hondoSK(t)`): arriba, la superficie como una moneda de luz que se aleja; haces de luz; la cadena de eslabones gordos; motas que caen hacia abajo (`lucesSK`); **las cosas** flotando, enormes y tranquilas: la corona, el zapato, **un piano** (alguna tecla suelta), y alguna más pequeña (una cuchara, un reloj, una llave); abajo, cada vez más oscuro. El aro donde acaba la cadena.
- **`honEmbudoSK`**: el embudo de piedra lisa y barro negro visto desde el aro: vértigo; y abajo, pequeña y verde, ella. **`honFondoSK`** (`SKTAL`): el fondo: un cuenco redondo, el agujero de 91 cm en el centro, el agua girando alrededor y metiéndose por él, corchos y cera de otros intentos, una tecla de piano; con el *clop*, la chistera de tapón, copa abajo (`chisteraSK`), y todo se para. La cadena cuelga lejísimos, con su aro.
- **`honBurbujaSK(t)`**: el viaje de la burbuja (`burbujaSK`): la cámara sube con ella, en silencio, pasa el piano, el zapato, la corona y llega a la moneda. **Uno de los tres planos del capítulo.** Dentro de la burbuja, un reflejo que tiembla. `honSuperficieSK`: el agua quieta desde arriba, la burbuja que llega; el *pop*.
- Encuadres `HON_ENC_SK`, por lo menos doce. SKI se lee siempre contra algo claro: la moneda, un haz, ella.

### C13 · `src/65_musica.js`
Parte de `../cap12/src/65_musica.js` (máster, limitador, la voz cercana de Grímr, la de SKI con su pelo de eco, el ambiente que se aparta de las voces). `m13BleepSK` la llama `99_pelicula.js`; **los pequeños hablan en celesta**: cada letra que suena es su nota (`NOTAS_PEQUES_SK`, de acuerdo con K28), y los cuatro juntos, un acorde. `m13TiemposSK()` lee con guarda lo que publiquen las escenas (`cnfTiemposSK`, `posTiemposSK`, `airTiemposSK`, `apxTiemposSK`, `cadTiemposSK`, `talTiemposSK`, `carTiemposSK`, `aprTiemposSK`).
- **El tema es el vals de la Recolectora** (tuba y celesta, `../src/30_musica.js`): ♩ = 100, un compás 1,8 s, y **la rejilla empieza en `SKCNF.A`**: dos compases, un ciclo de la respiración de SKI. Aquí se descubre que es **una nana**: solo celesta en la alcoba; los pequeños lo tocan con gotas (`gotasSK`: la nota de cada gota es la del que corre a por ella; toda la parte del Poso suena como un xilófono de agua). En la despedida de `SKENT.blup` le falta la tuba.
- **La respiración es un instrumento** (`respirosSK`): aire, no voz; un ruido suave filtrado con dos formantes; se oye desde el primer segundo sin molestar (unos 16 dB por debajo de la voz en los huecos, menos bajo las líneas; en la alcoba, casi nada), y marca el compás. El del aro y el de `coge` se oyen enteros. Desde la burbuja no hay ni una muestra, y el compás ya no lo lleva nadie: el vals vuelve **sin tuba en el primer tiempo** (o con el primer tiempo vacío): que se note que falta algo.
- **El descenso:** corazón (`latidosSK`, con +.16 el segundo golpe), cadena, agua, y el vals muy lento, hundido, desde `SKCAD.ella`. **Con la burbuja, silencio TOTAL** (también el ambiente, las colas y la reverberación): de `SKCAD.oscuro` + 2 a `popSK()`. El *pop* es una sola nota, la de Merma. La música vuelve con el ***clop*** (`clopSK`), que tiene que ser el sonido más satisfactorio de la temporada.
- **Los caños** (`CANOS_SK`): dos segundos de la música o del ruido de su capítulo cada uno (cópialos de la partitura de cada uno), con eco de tubo. El de Hvítmark, viento.
- Pequeño y gracioso: la tarjeta que se arrastra, los tarros que traquetean, la aguja de la romana, el manotazo, la mano que llama dos veces a un tarro (**no es el toc, toc del 12: vidrio**), las galletas, los *pfff*, los *clin, clin* (`clinesSK`), los tirones (`tironesSK`) y el ***BLUP*** (`blupSK`: enorme).
- **«¿De quién será lo que quede?»**: silencio de verdad alrededor. **«HACE SUEÑO»**: todas las runas, grave, y se corta la nana.
- `SKARO`: los pasos, y nada que respire; el espejo respira con el mismo sonido de SKI, detrás de un cristal (`respiraEspejoSK`); **la losa, muda**: ni ambiente. Los créditos, el vals en caja de música, muy pequeño.
- El tema de SKI pierde su quinta nota (míralo en el 12 y dilo en tu informe). No se comenta en ningún texto que vaya a verse.
- −14 LUFS ±1 por escena con sonido (el descenso puede ir 4 por debajo), pico < 0,85, voz ≥ 9 dB sobre el resto en la mediana y ninguna línea por debajo de 6. Adapta `pruebas/audio.js` y `claves.js` (todavía llevan marcas del 12), en tramos de menos de un minuto.

## Cómo se trabaja en esta máquina
- Hay once agentes a la vez con 4 núcleos y 16 GB. **Un navegador cada uno**, `free -m` con más de 3000 disponibles antes de abrirlo, `timeout` en todo, y ciérralo. Para solo tus procesos, por su PID.
- Construye con tu etiqueta (`python3 build.py --tag k27`) y prueba con `SK_TAG=k27`. Guarda tu archivo solo cuando pase `node --check`: los demás construyen con él. Para probar un dibujo sin esperar la carga, quita las cargas en la página (`pruebas/contraste.js` enseña cómo: `FILM.load=[]` y `window.__prueba`).
- **Que ninguna orden pase de un minuto o dos:** parte las pruebas en trozos y haz varias capturas por carga de página. Las rejillas de sprites se prueban en node, sin navegador.
- Sin `git`. Sin identificadores de modelos de IA ni datos personales en los archivos.
- **Mira tus hojas** con la herramienta de leer imágenes antes de dar nada por bueno, y corrige: lo que no has visto no está hecho. Una hoja fea se rehace; no se entrega con una disculpa. Mira también a 320 px de ancho.
- Al acabar, borra tus builds con etiqueta y tus capturas sueltas, y deja tu informe (menos de 6 KB) en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap13-<agente>.md`: la API exacta (nombres, firmas, opciones, anclajes en cm, encuadres), coste en ms, qué hojas mirar, qué pides y qué queda flojo. Lo que no hayas comprobado, dilo.

## Segunda tanda: dirección (D44–D51)
Lee, además del contrato: tu tramo de `GUION.md` y de `dialogos.py` (cada marca), los informes `/tmp/claude-0/s/817139543542/scratchpad/informes/cap13-*.md` de lo que uses, y como modelo de escena `../cap12/src/56_toc.js` y `../cap12/src/60_blanca.js`.

**Lo que se entrega:** las `scene…SK(t)` de tu fila; `<prefijo>TiemposSK`, un objeto con los instantes finos que la música necesita, con nombres claros y comentados; `pruebas/<prefijo>.js` y tu hoja de contacto, un cuadro cada segundo o segundo y medio, más las tiras de los momentos clave (6 cuadros en 1 s). Las escenas llenan su tramo exacto y encajan por los dos lados: el último plano y el primero de escenas vecinas no pueden ser el mismo encuadre.

**Cómo se dirige este capítulo**
1. **Cada plano tiene una sola idea** y dura lo que tarda en entenderse. Corte nuevo cada 3–6 s; más largo solo si algo cambia dentro. Los que escuchan actúan.
2. **Ninguna cara de SKI de cerca.** Cuando el guion diga que SKI entiende algo, enseña su postura, lo que mira, a quién tiene enfrente, o la mano.
3. **Los pequeños, a su altura.** La cámara baja con ellos. Cuando habla uno, los otros tres hacen algo.
4. **SKI es oscuro**: detrás, algo claro (ver «Negro sobre negro»).
5. **La línea de cada uno se dice en plano.** Quien habla se ve, o se ve a quien le afecta. En primeros planos, el bocadillo no tapa la boca (`d.estrecho` y `fijo` los pone el montaje: pídelos).
6. **Los silencios se ruedan.** Donde `dialogos.py` deja aire, pasa algo pequeño y claro.
7. **Los pies pisan el suelo** y no patinan. Nadie se teletransporta entre planos: lleva un plano de sitios.
8. **La cámara se mueve por algo.** Con zoom lento, fija el tamaño del sprite por tramos (LECCIONES, «capítulo 9»).
9. **Una sola fuente por luz:** o la pone el objeto, o la pone la escena.
10. **Hornea en `LOAD_SK`** las poses, los decorados y los encuadres que vayan a aparecer en un corte. Objetivo: mediana ≤ 25 ms y ningún cuadro por encima de 60 después de cargar.
11. No toques los archivos de otros. Si algo está mal, arréglalo en el tuyo si puedes y pídelo en tu informe.
12. Antes de entregar, mira **tu** hoja entera: ¿se entiende sin leer?, ¿me río donde toca?, ¿qué tres planos son los más flojos? Rehaz esos tres.

## Notas de dirección tras la primera tanda (léelas antes de rodar)
Los once módulos construyen juntos, sin errores. Lo que ya está hecho no se vuelve a dibujar en las escenas. La API exacta está en la cabecera de cada módulo y en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap13-<agente>.md`.

**Quién pone qué**
| Para… | Se usa | Y no se repite |
|---|---|---|
| El almacén, los nueve, el espejo y la losa | `esjPuertaSK`, `esjNueveSK`, `esjEspejoSK`, `esjLosaSK` (17) | la luz: ya va dentro |
| El cielo de caños y la tubería | `cnoCieloSK`, `cnoTuberiaSK` (20), con `camSet(cnoCamSK(…))` **antes** | las velas y la luz de las bocas |
| La orilla | `oriOrillaSK(put, t, { plano })` (22): `D.sitios`, `D.opcSK(x, z)` | farol, motas, gotas, nieve al revés, `BLUP`, `luzAmbSK` |
| La casa y la alcoba | `frsCasaSK`, `frsAlcobaSK` con `frsCamSK('alcoba.brazo')` (24) | vela, farol y el tarro de Tara (lo mueve el decorado) |
| Bajo el agua | `honBajaSK`, `honEmbudoSK`, `honFondoSK`, `honBurbujaSK`, `honSuperficieSK` (26); los personajes, con `D.en` | la luz, el tapón y las luces que suben |
| Los insertos | `uti…PintaSK(t, { a })` (16), a pantalla completa y en vez de la escena | — |
| La letra de los caños, los tarros, los carros, la mesa | `utiCanoSK`, `utiTarroSK`, `utiCarroSK` (`vista: 'frente'` en las vistas `frente` y `detras`), `utiTazaSK`… | — |
| Primeros planos | `peqCaraSK(t, cual)` (12) y `rc13CaraSK(t, cual)` (14) | — |
| SKI | `ski13SK(put, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), anim, vista, dir })` (10) | — |
| El brazo | `estBrazoSK` (18_estira) con `luzManoSK` | — |

**Reglas que han salido de mirar las hojas**
1. **`luzHaloSK` detrás de SKI** en la orilla, el agua, el fondo y el té. Donde menos despega: `embudo.aro` y los generales del fondo.
2. **`reco13SK`, nunca `recolectoraSK`.** En la puerta va por delante del marco: `reco13SK(put, t, -150, 896, { ...D.opcSK(-144, 944), anim: 'llenaPuerta' })`. A z 944 el hueco la recorta y parece un bloque.
3. **Para que hable la Recolectora encajada, primer plano** (`rc13CaraSK`: encajada, dieron, quita). De lejos no se le ve la boca.
4. **Cámara quieta en la tubería, en el embudo y en el fondo**: solo zum y `tx`/`ty`. En `baja` y en la burbuja es libre. En la tubería, quieta quiere decir que se corta entre `lado`, `dos`, `ski`, `boca`, `detras` y `frente`.
5. **El remolino solo se ve en `gira`, `gira.alto` y `gira.cerca`.** Para mirar los caños desde el suelo, `cielo.arriba`.
6. **La burbuja no se toca**: ni bocadillo, ni rótulo, ni nada más en el cuadro.
7. **`neto` en `peqCaraSK`** arranca en «¿Cuántos años tiene usted?»; en `hilito` el vaho sale hacia la izquierda, así que en el plano general de antes y de después SKI está a la izquierda de Merma.
8. **La escalera y el cubo de éter se hacen en medio segundo o menos**: a medio hacer no se entienden.
9. **Los dedos de `cuentaDedos` no se cuentan de lejos**: plano medio o corto, sin acercarse a la cara.
10. **Continuidad**: Ganga se queda con Brusca desde el final de `SKHAS` hasta el té; la capa, sobre el tarro grande desde `SKHAS` hasta que SKI la recoge en `SKMEL`; la chistera se queda en el agujero para siempre; el dedal es de la Recolectora desde `SKCAR`; la pelusa, en la cabeza de Merma siempre. SKI no respira desde la burbuja: ni pecho, ni vaho, ni hombros, salvo el suspiro mudo de `SKARO`.
11. **`SKTAL.tiron` dura ahora 0,37 s más.** Todo se cuelga de las marcas; no escribas segundos a mano.
12. Los planos cuelgan de las marcas de `dialogos.py`. Entre la última palabra de una frase y el corte, deja al menos 0,3 s.

**La carga.** Hoy son 22,5 s sin GPU y con la máquina a medias, con 77 pasos: es mucho. Cada escena hornea solo lo suyo y con medida: **como mucho 1,5 s**, por filas y animaciones concretas (`sk13HornoSK(t, [{ anim, vista, filas }])`), nunca «todo por si acaso». Si un corte da un tirón, hornea ese cuadro, no la escena.

**Cómo probar deprisa.** Un solo navegador por agente; quita las cargas que no uses, como hacen `pruebas/orilla.js` y `pruebas/espejo13.js`. Copia el esqueleto de una de esas y cambia lo que haga falta. Antes de entregar, una pasada con la carga entera.
