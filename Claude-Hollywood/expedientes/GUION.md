# Los Expedientes de Ramiro Lagos · ocho shorts verticales para promocionar la serie

Serie de **ocho shorts (9:16, 35–45 s cada uno)** con escenas de la saga de Ramiro Lagos. Cada short es un **expediente**: un villano, su plan, el mejor chiste, la regla del mundo y el clímax cortado justo antes de resolverse. Todas las escenas son de las películas originales, dibujadas por ellas a su hora y reencuadradas en vertical por el motor (`25_vertical.js`), como la campaña de *Agua pasada* (`campana-final/`). Encima va la capa del expediente: gancho, etiqueta, parpadeo en los cortes y la tarjeta final del archivo.

## Qué buscamos y cómo lo busca cada short

| Objetivo | Qué hace el short |
|---|---|
| **Retención** (que vean el short entero) | En el primer segundo, un golpe grave y el sello del expediente sobre la imagen más fuerte. Gancho en dos líneas grandes los tres primeros segundos. Cortes cada 2–6 s. El clímax se **corta antes de resolverse**: la resolución está en el episodio completo. Entre 35 y 45 s. |
| **Interacción** (comentarios y votos) | Cada tarjeta final hace **una pregunta de dos respuestas** que se contesta con una palabra en comentarios, y el canal la fija como primer comentario. Las preguntas son confesiones cotidianas (¿tú también te secas en los pantalones?), no preguntas de examen. |
| **Suscripciones** | Es una **serie numerada** (1/8 … 8/8): la tarjeta dice cuál es el **próximo expediente**, así que suscribirse sirve para algo concreto. El botón de suscribirse es **Monsieur Botones**, como en la presentación del canal: «Solo uno. Ding». La idea que se repite y avanza: el **cajón del archivo se llena** un expediente más en cada short, y todas las carpetas llevan el **mismo sello de la gota**, que solo se explica en el octavo. |

**Regla de la serie.** Nadie cuenta un final. El short termina en la pregunta del clímax («¿Por qué no… funciono?», «¿Original o copia?», «¡Las estatuas no estornudan!» «Esta, sí») y la tarjeta remata: *Cómo acaba: el episodio completo, en el canal.*

**Sin spoilers del final de temporada.** El expediente 8 (*Agua pasada*) enseña el sello en todos los casos, la Junta por teléfono, «Necesito ayuda» y la pelea de recreativa, pero **no la puerta que se abre ni quién es el Gran Grifo**. Lo mismo que hizo la campaña del estreno.

## La forma de cada short (igual en los ocho)

| Tiempo | Qué se ve | Qué se oye |
|---|---|---|
| 0:00–0:00.4 | Arranca ya en la toma 1 (la imagen más fuerte), desde negro muy corto. Arriba a la izquierda cae la **etiqueta**: `EXPEDIENTE Nº 1 · DOCTOR BEIGE` (línea pequeña: `LOS EXPEDIENTES DE RAMIRO LAGOS · 1/8`). | Golpe grave + **sello** (un *clac* seco de tampón) + el *tic* de la gota. |
| 0:00.4–0:03 | El **gancho**: dos líneas en grande, en la **mitad de abajo** (en vertical, la caja de diálogo va arriba). Entra con un golpe de escala y se va en 0,3 s. | Dos teclas de máquina de escribir al entrar cada línea. |
| 0:03–(fin − 6 s) | Las tomas de la película, 5–8 cortes. En cada corte, un **parpadeo negro** de 0,14 s. El sonido de cada toma es el de la película (eventos y lechos a la hora de la película). | El *tic* de gota en cada corte. |
| últimos 6 s | **La tarjeta del archivo** (abajo). | Cajón que se abre, carpeta que cae, sello, teclas, el *ding* de Botones, un acorde que se queda y fundido a negro en 0,35 s. |

Los textos del gancho y de la tarjeta no usan comillas «» (la fuente pixel no las tiene) y cada línea cabe en el ancho de un móvil (unas 18 letras en grande, 30 en pequeño).

### La tarjeta del archivo (6 s)

