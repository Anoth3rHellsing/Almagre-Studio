/* =====================================================================
   LA ÚLTIMA TARDE · PLANOS: cámara, luz y lo que se pinta en cada instante
   ===================================================================== */
const P_LOCAL = (p, alt = glAltura) => { const q = m4.p(HB_STOP.root, p); q[1] = Math.max(q[1], alt(q[0], q[2]) + .3); return q; };
const lobPos = (L, off = [.05, .72, 0]) => m4.p(L.root, off);
const izq = L => n3([L.root[8], 0, L.root[10]]);
const fwd = L => n3([L.root[0], 0, L.root[2]]);
function sobreSuelo(p, alt, h = .25) { p[1] = Math.max(p[1], alt(p[0], p[2]) + h); return p; }

/* ---------- los planos: [desde, función(t, lobos) → {p, at, fov}] ---------- */
const PLANOS = [
  [0, (t, L) => { const z = -15.6, x = GL_SENDA(z) + 1.2; return { p: [x, glAltura(x, z) + .42, z], at: v3.add(lobPos(L.el), [0, .1, 0]), fov: 34 }; }],
  [6.6, (t, L) => { const w = lobPos(L.el), l = izq(L.el), f = fwd(L.el); return { p: sobreSuelo(v3.add(w, v3.add(v3.mul(l, 2.7), v3.add(v3.mul(f, .5 + (t - 6.6) * .05), [0, .2, 0]))), glAltura, .4), at: v3.add(w, v3.mul(f, .35)), fov: 40 }; }],
  [15.4, (t, L) => ({ p: P_LOCAL([2.1 - (t - 15.4) * .05, .9, -.55]), at: v3.add(HB_STOP.tela, [0, .45, 0]), fov: 40 })],
  [19.2, (t, L) => ({ p: P_LOCAL([1.95, 1.15, .55 + (t - 19.2) * .02]), at: P_LOCAL([.45, .3, -.22]), fov: 40 })],
  [29.9, (t, L) => ({ p: P_LOCAL([1.75, 1.0, .62 - (t - 29.9) * .02]), at: P_LOCAL([.38, .18, .22]), fov: 40 })],
  [36.0, (t, L) => ({ p: P_LOCAL([1.55 + (t - 36) * .05, .62 + (t - 36) * .06, .55]), at: v3.add(HB_STOP.tela, [0, .22 + sm((t - 38.6) / 2) * .35, 0]), fov: 34 })],
  [41.0, (t, L) => { const w = lobPos(L.el), f = fwd(L.el), l = izq(L.el); return { p: sobreSuelo(v3.add(w, v3.add(v3.mul(f, -3.1), v3.add(v3.mul(l, 1.2), [0, .75, 0]))), glAltura, .5), at: v3.add(w, v3.mul(f, 2.2)), fov: 44 }; }],
  /* la playa */
  [50.0, (t, L) => ({ p: [lerp(6.4, 5.6, (t - 50) / 7.5), hpAlt(6, 3.6) + 2.5, 3.6], at: [1.4, .3, -9.2], fov: 42 })],
  [57.5, (t, L) => { const w = lobPos(L.el); return { p: sobreSuelo([w[0] + .6, w[1] + .2, w[2] + 2.7], hpAlt, .5), at: [lerp(w[0], 1.0, .3), .45, lerp(w[2], -9.2, .3)], fov: 38 }; }],
  [61.4, (t, L) => ({ p: [1.75, hpAlt(1.75, -6.9) + .78, -6.9], at: [1.3, hpAlt(1.3, -9) + .18, -9.0], fov: 36 })],
  [66.0, (t, L) => ({ p: [.95, hpAlt(.95, -7.5) + .55 - (t - 66) * .01, -7.5 - (t - 66) * .03], at: [1.05, hpAlt(1.05, -9.1) + .26, -9.1], fov: 31 })],
  [73.0, (t, L) => { const h = loboPunto(L.ella, 'HB'); return { p: v3.add(h, [.58 - (t - 73) * .01, .52, .40]), at: v3.add(h, [.12, -.05, -.02]), fov: 26 }; }],
  [77.0, (t, L) => { const h = loboPunto(L.el, 'HB'); return { p: v3.add(h, [-.85, .1, .62]), at: v3.add(h, [-.05, -.02, 0]), fov: 25 }; }],
  [80.0, (t, L) => ({ p: [1.0, hpAlt(1.0, -7.8) + .85, lerp(-7.75, -8.1, (t - 80) / 12)], at: [1.0, hpAlt(1.0, -9.2) + .2, -9.25], fov: 34 })],
  [92.0, (t, L) => { const u = sm((t - 92) / 12); return { p: [lerp(1.6, 1.3, u), lerp(1.0, 2.6, u), lerp(-4.2, -2.4, u)], at: [.7, lerp(.35, .5, u), -16], fov: 44 }; }],
];
function hCam(t, L) { let f = PLANOS[0][1]; for (const [t0, g] of PLANOS) if (t >= t0) f = g; return f(t, L); }

