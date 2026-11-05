/* Expedientes de Ramiro Lagos · Al servicio secreto del estanque: expediente 5 (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar) */
const EXP_CASOS = [
  { n: 5, total: 8, id: 'profesor-tempano', villano: 'PROFESOR TÉMPANO', pelicula: 'AL SERVICIO SECRETO DEL ESTANQUE',
    hook: ['UN CONGELADOR QUIERE', 'PARAR EL TIEMPO'],
    shots: [[12.0, 9.0], [209.1, 9.6], [249.7, 5.3], [258.7, 3.1], [308.9, 5.0], [319.1, 4.9], [336.9, 9.0], [445.3, 4.0], [452.0, 3.5], [466.0, 3.0]],
    pregunta: ['¿TÚ TAMBIÉN DEJAS', 'LA NEVERA ABIERTA?', 'SÍ · NO'], preguntaChica: 'RESPONDE EN COMENTARIOS',
    proximo: 'MONSIEUR BOTONES' },
];
