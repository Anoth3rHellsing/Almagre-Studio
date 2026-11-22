/* =====================================================================
   ALTA VOZ · LO QUE COMPARTEN LOS MÓDULOS (integración)
   LOAD_AV: las cargas de esta película (cada módulo hace LOAD_AV.push(['Pintando…', () => {…}])). La película las añade a LOAD_MO.
   AVK: los sitios acordados entre escenas (los irá completando la integración con lo que digan los informes).
   ===================================================================== */
const LOAD_AV = [];
const AVK = {
  /* la hora de cada escena de Almagre (para plazaMQ y compañía): la mañana a las 7:30, la plaza a las 8, el espejo a las 12, Piloto a las 18 */
  HORA: { AVMAN: 7.5, AVEST: 7.9, AVPLZ: 8, AVESP: 12, AVPIL: 18, AVPOR: 7, AVIMP: 11 },
};
