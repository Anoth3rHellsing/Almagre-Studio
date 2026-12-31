# Las desventuras de SKI · Capítulo 12 «El anterior» · contrato de producción

Cuarto capítulo de la segunda temporada. **Léete primero**, en este orden:
1. `../cap5/PRODUCCION.md`: solo «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa» y «Cómo está montado» (cambia `cap5` por `cap12`).
2. `GUION.md` de este capítulo, entero: es corto y es la película.
3. `dialogos.py`: los tiempos. **El comentario encima de cada escena explica cada marca: es la lista de lo que pasa.** Si no coincide con el guion, manda `dialogos.py`. `python3 dialogos.py` imprime la línea de tiempo.
4. `src/05_base.js`: `skiEstadoSK`, `brazoSK`, `salSK`, `toquesSK`, `toquesMudosSK`, `nudilloSK`, `pasosSK`, `andaSK`, `horaSK`, `blancaSK`, `blancaFSK`, `sombraAltaSK`, `puertaSK`, `plataSK`, `rieSK`, `cucharaSK`, `botaSK`, `letreroSK`. Todo lo que cambia con el capítulo sale de ahí.
5. `../../LECCIONES.md`: secciones «capítulo 9», «Hace frío» y «Etiqueta».

La vara de medir es el capítulo 11 (`../cap11/src/`), que el director llamó «perfecto». Sus módulos y los del 10 **no se cargan aquí** (solo `../cap9/src/10_ski9.js`): si quieres algo suyo, cópialo a tu archivo con tu prefijo. La condición de este capítulo en los módulos comunes es **`typeof SKTOC !== 'undefined'`**.

## Qué tiene de especial
1. **La cara de SKI, de cerca: NINGUNA VEZ.** Norma del director. Ni insertos ni ilustraciones de la máscara, ni la capucha por detrás llenando el cuadro. Acercar la cámara al muñeco sí vale. Lo que SKI siente lo cuentan su postura, sus manos, lo que mira y la cara de quien tiene delante. Los primeros planos de los demás le encantan: se hacen, y muy bien.
2. **El toc, toc es el capítulo.** Suena cinco veces y significa otra cosa cada vez. Mano, sonido y reacción, clavados en `toquesSK()`.
3. **Los caracoles son lentos; el capítulo, no.** Lo lento es un chiste o una emoción. En segundo plano se mueven despacio; hablan a ritmo normal.
4. **Nadie se enfada, nadie llora a gritos.** Todo contenido. La emoción está en una cuchara que se endereza.
5. **Eyvind: siempre de espaldas o de lejos, y solo de plata.** Alto (191), abrigo largo hasta los pies, hombros anchos, un poco presumido. Nunca se le ve la cara. SKI mide 156.
6. **El abrigo tapa todo el éter** cuando SKI se lo echa por encima. Se ve un segundo y no se comenta.
7. **La mano izquierda es suya, de carne**: coge la cuchara, está dentro de la concha de Prisa, da el último toque. La derecha, negra. **Nunca se confunden**: antes de dar por buena una postura con toque, comprueba qué mano es. En 1–4 de los toques la da: calma → la NEGRA; puerta → la NEGRA; nina → Doña Calma; suya → la IZQUIERDA de carne; cristal → no se ve quién.
8. **SKI es oscuro:** detrás, algo claro (pared de cal, ventana de oro, sal, vapor, lumbre).
9. **Sin gore.** El brazo es sal que se lleva tela y un brillo negro debajo.
10. Prohibido: escribir el nombre que SKI tenía antes; gastar «Porque alguien tiene que hacerlo» (es del 16); que SKI prometa volver; enseñar la cara de Eyvind; que alguien le sugiera el abrigo en voz alta.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **L3** | `src/18_luz.js` | `luz` | La hora, la lumbre, las velas, la sal, la Blanca y la noche azul |
| 1 | **K22** | `src/10_ski12.js` | `sk12` | Lo nuevo de SKI; Brusca, Pliego y la pelusa |
| 1 | **K23** | `src/12_calma.js` | `cal` | Doña Calma y Prisa |
| 1 | **K24** | `src/14_huespedes.js` | `hsp` | Don Sosiego, Enseguida, el huésped, la caracola, el niño y los demás |
| 1 | **K25** | `src/16_utileria12.js` | `utl` | Bocadillos, utilería, papeles e insertos |
| 1 | **K26** | `src/17_plata.js` | `pla` | El dibujo de plata, el cuarto Hueco, la balda de los nueve, el espejo y la losa |
| 1 | **E16** | `src/20_posada.js` | `psd` | La posada por fuera, el zaguán, la escalera, el cuarto y el mostrador |
| 1 | **E17** | `src/22_comedor.js` | `cmd` | El comedor, el cucharero, la cocina, la puerta de atrás y el escalón de noche |
| 1 | **E18** | `src/24_salar.js` | `slr` | El salar, las huellas, la Blanca y la orilla del perejil |
| 1 | **C12** | `src/65_musica.js` | `m12` / `son` | La música y el sonido |
| 2 | **D37** | `src/50_prestada.js` | `pre` | `scenePrestadaSK`, `sceneOtraSK` |
| 2 | **D38** | `src/52_siempre.js` | `sie` | `sceneSiempreSK` |
| 2 | **D39** | `src/54_falta.js` | `fal` | `sceneFaltaSK`, `sceneSopaSK` |
| 2 | **D40** | `src/56_toc.js` | `toc` | `sceneTocSK` |
| 2 | **D41** | `src/58_pasos.js` | `pas` | `scenePasosSK` |
| 2 | **D42** | `src/60_blanca.js` | `blc` | `scenePerejilSK`, `sceneBlancaSK` |
| 2 | **D43** | `src/62_como.js` | `com` | `sceneComoSK`, `sceneFinSK` |

