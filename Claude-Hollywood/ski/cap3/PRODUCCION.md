# Las desventuras de SKI · Capítulo 3 «La espada barata» · contrato de producción

Las mismas reglas y la misma forma de trabajar que en los capítulos 1 y 2 (`../cap1/PRODUCCION.md` y `../cap2/PRODUCCION.md`). Antes de escribir una línea, léete:
- `GUION.md`, el guion aprobado por el director;
- `dialogos.py` → `src/07_dialogos.js`, los tiempos y las marcas. Dura **9:06** (ver la tabla al final);
- `../BIBLIA.md`, la biblia de la serie (el éter, Grímr, el tono);
- el código del capítulo 2 que se parezca a lo tuyo: es el nivel mínimo.

El director vio los capítulos 1 y 2 y los aprobó. Este tiene que estar a la misma altura y ser **más rico**:
- **Un mundo nuevo, caliente y abierto:** el Mar de Dunas, naranja y blanco de calor, donde la arena se mueve como el agua. Contrasta con el frío de Hvítmark y el bosque cerrado de las setas. Luz dura de mediodía, el oro del atardecer, el azul de la noche con un cielo enorme de estrellas y el rosa del amanecer.
- **Escala:** la Vieja es enorme. Casi nunca cabe en el plano. Cuando salta, tapa el sol.
- **Comedia de mercadillo** (Tenazas), comedia seca (la Patrona, Aguijón) y un montaje de entrenamiento que va de ridículo a épico.
- **SKI lleva la máscara**, con los parches de éter del pecho, el antebrazo y el hombro izquierdo. En la barriga de la ballena se le añade la **mano derecha** (y el índice derecho, que la mano tapa).
- **Ganga** sustituye a su espada desde la escena 4: oxidada, torcida, con una mella y un lazo rosa. Se dobla sola (un poco) en los momentos marcados. SKI la endereza.

## Las reglas de la casa (no cambian)
- **Sufijo `SK`** y el prefijo de tu módulo. Busca con grep antes de declarar un nombre (`build.py` falla si se repite).
- **Sin `ctx.filter` en cada cuadro.** Desenfoca una vez en la carga. Todo es función de `t`.
- `dialogos.py` es mío: pide en tu informe las marcas o los segundos que necesites.
- Solo tocas tus archivos. Si necesitas algo de otro módulo, lo pides en tu informe y mientras tanto pones una guarda y un respaldo sencillo (`typeof fn === 'function'`).
- **Guarda tu archivo solo cuando pase `node --check`**, porque los demás construyen con él a la vez que tú. Si vas a hacer un cambio grande, prepáralo aparte y cópialo de una vez.
- Construye con tu etiqueta: `python build.py --tag k1` (o la tuya) y prueba con `SK_TAG=k1 node pruebas/fotos.js …`.
- **Un navegador a la vez**, y antes de abrirlo, `free -m`: más de 3000 libres. Ciérralo siempre (también si falla).
- **Disco justo:** borra tus `dist/ski-cap3-<tag>*.html` y tus capturas de prueba al terminar. Deja solo las hojas que cites en tu informe.
- Nada de commits ni de `git`.
- Sin gore. Lo que se traga la ballena sale entero (o en trozos de cerámica).

## Cómo está montado
- `build.py`: el motor, lo común de la serie (`../src/`: `ski.js` y los módulos numerados) y `src/`. Los módulos propios de los capítulos 1 y 2 **no** se cargan aquí. Si te hace falta algo de ellos, está en la serie o hay que llevarlo a la serie.
- `src/99_pelicula.js` (`ESCENAS_SK`): las funciones de cada escena. Mientras una no existe, sale una tarjeta negra con su nombre.
- `src/45_intro.js`: la cabecera (ya está). Su iris se abre sobre `sceneDunasSK` antes de `SKDUN.tunel`.
- Pruebas en `pruebas/`: `fotos.js` (fotos y `BARRIDO=0.5`), `hojas.js` (hojas de contacto) y `audio.js` (LUFS, pico y voz).
- Las voces nuevas ya están en `../src/05_voces.js`: `feriante` (Tenazas), `seco` (la Patrona) y `aguijon` (Aguijón).

