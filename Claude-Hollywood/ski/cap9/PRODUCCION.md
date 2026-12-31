# Las desventuras de SKI · Capítulo 9 «El mundo callado» · contrato de producción

Primer capítulo de la segunda temporada. Las reglas y la forma de trabajar son las del capítulo 5. **Léete primero `../cap5/PRODUCCION.md`**, secciones «Lo que el director devolvió en los capítulos 3 y 4», «Las reglas de la casa», «Cómo está montado» e «Informe» (cambia `cap5` por `cap9`; la condición de carga es **`typeof SKLUN !== 'undefined'`**). Después:
- `GUION.md`, el guion aprobado por el director, y `../BIBLIA-T2.md` (reglas del éter y secreto de Grímr);
- `dialogos.py` → `src/07_dialogos.js`: los tiempos y las marcas. **El comentario encima de cada escena explica cada marca: es la lista de lo que pasa.** Si el guion y `dialogos.py` no coinciden en un detalle, manda `dialogos.py`;
- `src/05_base.js`: `skiEstadoSK(t)`, `latidosSK()`, `silencioSK(t)`, `ronquidoSK(t)`, `despiertaSK(t)`, `cartelesSK()`, `pizarraSK()`;
- `../../LECCIONES.md`, desde «Las desventuras de SKI · capítulos 5–8» hasta el final. Sobre todo «La segunda vuelta»: es lo que el director devolvió la última vez.

La vara de medir es `../cap4` (el que dio por perfecto) y la versión final de `../cap8`.

## Qué tiene de especial
1. **El silencio.** De `SKPTA.cierra` a `SKCRO.escapa` (unos tres minutos) no hay música ni voz de SKI. Es comedia muda: lo sostienen la actuación, las pausas y los planos. SKI actúa con todo el cuerpo.
2. **El ruido se ve.** En Sordina hay polvo de libro suspendido en el aire. Cada sonido abre en él **un anillo**: uno chiquito para un *ñi*, enormes para los golpes de Ganga en las farolas. La Directora sigue los anillos, y así se entiende su oído aunque se vea sin sonido. Antes del *ñi* no hay **ni un solo** anillo: el primero tiene que asustar. La nota de Fa es un anillo pequeño y dorado que sube y sube hasta el techo. La nana son anillos que empiezan rotos y desacompasados y acaban siendo ondas anchas y suaves. Es la función `ondaSK` de K13; todos la usan.
3. **Dos mitades de color.** Sordina despierta es cálida: ámbar de lámpara, papel crema, fieltro verde musgo y granate, madera de miel. **SKI es oscuro, así que detrás de él siempre va algo claro** (una lámpara, una página, niebla de polvo encendido). Con la Directora despierta la luz se va: azul noche y plata, dos lunas y las farolas que se apagan a su paso. Con la nana vuelve el ámbar, calle a calle.
4. **La escala.** Los topillos miden 45 cm. Las casas y las calles son suyas: SKI cabe por poco y se agacha en los arcos. La Directora mide unos 40 metros. Que se note en cada plano: algo pequeño al lado de algo enorme.
5. **Los primeros planos se dibujan aparte**, en su propia rejilla. Nada de ampliar el sprite. La lista está en K13 y K12.
6. **La mano izquierda.** Es la última que siente. Toca el paquete (`SKLIR.toca`), la pizarrita (`SKMIN.dedos`) y el pecho (`SKPUM.mano`). Se ve; no se comenta.
7. **Sin gore.** El picotazo es una silueta a contraluz y éter que se cierra.

