/* =====================================================================
   3D · DIBUJO. Orden de un cuadro: sombras → reflejo plano → opaco (con z-buffer) → cielo → transparente y partículas →
   oclusión y haces a media resolución → destello → desenfoque de lente → acabado (tono, tinta, papel, viñeta) → lienzo de la película.
   ===================================================================== */
const M_ID = m4.id(); let SOMT = null, CAMU = null, VER = 0;
const defsMat = m => [m.alfa === 'corte' && 'CORTE', m.doble && 'DOBLE', m.agua && 'AGUA', m.alfa === 'mezcla' && 'MEZCLA'].filter(Boolean).join(' ');
/* mapa de relieve de una pintura (una vez) */
const RELS = new WeakMap();
function relDe(mat) {
  let r = RELS.get(mat.c); if (r && r.gl === GLK) return r.t; const e = Math.min(1, 2048 / Math.max(mat.c.width, mat.c.height)), w = Math.max(2, mat.c.width * e | 0), h = Math.max(2, mat.c.height * e | 0), prev = gl.getParameter(gl.FRAMEBUFFER_BINDING), F = fbo(w, h, { byte: true }), src = texDe(mat.c, { pixel: mat.pixel, repite: mat.repite }), vp = gl.getParameter(gl.VIEWPORT), st = [gl.DEPTH_TEST, gl.BLEND, gl.CULL_FACE, gl.SCISSOR_TEST].map(q => [q, gl.isEnabled(q)]); st.forEach(([q]) => gl.disable(q));
  gl.colorMask(true, true, true, true); pasada(programa('rel', VS_LLENA, GLSL.relF), F, { uMapa: src, uPx: [1 / w, 1 / h], uCm: mat.cm }); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, F.c); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.deleteFramebuffer(F.f); gl.bindFramebuffer(gl.FRAMEBUFFER, prev); gl.viewport(...vp); st.forEach(([q, on]) => on ? gl.enable(q) : gl.disable(q)); RELS.set(mat.c, { t: F.c, gl: GLK }); return F.c;
}
const texMat = m => m.c ? texDe(m.c, { pixel: m.pixel, repite: m.repite, vivo: m.vivo }) : tex1();
/* uniformes de luz comunes */
function uLuz(P, L, t, cam, GI) {
  const F = L.F.slice(0, 8), a4 = new Float32Array(32), d4 = new Float32Array(32), c3 = new Float32Array(24), sm = new Float32Array(8), hz = new Float32Array(8);
  F.forEach((f, i) => { a4.set([...f.en, f.radio], i * 4); d4.set([...f.dir, f.cono ? Math.cos(f.cono * RAD) : -2], i * 4); c3.set(f.col, i * 3); sm[i] = f.capa || 0; hz[i] = f.haz; });
  uni(P, { uOjo: cam.ojo, uSolDir: L.dir, uSolCol: L.sol, uCielo: L.arriba, uHoriz: L.hor, uSuelo: L.suelo, uAmbK: L.amb, uRebote: L.enGI ? 1 : L.rebote, uT: t, uNiebla: L.niebla, uNieblaCol: L.nieblaCol, uNieblaAlto: L.nieblaAlto, uNF: F.length, uFpos: a4, uFdir: d4, uFcol: c3, uFsom: sm, uFhaz: hz, uSom: SOMT && SOMT.t, uSM0: L.SM ? L.SM[0] : M_ID, uSM1: L.SM && L.SM[1] || M_ID, uSM2: L.SM && L.SM[2] || M_ID, uSM3: L.SM && L.SM[3] || M_ID, uSolSom: L.solSombra ? L.texel || 1 : 0, uSomPx: 1 / CAL.sombra });
  if (GI) uni(P, { uVol: GI.tex, uVol0: GI.B.slice(0, 3), uVolT: GI.T, uVolN: GI.n, uVolOn: 1 }); else uni(P, { uVolOn: 0, uVol: vol1(), uVolT: [1, 1, 1], uVolN: [1, 1, 1] });
}
let VOL1 = null; function vol1() { if (!VOL1 || VOL1.gl !== GLK) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_3D, t); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, 1, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); VOL1 = { gl: GLK, t }; } return VOL1.t; }
/* ¿la caja se ve desde esta cámara? */
function seVe(B, VP) { const Q = esquinas(B).map(p => m4.clip(VP, p)); for (let e = 0; e < 3; e++) { if (Q.every(q => q[e] > q[3]) || Q.every(q => q[e] < -q[3])) return false; } return true; }
/* dibuja una lista de {mat, M, m}. o: sonda, grupo, vol, doble, espejo (pasada reflejada), corta, transp */
function dibuja(L_, cam, L, t, o = {}) {
  const V = [...L_].sort((a, b) => o.transp ? b.dist - a.dist : (defsMat(a.mat) + (a.M.inst ? 1 : 0)).localeCompare(defsMat(b.mat) + (b.M.inst ? 1 : 0)) || a.mat.n - b.mat.n); let P0 = null, mat0 = null; const GI = cam.GI || null;
  if (!o.sonda) for (const q of V) if (q.mat.relieve && q.mat.c) relDe(q.mat);   // antes de empezar: hornear un relieve cambia de programa
  for (const q of V) {
    if (!q.B) q.B = q.m === M_ID ? q.M.B : cajaPor(q.M.B, q.m); if (!seVe(q.B, cam.VP)) continue;
    const mt = q.mat, P = programa('mundo', GLSL.mundoV, GLSL.comun + GLSL.luz + GLSL.mundoF, defsMat(mt) + (q.M.inst ? ' INST' : ''));
    if (P !== P0) { gl.useProgram(P.p); uLuz(P, L, t, cam, GI); uni(P, { uVP: cam.VP, uSonda: o.sonda ? 1 : 0, uGrupo: o.grupo || [1, 1, 1, 1], uCorta: o.corta || [0, 0, 0, 1], uPant: [RT.hw || 1, RT.hh || 1], uZnf: [cam.n || 5, cam.lejos || 1e4], uEspejoT: o.espejo || !RT.esp ? tex1() : RT.esp.c, uZ: o.transp ? RT.hd.z : tex1(), uRacha: .6 }); P0 = P; mat0 = null; }
    if (mt !== mat0) { uni(P, { uMapa: texMat(mt), uRel: mt.relieve && mt.c && !o.sonda ? relDe(mt) : tex1(), uUV: [1 / mt.cm[0], 1 / mt.cm[1]], uCol: lin(mt.color), uEmite: mt.emite ? v3.por(lin(mt.emite), mt.emiteK) : [0, 0, 0], uRelieve: mt.c && !o.sonda ? mt.relieve : 0, uRug: mt.rug, uBrillo: mt.brillo, uSuave: mt.suave, uOp: mt.op, uAlfaC: mt.corte ?? .5, uEspejo: o.espejo || o.sonda ? 0 : mt.espejo, uClaro: mt.claro ? lin(mt.claro) : [0, 0, 0], uHondo: mt.hondo || 90, uOla: mt.ola ?? 1, uCorre: mt.corre ?? 1, uViento: mt.viento, uMezcla: mt.agua ? 0 : 1 }); if (mt.doble || o.doble) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE); mat0 = mt; }
    if (mt.emiteF) uni(P, { uEmite: v3.por(lin(mt.emite), mt.emiteK * mt.emiteF(t)) });
    uni(P, { uM: q.m }); malla(q.M);
  }
}
function malla(M) { gl.bindVertexArray(M.vao); const ty = M.big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT; if (M.inst) gl.drawElementsInstanced(gl.TRIANGLES, M.n, ty, 0, M.inst); else gl.drawElements(gl.TRIANGLES, M.n, ty, 0); EST.llamadas++; EST.tris += M.n / 3 * (M.inst || 1); }
/* ---------- sombras: capa 0 el sol (ortográfica, ajustada a lo que se ve y cuantizada para que no tiemble), 1–3 focos ---------- */
function sombras(L, items, cam, E) {
  const N = CAL.sombra; if (!SOMT || SOMT.n !== N || SOMT.gl !== GLK) { if (SOMT && SOMT.gl === GLK) { gl.deleteTexture(SOMT.t); gl.deleteFramebuffer(SOMT.f); } const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.DEPTH_COMPONENT32F, N, N, 4); for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v); SOMT = { t, n: N, f: gl.createFramebuffer(), gl: GLK }; }
  L.SM = [M_ID]; const C = items.filter(q => q.mat.sombra !== false && q.mat.alfa !== 'mezcla' && !q.mat.agua), pinta = (k, VP) => { gl.bindFramebuffer(gl.FRAMEBUFFER, SOMT.f); gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, SOMT.t, 0, k); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.viewport(0, 0, N, N); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 3); let P0 = null;
    for (const q of C) { if (!q.B) q.B = q.m === M_ID ? q.M.B : cajaPor(q.M.B, q.m); if (!seVe(q.B, VP)) continue; const mt = q.mat, P = programa('sombra', GLSL.mundoV, GLSL.sombraF, (mt.alfa === 'corte' ? 'CORTE' : '') + (q.M.inst ? ' INST' : '')); if (P !== P0) { gl.useProgram(P.p); uni(P, { uVP: VP, uT: L.t || 0, uRacha: .6, uCorta: [0, 0, 0, 1] }); P0 = P; } uni(P, { uMapa: mt.alfa === 'corte' ? texMat(mt) : tex1(), uUV: [1 / mt.cm[0], 1 / mt.cm[1]], uAlfaC: mt.corte ?? .5, uViento: mt.viento, uM: q.m }); malla(q.M); } gl.disable(gl.POLYGON_OFFSET_FILL); };
  if (L.solSombra && L.sol[0] + L.sol[1] + L.sol[2] > 0) {
    const V = m4.vista(v3.por(L.dir, 1), [0, 0, 0]), Bs = E.caja || (E.caja = E.q.caja3()), R_ = L.sombraR || E.sombraR || 1500, ce = v3.mas(cam.ojo, cam.f, R_ * .8), A = esquinas(Bs).map(p => m4.pto(V, p)).reduce((b, p) => cajaMas(b, p), caja0()), c = m4.pto(V, ce); let x0 = Math.max(A[0], c[0] - R_), x1 = Math.min(A[3], c[0] + R_), y0 = Math.max(A[1], c[1] - R_), y1 = Math.min(A[4], c[1] + R_); if (x1 - x0 < 10 || y1 - y0 < 10) { x0 = c[0] - R_; x1 = c[0] + R_; y0 = c[1] - R_; y1 = c[1] + R_; }
    /* lado constante y centro cuantizado a un texel: la sombra no hierve al mover la cámara */
    const s = Math.ceil(Math.max(x1 - x0, y1 - y0) / 50) * 50 + 20, tx = s / N, cx = Math.round((x0 + x1) / 2 / tx) * tx, cy = Math.round((y0 + y1) / 2 / tx) * tx, zs = [A[2] - 200, A[5] + 200]; L.texel = Math.max(.7, tx * 1.5); L.SM[0] = m4.mul(m4.orto(cx - s / 2, cx + s / 2, cy - s / 2, cy + s / 2, zs[0], zs[1]), V); pinta(0, L.SM[0]);
  }
  let k = 1; for (const f of L.F) { f.capa = 0; if (!f.sombra || k > 3) continue; f.capa = k; L.SM[k] = m4.mul(m4.persp(Math.min(150, f.cono * 2 + 4), 1, 8, f.radio), m4.vista(f.en, v3.mas(f.en, f.dir))); pinta(k, L.SM[k]); k++; }
}
/* ---------- cielo ---------- */
function pintaCielo(cam, L, t, k = 1, sonda) { const P = programa('cielo', VS_LLENA.replace('0., 1.)', '1., 1.)'), GLSL.comun + GLSL.luz + GLSL.cieloF); gl.useProgram(P.p); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.disable(gl.CULL_FACE); uLuz(P, L, t, cam, null); const s = L.sol[0] + L.sol[1] + L.sol[2]; uni(P, { uInvVP: cam.inv, uEstrellas: L.estrellas, uNubes: L.nubes, uNubeCol: L.nube, uSolR: L.solR * RAD, uDiscoCol: sonda || s <= 0 ? [0, 0, 0] : v3.por(L.sol, 1 / Math.max(.4, s / 3)), uDiscoDir: L.dir, uGrupoC: k }); gl.bindVertexArray(VAO0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS); gl.depthMask(true); EST.llamadas++; }
/* ---------- partículas ---------- */
const PTIPO = { polvo: 0, nieve: 1, lluvia: 2, hojas: 3, chispas: 4, humo: 5, luciernagas: 6, burbujas: 7 };
const PBASE = { polvo: { n: 500, tam: [.12, .38], a: .8, col: [255, 236, 200] }, nieve: { n: 1400, tam: [.7, 1.8], cae: 70, a: .95, col: [255, 255, 255] }, lluvia: { n: 1600, tam: [.35, .5], cae: 900, a: .35, col: [200, 216, 236] }, hojas: { n: 60, tam: [3, 6], cae: 45, viento: 1, a: 1, col: [214, 120, 50], col2: [236, 190, 80] }, chispas: { n: 40, tam: [.4, .9], a: 1, col: [255, 170, 60], col2: [255, 240, 170], luz: false, brillo: 6, vida: 1.1, viento: 1.6 }, humo: { n: 40, tam: [10, 26], a: .16, col: [220, 220, 224], vida: 5 }, luciernagas: { n: 30, tam: [.8, 1.6], a: 1, col: [200, 255, 120], luz: false, brillo: 5 }, burbujas: { n: 60, tam: [.8, 2.6], a: .8, col: [230, 250, 255], vida: 5 } };
function pintaPart(q, cam, L, t, GI) {
  const o = { ...PBASE[q.tipo], ...q }, B = o.x ? [o.x, o.y, o.z] : rangos(o), P = programa('part', GLSL.luz + GLSL.partV, GLSL.partF), b = o.brillo ?? 1; if (PTIPO[q.tipo] === undefined) throw new Error(`partículas «${q.tipo}»: usa ${Object.keys(PTIPO).join(', ')}`);
  gl.useProgram(P.p); gl.disable(gl.CULL_FACE); uLuz(P, L, t, cam, GI); uni(P, { uVP: cam.VP, uCA: B.map(r => r[0]), uCT: B.map(r => Math.max(1, r[1] - r[0])), uCR: cam.V.r, uCU: q.tipo === 'lluvia' ? [0, 1, 0] : cam.V.u, uTam: [o.tam[0], o.tam[1], o.cae || 0, o.viento || 0], uTipo: PTIPO[q.tipo], uPCol: v3.por(lin(o.col), b), uPCol2: v3.por(lin(o.col2 || o.col), b), uPA: o.a, uAltoPx: RT.hh, uPluz: o.luz === false ? 0 : 1, uSem: o.semilla ?? 1, uVida: o.vida || 4, uZ: RT.hd.z, uZnf: [cam.n, cam.lejos] });
  gl.bindVertexArray(VAO0); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, o.n); EST.llamadas++; EST.tris += o.n * 2;
}
/* ---------- búferes del cuadro ---------- */
function preparaRT() {
  if (RT.w === W && RT.h === H && RT.gl === GLK) return; if (RT.gl === GLK) { [RT.ms, RT.hd, RT.esp, RT.a, RT.b, RT.p, ...(RT.fl || [])].forEach(fboFuera); }
  GLC.width = W; GLC.height = H; const w = Math.max(16, Math.round(W * CAL.esc)), h = Math.max(16, Math.round(H * CAL.esc)), m = [w >> 1, h >> 1]; RT = { w: W, h: H, hw: w, hh: h, gl: GLK, ms: fbo(w, h, { ms: CAL.msaa, z: true }), hd: fbo(w, h, { z: 'tex' }), a: fbo(...m), b: fbo(...m), p: fbo(w, h), fl: [] };
  for (let i = 0, x = m[0], y = m[1]; i < 5 && y > 8; i++, x >>= 1, y >>= 1) RT.fl.push(fbo(x, y));
}
/* acabados: la «lente» de la película; se mezclan con o.post */
const ACABADOS = {
  pintado: { expo: 1, flor: .5, ao: .85, vin: .55, papel: .5, grano: .02, sat: 1.06, cont: .12, tinta: 0, tono: [1, 1, 1] },
  tinta: { expo: 1.05, flor: .3, ao: .8, vin: .5, papel: .9, grano: .02, sat: .72, cont: .15, tinta: .9, tono: [1.02, 1, .96] },
  maqueta: { expo: 1.08, flor: .4, ao: 1, vin: .35, papel: 0, grano: .01, sat: 1.22, cont: .15, tinta: 0, tono: [1, 1, 1], apertura: 1.4 },
  cine: { expo: 1, flor: .8, ao: .9, vin: .8, papel: 0, grano: .045, sat: .94, cont: .4, tinta: 0, tono: [1.02, 1, .97] },
  limpio: { expo: 1, flor: .25, ao: .8, vin: 0, papel: 0, grano: 0, sat: 1, cont: 0, tinta: 0, tono: [1, 1, 1] },
};
/* =====================================================================
   ESCENA: escena(id, { monta(p, E), vivo(t, D, E), luz(t), gi, sombraR })
     monta  lo quieto, una vez: p es una Pieza (caja, muro, torno…)      vivo  lo que se mueve, cada cuadro (función de t)
     gi     true o {caja:{x,y,z}, n:[…], rebotes:2}: hornea la luz rebotada (interiores)
   D en vivo: D.pon(pieza, {en, giro, esc, id}) · D.actor(id, {en:[x,y,z] o [x,z] (se apoya solo), giro, f, esc}) · D.luz(foco)
     giro 0 = de frente a la cámara (−z), 90 = hacia la izquierda, −90 = hacia la derecha · f = postura del elenco {happy, blink, sleep, mouthO, wide, cup…}
     D.particulas({tipo: 'polvo'|'nieve'|'lluvia'|'hojas'|'chispas'|'humo'|'luciernagas'|'burbujas', x:[a,b], y:[a,b], z:[a,b], n, tam, col, cae, viento, vida})
   ===================================================================== */
