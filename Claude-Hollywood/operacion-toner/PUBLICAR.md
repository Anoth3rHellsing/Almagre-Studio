# Operación Tóner · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 7:49) y su short (vertical, 1080×1920 a 60 fps, 0:51). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/operacion-toner.html` (de una vez: 28 170 fotogramas) y `video.py --vertical --fps 60` sobre el short ya vertical (`operacion-toner-short/`).

Las miniaturas salen de `operacion-toner-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `operacion-toner.mp4`
**Título:** Operación Tóner | Ramiro Lagos #16

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #16 lo ordena.)

**Descripción:**
> En Ciudad Rejilla manda una fotocopia plastificada de Ramiro Lagos. Y gobierna como lo que es: plastificándolo todo, para que nada cambie 🖨️
>
> Las tarjetas de fichar. La ventana. La planta que pidieron (les han dado la foto). Y el jueves, a las nueve, el jefe de la oposición: «Conservación».
>
> Ramiro va a por él en una caja de cartón. Y entonces baja Dirección.
>
> El problema de pelear con tu fotocopia es que no pega: devuelve. El agua le resbala. La goma de borrar copias chirría. Y cada golpe que das es el golpe que recibes.
>
> Por primera vez, Ramiro no gana.
>
> Capítulos:
> 0:00 Lo mismo
> 0:46 Títulos
> 0:57 A.L.M.A.
> 2:10 La ventana
> 2:29 Conservación
> 3:21 Dos patos. Una copistería
> 4:45 Al archivo
> 5:37 El umbral
> 6:32 Yo me mojo
> 7:10 Volveré
> 7:36 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #Oficina #Fotocopia

## El short · `operacion-toner-short.mp4`
**Título:** Pelea contra su fotocopia… y ella se lo devuelve todo 🥊 Ramiro Lagos #shorts

**Descripción:**
> «Hace todo lo que él ya ha hecho.» Ramiro pelea con su copia plastificada: el golpe rebota, una barra de escáner se lo imprime… y ella se lo devuelve igual. El agua le resbala. La goma de borrar copias no sirve: esta lleva funda 🖨️
>
> «Operación Tóner», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Fotocopia

## Cómo se renderizó
A 60 fps son 28 170 fotogramas, en una sola tarea (`--fps 60 --jobs 3`, 38 minutos en la máquina de la sesión, sin GPU, con otras pruebas corriendo a la vez). El MP4 salió a −15,5 LUFS con un pico real de −1,4 dBFS, y el short a −14,5 LUFS y −1,3 dBFS: ninguno necesitó retocar el audio. (El pico real por encima de 0 dBFS del episodio anterior era un clic de una muestra en los ruidos del motor: `noiseHit` nacía con la ganancia a 1. Corregido en `escenarios/src/17_audio.js`.)