Cada uno toca solo su archivo y su prueba en `pruebas/`. `dialogos.py`, `05_base.js`, `45_intro.js`, `97_integracion.js`, `99_pelicula.js` y `build.py` son del montaje: lo que necesites cambiar, pídelo en tu informe. Sufijo `SK` y tu prefijo en todo; grep antes de declarar un nombre, también en los archivos de los demás de este capítulo.

**Unidades (cm del motor).** SKI, 156 de alto. Doña Calma, 185 hasta lo alto de la concha y 210 de largo. Prisa, 78 de alto y 85 de largo (cabe a la espalda de SKI). Don Sosiego, 150 sentado en su silla. Enseguida, 135. El huésped, 150. La caracola, 145. El niño de la barba, 70. Los demás, 110–170. **El Hueco nº 4 mide 191**: SKI lo mira hacia arriba.
**Cómo son los caracoles.** De verdad y con encanto, ni de cuento infantil ni monstruos: concha en espiral con su color y sus vetas, cuerpo blando y húmedo que se desliza (sin pies; dejan un rastro que brilla), cuello, cara sencilla con boca pequeña, **los ojos en la punta de las dos antenas largas** (son lo que actúa: se encogen, se inclinan, miran a sitios distintos) y dos antenas cortas debajo. **Dos brazos cortos y blandos** que salen del pecho, con manitas de tres dedos: sirven platos y escriben. Ropa mínima: un delantal, una pajarita, un chal. Misma técnica, API y calidad que las polillas del 11 (`../cap11/src/12_damas.js`, `14_nobles.js`): rejilla de píxeles con vistas `lado`, `tres4`, `frente`, `espalda`.

**La planta** (para que todo cuadre). La Última es una concha de 22 m de alto. **Por dentro** se entra por delante (escalón de 24 cm hacia abajo, a la izquierda Don Sosiego en su silla, a la derecha el mostrador con el registro), y de ahí al comedor, que es el centro de la concha: la mesa larga paralela al cuadro, la chimenea con la olla a la izquierda, el cucharero en la pared del fondo, la ventana con el huésped a la derecha y, al fondo a la derecha, **la puerta de atrás**, que da al salar. El letrero cuelga encima de la puerta de entrada y **se lee por los dos lados**. El dibujo de plata se hace en la pared de madera oscura junto a la chimenea.
**El salar:** la última tabla de la posada es el 0; la huella n está a n × 98 cm; las losas negras van de la 1 a la 312; la otra orilla, en la 624. **A la ida, SKI va de izquierda a derecha, de perfil: la posada queda a la izquierda.** **A la vuelta, en la Blanca, viene hacia la cámara (`frente` o `tres4`)**: así el brazo izquierdo, el que se pierde, está a la vista, a la derecha del cuadro, y **el viento entra siempre por la derecha del cuadro**.
**La bota:** la de la caja del 5 es la izquierda; la de la sal, la derecha. SKI la lleva desde `SKPAS.limpia` hasta `SKFIN.bota`.

## Tanda 1: qué hace falta
Cada agente decide el cómo. Manda la lista de marcas de `dialogos.py`; lo que sigue es lo que no se puede olvidar.

