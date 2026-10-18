/* =====================================================================
   ESCENAS EN LA MANSIÓN (1:55–6:15, 7:15–8:35, 9:40–10:00)
   La escalera llena de «Lisa» · el comedor: «Ay, Dot. No sabía que seguías aquí» · el montaje de la mañana
   (el globo que le revienta, las sillas, Karl que besa a Lisa y pasa de largo) · «Lisa… hoy también es mi…» ·
   el pastel · el timbre: el cupcake de Hank · todo se congela · de rodillas en el mármol · la decisión · la puerta.
   ===================================================================== */
const MS = { POP1: 223.2, KISS: 244.5, LISAQ: 279.0, CALL: 284.2, BELL: 336.0, OPEN: 345.0, LIGHT: 357.0, NOTE0: 365.5, NOTE1: 374.6,
  KNEEL: 436.0, BIG0: 444.0, BIG1: 457.0, LAUGH: 462.0, WISH: 471.0, BLOW: 474.4, UP: 479.0, MASK: 484.0, LACE0: 488.0, LACE1: 495.5, EXIT: 506.6, SLAM: 507.2 };
const stairY = x => -manStepY(x);
const onStairs = (x, z) => x <= MN.ST.xBot + 10 && z > MN.ST.z0 && z < MN.ST.z1;
/* tiempo del mundo: se congela al llegar el cupcake y vuelve a correr con la risa de arriba */
const worldT = t => t < BT.FREEZE0 ? t : t < MS.LAUGH ? BT.FREEZE0 : t - (MS.LAUGH - BT.FREEZE0);
/* ---------- Dot ---------- */
const DOT_M = [
  ACS(BT.STAIR0, BT.STAIR0 + .1, [-1060, 1110], {}, { hide: true }),
  ACW(BT.STAIR0 + 1, BT.STAIR0 + 4.5, [-1060, 1110], [-900, 1110], { eyes: 'down', brows: 'sad' }),
  ACW(119.5, 133, [-900, 1110], [-640, 1110], { eyes: 'sad', look: 1 }, { fps: 4 }),
  ACS(133, 141.5, [-640, 1110], { eyes: 'sad', brows: 'sad', look: -1 }),
  ACW(141.5, 149.5, [-640, 1110], [-250, 1100], { eyes: 'down' }, { fps: 4 }),
  ACW(149.5, 158.5, [-250, 1100], [250, 1150], (t) => ({ eyes: t > 153 ? 'sad' : 'down', look: 1 })),
  ACW(158.5, 163, [250, 1150], [330, 1330], { eyes: 'sad' }),
  ACS(163, 206, [330, 1330], (t) => ({ eyes: t > 172 && t < 186 ? 'down' : 'sad', brows: 'sad', mouth: t > 165.8 && t < 167.2 ? 'small' : t > 203 ? 'small' : 'flat', look: t > 189 ? 1 : 0 })),
  ACW(206, 214.5, [330, 1330], [-160, 1060], { eyes: 'down' }),
  /* montaje: el globo (le revienta en la cara), las sillas, las cajas, la guirnalda */
  ACS(215, 223.2, [-160, 1060], (t) => ({ arms: 'chin', mouth: 'o', blush: true, eyes: 'closed' })),
  ACS(223.2, 228.4, [-160, 1060], (t) => t < 224.4 ? { eyes: 'wide', mouth: 'o', arms: 'chest' } : { eyes: 'happy', mouth: 'small' }),
  ACW(228.4, 234, [-160, 1060], [330, 1330], { arms: 'carry', item: 'box', eyes: 'sad' }),
  ACS(234, 237, [330, 1330], { arms: 'chest', eyes: 'down' }),
  ACW(237, 243, [330, 1330], [-80, 1040], { arms: 'carry', item: 'box', eyes: 'sad' }),
  ACS(243, 251, [-80, 1040], (t) => ({ arms: 'carry', item: 'box', eyes: t > 246.2 ? 'down' : 'sad', look: t < 246 ? -1 : 0, brows: 'sad' })),
  ACW(251, 256, [-80, 1040], [200, 1120], { arms: 'carry', item: 'box', eyes: 'sad' }),
  ACS(256, 266, [200, 1120], { arms: 'up', armL: 'down', eyes: 'sad' }),
  ACW(266, 273, [200, 1120], [120, 1000], { eyes: 'down' }),
  /* «Lisa… hoy también es mi…» */
  ACS(273, 305, [120, 1000], (t) => ({ arms: t > 278.5 && t < 286 ? 'chest' : 'down', mouth: t > 279 && t < 283.5 ? 'open' : t > 287 ? 'flat' : 'small', eyes: t > 288 ? 'down' : 'sad', brows: 'sad', look: t < 286 ? 1 : t < 290 ? -1 : 0 })),
  /* el pastel, sola */
  ACW(305, 312, [120, 1000], [500, 1360], { eyes: 'down' }),
  ACS(312, 336.5, [500, 1360], (t) => ({ eyes: blinkAt(t) ? 'blink' : 'down', brows: 'sad', mouth: 'flat', armR: t > 318 && t < 330 ? 'ear' : 'down', arms: 'down' })),
  /* el timbre y la puerta */
  ACW(336.5, 344.5, [500, 1360], [-20, 1150], { eyes: 'sad', look: -1 }),
  ACS(344.5, 357, [-20, 1150], (t) => ({ eyes: t > 348.5 ? 'wide' : 'sad', back: true })),
  ACS(357, 366, [-20, 1130], (t) => ({ arms: 'chest', item: 'cupcake', eyes: 'wide', mouth: t > 352 && t < 354 ? 'open' : 'o' })),
  ACS(366, BT.FREEZE0, [-20, 1130], { arms: 'chest', item: 'cupcake', eyes: 'wide', mouth: 'o', tears: 0 }),
  ACS(BT.FREEZE0, MS.KNEEL, [-20, 1130], { arms: 'chest', item: 'cupcake', eyes: 'wide', mouth: 'o' }),
  /* de rodillas: llora; se levanta; la mascarilla; el nudo; sale */
  ACS(MS.KNEEL, MS.BLOW, [-20, 1120], (t) => ({ legs: 'kneel', arms: t > 449 && t < 459 ? 'face' : 'chest', item: t > 449 && t < 459 ? undefined : 'cupcake', eyes: 'closed', tears: 2, mouth: t > 449 ? 'open' : 'sad', brows: 'sad', sob: Math.floor(t * 2.2) % 2 === 0 })),
  ACS(MS.BLOW, MS.UP, [-20, 1120], (t) => ({ legs: 'kneel', arms: 'chin', item: t < MS.BLOW + .9 ? 'cupcake' : 'cupcakeOff', eyes: 'closed', tears: 1, mouth: t < MS.BLOW + 1 ? 'o' : 'flat', brows: 'sad' })),
  ACS(MS.UP, MS.MASK, [-20, 1120], (t) => ({ eyes: 'cold', mouth: 'flat', tears: t < MS.UP + 2 ? 1 : 0, brows: 'sad', arms: t > MS.UP + 2 ? 'chest' : 'down', item: t > MS.UP + 2 ? 'note' : undefined })),
  ACS(MS.MASK, MS.LACE0, [-20, 1120], (t) => ({ eyes: 'cold', mask: t > MS.MASK + 1.2, arms: t < MS.MASK + 1.2 ? 'ear' : 'down', brows: 'sad' })),
  ACS(MS.LACE0, MS.LACE1 + 1, [-20, 1120], { legs: 'crouch', arms: 'feet', eyes: 'cold', mask: true }),
  ACS(MS.LACE1 + 1, 501, [-20, 1120], { eyes: 'cold', mask: true }),
  ACW(501, MS.EXIT, [-20, 1120], [-20, 1290], { back: true, mask: true }),
  ACS(MS.EXIT, BT.END, [-20, 1300], {}, { hide: true }),
];
/* ---------- Nora, Lisa, Karl, el repartidor ---------- */
const NORA_M = [
  ACS(BT.DIN0 - 20, 165.6, [470, 1400], (t) => ({ arms: Math.floor(t / 2) % 2 ? 'carry' : 'down', eyes: 'down', mouth: 'small' })),
  ACS(165.6, 186, [470, 1400], (t) => ({ eyes: t < 167 ? 'wide' : 'cold', mouth: t > 168 && t < 169 ? 'small' : 'flat', brows: t > 167 && t < 170 ? 'angry' : undefined, look: -1 })),
  ACS(186, 214, [470, 1400], (t) => ({ arms: Math.floor(t / 1.6) % 2 ? 'carry' : 'down', eyes: 'down', mouth: t > 208 ? 'flat' : 'small', look: t > 208 ? -1 : 0 })),
  ACS(214, 233, [470, 1400], (t) => ({ arms: Math.floor(t / 1.6) % 2 ? 'carry' : 'down', eyes: 'down' })),
  ACS(233, 238, [430, 1400], (t) => ({ arms: 'carry', eyes: 'cold', mouth: 'flat', look: -1 })),   // vuelve a colocar lo que puso Dot
  ACS(238, 270, [520, 1400], (t) => ({ eyes: 'happy', mouth: 'smile', look: 1 })),
  ACS(270, 300, [520, 1400], {}, { hide: true }),
];
const LISA_M = [
  ACS(BT.DIN0 - 20, 186, [640, 1400], (t) => ({ arms: 'down', mouth: 'smile', eyes: t > 175 && t < 177 ? 'happy' : 'open', look: 1 })),
  ACS(186, 210, [640, 1400], (t) => ({ mouth: t > 190 && t < 202 ? (Math.floor(t * 5) % 2 ? 'open' : 'smile') : 'smile', look: -1, eyes: t > 199 && t < 202 ? 'happy' : undefined })),
  ACS(210, 238, [640, 1400], { mouth: 'smile', eyes: 'happy', look: 1 }),
  ACW(238, 243.5, [640, 1400], [160, 1080], { mouth: 'smile' }),
  ACS(243.5, 249, [160, 1080], (t) => ({ eyes: t > MS.KISS && t < MS.KISS + 2 ? 'happy' : 'open', mouth: 'smile', blush: t > MS.KISS })),
  ACW(249, 254, [160, 1080], [600, 1400], { mouth: 'smile' }),
  ACS(254, 268, [600, 1400], { eyes: 'happy', mouth: 'smile' }),
  ACW(268, 273.5, [600, 1400], [230, 1010], { mouth: 'smile' }),
  ACS(273.5, MS.CALL + .6, [230, 1010], (t) => ({ look: t > MS.LISAQ + .4 ? -1 : 1, mouth: 'smile', eyes: t > MS.LISAQ + 1 && t < MS.CALL ? 'open' : undefined, arms: 'down' })),
  ACW(MS.CALL + .6, 291, [230, 1010], [-250, 1100], { mouth: 'open' }, { fps: 8 }),
  ACW(291, 296, [-250, 1100], [-560, 1110], {}, { fps: 8 }),
  ACW(296, 299, [-560, 1110], [-900, 1110], {}, { fps: 8 }),
  ACS(299, BT.END, [-1060, 1110], {}, { hide: true }),
];
const LISA_END = [ACS(BT.CLOSE0, BT.CLOSE0 + .5, [-1060, 1110], {}, { hide: true }), ACW(BT.CLOSE0 + .8, 588, [-1000, 1110], [-260, 1100], { mouth: 'smile' }, { fps: 5 }), ACW(588, 592, [-260, 1100], [-30, 1150], (t) => ({ eyes: t > 590 ? 'wide' : undefined })),
  ACS(592, BT.END, [-30, 1150], (t) => ({ legs: t < 594 ? 'crouch' : undefined, arms: 'chest', item: t > 593 ? 'cupcakeOff' : undefined, eyes: t > 594.6 ? 'sad' : 'wide', mouth: t > 595 && t < 596 ? 'open' : 'o', brows: 'sad' }))];
