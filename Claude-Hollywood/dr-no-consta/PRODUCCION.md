# Dr. No Consta · contrato de producción (para los módulos que se escriben en paralelo)

**Sufijo y orden de carga**
- Todo lo nuevo lleva el sufijo **DN**.
- Los módulos se concatenan en este orden: motor → elenco → prestados (entre ellos `desde-rejilla/src/10_cosas.js`, `20_sets.js` y `65_musica.js`) → `mapas/` → … → `sin-tiempo-para-marchitarse/src` → **`panorama-para-mordisquear/src` entera menos su montaje** → **`src/*.js` de esta película, por nombre**.
- De *Desde Rejilla con amor* tienes `drawTejado`, `granEscaner`, `hazEscaner`, `consolaEsc`, `espejo`, `copiadoraJuguete`, `cajaArchivo`, `copiaDraw`/`copiaActor` (Ramiro Copia en gris, con rayas de tóner), `arcoEscaner` y `atascoJ`.
- De *Panorama para mordisquear*, todo lo que acaba en `MQ`: `tequilaMQ`, `ramiroMQ`, `plazaMQ`, `barMQ`, `macetaMQ`, `regaderaMQ`, `vasoBarMQ`, `agaveMQ`, la música…
- `build.py` falla si un nombre de primer nivel se repite.

**Qué leer antes, en este orden**
1. `../REGLAS.md`.
2. `GUION.md`: la historia, las reglas del mundo (todas vienen de episodios anteriores) y el tono.
3. `dialogos.py`: el guion hablado, con un comentario por escena que explica cada marca.
4. `src/07_dialogos.js`: las marcas. Cada escena `DN***` = `{A, END, marcas}`; `marcaE`, cuando se cierra la caja de esa línea.
5. **`src/30_comun.js`**: los sitios `DNV`.
6. **`../panorama-para-mordisquear/PRODUCCION.md` y `../sin-tiempo-para-marchitarse/PRODUCCION.md`, enteros**, con sus «Notas de la primera tanda». Ahí está cómo se usan `copiaMT`, `blasMT`, `cienMT`, el gris de Rejilla con `color(put_)`, `plazaMQ`, `barMQ`, `tequilaMQ` y `ramiroMQ`, y cómo se probó cada cosa.

## Reparto de módulos (quién escribe qué)
| Archivo | Agente | Contenido |
|---|---|---|
| `src/07_dialogos.js` | (generado por `dialogos.py`) | Tiempos y diálogos. **No se edita a mano.** |
| `src/10_copias.js` | A | **La Reserva** (`reservaDN`: la copia de la Copia; su retrato y su voz), **las copias grises** de los vecinos (`grisDN`: cualquier personaje en gris con rayas de tóner, que nace de un folio, se moja y se deshace, o se queda en blanco y cae como un folio) y **el atasco de la Copia** (`atascoDN`) |
| `src/20_sitios.js` | B | La plaza con la luz del escáner que barre el cielo (`hazCieloDN`), **la fuente a tope** (`fuenteTopeDN`), **el tejado de Rejilla** con el Gran Escáner (`tejadoDN`), el siete por dentro (`sieteDN`), el arco del vestíbulo (`arcoDN`) y **la lluvia de folios** (`foliosDN`) |
| `src/25_cosas.js` | H | La utilería (el folio que cae, arrugado y mojado; la caja de ARCHIVO con alguien dentro; los claveles plastificados; el sombrero sobre el espejo; el sello) y los insertos de pantalla (**la orden** `ordenPantDN`: firmada, la firma que se queda en blanco, tachada y reescrita; **la ficha de expulsión** `fichaPantDN`) |
| `src/30_comun.js` | (integración) | `DNV`; la megafonía y las copias grises, sin retrato. **Ya existe: léelo.** |
| `src/50_inicio.js` | D | `scenePrologoDN`, `sceneTitulosDN`, `sceneOchoDN` |
| `src/52_bar.js` | E | `sceneFuenteDN`, `sceneBarDN` |
| `src/54_tejado.js` | F | `sceneTejadoDN`, `sceneYaDN` |
| `src/56_final.js` | G | `sceneEpilogoDN`, `sceneCartelDN` |
| `src/65_musica.js` | C | Temas, foley, la tabla `SON_DN`, `filmEventsDN()`, `filmAudioInitDN()`, `lugarDN(t)`, `filmBedsDN(t, n)` |
| `src/70_pelicula.js` | (integración) | El montaje. Una escena que no existe se dibuja como tarjeta negra. |

**Cada agente escribe solo sus archivos**
- No toques los de otro, ni `07_dialogos.js`, `30_comun.js`, `70_pelicula.js`, `build.py`, ni nada fuera de `dr-no-consta/`.
- **No ejecutes `python dialogos.py`.**
- Si necesitas una ayuda pequeña, declárala en tu archivo con un nombre propio y el sufijo DN. Compruébalo antes con `grep -rn` en todo `/home/user/Claude-Hollywood/Claude-Hollywood` y usa un prefijo de tu módulo o de tu escena.
- **Lo de otro agente se llama siempre con guarda** (`typeof reservaDN === 'function'`) y con un dibujo de reserva sencillo.

