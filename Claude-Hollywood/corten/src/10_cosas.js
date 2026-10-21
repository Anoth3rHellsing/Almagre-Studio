/* =====================================================================
   ¡CORTEN! · UTILERÍA DEL RODAJE: la cámara de caja de galletas, la pértiga con calcetín, la claqueta, el megáfono, la silla de
   directora, el castillo de cartón, la sábana del fantasma, la capa del Pato Enmascarado, chapuzones, la ola, las gotas en la lente
   y la encuadradora por escala (ctEnc). Todo en el mundo usa y↑ (como pxDraw): PJ(x, −y, z).
   ===================================================================== */
const CT = {};
const SPY_R = { spy: true, shades: true, feet: true };   // Ramiro de Pato Enmascarado: antifaz (gafas), gabardina y patas
/* encuadre por escala de pantalla: ps = unidades de pantalla por cm a la profundidad z del sujeto; la cámara queda en cz */
const ctEnc = (x, z, ps, yc, sy = 30, dx = 0, cz = 0) => frz(x, z, ps * (z - cz) / FOC, yc, sy, dx, cz);
/* un personaje con todas las opciones de pxDraw (sq, crop, rot…) */
function actorX(put_, id, f, x, y, z, o = {}) { put_(o.zs ?? z - .3, () => { if (o.shadow !== false) pxShadow(id, x, z, Math.max(0, y)); pxDraw(id, f, x, y, z, o); if (!o.noMark) posMark(id, x, y, z, o.h ?? ALTO[id] ?? 70); if (o.after) o.after(); }); }
Object.assign(ALTO, { bruno: 60, becario: 90, rosaura: 80, evaristo: 80, pituca: 60 });
/* ---------- la cámara: caja de galletas con una lupa por objetivo y una manivela, sobre un trípode ---------- */
function ctCamara(t, x, y, z, o = {}) {
  const s = PS(z), dir = o.flip ? -1 : 1, top = PJ(x, -(y + 84), z), feet = [[-34, 30], [34, 30], [0, -30]];
  if (!o.noTripod) { ctx.strokeStyle = 'rgb(120,86,52)'; ctx.lineWidth = Math.max(1, 3 * s); for (const [dx, dz] of feet) { const f = PJ(x + dx, -y, z + dz); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(f[0], f[1]); ctx.stroke(); } }
  const c = PJ(x, -(y + (o.noTripod ? 20 : 104)), z), w = 52 * s, h = 36 * s, back = o.back;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((o.tilt ?? 0) * dir);
  ctx.fillStyle = 'rgb(196,140,80)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(150,100,56)'; ctx.fillRect(-w / 2, -h / 2, w, 4 * s);
  if (!back) { ctx.fillStyle = 'rgb(250,236,200)'; ctx.fillRect(-w * .36, -h * .22, w * .5, h * .42); ctx.fillStyle = 'rgb(120,70,40)'; ctx.font = `700 ${Math.max(3, 6 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('GALLETAS', -w * .11, -h * .02);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgb(176,120,60)'; ctx.beginPath(); ctx.arc(-w * .3 + i * 7 * s, h * .3, 3 * s, 0, TAU); ctx.fill(); } }
  /* la lupa del objetivo, hacia donde mira */
  const lx = dir * w * .5; ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(lx - (dir < 0 ? 10 * s : 0), -7 * s, 10 * s, 14 * s); const g = ctx.createRadialGradient(lx + dir * 12 * s - 3 * s, -3 * s, 1, lx + dir * 12 * s, 0, 10 * s); g.addColorStop(0, 'rgba(230,246,255,.95)'); g.addColorStop(1, 'rgba(110,150,190,.9)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(lx + dir * 12 * s, 0, 5 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(200,170,80)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke();
  /* la manivela (gira si rueda) */
  const a = o.roll ? t * 9 : .6, mx = -dir * w * .2; ctx.strokeStyle = 'rgb(60,50,46)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx + Math.cos(a) * 12 * s, Math.sin(a) * 12 * s); ctx.stroke(); ctx.fillStyle = 'rgb(200,60,50)'; ctx.beginPath(); ctx.arc(mx + Math.cos(a) * 12 * s, Math.sin(a) * 12 * s, 3 * s, 0, TAU); ctx.fill();
  /* dos bobinas encima */
  ctx.strokeStyle = 'rgb(50,46,50)'; ctx.lineWidth = Math.max(1, 2 * s); for (const dx of [-12, 12]) { ctx.save(); ctx.translate(dx * s, -h / 2 - 12 * s); ctx.rotate(o.roll ? t * 6 : 0); ctx.beginPath(); ctx.arc(0, 0, 11 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(k * TAU / 3) * 11 * s, Math.sin(k * TAU / 3) * 11 * s); ctx.stroke(); } ctx.restore(); }
  if (o.wet) { ctx.fillStyle = 'rgba(160,210,240,.7)'; for (let i = 0; i < 6; i++) { const yy = ((t * 40 + i * 9) % 30) * s; ctx.beginPath(); ctx.arc(-w / 2 + i * w / 5, h / 2 + yy, 1.6 * s, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
/* ---------- la pértiga de Bruno: un palo de escoba con un calcetín de rayas en la punta (de la mano a tip) ---------- */
function ctPertiga(t, hand, tip, o = {}) {
  const a = PJ(hand[0], -hand[1], hand[2]), b = PJ(tip[0], -tip[1], tip[2]), s = PS(tip[2]), sw = Math.sin(t * 2.2) * 3 * s;
  ctx.strokeStyle = 'rgb(176,130,70)'; ctx.lineWidth = Math.max(1, 3.4 * PS(hand[2])); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + sw, b[1]); ctx.stroke();
  /* el calcetín, colgando */
  ctx.save(); ctx.translate(b[0] + sw, b[1]); ctx.rotate(Math.sin(t * 2.6) * .15);
  const cols = o.wet ? ['rgb(150,150,170)', 'rgb(110,120,150)'] : ['rgb(240,236,226)', 'rgb(220,60,70)'];
  for (let i = 0; i < 5; i++) { ctx.fillStyle = cols[i % 2]; ctx.fillRect(-7 * s, i * 6 * s, 14 * s, 6.4 * s); }
  ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.ellipse(-2 * s, 32 * s, 11 * s, 6 * s, 0, 0, TAU); ctx.fill();
  if (o.wet) { ctx.fillStyle = 'rgba(160,210,240,.8)'; const yy = ((t * 50) % 24) * s; ctx.beginPath(); ctx.arc(0, 38 * s + yy, 2 * s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/* ---------- la claqueta: pizarra negra con su palo de rayas; clap 0 cerrada … 1 abierta; lines = texto de tiza ---------- */
function ctClaquetaPx(cx, cy, w, clap, lines = [], rot = 0) {
  const h = w * .72, k = w / 100;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(24,24,28)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = 'rgba(240,240,240,.85)'; ctx.lineWidth = Math.max(1, 1.2 * k);
  for (const fy of [.1, .4, .7]) { ctx.beginPath(); ctx.moveTo(-w / 2 + 4 * k, -h / 2 + h * fy + 8 * k); ctx.lineTo(w / 2 - 4 * k, -h / 2 + h * fy + 8 * k); ctx.stroke(); }
  ctx.fillStyle = 'rgba(244,244,236,.92)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  lines.forEach((s, i) => { ctx.font = `700 ${Math.max(4, (i ? 9 : 11) * k)}px "Caveat", cursive`; ctx.fillText(s, -w / 2 + 6 * k, -h / 2 + h * (.12 + i * .3)); });
  /* el palo de arriba, con bisagra a la izquierda */
  ctx.save(); ctx.translate(-w / 2, -h / 2); ctx.rotate(-clap * .55);
  const sh = 14 * k; ctx.fillStyle = 'rgb(24,24,28)'; ctx.fillRect(0, -sh, w, sh); ctx.save(); ctx.beginPath(); ctx.rect(0, -sh, w, sh); ctx.clip(); ctx.fillStyle = 'rgb(244,244,236)'; for (let x = -sh; x < w; x += sh * 1.4) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + sh * .7, 0); ctx.lineTo(x + sh * 1.4, -sh); ctx.lineTo(x + sh * .7, -sh); ctx.fill(); } ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(-w / 2, -h / 2); const sh2 = 12 * k; ctx.fillStyle = 'rgb(24,24,28)'; ctx.fillRect(0, 0, w, sh2); ctx.beginPath(); ctx.rect(0, 0, w, sh2); ctx.clip(); ctx.fillStyle = 'rgb(244,244,236)'; for (let x = 0; x < w; x += sh2 * 1.4) { ctx.beginPath(); ctx.moveTo(x, sh2); ctx.lineTo(x + sh2 * .7, sh2); ctx.lineTo(x + sh2 * 1.4, 0); ctx.lineTo(x + sh2 * .7, 0); ctx.fill(); } ctx.restore();
  ctx.restore();
}
/* en el mundo (en la mano de Severino): t0 = el golpe */
function ctClaqueta(t, x, y, z, t0, lines) { const p = PJ(x, -y, z), s = PS(z), u = t - t0, clap = u < -.35 ? 1 : u < 0 ? 1 : u < .06 ? 1 - u / .06 : 0; ctClaquetaPx(p[0], p[1], 46 * s, clap, lines, -.08); }
/* ---------- el megáfono de cartulina (y↑ de la boca; flip = hacia la izquierda) ---------- */
function ctMegafono(t, x, y, z, flip, shout = 0) { const p = PJ(x, -y, z), s = PS(z) * (1 + shout * .08), d = flip ? -1 : 1;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(d, 1); ctx.rotate(-.12);
  ctx.fillStyle = 'rgb(220,50,50)'; ctx.beginPath(); ctx.moveTo(0, -4 * s); ctx.lineTo(30 * s, -13 * s); ctx.lineTo(30 * s, 13 * s); ctx.lineTo(0, 4 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(250,240,226)'; ctx.beginPath(); ctx.moveTo(10 * s, -7 * s); ctx.lineTo(18 * s, -10 * s); ctx.lineTo(18 * s, 10 * s); ctx.lineTo(10 * s, 7 * s); ctx.closePath(); ctx.fill();
  if (shout > 0) { ctx.strokeStyle = `rgba(255,255,255,${.7 * shout})`; ctx.lineWidth = Math.max(1, 2 * s); for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.arc(30 * s, 0, (6 + i * 7 + (t * 60) % 7) * s, -.7, .7); ctx.stroke(); } }
  ctx.restore(); }
/* ---------- la silla de directora con su nombre en la lona ---------- */
function ctSilla(x, z, name = 'PIPA', flip) { const s = PS(z), d = flip ? -1 : 1, P = (dx, y) => PJ(x + dx * d, -y, z);
  ctx.strokeStyle = 'rgb(110,74,44)'; ctx.lineWidth = Math.max(1, 3 * s); for (const [a, b] of [[[-26, 0], [24, 44]], [[26, 0], [-24, 44]], [[-24, 44], [-24, 96]], [[24, 44], [24, 96]]]) { const p = P(...a), q = P(...b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  const a = P(-26, 46), b = P(26, 40); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), 6 * s);
  const c = P(-26, 96), e = P(26, 72); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(Math.min(c[0], e[0]), c[1], Math.abs(e[0] - c[0]), e[1] - c[1]);
  ctx.fillStyle = 'rgb(250,226,90)'; ctx.font = `700 ${Math.max(3, 11 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, (c[0] + e[0]) / 2, (c[1] + e[1]) / 2 + s); }
/* ---------- la capa roja del Pato Enmascarado (detrás de Ramiro; flap = ondea) ---------- */
function ctCapa(t, x, y, z, o = {}) { const p = PJ(x, -(y + 26), z + 2), s = PS(z), d = o.flip ? -1 : 1, fl = (o.flap ?? .3), L = (o.len ?? 34) * s;
  ctx.fillStyle = 'rgb(200,36,40)'; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1]); ctx.lineTo(p[0] + 9 * s, p[1]);
  const w1 = Math.sin(t * 9) * 5 * s * fl, w2 = Math.sin(t * 9 + 1.6) * 6 * s * fl, back = -d * L * fl;
  ctx.quadraticCurveTo(p[0] + 16 * s + back * .5, p[1] + L * .6 + w1, p[0] + 12 * s + back, p[1] + L * (1 - fl * .6) + w2); ctx.lineTo(p[0] - 14 * s + back, p[1] + L * (1 - fl * .6) - w2); ctx.quadraticCurveTo(p[0] - 16 * s + back * .5, p[1] + L * .6, p[0] - 9 * s, p[1]); ctx.fill();
  ctx.fillStyle = 'rgb(150,20,30)'; ctx.fillRect(p[0] - 9 * s, p[1] - 2 * s, 18 * s, 4 * s); }
