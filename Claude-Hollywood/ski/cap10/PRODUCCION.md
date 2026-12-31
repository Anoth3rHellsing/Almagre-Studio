# Las desventuras de SKI · Capítulo 10 «Hace frío» · contrato de producción

Segundo capítulo de la segunda temporada. Las reglas y la forma de trabajar son las de siempre. **Léete primero**, en este orden:
1. `../cap5/PRODUCCION.md`: solo «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa» y «Cómo está montado» (cambia `cap5` por `cap10`).
2. `GUION.md` de este capítulo, entero: es corto y es la película.
3. `dialogos.py`: los tiempos. **El comentario encima de cada escena explica cada marca: es la lista de lo que pasa.** Si no coincide con el guion, manda `dialogos.py`. `python3 dialogos.py` imprime la línea de tiempo.
4. `src/05_base.js`: `skiEstadoSK`, `lumbreSK`, `colorSK`, `vientoSK`, `faroSK`, `escarchaSK`, `farolSK`, `tinksSK`, `tacsSK`. Todo lo que se mueve con el capítulo sale de ahí.
5. `../../LECCIONES.md`: secciones «capítulos 5–8» y «capítulo 9».
La vara de medir es el capítulo 9 (`../cap9/src/`), que el director dio por perfecto. La condición de carga de este capítulo en los módulos comunes es **`typeof SKLOM !== 'undefined'`**.

## Qué tiene de especial
1. **El chiste del capítulo es que el público ve lo que SKI no ve.** Las morsas mirando arriba, la lumbre que salta cuando habla Grímr, Brusca que lo nota. Esas reacciones ocurren **en cuadro y claras**, sin subrayado ni música que las señale.
2. **La lumbre es la luz y el color.** Noche de ventisca: azul, gris y blanco sucio. Lo único cálido es la lumbre (ámbar 255,176,84) y lo que toca. Radio, fuerza y color del mundo salen de `lumbreSK(t)` y `colorSK(t)` a través de `18_luz.js`. Cuando se enciende el Faro Nuevo, donde pasa el rayo hay color de verdad: rojos, verdes, banderas.
3. **Es de noche y SE VE TODO.** SKI es una figura oscura: detrás de él va siempre algo claro (nieve, hielo, niebla encendida, la llama). La nieve de noche es azul claro, no negra. Un plano que en miniatura de 320 px no se entiende no vale.
4. **El éter helado.** `escarcha` 0…1: bordes blancos, brillo duro, y suena *tink*. Es lo que SKI aprende, así que tiene que verse la diferencia entre blando y duro.
5. **La Señora.** Una montaña de nieve en forma de ola parada, encima del pueblo. Hasta `SKFAR.senora` no se enseña: solo se ve a gente mirando arriba, y algún trozo blanco que podría ser cielo.
6. **Los primeros planos se dibujan aparte**, en su rejilla. Nada de ampliar el sprite.
7. **La mano izquierda** nota el calor del farol (`SKCAN.cambia`), se queda abierta sin él (`SKFAR.abierta`) y toca la nieve (`SKFRI.mete`). Se ve; no se comenta.
8. **Sin gore.** El golpe es una silueta a contraluz y éter que se hiela en placas.
9. Prohibido: escribir el nombre que SKI tenía antes; gastar «Porque alguien tiene que hacerlo» (es del 16); la cara de SKI.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **L1** | `src/18_luz.js` | `luz` | La luz de noche, el color que se va, la ventisca, el rayo del faro |
| 1 | **K14** | `src/10_ski10.js` | `sk10` | Lo nuevo de SKI, Brusca, Pliego y la pelusa |
| 1 | **K15** | `src/12_morsas.js` | `mor` | Doña Amarra, las morsas, Boya y el padre |
| 1 | **K16** | `src/14_vecinos.js` | `vec` | Candil, Borrego y todos los bocadillos nuevos |
| 1 | **K17** | `src/16_utileria10.js` | `utd` | La lumbre y su farol, utilería, papeles e insertos, los frascos que tiritan |
| 1 | **E10** | `src/20_puerto.js` | `pue` | El agujero en la nieve, el muelle, la bahía helada y el rompeolas |
| 1 | **E11** | `src/22_faros.js` | `far` | El Faro Viejo por dentro, la tienda de abrigos y la linterna del Faro Nuevo |
| 1 | **E12** | `src/24_senora.js` | `sen` | La Señora, los tejados, la ladera, el paso con los portones y la avalancha |
| 1 | **C10** | `src/65_musica.js` | `m10` / `son` | La música y el sonido |
| 2 | **D24** | `src/50_tres.js` | `tre` | `sceneTresSK`, `sceneMuelleSK` |
| 2 | **D25** | `src/52_candil.js` | `can` | `sceneCandilSK`, `sceneHieloSK` |
| 2 | **D26** | `src/54_abrigo.js` | `abr` | `sceneAbrigoSK`, `sceneTejadosSK` |
| 2 | **D27** | `src/56_faro.js` | `fnu` | `sceneFaroSK`, `sceneTrineoSK` |
| 2 | **D28** | `src/58_espalda.js` | `esp` | `sceneEspaldaSK`, `sceneDeshieloSK` |
| 2 | **D29** | `src/60_frio.js` | `fri` | `sceneComoSK`, `sceneFinSK` |

