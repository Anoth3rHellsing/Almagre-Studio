/* =====================================================================
   EL JURAMENTO ROTO · EL CINE DE ALMAGRE (el marco: la película se proyecta en el Teatro Principal)
   La pantalla de cine baja del peine delante del fondo del escenario; el proyector está en la cabina del fondo de la sala.
   Planta (la del Teatro Principal, mapas/src/40_teatro.js): el escenario en y −110 (TE.SY); la pantalla en z 2050,
   de x −900 a 900 y de y −900 a −175 (2,48 : 1, como un cinemascope); la cinta roja de la inauguración cruza la embocadura
   en z 1410 a 70 cm sobre las tablas (y −180), atada a los pilares (x ±1000).
   Lo que hay aquí:
     · cinePantalla(t, f, k): la pantalla con su marco negro; f(g, w, h, t) pinta lo proyectado (k = brillo del proyector);
     · cineHaz(t, k): el haz del proyector desde la cabina (va en o.fx, encima de la oscuridad de la sala);
     · cineCinta(t, tCut): la cinta con su lazo; después del corte, las dos mitades caen y se mecen;
     · tijeras(t, x, y, z, open): las tijeras gigantes del alcalde (y↑ como pxDraw);
     · palomitas(x, y, z): un cubo de palomitas a rayas;
     · lo proyectado: scrLogo, scrCuenta(t0), scrTitulo(ep, sub), scrTexto(lines), scrColor(col), scrNegro;
     · cineBandas(k): las bandas negras de la película (arriba y abajo) y el parpadeo del proyector, para todo lo de dentro de la película.
   ===================================================================== */
