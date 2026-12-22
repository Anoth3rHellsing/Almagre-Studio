# Fuera de cámara · cómo está hecha

Especial de Navidad de Ramiro Lagos (22:48). El guion por escenas está en `GUION.md`; el guion hablado, con los tiempos, en `dialogos.py` → `src/07_dialogos.js`. Va después de *Alta voz* y del especial de cruce con SKI.

**La idea.** En las películas de Pipa todo lo bueno pasa fuera de cámara. Cinco tomas en las que «no pasa nada» y una bola de Navidad en cada una, que lo refleja todo. La segunda mitad enseña el otro lado, y la mesa de Nochebuena se va a buscar a los dos que faltan. Regla de la película: **nada pasa fuera de cámara que no se vea después**.

## Construir y probar
```bash
python build.py                       # dist/fuera-de-camara.html (+ -artifact.html);  --tag v para una versión de prueba
python dialogos.py                    # rehace los tiempos (mueve todas las marcas: hay que volver a pasar las pruebas)
for r in "0 342" "342 684" "684 1026" "1026 1400"; do node pruebas/barrido.js 1 $r & done; wait     # errores, con todos los decorados (≈ 45 s)
for r in "0 340" "340 700" "700 1030" "1030 1400"; do node pruebas/sonoridad.js $r & done; wait     # LUFS, picos y bandas por tramos
node pruebas/audio.js 0 20            # dispara todos los eventos y mide un tramo (deja el WAV en pruebas/out/)
node pruebas/reproduccion.js          # la reproduce de verdad: botón, sonido, salto y pausa
node pruebas/capturas.js CARPETA plaza,calle nombre=t …   # fotogramas a 1080p
```
En la dirección: `?t=SEG` (modo prueba), `?solo=plaza,cocina` (carga solo esos decorados: 5 s en vez de 20) y `?ligero=1|2` (fuerza el modo ligero).

## Módulos (`src/`, sufijo `FC`)
| Módulo | Qué |
|---|---|
| `05`, `07` | base y el guion con sus marcas (`FCT1.cae`, `FCPUE.primera`…) |
| `20_horno.js` | **el horno**: los decorados son superficies con textura; las luces se hornean al cargar (sombra, rebote y brillo) en capas por luz, y cada escena las mezcla con pesos |
| `21`–`25` | actores con luz (el sprite de siempre, iluminado por píxel con lo que hay en su sitio), materias (madera, ladrillo, nieve…), revelado, utilería, y la bola espejo y la lata (la cámara de Tito) |
| `26_mesa.js` | la mesa larga con velas, platos y mantel |
| `31`–`37` | los decorados nuevos: cocina, plaza, comedor, estanque, calle, casita, cine |
| `50`–`59` | las escenas; `50_comun.js` tiene los ayudantes de plano y los fotogramas guardados |
| `60_musica.js` | la partitura: el tema de Ramiro, el vals de Rosa y Ramiro y uno nuevo, «La primera vela» |
| `61_efectos.js` | los efectos y los lechos. Lo de fuera de cámara suena a la derecha y tapado (`lejosFC`) |
| `99_pelicula.js` | el montaje, la carga y el modo ligero |

## Decisiones que conviene saber
- **Lo de fuera son funciones compartidas.** La caída de la escalera, el archivo que arde y SKI en el hielo se escriben una vez y se ven dos: como sonido y reflejo en la toma, y de frente en el otro lado. Las marcas son las mismas, así que no se pueden contradecir.
- **Mientras rueda la lata no hay música.** Se oye lo que pasa al lado.
- **La llama marca la partitura.** `prendeFC(x)` dice cuándo se enciende cada vela; cada tramo suma un instrumento y al llegar a todas sube de re a mi mayor.
- **Modo ligero.** Si al reproducir la mitad de 90 cuadros pasa de 42 ms, quita foco y grano y dibuja el suelo de dos en dos filas; si sigue lenta, baja la resolución. En capturas y exportando no actúa.
- **SKI es un secundario.** Entra por el anuncio de Ramiro, se sienta en la silla LIBRE y cobra «a la salida»: una foto en la que, por una vez, sale movido pero sale.

## Medidas de la entrega
1.369 instantes sin errores · 9.183 eventos de sonido sin errores · entre −19 y −12 LUFS por tramo, picos de 0,85 como mucho · 2,08 MB.
