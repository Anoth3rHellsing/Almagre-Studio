/* =====================================================================
   LAS BURBUJAS SON ETERNAS · EL CLÍMAX (agente E): la noche de las burbujas, la subida, la bandeja (la pelea de jefe) y el vaso,
   más el HUD de la pelea (hudCB). Todo con sufijo CB; las cosas del contrato (burbujaCB, chorroCB, enjambreCB, espumaCB, vasoCB,
   vasoManoCB, fuenteNuevaCB, lluviaCB, manometroCB, cuidadoJefeCB, drawCieloCB, drawBandejaCB, granSifonCB) las escriben A y B:
   aquí se llaman por su firma y, si aún no existen, se dibuja un provisional mínimo (bubCB, cieloProvCB, bandejaProvCB…) para que el
   módulo se pueda probar solo. Coreografía como datos: todo es función del tiempo t.
   Convención: alturas positivas hacia arriba (como luchador, ono, chispaGolpe y las cosas CB); PJ recibe −y.
   ===================================================================== */
const CBE = {};
LOAD_MO.push(['Puliendo la bandeja (provisional)…', () => { CBE.acero = matSteel(600, 600, { seed: 27, c: [150, 158, 170], bands: [[.3, .06, .3], [.7, .04, .25]] }); texShade(CBE.acero, '140,160,200', .25);
  CBE.tierra = tex(400, 400, 1); const g = CBE.tierra.g, r = mulberry32(31); g.fillStyle = 'rgb(16,18,30)'; g.fillRect(0, 0, 400, 400); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,${200 + r() * 40 | 0},${120 + r() * 80 | 0},${.5 + r() * .5})`; g.fillRect(r() * 400, r() * 400, 1.5 + r() * 2, 1.5 + r() * 2); } }]);
/* ---------- ayudas de tiempo, cámara y dibujo ---------- */
const lerpKCB = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, xa] = K[i], [b, xb] = K[i + 1]; if (t < b) return lerp(xa, xb, sm((t - a) / (b - a))); } return K[K.length - 1][1]; };
const corteCB = (t, c, d = .25) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
const fadesCB = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* una parábola entre dos puntos {x, y, z} con una altura extra h en el medio */
const arcoCB = (A, B, u, h = 0) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u) + Math.sin(clamp(u) * PI) * h, z: lerp(A.z, B.z, u) });
/* plano de una burbuja: su diámetro ocupa k·330 unidades, la cámara a su altura y a d por delante */
const camBubCB = (b, k = 1.2, d = 420) => cEnc(b.x, b.z, k * 330 / (2 * b.r), -b.y, 0, b.z - d, -b.y);
/* plano medio / primer plano de Ramiro (46 cm) en cualquiera de sus sprites, con los pies a la altura y */
const cuRamCB = (x, z, k = 1, d = 240, y = 0, sy = 70) => cEnc(x, z, 330 * k / 46, -(23 + y), sy, z - d, -(29 + y));
/* lateral de la pelea (dos personajes a z ≈ 1000…1250) y plano bajo */
const latCB = (x, z, ps = 2.0, sy = 60) => cEnc(x, z, ps, -85, sy, z - 420, -125);
const bajoCB = (x, z, ps = 3.6) => cEnc(x, z, ps, -30, 140, z - 280, -40);
/* una burbuja del contrato o, si aún no está, un aro provisional con quien vaya dentro */
function bubCB(t, x, y, z, r, o = {}) { if (typeof burbujaCB === 'function') { burbujaCB(t, x, y, z, r, o); return; }
  if (z - CAM.z < 15) return; const a = (o.a ?? 1) * (1 - clamp(o.pop ?? 0)), p = PJ(x, -y, z), s = PS(z); if (a <= .01) return; ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(200,230,255,.08)'; ctx.beginPath(); ctx.arc(p[0], p[1], r * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(230,246,255,.85)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(p[0], p[1], r * s * .8, PI * 1.1, PI * 1.45); ctx.stroke(); ctx.restore();
  if (o.who && ELENCO[o.who]) { const E = ELENCO[o.who], h = (ALTO[o.who] ?? 70), k = Math.min(1, (r * 1.5) / h) * (o.k ?? 1); ctx.save(); ctx.globalAlpha = a; pxDraw(o.who, o.f || {}, x, y - h * k * .5, z, { k, flip: o.flip, rot: o.rot }); ctx.restore(); void E; } }
/* onomatopeya grande con tamaño propio (¡KAPOW!, ¡STRIKE!): letras pixel con sombra y temblor */
function palabraCB(s, t, t0, dur, col, y01 = .4, size = 40) { if (t < t0 || t > t0 + dur) return; bigWord(s, t, t0, t0 + dur, col, { y: y01, size }); }
/* un chorrito de gas que se escapa (siseo): partículas blancas que salen de un punto y suben */
function gasPuffCB(t, t0, x, y, z, k = 1, dir = 1) { const a = t - t0; if (a < 0 || a > .9) return; const s = PS(z); for (let i = 0; i < 14; i++) { const u = (a * (1.3 + hsh(i, 2) * .6) + hsh(i, 1)) % 1, p = PJ(x + dir * u * 90 * k + (hsh(i, 3) - .5) * 30, -y - u * 70 * k - hsh(i, 4) * 20, z), r = (3 + u * 9) * s * k;
    ctx.fillStyle = `rgba(240,248,255,${.6 * (1 - u) * (1 - a / .9)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } }
/* el destello de plumas: un fogonazo cálido y ocho plumitas que salen girando (cuando el Barón lo seca) */
function plumasCB(t, t0, x, y, z) { const a = t - t0; if (a < 0 || a > 1.1) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 90 * s * (1 + a)); g.addColorStop(0, `rgba(255,240,200,${.8 * (1 - a / .5) > 0 ? .8 * (1 - a / .5) : 0})`); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 200 * s, p[1] - 200 * s, 400 * s, 400 * s); ctx.restore();
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + .4, R = (20 + a * 140) * s, q = [p[0] + Math.cos(an) * R, p[1] + Math.sin(an) * R * .7 + a * a * 60 * s]; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(an + a * 6); ctx.fillStyle = `rgba(236,236,230,${1 - a / 1.1})`; ctx.beginPath(); ctx.ellipse(0, 0, 7 * s, 2.5 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
/* la fedora de Ramiro volando (bumerán) o abanicando: ala y copa, girada */
function fedoraCB(x, y, z, rot = 0, k = 1) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(0, 0, 17 * s, 5.5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(28,24,28)'; ctx.beginPath(); ctx.roundRect(-9 * s, -11 * s, 18 * s, 11 * s, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(120,20,30)'; ctx.fillRect(-9 * s, -4 * s, 18 * s, 2.2 * s); ctx.restore(); }
/* el monóculo del Conde saltando por los aires: lente con su cadenita */
function monoculoCB(x, y, z, rot = 0) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.strokeStyle = 'rgb(214,176,96)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.arc(0, 0, 8 * s, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(200,230,255,.45)'; ctx.fill(); ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(8 * s, 0); for (let i = 1; i <= 6; i++) ctx.lineTo(8 * s + i * 4 * s, Math.sin(i * 1.7 + rot) * 3 * s); ctx.stroke(); ctx.restore(); }
/* un caño lateral de la nave sobre la barandilla: cono cromado que asoma (up 0…1) y apunta hacia dentro (dir ±1) */
function canonCB(x, y, z, dir, up = 1) { if (up < .02 || z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z), L = 36 * s * up; ctx.save(); ctx.translate(p[0], p[1]); ctx.fillStyle = 'rgb(90,96,110)'; ctx.fillRect(-8 * s, -4 * s, 16 * s, 12 * s); ctx.fillStyle = 'rgb(200,206,216)'; ctx.beginPath(); ctx.moveTo(0, -6 * s * up); ctx.lineTo(dir * L, -14 * s * up); ctx.lineTo(dir * L, 2 * s * up); ctx.lineTo(0, 6 * s * up); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(40,44,54)'; ctx.beginPath(); ctx.ellipse(dir * L, -6 * s * up, 2.6 * s, 8 * s * up, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* líneas de viento (y gotas) que cruzan la pantalla hacia dir: el viento de arriba en la bandeja */
function lineasVientoCB(t, k = 1, dir = 1, col = '220,232,255') { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; for (let i = 0; i < 22; i++) { const u = (t * (.5 + hsh(i, 1) * .6) + hsh(i, 2)) % 1, x = (dir > 0 ? u : 1 - u) * W * 1.2 - W * .1, y = hsh(i, 3) * H, L = (30 + hsh(i, 4) * 90) * H / 1000; ctx.strokeStyle = `rgba(${col},${.22 * k * Math.sin(u * PI)})`; ctx.lineWidth = Math.max(1, 1.4 * H / 1000); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dir * L, y + Math.sin(u * 9 + i) * 3); ctx.stroke(); } ctx.restore(); T0(); }
/* ondas de calor del aire del Barón: franjas que ondulan entre A y B (px de dispositivo) */
function ondasCalorCB(t, A, B, k = 1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(dy, dx)); ctx.strokeStyle = `rgba(255,220,170,${.35 * k})`; ctx.lineWidth = Math.max(1, 2 * H / 1000);
  for (let j = -2; j <= 2; j++) { ctx.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, yy = j * 14 * H / 1000 * (1 + u * 2) + Math.sin(u * 18 - t * 26 + j) * 7 * H / 1000 * (1 + u); i ? ctx.lineTo(u * L, yy) : ctx.moveTo(0, yy); } ctx.stroke(); } ctx.restore(); T0(); }
/* la malla de alambre del Gran Sifón vista desde abajo (la subida): rombos entre dos anchos, colgando con comba */
function mallaCB(t, cx, yTop, z0, z1, w, h, o = {}) { const n = o.n ?? 14, m = o.m ?? 6, a = o.a ?? .8, pts = []; for (let j = 0; j <= m; j++) { const row = []; for (let i = 0; i <= n; i++) { const u = i / n, v = j / m; row.push(PJ(cx + (u - .5) * w, -(yTop - v * h - Math.sin(u * PI) * 120 * v), lerp(z0, z1, v))); } pts.push(row); }
  ctx.save(); ctx.strokeStyle = `rgba(190,196,210,${a})`; ctx.lineWidth = Math.max(1, 2 * PS(z0)); ctx.beginPath(); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const p = pts[j][i], q = pts[j + 1][i + 1], r = pts[j][i + 1], s = pts[j + 1][i]; ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.moveTo(r[0], r[1]); ctx.lineTo(s[0], s[1]); } ctx.stroke();
  ctx.strokeStyle = `rgba(230,236,246,${a * .6})`; ctx.lineWidth = Math.max(1, 3 * PS(z0)); ctx.beginPath(); pts[0].forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); }
/* el velo oscuro de la sombra del Gran Sifón cruzando la plaza (una elipse en el suelo, multiplicada) */
function sombraSifonCB(x, z, rx, rz, a) { if (a <= .01) return; const pts = []; for (let i = 0; i < 24; i++) { const an = i / 24 * TAU; pts.push([x + Math.cos(an) * rx, -.6, z + Math.sin(an) * rz]); } const P = poly3(pts); if (!P) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(40,44,70,${a})`; ctx.fill(P); ctx.restore(); }
/* ---------- las cosas de la pelea que en la presa vivían en 60_presa.js (aquí con sufijo) ---------- */
function lineasFocoCB(cx, cy, a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,10,16,${.55 * a})`; const R = Math.hypot(W, H), r0 = H * .16;
  for (let i = 0; i < 46; i++) { const an = i / 46 * TAU + hsh(i, 3) * .1, w = .012 + hsh(i, 5) * .018, r1 = r0 * (1 + hsh(i, 7) * .9); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineTo(cx + Math.cos(an - w) * R, cy + Math.sin(an - w) * R); ctx.lineTo(cx + Math.cos(an + w) * R, cy + Math.sin(an + w) * R); ctx.closePath(); ctx.fill(); }
  ctx.restore(); T0(); }
