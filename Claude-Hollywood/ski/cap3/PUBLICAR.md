# Las desventuras de SKI · 3 · La espada barata · textos para publicar

Dos vídeos y cuatro miniaturas. Los MP4 y los PNG viven en `Claude-Hollywood/peliculas/ski/` (esa carpeta no se versiona):

| Qué | Archivo | Formato |
|---|---|---|
| El capítulo | `ski-cap3-la-espada-barata.mp4` | 1920×1080 a 60 fps, 9:06 (987 MB) |
| El capítulo en partes (menos de 380 MiB cada una) | `ski-cap3-la-espada-barata.parte1.mp4`… `.parte5.mp4`, que se unen con `unir-ski-cap3.sh` (o `.bat` en Windows) | sin recodificar |
| El short | `ski-cap3-short.mp4` | 1080×1920 a 60 fps, 0:56 (104 MB) |
| Miniatura del capítulo · A (la recomendada) | `ski-cap3-miniatura-a-tiene-garantia.png` | 1280×720 |
| Miniatura del capítulo · B | `ski-cap3-miniatura-b-hola.png` | 1280×720 |
| Miniatura del capítulo · C | `ski-cap3-miniatura-c-porque-es-esta.png` | 1280×720 |
| Miniatura del short | `ski-cap3-miniatura-short.png` | 1280×720 |

**Cómo se rehacen** (el exportador necesita `pip install playwright` y, en la nube, `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`):
- el capítulo: `python build.py --tag pub` (y `cmp dist/ski-cap3.html dist/ski-cap3-pub.html`) y `python ../../exportador/motor.py dist/ski-cap3-pub.html ../../peliculas/ski/ski-cap3-la-espada-barata.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap3-short.html ../../../peliculas/ski/ski-cap3-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`, se copian con su nombre a `peliculas/ski/`).

## El capítulo · `ski-cap3-la-espada-barata.mp4`
**Título:** La espada barata | Las desventuras de SKI #3

**Descripción:**
> Grímr sigue eligiendo los mundos con el mismo criterio: peligro. Esta vez SKI cae en el Mar de Dunas, un desierto donde la arena tiene aletas, y llega a Varadero: un mercado entero montado dentro del esqueleto de una ballena. 🏜️
>
> Tiene un contrato nuevo (escoltar una caravana de escarabajos peloteros, a medias), una patrona que no fía y tres gotas en el bolsillo. Con tres gotas no se compra Partecielos ni el Lamento de las Viudas. Se compra la otra. «¿Por qué tan barata?» «Porque es esta.» 🗡️
>
> Un escorpión viejo le enseña esgrima a golpes, la espada se dobla con mirarla y, al amanecer, algo muy grande nada bajo la caravana. La llaman la Vieja.
>
> El tercer capítulo de la serie: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Aterrizaje
> 1:18 Varadero
> 2:28 La Patrona
> 3:19 La espada barata
> 4:05 Entrenar a golpes
> 5:25 La Vieja
> 6:26 Dentro de la ballena
> 7:16 A medias
> 8:05 Lo que queda
> 8:30 El siguiente salto
> 8:50 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, La espada barata, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, espada, mercado, desierto, dunas, ballena de arena, escorpión, escarabajo pelotero, caravana, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es «Se anota», con 16 s.)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Se leen a 160 px de ancho.
- **A · «La espada más barata: ¿tiene garantía?» (la recomendada):** SKI alzando a Ganga al sol bajo los toldos de Varadero, con la hoja doblada. Es el título y el hilo del capítulo, con el chiste a la vista y sin destripar nada.
- **B · «¡Eh! ¡Tú! ¡La grande! ...Hola.»:** el ojo enorme de la Vieja y SKI diminuto delante. La imagen más potente y la que mejor se lee en pequeño, pero adelanta el primer vistazo a la ballena. La mejor candidata para la prueba A/B.
- **C · «¿Por qué tan barata? Porque es esta.»:** Tenazas en su puesto enseñando a Ganga. La más floja como reclamo y parecida a la del short.

## El short · `ski-cap3-short.mp4`
**Título:** «¿Por qué tan barata?» Nunca compres la más barata 🗡️ #shorts

