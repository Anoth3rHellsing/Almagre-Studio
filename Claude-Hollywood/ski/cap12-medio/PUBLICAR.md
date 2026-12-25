# Las desventuras de SKI · 12 ½ · Papel mojado · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap12-medio/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap12-medio.html` | 16:9, 12:30 |
| El short | `short/dist/ski-cap12-medio-short.html` | 9:16 (1080×1920), 0:54 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-papel.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-dragon.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-techo.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos.** Este capítulo y su short dibujan el cartón con WebGL: en la ventana del Exportador hay que elegir **«Dibujar con: Gráfica (experimental)»**. Con «Procesador» también sale, pero tarda muchísimo. Con órdenes (hace falta `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap12-medio.html ../../peliculas/ski/ski-cap12-medio-papel-mojado.mp4 --fps 60 --w 1920 --h 1080 --dibujo grafica`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap12-medio-short.html ../../../peliculas/ski/ski-cap12-medio-short.mp4 --fps 60 --w 1080 --h 1920 --dibujo grafica`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** Papel mojado | Las desventuras de SKI #12 ½

**Descripción:**
> SKI se cae dentro de un libro. «Aquí no hay nada.» Entonces se abre la página, con el pueblo entero de pie. «Retiro lo dicho.» 📖
>
> Es un libro desplegable. «¿Es todo de papel?» «Todo. Usted también.» «¿Yo? Qué va.» Se pone de canto y desaparece.
>
> Los vecinos llevan toda la vida en la misma página, porque están pegados a ella. La tiene que pasar alguien de fuera. SKI pregunta cuánto cuesta y le dicen que nada, y eso no le ha pasado nunca. Pliego, mientras tanto, conoce a su familia. Y se está nublando. ☔
>
> Más adelante hay un dragón y un caballero que se quedaron atascados a mitad de una pelea. «¿Eg uté e quien tiga?»
>
> El capítulo doce y medio, entre el doce y el trece: comedia de aventuras para adultos, con voces de bleeps y, solo por esta vez, hecha de cartón. Se ruega pisar flojito.
>
> Capítulos:
> 0:00 Intro
> 0:14 Cuatro minutos callado
> 0:46 Retiro lo dicho
> 1:49 La familia
> 2:27 Una nube
> 3:32 Llueve
> 4:39 El mar
> 5:04 El castillo
> 6:12 La página siguiente
> 7:44 Paso uno
> 8:49 Un rato al sol
> 9:38 Paso siete
> 11:37 El almacén
> 12:04 La tarjeta
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas, WebGL y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Papel mojado, segunda temporada, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, 2.5D, comedia de aventuras, comedia seca, fantasía, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, Doña Doblez, grulla de papel, origami, papiroflexia, libro desplegable, libro pop-up, cartón, papel, dragón, caballero, lluvia, animación hecha con código, Canvas, WebGL, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es la «Intro», con 14. Siete llevan aquí un título neutro en vez del de la película, para no destripar nada: **no copies los nombres de escena del reproductor.**)

## Las miniaturas del capítulo
Las tres salen de la propia película (una hora sin bocadillos, vista desde otra cámara y oscurecida donde va el texto), con el logo de la serie y la letra pixel de la cabecera. En ninguna sale la cara de SKI ilustrada de cerca. Se miraron reducidas a 320×180.
- **A · «Todo es de papel. Usted también.» (la recomendada):** Doña Doblez se lo dice a SKI en la plaza del pueblo. Se entiende el mundo entero de un vistazo.
- **B · «¿Eg uté e quien tiga?»:** el dragón con la boca atascada y su lengüeta de TIRE. La más rara y la de más color; la candidata para la prueba A/B.
- **C · «Llueve. Y somos de papel.»:** SKI tapa a Doña Doblez con el cuerpo, bajo la lluvia. La más seria; va bien para la pestaña Comunidad.

## El short · `short/dist/ski-cap12-medio-short.html`
**Título:** Se ha caído en un libro donde todo es de papel. Él dice que no. 📖 #shorts

**Qué es (0:54):**
- **0:00 · De papel:** el rótulo «TODO ES DE PAPEL. ÉL TAMBIÉN.» puesto desde el primer cuadro, con SKI en la plaza y Doña Doblez entrando a saltitos. «¡Visita! Pise flojito, que se marca.» · «¿Es todo de papel?» · «Todo. Usted también.» · «¿Yo? Qué va.» · se gira, es un canto, y no está · «¿Decía?» · se mira en la fuente · «Tengo una goma.» · «Te queda bien.»
- **0:21 · La tía Factura:** «¿Este lado arriba?» (la flecha va hacia abajo) · «¡Es del papel! ¡Miradle el cartón! ¡Es de los nuestros!» · «Señora, yo soy de madera.» · «¿Y la madera qué es?»
- **0:31 · El abuelo:** «Tú eres igualito que tu» · se cierra de golpe · «¿Que mi qué? ¿Que mi QUÉ?»
- **0:36 · El dragón:** «¿Eg uté e quien tiga?» · «¿Qué?» · «¡De ga gengüeta!» · SKI tira · «...Ay. Gracias.»
- **0:49 · Cartel:** el pueblo de noche con papelillos que caen, la máscara se enciende, el logo de la serie, «12 ½ · PAPEL MOJADO» y EPISODIO COMPLETO EN EL CANAL. Suena el final del vals del pueblo.

Sin destripes: no sale nada posterior al 5:19 del capítulo, ni lo de la lluvia.

**Descripción (YouTube Shorts):**
> «¿Es todo de papel?» «Todo. Usted también.» «¿Yo? Qué va.» 📖
>
> «Papel mojado», el capítulo 12 ½ de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas, WebGL y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «Señora, yo soy de madera.» «¿Y la madera qué es?» 📦
> Las desventuras de SKI, capítulo 12 ½, completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #papercraft #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI, una lámina con su goma, mirándose en la fuente, con «TODO ES DE PAPEL. ÉL TAMBIÉN.» y el filo verde agua de los shorts).

## Cómo salió
Medido sobre el HTML del short (sin exportar todavía):

| Tramo | Entra | Dura | LUFS | Pico verdadero |
|---|---|---|---|---|
| De papel | 0:00,0 | 21,1 s | −14,0 | −3,8 dBTP |
| La tía Factura | 0:21,1 | 10,4 s | −14,0 | −3,0 dBTP |
| El abuelo | 0:31,5 | 4,9 s | −13,9 | −3,8 dBTP |
| El dragón | 0:36,4 | 12,7 s | −14,0 | −2,2 dBTP |
| Cartel | 0:49,0 | 5,4 s | −13,9 | −3,6 dBTP |
| **El short entero** | | **54,43 s** | **−13,9** | **−2,2 dBTP** |

- Barrido sin errores (218 instantes, uno cada 0,25 s, y 208 cuadros seguidos alrededor de los cortes) y 564 eventos de audio sin errores. Se miró un cuadro por segundo.
- Los tramos se igualaron con `NIVEL_SKS = [.86, .91, .8, .99, .84]`. La película lleva el lado izquierdo de la mezcla más apagado; en el short se quita, como en los anteriores.
- El encuadre vertical lo abre el motor de cartón; once tomas llevan además un retoque a mano (`short/src/carton/90_encuadre.js`), sobre todo para que los bocadillos no tapen a quien habla.
- El sonido se renderiza en trozos de 8 s como mucho, con 1 s de antes que se tira, y se pega.
- Pendiente de oído humano, de verlo en una tarjeta gráfica de verdad y de medir el volumen en el MP4 cuando salga del Exportador.
