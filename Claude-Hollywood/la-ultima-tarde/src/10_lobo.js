/* =====================================================================
   LA ÚLTIMA TARDE · EL LOBO 3D
   Un lobo hecho de una sola pieza: un campo de distancias (elipsoides y cápsulas unidas con suavidad) convertido en malla
   en la carga (surface nets), con pesos de piel hacia un esqueleto de 27 huesos, pelaje por capas (22 cáscaras con hebras
   peinadas hacia atrás) y ojos y trufa aparte. Las patas pisan de verdad: cada pie se apoya en el suelo y se queda quieto
   mientras el cuerpo avanza (IK de dos huesos), y se levanta en arco cuando le toca.
   Coordenadas del lobo (cuerpo): metros, x hacia delante, y arriba, z a su izquierda; el suelo es y = 0.
   API:
     loboMalla()                     · arma la malla una vez (FILM.load)
     loboPose(st)                    · las articulaciones en coordenadas del cuerpo para un estado
     loboDraw(C, U, L)               · pinta un lobo: L = {root (mat4), J (articulaciones), pal, herida, ojo, n (capas)}
   ===================================================================== */
/* ---------- matrices 4×4 por columnas ---------- */
const m4 = {
  id: () => { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  frame(X, Y, Z, O) { return new Float32Array([X[0], X[1], X[2], 0, Y[0], Y[1], Y[2], 0, Z[0], Z[1], Z[2], 0, O[0], O[1], O[2], 1]); },
  invRigid(m) { const o = new Float32Array(16); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[j * 4 + i] = m[i * 4 + j]; for (let i = 0; i < 3; i++) o[12 + i] = -(o[i] * m[12] + o[4 + i] * m[13] + o[8 + i] * m[14]); o[15] = 1; return o; },
  T: (x, y, z) => { const m = m4.id(); m[12] = x; m[13] = y; m[14] = z; return m; },
  Ry(a) { const m = m4.id(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; },
  Rx(a) { const m = m4.id(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; },
  Rz(a) { const m = m4.id(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; },
  p(m, v) { return [m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]]; },
  v(m, v) { return [m[0] * v[0] + m[4] * v[1] + m[8] * v[2], m[1] * v[0] + m[5] * v[1] + m[9] * v[2], m[2] * v[0] + m[6] * v[1] + m[10] * v[2]]; },
};
const v3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
/* gira p alrededor de un pivote con el eje (unitario) y el ángulo dados (Rodrigues) */
function v3rot(p, piv, ax, a) { const v = v3.sub(p, piv), c = Math.cos(a), s = Math.sin(a), k = v3.dot(ax, v) * (1 - c), x = v3.cross(ax, v); return [piv[0] + v[0] * c + x[0] * s + ax[0] * k, piv[1] + v[1] * c + x[1] * s + ax[1] * k, piv[2] + v[2] * c + x[2] * s + ax[2] * k]; }

/* ---------- el esqueleto en reposo (de pie) ---------- */
const LB_J0 = (() => {
  const J = { P: [-.40, .80, 0], S: [-.10, .83, 0], C: [.20, .86, 0], N1: [.36, .97, 0], HB: [.50, 1.10, 0], SN: [.80, 1.035, 0], JA: [.53, 1.035, 0], JB: [.765, .985, 0],
    T0: [-.53, .84, 0], T1: [-.69, .73, 0], T2: [-.80, .57, 0], T3: [-.86, .39, 0] };
  for (const s of [1, -1]) { const k = s > 0 ? 'L' : 'R';
    J['Sc' + k] = [.11, .93, .07 * s]; J['Sh' + k] = [.22, .70, .115 * s]; J['El' + k] = [.15, .44, .12 * s]; J['Wr' + k] = [.19, .15, .11 * s]; J['Pa' + k] = [.235, .036, .11 * s]; J['To' + k] = [.305, .026, .11 * s];
    J['Hp' + k] = [-.40, .73, .12 * s]; J['Kn' + k] = [-.26, .49, .13 * s]; J['Hk' + k] = [-.50, .21, .11 * s]; J['Hq' + k] = [-.47, .036, .11 * s]; J['Ht' + k] = [-.395, .026, .11 * s];
    J['EB' + k] = [.495, 1.205, .062 * s]; J['ET' + k] = [.465, 1.345, .088 * s]; }
  return J;
})();
/* huesos: [cabeza, cola] (articulaciones) */
const LB_HUESOS = [['P', 'S'], ['S', 'C'], ['C', 'N1'], ['N1', 'HB'], ['HB', 'SN'], ['JA', 'JB'], ['T0', 'T1'], ['T1', 'T2'], ['T2', 'T3'],
  ['ScL', 'ShL'], ['ShL', 'ElL'], ['ElL', 'WrL'], ['WrL', 'ToL'], ['ScR', 'ShR'], ['ShR', 'ElR'], ['ElR', 'WrR'], ['WrR', 'ToR'],
  ['HpL', 'KnL'], ['KnL', 'HkL'], ['HkL', 'HqL'], ['HqL', 'HtL'], ['HpR', 'KnR'], ['KnR', 'HkR'], ['HkR', 'HqR'], ['HqR', 'HtR'], ['EBL', 'ETL'], ['EBR', 'ETR']];
const LB_H = Object.fromEntries(LB_HUESOS.map((h, i) => [h[0] + '>' + h[1], i]));
const LB_HEAD = 4, LB_JAW = 5;
/* ---------- el cuerpo como campo de distancias: [tipo, ..., hueso, pelo (m)] ---------- */
const LB_PRIM = (() => {
  const J = LB_J0, P = [], H = (a, b) => LB_H[a + '>' + b];
  const cap = (a, b, ra, rb, h, fur, k = .06) => P.push({ t: 'c', a, b, ra, rb, h, fur, k });
  const ell = (c, r, h, fur, k = .06) => P.push({ t: 'e', c, r, h, fur, k });
  /* tronco: pecho hondo, cintura recogida, cadera */
  ell([.15, .845, 0], [.25, .205, .152], H('S', 'C'), .05);
  cap([-.14, .845, 0], [.12, .86, 0], .145, .16, H('S', 'C'), .04);
  cap([-.38, .835, 0], [-.10, .84, 0], .118, .128, H('P', 'S'), .035, .07);
  ell([-.43, .80, 0], [.155, .135, .128], H('P', 'S'), .036);
  /* cuello con gorguera, nuca */
  cap([.20, .90, 0], [.45, 1.06, 0], .13, .095, H('C', 'N1'), .06);
  ell([.30, .91, 0], [.13, .17, .155], H('C', 'N1'), .075, .08);
  cap(J.N1, [.50, 1.11, 0], .095, .085, H('N1', 'HB'), .05);
  /* cabeza: cráneo, mejillas con gorguera, hocico, mandíbula */
  ell([.53, 1.125, 0], [.118, .098, .094], LB_HEAD, .024, .05);
  ell([.565, 1.07, 0], [.10, .072, .098], LB_HEAD, .032, .05);
  cap([.60, 1.095, 0], [.80, 1.05, 0], .062, .036, LB_HEAD, .011, .05);
  cap([.545, 1.04, 0], [.77, .99, 0], .05, .028, LB_JAW, .014, .035);
  /* orejas (cápsula aplastada contra un plano) */
  for (const k of ['L', 'R']) P.push({ t: 'o', a: J['EB' + k], b: J['ET' + k], ra: .05, rb: .007, h: H('EB' + k, 'ET' + k), fur: .012, k: .03 });
  /* patas delanteras: escápula, brazo, antebrazo, muñeca y mano */
  for (const k of ['L', 'R']) {
    cap(J['Sc' + k], J['Sh' + k], .075, .07, H('Sc' + k, 'Sh' + k), .035, .08);
    cap(J['Sh' + k], J['El' + k], .078, .06, H('Sh' + k, 'El' + k), .028, .06);
    cap(J['El' + k], J['Wr' + k], .05, .038, H('El' + k, 'Wr' + k), .016, .04);
    cap(J['Wr' + k], J['Pa' + k], .037, .037, H('Wr' + k, 'To' + k), .012, .03);
    ell(v3.lerp(J['Pa' + k], J['To' + k], .45), [.058, .034, .045], H('Wr' + k, 'To' + k), .01, .03);
  }
  /* patas traseras: muslo con calzón, pierna, metatarso y pie */
  for (const k of ['L', 'R']) {
    cap(J['Hp' + k], J['Kn' + k], .11, .072, H('Hp' + k, 'Kn' + k), .04, .08);
    cap(J['Kn' + k], J['Hk' + k], .062, .038, H('Kn' + k, 'Hk' + k), .022, .045);
    cap(J['Hk' + k], J['Hq' + k], .034, .034, H('Hk' + k, 'Hq' + k), .012, .03);
    ell(v3.lerp(J['Hq' + k], J['Ht' + k], .45), [.058, .034, .045], H('Hq' + k, 'Ht' + k), .01, .03);
  }
  /* cola: tupida por el pelo */
  cap(J.T0, J.T1, .052, .066, H('T0', 'T1'), .085, .05);
  cap(J.T1, J.T2, .066, .066, H('T1', 'T2'), .1, .04);
  cap(J.T2, J.T3, .064, .028, H('T2', 'T3'), .09, .04);
  return P;
})();
function lbPrimD(q, p) {
  if (q.t === 'e') { const x = (p[0] - q.c[0]) / q.r[0], y = (p[1] - q.c[1]) / q.r[1], z = (p[2] - q.c[2]) / q.r[2], k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / q.r[0], y / q.r[1], z / q.r[2]); return k0 * (k0 - 1) / (k1 || 1e-9); }
  const ba = v3.sub(q.b, q.a), pa = v3.sub(p, q.a), h = clamp(v3.dot(pa, ba) / v3.dot(ba, ba)), d = v3.len(v3.sub(pa, v3.mul(ba, h))) - lerp(q.ra, q.rb, h);
  if (q.t === 'o') { const n = [.94, .12, 0], sl = Math.abs(v3.dot(pa, n) - .004) - .018; return Math.max(d, sl); }
  return d;
}
const lbSmin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
function lbSdf(p) { let d = 1e9; for (const q of LB_PRIM) d = lbSmin(d, lbPrimD(q, p), q.k); return d; }

/* ---------- la malla: surface nets sobre una rejilla, pesos de piel y largo del pelo ---------- */
let LB_MESH = null;
function loboMalla(cel = .0105) {
  if (LB_MESH) return LB_MESH;
  const X0 = -1.0, Y0 = -.02, Z0 = -.31, NX = Math.ceil(1.95 / cel), NY = Math.ceil(1.48 / cel), NZ = Math.ceil(.62 / cel), at = (i, j, k) => (k * (NY + 1) + j) * (NX + 1) + i;
  const F = new Float32Array((NX + 1) * (NY + 1) * (NZ + 1));
  for (let k = 0; k <= NZ; k++) for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) F[at(i, j, k)] = lbSdf([X0 + i * cel, Y0 + j * cel, Z0 + k * cel]);
  const VI = new Int32Array(NX * NY * NZ).fill(-1), pos = [], cidx = (i, j, k) => (k * NY + j) * NX + i;
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < NZ; k++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const v = [], c = []; let neg = 0;
    for (let n = 0; n < 8; n++) { const a = i + (n & 1), b = j + (n >> 1 & 1), d = k + (n >> 2 & 1), f = F[at(a, b, d)]; v.push(f); c.push([a, b, d]); if (f < 0) neg++; }
    if (neg === 0 || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, m = 0;
    for (const [a, b] of E) { const fa = v[a], fb = v[b]; if ((fa < 0) === (fb < 0)) continue; const t = fa / (fa - fb); sx += lerp(c[a][0], c[b][0], t); sy += lerp(c[a][1], c[b][1], t); sz += lerp(c[a][2], c[b][2], t); m++; }
    VI[cidx(i, j, k)] = pos.length / 3; pos.push(X0 + sx / m * cel, Y0 + sy / m * cel, Z0 + sz / m * cel);
  }
  const idx = [];
  const quad = (a, b, c, d, flip) => { if ([a, b, c, d].some(x => x < 0)) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < NZ; k++) for (let j = 1; j < NY; j++) for (let i = 1; i < NX; i++) {
    const f0 = F[at(i, j, k)] < 0;
    if (i < NX && (F[at(i + 1, j, k)] < 0) !== f0) quad(VI[cidx(i, j - 1, k - 1)], VI[cidx(i, j, k - 1)], VI[cidx(i, j, k)], VI[cidx(i, j - 1, k)], !f0);
    if (j < NY && (F[at(i, j + 1, k)] < 0) !== f0) quad(VI[cidx(i - 1, j, k - 1)], VI[cidx(i - 1, j, k)], VI[cidx(i, j, k)], VI[cidx(i, j, k - 1)], !f0);
    if (k < NZ && (F[at(i, j, k + 1)] < 0) !== f0) quad(VI[cidx(i - 1, j - 1, k)], VI[cidx(i, j - 1, k)], VI[cidx(i, j, k)], VI[cidx(i - 1, j, k)], !f0);
  }
  const nv = pos.length / 3, N = new Float32Array(nv * 3), W = new Float32Array(nv * 4), I = new Float32Array(nv * 4), FU = new Float32Array(nv), e = .004;
  /* dónde quedan los ojos y la trufa sobre la piel (las mismas cuentas que las esferas de abajo) */
  const surf = (from, dir) => { let p = from; for (let i = 0; i < 200; i++) { const d = lbSdf(p); if (d > 0) break; p = v3.add(p, v3.mul(dir, .002)); } return p; };
  const OJOS = [1, -1].map(s => { const d = n3([.9, .22, .55 * s]); return { d, p: surf([.56, 1.12, 0], d) }; }), TRUFA = surf([.70, 1.06, 0], [1, .15, 0]);
  for (let n = 0; n < nv; n++) {
    const p = [pos[n * 3], pos[n * 3 + 1], pos[n * 3 + 2]];
    const g = n3([lbSdf([p[0] + e, p[1], p[2]]) - lbSdf([p[0] - e, p[1], p[2]]), lbSdf([p[0], p[1] + e, p[2]]) - lbSdf([p[0], p[1] - e, p[2]]), lbSdf([p[0], p[1], p[2] + e]) - lbSdf([p[0], p[1], p[2] - e])]);
    N.set(g, n * 3);
    const ds = LB_PRIM.map(q => lbPrimD(q, p)), dm = Math.min(...ds), wb = new Float32Array(LB_HUESOS.length); let fw = 0, fs = 0;
    LB_PRIM.forEach((q, i) => { const w = Math.exp(-Math.max(0, ds[i] - dm) / .018); wb[q.h] += w; fw += w * q.fur; fs += w; });
    const top = [...wb.keys()].sort((a, b) => wb[b] - wb[a]).slice(0, 4), tw = top.reduce((s, h) => s + wb[h], 0);
    top.forEach((h, i) => { I[n * 4 + i] = h; W[n * 4 + i] = wb[h] / tw; });
    let fur = fw / fs;
    /* sin pelo largo alrededor de los ojos y en la trufa */
    for (const o of OJOS) fur *= sm((v3.len(v3.sub(p, o.p)) - .016) / .022) * .85 + .15;
    fur *= sm((v3.len(v3.sub(p, TRUFA)) - .012) / .022);
    FU[n] = fur;
  }
  /* ojos y trufa: esferas rígidas pegadas al hueso de la cabeza */
  const RP = [], RN = [], RK = [], sph = (c, r, kind, ns = 16) => { for (let a = 0; a < ns; a++) for (let b = 0; b < ns; b++) { const q = (u, v) => { const th = u / ns * PI, ph = v / ns * TAU; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; };
      for (const [u, v] of [[a, b], [a + 1, b], [a + 1, b + 1], [a, b], [a + 1, b + 1], [a, b + 1]]) { const d = q(u, v); RP.push(c[0] + d[0] * r[0], c[1] + d[1] * r[1], c[2] + d[2] * r[2]); RN.push(...n3([d[0] / r[0], d[1] / r[1], d[2] / r[2]])); RK.push(kind, ...c); } } };
  for (const o of OJOS) sph(v3.sub(o.p, v3.mul(o.d, .011)), [.0175, .0165, .0175], 0);
  sph(v3.sub(TRUFA, [.02, 0, 0]), [.018, .02, .025], 1);
  return LB_MESH = { OJO: OJOS[0].p, P: new Float32Array(pos), N, W, I, FU, idx: new Uint32Array(idx), RP: new Float32Array(RP), RN: new Float32Array(RN), RK: new Float32Array(RK), nv };
}

/* ---------- poses ---------- */
const LB_UP = [0, 1, 0], LB_Z = [0, 0, 1];
function lbIK(A, T, l1, l2, pole) { let d = v3.sub(T, A), L = v3.len(d); L = clamp(L, Math.abs(l1 - l2) + 1e-3, (l1 + l2) * .999); const dn = n3(d), a = (l1 * l1 + L * L - l2 * l2) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)); let po = v3.sub(pole, v3.mul(dn, v3.dot(pole, dn))); po = n3(po); return v3.add(A, v3.add(v3.mul(dn, a), v3.mul(po, h))); }
const LB_LEN = (a, b) => v3.len(v3.sub(LB_J0[a], LB_J0[b]));
/* estado → articulaciones en coordenadas del cuerpo.
   st = {pies: {L,R,l,r → [x,y,z] objetivo de la mano/pie (cuerpo) o null}, bob, cuello: [cabeceo, giro], cabeza, boca, cola: [alzar, menear], orejas,
         echado (0..1, tumbado sobre el pecho), lado (0..1, de costado), respira, pasoAlto: {L,R,l,r → 0..1 en el aire}} */
