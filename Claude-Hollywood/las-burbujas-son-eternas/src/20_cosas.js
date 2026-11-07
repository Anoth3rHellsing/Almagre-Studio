/* =====================================================================
   LAS BURBUJAS SON ETERNAS · LAS COSAS DE LA PELÍCULA (sufijo CB) · todo en coordenadas del mundo salvo que se diga «pantalla»
   · la burbuja (burbujaCB): pompa de jabón precalculada en la carga (velo + brillos fijos y el aro iridiscente que gira con t), con o sin
     alguien dentro (o.who), con burbujitas (o.gas) y la animación de reventar (o.pop: el aro se rompe en gotitas que caen); burbujasCB
     dibuja una lista ordenada por z; enjambreCB es el enjambre que sale del pitorro del sifón;
   · el chorro de seltz (chorroCB) con su cabeza que avanza, la espuma, las gotitas y la salpicadura en el blanco; la espuma que rebosa
     (espumaCB); el vaso de Tarifa (vasoCB, vasoManoCB); el barquito de papel de Pipa (barquitoCB);
   · la fuente nueva (fuenteNuevaCB): la placa AGUAS DE ALMAGRE, la tubería de cobre con la llave de rueda, el gas en el pilón, el géiser
     con su lluvia sobre la plaza y el segundo caño CON GAS del epílogo (cartelCondeCB); la lluvia en pantalla (lluviaCB); las burbujitas
     que suben de una superficie de agua (aguaConGasCB); el remolino del que se hunde (glupCB); el paño gris del Club (panoCB);
   · el HUD de la pelea (pantalla): el manómetro grande (manometroCB) y las bandas rojas ¡CUIDADO! JEFE (cuidadoJefeCB).
   Las pinturas de la carga viven en CBU (CBX ya existe en la cabina del Medialuna).
   ===================================================================== */
