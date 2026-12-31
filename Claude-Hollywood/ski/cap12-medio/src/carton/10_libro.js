/* =====================================================================
   CARTÓN · EL LIBRO: la mesa, el libro abierto, sus cuatro dobles páginas y cómo se pasan.
   MEDIDAS (cm). La página pisada: x −660…660, z −70 (el borde de delante, el que se agarra) … 760 (el lomo). El fondo es la otra página, de pie en z 760, y mide 830 de alto.
   La cubierta asoma 66 por delante (REBORDE): ahí se ponen de pie para tirar de la hoja.
   PAGS[n] = { suelo, fondo }: dos materiales (M.pinta de 1320 × 830). Cada página los pinta en su módulo.
   actua(t0, t1, (t, D) => …): lo que pasa sobre el libro entre dos instantes. Todos los actos comparten la escena 'libro'.
   PIEZAS QUE SE LEVANTAN: levanta(n, [[pieza, x, z, espejo, giro]…], t => i => 0…1): pop-up de la página n; viajan pegadas a la hoja cuando se pasa.
   LUCES[n] = t => luz: la luz de esa página.
   ===================================================================== */
const PX0 = [-660, 660], PZ0 = [-70, 760], ALTO = 830, LOMO = 760, REBORDE = 66, GROSOR = 3.2, PAGS = {}, LUCES = {}, ACTOS = [], POPUP = [];
function actua(a, z, f) { ACTOS.push([a, z, f]); }
function levanta(n, L, abre) { POPUP.push({ n, L, abre }); }
const plana = (mat, y = 0) => pieza(p => p.pinta({ mat }, g => g.quad([[PX0[0], y, LOMO], [PX0[1], y, LOMO], [PX0[1], y, PZ0[0]], [PX0[0], y, PZ0[0]]], [0, 1, 0], [[0, 0], [1320, 0], [1320, 830], [0, 830]])));
const dePie = mat => pieza(p => p.pinta({ mat }, g => g.quad([[PX0[0], ALTO, LOMO - .6], [PX0[1], ALTO, LOMO - .6], [PX0[1], 0, LOMO - .6], [PX0[0], 0, LOMO - .6]], [0, 0, -1], [[0, 0], [1320, 0], [1320, 830], [0, 830]])));
const DEPIE = new Map(), PLANAS = new Map(), sueloDe = n => { if (!PLANAS.has(n)) PLANAS.set(n, plana(PAGS[n].suelo())); return PLANAS.get(n); }, fondoDe = n => { if (!DEPIE.has(n)) DEPIE.set(n, dePie(PAGS[n].fondo())); return DEPIE.get(n); };