function loboPose(st) {
  const J = {}; for (const k in LB_J0) J[k] = LB_J0[k].slice();
  const ech = st.echado || 0, bajo = ech * .5;
  /* columna: baja si se echa, sube y baja al andar, respira */
  const bob = st.bob || 0, resp = (st.respira || 0);
  for (const k of ['P', 'S', 'C', 'N1', 'HB', 'SN', 'JA', 'JB', 'T0', 'T1', 'T2', 'T3', 'ScL', 'ScR', 'ShL', 'ShR', 'HpL', 'HpR', 'EBL', 'EBR', 'ETL', 'ETR']) J[k][1] += bob - bajo;
  J.S[1] += resp * .012; J.C[1] += resp * .016;
  if (st.lomo) { const a = st.lomo; for (const k of ['C', 'N1', 'HB', 'SN', 'JA', 'JB', 'EBL', 'EBR', 'ETL', 'ETR', 'ScL', 'ScR', 'ShL', 'ShR']) J[k] = v3rot(J[k], J.S, LB_UP, a); }
  /* agacharse: el tren delantero baja (gira sobre la cruz hacia el suelo); las manos siguen plantadas por la IK */
  if (st.agacha) { const a = -st.agacha; for (const k of ['S', 'C', 'N1', 'HB', 'SN', 'JA', 'JB', 'EBL', 'EBR', 'ETL', 'ETR', 'ScL', 'ScR', 'ShL', 'ShR']) J[k] = v3rot(J[k], J.P, LB_Z, a); }
  /* cuello y cabeza */
  const head = ['HB', 'SN', 'JA', 'JB', 'EBL', 'EBR', 'ETL', 'ETR'], neck = ['N1', ...head];
  const [cb, cg] = st.cuello || [0, 0];
  for (const k of neck) J[k] = v3rot(J[k], J.C, LB_Z, cb);
  for (const k of neck) J[k] = v3rot(J[k], J.C, LB_UP, cg);
  const [hb, hg, hr] = st.cabeza || [0, 0, 0];
  const hz = n3(v3.cross(v3.sub(J.SN, J.HB), LB_UP)), hy = LB_UP;
  for (const k of head.slice(1)) J[k] = v3rot(J[k], J.HB, hz.map(x => -x), hb);
  if (hg) for (const k of head.slice(1)) J[k] = v3rot(J[k], J.HB, hy, hg);
  if (hr) { const ax = n3(v3.sub(J.SN, J.HB)); for (const k of head.slice(1)) J[k] = v3rot(J[k], J.HB, ax, hr); }
  /* boca */
  if (st.boca) { const ax = n3(v3.cross(v3.sub(J.SN, J.HB), [0, 1, 0])); J.JB = v3rot(J.JB, J.JA, ax.map(x => -x), st.boca); }
  /* orejas: hacia atrás (tristeza) */
  if (st.orejas) for (const k of ['L', 'R']) { const ax = n3(v3.cross(v3.sub(J.SN, J.HB), LB_UP)); J['ET' + k] = v3rot(J['ET' + k], J['EB' + k], ax, st.orejas * .9); }
  /* cola */
  const [ca, cm] = st.cola || [0, 0];
  for (const [piv, rest, k] of [['T0', ['T1', 'T2', 'T3'], 1], ['T1', ['T2', 'T3'], .7], ['T2', ['T3'], .5]]) { for (const q of rest) { J[q] = v3rot(J[q], J[piv], LB_Z, ca * k); J[q] = v3rot(J[q], J[piv], LB_UP, cm * k); } }
  /* patas: de pie con IK hacia el objetivo de cada pie; echado: dobladas */
  const pies = st.pies || {}, alto = st.pasoAlto || {};
  const pata = (k, del) => {
    const s = k === 'L' ? 1 : -1, sh = del ? 'Sh' + k : 'Hp' + k, el = del ? 'El' + k : 'Kn' + k, wr = del ? 'Wr' + k : 'Hk' + k, pa = del ? 'Pa' + k : 'Hq' + k, to = del ? 'To' + k : 'Ht' + k;
    const key = del ? k : k.toLowerCase(), up = alto[key] || 0;
    let P = pies[key] ? pies[key].slice() : [LB_J0[pa][0], 0.036, LB_J0[pa][2]];
    /* echado: manos al frente, patas traseras recogidas al lado */
    if (ech > 0) { const E = del ? [.52, .036, .12 * s] : [-.36, .036, .2 * s]; P = v3.lerp(P, E, ech); }
    const off = del ? v3.lerp([-.045, .115, 0], [-.11, .03, 0], ech) : v3.lerp([-.03, .175, 0], [-.13, .03, .04 * s], ech);
    let W = v3.add(P, v3.lerp(off, del ? [-.075, .1, 0] : [-.07, .15, 0], up));
    if (up > 0) P = v3.add(P, [-.02 * up, .01 * up, 0]);
    const l1 = LB_LEN(sh, el), l2 = LB_LEN(el, wr), pole = del ? v3.lerp([-1, -.1, 0], [-1, -.3, .25 * s], ech) : v3.lerp([1, -.2, 0], [.4, -.2, s], ech);
    J[el] = lbIK(J[sh], W, l1, l2, pole); J[wr] = v3.add(J[el], v3.mul(n3(v3.sub(W, J[el])), l2));
    J[pa] = v3.add(J[wr], v3.mul(n3(v3.sub(P, J[wr])), LB_LEN(wr, pa)));
    const tdir = up > .05 ? n3([.4, -1, 0]) : n3([1, -.12, 0]); J[to] = v3.add(J[pa], v3.mul(tdir, LB_LEN(pa, to)));
  };
  for (const k of ['L', 'R']) { pata(k, true); pata(k, false); }
  /* de costado: las patas de arriba caen sobre las de abajo */
  if (st.lado) for (const k of ['ElL', 'WrL', 'PaL', 'ToL', 'KnL', 'HkL', 'HqL', 'HtL']) { const d = Math.max(0, LB_J0.ShL[1] - J[k][1]); J[k][2] -= st.lado * Math.min(.22, d * .5); }
  return J;
}
/* marcos de hueso → matrices de piel (raíz · marco actual · inverso del marco en reposo) */
const LB_REST = LB_HUESOS.map(([a, b]) => lbFrame(LB_J0[a], LB_J0[b]));
function lbFrame(A, B) { const X = n3(v3.sub(B, A)); let Z = v3.sub(LB_Z, v3.mul(X, v3.dot(LB_Z, X))); if (v3.len(Z) < 1e-4) Z = [1, 0, 0]; Z = n3(Z); const Y = v3.cross(Z, X); return m4.frame(X, Y, Z, A); }
function loboHuesos(root, J) { const out = new Float32Array(LB_HUESOS.length * 16); LB_HUESOS.forEach(([a, b], i) => out.set(m4.mul(root, m4.mul(lbFrame(J[a], J[b]), m4.invRigid(LB_REST[i]))), i * 16)); return out; }

