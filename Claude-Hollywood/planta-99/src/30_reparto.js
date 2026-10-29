/* =====================================================================
   PLANTA 99 · EL REPARTO EN ESCENA Y LOS EFECTOS COMUNES
   ram(): Ramiro de agente en coordenadas del mundo (yw = y del mundo, hacia abajo; los pies en yw).
   habla(who, t): ¿está diciendo una línea ahora? (para mover el pico o el bigote).
   La cabina y el contrapeso del capítulo 1–2 van atados por el cable: planta de la cabina + planta del contrapeso = CW_SUM.
   ===================================================================== */
const CW_SUM = 33, CROSS = CW_SUM / 2;
Object.assign(ALTO, { botones: 125, ramiro: 46 });
function habla(who, t) { for (const d of DLG) if (d.who === who && d.end != null && t >= d.t && t < d.end) return true; return false; }
const boca = (who, t, per = 7) => habla(who, t) && Math.floor(t * per) % 2 === 0;
function ram(put_, t, f, x, yw, z, o = {}) { actor(put_, 'ramiro', { spy: true, feet: true, shades: true, blink: blinkAt(t, 5), quack: boca('ramiro', t), ...f }, x, -yw, z, o); }
function botonesA(put_, t, f, x, yw, z, k = 1, o = {}) { actor(put_, 'botones', { blink: blinkAt(t, 9), talk: boca('botones', t, 9), ...f }, x, -yw, z, { k, ...o }); }
/* trepar: la altura sube a saltos de peldaño (30 cm) y el ala alterna */
const trepa = h => ({ climb: Math.floor(h / 30) % 2, step: Math.floor(h / 30) % 2 });
/* curvas de movimiento: arranque y frenada */
const easeIn = u => u * u, easeOut = u => 1 - (1 - u) * (1 - u);
/* ---------- efectos en pantalla (función de t) ---------- */
/* el letrero gigante (¡ZUM!, ¡DING!) medido por el ancho: en vertical, con la medida por el alto se salía por los lados */
function bigW(s, t, t0, t1, col, o = {}) { bigWord(s, t, t0, t1, col, { ...o, size: Math.max(o.size ?? 60, s.length * 6 * 1.25 * H / (W * .9)) }); }
/* líneas de velocidad verticales (subir o bajar deprisa): k 0…1, dir −1 = suben */
function speedLines(t, k, dir = -1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 26; i++) { const x = hsh(i, 1) * W, L = (80 + hsh(i, 2) * 260) * H / 1000, sp = (1.6 + hsh(i, 3) * 2) * H, y = ((t * sp * -dir + hsh(i, 4) * H * 2) % (H * 2)) - L;
    ctx.fillStyle = `rgba(255,255,255,${(.12 + .25 * hsh(i, 5)) * k})`; ctx.fillRect(x, y, Math.max(1, 2 * H / 1000), L); } ctx.restore(); T0(); }
