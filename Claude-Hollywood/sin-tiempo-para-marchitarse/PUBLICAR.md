# Sin tiempo para marchitarse · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 9:18) y su short (vertical, 1080×1920 a 60 fps, 1:03). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/sin-tiempo-para-marchitarse.html` (de una vez: 33 463 fotogramas) y `video.py --vertical --fps 60` sobre el short ya vertical (`sin-tiempo-para-marchitarse-short/`).

Las miniaturas salen de `sin-tiempo-para-marchitarse-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `sin-tiempo-para-marchitarse.mp4`
**Título:** Sin tiempo para marchitarse | Ramiro Lagos #19

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #19 lo ordena.)

**Descripción:**
> Lunes, seis de la mañana. En Ciudad Rejilla todo está plastificado para que nada cambie. «Parte de incidencias: una. Un pétalo.» 🥀
>
> El clavel que le regalaron en Carnaval es lo único que cambia en toda la ciudad. Dirección tiene preparada una circular: «Conservación del clavel». Solo falta firmarla.
>
> Blas, el becario que solo sabe hacer preguntas, manda dos a Almagre en el autobús: «¿Qué es una torrija?» y «El clavel está mustio, ¿se plastifica?». De madrugada vuelve una fuente tapada con un paño. Y una nota: un dedo de tallo, en bies, y agua nueva todos los días.
>
> Pero en Rejilla llueve siempre y las ventanas no se abren.
>
> Y una fotocopia de plástico no se moja.
>
> Capítulos:
> 0:00 Un pétalo
> 1:32 Títulos
> 1:42 Pan de ayer
> 2:38 La fuente
> 3:11 Un dedo de tallo
> 4:45 Gota a gota
> 6:39 Huele
> 8:21 Se dice gracias
> 9:06 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #Clavel #Fotocopia

## El short · `sin-tiempo-para-marchitarse-short.mp4`
**Título:** Una fotocopia no se moja… esta sí 💧 Ramiro Lagos #shorts

**Descripción:**
> En Ciudad Rejilla llueve siempre, pero las ventanas están plastificadas y el clavel se marchita. «Todo lo plastificado tiene una esquina.» Un café, un ¡tic!, y entra la lluvia. «Aviso a Dirección: una copia no se moja.» «Yo me mojo.» 💧
>
> «Sin tiempo para marchitarse», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Lluvia

## Cómo se renderizó
A 60 fps son 33 463 fotogramas, en una sola tarea (`--fps 60 --jobs 3`, 36 minutos en la máquina de la sesión, sin GPU). El MP4 del episodio pesa 309 MB y salió a −16,8 LUFS con un pico real de −2,9 dBFS; el short (3808 fotogramas, 27 MB, 8 minutos), a −15,8 LUFS y −3,5 dBFS. Ninguno necesitó retocar el audio. **Un render cada vez**: el primero del episodio se cayó a dos tercios porque se lanzó el del short a la vez y la máquina se quedó sin memoria.
