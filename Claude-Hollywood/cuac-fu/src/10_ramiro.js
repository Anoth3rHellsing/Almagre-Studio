/* =====================================================================
   CUAC-FU · RAMIRO EN ALTA Y LOS TRES PATITOS (rig pixel por piezas, solo de este especial)
   El Ramiro de siempre mide 18 píxeles: no le caben una patada alta ni una reverencia. Este se arma por piezas sobre una
   cuadrícula de 60 × 60 (1,1 cm por píxel, unos 50 cm de alto) y se viste igual que el ánade real que es:
     cabeza verde con reflejos, collar blanco, pecho castaño, flancos grises vermiculados, obispillo negro, cola blanca
     con la pluma rizada del macho, espejuelo azul con ribetes blancos en el ala y patas naranjas palmeadas.
   Pose (todo en píxeles de la cuadrícula o radianes; y hacia abajo, mirando a la derecha):
     hx, hy   cadera            tilt   inclinación del cuerpo (+ = hacia delante)
     nx, ny   cabeza desde la cadera     hr  giro de la cabeza
     wn, wf   ala cercana / lejana: null = plegada, o [hombro, codo, mano, abanico] (0 = al frente, −π/2 = arriba)
     ln, lf   pie cercano / lejano desde la cadera [dx, dy, ángulo del pie] (rodilla por IK, hacia atrás como un ave)
     beak 0/1 · eye 'o' abierto | 'x' gafas | 's' cerrado | 'w' sorpresa | 'f' concentrado · band (cinta roja) y ph (fase del viento)
     coat (gabardina) · hat (fedora) · wet (empapado) · noLegs (en el agua) · kid (patito)
   Las poses se mezclan (kfMix) y se cuantizan (kfQ) para que la caché de cuadros no crezca sin fin.
   ===================================================================== */
const KFG = { W: 60, H: 60, FOOT: 27 };
const KF_PAL = { K: PXK, G: [44, 118, 76], g: [26, 78, 52], V: [96, 176, 124], T: [255, 255, 255], Y: [236, 196, 60], y: [188, 144, 38], n: [70, 56, 40],
  W: [244, 244, 240], B: [138, 76, 52], b: [100, 54, 40], L: [216, 212, 202], S: [182, 182, 176], s: [128, 128, 134], D: [126, 110, 94], d: [88, 76, 66],
  A: [62, 98, 210], a: [40, 60, 150], k: [34, 32, 40], O: [238, 136, 44], o: [178, 90, 30], R: [216, 46, 56], r: [140, 26, 36],
  C: [196, 164, 112], c: [148, 116, 74], F: [74, 64, 60], f: [28, 24, 28], P: [252, 214, 86], p: [214, 168, 52], Q: [124, 88, 52], w: [196, 226, 246], m: [120, 40, 46] };