**Cómo es un módulo**
- Cada módulo registra lo que pinta en la carga con `LOAD_MO.push(['Texto…', () => { … }])`.
- Cada escena es `function sceneXDN(t)`, que:
  - pone `T_TP = t`;
  - decide la cámara con `camSet(planoTP(t, [...]))` o con cortes propios;
  - llama `fill('#000')`;
  - dibuja el decorado con sus `items`;
  - termina con `postFx` y sus fundidos.

**Reglas que no se negocian**
- Nunca `ctx.filter` por cuadro.
- Todo es función de `t`.
- Quien habla está en plano mientras habla.
- Nadie sale cortado por el borde.
- La megafonía y las copias grises que hablan no tienen retrato. **La caja de la megafonía va arriba (`POS.megafonia = H`)**.
- **Lee las posiciones compartidas (`DNV`) al dibujar.**
- Los rótulos de la hora los pone el montaje (`LABELS`).

**El tono.** Es el final de la saga de Rejilla: comedia de espías con amenaza de verdad.
- **Las copias grises** dan un poco de miedo. Hablan amable y plano, como la megafonía («Buenos días. Este puesto no consta.»), y meten a los vecinos de verdad en cajas de ARCHIVO.
- **La Copia** no se redime de golpe. Sigue siendo una cartulina plastificada que devuelve lo que ve, pero aquí decide una cosa, «Yo me atasco», y la cumple.
- **Ramiro** es seco y la acompaña: «¿Lista?» «...No.» «Yo tampoco.»
- **La Reserva** es la Copia de antes: idéntica, más gris y más nítida, sin clavel, y solo devuelve.
- **El Gran Escáner**, en lo alto de la Torre, con su barra de luz, da la escala del final.
- **El color, tres lugares:**
  - Rejilla, en gris;
  - Almagre, en color, salvo las copias grises;
  - el bar, en blanco y negro con un solo color (el neón, el clavel, el vaso).

**Los tamaños**

| Personaje | Alto |
|---|---|
| Ramiro | 46 cm |
| La Copia y la Reserva | 57 (cartulinas plastificadas que se balancean de esquina a esquina) |
| Tequila | 34 sentado |
| Rosa | 96 |
| Carmen | ≈ 70 |
| Don Próspero | 120 (183 con la chistera) |
| Blas | 56 |
| La Tetera | ≈ 60 |

Las copias grises miden lo mismo que su original.

**La máquina no aguanta muchos navegadores a la vez** (unos 2,3 GB cada uno). Usa un solo navegador a la vez, ciérralo al acabar cada prueba y barre solo tu tramo (`DN_DESDE` / `DN_HASTA`). Nada de luces de capa ni `multiply` si no hacen falta.

## Lo que ya da `30_comun.js` (úsalo; no lo dupliques)
- **`DNV`**:
  - `CIEN`: la planta 100, la mesa, el vaso, el agave, la orden, dónde está cada uno y el ascensor;
  - `PLAZA`: el puesto de Carmen, la caja, la fuente, la llave y dónde nacen las copias grises;
  - `BAR`: los taburetes, la puerta, la copiadora de juguete y el espejo en la barra;
  - `TEJADO`: la Reserva en la consola, la Copia, Ramiro y la puerta de la escalera.
  - **B prueba `PLAZA`, `BAR` y `TEJADO` desde cámara y los corrige en su informe.**
- **Personajes ya hechos:**
  - de las películas anteriores: `copiaMT` (con `canal`, `mojada`…), `blasMT`, `tequilaMQ`, `ramiroMQ`, `alcaldeMQ`;
  - los demás, con `vecTP(put_, t, id, f, x, z, o)`: `rosa`, `carmen`, `tetera`, `teo`, `anselmo`.

## Contrato de las cosas nuevas (firmas)
Ajústalas si lo necesitas, pero di cómo quedan en tu informe.

### `src/10_copias.js` (A)
**`reservaDN(put_, t, x, z, o)`** es Dirección de Reserva.
- **Cómo es:**
  - la Copia (`copiaMT`) otra vez, pero **más gris** (sin ningún tono cálido) y **más nítida**, con las rayas de tóner más marcadas;
  - el sello en la esquina dice **«COMPULSADA · RESERVA · 9 FEB»**;
  - nunca lleva clavel.
- **Opciones:**
  - las de `copiaMT`;
  - `devuelve` (0…1): la barra de escáner que le recorre la cartulina y la postura que copia;
  - `sello: t0`: le pone un sello a alguien (golpe hacia delante);
  - **`blanco` (0…1)**: se queda en blanco; la imagen se le borra de golpe, con un temblor, y queda una cartulina blanca con las esquinas redondeadas;
  - `firma` (0…1): firma con el boli pegado con celo a una esquina.
