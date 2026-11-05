/* Expedientes de Ramiro Lagos · Solo se nada dos veces: expediente 3 (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar) */
const EXP_CASOS = [
  { n: 3, total: 8, id: 'baron-secamanos', villano: 'BARÓN SECAMANOS', pelicula: 'SOLO SE NADA DOS VECES',
    hook: ['27 AÑOS SIN QUE NADIE', 'SE SECARA CON ÉL'],
    shots: [[10.1, 12.0], [70.5, 6.1], [128.1, 6.0], [140.5, 6.5], [177.9, 4.3], [184.5, 6.0], [246.7, 2.2], [255.9, 2.4], [270.5, 5.1]],
    pregunta: ['CONFIESA:', '¿TÚ TAMBIÉN TE SECAS', 'EN LOS PANTALONES?'], preguntaChica: 'SÍ · NO · RESPONDE EN COMENTARIOS',
    proximo: 'MADAME DÚPLEX' },
];
