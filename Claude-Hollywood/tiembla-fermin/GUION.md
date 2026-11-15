# ¡Tiembla, Fermín! · Una noche en la Mansión Ulloa

Comedia de terror en Almagre, con el motor **Escenarios** (ver `../ESCENARIOS.md`). Modo **auto**: libertad creativa total.

**Fermín Arrieta**, un flan de caramelo que tiembla por todo, debe tres meses de alquiler. Una noche ve en la tele una oferta: **un millón de almadólares** a quien aguante una noche entera en la Mansión Ulloa, la casa abandonada de la colina. Dice «ni loco»… y acepta. Pasa la noche huyendo de tres fantasmas y de un piano con dientes. Se esconde, se las ingenia, atrapa a un fantasma con una aspiradora y se tira al agua del sótano para escapar. Al amanecer sale corriendo y no para.

- **Estilo de siempre:** mapas 3D en acuarela, personajes pixel de 8 bits, diálogos con bleeps en cajas estilo RPG, rótulos de hora y marcas ficticias. El sonido es 100 % sintetizado.
- **Lo nuevo:**
  - **Interiores de verdad desde fuera.** En los planos de la fachada, detrás de cada ventana se ve **la habitación real** donde pasa la acción, con sus muebles, su luz y quien esté dentro en ese instante, proyectada con la cámara del mundo y recortada al hueco. Es el método de `22_interiores.js` llevado al final: no hay un atlas genérico, cada sala es la misma que se recorre por dentro.
  - **La linterna.** La casa está a oscuras: un velo de noche con agujeros donde hay luz (la linterna de Fermín, las velas, la luna en el suelo, el brillo de los fantasmas). El haz revela el detalle pintado.
- **Duración prevista:** ≈ 7:10.

## Regla del mundo

**«De medianoche al amanecer. Si sale antes de las seis, no hay millón.»** Severino la dice en la puerta y el reloj de la torre la marca en cada escena. El final depende de ella: Fermín sale a las 6:00 en punto, pero no se para a cobrar.

## Elenco

| Personaje | Qué es | Voz (bleeps) |
|---|---|---|
| **Fermín Arrieta** | Flan de caramelo con bracitos. Cobarde, tembloroso, se le escurre el caramelo cuando se asusta. Lleva una linterna Kronotek. | 587 Hz, cuadrada; ánimo `miedo` (rápido y temblón) |
| **Severino Mansilla** | Reloj de bolsillo de oro, notario y presentador del concurso «Una noche, un millón». Paraguas negro y farol. | 294 Hz, triángulo |
| **Doña Rosaura Ulloa** | Fantasma alta con collar de perlas y velo. Tararea el vals de la familia. | 330 Hz, triángulo, ánimo `fantasma` |
| **Don Evaristo Ulloa** | Fantasma con chistera, monóculo y bigote. Lee el periódico junto a la chimenea apagada. | 220 Hz, pulso, ánimo `fantasma` |
| **Pituca Ulloa** | Fantasmita con lazo y coletas. Juega con canicas y se ríe. | 880 Hz, cuadrada |
| **El piano** | Piano de cola Bösendorfer… perdón, **Ulloa & Hijos 1887**. Despierta con una nota: la tapa es una mandíbula y las teclas, dientes. | acordes desafinados |

## La mansión (planta, en cm)

Fachada Segundo Imperio de 33 m: cuerpo central con pórtico, ventanal en arco y **torre con reloj**, y dos alas de 12 m con cuatro ventanas por piso. Cubierta abuhardillada con buhardillas, chimeneas y crestería de hierro.

| Sala | Dónde | Medidas | Lo que tiene |
|---|---|---|---|
| Vestíbulo | centro, doble altura | 900 × 900 × 820 | escalera imperial, araña de cristal, retratos, reloj de pie, muebles con sábanas, alfombra roja, ajedrez de mármol |
| Biblioteca | planta baja, izquierda | 1200 × 900 × 420 | estanterías hasta el techo con escalera de biblioteca, chimenea, butacas Chesterfield, globo terráqueo, cortinas de terciopelo, escritorio |
| Comedor | planta baja, derecha | 1200 × 900 × 420 | mesa larga con banquete polvoriento, candelabros, aparador con vajilla, araña, papel pintado de damasco |
| Salón de música | primer piso, izquierda | 1200 × 900 × 380 | piano de cola, arpa, atriles, sillas doradas, espejos, partituras por el suelo |
| Galería de retratos | primer piso, derecha (1ª mitad) | 600 × 900 × 380 | retratos cuyos ojos siguen, armadura, armario con la aspiradora Torbellino, alfombra larga |
| Alcoba | primer piso, derecha (2ª mitad) | 600 × 900 × 380 | cama con dosel, tocador con espejo, baúl, mecedora, muñecas |
| Cuarto de Pituca | torre | 500 × 500 × 320 | ventana redonda, caballito de madera, casa de muñecas, canicas |
| Sótano | bajo todo, inundado | 1600 × 1000 × 300 | bóvedas de piedra, toneles, botelleros, caldera, agua negra que refleja, escalera de piedra, respiraderos con reja a la calle |

## Guion por tiempos