- **Lo que hace falta además:**
  - su **retrato** (`ELENCO.reserva`, el de la Copia en gris);
  - su **voz**: la de la Copia, un poco más plana.

**`grisDN(put_, t, id, f, x, z, o)`** es la copia gris de un vecino.
- **De qué personajes:**
  - cualquiera de `vecTP` (`carmen`, `rosa`, `teo`, `anselmo`, `prospero`…);
  - y **de Ramiro**: `id: 'ramiro'`, con `copiaDraw` o pasándolo a gris.
- **Cómo se ve:**
  - en gris (sin color), con rayas de tóner horizontales y un borde un poco «fotocopiado», con el contraste demasiado alto;
  - lo que se pase a gris se hace una vez por fotograma de sprite y se guarda; **nada de `ctx.filter` por cuadro**.
- **Opciones:**
  - las de `vecTP`;
  - **`nace: t0`**: cae un folio y de él se levanta la copia, en menos de un segundo, con un barrido de luz;
  - **`moja: t0`**: el agua la empapa, la tinta le chorrea hacia abajo y en 1 s se queda en un folio arrugado y mojado en el suelo;
  - **`blanco: t0`**: se queda en blanco y cae como un folio, planeando;
  - `lleva` (`'caja'`): lleva una caja de ARCHIVO;
  - `plastifica` (0…1): gesto de plastificar.
- **Devuelve** `{ x, y, cabeza, mano }` en coordenadas de mundo.

**`atascoDN(put_, t, x, z, o)`** es la Copia atascada (se llama en lugar de `copiaMT`).
- Repite su imagen hacia atrás en copias cada vez más pequeñas y torcidas, como en un pasillo de espejos, durante `o.dur`.
- Encima, el letrero **«ATASCO DE PAPEL · BANDEJA 2»**, como en *Desde Rejilla con amor*.
- La cartulina tiembla, y el «Cuec, cuec, cuec» lo pone C.
- Opción `o.u` (0…1): de lleno a nada, cuando se tapa el espejo.

### `src/20_sitios.js` (B)
- **`hazCieloDN(t, u, o)`**: la luz del Gran Escáner que barre Almagre.
  - Es una banda vertical de luz blanca-verdosa, como la de una fotocopiadora, que cruza el cielo y la plaza de izquierda a derecha.
  - `u` (0…1) es la posición. Por donde pasa, por un momento, el mundo se ve en gris.
  - Se dibuja después de la escena y antes de `postFx`.
- **`fuenteTopeDN(t, x, z, o)`**: la fuente nueva con la llave a tope.
  - Un chorro alto que se abre en abanico y moja la plaza entera, con gotas, charcos y el brillo en el suelo.
  - `o.abre: t0`, `o.fuerza` (0…1). Mira si *Las burbujas son eternas* ya tiene algo parecido.
- **`tejadoDN(t, o)`**: el tejado de la Torre de Rejilla con `drawTejado`, `granEscaner`, `consolaEsc` y `hazEscaner`, de *Desde Rejilla con amor*.
  - `o.pct`: el porcentaje en la consola, «COPIANDO ALMAGRE 64 %».
  - `o.atasco: t0`: el escáner se para en el 99 %, ¡PFFFT!, con humo de tóner.
  - `o.items`, `o.color`: Rejilla en gris, con lo que va en color repintado encima.
  - Es de día, gris, con lluvia fina.
- **`sieteDN(t, o)`**: el siete por dentro.
  - Dos asientos con Ramiro y la Copia, y la lluvia por la ventanilla.
  - `o.items`.
- **`arcoDN(t, o)`**: el arco del vestíbulo de la torre (`arcoEscaner`).
  - Pita dos veces y dice «EXPULSADO · EXPULSADA».
  - `o.pita: [t…]`.
- **`foliosDN(t, t0, o)`**: la lluvia de folios en blanco sobre la plaza de Almagre.
  - Se dibuja sobre `plazaMQ`, en el mundo y delante.
- **Las cámaras probadas** van en `SITIOS_DN.cam`.

### `src/25_cosas.js` (H)
**Utilería en el mundo** (`(x, y, z)` = dónde apoya):
- `folioDN(t, x, y, z, o)`: plano, cayendo (`cae: t0`), arrugado y mojado (`moja`);
- `cajaArchivoDN(t, x, y, z, o)`: una caja de cartón con «ARCHIVO» estarcido.
  - Opciones: `dentro` (asoma una mano y tiembla), `abre: t0` (se abre la tapa y sale quien está dentro), `cierra: t0`.
  - `cajaArchivo` ya existe en *Desde Rejilla*: úsala si te sirve.