Cada uno toca solo su archivo y su prueba en `pruebas/`. `dialogos.py`, `05_base.js`, `45_intro.js`, `99_pelicula.js` y `build.py` son del montaje: lo que necesites cambiar, pídelo en tu informe. Sufijo `SK` y tu prefijo en todo; grep antes de declarar un nombre (también en `../cap9/src/10_ski9.js`, que se presta entero; el resto del capítulo 9 **no** se carga: si quieres algo suyo, cópialo con tu prefijo).

**Unidades (cm del motor).** SKI, lo de siempre. Morsa estibadora 200 de alto y 140 de ancho; doña Amarra 235; Boya 85; el padre 210; Candil 75; Borrego 120. Farol 40 de alto, con asa. Chimenea que asoma de la nieve, 55; tejado visible, 70. Portones del paso: dos hojas de 300 × 420, hueco de 600 entre dos postes de casco de barco; con los portones cerrados, SKI se pone en el centro y los brazos van a dos argollas a 95 cm a cada lado. Espejo de la tienda, 190 × 80. Lente del Faro Nuevo, 260 de alto. Los barcos de la bahía, de 25 a 60 m.

**La planta del puerto** (para que todo cuadre entre decorados; +x a la derecha mirando desde el muelle al mar): el Faro Viejo a la izquierda, en la punta del rompeolas; el muelle; la bahía helada enfrente con los barcos; a la derecha, el pueblo enterrado bajo la Señora, y encima de una roca, al otro lado del paso, el Faro Nuevo. El barco del palo torcido está al fondo, en el centro.

## Qué hace falta

### L1 · `src/18_luz.js` (lo usan todos: guarda pronto una primera versión que funcione, y avisa en tu informe del API)
Es la pieza que traemos de Almagre 2D: **un mapa pequeño (1/4) que multiplica el cuadro entero**, con manchas de luz donde hay focos (mira `plugins/almagre-2d/skills/almagre-2d/assets/plantilla/motor/2d/30_render.js`, hacia la línea 121).
- `luzEmpiezaSK(t)` y `luzCierraSK(t)`: ya los llama `99_pelicula.js` alrededor de cada escena, antes de los bocadillos. Sin focos ni ambiente puesto, `luzCierraSK` no hace nada (la cabecera, el túnel).
- `luzNocheSK({ amb: [r,g,b], k })`: el ambiente de la escena (azul de noche; que se vea). `luzFocoSK(x, y, z, radioCm, { col, k, aspecto })`: un foco en el mundo, proyectado con la cámara; `luzFocoPantSK(px, py, r, …)`. `luzLumbreSK(x, y, z, t, o)`: el foco de la lumbre, ya con `lumbreSK(t)`, su parpadeo y su color.
- **El color que se va:** con `colorSK(t)` bajo, el cuadro pierde saturación **fuera del radio de la lumbre** (una pasada, barata: mapa pequeño con `globalCompositeOperation = 'saturation'` o lo que mida mejor; nunca `ctx.filter`).
- **El rayo del faro:** `luzRayoSK(put_, t, desde, hacia, o)`: haz volumétrico en la nieve que cae, y la mancha que deja (`luzHazManchaSK`), con el ángulo de `faroSK(t)`.
- **La ventisca:** `luzVentiscaSK(put_, t, { k, dir, cerca })`: capas de nieve con `vientoSK(t)` y rachas, copos cálidos cerca de la lumbre, nieve a ras de suelo. Parte de `nieveSK` (`../src/20_decorados.js`). Cuando `vientoSK` es 0, los copos caen despacio, rectos (el chiste de `SKNVE.para`).
- **Personajes:** `luzActorSK(x, z, t)` → las opciones de luz (`dl` o las que use `skiSK`; míralo) para que a SKI y a los demás les dé la lumbre por su lado.
- Coste total ≤ 8 ms por cuadro sin GPU. Hoja `pruebas/out/hoja_luz.png`: la misma escena de prueba con la lumbre a 0, .1, .3, .6 y 1, y con el rayo.

