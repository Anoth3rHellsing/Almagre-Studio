# Las desventuras de SKI · 4 · Precio por kilo · textos para publicar

Un vídeo (el short) y cuatro miniaturas. Los MP4 y los PNG viven en `Claude-Hollywood/peliculas/ski/` (esa carpeta no se versiona):

| Qué | Archivo | Formato |
|---|---|---|
| El short | `ski-cap4-short.mp4` | 1080×1920 a 60 fps, 0:58 (93 MB) |
| Miniatura del capítulo · A (la recomendada) | `ski-cap4-miniatura-a-la-merma-es-usted.png` | 1280×720 |
| Miniatura del capítulo · B | `ski-cap4-miniatura-b-vuelva-usted-manana.png` | 1280×720 |
| Miniatura del capítulo · C | `ski-cap4-miniatura-c-eso-es-mucho.png` | 1280×720 |
| Miniatura del short | `ski-cap4-miniatura-short.png` | 1280×720 |

**El MP4 del capítulo no se ha exportado en esta vuelta** (se pidió solo el short, las miniaturas y los textos). Sale del Exportador (el programa de la release `exportador-v1.0`, o `exportador/motor.py`) con `dist/ski-cap4.html`, a 1080p y 60 fps.

**Cómo se rehacen** (el exportador necesita `pip install playwright` y, en la nube, `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap4.html ../../peliculas/ski/ski-cap4-precio-por-kilo.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap4-short.html ../../../peliculas/ski/ski-cap4-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`, se copian con su nombre a `peliculas/ski/`).

## El capítulo
**Título:** Precio por kilo | Las desventuras de SKI #4

**Descripción:**
> Grímr sigue eligiendo los mundos con el mismo criterio: peligro. Esta vez SKI cae en Bajamar, la capital administrativa del fondo del mar: una ciudad hundida donde todo se pesa, todo se sella y todo el mundo hace cola. 🌊
>
> Respira con una burbuja de cortesía que dura quince minutos. Y en la aduana, la báscula descubre que lleva encima una fortuna en éter. Mala noticia: en Bajamar eso no le hace rico. Le hace mercancía. Lote 31, subasta a las doce. ⚖️
>
> Para dejar de ser un lote hay que demostrar que uno es una persona. Con un impreso por triplicado, un pez globo que dice «Vuelva usted mañana» y un duelo a espada contra un pez espada. Mientras tanto, una babosa educadísima con chistera espera en primera fila. Compra éter. Paga al peso. «No se ofenda. La merma es usted.»
>
> El cuarto capítulo de la serie: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Aterrizaje
> 1:22 Bajamar
> 2:13 La báscula
> 3:46 La Recolectora
> 5:20 Vuelva usted mañana
> 6:28 Juicio por esgrima
> 7:54 La hora del desayuno
> 9:01 Persona
> 10:05 Lo que queda
> 10:47 El siguiente salto
> 11:29 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Precio por kilo, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, Bajamar, fondo del mar, ciudad submarina, burocracia, vuelva usted mañana, aduana, báscula, subasta, pez espada, duelo de esgrima, pez globo, pulpo, babosa, la Recolectora, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es «Se anota», con 16 s.)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Se leen a 160 px de ancho.
- **A · «Once mil sellos el kilo: la merma es usted.» (la recomendada):** SKI en su balda de decomisos, el tarro con su etiqueta y la Recolectora con los frascos dentro. Presenta a la villana nueva y lleva la frase del capítulo, sin destripar el duelo ni el final.
- **B · «Negociado 14: vuelva usted mañana.»:** el pez globo hinchado en su ventanilla, con Pliego en el mostrador. La que mejor se lee en pequeño y la más reconocible para quien haya hecho un trámite. La mejor candidata para la prueba A/B.
- **C · «Éter: 4,9 kilos. ¿Eso es mucho?»:** la báscula de la aduana con la aguja en la zona roja y SKI en el plato. La más floja como reclamo (SKI queda pequeño) y parecida a la del short.

