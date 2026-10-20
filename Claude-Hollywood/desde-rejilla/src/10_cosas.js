/* =====================================================================
   DESDE REJILLA CON AMOR · UTILERÍA
   El avión de papel rosa y la carta de Lina, el espejo de bolsillo, la goma de borrar copias, la copiadora de juguete,
   el paraguas rosa, Ramiro dentro de su caja de becario, Ramiro Copia (gris, con rayas de tóner), la caja ARCHIVO,
   la Junta en sombra y las tormentas de folios (blancos en la copistería, de colores sobre Rejilla).
   ===================================================================== */
const DRX = {};
Object.assign(ALTO, { duplex: 96, lina: 56, ramiro: 46, rosa: 96, tetera: 67, becario: 56 });
const SPY = { spy: true, feet: true };
/* ---------- Ramiro Copia: el sprite de Ramiro pasado a gris, con contraste duro y rayas de tóner (una vez, en caché) ---------- */
const COPIA_CACHE = new Map();
function copiaCanvas(f = {}, fade = 0) {
  const key = JSON.stringify(f) + '|' + Math.round(fade * 8); let c = COPIA_CACHE.get(key); if (c) return c;
  const src = elencoCanvas('ramiro', { ...SPY, ...f }), w = src.width, h = src.height; c = mk(w, h); const g = c.getContext('2d'); g.drawImage(src, 0, 0);
  const im = g.getImageData(0, 0, w, h), d = im.data, fd = Math.round(fade * 8) / 8;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4; if (!d[k + 3]) continue; let l = d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11; l = l < 90 ? l * .7 : Math.min(235, 60 + l * .85); if (y % 4 === 2) l *= .82; if ((x * 7 + y * 3) % 11 === 0) l = Math.min(250, l + 30);
    l = lerp(l, 250, fd); d[k] = d[k + 1] = d[k + 2] = l; }
  g.putImageData(im, 0, 0); c.foot = src.foot; COPIA_CACHE.set(key, c); return c;
}
/* dibuja a Ramiro Copia en el mundo (como pxDraw) */
function copiaDraw(f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const c = copiaCanvas(f, o.fade ?? 0), cell = pxCell('ramiro', z, o.k), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, o); }
function copiaActor(put_, f, x, y, z, o = {}) { put_(z - .3, () => { if (o.shadow !== false) pxShadow('ramiro', x, z, y); copiaDraw(f, x, y, z, o); posMark('copia', x, y, z, 46); }); }
/* el folio en blanco en que se convierte la copia */
function folioSuelo(x, z, a = 1) { const P = poly3([[x - 22, -.6, z - 15], [x + 22, -.6, z - 15], [x + 24, -.6, z + 15], [x - 20, -.6, z + 15]]); if (P) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(248,248,244)'; ctx.fill(P); ctx.restore(); } }
/* ---------- Ramiro disfrazado: la caja de becario con el pico y la fedora asomando por arriba ---------- */
function ramiroCaja(put_, t, x, y, z, o = {}) {
  put_(z - .3, () => { pxShadow('becario', x, z, y); const peek = o.peek ?? 1;
    if (peek > 0) { const c = elencoCanvas('ramiro', { ...SPY, shades: o.shades !== false, quack: o.quack, blink: o.blink }), cell = pxCell('ramiro', z), [fx, fy] = pxFoot(x + 4, y + 40 + peek * 8, z); pxBlit(c, fx, fy, cell, { crop: 13, flip: o.flip }); }
    pxDraw('becario', { blink: true, ...(o.walk ? walk(t, .3) : {}) }, x, y, z, { flip: o.flip });
    /* las solapas abiertas */ const s = PS(z), a = PJ(x - 22, -y - 48, z), b = PJ(x + 22, -y - 48, z); ctx.fillStyle = 'rgb(166,120,70)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] - 10 * s, a[1] - 9 * s); ctx.lineTo(a[0] + 10 * s, a[1] - 9 * s); ctx.lineTo(a[0] + 14 * s, a[1]); ctx.fill(); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] + 10 * s, b[1] - 9 * s); ctx.lineTo(b[0] - 10 * s, b[1] - 9 * s); ctx.lineTo(b[0] - 14 * s, b[1]); ctx.fill();
    posMark('ramiro', x, y, z, 50); });
}
/* la caja cerrada con el sello ARCHIVO (Ramiro dentro; o.shake = tiembla) */
function cajaArchivo(t, x, y, z, o = {}) { const sh = (o.shake ?? 0) * Math.sin(t * 40) * 2, s = PS(z); box3({ x0: x - 30 + sh, x1: x + 30 + sh, y0: -y - 52, y1: -y, z0: z - 26, z1: z + 26 }, { front: [196, 150, 96], top: [214, 172, 116], left: [160, 118, 72], right: [160, 118, 72] });
  const p = PJ(x + sh, -y - 26, z - 27); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.1); ctx.strokeStyle = 'rgb(200,40,46)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeRect(-22 * s, -8 * s, 44 * s, 16 * s); ctx.fillStyle = 'rgb(200,40,46)'; ctx.font = `${Math.max(4, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ARCHIVO', 0, 1 * s); ctx.restore();
  const q = PJ(x + sh, -y - 52, z - 26), r = PJ(x + sh, -y - 52, z + 26); ctx.strokeStyle = 'rgba(230,214,170,.9)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); }