Fondo: el **archivador de A.G.U.A.** (verde agua del cuartel, como el metal de la película) con un cajón abierto en el que se ven las carpetas. Es la idea que avanza: en el expediente 1 hay una carpeta; en el 8, ocho, y en todas se ve la pestaña con su número y el **sello de la gota** en rojo. Los elementos, de arriba abajo y en el orden en que aparecen:

1. **(0–1 s)** La carpeta del expediente cae sobre el cajón y recibe el **sello**: `CASO Nº N` y, debajo, en rojo y torcido, `¿CÓMO ACABA?`. Sonido: carpeta + *clac* del tampón.
2. **(1–1.6 s)** Línea: `EPISODIO COMPLETO EN EL CANAL` y el nombre de la película (`LICENCIA PARA GRAZNAR`).
3. **(1.6–3.6 s)** **La pregunta**, en dos o tres líneas grandes, con `RESPONDE EN COMENTARIOS` en pequeño. Teclas de máquina de escribir, una por línea.
4. **(3.6–5.6 s)** Abajo, en una banda: **Monsieur Botones** (el sprite del elenco, `ELENCO.botones`, con los pilotos rosas) junto a `SUSCRÍBETE · SOLO UNO`; suena su *ding* y se le encienden los pilotos. A su lado, `PRÓXIMO EXPEDIENTE: EL BARÓN SECAMANOS` (en el 8: `TEMPORADA COMPLETA EN EL CANAL`).
5. **(5.65–6 s)** Fundido a negro.

Todo en la **zona segura** del móvil: nada por debajo del 82 % de la altura ni pegado al borde derecho (ahí van los botones de YouTube, TikTok e Instagram); la etiqueta de arriba no baja del 3 % ni sube de ahí.

## Los ocho expedientes

Las tomas se eligen **en la película compilada**, no en este guion: los tiempos de abajo son los del guion por tiempos de cada película y los de `DLG` (`node pruebas/vertical.js dist/x.html --dlg` los lista). Cada toma empieza 0,3 s antes de la primera frase y termina 0,2–0,4 s después de la última. Las frases que se citan tienen que **oírse enteras** (que el corte no pise los bleeps). Las duraciones son objetivos, no camisas de fuerza: si una toma necesita un segundo más para que se entienda, se le da.

### Expediente 1/8 · ¿Quién es Ramiro Lagos? · *Licencia para graznar* (≈ 38 s)
Para quien llega sin saber nada: un pato en un estanque que resulta ser el mejor agente de A.G.U.A.
- **Etiqueta:** `EXPEDIENTE Nº 1 · RAMIRO LAGOS`.
- **Gancho:** `TODOS CREEN` / `QUE ES SOLO UN PATO`.
- **Tomas:**
  1. El estanque, de noche. Dos becarios con un objeto gris: «¿Y ese pato?» · «Es un pato. Los patos no ven nada.» · Ramiro: «Cuac.» (DLG 10,4–16,8).
  2. Se hunde… y sale del agua con gabardina y fedora: «Esto huele a sinergia.» (≈ 20–28).
  3. Un destello de los títulos: **LICENCIA PARA GRAZNAR** (1,5 s, ≈ 44–46; elegir el momento en que el título está entero).
  4. El cuartel: «Llega tarde, Lagos.» · «Lagos. Ramiro Lagos.» · «Ya sé cómo se llama. Trabaja aquí.» (55,7–63).
  5. El laboratorio: «Migas de pan explosivas. No se las coma.» · se las come, ¡pum! · «…Cuac.» · «Le dije que no.» (88,1–96,7).
  6. La calle: Ramiro detrás del periódico con dos agujeros: «Buenos días, señor periódico.» (115,9–118,5).
  7. El rayo deja gris a Iván. Ramiro baja el periódico: «Esto se acaba de volver personal.» Se agarra al parachoques y la furgoneta arranca. **Corte** en cuanto arranca (131,5–≈136).
- **Pregunta:** `¿QUÉ ARTILUGIO QUIERES?` / `MIGAS · PARAGUAS · FEDORA`.
- **Próximo:** `EL DOCTOR BEIGE`.