## Reparto
| Agente | Archivo | Prefijo | Qué |
|---|---|---|---|
| **K1** | `../src/12_reparto3.js` | `rep3` | Tenazas, la Patrona, los escarabajos, Aguijón, los extras del mercado, sus bocadillos y su utilería |
| **K2** | `../src/ski.js` y `../src/13_vieja.js` | `vie` | Lo nuevo de SKI (Ganga, animaciones, la mano derecha) y la Vieja |
| **E1** | `../src/22_dunas.js` | `dun` | El Mar de Dunas (día, amanecer, atardecer, noche), el campamento, el oasis, el almacén y la ciudad hundida |
| **E2** | `../src/23_varadero.js` | `var` | Varadero (el pueblo en el esqueleto), el mercado, la calavera y la barriga de la Vieja |
| **C** | `src/65_musica.js` y `../src/30_musica.js` | `son` / `m3` | La música y el sonido |
| **D1** | `src/50_mercado.js` | `mer` | Escenas 1–5: `sceneDunasSK`, `sceneVaraderoSK`, `scenePatronaSK`, `sceneGangaSK`, `sceneEntrenaSK` |
| **D2** | `src/60_ballena.js` | `bal` | Escenas 6–11: `sceneViejaSK`, `sceneDentroSK`, `sceneMediasSK`, `sceneQuedaSK`, `sceneSaltoSK`, `sceneFinSK` |

## Qué hace falta

### K1 · `../src/12_reparto3.js`
Al nivel del reparto de los capítulos 1 y 2 (`10_reparto.js`, `11_reparto2.js`): en pixel de rejilla, en 3/4, en el mundo 2.5D, con `monstruoSK` o con su propia función, y con `POS[who]` para los bocadillos.
- **Tenazas:** cangrejo ermitaño. Su concha es una **olla abollada** llena de espadas clavadas como un acerico. Ojos en pedúnculo, pinzas grandes y patitas. Charlatán.
  - Animaciones: reposo, hablar (las pinzas gesticulan como en una feria), `saca` (sacar una espada de la concha y enseñarla con ceremonia), `rebusca` (meterse medio cuerpo en la olla), `da` (dar algo: la espada, el papelito), `cobra` (coger las gotas).
  - Utilería suya: **Partecielos** (enorme, dorada, con gemas), el **Lamento de las Viudas** (negra y curva), **la sin nombre** (sencilla y seria), el **papelito** de garantía y las **gotas** (frascos pequeños de agua azul).
- **La Patrona:** escarabaja pelotera, gafas de arena, pañuelo, cinturón con frascos. Práctica y seca.
  - Animaciones: reposo, hablar, `abaco` (contar con el ábaco), `sella` (sellar el albarán), `da` (adelantar gotas, una a una), `empuja` (empujar su bola).
- **Los escarabajos de la caravana:** pequeños, de colores de metal (cobre, verdín, azul acero, oro viejo). Empujan **bolas enormes** de carga (cántaros envueltos en barro), en fila. Animaciones: `rueda`, `desbandada` (huir rodando cada uno por su lado), reposo. Y la **bola rota** (cáscara de barro abierta y cántaros rotos).
- **Aguijón:** escorpión viejo, con el aguijón **vendado**, cicatrices y una pinza mellada. Habla poquísimo.
  - Animaciones: reposo, andar, hablar (apenas mueve la boca), `asiente` (una vez, seco), `toque` (un toque de pinza que quita la espada), `cuenta` (levanta una pinza: `o.n` = 1 o 2) y `grita` (para «¡NO LA SUELTES!»).
