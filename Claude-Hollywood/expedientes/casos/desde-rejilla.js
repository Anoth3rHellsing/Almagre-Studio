/* Expedientes de Ramiro Lagos · Desde Rejilla con amor: expediente 4 (tiempos en la película, en segundos)
   shots: [hora en la película, duración] (opcional: [src, dur, { fade: .3, fit: true }]: fade = entra desde negro; fit = el plano entero en 16:9, sin reencuadrar) */
const EXP_CASOS = [
  { n: 4, total: 8, id: 'madame-duplex', villano: 'MADAME DÚPLEX', pelicula: 'DESDE REJILLA CON AMOR',
    hook: ['VAN A FOTOCOPIAR', 'UN PUEBLO ENTERO'],
    shots: [[9.3, 5.8], [20.7, 4.2], [27.9, 3.9], [163.7, 7.0], [205.3, 1.7], [217.0, 3.4], [346.1, 3.2], [353.3, 2.1, { fit: true }], [355.3, 6.0], [361.7, 1.5]],
    pregunta: ['¿ORIGINAL O COPIA?', 'VOTA EN COMENTARIOS'], preguntaChica: 'PISTA: UNO DICE CUEC',
    proximo: 'EL PROFESOR TÉMPANO' },
];