/* ---------- LA HOJA QUE GIRA ---------- */
/* perfil: cuánto se ha levantado cada punto. u 0 en el suelo … 1 de pie. Se levanta por el borde y la curva baja hasta el lomo. Da [[y, z, ángulo°]…], de lomo (0) a borde (NS) */
const NS = 40; let PERFIL = { k: '', P: null };
function perfil(u, tiembla = 0) {
  const k = u.toFixed(5) + tiembla.toFixed(4); if (PERFIL.k === k) return PERFIL.P; const P = [[0, LOMO, 0]], d = ALTO / NS, K_ = .85; let y = 0, z = LOMO;
  for (let i = 0; i < NS; i++) { const r = (i + .5) / NS, a = 90 * sm(clamp(u * (1 + K_) - (1 - r) * K_)) + Math.sin(PI * clamp(u)) * 26 * r * r * (1 - u) - tiembla * r; y += Math.sin(a * RAD) * d; z -= Math.cos(a * RAD) * d; P.push([Math.max(0, y), Math.min(z, LOMO - 1.2), a]); } P[0][2] = P[1][2];
  PERFIL = { k, P }; return P;
}
const uHoja = (t, n) => pasaSK(t, n), tiemblaHoja = (t, n) => { const P = PASAN_SK()[n - 1], s = t - P.t1; return s <= 0 ? 0 : Math.abs(Math.sin(s * 8)) * 3.4 * Math.exp(-s * 2.4); };
/* un punto de la hoja n en el instante t: r cm desde el lomo (830 = el borde) → { en: [y, z], ang } */
function puntoHoja(t, n, r) { const P = perfil(uHoja(t, n), tiemblaHoja(t, n)), k = clamp(r / ALTO) * NS, i = Math.min(NS - 1, Math.floor(k)), f = k - i; return { y: lerp(P[i][0], P[i + 1][0], f), z: lerp(P[i][1], P[i + 1][1], f), ang: P[Math.min(NS, i + 1)][2] }; }
/* matriz pegada a la hoja n: x, r (cm desde el lomo) y cm por encima de la cara de arriba (negativo: por la cara nueva). En ella, x = x, y = sale de la hoja, z = hacia el lomo */
const enHoja = (t, n, x, r, y = 0) => { const p = puntoHoja(t, n, r); return m4.mul(m4.pon({ en: [x, p.y, p.z], inclina: p.ang }), m4.pon({ en: [0, y, 0] })); };
const HOJAV = {};
function hojaViva(n, mordida) {
  const key = n + (mordida ? 'm' : ''); if (HOJAV[key]) return HOJAV[key]; const P = PAGS[n], Q = PAGS[n + 1], A = mordida && P.sueloM ? P.sueloM() : P.suelo(), B = mordida && P.dorsoM ? P.dorsoM() : Q.fondo(), C = matCanto(), [x0, x1] = PX0;
  const q = pieza(p => {
    p.pinta({ mat: A }, g => { for (let i = 0; i <= NS; i++) for (const x of PX0) g.v([x, 0, LOMO - i * ALTO / NS], [0, 1, 0], [x - x0, i / NS * 830]); for (let i = 0; i < NS; i++) { const k = i * 2; g.tri(k, k + 1, k + 3); g.tri(k, k + 3, k + 2); } });
    p.pinta({ mat: B }, g => { for (let i = 0; i <= NS; i++) for (const x of PX0) g.v([x, -GROSOR, LOMO - i * ALTO / NS], [0, -1, 0], [x - x0, 830 - i / NS * 830]); for (let i = 0; i < NS; i++) { const k = i * 2; g.tri(k, k + 1, k + 3); g.tri(k, k + 3, k + 2); } });
    p.pinta({ mat: C }, g => { const c = CANTO.color; for (const [k, x] of PX0.entries()) { const b = g.p.length / 3; for (let i = 0; i <= NS; i++) for (const y of [0, -GROSOR]) g.v([x, y, LOMO - i * ALTO / NS], [k ? 1 : -1, 0, 0], [0, 0], c); for (let i = 0; i < NS; i++) { const e = b + i * 2; g.tri(e, e + 1, e + 3); g.tri(e, e + 3, e + 2); } } const H_ = P.huecos && mordida ? P.huecos : []; let x = x0; for (const [a, z] of [...H_, [x1, x1]]) { if (a > x) g.quad([[x, 0, PZ0[0]], [a, 0, PZ0[0]], [a, -GROSOR, PZ0[0]], [x, -GROSOR, PZ0[0]]], [0, 0, -1], [[0, 0], [0, 0], [0, 0], [0, 0]], c); x = z; } }); });
  /* mueve(perfil): recoloca los vértices (los guarda por su posición en plano) */
  const S = q.sube(), base = [...q.G.values()].map(g => ({ p: Float32Array.from(g.p), n: Float32Array.from(g.n), g }));
  return HOJAV[key] = { q, mueve(P_) {
    S.forEach((s, j) => { const { p, n: N, g } = base[j], c = p.length / 3, B_ = caja0(); for (let i = 0; i < c; i++) { const k = Math.round((LOMO - p[i * 3 + 2]) / ALTO * NS), [y, z, a0] = P_[k], a1 = P_[Math.min(NS, k + 1)][2], a = (a0 + a1) / 2 * RAD, sa = Math.sin(a), ca = Math.cos(a), h = p[i * 3 + 1], nx = N[i * 3], ny = N[i * 3 + 1], nz = N[i * 3 + 2]; g.p[i * 3 + 1] = y + ca * h; g.p[i * 3 + 2] = z + sa * h; g.n[i * 3] = nx; g.n[i * 3 + 1] = ca * ny - sa * nz; g.n[i * 3 + 2] = sa * ny + ca * nz; cajaMas(B_, [g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]]); }
      const ab = new ArrayBuffer(c * 32), f = new Float32Array(ab), h16 = new Int16Array(ab), u8 = new Uint8Array(ab); for (let i = 0; i < c; i++) { f[i * 8] = g.p[i * 3]; f[i * 8 + 1] = g.p[i * 3 + 1]; f[i * 8 + 2] = g.p[i * 3 + 2]; for (let k = 0; k < 3; k++) h16[i * 16 + 6 + k] = clamp(g.n[i * 3 + k], -1, 1) * 32767; f[i * 8 + 5] = g.t[i * 2]; f[i * 8 + 6] = g.t[i * 2 + 1]; for (let k = 0; k < 4; k++) u8[i * 32 + 28 + k] = g.c[i * 4 + k]; }
      gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, s.M.vb); gl.bufferData(gl.ARRAY_BUFFER, ab, gl.DYNAMIC_DRAW); s.M.B = B_; }); return q; } };
}
/* ---------- LO QUE SE LEVANTA ---------- */
const anguloDe = a => 90 * (1 - a);   // 0 plana sobre la página (con la cabeza hacia el lomo) … 1 de pie
function popups(t, D, n, pasa) { for (const q of POPUP) { if (q.n !== n) continue; const f = q.abre(t); q.L.forEach(([P, x, z, esp, giro, esc], i) => { const a = f(i); if (a <= -1) return; const inc = anguloDe(a), pz = P(t, i); if (!pz) return; const m = m4.pon({ en: [0, a < .02 ? .5 + i * .16 : 0, 0], giro: (esp ? 180 : 0) + (giro || 0) * clamp(a), inclina: esp ? -inc : inc, esc }); D.matriz(lamina(pz), m4.mul(pasa ? enHoja(t, n, x, LOMO - z) : m4.pon({ en: [x, 0, z] }), m)); }); } }
/* de la primera a la última, o al revés al plegarse: seAbre(t, t0, paso, i) y sePliega(t, t0, paso, i, n) */
const seAbre = (t, t0, paso, i, dur = .75) => muelle((t - t0 - i * paso) / dur), sePliega = (t, t0, paso, i, n, dur = .28) => 1 - Math.pow(clamp((t - t0 - (n - 1 - i) * paso) / dur), 1.8);

