/* =====================================================================
   BLOOD LACES · CAPÍTULO 1 «FELIZ CUMPLEAÑOS, LISA» · tiempos y utilidades comunes
   Guion por tiempos en ../BIBLIA.md. Todo es función de t.
   ===================================================================== */
const BT = {
  P0: 0, P1: 28,                    // prólogo: las manos y el nudo
  EXT0: 28, EXT1: 50,               // Lakeview al amanecer
  ROOM0: 50, KARL0: 57, KARL1: 76, ROOM1: 115,   // la habitación: Karl, el teléfono, vestirse, los cordones
  STAIR0: 115, STAIR1: 160,         // la escalera
  DIN0: 160, MONT0: 215, LISA0: 275, CAKE0: 305, DOOR0: 335,   // la fiesta de Lisa
  FREEZE0: 375, FLASH0: 405, FLASH1: 435, KNEEL1: 470, DECIDE1: 500, OUT1: 515,   // una vela
  CAR0: 515, LAKE0: 535, WIDE0: 565, CLOSE0: 580, END: 600,
};
const segT = (t, a, b) => clamp((t - a) / (b - a));
const SCENES = [], FILM_LOAD = [];   // cada módulo de escena añade [t0, t1, fn] y sus pasos de carga
/* cámara por tramos: [[t, {x, y, zoom, ty}], …] con interpolación suave (cut: corte seco) */
function camKeys(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { if (B.cut) return A; const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } }
  return K[K.length - 1][1];
}
/* un personaje humano en la lista de profundidad, con su sombra de contacto */
function humPut(id, f, x, z, o = {}) {
  put(z, () => { if (!o.noShadow) pxShadow(id, x, z, o.y || 0, { w: 12, a: o.shA ?? .26 }); pxDraw(id, f, x, o.y || 0, z, o); if (o.after) o.after(); });
}
/* caminar: cuadros de 4 tiempos (pierna, nada, pierna, nada) y balanceo de brazos */
function walkF(t, f = {}, fps = 6) { const st = Math.floor(t * fps) % 4; return { ...f, ...[{ legL: 2, swing: 1 }, {}, { legR: 2, swing: -1 }, {}][st] }; }
const blinkAt = (t, seed = 0) => ((t * .37 + seed) % 1) < .045;
/* ---------- narración: tarjetas en cursiva sobre una franja que oscurece el pie del cuadro ---------- */
const NAR = [];
function narDraw(t) {
  const n = NAR.find(q => t >= q.t0 && t < q.t1); if (!n) return;
  const a = Math.min(clamp((t - n.t0) / .8), clamp((n.t1 - t) / .8)), fs = Math.round(H * .036), lh = fs * 1.32;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `italic 500 ${fs}px "Cormorant Garamond", "Times New Roman", serif`;
  const maxW = Math.min(W * .74, fs * 30), words = n.txt.split(' '), lines = []; let cur = '';
  for (const w of words) { const s = cur ? cur + ' ' + w : w; if (ctx.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } if (cur) lines.push(cur);
  const y0 = H * (n.top ? .1 : .86) - (lines.length - 1) * lh / 2, band = ctx.createLinearGradient(0, y0 - lh * 2, 0, y0 + lines.length * lh + lh);
  band.addColorStop(0, 'rgba(12,10,18,0)'); band.addColorStop(.35, `rgba(12,10,18,${.55 * a})`); band.addColorStop(.75, `rgba(12,10,18,${.55 * a})`); band.addColorStop(1, 'rgba(12,10,18,0)');
  ctx.fillStyle = band; ctx.fillRect(0, y0 - lh * 2, W, lines.length * lh + lh * 3);
  /* aparece palabra a palabra, como tinta que llega */
  const shown = (t - n.t0) * (n.wps ?? 3.2); let k = 0;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((L, i) => { const ws = L.split(' '); let x = W / 2 - ctx.measureText(L).width / 2;
    for (const w of ws) { const wa = clamp(shown - k) * a; ctx.fillStyle = `rgba(246,238,226,${wa})`; const ww = ctx.measureText(w + ' ').width; ctx.textAlign = 'left'; ctx.fillText(w, x, y0 + i * lh + (1 - clamp(shown - k)) * 4); x += ww; k++; } });
  ctx.restore(); T0();
}
/* ---------- rótulo de lugar y hora (tipografía de la serie, no el rótulo pixel de Vapor) ---------- */
const PLACES = [];
function placeDraw(t) {
  const L = PLACES.find(q => t >= q.t0 && t < q.t1); if (!L) return;
  const a = Math.min(clamp((t - L.t0) / 1.0), clamp((L.t1 - t) / 1.0)), fs = Math.round(H * .03);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const bw = Math.max(fs * 6, fs * .62 * .62 * L.small.length * 1.9 + fs * 2); ctx.fillStyle = `rgba(14,10,18,${.55 * a})`; ctx.fillRect(W * .04, H * .12 - fs * 1.7, bw, fs * 3.2);
  ctx.fillStyle = `rgba(250,244,236,${.95 * a})`; ctx.shadowColor = `rgba(0,0,0,${.6 * a})`; ctx.shadowBlur = fs * .4;
  ctx.font = `600 ${fs * 1.5}px "Cormorant Garamond", "Times New Roman", serif`; ctx.fillText(L.big, W * .055, H * .12);
  ctx.font = `500 ${Math.round(fs * .62)}px "Space Mono", ui-monospace, monospace`; ctx.fillText(L.small.toUpperCase().split('').join(String.fromCharCode(8202)), W * .057, H * .12 + fs * 1.05);
  ctx.restore(); T0();
}
/* ---------- hojas de otoño que caen (sin estado): en una caja del mundo ---------- */
const LEAFC = [[214, 96, 40], [232, 150, 52], [186, 58, 40], [240, 196, 80], [150, 70, 40]];
function leafFall(t, B, n = 40, seed = 1, o = {}) {
  for (let i = 0; i < n; i++) {
    const per = 7 + hsh(i, seed) * 6, ph = ((t * (o.speed ?? 1) + hsh(i, seed + 1) * per) % per) / per;
    const x = B.x0 + hsh(i, seed + 2) * (B.x1 - B.x0) + Math.sin(ph * 9 + i) * 40 + (o.wind ?? 30) * ph * per, z = B.z0 + hsh(i, seed + 3) * (B.z1 - B.z0), y = lerp(B.y0, B.y1, ph);
    if (o.freeze !== undefined) { /* congelado: se quedan donde estaban */ }
    const p = PJ(x, y, z), s = PS(z) * (5 + hsh(i, seed + 4) * 4), r = ph * 14 + i;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(r); ctx.scale(1, Math.abs(Math.cos(r * 1.7)) * .8 + .2);
    ctx.fillStyle = cssc(LEAFC[i % LEAFC.length], o.a ?? .95); ctx.beginPath(); ctx.ellipse(0, 0, s, s * .55, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
}
/* vaho del aliento en el frío: tres bocanadas que suben y se abren */
function breath(t, x, y, z, o = {}) {
  const per = o.per ?? 3.4;
  for (let k = 0; k < 3; k++) { const a = ((t + k * per / 3) % per) / per; if (a > .55) continue; const u = a / .55, p = PJ(x + (o.dir ?? 1) * u * 26, y - u * 14, z), r = (3 + u * 14) * PS(z);
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(236,242,250,${.32 * (1 - u)})`); g.addColorStop(1, 'rgba(236,242,250,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
}
function black() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function fillBg(c) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* ---------- actores por tramos: W = camina de A a B, S = quieto en A. f(t, u) da el cuadro ---------- */
const ACW = (t0, t1, a, b, f = {}, o = {}) => ({ t0, t1, a, b, walk: true, f, ...o });
const ACS = (t0, t1, a, f = {}, o = {}) => ({ t0, t1, a, b: a, walk: false, f, ...o });
function actorAt(L, t) {
  let s = L[0]; for (const q of L) { if (t >= q.t0) s = q; }
  if (!s || t < s.t0 && s === L[0]) { if (!s) return null; }
  const u = s.t1 > s.t0 ? clamp((t - s.t0) / (s.t1 - s.t0)) : 1, e = s.ease ? sm(u) : u, A = s.a, B = s.b;
  const x = lerp(A[0], B[0], e), z = lerp(A[1], B[1], e), y = lerp(A[2] ?? 0, B[2] ?? 0, e);
  if (s.hide || (t < L[0].t0)) return { hide: true, x, y, z };
  const base = typeof s.f === 'function' ? s.f(t, u) : s.f, moving = s.walk && u < 1 && t < s.t1;
  return { x, y, z, f: moving ? walkF(t, base, s.fps ?? 6) : { ...base, eyes: base.eyes || (blinkAt(t, x * .001) ? 'blink' : undefined) }, flip: s.flip ?? (B[0] < A[0]), seg: s, u };
}
