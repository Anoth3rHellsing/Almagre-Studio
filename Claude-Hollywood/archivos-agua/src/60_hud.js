/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LA INTERFAZ (fuente pixel 5×7 de los escenarios, en píxeles enteros)
   En juego: Ramiro y su vida arriba a la izquierda (con las migas, el periódico y los patitos que le siguen); la zona y la hora
   arriba a la derecha; el objetivo abajo; «E · HABLAR» sobre lo que se puede usar; carteles en los bordes que llevan a otra zona.
   El archivo (Tab): una carpeta de cartón con los cinco expedientes, su sello (ABIERTO / CERRADO), las pistas y los recortes.
   ===================================================================== */
const hpx = (k = 1) => Math.max(2, Math.round(H / 260 * k));
function txt(s, x, y, p, col, o = {}) { s = limpiaTxt(s); const w = s.length * 6 * p; const xx = Math.round(o.align === 'c' ? x - w / 2 : o.align === 'r' ? x - w : x);
  if (o.sombra !== false) pxText(ctx, s, xx + p, Math.round(y) + p, p, '#000'); pxText(ctx, s, xx, Math.round(y), p, col, o.shake ? { shake: o.shake } : {}); return w; }
function barra(x, y, w, h, frac, c1, c2, o = {}) { const p = hpx();
  ctx.fillStyle = '#000'; ctx.fillRect(x - p, y - p, w + 2 * p, h + 2 * p); ctx.fillStyle = o.fondo || 'rgb(70,20,20)'; ctx.fillRect(x, y, w, h);
  if (o.ghost !== undefined) { ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(x, y, Math.round(w * clamp(o.ghost)), h); }
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(x, y, Math.round(w * clamp(frac)), h);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, y, Math.round(w * clamp(frac)), Math.max(1, Math.round(h / 4)));
  const n = o.seg ?? 10; for (let i = 1; i < n; i++) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(Math.round(x + w * i / n), y, p, h); } }
