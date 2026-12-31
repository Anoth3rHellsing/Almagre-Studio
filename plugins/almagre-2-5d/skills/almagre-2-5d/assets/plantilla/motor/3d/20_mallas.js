/* =====================================================================
   3D · MALLAS. Un Geo acumula vértices en la CPU (posición, normal, uv en cm, color); una Pieza agrupa Geos por material
   y los sube una vez a la GPU: todo lo quieto que comparte material es UNA llamada de dibujo.
   Las uv van en centímetros reales: un ladrillo mide lo mismo en cualquier muro, sin estirar nada.
   Las normales mandan: tri() da la vuelta a los triángulos que miran al revés, así ninguna primitiva sale «del revés».
   ===================================================================== */
class Geo {
  constructor() { this.p = []; this.n = []; this.t = []; this.c = []; this.i = []; this.B = caja0(); }
  v(p, n, uv, c) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.t.push(uv[0], uv[1]); const k = c || [255, 255, 255, 255]; this.c.push(k[0], k[1], k[2], k[3] ?? 255); cajaMas(this.B, p); return this.p.length / 3 - 1; }
  tri(a, b, c) {
    const P = k => [this.p[k * 3], this.p[k * 3 + 1], this.p[k * 3 + 2]], N = k => [this.n[k * 3], this.n[k * 3 + 1], this.n[k * 3 + 2]], A = P(a), g = v3.cruz(v3.menos(P(b), A), v3.menos(P(c), A)), m = v3.mas(v3.mas(N(a), N(b)), N(c));
    /* mundo zurdo (z hacia el fondo): de frente = producto vectorial contrario a la normal */
    if (v3.punto(g, m) > 0) this.i.push(a, c, b); else this.i.push(a, b, c);
  }
  quad(P, n, uv, c) { const N = typeof n[0] === 'number' ? [n, n, n, n] : n, k = P.map((p, i) => this.v(p, N[i], uv[i], c)); this.tri(k[0], k[1], k[2]); this.tri(k[0], k[2], k[3]); }
}
/* empaqueta a 32 bytes por vértice: pos 3f · normal 4×i16 · uv 2f · color 4×u8 */
function subeGeo(g) {
  const n = g.p.length / 3, ab = new ArrayBuffer(n * 32), f = new Float32Array(ab), s = new Int16Array(ab), u = new Uint8Array(ab);
  for (let i = 0; i < n; i++) { f.set([g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]], i * 8); for (let k = 0; k < 3; k++) s[i * 16 + 6 + k] = clamp(g.n[i * 3 + k], -1, 1) * 32767; f[i * 8 + 5] = g.t[i * 2]; f[i * 8 + 6] = g.t[i * 2 + 1]; for (let k = 0; k < 4; k++) u[i * 32 + 28 + k] = g.c[i * 4 + k]; }
  const M = { vao: gl.createVertexArray(), vb: gl.createBuffer(), ib: gl.createBuffer(), n: g.i.length, B: g.B.slice(), big: n > 65535 };
  gl.bindVertexArray(M.vao); gl.bindBuffer(gl.ARRAY_BUFFER, M.vb); gl.bufferData(gl.ARRAY_BUFFER, ab, gl.STATIC_DRAW); atribs();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, M.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, M.big ? new Uint32Array(g.i) : new Uint16Array(g.i), gl.STATIC_DRAW); gl.bindVertexArray(null); return M;
}
function atribs() {
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.SHORT, true, 32, 12);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 20); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 32, 28);
}
/* instancias: matrices 3×4 por filas + tinte. L = [{en, giro, inclina, alabeo, esc, tinte:[r,g,b]}] */
function subeInst(M, L, Mg) {
  L = L.map(o => ({ m: m4.mul(Mg, m4.pon(o)), tinte: o.tinte }));
  const d = new Float32Array(L.length * 16), u = new Uint8Array(d.buffer);
  L.forEach((o, i) => { const m = o.m; d.set([m[0], m[4], m[8], m[12], m[1], m[5], m[9], m[13], m[2], m[6], m[10], m[14]], i * 16); const c = o.tinte || [255, 255, 255]; u.set([c[0], c[1], c[2], 255], i * 64 + 48); });
  const vao = gl.createVertexArray(), ib = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, M.vb); atribs(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, M.ib);
  gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  for (let k = 0; k < 4; k++) { const a = 4 + k; gl.enableVertexAttribArray(a); if (k < 3) gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 64, k * 16); else gl.vertexAttribPointer(a, 4, gl.UNSIGNED_BYTE, true, 64, 48); gl.vertexAttribDivisor(a, 1); }
  gl.bindVertexArray(null); return { ...M, vao, inst: L.length, B: L.reduce((B, o) => { const b = cajaPor(M.B, o.m); cajaMas(B, b.slice(0, 3)); return cajaMas(B, b.slice(3)); }, caja0()) };
}
/* polígono simple [[x,y]…] → índices de triángulos (recorte de orejas) */
function orejas(P) {
  const n = P.length, V = [...Array(n).keys()], o = []; let ar = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]; } if (ar < 0) V.reverse();
  const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let tope = n * n;
  while (V.length > 2 && tope-- > 0) { for (let i = 0; i < V.length; i++) { const A = V[(i + V.length - 1) % V.length], B = V[i], C = V[(i + 1) % V.length]; if (cr(P[A], P[B], P[C]) <= 0) continue;
      if (V.some(k => k !== A && k !== B && k !== C && cr(P[A], P[B], P[k]) >= 0 && cr(P[B], P[C], P[k]) >= 0 && cr(P[C], P[A], P[k]) >= 0)) continue; o.push(A, B, C); V.splice(i, 1); break; } }
  return o;
}
const PIEZAS = { n: 0 };
/* rango de una medida: [a, b] tal cual, o centro + tamaño (en y, «en» es la BASE) */
function rangos(o) { if (o.x) return [o.x, o.y, o.z]; const e = o.en || [0, 0, 0], t = o.tam; return [[e[0] - t[0] / 2, e[0] + t[0] / 2], [e[1], e[1] + t[1]], [e[2] - t[2] / 2, e[2] + t[2] / 2]]; }
/* =====================================================================
   PIEZA: el constructor. Todas las primitivas aceptan mat (material), color [r,g,b] (tiñe) e id (nombre para el inspector).
   ===================================================================== */
