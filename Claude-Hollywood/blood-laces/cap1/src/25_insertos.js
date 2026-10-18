/* =====================================================================
   INSERTOS A PANTALLA COMPLETA · en pixel grande (un lienzo pequeño escalado sin suavizado, como los sprites)
   - el nudo de orejas de conejo con los cordones rojos (prólogo con manos de niña y de adulto; la decisión de Dot)
   - el teléfono Kronotek: la pantalla de bloqueo («16 de octubre · 0 mensajes») y el correo «Renuncio. —D.»
   - el cupcake con la vela encendida (lo único que se mueve cuando todo se congela)
   - el retrato grande (llanto) con el fondo desenfocado
   ===================================================================== */
const INS = { W: 192, H: 108, c: null, g: null };
function insBegin(bg) { if (!INS.c) { INS.c = mk(INS.W, INS.H); INS.g = INS.c.getContext('2d'); } const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = bg; g.fillRect(0, 0, INS.W, INS.H); return g; }
function insEnd(a = 1) {
  const s = Math.max(W / INS.W, H / INS.H); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a;
  ctx.drawImage(INS.c, Math.round((W - INS.W * s) / 2), Math.round((H - INS.H * s) / 2), Math.round(INS.W * s), Math.round(INS.H * s)); ctx.restore(); T0();
}
const insPix = (g, x, y, w, h, c) => { g.fillStyle = typeof c === 'string' ? c : cssc(c); g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
function insLine(g, pts, w, c) { g.strokeStyle = typeof c === 'string' ? c : cssc(c); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); }
const insQ = (a, b, c, n = 10) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); } return o; };
/* ---------- el nudo: u de 0 (sueltos) a 1 (lazo apretado); o.child: zapatilla blanca y manos pequeñas ---------- */
function insLaces(t, u, o = {}) {
  const child = !!o.child, g = insBegin(child ? '#2a2f3e' : '#5a4a40');
  /* suelo */
  if (child) { for (let y = 70; y < 108; y += 6) insPix(g, 0, y, 192, 1, 'rgba(255,255,255,.05)'); for (let x = 0; x < 192; x += 24) insPix(g, x + (Math.floor(x / 24) % 2) * 3, 70, 1, 38, 'rgba(0,0,0,.18)'); insPix(g, 0, 60, 192, 10, '#3a4052'); const L = g.createRadialGradient(150, 0, 4, 150, 0, 130); L.addColorStop(0, 'rgba(255,190,110,.35)'); L.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = L; g.fillRect(0, 0, 192, 108); }
  else { for (let y = 0; y < 108; y += 9) { insPix(g, 0, y, 192, 9, (y / 9) % 2 ? '#6a5848' : '#625040'); insPix(g, 0, y + 8, 192, 1, '#3e3028'); } const L = g.createLinearGradient(0, 0, 192, 0); L.addColorStop(0, 'rgba(160,180,220,.18)'); L.addColorStop(1, 'rgba(160,180,220,0)'); g.fillStyle = L; g.fillRect(0, 0, 192, 108); }
  /* el zapato (de frente y un poco desde arriba) */
  const sx = 96, sy = 78, shoe = child ? '#ececf0' : '#4a2e24', shoeL = child ? '#ffffff' : '#6e4634', sole = child ? '#c8c8d0' : '#22160f';
  g.fillStyle = sole; g.beginPath(); g.ellipse(sx, sy + 12, 46, 14, 0, 0, TAU); g.fill();
  g.fillStyle = shoe; g.beginPath(); g.ellipse(sx, sy + 4, 42, 16, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(sx, sy - 6, 30, 14, 0, 0, TAU); g.fill();
  g.fillStyle = shoeL; g.beginPath(); g.ellipse(sx - 12, sy - 10, 12, 4, -.2, 0, TAU); g.fill();
  /* la pierna: media negra (adulta) o tobillo con calcetín (niña) */
  insPix(g, sx - 20, 0, 40, sy - 16, child ? '#fbe2d6' : '#26242c'); if (child) insPix(g, sx - 20, sy - 30, 40, 10, '#ffffff');
  /* ojales y lazada cruzada */
  for (let k = 0; k < 4; k++) { insPix(g, sx - 14, sy - 2 - k * 6, 3, 3, '#111'); insPix(g, sx + 11, sy - 2 - k * 6, 3, 3, '#111'); insLine(g, [[sx - 12, sy - k * 6], [sx + 12, sy - 6 - k * 6]], 3, '#c8283a'); insLine(g, [[sx + 12, sy - k * 6], [sx - 12, sy - 6 - k * 6]], 3, '#a01e30'); }
  const R = '#d22a3e', Rd = '#9a1c2c', K0 = [sx, sy - 26];
  /* los dos cabos y el nudo según la fase */
  const ph = clamp(u) * 4, sway = Math.sin(t * 2.1) * 2;
  if (ph < 1) {   /* sueltos, caídos a los lados */
    insLine(g, insQ([sx - 12, sy - 24], [sx - 40, sy - 20 + sway], [sx - 48, sy + 6]), 3, R); insLine(g, insQ([sx + 12, sy - 24], [sx + 40, sy - 18 - sway], [sx + 50, sy + 8]), 3, Rd);
  } else {
    insPix(g, K0[0] - 5, K0[1] - 3, 10, 6, Rd);
    const e1 = clamp(ph - 1), e2 = clamp(ph - 2), pull = clamp(ph - 3);
    /* oreja 1 */
    const ear1 = [[K0[0] - 2, K0[1]], [K0[0] - 30 * e1 - 6, K0[1] - 26 * e1 - 4], [K0[0] - 4, K0[1] - 4 - 4 * e1]];
    insLine(g, insQ(ear1[0], ear1[1], ear1[2]), 3, R);
    if (e2 > 0) insLine(g, insQ([K0[0] + 2, K0[1]], [K0[0] + 30 * e2 + 6 - pull * 6, K0[1] - 26 * e2 - 4 + pull * 8], [K0[0] + 4, K0[1] - 4]), 3, Rd);
    else insLine(g, insQ([sx + 12, sy - 24], [sx + 40, sy - 18 - sway], [sx + 50, sy + 8]), 3, Rd);
    /* las colas */
    insLine(g, [[K0[0] - 2, K0[1] + 2], [K0[0] - 12, K0[1] + 18]], 3, R); if (pull > .3) insLine(g, [[K0[0] + 2, K0[1] + 2], [K0[0] + 14, K0[1] + 16]], 3, Rd);
  }
  /* las manos (piel; de niña más pequeñas). Se mueven con la fase */
  const skin = '#fbe0d0', skinD = '#e8b8a8', hs = child ? .8 : 1, hx = Math.sin(ph * PI) * 6;
  const hand = (x, y, flip) => { g.fillStyle = skin; g.beginPath(); g.ellipse(x, y, 13 * hs, 9 * hs, flip ? .5 : -.5, 0, TAU); g.fill(); g.fillStyle = skinD; for (let k = 0; k < 3; k++) g.fillRect(Math.round(x + (flip ? -8 : 2) * hs + k * 3), Math.round(y + 4 * hs), 2, 4); if (!child) { g.fillStyle = '#2a3256'; g.fillRect(Math.round(x + (flip ? 4 : -20) * hs), Math.round(y - 14 * hs), 18 * hs, 10 * hs); g.fillStyle = '#f4f4f6'; g.fillRect(Math.round(x + (flip ? 4 : -20) * hs), Math.round(y - 5 * hs), 18 * hs, 3); } };
  if (o.hands !== false) { hand(K0[0] - 26 - hx, K0[1] - 10 + Math.sin(t * 3) * 1, false); hand(K0[0] + 26 + hx, K0[1] - 8 - Math.sin(t * 3) * 1, true); }
  /* si las manos grandes enseñan a las pequeñas (prólogo): otra pareja de manos encima, más grandes */
  if (o.teacher) { const tx = Math.sin(ph * PI) * 4; g.fillStyle = '#e8c0a0'; g.beginPath(); g.ellipse(K0[0] - 44 - tx, K0[1] - 22, 18, 11, -.4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(K0[0] + 44 + tx, K0[1] - 20, 18, 11, .4, 0, TAU); g.fill(); g.fillStyle = '#f4f4f0'; g.fillRect(K0[0] - 74 - tx, K0[1] - 40, 24, 14); g.fillRect(K0[0] + 50 + tx, K0[1] - 38, 24, 14); }
  insEnd(o.a ?? 1);
}
/* ---------- el teléfono: pantalla de bloqueo o el correo ---------- */
function insPhone(t, o = {}) {
  const g = insBegin('#14141c'), px = 50, py = 6, pw = 92, ph = 112;
  const L = g.createRadialGradient(96, 40, 4, 96, 40, 120); L.addColorStop(0, 'rgba(120,140,190,.25)'); L.addColorStop(1, 'rgba(120,140,190,0)'); g.fillStyle = L; g.fillRect(0, 0, 192, 108);
  insPix(g, px - 3, py - 3, pw + 6, ph, '#2a2a34'); insPix(g, px, py, pw, ph, o.mail ? '#f2f2f4' : '#202838');
  if (!o.mail) {
    const sk = g.createLinearGradient(0, py, 0, py + 100); sk.addColorStop(0, '#364a70'); sk.addColorStop(1, '#a8708e'); g.fillStyle = sk; g.fillRect(px, py, pw, 100);
    /* fondo: un figurín de sus bocetos */
    g.fillStyle = 'rgba(255,220,236,.5)'; g.beginPath(); g.moveTo(px + 42, py + 56); g.lineTo(px + 50, py + 56); g.lineTo(px + 58, py + 86); g.lineTo(px + 34, py + 86); g.fill(); g.beginPath(); g.arc(px + 46, py + 51, 3.4, 0, TAU); g.fill();
    pxText(g, '07:08', px + 31, py + 8, 1, '#ffffff'); pxText(g, '16 de octubre', px + 7, py + 20, 1, '#e8e8f0');
    if (o.notif) { insPix(g, px + 4, py + 36, pw - 8, 12, 'rgba(255,255,255,.18)'); pxText(g, o.notif, px + 6, py + 37, 1, '#ffffff'); }
    else pxText(g, '0 mensajes', px + 16, py + 38, 1, 'rgba(255,255,255,.75)');
    insPix(g, px + 38, py + 94, 16, 1, 'rgba(255,255,255,.6)');
  } else {
    insPix(g, px, py, pw, 10, '#c2477f'); pxText(g, 'Nuevo', px + 3, py, 1, '#ffffff');
    pxText(g, 'Para:', px + 3, py + 13, 1, '#666670'); pxText(g, 'K. Blackwell', px + 3, py + 23, 1, '#222228');
    insPix(g, px + 3, py + 35, pw - 6, 1, '#ccccd4'); pxText(g, 'Asunto:', px + 3, py + 37, 1, '#666670'); pxText(g, 'Renuncia', px + 3, py + 47, 1, '#222228');
    const msg = 'Renuncio. -D.', n = Math.floor(clamp(o.type ?? 1) * msg.length); pxText(g, msg.slice(0, n), px + 3, py + 62, 1, '#111116'); if ((t * 2) % 1 < .5 && n < msg.length) insPix(g, px + 3 + n * 6, py + 63, 1, 9, '#111116');
    if (o.sent) { insPix(g, px + 6, py + 80, pw - 12, 12, '#3a8a5a'); pxText(g, 'Enviado', px + 10, py + 81, 1, '#ffffff'); }
  }
  /* el pulgar */
  g.fillStyle = '#f4d4c4'; g.beginPath(); g.ellipse(px + pw + 6, py + 86, 12, 20, -.3, 0, TAU); g.fill();
  insEnd(o.a ?? 1);
}
/* ---------- el cupcake y la vela ---------- */
function insCupcake(t, o = {}) {
  const g = insBegin(o.bg || '#d8d2cc'), cx = 96, cy = 74, fl = o.flame ?? 1;
  if (o.room !== false) { const gr = g.createLinearGradient(0, 0, 0, 108); gr.addColorStop(0, '#e6e2e0'); gr.addColorStop(1, '#b8b2b4'); g.fillStyle = gr; g.fillRect(0, 0, 192, 108); for (let k = 0; k < 9; k++) insPix(g, k * 26 - 6, 0, 2, 108, 'rgba(160,150,160,.25)'); }
  /* papel rizado */
  g.fillStyle = '#f2ece6'; g.beginPath(); g.moveTo(cx - 22, cy - 6); g.lineTo(cx + 22, cy - 6); g.lineTo(cx + 16, cy + 22); g.lineTo(cx - 16, cy + 22); g.fill();
  for (let k = -20; k <= 20; k += 4) insPix(g, cx + k * .8, cy - 5, 1, 26, '#d6cec4');
  /* glaseado rosa en remolino */
  g.fillStyle = '#f4a6c6'; g.beginPath(); g.ellipse(cx, cy - 10, 25, 10, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(cx, cy - 18, 18, 8, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(cx, cy - 25, 10, 6, 0, 0, TAU); g.fill();
  g.fillStyle = '#ffd2e4'; insPix(g, cx - 14, cy - 14, 8, 2, '#ffd2e4'); insPix(g, cx - 8, cy - 22, 6, 2, '#ffd2e4');
  for (let k = 0; k < 9; k++) insPix(g, cx - 18 + hsh(k, 3) * 36, cy - 26 + hsh(k, 4) * 18, 2, 1, cssc([[228, 64, 64], [244, 222, 80], [92, 188, 96], [76, 142, 222]][k % 4]));
  /* vela: rayada blanca y rosa; llama que tiembla */
  insPix(g, cx - 2, cy - 48, 4, 20, '#fafafa'); for (let k = 0; k < 4; k++) insPix(g, cx - 2, cy - 46 + k * 5, 4, 2, '#e86a9a'); insPix(g, cx, cy - 51, 1, 3, '#222');
  if (fl > 0) {
    const fk = Math.sin(t * 13) * .8 + Math.sin(t * 7.3) * .6, h = 12 * fl;
    const gl = g.createRadialGradient(cx, cy - 56, 1, cx, cy - 56, 40); gl.addColorStop(0, `rgba(255,214,140,${.45 * fl})`); gl.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gl; g.fillRect(0, 0, 192, 108);
    g.fillStyle = '#ffb648'; g.beginPath(); g.moveTo(cx + fk, cy - 52 - h); g.quadraticCurveTo(cx + 5, cy - 54, cx, cy - 50); g.quadraticCurveTo(cx - 5, cy - 54, cx + fk, cy - 52 - h); g.fill();
    g.fillStyle = '#fff6d0'; g.beginPath(); g.ellipse(cx + fk * .3, cy - 54, 1.6, 3, 0, 0, TAU); g.fill();
  } else if (o.smoke !== undefined) { for (let k = 0; k < 6; k++) { const a = o.smoke - k * .25; if (a < 0) continue; g.fillStyle = `rgba(200,200,210,${.5 * Math.exp(-a)})`; g.beginPath(); g.arc(cx + Math.sin(a * 3 + k) * 4, cy - 54 - a * 18, 1.5 + a * 2, 0, TAU); g.fill(); } }
  insEnd(o.a ?? 1);
}
/* ---------- retrato grande (el llanto): el retrato del diálogo a pantalla, con el fondo apagado ---------- */
function retratoGrande(id, f, o = {}) {
  const c = elencoFace(id, f), s = Math.floor(H * (o.k ?? .78) / c.height), x = Math.round(W * (o.x ?? .5) - c.width * s / 2), y = Math.round(H - c.height * s + (o.dy ?? 0) * s);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.drawImage(c, x, y, c.width * s, c.height * s); ctx.restore(); T0();
}
