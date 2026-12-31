/* =====================================================================
   SKI · CAPÍTULO 12 ½ «PAPEL MOJADO» · el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   Las escenas de cartón son tomas dentro de CARTON: aquí todas se pintan con cartonSK(t). El almacén (SKMIT y SKCAE) y el pasillo del final van con el motor de la serie.
   ===================================================================== */
const cartonSK = t => CARTON.pinta(t);
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKMIT', 'sceneMitadSK', 'La mitad'], ['SKRET', 'cartonSK', 'Retiro lo dicho'], ['SKFAM', 'cartonSK', 'La familia'], ['SKPAL', 'cartonSK', 'De palabra'], ['SKTEC', 'cartonSK', 'De techo'],
  ['SKMAR', 'cartonSK', 'El mar'], ['SKCAS', 'cartonSK', 'El castillo'], ['SKBCO', 'cartonSK', 'En blanco'], ['SKPA1', 'cartonSK', 'Paso uno'], ['SKSOL', 'cartonSK', 'Al sol'], ['SKPA7', 'cartonSK', 'Paso siete'],
  ['SKCAE', 'sceneCaeSK', 'Si se me cae'], ['SKTAR', 'sceneTarjetaSK', 'Igual']];
const Q_SK = { SKINT, SKMIT, SKRET, SKFAM, SKPAL, SKTEC, SKMAR, SKCAS, SKBCO, SKPA1, SKSOL, SKPA7, SKCAE, SKTAR };
function sinEscenaSK(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const FN_SK = { cartonSK, sceneIntroSK: typeof sceneIntroSK === 'function' && sceneIntroSK, sceneMitadSK: typeof sceneMitadSK === 'function' && sceneMitadSK, sceneCaeSK: typeof sceneCaeSK === 'function' && sceneCaeSK, sceneTarjetaSK: typeof sceneTarjetaSK === 'function' && sceneTarjetaSK };
const SEQ_SK = ESCENAS_SK.map(([q, fn, nombre]) => { const S = Q_SK[q], hay = fn === 'cartonSK' ? CARTON.hay(S.A, S.END) : FN_SK[fn]; return [S.A, hay ? FN_SK[fn] : sinEscenaSK(nombre, S)]; });
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
/* cargas de la serie que aquí no salen (la nieve y la loma del 1, la compañía de los primeros capítulos): 14 s menos por software */
const SIN_CARGA_SK = ['Despertando a la Compañía Gris…', 'Nevando en Hvítmark…', 'Subiendo a la loma…'];
const FILM = {
  DUR: SKTAR.END,
  CHAPTERS: ESCENAS_SK.map(([q, , nombre]) => [Q_SK[q].A, nombre]),
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(LOAD_SERIE_SK.filter(([n]) => !SIN_CARGA_SK.includes(n)), LOAD_SK,
    [['Afinando los bocadillos…', () => { const B = bocPrep(DLG), B2 = bocPrep(DLG2); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(B2, ...LABELS.map(labelBleeps)); }]], CARTON.carga),
  door: () => 0,
  events: () => { const E = typeof filmEventsSK === 'function' ? filmEventsSK() : [], bl = typeof m13BleepSK === 'function' ? m13BleepSK : bleep; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bl(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitSK === 'function') filmAudioInitSK(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsSK === 'function') filmBedsSK(t, n); },
  fade: t => (t < 1.1 ? 1 / Math.min(1, t / 1.2 + .1) : 1) * (1 - sm((t - (SKTAR.END - 2.4)) / 2.4)),   // la intro arranca con un golpe: se compensa la rampa del máster en directo
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }
    drawSeqSK(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); bocDraw(DLG2, t, { anchor: d => (POS[d.con] ?? 0) > H * .5 ? 0 : H }); for (const L of LABELS) labelDraw(L, t); },
};
/* la verificación sin ver la pantalla: medir un cuadro de cartón con la gráfica terminada (lee un píxel) */
window.__perfC = (t, n = 6) => CARTON.perf(t, n);
/* ?tiempos: cuánto tarda cada paso de la carga → window.__pasos */
if (/[?&]tiempos/.test(location.search)) { window.__pasos = []; FILM.load = FILM.load.map(([n, f]) => [n, () => { const a = performance.now(), r = f(); window.__pasos.push([Math.round(performance.now() - a), n]); return r; }]); }
bootFilm();