class Pieza {
  constructor(f) { this.G = new Map(); this.M = m4.id(); this.objs = []; this.siembras = []; this.muros = []; this.sub = null; this.idn = null; if (f) f(this); }
  geo(mat) { mat = mat || MAT0(); let g = this.G.get(mat); if (!g) this.G.set(mat, g = new Geo()); return g; }
  /* todas las primitivas pasan por aquí: aplica la colocación del grupo y anota el objeto con nombre */
  pinta(o, f) {
    const g = this.geo(o.mat), i0 = g.p.length / 3, M = o.giro || o.inclina || o.alabeo ? null : this.M, t = new Geo(); f(t);
    let m = M; if (!M) { const e = o.en || (o.x ? [(o.x[0] + o.x[1]) / 2, o.y[0], (o.z[0] + o.z[1]) / 2] : [0, 0, 0]), a = m4.pon({ en: e, giro: o.giro, inclina: o.inclina, alabeo: o.alabeo }), b = m4.pon({ en: v3.por(e, -1) }); m = m4.mul(this.M, m4.mul(a, b)); }
    const c = o.color, n = t.p.length / 3, B = caja0(), W_ = g.p.length / 3;
    for (let k = 0; k < n; k++) { const p = m4.pto(m, [t.p[k * 3], t.p[k * 3 + 1], t.p[k * 3 + 2]]), q = v3.uni(m4.dir(m, [t.n[k * 3], t.n[k * 3 + 1], t.n[k * 3 + 2]])), cc = t.c.slice(k * 4, k * 4 + 4); g.v(p, q, [t.t[k * 2], t.t[k * 2 + 1]], c ? [cc[0] * c[0] / 255, cc[1] * c[1] / 255, cc[2] * c[2] / 255, cc[3]] : cc); cajaMas(B, p); }
    for (let k = 0; k < t.i.length; k++) g.i.push(t.i[k] + W_);
    const id = o.id || this.idn; if (id) { let ob = this.objs.find(q => q.id === id); if (!ob) this.objs.push(ob = { id, B: caja0() }); cajaMas(ob.B, B.slice(0, 3)); cajaMas(ob.B, B.slice(3)); }
    return this;
  }
  /* grupo: coloca un conjunto. en({en:[x,y,z], giro, esc, id}, p => {...}) */
  en(o, f) { const M = this.M, id = this.idn; this.M = m4.mul(M, m4.pon(o)); if (o.id) this.idn = o.id; f(this); this.M = M; this.idn = id; return this; }
  /* caja: {x:[a,b], y:[a,b], z:[a,b]} o {en:[x,yBase,z], tam:[ancho,alto,fondo]}. bisel: canto matado (cm) que recoge la luz.
     caras: {arriba, abajo, izq, der, frente (hacia la cámara), fondo}: otro material o false para no dibujarla */
  caja(o) {
    const R_ = rangos(o), d = R_.map(r => r[1] - r[0]), min = Math.min(...d), b = Math.min(o.bisel ?? (min > 6 ? .8 : 0), min / 3), C = o.caras || {}, NOM = [['izq', 0, 0], ['der', 0, 1], ['abajo', 1, 0], ['arriba', 1, 1], ['frente', 2, 0], ['fondo', 2, 1]];
    const uvDe = (ax, p) => ax === 0 ? [p[2], -p[1]] : ax === 1 ? [p[0], -p[2]] : [p[0], -p[1]];
    /* veta: 'x' | 'y' | 'z' hace correr la u de la textura por ese eje (patas y postes de madera) */
    const uvV = (ax, p) => { const v = 'xyz'.indexOf(o.veta), u = uvDe(ax, p); if (v < 0 || v === ax) return u; const w = 3 - ax - v; return [p[v], p[w]]; };
    const rel = p => [p[0] - R_[0][0], p[1] - R_[1][1], p[2] - R_[2][1]];
    const uvA = (ax, p) => { const q = uvV(ax, rel(p)); if (!o.ajusta) return q; const T = (o.mat || MAT0()), W_ = [d[ax === 0 ? 2 : 0], d[ax === 1 ? 2 : 1]]; return [q[0] / W_[0] * T.cm[0], q[1] / W_[1] * T.cm[1]]; };
    for (const [nm, ax, s] of NOM) { const cm = C[nm]; if (cm === false) continue; const u = (ax + 1) % 3, w = (ax + 2) % 3, n = [0, 0, 0]; n[ax] = s ? 1 : -1;
      const P = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([i, j]) => { const p = [0, 0, 0]; p[ax] = R_[ax][s]; p[u] = R_[u][i] + (i ? -b : b); p[w] = R_[w][j] + (j ? -b : b); return p; });
      this.pinta({ ...o, mat: cm && cm !== true ? cm : o.mat }, g => g.quad(P, n, P.map(p => uvA(ax, p)))); }
    if (b > 0) this.pinta(o, g => {
      const ptq = (sx, sy, sz, ax) => { const s = [sx, sy, sz]; return [0, 1, 2].map(k => k === ax ? R_[k][s[k]] : R_[k][s[k]] + (s[k] ? -b : b)); }, nq = (s, ax) => { const n = [0, 0, 0]; n[ax] = s[ax] ? 1 : -1; return n; };
      for (let e = 0; e < 3; e++) { const a = (e + 1) % 3, c = (e + 2) % 3; for (const i of [0, 1]) for (const j of [0, 1]) { const S = k => { const s = [0, 0, 0]; s[e] = k; s[a] = i; s[c] = j; return s; }, s0 = S(0), s1 = S(1), P = [ptq(...s0, a), ptq(...s1, a), ptq(...s1, c), ptq(...s0, c)], N = [nq(s0, a), nq(s1, a), nq(s1, c), nq(s0, c)]; g.quad(P, N, P.map(p => uvA(a, p))); } }
      for (let k = 0; k < 8; k++) { const s = [k & 1, k >> 1 & 1, k >> 2 & 1], q = [0, 1, 2].map(ax => { const p = ptq(...s, ax); return g.v(p, nq(s, ax), uvA(ax, p)); }); g.tri(...q); }
    });
    return this;
  }
  /* torno: perfil [[radio, y]…] de abajo arriba girado alrededor de y (jarrón, farola, taza, pata torneada). liso:false = aristas vivas */
  torno(o) {
    const [cx, cy, cz] = o.en || [0, 0, 0], P = o.perfil, L = o.lados ?? 24, seg = P.length - 1; let acc = 0; const A = [0]; for (let i = 1; i <= seg; i++) A.push(acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const nS = i => { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
    const nV = (i, s) => { const n = nS(s); if (o.liso === false) return n; const k = i === s ? s - 1 : s + 1; if (k < 0 || k >= seg) return n; const m = nS(k); if (n[0] * m[0] + n[1] * m[1] < .5) return n; const q = [n[0] + m[0], n[1] + m[1]], l = Math.hypot(...q) || 1; return [q[0] / l, q[1] / l]; };
    const Rm = Math.max(...P.map(p => p[0]));
    return this.pinta(o, g => { for (let s = 0; s < seg; s++) for (let k = 0; k < L; k++) { const e = (kk, i) => { const a = kk / L * TAU, n = nV(i, s), c = Math.cos(a), q = Math.sin(a); return [[cx + c * P[i][0], cy + P[i][1], cz + q * P[i][0]], [c * n[0], n[1], q * n[0]], [kk / L * TAU * Rm, -A[i]]]; };
      const V4 = [e(k, s), e(k + 1, s), e(k + 1, s + 1), e(k, s + 1)]; g.quad(V4.map(v => v[0]), V4.map(v => v[1]), V4.map(v => v[2])); } });
  }
  /* cilindro: {en:[x,yBase,z], r, r2 (arriba), alto, lados, tapas} */
  cilindro(o) { const r = o.r, q = o.r2 ?? r, h = o.alto, b = Math.min(o.bisel ?? .5, r / 3, h / 3); return this.torno({ ...o, perfil: [...(o.tapas === false ? [] : [[0, 0]]), [r - b, 0], [r, b], [q, h - b], [q - b, h], ...(o.tapas === false ? [] : [[0, h]])] }); }
  /* esfera: {en: CENTRO, r, esc:[x,y,z]} */
  esfera(o) { const e = o.esc || [1, 1, 1], n = o.lados ?? 20, h = Math.max(4, n >> 1), P = []; for (let i = 0; i <= h; i++) { const a = -PI / 2 + i / h * PI; P.push([Math.cos(a) * o.r, Math.sin(a) * o.r]); } return this.en({ en: o.en, esc: e }, s => s.torno({ mat: o.mat, color: o.color, id: o.id, perfil: P, lados: n })); }
  /* tubo a lo largo de puntos 3D: cables, barandillas, ramas. r número o función de 0…1 */
  tubo(o) {
    const P = o.pts, L = o.lados ?? 8, n = P.length, rr = i => typeof o.r === 'function' ? o.r(i / (n - 1)) : o.r ?? 1; let ac = 0;
    const F = P.map((p, i) => { const d = v3.uni(v3.menos(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)])), a = Math.abs(d[1]) > .95 ? [1, 0, 0] : [0, 1, 0], x = v3.uni(v3.cruz(a, d)); if (i) ac += v3.largo(v3.menos(p, P[i - 1])); return { p, x, y: v3.cruz(d, x), s: ac }; });
    return this.pinta(o, g => { for (let i = 0; i < n - 1; i++) for (let k = 0; k < L; k++) { const e = (j, kk) => { const a = kk / L * TAU, N = v3.mas(v3.por(F[j].x, Math.cos(a)), F[j].y, Math.sin(a)); return [v3.mas(F[j].p, N, rr(j)), N, [F[j].s, kk / L * TAU * rr(0)]]; }, V4 = [e(i, k), e(i, k + 1), e(i + 1, k + 1), e(i + 1, k)]; g.quad(V4.map(v => v[0]), V4.map(v => v[1]), V4.map(v => v[2])); } });
  }
  /* extruye un contorno [[x,y]…] (y arriba) de z a z+fondo: letras, siluetas, hastiales, arcos */
  extruye(o) {
    const [x, y, z] = o.en || [0, 0, 0], P = o.pts, f = o.fondo ?? 4, I = orejas(P), n = P.length; let ar = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]; } const sg = ar > 0 ? 1 : -1;
    return this.pinta(o, g => { for (const [zz, nz] of [[z, -1], [z + f, 1]]) { const k = P.map(p => g.v([x + p[0], y + p[1], zz], [0, 0, nz], [p[0], -p[1]])); for (let i = 0; i < I.length; i += 3) g.tri(k[I[i]], k[I[i + 1]], k[I[i + 2]]); }
      let s = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, N = [(b[1] - a[1]) / l * sg, -(b[0] - a[0]) / l * sg, 0]; g.quad([[x + a[0], y + a[1], z], [x + b[0], y + b[1], z], [x + b[0], y + b[1], z + f], [x + a[0], y + a[1], z + f]], N, [[s, 0], [s + l, 0], [s + l, f], [s, f]]); s += l; } });
  }
  /* panel de una cara mirando a la cámara (−z): cuadro, cartel, pantalla. La textura se ajusta entera; giro/inclina lo orientan */
  panel(o) { const [x, y, z] = o.en, [w, h] = o.tam, T = (o.mat || MAT0()).cm; return this.pinta(o, g => g.quad([[x - w / 2, y + h, z], [x + w / 2, y + h, z], [x + w / 2, y, z], [x - w / 2, y, z]], [0, 0, -1], [[0, 0], [T[0], 0], [T[0], T[1]], [0, T[1]]])); }
  /* suelo o techo: {x:[a,b], z:[a,b], y, abajo:true (mira hacia abajo: un techo), n (subdivisiones), alt:(x,z)=>altura (terreno)} */
  suelo(o) {
    const y = o.y ?? 0, s = o.abajo ? -1 : 1, nx = o.alt ? o.n ?? 64 : 1, nz = o.alt ? Math.max(1, Math.round(nx * (o.z[1] - o.z[0]) / (o.x[1] - o.x[0]))) : 1, h = o.alt || (() => 0), e = 4;
    return this.pinta(o, g => { const K = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = lerp(o.x[0], o.x[1], i / nx), z = lerp(o.z[0], o.z[1], j / nz), N = o.alt ? v3.uni([h(x - e, z) - h(x + e, z), 2 * e, h(x, z - e) - h(x, z + e)]) : [0, s, 0]; K.push(g.v([x, y + h(x, z), z], N, [x - o.x[0], o.z[1] - z])); }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; g.tri(a, a + 1, a + nx + 2); g.tri(a, a + nx + 2, a + nx + 1); } });
  }
  /* muro de (x,z) a (x,z), con huecos de verdad: huecos = [{u:[desde,hasta] cm a lo largo, y:[abajo,arriba]}].
     La cara buena mira a la DERECHA de quien camina de «de» a «a» (sala: fondo de izquierda a derecha). exterior: material de la cara de fuera. y: altura de la base (0; vale también y0) */
  muro(o) { { const q = [o.de, o.a].map(p => m4.pto(this.M, [p[0], 0, p[1]])); this.muros.push({ de: [q[0][0], q[0][2]], a: [q[1][0], q[1][2]], huecos: o.huecos || [] }); }
    const [ax, az] = o.de, [bx, bz] = o.a, L = Math.hypot(bx - ax, bz - az), g0 = o.grosor ?? 16, h = o.alto, d = [(bx - ax) / L, (bz - az) / L], n = [d[1], 0, -d[0]], H_ = o.huecos || [], y0 = o.y0 ?? o.y ?? 0;
    const at = (u, y, w) => [ax + d[0] * u - n[0] * w, y0 + y, az + d[1] * u - n[2] * w], U_ = [...new Set([0, L, ...H_.flatMap(q => q.u)])].filter(u => u >= 0 && u <= L).sort((a, b) => a - b), Y_ = [...new Set([0, h, ...H_.flatMap(q => q.y)])].filter(y => y >= 0 && y <= h).sort((a, b) => a - b);
    const libre = (u, y) => H_.some(q => u > q.u[0] && u < q.u[1] && y > q.y[0] && y < q.y[1]);
    this.pinta(o, g => { for (let i = 0; i < U_.length - 1; i++) for (let j = 0; j < Y_.length - 1; j++) { const [u0, u1] = [U_[i], U_[i + 1]], [v0, v1] = [Y_[j], Y_[j + 1]]; if (libre((u0 + u1) / 2, (v0 + v1) / 2)) continue; g.quad([at(u0, v1, 0), at(u1, v1, 0), at(u1, v0, 0), at(u0, v0, 0)], n, [[u0, h - v1], [u1, h - v1], [u1, h - v0], [u0, h - v0]]); } });
    if (o.exterior) this.pinta({ ...o, mat: o.exterior }, g => { for (let i = 0; i < U_.length - 1; i++) for (let j = 0; j < Y_.length - 1; j++) { const [u0, u1] = [U_[i], U_[i + 1]], [v0, v1] = [Y_[j], Y_[j + 1]]; if (libre((u0 + u1) / 2, (v0 + v1) / 2)) continue; g.quad([at(u0, v1, g0), at(u1, v1, g0), at(u1, v0, g0), at(u0, v0, g0)], v3.por(n, -1), [[u0, h - v1], [u1, h - v1], [u1, h - v0], [u0, h - v0]]); } });
    for (const q of H_) this.pinta({ ...o, mat: q.jamba || o.jamba || o.mat }, g => { const [u0, u1] = q.u, [v0, v1] = q.y, D3 = [d[0], 0, d[1]], c = (A, B, N, l) => g.quad([at(A[0], A[1], 0), at(B[0], B[1], 0), at(B[0], B[1], g0), at(A[0], A[1], g0)], N, [[0, 0], [l, 0], [l, g0], [0, g0]]);
      c([u0, v0], [u0, v1], D3, v1 - v0); c([u1, v0], [u1, v1], v3.por(D3, -1), v1 - v0); c([u0, v1], [u1, v1], [0, -1, 0], u1 - u0); if (v0 > .5) c([u0, v0], [u1, v0], [0, 1, 0], u1 - u0); });
    return this;
  }
  /* la misma pieza muchas veces en UNA llamada: siembra(pieza, [{en, giro, esc, tinte}…]). No cuenta para altura() ni para el inspector: no apoyes personajes encima */
  siembra(P, L) { if (L.length) this.siembras.push([P, L, this.M]); return this; }
  /* sube a la GPU (se llama sola la primera vez que se dibuja) */
  sube() {
    if (this.sub && this.sub.gl === GLK) return this.sub.L;
    const L = []; for (const [mat, g] of this.G) if (g.i.length) L.push({ mat, M: subeGeo(g) });
    for (const [P, I, Mg] of this.siembras) for (const q of P.sube()) L.push({ mat: q.mat, M: subeInst(q.M, I, Mg) });
    this.sub = { gl: GLK, L }; return L;
  }
  /* caja envolvente de todo lo quieto */
  caja3() { const B = caja0(); for (const g of this.G.values()) if (g.i.length) { cajaMas(B, g.B.slice(0, 3)); cajaMas(B, g.B.slice(3)); } for (const [P, I, Mg] of this.siembras) { const b = P.caja3(); for (const o of I) { const q = cajaPor(b, m4.mul(Mg, m4.pon(o))); cajaMas(B, q.slice(0, 3)); cajaMas(B, q.slice(3)); } } return B; }
  /* altura de la superficie más alta bajo (x, z) sin pasar de yMax: apoya personajes y utilería. −1e9 si no hay nada */
  altura(x, z, yMax = 1e9) {
    let best = -1e9; for (const [mat, g] of this.G) { if (mat.fantasma || mat.agua || mat.canto) continue; if (x < g.B[0] || x > g.B[3] || z < g.B[2] || z > g.B[5]) continue; const p = g.p, I = g.i;
      for (let k = 0; k < I.length; k += 3) { const a = I[k] * 3, b = I[k + 1] * 3, c = I[k + 2] * 3, x0 = p[a], z0 = p[a + 2], e1x = p[b] - x0, e1z = p[b + 2] - z0, e2x = p[c] - x0, e2z = p[c + 2] - z0, D = e1x * e2z - e2x * e1z; if (Math.abs(D) < 1e-6) continue; const px = x - x0, pz = z - z0, u = (px * e2z - e2x * pz) / D, v = (e1x * pz - px * e1z) / D; if (u < -1e-4 || v < -1e-4 || u + v > 1.0001) continue; const y = p[a + 1] + u * (p[b + 1] - p[a + 1]) + v * (p[c + 1] - p[a + 1]); if (y <= yMax && y > best) best = y; } }
    return best;
  }
}
const pieza = f => new Pieza(f);
