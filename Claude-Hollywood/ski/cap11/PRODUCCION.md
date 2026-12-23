# Las desventuras de SKI · Capítulo 11 «Etiqueta» · contrato de producción

Tercer capítulo de la segunda temporada. **Léete primero**, en este orden:
1. `../cap5/PRODUCCION.md`: solo «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa» y «Cómo está montado» (cambia `cap5` por `cap11`).
2. `GUION.md` de este capítulo, entero: es corto y es la película.
3. `dialogos.py`: los tiempos. **El comentario encima de cada escena explica cada marca: es la lista de lo que pasa.** Si no coincide con el guion, manda `dialogos.py`. `python3 dialogos.py` imprime la línea de tiempo (sin argumentos vuelve a escribir `src/07_dialogos.js`, idéntico).
4. `src/05_base.js`: `skiEstadoSK`, `nervioSK`, `plocsSK`, `bocadosSK`, `jarronSK`, `valsSK`, `giroSK`, `rendijaSK`, `velasSK`, `barraSK`, `piernaSK`, `destellosSK`, `veloSK`, `tonoLuzSK`, `taconesSK`. Todo lo que se mueve con el capítulo sale de ahí.
5. `../../LECCIONES.md`: secciones «capítulos 5–8», «capítulo 9» y «Hace frío».

La vara de medir es el capítulo 10 (`../cap10/src/`), que el director aprobó. Sus módulos **no se cargan aquí** (solo `../cap9/src/10_ski9.js`): si quieres algo suyo, cópialo a tu archivo con tu prefijo. La condición de este capítulo en los módulos comunes es **`typeof SKRDJ !== 'undefined'`**.

## Qué tiene de especial
1. **La cara de SKI, de cerca: NINGUNA VEZ.** Norma del director («se ve raro el close up de la cara de SKI»). No hay insertos ni ilustraciones de la máscara, ni la cara de frente a toda pantalla. Acercar la cámara al muñeco sí vale. Lo que SKI siente lo cuentan el éter (gotea o se para), su postura y las caras de quienes le miran. Los primeros planos de los demás personajes sí le gustan: se hacen, y muy bien.
2. **El chiste:** SKI esconde de mil maneras lo que todo el mundo ve, rodeado de cientos de abrigos. **Los abrigos salen de fondo en todos los planos y nadie los señala.**
3. **Los nobles hacen como que no.** Miran y apartan la vista, miran al techo, se tapan con el abanico, mastican algo que no están masticando. Eso ocurre en cuadro, claro y a tiempo, sin subrayados.
4. **El éter es un actor.** Gotas que se arrepienten, pompas, una flor, una cola de tres metros, una cortina, un velo. Negro brillante con reflejo morado. Se mueve con lo que SKI siente.
5. **La luz.** Dentro, cálido y mullido: burdeos, oro viejo, madera, velas. La Rendija es blanca y dura, y dibuja una raya que nadie pisa. Se apagan las velas y manda ella.
6. **SKI es oscuro:** detrás de él va siempre algo claro (panel dorado, espejo, resplandor de velas, cortina crema, la luz). Un plano que a 320 px no se entiende, no vale.
7. **Se baila de verdad.** Los pasos de todos caen en la rejilla de `valsSK(t)`, la misma que toca la orquesta.
8. **Sin gore.** La pierna es un destello, un paso más corto y una bota que humea.
9. **La mano izquierda** toca el papel, a Gasa y el botón. Se ve; no se comenta. La sombra del final tampoco.
10. Prohibido: escribir el nombre que SKI tenía antes; gastar «Porque alguien tiene que hacerlo» (es del 16); enseñar la cara que hay debajo de la máscara; que alguien le sugiera el abrigo en voz alta.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **L2** | `src/18_luz.js` | `luz` | Las velas, la Rendija, el velo y la luz de los personajes |
| 1 | **K18** | `src/10_ski11.js` | `sk11` | Lo nuevo de SKI y su éter; Brusca, Pliego y la pelusa |
| 1 | **K19** | `src/12_damas.js` | `dam` | La Condesa, Gasa y las otras cuatro muchachas |
| 1 | **K20** | `src/14_nobles.js` | `nob` | Los nobles (la multitud), el Barón, las Popelín, Dobladillo, la del guardarropa y los grillos |
| 1 | **K21** | `src/16_utileria11.js` | `ute` | Bocadillos, utilería, papeles, insertos y los frascos del final |
| 1 | **E13** | `src/20_antesala.js` | `ant` | La percha, la antesala, el guardarropa y la estantería de las sombrereras |
| 1 | **E14** | `src/22_salon.js` | `sal` | El Gran Salón, el balcón, la pared de retratos y el montón de abrigos |
| 1 | **E15** | `src/24_rendija.js` | `ren` | La puerta, la Rendija, la escalera de cajones, la barra, y lo de fuera |
| 1 | **C11** | `src/65_musica.js` | `m11` / `son` | La música y el sonido |
| 2 | **D30** | `src/50_percha.js` | `per` | `scenePerchaSK`, `sceneEsteSK` |
| 2 | **D31** | `src/52_nota.js` | `not` | `sceneNotaSK`, `sceneTodosSK` |
| 2 | **D32** | `src/54_salon.js` | `gra` | `sceneSalonSK` |
| 2 | **D33** | `src/56_vals.js` | `val` | `sceneValsSK`, `sceneBalconSK` |
| 2 | **D34** | `src/58_queman.js` | `que` | `sceneRendijaSK`, `sceneQuemanSK` |
| 2 | **D35** | `src/60_baile.js` | `bai` | `sceneBaileSK` |
| 2 | **D36** | `src/62_notaba.js` | `ntb` | `sceneNotabaSK`, `sceneFinSK` |

