/* =====================================================================
   ¡PROTESTO! · LA SALA DE PLENOS DEL AYUNTAMIENTO (decorado nuevo: hecha en tres días por los antiguos villanos, y se nota)
   La cámara no gira, así que la sala tiene dos lados, como un plano y su contraplano:
   · drawSalaPR(t, o): el lado del ESTRADO (la cámara mira desde la galería hacia la jueza). Planta en cm:
       - el estrado alto de la jueza (x −210…210, frente en z 1220, 150 de alto); Fiel de pie detrás, a 100 de altura (z 1330);
       - la mesa del secretario (Severino) a la derecha del estrado (x 300…520, z 1170) y Don Caudal de vitrina en el rincón (x 610, z 1080);
       - el estrado del testigo en el centro (x −70…70, frente en z 880, barandilla a 100; el testigo a 24 de altura en z 930);
       - la mesa de la defensa a la izquierda (x −640…−330, z 690…770) y la de la acusación a la derecha (x 330…640);
       - la barandilla con su portillo en z 520; delante, el público de espaldas en sombra (solo si la cámara está detrás);
       - tres ventanales altos en la pared izquierda (z 300…500, 650…850, 1000…1200): sol de mañana el primer día, lluvia el segundo
         (o.lluvia 0…1) y el sol que vuelve con el veredicto (o.sol 0…1);
       - al fondo: el escudo de Almagre, la Carta de Almagre enmarcada, el reloj y el cartel SALA DE PLENOS con la ele torcida.
   · drawGaleriaPR(t, o): el lado de la GALERÍA (la cámara mira desde el estrado hacia el público): cuatro filas de bancos
     (z 640, 790, 940, 1090; los de Dúplex, algo grises), la barandilla delante (z 520), la puerta doble del fondo (z 1300), el
     torniquete de Tarifa y los ventanales a la derecha. El público, sentado: el sprite detrás del respaldo.
   o.items(put, t), o.fx(t), o.lamps (0…1), o.publico (fn(put, t) para el público de espaldas del lado del estrado).
   ===================================================================== */
const SP = { X0: -720, X1: 720, ZF: -200, ZB: 1500, Y0: -560, WINS: [[300, 500], [650, 850], [1000, 1200]], WY: [-470, -140],
  JUEZ: { x0: -210, x1: 210, z0: 1220, z1: 1430, top: -150 }, FIEL: { x: 0, y: 100, z: 1330 }, SEC: { x0: 300, x1: 520, z0: 1170, z1: 1240, top: -82 }, SEV: { x: 410, z: 1290 },
  CAUDAL: { x: 610, z: 1080 }, TEST: { x0: -70, x1: 70, z0: 880, z1: 960, top: -72 }, TESTIGO: { x: 0, y: 24, z: 930 }, TESTIGO_Y: { botones: 14, lina: 48, rosa: 32 },
  DEF: { x0: -640, x1: -330, z0: 690, z1: 770, top: -64 }, FIS: { x0: 330, x1: 640, z0: 690, z1: 770, top: -64 }, TARIMA: 0, BAR: { z: 520, top: -96 },
  TEO: { x: -560, z: 650 }, VAL: { x: -420, z: 644 }, TRI: { x: 470, z: 650 }, CENTRO: { x: -130, z: 600 }, LAMPS: [[-260, 760], [260, 760]], LAMPY: -380 };
/* el lado de la galería (otra caja: z crece hacia la puerta de entrada) */
const GP = { X0: -720, X1: 720, ZF: 200, ZB: 1300, Y0: -560, WINS: [[600, 800], [900, 1100]], WY: [-470, -140], BAR: { z: 520, top: -96 }, FILAS: [640, 790, 940, 1090], DOOR: [-120, 120, -330],
  TORNI: { x: 330, z: 1230 } };
const SPX = {};
/* ---------- pintar (una vez) ---------- */
function salaPanelesPR(g, w, y0, h, c, seed) { const r = mulberry32(seed); g.fillStyle = cssc(c); g.fillRect(0, y0, w, h);
  for (let x = 0; x < w; x += 6) { g.fillStyle = cssc(shc(c, (r() - .5) * .12)); g.fillRect(x, y0, 6, h); }
  for (let x = 20; x < w - 60; x += 120) { g.fillStyle = 'rgba(40,22,12,.35)'; g.fillRect(x, y0 + 16, 100, h - 36); g.fillStyle = cssc(shc(c, .06)); g.fillRect(x + 5, y0 + 21, 90, h - 46); g.fillStyle = 'rgba(255,230,190,.18)'; g.fillRect(x + 5, y0 + 21, 90, 2); }
  g.fillStyle = 'rgba(40,22,12,.6)'; g.fillRect(0, y0, w, 5); g.fillStyle = cssc(shc(c, .22)); g.fillRect(0, y0 + 5, w, 3); g.fillStyle = 'rgba(30,16,8,.55)'; g.fillRect(0, y0 + h - 12, w, 12); }
