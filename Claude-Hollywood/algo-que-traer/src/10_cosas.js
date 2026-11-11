/* =====================================================================
   ALGO QUE TRAER · UTILERÍA: los personajes en el mundo, lo que hace Tito (ciruelas, agujas, martillo, pan, tarros),
   el caso de A.G.U.A. (lupa, monedas, huellas cuadradas, envoltorios, el disfraz de Don Tarifa, la Manguera de bolsillo
   y lo que escupe), la feria (puestos, pancarta, AGUA GRATIS) y los insertos (título de mimbre, etiqueta, cortinillas,
   tablero de pistas, sello y cartel final)
   ===================================================================== */
const AQ = {};
/* encuadre con la cámara adelantada a z = cz (el tamaño del sujeto no cambia: el zoom se compensa) */
const frc = (x, z, zoom, yc, sy = 30, dx = 0, cz = 0) => frz(x, z, zoom * (z - cz) / z, yc, sy, dx, cz);
/* un cámara alta (planos generales de la Ribera): mira el punto (x, yc, z) desde la altura cy */
const frh = (x, z, zoom, yc, sy = 30, cy = -420, cz = 0) => ({ x, y: cy, z: cz, zoom, ty: sy - (yc - cy) * FOC * zoom / (z - cz) });
/* un personaje con su sombra y su marca (para los diálogos): o.h = alto de la marca; o.shadow = false para no tener sombra; o.zs = otra z para ordenarlo (subido a una escalera) */
const ALTO = { tito: 72, tarifa: 180, ramiro: 40, pipa: 64, prospero: 120, teo: 96, valeria: 80, hortensia: 96, paz: 84, lola: 84, fermin: 60, beige: 120, severino: 70, rosa: 96, tetera: 67, secamanos: 90 };
function actor(put_, id, f, x, y, z, o = {}) { put_(o.zs ?? z - .3, () => { if (o.shadow !== false) pxShadow(id, x, z, y); pxDraw(id, f, x + (o.dx ?? 0), y, z, { flip: o.flip, a: o.a, rot: o.rot, k: o.k }); if (!o.noMark) posMark(id, x, y, z, o.h ?? ALTO[id] ?? 70); if (o.after) o.after(); }); }
/* el temblor de Fermín (px de mundo, función de t) */
const trem = (t, k) => k ? (Math.sin(t * 61) * 1.4 + Math.sin(t * 37.3) * .8) * k : 0;   // la misma de «¡Tiembla, Fermín!»
/* andar de Tito: pasitos alternos (y un saltito al llegar) */
const titoWalk = (t, moving) => moving ? walk(t, .22) : {};
/* ---------- lo que hace Tito ---------- */
/* ciruelas que caen del árbol a la cesta (de t0 a t0+1.2), en el mundo */
function plumsFall(t, t0, x0, z, tx, ty) { for (let i = 0; i < 9; i++) { const st = t0 + i * .11, u = clamp((t - st) / .7); if (t < st || u >= 1) continue; const xa = x0 + (hsh(i, 1) - .5) * 260, ya = -260 - hsh(i, 2) * 120, p = PJ(lerp(xa, tx, u), lerp(ya, -ty, u * u), z - 4), s = PS(z);
  ctx.fillStyle = 'rgb(128,62,146)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 8 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(p[0] - 2 * s, p[1] - 3 * s, 2 * s, 0, TAU); ctx.fill(); } }
/* las agujas de tejer que trabajan solas sobre Tito y la bufanda que va saliendo */
function agujas(t, x, y, z, len, col = [214, 56, 60]) { const p = PJ(x, -y, z), s = PS(z), a = Math.sin(t * 9) * .25;
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(p[0] + sd * 8 * s, p[1]); ctx.rotate(sd * (.5 + a * sd)); ctx.strokeStyle = 'rgb(200,200,210)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -46 * s); ctx.stroke(); ctx.fillStyle = 'rgb(236,90,120)'; ctx.beginPath(); ctx.arc(0, -46 * s, 3 * s, 0, TAU); ctx.fill(); ctx.restore(); }
  const L = len * s; ctx.fillStyle = cssc(col); ctx.fillRect(p[0] - 10 * s, p[1], 20 * s, L); ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 6; k < len; k += 12) ctx.fillRect(p[0] - 10 * s, p[1] + k * s, 20 * s, 3 * s); }
/* el martillo que golpea (hit 0…1 dentro de cada golpe) */
function martillo(t, x, y, z, per = .45) { const ph = (t % per) / per, a = ph < .25 ? -1.1 + ph / .25 * 1.5 : .4 - (ph - .25) / .75 * 1.5, p = PJ(x, -y, z), s = PS(z);
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.fillStyle = 'rgb(150,104,62)'; ctx.fillRect(-2 * s, -40 * s, 4 * s, 40 * s); ctx.fillStyle = 'rgb(110,112,122)'; ctx.fillRect(-12 * s, -46 * s, 24 * s, 9 * s); ctx.restore(); }
/* un tarro de mermelada en el mundo (label: la etiqueta escrita a mano) */
function jamJar(x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1);
  /* el vidrio con la mermelada dentro: oscuro en los cantos, el brillo de la ventana y el reflejo del borde */
  const gr = ctx.createLinearGradient(p[0] - 10 * s, 0, p[0] + 10 * s, 0); gr.addColorStop(0, 'rgb(96,22,44)'); gr.addColorStop(.35, 'rgb(162,46,78)'); gr.addColorStop(.7, 'rgb(140,36,66)'); gr.addColorStop(1, 'rgb(80,16,36)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(p[0] - 10 * s, p[1] - 24 * s, 20 * s, 24 * s, 3 * s); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(p[0] - 7 * s, p[1] - 21 * s, 2.4 * s, 15 * s); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(p[0] + 5 * s, p[1] - 20 * s, 1.2 * s, 12 * s); ctx.fillStyle = 'rgba(255,220,230,.35)'; ctx.fillRect(p[0] - 9 * s, p[1] - 24 * s, 18 * s, 1.4 * s);
  /* el trapito de cuadros atado con cordel, que cae por los lados */
  ctx.fillStyle = 'rgb(250,240,220)'; ctx.beginPath(); ctx.moveTo(p[0] - 13 * s, p[1] - 22 * s); ctx.lineTo(p[0] - 11 * s, p[1] - 31 * s); ctx.lineTo(p[0] + 11 * s, p[1] - 31 * s); ctx.lineTo(p[0] + 13 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 25 * s); ctx.lineTo(p[0] - 9 * s, p[1] - 25 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(214,56,60,.85)'; for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) if ((k + j) % 2 === 0) ctx.fillRect(p[0] - 11 * s + k * 5.5 * s, p[1] - 31 * s + j * 3 * s, 2.8 * s, 3 * s);
  ctx.fillStyle = 'rgba(120,80,50,.9)'; ctx.fillRect(p[0] - 10 * s, p[1] - 25.5 * s, 20 * s, 1.3 * s);
  ctx.fillStyle = 'rgb(250,248,236)'; ctx.fillRect(p[0] - 7 * s, p[1] - 16 * s, 14 * s, 8 * s); ctx.fillStyle = 'rgba(80,60,60,.6)'; ctx.fillRect(p[0] - 5 * s, p[1] - 13.5 * s, 10 * s, .9 * s); ctx.fillRect(p[0] - 5 * s, p[1] - 11 * s, 7 * s, .9 * s);
  if (o.wet) { ctx.fillStyle = 'rgba(120,96,70,.5)'; ctx.fillRect(p[0] - 10 * s, p[1] - 8 * s, 20 * s, 8 * s); ctx.fillStyle = 'rgba(220,236,250,.7)'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(p[0] + (k - 1) * 6 * s, p[1] - (6 + k * 5) * s, 1 * s, 0, TAU); ctx.fill(); } } }
/* hogazas en la pala, saliendo del horno */
function hogazas(x, y, z, n) { const s = PS(z); for (let i = 0; i < n; i++) { const p = PJ(x + i * 30 - (n - 1) * 15, -y, z); ctx.fillStyle = 'rgb(206,146,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 14 * s, 9 * s, 0, PI, TAU); ctx.fill(); ctx.fillRect(p[0] - 14 * s, p[1] - 8 * s, 28 * s, 8 * s); ctx.strokeStyle = 'rgb(150,96,50)'; ctx.lineWidth = Math.max(.5, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] - 6 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 4 * s, p[1] - 8 * s); ctx.stroke(); } }
/* el cucharón que remueve la olla (interior) */
function cucharon(t, x, y, z) { const p = PJ(x, -y, z), s = PS(z), a = t * 3; ctx.strokeStyle = 'rgb(170,170,180)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(a) * 16 * s, p[1] + Math.sin(a) * 4 * s); ctx.lineTo(p[0] + Math.cos(a) * 10 * s, p[1] - 50 * s); ctx.stroke(); }
/* una nota musical que sube (Tito tararea; la radio) */
function notas(t, x, y, z, n = 3, col = '#f3ead6') { const p = toPx(PJ(x, -y, z)), c = Math.max(2, Math.round(PS(z) * U * 2.2)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const ph = (t * .6 + i / n) % 1; ctx.globalAlpha = Math.sin(ph * PI); const x = p[0] + Math.sin(ph * 6 + i) * 8 * c, y = p[1] - ph * 26 * c; ctx.fillStyle = col; ctx.fillRect(x, y, 3 * c, 2 * c); ctx.fillRect(x + 2 * c, y - 7 * c, c, 8 * c); ctx.fillRect(x + 3 * c, y - 7 * c, 2 * c, c); if (i % 2) { ctx.fillRect(x + 5 * c, y - 1 * c, 3 * c, 2 * c); ctx.fillRect(x + 7 * c, y - 8 * c, c, 8 * c); ctx.fillRect(x + 3 * c, y - 8 * c, 5 * c, c); } } ctx.restore(); T0(); }
/* la radio del alféizar (Radio Medialuna 88.8): caja rosa con dial; on = suena */
function radioPx(t, x, y, z, on) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(236,120,168)'; ctx.beginPath(); ctx.roundRect(p[0] - 22 * s, p[1] - 30 * s, 44 * s, 30 * s, 5 * s); ctx.fill(); ctx.fillStyle = 'rgb(250,236,214)'; ctx.fillRect(p[0] - 16 * s, p[1] - 24 * s, 18 * s, 18 * s); ctx.fillStyle = 'rgb(60,40,50)'; for (let k = 0; k < 3; k++) ctx.fillRect(p[0] - 14 * s, p[1] - 21 * s + k * 5 * s, 14 * s, 1.4 * s);
  ctx.fillStyle = 'rgb(250,214,80)'; ctx.beginPath(); ctx.arc(p[0] + 11 * s, p[1] - 15 * s, 5 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(160,160,170)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] + 16 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 26 * s, p[1] - 56 * s); ctx.stroke();
  if (on) { ctx.strokeStyle = 'rgba(255,240,200,.7)'; for (let k = 0; k < 3; k++) { const ph = (t * 1.5 + k / 3) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.arc(p[0] + 26 * s, p[1] - 56 * s, (4 + ph * 16) * s, -1.2, .2); ctx.stroke(); } ctx.globalAlpha = 1; } }
/* ---------- el caso: lupa, monedas, huellas, envoltorios ---------- */
/* la Lupa de agua: un aro de latón con un cristal azulado que hace olas (en el mundo, a la altura y) */
function lupa(t, x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), R = 16 * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? -.5);
  ctx.fillStyle = 'rgb(110,70,40)'; ctx.fillRect(-2.5 * s, R, 5 * s, 22 * s); ctx.fillStyle = 'rgba(150,220,250,.35)'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(.6, s); for (let k = 0; k < 2; k++) { ctx.beginPath(); for (let i = -6; i <= 6; i++) { const xx = i / 6 * R * .7, yy = -R * .2 + k * R * .4 + Math.sin(i + t * 6) * 1.6 * s; i === -6 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); }
  ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = Math.max(1, 3.4 * s); ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke(); ctx.restore(); }