### L3 · `src/18_luz.js` (lo usan todos: guarda pronto una primera versión que funcione)
Parte de `../cap11/src/18_luz.js` (con su informe `cap11-L2.md`) y de lo que sirva de `../cap10/src/18_luz.js` (la lumbre, la noche azul). Se quedan el mapa pequeño que multiplica el cuadro, los focos en el mundo, `luzActorSK(x, z, t)`, `luzCaraSK`, el haz volumétrico y el filo de luz solo por fuera.
- `luzEmpiezaSK(t)`, `luzCierraSK(t)`. `luzAmbSK(nombre | {…})`: `oro` (fuera, la tarde), `zaguan`, `comedor`, `cuarto`, `salar` (blanco azulado que no quema: SKI y las huellas negras se leen solos), `ocaso`, `blanca` (dentro del viento: todo claro y plano, siluetas), `noche` (el escalón: sal azul, luz cálida que sale por la ventana), `almacen`, `horneado`. Se modulan con `horaSK(t)`: a la vuelta, dentro, ya manda la lumbre.
- `luzVelaSK`, `luzLumbreSK(x, alto, z, t, o)` (parpadeo de fuego), `luzVentanaSK(put_, t, o)` (el haz de la tarde con polvo, que se va inclinando y enrojeciendo), **`luzPuertaSK(put_, t, o)`**: por la puerta que se abre (`puertaSK(t)`) entra, en `SKBLA`, una rendija blanca de tormenta que crece por el suelo; y visto desde fuera, una rendija de ámbar en mitad del blanco.
- Plata: `luzPlataSK(u)` o lo que necesite K26 para que la línea brille sin quemar.
- Coste total ≤ 8 ms por cuadro sin GPU. Hoja `hoja_luz.png`.

### K22 · `src/10_ski12.js`
`ski12SK`, `brusca12SK`, `pliego12SK`, `pelusa12SK` envuelven a `ski9SK`, `brusca9SK` y `pliego9SK`; copia de `../cap11/src/10_ski11.js` la capa rota, los bocados y lo que valga. `brazoI`/`brazoIU` ya está en `../src/ski.js`: comprueba que se lee en las vistas de la carga.
- **`sal` 0…1:** SKI cubierto de sal (hombros, capucha, capa, botas): blanco sobre negro, que se lea. **`cuchara: 1`** al cinto.
- **SKI:** `caeSentado`, `tripas` (se mira la tripa), `abreCaja`, `cogeCuchara` (con la IZQUIERDA, le echa vaho, la frota), `guardaCinto`, `cae12`; `palpa` (se palpa los brazos: no le ha pasado nada), `leeLetrero`, `esperaS` (se inclina hacia Sosiego, cambia el peso, mira a los lados), **`tropiezo`** (el escalón: rápido y tonto), `enElSuelo`, `huele` (la cabeza sigue el olor), `finge` (hombros atrás, más alto), `puntillas`, **`abrigo`** (`abrigoU` 0…1: se lo echa y desaparece dentro, suelo barrido, solo asoma la máscara; ni una mancha de éter), `cuelgaAbrigo`, `tumbado12` (en la cama), `firma12`, `cojea` (y cambia de pierna), **`canta`** (con todo el cuerpo, fatal), `cogeBoton`, `dedoMantel`, `seTocaCinto`, `tapaCapa`, `sentado12` (en un taburete, a la mesa), `cogeAire`, **`manoSube`** (`manoU` 0…1: la mano derecha sube y cruza sola; SKI la mira ir, el cuerpo se queda atrás), **`toca`** (la negra) y **`tocaI`** (la de carne), con los nudillos en `nudilloSK(t)`, `recogeMano` (la izquierda recoge a la derecha), `ponCuchara`, `miraArriba`, `garganta`, `ataBota`, `miraDentro`, **`salta12`** (tranco con `andaSK(t)`: estira, cae, se tambalea), **`andaAlto`** (piernas largas y tranquilas, torso de pasajero: los brazos no saben qué hacer), `para12`, `miraBota`, `cogeBota`, `bajoBrazo` (con la bota), `pasoCrac` (tantea y carga el peso), `sinAire`, **`carga`** (Prisa a la espalda; la mano izquierda metida en la concha; andar contra el viento, en `frente` y `tres4`; `R.espalda` y `R.manoI` para anclarla), `tapaPrisa` (la capa por encima), `ciego`, `flojo` (afloja), `solas` (las piernas de Eyvind, el cuerpo dormido), **`llamaNada`** (la mano negra en el aire), `espera12`, `felpudo` (brazos abiertos mientras lo barren), `come` (con cuchara), `pruebaSopa` (se queda quieto), `escalonS` (sentado en el escalón), `cabezaLado`, `cogeNueva`, `aprieta12`, `miraNudillos`, `dejaBota`, `ponRamita` (con cuidado, de puntillas: el otro es alto), `escribeTiza`, `seVa12`, `miraLosa` (de espaldas, pequeño).
- `R.manoI`, `R.manoD`, `R.cabeza`, `R.espalda` en cm. Sombra alta: `sombraAltaSK(t)` cambia su sombra por la de un hombre con abrigo.
- **Brusca:** `caeUltima`, `mirarCaja`, `trota` (de losa en losa sin esfuerzo), `comePerejil`, `lumbre` (tumbada, seca), `comeLetrero`. **Pliego:** `pruebaPapel` (la punta de la lengua; se queda quieto), `umbral`, `sella`, `abreDisimulado`. **La pelusa:** `losa` (sentada en una huella, se queda atrás), `vuelve`.
- Hojas `hoja_ski12.png`, `hoja_toca.png`, `hoja_carga.png`, `hoja_reparto12.png`. `sk12HornoSK(t, [...])` para la carga.

