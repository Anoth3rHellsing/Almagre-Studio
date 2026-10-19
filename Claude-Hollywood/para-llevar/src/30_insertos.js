/* =====================================================================
   ¿PARA LLEVAR? · INSERTOS a pantalla completa (las pistas que Valeria le deja a Teo)
   En px de dispositivo, con k = H / 1000 y el centro de la pantalla como origen de cada dibujo.
   · latte(t, o)   la taza vista desde arriba: la leche cae y dibuja un corazón; o.lid = la tapa que lo tapa (0–1)
   · vasoEscrito   el vaso de papel de lado: «Teo ♥ ¿Un café juntos? —V» escrito con rotulador; o.smear = la lluvia lo corre
   · galleta       la galleta con glasa «SAL / CONMIGO»; o.dunk = se moja en el café y CONMIGO se derrite
   · servilleta    la servilleta arrugada del jueves que se abre el viernes: «…CONMIGO ♥ V.»
   · campana       la campana que se levanta: dos cruasanes en corazón y «¿Cenamos?» en chocolate
   ===================================================================== */
const INS = {};
const insK = () => H / 1000;
function insBg(top, bot) { const g = ctx, gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function insVignette(a = .5) { const g = ctx, gr = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, Math.hypot(W, H) * .55); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(20,10,8,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
/* mármol del mostrador (se pinta una vez por tamaño de pantalla) */
function insMarble() {
  if (INS.marble && INS.marble.width === W && INS.marble.height === H) return INS.marble;
  const c = mk(W, H), g = c.getContext('2d'), r = mulberry32(5); g.fillStyle = 'rgb(236,232,226)'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(150,140,140,${.08 + r() * .14})`; g.lineWidth = 1 + r() * 3; g.beginPath(); let x = r() * W, y = r() * H; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .3) * W * .12; y += (r() - .5) * H * .1; g.lineTo(x, y); } g.stroke(); }
  return INS.marble = c;
}
/* ---------- 1 · la espuma: corazón (u 0–1), con tapa (lid 0–1) o seca (el viernes) ---------- */
function latte(t, o = {}) {
  const g = ctx, k = insK(), cx = W / 2, cy = H / 2 + 20 * k, R = 300 * k, u = clamp(o.u ?? 1), lid = clamp(o.lid ?? 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(insMarble(), 0, 0);
  /* plato y taza (o vaso de papel) */
  if (!o.paper) { g.fillStyle = 'rgba(60,40,30,.25)'; g.beginPath(); g.ellipse(cx + 16 * k, cy + 22 * k, R * 1.5, R * 1.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,248,244)'; g.beginPath(); g.arc(cx, cy, R * 1.45, 0, TAU); g.fill(); g.strokeStyle = 'rgba(180,170,160,.6)'; g.lineWidth = 3 * k; g.beginPath(); g.arc(cx, cy, R * 1.25, 0, TAU); g.stroke(); }
  g.fillStyle = 'rgba(60,40,30,.3)'; g.beginPath(); g.arc(cx + 10 * k, cy + 14 * k, R * 1.08, 0, TAU); g.fill();
  g.fillStyle = o.paper ? 'rgb(246,242,234)' : 'rgb(252,250,246)'; g.beginPath(); g.arc(cx, cy, R * 1.08, 0, TAU); g.fill();
  if (!o.paper) { g.fillStyle = 'rgb(250,248,244)'; g.save(); g.translate(cx + R * 1.12, cy); g.beginPath(); g.ellipse(40 * k, 0, 52 * k, 34 * k, 0, 0, TAU); g.ellipse(40 * k, 0, 30 * k, 16 * k, 0, 0, TAU); g.fill('evenodd'); g.restore(); }
  /* el café con su crema */
  const cr = g.createRadialGradient(cx - R * .2, cy - R * .2, R * .1, cx, cy, R); cr.addColorStop(0, o.dried ? 'rgb(150,104,66)' : 'rgb(196,128,70)'); cr.addColorStop(.7, o.dried ? 'rgb(120,80,50)' : 'rgb(150,90,46)'); cr.addColorStop(1, o.dried ? 'rgb(90,60,40)' : 'rgb(104,58,30)'); g.fillStyle = cr; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  if (o.dried) { g.strokeStyle = 'rgba(70,40,24,.6)'; g.lineWidth = 6 * k; for (const rr of [.98, .82, .66]) { g.beginPath(); g.arc(cx, cy, R * rr, 0, TAU); g.stroke(); } }
  /* la leche: primero una mancha que crece, luego el corazón que la jarra «corta» al pasar */
  if (u > 0) { const grow = clamp(u / .6), cut = clamp((u - .6) / .3), hr = R * .52 * Math.sqrt(grow), mx = cx, my = cy - 10 * k;
    g.save(); g.globalAlpha = o.dried ? .55 : 1; g.fillStyle = o.dried ? 'rgb(220,196,160)' : 'rgb(250,244,230)';
    if (cut <= 0) { g.beginPath(); g.ellipse(mx, my, hr, hr * .92, 0, 0, TAU); g.fill(); }
    else { /* de círculo a corazón */ const hR = hr * .62; g.beginPath(); const P = (a) => { const hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); return [mx + lerp(Math.sin(a) * hr, hx * hR / 16, cut), my + lerp(-Math.cos(a) * hr * .92, hy * hR / 16, cut)]; };
      for (let i = 0; i <= 64; i++) { const [x, y] = P(i / 64 * TAU); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill();
      /* la línea fina que deja la jarra al atravesar */
      g.strokeStyle = o.dried ? 'rgba(220,196,160,.7)' : 'rgba(250,244,230,.9)'; g.lineWidth = 5 * k; g.beginPath(); g.moveTo(mx, my - hR * 1.2); g.lineTo(mx, my + hR * 1.3 * cut + hR * .2); g.stroke(); }
    /* anillos que se abren en la crema mientras cae la leche */
    if (!o.dried) { g.strokeStyle = 'rgba(250,240,220,.35)'; g.lineWidth = 3 * k; for (let i = 0; i < 3; i++) { const ph = (t * .9 + i / 3) % 1; if (u >= 1) continue; g.beginPath(); g.ellipse(mx, my, hr * (1 + ph * .5), hr * .92 * (1 + ph * .5), 0, 0, TAU); g.globalAlpha = (1 - ph) * .5; g.stroke(); } }
    g.restore(); }
  /* el chorro de leche y el pico de la jarra (Valeria) mientras vierte */
  if (o.pour && u < 1) { const sx = cx + Math.sin(t * 3) * 6 * k, sy = cy - 10 * k; g.fillStyle = 'rgba(250,246,236,.95)'; g.fillRect(sx - 5 * k, 0, 10 * k, sy); g.fillStyle = 'rgb(196,202,210)'; g.beginPath(); g.moveTo(sx - 120 * k, -10); g.lineTo(sx + 40 * k, -10); g.lineTo(sx + 14 * k, 60 * k); g.lineTo(sx - 8 * k, 70 * k); g.closePath(); g.fill(); g.strokeStyle = 'rgb(30,24,28)'; g.lineWidth = 4 * k; g.stroke(); }
  /* la tapa: entra desde arriba y cae con un rebote */
  if (lid > 0) { const yy = lerp(-R * 1.6, cy, eio(Math.min(1, lid * 1.15))) + (lid > .87 ? Math.sin((lid - .87) * 40) * 8 * k * (1 - lid) * 8 : 0);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(cx + 14 * k, yy + 18 * k, R * 1.14, 0, TAU); g.fill();
    const lg = g.createRadialGradient(cx - R * .4, yy - R * .4, R * .1, cx, yy, R * 1.12); lg.addColorStop(0, 'rgb(70,64,70)'); lg.addColorStop(1, 'rgb(26,24,28)'); g.fillStyle = lg; g.beginPath(); g.arc(cx, yy, R * 1.12, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 4 * k; for (const rr of [.98, .8]) { g.beginPath(); g.arc(cx, yy, R * rr, 0, TAU); g.stroke(); }
    g.fillStyle = 'rgb(14,12,16)'; g.beginPath(); g.ellipse(cx, yy - R * .72, 34 * k, 12 * k, 0, 0, TAU); g.fill(); }
  insVignette(.45); g.restore(); T0();
}
/* ---------- 2 · el vaso de papel de lado con lo que escribe Valeria ---------- */
const ESCRITO = [['Teo', 'K'], ['¿Un café juntos?', 'K'], ['— V.', 'K']];
function vasoTexto(g, k, cx, cy, reveal = 1) {
  const lines = [{ s: 'Teo', x: -150, y: -70, sz: 92 }, { s: '¿Un café juntos?', x: -190, y: 20, sz: 54 }, { s: '— V.', x: 60, y: 92, sz: 50 }], tot = lines.reduce((a, L) => a + L.s.length, 0) + 6;
  let left = reveal * tot, tip = null;
  for (const L of lines) { const n = Math.min(L.s.length, Math.max(0, left)); left -= L.s.length + (L === lines[0] ? 6 : 0);
    g.font = `700 ${Math.round(L.sz * k)}px "Caveat", cursive`; g.fillStyle = 'rgb(30,26,34)'; g.textBaseline = 'alphabetic';
    if (n > 0) { const part = L.s.slice(0, Math.ceil(n)); g.fillText(part, cx + L.x * k, cy + L.y * k); tip = [cx + L.x * k + g.measureText(part).width, cy + L.y * k - L.sz * k * .3]; }
    if (L === lines[0] && reveal * tot > L.s.length) { const hu = clamp((reveal * tot - L.s.length) / 6); if (hu > 0) { g.save(); g.fillStyle = 'rgb(214,58,90)'; heartPath(g, cx + 40 * k, cy - 96 * k, 26 * k * eio(hu)); g.fill(); g.restore(); tip = [cx + 40 * k, cy - 96 * k]; } } }
  return tip;
}
function vasoBase(g, k, cx, cy) {
  /* vaso de papel de lado: cuerpo que se abre hacia arriba, funda kraft con el logo, tapa negra */
  const top = cy - 330 * k, bot = cy + 360 * k, wt = 330 * k, wb = 250 * k;
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(cx + 20 * k, bot + 10 * k, wb * 1.2, 30 * k, 0, 0, TAU); g.fill();
  const bg = g.createLinearGradient(cx - wt, 0, cx + wt, 0); bg.addColorStop(0, 'rgb(214,208,198)'); bg.addColorStop(.35, 'rgb(250,248,242)'); bg.addColorStop(1, 'rgb(200,194,184)'); g.fillStyle = bg;
  g.beginPath(); g.moveTo(cx - wb, bot); g.lineTo(cx + wb, bot); g.lineTo(cx + wt, top); g.lineTo(cx - wt, top); g.closePath(); g.fill();
  const sy0 = cy + 150 * k, sy1 = cy + 280 * k, sw = y => lerp(wt, wb, (y - top) / (bot - top)); g.fillStyle = 'rgb(176,124,82)'; g.beginPath(); g.moveTo(cx - sw(sy0), sy0); g.lineTo(cx + sw(sy0), sy0); g.lineTo(cx + sw(sy1), sy1); g.lineTo(cx - sw(sy1), sy1); g.closePath(); g.fill();
  g.save(); g.translate(cx, (sy0 + sy1) / 2); marcaLogo(g, 'molienda', -90 * k, -24 * k, 46 * k, { mono: [250, 236, 210], monoBg: [0, 0, 0] }); g.restore();
  g.fillStyle = 'rgb(34,30,34)'; g.fillRect(cx - wt - 14 * k, top - 40 * k, 2 * wt + 28 * k, 44 * k); g.fillRect(cx - wt * .75, top - 70 * k, wt * 1.5, 32 * k);
}
function vasoEscrito(t, o = {}) {
  const g = ctx, k = insK(), cx = W / 2, cy = H / 2;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); insBg(o.rain ? 'rgb(70,80,96)' : 'rgb(120,82,56)', o.rain ? 'rgb(40,46,58)' : 'rgb(70,44,30)');
  vasoBase(g, k, cx, cy);
  const sm = clamp(o.smear ?? 0);
  if (sm < 1) { g.globalAlpha = 1 - sm; const tip = vasoTexto(g, k, cx, cy, o.u ?? 1); g.globalAlpha = 1;
    /* el rotulador mientras escribe */
    if (tip && (o.u ?? 1) < 1) { g.save(); g.translate(tip[0], tip[1]); g.rotate(-.7); g.fillStyle = 'rgb(30,26,34)'; g.fillRect(-8 * k, -150 * k, 16 * k, 130 * k); g.fillStyle = 'rgb(240,236,226)'; g.fillRect(-9 * k, -150 * k, 18 * k, 40 * k); g.fillStyle = 'rgb(30,26,34)'; g.beginPath(); g.moveTo(-6 * k, -20 * k); g.lineTo(6 * k, -20 * k); g.lineTo(0, 0); g.fill(); g.restore(); } }
  if (sm > 0) { g.globalAlpha = sm; g.drawImage(vasoCorrido(), 0, 0, W, H); g.globalAlpha = 1; }
  /* gotas de lluvia sobre el papel */
  if (o.rain) { g.fillStyle = 'rgba(230,240,250,.6)'; for (let i = 0; i < 40; i++) { const x = cx + (hsh(i, 2) - .5) * 600 * k, y = cy + (hsh(i, 3) - .5) * 600 * k + ((t * (40 + hsh(i, 4) * 120)) % 200) * k * (hsh(i, 5) > .6 ? 1 : 0); g.beginPath(); g.ellipse(x, y, 5 * k, 8 * k, 0, 0, TAU); g.fill(); } rainScreen(t, .7); }
  insVignette(.5); g.restore(); T0();
}
/* la tinta corrida por la lluvia (se pinta una vez por tamaño): el texto chorrea, el corazón rojo aguanta */
function vasoCorrido() {
  if (INS.corrido && INS.corrido.width === W && INS.corrido.height === H) return INS.corrido;
  const c = mk(W, H), g = c.getContext('2d'), k = insK(), cx = W / 2, cy = H / 2;
  vasoBase(g, k, cx, cy);
  const tc = mk(W, H), tg = tc.getContext('2d'); vasoTexto(tg, k, cx, cy, 1);
  /* el texto sin el corazón: se dibuja de nuevo encima del corazón con el color del vaso… más fácil: tinta = todo menos el rojo */
  const id = tg.getImageData(0, 0, W, H), d = id.data; for (let i = 0; i < d.length; i += 4) if (d[i] > 150 && d[i + 1] < 120) d[i + 3] = 0; tg.putImageData(id, 0, 0);
  g.save(); g.filter = 'blur(5px)'; for (let i = 0; i < 16; i++) { g.globalAlpha = .1; g.drawImage(tc, (hsh(i, 1) - .5) * 8 * k, i * 9 * k); } g.restore();   // se desenfoca una vez, en la carga del inserto
  g.save(); g.globalAlpha = .9; g.fillStyle = 'rgb(214,58,90)'; heartPath(g, cx + 40 * k, cy - 96 * k, 26 * k); g.fill(); g.restore();
  return INS.corrido = c;
}
/* ---------- 3 · la galleta con glasa: SAL / CONMIGO; dunk = se moja y CONMIGO se derrite ---------- */
function galleta(t, o = {}) {
  const g = ctx, k = insK(), cx = W / 2, cy = H / 2, R = 280 * k, u = clamp(o.u ?? 1), dk = clamp(o.dunk ?? 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (dk > 0) { /* vista desde arriba del vaso abierto: la galleta entra por abajo en el café */
    insBg('rgb(90,58,38)', 'rgb(50,30,20)'); const cy2 = cy - 60 * k;
    g.fillStyle = 'rgb(246,242,234)'; g.beginPath(); g.arc(cx, cy2 + 260 * k, 430 * k, 0, TAU); g.fill();
    const cf = g.createRadialGradient(cx, cy2 + 260 * k, 50 * k, cx, cy2 + 260 * k, 400 * k); cf.addColorStop(0, 'rgb(170,106,56)'); cf.addColorStop(1, 'rgb(100,58,30)'); g.fillStyle = cf; g.beginPath(); g.arc(cx, cy2 + 260 * k, 400 * k, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.rect(0, 0, W, H); g.translate(cx, cy2 - dk * 40 * k); cookieDraw(g, k, R, 1, dk); g.restore();
    /* la superficie del café tapa la mitad de abajo de la galleta */
    g.save(); g.beginPath(); g.arc(cx, cy2 + 260 * k, 400 * k, 0, TAU); g.clip(); g.fillStyle = `rgba(130,78,40,${.55 + .35 * dk})`; g.fillRect(0, cy2 + 30 * k - dk * 40 * k, W, H);
    g.strokeStyle = 'rgba(240,220,190,.4)'; g.lineWidth = 3 * k; for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; g.beginPath(); g.ellipse(cx, cy2 + 30 * k - dk * 40 * k, (200 + ph * 220) * k, (20 + ph * 26) * k, 0, 0, TAU); g.globalAlpha = 1 - ph; g.stroke(); } g.restore();
  } else { g.drawImage(insMarble(), 0, 0); g.fillStyle = 'rgba(60,40,30,.3)'; g.beginPath(); g.arc(cx + 14 * k, cy + 18 * k, R, 0, TAU); g.fill(); g.save(); g.translate(cx, cy); cookieDraw(g, k, R, u, 0); g.restore();
    /* la manga pastelera mientras escribe */
    if (u < 1) { const p = cookieTip(k, u); g.save(); g.translate(cx + p[0], cy + p[1]); g.rotate(-.5); g.fillStyle = 'rgb(240,236,226)'; g.beginPath(); g.moveTo(-6 * k, 0); g.lineTo(6 * k, 0); g.lineTo(60 * k, -260 * k); g.lineTo(-60 * k, -260 * k); g.closePath(); g.fill(); g.strokeStyle = 'rgba(160,150,140,.6)'; g.lineWidth = 2 * k; g.stroke(); g.restore(); } }
  insVignette(.45); g.restore(); T0();
}
/* la galleta en (0, 0): masa dorada con borde tostado; la glasa escribe SAL arriba y CONMIGO abajo (u = cuánto), melt = cuánto se ha derretido CONMIGO */
const COOKIE_TXT = [['SAL', -70], ['CONMIGO', 60]];
function cookieDraw(g, k, R, u, melt) {
  const cg = g.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R); cg.addColorStop(0, 'rgb(236,190,120)'); cg.addColorStop(.85, 'rgb(206,150,84)'); cg.addColorStop(1, 'rgb(160,104,56)'); g.fillStyle = cg; g.beginPath();
  for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = R * (1 + .03 * Math.sin(a * 7) + .02 * Math.sin(a * 13)); i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill();
  g.fillStyle = 'rgba(120,70,30,.35)'; for (let i = 0; i < 24; i++) { const a = hsh(i, 1) * TAU, r = hsh(i, 2) * R * .85; g.beginPath(); g.ellipse(Math.cos(a) * r, Math.sin(a) * r, 5 * k, 3 * k, a, 0, TAU); g.fill(); }
  const tot = COOKIE_TXT.reduce((a, [s]) => a + s.length, 0); let left = u * tot;
  for (const [s, y] of COOKIE_TXT) { const n = Math.max(0, Math.min(s.length, left)); left -= s.length; if (n <= 0) continue;
    const sz = s.length > 4 ? 92 : 150, m = s === 'CONMIGO' ? melt : 0; g.font = `700 ${Math.round(sz * k)}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const full = g.measureText(s).width, part = s.slice(0, Math.ceil(n)), x0 = -full / 2;
    g.save(); g.globalAlpha = 1 - m * .95; g.lineJoin = 'round'; g.strokeStyle = 'rgb(250,250,246)'; g.lineWidth = 10 * k; g.textAlign = 'left'; g.strokeText(part, x0, y * k + m * 50 * k); g.fillStyle = 'rgb(236,92,124)'; g.fillText(part, x0, y * k + m * 50 * k);
    if (m > 0) { g.fillStyle = `rgba(250,246,240,${.6 * (1 - m)})`; for (let i = 0; i < 9; i++) { const dx = x0 + hsh(i, 8) * full; g.fillRect(dx, y * k, 6 * k, m * (60 + hsh(i, 9) * 90) * k); } }
    g.restore(); }
}
function cookieTip(k, u) { const tot = COOKIE_TXT.reduce((a, [s]) => a + s.length, 0), n = u * tot, L = n < 3 ? COOKIE_TXT[0] : COOKIE_TXT[1], f = n < 3 ? n / 3 : (n - 3) / 7, w = L[0].length > 4 ? 340 : 230; return [(-.5 + f) * w * k, L[1] * k]; }
/* ---------- 4 · la servilleta del jueves, arrugada en el bolsillo de Teo, que se abre el viernes ---------- */
function servilleta(t, o = {}) {
  const g = ctx, k = insK(), cx = W / 2, cy = H / 2, u = eio(clamp(o.u ?? 1));
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); insBg('rgb(52,40,48)', 'rgb(24,18,26)');
  const lamp = g.createRadialGradient(cx - 200 * k, cy - 300 * k, 50 * k, cx, cy, 900 * k); lamp.addColorStop(0, 'rgba(255,214,150,.35)'); lamp.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = lamp; g.fillRect(0, 0, W, H);
  const S = lerp(.35, 1, u), ang = lerp(.6, -.05, u); g.translate(cx, cy); g.rotate(ang); g.scale(S, S);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-380 * k + 20 * k, -280 * k + 24 * k, 760 * k, 560 * k);
  g.fillStyle = 'rgb(248,246,240)'; g.beginPath(); const pts = 18; for (let i = 0; i <= pts; i++) { const a = i / pts, cr = (1 - u) * 60 * k; g.lineTo(lerp(-380, 380, a) * k + (hsh(i, 1) - .5) * cr, -280 * k + (hsh(i, 2) - .5) * cr); } for (let i = 0; i <= pts; i++) { const a = i / pts, cr = (1 - u) * 60 * k; g.lineTo(lerp(380, -380, a) * k + (hsh(i, 3) - .5) * cr, 280 * k + (hsh(i, 4) - .5) * cr); } g.closePath(); g.fill();
  g.strokeStyle = `rgba(150,140,130,${.25 + .4 * (1 - u)})`; g.lineWidth = 2 * k; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo((hsh(i, 5) - .5) * 760 * k, -280 * k); g.lineTo((hsh(i, 6) - .5) * 760 * k, 280 * k); g.stroke(); }
  g.fillStyle = 'rgba(150,96,50,.55)'; g.beginPath(); g.ellipse(-150 * k, -60 * k, 170 * k, 130 * k, .3, 0, TAU); g.fill();   // la mancha de café sobre «SAL»
  g.font = `700 ${Math.round(70 * k)}px "Caveat", cursive`; g.textAlign = 'center'; g.fillStyle = 'rgba(120,70,40,.5)'; g.fillText('SAL', -150 * k, -40 * k);
  g.fillStyle = 'rgb(214,58,90)'; g.fillText('CONMIGO', 80 * k, 60 * k); heartPath(g, 250 * k, 150 * k, 26 * k); g.fill(); g.font = `700 ${Math.round(56 * k)}px "Caveat", cursive`; g.fillStyle = 'rgb(40,34,44)'; g.fillText('— V.', 120 * k, 170 * k);
  g.restore(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); insVignette(.55); g.restore(); T0();
}
/* ---------- 5 · la campana: cruasanes en corazón y «¿Cenamos?» en chocolate ---------- */
function campana(t, o = {}) {
  const g = ctx, k = insK(), cx = W / 2, cy = H / 2 + 40 * k, u = clamp(o.u ?? 1);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(insMarble(), 0, 0);
  const sun = g.createRadialGradient(W * .15, 0, 0, W * .15, 0, H * 1.1); sun.addColorStop(0, 'rgba(255,200,120,.35)'); sun.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = sun; g.fillRect(0, 0, W, H);
  /* plato */
  g.fillStyle = 'rgba(60,40,30,.25)'; g.beginPath(); g.ellipse(cx + 16 * k, cy + 40 * k, 470 * k, 240 * k, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(252,250,246)'; g.beginPath(); g.ellipse(cx, cy, 460 * k, 230 * k, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(214,176,96,.8)'; g.lineWidth = 5 * k; g.beginPath(); g.ellipse(cx, cy, 420 * k, 206 * k, 0, 0, TAU); g.stroke();
  /* dos cruasanes curvos que, juntos, dibujan un corazón (cada uno sigue media curva del corazón) */
  for (const s of [-1, 1]) { const hk = 7 * k, hy = cy - 60 * k, P = a => [cx + s * 16 * Math.pow(Math.sin(a), 3) * hk, hy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * hk];
    for (let i = 0; i < 9; i++) { const a = .3 + i / 8 * 2.6, [x, y] = P(a), [x2, y2] = P(a + .05), ang = Math.atan2(y2 - y, x2 - x), w = (32 - Math.abs(i - 4) * 4) * k;
      g.save(); g.translate(x, y); g.rotate(ang); const cg = g.createLinearGradient(0, -w, 0, w); cg.addColorStop(0, 'rgb(242,184,96)'); cg.addColorStop(1, 'rgb(168,94,38)'); g.fillStyle = cg;
      g.beginPath(); g.ellipse(0, 0, 40 * k, w, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(110,60,24,.6)'; g.lineWidth = 3 * k; g.stroke(); g.restore(); } }
  g.font = `700 ${Math.round(84 * k)}px "Caveat", cursive`; g.textAlign = 'center'; g.fillStyle = 'rgb(84,44,26)'; g.fillText('¿Cenamos?', cx, cy + 170 * k);
  /* la campana de acero sube */
  if (u < 1) { const lift = eio(u), yy = cy - 40 * k - lift * 900 * k, a = .25 * lift; g.save(); g.translate(cx, yy); g.rotate(-a);
    const dg = g.createLinearGradient(-430 * k, 0, 430 * k, 0); dg.addColorStop(0, 'rgb(150,156,166)'); dg.addColorStop(.35, 'rgb(240,244,250)'); dg.addColorStop(1, 'rgb(120,126,136)'); g.fillStyle = dg;
    g.beginPath(); g.ellipse(0, 40 * k, 430 * k, 360 * k, 0, PI, 0); g.closePath(); g.fill(); g.fillRect(-440 * k, 34 * k, 880 * k, 18 * k); g.fillStyle = 'rgb(200,206,214)'; g.beginPath(); g.ellipse(0, -330 * k, 40 * k, 26 * k, 0, 0, TAU); g.fill(); g.restore(); }
  insVignette(.4); g.restore(); T0();
}
