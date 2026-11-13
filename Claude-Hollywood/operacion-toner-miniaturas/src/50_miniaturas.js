/* =====================================================================
   LAS MINIATURAS · «Operación Tóner»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): una pantalla de «versus» de juego de lucha: RAMIRO (en color, sobre ámbar)
   contra RAMIRO (su fotocopia plastificada, con el mismo golpe impreso, sobre gris de tóner), y un VS enorme en medio.
   ?mini=short → la del short (9:16): la frase del gancho, Ramiro dando el canto de ala, el ¡BOING! y la Copia, grande, con su sello.
   Los personajes se dibujan en el mundo (ramDueloTN y copiaDueloTN, los del duelo) con una cámara por personaje.
   ===================================================================== */
const MINI_TM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* los insertos de pantalla de la película miden con insKSS (ver build.py): por el alto en horizontal y por el ancho en vertical */
function insKSS() { return MINI_TM === 'short' ? W / 1320 : H / 1000; }
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloTM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#0c0a1c'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloTM = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* medio fondo: un degradado con rayos desde (cx, cy), recortado a un polígono (en fracciones de W y H) */
function medioTM(P, cx, cy, c0, c1, c2, rayo) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)); ctx.closePath(); ctx.clip();
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .8); g.addColorStop(0, c0); g.addColorStop(.5, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(cx, cy); ctx.fillStyle = rayo; for (let i = 0; i < 20; i++) { const an = i / 20 * TAU + .1, w = TAU / 20 * .42; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, Math.max(W, H) * 1.2, an - w / 2, an + w / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); T0(); }
/* la raya que parte la pantalla: un rayo blanco con borde oscuro, de (x0, 0) a (x1, 1) en zigzag */
function rayaTM(x0, x1, g) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const P = [[x0, -.02], [lerp(x0, x1, .42) + .012, .43], [lerp(x0, x1, .5) - .022, .5], [lerp(x0, x1, .58) + .012, .57], [x1, 1.02]];
  const tr = () => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)); ctx.stroke(); }; ctx.lineJoin = 'miter'; ctx.strokeStyle = '#0c0a1c'; ctx.lineWidth = g * 2.2; tr(); ctx.strokeStyle = '#fff'; ctx.lineWidth = g; tr(); ctx.restore(); T0(); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo el personaje (x = 0) en (fx, fy) de la pantalla a ps unidades por cm */
function mundoTM(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }

/* ---------- la del episodio (16:9) ---------- */
function miniEpTM() { const k = H / 1080;
  medioTM([[0, 0], [.56, 0], [.44, 1], [0, 1]], W * .24, H * .62, 'rgb(255,186,74)', 'rgb(190,96,28)', 'rgb(64,26,12)', 'rgba(255,236,170,.1)');
  medioTM([[.56, 0], [1, 0], [1, 1], [.44, 1]], W * .76, H * .62, 'rgb(170,176,206)', 'rgb(82,86,124)', 'rgb(22,22,44)', 'rgba(230,230,255,.08)');
  haloTM(W * .24, H * .66, H * .46, '255,240,190', .5); haloTM(W * .76, H * .64, H * .46, '236,236,255', .45);
  rayaTM(.56, .44, 14 * k);
  /* Ramiro, en guardia de cuac-fu; y su copia, con la misma guardia impresa */
  mundoTM(.222, .95, 11.8, put_ => ramDueloTN(put_, 0, 0, 0, 500, { p: 'guard', eye: 'f', hat: 1, shadow: false }));
  mundoTM(.765, .95, 10.4, put_ => copiaDueloTN(put_, 0, 0, 500, { pose: 'guard', sello: 1, shadow: false, brillo: .4 }));
  /* los rótulos: el mismo nombre dos veces */
  rotuloTM('RAMIRO', W * .235, H * .15, 250 * k, { align: 'center', col0: '#fff6b8', col1: '#ffb23a', grosor: .11, brillo: 'rgba(255,170,70,.5)' });
  rotuloTM('RAMIRO', W * .765, H * .15, 250 * k, { align: 'center', col0: '#ffffff', col1: '#b9bcd8', grosor: .11, brillo: 'rgba(200,200,255,.4)' });
  rotuloTM('VS', W * .5, H * .5, 330 * k, { align: 'center', rot: -.08, col0: '#ffffff', col1: '#ff5a4a', grosor: .13, brillo: 'rgba(255,90,70,.6)' });
  rotuloTM('OPERACIÓN TÓNER', W * .5, H * .925, 70 * k, { align: 'center', col0: '#b8ffd8', col1: '#6fe8a8', grosor: .16 });
}

/* ---------- la del short (9:16) ---------- */
function miniShortTM() { const k = W / 1080, cx = W / 2;
  medioTM([[0, 0], [1, 0], [1, 1], [0, 1]], cx, H * .6, 'rgb(96,90,160)', 'rgb(40,36,92)', 'rgb(10,10,28)', 'rgba(210,200,255,.07)'); haloTM(W * .6, H * .6, W * .7, '236,236,255', .35);
  mundoTM(.635, .8, 6.1, put_ => copiaDueloTN(put_, 0, 0, 500, { pose: 'chop', sello: 1, shadow: false, brillo: .4, rot: .1 }));
  haloTM(W * .26, H * .84, W * .34, '255,220,150', .32);
  mundoTM(.27, .955, 6.7, put_ => ramDueloTN(put_, 0, 0, 0, 500, { p: 'chop', eye: 'w', hat: 1, shadow: false }));
  rotuloTM('¡BOING!', W * .3, H * .5, 160 * k, { align: 'center', rot: -.12, col0: '#eafcff', col1: '#8fdcff', brillo: 'rgba(140,220,255,.6)' });
  for (const [t, y, px, c0, c1] of [['PELEA CONTRA', .075, 196, '#ffffff', '#e6e0f6'], ['SU FOTOCOPIA', .165, 196, '#e9dcff', '#b98cf2'], ['…Y PIERDE', .26, 170, '#fff3a8', '#ffa23a']]) rotuloTM(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .13, brillo: 'rgba(255,190,90,.3)' });
}

const FILM = {
  DUR: 1, vertical: MINI_TM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitTN(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_TM === 'short') miniShortTM(); else miniEpTM(); },
};
bootFilm();