### Expediente 2/8 · El Doctor Beige · *Licencia para graznar* (≈ 40 s)
Un archivador al que ascendieron demasiado quiere convertir a todos en objetos grises.
- **Etiqueta:** `EXPEDIENTE Nº 2 · DOCTOR BEIGE`.
- **Gancho:** `UN ARCHIVADOR QUIERE` / `VOLVERTE GRIS`.
- **Tomas:**
  1. La furgoneta de Sinergia: «Hola. Somos de Sinergia. ¿Tiene un minuto para hablar de productividad?» · «Eh… yo solo reparto lech…» · el rayo: Iván gris · «Siguiente.» (121,7–131,3).
  2. La guarida: la silla gira, el Doctor Beige con Grapita: «Agente Lagos. Le esperaba.» · «Lagos. Ramiro Lagos.» · «Eso he dicho.» (190,5–197,4).
  3. El plan: «Su plan tiene un fallo.» · «¿Cuál?» · «Es aburridísimo.» · «¡Exacto!» (buscar en DLG, ≈ 220–232).
  4. Cuac-fu: la gelatina revienta (¡SPLOTCH!), «¡Alto! ¡Rellene el formulario de fuga!», patadas a cámara lenta, la fedora bumerán, «¡Mi… ergonomía!» · «Reunión terminada.» (236–≈262; recortar a 8–9 s con el principio y el final).
  5. La consola: el botón `AUTODESTRUCCIÓN · NO PULSAR`. Beige: «¡¿Pero quién pulsa un botón que dice NO PULSAR?!» · Ramiro: «Un pato.» **Corte** en el instante en que lo pulsa (≈ 295–300).
- **Pregunta:** `UN BOTÓN QUE DICE` / `NO PULSAR.` / `¿LO PULSARÍAS? SÍ · NO`.
- **Próximo:** `EL BARÓN SECAMANOS`.

### Expediente 3/8 · El Barón Secamanos · *Solo se nada dos veces* (≈ 42 s)
Veintisiete años en el baño de la planta 40 sin que nadie se secara con él.
- **Etiqueta:** `EXPEDIENTE Nº 3 · BARÓN SECAMANOS`.
- **Gancho:** `27 AÑOS SIN QUE NADIE` / `SE SECARA CON ÉL`.
- **Tomas:**
  1. La plaza, 02:14: baja el Barón: «Agua. Por todas partes. Qué asco.» · «Y un pato. Mojado. Qué asco doble.» · ¡FSSSH!, la fuente se evapora · «¡Ni una gota!» (0:05–0:22).
  2. El cuartel, la ficha: «veintisiete años en el baño de la planta 40; nadie se secó nunca con él; todos usaban los pantalones.» · «Un secamanos con rencor.» (≈ 1:05–1:20; quedarse con las dos frases clave).
  3. La playa: Beige: «¿El de la planta 40? Ese nunca funcionaba. Solo se encendía cuando ya te ibas.» · el mar se retira · «¡Mis helados!» · «Esto se acaba de volver personal.» · «Esa frase es mía.» · «Pues ahora es de los dos.» (≈ 2:05–2:30).
  4. El cráter: «Un lago. Dentro de un volcán.» · «Muy poco sospechoso.» · salta: ¡CLONC! · «Es una tapa. Pintada. Qué profesional.» (≈ 2:58–3:12).
  5. Dentro del Monte Toalla: «¡Nadie! Todos… ¡en los pantalones!» · «¡Despegue en treinta segundos!» · el chorro; Ramiro se planta quieto delante de la boquilla · «¡Fsss…! ¡Fs…!» · «¿Por qué no… funciono?» **Corte** ahí (≈ 4:25–4:55).
- **Pregunta:** `CONFIESA:` / `¿TÚ TAMBIÉN TE SECAS` / `EN LOS PANTALONES?` (`SÍ · NO`).
- **Próximo:** `MADAME DÚPLEX`.