## Reparto
| Tanda | Agente | Archivo | Prefijo | Qué |
|---|---|---|---|---|
| 1 | **K10** | `../src/ski.js` (solo el mapa de piezas) y `src/10_ski9.js` | `sk9` | El mapa del éter de la temporada; lo nuevo de SKI, Brusca, Pliego y la pelusa |
| 1 | **K11** | `src/12_topillos.js` | `top` | Los topillos, la Jefa de Sala, Fa, el coro, su director y doña Lirona |
| 1 | **K12** | `src/14_directora.js` | `dir` | La Directora entera y sus primeros planos |
| 1 | **K13** | `src/16_utileria9.js` | `uti` | Los anillos del ruido, carteles, pizarrita, libro, papeles, insertos y los bocadillos nuevos |
| 1 | **E8** | `src/20_sordina.js` | `sor` | La ciudad |
| 1 | **E9** | `src/22_prado.js` | `pra` | El prado, la casita y la puerta de fieltro por los dos lados |
| 1 | **C9** | `src/65_musica.js` | `m9` / `son` | La música y el sonido |
| 2 | **D19** | `src/50_aviso.js` | `avi` | `sceneAvisoSK` y `sceneLironaSK` |
| 2 | **D20** | `src/52_travesia.js` | `tra` | `scenePuertaSK` y `sceneTravesiaSK` |
| 2 | **D21** | `src/54_coro.js` | `cro` | `sceneCoroSK` y `sceneMinutoSK` |
| 2 | **D22** | `src/56_lunas.js` | `lun` | `sceneLunasSK` |
| 2 | **D23** | `src/58_nana.js` | `nan` | `sceneNanaSK`, `sceneCuentaSK` y `sceneFinSK` |

Cada uno toca solo su archivo (y su prueba en `pruebas/`). `dialogos.py`, `05_base.js`, `45_intro.js` y `99_pelicula.js` son del montaje: si necesitas un cambio, pídelo en tu informe. Sufijo `SK` y tu prefijo en todo; grep antes de declarar un nombre.

**Unidades y tamaños acordados:** centímetros del motor. SKI mide lo de siempre. Topillo adulto 45 cm; la Jefa 34; Fa 28; doña Lirona 60. La mesa de doña Lirona, a 30 cm. Estantes de Sordina: baldas cada 40 cm, estanterías de 3 a 12 m. Farola: 170 cm. Atril del coro: 60 cm. Butacas: 25 cm de alto (SKI se sienta encima de tres).

## Qué hace falta