/* ---------- LOS VIAJEROS: colgados del borde mientras sube, y resbalando por la cara nueva ---------- */
/* el tobogán: s cm desde arriba (y = 830 − s) por la pared, la curva de la esquina y el suelo hacia la cámara → [y, z, inclinación] (la de una lámina con los pies por delante) */
const RT_ = 110, S1 = ALTO - RT_, S2 = S1 + RT_ * PI / 2;
function tobogan(s, t, n) { if (s < S1) { const p = n ? puntoHoja(t, n, ALTO - s) : { y: ALTO - s, z: LOMO }; return [p.y, p.z - 6, 0]; } if (s < S2) { const a = (s - S1) / RT_; return [RT_ - Math.sin(a) * RT_ + 2, LOMO - 6 - RT_ + Math.cos(a) * RT_, a / RAD]; } return [2, LOMO - 6 - RT_ - (s - S2), 90]; }
/* una lámina doblada por el tobogán, con los pies en s. alza: cm hacia fuera; gira: grados de más dentro de su plano */
EXTRA_D.push((E, t, R_, mete, D) => ({
  resbala(id, q, o = {}) { const n = 5, h = q.caja[3], cortes = [1, 2, 3, 4].map(i => h * i / n), L = tiras(q, cortes), x = o.x || 0; let B = caja0(), z0 = 0; L.forEach((s_, i) => { const a = i ? cortes[i - 1] : 0, b = i < n - 1 ? cortes[i] : h, A = tobogan(o.s - a, t, o.hoja), Z = tobogan(o.s - b, t, o.hoja), an = Math.atan2(Z[1] - A[1], Z[0] - A[0]) / RAD, m = m4.pon({ en: [x, A[0] + (o.alza || 0) * Math.sin(an * RAD), A[1] - 1 - (o.alza || 0) * Math.cos(an * RAD)], inclina: an, alabeo: 0 }); mete(lamina(s_, o), o.espejo ? m4.mul(m, m4.pon({ giro: 180 })) : m, id); cajaMas(B, [x - q.caja[2], A[0], A[1] - 4]); cajaMas(B, [x + q.caja[2], Z[0] + 2, Z[1] + 4]); }); R_.actores.push({ id, quien: o.quien || id, en: [x, B[1], B[2]], giro: 0, alto: h, B, vuela: true }); return D; },
  /* colgado del borde de la hoja n por delante (la cara nueva): agarre = cm desde los pies hasta lo que agarra. Hasta que el borde no llega a sus manos está de pie en la cubierta (y −15). bal: cuánto se balancea · mano: cm que queda el agarre por encima del borde */
  cuelga(id, q, o = {}) { const n = o.hoja, e = o.esc || 1, ag = o.agarre * e, p = puntoHoja(t, n, ALTO), a = puntoHoja(t, n, ALTO - ag), m = puntoHoja(t, n, ALTO - ag * .5), P = PASAN_SK()[n - 1], u = clamp((t - P.t0) / (P.t1 - P.t0)), aire = clamp((p.y - ag + 15) / 60);
    const inc = Math.max(0, Math.atan2(p.z - a.z, Math.max(1, p.y - a.y)) / RAD) * aire, barriga = Math.max(0, lerp(p.z, a.z, .5) - m.z), bal = (o.bal ?? 1) * aire * (1 - u * .7) * (5 + Math.sin(t * 5.2 + (o.x || 0) * .01) * 5); // hacia la cámara, nunca a través del papel
    return D.persona(id, q, { en: [0, -o.agarre, 0], fijo: true, base: m4.pon({ en: [o.x || 0, Math.max(p.y - 2 + (o.mano || 0), ag - 15), p.z - 8 - barriga * aire], inclina: inc + bal, alabeo: (o.alabeo || 0) * aire, esc: e }), giro: o.giro, vuelta: o.vuelta, vuela: true, quien: o.quien }); },
}));

