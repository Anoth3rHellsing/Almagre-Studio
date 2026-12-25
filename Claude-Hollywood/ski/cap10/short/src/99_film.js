/* =====================================================================
   SKI · CAPÍTULO 10 · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   La carga es la del capítulo (LOAD_SERIE_SK + LOAD_SK) sin lo de las escenas que no salen (cargaSKS). Los bocadillos se afinan dos veces: los del
   capítulo (DLG, para que las escenas y la música sepan cuándo habla cada uno, a la hora de la película) y los del short (DLG_SKS, los que se ven y
   suenan; ninguno pasa de su tramo). Las líneas a la vez (DLG2) caen fuera de los tramos.
   ===================================================================== */
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], cargaSKS(),
    [['Afinando los bocadillos…', () => { bocPrep(DLG); bocPrep(DLG2); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
      const B = bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); d.end = Math.min(d.end, TRAMOS_SKS[d.tr].s1 - .16); } FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { if (MINI_MSK) return []; const E = eventsSKS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => m10BleepSK(a, { ...b, t: horaSKS(b.t) })]); return E; },   /* m10BleepSK mira la hora de la película */
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - 1.2)) / 1.2),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); bocDraw(DLG_SKS.filter(d => TRAMOS_SKS[d.tr] === tramoSKS(t)), t, {   /* solo los del tramo: ni se abren antes del corte ni se quedan después */
     anchor: d => POS[d.who] ?? 0 }); if (t < GANCHO_SKS + .4) ganchoSKS(t); },
};
bootFilm();