### K14 · `src/10_ski10.js`
`ski10SK`, `brusca10SK`, `pliego10SK` envuelven a `ski9SK`, `brusca9SK` y `pliego9SK` (`../cap9/src/10_ski9.js`: así se añaden animaciones; léelo).
- **La espalda** (`espalda`, `espaldaU`) ya está en el mapa del éter de `../src/ski.js`. Comprueba que se lee en 3/4, de lado y, sobre todo, **de espaldas**, con la capa rota por detrás desde `SKLOM.crac` (`capaRota`).
- **La escarcha** (`escarcha` 0…1): solo sobre el ÉTER. Motas blancas en los bordes, brillo de cristal; a 1, placas facetadas. Barata (en octavos, como viene de `skiEstadoSK`).
- **El farol en la mano:** `farol: 'D' | 'I'` usa el brazo que toca en todas las animaciones de andar, parado y hablar; `R.farol` = dónde va colgado (lo dibuja K17: `utdFarolSK`).
- **SKI:** `caeFila` y `plofCara` (existen), `agujero` (solo una mano que asoma, luego la otra; trepa fuera), `sacude` (nieve), `quieto10` (se queda a medio sacudir), `bizquea` (mira la máscara que lleva puesta, hablándole), `cuchichea` (a Pliego), `firma10` (la mano que tarda en cerrarse), `miraMano10`, `sacudeMano`, `agachaLumbre` (le habla a la lumbre), `chamusca` (susto; humo en la capucha), `coge10` / `cambiaMano` (y se queda quieto), `andaFarol` (3/4, lado y espaldas: andar contra el viento, inclinado, con la capa volando), `ofendido10` (andar muy digno, barbilla alta, sin hablar), `aprieta` (hombros que suben: se está aguantando), `bronca` (gesticula con todo menos con el farol), `clinc` (el carámbano en el hombro: ni se mueve), `nudillos`, `arrimaHombro`, `interroga` (sentado delante del espejo, codos en las rodillas; `interrogaCerca`, inclinado hacia el cristal; `golpeMesa` y `cogeVuelo`), `abrigoPuesto` (con el abrigo sujeto por delante: SKI blanco del cuello a los pies), `sientaChimenea`, `levantaOjos`, `sinAire` (doblado, manos en las rodillas), `vuelca` (la brasa en la lente), `calienta` (mano izquierda sobre el rescoldo), `sarcasmo10` (de espaldas a la ventana, hablando solo), `seVuelve`, `piensa10` (nudillos en la mano), `daFarol` (se agacha y lo da), `manoAbierta`, `trineo` (sentado encima de Pliego; `trineoNieve`: echándose nieve en brazo, pierna y pie), `contraPuerta` (de espaldas al portón, empujando con los pies), **`tranca`** (brazos en cruz de poste a poste, piernas clavadas: la pose del capítulo; `trancaGolpe` con `u`, `trancaCrac`, `trancaAguanta`, `trancaResbala`), `tabla` (tieso, brazos en cruz, llevado en horizontal y apoyado en la pared; con el arenque), `gotea`, `sentadoRompeolas`, `metemano` (la izquierda en la nieve), `tirita` (exagerado), `castanetea` (`o.golpe` 0…1: la máscara y la capucha se mueven), `rie10`, `dormidoRompeolas`.
- **La silueta del golpe** la monta D28 con el inserto de K17; dale `trancaSiluetaSK` (los contornos).
- **Brusca:** `comeBufanda`, `notaLumbre` (mira el farol, mira la máscara, mastica más despacio), `contraViento`, `trineo10`, `apartaSe`. **Pliego:** `lenguaTiesa` (con escarcha; habla mal), `trineo` (con cara de ofendido, chispas de nieve), `niegaTapa`, `mira10` (de SKI a la tapa y vuelta). **La pelusa** crece: `bolaSK` de 15 a 100 cm rodando, y vuelve con gorrito.
- Hojas `hoja_ski10.png`, `hoja_escarcha.png`, `hoja_reparto10.png`.

