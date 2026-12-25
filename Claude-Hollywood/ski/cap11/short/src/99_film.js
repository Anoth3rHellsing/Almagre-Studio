/* =====================================================================
   SKI · CAPÍTULO 11 · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   La carga es la del short (CARGA_SKS, en 50_short.js); con ?carga=todo, la del capítulo (LOAD_SERIE_SK + LOAD_SK), para comparar cuadros. Los bocadillos se
   afinan dos veces: los del capítulo (DLG, para que las escenas y la música sepan cuándo habla cada uno, a la hora de la película) y los del short (DLG_SKS,
   los que se ven y suenan; ninguno pasa de su tramo). El capítulo no tiene líneas a la vez (DLG2) ni rótulos (LABELS): no hace falta traerlos.
   ===================================================================== */
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(/[?&]carga=todo/.test(location.search) ? LOAD_SERIE_SK.concat(LOAD_SK) : LOAD_SERIE_SK.filter(q => q[0].startsWith('Tallando la cabecera')),
    [['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
      const B = bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); const T = TRAMOS_SKS[d.tr], s = TRAMOS_SKS[d.tr + 1]; if (!(s && s.sigue)) d.end = Math.min(d.end, T.s1 - .12); } FILM.bleeps = B; }]],
    MINI_MSK ? [] : CARGA_SKS),
  door: () => 0,
  /* m11BleepSK, como en la película: decide por la hora de la película, así que se le da esa */
  events: () => { if (MINI_MSK) return []; const E = eventsSKS(); for (const b of FILM.bleeps) if (!b.mute) { const q = { ...b, t: horaSKS(b.t) }; E.push([b.t, a => m11BleepSK(a, q)]); } return E; },
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - 1.2)) / 1.2),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); bocDraw(DLG_SKS, t, { anchor: d => POS[d.who] ?? 0 }); if (t < GANCHO_SKS + .4) ganchoSKS(t); },
};
bootFilm();