/* medidas del adulto y del patito */
const KFA = { rx: 12, ry: 8.5, bc: [-1, -6], hd: [6.5, 6], L: [6.6, 6.6], Wl: [5.5, 6, 8], Ww: [5, 4.5, 4, 2], neck: [7, -5], sh: [3, -4.2], nw: [5.6, 4.6] };
const KFC = { rx: 7, ry: 5.6, bc: [-.5, -4], hd: [5.4, 5.1], L: [3.4, 3.4], Wl: [2.4, 2.2, 2.6], Ww: [3, 2.6, 2.2, 1.4], neck: [4, -3], sh: [1.5, -2.6], nw: [4.4, 4] };
const KF_DEF = { hx: 27, hy: 47, tilt: 0, nx: 7, ny: -21, hr: 0, wn: null, wf: null, ln: [2, 12, 0], lf: [-2, 12, 0], beak: 0, eye: 'o', band: 0, ph: 0 };
const KF_DEFK = { ...KF_DEF, hy: 53, nx: 4, ny: -11, ln: [1.5, 6, 0], lf: [-1.5, 6, 0] };
function kfFrame(o) {
  const kid = !!o.kid, A = kid ? KFC : KFA, P = { ...(kid ? KF_DEFK : KF_DEF), ...o };
  const G = Array.from({ length: KFG.H }, () => Array(KFG.W).fill('.'));
  const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (y >= 0 && y < KFG.H && x >= 0 && x < KFG.W) G[y][x] = c; };
  const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  const dir = a => [Math.cos(a), Math.sin(a)], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  /* elipse girada: f(u, v, d) recibe las coordenadas locales */
  const ell = (c, rx, ry, r, f) => { const cs = Math.cos(r), sn = Math.sin(r), M = Math.max(rx, ry) + 1;
    for (let y = Math.floor(c[1] - M); y <= Math.ceil(c[1] + M); y++) for (let x = Math.floor(c[0] - M); x <= Math.ceil(c[0] + M); x++) {
      const dx = x - c[0], dy = y - c[1], u = dx * cs + dy * sn, v = -dx * sn + dy * cs, d = (u / rx) ** 2 + (v / ry) ** 2; if (d <= 1) { const q = f(u, v, d, x, y); if (q) set(x, y, q); } } };
  /* cápsula de a a b con ancho w0 → w1: f(t, lado, distancia) */
  const cap = (a, b, w0, w1, f) => { const M = Math.max(w0, w1) / 2 + 1, L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1;
    for (let y = Math.floor(Math.min(a[1], b[1]) - M); y <= Math.ceil(Math.max(a[1], b[1]) + M); y++) for (let x = Math.floor(Math.min(a[0], b[0]) - M); x <= Math.ceil(Math.max(a[0], b[0]) + M); x++) {
      const t = clamp(((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / L2), qx = a[0] + (b[0] - a[0]) * t, qy = a[1] + (b[1] - a[1]) * t, d = Math.hypot(x - qx, y - qy);
      if (d <= lerp(w0, w1, t) / 2 + .2) { const side = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), q = f(t, side, d); if (q) set(x, y, q); } } };
  const poly = (pts, f) => { const bb = bbx(pts); for (let y = Math.floor(bb[1]); y <= Math.ceil(bb[3]); y++) for (let x = Math.floor(bb[0]); x <= Math.ceil(bb[2]); x++) {
      let ins = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; }
      if (ins) { const q = f(x, y); if (q) set(x, y, q); } } };
  const hip = [P.hx, P.hy], tl = P.tilt, Bc = add(hip, rot(A.bc, tl * .5));
  const bp = (u, v) => add(Bc, rot([u, v], tl));
  const Hc = add(hip, [P.nx, P.ny]), hp = (u, v) => add(Hc, rot([u, v], P.hr));
  const sleeve = P.coat && !kid, far = c => ({ D: 'd', S: 's', A: 'a', W: 'S', P: 'p', C: 'c', L: 'S', G: 'g', B: 'b' }[c] || c);
  /* ---------- las patas (rodilla por IK, hacia atrás) ---------- */
  const leg = (L, isFar) => { if (P.noLegs) return; const f = add(hip, L), dx = f[0] - hip[0], dy = f[1] - hip[1], d = Math.min(A.L[0] + A.L[1] - .05, Math.hypot(dx, dy)), an = Math.atan2(dy, dx);
    const k = Math.acos(clamp((A.L[0] ** 2 + d * d - A.L[1] ** 2) / (2 * A.L[0] * d), -1, 1)), knee = add(hip, dir(an + k), A.L[0]), foot = add(hip, dir(an), d);
    const O = isFar ? 'o' : 'O', w = kid ? 1.6 : 2.2;
    cap(hip, knee, w + 3.2, w + 2.6, () => 'K'); cap(knee, foot, w + 2, w + 1.8, () => 'K');
    cap(hip, knee, w + 1.4, w + .8, () => (kid ? (isFar ? 'p' : 'P') : isFar ? 'S' : 'L')); cap(knee, foot, w, w * .9, (t, s) => (s > 0 ? 'o' : O));
    const fa = L[2] ?? 0, fl = kid ? 3.4 : 5.6, toe = [[-1, -.6], [fl, -.9], [fl + .6, .9], [-1, .9]].map(p => add(foot, rot(p, fa)));
    poly(toe.map((p, i) => add(p, rot([i === 0 || i === 3 ? -1 : 1, i < 2 ? -1 : 1], fa))), () => 'K'); poly(toe, (x, y) => ((x + y) % 3 === 0 && !kid ? 'o' : O)); };
  /* ---------- las alas extendidas: hombro → codo → mano → primarias en abanico ---------- */
  const wing = (w, isFar) => { const s = bp(...A.sh), e = add(s, dir(w[0]), A.Wl[0]), r = add(e, dir(w[0] + w[1]), A.Wl[1]), a3 = w[0] + w[1] + (w[2] ?? 0), fan = (w[3] ?? 1) * .24;
    const m = c => { if (sleeve && 'DSAW'.includes(c)) c = c === 'S' ? 'C' : 'c'; return isFar ? far(c) : c; };
    const tips = [-1, 0, 1].map(k => add(r, dir(a3 + k * fan), A.Wl[2] * (k ? .84 : 1)));
    cap(s, e, A.Ww[0] + 2, A.Ww[1] + 2, () => 'K'); cap(e, r, A.Ww[1] + 2, A.Ww[2] + 2, () => 'K'); for (const tp of tips) cap(r, tp, A.Ww[2] + 1.4, A.Ww[3] + 1.4, () => 'K');
    for (const tp of tips) cap(r, tp, A.Ww[2] - .4, A.Ww[3], (t, sd) => m(kid ? 'p' : t > .5 ? 'k' : sd < 0 ? 'S' : 's'));
    cap(s, e, A.Ww[0], A.Ww[1], (t, sd) => m(kid ? 'P' : sd < 0 ? 'S' : 'D'));
    cap(e, r, A.Ww[1], A.Ww[2], (t, sd, d) => m(kid ? (sd > 0 ? 'p' : 'P') : sd > 0 && d > .7 ? (d > 1.6 ? 'W' : 'A') : sd < 0 && d > 1.4 ? 'S' : 'D'));
    if (sleeve) cap(e, add(e, dir(w[0] + w[1]), 2.2), A.Ww[1] + 1, A.Ww[1] + 1, () => m('c')); };
  /* ---------- el ala plegada sobre el flanco ---------- */
  const fold = () => { const c = bp(-2, -1.6 * (kid ? .6 : 1)), rx = kid ? 4.4 : 9.2, ry = kid ? 2.4 : 3.8;
    ell(c, rx + 1, ry + 1, tl - .08, () => 'K');
    ell(c, rx, ry, tl - .08, (u, v) => kid ? (v > .6 ? 'p' : 'P') : u < -5.6 ? (v < 0 ? 'k' : 's') : v > .4 && v < 2.1 && u < 1.6 ? 'A' : v >= 2.1 && u < 2 ? 'W' : u > 3 && v < -1.4 ? 'S' : 'D'); };
  /* ---------- dibujo, de atrás adelante ---------- */
  if (P.wf && !P.coat) wing(P.wf, true);
  leg(P.lf, true);
  /* la cola: blanca con la pluma rizada del macho; la del patito, un muñón */
  const tailP = kid ? [[-6, -1.5], [-9.4, -3.4], [-9, .2], [-6, 1.6]] : [[-10.6, -2.6], [-16.4, -4.6], [-17, -.6], [-10.6, 2.2]];
  poly(tailP.map(([u, v]) => bp(u, v)).map((p, i) => add(p, [i === 1 || i === 2 ? -1 : 0, i === 1 ? -1 : i === 2 ? 1 : 0])), () => 'K');
  poly(tailP.map(([u, v]) => bp(u, v)), (x, y) => (kid ? 'p' : (x + y) % 4 === 0 ? 'S' : 'W'));
  if (!kid && !P.coat) for (const [u, v] of [[-12, -5], [-12.6, -6.4], [-12, -7.5], [-11, -7.4], [-10.4, -6.6]]) { const q = bp(u, v); set(q[0], q[1], 'k'); }
  /* el cuerpo */
  ell(Bc, A.rx + 1, A.ry + 1, tl, () => 'K');
  ell(Bc, A.rx, A.ry, tl, (u, v, d, x, y) => {
    if (kid) return v < -2.4 && u < 3 ? 'Q' : v > 2.4 ? (d > .8 ? 'p' : 'X') : d > .86 && v > 0 ? 'p' : 'P';
    if (u < -8.4) return v < 1.4 ? 'k' : 'W';
    if (u > 3.8 && v < 3.2) return d > .8 ? 'b' : (x * 3 + y) % 7 === 0 ? 'b' : 'B';
    if (v > 3) return d > .84 ? 'S' : (x + y * 2) % 5 === 0 ? 'S' : 'L';
    if (v < -4.6) return 'D';
    return (x * 7 + y * 3) % 5 === 0 ? 'L' : 'S'; });
  /* el cuello: castaño, collar blanco y verde */
  const nb = bp(...A.neck);
  cap(nb, Hc, A.nw[0], A.nw[1], t => (kid ? 'P' : t < .26 ? 'B' : t < .42 ? 'W' : 'G'));
  leg(P.ln, false);
  /* la gabardina encima del cuerpo: falda hasta media pata, cinturón con hebilla, solapa y cuello subido */
  if (P.coat && !kid) {
    const sk = [bp(-10.5, 1), bp(9, 1), add(hip, [6.5, 7.5]), add(hip, [-9.5, 7.5])];
    ell(Bc, A.rx + 1.6, A.ry + 1.6, tl, () => 'K'); poly(sk.map((p, i) => add(p, [i === 1 || i === 2 ? 1 : -1, i > 1 ? 1 : 0])), () => 'K');
    const cf = (x, y, u) => (u < -5 ? ((x + y) % 5 === 0 ? 'C' : 'c') : 'C');
    poly(sk, (x, y) => (y > hip[1] + 6 ? 'c' : Math.abs(x - hip[0] - 3) < .6 || (x - hip[0] + 40) % 5 === 0 && y > hip[1] + 1 ? 'c' : cf(x, y, x - Bc[0])));
    ell(Bc, A.rx + .6, A.ry + .6, tl, (u, v, d, x, y) => (v > 1.2 && v < 2.8 ? (u > 5 && u < 7 ? 'Y' : 'f') : d > .8 && v > 0 ? 'c' : cf(x, y, u)));
    cap(bp(8, -6.5), bp(4, 1.2), 1.6, 1.4, () => 'c');
    for (const [u, v] of [[6, -2.5], [6, 4.5]]) { const q = bp(u, v); set(q[0], q[1], 'f'); }
    const cl = [bp(4.5, -8), add(nb, [-2.5, -6.5]), add(nb, [1, -4.5]), bp(9, -5)]; poly(cl.map(p => add(p, [0, -.5])), () => 'K'); poly(cl, (x, y) => ((x + y) % 4 === 0 ? 'c' : 'C'));
  } else fold();
  /* la cabeza */
  ell(Hc, A.hd[0] + 1, A.hd[1] + 1, P.hr, () => 'K');
  ell(Hc, A.hd[0], A.hd[1], P.hr, (u, v, d) => {
    if (kid) return v < -2.2 ? 'Q' : v > -1.4 && v < -.2 && u < .6 && u > -4 ? 'Q' : d > .82 && v > 1 ? 'p' : 'P';
    if (v > 2 && u < 0) return 'g'; if (u > -1.2 && u < 2.4 && v < -3.4) return 'V'; return d > .78 && u < -2 ? 'g' : 'G'; });
  /* el pico (abierto: la mandíbula de arriba sube y la de abajo baja) */
  const bk = kid ? { U: [[3.4, -.5], [7.8, .5], [7.8, 1.3], [3.4, 1.2]], L: [[3.3, 1.2], [7.1, 1.5], [6.9, 2.3], [3.3, 2.4]], c: ['O', 'o', 'o'], piv: [3.4, .8] }
    : { U: [[4.6, -.9], [11.6, .4], [11.8, 1.4], [4.6, 1.2]], L: [[4.4, 1.2], [10.8, 1.6], [10.6, 2.7], [4.4, 2.8]], c: ['Y', 'y', 'n'], piv: [4.6, 1] };
  const op = P.beak ? 1 : 0, rU = bk.U.map(p => hp(...add(bk.piv, rot(add(p, bk.piv, -1), -.3 * op)))), rL = bk.L.map(p => hp(...add(bk.piv, rot(add(p, bk.piv, -1), .34 * op))));
  if (op) poly([hp(...bk.piv), rU[1], rL[1]], () => 'K');
  for (const Q of [rU, rL]) poly(Q.map((p, i) => add(p, [i === 1 || i === 2 ? 1 : 0, i === 0 || i === 1 ? -.9 : .9])), () => 'K');
  if (op) poly([hp(...add(bk.piv, [.6, .2])), add(rU[1], [-1.2, .8]), add(rL[1], [-1.2, -.6])], () => 'm');
  poly(rU, (x, y) => { const lo = rot([x - Hc[0], y - Hc[1]], -P.hr); return lo[0] > (kid ? 7 : 10.6) ? bk.c[2] : Math.abs(lo[0] - (kid ? 5 : 6.8)) < .6 && Math.abs(lo[1] - .2) < .6 ? bk.c[1] : bk.c[0]; });
  poly(rL, () => bk.c[1]);
  /* los ojos */
  const E = kid ? [1.4, -.8] : [2.3, -1.6], ep = (u, v, c) => { const q = hp(E[0] + u, E[1] + v); set(q[0], q[1], c); };
  if (P.eye === 'x' && !kid) { for (let u = -3.4; u <= 3.6; u += .5) for (let v = -1; v <= .9; v += .5) ep(u, v, 'k'); ep(1.2, -.6, 'T'); ep(1.8, -.6, 'T'); for (let u = -8; u <= -3.4; u += .5) ep(u, 0, 'k'); }
  else if (P.eye === 's') { ep(-.5, .4, 'k'); ep(.5, .4, 'k'); ep(1.4, .1, 'k'); }
  else if (P.eye === 'w') { ep(-.5, -.5, 'T'); ep(.5, -.5, 'T'); ep(-.5, .5, 'T'); ep(.5, .5, 'K'); ep(-1, 0, 'T'); }
  else { ep(0, -.5, 'T'); ep(1, -.5, 'K'); ep(0, .5, kid ? 'K' : 'T'); ep(1, .5, 'K'); if (kid) { ep(0, -.5, 'K'); ep(-.5, -.8, 'T'); }
    if (P.eye === 'f') for (const [u, v] of [[-1.4, -2.2], [-.4, -2], [.6, -1.7], [1.6, -1.3]]) ep(u, v, 'K'); }
  /* la cinta roja del entrenamiento: banda, nudo detrás y dos colas que ondean (ph = fase del viento, blow = hacia arriba o abajo) */
  if (P.band) { const v0 = kid ? -3.6 : -4.3, v1 = kid ? -2.4 : -2.6;
    ell(Hc, A.hd[0] + .3, A.hd[1] + .3, P.hr, (u, v) => (v >= v0 && v <= v1 ? (u < -2.6 ? 'r' : 'R') : null));
    const kn = [-A.hd[0] - .4, (v0 + v1) / 2]; for (const [a, b] of [[0, 0], [-1, 0], [0, 1], [-1, 1]]) { const q = hp(kn[0] + a, kn[1] + b); set(q[0], q[1], 'r'); }
    const n = kid ? 4 : 7; for (let i = 0; i < 2; i++) for (let k = 1; k <= n; k++) { const wv = Math.sin(P.ph * 1.5708 + k * .9 + i * 1.3) * k * .22 + (P.blow ?? 0) * k * .5, q = hp(kn[0] - k * (kid ? 1 : 1.25), kn[1] + k * .3 + i * 1.1 + wv);
      set(q[0], q[1], (k + i) % 2 ? 'R' : 'r'); set(q[0], q[1] + 1, (k + i) % 2 ? 'r' : 'R'); } }
  /* la fedora */
  if (P.hat && !kid) { const bc = hp(-.4, -5), br = [-9.5, 9.6];
    for (let u = br[0] - 1; u <= br[1] + 1; u += .5) { const q = hp(u - .4, -5.6), q2 = hp(u - .4, -3.9); set(q[0], q[1], 'K'); set(q2[0], q2[1], 'K'); }
    for (let u = br[0]; u <= br[1]; u += .5) for (const v of [-5, -4.5]) { const q = hp(u - .4, v); set(q[0], q[1], 'F'); }
    poly([hp(-5.6, -4.6), hp(-5, -11.6), hp(4.6, -11.6), hp(5.4, -4.6)], () => 'K');
    poly([hp(-4.6, -5.2), hp(-4, -10.8), hp(3.8, -10.8), hp(4.4, -5.2)], (x, y) => { const lo = rot([x - Hc[0], y - Hc[1]], -P.hr); return lo[1] > -7 ? 'f' : Math.abs(lo[0]) < .7 && lo[1] < -9.6 ? 'f' : 'F'; });
    void bc; }
  /* empapado: brillos de agua y gotas que caen */
  if (P.wet) { for (let y = 0; y < KFG.H; y++) for (let x = 0; x < KFG.W; x++) if (G[y][x] !== '.' && G[y][x] !== 'K' && (x * 5 + y * 3) % 11 === 0) G[y][x] = 'w';
    for (let i = 0; i < 4; i++) { const q = bp(-6 + i * 4, A.ry + 2 + ((i * 3 + (P.ph | 0)) % 4)); set(q[0], q[1], 'w'); } }
  /* el ala cercana extendida va delante de todo (un puñetazo pasa por delante de la cara) */
  if (P.wn) wing(P.wn, false);
  return gridOutline(G);
}
/* mezcla de dos poses (los números se interpolan; las alas plegadas y las opciones, a la mitad) */
function kfMix(a, b, u) { const o = { ...a, ...b }; u = clamp(u);
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k];
    if (typeof x === 'number' && typeof y === 'number') o[k] = lerp(x, y, u);
    else if (Array.isArray(x) && Array.isArray(y)) o[k] = x.map((v, i) => lerp(v, y[i] ?? v, u));
    else o[k] = u < .5 ? (x === undefined ? y : x) : (y === undefined ? x : y); }
  return o; }
