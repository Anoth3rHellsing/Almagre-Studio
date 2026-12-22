/* COPIA parcial de Claude-Hollywood/escenarios/src/26_estructuras.js, Claude-Hollywood/escenarios/src/12_sol.js, Claude-Hollywood/escenarios/src/01_luces.js (la hace sync.py; no se edita aquí) */
/* ---------- pared por software: perspectiva exacta píxel a píxel ----------
   Una pared vertical vista en escorzo no se puede pintar exacta con transformaciones afines (Canvas 2D no tiene perspectiva):
   en tiras o triángulos, las hiladas de ladrillo y las juntas de azulejo salen en dientes o dobladas. Aquí se pinta columna a
   columna en un búfer de píxeles: en una pared vertical cada columna de pantalla es una columna de la textura escalada, así
   que el mapeo es exacto. Bordes suavizados por cobertura, textura con rip-mapas (prefiltrada a lo ancho y a lo alto por
   separado: sin moiré de lejos ni emborronar las paredes vistas muy de lado) e interpolación vertical. Un solo drawImage. */
const PXBUF = { c: null, g: null, id: null, d: null, w: 0, h: 0 };
/* caché de paredes ya pintadas: en un plano fijo cada pared sale igual en cada cuadro. Se guarda a la segunda vez que se pide
   lo mismo (así una cámara en movimiento no reserva nada) y se reutiliza desde la tercera. Las texturas se dan por fijas, como en texPx. */
const SWC = { m: new Map(), id: 0, px: 0 };
/* cada nivel sale del anterior reduciendo UNA dirección: (ku, kv) de (ku − 1, kv) a lo ancho, o de (0, kv − 1) a lo alto.
   (Antes, con ku y kv a la vez, se reducía también el alto ya reducido y la pared salía con la mitad de arriba estirada.) */
