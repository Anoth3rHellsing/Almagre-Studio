/* =====================================================================
   3D · LUZ. Una escena da luz(t) → { sol, cielo, focos, ambiente, niebla, haz }. Todo función de t.
     sol    {az, el, col, k, sombra}   az: de dónde viene (0 fondo · 90 derecha · 180 detrás de la cámara · 270 izquierda); el: grados sobre el horizonte
     cielo  {arriba, horizonte, suelo, k, estrellas, nubes, nubeCol}  o  {hora}
     focos  [{en, col, k, radio, dir, cono (semiángulo), sombra, haz}]   k = luz a 1 m (1 ≈ la pintura con su color); máximo 8 (3 con sombra)
     haz    cuánto se ve el sol en el aire (0…3) · niebla {k, col, alto} · ambiente: multiplica la luz del cielo · rebote: refuerza la luz rebotada de un interior con gi (3; 1 = física, más oscura)
   ===================================================================== */
const dirSol = s => s.de ? v3.uni(s.de) : [Math.sin(s.az * RAD) * Math.cos(s.el * RAD), Math.sin(s.el * RAD), Math.cos(s.az * RAD) * Math.cos(s.el * RAD)];
/* la luz entera de Almagre a una hora (0…24): sol o luna, cielo, estrellas. o: {az, k, nubes, haz, niebla, focos, ambiente} */
function horaLuz(h, o = {}) {
  const C = cieloHora(h), n = C.night, dia = 1 - n, el = n > .5 ? 42 : Math.max(5, C.sun * 58);
  return { sol: { az: o.az ?? (n > .5 ? 300 : lerp(100, 260, clamp((h - 6) / 14))), el: o.el ?? el, col: n > .5 ? [150, 176, 230] : C.sunCol, k: (o.k ?? 1) * (n > .5 ? .22 * clamp((n - .5) * 2) : 1.5 * clamp((C.sun - .02) * 5) * dia) },
    cielo: { arriba: C.top, horizonte: C.bot, suelo: mixc(C.bot, [70, 60, 56], .6), k: 1, estrellas: clamp(n * 1.6 - .6), nubes: o.nubes ?? .5, nubeCol: mixc([255, 250, 244], C.bot, .35 + n * .5) }, ambiente: o.ambiente ?? .75, focos: o.focos || [], haz: o.haz ?? 0, niebla: o.niebla };
}
function luzNorm(L) {
  const c = L.cielo && L.cielo.hora !== undefined ? { ...horaLuz(L.cielo.hora).cielo, ...L.cielo } : L.cielo || {}, k = c.k ?? 1, s = L.sol;
  const R_ = { dir: s ? dirSol(s) : [0, 1, 0], sol: s ? v3.por(lin(s.col || [255, 240, 214]), (s.k ?? 1)) : [0, 0, 0], solSombra: !s || s.sombra !== false, solR: s && s.disco !== undefined ? s.disco : 1.6, arriba: v3.por(lin(c.arriba || [120, 160, 214]), k), hor: v3.por(lin(c.horizonte || c.arriba || [226, 224, 214]), k), suelo: v3.por(lin(c.suelo || [96, 84, 74]), k), estrellas: c.estrellas || 0, nubes: c.nubes || 0, nube: v3.por(lin(c.nubeCol || [255, 252, 246]), k), amb: L.ambiente ?? 1, haz: L.haz || 0, rebote: L.rebote ?? 3, F: [], sombraR: L.sombraR };
  const N = L.niebla; R_.niebla = N ? N.k ?? .3 : 0; R_.nieblaCol = N && N.col ? lin(N.col) : R_.hor; R_.nieblaAlto = N && N.alto || 1e6;
  for (const f of L.focos || []) if (f && (f.k ?? 1) > .001) R_.F.push({ en: f.en, col: v3.por(lin(f.col || [255, 214, 160]), f.k ?? 1), radio: f.radio ?? 500, dir: f.dir ? v3.uni(f.dir) : [0, -1, 0], cono: f.cono, sombra: !!f.sombra && !!f.cono, haz: f.haz || 0 });
  return R_;
}
/* =====================================================================
   REBOTE: rejilla de sondas. En la carga, cada sonda mira en las seis direcciones y guarda qué luz le llega (cielo, sol y lámparas por
   separado, con dos rebotes). Al dibujar se suman con la intensidad de ese instante: si la lámpara baja, su rebote baja con ella.
   ===================================================================== */
