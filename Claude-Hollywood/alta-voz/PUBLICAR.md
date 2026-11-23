# Alta voz · textos para publicar

Dos vídeos:
- **la película completa**: horizontal, 1920×1080 a 60 fps, 32:30;
- **su short**: vertical, 1080×1920 a 60 fps.

Los MP4 no se versionan:
- la película sale de `video.py --fps 60 --jobs 2` sobre `dist/alta-voz.html`;
- el short, de `video.py --fps 60` sobre `alta-voz-short/dist/alta-voz-short.html`, que ya está en vertical.

Las miniaturas salen de `alta-voz-miniaturas/` (`python build.py` y `node pruebas/exportar.js`):
- `dist/miniatura-pelicula.jpg` (1280×720, para YouTube);
- `dist/miniatura-short.jpg` (1080×1920, la portada del short).

## La película · `alta-voz.mp4`
**Título:** Alta voz | Ramiro Lagos #21 · La película final

(La web de Almagre Studios separa solo «Título | subtítulo»: con «Ramiro Lagos» en el subtítulo va a su saga y el #21 la ordena.)

**Descripción:**
> Viernes, ocho de la mañana. En Almagre, los vecinos desaparecen en cajas de ARCHIVO, camino de un camión. La Copia 3 ha firmado la orden: copiar Almagre entero. 📦
>
> La Copia de Ramiro se acuerda del León del Caño y abre la llave del pilón. El Barón lanza a Ramiro al camión en marcha. El Capitán Niebla da la alarma y el Dr. Beige organiza la evacuación.
>
> Y entonces, por los altavoces de la bóveda: «Buenos días, Almagre».
>
> La voz no es la Dirección. No consta en ningún organigrama. Lleva sesenta años hablando por todos los altavoces de Rejilla, y tiene una sola orden: que nada cambie. 🔊
>
> Para pararla hay que entrar en la Torre Sinergia: con los sifones del Conde, a tres mil becarios que dejan de ser plantilla, con Monsieur Botones bajándolos planta a planta y con Piloto, la llama que no se apaga.
>
> «Para que nada cambie.» «Todo cambia.»
>
> Capítulos:
> 0:00 Jornada idéntica
> 2:06 Títulos
> 2:16 La mañana de Almagre
> 3:53 El estanque
> 4:45 La plaza
> 7:21 El camión
> 9:00 La bóveda
> 9:40 Buenos días, Almagre
> 11:01 El expediente
> 11:41 El espejo
> 13:12 Piloto
> 14:14 Las diez
> 15:20 El siete
> 15:48 Sinergia
> 17:31 Plantilla
> 19:13 Protocolo 7
> 19:59 Planta 100
> 20:42 La cúpula
> 23:13 Rejilla, sola
> 24:19 Por la mañana
> 25:15 Los bajos de la imprenta
> 26:05 Las diez y uno
> 27:31 Lo que no se apaga
>
> Con esta película se despide Ramiro Lagos. Gracias por haber llegado hasta aquí, por cada «Cuac» y por cada «Casi». Todo lo bueno tiene su final. 🦆🕯️
>
> Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías. Incluye la canción final, «Lo que no se apaga».
>
> #RamiroLagos #AlmagreStudios #PixelArt #Animación #PelículaFinal #LoQueNoSeApaga

## El short · `alta-voz-short.mp4`
**Título:** La voz que lo controlaba todo… era una máquina 🔊 Ramiro Lagos #shorts

(Dura 0:59. Abre con el gancho: la bocina sobre Rejilla, «LA VOZ QUE LO CONTROLABA TODO…», y el corte a la máquina de 1962, «…ERA UNA MÁQUINA». Siguen seis momentos de la película: «Buenos días, Almagre», la planta 100, «¿Enciendo?» «Hoy sí.», la cúpula, el abrazo al amanecer y el bar. Cierra con el cartel, sin decir que vuelve.)

**Descripción:**
> Sesenta años hablando por todos los altavoces de una ciudad, con una sola orden: que nada cambie. «Para que nada cambie.» «Todo cambia.» 🕯️
>
> «Alta voz», la película final de Ramiro Lagos, completa en el canal. Todo lo bueno tiene su final.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación

## Cómo se renderizó
**La película:** 117 017 fotogramas a 60 fps, en dos tramos (`--fps 60 --jobs 2`, para dejar memoria al short). El contenedor se reinició con el 72 % hecho y no se repitió entero:
- el sonido ya estaba terminado;
- de las dos partes a medias se rescataron 84 171 fotogramas sin recodificar, hasta el último fotograma clave completo de cada una;
- los 32 846 que faltaban se renderizaron en tres navegadores, en 37 minutos (unos 15 fotogramas por segundo).

Unidas las seis partes con el sonido, el MP4 pesa 2,0 GB y dura 32:30. Sale a −14,9 LUFS con un pico real de −1,3 dBFS. Están todos los fotogramas en orden salvo los 3 últimos (0,05 s del fundido a negro, que `-shortest` corta igual que en un render normal). Las cinco uniones se revisaron fotograma a fotograma.

**El short:** 3547 fotogramas (59 s) en 8 minutos, cuando la película ya había terminado. Pesa 52 MB y sale a −14,7 LUFS con −3,1 dBFS de pico real. Ninguno de los dos necesitó retocar el audio.