/* una moneda de un almadólar (brilla de vez en cuando) */
function moneda(t, x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k, sh = Math.max(0, Math.sin(t * 3 + x)); ctx.fillStyle = 'rgb(214,168,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 2 * s, 9 * s, 3.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,214,110)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 3 * s, 7 * s, 2.6 * s, 0, 0, TAU); ctx.fill();
  if (sh > .9) { ctx.fillStyle = 'rgba(255,255,240,.95)'; const q = [p[0] + 4 * s, p[1] - 6 * s]; ctx.fillRect(q[0] - 5 * s, q[1] - .6 * s, 10 * s, 1.2 * s); ctx.fillRect(q[0] - .6 * s, q[1] - 5 * s, 1.2 * s, 10 * s); } }
/* huellas cuadradas (las patitas de Don Tarifa): de A a B, de dos en dos */
function huellas(A, B, n, a = .8) { for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = lerp(A[0], B[0], u), z = lerp(A[1], B[1], u), s = PS(z); for (const [dx, dz] of [[-18, 0], [18, 10]]) { const P = poly3([[x + dx - 4, -.4, z + dz + 4], [x + dx + 4, -.4, z + dz + 4], [x + dx + 4, -.4, z + dz - 4], [x + dx - 4, -.4, z + dz - 4]]); if (P) { ctx.fillStyle = `rgba(60,64,80,${a})`; ctx.fill(P); } } } }
/* un envoltorio de CHOCOBARRA · SINERGIA */
function envoltorio(x, y, z, rot = .3) { const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(70,90,170)'; ctx.fillRect(-16 * s, -5 * s, 32 * s, 10 * s); ctx.fillStyle = 'rgb(250,214,80)'; ctx.fillRect(-10 * s, -3 * s, 20 * s, 6 * s); ctx.fillStyle = 'rgb(200,200,210)'; ctx.beginPath(); ctx.moveTo(-16 * s, -5 * s); ctx.lineTo(-22 * s, -8 * s); ctx.lineTo(-22 * s, 8 * s); ctx.lineTo(-16 * s, 5 * s); ctx.fill(); ctx.restore(); }
/* ---------- lo robado ---------- */
function molinillo(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(130,84,54)'; ctx.fillRect(p[0] - 14 * s, p[1] - 26 * s, 28 * s, 26 * s); ctx.fillStyle = 'rgb(176,120,80)'; ctx.fillRect(p[0] - 14 * s, p[1] - 26 * s, 28 * s, 4 * s); ctx.fillStyle = 'rgb(196,170,90)'; ctx.beginPath(); ctx.moveTo(p[0] - 12 * s, p[1] - 26 * s); ctx.lineTo(p[0] + 12 * s, p[1] - 26 * s); ctx.lineTo(p[0] + 6 * s, p[1] - 38 * s); ctx.lineTo(p[0] - 6 * s, p[1] - 38 * s); ctx.fill();
  ctx.strokeStyle = 'rgb(60,60,66)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 38 * s); ctx.lineTo(p[0], p[1] - 44 * s); ctx.lineTo(p[0] + 16 * s, p[1] - 44 * s); ctx.stroke(); ctx.fillStyle = 'rgb(60,40,30)'; ctx.beginPath(); ctx.arc(p[0] + 16 * s, p[1] - 44 * s, 3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(p[0] - 4 * s, p[1] - 14 * s, 8 * s, 4 * s); }
function regadera(x, y, z, k = 1, flip) { const p = PJ(x, -y, z), s = PS(z) * k * (flip ? -1 : 1), sa = Math.abs(s); ctx.fillStyle = 'rgb(90,160,110)'; ctx.beginPath(); ctx.roundRect(p[0] - 14 * sa, p[1] - 26 * sa, 28 * sa, 26 * sa, 4 * sa); ctx.fill(); ctx.strokeStyle = 'rgb(90,160,110)'; ctx.lineWidth = Math.max(1, 4 * sa); ctx.beginPath(); ctx.moveTo(p[0] + 12 * s, p[1] - 12 * sa); ctx.lineTo(p[0] + 34 * s, p[1] - 34 * sa); ctx.stroke(); ctx.beginPath(); ctx.arc(p[0] - 4 * s, p[1] - 30 * sa, 10 * sa, PI, TAU); ctx.stroke();
  ctx.fillStyle = 'rgb(70,130,90)'; ctx.beginPath(); ctx.ellipse(p[0] + 36 * s, p[1] - 36 * sa, 5 * sa, 3 * sa, -.7, 0, TAU); ctx.fill(); }
function acordeon(t, x, y, z, k = 1, sq = 0) { const p = PJ(x, -y, z), s = PS(z) * k, w = (28 + sq * 10 * Math.sin(t * 8)) * s; ctx.fillStyle = 'rgb(200,50,60)'; ctx.fillRect(p[0] - w / 2 - 10 * s, p[1] - 30 * s, 10 * s, 30 * s); ctx.fillRect(p[0] + w / 2, p[1] - 30 * s, 10 * s, 30 * s);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? 'rgb(240,232,214)' : 'rgb(60,50,56)'; ctx.fillRect(p[0] - w / 2 + i * w / 7, p[1] - 28 * s, w / 7, 26 * s); } ctx.fillStyle = 'rgb(250,248,240)'; for (let i = 0; i < 4; i++) ctx.fillRect(p[0] + w / 2 + 2 * s, p[1] - 26 * s + i * 6 * s, 5 * s, 3 * s); }
/* ---------- Don Tarifa: el disfraz (toldo a rayas y cartel GRATIS) y lo que escupe ---------- */
function disfrazTarifa(t, x, z, k, off = 0) { if (k <= 0) return; const s = PS(z), top = PJ(x + off, -195, z - 6), w = 96 * s; ctx.save(); ctx.globalAlpha = k;
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(236,92,124)'; ctx.beginPath(); ctx.moveTo(top[0] - w + i * w / 4, top[1]); ctx.lineTo(top[0] - w + (i + 1) * w / 4, top[1]); ctx.lineTo(top[0] - w + (i + 1) * w / 4 + 4 * s, top[1] + 26 * s); ctx.lineTo(top[0] - w + i * w / 4 + 4 * s, top[1] + 26 * s); ctx.fill(); }
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(236,92,124)'; ctx.beginPath(); ctx.arc(top[0] - w + (i + .5) * w / 4 + 4 * s, top[1] + 26 * s, w / 8, 0, PI); ctx.fill(); }
  const c = PJ(x + off, -110, z - 8); ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(c[0] - 46 * s, c[1] - 22 * s, 92 * s, 44 * s); ctx.strokeStyle = 'rgb(236,92,124)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(c[0] - 46 * s, c[1] - 22 * s, 92 * s, 44 * s);
  ctx.fillStyle = 'rgb(236,92,124)'; ctx.font = `${Math.max(4, 17 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CHUCHES', c[0], c[1] - 8 * s); ctx.font = `${Math.max(4, 22 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('¡GRATIS!', c[0], c[1] + 10 * s); ctx.restore(); }
/* lo que escupe por la trampilla (de t0 en adelante): [dibujo, x final, z final] */
const ESCUPE = [['molinillo', -90, -60], ['regadera', 80, -70], ['acordeon', -20, -110], ['tarro', 110, -150], ['monedas', 30, -190], ['bufanda', -110, -170]];
function escupe(t, t0, x, y, z, land = () => 0) { ESCUPE.forEach(([kind, dx, dz], i) => { const st = t0 + i * .35, u = clamp((t - st) / .6); if (t < st) return; const xx = x + dx * sm(u), zz = z - 20 + dz * u, yy = lerp(y, land(zz), u) + hop(u, 90), r = (1 - clamp(u)) * 6;
  const K = 1.7; if (kind === 'molinillo') molinillo(xx, yy, zz, K); else if (kind === 'regadera') regadera(xx, yy, zz, K); else if (kind === 'acordeon') acordeon(t, xx, yy, zz, K); else if (kind === 'tarro') jamJar(xx, yy, zz, { k: K }); else if (kind === 'bufanda') { const p = PJ(xx, -yy, zz), s = PS(zz) * K; ctx.fillStyle = 'rgb(80,130,220)'; ctx.fillRect(p[0] - 14 * s, p[1] - 6 * s, 28 * s, 6 * s); }
  else for (let k = 0; k < 6; k++) moneda(t, xx + (k - 3) * 20 + Math.sin(k * 2) * 8, Math.max(0, yy + hop(clamp(u * 1.2 - k * .05), 30)), zz + (k % 2) * 10, K); void r; }); }
/* la Manguera de bolsillo: un cilindro amarillo con boquilla; el chorro va de A a B (px de dispositivo) */
function manguera(x, y, z, flip) { const p = PJ(x, -y, z), s = PS(z) * (flip ? -1 : 1), sa = Math.abs(s); ctx.fillStyle = 'rgb(250,206,60)'; ctx.beginPath(); ctx.roundRect(p[0] - 8 * sa, p[1] - 6 * sa, 16 * sa, 12 * sa, 3 * sa); ctx.fill(); ctx.fillStyle = 'rgb(70,140,210)'; ctx.fillRect(p[0] + (flip ? -16 : 8) * sa, p[1] - 3 * sa, 8 * sa, 6 * sa); }
function chorro(t, A, B, k = 1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx); ctx.translate(A[0], A[1]); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(170,220,255,${.9 * k})`); g.addColorStop(1, `rgba(220,240,255,${.7 * k})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -4 * U); ctx.quadraticCurveTo(L * .5, -9 * U - Math.sin(t * 30) * 2 * U, L, -16 * U); ctx.lineTo(L, 16 * U); ctx.quadraticCurveTo(L * .5, 9 * U, 0, 4 * U); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${.8 * k})`; for (let i = 0; i < 26; i++) { const ph = (t * 3 + i / 26) % 1; ctx.beginPath(); ctx.arc(ph * L, Math.sin(i * 7 + t * 20) * (4 + ph * 14) * U, (1.5 + hsh(i, 2) * 2.5) * U, 0, TAU); ctx.fill(); }
  ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 18; i++) { const ph = (t * 2.2 + i / 18) % 1, a = hsh(i, 5) * TAU; ctx.fillStyle = `rgba(210,236,255,${k * (1 - ph)})`; ctx.beginPath(); ctx.arc(B[0] + Math.cos(a) * ph * 60 * U, B[1] + Math.sin(a) * ph * 40 * U - ph * 20 * U, 3 * U * (1 - ph), 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* chispitas de cortocircuito (px) */
function chispas(t, x, y, n = 10, k = 1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const ph = (t * 4 + hsh(i, 1)) % 1, a = hsh(i, 2) * TAU; ctx.strokeStyle = `rgba(255,${200 + hsh(i, 3) * 55 | 0},120,${k * (1 - ph)})`; ctx.lineWidth = 2 * U; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * ph * 30 * U, y + Math.sin(a) * ph * 30 * U); ctx.lineTo(x + Math.cos(a) * (ph * 30 + 8) * U, y + Math.sin(a) * (ph * 30 + 8) * U); ctx.stroke(); } ctx.restore(); T0(); }
/* ---------- la feria ---------- */
/* un puesto: mostrador con género, toldo a rayas y cartel colgado (x centro, z frente; col = [a, b] de las rayas) */
const PUESTOS = [
  { id: 'pan', x: -1350, z: 1420, sign: 'PAN · TEO Y ROSA', col: [[236, 160, 70], [250, 240, 220]], goods: 'pan' },
  { id: 'cafe', x: -700, z: 1480, sign: 'CAFÉ · MOLIENDA', col: [[120, 70, 50], [250, 236, 214]], goods: 'cafe' },
  { id: 'plantas', x: 700, z: 1480, sign: 'PLANTONES · LA RESERVA', col: [[90, 160, 100], [240, 248, 230]], goods: 'plantas' },
  { id: 'lana', x: 1350, z: 1420, sign: 'LANA · HOTEL MEDIALUNA', col: [[150, 110, 190], [250, 240, 250]], goods: 'lana' },
  { id: 'sellos', x: 2000, z: 1100, sign: 'SELLOS · SEVERINO', col: [[200, 160, 60], [250, 246, 226]], goods: 'sellos' },
  { id: 'juegos', x: -2000, z: 1100, sign: 'JUGUETES · LOS ULLOA', col: [[190, 160, 230], [246, 240, 252]], goods: 'juegos' } ];
function puesto(t, P) { const z = P.z, s = PS(z), w = 260, x0 = P.x - w / 2, x1 = P.x + w / 2, out = P.x < 0 ? -1 : 1;
  /* nada flota: la sombra suave del toldo en el suelo y la de contacto del mostrador */
  sombraContacto(x0 - 14, x1 + 14, z - 34, z + 74, { r: 46, a: .22 }); sombraContacto(x0, x1, z, z + 70, { r: 12, a: .5 });
  /* una caja de madera con paja al lado de fuera (lo que sobra del género) */
  { const cx = out > 0 ? x1 + 12 : x0 - 62, B = { x0: cx, x1: cx + 50, y0: -38, y1: 0, z0: z + 18, z1: z + 62 }; sombraContacto(B.x0, B.x1, B.z0, B.z1, { r: 8, a: .45 }); box3(B, { front: [168, 122, 76], top: [214, 186, 120], left: [136, 96, 58], right: [136, 96, 58] });
    ctx.strokeStyle = 'rgba(70,44,24,.6)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); for (const y of [-13, -26]) { const a = PJ(B.x0, y, B.z0), b = PJ(B.x1, y, B.z0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    ctx.fillStyle = 'rgba(236,206,120,.9)'; for (let k = 0; k < 7; k++) { const q = PJ(B.x0 + 4 + k * 7, -38, B.z0 + 4); ctx.fillRect(q[0], q[1] - (2 + hsh(k, P.x) * 4) * s, 1.2 * s, (2 + hsh(k, P.x) * 4) * s); } }
  /* el mostrador: tablero de madera y una falda de tela a rayas con sus pliegues */
  box3({ x0, x1, y0: -95, y1: 0, z0: z, z1: z + 70 }, { front: shc(P.col[0], -.15), top: [236, 226, 206], left: shc(P.col[0], -.3), right: shc(P.col[0], -.3) });
  const n = 12, sw = w / n;
  for (let i = 0; i < n; i++) { const xa = x0 + i * sw, xb = xa + sw, c = i % 2 ? shc(P.col[1], -.04) : shc(P.col[0], -.08), hem = (k) => -4 - Math.sin(t * 1.6 + i * 1.3 + k) * 1.5 - (k ? 0 : 3),
      Q = poly3([[xa, -88, z - 1], [xb, -88, z - 1], [xb, hem(1), z - 1], [(xa + xb) / 2, hem(0) + 4, z - 1], [xa, hem(1), z - 1]]); if (!Q) continue;
    const A = PJ(xa, -50, z - 1), B = PJ(xb, -50, z - 1), gr = ctx.createLinearGradient(A[0], 0, B[0], 0); gr.addColorStop(0, cssc(shc(c, -.16))); gr.addColorStop(.4, cssc(shc(c, .06))); gr.addColorStop(1, cssc(shc(c, -.22))); ctx.fillStyle = gr; ctx.fill(Q); }
  { const P1 = poly3([[x0, -95, z - 2], [x1, -95, z - 2], [x1, -86, z - 2], [x0, -86, z - 2]]); if (P1) { ctx.fillStyle = 'rgb(150,104,66)'; ctx.fill(P1); } const a = PJ(x0, -95, z - 2), b = PJ(x1, -95, z - 2), c = PJ(x0, -86, z - 2); ctx.fillStyle = 'rgba(255,236,200,.45)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1, 1.2 * s)); ctx.fillStyle = 'rgba(40,24,14,.35)'; ctx.fillRect(a[0], c[1], b[0] - a[0], Math.max(1, 3 * s)); }
  /* la sombra del toldo sobre el tablero (al fondo) */
  { const S_ = poly3([[x0, -95.5, z + 34], [x1, -95.5, z + 34], [x1, -95.5, z + 70], [x0, -95.5, z + 70]]); if (S_) { ctx.fillStyle = 'rgba(40,30,40,.14)'; ctx.fill(S_); } }
  /* los palos: redondos, con su luz */
  for (const dx of [-w / 2 + 6, w / 2 - 6]) cil3([P.x + dx, 0, z + 4], [P.x + dx, -250, z + 4], 3.2, [140, 104, 72]);
  /* el género sobre el mostrador */
  for (let i = 0; i < 6; i++) { const x = P.x - w / 2 + 26 + i * 42, y = 95, zz = z + 30;
    if (P.goods === 'pan') hogazas(x, y, zz, 1);
    else if (P.goods === 'cafe') { const p = PJ(x, -y, zz), k = PS(zz); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(p[0] - 7 * k, p[1] - 14 * k, 14 * k, 14 * k); ctx.fillStyle = 'rgb(120,70,50)'; ctx.fillRect(p[0] - 7 * k, p[1] - 14 * k, 14 * k, 3 * k); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 16 * k); ctx.quadraticCurveTo(p[0] + 4 * k * Math.sin(t * 2 + i), p[1] - 24 * k, p[0], p[1] - 32 * k); ctx.stroke(); }
    else if (P.goods === 'plantas') { const p = PJ(x, -y, zz), k = PS(zz); ctx.fillStyle = 'rgb(196,110,70)'; ctx.fillRect(p[0] - 9 * k, p[1] - 14 * k, 18 * k, 14 * k); ctx.fillStyle = 'rgb(90,160,80)'; for (const a of [-.6, 0, .6]) { ctx.beginPath(); ctx.ellipse(p[0] + a * 10 * k, p[1] - 22 * k, 5 * k, 9 * k, a, 0, TAU); ctx.fill(); } }
    else if (P.goods === 'lana') { const p = PJ(x, -y, zz), k = PS(zz); ctx.fillStyle = cssc(ORI_LCOL[i % 6]); ctx.beginPath(); ctx.arc(p[0], p[1] - 10 * k, 10 * k, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p[0], p[1] - 10 * k, 6 * k, 0, 2.6); ctx.stroke(); }
    else if (P.goods === 'sellos') { const p = PJ(x, -y, zz), k = PS(zz); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(p[0] - 12 * k, p[1] - 4 * k, 24 * k, 4 * k); ctx.fillStyle = 'rgb(200,60,60)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 10 * k, 5 * k, 0, TAU); ctx.fill(); }
    else { const p = PJ(x, -y, zz), k = PS(zz); ctx.fillStyle = cssc(ORI_LCOL[(i + 2) % 6]); ctx.beginPath(); ctx.arc(p[0], p[1] - 7 * k, 7 * k, 0, TAU); ctx.fill(); } }
  /* el toldo: una lona inclinada (más clara hacia delante, con sus costuras) y el faldón de ondas que mueve el aire */
  const y0 = -250, y1 = -210, za = z + 70, zb = z - 30;
  for (let i = 0; i < 8; i++) { const xa = x0 - 10 + i * (w + 20) / 8, xb = xa + (w + 20) / 8, col = i % 2 ? P.col[1] : P.col[0], Q = poly3([[xa, y0, za], [xb, y0, za], [xb, y1, zb], [xa, y1, zb]]);
    if (Q) { const A = PJ(xa, y0, za), B = PJ(xa, y1, zb), gr = ctx.createLinearGradient(0, A[1], 0, B[1]); gr.addColorStop(0, cssc(shc(col, -.12))); gr.addColorStop(1, cssc(shc(col, .08))); ctx.fillStyle = gr; ctx.fill(Q); }
    const fl = Math.sin(t * 2.1 + i * .9) * 1.6, c = PJ((xa + xb) / 2, y1 + fl, zb), r = (xb - xa) / 2 * PS(zb);
    ctx.fillStyle = cssc(shc(col, -.05)); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, PI); ctx.fill(); ctx.fillStyle = 'rgba(40,30,40,.18)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, .2, PI - .2); ctx.arc(c[0], c[1] + r * .2, r * .8, PI - .3, .3, true); ctx.fill(); }
  ctx.strokeStyle = 'rgba(40,30,40,.18)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); for (let i = 1; i < 8; i++) { const xa = x0 - 10 + i * (w + 20) / 8, A = PJ(xa, y0, za), B = PJ(xa, y1, zb); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); } ctx.stroke();
  { const A = PJ(x0 - 10, y1, zb), B = PJ(x1 + 10, y1, zb); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(A[0], A[1] - Math.max(1, 1.5 * s), B[0] - A[0], Math.max(1, 1.5 * s)); }
  /* el cartel: tabla colgada de dos cordeles, con su canto y su sombra en la falda */
  const c = PJ(P.x, -180, zb + 2), k = PS(zb), cy = PJ(P.x, y1, zb)[1];
  ctx.strokeStyle = 'rgba(80,60,40,.8)'; ctx.lineWidth = Math.max(1, 1.2 * k); ctx.beginPath(); for (const dx of [-90, 90]) { ctx.moveTo(c[0] + dx * k, c[1] - 14 * k); ctx.lineTo(c[0] + dx * .9 * k, cy + 8 * k); } ctx.stroke();
  ctx.fillStyle = 'rgba(30,24,30,.18)'; ctx.fillRect(c[0] - 106 * k, c[1] + 16 * k, 220 * k, 5 * k);
  ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(c[0] - 110 * k, c[1] - 14 * k, 220 * k, 28 * k); ctx.fillStyle = 'rgba(120,90,60,.18)'; ctx.fillRect(c[0] - 110 * k, c[1] + 10 * k, 220 * k, 4 * k);
  ctx.strokeStyle = cssc(shc(P.col[0], -.3)); ctx.lineWidth = Math.max(1, 2 * k); ctx.strokeRect(c[0] - 110 * k, c[1] - 14 * k, 220 * k, 28 * k);
  ctx.fillStyle = cssc(shc(P.col[0], -.35)); ctx.font = `${Math.max(4, 19 * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.sign, c[0], c[1] + 1 * k);
  /* GRATIS, a tiza en una pizarrita colgada de la falda */
  const g = PJ(P.x + 90, -108, z - 2); ctx.fillStyle = 'rgb(46,58,50)'; ctx.fillRect(g[0] - 30 * s, g[1] - 11 * s, 60 * s, 22 * s); ctx.strokeStyle = 'rgb(150,104,66)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.strokeRect(g[0] - 30 * s, g[1] - 11 * s, 60 * s, 22 * s);
  ctx.fillStyle = 'rgba(240,240,226,.92)'; ctx.font = `${Math.max(4, 14 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('GRATIS', g[0], g[1] + s); }
/* la pancarta del balcón: «FERIA DEL REGALO» (txt2 = la segunda línea) */
function pancarta(t, txt1, txt2) { const z = PZ.BAL.z0 - 6, a = PJ(-420, -560, z), b = PJ(420, -470, z), s = PS(z), sw = Math.sin(t * 1.3) * 3 * s;
  ctx.fillStyle = 'rgb(250,244,226)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], a[1]); ctx.lineTo(b[0], b[1] + sw); ctx.quadraticCurveTo((a[0] + b[0]) / 2, b[1] + 10 * s + sw, a[0], b[1] + sw); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgb(214,56,60)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.stroke(); ctx.fillStyle = 'rgb(214,56,60)'; ctx.font = `${Math.max(4, 44 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt1, (a[0] + b[0]) / 2, a[1] + 30 * s);
  if (txt2) { ctx.fillStyle = 'rgb(60,90,150)'; ctx.font = `${Math.max(4, 22 * s)}px "Bebas Neue", sans-serif`; ctx.fillText(txt2, (a[0] + b[0]) / 2, a[1] + 66 * s); } }
/* Don Tarifa en la feria: con lazo y cartel AGUA GRATIS (vasos de agua delante) */
function aguaGratis(t, x, z) { const c = PJ(x, -215, z - 6), s = PS(z); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(c[0] - 60 * s, c[1] - 18 * s, 120 * s, 36 * s); ctx.strokeStyle = 'rgb(70,150,230)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(c[0] - 60 * s, c[1] - 18 * s, 120 * s, 36 * s);
  ctx.fillStyle = 'rgb(70,150,230)'; ctx.font = `${Math.max(4, 24 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AGUA GRATIS', c[0], c[1] + 1 * s);
  const r = PJ(x, -170, z - 7); ctx.fillStyle = 'rgb(236,92,124)'; ctx.beginPath(); ctx.ellipse(r[0] - 12 * s, r[1], 12 * s, 7 * s, -.4, 0, TAU); ctx.ellipse(r[0] + 12 * s, r[1], 12 * s, 7 * s, .4, 0, TAU); ctx.fill(); ctx.fillRect(r[0] - 4 * s, r[1] - 4 * s, 8 * s, 8 * s); }
/* ---------- insertos a pantalla completa ---------- */
/* el título con letras de mimbre trenzado sobre el río (u = 0…1 lo que se ha trenzado) */
function tituloMimbre(t, t0, t1) { const k = insK(), u = clamp((t - t0) / 2.2), out = clamp((t1 - t) / .6), s = 'Algo que traer';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; ctx.font = `${Math.round(140 * k)}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const x = W / 2, y = H * .42;
  ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(60,36,20,.55)'; ctx.lineWidth = 16 * k; ctx.strokeText(s, x + 4 * k, y + 6 * k);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * (.14 + u * .74), H); ctx.clip();
  const g = ctx.createLinearGradient(0, y - 70 * k, 0, y + 70 * k); g.addColorStop(0, 'rgb(240,200,136)'); g.addColorStop(1, 'rgb(186,130,74)'); ctx.fillStyle = g; ctx.fillText(s, x, y);
  ctx.globalCompositeOperation = 'source-atop'; ctx.strokeStyle = 'rgba(120,76,40,.5)'; ctx.lineWidth = 3 * k; for (let i = -40; i < 80; i++) { const xx = i * 18 * k; ctx.beginPath(); ctx.moveTo(xx, y - 90 * k); ctx.lineTo(xx + 60 * k, y + 90 * k); ctx.stroke(); } for (let j = -4; j < 5; j++) { ctx.beginPath(); ctx.moveTo(0, y + j * 16 * k); ctx.lineTo(W, y + j * 16 * k + 6 * k); ctx.stroke(); }
  ctx.restore(); ctx.restore(); T0();
  titleText('una película de Almagre', W / 2, H * .58, 30 * k, `rgba(255,244,226,${sm(clamp((t - t0 - 1.6) / .8)) * out})`, { font: '"Playfair Display", serif', weight: 700 }); }
/* la etiqueta de cerca: «Para un vecino · Tito», escrita a mano en un tarro (u: 0…1 lo escrito) */
function insertoEtiqueta(t, t0, t1, wet) { const k = insK(), u = wet ? 1 : clamp((t - t0 - .4) / 1.6), out = clamp((t1 - t) / .4), inn = clamp((t - t0) / .4); fill(wet ? '#3a4440' : '#6a3a2c');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out * inn; const cx = W / 2, cy = H * .52;
  const g = ctx.createLinearGradient(cx - 300 * k, 0, cx + 300 * k, 0); g.addColorStop(0, 'rgb(110,24,50)'); g.addColorStop(.3, 'rgb(170,44,76)'); g.addColorStop(1, 'rgb(90,20,40)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(cx - 300 * k, cy - 330 * k, 600 * k, 700 * k, 50 * k); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(cx - 250 * k, cy - 300 * k, 30 * k, 600 * k);
  ctx.fillStyle = wet ? 'rgb(214,206,186)' : 'rgb(250,244,226)'; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.03); ctx.fillRect(-230 * k, -120 * k, 460 * k, 240 * k); ctx.strokeStyle = 'rgb(214,56,60)'; ctx.lineWidth = 4 * k; ctx.strokeRect(-216 * k, -106 * k, 432 * k, 212 * k);
  ctx.beginPath(); ctx.rect(-230 * k, -120 * k, 460 * k * u, 240 * k); ctx.clip(); ctx.fillStyle = 'rgb(70,50,60)'; ctx.font = `700 ${Math.round(58 * k)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Para un vecino', 0, -30 * k); ctx.font = `700 ${Math.round(48 * k)}px "Caveat", cursive`; ctx.fillText('— Tito ♥', 40 * k, 46 * k); ctx.restore();
  if (wet) { ctx.fillStyle = 'rgba(120,96,70,.35)'; ctx.beginPath(); ctx.ellipse(cx + 120 * k, cy + 80 * k, 140 * k, 60 * k, .3, 0, TAU); ctx.fill(); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(180,220,250,.7)'; ctx.beginPath(); ctx.ellipse(cx - 200 * k + i * 80 * k, cy - 200 * k + ((t * 60 + i * 50) % 400) * k, 5 * k, 9 * k, 0, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgb(250,240,220)'; ctx.fillRect(cx - 320 * k, cy - 400 * k, 640 * k, 80 * k); ctx.fillStyle = 'rgb(214,56,60)'; for (let i = 0; i < 16; i++) ctx.fillRect(cx - 320 * k + i * 40 * k, cy - 400 * k, 20 * k, 20 * k);
  ctx.restore(); T0(); }
/* cortinilla de capítulo: fondo de color, una línea pequeña y una grande que entran (style 'agua' | 'ribera' | 'cerrado') */
function cortinilla(t, t0, t1, small, big, style) { const k = insK(), u = t - t0, out = clamp((t1 - t) / .35), A = style === 'agua' ? ['#0f2a2a', '#7fe0d0'] : style === 'cerrado' ? ['#2a0f12', '#ffd84a'] : ['#2c3a26', '#ffe0a0'];
  fill(A[0]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out;
  ctx.strokeStyle = cssc([255, 255, 255], .06); ctx.lineWidth = 2; for (let i = 0; i < 18; i++) { const r = ((u * 120 + i * 60) % 1100) * k; ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, TAU); ctx.stroke(); }
  if (style === 'agua') { ctx.fillStyle = A[1]; ctx.beginPath(); const c = [W / 2, H * .2], s = 40 * k; ctx.moveTo(c[0], c[1] - s); ctx.bezierCurveTo(c[0] + s * .7, c[1], c[0] + s * .7, c[1] + s * .8, c[0], c[1] + s * .8); ctx.bezierCurveTo(c[0] - s * .7, c[1] + s * .8, c[0] - s * .7, c[1], c[0], c[1] - s); ctx.fill(); }
  ctx.restore(); T0();
  const p = Math.max(2, Math.round(H / 200)), a1 = clamp(u / .3), a2 = clamp((u - .6) / .3); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out;
  if (small) { const s = small.slice(0, Math.floor(u * 22)); ctx.globalAlpha = out * a1; pxText(ctx, s, W / 2 - small.length * 3 * p, H * .36, p, '#f3ead6'); }
  ctx.globalAlpha = out * a2; for (const [i, line] of big.entries()) { const pp = p * 2, s = line.slice(0, Math.max(0, Math.floor((u - .6 - i * .5) * 18))); pxText(ctx, s, W / 2 - line.length * 3 * pp, H * (.46 + i * .1), pp, A[1]); }
  ctx.restore(); T0(); }
/* el tablero de pistas: corcho, tres fotos (moneda, envoltorio, huellas) y el hilo rojo hasta la interrogación */
function tableroPistas(t, t0, t1) { const k = insK(), u = t - t0, out = clamp((t1 - t) / .35); fill('#5a3a24');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; ctx.fillStyle = 'rgb(176,128,80)'; ctx.fillRect(W * .08, H * .1, W * .84, H * .8); for (let i = 0; i < 400; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '120,80,50' : '210,170,120'},.35)`; ctx.fillRect(W * .08 + hsh(i, 2) * W * .84, H * .1 + hsh(i, 3) * H * .8, 3 * k, 3 * k); }
  const cards = [[.24, .32, 'LA MONEDA', -.06], [.5, .26, 'EL ENVOLTORIO', .04], [.76, .34, 'LAS HUELLAS', -.03]], target = [W * .5, H * .7];
  cards.forEach(([cx, cy, lab, rot], i) => { const a = clamp((u - .2 - i * .5) / .3); if (a <= 0) return; ctx.save(); ctx.globalAlpha = out * a; ctx.translate(W * cx, H * cy); ctx.rotate(rot); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(-130 * k, -110 * k, 260 * k, 220 * k); ctx.fillStyle = 'rgb(210,220,226)'; ctx.fillRect(-114 * k, -94 * k, 228 * k, 150 * k);
    ctx.save(); ctx.translate(0, -20 * k); if (i === 0) { ctx.fillStyle = 'rgb(214,168,60)'; ctx.beginPath(); ctx.arc(0, 0, 46 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,214,110)'; ctx.beginPath(); ctx.arc(0, 0, 38 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,120,40)'; ctx.font = `700 ${50 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1', 0, 3 * k); }
    else if (i === 1) { ctx.rotate(.2); ctx.fillStyle = 'rgb(70,90,170)'; ctx.fillRect(-80 * k, -24 * k, 160 * k, 48 * k); ctx.fillStyle = 'rgb(250,214,80)'; ctx.fillRect(-56 * k, -14 * k, 112 * k, 28 * k); ctx.fillStyle = 'rgb(70,90,170)'; ctx.font = `${22 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CHOCOBARRA', 0, 1 * k); }
    else for (let r = 0; r < 3; r++) for (const dx of [-30, 20]) { ctx.fillStyle = 'rgb(60,64,80)'; ctx.fillRect((dx + r * 10 - 30) * k, (-40 + r * 30) * k, 16 * k, 16 * k); }
    ctx.restore(); ctx.fillStyle = 'rgb(40,36,40)'; ctx.font = `700 ${26 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lab, 0, 84 * k); ctx.fillStyle = 'rgb(214,56,60)'; ctx.beginPath(); ctx.arc(0, -102 * k, 8 * k, 0, TAU); ctx.fill(); ctx.restore();
    const ls = clamp((u - 1.6 - i * .3) / .5); if (ls > 0) { ctx.strokeStyle = 'rgb(214,40,50)'; ctx.lineWidth = 3 * k; ctx.beginPath(); const a0 = [W * cx, H * cy - 100 * k]; ctx.moveTo(a0[0], a0[1]); ctx.lineTo(lerp(a0[0], target[0], ls), lerp(a0[1], target[1] - 60 * k, ls)); ctx.stroke(); } });
  const qa = clamp((u - 2.6) / .4); if (qa > 0) { ctx.globalAlpha = out * qa; ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(target[0] - 80 * k, target[1] - 70 * k, 160 * k, 150 * k); ctx.fillStyle = 'rgb(214,40,50)'; ctx.font = `${120 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', target[0], target[1] + 6 * k);
    ctx.fillStyle = 'rgb(40,36,40)'; ctx.font = `700 ${30 * k}px "Caveat", cursive`; ctx.fillText('Algo que cobra. Algo de Sinergia. Algo con patas cuadradas.', W / 2, H * .9 - 10 * k); }
  ctx.restore(); T0(); }
/* el sello de CASO CERRADO que cae sobre la imagen */
function selloCerrado(t, t0) { const u = t - t0; if (u < 0) return; const k = insK(), sc = 1 + 2.2 * Math.max(0, 1 - u / .18), a = clamp(u / .1); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .9; ctx.translate(W / 2, H * .5); ctx.rotate(-.18); ctx.scale(sc, sc);
  ctx.strokeStyle = 'rgb(200,40,46)'; ctx.lineWidth = 10 * k; ctx.strokeRect(-330 * k, -80 * k, 660 * k, 160 * k); ctx.fillStyle = 'rgb(200,40,46)'; ctx.font = `${120 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CASO CERRADO', 0, 8 * k); ctx.restore(); T0(); }
/* el cartel final: el río de noche con farolillos y el reparto en fila */
function cartelFinAlgo(t, t0, t1) { const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2)); fill('#0f1424');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f1530'); g.addColorStop(.6, '#2a2f58'); g.addColorStop(1, '#14182c'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { const x = W * (.05 + i * .068), y = H * .12 + Math.sin(i * 1.3) * 14 * k + Math.sin(t + i) * 3 * k, c = ORI_LCOL[i % 6], gr = ctx.createRadialGradient(x, y, 0, x, y, 40 * k); gr.addColorStop(0, cssc(shc(c, .5), .9)); gr.addColorStop(1, cssc(c, 0)); ctx.fillStyle = gr; ctx.fillRect(x - 40 * k, y - 40 * k, 80 * k, 80 * k); ctx.fillStyle = cssc(shc(c, .4)); ctx.beginPath(); ctx.ellipse(x, y, 11 * k, 10 * k, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(40,30,30,.7)'; ctx.lineWidth = 2 * k; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = W * i / 40; ctx.lineTo(x, H * .1 + Math.sin(i / 40 * PI) * 0 + Math.sin(i * .5) * 2 * k); } ctx.stroke(); ctx.restore(); T0();
  const a1 = sm(clamp((u - .3) / 1.2)), a2 = sm(clamp((u - 1.8) / 1.2)), a3 = sm(clamp((u - 3.2) / 1.2));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a1 * out; ctx.font = `${Math.round(96 * k)}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const gg = ctx.createLinearGradient(0, H * .28, 0, H * .38); gg.addColorStop(0, 'rgb(240,200,136)'); gg.addColorStop(1, 'rgb(196,140,80)'); ctx.fillStyle = gg; ctx.fillText('Algo que traer', W / 2, H * .32); ctx.restore(); T0();
  titleText('La Feria del Regalo · la Ribera de Almagre', W / 2, H * .44, 30 * k, `rgba(255,236,206,${a2 * out})`, { font: '"Playfair Display", serif', weight: 700 });
  const ids = [['tito', { happy: true, fill: 'todo', scarf: true }], ['pipa', { happy: true }], ['prospero', { happy: true, sash: true }], ['ramiro', { spy: true, feet: true, shades: true }], ['rosa', { happy: true }], ['tetera', { happy: true }], ['teo', { happy: true }], ['valeria', { happy: true }], ['hortensia', { happy: true }], ['paz', { happy: true }], ['lola', { happy: true }], ['fermin', { happy: true }], ['beige', { party: true, laugh: true }], ['severino', { happy: true }], ['tarifa', { laugh: true }], ['secamanos', { happy: true }], ['pituca', { laugh: true }]];
  const c = Math.max(2, Math.round(H / 330)); ids.forEach(([id, f], i) => { const ai = sm(clamp((u - 2.6 - i * .1) / .6)); blitPx(elencoCanvas(id, f), W * (.07 + i * .86 / (ids.length - 1)), H * .7 + (i % 2) * 6 * k, c * (id === 'tarifa' ? .7 : 1), { a: ai * out }); });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a3 * out * .9;
  ['Tito Mimbre llegó con la cesta vacía · Almagre se la llenó', 'Con Ramiro Lagos en el Expediente A.G.U.A. y Don Tarifa, que ahora reparte agua gratis', 'Dibujo, voces y música hechos solo con código · Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.8 + i * .045), p, '#f3ead6'));
  ctx.restore(); T0(); }
