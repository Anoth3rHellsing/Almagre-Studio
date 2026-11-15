/* =====================================================================
   LAS MINIATURAS · «El mañana nunca muere»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): la Torre Sinergia al atardecer soltando miles de aviones de papel, la 48
   con su tarjeta de fichar y Lina a su lado, «3.000 BECARIOS · 0 JEFES».
   ?mini=short → la del short (9:16): la pregunta del gancho, la tarjeta de fichar con el sello «MAÑANA · 8:00» y la fila de becarios.
   Los fondos son los de la película (drawTorreMN, tarjetaPantMN); los personajes, los sprites del elenco a celda entera (sin suavizar).
   ===================================================================== */
const MINI_MM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* un sprite del elenco en pantalla: centro (cx, cy), alto en px; con giro, espejo y contorno (para que se lea en pequeño) */
function spriteMM(id, f, cx, cy, alto, o = {}) {
  const c = elencoCanvas(id, f), cell = Math.max(1, Math.round(alto / c.height)), w = c.width * cell, h = c.height * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(cx, cy); ctx.rotate(o.rot || 0); ctx.scale(o.flip ? -1 : 1, 1);
  if (o.borde) { const S = document.createElement('canvas'); S.width = w; S.height = h; const g = S.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, w, h);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = o.borde; g.fillRect(0, 0, w, h); const r = o.r ?? cell;
    if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = r * 5; }
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.drawImage(S, -w / 2 + Math.cos(a) * r, -h / 2 + Math.sin(a) * r); } ctx.shadowBlur = 0; }
  ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); T0(); return { w, h, cell };
}
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloMM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#120c20'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloMM = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un velo en degradado horizontal (para que el rótulo se lea sobre el cielo) */
function veloMM(x0, x1, col, a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un avión de papel grande, con contorno, en pantalla */
function avionMM(cx, cy, largo, rot, col = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.shadowColor = 'rgba(30,14,40,.55)'; ctx.shadowBlur = largo * .08; ctx.shadowOffsetY = largo * .04; ctx.restore(); avionPantMN(cx, cy, largo, rot, { col }); }

/* ---------- la del episodio (16:9) ---------- */
function miniEpMM() { const k = H / 1080, T = TORRE_MN, tt = MNAVI.tresmil + .4;
  /* la Torre entera, a la derecha, con todas las ventanas abiertas y el cielo lleno de aviones */
  camSet(T.enc(T.X + 60, -3340, .15, 150, 6)); drawTorreMN(tt, { hora: 'tarde', planta100: 0, luces: .12, abiertas: 1, aviones: 1 });
  veloMM(0, W * .62, '34,16,52', .78); haloMM(W * .5, H * 1.02, H * .7, '255,170,110', .35);
  /* unos aviones grandes, cerca */
  avionMM(W * .45, H * .17, 190 * k, -.42, 0); avionMM(W * .9, H * .2, 130 * k, -.3, 3); avionMM(W * .47, H * .5, 110 * k, -.5, 4);
  /* la 48, con la tarjeta de fichar; y Lina, que le ha enseñado a plegarla */
  spriteMM('lina', { happy: true }, W * .9, H * .8, H * .44, { borde: '#ffffff', r: 4 * k, flip: true });
  spriteMM('b48', { wide: true, tarjeta: true }, W * .715, H * .735, H * .6, { borde: '#ffffff', r: 6 * k, brillo: 'rgba(255,214,150,.9)' });
  /* el rótulo */
  rotuloMM('3.000', W * .03, H * .17, 250 * k, { col0: '#ffffff', col1: '#e9e2f2', grosor: .12 });
  rotuloMM('BECARIOS', W * .035, H * .385, 190 * k, { col0: '#ffffff', col1: '#e9e2f2', grosor: .12 });
  rotuloMM('0 JEFES', W * .03, H * .665, 318 * k, { col0: '#fff3a8', col1: '#ffa23a', grosor: .11, brillo: 'rgba(255,170,70,.6)' });
  rotuloMM('RAMIRO LAGOS', W * .037, H * .925, 58 * k, { col0: '#ffd1e2', grosor: .14 });
}

/* ---------- la del short (9:16) ---------- */
function miniShortMM() { const k = W / 1080, cx = W / 2;
  fill('#0a0a14'); haloMM(cx, H * .58, W * 1.1, '84,66,140', .7); haloMM(cx, H * 1.0, W * .9, '255,150,110', .25);
  /* la tarjeta de fichar, grande, con el sello recién puesto (tarjetaPantMN mide por el alto: insK) */
  tarjetaPantMN(0, { n: 48, sello: 1, x: .5, y: .552, w: 270, rot: -.06 });
  rotuloMM('¡CLAC!', W * .8, H * .655, 140 * k, { align: 'center', rot: .14, col0: '#f0d8ff', col1: '#b77cf2', brillo: 'rgba(180,120,255,.6)' });
  /* la fila: tres becarios iguales y, delante, la 48 */
  for (const [x, id, s] of [[.14, 'becario', .14], [.86, 'becarioA', .14], [.33, 'becario', .155]]) spriteMM(id, { blink: false }, W * x, H * .915, H * s, { borde: '#ffffff', r: 3 * k });
  spriteMM('b48', { sad: true }, W * .62, H * .9, H * .19, { borde: '#ffffff', r: 4 * k });
  for (const [t, y, px, c0, c1] of [['YA NO', .07, 190, '#ffffff', '#e9e2f2'], ['MANDA NADIE', .155, 190, '#ffffff', '#e9e2f2'], ['¿POR QUÉ SIGUEN YENDO?', .24, 124, '#fff3a8', '#ffa23a']]) rotuloMM(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .13, brillo: 'rgba(255,190,90,.35)' });
}

const FILM = {
  DUR: 1, vertical: MINI_MM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|Abriendo el Club|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitMN(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_MM === 'short') miniShortMM(); else miniEpMM(); },
};
bootFilm();
