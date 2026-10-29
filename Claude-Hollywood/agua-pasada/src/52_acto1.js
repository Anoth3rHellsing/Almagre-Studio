/* =====================================================================
   AGUA PASADA · ACTO I · LA LLUVIA QUE NO PARA (tercer día de lluvia)
   la plaza con paraguas y la fuente que rebosa, Severino y su tabla, los antiguos villanos ya vecinos bajo la lluvia
   (Beige tapa el carrito, el Barón seca en el paseo, Témpano sin clientes, Caudal guarda paraguas perdidos), Ramiro en el
   estanque crecido de la Reserva y el cuartel con goteras («Lluvia, agente. Solo lluvia»).
   ===================================================================== */
/* un puesto de calle con toldo (Témpano, Tarifa): o.txt, o.col (toldo), o.k */
function puestoCalle(x, z, txt, col, o = {}) { const w = 120, s = PS(z); box3({ x0: x - w / 2, x1: x + w / 2, y0: -90, y1: 0, z0: z - 30, z1: z + 30 }, { front: o.front || [220, 214, 200], top: [190, 184, 170], left: [180, 174, 160], right: [180, 174, 160] });
  for (const dx of [-w / 2 + 4, w / 2 - 4]) { const a = PJ(x + dx, -200, z - 28), b = PJ(x + dx, -90, z - 28); ctx.strokeStyle = 'rgb(80,70,60)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const T = poly3([[x - w / 2 - 14, -200, z - 50], [x + w / 2 + 14, -200, z - 50], [x + w / 2 + 6, -220, z + 30], [x - w / 2 - 6, -220, z + 30]]); if (T) { ctx.fillStyle = cssc(col); ctx.fill(T); }
  for (let i = 0; i < 6; i++) { const a = PJ(x - w / 2 - 14 + i * (w + 28) / 6, -200, z - 50), b = PJ(x - w / 2 - 14 + (i + 1) * (w + 28) / 6, -200, z - 50); ctx.fillStyle = i % 2 ? cssc(col) : 'rgb(250,248,240)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo((a[0] + b[0]) / 2, a[1] + 10 * s); ctx.closePath(); ctx.fill(); }
  const p = PJ(x, -60, z - 31); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `${Math.max(3, 15 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1]);
  /* goteo del toldo */ for (let i = 0; i < 6; i++) { const ph = ((T_ + i * .37) % .9) / .9, gx = x - w / 2 - 10 + i * (w + 20) / 5, q = PJ(gx, -200 + ph * 200, z - 50); ctx.fillStyle = `rgba(200,220,240,${.6 * (1 - ph)})`; ctx.fillRect(q[0], q[1], Math.max(.6, s), 4 * s); } }
let T_ = 0;
/* la tapa de lona sobre el carrito de Beige (u = cuánto está tapado) */
function lonaCarro(x, z, u) { if (u <= 0) return; const s = PS(z), p = PJ(x, -170, z - 4), w = 150 * s, h = 150 * s * u; ctx.fillStyle = 'rgb(80,110,140)'; ctx.beginPath(); ctx.moveTo(p[0] - w, p[1]); ctx.quadraticCurveTo(p[0], p[1] - 30 * s, p[0] + w, p[1]); ctx.lineTo(p[0] + w * .95, p[1] + h); ctx.lineTo(p[0] - w * .95, p[1] + h); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(30,50,70,.6)'; ctx.lineWidth = Math.max(.6, s); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(p[0] + i * w * .35, p[1] - 6 * s); ctx.lineTo(p[0] + i * w * .4, p[1] + h); ctx.stroke(); } }
/* la plaza bajo la lluvia (plazaLluvia): noche 0…1, la fuente rebosa (charcos que crecen) */
function plazaLluvia(t, o = {}) { const k = lluviaK(t), n = o.night ?? .45;
  drawPlaza(t, { ren: 1, night: n, wet: 1, rain: k, lit: o.lit ?? n, water: 1,
    items: put_ => { /* los charcos de la fuente que rebosa */ const rb = o.rebosa ?? .6; for (const [x, z, rx, rz] of [[0, 760, 300 * rb, 60 * rb], [-420, 640, 200 * rb, 40 * rb], [380, 600, 160 * rb, 30 * rb], [-900, 820, 240 * rb, 50 * rb]]) if (rx > 10) put_(z + 60, () => charcoLluvia(t, x, z, rx, rz, { glow: [255, 200, 130], rain: k }));
      if (o.items) o.items(put_, t); },
    fx: tt => { salpicaduras(t, { x0: -1600, x1: 1600, z0: 300, z1: 1600 }, k, { n: 70 }); lluvia3D(t, k); if (o.fx) o.fx(tt); } });
}
/* la gente de la plaza con paraguas, cruzando (x de −1800 a 1800 en bucle) */
const PARAG = [['clemencia', [240, 120, 150], 0], ['teo', [60, 110, 180], .23], ['valeria', [250, 200, 70], .46], ['fermin', [120, 190, 230], .69], ['hortensia', [110, 170, 110], .85]];
function genteParaguas(put_, t, sp = .03) { PARAG.forEach(([id, col, ph], i) => { const u = (t * sp + ph) % 1, x = lerp(-1900, 1900, u) * (i % 2 ? -1 : 1), z = 560 + i * 90; vecino(put_, t, id, { ...andar(t + i * .2, .32) }, x, z, { flip: i % 2 === 1, after: () => paraguasSobre(x, (ALTO[id] ?? 70) + 6, z - 2, col, .9) }); }); }
/* la pantalla del cuartel: el nivel del estanque que sube */
function scrNivel(t) { return (g, w, h) => { const lv = 1.0 + seg(t, 168, 232) * .6, on = Math.floor(t * 2) % 2; g.fillStyle = 'rgb(160,230,220)'; g.font = '700 16px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('NIVEL DEL ESTANQUE', w / 2, 24);
  g.strokeStyle = 'rgb(160,230,220)'; g.lineWidth = 2; g.strokeRect(w / 2 - 40, 40, 80, 110); const fh = Math.min(1, lv / 1.6) * 106; g.fillStyle = lv > 1.3 && on ? 'rgb(255,110,90)' : 'rgb(80,180,240)'; g.fillRect(w / 2 - 38, 148 - fh, 76, fh);
  g.fillStyle = 'rgb(255,110,90)'; g.fillRect(w / 2 - 48, 148 - 106 / 1.6, 96, 2); g.font = '700 22px "Space Mono", monospace'; g.fillStyle = lv > 1.3 ? 'rgb(255,110,90)' : 'rgb(160,230,220)'; g.fillText(Math.round(lv * 100) + ' %', w / 2 + 130, 100); }; }
/* el cuartel con goteras y cubos */
function sceneActo1(t) { T_ = t; SOL.on = 0;
  /* plaza, Lola en la radio, Severino */
  if (t < AC1.MONT[0]) { const wide = cEnc(0, 900, .62, -100, 120, 0, -260), sev = cEnc(300, 700, 2.4, -50, 50, 300, -120);
    camSet(t < AC1.SEV ? camKeys(t, [[AC1.A, push(wide, .94)], [AC1.SEV, wide]]) : sev);
    plazaLluvia(t, { rebosa: .4 + seg(t, 100, 124) * .4, items: put_ => { genteParaguas(put_, t); vecino(put_, t, 'severino', { wide: win(t, 113, 118) }, 300, 700, { after: () => { paraguasSobre(300, 76, 698, [30, 30, 34]); expedienteW(330, 36, 696, [200, 190, 160], { k: .7 }); } }); } });
    postFx(t, { tone: [200, 210, 236], vig: .55 }); fadeTo('#000', 1 - seg(t, AC1.A, AC1.A + 1.2)); return; }
  /* los antiguos villanos bajo la lluvia */
  if (t < AC1.RES[0]) { const sh = Math.floor((t - AC1.MONT[0]) / 6.5);
    if (sh === 0 || t >= 144) { const caudal = t >= 144, x0 = caudal ? -1500 : -300, z0 = caudal ? 1000 : 700; camSet(caudal ? cEnc(-1420, 980, 2.0, -70, 50, 500, -140) : cEnc(-260, 700, 2.0, -100, 50, 280, -150));
      plazaLluvia(t, { night: .5, items: put_ => { if (!caudal) { put_(CARRO_AP.z, () => { cartDraw(t, CARRO_AP.x, CARRO_AP.z, {}); lonaCarro(CARRO_AP.x, CARRO_AP.z, seg(t, 124.6, 127)); }); vecino(put_, t, 'beige', { party: true, sad: true, ...(t < 127 ? andar(t) : {}) }, -120, 690, { flip: true, after: () => paraguasSobre(-120, 124, 688, [236, 92, 124]) }); }
        else { vecino(put_, t, 'caudal', { happy: true, open: 1, spin: Math.floor(t * 2) }, -1440, 980, { after: () => { for (let i = 0; i < 5; i++) { const q = PJ(-1400 + i * 18, 0, 974), s = PS(974); ctx.strokeStyle = ['rgb(200,60,60)', 'rgb(60,110,180)', 'rgb(240,200,60)', 'rgb(40,40,46)', 'rgb(110,170,110)'][i]; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 4 * s, q[1] - 60 * s); ctx.stroke(); } } }); } } });
      postFx(t, { tone: [200, 210, 236], vig: .55 }); return; }
    if (sh === 1) { camSet(cEnc(300, 300, 2.0, -90, 50, -60, -150)); drawPlaya(t, { ren: 1, sunset: .15, umbrellas: false, items: put_ => { baronV(put_, t, 300, 60, 300, { happy: true, blow: true }); vecino(put_, t, 'pipa', { wet: true, happy: true }, 460, 300, { y: 40, flip: true }); vecino(put_, t, 'tito', { wet: true }, 560, 320, { y: 40, flip: true }); } , fx: () => { const A = toPx(PJ(330, -80, 300)), B = toPx(PJ(460, -40, 300)); blastPx(t, A, B, .8, .5); } });
      tint('60,70,110', .45, 'multiply'); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [200, 210, 236], vig: .55 }); return; }
    camSet(cEnc(1100, 900, 2.0, -100, 50, 450, -150)); plazaLluvia(t, { night: .5, items: put_ => { put_(930, () => puestoCalle(1100, 930, 'REFRESCOS TÉMPANO · A 4 °C', [120, 190, 230])); vecino(put_, t, 'tempano', { sad: true, talk: epHabla('tempano', t) }, 1180, 900, { flip: true }); } });
    postFx(t, { tone: [200, 210, 236], vig: .55 }); return; }
  /* la Reserva: el estanque crecido; Ramiro flota y se zambulle */
  if (t < AC1.CUA[0]) { camSet(camKeys(t, [[AC1.RES[0], cEnc(360, 1700, 2.0, -30, 90, 1050, -340)], [AC1.RES[1], cEnc(360, 1700, 3.0, -30, 70, 1200, -300)]]));
    drawReserva(t, { ren: 1, dusk: .1, items: put_ => { const dive = seg(t, 163, 165), rx = lerp(260, 420, seg(t, 150, 163)); put_(1720, () => { const P = poly3([[170, -40, 1360], [560, -40, 1360], [560, -40, 2140], [170, -40, 2140]]); if (P) { ctx.fillStyle = 'rgba(70,120,130,.6)'; ctx.fill(P); } });
      if (dive < 1) put_(1700, () => { pxDraw('ramiro', ramF(t, { feet: false }), rx, 40 - 14 - dive * 30, 1700, { crop: Math.round(15 * (1 - dive)) || 1 }); posMark('ramiro', rx, 0, 1700, 30); }); } });
    for (let i = 0; i < 30; i++) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const x = hsh(i, 1) * W, y = ((hsh(i, 2) * H + t * 140 * U) % H); ctx.fillStyle = 'rgba(200,220,240,.25)'; ctx.fillRect(x, y, 1.4 * U, 12 * U); ctx.restore(); } T0();
    tint('70,80,120', .4); postFx(t, { tone: [200, 214, 236], vig: .55 }); return; }
  /* el cuartel con goteras */
  if (t < AC1.NOCHE[0]) { const wide = cEnc(-60, 600, 1.6, -110, 60, 150, -150), rosa = cEnc(-120, 560, 2.8, -70, 40, 240, -120), ram = cEnc(60, 560, 3.2, -30, 40, 260, -100), lab = cEnc(380, 640, 2.6, -70, 40, 300, -130), scr = cEnc(-20, CU.ZB, 1.7, -200, 30, 400, -200), toy = cEnc(350, 680, 6.0, -50, 20, 470, -60);
    const caja = cEnc(470, 650, 5.0, -40, 30, 420, -70);
    camSet(plano(t, [[168, wide], [171.6, rosa], [177, ram], [179.4, rosa], [183, wide], [186.4, rosa], [190, lab], [193.8, toy], [200, lab], [202.4, caja], [205.6, ram], [206.8, wide], [212, scr], [220, wide]]));
    const tube = seg(t, 168, 170.6); fill('#000');
    drawCuartelAP(t, { screen: () => t > 210 ? scrNivel(t) : 'logo', lab: { noJar: true },
      items: put_ => { cuartelGoteras(put_, t);
        put_(660, () => mesaRosa(t, seg(t, 184.6, 185.2) * (1 - seg(t, 185.4, 186)), t < 185.2)); vecino(put_, t, 'rosa', {}, -120, 560, { flip: t > 183 && t < 186 });
        if (tube < 1) put_(CU.TUBE.z, () => { pxDraw('ramiro', ramF(t), CU.TUBE.x, 260 * (1 - tube), CU.TUBE.z); }); else vecino(put_, t, 'ramiro', ramF(t, { wide: win(t, 205.4, 207) }), 60, 560, { flip: true, who: 'ramiro' });
        if (t > 182) vecino(put_, t, 'lina', { wide: win(t, 183.4, 186) }, lerp(-480, -300, seg(t, 182, 183.4)), 520, {});
        vecino(put_, t, 'tetera', {}, 420, 700, { flip: true, y: 40 });
        /* v4 · la pista falsa: una caja de artilugios de la Tetera con el mismo sello de la gota que los sobres */
        put_(662, () => cajaGota(470, 662));
        put_(681, () => { const p = PJ(350, -42, 680), s = PS(680); ctx.fillStyle = 'rgb(176,180,186)'; ctx.fillRect(p[0] - 4 * s, p[1] - 22 * s, 8 * s, 22 * s); ctx.fillRect(p[0] - 4 * s, p[1] - 22 * s, 18 * s, 6 * s); ctx.fillStyle = 'rgb(200,60,60)'; ctx.fillRect(p[0] - 6 * s, p[1] - 26 * s, 12 * s, 3 * s);
          if (win(t, 195, 204)) gotaCae(t, 362, -58, -42, 679, .8); }); } });
    tint('60,80,110', .2); postFx(t, { tone: [210, 236, 230], vig: .55 }); fadeTo('#000', 1 - seg(t, 168, 168.6)); return; }
  /* cae la noche: la fuente rebosa por las calles, relámpago */
  camSet(camKeys(t, [[AC1.NOCHE[0], cEnc(0, 1000, .7, -200, 120, 0, -300)], [AC1.END, cEnc(0, 1000, .8, -200, 120, 0, -300)]]));
  const fl = relampago(t, [231.4]); plazaLluvia(t, { night: .9, lit: .9, rebosa: 1.2 }); flashRelampago(fl); rayoCielo(231.4, t, .7);
  postFx(t, { tone: [190, 200, 236], vig: .6 }); fadeTo('#000', 1 - seg(t, 220, 221)); if (t > AC1.END - 1.5) fadeTo('#000', seg(t, AC1.END - 1.5, AC1.END));
}
const CARRO_AP = { x: -300, z: 720 };
/* una caja de cartón de la Tetera con el sello azul de la gota estampado (la pista falsa del acto I) */
function cajaGota(x, z) { box3({ x0: x - 34, x1: x + 34, y0: -52, y1: 0, z0: z, z1: z + 56 }, { front: [170, 132, 86], top: [192, 154, 104], left: [140, 106, 68], right: [140, 106, 68] });
  const c = PJ(x + 8, -26, z - .5), s = PS(z); ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(-.18); ctx.strokeStyle = 'rgba(40,80,170,.85)'; ctx.lineWidth = Math.max(.6, 2 * s); ctx.beginPath(); ctx.arc(0, 0, 13 * s, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(40,80,170,.85)'; ctx.beginPath(); ctx.moveTo(0, -9 * s); ctx.bezierCurveTo(6 * s, -1 * s, 6 * s, 6 * s, 0, 7 * s); ctx.bezierCurveTo(-6 * s, 6 * s, -6 * s, -1 * s, 0, -9 * s); ctx.fill(); ctx.restore();
  const tp = PJ(x - 30, -52, z + 28), tq = PJ(x + 30, -52, z + 28); ctx.strokeStyle = 'rgba(200,180,120,.8)'; ctx.lineWidth = Math.max(.6, 3 * s); ctx.beginPath(); ctx.moveTo(tp[0], tp[1]); ctx.lineTo(tq[0], tq[1]); ctx.stroke(); }
