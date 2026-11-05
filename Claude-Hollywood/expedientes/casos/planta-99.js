/* Expedientes de Ramiro Lagos · Planta 99: expediente 6 (tiempos en la película, en segundos)
   La película ya es vertical (FILM.vertical = true): las tomas salen tal cual, sin reencuadrar.
   chipY baja la etiqueta: arriba están el rótulo PLANTA 99 · n/4 y la caja de diálogo de la película. */
const EXP_CASOS = [
  { n: 6, total: 8, id: 'monsieur-botones', villano: 'MONSIEUR BOTONES', pelicula: 'PLANTA 99', chipY: .365,
    hook: ['40 AÑOS SIN QUE NADIE', 'LE DIERA LAS GRACIAS'],
    shots: [[0.1, 4.4], [14.3, 3.9], [20.5, 3.25], [25.9, 3.4], [33.9, 5.5], [56.3, 3.3], [64.95, 6.35], [88.1, 2.0], [112.2, 2.0], [125.1, 4.6]],
    pregunta: ['¿PULSAS TODOS LOS', 'BOTONES DEL', 'ASCENSOR? SÍ · NO'], preguntaChica: 'RESPONDE · BOTONES LO SABRÁ',
    proximo: 'DON CAUDAL' },
];