### K15 · `src/12_morsas.js`
Al nivel de los topillos (`../cap9/src/12_topillos.js`: léelo, es el modelo de API, multitud y primeros planos).
- **Morsas estibadoras:** cuatro cuerpos por semilla, impermeable (amarillo mostaza, verde petróleo, rojo ladrillo, azul), gorra, gancho, bigote con carámbanos, colmillos distintos. `anda` (pesado, balanceándose), `fardo` (al hombro), `saluda` (toca la gorra), `asiente`, **`arriba`** (levanta la cabeza a la vez, se quita la gorra, mira al suelo: es EL gag del muelle, tiene que ser perfecto a la vez), `silba`, `clava` (tablones), `empuja` (de frente y de espaldas contra la puerta), `agacha`, `espalda` (de espaldas contra el portón, hombro con hombro, resbalando), `charla` (respirando fuerte, con vaho), `llevaTabla` (entre cuatro). Todas echan vaho. Multitud barata con sprites horneados: `morGenteSK(put_, t, lista)`.
- **Doña Amarra:** un colmillo, gorra de capataz, manos enormes. Mandona y con mala conciencia. `baja`, `habla`, `aleta` (le tapa la boca a Boya), `cortina`, `empuja`, `mira`, `gorra` (se la quita y se la guarda), `espalda`, `asiente` (despacio).
- **Boya:** que la quieran en dos segundos. Gorro de lana que le tapa los ojos y se sube con la aleta, guantes atados con un cordón. `salta`, `habla`, `tapada`, `claraboya`, `seTapa` (el gorro hasta abajo), `muda` (boca abierta mirando la luz, la única vez que no habla), `coge` (el farol, con las dos aletas), `hablaLumbre` (sin parar, moviendo los brazos), `mano` (de la mano del padre). **Su silueta diminuta en la linterna**, moviendo los brazos (`morBoyaLejosSK`).
- **El padre:** grande, helado, con un farolillo.
- **Primeros planos en rejilla propia:** cinco morsas mirando arriba a la vez; Amarra tapando a Boya (solo se ven los ojos); Boya con la luz del faro en los ojos; Amarra quitándose la gorra (`SKLOM.gorra`: el plano que tiene que emocionar); tres morsas de espaldas contra la puerta diciendo que hace frío.
- `ELENCO.amarra`, `morsa`, `morsa2`, `boya` con su voz (los ánimos están en `05_base.js`).
- Hojas `hoja_morsas.png`, `hoja_morsas_pp.png`.

