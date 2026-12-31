/* =====================================================================
   EL LOBO EN LOW POLY
   El mismo esqueleto, las mismas poses y el mismo color por zonas que el lobo de pelo (10_lobo.js),
   con otra piel: la superficie fina simplificada a unos pocos miles de triángulos (cuádricas de error),
   los vértices de pelo largo sacados en punta (gorguera, mejillas, calzón, cola) y una cara, un color.
     LB_ESTILO       · 'lowpoly' | 'pelo'
     loboMallaLP()   · arma la malla una vez (FILM.load)
     loboDrawLP(C, U, L) · lo llama loboDraw cuando el estilo es low poly
   ===================================================================== */
const LB_ESTILO = 'lowpoly';
const lpH = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };

/* ---------- simplificar una malla cerrada: colapsar la arista que menos cambia la forma ----------
   Garland y Heckbert: cada vértice suma los planos de sus caras (una cuádrica); colapsar a→b cuesta
   la distancia al cuadrado del punto nuevo a todos esos planos. La cabeza pesa más: guarda más caras. */
function lbDecimar(pos, idx, meta, peso = () => 1) {
  const nv = pos.length / 3, P = Float64Array.from(pos), T = Int32Array.from(idx), nt = T.length / 3;
  const vivo = new Uint8Array(nt).fill(1), muerto = new Uint8Array(nv), ver = new Int32Array(nv), Q = new Float64Array(nv * 10);
  const VF = Array.from({ length: nv }, () => []);
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) VF[T[t * 3 + k]].push(t);
  const pv = v => [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]];
  const normal = (a, b, c) => v3.cross(v3.sub(b, a), v3.sub(c, a));
  for (let t = 0; t < nt; t++) {
    const a = pv(T[t * 3]), b = pv(T[t * 3 + 1]), c = pv(T[t * 3 + 2]), n0 = normal(a, b, c), L = v3.len(n0); if (L < 1e-12) continue;
    const n = v3.mul(n0, 1 / L), d = -v3.dot(n, a), m = v3.mul(v3.add(v3.add(a, b), c), 1 / 3), w = L * .5 * peso(m), q = [n[0] * n[0], n[0] * n[1], n[0] * n[2], n[0] * d, n[1] * n[1], n[1] * n[2], n[1] * d, n[2] * n[2], n[2] * d, d * d];
    for (let k = 0; k < 3; k++) { const o = T[t * 3 + k] * 10; for (let i = 0; i < 10; i++) Q[o + i] += q[i] * w; }
  }
  const err = (a, b, x, y, z) => { let e = 0; for (const v of [a, b]) { const o = v * 10;
    e += Q[o] * x * x + 2 * Q[o + 1] * x * y + 2 * Q[o + 2] * x * z + 2 * Q[o + 3] * x + Q[o + 4] * y * y + 2 * Q[o + 5] * y * z + 2 * Q[o + 6] * y + Q[o + 7] * z * z + 2 * Q[o + 8] * z + Q[o + 9]; } return e; };
  /* montículo binario de aristas, con versión para saltarse las caducadas */
  const H = []; const up = i => { while (i) { const p = (i - 1) >> 1; if (H[p].c <= H[i].c) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } };
  const down = i => { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < H.length && H[l].c < H[m].c) m = l; if (r < H.length && H[r].c < H[m].c) m = r; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m; } };
  const push = (a, b) => { const A = pv(a), B = pv(b), M = v3.lerp(A, B, .5); let best = null;
    for (const X of [A, B, M]) { const c = err(a, b, X[0], X[1], X[2]); if (!best || c < best.c) best = { c, a, b, va: ver[a], vb: ver[b], x: X }; }
    H.push(best); up(H.length - 1); };
  const pop = () => { const top = H[0], last = H.pop(); if (H.length) { H[0] = last; down(0); } return top; };
  const vecinos = v => { const S = new Set(); for (const t of VF[v]) if (vivo[t]) for (let k = 0; k < 3; k++) { const u = T[t * 3 + k]; if (u !== v) S.add(u); } return S; };
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const a = T[t * 3 + k], b = T[t * 3 + (k + 1) % 3]; if (a < b) push(a, b); }
  let vivas = nt;
  while (vivas > meta && H.length) {
    const e = pop(), { a, b } = e;
    if (muerto[a] || muerto[b] || ver[a] !== e.va || ver[b] !== e.vb) continue;
    const Na = vecinos(a), Nb = vecinos(b); if (!Na.has(b)) continue;
    let comun = 0; for (const u of Na) if (Nb.has(u)) comun++; if (comun !== 2) continue;   /* sigue siendo una superficie cerrada */
    let ok = true;
    for (const v of [a, b]) for (const t of VF[v]) { if (!vivo[t]) continue; const tv = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]]; if (tv.includes(a) && tv.includes(b)) continue;
      const pts = tv.map(pv), n0 = normal(...pts), q = tv.map((u, k) => (u === a || u === b) ? e.x : pts[k]), n1 = normal(...q);
      if (v3.dot(n0, n1) < .25 * v3.len(n0) * v3.len(n1) || v3.len(n1) < 1e-9) { ok = false; break; } }   /* ninguna cara se da la vuelta */
    if (!ok) continue;
    P[a * 3] = e.x[0]; P[a * 3 + 1] = e.x[1]; P[a * 3 + 2] = e.x[2];
    for (let i = 0; i < 10; i++) Q[a * 10 + i] += Q[b * 10 + i];
    for (const t of VF[b]) { if (!vivo[t]) continue; const o = t * 3;
      if (T[o] === a || T[o + 1] === a || T[o + 2] === a) { vivo[t] = 0; vivas--; continue; }
      for (let k = 0; k < 3; k++) if (T[o + k] === b) T[o + k] = a; VF[a].push(t); }
    VF[a] = [...new Set(VF[a].filter(t => vivo[t]))]; muerto[b] = 1; ver[a]++;
    for (const u of vecinos(a)) push(a, u);
  }
  const mapa = new Int32Array(nv).fill(-1), Po = [], To = [];
  for (let t = 0; t < nt; t++) if (vivo[t]) for (let k = 0; k < 3; k++) { const v = T[t * 3 + k]; if (mapa[v] < 0) { mapa[v] = Po.length / 3; Po.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); } To.push(mapa[v]); }
  return { P: Po, T: To };
}