/* ---------- LA ESCENA ---------- */
const MESA_C = liso([88, 104, 118], { rug: 1, sombra: false }), TELA_ = [150, 52, 62];
/* la tapa de detrás y el bloque de hojas */
const tapaFondo = unaVez(() => pieza(p => { p.caja({ x: PX0, y: [-4, .5], z: [LOMO - 5, LOMO], mat: liso([232, 222, 200], { rug: 1 }), bisel: 0 }); p.caja({ x: [PX0[0], PX0[1]], y: [0, ALTO], z: [LOMO, LOMO + 7], mat: liso([244, 238, 222], { rug: 1 }) }); p.caja({ x: [PX0[0] - 16, PX0[1] + 16], y: [-2, ALTO + 16], z: [LOMO + 7, LOMO + 15], mat: liso(TELA_, { rug: .9 }) }); }));
const hojaQuieta = unaVez(() => pieza(p => p.caja({ x: PX0, y: [-3.6, -.3], z: PZ0, mat: liso([244, 238, 222], { rug: 1 }), bisel: 0, caras: { arriba: false } })));   // el canto de la hoja que se pisa
escena('libro', { nombre: 'el libro',
  monta(p) {
    p.suelo({ x: [-9000, 9000], z: [-5000, 2600], y: -22, mat: M.tablones({ c: [112, 78, 66] }) }).muro({ de: [-9000, 2600], a: [9000, 2600], y: -22, alto: 9000, mat: MESA_C }); for (const x of [-9000, 9000]) p.muro({ de: [x, x < 0 ? -5000 : 2600], a: [x, x < 0 ? 2600 : -5000], y: -22, alto: 9000, mat: MESA_C });   // el cuarto: grande, y sin dar sombra
    p.caja({ x: [PX0[0] - 16, PX0[1] + 16], y: [-22, -15], z: [PZ0[0] - REBORDE, LOMO + 14], mat: liso(TELA_, { rug: .9 }) }); p.caja({ x: PX0, y: [-15, -3.6], z: PZ0, mat: liso([236, 226, 204], { rug: 1 }), bisel: 0 }); for (let i = 0; i < 3; i++) p.caja({ x: [PX0[0] - .6, PX0[1] + .6], y: [-13 + i * 3.4, -12.2 + i * 3.4], z: [PZ0[0] - .6, PZ0[1]], mat: liso([176, 160, 138], { rug: 1 }), bisel: 0 });
  },
  luz: t => LUCES[BANCO ? BANCO.pagina : paginaLuz(t)](t),
  vivo(t, D) {
    if (BANCO) { D.pon(tapaFondo(), {}); D.pon(hojaQuieta(), {}); D.pon(sueloDe(BANCO.pagina), {}); D.pon(fondoDe(BANCO.pagina), {}); if (BANCO.popups) popups(t, D, BANCO.pagina, false); BANCO.vivo(t, D); return; }
    const n = paginaSK(t), Ps = PASAN_SK(), P = Ps[n - 1], v = P && t >= P.t0 ? n : n > 1 && t < Ps[n - 2].clac ? n - 1 : 0;   // v: la hoja que está en el aire (o recién puesta de pie)
    const sube = v === n, muerde_ = n === 1 && t >= SKTEC.muerde + .5; D.pon(tapaFondo(), {});
    if (v || muerde_) { const h = v || 1; D.pon(hojaViva(h, h === 1).mueve(perfil(uHoja(t, h), tiemblaHoja(t, h))), {}); D.pon(sueloDe(h + 1), { en: [0, -GROSOR - .15, 0] }); D.pon(fondoDe(h), {}); if ((sube || !v) && uHoja(t, h) < .3) popups(t, D, h, true); } else { D.pon(hojaQuieta(), {}); D.pon(sueloDe(n), {}); D.pon(fondoDe(n), {}); }
    if (!sube) popups(t, D, n, false);
    for (const [a, z, f] of ACTOS) if (t >= a && t < z) f(t, D);
  } });
const paginaLuz = t => { const P = PASAN_SK(); for (let i = 2; i >= 0; i--) if (t >= lerp(P[i].t0, P[i].t1, .5)) return i + 2; return 1; };
