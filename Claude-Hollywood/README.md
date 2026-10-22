# Claude-Hollywood

Cortometrajes en tinta y acuarela hechos con código: un solo archivo HTML por película, Canvas 2D sin librerías y sonido sintetizado en el navegador.

## Qué hay aquí

| Carpeta | Contenido |
|---|---|
| `peliculas/` | Las películas terminadas. Doble clic para verlas (Chrome o Edge, con sonido). |
| `PLAN.md` | Plan para refinar el motor: fases, criterios de «listo» y lo que no vamos a hacer. |
| `cine/` | Motor de escenas sobre el laboratorio: utilidades comunes (`07_cine.js`), una película por archivo (`08_trailer.js`, `08_perdon.js`), sonido y reproductor. |
| `cambio-personajes/` | Las películas originales con los personajes del rig nuevo: `build.py` cambia solo los personajes (fondos, cámara, música y efectos intactos) y `trailer/` monta el tráiler v2 a partir de las tres. |
| `laboratorio/` | `laboratorio.html` (pruebas de rostro, manos, cuerpo y estilos), su código en `src/` y `build.py`. |
| `ESCENARIOS.md` | **El estándar nuevo para mapas** (desde «Entre el Vapor y el Bit»): superficies 3D con texturas pintadas una vez, sol por la persiana con sombras proyectadas, polvo, tela horneada, personajes pixel, diálogo con bleeps y rótulos de hora. Código en `escenarios/`. |
| `marcas/` | **Marcas ficticias del mundo** (Molienda, Vaporetta, Guía Brújula, Kronotek…): identidad, personalidad, paleta y emblema dibujado con código; libro en `marcas/catalogo.html`. |
| `personajes/` | **Elenco pixel** compartido (Teo Cazorla, Rosa Mijares, Brote, Tetera, Aguada): fichas, cuadros y voz de bleeps; galería en `personajes/catalogo.html`. |
| `FONDOS.md` | *(legacy)* **Cómo hacer fondos con mucho detalle**: geometría con significado y dos materiales (acuarela y papel recortado), profundidad, día y noche, rendimiento y lo que falta. Código en `fondos/`. |
| `RIG.md` | **Manual técnico del rig nuevo**: unidades, articulaciones, cabeza, manos, física, estilos, magia, escenas, el adaptador para las películas viejas, el tráiler y cómo comprobarlo. |
| `LECCIONES.md` | **Todo lo aprendido**: flujo de trabajo, cómo está hecho el motor, acuarela, personajes, magia, sonido, rendimiento, verificación, catálogo de errores y arreglos, notas de dirección y lo pendiente para el Episodio III. |
| `corten/` | **¡Corten!**: Pipa rueda su primera película. Las tomas sirven a la vez para el rodaje y para la película muda del festival (`src/54_tomas.js`); el cine mudo (blanco y negro, 4:3, grano, rayas, iris y rótulos) está en `src/20_mudo.js`. Guion en `GUION.md`. |
| `sin-sustos/` | **Fermín, sin sustos**: Fermín se va a Ciudad Rejilla. Decorados nuevos en `src/20_sets.js` (el 4.º B, Rejilla de día y en el apagón, la planta 30 de Sinergia y el piso cápsula); el apagón torre a torre, el título que tiembla y el viaje en autobús están en `src/58_noche.js` y `src/52_huida.js`. Guion en `GUION.md`. |
| `desde-rejilla/` | **Desde Rejilla con amor**: la tercera de Ramiro Lagos. Los decorados de la torre de Sinergia (la Junta, el vestíbulo con el arco escáner, la copistería, el tejado del Gran Escáner) están en `src/20_sets.js`; Madame Dúplex y Lina, en el catálogo de personajes. Guion en `GUION.md`. |
| `servicio-secreto/` | **Al servicio secreto del estanque**: la cuarta de Ramiro Lagos, la más larga (10:20). El estanque del parque en invierno (de noche, en fiesta y de día) en `src/20_estanque.js`; la cima del Pico Nevado (el valle pintado, el Balneario Témpano por fuera, el salón de hielo y la cámara frigorífica) en `src/22_montana.js`; el teleférico, la ladera de la persecución y el planeo en `src/24_ladera.js`. El Profesor Témpano y los cubitos, en el catálogo de personajes. Guion en `GUION.md`. |
| `planta-99/` | **Planta 99**: la quinta de Ramiro Lagos y la primera **hecha en vertical** (9:16), en cuatro capítulos de un minuto. El hueco del ascensor de 99 plantas (cabina, contrapeso, agua, zona exprés, pasillos del hotel en el corte) en `src/20_hueco.js`; la torre por fuera, el vestíbulo y la sala de máquinas en `src/22`–`26`. Monsieur Botones, en el catálogo de personajes. Guion en `GUION.md`. |
| `presentacion/` | **Almagre Studios**: el vídeo de presentación del canal (1:20). Severino abre el telón del Teatro Principal y el reparto sale a escena por géneros. Escenas, cartel y sonido en `src/`; usa el teatro de `mapas/` y la utilería de *¡Tic, tac, talento!* y *¡Corten!*. Guion en `GUION.md`. |
| `solo-las-puntas/` | **Solo las puntas** (especial fuera de canon): Ramiro Lagos en Santiago de Chile contra Don Nack. Don Nack (con su barba brasileña), los Rulos, los diez quiltros (Cachupín es el `perro0`) y la tortuga gigante, solo de este especial, en `src/05_nack.js`; los insertos (noticias, la cita, la tortuga y los quiltros, el motivo, la tarjeta, la condena y los poscréditos) se declaran en `src/58_insertos.js`, con sus escenas en `src/55_tortuga.js` y `src/57_escenas_nuevas.js`; el mapa de América con Chile que se estira en `src/10_cosas.js`; la Peluquería Nack en `src/20_peluqueria.js`; la calle Araucanía de Cerro Navia, con la micro y la cordillera, en `src/22_calle.js` (la dirección, en `src/00_direccion.js`). Guion en `GUION.md`. |
| `juramento-almagre/` | **El Juramento Roto en el Cine de Almagre**: la trilogía rehecha con el motor Escenarios y el elenco pixel. Decorados, magia, cine y música comunes en `comun/`, un episodio por carpeta (`ep1/`, `ep2/`, `ep3/`) y la biblia en `GUION.md` (`python build.py 1|2|3|todos`). |
| `juramento-roto/BIBLIA.md` | Biblia de la serie: personajes y guiones por tiempos de los tres episodios. |
| `motor/` | Código fuente de cada película y `build.py` para reconstruirlas. |
| `herramientas/` | Scripts de prueba (capturas, hojas de contacto, rendimiento, audio, notas), `video.py` (película → MP4 para YouTube) y su ventana `convertir-a-mp4.pyw`. |
| `Convertir a MP4` (`.bat`, `.command`, `.sh`) | Doble clic para abrir la ventana que pasa las películas a MP4. |
| `canal/` | **Almagre Studios**: el banner (2560×1440) y la foto de perfil (800×800) del canal de YouTube, dibujados con el motor Escenarios sobre la calle Almagre (`python build.py && python render.py`). |
| `capturas/episodio-2/`, `capturas/episodio-3/` | Hojas de contacto usadas para revisar el Ep. II y el Ep. III. |
| `skill/SKILL.md` | La skill `sumi-e-canvas-film` tal como está guardada (versión condensada para Claude). |

