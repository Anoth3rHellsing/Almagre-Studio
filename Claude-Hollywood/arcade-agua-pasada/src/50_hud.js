/* =====================================================================
   AGUA PASADA · EL ARCADE · EL HUD DE RECREATIVA (fuente pixel 5×7 de los diálogos, en píxeles enteros)
   Arriba a la izquierda, Ramiro: su vida y el medidor de A.L.M.A. (media barra = Témpano, la barra entera = el Barón).
   Debajo, la vida de la última gota que se ha llevado un golpe. Arriba a la derecha, los puntos; a la derecha, el combo.
   ===================================================================== */
const hpx = (k = 1) => Math.max(2, Math.round(H / 260 * k));
function txt(s, x, y, p, col, o = {}) { const w = s.length * 6 * p; const xx = Math.round(o.align === 'c' ? x - w / 2 : o.align === 'r' ? x - w : x);
  if (o.sombra !== false) pxText(ctx, s, xx + p, Math.round(y) + p, p, '#000'); pxText(ctx, s, xx, Math.round(y), p, col, o.shake ? { shake: o.shake } : {}); return w; }
function barra(x, y, w, h, frac, c1, c2, o = {}) { const p = hpx();
  ctx.fillStyle = '#000'; ctx.fillRect(x - p, y - p, w + 2 * p, h + 2 * p); ctx.fillStyle = o.fondo || 'rgb(70,20,20)'; ctx.fillRect(x, y, w, h);
  if (o.ghost !== undefined) { ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(x, y, Math.round(w * clamp(o.ghost)), h); }
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(x, y, Math.round(w * clamp(frac)), h);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, y, Math.round(w * clamp(frac)), Math.max(1, Math.round(h / 4)));
  const n = o.seg ?? 10; for (let i = 1; i < n; i++) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(Math.round(x + w * i / n), y, p, h); } }