Cada uno toca solo su archivo y su prueba en `pruebas/`. `dialogos.py`, `05_base.js`, `45_intro.js`, `97_integracion.js`, `99_pelicula.js` y `build.py` son del montaje: lo que necesites cambiar, pídelo en tu informe. Sufijo `SK` y tu prefijo en todo; grep antes de declarar un nombre, también en los archivos de los demás de este capítulo.

**Unidades (cm del motor).** SKI, 156 de alto. Nobles, 150–175 (con antenas, 30 más), y 110–150 de ancho con las alas plegadas; el Barón, 150 de alto y otro tanto de ancho; la Condesa, 170; Gasa y las muchachas, 135; Dobladillo, 230 de largo (de pie, 190, y se dobla); la del guardarropa, 95; los grillos, 105.
**Dos escalas de ropa.** (a) *Abrigos de la talla de SKI*, colgados a cientos en el guardarropa, en la antesala y por los rincones del salón: se los podría poner cualquiera de ellos. (b) *Ropa gigante* que hace de arquitectura: columnas que son mangas y gabanes de 12 a 18 m, telones que son faldas, arañas de broches, espejos de mano de 6 m.

**La planta del Palacio** (para que todo cuadre): el Gran Salón mide 30 m de ancho por 40 de fondo. Al fondo (+z), la **puerta del armario**: dos hojas de madera de 45 m, con la junta en el centro (x = 0), que es por donde se abre la Rendija. Entrada con escalinata de 9 escalones cerca de la cámara a la izquierda. El trono, a la derecha del centro. La orquesta, a la derecha. La pared de retratos, a la izquierda. El balcón (un cajón abierto de una cómoda gigante), a la derecha, a 7 m de alto, mira al salón, a los retratos y a la puerta. La **barra** es un tubo de latón de 30 cm de grueso a 16 m de altura: nace en la pared izquierda, junto a la escalera de cajones, y va hacia el fondo hasta la junta de la puerta. **Arriba, en la barra, la cámara se pone siempre de perfil: la Rendija a la DERECHA del cuadro, y la pareja avanza de izquierda a derecha.** Encuadre de referencia: barra horizontal, 14 m a la vista, `barraSK(t).s` 0 → a la izquierda, 1 → a la derecha, a un metro de la luz.

