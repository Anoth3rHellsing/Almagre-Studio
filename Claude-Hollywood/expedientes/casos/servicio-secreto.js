/* Expedientes de Ramiro Lagos · Al servicio secreto del estanque: expediente 5 (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar) */
const EXP_CASOS = [
  { n: 5, total: 8, id: 'profesor-tempano', villano: 'PROFESOR TÉMPANO', pelicula: 'AL SERVICIO SECRETO DEL ESTANQUE',
    hook: ['UN CONGELADOR QUIERE', 'PARAR EL TIEMPO'],
    shots: [[15.1, 5.9], [209.1, 4.3], [217.2, 1.5], [249.7, 5.3], [258.8, 2.9], [309.0, 4.9], [319.1, 4.7], [337.0, 5.7], [343.7, 3.0], [480.6, 1.8]],
    pregunta: ['¿TÚ TAMBIÉN DEJAS', 'LA NEVERA ABIERTA?', 'SÍ · NO'], preguntaChica: 'RESPONDE EN COMENTARIOS',
    proximo: 'MONSIEUR BOTONES' },
];