/* polvo que sube desde abajo (el golpe de la cabina en el foso) */
function polvo(t, t0, k = 1) { const a = t - t0; if (a < 0 || a > 3) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 30; i++) { const u = clamp(a / (1.5 + hsh(i, 1) * 1.5)), x = W * (.2 + hsh(i, 2) * .6) + Math.sin(a * 2 + i) * 20, y = H * (1.05 - u * (.5 + hsh(i, 3) * .5)), r = (20 + u * 70) * H / 1000;
    ctx.fillStyle = `rgba(170,160,150,${.35 * (1 - u) * k})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* chispasP9 (el cuac-fu en los botones) en px de pantalla alrededor de (x, y) */
function chispasP9(t, x, y, k = 1, seed = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const s = H / 1000;
  for (let i = 0; i < 16; i++) { const ph = (t * 3 + hsh(i, seed)) % 1, a = hsh(i, seed + 1) * TAU, r = ph * (40 + hsh(i, seed + 2) * 80) * s; ctx.fillStyle = `rgba(255,${200 + hsh(i, 3) * 55},${80 + hsh(i, 4) * 100},${(1 - ph) * k})`; ctx.fillRect(x + Math.cos(a) * r, y + Math.sin(a) * r + ph * ph * 40 * s, 4 * s, 4 * s); }
  ctx.restore(); T0(); }
/* bajo el agua: verde azulado por encima de todo y rayos de luz que bajan ondulando */
function bajoAgua(t, k = 1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(30,110,150,${.35 * k})`; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const x = W * (hsh(i, 1) + Math.sin(t * .4 + i) * .05), w = W * (.04 + hsh(i, 2) * .06), g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(170,240,255,${.22 * k})`); g.addColorStop(1, 'rgba(170,240,255,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w * 2.2 + W * .1, H); ctx.lineTo(x + W * .1, H); ctx.fill(); }
  ctx.restore(); T0(); }
/* burbujas en pantalla (bajo el agua) */
function burbujas(t, k = 1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const s = H / 1000;
  for (let i = 0; i < 40; i++) { const u = (t * (.2 + hsh(i, 1) * .3) + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin(t * 2 + i) * 14 * s, y = H * (1.1 - u * 1.2), r = (3 + hsh(i, 4) * 12) * s;
    ctx.strokeStyle = `rgba(220,245,255,${.6 * k})`; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(255,255,255,${.5 * k})`; ctx.fillRect(x - r * .4, y - r * .5, r * .35, r * .35); }
  ctx.restore(); T0(); }
/* el patito de goma (amarillo, de la piscina), en el mundo */
function patito(x, yw, z, t, k = 1) { const p = PJ(x, yw - 6, z), s = PS(z) * k, b = Math.sin(t * 2.2) * 2 * s; ctx.save(); ctx.translate(p[0], p[1] + b);
  ctx.fillStyle = 'rgb(255,214,40)'; ctx.beginPath(); ctx.ellipse(0, 0, 16 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(10 * s, -12 * s, 8 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(255,130,30)'; ctx.beginPath(); ctx.moveTo(17 * s, -13 * s); ctx.lineTo(25 * s, -11 * s); ctx.lineTo(17 * s, -9 * s); ctx.fill(); ctx.fillStyle = '#000'; ctx.fillRect(11 * s, -15 * s, 2.4 * s, 2.4 * s);
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-8 * s, -5 * s, 6 * s, 2 * s); ctx.restore(); }
/* el cartel FUERA DE SERVICIO colgado de la gorra de Botones (en el mundo) */
function cartelFuera(x, yw, z, t, u = 1) { if (u <= 0) return; const p = PJ(x, yw, z), s = PS(z), sw = Math.sin(t * 3) * .08 * u, w = 130 * s, h = 44 * s; ctx.save(); ctx.translate(p[0], p[1] - (1 - u) * 200 * s); ctx.rotate(sw);
  ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(-w * .3, 0); ctx.lineTo(0, -20 * s); ctx.lineTo(w * .3, 0); ctx.stroke();
  ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(-w / 2, 0, w, h); ctx.strokeStyle = 'rgb(200,40,46)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(-w / 2 + 3 * s, 3 * s, w - 6 * s, h - 6 * s);
  ctx.fillStyle = 'rgb(200,40,46)'; ctx.font = `${17 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FUERA DE SERVICIO', 0, h / 2 + 1 * s); ctx.restore(); }
/* los becarios atrapados del vestíbulo (con su café): [x, z, semilla] */
const BECS = [[-300, 700, 1], [-250, 820, 2], [240, 760, 3], [300, 660, 4], [190, 880, 6]];
function becarios(put_, t, o = {}) { for (const [x, z, k] of BECS) actor(put_, 'becario', { blink: blinkAt(t, k), cup: true, happy: !!o.happy, wide: !!o.wide, tired: !o.happy && !o.wide && k % 2 === 1 }, x, 0, z, { flip: x > 0 }); }
