/* =====================================================================
   MAPAS DE ALMAGRE · LA CASITA DE TITO POR DENTRO (la Ribera; zona compartida)
   Una sola habitación de madera: cocina, taller y dormitorio. La cámara entra por la puerta (z < 0) y mira hacia +z.
   Planta (cm; el suelo está en y 0):
     · paredes de tablas: la del fondo en z 700, las laterales en x ±320; techo a dos aguas (y −250 en los lados, −340 en la cumbrera);
     · la ventana del fondo (x −90…90, y −215…−95) da al río; a los lados, tres baldas por lado (x −305…−110 y 110…305; y −80, −145, −210)
       donde se van colocando los regalos;
     · el fogón de hierro a la izquierda (x −300…−190, z 320…460) con la olla y el tubo de la chimenea;
     · la mesa en el centro (x −110…110, z 380…500, tablero en y −72) y su silla; la alfombra redonda en (0, z 330);
     · la cama a la derecha (x 170…320, z 120…430) con la colcha de retales; el farol de aceite cuelga de la viga (0, y −230, z 420).
   drawCasita(t, o): o.gifts (0…42 regalos en las baldas, la mesa y el suelo), o.kinds (el tipo de cada regalo, en orden), o.hour (6…24, para la ventana), o.night (0…1; por
     defecto según la hora), o.storm (0…1 lluvia y relámpagos en la ventana), o.flash (0…1), o.lamp (farol 0…1), o.pot (la olla hierve 0…1),
     o.flood (0…1: el agua entra por las tablas y sube hasta y −45; los regalos flotan), o.knit (0…1 agujas y ovillo en la mesa),
     o.drip (gotera 0…1), o.items(put, t), o.fx(t).
   Personajes: en el suelo y 0, entre z 200 y 600; en la cama y 60 (x 240, z 280).
   Acabado (pasada de calidad): tablas pintadas una a una (veta, nudos, clavos) con la mugre de abajo y la sombra horneada de los rincones;
   zócalo y rincones en sombra; cada mueble con volumen y su sombra de contacto; la ventana con marco, alféizar, cortina y el reflejo del
   cristal; el farol con su cono y su charco; polvo en el haz de la ventana; lo de Tito colgado de las paredes (cazo, sartén, paño, la bufanda).
   ===================================================================== */
const CSI = { ZB: 700, X: 320, CEIL: -250, RIDGE: -340, WIN: { x0: -90, x1: 90, y0: -215, y1: -95 }, STOVE: { x0: -300, x1: -190, z0: 320, z1: 460 },
  TABLE: { x0: -110, x1: 110, z0: 380, z1: 500, y: -72 }, BED: { x0: 170, x1: 320, z0: 120, z1: 430 }, LAMP: { x: 0, y: -230, z: 420 } };
