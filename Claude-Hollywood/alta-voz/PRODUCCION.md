# Alta voz · contrato de producción

La película que cierra la segunda temporada. El guion está en `GUION.md` y el guion hablado, con los tiempos, en `dialogos.py` → `src/07_dialogos.js`. **Léete los dos antes de escribir una línea.** Prioridad del director: **calidad y emoción**. Que sea de verdad una película: detalles, planos pensados, gente que reacciona, luz que cuenta la hora.

## Reglas de la casa (no se negocian)
- **Busca cada nombre con grep en todo `Claude-Hollywood/` antes de declararlo.** Los módulos se concatenan (229) y `build.py` falla si un nombre se repite. Todo lo tuyo lleva el sufijo **`AV`** y, si es un ayudante privado, además el prefijo de tu módulo (`kit…AV`, `pro…AV`, `pla…AV`…).
- **Nunca `ctx.filter` en cada cuadro.** Desenfoca, pasa a gris o tiñe una vez en la carga (en `LOAD_AV`) y cachea.
- **Todo es función de `t`.** Nada de estado entre cuadros. Se tiene que poder saltar a cualquier segundo (`?t=SEG`, `__seek`).
- **`dialogos.py` es mío.** No lo ejecutes ni lo edites, y no toques `src/07_dialogos.js`. Si necesitas una marca o una pausa distinta, pídemela en tu informe.
- **Solo tocas tus archivos.** Si `build.py` falla por un archivo que no es tuyo, espera un minuto y reintenta; no arregles archivos ajenos. Si necesitas añadir un módulo de otra película, añádelo a `EXTRA` en `build.py` (un archivo cada vez, comprobando que el build pasa) y dilo en tu informe.
- **Un navegador a la vez por agente** (la máquina tiene 15 GB y somos varios).
- **No hagas commits** ni ejecutes `sync.py`.

## Cómo está montada
- `build.py` = la cadena de *Dr. No Consta* (+ *Dr. No Consta* entera, menos su montaje, como biblioteca: su guion entra como `DLG_DN`) + `EXTRA` + `src/`.
- `src/70_pelicula.js` es el montaje (`ESCENAS_AV`): cada escena es una función `sceneXxxAV(t)`. **Si tu función no existe todavía, la película pinta una tarjeta negra con el nombre**; así cada módulo se prueba solo.
- **Los diálogos van con el estándar nuevo: `bocPrep`/`bocDraw`** (`escenarios/src/17_bocadillos.js`, y la guía «Bocadillos con carácter» en `ESCENARIOS.md`). Cada personaje tiene su bocadillo. El bocadillo va abajo o arriba según `POS[who]`: pon en `POS[who]` la y en pantalla de la cabeza de quien habla (si está en la mitad de abajo, el bocadillo sube).
- **La Copia 3 no tiene bocadillo.** Su «Cuec» se escribe sobre el plano, en letra de tóner, en las marcas `cuec3` y `cuecGris` (`kitCuecAV`, del kit).
- Las cargas de esta película van en **`LOAD_AV`** (un `const LOAD_AV = []` lo declara `src/05_base.js`; tú haces `LOAD_AV.push(['Pintando…', () => {…}])`).
- Los tiempos: cada escena es un objeto `AVxxx = { A, END, marcas }` (en `src/07_dialogos.js`). Una marca de línea `k` da su comienzo y `kE` su cierre. Las pausas con nombre (`P(4, 'barrido')`) son marcas donde empieza esa acción.

