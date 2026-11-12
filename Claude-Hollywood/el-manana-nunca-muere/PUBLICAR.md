# El mañana nunca muere · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 8:11) y su short (vertical, 1080×1920 a 60 fps, 0:58). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/el-manana-nunca-muere.html` (de una vez: 29 449 fotogramas) y `video.py --vertical --fps 60` sobre el short ya vertical (`el-manana-nunca-muere-short/`).

Las miniaturas salen de `el-manana-nunca-muere-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `el-manana-nunca-muere.mp4`
**Título:** El mañana nunca muere | Ramiro Lagos #14

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #14 lo ordena.)

**Descripción:**
> En Ciudad Rejilla ya no manda nadie. Ni Junta, ni rey, ni jefe. Y aun así, a las ocho en punto, tres mil becarios hacen cola para fichar. ¿Por qué? Porque nadie les ha dicho que paren 📎
>
> «¿Quién manda hoy?» «No pone.» «¿Y qué hacemos?» «Lo de ayer.»
>
> Lina fue la becaria 47. Ahora vuelve a la Torre Sinergia a por la 48, que coge el autobús cada madrugada porque el reloj le sella la tarjeta al salir: «MAÑANA · 8:00». Esta vez no hay villano al que darle una patada (Ramiro lo intenta; no funciona). El enemigo es la costumbre. Y contra eso solo sirven una pregunta pequeña, un formulario mal usado y tres mil aviones de papel.
>
> Quédate hasta el final. En el tejado hay un charco que se está secando.
>
> Capítulos:
> 0:00 Lo de ayer
> 0:24 Títulos
> 0:35 El siete
> 1:09 Línea 7
> 1:59 El reloj de fichar
> 2:52 Quien firma, manda
> 4:03 La ventana
> 5:08 Tres mil
> 5:58 A contestar
> 6:33 Alba
> 7:21 Lunes
> 7:44 El tejado
> 7:57 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #Oficina #AvionesDePapel

## El short · `el-manana-nunca-muere-short.mp4`
**Título:** Ya no hay jefe. ¿Por qué siguen yendo? 📎 Ramiro Lagos #shorts

**Descripción:**
> «¿Es una orden?» «No. Es… una noticia.» «Las noticias llegan por circular.» Tres mil becarios, cero jefes y un reloj de fichar que dice «MAÑANA · 8:00» 📎
>
> «El mañana nunca muere», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Oficina

## Cómo se renderizó
A 60 fps son 29 449 fotogramas: esta vez cupo en una sola tarea (`--fps 60 --jobs 3`, unas dos horas en la máquina de la sesión, sin GPU), sin partir en tramos como «Roscón Royale».