## Películas

- `kurenai.html` — **Kurenai · El Último Pétalo** (samurái, 6:26).
- `juramento-roto-ep1-v1.html` — **El Juramento Roto · Ep. I**, primera versión (6:36).
- `juramento-roto-ep1-v2.html` — **El Juramento Roto · Ep. I**, versión mejorada (10:25).
- `juramento-roto-ep2-la-deuda-de-sangre.html` — **Ep. II · La Deuda de Sangre** (10:12).
- `juramento-roto-trailer.html` — **Tráiler** de la serie con escenas de los tres episodios hechas con el motor nuevo (1:14). Código en `cine/` (`python build.py trailer`).
- `juramento-roto-ep3-escena-el-perdon.html` — **«El Perdón»**, el clímax del Ep. III rehecho con el motor nuevo (0:52). Código en `cine/` (`python build.py perdon`).
- `juramento-roto-ep3-la-ultima-luna.html` — **Ep. III · La Última Luna** (10:08), final de la serie.
- `juramento-roto-ep1-rig-nuevo.html`, `-ep2-`, `-ep3-` — los tres episodios **con los fondos originales y los personajes del rig nuevo** (para comparar).
- `el-invernadero-de-cristal-y-ceniza.html` — **El Invernadero de Cristal y Ceniza** (3:00): duelo de dos magos en un invernadero victoriano bajo la tormenta, todo con el motor nuevo (rig, magia de tinta, interior en perspectiva viva). Código en `invernadero/`, guion en `invernadero/GUION.md`.
- `atlas-de-ciudades.html` — **Atlas de ciudades**: ocho ciudades en acuarela y papel recortado, del día a la noche, con modo comparar (prueba de fondos; código en `fondos/`).
- `claude-hollywood-101.html` — **Claude Hollywood 101** (3:26): Aguada, una tacita en 8 bits, explica cómo se hacen estas películas (voz de ElevenLabs). Código en `hollywood101/`.
- `lo-fi-codes.html` — **Lo-Fi Codes** (3:36): video musical lo-fi con Brote; canción y dibujos 100 % código, sin voces. Código en `lofi-codes/` (con la canción en MP3). *La música lo-fi fue una prueba de música sin inferencia de terceros; no es el color de todas las películas. Sus fondos de ciudad, carretera y mar quedan como legacy.*
- `entre-el-vapor-y-el-bit.html` — **Entre el Vapor y el Bit · Crónica de dos Estrellas**, completa (7:58): **el estudio** (Teo se despierta tarde), **la calle Almagre**, **la cafetería Molienda** con Valeria, **el parque y el Invernadero** con Ramiro el pato, **la cocina Brasa y Bruma** con Rosa (sellado, llamarada, arroser y el emplatado para la Guía Brújula), **el turno en avance rápido** y **la noche**: el parque iluminado por farolas, el estudio con la luna y el neón, medianoche y dos estrellas. Primer mapa del motor **Escenarios**; diálogos con bleeps de 8 bits. Código en `vapor-y-bit/`, guion en `vapor-y-bit/GUION.md`.
- `tiembla-fermin.html` — **¡Tiembla, Fermín!** (7:12): comedia de terror en Almagre. Fermín, un flan cobarde, acepta un millón de almadólares por pasar una noche en la Mansión Ulloa. Huye de tres fantasmas, se disfraza con una sábana, atrapa a uno con una aspiradora, escapa de un piano con dientes saltando al agua del sótano y sale corriendo al amanecer. La fachada muestra las **salas reales a través de las ventanas** (cada habitación es un mapa completo dibujado detrás del vidrio), con linterna, luna y velo de noche. Código en `tiembla-fermin/`, guion en `tiembla-fermin/GUION.md`.
- `para-llevar.html` — **¿Para llevar?** (5:34): comedia romántica en Molienda Reserva. Valeria, la barista, está enamorada de Teo, que cada mañana pide un cortado doble *para llevar* y se va corriendo. Durante una semana le deja pistas (un corazón en la espuma, un vaso escrito, una confesión, una galleta) y siempre algo las tapa: la tapa, la lluvia, el molinillo, el café. El viernes por la noche Teo junta las pistas y el sábado llega temprano: «para tomar aquí». Código en `para-llevar/`, guion en `para-llevar/GUION.md`.
- `licencia-para-graznar.html` — **Licencia para graznar** (6:06): comedia de espías en Almagre. Ramiro Lagos, el pato del estanque, es en secreto agente de A.G.U.A. con gabardina y fedora. El Doctor Beige, un archivador villano, convierte a los vecinos en objetos grises «renderizados» en 3D. Periódico con agujeros, isla con forma de grapadora, gelatina gigante, cuac-fu y un botón que dice NO PULSAR. Código en `graznar/`, guion en `graznar/GUION.md`.
- `frecuencia-medialuna.html` — **Frecuencia Medialuna** (6:28): la primera historia triste de Almagre. Lola Frecuencia, una radio de transistores rosa, es locutora de pop en Ciudad Rejilla, una ciudad cuadriculada de Sinergia S.A. Su emisora cierra porque nadie la escucha; con sus últimas monedas sube a un autobús «hasta donde llegue», encuentra un kit de radioaficionado en un contenedor de Almagre y Doña Paz, un ovillo de lana que lleva el Hotel Medialuna, le da habitación sin cobrarle. Desde el tejado vuelve a emitir: primero una oyente, luego toda la calle. Código en `medialuna/`, guion en `medialuna/GUION.md`.
- `un-alcalde-de-copa.html` — **Un alcalde de copa** (6:32): a Don Próspero Copete, una mandarina con un sombrero de copa más alto que él, lo echan de Ciudad Rejilla por ser demasiado buena persona. En Almagre nadie quiere ser alcalde por miedo a equivocarse, así que se presenta. Con su familia (Clemencia, Pipa y Bruno) y Hortensia, la botánica del invernadero, arregla los baches, la plaza, el parque, la playa y el invernadero. El viento se le lleva el sombrero, y Almagre le demuestra que lo quiere con él o sin él. Estrena tres zonas compartidas (`mapas/`): la Plaza Mayor, la playa y la Reserva del Invernadero. Código en `alcalde/`, guion en `alcalde/GUION.md`.
- `solo-se-nada-dos-veces.html` — **Solo se nada dos veces** (6:06): la segunda película de Ramiro Lagos. Alguien está secando Almagre: la fuente nueva de la plaza, el estanque de A.G.U.A., el mar. Es el Barón Secamanos, el secamanos del baño de la planta 40 de Sinergia, con veintisiete años de rencor. Ramiro pide ayuda al Doctor Beige, ahora de colores y con un carrito de helados en la playa, y juntos cruzan la bahía en un patín con forma de pato hasta el Monte Toalla. El lago del cráter es una tapa pintada (¡clonc!); dentro hay un cohete con forma de secamanos, una fiesta de becarios y un villano que, como todos los secamanos, solo funciona cuando te vas. Código en `nada-dos-veces/`, guion en `nada-dos-veces/GUION.md`.
- `tic-tac-talento.html` — **¡Tic, tac, talento!** (6:52): Severino Mansilla, el reloj de bolsillo notario de *¡Tiembla, Fermín!*, presenta la Gran Gala Tic-Tac en el Teatro Principal de Almagre: un minuto por artista. Teo y Valeria cocinan con llamaradas, los fantasmas de la Mansión Ulloa levitan muebles con el piano de dientes, Próspero saca a media familia de su chistera, Ramiro hace cuac-fu y se tira a un tanque de agua, los becarios bailan con el Doctor Beige, Hortensia hace crecer un jardín en el escenario y Lola canta con láseres. Cierra Fermín, que solo sabe temblar, y su temblor acaba siendo el ritmo de las maracas para todos. Estrena el Teatro Principal como zona compartida (`mapas/src/40_teatro.js`): sala, platea, bambalinas y una caja de efectos de escenario. Código en `tictac/`, guion en `tictac/GUION.md`.
- `algo-que-traer.html` — **Algo que traer** (7:18): Tito Mimbre, una cestita de mimbre recién llegada a Almagre, quiere participar en la Feria del Regalo del alcalde, donde nada se vende y cada uno trae algo para regalar. Se pasa la semana haciendo de todo (mermelada, bufandas, casitas de pájaro, farolillos, pan) hasta juntar cuarenta y dos regalos. La noche antes de la feria, una tormenta desborda el río y se lleva su casa con todo dentro. Tito llega a la feria con la cesta vacía… y Almagre se la llena. En medio, el **Expediente A.G.U.A.**: Ramiro Lagos sigue monedas, envoltorios y huellas cuadradas hasta Don Tarifa, una máquina expendedora de Sinergia que cobra por lo que es gratis, y la captura con agua. Estrena una zona compartida, La Ribera, con su casita por dentro. Código en `algo-que-traer/`, guion en `algo-que-traer/GUION.md`.
- `juramento-almagre-1-el-juramento-roto.html`, `juramento-almagre-2-la-deuda-de-cera.html` y `juramento-almagre-3-la-ultima-luna.html` — **El Juramento Roto en el Cine de Almagre** (6:34, 5:44 y 5:50): la trilogía de magos rehecha en el mundo de Almagre. Don Próspero inaugura el Cine de Almagre en el Teatro Principal cortando una cinta roja, y todo el pueblo ve las tres funciones, con Tito, Pipa, Valeria y Ramiro comentando desde la platea. Dentro de la película, los magos son velas y su magia es su llama: Candela Rojas (Brasa), Lucio Velarde (Cobalto), Pábilo y Ofelia Lacre (Verdín) se juran de niños con tres gotas de cera en un dedal, y un hilo rojo los une. La mentira de Lucio los separa (I), el hilo se aprieta con cada luna llena y obliga a perdonar (II), y el Soplo Negro escondido en el hilo busca a Ofelia hasta que Candela lo atrae y pierde su magia, Pábilo perdona a Lucio y una cerilla le devuelve a Candela una llama pequeña pero suya (III). Todo es original: personajes, casas, escuela y hechizos. Código en `juramento-almagre/`, guion en `juramento-almagre/GUION.md`.
- `corten.html` — **¡Corten!** (7:24): la función siguiente del Cine de Almagre. Don Próspero anuncia el primer Festival de Cortos y Pipa Copete decide ser directora. Tito hace la cámara con una caja de galletas y una lupa, Bruno pone el micro (un calcetín en una escoba) y Severino canta las tomas con la claqueta. El rodaje es un desastre: Ramiro, el Pato Enmascarado, cae a la fuente siete veces; los fantasmas de verdad asustan al fantasma de mentira; una ola empapa a Valeria y Teo; Beige se ríe hasta que se hace de noche, y el viento se lleva el castillo de cartón con Ramiro colgado de la bandera. Pipa lo deja. Esa noche, Tito proyecta las tomas en una sábana y se ríe, y los dos montan los fallos hasta el amanecer. En el festival, frente al anuncio perfecto y gris de Sinergia, la película de Pipa se ve como **cine mudo** en blanco y negro, con rótulos y piano de ragtime, y la sala se ríe tanto que revienta el aplausómetro. Código en `corten/`, guion en `corten/GUION.md`.
- `sin-sustos.html` — **Fermín, sin sustos** (7:50): Fermín, el flan del 4.º B, se asusta toda la semana. Ramiro le hace «¡Cuac!» en la plaza, los Ulloa «¡Buu!» en la Ribera, Pipa le grita «¡¡ACCIÓN!!» con el megáfono en la playa y Beige ensaya su risa de malo con una linterna bajo la barbilla. Cada susto se congela con un sello rojo: «SUSTO Nº 1, 2, 3, 4». Una noche ve el anuncio de Ciudad Rejilla («Nada te sorprende. Nunca»), hace la maleta, deja boca abajo la foto de sus amigos y se va al amanecer en el autobús de la línea 7 sin decírselo a nadie. En Rejilla todo es perfecto: los becarios cruzan con el mismo paso, consigue trabajo de sellador («Experiencia: …temblar») y deja de temblar. Es «Empleado del mes» y lleva cero sustos en la semana. Pero nadie le devuelve los buenos días, su chiste solo lo contesta un grillo y su cumpleaños lo pasa solo, con una magdalena y la voz de Lola en la radio. Mientras, en Almagre, la fiesta sorpresa se queda sin invitado. Llega el apagón, y en la oscuridad Fermín recuerda lo que pasaba después de cada susto: siempre había alguien. Sus amigos llegan en el autobús con farolillos, «¡Cuac!», «¡SORPRESA!», «¡BUUU!»… y Fermín se ríe. Código en `sin-sustos/`, guion en `sin-sustos/GUION.md`.
- `desde-rejilla.html` — **Desde Rejilla con amor** (8:12): la tercera película de Ramiro Lagos. Desde la fiesta de Fermín, en Ciudad Rejilla las sonrisas han subido un 300 %, y la Junta de Sinergia (tres archivadores en sombra) se lo encarga a Madame Dúplex, la fotocopiadora de la planta 50, que imprime a doble cara y tiene dos caras: al amanecer, el Gran Escáner del tejado sacará una copia gris de Almagre. Lina, la becaria 47, manda a A.G.U.A. un avión de papel rosa: «Desde Rejilla, con amor». Ramiro va disfrazado de caja de cartón; en el vestíbulo, el arco escáner lo fotocopia y Ramiro Copia (gris, «Cuec», odia el agua) se va a ocupar su puesto en el cuartel. Trampa en la copistería, cuac-fu entre folios y, en el tejado, un duelo en espejo contra una copia de ataque que acaba en los charcos de la lluvia (las copias no se mojan… hasta que se mojan) y el espejo de bolsillo de la Tetera: una fotocopiadora que se ve en un espejo se copia a sí misma hasta atascarse. «ATASCO DE PAPEL · BANDEJA 2». Llueven folios de colores sobre Rejilla y Lina se muda a Almagre. Código en `desde-rejilla/`, guion en `desde-rejilla/GUION.md`.
- `servicio-secreto.html` — **Al servicio secreto del estanque** (10:20): la cuarta película de Ramiro Lagos y la más larga. Es invierno y un cubito de hielo con patas taladra de noche el estanque helado: dos grados. Debajo está el cuartel de A.G.U.A. Lo manda el Profesor Témpano, el congelador de la cafetería de Sinergia al que jubilaron tras treinta años «por uno con dispensador de hielo», y que ahora tiene un balneario en el Pico Nevado donde «nada se derrite, nada cambia». A medianoche, en la Fiesta del Primer Hielo, bajará con su Trineo Glaciar a congelar el estanque y Almagre entero. Ramiro sube en teleférico disfrazado de pingüino con Lina, agente en prácticas, de secretaria. Su «cuac» lo delata y acaba en un bloque de hielo en la cámara frigorífica, hasta que Lina abre la puerta con su paraguas: un congelador con la puerta abierta no enfría ni un cubito. Huida en bandeja ladera abajo, un alud y un planeo con el paraguas hasta la fiesta. Allí, con la puerta del Profesor calzada con el paraguas, se le escapa el frío. Dentro guardaba la tarta de su bienvenida de 1994, que nadie vino a comerse. «Pues hoy hay fiesta». Código en `servicio-secreto/`, guion en `servicio-secreto/GUION.md`.
- `planta-99.html` — **Planta 99** (4:10, vertical): la quinta de Ramiro Lagos, pensada para el móvil y en cuatro capítulos de un minuto que se entienden solos. Monsieur Botones, la botonera de latón de la Torre Vértigo, lleva cuarenta años subiendo y bajando gente sin un «gracias» y con todo el mundo pulsando todos sus botones: hoy ha parado los ascensores con tres mil becarios dentro. «Hoy nadie sube. Nadie baja». Ramiro sube por el hueco: la cabina que le cae encima lo sube en el contrapeso, el agua de la piscina que tenía que ahogarlo lo sube flotando («Soy un pato») y salta de cabina en cabina por la zona exprés hasta la planta 99. Allí recuerda lo que vio en el vestíbulo: pulsar todos los botones le hace cosquillas. FUERA DE SERVICIO. Los becarios le dan las gracias y a Botones se le ponen los pilotos rosas. Código en `planta-99/`, guion en `planta-99/GUION.md`.
- `almagre-studios.html` — **Almagre Studios** (1:20): la presentación del canal. Severino Mansilla abre el telón del Teatro Principal y va llamando a cada género: Ramiro baja de una cuerda («Cuac»), los Ulloa asustan a Fermín, Teo y Valeria traen el amor (con café), Pipa grita «¡¡ACCIÓN!!» y los villanos salen al frente mientras los héroes retroceden. El remate: el botón de suscribirse es Monsieur Botones («¡No me pulsen todos a la vez!»), y Ramiro pulsa solo uno. Código en `presentacion/`, guion en `presentacion/GUION.md`.
- `solo-las-puntas.html` — **Solo las puntas** (6:34, especial fuera de canon): Don Nack, unas tijeras de peluquero que fueron CTO de Sinergia, quiere peinar la costa con su Gran Permanente para estirar Chile de Tierra del Fuego a Alaska («¿Y el resto del continente?» «Interior»). Ramiro llega en micro a la calle Araucanía, en Cerro Navia (Santiago), rodea a la Tortuga del barrio, que hiberna en la vereda, se quita de encima a diez quiltros haciéndolos dar vueltas alrededor de ella hasta que se duermen (el más chico, Cachupín, se despierta y se queda con él), cae en la silla-trampa («Tranquilo. Solo las puntas»), se suelta a cuac-fu y, cuando el ventanal resulta tener cerradura de Sinergia, Cachupín le roba la tarjeta a Don Nack: la neblina le encrespa el tupé, atasca la máquina y Chile vuelve a su tamaño como un rizo. Condenado a cortarle el pelo gratis a todo el barrio, los quiltros acaban con pompón. Código en `solo-las-puntas/`, guion en `solo-las-puntas/GUION.md`.
- `juramento-roto-trailer-v2.html` — **Tráiler v2** (1:49): escenas de las tres películas con personajes nuevos + primeros planos de manos (juramento de los niños, el hilo rojo, el perdón).

