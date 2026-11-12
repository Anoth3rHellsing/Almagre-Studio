# El mañana nunca muere · guion por tiempos

Episodio 31 (Ramiro 14: la de Lina), después de *Roscón Royale*. Horizontal, **8:11**. Primer episodio del arco de **Rejilla sin jefe** (tres episodios: este, las elecciones y la Copia; ver «Para el futuro»). Hecho en modo auto. Los tiempos salen de `dialogos.py` (el guion hablado línea a línea, que escribe `src/07_dialogos.js`); las escenas leen sus marcas.

Cumple la promesa del cartel de *Roscón Royale*: «En Rejilla no manda nadie».

**Logline.** El viernes 8 de enero, tres mil becarios hacen cola delante del reloj de fichar de la Torre Sinergia, como todos los días. Ya no hay Junta, ni rey, ni silla: arriba no hay nadie. Pero nadie les ha dicho que paren, y al salir el reloj les sella la tarjeta: «MAÑANA · 8:00». La becaria 48, que salió de Rejilla hace tres semanas y vive en el Hotel Medialuna, sigue cogiendo el autobús de la línea 7 antes del alba para ir a fichar. Lina, que fue la 47, va con ella, con Fermín (que trabajó allí tres semanas de sellador y salió corriendo) y con una caja de cartón a la que se le ve el pico. No hay villano. No hay a quién darle una patada. Y si Lina les ordena que se vayan, la que manda es ella.

**Las reglas del mundo** (se enseñan antes de usarse y todas se pagan).
1. **Al salir, el reloj te sella la tarjeta: «Mañana, a las ocho».** Lo cuenta la 48 en el autobús (inserto de la tarjeta). Paga al final: el lunes hay cola, más corta, y quien viene es porque quiere; en el cartel, la tarjeta dice «MAÑANA · ______».
2. **En Rejilla, quien firma, manda.** Las noticias llegan por circular, las circulares las firma Dirección y en Dirección no hay nadie. Paga en la oficina: al formulario 7-B («Cese de actividad») le falta la firma; si Lina lo firma, manda ella, y la silla de Dirección llega rodando sola hasta su lado. Lina deja el bolígrafo: «No».
3. **Las ventanas de Sinergia no se abren.** Lo dice la 48 con el avión en la mano. Paga enseguida: es lo único que Ramiro arregla de una patada en todo el episodio. «Para eso sí».
4. **Un avión de papel le llega a alguien** (de *Desde Rejilla con amor*: así pidió ayuda Lina). Paga tres mil veces: los aviones llegan a Almagre, cada vecino contesta uno y el Barón los devuelve soplando.
5. **El Barón solo sopla si no lo miran** («No me miren»).

**El corazón.** Lina creía que los demás se quedaban porque querían, o porque no les dejaban irse. No es eso: es que no se les ocurre mañana. Nadie les ha preguntado nunca qué harían. Ella misma tardó tres años en que se le ocurriera una cosa (ir a una fiesta que vio en una foto). A la 48 le cuesta un rato largo y sale la más pequeña: «Desayunar despacio». Eso se escribe en el dorso de un formulario, se pliega y se echa a volar. No es una orden ni un permiso: es una pregunta. Y la 48, que no tenía nombre, se pone uno: Alba, la hora a la que salía todos los días.

**La sorpresa.** No hay jefe final. El momento de más tensión es un bolígrafo: tres mil cabezas vueltas hacia Lina, una megafonía que dice «Dirección, por favor. La esperan en su silla» y un sillón negro que llega rodando. Y lo más grande del episodio no es una pelea sino tres mil aviones de papel saliendo de una torre gris al atardecer.

**Continuidad.** Después de *Roscón Royale* (7 de enero, jueves): el 8 es viernes, el 9 sábado, el 10 domingo y el 11 lunes. Doña Paz tiene a Artabán en el mostrador del hotel, con su bufanda (cameo, no habla). La cuarta silla está junto a la fuente con su placa (SILLA LIBRE). La 48 salió del búnker con Lina en *Las goteras son eternas* («¿Tú eres la cuarenta y siete?» «Era»). Fermín fue sellador en la planta 30 (*Fermín, sin sustos*) y trae el café sin azúcar, como dijo Lina. Ramiro va disfrazado de caja, como en *Desde Rejilla con amor*, y solo da una patada útil. A.L.M.A. es la ley en Almagre, no en Rejilla. El final enlaza con el episodio siguiente («Podríamos votarlo». «¿Qué es votar?») y, en el tejado de la Torre, con la Copia: la «copia de ataque» que Madame Dúplex imprimió allí y Ramiro venció con los charcos.