### K10 · el mapa del éter + `src/10_ski9.js`
- **El mapa (en `../src/ski.js`).** SKI llega al 100 % en el capítulo 16. Hoy cada parche es un caso suelto. Haz **un mapa de piezas con un interruptor por parte**, que funcione en todas las vistas (frente, lado, 3/4, espalda, tumbado, bola) y con todas las animaciones: `garganta`, `espalda`, `piernaI` (el resto de la izquierda), `brazoI` (de hombro a codo), `torso`/`pulmones`, `nuca`, `orejaD`, `costillas`, `vientre`, `manoI`, `cara`, `corazon`, además de los que ya hay. Cada una con su `…U` 0…1 (cuánto se ha cerrado el éter). Con ropa encima se ve lo que se vería: la tela se tiñe de éter por donde falta el cuerpo, como hacen ya el hombro y la pierna. Con todo encendido, SKI es una figura negra entera con filo violeta que se sigue leyendo (volumen, capa, máscara y Ganga). Exporta `ETER_PIEZAS_SK` (orden de la temporada) y `eterHastaSK(cap)` → la lista de parches de ese capítulo.
- **Los capítulos 1 a 8 tienen que verse idénticos.** Compruébalo por código, comparando rejillas de todas las animaciones con sus parches antes y después (en node, sin navegador: es rápido). Dilo en tu informe con cifras.
- **La garganta** (`garganta`, `gargantaU`): el hueco entre la capucha y la esclavina, negro, brillante, con reflejo violeta. Tiene que verse en 3/4, de lado y boca abajo.
- **Lo que `skiEstadoSK` entrega y hay que pintar:** `zapatilla` (de fieltro rojo, con pompón, en el pie derecho), `libro` (el paquete de trapos bajo el brazo), `pizarra` (colgada o en la mano).
- **SKI (3/4, y de lado o espaldas donde haga falta):** `caeFila` (caer de brazos cruzados, digno), `plofCara` (de bruces, y la cabeza que se levanta), `doblado` (sentado en una casa pequeña, rodillas junto a las orejas; con `come`, `rebana` y `ofendido`), `calza`, `levantaSuela`, `ultimas` (contando con los dedos, a mitad de frase), `mudo` (abre la boca, la cierra; con máscara: ojos y hombros), `puntillas` (andar de puntillas con zapatilla y bota: el andar del capítulo, muy cómico y muy bueno), `pieAire` (congelado con un pie en el aire; tiembla cada vez más), `pisaDonde` (paso largo hasta donde pisó la cabra), `escribe` / `borra` / `ensena` (la pizarra; `ensenaMascara`: se la pone delante de los ojos), `llena` (se está llenando de palabras: los hombros suben, los mofletes de la capucha se hinchan), `senalaBoca`, `ladea`, `tocaOreja`, `butaca` (sentado, quieto, mirando), `desenvuelve`, `airon` (coge todo el aire: se hincha entero), `grita` (con todo el cuerpo, varias variantes), `correGrita` (corriendo y gritando), `farola` (golpe con Ganga al pasar, dos variantes), `saltaPuente`, `empujaEstante`, `quinta` (se vuelve con Ganga en alto y la boca abierta), **`colgado`** (boca abajo, de un pie, capa colgando hacia abajo; `mudaColgado`, `tocaGarganta`, `busca`, `entiende` y **`dirige`**: marca el compás con Ganga, 4 tiempos, amplio y sereno), `cae`, `almohadon` (medio hundido; se incorpora), `prueba` (la voz), `coge` (con la izquierda), `miraDedos`, `monticulo` (sentado en la hierba; casca una avellana; da la mitad), `tumbadoHierba` (boca arriba, un ojo que se abre, **la mano izquierda que va al pecho y se queda**: con `respira`).
- **Brusca:** con cuatro zapatillas (`zapatillas`), `sigilo` (la cabra es la que mejor anda en silencio de todos, y mastica), `estornudo` (0…1: hocico, aspira, aspira más, se le pasa), `tumbadaHierba`. **La pelusa** en su lomo, siempre: `saluda`, `bota` en la nariz, `posa` (cae despacio).
- **Pliego:** trapos en las bisagras, `pluma` caída, `lenguaBoca` (le tapa la boca a SKI con la lengua), `lenguaHocico`, `susurra`, `delante` (se pone delante de SKI), `columna` (abre la página).
- **Hojas:** `pruebas/out/hoja_eter.png` (el mapa: cada pieza, y todas), `hoja_ski9.png`, `hoja_reparto9.png`.

### K11 · `src/12_topillos.js`
- **Topillos:** cuatro cuerpos (redondo, alto, encorvado, chiquito) por semilla de chaleco, manguitos, gafas sin cristales y zapatillas de fieltro. Llevan un fajo de carteles a la espalda. Animaciones: `anda` (deslizándose, sin ruido), `lee`, `saluda`, `cabeza` (la levanta de golpe), `cartel` (saca uno, lo enseña, lo gira), `traga`, `mira`, `llora`, `sueltaCartel`, `corre`, `tiembla`. **El de la sopa** (un plato hondo en la cabeza; saluda; se la toca; se la quita) y **el que ronca** (dormido sobre un libro; despierta).
- **La multitud** es barata: `topGenteSK(put_, t, lista)` con sprites horneados. En el corro final son cuarenta con cartel.
- **La Jefa de Sala:** la más pequeña de los adultos y la que más manda. Moño, llavero, cartel de SHHH gastado. `tiende`, `abrePaso`, `reloj`, `tacha`, `sella`.
- **Fa:** la más joven del coro. Que el público la quiera en dos segundos: ojos grandes, chaleco heredado que le viene largo. `dedo` (sigue la línea), `escapa` (se le escapa la nota: sorpresa y alegría), `tapa` (manos en la boca, tiembla: `fi`), `destapa`, `canta`, `regala`.
- **El coro:** once más y **el director**, que lleva batuta. `mudo` (abren la boca a la vez con toda el alma), `rodea` (el libro), `manos` (en el pecho), `aire`, `canta` con `o.junta` 0…1 (de cada uno por su lado a todos a la vez), y el más viejo, con los ojos cerrados.
- **Doña Lirona:** lirona viejísima con cola gorda, chal y zapatillas. `sirve`, `tose` (con placer), `paquete`, `verguenza` (mira la ventana), `escucha`, `labios` (se la sabe), `puerta`, `entra`. Retrato para el bocadillo: `ELENCO.lirona` y `BOCADILLOS.lirona` (familia `tela` o la que mejor le quede; mira las que hay en `escenarios/src/17_bocadillos.js`) con su nombre, y voz de abuela.
- **Primeros planos en rejilla propia:** Fa cuando se le escapa la nota; Fa tapándose la boca con las lunas reflejadas en los ojos; el coro cogiendo aire (tres caras); doña Lirona moviendo los labios.
- **Hoja:** `pruebas/out/hoja_topillos.png` y `hoja_topillos_pp.png`.