Controles: espacio pausa, ← → salta 10 s, M silencia, F pantalla completa. Las fuentes se cargan de Google Fonts: sin internet se ve con las de reserva.

## Pasar una película a vídeo (para YouTube)

Sin consola y sin saber programar:

1. Haz doble clic en **«Convertir a MP4»**, en esta misma carpeta:
   - Windows: `Convertir a MP4.bat`;
   - Mac: `Convertir a MP4.command` (la primera vez, clic derecho → *Abrir*);
   - Linux: `convertir-a-mp4.sh`.

   Si no tienes Python, el lanzador abre la página de descarga: instálalo (en Windows, marca *Add python.exe to PATH*) y vuelve a hacer doble clic.
2. Si la ventana dice **«Falta instalar…»**, pulsa **«Instalar lo necesario»**. Se hace una sola vez: son unos minutos y ~200 MB (Playwright, Chromium y un ffmpeg propio).
3. Elige la película, la calidad (1080p a 30 fps va bien para YouTube) y pulsa **«Convertir»**. El MP4 queda junto a la película; «Abrir carpeta del vídeo» te lleva a él.

También puedes arrastrar una película `.html` sobre el lanzador. Una película de 7 minutos tarda entre 20 y 40 minutos: cada fotograma se dibuja a su tiempo exacto, así que el vídeo sale igual que en el navegador aunque el ordenador sea lento. Se pueden convertir las películas del motor Escenarios (*Entre el Vapor y el Bit*, *¡Tiembla, Fermín!*, *¿Para llevar?*, *Licencia para graznar*, *Frecuencia Medialuna*, *Un alcalde de copa*, *Solo se nada dos veces*, *¡Tic, tac, talento!*, *Algo que traer*, los tres episodios de *El Juramento Roto en el Cine de Almagre*, *¡Corten!*, *Fermín, sin sustos*, *Desde Rejilla con amor*, *Al servicio secreto del estanque*, *Planta 99* (sale en vertical sin pedirlo) y las que vengan); las de los motores anteriores salen marcadas como «motor anterior».