### K23 · `src/12_calma.js`
Las dos que sostienen el capítulo. **Doña Calma:** concha color miel, delantal, moño no: antenas con unas gafitas de media luna en una. Redonda, firme, buena. `dePie`, `habla`, `desliza` (vistas), `reconoce` (suelta un peso), `rieNariz`, `sube` (la escalera), `codoLibro`, `sentada` (a la mesa, de frente a SKI), `esperaRespuesta` (le brillan los ojos), **`inmovil`** y **`abierto`** (dice «Está abierto» sin pensar, de espaldas a su propia sorpresa), `miraMano`, `endereza` (la cuchara, un milímetro), `dibuja` (la mano por la pared: ancla `R.mano` para la línea), `umbral`, `deEspaldas` (con la cuchara en la mano, no se atreve), `vuelve`, `cogePerejil`, `huele`, `pica`, `echa`, `tocaHija`, `come`, `escalon` (sentada al lado de SKI), `cuenta`, `daCuchara`.
- **Prisa:** concha verde clara, chiquita, antenas grandes, todo le interesa. Rápida para un caracol: que se note y haga gracia. `cesto` (sentada), `habla`, `mira`, `antenasEncoge` (te quieren), `asi` (dos toques en el aire), `aCuestas` (a la espalda de SKI, frente y tres4, con y sin capa por encima), `pica` (se encoge), `delante`, `traePerejil`, `dentro` (se mete en la concha y se ríe: la concha tiembla), `come`.
- **Primeros planos en rejilla propia:** Calma en «Bienvenido otra vez»; Calma esperando en «¿La trae?»; **«Está abierto» (1)**: es el plano del capítulo: los ojos, muy abiertos, que miran a doscientos años de distancia; Calma en «Bueno. Le gustaba la gente»; Calma de espaldas a la puerta, los ojos vueltos hacia atrás sin volverse; Prisa en «¿He tardado mucho?»; Prisa diciendo «Eyvind»; madre e hija juntas; Calma en «Mejor».
- `ELENCO.calma` (`calma`), `ELENCO.prisa` (`nina`). Hojas `hoja_calma.png`, `hoja_prisa.png`, `hoja_calma_pp.png`.

### K24 · `src/14_huespedes.js`
- **Don Sosiego:** viejísimo, concha gris con musgo, bigote, la boca que se abre en tres segundos. `sentado`, `abreBoca` (`u`), `mantiene`, `sigueEnEllo` (al fondo, durante todo el capítulo, la boca va por otra sílaba), `acaba` (satisfecho). **Enseguida:** pajarita, bandeja con copas que tiemblan, siempre a punto de llegar. `cruza` (lento, con cara de prisa), `bandeja`, `dejaBandeja`, `sePone` (en camino), `abrePuerta` (empuja la puerta con todo el cuerpo). **El huésped de la ventana:** boina, manos en un vaso; `mira`, `habla`, `piensa` (el chiste: se lo piensa mucho). **La caracola de la rodilla** (chal, no tiene rodillas), con dos más que se emocionan. **El niño de la barba:** pequeño, barba blanca hasta el suelo, y de verdad es un niño: gorrito, voz grave. `daBoton`.
- **Los de la casa** (`hspGenteSK(put_, t, lista)`): cinco cuerpos y muchas conchas por semilla, horneados, hasta 16 en cuadro: `charla`, `asiente` (todos), `miraSki`, `para` (todos quietos), `umbral`, `dePieQuietos`, `vuelven`, `barre` (con una escobita de mango larguísimo), `cenan`, `felices`. Dejan rastro.
- **Primeros planos:** Sosiego con la boca abierta; el huésped pensando; el niño de la barba; una fila de caras cuando se para la posada.
- `ELENCO.sosiego` (`sosiego`), `enseguida` (`mozo`), `huesped`, `caracola`, `nino` (`huesped`). Hojas `hoja_huespedes.png`, `hoja_huespedes_pp.png`, `hoja_casa.png`.