/* cuantizar: posiciones a medio píxel, ángulos a 0,06 rad */
function kfQ(p) { const o = {};
  for (const k in p) { const v = p[k]; if (v == null || v === false) continue;
    if (typeof v === 'number') o[k] = ['hx', 'hy', 'nx', 'ny'].includes(k) ? Math.round(v * 2) / 2 : k === 'ph' ? ((Math.floor(v) % 4) + 4) % 4 : k === 'beak' ? (v > .5 ? 1 : 0) : Math.round(v / .06) * .06;
    else if (Array.isArray(v)) o[k] = v.map((x, i) => (k[0] === 'l' && i < 2 ? Math.round(x * 2) / 2 : Math.round(x / .06) * .06));
    else o[k] = v; }
  return o; }
/* ---------- el catálogo de poses ---------- */
const KP = {
  stand: {},
  walk0: { ln: [4.5, 11.4, 0], lf: [-3.5, 12, 0], hy: 46.5 }, walk1: { ln: [-3.5, 12, 0], lf: [4.5, 11.4, 0], hy: 47 },
  reach: { wn: [-1.25, -.35, -.2] }, tie: { wn: [-2.2, -1.5, -.6], wf: [-2.5, -1.3, -.6], ny: -20 },
  bow: { tilt: .52, nx: 11.5, ny: -12.5, hr: .4, hx: 26 },
  guard: { hy: 49, ln: [6.5, 10, 0], lf: [-6.5, 10, 0], wn: [-.7, -1.05, .3], wf: [-.35, -1.25, .3], tilt: .06 },
  punchN: { hy: 49, ln: [7.5, 10, 0], lf: [-7.5, 10, 0], wn: [-.08, .04, 0, .7], wf: [2.5, -1.7, 0], tilt: .14, nx: 8.5 },
  punchF: { hy: 49, ln: [7.5, 10, 0], lf: [-7.5, 10, 0], wn: [2.6, -1.8, 0], wf: [-.14, .05, 0, .7], tilt: .14, nx: 8.5 },
  chopUp: { hy: 49, ln: [6.5, 10, 0], lf: [-6.5, 10, 0], wn: [-2.05, -.25, -.1], wf: [-.3, -1.3, .3], tilt: -.04 },
  chopDn: { hy: 49.5, ln: [7, 9.8, 0], lf: [-7, 10, 0], wn: [.4, .2, .1, .5], wf: [2.4, -1.4, 0], tilt: .2, nx: 9, ny: -19.5 },
  block: { hy: 49, ln: [6.5, 10, 0], lf: [-6.5, 10, 0], wn: [-1.3, -.55, -.35], wf: [-.4, -1.2, .3], tilt: 0 },
  kick: { tilt: -.36, ln: [15, -5, -.7], lf: [-2, 12, 0], hy: 46, nx: 4.5, ny: -21, wn: [-2.35, .45, .2], wf: [-2.75, .35, .2] },
  crane: { ln: [5, 3, .3], lf: [0, 12, 0], wn: [-2.15, -.5, -.3, 1.3], wf: [-2.55, -.45, -.3, 1.3], ny: -22, nx: 6.5 },
  horse: { hy: 50, ln: [9.5, 9, 0], lf: [-9.5, 9, 0], wn: [-.12, .1, -.05, 1.2], wf: [3.02, -.08, .05, 1.2] },
  seiza: { hy: 54, ln: [-1, 5, -.2], lf: [-4, 5, -.2], wn: [.3, -.6, .1, .5] },
  crouch: { hy: 51.5, tilt: .36, nx: 10.5, ny: -15, ln: [4.5, 7.8, 0], lf: [-4, 8, 0], wn: [2.55, .5, 0], wf: [2.8, .45, 0] },
  tuck: { ln: [4.5, 3.5, .4], lf: [-2.5, 4.5, .4], wn: [-2.6, .35, .25, 1.2], wf: [-2.95, .3, .25, 1.2], tilt: .1 },
  spinK: { tilt: -.2, ln: [14, -2, -.5], lf: [-3, 5, .3], wn: [-2.9, .2, .2, 1.3], wf: [2.7, -.2, 0, 1.3], ny: -21, nx: 5 },
  shake: { wn: [-.5, .5, .3, 1.4], wf: [-2.6, -.5, .3, 1.4], ny: -21.5 },
  sit: { hy: 53, ln: [3, 6, -.3], lf: [-1, 6, -.3] },
};
/* el patito: pocas poses y más exageradas */
const KPK = {
  stand: {}, walk0: { ln: [2.5, 5.6, 0], lf: [-2, 6, 0], hy: 52.5 }, walk1: { ln: [-2, 6, 0], lf: [2.5, 5.6, 0], hy: 53 },
  bow: { tilt: .6, nx: 7, ny: -6, hr: .5 }, bowDeep: { tilt: 1.1, nx: 8, ny: -2, hr: .9 },
  guard: { wn: [-.8, -1, .2], wf: [-.4, -1.2, .2], ln: [3.5, 5, 0], lf: [-3.5, 5, 0], hy: 54 },
  chop: { wn: [.2, .2, 0], wf: [2.6, -.5, 0], ln: [3.5, 5, 0], lf: [-3.5, 5, 0], hy: 54, tilt: .2 },
  chopUp: { wn: [-2, -.2, 0], wf: [-.4, -1.2, .2], ln: [3.5, 5, 0], lf: [-3.5, 5, 0], hy: 54 },
  horse: { hy: 55, ln: [4.5, 4.2, 0], lf: [-4.5, 4.2, 0], wn: [-.1, .1, 0], wf: [3, -.1, 0] },
  flap: { wn: [-2.2, -.4, 0], wf: [-2.6, -.3, 0] }, flap2: { wn: [-.3, .5, 0], wf: [-.6, .4, 0] },
  sit: { hy: 56, ln: [2, 3, -.2], lf: [-1, 3, -.2] },
};
/* una pose del catálogo con añadidos (y las opciones de cuadro) */
const kfP = (name, extra = {}, kid = false) => ({ ...((kid ? KPK : KP)[name] || {}), ...extra });
ELENCO.ramiroKF = { nombre: 'Ramiro Lagos', rol: 'Ánade real y maestro de cuac-fu (rig en alta del especial «Cuac-fu»)', pelicula: 'Cuac-fu',
  voz: { base: 196, paso: 1.02, onda: 'pulse' }, pal: KF_PAL, cell: 1.1, foot: KFG.FOOT, faceRect: [22, 12, 51, 36], frame(o = {}) { return kfFrame(kfQ(o)); } };