function texPx(T, ku, kv) {
  const key = ku * 16 + kv; T.rip = T.rip || {}; if (T.rip[key]) return T.rip[key];
  let L;
  if (!ku && !kv) { const c = T.c, im = c.getContext('2d').getImageData(0, 0, c.width, c.height); L = { w: c.width, h: c.height, d: new Uint32Array(im.data.buffer) }; }
  else { const S = ku ? texPx(T, ku - 1, kv) : texPx(T, ku, kv - 1), w = ku ? Math.max(1, S.w >> 1) : S.w, h = ku ? S.h : Math.max(1, S.h >> 1), d = new Uint32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i0 = ku ? y * S.w + Math.min(S.w - 1, x * 2) : Math.min(S.h - 1, y * 2) * S.w + x, i1 = ku ? y * S.w + Math.min(S.w - 1, x * 2 + 1) : Math.min(S.h - 1, y * 2 + 1) * S.w + x, p = S.d[i0], q = S.d[i1];
      d[y * w + x] = ((((p >>> 24) + (q >>> 24)) >> 1) << 24 | ((((p >> 16) & 255) + ((q >> 16) & 255)) >> 1) << 16 | ((((p >> 8) & 255) + ((q >> 8) & 255)) >> 1) << 8 | (((p & 255) + (q & 255)) >> 1)) >>> 0; }
    L = { w, h, d }; }
  return (T.rip[key] = L);
}
function vplaneSW(T, a, b, y0, y1, o = {}) {
  const m = ctx.getTransform(); if (Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6 || o.strips) { vplaneC(T, a, b, y0, y1, o); return; }
  const u0 = o.u0 ?? 0, u1 = o.u1 ?? 1, v0 = o.v0 ?? 0, v1 = o.v1 ?? 1, zm = CAM.z + 12;
  if (a[1] < zm && b[1] < zm) return;
  let A = a, B = b, U0 = u0, U1 = u1;
  if (a[1] < zm) { const f = (zm - a[1]) / (b[1] - a[1]); A = [lerp(a[0], b[0], f), zm]; U0 = lerp(u0, u1, f); }
  if (b[1] < zm) { const f = (zm - a[1]) / (b[1] - a[1]); B = [lerp(a[0], b[0], f), zm]; U1 = lerp(u0, u1, f); }
  const K = FOC * CAM.zoom, dx = B[0] - A[0], dz = B[1] - A[1], ma = m.a, me = m.e, md = m.d, mf = m.f;
  /* columna de pantalla (unidades) → fracción de la pared */
  const fAt = Xu => { const q = (Xu - CAM.tx) / K, den = dx - q * dz; return Math.abs(den) < 1e-12 ? 0 : (q * (A[1] - CAM.z) - (A[0] - CAM.x)) / den; };
  const dev = (x, y, z) => { const p = PJ(x, y, z); return [ma * p[0] + me, md * p[1] + mf]; };
  const c0 = dev(A[0], y0, A[1]), c1 = dev(B[0], y0, B[1]), c2 = dev(A[0], y1, A[1]), c3 = dev(B[0], y1, B[1]);
  const xa = Math.min(c0[0], c1[0]), xb = Math.max(c0[0], c1[0]), bx0 = Math.max(0, Math.floor(xa)), bx1 = Math.min(W, Math.ceil(xb));
  const by0 = Math.max(0, Math.floor(Math.min(c0[1], c1[1], c2[1], c3[1]))), by1 = Math.min(H, Math.ceil(Math.max(c0[1], c1[1], c2[1], c3[1])));
  if (bx1 <= bx0 || by1 <= by0) return;
  const key = `${T._sw || (T._sw = ++SWC.id)}|${A}|${B}|${y0}|${y1}|${U0}|${U1}|${v0}|${v1}|${CAM.x}|${CAM.y}|${CAM.z}|${CAM.zoom}|${CAM.tx}|${CAM.ty}|${ma}|${md}|${me}|${mf}|${W}|${H}`;
  const E = SWC.m.get(key);
  if (E) { SWC.m.delete(key); SWC.m.set(key, E); }
  if (E && E.c) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (o.a !== undefined) ctx.globalAlpha = o.a; ctx.drawImage(E.c, E.x, E.y); ctx.restore(); return; }
  if (!PXBUF.c || PXBUF.w !== W || PXBUF.h !== H) { PXBUF.c = mk(W, H); PXBUF.g = PXBUF.c.getContext('2d'); PXBUF.id = new ImageData(W, H); PXBUF.d = new Uint32Array(PXBUF.id.data.buffer); PXBUF.w = W; PXBUF.h = H; }
  const out = PXBUF.d, BW = W, iw = T.c.width, ih = T.c.height;
  for (let y = by0; y < by1; y++) out.fill(0, y * BW + bx0, y * BW + bx1);
  for (let X = bx0; X < bx1; X++) {
    const covX = Math.min(X + 1, xb) - Math.max(X, xa); if (covX <= 0) continue;
    const xc = clamp(X + .5, xa + .01, xb - .01), f = clamp(fAt((xc - me) / ma)), f2 = clamp(fAt((xc + 1 - me) / ma)), z = A[1] + dz * f, x = A[0] + dx * f;
    let top = md * PJ(x, y0, z)[1] + mf, bot = md * PJ(x, y1, z)[1] + mf; if (bot < top) { const tt = top; top = bot; bot = tt; }
    const hpx = bot - top; if (hpx < .05) continue;
    /* cuántos texeles caben en un píxel, a lo ancho y a lo alto → nivel del rip-mapa */
    const s = lerp(U0, U1, f), tu = Math.abs(lerp(U0, U1, f2) - s) * iw, tv = (v1 - v0) * ih / hpx;
    const ku = tu > 1.5 ? Math.min(6, Math.floor(Math.log2(tu))) : 0, kv = tv > 1.5 ? Math.min(6, Math.floor(Math.log2(tv))) : 0, L = texPx(T, ku, kv), Lw = L.w, Lh = L.h, D = L.d;
    const col = Math.min(Lw - 1, Math.max(0, Math.floor(s * Lw))), tA = v0 * Lh, tB = (v1 - v0) * Lh;
    const ya = Math.max(by0, Math.floor(top)), yb = Math.min(by1, Math.ceil(bot)), dt = tB / hpx, bi = covX >= .999;
    /* textura muy ampliada en vertical (más de dos píxeles por texel): se calcula una fila de cada dos y se copia */
    const step = tv < .45 ? 2 : 1;
    let tt = tA + ((ya + .5 - top) / hpx) * tB - .5;
    for (let Y = ya; Y < yb; Y += step, tt += dt * step) {
      const r0 = tt < 0 ? 0 : Math.min(Lh - 1, tt | 0), r1 = r0 + 1 < Lh ? r0 + 1 : r0, p = D[r0 * Lw + col], q = D[r1 * Lw + col];
      let px;
      if (p === q || tv >= 1) px = p;
      else { const f8 = tt < 0 ? 0 : ((tt - r0) * 256) | 0, g8 = 256 - f8;
        px = (((p >>> 24) * g8 + (q >>> 24) * f8) >> 8) << 24 | ((((p >> 16) & 255) * g8 + ((q >> 16) & 255) * f8) >> 8) << 16 | ((((p >> 8) & 255) * g8 + ((q >> 8) & 255) * f8) >> 8) << 8 | (((p & 255) * g8 + (q & 255) * f8) >> 8); }
      for (let k = 0; k < step && Y + k < yb; k++) { const yy = Y + k, cy = Math.min(yy + 1, bot) - Math.max(yy, top), cov = bi ? cy : covX * cy;
        out[yy * BW + X] = cov >= .999 ? px >>> 0 : ((((px >>> 24) * Math.max(0, cov)) | 0) << 24 | (px & 0xffffff)) >>> 0; }
    }
  }
  const bw = bx1 - bx0, bh = by1 - by0; PXBUF.g.putImageData(PXBUF.id, 0, 0, bx0, by0, bw, bh);
  if (E) { E.c = mk(bw, bh); E.c.getContext('2d').drawImage(PXBUF.c, bx0, by0, bw, bh, 0, 0, bw, bh); E.x = bx0; E.y = by0; SWC.px += bw * bh; }
  else SWC.m.set(key, { c: null });
  /* como mucho ocho pantallas de píxeles guardados y 400 claves recordadas: se van las que hace más que no se piden */
  const lim = 8 * W * H; if (SWC.px > lim || SWC.m.size > 400) for (const [k, e] of SWC.m) { if (SWC.px <= lim && SWC.m.size <= 400) break; if (e.c) SWC.px -= e.c.width * e.c.height; SWC.m.delete(k); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (o.a !== undefined) ctx.globalAlpha = o.a;
  ctx.drawImage(PXBUF.c, bx0, by0, bw, bh, bx0, by0, bw, bh); ctx.restore();
}
/* envolvente convexa 2D (cadena monótona) */
function hull2(P) {
  const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  up.pop(); lo.pop(); return lo.concat(up);
}
/* tinte global (oscurecer o calentar todo el cuadro) */
function tint(col, a, mode = 'multiply') { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = mode; ctx.globalAlpha = clamp(a); ctx.fillStyle = `rgb(${col})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
