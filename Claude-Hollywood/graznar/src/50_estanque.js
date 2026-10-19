/* =====================================================================
   LICENCIA PARA GRAZNAR · EL ESTANQUE: el prólogo (23:47, de noche) y el epílogo (08:00, de día)
   Ramiro flota donde vivía en la película original (x 3460, z 860). El camino de grava va por z 540.
   ===================================================================== */
const RX = 3460, RZ = 860;
const noDuck = { x: -1e5, z: 860, f: {}, k: 1, bob: 0 };
/* ---------- PRÓLOGO ---------- */
const PRO = { BEC: [2.0, 9.0, 17.6, 23.4], DIVE: 21.4, UP: 23.2, SHADES: 28.4, END: 32.0 };
function becPro(t, i) {   /* los dos becarios por el camino, cargando a Anselmo convertido en objeto */
  const x0 = RX - 900, xs = RX - 60, x1 = RX + 900, [a, b, c, d] = PRO.BEC, off = i ? -70 : 70;
  let x, mv; if (t < b) { x = lerp(x0, xs, seg(t, a, b)); mv = t > a; } else if (t < c) { x = xs; mv = false; } else { x = lerp(xs, x1, seg(t, c, d)); mv = t < d; }
  const look = t > 10 && t < 17.4;
  return { x: x + off, z: 560 + (i ? 14 : -14), f: { ...(mv ? walk(t + i * .16, .26) : {}), wide: i === 0 && win(t, 10.2, 12.4), happy: i === 1 && win(t, 12.6, 15.4), blink: (t * .4 + i * .3) % 1 < .05 }, flip: false, look };
}
function duckPro(t, i) {
  if (i) return noDuck;
  const dive = seg(t, PRO.DIVE, PRO.DIVE + .5);
  if (t >= PRO.UP) return noDuck;
  return { x: RX + Math.sin(t * .6) * 8, z: RZ + Math.sin(t * .4) * 6, f: { blink: (t * .3) % 1 < .05, quack: win(t, 15.6, 16.2) }, k: 1, flip: t > 9.6 && t < 21, bob: Math.sin(t * 2.2) - dive * 14 };
}
function ramiroPro(t) {   /* sale del agua por la orilla ya vestido de agente y se planta en el camino */
  if (t < PRO.UP) return null;
  const u = seg(t, PRO.UP, PRO.UP + 1.6), x = RX, z = lerp(780, 600, u), y = u < .25 ? hop(u * 4, 20) : 0, moving = u > 0 && u < 1;
  return { x, y, z, f: { spy: true, feet: true, ...(moving ? waddle(t) : {}), shades: t > PRO.SHADES, blink: !moving && (t * .5) % 1 < .05, quack: false } };
}
function ringsPro(t) { const o = []; for (let k = 0; k < 6; k++) { const ts = Math.floor(t / .9) * .9 - k * .9; if (ts < PRO.UP) o.push([ts, RX - 20, RZ, .45]); } o.push([PRO.DIVE + .4, RX, RZ, .9], [PRO.DIVE + .7, RX + 10, RZ + 4, .7], [PRO.UP, RX, 790, .8]); return o; }
function camPro(t) {
  const wide = { x: RX - 60, y: -200, zoom: 1.0, ty: -80 }, duck = fr(RX, RZ, 2.6, -14, 20, -40), close = fr(RX, 600, 3.2, -24, 20, 0);
  if (t < 10.0) return camKeys(t, [[0, { ...wide, x: RX - 300, zoom: .9 }], [10.0, wide]]);
  if (t < 12.4) return push(fr(RX - 60, 560, 2.0, -40, 30), 1);
  if (t < 15.4) return fr(RX - 60, 560, 2.0, -40, 30);
  if (t < 17.4) return duck;
  if (t < PRO.UP) return camKeys(t, [[17.4, wide], [PRO.UP, { ...wide, zoom: 1.08 }]]);
  if (t < 25.0) return camKeys(t, [[PRO.UP, fr(RX, 700, 1.9, -30, 40)], [25.0, fr(RX, 640, 2.2, -30, 40)]]);
  return camKeys(t, [[25.0, close], [PRO.END, push(close, 1.25)]]);
}
function scenePro(t) {
  SOL.on = 0; camSet(camPro(t)); fill('#05060f');
  const R = ramiroPro(t), B = [becPro(t, 0), becPro(t, 1)];
  const drawBec = (a = 1) => { for (const [i, b] of B.entries()) { if (b.x > RX + 1200) continue; pxDraw('becario', b.f, b.x, 0, b.z, { flip: b.flip, a }); if (a === 1) posMark(i ? 'becario2' : 'becario', b.x, 0, b.z, 63); }
    const mx = (B[0].x + B[1].x) / 2; if (mx < RX + 1100) plasticDraw('anselmo', {}, mx, 50 + Math.abs(Math.sin(t * 6)) * 2, 563, { a: a === 1 ? 1 : .5, k: .8 }); };
  const drawR = (a = 1) => { if (!R) return; if (a === 1) { const [fx, fy] = pxFoot(R.x, 0, R.z), c = pxCell('ramiro', R.z); pxBurst(fx, fy, c, (t - PRO.UP) % 1, 8, 3, [[170, 200, 236], [220, 236, 250]], 6, 6, .8); } pxDraw('ramiro', R.f, R.x, R.y, R.z, { a }); if (a === 1) posMark('ramiro', R.x, R.y, R.z, 40); };
  for (const b of B) put(b.z, () => drawBec(1));
  if (R) put(R.z, () => { pxShadow('ramiro', R.x, R.z, R.y, { w: 12 }); drawR(1); });
  PARK_AFTER = () => { drawBec(.5); drawR(.6); const D = duckPro(t, 0); if (D.x > 0) { const c = pxCell('ramiro', D.z), [fx, fy] = pxFoot(D.x, 0, D.z); pxBlit(elencoCanvas('ramiro', D.f), fx, fy + Math.round(D.bob) * c, c, { flip: D.flip, crop: 17, a: .55 }); posMark('ramiro', D.x, 0, D.z, 30); } };
  drawParque(t, { night: true, teo: () => ({ hide: true }), duck: duckPro, rings: ringsPro });
  PARK_AFTER = null;
  postFx(t, { tone: [220, 226, 255], vig: .7 });
}
/* ---------- EPÍLOGO ---------- */
const EPI = { A: 326.0, TEO: [326.6, 330.0, 334.0, 337.4], IVAN: [334.4, 336.4, 341.4, 345.0], DIVE: 343.6, UP: 345.0, WINK: [346.4, 347.2], END: 352.0 };
function teoEpi(t) {
  const [a, b, c, d] = EPI.TEO; if (t < a || t > d) return { hide: true };
  let x; if (t < b) x = lerp(RX - 1200, RX - 120, seg(t, a, b)); else if (t < c) x = RX - 120; else x = lerp(RX - 120, RX + 1200, seg(t, c, d));
  const mv = t < b || t > c; return { x, y: 0, z: PK.ZT, f: { clogs: true, cup: true, happy: !mv || t > c, ...(mv ? legs(t, .12) : { blink: (t * .5) % 1 < .05 }) }, run: mv };
}
function ivanEpi(t) {
  const [a, b, c, d] = EPI.IVAN; if (t < a || t > d) return null;
  let x; if (t < b) x = lerp(RX + 900, RX + 120, seg(t, a, b)); else if (t < c) x = RX + 120; else x = lerp(RX + 120, RX - 900, seg(t, c, d));
  const mv = t < b || t > c; return { x, z: 560, f: { ...(mv ? walk(t, .3) : {}), happy: win(t, 336.4, 340), blink: (t * .4) % 1 < .05 }, flip: true };
}
function duckEpi(t, i) {
  if (i) return noDuck;
  const dv = seg(t, EPI.DIVE, EPI.DIVE + .5), up = seg(t, EPI.UP, EPI.UP + .4), under = t > EPI.DIVE + .5 && t < EPI.UP;
  return { x: RX + Math.sin(t * .6) * 6, z: RZ, f: { spy: t > EPI.UP, nohat: false, quack: win(t, 332.8, 333.4) || win(t, 340, 340.6), blink: win(t, EPI.WINK[0], EPI.WINK[1]) || (t * .3) % 1 < .04 }, k: 1, flip: false, bob: Math.sin(t * 2.2) - (under ? 30 : dv * 14 * (1 - up) + (t > EPI.UP ? (1 - up) * 14 : 0)) };
}
function ringsEpi(t) { const o = []; for (let k = 0; k < 6; k++) { const ts = Math.floor(t / .9) * .9 - k * .9; o.push([ts, RX - 20, RZ, .4]); } o.push([EPI.DIVE + .4, RX, RZ, .9], [EPI.UP, RX, RZ, .9]); return o; }
function camEpi(t) {
  const wide = { x: RX - 60, y: -200, zoom: 1.0, ty: -80 }, duck = fr(RX, RZ, 2.6, -14, 20, -30);
  if (t < 330.0) return camKeys(t, [[EPI.A, { ...wide, x: RX - 500 }], [330.0, wide]]);
  if (t < 334.0) return fr(RX - 60, 600, 1.7, -40, 40);
  if (t < 343.0) return t < 336.4 ? wide : fr(RX + 60, 640, 1.8, -35, 40);
  return camKeys(t, [[343.0, duck], [EPI.END, push(duck, 1.5)]]);
}
function sceneEpi(t) {
  SOL.on = 0; camSet(camEpi(t)); fill('#cfe0d8');
  const I = ivanEpi(t);
  if (I) put(I.z, () => { pxShadow('ivan', I.x, I.z, 0); pxDraw('ivan', I.f, I.x, 0, I.z, { flip: I.flip }); posMark('ivan', I.x, 0, I.z, 63); });
  const B = teoEpi(t); if (!B.hide) posMark('teo', B.x, 0, B.z, 96);
  const D = duckEpi(t, 0); posMark('ramiro', D.x, 0, D.z, 30);
  drawParque(t, { teo: teoEpi, duck: duckEpi, rings: ringsEpi });
  postFx(t, { tone: [246, 252, 236], vig: .55 });
}