/* ---------- la andadura: dónde pisa cada pie sobre un camino ---------- */
/* camino: s (m recorridos) → {x, z, yaw}; alt(x, z) → altura del suelo. Devuelve la raíz (mat4) y los pies en coordenadas del cuerpo. */
const LB_GAIT = { l: 0, L: .22, r: .5, R: .72 };
function loboAndar(camino, alt, s, mov, o = {}) {
  const zan = o.zancada ?? .62, apoyo = .64, c0 = camino(s), fx = Math.cos(c0.yaw), fz = -Math.sin(c0.yaw);
  const hf = alt(c0.x + fx * .3, c0.z + fz * .3), hb = alt(c0.x - fx * .4, c0.z - fz * .4), pitch = Math.atan2(hf - hb, .7) * .8;
  const y = (hf + hb) / 2 + (o.alto ?? 0);
  const root = m4.mul(m4.mul(m4.T(c0.x, y, c0.z), m4.Ry(c0.yaw)), m4.Rz(pitch)), inv = m4.invRigid(root);
  const pies = {}, alto = {};
  for (const k in LB_GAIT) {
    const del = k === 'L' || k === 'R', s1 = k === 'L' || k === 'l' ? 1 : -1, ox = del ? .245 : -.46, oz = .11 * s1, ph = LB_GAIT[k];
    const u = s / zan + ph, cyc = Math.floor(u), f = u - cyc;
    const land = c => { const sl = (c - ph) * zan + zan * apoyo * .5 + ox, q = camino(sl); return [q.x + Math.sin(q.yaw) * oz, alt(q.x + Math.sin(q.yaw) * oz, q.z + Math.cos(q.yaw) * oz) + .036, q.z + Math.cos(q.yaw) * oz]; };
    let w, up = 0;
    if (f < apoyo || mov < .01) w = land(cyc);
    else { const v = (f - apoyo) / (1 - apoyo), a = land(cyc), b = land(cyc + 1), e = sm(v); w = v3.lerp(a, b, e); up = Math.sin(PI * v) * mov; w[1] += up * (del ? .09 : .1); }
    /* parado: los pies bajo la cadera */
    if (mov < 1) { const q = c0, st = [q.x + Math.cos(q.yaw) * ox + Math.sin(q.yaw) * oz, 0, q.z - Math.sin(q.yaw) * ox + Math.cos(q.yaw) * oz]; st[1] = alt(st[0], st[2]) + .036; w = v3.lerp(st, w, mov); up *= mov; }
    pies[k] = m4.p(inv, w); alto[k] = up;
  }
  const bob = mov * (Math.abs(Math.sin(s / zan * TAU)) * .012 - .006);
  return { root, pies, alto, bob, lomo: Math.sin(s / zan * TAU) * .03 * mov };
}