### K16 · `src/14_vecinos.js`
- **Candil:** frailecillo viejo, pico de colores ya desteñido, bata de farero, aceitera, ojeras. **Se queda dormido de pie a mitad de sílaba** (`duerme` con `u`; los párpados caen, la cabeza baja, un globito en el pico) y despierta justo donde lo dejó (`despierta`). `habla`, `ensena`, `ronca`, `empujaDormido` (de espaldas contra el portón, dormido), `silla`.
- **Borrego:** carnero esquilado, rosa, con los cuernos y un mechón en la coleta; tiembla siempre (función de `t`, en el dibujo). `recibe`, `triste` (mira los abrigos), `mira` (de SKI a Pliego), `asoma` (por detrás del espejo), `ofrece` (el abrigo por delante de SKI), `corre` (con el abrigo en alto), `empuja`, `espalda` (sin abrigo). Un abrigo colgado lleva una etiqueta: «100 % yo».
- **Primeros planos:** Candil durmiéndose; Borrego con los ojos húmedos.
- **Bocadillos** (en `BOCADILLOS` y `BOCADILLO_NOMBRES`, sin tocar el motor; mira cómo lo hizo `../cap9/src/16_utileria9.js`): `amarra`, `morsa` y `morsa2` (lona con ojales y cabo; nombres «DOÑA AMARRA», «MORSA», «OTRA MORSA»), `boya` (salvavidas de papel), `candil` (cristal de farol con hollín), `borrego` (etiqueta cosida con lana). **El de SKI** con la gota violeta del capítulo 9 (cópialo de allí) desde el principio. **El de Grímr**: el de piedra de siempre, con escarcha en el borde; en `SKFRI.frio6` y después, las runas del color de la lumbre.
- Hojas `hoja_vecinos.png`, `hoja_bocadillos10.png` (todas las líneas largas, ninguna se sale).

### K17 · `src/16_utileria10.js`
- **La lumbre** (`utdLumbreSK(put_, t, x, y, z, o)`): el otro personaje. Una brasa viva, sin cara, pero con carácter: se nota si está aburrida (se encoge, humea), curiosa (se estira hacia quien habla: `o.hacia`), encantada (baila). Tamaño por `lumbreSK(t)`; el saltito por `lumbreGolpeSK(t)`. Llama en píxeles, con chispas. **Guárdala pronto.**
- **El farol** (`utdFarolSK`): cristal con hollín, asa, hielo que se derrite; colgado de la mano, en una silla, en el suelo, cayendo. Y el pie de la lumbre del Faro Viejo y la chispa en la lente.
- **Insertos en rejilla propia:** la mano derecha negra sobre la pluma (*tink*); **la mano izquierda que coge el farol y se queda** (la luz le pasa entre los dedos); la lumbre a punto de apagarse y el salto (`SKFAR.salto`); el carámbano que se rompe en el hombro; nudillos; SKI delante del espejo, visto en el espejo (la máscara, el farol de lado, como en una película de detectives) y **el mismo con el abrigo puesto**; la mano izquierda abierta sin el farol; **el abanico de éter que se hiela en placas** (`utdAbanicoSK`: silueta a contraluz, de `SKLOM.crac` a `SKLOM.ojos`; es EL plano del capítulo); la mano izquierda en la nieve; la derecha, negra, con nieve encima; la máscara con las runas encendiéndose en ámbar (`SKFRI.runas`) y la que castañetea (`tacsSK()`).
- **Papeles:** el contrato en la lengua, el sello CUMPLIDO, la página **Espalda · Motivo: por un pueblo que no le avisó.**
- **Utilería:** carámbanos, fardos, cajas, ganchos, abrigos colgados (cientos, baratos), el cartel ABRIGOS, tablones, bufandas mordidas, **el arenque** (tan grande como SKI, muy serio), farolillos.
- **El almacén** (`SKFIN`): el espejo y los frascos existen (`../src/32_ventanilla.js`, `../src/26_almacen.js`, `../cap8/src/59_sitio.js`, `60_salto.js`: mira cómo acaba el capítulo 8 y hazlo igual). `utdEspejoFrascosSK(t)`: los trece frascos en su sitio (con la garganta del 9), el frasco ancho que se llena, la etiqueta **Espalda** que se escribe sola, la sombra un poco más derecha, **los frascos tiritando** con `tacsSK()` y el vaho a la altura de una boca. Si algo de `../src/` está condicionado a otro capítulo, píntalo al primer uso; no cambies esos archivos.
- **La losa final** la dibuja D29 con lo de los capítulos anteriores; dale la escarcha.
- Hojas `hoja_utileria10.png`, `hoja_insertos10.png`.