- `clavelesPlastDN(x, y, z, o)`: el ramo del puesto de Carmen dentro de una funda plastificada con brillos.
- `sombreroEspejoDN(x, y, z, o)`: la fedora de Ramiro boca abajo, tapando el espejo de bolsillo.

**Insertos de pantalla** (después de `postFx`):
- **`ordenPantDN(t, o)`**: la orden de servicio en papel de Sinergia.
  - El texto: «ORDEN DE SERVICIO · OPERACIÓN TÓNER: COPIAR ALMAGRE · EFECTO: JUEVES 18 · 8:00».
  - La firma es un garabato de boli con el sello «DIRECCIÓN DE RESERVA · 9 FEB».
  - **`blanca`** (0…1): la firma y el sello se quedan en blanco.
  - **`tacha: t0`**: una raya de boli tacha «COPIAR ALMAGRE»; debajo, a mano, «COPIAR ALMAGRE: LAS TORRIJAS».
  - **`firma2: t0`**: firma nueva, «DIRECCIÓN», con el sello COMPULSADA.
- **`fichaPantDN(t, o)`**: la ficha de expulsión de la Copia, plastificada.
  - Con su foto, «DUPLICADO · EXPULSADA» y el sello que cae con `sello: t0`.

### `src/65_musica.js` (C)
`SON_DN`: los instantes de sonido por escena. Las claves mínimas:
- `DNPRO`: `ding`, `ascensor`, `sello`, `lluvia`.
- `DNTTL`: `barra` (el barrido de la fotocopiadora), `golpe`.
- `DNOCHO`: `haz` (el chuc-chuc del escáner que pasa), `nace` (el susurro del folio), `caja`, `plastifica`, `chof`, `abre`, `mas`.
- `DNFUENTE`: `abre` (la llave), `chof: [t…]`, `aplauso`, `haz`, `otra`.
- `DNBAR`: `entra`, `vaso`, `devuelve`, `juguete` (el atasco pequeño), `atasco`.
- `DNREJ`: `bus`, `arco: [t, t]`, `escaner` (el zumbido), `patada`, `devuelta`, `espejo`, `atasco` (el pitido de cuatro y ¡PFFFT!), `folios`.
- `DNYA`: `cuec: [t…]`, `tapa`, `cuac`.
- `DNEPI`: `ding`, `tacha`, `firma`, `sello`, `lluvia`.
- `DNCAR`: `neon: [t…]`, `zumbido`, `golpe`.

**La música y el sonido:**
- **El tema de la Copia**: el de *Solo para tus votos*, `temaCopiaSV`.
- **El de Dúplex**, un vals con clavecín (`desde-rejilla/src/65_musica.js`), para el escáner, en menor y más grave.
- **El bar**: su tema (`musTemaBarMQ`).
- **El final**: en el «Cuac», el acorde de Ramiro que se resuelve.
- **El Gran Escáner**: el chuc-chuc a tempo y su zumbido. La banda de luz del cielo suena lejos, como un trueno de papel.
- **Las copias grises**: un susurro de papel al nacer; ¡CHOF! y la tinta que corre al mojarse.
- **El atasco**: `atascoJ`.
- **Rejilla**: la lluvia, `dingMN` y `megaVozMT`.
- **Volumen:** de −14 a −18 LUFS por capítulo, con el pico del motor por debajo de 0,85.

### Las escenas
- **`scenePrologoDN`** (D, `DNPRO`). La planta 100 (`cienMT`), en gris.
  - La Copia junto a la mesa (el clavel en color); Blas a su lado.
  - **`entra`**: se abre el ascensor y sale la Reserva.
  - **`mesa`**: va a la mesa y coge la orden (inserto `ordenPantDN`, firmada).
  - «...¿Por qué?» «¿Por qué?»: las dos frente a frente.
  - **`sello`**: la Reserva le pone el sello a la Copia (inserto `fichaPantDN`).
  - **`llevar`**: la Copia coge el vaso del clavel.
  - **`sale`**: se va por el ascensor; Blas se queda solo con el agave.
- **`sceneTitulosDN`** (D, `DNTTL`, 10 s). Negro; la barra de luz de una fotocopiadora barre la pantalla y, a su paso, deja «DR. NO CONSTA» con letras de fotocopia (rayas de tóner, borde granulado). Encima, pequeño, «Ramiro Lagos en».
- **`sceneOchoDN`** (D, `DNOCHO`). La plaza (`plazaMQ`, hora 8, con el puesto de Carmen: `puesto: true`), con sol.
  - **`haz`**: `hazCieloDN` cruza el cielo y la plaza.
  - **`copia1`**: de un folio, junto al puesto, nace la Carmen gris.
  - **`caja`**: mete a la Carmen de verdad en una caja de ARCHIVO.
  - **`plastifica`**: plastifica los claveles.
  - **`llega`**: Ramiro, con la regadera.
  - **`chof`**: el agua; la copia se moja y se queda en un folio.
  - **`abre`**: Carmen sale de la caja.
  - **`mas`**: plano general; la luz pasa otra vez y se levantan copias grises por toda la plaza.
