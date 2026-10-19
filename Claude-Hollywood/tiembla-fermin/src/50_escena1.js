/* =====================================================================
   ESCENA 1 · CASA DE FERMÍN (0:00–0:56) y ESCENA 2 · LA MANSIÓN ULLOA (0:56–1:58)
   ===================================================================== */
const S1 = { END: 56.5 }, S2 = { A: 56.5, END: 118 };
/* ---------- escena 1 ---------- */
const S1_TV = [[8, 12.6, 'movie'], [21, 26, 'letter'], [30, 41.5, 'ad'], [46.8, 48, 'letter']];
const s1Insert = t => { for (const [a, b, k] of S1_TV) if (t >= a && t < b) return k; return null; };
function ferS1(t) {
  const blink = (t * .37) % 1 < .05;
  if (t < 12.6) return { x: 0, z: 448, y: 44, crop: 999, f: { blink, worry: true }, fear: .3, blanket: 1 };
  if (t < 17.2) { const u = seg(t, 12.6, 12.9), d = 1 - seg(t, 16.4, 17.2); return { x: 0, z: 448, y: 44 + hop(seg(t, 12.6, 13.1), 30), crop: lerp(23, 5, u * d + (1 - d) * 0), f: { wide: true, mouthO: t < 13.6, melt: true }, fear: 1, blanket: 1 }; }
  if (t < 48.4) { const big = t > 41.5 && t < 47; return { x: 0, z: 448, y: 44, f: { wide: big || t < 19, mouthO: t > 42 && t < 43.2, worry: !big, blink: !big && blink, sweat: big }, fear: big ? 1 : .4, blanket: 1 }; }
  if (t < 49.4) { const u = seg(t, 48.4, 49.4); return { x: lerp(0, -175, u), z: lerp(448, 440, u), y: lerp(44, 56, u) + hop(u, 36), f: { wide: true, legL: 2, legR: 2 }, fear: .2, flip: true }; }
  return { x: -175, z: 440, y: 56, f: { arms: 'phone', worry: true, flat: t > 52.2, blink }, fear: .8, flip: true };
}
function camS1(t) {
  const F = (d, o = {}) => encuadre(o.x ?? 0, 448, d, { ys: -100, sy: 40, cy: -130, ...o });
  if (t < 8) return camKeys(t, [[0, { x: 0, y: -150, z: -150, zoom: 1.12, ty: 50 }], [8, { x: 0, y: -132, z: -40, zoom: 1.45, ty: 64 }]]);
  if (t < 20) return camKeys(t, [[12.6, F(360, { x: 10 })], [20, F(310, { x: 20 })]]);
  if (t < 30) return camKeys(t, [[26, F(300)], [30, F(270)]]);
  if (t < 48) return camKeys(t, [[41.5, F(320)], [46.8, F(240, { sy: 30 })]]);
  return camKeys(t, [[48, encuadre(-90, 444, 520, { ys: -100, sy: 60, cy: -140 })], [53.4, encuadre(-150, 440, 380, { ys: -110, sy: 50, cy: -140 })]]);
}
function scene1(t) {
  const ins = s1Insert(t);
  if (ins === 'movie') return tvInsert(t, (g, w, h, tt) => showMovie(g, w, h, tt, { door: seg(t, 8.5, 11), flash: t > 11.55 && t < 11.75 ? 1 : 0, face: t > 11.6 ? 1 : 0, title: t < 9.5 }));
  if (ins === 'letter') return letterInsert(t, t < 30 ? eio(seg(t, 21, 21.6)) : 1);
  if (ins === 'ad') return tvInsert(t, (g, w, h, tt) => showAd(g, w, h, tt, seg(t, 30.2, 40)));
  if (t >= 53.4) { black(); const f = flashAt(t, [53.45]); if (f > 0) fadeTo('rgba(230,236,255,1)', f); bigWord('¡PUM!', t, 53.45, 56.5, '#ffe08a', { size: 26 }); return; }
  const B = ferS1(t), tvFl = .55 + .3 * N2(t * 4, 2) + (t > 11.6 && t < 13 ? .6 : 0);
  salaShot(t, 'casa', camS1(t), { night: .9, moon: false, room: { tv: tvFl, tvCol: t > 30 && t < 42 ? '255,140,200' : '140,180,255', phoneUp: t > 49.4,
    onSofa: () => { if (B.blanket) { const x = B.x + trem(t, B.fear), hp = PJ(0, -88, B.z - 6), hs = PS(B.z - 6); ctx.fillStyle = 'rgb(22,10,14)'; ctx.beginPath(); ctx.ellipse(hp[0], hp[1], 22 * hs, 11 * hs, 0, 0, TAU); ctx.fill(); pxDraw('fermin', B.f, x, B.y, B.z, { crop: B.crop }); bill(KX.blanket, 0, -42, B.z - 6, { k: .8 }); } } },
    cast: () => { if (!B.blanket) ferPut(t, B); } });
}
/* ---------- escena 2: la colina ---------- */
const S2_FLASH = [60.2, 66.0, 88.6, 115.55];
function ferS2(t) {
  const P = [[74, -760, -2060], [80.5, -170, -2010], [99.5, -170, -2010], [101.5, -60, -1900], [102.6, 0, -1780], [108.5, 0, -300], [110.5, 0, -40, 80], [112.5, 0, -40, 80], [114.6, 0, 140, 80]], R = route(t, P);
  if (t < 74 || t > 114.6) return { hide: true };
  const scared = t > 88 && t < 92;
  return { x: R.x, z: R.z, y: R.y, f: { ...(R.moving ? legs(t) : {}), arms: 'torch', wide: scared || t > 110.5, worry: !scared, blink: (t * .4) % 1 < .05, mouthO: scared && t < 90, back: t > 100.5 && t < 114.6 }, fear: R.moving ? .25 : .8, flip: R.dir < 0, back: t > 100.5 };
}
const sevS2 = t => ({ x: -40 + 110 * eio(seg(t, 98.6, 99.6)), z: -2000, y: 0, f: { umbrella: true, lantern: t < 96, happy: (t > 77.4 && t < 79.5) || (t > 94.5 && t < 96.5), card: t > 96.2 && t < 98.6, blink: (t * .3) % 1 < .05, wide: t > 81 && t < 82 } });
function camS2(t) {
  const two = d => encuadre(-105, -2005, d, { ys: -60, sy: 130, cy: -170 }), follow = tt => { const B = ferS2(tt); return encuadre(B.x * .5, B.z, 640, { ys: -60, sy: 190, cy: -270 }); };
  if (t < 80.5) return camKeys(t, [[56.5, { x: 0, y: -1480, z: -1100, zoom: 1.3, ty: 50 }], [62, { x: -200, y: -1150, z: -1500, zoom: 1.08, ty: 40 }], [68.5, { x: -650, y: -720, z: -1350, zoom: 1.0, ty: 10 }], [73.5, encuadre(-380, -2020, 900, { ys: -60, sy: 170, cy: -220 })], [80.5, two(470)]]);
  if (t < 99.5) return camKeys(t, [[80.5, two(470)], [99.5, two(400)]]);
  if (t < 101.5) return camKeys(t, [[99.5, two(400)], [101.5, follow(101.5)]]);
  if (t < 109.5) return follow(t);
  return camKeys(t, [[109.5, follow(109.5)], [111, encuadre(0, -40, 560, { ys: -135, sy: 120, cy: -230 })], [117, encuadre(0, -40, 430, { ys: -135, sy: 110, cy: -220 })]]);
}
function extRoomsNight(t, o = {}) {
  return {
    bib: { fire: 1, evaristo: () => pxDraw('evaristo', { ph: Math.floor(t * 4) % 4, blink: (t * .3) % 1 < .05 }, BIB.chair.x, 50, BIB.chair.z - 10) },
    gal: { cast: () => { const u = ((t - 58) / 9) % 1; if (u > 0 && u < .8) { put(240, () => pxDraw('pituca', { ph: Math.floor(t * 6) % 4, laugh: true }, lerp(-500, 500, u / .8), 50, 240)); ghostGlow(lerp(-500, 500, u / .8), -110, 240, 1); } } },
    com: { candles: .8 }, alc: { rock: Math.sin(t * 1.6) * .14 }, mus: {},
    ...o,
  };
}
function scene2(t) {
  const fl = flashAt(t, S2_FLASH), B = ferS2(t), S = sevS2(t), door = t < 111 ? 0 : t < 115.5 ? eio(seg(t, 111, 112.4)) * .9 : Math.max(0, .9 * (1 - seg(t, 115.4, 115.6)));
  const hh = t < 116.4 ? [23, 58 + Math.floor(seg(t, 56.5, 116.4) * 2)] : [0, 0];
  camSet(camS2(t)); black();
  drawMansionExt(t, { time: hh, flash: fl, doorOpen: door, night: .84, rooms: extRoomsNight(t),
    cast: () => { put(S.z, () => { pxShadow('severino', S.x, S.z); pxDraw('severino', S.f, S.x, 0, S.z); }); const L = PJ(S.x + 46, -70, S.z); if (S.f.lantern) { noxCircle(L[0], L[1], 160 * PS(S.z), .8, .2); LGT(L[0], L[1], 150 * PS(S.z), '255,200,120', .5); }
      if (!B.hide) { ferPut(t, B); const C = ferTorch(B, [B.back ? 0 : B.flip ? -.9 : .9, B.back ? -.12 : .05], [{ t: 'h', y: 0, x0: -3000, x1: 3000, z0: -3000, z1: 0 }, { t: 'vz', z: 0, x0: -1650, x1: 1650, y0: -1000, y1: 0 }]); torchLight(C); } } });
  postFx(t, { tone: [206, 210, 236], vig: .76 });
}
