# Las desventuras de SKI · Especial · El hombre de la espada barata · textos para publicar

El cruce con Ramiro Lagos. Dos HTML (el especial y el short) y cuatro miniaturas. **Los vídeos no están hechos:** el especial y el short salen del Exportador a partir de su HTML. `dist/` no se versiona.

| Qué | Archivo (desde `ski/cruce/`) | Formato |
|---|---|---|
| El especial | `dist/ski-cruce.html` | 16:9, 12:00 |
| El short | `short/dist/ski-cruce-short.html` | 9:16 (1080×1920), 0:57,6 |
| Miniatura del especial · A (la recomendada) | `short/dist/miniaturas/miniatura-cara.png` | 1920×1080 |
| Miniatura del especial · B | `short/dist/miniaturas/miniatura-pelea.png` | 1920×1080 |
| Miniatura del especial · C | `short/dist/miniaturas/miniatura-raro.png` | 1920×1080 |
| Miniatura del short | `short/dist/miniaturas/miniatura-short.png` | 1920×1080 |

**Cómo se hacen los vídeos** (con la ventana del Exportador o con `exportador/motor.py`, que necesita `pip install playwright`):
- el especial: `python build.py` y `python ../../exportador/motor.py dist/ski-cruce.html ../../peliculas/ski/ski-cruce-el-hombre-de-la-espada-barata.mp4 --fps 60 --w 1920 --h 1080 --navegadores 2`;
- el short: `cd short && python build.py` y `python ../../../exportador/motor.py dist/ski-cruce-short.html ../../../peliculas/ski/ski-cruce-short.mp4 --fps 60 --w 1080 --h 1920`;
- las miniaturas: `cd short && node pruebas/miniaturas.js` (salen en `short/dist/miniaturas/`; pesan unos 3 MB: si YouTube no acepta alguna por el tamaño, se guarda en JPG).

## El especial
**Título:** El hombre de la espada barata, con Ramiro Lagos | Las desventuras de SKI · Especial

(«Ramiro Lagos» va delante de la barra a propósito. La web de Almagre Studios mira lo que hay detrás: si lo encuentra ahí, mete el vídeo en la saga de Ramiro. Sin número: el especial no cuenta en ninguna de las dos series.)

**Descripción:**
> La máscara de SKI sabe medir el peligro, y nunca se equivoca. Esta vez hay un contrato firmado y sellado: «Retirar un ánade». Un ánade es un pato. Por fin uno fácil. «Peligro. Máximo.» 🦆
>
> SKI ha caído en Almagre, el pueblo de Ramiro Lagos, donde los vecinos son tazas, cafeteras y torrijas y el raro es él. Aquí todo cuesta «Nada», y eso le da muy mala espina: «¿Dónde está la trampa?» 🗡️
>
> Un pato con sombrero que conoce catorce maneras de sacarte de su estanque («Trece duelen»). Un bar donde el tiempo ha vuelto a pasar. Una fuente. Y, cuando cae la tarde, alguien que cruza la plaza cojeando, con capa y con espada.
>
> El cruce de las dos series de Almagre Studios: SKI, Brusca, Pliego y Grímr en el mundo de Ramiro Lagos, después del final de su historia. No hace falta haber visto ninguna. (\* Este capítulo no consta.)
>
> 🦆 ¿Vienes por SKI y te ha caído bien el pato? Todos los casos de Ramiro Lagos, agente de A.G.U.A.: https://almagrestudios.com/#ramiro
> 🗡️ ¿Vienes por Ramiro? Las desventuras de SKI, desde el principio: [enlace a la lista de reproducción de la serie]
>
> Capítulos:
> 0:00 Cabecera
> 0:16 No hay nadie
> 1:25 Peligro máximo
> 2:49 Tres maneras
> 4:55 La silla libre
> 5:48 La pelea
> 7:55 Cuando deja de llover papel
> 9:06 De noche, en la plaza
> 10:39 Las diez y pico
> 11:44 No se anota
>
> Una producción de Almagre Studios. Animación, música y voces de 8 bits hechas solo con código: un HTML, Canvas y WebAudio. Sin imágenes, sin muestras y sin librerías.
>
> #LasDesventurasDeSKI #RamiroLagos #AlmagreStudios #PixelArt #Animación #Crossover