## Ya hecho, para reutilizar (búscalo y léelo antes de escribir el tuyo)
- **Cámara:** `camSet`, `cEnc(x, z, ps, yc, sy, cz, cy)` (encuadre de frente; `sin-sustos/src/10_cosas.js:7`), `cEncXCB` (con desplazamiento lateral), `postFx`, `fadeTo`. Ejemplos de escenas bien rodadas: `dr-no-consta/src/50_inicio.js`, `53_boveda.js`, `53_rejilla.js`, `54_tejado.js`.
- **Personajes:** `pxDraw(id, f, x, y, z)`, `vecTP(put_, t, id, f, x, z, o)` (cualquier vecino), `ramiroMQ`, `copiaMT` (la Copia plastificada), `blasMT`, `tequilaMQ`, `alcaldeMQ`. Los ids de `ELENCO` y sus opciones están en `/tmp/claude-0/-home-user/1c2cd95b-d4f5-5f4f-8694-73650d7d8331/scratchpad/finalT2/biblia-almagre.md` y `biblia-sinergia.md` (léelos: son la biblia de la serie, con citas, aspecto y código de cada uno).
- **El kit de *Dr. No Consta*** (`dr-no-consta/src/`):
  - peleas por datos: `12_pelea.js` (`peleaGolpesDN`, `peleaDN`, `peleaDibujaDN`, `peleaFxDN`, `copiaAtaqueDN`, `onoDN`, `becariosDN`, `avionesDN`), el camión (`camionDN`, `camionPisoDN`);
  - copias grises de vecinos (`grisDN`: `nace`, `moja`, `blanco`, `lleva`), la luz del escáner en el cielo (`hazCieloDN`), la fuente a tope (`fuenteTopeDN`, con `mojaEn`);
  - sitios: `estanqueDN`, `calleCamionDN`, `bovedaAlmaDN`, `vestibuloBecasDN`, `tejadoDN`, `sieteDN`, `imprentaDN`; utilería: `cajaArchivoDN`, `foliosDN`, `ordenPantDN`.
  - **Se usan tal cual o con opciones nuevas. Si hay que cambiarlos, se envuelven en tu módulo; los archivos de `dr-no-consta/` no se tocan.**
- **Sitios de películas anteriores:** la plaza (`plazaMQ`, con su hora), el Bar Tequila (`barMQ`), la cocina de Brasa y Bruma (`drawCocina`), la planta 100 (`cienMT`), el vestíbulo de Sinergia (`vestibuloMN`), la sala de la Junta (`drawJunta`), el búnker (`drawBunkerGE`, en `goteras-eternas`: añádelo a `EXTRA` si lo usas), el Hotel Medialuna, Molienda, el muelle de Niebla (`capitan-niebla`). Lista completa con archivo y línea en `biblia-sinergia.md`, parte D3.
- **Música y sonido ya hechos:** ver `/tmp/claude-0/-home-user/1c2cd95b-d4f5-5f4f-8694-73650d7d8331/scratchpad/finalT2/musica.md`.

## Regla de las peleas (nota del director tras el bloque 1)
- **El papel se rompe.** Los Ramiros grises y los vecinos grises son de papel, sin plastificar: **Ramiro les gana con facilidad**, porque es más fuerte que el papel. Cada buen golpe suyo **rasga** (¡RAS!: una tira que se desprende, una esquina que se va, un agujero), y en dos o tres golpes el gris se arruga o se deshace. Ellos casi no le aguantan ni le devuelven.
- **Lo que hacía resistente a la Copia era el plástico.** La Copia plastificada aguanta; las de papel no.
- **La Copia 3 no es más dura, es más rápida:** copia el golpe antes de que termine. Por eso la pelea final es difícil. Pero cuando la tocan, también se rasga.
- **Variedad.** No se repite el mismo golpe: canto o puño (¡PAF!), voladora (¡ZAS!), giro (¡PLAF!), **aletazo doble** (¡FLAP-FLAP!), **cabezazo** (¡TOC!), **barrido de pata**, **la fedora bumerán**, agarrar y **rasgar**. Nunca dos iguales seguidos, y cada pelea tiene al menos un gag (la reverencia copiada tarde, el gris que se queda con un trozo de sí mismo en la mano…).

## Reparto del bloque 1 (prólogo y acto I, 0:00–9:00)
| Agente | Archivo | Qué |
|---|---|---|
| **K** | `src/10_kit.js` | Los personajes y la utilería nuevos que comparten las escenas (abajo, las firmas) |
| **C** | `src/65_musica.js` | La música y el sonido de toda la película: la infraestructura (`filmEventsAV`, `filmAudioInitAV`, `filmBedsAV`, `lugarAV`, `SON_AV`), y este bloque entero, con sus remasters |
| **D1** | `src/50_prologo.js` | `sceneProAV` (AVPRO), `sceneTitulosAV` (AVTTL), `sceneMananaAV` (AVMAN) |
| **D2** | `src/52_plaza.js` | `sceneEstanqueAV` (AVEST), `scenePlazaAV` (AVPLZ) |
| **D3** | `src/54_camion.js` | `sceneCamionAV` (AVCAM) |

