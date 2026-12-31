/* =====================================================================
   CARTÓN · EL KIT: poner recortes, plegarlos, y SKI de cartón (con su tinta). Medidas en cm: x derecha, y arriba, z hacia el fondo.
   ===================================================================== */
const unaVez = f => { let q; return () => q || (q = f()); }, en01 = (t, a, b) => sm(clamp((t - a) / (b - a))), lin01 = (t, a, b) => clamp((t - a) / (b - a)), entre = (t, a, b) => t >= a && t < b;
/* muelle: de 0 a 1 pasándose un poco, como el cartón al abrirse */
const muelle = s => s <= 0 ? 0 : s > 1.6 ? 1 : 1 - Math.exp(-4.6 * s) * Math.cos(10.5 * s);
/* valor por claves [[t, v]…] con arranque y frenada suaves; v número o lista */
function claves(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = sm((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], u)) : lerp(a, b, u); } return K[K.length - 1][1]; }
/* ¿tiene la boca abierta en t quien habla? (se mueve sola mientras salen sus letras) */
function bocaC(quien, t) { const d = DLG.find(q => q.rev && q.who === quien && t >= q.t && t < q.t + q.rev[q.rev.length - 1]); return !!d && Math.floor((t - d.t) * 8) % 2 === 0; }
/* ¿está hablando (o acaba de hablar) quien sea? → 0…1 */
const hablandoC = (quien, t) => DLG.some(q => q.who === quien && t >= q.t - .1 && t < q.end + .1);
/* quita bocados a una pieza ya pintada: L = [[columna, fila, radio]…] */
function muerde(q, L) { if (!L) return q; const c = mk(q.c.width, q.c.height), g = c.getContext('2d'); g.drawImage(q.c, 0, 0); const d = g.getImageData(0, 0, c.width, c.height); for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (L.some(([a, b, r]) => Math.hypot(x - a, y - b) < r)) d.data[(y * c.width + x) * 4 + 3] = 0; g.putImageData(d, 0, 0); return { ...q, c }; }
/* triángulo de píxeles: tri((x, y) => pinta, [a, b, c]) */
const tri = (P, [a, b, c]) => { const s = (p, q, x, y) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]), x0 = Math.floor(Math.min(a[0], b[0], c[0])), x1 = Math.ceil(Math.max(a[0], b[0], c[0])), y0 = Math.floor(Math.min(a[1], b[1], c[1])), y1 = Math.ceil(Math.max(a[1], b[1], c[1])); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = s(a, b, x, y), v = s(b, c, x, y), w = s(c, a, x, y); if ((u >= -.5 && v >= -.5 && w >= -.5) || (u <= .5 && v <= .5 && w <= .5)) P(x, y); } };

/* ---------- el SKI de la temporada, en cartón: el mismo dibujo que en los demás capítulos (ski12SK), recortado, con la tinta que le quede ---------- */
const SKI_GRUPOS = { brD: ['brazo', 'hombro', 'manoD', 'indiceD', 'hombroD', 'antebrazoD'], brI: ['brazoI'], piD: ['piernaD'], piI: ['pieI', 'piernaI'], tro: ['pecho', 'espalda'], cab: ['orejaI', 'garganta'] };
const ES_TINTA = c => c === 'E' || c === 'e' || c === 'u' || c === 'q' || c === 'Z', TINTA_COL = { E: [[126, 124, 134], [248, 244, 234]], e: [[158, 156, 166], [255, 252, 244]], u: [[140, 138, 148], [232, 226, 212]], q: [[176, 172, 184], [240, 234, 220]], Z: [[176, 172, 184], [240, 234, 220]] };
const SKIQ = new WeakMap(), SKIG = new Map(), LAPIZ = [150, 142, 136], ultimoSki = () => elencoCanvas(SK9_SK.ultId, SK9_SK.ultF), LEJOS_SKI = () => CAM.z + 400;
function pideSki(t, o) { return ski12SK(() => { }, t, 0, LEJOS_SKI(), { ...skiEstadoSK(t), sombra: false, ...o }); }
/* tinta por partes ya redondeada a dieciseisavos (para guardar los cuadros) */
const tintaQ = T_ => { const o = {}; let k = ''; for (const p of TINTA_SK) { o[p] = Math.round((T_[p] ?? 1) * 16) / 16; k += o[p] + ','; } return [o, k]; };
/* el recorte de SKI en el instante t: { c, cell, pie, caja, p: { mano, manoI, cabeza, hombro, pecho… } en cm desde los pies (sin espejo) }.
   o: las opciones de ski12SK (anim, i, u, t0, vista, expr, recorrido…) y tinta: { brD… } (de serie, tintaSK(t); false = toda) */
