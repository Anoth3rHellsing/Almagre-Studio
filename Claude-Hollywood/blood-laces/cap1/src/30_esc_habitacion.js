/* =====================================================================
   ESCENA · LA HABITACIÓN (0:50–1:55)
   Dot duerme. Se enciende la luz del pasillo: Karl en la puerta, a contraluz, sin cara. «Es hora de levantarse.»
   Se va sin esperar. Dot se sienta (vaho), mira el teléfono: 16 de octubre, 0 mensajes. Se viste, se agacha y se
   ata los cordones rojos (inserto). Deja la mascarilla en el escritorio y sale.
   ===================================================================== */
/* ánimos de voz propios de la serie: bleeps suaves y más lentos que en Vapor */
Object.assign(MOODS, {
  suave: { cps: 16, every: 2, pitch: 1, wave: 'triangle', vol: .022, dur: .07, glide: .96, pause: 1.6 },
  triste: { cps: 11, every: 2, pitch: .86, wave: 'triangle', vol: .02, dur: .1, glide: .9, pause: 2.2 },
  frio: { cps: 15, every: 2, pitch: 1, wave: 'square', vol: .016, dur: .05, pause: 1.6 },
  alegre: { cps: 22, every: 2, pitch: 1.08, wave: 'square', vol: .02, dur: .045 },
  calido: { cps: 13, every: 2, pitch: 1, wave: 'triangle', vol: .026, dur: .09, glide: .92, pause: 1.8 },
});
const RM = { SIT: 77.0, PHONE0: 84.0, PHONE1: 91.0, UP: 92.0, CUT0: 96.6, CUT1: 97.6, LACE0: 102.6, LACE1: 109.0 };
function karlRoom(t) {
  if (t < BT.KARL0 + .6 || t > BT.KARL1 + 1.5) return null;
  const st = walkF(t, { sil: 1 }), dx = HB.DOOR[0] + 55;
  if (t < BT.KARL0 + 3) { const u = segT(t, BT.KARL0 + .6, BT.KARL0 + 3); return { x: lerp(560, dx, u), z: 760, f: st }; }
  if (t < BT.KARL1 - 3) return { x: dx, z: 742, f: { sil: 1, arms: 'down' } };
  const u = segT(t, BT.KARL1 - 3, BT.KARL1 + 1); return { x: lerp(dx, 640, u), z: 760, f: st };
}
function dotRoom(t) {
  const B = HB.BED;
  if (t < RM.SIT) return { lying: true };
  if (t < RM.UP) return { sit: true, f: { pajamas: true, eyes: blinkAt(t, .3) ? 'blink' : t < RM.PHONE0 ? 'sad' : 'down', brows: 'sad', mouth: 'flat', arms: t > RM.PHONE0 - 1.4 ? 'phone' : 'down', item: t > RM.PHONE0 - 1.4 ? 'phone' : undefined } };
  if (t < RM.CUT0) { const u = segT(t, RM.UP + .4, RM.CUT0 - .2); return { x: lerp(B.x0 + 40, -330, sm(u)), z: lerp(520, 560, u), f: u > 0 && u < 1 ? walkF(t, { pajamas: true, eyes: 'down' }) : { pajamas: true, eyes: 'down', brows: 'sad' } }; }
  if (t < RM.LACE0) return { x: -330, z: 560, f: { eyes: blinkAt(t) ? 'blink' : t > 99.5 ? 'down' : 'sad', look: t > 99.5 ? -1 : 0, brows: 'sad', mouth: 'flat' }, blazer: true };
  if (t < RM.LACE1) return { x: -330, z: 560, f: { legs: 'crouch', arms: 'feet', eyes: 'down' }, blazer: true };
  const u = segT(t, RM.LACE1, BT.ROOM1 - .4); return { x: lerp(-330, HB.DOOR[0] + 55, sm(u)), z: lerp(560, 730, u), f: walkF(t, { back: u > .55 }), blazer: true };
}
function camRoom(t) {
  return camKeys(t, [[BT.ROOM0, { x: -10, y: -170, zoom: 1.0, ty: 40 }], [BT.KARL0, { x: 40, y: -168, zoom: 1.04, ty: 40 }], [BT.KARL1, { x: 90, y: -160, zoom: 1.1, ty: 44 }],
    [RM.SIT - .01, { x: 90, y: -160, zoom: 1.1, ty: 44 }], [RM.SIT, { x: 112, y: -128, zoom: 2.1, ty: 52, cut: true }], [RM.UP, { x: 112, y: -126, zoom: 2.25, ty: 52 }],
    [RM.UP + .01, { x: -80, y: -150, zoom: 1.35, ty: 50, cut: true }], [RM.CUT1, { x: -230, y: -150, zoom: 1.5, ty: 54 }], [RM.LACE1, { x: -260, y: -146, zoom: 1.7, ty: 58 }], [BT.ROOM1, { x: 120, y: -160, zoom: 1.2, ty: 40 }]]);
}
const DLG_ROOM = [
  { t: 66.4, who: 'karl', mood: 'frio', txt: 'Es hora de levantarse.', face: { eyes: 'cold', mouth: 'flat', sil: 1 }, hold: .8 },
  { t: 69.4, who: 'karl', mood: 'frio', txt: 'Tienes mucho que hacer hoy.', face: { eyes: 'cold', mouth: 'flat', sil: 1 }, hold: 1.2 },
];
NAR.push({ t0: 51.5, t1: 59.5, txt: 'Otro día en la casa Blackwell. Como siempre, Karl despertó a Dot con su frialdad de siempre.' },
  { t0: 59.8, t1: 65.8, txt: 'Esperaba lo mejor de ella, aunque nunca le hubiera dado ni un gramo de calor.' });
function sceneRoom(t) {
  if (t >= RM.PHONE0 && t < RM.PHONE1) { insPhone(t); return; }
  if (t >= RM.LACE0 + .6 && t < RM.LACE1 - .4) { insLaces(t, segT(t, RM.LACE0 + 1.2, RM.LACE1 - 1.2)); return; }
  SOL.on = 0; camSet(camRoom(t)); fillBg('#0e1016');
  const D = dotRoom(t), K = karlRoom(t), hall = sm(segT(t, BT.KARL0, BT.KARL0 + 1.2));
  drawHabitacion(t, { hall, lying: D.lying, lyingEyes: t > 72 ? (blinkAt(t) ? 'blink' : 'sad') : 'closed', sit: D.sit, sitF: D.f, sitCrop: 24, breathT: t, blazerOn: !!D.blazer,
    items: (P) => { if (K) humPut('karl', K.f, K.x, K.z, { shA: .4 }); if (D.x !== undefined) { humPut('dot', D.f, D.x, D.z); P(D.z - 1, () => breath(t, D.x + 12, -150 + (D.f.legs === 'crouch' ? 44 : 0), D.z, { dir: 1 })); } } });
  /* fríos: un velo azul y la viñeta */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(176,190,220,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  postFx(t, { tone: [226, 234, 250], vig: .7 });
  if (t > RM.CUT0 - .25 && t < RM.CUT1 + .3) fadeTo('#000', 1 - Math.abs((t - (RM.CUT0 + RM.CUT1) / 2) / ((RM.CUT1 - RM.CUT0) / 2 + .3)));
}
SCENES.push([BT.ROOM0, BT.ROOM1, sceneRoom]); FILM_LOAD.push(['Pintando la habitación de Dot…', () => habPaint()]);
