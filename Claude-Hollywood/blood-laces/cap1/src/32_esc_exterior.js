/* =====================================================================
   ESCENAS EN LAKEVIEW: el amanecer (0:28–0:50) · la avenida (8:35–8:55) · el lago (8:55–9:25) · se aleja (9:25–9:40)
   ===================================================================== */
const EXS = { GO: 517.5, STOP: 535.5, MAIL0: 540.5, MAIL1: 551.0, THROW: 552.6, SPLASH: 553.6, AGAIN: 559.5 };
const CAR_STOP = 3200;
function carX(t) {
  if (t < EXS.GO) return 0;
  if (t < EXS.STOP) { const u = segT(t, EXS.GO, EXS.STOP); return CAR_STOP * (u < .6 ? (u / .6) ** 2 * .5 : .5 + (u - .6) / .4 * .5 * (2 - (u - .6) / .4)); }
  if (t < EXS.AGAIN) return CAR_STOP;
  return CAR_STOP + 180 * (t - EXS.AGAIN) ** 1.6;
}
const carZ = t => t < EXS.GO + 1.6 ? lerp(1180, 960, sm(segT(t, EXS.GO - .2, EXS.GO + 1.6))) : t < EXS.STOP ? lerp(960, 760, sm(segT(t, EXS.STOP - 5, EXS.STOP))) : 760;
function camExt(t) {
  if (t < BT.EXT1) return camKeys(t, [[BT.EXT0, { x: -60, y: -260, zoom: .46, ty: 120 }], [BT.EXT1, { x: 0, y: -240, zoom: .56, ty: 110 }]]);
  if (t < EXS.STOP) { const x = carX(t); return { x: Math.max(-120, x + 120), y: -150, zoom: lerp(.9, .75, segT(t, BT.CAR0, EXS.GO + 4)), ty: 40 }; }
  if (t < BT.WIDE0) return camKeys(t, [[EXS.STOP, { x: CAR_STOP - 60, y: -130, zoom: .95, ty: 90 }], [EXS.THROW - .5, { x: CAR_STOP - 80, y: -120, zoom: 1.05, ty: 100 }], [EXS.SPLASH + 1.5, { x: CAR_STOP - 200, y: -100, zoom: 1.0, ty: 120 }], [BT.WIDE0, { x: CAR_STOP - 80, y: -130, zoom: .9, ty: 100 }]]);
  return camKeys(t, [[BT.WIDE0, { x: 2200, y: -400, zoom: .32, ty: 60 }], [BT.CLOSE0, { x: 3000, y: -420, zoom: .3, ty: 60 }]]);
}
PLACES.push({ t0: 31, t1: 38, big: 'Lakeview', small: '7:02 · avenida Mapleview, 16 de octubre' });
NAR.push({ t0: 40, t1: 48.5, txt: 'En Lakeview siempre es otoño. Las hojas caen todo el año, y nadie las barre en la casa de los Blackwell.' });
function sceneExterior(t) {
  if (t >= EXS.MAIL0 && t < EXS.MAIL1) { insPhone(t, { mail: true, type: segT(t, EXS.MAIL0 + 1.2, EXS.MAIL0 + 6.5), sent: t > EXS.MAIL0 + 8 }); return; }
  SOL.on = 0; camSet(camExt(t)); fillBg('#c8ccd8');
  const cloud = t < BT.EXT1 ? 0 : lerp(.25, .85, segT(t, BT.CAR0, BT.CLOSE0)), x = carX(t), z = carZ(t);
  const thrown = t > EXS.THROW && t < EXS.SPLASH;
  drawExterior(t, { cloud, car: t >= BT.CAR0 ? { x, z, roll: x / 30, lights: t > EXS.GO, f: { legs: 'sit', arms: t > EXS.THROW - .8 && t < EXS.THROW + .4 ? 'down' : 'wheel', armL: t > EXS.THROW - .8 && t < EXS.THROW + .4 ? 'up' : undefined, mask: true, eyes: 'cold', look: t > EXS.STOP && t < EXS.AGAIN ? -1 : 0 } } : null,
    scatter: EXS.SPLASH, splash: { t0: EXS.SPLASH, x: CAR_STOP - 160, z: 430 }, rings: [[EXS.SPLASH, CAR_STOP - 160, 430, .8]],
    items: (P) => { if (thrown) { const u = segT(t, EXS.THROW, EXS.SPLASH), px = lerp(CAR_STOP - 20, CAR_STOP - 160, u), pz = lerp(760, 430, u), py = lerp(-120, 30, u) - Math.sin(u * PI) * 160; P(pz, () => { const p = PJ(px, py, pz), s = PS(pz); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 9); ctx.fillStyle = '#222230'; ctx.fillRect(-4 * s, -7 * s, 8 * s, 14 * s); ctx.fillStyle = 'rgba(130,200,236,.9)'; ctx.fillRect(-3 * s, -6 * s, 6 * s, 10 * s); ctx.restore(); }); } } });
  if (t < BT.EXT1) ctx.save(), ctx.setTransform(1, 0, 0, 1, 0, 0), ctx.globalCompositeOperation = 'screen', ctx.fillStyle = 'rgba(255,200,170,.08)', ctx.fillRect(0, 0, W, H), ctx.restore(), T0();
  postFx(t, { tone: cloud > .5 ? [222, 226, 236] : [255, 240, 230], vig: .55 });
}
SCENES.push([BT.EXT0, BT.EXT1, sceneExterior], [BT.CAR0, BT.CLOSE0, sceneExterior]);