function skiQ(t, o = {}) {
  const { tinta, ...r } = o, R = pideSki(t, r) || {}, c = ultimoSki(), T_ = tinta === false ? {} : tinta || tintaSK(t), [tq, key] = tintaQ(T_); let m = SKIQ.get(c); if (!m) SKIQ.set(c, m = new Map()); let q = m.get(key);
  if (!q) {
    const w = c.width, h = c.height, g = c.grid, ox = w > 100 ? 50 : 26, oy = w > 100 ? 34 : 12; let lienzo = c;
    if (TINTA_SK.some(p => tq[p] < 1)) {
      let G = SKIG.get(c); if (!G) { G = Array.from({ length: h }, () => new Array(w).fill(null)); for (const p of TINTA_SK) { pideSki(t, { ...r, parches: SKI_GRUPOS[p] }); const g2 = ultimoSki().grid; if (g2.length !== h || g2[0].length !== w) continue; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (ES_TINTA(g[y][x]) && ES_TINTA(g2[y][x]) && !G[y][x]) G[y][x] = p; } SKIG.set(c, G); pideSki(t, r); }
      const L = {}; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = G[y][x]; if (p) { const a = L[p] || (L[p] = [y, y]); if (y < a[0]) a[0] = y; if (y > a[1]) a[1] = y; } }
      lienzo = mk(w, h); const cx = lienzo.getContext('2d'); cx.drawImage(c, 0, 0); const im = cx.getImageData(0, 0, w, h), d = im.data, nivel = (x, y) => { const p = G[y] && G[y][x]; if (!p) return 2; const v = tq[p]; if (v >= 1) return 2; const [a, b] = L[p], r_ = (y - a) / Math.max(1, b - a) * .66 + (hsh(x >> 1, y >> 1) * .6 + hsh(x, y) * .4) * .34, e = v >= .5 ? 2 - (r_ < (1 - v) * 2 ? 1 : 0) : 1 - (r_ < (.5 - v) * 2 ? 1 : 0); return e; };
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, n = nivel(x, y); if (n < 2) { const col = (TINTA_COL[g[y][x]] || TINTA_COL.E)[n ? 0 : 1]; d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; } else if (g[y][x] === 'K') { let b = 0; for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (y + e >= 0 && y + e < h && nivel(x + a, y + e) === 0) b++; if (b) { d[i] = LAPIZ[0]; d[i + 1] = LAPIZ[1]; d[i + 2] = LAPIZ[2]; } } }
      cx.putImageData(im, 0, 0);
    }
    let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] !== '.') { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const k = SKI.cell, pie = [ox + 22.5, oy + 61]; q = { c: lienzo, cell: k, pie, caja: [(x0 - pie[0]) * k, (pie[1] - y1 - 1) * k, (x1 + 1 - pie[0]) * k, (pie[1] - y0) * k], p: {} };
    for (const n of ['mano', 'manoD', 'manoI', 'cabeza', 'cara', 'hombro', 'pecho', 'garganta', 'cintura', 'espalda', 'pieD', 'pieI', 'asiento', 'boca']) if (R[n]) q.p[n] = [R[n][0], R[n][1]]; if (!q.p.cabeza) q.p.cabeza = [4, q.caja[3] - 22]; m.set(key, q);
  }
  return q;
}
/* ---------- plegar: una pieza cortada en tiras horizontales. cortes: alturas en cm desde el pie, de abajo arriba ---------- */
const TIRAS = new WeakMap();
function tiras(q, cortes) { const key = cortes.join(); let m = TIRAS.get(q); if (!m) TIRAS.set(q, m = {}); if (m[key]) return m[key]; const F = [q.c.height, ...cortes.map(a => Math.round(q.pie[1] - a / q.cell)), 0]; return m[key] = F.slice(0, -1).map((f0, i) => { const f1 = F[i + 1], h = Math.max(1, f0 - f1), c = mk(q.c.width, h); c.getContext('2d').drawImage(q.c, 0, -f1); const ab = i ? cortes[i - 1] : 0, pie = [q.pie[0], q.pie[1] - ab / q.cell - f1]; return { c, cell: q.cell, pie, caja: [q.caja[0], (pie[1] - h) * q.cell, q.caja[2], pie[1] * q.cell], largo: (i < cortes.length ? cortes[i] : q.caja[3]) - ab }; }); }