/* ---------- shaders del lobo ---------- */
const LB_VS = `#version 300 es
precision highp float;
in vec3 aP,aN; in vec4 aW,aI; in float aF; uniform mat4 uVP,uB[27]; uniform float uSh,uT,uWind; out vec3 vW,vN,vR,vC; out float vF;
void main(){ mat4 M=uB[int(aI.x)]*aW.x+uB[int(aI.y)]*aW.y+uB[int(aI.z)]*aW.z+uB[int(aI.w)]*aW.w;
  vec3 p=(M*vec4(aP,1.)).xyz; vec3 n=normalize(mat3(M)*aN); vec3 comb=mat3(M)*normalize(vec3(-1.,-.55,0.)); comb=normalize(comb-n*dot(comb,n));
  float h=uSh, L=aF; vec3 wind=vec3(.7,0.,.3)*sin(uT*2.3+aP.x*9.+aP.y*7.)*.25*uWind;
  p+=n*L*h*1.05+comb*L*h*h*.75+vec3(0.,-1.,0.)*L*h*h*.35+wind*L*h*h;
  vW=p; vN=n; vR=aP; vC=comb; vF=L; gl_Position=uVP*vec4(p,1.); }`;
const LB_FS = `#version 300 es
${GL_COMUN}${GL_LUZ}
uniform float uSh,uBlanca,uHerida,uDens; uniform vec3 uK0,uK1,uK2,uOjoP; in vec3 vW,vN,vR,vC; in float vF; out vec4 o;
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y); float b=mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y); return mix(a,b,f.z); }
/* el color del pelaje según el sitio del cuerpo (en reposo) */
vec3 manto(vec3 r){ float lado=abs(r.z); float n=vn3(r*14.)*.6+vn3(r*41.)*.4;
  float silla=smoothstep(.80,.95,r.y+n*.06)*smoothstep(-.62,-.35,r.x)*smoothstep(.42,.12,r.x);
  float vientre=smoothstep(.80,.68,r.y-lado*.6+n*.05)*step(r.x,.30)+smoothstep(.62,.45,r.y)*.4;
  float cara=smoothstep(.025,.0,abs(r.y-1.06)-.035+(r.x-.62)*.15)*step(.55,r.x)+smoothstep(.04,.0,lado-.075)*step(.58,r.x)*smoothstep(1.11,1.05,r.y);
  float garganta=smoothstep(.95,.86,r.y)*step(.25,r.x)*step(r.x,.55)*smoothstep(.10,.0,lado-.02);
  float cejas=smoothstep(.012,.0,abs(r.y-1.165)-.008)*step(.6,r.x)*step(r.x,.66);
  float pata=smoothstep(.40,.15,r.y); float cola=smoothstep(-.80,-.86,r.x)*smoothstep(.5,.35,r.y);
  float oreja=smoothstep(1.2,1.26,r.y)*step(r.x,.52);
  vec3 c=uK0*(.85+.3*n); c=mix(c,uK1,silla*.85); c=mix(c,uK2,clamp(vientre+cara+garganta,0.,1.)); c=mix(c,uK2*.95,pata*.7); c=mix(c,uK1,cola*.9+oreja*.6+cejas*.5);
  /* la punta del hocico y los labios son negros también en ella: sin esto el hocico parece cortado a cuchillo */
  float punta=smoothstep(.045,.028,length((r-vec3(.81,1.05,0.))*vec3(1.,1.25,1.))), labio=smoothstep(.005,.0,abs(r.y-1.02+(r.x-.6)*.06)-.002)*smoothstep(.64,.72,r.x)*step(.03,lado);
  c=mix(c,vec3(.035,.03,.027),max(punta,labio*.6));
  /* el borde negro del párpado: sin él, la piel sin pelo alrededor del ojo se lee como un ojo de susto */
  float rim=smoothstep(.034,.02,length(vec3(r.x,r.y,abs(r.z))-uOjoP)); c=mix(c,vec3(.03,.026,.024),rim*.92);
  if(uBlanca>.5){ float man=uHerida*(smoothstep(.10,.0,length((r-vec3(-.18,.80,.15))*vec3(1.,1.4,1.))-.03+n*.05)+smoothstep(.05,.0,length(r-vec3(.19,.38,.12))-.02+n*.03)*.8);
    c=mix(c,vec3(.32,.06,.04),clamp(man,0.,1.)*.85); }
  return c; }
void main(){ vec3 n=normalize(vN); vec3 v=normalize(uCP-vW); float h=uSh;
  if(h>0.){ vec3 q=vR*uDens+vec3(vn3(vR*20.),vn3(vR*20.+7.),vn3(vR*20.+3.))*1.6; vec3 cid=floor(q); vec3 f=fract(q)-.5-(vec3(h31(cid),h31(cid+5.),h31(cid+9.))-.5)*.5; float hl=.45+.55*h31(cid+2.); if(h>hl) discard; if(length(f)>.5*(1.-h/hl)+.05) discard; }
  vec3 alb=manto(vR); float ao=mix(.32,1.,smoothstep(0.,.9,h)); if(vF<.008) ao=1.;
  float nl=dot(n,uSun); vec3 T=vC; vec3 H=normalize(uSun+v); float th=dot(T,H); float kk=sqrt(max(0.,1.-th*th));
  vec3 c=alb*(uSunC*(max(nl,0.)*.65+.15*max(nl+.35,0.))*ao+mix(uGnd,uAmb,n.y*.5+.5)*1.7*ao);
  c+=uSunC*alb*pow(kk,40.)*.25*h; c+=uSunC*(alb*.6+.04)*pow(max(dot(-v,uSun),0.),3.)*h*h*.55*(1.-max(dot(n,v),0.));
  o=fin(niebla(c,vW)); }`;
