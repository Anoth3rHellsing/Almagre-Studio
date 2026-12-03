# Las desventuras de SKI · 2 · Primer contrato · textos para publicar

Dos vídeos y cuatro miniaturas. Los MP4 y los PNG viven en `Claude-Hollywood/peliculas/ski/` (esa carpeta no se versiona):

| Qué | Archivo | Formato |
|---|---|---|
| El capítulo | `ski-cap2-primer-contrato.mp4` | 1920×1080 a 60 fps, 9:21 (1,22 GB) |
| El capítulo en partes (menos de 380 MiB cada una) | `ski-cap2-primer-contrato.parte1.mp4`… `.parte4.mp4`, que se unen con `unir-ski-cap2.sh` (o `.bat` en Windows) | sin recodificar |
| El short | `ski-cap2-short.mp4` | 1080×1920 a 60 fps, 0:56 |
| Miniatura del capítulo · A (la recomendada) | `ski-cap2-miniatura-a-hay-salsa.png` | 1280×720 |
| Miniatura del capítulo · B | `ski-cap2-miniatura-b-hace-falta.png` | 1280×720 |
| Miniatura del capítulo · C | `ski-cap2-miniatura-c-sientate-chaval.png` | 1280×720 |
| Miniatura del short | `ski-cap2-miniatura-short.png` | 1280×720 |
| (capítulo 1) Miniatura A con el logo nuevo | `ski-cap1-miniatura-a-presupuesto-logo-nuevo.png` | 1280×720 |