### K12 · `src/14_directora.js`
Es **el** personaje nuevo. Un búho de 40 metros que da miedo por silencioso, no por feo. Plumas como páginas gastadas; disco facial de papel; antiparras redondas de plata que, cerradas, parecen parte del techo.
- **Dormida:** `dirTechoSK`: de lejos es el techo de la cúpula. Respira con `ronquidoSK(t)`. En la segunda visión se tiene que descubrir que siempre estuvo ahí.
- **Las dos lunas** (primer plano): negro, una rendija de plata, otra, y los ojos que se abren. `o.abre` 0…1 por ojo. Las pupilas se ajustan a un sonido.
- **La cabeza que gira** (180°, seca, sin mover nada más). `dirCabezaSK(…, { mira, abre, ladea })`.
- **Baja y vuela:** de frente, de perfil y por encima, con alas que tapan calles enteras. `o.sombra`: su sombra por el suelo. **No hace viento ni ruido:** solo se apagan las farolas. La **pluma** del tamaño de una barca que cae girando.
- **La garra** que sostiene a SKI boca abajo (ancla exacta del pie, en cm, para K10), `aprieta`, `sacude`, `afloja`; el plano de los dos, ella con la cabeza ladeada.
- **El picotazo:** `dirPicoSK`: silueta a contraluz contra una luna, pico cerrado a la altura del cuello; el éter se derrama despacio, brillando, y se cierra. Sin gore. Es un plano bonito.
- **Se duerme:** una luna se cierra, luego la otra; la cabeza se hunde en las plumas; vuelve a ser techo.
- **Hoja:** `pruebas/out/hoja_directora.png`.

### K13 · `src/16_utileria9.js`
- **`ondaSK`**, el anillo del ruido, lo primero (guárdalo pronto: lo usan todos). `ondaSK(put_, t, t0, x, y, z, { fuerza, color, vida })`, barata, y `ondasSK(lista)`. De *ñi* (20 cm) a farola (12 m). La dorada de Fa y las de la nana (`o.rota` 1…0: de rota a serena).
- **Carteles** (tabla con palo, letra de imprenta gastada): todos los de `cartelesSK()`, girando de una cara a otra, en mano y en **inserto** legible a 720p. El **semáforo** de tres carteles.
- **La pizarrita:** en la mano y en inserto, con letra de SKI (malísima pero legible donde hace falta), polvo de tiza, el borrón de la manga, el garabato total, `¿QUÉ CUENTAS?`, `CANTAN.` + `YA.`, y la nota que dibuja Fa.
- **El libro NANAS:** el paquete con tres trapos (se quitan uno a uno), la tapa gastada, el hueco del atril donde encaja, abierto con notas de música, la página que pasa.
- **Papeles:** la multa (y la Jefa que tacha y escribe `1 MINUTO. DE ÉL.`, y el sello PAGADO), el contrato en la lengua de Pliego, la página **Garganta · Motivo: por un coro**.
- **Utilería:** guiso, platos y cucharas; las tres avellanas; el perchero de zapatillas de todos los tamaños; la batuta; el plato de sopa; el reloj de arena; almohadones de lectura.
- **Primeros planos de SKI en rejilla propia:** la mano izquierda sobre el paquete; los dedos con polvo de tiza; **la mano izquierda en el pecho, que se mueve con `latidoSK(t)`** (el último plano del capítulo: cuídalo); los ojos de la máscara leyendo la pizarra; la oreja negra con la cuenta que entra.
- **Bocadillos:** `BOCADILLOS.grimrbajo` (la piedra de Grímr, pequeña, sin marco, con runas apagadas; nombre vacío o «GRÍMR») y su `ELENCO.grimrbajo` con la misma voz; y **el de SKI después de la garganta**: el de siempre con la tinta un poco violeta y una gota de éter en una esquina, desde `SKMIN.hola`, enganchado solo como la grieta de Grímr del capítulo 8 (`../cap8/src/14_papeles.js`, `grietaGrimrSK`). Sin editar el motor.
- **Hoja:** `pruebas/out/hoja_utileria9.png` y `hoja_insertos9.png`.

