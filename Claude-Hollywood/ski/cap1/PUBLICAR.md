# Las desventuras de SKI · 1 · Fuego de cobertura · textos para publicar

Dos vídeos y cinco miniaturas. Los MP4 y los PNG viven en `Claude-Hollywood/peliculas/ski/` (los `*.mp4` no se versionan):

| Qué | Archivo | Formato |
|---|---|---|
| El capítulo | `ski-cap1-fuego-de-cobertura.mp4` | 1920×1080 a 60 fps, 6:28 (585 MB) |
| El capítulo en dos partes (menos de 380 MiB cada una) | `ski-cap1-fuego-de-cobertura.parte1.mp4` y `.parte2.mp4`, que se unen con `unir-ski-cap1.sh` (o `.bat` en Windows) | sin recodificar |
| El short | `ski-cap1-short.mp4` | 1080×1920 a 60 fps, 0:56 |
| Miniatura del capítulo · A (la recomendada) | `ski-cap1-miniatura-a-presupuesto.png` | 1280×720 |
| Miniatura del capítulo · B | `ski-cap1-miniatura-b-se-anota.png` | 1280×720 |
| Miniatura del capítulo · C | `ski-cap1-miniatura-c-le-estoy-cansando.png` | 1280×720 |
| Miniatura del short | `ski-cap1-miniatura-short.png` | 1280×720 |

**Cómo se rehacen:**
- el capítulo: `python build.py --tag pub` y `python ../../exportador/motor.py dist/ski-cap1-pub.html ../../peliculas/ski/ski-cap1-fuego-de-cobertura.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2` (el exportador por bloques: si se corta, la misma orden reanuda);
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap1-short.html ../../../peliculas/ski/ski-cap1-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`, se copian con su nombre a `peliculas/ski/`).

## El capítulo · `ski-cap1-fuego-de-cobertura.mp4`
**Título:** Fuego de cobertura | Las desventuras de SKI #1

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Las desventuras de SKI» en el subtítulo va a su serie y el #1 lo ordena.)

**Descripción:**
> Hvítmark, año tres de la Guerra de las Chimeneas. La Compañía Gris cobra por tiempo, no por resultados, y SKI lo tiene claro: la estrategia es durar. Con discreción. ⚔️
>
> Mañana es día de paga. La paga está en el carro, el carro está detrás de la loma y la loma… está ahí, justo donde acaba de caer un obús. Así que toca cruzar la tierra de nadie, donde SKI demuestra que la caída controlada es una técnica, que a un trol de hielo se le puede cansar y que un jefe con un cuaderno de cuentas no es lo mismo que un amigo. 📒
>
> Y bajo la nieve, en unas ruinas que nadie recuerda, una máscara blanca le hace una oferta: «Puedo arreglarlo». ¿El precio? «Se anota.»
>
> El primer capítulo de una serie nueva: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Frío de abrir
> 0:34 La paga
> 1:00 Tierra de nadie
> 1:35 Contabilidad
> 2:08 Arrastrarse
> 2:48 Las ruinas
> 3:53 El éter
> 4:38 El trasgo
> 5:25 El engaño
> 5:43 La sala de espera
> 6:12 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Fuego de cobertura, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía nórdica, fantasía oscura, mercenario, máscara, Grímr, Hvítmark, minotauro, trasgos, trol de hielo, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js` (`SK*.A`, el orden de `ESCENAS_SK` en `src/99_pelicula.js`), redondeadas hacia abajo al segundo. Todas duran más de 10 s, como pide YouTube para los capítulos.)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro de la escena, sin bocadillos, oscurecido donde va el texto) con el título en Cinzel, la letra de la serie, y el logo «Las desventuras de SKI» con la máscara encendida. Se leen a 160 px de ancho.
- **A · «¿Me estás haciendo un presupuesto?» (la recomendada):** Brann, enorme, mira a SKI tirado en la nieve. Es el chiste que define el tono de la serie, se entiende sin contexto y no destripa nada.
- **B · «Se anota.»:** SKI con la máscara puesta y el éter en el pecho. Es la imagen más potente, pero enseña la máscara puesta (lo que pasa a mitad del capítulo); mejor para el capítulo 2 o para la lista de la serie.
- **C · «¡Le estoy cansando!»:** el duelo torpe con el Escarchero, espada en alto. La más de acción.

## El short · `ski-cap1-short.mp4`
**Título:** «¿Me estás haciendo un presupuesto?» El peor mercenario de Hvítmark ⚔️ #shorts