const LB_VSR = `#version 300 es
precision highp float; in vec3 aP,aN; in vec4 aK; uniform mat4 uVP,uHd; out vec3 vW,vN,vL; out float vK; out vec3 vC;
void main(){ vec3 p=(uHd*vec4(aP,1.)).xyz; vW=p; vN=normalize(mat3(uHd)*aN); vL=aP-aK.yzw; vK=aK.x; vC=aK.yzw; gl_Position=uVP*vec4(p,1.); }`;
const LB_FSR = `#version 300 es
${GL_COMUN}${GL_LUZ}
uniform float uOjo; uniform vec3 uK0,uIris; in vec3 vW,vN,vL,vC; in float vK; out vec4 o;
void main(){ vec3 n=normalize(vN); vec3 v=normalize(uCP-vW); vec3 c;
  if(vK<.5){ vec3 l=normalize(vL); float fw=dot(l,normalize(vec3(.75,.18,.62*sign(vC.z)))); float iris=smoothstep(.55,.62,fw), pupila=smoothstep(.86,.9,fw);
    c=mix(vec3(.10,.06,.035),uIris,iris); c=mix(c,vec3(.005),pupila); c*=.8+.4*vn(vL.xy*900.);
    float lid=(uOjo*2.-1.)*.0175; if(vL.y>lid) c=uK0*.55; else { c=c*(.25+.6*max(dot(n,uSun),0.))+mix(uGnd,uAmb,.6)*c; c+=uSunC*pow(max(dot(reflect(-v,n),uSun),0.),120.)*.9+cielo(reflect(-v,n))*.08; } }
  else { c=vec3(.012,.010,.010)*(.7+.6*vn(vL.xz*600.)); c+=uSunC*pow(max(dot(reflect(-v,n),uSun),0.),40.)*.12; c+=mix(uGnd,uAmb,.5)*.02; }
  o=fin(niebla(c,vW)); }`;