const KARL_M = [ACS(238, 238.1, [-1100, 900], {}, { hide: true }), ACW(239, 244, [-1100, 900], [110, 1060], { arms: 'down', armR: 'ear', mouth: 'open' }), ACS(244, 247.5, [110, 1060], (t) => ({ armR: 'ear', arms: 'down', mouth: t > MS.KISS && t < MS.KISS + 1.6 ? 'small' : 'flat', look: 1 })),
  ACW(247.5, 253, [110, 1060], [-1150, 950], { arms: 'down', armR: 'ear', mouth: 'open' }), ACS(253, BT.END, [-1150, 950], {}, { hide: true })];
const COUR_M = [ACS(BT.DOOR0, MS.OPEN, [-20, 1320], {}, { hide: true }), ACS(MS.OPEN, 364, [-20, 1300], (t) => ({ mouth: 'small', arms: t < 356 ? 'chest' : t < 360 ? 'chin' : 'down', item: t < 356 ? 'box' : undefined, look: 0 })), ACW(364, 368, [-20, 1300], [400, 1400], {}), ACS(368, BT.END, [400, 1400], {}, { hide: true })];
/* ---------- diálogos y narración ---------- */
const dotY = t => { const A = actorAt(DOT_M, t); return A && !A.hide ? pxFoot(A.x, (A.y || 0) + 120, A.z)[1] : 0; };
const DLG_MAN = [
  { t: 165.3, who: 'dot', mood: 'suave', txt: 'Buenos días.', face: { eyes: 'sad', mouth: 'small', brows: 'sad' }, hold: .8 },
  { t: 170.2, who: 'nora', mood: 'frio', txt: 'Ay, Dot. No sabía que seguías aquí.', face: { eyes: 'cold', mouth: 'small', brows: 'angry', look: -1 }, hold: .6 },
  { t: 175.6, who: 'nora', mood: 'frio', txt: 'Pensé que ya estarías arreglándote para el día.', face: { eyes: 'cold', mouth: 'flat', look: -1 }, hold: 1.4 },
  { t: 190.4, who: 'lisa', mood: 'alegre', txt: '¡Ah, Dot, ya te levantaste!', face: { mouth: 'smile', look: -1 }, hold: .5 },
  { t: 193.6, who: 'lisa', mood: 'alegre', txt: 'Espero que no te moleste que la fiesta ocupe casi todo el día.', face: { mouth: 'smile', look: -1 }, hold: .4 },
  { t: 198.8, who: 'lisa', mood: 'alegre', txt: 'Mamá y papá se esmeraron este año.', face: { eyes: 'happy', mouth: 'smile' }, hold: 1.2 },
  { t: 203.4, who: 'dot', mood: 'triste', txt: 'Claro... no me molesta.', face: { mouth: 'small', brows: 'sad', eyes: 'sad' }, hold: .8 },
  { t: 208.6, who: 'nora', mood: 'frio', txt: 'Ya que estás, trae las sillas del salón.', face: { eyes: 'cold', mouth: 'flat', look: -1 }, hold: 1 },
  { t: MS.KISS - .2, who: 'karl', mood: 'alegre', txt: 'Mi campeona.', face: { mouth: 'small', eyes: 'happy' }, hold: 1 },
  { t: MS.LISAQ, who: 'dot', mood: 'triste', txt: 'Lisa... hoy también es mi...', face: { mouth: 'open', brows: 'sad', eyes: 'sad', look: 1 }, hold: .2 },
  { t: MS.CALL, who: 'nora', mood: 'alegre', txt: '¡Lisa! ¡El vestido!', face: { mouth: 'open', look: 1 }, hold: .6 },
  { t: MS.CALL + 1.6, who: 'lisa', mood: 'alegre', txt: '¡Voooy!', face: { eyes: 'happy', mouth: 'open' }, hold: .6 },
  { t: 348.4, who: 'repartidor', mood: 'normal', txt: '¿Dorothea Blackwell?', face: { mouth: 'small' }, hold: .8 },
  { t: 351.8, who: 'dot', mood: 'suave', txt: '...Sí. Soy yo.', face: { eyes: 'wide', mouth: 'small' }, hold: .6 },
  { t: 355.0, who: 'repartidor', mood: 'normal', txt: 'Me pidieron que se la encendiera aquí mismo.', face: { mouth: 'small' }, hold: .6 },
  { t: 360.6, who: 'repartidor', mood: 'normal', txt: 'Feliz cumpleaños, señorita.', face: { mouth: 'smile' }, hold: 1 },
  { t: MS.BIG1 - 4.6, who: 'dot', mood: 'triste', txt: '...alguien se acordó.', face: { eyes: 'closed', tears: 2, mouth: 'sad', brows: 'sad' }, hold: 1.4 },
  { t: MS.WISH, who: 'dot', mood: 'triste', txt: 'Pide un deseo, mija.', face: { eyes: 'closed', tears: 1, mouth: 'small', brows: 'sad' }, hold: 1.2 },
  { t: MS.SLAM + 1.6, who: 'nora', mood: 'frio', txt: '¿Qué fue eso?', face: { eyes: 'cold', mouth: 'flat' }, hold: 1.4 },
  { t: 595.2, who: 'lisa', mood: 'triste', txt: '¿Dot?', face: { eyes: 'sad', mouth: 'o', brows: 'sad' }, hold: 2.6 },
];
DLG_MAN.forEach(d => { if (d.who === 'dot') d.y = dotY; });
NAR.push({ t0: 124, t1: 133, txt: 'Hoy también era el cumpleaños de Dot. Pero era como si la familia lo hubiera olvidado.' },
  { t0: 150.5, t1: 158, txt: 'Serpentinas, globos, carteles. Todo en los colores favoritos de Lisa.' });
