/* =====================================================================
   ESCENA 3 · EL VESTÍBULO (1:58–2:45) · ESCENA 4 · LA BIBLIOTECA (2:45–3:35) · ESCENA 5 · LA GALERÍA (3:35–4:22)
   ===================================================================== */
const S3 = { A: 118, END: 163 }, S4 = { A: 165, END: 213 }, S5 = { A: 215, END: 262 };
/* apunta la linterna desde la mano de B hacia un punto (x, y, z) */
function aimAt(B, x, y, z) { const s = B.flip ? -1 : 1, o = [B.x + s * 56, -(B.y || 0) - 37, B.z], dx = x - o[0], dy = y - o[1], dz = z - o[2], d = Math.hypot(dx, dz) || 1; return [Math.atan2(dx, dz), dy / d]; }
/* ---------- escena 3 ---------- */
const S3_FLASH = [126.2, 140.5];
function ferS3(t) {
  const P = [[118, 0, 30], [121, 0, 30], [128, 40, 200], [150.4, 40, 200], [153.6, -420, 250], [155, -560, 250]], R = route(t, P);
  if (t > 154.9) return { hide: true };
  const scream = t > 148.8 && t < 150.6, run = t > 150.4;
  return { x: R.x, z: R.z, f: { ...(R.moving ? legs(t, run ? 1.8 : 1) : {}), arms: scream ? 'up' : 'torch', back: R.moving && t < 128.5, wide: t > 137 || scream, mouthO: scream, melt: scream, worry: true, sweat: t > 141, blink: (t * .4) % 1 < .05 && t < 137 }, fear: scream ? 1.6 : t > 137 ? 1 : .35, flip: run, y: scream ? hop(seg(t, 148.8, 149.4), 40) : 0 };
}
function rosS3(t) {
  if (t < 137 || t > 158.6) return { hide: true };
  const R = route(t, [[137, 40, 960, 440], [139, 0, 900, 440], [143, 0, 660, 220], [146.5, 0, 600, 220], [149, 0, 300, 30], [151, 0, 260, 20], [157, -390, 250, 20]]);
  return { x: R.x, z: R.z, y: R.y, a: seg(t, 137, 138.6) * (1 - seg(t, 156.6, 158.6)), f: { mouthO: t > 137.5 && t < 144.5 && Math.floor(t * 3) % 2 === 0, angry: t > 145 && t < 151, arms: t > 145 && t < 148 ? 'up' : undefined }, flip: t > 151, seed: 1 };
}
function camS3(t) {
  const hall = (x, d, o = {}) => encuadre(x, 200, d, { ys: -55, sy: 250, cy: -260, ...o });
  if (t < 128) { const B = ferS3(Math.max(t, 118)); return encuadre(B.x, B.z, 400, { ys: -55, sy: 200, cy: -180 }); }
  if (t < 137) return camKeys(t, [[128, hall(20, 640)], [137, hall(20, 610)]]);
  if (t < 148.8) return camKeys(t, [[137, hall(20, 640, { sy: 310, cy: -330, zoom: .95 })], [148.8, hall(20, 600, { sy: 300, cy: -320, zoom: .95 })]]);
  if (t < 150.4) return encuadre(40, 200, 190, { ys: -60, sy: 40, cy: -80 });
  return camKeys(t, [[150.4, hall(-150, 660, { sy: 240, cy: -240 })], [163, hall(-120, 620, { sy: 240, cy: -240 })]]);
}
function scene3(t) {
  const B = ferS3(t), G = rosS3(t), fl = flashAt(t, S3_FLASH), on = t > 119.6;
  let aim = null; if (on && !B.hide && t < 150.4) { if (t < 128) aim = [Math.sin(t * .8) * .45, -.06]; else if (t < 137) aim = [Math.sin((t - 128) * .5) * .62, -.1 + Math.sin(t * .7) * .06]; else if (!G.hide) { aim = aimAt(B, G.x, -G.y - 60, G.z); } }
  salaShot(t, 'ves', camS3(t), { flash: fl, night: on ? .9 : .985, moonK: .7, room: { time: [0, Math.floor(seg(t, 118, 160) * 2)], look: [B.x ?? 0, -40], doorL: t > 151.8 && t < 156.5 ? eio(seg(t, 151.8, 152.6)) * 1.1 : 0, chandSwing: Math.sin(t * .9) * (.02 + .05 * seg(t, 148.8, 150)) },
    cast: () => { ferPut(t, B); ghostPut(t, 'rosaura', G); }, torch: on && aim ? [B, aim] : null });
}
/* ---------- escena 4 ---------- */
function ferS4(t) {
  if (t < 165.3) return { hide: true };
  const P = [[165.3, 580, 250], [169.4, -470, 540], [186.5, -470, 560], [188, -300, 520], [189.5, -380, 540], [205, -380, 540], [211, 560, 250], [212.6, 640, 250]], R = route(t, P);
  if (t > 169.4 && t < 186.5) return { hide: true };
  if (t > 212.5) return { hide: true };
  const sheet = t > 188 && t < 199, boo = t > 189.5 && t < 191.8;
  return { x: R.x, z: R.z, y: t > 188.6 && t < 189.6 ? hop(seg(t, 188.6, 189.6), 50) : 0, f: { ...(R.moving ? legs(t, t < 170 ? 1.8 : 1) : {}), sheet, arms: boo ? 'up' : sheet ? undefined : 'torch', ph: Math.floor(t * 6) % 3, happy: t > 200.5 && t < 205, wide: t > 196 && t < 200.5, blink: (t * .4) % 1 < .05 }, fear: t < 170 ? .4 : t > 196 && t < 200 ? .6 : .15, flip: R.dir < 0 || (t > 189.5 && t < 205) };
}
function evaS4(t) {
  if (t > 194.6) return { hide: true };
  const R = route(t, [[180.6, 190, 680, 46], [181.4, 170, 660, 60], [187.4, -360, 560, 30], [189.5, -360, 560, 30], [190.2, -300, 560, 40], [192, -300, 560, 40], [194.5, -800, 480, 60]]);
  const scared = t > 189.5;
  return { x: R.x, z: R.z, y: R.y, a: 1 - seg(t, 193.2, 194.5), flip: t > 181 && t < 189.5 || t > 192, f: { wide: scared, mouthO: scared && t < 193, blink: !scared && (t * .3) % 1 < .05 }, seed: 2, seated: t < 180.6 };
}
function camS4(t) {
  const wide = { x: -60, y: -180, z: -320, zoom: .92, ty: 40 };
  return camKeys(t, [[165, wide], [180.5, { ...wide, z: -300, zoom: .95 }], [181, encuadre(-240, 610, 540, { ys: -80, sy: 130, cy: -170, cut: true })], [188, encuadre(-300, 590, 500, { ys: -80, sy: 130, cy: -170 })],
    [188.01, encuadre(-330, 545, 450, { ys: -70, sy: 120, cy: -150, cut: true })], [196, encuadre(-330, 545, 430, { ys: -70, sy: 120, cy: -150 })], [196.01, encuadre(-380, 540, 190, { ys: -55, sy: 90, cy: -120, zoom: .6, cut: true })], [205, encuadre(-380, 540, 180, { ys: -55, sy: 90, cy: -120, zoom: .6 })], [205.2, { ...wide, cut: true }], [213, { x: 60, y: -180, z: -280, zoom: 1, ty: 40 }]]);
}
function scene4(t) {
  const B = ferS4(t), E = evaS4(t), shake = t > 170 && t < 186.5 ? (t > 178 && t < 183 ? 1.4 : .5) : 0;
  const aim = B.hide || B.f.sheet ? null : t > 199 && !E.hide ? null : [B.flip ? -1.3 : -1.6, .05];
  salaShot(t, 'bib', camS4(t), { night: .88, room: { door: (t > 165 && t < 166.5) ? 1 - seg(t, 165.8, 166.5) : (t > 210 && t < 213) ? eio(seg(t, 210, 210.8)) : 0, fire: 1, curtainShake: shake, sheetOn: t < 188,
    evaristo: E.seated ? () => { pxDraw('evaristo', { ph: Math.floor(t * 4) % 4, blink: E.f.blink }, BIB.chair.x, 50, BIB.chair.z - 10); const p = PJ(BIB.chair.x, -86, BIB.chair.z - 30), s = PS(BIB.chair.z); ctx.fillStyle = 'rgb(226,218,196)'; ctx.fillRect(p[0] - 20 * s, p[1] - 14 * s + Math.sin(t * .8) * s, 40 * s, 26 * s); ctx.fillStyle = 'rgba(40,30,30,.5)'; for (let k = 0; k < 6; k++) ctx.fillRect(p[0] - 17 * s, p[1] - 10 * s + k * 3.6 * s, 34 * s, .8 * s); } : null },
    cast: () => { ferPut(t, B); if (!E.seated) ghostPut(t, 'evaristo', E); if (t > 189.7 && t < 192.5) { const u = seg(t, 189.7, 191), p = [E.x + 16 + u * 40, -E.y - 70 + hop(u, -40) + u * u * 80]; put(E.z - 2, () => { const q = PJ(p[0], p[1], E.z), s = PS(E.z); ctx.strokeStyle = 'rgb(230,190,80)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.arc(q[0], q[1], 5 * s, 0, TAU); ctx.stroke(); }); } },
    torch: aim ? [B, aim] : null,
    after: () => bigWord('¡BUUU!', t, 189.5, 191.4, '#fff', { size: 34, dx: -.18 }) });
}
/* ---------- escena 5 ---------- */
const S5_MARBLES = [[226, 600, 300, [120, 180, 240]], [226.6, 620, 240, [240, 120, 120]], [227.3, 600, 330, [120, 220, 140]], [228, 640, 280, [240, 210, 100]]];
function ferS5(t) {
  if (t < 215.4) return { hide: true };
  const P = [[215.4, -650, 270], [216.4, -600, 270], [225, -150, 270], [235.4, -150, 270], [237.5, 440, 390], [237.8, 470, 450]], R = route(t, P);
  if (t > 237.8 && t < 246.9) return { hide: true };
  if (t >= 246.9) { const R2 = route(t, [[246.9, 440, 360], [256.5, 440, 360], [261, 680, 280]]); return { x: R2.x, z: R2.z, f: { ...(R2.moving ? legs(t) : {}), arms: t < 256.5 ? 'hose' : undefined, happy: t > 252.6, wide: t < 249, sweat: t < 251 }, fear: t < 251 ? .5 : 0, flip: t < 256.5, bag: t > 256.5 ? 1 : 0 }; }
  const run = t > 235.4;
  return { x: R.x, z: R.z, f: { ...(R.moving ? legs(t, run ? 1.8 : .9) : {}), arms: 'torch', wide: t > 225.5, mouthO: t > 234.4 && t < 236, worry: true, blink: (t * .4) % 1 < .05 }, fear: t > 225 ? .9 : .35, flip: false };
}
function pitS5(t) {
  if (t < 229.4 || t > 251.3) return { hide: true };
  const R = route(t, [[229.4, 170, 500, 120], [231, 60, 300, 40], [238, 60, 300, 40], [241, 300, 260, 40], [244.2, 400, 330, 30], [247, 330, 320, 30]]);
  const suck = seg(t, 247.3, 251.2);
  if (suck > 0) { const nx = 380, x = lerp(330, nx, suck * suck), y = lerp(30, 40, suck), k = 1 - .9 * suck * suck; return { x, z: 330, y, a: 1, k, sq: 1 - .5 * suck, f: { wide: true, mouthO: true }, flip: true, suck, seed: 3 }; }
  return { x: R.x, z: R.z, y: R.y, a: seg(t, 229.4, 230.6), f: { laugh: (t > 231 && t < 234) || (t > 240 && t < 243), arms: t > 245.4 && t < 247 ? 'up' : undefined, mouthO: t > 245.6 && t < 246.8 }, flip: R.dir < 0, seed: 3 };
}
function camS5(t) {
  const B = ferS5(t), fx = B.hide ? 420 : B.x;
  if (t < 229) return { x: clamp(fx + 120, -330, 330), y: -170, z: -260, zoom: 1.0, ty: 50 };
  if (t < 247) return camKeys(t, [[229, { x: 60, y: -180, z: -300, zoom: .96, ty: 50 }], [247, { x: 220, y: -170, z: -260, zoom: 1.05, ty: 50 }]]);
  if (t < 256) return camKeys(t, [[247, encuadre(400, 350, 470, { ys: -60, sy: 120, cy: -150 })], [256, encuadre(420, 350, 430, { ys: -60, sy: 120, cy: -150 })]]);
  return encuadre(clamp(fx, 380, 520), 330, 560, { ys: -60, sy: 170, cy: -180 });
}
function scene5(t) {
  const B = ferS5(t), G = pitS5(t), ward = t < 236.4 ? 0 : t < 238.4 ? eio(seg(t, 236.4, 237.2)) * (1 - seg(t, 237.9, 238.4)) : t < 244.8 ? 0 : t < 256 ? eio(seg(t, 244.8, 245.6)) : 1 - seg(t, 256, 257);
  const vacOut = t > 246.9;
  const marbles = S5_MARBLES.map(([t0, x0, z, c]) => { const a = Math.max(0, t - t0); return [x0 - Math.min(700, 260 * a - 30 * a * a > 0 ? 260 * a - 24 * a * a : 0), z, c]; }).filter(m => t > 226);
  const aim = B.hide || t > 246.9 ? null : t < 225 ? [Math.sin(t * .6) * .3, -.25] : !G.hide ? aimAt(B, G.x, -G.y - 50, G.z) : [.4, -.05];
  salaShot(t, 'gal', camS5(t), { night: .88, room: { ward, vacIn: !vacOut, look: [B.hide ? 440 : B.x, -40], armorEyes: t > 224 && t < 226 ? 1 : 0, doorL: t > 215 && t < 217 ? 1 - seg(t, 216, 217) : 0, doorR: t > 259.5 ? eio(seg(t, 259.5, 260.4)) : 0, marbles },
    cast: () => { ferPut(t, B);
      if (vacOut) put(372, () => { bill(GX.vac, 500, 0, 372); if (t > 251.2 && t < 256.5) bagDraw(t, 500, -52, 370, 1); const n = PJ(B.x - 70, -38, 360), h = PJ(500 - 30, -28, 372); ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 3 * PS(360)); ctx.beginPath(); ctx.moveTo(...h); ctx.quadraticCurveTo((n[0] + h[0]) / 2, Math.max(n[1], h[1]) + 30 * PS(360), n[0], n[1]); ctx.stroke(); });
      if (!G.hide) { if (G.suck) { for (let k = 3; k >= 1; k--) put(G.z + .2, () => pxDraw('pituca', { ph: 0, ...G.f }, G.x + k * 26 * (1 - G.suck), G.y, G.z, { flip: true, a: .25 / k, k: G.k * (1 + k * .1), sq: G.sq })); put(G.z, () => pxDraw('pituca', { ph: 0, ...G.f }, G.x, G.y, G.z, { flip: true, k: G.k, sq: G.sq })); ghostGlow(G.x, -G.y - 40, G.z, 1); }
        else ghostPut(t, 'pituca', G); }
      /* líneas de succión hacia la boquilla */
      if (t > 247 && t < 251.5) put(300, () => { const n = PJ(B.x - 74, -38, 360); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(.6, 1.2 * PS(360)); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t * 6, r1 = (60 + (t * 300 + k * 40) % 80) * PS(360); ctx.beginPath(); ctx.moveTo(n[0] + Math.cos(a) * r1, n[1] + Math.sin(a) * r1); ctx.lineTo(n[0] + Math.cos(a) * r1 * .35, n[1] + Math.sin(a) * r1 * .35); ctx.stroke(); } }); },
    torch: aim ? [B, aim] : null,
    after: () => bigWord('VRRRRRR', t, 247.2, 251.6, '#ffd0ea', { size: 40, y: .2 }) });
}