/* ---------- la malla low poly ---------- */
let LB_LP = null;
function lbPiel(p) {
  const ds = LB_PRIM.map(q => lbPrimD(q, p)), dm = Math.min(...ds), wb = new Float32Array(LB_HUESOS.length); let fw = 0, fs = 0, co = [0, 0, 0];
  LB_PRIM.forEach((q, i) => { const w = Math.exp(-Math.max(0, ds[i] - dm) / .018); wb[q.h] += w; fw += w * q.fur; fs += w; co = v3.add(co, v3.mul(q.co, w)); });
  const top = [...wb.keys()].sort((a, b) => wb[b] - wb[a]).slice(0, 4), tw = top.reduce((s, h) => s + wb[h], 0);
  return { I: top, W: top.map(h => wb[h] / tw), fur: fw / fs, co: n3(co) };
}
function loboMallaLP(meta = 2600) {
  if (LB_LP) return LB_LP;
  const { pos, idx } = lbRedes(.014);
  /* la cabeza y las orejas guardan más caras; las patas y el tronco se quedan en planos grandes */
  const D = lbDecimar(pos, idx, meta, m => m[0] > .40 && m[1] > .95 ? (m[0] > .5 && m[1] > 1.08 && m[1] < 1.17 ? 18 : 7) : m[1] < .45 ? 2 : 1);
  const nv = D.P.length / 3, P0 = [], S = [], e = .004;
  const grad = p => n3([lbSdf([p[0] + e, p[1], p[2]]) - lbSdf([p[0] - e, p[1], p[2]]), lbSdf([p[0], p[1] + e, p[2]]) - lbSdf([p[0], p[1] - e, p[2]]), lbSdf([p[0], p[1], p[2] + e]) - lbSdf([p[0], p[1], p[2] - e])]);
  /* mechones: donde el pelo es largo, el vértice sale en punta hacia donde se peina (no en la cara) */
  const Pd = [];
  for (let v = 0; v < nv; v++) {
    const p = [D.P[v * 3], D.P[v * 3 + 1], D.P[v * 3 + 2]], k = lbPiel(p); P0.push(p); S.push(k);
    const cara = p[0] > .54 && p[1] > .98, r = lpH(v * 1.7, 3.1), L = Math.max(0, k.fur - .02) * (cara ? 0 : 1);
    Pd.push(v3.add(p, v3.add(v3.mul(grad(p), L * (.4 + .8 * r)), v3.mul(k.co, L * (.9 + 2.0 * r * r)))));
  }
  /* sin índices: cada cara con sus tres vértices, el centro (para el color) y un azar (para variar el tono) */
  const nt = D.T.length / 3, AP = new Float32Array(nt * 9), AW = new Float32Array(nt * 12), AI = new Float32Array(nt * 12), AR = new Float32Array(nt * 9), AK = new Float32Array(nt * 3);
  for (let t = 0; t < nt; t++) {
    const vs = [D.T[t * 3], D.T[t * 3 + 1], D.T[t * 3 + 2]], c = v3.mul(v3.add(v3.add(P0[vs[0]], P0[vs[1]]), P0[vs[2]]), 1 / 3), r = lpH(t * .37, 9.1);
    vs.forEach((v, k) => { const o = t * 3 + k; AP.set(Pd[v], o * 3); AR.set(c, o * 3); AK[o] = r; AW.set(S[v].W, o * 4); AI.set(S[v].I, o * 4); });
  }
  /* ojos y trufa: los ojos son esferas de pocas caras pegadas a la cabeza; la trufa ya es parte de la malla */
  const surf = (from, dir) => { let p = from; for (let i = 0; i < 200; i++) { if (lbSdf(p) > 0) break; p = v3.add(p, v3.mul(dir, .002)); } return p; };
  const OJOS = [1, -1].map(s => { const d = n3([.9, .22, .55 * s]); return { d, p: surf([.56, 1.12, 0], d) }; });
  const RP = [], RN = [], RK = [], ns = 10;
  for (const o of OJOS) { const c = v3.sub(o.p, v3.mul(o.d, .006)), r = [.018, .017, .018];
    for (let a = 0; a < ns; a++) for (let b = 0; b < ns; b++) { const q = (u, v) => { const th = u / ns * PI, ph = v / ns * TAU; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; };
      for (const [u, v] of [[a, b], [a + 1, b], [a + 1, b + 1], [a, b], [a + 1, b + 1], [a, b + 1]]) { const d = q(u, v); RP.push(c[0] + d[0] * r[0], c[1] + d[1] * r[1], c[2] + d[2] * r[2]); RN.push(...d); RK.push(0, ...c); } } }
  return LB_LP = { AP, AW, AI, AR, AK, nt, OJO: OJOS[0].p, RP: new Float32Array(RP), RN: new Float32Array(RN), RK: new Float32Array(RK) };
}

