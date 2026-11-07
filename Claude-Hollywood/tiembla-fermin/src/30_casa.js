/* =====================================================================
   SALA · LA CASA DE FERMÍN (calle Almagre, 4.º B), 22:41, lluvia
   Planta (cm): x -400…400 · z 0 … 500 (fondo) · techo -260
     sofá contra el fondo (x -140…140, z 400…480, asiento a -44) · mesita de centro (x -80…80, z 260…320) con el aviso del casero,
     un vaso de fideos y el mando · lámpara apagada y teléfono en la mesilla (x -230, z 430) · ventana en el fondo (x 180…360)
     con la lluvia, las azoteas y el neón del Hotel Medialuna · la tele de tubo en primer plano, de espaldas (x 0, z 130):
     su luz azul (que parpadea con lo que emite) es la única de la habitación · pósters, estantería, plantas mustias, tendedero
   Insertos a pantalla completa: la pantalla de la tele (película de miedo y el anuncio de Severino) y el aviso del casero.
   ===================================================================== */
const CASA = { x0: -400, x1: 400, zb: 500, h: 260, sofa: { x0: -140, x1: 140, z0: 400, z1: 480, seat: -44 }, table: { x0: -80, x1: 80, z0: 260, z1: 320, top: -40 }, tv: { x: -250, z: 200 }, win: { x0: 180, x1: 360, y0: -220, y1: -80 } };
const KX = {};
function casaPaint() {
  KX.back = mansionWall(800, 260, { seed: 121, paper: [[176, 160, 130], [196, 184, 156]], motif: 'stripe', pw: 12, wains: 0, crown: 8, rail: false, water: 2, mold: 3, peel: 1, frames: [] });
  KX.side = mansionWall(500, 260, { seed: 122, paper: [[176, 160, 130], [196, 184, 156]], motif: 'stripe', pw: 12, wains: 0, crown: 8, rail: false, peel: 1 });
  KX.floor = matParquet(800, 500, { seed: 123, d: .9, cols: [[150, 110, 70], [136, 96, 60], [160, 120, 80]] }); KX.ceil = matWash(800, 500, [214, 206, 190], { seed: 124 });
  KX.rug = matRug(260, 160, { seed: 125, pal: [[60, 90, 110], [200, 170, 120], [150, 60, 50], [230, 220, 200], [40, 60, 80]] });
  /* lo que se ve por la ventana: azoteas bajo la lluvia y el letrero del Hotel Medialuna */
  KX.out = (() => { const T = tex(400, 300, 1.4), g = T.g, r = mulberry32(7); const sk = g.createLinearGradient(0, 0, 0, 300); sk.addColorStop(0, 'rgb(14,16,34)'); sk.addColorStop(1, 'rgb(46,40,70)'); g.fillStyle = sk; g.fillRect(0, 0, 400, 300);
    let x = -10; while (x < 400) { const w = 40 + r() * 70, h = 80 + r() * 140; g.fillStyle = 'rgb(24,24,40)'; g.fillRect(x, 300 - h, w, h); for (let k = 0; k < 8; k++) if (r() < .5) { g.fillStyle = `rgba(255,${200 + r() * 40},130,${.5 + r() * .5})`; g.fillRect(x + 4 + r() * (w - 12), 300 - h + 10 + r() * (h - 30), 6, 8); } x += w + 4; }
    g.fillStyle = 'rgb(18,18,30)'; g.fillRect(60, 110, 230, 70); g.font = '40px "Pacifico", cursive'; g.textAlign = 'center'; g.shadowColor = 'rgba(80,255,255,1)'; g.shadowBlur = 14; g.fillStyle = 'rgb(170,255,255)'; g.fillText('Medialuna', 175, 160); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(200,210,236,.35)'; g.lineWidth = .8; for (let k = 0; k < 160; k++) { const x0 = r() * 400, y0 = r() * 300; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - 3, y0 + 14); g.stroke(); } return T; })();
  /* el sofá de pana (de frente) */
  KX.sofa = (() => { const S = spr([-160, -110, 160, 2], 1.4), g = S.g, c = [120, 90, 60], P = (pts, k) => { const p = pPolys([pts]), b = bbx(pts), gr = g.createLinearGradient(0, b[1], 0, b[3]); gr.addColorStop(0, cssc(shc(c, .12 + k))); gr.addColorStop(1, cssc(shc(c, -.25 + k))); g.fillStyle = gr; g.fill(p); g.strokeStyle = cssc(shc(c, -.5), .5); g.lineWidth = 1; g.stroke(p); };
    P([[-140, -106], [140, -106], [144, -50], [-144, -50]], 0); for (const x of [-136, 0]) { g.strokeStyle = 'rgba(40,24,14,.25)'; g.lineWidth = 1; for (let k = 0; k < 12; k++) { g.beginPath(); g.moveTo(x + k * 11, -104); g.lineTo(x + k * 11, -52); g.stroke(); } }
    P([[-136, -56], [-2, -56], [-2, -30], [-136, -30]], .08); P([[2, -56], [136, -56], [136, -30], [2, -30]], .08);
    for (const sx of [-1, 1]) P([[sx * 136, -80], [sx * 160, -80], [sx * 160, -8], [sx * 136, -8]], -.05); P([[-160, -30], [160, -30], [160, -6], [-160, -6]], -.15);
    g.fillStyle = 'rgb(50,34,24)'; for (const x of [-150, 140]) g.fillRect(x, -6, 10, 8); g.fillStyle = 'rgba(200,180,120,.6)'; g.beginPath(); g.ellipse(-90, -42, 16, 4, .2, 0, TAU); g.fill();   // mancha de café
    return S; })();
  /* la manta de cuadros con la que se tapa Fermín */
  /* la manta: le cubre la cabeza como una capucha y solo asoman los ojos (hueco troquelado) */
  KX.blanket = (() => { const S = spr([-74, -110, 74, 2], 2), g = S.g, shape = () => { g.beginPath(); g.moveTo(-70, 0); g.bezierCurveTo(-76, -40, -64, -84, -40, -100); g.quadraticCurveTo(0, -116, 40, -100); g.bezierCurveTo(64, -84, 76, -40, 70, 0); g.closePath(); };
    g.save(); shape(); g.clip();
    g.fillStyle = 'rgb(150,40,46)'; g.fillRect(-76, -112, 152, 116); g.fillStyle = 'rgba(30,40,70,.6)'; for (let x = -76; x < 76; x += 16) g.fillRect(x, -112, 6, 116); for (let y = -112; y < 4; y += 16) g.fillRect(-76, y, 152, 6); g.fillStyle = 'rgba(240,220,160,.35)'; for (let x = -70; x < 76; x += 16) g.fillRect(x, -112, 1, 116);
    /* volumen: sombra en los costados y bajo la capucha, luz en la coronilla */
    const sh = g.createLinearGradient(-74, 0, 74, 0); sh.addColorStop(0, 'rgba(20,6,10,.45)'); sh.addColorStop(.3, 'rgba(20,6,10,0)'); sh.addColorStop(.7, 'rgba(20,6,10,0)'); sh.addColorStop(1, 'rgba(20,6,10,.5)'); g.fillStyle = sh; g.fillRect(-76, -112, 152, 116);
    const hi = g.createRadialGradient(-10, -96, 2, -10, -96, 50); hi.addColorStop(0, 'rgba(255,220,200,.22)'); hi.addColorStop(1, 'rgba(255,220,200,0)'); g.fillStyle = hi; g.fillRect(-76, -112, 152, 116);
    g.restore();
    g.strokeStyle = 'rgba(40,10,14,.5)'; g.lineWidth = 1.2; for (const k of [-44, -22, 22, 44]) { g.beginPath(); g.moveTo(k * .9, -70); g.quadraticCurveTo(k * 1.1, -30, k, 0); g.stroke(); }
    /* el borde de la capucha alrededor de la cara, y el hueco por donde miran los ojos */
    g.fillStyle = 'rgba(60,14,20,.9)'; g.beginPath(); g.ellipse(0, -57, 31, 18, 0, 0, TAU); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(0, -57, 26, 13, 0, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
    shape(); g.strokeStyle = 'rgba(30,8,12,.8)'; g.lineWidth = 2; g.stroke(); return S; })();
  /* la tele de tubo vista de espaldas (carcasa de plástico, rejilla, antena de cuernos) */
  KX.tv = (() => { const S = spr([-60, -160, 60, 2], 2), g = S.g; g.fillStyle = 'rgb(70,60,50)'; g.fillRect(-56, -60, 112, 60); woodGrain(g, -56, -60, 112, 60, [90, 64, 44], mulberry32(4), { gap: 2 }); g.fillStyle = 'rgb(30,26,24)'; g.fillRect(-50, -54, 46, 30);
    g.fillStyle = 'rgb(60,58,56)'; g.beginPath(); g.moveTo(-46, -60); g.lineTo(46, -60); g.lineTo(34, -130); g.lineTo(-34, -130); g.fill(); g.fillStyle = 'rgb(40,38,38)'; for (let k = 0; k < 9; k++) g.fillRect(-26 + k * 6, -116, 3, 30);
    g.strokeStyle = 'rgb(160,160,166)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -130); g.lineTo(-30, -158); g.moveTo(0, -130); g.lineTo(28, -156); g.stroke(); g.fillStyle = 'rgb(30,28,28)'; g.beginPath(); g.ellipse(0, -132, 10, 4, 0, 0, TAU); g.fill(); return S; })();
  /* aviso del casero (sobre la mesa, visto desde arriba) */
  KX.letter = (() => { const T = tex(30, 22, 6), g = T.g; g.fillStyle = 'rgb(240,234,214)'; g.fillRect(0, 0, 30, 22); g.fillStyle = 'rgba(40,30,30,.6)'; for (let k = 0; k < 6; k++) g.fillRect(3, 5 + k * 2.6, 18 - (k % 3) * 3, .5); g.strokeStyle = 'rgb(200,40,40)'; g.lineWidth = .8; g.strokeRect(19, 12, 9, 7); g.fillStyle = 'rgb(200,40,40)'; g.font = '700 3px monospace'; g.fillText('PAGAR', 19.6, 16.6); return T; })();
  KX.noodles = (() => { const S = spr([-8, -18, 8, 1], 4), g = S.g; g.fillStyle = 'rgb(236,230,214)'; g.beginPath(); g.moveTo(-7, -16); g.lineTo(7, -16); g.lineTo(5, 0); g.lineTo(-5, 0); g.fill(); g.fillStyle = 'rgb(200,40,40)'; g.fillRect(-7, -12, 14, 4); g.strokeStyle = 'rgb(150,110,60)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-2, -16); g.lineTo(-6, -26); g.moveTo(1, -16); g.lineTo(-2, -26); g.stroke(); return S; })();
  KX.phone = (() => { const S = spr([-12, -14, 12, 1], 4), g = S.g; g.fillStyle = 'rgb(176,40,40)'; g.beginPath(); g.moveTo(-10, 0); g.lineTo(-8, -8); g.lineTo(8, -8); g.lineTo(10, 0); g.fill(); g.fillRect(-11, -13, 22, 4); g.fillStyle = 'rgb(236,230,214)'; g.beginPath(); g.arc(0, -4, 3.4, 0, TAU); g.fill(); return S; })();
  KX.lamp = (() => { const S = spr([-20, -150, 20, 2], 2), g = S.g; g.fillStyle = 'rgb(50,46,44)'; g.fillRect(-1.5, -110, 3, 110); g.fillRect(-12, -3, 24, 3); g.fillStyle = 'rgb(214,200,170)'; g.beginPath(); g.moveTo(-18, -110); g.lineTo(18, -110); g.lineTo(12, -146); g.lineTo(-12, -146); g.fill(); return S; })();
  KX.plant = (() => { const S = spr([-30, -90, 30, 2], 2), g = S.g, r = mulberry32(8); g.fillStyle = 'rgb(176,100,60)'; g.beginPath(); g.moveTo(-14, -26); g.lineTo(14, -26); g.lineTo(10, 0); g.lineTo(-10, 0); g.fill(); for (let k = 0; k < 7; k++) { const a = -PI / 2 + (k - 3) * .4; g.strokeStyle = cssc(pick3(r, [[120, 120, 60], [140, 110, 50], [100, 110, 50]])); g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -26); g.quadraticCurveTo(Math.cos(a) * 20, -26 + Math.sin(a) * 30, Math.cos(a) * 26, -20 + Math.sin(a) * 20 + 30); g.stroke(); } return S; })();
  /* pósters (una peli de miedo y el mapa de Almagre) */
  KX.poster = (() => { const S = spr([-50, -140, 50, 0], 1.6), g = S.g; g.fillStyle = 'rgb(20,20,30)'; g.fillRect(-46, -136, 92, 132); g.fillStyle = 'rgb(200,40,40)'; g.font = '700 14px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('LA NOCHE', 0, -108); g.fillText('DEL FLAN', 0, -92); g.fillStyle = 'rgb(236,230,214)'; g.beginPath(); g.arc(0, -56, 18, PI, TAU); g.lineTo(18, -30); g.lineTo(-18, -30); g.fill(); g.fillStyle = '#000'; g.fillRect(-8, -60, 5, 7); g.fillRect(3, -60, 5, 7); return S; })();
  KX.shelf = matBooks(160, 100, { seed: 126, props: false, sh: 33, bay: 160 });
}
/* o = {tv: brillo 0–1, phone: Fermín al teléfono, cast} */
function drawCasa(t, o = {}) {
  const R = CASA, W_ = R.win;
  /* fuera de la ventana (detrás del fondo) */
  vplane(KX.out, [W_.x0 - 60, R.zb + 300], [W_.x1 + 60, R.zb + 300], W_.y0 - 140, W_.y1 + 100, { n: 1 });
  hplane(KX.ceil, R.x0, R.x1, 0, R.zb, -R.h); hplane(KX.floor, R.x0, R.x1, 0, R.zb, 0); hplane(KX.rug, -130, 130, 220, 380, -.6);
  put(R.zb + 2, () => { wallHoles(KX.back, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, [[W_.x0 - R.x0, W_.x1 - R.x0, W_.y0, W_.y1]]); holeReveal('z', R.zb, W_.x0, W_.x1, W_.y0, W_.y1, 20, [190, 176, 150]);
    /* gotas que resbalan por el vidrio */
    ctx.save(); clip3([[W_.x0, W_.y0, R.zb + 18], [W_.x1, W_.y0, R.zb + 18], [W_.x1, W_.y1, R.zb + 18], [W_.x0, W_.y1, R.zb + 18]]); ctx.fillStyle = 'rgba(200,220,255,.5)'; for (let i = 0; i < 26; i++) { const x = lerp(W_.x0, W_.x1, hsh(i, 1)), y = W_.y0 + ((hsh(i, 2) * 140 + t * (8 + hsh(i, 3) * 30)) % 150), p = PJ(x, y, R.zb + 18), s = PS(R.zb); ctx.fillRect(p[0], p[1], 1.4 * s, 3 * s); } ctx.restore();
    const m = PJ((W_.x0 + W_.x1) / 2, (W_.y0 + W_.y1) / 2, R.zb); ctx.strokeStyle = 'rgb(220,214,200)'; ctx.lineWidth = Math.max(1, 3 * PS(R.zb)); ctx.beginPath(); const a = PJ(W_.x0, (W_.y0 + W_.y1) / 2, R.zb + 18), b = PJ(W_.x1, (W_.y0 + W_.y1) / 2, R.zb + 18), c = PJ((W_.x0 + W_.x1) / 2, W_.y0, R.zb + 18), d = PJ((W_.x0 + W_.x1) / 2, W_.y1, R.zb + 18); ctx.moveTo(...a); ctx.lineTo(...b); ctx.moveTo(...c); ctx.lineTo(...d); ctx.stroke();
    noxCircle(m[0], m[1], 140 * PS(R.zb), .5, .2); LGT(m[0], m[1], 160 * PS(R.zb), '120,240,255', .18);   // el neón entra por la ventana
    reflejoVidrio([[W_.x0, W_.y0, R.zb + 17], [W_.x1, W_.y0, R.zb + 17], [W_.x1, W_.y1, R.zb + 17], [W_.x0, W_.y1, R.zb + 17]], { sky: [130, 150, 200], a: .55, band: .3 });
    bill(KX.poster, -250, -110, R.zb - 2); vplane(KX.shelf, [-380, R.zb - 2], [-220, R.zb - 2], -240, -140, { n: 1 }); });
  put(R.zb + 1, () => { vplaneC(KX.side, [R.x0, 0], [R.x0, R.zb], -R.h, 0); vplaneC(KX.side, [R.x1, 0], [R.x1, R.zb], -R.h, 0); });
  put(R.zb + .5, () => { rinconSombra([R.x0, R.zb], [R.x1, R.zb], { h: 18, d: 24, a: .38 }); rinconSombra([R.x0, 0], [R.x0, R.zb], { h: 16, d: 22, a: .32 }); rinconSombra([R.x1, 0], [R.x1, R.zb], { h: 16, d: 22, a: .32 }); ulTelarana(t, [R.x1, -R.h, R.zb], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 34, 81, { a: .4, glint: .05 }); });
  put(R.sofa.z0 + 40, () => { sombraContacto(-160, 160, R.sofa.z0 + 12, R.sofa.z0 + 70, { a: .55, r: 18 }); bill(KX.sofa, 0, 0, R.sofa.z0 + 40); if (o.onSofa) o.onSofa(t); });
  put(430, () => { sombraContacto(-270, -190, 410, 470, { a: .5, r: 12 }); box3({ x0: -270, x1: -190, y0: -56, y1: 0, z0: 410, z1: 470 }, { front: [110, 80, 54], top: [130, 96, 66], right: [90, 64, 44] }); bill(KX.lamp, -250, -56, 450); if (!o.phoneUp) bill(KX.phone, -215, -56, 430); });
  put(460, () => { sombraContacto(236, 264, 452, 468, { a: .5, r: 10, round: true }); bill(KX.plant, 250, 0, 460); }); put(300, () => { sombraContacto(329, 351, 294, 306, { a: .5, r: 8, round: true }); bill(KX.plant, 340, 0, 300, { k: .8 }); });
  /* mesita de centro con el aviso, los fideos y el mando */
  put(R.table.z0 + 20, () => { const T_ = R.table; sombraContacto(T_.x0, T_.x1, T_.z0, T_.z1, { a: .45, r: 12 }); box3({ x0: T_.x0, x1: T_.x1, y0: T_.top, y1: T_.top + 5, z0: T_.z0, z1: T_.z1 }, { front: [96, 66, 44], top: [120, 86, 56], left: [80, 54, 36], right: [80, 54, 36] }); for (const x of [T_.x0 + 4, T_.x1 - 10]) box3({ x0: x, x1: x + 6, y0: T_.top + 5, y1: 0, z0: T_.z0 + 4, z1: T_.z0 + 10 }, { front: [80, 54, 36] });
    if (CAM.y < T_.top) hplane(KX.letter, -50, -14, T_.z0 + 14, T_.z0 + 40, T_.top - .3, { n: 2 }); bill(KX.noodles, 30, T_.top, T_.z0 + 30); const r = PJ(-6, T_.top - 1, T_.z0 + 12), s = PS(T_.z0); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(r[0], r[1] - 2 * s, 12 * s, 3 * s); });
  /* la tele en primer plano, de espaldas */
  put(R.tv.z, () => { sombraContacto(R.tv.x - 70, R.tv.x + 70, R.tv.z - 30, R.tv.z + 30, { a: .5, r: 14 }); box3({ x0: R.tv.x - 70, x1: R.tv.x + 70, y0: -50, y1: 0, z0: R.tv.z - 30, z1: R.tv.z + 30 }, { front: [70, 50, 36], top: [90, 64, 46], left: [60, 42, 30], right: [60, 42, 30] }); bill(KX.tv, R.tv.x, -50, R.tv.z + 10); });
  /* la luz de la tele: azul, parpadea con lo que emite, ilumina el sofá */
  const k = o.tv ?? .8, s0 = PJ(R.tv.x * .4, -120, R.tv.z + 120); noxCircle(s0[0], s0[1] + 200 * PS(300), 520 * PS(300), .72 * k, .25); LGT(s0[0], s0[1] + 120 * PS(300), 460 * PS(300), o.tvCol || '140,180,255', .4 * k);
  ulCharco(R.tv.x + 120, 0, R.tv.z + 140, 200, o.tvCol || '140,180,255', .9 * k, .2);   // el charco azul de la tele en el suelo, hacia el sofá
  if (o.cast) o.cast(t);
}
/* ---------- insertos a pantalla completa ---------- */
/* pantalla de la tele: tubo con barrido de líneas, viñeta curva y el marco de la carcasa. show(g, w, h, t) pinta el programa */
function tvInsert(t, show, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(30,24,20)'; ctx.fillRect(0, 0, W, H);
  const sw = Math.round(W * .74), sh = Math.round(sw * .72), sx = Math.round((W - sw) / 2), sy = Math.round((H - sh) / 2 - H * .02);
  /* carcasa de madera y el bisel */
  ctx.fillStyle = 'rgb(84,58,40)'; ctx.fillRect(sx - W * .06, sy - H * .07, sw + W * .12, sh + H * .2); ctx.fillStyle = 'rgb(40,36,34)'; ctx.beginPath(); ctx.roundRect(sx - 14, sy - 14, sw + 28, sh + 28, 40); ctx.fill();
  if (!tvInsert.c || tvInsert.c.width !== sw) { tvInsert.c = mk(sw, sh); }
  const g = tvInsert.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, sw, sh); show(g, sw, sh, t);
  /* líneas de barrido, ruido y el brillo curvo del tubo */
  g.fillStyle = 'rgba(0,0,0,.22)'; for (let y = 0; y < sh; y += 3) g.fillRect(0, y, sw, 1);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${hsh(i, Math.floor(t * 24)) * .06})`; g.fillRect(hsh(i + 7, Math.floor(t * 24)) * sw, hsh(i + 3, Math.floor(t * 24)) * sh, 2, 2); }
  const vg = g.createRadialGradient(sw / 2, sh / 2, sh * .3, sw / 2, sh / 2, sw * .7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); g.fillStyle = vg; g.fillRect(0, 0, sw, sh);
  ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 34); ctx.clip(); ctx.drawImage(tvInsert.c, sx, sy); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.beginPath(); ctx.ellipse(sx + sw * .3, sy + sh * .2, sw * .3, sh * .12, -.3, 0, TAU); ctx.fill(); ctx.restore();
  /* mandos de la carcasa */
  ctx.fillStyle = 'rgb(200,190,170)'; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.arc(sx + sw + W * .03, sy + sh * (.3 + k * .3), H * .025, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(220,40,30)'; ctx.beginPath(); ctx.arc(sx + sw + W * .03, sy + sh * .85, H * .008, 0, TAU); ctx.fill();
  ctx.restore(); T0();
}
/* la película de miedo que ve Fermín: un pasillo, una puerta que se abre y ¡el susto! */
function showMovie(g, w, h, t, scare) {
  const p = Math.max(2, Math.round(h / 120));
  g.fillStyle = 'rgb(20,22,34)'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgb(40,44,60)'; g.beginPath(); g.moveTo(w * .3, h * .2); g.lineTo(w * .7, h * .2); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = 'rgb(14,14,20)'; g.fillRect(w * .44, h * .3, w * .12, h * .34); const da = clamp(scare.door);
  g.fillStyle = 'rgb(60,40,30)'; g.fillRect(w * .44, h * .3, w * .12 * (1 - da), h * .34);
  if (scare.flash > 0) { g.fillStyle = `rgba(255,255,255,${scare.flash})`; g.fillRect(0, 0, w, h); }
  if (scare.face > 0) { const k = scare.face, cx = w / 2, cy = h * .5, R = h * .45 * k; g.fillStyle = 'rgb(230,230,236)'; g.beginPath(); g.ellipse(cx, cy + R * .2, R * .8, R, 0, 0, TAU); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.ellipse(cx - R * .3, cy - R * .1, R * .16, R * .26, 0, 0, TAU); g.ellipse(cx + R * .3, cy - R * .1, R * .16, R * .26, 0, 0, TAU); g.ellipse(cx, cy + R * .45, R * .2, R * .32, 0, 0, TAU); g.fill(); }
  if (scare.title) { pxText(g, 'LA NOCHE DEL FLAN', Math.round(w / 2 - 17 * 3 * p), Math.round(h * .06), p, '#d33'); }
}
/* el anuncio: Severino presenta «Una noche, un millón» */
function showAd(g, w, h, t, a) {
  const p = Math.max(2, Math.round(h / 150)), q = Math.max(3, Math.round(h / 95));
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, 'rgb(60,10,40)'); bg.addColorStop(1, 'rgb(20,4,30)'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  for (let k = 0; k < 14; k++) { const ang = k / 14 * TAU + a * 1.6; g.fillStyle = k % 2 ? 'rgba(255,200,60,.12)' : 'rgba(255,80,140,.1)'; g.beginPath(); g.moveTo(w * .7, h * .55); g.lineTo(w * .7 + Math.cos(ang) * w, h * .55 + Math.sin(ang) * w); g.lineTo(w * .7 + Math.cos(ang + .22) * w, h * .55 + Math.sin(ang + .22) * w); g.fill(); }
  /* la mansión en silueta con sus ventanas */
  g.fillStyle = 'rgb(16,10,24)'; const mx = w * .55, my = h * .86, mw = w * .38; g.fillRect(mx, my - h * .22, mw, h * .22); g.fillRect(mx + mw * .42, my - h * .38, mw * .16, h * .16); g.beginPath(); g.moveTo(mx + mw * .42, my - h * .38); g.lineTo(mx + mw * .5, my - h * .48); g.lineTo(mx + mw * .58, my - h * .38); g.fill();
  for (let k = 0; k < 8; k++) { g.fillStyle = k === 3 ? 'rgb(255,220,140)' : 'rgb(70,60,90)'; g.fillRect(mx + mw * (.06 + k * .115), my - h * .17, mw * .05, h * .06); g.fillRect(mx + mw * (.06 + k * .115), my - h * .08, mw * .05, h * .05); }
  /* Severino en primer plano (pixel grande) */
  const c = elencoCanvas('severino', { happy: Math.floor(t * 3) % 2 === 0, card: a > .55 }), cell = Math.round(h / 52); g.imageSmoothingEnabled = false; g.drawImage(c, Math.round(w * .06), Math.round(h - c.height * cell - h * .04), c.width * cell, c.height * cell);
  /* letreros */
  const L1 = 'UNA NOCHE', L2 = 'UN MILLÓN', L3 = '1.000.000 ALMADÓLARES', L4 = 'LLAME YA · 555 0 ULLOA';
  if (a > .05) pxText(g, L1, Math.round(w * .4), Math.round(h * .08), q, '#ffe08a', { shake: Math.floor(t * 10) });
  if (a > .2) pxText(g, L2, Math.round(w * .4), Math.round(h * .08 + q * 13), q, '#ff7ab8', { shake: Math.floor(t * 10) + 3 });
  if (a > .45) pxText(g, L3, Math.round(w * .4), Math.round(h * .08 + q * 28), p, '#fff');
  if (a > .7 && Math.floor(t * 3) % 2 === 0) pxText(g, L4, Math.round(w * .4), Math.round(h * .08 + q * 28 + p * 16), p, '#9ff');
}
/* el aviso del casero, de cerca */
function letterInsert(t, a = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(70,50,36)'; ctx.fillRect(0, 0, W, H); woodGrain(ctx, 0, 0, W, H, [96, 66, 44], mulberry32(3), { gap: 6, knots: false });
  const pw = Math.round(H * .78), ph = Math.round(H * .96), px = Math.round(W / 2 - pw / 2), py = Math.round(H * .04 + (1 - a) * H * .3);
  ctx.translate(W / 2, H / 2); ctx.rotate(-.04); ctx.translate(-W / 2, -H / 2);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(px + 12, py + 14, pw, ph); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(px, py, pw, ph);
  const p = Math.max(2, Math.round(H / 250)), q = p * 2, x0 = px + p * 14;
  pxText(ctx, 'AVISO', x0, py + p * 10, q, '#222'); pxText(ctx, 'Calle Almagre 23, piso 4B', x0, py + p * 36, p, '#444'); pxText(ctx, 'Sr. Fermín Arrieta:', x0, py + p * 60, p, '#222');
  const lines = ['Le recordamos que debe', 'TRES (3) meses de alquiler.', 'Plazo: el viernes.', 'Si no paga, a la calle.', '', 'El casero, R. Benítez'];
  lines.forEach((s, i) => pxText(ctx, s, x0, py + p * (80 + i * 16), p, i === 1 ? '#a11' : '#333'));
  ctx.save(); ctx.translate(px + pw * .62, py + ph * .8); ctx.rotate(-.25); ctx.strokeStyle = 'rgba(200,30,30,.85)'; ctx.lineWidth = p * 2; ctx.strokeRect(-p * 34, -p * 13, p * 68, p * 26); pxText(ctx, 'IMPAGADO', -p * 30, -p * 8, p * 1.4, 'rgba(200,30,30,.9)'); ctx.restore();
  ctx.restore(); T0();
}
