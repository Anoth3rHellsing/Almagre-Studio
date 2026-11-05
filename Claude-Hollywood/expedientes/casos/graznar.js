/* Expedientes de Ramiro Lagos · Licencia para graznar: expedientes 1 y 2 (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar) */
const EXP_CASOS = [
  { n: 1, total: 8, id: 'ramiro-lagos', villano: 'RAMIRO LAGOS', pelicula: 'LICENCIA PARA GRAZNAR',
    hook: ['TODOS CREEN', 'QUE ES SOLO UN PATO'],
    shots: [[10.1, 7.0], [22.6, 6.0], [44.6, 1.5], [55.9, 6.8], [88.1, 8.3], [116.0, 2.8], [131.5, 5.1]],
    pregunta: ['¿QUÉ ARTILUGIO QUIERES?', 'MIGAS · PARAGUAS · FEDORA'], preguntaChica: 'RESPONDE EN COMENTARIOS',
    proximo: 'EL DOCTOR BEIGE' },
  { n: 2, total: 8, id: 'doctor-beige', villano: 'DOCTOR BEIGE', pelicula: 'LICENCIA PARA GRAZNAR',
    hook: ['UN ARCHIVADOR QUIERE', 'VOLVERTE GRIS'],
    shots: [[121.7, 9.3], [190.5, 6.7], [221.1, 7.3], [244.3, 2.4], [252.6, 1.4], [258.3, 5.0], [294.7, 6.0], [291.4, 1.15, { fit: true }]],
    pregunta: ['UN BOTÓN QUE DICE', 'NO PULSAR.', '¿LO PULSARÍAS? SÍ · NO'], preguntaChica: 'RESPONDE EN COMENTARIOS',
    proximo: 'EL BARÓN SECAMANOS' },
];
