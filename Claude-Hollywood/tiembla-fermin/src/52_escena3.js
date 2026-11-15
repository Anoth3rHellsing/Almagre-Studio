/* =====================================================================
   ESCENA 6 · PERSECUCIÓN (comedor 4:22–4:37, alcoba 4:37–4:52) · ESCENA 7 · EL SALÓN DE MÚSICA (4:52–5:35)
   ESCENA 8 · LA HUIDA (5:35–5:52) · ESCENA 9 · EL SÓTANO (5:52–6:32) · ESCENA 10 · AMANECER (6:32–7:00) · FIN (7:00–7:12)
   ===================================================================== */
const S6 = { A: 262, B: 277, END: 292 }, S7 = { A: 292, END: 335 }, S8 = { A: 335, END: 352 }, S9 = { A: 352, END: 392 }, S10 = { A: 392, END: 420 }, S11 = { A: 420, END: 432 };
/* ---------- escena 6a: el comedor (Fermín corre por la mesa del banquete) ---------- */
const S6_TB = [265.2, 270.2];
function ferS6a(t) {
  if (t < 262.2 || t > 273.2) return { hide: true };
  const R = route(t, [[262.2, -600, 250], [264.4, -460, 470], [265.2, -420, 470, 78], [270.2, 420, 470, 78], [271, 520, 440, 0], [273.2, 600, 120]]);
  const y = t < 264.4 ? 0 : t < 265.2 ? lerp(0, 78, seg(t, 264.4, 265.2)) + hop(seg(t, 264.4, 265.2), 40) : t < 270.2 ? 78 : t < 271 ? lerp(78, 0, seg(t, 270.2, 271)) + hop(seg(t, 270.2, 271), 40) : 0;
  return { x: R.x, z: R.z, y, f: { ...legs(t, 2), wide: true, mouthO: t > 268 && t < 269.5, sweat: true }, fear: .3, bag: 1 };
}
const tablePass = x => x < -420 || x > 420 ? null : S6_TB[0] + (x + 420) / 840 * (S6_TB[1] - S6_TB[0]);
function ghostsS6a(t) {
  const R = route(t, [[263.6, -600, 250, 30], [268, -200, 300, 60], [273.5, 420, 200, 60]]), E = route(t, [[264.2, -600, 320, 40], [270, 0, 340, 90], [274.5, 470, 150, 60]]);
  return [t < 263.6 ? { hide: true } : { x: R.x, z: R.z, y: R.y, a: seg(t, 263.6, 264.4), f: { angry: true, arms: t > 265.4 && t < 267 ? 'up' : undefined, mouthO: t > 265.5 && t < 267 }, seed: 1 },
    t < 264.2 ? { hide: true } : { x: E.x, z: E.z, y: E.y, a: seg(t, 264.2, 265), f: { angry: true, mouthO: t > 268.8 && t < 270.2 }, seed: 2 }];
}
function scene6a(t) {
  const B = ferS6a(t), [Ro, Ev] = ghostsS6a(t), cx = B.hide ? 300 : B.x;
  salaShot(t, 'com', { x: clamp(cx * .6, -250, 250), y: -210, z: -330, zoom: .98, ty: 40 }, { night: .86, room: { candles: .9, pass: tablePass, door: t > 262 && t < 263.6 ? 1 - seg(t, 263, 263.6) : 0 },
    cast: () => { ferPut(t, B, { dz: B.y > 40 ? -60 : 0 }); ghostPut(t, 'rosaura', Ro); ghostPut(t, 'evaristo', Ev); } });
}
/* ---------- escena 6b: la alcoba (debajo de la cama con dosel) ---------- */
function ferS6b(t) {
  if (t < 277.3 || t > 279.6) return { hide: true };
  const R = route(t, [[277.3, -350, 290], [279.2, -60, 500], [279.6, -40, 540]]);
  return { x: R.x, z: R.z, y: t > 279.2 ? -hop(seg(t, 279.2, 279.6), 10) : 0, f: { ...legs(t, 2), wide: true, mouthO: true }, fear: .4, bag: 1, rot: t > 279.2 ? .6 : 0 };
}
function ghostsS6b(t) {
  const R = route(t, [[280.6, -360, 300, 40], [284, -120, 380, 60], [287, 120, 300, 40], [290, 420, 280, 40]]), E = route(t, [[281.2, -360, 420, 50], [284.5, 60, 460, 80], [287.5, 200, 380, 60], [290.4, 440, 360, 60]]);
  const a = k => seg(t, k, k + .8) * (1 - seg(t, 288.8, 290.4));
  return [t < 280.6 ? { hide: true } : { x: R.x, z: R.z, y: R.y, a: a(280.6), f: { angry: t < 286, mouthO: t > 286.6 && t < 288 }, flip: R.dir < 0, seed: 1 },
    t < 281.2 ? { hide: true } : { x: E.x, z: E.z, y: E.y, a: a(281.2), f: { angry: true, mouthO: t > 283 && t < 285 }, flip: E.dir < 0, seed: 2 }];
}
function scene6b(t) {
  const B = ferS6b(t), [Ro, Ev] = ghostsS6b(t);
  salaShot(t, 'alc', camKeys(t, [[277, { x: -60, y: -150, z: -220, zoom: 1.02, ty: 60 }], [292, { x: 20, y: -130, z: -150, zoom: 1.12, ty: 66 }]]), { night: .88, room: { door: t > 277 && t < 278.6 ? 1 - seg(t, 278, 278.6) : 0,
      under: () => { if (t < 279.6) return; const p = PJ(-30, -4, ALC.bed.z0 - 3), s = PS(ALC.bed.z0); noxCircle(p[0], p[1], 90 * s, .45, .2); LGF(p[0], p[1], 90 * s, '255,140,200', .14); } },
    cast: () => { ferPut(t, B); ghostPut(t, 'rosaura', Ro); ghostPut(t, 'evaristo', Ev);
      if (t > 290.6) put(ALC.bed.z0 - 4, () => { const p = PJ(-30, -6, ALC.bed.z0 - 4), s = Math.max(1, Math.round(3.3 * PS(ALC.bed.z0) * U)), bl = (t * .7) % 1 < .08; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const q = toPx(p); for (const dx of [-5, 3]) { ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(q[0] + dx * s), Math.round(q[1] - 2 * s), 2 * s, bl ? s * .4 : 2 * s); ctx.fillStyle = '#000'; if (!bl) ctx.fillRect(Math.round(q[0] + (dx + 1) * s), Math.round(q[1] - s), s, s); } ctx.restore(); T0(); }); } });
}
/* ---------- escena 7: el salón de música ---------- */
const BENCH = { x0: -42, x1: 42, z0: 352, z1: 384, top: -46 };
function ferS7(t) {
  if (t < 292.5 || t > 329.2) return { hide: true };
  if (t < 297.6) { const R = route(t, [[292.5, 600, 630], [297.6, 30, 360]]); return { x: R.x, z: R.z, f: { ...legs(t, .8), tired: true, flat: true }, fear: .1, flip: true, bag: 1 }; }
  if (t < 298.3) { const u = seg(t, 297.6, 298.3); return { x: lerp(30, 0, u), z: 368, y: 46 * u + hop(u, 30), f: { legL: 2, legR: 2, tired: true } }; }
  if (t < 323.5) { const scared = t > 312.4, play = t > 309.2 && t < 309.8; return { x: 0, z: 368, y: 46 + (play ? 4 : 0), f: { tired: t < 304, flat: t < 304, wide: scared, worry: !scared && t > 304, sweat: t > 316, melt: t > 318, blink: !scared && (t * .3) % 1 < .06, arms: t > 304.6 && t < 306 ? 'up' : undefined, back: t > 304.5 && t < 311.5 }, fear: t > 318 ? 1.4 : t > 312.4 ? .8 : .1 }; }
  const R = route(t, [[323.5, 0, 368, 46], [324.4, 130, 300, 0], [325.2, 140, 300, 0], [329.2, 600, 640, 0]]);
  return { x: R.x, z: R.z, y: t < 324.4 ? lerp(46, 0, seg(t, 323.5, 324.4)) + hop(seg(t, 323.5, 324.4), 50) : 0, f: { ...(t > 325.2 ? legs(t, 2) : {}), wide: true, mouthO: t < 326.5, melt: true, arms: t < 324.4 ? 'up' : undefined }, fear: .4, bag: t > 325 ? 1 : 0 };
}
function pianoS7(t) {
  const P = { x: 0, z: 430, yaw: 0, lid: 0, sheet: 1 - seg(t, 305, 306.6), eyes: 0 };
  if (t > 312.4) { P.lid = t < 315.5 ? .35 * seg(t, 312.4, 313.2) : t < 317.8 ? .35 : t < 323.4 ? .35 + .65 * seg(t, 317.8, 318.6) : 1; P.eyes = seg(t, 312.6, 313.4); P.angry = t > 317.8; P.teeth = t > 317.8; P.chomp = t > 323.4 && t < 324.2 ? -PI / 2 + (t - 323.4) * 9 : Math.sin(t * 3) * .3 + .6; P.bob = t > 317.8 && t < 323.4 ? Math.sin(t * 9) * 2 : 0; }
  if (t > 325) { const R = route(t, [[325, 0, 430], [326.8, 140, 470], [331, 600, 680]]); P.x = R.x; P.z = R.z; P.yaw = -lerp(0, PI / 2, seg(t, 325, 326.6)); P.gallop = t * 13; P.bob = -Math.abs(Math.sin(t * 6.5)) * 16; P.chomp = Math.sin(t * 7) * 1.4; }
  return P;
}
function scene7(t) {
  const B = ferS7(t), P = pianoS7(t), cam = t < 298 ? camKeys(t, [[292, { x: 200, y: -200, z: -260, zoom: .95, ty: 40 }], [298, { x: 80, y: -190, z: -200, zoom: 1.05, ty: 40 }]]) : t < 312.4 ? camKeys(t, [[298, encuadre(0, 368, 400, { ys: -100, sy: 170, cy: -150 })], [312.4, encuadre(0, 368, 350, { ys: -100, sy: 170, cy: -150 })]]) : t < 323.5 ? camKeys(t, [[312.4, encuadre(0, 368, 380, { ys: -100, sy: 230, cy: -90 })], [323.5, encuadre(0, 368, 320, { ys: -100, sy: 240, cy: -80 })]]) : camKeys(t, [[323.5, { x: 120, y: -200, z: -260, zoom: .95, ty: 40 }], [333, { x: 300, y: -200, z: -260, zoom: .98, ty: 40 }]]);
  const fl = flashAt(t, [323.45]);
  salaShot(t, 'mus', cam, { night: .86, moonK: .85, moonG: .2, flash: fl * .6, room: { piano: P, door: t > 292 && t < 293.6 ? 1 - seg(t, 293, 293.6) : t > 327.5 ? 1.3 : 0 },
    cast: () => { put(BENCH.z0, () => { box3({ x0: BENCH.x0, x1: BENCH.x1, y0: BENCH.top, y1: BENCH.top + 8, z0: BENCH.z0, z1: BENCH.z1 }, { front: [30, 26, 30], top: [60, 30, 40], left: [26, 22, 26], right: [26, 22, 26] }); for (const x of [BENCH.x0 + 4, BENCH.x1 - 10]) box3({ x0: x, x1: x + 6, y0: BENCH.top + 8, y1: 0, z0: BENCH.z0 + 4, z1: BENCH.z0 + 10 }, { front: [26, 22, 26] }); if (t > 298.3 && t < 325) bagDraw(t, -60, -64, BENCH.z0 + 4, 1); });
      ferPut(t, B, { dz: -10 }); },
    after: () => { bigWord('¡CHOMP!', t, 323.5, 325.4, '#ff6a5a', { size: 30 }); bigWord('plink', t, 309.3, 310.6, '#bfe', { size: 90, y: .3 }); } });
}
/* ---------- escena 8: la huida por la escalera del vestíbulo ---------- */
const RAIL_X = VES.sw + 4;
function railY(z) { const F1 = VES.f1, F2 = VES.f2; if (z >= F2.z0) return lerp(-200, VES.gal, (z - F2.z0) / (F2.z1 - F2.z0)) - 92; if (z >= F1.z1) return -292; return lerp(0, -200, (z - F1.z0) / (F1.z1 - F1.z0)) - 92; }
function ferS8(t) {
  if (t < 335.2 || t > 347.2) return { hide: true };
  if (t < 336.6) { const R = route(t, [[335.2, 310, 990], [336.6, 160, 910]]); return { x: R.x, z: R.z, y: 420, f: { ...legs(t, 2), wide: true }, bag: 1, flip: true }; }
  if (t < 340.2) { const u = eio(seg(t, 336.6, 340)), z = lerp(905, 230, u), slope = z > VES.f2.z0 ? .55 : z > VES.f1.z1 ? 0 : .45; return { x: RAIL_X, z, y: -railY(Math.max(VES.f1.z0, z)) + (z < VES.f1.z0 ? hop(seg(z, VES.f1.z0, 150), -30) : 0), f: { wide: true, mouthO: true, arms: 'up' }, rot: slope * .5, bag: 1, noShadow: true }; }
  const R = route(t, [[340.2, 200, 140], [342.6, -300, 230], [346, -370, 960], [347.2, -370, 1080]]);
  return { x: R.x, z: R.z, f: { ...legs(t, 2), wide: true, sweat: true }, fear: .2, bag: 1, flip: R.dir < 0, back: t > 342.6 };
}
function pianoS8(t) {
  if (t < 338) return null;
  if (t < 345) { const R = route(t, [[338, 310, 980], [339.4, 0, 905], [345, 0, 230]]), y = vesFloorY(R.z, 0); return { x: R.x, z: R.z, y, yaw: t < 339.4 ? -PI / 2 : 0, lid: 1, eyes: 1, angry: true, teeth: true, gallop: t * 14, bob: -Math.abs(Math.sin(t * 8)) * 18, chomp: Math.sin(t * 7) * 1.4 }; }
  const R = route(t, [[345, 0, 230], [346, -60, 300], [350, -330, 880]]); return { x: R.x, z: R.z, y: 0, yaw: lerp(0, PI * .92, seg(t, 345, 346.2)), lid: 1, eyes: 1, angry: true, teeth: true, gallop: t * 14, bob: -Math.abs(Math.sin(t * 7)) * 14, chomp: Math.sin(t * 7) * 1.4 };
}
function scene8(t) {
  const B = ferS8(t), P = pianoS8(t), fl = flashAt(t, [338.05, 350.2]);
  salaShot(t, 'ves', camKeys(t, [[335, { x: 120, y: -380, z: -380, zoom: .95, ty: -30 }], [340, { x: 60, y: -300, z: -420, zoom: .9, ty: 0 }], [352, { x: -120, y: -260, z: -420, zoom: .92, ty: 20 }]]), { flash: fl * .5, night: .88,
    room: { time: [5, 35], upR: t > 335 && t < 336.4 ? 1 - seg(t, 335.8, 336.4) : t > 338 ? 1.5 : 0, doorS: t > 345.6 ? eio(seg(t, 345.6, 346.2)) * 1.2 : 0, chandSwing: Math.sin(t * 1.3) * .06, look: [B.x ?? 0, -40] },
    cast: () => { ferPut(t, B); if (P) put(P.z + 130, () => drawPiano(t, P)); },
    torch: null });
  bigWord('¡CRASH!', t, 350.1, 351.9, '#ffd08a', { size: 34 });
}
/* ---------- escena 9: el sótano ---------- */
const SL9 = [371.5, 374.3, .32];   // cámara lenta del salto
const phys9 = t => t < SL9[0] ? t : t < SL9[1] ? SL9[0] + (t - SL9[0]) * SL9[2] : SL9[0] + (SL9[1] - SL9[0]) * SL9[2] + (t - SL9[1]);
const slow9 = t => sm((t - SL9[0]) / .3) * (1 - sm((t - SL9[1] + .3) / .3));
const JUMP = { t0: 371.5, d: .9 };   // en tiempo físico
function ferS9(t) {
  const p = phys9(t);
  if (t < 352.6) return { hide: true };
  if (t < 356) { const u = seg(t, 352.6, 356), x = lerp(-750, -380, u), i = Math.min(6, Math.max(-1, Math.floor((x + 700) / 50))); return { x, z: 930, y: i < 0 ? 140 : 140 - (i + 1) * 20, f: { ...legs(t, 2), wide: true }, bag: 1 }; }
  if (p < JUMP.t0) return { x: -380, z: 930, y: 0, f: { wide: t > 364, worry: true, mouthO: t > 364 && t < 365, sweat: t > 364, blink: (t * .4) % 1 < .05 }, fear: t > 364 ? 1.2 : .6, bag: 1, flip: t > 364 && t < 371 };
  const u = (p - JUMP.t0) / JUMP.d;
  if (u < 1) return { x: lerp(-380, -150, u), z: lerp(930, 760, u), y: hop(u, 110) - u * 50, f: { wide: true, mouthO: true, arms: 'up', legL: 2, legR: 2 }, rot: u * .8, bag: 1, noShadow: true };
  if (t < 383.5) return { hide: true };
  const R = route(t, [[383.5, -150, 720], [386.8, -150, 720], [390, 400, 880], [390.2, 400, 880]]);
  if (t < 390.2) return { x: R.x + Math.sin(t * 3) * 3, z: R.z, y: -42 + Math.sin(t * 2.4) * 3, swim: true, cropBelow: 42, f: { wet: true, wide: t < 387, worry: t > 387 }, bag: 1 };
  const c = seg(t, 390.2, 391.4); return { x: 420, z: 900, y: lerp(-40, 190, c) + hop((c * 3) % 1, 20), f: { wet: true, legL: 2, legR: 2, arms: 'up' }, bag: 1, hide: t > 392 };
}
function pianoS9(t) {
  const p = phys9(t); if (t < 364) return null;
  const base = { yaw: -PI / 2, lid: 1, eyes: 1, angry: true, teeth: true, wet: false };
  if (t < 371) { const u = seg(t, 365, 370.6), x = lerp(-760, -470, u), i = Math.min(6, Math.max(-1, Math.floor((x + 700) / 50))), y = -(i < 0 ? 140 : 140 - (i + 1) * 20); return { ...base, x, z: 930, y: y - Math.abs(Math.sin(t * 5)) * 6, gallop: t * 6, chomp: Math.sin(t * 4) * .8 }; }
  if (p < JUMP.t0 + .2) { const u = seg(t, 371, 371.5); return { ...base, x: lerp(-470, -400, u), z: 930, y: -10 - hop(u, 30), chomp: u < .8 ? 1 : -1.2, gallop: t * 10 }; }
  const q = p - (JUMP.t0 + .2);
  if (q < 2.2) { const u = clamp(q / 1.2); return { ...base, x: lerp(-400, -240, u), z: lerp(930, 860, u), y: u < .5 ? -10 : lerp(-10, 60, (u - .5) * 2), chomp: -1.2, gallop: t * 14 }; }
  const s = clamp((q - 2.2) / 5); return { ...base, x: -240, z: 860, y: lerp(60, 230, sm(s)), lid: lerp(1, .1, s), eyes: 1 - s, wet: true, chomp: 0 };
}
function scene9(t) {
  const B = ferS9(t), P = pianoS9(t), p = phys9(t), dawn = seg(t, 383, 390), sk = slow9(t);
  const splash = [[JUMP.t0 + JUMP.d, -150, 760], [JUMP.t0 + .2 + 1.6, -240, 860]];
  const rings = []; for (const [tp, x, z] of splash) { const tr = tp <= SL9[0] ? tp : tp < SL9[0] + (SL9[1] - SL9[0]) * SL9[2] ? SL9[0] + (tp - SL9[0]) / SL9[2] : tp - (SL9[0] + (SL9[1] - SL9[0]) * SL9[2]) + SL9[1]; rings.push([tr, x, z, .7], [tr + .4, x, z, .5]); }
  if (t > 383.5 && t < 390) rings.push([t - ((t * 1.5) % 1), B.x ?? 0, B.z ?? 720, .4]);
  const swim = tt => { const F = ferS9(tt); return encuadre(clamp(F.x ?? 0, -150, 380) * .85, 800, 620, { ys: 0, sy: 160, cy: -210 }); };
  const cam = t < 364 ? camKeys(t, [[352, encuadre(-520, 930, 560, { ys: -100, sy: 140, cy: -210 })], [364, encuadre(-400, 930, 500, { ys: -55, sy: 150, cy: -200 })]]) : t < 371.4 ? camKeys(t, [[364, encuadre(-480, 920, 780, { ys: -80, sy: 160, cy: -260 })], [371.4, encuadre(-400, 920, 680, { ys: -80, sy: 160, cy: -240 })]]) : t < 383 ? camKeys(t, [[371.4, encuadre(-280, 860, 580, { ys: -80, sy: 110, cy: -200 })], [376, encuadre(-250, 850, 600, { ys: -60, sy: 140, cy: -200 })], [383, encuadre(-200, 820, 640, { ys: -40, sy: 160, cy: -210 })]]) : t < 390 ? camKeys(t, [[383, encuadre(-200, 820, 640, { ys: -40, sy: 160, cy: -210 })], [386.8, swim(386.8)], [390, swim(390)]]) : camKeys(t, [[390, swim(390)], [392, encuadre(400, 900, 520, { ys: -220, sy: 80, cy: -260 })]]);
  salaShot(t, 'sot', cam, { night: .82 - .25 * dawn, flash: flashAt(t, [364.05]) * .5, room: { door: t > 352 && t < 353 ? eio(seg(t, 352, 352.6)) * 1.3 : t > 364 ? 1.7 : 0, dawn, grate: seg(t, 391.2, 392), rings,
      objects: (tt, mirror) => { if (P && !mirror) put(P.z + 130, () => { const wl = PJ(P.x, 0, P.z)[1]; ctx.save(); if (P.y > 0) { ctx.beginPath(); ctx.rect(-SW, -600, SW * 2, wl + 600); ctx.clip(); } drawPiano(t, P); ctx.restore(); }); } },
    cast: () => { if (!B.hide) { if (B.swim) put(B.z, () => { const c = elencoCanvas('fermin', B.f), cut = Math.round(B.cropBelow / 3.3); pxDraw('fermin', B.f, B.x, B.y, B.z, { crop: c.height - cut }); if (B.bag) bagDraw(t, B.x + 30, -10, B.z - 4, 1); }); else ferPut(t, B); }
      /* gotas del chapuzón (sin estado, en tiempo físico) */
      for (const [tp, x, z] of splash) { const a = p - tp; if (a < 0 || a > 1.6) continue; put(z - 5, () => { const s = PS(z); for (let i = 0; i < 60; i++) { const an = -PI / 2 + (hsh(i, 3) - .5) * 2.4, v = 160 + hsh(i, 4) * 260, xx = x + Math.cos(an) * v * a * .6, yy = -(Math.sin(-an) * v * a - 400 * a * a); if (yy > 0) continue; const q = PJ(xx, yy, z + (hsh(i, 5) - .5) * 80); ctx.fillStyle = `rgba(200,230,240,${.8 * (1 - a / 1.6)})`; ctx.fillRect(q[0], q[1], 2.4 * s, 3.4 * s); } }); }
      /* burbujas del piano que se hunde */
      if (P && P.wet) put(850, () => { for (let i = 0; i < 14; i++) { const ph = (t * (.6 + hsh(i, 2)) + hsh(i, 1)) % 1; if (t < 377 || (t > 382 && i > 1)) continue; const q = PJ(-240 + (hsh(i, 3) - .5) * 120, -ph * 6, 860 + (hsh(i, 4) - .5) * 80), s = PS(860); ctx.strokeStyle = `rgba(220,240,250,${.6 * (1 - ph)})`; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.ellipse(q[0], q[1], (3 + ph * 6) * s, (1.2 + ph * 2) * s, 0, 0, TAU); ctx.stroke(); } });
      if (dawn > .05) { const V = SOT.vent, c = PJ((V.x0 + V.x1) / 2, (V.y0 + V.y1) / 2, SOT.zb); noxCircle(c[0], c[1], 520 * PS(SOT.zb), .6 * dawn, .2); LGF(c[0], c[1], 400 * PS(SOT.zb), '255,190,150', .25 * dawn); } },
    torch: !B.hide && !B.swim && t < 371.4 && t > 356 ? [B, B.flip ? [-1.2, .1] : [1.3, .02]] : null,
    after: () => { slowVig(sk); bigWord('¡CHOMP!', t, 371.4, 372.4, '#ff6a5a', { size: 32 }); bigWord('¡SPLASH!', t, 373.4, 375, '#bff', { size: 30, y: .3 }); bigWord('plink.', t, 381.4, 383, '#bfe', { size: 90, y: .35 }); } });
}
/* ---------- escena 10: amanecer ---------- */
function ferS10(t) {
  if (t < 393.4 || t > 406.4) return { hide: true };
  if (t < 394.2) { const u = seg(t, 393.4, 394.2); return { x: -600, z: -20 - u * 50, y: hop(u, 50), f: { wet: true, wide: true, legL: 2, legR: 2 }, bag: 1 }; }
  if (t < 399.8) return { x: -600, z: -70, f: { wet: true, wide: t > 397, worry: t < 397, blink: (t * .4) % 1 < .05, sweat: true }, fear: t > 395 && t < 396.6 ? 2.4 : .5, bag: 1 };
  const R = route(t, [[399.8, -600, -70], [403.6, 90, -1820], [406.4, 20, -2480]]);
  return { x: R.x, z: R.z, f: { ...legs(t, 2.4), wet: true, mouthO: true, wide: true, melt: true, arms: 'up' }, fear: .4, bag: 1, flip: false };
}
const sevS10 = t => ({ x: -40, z: -2000, f: { card: true, happy: t > 397 && t < 401, wide: t > 403.6 && t < 406.6, mouthO: t > 401.5 && t < 404, blink: (t * .3) % 1 < .05 } });
/* el amanecer por las ventanas. PELI_OPT (opcional, lo define quien reutiliza la película: el juego) deja quitar el piano del sótano
   (pianoSot: false) cuando la historia ya lo sacó del agua; sin PELI_OPT, la película es la de siempre */