const CINE = { X0: -900, X1: 900, Y0: -900, Y1: -175, Z: 2050, W: 1024, H: 413, c: null, g: null, CUT: { z: 1410, y: -180 } };
function cinePaint() { CINE.c = mk(CINE.W, CINE.H); CINE.g = CINE.c.getContext('2d'); }
/* la pantalla de cine (en la lista de profundidad) */
function cinePantalla(t, f, k = 1) {
  const g = CINE.g, w = CINE.W, h = CINE.H; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, w, h); if (f) f(g, w, h, t); g.restore();
  put(CINE.Z, () => { const a = PJ(CINE.X0 - 60, CINE.Y0 - 50, CINE.Z), b = PJ(CINE.X1 + 60, CINE.Y1 + 30, CINE.Z), s = PS(CINE.Z); ctx.fillStyle = 'rgb(12,10,14)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const c = PJ(CINE.X0, CINE.Y0, CINE.Z - 1), d = PJ(CINE.X1, CINE.Y1, CINE.Z - 1); ctx.globalAlpha = .35 + .65 * k; ctx.drawImage(CINE.c, c[0], c[1], d[0] - c[0], d[1] - c[1]); ctx.globalAlpha = 1;
    const v = ctx.createRadialGradient((c[0] + d[0]) / 2, (c[1] + d[1]) / 2, (d[1] - c[1]) * .3, (c[0] + d[0]) / 2, (c[1] + d[1]) / 2, (d[0] - c[0]) * .62); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${.25 + .3 * (1 - k)})`); ctx.fillStyle = v; ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]);
    const tp = PJ(0, CINE.Y0 - 50, CINE.Z), bar = PJ(0, TE.PT - 40, CINE.Z); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 3 * s); for (const x of [CINE.X0 + 100, CINE.X1 - 100]) { const q = PJ(x, CINE.Y0 - 50, CINE.Z), r = PJ(x, TE.PT - 40, CINE.Z); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); }
    teHoleRect(c[0], c[1], d[0], d[1], .25 + .7 * k, 14); if (k > .05) LGT((c[0] + d[0]) / 2, d[1], (d[0] - c[0]) * .6, '230,236,255', .22 * k); });
}
/* el haz del proyector: de la cabina (0, −900, −260) al centro de la pantalla */
function cineHaz(t, k, col = '236,240,255') { if (k < .01) return; teBeam(t, [0, -900, -260], [0, (CINE.Y0 + CINE.Y1) / 2, CINE.Z], col, k, { w0: 12, w1: (CINE.X1 - CINE.X0) * .48, dust: true }); }
/* la cinta roja (tCut = el corte; antes, tensa con su lazo; después, dos mitades que caen y se mecen) */
function cineCinta(t, tCut) {
  const z = CINE.CUT.z, y = CINE.CUT.y, s = PS(z), u = t - tCut, red = 'rgb(206,30,46)', dark = 'rgb(150,20,34)';
  put(z - 2, () => { ctx.lineCap = 'round';
    if (u < 0) { const P = []; for (let i = 0; i <= 30; i++) { const v = i / 30, x = lerp(-1000, 1000, v); P.push(PJ(x, y + Math.sin(v * PI) * 14 + Math.sin(t * 2 + v * 6) * 1.5, z)); }
      ctx.strokeStyle = red; ctx.lineWidth = Math.max(2, 12 * s); ctx.beginPath(); P.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.strokeStyle = 'rgba(255,160,160,.6)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke();
      const c = PJ(0, y + 14, z - 1); ctx.fillStyle = red; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(c[0] + sx * 60 * s, c[1] - 50 * s, c[0] + sx * 64 * s, c[1]); ctx.quadraticCurveTo(c[0] + sx * 60 * s, c[1] + 40 * s, c[0], c[1]); ctx.fill();
        ctx.beginPath(); ctx.moveTo(c[0] + sx * 6 * s, c[1]); ctx.lineTo(c[0] + sx * 34 * s, c[1] + 80 * s); ctx.lineTo(c[0] + sx * 18 * s, c[1] + 76 * s); ctx.lineTo(c[0] + sx * 2 * s, c[1] + 6 * s); ctx.fill(); } ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(c[0], c[1], 14 * s, 0, TAU); ctx.fill(); return; }
    for (const sx of [-1, 1]) { const ang = PI / 2 * (1 - Math.exp(-u * 3)) + Math.sin(u * 5) * .35 * Math.exp(-u * 1.2), L = 1000, P = [];
      for (let i = 0; i <= 24; i++) { const v = i / 24, a = ang * Math.pow(v, .7), x = sx * (1000 - Math.cos(a) * L * v * .98), yy = y + Math.sin(a) * L * v * .98 * .7; P.push(PJ(x, Math.min(yy, TE.SY - 2), z)); }
      ctx.strokeStyle = red; ctx.lineWidth = Math.max(2, 12 * s); ctx.beginPath(); P.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); } });
}
/* las tijeras gigantes del alcalde (y↑ = altura, como pxDraw); open 0…1 */
function tijeras(t, x, y, z, open = 1, flip = false) {
  const p = PJ(x, -y, z), s = PS(z) * (flip ? -1 : 1), sa = Math.abs(s), a = .05 + .38 * open;
  ctx.save(); ctx.translate(p[0], p[1]);
  for (const sg of [-1, 1]) { ctx.save(); ctx.rotate(sg * a); ctx.fillStyle = 'rgb(214,220,230)'; ctx.beginPath(); ctx.moveTo(0, -3 * sa); ctx.lineTo(90 * s, -1 * sa); ctx.lineTo(0, 4 * sa); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(s > 0 ? 10 * sa : -60 * sa, -2 * sa, 50 * sa, 1.4 * sa);
    ctx.strokeStyle = 'rgb(214,170,60)'; ctx.lineWidth = Math.max(1, 6 * sa); ctx.beginPath(); ctx.ellipse(-28 * s, 0, 16 * sa, 10 * sa, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = 'rgb(214,170,60)'; ctx.beginPath(); ctx.arc(0, 0, 5 * sa, 0, TAU); ctx.fill(); ctx.restore();
}
/* un cubo de palomitas a rayas rojas y blancas (y↑) */
function palomitas(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(214,40,50)'; ctx.beginPath(); ctx.moveTo(p[0] - 16 * s + i * 6.4 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 16 * s + (i + 1) * 6.4 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 12 * s + (i + 1) * 4.8 * s, p[1]); ctx.lineTo(p[0] - 12 * s + i * 4.8 * s, p[1]); ctx.fill(); }
  ctx.fillStyle = 'rgb(255,240,190)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(p[0] - 14 * s + (i % 5) * 7 * s, p[1] - 32 * s - (i > 4 ? 5 * s : 0), 4.4 * s, 0, TAU); ctx.fill(); } }
/* ---------- lo que se proyecta (en px del lienzo de la pantalla) ---------- */
function scrNegro(g, w, h) { g.fillStyle = '#060508'; g.fillRect(0, 0, w, h); }
function scrColor(col) { return (g, w, h, t) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * .6); gr.addColorStop(0, cssc(shc(col, .25))); gr.addColorStop(1, cssc(shc(col, -.6))); g.fillStyle = gr; g.fillRect(0, 0, w, h); }; }
/* la cortinilla de estreno del cine: CINE DE ALMAGRE · GRAN ESTRENO (art déco dorado sobre granate) */
function scrLogo(g, w, h, t) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(90,16,30)'); gr.addColorStop(1, 'rgb(40,8,16)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const a = PI + i / 25 * PI; g.strokeStyle = `rgba(255,210,120,${.1 + .06 * Math.sin(t * 2 + i)})`; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, h * 1.05); g.lineTo(w / 2 + Math.cos(a) * w, h * 1.05 + Math.sin(a) * w); g.stroke(); }
  g.strokeStyle = 'rgb(220,176,90)'; g.lineWidth = 4; g.strokeRect(24, 20, w - 48, h - 40); g.strokeRect(34, 30, w - 68, h - 60);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgb(250,226,160)'; g.font = `700 ${h * .2}px "Cinzel", serif`; g.fillText('CINE DE ALMAGRE', w / 2, h * .42); g.font = `${h * .1}px "Bebas Neue", sans-serif`; g.fillStyle = 'rgb(255,240,210)'; g.fillText('·  GRAN ESTRENO  ·', w / 2, h * .66);
  for (let i = 0; i < 9; i++) { const x = w * (.1 + i * .1), y = h * .85, on = (i + Math.floor(t * 6)) % 3 === 0; g.fillStyle = on ? 'rgb(255,250,220)' : 'rgba(255,200,120,.5)'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); } }
/* la cuenta atrás de la cola de la película: círculo que barre, cruz y el número (de 3 a 1 desde t0) */
function scrCuenta(t0) { return (g, w, h, t) => { const u = t - t0, n = Math.max(1, 3 - Math.floor(u)), f = u - Math.floor(u); g.fillStyle = 'rgb(170,166,160)'; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, R = h * .44; g.fillStyle = 'rgb(120,116,112)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R * 1.6, -PI / 2, -PI / 2 + f * TAU); g.closePath(); g.fill();
  g.strokeStyle = 'rgb(40,38,38)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, cy); g.lineTo(w, cy); g.moveTo(cx, 0); g.lineTo(cx, h); g.stroke(); for (const r of [R, R * .82]) { g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); }
  g.fillStyle = 'rgb(20,18,18)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${h * .62}px "Space Mono", monospace`; g.fillText(String(n), cx, cy + h * .04);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(20,18,18,${hsh(i, Math.floor(t * 18)) * .5})`; g.fillRect(hsh(i, Math.floor(t * 24) + 1) * w, hsh(i, Math.floor(t * 24) + 2) * h, 2, 2 + hsh(i, 3) * 30); } }; }
/* el título de un episodio: una llama, el nombre de la serie en Cinzel dorado y el subtítulo */
function scrTitulo(ep, sub, a = 1) { return (g, w, h, t) => { g.fillStyle = '#07060a'; g.fillRect(0, 0, w, h); g.globalAlpha = a;
  const fx = w / 2, fy = h * .22, fh = h * .14 + Math.sin(t * 7) * 3; for (const [c, sc] of [['rgba(230,60,40,.9)', 1], ['rgba(255,170,60,.95)', .66], ['rgba(255,245,210,1)', .3]]) { g.fillStyle = c; g.beginPath(); g.moveTo(fx - 16 * sc, fy); g.quadraticCurveTo(fx - 16 * sc, fy - fh * sc * .5, fx + Math.sin(t * 3) * 3, fy - fh * sc); g.quadraticCurveTo(fx + 16 * sc, fy - fh * sc * .5, fx + 16 * sc, fy); g.quadraticCurveTo(fx, fy + 10 * sc, fx - 16 * sc, fy); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgb(236,196,110)'; g.font = `700 ${h * .17}px "Cinzel", serif`; g.fillText('EL JURAMENTO ROTO', w / 2, h * .5);
  g.fillStyle = 'rgb(214,40,52)'; g.fillRect(w * .3, h * .62, w * .4, 3); g.fillStyle = 'rgb(240,232,214)'; g.font = `${h * .075}px "Cinzel", serif`; g.fillText(ep, w / 2, h * .72); if (sub) { g.font = `700 ${h * .09}px "Cinzel", serif`; g.fillStyle = 'rgb(250,240,220)'; g.fillText(sub, w / 2, h * .85); } g.globalAlpha = 1; }; }
/* rótulo de texto en la pantalla (líneas centradas) */
function scrTexto(lines, col = 'rgb(240,232,214)') { return (g, w, h) => { g.fillStyle = '#07060a'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach(([s, size, c], i) => { g.fillStyle = c || col; g.font = `${size >= .12 ? 700 : 400} ${h * size}px "Cinzel", serif`; g.fillText(s, w / 2, h * (.5 + (i - (lines.length - 1) / 2) * .2)); }); }; }
/* las bandas negras de la película proyectada, el parpadeo del proyector y unas motas de polvo (todo lo de dentro de la película) */
function cineBandas(t, k = 1) {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const bh = H * .095 * k; ctx.fillStyle = '#050406'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh);
  const fl = .03 * (hsh(Math.floor(t * 24), 3) - .5); if (fl > 0) { ctx.fillStyle = `rgba(255,250,236,${fl})`; ctx.fillRect(0, bh, W, H - 2 * bh); } else { ctx.fillStyle = `rgba(0,0,0,${-fl})`; ctx.fillRect(0, bh, W, H - 2 * bh); }
  for (let i = 0; i < 3; i++) { if (hsh(i, Math.floor(t * 12)) > .3) continue; ctx.fillStyle = 'rgba(30,24,20,.35)'; const x = hsh(i + 5, Math.floor(t * 12)) * W, y = bh + hsh(i + 9, Math.floor(t * 12)) * (H - 2 * bh); ctx.fillRect(x, y, 2 * U, 2 * U); }
  ctx.restore(); T0();
}
/* ---------- el público (vista desde el escenario) ---------- */
/* el público con nombre en la primera fila (vista desde el escenario): [id, fila, x] — x = ±(180 + i·80) en la fila 0, ±(202 + i·80) en la 1 */
const CI_PUB = [['tito', 0, 180], ['pipa', 0, 260], ['bruno', 0, 340], ['fermin', 0, -180], ['ramiro', 0, -260], ['tetera', 0, -340], ['teo', 1, 202], ['rosa', 1, -202], ['valeria', 1, 282], ['hortensia', 1, -282],
  ['severino', 1, 362], ['lola', 1, -362], ['beige', 2, 260], ['clemencia', 2, -180], ['secamanos', 2, 340], ['paz', 2, -340]];
/* la platea vista desde el escenario con su gente; f(id) = opciones de cara; luz = color de lo que hay en pantalla */
function cinePlatea(t, cam, f, o = {}) {
  SOL.on = 0; camSet(cam); fill('#000');
  drawPlatea(t, { house: o.house ?? .08, stage: o.stage ?? .9, stageCol: o.col || [220, 230, 255], cheer: o.cheer ?? 0, audience: CI_PUB.map(([id, r, x]) => [id, r, x, { blink: blinkAt(t, x * .01 + r), ...(f(id) || {}) }]),
    items: put_ => { if (!o.noPop) put_(292, () => palomitas(206, 30, 288, 1)); if (o.items) o.items(put_); } });
}
/* palomitas que salen volando (Tito se asusta): t0 = el susto */
function palomitasVuelan(t, t0, x, z) { const a = t - t0; if (a < 0 || a > 2) return; for (let i = 0; i < 14; i++) { const an = -PI / 2 + (hsh(i, 1) - .5) * 1.8, v = 140 + hsh(i, 2) * 160, p = PJ(x + Math.cos(an) * v * a * .6, -(80 + Math.sin(-an) * v * a - 260 * a * a), z - 10), s = PS(z); ctx.fillStyle = 'rgb(255,240,190)'; ctx.beginPath(); ctx.arc(p[0], p[1], 4.4 * s, 0, TAU); ctx.fill(); } }
/* ---------- el montaje (cada episodio define SEQ: [inicio, escena, transición]) ---------- */
/* 'cut' = corte seco; 'fade' = fundido a negro de 1 s alrededor del corte; 'right' / 'center' = cortinilla pixel */
function drawSeq(t) {
  let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0] - (SEQ[i + 1][2] === 'fade' ? .5 : SEQ[i + 1][2] === 'cut' ? 0 : 1)) i++;
  const [a, f, dir] = SEQ[i];
  if (i > 0 && dir === 'fade') { if (t < a) { SEQ[i - 1][1](t); fadeTo('#000', seg(t, a - .5, a)); } else { f(t); fadeTo('#000', 1 - seg(t, a, a + .5)); } }
  else if (i > 0 && dir !== 'cut' && t < a) pxWipe(() => SEQ[i - 1][1](t), () => f(t), clamp(t - (a - 1)), { dir });
  else f(t);
}
/* los rótulos de dentro de la película (Cinzel, abajo a la izquierda, sobre la banda negra) */
function rotuloPeli(t, [t0, t1, big, small]) { if (t < t0 || t > t1) return; const a = clamp((t - t0) / .6) * (1 - clamp((t - (t1 - .6)) / .6)), k = insK(); insText(big, 60 * k, H * .78, 34 * k, '"Cinzel", serif', 'rgb(240,226,196)', { a, align: 'left', w: 700, glow: 'rgba(0,0,0,.8)' }); insText(small, 62 * k, H * .78 + 34 * k, 18 * k, '"Cinzel", serif', 'rgb(230,214,190)', { a, align: 'left', glow: 'rgba(0,0,0,.8)' }); }