## Tanda 1: qué hace falta
Cada agente decide el cómo. Manda la lista de marcas de `dialogos.py`; lo que sigue es lo que no se puede olvidar.

### L2 · `src/18_luz.js` (lo usan todos: guarda pronto una primera versión que funcione)
Parte de `../cap10/src/18_luz.js` (léelo, con su informe `cap10-L1.md`) y quita la noche, la nieve y la lumbre. **Se queda** el mapa pequeño que multiplica el cuadro, los focos en el mundo, `luzActorSK(x, z, t)`, `luzCaraSK`, el haz volumétrico, y el filo de luz solo por fuera. Los decorados se pintan claros y la penumbra la pone este módulo.
- `luzEmpiezaSK(t)` y `luzCierraSK(t)` (los llama `99_pelicula.js`; sin ambiente puesto no tocan el cuadro).
- `luzAmbSK(nombre | {…})`: `velas`, `antesala`, `guardarropa`, `penumbra` (solo la Rendija), `barra`, `sombrereras`, `horneado`. Se modula con `velasSK(t)` y `rendijaSK(t)`.
- `luzVelaSK(x, alto, z, t, o)`: el foco de una vela, con su parpadeo. `luzRendijaSK(put_, t, o)`: la hoja de luz de arriba abajo, con polvo flotando dentro, y la raya en el suelo; color de `tonoLuzSK(t)`; ancho de `rendijaSK(t)`; en el salón (de frente) y en la barra (a la derecha, de perfil: **contraluz** con filo blanco en las figuras).
- `luzVeloSK`: cuando el velo se abre, la luz que lo atraviesa llega de color y suave.
- Las alas de Gasa dejan pasar la luz: acuerda con K19 un `o.trasluz` 0…1.
- Coste total ≤ 8 ms por cuadro sin GPU. Hoja `hoja_luz.png`: el mismo sitio con velas, a oscuras, con la Rendija, en la barra a contraluz y con el velo.

### K18 · `src/10_ski11.js`
`ski11SK`, `brusca11SK`, `pliego11SK` envuelven a `ski9SK`, `brusca9SK` y `pliego9SK` (`../cap9/src/10_ski9.js`; mira cómo lo hace `../cap10/src/10_ski10.js`, y copia de allí la capa rota).
- **El éter que gotea** (`gotea` 0…1, brazo derecho): brilla más, le cuelgan gotas, hace pompas en el hombro; a 1 chorrea. Barato. Y las piezas sueltas, en el mundo: `sk11PlocSK` (cae, salpica), **`sk11GotaVuelveSK`** (la gota que se queda quieta, mira a los lados sin tener ojos, y vuelve corriendo a la bota: tiene que dar risa), `sk11CharcoSK`, `sk11ColaSK` (tres metros de negro brillante bajando los escalones detrás de él), `sk11FlorSK`, `sk11CortinaSK` (el chorro que cae por el balcón), **`sk11VeloSK`** (el éter que sube desde la pierna y se abre delante de los dos como un cristal ahumado: lo más bonito del capítulo; con `veloSK(t)`; translúcido de verdad, con la luz detrás).
- **`piernaI`** (`piernaIU`): ya está en `../src/ski.js`; comprueba que se lee en las vistas de baile. **`bocados`** 0…2: mordiscos limpios, con forma de bocado, en el borde de la capa. **`polvo`**: el brazo empolvado.
- **SKI:** `caePercha`, `colgado` (por la capucha, balanceándose, manos quietas), `colgadoOjos`, `caeEncima`, `sacudeA` (le sacude el chaleco a otro), `tieso11` (andar muy digno), `firma11`, `disimula` (mano tapando la manga, mirando a otro lado), `estira11` (la mano se va medio metro sola), `aprietaBrazo`, `polvera`, `cosquillas`, `estornuda11`, `trasBiombo` (solo la capucha y los pies), `conMaceta`, `bajaEscalera`, `helado` (un pie en el aire en el último escalón), `mirarCapa`, **el vals**: `valsCojo` (pisotones), `vals11` (los pasos en `valsSK(t)`: 1 largo, 2 y 3 cortos, con giro por vistas: lado, 3/4, frente, espalda), `valsCorto` (con la pierna izquierda cada vez más corta de paso), `ofreceMano`, `miraPie`, `escurre` (la manga en la maceta), `apoyaBalcon`, `inmovil` (deja de moverse: se tiene que notar), `agarraBrazo`, `deLado` (hablar mirando arriba), `brazoCaido` (solo en la pista), `discurso` (sin aspavientos), `miraManga`, `corre11`, `trepa` (de espaldas y de lado), **`abrigoEncima`** (un segundo: un señor con abrigo del cuello a los pies, sin una mancha), `tiraAbrigo`, `estiraCapa`, `tiendeMano` (la izquierda), `reverencia11`, `seCae`, `tumbado11`, `unOjo` (en el sprite, a distancia media), `seLevanta`, `sentadoAlto` (piernas colgando), `botonDedos` (da vueltas al botón con la izquierda), `asiente11`, `dormido11`. El agarre de baile: `R.manoI`, `R.manoD` y `R.hombro` en cm, para que la pareja encaje.
- **Brusca:** `cuelga`, `comeEtiqueta` (tira, corta y mastica una etiqueta; el abrigo, intacto; y mira), `cierraOjos`, `duerme11` (con el hilo y la etiqueta asomando; un ojo que se abre). **Pliego:** `cuelga`, `contra la pared con jarrón` (`jarron: 1`, flores incluidas, ofendido), `redacta`, `sella`, `abreDisimulado`. **La pelusa:** entra flotando, en el trono sobre su cojín, sin hacer absolutamente nada; y al final, en el hombro de alguien.
- `sk11HornoSK(t, [...])`: hornea poses en la carga. Hojas `hoja_ski11.png`, `hoja_vals.png`, `hoja_eter11.png`, `hoja_reparto11.png`.

