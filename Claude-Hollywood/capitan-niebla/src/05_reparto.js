/* =====================================================================
   CAPITÁN NIEBLA · EL REPARTO, LOS TIEMPOS Y LAS LISTAS (diálogos y rótulos se llenan escena a escena)
   Todo lleva el sufijo CN (los módulos se concatenan: así no pisa nada de la temporada ni de «¿Truco o pato?»).
   ===================================================================== */
const DLG = [], LABELS = [];
let T_CN = 0;
/* ---------- los tiempos (s) ---------- */
const PRO = { A: 0, END: 42.0 };
const TTL_CN = { A: 42.0, END: 56.0 };
const BLA = { A: 56.0, END: 124.0 };
const CUA = { A: 124.0, END: 192.0 };
const INV = { A: 192.0, END: 292.0 };
const ENC = { A: 292.0, END: 360.0 };
const INVT = { A: 360.0, END: 410.0 };
const TRAM = { A: 410.0, END: 452.0 };
const PEL = { A: 452.0, MUELLE: 500.0, END: 548.0 };
const MOT = { A: 548.0, END: 604.0 };
const EPI_CN = { A: 604.0, END: 656.0 };
const CAR_CN = { A: 656.0, END: 672.0 };
/* =====================================================================
   EL CAPITÁN NIEBLA, DE VERDAD · la vieja sirena de niebla del puerto
   Un depósito de latón sobre un trípode de hierro, con la bocina saliendo por la derecha (es su boca), dos ojos de ojo de buey con
   luz de farol, bigote de cabo de amarre y gorra de capitán con el ancla dorada. Mide como un pato (un poco más). Mira a la derecha.
   Opciones: rust (0/1: oxidado o reparado), talk (la bocina vibra y se ilumina por dentro), blink, sad, happy, wide, dim (ojos apagados),
   dent (abolladura de la patada), shine (recién pulida: brillos).
   ===================================================================== */