/* ---------- sombreado plano: la normal de cada cara sale de las derivadas de la posición ---------- */
const LP_VS = `#version 300 es
precision highp float;
in vec3 aP,aR; in vec4 aW,aI; in float aK; uniform mat4 uVP,uB[27]; out vec3 vW,vR; out float vK;
void main(){ mat4 M=uB[int(aI.x)]*aW.x+uB[int(aI.y)]*aW.y+uB[int(aI.z)]*aW.z+uB[int(aI.w)]*aW.w;
  vec3 p=(M*vec4(aP,1.)).xyz; vW=p; vR=aR; vK=aK; gl_Position=uVP*vec4(p,1.); }`;
const LP_FS = `#version 300 es
${GL_COMUN}${GL_LUZ}
uniform float uBlanca,uHerida; uniform vec3 uK0,uK1,uK2,uK3,uOjoP; in vec3 vW,vR; in float vK; out vec4 o;
${LB_FS.slice(LB_FS.indexOf('float h31'), LB_FS.indexOf('void main'))}
void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); vec3 v=normalize(uCP-vW); if(dot(n,v)<0.) n=-n;
  /* una cara, un color: el del centro de la cara en reposo, con la punta agutí repartida al azar entre caras */
  vec3 alb=manto(vR,.45+.38*vK,vK)*(.72+.24*vK);
  float nl=dot(n,uSun);
  vec3 c=alb*(uSunC*(max(nl,0.)*.62+.1*max(nl+.4,0.))+mix(uGnd,uAmb,n.y*.5+.5)*1.5);
  /* el borde a contraluz, que dibuja la silueta facetada */
  c+=uSunC*(alb*.7+.03)*pow(1.-max(dot(n,v),0.),3.)*max(dot(-v,uSun)+.35,0.)*.55;
  o=fin(niebla(c,vW)); }`;
function loboDrawLP(C, U, L) {
  const g = GLX.g, M = loboMallaLP(), P = glProg('lobo-lp', LP_VS, LP_FS), R = glProg('lobo-ojo', LB_VSR, LB_FSR), pal = LB_PAL[L.pal || 'gris'];
  const B = loboHuesos(L.root, L.J);
  const mesh = glMesh('lobo-lp', P, { aP: [M.AP, 3], aW: [M.AW, 4], aI: [M.AI, 4], aR: [M.AR, 3], aK: [M.AK, 1] });
  glUse(P, { ...U, uBlanca: pal.blanca, uHerida: L.herida || 0, uOjoP: M.OJO, uK0: pal.k0, uK1: pal.k1, uK2: pal.k2, uK3: pal.k3 });
  const lb = P.loc.uB ?? (P.loc.uB = g.getUniformLocation(P.p, 'uB[0]')); g.uniformMatrix4fv(lb, false, B);
  glDraw(mesh);
  const rmesh = glMesh('lobo-ojos-lp', R, { aP: [M.RP, 3], aN: [M.RN, 3], aK: [M.RK, 4] });
  glUse(R, { ...U, uHd: B.subarray(LB_HEAD * 16, LB_HEAD * 16 + 16), uOjo: L.ojo ?? 1, uK0: pal.k0, uIris: pal.iris }); glDraw(rmesh);
}
