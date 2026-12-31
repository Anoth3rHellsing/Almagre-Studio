/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   Diálogos con el estándar de la casa: bocPrep / bocDraw (escenarios/src/17_bocadillos.js). En la misma pantalla conviven los bocadillos de
   las dos series: los de SKI y su reparto (estilos de ski/src) y los de Almagre (ramiro, copia, megafonia, tequila, paz, patitoKF: los del
   estándar, como en «Alta voz»). Quien habla lo dice el `who` de cada línea; su bocadillo va arriba o abajo según POS[who].
   LA CARGA: LOAD_SERIE_SK (lo común de la serie), LOAD_SK (lo de este especial; lo prestado de Almagre lo carga src/20_prestamos.js con su
   propia entrada) y los bocadillos.
   ===================================================================== */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Cabecera'], ['SKRUI', 'sceneRuinasSK', 'No hay nadie'], ['SKEST', 'sceneEstanqueSK', 'Peligro máximo'], ['SKTRE', 'sceneTresSK', 'Tres maneras'],
  ['SKSIL', 'sceneSillaSK', 'La silla libre'], ['SKPEL', 'scenePeleaSK', 'La pelea'], ['SKFAL', 'sceneFaltaSK', 'Lo que falta'], ['SKVAL', 'sceneValeSK', 'Vale por una silla'], ['SKDIE', 'sceneDiezSK', 'Las diez y pico'], ['SKFIN', 'sceneFinSK', 'No se anota']];
const Q_SK = { SKINT, SKRUI, SKEST, SKTRE, SKSIL, SKPEL, SKFAL, SKVAL, SKDIE, SKFIN };
function sinEscenaSK(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_SK = ESCENAS_SK.map(([q, fn, nombre]) => [Q_SK[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaSK(nombre, Q_SK[q])]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: SKFIN.END,
  CHAPTERS: ESCENAS_SK.map(([q, , nombre]) => [Q_SK[q].A, nombre]),
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '700 20px "Josefin Sans"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,
    [['Afinando los bocadillos…', () => { const B = bocPrep(DLG), B2 = bocPrep(DLG2); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(B2, ...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsSK === 'function' ? filmEventsSK() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitSK === 'function') filmAudioInitSK(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsSK === 'function') filmBedsSK(t, n); },
  fade: t => (t < 1.1 ? 1 / Math.min(1, t / 1.2 + .1) : 1) * (1 - sm((t - (SKFIN.END - 2.4)) / 2.4)),   // la intro arranca con un golpe: se compensa la rampa del máster en directo
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/prestamos.js: un dibujo de prueba en lugar de la película */
    drawSeqSK(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); bocDraw(DLG2, t, { anchor: d => (POS[d.con] ?? 0) > H * .5 ? 0 : H }); if (typeof cuacCR === 'function') cuacCR(DLG, t);   /* el «Cuac» traducido de Grímr, bajo el bocadillo del pato (KC3) */   /* DLG2: quien habla a la vez que otro, en el lado contrario */ for (const L of LABELS) labelDraw(L, t); if (typeof hudSK === 'function') hudSK(t); },
};
bootFilm();