const ESCENAS = {};
function escena(id, o) { const E = { id, vivo: () => { }, luz: () => horaLuz(11), ...o, q: null, lista: false }; ESCENAS[id] = E; return E; }
/* construye y hornea (la carga lo hace sola con todas las escenas de FILM.tomas) */
function montaEscena(E) { if (E.lista === GLK) return E; if (!E.q) { E.q = new Pieza(); E.monta(E.q, E); } E.caja = E.q.caja3(); E.GI = null; if (E.gi) { const q = CAL.sombra; CAL.sombra = 1024; horneaGI(E); CAL.sombra = q; } E.lista = GLK; return E; }
/* quien habla mueve la boca mientras salen las letras (f: {mouthO: false} para impedirlo) */
function boca(id, nom, t, f) { if (f.mouthO !== undefined || typeof FILM === 'undefined' || !FILM.dialogos) return f; const d = FILM.dialogos.find(q => q.rev && (q.who === id || q.who === nom) && t >= q.t && t < q.t + q.rev[q.rev.length - 1]); return d && Math.floor((t - d.t) * 8) % 2 === 0 ? { ...f, mouthO: true } : f; }
/* recoge lo vivo de un instante (también lo usa el inspector) */
function recoge(E, t) {
  const R_ = { items: [], actores: [], luces: [], part: [] };
  const mete = (P, m, id) => { for (const q of P.sube()) R_.items.push({ mat: q.mat, M: q.M, m, id }); };
  const D = {
    t, pon(P, o = {}) { const m = m4.pon(o); mete(P, m, o.id); if (o.id) R_.actores.push({ id: o.id, cosa: true, B: cajaPor(P.caja3(), m), en: o.en || [0, 0, 0] }); return D; },
    actor(id, o = {}) { if (o.oculto) return D; let en = o.en || [0, 0, 0]; if (en.length === 2) en = [en[0], Math.max(0, E.q.altura(en[0], en[1], o.yMax)), en[1]]; const P = voxElenco(id, boca(id, o.id, t, o.f || {})), esc = o.esc ?? 1, m = m4.pon({ ...o, en, esc }), nom = o.id || id; for (const q of P.sube()) R_.items.push({ mat: q.mat, M: q.M, m, id: nom }); R_.actores.push({ id: nom, quien: id, en, giro: o.giro || 0, alto: P.alto * (typeof esc === 'number' ? esc : esc[1]), B: cajaPor(P.caja3(), m), vuela: !!o.vuela }); return D; },
    /* D.luz: un foco que se mueve o depende de lo vivo: {en, col, k, radio, dir, cono, sombra, haz} */
    luz(f) { R_.luces.push(f); return D; },
    /* D.particulas: {tipo, x:[a,b], y:[a,b], z:[a,b], n cuántas, tam:[mín,máx] cm, a opacidad 0…1, col, col2, cae cm/s, viento, vida s, luz:false (brilla sola), brillo}. Lo que falte sale de PBASE (python api.py PBASE) */
    particulas(o) { R_.part.push(o); return D; },
  };
  E.vivo(t, D, E); return R_;
}
/* cámara: {ojo, mira, fov (vertical en 16:9), alabeo, foco (cm; por defecto la distancia a mira), apertura (0 = todo nítido, 1 ≈ retrato)} */
function camMat(c) {
  const asp = W / H, nativo = typeof FILM !== 'undefined' && FILM.vertical; let fov = c.fov ?? 40; if (asp < 1.6 && !nativo) fov = 2 * Math.atan(Math.tan(fov * RAD / 2) * Math.min(1.9, 1.7778 / asp)) / RAD;
  const V = m4.vista(c.ojo, c.mira, c.alabeo || 0), n = c.cerca ?? 6, lejos = c.lejos ?? 20000, P = m4.persp(fov, asp, n, lejos), VP = m4.mul(P, V); return { ...c, fov, V, VP, inv: m4.inv(VP), n, lejos, ojo: c.ojo, f: V.f, proyY: P[5], foco: c.foco ?? v3.largo(v3.menos(c.mira, c.ojo)) };
}
/* punto del mundo → [x, y] en px del lienzo y profundidad en cm (última cámara dibujada) */
function aPantalla(p, c = CAMU) { const q = m4.clip(c.VP, p); return [(q[0] / q[3] * .5 + .5) * W, (.5 - q[1] / q[3] * .5) * H, q[3]]; }
let ULT = null;
function pinta3D(E, t, c, o = {}) {
  montaEscena(E); preparaRT(); EST.llamadas = EST.tris = 0; EST.cuadro++; const cam = CAMU = camMat(c), R_ = recoge(E, t), post = { ...(ACABADOS[o.acabado || 'pintado']), ...(o.post || {}) }, L = luzNorm(E.luz(t)); L.t = t; L.F.push(...luzNorm({ focos: R_.luces }).F); if (L.F.length > 8) L.F.sort((a, b) => v3.largo(v3.menos(a.en, cam.ojo)) / (1 + a.col[0]) - v3.largo(v3.menos(b.en, cam.ojo)) / (1 + b.col[0])).length = 8;
  if (E.GI) mezclaGI(E.GI, L); cam.GI = E.GI; const items = E.q.sube().map(q => ({ ...q, m: M_ID })).concat(R_.items), op = items.filter(q => q.mat.alfa !== 'mezcla'), tr = items.filter(q => q.mat.alfa === 'mezcla'); for (const q of items) q.B = q.m === M_ID ? q.M.B : cajaPor(q.M.B, q.m); for (const q of tr) q.dist = v3.largo(v3.menos(v3.mez(q.B.slice(0, 3), q.B.slice(3), .5), cam.ojo));
  gl.frontFace(gl.CCW); gl.cullFace(gl.BACK); gl.colorMask(true, true, true, true); sombras(L, items, cam, E);
  /* reflejo plano: el primer material con espejo que se vea manda (un plano horizontal por escena) */
  const es = items.find(q => q.mat.espejo > 0 && seVe(q.B, cam.VP) && cam.ojo[1] > q.B[4]);
  if (es) { const h = es.B[4]; if (!RT.esp) { RT.esp = fbo(RT.hw >> 1, RT.hh >> 1, { z: true }); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, RT.esp.c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } const Rm = m4.id(); Rm[5] = -1; Rm[13] = 2 * h; const VP = m4.mul(cam.VP, Rm), cm = { ...cam, VP, inv: m4.inv(VP), ojo: [cam.ojo[0], 2 * h - cam.ojo[1], cam.ojo[2]] };
    aFbo(RT.esp); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.frontFace(gl.CW); dibuja(op.filter(q => q !== es && q.B[4] > h + .5), cm, L, t, { espejo: true, corta: [0, 1, 0, -h - .2] }); gl.frontFace(gl.CCW); pintaCielo(cm, L, t); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, RT.esp.c); gl.generateMipmap(gl.TEXTURE_2D); }
  aFbo(RT.ms); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); dibuja(op, cam, L, t); pintaCielo(cam, L, t);
  const blit = b => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, RT.ms.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, RT.hd.f); gl.blitFramebuffer(0, 0, RT.hw, RT.hh, 0, 0, RT.hw, RT.hh, b, gl.NEAREST); }; blit(gl.DEPTH_BUFFER_BIT);
  if (tr.length || R_.part.length) { aFbo(RT.ms); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); dibuja(tr, cam, L, t, { transp: true }); for (const q of R_.part) pintaPart(q, cam, L, t, E.GI); gl.disable(gl.BLEND); gl.depthMask(true); }
  blit(gl.COLOR_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); const Z = { uZ: RT.hd.z, uZnf: [cam.n, cam.lejos] };
  { const P = programa('aire', VS_LLENA, GLSL.comun + GLSL.luz + GLSL.aireF, `AO=${CAL.ao} HAZ=${CAL.haz}`); gl.useProgram(P.p); uLuz(P, L, t, cam, null); pasada(P, RT.a, { ...Z, uInvVP: cam.inv, uEjeF: cam.f, uPantA: [RT.a.w, RT.a.h], uAOr: post.ao > 0 ? post.aoR ?? 55 : 0, uProjY: cam.proyY, uHazSol: L.haz, uHazL: post.hazL ?? 2500 }); const S = programa('suav', VS_LLENA, GLSL.suavF); pasada(S, RT.b, { ...Z, uA: RT.a.c, uD: [1.3 / RT.a.w, 0] }); pasada(S, RT.a, { ...Z, uA: RT.b.c, uD: [0, 1.3 / RT.a.h] }); if (L.haz > 0 || L.F.some(f => f.haz)) { pasada(S, RT.b, { ...Z, uA: RT.a.c, uD: [2.6 / RT.a.w, 0] }); pasada(S, RT.a, { ...Z, uA: RT.b.c, uD: [0, 2.6 / RT.a.h] }); } }
  let col = RT.hd.c; const ap = c.apertura ?? post.apertura ?? 0; if (ap > 0) { pasada(programa('dof', VS_LLENA, GLSL.comun + GLSL.dofF, `DOF=${CAL.dof}`), RT.p, { ...Z, uA: col, uFoco: cam.foco, uAper: ap * .035, uPantA: [RT.hw, RT.hh] }); col = RT.p.c; }
  { const Bj = programa('baja', VS_LLENA, GLSL.bajaF), Sb = programa('sube', VS_LLENA, GLSL.subeF); let a = col, w = RT.hw, h = RT.hh; RT.fl.forEach((f, i) => { pasada(Bj, f, { uA: a, uE: [.5 / w, .5 / h], uUmb: i ? 0 : post.umbral ?? .95 }); a = f.c; w = f.w; h = f.h; }); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = RT.fl.length - 1; i > 0; i--) pasada(Sb, RT.fl[i - 1], { uA: RT.fl[i].c, uE: [1 / RT.fl[i].w, 1 / RT.fl[i].h] }); gl.disable(gl.BLEND); }
  pasada(programa('final', VS_LLENA, GLSL.comun + GLSL.finalF), null, { ...Z, uA: col, uAire: RT.a.c, uFlor: RT.fl[0].c, uFlorK: post.flor * .35, uPapel: texDe(BLOT), uPantA: [RT.hw, RT.hh], uExpo: post.expo * (c.expo ?? 1), uAOk: post.ao, uVin: post.vin, uPapelK: post.papel, uGrano: post.grano, uSat: post.sat, uCont: post.cont, uTinta: post.tinta, uTono: post.tono, uT: t, uVer: VER, uFxaa: CAL.msaa ? 0 : 1 });
  ULT = { E, t, cam, R: R_, L }; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = o.a ?? 1; ctx.imageSmoothingEnabled = true; ctx.drawImage(GLC, 0, 0, W, H); ctx.restore(); T0(); return ULT;
}
