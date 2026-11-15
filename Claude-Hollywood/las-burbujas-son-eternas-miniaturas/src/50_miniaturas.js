/* =====================================================================
   LAS MINIATURAS · «Las burbujas son eternas»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): el Gran Sifón de noche con su racimo de burbujas (la escena de la
   subida) de fondo, el Conde enorme y furioso con el manómetro en SESENTA, Ramiro en patada voladora y «60 BARES».
   ?mini=short → la del short (9:16): la pregunta del gancho, un vaso de agua con gas con Ramiro hundiéndose dentro (¡GLUP!) y el Conde asomando.
   Todo en coordenadas de pantalla; los personajes son los sprites del elenco a celda entera (sin suavizar).
   ===================================================================== */
const MINI_BM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* un sprite del elenco en pantalla: centro (cx, cy), alto en px; con giro, espejo y contorno opcional (para que se lea en pequeño) */
function spriteBM(id, f, cx, cy, alto, o = {}) {
  const c = elencoCanvas(id, f), cell = Math.max(1, Math.round(alto / c.height)), w = c.width * cell, h = c.height * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(cx, cy); ctx.rotate(o.rot || 0); ctx.scale(o.flip ? -1 : 1, 1);
  if (o.borde) { const S = document.createElement('canvas'); S.width = w; S.height = h; const g = S.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, w, h);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = o.borde; g.fillRect(0, 0, w, h); const r = o.r ?? cell;
    if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = r * 4; }
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.drawImage(S, -w / 2 + Math.cos(a) * r, -h / 2 + Math.sin(a) * r); } ctx.shadowBlur = 0; }
  ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); T0(); return { w, h, cell };
}
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloBM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#06090f'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const halo = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* gotas de agua que salen despedidas (Ramiro va empapado) */
function gotasBM(x, y, n, R, k, seed) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const a = hsh(i, seed) * TAU, d = R * (.4 + hsh(i, seed + 1) * .8), r = (3 + hsh(i, seed + 2) * 6) * k, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8;
  ctx.fillStyle = 'rgba(190,230,255,.85)'; ctx.beginPath(); ctx.ellipse(px, py, r * .7, r, a + PI / 2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(px - r * .2, py - r * .3, r * .25, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* líneas de velocidad detrás de un golpe */
function velocidadBM(x, y, ang, L, n, k) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const off = (hsh(i, 41) - .5) * L * .5, l = L * (.4 + hsh(i, 42) * .6), ox = x - Math.sin(ang) * off, oy = y + Math.cos(ang) * off;
  ctx.strokeStyle = `rgba(220,240,255,${.35 + hsh(i, 43) * .4})`; ctx.lineWidth = (2 + hsh(i, 44) * 4) * k; ctx.beginPath(); ctx.moveTo(ox - Math.cos(ang) * l * .2, oy - Math.sin(ang) * l * .2); ctx.lineTo(ox - Math.cos(ang) * l, oy - Math.sin(ang) * l); ctx.stroke(); } ctx.restore(); T0(); }

/* ---------- la del episodio (16:9) ---------- */
function miniEpBM() { const k = H / 1080;
  sceneSubidaCB(489.6);                                                   // el Gran Sifón de noche, la luna y el racimo de burbujas con el pueblo dentro
  tint('6,10,24', .28); halo(W * .73, H * .6, H * .75, '90,230,200', .32);  // un poco más de noche y un halo verde botella detrás del Conde
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  for (const [x, y, r] of [[.93, .2, 70], [.55, .12, 34], [.6, .86, 52], [.97, .72, 40], [.47, .5, 24]]) burbujaPantCB(W * x, H * y, r * k, .85, x * 9);
  /* el Conde: enorme, furioso, a todo gas, con el manómetro en sesenta */
  spriteBM('conde', { angry: true, wide: true, talk: true, fizz: 3, ph: 1, bares: 60, lever: .2 }, W * .74, H * .64, H * 1.02, { borde: '#dffcff', r: 5 * k, brillo: 'rgba(120,255,220,.9)' });
  /* Ramiro: patada voladora, empapado, hacia el Conde */
  velocidadBM(W * .36, H * .5, -.32, 420 * k, 14, k);
  spriteBM('ramiroKF', { p: 'kick', wet: true, eye: 'f', ph: 1, fedora: true, hat: true }, W * .37, H * .5, H * .5, { rot: -.3, borde: '#fff6d8', r: 4 * k, brillo: 'rgba(255,220,140,.8)' });
  gotasBM(W * .37, H * .5, 22, 210 * k, k, 7);
  /* el rótulo: 60 BARES con el manómetro */
  { const px0 = pxText; pxText = () => {}; try { manometroCB(0, 60, { x: W * .12, y: H * .79, r: H * .105, tiembla: false }); } finally { pxText = px0; } }   // solo la esfera: sin sus rótulos de píxel
  rotuloBM('60 BARES', W * .215, H * .8, 200 * k, { col0: '#fff3a8', col1: '#ffb52e', grosor: .14, brillo: 'rgba(255,200,80,.55)' });
  rotuloBM('RAMIRO LAGOS', W * .025, H * .07, 54 * k, { col0: '#bff3ff', grosor: .14 });
}