function lineasVelCB(t, x, y, z, dir, k = 1) { if (k <= .02) return; const s = PS(z); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const yy = -y - 10 - hsh(i, 1) * 80, len = (160 + hsh(i, 2) * 260) * k, ph = (t * 7 + hsh(i, 3)) % 1, a = PJ(x - dir * (40 + ph * 60), yy, z), b = PJ(x - dir * (40 + ph * 60 + len), yy, z);
    ctx.strokeStyle = `rgba(240,248,255,${.7 * k * (1 - ph * .6)})`; ctx.lineWidth = Math.max(1, (2 + hsh(i, 4) * 4) * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
function remolinoCB(t, x, y, z, k) { if (k <= .02) return; const s = PS(z), c = PJ(x, -y - 50, z); ctx.save(); ctx.lineCap = 'round'; for (let j = 0; j < 3; j++) { const a0 = t * 22 + j * 2.1; ctx.strokeStyle = j % 2 ? `rgba(196,164,112,${.7 * k})` : `rgba(255,255,255,${.75 * k})`; ctx.lineWidth = Math.max(1, (10 - j * 3) * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (90 + j * 16) * s, (30 + j * 5) * s, 0, a0, a0 + 2.2); ctx.stroke(); } ctx.restore(); }
/* la cámara lenta de la patada voladora: velo frío, franjas de cine y un pulso */
function ralentiPantallaCB(t, R) { if (t < R[0] - .05 || t > R[1]) return; const a = clamp((t - R[0]) / .15) * (1 - seg(t, R[1] - .1, R[1])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(160,178,214,${.35 * a})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(0,0,0,${a})`; const b = H * .09 * a; ctx.fillRect(0, 0, W, b); ctx.fillRect(0, H - b, W, b); ctx.restore(); T0(); }
/* =====================================================================
   LA NOCHE DE LAS BURBUJAS (CBNOC) · la plaza a las nueve, el Gran Sifón sobre los tejados, el Conde en la columna, las burbujas,
   el géiser de Rosa, los PLOP, el Barón que seca a Ramiro y la burbuja rezagada que se lo lleva
   ===================================================================== */
const NOC_CB = {
  RAM: [-260, 620], ROSA: [-400, 900], BAR: [-520, 110, 480], LOLA: [-1500, 1250, 70], CONDE: [0, 170, 1000], PIT: [-30, 300, 992],
  /* los ocho que se van altos: [id, x, z, radio de su burbuja, cuándo lo coge la burbuja] */
  ALTOS: [['pipa', -120, 740, 60, 394.0], ['tito', -10, 560, 66, 394.6], ['severino', 120, 820, 62, 395.2], ['botones', -560, 760, 90, 395.8], ['beige', -700, 540, 88, 396.4], ['prospero', 0, 760, 88, 397.0], ['fermin', 490, 650, 58, 397.6], ['lina', 380, 620, 74, 398.2]],
  /* los que suben poco y caen con el géiser: [id, x, z, radio, cuándo los coge, cuándo revienta] */
  BAJOS: [['teo', -1000, 480, 72, 401.2, 408.9], ['valeria', -1120, 500, 66, 401.6, 409.1], ['tarifa', -900, 700, 120, 402.0, 409.4], ['tetera', 700, 800, 60, 402.4, 409.6], ['hortensia', 820, 560, 72, 402.8, 409.8], ['clemencia', 260, 880, 82, 403.2, 410.0], ['bruno', 600, 450, 58, 403.6, 410.2], ['anselmo', -1300, 640, 62, 404.0, 410.4], ['carmen', -1250, 860, 62, 404.4, 410.6], ['mateo', 900, 420, 60, 404.8, 410.8]],
  /* los que miran (y se mojan) */
  MIRAN: [['duplex', 1000, 700], ['caudal', 1150, 520], ['tempano', 1300, 760], ['ines', 1300, 440]],
};
/* dónde está la burbuja de uno de los altos en t (y = altura del centro): null si aún no lo ha cogido */
function altoNocCB(v, t) { const [id, x, z, r, tc] = v; if (t < tc - .7) return null; const h = ALTO[id] ?? 70, u = clamp((t - (tc - .7)) / .7);
  if (u < 1) return { id, x: lerp(NOC_CB.PIT[0], x, u), y: lerp(NOC_CB.PIT[1], h * .5 + 4, u) + Math.sin(u * PI) * 80, z: lerp(NOC_CB.PIT[2], z, u), r: lerp(14, r, u), vacia: true };
  const dt = t - tc, y = h * .5 + 4 + 40 * dt + 4 * dt * dt; return { id, x: x + Math.sin(t * .6 + x) * 14 * Math.min(1, dt / 3), y, z: z + dt * 22, r, k: 1 }; }
/* idem para los bajos: suben despacio y, al reventar, la persona cae al adoquín */
function bajoNocCB(v, t) { const [id, x, z, r, tc, tp] = v; if (t < tc - .6) return null; const h = ALTO[id] ?? 70, u = clamp((t - (tc - .6)) / .6);
  if (u < 1) return { id, x: lerp(NOC_CB.PIT[0], x, u), y: lerp(NOC_CB.PIT[1], h * .5 + 4, u) + Math.sin(u * PI) * 60, z: lerp(NOC_CB.PIT[2], z, u), r: lerp(14, r, u), vacia: true };
  const hy = 40 + 14 * (Math.min(t, tp) - tc); if (t < tp) return { id, x: x + Math.sin(t * .7 + z) * 6, y: h * .5 + 4 + hy, z, r };
  const a = t - tp, fall = Math.min(hy, 490 * a * a); return { id, x, y: Math.max(0, hy - fall), z, r, pop: clamp(a / .35), caido: fall >= hy, tcae: tp + Math.sqrt(hy / 490) }; }
function sceneNocheCB(t) { T_TP = t; SOL.on = 0; const S = CBNOC, N = NOC_CB, [RX, RZ] = N.RAM, [ROX, ROZ] = N.ROSA, [BX, BY, BZ] = N.BAR;
  /* el Gran Sifón y su sombra; la burbuja del Conde; la llave y el géiser; la lluvia; los charcos */
  const sifonUp = sm(seg(t, S.sifon, S.sifon + 4.5)), sifY = lerp(3400, 5200, sifonUp) + Math.sin(t * .4) * 40, sombraX = lerp(3600, -3600, seg(t, S.sifon + .8, S.sifon + 9.5));
  const bajaU = sm(seg(t, S.baja, S.baja + 2.8)), condeB = arcoCB({ x: 0, y: 2600, z: 2800 }, { x: 0, y: N.CONDE[1] + 80, z: N.CONDE[2] }, bajaU, 120), condePop = seg(t, S.baja + 2.8, S.baja + 3.2), condeEnSuelo = t >= S.baja + 2.9 && t < S.sube + .2;
  const subeU = sm(seg(t, S.sube + .2, S.sube + 3.6)), condeS = { x: 0, y: N.CONDE[1] + 80 + subeU * 2600, z: N.CONDE[2] + subeU * 1800 };
  const llave = seg(t, S.llave, S.llave + 1) * (1 - seg(t, S.ducha + .6, S.ducha + 2.4)), geiser = seg(t, S.geiser, S.geiser + 1.4) * (1 - seg(t, S.altas - .4, S.altas + 1.4)), lluvia = seg(t, S.geiser + .7, S.geiser + 1.8) * (1 - seg(t, S.altas, S.altas + 2)), wet = seg(t, S.geiser + .9, S.geiser + 3);
  const fizz = t < S.gratis ? 1 : t < S.vulgares - .3 ? 2 : 3, condeF = { talk: hablaTP('conde', t), blink: blinkAt(t, 5), fizz, ph: Math.floor(t * (4 + fizz * 3)) % 4, bares: 60, lever: seg(t, S.palanca, S.palanca + .35) * (1 - seg(t, S.palanca + 1.2, S.palanca + 1.6)), happy: win(t, S.gratis, S.palanca) || win(t, S.enjambre, S.ahora), angry: t >= S.vulgares - .3 && t < S.sube + 2, wide: win(t, S.geiser + .8, S.vulgares - .3) };
  /* Ramiro: mojado hasta que el Barón sopla; esponjoso después; la burbuja rezagada se lo lleva */
  const seco = t >= S.sopla + 1.45, ramId = seco ? 'ramiroSeco' : 'ramiro', soplo = win(t, S.sopla + .15, S.sopla + 2.6), bubU = sm(seg(t, S.burbuja, S.burbuja + 1.3)), ramBubY = t < S.burbuja + 1.3 ? 0 : 60 * clamp((t - S.burbuja - 1.3) / 1.0) + Math.max(0, t - S.burbuja - 1.9) * 95 + Math.max(0, t - S.arriba2) * Math.max(0, t - S.arriba2) * 60, enBub = t >= S.burbuja + 1.25;
  const ramF = { spy: true, feet: true, quack: hablaTP('ramiro', t) || hablaTP('ramiroSeco', t), blink: blinkAt(t, 1), angry: win(t, S.ahora - .2, S.llave + 1), wide: win(t, S.sifon, S.baja + 3) || win(t, S.burbuja, S.burbuja + 1.4) };
  /* la vuelta: a partir de S.vuelta cada vecino se gira de espaldas al Barón (una ola de giros) */
  const miraLado = (x, i) => { const gira = t >= S.vuelta + .15 + (i % 7) * .09 && t < S.sopla + 3.2; return gira ? x < BX : x > 0; }, brinco = i => { const a = t - (S.vuelta + .15 + (i % 7) * .09); return a > 0 && a < .3 ? Math.sin(a / .3 * PI) * 12 : 0; };
  const sifonCam = cEnc(0, 7000, .09, -5200, -60, -400, -120), wide = cEnc(60, 760, .78, -170, 40, -260, -190), gente = cEnc(-100, 700, 1.0, -120, 60, -150, -150), conde = cuTP('conde', 0, 1000, .9, { y: 170, d: 460 }), condeC = cuTP('conde', 0, 1000, 1.25, { y: 170, d: 380, cy: 30 });
  const ram = cuRamCB(RX, RZ, 1.0, 240), ramC = cuRamCB(RX, RZ, 1.35, 200), rosa = cuTP('rosa', ROX, ROZ, .9, { d: 300 }), rueda = cEnc(-340, 960, 1.7, -60, 50, 420, -110), geiserCam = cEnc(0, 1000, .45, -1000, -150, -900, -600), teoVal = cEnc(-1060, 490, 2.1, -60, 60, 100, -110), tarifa = cuTP('tarifa', -900, 700, .75, { d: 360 });
  const dosBar = cEnc(-390, 560, 1.65, -75, 60, 80, -115), baron = cuTP('secamanos', BX, BZ, .8, { y: BY, d: 300 }), altasCam = cEnc(0, 900, .34, -1500, -40, -500, -220);
  const bubCam = v => { const b = altoNocCB(v, t); return b ? camBubCB(b, 1.15, 460) : wide; };
  const condeTrack = t2 => { const u = sm(seg(t2, S.baja, S.baja + 2.8)), b = arcoCB({ x: 0, y: 2600, z: 2800 }, { x: 0, y: N.CONDE[1] + 80, z: N.CONDE[2] }, u, 120); return cEnc(0, b.z, lerp(.7, 1.1, u), -(b.y + 40), -20, Math.min(b.z - 520, 480), -170); };
  const subeTrack = t2 => { const u = sm(seg(t2, S.sube + .2, S.sube + 3.6)); return cEnc(0, N.CONDE[2] + u * 1800, lerp(1.0, .55, u), -(N.CONDE[1] + 80 + u * 2600), -40, 300, -(160 + u * 900)); };
  const ramSube = t2 => { const h = t2 < S.burbuja + 1.3 ? 0 : 60 * clamp((t2 - S.burbuja - 1.3) / 1.0) + Math.max(0, t2 - S.burbuja - 1.9) * 95 + Math.max(0, t2 - S.arriba2) * Math.max(0, t2 - S.arriba2) * 60; return cEnc(RX, RZ, t2 < S.arriba2 ? 1.5 : lerp(1.5, .8, seg(t2, S.arriba2, S.END)), -(h + 30), 20, RZ - 420, -Math.max(130, h - 40)); };
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.arriba, wide]])], [S.arriba, cuTP('lola', N.LOLA[0], N.LOLA[1], .8, { y: N.LOLA[2], d: 340 })], [S.arriba + 1.6, gente], [S.sifon, t2 => camKeys(t2, [[S.sifon, push(sifonCam, .96)], [S.baja, sifonCam]])], [S.baja, condeTrack], [S.buenas, conde], [S.gratis + 1.7, gente], [S.gratis + 3.0, conde],
    [S.palanca, cuTP('conde', 0, 1000, .7, { y: 170, d: 520 })], [S.enjambre, cEnc(0, 760, .7, -260, -30, -520, -300)], [S.cogido, () => bubCam(N.ALTOS[0])], [S.floto, () => bubCam(N.ALTOS[2])], [S.planta, () => bubCam(N.ALTOS[3])], [S.suben, cEnc(0, 760, .5, -500, -80, -600, -260)], [S.ahora, ram], [S.llave, rueda], [S.geiser, geiserCam], [S.plops, teoVal], [S.plops + 1.2, cEnc(400, 760, .9, -120, 60, -100, -150)],
    [S.ducha, tarifa], [S.gorro, teoVal], [S.altas, t2 => camKeys(t2, [[S.altas, altasCam], [S.vulgares, push(altasCam, .9)]])], [S.vulgares, condeC], [S.sube, subeTrack], [S.seca, () => bubCam(N.ALTOS[7])], [S.baron, dosBar], [S.espaldas, baron], [S.vuelta, wide], [S.sopla, dosBar], [S.sopla + 1.55, ramC], [S.esponjoso, rosa], [S.cuac, ramC], [S.burbuja, cEnc(RX, RZ, 1.4, -120, 40, RZ - 440, -150)], [S.baje, rosa], [S.bajo, cEnc(RX, RZ, 1.5, -(60 + 30), 0, RZ - 420, -180)], [S.arriba2, ramSube]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 21, night: .85, fiesta: true, lit: .8, wet: wet * .9, rain: lluvia, items: put_ => {
    /* el Gran Sifón sobre los tejados y su sombra; el foco barre la plaza */
    if (t >= S.sifon) { put_(7000, () => { if (typeof granSifonCB === 'function') granSifonCB(t, 0, sifY, 7000, { foco: Math.sin(t * .7) * .5, luz: 1, red: .35 * sifonUp, k: 1 }); else { const p = PJ(0, -sifY, 7000), s = PS(7000); ctx.fillStyle = 'rgba(60,110,80,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3000 * s, 700 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,206,216)'; ctx.beginPath(); ctx.ellipse(p[0] - 3000 * s, p[1], 500 * s, 500 * s, 0, 0, TAU); ctx.fill(); } });
      put_(PZ.ZA + .4, () => { sombraSifonCB(sombraX, 1000, 2600, 900, .32 * sifonUp * (1 - seg(t, S.sifon + 9.5, S.sifon + 10.5))); const fx = Math.sin(t * .7) * 1400, p = PJ(fx, 0, 1000), s = PS(1000); LGT(p[0], p[1], 620 * s, '255,244,210', .22 * sifonUp); }); }
    /* Lola en el quiosco con la radio */ vecTP(put_, t, 'lola', { phones: true, wide: win(t, S.arriba, S.baja + 2), happy: t > S.plops }, N.LOLA[0], N.LOLA[1], { y: N.LOLA[2], flip: false, after: () => radioTP(t, N.LOLA[0] + 40, N.LOLA[2], N.LOLA[1] - 4, 1, 1) });
    /* el Conde: baja en su burbuja, se posa en la columna y vuelve a subir */
    if (t >= S.baja && !condeEnSuelo) { const b = t < S.sube + .2 ? condeB : condeS; put_(b.z - 1, () => bubCB(t, b.x, b.y, b.z, 120, { who: 'conde', f: condeF, k: 1, pop: t < S.sube ? condePop : 0, rot: Math.sin(t * 1.3) * .06 })); if (t < S.sube + .2) put_(b.z - 1.1, () => posMark('conde', b.x, b.y - 75, b.z, 150)); }
    if (condeEnSuelo) { vecTP(put_, t, 'conde', condeF, N.CONDE[0], N.CONDE[2], { y: N.CONDE[1], flip: false, after: () => { if (win(t, S.palanca + .3, S.palanca + 1.4)) gasPuffCB(t, S.palanca + .3, N.PIT[0], N.PIT[1], N.PIT[2], 1.2, -1); } }); if (t >= S.sube) put_(N.CONDE[2] - 2, () => bubCB(t, 0, N.CONDE[1] + 80, N.CONDE[2], 120 * seg(t, S.sube, S.sube + .25), { a: 1 })); }
    /* el enjambre y las burbujas que van cogiendo gente */
    if (t >= S.palanca + .4 && t < S.palanca + 9) put_(N.PIT[2] - 3, () => { if (typeof enjambreCB === 'function') { enjambreCB(t, S.palanca + .4, N.PIT[0], N.PIT[1], N.PIT[2], { seed: 3, dur: 3.2, n: 34 }); enjambreCB(t, S.palanca + 2.6, N.PIT[0], N.PIT[1], N.PIT[2], { seed: 9, dur: 3.4, n: 30 }); enjambreCB(t, S.palanca + 5.0, N.PIT[0], N.PIT[1], N.PIT[2], { seed: 17, dur: 3.2, n: 26 }); } });
    /* la que rebota en Ramiro empapado (¡PLOP!): nace del pitorro, llega y se deshace */
    if (win(t, S.suben + .4, S.suben + 1.6)) { const u = clamp((t - S.suben - .4) / .8), b = arcoCB({ x: N.PIT[0], y: N.PIT[1], z: N.PIT[2] }, { x: RX + 30, y: 30, z: RZ - 8 }, u, 90); put_(b.z - 2, () => bubCB(t, b.x, b.y, b.z, lerp(14, 40, u), { pop: clamp((t - S.suben - 1.2) / .3) })); }
    N.ALTOS.forEach((v, i) => { const b = altoNocCB(v, t), [id, x, z] = v, h = ALTO[id] ?? 70; const f = { happy: id === 'pipa' || (id === 'prospero' && t > S.enjambre + 3), wide: id !== 'pipa' && id !== 'severino', card: id === 'severino', sash: id === 'prospero', worry: id === 'fermin', sweat: id === 'fermin', talk: hablaTP(id, t), blink: blinkAt(t, i + 2), party: false };
      if (!b || b.vacia) { vecTP(put_, t, id, { ...f, wide: t > S.palanca, happy: id === 'pipa' }, x, z, { flip: miraLado(x, i), y: (id === 'prospero' ? 50 : 0) + brinco(i), after: id === 'lina' ? () => { const p = PJ(x + 18, -20, z - 2), s = PS(z); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } : null }); if (b) put_(b.z - 2, () => bubCB(t, b.x, b.y, b.z, b.r, {})); return; }
      if (id === 'lina') put_(b.z + .5, () => paraguas(b.x, b.y - h * .45 - 20, b.z + .5));
      put_(b.z, () => { bubCB(t, b.x, b.y, b.z, b.r, { who: id, f, k: 1, rot: Math.sin(t * 1.1 + i) * .08, flip: x > 0 }); posMark(id, b.x, b.y - h * .5, b.z, h); if (id === 'beige' && win(t, S.enjambre + 3, S.sube)) { const p = PJ(b.x + 30, -(b.y + 10 + (Math.floor(t * 3) % 2 ? 0 : 14)), b.z - 2), s = PS(b.z); ctx.fillStyle = 'rgb(120,40,40)'; ctx.fillRect(p[0] - 4 * s, p[1] - 10 * s, 8 * s, 10 * s); ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(p[0] - 7 * s, p[1] - 2 * s, 14 * s, 3 * s); } }); });
    N.BAJOS.forEach((v, i) => { const b = bajoNocCB(v, t), [id, x, z] = v, h = ALTO[id] ?? 70, f = { wide: t > S.palanca && !(b && b.caido), happy: t > S.plops + 2.2, talk: hablaTP(id, t), blink: blinkAt(t, i + 11), wet: !!(b && b.caido) };
      if (!b || b.vacia || b.caido) { const aterriza = b && b.tcae !== undefined ? clamp((t - b.tcae) / .25) : 1, sy = b && b.caido ? 1 - .35 * Math.sin(aterriza * PI) : 1; luchador(put_, id, f, x, b && b.caido ? 0 : 0, z, { flip: miraLado(x, i + 3), sy, sx: 1 + (1 - sy) * .6, h, after: () => { if (b && b.caido && (id === 'teo' || id === 'valeria' || id === 'tarifa')) empapadoPQ(id, f, x, 0, z, t); if (b && b.caido && id === 'teo' && win(t, S.gorro, S.gorro + 2)) signoTP(id, f, x, 0, z, '?', .9); } }); if (b && b.vacia) put_(b.z - 2, () => bubCB(t, b.x, b.y, b.z, b.r, {})); return; }
      if (b.pop !== undefined && b.pop > 0) { luchador(put_, id, { ...f, wide: true }, b.x, b.y, b.z, { flip: x > 0, rot: Math.sin(t * 20) * .1, h }); put_(b.z - 2, () => bubCB(t, b.x, b.y + h * .5, b.z, b.r, { pop: b.pop })); return; }
      put_(b.z, () => { bubCB(t, b.x, b.y, b.z, b.r, { who: id, f, k: 1, rot: Math.sin(t * 1.3 + i) * .1, flip: x > 0 }); posMark(id, b.x, b.y - h * .5, b.z, h); }); });
    N.MIRAN.forEach(([id, x, z], i) => vecTP(put_, t, id, { wide: t > S.palanca && t < S.plops + 2, happy: t > S.plops + 2, wet: wet > .5 }, x, z, { flip: miraLado(x, i + 1), y: brinco(i + 1) }));
    /* Rosa en la llave; Ramiro; el Barón */
    vecTP(put_, t, 'rosa', { happy: win(t, S.esponjoso - .3, S.cuac + 1) || win(t, S.plops + 1, S.altas), wide: win(t, S.ahora, S.geiser) || win(t, S.baje - .2, S.bajo + 1), angry: win(t, S.llave, S.geiser + 1), blink: blinkAt(t, 3) }, ROX, ROZ, { flip: t >= S.vuelta + .3 && t < S.sopla + 3.2 ? false : true, after: () => { if (win(t, S.esponjoso, S.esponjoso + 2.2)) signoTP('rosa', {}, ROX, 0, ROZ, '~', .9, '255,220,150', { flip: true }); if (win(t, S.baje, S.bajo + 1.2)) signoTP('rosa', {}, ROX, 0, ROZ, '!', .9, '255,240,120', { flip: true }); }, y: win(t, S.esponjoso, S.esponjoso + 2.2) ? Math.abs(Math.sin(t * 14)) * 4 : 0 });
    if (typeof fuenteNuevaCB === 'function') fuenteNuevaCB(t, put_, { llave, geiser, gas: 0 });
    if (!enBub) vecTP(put_, t, ramId, { ...ramF, ...(soplo ? { blink: Math.floor(t * 9) % 3 === 0 } : {}) }, RX, RZ, { flip: true, who: ramId, after: () => { placaTP(RX - 4, 20, RZ - 1, 1); if (!seco) empapadoPQ(ramId, ramF, RX, 0, RZ, t); posMark('ramiro', RX, 0, RZ, 46); posMark('ramiroSeco', RX, 0, RZ, 50); if (soplo) { const p = PJ(RX + (hsh(Math.floor(t * 30), 1) - .5) * 6, 0, RZ - 1); void p; } plumasCB(t, S.sopla + 1.45, RX, 26, RZ - 3); } });
    else { const by = ramBubY + 30; put_(RZ - 1, () => { bubCB(t, RX + Math.sin(t * 1.2) * 8, by, RZ, 72, { who: 'ramiroSeco', f: { ...ramF, wide: win(t, S.burbuja, S.baje) }, k: 1, rot: Math.sin(t * 1.5) * .1, flip: t < S.bajo - .2 }); posMark('ramiroSeco', RX, by - 25, RZ, 50); }); }
    if (win(t, S.burbuja, S.burbuja + 1.3)) { const b = arcoCB({ x: RX + 200, y: 1400, z: RZ + 400 }, { x: RX, y: 30, z: RZ }, bubU, 0); put_(b.z - 1, () => bubCB(t, b.x, b.y, b.z, lerp(60, 72, bubU), {})); }
    put_(BZ, () => baronDraw(t, BX, BY, BZ, { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), happy: t > S.sopla + 1.4 && t < S.esponjoso + 2, blow: soplo, angry: win(t, S.espaldas, S.sopla) }, { flip: false, jet: .3 }));
  }, fx: () => {
    if (soplo) { const A = toPx(PJ(BX + 30, -(BY + 20), BZ)), B = toPx(PJ(RX - 10, -30, RZ)), k = Math.min(1, (t - S.sopla - .15) / .3) * (1 - seg(t, S.sopla + 2.2, S.sopla + 2.6)); blastPx(t, A, B, k, 1.1); ondasCalorCB(t, A, B, k); }
    if (lluvia > .02) { if (typeof lluviaCB === 'function') lluviaCB(t, lluvia, { col: '200,222,250' }); else lluviaPQ(t, lluvia); }
    N.BAJOS.forEach((v, i) => { const [id, x, z, r, tc, tp] = v, h = ALTO[id] ?? 70, hy = 40 + 14 * (tp - tc) + h * .5; ono(i % 2 ? '¡PLOF!' : '¡PLOP!', t, tp, x, hy + r, z, '#bfe8ff', .8); chispaGolpe(t, tp, x, hy, z, '200,236,255'); salpica(t, tp, x, hy, z, .6); });
    ono('¡PLOP!', t, S.suben + 1.2, RX + 30, 90, RZ - 8, '#bfe8ff', .8); salpica(t, S.suben + 1.2, RX + 30, 40, RZ - 8, .5);
  } });
  if (win(t, S.sopla + .2, S.sopla + 1.1)) onomaGO(t, S.sopla + .2, '¡PFFF!', .38, .34, '255,210,150');
  if (win(t, S.plops + .1, S.plops + 1.0)) onomaGO(t, S.plops + .1, '¡PLOP!', .3, .3, '190,232,255'); if (win(t, S.plops + .9, S.plops + 1.8)) onomaGO(t, S.plops + .9, '¡PLOP!', .66, .34, '190,232,255');
  postFx(t, { tone: [200, 206, 255], vig: .6 }); fadesCB(t, S, 1.0, 0); fadeTo('#000', Math.max(corteCB(t, S.sifon - .05, .2), corteCB(t, S.arriba2 - .02, .15))); }
/* =====================================================================
   LA SUBIDA (CBSUB) · Almagre pequeño abajo, las burbujas con el pueblo dentro, Lina que se acerca, la red que los recoge
   ===================================================================== */
const SUB_CB = { RAM: { x: 0, y: 70, z: 500, r: 90 },
  /* [id, x, y, z, r, cara, giro] · las otras siete burbujas; Lina se mueve aparte */
  OTROS: [['pipa', -520, 160, 820, 68, { happy: true }, 0], ['fermin', 360, 210, 660, 60, { worry: true, sweat: true, wide: true }, .55], ['beige', -820, 80, 1120, 96, { wide: true }, 0], ['botones', 720, 250, 1200, 96, { wide: true, disp: '^^' }, 0], ['severino', -260, 270, 1320, 66, { card: true }, 0], ['prospero', 900, 120, 1480, 96, { sash: true, wide: true }, 0], ['tito', -660, 330, 1420, 72, { wide: true }, 0]] };
/* la burbuja de cada uno en t (meciéndose; Fermín se acerca a Lina al final; en el racimo todas convergen en la red) */
function burbSubCB(i, t) { const S = CBSUB, [id, x0, y0, z0, r, f, rot] = SUB_CB.OTROS[i]; let x = x0, y = y0, z = z0; if (id === 'fermin') { const u = sm(seg(t, S.fermin, S.fermin + 1.6)); x = lerp(x0, 330, u); y = lerp(y0, 140, u); z = lerp(z0, 560, u); }
  const rac = sm(seg(t, S.racimo - .5, S.END)), tx = (hsh(i, 41) - .5) * 1000, ty = 760 + hsh(i, 42) * 260, tz = 1950 + hsh(i, 43) * 500; x = lerp(x, tx, rac); y = lerp(y, ty, rac) + sm(seg(t, S.red, S.END)) * 160; z = lerp(z, tz, rac);
  return { id, x: x + Math.sin(t * .5 + i * 1.7) * 24, y: y + Math.sin(t * .7 + i * 1.3) * 16, z, r, f, rot: rot + Math.sin(t * .9 + i) * .07 }; }
function linaSubCB(t) { const S = CBSUB, u = sm(seg(t, S.lina, S.lina + 2.3)), rac = sm(seg(t, S.racimo - .5, S.END)); return { id: 'lina', x: lerp(lerp(640, 178, u), 180, rac) + Math.sin(t * .55) * 10, y: lerp(lerp(150, 72, u), 820, rac) + Math.sin(t * .8 + 2) * 10 + sm(seg(t, S.red, S.END)) * 160, z: lerp(lerp(980, 440, u), 1980, rac), r: 62 }; }
function ramSubCB(t) { const S = CBSUB, R = SUB_CB.RAM, rac = sm(seg(t, S.racimo - .5, S.END)); return { x: lerp(R.x, -40, rac) + Math.sin(t * .6) * 12, y: lerp(R.y, 790, rac) + Math.sin(t * .85) * 10 + sm(seg(t, S.red, S.END)) * 160, z: lerp(R.z, 1900, rac), r: R.r }; }
function sceneSubidaCB(t) { T_TP = t; SOL.on = 0; const S = CBSUB, alt = lerp(30, 280, Math.pow(seg(t, S.A, S.END), 1.35)), R = ramSubCB(t), L = linaSubCB(t), redY = lerp(2600, 1100, sm(seg(t, S.red, S.racimo + 1.5))) + Math.sin(t * .4) * 30;
  const general = t2 => cEnc(0, 900, .55, -140, -60, -420, -70 - seg(t2, S.A, S.volar) * 20), ramCu = () => camBubCB(R, 1.15, 400), linaCu = () => camBubCB(L, 1.15, 380), dos = () => { const m = { x: (R.x + L.x) / 2, y: (R.y + L.y) / 2 + 10, z: (R.z + L.z) / 2, r: 150 }; return camBubCB(m, 1.05, 520); };
  const ferminB = () => burbSubCB(1, t), ferminCu = () => camBubCB(ferminB(), 1.1, 380), ferLina = () => { const F = ferminB(); return camBubCB({ x: (F.x + L.x) / 2, y: (F.y + L.y) / 2, z: (F.z + L.z) / 2, r: 130 }, 1.05, 480); };
  camSet(planoTP(t, [[S.A, general], [S.volar, () => camBubCB(burbSubCB(0, t), 1.1, 420)], [S.ovillo, ferminCu], [S.nube, () => camBubCB(burbSubCB(3, t), 1.1, 420)], [S.lina, dos], [S.pincho, linaCu], [S.ocupese, dos], [S.espere, ramCu], [S.vanabajar, dos], [S.comolosabe, linaCu], [S.copa, t2 => camKeys(t2, [[S.copa, ramCu()], [S.fermin, push(ramCu(), 1.12)]])],
    [S.fermin, ferLina], [S.nomires, ferminCu], [S.mirame, linaCu], [S.mirame + 1.3, ferLina], [S.red, t2 => cEnc(0, 1500, .5, -(lerp(700, 1000, seg(t2, S.red, S.END))), -140, -300, -90)]]));
  fill('#000');
  const items = put_ => {
    /* las burbujas con el pueblo */
    SUB_CB.OTROS.forEach((v, i) => { const b = burbSubCB(i, t), h = ALTO[b.id] ?? 70, f = { ...b.f, talk: hablaTP(b.id, t), blink: blinkAt(t, i + 20) }; put_(b.z, () => { bubCB(t, b.x, b.y, b.z, b.r, { who: b.id, f, k: 1, rot: b.rot, flip: b.x > 0 }); posMark(b.id, b.x, b.y - h * .5, b.z, h);
      if (b.id === 'beige') { const p = PJ(b.x + 26, -(b.y + 6 + (Math.floor(t * 2.5) % 2 ? 0 : 12)), b.z - 2), s = PS(b.z); ctx.fillStyle = 'rgb(120,40,40)'; ctx.fillRect(p[0] - 4 * s, p[1] - 10 * s, 8 * s, 10 * s); ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(p[0] - 7 * s, p[1] - 2 * s, 14 * s, 3 * s); } }); });
    put_(L.z + .5, () => paraguas(L.x, L.y - 48, L.z + .5)); put_(L.z, () => { bubCB(t, L.x, L.y, L.z, L.r, { who: 'lina', f: { talk: hablaTP('lina', t), blink: blinkAt(t, 7), happy: t > S.mirame - .2 || win(t, S.pincho, S.ocupese + 1), wide: win(t, S.comolosabe, S.copa) }, k: 1, rot: Math.sin(t * .8) * .06, flip: true }); posMark('lina', L.x, L.y - 28, L.z, 56); });
    put_(R.z, () => { bubCB(t, R.x, R.y, R.z, R.r, { who: 'ramiroSeco', f: { spy: true, feet: true, quack: hablaTP('ramiroSeco', t), blink: blinkAt(t, 1), angry: win(t, S.espere, S.copa + 2) }, k: 1, rot: Math.sin(t * .7) * .08, flip: false }); posMark('ramiroSeco', R.x, R.y - 25, R.z, 50); });
    /* burbujas vacías pequeñas que pasan */ for (let i = 0; i < 12; i++) { const u = ((t - S.A) * (.05 + hsh(i, 51) * .06) + hsh(i, 52)) % 1, z = 300 + hsh(i, 53) * 1300, x = (hsh(i, 54) - .5) * 2200 + Math.sin(t * .4 + i) * 60, y = -300 + u * 1100; put_(z + 1, () => bubCB(t, x, y, z, 14 + hsh(i, 55) * 18, { a: .8 })); }
    /* la red del Gran Sifón entrando por arriba (y el casco, si está) */
    if (t >= S.red - .5) { put_(2400, () => mallaCB(t, 0, redY, 1700, 2700, 3400, 700, { a: .75 * seg(t, S.red - .5, S.red + 1.5) })); if (typeof granSifonCB === 'function') put_(3600, () => granSifonCB(t, 0, redY + 1500, 3600, { red: 1, luz: 1, k: 1, foco: 0 })); }
  };
  if (typeof drawCieloCB === 'function') drawCieloCB(t, { alt, items, fx: () => {} }); else cieloProvCB(t, { alt, items });
  postFx(t, { tone: [206, 214, 255], vig: .55 }); fadesCB(t, S, .7, .7); }
/* cielo provisional (hasta que exista drawCieloCB): degradado nocturno, estrellas, luna y el pueblo como un plano de luces abajo */
function cieloProvCB(t, o) { lightsBegin(); T0(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(22,26,58)'); g.addColorStop(.6, 'rgb(48,60,110)'); g.addColorStop(1, 'rgb(30,36,70)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  for (let i = 0; i < 90; i++) { const p = PJ(CAM.x + (hsh(i, 1) - .5) * 40000, -4000 - hsh(i, 2) * 9000, 20000); ctx.fillStyle = `rgba(255,255,240,${.5 + .5 * hsh(i, 3)})`; ctx.fillRect(p[0], p[1], 1.6, 1.6); }
  { const p = PJ(CAM.x + 9000, -7000, 20000); ctx.fillStyle = 'rgb(250,246,220)'; ctx.beginPath(); ctx.arc(p[0], p[1], 120, 0, TAU); ctx.fill(); }
  hplane(CBE.tierra, -20000, 20000, 800, 40000, o.alt * 100, { a: .95 }); nubesVivas(t, { y0: .5, y1: .8, n: 5, a: .25, seed: 7, col: [120, 140, 200] });
  if (o.items) o.items(put, t); flush(); lightsComp(0); lightsComp(1); }
/* =====================================================================
   LA BANDEJA (CBBAN) · la pelea de jefe en la cubierta del Gran Sifón, tres asaltos y el momento más bajo
   La coreografía: ramBanCB(tf) dice dónde está Ramiro y en qué pose; condeBanCB(tf), el Conde; IMP_CB, cada golpe (onomatopeya,
   chispa, empujón de cámara, hit-stop, temblor del manómetro). RAL_CB es la cámara lenta de la patada voladora.
   ===================================================================== */
const BAN_CB = { CZ: 1200, PIT: [-34, 132, -6], MAST: [0, 1300], RAIL: 110, X1: 700, Z1: 1500,
  /* las burbujas de la red (donde rebota y donde va Lina): [x, y (bajo la cubierta, negativo), z, r] */
  RED: [[-520, -220, 1760, 100], [-250, -200, 1950, 100], [-300, -250, 1900, 62], [-100, -210, 2050, 60], [300, -260, 2000, 70], [600, -230, 1850, 66], [-700, -300, 2200, 96], [100, -330, 2300, 96], [450, -340, 2400, 96]] };
const RAL_CB = [553.9, 554.5, .3];
const ralentiCB = t => t >= RAL_CB[0] && t < RAL_CB[1] ? RAL_CB[0] + (t - RAL_CB[0]) * RAL_CB[2] : t;
/* los golpes: [t, x, y, z, fuerza, quién pega ('r' Ramiro al Conde · 'c' el Conde a Ramiro · 'x' el mundo), onomatopeya, color] */
const IMP_CB = (() => { const B = CBBAN, L = [], add = (t, x, y, z, pw, by, ono = '', col = '#ffd84a') => L.push({ t, x, y, z, pw, by, ono, col });
  add(B.mojado, -330, 50, 1320, 2, 'c', '¡PSSHH!', '#9fe4ff'); add(B.boing1, -520, -110, 1760, 1.5, 'x', '', '#ffffff'); add(B.boing2, -250, -90, 1950, 1.5, 'x', '', '#ffffff');
  add(B.paf, -40, 90, 1205, 1.5, 'r', '¡PAF!'); add(B.zas, 30, 110, 1205, 1.5, 'r', '¡ZAS!'); add(B.pum, 90, 70, 1205, 2, 'r', '¡PUM!'); add(B.monoculo, 190, 150, 1198, 1.5, 'r', '¡TOC!', '#e0e0e0');
  add(B.rebote1, 10, 60, 1190, 1.2, 'x', '¡BOING!', '#ffffff'); add(B.rebote2, 10, 80, 1190, 1.2, 'x', '¡BOING!', '#ffffff'); add(B.ploc, 60, 120, 1195, 2.5, 'r', '', '#bfe8ff');
  add(B.chof, -250, 40, 1050, 2, 'c', '', '#9fe4ff'); add(B.resbala + .82, 590, 50, 1120, 1.5, 'x', '¡PAF!', '#ffffff'); add(B.boing3, 930, -750, 1180, 1.5, 'x', '¡BOING!', '#ffffff');
  add(B.kapow, 600, 90, 1110, 3, 'r', '', '#ffd84a'); add(B.kapow + .62, 20, 130, 1290, 2, 'x', '¡CLANG!', '#e0e0e0'); add(B.bola + 1.1, 70, 110, 1250, 1.5, 'r', '', '#bfe8ff');
  add(B.combo2 + .18, 170, 90, 1225, 1.5, 'r', '¡PAF!'); add(B.combo2 + .78, 230, 100, 1225, 1.5, 'r', '¡ZAS!'); add(B.combo2 + 1.38, 300, 70, 1225, 2, 'r', '¡PUM!');
  add(B.granchorro + 1.22, 640, 60, 1470, 2.5, 'c', '¡PAF!', '#ffffff');
  return L.sort((a, b) => a.t - b.t); })();
const HOLDS_CB = IMP_CB.filter(I => I.pw >= 2).map(I => [I.t, .035 + .03 * I.pw]);
const hitStopCB = t => { for (const [h, d] of HOLDS_CB) if (t >= h && t < h + d) return h; return t; };
function camGolpeCB(c, t) { let z = 0, s = 0; for (const I of IMP_CB) { const a = t - I.t; if (a < 0 || a > 1) continue; z += .035 * I.pw * Math.exp(-a * 9); s += .14 * I.pw * Math.exp(-a * 7); } if (z < .001 && s < .01) return c; const k = 1 + Math.min(z, .22); return shake({ ...c, zoom: c.zoom * k, tx: (c.tx ?? 0) * k, ty: (c.ty ?? 0) * k }, t, Math.min(s, 1.4)); }
function cuadroImpactoCB(t, suave = 1) { for (const I of IMP_CB) { if (I.pw < 2.5) continue; const a = t - I.t; if (a < 0 || a > .3) continue; const c = toPx(PJ(I.x, -I.y, I.z)); if (a < .07) tint('255,255,255', .45 * suave, 'screen'); lineasFocoCB(c[0], c[1], (a < .07 ? 1 : 1 - (a - .07) / .23) * suave); } }
/* los bares del manómetro a lo largo de la pelea y el vaso */
function baresCB(t) { const B = CBBAN, V = CBVAS; return lerpKCB([[B.paf, 60], [B.paf + .25, 57], [B.zas, 57], [B.zas + .25, 54], [B.pum, 54], [B.pum + .3, 50], [B.monoculo, 50], [B.monoculo + .4, 45], [B.ploc, 45], [B.ploc + .4, 38], [B.kapow, 38], [B.kapow + .5, 30], [B.bola + 1.1, 30], [B.bola + 1.5, 25], [B.combo2 + .18, 25], [B.combo2 + 1.6, 20], [V.sirve + .3, 20], [V.singas, 0]], t); }
/* la escora de la nave (−1…1) y cuánto se desliza todo en x por ella */
const escoraCB = t => { const B = CBBAN; if (t < B.escora) return 0; if (t < B.escora + .9) return -sm((t - B.escora) / .9); if (t < B.escora + 1.8) return lerp(-1, 1, sm((t - B.escora - .9) / .9)); if (t < B.levanta + .2) return 1; return 1 - sm(seg(t, B.levanta + .2, B.levanta + 1.4)); };
const deslizaCB = t => { const e = escoraCB(t); return e < 0 ? e * 180 : e * 90; };
/* el Conde en t: dónde está, cara, aplastamiento, si está dentro del escudo o colgado de la palanca */
function condeBanCB(t) { const B = CBBAN, C = { x: 0, y: 0, z: BAN_CB.CZ, sx: 1, sy: 1, rot: 0, f: {}, escudo: false, palanca: false, vis: true };
  C.x = lerpKCB([[B.paf, 0], [B.paf + .2, 60], [B.zas, 60], [B.zas + .2, 120], [B.pum, 120], [B.pum + .3, 180], [B.chof - .4, 180], [B.chof, -110], [B.chof + .4, -110], [B.chof + 1.0, 100], [B.escora, 100], [B.resbala - .2, 100], [B.resbala + .82, 620], [B.kapow + .05, 620], [B.kapow + .62, 30], [B.treinta, 30], [B.treinta + .6, 60], [B.bola + 1.1, 60], [B.bola + 1.4, 140], [B.combo2 + .18, 140], [B.combo2 + .4, 200], [B.combo2 + .78, 200], [B.combo2 + 1.0, 260], [B.combo2 + 1.38, 260], [B.combo2 + 1.65, 330], [B.sesenta, 330], [B.sesenta + 1.2, 140], [B.palanca, 140], [B.palanca + .5, -300]], t) + (t >= B.escora && t < B.resbala ? deslizaCB(t) : 0);
  C.z = lerpKCB([[B.resbala, 1200], [B.resbala + .82, 1120], [B.kapow + .05, 1120], [B.kapow + .62, 1290], [B.treinta, 1290], [B.treinta + .6, 1250], [B.sesenta, 1250], [B.sesenta + 1.2, 1280], [B.palanca, 1280], [B.palanca + .5, 1300]], t);
  if (t >= B.palanca + .3) { C.palanca = true; const sube = sm(seg(t, B.palanca, B.palanca + .5)), baja = sm(seg(t, B.palanca + .55, B.palanca + 1.5)); C.y = lerp(0, 330, sube) - baja * 180; C.x = lerp(140, -300, sube); C.rot = -.25 * sube + .2 * baja; }
  C.escudo = t >= B.escudo + .25 && t < B.ploc + .05;
  const hit = IMP_CB.find(I => I.by === 'r' && t >= I.t - .02 && t < I.t + .4), hitU = hit ? (t - hit.t) / .4 : 0;
  if (hit) { const k = Math.sin(clamp(hitU) * PI); C.sx = 1 + .18 * k * hit.pw / 2; C.sy = 1 - .16 * k * hit.pw / 2; C.rot += .18 * k * (hit.x < C.x ? 1 : -1) * 0 + .12 * k; }
  if (win(t, B.kapow + .62, B.treinta - .2)) { C.sy = .82; C.sx = 1.1; C.rot = .28 * (1 - seg(t, B.treinta - 1, B.treinta - .2)); }
  if (win(t, B.furia, B.barrido2 + 1.2)) { C.sx = 1 + .05 * Math.sin(t * 40); }
  if (win(t, B.cuidado, B.cuidado + 1.6)) { const k = Math.sin(seg(t, B.cuidado, B.cuidado + 1.6) * PI); C.sx = 1 + .12 * k; C.sy = 1 - .06 * k; }
  const asalto = t < B.escudo ? 1 : t < B.treinta ? 2 : 3, fizz = t < B.cuidado ? 1 : asalto === 1 ? 2 : 3;
  const lever = Math.max(seg(t, B.chorro1 - .1, B.chorro1 + .2) * (1 - seg(t, B.chorro1 + 1.1, B.chorro1 + 1.4)), seg(t, B.chorro2 + .9, B.chorro2 + 1.2) * (1 - seg(t, B.rueda + .9, B.rueda + 1.2)), seg(t, B.lluvia - .1, B.lluvia + .2) * (1 - seg(t, B.ciego + 1.0, B.ciego + 1.4)), seg(t, B.furia, B.furia + .3) * (1 - seg(t, B.escora - .2, B.escora + .1)), seg(t, B.pincha + .5, B.pincha + .8) * (1 - seg(t, B.cae, B.cae + .3)), seg(t, B.escudo - .2, B.escudo + .1) * (1 - seg(t, B.escudo + .6, B.escudo + .9)), seg(t, B.levanta, B.levanta + .3) * (1 - seg(t, B.pincha, B.pincha + .3)), win(t, B.furia, B.escora) ? 1 : 0);
  C.f = { talk: hablaTP('conde', t), blink: blinkAt(t, 5), hit: !!hit || win(t, B.kapow + .62, B.treinta - .4), fizz, ph: Math.floor(t * (5 + fizz * 3)) % 4, bares: Math.round(baresCB(t)), lever, monoculo: t < B.monoculo, happy: win(t, B.bienvenido, B.alma) || win(t, B.granchorro + 1.2, B.END), angry: win(t, B.mimonoculo, B.escudo) || win(t, B.furia, B.resbala) || win(t, B.sesenta - .4, B.granchorro) || win(t, B.treinta, B.doble), wide: win(t, B.mimalla - .3, B.combo2) || win(t, B.alma, B.cuidado) || win(t, B.cae - .5, B.kapow) };
  return C; }
/* Ramiro en t: posición, pose (seco → ramiroSeco; mojado → ramiroKF con wet), giro, aplastamiento, y si va dentro de una burbuja */
function ramBanCB(t) { const B = CBBAN, R = { x: -320, y: 0, z: 1320, id: 'ramiroKF', p: 'guard', rot: 0, sx: 1, sy: 1, flip: false, a: 1, bub: 0, hat: true, eye: 'f', beak: false, seco: false, wet: true, anda: false, lineas: 0, rem: 0 };
  const seco = t < B.mojado || win(t, B.sacude + 1.4, B.pincha + .55); R.seco = seco; R.wet = !seco; R.id = seco ? 'ramiroSeco' : 'ramiroKF';
  const des = t >= B.escora && t < B.resbala ? deslizaCB(t) : 0;
  const entra = seg(t, B.A + .9, B.bienvenido - .1);
  if (t < B.bienvenido - .1) { const b = arcoCB({ x: 0, y: 150, z: 1500 }, { x: -320, y: 70, z: 1320 }, sm(entra), 0); return { ...R, x: b.x, y: b.y - 25, z: b.z, bub: 1, p: 'float', eye: 'o' }; }
  if (t < B.bienvenido + .3) { const u = seg(t, B.bienvenido - .1, B.bienvenido + .3); return { ...R, y: 45 * (1 - u) * (1 - u), sy: u > .85 ? .8 : 1, sx: u > .85 ? 1.15 : 1, p: 'crouch', eye: 'w' }; }
  if (t < B.cuidado + .3) return { ...R, p: t < B.alma ? 'stand' : 'guard', eye: t < B.alma ? 'o' : 'f', beak: hablaTP('ramiroSeco', t) };
  if (t < B.mojado) { const k = win(t, B.chorro1 + .3, B.mojado) ? 1 : 0; return { ...R, p: 'block', eye: k ? 's' : 'f', rot: k ? -.18 : 0, sx: k ? .92 : 1 }; }
  /* el chorro lo manda de espaldas fuera de la cubierta: rebota en dos burbujas de la red y vuelve en un arco alto */
  if (t < B.boing1) { const u = seg(t, B.mojado, B.boing1), b = arcoCB({ x: -330, y: 0, z: 1320 }, { x: -520, y: -120, z: 1760 }, u, 150); return { ...R, ...b, p: 'float', eye: 'w', beak: u < .3, rot: -u * 2.6, lineas: 1 }; }
  if (t < B.boing2) { const u = seg(t, B.boing1, B.boing2), b = arcoCB({ x: -520, y: -120, z: 1760 }, { x: -250, y: -100, z: 1950 }, u, 380); return { ...R, ...b, p: 'tuck', eye: 'w', rot: u * TAU, flip: false }; }
  if (t < B.paf - .22) { const u = seg(t, B.boing2, B.paf - .22), b = arcoCB({ x: -250, y: -100, z: 1950 }, { x: -140, y: 0, z: 1215 }, u, 460); return { ...R, ...b, p: u < .7 ? 'float' : 'kick', eye: 'f', rot: u < .7 ? u * TAU * 1.5 : 0, flip: false }; }
  if (t < B.paf) { const u = seg(t, B.paf - .22, B.paf); return { ...R, x: lerp(-140, -80, u), z: 1212, p: 'punchN', sy: 1 - .25 * (1 - u), sx: 1 + .2 * (1 - u) }; }
  if (t < B.sombrero) { const x = lerpKCB([[B.paf, -80], [B.zas - .1, -80], [B.zas, -20], [B.pum - .1, -20], [B.pum, 20]], t), p = t < B.zas - .1 ? 'punchN' : t < B.pum - .1 ? 'spinK' : 'kick', rot = t >= B.zas - .1 && t < B.pum - .1 ? seg(t, B.zas - .1, B.zas + .35) * TAU : 0; return { ...R, x, z: 1212, p, rot, sx: t >= B.paf && t < B.paf + .12 ? 1.12 : 1 }; }
  if (t < B.chorro2) { const vuela = win(t, B.sombrero, B.sombrero + 2.2); return { ...R, x: 20, z: 1212, p: t < B.sombrero + .3 ? 'chopUp' : vuela ? 'reach' : 'guard', hat: !vuela, eye: 'f' }; }
  if (t < B.rueda) return { ...R, x: 20, z: 1212, p: win(t, B.rueda - .3, B.rueda) ? 'crouch' : 'guard', eye: win(t, B.chorro2 + .8, B.rueda) ? 'w' : 'f' };
  if (t < B.rueda + .75) { const u = seg(t, B.rueda, B.rueda + .75); return { ...R, x: lerp(20, -300, u), z: lerp(1212, 1000, u), p: 'tuck', rot: -u * TAU * 1.5, sy: .85, lineas: 1 }; }
  if (t < B.rebote1 - .55) return { ...R, x: -300, z: 1000, p: 'guard', beak: false };
  /* asalto 2: dos patadas que rebotan en el escudo */
  if (t < B.rebote1) { const u = seg(t, B.rebote1 - .55, B.rebote1); return { ...R, x: lerp(-300, -30, u), y: 30 * Math.sin(u * PI) + 20 * u, z: lerp(1000, 1182, u), p: 'kick', lineas: 1 };
  }
  if (t < B.rebote2 - .5) { const u = seg(t, B.rebote1, B.rebote1 + .6), b = arcoCB({ x: -30, y: 20, z: 1182 }, { x: -360, y: 0, z: 1000 }, u, 120); return { ...R, ...b, p: u < 1 ? 'float' : 'crouch', eye: 'w', rot: -u * TAU, a: Math.floor(t * 22) % 2 && u < .5 ? .5 : 1 }; }
  if (t < B.rebote2) { const u = seg(t, B.rebote2 - .5, B.rebote2); return { ...R, x: lerp(-360, -30, u), y: 90 * Math.sin(u * PI) + 40 * u, z: lerp(1000, 1182, u), p: 'kick', rot: -.3 * u, lineas: 1 }; }
  if (t < B.sacude) { const u = seg(t, B.rebote2, B.rebote2 + .6), b = arcoCB({ x: -30, y: 40, z: 1182 }, { x: -420, y: 0, z: 980 }, u, 140); return { ...R, ...b, p: u < 1 ? 'float' : t < B.sacudase + .6 ? 'crouch' : 'guard', eye: u < 1 ? 'w' : 'f', rot: u < 1 ? -u * TAU : 0 }; }
  if (t < B.ploc - .35) { const u = seg(t, B.sacude, B.sacude + 1.4), sh = u < 1 ? Math.sin(t * 60) * .22 : 0; return { ...R, x: -420, z: 980, p: u < 1 ? (Math.floor(t * 16) % 2 ? 'shake' : 'shake2') : 'guard', rot: sh, sx: u < 1 ? 1.15 : 1, eye: u < 1 ? 's' : 'f', sacude: u < 1 }; }
  if (t < B.ploc) { const u = seg(t, B.ploc - .35, B.ploc); return { ...R, x: lerp(-420, -30, u), y: 40 * Math.sin(u * PI) + 30 * u, z: lerp(980, 1182, u), p: 'kick', lineas: 1 }; }
  if (t < B.lluvia) { const u = seg(t, B.ploc, B.ploc + .5); return { ...R, x: lerp(-30, -250, u), y: 30 * (1 - u) * Math.sin(u * PI) + 30 * (1 - u), z: lerp(1182, 1050, u), p: u < 1 ? 'kick' : 'guard', rot: 0 }; }
  if (t < B.chof) { const look = Math.floor(t * 2.5) % 2 === 0; return { ...R, x: -250, z: 1050, p: t < B.ciego ? 'guard' : 'block', eye: t < B.ciego ? 'f' : 'w', flip: t >= B.ciego ? look : false }; }
  if (t < B.abanico) { const u = seg(t, B.chof, B.chof + .7), b = arcoCB({ x: -250, y: 0, z: 1050 }, { x: -560, y: 0, z: 1000 }, u, 130); return { ...R, ...b, p: u < 1 ? 'float' : 'crouch', eye: 'w', beak: u < .4, rot: u < 1 ? u * 4 : 0, a: Math.floor(t * 22) % 2 && u < .6 ? .5 : 1 }; }
  if (t < B.furia) { const ab = win(t, B.abanico, B.abanico + 1.6); return { ...R, x: -560, z: 1000, p: ab ? (Math.floor(t * 8) % 2 ? 'reach' : 'chop') : 'guard', hat: !ab, abanica: ab }; }
  if (t < B.barrido1 + .3) return { ...R, x: -520, z: 1000, p: 'guard' };
  if (t < B.barrido2 - .1) { const u = seg(t, B.barrido1 + .3, B.barrido1 + .9); return { ...R, x: -520, y: u < 1 ? 130 * Math.sin(u * PI) : 0, z: 1000, p: u < 1 ? 'tuck' : 'guard', eye: 'f' }; }
  if (t < B.escora) { const u = seg(t, B.barrido2 + .15, B.barrido2 + .75); return { ...R, x: -520, z: 1000, p: u > 0 && u < 1 ? 'crouch' : 'guard', sy: u > 0 && u < 1 ? .55 : 1, sx: u > 0 && u < 1 ? 1.25 : 1 }; }
  if (t < B.resbala) return { ...R, x: -520 + des, z: 1000, p: 'guard', eye: 'w', rot: -escoraCB(t) * .12, anda: Math.abs(escoraCB(t)) > .3 };
  if (t < B.levanta) { const u = sm(seg(t, B.resbala, B.resbala + .82)); return { ...R, x: lerp(-430, 560, u), z: lerp(1000, 1120, u), p: u < 1 ? 'crouch' : 'guard', eye: 'w', rot: -.2 * (1 - u) + (u >= 1 ? .15 * Math.exp(-(t - B.resbala - .82) * 6) : 0), sy: u < 1 ? .9 : 1, lineas: u < 1 ? .8 : 0 }; }
  /* el Conde lo levanta en una burbuja sobre el vacío, la pincha y cae; rebota en una burbuja perdida y vuelve con la patada */
  if (t < B.cae) { const u = sm(seg(t, B.levanta + .1, B.levanta + 1.4)), b = arcoCB({ x: 580, y: 25, z: 1115 }, { x: 930, y: 230, z: 1160 }, u, 40), roto = t >= B.pincha + .95; return { ...R, ...b, bub: roto ? 0 : 1, p: roto ? 'float' : 'float', eye: 'w', rot: roto ? 0 : Math.sin(t * 2) * .2, beak: roto }; }
  if (t < B.boing3) { const u = seg(t, B.cae, B.boing3); return { ...R, x: 930, y: 230 - 980 * Math.pow(u, 1.6), z: 1160, p: 'float', eye: 'w', rot: -u * 3, beak: u > .3, lineas: u > .3 ? .6 : 0 }; }
  if (t < B.kapow) { const u = seg(t, B.boing3, B.kapow), b = arcoCB({ x: 930, y: -750, z: 1180 }, { x: 600, y: 90, z: 1110 }, u, 620); return { ...R, ...b, p: u < .55 ? 'tuck' : 'kick', eye: 'f', rot: u < .55 ? u * TAU * 1.4 : -.5, flip: true, lineas: 1 }; }
  if (t < B.kapow + .5) { const u = seg(t, B.kapow, B.kapow + .5); return { ...R, x: lerp(600, 520, u), y: 90 * (1 - u) * (1 - u), z: 1110, p: u < 1 ? 'kick' : 'crane', flip: true, rot: -.5 * (1 - u) }; }
  if (t < B.treinta + .2) return { ...R, x: 520, z: 1110, p: 'crane', flip: true };
  if (t < B.doble) { const u = sm(seg(t, B.treinta + .2, B.treinta + 2.6)); return { ...R, x: lerp(520, -100, u), z: lerp(1110, 1000, u), p: u < 1 ? (Math.floor(t / .16) % 2 ? 'walk1' : 'walk0') : 'guard', flip: u < 1, anda: u < 1, eye: 'f' }; }
  if (t < B.giro) return { ...R, x: -100, z: 1000, p: 'guard', eye: t > B.doble + 1.2 ? 'w' : 'f' };
  /* asalto 3: el giro de gabardina, la bola de seltz, el segundo combo */
  if (t < B.giro + .9) { const u = seg(t, B.giro, B.giro + .9); return { ...R, x: -100, z: 1000, p: 'spinK', rot: u * TAU * 2, rem: Math.sin(u * PI), y: 20 * Math.sin(u * PI) }; }
  if (t < B.bola + .3) return { ...R, x: -100, z: 1000, p: 'guard' };
  if (t < B.bola + .6) { const u = seg(t, B.bola + .3, B.bola + .6); return { ...R, x: lerp(-100, -270, u), z: 1000, p: 'kick', flip: true, lineas: .6 }; }
  if (t < B.combo2 - .25) return { ...R, x: -270, z: 1000, p: t < B.bola + 1.0 ? 'kick' : 'crane', flip: t < B.bola + 1.0 };
  if (t < B.combo2 + .18) { const u = seg(t, B.combo2 - .25, B.combo2 + .18); return { ...R, x: lerp(-270, 60, u), z: lerp(1000, 1225, u), p: 'punchN', lineas: 1, y: 20 * Math.sin(u * PI) }; }
  if (t < B.sesenta) { const x = lerpKCB([[B.combo2 + .18, 60], [B.combo2 + .7, 60], [B.combo2 + .78, 130], [B.combo2 + 1.3, 130], [B.combo2 + 1.38, 190], [B.combo2 + 2.2, 190], [B.combo2 + 2.4, 150]], t), p = t < B.combo2 + .7 ? 'punchN' : t < B.combo2 + 1.3 ? 'punchF' : t < B.combo2 + 2.2 ? 'kick' : 'guard'; return { ...R, x, z: 1225, p }; }
  if (t < B.palanca + .3) return { ...R, x: 150, z: 1225, p: 'guard', eye: t > B.grito ? 'w' : 'f' };
  if (t < B.granchorro + .2) { const u = sm(seg(t, B.palanca + .3, B.palanca + 1.2)); return { ...R, x: lerp(150, 0, u), z: lerp(1225, 1150, u), p: u < 1 ? (Math.floor(t / .16) % 2 ? 'walk1' : 'walk0') : 'block', flip: true, eye: 'w', anda: u < 1 }; }
  /* el gran chorro lo arrastra hasta la barandilla de popa; da la vuelta y queda colgado de un ala */
  if (t < B.granchorro + 1.22) { const u = seg(t, B.granchorro + .2, B.granchorro + 1.22), b = arcoCB({ x: 0, y: 0, z: 1150 }, { x: 640, y: 30, z: 1470 }, u, 60); return { ...R, ...b, p: 'float', eye: 'w', rot: u * 9, lineas: 1 }; }
  if (t < B.granchorro + 1.8) { const u = sm(seg(t, B.granchorro + 1.22, B.granchorro + 1.8)); return { ...R, x: 640, y: lerp(30, 150, u) - u * u * 95, z: lerp(1470, 1525, u), p: 'reach', eye: 'w', rot: lerp(.4, 0, u), flip: true }; }
  return { ...R, x: 640 + Math.sin(t * 1.8) * 5, y: 55 + Math.sin(t * 1.8) * 3, z: 1525, p: 'reach', eye: Math.floor(t * .7) % 5 === 0 ? 's' : 'w', rot: Math.sin(t * 1.8) * .08, flip: true, colgado: true }; }
/* el cuadro de Ramiro para su sprite de turno */
function ramFBanCB(t, R) { if (R.id === 'ramiroSeco') { const k = R.p === 'kick' || R.p === 'spinK', c = R.p === 'punchN' || R.p === 'punchF' || R.p === 'chopUp' || R.p === 'chop'; return { spy: true, feet: !R.colgado, kick: k, chop: c, quack: R.beak || hablaTP('ramiroSeco', t), blink: R.eye === 's' || blinkAt(t, 1), angry: R.eye === 'f', nohat: !R.hat }; }
  return { p: R.p, coat: 1, hat: R.hat, eye: R.eye, beak: R.beak || hablaTP('ramiro', t) || hablaTP('ramiroSeco', t), wet: R.wet, ph: Math.floor(t * 6) }; }
function sceneBandejaCB(t) { T_TP = t; SOL.on = 0; const S = CBBAN, B = BAN_CB, tf = hitStopCB(ralentiCB(t)), R = ramBanCB(tf), C = condeBanCB(tf), esc = escoraCB(tf), des = deslizaCB(tf), fl = relampago(t, [S.kapow - .05, S.grito + .1]);
  const PIT = [C.x + B.PIT[0] * (C.escudo ? 0 : 1), C.y + B.PIT[1], C.z + B.PIT[2]];
  /* las cámaras */
  const camRam = (ps = 2.4, sy = 50, d = 420) => { const R2 = ramBanCB(tf); return cEnc(R2.x, R2.z, ps, -(R2.y + 25), sy, R2.z - d, -Math.max(100, Math.min(R2.y + 60, 900))); };
  const camBubR = () => { const R2 = ramBanCB(tf); return camBubCB({ x: R2.x, y: R2.y + 25, z: R2.z, r: 75 }, 1.1, 420); };
  const dos = (ps = 1.9, sy = 60) => { const R2 = ramBanCB(tf), C2 = condeBanCB(tf); return cEnc((R2.x + C2.x) / 2, (R2.z + C2.z) / 2, ps, -80, sy, (R2.z + C2.z) / 2 - 460, -125); };
  const cuC = (k = .9, d = 420, cy = 0) => cuTP('conde', C.x, C.z, k, { d, cy }), cuR = (k = 1.1, d = 240) => cuRamCB(R.x, R.z, k, d, R.y), contraC = () => cEnc(C.x, C.z, 2.0, -190, 110, C.z - 420, -30), wide = cEnc(0, 1000, .75, -150, 60, 230, -170), red = b => cEnc(b[0], b[2], 1.5, -b[1], 0, 1180, -Math.max(-60, b[1] + 60));
  let cam = planoTP(tf, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.bienvenido, wide]])], [S.A + 1.4, camBubR], [S.bienvenido, () => cuC(.85, 440)], [S.primera, () => push(cuC(.85, 440), 1.08)], [S.alma, () => cuR(1.1, 230)], [S.cuidado, contraC], [S.chorro1, () => dos(1.8)], [S.mojado, () => camRam(2.2, 40, 440)], [S.boing1, cEnc(-430, 1820, 1.35, 100, 70, 1230, -70)], [S.boing2 + .4, () => camRam(1.9, 60, 480)],
    [S.paf - .15, () => latCB(-40, 1210, 2.5, 70)], [S.zas, () => bajoCB(30, 1208, 3.2)], [S.pum, () => cEnc(110, 1205, 2.1, -160, 100, 790, -40)], [S.sombrero, cEnc(240, 1200, 1.35, -120, 40, 640, -130)], [S.monoculo - .1, () => cuTP('conde', C.x, C.z, 1.35, { d: 360, cy: 28 })], [S.mimonoculo, () => cuC(.9)], [S.chorro2, () => dos(1.8)], [S.rueda, () => bajoCB(-120, 1100, 2.6)], [S.siseo1, () => cuTP('conde', C.x, C.z, 1.3, { d: 380, cy: 30 })], [S.nadie, () => cuC(.8)], [S.pato, () => push(cuC(.8), 1.12)],
    [S.escudo, cEnc(-60, 1150, 1.25, -120, 60, 520, -140)], [S.rebote1 - .3, () => camRam(2.0, 60, 440)], [S.rebote2 - .3, () => latCB(-100, 1120, 1.7, 70)], [S.sacudase, () => red(B.RED[2])], [S.sacude, () => cuR(1.0, 250)], [S.ploc - .35, cEnc(-100, 1150, 1.3, -120, 60, 560, -140)], [S.lluvia, () => cuC(.75, 480)], [S.lluvia + 1.0, cEnc(-50, 1120, 1.15, -130, 60, 450, -150)], [S.ciego, () => cuR(1.1, 230)], [S.chof, () => camRam(2.0, 60, 460)], [S.abanico, () => cuR(.9, 280)], [S.furia, contraC],
    [S.barrido1, cEnc(-200, 1050, 1.15, -80, 110, 320, -60)], [S.barrido2, () => bajoCB(-420, 1000, 2.6)], [S.escora, cEnc(0, 1000, .85, -150, 40, 150, -160)], [S.fermin, () => red([B.RED[3][0] + des, B.RED[3][1], B.RED[3][2]])], [S.resbala, () => dos(1.9, 60)], [S.resbala + .6, cEnc(560, 1120, 2.1, -80, 70, 700, -120)], [S.levanta, cEnc(760, 1130, 1.5, -150, 30, 690, -120)], [S.pincha, camBubR], [S.cae, () => camRam(1.6, 0, 500)], [S.boing3, cEnc(820, 1200, .95, 250, 0, 540, 140)],
    [RAL_CB[0], () => camRam(2.8, 30, 320)], [RAL_CB[1], cEnc(240, 1250, 1.5, -150, 60, 700, -130)], [S.siseo2, () => cuTP('conde', C.x, C.z, 1.0, { d: 420, cy: -20 })], [S.treinta, () => cuC(.85, 440)], [S.treinta + 2.2, () => latCB(60, 1100, 1.6, 60)], [S.doble, cEnc(0, 1000, .9, -110, 70, 180, -140)], [S.giro - .2, cEnc(-100, 1000, 1.6, 0, 60, 380, -820)], [S.bola, cEnc(-120, 1100, 1.4, -100, 60, 560, -130)], [S.malla, () => cuTP('conde', C.x, C.z, 1.1, { d: 400, cy: 10 })], [S.mimalla, () => cuC(1.0)],
    [S.combo2 - .25, () => latCB(120, 1225, 2.4, 70)], [S.combo2 + .7, () => bajoCB(170, 1222, 3.0)], [S.combo2 + 1.3, () => cEnc(260, 1225, 2.1, -160, 100, 820, -40)], [S.siseo3, () => cuTP('conde', C.x, C.z, 1.3, { d: 380, cy: 30 })], [S.sesenta, () => cuC(1.05)], [S.grito, () => push(cuC(1.05), 1.3)], [S.palanca, cEnc(-120, 1300, .95, -330, 0, 480, -90)], [S.granchorro, cEnc(0, 1150, .78, -120, 60, 150, -150)], [S.granchorro + .5, () => camRam(1.6, 40, 520)], [S.colgado, cEnc(640, 1520, 2.5, -80, 40, 1170, -35)], [S.continue, t2 => camKeys(t2, [[S.continue, cEnc(640, 1520, 2.5, -80, 40, 1170, -35)], [S.END, cEnc(640, 1520, 2.9, -80, 40, 1190, -35)]])]]);
  if (win(t, S.grito, S.grito + .8)) cam = shake(cam, t, .5 * (1 - seg(t, S.grito, S.grito + .8))); if (win(t, S.granchorro, S.colgado)) cam = shake(cam, t, .35); if (win(t, S.cuidado, S.cuidado + 1.6)) cam = shake(cam, t, .12); if (win(t, S.escora, S.levanta)) cam = shake(cam, t, .08 + .1 * Math.abs(esc));
  camSet(camGolpeCB(cam, tf)); fill('#000');
  const palanca = sm(seg(tf, S.palanca + .55, S.palanca + 1.5)), gas = 1;
  const items = put_ => {
    /* las burbujas de la red (Lina, Fermín y las que hacen de cama elástica) */
    B.RED.forEach(([x, y, z, r], i) => { const sq = (i === 0 && win(tf, S.boing1 - .05, S.boing1 + .35)) ? Math.sin(seg(tf, S.boing1 - .05, S.boing1 + .35) * PI) : (i === 1 && win(tf, S.boing2 - .05, S.boing2 + .35)) ? Math.sin(seg(tf, S.boing2 - .05, S.boing2 + .35) * PI) : 0, who = i === 2 ? 'lina' : i === 3 ? 'fermin' : null, h = who ? ALTO[who] : 0;
      const xx = x + (tf >= S.escora && tf < S.levanta + 1.4 ? des * .6 : 0) + Math.sin(t * .6 + i) * 8, yy = y + Math.sin(t * .8 + i * 1.3) * 8;
      if (who === 'lina') put_(z + .5, () => paraguas(xx, yy - 46, z + .5));
      put_(z, () => { bubCB(t, xx, yy, z, r, { who, f: who === 'lina' ? { talk: hablaTP('lina', t), blink: blinkAt(t, 7), wide: win(t, S.sacudase - .3, S.sacude + 1), happy: t > S.kapow } : who === 'fermin' ? { talk: hablaTP('fermin', t), worry: true, sweat: true, wide: true, mouthO: win(t, S.fermin, S.ferminE) } : undefined, k: 1, rot: Math.sin(t * .9 + i) * .08, flip: xx > 0 }); if (who) posMark(who, xx, yy - h * .5, z, h); void sq; }); });
    /* la burbuja perdida donde rebota en la caída (boing3) */
    if (win(tf, S.cae - .2, S.kapow)) { const sq = win(tf, S.boing3 - .05, S.boing3 + .3) ? Math.sin(seg(tf, S.boing3 - .05, S.boing3 + .3) * PI) : 0; put_(1180, () => bubCB(t, 930, -860 + sq * 40, 1180, 100, { k: 1 })); }
    /* el Conde (fuera del escudo) o su escudo con él dentro */
    if (C.escudo) { const pop = clamp((tf - S.ploc) / .35), nace = seg(tf, S.escudo + .25, S.escudo + .5); put_(C.z - 1, () => { bubCB(t, C.x, 160, C.z, 160 * (.3 + .7 * nace), { who: 'conde', f: C.f, k: 1, pop, rot: Math.sin(t * 1.5) * .04 }); posMark('conde', C.x, 85, C.z, 150); }); }
    else luchador(put_, 'conde', C.f, C.x, C.y, C.z, { sx: C.sx, sy: C.sy, rot: C.rot, flip: R.x < C.x, h: 150, after: () => { if (win(tf, S.bola + 1.1, S.combo2 + 3)) empapadoPQ('conde', C.f, C.x, C.y, C.z, t); } });
    /* el monóculo salta por los aires y queda en el suelo */
    if (tf >= S.monoculo) { const u = clamp((tf - S.monoculo) / .9), m = arcoCB({ x: C.x + 10, y: 150, z: C.z - 4 }, { x: 150, y: 2, z: 1130 }, u, 90); put_(m.z - 1, () => monoculoCB(m.x, m.y, m.z, u * 7)); }
    /* la fedora bumerán: sale girando hacia +x, da la vuelta por detrás del Conde y vuelve a la mano */
    if (win(tf, S.sombrero, S.sombrero + 2.3)) { const u = seg(tf, S.sombrero, S.sombrero + 2.3), an = u * PI, hx = 30 + Math.sin(an) * 520, hz = 1200 + Math.sin(u * TAU) * 160, hy = 60 + Math.sin(an) * 110; put_(hz - 1, () => fedoraCB(hx, hy, hz, u * 26, 1)); }
    /* los dos caños laterales y la burbuja de seltz */
    const up = seg(tf, S.doble, S.doble + 1.1) * (1 - seg(tf, S.bola + 1.5, S.bola + 2.2)); if (up > 0) for (const d of [-1, 1]) put_(1000, () => canonCB(d * 690 + 0, B.RAIL + 4, 1000, -d, up));
    if (win(tf, S.bola - .6, S.bola + 1.12)) { const k = clamp((tf - S.bola + .6) / .4), u = seg(tf, S.bola + .55, S.bola + 1.1), b = arcoCB({ x: -330, y: 70, z: 1000 }, { x: C.x + 10, y: 110, z: C.z + 30 }, u, 120); put_(b.z - 1, () => bubCB(t, b.x, b.y, b.z, 56 * k, { gas: 1, rot: u * 3 })); }
    /* Ramiro: en burbuja, colgado o peleando */
    const f = ramFBanCB(t, R), id = R.id;
    if (R.bub) { const pop = tf >= S.pincha + .6 ? clamp((tf - S.pincha - .6) / .35) : tf < S.bienvenido ? clamp((tf - S.bienvenido + .5) / .4) : 0; put_(R.z - 1, () => { bubCB(t, R.x, R.y + 25, R.z, 78, { who: id, f, k: 1, pop, rot: R.rot, flip: R.flip }); posMark('ramiroSeco', R.x, R.y, R.z, 50); posMark('ramiro', R.x, R.y, R.z, 46); }); }
    else { const putA = (z, fn) => put_(z, () => { ctx.globalAlpha = R.a; fn(); ctx.globalAlpha = 1; }); luchador(putA, id, f, R.x, R.y, R.z, { sx: R.sx, sy: R.sy, rot: R.rot, flip: R.flip, noMark: true, shadow: R.y > -20, after: () => { posMark('ramiro', R.x, R.y, R.z, 46); posMark('ramiroSeco', R.x, R.y, R.z, 50); if (R.wet && !R.sacude) empapadoPQ(id, f, R.x, R.y, R.z, t); if (R.abanica) fedoraCB(R.x + (Math.floor(t * 8) % 2 ? 26 : 8), R.y + 34, R.z - 2, Math.floor(t * 8) % 2 ? .6 : -.3, 1); if (R.sacude) for (let i = 0; i < 12; i++) salpica(t, S.sacude + i * .13, R.x, R.y + 24, R.z - 2, .7); } }); }
    /* los chorros del Conde */
    if (typeof chorroCB === 'function') {
      if (win(tf, S.chorro1, S.chorro1 + 1.5)) chorroCB(t, S.chorro1, PIT, [-320, 40, 1320], { dur: .35, fin: 1.4, w: 16 });
      if (win(tf, S.chorro2 + .9, S.chorro2 + 2.4)) chorroCB(t, S.chorro2 + .9, PIT, [20, 30, 1212], { dur: .35, fin: 1.3, w: 16 });
      if (win(tf, S.barrido1, S.barrido1 + 1.5)) { const u = seg(tf, S.barrido1, S.barrido1 + 1.3); chorroCB(t, S.barrido1, PIT, [lerp(-760, 760, u), 36, 1000], { dur: .25, fin: 1.4, w: 20 }); }
      if (win(tf, S.barrido2, S.barrido2 + 1.3)) { const u = seg(tf, S.barrido2, S.barrido2 + 1.1); chorroCB(t, S.barrido2, PIT, [lerp(760, -760, u), 88, 1000], { dur: .25, fin: 1.2, w: 20 }); }
      if (win(tf, S.pincha + .5, S.pincha + 1.3)) chorroCB(t, S.pincha + .5, PIT, [930, 240, 1160], { dur: .3, fin: .7, w: 12 });
      if (win(tf, S.doble + 1.3, S.doble + 3.0)) { for (const d of [-1, 1]) chorroCB(t, S.doble + 1.3, [d * 660, B.RAIL + 10, 1000], [d * 40 - 100, 30, 1000], { dur: .35, fin: 1.6, w: 18 }); }
      if (win(tf, S.granchorro, S.granchorro + 2.5)) chorroCB(t, S.granchorro, [-1300, 220, 880], [720, 50, 1480], { dur: .22, fin: 2.4, w: 140, k: 1.6 });
    }
    /* la lluvia de burbujas pequeñas (asalto 2) y la nube que el abanico abre en dos */
    if (typeof enjambreCB === 'function' && win(tf, S.lluvia, S.abanico + 1)) for (let k = 0; k < 5; k++) if (tf >= S.lluvia + k * .7) enjambreCB(t, S.lluvia + k * .7, PIT[0], PIT[1], PIT[2], { seed: 20 + k, dur: 3.2, n: 36, vel: 1.6 });
    if (win(tf, S.lluvia + .4, S.abanico + 1.7)) for (let i = 0; i < 34; i++) { const born = S.lluvia + .4 + hsh(i, 61) * 1.8; if (tf < born) continue; const a = tf - born, side = i % 2 ? 1 : -1, ab = seg(tf, S.abanico + .2, S.abanico + 1.2), x = lerp(C.x - 60, -520, Math.min(1, a / 2.2)) + (hsh(i, 62) - .5) * 520 + side * ab * 700, y = 20 + hsh(i, 63) * 170 + Math.sin(t * 2 + i) * 10, z = 900 + hsh(i, 64) * 320, r = 10 + hsh(i, 65) * 18, fade = 1 - seg(tf, S.abanico + 1.0, S.abanico + 1.7); if (fade <= 0) continue; put_(z, () => bubCB(t, x, y, z, r, { a: fade * clamp(a / .3) })); }
  };
  const fx = () => {
    /* líneas de velocidad, remolino, gas que se escapa */
    if (R.lineas) lineasVelCB(tf, R.x, R.y, R.z, R.flip ? 1 : -1, R.lineas); if (R.rem) remolinoCB(tf, R.x, R.y, R.z, R.rem);
    for (const h of [S.siseo1, S.siseo2, S.siseo3, S.paf + .1, S.pum + .1, S.monoculo + .15, S.ploc + .2, S.kapow + .7, S.bola + 1.2, S.combo2 + 1.5]) gasPuffCB(tf, h, PIT[0], PIT[1] + 10, PIT[2], 1, R.x < C.x ? -1 : 1);
    /* lo que deja cada golpe */
    for (const I of IMP_CB) { const a = tf - I.t; if (a < 0 || a > .8) continue; if (I.ono) ono(I.ono, tf, I.t, I.x, I.y + 60, I.z, I.col); chispaGolpe(tf, I.t, I.x, I.y, I.z, I.by === 'c' ? '180,230,255' : '255,255,230'); if (I.by === 'c' || I.ono === '¡BOING!') salpica(tf, I.t, I.x, I.y, I.z, .5 + .3 * I.pw); }
    /* el gran chorro: la pantalla blanca de espuma un instante */
    if (win(t, S.granchorro, S.granchorro + .6)) tint('255,255,255', .95 * (1 - seg(t, S.granchorro + .08, S.granchorro + .6)), 'screen');
    cuadroImpactoCB(tf, win(t, RAL_CB[0], RAL_CB[1]) ? .35 : 1); ralentiPantallaCB(t, RAL_CB); flashRelampago(fl * .8); if (win(t, S.kapow - .05, S.kapow + .3)) rayoCielo(S.kapow - .05, t, .62, 1.2);
    lineasVientoCB(t, .5 + .5 * Math.abs(esc), -1);
  };
  if (typeof drawBandejaCB === 'function') drawBandejaCB(t, { escora: esc, foco: Math.sin(t * .5) * .6, gas, alt: 300, palanca, racimo: true, viento: .5, items, fx }); else bandejaProvCB(t, { escora: esc, palanca, items, fx });
  /* onomatopeyas grandes */
  onomaGO(t, S.boing1, '¡BOING!', .5, .3, '255,255,255'); onomaGO(t, S.boing2, '¡BOING!', .6, .32, '255,255,255'); onomaGO(t, S.boing3, '¡BOING!', .5, .36, '255,255,255');
  onomaGO(t, S.ploc, '¡PLOC!', .5, .34, '190,232,255'); onomaGO(t, S.chof, '¡CHOF!', .42, .34, '160,224,255'); onomaGO(t, S.monoculo, '¡PLIN!', .56, .28, '230,230,230');
  palabraCB('¡KAPOW!', t, S.kapow + .02, 1.1, '#ffd84a', .36, 34); palabraCB('¡STRIKE!', t, S.bola + 1.12, 1.0, '#7dff9a', .34, 40); palabraCB('¡SESENTA!', t, S.grito + .05, .9, '#ff5a4a', .2, 48);
  postFx(t, { tone: [206, 214, 255], vig: .58 }); fadesCB(t, S, .8, 0); fadeTo('#000', Math.max(corteCB(t, S.sacudase, .15), corteCB(t, S.fermin, .15), corteCB(t, RAL_CB[1], .08))); }
/* la bandeja provisional (hasta que exista drawBandejaCB): cielo nocturno, nubes por debajo, el suelo cromado, las barandillas y el mástil */
function bandejaProvCB(t, o) { lightsBegin(); T0(); const esc = o.escora || 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(18,22,52)'); g.addColorStop(.55, 'rgb(60,72,124)'); g.addColorStop(1, 'rgb(40,46,80)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  for (let i = 0; i < 70; i++) { const p = PJ(CAM.x + (hsh(i, 1) - .5) * 40000, -4000 - hsh(i, 2) * 9000 + esc * 600, 20000); ctx.fillStyle = `rgba(255,255,240,${.5 + .5 * hsh(i, 3)})`; ctx.fillRect(p[0], p[1], 1.6, 1.6); }
  { const p = PJ(CAM.x - 8000, -6500 + esc * 600, 20000); ctx.fillStyle = 'rgb(250,246,220)'; ctx.beginPath(); ctx.arc(p[0], p[1], 110, 0, TAU); ctx.fill(); }
  nubesVivas(t, { y0: .55 + esc * .05, y1: .9, n: 6, a: .35, seed: 11, col: [150, 164, 210] });
  hplane(CBE.acero, -700, 700, 150, 1500, 0, { a: .98 });
  const B = BAN_CB, rail = (a, b) => { const pts = [], n = 12; for (let i = 0; i <= n; i++) pts.push(PJ(lerp(a[0], b[0], i / n), -B.RAIL, lerp(a[1], b[1], i / n))); ctx.strokeStyle = 'rgb(214,220,230)'; ctx.lineWidth = Math.max(1.5, 7 * PS((a[1] + b[1]) / 2)); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); for (let i = 0; i <= n; i++) { const x = lerp(a[0], b[0], i / n), z = lerp(a[1], b[1], i / n); if (z - CAM.z < 20) continue; const q = PJ(x, 0, z), r = PJ(x, -B.RAIL, z); ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); } };
  put(1500, () => { rail([-700, 1500], [700, 1500]); mallaCB(t, 0, 0, 1500, 2600, 1800, 600, { a: .5, n: 12, m: 5 }); }); put(1499, () => { rail([-700, 1500], [-700, 150]); rail([700, 150], [700, 1500]); });
  put(B.MAST[1], () => { box3({ x0: -22, x1: 22, y0: -400, y1: 0, z0: B.MAST[1] - 22, z1: B.MAST[1] + 22 }, { front: [200, 206, 216], left: [150, 156, 166], right: [150, 156, 166], top: [230, 234, 240] }); const an = -.1 - (o.palanca || 0) * .9, a = PJ(0, -380, B.MAST[1]), b = PJ(-300 * Math.cos(an), -380 + 300 * Math.sin(an) * -1, B.MAST[1]); ctx.strokeStyle = 'rgb(214,220,230)'; ctx.lineWidth = Math.max(2, 12 * PS(B.MAST[1])); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(24,22,26)'; ctx.beginPath(); ctx.arc(b[0], b[1], 30 * PS(B.MAST[1]), 0, TAU); ctx.fill(); });
  put(2800, () => { const p = PJ(0, 300, 2800), s = PS(2800); ctx.fillStyle = 'rgba(70,120,90,.85)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 600 * s, 2600 * s, 900 * s, 0, 0, TAU); ctx.fill(); });
  if (o.items) o.items(put, t); flush(); if (o.fx) o.fx(t); lightsComp(0); lightsComp(1); }
/* =====================================================================
   UN VASO (CBVAS) · Ramiro trepa, saca el vaso, pide con gas; el Conde sirve hasta quedarse sin gas; las burbujas bajan
   ===================================================================== */
function sceneVasoCB(t) { T_TP = t; SOL.on = 0; const S = CBVAS, B = BAN_CB, CZ = { x: -120, z: 1260 }, sube = sm(seg(t, S.trepa + .2, S.trepa + 2.2)), camina = sm(seg(t, S.camina + .2, S.camina + 2.3));
  /* Ramiro: trepa la barandilla, se queda en pie, camina hasta el Conde */
  const Rp = t < S.trepa + 2.4 ? { x: lerp(640, 600, sube), y: lerp(55, 0, sube) + Math.sin(sube * PI) * 150, z: lerp(1525, 1440, sube), p: sube < .5 ? 'reach' : sube < 1 ? 'tuck' : 'stand', rot: sube < .5 ? Math.sin(t * 1.8) * .06 : sube < 1 ? (1 - sube) * 2 : 0 } : { x: lerp(600, -300, camina), y: 0, z: lerp(1440, 1245, camina), p: camina > 0 && camina < 1 ? (Math.floor(t / .18) % 2 ? 'walk1' : 'walk0') : 'stand', rot: 0 };
  const bebe = win(t, S.bebe, S.cuac + 1.2), vaso = t >= S.saca + .5, vasoY = t < S.saca + .9 ? 0 : 1, brinda = t >= S.unvaso - .2 && t < S.bebe, lleno = seg(t, S.sirve + .4, S.sirve + 2.0), espuma = seg(t, S.rebosa - .3, S.rebosa + 2.4), bares = baresCB(t);
  const rf = { p: bebe ? 'stand' : brinda ? 'reach' : Rp.p, coat: 1, hat: 1, eye: win(t, S.sirvame - .2, S.sirvameE) ? 'f' : 'o', beak: hablaTP('ramiro', t), wet: t < S.bebe + 4, ph: Math.floor(t * 5) };
  const condeF = { talk: hablaTP('conde', t), blink: blinkAt(t, 5), fizz: t < S.rebosa ? 3 : t < S.rebosa + 1.2 ? 2 : t < S.rebosa + 2.4 ? 1 : 0, flat: t >= S.singas - .2, ph: Math.floor(t * 8) % 4, bares: Math.round(bares), lever: t < S.tiemblan ? 0 : t < S.sirve ? .06 + Math.sin(t * 40) * .05 : t < S.singas + .3 ? seg(t, S.sirve, S.sirve + .4) : 1 - sm(seg(t, S.singas + .3, S.singas + .9)) * .9 - .1, monoculo: false, wide: win(t, S.quehace - .3, S.quehaceE) || win(t, S.comodice - .3, S.sirvame + 1.4), sad: win(t, S.esperando - .4, S.esperando + 3.0), happy: t > S.esperando + 3.2, angry: false };
  const cuC = (k = .9, d = 420, cy = 0) => cuTP('conde', CZ.x, CZ.z, k, { d, cy }), cuR = (k = 1.2, d = 230) => cuRamCB(Rp.x, Rp.z, k, d, Rp.y), dos = cEnc(-210, 1250, 1.95, -90, 70, 800, -120), dosBajo = cEnc(-210, 1250, 2.3, -60, 90, 830, -80), vasoCu = cEnc(-262, 1240, 5.2, -38, 70, 1050, -60), red = b => cEnc(b[0], b[2], 1.5, -b[1], 0, 1180, -Math.max(-60, b[1] + 60));
  const colgado = cEnc(640, 1520, 2.5, -80, 40, 1170, -35), lat = t2 => { const u = sm(seg(t2, S.camina + .2, S.camina + 2.3)); return cEnc(lerp(600, -300, u) + 60, lerp(1440, 1245, u), 1.1, -100, 60, lerp(1440, 1245, u) - 560, -140); };
  camSet(planoTP(t, [[S.A, colgado], [S.trepa + 1.2, cEnc(600, 1440, 1.6, -100, 60, 900, -130)], [S.saca, () => cuR(1.25, 220)], [S.camina, lat], [S.quehace, () => cuC(.9)], [S.unvaso, dos], [S.comodice, () => cuC(1.0)], [S.sirvame, () => push(cuR(1.3, 210), 1 + .06 * seg(t, S.sirvame, S.sirvameE))], [S.tiemblan, cEnc(CZ.x + 10, CZ.z, 5.0, -140, 0, CZ.z - 230, -130)], [S.sirve, dosBajo], [S.rebosa, vasoCu], [S.rebosa + 1.8, () => cuC(.8, 460)], [S.singas, () => cuC(1.0)], [S.bebe, () => cuR(1.3, 210)], [S.buena, () => red(B.RED[2])], [S.esperando, () => cuC(1.0)], [S.esperando + 2.6, () => push(cuC(1.0), 1.1)],
    [S.bajan, cEnc(0, 1300, .7, -220, 40, 180, -170)], [S.desciende, t2 => camKeys(t2, [[S.desciende, cEnc(0, 1300, .55, -420, -60, -220, -150)], [S.END, cEnc(0, 1300, .5, -520, -80, -260, -150)]])]]));
  fill('#000');
  const bajan = sm(seg(t, S.bajan, S.END)), gas = 1 - seg(t, S.singas, S.bajan + 1), alt = 300 - bajan * 110, gond = win(t, S.singas2 - .25, S.desciende - .2);
  const items = put_ => {
    /* la red con sus burbujas, que empiezan a bajar */
    B.RED.forEach(([x, y, z, r], i) => { const who = i === 2 ? 'lina' : i === 3 ? 'fermin' : null, h = who ? ALTO[who] : 0, xx = x + Math.sin(t * .6 + i) * 8, yy = y + Math.sin(t * .8 + i * 1.3) * 8 - bajan * (300 + hsh(i, 71) * 400);
      if (who === 'lina') put_(z + .5, () => paraguas(xx, yy - 46, z + .5)); put_(z, () => { bubCB(t, xx, yy, z, r, { who, f: who === 'lina' ? { talk: hablaTP('lina', t), blink: blinkAt(t, 7), happy: true } : who === 'fermin' ? { worry: t < S.bajan, happy: t > S.bajan, wide: true } : undefined, k: 1, rot: Math.sin(t * .9 + i) * .08, flip: xx > 0 }); if (who) posMark(who, xx, yy - h * .5, z, h); }); });
    /* el Conde junto al mástil (baja de la palanca al principio) */
    const baja = sm(seg(t, S.trepa + .3, S.trepa + 1.1)), cx = lerp(-300, CZ.x, baja), cy = lerp(150, 0, baja) + Math.sin(baja * PI) * 40;
    luchador(put_, 'conde', condeF, cx, cy, CZ.z, { flip: true, h: 150, rot: (1 - baja) * .2 + (win(t, S.tiemblan, S.sirve) ? Math.sin(t * 50) * .012 : 0), sx: win(t, S.tiemblan, S.sirve) ? 1 + Math.sin(t * 50) * .01 : 1, after: () => { if (t > S.bebe) empapadoPQ('conde', condeF, cx, cy, CZ.z, t); } });
    /* Ramiro con el vaso */
    luchador(put_, 'ramiroKF', rf, Rp.x, Rp.y, Rp.z, { rot: Rp.rot + (bebe ? -.22 * sm(seg(t, S.bebe, S.bebe + .5)) : 0), flip: true, noMark: true, h: 46, after: () => { posMark('ramiro', Rp.x, Rp.y, Rp.z, 46); if (rf.wet) empapadoPQ('ramiroKF', rf, Rp.x, Rp.y, Rp.z, t);
      if (vaso) { const vx = Rp.x - 22, vy = Rp.y + (bebe ? 38 : brinda ? 34 : 18), vz = Rp.z - 3; if (typeof vasoManoCB === 'function' && !bebe && !brinda && t < S.sirve) vasoManoCB('ramiroKF', rf, Rp.x, Rp.y, Rp.z, { flip: true, lleno, espuma }); else if (typeof vasoCB === 'function') vasoCB(vx, vy, vz, 1, { lleno, espuma: Math.min(1, espuma * 1.2), mano: true }); else { const p = PJ(vx, -vy, vz), s = PS(vz); ctx.fillStyle = 'rgba(200,230,255,.85)'; ctx.fillRect(p[0] - 4 * s, p[1] - 10 * s, 8 * s, 10 * s); ctx.fillStyle = `rgba(240,250,255,${lleno})`; ctx.fillRect(p[0] - 3 * s, p[1] - 9 * s * lleno, 6 * s, 9 * s * lleno); }
        if (typeof espumaCB === 'function' && espuma > .02) { espumaCB(t, S.rebosa - .3, vx, vy + 10, vz, { r: 14, h: 40, k: espuma }); espumaCB(t, S.rebosa + .4, vx + 10, 0, vz - 2, { r: 60 + espuma * 160, h: 24, k: seg(t, S.rebosa + .4, S.rebosa + 2.6) }); } } } });
    /* el chorro al vaso y las gotas que caen del borde */
    if (typeof chorroCB === 'function' && win(t, S.sirve + .3, S.singas + .4)) chorroCB(t, S.sirve + .3, [CZ.x + B.PIT[0] + 10, B.PIT[1], CZ.z - 6], [Rp.x - 22, 30, Rp.z - 3], { dur: .3, fin: S.singas + .3 - (S.sirve + .3), w: 9, k: .8 });
    if (win(t, S.sirve + .9, S.singas + .5)) put_(Rp.z - 4, () => { const k = seg(t, S.sirve + .9, S.sirve + 1.4) * (1 - seg(t, S.singas, S.singas + .5)); for (let i = 0; i < 10; i++) { const u = (t * 1.6 + hsh(i, 81)) % 1, p = PJ(Rp.x - 22 + (hsh(i, 82) - .5) * 18, -(26 - u * 26), Rp.z - 4), s = PS(Rp.z); ctx.fillStyle = `rgba(230,246,255,${.8 * k * (1 - u)})`; ctx.fillRect(p[0], p[1], 1.6 * s, 3 * s); } });
  };
  const fx = () => { lineasVientoCB(t, win(t, S.camina, S.quehace) ? .9 : .35, -1); for (const h of [S.sirve + .2, S.singas + .2]) gasPuffCB(t, h, CZ.x + B.PIT[0], B.PIT[1] + 10, CZ.z, .8, -1); if (gond) gondolaCB(t, S); };
  if (typeof drawBandejaCB === 'function') drawBandejaCB(t, { escora: 0, foco: 0, gas, alt, palanca: 1 - sm(seg(t, S.trepa, S.trepa + 1.6)), racimo: true, viento: .5, items, fx }); else bandejaProvCB(t, { escora: 0, palanca: 1 - sm(seg(t, S.trepa, S.trepa + 1.6)), items, fx });
  /* el amanecer que empieza: el velo azul tira a malva en la bajada */ const alba = seg(t, S.bajan, S.END); if (alba > 0) tint('236,190,214', .14 * alba, 'screen');
  postFx(t, { tone: [206, 214, 255], vig: .58 }); fadeTo('#000', Math.max(corteCB(t, S.buena, .15), corteCB(t, S.esperando, .12), corteCB(t, S.singas2 - .25, .15), corteCB(t, S.desciende - .2, .15))); if (t > S.END - 1.0) fadeTo('#000', seg(t, S.END - 1.0, S.END)); }
/* el inserto de la góndola: dos ventanillas redondas con Titular y Portada y el timón, en pantalla */
function gondolaCB(t, S) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(38,40,52)'; ctx.fillRect(0, 0, W, H);
  /* remaches y un panel de latón */ ctx.fillStyle = 'rgb(58,60,74)'; ctx.fillRect(W * .08, H * .12, W * .84, H * .62); ctx.fillStyle = 'rgb(120,104,60)'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(W * .1 + i * W * .047, H * .14, 5 * k, 0, TAU); ctx.fill(); }
  for (const [cx, id, f] of [[W * .34, 'titular', { talk: hablaTP('titular', t), wide: true }], [W * .66, 'portada', { talk: hablaTP('portada', t), sad: t > S.vacio - .2 }]]) { const r = H * .24; ctx.fillStyle = 'rgb(160,140,80)'; ctx.beginPath(); ctx.arc(cx, H * .43, r + 14 * k, 0, TAU); ctx.fill(); const g = ctx.createRadialGradient(cx, H * .43, r * .2, cx, H * .43, r); g.addColorStop(0, 'rgb(60,74,130)'); g.addColorStop(1, 'rgb(22,26,58)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, H * .43, r, 0, TAU); ctx.fill();
    for (let i = 0; i < 14; i++) { const an = hsh(i, 1) * TAU, rr = hsh(i, 2) * r * .9; ctx.fillStyle = 'rgba(255,255,240,.8)'; ctx.fillRect(cx + Math.cos(an) * rr, H * .43 + Math.sin(an) * rr - (t - S.singas2) * 6 * k, 2, 2); }
    ctx.save(); ctx.beginPath(); ctx.arc(cx, H * .43, r, 0, TAU); ctx.clip(); ctx.imageSmoothingEnabled = false; pxPantallaMO(id, f, cx, H * .43 + r * .98, r * 1.5); ctx.restore(); POS[id] = H * .3; ctx.strokeStyle = 'rgb(200,180,110)'; ctx.lineWidth = 8 * k; ctx.beginPath(); ctx.arc(cx, H * .43, r, 0, TAU); ctx.stroke(); }
  /* el timón, abajo al centro */ const tx = W / 2, ty = H * .92, R = H * .2; ctx.strokeStyle = 'rgb(150,104,60)'; ctx.lineWidth = 12 * k; ctx.beginPath(); ctx.arc(tx, ty, R, PI, TAU); ctx.stroke(); for (let i = 0; i <= 6; i++) { const an = PI + i / 6 * PI; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(an) * R, ty + Math.sin(an) * R); ctx.stroke(); ctx.fillStyle = 'rgb(120,84,48)'; ctx.beginPath(); ctx.arc(tx + Math.cos(an) * (R + 10 * k), ty + Math.sin(an) * (R + 10 * k), 9 * k, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(214,176,96)'; ctx.font = `${22 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('GRAN SIFÓN · SINERGIA S.A. · GÓNDOLA', W / 2, H * .105); ctx.restore(); T0(); }
/* =====================================================================
   EL HUD DE LA PELEA · solo entre CBBAN.cuidado + 2 y CBVAS.singas + 3 (el manómetro) y entre CBBAN.continue y CBVAS.trepa (CONTINUE?)
   ===================================================================== */
function hudCB(t) { const B = CBBAN, V = CBVAS;
  if (t >= B.cuidado + 2 && t < V.singas + 3) { const a = seg(t, B.cuidado + 2, B.cuidado + 2.5) * (1 - seg(t, V.singas + 2.5, V.singas + 3)), bares = baresCB(t), tiembla = IMP_CB.some(I => I.by === 'r' && t >= I.t && t < I.t + .4) || win(t, V.sirve + .3, V.singas), x = W * .86, y = H * .17, r = H * .085;
    if (typeof manometroCB === 'function') manometroCB(t, bares, { a, x, y, r, tiembla, rojo: bares < 20 });
    else { hudBarra(t, 'CONDE BURBUJA', bares / 60, { a, x: W * .62, y: H * .1, w: W * .32, h: 20, col: '#ffd84a' }); const px = Math.max(2, Math.round(H / 200)), s = `${Math.round(bares)} BARES`; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; pxText(ctx, s, W * .62 + px, H * .1 + 30 * insK() + px, px, '#000'); pxText(ctx, s, W * .62, H * .1 + 30 * insK(), px, '#ffffff'); ctx.restore(); T0(); }
    if (t >= V.singas - .2 && Math.floor(t * 4) % 2 === 0) { const px = Math.max(2, Math.round(H / 150)), s = 'SIN GAS', w = s.length * 6 * px; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; pxText(ctx, s, x - w / 2 + px, y + r + 14 * insK() + px, px, '#000'); pxText(ctx, s, x - w / 2, y + r + 14 * insK(), px, '#ff5a4a'); ctx.restore(); T0(); } }
  if (t >= B.cuidado && t < B.cuidado + 2.2 && typeof cuidadoJefeCB === 'function') cuidadoJefeCB(t, B.cuidado);
  if (t >= B.continue && t < V.trepa) hudContinue(t, B.continue); }