ELENCO.capitan = {
  nombre: 'Capitán Niebla', rol: 'La sirena de niebla del puerto viejo de Almagre (1952); sin voz desde que cerró el puerto', pelicula: 'Capitán Niebla',
  voz: { base: 112, paso: 1.02, onda: 'sawtooth' },
  pal: { K: PXK, W: [246, 244, 236], w: [204, 204, 210], n: [30, 40, 70], k: [24, 22, 28], G: [250, 206, 70], g: [190, 140, 40],
    Y: [206, 160, 74], y: [150, 108, 48], L: [246, 214, 140], R: [150, 76, 44], r: [104, 52, 34], V: [92, 128, 110], E: [255, 222, 120], e: [255, 170, 60],
    S: [86, 86, 96], s: [52, 52, 62], C: [214, 190, 140], c: [160, 134, 92], D: [40, 26, 22], d: [255, 150, 60], T: [255, 255, 255], B: [140, 160, 190] },
  cell: 2.6, foot: 11, faceRect: [4, 0, 20, 14],
  frame(o = {}) {
    const W = 26, Hh = 22, g = Array.from({ length: Hh }, () => Array(W).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    const rust = o.rust ?? 1;
    /* la gorra de capitán: copa blanca, cinta azul marino con el ancla dorada, visera negra hacia delante */
    for (let x = 7; x <= 15; x++) set(x, 0, 'W'); for (let y = 1; y <= 2; y++) for (let x = 6; x <= 16; x++) set(x, y, x >= 15 ? 'w' : 'W');
    for (let x = 6; x <= 16; x++) set(x, 3, 'n'); set(11, 2, 'G'); set(11, 3, 'G'); set(10, 3, 'g'); set(12, 3, 'g');
    for (let x = 7; x <= 18; x++) set(x, 4, 'k');
    /* el depósito de latón (cilindro): brillo a la izquierda, sombra a la derecha y abajo; remaches */
    for (let y = 5; y <= 16; y++) for (let x = 4; x <= 17; x++) { if ((y === 5 || y === 16) && (x === 4 || x === 17)) continue; set(x, y, x <= 5 ? 'L' : x >= 16 || y >= 15 ? 'y' : 'Y'); }
    for (const [x, y] of [[5, 6], [16, 6], [5, 15], [16, 15]]) set(x, y, 'S');
    /* el óxido y el verdín (se va al repararla) */
    if (rust > .5) for (const [x, y, c] of [[6, 13, 'R'], [7, 14, 'R'], [6, 14, 'r'], [8, 15, 'R'], [15, 7, 'R'], [16, 8, 'r'], [14, 15, 'R'], [15, 14, 'r'], [9, 5, 'V'], [10, 5, 'V'], [13, 16, 'V'], [4, 10, 'R']]) set(x, y, c);
    if (o.shine) for (const [x, y] of [[5, 8], [5, 9], [6, 7]]) set(x, y, 'T');
    if (o.dent) { set(12, 13, 'y'); set(13, 13, 'y'); set(12, 14, 'r'); }
    /* los ojos: ojos de buey con aro de hierro y luz de farol */
    for (const cx of [7, 14]) { const cy = 8;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const r2 = dx * dx + dy * dy; if (r2 > 5) continue; set(cx + dx, cy + dy, r2 >= 4 ? 'S' : o.dim ? 's' : 'E'); }
      if (o.dim) continue;
      if (o.blink) { for (let dx = -1; dx <= 1; dx++) { set(cx + dx, cy - 1, 'Y'); set(cx + dx, cy, 'k'); set(cx + dx, cy + 1, 'Y'); } }
      else if (o.happy) { set(cx - 1, cy + 1, 'k'); set(cx, cy, 'k'); set(cx + 1, cy + 1, 'k'); set(cx - 1, cy - 1, 'E'); set(cx, cy - 1, 'E'); set(cx + 1, cy - 1, 'E'); }
      else if (o.sad) { for (let dx = -1; dx <= 1; dx++) set(cx + dx, cy - 1, 'S'); set(cx + 1, cy, 'k'); set(cx + 1, cy + 1, 'k'); set(cx - 1, cy + 1, 'e'); }
      else if (o.wide) { set(cx + 1, cy, 'k'); set(cx, cy - 1, 'T'); }
      else { set(cx + 1, cy, 'k'); set(cx + 1, cy + 1, 'k'); set(cx, cy + 1, 'e'); set(cx - 1, cy - 1, 'T'); }
      if (o.angry) { set(cx - 2, cy - 3, 'k'); set(cx - 1, cy - 3, 'k'); set(cx, cy - 2, 'k'); set(cx + 1, cy - 2, 'k'); }
    }
    /* el bigote: un cabo de amarre trenzado, con las puntas hacia abajo (más caídas si está triste) */
    for (let x = 6; x <= 15; x++) for (const y of [11, 12]) if (!(y === 11 && (x === 6 || x === 15))) set(x, y, (x + y) % 3 === 0 ? 'c' : 'C');
    set(10, 13, 'c'); set(11, 13, 'C');
    const dr = o.sad ? 1 : 0; set(5, 12 + dr, 'C'); set(5, 13 + dr, 'c'); set(16, 12 + dr, 'C'); set(16, 13 + dr, 'c'); if (o.happy) { set(5, 11, 'C'); set(16, 11, 'C'); set(5, 13, '.'); set(16, 13, '.'); }
    /* la bocina (su boca): sale del depósito por la derecha y se abre en campana */
    for (let x = 18; x <= 25; x++) { const u = (x - 18) / 7, half = Math.round(.9 + u * u * 3.4), cy = 11; for (let y = cy - half; y <= cy + half; y++) set(x, y, x === 25 ? (o.talk ? 'd' : 'D') : (y === cy - half ? 'L' : y === cy + half ? 'y' : 'Y')); }
    if (rust > .5) { set(21, 12, 'R'); set(22, 9, 'r'); set(23, 14, 'V'); }
    if (o.talk) { set(24, 10, 'e'); set(24, 11, 'd'); set(24, 12, 'e'); }
    /* la base del depósito y el trípode de hierro */
    for (let x = 5; x <= 16; x++) set(x, 17, 'S');
    for (const [x0, dx] of [[7, -1], [11, 0], [14, 1]]) for (let k = 0; k <= 3; k++) set(x0 + dx * Math.floor(k / 2), 18 + k, k === 3 ? 's' : 'S');
    return gridOutline(g);
  },
};
Object.assign(ALTO, { capitan: 58 });
/* los ánimos de voz que usa esta película (los de «¿Truco o pato?» viven en su reparto, que no se incluye) */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  bajito: { cps: 16, every: 3, pitch: 1.04, wave: 'triangle', vol: .03, dur: .05 },
  lento: { cps: 13, every: 2, pitch: .94, wave: 'sine', vol: .05, dur: .07 },
  grito: { cps: 26, every: 2, pitch: .86, wave: 'square', vol: .06, shake: true, dur: .05 },
  niebla: { cps: 10, every: 2, pitch: .62, wave: 'sawtooth', vol: .05, dur: .12, shake: true },
});
