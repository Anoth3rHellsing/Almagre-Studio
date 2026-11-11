/* =====================================================================
   EL JURAMENTO ROTO · EL PORCHE DE VELILLA (el pueblo donde los tres crecieron y juraron)
   La casa de Candela de niña: porche de madera con barandilla, tres escalones y, a la izquierda, el farol del juramento.
   Planta (cm; la cámara mira hacia +z; el patio está en y 0):
     · la fachada en z 1500 (x −650…650), de tablas; el hastial mira a la cámara con la cumbrera en y −700 y el ojo de buey del desván en (0, −545);
     · el porche: tarima en y −55 de z 1250 a 1500; cuatro postes en z 1256 (x −640, −150, 150, 640) y su tejadillo de y −335 (pared) a −305 (frente);
       barandilla de 45 cm sobre la tarima con el hueco de la escalera (x −110…110); tres escalones de 40 cm (z 1130…1250, 18 cm de alto cada uno);
     · la puerta en x −55…55 (y −55…−265); las ventanas en x −500…−260 y 260…500 (y −150…−320);
     · el farol del juramento en (−330, z 1080): poste de 210 cm y el farol entre y −210 y −262;
     · el árbol en (1000, z 1260); valla de estacas a los lados (x ±950, z 650…1650); al fondo el pueblo (z 3600…5200) y las colinas con pinos.
   drawPorche(t, o): o.hour (la hora; usa oriLight), o.snow (0…1 nieve en el suelo y en los tejados), o.fall (0…1 nieve que cae), o.old (0…1 abandonada:
     tablas en las ventanas, barandilla rota, puerta entornada, sin luz), o.lit (ventanas 0…1), o.lamp (farol 0…1), o.lampBurst (0…1: el farol estalla),
     o.moon (false o {x, y, r, col, k}), o.season ('invierno' | 'primavera' | 'verano'), o.wind, o.mist, o.items(put, t), o.fx0(t) (antes del tinte), o.fx(t) (encima).
   Personajes: en el patio y 0 (z 650…1120); en la tarima y 55 (z 1270…1480); en los escalones y 18 (z 1150), 36 (z 1190) y 54 (z 1230), con `zs` por debajo del frente del escalón (1131, 1171, 1211) para que su huella no lo tape; sentado en el borde, y 55 (z 1262).
   ===================================================================== */
const PRC = { Z: 1500, X: 650, DECK: -55, DZ: 1250, POSTS: [-640, -150, 150, 640], STEPS: { x0: -110, x1: 110, z0: 1130, z1: 1250 }, DOOR: [-55, 55], WINS: [[-500, -260], [260, 500]],
  LAMP: { x: -330, z: 1080, h: 210 }, TREE: { x: 1000, z: 1260 }, RIDGE: -700, EAVE: -400 };
