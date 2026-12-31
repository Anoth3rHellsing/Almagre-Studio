# Las desventuras de SKI · 10 · Hace frío · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap10/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap10.html` | 16:9, 13:44 |
| El short | `short/dist/ski-cap10-short.html` | 9:16 (1080×1920), 0:58 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-lumbre.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-candil.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-peces.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap10.html ../../peliculas/ski/ski-cap10-hace-frio.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap10-short.html ../../../peliculas/ski/ski-cap10-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** Hace frío | Las desventuras de SKI #10

**Descripción:**
> SKI tiene que llevar una lumbre de un faro a otro sin que se apague. La lumbre se alimenta de conversación. Le pagan por hablar. 🔥
>
> El encargo se lo da un puerto entero de morsas que se saludan diciendo «Hace frío» y miran para otro lado en cuanto se les pregunta algo más. «Coger una lumbre, andar y dejarla. ¿Dónde está la trampa?» «No hay trampa.»
>
> Grímr también dice que hace frío. SKI no se lo cree, porque la última vez que lo dijo había nueve señores en una balda. Así que se sienta delante de un espejo, en una tienda de abrigos, y lo interroga. «¿Qué hay debajo del puerto?» «Nieve.» «¿Y debajo?» 🐟
>
> Con Pliego, Brusca, un farero que lleva diecinueve años dándole charla a una llama y se duerme a mitad de las frases, y un carnero que vende abrigos y no para de tiritar.
>
> Décimo capítulo, segundo de la segunda temporada: comedia de aventuras para adultos, en pixel art y con voces de bleeps. Abrigaos.
>
> Capítulos:
> 0:00 Intro
> 0:16 Suelo, en tres
> 1:04 El muelle
> 2:16 El farero
> 3:37 La bahía
> 4:52 La tienda de abrigos
> 6:00 Los tejados
> 6:47 El Faro Nuevo
> 8:32 Con prisa
> 8:57 Otra vez el muelle
> 10:26 Las nueve y cuarto
> 11:16 El rompeolas
> 13:06 El almacén
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Hace frío, segunda temporada, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, humor absurdo, fantasía, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, Candil, farero, faro, frailecillo, morsas, doña Amarra, Borrego, puerto helado, nieve, ventisca, invierno, lumbre, conversación, interrogatorio, peces, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es la «Intro», con casi 17. Varias llevan aquí un título neutro en vez del de la película, para no destripar nada: **no copies los nombres de escena del reproductor.**)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Son de la primera mitad: ninguna enseña ni insinúa lo que pasa después. Se miraron a tamaño real y a 320×180. No llevan los insertos ilustrados de la cara de SKI.
- **A · «Le pagan por hablar.» (la recomendada):** SKI en la nieve, con el farol en la mano y la lumbre crecida. La que mejor explica el capítulo.
- **B · «Lo principal es que no se aburra.»:** Candil, el farero, de cerca y con los ojos como platos. La mejor candidata para la prueba A/B.
- **C · «¿Y debajo?» «Peces.»:** el interrogatorio. SKI a media asta y su reflejo, cada frase encima de quien la dice.

## El short · `short/dist/ski-cap10-short.html`
**Título:** Le pagan por hablar. «Tenía que pasar.» 🔥 #shorts

**Qué es (0:58):**
- **0:00 · La lumbre:** el rótulo «LE PAGAN POR HABLAR» desde el primer cuadro, con SKI y el farol. «¿Y qué come?» · «Conversación.»
- **0:03 · Me pagan por hablar:** «A ver si lo entiendo. Me pagan por hablar.» · «Tenía que pasar.»
- **0:07 · El cofre:** «Hola. Un cofre entra en una taberna.» · llamarada · «¡Le gusta! ¡Por fin alguien!»
- **0:14 · El hombro:** en la ventisca. «¿Por qué suena?» · «El éter se endurece. Con el frío.» · «¿¡Y no me lo podías haber dicho!?» · «Te lo he dicho tres veces.» · «¿Cuándo?» · «Hace frío.» · «...Cuatro.»
- **0:33 · El interrogatorio:** «¿Qué me estás ocultando?» · «Nada.» · nieve, hielo, agua · «¿Y... debajo?» · «Peces.» · «¡Peces! ¡Ahora sale lo de los peces!» · puñetazo en la mesa y el farol por los aires
- **0:54 · Cartel:** la máscara, el logo de la serie, «10 · HACE FRÍO», EPISODIO COMPLETO EN EL CANAL y el farol encendido.

Sin destripes: no sale nada posterior al minuto 5:38 del capítulo.

**Descripción (YouTube Shorts):**
> Hay que llevarla de un faro a otro sin que se apague, y come conversación. 🔥
>
> «Hace frío», capítulo 10 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «¿Qué hay debajo del puerto?» «Nieve.» «¿Y debajo?» «Hielo.» «¿Y debajo?» 🐟
> Las desventuras de SKI · capítulo 10, completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI y la llamarada del farol, con «¿Y QUÉ COME?» «CONVERSACIÓN.» y el filo verde agua de los shorts).

## Cómo salió
Medido sobre el HTML del short (sin exportar todavía):

| Tramo | Entra | Dura | LUFS | Pico verdadero |
|---|---|---|---|---|
| La lumbre | 0:00,0 | 3,3 s | −14,1 | −4,6 dBTP |
| Me pagan por hablar | 0:03,3 | 4,5 s | −14,0 | −4,9 dBTP |
| El cofre | 0:07,9 | 6,7 s | −14,0 | −6,0 dBTP |
| El hombro | 0:14,6 | 19,1 s | −14,1 | −2,1 dBTP |
| El interrogatorio | 0:33,7 | 20,7 s | −14,1 | −4,4 dBTP |
| Cartel | 0:54,4 | 4,5 s | −14,1 | −3,4 dBTP |
| **El short entero** | | **58,90 s** | **−14,1** | **−2,1 dBTP** |

- Barrido sin errores (236 instantes, uno cada 0,25 s, y unos 4200 cuadros seguidos alrededor de los cortes) y 495 eventos de audio sin errores.
- Los tramos se igualaron con `NIVEL_SKS = [.94, .83, .73, 1, .78, .975]`.
- La película lleva el lado izquierdo de la mezcla ensordecido; el short lo quita (`MEZCLA10_SK.sordo`, en `short/src/50_short.js`). Lo panoramizado a propósito sigue en su sitio.
- Los insertos ilustrados de la cara de SKI que la película usa en el interrogatorio están cambiados por planos de su sprite y del reflejo, a la misma hora y con el mismo diálogo. En la segunda pregunta se le ve preguntar a él, que en la película queda en el borde del cuadro.
- En los tres primeros tramos el corte es seco, sin parpadeo a negro, para que el chiste vaya seguido.
- Se miró un cuadro por segundo del short y los de los cortes, y las miniaturas en grande y a 320×180. Pendiente de oído humano, y de medir el volumen en el MP4 cuando salga del Exportador.