Desde la consola es lo mismo: `cd peliculas` y `python ../herramientas/video.py` (ver más abajo).

## Reconstruir una película

Requiere Python 3 (y Node para comprobar la sintaxis).

```
cd motor
python build.py juramento-ep3        # o kurenai, juramento-ep1, juramento-ep2
node --check juramento-ep2/dist/_all.js
```

Sale en `motor/<pelicula>/dist/`: el `.html` completo y una variante `-artifact.html` para publicar. `build.py` reproduce exactamente las películas de `peliculas/` (comprobado byte a byte). El código de la v1 del Ep. I no se incluye: la v2 la reemplaza.

## Cambiar los personajes de las películas originales

```
cd cambio-personajes
python build.py juramento-ep1      # y ep2, ep3 → dist/<película>-nuevo.html (+ -artifact.html)
cd trailer && python build.py      # tráiler v2 → trailer/dist/trailer-v2.html (necesita los tres de arriba)
python shoot.py capturas/a 3 10 26 # fotogramas del tráiler en esos segundos
```

Usa `motor/` y `laboratorio/src` de esta misma carpeta.

## Probar

Requiere `pip install playwright pillow` y `playwright install chromium`.

```
python herramientas/capturas.py ruta/pelicula.html prueba 30 90 175     # fotogramas en esos segundos
python herramientas/hoja.py prueba hoja.png 30 90 175                   # hoja de contactos
python herramientas/rendimiento.py ruta/pelicula.html 30 90 420         # ms por fotograma (CPU)
python herramientas/audio.py ruta/pelicula.html                         # todos los eventos de sonido + reproducción a saltos
node herramientas/notas.js motor/juramento-ep2/dist/_all.js             # notas que faltan en NOTE
cd peliculas && python ../herramientas/video.py                        # todas las películas de la carpeta → .mp4 al lado (YouTube, 1080p30; requiere ffmpeg)
python herramientas/video.py peliculas/tiembla-fermin.html            # solo una (opciones: --fps 60, --w 2560 --h 1440, --desde/--hasta, --jobs N)
```

Cualquier película acepta `?t=SEGUNDOS` en la URL para abrir en modo prueba en ese instante.

## Motores legacy

`motor/` (películas originales), `fondos/` (Atlas de ciudades) y los fondos de `lofi-codes/` siguen funcionando, pero ya no se amplían. Los mapas nuevos se hacen con `escenarios/` (ver `ESCENARIOS.md`).

## Para empezar un episodio nuevo

1. Escribir el guion por tiempos en la biblia.
2. Copiar `motor/juramento-ep3` a una carpeta nueva y añadirla a `ORDER` y `NAME` en `build.py`.
3. Escenarios nuevos en un `02x_*.js`, escenas en `06_*.js`, partitura en `04b_music.js`.
4. Revisar con capturas, audio y rendimiento (ver `LECCIONES.md` §9 y §10).

> El skill publicable (con el motor Escenarios, una plantilla que funciona y las guías) está en `../plugins/sumi-e-canvas-film/` y se instala desde el marketplace del repo. `skill/SKILL.md` es la edición personal; `python plugins/sumi-e-canvas-film/sync.py` actualiza la pública.