PLACES.push({ t0: 216, t1: 221, big: '10:00', small: 'la mañana de la fiesta' }, { t0: 252, t1: 256.5, big: '12:40', small: 'falta poco para los invitados' });
/* ---------- cámara ---------- */
function camMansion(t) {
  const D = actorAt(DOT_M, t);
  if (t < 141.5) return camKeys(t, [[BT.STAIR0, { x: -760, y: -480, zoom: 1.25, ty: 0 }], [133, { x: -620, y: -420, zoom: 1.35, ty: 10 }], [136, { x: -580, y: -400, zoom: 1.5, ty: 0 }], [141.5, { x: -560, y: -380, zoom: 1.55, ty: 0 }]]);
  if (t < 158.5) return camKeys(t, [[141.5, { x: -420, y: -300, zoom: 1.0, ty: 40 }], [149.5, { x: -160, y: -200, zoom: .82, ty: 40 }], [158.5, { x: 120, y: -200, zoom: .9, ty: 40 }]]);
  if (t < 215) return camKeys(t, [[158.5, { x: 300, y: -190, zoom: 1.05, ty: 50 }], [166, { x: 420, y: -170, zoom: 1.2, ty: 50 }], [189, { x: 470, y: -170, zoom: 1.28, ty: 50 }], [206, { x: 470, y: -170, zoom: 1.3, ty: 50 }], [215, { x: 100, y: -190, zoom: .9, ty: 40 }]]);
  if (t < 228.4) return camKeys(t, [[215, { x: -160, y: -150, zoom: 1.7, ty: 60 }], [228.4, { x: -150, y: -150, zoom: 1.85, ty: 60 }]]);
  if (t < 238) return camKeys(t, [[228.4, { x: 60, y: -190, zoom: 1.0, ty: 40 }], [238, { x: 360, y: -180, zoom: 1.15, ty: 46 }]]);
  if (t < 256) return camKeys(t, [[238, { x: 60, y: -190, zoom: 1.05, ty: 40 }], [256, { x: 80, y: -190, zoom: 1.12, ty: 40 }]]);
  if (t < 273) return camKeys(t, [[256, { x: 150, y: -260, zoom: .95, ty: 20 }], [273, { x: 160, y: -220, zoom: 1.0, ty: 30 }]]);
  if (t < 305) return camKeys(t, [[273, { x: 170, y: -160, zoom: 1.7, ty: 60 }], [286, { x: 160, y: -160, zoom: 1.8, ty: 60 }], [292, { x: -200, y: -220, zoom: .95, ty: 40 }], [305, { x: -60, y: -190, zoom: 1.05, ty: 40 }]]);
  if (t < 336.5) return camKeys(t, [[305, { x: 360, y: -190, zoom: 1.1, ty: 46 }], [312, { x: 520, y: -170, zoom: 1.5, ty: 50 }], [336.5, { x: 540, y: -150, zoom: 1.75, ty: 50 }]]);
  if (t < 357) return camKeys(t, [[336.5, { x: 220, y: -190, zoom: .95, ty: 40 }], [344.5, { x: -10, y: -170, zoom: 1.35, ty: 46 }], [357, { x: -10, y: -160, zoom: 1.55, ty: 50 }]]);
  if (t < BT.FREEZE0) return camKeys(t, [[357, { x: -20, y: -150, zoom: 2.0, ty: 60 }], [BT.FREEZE0, { x: -20, y: -150, zoom: 2.2, ty: 60 }]]);
  if (t < BT.FLASH0) return camKeys(t, [[BT.FREEZE0, { x: -20, y: -160, zoom: 1.4, ty: 46 }], [BT.FLASH0, { x: -20, y: -140, zoom: 2.4, ty: 56 }]]);
  if (t < MS.UP) return camKeys(t, [[MS.KNEEL - 1, { x: -20, y: -110, zoom: 1.5, ty: 70 }], [MS.UP, { x: -20, y: -100, zoom: 2.0, ty: 80 }]]);
  if (t < 501) return camKeys(t, [[MS.UP, { x: -20, y: -150, zoom: 1.6, ty: 50 }], [501, { x: -20, y: -150, zoom: 1.3, ty: 46 }]]);
  if (t < BT.OUT1) return camKeys(t, [[501, { x: -20, y: -190, zoom: 1.0, ty: 40 }], [BT.OUT1, { x: -20, y: -200, zoom: .85, ty: 40 }]]);
  return camKeys(t, [[BT.CLOSE0, { x: -400, y: -260, zoom: .85, ty: 30 }], [590, { x: -60, y: -170, zoom: 1.3, ty: 50 }], [BT.END, { x: -40, y: -150, zoom: 1.7, ty: 56 }]]);
}
/* ---------- la escena ---------- */
function manActor(id, L, t, tw, o = {}) {
  const A = actorAt(L, t); if (!A || A.hide) return;
  let y = A.y || 0; if (onStairs(A.x, A.z)) y = stairY(A.x);
  put(A.z, () => { if (!y) { pxReflect(id, A.f, A.x, 0, A.z, tw, { a: .16, amp: 0 }); pxShadow(id, A.x, A.z, 0, { w: 12, a: .22 }); } pxDraw(id, A.f, A.x, y, A.z, { flip: A.flip }); });
}
function sceneMansion(t) {
  /* insertos de esta parte */
  if (t >= MS.NOTE0 && t < MS.NOTE1) { manNote(t); return; }
  if (t >= BT.FREEZE0 && t < BT.FLASH0 && ((t - BT.FREEZE0) % 10) < 5.2) { insCupcake(t, { flame: 1 }); slowVig(.9); return; }
  if (t >= MS.BIG0 && t < MS.BIG1) { const tw = worldT(t); SOL.on = 0; camSet({ x: -20, y: -120, zoom: 3.2, ty: 60 }); fillBg('#1a1416'); drawMansion(t, { tw, door: 1 }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(20,16,24,.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    retratoGrande('dot', { eyes: 'closed', tears: 2, mouth: Math.floor(t * 2.2) % 2 ? 'open' : 'sad', brows: 'sad' }, { k: .92, dy: 1 + (Math.floor(t * 2.2) % 2) }); postFx(t, { tone: [236, 232, 246], vig: .9 }); return; }
  if (t >= MS.BLOW + .3 && t < MS.BLOW + 2.4) { insCupcake(t, { flame: 0, smoke: t - MS.BLOW - .3 }); return; }
  if (t >= MS.LACE0 + .8 && t < MS.LACE1) { insLaces(t, segT(t, MS.LACE0 + 1.4, MS.LACE1 - .8)); return; }
  const tw = worldT(t), frozen = t >= BT.FREEZE0 && t < MS.LAUGH;
  SOL.on = 0; camSet(camMansion(t)); fillBg('#1a1416');
  const door = t < MS.OPEN ? 0 : t < MS.SLAM ? sm(segT(t, MS.OPEN, MS.OPEN + 1.6)) : 1 - sm(segT(t, MS.SLAM, MS.SLAM + .25));
  const nG = t < 228 ? 6 : t < 260 ? 9 : 12;
  drawMansion(t, { tw, door: t >= BT.CLOSE0 ? 0 : door, clockH: t < 215 ? 9.2 : t < 275 ? lerp(10, 13, segT(t, 215, 275)) : t < BT.CLOSE0 ? lerp(13.2, 14, segT(t, 275, 515)) : 14.6, nGifts: nG,
    pop: t > MS.SLAM ? t - MS.SLAM : t >= BT.CLOSE0 ? 9 : undefined, dropHold: frozen ? 30 : undefined, drip: !frozen,
    courier: () => { const A = actorAt(COUR_M, t); if (A && !A.hide) pxDraw('repartidor', A.f, A.x, 0, A.z, {}); /* hojas que entran por la puerta abierta */ if (door > .3) { ctx.save(); clip3([[MN.DOOR.x0, MN.DOOR.y0, MN.ZB], [MN.DOOR.x1, MN.DOOR.y0, MN.ZB], [MN.DOOR.x1, 0, MN.ZB], [MN.DOOR.x0, 0, MN.ZB]]); leafFall(tw, { x0: -260, x1: 200, y0: -360, y1: 20, z0: 1300, z1: 1900 }, 16, 9); ctx.restore(); } },
    floorFx: () => { /* la luz de la puerta abierta sobre el mármol */ if (door > .05) { const P = poly3([[MN.DOOR.x0, 0, MN.ZB], [MN.DOOR.x1, 0, MN.ZB], [MN.DOOR.x1 + 120, 0, MN.ZB - 420], [MN.DOOR.x0 - 120, 0, MN.ZB - 420]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(200,214,240,${.22 * door})`; ctx.fill(P); ctx.restore(); } } },
    items: (P) => {
      manActor('dot', DOT_M, t, tw);
      if (t < 300) { manActor('nora', NORA_M, t, tw); manActor('lisa', LISA_M, t, tw); }
      if (t > 238 && t < 254) manActor('karl', KARL_M, t, tw);
      if (t >= BT.CLOSE0) manActor('lisa', LISA_END, t, tw);
      /* el globo que infla Dot: crece y le revienta en la cara */
      if (t > 215 && t < MS.POP1 + .3) { const D = actorAt(DOT_M, t), g = segT(t, 215.5, MS.POP1), r = 4 + g * 20, p0 = [D.x + 18, -118, D.z - 6];
        P(D.z - 6, () => { if (t < MS.POP1) { const c = PJ(p0[0] + r * .6, p0[1] - r * .4, p0[2]), s = PS(p0[2]); ctx.fillStyle = cssc(LILA); ctx.beginPath(); ctx.ellipse(c[0], c[1], r * s, r * 1.15 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(c[0] - r * .3 * s, c[1] - r * .4 * s, r * .25 * s, r * .35 * s, 0, 0, TAU); ctx.fill(); }
          else { const a = t - MS.POP1, c = PJ(p0[0] + 14, p0[1] - 10, p0[2]), s = PS(p0[2]); ctx.strokeStyle = cssc(LILA); ctx.lineWidth = 2 * s; for (let k = 0; k < 10; k++) { const an = k / 10 * TAU, r0 = (10 + a * 200) * s; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(an) * r0 * .5, c[1] + Math.sin(an) * r0 * .5); ctx.lineTo(c[0] + Math.cos(an) * r0, c[1] + Math.sin(an) * r0); ctx.stroke(); } } }); }
      /* el cupcake en el suelo (después de soplar lo deja; Lisa lo encuentra) */
      if ((t >= MS.UP && t < BT.OUT1) || (t >= BT.CLOSE0 && t < 593)) P(1112, () => { const p = PJ(-48, 0, 1112), s = PS(1112) * U; const c = elencoCanvas('dot', { item: 'cupcakeOff', arms: 'chest' }); /* reutiliza el dibujo pequeño del cupcake */ ctx.save(); ctx.fillStyle = 'rgb(242,236,230)'; ctx.fillRect(p[0] - 5 * PS(1112), p[1] - 7 * PS(1112), 10 * PS(1112), 7 * PS(1112)); ctx.fillStyle = 'rgb(246,166,200)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * PS(1112), 7 * PS(1112), 4 * PS(1112), 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - .8 * PS(1112), p[1] - 17 * PS(1112), 1.6 * PS(1112), 8 * PS(1112)); ctx.restore(); });
    } });
  if (frozen) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(120,120,120,.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); slowVig(1); }
  postFx(t, { tone: [255, 246, 236], vig: .55 });
  if (t >= BT.END - 4) manContinua(t);
}
/* la nota de Hank (inserto en papel, a mano) */
function manNote(t) {
  fillBg('#2a2226'); const a = Math.min(clamp((t - MS.NOTE0) / .6), clamp((MS.NOTE1 - t) / .6)), w = Math.min(W * .62, H * 1.05), h = w * .58, x = W / 2 - w / 2, y = H / 2 - h / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.03); ctx.translate(-W / 2, -H / 2);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + 10, y + 14, w, h); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(120,160,200,.35)'; ctx.lineWidth = 1; for (let k = 1; k < 7; k++) { ctx.beginPath(); ctx.moveTo(x + w * .06, y + h * k / 7); ctx.lineTo(x + w * .94, y + h * k / 7); ctx.stroke(); }
  const fs = Math.round(h * .13), lines = ['Feliz cumple, mija.', "Ojalá estuviera ahí", "pa' cantártelo.", '— Hank'], shown = (t - MS.NOTE0 - .6) * 12; let k = 0;
  ctx.fillStyle = 'rgb(40,40,70)'; ctx.font = `600 ${fs}px "Caveat", "Comic Sans MS", cursive`; ctx.textBaseline = 'alphabetic';
  lines.forEach((L, i) => { const n = clamp(Math.floor(shown - k), 0, L.length); ctx.fillText(L.slice(0, n), x + w * (i === 3 ? .56 : .1), y + h * (.24 + i * .2)); k += L.length + 3; });
  ctx.restore(); T0(); postFx(t, { tone: [255, 244, 228], vig: .6 });
}
/* tarjeta final: «Continuará…» y el título del capítulo 2 */
function manContinua(t) {
  const a = sm(segT(t, BT.END - 4, BT.END - 3)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(8,6,10,${.85 * a})`; ctx.fillRect(0, 0, W, H); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = `rgba(246,238,226,${a})`; ctx.font = `italic 500 ${Math.round(H * .05)}px "Cormorant Garamond", serif`; ctx.fillText('Continuará…', W / 2, H * .44);
  ctx.globalAlpha = sm(segT(t, BT.END - 3, BT.END - 2)); ctx.font = `500 ${Math.round(H * .022)}px "Space Mono", monospace`; ctx.fillStyle = 'rgba(210,150,180,1)'; ctx.fillText('CAPÍTULO 2 · DESAPARICIÓN VOLUNTARIA', W / 2, H * .54); ctx.restore(); T0();
}
SCENES.push([BT.STAIR0, BT.FLASH0, sceneMansion], [BT.FLASH1, BT.OUT1, sceneMansion], [BT.CLOSE0, BT.END, sceneMansion]);