Lo común (`src/05_base.js`: `LOAD_AV`, `AVK` con los sitios acordados) lo escribo yo. Si necesitas un sitio común, dilo en tu informe.

## Contrato de las cosas nuevas (firmas)

### `src/10_kit.js` (K)
Todo con guarda en quien lo usa (`typeof kitX === 'function'`), y con un respaldo razonable.
- **`copia3AV(put_, t, x, z, o)`** — **la Copia 3**: la tercera copia de ataque del tejado de *Desde Rejilla*. Es un Ramiro de papel (no plastificado), gris oscuro, con tóner negro y duro y **las dobleces de haber estado arrugada** (una cuadrícula de pliegues que se ve). Anda como Ramiro pero a saltos, como un vídeo al que le faltan cuadros.
  - Opciones: `o.f` (la pose de `ELENCO.ramiro`: `spy`, `kick`, `chop`…), `o.flip`, `o.k` (escala), `o.anda` (t0 del paso a saltos), `o.firma` (con el boli en la mano), `o.arde` (0…1: se quema de dentro afuera por las dobleces; para el bloque 3), `o.luz`.
  - Debe leerse distinta de la Copia (que es una cartulina casi blanca plastificada, con COMPULSADA) y de Ramiro (en color): **más oscura, más dura, arrugada**.
- **`ramiroGrisAV(put_, t, x, z, o)`** — los **Ramiros grises de ataque**, hechos con la plantilla de la Copia 3 (más claros que ella y sin dobleces marcadas): para el camión y, en el bloque 3, el vestíbulo. Se pueden apoyar en `copiaAtaqueDN`. Opciones: las de pose, `o.moja` (t0: se deshace en tinta que corre, ¡CHOF!), `o.cae`.
- **`kitCuecAV(t, t0, x, y, z, o)`** — el «Cuec» de la Copia 3 escrito sobre el plano en **letra de tóner** (granulada, negra, que aparece como impresa de una pasada). `o.seco` para el de la Copia 3 (más duro que el de la Copia).
- **`leonRecuerdoAV(t, t0, o)`** — **el recuerdo que no es suyo**: un inserto a pantalla completa en el estilo del juego *Archivos de A.G.U.A.*, en píxel antiguo y paleta apagada, sepia y temblorosa: la fuente de la plaza, el **León del Caño** (el caño de latón con cara de león; su sprite es `leonCanvas` en `/home/user/AlmagreStudios-ArchivosdeAgua/archivos-agua/src/35_jefes.js:85`: pórtalo, no lo enlaces), un Ramiro novato y Severino con su farol, señalando **la llave de paso delante del pilón**. Entra y sale con un barrido de cinta. Dura de `AVPLZ.recuerdo` a `AVPLZ.acuerdoE`.
- **`nieblaAlarmaAV(put_, t, x, z, o)`** — **el Capitán Niebla tocando todo lo que robó a la vez**: el depósito de latón sobre el trípode (sprite `capitan`), iluminado, y colgados alrededor la campana del reloj del Ayuntamiento, el silbato de Tito, la cajita de música de Pipa, la campanilla del farolero, el timbre de Botones, la campanilla del pase de Brasa y Bruma y un timbre de bicicleta, cada uno vibrando con su ritmo; de la bocina, las ondas del BUUUOOO. `o.t0` (empieza), `o.k`.
- **`baronLanzaAV(put_, t, x, z, o)`** — **el Barón en su poste** (SECADOR PÚBLICO · GRATIS, junto a la fuente; sprite `secamanos`) con el chorro de aire caliente: `o.t0` (salta el sensor), `o.fuerza` (0…1). Y **`ramiroVuelaAV(put_, t, x, y, z, o)`**: Ramiro con **la gabardina hinchada como una vela**, en el aire, agitando las patas (`o.k`, `o.flip`).
- **`llavePasoAV(t, x, y, z, o)`** — **la llave de paso de latón delante del pilón**, para el plano corto: `o.gira` (0…1, la vuelta entera) y la Copia agachada delante (`o.copia`).
- **`camionDestruAV(t, x, z, o)`** — el camión de *Dr. No Consta* (`camionDN`) con lo que cambia aquí: en la puerta de atrás, debajo de ARCHIVO GENERAL · REJILLA, **en letra pequeña: DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS** (para el inserto, `camionPuertaAV(t, o)`: la puerta a pantalla completa, con la letra pequeña que se lee); y en la cabina, **Titular y Portada** (`titular`, `portada`) conduciendo. `o.tarjetas` (t0: dejan sus tarjetas de Sinergia en el salpicadero).
- **`vozBocinaAV(t, x, y, z, o)`** — la bocina de megafonía (`bocinaMN`) con lo que dice la voz: el piloto, las ondas cuando habla, `o.habla` (lee `DLG`: suena si una línea de `megafonia` está en curso).

