# Nunca digas cuac jamás · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 8:50) y su short (vertical, 1080×1920 a 60 fps, 0:57). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/nunca-digas-cuac-jamas.html` (de una vez: 31 796 fotogramas) y `video.py --vertical --fps 60` sobre el short ya vertical (`nunca-digas-cuac-jamas-short/`).

Las miniaturas salen de `nunca-digas-cuac-jamas-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `nunca-digas-cuac-jamas.mp4`
**Título:** Nunca digas cuac jamás | Ramiro Lagos #18

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #18 lo ordena.)

**Descripción:**
> San Valentín en Almagre. Todo el pueblo echa su carta al buzón de la plaza, y a las nueve y media Lola las lee por la radio 💌
>
> Ramiro lleva desde las seis delante de la máquina de escribir. Dos cintas gastadas. En todas las hojas pone lo mismo: «Rosa: Cuac.»
>
> Esta noche cena con ella. Y Rosa ha puesto una sola condición: hoy no vale cuac.
>
> Entonces vuelve su fotocopia, porque la invitaron. Y resulta que cuando lo escanearon no copiaron solo el pato: copiaron todo lo que ha dicho en su vida.
>
> Todo. También lo que le dijo a Rosa.
>
> Capítulos:
> 0:00 Sin servicio
> 0:33 Títulos
> 0:43 El buzón
> 1:18 Dos cintas
> 1:58 El registro
> 3:22 Querer
> 4:01 La carta
> 5:07 La cena
> 6:02 Esta va para Rosa
> 7:31 Contigo
> 8:04 No consta
> 8:38 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #SanValentín #Fotocopia

## El short · `nunca-digas-cuac-jamas-short.mp4`
**Título:** Su fotocopia se sabe todo lo que le dijo a Rosa 💌 Ramiro Lagos #shorts

**Descripción:**
> «Lo que le he dicho a Rosa.» Y la fotocopia de Ramiro Lagos lo dice todo, en mitad del parque: «Cuatrocientos buñuelos.» «Soy un pato.» «La quiero mucho. Muchísimo.» «¡Eso no!» Esa noche se la llevó a la cena, debajo de la mesa 💌
>
> «Nunca digas cuac jamás», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #SanValentín

## Cómo se renderizó
A 60 fps son 31 796 fotogramas, en una sola tarea (`--fps 60 --jobs 3`, 30 minutos en la máquina de la sesión, sin GPU, con otras pruebas corriendo a la vez). El MP4 del episodio pesa 330 MB (cabe en el envío sin recomprimir) y salió a −15,6 LUFS con un pico real de −1,0 dBFS; el short (3447 fotogramas, 27 MB, 4,5 minutos), a −14,5 LUFS y −4,2 dBFS. Ninguno necesitó retocar el audio.
