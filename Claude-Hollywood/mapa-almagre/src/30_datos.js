/* =====================================================================
   MAPA DE ALMAGRE · LOS SITIOS
   r: el rectángulo de la zona en el mundo (x, y, ancho, alto) · a: dónde va su nombre · lug: los sitios de dentro
   (x, y en el mundo, la foto, quién está y en qué película sale). GUARIDAS: lo que sale con candado.
   ===================================================================== */
const ZONAS = [
  { id: 'ulloa', nom: 'Mansión Ulloa', corto: 'MANSIÓN ULLOA', sub: 'Más allá del río · camino del oeste', r: [6, 54, 66, 58], a: [39, 50],
    txt: 'Pasando el puente de piedra, entre árboles que nadie poda. Siete salas, un jardín y tres fantasmas con muy buenos modales. Fermín pasó aquí una noche entera por un millón de almadólares.',
    lug: [
      { id: 'jardin', nom: 'El jardín', x: 39, y: 102, quien: [['pituca', 'Pituca']], peli: '¡Tiembla, Fermín!', txt: 'La verja chirría sola. El camino de grava lleva a la puerta, y casi siempre hay alguien mirando desde una ventana del segundo piso.' },
      { id: 'biblioteca', nom: 'La biblioteca', x: 27, y: 82, quien: [['evaristo', 'Don Evaristo']], peli: '¡Tiembla, Fermín!', txt: 'Chimenea encendida aunque nadie la encienda. Don Evaristo reordena los libros por orden de susto.' },
      { id: 'musica', nom: 'El salón de música', x: 50, y: 82, quien: [['rosaura', 'Doña Rosaura']], peli: '¡Tiembla, Fermín!', txt: 'El piano tiene dientes y muy mal carácter. Doña Rosaura dice que solo muerde a quien desafina.' },
      { id: 'sotano', nom: 'El sótano', x: 39, y: 92, quien: [['fermin', 'Fermín (de visita)']], peli: '¡Tiembla, Fermín!', txt: 'Con un palmo de agua. Fermín escapó del piano saltando aquí abajo. Desde entonces no baja escaleras.' }] },
  { id: 'ribera', nom: 'La Ribera', corto: 'RIBERA', sub: 'La orilla del río Almagre', r: [36, 200, 132, 92], a: [126, 296],
    txt: 'Las afueras del pueblo, a la orilla del río. Un prado, un sauce, ciruelos y la casita de Tito sobre pilotes. Cuando el río crece, el prado desaparece.',
    lug: [
      { id: 'casita', nom: 'La casita de Tito', x: 103, y: 234, quien: [['tito', 'Tito Mimbre']], peli: 'Algo que traer', txt: 'Una sola habitación de madera: cocina, taller y dormitorio. La tormenta se llevó la primera; Almagre entero le hizo esta.' },
      { id: 'puente', nom: 'El puente y el molino', x: 72, y: 252, quien: [], peli: 'Algo que traer · Archivos de A.G.U.A.', txt: 'El puente de madera cruza a la otra orilla, donde gira la rueda del molino. Desde aquí se vio llegar la crecida y al Rey Gotón.' },
      { id: 'huerto', nom: 'El huerto de ciruelos', x: 141, y: 271, quien: [], peli: 'Algo que traer', txt: 'Ciruelos en hilera y un horno de barro. Tito hizo aquí la mermelada para la Feria del Regalo.' }] },
  { id: 'plaza', nom: 'Plaza Mayor', corto: 'PLAZA', sub: 'El corazón de Almagre', r: [138, 94, 116, 140], a: [210, 238],
    txt: 'Adoquines, naranjos y la fuente nueva. Al norte, el Ayuntamiento con su reloj; en la esquina, el Teatro Principal. Aquí se celebra la Feria del Regalo, donde nada se vende.',
    lug: [
      { id: 'fuente', nom: 'La fuente', x: 210, y: 192, quien: [], peli: 'Un alcalde de copa · Archivos de A.G.U.A.', txt: 'Don Próspero la arregló en su primera semana. Un 2 de abril se desbordó y del pilón salió rugiendo el León del Caño.' },
      { id: 'ayuntamiento', nom: 'El Ayuntamiento', x: 210, y: 140, quien: [['prospero', 'Don Próspero Copete']], peli: 'Un alcalde de copa', txt: 'Torre del reloj y balcón con bandera. Desde que el alcalde es una mandarina con sombrero de copa, la puerta está siempre abierta.' },
      { id: 'teatro', nom: 'El Teatro Principal', x: 155, y: 138, quien: [['severino', 'Severino Mansilla']], peli: '¡Tic, tac, talento! · El Juramento Roto en el Cine de Almagre', txt: 'Teatro a la italiana con marquesina de bombillas. Aquí fue la Gran Gala Tic-Tac y aquí se inauguró el Cine de Almagre. Entre bambalinas, el regidor no deja pasar a nadie.' },
      { id: 'quiosco', nom: 'El quiosco de música', x: 184, y: 216, quien: [['pipa', 'Pipa Copete']], peli: 'Un alcalde de copa · ¡Corten!', txt: 'Ocho columnas y tejado de zinc. Pipa lo usa de plató y grita «¡¡ACCIÓN!!» con el megáfono.' }] },
  { id: 'calle', nom: 'Calle Almagre', corto: 'CALLE', sub: 'La calle de siempre, renovada', r: [254, 128, 140, 104], a: [324, 236],
    txt: 'Escaparates con alguien atendiendo y una habitación de verdad detrás de cada ventana. Se cruza por el paso de cebra para entrar en los sitios. Al final, la parada de la línea 7.',
    lug: [
      { id: 'molienda', nom: 'Molienda Reserva', x: 294, y: 176, quien: [['valeria', 'Valeria']], peli: '¿Para llevar?', txt: 'La cafetería de Valeria. Cada mañana Teo pedía un cortado doble para llevar, hasta el sábado en que pidió «para tomar aquí».' },
      { id: 'hotel', nom: 'Hotel Medialuna', x: 331, y: 170, quien: [['paz', 'Doña Paz']], peli: 'Frecuencia Medialuna', txt: 'Doña Paz, un ovillo de lana, lo lleva desde hace veinte años. Aquí nadie se queda en la calle, y Lola no pagó ni una noche.' },
      { id: 'azotea', nom: 'La azotea del Medialuna', x: 338, y: 136, quien: [['lola', 'Lola Frecuencia']], peli: 'Frecuencia Medialuna', txt: 'La antena de Lola y Radio Medialuna, en el 88.8. La primera canción fue para una nube que llevaba siete días lloviendo.' },
      { id: 'estudio', nom: 'El estudio de Teo', x: 281, y: 212, quien: [['teo', 'Teo Cazorla']], peli: 'Entre el Vapor y el Bit · ¿Para llevar?', txt: 'Calle Almagre, 3. El despertador marca las 8:30 y Teo ya llega tarde. Siempre.' },
      { id: 'cuartob', nom: 'El cuarto B', x: 325, y: 214, quien: [['fermin', 'Fermín']], peli: 'Fermín, sin sustos', txt: 'El piso de Fermín, en el 4.º B. La tele tiene antena de conejo y la foto de sus amigos vuelve a estar boca arriba.' },
      { id: 'kiosko', nom: 'El quiosco de Anselmo', x: 344, y: 203, quien: [['anselmo', 'Anselmo']], peli: 'Archivos de A.G.U.A.', txt: 'Aquí se compra El Eco de Almagre. Anselmo lo lee entero antes de venderlo, por si acaso.' }] },
  { id: 'parque', nom: 'Parque del Invernadero', corto: 'PARQUE', sub: 'El estanque, el invernadero y la Reserva', r: [400, 46, 98, 240], a: [448, 290],
    txt: 'Árboles, farolas y el estanque donde vive Ramiro. Al norte, el Invernadero de Cristal y Hierro y, detrás, la Reserva Natural. Lo que hay bajo el estanque no sale en ningún plano oficial.',
    lug: [
      { id: 'estanque', nom: 'El estanque', x: 438, y: 212, quien: [['ramiro', 'Ramiro Lagos', { spy: true }]], peli: 'Entre el Vapor y el Bit · Licencia para graznar', txt: 'Nenúfares, juncos y un pato que lleva a sus patitos de paseo cada mañana. Los patos no ven nada. Este, sí.' },
      { id: 'cuartel', nom: 'El cuartel de A.G.U.A.', x: 458, y: 216, quien: [['rosa', 'Rosa Mijares'], ['tetera', 'la Tetera']], peli: 'Licencia para graznar · Agua pasada', txt: 'Al fondo del estanque. Agencia Gubernamental de Urgencias Acuáticas: el teléfono rojo, la Tetera con el equipo del día y Rosa, que de día es segunda de cocina.' },
      { id: 'invernadero', nom: 'El Invernadero', x: 448, y: 112, quien: [], peli: 'Entre el Vapor y el Bit', txt: 'Cristal y hierro, con su cúpula. Por dentro sigue hasta la Reserva.' },
      { id: 'reserva', nom: 'La Reserva Natural', x: 452, y: 74, quien: [['hortensia', 'Hortensia']], peli: 'Un alcalde de copa · Archivos de A.G.U.A.', txt: 'Palmeras, nenúfares y carpas. El rincón de Hortensia está siempre vivo, aunque un verano Doña Regadera casi lo ahoga.' }] },
  { id: 'brasa', nom: 'Brasa y Bruma', corto: 'BRASA Y BRUMA', sub: 'Paseo de la Bruma · entre el estanque y la playa', r: [494, 160, 54, 74], a: [521, 238], nuevo: true,
    txt: 'La cocina de dos estrellas en la Guía Brújula, en el paseo de tablas que baja del parque al mar. La bruma del nombre es la del mar, que sube por las tardes y se mezcla con el humo de la robata.',
    errata: 'Corregido en el mapa: Brasa y Bruma no está en la Plaza Mayor. Está en su propio sitio, en el paseo de la Bruma, entre el estanque y la playa.',
    lug: [
      { id: 'brasaFachada', nom: 'La fachada', x: 521, y: 201, quien: [], peli: 'Entre el Vapor y el Bit', txt: 'Tejado de cobre, chimenea y el rótulo con sus dos estrellas. A las 8:30 de la mañana ya huele a binchotan.' },
      { id: 'brasaCocina', nom: 'La cocina', x: 509, y: 183, quien: [['teo', 'Teo Cazorla']], peli: 'Entre el Vapor y el Bit', txt: 'Acero cepillado, azulejo biselado y cobre. Teo, jefe de partida, sella, flamea y emplata para la Guía Brújula.' },
      { id: 'brasaPase', nom: 'El pase', x: 534, y: 183, quien: [['rosa', 'Rosa Mijares']], peli: 'Entre el Vapor y el Bit', txt: 'Rosa revisa cada plato antes de que salga. De noche dirige A.G.U.A.; de día, aquí no se le escapa ni una miga.' },
      { id: 'brasaTerraza', nom: 'La terraza', x: 523, y: 222, quien: [['valeria', 'Valeria'], ['teo', 'Teo']], peli: 'Entre el Vapor y el Bit · ¿Para llevar?', txt: 'Al otro lado del paseo, con farolillos y vistas al mar. Las mejores mesas son las que quedan dentro de la bruma.' }] },
  { id: 'playa', nom: 'La playa', corto: 'PLAYA', sub: 'Paseo marítimo, muelle y faro', r: [548, 22, 92, 300], a: [568, 344],
    txt: 'Arena, sombrillas y el paseo marítimo de tablas. En el cabo, el faro; mar adentro, el Monte Toalla. El día más caluroso del año, todo Almagre está aquí.',
    lug: [
      { id: 'chiringuito', nom: 'Chiringuito La Ola', x: 561, y: 287, quien: [['ivan', 'Iván']], peli: '¡A la playa!', txt: 'Sombrillas, granizados y la mejor sombra de la playa.' },
      { id: 'torre', nom: 'La torre del socorrista', x: 573, y: 226, quien: [], peli: 'Archivos de A.G.U.A.', txt: 'Desde aquí se ve llegar a Olga la Ola. Lleva silbato, y la Tetera lo afinó para A.G.U.A.' },
      { id: 'muelle', nom: 'El muelle y el faro', x: 606, y: 150, quien: [], peli: 'Un alcalde de copa · ¡A la playa!', txt: 'Tablas sobre pilotes hasta mar abierto. Al atardecer, el faro del cabo empieza a girar.' },
      { id: 'helados', nom: 'Los helados del Doctor Beige', x: 559, y: 172, quien: [['beige', 'Doctor Beige', { happy: true }]], peli: 'Solo se nada dos veces · ¡A la playa!', txt: 'El exvillano de oficina, ahora de colores. Vende helados por orden alfabético y aún está aprendiendo a tumbarse en una toalla.' }] },
];
const GUARIDAS = [
  { id: 'presa', nom: 'La presa', x: 95, y: 20, quien: [['becario', 'un becario']], peli: 'Agua pasada', txt: 'Río arriba. A medianoche el Gran Grifo iba a abrirla. Ramiro inundó su propio cuartel para ganar tiempo.' },
  { id: 'pico', nom: 'Pico Nevado', x: 205, y: 6, quien: [['tempano', 'Profesor Témpano']], peli: 'Al servicio secreto del estanque', txt: 'Se sube en teleférico. Arriba, el balneario de Témpano, donde nada se derrite y nada cambia.' },
  { id: 'rejilla', nom: 'Ciudad Rejilla', x: 399, y: 40, quien: [['duplex', 'Madame Dúplex']], peli: 'Frecuencia Medialuna · Desde Rejilla con amor · Planta 99 · El Pato de Oro', txt: 'Por la carretera del norte, en la línea 7. La ciudad cuadriculada de Sinergia S.A.: la Torre Vértigo, la junta y la bóveda de Don Caudal.' },
  { id: 'toalla', nom: 'Monte Toalla', x: 618, y: 318, quien: [['secamanos', 'Barón Secamanos']], peli: 'Solo se nada dos veces', txt: 'Al otro lado de la bahía, en patín con forma de pato. El lago del cráter es una tapa pintada (¡clonc!).' },
  { id: 'isla', nom: 'Isla Gris', x: 636, y: 196, quien: [['becario', 'becarios']], peli: 'Licencia para graznar', txt: 'Mar adentro, fuera del mapa. Tenía forma de grapadora y una caja de Sinergia del tamaño de un pato. Ya no está: alguien pulsó el botón que decía NO PULSAR.' },
];
/* las tuberías de A.G.U.A.: tapas y tramos (para la capa TUBERÍAS) */
const TAPAS = { cuartel: [448, 226], ribera: [118, 200], plaza: [236, 222], calle: [366, 191], molienda: [294, 183], estudio: [281, 200], ulloa: [60, 106],
  brasa: [521, 214], playa: [566, 214], reserva: [448, 96], teatro: [168, 152], hotel: [331, 183] };
const TUBOS = [['cuartel', 'calle'], ['calle', 'plaza'], ['plaza', 'ribera'], ['ribera', 'ulloa'], ['cuartel', 'brasa'], ['brasa', 'playa'], ['cuartel', 'reserva'], ['calle', 'molienda'], ['calle', 'hotel'], ['plaza', 'teatro'], ['calle', 'estudio']];