### Expediente 4/8 · Madame Dúplex · *Desde Rejilla con amor* (≈ 40 s)
La fotocopiadora de la planta 50 va a sacar una copia gris de Almagre. Y el original, al archivo.
- **Etiqueta:** `EXPEDIENTE Nº 4 · MADAME DÚPLEX`.
- **Gancho:** `VAN A FOTOCOPIAR` / `UN PUEBLO ENTERO`.
- **Tomas:**
  1. La Junta: la gráfica `SONRISAS +300 %`: «Inaceptable.» · «Sonríen.» · «En horario laboral.» (≈ 0:08–0:20).
  2. Madame Dúplex: «Haré una copia de Almagre. Gris, ordenada, sin sonrisas.» Se da la vuelta: «Y el original… al archivo.» Flash (≈ 0:22–0:38).
  3. La parada bajo la lluvia, la contraseña: «¿Tiene hora?» · «Siempre son las ocho.» · «…¿Cuac?» · «Cuac.» (≈ 3:00–3:14).
  4. El vestíbulo: el arco parpadea `COPIA REALIZADA` y por detrás sale Ramiro Copia, gris: «Cuec.» (≈ 3:45–3:58).
  5. El tejado: «¿Original… o copia?» · nace la copia de un folio · «Dos patos. Un tejado.» · tres golpes en espejo (¡PAF! ¡PAF! ¡ZAS!) · Lina: «¡Hace todo lo que usted hace!» (≈ 5:46–6:08).
  6. Ramiro mira los charcos: «Todo, no.» **Corte** antes del salto (≈ 6:08–6:12).
- **Pregunta:** `¿ORIGINAL O COPIA?` / `VOTA EN COMENTARIOS` (en pequeño: `PISTA: UNO DICE CUEC`).
- **Próximo:** `EL PROFESOR TÉMPANO`.

### Expediente 5/8 · El Profesor Témpano · *Al servicio secreto del estanque* (≈ 44 s)
Un congelador jubilado quiere que nada cambie nunca más. A −18 °C.
- **Etiqueta:** `EXPEDIENTE Nº 5 · PROFESOR TÉMPANO`.
- **Gancho:** `UN CONGELADOR QUIERE` / `PARAR EL TIEMPO`.
- **Tomas:**
  1. El estanque helado: el cubito taladra, la sonda `2 °C`; el muñeco de nieve se sacude: es Ramiro: «Cuac.» (≈ 0:04–0:22).
  2. El teleférico: «Agente, ¿los pingüinos dicen cuac?» · «…Cuac.» · «Mejor hablo yo.» (≈ 3:36–3:46).
  3. La recepción: «¿Nombre?» · «El señor… Pingüino. De la Antártida.» · «Habitación menos dieciocho.» (≈ 4:06–4:18).
  4. El salón: «Aquí nada se derrite. Nada se estropea. Nada cambia.» · «Treinta años en un sótano. Luego compraron uno nuevo. Con dispensador de hielo.» (≈ 5:00–5:20).
  5. «¡Cuac!» · «Los pingüinos no dicen cuac.» · el aliento de escarcha: Ramiro, en un bloque de hielo (≈ 5:36–5:50).
  6. La bajada: la bandeja, las motos, «¡CUAC!», el eco… y el alud; los cubitos «¡Clinc!» (≈ 7:30–7:52, recortar a 7 s).
  7. En la cima se encienden los faros del Trineo Glaciar. **Corte** (≈ 8:04–8:08).
- **Pregunta:** `¿TÚ TAMBIÉN DEJAS` / `LA NEVERA ABIERTA?` (`SÍ · NO`).
- **Próximo:** `MONSIEUR BOTONES`.

### Expediente 6/8 · Monsieur Botones · *Planta 99* (≈ 40 s)
La botonera de la Torre Vértigo lleva cuarenta años sin un gracias. Hoy nadie sube. (La película ya es vertical: no se reencuadra nada.)
- **Etiqueta:** `EXPEDIENTE Nº 6 · MONSIEUR BOTONES`.
- **Gancho:** `40 AÑOS SIN QUE NADIE` / `LE DIERA LAS GRACIAS`.
- **Tomas:**
  1. La torre: «Atención, Rejilla: hoy nadie sube.» · la cámara cae 99 plantas · «Y nadie baja.» (0:00–0:07).
  2. El vestíbulo: el becario pulsa todos los botones: «¡Ji, ji! ¡Deje de pulsar todos los botones! ¡Cosquillas!» · «Soy Monsieur Botones. Cuarenta años subiendo y bajando gente. Ni un gracias.» (≈ 0:14–0:24).
  3. «¿A qué planta?» · «A la 99.» · «Ja. Ding.» (≈ 0:24–0:28).
  4. El hueco: la cámara sube de la 0 a la 99 · «…Son muchas plantas.» · aletea, cae: «Cuac.» (≈ 0:28–0:40).
  5. La cabina cae sobre Ramiro: «¡DING!» · salta al contrapeso (¡ZUM!) · «¡Eh! ¡Eso es trampa!» · «Física.» (≈ 0:56–1:11).
  6. «¿Sabe nadar, agente?» · el agua sube · ¡GLUB! · ¡PLOP!, sale a flote · «¿Pero… flota?» · «Soy un pato.» **Corte** (≈ 1:28–1:32 y 1:54–2:10; dos tomas).