EXTRA_D.push((E, t, R_, mete, D) => {
  const matriz = (q, o) => { let e = o.en || [0, 0, 0]; if (e.length === 2) e = [e[0], o.y ?? 0, e[1]]; const v = vuelta(o, 0), an = o.anda && !o.vuela, pa = (o.rec || 0) / 62; return [e, m4.pon({ en: [e[0], e[1] + (an ? Math.abs(Math.sin(pa * PI)) * 1.6 : 0), e[2]], giro: (o.fijo ? 0 : giroPapel(e, o)) + (o.gira || 0) + Math.acos(clamp(v, -1, 1)) / RAD, alabeo: (o.alabeo || 0) + (an ? Math.sin(pa * PI) * 1.6 : 0), inclina: o.inclina, esc: o.esc }), v]; };
  const apunta = (id, q, o, m, quien) => { const b = q.caja, B = cajaPor([b[0], Math.max(-1, b[1]), -2, b[2], b[3], 2], o.base ? m4.mul(o.base, m) : m); R_.actores.push({ id, quien: quien || id, en: o.en, giro: o.giro || 0, alto: b[3] * (typeof o.esc === 'number' ? o.esc : 1), B, vuela: !!o.vuela }); };
  const devuelve = (q, m) => ({ q, m, punto: n => m4.pto(m, Array.isArray(n) ? [n[0], n[1], n[2] ?? 0] : [...(q.p && q.p[n] || [0, q.caja[3] * .5]), 0]) });
  return {
    /* un recorte de alguien: D.persona('factura', pieza, { en: [x, z] o [x, y, z], giro (>0 mira a la izquierda), vuelta, anda, rec, inclina, alabeo, gira (grados de más alrededor del eje de pie), fijo, esc, quien, base (matriz: va pegado a algo que se mueve) })
       → { q, m, punto('mano' | [dx, dy]) } : punto() da el sitio del mundo de una parte suya (para ponerle algo en la mano) */
    persona(id, q, o = {}) { if (o.oculto) return devuelve(q, m4.id()); const [, m0] = matriz(q, o), m = o.base ? m4.mul(o.base, m0) : m0; mete(lamina(q, o), m, id); apunta(id, q, o, m0, o.quien); return devuelve(q, m); },
    /* SKI de cartón. o: lo de persona + las opciones de ski12SK (anim, i, u, t0, vista, expr…) + tinta. Si anda (…ruta(t, …)), los pies van con la distancia */
    ski(o = {}) { const { en, giro, vuelta: v_, anda, rec, corre, inclina, alabeo, gira, fijo, esc, vuela, base, abanico, y, id, grosor, oculto, ...r } = o; if (anda && r.anim === undefined) { r.anim = corre ? 'correr' : 'andar'; r.recorrido = rec; } const q = skiQ(t, r); return D.persona(id || 'ski', q, { en, giro, vuelta: v_, anda, rec, inclina, alabeo, gira, fijo, esc, vuela, base, abanico, y, grosor, oculto, quien: 'ski' }); },
    /* cualquiera, doblado por donde se diga: D.plegado('ski', pieza, { …persona, cortes: [cm…], angs: [grados de cada tira respecto a la de abajo; la primera, respecto a la vertical; + hacia el fondo] }) */
    plegado(id, q, o = {}) { const [, m0] = matriz(q, { ...o, inclina: 0 }), L = tiras(q, o.cortes); let m = o.base ? m4.mul(o.base, m0) : m0, a = 0; const alto0 = m; L.forEach((s, i) => { a = o.angs[i] ?? 0; m = m4.mul(m, m4.pon({ inclina: a })); mete(lamina(s, o), m, id); if (i < L.length - 1) m = m4.mul(m, m4.pon({ en: [0, s.largo, 0] })); }); const alto = m4.pto(m, [0, L[L.length - 1].largo, 0]), pie = m4.pto(alto0, [0, 0, 0]), w = q.caja[2]; R_.actores.push({ id, quien: o.quien || id, en: pie, giro: o.giro || 0, alto: alto[1] - pie[1], B: [Math.min(pie[0], alto[0]) - w, Math.min(pie[1], alto[1]), Math.min(pie[2], alto[2]) - 3, Math.max(pie[0], alto[0]) + w, Math.max(pie[1], alto[1]) + 2, Math.max(pie[2], alto[2]) + 3], vuela: true }); return { q, m, punto: n => m4.pto(m, n) }; },
    /* mete una pieza con una matriz ya hecha */
    matriz(P, m, id) { mete(P, m, id); return D; },
  };
});

