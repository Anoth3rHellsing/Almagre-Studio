# Roscón Royale · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 14:16) y su short (vertical, 1080×1920 a 60 fps, 0:53). Los MP4 no se versionan: salen de `video.py --fps 60` (el episodio, por tramos: ver «Cómo se renderizó») y `video.py --vertical --fps 60` sobre el short ya vertical (`roscon-royale-short/`).

Las miniaturas salen de `roscon-royale-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `roscon-royale.mp4`
**Título:** Roscón Royale | Ramiro Lagos #13

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #13 lo ordena.)

**Descripción:**
> Seguimos entrenando para diciembre. Nochebuena, practicada. Nochevieja, practicada. Nos faltaba la última: Reyes. Y con el roscón no se juega… o sí 👑
>
> Sesenta años limpiando una silla en la que nunca se ha sentado nadie. Hasta hoy. El dueño de la cuarta silla es Artabán, el Cuarto Rey: el fundador de Sinergia, el jefe de todos los villanos de Almagre… y una figurita de roscón de quince centímetros.
>
> El bando de 1887 lo dice bien claro: «Quien salga en el roscón reinará en Almagre hasta que el reloj del Ayuntamiento dé las doce». Él ha salido en el roscón. Literalmente. Y su primer decreto es parar los relojes: «Hoy es seis de enero. Mañana también».
>
> Ramiro Lagos ya no puede arreglarlo de una patada: ahora es la ley, y el rey es legal. Para que den las doce harán falta un notario que es reloj, una niña en pijama, una silla que cocea y doce campanadas.
>
> Capítulos:
> 0:00 El cajón
> 1:01 Títulos
> 1:13 La víspera
> 2:14 El bando
> 3:15 Roscón Royale
> 5:27 6 de enero (bis)
> 6:40 Es legal
> 7:29 Doña Paz
> 8:38 La torre
> 9:31 La corona
> 11:55 Artabán
> 13:04 Siete de enero
> 13:29 La Junta
> 14:01 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #Reyes #RoscónDeReyes #PixelArt #Animación

## El short · `roscon-royale-short.mp4`
**Título:** ¿Y si la figurita del roscón abre los ojos? 👑 Ramiro Lagos #shorts

**Descripción:**
> Abre los ojos, pide su silla y para todos los relojes del pueblo. Seguimos ensayando para diciembre: después de Nochebuena y Nochevieja, toca Reyes 👑
>
> «Roscón Royale», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #Reyes #AlmagreStudios #Shorts #PixelArt #Animación

## Cómo se renderizó
A 60 fps son 51 383 fotogramas. Se hizo en tres tramos de vídeo sin sonido (`--sin-audio --desde 0 --hasta 285`, `285–570` y `570–fin`), una pasada aparte con el sonido entero (`--fps 2`, de la que solo se usa la pista de audio) y una unión con ffmpeg sin recodificar. Así cada tramo cabe en una tarea y, si uno falla, no se repite todo. El resultado a `--crf 18` pesaba 453 MiB; para enviarlo se recodificó a `-crf 20 -tune animation` (321 MiB, menos de un nivel de diferencia media por canal).
