/* =====================================================================
   2D · CÁMARA. {ojo:[x, y, z], mira:[x, y, z], fov} como en 3D, pero mira siempre al frente: mira desplaza el cuadro. Todo es función de t.
   ===================================================================== */
const PLANOS = { general: [3.4, .5], entero: [1.55, .5], medio: [.95, .62], primero: [.62, .72] };
function ponCamara(c) {
  if (!c || !c.ojo || !c.mira || ![...c.ojo, ...c.mira].every(isFinite)) throw new Error(`la cámara no es {ojo:[x, y, z], mira:[x, y, z], fov}: ${JSON.stringify(c)}`); const asp = W / H, nat = typeof FILM !== 'undefined' && FILM.vertical, z = 500 / Math.tan((c.fov ?? 34) * PI / 360) / FOC / (asp < 1.6 && !nat ? Math.min(1.9, 1.7778 / asp) : 1), dz = Math.max(20, c.mira[2] - c.ojo[2]), s = FOC * z / dz;
  camSet({ x: c.ojo[0], y: -c.ojo[1], z: c.ojo[2], zoom: z, tx: (c.ojo[0] - c.mira[0]) * s, ty: (c.mira[1] - c.ojo[1]) * s }); return c;
}
/* punto del mundo → [x, y] en px del lienzo y distancia en cm */
function aPantalla(p) { const q = toPx(PJ(p[0], -p[1], p[2])); return [q[0], q[1], p[2] - CAM.z]; }
/* recorrido por claves [[t, {ojo, mira, fov}]…]: arranca y frena suave y pasa sin parar por las intermedias */
function travel(t, K) {
  const n = K.length; if (t <= K[0][0] || n < 2) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t >= K[i + 1][0]) i++;
  const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, C = { ...K[i][1] }, pend = (k, f) => k <= 0 || k >= n - 1 ? 0 : (f(k + 1) - f(k - 1)) / (K[k + 1][0] - K[k - 1][0]), H_ = f => { const a = f(i), b = f(i + 1), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h * pend(i, f) + (-2 * u3 + 3 * u2) * b + (u3 - u2) * h * pend(i + 1, f); };
  for (const q of ['ojo', 'mira']) C[q] = [0, 1, 2].map(e => H_(k => K[k][1][q][e])); if (K.some(k => k[1].fov !== undefined)) C.fov = H_(k => K[k][1].fov ?? 34); return C;
}
/* pulso de cámara en mano */
function temblor(c, t, k = 1) { const n = (a, f) => N2(t * f + a, a * 3.1), d = Math.hypot(...c.mira.map((v, i) => v - c.ojo[i])) * .006 * k; return { ...c, mira: [c.mira[0] + n(9, .45) * d, c.mira[1] + n(13, .55) * d, c.mira[2]] }; }
function hablaEn(t) { if (typeof FILM === 'undefined' || !FILM.tomas || !FILM.dialogos) return false; const i = tomaEn(t), a = FILM.tomas[i].t0, b = finToma(i); return FILM.dialogos.some(q => q.t < b && (q.end ?? q.t + 2) > a); }
let RECO = { k: '', R: null };
/* encuadre automático: encuadra('plaza', t, ['ski', 'brusca'], {plano: 'general'|'entero'|'medio'|'primero', angulo: 0…30 (la cámara se aparta a un lado y se ven los costados), picado: 6, fov: 30, aire: 1, lado: −1…1 (sitio a un lado), techo: 0…0,4 (sitio arriba para el bocadillo; se pone solo si alguien habla)}).
   Sirve en horizontal y vertical. Los sujetos son ids de vivo(), ids de monta() o puntos [x, y, z] */
function encuadra(esc, t, S, o = {}) {
  const E = typeof esc === 'string' ? ESCENAS[esc] : esc, k = E.id + t; montaEscena(E); if (RECO.k !== k) RECO = { k, R: recoge(E, t) }; const B = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], mas = p => { for (let i = 0; i < 3; i++) { B[i] = Math.min(B[i], p[i]); B[i + 3] = Math.max(B[i + 3], p[i]); } }, L = [].concat(Array.isArray(S) && typeof S[0] === 'number' ? [S] : S);
  for (const s of L) { if (Array.isArray(s)) { mas(s); continue; } const a = RECO.R.actores.find(q => q.id === s) || E.q.objs.find(q => q.id === s); if (!a) throw new Error(`encuadra: no está «${s}» en ${E.id} a los ${t.toFixed(1)} s (hay: ${RECO.R.actores.map(q => q.id).concat(E.q.objs.map(q => q.id)).join(', ')})`); mas(a.B.slice(0, 3)); mas(a.B.slice(3)); }
  const te = o.techo ?? (!hablaEn(t) ? 0 : W > H && o.plano !== 'general' && o.plano !== 'entero' ? .32 : .2), P = PLANOS[o.plano || 'medio']; if (!P) throw new Error(`plano «${o.plano}»: usa ${Object.keys(PLANOS).join(', ')}`); const [kh, ky] = P, asp = W / H, f0 = o.fov ?? 30, h = Math.max(20, B[4] - B[1]), aire = (o.aire ?? 1) * (1 + te * .55), an = B[3] - B[0], hv = Math.max(h * kh * aire, an * (L.length > 1 ? 1.25 : .9 * Math.min(1, kh)) * aire / asp), v = asp < 1.6 && !(typeof FILM !== 'undefined' && FILM.vertical) ? Math.min(1.9, 1.7778 / asp) : 1;
  const d = hv / 2 / (Math.tan(f0 * PI / 360) * v), des = -(o.lado || 0) * (asp < 1 ? .3 : 1) * hv * asp * .22, mira = [(B[0] + B[3]) / 2 + des, B[1] + h * ky + hv * te * .42, B[2]], a = clamp(o.angulo ?? 0, -40, 40) * PI / 180;
  return { ojo: [mira[0] + Math.sin(a) * d, Math.max(12, mira[1] + d * Math.sin((o.picado ?? 6) * PI / 180)), B[2] - d], mira, fov: f0 };
}