### K19 · `src/12_damas.js`
Al nivel de las morsas (`../cap10/src/12_morsas.js`: API, vistas, primeros planos). Polillas de verdad y con encanto: antenas de pluma, ojos grandes, cuello de piel, alas como capas de terciopelo o de gasa. Nada de mariposas de cuento, ni de monstruos.
- **La Condesa:** vieja, de luto, muy derecha, alas gastadas, un botón de nácar en el pecho. Habla poco y mira mucho. `sentada`, `mira` (de arriba abajo), `habla`, `tiendeMano`, `vals` (con el agarre de SKI y en `valsSK`), `aprieta`, `aplaude` (despacio), `antena` (solo tiembla una), `seLevanta`, `ordena` («Música»), `levanta`, `quitaBoton`, `daBoton`.
- **Gasa:** que la quieran en dos segundos. Alas casi transparentes (se ve lo de detrás; con `trasluz`, encendidas), antenas demasiado grandes que lo cuentan todo. `dePie`, `sentadaBalcon` (pies colgando), `habla`, `mira`, `seVa`, `sube`, `pieAire`, `abreAlas`, `daMano`, `vals` (con SKI), `ojosCerrados`, `abreOjos`, `antenas`, `tira` (de la mano de SKI), `cuelgaHilo`, `sentada`. **Las otras cuatro muchachas:** de blanco, parecidas y distintas; `sube`, `alas`, `sentada` (pálidas), `llora`, `escalon`, `abrazo` (con su señora).
- **Primeros planos en rejilla propia:** la Condesa mirando a SKI («Este.»); la antena que tiembla; la mano que aprieta la tela; Gasa preguntando por qué no vuelve ninguna; «Es usted muy educado»; Gasa con los ojos cerrados, y **cuando los abre** (`SKBRR.hilo`: tiene que emocionar); la Condesa en «Yo no podía decirlo».
- `ELENCO.condesa` (ánimo `dama`) y `ELENCO.gasa` (`seda`). Hojas `hoja_damas.png`, `hoja_damas_pp.png`.

