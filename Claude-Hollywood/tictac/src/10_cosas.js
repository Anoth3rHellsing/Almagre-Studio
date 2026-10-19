/* =====================================================================
   ¡TIC, TAC, TALENTO! · UTILERÍA DE LOS NÚMEROS
   la cocina de Teo y la taza de Valeria, las sillas y el candelabro que flotan, las canicas, la paloma, los banderines y el paraguas
   de la chistera, las tablas del cuac-fu, el trampolín y el tanque, el jardín de un minuto, el micrófono de Lola, las maracas,
   las paletas del jurado y el trofeo (un despertador de oro)
   ===================================================================== */
const TTX = {};
const STG = 110;   // altura del suelo del escenario sobre la sala (los actores pisan aquí)
/* un artista en el escenario: sombra, cuadro y marca para la caja de diálogo */
function onStage(id, f, x, z, o = {}) { const y = STG + (o.y ?? 0); if (!o.noShadow) pxShadow(id, x, z, y, { w: o.sw ?? 14 }); pxDraw(id, f, x + (o.dx ?? 0), y, z, { flip: o.flip, rot: o.rot, a: o.a, sq: o.sq, crop: o.crop, k: o.k }); posMark(id, x, y, z, o.h ?? 60); }
/* ---------- pintado una vez ---------- */
function ttPaint() {
  /* silla dorada de salón (para que flote) */
  { const S = spr([-34, -104, 34, 2], 2), g = S.g; g.fillStyle = 'rgb(196,150,70)'; g.fillRect(-26, -50, 6, 50); g.fillRect(20, -50, 6, 50); g.fillRect(-26, -102, 6, 54); g.fillRect(20, -102, 6, 54); g.fillRect(-28, -104, 56, 8);
    g.fillStyle = 'rgb(150,30,44)'; g.beginPath(); g.roundRect(-22, -96, 44, 40, 6); g.fill(); g.beginPath(); g.roundRect(-30, -56, 60, 12, 4); g.fill(); TTX.chair = S; }
  /* candelabro de tres brazos */
  { const S = spr([-50, -90, 50, 2], 2), g = S.g; g.strokeStyle = 'rgb(214,170,80)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -60); g.moveTo(-36, -60); g.quadraticCurveTo(0, -30, 36, -60); g.stroke(); g.fillStyle = 'rgb(214,170,80)'; g.beginPath(); g.ellipse(0, -2, 20, 5, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(250,244,226)'; for (const x of [-36, 0, 36]) g.fillRect(x - 4, -86, 8, 26); TTX.cand = S; }
  /* el mostrador de cocina de Teo (acero y madera, con el fogón) */
  { const S = spr([-130, -96, 130, 2], 1.6), g = S.g; g.fillStyle = 'rgb(120,84,56)'; g.fillRect(-120, -84, 240, 84); for (let x = -120; x < 120; x += 30) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, -84, 2, 84); }
    const gr = g.createLinearGradient(0, -96, 0, -84); gr.addColorStop(0, 'rgb(230,232,236)'); gr.addColorStop(1, 'rgb(150,154,162)'); g.fillStyle = gr; g.fillRect(-130, -96, 260, 12);
    g.fillStyle = 'rgb(40,40,46)'; g.fillRect(-100, -70, 70, 40); g.fillStyle = 'rgb(220,60,40)'; g.beginPath(); g.arc(-80, -50, 6, 0, TAU); g.arc(-50, -50, 6, 0, TAU); g.fill();
    g.fillStyle = 'rgb(250,240,220)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('BRASA Y BRUMA', 50, -40); g.fillText('·  MOLIENDA', 50, -22); TTX.counter = S; }
  /* el trampolín de Ramiro (escalerilla y tabla) y el tanque de cristal */
  { const S = spr([-60, -520, 120, 2], 1), g = S.g; g.strokeStyle = 'rgb(200,204,214)'; g.lineWidth = 6; for (const x of [-40, 0]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, -500); g.stroke(); } for (let y = -40; y > -500; y -= 40) { g.beginPath(); g.moveTo(-40, y); g.lineTo(0, y); g.stroke(); }
    g.fillStyle = 'rgb(60,140,210)'; g.fillRect(-46, -508, 160, 12); g.fillStyle = 'rgb(250,250,250)'; g.fillRect(-46, -512, 160, 4); TTX.tower = S; }
  /* tablas de pino */
  { const S = spr([-36, -6, 36, 6], 3), g = S.g; g.fillStyle = 'rgb(214,176,120)'; g.fillRect(-36, -6, 72, 12); g.strokeStyle = 'rgba(140,100,60,.6)'; g.lineWidth = 1; for (let y = -4; y < 6; y += 3) { g.beginPath(); g.moveTo(-36, y); g.bezierCurveTo(-10, y + 2, 10, y - 2, 36, y); g.stroke(); } TTX.board = S; }
}
/* ---------- la cocina: mostrador, sartén con su llama y la taza gigante ---------- */
function ttCounter(t, x, z, o = {}) {
  bill(TTX.counter, x, -STG, z); const s = PS(z), pan = PJ(x - 65, -STG - 96, z - 1);
  if (o.burner) { LGT(pan[0], pan[1], 120 * s, '255,120,60', .5 * o.burner); }
  if (o.pan !== false) { const lift = o.panLift ?? 0, p = PJ(x - 65 + (o.panDx ?? 0), -STG - 100 - lift, z - 2); ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 28 * s, 7 * s, o.panRot ?? 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 26 * s, p[1] - 3 * s, 40 * s, 5 * s);
    if (o.crepe) { ctx.fillStyle = 'rgb(236,190,110)'; const cy = p[1] - (o.crepe.y ?? 0) * s; ctx.save(); ctx.translate(p[0], cy); ctx.scale(1, Math.cos(o.crepe.rot ?? 0)); ctx.beginPath(); ctx.ellipse(0, 0, 22 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
}
function ttBigCup(t, x, z, o = {}) { const p = PJ(x, -STG - 96, z - 1), s = PS(z); ctx.fillStyle = 'rgb(250,248,240)'; ctx.beginPath(); ctx.moveTo(p[0] - 22 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 22 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 16 * s, p[1]); ctx.lineTo(p[0] - 16 * s, p[1]); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgb(250,248,240)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.arc(p[0] + 24 * s, p[1] - 18 * s, 7 * s, -PI / 2, PI / 2); ctx.stroke(); ctx.fillStyle = 'rgb(176,112,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 30 * s, 20 * s, 4 * s, 0, 0, TAU); ctx.fill();
  if (o.steam) steamPixT(p[0] * U + W / 2, (p[1] - 34 * s) * U + H / 2, Math.max(2, Math.round(2 * s * U)), t); }
/* ---------- los Ulloa: sillas, candelabro y canicas que flotan ---------- */
function ttFloat(S, x, y, z, rot = 0, glow = 1) { bill(S, x, -STG - y, z, { rot, px: 0, py: -50 }); const p = PJ(x, -STG - y - 50, z); LGT(p[0], p[1], 140 * PS(z), '170,190,255', .35 * glow); teHole(p[0], p[1], 220 * PS(z), .8 * glow); }
function ttCandelabra(t, x, y, z, rot = 0) { ttFloat(TTX.cand, x, y, z, rot, .6); for (const dx of [-36, 0, 36]) { const c = Math.cos(rot), sn = Math.sin(rot), lx = dx * c + 40 * sn, ly = -dx * sn + 40 * c; candleFlame(t, x + lx, -STG - y - 50 - ly - 38, z - 1, dx + 3, 1, { r: 120 }); } }
function ttMarbles(t, cx, cy, z, n = 7, R = 90) { const c = PJ(cx, -STG - cy, z), s = PS(z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = t * 2.2 + i / n * TAU, x = c[0] + Math.cos(a) * R * s, y = c[1] + Math.sin(a) * R * .35 * s, col = ['255,120,180', '120,200,255', '255,220,90', '150,255,160', '220,150,255'][i % 5];
  const g = ctx.createRadialGradient(x, y, 0, x, y, 14 * s); g.addColorStop(0, `rgba(255,255,255,.95)`); g.addColorStop(.3, `rgba(${col},.8)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - 14 * s, y - 14 * s, 28 * s, 28 * s); } ctx.restore(); teHole(c[0], c[1], R * 1.6 * s, .6); }
/* ---------- la chistera sin fondo: lo que sale de ella ---------- */
const DOVE_PX = ['...KK....', '..KTTK...', '.KTTTTKK.', 'KTTTTTTTK', '.KTTTTKK.', '..KKKK...'];
const DOVE_UP = ['K.......K', 'TK.....KT', 'TTK.KKKTT', '.KTTTTTK.', '..KTTTK..', '...KKK...'];
function ttDove(t, x, y, z, flap = 0) { const rows = Math.floor(t * 8 + flap) % 2 ? DOVE_PX : DOVE_UP, p = PJ(x, -STG - y, z), c = Math.max(1, 2.6 * PS(z));
  rows.forEach((r, j) => r.split('').forEach((ch, i) => { if (ch === '.') return; ctx.fillStyle = ch === 'K' ? 'rgb(40,36,40)' : 'rgb(250,250,250)'; ctx.fillRect(p[0] + (i - 4.5) * c, p[1] + (j - 3) * c, c + .3, c + .3); })); }
function ttFlags(t, A, B, z, u) { if (u <= 0) return; const n = 14, s = PS(z); for (let i = 0; i < n * u; i++) { const k = i / n, x = lerp(A[0], B[0], k), y = lerp(A[1], B[1], k) + Math.sin(k * PI) * 60 + Math.sin(t * 3 + i) * 4, p = PJ(x, -STG - y, z);
    ctx.fillStyle = ['rgb(236,80,100)', 'rgb(250,200,60)', 'rgb(80,170,240)', 'rgb(110,200,120)', 'rgb(200,120,230)'][i % 5]; ctx.beginPath(); ctx.moveTo(p[0] - 10 * s, p[1]); ctx.lineTo(p[0] + 10 * s, p[1]); ctx.lineTo(p[0], p[1] + 18 * s); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgb(240,240,240)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); for (let i = 0; i <= n * u; i++) { const k = i / n, p = PJ(lerp(A[0], B[0], k), -STG - (lerp(A[1], B[1], k) + Math.sin(k * PI) * 60 + Math.sin(t * 3 + i) * 4), z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
function ttUmbrella(x, y, z, open = 1) { const p = PJ(x, -STG - y, z), s = PS(z), R = 60 * s * open; ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + 70 * s); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a0 = PI + i / 8 * PI, a1 = PI + (i + 1) / 8 * PI; ctx.fillStyle = ['rgb(236,80,100)', 'rgb(250,240,230)'][i % 2]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a0) * R, p[1] + Math.sin(a0) * R * .55 + 12 * s); ctx.lineTo(p[0] + Math.cos(a1) * R, p[1] + Math.sin(a1) * R * .55 + 12 * s); ctx.closePath(); ctx.fill(); } }
/* ---------- el cuac-fu: tablas que se parten, el trampolín y el tanque ---------- */
function ttBoard(t, x, y, z, broke = -1) { if (broke < 0) { bill(TTX.board, x, -STG - y, z); return; } const a = Math.min(1.4, broke);
  for (const sx of [-1, 1]) { const px = x + sx * (14 + a * 80), py = y + a * 90 - a * a * 200, rot = sx * a * 3; bill(TTX.board, px, -STG - Math.max(-STG + 4, py), z, { rot, px: 0, py: 0, k: .5 }); }
  if (broke < .4) { const p = PJ(x, -STG - y, z); pxBurst(p[0] * U + W / 2, (p[1]) * U + H / 2, Math.max(2, Math.round(3 * PS(z) * U)), broke, 12, 4, [[214, 176, 120], [250, 230, 190]], 12, 12, .4); } }
const TANK = { x: 300, z: 1900, w: 220, h: 150, d: 120 };
function ttTank(t, o = {}) { const T = TANK, x0 = T.x - T.w / 2, x1 = T.x + T.w / 2, y0 = -STG - T.h, y1 = -STG, z0 = T.z - T.d / 2, z1 = T.z + T.d / 2;
  const back = poly3([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]); if (back) { ctx.fillStyle = 'rgba(160,220,240,.18)'; ctx.fill(back); }
  const wl = y0 + 30 + (o.slosh ? Math.sin(t * 9) * 6 * o.slosh : 0), Wt = poly3([[x0, wl, z0], [x1, wl, z0], [x1, y1, z0], [x0, y1, z0]]); if (Wt) { ctx.fillStyle = 'rgba(60,150,210,.55)'; ctx.fill(Wt); }
  const top = poly3([[x0, wl, z0], [x1, wl, z0], [x1, wl, z1], [x0, wl, z1]]); if (top) { ctx.fillStyle = 'rgba(140,210,240,.6)'; ctx.fill(top); }
  if (o.inside) o.inside(wl);
  const F = poly3([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]); if (F) { ctx.fillStyle = 'rgba(200,236,250,.14)'; ctx.fill(F); ctx.strokeStyle = 'rgba(220,240,255,.8)'; ctx.lineWidth = Math.max(1, 3 * PS(z0)); ctx.stroke(F); }
  const hl = PJ(x0 + 30, y0 + 10, z0), hl2 = PJ(x0 + 40, y1 - 10, z0); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(1, 4 * PS(z0)); ctx.beginPath(); ctx.moveTo(hl[0], hl[1]); ctx.lineTo(hl2[0], hl2[1]); ctx.stroke(); return wl; }
/* gotas del gran chapuzón: salen del tanque y caen en arco hacia (tx, tz) */
function ttSplash(t, t0, tx, tz) { const a = t - t0; if (a < 0 || a > 2.2) return; for (let i = 0; i < 60; i++) { const u = clamp(a / (1.2 + hsh(i, 1) * .7)), x = lerp(TANK.x + (hsh(i, 2) - .5) * 150, tx + (hsh(i, 3) - .5) * 260, u), z = lerp(TANK.z, tz, u), y = lerp(STG + TANK.h, 80, u) + Math.sin(u * PI) * (300 + hsh(i, 4) * 300);
  if (u >= 1 || z - CAM.z < 30) continue; const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = `rgba(170,220,250,${.9 - u * .4})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3 * s, 5 * s, 0, 0, TAU); ctx.fill(); } }
/* ---------- el jardín de un minuto: tallos, hojas, flores, el cerezo, pétalos y mariposas (u = 0…1 de crecimiento) ---------- */
const GARDEN = Array.from({ length: 34 }, (_, i) => ({ x: -900 + hsh(i, 1) * 1800, z: 1500 + hsh(i, 2) * 900, h: 40 + hsh(i, 3) * 90, c: [[250, 120, 170], [250, 214, 80], [150, 120, 240], [250, 250, 250], [250, 140, 70]][i % 5], d: hsh(i, 4) * .5 }));
function ttGarden(put_, t, u) {
  for (const [i, G] of GARDEN.entries()) { const k = clamp((u - G.d) / .45); if (k <= 0) continue; put_(G.z, () => { const b = PJ(G.x, -STG, G.z), s = PS(G.z), h = G.h * sm(k), top = PJ(G.x + Math.sin(t + i) * 4, -STG - h, G.z);
    ctx.strokeStyle = 'rgb(70,140,70)'; ctx.lineWidth = Math.max(1, 2.5 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(b[0] + 8 * s, (b[1] + top[1]) / 2, top[0], top[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(90,170,90)'; for (const f of [.35, .6]) { if (k < f) continue; const y = lerp(b[1], top[1], f); ctx.beginPath(); ctx.ellipse(b[0] + (f < .5 ? -8 : 8) * s, y, 9 * s, 4 * s, f < .5 ? .4 : -.4, 0, TAU); ctx.fill(); }
    const bloom = clamp((k - .6) / .4); if (bloom > 0) { const R = 11 * s * sm(bloom); ctx.fillStyle = cssc(G.c); for (let p = 0; p < 5; p++) { const a = p / 5 * TAU + i; ctx.beginPath(); ctx.ellipse(top[0] + Math.cos(a) * R * .6, top[1] + Math.sin(a) * R * .6, R * .55, R * .35, a, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(250,220,80)'; ctx.beginPath(); ctx.arc(top[0], top[1], R * .3, 0, TAU); ctx.fill(); } }); }
  /* el cerezo del centro */
  const kt = clamp((u - .25) / .55); if (kt > 0) put_(2200, () => { const x = 0, z = 2200, s = PS(z), base = PJ(x, -STG, z), H = 420 * sm(kt), topP = PJ(x, -STG - H, z);
    ctx.strokeStyle = 'rgb(100,70,50)'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, 22 * s * sm(kt)); ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.quadraticCurveTo(base[0] - 20 * s, (base[1] + topP[1]) / 2, topP[0], topP[1]); ctx.stroke();
    for (let b = 0; b < 6; b++) { const a = -PI / 2 + (b - 2.5) * .5, L = 160 * s * sm(kt), y0 = lerp(base[1], topP[1], .55 + b * .07); ctx.lineWidth = Math.max(1, 9 * s * sm(kt)); ctx.beginPath(); ctx.moveTo(topP[0], y0); ctx.lineTo(topP[0] + Math.cos(a) * L, y0 + Math.sin(a) * L * .6); ctx.stroke(); }
    const bl = clamp((kt - .5) / .5); for (let i = 0; i < 70; i++) { const a = hsh(i, 1) * TAU, rr = hsh(i, 2), x2 = topP[0] + Math.cos(a) * rr * 200 * s, y2 = topP[1] - 30 * s + Math.sin(a) * rr * 110 * s, R = (16 + hsh(i, 3) * 18) * s * bl; ctx.fillStyle = `rgba(${250 - hsh(i, 4) * 30 | 0},${170 + hsh(i, 5) * 50 | 0},${200 + hsh(i, 6) * 30 | 0},.85)`; ctx.beginPath(); ctx.arc(x2, y2, R, 0, TAU); ctx.fill(); }
    LGT(topP[0], topP[1], 500 * s, '255,190,220', .35 * bl); teHole(topP[0], topP[1], 600 * s, .7 * bl); });
}
function ttPetals(t, k) { if (k < .01) return; for (let i = 0; i < 60; i++) { const z = 1500 + hsh(i, 1) * 900, ph = (t * (.12 + hsh(i, 2) * .1) + hsh(i, 3)) % 1, x = -900 + hsh(i, 4) * 1800 + Math.sin(t * 1.3 + i) * 40, y = lerp(-STG - 700, -STG, ph); const p = PJ(x, y, z), s = PS(z);
  ctx.fillStyle = `rgba(255,190,214,${.9 * k})`; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(t * 3 + i); ctx.beginPath(); ctx.ellipse(0, 0, 4 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
function ttButterflies(t, k) { if (k < .01) return; for (let i = 0; i < 5; i++) { const z = 1700 + i * 140, x = Math.sin(t * .5 + i * 2) * 700, y = -STG - 160 - Math.sin(t * .9 + i) * 90, p = PJ(x, y, z), s = PS(z) * 10, f = Math.abs(Math.sin(t * 14 + i));
  ctx.fillStyle = ['rgb(250,150,60)', 'rgb(110,170,250)', 'rgb(250,220,80)', 'rgb(240,110,170)', 'rgb(150,230,150)'][i]; ctx.globalAlpha = k; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(p[0] + sx * s * .6 * f, p[1], s * .7 * f + .5, s * .5, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; } }
/* ---------- Lola: el pie de micro; Fermín: las maracas; el jurado: las paletas; el premio ---------- */
function ttMic(x, z, h = 90) { const b = PJ(x, -STG, z), top = PJ(x, -STG - h, z), s = PS(z); ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.moveTo(b[0] - 14 * s, b[1]); ctx.lineTo(b[0] + 14 * s, b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(60,60,66)'; ctx.beginPath(); ctx.ellipse(top[0] - 4 * s, top[1] - 4 * s, 6 * s, 8 * s, -.5, 0, TAU); ctx.fill(); }
function ttMaracas(t, x, y, z, shake = 1) { const s = PS(z); for (const sx of [-1, 1]) { const j = Math.sin(t * 46 + sx) * 5 * shake, p = PJ(x + sx * 44, -y - 36 + j, z - 1); ctx.strokeStyle = 'rgb(120,80,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + sx * 4 * s, p[1] - 20 * s); ctx.stroke();
  ctx.fillStyle = sx < 0 ? 'rgb(236,80,100)' : 'rgb(80,180,240)'; ctx.beginPath(); ctx.ellipse(p[0] + sx * 6 * s, p[1] - 28 * s, 10 * s, 13 * s, sx * .3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,220,80)'; ctx.fillRect(p[0] + sx * 6 * s - 8 * s, p[1] - 30 * s, 16 * s, 3 * s); } }
function ttPaddle(x, y, z, txt = '10', up = 1) { if (up <= 0) return; const p = PJ(x, -y - 60 * up, z), s = PS(z); ctx.strokeStyle = 'rgb(120,80,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + 34 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(250,246,230)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 14 * s, 22 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(); ctx.fillStyle = 'rgb(200,40,50)'; ctx.font = `${Math.max(5, 26 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1] - 13 * s); }
function ttTrophy(t, x, y, z, shine = 1) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(160,110,40)'; ctx.fillRect(p[0] - 16 * s, p[1] - 8 * s, 32 * s, 8 * s); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(p[0] - 4 * s, p[1] - 24 * s, 8 * s, 16 * s);
  const c = [p[0], p[1] - 44 * s]; ctx.fillStyle = 'rgb(240,196,90)'; ctx.beginPath(); ctx.arc(c[0], c[1], 22 * s, 0, TAU); ctx.fill(); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(c[0] + sx * 16 * s, c[1] - 20 * s, 8 * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(250,246,232)'; ctx.beginPath(); ctx.arc(c[0], c[1], 16 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(40,30,30)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0], c[1] - 11 * s); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + 8 * s, c[1]); ctx.stroke();
  if (shine > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t, r = (30 + 10 * Math.sin(t * 4 + i)) * s; ctx.fillStyle = `rgba(255,236,170,${.7 * shine})`; ctx.fillRect(c[0] + Math.cos(a) * r - 2 * s, c[1] + Math.sin(a) * r - 2 * s, 4 * s, 4 * s); } ctx.restore(); LGF(c[0], c[1], 90 * s, '255,220,140', .5 * shine); } }
/* la campanilla de Severino */
function ttBell(x, y, z, ring = 0) { const p = PJ(x, -y, z), s = PS(z), a = Math.sin(ring * 30) * .5 * Math.exp(-ring * 3); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.fillStyle = 'rgb(214,170,80)'; ctx.beginPath(); ctx.moveTo(-10 * s, 0); ctx.quadraticCurveTo(-10 * s, -18 * s, 0, -18 * s); ctx.quadraticCurveTo(10 * s, -18 * s, 10 * s, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(120,80,50)'; ctx.fillRect(-2 * s, -30 * s, 4 * s, 12 * s); ctx.restore(); }