## Reparto
- **La 48 → Alba (nueva, `b48`):** becaria de cartón con corbata gris, diadema lila y una chapa con el 48. Tímida, exacta, de frases cortas. Al final, sin corbata y con un lazo de papel.
- **Lina:** la protagonista. Paraguas rosa. Ya no da órdenes ni las recibe; aprende que tampoco puede darlas.
- **Fermín:** vuelve a Rejilla y no sale corriendo. Sus sellos, temblando, salen perfectos («Es que aquí tiemblo al ritmo»).
- **Ramiro Lagos:** en una caja de cartón hasta la patada al enchufe; después, gabardina. Casi no habla. No puede arreglar nada… salvo una ventana.
- **La megafonía** (`megafonia`): una cinta. Sin cuerpo ni retrato.
- **Los becarios** (`becario`, `becarioA`): tres mil. Dos de ellos hablan.
- **Doña Paz** (y Artabán en el timbre), **Clavija** al teléfono (no sale), **Teo, Valeria, Hortensia, Tito, Lola, Don Próspero, el Barón, Rosa**.
- **Ramiro Copia** (`copia`): un pico gris que sale de un charco. Una palabra.

## Decorados
Reutilizados: el vestíbulo de la Torre con el arco del escáner y la planta 30 de sellado (por `vestibuloMN` y `oficinaMN`), el tejado con el Gran Escáner, el Hotel Medialuna, la Plaza Mayor con la cuarta silla, la terraza de Molienda. Nuevos: **el interior del autobús de la línea 7** (`src/22_bus.js`), con el paisaje que se vuelve cuadrícula, y **la Torre Sinergia por fuera** (`src/24_torre.js`), al alba y al atardecer, soltando aviones. Utilería nueva (`src/20_cosas.js`): el reloj de fichar con sus tarjeteros, la tarjeta, la bocina de megafonía, el tubo neumático, el formulario 7-B, los aviones de papel y su pliegue, la silla de Dirección, la foto de la fiesta y el charco de tóner.

## Escenas
| Tiempo | Escena | Qué pasa |
|---|---|---|
| 0:00 | **Lo de ayer** | Viernes 8, 7:55. La Torre con la planta 100 a oscuras. La cola del reloj de fichar. «Buenos días. Sinergia les desea una jornada productiva». ¡CLAC! «¿Quién manda hoy?» «No pone». «¿Y qué hacemos?» «Lo de ayer». |
| 0:24 | Títulos | Una tarjeta de fichar; el sello: EL MAÑANA NUNCA MUERE. |
| 0:35 | **El siete** | El Hotel Medialuna, 6:40. La 48 baja de puntillas con la corbata puesta. «¿Otra vez tan temprano, hija?» «Entro a las ocho». «¿Dónde?» «...Donde siempre». Paz llama a Clavija: «La niña ha vuelto a coger el siete». En el timbre del mostrador, Artabán, con bufanda, mira. |
| 1:09 | **Línea 7** | El autobús. «Tú eres la cuarenta y siete». «Era. Ahora soy Lina». Fermín trae café, sin azúcar. «¿Por qué vuelves? Allí no manda nadie». «Al salir, el reloj te sella la tarjeta. "Mañana, a las ocho"». «¿Y si no vas?» «No lo sé. Nunca he no ido». Fermín salió de allí corriendo. Detrás, una caja de cartón: «Jefe. Se le ve el pico». Fuera, todo se vuelve gris. |
| 2:00 | **El reloj de fichar** | El vestíbulo. Lina, subida a un banco: «¡Arriba no hay nadie! ¡Os podéis ir a casa!». «¿Es una orden?» «No. Es una noticia». «Las noticias llegan por circular». «¿Quién las firma?» «Dirección». «¡No hay nadie!» «Entonces no hay circular». ¡CLAC! Ramiro le da una patada al enchufe: el reloj se apaga… y tres mil becarios se quedan quietos en la fila. «En 2019 estuvimos once días». Lina lo vuelve a enchufar. «Jefe. Así no». |
| 2:52 | **Quien firma, manda** | La planta 30. Los formularios suben por el tubo y bajan sin firmar: son los mismos desde el día 2. Fermín encuentra su mesa y su sello: el 7-B, «Cese de actividad». Tres sellos perfectos. Vuelve: «Falta firma». «¿Y si lo firmo yo?». Tres mil cabezas. «Quien firma, manda». La silla de Dirección llega rodando. «Dirección, por favor. La esperan en su silla». La 48: «Si firmas tú, mañana venimos por ti». Lina deja el bolígrafo. «No». |
| 4:04 | **La ventana** | La máquina de café, a media tarde. «¿Por qué te fuiste?» «Porque vi una foto. De una fiesta». «No es que no tengan permiso. Es que no se les ocurre mañana». «¿Qué harías mañana, si pudieras? Una cosa. Pequeña». Silencio largo. «...Desayunar despacio». «Escríbelo». Lo pliega: un avión. «Las ventanas de Sinergia no se abren». ¡PAF! «Para eso sí». El avión sale. |
| 5:09 | **Tres mil** | «¿Qué has escrito?» «Desayunar despacio». «¿Eso se puede?» «No pone en ningún sitio que no». «...Ver el mar». «Aprender a silbar». «Dormir la siesta». «Tener nombre». De mesa en mesa. La megafonía se atasca. La Torre, desde fuera, soltando aviones por todas las plantas. «Son tres mil». «Desde Rejilla. Con amor». |
| 5:58 | **A contestar** | Sábado, la plaza llena de aviones. «"Desayunar despacio"». «Eso lo servimos nosotros». Lola: «Han llegado tres mil cartas. Y todas piden mañana». Próspero: «¡A contestar! ¡Una cada uno!». «¿Y cómo vuelven?» El Barón: «No me miren». Sopla. |
| 6:34 | **Alba** | Domingo, la terraza de Molienda, con becarios en las mesas. La 48 lee su avión: «Aquí se desayuna despacio los domingos. Posdata: ¿cómo te llamas?». «No tengo». «Yo me lo puse sola. Lina, de la línea siete». «Alba. Es la hora a la que salía». Fermín: «No he salido corriendo». «Has salido andando. Conmigo». Rosa: «¿Y mañana? ¿Vuelven?» Ramiro: «El que quiera». |
| 7:21 | **Lunes** | El reloj de fichar: hay cola, más corta. Alguien apaga la megafonía a media frase. «Hoy vengo porque quiero». «¿Y qué hacemos?» «No lo sé». «¿Y quién lo decide?» «...Podríamos votarlo». «¿Qué es votar?». |
| 7:45 | El tejado | El sol de enero seca un charco gris. Asoma un pico. «...Cuec». |
| 7:58 | Cartel | La tarjeta: «MAÑANA · ______». «Mañana no viene escrito». RAMIRO LAGOS VOLVERÁ. |