### K20 · `src/14_nobles.js`
- **La multitud** (`nobGenteSK(put_, t, lista)`): seis cuerpos y muchos trajes por semilla, con sprites horneados, barata: hasta 40 en cuadro. `reverencia`, `arrodilla`, `charla`, `miraAparta` (mira a SKI y aparta la vista), **`techo`** (todos a la vez), `sinRespirar`, `desmaya` (con retardo: el dominó de `SKQEM`), `mastica` (a escondidas), `baila` (parejas en `valsSK`), `pasoAdelante` (y disimula: guante, flor), `panuelo`, `aplaude`, `vuelto`, `suelta` (la cortina), `sueloMira`, `si` (todos a la vez), `cena` (sin disimulo). Los veintidós caballeros de la cola: chaleco, bastón, flor, perfectos. El del monóculo.
- **El Barón de Pana:** redondo, simpático, siempre masticando. `acerca`, `habla`, `palmada` (y se lleva el bocado), `hilo` (lo sorbe), `botonBoca`, `confiesa`. **Las hermanas Popelín:** idénticas, un abanico cada una; hablan sin mirarse. **Dobladillo:** pececillo de plata larguísimo, librea; `anuncia`, `dobla` (hasta el suelo, y a veces no consigue desdoblarse), `ordenaDesmayados`. **La del guardarropa:** pequeña, gorrito; `espera`, `mira` (a SKI, al brazo, a los abrigos), `abreBoca`. **Seis grillos con frac:** violines, contrabajo, flauta y una **cremallera** de percusión; `toca` (en `valsSK`), `para`, `media` (la cremallera a la mitad), `coge aire`, `miraCondesa`.
- **Primeros planos:** el monóculo que cae; las Popelín bajando los abanicos; el Barón con el hilo; cinco nobles mirando al techo; el Barón confesando.
- `ELENCO.baron`, `popelin`, `popelin2`, `guarda` (`noble`), `dobladillo` (`lacayo`), `salon` (`coro`). Hojas `hoja_nobles.png`, `hoja_nobles_pp.png`, `hoja_multitud.png`.

### K21 · `src/16_utileria11.js`
- **Bocadillos** (en `BOCADILLOS` y `BOCADILLO_NOMBRES`, sin tocar el motor; mira `../cap10/src/14_vecinos.js`): `condesa` (esquela con filo negro; «LA CONDESA»), `baron`, `popelin`, `popelin2`, `guarda`, `salon` (tarjeta de invitación con puntilla: **cada línea, con un mordisco más que la anterior**, contadas por su orden en `DLG`; el texto, siempre entero y legible; «EL BARÓN», «UNA POPELÍN», «OTRA POPELÍN», «GUARDARROPA», «EL SALÓN»), `gasa` (papel de seda, translúcido, sobre fondo que asegure la lectura), `dobladillo` (cinta de raso que se desenrolla). **SKI**, con la gota violeta del capítulo 9, y Grímr, los de siempre.
- **Papeles e insertos en rejilla propia:** el cartel cosido (**SE BUSCA ACOMPAÑANTE · Un baile. Etiqueta rigurosa.**), el contrato en la lengua, el contrato asomando (**QUE NO SE NOTE NADA RARO**), la firma con la mano negra, la gota (con K18), Brusca con la etiqueta, la capa con el bocado, el pie de éter dando el paso, el retrato **ORGANZA DE ENTRETELA** y el clavo vacío (con el hilo al final), **el hilo de la bombilla** (`SKBRR.bombilla`), la bota y el destello en la raya blanca, el botón de nácar en la mano izquierda, el sello CUMPLIDO, la página **Pierna izquierda · Motivo: por una polilla que quería ver la luz.**
- **Utilería:** perchas, polvera, silueta blanca en la pared, dos biombos con pies, maceta con flor y escarapela, paragüero, jarrón, copa y monóculo, cojín, sombrereras, cortina negra, pañuelos, velas y candelabros, abrigos de talla normal (cientos, baratos: `uteAbrigosSK`).
- **El almacén** (`SKFIN`): igual que en el 10 (`../cap10/src/16_utileria10.js`, `utdEspejoFrascosSK`): los catorce frascos en su sitio, el nuevo, alto, abajo del todo; la etiqueta **Pierna izquierda, resto** se escribe sola; la sombra, más alta, **con dos piernas**; el talón (`taconesSK()`) y la reverencia. No se le ve la cara. **La losa final** la dibuja D36: dale la etiqueta de tela cosida y los símbolos de lavado.
- Hojas `hoja_utileria11.png`, `hoja_insertos11.png`, `hoja_bocadillos11.png` (todas las líneas; ninguna se sale).