const SONDA_PX = 16;
function horneaGI(E) {
  const o = E.gi === true ? {} : E.gi, B = o.caja ? [o.caja.x[0], o.caja.y[0], o.caja.z[0], o.caja.x[1], o.caja.y[1], o.caja.z[1]] : E.q.caja3(), T = [B[3] - B[0], B[4] - B[1], B[5] - B[2]], paso = o.paso ?? 110;
  const n = o.n || [clamp(Math.round(T[0] / paso), 2, 8), clamp(Math.round(T[1] / paso), 2, 4), clamp(Math.round(T[2] / paso), 2, 8)], NP = n[0] * n[1] * n[2], S = SONDA_PX, COL = 48, rows = Math.ceil(NP * 6 / COL), F = fbo(COL * S, rows * S, { z: true });
  /* el instante más brillante de cada grupo a lo largo de la película: con él se hornea */
  const DUR = E.dur || (typeof FILM !== 'undefined' && FILM.DUR) || 1, sum = v => v[0] + v[1] + v[2], M_ = [...Array(13).keys()].map(i => luzNorm(E.luz(i / 12 * DUR))), top = f => M_.reduce((a, b) => f(b) > f(a) + 1e-6 ? b : a), Lc = top(l => sum(l.arriba) + sum(l.hor)), Ls = top(l => sum(l.sol)), Lf = top(l => l.F.reduce((s, f) => s + sum(f.col), 0));
  const cero = [0, 0, 0], sin = { sol: cero, F: [], enGI: 1 }, osc = { enGI: 1, arriba: cero, hor: cero, suelo: cero, estrellas: 0, nubes: 0 }, G = [{ L: { ...Lc, ...sin }, g0: [0, 0, 0, 0], g1: [0, 1, 0, 0] }, { L: { ...Ls, ...osc, F: [] }, g0: [1, 0, 0, 0], g1: [1, 1, 0, 0] }, { L: { ...Lf, ...osc, sol: cero }, g0: [1, 0, 1, 0], g1: [1, 1, 1, 0] }];
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], P = m4.persp(90, 1, 2, Math.max(...T) * 4 + 4000), V_ = dirs.map(d => m4.vista([0, 0, 0], d)), pos = []; for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) pos.push([B[0] + (i + .5) / n[0] * T[0], B[1] + (j + .5) / n[1] * T[1], B[2] + (k + .5) / n[2] * T[2]]);
  const W_ = [], D_ = []; let sw = 0; for (let f = 0; f < 6; f++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = (x + .5) / S * 2 - 1, b = (y + .5) / S * 2 - 1, w = Math.pow(1 + a * a + b * b, -1.5); W_.push(w); sw += w; D_.push(v3.uni(v3.mas(v3.mas(V_[f].f, V_[f].r, a), V_[f].u, b))); }
  const GI = E.GI = { B, T, n, V: [], ref: [Lc, Ls, Lf], tex: gl.createTexture(), mix: new Float32Array(NP * 3 * 4), clave: '' }, items = E.q.sube().filter(q => !q.mat.agua && q.mat.alfa !== 'mezcla').map(q => ({ ...q, m: M_ID })), buf = new Float32Array(F.w * F.h * 4);
  gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_3D, GI.tex); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_3D, k, v);
  const caras = (L, grupo, conVol, cielo) => {
    sombras(L, items, { ojo: v3.mez(B.slice(0, 3), B.slice(3), .5), f: [0, 0, 1] }, E); aFbo(F); gl.enable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 1);
    for (let q = 0; q < NP * 6; q++) { const f = q % 6, p = pos[q / 6 | 0], x = (q % COL) * S, y = (q / COL | 0) * S; gl.viewport(x, y, S, S); gl.scissor(x, y, S, S); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const VP = m4.mul(P, m4.mul(V_[f], m4.pon({ en: v3.por(p, -1) }))), cam = { VP, ojo: p, inv: null, GI: conVol ? GI : null };
      dibuja(items, cam, L, 0, { sonda: true, grupo, doble: true }); if (cielo) { cam.inv = m4.inv(VP); pintaCielo(cam, L, 0, L.amb, true); } }
    gl.disable(gl.SCISSOR_TEST); gl.readPixels(0, 0, F.w, F.h, gl.RGBA, gl.FLOAT, buf);
    const out = new Float32Array(NP * 12), mal = new Uint8Array(NP);
    for (let q = 0; q < NP; q++) { const c = new Float32Array(12); let dentro = 0; for (let f = 0; f < 6; f++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = f * S * S + y * S + x, w = W_[h] / sw, d = D_[h], fq = q * 6 + f, k = ((((fq / COL | 0) * S + y) * F.w) + (fq % COL) * S + x) * 4; if (buf[k + 3] < .5) { dentro += w; continue; } for (let c3 = 0; c3 < 3; c3++) { const v = buf[k + c3] * w; c[c3 * 4] += 3 * v * d[0]; c[c3 * 4 + 1] += 3 * v * d[1]; c[c3 * 4 + 2] += 3 * v * d[2]; c[c3 * 4 + 3] += v; } } out.set(c, q * 12); mal[q] = dentro > .3 ? 1 : 0; }
    /* sondas dentro de un mueble o de un muro: toman la media de sus vecinas buenas */
    for (let v = 0; v < 6 && mal.some(x => x); v++) { const M2 = mal.slice(); for (let q = 0; q < NP; q++) if (mal[q]) { const i = q % n[0], j = (q / n[0] | 0) % n[1], k = q / (n[0] * n[1]) | 0, a = new Float32Array(12); let m = 0; for (const [x, y, z] of dirs) { const X = i + x, Y = j + y, Z = k + z; if (X < 0 || Y < 0 || Z < 0 || X >= n[0] || Y >= n[1] || Z >= n[2]) continue; const r = Z * n[0] * n[1] + Y * n[0] + X; if (mal[r]) continue; m++; for (let e = 0; e < 12; e++) a[e] += out[r * 12 + e]; } if (m) { for (let e = 0; e < 12; e++) out[q * 12 + e] = a[e] / m; M2[q] = 0; } } mal.set(M2); }
    return out;
  };
  for (const g of G) { const nada = g !== G[0] && sum(g.L.sol) + g.L.F.length === 0 && !(g === G[2] && items.some(q => q.mat.emite)); if (nada) { GI.V.push(null); continue; } let v = caras(g.L, g.g0, false, g === G[0]); subeVol(GI, v); const reb = o.rebotes ?? 2; for (let r = 0; r < reb; r++) { v = caras(g.L, g.g1, true, g === G[0]); subeVol(GI, v); } GI.V.push(v); }
  GI.clave = ''; fboFuera(F); return GI;
}
function subeVol(GI, v) { const [a, b, c] = GI.n, NP = a * b * c, m = GI.mix; for (let q = 0; q < NP; q++) for (let k = 0; k < 3; k++) for (let e = 0; e < 4; e++) m[(k * NP + q) * 4 + e] = v[q * 12 + k * 4 + e]; gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_3D, GI.tex); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA16F, a, b, c * 3, 0, gl.RGBA, gl.FLOAT, m); }
/* mezcla de los tres grupos con la luz de este instante (solo se resube si cambió) */
function mezclaGI(GI, L) {
  const sum = v => v[0] + v[1] + v[2], r = (a, b) => [0, 1, 2].map(i => b[i] > 1e-5 ? a[i] / b[i] : 0), [c, s, f] = GI.ref, tot = l => l.F.reduce((q, x) => v3.mas(q, x.col), [0, 0, 0]);
  const cielo = l => v3.por(v3.mas(l.arriba, l.hor), l.amb), k = [r(cielo(L), cielo(c)), r(L.sol, s.sol), f.F.length ? r(tot(L), tot(f)) : [1, 1, 1]], cl = k.map(v => v.map(x => x.toFixed(3))).join(); if (cl === GI.clave) return; GI.clave = cl;
  const v = new Float32Array(GI.n[0] * GI.n[1] * GI.n[2] * 12); GI.V.forEach((g, i) => { if (g) for (let q = 0; q < v.length; q++) v[q] += g[q] * k[i][(q % 12) >> 2]; }); subeVol(GI, v);
}
