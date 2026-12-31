# Las desventuras de SKI · 7 · La Compañía Gris · textos para publicar

Dos HTML (el capítulo y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el capítulo y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cap7/`) | Formato |
|---|---|---|
| El capítulo | `dist/ski-cap7.html` | 16:9, 12:14 |
| El short | `short/dist/ski-cap7-short.html` | 9:16 (1080×1920), 0:58 |
| Miniatura del capítulo · A (la recomendada) | `short/dist/miniaturas/miniatura-pagas.png` | 1280×720 |
| Miniatura del capítulo · B | `short/dist/miniaturas/miniatura-pim.png` | 1280×720 |
| Miniatura del capítulo · C | `short/dist/miniaturas/miniatura-rueda.png` | 1280×720 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1280×720 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el capítulo: `python build.py` y `python ../../exportador/motor.py dist/ski-cap7.html ../../peliculas/ski/ski-cap7-la-compania-gris.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cap7-short.html ../../../peliculas/ski/ski-cap7-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`).

## El capítulo
**Título:** La Compañía Gris | Las desventuras de SKI #7

**Descripción:**
> Hace seis mundos, el capitán Brann Hollvard dejó a SKI tirado en la nieve con una pierna rota. SKI lleva desde entonces ensayando lo que le va a decir. Hoy lo encuentra. Y Brann, que es contable, abre el cuaderno: «Tres pagas y una disculpa. Consta.» 📒
>
> La Compañía Gris ha llegado a la Fragua Honda, una ciudad de yunques en el fondo de un volcán, para desalojarla. El método es sencillo: abrir una compuerta al alba. Falta un hombre en la rueda, y el puesto está libre. Lo dejó vacante SKI. 🌋
>
> La paga es buena y esta vez incluye algo que nadie le había ofrecido nunca: el viaje de vuelta a casa. Abajo, un herrero ciego le da un golpecito con la uña a su espada. «Suena a mentira.»
>
> El séptimo capítulo de la serie: comedia de aventuras para adultos, en pixel art y con voces de bleeps.
>
> Capítulos:
> 0:00 Intro
> 0:16 Tres pagas y una disculpa
> 1:51 El encargo
> 2:57 La guardia
> 6:01 Que nadie la toque
> 8:21 Contabilidad
> 10:08 El tarro de vuelta
> 11:06 La caída
> 11:55 Se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #AlmagreStudios #PixelArt #Animación #AnimaciónParaAdultos #Fantasía

**Etiquetas:** Las desventuras de SKI, SKI, La Compañía Gris, Almagre Studios, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, fantasía, fantasía oscura, mercenario, compañía de mercenarios, máscara, Grímr, Brusca, Pliego, cofre mímico, Brann Hollvard, minotauro, trasgos, ogro, Pim, volcán, fragua, herrero, lava, exjefe, contabilidad, reencuentro, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es la «Intro», con 16 s.)

## Las miniaturas del capítulo
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Las frases se leen a 320 px de ancho.
- **A · «SKI: tres pagas y una disculpa» (la recomendada):** SKI, con la espada todavía en alto y la bolsa en la mano, delante de Brann, que le saca dos cabezas (más cerca que en la primera versión). Es la línea del cuaderno y el conflicto del capítulo en un vistazo, sin contar cómo acaba.
- **B · «Volví a buscarte.»:** el primer plano nuevo de Pim, el trasgo pequeño, abrazado a la pierna de SKI y mirando hacia arriba con los ojos como platos. La de más emoción y la de personaje más grande. La mejor candidata para la prueba A/B.
- **C · «Que nadie la toque.»:** SKI delante de la rueda de la compuerta, con la lava subiendo por el tubo y el cielo azul de antes del alba. Es la cláusula del contrato: no dice qué pasa con ella. La única azul de las cuatro.

## El short · `short/dist/ski-cap7-short.html`
**Título:** ¿Qué le dirías a tu exjefe? «Tenía tres partes.» 📒 #shorts

**Qué es (0:58):**
- **0:00 · El discurso:** el rótulo «¿QUÉ LE DIRÍAS A TU EXJEFE?» puesto desde el primer cuadro, sobre SKI desenvainando a la espalda del minotauro que lo abandonó. «Me dejaste en la nieve. [...] Llevo seis mundos pensando lo que te iba a decir cuando...» · Brann abre el cuaderno: «SKI. Tres pagas y una disculpa. Consta.» · «Tres pagas. Con intereses.» · «...Me has estropeado el discurso.» · «¿Era largo?» · «Tenía tres partes.» · «¿Y la disculpa?» · «Este trimestre no hay partida para disculpas.»
- **0:37 · La Compañía:** unos ojos en la oscuridad y los trasgos que salen corriendo. «¡Es SKI!» «¡Está vivo!» «¡Me debes una ronda!»
- **0:42 · La vacante:** «Me falta un hombre en la rueda. El último que tuve se me quedó en una loma.» · «...Era yo.» · «Por eso sé que el puesto está libre.»
- **0:52 · Cartel:** la máscara se enciende entre ascuas, el logo de la serie, «7 · LA COMPAÑÍA GRIS» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no salen la guardia, la fragua, lo que pasa en la rueda, las cuentas del final, el tarro ni la caída.

**Descripción (YouTube Shorts):**
> Seis mundos ensayando lo que le iba a decir al jefe que lo dejó tirado en la nieve. El jefe es contable. Y lo tiene todo apuntado. 📒🌋
>
> «La Compañía Gris», el capítulo 7 de Las desventuras de SKI, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> Cuando por fin te encuentras a tu exjefe y traes el discurso preparado 📒 «¿Era largo?» «Tenía tres partes.»
> Las desventuras de SKI · capítulo 7 completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #fantasia #LasDesventurasDeSKI

**Miniatura del short:** `miniatura-short.png` (el primer plano de Brann, de frente y mirando a cámara, con «¿QUÉ LE DIRÍAS A TU EXJEFE?» y el filo verde agua de los shorts).

## Calendario propuesto
Un capítulo cada dos semanas, el martes a las 20:00.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 15 de marzo de 2027, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 16 de marzo, 20:00** | **Estreno del capítulo 7** como Premiere, con la miniatura A; al terminar, pantalla final y tarjeta del capítulo 6 apuntando al 7 | YouTube |
| Miércoles 17, ~13:00 | El short, con enlace al capítulo como vídeo relacionado | YouTube Shorts |
| Miércoles 17, ~20:00 | El mismo vídeo vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 20, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salió
Segunda versión, rehecha sobre el capítulo revisado. Medido sobre el HTML del short (aún sin vídeo; falta anotar los datos del MP4 cuando salga del Exportador):

| Tramo | Entra | Dura | LUFS integrados | Pico verdadero |
|---|---|---|---|---|
| El discurso | 0:00,0 | 37,6 s | −14,0 | −3,9 dBTP |
| La Compañía | 0:37,6 | 4,9 s | −14,0 | −7,7 dBTP |
| La vacante | 0:42,5 | 10,0 s | −14,0 | −5,2 dBTP |
| Cartel | 0:52,5 | 5,2 s | −14,0 | −5,0 dBTP |
| **El short entero** | | **57,66 s** | **−14,0** | **−3,9 dBTP** |

- Barrido sin errores (231 instantes, uno cada 0,25 s, y unos 3000 cuadros seguidos alrededor de los cortes) y 347 eventos de audio sin errores. La mezcla por tramos se conserva: `NIVEL_SKS = [.945, .66, 1.02, .955]`.
- Los tramos son los mismos; el tercero entra 0,3 s más tarde, en el corte nuevo del capítulo.
- Los primeros planos dibujados aparte (Brann, SKI y la bolsa) se recortaban por el centro en vertical. El short los vuelve a dibujar en una rejilla alta (`ALTO_SKS`, en `short/src/50_short.js`): se ve la cabeza entera, con los cuernos, y el bocadillo queda por encima.
- El capítulo ya enseña la bolsa en la mano de SKI: el arreglo que la reponía en el short se ha quitado.
- Se miró un cuadro por segundo y los de los cortes (`short/pruebas/out/hoja_final.png`), y las miniaturas a tamaño real y a 320×180. Pendiente de oído humano.
