/* =====================================================================
   ALMAGRE STUDIOS · las imágenes del canal, dibujadas con el motor de las películas
   ?modo=banner  2560×1440 · YouTube recorta según el aparato: la zona que siempre se ve es la del centro (1546×423).
                 La calle Almagre de noche (fachadas con volumen, ventanas encendidas, vapor), un letrero de cine con
                 bombillas y el reparto de las películas en la acera; todo lo importante dentro de la zona segura.
   ?modo=perfil  800×800 · se ve en un círculo y muy pequeño: una «A» de bombillas sobre almagre y Fermín asomando.
   ?guias=1      marca la zona segura (para revisar; no sale en el PNG final).
   El almagre es el pigmento rojo de tierra que da nombre al estudio: el mismo acento (184, 69, 46) de los rótulos.
   ===================================================================== */
const CANAL = (() => { const q = new URLSearchParams(location.search); return { modo: q.get('modo') === 'perfil' ? 'perfil' : 'banner', guias: q.get('guias') === '1' }; })();
const ALMAGRE = [184, 69, 46], CREMA = [255, 236, 196], ORO = [232, 178, 92];
let CBLDS = [];
function canalPaint() {
  CA.holes = true; callePaint();
  CBLDS = facadeStreet(17, CA.X0, CA.X1, { z: CA.ZF }).map(facadePaint);
  for (const L of LANES) L.cars.length = 0; WALKERS.length = 0; STANDERS.length = 0;   // la calle vacía: el reparto es el protagonista
}
/* ---------- el letrero: panel de almagre con marco de oro, bombillas que corren y las letras de luz ---------- */
function bulb(g, x, y, r, on) {
  if (on) { const gr = g.createRadialGradient(x, y, 0, x, y, r * 4); gr.addColorStop(0, 'rgba(255,214,140,.55)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); }
  g.fillStyle = on ? 'rgb(255,246,214)' : 'rgb(120,86,60)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  if (on) { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .35, 0, TAU); g.fill(); }
}
function glowText(g, s, x, y, p, col, glow, blur) {
  g.save(); g.shadowColor = glow; g.shadowBlur = blur; pxText(g, s, x, y, p, col); g.shadowBlur = blur * .4; pxText(g, s, x, y, p, col); g.restore();
  pxText(g, s, x, y, p, col);
}
function marquesina(t, cx, cy, w, h, k) {
  const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const x0 = cx - w / 2, y0 = cy - h / 2, R = 14 * k;
  /* resplandor del letrero sobre la calle */
  g.globalCompositeOperation = 'lighter'; const sp = g.createRadialGradient(cx, cy + h * .2, h * .2, cx, cy + h * .4, w * .75); sp.addColorStop(0, 'rgba(255,150,90,.22)'); sp.addColorStop(1, 'rgba(255,150,90,0)'); g.fillStyle = sp; g.fillRect(cx - w, cy - h, w * 2, h * 3); g.globalCompositeOperation = 'source-over';
  /* sombra, panel y marco */
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.roundRect(x0 + 10 * k, y0 + 14 * k, w, h, R); g.fill();
  const pg = g.createLinearGradient(0, y0, 0, y0 + h); pg.addColorStop(0, cssc(shc(ALMAGRE, .12))); pg.addColorStop(1, cssc(shc(ALMAGRE, -.35))); g.fillStyle = pg; g.beginPath(); g.roundRect(x0, y0, w, h, R); g.fill();
  g.strokeStyle = cssc(ORO); g.lineWidth = 6 * k; g.stroke(); g.strokeStyle = 'rgba(80,30,20,.8)'; g.lineWidth = 2 * k; g.beginPath(); g.roundRect(x0 + 9 * k, y0 + 9 * k, w - 18 * k, h - 18 * k, R * .6); g.stroke();
  /* la pizarra negra con las letras */
  const ix = x0 + 34 * k, iy = y0 + 34 * k, iw = w - 68 * k, ih = h - 68 * k; g.fillStyle = 'rgb(20,14,18)'; g.beginPath(); g.roundRect(ix, iy, iw, ih, 6 * k); g.fill();
  g.strokeStyle = 'rgba(232,178,92,.5)'; g.lineWidth = 1.5 * k; g.stroke();
  const t1 = 'ALMAGRE STUDIOS', p = Math.floor(Math.min(iw * .9 / (t1.length * 6 - 1), ih * .62 / 11)), tw = (t1.length * 6 - 1) * p;
  const t2 = 'PELÍCULAS HECHAS SOLO CON CÓDIGO', p2 = Math.max(2, Math.floor(p * .28)), tw2 = (t2.length * 6 - 1) * p2;
  const ty = iy + (ih - 11 * p - 2 * p2 - 11 * p2) / 2;
  glowText(g, t1, cx - tw / 2, ty, p, cssc(CREMA), 'rgba(255,170,90,.95)', 28 * k);
  glowText(g, t2, cx - tw2 / 2, ty + 11 * p + 2 * p2, p2, cssc(ORO), 'rgba(255,140,80,.7)', 10 * k);
  /* bombillas alrededor: una de cada tres apagada y la apagada corre (en la foto, un instante del recorrido) */
  const per = 2 * (w + h), n = Math.round(per / (34 * k)), br = 5.5 * k, ph = Math.floor(t * 8);
  for (let i = 0; i < n; i++) { let d = i / n * per, x, y; const m = 18 * k;
    if (d < w) { x = x0 + d; y = y0 + m; } else if ((d -= w) < h) { x = x0 + w - m; y = y0 + d; } else if ((d -= h) < w) { x = x0 + w - d; y = y0 + h - m; } else { d -= w; x = x0 + m; y = y0 + h - d; }
    x = clamp(x, x0 + m, x0 + w - m); y = clamp(y, y0 + m, y0 + h - m); bulb(g, x, y, br, (i + ph) % 3 !== 0); }
  g.restore(); T0();
}
/* ---------- el reparto en la acera (de izquierda a derecha) ---------- */
/* sx: posición en la pantalla en px de un banner de 2560 (la zona segura va de −773 a +773); z: profundidad (alternada para que se solapen bien) */
const REPARTO = [
  ['aguada', { happy: true }, -690, 600, 0], ['brote', { happy: true }, -575, 640, 0], ['ramiro', {}, -470, 560, 0], ['valeria', { happy: true }, -370, 620, 0],
  ['teo', { happy: true }, -245, 570, 0], ['rosa', { happy: true }, -120, 630, 0],
  ['fermin', { arms: 'torch', wide: true, sweat: true, worry: true }, 20, 535, 0], ['severino', { happy: true, card: true }, 165, 610, 0],
  ['rosaura', { ph: 1, arms: 'wave', laugh: true }, 300, 640, 40], ['evaristo', { ph: 2, arms: 'wave', laugh: true }, 450, 600, 34], ['pituca', { ph: 3, arms: 'wave', laugh: true }, 610, 570, 52],
];
const BCAM = { x: 3050, y: -150, zoom: .62 }, RK = 1.2;   // RK: el reparto más grande que la escala de la calle (se lee en el móvil)
const repX = (sx, z) => BCAM.x + (sx * (W / 2560) / U) / PS(z);
function reparto(t) {
  for (const [id, f, sx, z, y] of REPARTO) {
    const x = repX(sx, z), gh = ELENCO[id].ghost;
    put(z, () => { if (!gh) pxShadow(id, x, z); pxDraw(id, f, x, y + (gh ? Math.sin(t * 2 + sx) * 4 : 0), z, { k: gh ? 1 : RK }); });
    if (gh) ghostGlow(x, -y - 60 * RK, z, .8, 160);
  }
}
function ghostGlow(x, y, z, k = 1, r = 120) { const p = PJ(x, y, z), s = PS(z); LGT(p[0], p[1], r * s, '190,200,255', .18 * k); }
/* la luz de la linterna de Fermín sobre la acera */
function lucesReparto() {
  const F = REPARTO.find(r => r[0] === 'fermin'), fx = repX(F[2], F[3]), a = PJ(fx + 56 * RK, -37 * RK, F[3]), s = PS(F[3]);
  LGT(a[0] + 150 * s, a[1] + 50 * s, 200 * s, '255,236,180', .35);
}
/* la lista de profundidad sin el bordillo de la calle (z 250 parquímetros, 410 cables, 420 postes); flush() la cambia por una normal */
class SinBordillo extends Array { push(e) { return e[0] === 250 || e[0] === 410 || e[0] === 420 ? this.length : super.push(e); } }
/* ---------- banner ---------- */
function banner(t) {
  if (typeof SOL !== 'undefined') SOL.on = 0;
  camSet({ x: BCAM.x, y: BCAM.y, z: 0, zoom: BCAM.zoom, ty: -60 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0d0b12'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const ZV = CA.ZF - 45, st = { full: 0, card: 0, flat: 0, n: 0, lit: [] };
  /* sin el primer plano del bordillo (parquímetros, bocas de incendio, postes y cables): taparía al reparto */
  DLIST = new SinBordillo();
  drawCalle(t, { facades: () => facadesDraw(CBLDS, t, { night: 1, lod: 'full', stats: st, litRects: st.lit, frontZ: ZV - 1 }), facadesMirror: () => facadesMirror(CBLDS),
    floorFx: () => { for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) hplane(CAX.walk, k * 1200, k * 1200 + 1200, CA.ZF - 2, CA.ZF + 90, 0); },
    items: p => p(ZV, nightLayerSplit), fx: () => { reparto(t); flush(); lucesReparto(); } });
  nightLayerCompose([30, 40, 86], .8, st.lit);
  postFx(t, { tone: [206, 214, 255], vig: .5 });
  const k = W / 2560; marquesina(t, W / 2, H / 2 - 112 * k, 1060 * k, 200 * k, k);
  if (CANAL.guias) guias();
}
function guias() { const k = W / 2560, g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = 'rgba(80,255,120,.9)'; g.lineWidth = 2; g.setLineDash([12, 8]);
  g.strokeRect(W / 2 - 773 * k, H / 2 - 211.5 * k, 1546 * k, 423 * k); g.strokeStyle = 'rgba(255,220,80,.8)'; g.strokeRect(W / 2 - 1235 * k, H / 2 - 211.5 * k, 2470 * k, 423 * k); g.restore(); T0(); }
/* ---------- perfil: la A de bombillas, el almagre y Fermín asomando ---------- */
function perfil(t) {
  const g = ctx, k = W / 800; g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  /* fondo: almagre a la acuarela con el centro más cálido */
  const bg = g.createRadialGradient(W / 2, H * .42, 0, W / 2, H / 2, W * .72); bg.addColorStop(0, cssc(shc(ALMAGRE, .25))); bg.addColorStop(.6, cssc(ALMAGRE)); bg.addColorStop(1, cssc(shc(ALMAGRE, -.55))); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = .35; g.fillStyle = g.createPattern(BLOT, 'repeat'); g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  /* anillo de bombillas (dentro del círculo que muestra YouTube) */
  const R = W * .405; g.strokeStyle = 'rgba(40,12,10,.55)'; g.lineWidth = 34 * k; g.beginPath(); g.arc(W / 2, H / 2, R, 0, TAU); g.stroke();
  g.strokeStyle = cssc(ORO); g.lineWidth = 4 * k; g.beginPath(); g.arc(W / 2, H / 2, R + 17 * k, 0, TAU); g.stroke(); g.beginPath(); g.arc(W / 2, H / 2, R - 17 * k, 0, TAU); g.stroke();
  const n = 30; for (let i = 0; i < n; i++) { const a = i / n * TAU - PI / 2; bulb(g, W / 2 + Math.cos(a) * R, H / 2 + Math.sin(a) * R, 7.5 * k, i % 3 !== 1); }
  /* la A: Playfair Display (la de los títulos de las películas) en crema con resplandor */
  const base = H * .74, fs = Math.round(H * .66); g.font = `700 ${fs}px "Playfair Display", Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  /* Fermín, detrás de la A: asoma entre sus patas y el resto queda tapado por la línea de base */
  const c = elencoCanvas('fermin', { wide: true, worry: true, sweat: true }), cell = Math.round(9.5 * k), fw = c.width * cell, fh = c.height * cell;
  g.imageSmoothingEnabled = false; g.save(); g.beginPath(); g.rect(0, 0, W, base); g.clip(); g.drawImage(c, Math.round(W / 2 - fw / 2), Math.round(base - fh * .56), fw, fh); g.restore();
  g.fillStyle = 'rgba(40,10,8,.55)'; g.fillRect(W * .22, base - 3 * k, W * .56, 7 * k);   // el borde del suelo
  g.fillStyle = 'rgba(30,8,8,.55)'; g.fillText('A', W / 2 + 10 * k, base + 12 * k);
  g.save(); g.shadowColor = 'rgba(255,170,90,1)'; g.shadowBlur = 46 * k; g.fillStyle = cssc(CREMA); g.fillText('A', W / 2, base); g.shadowBlur = 16 * k; g.fillText('A', W / 2, base); g.restore();
  g.fillStyle = cssc(CREMA); g.fillText('A', W / 2, base);
  g.restore(); T0();
  postFx(t, { tone: [255, 240, 228], vig: .45 });
  if (CANAL.guias) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = 'rgba(80,255,120,.9)'; g.lineWidth = 2; g.setLineDash([10, 8]); g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.stroke(); g.restore(); T0(); }
}
const FILM = {
  DUR: 10, CHAPTERS: [[0, 'Almagre Studios']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"'],
  playLabel: '▶ Ver', events: () => [], beds: () => {},
  load: CANAL.modo === 'banner' ? [['Pintando la calle Almagre…', () => canalPaint()], ['Amueblando las habitaciones y las tiendas…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))]] : [],
  draw(t) { if (CANAL.modo === 'perfil') perfil(t); else banner(t); },
};
bootFilm();