const CBU = {};
/* ---------- la pompa: dos texturas por tamaño (256 y 512 px): el velo con los dos brillos (fijo) y el aro iridiscente (gira) ---------- */
function burbujaPaintCB(N) {
  const R = N / 2, velo = mk(N, N), g = velo.getContext('2d');
  /* el velo: casi nada en el centro, un poco más de película hacia el borde (reflejo del cielo) */
  let gr = g.createRadialGradient(R, R, 0, R, R, R); gr.addColorStop(0, 'rgba(255,255,255,.02)'); gr.addColorStop(.72, 'rgba(236,246,255,.045)'); gr.addColorStop(.93, 'rgba(226,240,255,.13)'); gr.addColorStop(.985, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(R, R, R, 0, TAU); g.fill();
  /* los dos brillos: el grande arriba a la izquierda (un arco que sigue la curva) y el pequeño abajo a la derecha; desenfocados una vez */
  const br = mk(N, N), b = br.getContext('2d'); b.filter = `blur(${N / 64}px)`; b.lineCap = 'round';
  b.strokeStyle = 'rgba(255,255,255,.95)'; b.lineWidth = N * .055; b.beginPath(); b.arc(R, R, R * .78, PI * 1.12, PI * 1.42); b.stroke();
  b.strokeStyle = 'rgba(255,255,255,.5)'; b.lineWidth = N * .022; b.beginPath(); b.arc(R, R, R * .68, PI * 1.2, PI * 1.36); b.stroke();
  b.strokeStyle = 'rgba(255,255,255,.8)'; b.lineWidth = N * .035; b.beginPath(); b.arc(R, R, R * .8, PI * .18, PI * .3); b.stroke();
  b.fillStyle = 'rgba(255,255,255,.55)'; b.beginPath(); b.ellipse(R * 1.42, R * 1.36, N * .035, N * .022, -.8, 0, TAU); b.fill();
  g.drawImage(br, 0, 0);
  /* el aro: una corona fina con el arcoíris de la película de jabón (magenta, oro, verde, cian, violeta, dos vueltas), más fuerte en el borde */
  const aro = mk(N, N), a = aro.getContext('2d'), cg = a.createConicGradient(0, R, R), C = ['rgba(255,120,200,1)', 'rgba(255,214,120,1)', 'rgba(150,240,170,1)', 'rgba(120,220,255,1)', 'rgba(190,150,255,1)'];
  for (let k = 0; k <= 10; k++) cg.addColorStop(k / 10, C[k % 5]);
  a.fillStyle = cg; a.beginPath(); a.arc(R, R, R, 0, TAU); a.arc(R, R, R * .8, 0, TAU, true); a.fill();
  a.globalCompositeOperation = 'destination-in'; gr = a.createRadialGradient(R, R, R * .8, R, R, R); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.45, 'rgba(0,0,0,.14)'); gr.addColorStop(.72, 'rgba(0,0,0,.22)'); gr.addColorStop(.86, 'rgba(0,0,0,.9)'); gr.addColorStop(.95, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  a.fillStyle = gr; a.fillRect(0, 0, N, N);
  /* el aro no brilla igual en todo el contorno: más vivo arriba a la izquierda y abajo a la derecha, apagado en los otros dos cuadrantes */
  a.globalCompositeOperation = 'destination-out'; const m = a.createConicGradient(-PI * .25, R, R); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(.25, 'rgba(0,0,0,.45)'); m.addColorStop(.5, 'rgba(0,0,0,0)'); m.addColorStop(.75, 'rgba(0,0,0,.45)'); m.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = m; a.fillRect(0, 0, N, N);
  return { velo, aro };
}
LOAD_MO.push(['Soplando las burbujas…', () => { CBU.b256 = burbujaPaintCB(256); CBU.b512 = burbujaPaintCB(512); }]);
/* una burbuja de radio r (cm) con el centro en (x, y altura, z). o: a (alfa), pop (0…1 revienta), who / f / flip / k / rot (quien va dentro),
   gas (0…1 burbujitas dentro). El aro gira despacio con t (cada burbuja con su fase, según dónde está). */
function burbujaCB(t, x, y, z, r, o = {}) {
  if (z - CAM.z < 10) return; const s = PS(z), p = PJ(x, -y, z), R = r * s; if (p[0] + R < -SW / 2 || p[0] - R > SW / 2 || p[1] + R < -520 || p[1] - R > 520) return;
  const a = o.a ?? 1, pop = clamp(o.pop ?? 0); if (a < .01 || pop >= 1) return;
  if (pop > 0) { burbujaPopCB(p, R, pop, a, x + z); return; }
  const Rpx = R * U; if (!CBU.b256) return;
  if (Rpx < 3.5) { ctx.save(); ctx.globalAlpha = a * .8; ctx.strokeStyle = 'rgba(236,246,255,.9)'; ctx.lineWidth = Math.max(.6, 1.2 / U); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.stroke(); ctx.restore(); return; }
  const B = Rpx > 150 ? CBU.b512 : CBU.b256;
  ctx.save(); ctx.globalAlpha = a;
  /* quien va dentro: el sprite a escala para que quepa, un poco inclinado, recortado al círculo */
  if (o.who && ELENCO[o.who]) { const c = elencoCanvas(o.who, o.f || {}), fit = R * 1.3 * (o.k ?? 1), cell = Math.max(1, Math.round(fit / Math.max(c.width, c.height) * U)), cx = (c.foot ?? c.width / 2) + .5;
    const P = toPx(p); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(P[0], P[1], Rpx * .97, 0, TAU); ctx.clip(); ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(P[0]), Math.round(P[1] + c.height * cell * .42)); if (o.rot) ctx.rotate(o.rot); if (o.flip) ctx.scale(-1, 1);
    ctx.drawImage(c, Math.round(-cx * cell), Math.round(-c.height * cell), c.width * cell, c.height * cell); ctx.restore(); T0(); ctx.globalAlpha = a; }
  /* burbujitas dentro (gas) */
  if (o.gas > .02) { const n = Math.round(4 + o.gas * 10); ctx.strokeStyle = `rgba(255,255,255,${.55 * o.gas})`; ctx.lineWidth = Math.max(.5, R * .012); for (let i = 0; i < n; i++) { const u = (t * (.25 + hsh(i, 2) * .3) + hsh(i, 3)) % 1, rr = Math.sqrt(hsh(i, 4)) * R * .7, an = hsh(i, 5) * TAU, bx = p[0] + Math.cos(an) * rr + Math.sin(t * 2 + i) * R * .02, by = p[1] + R * .75 - u * R * 1.5; if (Math.hypot(bx - p[0], by - p[1]) > R * .9) continue; ctx.beginPath(); ctx.arc(bx, by, R * (.025 + hsh(i, 6) * .03), 0, TAU); ctx.stroke(); } }
  ctx.drawImage(B.velo, p[0] - R, p[1] - R, R * 2, R * 2);
  ctx.translate(p[0], p[1]); ctx.rotate(t * .35 + hsh(x * .013 + z * .007, 9) * TAU); ctx.drawImage(B.aro, -R, -R, R * 2, R * 2);
  ctx.restore();
}
/* la burbuja que revienta (pop 0…1): un destello del aro que se abre y 9 gotitas que salen del contorno y caen (posición = f(pop), sin estado) */
function burbujaPopCB(p, R, pop, a, seed) { ctx.save(); ctx.globalAlpha = a;
  if (pop < .3) { const u = pop / .3; ctx.strokeStyle = `rgba(255,255,255,${.9 * (1 - u)})`; ctx.lineWidth = Math.max(.8, R * .05 * (1 - u)); ctx.beginPath(); ctx.arc(p[0], p[1], R * (1 + u * .25), 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + hsh(i, seed) * .5, v = .7 + hsh(i, seed + 1) * .7, gx = p[0] + Math.cos(an) * R * (1 + pop * v * 1.1), gy = p[1] + Math.sin(an) * R * (1 + pop * v * .6) + R * 1.6 * pop * pop, rr = R * (.05 + hsh(i, seed + 2) * .05) * (1 - pop * .6);
    ctx.fillStyle = `rgba(230,244,255,${.95 * (1 - pop)})`; ctx.beginPath(); ctx.arc(gx, gy, Math.max(.4, rr), 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - pop)})`; ctx.beginPath(); ctx.arc(gx - rr * .3, gy - rr * .3, Math.max(.3, rr * .4), 0, TAU); ctx.fill(); }
  ctx.restore(); }
/* varias burbujas [{x, y, z, r, o}] ordenadas por z (la más lejana primero): para efectos de pantalla llena fuera de la lista de profundidad */
function burbujasCB(t, lista) { for (const b of [...lista].sort((A, B) => B.z - A.z)) burbujaCB(t, b.x, b.y, b.z, b.r, b.o || {}); }
/* el enjambre que sale del pitorro del sifón desde t0: 20–40 burbujas pequeñas (r 8…30) que suben y se abren en abanico; cada una nace a su
   hora, sube frenando, se mece y revienta al final de o.dur (3 s). o.seed, o.n, o.vel (cm/s de salida). */
function enjambreCB(t, t0, x, y, z, o = {}) { const age = t - t0, dur = o.dur ?? 3, n = o.n ?? 30, vel = o.vel ?? 260, sd = o.seed ?? 1; if (age < 0 || age > dur + .4) return;
  const L = []; for (let i = 0; i < n; i++) { const h = k => hsh(i + sd * 53, k), nace = h(1) * dur * .35, a = age - nace; if (a < 0) continue; const vida = dur - nace + (h(2) - .5) * .4, pop = clamp((a - vida) / .35); if (pop >= 1) continue;
    const an = -PI / 2 + (h(3) - .5) * 1.9, v = vel * (.6 + h(4) * .8), k = 1.4, e = (1 - Math.exp(-k * a)) / k, r = 8 + h(5) * 22;
    L.push({ x: x + Math.cos(an) * v * e + Math.sin(a * 2.2 + i) * 8 * Math.min(1, a), y: y - Math.sin(an) * v * e * .7 + a * (30 + h(6) * 30), z: z + (h(7) - .5) * 160 * Math.min(1, a * 2), r, o: { pop, a: .95 } }); }
  burbujasCB(t, L); }
/* el chorro de seltz del pitorro (a = [x, y altura, z]) al blanco (b): un arco de agua blanca con espuma, gotitas que se desprenden, la cabeza que
   avanza en o.dur (0,35 s), el chorro estable hasta o.fin (1,2 s desde t0) y la cola que se retira; o.w grosor (14 cm), o.k (tamaño), o.arc (comba).
   Dibuja también la salpicadura en el blanco cuando la cabeza llega. */
function chorroCB(t, t0, a, b, o = {}) { const age = t - t0, dur = o.dur ?? .35, fin = o.fin ?? 1.2; if (age < 0 || age > fin + dur + .9) return;
  const w = (o.w ?? 14) * (o.k ?? 1), L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), arc = o.arc ?? L * .12, uH = clamp(age / dur), uT = clamp((age - fin) / dur), N = 18, pts = [];
  const zc = (a[2] + b[2]) / 2, s = PS(zc), pt = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * PI) * arc - u * u * 0, lerp(a[2], b[2], u)];
  if (uT < 1) { for (let i = 0; i <= N; i++) { const u = lerp(uT, uH, i / N), P = pt(u), wob = Math.sin(u * 14 - age * 40) * w * .12 * u; pts.push(PJ(P[0] + wob, -P[1], P[2])); }
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [ww, col] of [[1.9, 'rgba(226,244,255,.35)'], [1.2, 'rgba(240,250,255,.75)'], [.5, 'rgba(255,255,255,.95)']]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, w * s * ww); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
    /* la espuma: burbujitas que viajan por el chorro, y gotitas que se desprenden y caen */
    for (let i = 0; i < 14; i++) { const u = (hsh(i, 1) + age * 2.6) % 1; if (u < uT || u > uH) continue; const P = pt(u), q = PJ(P[0] + (hsh(i, 2) - .5) * w * .8, -P[1] - (hsh(i, 3) - .5) * w * .8, P[2]); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(q[0], q[1], (1 + hsh(i, 4) * 2) * s * (o.k ?? 1), 0, TAU); ctx.fill(); }
    for (let i = 0; i < 10; i++) { const u0 = hsh(i, 5) * .9, born = (hsh(i, 6) * .5), aa = ((age + born) % .5), P = pt(u0); if (u0 < uT || u0 > uH) continue; const side = hsh(i, 7) - .5, q = PJ(P[0] + side * 60 * aa, -(P[1] + 40 * aa - 490 * aa * aa), P[2] + side * 20); ctx.fillStyle = `rgba(214,238,255,${.9 * (1 - aa / .5)})`; ctx.fillRect(q[0], q[1], Math.max(1, 1.6 * s), Math.max(1, 3 * s)); }
    ctx.restore(); }
  /* la salpicadura en el blanco: una corona de gotas que sube y cae, y un plumero de espuma */
  const sa = age - dur; if (sa > 0 && sa < 1.1 + (fin - dur)) { const k = sa < (fin - dur) ? 1 : 1 - (sa - (fin - dur)) / 1.1, bs = PS(b[2]); if (k > .02) { const c = PJ(b[0], -b[1], b[2]); ctx.save(); ctx.globalAlpha = k;
    for (let i = 0; i < 12; i++) { const h = j => hsh(i, j + 11), per = .45 + h(1) * .3, aa = ((sa + h(2) * per) % per), vx = (h(3) - .5) * 260, vy = 120 + h(4) * 200, px = b[0] + vx * aa, py = b[1] + vy * aa - 490 * aa * aa; if (py < b[1] - 10) continue; const q = PJ(px, -py, b[2] + (h(5) - .5) * 40); ctx.fillStyle = `rgba(226,242,255,${.9 * (1 - aa / per)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (1.5 + h(6) * 2.5) * bs, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], (18 + Math.sin(t * 30) * 3) * bs * (o.k ?? 1), 7 * bs * (o.k ?? 1), 0, 0, TAU); ctx.fill(); ctx.restore(); } } }