- **Los extras del mercado:** lagartos con turbante, escarabajos con la compra, un **camaleón** que cambia de color al regatear (`o.color` en función de t) y algún monstruo del desierto más para llenar los puestos. Variantes con semilla, como los aldeanos del capítulo 2.
- **Bocadillos** (familias nuevas de `17_bocadillos.js`, como en `11_reparto2.js`): `tenazas` (etiqueta de precio de cartón atada con cordel), `patrona` (albarán con sello de caravana) y `aguijon` (piel curtida y cosida). Con sus nombres en `BOCADILLO_NOMBRES` y su timbre.
- **Hoja de reparto:** una prueba como `../cap2/pruebas/reparto2.js` (cópiala a `pruebas/reparto3.js`) con todos y sus animaciones, en `pruebas/out/hoja_reparto3.png`.

### K2 · `../src/ski.js` + `../src/13_vieja.js`
**`ski.js` es el corazón de la serie.** Los capítulos 1 y 2 tienen que seguir viéndose igual: construye `../cap2` con `--tag k2` y compara cuadros antes y después de cada cambio.
- **Las espadas** (opción nueva de `skiSK`, `o.espada`):
  - `'normal'`: la de siempre (por defecto);
  - `'ganga'`: oxidada, torcida, con una mella en el filo y un lazo rosa en la empuñadura que ondea con el viento. `o.doblez` (0…1) la dobla más;
  - `'ninguna'`: la vaina vacía (escena 1).
  - En todas las animaciones y vistas que tengan espada, también en las de combate.
- **Los parches nuevos:** `manoD` (la mano derecha entera, negra y fría, con el brillo del éter) e `indiceD` (que la mano tapa). Igual que los de pecho, antebrazo y hombro.
- **Animaciones nuevas** (en 3/4 y, si hace falta, de lado):
  - `rodarDuna`: rodar ladera abajo como una croqueta, tumbado;
  - `enderezar`: enderezar la espada contra la rodilla;
  - `colgar`: colgado con las dos manos de la espada clavada arriba, pataleando;
  - `arrastrado`: arrastrado por el suelo boca abajo, con el brazo estirado y la espada en la mano;
  - `alzar`: levantar la espada al sol, solemne;
  - `alHombro`: andar con la espada al hombro.
- **Utilería de SKI:** `espadaViejaSK` (su espada de siempre, girando en el aire, para la escena 1) y `empunaduraSK` (la empuñadura sin hoja, clavada en la arena como una cruz pequeña).
- **La Vieja** (`13_vieja.js`): una ballena de arena, vieja, enorme, con callos, percebes de piedra, cicatrices de arpón y un ojo de abuela enfadada. No es mala: tiene hambre y mal carácter. Por partes y a gran escala, con su propio dibujo (no cabe en la rejilla de los personajes):
  - `aletaSK`: la aleta dorsal cortando la arena, con estela, surco y polvo;
  - `lomoSK`: el lomo saliendo de la arena;
  - `ojoSK`: el ojo, del tamaño de una casa, que se abre (`o.abre` 0…1) y mira;
  - `bocaSK`: la boca abierta, un túnel de barbas y oscuridad que engulle (`o.abre`);
  - `colaSK`: la cola que barre la arena;
  - `saltoSK`: el salto entero, en silueta contra el sol, con cascada de arena;
  - `hundeSK`: hundirse ofendida, resoplando, con la aleta muy digna;
  - `estornudoSK`: el géiser de arena del estornudo, que suelta lo que se tragó (las trayectorias las decide D2: dale una función de partícula).
  - Todo con `t0`, con la escala como parámetro y con el punto de anclaje documentado.
- **Hoja:** `pruebas/out/hoja_ski3.png` (lo nuevo de SKI) y `pruebas/out/hoja_vieja.png`.