### E10 · `src/20_puerto.js`
Mundos 2.5D del motor al nivel de `../src/24_bajamar.js` y `../cap9/src/20_sordina.js`, con coordenadas, sitios, encuadres (`PUE_ENC_SK`) y coste documentados. Todos con noche, `faroSK(t)` cuando está encendido (el color vuelve a lo que toca) y sitio para la ventisca de L1.
- **`pueAgujerosSK`:** la llanura de nieve desde arriba, con los cuatro agujeros en fila con forma de SKI, cabra, cofre y pelusa (tienen que reconocerse al instante), y a ras de suelo con el borde del agujero por el que trepa. Muy lejos, la luz del Faro Viejo.
- **`pueMuelleSK`:** tablones con hielo, faroles, grúas con carámbanos, cajas, un barco enorme atracado que no se mueve; sitio para doce morsas y un plano frontal limpio para el gag de mirar arriba.
- **`pueBahiaSK`:** la bahía helada: barcos tumbados y encajados en el hielo, velas tiesas, quillas, cuerdas con carámbanos. General enorme con SKI diminuto; recorrido de 40 m para la travesía; la vela que se parte (`o.vela` 0…1) y suelta el carámbano. **Y la misma bahía vista desde lo alto del Faro Nuevo**, con el rayo que la barre: gris y, donde toca, roja, verde y dorada, con las lucecitas que contestan (`pueBarreSK`). Es uno de los tres planos del capítulo.
- **`pueRompeolasSK`:** el final: la punta del rompeolas, el mar helado, cielo despejado con estrellas y una aurora floja, los barcos con luces, gente lejos. Sereno. Encuadres para dos horas de charla en 110 s: por lo menos seis distintos.
- Hoja `hoja_puerto.png`.

### E11 · `src/22_faros.js`
Interiores con luz horneada por capas (lección «La luz horneada» de LECCIONES.md): la lumbre como capa con peso `lumbreSK(t)`.
- **`farViejoSK`:** redondo, pequeño, caliente: estufa, camastro sin deshacer desde hace 19 años, aceiteras, ventanas con hielo por las que se ve la ventisca, el pie de la lumbre en el centro, la escalera de caracol y la puerta (en `SKDSH` SKI no pasa por ella con los brazos en cruz). Sirve para `SKCAN` y para `SKDSH`.
- **`farTiendaSK`:** dentro de un barco volcado: las cuadernas son las vigas; filas y filas de abrigos blancos colgados; el espejo de pie, la mesita, dos sillas, la ventanilla redonda por la que pasan las morsas con tablones. Con luz de interrogatorio (el farol, bajo, de lado, sombras largas). Por fuera, el casco con la puerta y el cartel.
- **`farLinternaSK`:** lo alto del Faro Nuevo: la lente enorme con telarañas de hielo, cristaleras alrededor. Apagada y encendida (`faroSK`). Por las ventanas se ven la bahía y, al otro lado, la Señora (fondos de E10 y E12, con guarda).
- Hoja `hoja_faros.png`.

### E12 · `src/24_senora.js`
- **`senSenoraSK`:** la montaña: una ola de nieve parada, con cornisa, blanca, preciosa y terrible. Aparece por primera vez al darle el rayo (`SKFAR.senora`): a negro y, de golpe, entera. La gota (`gota`, `gota2`), la grieta, la cornisa que se parte (`SKTIN.despierta`).
- **`senTejadosSK`:** el pueblo enterrado: tejados de 70 cm, chimeneas humeando a la altura de la rodilla, claraboyas con luz ámbar, veletas, contraventanas que se cierran una a una (`o.cierra`), la ventana de Amarra con su cortina; la bahía al fondo con el barco del palo torcido y su lucecita.
- **`senLaderaSK`:** la bajada en trineo: 25 s a toda velocidad, con rampas, tejados y chimeneas, de lado, de frente (con la avalancha detrás) y por detrás. `senTrineoSK(t)` → dónde van.
- **`senPasoSK`:** el paso: dos portones de barco entre dos cascos, abiertos un palmo (`o.abre`), las argollas, los postes; delante, el pueblo y el Faro Nuevo que gira arriba con la silueta de Boya. Con SKI de cara a cámara y **nieve clara detrás de él por la rendija**. El golpe: los portones se comban (`o.golpe` 0…1), la nieve entra por las juntas, y luego baja (`SKLOM.baja`), la última piedra (`toc`), y la calma. La nieve amontonada al otro lado.
- **La avalancha** (`senAvalanchaSK`): la nube, los bloques, el frente que come tejados viejos. Grande y barata: capas horneadas que se mueven.
- **Los farolillos** que vienen por la bahía (`SKLOM.farolillos`).
- Hoja `hoja_senora.png`.