**Etiquetas:** Las desventuras de SKI, SKI, Ramiro Lagos, El hombre de la espada barata, crossover, cruce, especial, Almagre Studios, Almagre, serie animada, animación para adultos, pixel art, animación pixel art, comedia de aventuras, comedia negra, parodia de espías, fantasía, mercenario, detective, pato, pato con sombrero, espada, máscara, Grímr, Brusca, Pliego, cofre mímico, Tequila, Rosa, Doña Paz, fuente, cine negro, animación hecha con código, Canvas, WebAudio, 8 bits, chiptune

(Las marcas de tiempo salen de las escenas de `src/07_dialogos.js`, en el orden de `ESCENAS_SK` de `src/99_pelicula.js`, redondeadas hacia abajo al segundo. Todas duran más de 10 s: la más corta es «No se anota», con casi 16. Dos llevan aquí un título neutro en vez del de la película («Lo que falta» y «Vale por una silla»), para no destripar nada: **no copies los nombres de escena del reproductor.**)

**Falta un dato:** el enlace a la lista de reproducción de SKI de la descripción. No está escrito en ningún `PUBLICAR.md` ni en el resto del repositorio; se pone al publicar.

**Enlaces cruzados al publicar:**
- pantalla final del especial: a la izquierda, la lista de *Las desventuras de SKI*; a la derecha, la de *Ramiro Lagos*;
- comentario fijado: «¿Equipo pato o equipo espada torcida?», con los dos enlaces;
- en los dos últimos episodios de Ramiro (*Alta voz* y *Dr. No Consta*), una tarjeta que apunte al especial. Es el público que ya conoce al pato;
- el especial entra en la lista de SKI entre los capítulos 5 y 6. En la de Ramiro va al final, como extra: transcurre después de *Alta voz*.

## Las miniaturas del especial
Las tres salen de la propia película (un cuadro sin bocadillos, con zum y oscurecido donde va el texto), con el logo de la serie y la letra pixel de la cabecera. Ninguna enseña ni insinúa cómo acaba. Se comprobaron reducidas a 320×180.
- **A · «Peligro: máximo.» (la recomendada):** el Bar Tequila en blanco y negro y, en color, Ramiro y SKI cara a cara, enormes. SKI, con los ojos como platos. El chiste (el peligro es el pato) se entiende sin conocer ninguna de las dos series.
- **B · «¿Sabes pelear?»:** la fuente, casi de noche; SKI con la espada en alto, Ramiro a sus pies y los SKIs de papel a los dos lados. La de acción, y la candidata para la prueba A/B. Ramiro sale pequeño.
- **C · «Aquí el raro eres tú.»:** la plaza a pleno sol y SKI de cuerpo entero entre los vecinos, que le llegan por la cintura. La más luminosa; no sale Ramiro. Va bien para la pestaña Comunidad.

## El short · `short/dist/ski-cruce-short.html`
**Título:** Esta máscara nunca se equivoca. Y le tiene miedo a un pato 🦆 #shorts

**Qué es (0:57,6):**
- **0:00 · La foto:** el rótulo «ESTA MÁSCARA NUNCA SE EQUIVOCA» puesto desde el primer cuadro, sobre la máscara de cerca. «Peligro.» · SKI desenvaina y gira sobre sí mismo; una mariposa se le posa en la espada · «¿Dónde?» · «En la foto.» · la foto: un pato con sombrero · «...Es un pato.» · «Máximo.» · «Tú lo que tienes es miedo a los patos.» · «...Respeto.»
- **0:16 · El estanque:** el pato de la foto, a un palmo. «Máximo.» · «Lleva sombrero.» · «Por eso.» · «Lagos.» · «¿Qué lagos? Esto es un estanque.»
- **0:27 · La fuente:** tres golpes que no dan; el pato le pisa la espada; SKI tira (¡ÑEEEC!), sale despedido, hace equilibrios en el borde, lo consigue, sonríe y ¡PAF!, ¡CHOF! La máscara tenía razón.
- **0:42 · Espalda con espalda:** rodeados de SKIs de papel. «¿Sabes pelear?» · «Cobro por ello.» · «No he preguntado eso.» · y el molino.
- **0:52 · Cartel:** la máscara, a la que le cae encima el sombrero de Ramiro; el logo de la serie, «CON RAMIRO LAGOS · EL HOMBRE DE LA ESPADA BARATA» y EPISODIO COMPLETO EN EL CANAL.

