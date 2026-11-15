/* =====================================================================
   LAS MINIATURAS · «Roscón Royale»
   Un solo cuadro, sin diálogo: ?mini=ep → la del episodio (16:9): el roscón visto desde arriba como un halo dorado, el Rey (15 cm) enorme
   en el agujero, furioso y con el cetro en alto, «EL JEFE FINAL MIDE 15 CM» y Ramiro asomando por una esquina.
   ?mini=short → la del short (9:16): la pregunta del gancho, el roscón, la figurita que acaba de abrir los ojos (¡TIN!) y Pipa con su corona de papel.
   Todo en coordenadas de pantalla; los personajes son los sprites del elenco a celda entera (sin suavizar) y el roscón es el de los títulos (INI_RR.ros).
   ===================================================================== */
const MINI_RM = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'ep';
/* un sprite del elenco en pantalla: centro (cx, cy), alto en px; con giro, espejo y contorno (para que se lea en pequeño) */
function spriteRM(id, f, cx, cy, alto, o = {}) {
  const c = elencoCanvas(id, f), cell = Math.max(1, Math.round(alto / c.height)), w = c.width * cell, h = c.height * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(cx, cy); ctx.rotate(o.rot || 0); ctx.scale(o.flip ? -1 : 1, 1);
  if (o.borde) { const S = document.createElement('canvas'); S.width = w; S.height = h; const g = S.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, w, h);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = o.borde; g.fillRect(0, 0, w, h); const r = o.r ?? cell;
    if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = r * 5; }
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.drawImage(S, -w / 2 + Math.cos(a) * r, -h / 2 + Math.sin(a) * r); } ctx.shadowBlur = 0; }
  ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); T0(); return { w, h, cell };
}
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloRM(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .06, y + px * .07);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#0a0d0b'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
const haloRM = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* el fondo de casino: verde botella con viñeta, como la cabecera */
function fondoRM(cx, cy) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .85); g.addColorStop(0, 'rgb(22,70,56)'); g.addColorStop(.55, 'rgb(12,38,31)'); g.addColorStop(1, 'rgb(5,14,12)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* el roscón de los títulos, visto desde arriba, con su sombra; R = radio exterior en px */
function rosconRM(cx, cy, R, rot = 0) { if (typeof INI_RR === 'undefined' || !INI_RR.ros) return; const sc = R / 500; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = R * .12; ctx.shadowOffsetY = R * .05; ctx.translate(cx, cy); ctx.rotate(rot); ctx.drawImage(INI_RR.ros, -512 * sc, -512 * sc, 1024 * sc, 1024 * sc); ctx.restore(); T0(); }
/* azúcar perlado suelto */
function azucarRM(n, seed, a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = Math.min(W, H) / 1080; for (let i = 0; i < n; i++) { const x = hsh(i, seed) * W, y = hsh(i, seed + 1) * H, r = (2 + hsh(i, seed + 2) * 5) * k; ctx.fillStyle = `rgba(255,246,226,${a * (.2 + hsh(i, seed + 3) * .5)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* rayos detrás del Rey (un sol de casino, muy tenue) */
function rayosRM(cx, cy, R, n = 18, a = .1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, cy); ctx.fillStyle = `rgba(255,214,120,${a})`; for (let i = 0; i < n; i++) { const an = i / n * TAU + .1, w = TAU / n * .42; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, an - w / 2, an + w / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); T0(); }

/* ---------- la del episodio (16:9) ---------- */
function miniEpRM() { const k = H / 1080, cx = W * .67, cy = H * .53;
  fondoRM(cx, cy); rayosRM(cx, cy, W, 20, .07); azucarRM(70, 3, .7);
  rosconRM(cx, cy, H * .6, -.35); haloRM(cx, cy, H * .34, '255,226,150', .5);
  /* el Rey: enorme en el agujero del roscón, furioso, con el cetro en alto */
  spriteRM('rey', { angry: true, talk: true, cetro: true }, cx, cy + H * .01, H * .66, { borde: '#fff6dc', r: 6 * k, brillo: 'rgba(255,210,110,.95)' });
  /* Ramiro asoma por la esquina, con los ojos como platos */
  spriteRM('ramiro', { spy: true, feet: true, wide: true }, W * .93, H * .86, H * .36, { flip: true, rot: .08, borde: '#ffffff', r: 4 * k });
  /* el rótulo */
  rotuloRM('EL JEFE', W * .035, H * .2, 200 * k, { col0: '#ffffff', col1: '#e8e2d0', grosor: .13 });
  rotuloRM('FINAL MIDE', W * .035, H * .41, 162 * k, { col0: '#ffffff', col1: '#e8e2d0', grosor: .13 });
  rotuloRM('15 CM', W * .03, H * .69, 330 * k, { col0: '#fff3a8', col1: '#ffac2a', grosor: .11, brillo: 'rgba(255,190,70,.6)' });
  rotuloRM('RAMIRO LAGOS', W * .037, H * .935, 58 * k, { col0: '#bff3e2', grosor: .14 });
}

/* ---------- la del short (9:16) ---------- */
function miniShortRM() { const k = W / 1080, cx = W / 2, cy = H * .7;
  fondoRM(cx, cy); rayosRM(cx, cy - H * .04, H, 20, .06); azucarRM(60, 9, .7);
  rosconRM(cx, cy, W * .66, .5); haloRM(cx, cy - H * .02, W * .42, '255,226,150', .55);
  /* la figurita, que acaba de abrir los ojos */
  spriteRM('rey', { wide: true, azucar: true }, cx, cy - H * .025, H * .38, { borde: '#fff6dc', r: 6 * k, brillo: 'rgba(255,210,110,.95)' });
  rotuloRM('¡TIN!', W * .8, H * .47, 150 * k, { align: 'center', rot: .16, col0: '#fff3a8', col1: '#ffb52e', brillo: 'rgba(255,200,80,.6)' });
  /* Pipa, abajo a la izquierda, con su corona de papel y la boca abierta */
  { const P = spriteRM('pipa', { noHat: true, wide: true, mouthO: true }, W * .16, H * .895, H * .19, { borde: '#ffffff', r: 4 * k }); if (typeof coronaPapelPxRR === 'function') coronaPapelPxRR(W * .16, H * .895 - P.h * .5 + P.h * .09, P.w * .36, { rot: -.1 }); }
  for (const [t, y, c0, c1] of [['¿Y SI LA FIGURITA', .075, '#ffffff', '#f2e6c8'], ['DEL ROSCÓN', .16, '#ffffff', '#f2e6c8'], ['ABRE LOS OJOS?', .25, '#fff3a8', '#ffac2a']]) rotuloRM(t, cx, H * y, (y > .2 ? 178 : 160) * k, { align: 'center', col0: c0, col1: c1, grosor: .13, brillo: 'rgba(255,200,90,.45)' });
}

const FILM = {
  DUR: 1, vertical: MINI_RM === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Playfair Display"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG_PELI); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitRR(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_RM === 'short') miniShortRM(); else miniEpRM(); },
};
bootFilm();