### K25 · `src/16_utileria12.js`
- **Bocadillos** (en `BOCADILLOS` y `BOCADILLO_NOMBRES`, sin tocar el motor; mira `../cap11/src/16_utileria11.js`): `calma`, `huesped`, `caracola`, `nino` (posavasos de madera clara con cerco de vaso; «DOÑA CALMA», «UN HUÉSPED», «UNA CARACOLA», «UN NIÑO»), `sosiego` (el mismo, casi vacío: las letras llegan solas; «DON SOSIEGO»), `enseguida` (comanda de papel; no tiene líneas propias, así que basta con que exista), `prisa` (hoja de perejil; «PRISA»). SKI y Grímr, los de siempre, con la gota violeta del 9.
- **Papeles e insertos en rejilla propia:** la caja abierta (la bota izquierda, el papel, la cuchara) y la **mano izquierda** cogiendo la cuchara; el letrero **AQUÍ NO TENEMOS PRISA.** (`letreroSK(t)`: mordido, **AQUÍ TENEMOS PRISA.**, con el mordisco donde estaba el NO); el registro con dos firmas de «El de siempre.» y la letra de SKI debajo; el dedo en el polvo del mantel; **el gancho vacío con la hoja de laurel**; la cuchara al cinto (el mismo dibujo del mango); la punta de la lengua en el papel; **los nudillos negros en la concha** (los dos golpes en `nudilloSK(t)`, y la mano abierta); la mano de carne que recoge a la negra; la cuchara en la mesa, y enderezada; la bota sola en la sal; el perejil al caer en la sopa; la cuchara nueva (**SKI** en el mango) en la mano izquierda; el sello CUMPLIDO sobre la firma vieja; la página **Brazo izquierdo · Motivo: por alguien que prometió volver.** (con las cuatro líneas anteriores de la temporada encima: cópialas de `../cap11/src/16_utileria11.js`).
- **Utilería en el mundo:** la caja del 5 (`../src/16_huecos.js`), cucharas, platos, copas, servilletas, vela, abrigo en su gancho, el botón, la olla con vapor, la escobita larguísima, el cesto, ramilletes, la bota.
- Hojas `hoja_utileria12.png`, `hoja_insertos12.png`, `hoja_bocadillos12.png` (todas las líneas; ninguna se sale).

### K26 · `src/17_plata.js`
- **El dibujo de plata** (`plaMuralSK(put_, t, o)` en el mundo, sobre la pared de E17, y `plaLienzoSK(t, o)` a pantalla completa): una sola línea húmeda que brilla, dibujada con mano de abuela, sobre madera oscura. Sigue `plataSK(t)`: el prado y el agua, la niña con el cesto que cruza, el lago que se seca por detrás de ella (la línea se vuelve punteado de sal), las dos orillas, **Eyvind de espaldas**, él de pie junto a una mesa que nadie empieza, los dos toques, y él andando muy pequeño y muy recto hasta que la línea se acaba, con la punta brillando un momento. Tiene que emocionar sin una cara. Movimiento suave: la línea respira. `plaRieSK(put_, t, o)`: el hombre que se ríe, de espaldas, en el escalón (`rieSK(t)`), con los hombros que le suben y bajan.
- **El almacén** (`SKPRE` y `SKFIN`): la caja en su sitio (`plaCajaSitioSK`) con la nave detrás, barata; **la balda de los nueve** (`plaBaldaSK`), con las piezas de `../src/16_huecos.js` y `../src/26_almacen.js`, y **el cuarto** (postura `golpe`, 191 cm): plano medio, y el **puño** en grande con la escarcha en los nudillos y luego la ramita; la etiqueta de runas y la tiza (una E, una Y y la mano de SKI tapando el resto: **nunca entero**). El perejil, lo único con color.
- **El espejo** (`plaEspejoFrascosSK`): igual que en el 11 (`uteEspejoFrascosSK`): quince frascos en su sitio, el nuevo se cierra; la etiqueta **Brazo izquierdo**; la sombra, y **una mano que se apoya por dentro del cristal** en los dos golpes. No se le ve la cara.
- **La losa final** (`plaLosaSK(t)`): piedra tallada enorme con un gancho y una cuchara colgada que se mece: **ÉTER: 49 %** · **Se anota.** SKI abajo, muy pequeño, de espaldas, mirándola; Brusca al lado.
- Hojas `hoja_plata.png`, `hoja_almacen12.png`.

### E16 · `src/20_posada.js`
Mundos 2.5D al nivel de `../cap11/src/22_salon.js`, con coordenadas, sitios, encuadres (`PSD_ENC_SK`) y coste documentados.
- **`psdFueraSK`:** el plano de apertura: que se abra la boca. Un camino que se acaba, prado de oro, y la concha enorme con ventanas encendidas, chimenea, musgo, geranios, ropa tendida, un banco; detrás, nada: un filo blanco en el horizonte. Con `horaSK(t)`. La puerta con su letrero.
- **`psdZaguanSK`:** la entrada, el escalón, la silla de Don Sosiego, el letrero por dentro, el mostrador con el registro y la campanilla. **`psdEscaleraSK`:** en espiral por dentro de la concha, nácar en las paredes; se sube de verdad. **`psdCuartoSK`:** la cama larga hecha, la mesilla con la vela, el gancho del abrigo, un ventanuco con el salar al fondo, muy lejos (la primera vez que se ve: que intrigue).
- Paredes claras (cal, nácar) detrás de SKI.

