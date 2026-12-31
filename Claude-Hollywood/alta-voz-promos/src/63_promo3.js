/* =====================================================================
   ALTA VOZ · PROMO 3 · «EL ÚLTIMO CASO» (sufijo P3). Sin destripes. Pasar lista al reparto, como las fichas del expediente de Ramiro:
   cada uno cae sobre la mesa en un compás del tema de Ramiro sinfónico (el de la pelea de la plaza: ♩ = 160, compás 1,5 s), con su
   nombre y un apodo que no cuenta nada.
     0:00  la intro (dos compases): la carpeta cerrada sobre la mesa · «UN CASO MÁS.» · «EL ÚLTIMO.»
     0:03  A (un compás por ficha): Ramiro, Rosa, la Copia, el Barón, el Capitán Niebla, el Dr. Beige, Monsieur Botones, el Rey Artabán
     0:15  A2, el tutti (media ficha por compás): Teo, Pipa, Severino, Lola, Madame Dúplex, el Conde, Lina, Fermín
     0:21  todas las fichas en la mesa: «TODOS.» «POR ÚLTIMA VEZ.»
     0:23  el cartel común con VIERNES · 20:00.
   La música se genera con ramiroSinfonicoAV (alta-voz/src/65_musica.js) sobre una rejilla propia: solo la música, sin los golpes de la pelea.
   ===================================================================== */
const P3 = { A0: 3.0, CP: 1.5, FIN: 22.9, S3: 23.0, DUR: 29.5 };
/* [id, f (cuadro), NOMBRE, apodo] */
const FICHAS_P3 = [
  ['ramiro', { spy: true }, 'RAMIRO LAGOS', 'detective'],
  ['rosa', {}, 'ROSA', 'cocina de Brasa y Bruma'],
  ['copia', {}, 'LA COPIA', 'dice lo que oye'],
  ['secamanos', {}, 'EL BARÓN', 'secador público. Gratis.'],
  ['capitan', {}, 'CAPITÁN NIEBLA', 'oxidado, en el muelle'],
  ['beige', {}, 'DR. BEIGE', 'por orden alfabético'],
  ['botones', {}, 'MONSIEUR BOTONES', 'a su servicio'],
  ['rey', {}, 'REY ARTABÁN', 'Su Majestad. Callado.'],
  ['teo', {}, 'TEO', 'llega tarde'],
  ['pipa', {}, 'PIPA', '¡mañana es viernes!'],
  ['severino', {}, 'SEVERINO', 'doy fe'],
  ['lola', {}, 'LOLA', '¡Holiii, Almagre!'],
  ['duplex', {}, 'MADAME DÚPLEX', 'por las dos caras'],
  ['conde', {}, 'EL CONDE', 'con gas, por supuesto'],
  ['linaI', {}, 'LINA', 'sin azúcar'],
  ['fermin', {}, 'FERMÍN', 'p-para tomar aquí']];