let HPG = RAM.HP;   // la vida "fantasma" que baja despacio detrás de la de verdad
function hudJuego() {
  const R = G.R, p = hpx(), x0 = Math.round(W * .035), y0 = Math.round(H * .045);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* Ramiro: retrato, nombre y vida */
  const face = ramCanvas({ p: 'stand', coat: OPC.coat, angry: true, quack: G.t - R.quackT < .3 }), fc = Math.round(p * 1.6), bb = gridBox(face);
  ctx.imageSmoothingEnabled = false; ctx.fillStyle = '#000'; ctx.fillRect(x0 - p, y0 - p, 15 * fc + 2 * p, 13 * fc + 2 * p); ctx.fillStyle = 'rgb(40,60,70)'; ctx.fillRect(x0, y0, 15 * fc, 13 * fc);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, 15 * fc, 13 * fc); ctx.clip(); ctx.drawImage(face, bb.x0 + 3, 0, 15, 13, x0, y0, 15 * fc, 13 * fc); ctx.restore();
  const bx = x0 + 15 * fc + 4 * p, bw = Math.round(W * .26), bh = 4 * p;
  txt('RAMIRO', bx, y0, p, '#ffd84a'); if (G.creditos) txt(`MONEDAS ${G.creditos}`, bx + bw, y0, p, '#ffffff', { align: 'r' });
  HPG = Math.max(R.hp, HPG - 28 * (1 / 60)); barra(bx, y0 + 12 * p, bw, bh, R.hp / RAM.HP, R.hp < 30 && Math.floor(G.rt * 4) % 2 ? 'rgb(255,250,150)' : 'rgb(255,220,90)', 'rgb(230,130,30)', { ghost: HPG / RAM.HP });
  /* A.L.M.A.: neón rosa, con la marca de media barra */
  const my = y0 + 12 * p + bh + 4 * p, mh = 2 * p, no = G.rt - G.meterNo < .4 && Math.floor(G.rt * 16) % 2;
  barra(bx, my + 10 * p, bw, mh, G.meter / 100, no ? 'rgb(255,60,60)' : 'rgb(255,140,200)', no ? 'rgb(160,20,20)' : 'rgb(240,90,150)', { seg: 2, fondo: 'rgb(40,20,40)' });
  txt('A.L.M.A.', bx, my, p, '#f05a96');
  const lista = (G.meter >= 100 ? 'U TÉMPANO · I BARÓN' : G.meter >= 50 ? 'U TÉMPANO' : ''); if (lista && Math.floor(G.rt * 2.5) % 2) txt(lista, bx + bw, my, p, '#ffffff', { align: 'r' });
  /* la última gota golpeada */
  const L = G.lastHit; if (L && G.t - L.t < 2.2 && L.g) { const g = L.g, tipo = gotaTipo(g), nom = tipo === 'g' ? 'GOTÓN' : tipo === 'n' ? 'GOTA' : 'GOTITA', ey = my + 9 * p + mh + 6 * p, ew = Math.round(bw * (tipo === 'g' ? 1 : tipo === 'n' ? .6 : .35));
    txt(nom, bx, ey, p, '#bfe8ff'); barra(bx, ey + 10 * p, ew, 2 * p, Math.max(0, g.hp) / g.hpMax, 'rgb(170,220,255)', 'rgb(60,130,210)', { seg: tipo === 'g' ? 10 : 4, fondo: 'rgb(20,30,50)' }); }
  /* puntos y récord */
  txt('1UP ' + String(G.score).padStart(7, '0'), W - x0, y0, p, '#ffffff', { align: 'r' }); txt('HI ' + String(Math.max(G.hi, G.score)).padStart(7, '0'), W - x0, y0 + 12 * p, p, '#ffd84a', { align: 'r' });
  if (G.wave >= 0) txt(`OLEADA ${G.wave + 1}`, W - x0, y0 + 24 * p, p, '#bfe8ff', { align: 'r' });
  /* combo */
  const n = G.combo.n; if (n >= 2 && G.t - G.combo.t < 1.4) { const q = hpx(1.9), s = `${n} GOLPES`, r = n >= 12 ? '¡IMPARABLE!' : n >= 8 ? '¡TREMENDO!' : n >= 4 ? '¡GENIAL!' : '';
    txt(s, W - x0, H * .3, q, n >= 4 ? '#ff8cc0' : '#ffd84a', { align: 'r', shake: Math.floor(G.t * 12) }); if (r) txt(r, W - x0, H * .3 + 13 * q, hpx(1.3), '#ffffff', { align: 'r' }); }
  /* estado del modo prueba */
  const dbg = [DEBUG.cajas && 'CAJAS', DEBUG.god && 'INVENCIBLE', DEBUG.calma && 'CALMA', DEBUG.lento && 'LENTO', !DEBUG.auto && 'LIBRE'].filter(Boolean).join(' · ');
  if (dbg) txt('PRUEBA: ' + dbg, x0, H - x0 - 11 * p, p, '#9fe3ff');
  else if (G.t < 14 && G.phase === 'play' && !TOUCH) txt('TAB · CONTROLES Y PRUEBAS', x0, H - x0 - 11 * p, p, 'rgba(255,255,255,.75)');
  ctx.restore(); T0();
}
/* carteles grandes del centro: "ROUND 1 · ¡PELEA!", "¡OLEADA SUPERADA!" */
function hudCartel() {
  const B = G.banner; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (B && G.t >= B.t0 && G.t < B.t1) { const a = G.t - B.t0, k = 1 + .45 * Math.exp(-a * 8), p = Math.round(H / 75 * k); ctx.globalAlpha = clamp(a / .12) * clamp((B.t1 - G.t) / .25);
    txt(B.s1, W / 2, H * .17, p, '#ffd84a', { align: 'c' }); if (B.s2) txt(B.s2, W / 2, H * .17 + 14 * p, Math.round(p * .8), '#ffffff', { align: 'c', shake: Math.floor(G.t * 14) }); }
  const N = G.nota; if (N && G.t - N.t0 < N.dur) { ctx.globalAlpha = clamp((N.t0 + N.dur - G.t) / .25); txt(N.s, W / 2, H * .36, hpx(1.4), '#ffffff', { align: 'c' }); }
  ctx.restore(); T0();
}
/* "CONTINUE? 9..." y, al pagar, la moneda de Don Tarifa: "Esta la pago yo" · "INSERT COIN" · "PLAYER 1... ¡JOIN!" */
function hudContinue() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (G.phase === 'continue') { const a = G.rt - G.contT; ctx.fillStyle = `rgba(0,0,0,${Math.min(.62, a * 2)})`; ctx.fillRect(0, 0, W, H);
    const p1 = Math.round(H / 90); txt('CONTINUE?', W / 2, H * .28, p1, Math.floor(G.rt * 3) % 2 ? '#ffffff' : '#ffd84a', { align: 'c' });
    const n = String(Math.max(0, 9 - Math.floor(a * .9))), p2 = Math.round(H / 30); txt(n, W / 2, H * .4, p2, '#ff5a4a', { align: 'c' });
    if (Math.floor(G.rt * 2) % 2) txt('GOLPE O ENTER: METER UNA MONEDA', W / 2, H * .78, hpx(1.4), '#ffffff', { align: 'c' }); }
  if (G.phase === 'coin') { const a = G.rt - G.coinT; ctx.fillStyle = `rgba(0,0,0,${.62 * (1 - clamp((a - 2.6) / .5))})`; ctx.fillRect(0, 0, W, H);
    /* Don Tarifa entra por la izquierda y mete la moneda */
    const c = elencoCanvas('tarifa', { laugh: a > .9 && a < 2.2, talk: a > .9 && a < 2.2 }), cell = Math.round(H / 140), x = lerp(-c.width * cell, W * .12, sm(a / .5)), y = H * .82 - c.height * cell;
    ctx.imageSmoothingEnabled = false; if (a < 3) ctx.drawImage(c, Math.round(x), Math.round(y), c.width * cell, c.height * cell);
    const m = clamp((a - .4) / .45), mx = lerp(W * .2, W / 2, m), my = lerp(H * .55, H * .45, m) - Math.sin(m * PI) * H * .15;
    if (a > .4 && a < .9) { ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.ellipse(mx, my, H * .022 * Math.abs(Math.cos(a * 18)) + 2, H * .022, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a07010'; ctx.lineWidth = 3; ctx.stroke(); }
    if (a > .9 && a < 2.4) txt('"ESTA LA PAGO YO"', W * .12 + c.width * cell + 2 * hpx(), H * .62, hpx(1.5), '#ffffff');
    if (a > .9 && a < 3) txt('¡CLINC!', W / 2, H * .36, Math.round(H / 80), '#ffd84a', { align: 'c' });
    if (a > 1.2 && a < 3) txt('INSERT COIN', W / 2, H * .46, Math.round(H / 110), Math.floor(G.rt * 6) % 2 ? '#ffffff' : '#ff8cc0', { align: 'c' });
    if (a > 1.9 && a < 3) txt('PLAYER 1... ¡JOIN!', W / 2, H * .53, Math.round(H / 110), '#9fe3ff', { align: 'c' }); }
  if (G.phase === 'over') { ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(0, 0, W, H); txt('GAME OVER', W / 2, H * .4, Math.round(H / 60), '#ff5a4a', { align: 'c' });
    txt('"AGUA PASADA NO MUEVE MOLINO"', W / 2, H * .56, hpx(1.4), '#ffffff', { align: 'c' }); }
  ctx.restore(); T0();
}
/* la ayuda: los mandos y las teclas de la sala de pruebas */
const AYUDA = [['MOVER', 'FLECHAS / WASD'], ['GOLPE', 'J / Z · TRES: COMBO'], ['SALTO', 'K / X / ESPACIO'], ['EN EL AIRE', 'GOLPE: PATADA'],
  ['CARRERILLA', 'DOS TOQUES + GOLPE'], ['COZ', 'ATRÁS + GOLPE'], ['GIRO', 'L / C (CUESTA VIDA)'], ['AGARRAR', 'ANDA CONTRA UNA GOTA'],
  ['LANZAR', 'GOLPE (AGARRANDO)'], ['TÉMPANO', 'U / V (MEDIA A.L.M.A.)'], ['BARÓN', 'I / B (A.L.M.A. LLENA)'], ['PAUSA', 'P / ESC']];
const PRUEBAS = [['1', 'SOLTAR UNA GOTA'], ['2', 'SOLTAR UN GOTÓN'], ['3', 'CORRO DE SEIS'], ['4', 'DOS EMBISTEN (SALTA)'], ['0', 'LIMPIAR LA SALA'], ['N', 'SIGUIENTE OLEADA'],
  ['O', 'OLEADAS SOLAS SÍ / NO'], ['H', 'CAJAS DE GOLPE'], ['G', 'INVENCIBLE'], ['M', 'GOTAS EN CALMA'], ['T', 'CÁMARA LENTA'], ['Y', 'GABARDINA V3 / V4'], ['E', 'LLENAR A.L.M.A.']];
function hudLista(x, y0, filas, p, c1, ancho) { for (let i = 0; i < filas.length; i++) { const [a, b] = filas[i]; txt(a, x, y0 + i * 12 * p, p, c1); txt(b, x + ancho * 6 * p, y0 + i * 12 * p, p, '#ffffff'); } }
function hudAyuda(titulo) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(10,8,14,.8)'; ctx.fillRect(0, 0, W, H);
  const p = Math.max(2, Math.round(Math.min(H / 250, W / 460))), y = H * .2;
  txt(titulo, W / 2, H * .07, Math.round(H / 110), '#ffd84a', { align: 'c' });
  txt('MANDOS', W * .05, y, p, '#f05a96'); hudLista(W * .05, y + 14 * p, AYUDA, p, '#ffd84a', 11);
  txt('SALA DE PRUEBAS', W * .55, y, p, '#f05a96'); hudLista(W * .55, y + 14 * p, PRUEBAS, p, '#9fe3ff', 2);
  txt('MANDO: A SALTO · X GOLPE · B GIRO · Y TÉMPANO · LB BARÓN', W / 2, H * .93, p, 'rgba(255,255,255,.7)', { align: 'c' });
  ctx.restore(); T0();
}
/* la portada: el invernadero de fondo, el título y "PULSA..." */
function hudTitulo() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(10,14,30,.55)'); g.addColorStop(.6, 'rgba(10,14,30,.15)'); g.addColorStop(1, 'rgba(10,14,30,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const p = Math.round(H / 80), a = G.rt, q = hpx(1.4);
  txt('AGUA PASADA', W / 2, H * .12, p, '#bfe8ff', { align: 'c' });
  txt('EL ARCADE', W / 2, H * .12 + 13 * p, Math.round(p * .6), '#ffd84a', { align: 'c' });
  txt('RAMIRO LAGOS CONTRA LAS GOTAS DEL GRAN GRIFO', W / 2, H * .45, q, '#ffffff', { align: 'c' });
  txt('SALA DE PRUEBAS · EL INVERNADERO', W / 2, H * .45 + 14 * q, hpx(1.2), '#f05a96', { align: 'c' });
  if (Math.floor(a * 2) % 2) txt(TOUCH ? 'TOCA LA PANTALLA PARA JUGAR' : 'PULSA ENTER O GOLPE (J) PARA JUGAR', W / 2, H * .8, hpx(1.7), '#ffd84a', { align: 'c' });
  txt(TOUCH ? 'II: PAUSA Y CONTROLES · CON SONIDO' : 'TAB: CONTROLES · CON SONIDO', W / 2, H * .88, hpx(1.1), 'rgba(255,255,255,.85)', { align: 'c' });
  ctx.restore(); T0();
}