### E17 · `src/22_comedor.js`
- **`cmdComedorSK`:** el decorado del capítulo: donde se quiere cenar. Curvo, de nácar y madera, vigas en espiral, la mesa larga puesta para dieciséis (con polvo: cuidado con `o.polvo`, y sin polvo cuando cenan), la chimenea con la olla, la ventana de la tarde, el cucharero, la pared oscura del dibujo, la puerta de atrás con `puertaSK(t)`. Por lo menos catorce encuadres (`CMD_ENC_SK`): son seis minutos de película; que no se repita el fondo. Tres estados: tarde (`SKSIE`–`SKTOC`), **quieto y de pie** (`SKBLA.dentro`, velas, viento fuera) y **cena** (`SKSOP`, noche, lumbre, vapor: el plano más cálido de la temporada).
- **`cmdCuchareroSK`:** la pared de cucharas, cada una distinta, con su nombre a fuego (nombres de tiempo: Mañana, Rato, Lunes, Pausa, Todavía, Luego, Siempre, Ahora, Paz…); el gancho vacío con el laurel; en `SKCOM`, la de **EYVIND** en su sitio.
- **`cmdUmbralSK`:** la puerta de atrás desde fuera, con los caracoles sin pasar de la última tabla; y desde dentro hacia el blanco. **`cmdPuertaBlancaSK`:** la puerta desde dentro abriéndose a la tormenta, y desde fuera, una puerta de madera que aparece en mitad del blanco. **`cmdEscalonSK`:** el escalón de la entrada… de atrás, de noche, con la sal azul delante, las estrellas y la ventana cálida.

### E18 · `src/24_salar.js`
- **`slrSalarSK(put_, t, o)`:** blanco, liso, con las grietas en hexágonos que tienen los salares, un espejo de agua finísimo en algunas zonas que refleja el cielo, y nada más. **Las huellas negras** (`slrHuellasSK`): losas de éter con forma de suela, en su sitio (n × 98 cm), con su sombra; las nuevas (de la 313) según `pasosSK()`. `o.s`: por dónde va la cámara en huellas. Desplazamiento lateral barato (`andaSK(t).s`). La costra que cruje y la salmuera que hierve (`slrCrujeSK`). **El plano:** la mitad exacta: SKI y la bota diminutos en el centro del blanco; que dé vértigo. Encuadres `SLR_ENC_SK`, por lo menos doce.
- **La Blanca** (`slrBlancaSK(put_, t, o)` con `blancaSK(t)`): en el horizonte, una franja; luego una pared; luego encima. Capas de sal que cruzan de derecha a izquierda, ráfagas, y aire: se ve a SKI y poco más; de vez en cuando un hueco. Barata: hay un minuto entero dentro. Con `o.lejos`, de fondo.
- **`slrOrillaSK`:** la cuesta del perejil: verde, tierna, enorme, ordenada con doscientos años de paciencia (setos, un arco, caminitos, una mesa y dos sillas de perejil). Después de tanto blanco, tiene que ser una alegría.

### C12 · `src/65_musica.js`
Parte de `../cap11/src/65_musica.js` (máster, limitador, la voz cercana de Grímr, la de SKI con su pelo de eco, el viento que se aparta de las voces). `m12BleepSK` la llama `99_pelicula.js`. `m12TiemposSK()` lee con guarda lo que publiquen las escenas (`preTiemposSK`, `sieTiemposSK`, `falTiemposSK`, `tocTiemposSK`, `pasTiemposSK`, `blcTiemposSK`, `comTiemposSK`).
- **La canción de Eyvind**, el tema: una nana de taberna en tres por cuatro, que se pueda tararear a la primera, y que no se parezca al Vals de la Luz del 11 ni al de la Recolectora. **Cantada fatal** (`SKSIE.canta`: SKI con su voz de bleeps, desafinado y con convicción; la posada la reconoce); **entera** con el dibujo de plata (`SKTOC`, una guitarra sola); **ni una nota en el salar**; **toda la casa** en la cena (`SKSOP.cenan`), con el acordeón y las cucharas de percusión; en `SKCOM`, una caja de música que se queda sin cuerda; en `SKFIN`, solo las dos notas del toc, toc. Publica `CANCION_EYVIND_SK` (datos): vuelve en el 16.
- **El toc, toc** (`toquesSK()`) es un instrumento: dos golpes de madera, siempre en el mismo tono; el tono es la tónica de la canción. `calma`: concha, suave y hueca, y se corta TODO; `puerta`: madera de verdad, y el viento se corta en seco; `nina`: chiquito; `suya`: concha, cerca; `cristal`: sordo, torpe, detrás de un vidrio. Después de cada uno, silencio de verdad.
- **La posada:** guitarra dormida, contrabajo y caja de música, un pelo por detrás del tiempo. **El salar:** los pasos (`pasosSK()`: la losa suena a piedra hueca; el salto, a golpe; `anda`, dos pasos iguales y tranquilos; `crac`, a costra), el viento y Grímr. En «Trescientos trece» entra **una** nota. **La Blanca:** ruido ancho, granos de sal y cuerdas altísimas; la voz se oye.
- Pequeño y gracioso: las tripas, la tapa de la caja, el tropiezo, la risa por la nariz, la pluma, la puerta que cruje durante quince segundos, la bandeja, la escobita, Brusca con el letrero, el sello.
- El tema de SKI pierde su cuarta nota (míralo en el 11 y dilo). No se comenta en ningún texto que vaya a verse.
- −14 LUFS ±1 por escena con sonido (el salar puede ir 4 por debajo), pico < 0,85, voz ≥ 9 dB sobre el resto en la mediana y ninguna línea por debajo de 6. Adapta `pruebas/audio.js` y `claves.js` (todavía llevan marcas del 11), en tramos de menos de un minuto.

