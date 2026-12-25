/* =====================================================================
   SKI · CAPÍTULO 9 · EL FILM DEL SHORT (y de las miniaturas, con ?mini=…)
   La carga es la del capítulo (LOAD_SERIE_SK + LOAD_SK) sin lo que aquí no sale (aquí abajo). Los bocadillos se afinan dos veces: los del capítulo (DLG, para que las escenas
   y la música sepan cuándo habla cada uno, a la hora de la película) y los del short (DLG_SKS, los que se ven y suenan; ninguno pasa de
   su tramo). El capítulo no tiene líneas a la vez (DLG2) ni rótulos (LABELS): no hace falta traerlos.
   ===================================================================== */
/* LA CARGA, SOLO CON LO QUE SALE: del capítulo se quedan la casita, la puerta y la avenida; el coro, la Directora, la nana y la vuelta al prado no hacen falta (todo se pinta
   solo si alguien lo pide). Y se ensayan los cuatro tramos, para que ningún cuadro salga en frío */
{ const Q = new Set(['Colocando miles de lomos en Sordina…', 'Forrando de fieltro las farolas…', 'Cosiendo la puerta de fieltro…', 'Encendiendo el hogar de doña Lirona…', 'Sembrando el prado…', 'Levantando el montículo…']);
  LOAD_SK.splice(0, LOAD_SK.length, ...LOAD_SK.filter(q => Q.has(q[0]))); if (!MINI_MSK) for (const T of TRAMOS_SKS) LOAD_SK.push([`Ensayando «${T.nombre}»…`, () => ig9EnsayaSK([[T.a, T.b]], .125)]); }
const FILM = {
  DUR: MINI_MSK ? 1 : DUR_SKS,
  CHAPTERS: [...TRAMOS_SKS.map(T => [T.s0, T.nombre]), [DUR_SKS - CARTEL_SKS, 'Cartel']],
  fonts: ['700 20px "Cinzel"', '20px "Cinzel"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: [].concat(typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,
    [['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
      const B = bocPrep(DLG_SKS); for (let i = 0; i < DLG_SKS.length; i++) { const d = DLG_SKS[i]; if (i < DLG_SKS.length - 1) d.end = Math.min(d.end, DLG_SKS[i + 1].t - .25); d.end = Math.min(d.end, TRAMOS_SKS[d.tr].s1 - .12); } FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { if (MINI_MSK) return []; const E = eventsSKS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => m9BleepSK(a, { ...b, t: horaSKS(b.t) })]); return E; },   /* m9BleepSK, como en la película: reparte las voces según la hora, así que se le da la de la película */
  audioInit: () => filmAudioInitSK(), beds: (t, n) => { if (!MINI_MSK) { filmBedsSK(horaSKS(t), n); nivelSKS(t, n); } },
  fade: t => 1 - sm((t - (DUR_SKS - 1.2)) / 1.2),
  draw(t) { POS = {}; if (MINI_MSK) { drawMSK(); return; } drawSKS(t); bocDraw(DLG_SKS, t, { anchor: d => POS[d.who] ?? 0 }); if (t < GANCHO_SKS + .4) ganchoSKS(t); },
};
bootFilm();