/* espuma que crece y rebosa desde (x, y altura, z): un montón de burbujitas blancas en un domo de radio o.r (10) y alto o.h (8), con o.k 0…1
   cuánta hay (por defecto crece sola desde t0 en 1 s); por encima de .7 rebosa por los lados y chorrea. */
function espumaCB(t, t0, x, y, z, o = {}) { const age = t - t0; if (age < 0) return; const k = clamp(o.k ?? age / 1), r = o.r ?? 10, h = o.h ?? 8, s = PS(z); if (k < .02 || z - CAM.z < 10) return;
  const n = Math.round(10 + 46 * k); ctx.save(); ctx.lineWidth = Math.max(.5, .6 * s);
  for (let i = 0; i < n; i++) { const hh = j => hsh(i, j + 3), an = hh(1) * TAU, rr = Math.sqrt(hh(2)) * r * k, alt = Math.sqrt(Math.max(0, 1 - (rr / (r * k + .01)) ** 2)) * h * k, viva = (Math.floor(t * 5 + i) % 7) !== 0, br = (1.2 + hh(3) * 2.2) * (viva ? 1 : .6);
    const over = k > .7 && hh(4) < (k - .7) * 2, py = over ? y + alt - (t * 20 + hh(5) * 40) % (h + 30) : y + alt, px = over ? x + Math.cos(an) * r * (1 + hh(6) * .4) : x + Math.cos(an) * rr, pz = z + Math.sin(an) * rr * .5;
    const p = PJ(px, -py, pz); ctx.fillStyle = `rgba(255,255,255,${over ? .8 : .95})`; ctx.strokeStyle = 'rgba(190,216,236,.9)'; ctx.beginPath(); ctx.arc(p[0], p[1], br * s, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore(); }
/* ---------- el vaso de Tarifa: vidrio de 10 cm (× k); o.lleno 0…1 agua con gas; o.espuma 0…1 la corona de espuma; o.mano sin base ---------- */
function vasoPxCB(X, Y, hp, o = {}) {   /* en px de dispositivo: base centrada en (X, Y), alto hp */
  const w0 = hp * .34, w1 = hp * .44, lleno = clamp(o.lleno ?? 0), esp = clamp(o.espuma ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.lineJoin = 'round';
  const cup = () => { ctx.beginPath(); ctx.moveTo(X - w0, Y); ctx.lineTo(X + w0, Y); ctx.lineTo(X + w1, Y - hp); ctx.lineTo(X - w1, Y - hp); ctx.closePath(); };
  cup(); ctx.fillStyle = 'rgba(214,232,248,.42)'; ctx.fill();
  if (lleno > .02) { const yl = Y - hp * .92 * lleno, wl = lerp(w0, w1, .92 * lleno); ctx.beginPath(); ctx.moveTo(X - w0 + 1, Y - 1); ctx.lineTo(X + w0 - 1, Y - 1); ctx.lineTo(X + wl - 1, yl); ctx.lineTo(X - wl + 1, yl); ctx.closePath(); ctx.fillStyle = 'rgba(150,210,240,.8)'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 7; i++) { const u = (T * (.5 + hsh(i, 1) * .4) + hsh(i, 2)) % 1, bx = X + (hsh(i, 3) - .5) * w0 * 1.6, by = Y - 2 - u * hp * .9 * lleno; if (by < yl) continue; ctx.fillRect(bx, by, Math.max(1, hp * .05), Math.max(1, hp * .05)); }
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(X - wl + 1, yl, wl * 2 - 2, Math.max(1, hp * .03)); }
  ctx.strokeStyle = 'rgba(236,246,255,.95)'; ctx.lineWidth = Math.max(1, hp * .06); cup(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, hp * .035); ctx.beginPath(); ctx.moveTo(X - w1 * .72, Y - hp * .9); ctx.lineTo(X - w0 * .72, Y - hp * .15); ctx.stroke();
  if (!o.mano) { ctx.fillStyle = 'rgba(200,222,240,.8)'; ctx.fillRect(X - w0, Y - Math.max(1, hp * .07), w0 * 2, Math.max(1, hp * .07)); }
  if (esp > .02) { const n = Math.round(8 + esp * 14); for (let i = 0; i < n; i++) { const an = hsh(i, 7) * TAU, rr = Math.sqrt(hsh(i, 8)) * w1 * .95, alt = Math.sqrt(Math.max(0, 1 - (rr / (w1 + .1)) ** 2)) * hp * .28 * esp, bx = X + Math.cos(an) * rr, by = Y - hp - alt * (.3 + .7 * Math.abs(Math.sin(an))); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.strokeStyle = 'rgba(190,216,236,.9)'; ctx.lineWidth = Math.max(.5, hp * .02); ctx.beginPath(); ctx.arc(bx, by, (hp * .04 + hsh(i, 9) * hp * .05), 0, TAU); ctx.fill(); ctx.stroke(); } }
  ctx.restore(); T0(); }
function vasoCB(x, y, z, k = 1, o = {}) { if (z - CAM.z < 10) return; const P = toPx(PJ(x, -y, z)); vasoPxCB(P[0], P[1], 10 * k * PS(z) * U, o); }
/* el vaso en la mano de un sprite (a la altura de su mano, en el lado que mira); devuelve [x, y] en px de la boca del vaso */
function vasoManoCB(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .5, hy = C.y + C.h * c * (o.alto ?? .62), hp = (o.k ?? 1) * 10 / ELENCO[id].cell * c; vasoPxCB(hx, hy, hp, { ...o, mano: true }); return [hx, hy - hp]; }
/* el barquito de papel de Pipa: casco blanco con una raya roja y la vela triangular; o.hundido 0…1 (se inclina y baja), o.flota (cabecea con t), o.k */
function barquitoCB(t, x, y, z, o = {}) { if (z - CAM.z < 10) return; const s = PS(z) * (o.k ?? 1), hd = clamp(o.hundido ?? 0), bob = o.flota ? Math.sin(t * 2.2 + x * .01) * 1.2 : 0, p = PJ(x, -(y + bob - hd * 22), z);
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((o.flota ? Math.sin(t * 1.7 + x * .02) * .07 : 0) + hd * .9); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgb(248,246,240)'; ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(14, -6); ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(120,120,130,.6)'; ctx.lineWidth = .7; ctx.stroke();
  ctx.fillStyle = 'rgb(214,56,48)'; ctx.beginPath(); ctx.moveTo(-12.6, -4.4); ctx.lineTo(12.6, -4.4); ctx.lineTo(11.6, -2.8); ctx.lineTo(-11.6, -2.8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(252,250,246)'; ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(6.5, -6); ctx.lineTo(-6.5, -6); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(120,120,130,.6)'; ctx.stroke(); ctx.strokeStyle = 'rgba(160,160,170,.6)'; ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(0, -6); ctx.stroke();
  ctx.restore(); }
/* ---------- la fuente nueva: lo que esta película añade a la fuente de la plaza (PZ.FU: (0, z 1000), r 230, h 50) ---------- */
/* la placa de bronce AGUAS DE ALMAGRE en la cara de delante del pilón (la cara plana del octógono queda en z ≈ 787), la tubería de cobre que sale
   del suelo a la izquierda (x −300) con la llave de rueda (o.llave 0…1 abierta: la rueda gira), el gas en el pilón (o.gas 0…1), el géiser
   (o.geiser 0…1: la columna sube hasta 40 m y cae como lluvia sobre toda la plaza) y el segundo caño CON GAS del epílogo (o.conGas), a la derecha (x 300). */
function fuenteNuevaCB(t, put_, o = {}) { const F = PZ.FU, ZF = F.z - F.r * Math.cos(PI / 8) - 1.5, gas = clamp(o.gas ?? 0), gei = clamp(o.geiser ?? 0), llave = clamp(o.llave ?? 0), WY = F.h - 2;
  /* la placa */
  put_(ZF - .5, () => { if (ZF - CAM.z < 20) return; const s = PS(ZF), P = poly3([[-72, -42, ZF], [72, -42, ZF], [72, -12, ZF], [-72, -12, ZF]]); if (!P) return;
    ctx.fillStyle = 'rgb(126,92,52)'; ctx.fill(P); const Q = poly3([[-68, -39, ZF], [68, -39, ZF], [68, -15, ZF], [-68, -15, ZF]]); if (Q) { ctx.strokeStyle = 'rgba(230,196,130,.7)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.stroke(Q); }
    const c = PJ(0, -30, ZF); ctx.fillStyle = 'rgb(236,206,140)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(3, 13 * s)}px "Cinzel", serif`; ctx.fillText('AGUAS DE ALMAGRE', c[0], c[1] - 3 * s); ctx.font = `${Math.max(2, 6 * s)}px "Cinzel", serif`; ctx.fillStyle = 'rgba(236,206,140,.85)'; ctx.fillText('MANANTIAL DE LA RESERVA · MCMXCIV', c[0], c[1] + 8 * s); });
  /* la tubería de cobre y la llave de rueda */
  put_(F.z - 1, () => { const X = -300, Z = F.z, s = PS(Z); if (Z - CAM.z < 20) return; const cu = (a, b, w) => { ctx.strokeStyle = 'rgb(176,102,58)'; ctx.lineWidth = Math.max(1, w * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,214,170,.55)'; ctx.lineWidth = Math.max(.6, w * s * .3); ctx.beginPath(); ctx.moveTo(a[0] - w * s * .25, a[1]); ctx.lineTo(b[0] - w * s * .25, b[1]); ctx.stroke(); };
    ctx.lineCap = 'round'; const g0 = PJ(X, 0, Z), g1 = PJ(X, -70, Z), g2 = PJ(X + 6, -40, Z), g3 = PJ(X + 78, -40, Z); cu(g0, g1, 14); cu(g2, g3, 11);
    ctx.fillStyle = 'rgb(140,84,48)'; ctx.beginPath(); ctx.ellipse(g0[0], g0[1], 16 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(120,74,44)'; ctx.fillRect(g1[0] - 10 * s, g1[1] - 6 * s, 20 * s, 12 * s);
    /* la rueda: de frente, con cuatro radios que giran con la llave */
    const c = PJ(X, -74, Z - 12), R = 22 * s, rot = llave * 3.2; ctx.strokeStyle = 'rgb(188,112,62)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,214,170,.6)'; ctx.lineWidth = Math.max(.6, 1.5 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R - 1.5 * s, PI * 1.1, PI * 1.6); ctx.stroke();
    ctx.strokeStyle = 'rgb(176,102,58)'; ctx.lineWidth = Math.max(1, 3.5 * s); for (let k = 0; k < 4; k++) { const an = rot + k * PI / 2; ctx.beginPath(); ctx.moveTo(c[0] - Math.cos(an) * R, c[1] - Math.sin(an) * R); ctx.lineTo(c[0] + Math.cos(an) * R, c[1] + Math.sin(an) * R); ctx.stroke(); }
    ctx.fillStyle = 'rgb(150,90,50)'; ctx.beginPath(); ctx.arc(c[0], c[1], 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,220,180,.7)'; ctx.beginPath(); ctx.arc(c[0] - 1.5 * s, c[1] - 1.5 * s, 1.6 * s, 0, TAU); ctx.fill();
    if (o.conGas) cartelCondeCB(X, 38, Z - 16, .55, { txt: ['SIN GAS', '', 'gratis'] }); });
  /* el gas: el agua del pilón se pone blanca y suben burbujitas (encima de la fuente) */
  if (gas > .02) put_(F.z - 1, () => { if (F.z - F.r - CAM.z < 20) return; const s = PS(F.z), inn = octo(F.x, F.z, F.r - 28, -WY), P = poly3(inn); if (P) { ctx.fillStyle = `rgba(255,255,255,${.72 * gas})`; ctx.fill(P); ctx.strokeStyle = `rgba(255,255,255,${.6 * gas})`; ctx.lineWidth = Math.max(.6, 3 * s); ctx.stroke(P); }
    /* la espuma que hierve: burbujas gordas que nacen, crecen y se van; y las finas que suben */
    for (let i = 0; i < 40; i++) { const h = j => hsh(i, j + 40), per = .5 + h(1) * .5, u = ((t * 1.3 + h(2) * per) % per) / per, an = h(3) * TAU, rr = Math.sqrt(h(4)) * 180, p = PJ(F.x + Math.cos(an) * rr, -(WY + 1 + u * 6), F.z + Math.sin(an) * rr); ctx.strokeStyle = `rgba(255,255,255,${gas * (1 - u) * .95})`; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.arc(p[0], p[1], (2 + u * 7) * s, 0, TAU); ctx.stroke(); }
    aguaConGasCB(t, F.x - 180, F.x + 180, F.z - 180, F.z + 180, WY, gas, { n: 90, h: 30 }); });
  /* el géiser: la columna del centro sube hasta 40 m con el borde que ondea, la nube de arriba y la lluvia que cae en toda la plaza (tres franjas) */
  if (gei > .02) { put_(F.z, () => { const s = PS(F.z), top = 170 + 3830 * gei, c0 = PJ(F.x, -170, F.z), c1 = PJ(F.x, -top, F.z); ctx.save(); ctx.lineCap = 'round';
      for (const [ww, col] of [[3, `rgba(226,242,255,${.3 * gei})`], [1.7, `rgba(240,250,255,${.6 * gei})`], [.8, `rgba(255,255,255,${.9 * gei})`]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 26 * ww * s); ctx.beginPath(); for (let k = 0; k <= 16; k++) { const u = k / 16, yy = lerp(170, top, u), wob = Math.sin(u * 9 - t * 22) * 14 * u + Math.sin(u * 23 + t * 31) * 6 * u; const p = PJ(F.x + wob, -yy, F.z); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
      for (let i = 0; i < 12; i++) { const u = (hsh(i, 1) + t * 1.6) % 1, p = PJ(F.x + (hsh(i, 2) - .5) * 60 * (.5 + u), -lerp(170, top, u), F.z); ctx.fillStyle = `rgba(255,255,255,${.9 * gei * (1 - u * .5)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (6 + hsh(i, 3) * 10) * s, 0, TAU); ctx.fill(); }
      /* la nube de arriba: gotas que se abren en abanico y empiezan a caer */
      for (let i = 0; i < 18; i++) { const h = j => hsh(i, j + 7), aa = (t * .7 + h(1)) % 1, an = h(2) * TAU, R_ = aa * 900 * gei, p = PJ(F.x + Math.cos(an) * R_, -(top + 60 * gei * Math.sin(aa * PI) - aa * aa * 500 * gei), F.z + Math.sin(an) * R_ * .6); ctx.fillStyle = `rgba(236,248,255,${.8 * gei * (1 - aa)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (8 + h(3) * 14) * s, 0, TAU); ctx.fill(); }
      ctx.restore(); });
    for (const [za, zb] of [[300, 800], [800, 1300], [1300, 2600]]) put_((za + zb) / 2 + .2, () => { ctx.save(); ctx.strokeStyle = `rgba(214,236,255,${.6 * gei})`; ctx.lineCap = 'round';
      for (let i = 0; i < 70; i++) { const h = j => hsh(i + za, j), z = za + h(1) * (zb - za); if (z - CAM.z < 30) continue; const R_ = Math.sqrt(h(2)) * 2500 * gei, an = h(3) * TAU, x = F.x + Math.cos(an) * R_, zz = clamp(F.z + Math.sin(an) * R_, za, zb), per = .7 + h(4) * .4, u = ((t * 1.1 + h(5) * per) % per) / per, y = lerp(1500, 0, u), s = PS(zz), p = PJ(x, -y, zz), q = PJ(x, -y - 40, zz);
        ctx.lineWidth = Math.max(.8, 2.2 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); if (u > .93) { ctx.fillStyle = `rgba(230,244,255,${.6 * gei})`; ctx.beginPath(); ctx.ellipse(p[0], PJ(x, 0, zz)[1], (8 + (u - .93) * 200) * s, (3 + (u - .93) * 60) * s, 0, 0, TAU); ctx.fill(); } }
      ctx.restore(); }); }
  /* el epílogo: el segundo caño, a la derecha del pilón, con su cartelito y el hilo de agua con gas */
  if (o.conGas) put_(F.z - 2, () => { const X = 300, Z = F.z, s = PS(Z); if (Z - CAM.z < 20) return; ctx.lineCap = 'round'; const cu = (a, b, w) => { ctx.strokeStyle = 'rgb(176,102,58)'; ctx.lineWidth = Math.max(1, w * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,214,170,.55)'; ctx.lineWidth = Math.max(.6, w * s * .3); ctx.beginPath(); ctx.moveTo(a[0] - w * s * .25, a[1]); ctx.lineTo(b[0] - w * s * .25, b[1]); ctx.stroke(); };
    /* el poste, el brazo que vuela hasta encima del pilón y el caño que mira abajo (la punta en x 220, sobre el borde del pilón) */
    const g0 = PJ(X, 0, Z), g1 = PJ(X, -112, Z), g2 = PJ(X - 4, -108, Z), g3 = PJ(X - 76, -108, Z), g4 = PJ(X - 80, -104, Z), g5 = PJ(X - 80, -90, Z); cu(g0, g1, 12); cu(g2, g3, 10); cu(g4, g5, 10);
    ctx.fillStyle = 'rgb(140,84,48)'; ctx.beginPath(); ctx.ellipse(g0[0], g0[1], 14 * s, 4.5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(188,112,62)'; ctx.fillRect(g1[0] - 9 * s, g1[1] - 5 * s, 18 * s, 9 * s); ctx.fillStyle = 'rgb(120,74,44)'; ctx.fillRect(g5[0] - 7 * s, g5[1] - 3 * s, 14 * s, 5 * s);
    /* el hilo de agua con gas (o.conGas 0…1 cuánto cae) y la espuma donde toca el agua del pilón */
    const k = typeof o.conGas === 'number' ? clamp(o.conGas) : 1; if (k > .02) { for (let i = 0; i < 9; i++) { const u = (t * 1.4 + hsh(i, 1)) % 1, p = PJ(X - 80 + (hsh(i, 2) - .5) * 4, -(86 - u * (86 - WY)), Z); ctx.fillStyle = `rgba(240,250,255,${.9 * k})`; ctx.fillRect(p[0], p[1], Math.max(1, 2 * s), Math.max(1, 5 * s)); } const q = PJ(X - 80, -WY, Z); ctx.fillStyle = `rgba(255,255,255,${.6 * k})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], 14 * s, 4 * s, 0, 0, TAU); ctx.fill(); }
    cartelCondeCB(X, 70, Z - 14, 1); }); }
/* la lluvia en pantalla (gotas finas que caen), k 0…1; o.col ('200,214,240'), o.n (120), o.vel (1 = la de la lluvia; el géiser cae más recto) */
function lluviaCB(t, k = 1, o = {}) { if (k < .01) return; const n = Math.round((o.n ?? 120) * k), col = o.col ?? '200,214,240', vel = o.vel ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(${col},${.3 * clamp(k * 1.5)})`; ctx.lineWidth = Math.max(1, H / 900); ctx.beginPath();
  for (let i = 0; i < n; i++) { const x = ((hsh(i, 1) * W + t * 30 * vel) % W), y = ((hsh(i, 2) * H + t * 1000 * vel * (.8 + hsh(i, 3) * .4)) % H), L = (12 + hsh(i, 4) * 10) * H / 1000; ctx.moveTo(x, y); ctx.lineTo(x - 2 * vel, y + L); } ctx.stroke(); ctx.restore(); T0(); }
/* burbujitas que suben de una superficie de agua del mundo (el río, el estanque, el pilón): partículas blancas sin estado entre x0…x1 y z0…z1 a la
   altura y; k 0…1 densidad; o.n (60), o.h (altura que suben: 22 cm), o.col. */
function aguaConGasCB(t, x0, x1, z0, z1, y, k = 1, o = {}) { if (k < .02) return; const n = Math.round((o.n ?? 60) * k), hh = o.h ?? 22, col = o.col ?? '255,255,255'; ctx.save();
  for (let i = 0; i < n; i++) { const h = j => hsh(i + (x0 | 0), j), z = lerp(z0, z1, h(1)); if (z - CAM.z < 20) continue; const x = lerp(x0, x1, h(2)), per = .6 + h(3) * .6, u = ((t * 1.2 + h(4) * per) % per) / per, s = PS(z), p = PJ(x + Math.sin(u * 9 + i) * 2, -(y + u * hh), z), r = Math.max(.6, (1 + h(5) * 1.6) * s);
    ctx.fillStyle = `rgba(${col},${(.9 - u * .8) * clamp(k * 1.5)})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); if (u < .12) { ctx.fillStyle = `rgba(${col},${.5 * (1 - u / .12)})`; ctx.fillRect(p[0] - r * 1.5, p[1], r * 3, Math.max(.6, r * .5)); } }
  ctx.restore(); }
/* el remolino y el ¡GLUP! de quien se hunde en (x, y altura del agua, z): anillos que se abren, el embudo y burbujas que suben, durante 1,2 s */
function glupCB(t, t0, x, y, z) { const a = t - t0; if (a < 0 || a > 1.2 || z - CAM.z < 20) return; const s = PS(z), c = PJ(x, -y, z); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const u = (a - i * .18) / 1; if (u < 0 || u > 1) continue; ctx.strokeStyle = `rgba(236,248,255,${.8 * (1 - u)})`; ctx.lineWidth = Math.max(.8, 2.5 * s * (1 - u * .5)); ctx.beginPath(); ctx.ellipse(c[0], c[1], (10 + u * 90) * s, (3.5 + u * 30) * s, 0, 0, TAU); ctx.stroke(); }
  if (a < .7) { ctx.strokeStyle = `rgba(120,180,210,${.7 * (1 - a / .7)})`; ctx.lineWidth = Math.max(.8, 2 * s); ctx.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 30, an = u * TAU * 2.5 + a * 10, rr = (2 + u * 24) * s; const px = c[0] + Math.cos(an) * rr, py = c[1] + Math.sin(an) * rr * .35 - (1 - u) * 6 * s; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  for (let i = 0; i < 10; i++) { const h = j => hsh(i, j + 21), born = h(1) * .7, u = (a - born) / .5; if (u < 0 || u > 1) continue; const p = PJ(x + (h(2) - .5) * 40 + Math.sin(u * 8 + i) * 3, -(y + u * 26), z + (h(3) - .5) * 30); ctx.strokeStyle = `rgba(255,255,255,${.9 * (1 - u)})`; ctx.lineWidth = Math.max(.6, 1 * s); ctx.beginPath(); ctx.arc(p[0], p[1], (1.5 + h(4) * 3) * s, 0, TAU); ctx.stroke(); }
  ctx.restore(); }
/* un paño gris doblado sobre algo (el Club): cuelga desde (x, y altura del borde de arriba, z), w de ancho y h de alto, con la comba de arriba, los pliegues
   verticales y el dobladillo ondulado; o.a alfa, o.col ([150,150,156]) */
function panoCB(x, y, z, w, h, o = {}) { if (z - CAM.z < 20) return; const col = o.col ?? [150, 150, 156], s = PS(z), N = 10, top = [], bot = []; for (let k = 0; k <= N; k++) { const u = k / N, xx = x - w / 2 + u * w; top.push(PJ(xx, -(y - Math.sin(u * PI) * h * .06), z)); bot.push(PJ(xx, -(y - h + Math.sin(u * PI * 3 + 1) * h * .03 + (k % 2 ? 1 : -1) * h * .015), z)); }
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.beginPath(); top.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let k = N; k >= 0; k--) ctx.lineTo(bot[k][0], bot[k][1]); ctx.closePath(); const gr = ctx.createLinearGradient(top[0][0], 0, top[N][0], 0); gr.addColorStop(0, cssc(shc(col, -.18))); gr.addColorStop(.5, cssc(shc(col, .08))); gr.addColorStop(1, cssc(shc(col, -.12))); ctx.fillStyle = gr; ctx.fill();
  ctx.save(); ctx.clip(); for (let k = 1; k < 7; k++) { const u = (k + hsh(k, 3) * .4) / 7, a = PJ(x - w / 2 + u * w, -y, z), b = PJ(x - w / 2 + u * w + (hsh(k, 4) - .5) * w * .08, -(y - h), z); ctx.strokeStyle = k % 2 ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.16)'; ctx.lineWidth = Math.max(1, (3 + hsh(k, 5) * 5) * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore();
  /* el doblez de arriba: la tela viene doblada sobre sí misma (una banda más clara con su sombra debajo) */
  { const fy = y - h * .14, A = PJ(x - w / 2, -fy, z), Bq = PJ(x + w / 2, -fy, z); ctx.beginPath(); top.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineTo(Bq[0], Bq[1] + Math.sin(PI) * 0); for (let k = N; k >= 0; k--) { const u = k / N; const q = PJ(x - w / 2 + u * w, -(fy - Math.sin(u * PI) * h * .03), z); ctx.lineTo(q[0], q[1]); } ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = Math.max(.8, 1.4 * s); ctx.beginPath(); for (let k = 0; k <= N; k++) { const u = k / N, q = PJ(x - w / 2 + u * w, -(fy - Math.sin(u * PI) * h * .03), z); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = Math.max(.6, 1 * s); ctx.beginPath(); bot.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); }
/* el cartelito del epílogo (CON GAS · GRATIS · CORTESÍA DEL CONDE): una tarjeta de cartulina colgada de un cordel, con el centro en (x, y altura, z), × k.
   o.txt cambia las tres líneas. */
function cartelCondeCB(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; const s = PS(z) * k, p = PJ(x, -y, z), w = 44 * s, h = 30 * s, L = o.txt ?? ['CON GAS', 'GRATIS', 'cortesía del Conde']; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.04);
  ctx.strokeStyle = 'rgb(120,100,80)'; ctx.lineWidth = Math.max(.6, 1 * s); ctx.beginPath(); ctx.moveTo(-w * .3, -h / 2); ctx.lineTo(0, -h / 2 - 8 * s); ctx.lineTo(w * .3, -h / 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-w / 2 + 1.5 * s, -h / 2 + 2 * s, w, h); ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = 'rgb(200,60,50)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.strokeRect(-w / 2 + 2 * s, -h / 2 + 2 * s, w - 4 * s, h - 4 * s);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(40,40,56)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.fillText(L[0], 0, -h * .27); ctx.fillStyle = 'rgb(200,60,50)'; ctx.font = `${Math.max(3, 9 * s)}px "Bebas Neue", sans-serif`; ctx.fillText(L[1], 0, 0);
  ctx.fillStyle = 'rgb(60,56,70)'; ctx.font = `italic ${Math.max(2, 5.5 * s)}px "Playfair Display", serif`; ctx.fillText(L[2], 0, h * .3); ctx.restore(); }
/* ---------- el HUD de la pelea (pantalla) ---------- */
/* el manómetro grande, arriba al centro: esfera de latón con la aguja (bares 0…60), la escala en BARES con la zona roja por debajo de 20, el rótulo CONDE
   BURBUJA encima y el número grande al lado. o.a, o.x, o.y, o.r (0,09 H), o.tiembla (0…1: la aguja tiembla), o.rojo (false: sin zona roja), o.singas (false:
   sin el SIN GAS que parpadea cuando llega a 0). */
function manometroCB(t, bares, o = {}) { const a = o.a ?? 1; if (a < .01) return; const r = o.r ?? H * .09, X = o.x ?? W / 2, Y = o.y ?? H * .15, b = clamp(bares, 0, 60), px = Math.max(2, Math.round(H / 260)), ang = v => (135 + v / 60 * 270) * PI / 180;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.lineCap = 'round';
  /* el bisel de latón y la esfera de marfil */
  let gr = ctx.createLinearGradient(X - r, Y - r, X + r, Y + r); gr.addColorStop(0, 'rgb(250,224,150)'); gr.addColorStop(.5, 'rgb(190,140,60)'); gr.addColorStop(1, 'rgb(236,200,120)'); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.arc(X + r * .06, Y + r * .08, r * 1.12, 0, TAU); ctx.fill(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(X, Y, r * 1.12, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(120,86,40)'; ctx.beginPath(); ctx.arc(X, Y, r * .98, 0, TAU); ctx.fill(); gr = ctx.createRadialGradient(X - r * .3, Y - r * .3, r * .1, X, Y, r); gr.addColorStop(0, 'rgb(255,250,236)'); gr.addColorStop(1, 'rgb(226,212,180)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(X, Y, r * .92, 0, TAU); ctx.fill();
  /* la zona roja (0…20) y la escala */
  if (o.rojo !== false) { ctx.strokeStyle = 'rgba(220,50,40,.85)'; ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(X, Y, r * .74, ang(0), ang(20)); ctx.stroke(); }
  for (let v = 0; v <= 60; v += 5) { const big = v % 10 === 0, an = ang(v), r0 = r * (big ? .66 : .72), r1 = r * .8; ctx.strokeStyle = 'rgb(50,40,36)'; ctx.lineWidth = Math.max(1, r * (big ? .035 : .018)); ctx.beginPath(); ctx.moveTo(X + Math.cos(an) * r0, Y + Math.sin(an) * r0); ctx.lineTo(X + Math.cos(an) * r1, Y + Math.sin(an) * r1); ctx.stroke();
    if (big) { const s = String(v), p2 = Math.max(1, Math.round(r / 34)), w = s.length * 6 * p2; pxText(ctx, s, X + Math.cos(an) * r * .5 - w / 2 + p2 * .5, Y + Math.sin(an) * r * .5 - 5.5 * p2, p2, '#2a2420'); } }
  { const p3 = Math.max(1, Math.round(r / 40)), s3 = 'BARES', w3 = s3.length * 6 * p3; pxText(ctx, s3, X - w3 / 2 + p3 * .5, Y + r * .2, p3, '#5a4a3a'); }
  /* la aguja (con su temblor), el eje y el cristal */
  const tb = clamp(o.tiembla ?? 0), an = ang(b) + Math.sin(t * 61) * .06 * tb + Math.sin(t * 37) * .03 * tb; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = r * .07; ctx.beginPath(); ctx.moveTo(X - Math.cos(an) * r * .16 + r * .02, Y - Math.sin(an) * r * .16 + r * .03); ctx.lineTo(X + Math.cos(an) * r * .74 + r * .02, Y + Math.sin(an) * r * .74 + r * .03); ctx.stroke();
  ctx.strokeStyle = 'rgb(222,50,40)'; ctx.lineWidth = r * .06; ctx.beginPath(); ctx.moveTo(X - Math.cos(an) * r * .16, Y - Math.sin(an) * r * .16); ctx.lineTo(X + Math.cos(an) * r * .74, Y + Math.sin(an) * r * .74); ctx.stroke(); ctx.fillStyle = 'rgb(190,140,60)'; ctx.beginPath(); ctx.arc(X, Y, r * .1, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,40,30)'; ctx.beginPath(); ctx.arc(X, Y, r * .04, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = r * .08; ctx.beginPath(); ctx.arc(X, Y, r * .82, PI * 1.08, PI * 1.38); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = r * .05; ctx.beginPath(); ctx.arc(X, Y, r * .84, PI * .15, PI * .32); ctx.stroke();
  /* el rótulo encima y el número grande a la derecha */
  { const s1 = 'CONDE BURBUJA', w1 = s1.length * 6 * px, x1 = X - w1 / 2, y1 = Y - r * 1.12 - 13 * px; pxText(ctx, s1, x1 + px, y1 + px, px, '#000'); pxText(ctx, s1, x1, y1, px, '#ffd84a');
    const p2 = px * 2.4, s2 = String(Math.round(b)), x2 = X + r * 1.3, y2 = Y - 5.5 * p2; pxText(ctx, s2, x2 + p2 * .4, y2 + p2 * .4, p2, '#000'); pxText(ctx, s2, x2, y2, p2, b < 20 ? (Math.floor(t * 4) % 2 ? '#ff5a4a' : '#ffffff') : '#ffffff');
    const s3 = 'BARES', x3 = x2 + s2.length * 6 * p2 + px; pxText(ctx, s3, x3 + px, y2 + 11 * p2 - 11 * px + px, px, '#000'); pxText(ctx, s3, x3, y2 + 11 * p2 - 11 * px, px, '#ffffff');
    if (b < .5 && o.singas !== false && Math.floor(t * 3) % 2) { const p4 = px * 1.6, s4 = 'SIN GAS', w4 = s4.length * 6 * p4; pxText(ctx, s4, X - w4 / 2 + p4 * .4, Y + r * 1.25 + p4 * .4, p4, '#000'); pxText(ctx, s4, X - w4 / 2, Y + r * 1.25, p4, '#ff5a4a'); } }
  ctx.restore(); T0(); }
/* las bandas rojas «¡CUIDADO! JEFE» de 2 s desde t0 (como las de la presa): dos franjas que entran, con el texto que corre y parpadea */
function cuidadoJefeCB(t, t0) { const a = t - t0; if (a < 0 || a > 2) return; const k = clamp(Math.min(a, 2 - a) / .2), on = Math.floor(t * 4) % 2 === 0, h = H * .1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const y of [H * .16, H * .74]) { ctx.fillStyle = `rgba(200,20,20,${.75 * k})`; ctx.fillRect(0, y, W, h); const px = Math.round(H / 160), s = '¡CUIDADO!  JEFE  ', w = s.length * 6 * px, off = ((t * 300) % w); ctx.globalAlpha = k; for (let x = -off; x < W; x += w) pxText(ctx, s, x, y + h / 2 - 5.5 * px, px, on ? '#ffffff' : '#ffd84a'); ctx.globalAlpha = 1; }
  ctx.restore(); T0(); }