/* paletas: gris (macho) y blanca (ella) */
const LB_PAL = { gris: { k0: [.19, .185, .175], k1: [.045, .042, .04], k2: [.44, .40, .34], iris: [.75, .48, .12], blanca: 0 }, blanca: { k0: [.86, .85, .82], k1: [.70, .70, .70], k2: [.93, .91, .87], iris: [.50, .40, .20], blanca: 1 } };
function loboDraw(C, U, L) {
  const g = GLX.g, M = loboMalla(), P = glProg('lobo', LB_VS, LB_FS), R = glProg('lobo-ojo', LB_VSR, LB_FSR), pal = LB_PAL[L.pal || 'gris'];
  const B = loboHuesos(L.root, L.J);
  const mesh = glMesh('lobo', P, { aP: [M.P, 3], aN: [M.N, 3], aW: [M.W, 4], aI: [M.I, 4], aF: [M.FU, 1] }, M.idx);
  const pos = m4.p(L.root, [0, .8, 0]), dist = v3.len(v3.sub(pos, C.p)), n = L.n ?? Math.round(clamp(30 - dist * 1.2, 8, 26));
  const base = { ...U, uB: B, uBlanca: pal.blanca, uHerida: L.herida || 0, uDens: 300, uOjoP: M.OJO, uK0: pal.k0, uK1: pal.k1, uK2: pal.k2 };
  g.useProgram(P.p); const lb = P.loc.uB ?? (P.loc.uB = g.getUniformLocation(P.p, 'uB[0]')); g.uniformMatrix4fv(lb, false, B);
  for (let i = 0; i <= n; i++) { glUseLobo(P, base, i / n); glDraw(mesh); }
  const rmesh = glMesh('lobo-ojos', R, { aP: [M.RP, 3], aN: [M.RN, 3], aK: [M.RK, 4] });
  glUse(R, { ...U, uHd: B.subarray(LB_HEAD * 16, LB_HEAD * 16 + 16), uOjo: L.ojo ?? 1, uK0: pal.k0, uIris: pal.iris }); glDraw(rmesh);
}
function glUseLobo(P, U, h) { const { uB, ...rest } = U; glUse(P, { ...rest, uSh: h }); }
/* dónde está en el mundo una articulación (para atarle cosas: la tela en la boca) */
function loboPunto(L, nombre, off = [0, 0, 0]) { return m4.p(L.root, v3.add(L.J[nombre], off)); }
