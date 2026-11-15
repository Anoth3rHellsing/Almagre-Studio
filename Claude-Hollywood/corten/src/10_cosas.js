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
  if (!o.noTripod) { if (z - CAM.z > 30) { const sh = PJ(x, -y, z), sw = 42 * s; ctx.fillStyle = 'rgba(30,24,34,.22)'; ctx.beginPath(); ctx.ellipse(sh[0], sh[1], sw, sw * .22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(30,24,34,.3)'; for (const [dx, dz] of feet) { const f = PJ(x + dx, -y, z + dz); ctx.beginPath(); ctx.ellipse(f[0], f[1], 4 * s, 1.4 * s, 0, 0, TAU); ctx.fill(); } }
    ctx.strokeStyle = 'rgb(120,86,52)'; ctx.lineWidth = Math.max(1, 3 * s); for (const [dx, dz] of feet) { const f = PJ(x + dx, -y, z + dz); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(f[0], f[1]); ctx.stroke(); } }
  const c = PJ(x, -(y + (o.noTripod ? 20 : 104)), z), w = 52 * s, h = 36 * s, back = o.back;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((o.tilt ?? 0) * dir);
  ctx.fillStyle = 'rgb(196,140,80)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(150,100,56)'; ctx.fillRect(-w / 2, -h / 2, w, 4 * s);
  /* la caja de galletas tiene volumen: un canto de luz arriba, sombra abajo y en un lado, y las abolladuras de la hojalata */
  ctx.fillStyle = 'rgba(255,236,200,.35)'; ctx.fillRect(-w / 2, -h / 2 + 4 * s, w, 1.6 * s); ctx.fillStyle = 'rgba(60,34,16,.28)'; ctx.fillRect(-w / 2, h / 2 - 5 * s, w, 5 * s); ctx.fillRect(dir > 0 ? -w / 2 : w / 2 - 4 * s, -h / 2, 4 * s, h);
  ctx.strokeStyle = 'rgba(250,230,190,.4)'; ctx.lineWidth = Math.max(.6, .8 * s); ctx.beginPath(); ctx.arc(w * .3, -h * .1, 4 * s, .4, 2.2); ctx.moveTo(-w * .38, h * .3); ctx.lineTo(-w * .3, h * .36); ctx.stroke();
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
  sombraContacto(x - 30, x + 30, z - 14, z + 14, { r: 14, a: .4 });
  ctx.strokeStyle = 'rgb(110,74,44)'; ctx.lineWidth = Math.max(1, 3 * s); for (const [a, b] of [[[-26, 0], [24, 44]], [[26, 0], [-24, 44]], [[-24, 44], [-24, 96]], [[24, 44], [24, 96]]]) { const p = P(...a), q = P(...b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  const a = P(-26, 46), b = P(26, 40); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), 6 * s);
  const c = P(-26, 96), e = P(26, 72); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(Math.min(c[0], e[0]), c[1], Math.abs(e[0] - c[0]), e[1] - c[1]);
  /* la lona cede: un pliegue claro arriba y la costura de abajo; el asiento, con su comba */
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(Math.min(c[0], e[0]), c[1], Math.abs(e[0] - c[0]), 2 * s); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(Math.min(c[0], e[0]), e[1] - 2 * s, Math.abs(e[0] - c[0]), 2 * s);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, a[1] + 6 * s, Math.abs(b[0] - a[0]) / 2, 2.4 * s, 0, 0, PI); ctx.fill();
  for (const [px, py] of [[-24, 44], [24, 44], [-24, 96], [24, 96]]) { const q = P(px, py); ctx.fillStyle = 'rgb(200,170,90)'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(.8, 1.6 * s), 0, TAU); ctx.fill(); }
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
/* el cartón del castillo, pintado una vez (seco y mojado): la muralla con sus almenas (0…2W × 0…wallH+30, el pie abajo) y el tubo de las
   torres (una caja de alfombra: espiral de cartón, piedras de cera que se estrechan hacia los lados y la luz de un cilindro) */
