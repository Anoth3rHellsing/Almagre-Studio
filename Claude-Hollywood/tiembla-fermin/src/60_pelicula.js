/* =====================================================================
   ¡TIEMBLA, FERMÍN! · la película (banco de pruebas de las salas mientras se construye)
   ===================================================================== */
const LAB = { room: 'ves', cam: { x: 0, y: -260, z: -420, zoom: .9, ty: 0 }, torch: { o: [60, -40, 300], d: [.1, .25, 1] }, fer: [60, 300], ghost: null, night: .92, flash: 0, moon: .7 };
window.__lab = o => Object.assign(LAB, o);
function black() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
const ROOMS = {
  ves: { draw: (t, o) => drawVestibulo(t, o), recv: () => vesRecv(), moon: () => { const M = []; for (const W_ of VES_WIN) M.push(...moonPanes(W_, VES_MOON, vesMoonRecv())); return M; } },
  bib: { draw: (t, o) => drawBiblioteca(t, o), recv: () => bibRecv(), moon: () => bibMoon() },
  com: { draw: (t, o) => drawComedor(t, o), recv: () => comRecv(), moon: () => comMoon() },
  mus: { draw: (t, o) => drawMusica(t, o), recv: () => musRecv(), moon: () => musMoon() },
  gal: { draw: (t, o) => drawGaleria(t, o), recv: () => galRecv(), moon: () => galMoon() },
  alc: { draw: (t, o) => drawAlcoba(t, o), recv: () => alcRecv(), moon: () => alcMoon() },
  pit: { draw: (t, o) => drawPituca(t, o), recv: () => roomRecv(PIT), moon: () => [] },
  sot: { draw: (t, o) => drawSotano(t, o), recv: () => sotRecv(), moon: () => sotMoon() },
  casa: { draw: (t, o) => drawCasa(t, o), recv: () => roomRecv(CASA), moon: () => [] },
};
function sceneExtLab(t) {
  camSet(LAB.cam); black();
  drawMansionExt(t, { time: [23, 58], flash: LAB.flash, dawn: LAB.dawn || 0, doorOpen: LAB.door || 0, night: LAB.night,
    rooms: { bib: { evaristo: () => pxDraw('evaristo', { ph: 1 }, BIB.chair.x, 50, BIB.chair.z - 10) }, gal: { cast: () => put(250, () => pxDraw('pituca', { ph: Math.floor(t * 6) % 4, laugh: true }, -100 + (t * 60) % 300, 60, 250)) } },
    cast: () => { put(-1950, () => pxDraw('severino', { umbrella: true, lantern: true }, -60, 0, -1950)); } });
  postFx(t, { tone: [214, 216, 240], vig: .72 });
}
function sceneLab(t) {
  if (LAB.room === 'ext') return sceneExtLab(t);
  if (LAB.room === 'tv') return tvInsert(t, (g, w, h, tt) => showAd(g, w, h, tt, .8));
  if (LAB.room === 'tv2') return tvInsert(t, (g, w, h, tt) => showMovie(g, w, h, tt, { door: .6, flash: 0, face: .8, title: true }));
  if (LAB.room === 'carta') return letterInsert(t, 1);
  camSet(LAB.cam); black(); lightsBegin(); noxBegin();
  const fl = LAB.flash, RM = ROOMS[LAB.room];
  RM.draw(t, { time: [0, 0], look: LAB.fer ? [LAB.fer[0], -40] : [0, -60], ...(LAB.o || {}) });
  const C = LAB.torch ? torchCast({ o: LAB.torch.o, d: LAB.torch.d, ang: .2, recv: RM.recv() }) : null; torchLight(C);
  if (LAB.fer) { const [x, z] = LAB.fer; put(z, () => { pxShadow('fermin', x, z); pxDraw('fermin', { arms: 'torch', wide: true }, x, 0, z); }); }
  if (LAB.ghost) { const [id, x, y, z] = LAB.ghost; put(z, () => pxDraw(id, { ph: Math.floor(t * 6) % 4, mouthO: true }, x, -y, z)); ghostGlow(x, y - 50, z, 1); }
  const M = RM.moon(); moonHoles(M, LAB.moon * (1 + fl));
  flush(); noxApply(LAB.night * (1 - .85 * fl)); lightsComp(0); moonGlow(M, .16 * (1 + 2 * fl)); torchBeam(C); lightsComp(1);
  postFx(t, { tone: [214, 216, 240], vig: .72 });
  if (fl > 0) fadeTo('rgba(230,236,255,1)', fl * .25);
}
const FILM = {
  DUR: 30, CHAPTERS: [[0, 'Pruebas']],
  fonts: ['20px "Space Mono"'],
  load: [['Pintando el vestíbulo…', () => vestPaint()], ['Llenando la biblioteca…', () => bibPaint()], ['Poniendo la mesa del banquete…', () => comPaint()], ['Afinando el piano…', () => musPaint()],
    ['Colgando los retratos…', () => galPaint()], ['Haciendo la cama con dosel…', () => alcPaint()], ['Inundando el sótano…', () => sotPaint()], ['Levantando la fachada de la Mansión Ulloa…', () => fachadaPaint()], ['Ordenando el piso de Fermín…', () => casaPaint()]],
  draw(t) { sceneLab(t); },
};
bootFilm();