### E13 · `src/20_antesala.js`
Mundos 2.5D al nivel de `../cap10/src/20_puerto.js`, con coordenadas, sitios, encuadres (`ANT_ENC_SK`) y coste documentados.
- **`antPerchaSK`:** a oscuras, la barra y dos hileras de abrigos que no se acaban; tres perchas; una vela. **`antAntesalaSK`:** larga, con percheros, papel de tela a rayas, el cartel, la cola de veintidós, la Condesa al fondo en su butaca. **`antGuardarropaSK`:** el mostrador y novecientos abrigos en perspectiva hasta el punto de fuga (**es un chiste: tiene que ser descaradamente enorme**), percheros, el paragüero. **`antSombrererasSK`:** la estantería de arriba: sombrereras, polvo dorado, abajo el resplandor del salón y sombras cenando. Sereno; por lo menos cinco encuadres distintos para 57 s de charla.

### E14 · `src/22_salon.js`
- **`salSalonSK`:** el decorado del capítulo. Que se abra la boca al verlo entero (`SKGRN.salon`): columnas de gabanes gigantes, la araña de mil broches (luce con `velasSK`), espejos de mano como casas, suelo encerado con reflejo, el trono, el estrado de la orquesta, la escalinata, la puerta altísima al fondo (E15 pone la Rendija encima; acordad `renPuertaSK`). Detrás de SKI, zonas claras. Con encuadres de sobra (`SAL_ENC_SK`, por lo menos doce) y sitios para 40 nobles (`SAL_SITIOS_SK`) y para las parejas de baile. A oscuras, con la raya blanca en el suelo (`SKRDJ`), y con velas que vuelven de una en una (`SKNTB`).
- **`salBalconSK`:** el cajón de los guantes, con guantes dentro, visto desde fuera y desde dentro; el salón abajo, con las parejas girando pequeñas. **`salRetratosSK`:** la pared de retratos (doce muchachas polilla mirando hacia arriba, con fecha), el de Organza y el clavo. **`salMontonSK`:** el montón de abrigos donde cae SKI.

### E15 · `src/24_rendija.js`
- **`renPuertaSK(put_, t, o)`:** la puerta del armario por dentro, para el fondo del salón, cerrada y con la Rendija (`rendijaSK(t)`). **`renCajonesSK`:** la escalera de cajones por la que suben las cinco. **`renBarraSK`:** la barra de perfil (el encuadre de referencia), con los abrigos gigantes colgando por debajo, perchas como columnas, el vacío, el salón muy abajo y la hoja de luz a la derecha. Es donde pasan dos minutos: por lo menos ocho encuadres (general enorme con los dos diminutos, medio, desde abajo contra la luz, desde detrás hacia la Rendija, el borde…). **El plano del capítulo:** los dos girando, pequeños, a contraluz, con el velo abriéndose. **`renTrepaSK`:** SKI trepando por un gabán gigante: manga, cuello, solapa. **`renFueraSK`:** lo que se ve por la Rendija: una habitación inmensa a oscuras y, colgada de un cable, una bombilla (`o.velo`: sin velo, blanco cegador; con velo, ámbar, y se ve el hilo).