const PRX = {};
/* ---------- pintores (una vez) ---------- */
/* tablas horizontales de la fachada: nueva (blanco roto y azul) o vieja (gris, desconchada, con manchas de lluvia) */
function prcSiding(old) {
  const w = 1300, h = 720, T = tex(w, h, 1.1), g = T.g, r = mulberry32(old ? 7102 : 7101), BH = 24, base = old ? [150, 150, 146] : [214, 226, 232];
  for (let y = 0; y < h; y += BH) { const c = shc(base, (r() - .5) * .06), gr = g.createLinearGradient(0, y, 0, y + BH); gr.addColorStop(0, cssc(shc(c, .1))); gr.addColorStop(.75, cssc(c)); gr.addColorStop(1, cssc(shc(c, -.25)));
    g.fillStyle = gr; g.fillRect(0, y, w, BH); g.fillStyle = 'rgba(40,40,50,.35)'; g.fillRect(0, y + BH - 1.4, w, 1.4);
    for (let x = r() * 300; x < w; x += 260 + r() * 240) { g.fillStyle = 'rgba(40,40,50,.3)'; g.fillRect(x, y, 1, BH); }
    if (old) for (let i = 0; i < 5; i++) { const x = r() * w, ww = 10 + r() * 50; g.fillStyle = `rgba(150,112,76,${.4 + r() * .4})`; g.fillRect(x, y + 3 + r() * 8, ww, 4 + r() * 8); } }
  if (old) for (let i = 0; i < 26; i++) { const x = r() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(70,60,50,.25)'); gr.addColorStop(1, 'rgba(70,60,50,0)'); g.fillStyle = gr; g.fillRect(x, r() * h * .4, 6 + r() * 16, h * (.3 + r() * .5)); }
  const gb = g.createLinearGradient(0, h - 120, 0, h); gb.addColorStop(0, 'rgba(60,70,50,0)'); gb.addColorStop(1, `rgba(60,70,50,${old ? .45 : .15})`); g.fillStyle = gb; g.fillRect(0, h - 120, w, 120);
  wcTex(g, T.c.width, T.c.height, .3, .22); return T;
}
/* tejas de madera (los faldones y el tejadillo del porche) */
function prcShingles(old) {
  const w = 700, h = 500, T = tex(w, h, 1.1), g = T.g, r = mulberry32(old ? 7112 : 7111), SH = 26;
  g.fillStyle = old ? 'rgb(70,60,58)' : 'rgb(96,60,56)'; g.fillRect(0, 0, w, h);
  for (let y = 0, k = 0; y < h; y += SH, k++) for (let x = -(k % 2) * 20; x < w; x += 40) { if (old && r() < .08) continue; const c = shc(old ? [104, 92, 86] : [150, 76, 62], (r() - .5) * .18); g.fillStyle = cssc(c); g.fillRect(x + 1, y + 1, 38, SH - 2); g.fillStyle = 'rgba(30,20,20,.35)'; g.fillRect(x + 1, y + SH - 4, 38, 3); }
  wcTex(g, T.c.width, T.c.height, .3, .25); return T;
}
/* la nieve vista desde arriba: blanca con huellas de luz azul */
function prcSnow() {
  const T = tex(900, 900, .8), g = T.g, r = mulberry32(7121); g.fillStyle = 'rgb(236,240,248)'; g.fillRect(0, 0, 900, 900);
  for (let i = 0; i < 60; i++) { const x = r() * 900, y = r() * 900, rr = 40 + r() * 120, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${r() < .5 ? '190,204,232' : '255,255,255'},.5)`); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  /* las ondas que deja el viento (cresta blanca, sombra azul) */
  g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = r() * 900, y = r() * 900, L = 60 + r() * 160, b = (r() - .5) * 30; g.lineWidth = 3 + r() * 3; g.strokeStyle = 'rgba(150,170,214,.2)'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y + b, x + L, y); g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(x, y - 2.5); g.quadraticCurveTo(x + L / 2, y + b - 2.5, x + L, y - 2.5); g.stroke(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '170,186,220'},${.3 + r() * .4})`; g.fillRect(r() * 900, r() * 900, 1.4, 1.4); }
  return T;
}
/* el camino pisado en la nieve del jardín (x −500…400, z 250…1150): de la escalera hacia el pueblo y un desvío al farol; huellas de bota y la nieve apretada */
function prcHuellas() {
  const w = 900, h = 900, T = tex(w, h, .6), g = T.g, r = mulberry32(7122), U_ = x => x + 500, V_ = z => 1150 - z;
  const paths = [[[0, 1130], [20, 950], [-30, 700], [10, 400], [0, 250]], [[-20, 1000], [-200, 1040], [-330, 1060]], [[30, 1120], [160, 900], [380, 700]]];
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [k, P] of paths.entries()) { for (const [lw, col] of [[k ? 70 : 120, 'rgba(176,190,222,.35)'], [k ? 34 : 60, 'rgba(160,170,196,.3)']]) { g.lineWidth = lw; g.strokeStyle = col; g.beginPath(); P.forEach(([x, z], i) => i ? g.lineTo(U_(x), V_(z)) : g.moveTo(U_(x), V_(z))); g.stroke(); }
    for (let s = 0; s < P.length - 1; s++) { const [ax, az] = P[s], [bx, bz] = P[s + 1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, n = Math.floor(L / 30);
      for (let i = 0; i < n; i++) { const u = i / n, sd = i % 2 ? 1 : -1, ln = k ? 0 : (r() - .5) * 30, x = U_(ax + (bx - ax) * u - uz * (sd * 8 + ln)), y = V_(az + (bz - az) * u + ux * (sd * 8 + ln)); g.save(); g.translate(x, y); g.rotate(Math.atan2(-uz, ux) + PI / 2 + (r() - .5) * .3);
        g.fillStyle = 'rgba(110,126,170,.42)'; g.beginPath(); g.ellipse(0, -2, 4.5, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, 6.5, 3.6, 3.6, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(-1.5, -4, 2, 3, 0, 0, TAU); g.fill(); g.restore(); } } }
  const fade = g.createLinearGradient(0, 0, 0, h); fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(.85, 'rgba(0,0,0,1)'); fade.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = fade; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
  return T;
}
/* un árbol de jardín: ramas recursivas; kind 'bare' (invierno), 'bloom' (primavera: flores rosas), 'leaf' (verano) */
function prcTree(kind) {
  const S = spr([-520, -960, 520, 8], .7), g = S.g, r = mulberry32(7131), tips = [];
  const br = (x, y, a, L, w, d) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; g.strokeStyle = 'rgb(76,58,48)'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + (r() - .5) * L * .2, (y + y2) / 2, x2, y2); g.stroke();
    if (d > 5 || L < 20) { tips.push([x2, y2]); return; } const n = d < 2 ? 2 : 2 + (r() < .4 ? 1 : 0); for (let i = 0; i < n; i++) br(x2, y2, a + (i - (n - 1) / 2) * (.5 + r() * .3) + (r() - .5) * .3, L * (.68 + r() * .14), w * .66, d + 1); };
  br(0, 0, -PI / 2 + .05, 230, 34, 0);
  if (kind === 'bloom') for (const [x, y] of tips) for (let k = 0; k < 5; k++) { g.fillStyle = cssc(pick3(r, [[250, 196, 214], [255, 220, 230], [236, 150, 186]]), .9); g.beginPath(); g.arc(x + (r() - .5) * 40, y + (r() - .5) * 30, 5 + r() * 6, 0, TAU); g.fill(); }
  if (kind === 'leaf') for (const [x, y] of tips) wcWash(g, ellP(x, y, 40 + r() * 20, 30 + r() * 16, 12), pick3(r, [[214, 140, 60], [196, 100, 50], [230, 180, 80], [150, 150, 70]]), .55, { reserve: false, seed: x + y, amt: 3, edge: false });
  wcTex(g, S.c.width, S.c.height, .3, .25); S.tips = tips; return S;
}
/* el pueblo del fondo: casitas de colores en la ladera; guarda sus ventanas para encenderlas de noche */
function prcVillage() {
  const S = spr([-6000, -1400, 6000, 20], .12), g = S.g, r = mulberry32(7141), wins = [];
  g.fillStyle = 'rgb(140,150,160)'; g.beginPath(); g.moveTo(-6000, 20); for (let x = -6000; x <= 6000; x += 200) g.lineTo(x, -500 - 260 * Math.sin(x * .0005) - 140 * Math.sin(x * .0013 + 1)); g.lineTo(6000, 20); g.closePath(); g.fill();
  for (let i = 0; i < 46; i++) { const x = -5600 + r() * 11200, y = -260 - r() * 240 - 200 * (1 - Math.abs(x) / 6000), w = 220 + r() * 220, h = 200 + r() * 180;
    g.fillStyle = cssc(pick3(r, [[240, 224, 196], [236, 200, 160], [214, 222, 230], [226, 190, 176], [200, 214, 196]])); g.fillRect(x, y - h, w, h);
    g.fillStyle = cssc(pick3(r, [[120, 64, 56], [96, 70, 66], [140, 80, 60]])); g.beginPath(); g.moveTo(x - 24, y - h); g.lineTo(x + w / 2, y - h - 130); g.lineTo(x + w + 24, y - h); g.closePath(); g.fill();
    g.fillStyle = 'rgb(110,90,80)'; g.fillRect(x + w * .7, y - h - 110, 30, 70);
    for (let k = 0; k < 2; k++) { const wx = x + 40 + k * (w - 110), wy = y - h + 60; g.fillStyle = 'rgb(70,70,90)'; g.fillRect(wx, wy, 34, 44); wins.push([wx + 17, wy + 22, r() < .7]); } }
  for (let i = 0; i < 60; i++) { const x = -6000 + r() * 12000, y = -560 - 260 * Math.sin(x * .0005) - 140 * Math.sin(x * .0013 + 1) + 40, h = 160 + r() * 200; g.fillStyle = cssc(pick3(r, [[60, 90, 76], [50, 80, 70], [70, 100, 84]])); g.beginPath(); g.moveTo(x - h * .3, y); g.lineTo(x, y - h); g.lineTo(x + h * .3, y); g.closePath(); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .3, .2); S.wins = wins; return S;
}
/* la celosía de madera bajo la tarima */
function prcLattice() { const T = tex(1300, 60, 1), g = T.g; g.fillStyle = 'rgb(46,40,40)'; g.fillRect(0, 0, 1300, 60); g.strokeStyle = 'rgb(206,206,200)'; g.lineWidth = 3; for (let x = -60; x < 1360; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 60, 60); g.moveTo(x + 60, 0); g.lineTo(x, 60); g.stroke(); } g.fillStyle = 'rgb(220,220,214)'; g.fillRect(0, 0, 1300, 5); g.fillRect(0, 55, 1300, 5); return T; }
function porchePaint() {
  PRX.siding = [prcSiding(0), prcSiding(1)]; PRX.shingles = [prcShingles(0), prcShingles(1)]; PRX.snow = prcSnow();
  PRX.deck = matWood(1300, 250, { seed: 7151, c: [176, 140, 100], plank: 14, scratch: 50 }); texShade(PRX.deck, [90, 70, 60], .12);
  PRX.deckOld = matWood(1300, 250, { seed: 7152, c: [130, 116, 100], plank: 14, scratch: 80 }); texShade(PRX.deckOld, [60, 56, 60], .25);
  PRX.grass = matGrass(1400, 1400, { seed: 7153, c: [96, 132, 70] }); PRX.yard = matGravel(500, 500, { seed: 7154, c: [150, 130, 100], edges: false, leaves: 4000 });
  PRX.tree = { bare: prcTree('bare'), bloom: prcTree('bloom'), leaf: prcTree('leaf') }; PRX.village = prcVillage(); PRX.lattice = prcLattice(); PRX.huellas = prcHuellas();
  texDesgaste(PRX.siding[0], { seed: 7161, ao: [60, 0, 0, 0], aoA: .3, mugre: 70, mugreA: .3, regueros: 14, regY: 300, rozaduras: { y: 560, h: 30, n: 40 } }); texDesgaste(PRX.siding[1], { seed: 7162, ao: [80, 0, 0, 0], mugre: 110, mugreA: .45, manchas: 10 });
}
/* ---------- piezas vivas ---------- */
/* el farol del juramento: poste de hierro, farol de cuatro cristales; k encendido, burst (0…1) estalla */
function prcLamp(t, o) {
  const L = PRC.LAMP, s = PS(L.z), base = PJ(L.x, 0, L.z), top = PJ(L.x, -L.h, L.z), k = clamp(o.lamp ?? 0), bu = clamp(o.lampBurst ?? 0), old = clamp(o.old ?? 0);
  ctx.fillStyle = 'rgb(40,38,42)'; ctx.fillRect(base[0] - 5 * s, top[1], 10 * s, base[1] - top[1]); ctx.fillRect(base[0] - 14 * s, base[1] - 10 * s, 28 * s, 10 * s);
  ctx.fillRect(base[0] - 9 * s, top[1] - 4 * s, 18 * s, 6 * s);
  const c = PJ(L.x, -L.h - 26, L.z), gl = [c[0] - 13 * s, c[1] - 22 * s, 26 * s, 44 * s];
  if (bu < .5) { const glass = () => { ctx.fillStyle = k > .02 ? cssc(mixc([90, 90, 96], [255, 226, 150], k), .95) : cssc(mixc([150, 170, 190], [90, 86, 80], old), .8); ctx.fillRect(...gl);
      if (k > .02) { ctx.fillStyle = `rgba(255,250,220,${k})`; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 4 * s, 4 * s, 9 * s * (.9 + .1 * Math.sin(t * 17)), 0, 0, TAU); ctx.fill(); } };
    glass(); if (k > .02) EMIT.push(glass); }
  else { ctx.fillStyle = 'rgb(30,28,30)'; ctx.fillRect(gl[0], gl[1] + gl[3] * .7, gl[2], gl[3] * .3); }
  ctx.strokeStyle = 'rgb(36,34,38)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(...gl); ctx.beginPath(); ctx.moveTo(c[0], gl[1]); ctx.lineTo(c[0], gl[1] + gl[3]); ctx.stroke();
  ctx.fillStyle = 'rgb(36,34,38)'; ctx.beginPath(); ctx.moveTo(c[0] - 20 * s, gl[1]); ctx.lineTo(c[0], gl[1] - 16 * s); ctx.lineTo(c[0] + 20 * s, gl[1]); ctx.closePath(); ctx.fill(); ctx.fillRect(c[0] - 3 * s, gl[1] - 24 * s, 6 * s, 8 * s);
  if ((o.snow ?? 0) > .05) { ctx.fillStyle = 'rgba(244,248,255,.95)'; ctx.beginPath(); ctx.ellipse(c[0], gl[1] - 10 * s, 18 * s * o.snow, 6 * s, 0, PI, TAU); ctx.fill(); }
  if (k > .02 && bu < .5) { LGT(c[0], c[1], 380 * s, '255,200,120', .6 * k); LGT(c[0], c[1] + 200 * s, 220 * s, '255,190,110', .3 * k); LGF(c[0], c[1], 50 * s, '255,236,190', .45 * k);
    /* el charco de luz del farol en el suelo (después del velo, como lo que brilla) */
    if (L.z - CAM.z > 40) EMIT.push(() => { const g0 = PJ(L.x, -.5, L.z), rx = 300 * s, ry = rx * clamp(Math.abs(CAM.y) / Math.max(60, L.z - CAM.z), .08, .6); if (g0[0] + rx < -SW / 2 || g0[0] - rx > SW / 2) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(g0[0], g0[1]); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(255,190,110,${.32 * k})`); gr.addColorStop(.5, `rgba(255,170,90,${.12 * k})`); gr.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); }); }
  if (bu > 0 && bu < 1) { LGF(c[0], c[1], 400 * s * (1 - bu), '255,240,200', 1.2 * (1 - bu)); for (let i = 0; i < 16; i++) { const an = hsh(i, 1) * TAU, d = bu * (60 + hsh(i, 2) * 140) * s; ctx.fillStyle = `rgba(220,236,250,${1 - bu})`; ctx.fillRect(c[0] + Math.cos(an) * d, c[1] + Math.sin(an) * d + bu * bu * 80 * s, 3 * s, 3 * s); } }
}
/* una ventana de la fachada (z de la pared): vidrio, cortinas, contraventanas; lit 0…1; old 0…1 (tablas clavadas) */
function prcWindow(t, x0, x1, o, night) {
  const z = PRC.Z - 1, y0 = -320, y1 = -150, a = PJ(x0, y0, z), b = PJ(x1, y1, z), s = PS(z), w = b[0] - a[0], h = b[1] - a[1], lit = clamp(o.lit ?? 0) * (1 - clamp(o.old ?? 0)), old = clamp(o.old ?? 0);
  const pane = () => { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); if (lit > .02) { g.addColorStop(0, cssc(mixc([60, 66, 90], [255, 214, 140], lit))); g.addColorStop(1, cssc(mixc([40, 44, 60], [236, 160, 90], lit))); } else { g.addColorStop(0, 'rgb(120,140,170)'); g.addColorStop(1, 'rgb(50,56,74)'); }
    ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
    ctx.fillStyle = lit > .02 ? 'rgba(200,80,70,.8)' : 'rgba(120,60,60,.6)'; ctx.fillRect(a[0], a[1], w * .2, h); ctx.fillRect(b[0] - w * .2, a[1], w * .2, h);
    ctx.strokeStyle = 'rgb(240,236,226)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.strokeRect(a[0], a[1], w, h); ctx.beginPath(); ctx.moveTo(a[0] + w / 2, a[1]); ctx.lineTo(a[0] + w / 2, b[1]); ctx.moveTo(a[0], a[1] + h / 2); ctx.lineTo(b[0], a[1] + h / 2); ctx.stroke(); };
  if (old < .5) { pane(); if (lit > .02 && night > .2) { EMIT.push(pane); LGT(a[0] + w / 2, a[1] + h / 2, w * 1.6, '255,190,110', .45 * lit);
      /* la luz de la ventana tendida en la tarima */
      EMIT.push(() => { const P = poly3([[x0, PRC.DECK - .5, PRC.Z - 2], [x1, PRC.DECK - .5, PRC.Z - 2], [x1 + 60, PRC.DECK - .5, PRC.DZ + 30], [x0 - 60, PRC.DECK - .5, PRC.DZ + 30]]); if (!P) return; const p = PJ((x0 + x1) / 2, PRC.DECK, PRC.Z), q = PJ((x0 + x1) / 2, PRC.DECK, PRC.DZ + 30), gr = ctx.createLinearGradient(p[0], p[1], q[0], q[1]); gr.addColorStop(0, `rgba(255,190,110,${.28 * lit})`); gr.addColorStop(1, 'rgba(255,190,110,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gr; ctx.fill(P); ctx.restore(); }); }
    else reflejoVidrio([[x0, y0, z - 1], [x1, y0, z - 1], [x1, y1, z - 1], [x0, y1, z - 1]], { sky: [214, 226, 240], a: .55 }); }
  else { ctx.fillStyle = 'rgb(26,24,30)'; ctx.fillRect(a[0], a[1], w, h); ctx.strokeStyle = 'rgb(200,196,186)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.strokeRect(a[0], a[1], w, h); }
  for (const sd of [-1, 1]) { const sx = sd < 0 ? a[0] - w * .34 : b[0] + 2 * s; ctx.fillStyle = cssc(mixc([60, 100, 130], [90, 96, 100], old)); ctx.fillRect(sx, a[1] - 4 * s, w * .32, h + 8 * s); ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 1; k < 8; k++) ctx.fillRect(sx + 3 * s, a[1] + k * h / 8, w * .32 - 6 * s, 1.5 * s); }
  if (old > .02) { ctx.globalAlpha = old; for (const [dy, rot] of [[.25, .12], [.55, -.08], [.8, .05]]) { ctx.save(); ctx.translate(a[0] + w / 2, a[1] + h * dy); ctx.rotate(rot); ctx.fillStyle = 'rgb(130,110,90)'; ctx.fillRect(-w * .62, -9 * s, w * 1.24, 18 * s); ctx.fillStyle = 'rgba(60,46,36,.6)'; ctx.fillRect(-w * .62, 7 * s, w * 1.24, 2 * s); ctx.fillStyle = 'rgb(60,60,64)'; for (const ex of [-.52, .52]) { ctx.beginPath(); ctx.arc(ex * w, 0, 2 * s, 0, TAU); ctx.fill(); } ctx.restore(); } ctx.globalAlpha = 1; }
  ctx.fillStyle = 'rgb(236,232,222)'; ctx.fillRect(a[0] - 8 * s, b[1], w + 16 * s, 8 * s);
  if ((o.snow ?? 0) > .05) { ctx.fillStyle = 'rgba(244,248,255,.95)'; ctx.fillRect(a[0] - 8 * s, b[1] - 5 * s * o.snow, w + 16 * s, 5 * s * o.snow); }
}
/* ---------- el porche entero ---------- */
function drawPorche(t, o = {}) {
  lightsBegin(); T0(); EMIT = [];
  const put = putz;
  const h = o.hour ?? 21, L = oriLight(h, o.storm ?? 0), snow = clamp(o.snow ?? 0), old = clamp(o.old ?? 0), wind = o.wind ?? .2, season = o.season ?? 'invierno';
  GLOWK = clamp(L.night * 1.15 + .1);
  /* el cielo, las estrellas, la luna */
  const hz = cielo(L.top, L.bot); estrellas(t, clamp((L.night - .4) * 1.6), toPx([0, PJ(0, 0, 1e6)[1]])[1]);
  if (o.moon !== false && (o.moon || L.night > .5)) lunaCielo(t, { x: -2600, y: -15000, r: 30, ...(o.moon || {}), sky: cssc(L.top) });
  /* el fondo: colinas con pinos y el pueblo, que de noche enciende sus ventanas */
  bill(PRX.village, 0, 0, 5200, { k: 1 });
  /* sus ventanas brillan encima del tinte, pero recortadas por la silueta de la casa (que está delante) */
  if (L.night > .3) { const S = PRX.village, s = PS(5200), list = S.wins.filter(w => w[2]).map(([wx, wy]) => PJ(wx, wy, 5200)), polys = [];
    for (const poly of [[[-PRC.X - 40, 0, PRC.DZ], [PRC.X + 40, 0, PRC.DZ], [PRC.X + 40, -345, PRC.DZ], [-PRC.X - 40, -345, PRC.DZ]], [[-PRC.X - 40, 0, PRC.Z], [PRC.X + 40, 0, PRC.Z], [PRC.X + 40, PRC.EAVE + 30, PRC.Z], [0, PRC.RIDGE - 40, PRC.Z], [-PRC.X - 40, PRC.EAVE + 30, PRC.Z]], [[300, -560, PRC.Z + 60], [460, -560, PRC.Z + 60], [460, -790, PRC.Z + 60], [300, -790, PRC.Z + 60]]]) { const P = poly3(poly); if (P) polys.push(P); }
    EMIT.push(() => { const M = ctx.getTransform(); ctx.fillStyle = `rgba(255,206,130,${Math.min(1, (L.night - .3) * 1.3)})`;
      for (const p of list) { const d = M.transformPoint(new DOMPoint(p[0], p[1])); if (polys.some(P => ctx.isPointInPath(P, d.x, d.y))) continue; ctx.fillRect(p[0] - 15 * s, p[1] - 20 * s, 30 * s, 40 * s); } }); }
  for (let k = Math.floor((CAM.x - 8000) / 1400); k * 1400 < CAM.x + 8000; k++) hplane(PRX.grass, k * 1400, k * 1400 + 1400, 0, 5200, 0);
  if (snow > .01) { ctx.globalAlpha = snow; for (let k = Math.floor((CAM.x - 8000) / 900); k * 900 < CAM.x + 8000; k++) hplane(PRX.snow, k * 900, k * 900 + 900, 0, 5200, -.3); if (PRX.huellas) hplane(PRX.huellas, -500, 400, 250, 1150, -.4); ctx.globalAlpha = 1; }
  else if (season !== 'invierno') for (const sx of [-1, 1]) put(1110, () => hierbaViento(t, sx < 0 ? -940 : 130, sx < 0 ? -130 : 940, 1110, { n: 16, h: 16, dz: 20, seed: sx + 3 }));
  /* el sendero de losas hasta la escalera */
  for (let i = 0; i < 6; i++) { const z = 1090 - i * 120, x = Math.sin(i * .9) * 30; put(z + 30, () => { const P = poly3(Array.from({ length: 12 }, (_, j) => { const a = j / 12 * TAU; return [x + Math.cos(a) * 58, -.6, z + Math.sin(a) * 34]; })); if (P) { ctx.fillStyle = cssc(mixc([150, 146, 140], [226, 232, 244], snow * .8)); ctx.fill(P); ctx.strokeStyle = 'rgba(60,56,60,.35)'; ctx.lineWidth = 1; ctx.stroke(P); } }); }
  /* las vallas de estacas */
  for (const sx of [-1, 1]) for (let z = 650; z <= 1650; z += 50) put(z, () => { const x = sx * 950, a = PJ(x, -95, z), b = PJ(x, 0, z), s = PS(z), broken = old > .3 && hsh(z, sx) < .25; if (broken) return;
    ctx.fillStyle = cssc(mixc([236, 232, 222], [150, 146, 136], old)); ctx.beginPath(); ctx.moveTo(a[0] - 5 * s, a[1] + 8 * s); ctx.lineTo(a[0], a[1]); ctx.lineTo(a[0] + 5 * s, a[1] + 8 * s); ctx.lineTo(b[0] + 5 * s, b[1]); ctx.lineTo(b[0] - 5 * s, b[1]); ctx.fill();
    if (snow > .05) { ctx.fillStyle = 'rgba(246,250,255,.95)'; ctx.fillRect(a[0] - 5 * s, a[1] + 2 * s, 10 * s, 5 * s * snow); } });
  for (const sx of [-1, 1]) for (const y of [-30, -70]) put(1650, () => { const A = PJ(sx * 950, y, 650), B = PJ(sx * 950, y, 1650); ctx.strokeStyle = cssc(mixc([226, 222, 212], [140, 136, 126], old)); ctx.lineWidth = Math.max(1, 5 * PS(1150)); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); });
  /* el árbol */
  put(PRC.TREE.z, () => { const S = season === 'primavera' ? PRX.tree.bloom : season === 'verano' ? PRX.tree.leaf : PRX.tree.bare; oriSway(S, PRC.TREE.x, PRC.TREE.z, wind, t);
    if (snow > .1 && season === 'invierno') for (const [x, y] of S.tips) { if (hsh(x, y) > .5) continue; const p = PJ(PRC.TREE.x + x, y, PRC.TREE.z), s = PS(PRC.TREE.z); ctx.fillStyle = `rgba(246,250,255,${.9 * snow})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 3.5 * s, 0, PI, TAU); ctx.fill(); } });
  /* la casa: la fachada con su hastial */
  const Z = PRC.Z, X = PRC.X, wall = PRX.siding[old > .5 ? 1 : 0];
  { const P = poly3([[-X, 0, Z], [X, 0, Z], [X, PRC.EAVE, Z], [0, PRC.RIDGE, Z], [-X, PRC.EAVE, Z]]); if (P) { ctx.save(); ctx.clip(P); vplane(wall, [-X, Z], [X, Z], PRC.RIDGE, 0); ctx.restore(); } }
  /* el alero del hastial con su nieve, la chimenea y el ojo de buey */
  { const s = PS(Z); for (const sd of [-1, 1]) { const a = PJ(sd * (X + 40), PRC.EAVE + 20, Z - 4), b = PJ(0, PRC.RIDGE - 22, Z - 4); ctx.strokeStyle = cssc(mixc([110, 60, 54], [80, 72, 70], old)); ctx.lineWidth = Math.max(2, 26 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (snow > .05) { ctx.strokeStyle = `rgba(246,250,255,${snow})`; ctx.lineWidth = Math.max(2, 14 * s * snow); ctx.beginPath(); ctx.moveTo(a[0], a[1] - 12 * s); ctx.lineTo(b[0], b[1] - 12 * s); ctx.stroke(); } }
    const ch = PJ(330, -760, Z + 60), chb = PJ(430, -560, Z + 60); ctx.fillStyle = cssc(mixc([150, 80, 66], [100, 90, 88], old)); ctx.fillRect(ch[0], ch[1], chb[0] - ch[0], chb[1] - ch[1]); if (snow > .05) { ctx.fillStyle = 'rgba(246,250,255,.95)'; ctx.fillRect(ch[0] - 3 * s, ch[1] - 7 * s * snow, chb[0] - ch[0] + 6 * s, 8 * s * snow); }
    if (old < .5 && (o.smoke ?? (L.night > .3 ? 1 : .4)) > .05) oriSmoke(t, 380, -780, Z + 60, (o.smoke ?? .8), wind);
    const ob = PJ(0, -545, Z - 1), lit = clamp(o.lit ?? 0) * (1 - old); ctx.fillStyle = lit > .02 ? `rgb(${lerp(70, 250, lit)},${lerp(70, 200, lit)},${lerp(90, 120, lit)})` : 'rgb(60,66,84)'; ctx.beginPath(); ctx.arc(ob[0], ob[1], 46 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(240,236,226)'; ctx.lineWidth = Math.max(1, 7 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ob[0] - 46 * s, ob[1]); ctx.lineTo(ob[0] + 46 * s, ob[1]); ctx.moveTo(ob[0], ob[1] - 46 * s); ctx.lineTo(ob[0], ob[1] + 46 * s); ctx.stroke(); }
  /* ventanas y puerta */
  for (const [x0, x1] of PRC.WINS) prcWindow(t, x0, x1, o, L.night);
  /* la sombra del tejadillo del porche en la fachada */
  { const a = PJ(0, -340, Z - 2), b = PJ(0, -170, Z - 2), P = poly3([[-X, -340, Z - 2], [X, -340, Z - 2], [X, -170, Z - 2], [-X, -170, Z - 2]]); if (P) { const gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(30,26,40,.42)'); gr.addColorStop(1, 'rgba(30,26,40,0)'); ctx.fillStyle = gr; ctx.fill(P); } }
  { const z = Z - 1, a = PJ(PRC.DOOR[0], -265, z), b = PJ(PRC.DOOR[1], PRC.DECK, z), s = PS(z), w = b[0] - a[0], hh = b[1] - a[1];
    ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, w + 16 * s, hh + 8 * s);
    if (old > .5) { ctx.fillStyle = 'rgb(16,14,20)'; ctx.fillRect(a[0], a[1], w, hh); ctx.fillStyle = 'rgb(96,70,60)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + w * .35, a[1] + 6 * s); ctx.lineTo(a[0] + w * .35, b[1] + 4 * s); ctx.lineTo(a[0], b[1]); ctx.fill(); }
    else { ctx.fillStyle = 'rgb(150,60,54)'; ctx.fillRect(a[0], a[1], w, hh); ctx.strokeStyle = 'rgba(60,20,20,.5)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeRect(a[0] + w * .15, a[1] + hh * .45, w * .7, hh * .45); const lit = clamp(o.lit ?? 0);
      const dw = () => { ctx.fillStyle = lit > .02 ? `rgb(${lerp(70, 255, lit)},${lerp(80, 210, lit)},${lerp(100, 140, lit)})` : 'rgb(80,96,120)'; ctx.fillRect(a[0] + w * .25, a[1] + hh * .1, w * .5, hh * .25); }; dw(); if (lit > .02 && L.night > .2) EMIT.push(dw);
      ctx.fillStyle = 'rgb(220,180,80)'; ctx.beginPath(); ctx.arc(a[0] + w * .82, a[1] + hh * .55, 3 * s, 0, TAU); ctx.fill(); } }
  /* la tarima del porche, su celosía y los escalones */
  put(PRC.DZ + 2, () => { hplane(old > .5 ? PRX.deckOld : PRX.deck, -X - 10, X + 10, PRC.DZ, Z, PRC.DECK);
    if (snow > .05) { const P = poly3([[-X, PRC.DECK - .4, PRC.DZ + 60], [X, PRC.DECK - .4, PRC.DZ + 60], [X, PRC.DECK - .4, PRC.DZ], [-X, PRC.DECK - .4, PRC.DZ]]); if (P) { ctx.fillStyle = `rgba(240,244,252,${.85 * snow})`; ctx.fill(P); } }
    vplane(PRX.lattice, [-X - 10, PRC.DZ], [X + 10, PRC.DZ], PRC.DECK, 0); const a = PJ(-X - 10, PRC.DECK, PRC.DZ - 1), b = PJ(X + 10, PRC.DECK + 8, PRC.DZ - 1); ctx.fillStyle = cssc(mixc([236, 232, 222], [150, 146, 136], old)); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); });
  /* lo que asienta el porche: la sombra al pie de la fachada sobre la tarima y la de la tarima en el suelo, con la nieve amontonada contra la celosía */
  put(PRC.DZ + 1.9, () => rinconSombra([-X, Z], [X, Z], { y: PRC.DECK, h: 40, d: 70, a: .3 }));
  put(PRC.DZ + 1.5, () => { rinconSombra([-X - 10, PRC.DZ], [X + 10, PRC.DZ], { h: 0, d: 60, a: .34 }); if (snow > .05) { const P = poly3([[-X - 10, -26 * snow, PRC.DZ - 1], [X + 10, -26 * snow, PRC.DZ - 1], [X + 10, .5, PRC.DZ - 1], [-X - 10, .5, PRC.DZ - 1]]); if (P) { const a = PJ(0, -26 * snow, PRC.DZ), b = PJ(0, 0, PRC.DZ), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(240,244,252,0)'); gr.addColorStop(.5, `rgba(240,244,252,${.85 * snow})`); gr.addColorStop(1, `rgba(244,248,255,${snow})`); ctx.fillStyle = gr; ctx.fill(P); } } });
  put(PRC.STEPS.z0 + 2, () => sombraContacto(PRC.STEPS.x0, PRC.STEPS.x1, PRC.STEPS.z0, PRC.STEPS.z0 + 30, { r: 26, a: .4 }));
  for (let i = 0; i < 3; i++) { const z0 = PRC.STEPS.z0 + i * 40, y = -(i + 1) * 18; put(z0 + 1, () => { box3({ x0: PRC.STEPS.x0, x1: PRC.STEPS.x1, y0: y, y1: y + 18, z0, z1: PRC.STEPS.z1 }, { front: mixc([170, 136, 100], [120, 110, 100], old), top: snow > .3 ? mixc([236, 240, 248], [200, 200, 204], old * .3) : mixc([196, 160, 116], [146, 136, 124], old) }); }); }
  /* los postes, el tejadillo del porche y la barandilla */
  for (const x of PRC.POSTS) put(PRC.DZ + 5, () => { box3({ x0: x - 9, x1: x + 9, y0: -310, y1: PRC.DECK, z0: PRC.DZ + 6, z1: PRC.DZ + 24 }, { front: mixc([240, 236, 226], [150, 146, 136], old), left: mixc([200, 196, 186], [120, 116, 110], old), right: mixc([200, 196, 186], [120, 116, 110], old) }); });
  put(PRC.DZ - 2, () => { const P = poly3([[-X - 30, -340, Z], [X + 30, -340, Z], [X + 30, -300, PRC.DZ - 10], [-X - 30, -300, PRC.DZ - 10]]); if (P) { ctx.save(); ctx.clip(P); vplane(PRX.shingles[old > .5 ? 1 : 0], [-X - 30, PRC.DZ - 10], [X + 30, PRC.DZ - 10], -420, -280); ctx.restore(); }
    const a = PJ(-X - 30, -312, PRC.DZ - 10), b = PJ(X + 30, -292, PRC.DZ - 10); ctx.fillStyle = cssc(mixc([240, 236, 226], [140, 136, 130], old)); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    if (snow > .05) { ctx.fillStyle = `rgba(246,250,255,${snow})`; const c = PJ(-X - 30, -318, PRC.DZ - 10), d = PJ(X + 30, -312, PRC.DZ - 10); ctx.fillRect(c[0], c[1] - 10 * PS(PRC.DZ) * snow, d[0] - c[0], 12 * PS(PRC.DZ) * snow);
      for (let i = 0; i < 18; i++) { const x = -X + i * 76, ic = PJ(x, -292, PRC.DZ - 10), L = (14 + hsh(i, 3) * 26) * PS(PRC.DZ) * snow; ctx.fillStyle = 'rgba(220,234,250,.8)'; ctx.beginPath(); ctx.moveTo(ic[0] - 3 * PS(PRC.DZ), ic[1]); ctx.lineTo(ic[0], ic[1] + L); ctx.lineTo(ic[0] + 3 * PS(PRC.DZ), ic[1]); ctx.fill(); } } });
  put(PRC.DZ + 1, () => { const z = PRC.DZ + 14, yT = PRC.DECK - 45, s = PS(z), col = cssc(mixc([240, 236, 226], [150, 146, 136], old));
    for (const [xa, xb] of [[-X, PRC.STEPS.x0], [PRC.STEPS.x1, X]]) { const broken = old > .5; const a = PJ(xa, yT, z), b = PJ(xb, yT - 8, z);
      if (!broken) { ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1] + 8 * s); } else { ctx.fillStyle = col; ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(xa < 0 ? .18 : 0); ctx.fillRect(0, 0, (b[0] - a[0]) * (xa < 0 ? .6 : 1), 8 * s); ctx.restore(); }
      for (let x = xa + 10; x < xb; x += 16) { if (broken && hsh(x, 3) < .3) continue; const p = PJ(x, yT, z), q = PJ(x, PRC.DECK, z); ctx.fillRect(p[0] - 2.4 * s, p[1], 4.8 * s, q[1] - p[1]); }
      if (snow > .05 && !broken) { ctx.fillStyle = `rgba(246,250,255,${snow})`; ctx.fillRect(a[0], a[1] - 6 * s * snow, b[0] - a[0], 7 * s * snow); } } });
  /* el banco del porche, las macetas, la corona de la puerta y el felpudo */
  put(1440, () => { const b0 = -520, b1 = -300, z = 1440, y = PRC.DECK; if (old > .5) { const a = PJ(b0, y - 20, z), c = PJ(b1, y, z); ctx.fillStyle = 'rgb(110,100,90)'; ctx.save(); ctx.translate(a[0], c[1]); ctx.rotate(-.12); ctx.fillRect(0, -10 * PS(z), c[0] - a[0], 8 * PS(z)); ctx.restore(); return; }
    box3({ x0: b0, x1: b1, y0: y - 46, y1: y - 40, z0: z - 30, z1: z + 20 }, { front: [140, 96, 64], top: [176, 126, 84] }); box3({ x0: b0, x1: b1, y0: y - 96, y1: y - 46, z0: z + 16, z1: z + 22 }, { front: [150, 104, 70] });
    for (const x of [b0 + 8, b1 - 8]) { const a = PJ(x, y - 40, z - 26), c = PJ(x, y, z - 26); ctx.strokeStyle = 'rgb(110,76,50)'; ctx.lineWidth = Math.max(1, 5 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
    const cu = PJ(b0 + 60, y - 58, z - 4), s = PS(z); ctx.fillStyle = 'rgb(214,86,80)'; ctx.beginPath(); ctx.ellipse(cu[0], cu[1], 26 * s, 13 * s, -.1, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(cu[0] - 20 * s, cu[1] - 2 * s, 40 * s, 3 * s); });
  for (const x of [-130, 130]) put(1470, () => { if (old > .5 && x > 0) return; sombraContacto(x - 14, x + 14, 1460, 1480, { y: PRC.DECK, round: true, r: 10, a: .4 }); const p = PJ(x, PRC.DECK, 1470), s = PS(1470); ctx.fillStyle = old > .5 ? 'rgb(110,90,80)' : 'rgb(190,100,66)'; ctx.beginPath(); ctx.moveTo(p[0] - 17 * s, p[1] - 34 * s); ctx.lineTo(p[0] + 17 * s, p[1] - 34 * s); ctx.lineTo(p[0] + 12 * s, p[1]); ctx.lineTo(p[0] - 12 * s, p[1]); ctx.fill();
    const fl = season === 'primavera' ? [[250, 120, 150], [250, 220, 90], [180, 120, 230]] : season === 'verano' ? [[250, 90, 70], [250, 200, 80]] : null;
    if (old > .5) { ctx.strokeStyle = 'rgb(96,80,60)'; ctx.lineWidth = Math.max(1, 1.5 * s); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(p[0] + (k - 1.5) * 5 * s, p[1] - 34 * s); ctx.lineTo(p[0] + (k - 1.5) * 9 * s, p[1] - 60 * s); ctx.stroke(); } return; }
    for (let k = 0; k < 9; k++) { const a = k / 9 * PI, q = [p[0] + Math.cos(a) * 18 * s, p[1] - 40 * s - Math.sin(a) * 18 * s]; ctx.fillStyle = fl ? cssc(fl[k % fl.length]) : (snow > .3 ? 'rgb(230,236,244)' : 'rgb(70,110,70)'); ctx.beginPath(); ctx.arc(q[0], q[1], 7 * s, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgb(70,110,70)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 42 * s, 10 * s, 0, TAU); ctx.fill(); });
  if (old < .5 && season === 'invierno') put(PRC.Z - 3, () => { const c = PJ(0, -205, PRC.Z - 3), s = PS(PRC.Z); ctx.strokeStyle = 'rgb(50,96,60)'; ctx.lineWidth = Math.max(2, 10 * s); ctx.beginPath(); ctx.arc(c[0], c[1], 22 * s, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgb(214,40,50)'; ctx.fillRect(c[0] - 7 * s, c[1] + 16 * s, 14 * s, 9 * s);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; ctx.fillStyle = 'rgb(220,50,60)'; ctx.beginPath(); ctx.arc(c[0] + Math.cos(a) * 22 * s, c[1] + Math.sin(a) * 22 * s, 3 * s, 0, TAU); ctx.fill(); } });
  put(PRC.Z - 30, () => { const P = poly3([[-60, PRC.DECK - .4, PRC.Z - 10], [60, PRC.DECK - .4, PRC.Z - 10], [60, PRC.DECK - .4, PRC.Z - 60], [-60, PRC.DECK - .4, PRC.Z - 60]]); if (P) { ctx.fillStyle = old > .5 ? 'rgba(90,80,70,.7)' : 'rgb(150,110,70)'; ctx.fill(P); } });
  /* el farol del juramento */
  put(PRC.LAMP.z, () => prcLamp(t, o));
  if (o.items) o.items(put, t);
  flush();
  if ((o.mist ?? 0) > .01 && typeof ORX !== 'undefined' && ORX.fog) for (let i = 0; i < 6; i++) { const z = 2200 + i * 500, x = ((hsh(i, 61) * 6000 + t * 30) % 6000) - 3000 + CAM.x; bill(ORX.fog, x, -20, z, { a: o.mist * .3, k: 3 }); }
  if (o.fx0) o.fx0(t);
  nieve(t, o.fall ?? 0, wind);
  if (L.tint[0] + L.tint[1] + L.tint[2] < 762) velo(L.tint);
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