/* ---------- la del short (9:16) ---------- */
function miniShortBM() { const k = W / 1080, cx = W / 2, by = H * .9, s = W * .74 / 68;   // el vaso: s = escala del dibujo del gancho (68 de ancho arriba)
  fill('#06090f'); halo(cx, H * .62, W * .95, '150,215,255', .3); halo(cx, H * .2, W * .7, '120,200,255', .12);
  for (let i = 0; i < 22; i++) burbujaPantCB(hsh(i, 1) * W, hsh(i, 2) * H * .95, (10 + hsh(i, 3) * 26) * k, .55, i);
  const ag = by - 64 * s, L = (y) => 28 * s + (34 * s - 28 * s) * (by - y) / (80 * s);   // la línea del agua y el medio ancho del vaso a la altura y
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(70,140,205,.45)'; ctx.beginPath(); ctx.moveTo(cx - L(ag), ag); ctx.lineTo(cx + L(ag), ag); ctx.lineTo(cx + 28 * s, by); ctx.lineTo(cx - 28 * s, by); ctx.closePath(); ctx.fill(); ctx.restore(); T0();
  /* Ramiro, hundiéndose: los ojos como platos, con el agua por encima de la cabeza */
  spriteBM('ramiro', { spy: true, feet: true, wide: true, quack: true }, cx - W * .03, ag + H * .15, H * .21, { rot: .16, borde: '#ffffff', r: 4 * k, brillo: 'rgba(200,240,255,.9)' });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createLinearGradient(0, ag, 0, by); g.addColorStop(0, 'rgba(150,210,250,.1)'); g.addColorStop(1, 'rgba(40,90,150,.3)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - L(ag), ag); ctx.lineTo(cx + L(ag), ag); ctx.lineTo(cx + 28 * s, by); ctx.lineTo(cx - 28 * s, by); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgba(235,248,255,.9)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(cx - L(ag), ag); ctx.lineTo(cx + L(ag), ag); ctx.stroke(); ctx.restore(); T0();
  for (let i = 0; i < 46; i++) { const x = cx + (hsh(i, 5) - .5) * 50 * s, y = by - hsh(i, 6) * (by - ag) * .98; burbujaPantCB(x, y, (4 + hsh(i, 7) * 12) * k, .9, i + 3); }
  for (const [dx, dy, r] of [[-60, -40, 26], [30, -110, 18], [-10, -190, 12]]) burbujaPantCB(cx + dx * k, ag + H * .05 + dy * k, r * k, .95, dx);   // las burbujas que suelta Ramiro
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(235,248,255,.95)'; ctx.lineWidth = 6 * k; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 34 * s, by - 80 * s); ctx.lineTo(cx - 28 * s, by); ctx.lineTo(cx + 28 * s, by); ctx.lineTo(cx + 34 * s, by - 80 * s); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, by - 80 * s, 34 * s, 5 * s, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(cx - 30 * s, by - 74 * s, 5 * s, 66 * s); ctx.restore(); T0();
  /* el Conde, asomando abajo a la derecha, encantado */
  spriteBM('conde', { happy: true, talk: true, fizz: 2, ph: 2, bares: 60 }, W * .88, H * .92, H * .26, { rot: -.12, borde: '#dffcff', r: 4 * k, brillo: 'rgba(120,255,220,.8)' });
  rotuloBM('¡GLUP!', W * .2, ag - H * .03, 150 * k, { align: 'center', rot: -.14, col0: '#e6f7ff', col1: '#7fd0ff', brillo: 'rgba(120,200,255,.6)' });
  for (const [t, y] of [['¿UN PATO FLOTA', .085], ['EN AGUA', .175], ['CON GAS?', .265]]) rotuloBM(t, cx, H * y, 190 * k, { align: 'center', col0: '#ffffff', col1: '#a6e6ff', grosor: .13, brillo: 'rgba(120,210,255,.5)' });
}

const FILM = {
  DUR: 1, vertical: MINI_BM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitCB(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_BM === 'short') miniShortBM(); else miniEpBM(); },
};
bootFilm();
