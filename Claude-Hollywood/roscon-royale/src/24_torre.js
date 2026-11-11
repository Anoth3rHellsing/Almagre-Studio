/* =====================================================================
   ROSCÓN ROYALE · LA ESFERA DEL RELOJ DE LA TORRE, DE NOCHE (el plano de Harold Lloyd)
   Un decorado propio. Planta (cm, la cámara mira hacia +z; alturas hacia arriba):
     · el paño de la torre: un muro en z 900, x −320…320, de la sillería crema del Ayuntamiento (matAshlar con sus tonos), con las esquineras,
       de la altura 128 a la 760; por encima de la esfera, una imposta (520), el hueco del campanario con sus lamas y la campana muda dentro
       (sin badajo), la cornisa (728…760) y el arranque del chapitel;
     · LA ESFERA: un disco de radio 150 centrado en (0, altura 330), de vidrio opal encendido por dentro, con su aro de hierro y los números
       romanos; las agujas (la de las horas 90, el minutero 135 × 12 con contrapeso) van en z 888, donde digan o.h y o.m;
     · LA CORNISA: una repisa en la altura 150 (128…150 de canto), x −326…326, que sale 60 cm del muro (z 840…900): ahí se está de pie
       (actor(put_, 'ramiro', f, −60, 150, 870)); a la derecha, en x 230, cabe una cajonera (45 × 60); debajo, cinco ménsulas;
     · DETRÁS, Almagre de noche hasta el horizonte (tejados, ventanas encendidas, la luna, estrellas): una franja pintada anclada al horizonte
       de la cámara; ABAJO, el abismo: lo que se ve mirando a plomo desde la cornisa (el fuste de la torre y la fachada que se hunden hacia un
       punto de fuga, el balcón, la escalinata, la plaza con la cuadrícula, las cajoneras en fila, la mesa del roscón, las farolas y la
       fuente como una moneda), pintado una vez con su propia cámara cenital y anclado bajo la cornisa: baja con la torre en cada encuadre.
   La noche va horneada en las texturas (no hay velo a pantalla completa): la esfera brilla de verdad y los personajes, que se dibujan en su
   propia capa y se tiñen de azul solo ellos, quedan a contraluz delante de ella y claros contra la piedra.
   drawEsferaRR(t, o): o.h, o.m (hora 0…12 y minuto 0…60 en coma flotante), o.items(put_, t), o.fx(t) (después del tinte: chispas, rótulos),
     o.luna (false, o {x, y, k} en unidades de pantalla respecto al horizonte), o.vertigo (0…1: el abismo crece, se mece y el horizonte sube),
     o.tinte (0…1, cuánto se tiñen de noche los personajes; .46), o.brillo (0…1 la luz de la esfera; 1), o.paloma (false la quita).
   agujaPuntaRR(m, r): [x, altura, z] de la punta del minutero. ESF_RR: las medidas.
   ===================================================================== */
