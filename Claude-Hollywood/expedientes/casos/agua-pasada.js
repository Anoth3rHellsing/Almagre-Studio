/* Expedientes de Ramiro Lagos · Agua pasada: expediente 8, el último (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar)
   Sin spoilers del final de temporada: ni la puerta que se abre ni quién es el Gran Grifo. */
const EXP_CASOS = [
  { n: 8, total: 8, id: 'gran-grifo', villano: 'CLASIFICADO', pelicula: 'AGUA PASADA',
    hook: ['TODOS SUS CASOS', 'LLEVAN EL MISMO SELLO'],
    shots: [[.4, 2.4, { fade: .3 }], [25.7, 5.4], [55.4, 8.0], [211.5, 2.3], [222.3, 2.2], [306.7, 1.9], [521.0, 5.0],
      [552.7, 2.1], [578.7, 2.0], [850.3, 1.8, { fit: true }], [874.7, 1.3, { fit: true }], [946.2, 2.0, { fit: true }], [950.9, 1.5], [952.4, .8, { fit: true }]],
    pregunta: ['¿QUIÉN ES EL GRAN GRIFO?', 'TU TEORÍA EN COMENTARIOS'], preguntaChica: 'SIN SPOILERS, POR FAVOR',
    proximo: null, final: ['TEMPORADA 1 COMPLETA EN EL CANAL', 'RAMIRO VOLVERÁ... CON A.L.M.A.'] },
];
