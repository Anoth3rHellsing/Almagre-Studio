# Las desventuras de SKI · 11 · Etiqueta · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap11/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap11.html` | 16:9, 13:26 |
| El short | `short/dist/ski-cap11-short.html` | 9:16 (1080×1920), 0:58 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-note.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-charla.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-hilo.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap11.html ../../peliculas/ski/ski-cap11-etiqueta.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap11-short.html ../../../peliculas/ski/ski-cap11-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** Etiqueta | Las desventuras de SKI #11

**Descripción:**
> La Condesa viuda de Entretela busca acompañante. El contrato cabe en una línea: «Un baile. Hasta que acabe. Que no se note nada raro. Un botón.» SKI pregunta si el botón es de oro. Es de nácar. 🎩
>
> El baile es en el Palacio Ropero, un armario del tamaño de una ciudad donde vive la alta sociedad de las polillas. Tienen unos modales exquisitos y varias cosas que no se mencionan: de qué murió el marido de la Condesa, qué ha pasado con las cortinas y a qué hora se cena. «Aquí no se come. Se charla.»
>
> SKI no está nervioso. Lo ha dicho él. Pero la mano se le estira sola, tira un paragüero y va dejando gotas por el suelo encerado, así que se pasa la fiesta detrás de una maceta, de un biombo y de lo que haya. «No me había fijado en la cola.» «Yo tampoco. Desde que ha entrado.» 🪴
>
> Con Pliego haciendo de mueble, Brusca comiéndose las etiquetas de los abrigos, una pelusa a la que todos llaman Su Alteza y Grímr, que está aprendiendo a decir «por favor».
>
> Tercer capítulo de la segunda temporada: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Percha
> 0:52 Este
> 1:55 Se te nota
> 2:47 No he visto nada
> 4:27 Uno, dos, tres
> 5:24 En el balcón
> 6:29 Otro vals
> 7:17 Eso no se dice
> 8:13 Mala educación
> 10:19 En el salón
> 11:49 Un cofre entra en una taberna
> 12:46 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Etiqueta, segunda temporada, Almagre Studios, serie animada, animación para adultos, pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, la Condesa, el Barón de Pana, polillas, Palacio Ropero, armario, baile, vals, buenos modales, pelusa, contrato, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es la «Intro», con casi 17. Seis llevan aquí un título neutro en vez del de la película, de 5:24 a 11:49, para no destripar nada: **no copies los nombres de escena del reproductor.**)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, encuadrado de nuevo y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Son de los primeros cuatro minutos y medio: ninguna enseña ni insinúa lo que pasa después. Se comprobaron reducidas a 320×180.
- **A · «Que no se note.» (la recomendada):** SKI acaba de estornudar en una polvera. En la pared del salón se ha quedado su silueta, en polvos y con el brazo en alto; él está al lado, muy quieto, mirando a otra parte.
- **B · «Aquí no se come. Se charla.»:** la Condesa de cerca, de luto, con las antenas abiertas y cara de no pensar repetirlo. La mejor candidata para la prueba A/B.
- **C · «No sé de qué me habla.»:** el Barón de Pana, con los ojos como platos y un hilo rojo colgando de la boca. La que mejor se lee en pequeño; va bien para la pestaña Comunidad.

## El short · `short/dist/ski-cap11-short.html`
**Título:** «¿Quién se ha muerto?» SKI va a un baile de etiqueta 🎩 #shorts

**Qué es (0:58):**
- **0:00 · La pregunta:** el rótulo «ESO NO SE PREGUNTA.» puesto desde el primer cuadro, sobre SKI. «¿Quién se ha muerto?» · a un caballero se le cae el monóculo en la copa · «Mi marido.» · «Vaya. ¿De qué?» · «De un disgusto.» · «¿Qué disgusto?» · «...De bolitas.» · se desmaya uno · «¿Bolitas de naft...?» · se desmayan tres más.
- **0:16 · Los nervios:** detrás del perchero. «¿Qué le pasa a esto?» · «Estás nervioso.» · «No estoy nervioso.» · la mano se estira y tira el paragüero · «¿Hace eso siempre?» · «Hace lo que tú haces por dentro.» · «¿Y no puede hacerlo por dentro?» · «No. Lo siento mucho.»
- **0:35 · La cena:** «¿Se ha comido usted mi capa?» · el salón entero se vuelve · el Barón sorbe el hilo · «...No sé de qué me habla.» · «Aquí no se come. Se charla.» · «¿Y a qué hora se cena?» · «A ninguna. Sería reconocerlo.» · «Qué lástima.»
- **0:53 · Cartel:** la máscara se enciende, el logo de la serie, «11 · ETIQUETA» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no sale nada posterior al minuto 4:27 del capítulo.

**Descripción (YouTube Shorts):**
> Un baile de etiqueta, una viuda y tres preguntas que no había que hacer. 🎩
>
> «Etiqueta», el capítulo 11 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «¿Quién se ha muerto?» «Mi marido.» «Vaya. ¿De qué?» «De un disgusto.» 🎩
> Las desventuras de SKI · capítulo 11, completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI señalando a la Condesa, sentada y de luto, con «¿QUIÉN SE HA MUERTO?» y el filo verde agua de los shorts).

## Cómo salió
Medido sobre el HTML del short (sin exportar todavía). El tercer tramo lleva un salto dentro del mismo plano fijo: se quita la pregunta de Grímr («¿A qué hora se cena?»), que SKI repite.

| Tramo | Entra | Dura | LUFS | Pico verdadero |
|---|---|---|---|---|
| La pregunta | 0:00,0 | 16,8 s | −14,0 | −1,8 dBTP |
| Los nervios | 0:16,8 | 18,9 s | −14,0 | −2,9 dBTP |
| La cena (hasta «Se charla.») | 0:35,6 | 10,0 s | −14,0 | −2,9 dBTP |
| La cena, sigue | 0:45,6 | 7,4 s | −14,0 | −4,1 dBTP |
| Cartel | 0:53,1 | 4,7 s | −13,9 | −3,4 dBTP |
| **El short entero** | | **57,76 s** | **−14,0** | **−1,8 dBTP** |

- El «clin» del monóculo pasaba de −1 dBTP en algunas pasadas y va dos decibelios más bajo que en la película.
- Los tramos se igualaron con `NIVEL_SKS = [.785, .93, 1.035, .895, .99]`, sobre la ganancia que la película ya da a cada escena.
- Barrido sin errores (232 instantes, uno cada 0,25 s, y unos 3600 cuadros seguidos alrededor de los cortes) y 306 eventos de audio sin errores.
- La carga pinta solo los planos del short, en vez de todo el capítulo. Se compararon 38 cuadros y las cuatro miniaturas con las dos cargas (`?carga=todo` es la entera): idénticos, píxel a píxel.
- Los primeros planos del caballero, del Barón y de la Condesa se pintan centrados en la película; en vertical se corren con `PPX_SKS`, y `build.py` lo aplica al vuelo sin tocar los módulos del capítulo.
- La película lleva el lado izquierdo de la mezcla más apagado; en el short se quita, como en el del 8, y los dos canales suenan parejos.
- Se miró un cuadro por segundo del short y los de los cortes (`short/pruebas/out/hoja_final.png`), y las miniaturas a tamaño real y a 320×180. Pendiente de oído humano, y de medir el volumen en el MP4 cuando salga del Exportador.
