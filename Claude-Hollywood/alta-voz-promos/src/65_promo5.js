/* =====================================================================
   ALTA VOZ · PROMO 5 · «LA LISTA» (sufijo P5). Viernes por la tarde. Sin destripes. Ver COMO.md.
   El meme de la lista: «Para el estreno de esta noche necesitas:», y cada cosa se tacha con su ✓, su sonido y su dibujito, arriba, en una
   ventana; debajo, la lista en una hoja de libreta. Suena el tema de Valeria (el de Molienda en la mañana de Almagre: vibráfono, contrabajo,
   escobillas), y cada ✓ cae en su tiempo.
     0:00  el título · 0:01,2 ✓ Palomitas (Pipa, con un cubo que no para de saltar) · 0:04,95 ✓ Sombrero (Ramiro se lo pone)
     0:08,7 ✓ Un farol (quieto, ya brillando) · 0:12,45 ✓ 32 minutos (el cronómetro) · 0:16,2 ✓ Pañuelos (por si acaso)
     0:19,95 el sello: ¡LISTO! (Pipa y Ramiro, preparados) · 0:21,2 el cartel común con HOY · 20:00.
   ===================================================================== */
const P5 = { DUR: 28.2, M0: 1.2, Q: VALERIA_AV.q, CARTEL: 21.2 };
P5.ITEM = i => P5.M0 + i * 6 * P5.Q;          /* cuándo se escribe la cosa i */
P5.TICK = i => P5.ITEM(i) + 3 * P5.Q;         /* cuándo se tacha (en el tiempo) */
P5.SELLO = P5.M0 + 30 * P5.Q;                 /* el ¡LISTO! */
const COSAS_P5 = [['Palomitas', '(muchas)'], ['Sombrero', '(bien puesto)'], ['Un farol', '(que brille)'], ['32 minutos', '(sin pausa)'], ['Pañuelos', '(por si acaso)']];
/* las cajas: la ventana del dibujo y la hoja de la lista, en px */
const cajaP5 = () => ({ vx: W * .06, vy: H * .158, vw: W * .88, vh: H * .33, hx: W * .05, hy: H * .515, hw: W * .9, fila: H * .072 });
/* el fondo: la noche de Almagre (la del cartel) con sus estrellas */
function fondoP5(t) { const k = kPRM(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(8,10,26)'); gr.addColorStop(.55, 'rgb(22,22,50)'); gr.addColorStop(1, 'rgb(12,10,20)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const x = hsh(i, 71) * W, y = hsh(i, 72) * H, tw = .5 + .5 * Math.sin(t * (1.4 + hsh(i, 73) * 2) + i); ctx.fillStyle = `rgba(255,248,230,${(.15 + .45 * hsh(i, 74)) * tw})`; const s = Math.max(1, Math.round((1 + 2 * hsh(i, 75)) * k)); ctx.fillRect(Math.round(x), Math.round(y), s, s); }
  ctx.restore(); T0(); }
/* un texto que cabe: baja el tamaño hasta que mide como mucho maxw */
function cabeP5(txt, px, maxw) { ctx.font = ctx.font.replace(/[\d.]+px/, `${px}px`); const w = ctx.measureText(txt).width; return w > maxw ? px * maxw / w : px; }
/* el título */
function tituloP5(t) { const k = kPRM(), u = clamp((t + .12) / .3), u2 = clamp((t - .25) / .3);
  ctx.save(); ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; const p1 = cabeP5('PARA EL ESTRENO DE ESTA NOCHE', 44 * k, W * .9) / k; ctx.restore();
  rotuloPRM('PARA EL ESTRENO DE ESTA NOCHE', H * .048, p1, '245,242,236', u, { borde: 9 });
  rotuloPRM('NECESITAS:', H * .108, 74, '255,214,96', u2, { borde: 11, brillo: 'rgba(255,190,60,.4)' }); }
