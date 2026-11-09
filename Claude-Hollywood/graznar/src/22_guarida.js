/* =====================================================================
   LICENCIA PARA GRAZNAR · LA GUARIDA DE SINERGIA (dentro de la torre de la Isla Gris)
   Oficina diáfana gris a escala de sus habitantes (cajas de 63 cm): todo es bajito.
   Planta (cm): pared del fondo z = 1000 con ventanal al mar (x −760…760, y −320…−70) · paredes x ±800 · techo y −340
     · cubículos a la izquierda (x −700…−180, mamparas a z 560 y 760, de 75 cm) con becarios tecleando
     · el Rayo Sinergia en x 0…260 (z 880): base cilíndrica, bobinas y la antena parabólica que apunta al ventanal
     · la consola en x 330…520 (z 640…700, sobre y −55): la palanca «INVERTIR SINERGIA» y el botón «NO PULSAR»
     · la baldosa «NO PISAR» y la gelatina que cae del techo en x −300 (z 620) · la silla giratoria del Doctor en x 150 (z 560)
   Pasada de calidad (noviembre de 2026; la planta, las firmas y las opciones no cambian):
     · moqueta de losetas gris azulada (guMoqueta) con la veta alternada, el camino gastado de la puerta a la consola, el cerco de las
       ruedas de la silla del Doctor, manchas de café y la mugre contra las paredes; techo registrable de placas con la perfilería, una
       placa con mancha de gotera y otra mal puesta (guTecho); paredes de yeso beige con oclusión, roces a la altura de las sillas y
       la mugre de abajo, el cartel de EMPLEADO DEL MES (una caja gris) y el reloj de fichar en la pared derecha (GUX.wallR);
     · el ventanal con parteluces con volumen, el alféizar y su sombra, el reflejo del vidrio (un solo relleno) y el mar que brilla detrás (guBrillos);
     · fluorescentes empotrados con su difusor (guFluor), uno que parpadea; con el apagón (o.dark), apagados;
     · los cubículos con su perfil de aluminio y la sombra al pie; sombra de contacto bajo el rayo, la consola y la silla;
     · lo que cuenta quién trabaja aquí: la fotocopiadora del rincón, el dispensador de agua y un ficus de plástico gris.
   ===================================================================== */
const GU = { ZB: 1000, X0: -800, X1: 800, Y0: -340, ZF: 150, RAY: { x: 130, z: 880 }, CON: { x0: 330, x1: 520, z0: 640, z1: 700, top: -55 }, JEL: { x: -60, z: 520, w: 150, h: 130, d: 110 }, CHAIR: { x: 220, z: 640 }, TRO: [[560, 860, 'ivan'], [640, 870, 'anselmo'], [720, 860, 'mateo']] };
const GUX = {};
function paintGuView() {   /* lo que se ve por el ventanal: el mar al atardecer, el sol y las nubes alargadas */
  const T = tex(1520, 260, 1), g = T.g, gr = g.createLinearGradient(0, 0, 0, 260); gr.addColorStop(0, 'rgb(250,160,110)'); gr.addColorStop(.55, 'rgb(255,206,140)'); gr.addColorStop(.62, 'rgb(240,140,110)'); gr.addColorStop(.63, 'rgb(70,90,130)'); gr.addColorStop(1, 'rgb(30,46,80)'); g.fillStyle = gr; g.fillRect(0, 0, 1520, 260);
  g.fillStyle = 'rgba(255,240,200,.9)'; g.beginPath(); g.arc(1100, 150, 46, PI, 0); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,230,210,${.25 + hsh(i, 1) * .3})`; g.fillRect(hsh(i, 2) * 1400, 20 + hsh(i, 3) * 100, 120 + hsh(i, 4) * 260, 6 + hsh(i, 5) * 8); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,200,150,${.2 + hsh(i, 6) * .3})`; g.fillRect(1100 - 60 + hsh(i, 7) * 120 - (i % 3) * 20, 166 + i * 2.2, 30 + hsh(i, 8) * 70, 1.5); }
  return T;
}
function paintPoster(lines, c, seed) {
  const T = tex(120, 160, 3), g = T.g; g.fillStyle = cssc(c); g.fillRect(0, 0, 120, 160); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(8, 8, 104, 90);
  /* una foto de stock: dos cajas dándose la mano bajo un cielo gris */
  g.fillStyle = 'rgb(150,152,156)'; g.fillRect(14, 14, 92, 78); g.fillStyle = 'rgb(196,150,100)'; g.fillRect(28, 46, 22, 30); g.fillRect(70, 46, 22, 30); g.fillStyle = 'rgb(120,90,60)'; g.fillRect(48, 58, 24, 5);
  g.fillStyle = 'rgb(240,238,232)'; g.textAlign = 'center'; lines.forEach((s, i) => { g.font = `700 ${i ? 9 : 15}px "Bebas Neue", sans-serif`; g.fillText(s, 60, 116 + i * 16); });
  return T;
}
/* moqueta de losetas de oficina (50 cm, la veta de una a lo ancho y de la siguiente a lo largo), el camino gastado, el cerco de la silla,
   las manchas de café y la mugre contra las paredes (u = x − X0, v = ZB − z) */