- **Pregunta:** `¿PULSAS TODOS LOS BOTONES` / `DEL ASCENSOR?` (`SÍ · NO` · en pequeño: `BOTONES LO SABRÁ`).
- **Próximo:** `DON CAUDAL`.
- **Ojo:** *Planta 99* lleva sus propias etiquetas arriba (`PLANTA 99 · n/4`): la etiqueta del expediente va encima y, si chocan, se baja un poco solo en esta película.

### Expediente 7/8 · Don Caudal · *El Pato de Oro* (≈ 44 s)
Le hicieron una estatua de oro. Esa misma noche se la robaron. Y Ramiro no va a entrar a por ella: va a dejar que se lo lleven.
- **Etiqueta:** `EXPEDIENTE Nº 7 · DON CAUDAL`.
- **Gancho:** `LE HICIERON UNA ESTATUA` / `Y SE LA ROBARON ESA NOCHE`.
- **Tomas:**
  1. La inauguración: cae la tela: el Pato de Oro · «¡Unas palabras, agente!» · «…Cuac.» · «No soy de oro. Soy un pato.» (≈ 1:36–2:00).
  2. El robo, 03:00: Don Caudal: «Custodia. No robo: custodio.» · el patito: «¿Pío?» (≈ 2:14–2:36).
  3. El cuartel: «Sin orden, no podemos entrar.» · «Entonces no entramos. Nos llevan.» (≈ 3:05–3:14).
  4. El equipo, con sus rótulos: `LA AGENTE` «¿Cuándo empezamos?» · `EL ARCHIVO` «Yo archivé esa bóveda. En 1987. Tercer cajón.» · `LAS MANOS` «¡Yo no robo!» · «Devolvemos.» · «…Ah. Eso sí.» (≈ 3:42–4:20; tres tomas cortas).
  5. El cebo: Ramiro pintado de oro, la mosca en el pico; Caudal con la lupa, toc, toc: «Hueco… Chapado, seguramente.» · «Da igual. Las parejas no se separan. ¡Al camión!» (≈ 5:00–5:30).
  6. La bóveda: el juego de estatuas (cada vez que Caudal se gira, Ramiro está en otra postura) · ¡ACHÍS! · «¡Las estatuas no estornudan!» · «Esta, sí.» **Corte** (≈ 6:50–7:05 y 8:10–8:20).
- **Pregunta:** `¿CUÁL ES LA COMBINACIÓN` / `DE DON CAUDAL?` (en pequeño: `PISTA: NADIE LA CAMBIÓ NUNCA`).
- **Próximo:** `EL GRAN GRIFO · CLASIFICADO`.

### Expediente 8/8 · El Gran Grifo · CLASIFICADO · *Agua pasada* (≈ 42 s)
Todos los casos llevan el mismo sello. El final de la primera temporada.
- **Etiqueta:** `EXPEDIENTE Nº 8 · CLASIFICADO`.
- **Gancho:** `TODOS SUS CASOS` / `LLEVAN EL MISMO SELLO`.
- **Tomas** (las de la campaña siguen valiendo; están en `campana-final/src/80_campana.js`):
  1. Negro, la gota en el cubo: tic… tic (0,4 s + 2,2).
  2. Nivel −7, la silueta: «Siete expedientes. Siete planes.» (25,7, 5,2 s) · «…Siempre él.» (39,9, 3,4 s).
  3. El teléfono de baquelita: «¿Ha fallado ya?» · «No.» · «Entonces haga que falle.» (54,9, 8,7 s).
  4. El archivo: Lina: «Agente… mire el sello.» · «Una gota. Del día antes.» · «Todos con la misma gota.» (DLG 255,8 / 266,6 / 381,0; dos tomas cortas con la gota de lacre en pantalla).
  5. La plaza vacía bajo la lluvia. Ramiro, muy bajo: «Necesito ayuda.» (519,8, 7,6 s; recortar a 5).
  6. Llegan los de siempre: «¿Alguien necesita secarse?» · «Yo enfrío. Si hace falta.» · «¿A qué planta, agente?» (553,0 / 561,6 / 579,0; 2,6 s cada una).
  7. La presa: `ROUND 1 · ¡PELEA!` (850,4) · `3 GOLPES · ¡ZAS!` (878,4) · `CONTINUE? 8…` (946,2) · ¡CLINC! «Esta la pago yo.» `PLAYER 8 JOIN` (951,0). **Corte** en el JOIN.