Sin destripes: no sale quién es el de papel, ni el gigante, ni «Tú.», ni nada posterior al minuto 7:29.

**Descripción (YouTube Shorts):**
> La máscara mide el peligro y nunca falla. Hoy señala a un pato. 🦆🗡️
>
> «El hombre de la espada barata», el especial en que SKI cae en el mundo de Ramiro Lagos, completo en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio. Almagre Studios.
>
> #LasDesventurasDeSKI #RamiroLagos #Shorts #PixelArt #Animación #AlmagreStudios

**Texto para Reels y TikTok** (sin «#shorts»):
> «Peligro.» «¿Dónde?» «En la foto.» «...Es un pato.» «Máximo.» 🦆🗡️
> Las desventuras de SKI × Ramiro Lagos · el especial completo en YouTube (Almagre Studios).
>
> #pixelart #animacion #comedia #pato #RamiroLagos #LasDesventurasDeSKI

**Miniatura del short:** `short/dist/miniaturas/miniatura-short.png` (la máscara de cerca, con los ojos encendidos, y al lado la foto del pato con sombrero; «ESTA MÁSCARA NUNCA SE EQUIVOCA» y el filo verde agua de los shorts).

## Calendario propuesto
Dos semanas después del capítulo 5 (martes 2 de febrero) y dos antes del 6 (martes 2 de marzo), a la hora de siempre.

| Cuándo | Qué | Dónde |
|---|---|---|
| Lunes 15 de febrero de 2027, ~18:00 | Aviso del estreno en la pestaña Comunidad, con la miniatura C | YouTube |
| **Martes 16 de febrero, 20:00** | **Estreno del especial** como Premiere, con la miniatura A; al terminar, pantalla final a las dos series y tarjeta del capítulo 5 apuntando al especial | YouTube |
| Miércoles 17, ~13:00 | El short, con enlace al especial como vídeo relacionado | YouTube Shorts |
| Miércoles 17, ~20:00 | El mismo vídeo vertical con el texto de Reels y TikTok | Instagram Reels, TikTok |
| Sábado 20, ~12:00 | Si la A rinde por debajo de lo habitual a las 72 h, se prueba la B | YouTube |

## Cómo salió
Medido en el HTML del short, sin exportar todavía (el render sin conexión de la propia página, con `ffmpeg -af ebur128=peak=true`):

| Tramo | Desde | Dura | LUFS integrados | Pico verdadero |
|---|---|---|---|---|
| La foto | 0:00,0 | 16,9 s | −14,0 | −4,9 dBTP |
| El estanque | 0:16,9 | 10,6 s | −14,1 | −4,9 dBTP |
| La fuente | 0:27,5 | 14,7 s | −14,1 | −2,6 dBTP |
| Espalda con espalda | 0:42,2 | 10,2 s | −14,0 | −3,5 dBTP |
| Cartel | 0:52,4 | 5,2 s | −14,0 | −4,7 dBTP |
| **El short entero** | | **0:57,6** | **−14,0** | **−2,6 dBTP** |

- Barrido sin errores: 231 instantes (cada 0,25 s) y unos 3600 cuadros seguidos alrededor de los cortes. 407 eventos de audio sin errores.
- Los tramos se igualaron con `NIVEL_SKS = [.92, .89, 1.18, .955, .955]`. La fuente, que es casi todo silencio, salía a −15,2 LUFS y con un pico de −0,7 dBTP: al subirla, cada golpe lleva un respiro de un cuarto de segundo (`GOLPES_SKS`).
- La foto del pato, que en la película se dibuja por el alto del cuadro, se rehízo por el ancho para que salga entera en vertical. Casi todos los planos llevan el encuadre a mano.
- Se miró un cuadro por segundo del short (`short/pruebas/out/hoja_final.png`) y los de los cortes, y las miniaturas a tamaño real y a 320×180.
- **Al exportar, falta:** volver a medir el pico verdadero del MP4 (el AAC lo puede subir) y escucharlo, que nadie lo ha hecho todavía.
