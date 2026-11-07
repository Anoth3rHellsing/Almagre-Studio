/* =====================================================================
   GOTEA OTRO DÍA · LAS COSAS DE LA PELÍCULA (sufijo GO)
   · la prensa de Cícero (LOTE 47) en la copistería de Sinergia, a escala k, con su lona;
   · el quiosco con dos pilas iguales (la de verdad, crema; la falsa, más blanca) y los titulares colgados;
   · los cubos de cinc de las goteras de A.L.M.A. (la gota cae y hace su onda) y la Gota espía con auriculares;
   · la furgoneta y el coche de «Headline & Cover»; las onomatopeyas de la pelea.
   ===================================================================== */
const GOX = {};
/* la prensa de husillo a escala (x, z: centro de la mesa; k: tamaño; press: platina abajo; lona: 0 destapada … 1 tapada).
   Acabado (pasada de calidad, noviembre de 2026; la firma y las medidas no cambian): roble viejo pintado veta a veta (texturas de la carga,
   prensaGOPaint), con las esquinas gastadas y oscuras; escuadras y pernos de hierro en cada unión, la rosca del husillo, la platina de
   acero con su brillo, la barra con sus bolas y la sombra de la prensa en el suelo */
function prensaGOPaint() { const veta = (w, h, vert, seed, c) => { const T = tex(w, h, 1.6), g = T.g, r = mulberry32(seed);
    if (vert) { g.save(); g.translate(w, 0); g.rotate(PI / 2); woodGrain(g, 0, 0, h, w, c, r, { gap: 1.6, nk: 2, fq: .03 }); g.restore(); } else woodGrain(g, 0, 0, w, h, c, r, { gap: 1.6, nk: 3, fq: .02 });
    for (let i = 0; i < w * h / 40; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,24,14' : '230,200,160'},${r() * .12})`; g.fillRect(r() * w, r() * h, .8, .8); }
    return texDesgaste(T, { ao: vert ? [3, 6, 2, 2] : [2, 3, 6, 6], aoA: .45, manchas: 2, manchaR: Math.min(w, h) * .6, seed: seed + 1 }); };
  GOX.pata = veta(20, 90, true, 811, [110, 70, 40]); GOX.col = veta(40, 260, true, 812, [128, 82, 46]); GOX.canto = veta(360, 16, false, 813, [136, 88, 50]);
  GOX.tablero = (() => { const T = tex(360, 140, 1.4), g = T.g, r = mulberry32(814); for (let y = 0; y < 140; y += 35) { woodGrain(g, 0, y, 360, 35, shc([150, 100, 60], (r() - .5) * .12), r, { gap: 1.6, nk: 2 }); g.fillStyle = 'rgba(40,22,14,.55)'; g.fillRect(0, y, 360, .9); }
    for (let i = 0; i < 4; i++) { const x = 60 + r() * 240, y = 30 + r() * 80, rr = 10 + r() * 20, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,24,40,.35)'); gr.addColorStop(1, 'rgba(30,24,40,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }   // manchas de tinta
    return texDesgaste(T, { ao: [4, 4, 6, 6], aoA: .4, rozaduras: { y: 40, h: 60, n: 40 }, seed: 815 }); })(); }
LOAD_MO.push(['Desempolvando la prensa del lote 47…', () => prensaGOPaint()]);
function prensaKGO(t, x, z, k = .6, o = {}) { const X = d => x + d * k, Y = d => d * k, wood = [128, 82, 46], woodD = [92, 58, 32], top = [150, 100, 60], w = 180, d = 70, press = clamp(o.press ?? 0), tx = q => GOX[q] || wood, hierro = [52, 50, 54];
  /* la sombra de la prensa en el suelo */ sombraContacto(X(-w), X(w), z - d * k, z + d * k, { r: 30 * k, a: .5 });
  for (const [dx, dz] of [[-w + 10, -d + 10], [w - 30, -d + 10], [-w + 10, d - 30], [w - 30, d - 30]]) { sombraContacto(X(dx), X(dx + 20), z + dz * k, z + (dz + 20) * k, { r: 6 * k, a: .45 }); box3({ x0: X(dx), x1: X(dx + 20), y0: Y(-90), y1: 0, z0: z + dz * k, z1: z + (dz + 20) * k }, { front: tx('pata'), left: woodD, right: woodD }); }
  box3({ x0: X(-w), x1: X(w), y0: Y(-100), y1: Y(-84), z0: z - d * k, z1: z + d * k }, { front: tx('canto'), top: tx('tablero'), left: woodD, right: woodD });
  /* la sombra de los pies de la prensa sobre la mesa */ if (CAM.y < Y(-100)) for (const dx of [-w + 20, w - 60]) sombraContacto(X(dx), X(dx + 40), z - 24 * k, z + 24 * k, { y: Y(-100), r: 8 * k, a: .4 });
  for (const dx of [-w + 20, w - 60]) box3({ x0: X(dx), x1: X(dx + 40), y0: Y(-360), y1: Y(-100), z0: z - 24 * k, z1: z + 24 * k }, { front: tx('col'), left: woodD, right: woodD });
  box3({ x0: X(-w), x1: X(w), y0: Y(-400), y1: Y(-360), z0: z - 30 * k, z1: z + 30 * k }, { front: IMX.vinos ? (() => vplane(IMX.vinos, [X(-w), z - 30 * k], [X(w), z - 30 * k], Y(-400), Y(-360))) : wood, bottom: woodD, top });
  /* las escuadras de hierro de cada unión, con sus pernos */ { const F = z - 24 * k - .4, s = PS(F); if (F - CAM.z > 20) for (const dx of [-w + 20, w - 60]) for (const [yy, dir] of [[-360, 1], [-100, -1]]) { const a = PJ(X(dx) - 2 * k, Y(yy), F), b = PJ(X(dx + 40) + 2 * k, Y(yy + dir * 26), F);
      ctx.fillStyle = cssc(hierro); ctx.fillRect(a[0], Math.min(a[1], b[1]), b[0] - a[0], Math.abs(b[1] - a[1])); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(a[0], Math.min(a[1], b[1]), b[0] - a[0], 1.2 * s * k);
      ctx.fillStyle = 'rgb(120,116,110)'; for (const u of [.25, .75]) { const p = PJ(X(dx + 40 * u), Y(yy + dir * 13), F - .2); ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(.6 / U, 3 * k * s), 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(140,70,36,.35)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .6, Math.max(a[1], b[1]), 2 * s * k, 10 * s * k); } }
  /* el husillo, con su rosca */ const py = Y(lerp(-200, -118, press)); cil3([x, Y(-360), z], [x, py - 14 * k, z], 11 * k, [170, 140, 90], { shine: 1 });
  { const s = PS(z), r = 11 * k * s; ctx.strokeStyle = 'rgba(70,52,30,.55)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * k * s); ctx.beginPath(); for (let yy = Y(-356); yy < py - 18 * k; yy += 9 * k) { const p = PJ(x, yy, z - 11 * k); ctx.moveTo(p[0] - r, p[1]); ctx.lineTo(p[0] + r, p[1] + 3 * k * s); } ctx.stroke();
    const n = PJ(x, Y(-360), z - 12 * k); ctx.fillStyle = cssc(hierro); ctx.fillRect(n[0] - r * 1.8, n[1], r * 3.6, 10 * k * s); }
  box3({ x0: X(-110), x1: X(110), y0: py - 14 * k, y1: py, z0: z - 60 * k, z1: z + 60 * k }, { front: [86, 84, 86], top: [120, 118, 120], left: [66, 64, 66], right: [66, 64, 66], bottom: [50, 50, 52] });
  { const a = PJ(X(-110), py - 14 * k, z - 60 * k - .3), b = PJ(X(110), py - 11 * k, z - 60 * k - .3); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  { const ang = press * 1.4 + .3, L = 150 * k, A = [x - Math.cos(ang) * L, py - 30 * k, z - Math.sin(ang) * L * .6], B = [x + Math.cos(ang) * L, py - 30 * k, z + Math.sin(ang) * L * .6]; cil3(A, B, 5 * k, [60, 56, 54], { shine: .9 });
    for (const P of [A, B]) { if (P[2] - CAM.z < 20) continue; const p = PJ(...P), s = PS(P[2]) * k, g = ctx.createRadialGradient(p[0] - 3 * s, p[1] - 3 * s, 0, p[0], p[1], 10 * s); g.addColorStop(0, 'rgb(150,146,140)'); g.addColorStop(1, 'rgb(40,38,40)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 10 * s, 0, TAU); ctx.fill(); } }
  /* la lona gris con la etiqueta LOTE 47 (se retira hacia arriba) */
  const lona = clamp(o.lona ?? 0); if (lona > .01) { const hy = Y(-420) * lona; box3({ x0: X(-w - 10), x1: X(w + 10), y0: hy, y1: 0, z0: z - (d + 10) * k, z1: z + (d + 10) * k }, { front: [112, 118, 128], top: [140, 146, 156], left: [96, 100, 110], right: [96, 100, 110] });
    /* los pliegues de la lona */ { const F = z - (d + 10) * k - .3, s = PS(F); ctx.strokeStyle = 'rgba(60,64,74,.35)'; ctx.lineWidth = Math.max(.6 / U, 3 * k * s); ctx.beginPath(); for (let i = 1; i < 7; i++) { const xx = X(-w - 10 + (2 * w + 20) * i / 7 + Math.sin(i * 2.3) * 10), p = PJ(xx, hy * .9, F), q = PJ(xx + 6 * k, 0, F); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
    const p = PJ(x, hy * .5, z - (d + 11) * k), s = PS(z); ctx.fillStyle = 'rgb(236,230,214)'; ctx.fillRect(p[0] - 36 * s * k, p[1] - 12 * s * k, 72 * s * k, 24 * s * k); ctx.fillStyle = 'rgb(40,40,40)'; ctx.font = `700 ${Math.max(3, 12 * s * k)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LOTE 47', p[0], p[1] + 1); } }
/* el quiosco de Anselmo con las dos pilas: la de verdad (crema) a la izquierda y la falsa (más blanca) a la derecha */
function quioscoDosGO(t, x, z, o = {}) { quioscoMO(t, x, z, { cartel: o.cartel || ['HOY', 'DOS ECOS'] }); const s = PS(z - 31);
  for (const [dx, col, n] of [[-60, [236, 228, 206], o.real ?? 6], [50, [252, 252, 250], o.falso ?? 6]]) for (let i = 0; i < n; i++) box3({ x0: x + dx - 40, x1: x + dx + 40, y0: -104 - i * 3, y1: -101 - i * 3, z0: z - 28, z1: z - 4 }, { front: shc(col, -.08), top: col });
  /* los titulares colgados de las pinzas */ if (o.colgados !== false) for (const [dx, txt, falso] of [[-70, 'EL ECO', false], [50, o.titular || 'LA PRESA NO AGUANTA', true]]) { const p = PJ(x + dx, -196, z - 3); ctx.fillStyle = falso ? 'rgb(252,252,250)' : 'rgb(240,232,212)'; ctx.fillRect(p[0] - 30 * s, p[1], 60 * s, 40 * s); ctx.fillStyle = falso ? 'rgb(90,90,96)' : 'rgb(30,26,26)'; ctx.font = `${Math.max(3, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; const W_ = txt.split(' '); W_.forEach((w, i) => ctx.fillText(w, p[0], p[1] + (10 + i * 9) * s)); } }
/* el cubo de cinc bajo una gotera: la gota cae cada ~1,4 s desde el techo y deja su onda; o.espia: la Gota con auriculares asoma */
function cuboGO(t, x, z, o = {}) { const s = PS(z), ph = (t * (o.vel ?? .72) + (o.ph ?? 0)) % 1, top = PJ(x, -46, z), bot = PJ(x, 0, z), rw = 26 * s;
  /* acabado (pasada de calidad): su sombra en el suelo, el cinc redondo (claro a la izquierda, oscuro a la derecha), los aros con su
     brillo, el borde enrollado, el asa, abolladuras y algún punto de óxido, y el agua de dentro con su reflejo */
  if (z - CAM.z < 14) return; ctx.fillStyle = 'rgba(20,18,26,.35)'; ctx.beginPath(); ctx.ellipse(bot[0] + 4 * s, bot[1], rw * 1.05, 6 * s, 0, 0, TAU); ctx.fill();
  const body = new Path2D(); body.moveTo(top[0] - rw, top[1]); body.lineTo(top[0] + rw, top[1]); body.lineTo(bot[0] + rw * .8, bot[1]); body.lineTo(bot[0] - rw * .8, bot[1]); body.closePath();
  { const g = ctx.createLinearGradient(top[0] - rw, 0, top[0] + rw, 0); g.addColorStop(0, 'rgb(112,120,128)'); g.addColorStop(.25, 'rgb(176,184,192)'); g.addColorStop(.45, 'rgb(140,148,156)'); g.addColorStop(1, 'rgb(84,90,98)'); ctx.fillStyle = g; ctx.fill(body); }
  for (const dy of [6, 26]) { ctx.fillStyle = 'rgb(176,184,192)'; ctx.fillRect(top[0] - rw * (1 - dy / 200), top[1] + dy * s, rw * 2 * (1 - dy / 200), 2.2 * s); ctx.fillStyle = 'rgba(40,44,52,.4)'; ctx.fillRect(top[0] - rw * (1 - dy / 200), top[1] + (dy + 2.2) * s, rw * 2 * (1 - dy / 200), 1.2 * s); }
  /* el óxido que chorrea desde el aro */ for (let i = 0; i < 2; i++) { const px = top[0] + (hsh(x + i, 31) - .5) * rw * 1.3, py = top[1] + 8 * s, L = (6 + hsh(x + i, 32) * 10) * s, g = ctx.createLinearGradient(0, py, 0, py + L); g.addColorStop(0, 'rgba(130,70,36,.4)'); g.addColorStop(1, 'rgba(130,70,36,0)'); ctx.fillStyle = g; ctx.fillRect(px - .8 * s, py, 1.6 * s, L); }
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(top[0] + rw * .4, top[1] + 30 * s, 4 * s, 7 * s, .3, 0, TAU); ctx.fill();   // una abolladura que pilla la luz
  ctx.fillStyle = 'rgb(90,98,106)'; ctx.beginPath(); ctx.ellipse(top[0], top[1], rw, 7 * s, 0, 0, TAU); ctx.fill();
  { const g = ctx.createLinearGradient(0, top[1] - 4 * s, 0, top[1] + 6 * s); g.addColorStop(0, 'rgb(60,96,130)'); g.addColorStop(1, 'rgb(84,128,166)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(top[0], top[1] + 2 * s, rw * .86, 5 * s, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(220,236,250,.35)'; ctx.beginPath(); ctx.ellipse(top[0] - rw * .3, top[1] + 1 * s, rw * .3, 1.2 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(196,204,212)'; ctx.lineWidth = Math.max(.5 / U, 2 * s); ctx.beginPath(); ctx.ellipse(top[0], top[1], rw, 7 * s, 0, PI * 1.05, PI * 1.95); ctx.stroke(); ctx.strokeStyle = 'rgb(120,128,136)'; ctx.beginPath(); ctx.ellipse(top[0], top[1], rw, 7 * s, 0, .1, PI - .1); ctx.stroke();
  /* el asa, caída hacia atrás, con sus orejas */ ctx.strokeStyle = 'rgb(70,76,84)'; ctx.lineWidth = Math.max(.5 / U, 1.4 * s); ctx.beginPath(); ctx.ellipse(top[0], top[1] - 1 * s, rw * 1.02, 12 * s, 0, PI * 1.08, PI * 1.92); ctx.stroke();
  ctx.fillStyle = 'rgb(100,106,114)'; for (const sx of [-1, 1]) ctx.fillRect(top[0] + sx * rw - 2 * s, top[1] + 1 * s, 4 * s, 5 * s);
  if (o.gotea !== false) { if (ph < .8) { const u = ph / .8, p = PJ(x, lerp(-(o.techo ?? 470), -46, u * u), z); ctx.fillStyle = 'rgba(150,200,240,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 2.4 * s, 4 * s, 0, 0, TAU); ctx.fill(); }
    else { const u = (ph - .8) / .2; ctx.strokeStyle = `rgba(200,230,255,${1 - u})`; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.ellipse(top[0], top[1] + 2 * s, rw * .8 * u, 4 * s * u, 0, 0, TAU); ctx.stroke(); } }
  if ((o.espia ?? 0) > .01) { const e = clamp(o.espia), y = 60 - e * 92, f = { wide: o.wide, ...(o.f || {}) }; ctx.save(); ctx.beginPath(); ctx.rect(-SW, -1000, SW * 2, top[1] + 1000); ctx.clip(); pxDraw('gota', f, x, -y, z, { flip: o.flip }); ctx.restore();
    /* los auriculares */ const C = coronaTP('gota', f, x, -y, z, {}), c = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(30,30,36)'; ctx.lineWidth = 2 * c; ctx.beginPath(); ctx.arc(C.x, C.y + 6 * c, C.w * c * .42, PI * 1.05, PI * 1.95); ctx.stroke(); ctx.fillStyle = 'rgb(200,40,50)'; ctx.fillRect(C.x - C.w * c * .5, C.y + 6 * c, 3 * c, 5 * c); ctx.fillRect(C.x + C.w * c * .5 - 3 * c, C.y + 6 * c, 3 * c, 5 * c); ctx.restore(); T0(); } }
/* la furgoneta de reparto y el coche de Headline & Cover: dorado y rosa, con su logo */
function vehiculosGOPaint() {
  const logo = (g, x, y, k = 1) => { g.fillStyle = 'rgb(255,255,255)'; g.beginPath(); g.roundRect(x, y, 280 * k, 70 * k, 14 * k); g.fill(); g.fillStyle = 'rgb(230,80,150)'; g.font = `700 ${30 * k}px "Josefin Sans", sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('H&C', x + 14 * k, y + 36 * k); g.fillStyle = 'rgb(40,40,50)'; g.font = `${14 * k}px "Space Mono", monospace`; g.fillText('HEADLINE & COVER', x + 90 * k, y + 26 * k); g.fillText('NOTICIAS RÁPIDAS', x + 90 * k, y + 48 * k); };
  GOX.furgon = (() => { const S = paintVehicle('van', [236, 196, 84], 801, null, false); logo(S.g, 190, -200); return S; })();
  GOX.coche = (() => { const S = paintVehicle('sedan', [236, 160, 200], 802, null, false); logo(S.g, 150, -88, .45); return S; })();
  /* el mismo coche mirando a la derecha (para cuando se va): paintVehicle deja el lienzo reflejado, así que el logo se vuelve a reflejar para leerse */
  GOX.cocheR = (() => { const S = paintVehicle('sedan', [236, 160, 200], 802, null, true), g = S.g, cx = 150 + 63; g.save(); g.translate(cx, 0); g.scale(-1, 1); g.translate(-cx, 0); logo(g, 150, -88, .45); g.restore(); return S; })(); }
LOAD_MO.push(['Pintando la furgoneta de Headline & Cover…', () => vehiculosGOPaint()]);
function vehiculoGO(t, S, x, z, L, o = {}) { const x0 = x - L / 2, s = PS(z); const sh = poly3([[x0, 0, z - 20], [x0 + L, 0, z - 20], [x0 + L + 30, 0, z + 50], [x0 + 30, 0, z + 50]]); if (sh) { ctx.fillStyle = 'rgba(30,32,40,.35)'; ctx.fill(sh); }
  bill(S, x0, Math.sin(t * 9) * (o.v ? .8 : 0), z); for (const wx of o.ruedas || [90, L - 90]) { const c = PJ(x0 + wx, -30, z), R_ = 30 * s, rot = (o.v ?? 0) * t / 30; ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,200,206)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_ * .5, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(90,90,96)'; ctx.lineWidth = Math.max(1, R_ * .1); for (let k = 0; k < 4; k++) { const a = rot + k * PI / 2; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R_ * .5, c[1] + Math.sin(a) * R_ * .5); ctx.stroke(); } }
  if (o.faros) { const h = PJ(x0 + 8, -80, z - 2); LGT(h[0], h[1], 200 * s, '255,240,200', .7); } }
/* una onomatopeya de pelea en pantalla (¡PAF!, ¡ZAS!): sale grande, tiembla y se va */
function onomaGO(t, t0, txt, x, y, col = '255,220,80') { const a = t - t0; if (a < 0 || a > .9) return; const k = insK(), u = clamp(a / .12), sc = lerp(1.8, 1, u) * (1 + Math.sin(a * 40) * .03 * (1 - a));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - clamp((a - .6) / .3); ctx.translate(x * W, y * H); ctx.rotate(-.12); ctx.scale(sc, sc); ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 10 * k; ctx.strokeStyle = 'rgb(30,20,24)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
