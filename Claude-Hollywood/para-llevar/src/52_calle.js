/* =====================================================================
   ¿PARA LLEVAR? · LA CALLE ALMAGRE (el mapa de «Entre el Vapor y el Bit», sin tocarlo)
   Teo sale de Molienda (la puerta está en x = CA.END, al otro lado de la calzada), cruza y corre por la acera (z = CA.ZT).
   Martes: lluvia, se para en el paso de peatones y mira el vaso · jueves: sol, moja la galleta en el café.
   El final: la fachada de Molienda con el sol dorado y Ramiro que pasa por la acera.
   ===================================================================== */
const CALM = { A: 90.6, STOP: 93.6, INS: [94.4, 99.0], SMEAR: [94.8, 97.2], GO: 102.2, END: 104.4 };
const CALJ = { A: 175.0, STOP: 177.6, INS: [180.4, 185.4], DUNK: [180.8, 184.4], GO: 190.8, END: 193.4 };
const CALF = { A: 314.6, END: 321.0 };
/* Teo en la calle: cruza desde la puerta, corre, se para en xs; luego se va corriendo a la derecha */
function teoStreet(t, C, xs, face) {
  const X0 = CA.END, f = { clogs: true, cup: true };
  if (t < C.A + 1.0) { const u = seg(t, C.A, C.A + 1.0); return { x: lerp(X0, X0 + 60, u), y: 0, z: lerp(CA.ZF - 20, CA.ZT, u), f: { ...f, ...legs(t) }, run: true }; }
  if (t < C.STOP - .4) { const u = seg(t, C.A + 1.0, C.STOP - .4); return { x: lerp(X0 + 60, xs - 40, u), y: 0, z: CA.ZT, f: { ...f, ...legs(t) }, run: true }; }
  if (t < C.STOP) { const a = seg(t, C.STOP - .4, C.STOP); return { x: xs - 40 + 40 * (1 - Math.pow(1 - a, 2)), y: 0, z: CA.ZT, f: { ...f, wide: true, legL: 1 }, skid: t - C.STOP + .4 }; }
  if (t < C.GO) return { x: xs, y: 0, z: CA.ZT, f: { ...f, blink: (t * .45) % 1 < .05, ...face(t) } };
  const u = seg(t, C.GO, C.END + .5); return { x: lerp(xs, xs + 1100, u), y: 0, z: CA.ZT, f: { ...f, happy: true, ...legs(t) }, run: true };
}
const teoCalM = t => teoStreet(t, CALM, CA.END + 660, t => ({ wide: t < 99, happy: t >= 99 }));
const teoCalJ = t => teoStreet(t, CALJ, CA.END + 660, t => ({ happy: t < 180 || win(t, 188.4, 191), tired: win(t, 185.8, 188.2), blink: win(t, 185.4, 185.8) }));
function camStreet(t, C, B, xs) {
  const run = { x: B.x + 140, y: -120, zoom: .92, ty: 140 }, close = fr(xs, CA.ZT, 2.1, -52, 40, -30);
  if (t < C.STOP - .2) return run;
  if (t < C.STOP + .6) return camKeys(t, [[C.STOP - .2, run], [C.STOP + .6, close]]);
  if (t < C.GO + .3) return close;
  return camKeys(t, [[C.GO + .3, close], [C.END + .4, { ...run, x: xs + 600 }]]);
}
function drawStreetTeo(t, B, o = {}) {
  drawCalle(t, {
    teoX: () => B.x,
    refl: () => { if (B.y < 30) pxReflect('teo', B.f, B.x, B.y, B.z, t, { a: .45, flip: B.flip }); },
    items: put_ => put_(B.z - .5, () => { pxShadow('teo', B.x, B.z, B.y); pxDraw('teo', B.f, B.x, B.y, B.z, { flip: B.flip });
      const [fx, fy] = pxFoot(B.x, B.y, B.z), c = pxCell('teo', B.z); posMark('teo', B.x, B.y, B.z, 96);
      if (B.f.cup && !o.wet) steamPixT(fx + 9 * c, fy - 24 * c, c, t);
      if (o.wet) drips(B, t);
      if (B.skid !== undefined) pxBurst(fx - 10 * c, fy, c, B.skid, 10, 4, o.wet ? [[170, 200, 236], [220, 236, 250]] : [[200, 200, 196], [150, 150, 150]], 10, 8, .6); }),
  });
}
function sceneCalM(t) {
  if (win(t, CALM.INS[0], CALM.INS[1])) { vasoEscrito(t, { u: 1, smear: seg(t, CALM.SMEAR[0], CALM.SMEAR[1]), rain: true }); postFx(t, { tone: [228, 236, 248], vig: .45 }); return; }
  const B = teoCalM(t); SOL.on = 0; camSet(camStreet(t, CALM, B, CA.END + 660));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#c8d2d8'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  drawStreetTeo(t, B, { wet: true }); grade([150, 160, 188]); rainScreen(t, 1); postFx(t, { tone: [228, 240, 248], vig: .5 });
}
function sceneCalJ(t) {
  if (win(t, CALJ.INS[0], CALJ.INS[1])) { galleta(t, { u: 1, dunk: seg(t, CALJ.DUNK[0], CALJ.DUNK[1]) }); postFx(t, { tone: [255, 244, 230], vig: .4 }); return; }
  const B = teoCalJ(t); SOL.on = 0; camSet(camStreet(t, CALJ, B, CA.END + 660));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#c8d2d8'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  drawStreetTeo(t, B); grade(null, [52, 34, 6]); postFx(t, { tone: [255, 246, 228], vig: .5 });
}
/* el final: la fachada de Molienda, dorada; Ramiro pasa contoneándose por la acera */
function sceneCalF(t) {
  SOL.on = 0; camSet(camKeys(t, [[CALF.A, { x: CA.END - 260, y: -160, zoom: .78, ty: 40 }], [CALF.END, { x: CA.END - 160, y: -160, zoom: .84, ty: 40 }]]));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#c8d2d8'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const rx = lerp(CA.END - 900, CA.END + 300, seg(t, CALF.A, CALF.END + 2)), ry = Math.abs(Math.sin(t * 7)) * 3;
  drawCalle(t, { teoX: () => -1e5, items: put_ => put_(CA.ZT, () => { pxShadow('ramiro', rx, CA.ZT, ry, { w: 12 }); pxDraw('ramiro', { blink: (t * .4) % 1 < .07 }, rx, ry, CA.ZT, { rot: Math.sin(t * 7) * .06 }); }) });
  grade(null, [60, 38, 8]); postFx(t, { tone: [255, 238, 214], vig: .55 });
}
