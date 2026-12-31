# Las desventuras de SKI · 6 · Paga doble · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap6/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap6.html` | 16:9, 11:43 |
| El short | `short/dist/ski-cap6-short.html` | 9:16 (1080×1920), 0:58 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-dos.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-cabra.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-canica.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap6.html ../../peliculas/ski/ski-cap6-paga-doble.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap6-short.html ../../../peliculas/ski/ski-cap6-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** Paga doble | Las desventuras de SKI #6

**Descripción:**
> Esta vez Grímr jura que no hay peligro. Solo que el sitio es grande. SKI cae en una casa de muñecas del tamaño de un mundo, donde él mide lo que un botón de camisa y una canica puede matarlo. Jugando. 🧸
>
> Abajo, en la alfombra, el Regimiento de Hojalata. Arriba, en el Salón de Té, la Corte de Porcelana. Llevan años en guerra por la única llave de cuerda de la casa, y a todos se les está acabando la cuerda. Los dos bandos quieren al mismo mercenario. Los dos pagan el doble de lo que pague el otro. SKI firma con los dos. 🔑
>
> Ahora tiene que estar en dos sitios a la vez, a un botón el viaje, con un gorro de papel para los de abajo y un tapete de ganchillo para las de arriba. ¿Qué puede salir mal? «¿Qué lleva en la cabeza?» «...Una servilleta. Es moda de fuera.»
>
> El sexto capítulo de la serie: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Es grande
> 1:00 El Regimiento
> 2:34 Las de arriba
> 4:47 El enredo
> 6:23 El rodapié
> 6:48 El tesoro
> 8:19 El rellano
> 10:19 La paga
> 11:06 El siguiente salto
> 11:24 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, Paga doble, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, comedia de enredo, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, casa de muñecas, juguetes, soldaditos de plomo, soldado de hojalata, muñeca de porcelana, juguetes de cuerda, llave de cuerda, doble contrato, montaplatos, oso de peluche, canica, cabra, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es «Se anota», con 18 s.)

## Las miniaturas del capítulo
Las tres salen de la propia película (cuadros sin bocadillos, con zum y oscurecidos donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Comprobadas a 320×180 y a 120 px de ancho.
- **A · «Cobro de los dos.» (la recomendada):** un solo SKI partido por un tajo violeta: la mitad izquierda está en el té, con la Marquesa; la derecha, en el Regimiento, con el Coronel. Cuenta el capítulo entero sin destripar nada, y es la de más color.
- **B · «Tiene usted mala cara.»:** Brusca, la cabra, en la fila de la revista con el gorro de papel de SKI, y el Coronel delante, que no nota nada. La más graciosa y la mejor candidata para la prueba A/B.
- **C · «¡Casi me mata! Jugando.»:** la canica, grande como una casa, y SKI delante con los brazos en alto. Enseña el tamaño del mundo. La más floja como reclamo del enredo (no salen ni el Coronel ni la Marquesa); buena para el aviso en Comunidad.

## El short · `short/dist/ski-cap6-short.html`
**Título:** ¿Cobrar de los dos bandos? «Pago el doble.» «¿El doble de qué?» 🔑 #shorts

**Qué es (0:58):**
- **0:00 · El de abajo:** el rótulo «¿COBRAR DE DOS BANDOS?» puesto desde el primer cuadro, sobre SKI y el Coronel Hojalata. «Caballero. Esta casa tenía una Llave. Una. Nos la robaron las de arriba. Sin ella, mis hombres se p... se pa». Se queda sin cuerda a media palabra y el ordenanza lo sacude. «...se paran. Tráigamela. Pago el doble.» · «¿El doble de qué?» · «De lo que paguen ellas.»
- **0:21 · La de arriba:** la Marquesa de Biscuit, tomando el té. «A lo que venía. Esta casa tenía una Llave. Nos la robaron los de abajo. Tráigamela. Pago el doble.» · «¿El doble de qué?» · «De lo que paguen ellos.»
- **0:33 · Los viajes:** la casa abierta por la mitad, con el montaplatos a un lado y la Corte encima del Regimiento al otro. SKI sube y baja cada vez más deprisa, con gorro abajo y sin él arriba, y el contador de botones no para de caer.
- **0:38 · La servilleta:** en uno de los viajes se le olvida quitarse el gorro. Todas lo miran, una muñeca se desmaya. «¿Qué lleva en la cabeza?» · «...Una servilleta. Es moda de fuera.»
- **0:47 · El camuflaje:** y abajo, con el tapete de ganchillo. «¿Y eso?» · «Camuflaje.» · «¿De qué?» · «De mesa.» · «...Ingenioso.»
- **0:53 · Cartel:** llueven botones sobre el papel pintado, la máscara se enciende, el logo de la serie, «6 · PAGA DOBLE» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no salen quién tiene la Llave, el rodapié, el rellano, el vals ni la paga.

**Descripción (YouTube Shorts):**
> Dos bandos de juguetes en guerra. Una sola llave. Y un mercenario que ha firmado con los dos. 🔑🧸
>
> «Paga doble», el capítulo 6 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando tienes dos trabajos y ninguno de los dos jefes lo sabe 🔑 «¿Qué lleva en la cabeza?» «...Una servilleta. Es moda de fuera.»
> Las desventuras de SKI · capítulo 6 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI en la puerta del té con el gorro de papel, con «¿QUÉ LLEVA EN LA CABEZA?» y el filo verde agua de los shorts). El título ya dice lo de los dos bandos; la miniatura enseña el lío.

## Calendario propuesto
Un capítulo cada dos semanas, el martes a las 20:00.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 1 de marzo de 2027, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 2 de marzo, 20:00** | **Estreno del capítulo 6** como Premiere, con la miniatura A; al terminar, pantalla final y tarjeta del capítulo 5 apuntando al 6 | YouTube |
| Miércoles 3, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 3, ~20:00 | El mismo vídeo vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 6, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salió
El vídeo todavía no se ha exportado; esto es lo medido en el HTML del short.

| Tramo del short | Duración | LUFS integrados | Pico verdadero |
|---|---|---|---|
| El de abajo | 21,6 s | −14,0 | −3,5 dBTP |
| La de arriba | 12,2 s | −13,8 | −4,5 dBTP |
| Los viajes | 4,8 s | −14,0 | −3,8 dBTP |
| La servilleta | 8,4 s | −14,0 | −5,4 dBTP |
| El camuflaje | 6,7 s | −14,0 | −6,7 dBTP |
| Cartel | 4,6 s | −14,0 | −5,0 dBTP |
| **El short entero** | **58,4 s** | **−14,0** | **−3,5 dBTP** |

- Medido sobre el HTML, con el render sin conexión de `short/pruebas/audio.js` y `ffmpeg -af ebur128=peak=true`. Falta medir el vídeo que salga del Exportador.
- Los tramos se igualaron con `NIVEL_SKS = [.96, .955, .995, .917, .927, .95]`.
- Barrido: 234 instantes (uno cada 0,25 s) y unos 4200 cuadros seguidos alrededor de los cortes, sin errores. 366 eventos de audio sin errores.
- La casa en corte se compone de otra forma en vertical (`casaSKS` en `short/src/50_short.js`): las mismas salas, vivas, más estrechas y en columna.
- La hoja de contacto, un cuadro por segundo más los de los cortes: `short/pruebas/out/hoja_final.png`. Pendiente de oído humano.
