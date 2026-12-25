# Las desventuras de SKI · 12 · El anterior · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap12/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap12.html` | 16:9, 15:20 |
| El short | `short/dist/ski-cap12-short.html` | 9:16 (1080×1920), 0:55 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-otravez.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-sopa.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-posada.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap12.html ../../peliculas/ski/ski-cap12-el-anterior.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap12-short.html ../../../peliculas/ski/ski-cap12-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** El anterior | Las desventuras de SKI #12

**Descripción:**
> SKI llega a una posada de caracoles que está al final de un camino. Le abre la dueña, le mira la máscara y suelta el aire. «Bienvenido otra vez.» 🐌
>
> Él no ha estado aquí en su vida. Va a decirlo, tiene ya la boca abierta, y entonces huele la olla. «La última vez era usted más alto.» «...Es la humedad. Encoge.»
>
> Ha dicho que sí por la sopa. Ahora le preguntan por la rodilla, le piden la canción de siempre y un niño con barba le devuelve un botón que le prestó. A la entrada, un huésped muy viejo ha empezado a avisarle de algo. Va por la tercera letra.
>
> La mesa está puesta y huele de maravilla. «¿Y a qué hora se cena?» «Cuando esté.» 🍲
>
> El duodécimo capítulo, cuarto de la segunda temporada: comedia de aventuras para adultos, en pixel art y con voces de bleeps. Se ruega paciencia.
>
> Capítulos:
> 0:00 Intro
> 0:16 ¿Peligro?
> 0:46 Otra vez
> 1:42 El de siempre
> 3:37 La mesa puesta
> 4:50 Cuando esté
> 6:50 Antes de cenar
> 9:16 Un rato más
> 10:08 Enseguida
> 11:49 El felpudo
> 12:55 El escalón
> 14:06 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, El anterior, segunda temporada, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia seca, fantasía, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, Doña Calma, Don Sosiego, caracoles, caracol, posada, taberna, sopa, perejil, aquí no tenemos prisa, malentendido, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es la «Intro», con casi 17. Ocho llevan aquí un título neutro en vez del de la película, para no destripar nada: **no copies los nombres de escena del reproductor.**)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Son de los cuatro primeros minutos. Se miraron reducidas a 320×180.
- **A · «Bienvenido otra vez.» (la recomendada):** Doña Calma de cerca, con los ojos enormes y las gafas a media asta, encantada de ver a alguien a quien no conoce.
- **B · «Ha dicho que sí por la sopa.»:** SKI con la mano en la boca, la mesa puesta detrás y los caracoles mirándolo. Es la que cuenta el lío; la candidata para la prueba A/B.
- **C · «Aquí no tenemos prisa.»:** la posada, una concha del tamaño de una iglesia, al caer la tarde, con SKI diminuto en la puerta. La más tranquila; va bien para la pestaña Comunidad.

## El short · `short/dist/ski-cap12-short.html`
**Título:** Le reciben como a un cliente de toda la vida. Nunca ha estado aquí. 🐌 #shorts

**Qué es (0:55):**
- **0:00 · Otra vez:** el rótulo «NUNCA HA ESTADO AQUÍ.» puesto desde el primer cuadro, sobre Doña Calma de cerca. «Bienvenido otra vez.» · «¿Otra vez?» · «La última vez era usted más alto.» · SKI huele la olla y se levanta con los ojos cerrados · «Tiene la cena hecha.» · «...Es la humedad. Encoge.» · «Yo de esto no doy fe.» · «No des fe. Da conversación.»
- **0:20 · La de siempre:** «¿Y la rodilla?» · «Ahí va.» · «Era la otra.» · «Cántenos la de siempre.» · la canta fatal, a gritos, y se emocionan · «Igual que entonces.»
- **0:38 · La cena:** «¿Y a qué hora se cena?» · «Cuando esté.» · «¿Qué le falta?» · «El perejil.» · todos asienten, nadie se sienta y a SKI le suenan las tripas.
- **0:49 · Cartel:** la posada a oscuras, la máscara se enciende, el logo de la serie, «12 · EL ANTERIOR» y EPISODIO COMPLETO EN EL CANAL. Suena el final de la canción que SKI acaba de destrozar, esta vez bien tocado.

Sin destripes: no sale nada posterior al 3:57 del capítulo.

**Descripción (YouTube Shorts):**
> «Bienvenido otra vez.» No ha estado nunca, pero hay sopa. 🐌
>
> «El anterior», el capítulo 12 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «La última vez era usted más alto.» «...Es la humedad. Encoge.» 🐌
> Las desventuras de SKI, capítulo 12, completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI cantando a voces delante de la lumbre, con «NUNCA HA ESTADO AQUÍ.» y el filo verde agua de los shorts).

## Cómo salió
Medido sobre el HTML del short (sin exportar todavía):

| Tramo | Entra | Dura | LUFS | Pico verdadero |
|---|---|---|---|---|
| Otra vez | 0:00,0 | 20,7 s | −14,0 | −3,3 dBTP |
| La de siempre | 0:20,7 | 17,8 s | −14,0 | −6,1 dBTP |
| La cena | 0:38,5 | 11,1 s | −14,0 | −3,0 dBTP |
| Cartel | 0:49,6 | 5,4 s | −13,9 | −3,8 dBTP |
| **El short entero** | | **54,97 s** | **−14,0** | **−3,0 dBTP** |

- Barrido sin errores (220 instantes, uno cada 0,25 s, y unos 3000 cuadros seguidos alrededor de los cortes) y 615 eventos de audio sin errores.
- Los tramos se igualaron con `NIVEL_SKS = [.945, .74, .82, .61]`. La película lleva el lado izquierdo de la mezcla más apagado; en el short se quita, como en el del 8.
- Todos los planos llevan el encuadre vertical puesto a mano: el automático se quedaba con SKI y dejaba fuera a los caracoles que hablan. El primer plano de Doña Calma se pinta aparte, más pequeño, porque a la altura del vertical solo cabía un ojo.
- La carga se queda en la mitad (de 62 a 30 s, una sola medida de cada una y con otros trabajos en la máquina) al quitar los pasos de las escenas que no salen. Se compararon 55 cuadros del short y las cuatro miniaturas con la carga entera: iguales (la mayor diferencia, 3 de 255 en cinco cuadros).
- Se miró un cuadro por segundo (`short/pruebas/out/hoja_final.png`) y los de los cortes. Pendiente de oído humano, y de medir el volumen en el MP4 cuando salga del Exportador.