- **`sceneFuenteDN`** (E, `DNFUENTE`). La plaza llena de copias grises (un alcalde gris le quita la banda al de verdad; un Teo gris; una Rosa gris…).
  - **`abre`**: Rosa gira la llave; la fuente a tope moja la plaza entera.
  - **`chof`**: las copias, ¡CHOF!, una detrás de otra.
  - **`aplauso`**: los de verdad salen de sus cajas.
  - **`haz`**: la luz otra vez.
  - **`otra`**: de los folios secos se levantan copias nuevas, más que antes.
  - «Pues busca a otro expulsado».
- **`sceneBarDN`** (E, `DNBAR`). El bar (`barMQ`): Tequila secando un vaso, el alcalde y Ramiro en sus taburetes. Tequila narra.
  - **`entra`**: la Copia, con el vaso del clavel (en color), chorreando.
  - **`papel`**: inserto `fichaPantDN`.
  - **`vaso`**: Tequila le desliza un vaso; ella lo para…
  - **`devuelve`**: …y lo devuelve deslizándolo.
  - **`rosa`**: entran Rosa y la Tetera.
  - **`juguete`**: la Tetera pone la copiadora de juguete delante del espejo de bolsillo, en la barra: ¡se atasca!
  - **`mira`**: todos miran a la Copia.
  - «Yo me atasco».
- **`sceneTejadoDN`** (F, `DNREJ`).
  - **`siete`**: el siete por dentro, con Ramiro y la Copia sentados (el clavel en sus rodillas): «¿Por qué me ayudas?»…
  - **`arco`**: el arco pita dos veces; Blas les abre.
  - **`tejado`**: el Gran Escáner encendido, la Reserva en la consola y el porcentaje en la consola y por la megafonía.
  - **`patada`**: Ramiro le da una patada a la consola y la Reserva se la devuelve: Ramiro, al suelo.
  - **`frente`**: la Copia delante de la Reserva; las dos se copian y se quedan quietas.
  - **`espejo`**: Ramiro saca el espejo de bolsillo.
  - **`mira`**: la Copia se mira y se atasca (`atascoDN`); la Reserva se queda en blanco (`reservaDN` `blanco`); el escáner se para en el 99 %.
  - **`folios`**: en Almagre, las copias grises se quedan en blanco y caen como folios (`foliosDN`), y las cajas se abren. Lo narra Tequila.
- **`sceneYaDN`** (F, `DNYA`). El tejado, después; la Copia atascada.
  - **`tapa`**: Ramiro tapa el espejo con su sombrero (`sombreroEspejoDN`).
  - **`vuelve`**: la Copia se queda quieta.
  - «...Cuac.» «Casi.»
- **`sceneEpilogoDN`** (G, `DNEPI`). La planta 100, viernes, en gris (`cienMT`).
  - La Copia en su mesa con el clavel y el agave (en color); la Reserva, una cartulina blanca en la bandeja.
  - **`tacha`**: inserto `ordenPantDN` con la firma en blanco, la tachadura y «LAS TORRIJAS».
  - **`firma`**: la firma nueva.
  - «Es una receta».
  - **`ventanal`**: la lluvia.
- **`sceneCartelDN`** (G, `DNCAR`, 12 s). La fachada del bar de noche (`plazaMQ` con el local en `neon`). El neón cambia a «RAMIRO LAGOS VOLVERÁ» y debajo, pequeño, «(con copia)». Abajo, «DR. NO CONSTA · ALMAGRE STUDIOS».

## Cómo probar un módulo solo
```bash
python build.py --tag a
DN_TAG=a node pruebas/probar.js dist/mi_prueba.js prefijo 0 1.5 3   # window.__prueba = function (t) { … } → dist/capturas/prefijo_*.png
python ../herramientas/capturas.py dist/dr-no-consta-a.html dist/capturas/a 12 30.5 44
DN_TAG=a DN_DESDE=100 DN_HASTA=150 node pruebas/barrido.js .5
DN_TAG=c node pruebas/audio.js
```
Si `build.py` falla por un archivo que no es tuyo, espera un minuto y reintenta; no arregles archivos ajenos.

## Notas de la primera tanda (léelas antes de escribir tu escena)
Todo lo de abajo ya está en `src/` y construye. Las cabeceras de cada archivo traen las firmas con ejemplos: **léelas**. Las hojas de prueba de cada agente están en `dist/capturas/` (`a_*`, `b_*`, `h_*`, `d_hoja_*`); míralas para saber cómo se ven las cosas.

