/* =====================================================================
   SKI · CAPÍTULO 12 · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   La carga es la del capítulo (LOAD_SERIE_SK + LOAD_SK). Los bocadillos se afinan dos veces: los del capítulo (DLG, para que las escenas
   y la música sepan cuándo habla cada uno, a la hora de la película) y los del short (DLG_SKS, los que se ven y suenan; ninguno pasa de
   su tramo). El capítulo no tiene líneas a la vez (DLG2) ni rótulos (LABELS): no hace falta traerlos.
   ===================================================================== */
/* lo que se prepara en la carga y aquí no sale (los dibujos se pintan solos si alguien los pide) */
const CARGA_FUERA_SKS = new Set(['Subiendo a la loma…', 'Guardando la cuchara…', 'Llamando a Prisa…', 'Dejando la puerta abierta…', 'Parando la posada…', 'Haciéndole una pregunta a un huésped…', 'Buscando la cuchara…', 'Firmando el registro…', 'Dejando que caiga el polvo…', 'Descolgando una cuchara…', 'Llamando a la puerta…', 'Echando el perejil…', 'Sellando lo de hace doscientos años…', 'Tallando la cuchara nueva…', 'Humedeciendo la pared…', 'Contando frascos…', 'Buscando al cuarto…', 'Escondiendo un nombre…', 'Subiendo la escalera…', 'Haciendo la cama…', 'la puerta de atrás', 'Secando un lago…', 'Levantando la Blanca…', 'Alejando la posada…', 'Podando perejil (doscientos años)…', 'Buscando una cuchara…', 'Es de caracol…', 'Buscando a alguien dentro del abrigo…', 'Aquí no pasa nada…', 'Dejando la cuchara en la mesa…', 'Limpiando la plata…', 'Contando losas…', 'Contando más losas…', 'Volviendo a empezar la cuenta…', 'Dejando una bota en su sitio…', 'Cogiendo perejil…', 'Cargándola a la espalda…', 'Buscando la puerta…', 'Sentándose en el escalón…', 'Volviendo a la fila…', 'Apartando los bocadillos…']);
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(LOAD_SERIE_SK, LOAD_SK).filter(([q]) => !CARGA_FUERA_SKS.has(q)).concat(
    [['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
      const B = bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); d.end = Math.min(d.end, TRAMOS_SKS[d.tr].s1 - .12); } FILM.bleeps = B; }]]).map(([q, f]) => [q, () => { const c0 = performance.now(); f(); (window.__carga || (window.__carga = [])).push([q, Math.round(performance.now() - c0)]); }]),   /* window.__carga: lo que tarda cada paso, para las pruebas */
  door: () => 0,
  events: () => { if (MINI_MSK) return []; const E = eventsSKS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => m12BleepSK(a, b)]); return E; },
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - .55)) / .55),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); if (t < GANCHO_SKS + .3) ganchoSKS(t); bocadillosSKS(t); },
};
bootFilm();