/* ---------- EL BANCO DE PRUEBAS (no sale en la película): cada módulo enseña lo suyo sin esperar a las escenas ----------
   banco('factura', { t0: SKFAM.A, pagina: 1, popups: true, camara: {ojo, mira, fov} | t => {…}, vivo: (t, D) => … })    → BANCO=factura node pruebas/hoja.js nombre 0:6:0.5   (segundos desde t0)
   muestra('grulla', () => [['de pie', pieza], ['ala abierta', pieza2], …])                                                → MUESTRA=grulla node pruebas/hoja.js nombre      (los recortes planos, ampliados) */
const BANCOS = {}, MUESTRAS = {}; let BANCO = null;
function banco(n, o) { BANCOS[n] = { t0: 0, pagina: 1, camara: { ojo: [0, 170, -760], mira: [0, 90, 260], fov: 34 }, ...o }; }
function muestra(n, f) { MUESTRAS[n] = f; }
function pintaMuestra(n, k = 4) { const L = MUESTRAS[n]().filter(q => q && q[1]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.fillStyle = '#8f97a3'; ctx.fillRect(0, 0, W, H); ctx.font = '12px monospace'; let x = 8, y = 8, f = 0; for (const [e, q] of L) { const w = q.c.width * k, h = q.c.height * k; if (x + w > W - 8 && x > 8) { x = 8; y += f + 26; f = 0; } ctx.fillStyle = '#a3abb6'; ctx.fillRect(x, y, w, h); ctx.drawImage(q.c, x, y, w, h); if (q.pie) { ctx.fillStyle = '#e02060'; ctx.fillRect(x + q.pie[0] * k - 3, y + q.pie[1] * k - 1, 7, 2); } ctx.fillStyle = '#101418'; ctx.fillText(`${e} · ${q.c.width}×${q.c.height}`, x, y + h + 13); x += w + 12; f = Math.max(f, h); } ctx.restore(); return L.length; }

/* si el ordenador no llega a 24 cuadros por segundo, baja la calidad (alta → media → baja) */
let VIG = { a: 0, L: [], n: 0 };
function vigila() { const h = performance.now(), dt = h - VIG.a; VIG.a = h; if (/[?&](t|calidad)=/.test(location.search) || dt > 400 || dt < 2) return; VIG.L.push(dt); if (VIG.L.length < 90) return; const m = VIG.L.sort((a, b) => a - b)[45]; VIG.L = []; if (m > 26 && ++VIG.n > 1 && CAL.nombre !== 'baja') { calidad(CAL.nombre === 'alta' ? 'media' : 'baja'); VIG.n = 0; } else if (m <= 26) VIG.n = 0; }
/* ---------- lo que ve el anfitrión ---------- */
function pintaTomaC(i, t, a) { const q = FILM.tomas[i], E = ESCENAS[q.escena]; if (!E) throw new Error(`la toma ${i} pide la escena «${q.escena}» y no existe (hay: ${Object.keys(ESCENAS).join(', ')})`); const f = finToma(i), c = typeof q.camara === 'function' ? q.camara(t, clamp((t - q.t0) / Math.max(.01, f - q.t0)), t - q.t0) : q.camara; const r = pinta3D(E, t, c, { acabado: q.acabado, post: q.post, a }); if (q.encima) q.encima(t); return r; }
function negroC(a) { if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function pintaC(t) {
  if (!gl) glInit(); if (gl.isContextLost()) return; vigila(); if (BANCO) { pinta3D(ESCENAS.libro, BANCO.t0 + t, typeof BANCO.camara === 'function' ? BANCO.camara(BANCO.t0 + t) : BANCO.camara, { post: BANCO.post }); T0(); return; } const i = tomaEn(t), q = FILM.tomas[i], d = q.dur ?? .8, s = t - q.t0;
  if (q.entra === 'disolver' && i && s < d) { pintaTomaC(i - 1, t); pintaTomaC(i, t, sm(s / d)); } else pintaTomaC(i, t); if (q.entra === 'negro' && s < d) negroC(1 - sm(s / d)); const n = FILM.tomas[i + 1]; if (n && n.entra === 'negro' && n.t0 - t < (n.dur ?? .8)) negroC(sm(1 - (n.t0 - t) / (n.dur ?? .8)));
  /* la altura de la cabeza de cada uno, para los bocadillos */
  for (const a of ULT.R.actores) { if (!a.quien || a.cosa) continue; const p = aPantalla([(a.B[0] + a.B[3]) / 2, lerp(a.B[1], a.B[4], .72), (a.B[2] + a.B[5]) / 2]); if (p[2] > 0) { POS[a.quien] = p[1]; if (a.quien === 'ski') POS.grimr = p[1]; } }
  T0();
}
/* la carga: levantar las escenas, compilar los sombreadores pintando una vez cada toma y recortar por adelantado todo lo que va a salir */
const recorta = (a, z, paso = .1) => { for (let t = a; t < z; t += paso) { const q = FILM.tomas[tomaEn(t)], E = ESCENAS[q.escena]; if (t >= FILM.tomas[0].t0 && E) { const R_ = recoge(E, t); for (const it of R_.items) if (it.mat.c) texMat(it.mat); } } };
const CARTON_FUERA = {
  pinta: pintaC, calidad: c => calidad(c), hay: (a, z) => FILM.tomas.some((q, i) => q.t0 >= a - .01 && q.t0 < z), tomas: FILM.tomas, escenas: ESCENAS, api: () => ({ gl, EST, ULT, ESCENAS, recoge, aPantalla, GLINFO }),
  banco(n) { if (n && !BANCOS[n]) throw new Error(`no hay banco «${n}» (hay: ${Object.keys(BANCOS).join(', ')})`); BANCO = n ? BANCOS[n] : null; return BANCO && BANCO.t0; }, muestra: pintaMuestra, prueba: { skiQ, lamina, texMat },
  perf(t, n = 6) { const a = [], px = new Uint8Array(4); for (let i = 0; i < n; i++) { const t0 = performance.now(); pintaC(t + i / 60); const t1 = performance.now(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push([performance.now() - t0, t1 - t0]); } a.sort((x, y) => x[0] - y[0]); return { med: a[n >> 1][0], js: a.map(x => x[1]).sort((x, y) => x - y)[n >> 1], max: a[n - 1][0], llamadas: EST.llamadas, tris: EST.tris }; },
  carga: [
    ['Cortando el cartón…', () => { FILM.tomas.sort((a, b) => a.t0 - b.t0); if (!FILM.tomas.length) return; if (!gl) glInit(); calidad('alta'); for (const id of new Set(FILM.tomas.map(q => q.escena))) if (ESCENAS[id]) montaEscena(ESCENAS[id]); }],
    ['Doblando por la línea de puntos…', () => { const n = FILM.tomas.length; for (let i = 0; i < n; i++) if (i < 3 || FILM.tomas[i].escena !== FILM.tomas[i - 1].escena) pintaTomaC(i, FILM.tomas[i].t0 + .05); T0(); }] ],
};
/* recortar por adelantado, en trozos, para que el texto de la carga se mueva */
if (!/[?&]t=/.test(location.search)) for (let k = 0; k < 6; k++) CARTON_FUERA.carga.push([`Recortando figuras… ${k + 1} de 6`, () => { if (!FILM.tomas.length) return; const a = SKRET.A, z = SKPA7.END, d = (z - a) / 6; recorta(a + d * k, a + d * (k + 1)); }]);