### `src/65_musica.js` (C)
- `filmEventsAV()`, `filmAudioInitAV()`, `filmBedsAV(t, n)`, `lugarAV(t)` y **`SON_AV`**, una tabla por escena con los instantes que la imagen necesita (golpes, ¡CHOF!, campanas, motor…), **publicada pronto** y documentada en un comentario encima, para que las escenas la lean con guarda y respaldo.
- **Cada personaje con su tema, remasterizado** (la melodía no se toca; el arreglo crece por capas y secciones; la utilería de cada uno es su percusión). Plan y fuentes en `musica.md`. Para este bloque:
  - el prólogo: el hilo musical de Sinergia que se va estropeando, y el órgano de la Junta;
  - la mañana: el desfile de motivos, uno por viñeta (Rosa, Teo y Valeria, Severino, Lola, Fermín, el Barón, el Conde, Beige, Tito, Paz…), cada uno 3–5 s y encadenados;
  - la plaza: el tema de Ramiro sinfónico; la alarma de Niebla con todo lo que suena; «Aire caliente» cuando vuela; **«Pasodoble del caño»** cuando la Copia abre la llave;
  - el camión: **LA PELEA GORDA**, primera parte, con los golpes en negras.
- Las peleas: como en *Dr. No Consta*, los golpes caen en la rejilla de la música de acción y se publican en `SON_AV.<escena>.golpes` (+ `golpesK`, `golpesCopia`…).
- **La voz** (la megafonía) suena como siempre (`megaVozMT`, `dingMN`), y **en Almagre por primera vez** (bloque 2) por los altavoces de feria y la radio.
- **Los bocadillos ya traen su timbre** (el tecleo de Ramiro, la chispa de Piloto…). No los dupliques.
- Mezcla: de −14 a −16 LUFS por capítulo, picos < 0,85, y **la voz sobresale +4 LU** sobre la música (la música se agacha bajo los diálogos). Mide con `pruebas/audio.js`.
- **Todo lo que no se puede oír, dilo:** el audio está medido, no escuchado.

