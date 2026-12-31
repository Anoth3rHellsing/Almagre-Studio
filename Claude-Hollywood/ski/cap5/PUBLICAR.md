# Las desventuras de SKI · 5 · Los Huecos · textos para publicar

El capítulo, un short y cuatro miniaturas. Los dos vídeos salen del Exportador a partir de su HTML; las miniaturas ya están en PNG. `dist/` no se versiona: todo se rehace con las órdenes de abajo.

| Qué | Archivo | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap5.html` | 16:9, 12:48 |
| El short | `short/dist/ski-cap5-short.html` | 9:16 (1080×1920), 0:58 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-ojo.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-frio.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-estatua.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se rehacen y se exportan** (desde `ski/cap5`; el Exportador necesita `pip install playwright` y, en la nube, `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`; también vale el programa con ventana):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap5.html ../../peliculas/ski/ski-cap5-los-huecos.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap5-short.html ../../../peliculas/ski/ski-cap5-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** Los Huecos | Las desventuras de SKI #5

**Descripción:**
> Entre un mundo y el siguiente hay un pasillo. SKI creía que era la sala de espera. Resulta que es un almacén, que está cerrado por inventario y que hasta que no cuadre no sale nadie. 📦
>
> Lo primero que hace es apoyarse en una estantería. Clac. Y otra. Y otra. El pasillo no se acaba, y el dominó tampoco.
>
> Mientras tanto, la máscara lo cuenta pieza a pieza, un cofre lo mide con la lengua y una babosa con chistera, que ha entrado por debajo de la puerta, necesita un mozo de carga. Son nueve bultos. Negros. Rígidos. No se quejan. Y cada vez que SKI pregunta qué son, Grímr contesta lo mismo: «Hace frío.» 🥶
>
> El quinto capítulo de la serie: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Cerrado por inventario
> 1:30 Partida doble
> 2:35 El paseo
> 3:42 La visita
> 5:11 Los bultos
> 6:45 Documentación
> 7:54 La vuelta
> 9:33 Nueve bultos
> 10:46 El décimo sitio
> 11:47 El siguiente salto
> 12:30 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Los Huecos, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, la Recolectora, babosa, almacén, inventario, cerrado por inventario, dominó, estanterías, estatuas, pelusas, hace frío, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s.)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera.
- **A · «No lo sabe.» (la recomendada):** el ojo de la Recolectora, enorme, con SKI de cuerpo entero dentro de la pupila. Es la imagen más rara del capítulo, se reconoce a 160 px y la frase abre la pregunta (¿qué no sabe?) sin contestarla. Verde, blanco y violeta: no se parece a ninguna otra de la serie.
- **B · «Hace frío.»:** la máscara de cerca, con las runas encendidas, entre las cajas del almacén. Es la frase que se repite todo el capítulo y la cara llena el centro. La mejor candidata para la prueba A/B.
- **C · «No es una estatua.»:** SKI y, a su lado, uno de los Huecos, con su misma planta y la etiqueta del lote en la frente. Presenta el misterio del título. Se ve que se parecen, pero no dice quiénes son.

## El short · `ski-cap5-short.html`
**Título:** No te apoyes ahí. 📦 #shorts

**Qué es (0:58):**
- **0:00 · Clac:** el rótulo «NO TE APOYES AHÍ.» puesto desde el primer cuadro, con SKI delante de una estantería vacía. Se apoya. «Peores salas de espera he visto. En Bajamar había que coger núm...» · ¡CLAC! · caen en fila y unas pelusas huyen por delante · «...Ya parará.» · «No. El pasillo no se acaba.»
- **0:16 · Vuelve:** SKI escucha con la mano en la oreja: «¿Eso no se había ido por allí? ¿Por qué suena por delante?» · «El pasillo es redondo.» · «Has dicho que no se acababa.» · «Los redondos no se acaban.», con el dibujo a pluma del anillo · «Entonces lo que se cae... vuelve.» · «¿Cuánto tarda?» · «Se está anotando.»
- **0:37 · Estampida:** las pelusas pasan por encima de todo, SKI a saltitos para no pisar ninguna. «Peligro. Detrás.» · «¿Para quién?» · «Para el inventario.» · «¿¡Y para mí!?» · «También. Se anotaría.»
- **0:53 · Cartel:** la máscara se enciende sobre la fila de estanterías caídas, el logo de la serie, «5 · LOS HUECOS», que cae con un clac, y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no salen quiénes son los nueve, la llegada de las estanterías, la fila de los diez ni la salida.

**Descripción (YouTube Shorts):**
> Un mercenario se apoya en una estantería. El pasillo no se acaba. Las estanterías tampoco. 📦
>
> «Los Huecos», el capítulo 5 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando tiras algo sin querer y dices «ya parará» 📦 «Peligro. Detrás.» «¿Para quién?» «Para el inventario.» «¿¡Y para mí!?»
> Las desventuras de SKI · capítulo 5 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI en el aire, con los brazos en alto, en mitad de la estampida; «...YA PARARÁ.» y el filo verde agua de los shorts). El título pone el «No te apoyes ahí.»; la miniatura, la respuesta.

## Calendario propuesto
Sigue al del capítulo 4 (martes 19 de enero, 20:00): un capítulo cada dos semanas, el martes a la misma hora. Si el 4 se corrió una semana, todo esto se corre también.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 1 de febrero de 2027, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 2 de febrero, 20:00** | **Estreno del capítulo 5** como Premiere, con la miniatura A; al terminar, pantalla final y tarjeta del capítulo 4 apuntando al 5 | YouTube |
| Miércoles 3, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 3, ~20:00 | El mismo vídeo vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 6, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salió
| Tramo del short | Duración | LUFS integrados | Pico verdadero |
|---|---|---|---|
| Clac | 16,3 s | −15,1 | −1,9 dBTP |
| Vuelve | 21,5 s | −14,1 | −4,3 dBTP |
| Estampida | 15,4 s | −14,2 | −3,6 dBTP |
| Cartel | 5,2 s | −14,1 | −4,8 dBTP |
| **El short entero** | **58,4 s** | **−14,4** | **−1,9 dBTP** |

- Medido sobre el HTML final, con el render sin conexión de `short/pruebas/audio.js` y `ffmpeg -af ebur128=peak=true`. Falta medir el vídeo que salga del Exportador.
- Los tramos se igualaron con `NIVEL_SKS = [.97, .87, .97, .95]`. El primero se queda en −15 a propósito: con más nivel, el pico del CLAC se acerca a −1 dBTP en algunos renders.
- Barrido sin errores (234 instantes, uno cada 0,25 s, y unos 3000 cuadros seguidos alrededor de los cortes) y 345 eventos de audio sin errores.
- El anillo a pluma se recoloca para el vertical (`anilloSKS` en `short/src/50_short.js`): el dibujo de la película, a lo ancho y por debajo del bocadillo.
- Se miró la hoja de contacto, un cuadro por segundo más los de los cortes (`short/pruebas/out/hoja_final.png`), y las cuatro miniaturas, a tamaño real y a 320×180. Pendiente de oído humano.
