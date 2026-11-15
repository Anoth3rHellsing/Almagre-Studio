/* =====================================================================
   LAS MINIATURAS · «Solo para tus votos»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): un cartel de campaña: «VOTA A RAMIRO», la Copia plastificada enorme con su
   sello y, asomando por detrás, el Ramiro de verdad con los ojos como platos; cruzado, el sello: ES UNA COPIA.
   ?mini=short → la del short (9:16): la frase del gancho, la Copia grande con su sello COMPULSADA y Ramiro abajo.
   Los personajes se dibujan en el mundo (la Copia plastificada es `copiaSV`, con su funda y su brillo) con una cámara por personaje.
   ===================================================================== */
const MINI_SM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* los insertos de pantalla de la película miden con insKSS (ver build.py): por el alto en horizontal y por el ancho en vertical */
function insKSS() { return MINI_SM === 'short' ? W / 1320 : H / 1000; }
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloSM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#0c0a1c'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloSM = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* el fondo de cartel de campaña: violeta de noche con rayos desde (cx, cy) */
function fondoSM(cx, cy) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .9); g.addColorStop(0, 'rgb(76,62,150)'); g.addColorStop(.5, 'rgb(34,30,84)'); g.addColorStop(1, 'rgb(10,10,28)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(cx, cy); ctx.fillStyle = 'rgba(200,180,255,.07)'; for (let i = 0; i < 20; i++) { const an = i / 20 * TAU + .1, w = TAU / 20 * .42; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, Math.max(W, H) * 1.2, an - w / 2, an + w / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); T0(); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo el personaje (x = 0) en (fx, fy) de la pantalla a ps unidades por cm */
function mundoSM(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }

/* ---------- la del episodio (16:9) ---------- */
function miniEpSM() { const k = H / 1080, cx = W * .7, cy = H * .5;
  fondoSM(cx, cy); haloSM(cx, cy, H * .6, '230,220,255', .35);
  /* la Copia plastificada, enorme; el sello, cruzado sobre su cartulina (sobre blanco se lee) */
  mundoSM(.745, .93, 14.5, put_ => copiaSV(put_, 0, 0, 500, { sello: 0, shadow: false, brillo: .42 }));
  if (typeof selloPantSV === 'function') selloPantSV(0, 'ES UNA COPIA', { x: .745, y: .7, w: 700, u: 1, rot: -.1 });
  /* el Ramiro de verdad, delante, mirándola con los ojos como platos */
  haloSM(W * .4, H * .8, H * .26, '255,220,150', .3);
  mundoSM(.4, .955, 8.6, put_ => actor(put_, 'ramiro', { spy: true, feet: true, wide: true, blink: false }, 0, 0, 500, { shadow: false, noMark: true }));
  /* el rótulo: un cartel de campaña */
  rotuloSM('VOTA A', W * .035, H * .17, 190 * k, { col0: '#ffffff', col1: '#e6e0f6', grosor: .12 });
  rotuloSM('RAMIRO', W * .03, H * .44, 360 * k, { col0: '#fff3a8', col1: '#ffa23a', grosor: .1, brillo: 'rgba(255,170,70,.55)' });
  rotuloSM('SOLO PARA TUS VOTOS', W * .037, H * .925, 54 * k, { col0: '#d9ccff', grosor: .14 });
}

/* ---------- la del short (9:16) ---------- */
function miniShortSM() { const k = W / 1080, cx = W / 2;
  fondoSM(cx, H * .58); haloSM(cx, H * .58, W * .7, '230,220,255', .35);
  mundoSM(.55, .775, 7.6, put_ => copiaSV(put_, 0, 0, 500, { sello: 1, shadow: false, brillo: .4 }));
  haloSM(W * .25, H * .88, W * .3, '255,220,150', .3);
  mundoSM(.25, .965, 4.8, put_ => actor(put_, 'ramiro', { spy: true, feet: true, wide: true, blink: false }, 0, 0, 500, { shadow: false, noMark: true }));
  rotuloSM('¡PAM!', W * .8, H * .87, 170 * k, { align: 'center', rot: .14, col0: '#f0d8ff', col1: '#b77cf2', brillo: 'rgba(180,120,255,.6)' });
  for (const [t, y, px, c0, c1] of [['UNA FOTOCOPIA', .07, 178, '#ffffff', '#e6e0f6'], ['SE PRESENTA', .155, 178, '#ffffff', '#e6e0f6'], ['A LAS ELECCIONES', .245, 164, '#fff3a8', '#ffa23a']]) rotuloSM(t, cx, H * y, px * k, { align: 'center', col0: c0, col1: c1, grosor: .13, brillo: 'rgba(255,190,90,.35)' });
}

const FILM = {
  DUR: 1, vertical: MINI_SM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitSV(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_SM === 'short') miniShortSM(); else miniEpSM(); },
};
bootFilm();