### E8 · `src/20_sordina.js`
Mundos 2.5D del motor, al nivel de `../src/24_bajamar.js` y `../src/28_casa.js`, con coordenadas, sitios, encuadres (`SOR_ENC_SK`) y coste documentados. Todos con `o.noche` 0…1 (de ámbar a azul de luna) y las farolas apagables una a una (`o.apagadas`).
- **`sorVistaSK`:** la ciudad entera, el plano de `SKPTA.sube` (la cámara sube 8 s) y el que se ve desde la garra (picado desde muy arriba). Avenidas de estanterías, puentes de cuerda, farolas forradas de fieltro, escaleras con ruedas, miles de lomos, ventanitas, topillos diminutos que se mueven. Es **la** imagen del capítulo.
- **`sorAvenidaSK`:** la avenida principal (30 m de recorrido o más), con farolas, la sección COCINA, el cruce del semáforo. Sirve para la travesía tranquila y para la carrera, a toda velocidad y en sentido contrario. Con una estantería que se puede tirar (`o.cae` 0…1, libros que caen a compás).
- **`sorPuenteSK`:** el puente de madera con escalones sobre el patio de lectura, visto de lado y desde abajo; el patio con mesas y lámparas.
- **`sorViejosSK`:** los libros viejos: polvo, pelusas en los estantes, libros que se inclinan (`o.aspira` 0…1).
- **`sorCoroSK`:** el anfiteatro: gradas, butacas, el atril con su hueco, el arco por el que se ve la cúpula. Montón de almohadones de lectura. Encuadres: general, desde la última fila por encima de SKI, el atril, contrapicado hacia la cúpula.
- **La cúpula** (con guarda: el techo es de K12; `dirTechoSK`).
- **Hoja:** `pruebas/out/hoja_sordina.png`.

### E9 · `src/22_prado.js`
- **`praCaidaSK`:** el túnel de colores (`tunelMundosSK` existe) y el choque contra el prado.
- **`praPradoSK`:** noche clara de verano, hierba alta que se mueve, luciérnagas, un cielo enorme. El montículo con la puertecita redonda (cerrada, abierta con luz ámbar), la casita de doña Lirona con la chimenea del tamaño de una taza. Encuadres para el aterrizaje, la conversación, el final sentado, y **el plano cenital de SKI tumbado en la hierba**. Luz suficiente para leer a SKI: luna, niebla clara detrás.
- **`praCasitaSK`:** por dentro. Techo a 120 cm. Fuego, cacerolas, colcha, una ventana redonda desde la que se ve la puerta de Sordina. Todo a tamaño de lirona, con SKI dentro.
- **`praPuertaSK`:** la puerta redonda de fieltro por fuera, con el sitio del perchero (el perchero es de K13), y por dentro: el umbral, el primer tramo de calle. Se cierra (`o.abre` 1…0) sin ruido.
- **Hoja:** `pruebas/out/hoja_prado.png`.