ELENCO.patitoKF = { nombre: 'Patito', rol: 'Uno de los tres patitos de Ramiro', pelicula: 'Cuac-fu',
  voz: { base: 740, paso: 1.06, onda: 'square' }, pal: { ...KF_PAL, X: [255, 238, 160] }, cell: 1.1, foot: KFG.FOOT, faceRect: [23, 33, 43, 50], frame(o = {}) { return kfFrame(kfQ({ ...o, kid: true })); } };
ELENCO.ramiroKF.pal.X = [255, 238, 160];
/* dónde caen las piezas de una pose en la cuadrícula (para poner cosas en la mano, en el pico o en la cabeza):
   tipN / tipF (punta del ala), head (centro de la cabeza), crown (coronilla), beak (punta del pico), footN */
function kfJoints(o, kid = false) { const A = kid ? KFC : KFA, P = { ...(kid ? KF_DEFK : KF_DEF), ...kfQ(o) }, rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], dir = a => [Math.cos(a), Math.sin(a)];
  const hip = [P.hx, P.hy], Bc = add(hip, rot(A.bc, P.tilt * .5)), bp = (u, v) => add(Bc, rot([u, v], P.tilt)), Hc = add(hip, [P.nx, P.ny]);
  const tip = w => { if (!w) return bp(-2, -1); const s = bp(...A.sh), e = add(s, dir(w[0]), A.Wl[0]), r = add(e, dir(w[0] + w[1]), A.Wl[1]); return add(r, dir(w[0] + w[1] + (w[2] ?? 0)), A.Wl[2]); };
  return { tipN: tip(P.wn), tipF: tip(P.wf), head: Hc, crown: add(Hc, rot([0, -A.hd[1]], P.hr)), beak: add(Hc, rot(kid ? [7.8, .9] : [11.8, .9], P.hr)), footN: add(hip, P.ln), hip }; }
/* de la cuadrícula al mundo: el personaje con los pies en (x, yw, z); flip = mira a la izquierda */
const kfW = (x, yw, g, flip = false, cell = 1.1) => [x + (g[0] - KFG.FOOT) * cell * (flip ? -1 : 1), yw - (KFG.H - g[1] - .5) * cell];