- **Pregunta:** `¿QUIÉN ES EL GRAN GRIFO?` / `TU TEORÍA EN COMENTARIOS` (en pequeño: `SIN SPOILERS, POR FAVOR`).
- **Tarjeta:** el cajón se cierra con las ocho carpetas y el sello de la gota brilla en todas. En vez de «próximo expediente»: `TEMPORADA 1 COMPLETA EN EL CANAL` y `RAMIRO VOLVERÁ… CON A.L.M.A.`.

## Calendario y textos para publicar

Dos shorts por semana, **viernes y martes**, cuatro semanas, siempre a la misma hora (18:00, o el pico que marque YouTube Studio en Audiencia → «Cuándo están tus espectadores en YouTube»). El primero, el viernes 6 de noviembre de 2026: la presentación de Ramiro se lleva el fin de semana entero. El orden de los ocho no se cambia; los días sí, si el canal tiene otros picos. Cada short se publica con el episodio completo enlazado (en Shorts, con la función «vídeo relacionado»; en Reels y TikTok, en la descripción y en un comentario fijado). El comentario fijado es siempre la pregunta de la tarjeta, para que la gente responda ahí.

**Para dejarlos programados:** subir los ocho MP4 el mismo día en YouTube Studio, cada uno con su título y descripción, visibilidad «Programar» con su fecha y hora, y el episodio completo en «Vídeo relacionado» (en el 8, además, la lista de Ramiro Lagos). El comentario fijado no se programa: se pone a mano nada más publicarse cada uno. En Instagram y TikTok se programan desde la app; el enlace al episodio va en la descripción.

Formato del título: gancho + `#shorts`, menos de 100 caracteres. Descripción en tres partes: la escena, el episodio y cómo está hecho. Hashtags al final.

| # | Día | Archivo | Título |
|---|---|---|---|
| 1 | viernes 6 nov | `expediente-1-ramiro-lagos.mp4` | Todos creen que es solo un pato · Expediente 1/8 #shorts |
| 2 | martes 10 nov | `expediente-2-doctor-beige.mp4` | Un botón que dice NO PULSAR · Expediente 2/8 #shorts |
| 3 | viernes 13 nov | `expediente-3-baron-secamanos.mp4` | 27 años sin que nadie se secara con él · Expediente 3/8 #shorts |
| 4 | martes 17 nov | `expediente-4-madame-duplex.mp4` | Van a fotocopiar un pueblo entero · Expediente 4/8 #shorts |
| 5 | viernes 20 nov | `expediente-5-profesor-tempano.mp4` | Un congelador quiere parar el tiempo · Expediente 5/8 #shorts |
| 6 | martes 24 nov | `expediente-6-monsieur-botones.mp4` | 40 años sin que nadie le diera las gracias · Expediente 6/8 #shorts |
| 7 | viernes 27 nov | `expediente-7-don-caudal.mp4` | Le hicieron una estatua y se la robaron esa noche · Expediente 7/8 #shorts |
| 8 | martes 1 dic | `expediente-8-gran-grifo.mp4` | Todos sus casos llevan el mismo sello · Expediente 8/8 #shorts |

### Descripciones y comentario fijado

**1 · Ramiro Lagos**
> Dos becarios cruzan el parque con un vecino convertido en objeto gris. «Es un pato. Los patos no ven nada.» Se equivocan: ese pato es el mejor agente de A.G.U.A.
>
> Expediente 1 de 8. El episodio completo: «Licencia para graznar», en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Espías

Comentario fijado: *¿Qué artilugio quieres: las migas explosivas, el paraguas planeador o la fedora bumerán?*

