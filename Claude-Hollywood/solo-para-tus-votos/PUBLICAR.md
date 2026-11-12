# Solo para tus votos · textos para publicar

Dos vídeos: el episodio completo (horizontal, 1920×1080 a 60 fps, 11:12) y su short (vertical, 1080×1920 a 60 fps, 0:56). Los MP4 no se versionan: salen de `video.py --fps 60 --jobs 3` sobre `dist/solo-para-tus-votos.html` (de una vez: 40 296 fotogramas) y `video.py --vertical --fps 60` sobre el short ya vertical (`solo-para-tus-votos-short/`).

Las miniaturas salen de `solo-para-tus-votos-miniaturas/` (`python build.py` y `node pruebas/exportar.js`): `dist/miniatura-episodio.jpg` (1280×720, para YouTube) y `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## El episodio · `solo-para-tus-votos.mp4`
**Título:** Solo para tus votos | Ramiro Lagos #15

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #15 lo ordena.)

**Descripción:**
> Ciudad Rejilla celebra sus primeras elecciones. El problema es que nadie sabe qué es votar: «Lo hemos buscado en el archivo. No consta» 🗳️
>
> Se presentan Madame Dúplex, que promete las dos cosas (una con cada cara); Don Tarifa, que cobra dos almadólares por papeleta; y un becario sin nombre que se había equivocado de cola. Y un cuarto candidato que ha llegado de noche, ha pedido una gabardina, una fedora y una plastificadora, y dice llamarse Ramiro Lagos.
>
> No es Ramiro Lagos. Es su fotocopia. Y esta vez no se moja.
>
> El Ramiro de verdad no puede darle una patada: es observador electoral, y los observadores observan. No tocan.
>
> Capítulos:
> 0:00 La llegada
> 0:25 Títulos
> 0:36 La copistería
> 1:31 ¿Qué es votar?
> 2:38 Candidaturas
> 4:30 La campaña
> 5:40 El debate
> 6:47 La víspera
> 7:23 Se vota
> 7:59 El recuento
> 9:20 Quien firma, manda
> 10:23 De momento
> 10:58 Cartel
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #Elecciones #Oficina

## El short · `solo-para-tus-votos-short.mp4`
**Título:** Una fotocopia se presenta a las elecciones 🗳️ Ramiro Lagos #shorts

**Descripción:**
> «Necesito tu gabardina. Tu fedora. ...Y tu plastificadora.» La copia de Ramiro vuelve, se plastifica y se presenta a las elecciones con su nombre. Y el notario tiene que cotejarla con el original 🗳️
>
> «Solo para tus votos», el nuevo episodio de Ramiro Lagos, ya en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Elecciones

## Cómo se renderizó
A 60 fps son 40 296 fotogramas, en una sola tarea (`--fps 60 --jobs 3`, alrededor de una hora en la máquina de la sesión, sin GPU).
