/* =====================================================================
   3D · CÁMARA. Una cámara es {ojo, mira, fov, alabeo, foco, apertura}. Estos ayudantes la calculan; todos son función de t.
   ===================================================================== */
/* recorrido por claves [[t, {ojo, mira, fov…}]…]: arranca y frena suave y pasa sin parar por las intermedias */
function travel(t, K) {
  const n = K.length; if (t <= K[0][0] || n < 2) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t >= K[i + 1][0]) i++;
  const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, C = { ...K[i][1] }, val = (k, q) => K[k][1][q] ?? (q === 'fov' ? 40 : 0), pend = (k, f) => k <= 0 || k >= n - 1 ? 0 : (f(k + 1) - f(k - 1)) / (K[k + 1][0] - K[k - 1][0]);
  const H_ = f => { const a = f(i), b = f(i + 1), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h * pend(i, f) + (-2 * u3 + 3 * u2) * b + (u3 - u2) * h * pend(i + 1, f); };
  for (const q of ['ojo', 'mira']) C[q] = [0, 1, 2].map(e => H_(k => K[k][1][q][e])); for (const q of ['fov', 'alabeo', 'apertura', 'foco', 'expo']) if (K.some(k => k[1][q] !== undefined)) C[q] = H_(k => val(k, q)); return C;
}
/* giro alrededor de un punto: ángulo 0 = desde el frente (−z), + hacia la derecha; o.angulo y o.radio, o.alto pueden ir de [a, b] con u 0…1 */
function orbita(o, u = 0) { const g = v => Array.isArray(v) ? lerp(v[0], v[1], sm(u)) : v, a = g(o.angulo ?? 0) * RAD, r = g(o.radio), c = o.centro; return { fov: 40, ...o, mira: c, ojo: [c[0] + Math.sin(a) * r, c[1] + g(o.alto ?? 60), c[2] - Math.cos(a) * r] }; }
/* pulso de cámara en mano */
function temblor(c, t, k = 1) { const n = (a, f) => N2(t * f + a, a * 3.1), d = v3.largo(v3.menos(c.mira, c.ojo)) * .012 * k; return { ...c, ojo: v3.mas(c.ojo, [n(1, .5), n(5, .6), 0], 1.2 * k), mira: v3.mas(c.mira, [n(9, .45), n(13, .55), 0], d), alabeo: (c.alabeo || 0) + n(17, .4) * .5 * k }; }
/* primer choque de un rayo con lo quieto (cm) o Infinity. o.dobles: cuenta también las caras de espaldas */
function rayo(E, ro, rd, max = 1e9, o = {}) {
  let best = max, hit = false; for (const [mat, g] of E.q.G) { if (mat.alfa === 'mezcla' || mat.fantasma || mat.viento) continue; const B = g.B; let a = 0, b = best; for (let k = 0; k < 3; k++) { const i = 1 / (rd[k] || 1e-9), q = (B[k] - ro[k]) * i, r = (B[k + 3] - ro[k]) * i; a = Math.max(a, Math.min(q, r)); b = Math.min(b, Math.max(q, r)); } if (a > b) continue;
    const p = g.p, I = g.i, N = g.n; for (let k = 0; k < I.length; k += 3) { const i0 = I[k] * 3, i1 = I[k + 1] * 3, i2 = I[k + 2] * 3; if (!o.dobles && N[i0] * rd[0] + N[i0 + 1] * rd[1] + N[i0 + 2] * rd[2] > 0) continue; const e1 = [p[i1] - p[i0], p[i1 + 1] - p[i0 + 1], p[i1 + 2] - p[i0 + 2]], e2 = [p[i2] - p[i0], p[i2 + 1] - p[i0 + 1], p[i2 + 2] - p[i0 + 2]], h = v3.cruz(rd, e2), D = v3.punto(e1, h); if (Math.abs(D) < 1e-7) continue; const s = [ro[0] - p[i0], ro[1] - p[i0 + 1], ro[2] - p[i0 + 2]], u = v3.punto(s, h) / D; if (u < 0 || u > 1) continue; const q = v3.cruz(s, e1), v = v3.punto(rd, q) / D; if (v < 0 || u + v > 1) continue; const t = v3.punto(e2, q) / D; if (t > .5 && t < best) { best = t; hit = true; } } }
  return hit ? best : Infinity;
}
const PLANOS = { general: [3.4, .5], entero: [1.55, .5], medio: [.95, .62], primero: [.62, .72] };
/* ¿alguien habla durante la toma que contiene t? */
function hablaEn(t) { if (typeof FILM === 'undefined' || !FILM.tomas || !FILM.dialogos) return false; const i = tomaEn(t), a = FILM.tomas[i].t0, b = finToma(i); return FILM.dialogos.some(q => q.t < b && (q.end ?? q.t + 2) > a); }
let RECO = { k: '', R: null };
/* encuadre automático: pone la cámara para que los sujetos llenen el plano, en horizontal o en vertical, sin atravesar muros.
   encuadra('taller', t, ['teo', 'rosa'], {plano: 'general'|'entero'|'medio'|'primero', angulo: 20, picado: 8, fov: 32, aire: 1, lado: 0})
   lado −1…1 deja aire a un lado (regla de los tercios). techo 0…0,4: sitio arriba para la caja de diálogo (solo, .2 si alguien habla en esa toma). Los sujetos son ids de vivo() o puntos [x,y,z] */
