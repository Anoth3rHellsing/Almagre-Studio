/* =====================================================================
   SKI · ESPECIAL DE CRUCE · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   La carga es la de la película (LOAD_SERIE_SK + LOAD_SK). Los bocadillos se afinan dos veces: los de la película (DLG, para que las
   escenas y la música sepan cuándo habla cada uno, a su hora) y los del short (DLG_SKS, los que se ven; ninguno pasa de su tramo).
   FILM.bleeps se queda con los de la película: eventsSKS los pasa al short.
   ===================================================================== */
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '700 20px "Josefin Sans"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,
    [['Afinando los bocadillos…', () => { const B = bocPrep(DLG), B2 = bocPrep(DLG2); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(B2); skcCuacPrepCR(DLG);
      bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); d.end = Math.min(d.end, TRAMOS_SKS[d.tr].s1 - .12); } }]]),
  door: () => 0,
  events: () => MINI_MSK ? [] : eventsSKS(),
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - 1.2)) / 1.2),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); bocDraw(DLG_SKS, t, { anchor: d => POS[d.who] ?? 0 }); if (t < GANCHO_SKS + .4) ganchoSKS(t); },
};
bootFilm();
