# Un pato nunca es suficiente · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 9:00) y su short (vertical, 1080×1920 a 60 fps, 0:49). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/un-pato-nunca-es-suficiente.html` (de una vez: 32 449 fotogramas) y `video.py --vertical --fps 60` sobre el short ya vertical (`un-pato-nunca-es-suficiente-short/`).

Las miniaturas salen de `un-pato-nunca-es-suficiente-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `un-pato-nunca-es-suficiente.mp4`
**Título:** Un pato nunca es suficiente | Ramiro Lagos #17

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #17 lo ordena.)

**Descripción:**
> Martes de Carnaval en Almagre. Todo el pueblo va disfrazado, y medio pueblo, de Ramiro Lagos: catorce fedoras de cartón 🎭
>
> A las diez llega el autobús y baja uno más. Lleva hasta el plástico.
>
> No es un disfraz. Es su fotocopia, la que manda en Ciudad Rejilla. Y nadie puede echarla: en Carnaval no se pregunta quién va debajo.
>
> Ramiro va a por ella. Se pone en guardia, y ella se pone en guardia. Baja el ala, y ella la baja. Y entonces se da cuenta de algo que no había visto.
>
> A un pato de pocas palabras le va a tocar hablar.
>
> Capítulos:
> 0:00 Asuntos pendientes
> 0:32 Títulos
> 0:42 Martes de Carnaval
> 1:38 La visita
> 2:17 El espejo
> 3:09 Devuelve
> 3:57 El paseo
> 4:55 Todos los días
> 5:56 Fuera caretas
> 7:29 Volveré
> 8:20 No consta
> 8:49 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #Carnaval #Fotocopia

## El short · `un-pato-nunca-es-suficiente-short.mp4`
**Título:** Medio pueblo se disfraza de él… y uno no es un disfraz 🎭 Ramiro Lagos #shorts

**Descripción:**
> «Catorce Ramiros. Quince con usted.» En Carnaval, medio Almagre se disfraza de Ramiro Lagos. Y del autobús baja el decimosexto: lleva hasta el plástico. Todo lo que él hace, ella lo devuelve. Hasta el buñuelo 🎭
>
> «Un pato nunca es suficiente», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Carnaval

## Cómo se renderizó
A 60 fps son 32 449 fotogramas, en una sola tarea (`--fps 60 --jobs 3`, unos 50 minutos en la máquina de la sesión, sin GPU, con otras pruebas corriendo a la vez). El MP4 salió a −15,8 LUFS con un pico real de −2,4 dBFS, y el short a −15,4 LUFS y −2,4 dBFS: ninguno necesitó retocar el audio.

El confeti pesa: con la calidad de siempre (`--crf 18`) el episodio salió en 469 MiB, por encima de los 400 que admite el envío. Se recomprimió solo la imagen (`ffmpeg -c:v libx264 -preset slow -crf 20 -c:a copy -movflags +faststart`): 325 MiB, con 39 dB de PSNR contra el maestro en un cuadro lleno de confeti. Para la próxima película con mucho confeti, renderizar directamente con `--crf 20`.