## Cómo se trabaja en esta máquina
- Hay diez agentes a la vez con 4 núcleos y 16 GB. **Un navegador cada uno**, `free -m` con más de 3000 disponibles antes de abrirlo, `timeout` en todo, y ciérralo. Para solo tus procesos, por su PID.
- Construye con tu etiqueta (`python3 build.py --tag k22`) y prueba con `SK_TAG=k22`. Guarda tu archivo solo cuando pase `node --check`: los demás construyen con él.
- **Que ninguna orden pase de un minuto o dos:** parte las pruebas en trozos y haz varias capturas por carga de página. Las rejillas de sprites se prueban en node, sin navegador.
- Sin `git`. Sin identificadores de modelos de IA ni datos personales en los archivos.
- **Mira tus hojas** con la herramienta de leer imágenes antes de dar nada por bueno, y corrige: lo que no has visto no está hecho. Una hoja fea se rehace; no se entrega con una disculpa. Mira también a 320 px de ancho.
- Al acabar, borra tus builds con etiqueta y tus capturas sueltas, y deja tu informe (menos de 6 KB) en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap12-<agente>.md`: la API exacta (nombres, firmas, opciones, anclajes en cm, encuadres), coste en ms, qué hojas mirar, qué pides y qué queda flojo. Lo que no hayas comprobado, dilo.

## Segunda tanda: dirección (D37–D43)
Lee, además del contrato: tu tramo de `GUION.md` y de `dialogos.py` (cada marca), los informes `/tmp/claude-0/s/817139543542/scratchpad/informes/cap12-*.md` de lo que uses, y como modelo de escena `../cap11/src/52_nota.js` y `../cap11/src/60_baile.js`.

**Lo que se entrega:** las `scene…SK(t)` de tu fila; `<prefijo>TiemposSK`, un objeto con los instantes finos que la música necesita, con nombres claros y comentados; `pruebas/<prefijo>.js` y tu hoja de contacto, un cuadro cada segundo o segundo y medio, más las tiras de los momentos clave (6 cuadros en 1 s). Las escenas llenan su tramo exacto y encajan por los dos lados: el último plano y el primero de escenas vecinas no pueden ser el mismo encuadre.

**Cómo se dirige este capítulo**
1. **Cada plano tiene una sola idea** y dura lo que tarda en entenderse. Corte nuevo cada 3–6 s; más largo solo si algo cambia dentro. Los que escuchan actúan.
2. **Ninguna cara de SKI de cerca.** Cuando el guion diga que SKI entiende algo, enseña su postura, lo que mira, a quién tiene enfrente, o el éter.
3. **En los silencios importantes, un solo plano y que respire.** «Está abierto» no se corta. Lo que importa se lee a 320 px.
4. **SKI es oscuro**: detrás, algo claro. El filo de luz, siempre con `fuera: true`; el tinte sobre SKI, ≤ .15.
5. **La línea de cada uno se dice en plano.** Quien habla se ve, o se ve a quien le afecta. Los bocadillos ocupan la parte de abajo o la de arriba (`POS[who]`): nada importante ahí mientras hay texto.
6. **Los silencios se ruedan.** Donde `dialogos.py` deja aire, pasa algo pequeño y claro.
7. **Los pies pisan el suelo** y no patinan. En la sal, el pie cae en su losa y en su segundo (`pasosSK`). Nadie se teletransporta entre planos: lleva un plano de sitios.
8. **La cámara se mueve por algo.** Con zoom lento, fija el tamaño del sprite por tramos (LECCIONES, «capítulo 9»).
9. **Una sola fuente por luz:** o la pone el objeto, o la pone la escena.
10. **Hornea en `LOAD_SK`** las poses y decorados que vayan a aparecer en un corte. Objetivo: mediana ≤ 25 ms y ningún cuadro por encima de 60 después de cargar.
11. No toques los archivos de otros. Si algo está mal, arréglalo en el tuyo si puedes y pídelo en tu informe.
12. Antes de entregar, mira **tu** hoja entera: ¿se entiende sin leer?, ¿me río donde toca?, ¿qué tres planos son los más flojos? Rehaz esos tres.


## Notas de dirección tras ver las hojas de la primera tanda (mandan sobre lo de arriba)
- **Don Sosiego trae su butaca** (K24): `psdZaguanSK(…, { silla: false })`, o saldrán dos.
- **Prisa a la espalda de SKI, de frente:** `lado: -1, dx: -10`. Desde el final de `tapaPrisa`, SKI con `sinCapa: 1` (la capa la lleva ella).
- **La sombra del otro** (`SKBLA.sombra`): la de K22 en la pared de sal (`sombraPared`), grande y clara: cabeza, hombros y abrigo. Las demás no se usan.
- **El toque de `SKCOM`:** SKI va a la DERECHA de Doña Calma, para casar con el inserto de K25.
- **El dibujo de plata se cuenta con `plaLienzoSK`** (a pantalla completa). El mural en la pared, solo para situar y para ver a Doña Calma dibujando.
- **La escalera:** entre los peldaños 24 y 28 a SKI lo tapa el tramo de delante: ahí se corta.
- **La tiza la lleva la mano negra**; la ramita, la izquierda, la de carne (guante pardo). Así queda.
- **Del salar azul a la orilla rosa:** el último plano de `SKPAS` ya va tirando a rosa por el horizonte (`horaSK`), para que el corte sea una alegría y no un salto.
- **Doña Calma en «Está abierto» (K23):** el primer plano sigue solo a `SKTOC`. No se corta desde antes del primer toque hasta que se cierra su bocadillo, salvo el inserto de los nudillos: manda la cara.
- **Coste:** cámara quieta en el almacén, en la mitad exacta, en la orilla y en los generales de fuera. En la Blanca, un solo velo.
- **La caja del 5 y la bota:** la de los insertos de K25 (caña marrón, borde de pelo, cordones claros). En los planos del mundo donde se vea dentro la bota antigua, encuadra para que no se lea.
- **Los nombres de las cucharas son de tiempo:** a los lados de EYVIND van JUNIO y ENERO (ya cambiado en K25).

## Límite de esta tanda: qué se puede empezar ya
D37 (`SKPRE`, `SKOTR`) y D41 (`SKPAS`) tienen ya todas sus piezas. Los demás esperan al comedor (E17).

## El comedor ya está (E17): manda sobre el «Límite de esta tanda»
- Todas las escenas pueden empezar. `cmdCamSK` va siempre ANTES del decorado; la gente se coloca con `D.sitios` o `D.v(x, z)`.
- **La mesa no se tapa.** Con todos de pie o cenando, los caracoles grandes van detrás y en las cabeceras; en el lado de cámara, solo los bajitos (conchas pequeñas, niños) o nadie. El mantel, los platos y el hueco de la cuchara tienen que verse.
- **Puerta que se abre en la Blanca:** la rendija de luz miel es lo único cálido del cuadro. Es uno de los dos planos del capítulo.
- **Vapor de la cena:** en `SKSOP`, refuérzalo en los planos medios. En los generales da igual.
- **Primer corte a `comedor.general` y `blanca.lejos`:** ~105 ms. Que cada escena hornee en `LOAD_SK` los encuadres que use.
- **Continuidad de sitios en la mesa:** cabecera de la puerta, Doña Calma; SKI enfrente, en `SKTOC`. El sitio vacío con hueco de cuchara es el mismo en `SKFAL`, `SKTOC` y `SKSOP`.

## Para el montaje (se va llenando con los informes)
- D37: `plaFijoSK` guarda el fondo a medias si se pinta por primera vez dentro de un recorte (iris). Quien use un fondo fijo tras un recorte, que lo hornee antes. Picos en 16.0, 16.7 (iris) y 39.1 (túnel). Bocadillo de «Me gusta» (60.2): mirar si tapa demasiado a SKI.
- D41: los pies de la cuenta ya alternan en `pasosSK` (base). Medir con la máquina libre los planos del umbral con toda la casa. Mirar por qué `mesa` (SKPAS+23.7), `mitad` (100.6, 105.5) y `crac` (134.3) no repiten el mismo cuadro. Recortar carga si hace falta: el cuadro del medio de `pasPintaCargaSK`.
- D40: en los primeros planos de Doña Calma el bocadillo tapa la boca (sobre todo en «Está abierto»). En el montaje, correr ese bocadillo a la izquierda, sobre la concha, y dejar la cara libre. Medir los picos (peor 188 ms, con la máquina cargada). Mirar la unión 54→56 y 56→58.