### C9 · `src/65_musica.js`
Parte de `../cap8/src/65_musica.js` (el máster, el limitador, la voz cercana de Grímr: sigue así desde el principio, con el lado izquierdo de la mezcla un poco sordo). `FILM.DUR` y el fundido van con `SKFIN.END`.
- **La cuenta** (`grimrbajo`): bleep casi susurrado y **solo por el canal izquierdo**, con su propio camino (`m9BleepSK`, que llama `99_pelicula.js`). **La voz de SKI desde `SKMIN.hola`:** la misma, con un pelo de eco.
- **El silencio de Sordina:** nada de música. Fieltro, aliento, papel, y **el ronquido** (`ronquidoSK`), grave, enorme, muy lento. Muy de vez en cuando, por debajo, el latido (`latidosSK`), tan flojo que solo se note la segunda vez. Es un silencio con sala: no un cero digital.
- **La puerta** que se cierra en mitad de la frase y se lo lleva todo.
- **El *ñi*.** El estornudo que no llega.
- **La nota de Fa:** una sola, voz pequeña, limpia, con toda la reverberación de la cúpula. Y el ronquido que se para: un silencio distinto.
- **La carrera** (`SKLUN.plumero` en adelante): el tema de SKI a todo volumen y con todo lo que hace ruido a compás: farolas afinadas, escalones, libros. Se corta en seco en `SKLUN.clac`.
- **La nana** (`SKNAN.canta1` → `ronca`): **es el tema del capítulo y tiene que emocionar.** Melodía propia de ocho compases, en compás de tres, fácil de recordar. Doce voces de topillo sintetizadas (sílabas, sin letra) que empiezan desafinadas y a destiempo de verdad, se van encontrando y acaban en acorde. Fa entra la última, con su nota. Ganga marca el pulso, muy suave. La repite, lejana, la escena final; y Grímr la tararea, mal, en `SKPUM.tararea`. Publica `NANA_SK` (notas y tiempos): se reutiliza en el capítulo 16. Tempo y entradas en `m9NanaTiemposSK()` para que el coro y Ganga vayan a compás.
- **El tema de SKI pierde una nota** en este capítulo: elige cuál y dilo.
- **El final:** solo el corazón (`latidosSK`), también en la tarjeta.
- −14 LUFS ±1 en las escenas con sonido; el tramo en silencio se mide aparte y **no se sube**: que se oiga, y que el grito pegue. Pico < 0,85; voz ≥ 9 dB sobre el resto en la mediana. Los instantes finos los publican los D en la segunda tanda (`aviTiemposSK()`, `traTiemposSK()`, `croTiemposSK()`, `lunTiemposSK()`, `nanTiemposSK()`): léelos con guarda.

## Los tiempos
`python3 dialogos.py -q` los imprime. Dura 11:50.

## Cómo se trabaja en esta máquina
- Hay siete agentes a la vez con 4 núcleos y 15 GB. **Un navegador cada uno**, `free -m` con más de 3000 disponibles antes de abrirlo, `timeout` en todo y ciérralo entre tandas. Para solo tus procesos, por su PID.
- Construye con tu etiqueta (`python3 build.py --tag k10`) y prueba con `SK_TAG=k10`. Guarda tu archivo solo cuando pase `node --check`, porque los demás construyen con él.
- Las pruebas de rejillas (sprites) se pueden hacer en node sin navegador: es mucho más rápido.
- Sin `git`. Sin identificadores de modelos de IA ni datos personales en los archivos. El nombre que SKI tenía antes no se escribe en ningún sitio.
- **Mira tus hojas** con la herramienta de leer imágenes antes de dar nada por bueno, y corrige: lo que no has visto no está hecho. Una sola hoja fea se rehace; no se entrega con una disculpa.
- Al acabar, borra tus builds con etiqueta y tus capturas sueltas, y deja tu informe en `/tmp/claude-0/s/817139543542/scratchpad/informes/cap9-<agente>.md`: la API exacta (nombres, firmas, opciones, anclajes en cm, encuadres), coste en ms, qué hojas mirar, qué pides y qué queda flojo.
