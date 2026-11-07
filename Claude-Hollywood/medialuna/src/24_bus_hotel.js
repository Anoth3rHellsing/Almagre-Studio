/* =====================================================================
   FRECUENCIA MEDIALUNA · EL AUTOBÚS NOCTURNO (en pantalla), EL HOTEL MEDIALUNA (fachada y vestíbulo) Y EL TEJADO
   ===================================================================== */
/* ---------- el autobús: ventanilla con luces que pasan, lluvia en el vidrio, Lola en su asiento ---------- */
function busInterior(t, o = {}) {
  const k = H / 1000, dawn = o.dawn ?? 0;
  fill('#14161e');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const wy0 = H * .16, wy1 = H * .6, sky = ctx.createLinearGradient(0, wy0, 0, wy1); sky.addColorStop(0, `rgb(${lerp(14, 250, dawn) | 0},${lerp(16, 170, dawn) | 0},${lerp(30, 150, dawn) | 0})`); sky.addColorStop(1, `rgb(${lerp(30, 255, dawn) | 0},${lerp(30, 210, dawn) | 0},${lerp(46, 170, dawn) | 0})`); ctx.fillStyle = sky; ctx.fillRect(0, wy0, W, wy1 - wy0);
  /* lo que pasa fuera: farolas, ventanas lejanas y la carretera */
  for (let i = 0; i < 26; i++) { const sp = 300 + hsh(i, 1) * 900, x = W - ((t * sp * k + hsh(i, 2) * W * 3) % (W * 3)) + W, y = wy0 + (wy1 - wy0) * (.3 + hsh(i, 3) * .55); if (x < -40 || x > W + 40) continue; ctx.fillStyle = hsh(i, 4) < .3 ? `rgba(255,200,120,${.8 - dawn * .6})` : `rgba(220,230,255,${.6 - dawn * .5})`; ctx.fillRect(x, y, (6 + sp * .02) * k, 3 * k); }
  for (let i = 0; i < 8; i++) { const x = W - ((t * 1400 * k + i * W * .4) % (W * 3.2)) + W; if (x < -60 || x > W + 60) continue; ctx.fillStyle = 'rgba(30,32,40,.9)'; ctx.fillRect(x, wy0, 14 * k, wy1 - wy0); }   // postes
  if (o.rain) { ctx.strokeStyle = 'rgba(200,214,236,.4)'; ctx.lineWidth = 1.4 * k; ctx.beginPath(); for (let i = 0; i < 70; i++) { const x = W - ((hsh(i, 5) * W + t * (60 + hsh(i, 6) * 80) * k) % W), y = wy0 + ((hsh(i, 7) * (wy1 - wy0) + t * 40 * k) % (wy1 - wy0)); ctx.moveTo(x, y); ctx.lineTo(x + 14 * k, y + 4 * k); } ctx.stroke(); }
  /* las gotas pegadas al vidrio (algunas resbalan) y el vaho de abajo, donde da el aliento */
  if (o.rain) { const D_ = new Path2D(), B_ = new Path2D(); for (let i = 0; i < 46; i++) { const x = W * hsh(i, 21), sl = hsh(i, 22) < .25 ? ((t * (20 + hsh(i, 23) * 40) * k) % (wy1 - wy0)) : 0, y = wy0 + ((hsh(i, 24) * (wy1 - wy0) + sl) % (wy1 - wy0)), r = (1.4 + hsh(i, 25) * 2.6) * k;
      D_.moveTo(x + r, y); D_.ellipse(x, y, r, r * 1.2, 0, 0, TAU); B_.rect(x - r * .4, y - r * .5, Math.max(1, r * .4), Math.max(1, r * .4)); }
    ctx.fillStyle = 'rgba(200,214,240,.22)'; ctx.fill(D_); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(B_);
    const fg = ctx.createLinearGradient(0, wy1 - H * .12, 0, wy1); fg.addColorStop(0, 'rgba(150,160,190,0)'); fg.addColorStop(1, `rgba(150,160,190,${.22 * (1 - dawn) + .1})`); ctx.fillStyle = fg; ctx.fillRect(0, wy1 - H * .12, W, H * .12); }
  /* el reflejo de Lola en el vidrio */
  const cell = Math.max(2, Math.round(H / 62)); ctx.globalAlpha = .12 * (1 - dawn); ctx.imageSmoothingEnabled = false; const lc = elencoCanvas('lola', o.face || {}); ctx.drawImage(lc, W * .62 - lc.width * cell * .35, wy0 + H * .02, lc.width * cell * .7, lc.height * cell * .7); ctx.globalAlpha = 1;
  /* la carrocería (lo que no se mueve) se pinta una vez por tamaño de pantalla, con el hueco de la ventanilla transparente, y se calca */
  if (!busInterior.capa || busInterior.capa.key !== W + 'x' + H) { const cc = mk(W, H), cx_ = cc.getContext('2d');
  /* la carrocería: el panel de plástico con sus remaches, la tira de anuncios de arriba, el marco de goma de la ventanilla, el plafón y la barra cromada */
  { const wall = (y0, y1) => { const g = cx_.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgb(46,50,66)'); g.addColorStop(1, 'rgb(30,32,44)'); cx_.fillStyle = g; cx_.fillRect(0, y0, W, y1 - y0); };
    wall(0, wy0); wall(wy1, H);
    for (let x = W * .12; x < W; x += W * .25) { cx_.fillStyle = 'rgba(0,0,0,.35)'; cx_.fillRect(x, wy1 + 10 * k, 2 * k, H - wy1); cx_.fillStyle = 'rgba(255,255,255,.06)'; cx_.fillRect(x + 2 * k, wy1 + 10 * k, k, H - wy1); for (let y = wy1 + 30 * k; y < H; y += 60 * k) { cx_.fillStyle = 'rgba(140,146,170,.5)'; cx_.beginPath(); cx_.arc(x - 8 * k, y, 2 * k, 0, TAU); cx_.arc(x + 10 * k, y, 2 * k, 0, TAU); cx_.fill(); } }
    cx_.fillStyle = 'rgb(220,214,196)'; cx_.fillRect(W * .2, H * .095, W * .3, H * .045); cx_.fillStyle = 'rgb(70,64,60)'; cx_.font = `700 ${16 * k}px "Bebas Neue", sans-serif`; cx_.textAlign = 'left'; cx_.textBaseline = 'middle'; cx_.fillText('AUTOBUSES NOCTURNOS · LÍNEA N8 · NO HABLE CON EL CONDUCTOR', W * .21, H * .118);
    cx_.fillStyle = 'rgb(236,226,200)'; cx_.fillRect(W * .56, H * .095, W * .22, H * .045); cx_.fillStyle = 'rgb(80,78,74)'; cx_.fillText('SINERGIA S.A. · DUERMA MENOS, RINDA MÁS', W * .565, H * .118);
    cx_.fillStyle = 'rgb(24,24,30)'; cx_.fillRect(0, wy0 - 10 * k, W, 10 * k); cx_.fillRect(0, wy1, W, 12 * k); cx_.fillStyle = 'rgb(84,88,104)'; cx_.fillRect(0, wy0 - 14 * k, W, 4 * k); cx_.fillRect(0, wy1 + 12 * k, W, 3 * k);
    const cg = cx_.createLinearGradient(0, 0, 0, 6 * k); cg.addColorStop(0, 'rgb(230,232,240)'); cg.addColorStop(.5, 'rgb(150,154,166)'); cg.addColorStop(1, 'rgb(80,82,94)'); cx_.fillStyle = cg; cx_.save(); cx_.translate(0, H * .07); cx_.fillRect(0, 0, W, 6 * k); cx_.restore();
    const pg = cx_.createLinearGradient(W * .86, 0, W * .86 + 10 * k, 0); pg.addColorStop(0, 'rgb(90,92,104)'); pg.addColorStop(.35, 'rgb(236,238,246)'); pg.addColorStop(1, 'rgb(80,82,94)'); cx_.fillStyle = pg; cx_.fillRect(W * .86, 0, 10 * k, H); }
    busInterior.capa = { key: W + 'x' + H, c: cc }; }
  ctx.drawImage(busInterior.capa.c, 0, 0);
  { const fl = parpadeo(t, 7, 'fluor'); ctx.fillStyle = cssc(mixc([90, 96, 110], [236, 240, 250], fl)); ctx.fillRect(0, H * .02, W, 7 * k); const lg = ctx.createLinearGradient(0, H * .02, 0, H * .2); lg.addColorStop(0, `rgba(210,220,255,${.16 * fl})`); lg.addColorStop(1, 'rgba(210,220,255,0)'); ctx.fillStyle = lg; ctx.fillRect(0, H * .02, W, H * .18); }
  /* la luz de cada farola que pasa barre el interior */
  for (let i = 0; i < 8; i++) { const x = W - ((t * 1400 * k + i * W * .4 + W * .2) % (W * 3.2)) + W; if (x < -W * .2 || x > W * 1.2) continue; const r = H * .22, g = ctx.createRadialGradient(x, H * .45, 0, x, H * .45, r); g.addColorStop(0, `rgba(255,200,130,${.12 * (1 - dawn)})`); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(x - r, H * .45 - r, 2 * r, 2 * r); ctx.restore(); }
  ctx.restore(); T0();
  /* Lola en el asiento: abraza la caja de discos; el respaldo del asiento de delante (moqueta de autobús, asa cromada) la tapa por abajo */
  blitPx(elencoCanvas('lola', o.face || {}), W * .44, H * 1.0, cell);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  { const bx = W * .44 - 13 * cell, by = H * .8, bw = 26 * cell, bh = 9 * cell; ctx.fillStyle = 'rgb(176,126,80)'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = 'rgba(70,40,20,.5)'; for (let y = by + bh / 3; y < by + bh; y += bh / 3) ctx.fillRect(bx, y, bw, Math.max(1, k * 1.5)); ctx.fillStyle = 'rgba(255,230,190,.25)'; ctx.fillRect(bx, by, bw, Math.max(1, k * 1.5));
    ctx.fillStyle = 'rgba(60,40,30,.7)'; ctx.font = `700 ${Math.max(6, 2.4 * cell)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LOLA · discos', bx + bw / 2, by + bh * .3); }
  { const x0 = W * .16, y0 = H * .86, w = W * .56, h = H * .3; ctx.fillStyle = 'rgb(54,40,70)'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 30 * k); ctx.fill(); ctx.save(); ctx.clip();
    /* la moqueta en zigzag: una tesela pintada una vez (por tamaño de pantalla) y repetida como patrón */
    if (!busInterior.mq || busInterior.mq.k !== k) { const c = mk(Math.round(36 * k), Math.round(36 * k)), g = c.getContext('2d'), q = 18 * k; for (const [yy, col] of [[0, 'rgba(110,200,240,.14)'], [q, 'rgba(236,120,168,.18)']]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, yy + q); g.lineTo(q, yy); g.lineTo(2 * q, yy + q); g.closePath(); g.fill(); } busInterior.mq = { k, p: ctx.createPattern(c, 'repeat') }; }
    ctx.fillStyle = busInterior.mq.p; ctx.save(); ctx.translate(x0, y0); ctx.fillRect(0, 0, w, h); ctx.restore();
    const sg = ctx.createLinearGradient(0, y0, 0, y0 + 40 * k); sg.addColorStop(0, 'rgba(255,255,255,.12)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sg; ctx.fillRect(x0, y0, w, 40 * k); ctx.restore();
    ctx.fillStyle = 'rgb(70,54,90)'; ctx.fillRect(x0, H * .88, w, 12 * k);
    const ag = ctx.createLinearGradient(0, y0 - 12 * k, 0, y0 + 4 * k); ag.addColorStop(0, 'rgb(236,238,246)'); ag.addColorStop(1, 'rgb(90,92,104)'); ctx.strokeStyle = ag; ctx.lineWidth = 7 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + w * .25, y0 + 8 * k); ctx.quadraticCurveTo(x0 + w * .5, y0 - 18 * k, x0 + w * .75, y0 + 8 * k); ctx.stroke(); ctx.lineCap = 'butt'; }
  ctx.fillStyle = 'rgba(0,0,0,.35)'; const vg = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0();
  POS.lola = H * .7;
}
/* ---------- la fachada del Hotel Medialuna (para la calle Almagre): ladrillo, cinco pisos, neón de luna, toldo ---------- */
const HX = CA.END + 1500;
function paintHotelFront() {
  const S = spr([-450, -1560, 450, 0], .5), g = S.g, r = mulberry32(880);
  g.fillStyle = 'rgb(140,70,60)'; g.fillRect(-440, -1500, 880, 1500); for (let y = -1500; y < 0; y += 9) for (let x = -440 + (Math.floor(y / 9) % 2) * 12; x < 440; x += 24) { g.fillStyle = `rgba(${r() < .5 ? '90,40,34' : '180,100,80'},${.25 + r() * .2})`; g.fillRect(x, y, 22, 7); }
  g.fillStyle = 'rgb(200,180,150)'; g.fillRect(-450, -1520, 900, 30); g.fillRect(-450, -320, 900, 16);
  /* ventanas: marco pintado y vidrio troquelado (detrás va una habitación de verdad, 26_ciudad.js); macetas en algún alféizar */
  S.wins = []; for (let f = 0; f < 4; f++) for (let i = 0; i < 4; i++) { const x = -370 + i * 200, y = -1420 + f * 280; g.fillStyle = 'rgb(236,226,206)'; g.fillRect(x - 6, y - 6, 132, 182); g.fillStyle = 'rgb(200,180,150)'; g.fillRect(x - 12, y + 170, 144, 14); g.fillRect(x - 10, y - 18, 140, 14); S.wins.push([x + 6, y + 6, 108, 158]); }
  g.save(); g.globalCompositeOperation = 'destination-out'; for (const q of S.wins) g.fillRect(...q); g.restore();
  for (const q of S.wins) if (r() < .45) { const x = q[0] + 10 + r() * 40, y = q[1] + q[3] + 6; g.fillStyle = 'rgb(150,80,56)'; g.fillRect(x, y - 22, 48, 22); for (let k = 0; k < 7; k++) { g.fillStyle = ['rgb(70,120,70)', 'rgb(236,110,150)', 'rgb(250,214,90)', 'rgb(90,140,80)'][k % 4]; g.beginPath(); g.arc(x + 6 + k * 6, y - 26 - r() * 10, 6, 0, TAU); g.fill(); } }
  g.fillStyle = 'rgb(40,30,34)'; g.fillRect(-90, -300, 180, 300); g.fillStyle = 'rgba(255,214,150,.7)'; g.fillRect(-76, -286, 152, 160);
  g.fillStyle = 'rgb(120,40,70)'; g.beginPath(); g.moveTo(-160, -320); g.lineTo(160, -320); g.lineTo(190, -250); g.lineTo(-190, -250); g.closePath(); g.fill(); g.fillStyle = '#f6e6d6'; g.font = '700 46px "Playfair Display", serif'; g.textAlign = 'center'; g.fillText('HOTEL', 0, -268);
  return S;
}
/* el neón de la fachada (vivo: parpadea) y, al final, el letrero nuevo de la radio en la azotea */
function hotelNeon(t, on, radioK = 0, L = LGT) {
  const z = CA.ZF - 6, s = PS(z), c = PJ(HX + 240, -1168, z);
  ctx.save(); ctx.font = `${Math.round(70 * s)}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.shadowBlur = 20 * s; ctx.shadowColor = on ? 'rgba(80,255,255,1)' : 'rgba(0,0,0,0)'; ctx.fillStyle = on ? 'rgb(190,255,255)' : 'rgba(120,130,150,.6)'; ctx.fillText('Medialuna', c[0], c[1]);
  ctx.strokeStyle = on ? 'rgb(255,120,230)' : 'rgba(130,110,130,.6)'; ctx.shadowColor = 'rgba(255,80,220,1)'; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.arc(c[0] - 190 * s, c[1] - 26 * s, 34 * s, PI * .3, PI * 1.7); ctx.stroke(); ctx.restore();
  if (on) { L(c[0], c[1], 500 * s, '120,255,255', .45); L(c[0] - 190 * s, c[1] - 26 * s, 200 * s, '255,100,220', .4); }
  if (radioK > 0) { const p = PJ(HX, -1620, z); ctx.save(); ctx.globalAlpha = radioK; ctx.font = `${Math.round(78 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.shadowBlur = 24 * s; ctx.shadowColor = 'rgba(255,90,170,1)'; ctx.fillStyle = 'rgb(255,190,220)'; ctx.fillText('RADIO MEDIALUNA 88.8', p[0], p[1]); ctx.restore(); L(p[0], p[1], 700 * s, '255,100,180', .5 * radioK);
    ctx.strokeStyle = 'rgb(60,60,66)'; ctx.lineWidth = Math.max(1, 3 * s); const a = PJ(HX + 300, -1520, z), b = PJ(HX + 300, -2100, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
}
function dumpster(x, z, open) {
  /* el contenedor: ruedas, chapa verde con sus nervios, el óxido que baja de las esquinas, el número pintado y la tapa (abierta cuando Lola mira dentro) */
  sombraContacto(x - 70, x + 70, z - 40, z + 40, { r: 16, a: .5 });
  for (const dx of [-56, 56]) cil3([x + dx, 0, z - 36], [x + dx, -8, z - 36], 6, [30, 30, 34], { shine: .5 });
  box3({ x0: x - 70, x1: x + 70, y0: -90, y1: -8, z0: z - 40, z1: z + 40 }, { top: [70, 120, 90], right: [40, 76, 56], left: [40, 76, 56], front: P => { const Q = poly3(P); if (!Q) return; ctx.fillStyle = 'rgb(52,96,70)'; ctx.fill(Q); ctx.save(); ctx.clip(Q); const q = PS(z - 40);
    for (let i = 1; i < 7; i++) { const a = PJ(x - 70 + i * 20, -90, z - 40), b = PJ(x - 70 + i * 20, -8, z - 40); ctx.fillStyle = 'rgba(20,40,30,.4)'; ctx.fillRect(a[0] - 1.5 * q, a[1], 3 * q, b[1] - a[1]); ctx.fillStyle = 'rgba(160,220,180,.18)'; ctx.fillRect(a[0] + 1.5 * q, a[1], 1.2 * q, b[1] - a[1]); }
    for (const dx of [-66, 60, 10]) { const a = PJ(x + dx, -80, z - 40), b = PJ(x + dx, -8, z - 40), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(150,80,40,.5)'); g.addColorStop(1, 'rgba(150,80,40,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], 5 * q, b[1] - a[1]); }
    const m = PJ(x - 30, -50, z - 40.5); ctx.fillStyle = 'rgb(236,232,214)'; ctx.font = `700 ${Math.max(5, 16 * q)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('C-12', m[0], m[1]);
    const g = ctx.createLinearGradient(0, PJ(x, -40, z)[1], 0, PJ(x, -8, z)[1]); g.addColorStop(0, 'rgba(30,24,20,0)'); g.addColorStop(1, 'rgba(30,24,20,.35)'); ctx.fillStyle = g; ctx.fillRect(PJ(x - 70, 0, z - 40)[0], PJ(x, -40, z - 40)[1], PJ(x + 70, 0, z - 40)[0] - PJ(x - 70, 0, z - 40)[0], PJ(x, -8, z - 40)[1] - PJ(x, -40, z - 40)[1]); ctx.restore(); } });
  { const P = poly3([[x - 70, -90, z - 40], [x + 70, -90, z - 40], [x + 70, -98, z - 42], [x - 70, -98, z - 42]]); if (P) { ctx.fillStyle = 'rgb(44,82,60)'; ctx.fill(P); } }
  const s = PS(z), a = PJ(x - 72, -98, z - 42), b = PJ(x + 72, -98, z - 42); ctx.fillStyle = 'rgb(40,70,52)'; if (open) { ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(-.9); ctx.fillRect(0, -6 * s, (b[0] - a[0]), 6 * s); ctx.fillStyle = 'rgba(160,220,180,.25)'; ctx.fillRect(0, -6 * s, (b[0] - a[0]), 1.4 * s); ctx.restore(); } else { ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 6 * s); ctx.fillStyle = 'rgba(160,220,180,.25)'; ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 1.4 * s); }
}
/* el kit de radioaficionado: caja con diales, antena telescópica y micrófono de mano */
function kitBox(x, y, z, t, o = {}) {
  const s = PS(z), p = PJ(x, -y, z), w = 40 * s, h = 22 * s; ctx.fillStyle = 'rgb(70,74,66)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, h); ctx.fillStyle = 'rgb(46,48,44)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, 3 * s);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgb(220,214,190)'; ctx.beginPath(); ctx.arc(p[0] - w / 2 + 8 * s + i * 9 * s, p[1] - h / 2, 3 * s, 0, TAU); ctx.fill(); }
  const d = PJ(x + 12, -y - 11, z); ctx.fillStyle = o.on ? 'rgb(255,200,120)' : 'rgb(90,80,60)'; ctx.fillRect(d[0] - 6 * s, d[1] - 4 * s, 12 * s, 7 * s); if (o.on) { LGF(d[0], d[1], 30 * s, '255,200,120', .6); ctx.fillStyle = 'rgb(255,80,60)'; ctx.fillRect(d[0] - 5 * s + ((t * 4) % 10) * s, d[1] - 4 * s, 1.2 * s, 7 * s); }
  if (o.counter !== undefined) { ctx.fillStyle = 'rgb(20,14,16)'; ctx.fillRect(p[0] - w / 2 + 2 * s, p[1] - h - 12 * s, 26 * s, 10 * s); ctx.fillStyle = o.counter ? 'rgb(255,120,170)' : (Math.floor(t * 1.5) % 2 ? 'rgb(255,70,90)' : 'rgb(140,30,50)'); ctx.font = `700 ${Math.max(4, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(o.counter), p[0] - w / 2 + 15 * s, p[1] - h - 7 * s); }
  ctx.strokeStyle = 'rgb(190,196,206)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + w / 2 - 4 * s, p[1] - h); ctx.lineTo(p[0] + w / 2 + 8 * s, p[1] - h - 40 * s * (o.ant ?? .4)); ctx.stroke();
}
/* ---------- el vestíbulo del hotel ---------- */
const HL = { ZB: 820, X0: -440, X1: 440, Y0: -290, ZF: 150, CTR: { x0: -80, x1: 300, z0: 560, z1: 620, top: -80 }, DOOR: { z0: 330, z1: 460, h: 220 }, WIN: { z0: 560, z1: 720 }, PAZ: { x: 120, z: 660, y: 62 } };
const HLX = {};
function paintWallpaper(w, h, c, seed) { const T = matPlaster(w, h, { seed, c, cracks: 0 }), g = T.g; for (let y = 10; y < h; y += 34) for (let x = (y / 34 % 2) * 17; x < w; x += 34) { g.fillStyle = 'rgba(255,240,220,.16)'; g.beginPath(); g.ellipse(x, y, 5, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x, y, 9, 4, 0, 0, TAU); g.fill(); } return T; }
function paintKeyBoard() { const T = tex(180, 110, 3), g = T.g; g.fillStyle = 'rgb(110,70,46)'; g.fillRect(0, 0, 180, 110); g.fillStyle = 'rgb(90,56,36)'; g.fillRect(6, 6, 168, 98); for (let i = 0; i < 12; i++) { const x = 20 + (i % 6) * 28, y = 22 + Math.floor(i / 6) * 46; g.fillStyle = 'rgb(214,176,96)'; g.fillRect(x - 1, y - 6, 2, 6); if (i !== 6) { g.fillRect(x - 2, y, 4, 14); g.fillStyle = 'rgb(160,40,60)'; g.fillRect(x - 5, y + 14, 10, 12); } g.fillStyle = 'rgb(250,236,200)'; g.font = '700 8px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText(String(i + 1), x, y - 9); } return T; }
function hotelPaint() {
  HLX.front = paintHotelFront();
  HLX.wall = paintWallpaper(880, 290, [150, 92, 96], 881); HLX.wallS = paintWallpaper(670, 290, [136, 82, 88], 882);
  HLX.wains = matWood(880, 90, { seed: 883, c: [90, 56, 40], plank: 90 }); HLX.floor = matParquet(880, 670, { seed: 884 }); HLX.ceil = matPlaster(880, 670, { seed: 885, c: [220, 200, 180] });
  HLX.keys = paintKeyBoard(); HLX.walnut = matWood(380, 80, { seed: 886, c: [110, 64, 40], plank: 80 });
  for (const T of [HLX.wall, HLX.wallS, HLX.floor]) texShade(T, [150, 100, 90], .2);
  vestibuloPaint(); htlCalidad();
}
/* el acabado del vestíbulo (una vez; drawHotel lo llama si falta, porque el juego pinta el hotel con su propia función):
   el mostrador de nogal con cuarterones y la luna de marquetería, su tapa gastada, el arrimadero con molduras, el terciopelo del sillón,
   y el desgaste de lo que ya estaba pintado: el camino de la puerta al mostrador en el parqué, el polvo y la sombra del papel pintado */
function htlCalidad() {
  const r = mulberry32(887);
  /* el frente del mostrador (380 × 80): cuatro cuarterones con su moldura, la luna en el del centro, el zócalo y las patadas de los clientes */
  { const w = 380, h = 80, T = matWood(w, h, { seed: 888, c: [104, 62, 40], plank: h, d: 2.2 }), g = T.g, pw = 86, gap = (w - 4 * pw) / 5;
    for (let i = 0; i < 4; i++) { const x = gap + i * (pw + gap), y = 8, ph = h - 26;
      g.fillStyle = 'rgba(30,14,8,.4)'; g.fillRect(x, y, pw, 2.4); g.fillRect(x, y, 2.4, ph); g.fillStyle = 'rgba(255,220,180,.22)'; g.fillRect(x, y + ph - 2.4, pw, 2.4); g.fillRect(x + pw - 2.4, y, 2.4, ph);
      g.fillStyle = 'rgba(255,220,180,.18)'; g.fillRect(x + 6, y + 6, pw - 12, 1.6); g.fillRect(x + 6, y + 6, 1.6, ph - 12); g.fillStyle = 'rgba(30,14,8,.35)'; g.fillRect(x + 6, y + ph - 7.6, pw - 12, 1.6); g.fillRect(x + pw - 7.6, y + 6, 1.6, ph - 12);
      if (i === 1 || i === 2) { const cx = x + pw / 2, cy = y + ph / 2; g.fillStyle = 'rgba(214,176,110,.85)'; g.beginPath(); g.arc(cx, cy, 8, 0, TAU); g.fill(); g.fillStyle = 'rgb(92,54,34)'; g.beginPath(); g.arc(cx + 3.6, cy - 2, 7.4, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(214,176,110,.45)'; g.lineWidth = .8; g.beginPath(); g.arc(cx, cy, 13, 0, TAU); g.stroke(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.fillStyle = 'rgba(214,176,110,.7)'; g.beginPath(); g.arc(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16, .8, 0, TAU); g.fill(); } } }
    g.fillStyle = 'rgb(62,34,22)'; g.fillRect(0, h - 12, w, 12); g.fillStyle = 'rgba(255,220,180,.2)'; g.fillRect(0, h - 12, w, 1.2); g.fillStyle = 'rgba(214,176,96,.8)'; g.fillRect(0, 2, w, 1.6);
    texDesgaste(T, { ao: [4, 8, 6, 6], aoA: .5, rozaduras: { y: h - 26, h: 12, n: 70 }, manchas: 3, manchaR: 20, seed: 889 }); HLX.ctrF = T; }
  /* la tapa (388 × 64, vista desde arriba): nogal encerado, el vade verde, los cercos y la zona gastada donde se firma */
  { const w = 388, h = 64, T = matWood(w, h, { seed: 890, c: [132, 82, 52], plank: 16, d: 2 }), g = T.g;
    g.fillStyle = 'rgba(255,240,220,.12)'; g.fillRect(0, h - 4, w, 4); g.fillStyle = 'rgb(46,84,60)'; g.fillRect(150, 16, 70, 36); g.strokeStyle = 'rgb(150,110,60)'; g.lineWidth = 1.4; g.strokeRect(150, 16, 70, 36);
    for (const [x, y] of [[60, 30], [70, 36], [300, 24], [330, 40]]) { g.strokeStyle = 'rgba(40,20,10,.3)'; g.lineWidth = .8; g.beginPath(); g.arc(x, y, 4, 0, TAU); g.stroke(); }
    const gw = g.createRadialGradient(190, h - 10, 0, 190, h - 10, 90); gw.addColorStop(0, 'rgba(255,230,190,.16)'); gw.addColorStop(1, 'rgba(255,230,190,0)'); g.fillStyle = gw; g.fillRect(0, 0, w, h);
    texDesgaste(T, { ao: [8, 0, 4, 4], aoA: .35, seed: 891 }); HLX.ctrT = T; }
  /* el arrimadero (880 × 90): cuarterones de 60 cm con moldura, la barandilla de arriba y las rozaduras de las sillas */
  { const w = 880, h = 90, T = matWood(w, h, { seed: 892, c: [92, 56, 40], plank: h, d: 1.2 }), g = T.g;
    for (let x = 8; x < w - 50; x += 64) { g.fillStyle = 'rgba(30,14,8,.4)'; g.fillRect(x, 14, 56, 2); g.fillRect(x, 14, 2, 60); g.fillStyle = 'rgba(255,220,180,.16)'; g.fillRect(x, 72, 56, 2); g.fillRect(x + 54, 14, 2, 60); }
    g.fillStyle = 'rgb(70,40,28)'; g.fillRect(0, 0, w, 8); g.fillStyle = 'rgba(255,220,180,.25)'; g.fillRect(0, 0, w, 1.4); g.fillStyle = 'rgb(56,32,22)'; g.fillRect(0, h - 10, w, 10);
    texDesgaste(T, { mugre: 24, mugreA: .35, rozaduras: { y: 28, h: 16, n: 90 }, ao: [0, 6, 0, 0], seed: 893 }); HLX.wainsP = T; }
  HLX.velvet = matVelvet(130, 60, { c: [150, 56, 66], seed: 894, folds: 3 }); texDesgaste(HLX.velvet, { manchas: 2, manchaR: 20, seed: 895 });
  htlGasta();
}
/* el desgaste de las texturas del vestíbulo que pinta cada uno a su manera (película o juego): una vez por textura */
function htlGasta() {
  const F = HLX.floor; if (F && !F.htl) { F.htl = 1; const g = F.g;   /* u = x + 440, v = 820 − z */
    g.save(); g.lineCap = 'round'; for (const [a, b, c, d] of [[0, 425, 260, 330], [260, 330, 520, 290]]) for (let k = 0; k < 4; k++) { g.strokeStyle = `rgba(236,220,196,${.05})`; g.lineWidth = 120 - k * 26; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } g.restore();
    texDesgaste(F, { ao: [50, 0, 40, 40], aoA: .45, rozaduras: { y: 250, h: 70, n: 80 }, manchas: 4, manchaR: 30, seed: 896 }); }
  for (const [T, sd] of [[HLX.wall, 897], [HLX.wallS, 898]]) if (T && !T.htl) { T.htl = 1; texDesgaste(T, { ao: [30, 0, 20, 20], aoA: .35, polvo: 40, polvoA: .1, manchas: 2, manchaR: 40, manchaCol: [150, 120, 90], seed: sd }); }
}
/* la radio vieja de Doña Paz: mueble de madera con dial que brilla */
function oldRadio(x, y, z, t, on) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(120,74,44)'; ctx.beginPath(); ctx.roundRect(p[0] - 22 * s, p[1] - 30 * s, 44 * s, 30 * s, [14 * s, 14 * s, 2 * s, 2 * s]); ctx.fill(); ctx.fillStyle = 'rgb(200,170,120)'; ctx.fillRect(p[0] - 16 * s, p[1] - 24 * s, 32 * s, 10 * s); ctx.fillStyle = on ? 'rgb(255,200,120)' : 'rgb(150,120,80)'; ctx.fillRect(p[0] - 14 * s, p[1] - 10 * s, 28 * s, 5 * s); if (on) LGF(p[0], p[1] - 8 * s, 40 * s, '255,200,120', .6); for (const dx of [-10, 10]) { ctx.fillStyle = 'rgb(60,40,30)'; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] - 3 * s, 2.4 * s, 0, TAU); ctx.fill(); } }
function deskBell(x, y, z) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(214,176,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 7 * s, 6 * s, 0, PI, 0); ctx.fill(); ctx.fillRect(p[0] - 8 * s, p[1] - 4 * s, 16 * s, 3 * s); }
function roomSign(x, y, z, full) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = full ? 'rgb(150,40,60)' : 'rgb(50,90,70)'; ctx.fillRect(p[0] - 24 * s, p[1] - 12 * s, 48 * s, 12 * s); ctx.fillStyle = '#fff4e0'; ctx.font = `700 ${Math.max(4, 6.5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(full ? 'COMPLETO' : 'HAY HABITACIONES', p[0], p[1] - 6 * s); }
function drawHotel(t, o = {}) {
  lightsBegin(); T0(); if (!HLX.ctrF) htlCalidad(); else htlGasta();
  const ZB = HL.ZB, C = HL.CTR, D = HL.DOOR, Wn = HL.WIN, uz = z => (z - HL.ZF) / (ZB - HL.ZF), vw = y => (y - HL.Y0) / -HL.Y0, out = o.outside ?? [250, 200, 170], lum = (out[0] + out[1] + out[2]) / 765;
  /* la calle por la ventana de la izquierda (luz del día que toque): el cielo arriba y la acera de enfrente abajo */
  { const P = poly3([[HL.X0 - 2, -230, Wn.z0], [HL.X0 - 2, -230, Wn.z1], [HL.X0 - 2, -70, Wn.z1], [HL.X0 - 2, -70, Wn.z0]]); if (P) { const a = PJ(HL.X0, -230, Wn.z1), b = PJ(HL.X0, -70, Wn.z1), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(shc(out, .12))); g.addColorStop(.62, cssc(out)); g.addColorStop(.64, cssc(shc(out, -.3))); g.addColorStop(1, cssc(shc(out, -.45))); ctx.fillStyle = g; ctx.fill(P); } }
  hplane(HLX.ceil, HL.X0, HL.X1, HL.ZF, ZB, HL.Y0); hplane(HLX.floor, HL.X0, HL.X1, HL.ZF, ZB, 0);
  vplane(HLX.wall, [HL.X0, ZB], [HL.X1, ZB], HL.Y0, -90); vplane(HLX.wainsP || HLX.wains, [HL.X0, ZB], [HL.X1, ZB], -90, 0);
  vplane(HLX.wallS, [HL.X0, HL.ZF], [HL.X0, D.z0], HL.Y0, 0, { u1: uz(D.z0) }); vplane(HLX.wallS, [HL.X0, D.z1], [HL.X0, Wn.z0], HL.Y0, 0, { u0: uz(D.z1), u1: uz(Wn.z0) }); vplane(HLX.wallS, [HL.X0, Wn.z1], [HL.X0, ZB], HL.Y0, 0, { u0: uz(Wn.z1) });
  vplane(HLX.wallS, [HL.X0, D.z0], [HL.X0, D.z1], HL.Y0, -D.h, { u0: uz(D.z0), u1: uz(D.z1), v1: vw(-D.h) }); vplane(HLX.wallS, [HL.X0, Wn.z0], [HL.X0, Wn.z1], HL.Y0, -230, { u0: uz(Wn.z0), u1: uz(Wn.z1), v1: vw(-230) }); vplane(HLX.wallS, [HL.X0, Wn.z0], [HL.X0, Wn.z1], -70, 0, { u0: uz(Wn.z0), u1: uz(Wn.z1), v0: vw(-70) });
  /* la ventana: el cristal que refleja la sala, el marco en cruz con su grueso, el alféizar y las cortinas de terciopelo recogidas */
  reflejoVidrio([[HL.X0 - 1, -230, Wn.z0], [HL.X0 - 1, -230, Wn.z1], [HL.X0 - 1, -70, Wn.z1], [HL.X0 - 1, -70, Wn.z0]], { nx: 1, nz: 0, sky: [255, 226, 200], a: .5 + (1 - lum) * .4 });
  { const fc = [236, 222, 200], fl = [200, 184, 160]; box3({ x0: HL.X0, x1: HL.X0 + 5, y0: -230, y1: -70, z0: (Wn.z0 + Wn.z1) / 2 - 3, z1: (Wn.z0 + Wn.z1) / 2 + 3 }, { right: fl, front: fc });
    box3({ x0: HL.X0, x1: HL.X0 + 5, y0: -153, y1: -147, z0: Wn.z0, z1: Wn.z1 }, { right: fc, top: fc, bottom: fl });
    for (const z of [Wn.z0, Wn.z1]) box3({ x0: HL.X0, x1: HL.X0 + 7, y0: -236, y1: -64, z0: z - 6, z1: z }, { right: fc, front: fl });
    box3({ x0: HL.X0, x1: HL.X0 + 9, y0: -236, y1: -230, z0: Wn.z0 - 6, z1: Wn.z1 + 6 }, { right: fc, bottom: fl });
    box3({ x0: HL.X0, x1: HL.X0 + 16, y0: -70, y1: -63, z0: Wn.z0 - 10, z1: Wn.z1 + 10 }, { top: fc, right: fl, front: fl }); }
  if (HLX.velvet) { vplane(HLX.velvet, [HL.X0 + 4, Wn.z0 - 34], [HL.X0 + 4, Wn.z0 + 14], -262, -14, { u1: .4 }); vplane(HLX.velvet, [HL.X0 + 4, Wn.z1 - 14], [HL.X0 + 4, Wn.z1 + 34], -262, -14, { u0: .6 });
    box3({ x0: HL.X0 + 2, x1: HL.X0 + 6, y0: -268, y1: -262, z0: Wn.z0 - 44, z1: Wn.z1 + 44 }, { right: [180, 140, 70], bottom: [130, 96, 50] }); }
  { const ang = o.doorAng ? o.doorAng(t) : 0, P0 = poly3([[HL.X0 - 1, -D.h, D.z0], [HL.X0 - 1, -D.h, D.z1], [HL.X0 - 1, 0, D.z1], [HL.X0 - 1, 0, D.z0]]); if (P0) { ctx.fillStyle = cssc(out); ctx.fill(P0); }
    const ex = HL.X0 + Math.sin(ang) * (D.z1 - D.z0), ez = D.z0 + Math.cos(ang) * (D.z1 - D.z0), P = poly3([[HL.X0, -D.h, D.z0], [ex, -D.h, ez], [ex, 0, ez], [HL.X0, 0, D.z0]]); if (P) put(D.z1 + 2, () => { ctx.fillStyle = 'rgb(90,56,40)'; ctx.fill(P); ctx.fillStyle = 'rgba(255,220,180,.35)'; const q = poly3([[HL.X0 + Math.sin(ang) * 20, -D.h + 30, D.z0 + Math.cos(ang) * 20], [HL.X0 + Math.sin(ang) * 110, -D.h + 30, D.z0 + Math.cos(ang) * 110], [HL.X0 + Math.sin(ang) * 110, -110, D.z0 + Math.cos(ang) * 110], [HL.X0 + Math.sin(ang) * 20, -110, D.z0 + Math.cos(ang) * 20]]); if (q) ctx.fill(q); }); }
  vplane(HLX.wallS, [HL.X1, ZB], [HL.X1, HL.ZF], HL.Y0, 0);
  /* la arquitectura con cuerpo: la cornisa del techo, la moldura del arrimadero, los rodapiés y la sombra de los rincones */
  { const cc = { h: 12, d: 7, sh: 16, col: [228, 210, 184] }; cornisa3D([HL.X0, ZB], [HL.X1, ZB], HL.Y0, cc); cornisa3D([HL.X1, ZB], [HL.X1, HL.ZF], HL.Y0, cc); cornisa3D([HL.X0, HL.ZF], [HL.X0, ZB], HL.Y0, cc);
    zocalo3D([HL.X0, ZB], [HL.X1, ZB], { y: -90, h: 4, d: 2.6, col: [84, 50, 34], sombra: false });
    const zc = { h: 11, d: 1.8, col: [64, 36, 26], sombra: false }; zocalo3D([HL.X0, ZB], [HL.X1, ZB], zc); zocalo3D([HL.X1, ZB], [HL.X1, HL.ZF], zc); zocalo3D([HL.X0, D.z1], [HL.X0, ZB], zc); zocalo3D([HL.X0, HL.ZF], [HL.X0, D.z0], zc);
    /* la sombra de los rincones de los lados va horneada en el parqué (htlGasta); en vivo, solo la del fondo, que es la que más se ve */
    rinconSombra([HL.X0, ZB], [HL.X1, ZB], { h: 30, d: 34, a: .36 }); }
  { const P = poly3([[44, -236, ZB - 1], [224, -236, ZB - 1], [224, -126, ZB - 1], [44, -126, ZB - 1]]); if (P) { ctx.fillStyle = 'rgba(40,16,16,.3)'; ctx.fill(P); } }
  vplane(HLX.keys, [40, ZB - 2], [220, ZB - 2], -240, -130);
  /* el sillón de terciopelo (patas, asiento, brazos y respaldo con su volumen), la lámpara de pie y la maceta, cada uno con su sombra */
  put(640, () => { const vel = HLX.velvet || [150, 60, 70], sd = [120, 46, 56], tp = [176, 80, 90]; sombraContacto(-380, -250, 600, 680, { r: 16, a: .5 });
    for (const [x, z] of [[-374, 604], [-256, 604], [-374, 676], [-256, 676]]) cil3([x, 0, z], [x, -8, z], 2, [60, 36, 26], { shine: .6 });
    box3({ x0: -380, x1: -250, y0: -22, y1: -8, z0: 600, z1: 680 }, { front: [110, 40, 50], right: [96, 36, 44], left: [96, 36, 44] });
    box3({ x0: -380, x1: -250, y0: -100, y1: -22, z0: 662, z1: 680 }, { front: vel, top: tp, right: sd, left: sd });
    box3({ x0: -366, x1: -264, y0: -44, y1: -22, z0: 604, z1: 662 }, { front: vel, top: tp, right: sd });
    for (const [x0, x1] of [[-380, -366], [-264, -250]]) box3({ x0, x1, y0: -64, y1: -22, z0: 600, z1: 680 }, { front: vel, top: tp, right: sd, left: sd }); });
  put(700, () => { const x = -200, z = 700, s = PS(z), on = o.lampOff ? 0 : parpadeo(t, 3, 'bombilla'); sombraContacto(x - 14, x + 14, z - 12, z + 12, { round: true, r: 8, a: .45 });
    cil3([x, 0, z], [x, -3, z], 13, [70, 56, 40], { shine: .8 }); cil3([x, -3, z], [x, -176, z], 1.4, [150, 120, 70], { shine: 1.2 });
    const p = PJ(x, -180, z); ctx.fillStyle = cssc(mixc([200, 170, 130], [255, 226, 176], on)); ctx.beginPath(); ctx.moveTo(p[0] - 18 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 18 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 10 * s, p[1] - 14 * s); ctx.lineTo(p[0] - 10 * s, p[1] - 14 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(120,70,40,.25)'; ctx.fillRect(p[0] - 18 * s, p[1] + 6 * s, 36 * s, 4 * s); ctx.fillStyle = cssc([255, 244, 214], .9 * on); ctx.beginPath(); ctx.ellipse(p[0], p[1] + 10 * s, 15 * s, 2.4 * s, 0, 0, TAU); ctx.fill();
    LGT(p[0], p[1], 260 * s, '255,210,150', .55 * on); { const f = PJ(x, 0, z); LGT(f[0], f[1], 80 * s, '255,214,160', .3 * on); } });
  put(760, () => { const x = 380, z = 760, s = PS(z); sombraContacto(x - 18, x + 18, z - 14, z + 14, { round: true, r: 8, a: .5 });
    cil3([x, 0, z], [x, -30, z], 15, [160, 90, 60], { shine: .6 }); cil3([x, -30, z], [x, -36, z], 18, [176, 104, 70], { shine: .6 }); const p = PJ(x, -34, z);
    for (let i = 0; i < 11; i++) { const sw = Math.sin(t * .8 + i) * .04; ctx.fillStyle = i % 3 ? 'rgb(70,120,70)' : 'rgb(56,100,58)'; ctx.beginPath(); ctx.ellipse(p[0] + (i - 5) * 6 * s, p[1] - (12 + (5 - Math.abs(i - 5)) * 11) * s, 5.5 * s, 22 * s, (i - 5) * .24 + sw, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 11; i += 2) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 5) * 6 * s - 1.5 * s, p[1] - (12 + (5 - Math.abs(i - 5)) * 11) * s, 1.4 * s, 16 * s, (i - 5) * .24, 0, TAU); ctx.fill(); } });
  lobbyDecor(t, o);
  /* el mostrador: cuerpo de nogal con cuarterones, la tapa que vuela, el reposapiés de latón y, encima, el timbre, la radio vieja y el letrero */
  put(C.z0, () => { sombraContacto(C.x0, C.x1, C.z0 + 4, C.z1, { r: 18, a: .55 });
    box3({ x0: C.x0, x1: C.x1, y0: C.top + 5, y1: 0, z0: C.z0 + 4, z1: C.z1 }, { front: HLX.ctrF || HLX.walnut, left: [90, 56, 38], right: [90, 56, 38] });
    box3({ x0: C.x0 - 6, x1: C.x1 + 6, y0: C.top, y1: C.top + 5, z0: C.z0 - 2, z1: C.z1 + 2 }, { front: [126, 80, 52], top: HLX.ctrT || [150, 100, 70], left: [100, 62, 42], right: [100, 62, 42] });
    { const a = PJ(C.x0, C.top + 5, C.z0 + 3.5), b = PJ(C.x1, C.top + 5, C.z0 + 3.5), q = PS(C.z0); ctx.fillStyle = 'rgba(30,14,8,.45)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1, 4 * q)); }
    for (const x of [C.x0 + 16, (C.x0 + C.x1) / 2, C.x1 - 16]) cil3([x, -16, C.z0 + 4], [x, -16, C.z0 - 8], 1, [190, 150, 80], { shine: 1.2 });
    cil3([C.x0 + 10, -16, C.z0 - 8], [C.x1 - 10, -16, C.z0 - 8], 1.8, [206, 168, 96], { shine: 1.4 });
    deskBell(30, -C.top, C.z0 + 20); oldRadio(240, -C.top, C.z0 + 30, t, o.radioOn ?? true); roomSign(-30, -C.top, C.z0 + 10, o.full); });
  if (o.items) o.items(put, t);
  flush();
  /* la luz de la calle entra por la ventana (de día cálida y fuerte; de noche, apenas) con su polvo */
  luzVentana(t, { pts: [[HL.X0, -230, Wn.z0], [HL.X0, -230, Wn.z1], [HL.X0, -70, Wn.z1], [HL.X0, -70, Wn.z0]], dir: [1, .62, -.12], a: .13 * lum * lum, dust: lum > .5 ? 30 : 0, col: shc(out, .2) });
  if (o.fx) o.fx(t);
  const c = PJ(0, HL.Y0 + 10, 600); LGT(c[0], c[1] + 100, 420 * PS(600), '255,214,170', .35);
  lightsComp(0);
}
/* ---------- el tejado del hotel ---------- */
const AZ = { Z0: 300, ZE: 900, MAST: { x: 300, z: 780 }, TANK: { x: -380, z: 760 }, CRATE: { x: 0, z: 560 }, CHAIR: { x: -220, z: 560 } };
const AZX = {};
function azoteaPaint() {
  /* el suelo: grava de lastre sobre la tela asfáltica, el camino de losas de la puerta de la escalera a la mesa de Lola, los parches de brea,
     los charcos de la semana de lluvia y la sombra al pie del pretil (u = x + 800, v = (900 − z) · 7/6) */
  AZX.floor = matGravel(1600, 700, { seed: 890, c: [120, 112, 104], leaves: 1e9, edges: false });
  { const g = AZX.floor.g, r = mulberry32(899), V = z => (900 - z) * 7 / 6;
    for (let i = 0; i < 9; i++) { const x = r() * 1600, y = V(860 + r() * 30), w = 40 + r() * 90; g.fillStyle = 'rgba(30,28,30,.55)'; g.beginPath(); g.ellipse(x, y, w, 8 + r() * 6, 0, 0, TAU); g.fill(); }
    for (let x = 0; x < 760; x += 52) for (const z of [500, 552]) { const y = V(z + 50), c = shc([150, 146, 138], (r() - .5) * .14); g.fillStyle = 'rgba(30,26,24,.5)'; g.fillRect(x - 1, y - 1, 52, (52 * 7 / 6) + 2); g.fillStyle = cssc(c); g.fillRect(x + 1, y + 1, 48, 50 * 7 / 6 - 2);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 1, y + 1, 48, 1.4); for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(60,56,54,${r() * .2})`; g.beginPath(); g.ellipse(x + 4 + r() * 42, y + 4 + r() * 50, 1 + r() * 5, 1 + r() * 3, 0, 0, TAU); g.fill(); } }
    for (const [x, z, w, h] of [[640, 640, 120, 40], [1180, 520, 90, 30], [380, 760, 70, 22], [1000, 820, 110, 26]]) { const y = V(z), rg = g.createRadialGradient(x, y, 0, x, y, w); rg.addColorStop(0, 'rgba(40,40,60,.6)'); rg.addColorStop(.8, 'rgba(40,40,60,.45)'); rg.addColorStop(1, 'rgba(40,40,60,0)'); g.save(); g.translate(x, y); g.scale(1, h / w); g.translate(-x, -y); g.fillStyle = rg; g.fillRect(x - w, y - w, w * 2, w * 2); g.restore();
      g.fillStyle = 'rgba(200,210,240,.18)'; g.fillRect(x - w * .5, y - h * .3, w * .6, 1.6); }
    texDesgaste(AZX.floor, { ao: [70, 0, 0, 0], aoA: .5, seed: 900 }); }
  texShade(AZX.floor, [80, 70, 100], .35);
  /* el pretil: ladrillo con los regueros que bajan de la albardilla, el verdín abajo y la gárgola de desagüe con su óxido */
  AZX.wall = matBrick(1600, 60, { seed: 891 });
  { const g = AZX.wall.g; for (const x of [420, 1240]) { g.fillStyle = 'rgb(40,36,34)'; g.fillRect(x - 6, 40, 12, 8); const rg = g.createLinearGradient(0, 48, 0, 60); rg.addColorStop(0, 'rgba(150,80,40,.6)'); rg.addColorStop(1, 'rgba(150,80,40,0)'); g.fillStyle = rg; g.fillRect(x - 4, 48, 8, 12); }
    texDesgaste(AZX.wall, { regueros: 26, regCol: [60, 56, 60], mugre: 14, mugreA: .45, mugreCol: [70, 90, 60], seed: 901 }); }
  /* la caja de madera que hace de mesa: tablas con su holgura, clavos, la plantilla del hotel y los cantos rozados */
  const crate = (w, h, txt, sd) => { const T = matWood(w, h, { seed: sd, c: [176, 130, 80], plank: 12.5, d: 3 }), g = T.g; g.fillStyle = 'rgba(60,36,20,.55)'; for (let y = 12.5; y < h; y += 12.5) g.fillRect(0, y - .8, w, 1.6);
    g.fillStyle = 'rgb(150,108,66)'; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h); g.fillStyle = 'rgba(255,230,190,.2)'; g.fillRect(0, 0, 1, h); g.fillRect(w - 6, 0, 1, h);
    for (let y = 4; y < h; y += 12.5) for (const x of [3, w - 3]) { g.fillStyle = 'rgb(70,60,56)'; g.beginPath(); g.arc(x, y, .7, 0, TAU); g.fill(); }
    if (txt) { g.fillStyle = 'rgba(60,40,40,.55)'; g.font = '700 9px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt[0], w / 2, h * .4); g.font = '700 4.5px "Space Mono", monospace'; g.fillText(txt[1], w / 2, h * .66); }
    texDesgaste(T, { ao: [3, 3, 3, 3], aoA: .45, rozaduras: { y: h - 10, h: 8, n: 18 }, seed: sd + 1 }); return T; };
  AZX.crateF = crate(100, 50, ['HOTEL MEDIALUNA', 'FRÁGIL · ESTE LADO ARRIBA'], 902); AZX.crateS = crate(60, 50, null, 904); AZX.crateT = crate(100, 60, null, 906);
  { const g = AZX.crateT.g; for (const [x, y] of [[30, 20], [70, 40]]) { g.strokeStyle = 'rgba(40,20,10,.35)'; g.lineWidth = .8; g.beginPath(); g.arc(x, y, 4, 0, TAU); g.stroke(); } g.fillStyle = 'rgba(30,26,24,.3)'; g.beginPath(); g.ellipse(52, 30, 10, 5, .3, 0, TAU); g.fill(); }
}
function stringLights(t, on) { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([lerp(AZ.TANK.x, AZ.MAST.x, u), -220 + Math.sin(u * PI) * 50, lerp(AZ.TANK.z, AZ.MAST.z, u)]); } const P = pts.map(p => PJ(...p)); ctx.strokeStyle = 'rgb(40,36,40)'; ctx.lineWidth = 1; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); P.forEach((p, i) => { if (i % 2) return; const s = PS(pts[i][2]); ctx.fillStyle = on ? ['rgb(255,220,140)', 'rgb(255,140,190)', 'rgb(140,220,255)'][i % 3] : 'rgb(80,76,70)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 4 * s, 4 * s, 0, TAU); ctx.fill(); if (on) LGF(p[0], p[1] + 4 * s, 24 * s, '255,210,160', .5); }); }
function drawAzotea(t, o = {}) {
  lightsBegin(); T0();
  if (o.night) nightSky(t); else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(40,40,80)'); g.addColorStop(.6, 'rgb(200,120,140)'); g.addColorStop(1, 'rgb(255,190,140)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* la ciudad desde el tejado: horizonte lejano y dos filas de edificios de verdad, vistos a 15 m (26_ciudad.js) */
  { const y0 = CAM.y; CAM.y = y0 - AZ_H; bill(CAX.skyline, 0, 0, 9000, { a: .8 }); CAM.y = y0; }
  if (o.night) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(70,80,140)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  roofCity(t, { litP: lerp(.25, .6, o.cityLit ?? .4) });
  hplane(AZX.floor, -800, 800, AZ.Z0, AZ.ZE, 0);
  vplane(AZX.wall, [-800, AZ.ZE], [800, AZ.ZE], -60, 0);
  /* la albardilla del pretil (con su vuelo) y la sombra al pie */
  box3({ x0: -800, x1: 800, y0: -68, y1: -60, z0: AZ.ZE - 6, z1: AZ.ZE + 14 }, { front: [130, 126, 122], top: [168, 164, 158] });
  rinconSombra([-800, AZ.ZE], [800, AZ.ZE], { h: 26, d: 40, a: .42 });
  /* el depósito de agua: patas de hierro, la plataforma, el cuerpo de duelas con sus aros, el tejadillo cónico y una gotera que no para */
  put(AZ.TANK.z, () => { const X = AZ.TANK.x, Z = AZ.TANK.z, R = 66, s = PS(Z - R);
    sombraContacto(X - 70, X + 70, Z - 70, Z + 70, { r: 18, a: .5 });
    for (const [dx, dz] of [[-56, -56], [56, -56], [-56, 56], [56, 56]]) cil3([X + dx, 0, Z + dz], [X + dx, -60, Z + dz], 4, [56, 56, 62], { shine: .7 });
    cil3([X - 56, -30, Z - 56], [X + 56, -30, Z - 56], 1.6, [56, 56, 62], { shine: .5 });
    box3({ x0: X - 70, x1: X + 70, y0: -66, y1: -60, z0: Z - 70, z1: Z + 70 }, { front: [70, 60, 50], bottom: [40, 34, 30], top: [100, 80, 60] });
    cil3([X, -66, Z], [X, -250, Z], R, [124, 88, 62], { shine: .7 });
    { const p0 = PJ(X - R, -250, Z), p1 = PJ(X + R, -250, Z), a = PJ(0, -250, Z)[1], b = PJ(0, -66, Z)[1]; ctx.strokeStyle = 'rgba(60,40,30,.35)'; ctx.lineWidth = Math.max(1, .8 * s); ctx.beginPath(); for (let k = 1; k < 12; k++) { const x = lerp(p0[0], p1[0], .5 - Math.cos(k / 12 * PI) * .5); ctx.moveTo(x, a); ctx.lineTo(x, b); } ctx.stroke(); }
    for (const y of [-90, -150, -210, -244]) { const c = PJ(X, y, Z - R * .2), rx = (PJ(X + R, y, Z)[0] - PJ(X - R, y, Z)[0]) / 2, ry = rx * clamp((y - CAM.y) / Math.max(60, Z - CAM.z), -.5, .5); ctx.strokeStyle = 'rgb(50,46,46)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); ctx.ellipse(c[0], PJ(X, y, Z)[1], rx, Math.abs(ry), 0, ry > 0 ? 0 : PI, ry > 0 ? PI : TAU); ctx.stroke(); }
    { const a = PJ(X - R - 4, -250, Z), b = PJ(X + R + 4, -250, Z), c = PJ(X, -300, Z); ctx.fillStyle = 'rgb(70,54,48)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); const g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.4, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = g; ctx.fill(); }
    ctx.strokeStyle = 'rgb(60,58,60)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); for (let y = -70; y > -250; y -= 18) { const a = PJ(X + 18, y, Z - R - 2), b = PJ(X + 34, y, Z - R - 2); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    cil3([X + 18, -60, Z - R - 2], [X + 18, -256, Z - R - 2], 1, [60, 58, 60]); cil3([X + 34, -60, Z - R - 2], [X + 34, -256, Z - R - 2], 1, [60, 58, 60]);
    goteraCae(t, X - 30, -66, 0, Z - 60, 2.6, 0, { col: [190, 210, 230] }); });
  /* lo de Doña Paz junto al pretil: geranios en latas y macetas; al otro lado, el extractor que gira y el respiradero que echa vaho */
  put(AZ.ZE - 30, () => { for (const [x, k] of [[90, 0], [140, 1], [196, 2], [420, 3], [470, 4]]) { const z = AZ.ZE - 30 - (k % 2) * 14, r = 13 + (k % 3) * 2; sombraContacto(x - r, x + r, z - r, z + r, { round: true, r: 6, a: .45 });
      cil3([x, 0, z], [x, -24 - (k % 2) * 4, z], r, k % 2 ? [176, 104, 70] : [150, 156, 160], { shine: .7 }); const p = PJ(x, -26 - (k % 2) * 4, z), q = PS(z);
      for (let i = 0; i < 9; i++) { const sw = Math.sin(t * 1.3 + i + k) * 1.5 * q; ctx.fillStyle = i % 2 ? 'rgb(60,104,58)' : 'rgb(76,124,66)'; ctx.beginPath(); ctx.ellipse(p[0] + (hsh(i, k) - .5) * 26 * q + sw, p[1] - (4 + hsh(i, k + 9) * 16) * q, 6 * q, 4 * q, hsh(i, 3), 0, TAU); ctx.fill(); }
      for (let i = 0; i < 4; i++) { ctx.fillStyle = ['rgb(230,60,80)', 'rgb(250,110,140)'][i % 2]; ctx.beginPath(); ctx.arc(p[0] + (hsh(i, k + 20) - .5) * 20 * q, p[1] - (14 + hsh(i, k + 30) * 10) * q, 3.4 * q, 0, TAU); ctx.fill(); } } });
  put(AZ.ZE - 50, () => { const x = 600, z = AZ.ZE - 50, q = PS(z); sombraContacto(x - 20, x + 20, z - 20, z + 20, { round: true, r: 8, a: .45 }); cil3([x, 0, z], [x, -90, z], 10, [120, 124, 130], { shine: 1 });
    const c = PJ(x, -110, z), rx = 22 * q, h = 26 * q; ctx.fillStyle = 'rgb(150,154,160)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, h * .62, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, h * .62, 0, 0, TAU); ctx.clip();
    for (let k = 0; k < 10; k++) { const ph = ((t * .9 + k / 10) % 1), xx = c[0] - rx + ph * rx * 2; ctx.fillStyle = `rgba(40,42,48,${.25 + .35 * Math.sin(ph * PI)})`; ctx.fillRect(xx, c[1] - h, 2 * q * (.4 + Math.sin(ph * PI)), h * 2); } ctx.restore(); });
  put(AZ.ZE - 40, () => { const x = -600, z = AZ.ZE - 40; cil3([x, 0, z], [x, -70, z], 7, [90, 88, 86], { shine: .7 }); cil3([x, -70, z], [x, -76, z], 10, [70, 68, 66], { shine: .5 }); humoSube(t, x, -78, z, { n: 7, per: 4.5, h: 120, r: 26, wx: 50, col: o.night ? [170, 176, 200] : [236, 226, 220], a: .22, seed: 8 }); });
  const mh = o.mast ?? 0; if (mh > 0) put(AZ.MAST.z, () => { const b = PJ(AZ.MAST.x, 0, AZ.MAST.z), top = PJ(AZ.MAST.x, -mh, AZ.MAST.z), s = PS(AZ.MAST.z); ctx.strokeStyle = 'rgb(170,174,184)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.stroke(); for (let y = 60; y < mh; y += 60) { const p = PJ(AZ.MAST.x, -y, AZ.MAST.z); ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1]); ctx.lineTo(p[0] + 14 * s, p[1]); ctx.stroke(); }
    if (o.signal) { for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; ctx.strokeStyle = `rgba(255,140,200,${(1 - ph) * .8})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(top[0], top[1], (10 + ph * 120) * s, -PI * .85, -PI * .15); ctx.stroke(); } LGF(top[0], top[1], 30 * s, '255,90,90', .9); ctx.fillStyle = 'rgb(255,90,90)'; ctx.beginPath(); ctx.arc(top[0], top[1], 3 * s, 0, TAU); ctx.fill(); } });
  put(AZ.MAST.z - 1, () => stringLights(t, o.lights));
  /* la caja-banco de trabajo con el kit y la silla de Doña Paz */
  put(AZ.CRATE.z, () => { const X = AZ.CRATE.x, Z = AZ.CRATE.z; sombraContacto(X - 50, X + 50, Z - 30, Z + 30, { r: 14, a: .55 });
    box3({ x0: X - 50, x1: X + 50, y0: -50, y1: 0, z0: Z - 30, z1: Z + 30 }, { front: AZX.crateF || [176, 130, 80], top: AZX.crateT || [196, 150, 100], left: AZX.crateS || [140, 100, 60], right: AZX.crateS || [140, 100, 60] });
    /* el cable del kit, que baja de la caja y se va por la grava hacia la antena */
    { const a = PJ(X + 46, -40, Z - 30), b = PJ(X + 60, 0, Z - 20), c = PJ(AZ.MAST.x - 20, 0, AZ.MAST.z - 60); ctx.strokeStyle = 'rgb(30,28,30)'; ctx.lineWidth = Math.max(1, 1.4 * PS(Z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1] + 4, b[0] + 10, b[1]); ctx.quadraticCurveTo((b[0] + c[0]) / 2, Math.max(b[1], c[1]) + 6, c[0], c[1]); ctx.stroke(); }
    kitBox(X + 10, 50, Z, t, o.kit || {}); });
  /* la silla plegable de Doña Paz: patas de tubo en tijera, asiento y respaldo de lona con su cojín */
  put(AZ.CHAIR.z + 20, () => { const X = AZ.CHAIR.x, Z = AZ.CHAIR.z, met = [150, 150, 156]; sombraContacto(X - 30, X + 30, Z - 10, Z + 40, { r: 10, a: .45 });
    for (const dx of [-28, 28]) { cil3([X + dx, 0, Z - 8], [X + dx, -100, Z + 40], 1.5, met, { shine: 1 }); cil3([X + dx, 0, Z + 38], [X + dx, -36, Z - 8], 1.5, met, { shine: 1 }); }
    box3({ x0: X - 30, x1: X + 30, y0: -40, y1: -34, z0: Z - 10, z1: Z + 40 }, { front: [176, 60, 70], top: [200, 80, 90] }); box3({ x0: X - 24, x1: X + 24, y0: -44, y1: -40, z0: Z - 6, z1: Z + 34 }, { front: [230, 214, 180], top: [246, 234, 206] });
    box3({ x0: X - 30, x1: X + 30, y0: -100, y1: -56, z0: Z + 36, z1: Z + 40 }, { front: [176, 60, 70] }); { const a = PJ(X - 30, -78, Z + 35.5), b = PJ(X + 30, -78, Z + 35.5); ctx.fillStyle = 'rgba(255,230,200,.5)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1, 3 * PS(Z))); } });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (o.lights) { const c = PJ(0, -200, 700); LGT(c[0], c[1], 700 * PS(700), '255,200,160', .3); }
  lightsComp(0); lightsComp(1);
}
