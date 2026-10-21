/* =====================================================================
   LICENCIA PARA GRAZNAR · EL MAR Y LA ISLA GRIS: Ramiro llega nadando, se esconde en una caja; al final, la huida
   en paraguas y la explosión
   ===================================================================== */
const SC4 = { A: 147.0, SHORE: 158.0, DROP: [163.6, 164.2], END: 170.0 };
const BOXES = [[150, 780], [210, 800], [180, 760, 46]];
function camIsla(t) {
  if (t < SC4.SHORE) return camKeys(t, [[SC4.A, { x: -120, y: -60, z: 0, zoom: 1.3, ty: -110 }], [SC4.SHORE, { x: 160, y: -60, z: 0, zoom: 1.45, ty: -110 }]]);
  return camKeys(t, [[SC4.SHORE, { x: 60, y: -110, zoom: 1.7, ty: -40 }], [SC4.END, { x: 140, y: -110, zoom: 1.8, ty: -40 }]]);
}
function ramiroShore(t) {
  if (t < 159.4) { const u = seg(t, SC4.SHORE, 159.4); return { x: lerp(-60, 0, u), y: 0, z: lerp(980, 880, u), wet: true, f: { spy: true, feet: true, ...waddle(t) } }; }
  if (t < 161.6) { const u = seg(t, 159.4, 161.6); return { x: lerp(0, 120, u), y: 0, z: lerp(880, 720, u), f: { spy: true, feet: true, ...waddle(t) } }; }
  if (t < SC4.DROP[0]) return { x: 120, y: 0, z: 720, f: { spy: true, feet: true, blink: (t * .5) % 1 < .05 } };
  return { box: true, x: t < 164.6 ? 120 : lerp(120, 700, seg(t, 164.6, SC4.END)), z: 720, lift: t < SC4.DROP[1] ? 1 - eio(seg(t, SC4.DROP[0], SC4.DROP[1])) : 0, walking: t > 164.6 };
}
function sceneIsla(t) {
  SOL.on = 0; camSet(camIsla(t)); fill('#ffc890');
  if (t < SC4.SHORE) {
    drawIsla(t, { items: put_ => put_(520, () => swimDuck(t, lerp(-200, 360, seg(t, SC4.A, SC4.SHORE)), 520, { f: { blink: (t * .4) % 1 < .05 } })) });
    postFx(t, { tone: [255, 236, 214], vig: .55 }); return;
  }
  const R = ramiroShore(t);
  drawIsla(t, { shore: true, items: put_ => {
    for (const [x, z, h] of BOXES) put_(z, () => box3({ x0: x - 22, x1: x + 22, y0: -(h ?? 44) - (h ? 44 : 0), y1: h ? -44 : 0, z0: z - 20, z1: z + 20 }, { front: [196, 150, 96], top: [214, 172, 116], left: [166, 120, 74], right: [166, 120, 74] }));
    if (R.box) put_(R.z, () => { boxDisguise(t, R.x, R.z, { lift: R.lift, walking: R.walking }); posMark('ramiro', R.x, 0, R.z, 46); });
    else put_(R.z, () => { pxShadow('ramiro', R.x, R.z, 0, { w: 12 }); pxDraw('ramiro', R.f, R.x, 0, R.z); posMark('ramiro', R.x, 0, R.z, 40); if (R.wet) { const [fx, fy] = pxFoot(R.x, 0, R.z), c = pxCell('ramiro', R.z); pxBurst(fx, fy, c, (t * 1.3) % 1, 8, 5, [[170, 200, 236], [220, 236, 250]], 6, 6, .8); } });
    if (R.box && t < SC4.DROP[0] + .1) { } } });
  postFx(t, { tone: [255, 236, 214], vig: .55 });
}
/* ---------- la huida: paraguas, explosión, Beige volando ---------- */
const SC9 = { A: 306.0, BOOM: 310.0, WIII: [312.4, 314.8], END: 326.0 };
function glidePath(t) { const u = seg(t, SC9.A, 318.0), k = eio(u); return { x: lerp(IS.X - 230, 120, k), y: lerp(1040, 260, Math.pow(u, .7)), z: lerp(IS.Z - 50, 760, k) }; }
function camHuida(t) {
  if (t < 314.0) return { x: 200, y: -260, z: 0, zoom: 1.0, ty: -40 };
  if (t < 318.6) { const P = glidePath(t); return fr(P.x, P.z, 1.7, -P.y - 70, 40, 0); }
  return camKeys(t, [[318.6, { x: 200, y: -260, z: 0, zoom: 1.0, ty: -40 }], [SC9.END, { x: 600, y: -300, z: 0, zoom: .9, ty: 10 }]]);
}
function sceneHuida(t) {
  SOL.on = 0; camSet(camHuida(t)); fill('#ffc890');
  const P = glidePath(t), gone = t > SC9.BOOM + .25, after = t > 318.6 ? { x: lerp(120, 2400, seg(t, 318.6, SC9.END)), y: lerp(260, 700, seg(t, 318.6, SC9.END)), z: lerp(760, 2600, seg(t, 318.6, SC9.END)) } : P;
  drawIsla(t, { gone, items: put_ => put_(after.z, () => glideDuck(t, after.x, after.y, after.z, { f: { shades: true, quack: win(t, 315.4, 316.2) } })) });
  const c = toPx(PJ(IS.X, -380, IS.Z)), R = 1500 * PS(IS.Z) * U;
  islandBoom(t, t - SC9.BOOM, c[0], c[1], R);
  if (win(t, SC9.WIII[0], SC9.WIII[1])) { const u = seg(t, SC9.WIII[0], SC9.WIII[1]), bx = lerp(c[0], W * 1.1, u), by = c[1] - Math.sin(u * PI) * H * .45, cell = Math.max(1, Math.round(H / 260)); blitPx(elencoCanvas('beige', { party: true, laugh: true }), bx, by, cell, { rot: u * 9 }); POS.beige = by; }
  postFx(t, { tone: [255, 236, 214], vig: .55 });
  if (t > SC9.BOOM && t < SC9.BOOM + 1.2) grade(null, [80 * (1 - seg(t, SC9.BOOM, SC9.BOOM + 1.2)), 40 * (1 - seg(t, SC9.BOOM, SC9.BOOM + 1.2)), 0]);
}