## El short · `ski-cap4-short.mp4`
**Título:** «La merma es usted.» ¿Cuánto vales al peso? ⚖️ #shorts

**Qué es (0:58):**
- **0:00 · La báscula:** el rótulo «¿CUÁNTO VALES AL PESO?» puesto desde el primer cuadro, sobre SKI subiendo al plato. La aguja tiembla y salta, campana, luz roja y toda la cola se gira. «Éter. Cuatro kilos novecientos.»
- **0:12 · La tasación:** don Lenguado escribe un papel con muchos ceros. «¿Eso es mucho?» · «Con eso se compra Varadero. Con la ballena.» · «...¿Y entonces por qué soy pobre?»
- **0:23 · La merma:** la Recolectora lo examina. «Mano derecha, entera. Precioso trabajo. A precio de hoy, once mil sellos el kilo.» · «¿El kilo de mí?» · «El kilo de éter. Lo demás es merma.» · «¿Lo demás?» · «No se ofenda. La merma es usted.» · saca el tarro con la etiqueta «SKI (aprox.)» · «¿Por qué pone "aprox."?» · «Porque aún le queda merma. Pero no hay prisa. Yo soy muy de esperar.»
- **0:53 · Cartel:** la máscara se enciende, el logo de la serie, «4 · PRECIO POR KILO» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no salen el decomiso, las ventanillas, el duelo, el Sello Mayor ni el pie.

**Descripción (YouTube Shorts):**
> Un mercenario sin un sello sube a la báscula de la aduana. Resulta que vale una fortuna. Mala noticia: al peso. ⚖️🌊
>
> «Precio por kilo», el capítulo 4 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando por fin te dicen cuánto vales ⚖️ «Once mil sellos el kilo.» «¿El kilo de mí?» «No se ofenda. La merma es usted.»
> Las desventuras de SKI · capítulo 4 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `ski-cap4-miniatura-short.png` (la esfera de la báscula con la aguja en ÉTER, con «¿CUÁNTO VALES AL PESO?» y el filo verde agua de los shorts).

## Calendario propuesto
Sigue al del capítulo 3 (martes 5 de enero, 20:00): un capítulo cada dos semanas, el martes a la misma hora. Si el 3 se corrió al martes 12 para evitar la víspera de Reyes, todo esto se corre también una semana.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 18 de enero, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 19 de enero, 20:00** | **Estreno del capítulo 4** como Premiere, con la miniatura A; al terminar, pantalla final y tarjeta del capítulo 3 apuntando al 4 | YouTube |
| Miércoles 20, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 20, ~20:00 | El mismo MP4 vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 23, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salió el short
| Vídeo | Duración | Fotogramas | Tamaño | LUFS integrados | Pico verdadero | Audio |
|---|---|---|---|---|---|---|
| El short | 0:58,34 | 3500 (todos) | 93 MB | −13,9 (LRA 5,4 LU) | −2,5 dBTP | AAC 48 kHz estéreo, 261 kb/s |

- Salió del Exportador (6 bloques de 10 s, dos navegadores de imagen y uno de sonido, x264) en unos cinco minutos, de una copia fija del HTML (`short/dist/ski-cap4-short-pub.html`). ffprobe: 60/1 fps, 1080×1920, los 3500 fotogramas esperados.
- Antes de exportar: barrido sin errores (234 instantes y unos 3000 cuadros seguidos alrededor de los cortes) y 306 eventos de audio sin errores. Los tramos se igualaron con `NIVEL_SKS = [.93, .98, 1.03, .96]` (sin eso salían a −13,3, −13,8 y −14,2 LUFS, y el cartel a −13,6).
- Se miraron veinte cuadros sacados del MP4, del gancho al cartel. El volumen se midió con `ffmpeg -af ebur128=peak=true`. Pendiente de oído humano.
- Un detalle que se dejó: durante «¿Eso es mucho?» el bocadillo tapa la cabecera del papel de la tasación (el peso y la cifra se leen enteros; la cabecera se ve entera los 0,8 s anteriores).
