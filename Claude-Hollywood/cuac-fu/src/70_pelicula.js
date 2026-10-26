/* =====================================================================
   CUAC-FU · el short: diálogos, montaje y reproductor (vertical 9:16, 52 s, en bucle)
   ===================================================================== */
const DLG = [
  { t: 13.25, who: 'ramiroKF', txt: 'Cuac.', face: { band: 1, eye: 'x' }, hold: .6 },
  { t: 33.15, who: 'ramiroKF', txt: '...Cuac.', face: { band: 1, eye: 'x' }, hold: .25 },
  { t: 45.25, who: 'ramiroKF', txt: 'Cuac.', face: { band: 1, eye: 'x', wet: 1 }, hold: .25 },
  { t: 48.1, who: 'ramiroKF', txt: '...Cuac.', face: { band: 1, eye: 'o' }, hold: .3 },
];
const KSEQ = [[KT.HOOK, sHook], [KT.ALBA, sAlba], [KT.PERCHA, sPercha], [KT.POSTES, sPostes], [KT.MUNECO, sMuneco], [KT.MOSCA, sMosca], [KT.CASCADA, sCascada], [KT.FIN, sFin], [KT.LOOP, t => sHook(0)]];
const FILM = {
  DUR: KT.END, vertical: true,
  CHAPTERS: [[0, 'Gancho'], [KT.ALBA, 'Amanecer'], [KT.POSTES, 'El caballo'], [KT.MUNECO, 'El muñeco'], [KT.MOSCA, 'La mosca'], [KT.CASCADA, 'La cascada'], [KT.FIN, 'Fin']],
  fonts: ['20px "Bebas Neue"', '700 20px "Space Mono"'],
  load: [['Pintando el dojo…', () => dojoPaint()], ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG); }]],
  events: () => (typeof filmEventsKF === 'function' ? filmEventsKF() : []), audioInit: () => (typeof filmAudioInitKF === 'function' ? filmAudioInitKF() : 0), beds: (t, n) => (typeof filmBedsKF === 'function' ? filmBedsKF(t, n) : 0),
  draw(t) { t = Math.max(0, t); T0(); KPOS = {}; let f = KSEQ[0][1]; for (const [a, g] of KSEQ) if (t >= a) f = g; f(t);
    dlgDraw(DLG, t, { anchor: d => KPOS[d.who] ?? 0 });
    if (t < 3.7) kfTag(t, .15, 3.7, 'CUAC-FU', 'EL ENTRENAMIENTO DE RAMIRO');
    if (t > KT.LOOP) kfFlash(t, KT.LOOP, .8, 1); },
};
bootFilm();