### C11 · `src/65_musica.js`
Parte de `../cap10/src/65_musica.js` (máster, limitador, la voz cercana de Grímr, la de SKI con su pelo de eco, el viento que se aparta de las voces). `m11BleepSK` la llama `99_pelicula.js`. `m11TiemposSK()` lee con guarda lo que publiquen las escenas (`perTiemposSK`, `notTiemposSK`, `graTiemposSK`, `valTiemposSK`, `queTiemposSK`, `baiTiemposSK`, `ntbTiemposSK`).
- **El Vals de la Luz**, el tema: melodía de verdad, que se pueda tararear, de cuerda y alas, con aire. En la rejilla de `valsesSK()`. **Cojo** (`SKVLS`: los pisotones lo descolocan; en `perfecto` se endereza; bajo el balcón, lejano y con sordina), **de gala** (`SKRDJ`: orquesta y cremallera; se corta a la mitad en `SKQEM.zi`), **en la barra** (`SKBRR`: ocarina y un grillo; va entrando la cuerda con la vuelta; los ocho últimos compases, enteros; la última nota cae en `ultima`), **lejos** (`SKSPR`). Que no se parezca al vals de la Recolectora. Publica `VALS_LUZ_SK`: vuelve en el capítulo 16.
- **La luz:** un zumbido eléctrico, una nota (`zumbaSK`), y el vals está en su tono. Con el velo, el zumbido se vuelve nota de cristal.
- **El ploc** es un instrumento, a contratiempo (`plocsSK()`). **Cuando deja de sonar, se tiene que notar.** Un silencio que no se señala.
- **Lo que no se dice:** cada vez que alguien miente, una floritura de la orquesta tapa el hueco. En «Se queman» no la hay.
- **Esconderlo:** contrabajo de puntillas y pizzicato, un gag por compás; se corta con cada *ploc*. El *clac* de las perchas, el monóculo en la copa (*clin*), los desmayos (blandos, con tela), la polvera, el estornudo, la cremallera, los pañuelos, el crujido enorme de la puerta, la puerta que se cierra, la cena.
- Los mordiscos de los bocadillos: un ñam muy pequeño. Los nobles acaban la frase con floritura.
- **Tensión y silencio:** antes de «Estarán entretenidas» se va la música un segundo; «Se queman», en seco; en `SKSPR.calla`, solo el vals de abajo; en `SKFIN`, dos tacones (`taconesSK()`).
- El tema de SKI pierde su tercera nota (el 9 y el 10 le quitaron las dos primeras: míralo en el 10 y dilo).
- −14 LUFS ±1 por escena con sonido, pico < 0,85, voz ≥ 9 dB sobre el resto en la mediana y ninguna línea por debajo de 6. Adapta `pruebas/audio.js` y `claves.js` (todavía llevan marcas del 10), en tramos de menos de un minuto.

