/* =====================================================================
   ¿TRUCO O PATO? · LOS TIEMPOS, EL REPARTO DE LA NOCHE Y LAS LISTAS (diálogos y rótulos se llenan escena a escena)
   Pipa y Tito van de Pato de Oro: la misma ficha con la paleta pasada a cartón dorado.
   ===================================================================== */
const PRO = { A: 0, PITUCA: [13.0, 40.0], END: 46.0 };
const TTL = { A: 46.0, END: 60.0 };
const AMN = { A: 60.0, LINA: [62.0, 70.0], LISTA: [74.0, 108.0], JAULA: [108.0, 130.0], END: 130.0 };
const PZ1 = { A: 130.0, BAL: [131.0, 136.0], ORD: [136.0, 151.0], FER: [151.0, 165.0], NIN: [165.0, 186.0], GOTA: [186.0, 204.0], END: 204.0 };
const COC = { A: 204.0, PRISA: [204.0, 220.0], LINA: [220.0, 238.0], FF: [238.0, 254.0], END: 255.0 };
const ATA = { A: 255.0, LLEVA: [255.0, 263.0], ROSA: [263.0, 289.0], CORCHO: [289.0, 304.0], END: 304.0 };
const DES = { A: 304.0, WIDE: [304.0, 312.0], CU: 312.0, CUD: 5.0, GRUPO: [387.0, 400.0], END: 400.0 };
const MAN = { A: 400.0, COLA: [400.0, 414.0], DENTRO: [414.0, 440.0], SALE: [440.0, 448.0], END: 448.0 };
const RIB = { A: 448.0, PARAG: 487.0, MIRA: [495.0, 520.0], END: 528.0 };
const JAU = { A: 528.0, TOC: 534.0, ABRE: 549.0, ENTRA: [554.0, 560.0], ABRAZO: [593.0, 606.0], END: 616.0 };
const MED = { A: 616.0, LLEGA: [616.0, 628.0], CORAZON: [628.0, 646.0], DOCE: 648.0, GRUPO: [650.0, 664.0], FAROL: 652.0, SUSTO: [664.0, 676.0], END: 680.0 };
const EPI = { A: 680.0, END: 712.0 };
const JUN = { A: 712.0, END: 728.0 };
const CAR = { A: 728.0, END: 748.0 };
/* los diálogos y los rótulos (cada escena añade los suyos) */
const DLG = [], LABELS = [];
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  bajito: { cps: 16, every: 3, pitch: 1.04, wave: 'triangle', vol: .03, dur: .05 },
  lento: { cps: 13, every: 2, pitch: .94, wave: 'sine', vol: .05, dur: .07 },
  grito: { cps: 26, every: 2, pitch: .86, wave: 'square', vol: .06, shake: true, dur: .05 },
  fantasma: { cps: 15, every: 2, pitch: 1.3, wave: 'sine', vol: .04, dur: .09 },
});
/* Pipa y Tito, de Pato de Oro: cada color pasa a la escala del cartón dorado según su luz (el contorno y los ojos, igual) */
function oroPalTP(pal) { const out = {}; for (const k in pal) { const c = pal[k]; if (k === 'K' || k === 'T' || k === 'k') { out[k] = c; continue; } const l = (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; out[k] = mixc([150, 100, 24], [255, 226, 120], Math.min(1, l * 1.25)); } return out; }
ELENCO.pipaOro = { ...ELENCO.pipa, nombre: 'Pipa (de Pato de Oro)', pal: oroPalTP(ELENCO.pipa.pal) };
ELENCO.titoOro = { ...ELENCO.tito, nombre: 'Tito (de Pato de Oro)', pal: oroPalTP(ELENCO.tito.pal) };
for (const id of ['pipaOro', 'titoOro']) if (typeof ALTO !== 'undefined') ALTO[id] = ALTO[id.replace('Oro', '')];
/* dónde está cada cosa en la plaza de noche (cm) */
const PUESTOS_TP = [
  { id: 'beige', x: -1180, z: 700, w: 190, sign: 'HELADOS BEIGE · CALABAZA', col: [236, 120, 40], col2: [250, 236, 210] },
  { id: 'tempano', x: -820, z: 520, w: 170, sign: 'GRANIZADOS · A 4 °C', col: [90, 170, 220], col2: [236, 246, 252] },
  { id: 'secamanos', x: 820, z: 520, w: 170, sign: 'CASTAÑAS AL AIRE CALIENTE', col: [150, 70, 40], col2: [244, 226, 200] },
  { id: 'tarifa', x: 1180, z: 700, w: 170, sign: '¿TRUCO O TARIFA?', col: [200, 40, 60], col2: [250, 232, 200] },
  { id: 'duplex', x: 1600, z: 900, w: 190, sign: 'DISFRACES · COPIAS AL MOMENTO', col: [120, 70, 160], col2: [240, 232, 250] },
  { id: 'caudal', x: -1620, z: 900, w: 190, sign: 'GUARDARROPA · CUSTODIA', col: [40, 110, 70], col2: [236, 226, 180] },
];
const ESTATUA_TP = { x: -520, z: 1300 };
