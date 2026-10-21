/* =====================================================================
   LICENCIA PARA GRAZNAR · LA CALLE ALMAGRE (07:30): el periódico con agujeros, la furgoneta de Sinergia, Iván gris
   y Ramiro agarrado al parachoques. Mapa: la calle de «Entre el Vapor y el Bit» (acera z 560, calzada z 760…1180).
   ===================================================================== */
const SC3 = { A: 112.0, NP: CA.END - 120, VAN: [119.0, 121.6, 136.6], VZ: 900, ZAP: [128.6, 129.6], LOW: [131.2, 131.8], GRAB: [134.2, 136.2], JUMP: [136.4, 137.6], END: 147.0 };
const VSTOP = CA.END - 520;
function vanX(t) {
  const [a, b, c] = SC3.VAN; if (t < a) return VSTOP - 2600; if (t < b) { const u = seg(t, a, b); return VSTOP - 2600 * Math.pow(1 - u, 2); }
  if (t < c) return VSTOP; const d = t - c; return VSTOP + (d < 3 ? 150 * d * d : 1350 + 900 * (d - 3));   // arranca con 3 m/s² hasta 9 m/s
}
function ivanCalle(t) {
  const x0 = CA.END + 500, xs = SC3.NP + 70, x2 = VSTOP + 140, z = 600;
  if (t < 113) return { x: x0, z, f: {} };
  if (t < 116.0) return { x: lerp(x0, xs, seg(t, 113, 116)), z, f: walk(t, .3), flip: true };
  if (t < 119.0) return { x: xs, z, f: { happy: win(t, 116.2, 118.8), blink: (t * .4) % 1 < .05 }, flip: true };
  if (t < 121.6) return { x: lerp(xs, x2, seg(t, 119, 121.6)), z, f: walk(t, .3), flip: true };
  if (t < SC3.GRAB[0]) return { x: x2, z, f: { wide: t > 125, blink: (t * .4) % 1 < .05 }, flip: false, zap: seg(t, SC3.ZAP[0], SC3.ZAP[1]) };
  /* el becario se lo lleva a la furgoneta como una caja más */
  const u = seg(t, SC3.GRAB[0], SC3.GRAB[1]); return { x: lerp(x2, VSTOP + 60, u), y: 64 + hop(u, 10), z: lerp(z, SC3.VZ - 40, u), f: {}, zap: 1, carried: true, gone: t > SC3.GRAB[1] };
}
function becCalle(t) {
  const sx = VSTOP + 60, x2 = VSTOP + 40, z0 = SC3.VZ - 60, z = 590;
  if (t < SC3.VAN[1] + .2) return null;
  if (t < 122.0) { const u = seg(t, SC3.VAN[1] + .2, 122.0); return { x: lerp(sx, x2, u), z: lerp(z0, z, u), f: walk(t, .26) }; }
  if (t < SC3.GRAB[0]) return { x: x2, z, f: { happy: win(t, 122, 126.8) || win(t, 130, 131.2), blink: (t * .4) % 1 < .05 }, gun: win(t, 127.6, 130.4), glow: win(t, SC3.ZAP[0], SC3.ZAP[1]) };
  if (t < SC3.GRAB[1]) { const u = seg(t, SC3.GRAB[0], SC3.GRAB[1]); return { x: lerp(x2, sx, u), z: lerp(z, z0, u), f: walk(t, .26) }; }
  return null;
}
function ramiroCalle(t) {
  const base = { spy: true, feet: true, shades: t > SC3.LOW[1] };
  if (t < SC3.JUMP[0]) return { np: true, low: seg(t, SC3.LOW[0], SC3.LOW[1]) };
  const vx = vanX(t), bx = vx - 190, by = 26, bz = SC3.VZ - 10;
  if (t < SC3.JUMP[1]) { const u = seg(t, SC3.JUMP[0], SC3.JUMP[1]); return { x: lerp(SC3.NP, bx, u), y: lerp(0, by, u) + hop(u, 50), z: lerp(560, bz, u), f: { ...base, ...waddle(t, .1) } }; }
  return { x: bx, y: by, z: bz, f: { ...base, chop: true, quack: win(t, 141.4, 142.0) }, flip: false, hang: true };
}
function camCalleG(t) {
  const wide = { x: CA.END - 300, y: -150, zoom: 1.05, ty: 120 }, np = fr(SC3.NP + 30, 580, 2.6, -36, 40), two = fr(VSTOP + 90, 600, 2.2, -36, 40), duck = fr(SC3.NP, 560, 3.4, -26, 20);
  if (t < 115.6) return camKeys(t, [[SC3.A, { ...wide, x: CA.END + 100 }], [115.6, wide]]);
  if (t < 119.0) return np;
  if (t < 122.0) return wide;
  if (t < SC3.ZAP[0]) return two;
  if (t < 131.0) return push(two, 1.06);
  if (t < 134.2) return duck;
  if (t < SC3.JUMP[1]) return wide;
  const vx = vanX(t); return { x: vx - 120, y: -150, zoom: 1.15, ty: 110 };
}
function sceneCalleG(t) {
  SOL.on = 0; camSet(camCalleG(t)); fill('#c8d2d8');
  const I = ivanCalle(t), Bc = becCalle(t), R = ramiroCalle(t), vx = vanX(t);
  drawCalle(t, { teoX: () => -1e5,
    items: put_ => {
      put_(SC3.VZ, () => { bill(PROPX.van, vx, 0, SC3.VZ); });
      if (!I.gone) put_(I.z - .5, () => { if (!I.carried) pxShadow('ivan', I.x, I.z, 0); zapDraw('ivan', I.f, I.x, I.y || 0, I.z, I.zap || 0, { flip: I.flip }); posMark('ivan', I.x, I.y || 0, I.z, 63); });
      if (Bc) put_(Bc.z, () => { pxShadow('becario', Bc.x, Bc.z, 0); pxDraw('becario', Bc.f, Bc.x, 0, Bc.z, { flip: true }); posMark('becario', Bc.x, 0, Bc.z, 63);
        if (Bc.gun) rayGun(Bc.x - 18, 30, Bc.z - 2, true, Bc.glow); });
      if (R.np && R.low > 0) put_(561, () => { pxDraw('ramiro', { spy: true, feet: true, shades: R.low > .6 }, SC3.NP, 0, 561); });
      if (R.np) put_(560, () => { newspaper(t, SC3.NP, 560, { low: R.low, look: win(t, 115.4, 119.4) ? .9 : win(t, 122, 131) ? -1 : Math.sin(t * .8) }); posMark('ramiro', SC3.NP, 0, 560, 40); });
      else put_(R.z - 2, () => { pxDraw('ramiro', R.f, R.x, R.y, R.z, { flip: R.flip }); posMark('ramiro', R.x, R.y, R.z, 40); });
    },
    fx: t2 => { if (Bc && Bc.glow) zapBolt(t2, [Bc.x - 46, -32, Bc.z - 2], [I.x, -30, I.z], 1 - seg(t2, SC3.ZAP[1] - .3, SC3.ZAP[1])); } });
  postFx(t, { tone: [236, 242, 248], vig: .5 });
  bigWord('¡FZZZT!', t, SC3.ZAP[0], SC3.ZAP[0] + 1.1, '#8ee6ff', { y: .26, size: 64 });
}