### A · `src/10_copias.js`
- **`reservaDN(put_, t, x, z, o)`**: `copiaMT` con todas sus opciones (`anda`, `fase`, `rot`, `dx`, `y`, `pose`/`poseDe`, `empuja`, `tumba`…); **mira a la izquierda por defecto**; nunca lleva clavel. `devuelve` 0…1 (la barra de escáner, con `pose`/`poseDe`), `sello: t0` (golpe de canto: pega en t0 + .45; `selloAlc` 34 cm), **`blanco` 0…1** (franjas y temblor hasta .3, destello en .3, cartulina blanca desde .38; con `tumba: 1`, tumbada en la bandeja), `firma` 0…1. Devuelve lo de `copiaMT` + `{ boli, selloEn }`; marca `posMark('reserva')`. Ej.: `reservaDN(put_, t, x, z, { blanco: seg(t, DNREJ.mira, DNREJ.mira + 1.2) })`. **Ojo:** bajo el gris de Rejilla el sello violeta sale gris (se distingue por la banda oscura con letras blancas).
- **`grisDN(put_, t, id, f, x, z, o)`**: `carmen`, `rosa`, `teo`, `anselmo`, `prospero` (con `{ sash: true }`) y `'ramiro'`. Opciones de `vecTP` (`flip`, `y`, `a`, `k`, `zs`, `shadow`, `dx`, `rot`, `after`). **`who`**: sin darlo no habla ni marca posición; **a la que habla, pásale `who: 'gris'`**. `nace: t0` (cae el folio .55 s y se levanta .8 s; antes de t0 no se dibuja), `moja: t0` (en 1 s, folio arrugado y mojado), `blanco: t0` (blanco .35 s, se dobla .2 s, cae 1.7 s, queda en el suelo), `lleva: 'caja'` (+ `cajaO: { tiembla }`), `plastifica` 0…1 (+ `plastAlto`). Devuelve `{ x, y, cabeza, mano, folio, estado }`.
- **`atascoDN(put_, t, x, z, o)`**: en lugar de `copiaMT`, con sus opciones; `t0` (crece el pasillo), `dur`, **`u` 0…1** (de lleno a nada al tapar el espejo), `n`, `letrero: false`, `arrugados: false`, `hacia: [dx, dy]`. **`capa: 'color'`** repinta solo el clavel y el letrero rojo: llámala otra vez en `color` con el clavel. Ej.: `atascoDN(put_, t, ...DNV.TEJADO.copia, { t0: DNREJ.mira, clavel: 1 })`.
- La voz de la Reserva y su retrato (`ELENCO.reserva`) ya están; no los toques.

### B · `src/20_sitios.js`
- **`hazCieloDN(t, u, o)`** (después del decorado y antes de `postFx`): `u` 0…1 (fuera de pantalla en los dos extremos), `ancho` (260; **en planos cerrados pasa `ancho: 120`**), `dir`, `zRef`… Devuelve `{ x, sx, ancho, pasa(x, z) }`: `pasa` < 0 si aún no ha llegado (para levantar cada copia gris cuando le pasa la luz).
- **`fuenteTopeDN(t, put_, o)`** dentro de los `items` de `plazaMQ`: `abre: t0` (la rueda gira 1 s, la columna sube ~1,1 s, el abanico llega al suelo hacia t0 + 2, el agua cubre la plaza hacia t0 + 4), `fuerza`, `corta`, `radio`. Devuelve `{ llave: [-300, 74, 988], chorro, radio, k, mojaEn(x, z) }`: **`mojaEn` da el segundo en que el agua llega a ese punto: úsalo para el `moja` de cada copia gris**.
- **`tejadoDN(t, o)`**: `o.pct` (0…100), **`o.atasco: t0`** (se para en 99 % con sacudida; a los `o.pfff` (.6 s) ¡PFFFT!), `o.puerta` 0…1 (la caseta), `o.gris` (.9), `o.items`, **`o.color(put_, t)`** (pinta en el acto, por delante de lo gris: el clavel, la Copia en `capa: 'color'`). Devuelve `{ escaner, barra, consola, pantalla, puerta, reserva, copia, ramiro, pct, pfff, jam }`. Después: `postFx(t, TONO_DN.tejado); tejadoPostDN(t, { atasco })` (el ¡PFFFT! en pantalla).
- **`sieteDN(t, o)`**: el bus de *El mañana nunca muere* con lluvia y Rejilla gris por la ventanilla; `o.items`, `o.color`, `o.gris` (0: interior en color). Devuelve `{ ventanilla: [-54, 38, 460], pasillo: [-158, 38, 384], bote }`: Ramiro en `ventanilla` (`ramiroMQ` con `sentado: 1, y: 38 + R.bote`), la Copia en `pasillo`.
- **`arcoDN(t, o)`**: el vestíbulo en gris; `o.pita: [t…]` con `o.textos` (`['EXPULSADO', 'EXPULSADA']`). Devuelve `{ arco: [0, 0, 520], antes, despues, … }`. Después `postFx(t, TONO_DN.arco)`.
- **`foliosDN(t, t0, o)`** dentro de los items con `{ put_ }`: `n` (170), `dur` (8 s), `z0`/`z1`, `k`. **Si la cámara se mueve mientras caen, pasa `x0`/`x1` y `alto` fijos.**
- `TONO_DN.plaza | .tejado | .siete | .arco` para `postFx`. **Las cámaras probadas: `SITIOS_DN.cam.<nombre>` (argumentos de `cEnc`) o `SITIOS_DN.enc(nombre)`**: plaza `plaza`, `puesto`, `grupo`, **`fuente`** (el mejor plano de la fuente a tope), `fuenteCerca`, `llave` (Rosa junto a la rueda); bar **`barRosa`** (Rosa y la Tetera entran: con las de `BAR_MQ.cam` quedan fuera); tejado `tejado`, `tejadoAncho`, **`tejadoMedio`** (Ramiro, consola, Reserva y Copia), `consola`, `escaner`, `puerta`; siete `siete`, `sieteDos`, `sieteTrio`, `sieteVentana`, `sieteRamiro`, `sieteCopia`; arco `vestibulo`, `arco`, `arcoCerca`.
- **`DNV` ya está corregido** con lo que B midió desde cámara (la llave de la fuente: Rosa en (−360, 950), la rueda en (−300, 74, 976); la Reserva en el tejado en (−268, 628); la puerta de la caseta en (−910, 620)…).