/* ---------- la sábana de Fermín: un fantasma de tela con dos agujeros (y↑ del suelo; fly 0…1 = se la lleva el viento) ---------- */
function ctSabana(t, x, y, z, o = {}) { const fly = clamp(o.fly ?? 0), s = PS(z), H0 = (o.h ?? 74) * s, W0 = 30 * s;
  let p = PJ(x, -y, z), rot = 0; if (fly > 0) { const q = PJ(x + fly * 1800, -(y + Math.sin(fly * PI) * 300 + fly * 400), z + fly * 1400); p = q; rot = fly * 5 + Math.sin(t * 7) * .4; }
  const sc = fly > 0 ? PS(z + fly * 1400) / s : 1; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.scale(sc, sc * (1 - fly * .3));
  ctx.fillStyle = `rgba(246,246,240,${o.a ?? 1})`; ctx.beginPath(); ctx.moveTo(-W0, 0); ctx.lineTo(-W0 * .9, -H0 * .62); ctx.quadraticCurveTo(-W0 * .9, -H0, 0, -H0); ctx.quadraticCurveTo(W0 * .9, -H0, W0 * .9, -H0 * .62); ctx.lineTo(W0, 0);
  for (let i = 4; i >= 0; i--) { const xx = -W0 + i * W0 / 2, yy = Math.sin(t * 6 + i) * 3 * s + (i % 2 ? -5 * s : 0); ctx.lineTo(xx, yy); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(180,180,190,.6)'; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.moveTo(-W0 * .4, -H0 * .5); ctx.quadraticCurveTo(-W0 * .5, -H0 * .2, -W0 * .55, 0); ctx.moveTo(W0 * .3, -H0 * .55); ctx.quadraticCurveTo(W0 * .45, -H0 * .25, W0 * .5, 0); ctx.stroke();
  ctx.fillStyle = 'rgb(20,18,22)'; for (const dx of [-8, 8]) { ctx.beginPath(); ctx.ellipse(dx * s, -H0 * .7, 3.6 * s, 5 * s, 0, 0, TAU); ctx.fill(); }
  if (o.mouth) { ctx.beginPath(); ctx.ellipse(0, -H0 * .5, 4 * s, 3 * s + o.mouth * 4 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); }
/* ---------- el castillo de cartón de Hortensia: muralla con almenas, dos torres con tejado de cono y bandera; fly 0…1 = se lo lleva el viento ---------- */
const CAST = { x: 0, z: 690, W: 360, wallH: 230, towerH: 400, tw: 70 };
function ctCastPiece(i, fly, t) { /* desplazamiento y giro de cada pieza (0 muralla · 1 torre izquierda · 2 torre derecha) con el viento */
  const d = [[.0, .2], [.15, 1], [.05, .8]][i], u = clamp((fly - d[0]) / (1 - d[0])); if (u <= 0) return { dx: 0, dy: 0, dz: 0, rot: 0, u: 0 };
  return { dx: u * u * (2200 + i * 500) * d[1] + Math.sin(u * 6 + i) * 60 * u, dy: u * (1400 + i * 300) * d[1] - (i === 0 ? u * 0 : 0), dz: u * 900 * d[1], rot: u * (i === 2 ? -4 : 3) * d[1] + Math.sin(t * 6 + i) * .2 * u, u };
}
function ctCastillo(put_, t, o = {}) {
  const fly = clamp(o.fly ?? 0), C = CAST, wet = clamp(o.wet ?? 0);
  const card = mixc([206, 160, 104], [150, 116, 80], wet), dark = shc(card, -.2);
  /* la muralla */
  const M = ctCastPiece(0, fly * .5, t);
  put_(C.z, () => { ctx.save(); const c0 = PJ(C.x + M.dx, -(C.wallH / 2 + M.dy), C.z + M.dz); ctx.translate(c0[0], c0[1]); ctx.rotate(M.rot); ctx.translate(-c0[0], -c0[1]);
    const a = PJ(C.x - C.W + M.dx, -(C.wallH + M.dy), C.z + M.dz), b = PJ(C.x + C.W + M.dx, -M.dy, C.z + M.dz), s = PS(C.z + M.dz);
    ctx.fillStyle = cssc(card); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    for (let x = C.x - C.W; x < C.x + C.W; x += 80) { const q = PJ(x + M.dx, -(C.wallH + M.dy), C.z + M.dz); ctx.fillRect(q[0], q[1] - 30 * s, 40 * s, 30 * s); }
    /* ladrillos pintados con cera, la puerta y una ventana (la de la princesa) */
    ctx.strokeStyle = 'rgba(120,70,40,.55)'; ctx.lineWidth = Math.max(1, 1.6 * s); for (let r = 1; r < 6; r++) { const yy = a[1] + (b[1] - a[1]) * r / 6; ctx.beginPath(); ctx.moveTo(a[0], yy); ctx.lineTo(b[0], yy); ctx.stroke(); for (let x = a[0] + (r % 2) * 20 * s; x < b[0]; x += 40 * s) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy - (b[1] - a[1]) / 6); ctx.stroke(); } }
    const dc = PJ(C.x + M.dx, -M.dy, C.z + M.dz - 1); ctx.fillStyle = 'rgb(90,56,36)'; ctx.beginPath(); ctx.moveTo(dc[0] - 40 * s, dc[1]); ctx.lineTo(dc[0] - 40 * s, dc[1] - 70 * s); ctx.arc(dc[0], dc[1] - 70 * s, 40 * s, PI, TAU); ctx.lineTo(dc[0] + 40 * s, dc[1]); ctx.fill();
    const wc = PJ(C.x - 180 + M.dx, -(150 + M.dy), C.z + M.dz - 1); CT.win = wc; ctx.fillStyle = 'rgb(40,30,40)'; ctx.fillRect(wc[0] - 30 * s, wc[1] - 34 * s, 60 * s, 52 * s); ctx.strokeStyle = cssc(dark); ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(wc[0] - 30 * s, wc[1] - 34 * s, 60 * s, 52 * s);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = `700 ${Math.max(4, 22 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('CASTILLO', (a[0] + b[0]) / 2 + 120 * s, a[1] + 40 * s);
    if (o.tape !== false) { ctx.fillStyle = 'rgba(240,230,190,.7)'; ctx.fillRect(a[0] + 20 * s, a[1] + 10 * s, 30 * s, 8 * s); ctx.fillRect(b[0] - 50 * s, b[1] - 30 * s, 30 * s, 8 * s); }
    ctx.restore(); });
  /* las dos torres (la izquierda con la bandera) */
  for (const [i, sx] of [[1, -1], [2, 1]]) { const P = ctCastPiece(i, fly, t), x = C.x + sx * (C.W - 20), z = C.z - 20;
    put_(z, () => { const s = PS(z + P.dz), base = PJ(x + P.dx, -P.dy, z + P.dz), top = PJ(x + P.dx, -(C.towerH + P.dy), z + P.dz); ctx.save(); const cc = PJ(x + P.dx, -(C.towerH / 2 + P.dy), z + P.dz); ctx.translate(cc[0], cc[1]); ctx.rotate(P.rot); ctx.translate(-cc[0], -cc[1]);
      const w = C.tw * s; ctx.fillStyle = cssc(shc(card, -.05)); ctx.fillRect(base[0] - w, top[1], w * 2, base[1] - top[1]); ctx.fillStyle = cssc(dark); ctx.fillRect(base[0] + w * .55, top[1], w * .45, base[1] - top[1]);
      ctx.fillStyle = 'rgb(190,60,60)'; ctx.beginPath(); ctx.moveTo(base[0] - w * 1.25, top[1]); ctx.lineTo(base[0], top[1] - 150 * s); ctx.lineTo(base[0] + w * 1.25, top[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(base[0], top[1] - 150 * s); ctx.lineTo(base[0] + w * 1.25, top[1]); ctx.lineTo(base[0] + w * .3, top[1]); ctx.fill();
      ctx.fillStyle = 'rgb(40,30,40)'; ctx.beginPath(); ctx.arc(base[0], top[1] + 60 * s, 14 * s, PI, TAU); ctx.fillRect(base[0] - 14 * s, top[1] + 60 * s, 28 * s, 24 * s); ctx.fill();
      if (i === 1) { const fp = [base[0], top[1] - 150 * s]; ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(fp[0], fp[1]); ctx.lineTo(fp[0], fp[1] - 60 * s); ctx.stroke(); ctx.fillStyle = 'rgb(250,206,60)'; ctx.beginPath(); ctx.moveTo(fp[0], fp[1] - 60 * s); ctx.quadraticCurveTo(fp[0] + 24 * s, fp[1] - 56 * s + Math.sin(t * 8) * 4 * s, fp[0] + 44 * s, fp[1] - 50 * s); ctx.lineTo(fp[0], fp[1] - 38 * s); ctx.fill(); CT.flag = [fp[0], fp[1] - 50 * s]; }
      ctx.restore(); }); }
  return { tower: (i) => { const P = ctCastPiece(i, fly, t), sx = i === 1 ? -1 : 1; return { x: C.x + sx * (C.W - 20) + P.dx, y: C.towerH + P.dy, z: C.z - 20 + P.dz, rot: P.rot, u: P.u }; } };
}
/* ---------- agua: chapuzón (corona de gotas), la ola y las gotas en la lente ---------- */
function ctChapuzon(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > 1.6) return; const s = PS(z);
  for (let i = 0; i < 34; i++) { const an = -PI / 2 + (hsh(i, 1) - .5) * 2.4, v = (160 + hsh(i, 2) * 260) * k, px = x + Math.cos(an) * v * a * .6, py = y + Math.sin(-an) * v * a - 420 * a * a, p = PJ(px, -py, z - 2); if (py < y - 20) continue;
    ctx.fillStyle = `rgba(${hsh(i, 3) > .5 ? '230,246,255' : '150,200,236'},${.9 * (1 - a / 1.6)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (2.4 + hsh(i, 4) * 3) * s * k, 0, TAU); ctx.fill(); }
  const c = PJ(x, -y, z - 1); ctx.strokeStyle = `rgba(240,250,255,${.8 * (1 - a / 1.2)})`; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (30 + a * 120) * s * k, (8 + a * 30) * s * k, 0, 0, TAU); ctx.stroke(); }
/* la ola de la playa: el agua avanza de la orilla hasta zf y vuelve (u 0…1…0), con espuma en el frente */
function ctOla(t, zf, x0 = -1500, x1 = 1500) { const s0 = PS(zf); const fr = []; for (let x = x0; x <= x1; x += 60) fr.push([x, zf + Math.sin(x * .01 + t * 3) * 20]);
  ctx.fillStyle = 'rgba(120,180,200,.55)'; ctx.beginPath(); fr.forEach(([x, z], i) => { const p = PJ(x, 0, z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); const e1 = PJ(x1, 0, 1800), e0 = PJ(x0, 0, 1800); ctx.lineTo(e1[0], e1[1]); ctx.lineTo(e0[0], e0[1]); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(250,252,255,.95)'; ctx.lineWidth = Math.max(2, 8 * s0); ctx.lineCap = 'round'; ctx.beginPath(); fr.forEach(([x, z], i) => { const p = PJ(x, 0, z - 6); i ? ctx.lineTo(p[0], p[1] - 4 * s0 * Math.sin(x * .05 + t * 8)) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
/* la ola rompiendo: una pared de espuma que se levanta delante de quien está en la orilla (x, z; u 0…1) */
function ctRompe(t, x, z, u, w = 400) { if (u <= 0 || u >= 1) return; const s = PS(z), h = Math.sin(u * PI) * 170 * s, a = PJ(x - w, 0, z), b = PJ(x + w, 0, z);
  ctx.fillStyle = 'rgba(150,200,220,.75)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); for (let i = 0; i <= 20; i++) { const xx = lerp(a[0], b[0], i / 20), yy = a[1] - h * (.7 + .3 * Math.sin(i * 1.3 + t * 9)); ctx.lineTo(xx, yy); } ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(252,254,255,.95)'; for (let i = 0; i < 40; i++) { const xx = lerp(a[0], b[0], hsh(i, 1)), yy = a[1] - h * (.75 + .35 * hsh(i, 2)) - Math.sin(u * PI + i) * 10 * s; ctx.beginPath(); ctx.arc(xx, yy, (4 + 6 * hsh(i, 3)) * s, 0, TAU); ctx.fill(); } }
/* gotas en la lente (pantalla): k = cuántas; seed cambia el reparto */
function ctGotasLente(t, k = 1, seed = 0) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.round(26 * k);
  for (let i = 0; i < n; i++) { const x = hsh(i, seed + 1) * W, y = hsh(i, seed + 2) * H + Math.min(1, t * .02) * 0, r = (10 + hsh(i, seed + 3) * 34) * H / 1000; const slide = (hsh(i, seed + 4) > .7 ? (t * 30 * hsh(i, 5)) % H : 0) * H / 1000;
    const g = ctx.createRadialGradient(x - r * .3, y + slide - r * .3, r * .1, x, y + slide, r); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(.5, 'rgba(200,220,240,.18)'); g.addColorStop(1, 'rgba(40,60,80,.32)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y + slide, r, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
/* ---------- papeles y hojas que arrastra el viento (pantalla, por encima) ---------- */
function ctVendaval(t, k = 1, t0 = 0) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < Math.round(40 * k); i++) { const sp = 900 + hsh(i, 1) * 900, x = ((hsh(i, 2) * W + (t - t0) * sp * U) % (W + 200)) - 100, y = hsh(i, 3) * H * .9 + Math.sin(t * 4 + i) * 40 * U;
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * (3 + hsh(i, 4) * 6) + i); ctx.fillStyle = i % 3 === 0 ? 'rgba(206,160,104,.9)' : i % 3 === 1 ? 'rgba(120,150,70,.85)' : 'rgba(240,236,224,.9)'; ctx.fillRect(-6 * U, -4 * U, 12 * U, 8 * U); ctx.restore(); } ctx.restore(); T0(); }