| s | Escena | Qué pasa | Sonido |
|---|---|---|---|
| 0–58 | **1. Casa de Fermín** «22:41 · Calle Almagre, 4.º B» | Lluvia en la ventana. Fermín, envuelto en una manta, ve una de miedo; con el susto se esconde detrás del cojín. Sobre la mesa, el aviso del casero (inserto): «Debe 3 meses. Plazo: el viernes». El anuncio interrumpe la película: Severino en la tele, «¿Valiente? Una noche en la Mansión Ulloa. Aguante hasta el amanecer y gane UN MILLÓN DE ALMADÓLARES». «¿Un millón? Ni loco. ¡Ni-lo-co!» Mira el aviso. Mira la tele. Tiembla. Coge el teléfono. | lluvia, la tele, jingle del concurso, tema nervioso de Fermín |
| 52–58 | **¡PUM!** | Rótulo gigante, trueno y corte. | trueno |
| 58–118 | **2. La Mansión Ulloa** «23:58 · La colina de Ulloa» | Tormenta. Grúa desde la torre del reloj hasta la reja: relámpagos, murciélagos frente a la luna, hiedra, contraventanas sueltas. **Por las ventanas se ven las salas de verdad:** la biblioteca con el fuego apagado y Don Evaristo leyendo, el piano bajo su sábana, una fantasmita que cruza la galería, el agua del sótano por los respiraderos. Severino espera en la reja con paraguas y farol: dice las reglas y le da la llave. Fermín sube por el camino; la puerta se abre sola y se cierra de golpe. | lluvia, viento, truenos, verja, vals Ulloa en caja de música desafinada |
| 118–165 | **3. El vestíbulo** «00:00 · Mansión Ulloa» | Oscuridad total: solo el haz de la linterna. Las doce en el reloj de pie. Sábanas sobre los muebles, la araña que se mece, retratos. «Ho… ¿hola? Solo es una casa vieja. Normal.» Doña Rosaura baja la escalera tarareando: «¿Quién pisa mi alfombra?» «¡AAAAH!» | campanadas, crujidos, latido, vals tarareado |
| 165–215 | **4. La biblioteca** «00:47» | Fermín se esconde tras la cortina de terciopelo, que tiembla con él. Don Evaristo deja el periódico: «¿Un ratón? ¿Un flan?». **Ingenio:** Fermín se echa encima la sábana de una butaca y salta: «¡BUUUU!». El fantasma grita, se le cae el monóculo y huye atravesando la pared. «…¿Funcionó?» | reloj, fuego frío, grito de fantasma |
| 215–262 | **5. La galería de retratos** «02:15» | Los ojos de los retratos lo siguen. Pituca rueda canicas y se ríe. Fermín se mete en el armario y encuentra la **aspiradora Torbellino 3000**. «¡Te encontré!». **VRRRRR:** Pituca se estira como un chicle y se va por la boquilla; la bolsa se infla y brilla. «¡Ja! ¿Quién tiembla ahora?» | canicas, risitas, motor de aspiradora |
| 262–292 | **6. Persecución** «03:40» | Rosaura y Evaristo, furiosos: «¡Suelta a la niña!». En el comedor, Fermín corre por la mesa del banquete entre platos que saltan. En la alcoba se mete bajo la cama con dosel y los fantasmas pasan de largo. | tema de persecución chiptune en menor |
| 292–335 | **7. El salón de música** «05:20» | Luna por los ventanales. Fermín, agotado, se sienta en la banqueta con la bolsa brillando: «Cuarenta minutos. Solo cuarenta minutos más.» Quita la sábana: un piano de cola. Toca una nota para calmarse… y el piano le contesta con un acorde grave. La tapa se abre: **dientes**, dos ojos rojos. «…Bonito piano.» ¡CHOMP! | nota, eco, acorde desafinado, gruñido |
| 335–352 | **8. Huida** | El piano galopa sobre sus tres patas por la galería y baja la escalera del vestíbulo a saltos. Fermín se tira por la barandilla y entra por la puerta de servicio. | persecución, golpes, cuerdas que vibran |
| 352–392 | **9. El sótano** «05:52» | Bóvedas inundadas, toneles que flotan: no hay salida. El piano baja la escalera de piedra. «Los flanes… no saben nadar.» ¡CHOMP! Fermín **salta al agua** (cámara lenta). El piano resbala en el último peldaño y cae detrás: ola, burbujas, un acorde que se ahoga, *plink*. Silencio. Fermín asoma agarrado a un tonel. Por un respiradero entra la luz rosada del amanecer. | chapuzón, burbujas, acorde bajo el agua, gotas |
| 392–420 | **10. Amanecer** «06:00» | El cielo se abre. La torre da las seis. La reja del respiradero salta y Fermín sale empapado. Severino, con el cheque: «¡Las seis en punto! ¡Enhorabuena, el millón es…!». Fermín pasa de largo gritando «¡AAAAAAH!» y baja la colina sin parar. «…suyo.» La grúa se aleja: en las ventanas, los fantasmas dicen adiós; Pituca se escapa de la bolsa; por el respiradero asoma la tapa del piano echando burbujas. | campanadas, pájaros, grito que se aleja, vals en mayor |
| 420–432 | **Fin** | «¡Tiembla, Fermín!» · FIN · elenco | tema de Fermín completo |

## Música (todo sintetizado)

- **Vals Ulloa** (la familia de fantasmas): caja de música desafinada en la menor, 3/4 a 84. Doña Rosaura lo tararea.
- **Tema de Fermín**: chiptune nervioso en staccato, pulso 12 %, con un trémolo en las notas largas.
- **Persecución**: chiptune en re menor a 168 BPM con bajo en triángulo y batería de ruido.
- **El piano**: clústeres graves desafinados (FM de cuerda y martillo) y un gruñido de cuerdas que vibran.
- **Lechos**: lluvia, viento, truenos, el tictac del reloj, crujidos de madera, goteo en el sótano.