/* cuándo cae cada ficha: las ocho primeras, una por compás desde A0; las demás, cada media negra… cada dos negras desde el compás 8 */
const CAE_P3 = FICHAS_P3.map((F, i) => i < 8 ? P3.A0 + i * P3.CP : P3.A0 + 8 * P3.CP + (i - 8) * P3.CP / 2);
P3.TODOS = P3.A0 + 12 * P3.CP;   /* 21,0: el compás 12, con su plato */
const CW_P3 = 400, CH_P3 = 560;  /* la ficha, en unidades de W/562 */
/* dónde descansa cada ficha en el montón (centro, giro) */
const restoP3 = i => [281 + (hsh(i, 31) - .5) * 40, 540 + (hsh(i, 32) - .5) * 36, (hsh(i, 33) - .5) * .16];
/* dónde va en el tablero final (4 × 4) */
const tableroP3 = i => [281 + ((i % 4) - 1.5) * 134, 545 + (Math.floor(i / 4) - 1.5) * 178, (hsh(i, 34) - .5) * .1];
/* ---------- la mesa: madera oscura, el flexo y la carpeta ---------- */
function mesaP3(t, sx, sy) { const k = kPRM();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(34,22,16)'); g.addColorStop(1, 'rgb(18,12,10)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(sx, sy);
  for (let i = 0; i < 26; i++) { const y = (i / 26) * H + hsh(i, 41) * 30 * k; ctx.strokeStyle = `rgba(${hsh(i, 42) > .5 ? '90,60,40' : '10,6,4'},${.25 + .2 * hsh(i, 43)})`; ctx.lineWidth = (1 + 2 * hsh(i, 44)) * k;
    ctx.beginPath(); ctx.moveTo(-20, y); for (let x = 0; x <= W + 40; x += 40 * k) ctx.lineTo(x, y + Math.sin(x / (90 * k) + i) * 6 * k); ctx.stroke(); }
  /* la carpeta: manila, con su pestaña y el sello */
  ctx.save(); ctx.translate(W / 2, H * .55); ctx.rotate(-.035); const fw = 500 * k, fh = 700 * k;
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-fw / 2 + 10 * k, -fh / 2 + 14 * k, fw, fh);
  ctx.fillStyle = 'rgb(206,170,104)'; ctx.fillRect(-fw / 2 + 30 * k, -fh / 2 - 34 * k, 170 * k, 40 * k); ctx.fillStyle = 'rgb(222,188,120)'; ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
  ctx.strokeStyle = 'rgba(120,86,40,.5)'; ctx.lineWidth = 2 * k; ctx.strokeRect(-fw / 2 + 14 * k, -fh / 2 + 14 * k, fw - 28 * k, fh - 28 * k);
  ctx.fillStyle = 'rgb(70,48,24)'; ctx.font = `700 ${22 * k}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('R. LAGOS', -fw / 2 + 44 * k, -fh / 2 - 13 * k);
  ctx.textAlign = 'center'; ctx.font = `700 ${30 * k}px "Space Mono", monospace`; ctx.fillText('EXPEDIENTE', 0, -fh * .3); ctx.font = `${20 * k}px "Space Mono", monospace`; ctx.fillText('ALMAGRE · REPARTO COMPLETO', 0, -fh * .3 + 40 * k);
  ctx.save(); ctx.translate(0, fh * .12); ctx.rotate(-.18); ctx.strokeStyle = 'rgba(190,40,40,.85)'; ctx.lineWidth = 6 * k; ctx.strokeRect(-170 * k, -46 * k, 340 * k, 92 * k);
  ctx.fillStyle = 'rgba(190,40,40,.85)'; ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ÚLTIMO CASO', 0, 6 * k); ctx.restore();
  ctx.restore();
  ctx.restore(); T0();
  /* el flexo: un charco de luz cálida arriba a la izquierda, que respira un poco */
  haloPRM(W * .3, H * .3, H * .75, '255,200,120', .16 + .02 * Math.sin(t * 1.3)); }
/* ---------- una ficha: x, y (centro, unidades) · s (escala) · r (giro) · a · t (para pestañear) ---------- */
function fichaP3(i, x, y, s, r, a, t, sx = 0, sy = 0) { if (a <= 0) return; const k = kPRM(), [id, f, nom, apodo] = FICHAS_P3[i], w = CW_P3 * k, h = CH_P3 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(x * k + sx, y * W / 562 + sy); ctx.rotate(r); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(-w / 2 + 8 * k, -h / 2 + 12 * k, w, h);
  ctx.fillStyle = 'rgb(246,240,222)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  /* las rayas de la ficha: la roja de arriba y las azules */
  ctx.fillStyle = 'rgb(206,58,62)'; ctx.fillRect(-w / 2, -h / 2 + 46 * k, w, 3 * k); ctx.fillStyle = 'rgba(90,130,200,.45)'; for (let j = 0; j < 4; j++) ctx.fillRect(-w / 2, h / 2 - (40 + j * 40) * k, w, 2 * k);
  ctx.fillStyle = 'rgb(70,64,70)'; ctx.font = `700 ${17 * k}px "Space Mono", monospace`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(`FICHA Nº ${String(i + 1).padStart(2, '0')}`, -w / 2 + 18 * k, -h / 2 + 25 * k);
  ctx.textAlign = 'right'; ctx.fillText('ALTA VOZ', w / 2 - 18 * k, -h / 2 + 25 * k);
  /* el retrato: el sprite del elenco, a píxel entero, sobre un recuadro gris (la foto) */
  const bx = -w / 2 + 30 * k, by = -h / 2 + 64 * k, bw = w - 60 * k, bh = 300 * k;
  ctx.fillStyle = 'rgb(188,194,200)'; ctx.fillRect(bx, by, bw, bh); const gg = ctx.createRadialGradient(0, by + bh * .45, 0, 0, by + bh * .45, bw * .7); gg.addColorStop(0, 'rgba(255,255,255,.55)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(bx, by, bw, bh);
  if (ELENCO[id]) { const c = elencoCanvas(id, { ...f, blink: blinkAt(t, i * 3 + 1) }), B = cajaTP(c), cw = B.r - B.l + 1, ch = c.height - B.top, cell = Math.max(1, Math.floor(Math.min((bw * .82) / cw, (bh * .86) / ch)));
    ctx.imageSmoothingEnabled = false; ctx.drawImage(c, B.l, B.top, cw, ch, Math.round(-cw * cell / 2), Math.round(by + bh - 8 * k - ch * cell), cw * cell, ch * cell); ctx.imageSmoothingEnabled = true; }
  ctx.strokeStyle = 'rgba(40,36,40,.35)'; ctx.lineWidth = 2 * k; ctx.strokeRect(bx, by, bw, bh);
  /* un clip */
  ctx.strokeStyle = 'rgb(170,176,186)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.roundRect(-13 * k, -h / 2 - 16 * k, 26 * k, 82 * k, 13 * k); ctx.stroke();
  /* el nombre, a máquina, y el apodo, a mano */
  ctx.textAlign = 'center'; ctx.fillStyle = 'rgb(24,22,30)'; let px = 40; ctx.font = `700 ${px * k}px "Space Mono", monospace`; while (ctx.measureText(nom).width > w - 40 * k && px > 18) { px -= 2; ctx.font = `700 ${px * k}px "Space Mono", monospace`; }
  ctx.fillText(nom, 0, by + bh + 46 * k);
  ctx.fillStyle = 'rgb(30,52,140)'; ctx.font = `700 ${40 * k}px "Caveat", cursive`; ctx.fillText(apodo, 0, by + bh + 112 * k);
  ctx.restore(); T0(); }
/* el estado de la mesa en t: el montón (con la que cae) o el tablero */
function fichasP3(t) { const k = kPRM(); let sx = 0, sy = 0;
  /* el golpe de cada ficha al caer: la mesa tiembla un instante */
  for (const tb of CAE_P3) { const u = t - tb; if (u >= 0 && u < .16) { const e = 1 - u / .16; sx += Math.sin(u * 90) * 5 * k * e; sy += Math.cos(u * 70) * 7 * k * e; } }
  mesaP3(t, sx, sy);
  const tab = sm(clamp((t - (P3.TODOS - .2)) / .45));
  if (tab <= 0) { const n = CAE_P3.filter(tb => t >= tb - .16).length;
    for (let i = Math.max(0, n - 4); i < n; i++) { const [x, y, r] = restoP3(i), u = clamp((t - (CAE_P3[i] - .16)) / .16), e = u * u;
      fichaP3(i, x, lerp(y - 760, y, e), lerp(1.25, 1, e), lerp(r + .3, r, e), 1, t, sx, sy); } }
  else FICHAS_P3.forEach((F, i) => { const d = clamp((tab * 1.4 - i * .025)), [x0, y0, r0] = restoP3(i), [x1, y1, r1] = tableroP3(i), e = sm(d); fichaP3(i, lerp(x0, x1, e), lerp(y0, y1, e), lerp(1, .31, e), lerp(r0, r1, e), 1, t); });
  return [sx, sy]; }
PROMOS[3] = {
  DUR: P3.DUR, vol: 1,
  segs: [{ s0: 0, s1: P3.A0, nombre: 'Un caso más', draw: (u, t) => { fichasP3(t); if (u < .08) fadeTo('#000', 0); } },
    { s0: P3.A0, s1: P3.TODOS, nombre: 'El reparto', draw: (u, t) => fichasP3(t) },
    { s0: P3.TODOS, s1: P3.S3, nombre: 'Todos', draw: (u, t) => { fichasP3(t); fadeTo('#000', seg(t, P3.S3 - .25, P3.S3)); } },
    { s0: P3.S3, s1: P3.DUR, nombre: 'Viernes · 20:00', draw: u => cartelPRM(u, { fecha: 'VIERNES · 20:00', dur: P3.DUR - P3.S3 }) }],
  encima: (t, S) => { const k = kPRM();
    if (t < P3.A0 + .1) { const sal = clamp((P3.A0 + .1 - t) / .2); rotuloPRM('UN CASO MÁS.', H * .16, 92, '255,250,240', sal, { borde: 14 }); rotuloPRM('EL ÚLTIMO.', H * .16 + 96 * k, 92, '255,214,96', Math.min(sal, clamp((t - P3.A0 + 1.5) / .15)), { borde: 14, brillo: 'rgba(255,190,60,.5)' }); }
    if (t >= P3.A0 && t < P3.TODOS) rotuloPRM('EL ÚLTIMO CASO', H * .085, 64, '255,236,200', clamp((t - P3.A0) / .2), { borde: 11 });
    if (t >= P3.TODOS && t < P3.S3) { rotuloPRM('TODOS.', H * .075, 80, '255,250,240', clamp((t - P3.TODOS) / .15), { borde: 13 }); rotuloPRM('POR ÚLTIMA VEZ.', H * .95, 70, '255,214,96', clamp((t - P3.TODOS - .75) / .15), { borde: 12, brillo: 'rgba(255,190,60,.5)' }); } },
  son: E => {
    /* el tema de Ramiro sinfónico, en su rejilla: intro (compases −2 y −1), A (0–7) y el tutti (8–12); se corta en seco en FIN */
    const M = [], X = { accion: { a0: P3.A0, q: .375, compas: P3.CP }, paradas: [], golpes: [], golpesK: [], carmen: -50, chof: -49 };
    ramiroSinfonicoAV(M, X); for (const [t, f] of M) if (t >= 0 && t < P3.FIN) E.push([t, f]);
    /* cada ficha: el golpe de cartulina en la mesa */
    CAE_P3.forEach((tb, i) => { const v = i < 8 ? 1 : .7; E.push([tb, a => { noiseHit(a, .05, { type: 'bandpass', f: 1500 + 300 * hsh(i, 5), q: .9, vol: .11 * v }); thump(a, .22 * v, 120); noiseHit(a + .01, .12, { type: 'lowpass', f: 700, vol: .08 * v, brown: true }); }]);
      E.push([tb - .14, a => noiseHit(a, .14, { type: 'bandpass', f: 900, f2: 3000, q: .7, vol: .03 * v, atk: .1 })]); });
    /* todas al tablero: un soplo de papeles */
    E.push([P3.TODOS - .2, a => noiseHit(a, .5, { type: 'bandpass', f: 2600, f2: 1200, q: .6, vol: .06, atk: .05 })]);
    sonCartelPRM(E, P3.S3, P3.DUR - P3.S3); },
  lechos: t => t < P3.S3 ? null : GOLPE_PRM() + (t - P3.S3 - .35),
};