### E1 · `../src/22_dunas.js`
Mundos 2.5D del motor, al nivel de `20_decorados.js` y `21_setas.js`, con coordenadas, encuadres (`DUN_ENC_SK`) y rendimiento documentados. Parte de `desiertoAsomaSK` (`21_setas.js`), que ya existe.
- **`dunasSK`:** el Mar de Dunas. `o.hora`: `'dia'` (cielo blanco de calor, sol duro, calima), `'amanecer'` (rosa y frío, sombras largas), `'tarde'` (oro, sol bajo, para la caravana por la cresta). Dunas en capas hasta el horizonte, ondas en la arena, arena que se levanta con el viento.
  - Una **duna con ladera** por la que SKI rueda (coordenadas de la cresta y del pie).
  - **`o.aleta`:** el surco de una aleta que cruza la arena (estela y polvo), para que K2 ponga encima la aleta. Coordenadas de la trayectoria.
  - Una **llanura lisa** (para el amanecer de la escena 6) y el **hundimiento** de arena donde sale la Vieja.
  - Las costillas de Varadero, pequeñas en el horizonte (escena 1, `horizonte`).
- **`campamentoSK`:** la noche en el desierto. Cielo enorme de estrellas (con la vía láctea), hoguera, cactus (con uno que pierde una rama limpia: `o.rama` t0), las bolas de la caravana en círculo, tiendas pequeñas.
- **`oasisSK`:** el Oasis de la Gota al atardecer: palmeras, agua quieta que refleja el cielo, piedras y arena. Una piedra para enderezar la espada.
- **`almacenSK`:** el del capítulo 1 ya tiene `o.frascos`. Comprueba que se ve un frasco nuevo y brillante **«Mano dcha.»** y una cajita **«Índice dcho.»** en una estantería (si no, añádelo sin romper los capítulos 1 y 2).
- **`ciudadHundidaSK`:** un plano corto del capítulo 4: una ciudad bajo el agua, con farolas, rayos de luz desde la superficie, burbujas y una cola de peces con corbata delante de una ventanilla. Solo una vista (unos 5 s), pero bonita.
- **Hoja:** `pruebas/out/hoja_dunas.png` con todos los sitios y sus horas.

### E2 · `../src/23_varadero.js`
Igual: mundos 2.5D, encuadres `VAR_ENC_SK`, coordenadas y rendimiento documentados.
- **`varaderoSK`:** el pueblo dentro del esqueleto de una ballena gigante varada hace siglos. Las costillas hacen de arcos; toldos de colores entre ellas, faroles de vidrio azul, puestos de mercado, banderines, sombra fresca bajo los toldos y luz dura fuera.
  - El cartel **VARADERO · SE ACEPTAN GOTAS · NO SE FÍA**.
  - Un plano general desde la duna (las costillas saliendo de la arena como un arco) y la calle del mercado por dentro.
  - Los puestos (frutas raras, cántaros, telas) con sitio para los extras de K1.
  - **El sitio del puesto de Tenazas** (su concha la dibuja K1; aquí el toldo, el mostrador y el cartel «2ª MANO · 3ª MANO · 4ª PINZA»).
- **`calaveraSK`:** la oficina de caravanas dentro del cráneo: las cuencas de los ojos como ventanas con luz, un mostrador, mapas, y **el tablón** con los carteles de escoltas «DESAPARECIDO» (dibujos de monstruos de todo tipo, uno con cara de no esperárselo).
- **`barrigaSK`:** la barriga de la Vieja, por dentro: una cueva viva con costillas como vigas, algas que brillan en verde (luz que se mueve), charcos de jugo que burbujean, el suelo que se mueve cuando traga (`o.traga` t0), y lo que se ha tragado en años: cántaros, una carreta, el cartel de una caravana, huesos de pescado, una bota. La **campanilla** colgando al fondo (coordenadas, para que SKI clave la espada) y las contracciones del estornudo (`o.contrae` t0).
- **Hoja:** `pruebas/out/hoja_varadero.png`.

