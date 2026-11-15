/* =====================================================================
   ¡PROTESTO! · A.L.M.A. (de «Agua pasada» y «¿Truco o pato?»): la jaula de Rosa, el corcho con los hilos rojos, el catre de Ramiro
   y los vecinos en su sitio. La jaula: AL.CAGE (x −748…−540, z 945…1197); Rosa sentada en su cajón en (−630, 1030), a 30 de alto.
   ===================================================================== */
const ALMA_PR = { RAM: { x: -40, z: 600 }, ROSA: { x: -630, z: 1030 }, PUERTA: { x: -520, z: 960 }, UMBRAL: { x: -548, z: 990 }, CATRE: { x: 380, z: 1020 }, CORCHO: { x: 0, z: AL.ZB - 2 } };
/* las texturas de estas piezas (se pintan una vez, la primera vez que hacen falta): la madera de los cajones de fruta, el corcho */
const ALMA_PRX = {};
function almaPrTex() { if (ALMA_PRX.ok) return ALMA_PRX; ALMA_PRX.ok = true;
  /* el cajón: tablillas de pino con rendija, clavos, la marca estarcida medio borrada y el canto sucio */
  const caj = (seed, txt) => { const T = matWood(60, 32, { seed, c: [158, 118, 74], plank: 8, d: 3 }), g = T.g, r = mulberry32(seed + 1);
    for (let y = 8; y < 32; y += 8) { g.fillStyle = 'rgba(40,24,14,.75)'; g.fillRect(0, y - 1, 60, 1.6); } for (let y = 0; y < 32; y += 8) for (const x of [3, 57]) { g.fillStyle = 'rgb(70,60,54)'; g.beginPath(); g.arc(x, y + 4, .7, 0, TAU); g.fill(); g.fillStyle = 'rgba(150,80,40,.35)'; g.fillRect(x - .4, y + 4.5, .8, 2 + r() * 2); }
    if (txt) { g.save(); g.globalAlpha = .5; g.fillStyle = 'rgb(60,40,40)'; g.font = '700 7px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 30, 16); g.restore(); }
    texDesgaste(T, { ao: [2, 3, 2, 2], aoA: .45, col: [40, 26, 20], mugre: 8, mugreA: .3, grano: .15, seed: seed + 2 }); return T; };
  ALMA_PRX.cajon = caj(3201, 'NARANJAS · VALENCIA'); ALMA_PRX.cajonL = caj(3203, ''); ALMA_PRX.cajonR = caj(3205, 'FRÁGIL');
  /* el corcho: granitos claros y oscuros, agujeros de chinchetas viejas y el sol que lo amarilleó por arriba */
  { const T = tex(300, 180, 2), g = T.g, r = mulberry32(3207); g.fillStyle = 'rgb(176,136,88)'; g.fillRect(0, 0, 300, 180);
    for (let i = 0; i < 5200; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,84,48' : '214,178,128'},${.3 + r() * .4})`; g.beginPath(); g.ellipse(r() * 300, r() * 180, .4 + r() * 1.3, .3 + r() * .9, r() * 3, 0, TAU); g.fill(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(60,40,24,.6)'; g.beginPath(); g.arc(r() * 300, r() * 180, .7, 0, TAU); g.fill(); }
    for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(220,196,150,.25)'; g.fillRect(20 + r() * 220, 10 + r() * 120, 64, 44); }
    texDesgaste(T, { ao: [10, 10, 10, 10], aoA: .4, col: [60, 40, 24], polvo: 30, polvoA: .12, grano: .2, seed: 3208 }); ALMA_PRX.corcho = T; }
  return ALMA_PRX; }
/* un cajón de fruta con volumen (caras con su textura) y su sombra en el suelo */
function cajonFrutaPR(x0, x1, y0, y1, z0, z1, k = 0) { const X = almaPrTex(), F = [X.cajon, X.cajonR, X.cajonL][k % 3];
  sombraContacto(x0, x1, z0, z1, { r: 9, a: .5 });
  box3({ x0, x1, y0, y1, z0, z1 }, { front: () => quad3T(F, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], { nu: 1, nv: 1 }), top: [182, 142, 92], left: () => quad3T(X.cajonL, [x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], { nu: 2, nv: 1 }), right: () => quad3T(X.cajonL, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], { nu: 2, nv: 1 }) });
  /* el canto de arriba recibe la luz */ if (z0 - CAM.z > 14) { const a = PJ(x0, y0, z0), b = PJ(x1, y0, z0); ctx.strokeStyle = 'rgba(255,236,200,.35)'; ctx.lineWidth = Math.max(.6 / U, 1 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* Rosa: sentada en su cajón (por defecto) o donde se diga (o.at, de pie) */
function rosaPR(put_, t, f = {}, o = {}) { const R = o.at || ALMA_PR.ROSA; if (!o.at) put_(R.z + 12, () => cajonFrutaPR(R.x - 24, R.x + 24, -30, 0, R.z - 14, R.z + 22, 0));
  vecTP(put_, t, 'rosa', { ...f }, R.x, R.z, { y: o.y ?? (o.at ? 0 : 30), flip: o.flip, after: o.after }); }
/* el cajón con la radio y la manta doblada de la jaula */
function jaulaCosasPR(put_, t, o = {}) { const B = { x: -590, z: 1160 }; put_(B.z + 20, () => { cajonFrutaPR(B.x - 30, B.x + 30, -40, 0, B.z - 18, B.z + 18, 1); radioTP(t, B.x + 10, 40, B.z - 8, .9, o.radio ?? .2); }); }
/* el corcho de Ramiro en la pared del fondo: las fichas, la gota y los hilos rojos que se van tendiendo (hilos 0…1) */
function corchoPR(t, hilos = 0, o = {}) { const z = AL.ZB - 3, c = PJ(0, -230, z), s = PS(z); if (z - CAM.z < 20) return;
  /* la sombra del marco en la pared, el corcho con su grano y el marco de madera con bisel (luz arriba e izquierda) */
  ctx.fillStyle = 'rgba(20,14,12,.35)'; ctx.fillRect(c[0] - 150 * s + 5 * s, c[1] - 90 * s + 7 * s, 306 * s, 186 * s);
  vplane(almaPrTex().corcho, [-150, z], [150, z], -320, -140, { n: 1 });
  { const f = 7 * s, x0 = c[0] - 153 * s, y0 = c[1] - 93 * s, w = 306 * s, h = 186 * s; ctx.fillStyle = 'rgb(122,84,48)'; ctx.fillRect(x0, y0, w, f); ctx.fillRect(x0, y0, f, h); ctx.fillStyle = 'rgb(86,58,34)'; ctx.fillRect(x0, y0 + h - f, w, f); ctx.fillRect(x0 + w - f, y0, f, h);
    ctx.fillStyle = 'rgba(255,230,190,.35)'; ctx.fillRect(x0, y0, w, Math.max(1, f * .25)); ctx.fillStyle = 'rgba(30,18,10,.4)'; ctx.fillRect(x0 + f, y0 + f, w - 2 * f, Math.max(1, f * .4)); }
  const F = { gota: [-100, -50], grifo: [-100, 40], carta: [10, -55], memo: [10, 45], junta: [110, 0] }, card = (x, y, col, txt) => { const ro = (hsh(x * 7 + y, 3) - .5) * .08; ctx.save(); ctx.translate(c[0] + x * s, c[1] + y * s); ctx.rotate(ro); ctx.translate(-c[0] - x * s, -c[1] - y * s); ctx.fillStyle = 'rgba(30,20,14,.3)'; ctx.fillRect(c[0] + (x - 30) * s, c[1] + (y - 19) * s, 64 * s, 44 * s); ctx.fillStyle = col; ctx.fillRect(c[0] + (x - 32) * s, c[1] + (y - 22) * s, 64 * s, 44 * s); ctx.fillStyle = 'rgb(40,34,30)'; ctx.font = `${Math.max(2, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, c[0] + x * s, c[1] + (y + 12) * s); ctx.restore(); ctx.fillStyle = 'rgba(20,10,10,.35)'; ctx.beginPath(); ctx.arc(c[0] + (x + 1.2) * s, c[1] + (y - 20.5) * s, 2.4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(c[0] + x * s, c[1] + (y - 22) * s, 2.4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,220,220,.8)'; ctx.beginPath(); ctx.arc(c[0] + (x - .8) * s, c[1] + (y - 22.8) * s, .8 * s, 0, TAU); ctx.fill(); };
  card(...F.gota, 'rgb(220,232,246)', 'LA GOTA'); card(...F.grifo, 'rgb(236,226,196)', 'EL GRIFO'); card(...F.carta, 'rgb(246,240,224)', 'PRESUPUESTO'); card(...F.memo, 'rgb(236,240,246)', 'MEMORÁNDUM');
  if (o.junta !== false) card(...F.junta, 'rgb(232,220,190)', hilos > .7 ? 'LA JUNTA' : 'SINERGIA ?');
  { const p = PJ(-100, -230 - 58, z); gotaSelloMundoPR(c[0] - 100 * s, c[1] - 58 * s, s); }
  if (hilos > 0) { const L = [['gota', 'grifo'], ['gota', 'carta'], ['grifo', 'memo'], ['carta', 'junta'], ['memo', 'junta'], ['grifo', 'junta']]; ctx.strokeStyle = 'rgb(210,30,40)'; ctx.lineWidth = Math.max(1, 1.8 * s);
    L.forEach(([a, b], i) => { const u = clamp(hilos * L.length - i); if (u <= 0) return; const A = F[a], B = F[b], ex = lerp(A[0], B[0], u), ey = lerp(A[1], B[1], u) - 22, sag = 6 * u, mx = (A[0] + ex) / 2, my = (A[1] - 22 + ey) / 2 + sag;
      for (const [dx, dy, col] of [[1.4, 2.2, 'rgba(20,10,10,.3)'], [0, 0, 'rgb(210,30,40)']]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(c[0] + (A[0] + dx) * s, c[1] + (A[1] - 22 + dy) * s); ctx.quadraticCurveTo(c[0] + (mx + dx) * s, c[1] + (my + dy) * s, c[0] + (ex + dx) * s, c[1] + (ey + dy) * s); ctx.stroke(); } }); } }
function gotaSelloMundoPR(x, y, s) { ctx.fillStyle = 'rgb(60,120,190)'; ctx.beginPath(); ctx.moveTo(x, y - 6 * s); ctx.bezierCurveTo(x + 5 * s, y, x + 4 * s, y + 4 * s, x, y + 4 * s); ctx.bezierCurveTo(x - 4 * s, y + 4 * s, x - 5 * s, y, x, y - 6 * s); ctx.fill(); }
/* el catre de campaña de Ramiro (lona verde, patas en X) con la almohada; y el paraguas rosa de Lina abierto goteando al lado */
function catrePR(t, x, z, o = {}) { sombraContacto(x - 92, x + 92, z - 34, z + 34, { r: 18, a: .45 });
  /* las patas en X (tubo de hierro) con sus tacos, el bastidor y la lona que cede en el centro */
  for (const dx of [-80, 80]) for (const sd of [-1, 1]) cil3([x + dx, -34, z + sd * 30], [x + dx, 0, z - sd * 30], 1.6, [70, 66, 60]);
  for (const sd of [-1, 1]) cil3([x - 90, -38, z + sd * 32], [x + 90, -38, z + sd * 32], 2.2, [96, 84, 60]);
  box3({ x0: x - 90, x1: x + 90, y0: -42, y1: -34, z0: z - 34, z1: z + 34 }, { front: [70, 96, 70], top: [96, 128, 92], left: [60, 82, 60], right: [60, 82, 60] });
  { const P = poly3([[x - 86, -42.3, z + 30], [x + 86, -42.3, z + 30], [x + 86, -42.3, z - 30], [x - 86, -42.3, z - 30]]); if (P) { const a = PJ(x - 86, -42, z), b = PJ(x + 86, -42, z), g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgba(255,255,230,.12)'); g.addColorStop(.5, 'rgba(20,40,20,.28)'); g.addColorStop(1, 'rgba(255,255,230,.08)'); ctx.fillStyle = g; ctx.fill(P); } }
  /* la manta gris doblada a los pies y la almohada con su hundido */
  box3({ x0: x - 84, x1: x - 40, y0: -50, y1: -42, z0: z - 28, z1: z + 28 }, { front: [120, 116, 110], top: [146, 142, 134], left: [100, 96, 92], right: [100, 96, 92] });
  const p = PJ(x + 60, -48, z), s = PS(z); ctx.fillStyle = 'rgba(30,40,30,.3)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1] + 4 * s, 23 * s, 8 * s, 0, 0, TAU); ctx.fill();
  const g = ctx.createRadialGradient(p[0] - 6 * s, p[1] - 3 * s, 2 * s, p[0], p[1], 22 * s); g.addColorStop(0, 'rgb(250,248,240)'); g.addColorStop(1, 'rgb(200,196,186)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1], 22 * s, 9 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(150,146,136,.5)'; ctx.beginPath(); ctx.ellipse(p[0] + 3 * s, p[1] + 1 * s, 9 * s, 3 * s, 0, 0, TAU); ctx.fill(); }
function paraguasAbiertoPR(t, x, z, k = 1, o = {}) { const s = PS(z) * k, p = PJ(x, -70 * k, z); ctx.fillStyle = 'rgb(232,110,150)'; ctx.beginPath(); ctx.moveTo(p[0] - 56 * s, p[1] + 20 * s); ctx.quadraticCurveTo(p[0], p[1] - 36 * s, p[0] + 56 * s, p[1] + 20 * s); for (let i = 4; i >= 0; i--) { const xx = p[0] - 56 * s + i * 28 * s; ctx.quadraticCurveTo(xx + 14 * s, p[1] + 12 * s, xx, p[1] + 20 * s); } ctx.fill();
  { ctx.save(); ctx.clip(); const g = ctx.createLinearGradient(p[0] - 56 * s, 0, p[0] + 56 * s, 0); g.addColorStop(0, 'rgba(255,240,246,.3)'); g.addColorStop(.35, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(80,10,40,.3)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 60 * s, p[1] - 40 * s, 120 * s, 64 * s); ctx.restore(); }
  ctx.strokeStyle = 'rgba(150,50,90,.6)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); for (let i = 1; i < 4; i++) { const xx = p[0] - 56 * s + i * 28 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 14 * s); ctx.quadraticCurveTo(lerp(p[0], xx, .6), p[1] - 8 * s, xx, p[1] + 20 * s); ctx.stroke(); }
  ctx.strokeStyle = 'rgb(60,40,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 10 * s); ctx.lineTo(p[0], p[1] + 70 * s); ctx.quadraticCurveTo(p[0], p[1] + 78 * s, p[0] + 8 * s, p[1] + 76 * s); ctx.stroke();
  if (o.gotea) for (let i = 0; i < 3; i++) { const u = (t * .8 + i / 3) % 1, q = PJ(x - 50 + i * 50, -70 * k + 20 + u * 50 * k, z); ctx.fillStyle = `rgba(170,210,255,${.8 * (1 - u)})`; ctx.fillRect(q[0], q[1], 1.6 * s, 3 * s); } }
/* un vaso de café de cartón con su vapor (en el mundo, apoyado a la altura y) */
function cafePR(t, x, y, z, k = 1) { const s = PS(z) * k, p = PJ(x, -y, z); ctx.fillStyle = 'rgb(236,230,214)'; ctx.beginPath(); ctx.moveTo(p[0] - 5 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 5 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 4 * s, p[1]); ctx.lineTo(p[0] - 4 * s, p[1]); ctx.fill(); ctx.fillStyle = 'rgb(150,100,60)'; ctx.fillRect(p[0] - 5 * s, p[1] - 10 * s, 10 * s, 4 * s);
  for (let i = 0; i < 2; i++) { const a = (t * .5 + i / 2) % 1; ctx.strokeStyle = `rgba(255,255,255,${.3 * (1 - a)})`; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + (i - .5) * 4 * s, p[1] - 16 * s - a * 14 * s); ctx.quadraticCurveTo(p[0] + (i - .5) * 4 * s + 3 * s, p[1] - 20 * s - a * 14 * s, p[0] + (i - .5) * 4 * s, p[1] - 24 * s - a * 14 * s); ctx.stroke(); } }
/* una manta de cuadros sobre quien duerme (en el mundo: sobre los pies de Rosa) */
function mantaPR(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgba(150,60,70,.95)'; ctx.fillRect(p[0] - 26 * s, p[1] - 12 * s, 52 * s, 20 * s); ctx.fillStyle = 'rgba(236,206,120,.9)'; for (let i = 0; i < 5; i++) ctx.fillRect(p[0] - 24 * s + i * 11 * s, p[1] - 12 * s, 3 * s, 20 * s); ctx.fillRect(p[0] - 26 * s, p[1] - 4 * s, 52 * s, 2.4 * s); }
