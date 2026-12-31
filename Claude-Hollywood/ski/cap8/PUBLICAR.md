# Las desventuras de SKI · 8 · La factura · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap8/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap8.html` | 16:9, 12:46 |
| El short | `short/dist/ski-cap8-short.html` | 9:16 (1080×1920), 0:57 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-pagar.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-especie.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-huelga.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap8.html ../../peliculas/ski/ski-cap8-la-factura.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap8-short.html ../../../peliculas/ski/ski-cap8-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** La factura | Las desventuras de SKI #8 (final de temporada)

**Descripción:**
> SKI estaba a un paso de casa. Ahora está en un almacén, sentado en el suelo, con la pierna cruzada y en huelga. No pelea, no salta y no se rompe nada. «¿Has avisado con tiempo?» 📋
>
> Para levantarlo hace falta algo que Grímr no ha dicho nunca. Y para dejar un pedido en la ventanilla hace falta que alguien la atienda: el cartel dice «Vuelvo en un momento» y tiene varios siglos de polvo.
>
> Cuando por fin abren, hay un problema. El titular no está al corriente de pago. Le han ido quitando piezas durante siete capítulos y ahora le cobran el almacenaje, en una factura que se cae del mostrador y sigue por el pasillo. «Guardar cuesta, querido. Hay que quitar el polvo.» 🧾
>
> SKI, Pliego, Brusca, la Recolectora y unas pelusas muy ofendidas ponen las cuentas de toda la temporada encima del mostrador. Línea por línea.
>
> El octavo capítulo cierra la primera temporada: comedia de aventuras para adultos, en pixel art y con voces de bleeps. Quédate hasta el final del todo.
>
> Capítulos:
> 0:00 Intro
> 0:16 Huelga
> 2:12 La ventanilla
> 3:30 Cotejar
> 5:53 Pagar
> 7:44 En el mostrador
> 8:19 Cláusulas
> 10:06 El impreso
> 10:41 La nave
> 11:23 ¿Listo?
> 12:05 Se anota
> 12:23 Después de la tarjeta
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, La factura, final de temporada, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, máscara, Grímr, Brusca, Pliego, cofre mímico, la Recolectora, babosa, pelusas, almacén, ventanilla, burocracia, vuelvo en un momento, factura, huelga, almacenaje, ábaco, contrato, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es la «Intro», con casi 17. Seis llevan aquí un título neutro en vez del de la película, para no destripar nada: **no copies los nombres de escena del reproductor.**)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Son de la primera mitad: ninguna enseña ni insinúa el final. Se comprobaron reducidas a 320×180.
- **A · «Final de temporada: toca pagar.» (la recomendada):** SKI con los ojos como platos delante de la ventanilla, la factura colgando del mostrador y la Recolectora detrás con su ábaco. La única que dice que es el final de temporada.
- **B · «Se admite pago en especie.»:** la Recolectora, enorme, al otro lado del cristal, con los ojos pegados al cartel de «Vuelvo en un momento», que se lee entero. La mejor candidata para la prueba A/B.
- **C · «Estoy en huelga.»:** SKI de cuerpo entero, sentado en el suelo con la pierna estirada y los ojos a media asta. La más sencilla y la que mejor se lee en pequeño; va bien para la pestaña Comunidad.

## El short · `short/dist/ski-cap8-short.html`
**Título:** ¿Cuánto cuesta guardar una mano? «Hay que quitar el polvo.» 🧾 #shorts

**Qué es (0:57):**
- **0:00 · El almacenaje:** el rótulo «¿CUÁNTO CUESTA GUARDAR UNA MANO?» puesto desde el primer cuadro, sobre la Recolectora, de cerca, en la ventanilla de PEDIDOS. «No se admiten pedidos nuevos si el titular no está al corriente de pago.» · «¿Al corriente de qué?» · «Del almacenaje.» · el rollo cae, rueda y se pierde por el almacén · «La factura.» · «¿Me estáis cobrando por guardar lo que me habéis quitado?» · «Guardar cuesta, querido. Hay que quitar el polvo.»
- **0:26 · El cotejo:** Pliego lee, SKI comprueba los frascos. «Índice derecho. Las dunas.» · «Un cactus. Empezó él.» · «Mano derecha, entera. Las dunas.» · «Por una caravana. Y por una espada normal.» · el frasco de la mano se enciende.
- **0:38 · El total:** «Siete estancias, diez piezas, polvo aparte. Total...» · a Pliego se le cae la lengua · «No tengo eso.» · «Se admite pago en especie.» · y SKI parpadea.
- **0:51 · Cartel:** la máscara se enciende, el logo de la serie, «8 · LA FACTURA» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no sale nada posterior al minuto 6:10 del capítulo.

**Descripción (YouTube Shorts):**
> Primero le quitaron la mano. Ahora le cobran por guardarla. 🧾
>
> «La factura», el final de la primera temporada de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «¿Me estáis cobrando por guardar lo que me habéis quitado?» «Guardar cuesta, querido. Hay que quitar el polvo.» 🧾
> Las desventuras de SKI · final de temporada, completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (SKI en el pasillo, delante del frasco encendido de «Mano dcha.», con «¿CUÁNTO CUESTA GUARDAR UNA MANO?» y el filo verde agua de los shorts).

## Calendario propuesto
Dos semanas después del capítulo 7 (martes 16 de marzo), el martes a la misma hora.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 29 de marzo de 2027, ~18:00 | Aviso del final de temporada en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 30 de marzo, 20:00** | **Estreno del capítulo 8** como Premiere, con la miniatura A; al terminar, pantalla final hacia la lista de la temporada entera, y tarjeta del capítulo 7 apuntando al 8 | YouTube |
| Miércoles 31, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 31, ~20:00 | El mismo vídeo vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Viernes 2 de abril, ~20:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salió
Segunda versión, rehecha sobre el capítulo revisado. Medido sobre el HTML del short (sin exportar todavía):

| Tramo | Entra | Dura | LUFS | Pico verdadero |
|---|---|---|---|---|
| El almacenaje | 0:00,0 | 26,9 s | −13,9 | −5,8 dBTP |
| El cotejo | 0:26,9 | 12,0 s | −14,1 | −3,6 dBTP |
| El total | 0:38,8 | 13,1 s | −14,0 | −4,2 dBTP |
| Cartel | 0:51,9 | 4,8 s | −14,0 | −4,5 dBTP |
| **El short entero** | | **56,69 s** | **−14,0** | **−3,6 dBTP** |

- Barrido sin errores (227 instantes, uno cada 0,25 s, y unos 3000 cuadros seguidos alrededor de los cortes) y 298 eventos de audio sin errores.
- Los tramos se igualaron con `NIVEL_SKS = [.9, .93, .99, .77]` (el tercero, más corto que antes, salía medio decibelio alto con el valor viejo).
- Encuadres nuevos en casi todos los planos: la Recolectora, más cerca y con los ojos por debajo de su bocadillo; el papel, hasta la esquina; Pliego, en cuadro cuando lee las dos líneas; SKI sin cortar en «El total». El primer bocadillo espera a 0,4 s para que el cuadro 0 salga limpio.
- Los créditos de la película llevan una mezcla distinta en el lado izquierdo; el cartel del short la quita y los dos canales salen iguales.
- Se miró un cuadro por segundo del short y los de los cortes (`short/pruebas/out/hoja_final.png`), y las miniaturas a tamaño real y a 320×180. Pendiente de oído humano, y de medir el volumen en el MP4 cuando salga del Exportador.
