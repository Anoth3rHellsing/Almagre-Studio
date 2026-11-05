/* =====================================================================
   LOS EXPEDIENTES DE RAMIRO LAGOS · la capa común de los shorts verticales (9:16)
   Va después de la película entera (sin tocarla) y de casos/<película>.js, que declara EXP_CASOS: todo lo que cambia
   entre shorts vive allí (tomas, textos, número). Aquí, igual en los ocho:
     · la línea de tiempo: cada expediente empieza donde acaba el anterior (A); sus tomas se encadenan y al final van
       EXP_C.CARD segundos de la tarjeta del archivo;
     · cada toma es la película dibujada a su hora (EXP_AP.draw(src)), y el motor la reencuadra en vertical;
     · encima: la etiqueta del expediente (arriba a la izquierda), el gancho (mitad de abajo), un parpadeo negro en cada corte;
     · la tarjeta del archivo: el archivador verde agua de A.G.U.A. con el cajón abierto que se llena (una carpeta más en
       cada expediente, todas con el sello de la gota), el sello ¿CÓMO ACABA?, la pregunta y Monsieur Botones (suscríbete);
     · el sonido: los eventos y lechos de la película dentro de cada toma, más los golpes, las teclas, el cajón y el ding.
   ?ap = la película entera, a su hora, en la página vertical (para elegir tomas y encuadres).
   ===================================================================== */