### H · `src/25_cosas.js`
- **`ordenPantDN(t, o)`** (después de `postFx`): `t0` (entra en .3 s), `velo`, `firmada`, **`blanca` 0…1** (que dure al menos 1 s), **`tacha`** (un instante o `{ t0, dur }`), **`escribe: [tA, tB]`** («COPIAR ALMAGRE:» en tA, «LAS TORRIJAS» en tB; sin darlo va sola detrás de `tacha`), **`firma2`** (un instante o `{ t0, dur, txt, sello }`). Ej. epílogo: `ordenPantDN(t, { t0: S.tacha - .6, velo: .5, blanca: 1, tacha: S.tacha, escribe: [S.tacha + 1, S.torrijas], firma2: S.firma })`. `ordenMesaDN(x, y, z, o)`: la misma, tumbada en la mesa (`cienMT(t, { orden: false })`).
- **`fichaPantDN(t, o)`**: `sello: t0` (el EXPULSADA cae). Ej.: `fichaPantDN(t, { t0: S.sello - .5, sello: S.sello + .3, velo: .5 })`.
- `folioDN`, **`cajaArchivoDN(t, x, y, z, o)`** (`dentro`, `abre: t0`, `cierra: t0`; ordénala por `z − 26·k`; quien sale lo pinta la escena desde `R.boca`), `clavelesPlastDN` (`plastifica: t0`, `cubo: true`; **desde `PLAZA_MT.cam.carmen` el cubo rojo de delante los tapa: ponlos delante o en la mano de la copia gris**), **`sombreroEspejoDN(x, y, z, o)`** (`tapa: t0`, `de: [x, y, z]`: la fedora baja y se posa sobre el espejo), `tamponDN`.

---
# SEGUNDA VERSIÓN (la que manda ahora): el final de temporada con pelea
El director pidió más acción: que Ramiro y la Copia peleen juntos en Almagre, que intenten llevarse a Rosa en un camión («Con Rosa, no»), toque de queda y refugio en la bóveda de A.L.M.A., que en Rejilla la copiadora fabrique enemigos, que **los becarios se rebelen y peleen con Ramiro**, y que Rejilla se quede sola (sin proyectos, sin plantilla, sin presupuesto). La Copia se viene a vivir a Almagre. Es el **final de la segunda temporada**. Un solo episodio largo: **8:49**, 14 escenas, 114 líneas.

**Lo que se mantiene de la primera versión** (ya está hecho y funciona): `10_copias.js` (A), `20_sitios.js` (B), `25_cosas.js` (H), y las escenas `scenePrologoDN` y `sceneTitulosDN` (D), y `sceneYaDN` (F). Lo demás se rehace o se adapta. **Lee `dialogos.py` y `src/07_dialogos.js` de nuevo: los tiempos y las marcas han cambiado.** Lee también `GUION.md` (las escenas nuevas).