let HPG = 100;
function hudJuego() {
  const R = G.R, p = hpx(), x0 = Math.round(W * .03), y0 = Math.round(H * .04), Z = ZN();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  /* Ramiro */
  const face = ramCanvas({ p: 'stand', coat: R.coat, angry: enPelea(R), quack: G.t - R.quackT < .3 }), fc = Math.round(p * 1.5), bb = gridBox(face);
  ctx.fillStyle = '#000'; ctx.fillRect(x0 - p, y0 - p, 15 * fc + 2 * p, 13 * fc + 2 * p); ctx.fillStyle = 'rgb(46,70,66)'; ctx.fillRect(x0, y0, 15 * fc, 13 * fc);
  ctx.drawImage(face, bb.x0 + 3, 0, 15, 13, x0, y0, 15 * fc, 13 * fc);
  const bx = x0 + 15 * fc + 4 * p, bw = Math.round(W * .2), bh = 4 * p;
  txt(R.coat === 'none' ? 'RAMIRO' : 'AGENTE LAGOS', bx, y0, p, '#ffd84a');
  HPG = Math.max(R.hp, HPG - 28 / 60); barra(bx, y0 + 12 * p, bw, bh, R.hp / RAM.HP, R.hp < 30 && Math.floor(G.rt * 4) % 2 ? 'rgb(255,250,150)' : 'rgb(255,220,90)', 'rgb(230,130,30)', { ghost: HPG / RAM.HP });
  /* mientras se cura: la barra brilla en verde y una muesca marca hasta dónde llegará */
  if (R.regen) { const tope = (G.enc || gotaVivas().length ? REGEN.pelea : REGEN.calma), by = y0 + 12 * p; ctx.fillStyle = `rgba(140,255,154,${.25 + .2 * Math.sin(G.rt * 8)})`; ctx.fillRect(bx, by, Math.round(bw * R.hp / RAM.HP), bh);
    ctx.fillStyle = '#8cff9a'; ctx.fillRect(Math.round(bx + bw * tope) - p / 2, by - p, p, bh + 2 * p); }
  let ix = bx, iy = y0 + 12 * p + bh + 5 * p;
  { const w = hudHerramienta(ix, iy, p); if (w) ix += w + 6 * p; }
  if (PRG.f.periodico) ix += txt(G.R.disfraz ? 'PERIÓDICO: ESCONDIDO' : 'N PERIÓDICO', ix, iy, p, G.R.disfraz ? '#9fe3ff' : '#d8d0c0') + 6 * p;
  if (G.siguen) txt(`PATITOS ${G.siguen}`, ix, iy, p, '#ffe070');
  /* la zona y la hora */
  txt(Z.nombre, W - x0, y0, p, '#ffffff', { align: 'r' }); txt(horaTxt(G.hora), W - x0, y0 + 12 * p, p, '#bfe8ff', { align: 'r' });
  if (G.score) txt(String(G.score).padStart(6, '0'), W - x0, y0 + 24 * p, p, '#d8d0c0', { align: 'r' });
  /* combo */
  const n = G.combo.n; if (n >= 2 && G.t - G.combo.t < 1.4) { const q = hpx(1.7), s = `${n} GOLPES`, r = n >= 8 ? '¡TREMENDO!' : n >= 4 ? '¡GENIAL!' : '';
    txt(s, W - x0, H * .3, q, n >= 4 ? '#ff8cc0' : '#ffd84a', { align: 'r', shake: Math.floor(G.t * 12) }); if (r) txt(r, W - x0, H * .3 + 13 * q, hpx(1.2), '#ffffff', { align: 'r' }); }
  /* el objetivo */
  if (!enDialogo() && G.phase === 'play' && !(G.jefe && G.jefe.st !== 'dead')) { const [id, s] = objetivo(), q = hpx(1.05), lab = id ? `EXP. ${id} · ` : ''; const w = (lab.length + s.length) * 6 * q;
    ctx.fillStyle = 'rgba(14,16,26,.55)'; ctx.fillRect(Math.round(W / 2 - w / 2 - 6 * q), Math.round(H - 26 * q), Math.round(w + 12 * q), 15 * q);
    const xx = W / 2 - w / 2; txt(lab, xx, H - 24 * q, q, '#ffd84a'); txt(s, xx + lab.length * 6 * q, H - 24 * q, q, '#ffffff'); }
  ctx.restore(); T0();
}
/* «E · HABLAR CON VALERIA» sobre lo que hay cerca, y los carteles de los bordes («← LA PLAZA MAYOR») */
function hudCerca(c) {
  if (!c || enDialogo()) return; const p = hpx(1.1), q = devAt(c.x, (c.y || 0) + (c.who ? (ELENCO[c.who].cell * elencoCanvas(c.who, {}).height) + 18 : 50), c.z), s = (TOUCH ? '' : 'E · ') + c.label, w = s.length * 6 * p;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const x = clamp(q[0] - w / 2, 8, W - w - 8), y = clamp(q[1] - 14 * p, 8, H * .7);
  ctx.fillStyle = 'rgba(14,16,26,.75)'; ctx.fillRect(x - 3 * p, y - 2 * p, w + 6 * p, 14 * p); txt(s, x, y, p, '#ffd84a', { sombra: false }); ctx.restore(); T0();
}
/* la fuente pixel solo tiene «▶»: las otras flechas son esa misma, girada */
function flecha(x, y, p, ang, col = '#ffffff') { ctx.save(); ctx.translate(Math.round(x + 2.5 * p), Math.round(y + 5.5 * p)); ctx.rotate(ang); pxText(ctx, '▶', -2.5 * p, -5.5 * p, p, col); ctx.restore(); }
function hudBordes() {
  const Z = ZN(), R = G.R, p = hpx(1.2); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cartel = (s, x, y, ang) => { const w = (s.length + 2) * 6 * p, x0 = ang === 0 ? x - w : x; ctx.fillStyle = 'rgba(14,16,26,.6)'; ctx.fillRect(x0 - 4 * p, y - 3 * p, w + 8 * p, 15 * p);
    if (ang === 0) { txt(s, x0, y, p, '#ffffff', { sombra: false }); flecha(x - 6 * p, y, p, 0); } else { flecha(x0, y, p, ang); txt(s, x0 + 12 * p, y, p, '#ffffff', { sombra: false }); } };
  if (!G.enc) {
    if (Z.izq && R.x < Z.x0 + 500) cartel(ZONAS[Z.izq.a].nombre, W * .03, H * .5, PI);
    if (Z.der && R.x > Z.x1 - 500) cartel(ZONAS[Z.der.a].nombre, W * .97, H * .5, 0);
    if (Z.abajo && R.z < Z.z0 + 120) cartel(ZONAS[Z.abajo.a].nombre, W / 2 - 60 * p, H * .84, PI / 2);
  }
  ctx.restore(); T0();
}
/* carteles grandes: el nombre de la zona al llegar, «¡PELEA!», «¡DESPEJADO!» */
function hudCartel() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const B = G.banner; if (B && G.t >= B.t0 && G.t < B.t1) { const a = G.t - B.t0, k = 1 + .4 * Math.exp(-a * 8), p = Math.round(H / 80 * k); ctx.globalAlpha = clamp(a / .12) * clamp((B.t1 - G.t) / .25);
    txt(B.s1, W / 2, H * .17, p, '#ffd84a', { align: 'c' }); if (B.s2) txt(B.s2, W / 2, H * .17 + 13 * p, Math.round(p * .6), '#ffffff', { align: 'c' }); ctx.globalAlpha = 1; }
  const L = G.llegada; if (L && G.rt - L.t0 < 3) { const a = G.rt - L.t0, al = clamp(a / .3) * clamp((3 - a) / .5), p = hpx(1.9); ctx.globalAlpha = al;
    txt(L.s1, W / 2, H * .3, p, '#ffffff', { align: 'c' }); txt(`${L.s2} · ${horaTxt(G.hora)}`, W / 2, H * .3 + 14 * p, hpx(1.1), '#e8d9b0', { align: 'c' }); ctx.globalAlpha = 1; }
  const N = G.nota; if (N && G.t - N.t0 < N.dur) { ctx.globalAlpha = clamp((N.t0 + N.dur - G.t) / .25); txt(N.s, W / 2, H * .38, hpx(1.3), '#ffffff', { align: 'c' }); ctx.globalAlpha = 1; }
  /* el sello de un expediente que se cierra */
  const S = G.sello; if (S && G.rt - S.t0 < 2.6) { const a = G.rt - S.t0, k = 1 + 1.2 * Math.exp(-a * 14), al = clamp((2.6 - a) / .4), cx = W * .5, cy = H * .5;
    ctx.globalAlpha = al; ctx.translate(cx, cy); ctx.rotate(-.12); ctx.scale(k, k); const p = hpx(1.3), s1 = S.id[0] === 'E' ? `EPISODIO ${S.id.slice(1)}` : `EXPEDIENTE ${S.id}`, s2 = 'CERRADO', w = s2.length * 6 * p;
    ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = 2 * p; ctx.strokeRect(-w / 2 - 6 * p, -18 * p, w + 12 * p, 34 * p); txt(s1, 0, -14 * p, Math.round(p * .5), 'rgb(220,50,50)', { align: 'c', sombra: false }); txt(s2, 0, -2 * p, p, 'rgb(220,50,50)', { align: 'c', sombra: false }); }
  ctx.restore(); T0();
}
/* el archivo: una carpeta de cartón con los expedientes */
function hudArchivo() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(10,8,14,.7)'; ctx.fillRect(0, 0, W, H);
  const fx0 = W * .05, fy0 = H * .04, fw = W * .9, fh = H * .92, p = hpx(.95), ps = Math.max(2, p - 1), tit = fx0 + 11 * 6 * p, maxc = Math.floor((fx0 + fw - 70 * p - tit) / (6 * ps));
  ctx.fillStyle = 'rgb(214,186,132)'; ctx.fillRect(fx0, fy0 + 16 * p, fw, fh - 16 * p); ctx.fillRect(fx0, fy0, fw * .3, 18 * p);
  ctx.fillStyle = 'rgba(120,90,50,.25)'; for (let i = 0; i < 40; i++) ctx.fillRect(fx0 + hsh(i, 1) * fw, fy0 + 16 * p + hsh(i, 2) * (fh - 20 * p), 3 * p, 1);
  txt('ARCHIVOS DE A.G.U.A.', fx0 + 6 * p, fy0 + 4 * p, p, '#3a2a18', { sombra: false });
  txt('ALTO SECRETO', fx0 + fw - 6 * p, fy0 + 22 * p, p, 'rgb(190,40,40)', { align: 'r', sombra: false });
  let y = fy0 + 35 * p;
  for (const C of CASOS.filter(C => !C.episodio)) { const st = PRG.casos[C.id], col = st === 'bloqueado' ? 'rgba(58,42,24,.4)' : '#3a2a18';
    txt(`EXP. ${C.id}`, fx0 + 8 * p, y, p, col, { sombra: false }); txt(st === 'bloqueado' ? `???????? · ${C.fecha}` : `${C.titulo} · ${C.fecha}`, tit, y, p, col, { sombra: false });
    if (st !== 'bloqueado') { const res = `${C.lugar} · ${C.resumen}`; txt(res.length > maxc ? res.slice(0, maxc - 3) + '...' : res, tit, y + 10 * p, ps, 'rgba(58,42,24,.8)', { sombra: false });
      const sc = st === 'cerrado' ? 'rgb(190,40,40)' : 'rgb(40,110,60)', ss = st === 'cerrado' ? 'CERRADO' : 'ABIERTO'; ctx.strokeStyle = sc; ctx.lineWidth = p; const sw = ss.length * 6 * p + 6 * p; ctx.strokeRect(fx0 + fw - sw - 10 * p, y - 3 * p, sw, 13 * p); txt(ss, fx0 + fw - 13 * p, y, p, sc, { align: 'r', sombra: false }); }
    y += 16 * p; }
  const F = PRG.f, pistas = [F.pistaArandela && 'ARANDELA DE LATÓN CON UNA GOTA (EL GAZNATE DEL LEÓN)', F.pistaSilbato && 'UN SILBATO CON UNA GOTA (OLGA, EN LA PLAYA)', F.pistaEtiqueta && 'UNA ETIQUETA: "REVISADA. G." (VAPORETTA)',
    F.pistaRegadera && 'UNA GOTA GRABADA EN EL ASA DE DOÑA REGADERA', F.pistaTapa && 'UNA GOTA EN LA TAPA DE DON HIDRANTE', F.pistaEntrada && 'UNA ENTRADA DE TEATRO: FILA G, CON UNA GOTA (DOÑA TRAGEDIA)', F.crecida && 'OTRA ARANDELA IGUAL (EL BARRO DE LA RIBERA)', F.final && 'UN SOBRE CON UN SELLO DE GOTA (EL CAJÓN DE ROSA)'].filter(Boolean);
  txt('PISTAS', fx0 + 8 * p, y, p, 'rgb(190,40,40)', { sombra: false }); y += 11 * p;
  if (!pistas.length) { txt('NINGUNA, DE MOMENTO.', fx0 + 8 * p, y, p, 'rgba(58,42,24,.7)', { sombra: false }); y += 11 * p; }
  else { const col = fw / 2, filas = Math.ceil(pistas.length / 2), mx = Math.floor((col - 16 * p) / (6 * ps)); pistas.forEach((s_, i) => { const t_ = '· ' + s_; txt(t_.length > mx ? t_.slice(0, mx - 3) + '...' : t_, fx0 + 8 * p + (i >= filas ? col : 0), y + (i % filas) * 10 * ps, ps, '#3a2a18', { sombra: false }); }); y += filas * 10 * ps; }
  y += 4 * p; txt(`RECORTES DEL ECO: ${F.recortes.length}/6 · PATITOS: ${PRG.casos['003'] === 'cerrado' ? 'EN CASA' : `${F.patitos.length}/3`}${F.final ? ` · JEFES SECRETOS: ${Object.keys(F.secretos).length}/${SECRETOS.length}` : ''} · PUNTOS: ${G.score}`, fx0 + 8 * p, y, ps, '#3a2a18', { sombra: false });
  txt('TAB: CERRAR', fx0 + fw - 6 * p, fy0 + 4 * p, p, 'rgba(255,255,255,.85)', { align: 'r' });
  ctx.restore(); T0();
}
/* la ayuda de los mandos (pausa) */
const MANDOS = [['MOVER', 'FLECHAS / WASD'], ['HABLAR, ENTRAR', 'E / ENTER'], ['GOLPE', 'J / Z · TRES: COMBO CON GANCHO'], ['SALTO', 'K / X / ESPACIO · +GOLPE: PATADA'],
  ['CARRERILLA', 'DOS TOQUES A UN LADO + GOLPE'], ['COZ', 'ATRÁS + GOLPE'], ['GIRO', 'L / C'], ['AGARRAR', 'ANDA CONTRA UNA GOTA · GOLPE: LANZARLA'], ['HERRAMIENTA', 'I: USAR (PARAGUAS: MANTENER) · Q: CAMBIAR'],
  ['PERIÓDICO', 'N (CUANDO LO TENGAS)'], ['MAPA', 'M: VIAJAR POR LAS ALCANTARILLAS'], ['ARCHIVO', 'TAB'], ['PAUSA', 'P / ESC']];
