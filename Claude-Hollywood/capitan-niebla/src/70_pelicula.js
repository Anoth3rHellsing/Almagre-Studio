/* =====================================================================
   CAPITÁN NIEBLA · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
function sceneHuecoCN(nombre) { return t => { fill('#111'); const k = insK(); titleText(nombre, W / 2, H / 2, 40 * k, '#888'); }; }
const escenaCN = (nombre, rotulo) => typeof globalThis[nombre] === 'function' ? globalThis[nombre] : sceneHuecoCN(rotulo);
const SEQ_CN = [[PRO.A, escenaCN('sceneProlog', 'Prólogo')], [TTL_CN.A, escenaCN('sceneTitulos', 'Títulos')], [BLA.A, escenaCN('sceneBlanco', 'Almagre en blanco')],
  [CUA.A, escenaCN('sceneCuartel', 'El cuartel')], [INV.A, escenaCN('sceneInvestiga', 'La investigación')], [ENC.A, escenaCN('sceneEncuentro', 'Primer encuentro')],
  [INVT.A, escenaCN('sceneInvento', 'El invento')], [TRAM.A, escenaCN('sceneTrampa', 'La trampa')], [PEL.A, escenaCN('scenePelea', 'La pelea')],
  [MOT.A, escenaCN('sceneMotivo', 'El motivo')], [EPI_CN.A, escenaCN('sceneEpilogoCN', 'Epílogo')], [CAR_CN.A, escenaCN('sceneCartelCN', 'Cartel')]];
function drawSeqCN(t) { let i = 0; while (i < SEQ_CN.length - 1 && t >= SEQ_CN[i + 1][0]) i++; SEQ_CN[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: CAR_CN.END,
  CHAPTERS: [[0, 'El muelle viejo'], [TTL_CN.A, 'Títulos'], [BLA.A, 'Almagre en blanco'], [CUA.A, 'El cuartel'], [INV.A, 'La investigación'], [ENC.A, 'Primer encuentro'],
    [INVT.A, 'El invento'], [TRAM.A, 'La trampa'], [PEL.A, 'La pelea'], [PEL.MUELLE, 'El muelle'], [MOT.A, 'El motivo'], [EPI_CN.A, 'Una semana después'], [CAR_CN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Echando niebla…', () => { nieblaTexCN(); }], ['Encendiendo los faroles del muelle…', () => playaPaint()], ['Barriendo la plaza…', () => plazaPaint()], ['Abriendo Brasa y Bruma…', () => brumaPaint()],
    ['Abriendo A.L.M.A.…', () => { almaPaint(); calabozoPaint(); }], ['Bajando a la calle…', () => callePaint()],
    ['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => { const E = typeof filmEventsCN === 'function' ? filmEventsCN() : []; for (const b of FILM.bleeps) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitCN === 'function') filmAudioInitCN(); }, beds: (t, n) => { if (typeof filmBedsCN === 'function') filmBedsCN(t, n); }, fade: t => 1 - sm((t - (CAR_CN.END - 2.4)) / 2.4),
  draw(t) {
    POS = {}; T_TP = t; T_CN = t;
    drawSeqCN(t);
    dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