function guMoqueta() {
  const w = GU.X1 - GU.X0, h = GU.ZB - GU.ZF, S = 50, T = tex(w, h, .9), g = T.g, r = mulberry32(511), base = [112, 116, 126], U_ = x => x - GU.X0, V = z => GU.ZB - z;
  for (let y = 0, j = 0; y < h; y += S, j++) for (let x = 0, i = 0; x < w; x += S, i++) { const c = shc(base, (r() - .5) * .07 + ((i + j) % 2 ? .025 : -.025)); g.fillStyle = cssc(c); g.fillRect(x, y, S, S);
    const horiz = (i + j) % 2; for (let k = 0; k < 9; k++) { g.fillStyle = `rgba(${r() < .5 ? '60,62,72' : '170,174,186'},${.08 + r() * .08})`; const q = 2 + r() * (S - 4); if (horiz) g.fillRect(x + 1, y + q, S - 2, .7); else g.fillRect(x + q, y + 1, .7, S - 2); } }
  g.strokeStyle = 'rgba(50,52,60,.45)'; g.lineWidth = .8; for (let x = 0; x <= w; x += S) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += S) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < w * h / 9; i++) { g.fillStyle = `rgba(${r() < .5 ? '50,52,60' : '190,194,206'},${r() * .14})`; g.fillRect(r() * w, r() * h, .8, .8); }
  /* el camino gastado: de la puerta de la izquierda (z 470) a la consola y al rayo; más claro y aplastado */
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgb(214,214,206)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .035; g.lineWidth = 120 * (1 - k * .16); g.beginPath(); g.moveTo(U_(-800), V(470)); g.quadraticCurveTo(U_(-100), V(470), U_(220), V(560)); g.lineTo(U_(420), V(640)); g.moveTo(U_(220), V(560)); g.lineTo(U_(130), V(820)); g.stroke(); } g.restore();
  /* el cerco de las ruedas de la silla del Doctor y la loseta más gastada */
  { const cx = U_(GU.CHAIR.x), cy = V(GU.CHAIR.z); g.strokeStyle = 'rgba(60,60,70,.22)'; for (let k = 0; k < 14; k++) { g.lineWidth = 1 + r() * 2; g.beginPath(); g.arc(cx + (r() - .5) * 20, cy + (r() - .5) * 20, 30 + r() * 26, r() * TAU, r() * TAU + 1.5); g.stroke(); } const rg = g.createRadialGradient(cx, cy, 0, cx, cy, 70); rg.addColorStop(0, 'rgba(200,200,196,.16)'); rg.addColorStop(1, 'rgba(200,200,196,0)'); g.fillStyle = rg; g.fillRect(cx - 70, cy - 70, 140, 140); }
  /* manchas de café: junto a los cubículos y bajo la consola */
  for (const [x, z] of [[-540, 640], [-300, 690], [-420, 840], [470, 610], [-60, 760]]) { const cx = U_(x), cy = V(z), rr = 5 + r() * 9; g.fillStyle = 'rgba(92,70,50,.28)'; g.beginPath(); g.ellipse(cx, cy, rr * 1.3, rr, r() * 3, 0, TAU); g.fill(); g.strokeStyle = 'rgba(80,58,40,.3)'; g.lineWidth = 1; g.stroke(); for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(cx + (r() - .5) * 30, cy + (r() - .5) * 20, 1 + r() * 2, 0, TAU); g.fill(); } }
  texDesgaste(T, { ao: [40, 0, 50, 50], aoA: .5, col: [40, 40, 56], manchas: 10, manchaCol: [90, 90, 96], manchaR: 70, seed: 52 });
  return texShade(T, [100, 96, 120], .16);
}
/* techo registrable: placas de 60 con su perfilería blanca, alguna amarilla, la mancha de una gotera y una placa mal puesta */
function guTecho() {
  const w = GU.X1 - GU.X0, h = GU.ZB - GU.ZF, S = 60, T = tex(w, h, .7), g = T.g, r = mulberry32(512), base = [190, 188, 182];
  for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) { const c = shc(r() < .08 ? [196, 186, 160] : base, (r() - .5) * .05); g.fillStyle = cssc(c); g.fillRect(x, y, S, S); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(110,106,100,${r() * .2})`; g.fillRect(x + r() * S, y + r() * S, .9, .9); } }
  g.fillStyle = 'rgb(214,214,210)'; for (let x = 0; x <= w; x += S) g.fillRect(x - 1.2, 0, 2.4, h); for (let y = 0; y <= h; y += S) g.fillRect(0, y - 1.2, w, 2.4);
  g.fillStyle = 'rgba(80,80,80,.25)'; for (let x = 0; x <= w; x += S) g.fillRect(x + 1.2, 0, .8, h); for (let y = 0; y <= h; y += S) g.fillRect(0, y + 1.2, w, .8);
  { const x = 7 * S, y = 6 * S, rg = g.createRadialGradient(x + 30, y + 30, 4, x + 30, y + 30, 40); rg.addColorStop(0, 'rgba(150,120,70,.4)'); rg.addColorStop(.85, 'rgba(150,120,70,.25)'); rg.addColorStop(.95, 'rgba(120,90,50,.4)'); rg.addColorStop(1, 'rgba(150,120,70,0)'); g.fillStyle = rg; g.fillRect(x - 12, y - 12, 84, 84); }
  { const x = 19 * S, y = 3 * S; g.fillStyle = 'rgb(40,40,44)'; g.fillRect(x + 2, y + 2, S - 4, 10); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 2, y + 12, S - 4, 6); }
  texDesgaste(T, { ao: [40, 0, 50, 50], aoA: .45, col: [60, 60, 76], seed: 53 });
  return texShade(T, [110, 104, 130], .22);
}
/* las paredes de la oficina: yeso beige con oclusión, la mugre de abajo y los roces a la altura de las sillas (todo bajito: cajas de 63 cm) */
function guPared(w, c, seed, ao) { const T = matPlaster(w, -GU.Y0, { seed, c, cracks: 1 }); return texDesgaste(T, { ao, aoA: .4, col: [60, 56, 70], mugre: 40, mugreA: .4, mugreCol: [120, 110, 96], rozaduras: { y: -GU.Y0 - 52, h: 16, n: w / 10 }, manchas: 5, manchaCol: [150, 140, 120], seed: seed + 9 }); }
function guaridaPaint() {
  GUX.view = paintGuView();
  GUX.floor = guMoqueta(); GUX.ceil = guTecho();
  GUX.wall = guPared(1600, [196, 188, 170], 503, [50, 20, 40, 40]); GUX.wallS = guPared(850, [180, 174, 158], 504, [50, 20, 0, 50]); GUX.wallR = guPared(850, [180, 174, 158], 506, [50, 20, 50, 0]);
  /* en la pared derecha (u = ZB − z): EMPLEADO DEL MES (una caja gris, la de siempre) y el reloj de fichar con sus fichas */
  { const g = GUX.wallR.g, u = z => GU.ZB - z, Y = y => y + 340; g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(u(930) + 3, Y(-236) + 4, 70, 84); g.fillStyle = 'rgb(120,96,60)'; g.fillRect(u(930), Y(-236), 70, 84); g.fillStyle = 'rgb(236,232,220)'; g.fillRect(u(930) + 5, Y(-231), 60, 74);
    g.fillStyle = 'rgb(150,150,154)'; g.fillRect(u(930) + 18, Y(-214), 34, 30); g.fillStyle = 'rgb(120,120,126)'; g.fillRect(u(930) + 18, Y(-214), 34, 5); g.fillStyle = 'rgb(60,60,64)'; g.font = '10px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('EMPLEADO DEL MES', u(930) + 35, Y(-220)); g.fillText('CAJA 4471 · OTRA VEZ', u(930) + 35, Y(-170));
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(u(860) + 3, Y(-190) + 4, 36, 50); g.fillStyle = 'rgb(140,140,136)'; g.fillRect(u(860), Y(-190), 36, 50); g.fillStyle = 'rgb(236,234,226)'; g.beginPath(); g.arc(u(860) + 18, Y(-176), 9, 0, TAU); g.fill(); g.strokeStyle = 'rgb(40,40,44)'; g.lineWidth = 1; g.beginPath(); g.moveTo(u(860) + 18, Y(-176)); g.lineTo(u(860) + 18, Y(-183)); g.moveTo(u(860) + 18, Y(-176)); g.lineTo(u(860) + 23, Y(-176)); g.stroke(); g.fillStyle = 'rgb(40,40,44)'; g.fillRect(u(860) + 8, Y(-160), 20, 3);
    for (let i = 0; i < 7; i++) { g.fillStyle = 'rgb(226,220,196)'; g.fillRect(u(816) + i * 5, Y(-196) + (i % 3) * 2, 4, 22); } g.fillStyle = 'rgb(110,110,112)'; g.fillRect(u(818), Y(-176), 38, 3); }
  for (const T of [GUX.wall, GUX.wallS, GUX.wallR]) texShade(T, [110, 104, 130], .14);
  GUX.part = matPlaster(520, 75, { seed: 505, c: [126, 130, 140], cracks: 0 });
  GUX.posters = [paintPoster(['LA DIVERSIÓN', 'NO ESCALA'], [70, 74, 84], 1), paintPoster(['SONREÍR', 'NO SUMA KPI'], [96, 90, 80], 2), paintPoster(['SINERGIA', 'TODO GRIS, TODO BIEN'], [60, 66, 72], 3)];
  GUX.logo = (() => { const S = spr([-200, -36, 200, 36], 3), g = S.g; g.fillStyle = 'rgb(214,200,170)'; g.font = '700 58px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A.', 0, 2); return S; })();
}
/* la gelatina de lima gigante: cubo translúcido que tiembla (wob) con burbujas; drop = cuánto ha caído (0 arriba, 1 en el suelo) */
function jellyBox(t, o = {}) {
  const J = GU.JEL, drop = o.drop ?? 1, y0 = lerp(GU.Y0 - J.h - 20, 0, eio(drop)) , sq = o.squash ?? 0, wob = (o.wob ?? .3) * Math.sin(t * 9), w = J.w * (1 + sq * .25), h = J.h * (1 - sq * .25);
  const x0 = J.x - w / 2, x1 = J.x + w / 2, z0 = J.z - J.d / 2, z1 = J.z + J.d / 2, yt = y0 - h, sk = wob * 10;
  const face = (pts, a) => { const P = poly3(pts); if (P) { ctx.fillStyle = `rgba(120,220,90,${a})`; ctx.fill(P); ctx.strokeStyle = 'rgba(200,255,170,.6)'; ctx.lineWidth = 1.2; ctx.stroke(P); } };
  face([[x0 + sk, yt, z0], [x1 + sk, yt, z0], [x1 + sk, yt, z1], [x0 + sk, yt, z1]], .55);
  face([[x0 + sk, yt, z0], [x1 + sk, yt, z0], [x1, y0, z0], [x0, y0, z0]], o.front ?? .5);
  if (CAM.x > x1) face([[x1 + sk, yt, z0], [x1 + sk, yt, z1], [x1, y0, z1], [x1, y0, z0]], .6); else face([[x0 + sk, yt, z1], [x0 + sk, yt, z0], [x0, y0, z0], [x0, y0, z1]], .6);
  /* brillo y burbujas atrapadas */
  const a = PJ(x0 + 14 + sk, yt + 10, z0), b = PJ(x0 + 30 + sk * .6, y0 - 20, z0); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4 * PS(z0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  for (let i = 0; i < 16; i++) { const p = PJ(x0 + 10 + hsh(i, 1) * (w - 20) + sk * hsh(i, 2), y0 - 8 - hsh(i, 3) * (h - 16), z0 + 2); ctx.fillStyle = 'rgba(230,255,220,.5)'; ctx.beginPath(); ctx.arc(p[0], p[1], (1 + hsh(i, 4) * 2.4) * PS(z0), 0, TAU); ctx.fill(); }
  const c = PJ(J.x, y0 - h / 2, J.z); LGT(c[0], c[1], 200 * PS(J.z), '140,255,100', .35);
}
/* trozos de gelatina que salen volando cuando revienta (u = tiempo desde el estallido) */
function jellyChunks(t, a) {
  if (a < 0 || a > 2.5) return; const J = GU.JEL;
  for (let i = 0; i < 26; i++) { const ang = hsh(i, 1) * TAU, v = 120 + hsh(i, 2) * 260, x = J.x + Math.cos(ang) * v * a, y = -70 - Math.abs(Math.sin(ang)) * v * a * .8 + 260 * a * a, z = J.z + (hsh(i, 3) - .5) * 200 * a; if (y > 0) continue;
    const p = PJ(x, y, z), r = (8 + hsh(i, 4) * 14) * PS(z); ctx.fillStyle = `rgba(120,220,90,${.75 * (1 - a / 2.5)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .8, a * 3 + i, 0, TAU); ctx.fill(); }
}
/* el charco de gelatina que queda en el suelo */
function jellyPuddle(k) { if (k <= 0) return; const J = GU.JEL, P = poly3(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU, r = (J.w * .9 + 30 * Math.sin(i * 2.7)) * k; return [J.x + Math.cos(a) * r, -.5, J.z + Math.sin(a) * r * .6]; })); if (P) { ctx.fillStyle = 'rgba(120,220,90,.45)'; ctx.fill(P); } }
/* el Rayo Sinergia: base, bobinas, antena parabólica que apunta al ventanal, display con la cuenta atrás */
function rayMachine(t, o = {}) {
  const R = GU.RAY, x = R.x, z = R.z, s = PS(z);
  sombraContacto(x - 70, x + 70, z - 50, z + 50, { r: 18, a: .5 });
  box3({ x0: x - 70, x1: x + 70, y0: -150, y1: 0, z0: z - 50, z1: z + 50 }, { front: [196, 186, 160], top: [214, 204, 180], left: [160, 150, 128], right: [160, 150, 128] });
  for (let k = 0; k < 4; k++) { const p = PJ(x, -160 - k * 18, z); ctx.fillStyle = k % 2 ? 'rgb(170,110,60)' : 'rgb(200,140,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 46 * s, 10 * s, 0, 0, TAU); ctx.fill(); }
  const ch = o.charge ?? 0, glow = .3 + .7 * ch * (.6 + .4 * Math.sin(t * 20));
  const top = PJ(x, -250, z); ctx.save(); ctx.translate(top[0], top[1]); ctx.rotate(-.5 + (o.aim ?? 0)); ctx.fillStyle = 'rgb(214,210,200)'; ctx.beginPath(); ctx.ellipse(0, 0, 90 * s, 34 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,166,156)'; ctx.beginPath(); ctx.ellipse(6 * s, 0, 70 * s, 24 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(120,116,110)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -60 * s); ctx.stroke(); ctx.fillStyle = o.rainbow ? `hsl(${t * 300 % 360},100%,65%)` : `rgba(140,220,255,${glow})`; ctx.beginPath(); ctx.arc(0, -62 * s, 8 * s, 0, TAU); ctx.fill(); ctx.restore();
  LGT(top[0], top[1] - 40 * s, 200 * s, o.rainbow ? '255,200,240' : '140,220,255', .4 * glow);
  /* display de la cuenta atrás */
  const d = PJ(x - 50, -120, z - 51), e = PJ(x + 50, -80, z - 51); ctx.fillStyle = 'rgb(16,22,24)'; ctx.fillRect(d[0], d[1], e[0] - d[0], e[1] - d[1]);
  ctx.fillStyle = o.alarm ? (Math.floor(t * 4) % 2 ? 'rgb(255,70,60)' : 'rgb(120,20,20)') : 'rgb(120,240,200)'; ctx.font = `700 ${Math.max(6, 24 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.txt ?? '--:--', (d[0] + e[0]) / 2, (d[1] + e[1]) / 2 + 1);
  ctx.fillStyle = 'rgb(60,60,64)'; ctx.font = `700 ${Math.max(4, 9 * s)}px "Bebas Neue", sans-serif`; const l = PJ(x, -136, z - 51); ctx.fillText('RAYO SINERGIA', l[0], l[1]);
}
/* el disparo: un haz que sale de la antena hacia el ventanal (screen-space desde la antena) */
function rayBeam(t, k, rainbow) {
  if (k <= 0) return; const R = GU.RAY, a = PJ(R.x + 20, -300, R.z), b = PJ(-520, -230, GU.ZB);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const [w, al] of [[34, .18], [16, .4], [6, .9]]) { ctx.strokeStyle = rainbow ? `hsla(${(t * 400 + w * 6) % 360},100%,65%,${al * k})` : `rgba(140,220,255,${al * k})`; ctx.lineWidth = w * PS(R.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); for (let i = 1; i <= 12; i++) { const u = i / 12; ctx.lineTo(lerp(a[0], b[0], u) + Math.sin(t * 40 + i) * 3, lerp(a[1], b[1], u) + Math.cos(t * 37 + i) * 3); } ctx.stroke(); }
  ctx.restore(); LGT(a[0], a[1], 300 * PS(R.z), rainbow ? '255,220,255' : '140,220,255', .6 * k);
}
/* la consola: palanca (lev 0 arriba … 1 abajo) y botón con tapa (cap 0 cerrada … 1 abierta; press = hundido) */
function console3(t, o = {}) {
  const C = GU.CON, s = PS(C.z0);
  sombraContacto(C.x0, C.x1, C.z0, C.z1, { r: 14, a: .5 });
  box3({ x0: C.x0, x1: C.x1, y0: C.top, y1: 0, z0: C.z0, z1: C.z1 }, { front: [80, 84, 92], top: [110, 114, 122], left: [64, 68, 76] });
  for (let i = 0; i < 8; i++) { const p = PJ(C.x0 + 14 + i * 22, C.top + 18, C.z0 - 1); ctx.fillStyle = ['rgb(255,80,70)', 'rgb(120,240,120)', 'rgb(250,220,80)'][i % 3]; ctx.globalAlpha = .5 + .5 * Math.sin(t * (3 + i) + i); ctx.fillRect(p[0] - 3 * s, p[1] - 2 * s, 6 * s, 4 * s); ctx.globalAlpha = 1; }
  const lv = o.lev ?? 0, base = PJ(C.x0 + 50, C.top, C.z0 + 30), ang = lerp(-.6, .6, lv), L = 46 * s; ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(base[0] + Math.sin(ang) * L, base[1] - Math.cos(ang) * L); ctx.stroke(); ctx.fillStyle = 'rgb(240,200,60)'; ctx.beginPath(); ctx.arc(base[0] + Math.sin(ang) * L, base[1] - Math.cos(ang) * L, 7 * s, 0, TAU); ctx.fill();
  const bt = PJ(C.x1 - 50, C.top, C.z0 + 30), pr = o.press ? 3 : 0; ctx.fillStyle = 'rgb(60,60,64)'; ctx.beginPath(); ctx.ellipse(bt[0], bt[1], 18 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.ellipse(bt[0], bt[1] - (8 - pr) * s, 14 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(bt[0] - 14 * s, bt[1] - (8 - pr) * s, 28 * s, (8 - pr) * s);
  const cap = o.cap ?? 0; ctx.fillStyle = 'rgba(200,230,240,.4)'; ctx.save(); ctx.translate(bt[0] - 18 * s, bt[1] - 8 * s); ctx.rotate(-cap * 1.6); ctx.fillRect(0, -10 * s, 36 * s, 12 * s); ctx.restore();
  ctx.fillStyle = 'rgb(240,236,220)'; ctx.font = `700 ${Math.max(4, 7 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; const l1 = PJ(C.x0 + 50, C.top + 34, C.z0 - 1), l2 = PJ(C.x1 - 50, C.top + 34, C.z0 - 1); ctx.fillText('INVERTIR', l1[0], l1[1]); ctx.fillStyle = 'rgb(255,120,110)'; ctx.fillText('NO PULSAR', l2[0], l2[1]);
}
/* la silla giratoria del Doctor (rot 0 = de espaldas, 1 = de frente) */
function chairBack(rot) {
  const C = GU.CHAIR, s = PS(C.z), p = PJ(C.x, -30, C.z), w = 70 * s * Math.abs(Math.cos(rot * PI)), h = 120 * s;
  sombraContacto(C.x - 26, C.x + 26, C.z - 14, C.z + 14, { round: true, r: 14, a: .45 });
  ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, 30 * s); ctx.fillRect(p[0] - 30 * s, p[1] + 28 * s, 60 * s, 4 * s);
  if (rot < .5) { ctx.fillStyle = 'rgb(44,44,50)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] - h, w, h, 10 * s); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(p[0] - w / 2 + 6 * s, p[1] - h + 8 * s, w * .2, h - 16 * s); }
}
function chairSeat(rot) { const C = GU.CHAIR, s = PS(C.z), p = PJ(C.x, -30, C.z + 10), w = 70 * s * Math.abs(Math.cos(rot * PI)); if (rot >= .5) { ctx.fillStyle = 'rgb(44,44,50)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] - 120 * s, w, 110 * s, 10 * s); ctx.fill(); } ctx.fillStyle = 'rgb(36,36,42)'; ctx.fillRect(p[0] - 40 * s, p[1] - 8 * s, 80 * s, 10 * s); }
/* Grapita, la grapadora del Doctor (abre y cierra la boca) */
function grapita(x, y, z, t, open) { const p = PJ(x, -y, z), s = PS(z), a = open ? .35 + .25 * Math.sin(t * 10) : .05; ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(p[0] - 14 * s, p[1] - 4 * s, 28 * s, 4 * s); ctx.save(); ctx.translate(p[0] + 12 * s, p[1] - 4 * s); ctx.rotate(-a); ctx.fillStyle = 'rgb(140,40,50)'; ctx.fillRect(-26 * s, -5 * s, 28 * s, 5 * s); ctx.fillStyle = '#fff'; ctx.fillRect(-20 * s, -4 * s, 2 * s, 2 * s); ctx.restore(); }
/* el mar que brilla detrás del ventanal: chispas del sol en el agua, que se encienden y se apagan (en el plano de la vista) */
function guBrillos(t, dark) {
  const z = GU.ZB + 39, a = dark ? .4 : 1; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) { const v = hsh(i, 2), y = -158 + v * v * 90, x = 343 + (hsh(i, 1) - .5) * (120 + v * 900) + Math.sin(t * .5 + i) * 10, f = Math.sin(t * (1.5 + hsh(i, 3) * 2) + i * 2.3); if (f < .35) continue; const p = PJ(x, y, z), s = PS(z), w = (6 + hsh(i, 4) * 18) * s * (1 + v); ctx.fillStyle = `rgba(255,226,170,${(f - .35) * .9 * a * (1 - v * .4)})`; ctx.fillRect(p[0] - w / 2, p[1], w, Math.max(.8, 1.3 * s)); }
  ctx.restore();
}
/* un fluorescente empotrado: el marco, el difusor de lamas y su brillo; k 0…1 (parpadea) */
function guFluor(x, z, k) {
  const y = GU.Y0 + .6, F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = c; ctx.fill(P); } };
  F([[x - 64, y, z - 14], [x + 64, y, z - 14], [x + 64, y, z + 14], [x - 64, y, z + 14]], 'rgb(150,150,150)');
  F([[x - 60, y + .1, z - 10], [x + 60, y + .1, z - 10], [x + 60, y + .1, z + 10], [x - 60, y + .1, z + 10]], cssc(mixc([120, 122, 126], [250, 252, 250], k)));
  if (k > .3) for (const dz of [-5, 0, 5]) F([[x - 58, y + .2, z + dz - .6], [x + 58, y + .2, z + dz - .6], [x + 58, y + .2, z + dz + .6], [x - 58, y + .2, z + dz + .6]], 'rgba(160,166,176,.5)');
  if (k > .05) { const c = PJ(x, GU.Y0 + 20, z); LGT(c[0], c[1], 220 * PS(z), '230,240,255', .25 * k); }
}
/* la fotocopiadora del rincón izquierdo, el dispensador de agua y el ficus de plástico gris junto al ventanal (todo contra la pared del fondo, fuera del paso) */
function guImpresora(t) {
  const B = { x0: -786, x1: -700, y0: -60, y1: 0, z0: 920, z1: 990 }, s = PS(B.z0);
  mueble3D(B, { front: [176, 174, 166], top: [200, 198, 190], right: [150, 148, 140] }, { r: 12, a: .45 });
  box3({ x0: B.x0 + 6, x1: B.x1 - 10, y0: B.y0 - 8, y1: B.y0, z0: B.z0 + 10, z1: B.z1 - 6 }, { front: [130, 132, 136], top: [60, 64, 70], right: [110, 112, 116] });
  const p = PJ(B.x1 - 18, B.y0 + 10, B.z0 - .3); ctx.fillStyle = 'rgb(40,44,50)'; ctx.fillRect(p[0] - 8 * s, p[1], 12 * s, 6 * s); ctx.fillStyle = Math.floor(t * 1.4) % 2 ? 'rgb(255,170,60)' : 'rgb(90,60,30)'; ctx.fillRect(p[0] + 6 * s, p[1] + 1 * s, 3 * s, 3 * s);
  const q = PJ(B.x0 + 30, B.y0 + 20, B.z0 - .3); ctx.fillStyle = 'rgb(236,234,226)'; ctx.fillRect(q[0] - 14 * s, q[1], 28 * s, 3 * s); ctx.fillStyle = 'rgb(40,40,44)'; ctx.font = `${Math.max(4, 7 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('ATASCO EN BANDEJA 2', q[0], q[1] + 14 * s);
}
function guDispensador(t) {
  const x = 744, z = 950, s = PS(z);
  sombraContacto(x - 16, x + 16, z - 16, z + 16, { r: 10, a: .45 });
  mueble3D({ x0: x - 15, x1: x + 15, y0: -62, y1: 0, z0: z - 14, z1: z + 14 }, { front: [214, 212, 206], top: [230, 228, 222], left: [186, 184, 178] }, { r: 0, a: 0 });
  cil3([x, -62, z], [x, -98, z], 13, [120, 180, 220], { shine: 1, a: .75 }); cil3([x, -98, z], [x, -103, z], 5, [70, 120, 170], { shine: .8 });
  const by = -66 - ((t * .35) % 1) * 30, b = PJ(x + 4, by, z - 14); ctx.fillStyle = 'rgba(240,250,255,.8)'; ctx.beginPath(); ctx.arc(b[0], b[1], 1.6 * s, 0, TAU); ctx.fill();
  const p = PJ(x, -44, z - 14.3); ctx.fillStyle = 'rgb(60,140,220)'; ctx.fillRect(p[0] - 7 * s, p[1], 4 * s, 4 * s); ctx.fillStyle = 'rgb(220,70,60)'; ctx.fillRect(p[0] + 3 * s, p[1], 4 * s, 4 * s);
  for (let i = 0; i < 4; i++) { const c = PJ(x - 30 + i * 4, -1, z - 10 + i * 3); ctx.fillStyle = 'rgba(240,240,236,.9)'; ctx.fillRect(c[0] - 2.5 * s, c[1] - 6 * s, 5 * s, 6 * s); }
}
function guPlanta(t) {
  const x = -120, z = 970, s = PS(z);
  sombraContacto(x - 16, x + 16, z - 16, z + 16, { round: true, r: 10, a: .45 });
  cil3([x, 0, z], [x, -30, z], 15, [96, 96, 100], { shine: .7 });
  cil3([x, -30, z], [x + 2, -96, z], 2.2, [110, 108, 104], { shine: .5 });
  for (let i = 0; i < 16; i++) { const a = hsh(i, 1) * TAU, h = -60 - hsh(i, 2) * 50, r = 8 + hsh(i, 3) * 22, sw = Math.sin(t * .4 + i) * .5, p = PJ(x + Math.cos(a) * r + sw, h, z + Math.sin(a) * r * .5), q = PJ(x + Math.cos(a) * r * .3, h + 8, z); ctx.fillStyle = cssc(shc([138, 140, 142], (hsh(i, 4) - .5) * .3)); ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 3.2 * s, a * .5 + .4, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(90,90,94,.6)'; ctx.lineWidth = Math.max(.5, .6 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
  const p = PJ(x, -14, z - 15.5); ctx.fillStyle = 'rgb(226,220,196)'; ctx.fillRect(p[0] - 9 * s, p[1] - 3 * s, 18 * s, 6 * s); ctx.fillStyle = 'rgb(60,60,64)'; ctx.font = `${Math.max(4, 4.6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('NO REGAR', p[0], p[1] + 1.6 * s);
}
function drawGuarida(t, o = {}) {
  lightsBegin(); T0();
  const ZB = GU.ZB;
  /* el mar por el ventanal */
  vplane(GUX.view, [-780, ZB + 40], [780, ZB + 40], -330, -60);
  guBrillos(t, o.dark);
  if (o.outside) o.outside(t);
  hplane(GUX.ceil, GU.X0, GU.X1, GU.ZF, ZB, GU.Y0); hplane(GUX.floor, GU.X0, GU.X1, GU.ZF, ZB, 0);
  /* pared del fondo con el hueco del ventanal (las tiras alrededor) y los parteluces */
  const uw = x => (x - GU.X0) / (GU.X1 - GU.X0), vw = y => (y - GU.Y0) / -GU.Y0;
  vplane(GUX.wall, [GU.X0, ZB], [GU.X1, ZB], GU.Y0, -320, { v1: vw(-320) }); vplane(GUX.wall, [GU.X0, ZB], [GU.X1, ZB], -70, 0, { v0: vw(-70) });
  vplane(GUX.wall, [GU.X0, ZB], [-760, ZB], -320, -70, { u1: uw(-760), v0: vw(-320), v1: vw(-70) }); vplane(GUX.wall, [760, ZB], [GU.X1, ZB], -320, -70, { u0: uw(760), v0: vw(-320), v1: vw(-70) });
  /* el vidrio (reflejo del atardecer de la sala), los parteluces con volumen, el dintel y el alféizar con su sombra */
  { const P = poly3([[-760, -320, ZB - .5], [760, -320, ZB - .5], [760, -70, ZB - .5], [-760, -70, ZB - .5]]); if (P) { const a = PJ(-760, -320, ZB), b = PJ(760, -70, ZB), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]), A = o.dark ? .5 : 1;   /* el reflejo de la sala en el vidrio, con una banda de brillo (un solo relleno: el ventanal es enorme) */
    g.addColorStop(0, `rgba(236,214,200,${.16 * A})`); g.addColorStop(.28, `rgba(236,214,200,${.06 * A})`); g.addColorStop(.32, `rgba(255,255,255,${.12 * A})`); g.addColorStop(.36, `rgba(236,214,200,${.04 * A})`); g.addColorStop(1, `rgba(200,180,190,${.1 * A})`); ctx.fillStyle = g; ctx.fill(P); } }
  for (let x = -760; x <= 760; x += 190) box3({ x0: x - 4, x1: x + 4, y0: -320, y1: -70, z0: ZB - 6, z1: ZB }, { front: [64, 66, 72], left: [44, 46, 50], right: [44, 46, 50] });
  box3({ x0: -770, x1: 770, y0: -70, y1: -62, z0: ZB - 16, z1: ZB }, { front: [150, 146, 136], top: [190, 186, 176] });
  { const P = poly3([[-770, -62, ZB - .3], [770, -62, ZB - .3], [770, -40, ZB - .3], [-770, -40, ZB - .3]]); if (P) { const a = PJ(0, -62, ZB), b = PJ(0, -40, ZB), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(40,36,50,.35)'); g.addColorStop(1, 'rgba(40,36,50,0)'); ctx.fillStyle = g; ctx.fill(P); } }
  box3({ x0: -770, x1: 770, y0: -326, y1: -320, z0: ZB - 10, z1: ZB }, { front: [120, 118, 112], bottom: [80, 78, 74] });
  vplane(GUX.wallS, [GU.X0, GU.ZF], [GU.X0, ZB], GU.Y0, 0); vplane(GUX.wallR, [GU.X1, ZB], [GU.X1, GU.ZF], GU.Y0, 0);
  /* el pie de las paredes: el rodapié gris y la sombra del rincón */
  for (const [a, b] of [[[GU.X0, ZB], [GU.X1, ZB]], [[GU.X0, GU.ZF], [GU.X0, ZB]], [[GU.X1, ZB], [GU.X1, GU.ZF]]]) { rinconSombra(a, b, { h: 24, d: 22, a: .28, col: [40, 36, 56] }); zocalo3D(a, b, { h: 7, d: 1.4, col: [92, 92, 98], sombra: false }); }
  vplane(GUX.posters[0], [GU.X0 + 1, 420], [GU.X0 + 1, 520], -230, -100); vplane(GUX.posters[1], [GU.X0 + 1, 640], [GU.X0 + 1, 740], -230, -100); vplane(GUX.posters[2], [GU.X1 - 1, 760], [GU.X1 - 1, 660], -230, -100);
  bill(GUX.logo, 0, -322, ZB - 2, { k: .45 });
  /* fluorescentes del techo */
  for (let z = 400; z <= 900; z += 250) for (let x = -600; x <= 600; x += 300) guFluor(x, z, o.dark ? 0 : (x === 300 && z === 650 ? parpadeo(t, 7, 'fluor') : 1));
  /* cubículos: mamparas bajas, mesas y monitores; los becarios en su sitio */
  for (const z of [560, 760]) { put(z, () => { for (let x = -700; x < -180; x += 130) { box3({ x0: x + 10, x1: x + 110, y0: -46, y1: -40, z0: z + 20, z1: z + 70 }, { front: [150, 150, 150], top: [180, 180, 176] }); const m = PJ(x + 60, -46, z + 50), s = PS(z + 50); ctx.fillStyle = 'rgb(30,32,36)'; ctx.fillRect(m[0] - 16 * s, m[1] - 26 * s, 32 * s, 22 * s); ctx.fillStyle = o.dark ? 'rgb(90,20,20)' : 'rgb(110,170,200)'; ctx.fillRect(m[0] - 14 * s, m[1] - 24 * s, 28 * s, 18 * s); LGF(m[0], m[1] - 15 * s, 40 * s, '120,190,230', .3); }
    /* la mampara delante de las mesas, con su perfil de aluminio y su sombra al pie */
    rinconSombra([-700, z], [-180, z], { h: 0, d: 26, a: .3, col: [40, 36, 56] }); vplane(GUX.part, [-700, z], [-180, z], -50, 0);
    box3({ x0: -702, x1: -178, y0: -53, y1: -50, z0: z - 2, z1: z + 2 }, { front: [176, 178, 184], top: [210, 212, 216] }); for (const x of [-700, -440, -180]) box3({ x0: x - 2, x1: x + 2, y0: -53, y1: 0, z0: z - 2, z1: z + 2 }, { front: [150, 152, 158], left: [120, 122, 128], right: [120, 122, 128] }); }); }
  put(GU.RAY.z, () => rayMachine(t, o.ray || {}));
  put(GU.CON.z0, () => console3(t, o.con || {}));
  put(GU.CHAIR.z + 30, () => chairBack(o.chair ?? 0));
  put(990, () => guImpresora(t)); put(950, () => guDispensador(t)); put(970, () => guPlanta(t));
  if (o.items) o.items(put, t);
  flush();
  /* el atardecer del mar entra bajo y largo por el ventanal y deja polvo dorado entre los cubículos (con el apagón, más débil) */
  luzVentana(t, { pts: [[-760, -320, GU.ZB - 2], [760, -320, GU.ZB - 2], [760, -70, GU.ZB - 2], [-760, -70, GU.ZB - 2]], dir: [.18, .36, -1], a: o.dark ? .07 : .15, dust: 110, col: [255, 186, 120] });
  if (o.fx) o.fx(t);
  if (o.beam) rayBeam(t, o.beam.k, o.beam.rainbow);
  lightsComp(0);
}
