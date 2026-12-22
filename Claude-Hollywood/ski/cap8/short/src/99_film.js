/* =====================================================================
   SKI · CAPÍTULO 8 · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   La carga es la del capítulo (LOAD_SERIE_SK + LOAD_SK). Los bocadillos se afinan dos veces: los del capítulo (DLG, para que las escenas
   y la música sepan cuándo habla cada uno, a la hora de la película) y los del short (DLG_SKS, los que se ven y suenan; ninguno pasa de
   su tramo). El capítulo no tiene líneas a la vez (DLG2) ni rótulos (LABELS): no hace falta traerlos.
   ===================================================================== */
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,
    [['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
      const B = bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); d.end = Math.min(d.end, TRAMOS_SKS[d.tr].s1 - .12); } FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { if (MINI_MSK) return []; const E = eventsSKS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => m8BleepSK(a, b)]); return E; },   /* m8BleepSK, como en la película; a la hora del short (b.t < 60) siempre toma el camino normal */
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - 1.2)) / 1.2),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); bocDraw(DLG_SKS, t, { anchor: d => POS[d.who] ?? 0 }); if (t < GANCHO_SKS + .4) ganchoSKS(t); },
};
bootFilm();