## Sonido
- **El tema de Lina:** su motivo vuelto canción; caja de música en el hotel, pizzicato en el autobús y completo cuando salen los aviones.
- **El hilo musical de Sinergia:** una bossa de ascensor insulsa, en bucle, que se atasca con los aviones y se apaga para siempre el lunes.
- **Los sellos:** tres mil a la vez son el pulso de la oficina. Paran de golpe cuando todos miran a Lina.
- **El reloj de fichar:** ¡CLAC! regular en el vestíbulo; el silencio cuando Ramiro lo desenchufa.
- **Los aviones:** miles de pliegues y un aleteo de papel que parece un aplauso.
- **El tejado:** viento, un pulso metálico lento y un «cuec».

## Lo que cambió al producir
- **El desayuno es en la terraza de Brasa y Bruma**, junto al mar, con una pizarra: «Molienda · en la terraza · Desayunos despacio (los domingos)». No existía una terraza de Molienda con sol.
- **A la ventana se sube por el radiador**, y la megafonía de la planta 30 es una bocina propia en el ventanal: se le mete un avión y se atasca.
- **El lazo de Alba es la carta contestada**, doblada.
- **La megafonía del lunes se apaga con el palo de una escoba**, uno subido a hombros de otro.
- **La 48 cruza el vestíbulo del hotel por delante del mostrador** (el decorado no tiene escalera).
- **La partitura guarda el instante de cada sonido** (`SON_MN`) y las escenas dibujan contra esa tabla.

## El short
`el-manana-nunca-muere-short/` («Ya no manda nadie. ¿Por qué siguen yendo?», 0:58, vertical 9:16, compuesto para el móvil, no recortado): el gancho (la tarjeta de fichar de la becaria 48 y las dos frases; a los 2,35 s cae el sello: «MAÑANA · 8:00», ¡CLAC!) y cuatro tramos de la película redibujados en vertical con su sonido y sus diálogos exactos: la cola («¿Quién manda hoy?» «No pone.» «¿Y qué hacemos?» «Lo de ayer.»), Lina subida al banco («¿Es una orden?» … «Entonces no hay circular.»), «Quien firma, manda» (la cámara sigue a la silla de Dirección, que entra rodando sola, y acaba en la cara de Lina) y la Torre soltando los tres mil aviones («Desde Rejilla. Con amor.»). Al final, el cartel: el cielo del alba lleno de aviones, el título y la 48. No enseña el nombre de Alba, ni el desayuno, ni el tejado.

Las miniaturas están en `el-manana-nunca-muere-miniaturas/`: la del episodio (16:9: la Torre al atardecer soltando aviones, la 48 con su tarjeta y Lina, «3.000 BECARIOS · 0 JEFES») y la del short (9:16: la pregunta, la tarjeta con el sello y la fila). Los títulos y descripciones, en `PUBLICAR.md`.

## Para el futuro
- **Las primeras elecciones de Rejilla** («Solo para tus votos»): «Podríamos votarlo». «¿Qué es votar?».
- **La Copia** se está secando en el tejado de la Torre (ver el arco en `../roscon-royale/GUION.md`, «Para el futuro»).
- Alba vive en el Hotel Medialuna y desayuna despacio los domingos. Lina y Fermín salieron de Rejilla andando.
