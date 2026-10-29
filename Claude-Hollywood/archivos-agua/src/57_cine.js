/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LAS CINEMÁTICAS
   cine(def, alAcabar): una lista de planos. Cada plano:
     d (duración), zona, hora, x → x2 y zoom → zoom2 (la cámara, con suavizado), zc (profundidad del encuadre), sacude(t),
     actores(t, u) → [{ z, draw }], subs [[t, quién, texto, cara]], fx [[t, función]], card { s1, s2, col }, negro, blanco(t),
     musica (o la de la cinemática), al() (al empezar el plano), cam(t, u) (la cámara a mano, para los planos de película).
   El juego se para y todo va por el reloj de la cinemática, a pasos de 1/60 s (así el bot las ve igual que una persona).
   Mantener E, J o K: a triple velocidad. P o Esc: saltar. Lo que cambia el juego va en alAcabar, que siempre se ejecuta.
   ===================================================================== */
function cine(def, fin) { G.cine = { def, i: 0, t: 0, fin, zona0: G.zona }; cinePlano(); }
function cinePlano() { const C = G.cine, P = C.def.planos[C.i]; if (P.zona) { asegura(P.zona); G.zona = P.zona; } if (P.hora != null) G.hora = P.hora; if (P.al) P.al(); }
const cinePl = () => G.cine && G.cine.def.planos[G.cine.i];
function cineTick(hit) {
  const C = G.cine, h = INP.held, k = h.act || h.atk || h.jump ? 3 : 1;
  if (hit.pause) return cineFin();
  const P = cinePl(), t0 = C.t; C.t += DT * k;
  for (const [ft, fn] of P.fx || []) if (ft >= t0 && ft < C.t) fn();
  /* los bleeps del subtítulo que se está escribiendo */
  const S = cineSub(P, C.t); if (S && k === 1) { const n0 = Math.floor((t0 - S[0]) * 30), n1 = Math.floor((C.t - S[0]) * 30); if (n1 > n0 && n1 % 2 === 0 && n1 <= S[2].length && S[1] !== 'narr') sfxBleep(S[1], n1); }
  if (C.t >= P.d) { C.i++; C.t = 0; if (C.i >= C.def.planos.length) return cineFin(); cinePlano(); }
}
function cineFin() {
  const C = G.cine; G.cine = null; G.zona = C.def.zonaFin || C.zona0;
  if (C.def.rFin) { G.R.x = C.def.rFin[0]; G.R.z = C.def.rFin[1]; }
  const Z = ZN(); G.camX = clamp(G.R.x, camLim(Z)[0], camLim(Z)[1]);
  if (C.fin) C.fin();
}
/* el subtítulo vigente: el último que ha empezado (dura hasta el siguiente o hasta su cuarto campo de tiempo) */
function cineSub(P, t) { let S = null; for (const s of P.subs || []) if (t >= s[0]) S = s; return S; }
function cineMusica() { const P = cinePl(); return P.musica !== undefined ? P.musica : G.cine.def.musica ?? null; }
/* la cámara de un plano: la de la zona, pero con la x y el zoom que diga el plano (sin topes) */
function camCine(Z, x, zoom, zc, yc, sy) {
  const C = Z.cam;
  if (C.cz != null) return frZ(x, C.cz, zc ?? C.zc, zoom, (yc ?? C.yc) - (Z.suelo || 0), sy ?? C.sy, C.cy);
  if (C.sigue) { const z = zc ?? (Z.z0 + Z.z1) / 2; return frZ(x, z - C.sigue, z, zoom, yc ?? C.yc, sy ?? C.sy, C.cy); }
  const c = fr(x, (zc ?? C.zc) - (zc == null ? C.zcam || 0 : 0), zoom, yc ?? C.yc, sy ?? C.sy);
  if (C.zcam && zc == null) c.z = C.zcam;
  if (C.followZ) c.z = clamp((zc ?? 620) - C.zc + 120, -400, 700);
  return c;
}
function cineDraw() {
  const C = G.cine, P = cinePl(), t = C.t, u = clamp(t / P.d), Z = ZN();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  if (P.negro) { ctx.fillStyle = '#0c0b10'; ctx.fillRect(0, 0, W, H); if (P.actores) for (const a of P.actores(t, u)) a.draw(); }
  else {
    const e = P.lin ? u : sm(u), x = lerp(P.x, P.x2 ?? P.x, e), z0 = Z.cam.zoom, zoom = lerp(P.zoom ?? z0, P.zoom2 ?? P.zoom ?? z0, e), sa = P.sacude ? P.sacude(t) : 0;
    SHX = sa ? Math.sin(G.rt * 61) * sa * U : 0; SHY = sa ? Math.cos(G.rt * 47) * sa * U : 0;
    camSet(P.cam ? P.cam(t, u) : camCine(Z, x, zoom, P.zc, P.yc, P.sy)); T0();
    const acts = P.actores ? P.actores(t, u) : [];
    Z.draw(G.rt, put_ => { for (const a of acts) put_(a.z, a.draw); }); if (Z.suelo) CAM.y += Z.suelo;
    nocheVelo(G.zona); climaVelo(G.zona); T0();
    if (P.encima) P.encima(t, u);
    postFx(G.rt, { tone: Z.interior ? [255, 240, 222] : [246, 242, 232], vig: .6 });
    SHX = SHY = 0;
  }
  if (P.blanco) { const a = P.blanco(t); if (a > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  if (P.card) cineCartel(P.card, t, P.d);
  /* las franjas negras (la de abajo, más alta: ahí van los subtítulos): entran en el primer plano y salen en el último */
  const N = C.def.planos.length, k = (C.i === 0 ? sm(t / .45) : 1) * (C.i === N - 1 ? sm((P.d - t) / .45) : 1), th = Math.round(H * .08 * k), bh = Math.round(H * .17 * k);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, th); ctx.fillRect(0, H - bh, W, bh);
  if (k > .9) txt(TOUCH ? 'II: SALTAR' : 'P: SALTAR · MANTÉN E: DEPRISA', W - 10, Math.round(th / 2 - 4), hpx(.8), 'rgba(255,255,255,.45)', { align: 'r', sombra: false });
  ctx.restore(); T0();
  /* el subtítulo, letra a letra, en la franja de abajo, con el retrato de quien habla */
  const S = cineSub(P, t); if (S && k > .6 && (S[4] == null || t < S[0] + S[4])) cineSubtitulo(S[1], limpiaTxt(S[2]), S[3] || {}, Math.floor((t - S[0]) * 30), H - bh, bh);
  /* fundidos */
  const fi = P.fundido && C.i === 0 ? 1 - clamp(t / .5) : 0, fo = P.fundidoFin ? clamp((t - P.d + .5) / .5) : 0, f = Math.max(fi, fo);
  if (f > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(6,6,10,${f})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  T0();
}
function cineSubtitulo(who, s, face, n, y0, bh) {
  const p = hpx(1.05); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); let tx = Math.round(W * .1);
  if (who !== 'narr') { const R = retrato(who, face), ph = bh - 16 * p, kk = Math.max(1, Math.floor(ph / R.sh)), pw = R.sw * kk; ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(60,70,90,.6)'; ctx.fillRect(tx, y0 + 8 * p, pw, R.sh * kk); ctx.drawImage(R.c, R.sx, R.sy, R.sw, R.sh, tx, y0 + 8 * p, pw, R.sh * kk); tx += pw + 6 * p;
    txt(nombreDe(who), tx, y0 + 7 * p, p, '#ffd84a', { sombra: false }); }
  const cols = Math.floor((W * .92 - tx) / (6 * p)), L = partirLineas(s, cols); let left = n, yy = y0 + (who === 'narr' ? 10 : 18) * p;
  for (const ln of L) { txt(ln.slice(0, Math.max(0, left)), tx, yy, p, who === 'narr' ? '#e8d9b0' : '#ffffff', { sombra: false }); left -= ln.length + 1; yy += 10 * p; if (left <= 0) break; }
  ctx.restore(); T0();
}
/* el cartel de presentación (los jefes, «AGENTE LAGOS»): una franja inclinada que entra de lado, con el nombre y su lema */
function cineCartel(c, t, d) {
  const t0 = c.t0 ?? 0, a = sm(clamp((t - t0) / .35)), b = sm(clamp((d - t) / .3)); if (t < t0) return;
  const off = (1 - a) * W * 1.2 - (1 - b) * W * 1.2, y = H * (c.y ?? .5), bh = H * .19;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(off, 0);
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.moveTo(-20, y - bh / 2 + 14); ctx.lineTo(W + 20, y - bh / 2 - 22); ctx.lineTo(W + 20, y + bh / 2 - 8); ctx.lineTo(-20, y + bh / 2 + 28); ctx.fill();
  ctx.fillStyle = c.col || '#ffd84a'; ctx.beginPath(); ctx.moveTo(-20, y - bh / 2); ctx.lineTo(W + 20, y - bh / 2 - 36); ctx.lineTo(W + 20, y + bh / 2 - 22); ctx.lineTo(-20, y + bh / 2 + 14); ctx.fill();
  const p = Math.round(H / 75); txt(c.s1, W / 2, y - 14 * p * .55, p, '#16141c', { align: 'c', sombra: false });
  if (c.s2) txt(c.s2, W / 2, y + 7 * p * .4, hpx(1.15), '#2a2430', { align: 'c', sombra: false });
  ctx.restore(); T0();
}
/* ---------- los actores de las cinemáticas ---------- */
const aRam = (x, z, f = {}, o = {}) => ({ z, draw: () => { const y = o.y || 0; if (!o.sinSombra) sombraPx(x, z, y, 16, o.k || 1);
  spritePose(ramCanvas({ p: 'stand', coat: 'beige', ...f }), x, y, z, { foot: KFS.FOOT, k: o.k || 1, flip: !!o.flip, rot: o.rot || 0, sx: o.sx || 1, sy: o.sy || 1, white: o.white || 0, a: o.a ?? 1 }); } });
const aNpc = (id, x, z, f = {}, o = {}) => ({ z, draw: () => { const y = o.y || 0; pxShadow(id, x, z, y); pxDraw(id, { blink: blinkAt(G.rt, x * .01 + z), ...f }, x, y, z, { flip: !!o.flip }); } });
const aPat = (x, z, f = {}, o = {}) => ({ z, draw: () => { sombraPx(x, z, o.y || 0, 8, KFS.KID); spritePose(patitoCanvas({ p: 'stand', ...f }), x, o.y || 0, z, { k: KFS.KID, foot: KFS.FOOT, flip: !!o.flip }); } });
/* Ramiro nadando (como los patos del estanque de la película: sin patas, meciéndose) */
const aFlota = (x, z, f = {}, o = {}) => ({ z, draw: () => { const c = pxCell('ramiro', z, o.k || 1), [fx, fy] = pxFoot(x, 0, z); pxBlit(elencoCanvas('ramiro', f), fx, fy + Math.round(o.bob || 0) * c, c, { flip: !!o.flip, crop: 6 + 11 }); } });
const aDibuja = (z, fn) => ({ z, draw: fn });
/* una onomatopeya fija de la cinemática (aparece en t0, crece y se va) */
function cineOno(s, x, y, z, t, t0, col = '#ffffff', dur = 1) {
  const a = t - t0; if (a < 0 || a > dur) return; const p = devAt(x, y, z), k = 1 + .5 * Math.exp(-a * 10), px = Math.max(2, Math.round(H / 150 * k)), w = s.length * 6 * px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .2); const xx = Math.round(clamp(p[0] - w / 2, 8, W - w - 8)), yy = Math.round(p[1] - 11 * px - a * 30 * H / 1000);
  pxText(ctx, limpiaTxt(s), xx + px, yy + px, px, '#000'); pxText(ctx, limpiaTxt(s), xx, yy, px, col, { shake: Math.floor(G.rt * 18) }); ctx.restore(); T0();
}
/* una nube de humo de dibujos animados (el cambio de ropa) */
function cinePuff(x, y, z, t, t0) {
  const a = t - t0; if (a < 0 || a > .9) return; const s = PS(z); ctx.save();
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, r = (20 + a * 90) * s, q = PJ(x + Math.cos(an) * r / s * .9, -(y + Math.sin(an) * r / s * .6), z), rr = (26 - a * 14) * s; ctx.fillStyle = `rgba(244,240,232,${1 - a / .9})`; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1, rr), 0, TAU); ctx.fill(); }
  ctx.restore();
}
/* la fedora suelta (cae del techo antes de posarse) */
const FEDORA_PAL = { K: PXK, H: [56, 50, 50], h: [38, 34, 34], B: [22, 18, 18] };
const fedoraCanvas = () => gridCanvas('fedora', () => gridOutline(['...............', '.....HHHHH.....', '....HHHHHHH....', '....hHHHHHh....', '....BBBBBBB....', '.HHHHHHHHHHHHH.', '..hhhhhhhhhhh..', '...............'].map(r => r.split(''))), FEDORA_PAL);
/* «Zzz» de Ramiro dormido */
function cineZzz(x, y, z, t) { for (let i = 0; i < 3; i++) { const a = (t * .6 + i / 3) % 1, p = devAt(x + a * 40, y + a * 60, z), px = Math.max(2, Math.round(H / 260 * (1 + a))); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.sin(a * PI); pxText(ctx, 'Z', p[0], p[1], px, '#ffffff'); ctx.restore(); } T0(); }