## Cómo se trabaja en esta máquina
- Hay nueve agentes a la vez con 4 núcleos y 16 GB. **Un navegador cada uno**, `free -m` con más de 3000 disponibles antes de abrirlo, `timeout` en todo, y ciérralo. Para solo tus procesos, por su PID.
- Construye con tu etiqueta (`python3 build.py --tag k18`) y prueba con `SK_TAG=k18`. Guarda tu archivo solo cuando pase `node --check`: los demás construyen con él.
- **Que ninguna orden pase de un minuto o dos:** parte las pruebas en trozos y haz varias capturas por carga de página. Las rejillas de sprites se prueban en node, sin navegador.
- Sin `git`. Sin identificadores de modelos de IA ni datos personales en los archivos.
- **Mira tus hojas** con la herramienta de leer imágenes antes de dar nada por bueno, y corrige: lo que no has visto no está hecho. Una hoja fea se rehace; no se entrega con una disculpa. Mira también a 320 px de ancho.
- Al acabar, borra tus builds con etiqueta y tus capturas sueltas, y deja tu informe (menos de 6 KB) en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap11-<agente>.md`: la API exacta (nombres, firmas, opciones, anclajes en cm, encuadres), coste en ms, qué hojas mirar, qué pides y qué queda flojo. Lo que no hayas comprobado, dilo.

## Segunda tanda: dirección (D30–D36)
Lee, además del contrato: tu tramo de `GUION.md` y de `dialogos.py` (cada marca), los informes `/tmp/claude-0/s/817139543542/scratchpad/informes/cap11-*.md` de lo que uses, y como modelo de escena `../cap10/src/52_candil.js` y `../cap10/src/58_espalda.js`.

**Lo que se entrega:** las `scene…SK(t)` de tu fila; `<prefijo>TiemposSK`, un objeto con los instantes finos que la música necesita (pasos, golpes, telas, gotas), con nombres claros y comentados; `pruebas/<prefijo>.js` y tu hoja de contacto, un cuadro cada segundo o segundo y medio, más las tiras de los momentos clave (6 cuadros en 1 s). Las escenas llenan su tramo exacto y encajan por los dos lados: el último plano y el primero de escenas vecinas no pueden ser el mismo encuadre.

**Cómo se dirige este capítulo**
1. **Cada plano tiene una sola idea** y dura lo que tarda en entenderse. Corte nuevo cada 3–6 s; más largo solo si algo cambia dentro. Los que escuchan actúan.
2. **Ninguna cara de SKI de cerca.** Cuando el guion diga que SKI entiende algo, enseña su postura, lo que mira, a quién tiene enfrente, o el éter.
3. **El público ve lo que los nobles fingen no ver**: la reacción va en cuadro, grande y en el lado hacia el que se está mirando. Compruébalo a 320 px.
4. **SKI es oscuro**: detrás, algo claro. El filo de luz, siempre con `fuera: true`; el tinte sobre SKI, ≤ .15.
5. **La línea de cada uno se dice en plano.** Quien habla se ve, o se ve a quien le afecta. Los bocadillos ocupan la parte de abajo o la de arriba (`POS[who]`): nada importante ahí mientras hay texto.
6. **Los silencios se ruedan.** Donde `dialogos.py` deja aire, pasa algo pequeño y claro.
7. **Los pies pisan el suelo** y no patinan. Bailando, el pie cae en el tiempo. Nadie se teletransporta entre planos: lleva un plano de sitios.
8. **La cámara se mueve por algo.** Con zoom lento, fija el tamaño del sprite por tramos (LECCIONES, «capítulo 9»).
9. **Una sola fuente por luz:** o la pone el objeto, o la pone la escena.
10. **Hornea en `LOAD_SK`** las poses y decorados que vayan a aparecer en un corte. Objetivo: mediana ≤ 25 ms y ningún cuadro por encima de 60 después de cargar.
11. No toques los archivos de otros. Si algo está mal, arréglalo en el tuyo si puedes y pídelo en tu informe.
12. Antes de entregar, mira **tu** hoja entera: ¿se entiende sin leer?, ¿me río donde toca?, ¿qué tres planos son los más flojos? Rehaz esos tres.

## Notas de dirección tras ver las hojas de la primera tanda (mandan sobre lo de arriba)
- **La capucha por detrás, de cerca, no.** El inserto de la espalda de SKI (`uteCapa…`, la palmada y el bocado) enseña una bola negra: es justo lo que el director no quiere. El bocado se cuenta con un encuadre que recorte **solo el borde de la capa** (sin cabeza) o con el muñeco. Lo mismo en cualquier plano de espaldas: la cámara no se acerca a la cabeza.
- **Repetidos: se usa uno.** La gota que vuelve: el inserto de K21 (`uteGotaPintaSK`) para verla de cerca, y la de K18 solo si en el mismo plano se ve a SKI entero. El retrato de Organza: el de la pared de E14 en plano medio y el inserto de K21 para leer el nombre, pero que no se corte de uno a otro (hay otro plano en medio). La bombilla: la de E15 (`renFueraSK`), con su habitación.
- **El salón, con la cámara quieta** en los generales (en marcha, caro). El movimiento lo ponen los personajes.
- **El techo y los desmayos, en plano medio**: en el general no se leen.
- **El velo de K18 va detrás de los dos y delante de la luz.** Decidido: así se queda.
- **El borde de los muñecos, el tamaño:** los nobles tienen el píxel algo más grueso que las damas; en un mismo plano medio, no los pongas pegados a la cámara.
- La Rendija y las velas del salón ya las pinta el decorado: no se repiten en la escena.
- El vals de la barra tarda en hornearse: solo lo hornea quien lo usa, en `LOAD_SK`, y una vez.