/* ---------- los dibujos de la ventana ---------- */
/* un foco en el suelo de la ventana (x, y en px; r, el radio) */
const focoP5 = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.scale(1, .24); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* el telón del cine (rojo, a los lados de la ventana) */
function telonP5(B) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, B.vy, 0, B.vy + B.vh); g.addColorStop(0, 'rgb(40,12,22)'); g.addColorStop(1, 'rgb(16,8,14)'); ctx.fillStyle = g; ctx.fillRect(B.vx, B.vy, B.vw, B.vh);
  for (const lado of [0, 1]) for (let j = 0; j < 5; j++) { const w = B.vw * .045, x = lado ? B.vx + B.vw - (j + 1) * w : B.vx + j * w, gr = ctx.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, 'rgb(96,14,26)'); gr.addColorStop(.5, 'rgb(170,30,44)'); gr.addColorStop(1, 'rgb(84,12,24)'); ctx.fillStyle = gr; ctx.fillRect(x, B.vy, w + 1, B.vh); }
  ctx.fillStyle = 'rgb(120,20,34)'; ctx.fillRect(B.vx, B.vy, B.vw, B.vh * .07); ctx.fillStyle = 'rgba(230,180,90,.8)'; for (let i = 0; i < 14; i++) ctx.fillRect(B.vx + (i + .5) * B.vw / 14 - 2, B.vy + B.vh * .07, 4, 6);
  ctx.restore(); T0(); }
