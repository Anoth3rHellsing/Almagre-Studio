/* =====================================================================
   LAS MINIATURAS · «Un pato nunca es suficiente»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): «16 RAMIROS»: una fila de vecinos con su fedora de cartón y su pico de
   cartulina, la Copia plastificada en medio y, delante, el Ramiro de verdad mirándolos con los ojos como platos.
   ?mini=short → la del short (9:16): «MEDIO PUEBLO SE DISFRAZA DE ÉL», tres vecinos disfrazados, la Copia y «…Y UNO NO ES UN DISFRAZ».
   Los personajes se dibujan en el mundo (disfrazCV, copiaCV y ramiroCV, los de la película) con una cámara por grupo.
   ===================================================================== */
const MINI_PM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* los insertos de pantalla de la película miden con insKSS (ver build.py): por el alto en horizontal y por el ancho en vertical */
function insKSS() { return MINI_PM === 'short' ? W / 1320 : H / 1000; }
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloPM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#1c0c22'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloPM = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* el fondo de fiesta: del morado al naranja, con rayos desde (cx, cy) y confeti */
function fondoPM(cx, cy) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .9); g.addColorStop(0, 'rgb(255,170,84)'); g.addColorStop(.45, 'rgb(176,72,70)'); g.addColorStop(1, 'rgb(40,20,60)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(cx, cy); ctx.fillStyle = 'rgba(255,236,190,.09)'; for (let i = 0; i < 20; i++) { const an = i / 20 * TAU + .1, w = TAU / 20 * .42; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, Math.max(W, H) * 1.2, an - w / 2, an + w / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); T0();
  if (typeof confetiPantCV === 'function') confetiPantCV(3.7, { n: 150, a: .95, seed: 11, k: MINI_PM === 'short' ? 1.2 : 1.6 }); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo x = 0 en (fx, fy) de la pantalla a ps unidades por cm */
function mundoPM(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
const FILA_PM = [['fermin', {}], ['pipa', {}], ['anselmo', {}], ['carmen', {}], ['severino', {}], ['tetera', {}]];

/* ---------- la del episodio (16:9) ---------- */
function miniEpPM() { const k = H / 1080;
  fondoPM(W * .6, H * .62); haloPM(W * .6, H * .66, H * .62, '255,240,200', .42);
  /* la fila de Ramiros de cartón; en su hueco, un paso por delante, la Copia */
  mundoPM(.6, .8, 4.3, put_ => { [-155, -93, -31, 93, 155].forEach((x, i) => disfrazCV(put_, 0, FILA_PM[i][0], { happy: true, blink: false }, x, 560, { shadow: false, flip: x > 31 })); });
  mundoPM(.6 + 31 * 4.3 / (1000 * W / H), .87, 5.4, put_ => copiaCV(put_, 0, 0, 500, { shadow: false, brillo: .4 }));
  /* el Ramiro de verdad, delante, mirándolos */
  haloPM(W * .12, H * .84, H * .24, '255,226,160', .34);
  mundoPM(.115, .975, 7.2, put_ => ramiroCV(put_, 0, 0, 500, { f: { wide: true, blink: false }, shadow: false }));
  rotuloPM('16 RAMIROS', W * .03, H * .165, 270 * k, { col0: '#fff3a8', col1: '#ffa23a', grosor: .1, brillo: 'rgba(255,170,70,.55)' });
  rotuloPM('…Y UNO ES DE PLÁSTICO', W * .975, H * .37, 108 * k, { align: 'right', col0: '#ffffff', col1: '#e2ccff', grosor: .15 });
}

/* ---------- la del short (9:16) ---------- */
function miniShortPM() { const k = W / 1080, cx = W / 2;
  fondoPM(cx, H * .58); haloPM(cx, H * .58, W * .75, '255,240,200', .42);
  mundoPM(.5, .62, 3.25, put_ => { [['fermin', -53], ['pipa', 0], ['anselmo', 53]].forEach(([id, x]) => disfrazCV(put_, 0, id, { wide: true, blink: false }, x, 560, { shadow: false, flip: false })); });
  mundoPM(.64, .745, 4.5, put_ => copiaCV(put_, 0, 0, 500, { shadow: false, brillo: .4 }));
  for (const [t, y, px, c0, c1] of [['MEDIO PUEBLO', .075, 200, '#ffffff', '#f2e2d0'], ['SE DISFRAZA', .165, 200, '#ffffff', '#f2e2d0'], ['DE ÉL', .262, 230, '#fff3a8', '#ffa23a']]) rotuloPM(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .13, brillo: 'rgba(255,190,90,.3)' });
  rotuloPM('…Y UNO NO ES', cx, H * .835, 150 * k, { align: 'center', col0: '#ffffff', col1: '#e2ccff', grosor: .14 });
  rotuloPM('UN DISFRAZ', cx, H * .92, 200 * k, { align: 'center', col0: '#efe2ff', col1: '#b98cf2', grosor: .13, brillo: 'rgba(180,120,255,.5)' });
}

const FILM = {
  DUR: 1, vertical: MINI_PM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitCV(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_PM === 'short') miniShortPM(); else miniEpPM(); },
};
bootFilm();