function salaPaintPR() {
  const W_ = SP.X1 - SP.X0, D_ = SP.ZB - SP.ZF, H_ = -SP.Y0, X = x => x - SP.X0, Y = y => y - SP.Y0, WOOD = [120, 74, 42], CAL = [226, 214, 190];
  /* el suelo de tablas recién barnizado: brilla en franjas */
  SPX.floor = matWood(W_, D_, { seed: 2301, c: [150, 96, 54], plank: 22, d: .8 }); { const g = SPX.floor.g; for (let i = 0; i < 9; i++) { const x = 80 + i * 160 + Math.sin(i) * 30, gr = g.createLinearGradient(x - 40, 0, x + 40, 0); gr.addColorStop(0, 'rgba(255,240,210,0)'); gr.addColorStop(.5, 'rgba(255,240,210,.14)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(x - 40, 0, 80, D_); } }
  SPX.ceil = matPlaster(W_, D_, { seed: 2302, c: [214, 204, 182], d: .6 }); { const g = SPX.ceil.g; for (let z = 0; z < D_; z += 280) { g.fillStyle = 'rgba(80,60,40,.35)'; g.fillRect(0, z, W_, 18); } }
  /* la pared del fondo: friso de madera hasta 150, cal encima, moldura; el escudo de Almagre y la Carta enmarcada */
  SPX.back = matPlaster(W_, H_, { seed: 2303, c: CAL, d: .9 }); { const g = SPX.back.g; salaPanelesPR(g, W_, Y(-150), 150, WOOD, 31);
    g.fillStyle = 'rgba(90,60,30,.5)'; g.fillRect(0, Y(-520), W_, 10); g.fillStyle = 'rgba(255,240,210,.4)'; g.fillRect(0, Y(-510), W_, 3);
    /* el escudo: un óvalo granate con el almagre (la tierra roja), la torre del reloj y una gota */
    const ex = X(0), ey = Y(-380); g.fillStyle = 'rgb(176,140,70)'; g.beginPath(); g.ellipse(ex, ey, 62, 74, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,40,36)'; g.beginPath(); g.ellipse(ex, ey, 54, 66, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(196,96,64)'; g.fillRect(ex - 54, ey + 18, 108, 30); g.fillStyle = 'rgb(236,214,160)'; g.fillRect(ex - 10, ey - 40, 20, 58); g.beginPath(); g.moveTo(ex - 14, ey - 40); g.lineTo(ex, ey - 58); g.lineTo(ex + 14, ey - 40); g.fill();
    g.fillStyle = 'rgb(60,40,30)'; g.beginPath(); g.arc(ex, ey - 26, 6, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,180,230)'; g.beginPath(); g.moveTo(ex + 32, ey - 10); g.bezierCurveTo(ex + 42, ey + 4, ex + 40, ey + 12, ex + 32, ey + 12); g.bezierCurveTo(ex + 24, ey + 12, ex + 22, ey + 4, ex + 32, ey - 10); g.fill();
    g.fillStyle = 'rgb(236,214,160)'; g.font = '700 16px "Playfair Display", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALMAGRE', ex, ey + 33);
    /* la Carta de Almagre de 1887, enmarcada, a la izquierda */
    const cx0 = X(-470), cy0 = Y(-430); g.fillStyle = 'rgb(96,58,30)'; g.fillRect(cx0 - 8, cy0 - 8, 176, 216); g.fillStyle = 'rgb(240,228,196)'; g.fillRect(cx0, cy0, 160, 200);
    g.fillStyle = 'rgb(70,50,40)'; g.font = '700 15px "Playfair Display", Georgia, serif'; g.fillText('CARTA DE ALMAGRE', cx0 + 80, cy0 + 22); g.font = '11px "Playfair Display", Georgia, serif'; g.fillText('MDCCCLXXXVII', cx0 + 80, cy0 + 40);
    for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(70,50,40,.55)'; g.fillRect(cx0 + 16, cy0 + 56 + i * 11, 128 - (i % 4) * 14, 3); } g.fillStyle = 'rgb(160,30,30)'; g.beginPath(); g.arc(cx0 + 124, cy0 + 182, 9, 0, TAU); g.fill();
    /* la mancha de humedad de siempre y algún desconchón (tres días no dan para más) */
    for (const [x, y, r] of [[X(560), Y(-470), 50], [X(-640), Y(-240), 30]]) { const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(150,120,80,.25)'); rg.addColorStop(1, 'rgba(150,120,80,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
  /* la pared izquierda (con los huecos de los ventanales) y la derecha (la puerta del despacho y el retrato de Próspero) */
  SPX.left = matPlaster(D_, H_, { seed: 2304, c: shc(CAL, -.06), d: .8 }); salaPanelesPR(SPX.left.g, D_, -150 - SP.Y0, 150, WOOD, 32);
  SPX.right = matPlaster(D_, H_, { seed: 2305, c: shc(CAL, -.04), d: .8 }); { const g = SPX.right.g, Z = z => z - SP.ZF; salaPanelesPR(g, D_, Y(-150), 150, WOOD, 33);
    /* (la pared derecha va de z ZB a ZF: la textura empieza por el fondo) */ const U_ = z => SP.ZB - z;
    g.fillStyle = 'rgb(86,52,30)'; g.fillRect(U_(1420), Y(-320), 150, 320); g.fillStyle = 'rgb(110,70,40)'; g.fillRect(U_(1410), Y(-308), 130, 308); g.fillStyle = 'rgb(200,170,90)'; g.beginPath(); g.arc(U_(1300), Y(-150), 5, 0, TAU); g.fill();
    g.fillStyle = 'rgb(60,40,30)'; g.font = '13px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('DESPACHO', U_(1345), Y(-290));
    /* el retrato de Próspero, de cuerpo entero y con el sombrero de copa */ const px = U_(700), py = Y(-430); g.fillStyle = 'rgb(160,120,50)'; g.fillRect(px - 70, py - 10, 140, 190); g.fillStyle = 'rgb(54,62,58)'; g.fillRect(px - 60, py, 120, 170);
    g.fillStyle = 'rgb(236,206,120)'; g.beginPath(); g.ellipse(px, py + 100, 32, 44, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(30,26,30)'; g.fillRect(px - 22, py + 22, 44, 40); g.fillRect(px - 32, py + 58, 64, 6);
    g.fillStyle = 'rgb(240,228,200)'; g.font = '700 10px "Playfair Display", serif'; g.fillText('D. PRÓSPERO, ALCALDE', px, py + 162); }
  /* fuera de los ventanales: el cielo y los tejados de la plaza (de día y con lluvia) */
  for (const [k, sky, roof] of [['outD', [[150, 196, 232], [226, 236, 240]], [150, 92, 70]], ['outL', [[110, 120, 136], [168, 176, 186]], [100, 76, 70]]]) {
    const T = tex(1700, 900, .5), g = T.g, gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, cssc(sky[0])); gr.addColorStop(1, cssc(sky[1])); g.fillStyle = gr; g.fillRect(0, 0, 1700, 900);
    const r = mulberry32(k === 'outD' ? 7 : 8); for (let x = 0; x < 1700; x += 120 + r() * 120) { const h = 280 + r() * 260, w = 140 + r() * 140; g.fillStyle = cssc(shc(roof, (r() - .5) * .2)); g.fillRect(x, 900 - h, w, h); g.fillStyle = cssc(shc(roof, -.25)); g.beginPath(); g.moveTo(x - 10, 900 - h); g.lineTo(x + w / 2, 900 - h - 70); g.lineTo(x + w + 10, 900 - h); g.fill();
      g.fillStyle = k === 'outD' ? 'rgba(60,70,90,.55)' : 'rgba(40,46,60,.65)'; for (let wy = 900 - h + 40; wy < 860; wy += 70) for (let wx = x + 20; wx < x + w - 30; wx += 46) g.fillRect(wx, wy, 22, 34); }
    SPX[k] = T; }
  /* el frente del estrado de la jueza: paneles de madera oscura y el escudo pequeño */
  SPX.bench = matWood(420, 150, { seed: 2306, c: [96, 56, 30], plank: 150, d: 1 }); { const g = SPX.bench.g; for (let x = 14; x < 400; x += 136) { g.fillStyle = 'rgba(30,14,6,.45)'; g.fillRect(x, 18, 120, 112); g.fillStyle = 'rgba(255,220,170,.12)'; g.fillRect(x + 4, 22, 112, 2); }
    g.fillStyle = 'rgba(30,14,6,.7)'; g.fillRect(0, 0, 420, 8); g.fillStyle = 'rgb(176,140,70)'; g.beginPath(); g.ellipse(210, 74, 22, 27, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,40,36)'; g.beginPath(); g.ellipse(210, 74, 17, 22, 0, 0, TAU); g.fill(); }
  SPX.panel = matWood(320, 100, { seed: 2307, c: [110, 68, 38], plank: 100, d: 1 }); { const g = SPX.panel.g; for (let x = 10; x < 300; x += 100) { g.fillStyle = 'rgba(30,14,6,.4)'; g.fillRect(x, 14, 88, 74); } g.fillStyle = 'rgba(30,14,6,.7)'; g.fillRect(0, 0, 320, 6); }
  /* el lado de la galería: la pared de la entrada (puerta doble, el tablón y el reloj) y sus laterales */
  const GW = GP.X1 - GP.X0, GD = GP.ZB - GP.ZF, GX = x => x - GP.X0;
  SPX.gback = matPlaster(GW, H_, { seed: 2310, c: CAL, d: .9 }); { const g = SPX.gback.g; salaPanelesPR(g, GW, Y(-150), 150, WOOD, 41);
    g.fillStyle = 'rgba(90,60,30,.5)'; g.fillRect(0, Y(-520), GW, 10);
    const d0 = GX(GP.DOOR[0]), d1 = GX(GP.DOOR[1]); g.fillStyle = 'rgb(80,46,26)'; g.fillRect(d0 - 14, Y(GP.DOOR[2]) - 14, d1 - d0 + 28, -GP.DOOR[2] + 14); g.fillStyle = 'rgb(118,72,40)'; g.fillRect(d0, Y(GP.DOOR[2]), d1 - d0, -GP.DOOR[2]);
    g.fillStyle = 'rgba(30,14,6,.5)'; g.fillRect((d0 + d1) / 2 - 2, Y(GP.DOOR[2]), 4, -GP.DOOR[2]); for (const xx of [d0 + 20, (d0 + d1) / 2 + 20]) { g.fillStyle = 'rgba(30,14,6,.35)'; g.fillRect(xx, Y(-300), 80, 120); g.fillRect(xx, Y(-150), 80, 120); }
    g.fillStyle = 'rgb(200,170,90)'; g.fillRect((d0 + d1) / 2 - 14, Y(-160), 8, 4); g.fillRect((d0 + d1) / 2 + 6, Y(-160), 8, 4);
    g.fillStyle = 'rgb(240,228,196)'; g.font = '700 18px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SALIDA', (d0 + d1) / 2, Y(-360));
    /* el tablón: ORDEN DEL DÍA */ const bx = GX(-470), by = Y(-400); g.fillStyle = 'rgb(150,110,70)'; g.fillRect(bx - 80, by - 60, 160, 130); g.fillStyle = 'rgb(246,240,224)'; g.fillRect(bx - 60, by - 44, 120, 96); g.fillStyle = 'rgb(60,50,40)'; g.font = '700 13px "Bebas Neue", sans-serif'; g.fillText('ORDEN DEL DÍA', bx, by - 30);
    g.font = '11px "Space Mono", monospace'; g.fillText('1. JUICIO', bx, by - 8); g.fillText('2. MERIENDA', bx, by + 10); g.fillStyle = 'rgb(200,40,40)'; g.beginPath(); g.arc(bx, by - 52, 4, 0, TAU); g.fill(); }
  SPX.gside = matPlaster(GD, H_, { seed: 2311, c: shc(CAL, -.05), d: .8 }); salaPanelesPR(SPX.gside.g, GD, Y(-150), 150, WOOD, 42);
  SPX.gfloor = matWood(GW, GD, { seed: 2312, c: [150, 96, 54], plank: 22, d: .8 }); SPX.gceil = matPlaster(GW, GD, { seed: 2313, c: [214, 204, 182], d: .6 });
  for (const [T, k] of [[SPX.back, .12], [SPX.left, .22], [SPX.right, .16], [SPX.floor, .14], [SPX.ceil, .3], [SPX.gback, .14], [SPX.gside, .2], [SPX.gfloor, .14], [SPX.gceil, .3]]) texShade(T, [70, 60, 90], k);
}
/* ---------- utilería de la sala ---------- */
/* una mesa con faldón (las de defensa y acusación, la del secretario): tablero, faldón al frente y los papeles encima */
function mesaPR(M, o = {}) { box3({ x0: M.x0, x1: M.x1, y0: M.top, y1: M.top + 6, z0: M.z0, z1: M.z1 }, { front: [92, 56, 30], top: [130, 84, 46], left: [76, 44, 24], right: [76, 44, 24] });
  vplane(SPX.panel, [M.x0, M.z0], [M.x1, M.z0], M.top + 6, 0, { u1: Math.min(1, (M.x1 - M.x0) / 320) });
  if (o.papeles !== false) for (let i = 0; i < (o.n ?? 3); i++) { const x = lerp(M.x0 + 40, M.x1 - 40, (i + .5) / (o.n ?? 3)), z = (M.z0 + M.z1) / 2 + (i % 2 ? 6 : -4); const P = poly3([[x - 16, M.top - .4, z + 11], [x + 16, M.top - .4, z + 11], [x + 16, M.top - .4, z - 11], [x - 16, M.top - .4, z - 11]]); if (P) { ctx.fillStyle = 'rgb(240,236,224)'; ctx.fill(P); } }
  if (o.after) o.after(); }
/* el estrado de la jueza: el frente de paneles, el tablero y la tarima de detrás */
function estradoPR() { const J = SP.JUEZ; box3({ x0: J.x0 - 10, x1: J.x1 + 10, y0: J.top - 10, y1: J.top, z0: J.z0 - 12, z1: J.z1 }, { front: [70, 40, 22], top: [110, 70, 40], left: [60, 34, 18], right: [60, 34, 18] });
  vplane(SPX.bench, [J.x0, J.z0], [J.x1, J.z0], J.top, 0); box3({ x0: J.x0, x1: J.x1, y0: J.top, y1: 0, z0: J.z0, z1: J.z1 }, { left: [70, 42, 24], right: [70, 42, 24] }); }
/* el estrado del testigo: barandilla torneada de madera con su pasamanos */
function testigoPR() { const T = SP.TEST; box3({ x0: T.x0 - 6, x1: T.x1 + 6, y0: T.top - 6, y1: T.top, z0: T.z0 - 4, z1: T.z1 }, { front: [90, 54, 30], top: [128, 82, 44], left: [76, 44, 24], right: [76, 44, 24] });
  for (let x = T.x0; x <= T.x1 + .1; x += 20) cil3([x, T.top, T.z0], [x, -24, T.z0], 3.4, [120, 76, 42]); box3({ x0: T.x0 - 4, x1: T.x1 + 4, y0: -24, y1: 0, z0: T.z0 - 2, z1: T.z1 }, { front: [86, 52, 28], left: [70, 40, 22], right: [70, 40, 22] }); }
/* la barandilla de la galería con su portillo (abre: 0…1) */
function barandillaPR(z, x0, x1, abre = 0, gap = [-60, 60]) { box3({ x0, x1: gap[0], y0: -100, y1: -94, z0: z - 5, z1: z + 5 }, { front: [110, 70, 38], top: [140, 92, 52] }); box3({ x0: gap[1], x1, y0: -100, y1: -94, z0: z - 5, z1: z + 5 }, { front: [110, 70, 38], top: [140, 92, 52] });
  for (let x = x0; x < x1; x += 24) if (x < gap[0] - 4 || x > gap[1] + 4) cil3([x, -94, z], [x, 0, z], 2.6, [120, 76, 42]);
  /* el portillo: gira sobre su bisagra */ const a = abre * 1.3, hx = gap[0], L = gap[1] - gap[0], ex = hx + Math.cos(a) * L, ez = z + Math.sin(a) * L; const P = poly3([[hx, -90, z], [ex, -90, ez], [ex, -20, ez], [hx, -20, z]]); if (P) { ctx.fillStyle = 'rgb(104,64,34)'; ctx.fill(P); } }
/* el cartel SALA DE PLENOS sobre el estrado, con la ele torcida que se mece un poco */
function cartelSalaPR(t, x, y, z, k = 1) { const s = PS(z) * k, p = PJ(x, y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.fillStyle = 'rgb(70,40,22)'; ctx.fillRect(-150 * s, -22 * s, 300 * s, 44 * s); ctx.fillStyle = 'rgb(200,166,90)'; ctx.fillRect(-146 * s, -18 * s, 292 * s, 36 * s);
  ctx.fillStyle = 'rgb(60,34,20)'; ctx.font = `700 ${26 * s}px "Playfair Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const txt = 'SALA DE PLENOS', w = ctx.measureText(txt).width; let xx = -w / 2;
  for (const ch of txt) { const cw = ctx.measureText(ch).width; ctx.save(); ctx.translate(xx + cw / 2, 1 * s); if (ch === 'L') { ctx.rotate(.32 + Math.sin(t * 1.3) * .02); ctx.translate(0, 3 * s); } ctx.fillText(ch, 0, 0); ctx.restore(); xx += cw; } ctx.restore(); }
/* el reloj de pared (h = hora decimal) */
function relojPR(x, y, z, h, k = 1) { const s = PS(z) * k, p = PJ(x, y, z), R = 34 * s; ctx.fillStyle = 'rgb(96,58,30)'; ctx.beginPath(); ctx.arc(p[0], p[1], R + 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,240,224)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(50,40,36)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillRect(p[0] + Math.sin(a) * R * .82 - s, p[1] - Math.cos(a) * R * .82 - s, 2 * s, 2 * s); }
  ctx.strokeStyle = 'rgb(40,30,28)'; ctx.lineCap = 'round'; for (const [a, l, w] of [[(h % 12) / 12 * TAU, .5, 3], [(h % 1) * TAU, .74, 2]]) { ctx.lineWidth = w * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(a) * R * l, p[1] - Math.cos(a) * R * l); ctx.stroke(); } ctx.lineCap = 'butt'; }
/* la lámpara colgante de tulipas (on 0…1) */
function lamparaPR(x, y, z, on) { const top = PJ(x, SP.Y0, z), c = PJ(x, y, z), s = PS(z); ctx.strokeStyle = 'rgb(40,32,28)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(150,116,60)'; ctx.fillRect(c[0] - 60 * s, c[1] - 2 * s, 120 * s, 4 * s); for (const dx of [-56, -20, 20, 56]) { const q = [c[0] + dx * s, c[1] + 6 * s]; ctx.fillStyle = on > .05 ? `rgba(255,236,190,${.6 + .4 * on})` : 'rgb(200,196,180)'; ctx.beginPath(); ctx.moveTo(q[0] - 9 * s, q[1] + 10 * s); ctx.quadraticCurveTo(q[0], q[1] - 6 * s, q[0] + 9 * s, q[1] + 10 * s); ctx.closePath(); ctx.fill();
    if (on > .05) LGT(q[0], q[1] + 8 * s, 80 * s / Math.max(1, CAM.zoom * .7), '255,220,160', .22 * on); } }
/* gotas de lluvia que bajan por los cristales (en el plano de la ventana: x fijo, de z0 a z1) */
function lluviaCristalPR(t, x, z0, z1, y0, y1, k) { if (k < .02) return; for (let i = 0; i < 40; i++) { const z = lerp(z0 + 6, z1 - 6, hsh(i, 1)), sp = .3 + hsh(i, 2) * .5, u = (t * sp + hsh(i, 3)) % 1, y = lerp(y0, y1, u), a = PJ(x, y, z), b = PJ(x, y - 18 - hsh(i, 4) * 26, z);
    ctx.strokeStyle = `rgba(220,232,246,${.35 * k})`; ctx.lineWidth = Math.max(.6 / U, 1.3 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* los ventanales de una pared x = xw (lado: -1 izquierda, 1 derecha): fuera, el cristal, el marco y los parteluces */
function ventanalesPR(t, xw, wins, wy, o) { const out = o.lluvia > .5 ? SPX.outL : SPX.outD, xo = xw - Math.sign(-xw) * 0 + (xw < 0 ? -240 : 240);
  for (const [z0, z1] of wins) { vplane(out, [xo, z0 - 120], [xo, z1 + 120], wy[0] - 160, wy[1] + 80, { strips: true, n: 6 });
    const P = poly3([[xw, wy[0], z0], [xw, wy[0], z1], [xw, wy[1], z1], [xw, wy[1], z0]]); if (P) { ctx.fillStyle = o.lluvia > .5 ? 'rgba(150,164,180,.35)' : 'rgba(220,236,250,.18)'; ctx.fill(P); }
    lluviaCristalPR(t, xw, z0, z1, wy[0], wy[1], o.lluvia);
    holeReveal('x', xw, z0, z1, wy[0], wy[1], xw < 0 ? -24 : 24, [196, 186, 166]);
    for (let k = 1; k < 3; k++) { const z = lerp(z0, z1, k / 3), a = PJ(xw, wy[0], z), b = PJ(xw, wy[1], z); ctx.strokeStyle = 'rgb(236,230,216)'; ctx.lineWidth = Math.max(1, 5 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (const y of [lerp(wy[0], wy[1], .33), lerp(wy[0], wy[1], .66)]) { const a = PJ(xw, y, z0), b = PJ(xw, y, z1); ctx.strokeStyle = 'rgb(236,230,216)'; ctx.lineWidth = Math.max(1, 4 * PS((z0 + z1) / 2)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
/* los oclusores del sol: parteluces, travesaños y los machones entre ventanales */
function salaOccPR(xw, wins, wy) { const o = [], Q = (za, zb, ya, yb, a = .95) => o.push({ pts: [[xw, ya, za], [xw, ya, zb], [xw, yb, zb], [xw, yb, za]], a });
  wins.forEach(([z0, z1]) => { for (let k = 1; k < 3; k++) { const z = lerp(z0, z1, k / 3); Q(z - 2.5, z + 2.5, wy[0], wy[1], .9); } for (const f of [.33, .66]) { const y = lerp(wy[0], wy[1], f); Q(z0, z1, y - 2, y + 2, .9); } });
  for (let k = 0; k < wins.length - 1; k++) Q(wins[k][1], wins[k + 1][0], wy[0], wy[1]); return o; }
function salaSolPR(xw, wins, wy, o) { const sol = o.sol ?? 1, izq = xw < 0; SOL.win = { x: xw, z0: wins[0][0], z1: wins[wins.length - 1][1], y0: wy[0], y1: wy[1] }; SOL.n = 1; SOL.open = 1; SOL.gapTop = 0; SOL.dyn = []; SOL.ambA = .18; SOL.amb = [90, 80, 120];
  SOL.dir = [izq ? 1 : -1, .55, izq ? .28 : -.28]; SOL.col = [255, 214, 150]; SOL.k = 1.25 * sol; SOL.shaft = .11 * sol; SOL.on = sol > .01 ? 1 : 0; SOL.d = null; solNorm(); }
/* el público de espaldas en primer plano (siluetas: cabezas, sombreros, una gorra de chef), solo con la cámara detrás de la barandilla */
const ESPALDAS_PR = Array.from({ length: 11 }, (_, i) => ({ x: -620 + i * 124 + (hsh(i, 1) - .5) * 40, z: 330 + (i % 2) * 70, h: 92 + hsh(i, 2) * 34, w: 15 + hsh(i, 3) * 7, kind: Math.floor(hsh(i, 4) * 5) }));
function espaldasPR(put_, t, k = 1) { for (const E of ESPALDAS_PR) { if (E.z - CAM.z < 80) continue; put_(E.z, () => { const p = PJ(E.x, -E.h, E.z), s = PS(E.z), bob = Math.sin(t * 1.3 + E.x) * 1.2 * s, w = E.w * s; ctx.fillStyle = `rgba(36,26,28,${.9 * k})`;
  ctx.beginPath(); ctx.ellipse(p[0], p[1] + bob, w, w * 1.08, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(p[0] - w * 2.4, p[1] + w * 3.4 + bob); ctx.quadraticCurveTo(p[0] - w * 2.2, p[1] + w * 1.2 + bob, p[0], p[1] + w * 1.1 + bob); ctx.quadraticCurveTo(p[0] + w * 2.2, p[1] + w * 1.2 + bob, p[0] + w * 2.4, p[1] + w * 3.4 + bob); ctx.lineTo(p[0] + w * 2.4, p[1] + w * 8 + bob); ctx.lineTo(p[0] - w * 2.4, p[1] + w * 8 + bob); ctx.fill();
  if (E.kind === 1) { ctx.fillRect(p[0] - w * 1.4, p[1] - w * .6 + bob, w * 2.8, 2.4 * s); ctx.fillRect(p[0] - w * .75, p[1] - w * 1.7 + bob, w * 1.5, w * 1.1); }
  if (E.kind === 2) { ctx.beginPath(); ctx.moveTo(p[0] - w * .9, p[1] - w * .5 + bob); ctx.lineTo(p[0] + w * .2, p[1] - w * 2.6 + bob); ctx.lineTo(p[0] + w * .9, p[1] - w * .5 + bob); ctx.fill(); }
  if (E.kind === 3) { ctx.beginPath(); ctx.ellipse(p[0] - w * .9, p[1] - w * .7 + bob, w * .45, w * .45, 0, 0, TAU); ctx.ellipse(p[0] + w * .9, p[1] - w * .7 + bob, w * .45, w * .45, 0, 0, TAU); ctx.fill(); } }); } }
/* ---------- el lado del estrado ---------- */
function drawSalaPR(t, o = {}) {
  const lamps = o.lamps ?? 1, lluvia = o.lluvia ?? 0, sol = o.sol ?? (lluvia > .5 ? 0 : 1);
  lightsBegin(); T0(); salaSolPR(SP.X0, SP.WINS, SP.WY, { sol });
  const occ = salaOccPR(SP.X0, SP.WINS, SP.WY), L = SP.LAMPS.map(([x, z]) => ({ x, y: SP.LAMPY + 14, z, r0: 10, rf: 260, col: [255, 226, 176], k: lamps * (lluvia > .5 ? 1 : .55), vol: .18, glow: 160 }));
  ventanalesPR(t, SP.X0, SP.WINS, SP.WY, { lluvia });
  hplane(SPX.ceil, SP.X0, SP.X1, SP.ZF, SP.ZB, SP.Y0); hplane(SPX.floor, SP.X0, SP.X1, SP.ZF, SP.ZB, 0);
  solOn({ id: 'floor', t: 'h', y: 0, x0: SP.X0, x1: SP.X1, z0: SP.ZF, z1: SP.ZB, occ });
  for (const l of L) conoLuz(l);
  vplane(SPX.back, [SP.X0, SP.ZB], [SP.X1, SP.ZB], SP.Y0, 0);
  wallHoles(SPX.left, [SP.X0, SP.ZF], [SP.X0, SP.ZB], SP.Y0, 0, SP.WINS.map(([z0, z1]) => [z0 - SP.ZF, z1 - SP.ZF, SP.WY[0], SP.WY[1]]));
  vplane(SPX.right, [SP.X1, SP.ZB], [SP.X1, SP.ZF], SP.Y0, 0); solOn({ id: 'right', t: 'vx', x: SP.X1, z0: SP.ZF, z1: SP.ZB, y0: SP.Y0, y1: 0, occ });
  cartelSalaPR(t, 0, -486, SP.ZB - 2); relojPR(470, -400, SP.ZB - 2, o.hour ?? 10);
  /* los muebles */
  put(SP.JUEZ.z0 - 1, () => estradoPR()); put(SP.SEC.z0, () => mesaPR(SP.SEC, { n: 2, after: () => { const p = PJ(SP.SEC.x1 - 30, SP.SEC.top - 6, SP.SEC.z0 + 30), s = PS(SP.SEC.z0); ctx.fillStyle = 'rgb(200,170,90)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,40,40)'; ctx.fillRect(p[0] - 2 * s, p[1] - 6 * s, 4 * s, 4 * s); } }));
  put(SP.TEST.z0 - 1, () => testigoPR());
  put(SP.DEF.z0, () => mesaPR(SP.DEF, { n: 3 })); put(SP.FIS.z0, () => mesaPR(SP.FIS, { n: 2, after: () => { if (o.carpeta !== false) { const p = PJ(SP.FIS.x0 + 70, SP.FIS.top - 1, SP.FIS.z0 + 30), s = PS(SP.FIS.z0); ctx.fillStyle = 'rgb(80,86,96)'; ctx.fillRect(p[0] - 22 * s, p[1] - 4 * s, 44 * s, 6 * s); } } }));
  if (SP.BAR.z - CAM.z > 260) put(SP.BAR.z, () => barandillaPR(SP.BAR.z, SP.X0 + 20, SP.X1 - 20, o.portillo ?? 0));
  for (const [x, z] of SP.LAMPS) put(z - 1, () => lamparaPR(x, SP.LAMPY, z, lamps));
  if (o.publico) o.publico(put, t); else if (o.espaldas && CAM.z < 0) espaldasPR(put, t);
  if (o.items) o.items(put, t);
  dustPut(dustAmbient(t, { x0: SP.X0 + 40, x1: 400, y0: SP.Y0 + 60, y1: -10, z0: 300, z1: SP.ZB - 40 }, 600, 23), { bands: [[0, 700], [700, 1100], [1100, 3000]], dim: .03, bright: sol, size: 1.3, dcol: [220, 210, 196] });
  flush();
  tint(lluvia > .5 ? '120,130,160' : '250,230,206', lluvia > .5 ? .22 : .08);
  solShafts(SP.ZB, SOL.shaft); for (const l of L) conoVol(l);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
/* ---------- el lado de la galería ---------- */
/* el banco de la galería visto de frente: el respaldo detrás (z + 18…24), el asiento a 42 y un faldón delante */
function bancoRespaldoPR(z, x0, x1, gris = 0) { const c = mixc([120, 76, 42], [150, 150, 150], gris); box3({ x0, x1, y0: -104, y1: -42, z0: z + 18, z1: z + 24 }, { front: shc(c, -.05), top: shc(c, .1) }); }
function bancoPR(z, x0, x1, gris = 0) { const c = mixc([120, 76, 42], [150, 150, 150], gris); box3({ x0, x1, y0: -44, y1: -38, z0: z - 22, z1: z + 18 }, { front: shc(c, -.1), top: c });
  box3({ x0: x0 + 6, x1: x1 - 6, y0: -38, y1: 0, z0: z - 18, z1: z + 14 }, { front: shc(c, -.3) }); }
function torniqueteGPR(t, x, z, giro = 0) { box3({ x0: x - 14, x1: x + 14, y0: -100, y1: 0, z0: z - 14, z1: z + 14 }, { front: [150, 150, 160], top: [190, 190, 200], left: [120, 120, 130], right: [120, 120, 130] });
  for (let k = 0; k < 3; k++) { const a = giro + k * TAU / 3, ex = x + Math.cos(a) * 60, ez = z + Math.sin(a) * 30; cil3([x, -80, z], [ex, -80, ez], 2.4, [200, 200, 210]); }
  const p = PJ(x, -112, z - 15), s = PS(z); ctx.fillStyle = 'rgb(250,240,214)'; ctx.fillRect(p[0] - 44 * s, p[1] - 10 * s, 88 * s, 20 * s); ctx.fillStyle = 'rgb(200,40,60)'; ctx.font = `${10 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('GRATIS · POR ESTA VEZ', p[0], p[1]); }
function drawGaleriaPR(t, o = {}) {
  const lamps = o.lamps ?? 1, lluvia = o.lluvia ?? 0, sol = o.sol ?? (lluvia > .5 ? 0 : 1);
  lightsBegin(); T0(); salaSolPR(GP.X1, GP.WINS, GP.WY, { sol });
  const occ = salaOccPR(GP.X1, GP.WINS, GP.WY), L = [[-260, 900], [260, 900]].map(([x, z]) => ({ x, y: SP.LAMPY + 14, z, r0: 10, rf: 260, col: [255, 226, 176], k: lamps * (lluvia > .5 ? 1 : .55), vol: .16, glow: 160 }));
  ventanalesPR(t, GP.X1, GP.WINS, GP.WY, { lluvia });
  hplane(SPX.gceil, GP.X0, GP.X1, GP.ZF, GP.ZB, GP.Y0); hplane(SPX.gfloor, GP.X0, GP.X1, GP.ZF, GP.ZB, 0); solOn({ id: 'floor', t: 'h', y: 0, x0: GP.X0, x1: GP.X1, z0: GP.ZF, z1: GP.ZB, occ });
  for (const l of L) conoLuz(l);
  vplane(SPX.gback, [GP.X0, GP.ZB], [GP.X1, GP.ZB], GP.Y0, 0);
  vplane(SPX.gside, [GP.X0, GP.ZF], [GP.X0, GP.ZB], GP.Y0, 0); solOn({ id: 'left', t: 'vx', x: GP.X0, z0: GP.ZF, z1: GP.ZB, y0: GP.Y0, y1: 0, occ });
  wallHoles(SPX.gside, [GP.X1, GP.ZB], [GP.X1, GP.ZF], GP.Y0, 0, GP.WINS.map(([z0, z1]) => [GP.ZB - z1, GP.ZB - z0, GP.WY[0], GP.WY[1]]));
  relojPR(-470, -470, GP.ZB - 2, o.hour ?? 10, .8);
  { let nb = 0; GP.FILAS.forEach((z, i) => { for (const [x0, x1] of [[-640, -80], [80, 640]]) { if (o.bancos != null && nb++ >= o.bancos) continue; const gr = i === 1 || (i === 3 && x0 > 0) ? .55 : 0, dy = o.bancoCae && nb === Math.ceil(o.bancos) ? o.bancoCae : 0;
    put(z + 24, () => bancoRespaldoPR(z, x0, x1, gr)); put(z - 20, () => bancoPR(z, x0, x1, gr)); } }); }
  if (o.torniquete !== false) put(GP.TORNI.z + 14, () => torniqueteGPR(t, GP.TORNI.x, GP.TORNI.z, o.giro ?? 0));
  for (const l of L) put(l.z - 1, () => lamparaPR(l.x, SP.LAMPY, l.z, lamps));
  if (o.items) o.items(put, t);
  dustPut(dustAmbient(t, { x0: -400, x1: GP.X1 - 40, y0: GP.Y0 + 60, y1: -10, z0: 400, z1: GP.ZB - 40 }, 500, 29), { bands: [[0, 800], [800, 3000]], dim: .03, bright: sol, size: 1.3, dcol: [220, 210, 196] });
  flush();
  tint(lluvia > .5 ? '120,130,160' : '250,230,206', lluvia > .5 ? .22 : .08);
  solShafts(GP.ZB, SOL.shaft); for (const l of L) conoVol(l);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