**Qué es (0:56):**
- **0:00 · Tres gotas:** el rótulo «NUNCA COMPRES LA MÁS BARATA» puesto desde el primer cuadro, sobre Tenazas y su olla de espadas. «Partecielos. Mil gotas.» · «Lamento de las Viudas. Ochocientas.» · «Esta no tiene nombre, pero ha matado a tres reyes. Seiscientas.» · «¿Y la más barata?» · rebusca en la olla y sale Ganga («ñic.») · «Tres gotas.» · «¿Por qué tan barata?» · «Porque es esta.»
- **0:25 · La garantía:** SKI alza a Ganga al sol y la hoja se dobla sola («boing»). «...¿Tiene garantía?» · «Tiene un papelito.» · Brusca se come el recibo («¡ÑAM!») · «Tenía.»
- **0:40 · La grande:** «¡Eh! ¡Tú! ¡La grande!» · la Vieja abre el ojo · «...Hola.» · tajo contra la aleta («CLONK»), Ganga rebota doblada y SKI la endereza contra la rodilla.
- **0:51 · Cartel:** la máscara se enciende, el logo de la serie, «3 · LA ESPADA BARATA» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: se corta antes del plano de la cola. No salen la boca, la tragada, la barriga, el estornudo ni las cuentas.

**Descripción (YouTube Shorts):**
> Partecielos: mil gotas. Lamento de las Viudas: ochocientas. SKI tiene tres. ¿Qué podría salir mal? 🗡️🏜️
>
> «La espada barata», el capítulo 3 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando compras lo más barato de la tienda 🗡️ «¿Tiene garantía?» «Tiene un papelito.» «Tenía.»
> Las desventuras de SKI · capítulo 3 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `ski-cap3-miniatura-short.png` (Tenazas sacando a Ganga de la olla, con «NUNCA COMPRES LA MÁS BARATA» y el filo verde agua de los shorts).

## Calendario propuesto
Sigue al del capítulo 2 (martes 22 de diciembre, 20:00): un capítulo cada dos semanas, el martes a la misma hora. El capítulo 3 cae en la víspera de Reyes; si se prefiere evitarla, el martes 12 y todo lo demás se corre una semana.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 4 de enero, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 5 de enero, 20:00** | **Estreno del capítulo 3** como Premiere, con la miniatura A; al terminar, pantalla final y tarjeta del capítulo 2 apuntando al 3 | YouTube |
| Miércoles 6, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 6, ~20:00 | El mismo MP4 vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 9, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salieron
| Vídeo | Duración | Fotogramas | Tamaño | LUFS integrados | Pico verdadero | Audio |
|---|---|---|---|---|---|---|
| El capítulo | 9:06,35 | 32 781 (todos) | 987 MB | −14,3 (LRA 6,7 LU) | −1,6 dBTP | AAC 48 kHz estéreo, 256 kb/s |
| El short | 0:56,69 | todos | 104 MB | −14,0 (LRA 5,8 LU) | −2,6 dBTP | AAC 48 kHz estéreo |

- **El capítulo** salió del Exportador por bloques (19 bloques de 30 s, dos navegadores de imagen y uno de sonido) en 40 minutos, de una copia fija del HTML (`dist/ski-cap3-pub.html`, idéntica byte a byte a `dist/ski-cap3.html`, la versión pulida y aprobada). ffprobe: 60/1 fps, 1920×1080, los 32 781 fotogramas esperados.
- **El pico del capítulo:** el MP4 del Exportador medía −0,5 dBTP. Como en el capítulo 2, se recodificó solo el audio con un limitador a 192 kHz (`alimiter`, techo 0,79) y la imagen copiada tal cual (`-c:v copy`, mismo MD5 del flujo de vídeo). Quedó en −14,3 LUFS y −1,6 dBTP.
- **Las cinco partes** se hicieron con el muxer de segmentos de ffmpeg (`-c copy`, cortes en fotogramas clave cada ~125 s): de 64 a 346 MB, y suman los 32 781 fotogramas.
- **El short** salió del Exportador después del capítulo. Antes: barrido sin errores (227 instantes y unos 3000 cuadros seguidos alrededor de cada corte) y 182 eventos de audio sin errores. Los tramos se igualaron con `NIVEL_SKS = [1, 1.16, 1.12, .97]`.
- Se miraron cuadros sacados de los dos MP4 (quince del capítulo, de la cabecera al cartel final; nueve del short). El volumen se midió con `ffmpeg -af ebur128=peak=true`. Pendiente de oído humano.