/* el volumen: diez casillas (encendidas hasta el nivel) y el número */
function volBarra(x, y, p, n, sel) { for (let i = 0; i < 10; i++) { ctx.fillStyle = '#000'; ctx.fillRect(x + i * 5 * p + p, y + p, 4 * p, 7 * p); ctx.fillStyle = i < n ? (sel ? '#ffd84a' : '#d8d0c0') : 'rgba(255,255,255,.18)'; ctx.fillRect(x + i * 5 * p, y, 4 * p, 7 * p); }
  return txt(n ? String(n) : 'NO', x + 52 * p, y, p, sel ? '#ffd84a' : '#d8d0c0') + 52 * p; }
function hudPausa() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(10,8,14,.8)'; ctx.fillRect(0, 0, W, H);
  const p = hpx(1.15), x0 = W * .14, xb = x0 + 16 * 6 * p; txt('PAUSA', W / 2, H * .06, Math.round(H / 110), '#ffd84a', { align: 'c' });
  const C = CANC[musModo()]; if (C && VOL.mus) txt('SONANDO: ' + C.nombre, W / 2, H * .06 + 12 * Math.round(H / 110), hpx(.95), '#bfe8ff', { align: 'c' });
  let y = H * .23;
  [['MÚSICA', 'mus'], ['EFECTOS', 'sfx']].forEach(([a, k], i) => { const sel = PAUSA.i === i; if (sel) txt('▶', x0 - 9 * p, y, p, '#ffd84a'); txt(a, x0, y, p, sel ? '#ffd84a' : '#d8d0c0'); const w = volBarra(xb, y, p, VOL[k], sel);
    if (sel) txt(TOUCH ? 'CRUCETA' : 'FLECHAS', xb + w + 6 * p, y, p, 'rgba(255,255,255,.55)'); y += 12 * p; });
  { const sel = PAUSA.i === 2; if (sel) txt('▶', x0 - 9 * p, y, p, '#ffd84a'); txt('APUNTAR', x0, y, p, sel ? '#ffd84a' : '#d8d0c0');
    const w = txt(AYUDA.apunta ? 'SÍ: TAMBIÉN LOS CARRILES DE AL LADO' : 'NO', xb, y, p, AYUDA.apunta ? '#8cff9a' : '#d8d0c0'); if (sel) txt(TOUCH ? 'CRUCETA' : 'FLECHAS', xb + w + 6 * p, y, p, 'rgba(255,255,255,.55)'); y += 12 * p; }
  y += 4 * p;
  MANDOS.forEach(([a, b], i) => { txt(a, x0, y + i * 10 * p, p, '#ffd84a'); txt(b, xb, y + i * 10 * p, p, '#ffffff'); });
  txt('MANDO: A SALTO · X GOLPE · B GIRO · Y HABLAR · RB HERRAMIENTA · LT CAMBIAR · LB MAPA', W / 2, H * .95, hpx(.78), 'rgba(255,255,255,.7)', { align: 'c' });
  ctx.restore(); T0();
}
/* la portada: el parque al amanecer con el pato del estanque */
function hudPortada() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(10,14,30,.6)'); g.addColorStop(.55, 'rgba(10,14,30,.1)'); g.addColorStop(1, 'rgba(10,14,30,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const p = Math.round(H / 80); txt('ARCHIVOS DE A.G.U.A.', W / 2, H * .1, p, '#bfe8ff', { align: 'c' });
  txt('EL PRIMER AÑO DE RAMIRO LAGOS', W / 2, H * .1 + 14 * p, hpx(1.8), '#ffd84a', { align: 'c' });
  const ops = MENU.ops(), q = hpx(1.6);
  ops.forEach((o, i) => { const sel = i === MENU.i, y = H * .6 + i * 11.5 * q;
    if (!o[2]) { txt((sel ? '▶ ' : '  ') + o[0], W / 2, y, q, sel ? '#ffd84a' : 'rgba(255,255,255,.8)', { align: 'c' }); return; }
    /* las filas del volumen, más pequeñas: nombre a la izquierda del centro y las casillas a la derecha */
    const r = hpx(1.1), yy = y + 3 * r; txt((sel ? '▶ ' : '  ') + o[0], W / 2 - 4 * r, yy, r, sel ? '#ffd84a' : 'rgba(255,255,255,.7)', { align: 'r' });
    if (o[2] === 'ayuda') txt(AYUDA.apunta ? 'SÍ' : 'NO', W / 2 + 2 * r, yy, r, sel ? '#ffd84a' : AYUDA.apunta ? '#8cff9a' : '#d8d0c0'); else volBarra(W / 2 + 2 * r, yy, r, VOL[o[2]], sel); });
  txt(TOUCH ? 'TOCA PARA EMPEZAR · CON SONIDO' : 'FLECHAS Y ENTER · CON SONIDO', W / 2, H * .93, hpx(1.05), 'rgba(255,255,255,.8)', { align: 'c' });
  ctx.restore(); T0();
}
/* los créditos del final del año (y se sigue jugando) */
function hudFin() {
  const C = G.creditos; if (!C) return; const a = G.rt - C.t0; if (a > 9) { G.creditos = null; return; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(6,6,10,${Math.min(.85, a)})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = clamp(a - .5) * clamp((9 - a) / .8);
  txt('ARCHIVOS DE A.G.U.A.', W / 2, H * .3, Math.round(H / 90), '#bfe8ff', { align: 'c' }); txt('FIN DEL PRIMER AÑO', W / 2, H * .42, hpx(2), '#ffd84a', { align: 'c' });
  txt('RAMIRO LAGOS VOLVERÁ EN "LICENCIA PARA GRAZNAR".', W / 2, H * .55, hpx(1.3), '#ffffff', { align: 'c' });
  txt('MODO LIBRE: TODAS LAS HERRAMIENTAS (Q) Y TRES JEFES SECRETOS ESCONDIDOS.', W / 2, H * .63, hpx(1.05), '#e8d9b0', { align: 'c' });
  txt('PISTA: EL SÓTANO DE LOS ULLOA, LA AZOTEA DEL MEDIALUNA Y UNA OLLA QUE NADIE DESTAPA.', W / 2, H * .69, hpx(.95), 'rgba(232,217,176,.8)', { align: 'c' });
  ctx.restore(); T0();
}
