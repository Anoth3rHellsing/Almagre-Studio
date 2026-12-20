/* =====================================================================
   SOLO LAS PUNTAS · LA CALLE LOS RIZOS (Cerro Navia, Santiago de Chile)
   Planta en cm (la cámara mira hacia +z, hacia las casas; detrás, al oriente, la cordillera):
     · la calzada de z 300 a 800 (y 0) y la vereda de z 820 a 1000; las fachadas de las casas, de un piso, en z 1000
     · la PELUQUERÍA NACK entre x 480 y 920 (puerta en x 700, el número NK_DIR.num sobre la puerta, el poste de barbero en x 790)
     · el paradero de la micro en x −500 (z 850), el letrero de la calle en la esquina (x 1080, z 850), postes de la luz con cables
   drawCalleCN(t, o): o.luz ('dia' | 'tarde'), o.door (0…1), o.cerrado, o.farol (0…1), o.items(put), o.fx(t)
   ===================================================================== */
const CALLE = { ZF: 1000, ZV: 820, SHOP: { x0: 480, x1: 920, door: 700, h: 300 }, PARADERO: -500, LETRERO: 1080, POSTES: [-1500, -260, 1300, 2500] };
const NP_CASAS = [[236, 196, 120], [214, 120, 96], [150, 190, 210], [240, 220, 170], [190, 160, 200], [170, 206, 160], [246, 238, 220], [230, 160, 120]];
function callePaintCN() {
  /* los muros de las casas: estuco pintado con su mugre (el polvo de la calle sube), los regueros que bajan del alero, manchas de humedad
     y el zócalo más oscuro que se pinta a brocha cada pocos años */
  NPX.paredes = NP_CASAS.map((c, i) => { const T = matPlaster(200, 200, { seed: 860 + i, c, cracks: 1 }); texShade(T, '120,110,100', .15);
    const g = T.g; g.fillStyle = cssc(shc(c, -.28), .85); g.fillRect(0, 186, 200, 14); g.fillStyle = cssc(shc(c, -.4), .5); g.fillRect(0, 186, 200, .8);
    return texDesgaste(T, { seed: 880 + i, ao: [14, 0, 0, 0], aoA: .35, mugre: 40, mugreA: .45, regueros: 7, regY: 0, manchas: 4, manchaR: 30, grano: .15 }); });
  NPX.vereda = matConcrete(1200, 400, { seed: 870 }); NPX.calzada = matAsphalt(1200, 500, { seed: 871 });
  const r = mulberry32(880); NPX.casasCN = [];
  for (let x = -2600; x < 2800; ) { let w = 260 + r() * 160; if (x >= CALLE.SHOP.x0 - 6 && x < CALLE.SHOP.x1 + 6) { x = CALLE.SHOP.x1 + 6; continue; } if (x < CALLE.SHOP.x0 && x + w > CALLE.SHOP.x0 - 6) w = CALLE.SHOP.x0 - 6 - x;
    NPX.casasCN.push({ x0: x, x1: x + w, h: 230 + r() * 80, c: Math.floor(r() * NP_CASAS.length), gate: r() < .6, win: 1 + Math.floor(r() * 2), roof: r() < .5 }); x += w + 6; }
}
/* una casa de un piso: muro, alero, ventana con reja, puerta o portón */
function npCasaCN(Cs, z, wins) { const { x0, x1, h } = Cs, y0 = -h; vplane(NPX.paredes[Cs.c], [x0, z], [x1, z], y0, 0);
  { const P = poly3([[x0, y0, z - .5], [x1, y0, z - .5], [x1, y0 + 50, z - .5], [x0, y0 + 50, z - .5]]); if (P) { const a = PJ(x0, y0, z), b = PJ(x0, y0 + 50, z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(40,30,40,.35)'); gr.addColorStop(1, 'rgba(40,30,40,0)'); ctx.fillStyle = gr; ctx.fill(P); } }   // la sombra del alero
  if (Cs.roof) { const P = poly3([[x0 - 10, y0, z - 2], [x1 + 10, y0, z - 2], [x1 - 30, y0 - 70, z + 60], [x0 + 30, y0 - 70, z + 60]]); if (P) { ctx.fillStyle = 'rgb(150,80,60)'; ctx.fill(P); } }
  else box3({ x0: x0 - 4, x1: x1 + 4, y0: y0 - 18, y1: y0, z0: z - 6, z1: z + 10 }, { front: NP_CASAS[Cs.c].map(v => v * .8) });
  const s = PS(z), wx = x0 + (x1 - x0) * .3, a = PJ(wx - 50, -200, z - 1), b = PJ(wx + 50, -100, z - 1); ctx.fillStyle = 'rgb(120,150,170)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(a[0] + 6 * s, a[1] + 6 * s, 8 * s, b[1] - a[1] - 12 * s);
  ctx.fillStyle = 'rgba(250,246,236,.85)'; ctx.fillRect(a[0] + 4 * s, a[1] + 4 * s, (b[0] - a[0]) * .28, b[1] - a[1] - 8 * s); ctx.fillStyle = 'rgba(214,200,180,.6)'; ctx.fillRect(a[0] + 4 * s + (b[0] - a[0]) * .2, a[1] + 4 * s, 2 * s, b[1] - a[1] - 8 * s);   // el visillo
  ctx.fillStyle = 'rgba(240,236,226,.9)'; ctx.fillRect(a[0] - 6 * s, b[1], b[0] - a[0] + 12 * s, 5 * s); ctx.fillStyle = 'rgba(30,26,34,.3)'; ctx.fillRect(a[0] - 6 * s, b[1] + 5 * s, b[0] - a[0] + 12 * s, 6 * s);   // el alféizar y su sombra
  if (wins) wins.push([a, b, s, Cs.x0]);
  ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 2.2 * s); for (let k = 1; k < 7; k++) { const xx = lerp(a[0], b[0], k / 7); ctx.beginPath(); ctx.moveTo(xx, a[1]); ctx.lineTo(xx, b[1]); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(a[0], (a[1] + b[1]) / 2); ctx.lineTo(b[0], (a[1] + b[1]) / 2); ctx.stroke();
  const dx = x0 + (x1 - x0) * .72, d0 = PJ(dx - 40, -200, z - 1), d1 = PJ(dx + 40, 0, z - 1); ctx.fillStyle = Cs.gate ? 'rgb(60,62,70)' : 'rgb(140,90,60)'; ctx.fillRect(d0[0], d0[1], d1[0] - d0[0], d1[1] - d0[1]);
  if (Cs.gate) { ctx.strokeStyle = 'rgb(110,112,120)'; for (let k = 1; k < 8; k++) { const xx = lerp(d0[0], d1[0], k / 8); ctx.beginPath(); ctx.moveTo(xx, d0[1]); ctx.lineTo(xx, d1[1]); ctx.stroke(); } } }
/* la micro: blanca con franja roja, ventanas y el letrero de recorrido */
function npMicro(t, x, z, o = {}) { const L = 1100, Hh = 300, y0 = -Hh - 30, s = PS(z), mov = o.mov ?? 0, bob = mov ? Math.sin(t * 20) * 2 : 0;
  box3({ x0: x - L / 2, x1: x + L / 2, y0: y0 + bob, y1: -30 + bob, z0: z - 120, z1: z + 120 }, { front: [246, 244, 240], top: [220, 218, 214] });
  const P = (dx, y) => PJ(x + dx, y + bob, z - 121), band = [P(-L / 2, -120), P(L / 2, -90)]; ctx.fillStyle = 'rgb(214,40,52)'; ctx.fillRect(band[0][0], band[0][1], band[1][0] - band[0][0], band[1][1] - band[0][1]);
  for (let k = 0; k < 8; k++) { const a = P(-L / 2 + 40 + k * 130, -290), b = P(-L / 2 + 150 + k * 130, -160); ctx.fillStyle = 'rgb(60,80,100)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(a[0] + 4 * s, a[1] + 4 * s, 6 * s, b[1] - a[1] - 8 * s); }
  { const a = P(-L / 2 + 30, -320), b = P(-L / 2 + 330, -296); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(255,190,60)'; ctx.font = `700 ${16 * s}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(NK_DIR.calle.toUpperCase(), a[0] + 6 * s, (a[1] + b[1]) / 2); }
  for (const dx of [-L / 2 + 170, L / 2 - 200]) { const c = PJ(x + dx, -30, z - 122), r = 46 * s, sp = mov * t * 14; ctx.fillStyle = 'rgb(26,24,28)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(160,160,170)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.arc(c[0], c[1], r * .45, sp, sp + 4); ctx.stroke(); } }
function drawCalleCN(t, o = {}) {
  lightsBegin(); T0(); const luz = o.luz || 'dia', T = NPX.vista[luz], ZF = CALLE.ZF;
  /* el cielo y la cordillera (la ciudad queda tapada por las casas) con paralaje */
  { const roof = toPx(PJ(CAM.x, -260, 2400)), sw = W * 1.6, sh = sw * T.h / T.w; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(T.c, W / 2 - sw / 2 - CAM.x * .04 * U, roof[1] - sh * T.hz, sw, sh); ctx.restore(); T0(); }
  hplane(NPX.calzada, -4000, 4000, 40, CALLE.ZV, 0); hplane(NPX.vereda, -3000, 3000, CALLE.ZV, ZF, 0);
  /* la acera: la sombra del bordillo en la calzada, manchas de aceite y una tapa de alcantarilla */
  for (const [x, z, rx] of [[-1800, 560, 70], [-300, 420, 50], [900, 640, 90], [2200, 480, 60]]) { const P = poly3(Array.from({ length: 12 }, (_, j) => { const an = j / 12 * TAU; return [x + Math.cos(an) * rx * (1 + .2 * Math.sin(j * 2.1 + x)), -.3, z + Math.sin(an) * rx * .45]; })); if (P) { ctx.fillStyle = 'rgba(30,28,36,.22)'; ctx.fill(P); } }
  { const P = poly3(Array.from({ length: 16 }, (_, j) => { const an = j / 16 * TAU; return [-950 + Math.cos(an) * 34, -.4, 700 + Math.sin(an) * 34]; })); if (P) { ctx.fillStyle = 'rgb(60,60,66)'; ctx.fill(P); ctx.strokeStyle = 'rgba(150,150,150,.5)'; ctx.lineWidth = 1; ctx.stroke(P); } }
  box3({ x0: -3000, x1: 3000, y0: -8, y1: 0, z0: CALLE.ZV - 6, z1: CALLE.ZV + 4 }, { front: [200, 196, 186], top: [216, 212, 204] });
  const npWins = [];
  for (const Cs of NPX.casasCN) npCasaCN(Cs, ZF, npWins);
  rinconSombra([-3000, ZF], [3000, ZF], { h: 24, d: 40, a: .3 });
  /* la peluquería: fachada rosa con franja blanca, toldo de rayas, letrero, escaparate, puerta con el número y el poste de barbero */
  { const S = CALLE.SHOP, y0 = -S.h, z = ZF; vplane(NPX.paredes[0], [S.x0, z], [S.x1, z], y0, 0, {}); { const P = poly3([[S.x0, y0, z - 1], [S.x1, y0, z - 1], [S.x1, 0, z - 1], [S.x0, 0, z - 1]]); if (P) { ctx.fillStyle = 'rgb(244,170,196)'; ctx.fill(P); const a = PJ(0, -60, z), b = PJ(0, 0, z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(120,80,90,0)'); gr.addColorStop(1, 'rgba(120,80,90,.28)'); ctx.fillStyle = gr; ctx.fill(P); } }
    box3({ x0: S.x0 - 10, x1: S.x1 + 10, y0: y0 - 50, y1: y0, z0: z - 10, z1: z + 6 }, { front: [250, 246, 236], bottom: [210, 200, 190] }); const s = PS(z);
    { const P = poly3([[S.x0, -270, z - 1.5], [S.x1, -270, z - 1.5], [S.x1, -170, z - 1.5], [S.x0, -170, z - 1.5]]); if (P) { const a = PJ(0, -270, z), b = PJ(0, -170, z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(90,40,60,.35)'); gr.addColorStop(1, 'rgba(90,40,60,0)'); ctx.fillStyle = gr; ctx.fill(P); } }   // la sombra del toldo
    { const p = PJ((S.x0 + S.x1) / 2, y0 - 24, z - 11); ctx.font = `${30 * s}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(220,60,110)'; ctx.fillText('Peluquería Nack', p[0], p[1]); }
    { const a = PJ(S.x0 + 30, -230, z - 1), b = PJ(S.door - 70, -40, z - 1); ctx.fillStyle = 'rgb(176,214,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(a[0] + 10 * s, a[1] + 8 * s, 6 * s, b[1] - a[1] - 16 * s);
      ctx.fillStyle = 'rgb(220,40,60)'; ctx.font = `${16 * s}px "Pacifico", cursive`; ctx.fillText('¿Corte o solo las puntas?', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 16 * s); ctx.font = `700 ${9 * s}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(40,30,44)'; ctx.fillText('CORTES · PERMANENTES · CONQUISTAS', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 16 * s); }
    { const u = clamp(o.door ?? 0), a = PJ(S.door - 50, -220, z - 1), b = PJ(S.door + 50, 0, z - 1); ctx.fillStyle = 'rgb(40,24,30)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(150,96,60)'; ctx.fillRect(a[0], a[1], (b[0] - a[0]) * (1 - u * .85), b[1] - a[1]);
      ctx.fillStyle = 'rgb(230,190,80)'; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * (1 - u * .85) - 10 * s, (a[1] + b[1]) / 2, 4 * s, 0, TAU); ctx.fill();
      if (u < .3) { ctx.fillStyle = 'rgba(255,250,240,.9)'; ctx.fillRect(a[0] + 14 * s, a[1] + 40 * s, 60 * s, 22 * s); ctx.fillStyle = 'rgb(220,40,60)'; ctx.font = `700 ${12 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText(o.cerrado ? 'CERRADO' : 'ABIERTO', a[0] + 44 * s, a[1] + 52 * s); }
      const n0 = PJ(S.door - 34, -258, z - 2), n1 = PJ(S.door + 34, -228, z - 2); ctx.fillStyle = 'rgb(30,60,120)'; ctx.fillRect(n0[0], n0[1], n1[0] - n0[0], n1[1] - n0[1]); ctx.fillStyle = 'rgb(250,250,250)'; ctx.font = `700 ${18 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(NK_DIR.num, (n0[0] + n1[0]) / 2, (n0[1] + n1[1]) / 2); }
    { const a = PJ(S.x0 + 20, -270, z - 2), b = PJ(S.x1 - 20, -270, z - 2), d = PJ(S.x1 - 20, -230, z - 70), c = PJ(S.x0 + 20, -230, z - 70), n = 12; for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(220,50,70)'; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)); ctx.lineTo(lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)); ctx.lineTo(lerp(c[0], d[0], (i + 1) / n), lerp(c[1], d[1], (i + 1) / n)); ctx.lineTo(lerp(c[0], d[0], i / n), lerp(c[1], d[1], i / n)); ctx.fill(); } }
    put(z - 12, () => npPoste(t, S.door + 90, 0, z - 12, 130)); }
  /* el paradero */
  put(850, () => { const x = CALLE.PARADERO; npLine3([x, 0, 850], [x, -300, 850], 6, 'rgb(90,96,104)'); const a = PJ(x - 60, -330, 850), b = PJ(x + 60, -290, 850), s = PS(850); ctx.fillStyle = 'rgb(20,80,150)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(255,255,255)'; ctx.font = `700 ${14 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PARADERO', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    box3({ x0: x + 20, x1: x + 260, y0: -230, y1: -214, z0: 860, z1: 960 }, { front: [120, 130, 140], bottom: [90, 96, 104] }); for (const dx of [30, 250]) npLine3([x + dx, 0, 950], [x + dx, -214, 950], 4, 'rgb(110,116,124)'); });
  /* el letrero de la calle, en la esquina */
  put(850, () => { const x = CALLE.LETRERO; npLine3([x, 0, 850], [x, -290, 850], 5, 'rgb(80,84,90)'); const a = PJ(x - 110, -320, 849), b = PJ(x + 110, -284, 849), s = PS(850); ctx.fillStyle = 'rgb(20,110,70)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(250,250,250)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.strokeRect(a[0] + 3 * s, a[1] + 3 * s, b[0] - a[0] - 6 * s, b[1] - a[1] - 6 * s);
    ctx.fillStyle = 'rgb(250,250,250)'; ctx.font = `700 ${17 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(NK_DIR.calle.toUpperCase(), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.font = `700 ${8 * s}px "Space Mono", monospace`; ctx.fillText(NK_DIR.comuna.toUpperCase(), (a[0] + b[0]) / 2, b[1] + 8 * s); });
  /* los postes de la luz, los cables y los faroles */
  for (const x of CALLE.POSTES) put(840, () => { npLine3([x, 0, 840], [x, -560, 840], 9, 'rgb(150,140,130)'); npLine3([x - 60, -520, 840], [x + 60, -520, 840], 6, 'rgb(130,120,110)'); npLine3([x, -440, 840], [x - 90, -450, 840], 4, 'rgb(90,90,96)');
    const c = PJ(x - 100, -444, 840), s = PS(840); ctx.fillStyle = (o.farol ?? 0) > .5 ? 'rgb(255,226,150)' : 'rgb(200,200,190)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 14 * s, 5 * s, 0, 0, TAU); ctx.fill(); if ((o.farol ?? 0) > .5) LGT(c[0], c[1] + 20 * s, 300 * s, '255,214,140', .55); });
  put(839, () => { for (const dy of [-520, -500]) for (let i = 0; i < CALLE.POSTES.length - 1; i++) { const x0 = CALLE.POSTES[i], x1 = CALLE.POSTES[i + 1]; let prev = null; for (let k = 0; k <= 16; k++) { const u = k / 16, p = PJ(lerp(x0, x1, u), dy + Math.sin(u * PI) * 50, 840); if (prev) { ctx.strokeStyle = 'rgba(40,40,46,.85)'; ctx.lineWidth = Math.max(1, 1.4 * PS(840)); ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); } prev = p; } } });
  /* dos árboles en la vereda */
  for (const x of [-1100, 1700]) put(880, () => { npLine3([x, 0, 880], [x, -170, 880], 14, 'rgb(110,80,56)'); const c = PJ(x, -240, 880), s = PS(880); for (let k = 0; k < 7; k++) { ctx.fillStyle = luz === 'tarde' ? `rgba(${90 + k * 8},${110 + k * 6},70,.95)` : `rgba(${70 + k * 8},${130 + k * 8},70,.95)`; ctx.beginPath(); ctx.arc(c[0] + Math.cos(k * 2.1) * 50 * s, c[1] + Math.sin(k * 2.1) * 30 * s, (60 - k * 3) * s, 0, TAU); ctx.fill(); } });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (luz === 'noche') { tint('30,36,80', .5);
    /* de noche las casas encienden alguna ventana (tras el visillo) */
    for (const [a, b, s, k] of npWins) { if (hsh(k, 17) > .55) continue; ctx.fillStyle = 'rgba(255,206,140,.85)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,236,190,.6)'; ctx.fillRect(a[0] + 4 * s, a[1] + 4 * s, (b[0] - a[0]) * .28, b[1] - a[1] - 8 * s);
      ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); for (let j = 1; j < 7; j++) { const xx = lerp(a[0], b[0], j / 7); ctx.moveTo(xx, a[1]); ctx.lineTo(xx, b[1]); } ctx.moveTo(a[0], (a[1] + b[1]) / 2); ctx.lineTo(b[0], (a[1] + b[1]) / 2); ctx.stroke(); LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]) * 1.6, '255,190,110', .4); } }
  if (luz === 'tarde') { tint('255,170,140', .16); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,170,190,.12)'); g.addColorStop(1, 'rgba(255,170,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