const CSIX = {};
function casitaPaint() {
  /* tablas de pared: cada una con su veta vertical, sus nudos, el canto en sombra y los clavos de los largueros; después, lo que le pasó a la pared
     (la sombra horneada de los rincones, la mugre que sube del suelo, alguna mancha). ao = [arriba, abajo, izquierda, derecha] */
  const boards = (seed, cols, w, h, ao) => { const T = tex(w, h, 1.2), g = T.g, r = mulberry32(seed), PW = 26;
    for (let x = 0; x < w; x += PW) { const c = shc(pick3(r, cols), (r() - .5) * .08);
      g.save(); g.translate(x + PW, 0); g.rotate(PI / 2); woodGrain(g, 0, 0, h, PW, c, r, { gap: 2.4, wave: 1.3, nk: 2, fq: .014 }); g.restore();
      g.fillStyle = 'rgba(70,46,30,.5)'; g.fillRect(x + PW - 1.2, 0, 1.2, h); g.fillStyle = 'rgba(255,250,236,.14)'; g.fillRect(x, 0, .8, h);
      for (const y of [30, h * .5, h - 30]) { g.fillStyle = 'rgba(60,48,40,.8)'; g.beginPath(); g.arc(x + PW / 2, y, 1.1, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(x + PW / 2 - .3, y - .3, .4, 0, TAU); g.fill(); } }
    texDesgaste(T, { seed, ao, aoA: .42, mugre: 44, mugreA: .35, mugreCol: [80, 64, 50], manchas: 4, manchaR: 50 }); wcTex(g, T.c.width, T.c.height, .25, .2); return T; };
  CSIX.wall = boards(601, [[226, 200, 160], [216, 188, 146], [232, 208, 170]], 640, 340, [30, 0, 44, 44]);
  CSIX.side = boards(602, [[206, 178, 138], [198, 168, 128]], 900, 250, [30, 0, 0, 54]);    // la pared izquierda: el rincón del fondo queda a la derecha de la textura
  CSIX.side2 = boards(607, [[206, 178, 138], [198, 168, 128]], 900, 250, [30, 0, 54, 0]);   // la derecha: al revés
  /* el suelo: tablas con rayones, la sombra horneada contra las paredes y el camino gastado de la puerta a la mesa, al fogón y a la cama */
  CSIX.floor = matWood(640, 900, { seed: 603, c: [150, 104, 70], plank: 18, scratch: 60 });
  { const T = CSIX.floor, g = T.g; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(226,200,160)'; for (const [x1, y1] of [[320, 250], [80, 300], [560, 420]]) for (let k = 0; k < 4; k++) { g.globalAlpha = .035; g.lineWidth = 80 - k * 16; g.beginPath(); g.moveTo(300, 900); g.quadraticCurveTo(300, 600, x1, y1); g.stroke(); } g.restore();
    texDesgaste(T, { seed: 4, ao: [46, 0, 40, 40], aoA: .45, manchas: 8, manchaR: 40 }); texShade(T, [80, 60, 50], .2); }
  CSIX.ceil = matWood(640, 900, { seed: 604, c: [120, 84, 58], plank: 30 }); texDesgaste(CSIX.ceil, { seed: 5, ao: [40, 0, 50, 50], aoA: .5 }); texShade(CSIX.ceil, [60, 40, 30], .35);
  /* el sobre de la mesa (madera clara con sus cercos de tazas), el hierro del fogón y la cortina de cuadros */
  CSIX.table = matWood(220, 120, { seed: 605, c: [176, 130, 88], plank: 22, scratch: 40 }); texDesgaste(CSIX.table, { seed: 6, ao: [6, 6, 6, 6], aoA: .3, manchas: 6, manchaR: 18 });
  { const T = CSIX.table, g = T.g, r = mulberry32(608); for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(110,60,30,${.2 + r() * .2})`; g.lineWidth = 1.5; g.beginPath(); g.arc(20 + r() * 180, 20 + r() * 80, 6 + r() * 3, 0, TAU); g.stroke(); } }
  CSIX.iron = matMetalPanel(110, 90, { seed: 606, c: [56, 54, 60], pw: 55, ph: 45, chips: 2 }); CSIX.ironTop = matMetalPanel(110, 140, { seed: 609, c: [50, 48, 54], pw: 110, ph: 70, chips: 1 });
  CSIX.cortina = matLinen(60, 140, { seed: 610, c: [226, 200, 170], folds: 8 }); { const g = CSIX.cortina.g; g.fillStyle = 'rgba(200,70,60,.55)'; for (let x = 4; x < 60; x += 12) g.fillRect(x, 0, 4, 140); for (let y = 4; y < 140; y += 12) g.fillRect(0, y, 60, 4); }
  /* el dibujo enmarcado de la pared: la casita junto al río */
  CSIX.cuadro = tex(50, 40, 2.4); { const g = CSIX.cuadro.g; g.fillStyle = 'rgb(246,240,226)'; g.fillRect(0, 0, 50, 40); g.fillStyle = 'rgb(150,190,226)'; g.fillRect(4, 4, 42, 16); g.fillStyle = 'rgb(120,160,80)'; g.fillRect(4, 20, 42, 16); g.fillStyle = 'rgb(90,130,160)'; g.fillRect(4, 29, 42, 7);
    g.fillStyle = 'rgb(150,172,182)'; g.fillRect(20, 14, 14, 10); g.fillStyle = 'rgb(150,92,70)'; g.beginPath(); g.moveTo(18, 14); g.lineTo(27, 7); g.lineTo(36, 14); g.closePath(); g.fill(); g.fillStyle = 'rgb(80,60,44)'; g.fillRect(22, 24, 2, 5); g.fillRect(30, 24, 2, 5);
    g.strokeStyle = 'rgb(110,76,50)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 47, 37); }
}
/* un regalo pequeño (en px del mundo): kind 0 tarro · 1 bufanda enrollada · 2 casita de pájaro · 3 farolillo plegado · 4 pan · 5 colcha doblada */
const CSI_KIND = [0, 1, 0, 2, 3, 4, 0, 1, 5, 2, 0, 4, 3, 1];
function casGift(kind, x, y, z, i) { const p = PJ(x, y, z), s = PS(z);
  if (kind === 0) { ctx.fillStyle = ['rgb(150,40,70)', 'rgb(200,60,60)', 'rgb(120,50,120)'][i % 3]; ctx.fillRect(p[0] - 7 * s, p[1] - 16 * s, 14 * s, 16 * s); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(p[0] - 5 * s, p[1] - 14 * s, 2 * s, 10 * s);
    ctx.fillStyle = 'rgb(250,240,220)'; ctx.fillRect(p[0] - 8 * s, p[1] - 20 * s, 16 * s, 4 * s); ctx.fillStyle = ['rgb(220,60,60)', 'rgb(80,130,200)'][i % 2]; ctx.fillRect(p[0] - 8 * s, p[1] - 20 * s, 16 * s, 2 * s); ctx.fillStyle = 'rgb(250,248,236)'; ctx.fillRect(p[0] - 5 * s, p[1] - 10 * s, 10 * s, 5 * s); }
  else if (kind === 1) { const c = ORI_LCOL[i % 6]; ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 12 * s, 8 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 6 * s, 5 * s, 0, 0, TAU); ctx.stroke(); }
  else if (kind === 2) oriBirdhouse(x, y, z, i, .6);
  else if (kind === 3) { const c = ORI_LCOL[(i + 2) % 6]; ctx.fillStyle = cssc(c); ctx.fillRect(p[0] - 9 * s, p[1] - 8 * s, 18 * s, 8 * s); ctx.strokeStyle = cssc(shc(c, -.3)); ctx.lineWidth = Math.max(.5, s); for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] - k * 2 * s); ctx.lineTo(p[0] + 9 * s, p[1] - k * 2 * s); ctx.stroke(); } }
  else if (kind === 4) { ctx.fillStyle = 'rgb(214,160,90)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 7 * s, 14 * s, 8 * s, 0, PI, TAU); ctx.fill(); ctx.fillRect(p[0] - 14 * s, p[1] - 7 * s, 28 * s, 7 * s); ctx.strokeStyle = 'rgb(160,110,60)'; ctx.lineWidth = Math.max(.5, 1.4 * s); for (const d of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(p[0] + d * s - 3 * s, p[1] - 12 * s); ctx.lineTo(p[0] + d * s + 3 * s, p[1] - 6 * s); ctx.stroke(); } }
  else { for (let k = 0; k < 3; k++) { ctx.fillStyle = cssc(ORI_LCOL[(i + k) % 6]); ctx.fillRect(p[0] - 14 * s, p[1] - (k + 1) * 5 * s, 28 * s, 5 * s); } ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(.5, s); ctx.strokeRect(p[0] - 14 * s, p[1] - 15 * s, 28 * s, 15 * s); }
}
/* dónde va el regalo número i: 30 en las baldas, 6 en la mesa, 6 en el suelo junto a la pared */
function casGiftPos(i) {
  if (i < 30) { const side = i < 15 ? -1 : 1, k = i % 15, row = Math.floor(k / 5), col = k % 5; return [side * (130 + col * 36), [-80, -145, -210][row], CSI.ZB - 14, true]; }
  if (i < 36) { const k = i - 30; return [CSI.TABLE.x0 + 26 + (k % 3) * 70, CSI.TABLE.y, 410 + Math.floor(k / 3) * 50, false]; }
  const k = i - 36; return [-150 + k * 40, 0, CSI.ZB - 40, false];
}
/* una sombra multiplicada (polígono 3D ya proyectado o relleno) */
function casMul(P, col) { if (!P) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = col; ctx.fill(P); ctx.restore(); }
/* la olla de hierro esmaltado sobre el fogón: cuerpo con volumen (cil3), borde, asas y la mermelada dentro */
function casOlla(x, y, z, r, hh) { const s = PS(z); cil3([x, y, z], [x, y - hh, z], r, [112, 114, 124], { shine: .7 }); const p = PJ(x, y - hh, z);
  ctx.fillStyle = 'rgb(130,132,142)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * s, r * .3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,40,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (r - 4) * s, (r - 4) * .3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(p[0] - r * .3 * s, p[1] - r * .08 * s, r * .3 * s, r * .07 * s, 0, 0, TAU); ctx.fill();
  for (const sd of [-1, 1]) { const a = PJ(x + sd * r, y - hh * .6, z), b = PJ(x + sd * (r + 10), y - hh * .6, z); ctx.strokeStyle = 'rgb(60,60,66)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
function drawCasita(t, o = {}) {
  lightsBegin(); T0();
  const h = o.hour ?? 12, L = typeof oriLight === 'function' ? oriLight(h, o.storm ?? 0) : { top: [120, 178, 228], bot: [214, 232, 240], night: 0 }, night = o.night ?? L.night, storm = clamp(o.storm ?? 0), lamp = clamp(o.lamp ?? (night > .5 ? 1 : 0));
  const fl = clamp(o.flood ?? 0), lvl = lerp(4, -45, sm(fl)), X = CSI.X, ZB = CSI.ZB, lampK = lamp * (.84 + .16 * parpadeo(t, 7, 'vela'));
  /* el techo a dos aguas, el suelo, las paredes */
  for (const sd of [-1, 1]) { const P = poly3([[0, CSI.RIDGE, ZB], [sd * X, CSI.CEIL, ZB], [sd * X, CSI.CEIL, -200], [0, CSI.RIDGE, -200]]); if (P) { ctx.save(); ctx.clip(P); hplane(CSIX.ceil, -X, X, -200, ZB, CSI.RIDGE + 40); ctx.restore(); ctx.fillStyle = `rgba(60,40,30,${sd < 0 ? .1 : .25})`; ctx.fill(P); } }
  hplane(CSIX.floor, -X, X, -200, ZB, 0);
  vplane(CSIX.side, [-X, -200], [-X, ZB], CSI.CEIL, 0); vplane(CSIX.side2 || CSIX.side, [X, ZB], [X, -200], CSI.CEIL, 0);
  ctx.save(); const BW = poly3([[-X, 0, ZB], [X, 0, ZB], [X, CSI.CEIL, ZB], [0, CSI.RIDGE, ZB], [-X, CSI.CEIL, ZB]]); if (BW) ctx.clip(BW); vplane(CSIX.wall, [-X, ZB], [X, ZB], CSI.RIDGE, 0); ctx.restore();
  /* el rincón donde cada pared toca el suelo y el zócalo de tabla que lo remata */
  for (const [a, b] of [[[-X, -200], [-X, ZB]], [[-X, ZB], [X, ZB]], [[X, ZB], [X, -200]]]) { rinconSombra(a, b, { h: 30, d: 28, a: .36 }); zocalo3D(a, b, { h: 9, d: 1.8, col: [112, 78, 52], sombra: false }); }
  /* las vigas: cabios con su cara de luz y su cara de sombra, y el tirante de la mitad (una viga de verdad) */
  for (const z of [140, 420, 680]) for (const sd of [-1, 1]) { const P = poly3([[sd * X, CSI.CEIL - 6, z - 6], [0, CSI.RIDGE - 6, z - 6], [0, CSI.RIDGE + 8, z - 6], [sd * X, CSI.CEIL + 8, z - 6]]); if (P) { ctx.fillStyle = 'rgb(96,66,44)'; ctx.fill(P); }
    const Q = poly3([[sd * X, CSI.CEIL + 8, z - 6], [0, CSI.RIDGE + 8, z - 6], [0, CSI.RIDGE + 8, z + 6], [sd * X, CSI.CEIL + 8, z + 6]]); if (Q) { ctx.fillStyle = 'rgb(70,48,32)'; ctx.fill(Q); } }
  box3({ x0: -X, x1: X, y0: -206, y1: -194, z0: 414, z1: 426 }, { front: [116, 80, 52], bottom: [72, 50, 34], top: [130, 92, 60] });
  /* la ventana del fondo: el río, la otra orilla, la lluvia y los relámpagos; el marco con su alféizar, la cortina de cuadros y el reflejo del cristal */
  { const Wn = CSI.WIN, a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB), w = b[0] - a[0], hh = b[1] - a[1], s = PS(ZB);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, hh); ctx.clip(); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(L.top)); g.addColorStop(.55, cssc(L.bot)); g.addColorStop(.56, cssc(mixc(L.bot, [60, 100, 110], .5))); g.addColorStop(1, cssc(mixc(L.top, [40, 70, 80], .5))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, hh);
    /* las colinas lejanas, la otra orilla con sus chopos y su reflejo tembloroso */
    ctx.fillStyle = cssc(mixc([130, 150, 170], [20, 26, 40], night)); ctx.beginPath(); ctx.moveTo(a[0], a[1] + hh * .5); for (let k = 0; k <= 8; k++) ctx.lineTo(a[0] + w * k / 8, a[1] + hh * (.42 - .06 * Math.sin(k * 1.3 + .4) - .03 * Math.sin(k * 2.7))); ctx.lineTo(b[0], a[1] + hh * .5); ctx.fill();
    ctx.fillStyle = cssc(mixc([90, 120, 70], [20, 26, 40], night)); ctx.fillRect(a[0], a[1] + hh * .5, w, hh * .06); for (let i = 0; i < 6; i++) { const x = a[0] + w * (.1 + i * .16), hw = w * .03; ctx.beginPath(); ctx.ellipse(x + hw / 2, a[1] + hh * .4, hw, hh * .12, 0, 0, TAU); ctx.fill(); ctx.fillRect(x, a[1] + hh * .28, hw, hh * .23); ctx.fillStyle = cssc(mixc([90, 120, 70], [20, 26, 40], night), .35); ctx.fillRect(x + Math.sin(t * 1.4 + i) * w * .01, a[1] + hh * .56, hw, hh * .18); ctx.fillStyle = cssc(mixc([90, 120, 70], [20, 26, 40], night)); }
    for (let i = 0; i < 7; i++) { const y = a[1] + hh * (.6 + .05 * i), xx = a[0] + ((hsh(i, 3) * w + t * 8 * s) % w); ctx.fillStyle = `rgba(255,255,250,${.18 * (1 - night * .6)})`; ctx.fillRect(xx, y, w * .08, Math.max(1, .6 * s)); }
    if (storm > .02) { ctx.strokeStyle = `rgba(210,220,240,${.5 * storm})`; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 40; i++) { const x = a[0] + ((hsh(i, 1) * w + t * 60) % w), y = a[1] + ((hsh(i, 2) * hh + t * 500) % hh); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 10); } ctx.stroke(); }
    if ((o.flash ?? 0) > .02) { ctx.fillStyle = `rgba(230,236,255,${o.flash})`; ctx.fillRect(a[0], a[1], w, hh); }
    ctx.restore();
    reflejoVidrio([[Wn.x0, Wn.y0, ZB - .5], [Wn.x1, Wn.y0, ZB - .5], [Wn.x1, Wn.y1, ZB - .5], [Wn.x0, Wn.y1, ZB - .5]], { sky: mixc([236, 240, 244], [40, 40, 60], night), band: .34, a: .55 });
    if (lamp > .02) { const q = PJ(22, -168, ZB - .5), gr = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 16 * s); gr.addColorStop(0, `rgba(255,220,160,${.35 * lampK})`); gr.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = gr; ctx.fillRect(q[0] - 16 * s, q[1] - 16 * s, 32 * s, 32 * s); }   // el farol reflejado en el cristal
    ctx.strokeStyle = 'rgb(240,232,214)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.strokeRect(a[0], a[1], w, hh); ctx.beginPath(); ctx.moveTo(a[0] + w / 2, a[1]); ctx.lineTo(a[0] + w / 2, b[1]); ctx.moveTo(a[0], a[1] + hh / 2); ctx.lineTo(b[0], a[1] + hh / 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,46,36,.4)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.strokeRect(a[0] + 3 * s, a[1] + 3 * s, w - 6 * s, hh - 6 * s);   // la sombra del marco en el cristal
    box3({ x0: Wn.x0 - 10, x1: Wn.x1 + 10, y0: Wn.y1 + 3, y1: Wn.y1 + 10, z0: ZB - 14, z1: ZB }, { front: [214, 204, 186], top: [236, 228, 210], left: [190, 180, 160], right: [190, 180, 160] });   // el alféizar
    rinconSombra([Wn.x0 - 10, ZB - .5], [Wn.x1 + 10, ZB - .5], { y: Wn.y1 + 10, h: 16, d: 0, a: .3 });
    if (CSIX.cortina) { cil3([Wn.x0 - 36, Wn.y0 - 14, ZB - 7], [Wn.x1 + 36, Wn.y0 - 14, ZB - 7], 1.3, [196, 150, 74], { shine: .9 }); vplane(CSIX.cortina, [Wn.x0 - 34, ZB - 6], [Wn.x0 + 8, ZB - 6], Wn.y0 - 12, Wn.y1 + 14); vplane(CSIX.cortina, [Wn.x1 - 2, ZB - 6], [Wn.x1 + 34, ZB - 6], Wn.y0 - 12, Wn.y1 + 14, { u0: .3 }); }   // la barra y las cortinas recogidas
    if (night < .5 && storm < .3) { const c = PJ(0, -150, ZB); LGT(c[0], c[1] + 60, 320 * PS(ZB), '255,236,200', .35 * (1 - night)); }
    if ((o.flash ?? 0) > .02) { const c = PJ(0, -150, ZB); LGT(c[0], c[1] + 80, 600 * PS(ZB), '220,230,255', .7 * o.flash); } }
  /* lo que cuelga de las paredes: el dibujo enmarcado y la bufanda roja en su percha (pared derecha, junto a la puerta); el cazo, la sartén y el paño (pared izquierda, sobre el fogón) */
  if (CSIX.cuadro) { quad3T(CSIX.cuadro, [X - 1, -190, 90], [X - 1, -190, 40], [X - 1, -150, 40], [X - 1, -150, 90], { nu: 1, nv: 1 }); casMul(poly3([[X - .6, -148, 42], [X - .6, -148, 92], [X - .6, -140, 92], [X - .6, -140, 42]]), 'rgba(60,46,40,.35)'); }
  { const z = 20, s = PS(z); if (z - CAM.z > 14) { cil3([X - 6, -168, z], [X - 1, -168, z], 2, [110, 76, 50]); const a = PJ(X - 6, -168, z); ctx.fillStyle = 'rgb(214,56,60)'; ctx.beginPath(); ctx.moveTo(a[0] - 7 * s, a[1]); ctx.lineTo(a[0] + 6 * s, a[1]); ctx.lineTo(a[0] + 9 * s, a[1] + 62 * s); ctx.lineTo(a[0] - 4 * s, a[1] + 66 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; for (const v of [.4, .62]) ctx.fillRect(a[0] - 6 * s, a[1] + 64 * s * v, 14 * s, 1.6 * s); for (let f = 0; f < 4; f++) ctx.fillStyle = 'rgb(214,56,60)', ctx.fillRect(a[0] - 4 * s + f * 3.4 * s, a[1] + 65 * s, 1.4 * s, 6 * s); } }
  for (let k = 0; k < 3; k++) { const z = 330 + k * 40, y = -150 - k * 6, s = PS(z); cil3([-X + 1, y, z], [-X + 6, y, z], 1.6, [150, 150, 160]); const a = PJ(-X + 5, y, z);
    if (k === 0) { ctx.strokeStyle = 'rgb(150,150,160)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + 1 * s, a[1] + 30 * s); ctx.stroke(); ctx.fillStyle = 'rgb(130,130,140)'; ctx.beginPath(); ctx.ellipse(a[0] + 2 * s, a[1] + 34 * s, 7 * s, 5 * s, 0, 0, TAU); ctx.fill(); }   // el cazo
    else if (k === 1) { ctx.fillStyle = 'rgb(50,48,54)'; ctx.beginPath(); ctx.ellipse(a[0] + 3 * s, a[1] + 26 * s, 12 * s, 11 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.ellipse(a[0] + 1 * s, a[1] + 23 * s, 6 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(70,66,72)'; ctx.fillRect(a[0] + 1.5 * s, a[1], 3 * s, 16 * s); }   // la sartén
    else { ctx.fillStyle = 'rgb(236,226,206)'; ctx.beginPath(); ctx.moveTo(a[0] - 6 * s, a[1]); ctx.lineTo(a[0] + 6 * s, a[1]); ctx.lineTo(a[0] + 8 * s, a[1] + 34 * s); ctx.lineTo(a[0] - 5 * s, a[1] + 36 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(80,130,200,.5)'; for (let v = 6; v < 34; v += 8) ctx.fillRect(a[0] - 5 * s, a[1] + v * s, 12 * s, 1.6 * s); } }   // el paño
  /* las baldas (tabla con canto, escuadras y la sombra que dejan en la pared) y los regalos */
  const n = Math.round(o.gifts ?? 0), items = [];
  for (const sd of [-1, 1]) for (const y of [-80, -145, -210]) put(ZB - 8, () => { const x0 = sd * 110, x1 = sd * 305, xm = Math.min(x0, x1), xM = Math.max(x0, x1);
    { const a = PJ(xm, y + 5, ZB - .5), b = PJ(xm, y + 22, ZB - .5), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(50,40,50,.45)'); g.addColorStop(1, 'rgba(50,40,50,0)'); casMul(poly3([[xm, y + 5, ZB - .5], [xM, y + 5, ZB - .5], [xM, y + 24, ZB - .5], [xm, y + 24, ZB - .5]]), g); }
    box3({ x0: xm, x1: xM, y0: y, y1: y + 5, z0: ZB - 22, z1: ZB }, { front: [130, 92, 62], top: [168, 124, 84], bottom: [92, 64, 44] });
    for (const bx of [xm + 20, xM - 20]) { const P = poly3([[bx - 2, y + 5, ZB - 20], [bx - 2, y + 5, ZB - 1], [bx - 2, y + 24, ZB - 1]]); if (P) { ctx.fillStyle = 'rgb(100,70,48)'; ctx.fill(P); } } });   // las escuadras
  for (let i = 0; i < n; i++) { const [x, y, z, shelf] = casGiftPos(i), kind = o.kinds ? o.kinds[i % o.kinds.length] : CSI_KIND[i % CSI_KIND.length], float = !shelf && fl > .05 && y > lvl, bob = float ? Math.sin(t * 2 + i) * 3 : 0, yy = float ? lvl + bob : y, xx = float ? x + Math.sin(t * .5 + i) * 30 * fl : x;
    put(z - (shelf ? 6 : 0), () => casGift(kind, xx, yy, z, i)); }
  /* el fogón de leña: hierro con remaches, la puerta del fuego, la placa con sus aros, el tubo de la chimenea, la olla y su vapor */
  put(CSI.STOVE.z0, () => { const S = CSI.STOVE, s = PS(S.z0), fire = clamp((o.pot ?? 0) + lamp * .3), fk = fire * (.8 + .2 * parpadeo(t, 3, 'vela'));
    sombraContacto(S.x0, S.x1, S.z0, S.z1, { y: 0, r: 20, a: .5 });
    box3({ x0: S.x0, x1: S.x1, y0: -90, y1: 0, z0: S.z0, z1: S.z1 }, { front: CSIX.iron || [52, 50, 56], top: CSIX.ironTop || [70, 66, 72], right: [40, 38, 44] });
    for (const [dx, dz] of [[6, 6], [S.x1 - S.x0 - 6, 6], [6, S.z1 - S.z0 - 6], [S.x1 - S.x0 - 6, S.z1 - S.z0 - 6]]) cil3([S.x0 + dx, 0, S.z0 + dz], [S.x0 + dx, -8, S.z0 + dz], 3, [40, 38, 44]);   // las patas
    { const d = poly3([[-286, -66, S.z0 - .5], [-204, -66, S.z0 - .5], [-204, -16, S.z0 - .5], [-286, -16, S.z0 - .5]]); if (d) { ctx.fillStyle = 'rgb(36,34,40)'; ctx.fill(d); ctx.strokeStyle = 'rgb(80,78,86)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(d); }
      const f = PJ(-245, -41, S.z0 - 1); ctx.fillStyle = `rgba(255,${110 + fk * 90 | 0},40,${.35 + .6 * fk})`; ctx.fillRect(f[0] - 30 * s, f[1] - 14 * s, 60 * s, 28 * s); if (fk > .05) { const g = ctx.createRadialGradient(f[0], f[1], 0, f[0], f[1], 30 * s); g.addColorStop(0, `rgba(255,230,150,${.8 * fk})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(f[0] - 30 * s, f[1] - 14 * s, 60 * s, 28 * s); }
      ctx.fillStyle = 'rgb(36,34,40)'; for (let k = 0; k < 4; k++) ctx.fillRect(f[0] - 30 * s, f[1] - 12 * s + k * 7 * s, 60 * s, 2.2 * s);   // la rejilla
      const hd = PJ(-212, -41, S.z0 - 3); ctx.fillStyle = 'rgb(196,150,74)'; ctx.fillRect(hd[0] - 2 * s, hd[1] - 8 * s, 4 * s, 16 * s);
      if (fire > .05) { LGT(f[0], f[1], 160 * s, '255,140,60', .5 * fk); conoLuz({ x: -245, y: -41, z: S.z0 - 2, r0: 20, rf: 90, yf: 0, col: [255, 150, 70], k: .5 * fk, vol: 0, glow: 40 }); } }
    for (const zz of [390, 440]) { const c = PJ(-245, -90.4, zz); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 2.5 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 30 * s, 30 * s * clamp((-90 - CAM.y) / Math.max(60, zz - CAM.z) * 1.1, .08, .6), 0, 0, TAU); ctx.stroke(); }   // los aros de la placa
    cil3([-245, -90, 440], [-245, CSI.CEIL - 10, 440], 8, [46, 44, 50], { shine: .7 }); cil3([-245, -126, 440], [-245, -134, 440], 11, [40, 38, 44]);   // el tubo y su abrazadera
    casOlla(-245, -90, 390, 32, 20);
    const pk = PJ(-245, -90, 390);
    if ((o.pot ?? 0) > .05) { ctx.fillStyle = 'rgba(255,200,220,.6)'; for (let k = 0; k < 5; k++) { const ph = (t * 2 + k / 5) % 1; ctx.beginPath(); ctx.arc(pk[0] + (hsh(k, 3) - .5) * 40 * s, pk[1] - 20 * s, 3 * s * (1 - ph), 0, TAU); ctx.fill(); }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let k = 0; k < 8; k++) { const ph = (t * .5 + k / 8) % 1, q = toPx([pk[0] + Math.sin(t * 2 + k) * 10 * s, pk[1] - 30 * s - ph * 140 * s]), r = (10 + ph * 26) * s * U, g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, `rgba(255,255,255,${.35 * o.pot * (1 - ph)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); } ctx.restore(); T0(); } });
  /* la alfombra, la mesa (con sus cuatro patas y su sombra) y lo que hay encima */
  put(600, () => { for (let k = 0; k < 5; k++) { const P = poly3(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU; return [Math.cos(a) * (150 - k * 26), -.5, 330 + Math.sin(a) * (90 - k * 16)]; })); if (P) { ctx.fillStyle = cssc(ORI_LCOL[(k + 1) % 6], .85); ctx.fill(P); if (k === 0) { ctx.strokeStyle = 'rgba(60,40,30,.25)'; ctx.lineWidth = 1; ctx.stroke(P); } } } });
  put(CSI.TABLE.z0, () => { const T = CSI.TABLE, legs = [[T.x0 + 8, T.z1 - 6], [T.x1 - 8, T.z1 - 6], [T.x0 + 8, T.z0 + 6], [T.x1 - 8, T.z0 + 6]];
    sombraContacto(T.x0, T.x1, T.z0, T.z1, { y: 0, r: 22, a: .42 });
    for (const [x, z] of legs.slice(0, 2)) cil3([x, T.y, z], [x, 0, z], 3.5, [104, 72, 48], { shine: .5 });
    box3({ x0: T.x0, x1: T.x1, y0: T.y - 6, y1: T.y, z0: T.z0, z1: T.z1 }, { front: [130, 90, 60], top: CSIX.table || [176, 130, 88], left: [120, 84, 56], right: [120, 84, 56] });
    { const e = poly3([[T.x0, T.y - 6, T.z0], [T.x1, T.y - 6, T.z0], [T.x1, T.y - 4.5, T.z0], [T.x0, T.y - 4.5, T.z0]]); if (e) { ctx.fillStyle = 'rgba(255,240,220,.3)'; ctx.fill(e); } }
    for (const [x, z] of legs.slice(2)) cil3([x, T.y, z], [x, 0, z], 3.5, [112, 78, 52], { shine: .5 });
    { const m = PJ(92, T.y, 470), s = PS(470); cil3([92, T.y, 470], [92, T.y - 12, 470], 6, [236, 230, 214], { shine: .8 }); ctx.fillStyle = 'rgb(120,80,50)'; ctx.beginPath(); ctx.ellipse(m[0], m[1] - 12 * s, 6 * s, 2 * s, 0, 0, TAU); ctx.fill(); }   // la taza
    if ((o.knit ?? 0) > .01) { const b = PJ(60, T.y, 440), s = PS(440); ctx.fillStyle = 'rgb(214,56,60)'; ctx.beginPath(); ctx.arc(b[0], b[1] - 10 * s, 11 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(b[0], b[1] - 10 * s, 6 * s, 0, 3); ctx.stroke(); } });
  /* la cama con la colcha de retales: cabecero con sus postes, el colchón, la colcha que cuelga por el lado, la almohada y su sombra */
  /* (la cama va a la lista por su fondo: quien está encima, y 60, se dibuja después) */
  put(CSI.BED.z1 - 1, () => { const B = CSI.BED; sombraContacto(B.x0, B.x1, B.z0, B.z1, { y: 0, r: 18, a: .46 });
    const hb = poly3([[B.x0 + 20, -95, B.z1], [B.x1, -95, B.z1], [B.x1, 0, B.z1], [B.x0 + 20, 0, B.z1]]); if (hb) { ctx.fillStyle = 'rgb(96,64,44)'; ctx.fill(hb); ctx.save(); ctx.clip(hb); ctx.strokeStyle = 'rgba(40,26,18,.4)'; ctx.lineWidth = Math.max(.8, 1.2 * PS(B.z1)); for (let k = 1; k < 5; k++) { const a = PJ(lerp(B.x0 + 20, B.x1, k / 5), -95, B.z1), b = PJ(lerp(B.x0 + 20, B.x1, k / 5), 0, B.z1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
    for (const px of [B.x0 + 24, B.x1 - 5]) { cil3([px, 0, B.z1 - 3], [px, -118, B.z1 - 3], 4.5, [110, 74, 50], { shine: .6 }); const p = PJ(px, -118, B.z1 - 3), s = PS(B.z1); ctx.fillStyle = 'rgb(124,86,58)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 4 * s, 6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,220,.35)'; ctx.beginPath(); ctx.arc(p[0] - 2 * s, p[1] - 6 * s, 2 * s, 0, TAU); ctx.fill(); }
    box3({ x0: B.x0, x1: B.x1, y0: -50, y1: 0, z0: B.z0, z1: B.z1 }, { front: [130, 90, 60], top: [240, 236, 226], left: [120, 84, 56] });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const P = poly3([[B.x0 + i * 37, -52, B.z0 + 40 + (j + 1) * 45], [B.x0 + (i + 1) * 37, -52, B.z0 + 40 + (j + 1) * 45], [B.x0 + (i + 1) * 37, -52, B.z0 + 40 + j * 45], [B.x0 + i * 37, -52, B.z0 + 40 + j * 45]]); if (P) { ctx.fillStyle = cssc(ORI_LCOL[(i + j * 2) % 6], .95); ctx.fill(P); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = Math.max(.6, 1.2 * PS(B.z0 + 40 + j * 45)); ctx.stroke(P); } }
    if (CAM.x < B.x0) for (let j = 0; j < 6; j++) for (let k = 0; k < 2; k++) { const P = poly3([[B.x0 - 1, -52 + k * 16, B.z0 + 40 + (j + 1) * 45], [B.x0 - 1, -52 + k * 16, B.z0 + 40 + j * 45], [B.x0 - 1, -36 + k * 16, B.z0 + 40 + j * 45], [B.x0 - 1, -36 + k * 16, B.z0 + 40 + (j + 1) * 45]]); if (P) { ctx.fillStyle = cssc(shc(ORI_LCOL[(j * 2 + k + 3) % 6], -.12), .95); ctx.fill(P); } }   // la colcha cuelga por el lado
    { const sh = poly3([[B.x0 + 10, -52.5, B.z1 - 8], [B.x1 - 10, -52.5, B.z1 - 8], [B.x1 - 10, -52.5, B.z1 - 66], [B.x0 + 10, -52.5, B.z1 - 66]]); casMul(sh, 'rgba(90,80,90,.35)'); }
    const pl = poly3([[B.x0 + 10, -62, B.z1 - 10], [B.x1 - 10, -62, B.z1 - 10], [B.x1 - 10, -62, B.z1 - 60], [B.x0 + 10, -62, B.z1 - 60]]); if (pl) { ctx.fillStyle = 'rgb(250,248,240)'; ctx.fill(pl); } const pf = poly3([[B.x0 + 10, -62, B.z1 - 60], [B.x1 - 10, -62, B.z1 - 60], [B.x1 - 10, -52, B.z1 - 60], [B.x0 + 10, -52, B.z1 - 60]]); if (pf) { ctx.fillStyle = 'rgb(226,222,212)'; ctx.fill(pf); } });
  /* la gotera: la gota que se hincha en la viga, cae y deja sus anillos */
  if ((o.drip ?? 0) > .01) put(300, () => goteraCae(t, 120, CSI.CEIL + 30, 0, 300, .9, 0, { col: [170, 214, 250] }));
  if (o.items) o.items(put, t);
  /* el agua que entra: láminas por profundidad (así tapa lo que está más lejos y no lo de delante) */
  if (fl > .01) for (let k = 0; k < 10; k++) { const za = lerp(-200, ZB, k / 10), zb = lerp(-200, ZB, (k + 1) / 10); put(za, () => { const P = poly3([[-X, lvl, zb], [X, lvl, zb], [X, lvl, za], [-X, lvl, za]]); if (!P) return; ctx.fillStyle = `rgba(84,104,100,${.7 + .2 * fl})`; ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(230,244,240,.6)'; ctx.lineWidth = 1.4; for (let i = 0; i < 10; i++) { const z = lerp(za, zb, hsh(i, k)), x = ((hsh(i, k + 5) * 800 + t * 60) % 800) - 400, p = PJ(x, lvl, z), q = PJ(x + 60, lvl, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore(); }); }
  if (fl > .01) put(ZB - 1, () => { ctx.strokeStyle = 'rgba(230,244,240,.8)'; ctx.lineWidth = 2; ctx.beginPath(); const a = PJ(-X, lvl, -100), b = PJ(-X, lvl, ZB), c = PJ(X, lvl, ZB), d = PJ(X, lvl, -100); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); });
  /* el farol de aceite colgado de la viga: el gancho, la caja, la llama que tiembla, su charco en el suelo (conoLuz) y, tras la lista, el cono en el aire */
  const LAMPL = { x: CSI.LAMP.x, y: CSI.LAMP.y + 30, z: CSI.LAMP.z, r0: 12, rf: 230, yf: 0, col: [255, 208, 140], k: .5 * lampK, vol: .1, glow: 60 };
  put(CSI.LAMP.z, () => { const p = PJ(CSI.LAMP.x, CSI.LAMP.y, CSI.LAMP.z), q = PJ(CSI.LAMP.x, -200, CSI.LAMP.z), s = PS(CSI.LAMP.z), sw = Math.sin(t * 1.4) * (2 + storm * 6) * s; ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0] + sw, p[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(60,56,50)'; ctx.beginPath(); ctx.arc(p[0] + sw, p[1] - 2 * s, 3 * s, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + sw - 9 * s, p[1], 18 * s, 4 * s);
    ctx.fillStyle = cssc(mixc([200, 190, 170], [255, 230, 160], lampK), .9); ctx.beginPath(); ctx.ellipse(p[0] + sw, p[1] + 16 * s, 10 * s, 13 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.ellipse(p[0] + sw - 4 * s, p[1] + 12 * s, 2.5 * s, 6 * s, 0, 0, TAU); ctx.fill();   // el brillo del cristal
    if (lamp > .02) { ctx.fillStyle = `rgba(255,250,220,${.9 * lampK})`; ctx.beginPath(); ctx.ellipse(p[0] + sw, p[1] + 18 * s, 2.6 * s, 5 * s, 0, 0, TAU); ctx.fill(); }   // la llama
    ctx.fillStyle = 'rgb(60,56,50)'; ctx.fillRect(p[0] + sw - 9 * s, p[1] + 28 * s, 18 * s, 4 * s); for (const dx of [-8, 8]) ctx.fillRect(p[0] + sw + dx * s - .8 * s, p[1] + 3 * s, 1.6 * s, 26 * s);   // los montantes de la caja
    if (lamp > .02) { LGT(p[0] + sw, p[1] + 16 * s, 520 * s, '255,200,130', .75 * lampK); LGF(p[0] + sw, p[1] + 16 * s, 40 * s, '255,240,200', .5 * lampK); conoLuz(LAMPL); } });
  flush();
  if (lamp > .02) conoVol(LAMPL);
  /* el sol que entra por la ventana del fondo: el haz con su polvo y la mancha en las tablas (de día y sin tormenta) */
  { const k = (1 - night) * (1 - storm) * (1 - fl), Wn = CSI.WIN; if (k > .02) luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [.22, .55, -1], y: 0, a: .2 * k, dust: 60, col: mixc([255, 230, 180], [255, 200, 140], clamp((h - 15) / 4)) }); }
  /* la luz: de noche todo se apaga salvo el farol; con tormenta, más fría */
  const dk = night * (1 - .35 * lamp); if (dk > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], storm > .3 ? [70, 80, 120] : [96, 90, 130], dk)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
  if ((o.flash ?? 0) > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(190,200,240,${.35 * o.flash})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
}