### C10 · `src/65_musica.js`
Parte de `../cap9/src/65_musica.js` (máster, limitador, la voz cercana de Grímr, la de SKI con su pelo de eco: aquí **desde el principio**). `m10BleepSK` la llama `99_pelicula.js`. `m10TiemposSK()` lee con guarda lo que publiquen las escenas (`treTiemposSK`, `canTiemposSK`, `abrTiemposSK`, `fnuTiemposSK`, `espTiemposSK`, `friTiemposSK`).
- **El tema, «Frío hace»:** canción de trabajo de estibadores. Coro grave sintetizado, **llamada (dos notas que preguntan) y respuesta (dos que contestan)**, con golpes de gancho y de bota. Lejano y sin alma en el muelle; roto en el golpe; **vuelve entero, voz a voz, cuando el pueblo empuja (`SKLOM.h1` → `todos`): tiene que emocionar**; y en `SKFRI`, desnudo: Grímr pone la llamada (`frio6`) y SKI la respuesta (`friohace`). Publica `FRIO_SK` (notas y tiempos): vuelve en el capítulo 16.
- **La lumbre:** ocarina pequeña que juega según `lumbreSK(t)`; con la lumbre baja, la mezcla pierde graves y calor.
- **La paranoia:** contrabajo y escobillas de película de detectives (`SKMUL.metidos`, `SKHIE`, `SKAGB`); se corta en seco cada vez que contesta Grímr.
- **El viento** (`vientoSK`, `rachaSK`): vivo, nunca un ruido blanco plano. Se para en seco en `SKNVE.para`. **Baja solo bajo cada voz** (lección del 9).
- **El trineo:** el tema de SKI desbocado, con cascabeles; acaba en el golpe.
- **`SKLOM.nada` → `crac`:** se va el sonido: solo un latido y la voz de Boya, lejísimos, ininteligible. Golpe, *crac*, y las placas de hielo como copas.
- **La luz** (`SKFAR.luz`): el acorde grande del capítulo; cada barco que contesta, una campana.
- **`SKFRI`:** casi nada. Que se oiga el sitio. Los *tac* (`tacsSK()`), y en `SKFIN.tiritan`, los mismos en cristal.
- El tema de SKI pierde su segunda nota (el 9 le quitó la primera: míralo allí y dilo).
- *Tink* (`tinksSK()`), el carámbano, la gota (dos: cada una más grande), la cornisa, los martillazos, el ronquido de Candil, el sello.
- −14 LUFS ±1 por escena con sonido, pico < 0,85, voz ≥ 9 dB sobre el resto en la mediana y ninguna línea por debajo de 6. Adapta `pruebas/audio.js` y `claves.js` (partidos en tramos de menos de un minuto).