const ESF_RR = { cx: 0, cy: 330, r: 150, z: 900, cornisa: { y: 150, z0: 840, z1: 900, x0: -320, x1: 320 }, X0: -320, X1: 320, Y0: 128, Y1: 760, ZA: 888, D0: 450, V: 190, SUELO: -1400 };
const ESFX_RR = {};
LOAD_MO.push(['Dando cuerda al reloj de la torre…', () => esferaPaintRR()]);
/* de día a noche (para hornear): azul y oscuro */
const nocheColRR = (c, k = 1) => [c[0] * .33 * k + 6, c[1] * .39 * k + 8, c[2] * .6 * k + 16];
/* ---------- el muro (u = x −320…320, v = altura 760…128) ---------- */
function esferaMuroRR() { const E = ESF_RR, w = E.X1 - E.X0, h = E.Y1 - E.Y0, trim = [250, 240, 220];
  const T = matAshlar(w, h, { seed: 2430, c: [206, 190, 166], bw: 84, bh: 40, j: 2, d: 1.3, cols: [[214, 198, 172], [196, 184, 164], [222, 208, 184], [188, 172, 148]] }), g = T.g, X = x => x - E.X0, Y = a => E.Y1 - a, r = mulberry32(2431);
  texDesgaste(T, { mugre: 70, mugreA: .4, regueros: 8, regY: Y(520), manchas: 6, seed: 2432 });
  const sombra = (x, y, ww, hh, a) => { const gr = g.createLinearGradient(0, y, 0, y + hh); gr.addColorStop(0, `rgba(50,40,44,${a})`); gr.addColorStop(1, 'rgba(50,40,44,0)'); g.fillStyle = gr; g.fillRect(x, y, ww, hh); };
  /* las esquineras: sillares alternos, largos y cortos */
  for (const sd of [-1, 1]) for (let a = E.Y0, i = 0; a < 520; a += 42, i++) { const ww = i % 2 ? 34 : 54, x = sd < 0 ? 0 : w - ww; g.fillStyle = cssc(shc(trim, -.04 - r() * .06)); g.fillRect(x, Y(a + 40), ww, 40); g.fillStyle = 'rgba(255,255,250,.35)'; g.fillRect(x, Y(a + 40), ww, 1.5); g.fillStyle = 'rgba(60,46,40,.3)'; g.fillRect(x, Y(a) - 1.5, ww, 1.5); g.fillRect(sd < 0 ? ww - 1.5 : x, Y(a + 40), 1.5, 40); }
  /* la sombra del aro de la esfera en la piedra */
  { const gr = g.createRadialGradient(X(6), Y(322), 160, X(6), Y(322), 200); gr.addColorStop(0, 'rgba(50,40,44,.4)'); gr.addColorStop(1, 'rgba(50,40,44,0)'); g.fillStyle = gr; g.fillRect(X(-220), Y(540), 440, 440); }
  /* la imposta sobre la esfera */
  g.fillStyle = cssc(trim); g.fillRect(0, Y(546), w, 26); g.fillStyle = 'rgba(255,255,250,.5)'; g.fillRect(0, Y(546), w, 2.5); g.fillStyle = 'rgba(60,46,40,.22)'; g.fillRect(0, Y(532), w, 12); sombra(0, Y(520), w, 26, .32);
  /* el hueco del campanario: arco de medio punto, la campana muda (sin badajo) y las lamas */
  { const x0 = X(-112), x1 = X(112), yb = Y(560), ya = Y(604), arco = () => { g.beginPath(); g.moveTo(x0, yb); g.lineTo(x0, ya); g.arc(X(0), ya, 112, PI, 0); g.lineTo(x1, yb); g.closePath(); };
    g.fillStyle = cssc(trim); g.beginPath(); g.moveTo(x0 - 14, yb + 6); g.lineTo(x0 - 14, ya); g.arc(X(0), ya, 126, PI, 0); g.lineTo(x1 + 14, yb + 6); g.closePath(); g.fill();
    for (let k = 0; k <= 8; k++) { const a = PI + k / 8 * PI; g.strokeStyle = 'rgba(60,46,40,.3)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(X(0) + Math.cos(a) * 112, ya + Math.sin(a) * 112); g.lineTo(X(0) + Math.cos(a) * 126, ya + Math.sin(a) * 126); g.stroke(); }
    g.save(); arco(); g.clip(); g.fillStyle = 'rgb(30,26,34)'; g.fillRect(x0, Y(720), 224, 170);
    /* el yugo de madera y la campana */ g.fillStyle = 'rgb(58,42,32)'; g.fillRect(X(-80), Y(700), 160, 12); g.fillStyle = 'rgb(86,74,52)'; g.beginPath(); g.moveTo(X(-16), Y(690)); g.quadraticCurveTo(X(-34), Y(640), X(-52), Y(606)); g.quadraticCurveTo(X(-66), Y(592), X(-72), Y(584)); g.lineTo(X(72), Y(584)); g.quadraticCurveTo(X(66), Y(592), X(52), Y(606)); g.quadraticCurveTo(X(34), Y(640), X(16), Y(690)); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,230,170,.18)'; g.beginPath(); g.ellipse(X(-30), Y(630), 6, 30, .25, 0, TAU); g.fill(); g.fillStyle = 'rgb(20,18,24)'; g.beginPath(); g.ellipse(X(0), Y(584), 70, 7, 0, 0, TAU); g.fill();
    /* las lamas */ for (let a = 566; a < 716; a += 17) { g.fillStyle = 'rgb(214,204,186)'; g.fillRect(x0, Y(a + 6), 224, 6); g.fillStyle = 'rgba(255,255,250,.5)'; g.fillRect(x0, Y(a + 6), 224, 1.2); g.fillStyle = 'rgba(10,8,14,.55)'; g.fillRect(x0, Y(a), 224, 4); }
    g.restore(); g.fillStyle = cssc(shc(trim, -.03)); g.fillRect(x0 - 20, yb, 264, 9); g.fillStyle = 'rgba(60,46,40,.3)'; g.fillRect(x0 - 20, yb + 9, 264, 5); }
  /* la cornisa de arriba, con dentículos */
  g.fillStyle = cssc(trim); g.fillRect(0, 0, w, 32); g.fillStyle = 'rgba(60,46,40,.2)'; g.fillRect(0, 18, w, 3); for (let x = 4; x < w; x += 26) { g.fillStyle = cssc(shc(trim, -.06)); g.fillRect(x, 22, 13, 10); } sombra(0, 32, w, 30, .34);
  /* --- la noche, horneada: velo azul, la luna desde arriba a la izquierda, lo que la esfera encendida le presta a la piedra y la sombra sobre la repisa --- */
  texShade(T, [86, 98, 152], 1); g.save(); g.globalCompositeOperation = 'screen';
  { const gr = g.createLinearGradient(0, 0, w * .7, h); gr.addColorStop(0, 'rgba(120,140,210,.22)'); gr.addColorStop(1, 'rgba(120,140,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  { const gr = g.createRadialGradient(X(0), Y(330), 150, X(0), Y(330), 400); gr.addColorStop(0, 'rgba(255,196,110,.42)'); gr.addColorStop(.4, 'rgba(255,190,110,.14)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.restore(); { const gr = g.createLinearGradient(0, h, 0, h - 46); gr.addColorStop(0, 'rgba(8,8,20,.6)'); gr.addColorStop(1, 'rgba(8,8,20,0)'); g.fillStyle = gr; g.fillRect(0, h - 46, w, 46); }
  return T; }
/* ---------- la esfera (un sprite de 344 × 344 cm con su aro de piedra) ---------- */
function esferaDiscoRR() { const S = spr([-172, -172, 172, 172], 2.6), g = S.g, r = mulberry32(2433), ROM = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  /* el aro de piedra: frío por fuera, caliente donde le da la esfera */
  { const gr = g.createRadialGradient(0, 0, 148, 0, 0, 171); gr.addColorStop(0, 'rgb(214,176,116)'); gr.addColorStop(.35, 'rgb(128,122,138)'); gr.addColorStop(1, 'rgb(84,94,134)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 170, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(190,206,255,.5)'; g.lineWidth = 2.2; g.beginPath(); g.arc(0, 0, 168.6, PI * .95, PI * 1.6); g.stroke(); g.strokeStyle = 'rgba(8,8,20,.5)'; g.beginPath(); g.arc(0, 0, 168.6, -.1, PI * .6); g.stroke();
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + .2; g.strokeStyle = 'rgba(20,18,30,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(Math.cos(a) * 151, Math.sin(a) * 151); g.lineTo(Math.cos(a) * 170, Math.sin(a) * 170); g.stroke(); } }
  /* el aro de hierro */ g.fillStyle = 'rgb(24,24,32)'; g.beginPath(); g.arc(0, 0, 151, 0, TAU); g.fill(); g.strokeStyle = 'rgba(150,166,220,.55)'; g.lineWidth = 1.4; g.beginPath(); g.arc(0, 0, 150, PI * .9, PI * 1.6); g.stroke();
  /* el vidrio opal, encendido por dentro */
  { const gr = g.createRadialGradient(-10, -14, 10, 0, 0, 143); gr.addColorStop(0, 'rgb(255,250,228)'); gr.addColorStop(.55, 'rgb(253,238,196)'); gr.addColorStop(.86, 'rgb(244,216,154)'); gr.addColorStop(1, 'rgb(206,170,108)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 143, 0, TAU); g.fill(); }
  g.save(); g.beginPath(); g.arc(0, 0, 143, 0, TAU); g.clip();
  /* los plomos del vidrio (muy tenues), manchas viejas y motas */
  g.strokeStyle = 'rgba(120,92,50,.2)'; g.lineWidth = 1.3; for (let k = 0; k < 12; k++) { const a = (k + .5) / 12 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 62, Math.sin(a) * 62); g.lineTo(Math.cos(a) * 143, Math.sin(a) * 143); g.stroke(); } g.beginPath(); g.arc(0, 0, 62, 0, TAU); g.stroke();
  for (let i = 0; i < 9; i++) { const a = r() * TAU, d = 60 + r() * 80, rr = 12 + r() * 30, gr = g.createRadialGradient(Math.cos(a) * d, Math.sin(a) * d, 0, Math.cos(a) * d, Math.sin(a) * d, rr); gr.addColorStop(0, 'rgba(150,110,60,.16)'); gr.addColorStop(1, 'rgba(150,110,60,0)'); g.fillStyle = gr; g.fillRect(-150, -150, 300, 300); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(110,80,40,${.05 + r() * .12})`; g.fillRect((r() - .5) * 290, (r() - .5) * 290, .8, .8); }
  g.restore();
  /* la vía de los minutos, las marcas y los números romanos (con los pies hacia el centro, como en los relojes de torre) */
  const tinta = 'rgb(30,24,28)'; g.strokeStyle = tinta; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 139.5, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, 126, 0, TAU); g.stroke(); g.lineWidth = .9; g.beginPath(); g.arc(0, 0, 82, 0, TAU); g.stroke();
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, c = Math.sin(a), s = -Math.cos(a), big = k % 5 === 0; g.lineWidth = big ? 4.2 : 1.3; g.beginPath(); g.moveTo(c * (big ? 126 : 129), s * (big ? 126 : 129)); g.lineTo(c * (big ? 139.5 : 137), s * (big ? 139.5 : 137)); g.stroke(); }
  g.fillStyle = tinta; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 31px "Cinzel", "Playfair Display", serif';
  ROM.forEach((s, k) => { g.save(); g.rotate(k / 12 * TAU); g.translate(0, -104); g.scale(s.length > 3 ? .7 : s.length > 2 ? .8 : .92, 1); g.fillText(s, 0, 1); g.restore(); });
  g.font = '700 9.5px "Cinzel", "Playfair Display", serif'; g.fillStyle = 'rgba(70,52,34,.85)'; g.fillText('A L M A G R E', 0, -46); g.font = '700 6.5px "Cinzel", "Playfair Display", serif'; g.fillText('M D C C C L X X X V I I', 0, 48);
  return S; }
/* ---------- la repisa: la losa de arriba (u = x, v del muro al canto) y el canto moldurado ---------- */
function esferaRepisaRR() { const w = 652, r = mulberry32(2434), top = tex(w, 60, 1.6), g = top.g;
  g.fillStyle = 'rgb(206,196,176)'; g.fillRect(0, 0, w, 60);
  for (let x = 0; x < w; x += 81.5) { g.fillStyle = cssc(shc([208, 198, 178], (r() - .5) * .14)); g.fillRect(x + .8, 0, 80, 60); g.fillStyle = 'rgba(60,50,44,.5)'; g.fillRect(x, 0, 1.2, 60); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,80,70' : '250,246,236'},${.06 + r() * .12})`; g.fillRect(r() * w, r() * 60, 1 + r() * 2, .8); }
  for (let i = 0; i < 40; i++) { g.fillStyle = cssc(pick3(r, [[150, 160, 90], [196, 186, 110], [120, 130, 80]]), .3 + r() * .3); g.beginPath(); g.ellipse(r() * w, r() * 60, 1 + r() * 4, .8 + r() * 2, r() * 3, 0, TAU); g.fill(); }
  /* lo que dejan las palomas, y el borde gastado */ for (let i = 0; i < 9; i++) { const x = r() * w, y = 8 + r() * 44; g.fillStyle = 'rgba(244,244,236,.8)'; g.beginPath(); g.ellipse(x, y, 2 + r() * 3, 1.5 + r() * 2, r() * 3, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,96,90,.5)'; g.beginPath(); g.arc(x + .6, y + .4, .8, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,252,240,.35)'; g.fillRect(0, 55, w, 5);
  texShade(top, [92, 104, 156], 1); g.save(); g.globalCompositeOperation = 'screen'; { const gr = g.createRadialGradient(w / 2, -40, 20, w / 2, -40, 300); gr.addColorStop(0, 'rgba(255,200,120,.5)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, 60); } g.restore();
  { const gr = g.createLinearGradient(0, 0, 0, 20); gr.addColorStop(0, 'rgba(8,8,20,.5)'); gr.addColorStop(1, 'rgba(8,8,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, 20); }
  const fr = tex(w, 22, 2), f = fr.g; { const gr = f.createLinearGradient(0, 0, 0, 22); gr.addColorStop(0, 'rgb(236,228,208)'); gr.addColorStop(.3, 'rgb(214,204,184)'); gr.addColorStop(.34, 'rgb(150,140,126)'); gr.addColorStop(.5, 'rgb(196,186,168)'); gr.addColorStop(1, 'rgb(128,120,110)'); f.fillStyle = gr; f.fillRect(0, 0, w, 22); }
  for (let x = 0; x < w; x += 81.5) { f.fillStyle = 'rgba(60,50,44,.5)'; f.fillRect(x, 0, 1.2, 22); } for (let i = 0; i < 12; i++) { f.fillStyle = 'rgba(60,54,50,.25)'; f.fillRect(r() * w, 2 + r() * 4, 1.5 + r() * 2, 8 + r() * 12); }
  texShade(fr, [92, 104, 156], 1); return { top, fr }; }
/* ---------- la luna ---------- */
function esferaLunaRR() { const S = spr([-90, -90, 90, 90], 1.4), g = S.g, r = mulberry32(2435);
  { const gr = g.createRadialGradient(0, 0, 30, 0, 0, 90); gr.addColorStop(0, 'rgba(190,206,255,.34)'); gr.addColorStop(.45, 'rgba(160,180,240,.1)'); gr.addColorStop(1, 'rgba(160,180,240,0)'); g.fillStyle = gr; g.fillRect(-90, -90, 180, 180); }
  { const gr = g.createRadialGradient(-9, -10, 4, 0, 0, 34); gr.addColorStop(0, 'rgb(252,250,236)'); gr.addColorStop(1, 'rgb(214,220,222)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill(); }
  g.save(); g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.clip(); for (const [x, y, rr] of [[-12, -8, 9], [8, -14, 6], [10, 8, 11], [-8, 14, 7], [-20, 6, 4], [20, -4, 3.5]]) { g.fillStyle = 'rgba(150,160,176,.4)'; g.beginPath(); g.ellipse(x, y, rr, rr * .85, r() * 3, 0, TAU); g.fill(); } g.restore(); return S; }
/* ---------- detrás: Almagre hasta el horizonte (franja anclada al horizonte: x −1100…1100, y −150 arriba … 470 abajo, en unidades de pantalla) ---------- */
function esferaLejosRR() { const X0 = -1100, Y0 = -150, w = 2200, h = 620, d = .9, c = mk(w * d, h * d), g = c.getContext('2d'), r = mulberry32(2436); g.setTransform(d, 0, 0, d, -X0 * d, -Y0 * d);
  /* el resplandor del horizonte y los cerros */
  { const gr = g.createLinearGradient(0, -150, 0, 20); gr.addColorStop(0, 'rgba(70,84,140,0)'); gr.addColorStop(1, 'rgba(70,84,140,.55)'); g.fillStyle = gr; g.fillRect(X0, -150, w, 170); }
  g.fillStyle = 'rgb(24,30,58)'; g.beginPath(); g.moveTo(X0, 12); for (let x = X0; x <= -X0; x += 20) g.lineTo(x, -14 - 26 * (.5 + .5 * Math.sin(x * .004 + 1)) * (.6 + .4 * Math.sin(x * .011)) - 6 * Math.sin(x * .031)); g.lineTo(-X0, 12); g.closePath(); g.fill();
  g.fillStyle = 'rgb(16,20,42)'; g.fillRect(X0, 4, w, h);
  /* hileras de casas, de lejos a cerca: más grandes, más oscuras y vistas más desde arriba (el tejado ocupa más) */
  const filas = 15; for (let f = 0; f < filas; f++) { const u = f / (filas - 1), y = 4 + 440 * u ** 1.45, hw = 10 + 62 * u ** 1.2, niebla = 1 - u;
    for (let x = X0 - hw + r() * hw; x < -X0 + hw; ) { const ww = hw * (1.3 + r() * 1.4), hh = hw * (.55 + r() * .7), tej = hh * (.35 + .45 * u), tono = r();
      const pared = mixc(tono < .5 ? [26, 28, 52] : [34, 28, 48], [52, 62, 110], niebla * .6), teja = mixc(tono < .33 ? [44, 30, 46] : tono < .66 ? [34, 38, 64] : [50, 38, 52], [64, 76, 126], niebla * .6);
      g.fillStyle = cssc(pared); g.fillRect(x, y - hh, ww, hh + 40);
      /* el tejado: el faldón que mira a la luna, más claro */ const sk = ww * .16 * (r() - .3); g.fillStyle = cssc(teja); g.beginPath(); g.moveTo(x - 2, y - hh); g.lineTo(x + ww + 2, y - hh); g.lineTo(x + ww - sk - ww * .12, y - hh - tej); g.lineTo(x - sk + ww * .12, y - hh - tej); g.closePath(); g.fill();
      g.fillStyle = cssc(shc(teja, .22), .8); g.beginPath(); g.moveTo(x - 2, y - hh); g.lineTo(x + ww * .45, y - hh); g.lineTo(x - sk + ww * .45, y - hh - tej); g.lineTo(x - sk + ww * .12, y - hh - tej); g.closePath(); g.fill();
      if (r() < .5) { g.fillStyle = cssc(shc(pared, -.2)); g.fillRect(x + ww * (.2 + r() * .5), y - hh - tej - hw * .16, hw * .14, hw * .3); }
      /* ventanas: casi todas apagadas; las encendidas, con su halo */ const nv = Math.max(1, Math.floor(ww / (hw * .42))), nf = Math.max(1, Math.floor(hh / (hw * .4)));
      for (let a = 0; a < nv; a++) for (let b = 0; b < nf; b++) { const wx = x + (a + .3) * ww / nv, wy = y - hh + (b + .25) * hh / nf, s = Math.max(1.2, hw * .14), on = r() < .2;
        if (on) { const cl = r() < .8 ? '255,204,128' : '170,210,255'; g.fillStyle = `rgba(${cl},${.25 * (1 - niebla * .5)})`; g.beginPath(); g.arc(wx + s / 2, wy + s * .7, s * 2.4, 0, TAU); g.fill(); g.fillStyle = `rgb(${cl})`; g.fillRect(wx, wy, s, s * 1.4); } else if (u > .3) { g.fillStyle = 'rgba(8,10,24,.5)'; g.fillRect(wx, wy, s, s * 1.4); } }
      x += ww + (r() < .16 ? hw * (.5 + r()) : 1); }
    /* la calle entre hilera e hilera, con el resplandor de alguna farola */ if (f > 3 && f < filas - 1) for (let k = 0; k < 6; k++) { const x = X0 + r() * w, rr = hw * (1.2 + r()); const gr = g.createRadialGradient(x, y + 6, 0, x, y + 6, rr); gr.addColorStop(0, 'rgba(255,196,120,.3)'); gr.addColorStop(1, 'rgba(255,196,120,0)'); g.fillStyle = gr; g.fillRect(x - rr, y + 6 - rr, rr * 2, rr * 2); } }
  /* la torre de la iglesia y la Torre Sinergia de Rejilla, muy lejos, con su luz roja */
  g.fillStyle = 'rgb(30,36,68)'; g.fillRect(-640, -74, 16, 90); g.beginPath(); g.moveTo(-644, -74); g.lineTo(-632, -108); g.lineTo(-620, -74); g.fill();
  g.fillStyle = 'rgb(36,44,82)'; g.fillRect(760, -128, 22, 140); g.fillStyle = 'rgba(255,90,80,.9)'; g.fillRect(769, -134, 3, 3); for (let k = 0; k < 14; k++) if (r() < .4) { g.fillStyle = 'rgba(200,220,255,.5)'; g.fillRect(763 + (k % 3) * 6, -118 + Math.floor(k / 3) * 22, 3, 5); }
  /* se hunde en lo oscuro por abajo */ { const gr = g.createLinearGradient(0, 330, 0, 470); gr.addColorStop(0, 'rgba(10,12,26,0)'); gr.addColorStop(1, 'rgba(10,12,26,1)'); g.fillStyle = gr; g.fillRect(X0, 330, w, 140); }
  const T = []; for (let k = 0; k < 2; k++) { const q = mk(w * d / 2, h * d); q.getContext('2d').drawImage(c, -k * w * d / 2, 0); T.push(q); } return { T, X0, Y0, w, h }; }
/* ---------- abajo: el abismo. Una cámara cenital a D0 por encima de la línea de la repisa y a V por delante del muro: un punto (X, altura, G cm
   por delante de la fachada) cae en u = X·q, v = V·(1 − q) + G·q, con q = D0 / (D0 + (128 − altura)): el muro, a escala 1 arriba (v = 0),
   se hunde hacia el punto de fuga (0, V). Se pinta en cm del muro, x −1200…1200, v −70…620 (por encima de v = 0 solo asoman las cumbreras y
   las chimeneas: lo demás queda transparente y deja ver el pueblo), en tres losetas ---------- */
function esferaAbismoRR() { const E = ESF_RR, D0 = E.D0, V = E.V, F = E.SUELO, U0 = -1200, V0 = -70, w = 2400, h = 690, d = 1.25, c = mk(w * d, h * d), g = c.getContext('2d'), r = mulberry32(2437); g.setTransform(d, 0, 0, d, -U0 * d, -V0 * d);
  const pr = (X, Y, G) => { const q = D0 / (D0 + (128 - Y)); return [X * q, V * (1 - q) + G * q]; }, bruma = [30, 40, 82];
  const hz = (col, Y, k = 1) => mixc(col, bruma, clamp((128 - Y) / 3000) * .55 * k);
  const pol = (pts, col, a = 1) => { g.fillStyle = Array.isArray(col) ? cssc(col, a) : col; g.beginPath(); pts.forEach((p, i) => { const q = pr(p[0], p[1], p[2]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); };
  const lin = (a, b, col, lw) => { const p = pr(...a), q = pr(...b); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); };
  const halo = (X, Y, G, rr, col, a) => { const p = pr(X, Y, G), q = D0 / (D0 + 128 - Y), R = rr * q, gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], R); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(p[0] - R, p[1] - R, R * 2, R * 2); };
  const octo8 = (X, Y, G, R) => Array.from({ length: 8 }, (_, i) => { const a = (i + .5) / 8 * TAU; return [X + Math.cos(a) * R, Y, G + Math.sin(a) * R]; });
  /* una caja vista desde arriba: la sombra, la cara que mira a la plaza y la tapa */
  const caja = (x0, x1, g0, g1, y0, y1, col) => { pol([[x0, y0, g1], [x1, y0, g1], [x1, y1, g1], [x0, y1, g1]], shc(col, -.4)); pol([[x0, y1, g0], [x1, y1, g0], [x1, y1, g1], [x0, y1, g1]], col); };
  /* el adoquín de la plaza, con sus manchas, el anillo de losas y el camino gastado */
  pol([[-5200, F, -420], [5200, F, -420], [5200, F, 2400], [-5200, F, 2400]], [42, 47, 76]);
  g.save(); g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 260; i++) { const X = (r() - .5) * 9000, G = r() * 2200, rr = 60 + r() * 260; halo(X, F, G, rr, r() < .5 ? '20,22,40' : '58,64,98', .16 + r() * .2); }
  pol(octo8(0, F, 800, 400), [46, 50, 78]); g.globalAlpha = .35; for (let i = 0; i < 2600; i++) { const X = (r() - .5) * 8400, G = r() * 2100, p = pr(X, F, G); g.fillStyle = r() < .5 ? 'rgb(18,20,36)' : 'rgb(70,76,112)'; g.fillRect(p[0], p[1], 1.3, .9); } g.globalAlpha = 1;
  /* la cuadrícula del decreto quinto: pintura blanca, fresca y algo torcida */
  for (let X = -2400; X <= 2400; X += 200) lin([X + (r() - .5) * 8, F, 200], [X + (r() - .5) * 8, F, 1500], 'rgba(214,222,246,.42)', 1.5); for (let G = 200; G <= 1500; G += 200) lin([-2400, F, G + (r() - .5) * 8], [2400, F, G + (r() - .5) * 8], 'rgba(214,222,246,.42)', 1.5);
  /* los charcos de luz de las farolas y de los dos faroles del portón */
  const LAMP = [[-1000, 1200], [1000, 1200], [-2000, 650], [2000, 650], [-600, 100], [600, 100]]; for (const [X, G] of LAMP) { halo(X, F, G, 520, '255,196,120', .5); halo(X, F, G, 200, '255,220,160', .45); } for (const X of [-180, 180]) halo(X, F, 40, 240, '255,196,120', .5);
  /* la sombra de la fachada sobre el adoquín */
  { const gr = g.createLinearGradient(0, pr(0, F, 0)[1], 0, pr(0, F, 260)[1]); gr.addColorStop(0, 'rgba(6,8,20,.6)'); gr.addColorStop(1, 'rgba(6,8,20,0)'); g.fillStyle = gr; const a = pr(-1300, F, 0), b = pr(1300, F, 260); g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  g.restore();
  /* las casas vecinas (más bajas y retranqueadas): fachada en escorzo, alguna ventana encendida y el faldón de teja hasta la cumbrera */
  for (const sd of [-1, 1]) { let X = 1260; for (let i = 0; i < 7; i++) { const ww = 300 + r() * 260, hh = 480 + r() * 220, x0 = sd * X, x1 = sd * (X + ww), xa = Math.min(x0, x1), xb = Math.max(x0, x1), Y = F + hh, ladr = r() < .5 ? [52, 32, 40] : [40, 44, 64], teja = r() < .5 ? [58, 38, 52] : [40, 46, 76];
      pol([[xa, Y, -300], [xb, Y, -300], [xb, F, -300], [xa, F, -300]], hz(ladr, F + hh / 2));
      for (let a = 0; a < Math.floor(ww / 110); a++) for (let b = 0; b < Math.floor(hh / 170); b++) { const wx = xa + 40 + a * 110, wy = F + 130 + b * 170, on = r() < .22; pol([[wx, wy + 100, -301], [wx + 50, wy + 100, -301], [wx + 50, wy, -301], [wx, wy, -301]], on ? [255, 204, 128] : [14, 16, 34], on ? .95 : .7); if (on) halo(wx + 25, wy + 50, -302, 130, '255,196,120', .3); }
      pol([[xa - 8, Y, -290], [xb + 8, Y, -290], [xb + 8, Y + 56, -400], [xa - 8, Y + 56, -400]], hz(teja, Y)); for (let k = 1; k < 5; k++) lin([xa - 8, Y + k * 11, -290 - k * 22], [xb + 8, Y + k * 11, -290 - k * 22], 'rgba(10,8,22,.4)', .8);
      lin([xa - 8, Y + 56, -400], [xb + 8, Y + 56, -400], 'rgba(150,166,220,.45)', 1.2);  X += ww + (i === 2 ? 220 : 6); } }
  /* la escalinata */
  for (let k = 0; k < 3; k++) pol([[-260 + k * 30, F + (3 - k) * 18, 0], [260 - k * 30, F + (3 - k) * 18, 0], [260 - k * 30, F + (3 - k) * 18, 140 - k * 46], [-260 + k * 30, F + (3 - k) * 18, 140 - k * 46]], [70 + k * 12, 76 + k * 12, 112 + k * 12]);
  /* la fuente: una moneda. Pretil, agua con la luna dentro, la taza y los dos caños */
  halo(0, F, 800, 330, '6,8,20', .6); pol(octo8(0, F + 50, 800, 230), [128, 134, 170]); pol(octo8(0, F + 50, 800, 204), [70, 76, 110]); pol(octo8(0, F + 44, 800, 200), [26, 44, 86]);
  { const p = pr(0, F + 44, 800), q = D0 / (D0 + 128 - F - 44); g.save(); g.beginPath(); octo8(0, F + 44, 800, 200).forEach((a, i) => { const b = pr(...a); i ? g.lineTo(b[0], b[1]) : g.moveTo(b[0], b[1]); }); g.clip();
    const gr = g.createRadialGradient(p[0] - 60 * q, p[1] - 70 * q, 0, p[0] - 60 * q, p[1] - 70 * q, 230 * q); gr.addColorStop(0, 'rgba(206,222,255,.85)'); gr.addColorStop(.25, 'rgba(120,150,220,.4)'); gr.addColorStop(1, 'rgba(60,90,160,0)'); g.fillStyle = gr; g.fillRect(p[0] - 240 * q, p[1] - 240 * q, 480 * q, 480 * q);
    g.strokeStyle = 'rgba(190,210,255,.3)'; g.lineWidth = .8; for (const rr of [70, 120, 165]) { g.beginPath(); g.arc(p[0], p[1], rr * q, 0, TAU); g.stroke(); } g.restore(); }
  pol(octo8(0, F + 170, 800, 80), [150, 156, 190]); pol(octo8(0, F + 172, 800, 62), [50, 70, 120]); pol(octo8(0, F + 240, 800, 16), [190, 196, 224]);
  { const p = pr(300, F + 60, 800); g.fillStyle = 'rgb(190,120,70)'; g.fillRect(p[0] - 2, p[1] - 2, 4, 4); }
  /* el quiosco: tejado de zinc de ocho paños */
  { const B = octo8(-1500, F + 390, 550, 290), ap = [-1500, F + 580, 550]; halo(-1500, F, 550, 420, '6,8,20', .6); B.forEach((p, i) => pol([p, B[(i + 1) % 8], ap], hz(i % 2 ? [58, 68, 104] : [44, 52, 84], F + 480))); }
  /* la mesa del roscón: el mantel y lo que queda del anillo */
  { halo(-620, F, 1160, 260, '6,8,20', .6); const p = pr(-620, F + 78, 1160), q = D0 / (D0 + 128 - F - 78); g.fillStyle = 'rgb(150,156,188)'; g.beginPath(); g.arc(p[0], p[1], 170 * q, 0, TAU); g.fill(); g.strokeStyle = 'rgb(176,128,66)'; g.lineWidth = 95 * q; g.beginPath(); g.arc(p[0], p[1], 102 * q, .9, .9 + TAU * .42); g.stroke(); }
  /* las cajoneras en dos filas rectas */
  for (let i = 0; i < 18; i++) { const X = -1900 + (i % 9) * 150, G = i < 9 ? 1040 : 1300; pol([[X - 28, F, G - 36], [X + 28, F, G - 36], [X + 28, F, G + 40], [X - 28, F, G + 40]], [8, 10, 22], .6); caja(X - 22, X + 22, G - 30, G + 30, F, F + 132, [112, 120, 156]); }
  /* los bancos y los naranjos */
  for (const [X, G] of [[-560, 1040], [560, 1040], [-380, 500], [380, 500], [-1900, 1180], [1900, 1180]]) pol([[X - 100, F + 50, G - 22], [X + 100, F + 50, G - 22], [X + 100, F + 50, G + 22], [X - 100, F + 50, G + 22]], [84, 62, 56]);
  for (const [X, G] of [[-2600, 1040], [-2300, 350], [2400, 1080], [2650, 380], [-800, 250], [850, 240]]) { halo(X, F, G, 300, '6,8,20', .55); const p = pr(X, F + 450, G), q = D0 / (D0 + 128 - F - 450); for (let k = 0; k < 9; k++) { const a = r() * TAU, dd = r() * 100 * q; g.fillStyle = k < 5 ? 'rgb(16,30,40)' : 'rgb(26,46,54)'; g.beginPath(); g.arc(p[0] + Math.cos(a) * dd - (k < 5 ? 0 : 14 * q), p[1] + Math.sin(a) * dd - (k < 5 ? 0 : 16 * q), (64 + r() * 56) * q, 0, TAU); g.fill(); } for (let k = 0; k < 6; k++) { g.fillStyle = 'rgb(150,90,50)'; g.fillRect(p[0] + (r() - .5) * 190 * q, p[1] + (r() - .5) * 190 * q, 1.4, 1.4); } }
  /* las farolas: el poste (que delata la altura) y la cabeza encendida */
  for (const [X, G] of LAMP) { lin([X, F, G], [X, F + 400, G], 'rgb(12,14,26)', 1.6); const p = pr(X, F + 400, G); halo(X, F + 400, G, 150, '255,220,160', .8); g.fillStyle = 'rgb(255,240,200)'; g.fillRect(p[0] - 1.6, p[1] - 1.6, 3.2, 3.2); }
  /* --- el Ayuntamiento en picado --- */
  const R0 = -74, wall = nocheColRR([236, 198, 146], .95), stone = nocheColRR([206, 190, 166], 1), trimN = nocheColRR([250, 240, 220], 1.15);
  /* las alas: la fachada (dos pisos de ventanas estrechas, casi todas apagadas), las pilastras que llevan el ojo al punto de fuga, la cornisa que vuela y el faldón de teja hasta la cumbrera, con sus chimeneas */
  for (const sd of [-1, 1]) { const xa = sd < 0 ? -1170 : 320, xb = sd < 0 ? -320 : 1170, N = 20;
    for (let i = 0; i < N; i++) { const y0 = lerp(R0, F, i / N), y1 = lerp(R0, F, (i + 1) / N); pol([[xa, y0, 0], [xb, y0, 0], [xb, y1, 0], [xa, y1, 0]], hz(y1 < F + 380 ? stone : wall, (y0 + y1) / 2, 1.3)); }
    for (let Y = F + 63; Y < F + 380; Y += 63) lin([xa, Y, 0], [xb, Y, 0], 'rgba(10,10,24,.4)', .8); lin([xa, F + 392, 0], [xb, F + 392, 0], cssc(hz(trimN, F + 392)), 2.2); lin([xa, F + 775, 0], [xb, F + 775, 0], cssc(hz(trimN, F + 775)), 1.8);
    for (const x0 of [sd * 1170 - (sd > 0 ? 70 : 0), sd * 360 - (sd > 0 ? 0 : 50)]) pol([[x0, R0, 0], [x0 + (Math.abs(x0) > 800 ? 70 : 50), R0, 0], [x0 + (Math.abs(x0) > 800 ? 70 : 50), F, 0], [x0, F, 0]], hz(trimN, -700), .5);
    for (const [yb, hh] of [[470, 240], [830, 260]]) for (let i = 0; i < 3; i++) { const X = sd * (500 + i * 230), on = r() < .34, Y = F + yb; pol([[X - 60, Y + hh + 12, 0], [X + 60, Y + hh + 12, 0], [X + 60, Y - 12, 0], [X - 60, Y - 12, 0]], hz(trimN, Y), .55); pol([[X - 44, Y + hh, 0], [X + 44, Y + hh, 0], [X + 44, Y, 0], [X - 44, Y, 0]], on ? [250, 200, 126] : [16, 20, 40]); if (on) halo(X, Y + hh / 2, 6, 240, '255,196,120', .3);
      pol([[X - 62, Y - 6, 0], [X + 62, Y - 6, 0], [X + 62, Y - 6, 16], [X - 62, Y - 6, 16]], hz(shc(trimN, .2), Y)); }
    pol([[xa - (sd < 0 ? 40 : 0), R0, -4], [xb + (sd > 0 ? 40 : 0), R0, -4], [xb + (sd > 0 ? 40 : 0), R0, 36], [xa - (sd < 0 ? 40 : 0), R0, 36]], hz(shc(trimN, -.22), R0)); pol([[xa - (sd < 0 ? 40 : 0), R0, 36], [xb + (sd > 0 ? 40 : 0), R0, 36], [xb + (sd > 0 ? 40 : 0), R0 - 46, 30], [xa - (sd < 0 ? 40 : 0), R0 - 46, 30]], hz(shc(trimN, -.35), R0)); lin([xa, R0, 36], [xb, R0, 36], 'rgba(190,206,255,.4)', 1);
    pol([[xa, R0, -6], [xb, R0, -6], [xb, R0 + 52, -124], [xa, R0 + 52, -124]], [54, 36, 52]); for (let k = 1; k < 8; k++) lin([xa, R0 + k * 6.5, -6 - k * 14.7], [xb, R0 + k * 6.5, -6 - k * 14.7], 'rgba(12,8,22,.45)', 1); for (let X = xa + 12; X < xb; X += 24) lin([X, R0, -6], [X, R0 + 52, -124], 'rgba(130,104,130,.14)', 1);
    lin([xa, R0 + 52, -124], [xb, R0 + 52, -124], 'rgba(160,176,230,.5)', 1.3);
    for (const fx of [.3, .72]) { const X = lerp(xa, xb, fx); pol([[X - 18, R0 + 46, -118], [X + 18, R0 + 46, -118], [X + 18, R0 + 82, -118], [X - 18, R0 + 82, -118]], [50, 44, 66]); pol([[X - 18, R0 + 82, -146], [X + 18, R0 + 82, -146], [X + 18, R0 + 82, -118], [X - 18, R0 + 82, -118]], [78, 76, 106]); }
    /* una buhardilla encendida en el faldón */ { const X = lerp(xa, xb, .5); pol([[X - 26, R0 + 12, -30], [X + 26, R0 + 12, -30], [X + 26, R0 + 50, -34], [X - 26, R0 + 50, -34]], [44, 40, 60]); pol([[X - 16, R0 + 18, -29], [X + 16, R0 + 18, -29], [X + 16, R0 + 44, -32], [X - 16, R0 + 44, -32]], [250, 200, 126]); pol([[X - 30, R0 + 50, -26], [X + 30, R0 + 50, -26], [X + 30, R0 + 56, -70], [X - 30, R0 + 56, -70]], [70, 50, 68]); } }
  /* el fuste de la torre, de la línea de la repisa al suelo, hilada a hilada (lo que más marea): la sillería se aprieta hacia el punto de fuga */
  { const N = 26, muro = [78, 86, 130]; for (let i = 0; i < N; i++) { const y0 = lerp(128, F, i / N), y1 = lerp(128, F, (i + 1) / N); pol([[-320, y0, 0], [320, y0, 0], [320, y1, 0], [-320, y1, 0]], mixc(muro, [34, 40, 76], Math.min(1, i / N * 1.5) * .8)); }
    for (let Y = 128, i = 0; Y > F + 60; Y -= 40, i++) { lin([-320, Y, 0], [320, Y, 0], `rgba(8,8,24,${Math.max(.2, .55 - i * .012)})`, 1); if (i < 14) for (let X = -320 + (i % 2) * 42; X < 320; X += 84) lin([X, Y, 0], [X, Y - 40, 0], `rgba(8,8,24,${.32 - i * .018})`, .8); }
    for (const sd of [-1, 1]) for (let Y = 128, i = 0; Y > F + 40; Y -= 42, i++) { const ww = i % 2 ? 34 : 54; pol([[sd * 320, Y, 0], [sd * (320 - ww), Y, 0], [sd * (320 - ww), Y - 40, 0], [sd * 320, Y - 40, 0]], mixc([104, 114, 160], [44, 52, 92], Math.min(1, i / 22))); }
    /* los dos ventanucos con lamas bajo el reloj */ for (const X of [-150, 150]) { pol([[X - 46, -150, 0], [X + 46, -150, 0], [X + 46, -290, 0], [X - 46, -290, 0]], [96, 106, 150]); pol([[X - 36, -160, 0], [X + 36, -160, 0], [X + 36, -290, 0], [X - 36, -290, 0]], [14, 16, 32]); for (let Y = -176; Y > -286; Y -= 18) lin([X - 36, Y, 0], [X + 36, Y, 0], 'rgba(110,120,170,.7)', 1.2); }
    /* la puerta del balcón (encendida), el balcón con su barandilla y su bandera, el portón y sus dos faroles */
    const BY = F + 640; pol([[-70, BY + 270, 0], [70, BY + 270, 0], [70, BY, 0], [-70, BY, 0]], [250, 200, 126]); halo(0, BY + 130, 6, 300, '255,196,120', .4);
    pol([[-120, F + 340, 0], [120, F + 340, 0], [120, F + 54, 0], [-120, F + 54, 0]], [26, 18, 22]);
    pol([[-170, BY, 0], [170, BY, 0], [170, BY, 100], [-170, BY, 100]], hz([116, 122, 156], BY)); pol([[-170, BY, 100], [170, BY, 100], [170, BY - 20, 100], [-170, BY - 20, 100]], hz([60, 64, 92], BY));
    for (let X = -170; X <= 170; X += 22) lin([X, BY, 98], [X, BY + 45, 98], 'rgba(10,10,22,.9)', .9); lin([-170, BY + 45, 98], [170, BY + 45, 98], 'rgb(10,10,22)', 1.6); lin([-170, BY + 45, 98], [-170, BY + 45, 0], 'rgb(10,10,22)', 1.4); lin([170, BY + 45, 98], [170, BY + 45, 0], 'rgb(10,10,22)', 1.4);
    pol([[160, BY + 150, 90], [250, BY + 140, 96], [250, BY + 80, 96], [160, BY + 90, 90]], [150, 40, 50]); lin([160, BY, 90], [160, BY + 160, 90], 'rgb(10,10,22)', 1.2);
    for (const X of [-180, 180]) { const p = pr(X, F + 276, 8); halo(X, F + 276, 8, 190, '255,220,160', .8); g.fillStyle = 'rgb(255,236,190)'; g.fillRect(p[0] - 1.4, p[1] - 2, 2.8, 4); }
    /* la sombra de la repisa en lo alto del fuste */ const gr = g.createLinearGradient(0, 0, 0, 34); gr.addColorStop(0, 'rgba(6,6,18,.8)'); gr.addColorStop(1, 'rgba(6,6,18,0)'); g.fillStyle = gr; g.fillRect(-322, 0, 644, 34); }
  /* el aire: los bordes y el pie de la pintura se van a lo oscuro (solo sobre lo pintado) */
  g.save(); g.globalCompositeOperation = 'source-atop'; { const p = pr(0, F, V), gr = g.createRadialGradient(p[0], p[1] + 120, 260, p[0], p[1] + 120, 1350); gr.addColorStop(0, 'rgba(10,12,26,0)'); gr.addColorStop(1, 'rgba(10,12,26,.66)'); g.fillStyle = gr; g.fillRect(U0, V0, w, h); const gb = g.createLinearGradient(0, 500, 0, 620); gb.addColorStop(0, 'rgba(10,12,26,0)'); gb.addColorStop(1, 'rgba(10,12,26,1)'); g.fillStyle = gb; g.fillRect(U0, 500, w, 120); } g.restore();
  const T = []; for (let k = 0; k < 3; k++) { const q = mk(w * d / 3, h * d); q.getContext('2d').drawImage(c, -k * w * d / 3, 0); T.push(q); } return { T, U0, V0, w, h }; }
function esferaPaintRR() { if (ESFX_RR.muro) return; ESFX_RR.muro = esferaMuroRR(); ESFX_RR.disco = esferaDiscoRR(); ESFX_RR.repisa = esferaRepisaRR(); ESFX_RR.luna = esferaLunaRR(); ESFX_RR.lejos = esferaLejosRR(); ESFX_RR.abismo = esferaAbismoRR(); }
/* la punta del minutero para el minuto m (r: a qué distancia del eje): [x, altura, z] */
function agujaPuntaRR(m, r = 135) { const a = m / 60 * TAU; return [ESF_RR.cx + Math.sin(a) * r, ESF_RR.cy + Math.cos(a) * r, ESF_RR.ZA]; }
/* una aguja de hierro: pts en cm (x a lo ancho, y hacia la punta), girada a (0 = las doce) alrededor del eje */
function esferaAgujaRR(c, s, a, pts, col, dx = 0, dy = 0) { const ca = Math.cos(a), sa = Math.sin(a); ctx.fillStyle = col; ctx.beginPath(); pts.forEach(([x, y], i) => { const X = c[0] + (x * ca + y * sa) * s + dx, Y = c[1] + (x * sa - y * ca) * s + dy; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); ctx.fill(); }
function drawEsferaRR(t, o = {}) { esferaPaintRR(); const E = ESF_RR, X = ESFX_RR, vt = clamp(o.vertigo ?? 0), br = clamp(o.brillo ?? 1), SX = SW / 2 + 4;
  lightsBegin(); T0(); SOL.on = 0;
  /* 1 · los personajes y la utilería, en su capa: se dibujan sobre el lienzo vacío, se tiñen de noche solo ellos y se guardan */
  if (!X.capa || X.capa.width !== cv.width || X.capa.height !== cv.height) X.capa = mk(cv.width, cv.height);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore(); T0();
  if (o.items) o.items(put, t); flush();
  { const a = clamp(o.tinte ?? .46); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (a > .01) { ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = `rgba(14,20,58,${a})`; ctx.fillRect(0, 0, cv.width, cv.height); } ctx.restore();
    const q = X.capa.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(cv, 0, 0); T0(); }
  /* 2 · el cielo: degradado hasta el horizonte de la cámara, estrellas que titilan, la luna y dos jirones de nube */
  const hy = CAM.ty - 34 * vt, ax = CAM.tx - CAM.x * .05 * CAM.zoom + Math.sin(t * .7) * 14 * vt, kA = clamp(.8 + .25 * CAM.zoom, .9, 1.35);
  { const g = ctx.createLinearGradient(0, hy - 900, 0, hy + 40); g.addColorStop(0, 'rgb(8,10,28)'); g.addColorStop(.6, 'rgb(18,24,56)'); g.addColorStop(1, 'rgb(40,50,96)'); ctx.fillStyle = g; ctx.fillRect(-SX, -504, SX * 2, 1008); }
  for (let i = 0; i < 110; i++) { const x = ax + (hsh(i, 61) - .5) * 2300 * kA, y = hy - (30 + hsh(i, 62) ** 1.4 * 900) * kA; if (y < -504 || y > 504 || x < -SX || x > SX) continue; const s = (hsh(i, 63) < .12 ? 2.6 : 1.5) / U * .8;
    ctx.fillStyle = `rgba(${hsh(i, 64) < .2 ? '255,236,210' : '226,234,255'},${(.35 + .6 * hsh(i, 65)) * (.72 + .28 * Math.sin(t * (1.2 + hsh(i, 66) * 2.4) + i))})`; ctx.fillRect(x, y, s, s); }
  if (o.luna !== false) { const L = o.luna && typeof o.luna === 'object' ? o.luna : {}, k = (L.k ?? 1) * kA, x = ax + (L.x ?? 560) * kA, y = hy + (L.y ?? -330) * kA; ctx.drawImage(X.luna.c, x - 90 * k * 1.6, y - 90 * k * 1.6, 180 * k * 1.6, 180 * k * 1.6);
    for (let i = 0; i < 3; i++) { const cx = x + ((t * (5 + i * 2) + i * 260) % 760 - 380) * kA, cy = y + (i * 34 - 20) * kA, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150 * kA); g.addColorStop(0, 'rgba(120,136,196,.2)'); g.addColorStop(1, 'rgba(120,136,196,0)'); ctx.save(); ctx.translate(0, cy); ctx.scale(1, .16); ctx.translate(0, -cy); ctx.fillStyle = g; ctx.fillRect(cx - 150 * kA, cy - 150 * kA, 300 * kA, 300 * kA); ctx.restore(); } }
  /* 3 · detrás: Almagre hasta el horizonte (dos losetas) */
  { const A = X.lejos, w2 = A.w / 2 * kA; for (let k = 0; k < 2; k++) ctx.drawImage(A.T[k], ax + (A.X0 + k * A.w / 2) * kA, hy + A.Y0 * kA, w2 + .5, A.h * kA); ctx.fillStyle = 'rgb(10,12,26)'; const yb = hy + (A.Y0 + A.h) * kA - 1; if (yb < 504) ctx.fillRect(-SX, yb, SX * 2, 504 - yb); }
  /* 4 · abajo: el abismo, anclado a la línea de la repisa en el plano del muro (con el vértigo crece desde ahí y se mece) */
  { const B = X.abismo, a = PJ(0, -E.Y0, E.z), s = PS(E.z) * (1 + .3 * vt), w3 = B.w / 3 * s; ctx.save(); ctx.translate(a[0], a[1]); if (vt > 0) ctx.rotate(Math.sin(t * .9) * .025 * vt); ctx.translate(Math.sin(t * 1.3) * 10 * vt, 0);
    for (let k = 0; k < 3; k++) { const x = (B.U0 + k * B.w / 3) * s; if (x > SX - a[0] + 40 || x + w3 < -SX - a[0] - 40) continue; ctx.drawImage(B.T[k], x, B.V0 * s, w3 + .5, B.h * s); } ctx.restore();
    /* por debajo de la pintura, lo oscuro */ const yb = a[1] + (B.V0 + B.h) * s - 2; if (yb < 504) { ctx.fillStyle = 'rgb(10,12,26)'; ctx.fillRect(-SX, yb, SX * 2, 504 - yb); } }
  /* 5 · la torre: los costados (si la cámara se sale del paño), el muro, el chapitel, la esfera y las agujas */
  for (const [x, vis] of [[E.X0, CAM.x < E.X0], [E.X1, CAM.x > E.X1]]) if (vis) { const P = poly3([[x, -E.Y1, E.z], [x, -E.Y1, E.z + 640], [x, -E.Y0, E.z + 640], [x, -E.Y0, E.z]]); if (P) { ctx.fillStyle = 'rgb(30,36,62)'; ctx.fill(P); } }
  if (PJ(0, -E.Y1, E.z)[1] > -504) { const P = poly3([[-345, -E.Y1, E.z], [345, -E.Y1, E.z], [250, -E.Y1 - 330, E.z + 120], [-250, -E.Y1 - 330, E.z + 120]]); if (P) { ctx.fillStyle = 'rgb(34,24,40)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,130,190,.25)'; ctx.lineWidth = 1.5; for (let k = 1; k < 7; k++) { const a = PJ(-345 + k * 14, -E.Y1 - k * 48, E.z), b = PJ(345 - k * 14, -E.Y1 - k * 48, E.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
  vplane(X.muro, [E.X0, E.z], [E.X1, E.z], -E.Y1, -E.Y0);
  { const c = PJ(E.cx, -E.cy, E.z - .5), s = PS(E.z - .5); ctx.drawImage(X.disco.c, c[0] - 172 * s, c[1] - 172 * s, 344 * s, 344 * s);
    if (br < 1) { ctx.fillStyle = `rgba(20,24,52,${.8 * (1 - br)})`; ctx.beginPath(); ctx.arc(c[0], c[1], 143 * s, 0, TAU); ctx.fill(); }
    const h = (o.h ?? 11 + 40 / 60) % 12, m = o.m ?? 40, aH = h / 12 * TAU, aM = m / 60 * TAU, ch = PJ(E.cx, -E.cy, E.ZA + 4), sh = PS(E.ZA + 4), cm = PJ(E.cx, -E.cy, E.ZA), sM = PS(E.ZA), hierro = 'rgb(22,22,30)', som = 'rgba(70,44,10,.26)';
    const HOR = [[-7, -24], [7, -24], [8, 46], [15, 62], [0, 90], [-15, 62], [-8, 46]], MIN = [[-6, -30], [-11, -34], [-11, -52], [0, -58], [11, -52], [11, -34], [6, -30], [6, 96], [3.2, 124], [0, 135], [-3.2, 124], [-6, 96]];
    esferaAgujaRR(ch, sh, aH, HOR, som, 5 * s, 7 * s); esferaAgujaRR(cm, sM, aM, MIN, som, 7 * s, 10 * s); ctx.fillStyle = som; ctx.beginPath(); ctx.arc(cm[0] + 7 * s, cm[1] + 10 * s, 13 * sM, 0, TAU); ctx.fill();
    esferaAgujaRR(ch, sh, aH, HOR, hierro); esferaAgujaRR(ch, sh, aH, [[-7, -24], [-4.6, -24], [-5.4, 46], [-12, 62], [0, 86], [0, 90], [-15, 62], [-8, 46]], 'rgb(74,84,124)');
    esferaAgujaRR(cm, sM, aM, MIN, hierro); esferaAgujaRR(cm, sM, aM, [[-6, -30], [-3.8, -30], [-3.8, 96], [-1.6, 124], [0, 132], [0, 135], [-3.2, 124], [-6, 96]], 'rgb(74,84,124)');
    ctx.fillStyle = hierro; ctx.beginPath(); ctx.arc(cm[0], cm[1], 13 * sM, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,120,62)'; ctx.beginPath(); ctx.arc(cm[0], cm[1], 5.5 * sM, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,200,.7)'; ctx.beginPath(); ctx.arc(cm[0] - 1.6 * sM, cm[1] - 1.8 * sM, 1.6 * sM, 0, TAU); ctx.fill(); }
  /* 6 · la repisa: las ménsulas, la losa (antes que quien la pisa) y el canto */
  { const C = E.cornisa, m1 = [44, 50, 86], m2 = [70, 80, 124]; for (const x of [-260, -130, 0, 130, 260]) box3({ x0: x - 13, x1: x + 13, y0: -E.Y0, y1: -E.Y0 + 30, z0: C.z0 + 24, z1: C.z1 }, { front: m2, left: m1, right: m1, bottom: [24, 28, 52] });
    box3({ x0: -326, x1: 326, y0: -C.y, y1: -E.Y0, z0: C.z0, z1: C.z1 }, { top: X.repisa.top, front: X.repisa.fr, bottom: [22, 26, 48], left: [40, 46, 80], right: [40, 46, 80] });
    if (o.paloma !== false) { /* una paloma dormida, hecha una bola, en la punta de la izquierda */ const p = PJ(-286, -C.y, 868), s = PS(868); ctx.fillStyle = 'rgba(6,6,18,.45)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 10 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(70,78,112)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - (6.5 + .35 * Math.sin(t * 1.6)) * s, 9 * s, (6.5 + .35 * Math.sin(t * 1.6)) * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(96,106,146)'; ctx.beginPath(); ctx.ellipse(p[0] - 3 * s, p[1] - 9 * s, 5 * s, 3.4 * s, -.3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(52,58,88)'; ctx.beginPath(); ctx.ellipse(p[0] + 7 * s, p[1] - 5 * s, 5 * s, 2 * s, .35, 0, TAU); ctx.fill(); } }
  /* 7 · la capa de los personajes, encima; después lo que no se tiñe (o.fx) y las luces (el halo de la esfera va horneado en el muro: una capa LGT encendida solo por él costaba 3 ms) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(X.capa, 0, 0); ctx.restore(); T0();
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1); }