### Las escenas (D1, D2, D3)
Ver `GUION.md` (escena a escena) y los comentarios de `dialogos.py` encima de cada escena (qué pasa en cada marca). Por escena:
- **`sceneProAV`** (D1). Rejilla, 5:59, en gris y frío. `negro` (siseo de cinta; el bocadillo de la voz en negro) → `torre`: **travelling de abajo arriba** por la Torre Sinergia vacía: `reloj` (el reloj de fichar del vestíbulo, ¡CLAC!) → `telefono` (planta 60, sala de la Junta vacía, el teléfono de baquelita suena y nadie lo coge) → `cajones` (el búnker, ARCHIVO GENERAL: cajones que se cierran solos; uno se abre y dentro está la figura de papel arrugada) → `figura` → `recorte` (en la pared, un recorte de El Eco con Ramiro) → `cien` (la planta 100: la Copia en su mesa con el clavel en su vaso, el agave y la orden sin firmar) → `ascensor` (sale la Copia 3) → `cuec`/`cuec3` → `anda` (a saltos hasta la mesa) → `firma` (arranca el boli de la Copia, el que lleva pegado con celo, y firma; inserto de la orden, `ordenPantDN`) → «¿Por qué?» (las dos frente a frente) → `clavel` (la Copia coge el vaso del clavel; el agave se queda) → `sale` → `calle` (6:05, lluvia, el camión ARCHIVO GENERAL; Titular y Portada en la cabina) → `arranca` → `cajas` (una esquina plastificada se mete entre las cajas vacías: las etiquetas ROSA MIJARES (ORIGINAL), TEO CAZORLA (ORIGINAL), PIPA COPETE (ORIGINAL)…).
- **`sceneTitulosAV`** (D1, 10,5 s). Negro. **La onda de una bocina se ordena en letras: ALTA VOZ** (letras grandes, de pantalla LED que se encienden en barrido, o de onda de sonido que se congela en letra: elige lo más bello). Debajo, pequeño, «una película de Ramiro Lagos». La gota de la serie.
- **`sceneMananaAV`** (D1). **Lo que hay que perder.** Almagre, 7:30, sol de mañana. Montaje de viñetas, cada una un plano pensado, con su gente moviéndose (nada de maniquíes): `persiana` (Tequila sube la del bar) · `cocina` (Brasa y Bruma: Rosa y Piloto en su ventanita del horno; Teo entra corriendo) · `molienda` (Valeria; Fermín y Lina en la terraza: el cuarto café) · `plaza` (Severino en el pretil de la fuente, dando fe) · `baron` (en su poste; un patito mojado se queda quieto delante y no pasa nada) · `conde` (en su caño) · `beige` (ordena los helados de su carrito) · `hortensia` (con un arbolito en una maceta, mira el hueco del árbol quemado de la plaza) · `pipa` (con la mochila; Clemencia) · `ribera` (Tito: «¡Buenos días, río!») · `lola` (en antena, en su estudio de la plaza) · `hotel` (Paz teje; Artabán en el timbre del mostrador, con su bufanda: no contesta) · `calla` · `muelle` (el Capitán Niebla, quieto y oxidado, mira el pueblo). Tequila narra encima.
- **`sceneEstanqueAV`** (D2). 7:55: `flota` (Ramiro boca arriba) → `camion` (pasa por la carretera del parque) → `plof` → `rema` (la Copia flota como una tabla y rema con las esquinas) → el diálogo → `vaso` (levanta el vaso del clavel, intacto) → `mira` (hacia Rejilla) → `raya` (en el horizonte, una raya de luz blanca se enciende y se mueve) → «...Son las ocho.» Base: `estanqueDN`.
- **`scenePlazaAV`** (D2). La escena más grande del bloque: 8:00, la plaza.
  - `barrido` (`hazCieloDN` cruza la plaza; lo que toca se queda gris un instante) → `nacen` (de los folios que caen se levantan vecinos grises: `grisDN`) → `empujan` (los grises empujan a los originales hacia cajas de ARCHIVO) → `camion` (llega: suben Rosa, Teo, Lina, Pipa y Próspero, al que no le cabe la chistera).
  - `alarma` → `suena` (**`nieblaAlarmaAV`** en el muelle, y el sonido llega a la plaza) → «¡Evacuación!» (Beige con un megáfono de cono) → `caudal` (Caudal abre su puerta en la esquina: entran los vecinos por orden alfabético).
  - `pelea` → `paf` (Ramiro y la Copia llegan a la vez: golpe doble, con el kit de peleas) → «¿Me copias?» «Lo que hace él.» → `pelea2` (la pelea en la plaza: grises volando, folios) → `carmen` (una Carmen gris a por Pipa) → `chof` (la regadera) → `cano` (la Copia bajo el caño).
  - `cajaRosa` (la caja de Rosa sube al camión: «¡Ramiro!») → `arranca` → `corre` (Ramiro detrás, no llega) → «...Con Rosa, no.»
  - `baron` (Ramiro, sin aliento, se para delante del secamanos: nada) → `vuelta` (se da la vuelta para irse) → `fush` (**el sensor salta a toda potencia**: `baronLanzaAV`) → `vuela` (`ramiroVuelaAV` por encima de los tejados) con «¡No vuelo!» «¡Hoy sí!».
  - `mas` (el arco de luz vuelve a pasar: más grises) → `recuerdo` (**`leonRecuerdoAV`**) → «...No lo viví.» «...Me acuerdo.» → `llave` (**`llavePasoAV`**: la vuelta entera) → `revienta` (**la fuente a tope barre la plaza**: `fuenteTopeDN`, los grises se deshacen en cadena, ¡CHOF!) → Severino empapado.