**Qué es (0:56):**
- **0:00 · La técnica:** SKI tira de la espada clavada en la nieve, con el rótulo «EL PEOR MERCENARIO DE HVÍTMARK» puesto desde el primer cuadro (sin fundido de entrada). «¡Esto es una técnica!», tropieza, «¡Se llama caída controlada!».
- **0:04 · El presupuesto:** SKI herido en la nieve; Brann le mira, mira el carro de la paga y saca el cuaderno. «…¿Me estás haciendo un presupuesto?» · «Nada personal, SKI. Es contabilidad.» · «Para que conste: me debes tres pagas y una disculpa.» · «Que conste.»
- **0:25 · La máscara:** «Te estás muriendo.» · «Eso es un poco directo para una primera cita.» · «Puedo arreglarlo.» · «…¿Cuánto cobras?» · «Se anota.» · «Eso no es un precio.» · «Es el único que hay.»
- **0:51 · Cartel:** la máscara se enciende sobre la losa de Grímr, LAS DESVENTURAS DE SKI, «1 · Fuego de cobertura» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: se corta antes de que SKI se ponga la máscara. No salen el éter, el trasgo, el engaño («SKI · CRÓNICAS DE HVÍTMARK… No.») ni la sala de espera.

**Descripción (YouTube Shorts):**
> Herido en la nieve, su jefe saca el cuaderno de cuentas. Nada personal: es contabilidad. 📒 Y bajo la nieve, una máscara que lo arregla todo… por un precio que no es un precio.
>
> «Fuego de cobertura», el capítulo 1 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando estás herido y tu jefe saca la calculadora 📒⚔️ «¿Me estás haciendo un presupuesto?»
> Las desventuras de SKI · capítulo 1 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `ski-cap1-miniatura-short.png` (SKI tirando de la espada clavada, «EL PEOR MERCENARIO DE HVÍTMARK», con el filo verde agua de los shorts para distinguirla del capítulo).

## Calendario propuesto
*Alta voz* se estrena el viernes 4 de diciembre a las 20:00 y se lleva ese fin de semana. SKI es una serie nueva y necesita su propia semana:

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 7, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C (la de acción, para no gastar la A antes de tiempo) | YouTube |
| **Martes 8 (festivo), 20:00** | **Estreno del capítulo 1** como Premiere, con la miniatura A | YouTube |
| Miércoles 9, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 9, ~20:00 | El mismo MP4 vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 12, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B (con la prueba de miniaturas de YouTube, las tres a la vez desde el estreno) | YouTube |

Después, un capítulo cada dos semanas a la misma hora (martes a las 20:00) da tiempo a cerrar el capítulo 2 y su short sin prisas.

## Cómo salieron
| Vídeo | Duración | Fotogramas | Tamaño | LUFS integrados | Pico verdadero | Audio |
|---|---|---|---|---|---|---|
| El capítulo | 6:28,57 | 23 314 (todos) | 585 MB | −14,6 (LRA 6,6 LU) | −1,1 dBTP | AAC 48 kHz estéreo, 256 kb/s |
| El short | 0:56,37 | 3382 (todos) | 48 MB | −13,9 (LRA 3,1 LU) | −3,6 dBTP | AAC 48 kHz estéreo |

- **El capítulo** salió del Exportador por bloques (13 bloques de 30 s, dos navegadores de imagen y uno de sonido) en 47 minutos, compartiendo la máquina con otros tres agentes. Se renderizó de una copia fija del HTML (`dist/ski-cap1-pub.html`, idéntica byte a byte a `dist/ski-cap1.html`), para que la huella del plan no cambie si alguien reconstruye mientras tanto. ffprobe: 60/1 fps, 1920×1080, sin cuadros perdidos (los 23 314 esperados) y decodifica entero sin errores. Las dos partes se hicieron con el muxer de segmentos de ffmpeg (`-c copy`, corte a los 195 s en un fotograma clave): 11 829 + 11 485 fotogramas; unidas con el script, los paquetes de vídeo son idénticos a los del original.
- **El short** salió del Exportador en 10 minutos, después del capítulo. Antes: barrido sin errores (226 instantes cada 0,25 s y 3000 cuadros seguidos alrededor de cada corte) y 314 eventos de audio sin errores; por tramos, de −13,6 a −13,9 LUFS.
- Se miraron cuadros sacados de los dos MP4 (también el primero y el último). El volumen se midió con `ffmpeg -af ebur128=peak=true`. Pendiente de oído humano.
