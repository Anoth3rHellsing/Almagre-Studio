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
