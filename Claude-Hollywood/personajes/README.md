# Elenco pixel del mundo de Almagre

Todos los personajes de este mundo son **sprites de 8 bits nítidos** sobre escenarios en acuarela:

- contorno `K`;
- sin suavizado;
- escalan con la distancia en píxeles enteros;
- el mundo los ilumina, los sombrea y los refleja.

Al crear un personaje nuevo se le da un **nombre realista** al azar.

- `src/elenco.js` contiene:
  - `ELENCO`: una ficha por personaje con nombre, rol, película, voz de bleeps, paleta, cuadrícula, tamaño en cm por píxel y centro del pie;
  - `frame(o)`: arma un cuadro de animación;
  - `elencoCanvas(id, o)`: el cuadro en un lienzo, con caché;
  - `elencoFace(id, o)`: el retrato para las cajas de diálogo.
- **Opciones de cuadro comunes:** `legL/legR` (correr), `blink`, `sleep`, `happy`, `tired`, `wide` (sorpresa), `mouthO`, `flat`. Teo además tiene `clogs`, `top: 'cuaderno'` y `cup`.
- **Velas magas** (`velaDef`, `velaFrame`): `flame` (casa, `'oro'`, `'blanco'`, `'negro'`, `'off'`), `fk` (tamaño de la llama), `fl` (parpadeo 0–3), `smoke`, `thread` (el hilo rojo), `gold` (de oro), `ribbon` (la cinta verde), `mark` (la marca roja), `scarf`, `nino` (velita de cumpleaños); expresiones `sad`, `angry`, `hurt`, `smirk`, `lidded`, `tears`. `velaTip(id, f, k)` da la altura de la llama.
- `catalogo.html` es la galería. Se reconstruye con `python build.py`.

| Personaje | Qué es | Película |
|---|---|---|
| **Teo Cazorla** | Cazo de cobre con gorro de chef; el mango es su colita, con cinta roja. Jefe de partida en Brasa y Bruma. Voz 523 Hz, cuadrada. | Entre el Vapor y el Bit |
| **Valeria Ocampo** | Jarrita de leche de acero con delantal de Molienda; barista, trabaja de pie sobre el mostrador. Voz 698 Hz, triángulo. Tema propio con swing. | Entre el Vapor y el Bit |
| **Ramiro Lagos** | Ánade real del estanque del parque, con sus patitos. Solo dice «Cuac.». Voz 196 Hz, pulso. | Entre el Vapor y el Bit |
| **Rosa Mijares** | Pancito de masa madre con gorro; segunda de cocina. Voz 392 Hz, triángulo. | Entre el Vapor y el Bit |
| **Tito Mimbre** | Cestita de mimbre con asa, recién llegada a la Ribera. Lo que lleva dentro asoma por arriba (`fill`: ciruelas, pan, lana, tarro, todo); también `wet`, `mud`, `tears` y `scarf`. Voz 587 Hz, triángulo. | Algo que traer |
| **Don Tarifa** | Máquina expendedora de Sinergia: cristal con chucherías, ojos de LED, ranura y trampilla por boca, cuatro patitas cuadradas. `angry`, `laugh`, `talk`, `wet`, `broken` (FUERA DE SERVICIO), `empty`. Voz 110 Hz, cuadrada. | Algo que traer |
| **Candela Rojas** | Vela gruesa carmesí de la casa Brasa, con llama salvaje de tres lenguas. Salta antes de mirar. Voz propia de bleeps. | El Juramento Roto (Cine de Almagre) |
| **Lucio Velarde** | Cirio alto azul de Cobalto en un candelero de bronce, con la llama echada hacia atrás; quiere ser la Primera Llama. | El Juramento Roto (Cine de Almagre) |
| **Pábilo** | Velita marfil con el pábilo torcido; de Brasa pasa a Verdín y lleva la cinta verde de Ofelia. | El Juramento Roto (Cine de Almagre) |
| **Ofelia Lacre** | Vela de lacre verde con melena de cera platino y aros de plata; fría por fuera, cálida por dentro. | El Juramento Roto (Cine de Almagre) |
| **Doña Cirila Mayoral**, **los Apagadores** y `vela1`…`vela8` | La directora de la Academia Cirial, la guardia del Consejo de la Mecha y los alumnos. | El Juramento Roto (Cine de Almagre) |
| **Madame Dúplex** | Fotocopiadora de la planta 50 de Sinergia: a doble cara y con dos caras (`back`: la fría, con la etiqueta BANDEJA 2). Pestañas, labios rojos, sombrerito con redecilla, bandeja de originales y ruedas. `scan`, `print`, `jam` (atasco: folios por las ranuras y ojos en espiral), `laugh`, `angry`. Voz 392 Hz, triángulo. | Desde Rejilla con amor |
| **Lina** | La becaria 47: caja de cartón clarito con lazo rosa en la diadema y pajarita. Ojos con brillo (ya no es del todo corporativa). Voz 349 Hz, triángulo. | Desde Rejilla con amor |
| **Profesor Témpano** | Congelador industrial vertical de 1994: esmalte blanco con sombras azules, escarcha en la cabeza como cejas y bigote de carámbanos sobre un panel azul acero; puerta con tirador cromado, termómetro y placa. `talk`, `blow` (aliento de escarcha), `angry`, `sad`, `wide`, `open` (estantes iluminados y la tarta de 1994), `warm` 0…1 (se le derrite la escarcha y el termómetro se pone rojo). Voz 131 Hz, seno. | Al servicio secreto del estanque |
| **Cubito** | Cubito de hielo con patas, translúcido (alfa en la paleta), cejas de escarcha. `tie` (pajarita: el recepcionista), `ski` (esquís rojos), `legL`/`legR`, `talk`, `wide`, `happy`. Dicen «¡Clinc!». | Al servicio secreto del estanque |
| `pinguino`, `linaI`, `becarioA` y `scarf` | Ramiro disfrazado de pingüino (paleta negra y blanca, pajarita roja, sin fedora); Lina de invierno (gorro de lana con pompón y bufanda a rayas); el becario en albornoz; y la bufanda roja de Ramiro (`scarf`). | Al servicio secreto del estanque |
| Brote | maceta con audífonos | Lo-Fi Codes |
| Tetera | barista del carrito de café | Lo-Fi Codes |
| Aguada | tacita con boina (diseño de Nico) | Claude Hollywood 101 |

## Transeúntes (vecinos de Almagre)

Personajes de fondo generados por forma (`npcDef`): caminan por las aceras, hacen cola en Molienda y miran pasar a Teo.

| Personaje | Qué es |
|---|---|
| **Mateo Quiroga** | Taza de oficina con franja azul; siempre llega tarde a la parada. |
| **Inés Barragán** | Taza de cerámica verde; abre la floristería. |
| **Lucía Benavente** | Tostada; estudiante con prisa. |
| **Anselmo Requena** | Lata de conservas; jubilado que pasea al alba. |
| **Carmen Olaizola** | Cebolla morada; vende flores en la esquina. |
| **Iván Salcedo** | Botella de leche; repartidor madrugador. |
| **Nora Echeverría** | Lata de té con flores; maestra de primaria. |