- **`sceneCamionAV`** (D3). La carretera de Rejilla, 8:12. Base: `calleCamionDN` y `camionDN`/`camionDestruAV`. `cae` (Ramiro cae sobre la caja del camión en marcha) → `gris` (le espera un **Ramiro gris de ataque**, `ramiroGrisAV`) → `pelea`/`pelea2` (entre las cajas; el gris le devuelve cada golpe una negra después; `cuecGris`) → `charco` (lo tira a un charco: ¡CHOF!) → `cajas` → `fermin` (temblando, abre las demás) → `salen` (Teo, Lina, Pipa, Próspero con la chistera aplastada) → `ultima` (Rosa: «Llegas tarde.» «Llego.») → `puerta` → `letra` (**inserto: DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS**; la música se para) → «Esto no es copiar, Ramiro. Es matar.» → `cabina` → «Freno de mano.» → `derrape` (se para a un palmo del puente de la Ribera) → `silencio` → `tarjetas` → `ala` (Ramiro le tiende el ala a Rosa; ella la coge) → «No. ...Pero estoy.»

## Cómo probar
```bash
python build.py --tag k1                                      # tu construcción, con tu etiqueta
AV_TAG=k1 node pruebas/probar.js dist/mi_prueba.js pre 0 1.5 3   # window.__prueba = function (t) {…} → dist/capturas/pre_*.png
AV_TAG=k1 AV_DESDE=285 AV_HASTA=441 node pruebas/barrido.js .5 300 306   # barrido de errores de tu tramo y reproducción seguida
AV_TAG=c node pruebas/audio.js                                # la música (C)
```
**Hojas de contacto** de tu tramo (cada 1 s en las acciones, cada 2 s en lo demás) en `dist/capturas/<tu letra>_hoja_*.jpg`, y **revísalas tú** antes de entregar: legibilidad de cada bocadillo, personajes cortados o que flotan, planos lavados u oscuros, continuidad entre planos.

## Al entregar (tu informe)
- Qué hiciste, plano a plano.
- Qué usas de otros (con guarda) y qué publicas para otros.
- Errores del barrido (deben ser 0) y ms por cuadro.
- Las rutas de tus hojas.
- **Lo flojo, con honestidad.**

---

## Bloque 2 (acto II, 9:00–14:15): la bóveda, la voz, el expediente, el espejo, Piloto
Los tiempos: `AVBOV` (540,5–580,6), `AVVOZ` (580,6–662,0), `AVEXP` (662,0–701,5), `AVESP` (701,5–792,0), `AVPIL` (792,0–854,9). Qué pasa en cada marca: los comentarios de `dialogos.py`. **El tono:** tensión, miedo de verdad e incertidumbre. Por primera vez la voz habla en Almagre. Que se sienta que les va la vida.

| Agente | Archivo | Qué |
|---|---|---|
| **K** | `src/10_kit.js` (sigue) | Lo nuevo que comparten las escenas del acto II (abajo) |
| **C** | `src/65_musica.js` (sigue) | La música y el sonido del acto II, con sus remasters |
| **E1** | `src/56_boveda.js` | `sceneBovedaAV` (AVBOV), `sceneVozAV` (AVVOZ), `sceneExpedienteAV` (AVEXP): las tres en la bóveda |
| **E2** | `src/58_espejo.js` | `sceneEspejoAV` (AVESP) |
| **E3** | `src/60_piloto.js` | `scenePilotoAV` (AVPIL) |

### K · lo nuevo del acto II
- **`altavozFeriaAV(t, x, y, z, o)`**: los altavoces de feria de la plaza (`corAltavozRR`) cuando habla la voz: vibran y su luz pasa a fría.
- **`radioLolaAV(put_, t, x, z, o)`**: la radio de Lola en la bóveda, que chisporrotea (`o.voz`: la voz entra por ella), y Lola arrancando el micro (`o.arranca`) y poniendo su música a tope (`o.musica`).
- **`clavijaRojaAV(put_, t, x, z, o)`**: Doña Clavija con todas las clavijas encendidas en rojo a la vez (`o.t0`), y el teléfono de A.L.M.A. sonando.
- **`espejosAV(put_, t, x, z, o)`**: un espejo levantado por un vecino. `o.tipo`: el del bar (grande, de botellas), el de la barbería, la polvera de Paz, una cuchara de Valeria o el retrovisor del camión. `o.brilla`: el reflejo del barrido.
- **`duplexAtrasAV(put_, t, x, z, o)`**: Madame Dúplex dándose la vuelta despacio (`o.gira` 0…1) hasta su cara de atrás, BANDEJA 2, la que dice la verdad. Para el plano corto, culpable y más humana que nunca.
- **`pilotoFarolAV(t, x, y, z, o)`**: Piloto saltando de la ventanita del horno al farol de latón (`o.salta`), y la tapa de cristal de horno que pone la Tetera (`o.tapa`). Para el bloque 3, también el farol en la mano de Ramiro bajo la lluvia.
- **`corchoVozAV(t, x, y, z, o)`**: el corcho de A.L.M.A. con los expedientes de siempre (la isla, el Gran Secador, el Trineo Glaciar, la Planta 99, la presa, la celda 8, el Gran Sifón, el roscón), sus hilos rojos y **la tarjeta LA VOZ** que se clava en el centro (`o.clava`): **todos los hilos acaban en ella**, uno tras otro (`o.hilos` 0…1).

