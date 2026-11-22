/* =====================================================================
   LAS MINIATURAS · «Nunca digas cuac jamás»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): la mesa del fondo de la terraza en el momento en que Rosa levanta el
   mantel y aparece la Copia (el plano de la película, más cerca): «CENA PARA DOS …Y UNA FOTOCOPIA».
   ?mini=short → la del short (9:16): «SU FOTOCOPIA SE LO SABE TODO», Ramiro con los ojos como platos, la Copia con la barra pasándole,
   la ficha en ámbar («La quiero mucho. Muchísimo.») y «¡ESO NO!».
   ===================================================================== */
const MINI_NM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* los insertos de pantalla de la película miden con insKSS (ver build.py): por el alto en horizontal y por el ancho en vertical */
function insKSS() { return MINI_NM === 'short' ? W / 1320 : H / 1000; }
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloNM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#1c0c22'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloNM = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
function velaNM(x0, y0, x1, y1, c0, c1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo x = 0 en (fx, fy) de la pantalla a ps unidades por cm */
function mundoNM(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
/* la cámara de la película, más cerca y corrida (para encuadrar un plano suyo como miniatura) */
let CAMK_NM = null;
{ const camSet0 = camSet; camSet = function (o) { const K = CAMK_NM; camSet0(K ? { ...o, x: (o.x ?? 0) + K.dx, zoom: (o.zoom ?? 1) * K.zk, ty: (o.ty ?? 0) * K.zk + K.ty, tx: (o.tx ?? 0) * K.zk } : o); }; }

/* ---------- la del episodio (16:9) ---------- */
function miniEpNM() { const k = H / 1080, T = NCCEN.buenasC + .9;   /* el mantel arriba, la Copia debajo, «Buenas noches.» */
  CAMK_NM = window.CAMK ?? { dx: -33, zk: 1.3, ty: -10 }; sceneCenaNC(T); CAMK_NM = null;
  /* la noche de la terraza, más viva: luz cálida sobre la mesa y los bordes apagados para el texto */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(W * .64, H * .6, 0, W * .64, H * .6, H * .7); g.addColorStop(0, 'rgba(255,196,140,.34)'); g.addColorStop(1, 'rgba(255,196,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  velaNM(0, 0, 0, H * .42, 'rgba(18,8,34,.8)', 'rgba(18,8,34,0)'); velaNM(0, 0, W * .5, 0, 'rgba(18,8,34,.6)', 'rgba(18,8,34,0)');
  rotuloNM('CENA PARA DOS', W * .03, H * .155, 262 * k, { col0: '#fff3a8', col1: '#ffa23a', grosor: .1, brillo: 'rgba(255,170,70,.5)' });
  rotuloNM('…Y UNA', W * .03, H * .7, 150 * k, { col0: '#ffffff', col1: '#ffd9e2', grosor: .13 });
  rotuloNM('FOTOCOPIA', W * .03, H * .87, 190 * k, { col0: '#d8ffe6', col1: '#7df0a8', grosor: .12, brillo: 'rgba(110,255,170,.45)' });
}

/* ---------- la del short (9:16) ---------- */
function fichaNM(x, y, w, k) { const AM = '255,196,92', h = 150 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(-.035);
  ctx.fillStyle = 'rgba(10,16,12,.92)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = `rgba(${AM},1)`; ctx.lineWidth = 5 * k; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = `rgba(${AM},.24)`; ctx.fillRect(-w / 2, -h / 2, w, 44 * k);
  ctx.fillStyle = `rgba(${AM},.95)`; ctx.textBaseline = 'middle'; ctx.font = `700 ${24 * k}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText('REG. 0096 · EP. 26', -w / 2 + 20 * k, -h / 2 + 23 * k); ctx.textAlign = 'right'; ctx.fillText('→ ROSA', w / 2 - 20 * k, -h / 2 + 23 * k);
  ctx.textAlign = 'center'; ctx.font = `700 ${50 * k}px "Space Mono", monospace`; ctx.fillStyle = `rgb(${AM})`; ctx.shadowColor = `rgba(${AM},.6)`; ctx.shadowBlur = 16 * k; ctx.fillText('«La quiero mucho.»', 0, 28 * k); ctx.restore(); T0(); }
function miniShortNM() { const k = W / 1080, cx = W / 2;
  velaNM(0, 0, 0, H, 'rgb(30,18,56)', 'rgb(190,76,96)'); haloNM(cx, H * .5, W * .85, '255,214,206', .36);
  mundoNM(.25, .575, 4.3, put_ => ramiroCV(put_, 0, 0, 500, { f: { wide: true, blink: false }, shadow: false }));
  mundoNM(.71, .575, 4.3, put_ => copiaCV(put_, 0, 0, 500, { shadow: false, brillo: .4, poseDe: null, pose: null, scan: .42 }));
  for (const [t, y, px, c0, c1] of [['SU FOTOCOPIA', .08, 208, '#ffffff', '#f2e2d0'], ['SE LO SABE TODO', .19, 166, '#d8ffe6', '#7df0a8']]) rotuloNM(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .13, brillo: 'rgba(120,255,180,.25)' });
  fichaNM(cx, H * .69, W * .88, k);
  rotuloNM('¡ESO NO!', cx, H * .865, 300 * k, { align: 'center', col0: '#fff3a8', col1: '#ffa23a', grosor: .1, brillo: 'rgba(255,170,70,.55)', rot: -.03 });
}

const FILM = {
  DUR: 1, vertical: MINI_NM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitNC(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_NM === 'short') miniShortNM(); else miniEpNM(); },
};
bootFilm();
