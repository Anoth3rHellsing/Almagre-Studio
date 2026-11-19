/* =====================================================================
   LAS MINIATURAS · «Sin tiempo para marchitarse»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): el plano del episodio, más cerca: la fotocopia inclinada bajo el chorro de
   lluvia, el agua azul corriéndole por el canto hasta el vaso del clavel rojo; Blas arriba con el café: «UNA COPIA NO SE MOJA… ESTA SÍ».
   ?mini=short → la del short (9:16): el clavel mustio en su vaso, sobre gris, con la lluvia: «SU CLAVEL SE MARCHITA» · «Y EN SU CIUDAD NO
   ENTRA NI UNA GOTA».
   ===================================================================== */
const MINI_MT = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* los insertos de pantalla de la película miden con insKSS (ver build.py): por el alto en horizontal y por el ancho en vertical */
function insKSS() { return MINI_MT === 'short' ? W / 1000 : H / 1000; }
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloSM2(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#1c0c22'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloSM2 = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
function velaSM2(x0, y0, x1, y1, c0, c1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo x = 0 en (fx, fy) de la pantalla a ps unidades por cm */
function mundoSM2(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
/* la cámara de la película, más cerca y corrida (para encuadrar un plano suyo como miniatura) */
let CAMK_SM2 = null;
{ const camSet0 = camSet; camSet = function (o) { const K = CAMK_SM2; camSet0(K ? { ...o, x: (o.x ?? 0) + K.dx, zoom: (o.zoom ?? 1) * K.zk, ty: (o.ty ?? 0) * K.zk + K.ty, tx: (o.tx ?? 0) * K.zk } : o); }; }

/* ---------- la del episodio (16:9) ---------- */
function miniEpMT() { const k = H / 1080, T = (typeof SON_MT !== 'undefined' ? SON_MT.MTGOT.lleno : MTGOT.duerme - 1) + .5;   /* el vaso, lleno, bajo la Copia: AGUA: 100 % */
  CAMK_SM2 = window.CAMK ?? { dx: -30, zk: 1.12, ty: -70 }; sceneGotaMT(T); CAMK_SM2 = null;
  velaSM2(0, 0, W * .55, 0, 'rgba(14,14,22,.82)', 'rgba(14,14,22,0)');
  rotuloSM2('UNA COPIA', W * .03, H * .16, 190 * k, { col0: '#ffffff', col1: '#d8dce4', grosor: .1 });
  rotuloSM2('NO SE MOJA…', W * .03, H * .36, 170 * k, { col0: '#d8dce4', col1: '#9aa2b0', grosor: .1 });
  rotuloSM2('…ESTA SÍ', W * .03, H * .84, 230 * k, { col0: '#cfe8ff', col1: '#6fb4ff', grosor: .1, brillo: 'rgba(110,180,255,.55)' });
}
/* ---------- la del short (9:16) ---------- */
function lluviaSM2(a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(200,210,226,${.24 * a})`; ctx.lineWidth = Math.max(1, W / 420);
  for (let i = 0; i < 90; i++) { const x = (hsh(i, 3) * 1.1 - .05) * W, y = hsh(i, 7) * H, l = H * (.03 + .03 * hsh(i, 9)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l * .08, y + l); ctx.stroke(); } ctx.restore(); T0(); }
function miniShortMT() { const k = W / 1080, cx = W / 2;
  velaSM2(0, 0, 0, H, 'rgb(28,30,36)', 'rgb(52,54,60)'); lluviaSM2(1); haloSM2(cx, H * .54, W * .7, '255,236,232', .16);
  mundoSM2(.4, .66, 21, put_ => put_(500, () => { if (typeof vasoMT === 'function') vasoMT(0, 0, 500, { nivel: .09, mustio: .62, petalos: 2, caidos: 2, fino: true, t: 0 }); }));
  for (const [t, y, px, c0, c1] of [['SU CLAVEL', .09, 230, '#ffffff', '#e8e8ee'], ['SE MARCHITA…', .2, 200, '#ff9a9a', '#ff5a64']]) rotuloSM2(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .12 });
  rotuloSM2('Y EN SU CIUDAD', cx, H * .8, 130 * k, { align: 'center', col0: '#ffffff', col1: '#e8e8ee', grosor: .13 });
  rotuloSM2('NO ENTRA NI UNA GOTA', cx, H * .885, 128 * k, { align: 'center', col0: '#cfe8ff', col1: '#6fb4ff', grosor: .13, brillo: 'rgba(110,180,255,.45)' });
}
const FILM = {
  DUR: 1, vertical: MINI_MT === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitMT(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_MT === 'short') miniShortMT(); else miniEpMT(); },
};
bootFilm();