## Cómo se trabaja en esta máquina
- Hay nueve agentes a la vez con 4 núcleos y 16 GB. **Un navegador cada uno**, `free -m` con más de 3000 disponibles antes de abrirlo, `timeout` en todo, y ciérralo. Para solo tus procesos, por su PID.
- Construye con tu etiqueta (`python3 build.py --tag k14`) y prueba con `SK_TAG=k14`. La página vacía carga en unos 16 s con la máquina libre. Guarda tu archivo solo cuando pase `node --check`: los demás construyen con él.
- **Que ninguna orden pase de un minuto o dos:** parte las pruebas en trozos y haz varias capturas por carga de página. Las rejillas de sprites se prueban en node, sin navegador.
- Sin `git`. Sin identificadores de modelos de IA ni datos personales en los archivos.
- **Mira tus hojas** con la herramienta de leer imágenes antes de dar nada por bueno, y corrige: lo que no has visto no está hecho. Una hoja fea se rehace; no se entrega con una disculpa. Mira también a 320 px de ancho: ¿se entiende?
- Al acabar, borra tus builds con etiqueta y tus capturas sueltas, y deja tu informe (menos de 6 KB) en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap10-<agente>.md`: la API exacta (nombres, firmas, opciones, anclajes en cm, encuadres), coste en ms, qué hojas mirar, qué pides y qué queda flojo. Lo que no hayas comprobado, dilo.

## Segunda tanda: dirección (D24–D29)
Cada uno rueda dos escenas seguidas en su archivo. Lee, además del contrato: tu tramo de `GUION.md` y de `dialogos.py` (cada marca), los informes `/tmp/claude-0/s/817139543542/scratchpad/informes/cap10-*.md` de lo que uses (si uno aún no está, lee la cabecera de su archivo en `src/`), y como modelo de escena `../cap9/src/54_piedras.js` y `../cap9/src/58_garganta.js`.

**Lo que se entrega**
- Las dos `scene…SK(t)` y `treTiemposSK` / `canTiemposSK` / `abrTiemposSK` / `fnuTiemposSK` / `espTiemposSK` / `friTiemposSK` (la que te toque): un objeto con los instantes finos que la música y el sonido necesitan (pasos, golpes, puertas, gotas), con nombres claros y comentados. C10 los leerá.
- Las escenas llenan su tramo exacto y encajan por los dos lados: mira en `dialogos.py` qué hay antes y después. El último plano y el primero de escenas vecinas no pueden ser el mismo encuadre.
- `pruebas/<prefijo>.js` y tu hoja de contacto, un cuadro cada segundo o segundo y medio, más las tiras de los momentos clave (6 cuadros en 1 s).

**Cómo se dirige este capítulo**
1. **Cada plano tiene una sola idea** y dura lo que tarda en entenderse. Corte nuevo cada 3–6 s; más largo solo si algo cambia dentro. Nada de medio minuto de dos figuras quietas hablando: los que escuchan actúan (mastican, miran, tiemblan, se duermen).
2. **El público ve lo que SKI no ve**: la reacción que importa va en cuadro, grande y en el lado hacia el que se está mirando. Compruébalo a 320 px.
3. **SKI es oscuro**: detrás, algo claro. La máscara siempre se lee (`luzCaraSK` por fuera).
4. **La línea de cada uno se dice en plano.** Quien habla se ve, o se ve a quien le afecta. Los bocadillos ocupan la parte de abajo: nada importante ahí mientras hay texto.
5. **Los silencios se ruedan.** Donde `dialogos.py` deja aire, pasa algo pequeño y claro.
6. **Los pies pisan el suelo** y no patinan: la velocidad del paso cuadra con la de avance. Nadie se teletransporta entre planos: lleva un plano de sitios.
7. **La cámara se mueve por algo.** Con zoom lento, usa el arreglo de `pxCell` del capítulo 9 (LECCIONES, «capítulo 9») o fija el tamaño por tramos: el sprite no puede dar saltos de tamaño.
8. **La lumbre:** una sola fuente de luz. Con `foco: true` en el farol de K17, no llames además a `luzLumbreSK`. En los interiores de E11, `D.opcSK(x, z)` ya trae la luz y no se repite `luzNocheSK`.
9. **El filo de luz de los personajes, siempre con `fuera: true`** (si no, SKI sale en pijama de rayas). El tinte sobre SKI, ≤ .15.
10. **Hornea en `LOAD_SK`** las poses y decorados que vayan a aparecer en un corte (`sk10HornoSK`…). Objetivo: mediana ≤ 25 ms y ningún cuadro por encima de 60 después de cargar.
11. No toques los archivos de otros. Si algo de otro está mal, arréglalo en tu archivo si puedes y pídelo en tu informe.
12. Antes de entregar, mira **tu** hoja entera y hazte estas preguntas: ¿se entiende sin leer?, ¿me río donde toca?, ¿qué tres planos son los más flojos? Rehaz esos tres.