**2 · Doctor Beige**
> Un archivador al que ascendieron demasiado quiere convertir a todo Almagre en objetos grises, en 3D y sin diversión. Su plan tiene un fallo: es aburridísimo. Y una consola con un botón que dice NO PULSAR.
>
> Expediente 2 de 8. Cómo acaba: «Licencia para graznar», en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #DoctorBeige #AlmagreStudios #Shorts #PixelArt #Animación

Comentario fijado: *Un botón que dice NO PULSAR. ¿Lo pulsarías? SÍ o NO.*

**3 · Barón Secamanos**
> Veintisiete años en el baño de la planta 40 y nadie se secó nunca con él. Todos usaban los pantalones. Hoy está secando Almagre, fuente a fuente. Y solo tiene una debilidad: la que conoce todo el mundo.
>
> Expediente 3 de 8. Cómo acaba: «Solo se nada dos veces», en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Espías

Comentario fijado: *Confiesa: ¿tú también te secas las manos en los pantalones?*

**4 · Madame Dúplex**
> En Ciudad Rejilla las sonrisas han subido un 300 %, y eso es inaceptable. Madame Dúplex, la fotocopiadora de la planta 50, va a sacar una copia gris de Almagre. El original, al archivo. Y a Ramiro ya lo han copiado.
>
> Expediente 4 de 8. Cómo acaba: «Desde Rejilla con amor», en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Espías

Comentario fijado: *¿Original o copia? Pista: uno dice cuec.*

**5 · Profesor Témpano**
> Un congelador industrial pasó treinta años en un sótano hasta que compraron uno nuevo, con dispensador de hielo. Ahora tiene un balneario a −18 °C donde nada cambia. A medianoche bajará a congelar Almagre entero. Ramiro sube disfrazado de pingüino.
>
> Expediente 5 de 8. Cómo acaba: «Al servicio secreto del estanque», en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Espías

Comentario fijado: *¿Tú también dejas la nevera abierta? (Un congelador con la puerta abierta no enfría ni un cubito.)*

**6 · Monsieur Botones**
> La botonera de la Torre Vértigo lleva cuarenta años subiendo y bajando gente sin que nadie le dé las gracias. Hoy ha parado todos los ascensores: nadie sube, nadie baja. Ramiro tiene que llegar a la planta 99 por el hueco.
>
> Expediente 6 de 8. Cómo acaba: «Planta 99», en el canal (hecha en vertical, para el móvil).
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Espías

Comentario fijado: *¿Pulsas todos los botones del ascensor? Botones lo sabrá.*

**7 · Don Caudal**
> Almagre le hace a Ramiro una estatua de oro macizo. Esa noche desaparece, y en el pedestal queda un recibo de la Bóveda Caudal, el sitio más seguro del mundo. A.G.U.A. no puede entrar sin orden. Así que Ramiro va a dejar que se lo lleven: pintado de oro.
>
> Expediente 7 de 8. Cómo acaba: «El Pato de Oro», en el canal.
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AlmagreStudios #Shorts #PixelArt #Animación #Atraco

Comentario fijado: *¿Cuál es la combinación de Don Caudal? Pista: nadie la cambió nunca.*

**8 · El Gran Grifo · Clasificado**
> Lleva tres días lloviendo en Almagre y todos los casos de Ramiro llevan el mismo sello: una gota. Alguien sabía cada plan antes que nadie. Y a medianoche, alguien quiere que el agente falle. Sin agencia y sin artilugios, Ramiro hace algo que nunca había hecho: pedir ayuda. A los que venció.
>
> Expediente 8 de 8. El final de la primera temporada: «Agua pasada», en el canal. La temporada entera, en la lista «Ramiro Lagos».
>
> Animación y música hechas solo con código: un HTML, Canvas y WebAudio.
>
> #RamiroLagos #AguaPasada #AlmagreStudios #Shorts #PixelArt #FinalDeTemporada

Comentario fijado: *¿Quién es el Gran Grifo? Tu teoría en comentarios, sin spoilers para los que van por el expediente 3.*

