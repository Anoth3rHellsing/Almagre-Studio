/* Expedientes de Ramiro Lagos · El Pato de Oro: expediente 7 (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar) */
const EXP_CASOS = [
  { n: 7, total: 8, id: 'don-caudal', villano: 'DON CAUDAL', pelicula: 'EL PATO DE ORO',
    hook: ['LE HICIERON UNA ESTATUA', 'Y SE LA ROBARON ESA NOCHE'],
    shots: [[95.6, 5.0], [102.2, 1.4], [136.1, 4.6], [156.9, 1.3], [223.0, 2.6], [248.0, 6.3], [311.8, 4.7], [319.0, 4.4], [401.3, 3.1], [490.2, 6.0]],
    pregunta: ['¿CUÁL ES LA COMBINACIÓN', 'DE DON CAUDAL?'], preguntaChica: 'PISTA: NADIE LA CAMBIÓ NUNCA',
    proximo: 'EL GRAN GRIFO · CLASIFICADO' },
];
