/* =====================================================================
   SKI · CAPÍTULO 12 ½ · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   Todo lo que sale es de cartón: de la carga de la serie solo hace falta la cabecera (el logo). Los bocadillos se afinan dos veces: los del capítulo (DLG, a la hora de la
   película: las bocas y la música los leen) y los del short (DLG_SKS, los que se ven y suenan; ninguno pasa de su tramo).
   ===================================================================== */
const CARGA_SKS = new Set(['Tallando la cabecera…']);
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: LOAD_SERIE_SK.filter(([q]) => CARGA_SKS.has(q)).concat(
    [['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
      const B = bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); d.end = Math.min(d.end, TRAMOS_SKS[d.tr].s1 - .12); } FILM.bleeps = B; }]], CARTON.carga).map(([q, f]) => [q, () => { const c0 = performance.now(); f(); (window.__carga || (window.__carga = [])).push([q, Math.round(performance.now() - c0)]); }]),   /* window.__carga: lo que tarda cada paso, para las pruebas */
  door: () => 0,
  events: () => { if (MINI_MSK) return []; const E = eventsSKS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => m13BleepSK(a, { ...b, t: horaSKS(b.t) })]); return E; },
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - .55)) / .55),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); if (t < GANCHO_SKS + .3) ganchoSKS(t); bocadillosSKS(t); },
};
bootFilm();