### C · `src/65_musica.js` + `../src/30_musica.js`
Mismo sistema que el capítulo 2 (`../cap2/src/65_musica.js`): `filmEventsSK`, `filmAudioInitSK`, `filmBedsSK` y `SON_SK`, con la cabecera (`sonCabeceraSK`).
- **Lo nuevo de la serie** (en `30_musica.js`, si lo pueden usar otros capítulos): un laúd punteado (oud), darbuka, crótalos, palmas, acordeón, y el **canto de ballena** (glissandos graves). Los capítulos 1 y 2 tienen que seguir sonando igual: mídelos antes y después.
- **Este capítulo:**
  - el desierto: laúd, darbuka, un bordón grave y viento con arena;
  - Varadero: mercado con palmas, crótalos y el acordeón de feria de Tenazas;
  - **el tema de SKI en versión barata:** flauta desafinada y tambor de lata, que en el montaje se va afinando y llega a épico en el corte limpio del cactus (`SKENT.combo`);
  - la Vieja: canto grave, timbales y coro grave cuando salta;
  - dentro de la ballena: goteo, latido lento y eco;
  - **Aguijón:** un solo golpe de tambor grave cada vez que asiente;
  - los sonidos: rodar por la arena, GLUP, gotas que tintinean, la espada que se dobla (un «boing» oxidado), CLONK, el ábaco, el sello, la ola de arena, la tragada, el jugo, el estornudo, el géiser, lo que cae del cielo, la rama de cactus.
- **−14 LUFS ±1** por escena, pico por debajo de 0,85, y la voz ≥ 9 dB sobre el resto (mediana) con `VOZ=1 node pruebas/audio.js`.
- Los instantes finos los publican D1 (`merTiemposSK()`) y D2 (`balTiemposSK()`). Léelos con guarda; mientras no existan, usa las marcas.

### D1 · `src/50_mercado.js` y D2 · `src/60_ballena.js`
Ruedan como en los capítulos 1 y 2:
- planos con intención y cámara con oficio (`cEnc`, los encuadres de E1 y E2), con al menos un plano memorable por escena;
- comedia en los tiempos: las pausas son parte del chiste;
- `POS[who]` para los bocadillos;
- guardas y un respaldo sencillo para lo de K1, K2, E1 y E2 hasta que llegue (y quítalo cuando llegue);
- sus tiempos publicados para C: `merTiemposSK()` (D1) y `balTiemposSK()` (D2);
- **D1:** el túnel al principio de `sceneDunasSK` tiene que casar con el iris de la cabecera (ver `src/45_intro.js` y cómo lo hacía `../cap2/src/50_aldea.js`). El montaje de entrenamiento con cortes con ritmo, y el combo final limpio.
- **D2:** el combate contra la Vieja es la escena grande del capítulo: escala, polvo, sol tapado, cámara que tiembla con medida. La tarjeta final de piedra (**ÉTER: 7 %** · Se anota) y los créditos («3 · La espada barata») portando la del capítulo 2 (`../cap2/src/60_huida.js`, `sceneFinSK`).

## Informe
Al terminar, en tu respuesta final:
- lo que has hecho, con las funciones que exportas y sus opciones (la API exacta, que los demás la van a usar);
- las hojas de contacto que hay que mirar;
- lo que pides a los demás (o a mí: marcas, segundos);
- lo que no te ha dado tiempo.

## Los tiempos (de `dialogos.py`)
| Escena | De | A |
|---|---|---|
| SKINT · Intro | 0,0 | 16,8 |
| SKDUN · Aterrizaje | 16,8 | 78,6 |
| SKVAR · Varadero | 78,6 | 148,1 |
| SKPAT · La Patrona | 148,1 | 199,5 |
| SKGAN · La espada barata | 199,5 | 245,6 |
| SKENT · Entrenar a golpes | 245,6 | 325,8 |
| SKVIE · La Vieja | 325,8 | 386,6 |
| SKDEN · Dentro de la ballena | 386,6 | 436,9 |
| SKMED · A medias | 436,9 | 485,3 |
| SKQUE · Lo que queda | 485,3 | 510,8 |
| SKSAL · El siguiente salto | 510,8 | 530,2 |
| SKFIN · Se anota | 530,2 | 546,4 |