/* ---------- la luz ---------- */
function hLuzBosque(t) {
  const B = GL_BOSQUE_PRE.oscuro, k = sm((t - 43) / 7);                                        /* hacia el borde del bosque, más luz */
  return { ...B, sunC: B.sunC.map(x => x * (1 + .5 * k)), fog: B.fog.map((x, i) => lerp(x, [.16, .13, .11][i], k)), amb: B.amb.map(x => x * (1.15 + .5 * k)), fogK: lerp(B.fogK, .022, k), rays: .9 };
}
function hLuzPlaya(t) {
  const B = GL_MAR_PRE.atardecer, u = clamp((t - 50) / 54), y = lerp(.075, .006, u);
  return { ...B, sun: [-.1, y, -1], sunC: [lerp(3.2, 3.3, u), lerp(1.65, 1.1, u), lerp(.7, .38, u)], skyB: [lerp(.92, .95, u), lerp(.48, .36, u), lerp(.26, .2, u)], skyA: [lerp(.07, .04, u), lerp(.13, .08, u), lerp(.30, .24, u)], amb: [lerp(.28, .2, u), lerp(.24, .16, u), lerp(.30, .24, u)] };
}

/* ---------- pintar ---------- */
let H_CLAROS = null;
function hDraw(t) {
  const L = hLobos(t), cam = hCam(t, L);
  if (t < HIS.T_BOSQUE) glBosque(t, { preset: hLuzBosque(t), cam, seed: 7, claros: H_CLAROS, extra: (C, U) => hBosqueExtra(t, L, C, U) });
  else glMar(t, { preset: hLuzPlaya(t), cam, playa: HP.playa, olas: .55, islas: 1, rayos: .45, extra: (C, U) => hPlayaExtra(t, L, C, U) });
}
function hBocaCosas(t, boca, pos) {
  const it = [];
  HB_COGE.forEach(([tm, ts], k) => { if (t > tm + .15 && t < ts + .1) for (let i = 0; i < 5; i++) { const a = i * 1.3 + k; it.push([boca[0] + Math.cos(a) * .022, boca[1] - .01 + (i % 2) * .012, boca[2] + Math.sin(a) * .022, .015, 0, 0, i / 5, 0]); } });
  return it;
}
function hBosqueExtra(t, L, C, U) {
  loboDraw(C, U, L.el);
  sombrasDraw(loboSombras(L.el, glAltura, .8), glAltura, U);
  const f = hbTela(t, L.el), pos = telaDraw(f, t, U), boca = loboBoca(L.el);
  utDraw('hojas', utGeo('hoja'), HB_ARB.hojas, U);
  const bayas = HB_ARB.bayas.filter(b => t < b.hasta).map(b => [...b.p, .016, 0, 0, b.tono, 0]).concat(hBocaCosas(t, boca));
  const setas = HB_SETAS.filter(q => t < q.hasta).map((q, i) => [...q.p, .9 * q.esc, i * 1.7, 2, q.tono, 0]);
  HB_COGE_S.forEach(([tm, ts], k) => { if (t > tm + .15 && t < ts + .1) setas.push([boca[0], boca[1] - .04, boca[2], .7, k, 2, .5, 0]); });
  hEnTela(t, f, pos, bayas, setas);
  utDraw('bayas', utGeo('baya'), bayas, U); utDraw('setas', utGeo('seta'), setas, U);
  utDraw('tronco', utGeo('tronco'), [[HB_STOP.tronco[0], HB_STOP.tronco[1] + .14, HB_STOP.tronco[2], 1, HB_STOP.yaw + .25, 3, 0, 0]], U);
}
/* lo que lleva la tela, mientras está abierta */
function hEnTela(t, f, pos, bayas, setas) {
  if (f.g > .32) return;
  for (const [k, u, v, desde, tono] of HB_EN_TELA) { if (t < desde) continue; const p = v3.add(telaEn(pos, u, v), [0, k ? .0 : .014, 0]); if (k === 0) bayas.push([...p, .016, 0, 0, tono, 0]); else setas.push([...p, .62, tono * 6, 2, tono, 0]); }
}
function hPlayaExtra(t, L, C, U) {
  loboDraw(C, U, L.ella); loboDraw(C, U, L.el);
  const ech = kf(t, HP_ECHADO);
  sombrasDraw(loboSombras(L.ella, hpAlt, 1, 1).slice(0, 1).concat(loboSombras(L.el, hpAlt, 1, ech)), hpAlt, U);
  const f = hpTela(t, L.el), pos = telaDraw(f, t, U), bayas = [], setas = [];
  hEnTela(t, f, pos, bayas, setas);
  utDraw('bayas', utGeo('baya'), bayas, U); utDraw('setas', utGeo('seta'), setas, U);
  /* un tronco que trajo el mar */
  utDraw('tronco', utGeo('tronco'), [[-3.4, hpAlt(-3.4, -12.5) + .1, -12.5, .9, .6, 3, 0, 0], [4.2, hpAlt(4.2, -12.2) + .08, -12.2, .7, -.4, 3, 0, 0]], U);
}