const EXP_AP = { draw: FILM.draw, events: FILM.events, beds: FILM.beds, DUR: FILM.DUR, CHAPTERS: FILM.CHAPTERS || [], vertFit: FILM.vertFit || [] };
const EXP_PREV = /[?&]ap\b/.test(location.search);
const EXP_C = { CARD: 6, FLASH: .14, IN: .3, rojo: 'rgb(196,40,46)', tinta: '#3a2416', yel: '#ffd84a', cyan: '#7af0d0', rosa: '#ff8ab8' };
/* la línea de tiempo: cada expediente empieza donde acaba el anterior */
let EXP_T = 0;
for (const s of EXP_CASOS) {
  s.A = EXP_T; let t = 0;
  s.cuts = s.shots.map(([src, d, o]) => { const c = { a: t, d, src, fade: (o && o.fade) || 0, fit: !!(o && o.fit) }; t += d; return c; });
  s.cardA = t; s.D = t + EXP_C.CARD; EXP_T += s.D;
}
function expAt(t) {
  t = Math.max(0, t); let s = EXP_CASOS[EXP_CASOS.length - 1]; for (const q of EXP_CASOS) if (t >= q.A && t < q.A + q.D) { s = q; break; }
  const u = t - s.A, L = s.cuts[s.cuts.length - 1];
  if (u >= s.cardA) return { s, u, card: u - s.cardA, bed: L.src + L.d };
  let k = 0; for (let i = 0; i < s.cuts.length; i++) if (u >= s.cuts[i].a) k = i;
  const c = s.cuts[k], lu = u - c.a; return { s, u, k, c, lu, src: c.src + lu, bed: c.src + lu };
}
/* los planos que el motor no reencuadra (los títulos de la película) pasados a la hora del short */
function expFit() {
  const R = EXP_AP.vertFit.slice(), C = EXP_AP.CHAPTERS;
  for (let i = 0; i < C.length; i++) if (/^t[ií]tulos$/i.test(C[i][1])) R.push([C[i][0], C[i + 1] ? C[i + 1][0] : EXP_AP.DUR]);
  const O = [];
  for (const s of EXP_CASOS) for (const c of s.cuts) if (c.fit) O.push([s.A + c.a, s.A + c.a + c.d]);
  for (const s of EXP_CASOS) for (const c of s.cuts) for (const [a, b] of R) { const x0 = Math.max(a, c.src), x1 = Math.min(b, c.src + c.d); if (x1 > x0) O.push([s.A + c.a + x0 - c.src, s.A + c.a + x1 - c.src]); }
  return O;
}
/* ---------- letra pixel ---------- */
/* pxText con la «º» (la fuente no la tiene): se dibuja a mano en la misma rejilla de 5×11 */
function expText(g, s, x, y, p, col) {
  const P = s.split('º'); let i0 = 0;
  P.forEach((seg, k) => {
    if (seg) pxText(g, seg, x + i0 * 6 * p, y, p, col); i0 += seg.length;
    if (k < P.length - 1) { const ox = Math.round(x + i0 * 6 * p), oy = Math.round(y); g.save(); g.fillStyle = col;
      for (const [cx, cy, w] of [[1, 2, 2], [0, 3, 1], [3, 3, 1], [0, 4, 1], [3, 4, 1], [1, 5, 2], [0, 7, 4]]) g.fillRect(ox + cx * p, oy + cy * p, w * p, p);
      g.restore(); i0++; }
  });
}
const expTw = (s, p) => s.length * 6 * p - p;
/* el tamaño de píxel más grande (hasta tope) con el que todas las líneas caben en ancho (sz = 2: letra doble) */
const expFitP = (L, w, tope, sz = 1) => Math.max(1, Math.min(tope, Math.floor(w / (Math.max(...L.map(s => s.length)) * 6 * sz))));
/* ---------- lo que va encima de las tomas ---------- */
/* la etiqueta: arriba a la izquierda, desde 0,025·H (chipY en los datos si la película tiene sus propios rótulos ahí); cae al empezar */
function expChip(s, u) {
  const L1 = `EXPEDIENTE Nº ${s.n} · ${s.villano}`, L2 = `LOS EXPEDIENTES DE RAMIRO LAGOS · ${s.n}/${s.total}`;
  const x = Math.round(W * .04), q1 = Math.max(1, Math.min(Math.floor(W / 270), Math.floor((W * .9) / (L1.length * 6 + 12)))), q2 = Math.max(1, Math.min(Math.round(q1 * .6), Math.floor((W * .9) / (L2.length * 6 + 12))));
  const w = Math.max(expTw(L1, q1), expTw(L2, q2)) + 14 * q1, h = 4 * q1 + 11 * q1 + 3 * q1 + 11 * q2 + 4 * q1, y0 = Math.round(H * (s.chipY ?? .025));
  const e = clamp(u / .4), y = Math.round(y0 - (1 - e * e * (3 - 2 * e)) * (y0 + h));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(u / .15);
  ctx.fillStyle = 'rgba(10,18,20,.9)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = EXP_C.rojo; ctx.fillRect(x, y, q1 * 2, h);
  expText(ctx, L1, x + 7 * q1, y + 4 * q1, q1, '#ffffff'); expText(ctx, L2, x + 7 * q1, y + 18 * q1, q2, EXP_C.cyan);
  ctx.restore(); T0();
}
/* el gancho: dos líneas grandes en la mitad de abajo, cada una entra con un golpe de escala; se va en 0,3 s */
const EXP_HOOK = { a: .4, gap: .22, out: 2.7 };
function expHook(L, u) {
  const H_ = EXP_HOOK; if (u < H_.a || u > H_.out + .3) return;
  const p = Math.max(1, Math.min(Math.round(W / 250), Math.floor(W * .92 / (Math.max(...L.map(s => s.length)) * 12 + 20)))), lh = 22 * p, w = Math.max(...L.map(s => expTw(s, 2 * p))) + 20 * p, h = L.length * lh + 12 * p, x = Math.round((W - w) / 2), y = Math.round(H * .64);
  const out = clamp((H_.out + .3 - u) / .3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out * clamp((u - H_.a) / .06);
  ctx.fillStyle = 'rgba(8,12,14,.9)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = EXP_C.rojo; ctx.fillRect(x, y + h - 3 * p, w, 3 * p);
  L.forEach((s, i) => { const ui = u - H_.a - i * H_.gap; if (ui < 0) return; const k = 1 + .35 * Math.exp(-ui * 14), sw = expTw(s, 2 * p), cy = y + 7 * p + i * lh + 11 * p;
    ctx.save(); ctx.translate(W / 2, cy); ctx.scale(k, k); ctx.translate(-W / 2, -cy); expText(ctx, s, Math.round(W / 2 - sw / 2), y + 7 * p + i * lh, p * 2, i ? EXP_C.yel : '#ffffff'); ctx.restore(); });
  ctx.restore(); T0();
}
function expOver(t) {
  const a = expAt(t); if (a.card != null) return;
  /* el corte: un parpadeo negro corto; la primera toma (y las que lo piden) entran desde negro */
  const fin = a.k === 0 ? EXP_C.IN : a.c.fade;
  if (fin && a.lu < fin) fadeTo('#000', 1 - a.lu / fin);
  else if (a.k > 0 && a.lu < EXP_C.FLASH) fadeTo('#000', (1 - a.lu / EXP_C.FLASH) * .92);
  expChip(a.s, a.u); expHook(a.s.hook, a.u);
}
/* ---------- la tarjeta del archivo ---------- */
/* el archivador (una vez por tamaño): metal verde agua del cuartel, cajones cerrados abajo, remaches, una costura */
let EXP_CAB = null;
function expCab() {
  if (EXP_CAB && EXP_CAB.width === W && EXP_CAB.height === H) return EXP_CAB;
  const c = mk(W, H), g = c.getContext('2d'), G = Math.max(1, Math.round(W / 180));
  g.fillStyle = 'rgb(20,34,36)'; g.fillRect(0, 0, W, H);
  const x0 = Math.round(W * .03), x1 = Math.round(W * .97), gr = g.createLinearGradient(x0, 0, x1, 0);
  gr.addColorStop(0, 'rgb(112,176,170)'); gr.addColorStop(.18, 'rgb(92,158,152)'); gr.addColorStop(.8, 'rgb(80,142,138)'); gr.addColorStop(1, 'rgb(56,104,102)');
  g.fillStyle = gr; g.fillRect(x0, 0, x1 - x0, H);
  /* el grano del metal (motas y rayas finas) */
  for (let i = 0; i < 900; i++) { const x = x0 + hsh(i, 3) * (x1 - x0), y = hsh(i, 4) * H; g.fillStyle = hsh(i, 5) > .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,30,30,.07)'; g.fillRect(Math.round(x / G) * G, Math.round(y / G) * G, G * (1 + Math.floor(hsh(i, 6) * 4)), G); }
  /* los cajones cerrados de abajo: frente, tirador y portaetiquetas */
  const dr = [[.405, .555], [.565, .715], [.725, .875], [.885, 1.035]];
  for (const [a, b] of dr) { const y = Math.round(H * a), h = Math.round(H * (b - a));
    g.fillStyle = 'rgba(0,20,20,.32)'; g.fillRect(x0 + 3 * G, y, x1 - x0 - 6 * G, G); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x0 + 3 * G, y + G, x1 - x0 - 6 * G, G);
    g.fillStyle = 'rgba(0,20,20,.22)'; g.fillRect(x0 + 3 * G, y + h - 2 * G, x1 - x0 - 6 * G, G);
    const hx = Math.round(W * .5 - W * .12), hy = y + Math.round(h * .55); g.fillStyle = 'rgba(20,40,40,.55)'; g.fillRect(hx, hy, Math.round(W * .24), 3 * G); g.fillStyle = 'rgba(220,240,236,.35)'; g.fillRect(hx, hy, Math.round(W * .24), G);
    g.fillStyle = 'rgba(30,50,50,.4)'; g.fillRect(Math.round(W * .5 - W * .07), y + Math.round(h * .2), Math.round(W * .14), 4 * G); }
  /* remaches y la costura vertical */
  for (const y of [.02, .40, .99]) for (const x of [x0 + 3 * G, x1 - 5 * G]) { g.fillStyle = 'rgba(0,20,20,.5)'; g.fillRect(x, Math.round(H * y), 2 * G, 2 * G); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, Math.round(H * y), G, G); }
  g.fillStyle = 'rgba(0,20,20,.25)'; g.fillRect(x0, 0, G, H); g.fillRect(x1 - G, 0, G, H);
  /* viñeta: los bordes más oscuros */
  const v = g.createRadialGradient(W / 2, H * .45, H * .2, W / 2, H * .45, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,10,12,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  return EXP_CAB = c;
}
/* el sello de la gota: un aro y una gota (círculo + triángulo) en rojo, con huecos de tinta; se dibuja una vez y se estampa */
let EXP_GOTA = null;
function expGota() {
  if (EXP_GOTA) return EXP_GOTA;
  const N = 23, c = mk(N, N), g = c.getContext('2d'), m = (N - 1) / 2; g.fillStyle = EXP_C.rojo;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = x - m, dy = y - m, r = Math.hypot(dx, dy), ring = r <= 11.2 && r >= 9.4;
    const yy = y - 12.5, drop = (Math.hypot(dx, yy) <= 4.6) || (yy < 0 && yy >= -9 && Math.abs(dx) <= (yy + 9) * .52);
    if ((ring || drop) && hsh(x * 31 + y, 7) > .1) g.fillRect(x, y, 1, 1);
  }
  return EXP_GOTA = c;
}
/* (en coordenadas de pantalla: quien la llama ya está en setTransform(1, 0, 0, 1, 0, 0); no vuelve a T0) */
function expSello(cx, cy, size, rot, a = 1) {
  const c = expGota(); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a * .92;
  ctx.translate(Math.round(cx), Math.round(cy)); ctx.rotate(rot); const s = Math.max(1, Math.round(size / c.width)); ctx.drawImage(c, -c.width * s / 2, -c.height * s / 2, c.width * s, c.height * s); ctx.restore();
}
/* una carpeta manila de canto: la cara (de y hasta abajo) y la pestaña con su número y su sello */
function expCarpeta(i, x, y, w, h, G, frente) {
  const tw = Math.round(W * .17), tx = Math.round(x + W * .02 + ((i - 1) % 4) * (w - W * .04 - tw) / 3), th = Math.round(H * .024);
  const cara = frente ? 'rgb(232,202,136)' : `rgb(${206 + i * 3},${174 + i * 3},${108 + i * 2})`;
  ctx.fillStyle = 'rgb(150,112,58)'; ctx.fillRect(tx - G, y - th - G, tw + 2 * G, th + G); ctx.fillRect(x - G, y - G, w + 2 * G, h + G);
  ctx.fillStyle = cara; ctx.fillRect(tx, y - th, tw, th + G); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,248,220,.5)'; ctx.fillRect(tx, y - th, tw, G); ctx.fillRect(x, y, w, G);
  const p = Math.max(1, Math.floor(th / 13)); expText(ctx, String(i), tx + 3 * p, y - th + Math.round((th - 9 * p) / 2) - p, p, EXP_C.tinta);
  expSello(tx + tw - th * .55, y - th / 2, th * .9, -.25 + hsh(i, 2) * .2);
}
const expEo = x => 1 - Math.pow(1 - clamp(x), 3);
function expCard(t, s, u) {
  const G = Math.max(1, Math.round(W / 180));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(expCab(), 0, 0);
  /* el cajón de arriba, abierto: sale hacia nosotros en 0,3 s */
  const op = expEo(u / .3), dy = Math.round((1 - op) * -H * .035);
  const dx0 = Math.round(W * .06), dx1 = Math.round(W * .94), yB = Math.round(H * .045) + dy, yF = Math.round(H * .33) + dy, yE = Math.round(H * .395) + dy;
  ctx.fillStyle = 'rgb(22,40,42)'; ctx.fillRect(dx0, yB, dx1 - dx0, yF - yB);
  ctx.fillStyle = 'rgb(44,74,76)'; ctx.fillRect(dx0, yB, dx1 - dx0, 2 * G); ctx.fillRect(dx0, yB, 2 * G, yF - yB); ctx.fillRect(dx1 - 2 * G, yB, 2 * G, yF - yB);
  /* las carpetas: la 1 al fondo; la de este expediente, delante, cae desde arriba con un rebote corto */
  const fx = Math.round(W * .1), fw = Math.round(W * .8), slot = i => Math.round(H * (.075 + (i - 1) * .008)) + dy;
  for (let i = 1; i < s.n; i++) expCarpeta(i, fx, slot(i), fw, yF - slot(i), G, false);
  const tf = clamp((u - .1) / .42), bounce = u > .52 && u < .78 ? Math.sin((u - .52) / .26 * PI) * H * .012 : 0, fy = slot(s.n) - Math.round((1 - tf * tf) * H * .5 + bounce);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, yF); ctx.clip();
  expCarpeta(s.n, fx, fy, fw, yF - slot(s.n) + H * .02, G, true);
  /* la cara de la carpeta: el membrete, y con el sello, CASO Nº N y ¿CÓMO ACABA? en rojo y torcido */
  const mx = fx + 6 * G, m1 = 'A.G.U.A. · ARCHIVO', pm = Math.max(1, Math.floor(W / 300));
  expText(ctx, m1, mx, fy + 5 * G, pm, 'rgba(90,60,30,.85)');
  expSello(fx + fw - W * .1, fy + H * .055, W * .13, -.3, 1);
  const st = u - .72, faceH = yF - slot(s.n), u0 = faceH / 64;
  if (st >= 0) {
    const k = 1 + .5 * Math.exp(-st * 22), L1 = `CASO Nº ${s.n}`, p1 = expFitP([L1], fw * .62, Math.max(1, Math.floor(u0 * .8)), 2), L2 = s.villano, p2 = expFitP([L2], fw * .62, Math.max(1, Math.round(W / 300)));
    const cy1 = Math.round(fy + 9 * u0); ctx.save(); ctx.translate(mx, cy1); ctx.scale(k, k); ctx.translate(-mx, -cy1);
    expText(ctx, L1, mx, cy1, p1 * 2, EXP_C.tinta); ctx.restore();
    expText(ctx, L2, mx, cy1 + 24 * p1, p2, 'rgba(70,46,26,.9)');
    const L3 = '¿CÓMO ACABA?', p3 = expFitP([L3], fw * .78, Math.max(1, Math.floor(u0 * .65)), 2), sw = expTw(L3, p3 * 2) + 12 * p3, sh = 11 * p3 * 2 + 10 * p3, sx = fx + fw / 2, sy = fy + faceH * .74;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.09); ctx.scale(k, k); ctx.globalAlpha = .93;
    ctx.strokeStyle = EXP_C.rojo; ctx.lineWidth = 2 * p3; ctx.strokeRect(-sw / 2, -sh / 2, sw, sh); ctx.lineWidth = p3; ctx.strokeRect(-sw / 2 + 3 * p3, -sh / 2 + 3 * p3, sw - 6 * p3, sh - 6 * p3);
    expText(ctx, L3, -expTw(L3, p3 * 2) / 2, -sh / 2 + 4 * p3, p3 * 2, EXP_C.rojo); ctx.restore();
  }
  ctx.restore();
  /* el frente del cajón (tapa lo de abajo de las carpetas): tirador y portaetiquetas */
  ctx.fillStyle = 'rgb(104,170,164)'; ctx.fillRect(dx0 - 2 * G, yF, dx1 - dx0 + 4 * G, yE - yF);
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(dx0 - 2 * G, yF, dx1 - dx0 + 4 * G, G); ctx.fillStyle = 'rgba(0,30,30,.35)'; ctx.fillRect(dx0 - 2 * G, yE - G, dx1 - dx0 + 4 * G, G);
  const lw = Math.round(W * .3), lx = Math.round(W / 2 - lw / 2), ly = yF + Math.round((yE - yF) * .16), lh = Math.round((yE - yF) * .34);
  ctx.fillStyle = 'rgb(60,96,96)'; ctx.fillRect(lx - G, ly - G, lw + 2 * G, lh + 2 * G); ctx.fillStyle = 'rgb(240,232,210)'; ctx.fillRect(lx, ly, lw, lh);
  const lt = 'EXPEDIENTES', pl = Math.max(1, Math.min(Math.floor(lh / 13), Math.floor(lw * .9 / (lt.length * 6)))); expText(ctx, lt, Math.round(W / 2 - expTw(lt, pl) / 2), ly + Math.round((lh - 9 * pl) / 2) - pl, pl, EXP_C.tinta);
  const hw = Math.round(W * .2), hy = ly + lh + Math.round((yE - ly - lh) * .3); ctx.fillStyle = 'rgb(30,52,52)'; ctx.fillRect(Math.round(W / 2 - hw / 2), hy, hw, 3 * G); ctx.fillStyle = 'rgba(230,250,246,.6)'; ctx.fillRect(Math.round(W / 2 - hw / 2), hy, hw, G);
  ctx.fillStyle = 'rgba(0,10,10,.35)'; ctx.fillRect(dx0, yE, dx1 - dx0, 2 * G);
  /* abajo, todo en la zona segura: columna desde 0,07·W hasta 0,82·W y nada por debajo de 0,80·H */
  const X0 = Math.round(W * .07), XW = Math.round(W * .75), plate = (y, h, a) => { ctx.globalAlpha = a; ctx.fillStyle = 'rgba(10,22,24,.86)'; ctx.fillRect(X0 - 4 * G, y, XW + 8 * G, h); ctx.fillStyle = EXP_C.rojo; ctx.fillRect(X0 - 4 * G, y, 2 * G, h); ctx.globalAlpha = 1; };
  /* 1–1,6 s: el episodio completo */
  /* la pila de abajo: el episodio desde 0,405·H, la pregunta debajo (su letra se encoge si no cabe) y la banda de Botones de 0,695·H a 0,80·H */
  const La = 'EPISODIO COMPLETO EN EL CANAL', pa = expFitP([La], XW, Math.max(1, Math.round(W / 270))), pb = expFitP([s.pelicula], XW, Math.max(1, Math.round(W / 300)), 2), yA = Math.round(H * .405), hA = 13 * pa + 22 * pb + 6 * G;
  const Q = s.pregunta, QC = s.preguntaChica || 'RESPONDE EN COMENTARIOS', yQ = yA + hA + 3 * G, yD = Math.round(H * .695), pc = expFitP([QC], XW, Math.max(1, Math.round(W / 300)));
  const pq = Math.max(1, Math.min(expFitP(Q, XW, Math.max(1, Math.round(W / 180))), Math.floor((yD - 3 * G - yQ - 15 * pc - 8 * G) / (14 * Q.length))));
  const ua = u - 1;
  if (ua >= 0) { const y = yA, h = hA;
    const a = clamp(ua / .15); plate(y, h, a); ctx.globalAlpha = a; expText(ctx, La, X0, y + 3 * G, pa, EXP_C.cyan); expText(ctx, s.pelicula, X0, y + 3 * G + 13 * pa, pb * 2, '#ffffff'); ctx.globalAlpha = 1; }
  /* 1,6–3,6 s: la pregunta, una línea por tecla, y la línea pequeña */
  const ub = u - 1.6;
  if (ub >= 0) { const y = yQ, lh = 14 * pq, h = Q.length * lh + 15 * pc + 8 * G;
    plate(y, h, clamp(ub / .12));
    Q.forEach((q, i) => { const ui = ub - i * .4; if (ui < 0) return; const n = Math.min(q.length, Math.ceil(ui * 60)); expText(ctx, q.slice(0, n), X0, y + 3 * G + i * lh, pq, i === Q.length - 1 ? EXP_C.yel : '#ffffff'); });
    const uc = ub - Q.length * .4; if (uc >= 0) { ctx.globalAlpha = clamp(uc / .2); expText(ctx, QC, X0, y + 3 * G + Q.length * lh + 3 * G, pc, EXP_C.cyan); ctx.globalAlpha = 1; } }
  /* 3,6–5,6 s: la banda de Monsieur Botones (suscríbete) y el próximo expediente */
  const ud = u - 3.6;
  if (ud >= 0) { const y = yD, h = Math.round(H * .80) - y, e = expEo(ud / .3), on = ud > .3;
    plate(y, h, clamp(ud / .15));
    const c = elencoCanvas('botones', on ? { blush: true, happy: true, lit: 'all', disp: String(s.n).padStart(2, '0'), arms: ud > .3 && ud < 1.1 ? 'up' : undefined } : { disp: '--' }), cell = Math.max(1, Math.round(H * .088 / c.height));
    ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, h); ctx.clip(); pxBlit(c, X0 + (c.foot ?? c.width / 2) * cell, y + h - 2 * G + Math.round((1 - e) * h), cell, { noVert: true }); ctx.restore();
    if (on) { const gl = ctx.createRadialGradient(X0 + c.width * cell / 2, y + h * .45, 0, X0 + c.width * cell / 2, y + h * .45, h * .7), k = Math.exp(-(ud - .3) * 3); gl.addColorStop(0, `rgba(255,128,172,${.35 * k})`); gl.addColorStop(1, 'rgba(255,128,172,0)'); ctx.fillStyle = gl; ctx.fillRect(X0 - 4 * G, y, c.width * cell * 2, h); }
    const tx = X0 + c.width * cell + 5 * G, tw = X0 + XW - tx, S1 = 'SUSCRÍBETE · SOLO UNO', fin = s.proximo ? ['PRÓXIMO EXPEDIENTE:', s.proximo] : (s.final || []);
    const p1 = expFitP([S1], tw, Math.max(1, Math.round(W / 270))), p2 = expFitP([fin[0] || ''], tw, Math.max(1, Math.round(W / 360))), p3 = expFitP([fin[1] || ''], tw, Math.max(1, Math.round(W / 300)));
    ctx.globalAlpha = clamp(ud / .2); expText(ctx, S1, tx, y + 3 * G, p1, on ? EXP_C.rosa : '#ffffff');
    const yy = y + 3 * G + 13 * p1 + 3 * G, uf = ud - .6;
    if (uf >= 0) { ctx.globalAlpha = clamp(uf / .2); if (fin[0]) expText(ctx, fin[0], tx, yy, p2, EXP_C.cyan); if (fin[1]) expText(ctx, fin[1], tx, yy + 13 * p2, p3, EXP_C.yel); }
    ctx.globalAlpha = 1; }
  ctx.restore(); T0();
  if (u > EXP_C.CARD - .35) fadeTo('#000', (u - (EXP_C.CARD - .35)) / .35);
}
/* ---------- la película de los expedientes ---------- */
if (!EXP_PREV) {
  Object.assign(FILM, {
    DUR: EXP_T,
    CHAPTERS: EXP_CASOS.map(s => [s.A, `${s.n} · ${s.villano}`]),
    vertFit: expFit(),
    fade: () => 1,
    draw(t) {
      T0(); const a = expAt(t);
      if (a.card != null) { expCard(t, a.s, a.card); return; }
      VERT.speaker = vertSpeaker(a.src); EXP_AP.draw(a.src);
    },
    beds: (t, n) => expBeds(t, n),
    events: () => expEvents(),
  });
  if (typeof chap !== 'undefined' && chap) chap.innerHTML = FILM.CHAPTERS.map(([t, n]) => `<span style="left:${100 * t / FILM.DUR}%" title="${n}"></span>`).join('');
  /* lo de encima se dibuja después del reencuadre (y de los títulos encajados), así nunca entra en el plano */
  const expDrawFrameH = drawFrame;
  drawFrame = function (t, ticks) { expDrawFrameH(t, ticks); expOver(t); };
}
/* ---------- el sonido ---------- */
/* lechos: los de la película a la hora de la toma; en la tarjeta, el de la última toma, que se apaga en 1 s */
function expBeds(t, n) {
  const a = expAt(t);
  if (a.card != null && a.card > .2) { for (const k in AU.bedL) bedSet(k, 0, n, .3); return; }
  EXP_AP.beds(a.bed, n);
}
/* una tecla de máquina de escribir */
function expTecla(at, v = 1) { noiseHit(at, .035, { type: 'highpass', f: 1800, vol: .09 * v }); tone(1200 + Math.random() * 600, at, .03, .025 * v, 'square'); thump(at + .005, .18 * v, 160); }
/* el tampón: golpe corto y seco */
function expClac(at, v = 1) { thump(at, .9 * v, 110); noiseHit(at, .07, { type: 'highpass', f: 1400, vol: .2 * v }); noiseHit(at + .004, .05, { type: 'bandpass', f: 700, q: 2, vol: .15 * v }); }
/* el tic de la gota */
function expTic(at, v = 1) { tone(1500, at, .08, .028 * v, 'sine', 2600); noiseHit(at, .06, { type: 'highpass', f: 3000, vol: .03 * v }); }
function expEvents() {
  const E0 = EXP_AP.events(), E = [];
  for (const s of EXP_CASOS) {
    for (const c of s.cuts) { const a = s.A + c.a; for (const [te, fn] of E0) if (te >= c.src && te < c.src + c.d - .05) E.push([a + te - c.src, fn]);
      if (c.a > 0) E.push([a, at => expTic(at)]); }
    /* al empezar: golpe grave, el sello y la gota; el gancho: una tecla por línea */
    E.push([s.A + .02, at => { thump(at, 1.3, 48); noiseHit(at, 1.4, { type: 'lowpass', f: 280, vol: .22, brown: true }); expClac(at + .3, .8); expTic(at + .45); }]);
    s.hook.forEach((_, i) => E.push([s.A + EXP_HOOK.a + i * EXP_HOOK.gap, at => expTecla(at, 1.2)]));
    /* la tarjeta: el cajón, la carpeta, el tampón, la línea, las teclas, el ding de Botones y un acorde que se queda */
    const k = s.A + s.cardA;
    E.push([k, at => { noiseHit(at, .32, { type: 'bandpass', f: 220, f2: 900, q: 1.2, vol: .16, atk: .1 }); for (let i = 0; i < 5; i++) noiseHit(at + i * .05, .03, { type: 'bandpass', f: 2200 + i * 200, q: 4, vol: .04 }); thump(at + .3, .6, 70); }]);
    E.push([k + .52, at => { noiseHit(at, .12, { type: 'lowpass', f: 900, vol: .3, brown: true }); thump(at, .7, 95); noiseHit(at + .01, .1, { type: 'bandpass', f: 1800, q: .8, vol: .06 }); }]);
    E.push([k + .72, at => expClac(at, 1.1)]);
    E.push([k + 1.0, at => expTecla(at, .8)]);
    s.pregunta.forEach((_, i) => E.push([k + 1.6 + i * .4, at => expTecla(at, 1.1)]));
    E.push([k + 1.6 + s.pregunta.length * .4, at => expTecla(at, .7)]);
    E.push([k + 3.9, at => { tone(1318.5, at, .6, .05, 'sine'); tone(1760, at + .09, .6, .045, 'sine'); }]);
    E.push([k + 4.2, at => expTecla(at, .8)]);
    E.push([k + 4.3, at => { for (const [f, d] of [[146.8, 0], [293.7, .02], [370, .04], [440, .06], [587.3, .08]]) tone(f, at + d, 1.9, .045, 'triangle', null, AU.bM, .03); tone(1174.7, at + .12, 1.6, .015, 'sine', null, AU.bM); }]);
    /* debajo de la tarjeta, un zumbido grave del archivo (re) que la sostiene hasta el fundido */
    E.push([k + .3, at => { tone(73.4, at, 5.2, .05, 'triangle', null, AU.bM, .4); tone(110, at + .6, 4.6, .02, 'sine', null, AU.bM, .6); }]);
  }
  return E;
}