### Qué medir después (para la segunda vuelta)
- **Retención:** el porcentaje que llega a la tarjeta (último 15 %). Si cae antes del segundo 3, el gancho; si cae a mitad, una toma larga.
- **Interacción:** comentarios por mil visualizaciones. Las preguntas de confesión (3, 5, 6) deberían ganar; si gana la de teoría (8), la siguiente serie va de misterio.
- **Suscripciones:** suscriptores por short en YouTube Studio. Si el 1 y el 8 ganan de calle, en la siguiente serie el cebo del «próximo expediente» va más fuerte (un segundo de la escena siguiente).

## Cómo quedaron (primera versión, 5-11-2026)

| # | Expediente | HTML | Inicio · duración | Qué quedó fuera del guion |
|---|---|---|---|---|
| 1 | Ramiro Lagos | `expedientes-graznar.html` | 0 · 43,5 s | La inmersión antes de salir con gabardina (empieza justo al salir). El periódico apenas se ve: la cámara sigue a Iván, que es quien habla. |
| 2 | Doctor Beige | `expedientes-graznar.html` | 43,5 · 45,25 s | El ¡SPLOTCH! y la fedora bumerán. El botón se pulsa en un inserto encajado en 16:9 (`fit`), después de «Un pato». |
| 3 | Barón Secamanos | `expedientes-nada-dos-veces.html` | 0 · 43,4 s | «Qué asco doble», el mar que se va, «Mis helados», el lago del volcán, «Despegue en treinta segundos» y la pista de Beige («solo se encendía cuando ya te ibas»), que además contaba el final. Gancho en tres líneas. |
| 4 | Madame Dúplex | `expedientes-desde-rejilla.html` | 0 · 44,8 s | «¿Y el original?» de la Junta y el nacimiento de la copia del folio. «Dos patos. Un tejado.» va encajado en 16:9 (deja una banda oscura en el difuminado: lección anotada). |
| 5 | Profesor Témpano | `expedientes-servicio-secreto.html` | 0 · 46,0 s | La bajada en trineo entera y el taladro del cubito. El corte es el planeo con los faros del trineo («¡El trineo! ¡Ya baja!»). |
| 6 | Monsieur Botones | `expedientes-planta-99.html` | 0 · 44,7 s | «Soy Monsieur Botones», «Yo subo», la subida por el hueco y el salto al contrapeso (se ve ya encima). Etiqueta a 0,365·H para no tapar los rótulos de la película. |
| 7 | Don Caudal | `expedientes-pato-de-oro.html` | 0 · 45,4 s | El cuartel, «No soy de oro. Soy un pato», el rótulo EL ARCHIVO (Beige), la lupa y el toc-toc. El juego de estatuas dura 3 s. |
| 8 | El Gran Grifo · Clasificado | `expedientes-agua-pasada.html` | 0 · 44,6 s | «…Siempre él» y la frase de Témpano. Los rótulos de recreativa van encajados en 16:9 para que se lean. Ni la puerta ni el Grifo: solo su silueta. |

Para renderizar cada uno: `python ../herramientas/video.py dist/expedientes-<película>.html expediente-N.mp4 --desde INICIO --hasta INICIO+DURACIÓN` (la página es 9:16, sale a 1080×1920). Las hojas de contacto de la revisión están en `dist/capturas/` (no se versionan); los HTML terminados, en `peliculas/` de AlmagreStudios-peliculas.

## Cómo se hace
- `build.py` construye un HTML 9:16 por película de origen (`dist/expedientes-<película>.html`): concatena la película entera sin tocarla (las mismas partes que su `build.py`), luego `casos/<película>.js` (los datos de sus expedientes: tomas, textos) y `src/80_expedientes.js` (la capa común: la línea de tiempo, el gancho, la etiqueta, los parpadeos, la tarjeta y su sonido). *Licencia para graznar* trae dos expedientes; las demás, uno.
- Cada expediente se renderiza por separado desde su tiempo de inicio con su duración (`herramientas/video.py … --desde A --hasta A+D`); la página marca `9:16`, así que sale a 1080×1920 sin `--vertical`.
- `?ap` abre la película entera en la página vertical, a su hora, para elegir tomas; `pruebas/vertical.js` lista los diálogos con sus tiempos, hace el barrido de errores y saca capturas.
- Las decisiones técnicas y lo aprendido están en `PRODUCCION.md` y, al terminar, en `LECCIONES.md`.
