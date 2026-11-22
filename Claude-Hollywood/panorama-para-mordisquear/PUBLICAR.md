# Panorama para mordisquear · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 6:54) y su short (vertical, 1080×1920 a 60 fps, 0:57). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/panorama-para-mordisquear.html` y `video.py --vertical --fps 60` sobre el short ya vertical (`panorama-para-mordisquear-short/`).

Las miniaturas salen de `panorama-para-mordisquear-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `panorama-para-mordisquear.mp4`
**Título:** Panorama para mordisquear | Ramiro Lagos #20

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #20 lo ordena.)

**Descripción:**
> Martes, diez de la mañana. Ramiro espera en el banco de la parada con un esqueje de clavel que tiene que llegar a Rejilla. El autobús sale a las diez de la noche. Doce horas. 🌱
>
> Del siete de la mañana baja el último pasajero: un conejo de melena con una maleta, expulsado de Ciudad Rejilla «por exceso de pelo» (la funda de plastificar no le cerraba). Se sienta en la otra punta del banco. Mira la planta. «Tierna.»
>
> A cada hora que pasa, al esqueje le falta una hoja. Ramiro duerme al sol, monta guardia con un ojo, pone una trampa con lechuga… «...Hay un topo.» «Ramiro. Es un palito.»
>
> Mientras tanto, en el local vacío de al lado del Teatro, alguien sube la persiana, pinta BAR en el cristal y cuelga un neón. A las seis se enciende: TEQUILA. Dentro siempre son las diez de la noche. 🥃
>
> Y en la pared, recortados del Eco de Almagre, están todos sus casos.
>
> Capítulos:
> 0:00 Demasiado pelo
> 0:49 Títulos
> 0:59 Las diez
> 1:40 Las once
> 2:28 Hay un topo
> 3:05 La trampa
> 3:52 Bar Tequila
> 5:02 Fui yo
> 6:11 Pincha
> 6:41 Cartel
>
> Tequila es un conejo de verdad: el de un amigo que se ha visto la serie entera. 🐰
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #Conejo #CineNegro

## El short · `panorama-para-mordisquear-short.mp4`
**Título:** Alguien se come su planta… y él es detective 🐰 Ramiro Lagos #shorts

**Descripción:**
> Doce horas en un banco esperando el autobús, una planta que pierde hojas y un conejo de melena que no ha sido. «Los conejos comemos mucho.» «...Faltan dos hojas.» «...Hay un topo.» «Ramiro. Es un palito.» Y luego, un bar donde siempre son las diez de la noche. 🥃
>
> «Panorama para mordisquear», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Conejo

## Cómo se renderizó
A 60 fps son 24 833 fotogramas, en una sola tarea (`--fps 60 --jobs 3`, 27 minutos en la máquina de la sesión, sin GPU). El MP4 del episodio pesa 279 MB y salió a −16,0 LUFS con un pico real de −4,0 dBFS; el short (57 s, 23 MB, 6 minutos), a −16,8 LUFS y −4,3 dBFS. Ninguno necesitó retocar el audio. Un render cada vez: el short se lanzó cuando el proceso del episodio ya había terminado y el archivo existía.