function encuadra(esc, t, S, o = {}) {
  const E = typeof esc === 'string' ? ESCENAS[esc] : esc, k = E.id + t; montaEscena(E); if (RECO.k !== k) RECO = { k, R: recoge(E, t) };
  const B = caja0(); for (const s of [].concat(S)) { if (Array.isArray(s)) { cajaMas(B, s); continue; } const a = RECO.R.actores.find(q => q.id === s) || E.q.objs.find(q => q.id === s); if (!a) throw new Error(`encuadra: no está «${s}» en ${E.id} a los ${t.toFixed(1)} s (hay: ${RECO.R.actores.map(q => q.id).concat(E.q.objs.map(q => q.id)).join(', ')})`); cajaMas(B, a.B.slice(0, 3)); cajaMas(B, a.B.slice(3)); }
  const te = o.techo ?? (hablaEn(t) ? .2 : 0), [kh, ky] = PLANOS[o.plano || 'medio'], asp = W / H, fov = o.fov ?? 34, h = Math.max(20, B[4] - B[1]), ang = (o.angulo ?? 0) * RAD, pic = (o.picado ?? 6) * RAD, aire = (o.aire ?? 1) * (1 + te * .55), tg = Math.tan(fov * RAD / 2);
  const an = Math.abs(Math.cos(ang)) * (B[3] - B[0]) + Math.abs(Math.sin(ang)) * (B[5] - B[2]), hv = Math.max(h * kh * aire, an * (S.length > 1 && Array.isArray(S) ? 1.25 : .9 * Math.min(1, kh)) * aire / asp), mira = [(B[0] + B[3]) / 2, B[1] + h * ky + hv * te * .42, (B[2] + B[5]) / 2], d0 = [Math.sin(ang) * Math.cos(pic), Math.sin(pic), -Math.cos(ang) * Math.cos(pic)], prof = Math.abs(d0[2]) * (B[5] - B[2]) / 2 + Math.abs(d0[0]) * (B[3] - B[0]) / 2;
  let d = hv / 2 / tg + prof, f = fov; const libre = rayo(E, mira, d0, d + 30, { dobles: true }); if (libre < d + 20) { const n = Math.max(35, libre - 20); f = Math.min(80, 2 * Math.atan(tg * d / n) / RAD); d = n; }
  /* en vertical camMat abre el fov por su cuenta: aquí ya está contado */
  if (asp < 1.6 && !(typeof FILM !== 'undefined' && FILM.vertical)) f = 2 * Math.atan(Math.tan(f * RAD / 2) / Math.min(1.9, 1.7778 / asp)) / RAD;
  const ojo = v3.mas(mira, d0, d), der = [Math.cos(ang), 0, Math.sin(ang)], des = -(o.lado || 0) * (asp < 1 ? .3 : 1) * hv * asp * .22; ojo[1] = Math.max(ojo[1], 12);
  return { ojo: v3.mas(ojo, der, des), mira: v3.mas(mira, der, des), fov: f, foco: d, apertura: o.apertura };
}
