# Las desventuras de SKI · 9 · El mundo callado · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap9/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap9.html` | 16:9, 11:50 |
| El short | `short/dist/ski-cap9-short.html` | 9:16 (1080×1920), 0:53 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-palabra.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-retraso.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-hablo.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap9.html ../../peliculas/ski/ski-cap9-el-mundo-callado.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap9-short.html ../../../peliculas/ski/ski-cap9-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** El mundo callado | Las desventuras de SKI #9

**Descripción:**
> Doña Lirona tiene un libro de la biblioteca en casa y hay que devolverlo. Se lo llevó una tarde. «¿Con retraso?» «...Cuarenta años.» 📕
>
> La biblioteca es una ciudad entera, se llama Sordina y allí no se puede hacer ruido. El contrato lo deja claro: «Devolver un libro en su sitio. Sin decir una palabra dentro de la ciudad. Tres avellanas.»
>
> A SKI le parece un encargo fácil. «Puedo estar callado. Estoy callado muchísimas veces.» Grímr recuerda una. «Estabas inconsciente.» 🤫
>
> Así que SKI cruza la ciudad más silenciosa del mundo con un libro envuelto en trapos y una pizarrita colgada del cuello. Y como él no puede contestar, Grímr decide que hoy habla él. No sabe de qué. Tiene un chiste a medias.
>
> Con Pliego, Brusca, una pelusa y muchos topillos bibliotecarios que llevan un cartel de SHHH y saben usarlo.
>
> Primer capítulo de la segunda temporada: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Aviso
> 0:51 Cuarenta años
> 2:20 La puerta de fieltro
> 3:03 Hoy hablo yo
> 5:13 El coro
> 6:17 La butaca
> 7:37 La sala grande
> 9:23 En corro
> 10:26 De vuelta
> 11:34 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, El mundo callado, segunda temporada, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, doña Lirona, topillos, pelusa, Sordina, biblioteca, bibliotecarios, silencio, libro, cuarenta años de retraso, avellanas, contrato, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, redondeadas hacia abajo al segundo. Cuatro llevan aquí un título neutro en vez del de la película, para no destripar nada: **no copies los nombres de escena del reproductor.**)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Son de los cuatro primeros minutos. Se miraron también reducidas a 320×180.
- **A · «Ni una palabra.» (la recomendada):** SKI recién llegado a la ciudad, con la mano levantada y la boca abierta, y a su lado un topillo con el cartel de SHHH.
- **B · «Cuarenta años de retraso.»:** doña Lirona de cerca, con las manos juntas, y el paquete encima de la mesa. La candidata para la prueba A/B.
- **C · «Un cofre entra en una taberna.»:** el chiste de Grímr. SKI, parado entre estanterías y sin poder contestar; delante, Pliego, que es un cofre.

## El short · `short/dist/ski-cap9-short.html`
**Título:** ¿Puedes estar callado? «Estoy callado muchísimas veces.» 🤫 #shorts

**Qué es (0:53):**
- **0:00 · El encargo:** el rótulo «¿PUEDES ESTAR CALLADO?» desde el primer cuadro, sobre doña Lirona. «No se puede hablar.» · «¿Mucho rato?» · le miran todos · «¿Qué?» · «Nada.» · «Puedo estar callado. Estoy callado muchísimas veces.» · «Una.» · «¿Cuándo?» · «Estabas inconsciente.»
- **0:16 · La puerta:** «Últimas palabras.» · «Son esas.» · «No, no, que me quedan. Tengo aquí varias. Para empezar, ¿quién...» · y se cierra la puerta.
- **0:23 · Dentro:** «No puedes contestar.» · SKI asiente · «...Interesante.» · «Entonces hoy hablo yo.»
- **0:35 · El chiste:** «Un cofre entra en una taberna.» · SKI se para en seco · «No sé cómo sigue. Nunca lo has terminado.»
- **0:48 · Cartel:** la máscara se enciende, el logo de la serie, «9 · EL MUNDO CALLADO» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no sale nada posterior al minuto 4:02 del capítulo.

**Descripción (YouTube Shorts):**
> A SKI le han prohibido hablar. Grímr ha visto un hueco. 🤫
>
> «El mundo callado», el primer capítulo de la segunda temporada de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «Puedo estar callado. Estoy callado muchísimas veces.» «Una.» «¿Cuándo?» «Estabas inconsciente.» 🤫
> Las desventuras de SKI · empieza la segunda temporada, completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI asomado al hueco de la puerta redonda, con «¿PUEDES ESTAR CALLADO?» y el filo verde agua de los shorts).

## Cómo salió
Medido sobre el HTML del short (sin exportar todavía):

| Tramo | Entra | Dura | LUFS | Pico verdadero |
|---|---|---|---|---|
| El encargo | 0:00,0 | 16,2 s | −13,9 | −4,7 dBTP |
| La puerta | 0:16,2 | 7,4 s | −14,0 | −2,9 dBTP |
| Dentro | 0:23,6 | 11,5 s | −14,2 | −2,0 dBTP |
| El chiste | 0:35,0 | 13,4 s | −14,4 | −1,9 dBTP |
| Cartel | 0:48,4 | 4,8 s | −13,9 | −3,7 dBTP |
| **El short entero** | | **53,18 s** | **−14,1** | **−1,9 dBTP** |

- Barrido sin errores (213 instantes, uno cada 0,25 s, y unos 3600 cuadros seguidos alrededor de los cortes) y 413 eventos de audio sin errores.
- Los tramos se igualaron con `NIVEL_SKS = [.77, .785, 2.95, 3.1, .63]`. Los dos de dentro de la ciudad van casi en silencio en la película y aquí suben unos 9 dB: es lo primero que hay que escuchar.
- La película lleva el lado izquierdo de la mezcla apagado; el short lo quita entero (`m9SordoSK = () => 0`). La voz de Grímr dentro de la ciudad sigue cargada a la izquierda, a propósito: en esos dos tramos el canal izquierdo sale unos 3,4 dB por encima del derecho.
- La carga se recortó a lo que se usa: 82 cuadros de los cuatro tramos, comparados con los de la película, salen idénticos.
- Se miró un cuadro por segundo del short y los de los cortes (`short/pruebas/out/hoja_final.png`), y las miniaturas en grande y a 320×180. Pendiente de oído humano, y de medir el volumen en el MP4 cuando salga del Exportador.