/* un cubo de palomitas a rayas en px (bx, by = el centro del fondo; s = px por cm); u = segundos, n = cuántas saltan; los copos, con su parábola */
function palomitasP5(bx, by, s, u, salta = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const h = 26 * s, w0 = 15 * s, w1 = 22 * s;
  const copo = (x, y, r, i) => { ctx.fillStyle = 'rgb(250,240,206)'; for (let j = 0; j < 4; j++) { const a = j * 1.7 + i; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .5, r * (.62 + .2 * hsh(i, j)), 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(236,190,90,.85)'; ctx.beginPath(); ctx.arc(x + r * .2, y + r * .25, r * .3, 0, TAU); ctx.fill(); };
  /* el montón de arriba */ for (let i = 0; i < 16; i++) copo(bx + (hsh(i, 81) - .5) * w1 * .95, by - h - (hsh(i, 82) * .5 + .1) * 7 * s * (1 - Math.abs(hsh(i, 81) - .5)), 3.4 * s, i);
  for (let i = 0; i < 6; i++) { const x0 = bx - w1 / 2 + i * w1 / 6, x1 = x0 + w1 / 6, xb0 = bx - w0 / 2 + i * w0 / 6, xb1 = xb0 + w0 / 6; ctx.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(214,40,50)'; ctx.beginPath(); ctx.moveTo(x0, by - h); ctx.lineTo(x1 + .5, by - h); ctx.lineTo(xb1 + .5, by); ctx.lineTo(xb0, by); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(bx - w1 / 2, by - h, w1, 2.2 * s); ctx.fillStyle = 'rgb(255,214,96)'; ctx.font = `${8 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.strokeStyle = 'rgb(120,20,30)'; ctx.lineWidth = 2.4 * s; ctx.lineJoin = 'round'; ctx.strokeText('POP', bx, by - h * .5); ctx.fillText('POP', bx, by - h * .5);
  /* los que saltan: cada uno sale cada 1,1 s con su fase; con salta > 1, más y más alto */
  for (let i = 0; i < Math.round(7 * salta); i++) { const per = 1.1, f = ((u + hsh(i, 83) * per) % per) / per, vx = (hsh(i, 84) - .5) * 30 * s, vy = (40 + 22 * hsh(i, 85)) * s * Math.sqrt(salta), x = bx + (hsh(i, 86) - .5) * w1 * .6 + vx * f, y = by - h - 4 * s - vy * f + 60 * s * f * f;
    if (u < hsh(i, 83) * .5) continue; copo(x, y, 3 * s, i + 20); }
  ctx.restore(); T0(); }
/* el farol, quieto y brillando (la llama sin ojos), en el mundo; con su luz por detrás y por delante. pulso (0…1): el brillo del ✓ */
function farolitoP5(B, u, pulso = 0) { const cx = B.vx + B.vw / 2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(5,6,14)'; ctx.fillRect(B.vx, B.vy, B.vw, B.vh); ctx.restore(); T0();
  camSet(cEnc(0, 300, 7.2, 13, 0, 0, -40)); const [bx, by] = toPx(PJ(0, 0, 300)), [lx, ly] = toPx(PJ(0, -8.8, 300)), a = (.9 + .08 * Math.sin(u * 2.3)) * (1 + .6 * pulso);
  focoP5(bx, by, B.vw * .5, '90,140,255', .4 * a); haloPRM(lx, ly, B.vw * .6, '60,100,220', .22 * a); haloPRM(lx, ly, B.vw * .26, '120,170,255', .3 * a);
  tablaPRM(put_ => put_(300, () => farolCV(0, 0, 300, { t: u, llama: 1, ojos: false, calor: 0, luz: 0, marca: false, k: 1 })));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, B.vw * .14); g.addColorStop(0, `rgba(170,210,255,${.3 * a})`); g.addColorStop(1, 'rgba(170,210,255,0)'); ctx.fillStyle = g; ctx.fillRect(lx - B.vw * .14, ly - B.vw * .14, B.vw * .28, B.vw * .28); ctx.restore(); T0(); return cx; }
/* el cronómetro: la aguja corre a toda prisa hasta el ✓ (para en lo alto) y salta el número */
function cronoP5(B, u, tick) { const k = kPRM(), cx = B.vx + B.vw / 2, cy = B.vy + B.vh * .56, R = B.vh * .3, para = u >= tick, rb = para ? 1 + .08 * Math.exp(-(u - tick) * 7) * Math.sin((u - tick) * 30) : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g0 = ctx.createLinearGradient(0, B.vy, 0, B.vy + B.vh); g0.addColorStop(0, 'rgb(20,34,40)'); g0.addColorStop(1, 'rgb(10,16,22)'); ctx.fillStyle = g0; ctx.fillRect(B.vx, B.vy, B.vw, B.vh);
  ctx.translate(cx, cy); ctx.scale(rb, rb);
  /* la corona y los botones */ ctx.fillStyle = 'rgb(150,154,160)'; ctx.fillRect(-R * .12, -R * 1.32, R * .24, R * .24); ctx.fillRect(-R * .2, -R * 1.42, R * .4, R * .14);
  ctx.save(); ctx.rotate(.75); ctx.fillRect(-R * .08, -R * 1.22, R * .16, R * .2); ctx.restore(); ctx.save(); ctx.rotate(-.75); ctx.fillRect(-R * .08, -R * 1.22, R * .16, R * .2); ctx.restore();
  const gb = ctx.createLinearGradient(-R, -R, R, R); gb.addColorStop(0, 'rgb(230,232,236)'); gb.addColorStop(.5, 'rgb(150,154,160)'); gb.addColorStop(1, 'rgb(90,94,100)'); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(0, 0, R * 1.1, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(250,246,236)'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(30,30,36)'; for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, l = i % 5 ? .06 : .14; ctx.lineWidth = (i % 5 ? 1.2 : 3) * k; ctx.beginPath(); ctx.moveTo(Math.sin(a) * R * .93, -Math.cos(a) * R * .93); ctx.lineTo(Math.sin(a) * R * (.93 - l), -Math.cos(a) * R * (.93 - l)); ctx.stroke(); }
  /* «32» en la esfera */ ctx.fillStyle = 'rgb(214,40,50)'; ctx.font = `${R * .5}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const n = para ? 32 : Math.min(31, Math.floor(u / tick * 32)); ctx.fillText(String(n), 0, R * .42);
  ctx.fillStyle = 'rgb(40,40,48)'; ctx.font = `${R * .17}px "Bebas Neue", sans-serif`; ctx.fillText('MIN', 0, R * .7);
  /* la aguja: da vueltas deprisa y para en lo alto */ const ang = para ? 0 : (u / tick) * TAU * 5.5 - TAU * .5; ctx.save(); ctx.rotate(ang); ctx.fillStyle = 'rgb(214,40,50)'; ctx.beginPath(); ctx.moveTo(-R * .03, R * .2); ctx.lineTo(R * .03, R * .2); ctx.lineTo(R * .01, -R * .86); ctx.lineTo(-R * .01, -R * .86); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgb(30,30,36)'; ctx.beginPath(); ctx.arc(0, 0, R * .06, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* la caja de pañuelos: uno asoma y ondea; en el ✓, sale otro de golpe y cae despacio */
function panuelosP5(B, u, tick) { const k = kPRM(), cx = B.vx + B.vw / 2, by = B.vy + B.vh * .86, bw = B.vw * .42, bh = B.vh * .3;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g0 = ctx.createLinearGradient(0, B.vy, 0, B.vy + B.vh); g0.addColorStop(0, 'rgb(34,26,48)'); g0.addColorStop(1, 'rgb(16,12,24)'); ctx.fillStyle = g0; ctx.fillRect(B.vx, B.vy, B.vw, B.vh); ctx.restore(); T0();
  focoP5(cx, by, B.vw * .5, '255,214,160', .3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const panuelo = (x, y, s, fase, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgb(250,250,255)'; ctx.strokeStyle = 'rgba(160,170,200,.8)'; ctx.lineWidth = 1.5 * k; ctx.beginPath(); const w = s * .5, h = s;
    ctx.moveTo(-w * .5, 0); ctx.bezierCurveTo(-w * .7 + Math.sin(fase) * w * .2, -h * .4, -w * .2 + Math.sin(fase + 1) * w * .3, -h * .7, Math.sin(fase + 2) * w * .25, -h); ctx.bezierCurveTo(w * .3 + Math.sin(fase + 2.5) * w * .3, -h * .7, w * .7 + Math.sin(fase + 1.4) * w * .2, -h * .4, w * .5, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
  panuelo(cx, by - bh * .96, B.vh * .32, u * 4.2, Math.sin(u * 2.1) * .08);
  /* la caja */ ctx.fillStyle = 'rgb(84,150,210)'; ctx.fillRect(cx - bw / 2, by - bh, bw, bh); ctx.fillStyle = 'rgb(60,116,176)'; ctx.fillRect(cx - bw / 2, by - bh, bw, bh * .16);
  ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 5; i++) { const x = cx - bw / 2 + (i + .5) * bw / 5, y = by - bh * .45; ctx.beginPath(); ctx.arc(x, y, bh * .09, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + bh * .06, y - bh * .1, bh * .06, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(24,40,70)'; ctx.beginPath(); ctx.ellipse(cx, by - bh, bw * .22, bh * .07, 0, 0, TAU); ctx.fill();
  /* el que sale en el ✓ */ if (u >= tick) { const e = u - tick, y = by - bh - B.vh * .62 * Math.min(1, e / .22) + Math.max(0, e - .22) * B.vh * .18, x = cx + Math.sin(e * 3) * B.vw * .12; panuelo(x, y + B.vh * .16, B.vh * .26, e * 6, Math.sin(e * 2.6) * .4); }
  ctx.restore(); T0(); }
/* el elenco en la ventana, de noche y con un foco: Pipa con sus palomitas, Ramiro con el sombrero (quita 1 → 0: se lo pone) */
function elencoP5(B, u, o = {}) { const t2 = T_TP; T_TP = -100;   /* sin bocas de la película */
  camSet(cEnc(o.cx ?? 0, 400, o.ps ?? 3.1, 0, -55, 0, -40)); const [fx, fy] = toPx(PJ(o.cx ?? 0, 0, 400));
  focoP5(fx, fy, B.vw * .55, '255,226,170', .42);
  tablaPRM(put_ => { if (o.pipa != null) vecTP(put_, u, 'pipa', { happy: u % 2.4 > 1.6, blink: blinkAt(u, 4) }, o.pipa, 400, { shadow: true });
    if (o.ramiro != null) ramiroCV(put_, u, o.ramiro, 400, { sombrero: o.quita > .02 ? 'ala' : 'puesto', quita: o.quita ?? 0, flip: o.flipR }); });
  if (o.pipa != null) { const [px, py] = toPx(PJ(o.pipa + 20, -14, 399)); palomitasP5(px, py, PS(400) * U * 1.0, u, o.salta ?? 1); }
  T_TP = t2; }
/* el dibujo de cada cosa (i), u = segundos desde que se escribe */
function ventanaP5(t) { const B = cajaP5(), k = kPRM(); let i = -1; for (let j = 0; j < 5; j++) if (t >= P5.ITEM(j) - .12) i = j; const fin = t >= P5.SELLO - .12;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const r = 18 * k; ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.roundRect(B.vx + 6 * k, B.vy + 8 * k, B.vw, B.vh, r); ctx.fill();
  ctx.beginPath(); ctx.roundRect(B.vx, B.vy, B.vw, B.vh, r); ctx.clip();
  const u = i < 0 ? t : t - P5.ITEM(i), tk = 3 * P5.Q, pul = u >= tk ? Math.exp(-(u - tk) * 4) : 0;
  if (fin) { telonP5(B); elencoP5(B, t, { pipa: -40, ramiro: 30, quita: 0, flipR: true, salta: 1.6 }); }
  else if (i <= 0) { telonP5(B); elencoP5(B, Math.max(0, u), { pipa: -14, salta: u >= tk ? 2.2 : 1 }); }
  else if (i === 1) { telonP5(B); elencoP5(B, u, { ramiro: 4, ps: 4.6, quita: 1 - sm(seg(u, .35, 1.6)), flipR: true }); }
  else if (i === 2) farolitoP5(B, u, pul);
  else if (i === 3) cronoP5(B, u, tk);
  else panuelosP5(B, u, tk);
  /* el destello del ✓ */ if (pul > .02 && !fin) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,240,200,${.16 * pul})`; ctx.fillRect(B.vx, B.vy, B.vw, B.vh); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore(); T0();
  /* el marco */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(245,242,236)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.roundRect(B.vx, B.vy, B.vw, B.vh, r); ctx.stroke(); ctx.restore(); T0(); }
/* ---------- la hoja de la lista ---------- */
function hojaP5(t) { const B = cajaP5(), k = kPRM(), n = 5, hh = B.fila * n + H * .04, rot = -.012;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(B.hx + B.hw / 2, B.hy + hh / 2); ctx.rotate(rot); ctx.translate(-B.hw / 2, -hh / 2);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(7 * k, 9 * k, B.hw, hh); ctx.fillStyle = 'rgb(250,246,234)'; ctx.fillRect(0, 0, B.hw, hh);
  /* el rayado azul, el margen rojo y los agujeros */ ctx.fillStyle = 'rgba(90,140,210,.35)'; for (let j = 1; j <= n; j++) ctx.fillRect(0, H * .02 + j * B.fila - 2 * k, B.hw, Math.max(1, 2 * k));
  ctx.fillStyle = 'rgba(220,60,70,.55)'; ctx.fillRect(B.hw * .1, 0, Math.max(1, 2.4 * k), hh); ctx.fillStyle = 'rgb(18,16,30)'; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(B.hw * .045, hh * (.2 + .3 * j), 8 * k, 0, TAU); ctx.fill(); }
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  for (let j = 0; j < n; j++) { const t0 = P5.ITEM(j), tk = P5.TICK(j), yb = H * .02 + (j + 1) * B.fila - 10 * k, xc = B.hw * .14, sq = 38 * k, xt = xc + sq + 20 * k;
    const ap = clamp((t - t0 + .05) / .12); if (ap <= 0) continue;
    /* la casilla */ ctx.globalAlpha = ap; ctx.strokeStyle = 'rgb(40,40,60)'; ctx.lineWidth = 3.4 * k; ctx.strokeRect(xc, yb - sq, sq, sq);
    /* la palabra, que se escribe a mano (de izquierda a derecha) y da un saltito en el ✓ */
    const [txt, nota] = COSAS_P5[j], esc = clamp((t - t0) / .55), pop = t >= tk ? 1 + .14 * Math.exp(-(t - tk) * 8) * Math.cos((t - tk) * 22) : 1;
    ctx.font = `700 ${56 * k}px "Caveat", cursive`; const w = ctx.measureText(txt).width;
    ctx.save(); ctx.translate(xt, yb - 6 * k); ctx.scale(pop, pop); ctx.beginPath(); ctx.rect(-4 * k, -70 * k, (w + 8 * k) * esc + 1, 90 * k); ctx.clip(); ctx.fillStyle = 'rgb(28,30,52)'; ctx.fillText(txt, 0, 0); ctx.restore();
    /* la nota, más pequeña, en gris: llega con el ✓ */ const an = clamp((t - tk - .15) / .3); if (an > 0) { ctx.globalAlpha = an; ctx.fillStyle = 'rgb(110,112,130)'; ctx.font = `600 ${34 * k}px "Caveat", cursive`; const mx = B.hw * .97 - (xt + w + 14 * k), px = cabeP5(nota, 34 * k, mx); ctx.font = `600 ${px}px "Caveat", cursive`; ctx.fillText(nota, xt + w + 14 * k, yb - 8 * k); }
    /* el ✓ en rotulador rojo, que se dibuja en dos trazos, y las chispas */
    const d = clamp((t - tk) / .22); if (d > 0) { ctx.globalAlpha = 1; ctx.strokeStyle = 'rgb(214,40,50)'; ctx.lineWidth = 8 * k; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const p0 = [xc + sq * .1, yb - sq * .5], p1 = [xc + sq * .42, yb - sq * .08], p2 = [xc + sq * 1.15, yb - sq * 1.25], a1 = clamp(d / .35), a2 = clamp((d - .35) / .65);
      ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(lerp(p0[0], p1[0], a1), lerp(p0[1], p1[1], a1)); if (a2 > 0) ctx.lineTo(lerp(p1[0], p2[0], a2), lerp(p1[1], p2[1], a2)); ctx.stroke();
      const e = t - tk; if (e < .6) { ctx.fillStyle = `rgba(255,200,60,${1 - e / .6})`; for (let s = 0; s < 8; s++) { const an2 = s / 8 * TAU + .3, rr = (20 + 70 * e) * k; ctx.beginPath(); ctx.arc(xc + sq * .5 + Math.cos(an2) * rr, yb - sq * .5 + Math.sin(an2) * rr, 4 * k * (1 - e / .6), 0, TAU); ctx.fill(); } } }
    ctx.globalAlpha = 1; }
  ctx.restore(); T0();
  /* el sello: ¡LISTO! */ const e = t - P5.SELLO; if (e >= 0) { const sc = 1 + 1.2 * Math.exp(-e * 14), a = clamp(e / .06); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W * .72, B.hy + hh * .93); ctx.rotate(-.2); ctx.scale(sc * .82, sc * .82); ctx.globalAlpha = a * .92;
    ctx.strokeStyle = 'rgb(200,30,44)'; ctx.lineWidth = 8 * k; ctx.strokeRect(-150 * k, -54 * k, 300 * k, 108 * k); ctx.lineWidth = 3 * k; ctx.strokeRect(-138 * k, -43 * k, 276 * k, 86 * k);
    ctx.fillStyle = 'rgb(200,30,44)'; ctx.font = `${92 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('¡LISTO!', 0, 5 * k); ctx.restore(); T0(); } }
function listaP5(t) { fondoP5(t); tituloP5(t); ventanaP5(t); hojaP5(t); if (t > P5.CARTEL - .3) fadeTo('#000', seg(t, P5.CARTEL - .3, P5.CARTEL)); }
PROMOS[5] = {
  DUR: P5.DUR, vol: 1.17,
  segs: [{ s0: 0, s1: P5.CARTEL, nombre: 'La lista', draw: (u, t) => listaP5(t) },
    { s0: P5.CARTEL, s1: P5.DUR, nombre: 'Hoy · 20:00', draw: u => cartelPRM(u, { fecha: 'HOY · 20:00', dur: P5.DUR - P5.CARTEL }) }],
  CHAPTERS: [[0, 'Título'], ...COSAS_P5.map(([c], i) => [P5.ITEM(i), c]), [P5.SELLO, '¡Listo!'], [P5.CARTEL, 'Hoy · 20:00']],
  son: E => { const put = (t, f) => E.push([Math.round(t * 1000) / 1000, f]), Vl = VALERIA_AV, q = P5.Q, sw = s => (s % 1 ? s + .17 : s) * q;
    /* el título: un golpe y la campanilla */ put(.04, a => { thump(a, .35, 80); campanillaAV(76, a, .9); mbox(76, a, .4); });
    /* el tema de Valeria (como en Molienda): ocho compases, dos vueltas de la melodía; la segunda con las escobillas más vivas */
    for (let bar = 0; bar < 8; bar++) { const c0 = P5.M0 + bar * 4 * q, i = bar % 4; for (let kk = 0; kk < 4; kk++) put(c0 + kk * q, x => { musBajoMQ(Vl.bajo[i][kk] - 12, x, .9, q * .8); musEscobillaMQ(x, .6 + (bar >= 4 ? .2 : 0), 'barre'); if (kk % 2) musEscobillaMQ(x, .8, 'golpe'); });
      for (const d of [1.5, 3.5]) put(c0 + sw(d), x => { for (const n of Vl.ch[i]) vibes(n, x, .8, .45); }); }
    for (const vuelta of [0, 1]) for (const [s, n, d] of Vl.mel) put(P5.M0 + vuelta * 16 * q + sw(s), x => vibes(n + 12, x, Math.max(.5, d * q * 1.3), .95));
    /* cada cosa: se escribe (el lápiz) y se tacha (el rotulador y su campanilla, cada vez más aguda) */
    COSAS_P5.forEach((c, i) => { put(P5.ITEM(i), a => papelJ(a, .5, .9));
      put(P5.TICK(i), a => { noiseHit(a, .07, { type: 'bandpass', f: 2200, f2: 3600, q: 2, vol: .06 }); noiseHit(a + .07, .13, { type: 'bandpass', f: 3600, f2: 1500, q: 2, vol: .07 }); campanillaAV([79, 81, 83, 84, 86][i], a + .05, 1.3); tone(880 * Math.pow(2, i / 12), a + .05, .08, .02, 'triangle'); }); });
    /* 1 · las palomitas: saltan (y en el ✓, a montones) */
    for (let j = 0; j < 16; j++) { const t = P5.ITEM(0) + .3 + j * .21 + .08 * hsh(j, 91), m = t > P5.TICK(0) ? 1.3 : 1; put(t, a => { noiseHit(a, .015, { type: 'highpass', f: 2500 + 2000 * hsh(j, 92), vol: .05 * m }); tone(700 + 500 * hsh(j, 93), a, .05, .012 * m, 'sine', 300); }); }
    /* 2 · el sombrero: sube, baja y se encaja */ put(P5.ITEM(1) + .4, a => cloth(a, .5, .7)); put(P5.ITEM(1) + 1.55, a => { thump(a, .3, 150); noiseHit(a, .04, { type: 'bandpass', f: 900, q: 1.4, vol: .05 }); });
    /* 3 · el farol: un acorde tibio y el crepitar de la llama */ put(P5.ITEM(2) + .1, a => pad([57, 61, 64], a, 3.2, .3)); for (let j = 0; j < 18; j++) put(P5.ITEM(2) + .2 + j * .19, a => noiseHit(a, .025, { type: 'lowpass', f: 900 + 700 * hsh(j, 95), vol: .03, brown: true }));
    /* 4 · el cronómetro: tic-tic-tic a toda prisa y, en el ✓, el timbre */ for (let j = 0; j < 14; j++) put(P5.ITEM(3) + j * .13, a => ticRelojAV4(a, .8, j)); put(P5.TICK(3), a => { tone(2093, a, .9, .03, 'sine', 2090); tone(4186, a, .5, .01, 'sine'); });
    /* 5 · los pañuelos: el pañuelo que sale y, en el ✓, un sorbo de nariz */ put(P5.ITEM(4) + .3, a => papelJ(a, .35, .7)); put(P5.TICK(4) + .25, a => { noiseHit(a, .14, { type: 'bandpass', f: 1600, f2: 2600, q: 1.5, vol: .06, atk: .05 }); noiseHit(a + .2, .2, { type: 'bandpass', f: 1800, f2: 3000, q: 1.5, vol: .07, atk: .08 }); });
    /* el sello */ put(P5.SELLO, a => { thump(a, .9, 70); noiseHit(a, .06, { type: 'bandpass', f: 600, q: 1, vol: .14 }); timbalRR(a, .5, 43); });
    sonCartelPRM(E, P5.CARTEL, P5.DUR - P5.CARTEL); },
  lechos: (t, S) => t >= P5.CARTEL ? GOLPE_PRM() + (t - P5.CARTEL - .35) : null,
};
