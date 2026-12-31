/* =====================================================================
   SKI · CAPÍTULO 5 «LOS HUECOS» · el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   Diálogos con el estándar de la casa: bocPrep / bocDraw (escenarios/src/17_bocadillos.js); los estilos de SKI y su reparto los da ski/src.
   ===================================================================== */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKINV', 'sceneInventarioSK', 'Cerrado por inventario'], ['SKPAR', 'scenePartidaSK', 'Partida doble'], ['SKPAS', 'scenePaseoSK', 'El paseo'],
  ['SKVIS', 'sceneVisitaSK', 'La visita'], ['SKBUL', 'sceneBultosSK', 'Los bultos'], ['SKDOC', 'sceneDocumentacionSK', 'Documentación'],
  ['SKVUE', 'sceneVueltaSK', 'La vuelta'], ['SKNUE', 'sceneNueveSK', 'Nueve bultos'], ['SKDEC', 'sceneDecimoSK', 'El décimo sitio'],
  ['SKSAL', 'sceneSaltoSK', 'El siguiente salto'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKINV, SKPAR, SKPAS, SKVIS, SKBUL, SKDOC, SKVUE, SKNUE, SKDEC, SKSAL, SKFIN };
function sinEscenaSK(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_SK = ESCENAS_SK.map(([q, fn, nombre]) => [Q_SK[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaSK(nombre, Q_SK[q])]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
/* «Hace frío.» a dos voces en SKVIS.frio4 (Grímr y la Recolectora): como pide el guion, «la piedra y la etiqueta de frasco montadas una
   sobre otra, por encima de la cabeza de SKI». Los dos bocadillos ARRIBA: el de Grímr arriba a la izquierda y el de ella montado encima,
   más abajo y a la derecha (sin tapar el texto de él). En vertical, uno debajo del otro, solapados.
   bocDraw coloca la caja con setTransform absoluto: se desplaza sumando (ox, oy) a esa llamada mientras se pinta, y se devuelve. */
const DOBLE_SK = { a: DLG.find(d => d.who === 'grimr' && Math.abs(d.t - SKVIS.frio4) < .02), b: DLG2.find(d => Math.abs(d.t - SKVIS.frio4b) < .02) };
function dobleOffSK() { const { vt, p, wu } = bocMedida(), M = BOCADILLO_M, bw = wu * p, bh = 50 * p;
  if (!vt && bw * 1.8 <= W - 4 * p) { const o = Math.round(bw * .4); return [[-o, 0], [o, Math.round(bh * .42)]]; }
  return [[0, 0], [0, Math.round((50 + M.t) * p * .72)]]; }
function bocDesplazaSK(off, fn) { if (!off) return fn(); const own = Object.prototype.hasOwnProperty.call(ctx, 'setTransform'), st = ctx.setTransform, P = CanvasRenderingContext2D.prototype.setTransform;
  ctx.setTransform = function (a, b, c, d, e, f) { return P.call(this, a, b, c, d, e + off[0], f + off[1]); };
  try { fn(); } finally { if (own) ctx.setTransform = st; else delete ctx.setTransform; } }
const dobleVivoSK = (d, t) => !!d && t >= d.t - .12 && t < d.end + .15;
const FILM = {
  DUR: SKFIN.END,
  CHAPTERS: ESCENAS_SK.map(([q, , nombre]) => [Q_SK[q].A, nombre]),
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,
    [['Afinando los bocadillos…', () => { const B = bocPrep(DLG), B2 = bocPrep(DLG2); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(B2, ...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsSK === 'function' ? filmEventsSK() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitSK === 'function') filmAudioInitSK(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsSK === 'function') filmBedsSK(t, n); },
  fade: t => (t < 1.1 ? 1 / Math.min(1, t / 1.2 + .1) : 1) * (1 - sm((t - (SKFIN.END - 2.4)) / 2.4)),   // la intro arranca con un golpe: se compensa la rampa del máster en directo
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }
    drawSeqSK(t); const dA = dobleVivoSK(DOBLE_SK.a, t), dB = dobleVivoSK(DOBLE_SK.b, t), off = (dA || dB) ? dobleOffSK() : null;
    bocDesplazaSK(dA ? off[0] : null, () => bocDraw(DLG, t, { anchor: d => d === DOBLE_SK.a ? H : POS[d.who] ?? 0 }));
    /* DLG2: quien habla a la vez que otro, en el lado contrario (en frio4, arriba al lado del otro) */
    bocDesplazaSK(dB ? off[1] : null, () => bocDraw(DLG2, t, { anchor: d => d === DOBLE_SK.b ? H : (POS[d.con] ?? 0) > H * .5 ? 0 : H })); for (const L of LABELS) labelDraw(L, t); if (typeof hudSK === 'function') hudSK(t); },
};
bootFilm();
