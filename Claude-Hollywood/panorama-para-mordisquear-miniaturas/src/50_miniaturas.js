/* =====================================================================
   LAS MINIATURAS · «Panorama para mordisquear»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): el plano del segundo mordisco, más cerca: Ramiro dormido al sol con el ala
   sobre los ojos, la planta en medio y el conejo de melena con la hoja en la boca y las migas saltando: «HAY UN TOPO… …Y SE LLAMA TEQUILA».
   ?mini=short → la del short (9:16): la maceta y el conejo que se la come, sobre la tarde: «ALGUIEN SE COME SU PLANTA» · «Y ÉL ES DETECTIVE».
   ===================================================================== */
const MINI_MQ = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloMQ2(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#1c0c22'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloMQ2 = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
function velaMQ2(x0, y0, x1, y1, c0, c1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo x = 0 en (fx, fy) de la pantalla a ps unidades por cm */
function mundoMQ2(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
/* la cámara de la película, más cerca y corrida (para encuadrar un plano suyo como miniatura) */
let CAMK_MQ2 = null;
{ const camSet0 = camSet; camSet = function (o) { const K = CAMK_MQ2; camSet0(K ? { ...o, x: (o.x ?? 0) + K.dx, zoom: (o.zoom ?? 1) * K.zk, ty: (o.ty ?? 0) * K.zk + K.ty, tx: (o.tx ?? 0) * K.zk } : o); }; }

/* ---------- la del episodio (16:9) ---------- */
function miniEpMQ() { const k = H / 1080, T = window.TMINI ?? ((typeof SON_MQ !== 'undefined' ? SON_MQ.MQONCE.crunch2 : MQONCE.nibble2 + .9) + .04);
  CAMK_MQ2 = window.CAMK ?? { dx: -26, zk: 1.0, ty: 0 }; sceneOnceMQ(T); CAMK_MQ2 = null;
  velaMQ2(0, 0, W * .5, 0, 'rgba(14,14,22,.8)', 'rgba(14,14,22,0)');
  rotuloMQ2('HAY UN', W * .03, H * .14, 170 * k, { col0: '#ffffff', col1: '#e4dccc', grosor: .1 });
  rotuloMQ2('TOPO…', W * .03, H * .32, 210 * k, { col0: '#ffffff', col1: '#e4dccc', grosor: .1 });
  rotuloMQ2('…Y SE LLAMA', W * .03, H * .72, 120 * k, { col0: '#ffe6c8', col1: '#ffc890', grosor: .12 });
  rotuloMQ2('TEQUILA', W * .03, H * .87, 200 * k, { fuente: '"Caveat", cursive', peso: 700, col0: '#ffb0b8', col1: '#ff4a5a', grosor: .1, brillo: 'rgba(255,60,80,.7)' });
}
/* ---------- la del short (9:16) ---------- */
function miniShortMQ() { const k = W / 1080, cx = W / 2;
  velaMQ2(0, 0, 0, H, 'rgb(120,168,204)', 'rgb(170,130,92)'); haloMQ2(cx, H * .5, W * .8, '255,246,220', .3);
  mundoMQ2(.43, .6, 7.2, put_ => { if (typeof macetaMQ === 'function') put_(500, () => macetaMQ(-20, 0, 500, { hojas: .4, mordisco: [-.2], lado: 1, fino: true, t: 0 }));
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, .05, {}, 17, 501, { sentado: 1, mordisquea: 1, shadow: false, noMark: true }); });
  for (const [t, y, px, c0, c1] of [['ALGUIEN SE COME', .085, 150, '#ffffff', '#ece4d4'], ['SU PLANTA…', .185, 210, '#c8ffb8', '#5ccf5a']]) rotuloMQ2(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .12 });
  rotuloMQ2('Y ÉL', cx, H * .79, 140 * k, { align: 'center', col0: '#ffffff', col1: '#ece4d4', grosor: .13 });
  rotuloMQ2('ES DETECTIVE', cx, H * .89, 180 * k, { align: 'center', col0: '#ffe89a', col1: '#ffb830', grosor: .13 });
}
const FILM = {
  DUR: 1, vertical: MINI_MQ === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitMQ(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_MQ === 'short') miniShortMQ(); else miniEpMQ(); },
};
bootFilm();