## Las escenas nuevas (montaje en `src/70_pelicula.js`)
| Marca | Función | Archivo | Agente |
|---|---|---|---|
| `DNPRO` | `scenePrologoDN` | `50_inicio.js` | (hecha) |
| `DNTTL` | `sceneTitulosDN` | `50_inicio.js` | (hecha) |
| `DNEST` | `sceneEstanqueDN` | `50_inicio.js` | D2 |
| `DNOCHO` | `sceneOchoDN` (se rehace: la pelea en la plaza) | `50_inicio.js` | D2 |
| `DNCAMION` | `sceneCamionDN` | `52_bar.js` | E2 |
| `DNFUENTE` | `sceneFuenteDN` (se adapta: acaba en el toque de queda) | `52_bar.js` | E2 |
| `DNBOVEDA` | `sceneBovedaDN` (sale del club de la primera versión) | `53_boveda.js` | F2 |
| `DNREJ` | `sceneRejillaDN` (el siete y la pelea en el vestíbulo) | `53_rejilla.js` | G2 |
| `DNBECAS` | `sceneBecariosDN` (la rebelión) | `53_rejilla.js` | G2 |
| `DNTEJ` | `sceneTejadoDN` (se adapta: solo el tejado, con los becarios) | `54_tejado.js` | H2 |
| `DNYA` | `sceneYaDN` (se adapta a las marcas nuevas; los becarios en el tejado) | `54_tejado.js` | H2 |
| `DNSALIDA` | `sceneSalidaDN` | `56_final.js` | I2 |
| `DNEPI` | `sceneEpilogoDN` (se rehace: la imprenta, el bar, Rejilla vacía) | `56_final.js` | I2 |
| `DNCAR` | `sceneCartelDN` (+ «FIN DE LA SEGUNDA TEMPORADA») | `56_final.js` | I2 |

## Módulos nuevos
- **`src/12_pelea.js` (P) · el kit de la pelea y de las multitudes.** `peleaDN`: ayudas para coreografiar cuac-fu en el tiempo (Ramiro con sus poses de duelo de *Operación Tóner*/*Desde Rejilla*: guardia, patada, patada voladora, puñetazo, caída, levantarse; la Copia que **devuelve** el golpe a la vez con su pose impresa: patadas dobles); los golpes que reciben las copias grises (salen despedidas, giran y caen; se arrugan como un folio); onomatopeyas (¡PAF!, ¡ZAS!, ¡CHOF!, ¡PLAF!); `copiaAtaqueDN` (Ramiros grises de ataque, que pelean con las mismas poses); **`becariosDN`** (la multitud de becarios de Rejilla: muchos, en filas, en escaleras y pasarelas; con caja de cartón, con paraguas, mirando, murmurando, lanzando aviones, empujando); **`avionesDN`** (cientos de aviones de papel cruzando el aire); **`camionDN`** (el camión gris de Sinergia, «ARCHIVO GENERAL · REJILLA», con la caja de carga abierta llena de cajas de ARCHIVO; anda, derrapa, frena; la caja de ROSA MIJARES (ORIGINAL)).
- **`src/22_sitios2.js` (B2) · los decorados nuevos.** `estanqueDN` (el estanque del parque al amanecer con niebla: busca el que ya existe, en *Al servicio secreto del estanque* o *Las goteras son eternas*; Ramiro flota en él); `calleCamionDN` (la calle Almagre por donde huye el camión, con el suelo que corre: el decorado de la calle de *De molde* o *Entre el vapor y el bit*, sin tráfico); **`bovedaAlmaDN`** (el refugio de A.L.M.A., bajo tierra: busca el búnker de A.L.M.A. de *Las goteras son eternas* o lo que haya; si no, hormigón, compuerta redonda de acero, literas, mantas, bombillas en jaula; los vecinos apiñados); **`vestibuloBecasDN`** (el vestíbulo de la Torre de Rejilla con el arco, ahora con escaleras y pasarelas a varios pisos llenas de becarios, y ventanas plastificadas a las que se les puede levantar la esquina: `esquina` 0…1 y la lluvia que entra); `salidaRejillaDN` (la calle de Rejilla de la Torre a la parada del siete, bajo la lluvia, con la fila de becarios; la Torre apagándose planta a planta); `imprentaDN` (la calle de la imprenta de Almagre, la moderna de *De molde*, con bajos vacíos que se van ocupando).

Firmas: cada agente las fija y las documenta en la cabecera de su archivo y en su informe. Las reglas de siempre (nunca `ctx.filter` por cuadro, todo función de `t`, nombres con sufijo DN buscados con `grep -rn` antes de declararlos, lo de otros con guarda y reserva, un navegador a la vez, no ejecutar `dialogos.py`).

## El tono de la segunda versión
Acción de verdad, divertida y legible: los golpes se ven (pose clara, impacto con onomatopeya, el que recibe sale volando), la cámara sigue la pelea con planos medios y algún general para la escala; las copias grises caen a montones pero nunca hay sangre ni daño real (se arrugan, se mojan, se quedan en blanco). **Ramiro y la Copia pelean juntos**: cuando él da una patada, ella devuelve la misma a la vez (es su naturaleza: devuelve). La rebelión de los becarios es el clímax emocional antes del tejado: tres mil cajas de cartón que dejan de obedecer. La lluvia de Rejilla, que siempre fue el problema, es lo que gana: las copias grises son de papel.