function ctCartonPaint() { if (CT.mur) return; const C = CAST, Wm = C.W * 2, Hm = C.wallH + 30;
  /* un trazo de cera: dos pasadas temblonas */
  const cera = (g, r, x0, y0, x1, y1, col, w = 1.6) => { g.strokeStyle = col; g.lineCap = 'round'; for (let k = 0; k < 2; k++) { g.lineWidth = w * (1 - k * .35); g.beginPath(); g.moveTo(x0 + (r() - .5) * 1.5, y0 + (r() - .5) * 1.5); const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 14)); for (let i = 1; i <= n; i++) { const u = i / n; g.lineTo(lerp(x0, x1, u) + (r() - .5) * 1.4, lerp(y0, y1, u) + (r() - .5) * 1.4); } g.stroke(); } };
  const mur = wet => { const T = tex(Wm, Hm, 1.2), g = T.g, r = mulberry32(77), card = mixc([206, 160, 104], [150, 116, 80], wet), rh = C.wallH / 6;
    g.fillStyle = cssc(card); g.fillRect(0, 0, Wm, Hm);
    /* la onda del cartón asoma por la pintura, y manchas de tono */
    for (let x = 0; x < Wm; x += 4) { g.fillStyle = x % 8 ? 'rgba(255,240,210,.05)' : 'rgba(90,60,30,.06)'; g.fillRect(x, 0, 2, Hm); }
    for (let i = 0; i < 18; i++) { const x = r() * Wm, y = r() * Hm, rr = 20 + r() * 60, rg = g.createRadialGradient(x, y, 0, x, y, rr), c = r() < .5 ? '255,236,200' : '120,80,40'; rg.addColorStop(0, `rgba(${c},.12)`); rg.addColorStop(1, `rgba(${c},0)`); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    /* ladrillos rellenos a rayas de cera (no bajo la puerta ni la ventana) */
    for (let n = 0; n < 34; n++) { const ri = (r() * 6) | 0, y0 = 30 + ri * rh, ci = (r() * 18) | 0, x0 = ci * 40 + (ri % 2 ? 0 : 20) - 20; if (x0 < 0 || x0 > Wm - 40 || (x0 > 300 && x0 < 420 && ri > 1) || (x0 > 130 && x0 < 220 && ri > 0 && ri < 3)) continue;
      const c = pick3(r, [[176, 96, 64], [150, 140, 128], [196, 124, 70], [160, 110, 80]]); g.save(); g.beginPath(); g.rect(x0 + 2, y0 + 2, 36, rh - 4); g.clip(); for (let k = -rh; k < 40; k += 4) cera(g, r, x0 + k, y0 + rh, x0 + k + rh * .7, y0, cssc(c, .32), 1.4); g.restore(); }
    /* las hiladas, a cera */
    for (let ri = 1; ri <= 6; ri++) { const yy = 30 + rh * ri; if (ri < 6) cera(g, r, 0, yy, Wm, yy, 'rgba(120,70,40,.5)'); for (let x = (ri % 2) * 20; x < Wm; x += 40) cera(g, r, x, yy, x, yy - rh, 'rgba(120,70,40,.45)', 1.3); }
    /* las almenas también son de cera, una piedra cada una */
    for (let x = 0; x < Wm; x += 80) { cera(g, r, x + 4, 14, x + 36, 14, 'rgba(120,70,40,.35)', 1.2); }
    /* la caja desplegada: dos pliegues (luz y sombra) tapados con cinta de carrocero */
    for (const fx of [238, 482]) { g.fillStyle = 'rgba(90,60,30,.22)'; g.fillRect(fx, 30, 2, C.wallH); g.fillStyle = 'rgba(255,240,210,.22)'; g.fillRect(fx + 2, 30, 2.5, C.wallH);
      for (const ty of [44 + r() * 30, 130 + r() * 40, 200 + r() * 30]) { g.save(); g.translate(fx + 1, ty); g.rotate((r() - .5) * .3); g.fillStyle = 'rgba(236,222,170,.75)'; g.beginPath(); g.moveTo(-14, -5); for (let k = 0; k <= 4; k++) g.lineTo(14 + (k % 2) * 1.6, -5 + k * 2.5); for (let k = 4; k >= 0; k--) g.lineTo(-14 - (k % 2) * 1.6, -5 + k * 2.5); g.fill(); g.fillStyle = 'rgba(255,250,230,.35)'; g.fillRect(-13, -4, 26, 2); g.restore(); } }
    /* la hierba que pintó Hortensia al pie, y una flor */
    for (let x = 2; x < Wm; x += 5) { const h = 6 + r() * 10; cera(g, r, x, Hm - 1, x + (r() - .5) * 6, Hm - 1 - h, cssc(pick3(r, [[90, 150, 70], [120, 170, 80], [70, 130, 60]]), .7), 1.5); }
    for (const fx of [70, 560, 650]) { cera(g, r, fx, Hm - 2, fx + 2, Hm - 28, 'rgba(70,130,60,.8)', 1.4); for (let k = 0; k < 5; k++) { const an = k / 5 * TAU; g.fillStyle = 'rgba(236,90,110,.8)'; g.beginPath(); g.arc(fx + 2 + Math.cos(an) * 4, Hm - 30 + Math.sin(an) * 4, 3, 0, TAU); g.fill(); } g.fillStyle = 'rgba(250,210,70,.9)'; g.beginPath(); g.arc(fx + 2, Hm - 30, 2.2, 0, TAU); g.fill(); }
    /* desgaste: los cantos más oscuros, la humedad que sube del suelo y, mojado, los regueros */
    texDesgaste(T, { ao: [0, 0, 14, 14], aoA: .3, col: [80, 50, 28], mugre: wet ? 90 : 40, mugreA: wet ? .55 : .3, mugreCol: [90, 66, 44], regueros: wet ? 16 : 3, regY: 30, regCol: [90, 60, 36], manchas: 5, manchaR: 36, manchaCol: [120, 86, 50], seed: 9 });
    /* la silueta: muro y almenas; el canto cortado (oscuro) y el filo de luz arriba */
    g.save(); g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; g.beginPath(); g.rect(0, 30, Wm, C.wallH); for (let x = 0; x < Wm; x += 80) g.rect(x, 0, 40, 31); g.fill(); g.restore();
    g.strokeStyle = 'rgba(96,62,34,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, Hm); g.lineTo(0, 0); for (let x = 0; x < Wm; x += 80) { g.lineTo(x + 40, 0); g.lineTo(x + 40, 30); g.lineTo(Math.min(Wm, x + 80), 30); if (x + 80 < Wm) g.lineTo(x + 80, 0); } g.lineTo(Wm, Hm); g.stroke();
    g.strokeStyle = 'rgba(255,240,206,.55)'; g.lineWidth = 1.2; g.beginPath(); for (let x = 0; x < Wm; x += 80) { g.moveTo(x + 1.5, 2); g.lineTo(x + 38.5, 2); g.moveTo(x + 41.5, 32); g.lineTo(Math.min(Wm, x + 80) - 1.5, 32); } g.stroke();
    wcTex(g, T.c.width, T.c.height, .22, .25); return T; };
  const tubo = wet => { const tw = C.tw * 2, th = C.towerH, T = tex(tw, th, 1.2), g = T.g, r = mulberry32(91), card = shc(mixc([206, 160, 104], [150, 116, 80], wet), -.05);
    g.fillStyle = cssc(card); g.fillRect(0, 0, tw, th);
    /* piedras de cera: hiladas que se estrechan hacia los lados (es redondo) */
    for (let y = 26; y < th; y += 26) { cera(g, r, 0, y, tw, y, 'rgba(120,70,40,.45)', 1.3); const off = (y / 26) % 2 ? .5 : 0; for (let k = -6; k <= 6; k++) { const an = (k + off) / 6 * 1.3; if (Math.abs(an) > 1.45) continue; const x = tw / 2 + Math.sin(an) * tw / 2; cera(g, r, x, y, x, y - 26, 'rgba(120,70,40,.4)', 1.2); } }
    /* la espiral del tubo de cartón */
    for (let y = -tw; y < th + tw; y += 46) { g.strokeStyle = 'rgba(100,66,36,.3)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, y); g.lineTo(tw, y + tw * .45); g.stroke(); g.strokeStyle = 'rgba(255,236,200,.22)'; g.beginPath(); g.moveTo(0, y + 2); g.lineTo(tw, y + 2 + tw * .45); g.stroke(); }
    texDesgaste(T, { mugre: wet ? 110 : 50, mugreA: wet ? .5 : .28, mugreCol: [90, 66, 44], regueros: wet ? 8 : 1, regCol: [90, 60, 36], manchas: 3, manchaR: 30, manchaCol: [120, 86, 50], seed: 13 });
    /* la luz de un cilindro: claro a la izquierda, sombra propia a la derecha */
    const gr = g.createLinearGradient(0, 0, tw, 0); gr.addColorStop(0, 'rgba(60,36,20,.28)'); gr.addColorStop(.12, 'rgba(255,240,210,.1)'); gr.addColorStop(.32, 'rgba(255,244,220,.2)'); gr.addColorStop(.55, 'rgba(0,0,0,0)'); gr.addColorStop(.8, 'rgba(60,36,20,.3)'); gr.addColorStop(1, 'rgba(40,24,14,.5)'); g.fillStyle = gr; g.fillRect(0, 0, tw, th);
    wcTex(g, T.c.width, T.c.height, .22, .25); return T; };
  CT.mur = [mur(0), mur(1)]; CT.tubo = [tubo(0), tubo(1)];
}
function ctCastillo(put_, t, o = {}) {
  const fly = clamp(o.fly ?? 0), C = CAST, wet = clamp(o.wet ?? 0);
  const card = mixc([206, 160, 104], [150, 116, 80], wet), dark = shc(card, -.2);
  ctCartonPaint();
  /* la muralla, con su sombra de contacto en el suelo mientras está de pie */
  const M = ctCastPiece(0, fly * .5, t), mA = .55 * (1 - clamp(M.u * 5));
  if (mA > .01) put_(C.z + 3, () => sombraContacto(C.x - C.W - 6, C.x + C.W + 6, C.z - 2, C.z + 26, { r: 40, a: mA }));
  put_(C.z, () => { ctx.save(); const c0 = PJ(C.x + M.dx, -(C.wallH / 2 + M.dy), C.z + M.dz); ctx.translate(c0[0], c0[1]); ctx.rotate(M.rot); ctx.translate(-c0[0], -c0[1]);
    const a = PJ(C.x - C.W + M.dx, -(C.wallH + M.dy), C.z + M.dz), b = PJ(C.x + C.W + M.dx, -M.dy, C.z + M.dz), s = PS(C.z + M.dz);
    /* el cartón pintado (ctCartonPaint): almenas, onda, pliegues con cinta, ladrillos de cera y su desgaste; mojado, la otra versión encima */
    const at = PJ(C.x - C.W + M.dx, -(C.wallH + 30 + M.dy), C.z + M.dz); ctx.drawImage(CT.mur[0].c, a[0], at[1], b[0] - a[0], b[1] - at[1]);
    if (wet > .01) { ctx.globalAlpha = wet; ctx.drawImage(CT.mur[1].c, a[0], at[1], b[0] - a[0], b[1] - at[1]); ctx.globalAlpha = 1; }
    /* la puerta y una ventana (la de la princesa) */
    const dc = PJ(C.x + M.dx, -M.dy, C.z + M.dz - 1); ctx.fillStyle = 'rgb(90,56,36)'; ctx.beginPath(); ctx.moveTo(dc[0] - 40 * s, dc[1]); ctx.lineTo(dc[0] - 40 * s, dc[1] - 70 * s); ctx.arc(dc[0], dc[1] - 70 * s, 40 * s, PI, TAU); ctx.lineTo(dc[0] + 40 * s, dc[1]); ctx.fill();
    /* la puerta es un corte con cúter: canto claro, la oscuridad de dentro arriba y dos tiras de cinta de bisagra */
    ctx.strokeStyle = 'rgba(236,206,150,.55)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(); const dg = ctx.createLinearGradient(0, dc[1] - 110 * s, 0, dc[1]); dg.addColorStop(0, 'rgba(20,12,10,.55)'); dg.addColorStop(1, 'rgba(20,12,10,0)'); ctx.fillStyle = dg; ctx.fill();
    ctx.fillStyle = 'rgba(236,222,170,.7)'; for (const hy of [30, 80]) ctx.fillRect(dc[0] - 46 * s, dc[1] - hy * s, 12 * s, 6 * s);
    const wc = PJ(C.x - 180 + M.dx, -(150 + M.dy), C.z + M.dz - 1); CT.win = wc; ctx.fillStyle = 'rgb(40,30,40)'; ctx.fillRect(wc[0] - 30 * s, wc[1] - 34 * s, 60 * s, 52 * s); ctx.strokeStyle = cssc(dark); ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(wc[0] - 30 * s, wc[1] - 34 * s, 60 * s, 52 * s);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = `700 ${Math.max(4, 22 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('CASTILLO', (a[0] + b[0]) / 2 + 120 * s, a[1] + 40 * s);
    if (o.tape !== false) { ctx.fillStyle = 'rgba(240,230,190,.7)'; ctx.fillRect(a[0] + 20 * s, a[1] + 10 * s, 30 * s, 8 * s); ctx.fillRect(b[0] - 50 * s, b[1] - 30 * s, 30 * s, 8 * s); }
    ctx.restore(); });
  /* las dos torres (la izquierda con la bandera) */
  for (const [i, sx] of [[1, -1], [2, 1]]) { const P = ctCastPiece(i, fly, t), x = C.x + sx * (C.W - 20), z = C.z - 20, tA = .5 * (1 - clamp(P.u * 5));
    if (tA > .01) put_(z + C.tw, () => sombraContacto(x - C.tw, x + C.tw, z - C.tw * .5, z + C.tw * .5, { round: true, r: 34, a: tA }));
    put_(z, () => { const s = PS(z + P.dz), base = PJ(x + P.dx, -P.dy, z + P.dz), top = PJ(x + P.dx, -(C.towerH + P.dy), z + P.dz); ctx.save(); const cc = PJ(x + P.dx, -(C.towerH / 2 + P.dy), z + P.dz); ctx.translate(cc[0], cc[1]); ctx.rotate(P.rot); ctx.translate(-cc[0], -cc[1]);
      const w = C.tw * s; ctx.drawImage(CT.tubo[0].c, base[0] - w, top[1], w * 2, base[1] - top[1]); if (wet > .01) { ctx.globalAlpha = wet; ctx.drawImage(CT.tubo[1].c, base[0] - w, top[1], w * 2, base[1] - top[1]); ctx.globalAlpha = 1; }
      /* el tejado: un cono de cartulina roja con su luz, sus gajos pegados y el borde redondo que monta sobre el tubo */
      const ap = [base[0], top[1] - 150 * s], R = w * 1.25, roof = mixc([196, 62, 60], [140, 50, 52], wet * .6), gr = ctx.createLinearGradient(base[0] - R, 0, base[0] + R, 0);
      gr.addColorStop(0, cssc(shc(roof, .16))); gr.addColorStop(.42, cssc(roof)); gr.addColorStop(1, cssc(shc(roof, -.42))); ctx.fillStyle = gr;
      ctx.beginPath(); ctx.moveTo(base[0] - R, top[1]); ctx.lineTo(ap[0], ap[1]); ctx.lineTo(base[0] + R, top[1]); ctx.ellipse(base[0], top[1], R, R * .22, 0, 0, PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = cssc(shc(roof, -.35), .55); ctx.lineWidth = Math.max(.6, 1.1 * s); ctx.beginPath(); for (const k of [-.62, -.2, .25, .66]) { ctx.moveTo(ap[0], ap[1]); ctx.lineTo(base[0] + k * R, top[1] + Math.sqrt(1 - k * k) * R * .22); } ctx.stroke();
      ctx.strokeStyle = cssc(shc(roof, .3), .7); ctx.beginPath(); ctx.ellipse(base[0], top[1], R, R * .22, 0, .15, PI - .15); ctx.stroke();
      ctx.fillStyle = 'rgba(30,20,20,.25)'; ctx.beginPath(); ctx.ellipse(base[0], top[1] + R * .22 + 3 * s, w, 5 * s, 0, 0, TAU); ctx.fill();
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
