/* =====================================================================
   SKI · CAPÍTULO 2 «PRIMER CONTRATO» · el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   Diálogos con el estándar de la casa: bocPrep / bocDraw (escenarios/src/17_bocadillos.js); los estilos de SKI y su reparto los da ski/src.
   ===================================================================== */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKATE', 'sceneAterrizajeSK', 'Aterrizaje'], ['SKALD', 'sceneAldeaSK', 'La aldea'], ['SKMAY', 'sceneMayorSK', 'La Seta Mayor'],
  ['SKTRO', 'sceneTroncoSK', 'El tronco hueco'], ['SKNOC', 'sceneAnochecerSK', 'El anochecer'], ['SKSOT', 'sceneSotanoSK', 'El sótano'],
  ['SKCEN', 'sceneCenaSK', 'La cena'], ['SKHUI', 'sceneHuidaSK', 'Huir es una técnica'], ['SKPUE', 'scenePuenteSK', 'El puente de raíces'],
  ['SKQUE', 'sceneQuedaSK', 'Lo que queda'], ['SKSAL2', 'sceneSaltoSK', 'El siguiente salto'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKATE, SKALD, SKMAY, SKTRO, SKNOC, SKSOT, SKCEN, SKHUI, SKPUE, SKQUE, SKSAL2, SKFIN };
function sinEscenaSK(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_SK = ESCENAS_SK.map(([q, fn, nombre]) => [Q_SK[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaSK(nombre, Q_SK[q])]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: SKFIN.END,
  CHAPTERS: ESCENAS_SK.map(([q, , nombre]) => [Q_SK[q].A, nombre]),
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,
    [['Afinando los bocadillos…', () => { const B = bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsSK === 'function' ? filmEventsSK() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitSK === 'function') filmAudioInitSK(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsSK === 'function') filmBedsSK(t, n); },
  fade: t => (t < 1.1 ? 1 / Math.min(1, t / 1.2 + .1) : 1) * (1 - sm((t - (SKFIN.END - 2.4)) / 2.4)),   // la intro arranca con un golpe: se compensa la rampa del máster en directo
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }
    drawSeqSK(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudSK === 'function') hudSK(t); },
};
bootFilm();