**Cómo se rehacen:**
- el capítulo: `python build.py --tag pub` (y `cmp dist/ski-cap2.html dist/ski-cap2-pub.html`) y `python ../../exportador/motor.py dist/ski-cap2-pub.html ../../peliculas/ski/ski-cap2-primer-contrato.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2` (el exportador por bloques: si se corta, la misma orden reanuda);
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap2-short.html ../../../peliculas/ski/ski-cap2-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`, se copian con su nombre a `peliculas/ski/`); la del capítulo 1 con el logo nuevo, `cd ../cap1/short && node pruebas/miniaturas.js presNuevo`.

## El capítulo · `ski-cap2-primer-contrato.mp4`
**Título:** Primer contrato | Las desventuras de SKI #2

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Las desventuras de SKI» en el subtítulo va a su serie y el #2 lo ordena.)

**Descripción:**
> Grímr elige los mundos con un criterio muy claro: peligro. Esta vez le toca a SKI un bosque de setas como torres, con esporas doradas que caen como nieve y una aldea encantadora que se desvive por los forasteros. 🍄
>
> Los vecinos le miden el brazo «para la ropa», la Seta Mayor le sirve té y galletas, y un cofre escribano con lengua de pergamino le pone delante un contrato: modalidad hospitalidad completa. Firme aquí, aquí y aquí. Y aquí, abajo, en la letra pequeña. SKI firma las cuatro veces. Sin leer. ¿Hace falta? 📜
>
> Nunca hace falta. Hasta que hace falta. Porque el monstruo del tronco hueco no se levanta ni para pelear, y en el sótano de la Mayor hay una cláusula catorce que nadie le ha leído en voz alta.
>
> El segundo capítulo de la serie: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Aterrizaje
> 1:04 La aldea
> 2:03 La Seta Mayor
> 3:03 El tronco hueco
> 4:18 El anochecer
> 5:02 El sótano
> 5:58 La cena
> 6:24 Huir es una técnica
> 7:11 El puente de raíces
> 8:04 Lo que queda
> 8:42 El siguiente salto
> 9:05 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Primer contrato, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, letra pequeña, contrato, bosque de setas, setas, aldea, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js` (`SK*.A`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`), redondeadas hacia abajo al segundo. La primera es la cabecera de la serie («Intro», 16,8 s). Todas duran más de 10 s, como pide YouTube para los capítulos: la más corta es «Se anota», con 16 s.)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro de la escena, sin bocadillos, con algo de zum y oscurecido donde va el texto). Llevan **el logo nuevo de la serie**, el de la cabecera: «LAS DESVENTURAS DE» y SKI en pixel, con la I como espada (mordida por Brusca) y el tajo violeta. La frase va con la misma letra pixel de la cabecera, ya no en Cinzel. Se leen a 160 px de ancho.
- **A · «¿La cena de quién? Hay salsa.» (la recomendada):** la aldea entera en la trampilla del sótano: la Seta Mayor, las dos amanitas con lanza y el cocinero con su cucharón, sonriendo muy educados. Es el chiste del capítulo y el giro de tono de la serie (lo amable que se come al forastero). Se entiende sin contexto y no destripa cómo salen.
- **B · «¿Leer el contrato? ¿Hace falta?»:** SKI de rodillas en la mesa de la Mayor, muy tranquilo, recién firmadas las cuatro veces. Es el hilo del capítulo, pero sin monstruo a la vista engancha menos.
- **C · «Siéntate, chaval.»:** el combate cómico del tronco hueco: ¡TOC!, SKI ataca con todo y el Hongo le aparta sin dejar de tejer. La más de acción.

Se probó también Brusca comiéndose el contrato delante de la Mayor («¿El contrato? ¡Ñam!», `?mini=comido`): funciona, pero es la solución del capítulo y se descartó.

**Capítulo 1:** `ski-cap1-miniatura-a-presupuesto-logo-nuevo.png` es la A de siempre (misma imagen y misma frase) con el logo nuevo abajo a la derecha (a la izquierda tapaba a SKI tirado en la nieve). La A antigua sigue en su sitio. Si se cambia en YouTube, conviene hacerlo antes del estreno del capítulo 2, para que las dos se vean de la misma serie.

## El short · `ski-cap2-short.mp4`
**Título:** «Firme aquí, aquí y aquí.» Nunca firmes sin leer 📜 #shorts

**Qué es (0:56):**
- **0:00 · Las firmas:** el rótulo «NUNCA FIRMES SIN LEER» puesto desde el primer cuadro (sin fundido de entrada), sobre Pliego, el cofre escribano. «Contrato de servicios, modalidad hospitalidad completa. Firme aquí, aquí, y aquí. Y aquí, abajo, en la letra pequeña.» Las cuatro firmas, en un inserto compuesto para el vertical (las tres una debajo de otra y la de la letra pequeña abajo). «...No lo ha leído.» · «¿Hace falta?» · «Nunca hace falta. Hasta que hace falta.»
- **0:16 · El Hongo:** «...Otro.» · «¡En guardia, monstruo!» · «Siéntate, chaval.» El combate entero en un solo plano: tajo, estocada, tajo por arriba y tropiezo, y el Hongo los aparta con el bastón sin levantarse de la mecedora. SKI acaba de culo. «¿Has firmado algo?» · «...Un contrato. Cuatro veces.»
- **0:40 · La cláusula catorce:** en el sótano, de noche. «Cláusula catorce.» · «El forastero, en agradecimiento por la hospitalidad recibida, se compromete a ser la cena.» · «...¿La cena de quién?» · «De todos. Hay salsa.»
- **0:51 · Cartel:** la máscara se enciende sobre la losa, el logo de la serie, «2 · PRIMER CONTRATO» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: se corta en «Hay salsa». No salen la cena, la huida, el puente ni el contrato comido.

**Descripción (YouTube Shorts):**
> Una aldea de setas encantadora, un cofre escribano y un contrato con mucha letra pequeña. SKI firma cuatro veces sin leer. ¿Qué podría salir mal? 📜🍄
>
> «Primer contrato», el capítulo 2 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando firmas los términos y condiciones sin leer 📜 «¿La cena de quién?» «De todos. Hay salsa.»
> Las desventuras de SKI · capítulo 2 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `ski-cap2-miniatura-short.png` (la mesa de la Mayor: Pliego sacando la lengua-contrato y SKI de rodillas, con «NUNCA FIRMES SIN LEER» y el filo verde agua de los shorts para distinguirla del capítulo).

## Calendario propuesto
Sigue al del capítulo 1, que se estrena el martes 8 de diciembre a las 20:00: un capítulo cada dos semanas, el martes a la misma hora. El capítulo 2 cae en la semana de Navidad; el martes 22 aún es día normal y el sábado 26 ya ha pasado lo fuerte.

| Cuándo | Qué | Dónde |
|---|---|---|
| Antes del lunes 21 | Si se usa, cambiar la miniatura del capítulo 1 por la A con el logo nuevo | YouTube |
| Lunes 21, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C (la de acción, para no gastar la A antes de tiempo) | YouTube |
| **Martes 22, 20:00** | **Estreno del capítulo 2** como Premiere, con la miniatura A; al terminar, pantalla final y tarjeta del capítulo 1 apuntando al 2 | YouTube |
| Miércoles 23, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 23, ~20:00 | El mismo MP4 vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 26, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B (con la prueba de miniaturas de YouTube, las tres a la vez desde el estreno) | YouTube |

El capítulo 3 tocaría el martes 5 de enero (víspera de Reyes); si no está listo, mejor el martes 12 que forzar la fecha.

## Cómo salieron
| Vídeo | Duración | Fotogramas | Tamaño | LUFS integrados | Pico verdadero | Audio |
|---|---|---|---|---|---|---|
| El capítulo | 9:21,34 | 33 680 (todos) | 1,22 GB | −14,4 (LRA 7,2 LU) | −1,8 dBTP | AAC 48 kHz estéreo, 256 kb/s |
| El short | 0:56,95 | 3417 (todos) | 63 MB | −14,6 (LRA 5,0 LU) | −1,4 dBTP | AAC 48 kHz estéreo |

- **El capítulo** salió del Exportador por bloques (19 bloques de 30 s, dos navegadores de imagen y uno de sonido) en 73 minutos. Se renderizó de una copia fija del HTML (`dist/ski-cap2-pub.html`, idéntica byte a byte a `dist/ski-cap2.html` y a la versión aprobada), para que la huella del plan no cambie si alguien reconstruye mientras tanto. ffprobe: 60/1 fps, 1920×1080, sin cuadros perdidos (los 33 680 esperados) y decodifica entero sin errores.
- **El pico del capítulo:** el MP4 del Exportador medía +1,8 dBTP por un chasquido de una muestra en «¡Un forastero!» (73,0 s). Se recodificó solo el audio con un limitador a 192 kHz (`alimiter`, techo 0,79) y la imagen copiada tal cual (`-c:v copy`): el flujo de vídeo tiene el mismo MD5 que antes. Quedó en −14,4 LUFS y −1,8 dBTP.
- **Las cuatro partes** se hicieron con el muxer de segmentos de ffmpeg (`-c copy`, cortes en fotogramas clave a los 98,03, 205,35 y 387,5 s): 5882 + 6439 + 10 929 + 10 430 fotogramas, de 293 a 307 MB cada una. Los paquetes de vídeo de las partes son idénticos a los del original (`framemd5`), y unidas con `concat` también (comparando con el original pasado por `h264_mp4toannexb`, que es lo que aplica `concat`); el audio unido tiene el mismo MD5.
- **El short** salió del Exportador en 7 minutos, después del capítulo. Antes: barrido sin errores (228 instantes y unos 3000 cuadros seguidos alrededor de cada corte), 529 eventos de audio sin errores y las miniaturas sin errores. Los tres tramos se igualaron después del compresor (`NIVEL_SKS`): sin eso salían a −16,9, −13,9 y −11,1 LUFS.
- Se miraron cuadros sacados de los dos MP4: del capítulo, la cabecera (negro, máscara, almacén, logo, mordisco de Brusca, losa), el bosque, la aldea, el sótano, el puente y el final; del short, el primer cuadro con el rótulo, el inserto del contrato, el combate, el sótano y el cartel. El volumen se midió con `ffmpeg -af ebur128=peak=true`. Pendiente de oído humano.