/* ---------- el avión de papel (rosa, de Lina; blanco con caritas, de los becarios) ---------- */
function avionPapel(x, y, z, rot = 0, col = [250, 170, 200], k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(18 * s, 0); ctx.lineTo(-14 * s, -9 * s); ctx.lineTo(-8 * s, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = cssc(shc(col, -.2)); ctx.beginPath(); ctx.moveTo(18 * s, 0); ctx.lineTo(-14 * s, 6 * s); ctx.lineTo(-8 * s, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = cssc(shc(col, -.4)); ctx.lineWidth = Math.max(.5, .8 * s); ctx.beginPath(); ctx.moveTo(18 * s, 0); ctx.lineTo(-8 * s, 0); ctx.stroke(); ctx.restore(); }
/* la trayectoria del avión: de (x0, y0, z0) a (x1, y1, z1) con un rizo suave; devuelve [x, y, z, rot] */
function avionVuelo(u, A, B) { const x = lerp(A[0], B[0], u), z = lerp(A[2], B[2], u), y = lerp(A[1], B[1], u) + Math.sin(u * PI) * 40 + Math.sin(u * 9) * 6, rot = Math.atan2(-(Math.cos(u * PI) * 40 * PI + Math.cos(u * 9) * 54 + (B[1] - A[1])), (B[0] - A[0]) || 1) * .25 + (B[0] < A[0] ? PI : 0); return [x, y, z, rot]; }
/* ---------- el espejo de bolsillo, la goma de borrar copias y la copiadora de juguete ---------- */
function espejo(t, x, y, z, k = 1, shine = 0) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(200,170,90)'; ctx.beginPath(); ctx.arc(p[0], p[1], 10 * s, 0, TAU); ctx.fill(); const g = ctx.createLinearGradient(p[0] - 8 * s, p[1] - 8 * s, p[0] + 8 * s, p[1] + 8 * s); g.addColorStop(0, 'rgb(230,244,255)'); g.addColorStop(.5, 'rgb(150,180,210)'); g.addColorStop(1, 'rgb(220,236,250)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 8 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p[0] - 4 * s, p[1] - 5 * s, 2 * s, 6 * s); if (shine > .02) { LGT(p[0], p[1], 70 * s, '220,240,255', .35 * shine); LGF(p[0], p[1], 10 * s, '255,255,255', .5 * shine); } }
function goma(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(246,150,170)'; ctx.fillRect(p[0] - 9 * s, p[1] - 6 * s, 18 * s, 6 * s); ctx.fillStyle = 'rgb(80,120,200)'; ctx.fillRect(p[0] - 9 * s, p[1] - 12 * s, 18 * s, 6 * s); ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.max(3, 3.4 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.G.U.A.', p[0], p[1] - 9 * s); }
function copiadoraJuguete(t, x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), j = o.jam ?? 0, sh = j > 0 && j < 1 ? Math.sin(t * 50) * 1.5 * s : 0;
  ctx.fillStyle = 'rgb(220,220,216)'; ctx.fillRect(p[0] - 16 * s + sh, p[1] - 14 * s, 32 * s, 14 * s); ctx.fillStyle = 'rgb(70,76,86)'; ctx.fillRect(p[0] - 16 * s + sh, p[1] - 17 * s, 32 * s, 3 * s); ctx.fillStyle = j >= 1 ? 'rgb(220,50,60)' : 'rgb(120,220,150)'; ctx.fillRect(p[0] + 9 * s + sh, p[1] - 11 * s, 4 * s, 3 * s);
  if (o.scan) { ctx.fillStyle = 'rgba(150,240,255,.9)'; ctx.fillRect(p[0] - 16 * s, p[1] - 17 * s + ((t * 3) % 1) * 3 * s, 32 * s, 1.2 * s); LGF(p[0], p[1] - 16 * s, 30 * s, '150,240,255', .6); }
  /* los folios que van saliendo: cada vez más (la copia de la copia de la copia) */
  const n = Math.floor(clamp(j) * 9); for (let i = 0; i < n; i++) { const a = -2.2 + hsh(i, 3) * 1.4, r = (10 + i * 2.4) * s; ctx.save(); ctx.translate(p[0] - 18 * s + Math.cos(a) * r * .3, p[1] - 8 * s + Math.sin(a) * r * .6); ctx.rotate(hsh(i, 5) * 2 - 1); ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(-4 * s, -3 * s, 8 * s, 6 * s); ctx.restore(); }
  if (j >= 1) for (let i = 0; i < 4; i++) { const u = ((t * .7 + i / 4) % 1), q = PJ(x + Math.sin(u * 7 + i) * 6, -y - 18 - u * 40, z); ctx.fillStyle = `rgba(110,110,116,${.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (3 + u * 8) * s, 0, TAU); ctx.fill(); } }
/* el paraguas rosa de Lina (abierto sobre ella) */
function paraguas(x, y, z, col = [246, 120, 170]) { const top = PJ(x, -y - 92, z), s = PS(z), base = PJ(x, -y - 40, z); ctx.strokeStyle = 'rgb(60,50,56)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(top[0] - 48 * s, top[1] + 16 * s); ctx.quadraticCurveTo(top[0], top[1] - 22 * s, top[0] + 48 * s, top[1] + 16 * s); for (let k = 3; k >= 0; k--) ctx.quadraticCurveTo(top[0] - 48 * s + (k + .5) * 24 * s, top[1] + 10 * s, top[0] - 48 * s + k * 24 * s, top[1] + 16 * s); ctx.fill();
  ctx.fillStyle = cssc(shc(col, -.25)); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(top[0], top[1] - 4 * s); ctx.lineTo(top[0] - 48 * s + k * 24 * s + 4 * s, top[1] + 15 * s); ctx.lineTo(top[0] - 48 * s + k * 24 * s + 8 * s, top[1] + 15 * s); ctx.fill(); } }
/* ---------- la Junta: tres archivadores en sombra, con ojos que brillan ---------- */
function juntaSil(x, y, z, k = 1, eyes = 1) { const c = silCanvas('beige', {}, 'rgb(22,22,30)'), cell = pxCell('beige', z, k), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, {}); if (eyes > .02) { const s = PS(z) * k; for (const dx of [-12, 12]) { const p = PJ(x + dx * k, -y - 96 * k, z); ctx.fillStyle = `rgba(255,236,170,${eyes})`; ctx.fillRect(p[0] - 3 * s, p[1] - 1.5 * s, 6 * s, 3 * s); LGF(p[0], p[1], 14 * s, '255,230,160', .5 * eyes); } } }
/* ---------- tormentas de folios (en pantalla; función de t): o.col = de colores ---------- */
const FOLIO_COL = [[250, 250, 246], [236, 110, 150], [250, 200, 70], [90, 180, 220], [120, 200, 110], [200, 120, 230], [250, 140, 60]];
function folios(t, t0, o = {}) { const a0 = t - t0; if (a0 < 0) return; const k = H / 1000, n = o.n ?? 60, dur = o.dur ?? 6; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const st = hsh(i, 1) * (o.spread ?? 1.5), a = a0 - st; if (a < 0 || a > dur) continue; const burst = o.burst;
    let x, y; if (burst) { const ang = hsh(i, 2) * TAU, sp = (300 + hsh(i, 3) * 700) * k; x = burst[0] * W + Math.cos(ang) * sp * Math.min(a, 1.2) + Math.sin(a * 2 + i) * 20 * k; y = burst[1] * H + Math.sin(ang) * sp * Math.min(a, 1.2) * .6 + a * a * 60 * k; }
    else { x = hsh(i, 2) * W + Math.sin(a * 1.6 + i) * 60 * k; y = -40 * k + a * (90 + hsh(i, 3) * 80) * k; }
    if (y > H + 40 * k) continue; const col = o.col ? FOLIO_COL[1 + i % 6] : FOLIO_COL[0], w = (18 + hsh(i, 4) * 10) * k, sq = Math.cos(a * (3 + hsh(i, 5) * 3) + i);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a * (1 + hsh(i, 6)) + i); ctx.scale(1, sq); ctx.fillStyle = cssc(col, o.a ?? 1); ctx.fillRect(-w / 2, -w * .7, w, w * 1.4); ctx.fillStyle = cssc(shc(col, -.15), (o.a ?? 1) * .6); ctx.fillRect(-w / 2 + 2 * k, -w * .4, w - 4 * k, 1.5 * k); ctx.restore(); }
  ctx.restore(); T0(); }
/* ---------- la carta de Lina (inserto) ---------- */
function cartaLina(t, t0, t1) {
  insFondo([46, 70, 76]); const k = insK(), u = t - t0, w = 860 * k, h = 600 * k, rot = .02;
  insPapel(W / 2 - w / 2, H / 2 - h / 2, w, h, rot, [252, 236, 240], { lines: true });
  insLetra([['A la Agencia del Agua:', -380, -220, 40]], clamp(u / 1), rot, W / 2, H / 2, 'rgb(200,70,120)', '700 %px "Caveat", cursive');
  insLetra([['Madame Dúplex va a fotocopiar Almagre', -380, -140, 38], ['el lunes al amanecer. En gris.', -380, -84, 38], ['Necesito ayuda. Sonreír aquí es delito.', -380, -28, 38]], clamp((u - .8) / 2.6), rot, W / 2, H / 2, 'rgb(60,50,70)', '700 %px "Caveat", cursive');
  insLetra([['Desde Rejilla, con amor,', -120, 80, 42], ['Lina (becaria 47)', -40, 140, 40]], clamp((u - 3.6) / 1.4), rot, W / 2, H / 2, 'rgb(200,70,120)', '700 %px "Caveat", cursive');
  if (u > 5.0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2 + 300 * k, H / 2 + 120 * k); ctx.rotate(rot); ctx.globalAlpha = clamp((u - 5) / .3); ctx.fillStyle = 'rgb(236,90,130)'; ctx.beginPath(); ctx.moveTo(0, 26 * k); ctx.bezierCurveTo(-40 * k, -4 * k, -24 * k, -34 * k, 0, -14 * k); ctx.bezierCurveTo(24 * k, -34 * k, 40 * k, -4 * k, 0, 26 * k); ctx.fill(); ctx.restore(); T0(); }
  fadeTo('#000', 1 - seg(t, t0, t0 + .25)); if (t > t1 - .3) fadeTo('#000', seg(t, t1 - .3, t1));
}
/* ---------- dos «personajes» de diálogo: la Junta (un archivador en sombra) y Ramiro Copia (Ramiro con la paleta gris) ---------- */
ELENCO.junta = { nombre: 'La Junta de Sinergia', rol: 'Tres archivadores en sombra', pelicula: 'Desde Rejilla con amor', voz: { base: 98, paso: 1.01, onda: 'sawtooth' }, cell: ELENCO.beige.cell, foot: ELENCO.beige.foot, faceRect: ELENCO.beige.faceRect,
  pal: { K: [10, 10, 14], D: [30, 30, 40], Y: [255, 230, 160] },
  frame(o = {}) { const g = ELENCO.beige.frame({}); return g.map(r => r.map(c => c === '.' ? '.' : c === 'K' ? 'K' : 'D')); } };
ELENCO.copia = { ...ELENCO.ramiro, nombre: 'Ramiro Copia', rol: 'Fotocopia de Ramiro Lagos (gris, con rayas de tóner)', pelicula: 'Desde Rejilla con amor', voz: { base: 170, paso: 1.0, onda: 'square' },
  pal: Object.fromEntries(Object.entries(ELENCO.ramiro.pal).map(([k, c]) => { const l = c[0] * .3 + c[1] * .59 + c[2] * .11, v = l < 90 ? l * .7 : Math.min(235, 60 + l * .85); return [k, [v, v, v]]; })) };
/* ---------- la ventanilla del 7 de noche, con Ramiro (en su caja) asomado ---------- */
function busVentanaDR(t, o = {}) {
  carretera(t, 0, { speed: 1.1, rain: true });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(70,80,140)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const k = H / 1000, cell = Math.max(2, Math.round(H / 190)), bx = W * .5 - 520 * k, by = H * .74, S = SSX.busR, sc = k * .95, b = Math.abs(Math.sin(t * 7)) * 2 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(S.c, bx + S.box[0] * sc, by + S.box[1] * sc - b, (S.box[2] - S.box[0]) * sc, (S.box[3] - S.box[1]) * sc);
  for (const wx of S.wx) { const cx = bx + wx * sc, cy = by - S.wr * sc, R = S.wr * sc; ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,154,162)'; ctx.beginPath(); ctx.arc(cx, cy, R * .55, 0, TAU); ctx.fill(); }
  /* faros y luz de dentro */
  const fx = bx + S.L * sc, fy = by - 103 * sc; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(fx, 0, fx + 420 * k, 0); g.addColorStop(0, 'rgba(255,240,200,.45)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(fx, fy - 4 * k); ctx.lineTo(fx + 420 * k, fy - 60 * k); ctx.lineTo(fx + 420 * k, fy + 90 * k); ctx.lineTo(fx, fy + 4 * k); ctx.closePath(); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  const wx0 = bx + (S.L - 60 - 2 * 125 - 110) * sc, wy1 = by - 190 * sc - b, wy0 = by - 270 * sc - b; ctx.beginPath(); ctx.rect(wx0, wy0, 110 * sc, wy1 - wy0); ctx.clip(); ctx.fillStyle = 'rgba(255,220,160,.5)'; ctx.fillRect(wx0, wy0, 110 * sc, wy1 - wy0);
  ctx.imageSmoothingEnabled = false; const c = elencoCanvas('ramiro', { ...SPY, shades: true, blink: o.blink }), rows = 12; ctx.drawImage(c, 0, 0, c.width, rows, wx0 + 55 * sc - c.width * cell / 2, wy1 - 4 * cell - rows * cell, c.width * cell, rows * cell);
  ctx.fillStyle = 'rgb(196,150,96)'; ctx.fillRect(wx0, wy1 - 5 * cell, 110 * sc, 5 * cell); ctx.fillStyle = 'rgb(166,120,70)'; ctx.fillRect(wx0, wy1 - 5 * cell, 110 * sc, cell); ctx.fillStyle = 'rgba(200,214,236,.25)'; ctx.fillRect(wx0, wy0, 110 * sc, wy1 - wy0); ctx.restore(); T0();
  rainScreen(t, .8); POS.ramiro = wy0;
}
/* ---------- el ascensor por dentro (inserto): acero, la pantalla de plantas, Lina y Ramiro (en su caja) ---------- */
function ascensorDR(t, t0, t1, o = {}) {
  const k = insK(), u = t - t0; fill('#1a1c22'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgb(120,124,132)'); g.addColorStop(.5, 'rgb(176,180,188)'); g.addColorStop(1, 'rgb(110,114,122)'); ctx.fillStyle = g; ctx.fillRect(W * .2, 0, W * .6, H);
  ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let x = W * .2; x < W * .8; x += 60 * k) ctx.fillRect(x, 0, 2 * k, H); ctx.fillStyle = 'rgb(70,72,80)'; ctx.fillRect(W * .2, H * .86, W * .6, H * .14);
  /* la pantalla de plantas */ const fl = Math.min(50, Math.floor(u / (t1 - t0 - 1) * 50)); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(W / 2 - 70 * k, 40 * k, 140 * k, 70 * k); ctx.fillStyle = 'rgb(255,180,60)'; ctx.font = `700 ${46 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(fl), W / 2, 76 * k); ctx.fillText('▲', W / 2 + 100 * k, 76 * k);
  ctx.restore(); T0();
  const cell = Math.max(2, Math.round(H / 120)), base = H * .9, sw = Math.sin(u * 1.4) * 2 * k;
  const r = elencoCanvas('ramiro', { ...SPY, shades: true, quack: o.quack }), b = elencoCanvas('becario', { blink: true }), l = elencoCanvas('lina', { happy: o.happy, blink: blinkAt(t, 47), wide: o.wide });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(r, 0, 0, r.width, 13, W * .4 - r.width * cell / 2 + 4 * cell, base - b.height * cell - 6 * cell + sw, r.width * cell, 13 * cell);
  ctx.drawImage(b, W * .4 - b.width * cell / 2, base - b.height * cell, b.width * cell, b.height * cell); ctx.drawImage(l, W * .6 - l.width * cell / 2, base - l.height * cell, l.width * cell, l.height * cell);
  ctx.restore(); T0(); POS.ramiro = H * .5; POS.lina = H * .5;
}