function extRoomsDawn(t) {
  const wave = (id, x, z, seed) => () => { put(z, () => pxDraw(id, { ph: Math.floor(t * 4 + seed) % 4, arms: 'wave', laugh: true }, x, 40 + Math.sin(t * 2 + seed) * 6, z)); ghostGlow(x, -100, z, .6); };
  const pitOut = seg(t, 409, 411);
  return { bib: { fire: .5 }, com: { candles: .3 }, alc: {}, mus: { cast: wave('rosaura', -150, 90, 1), piano: { x: 0, z: 430, yaw: 0, lid: 0, sheet: 0 } },
    gal: { cast: () => { wave('evaristo', -150, 90, 2)(); if (pitOut > 0) { put(80, () => pxDraw('pituca', { ph: Math.floor(t * 6) % 4, arms: pitOut > .9 ? 'wave' : undefined, laugh: true }, 150, 40 + pitOut * 30, 80, { k: lerp(.2, 1, pitOut) })); ghostGlow(150, -100, 80, pitOut); } put(90, () => bagDraw(t, 170, -40, 90, 1 - pitOut)); } },
    sot: { objects: (tt, mirror) => { if (!mirror && !(typeof PELI_OPT === 'object' && PELI_OPT && PELI_OPT.pianoSot === false)) put(500, () => { const P = { x: 0, z: 420, y: 150, yaw: .3, lid: .3, eyes: .7, chomp: 0, wet: true, angry: false }; const wl = PJ(0, 0, 420)[1]; ctx.save(); ctx.beginPath(); ctx.rect(-SW, -600, SW * 2, wl + 600); ctx.clip(); drawPiano(t, P); ctx.restore(); }); }, dawn: 1, grate: 1 } };
}
function scene10(t) {
  const B = ferS10(t), S = sevS10(t), hh = [6, 0];
  const cam = camKeys(t, [[392, encuadre(-560, -60, 440, { ys: -55, sy: 120, cy: -170 })], [399.6, encuadre(-520, -60, 470, { ys: -55, sy: 120, cy: -170 })], [400, { x: -260, y: -190, z: -2720, zoom: 1.05, ty: 80, cut: true }], [406.5, { x: -120, y: -200, z: -2680, zoom: 1.08, ty: 80 }], [412, { x: 250, y: -720, z: -1350, zoom: 1.12, ty: 20 }], [420, { x: 0, y: -860, z: -3100, zoom: .86, ty: 40 }]]);
  camSet(cam); black();
  drawMansionExt(t, { time: hh, dawn: 1, rain: 0, night: .5, doorOpen: 0, rooms: extRoomsDawn(t), lamps: 0,
    cast: () => { put(S.z, () => { pxShadow('severino', S.x, S.z); pxDraw('severino', S.f, S.x, 0, S.z); }); ferPut(t, B);
      /* el cheque que revolotea en la mano de Severino */
      if (t > 404) { const p = PJ(S.x + 50 + Math.sin(t * 3) * 6, -60 - Math.sin(t * 2) * 6, S.z - 4), s = PS(S.z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(t * 4) * .3); ctx.fillStyle = 'rgb(236,230,210)'; ctx.fillRect(-18 * s, -8 * s, 36 * s, 16 * s); ctx.fillStyle = 'rgb(120,160,110)'; ctx.fillRect(-14 * s, -3 * s, 20 * s, 3 * s); ctx.restore(); }
      /* la reja del respiradero que salta */
      if (t > 393.3 && t < 395.5) { const u = seg(t, 393.3, 395.5), q = PJ(-600 - 10 + u * 120, -45 + hop(u, -120) + u * u * 90, -20 - u * 60), s = PS(-60); ctx.strokeStyle = 'rgb(26,24,28)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(u * 5); for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 12 * s, -22 * s); ctx.lineTo(k * 12 * s, 22 * s); ctx.stroke(); } ctx.restore(); } } });
  postFx(t, { tone: [255, 236, 222], vig: .6 });
  fadeTo('#000', sm((t - 418.4) / 1.6));
}
/* ---------- fin ---------- */
function endCard(t) {
  black(); const a = t - S11.A, p = Math.max(2, Math.round(H / 200)), g = ctx;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = clamp(a / 1.2);
  const ti = '¡TIEMBLA, FERMÍN!', q = p * 3; pxText(g, ti, Math.round(W / 2 - ti.length * 3 * q), Math.round(H * .16), q, '#ffe08a', { shake: Math.floor(t * 6) });
  const su = 'Una noche en la Mansión Ulloa'; pxText(g, su, Math.round(W / 2 - su.length * 3 * p), Math.round(H * .16 + q * 13), p, '#ccc');
  const cast = [['fermin', {}, 'Fermín'], ['severino', {}, 'Severino'], ['rosaura', { ph: 1 }, 'Rosaura'], ['evaristo', { ph: 2 }, 'Evaristo'], ['pituca', { laugh: true }, 'Pituca']];
  cast.forEach(([id, f, n], i) => { const c = elencoCanvas(id, f), cell = Math.round(H / 200), x = Math.round(W * (.14 + i * .18)), y = Math.round(H * .62); g.imageSmoothingEnabled = false; g.globalAlpha = clamp((a - .8 - i * .25) / .6); g.drawImage(c, x - c.width * cell / 2, y - c.height * cell, c.width * cell, c.height * cell); pxText(g, n, Math.round(x - n.length * 3 * p * .75), y + p * 4, Math.round(p * .75), '#fff'); });
  g.globalAlpha = clamp((a - 3.4) / .8); const L1 = 'El millón sigue esperando en la notaría Mansilla.', L2 = 'Fermín no ha vuelto a por él.'; pxText(g, L1, Math.round(W / 2 - L1.length * 3 * p * .8), Math.round(H * .76), Math.round(p * .8) || 1, '#9cf'); pxText(g, L2, Math.round(W / 2 - L2.length * 3 * p * .8), Math.round(H * .76 + p * 12), Math.round(p * .8) || 1, '#9cf');
  g.globalAlpha = clamp((a - 5.6) / .8); pxText(g, 'FIN', Math.round(W / 2 - 9 * q), Math.round(H * .86), q, '#ff6a5a');
  g.restore(); T0();
}