### Las escenas
- **`sceneBovedaAV`** (E1). **Dentro de Don Caudal**: la bóveda es él (canon: «Custodia»). Haz el interior: una bóveda de acero verde y oro (CAUDAL & HIJOS), con paredes de cajitas de depósito numeradas, la gran puerta redonda vista desde dentro con su mecanismo, bombillas y bancos. **Almagre entero**, apretado y con miedo:
  - Beige contando con su lista;
  - la Junta en sus catres, jugando al mus con Caudal, ahora callada;
  - Paz tejiendo con Artabán en el regazo;
  - la hermana de Ramiro (la de la floristería: una ánade hembra, parda, con delantal de florista; es su primera vez en pantalla) con los tres patitos;
  - Tequila repartiendo agua;
  - Fermín temblando.

  Pipa se acerca a Ramiro, que chorrea: «¿Va a haber mañana?» «...Todos los días.»
- **`sceneVozAV`** (E1). La radio de Lola chisporrotea, las clavijas de Clavija se ponen en rojo, suena el teléfono de A.L.M.A. y, por los altavoces de feria de la plaza, que se oyen desde dentro, **el ding-dong**.
  - Todos se quedan quietos: planos de caras. La voz nombra a cada uno y cada nombre es un plano de esa persona: Rosa, Teo, Pipa.
  - La Junta se pone de pie y confiesa lo del teléfono.
  - Los antiguos villanos se miran: el sobre de la isla, los cohetes, «una copia del sobre».
  - «Alguien lo abrió.»
  - Lola arranca el micro: «¡Esta es MI frecuencia!». Su música a tope ahoga la voz y la gente aplaude.
- **`sceneExpedienteAV`** (E1). El corcho bajado a la bóveda. Rosa clava LA VOZ y todos los hilos acaban en ella. Lina lee la lista de lo que han intentado y cada intento es un inserto rápido de su caso: secar, congelar, inundar, ahogar, quemar, burbujas, parar el tiempo, triturar. «...Esto no es un caso.» «Doy fe.» Sin matiz: es la primera vez.
- **`sceneEspejoAV`** (E2). La plaza a mediodía; por la carretera siguen llegando Ramiros grises de ataque y el barrido pasa por el cielo.
  - **Todo Almagre sale con un espejo** (`espejosAV`) y lo apunta al barrido y a la fila de grises. La marcha de A.L.M.A. sube: es el momento de esperanza.
  - La Copia, delante del espejo del bar: «Yo me atasco», y se atasca (`atascoDN` o lo que haga falta).
  - **Los grises siguen andando**: no se quedan en blanco y la música se corta. «¿Por qué no funciona?»
  - Dúplex da la vuelta (`duplexAtrasAV`) y confiesa. Es su escena: culpa, verdad, «...Lo siento».
  - Cierra con el plan: «Entonces se rompe», la tinta arde, «Calor. Algo que quemar. Y aire.», «En Rejilla llueve siempre.» Y Teo y Rosa miran hacia el horno.
- **`scenePilotoAV`** (E3). La cocina de Brasa y Bruma a oscuras, con solo la ventanita del horno; Teo, Rosa y Ramiro de pie delante.
  - **El corazón del acto II.** Piloto tiene miedo de no poder parar de quemar (lo fue: el Incendio).
  - Planos cortos, la luz de la llamita en las caras y silencios.
  - «Una llama no se gasta por encender otra.» «...¿Me traéis de vuelta?» «Te traigo yo. Tu horno es este.»
  - El salto al farol (`pilotoFarolAV`) y la tapa de la Tetera.
  - Teo: «Calor, Lagos. El plástico no lo aguanta.» Y la Copia, en la puerta, dice su primera frase propia: «...Yo voy.» Nadie dice nada.

