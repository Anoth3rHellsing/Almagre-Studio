/* =====================================================================
   OPERACIÓN TÓNER · EL DUELO (agente A): la materia prima de «Dos patos. Una copistería.»
   · copiaDueloTN: LA COPIA EN LA PELEA. La misma cartulina plastificada de copiaPlastSV (sus piezas: copiaCajaSV, copiaFundaSV, copiaTonerSV),
     pero el pato impreso cambia de postura cuando la barra del escáner la recorre, y la cartulina, rígida, golpea como una tabla.
   · ramDueloTN: Ramiro en la pelea (ramiroKF con gabardina), que se cansa. sombreroTN: su fedora, suelta.
   · los efectos: boingTN, impactoTN, estelaTN (y peleaVueloTN: por dónde va quien sale despedido), nicLineasTN, calorTN.
   · la utilería: paleTN, foliosVuelanTN, garrafaTN, aguaGarrafaTN, charcoTN, gomaGastaTN, dispensadorDueloTN (el dispensador sin su garrafa).
   · hudDueloTN: el marcador (dos barras que se llaman las dos «RAMIRO LAGOS»). ramiroMojadoTN: Ramiro calado bajo la lluvia.
   Todo es función de t (y de lo que le pase la escena): nada guarda estado entre cuadros. Las posturas en gris de tóner se pintan una vez (caché).
   En el mundo, y es la altura en cm (hacia arriba). Lo que no lleva put_ se llama dentro del put_ de la escena (o en su fx).
   ===================================================================== */
const PELEA_TN = { toner: new Map(), mojado: new Map(), buf: null, buf2: null, vacio: null, hat: null, NC: 18, NF: 21, POSES: ['guard', 'chop', 'kick', 'punchN', 'reach', 'crane', 'spinK'] };

/* =========================== LAS POSTURAS IMPRESAS =========================== */
/* una postura: nada o 'stand' (de pie: la de siempre) → null; un nombre de KFPOSE → { p }; o las opciones de ramiroKF tal cual */
function peleaPoseTN(p) { if (p == null || p === 'stand') return null; if (typeof p === 'string') return { p }; if ((p.p == null || p.p === 'stand') && Object.keys(p).every(k => k === 'p')) return null; return p; }
/* LA REJILLA DE UNA POSTURA DE CUAC-FU, ENCAJADA EN LA CARTULINA: 18 columnas × 21 filas, las del cuadro de pie de Ramiro (así copiaFundaSV la
   coloca sola sobre el papel). El papel no da para más: a lo que no cabe se le acorta la cola (hasta tres columnas) y, si aún sobra, se le
   quitan celdas a lo que sale por delante (el ala estirada, la pata de la patada), fila a fila y sin tocar la punta. El contorno se rehace */
function peleaRejillaTN(f) { const NC = PELEA_TN.NC, NF = PELEA_TN.NF, PAD = KFS.PAD; let G = kfBuild(kfOpt({ coat: 1, hat: 1, eye: 'x', ...f })).g.map(r => r.slice()); const W0 = G[0].length;
  while (G.length < NF) G.unshift(Array(W0).fill('.')); while (G.length > NF) G.shift();
  const caja = () => { let l = W0, r = -1; for (const row of G) for (let x = 0; x < W0; x++) if (row[x] !== '.') { if (x < l) l = x; if (x > r) r = x; } return [l, r]; };
  let [l, r] = caja(), sobra = r - l + 1 - NC;
  /* 1 · la cola (filas 12–17, a la izquierda del cuerpo) */
  if (sobra > 0) { for (let k = Math.min(3, sobra); k > 0; k--) for (let y = 12; y <= 17; y++) { G[y].splice(PAD + 2, 1); G[y].unshift('.'); } [l, r] = caja(); sobra = r - l + 1 - NC; }
  /* 2 · lo que sale por delante: en cada fila se quitan `sobra` celdas de la zona (primero los huecos, luego las celdas repetidas) */
  if (sobra > 0) { let bajo = true; for (let y = 0; y < 12; y++) for (let x = PAD + 18; x < W0; x++) if (G[y][x] !== '.') bajo = false;
    const c0 = bajo ? PAD + 16 : PAD + 18, y0 = bajo ? 12 : 0;
    for (let y = y0; y < NF; y++) { const row = G[y]; let c1 = Math.max(c0, r - 3);
      for (let k = 0; k < sobra; k++) { let q = -1; for (let x = c0; x <= c1 && q < 0; x++) if (row[x] === '.') q = x; for (let x = c0; x <= c1 && q < 0; x++) if (row[x] === row[x - 1]) q = x;
        for (let x = c0; x <= c1 && q < 0; x++) if ((row[x] === 'K') === (row[x - 1] === 'K')) q = x; if (q < 0) q = c0; row.splice(q, 1); row.push('.'); c1--; } } }
  G = gridOutline(G); [l, r] = caja(); const off = Math.max(0, Math.min(l, Math.max(PAD, r - (NC - 1))));
  return G.map(row => row.slice(off, off + NC)); }
/* el cuadro de una postura tal como queda impreso en la cartulina: gris, con contraste duro y rayas de tóner (la cuenta de copiaCanvas) y los
   claros bajados a gris medio (la de copiaTonerSV). En gris, el ala (gris claro) y la gabardina (ocre) salían del mismo tono y la postura no se
   leía: LAS ALAS Y LA PATA LEVANTADA SE IMPRIMEN EN TÓNER DENSO (casi negras). Y como el sello COMPULSADA cae justo encima del cuerpo, el cuadro lleva además en
   `.lim` la capa de LO QUE SE MUEVE (las alas, la pata de la patada y su contorno) en negro: copiaDueloTN la repasa por encima del sello (el
   tóner denso se transparenta bajo la tinta morada). f = opciones de ramiroKF (p, beak…; ya lleva gabardina, fedora y gafas). Una vez, en caché */
function peleaTonerTN(f) { const key = JSON.stringify(f); let m = PELEA_TN.toner.get(key); if (m) return m; if (PELEA_TN.toner.size > 120) PELEA_TN.toner.clear();
  const G = peleaRejillaTN(f), pal = ELENCO.ramiroKF.pal, w = PELEA_TN.NC, h = PELEA_TN.NF; m = mk(w, h); const g = m.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  const L = mk(w, h), gl = L.getContext('2d'), il = gl.createImageData(w, h), dl = il.data, mueve = (x, y) => { const c = G[y] && G[y][x]; return c === 'S' || c === 's' || (c === 'Y' && y >= 12 && y <= 18); }; const cerca = (x, y) => mueve(x + 1, y) || mueve(x - 1, y) || mueve(x, y + 1) || mueve(x, y - 1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = G[y][x], col = pal[ch]; if (!col) continue; let li = ch === 'S' ? 66 : ch === 's' ? 44 : ch === 'Y' && y >= 12 && y <= 18 ? 84 : col[0] * .3 + col[1] * .59 + col[2] * .11; li = li < 90 ? li * .7 : Math.min(235, 60 + li * .85);
    if (y % 4 === 2) li *= .82; if ((x * 7 + y * 3) % 11 === 0) li = Math.min(250, li + 30); const v = li <= 70 ? li * .9 : 63 + (li - 70) * .62, q = (y * w + x) * 4; d[q] = d[q + 1] = d[q + 2] = v; d[q + 3] = 255;
    if (mueve(x, y) || (ch === 'K' && cerca(x, y))) { dl[q] = dl[q + 1] = v; dl[q + 2] = Math.min(255, v + 8); dl[q + 3] = 255; } }
  /* el cerco: una celda de papel alrededor de lo que se mueve, para que se recorte sobre el sello y sobre el propio cuerpo */
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (y * w + x) * 4; if (dl[q + 3]) continue; let toca = false; for (let j = -1; j <= 1 && !toca; j++) for (let i = -1; i <= 1; i++) { const c = G[y + j] && G[y + j][x + i]; if (mueve(x + i, y + j) || (c === 'K' && cerca(x + i, y + j) && !(i && j))) { toca = true; break; } }
    if (toca) { dl[q] = 238; dl[q + 1] = 241; dl[q + 2] = 244; dl[q + 3] = 190; } }
  g.putImageData(im, 0, 0); gl.putImageData(il, 0, 0); m.foot = ELENCO.ramiro.foot; m.lim = L; PELEA_TN.toner.set(key, m); return m; }

/* =========================== LA COPIA EN EL DUELO =========================== */
/* UN GOLPE ENTERO de la cartulina, u = 0…1: coge impulso (0–.3), sale (.3–.5), PEGA EN .5 (y se queda un instante), y vuelve a su sitio (.58–1).
   modo 'canto' (el canto de ala y el puño: cae hacia delante sobre su esquina de abajo y pega con la de arriba, a la altura de la cabeza de
   Ramiro), 'patada' (se echa atrás sobre la esquina de detrás y sale deslizando: pega con la esquina de abajo, levantada 26 cm) o 'giro' (la
   patada giratoria: una vuelta de peonza y pega de canto, a media altura). alc = A CUÁNTOS CM DE SU CANTO DE DELANTE (en reposo) PEGA: la
   base resbala lo que haga falta. Devuelve, en cm y mirando hacia delante: ax (lo que resbala), ay (lo que se levanta), rot (+ = inclinada
   hacia delante), peonza (vueltas), pico y py (dónde está la esquina que pega: cm por delante de su canto en reposo y altura), vel (0…1) */
function peleaGolpeTN(u, modo = 'canto', alc = 40) { const HC = 57, WC = 55, th = alc >= HC * Math.sin(.62) ? .62 : Math.asin(clamp(alc / HC, .15, 1));
  const K = { canto: [[-.26, -10, 0, 0], [th, Math.max(0, alc - HC * Math.sin(th)), 0, 0]], patada: [[-.14, -14, 0, 0], [-.5, alc + WC * (1 - Math.cos(.5)), 5, 0]], giro: [[-.16, -8, 0, 0], [.3, alc - HC * .5 * Math.sin(.3), 0, 1]] }[modo];
  if (!K) return peleaGolpeTN(u, 'canto', alc); const [C, I] = K, mez = (a, b, e) => a.map((v, i) => lerp(v, b[i], e)), Z = [0, 0, 0, 0]; let P, vel = 0;
  if (u < .3) P = mez(Z, C, sm(u / .3)); else if (u < .5) { const e = (u - .3) / .2; P = mez(C, I, e * e); vel = Math.sin(e * PI * .5); }
  else if (u < .58) { P = I.slice(); P[1] -= 3 * Math.sin((u - .5) / .08 * PI); vel = 1 - (u - .5) / .08; }
  else { const e = sm((u - .58) / .42); P = mez(I, [0, 0, 0, I[3]], e); P[0] += .05 * Math.sin(e * PI * 3) * (1 - e); }
  const [rot, ax, ay, peonza] = P; let pico, py;
  if (modo === 'patada') { pico = ax - WC * (1 - Math.cos(rot)); py = ay + WC * Math.sin(-rot); } else if (modo === 'giro') { pico = ax + HC * .5 * Math.sin(Math.max(0, rot)); py = HC * .5; } else { pico = ax + HC * Math.sin(Math.max(0, rot)); py = HC * Math.cos(rot); }
  return { rot, ax, ay, peonza, pico, py, vel, modo }; }
/* LA COPIA EN EL DUELO en (x, z). Sin postura, sin escáner y sin moverse es copiaTN tal cual (delega en ella): el empalme con las demás escenas.
   o.pose: la postura impresa (un nombre de KFPOSE: 'guard', 'chop', 'kick', 'punchN', 'reach', 'crane', 'spinK'…, u opciones de ramiroKF; nada o
     'stand' = de pie, la de siempre) · o.poseDe: la que tenía antes · o.scan (0…1): LA BARRA DEL ESCÁNER baja por la cartulina: por encima ya
     está la postura nueva y por debajo sigue la vieja; hasta .86 baja y de .86 a 1 es el destello del final. Sin o.scan, la postura nueva entera.
     Con o.scan y la misma postura antes y después (o sin ninguna), la barra pasa y no cambia nada (la megafonía atascada: scan yendo y viniendo
     entre 0 y .85)
   o.flip: hacia dónde mira, como en copiaSV (true: a la izquierda), PERO AQUÍ POR DEFECTO ES true: mira a la izquierda, hacia Ramiro
   o.rot (rad; + = se inclina hacia la derecha de la pantalla; pivota sobre la esquina de abajo de ese lado), o.dx (cm, se suman a x), o.y
   o.golpe (0…1): un golpe entero (peleaGolpeTN); o.modo ('canto' | 'patada' | 'giro'; sin dar, el de la postura: kick → patada, spinK → giro),
     o.alcance (a cuántos cm de su canto de delante pega: 40). Devuelve en .pico los cm que lleva avanzados la esquina que pega (en .5, o.alcance)
     y en .punta su [x, altura] de mundo (para impactoTN)
   o.vibra (0…1): el temblor del golpe que rebota en el plástico (¡BOING!): pásale una envolvente que se apague, p. ej. Math.exp(-(t - t0) * 4)
   o.peonza (vueltas): gira sobre su esquina como una peonza (se ve de canto y, a media vuelta, el dorso en blanco)
   o.frota (0…1): inclinada hacia delante, frota con la esquina de arriba (ñic)
   o.anda, o.fase (los «tacs», como en copiaSV), o.gotas, o.esquina, o.brillo, o.sello (1), o.a, o.k, o.f, o.zs, o.shadow, o.encima: los de copiaSV
   Registra posMark('copia'). Devuelve { x, y, w, h, cx, cy, cell, pico, punta } (la caja de pie en pantalla, px). */
function copiaDueloTN(put_, t, x, z, o = {}) { const flip = o.flip ?? true, P1 = peleaPoseTN(o.pose), sc = o.scan == null ? 1 : clamp(o.scan), P0 = sc < 1 ? peleaPoseTN(o.poseDe) : P1;
  const quieta = !o.rot && !o.dx && o.golpe == null && !o.vibra && !o.peonza && !o.frota;
  if ((o.tumba ?? 0) > 0 || (!P1 && !P0 && quieta && (sc <= 0 || sc >= 1))) { const oo = { ...o, flip }, R0 = typeof copiaTN === 'function' ? copiaTN(put_, t, x, z, oo) : copiaSV(put_, t, x, z, { sello: 1, ...oo }); return { ...(R0 || {}), pico: 0, punta: [x, 0] }; }
  const who = o.who ?? 'copia', y = o.y ?? 0, B = copiaCajaSV(), cell = pxCell('ramiro', z, o.k ?? 1), wp = B.wc * cell, hp = B.hc * cell, dir = flip ? -1 : 1, s0 = PS(z) * U, wE = wp / s0, hE = hp / s0;
  const p0 = P1 || P0 || {}, modo = o.modo ?? (/spin/i.test(p0.p || '') ? 'giro' : /kick/i.test(p0.p || '') ? 'patada' : 'canto'), gp = o.golpe == null ? null : peleaGolpeTN(clamp(o.golpe), modo, o.alcance ?? 40);
  const vib = clamp(o.vibra ?? 0), fr = clamp(o.frota ?? 0), ax = (o.dx ?? 0) + (gp ? gp.ax * dir : 0) + dir * 2 * Math.sin(t * 38) * fr, ay = gp ? gp.ay : 0;
  const rot = (o.rot ?? 0) + (gp ? gp.rot * dir : 0) + dir * (.34 + .05 * Math.sin(t * 38)) * fr + .03 * vib * Math.sin(t * 31 + 1), pz = (o.peonza ?? 0) + (gp ? gp.peonza : 0), cz = Math.cos(TAU * pz);
  const [fx0, fy0] = pxFoot(x + ax, y + ay, z), fx = Math.round(fx0), fy = Math.round(fy0), pico = gp ? gp.pico : 0;
  const R = { x: fx - wp / 2, y: fy - hp, w: wp, h: hp, cx: fx, cy: fy - hp / 2, cell, pico, punta: [x + ax + dir * (wE / 2 + (gp ? gp.pico - gp.ax : fr ? hE * Math.sin(.34 * fr) : 0)), y + (gp ? gp.py : hE * Math.cos(rot))] };
  if (z - CAM.z < 15) return R;
  const quack = hablaTP(who, t), fS = { spy: true, shades: true, quack, blink: ((t + 2.1) % 7.3) < .1, ...(o.f || {}), step: false, kick: false }, cuadro = P => P ? peleaTonerTN(quack ? { ...P, beak: 1 } : P) : copiaTonerSV(fS);
  put_(o.zs ?? z - .3, () => { const A = o.a ?? 1, sb = clamp(sc / .86), fl = sc > .86 && sc < 1 ? Math.sin(PI * (sc - .86) / .14) : 0, dorso = cz < 0; let c;
    /* 1 · lo impreso: de pie, una postura, o las dos partidas por la barra del escáner (por filas enteras del cuadro) */
    if (dorso) c = PELEA_TN.vacio || (PELEA_TN.vacio = mk(PELEA_TN.NC, PELEA_TN.NF));
    else if (sc >= .86 || P0 === P1) c = cuadro(P1); else if (sc <= 0) c = cuadro(P0);
    else { const a = cuadro(P1), b = cuadro(P0), n = PELEA_TN.NF, w = PELEA_TN.NC, kf = clamp(Math.floor(sb * (B.hc) + B.top - COPIA_SV.M + .5), 0, n); c = PELEA_TN.buf || (PELEA_TN.buf = mk(w, n)); const L = PELEA_TN.buf2 || (PELEA_TN.buf2 = mk(w, n)); c.lim = L;
      for (const [dst, sa, sb_] of [[c, a, b], [L, a.lim, b.lim]]) { const g = dst.getContext('2d'); g.clearRect(0, 0, w, n); if (kf > 0 && sa) g.drawImage(sa, 0, 0, w, kf, 0, 0, w, kf); if (kf < n && sb_) g.drawImage(sb_, 0, kf, w, n - kf, 0, kf, w, n - kf); } }
    /* 2 · la sombra: la raya bajo el canto (la de copiaPlastSV), que se va con ella y se aclara si se levanta */
    if (o.shadow !== false) { const wd = wE / 2 * Math.max(.12, Math.abs(cz)) + 1, Ps = poly3([[x + ax - wd, -y - .2, z - 2.5], [x + ax + wd, -y - .2, z - 2.5], [x + ax + wd, -y - .2, z + 2.5], [x + ax - wd, -y - .2, z + 2.5]]); if (Ps) { ctx.fillStyle = `rgba(22,22,36,${.3 * A * clamp(1 - ay / 40)})`; ctx.fill(Ps); } }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(fx, fy);
    /* 3 · el balanceo de los «tacs» (igual que en copiaPlastSV) */
    { const anda = clamp(o.anda ?? 0); if (anda > 0) { const fase = o.fase ?? t / COPIA_SV.TAC, n = Math.floor(fase), u = fase - n, s = (((n % 2) + 2) % 2) ? -1 : 1, sube = 1 - (2 * u - 1) * (2 * u - 1), ang = s * .15 * anda * sube;
        if (n >= 1 && u < .16 && fase !== n) { const e = u / .16, cx = s * wp / 2; ctx.strokeStyle = `rgba(30,30,44,${.55 * (1 - e) * anda * A})`; ctx.lineWidth = Math.max(1, .16 * cell); ctx.lineCap = 'round'; ctx.beginPath();
          for (const an of [-.5, -1.05, -1.6]) { const dx = Math.cos(an) * s, dy = Math.sin(an), r0 = (.9 + e * 1.4) * cell, r1 = (1.9 + e * 2.2) * cell; ctx.moveTo(cx + dx * r0, dy * r0 * .7); ctx.lineTo(cx + dx * r1, dy * r1 * .7); } ctx.stroke(); }
        ctx.translate(s * wp / 2, 0); ctx.rotate(ang); ctx.translate(-s * wp / 2, 0); } }
    /* 4 · el rastro del golpe: tres arcos detrás de la esquina que pega (canto) o tres rayas detrás del canto que avanza */
    if (gp && gp.vel > .02) { ctx.lineCap = 'round'; const v = gp.vel;
      if (modo === 'canto') { const a1 = -PI / 2 + rot, a0 = a1 - dir * .7 * v; for (let i = 0; i < 3; i++) { const rr = hp * (1 - i * .2); ctx.strokeStyle = `rgba(255,255,255,${(.62 - i * .16) * v * A})`; ctx.lineWidth = Math.max(1, (.5 - i * .1) * cell); ctx.beginPath(); ctx.arc(dir * wp / 2, 0, rr, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); } }
      else for (let i = 0; i < 4; i++) { const yy = -hp * (.16 + i * .22), x0 = -dir * wp * .56, L = wp * (.5 + .5 * hsh(i, 3.3)) * v; ctx.strokeStyle = `rgba(255,255,255,${.6 * v * A})`; ctx.lineWidth = Math.max(1, .34 * cell); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 - dir * L, yy); ctx.stroke(); } }
    /* 5 · la tabla: gira sobre la esquina de abajo del lado al que se inclina, se pone de canto (peonza) y tiembla (vibra) */
    { const s = rot >= 0 ? 1 : -1, piv = rot || pz ? s * wp / 2 : 0; ctx.translate(piv, 0); if (rot) ctx.rotate(rot); if (pz) ctx.scale(Math.sign(cz || 1) * Math.max(.07, Math.abs(cz)), 1); ctx.translate(-piv, 0);
      if (vib > 0) ctx.transform(1, 0, .1 * vib * Math.sin(t * 44), 1, 0, 0); }
    copiaFundaSV(ctx, t, c, cell, { ...o, flip, sello: dorso ? 0 : (o.sello ?? 1), encima: (g, w, h, ce) => { if (c.lim && !dorso) { g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = A * .92; if (flip) g.scale(-1, 1); g.drawImage(c.lim, Math.round(-w / 2 + (COPIA_SV.M - B.l) * ce), Math.round(-h + (COPIA_SV.M - B.top) * ce), c.width * ce, c.height * ce); g.restore(); }
      if (o.encima) { g.save(); o.encima(g, w, h, ce); g.restore(); }
      if (sc > 0 && sb < 1) { const yb = -h + sb * h, vh = h * .24, gr = g.createLinearGradient(0, yb - vh, 0, yb); gr.addColorStop(0, 'rgba(170,255,204,0)'); gr.addColorStop(1, 'rgba(170,255,204,.42)'); g.fillStyle = gr; g.fillRect(-w / 2, yb - vh, w, vh);
        g.fillStyle = 'rgba(120,255,176,.6)'; g.fillRect(-w / 2, yb - 1.1 * ce, w, 2.2 * ce); g.fillStyle = 'rgba(244,255,248,.98)'; g.fillRect(-w / 2, yb - .38 * ce, w, Math.max(1.5, .76 * ce)); }
      if (fl > 0) { g.fillStyle = `rgba(214,255,230,${.8 * fl})`; g.fillRect(-w / 2, -h, w, h); } } });
    /* 6 · el resplandor de la barra, que se sale de la cartulina, y el del destello */
    if ((sc > 0 && sb < 1) || fl > 0) { ctx.globalCompositeOperation = 'lighter'; const yb = fl > 0 ? -hp / 2 : -hp + sb * hp, rx = wp * (fl > 0 ? .95 + .25 * fl : 1.05), ry = fl > 0 ? hp * .8 : hp * .2, al = (fl > 0 ? .34 * fl : .3) * A;
      ctx.translate(0, yb); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(150,255,190,${al})`); gr.addColorStop(.55, `rgba(120,240,170,${al * .4})`); gr.addColorStop(1, 'rgba(120,240,170,0)'); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); }
    ctx.restore(); T0();
    posMark(who, x + ax, y + ay, z, hE); });
  return R; }

/* =========================== RAMIRO EN LA PELEA =========================== */
/* RAMIRO EN LA PELEA (ramiroKF con gabardina) con los pies en (x, altura y, z). o.p: la postura (nombre de KFPOSE; 'guard'), o.eye ('f' ceño ·
   'w' sorpresa · 's' cerrados · 'o' normales · 'x' gafas), o.hat (1; 0: lo ha perdido), o.beak (grazna; sin dar, cuando habla), o.wet (empapado, con
   gotas que le caen), o.sx, o.sy, o.rot (gira sobre los pies), o.flip (mira a la izquierda; por defecto, a la derecha, hacia la Copia),
   o.cansado (0…1: jadea: le sube y le baja el pecho, cabecea, se le escapan gotas de sudor y, muy cansado, abre el pico),
   o.tiembla (0…1: le tiembla el ala después de un golpe que rebota), o.tumbado (0…1: de espaldas en el suelo: la altura la pone sola),
   o.a, o.zs, o.shadow, o.after. Registra posMark('ramiro'). Devuelve { f } (el cuadro que ha usado, para coronaTP o kfJoints). */
function ramDueloTN(put_, t, x, y, z, o = {}) { const can = clamp(o.cansado ?? 0), vr = lerp(4.6, 8.4, can), re = can > 0 ? Math.sin(t * vr) : 0, tum = clamp(o.tumbado ?? 0), dir = o.flip ? -1 : 1, ti = clamp(o.tiembla ?? 0);
  const beak = o.beak ?? (hablaTP('ramiro', t) || (can > .7 && re > .25)), f = { p: o.p ?? 'guard', coat: 1, hat: (o.hat ?? 1) ? 1 : 0, eye: o.eye ?? 'f' };
  if (beak) f.beak = 1; if (o.wet) { f.wet = 1; f.ph = Math.floor(t * 4) % 2; } if (can > .3 && re < -.3 && !tum) f.nod = 1;
  const cm = ELENCO.ramiroKF.cell, jx = ti > 0 ? Math.round(Math.sin(t * 52) * 1.4 * ti) * cm * .5 : 0, sx = (o.sx ?? 1) * (1 - .022 * can * re), sy = (o.sy ?? 1) * (1 + .04 * can * re), rot = (o.rot ?? 0) - dir * PI / 2 * sm(tum), yy = (y || 0) + 6.5 * cm * Math.sin(PI / 2 * sm(tum));
  if (z - CAM.z < 15) return { f };
  put_(o.zs ?? z - .3, () => { if (o.shadow !== false) pxShadow('ramiroKF', x, z, Math.max(0, y || 0));
    if (o.a != null) { ctx.save(); ctx.globalAlpha = o.a; } flanAplasta('ramiroKF', f, x + jx, yy, z, sx, sy, { flip: o.flip, rot }); if (o.a != null) ctx.restore();
    posMark('ramiro', x, yy, z, lerp(46, 14, tum));
    /* el sudor (jadeando) y el agua (empapado): gotas de un píxel de sprite que saltan de la cabeza o le caen del ala y del pico */
    if ((can > .15 || o.wet) && Math.abs(rot) < .5) { const C = coronaTP('ramiroKF', f, x, yy, z, { flip: o.flip }), c = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (can > .15) for (let i = 0; i < 3; i++) { const u = ((t * (1.1 + .5 * can) + i * .37) % 1 + 1) % 1, sd = i % 2 ? 1 : -1, gx = C.x + sd * (3 + u * 5.5) * c - dir * 2 * c, gy = C.y + (2.5 - Math.sin(u * PI) * 3.5 + u * 5) * c; ctx.fillStyle = `rgba(206,232,255,${.95 * can * (1 - u)})`; ctx.fillRect(Math.round(gx), Math.round(gy), c, Math.round(1.6 * c)); ctx.fillStyle = `rgba(255,255,255,${can * (1 - u)})`; ctx.fillRect(Math.round(gx), Math.round(gy), c, Math.max(1, Math.round(c * .5))); }
      if (o.wet) for (let i = 0; i < 4; i++) { const u = ((t * (.9 + hsh(i, 1) * .5) + hsh(i, 2)) % 1 + 1) % 1, gx = C.x + (hsh(i, 3) - .5) * C.w * c * .9, gy = C.y + C.h * c * (.3 + u * u * .7); ctx.fillStyle = `rgba(170,210,255,${.9 * (1 - u)})`; ctx.fillRect(Math.round(gx), Math.round(gy), Math.max(1, Math.round(.7 * c)), Math.round(1.7 * c)); }
      ctx.restore(); T0(); }
    if (o.after) o.after(); });
  return { f }; }
/* LA FEDORA SUELTA (en el aire, en el suelo): los píxeles del sombrero del propio sprite, con el centro del ala en (x, altura y, z). rot, k */
function peleaSombreroTN() { if (PELEA_TN.hat) return PELEA_TN.hat; const src = elencoCanvas('ramiro', { spy: true, feet: true }), c = mk(14, 5), g = c.getContext('2d'); g.drawImage(src, 3, 2, 14, 5, 0, 0, 14, 5);
  /* la franja del ala lleva debajo el contorno de la cabeza: se deja solo lo que es sombrero (las filas 0–4 del recorte lo son enteras) */
  return PELEA_TN.hat = c; }
function sombreroTN(x, y, z, rot = 0, k = 1) { if (z - CAM.z < 15) return; const c = peleaSombreroTN(), cell = pxCell('ramiro', z, k), [fx, fy] = pxFoot(x, y, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy)); if (rot) ctx.rotate(rot); ctx.drawImage(c, -7 * cell, -5 * cell, 14 * cell, 5 * cell); ctx.restore(); T0(); }

/* =========================== LOS EFECTOS DE LA PELEA =========================== */
/* una onomatopeya pegada al mundo, en letras pixel con su sombra: aparece grande, se asienta y se va. o.col, o.sombra, o.dur (.8), o.k, o.rot,
   o.bote (cada letra bota, elástica), o.tiembla (cada letra tirita), o.sube (cm que sube mientras dura) */
function peleaOnoTN(s, t, t0, x, y, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y + a * (o.sube ?? 14)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 54), Math.round(u * 1.5 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.1);
  for (let pasada = 0; pasada < 2; pasada++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = (o.bote ? -Math.abs(Math.sin(a * 13 - i * .8)) * 4 * px * Math.exp(-a * 3) : 0) + (o.tiembla ? Math.round((hsh(i, Math.floor(t * 22)) - .5) * 1.6) * px : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pasada) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#16121c'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
/* EL GOLPE QUE REBOTA EN EL PLÁSTICO: anillos elásticos que se abren temblando (un flan) y ¡BOING! botando, pegado al mundo. Dura 0,9 s */
function boingTN(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > .9 || z - CAM.z < 15) return; const p = toPx(PJ(x, -y, z)), u = PS(z) * U * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const b = a - i * .07; if (b <= 0) continue; const al = clamp(1 - b / .62); if (al <= 0) continue; const R = (9 + 30 * (1 - Math.exp(-b * 6)) + i * 3) * u, wv = .3 * Math.sin(b * 44 + i * 1.7) * Math.exp(-b * 4.5);
    ctx.strokeStyle = `rgba(24,34,60,${.5 * al})`; ctx.lineWidth = Math.max(2, (3.4 - i * .7) * u); ctx.beginPath(); ctx.ellipse(0, 0, R * (1 + wv), R * (1 - wv), 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = `rgba(${i === 1 ? '190,236,255' : '255,255,255'},${al})`; ctx.lineWidth = Math.max(1, (2 - i * .4) * u); ctx.beginPath(); ctx.ellipse(0, 0, R * (1 + wv), R * (1 - wv), 0, 0, TAU); ctx.stroke(); }
  /* los destellos del plástico: cuatro rayitas en cruz que parpadean */
  if (a < .3) { const e = a / .3; ctx.strokeStyle = `rgba(255,255,255,${1 - e})`; ctx.lineWidth = Math.max(1, 1.5 * u); ctx.beginPath(); for (let i = 0; i < 4; i++) { const an = i * PI / 2 + PI / 4, r0 = (3 + e * 6) * u, r1 = (8 + e * 12) * u; ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); } ctx.stroke(); }
  ctx.restore(); T0();
  peleaOnoTN('¡BOING!', t, t0 + .03, x, y + 32 * k, z, { col: '#bfeaff', dur: .86, bote: true, k: 1.15 * k, rot: -.08, sube: 8 }); }
/* EL GOLPE QUE SÍ LLEGA: una estrella de cómic que estalla, sus rayas y la onomatopeya. o.txt ('¡PAF!'; '' = sin letras), o.col (el de las letras) */
function impactoTN(t, t0, x, y, z, k = 1, o = {}) { const a = t - t0; if (a < 0 || a > .6 || z - CAM.z < 15) return; const p = toPx(PJ(x, -y, z)), u = PS(z) * U * k, n = 11;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.lineJoin = 'miter';
  if (a < .3) { const e = a / .3, R = (15 + 22 * (1 - Math.pow(1 - clamp(a / .09), 2))) * u * (1 - .3 * e), al = clamp((1 - e) * 2.2), pico = (kk, rr) => { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * TAU + t0 * 7, r = (i % 2 ? .46 : 1) * rr * (i % 2 ? 1 : .78 + .44 * hsh(i, t0 * 3 + kk)); ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); };
    ctx.globalAlpha = al; pico(0, R * 1.16); ctx.fillStyle = '#17121c'; ctx.fill(); pico(0, R); ctx.fillStyle = '#ffe14a'; ctx.fill(); pico(0, R * .62); ctx.fillStyle = '#fffdf2'; ctx.fill(); ctx.globalAlpha = 1; }
  /* las rayas que salen despedidas */
  { const e = clamp(a / .34); if (e < 1) { ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + t0 * 3 + .3, r0 = (20 + e * 34) * u, r1 = r0 + (10 + 14 * hsh(i, t0)) * u * (1 - e * .5); for (const [col, lw] of [[`rgba(23,18,28,${.7 * (1 - e)})`, 3.2], [`rgba(255,250,230,${1 - e})`, 1.5]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, lw * u); ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.stroke(); } } } }
  ctx.restore(); T0();
  const txt = o.txt ?? '¡PAF!'; if (txt) peleaOnoTN(txt, t, t0 + .02, x, y + 30 * k, z, { col: o.col ?? '#ff5a3c', dur: .58, k: 1.3 * k, rot: -.14, tiembla: true, sube: 10 }); }
/* POR DÓNDE VA QUIEN SALE DESPEDIDO de a a b (los dos [x, altura, z]) desde t0: un arco tendido. o.dur (sin dar, según la distancia: 520 cm/s),
   o.h (lo que sube el arco). Devuelve { x, y, z, u (0…1), dur, llega (el instante en que toca b), rot (el giro que pide: de espaldas, dando media voltereta) } */
function peleaVueloTN(t, t0, a, b, o = {}) { const d = Math.hypot(b[0] - a[0], b[2] - a[2]), dur = o.dur ?? clamp(d / 520, .26, .75), u = clamp((t - t0) / dur), h = o.h ?? Math.min(46, 10 + d * .09);
  return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u) + Math.sin(u * PI) * h, z: lerp(a[2], b[2], u), u, dur, llega: t0 + dur, rot: (b[0] < a[0] ? -1 : 1) * 1.45 * sm(u) }; }
/* LA ESTELA DE QUIEN SALE DESPEDIDO de a a b (los mismos a, b, t0 y o de peleaVueloTN): rayas de velocidad a la altura del cuerpo, que lo siguen
   y se apagan al llegar, y unas nubecillas que quedan atrás */
function estelaTN(t, t0, a, b, o = {}) { const V = peleaVueloTN(t, t0, a, b, o), e = t - t0; if (e < 0 || e > V.dur + .4) return; const fade = 1 - clamp((e - V.dur) / .3), h = o.h ?? Math.min(46, 10 + Math.hypot(b[0] - a[0], b[2] - a[2]) * .09);
  const pos = (u, dy) => toPx(PJ(lerp(a[0], b[0], u), -(lerp(a[1], b[1], u) + Math.sin(u * PI) * h + dy), lerp(a[2], b[2], u))), u1 = V.u, u0 = Math.max(0, u1 - .62), s = PS(lerp(a[2], b[2], u1)) * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  if (fade > 0 && u1 > u0) for (let i = 0; i < 5; i++) { const dy = 5 + i * 9, ini = lerp(u0, u1, .12 * hsh(i, 5.5)), N = 8; for (let j = 0; j < N; j++) { const f0 = j / N, f1 = (j + 1) / N, A = pos(lerp(ini, u1, f0), dy), B = pos(lerp(ini, u1, f1), dy), al = f1 * f1 * fade;
      ctx.strokeStyle = `rgba(26,26,40,${.3 * al})`; ctx.lineWidth = Math.max(1.5, (1.4 + 2.2 * hsh(i, 2.2)) * s + 1.5); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
      ctx.strokeStyle = `rgba(255,255,255,${.9 * al})`; ctx.lineWidth = Math.max(1, (1.4 + 2.2 * hsh(i, 2.2)) * s); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); } }
  for (let i = 0; i < 6; i++) { const ui = (i + .6) / 6.6, ti = t0 + ui * V.dur, ag = t - ti; if (ag < 0 || ag > .5) continue; const P = pos(ui, 18 + 10 * hsh(i, 9.1)), r = (5 + ag * 26) * s; ctx.fillStyle = `rgba(244,246,250,${.5 * (1 - ag / .5)})`; ctx.beginPath(); ctx.arc(P[0], P[1] - ag * 16 * s, r, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
/* LAS RAYITAS DEL CHIRRIDO (la goma contra el plástico, la esquina contra el ala del sombrero): un abanico de rayas cortas que cambia catorce
   veces por segundo. o.dur (.5), o.dir (hacia dónde se abren: −1 izquierda, 1 derecha, 0 arriba), o.txt (una onomatopeya: '¡ÑIIIC!') */
function nicLineasTN(t, t0, x, y, z, k = 1, o = {}) { const a = t - t0, dur = o.dur ?? .5; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -y, z)), u = PS(z) * U * k, q = Math.floor(a * 14), al = clamp((dur - a) / .12), c0 = -PI / 2 + (o.dir ?? 0) * .9;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const an = c0 + (i - 2) * .42 + (hsh(i, q) - .5) * .3, r0 = (4 + 3 * hsh(i, q + 7)) * u, r1 = r0 + (5 + 8 * hsh(i, q + 3)) * u, zz = (i % 2 ? 1 : -1) * 1.6 * u, mx = Math.cos(an) * (r0 + r1) / 2 - Math.sin(an) * zz, my = Math.sin(an) * (r0 + r1) / 2 + Math.cos(an) * zz;
    for (const [col, lw] of [[`rgba(23,18,28,${.6 * al})`, 2.6], [`rgba(255,255,255,${al})`, 1.2]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, lw * u); ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(mx, my); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.stroke(); } }
  ctx.restore(); T0();
  if (o.txt) peleaOnoTN(o.txt, t, t0, x + (o.dir ?? 0) * 14 * k, y + 26 * k, z, { col: '#ffd0dc', dur, k: .95 * k, rot: -.16, tiembla: true, sube: 6 }); }
/* EL AIRE CALIENTE QUE TIEMBLA sobre (x, altura y, z): hilos que suben culebreando y se deshacen, y un vaho tibio. Sin ctx.filter. k = tamaño */
function calorTN(t, x, y, z, k = 1) { if (z - CAM.z < 15) return; const p = toPx(PJ(x, -y, z)), u = PS(z) * U * k, Hh = 54 * u, n = 7;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.lineCap = 'round';
  { const g = ctx.createRadialGradient(0, -Hh * .3, 0, 0, -Hh * .3, Hh * .8); g.addColorStop(0, 'rgba(255,214,160,.16)'); g.addColorStop(1, 'rgba(255,214,160,0)'); ctx.fillStyle = g; ctx.fillRect(-Hh, -Hh * 1.1, Hh * 2, Hh * 1.4); }
  for (let i = 0; i < n; i++) { const x0 = (i - (n - 1) / 2) * 7.5 * u, ph = t * (2.4 + hsh(i, 1.3) * 1.2) + i * 1.9, N = 12, pts = []; for (let j = 0; j <= N; j++) { const f = j / N; pts.push([x0 + Math.sin(f * 7.5 - ph * 2.2 + i) * (1.6 + f * 4.6) * u + Math.sin(ph * .7 + i) * 2 * u * f, -f * Hh * (.78 + .22 * hsh(i, 4.4))]); }
    for (let j = 0; j < N; j++) { const f = (j + .5) / N, al = Math.sin(f * PI) * (.5 + .5 * Math.sin(ph * 1.3 + j * .6)); if (al < .04) continue;
      ctx.strokeStyle = `rgba(90,60,40,${.2 * al})`; ctx.lineWidth = Math.max(1, 1.1 * u); ctx.beginPath(); ctx.moveTo(pts[j][0] + 1.2 * u, pts[j][1]); ctx.lineTo(pts[j + 1][0] + 1.2 * u, pts[j + 1][1]); ctx.stroke();
      ctx.strokeStyle = `rgba(255,244,226,${.62 * al})`; ctx.lineWidth = Math.max(1, 1.2 * u); ctx.beginPath(); ctx.moveTo(pts[j][0], pts[j][1]); ctx.lineTo(pts[j + 1][0], pts[j + 1][1]); ctx.stroke(); } }
  ctx.restore(); T0(); }

/* =========================== LA UTILERÍA DE LA PELEA =========================== */
/* UN PALÉ CON PAQUETES DE FOLIOS en (x, z) (el de paleFolios, pero con los paquetes sueltos: dos por capa). o.n (capas: 4), o.roto (0…1: se
   desmorona: los de arriba salen despedidos hacia o.dir (−1: a la izquierda) y caen al suelo; los de abajo se descolocan), o.put_ (si se da, lo
   caído se ordena por su z, para que Ramiro quede entre los paquetes; sin él se dibuja todo de una vez: llámalo dentro de un put_(z + 20…)) */
function paleTN(x, z, o = {}) { const ro = clamp(o.roto ?? 0), dir = o.dir ?? -1, n = o.n ?? 4, PW = 30, PH = 12, PD = 20;
  const pale = () => { sombraContacto(x - 34, x + 34, z - 22, z + 22, { r: 12, a: .42 });
    for (const dx of [-28, -3, 22]) box3({ x0: x + dx, x1: x + dx + 6, y0: -9, y1: -2, z0: z - 22, z1: z + 22 }, { front: [120, 92, 60], left: [96, 72, 46], right: [96, 72, 46] });
    box3({ x0: x - 34, x1: x + 34, y0: -2, y1: 0, z0: z - 22, z1: z + 22 }, { front: [150, 118, 80], top: [166, 132, 92] });
    box3({ x0: x - 34, x1: x + 34, y0: -12, y1: -9, z0: z - 22, z1: z + 22 }, { front: [160, 126, 84], top: [176, 140, 96], left: [130, 100, 66], right: [130, 100, 66] }); };
  const paquete = (px, py, pz, id) => { const cl = id % 2 ? [236, 236, 230] : [246, 246, 240]; box3({ x0: px, x1: px + PW, y0: -py - PH, y1: -py, z0: pz - PD, z1: pz + PD }, { front: cl, top: [252, 252, 248], left: [220, 220, 214], right: [220, 220, 214] });
    /* la faja roja del paquete y la junta de abajo */
    const a = PJ(px, -py - PH * .62, pz - PD - .2), b = PJ(px + PW, -py - PH * .38, pz - PD - .2); ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const c = PJ(px, -py, pz - PD - .2); ctx.fillStyle = 'rgba(60,60,70,.3)'; ctx.fillRect(c[0], c[1] - Math.max(.5 / U, .5 * PS(pz)), b[0] - a[0], Math.max(.5 / U, .5 * PS(pz))); };
  const L = []; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const id = i * 2 + j, h1 = hsh(id, 3.1), h2 = hsh(id, 7.7), x0 = x - PW + j * PW, y0 = 12 + i * PH;
    if (i === 0) L.push({ px: x0 + dir * 7 * ro * h1, py: y0, pz: z + (h2 - .5) * 8 * ro, id, cae: false });
    else { const st = (n - 1 - i) / Math.max(1, n - 1) * .3, e = sm(clamp((ro - st) / (.7 - st * .4))), xf = x - PW / 2 + dir * (44 + h1 * 74), zf = z + (h2 - .5) * 96, enc = id % 3 === 0 ? PH : 0;
      L.push({ px: lerp(x0, xf, e), py: lerp(y0, enc * 0, e * e) + Math.sin(e * PI) * 16, pz: lerp(z, zf, e), id, cae: e > .02 }); } }
  const quietos = L.filter(q => !q.cae).sort((a, b) => a.py - b.py), caidos = L.filter(q => q.cae);
  const base = () => { pale(); for (const q of quietos) paquete(q.px, q.py, q.pz, q.id);
    /* el plástico que lo envuelve, mientras está entero: dos brillos en diagonal */
    if (ro < .04) { const a = PJ(x - 30, -12 - n * PH, z - PD - .5), b = PJ(x + 30, -12, z - PD - .5), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(.2, 'rgba(255,255,255,0)'); g.addColorStop(.32, 'rgba(255,255,255,.35)'); g.addColorStop(.4, 'rgba(255,255,255,0)'); g.addColorStop(.7, 'rgba(255,255,255,0)'); g.addColorStop(.76, 'rgba(255,255,255,.2)'); g.addColorStop(.8, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } };
  const caido = q => { if (q.py < 4) sombraContacto(q.px, q.px + PW, q.pz - PD, q.pz + PD, { r: 8, a: .3 }); paquete(q.px, q.py, q.pz, q.id); };
  if (o.put_) { o.put_(z + 20, base); for (const q of caidos) o.put_(q.pz + PD - 2, () => caido(q)); } else { base(); for (const q of caidos.sort((a, b) => b.pz - a.pz)) caido(q); } }
/* FOLIOS POR EL AIRE desde (x, z) a partir de t0: saltan, planean dando vueltas y se quedan en el suelo (ya no se van: en la escena siguiente
   siguen ahí). n (40); o.dir (hacia dónde salen más: −1, 1; 0 = a los dos lados), o.r (cm que se esparcen: 150), o.y0 (altura de la que salen: 30),
   o.put_ (si se da, cada folio se ordena por su z; sin él se dibujan todos de una vez) */
function foliosVuelanTN(t, t0, x, z, n = 40, o = {}) { const e0 = t - t0; if (e0 < 0) return; const dir = o.dir ?? 0, rr = o.r ?? 150, y00 = o.y0 ?? 30;
  for (let i = 0; i < n; i++) { const h = j => hsh(i, j + t0 * 1.37), a = e0 - h(1) * .22; if (a < 0) continue; const ang = h(2) * TAU, d = (.25 + .75 * h(3)) * rr, xf = x + Math.cos(ang) * d * .8 + dir * (40 + h(4) * rr * .5), zf = z + Math.sin(ang) * d * .55, hp = y00 + 26 + h(5) * 90, tp = .28 + h(6) * .2, vd = 52 + h(7) * 44, tl = tp + hp / vd;
    const dibuja = () => { if (zf - CAM.z < 20) return;
      if (a >= tl) { /* en el suelo: un A4 tumbado, girado */ const c = Math.cos(ang * 3), s = Math.sin(ang * 3), P = poly3([[-10.5, -14.8], [10.5, -14.8], [10.5, 14.8], [-10.5, 14.8]].map(([px, pz]) => [xf + px * c - pz * s, -.4, zf + px * s + pz * c])); if (P) { ctx.fillStyle = h(8) < .5 ? 'rgb(250,250,246)' : 'rgb(240,241,238)'; ctx.fill(P); ctx.strokeStyle = 'rgba(70,74,90,.35)'; ctx.lineWidth = Math.max(.5 / U, .3 * PS(zf)); ctx.stroke(P); } return; }
      const u = clamp(a / tl), sube = a < tp ? 1 - (1 - a / tp) * (1 - a / tp) : 1, yy = a < tp ? lerp(y00, hp, sube) : hp - (a - tp) * vd, bal = a < tp ? 0 : Math.sin((a - tp) * (3 + h(9) * 2) + i) * 14 * (1 - u * .5), X = lerp(x + (h(10) - .5) * 30, xf, sm(u)) + bal, Z = lerp(z, zf, sm(u));
      const p = toPx(PJ(X, -Math.max(1, yy), Z)), s = PS(Z) * U, w = 21 * s, hh = 29.7 * s, sq = Math.cos(a * (4 + h(11) * 4) + i);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.rotate(a * (1.4 + h(12) * 2) * (i % 2 ? 1 : -1) + i); ctx.scale(1, Math.abs(sq) < .12 ? .12 : sq);
      ctx.fillStyle = sq > 0 ? 'rgb(250,250,246)' : 'rgb(226,228,226)'; ctx.fillRect(-w / 2, -hh / 2, w, hh); ctx.strokeStyle = 'rgba(70,74,90,.4)'; ctx.lineWidth = Math.max(1, .3 * s); ctx.strokeRect(-w / 2, -hh / 2, w, hh); ctx.restore(); T0(); };
    if (o.put_) o.put_(a >= tl ? zf + 15 : lerp(z, zf, sm(clamp(a / tl))) - .5, dibuja); else dibuja(); } }
/* LA GARRAFA AZUL DEL DISPENSADOR, suelta (en las alas de Ramiro): el centro en (x, altura y, z); mide 28 × 42 cm × k. o.rot (0 = de pie, con la
   boca arriba; PI = boca abajo, como en el dispensador), o.lleno (0…1: el agua, siempre a nivel), o.a */
function garrafaTN(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z, k); if (!Q || z - CAM.z < 15) return; const u = Q.u, rot = o.rot ?? 0, ll = clamp(o.lleno ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(Q.X, Q.Y); ctx.rotate(rot);
  const camino = () => { ctx.beginPath(); ctx.moveTo(-4.6 * u, -21 * u); ctx.lineTo(-5 * u, -17 * u); ctx.quadraticCurveTo(-14 * u, -14 * u, -14 * u, -8 * u); ctx.lineTo(-14 * u, 17 * u); ctx.quadraticCurveTo(-14 * u, 21 * u, -10 * u, 21 * u); ctx.lineTo(10 * u, 21 * u); ctx.quadraticCurveTo(14 * u, 21 * u, 14 * u, 17 * u); ctx.lineTo(14 * u, -8 * u); ctx.quadraticCurveTo(14 * u, -14 * u, 5 * u, -17 * u); ctx.lineTo(4.6 * u, -21 * u); ctx.closePath(); };
  camino(); ctx.fillStyle = 'rgba(150,196,236,.5)'; ctx.fill(); ctx.save(); ctx.clip();
  if (ll > .01) { ctx.save(); ctx.rotate(-rot); const R = 27 * u, yl = lerp(R * .82, -R * .82, ll), g = ctx.createLinearGradient(-R, 0, R, 0); g.addColorStop(0, 'rgb(64,120,196)'); g.addColorStop(.3, 'rgb(104,164,230)'); g.addColorStop(1, 'rgb(44,88,160)'); ctx.fillStyle = g; ctx.fillRect(-R, yl, 2 * R, 2 * R); ctx.fillStyle = 'rgba(226,242,255,.75)'; ctx.fillRect(-R, yl - .5 * u, 2 * R, Math.max(1, .9 * u)); ctx.restore(); }
  ctx.fillStyle = 'rgba(20,50,110,.3)'; for (const yy of [-3, 8]) ctx.fillRect(-14 * u, yy * u, 28 * u, 1.5 * u); ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.fillRect(-11 * u, -6 * u, 3 * u, 22 * u); ctx.restore();
  camino(); ctx.strokeStyle = 'rgba(26,54,112,.7)'; ctx.lineWidth = Math.max(1, .7 * u); ctx.stroke(); ctx.fillStyle = 'rgb(84,88,100)'; ctx.fillRect(-5 * u, -22.4 * u, 10 * u, 2 * u);
  ctx.restore(); T0(); }
/* TODA EL AGUA DE LA GARRAFA, EN ARCO de a a b (los dos [x, altura, z]) desde t0: UNA OLA (una lengua gorda de agua con su cresta y sus gotas) que
   llega a b en o.dur (.5 s), revienta contra lo que haya allí (no moja: salpica hacia atrás y chorrea hasta el suelo) y se acaba. o.cola (lo que
   tarda en pasar entera: .36 s), o.arco (cm que sube: 30), o.k (grosor), o.ancho (medio ancho de lo que hay en b: 27 cm), o.a. El charco: charcoTN */
function aguaGarrafaTN(t, t0, a, b, o = {}) { const e = t - t0, dur = o.dur ?? .5, cola = o.cola ?? .36, ar = o.arco ?? 30, k = o.k ?? 1; if (e < 0 || e > dur + cola + 1.1) return;
  const pos = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * PI) * ar, lerp(a[2], b[2], u)], u1 = clamp(e / dur), u0 = clamp((e - cola) / dur), sg = b[0] < a[0] ? -1 : 1;
  const gota = (P, r, al = 1) => { if (P[1] < 0) return; const Q = cosaPxRR(P[0], P[1], P[2]); if (!Q) return; const R = Math.max(1, r * Q.u); ctx.globalAlpha = (o.a ?? 1) * al; ctx.fillStyle = 'rgba(96,160,226,.86)'; ctx.beginPath(); ctx.arc(Q.X, Q.Y, R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(240,250,255,.95)'; ctx.beginPath(); ctx.arc(Q.X - R * .3, Q.Y - R * .34, Math.max(.6, R * .36), 0, TAU); ctx.fill(); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  /* 1 · la lengua de agua: un polígono a lo largo del arco, fino por detrás y gordo por delante, con la panza que le cuelga */
  if (u1 > u0 + .004) { const N = 14, up = [], dn = []; for (let j = 0; j <= N; j++) { const f = j / N, u = lerp(u0, u1, f), P = pos(u), Q = cosaPxRR(P[0], P[1], P[2]); if (!Q) continue; const th = (3 + 12 * Math.pow(f, .7) + 2.2 * Math.sin(f * 11 - e * 26)) * k * Q.u * (u1 >= 1 ? 1 - .4 * f : 1); up.push([Q.X, Q.Y - th]); dn.push([Q.X, Q.Y + th * .85]); }
    if (up.length > 2) { const tr = () => { ctx.beginPath(); ctx.moveTo(up[0][0], up[0][1]); for (const p of up) ctx.lineTo(p[0], p[1]); const c = up[up.length - 1], d = dn[dn.length - 1]; ctx.quadraticCurveTo(c[0] + sg * (d[1] - c[1]) * .7, (c[1] + d[1]) / 2, d[0], d[1]); for (let j = dn.length - 1; j >= 0; j--) ctx.lineTo(dn[j][0], dn[j][1]); ctx.closePath(); };
      ctx.globalAlpha = o.a ?? 1; tr(); ctx.fillStyle = 'rgba(84,150,222,.84)'; ctx.fill(); ctx.strokeStyle = 'rgba(30,70,140,.55)'; ctx.lineWidth = Math.max(1, .5 * PS(b[2]) * U); ctx.stroke();
      ctx.strokeStyle = 'rgba(224,242,255,.92)'; ctx.lineWidth = Math.max(1, 1.5 * k * PS(b[2]) * U); ctx.beginPath(); up.forEach((p, j) => { const d = dn[j], yy = lerp(p[1], d[1], .22); ctx[j ? 'lineTo' : 'moveTo'](p[0], yy); }); ctx.stroke(); } }
  /* 2 · las gotas que la acompañan */
  for (let i = 0; i < 26; i++) { const dl = hsh(i, 3.3) * cola, ui = (e - dl) / dur; if (ui <= 0 || ui >= 1) continue; const P = pos(ui), ab = hsh(i, 5.1) - .5; gota([P[0] + ab * 16 * ui, P[1] + (hsh(i, 7.7) - .35) * 26 * k * Math.sin(ui * PI * .5 + .3), P[2] + ab * 10], (1.2 + 2.4 * hsh(i, 9.9)) * k); }
  /* 3 · al llegar: salpica hacia atrás y hacia arriba, y chorrea por lo que haya en b hasta el suelo */
  if (e > dur) { const e2 = e - dur, an = o.ancho ?? 27;
    for (let i = 0; i < 34; i++) { const s = e2 - hsh(i, 1.7) * cola; if (s <= 0) continue; const vx = -sg * (30 + hsh(i, 2.9) * 230), vy = 40 + hsh(i, 4.3) * 250, P = [b[0] + vx * s, b[1] + (hsh(i, 8.1) - .5) * 30 + vy * s - 420 * s * s, b[2] - 4 + (hsh(i, 6.7) - .5) * 44]; gota(P, (1.4 + 2.8 * hsh(i, 5.9)) * k, clamp(1.4 - s * 1.1)); }
    for (let i = 0; i < 9; i++) { const s = e2 - hsh(i, 11.3) * cola * .8; if (s <= 0) continue; const xx = b[0] + (i / 8 * 2 - 1) * an, y1 = b[1] + 22 - hsh(i, 12.9) * 30, yb = Math.max(0, y1 - s * (150 + 90 * hsh(i, 13.7)) - 260 * s * s), ya = Math.min(y1, yb + 7 + 9 * hsh(i, 14.1)), al = clamp(1.9 - s * 1.9) * clamp(yb / 6 + .25); if (al <= 0 || ya <= yb) continue;
      const A_ = cosaPxRR(xx, ya, b[2] - 2), B_ = cosaPxRR(xx, yb, b[2] - 2); if (!A_ || !B_) continue; ctx.globalAlpha = (o.a ?? 1) * al; ctx.strokeStyle = 'rgba(150,204,246,.8)'; ctx.lineWidth = Math.max(1, 2.4 * k * A_.u); ctx.beginPath(); ctx.moveTo(A_.X, A_.Y); ctx.lineTo(B_.X, B_.Y); ctx.stroke(); ctx.strokeStyle = 'rgba(240,250,255,.9)'; ctx.lineWidth = Math.max(1, .8 * k * A_.u); ctx.beginPath(); ctx.moveTo(A_.X - .6 * A_.u, A_.Y); ctx.lineTo(B_.X - .6 * B_.u, B_.Y); ctx.stroke(); } }
  ctx.restore(); T0(); }
/* EL CHARCO SOBRE LA MOQUETA en (x, z): una mancha irregular de 74 × 38 cm × k (medios ejes) que oscurece la moqueta, con el reflejo de los
   fluorescentes, el filo que brilla y ondas. o.crece (0…1: 1), o.ondas (0…1: anillos que se abren desde o.en = [x, z], o desde el centro),
   o.a. Se dibuja en el suelo: llámalo en un put_ con una z muy al fondo (p. ej. 990), para que quede debajo de todos */
function charcoTN(t, x, z, k = 1, o = {}) { const cr = sm(clamp(o.crece ?? 1)), A = o.a ?? 1; if (cr < .02 || A < .02 || z + 40 * k - CAM.z < 20) return; const rx = 74 * k * cr, rz = 38 * k * cr, s = PS(z);
  const anillo = (f, y = -.3, cx = x, cz = z, lob = 1) => poly3(Array.from({ length: 26 }, (_, i) => { const q = i / 26 * TAU, m = 1 + lob * (.13 * Math.sin(q * 3 + 1.2) + .07 * Math.sin(q * 5 + 4) + .05 * Math.sin(q * 2 + 2.6)); return [cx + Math.cos(q) * rx * f * m, y, cz + Math.sin(q) * rz * f * m]; }));
  const P1 = anillo(1); if (!P1) return; ctx.save(); ctx.globalAlpha = A;
  { const P0 = anillo(1.07); if (P0) { ctx.fillStyle = 'rgba(30,34,52,.2)'; ctx.fill(P0); } }
  ctx.fillStyle = 'rgba(40,58,98,.66)'; ctx.fill(P1);
  ctx.save(); ctx.clip(P1);
  /* el reflejo del techo: el cielo raso claro, hacia el fondo, y dos tubos fluorescentes */
  { const a = PJ(x, 0, z + rz), b = PJ(x, 0, z - rz), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(214,230,250,.72)'); g.addColorStop(.5, 'rgba(160,190,230,.3)'); g.addColorStop(1, 'rgba(120,150,200,.04)'); ctx.fillStyle = g; ctx.fillRect(a[0] - rx * 1.3 * s, a[1] - 2, rx * 2.6 * s, b[1] - a[1] + 4);
    for (const [dx, dz, w] of [[-.34, .28, .5], [.3, -.2, .42]]) { const on = Math.sin(t * 1.7 + dx * 9) * .02, P = poly3([[x + (dx - w / 2) * rx, -.3, z + (dz + .07 + on) * rz], [x + (dx + w / 2) * rx, -.3, z + (dz + .07 + on) * rz], [x + (dx + w / 2) * rx + 4, -.3, z + (dz - .07 + on) * rz], [x + (dx - w / 2) * rx + 4, -.3, z + (dz - .07 + on) * rz]]); if (P) { ctx.fillStyle = 'rgba(240,248,255,.7)'; ctx.fill(P); } } }
  /* las ondas */
  { const on = clamp(o.ondas ?? 0); if (on > .02) { const [ox, oz] = o.en || [x, z]; ctx.lineWidth = Math.max(.7 / U, .8 * s); for (let i = 0; i < 3; i++) { const u = ((t * .9 + i / 3) % 1 + 1) % 1, P = anillo(.12 + u * .95, -.32, ox, oz, .3); if (P) { ctx.strokeStyle = `rgba(232,244,255,${.75 * on * (1 - u)})`; ctx.stroke(P); } } } }
  ctx.restore(); ctx.strokeStyle = 'rgba(232,244,255,.78)'; ctx.lineWidth = Math.max(.8 / U, .7 * s); ctx.stroke(P1); ctx.restore(); }
/* LA GOMA DE BORRAR COPIAS (la rosa y azul de `goma`), GASTÁNDOSE: u = 0 entera (es `goma` tal cual) … 1 una miga. Se gasta por el lado rosa, que
   es con el que se frota; las virutas rosas saltan y caen (función de u: cada una nace cuando le toca y cae o.cae cm: 34). o.rot, o.dir (hacia
   dónde saltan las virutas: 1) */
function gomaGastaTN(x, y, z, k = 1, u = 0, o = {}) { u = clamp(u); if (z - CAM.z < 15) return; if (u <= .005 && !o.rot && typeof goma === 'function') { goma(x, y, z, k); return; }
  const p = toPx(PJ(x, -y, z)), s = PS(z) * U * k, tot = 12 * (1 - .9 * u), rosa = Math.max(0, tot - 6), azul = Math.min(6, tot), w = 18 * (1 - .62 * u * u), dir = o.dir ?? 1, cae = o.cae ?? 34;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]);
  /* las virutas */
  for (let i = 0; i < 16; i++) { const ui = .04 + i / 16 * .9, ag = (u - ui) / .16; if (ag <= 0 || ag > 1) continue; const h1 = hsh(i, 2.3), h2 = hsh(i, 4.9), vx = dir * (4 + h1 * 16) * ag + (h2 - .5) * 8, vy = -Math.sin(ag * PI * .8) * (5 + h2 * 9) + ag * ag * cae;
    ctx.save(); ctx.translate(vx * s, vy * s); ctx.rotate(i * 1.3 + ag * 5); ctx.strokeStyle = `rgba(${i % 3 ? '246,150,170' : '226,112,140'},${clamp(2.4 - ag * 2.4)})`; ctx.lineWidth = Math.max(1, .8 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, Math.max(1.2, (.9 + h1 * .9) * s), .2, 2.4 + h2); ctx.stroke(); ctx.restore(); }
  ctx.rotate(o.rot ?? 0);
  if (rosa > 0) { ctx.fillStyle = 'rgb(246,150,170)'; ctx.beginPath(); ctx.roundRect(-w / 2 * s, -rosa * s, w * s, rosa * s, [0, 0, Math.min(rosa, 2.4 * u * 2) * s, Math.min(rosa, 2.4 * u * 2) * s]); ctx.fill(); ctx.fillStyle = 'rgba(200,90,120,.35)'; ctx.fillRect(-w / 2 * s, -Math.min(rosa, 1) * s, w * s, Math.min(rosa, 1) * s); }
  ctx.fillStyle = 'rgb(80,120,200)'; ctx.beginPath(); ctx.roundRect(-w / 2 * s, -(rosa + azul) * s, w * s, azul * s, rosa > 0 ? 0 : [0, 0, azul * .4 * s, azul * .4 * s]); ctx.fill();
  if (azul > 4.6 && w > 14) { ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.max(3, 3.4 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.G.U.A.', 0, -(rosa + azul / 2) * s); }
  if (u > .9) { ctx.fillStyle = 'rgb(246,150,170)'; ctx.fillRect(-w / 2 * s, -Math.max(1, .5 * s), w * s * .5, Math.max(1, .5 * s)); }
  ctx.restore(); T0(); }
/* EL DISPENSADOR DE AGUA DEL DUELO: dispensadorSV tal cual y, con o.garrafa === false, SIN SU GARRAFA (Ramiro se la ha llevado): se recorta
   por encima de la boca. Las demás opciones, las de dispensadorSV (o.lado, o.gotea, o.charco…). Se llama dentro de un put_ */
function dispensadorDueloTN(t, x, z, o = {}) { if (typeof dispensadorSV !== 'function') return; if (o.garrafa !== false) { dispensadorSV(t, x, z, o); return; }
  const Q = cosaPxRR(x, 107.2, z); if (!Q) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, Q.Y, W, H - Q.Y); ctx.clip(); T0(); dispensadorSV(t, x, z, { ...o, burbuja: 0 }); ctx.restore(); T0(); }

/* =========================== EL MARCADOR =========================== */
/* EL MARCADOR DE LA PELEA (pantalla), de máquina recreativa (el estilo de hudBarra): dos barras de vida enfrentadas con su retrato, y LAS DOS SE
   LLAMAN «RAMIRO LAGOS». La de la izquierda es la de Ramiro (roja, baja); la de la derecha, la de la Copia (gris de tóner, con su sellito
   COMPULSADA: no baja nunca). o.r (0…1), o.c (0…1: 1), o.a,
   o.rAntes (lo que tenía antes del último golpe: la franja clara que se va comiendo) y o.golpesR ([t…]: los instantes en que le pegan: la barra
   da un respingo y la franja clara se come sola desde el último), o.golpesC ([t…]: cada golpe que recibe la Copia: un brillo recorre su barra) */
function hudDueloTN(t, o = {}) { const a = o.a ?? 1; if (a <= .01) return; const k = insK(), px = Math.max(2, Math.round(H / 300)), mx = W * .035, ic = 58 * k, hb = 22 * k, y0 = H * .1, cx = W / 2, wb = cx - 44 * k - (mx + ic + 12 * k);
  const ult = L => { let u = -99; for (const g of L || []) if (t >= g && g > u) u = g; return u; }, tR = ult(o.golpesR), tC = ult(o.golpesC), r = clamp(o.r ?? 1), c = clamp(o.c ?? 1);
  const fan = o.rAntes == null ? r : lerp(o.rAntes, r, tR > -90 ? sm(clamp((t - tR - .3) / .5)) : 1), tb = tR > -90 && t - tR < .3 ? Math.round(Math.sin((t - tR) * 70) * 4 * (1 - (t - tR) / .3)) * k : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = false;
  const barra = (x0, lado, frac, ghost, c1, c2, fondo, dy) => { ctx.fillStyle = '#000'; ctx.fillRect(x0 - 4 * k, y0 - 4 * k + dy, wb + 8 * k, hb + 8 * k); ctx.fillStyle = fondo; ctx.fillRect(x0, y0 + dy, wb, hb);
    const tramo = (f, col) => { const w = wb * clamp(f); ctx.fillStyle = col; ctx.fillRect(lado < 0 ? x0 + wb - w : x0, y0 + dy, w, hb); };
    tramo(ghost, 'rgb(255,240,200)'); const g = ctx.createLinearGradient(0, y0 + dy, 0, y0 + dy + hb); g.addColorStop(0, c1); g.addColorStop(1, c2); tramo(frac, g); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(lado < 0 ? x0 + wb - wb * clamp(frac) : x0, y0 + dy + 2 * k, wb * clamp(frac), 3 * k);
    for (let i = 1; i < 10; i++) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x0 + wb * i / 10, y0 + dy, 2 * k, hb); } };
  const retrato = (x0, cv, flip, gris) => { ctx.fillStyle = '#000'; ctx.fillRect(x0 - 4 * k, y0 - 22 * k, ic + 8 * k, ic + 8 * k); ctx.fillStyle = gris ? 'rgb(226,229,233)' : 'rgb(58,76,110)'; ctx.fillRect(x0, y0 - 18 * k, ic, ic);
    const ce = Math.max(1, Math.floor(ic / 15)), w = 15 * ce, h = 11 * ce; ctx.save(); ctx.beginPath(); ctx.rect(x0, y0 - 18 * k, ic, ic); ctx.clip(); ctx.translate(Math.round(x0 + ic / 2), Math.round(y0 - 18 * k + ic - h)); if (flip) ctx.scale(-1, 1); ctx.drawImage(cv, 3, 2, 15, 11, -Math.round(w / 2), 0, w, h); ctx.restore(); };
  /* la de Ramiro, a la izquierda: se vacía desde fuera hacia el centro */
  { const x0 = mx + ic + 12 * k, vacia = r <= .001 && Math.floor(t * 3) % 2 === 0; barra(x0, -1, r, fan, 'rgb(255,120,90)', 'rgb(200,40,30)', vacia ? 'rgb(130,24,24)' : 'rgb(70,20,20)', tb);
    if (tR > -90 && t - tR < .12) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(x0, y0 + tb, wb, hb); }
    retrato(mx, elencoCanvas('ramiro', { spy: true, feet: true, angry: true }), false, false);
    pxText(ctx, 'RAMIRO LAGOS', x0 + px, y0 - 12 * px + px, px, '#000'); pxText(ctx, 'RAMIRO LAGOS', x0, y0 - 12 * px, px, '#ffd84a'); }
  /* la de la Copia, a la derecha: gris, entera, con su brillo y su sello */
  { const x0 = cx + 44 * k, s = 'RAMIRO LAGOS', ws = s.length * 6 * px - px; barra(x0, 1, c, c, 'rgb(214,216,222)', 'rgb(118,120,130)', 'rgb(44,46,54)', 0);
    if (tC > -90 && t - tC < .55) { const e = (t - tC) / .55, bx = x0 + wb * (1 - e) , bw = wb * .16; ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, wb * c, hb); ctx.clip(); const g = ctx.createLinearGradient(bx - bw, 0, bx + bw, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(255,255,255,${.95 * Math.sin(Math.min(1, e * 1.2) * PI)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.transform(1, 0, -.5, 1, (y0 + hb / 2) * .5, 0); ctx.fillRect(bx - bw, y0 - hb, bw * 2, hb * 3); ctx.restore(); }
    retrato(W - mx - ic, typeof copiaTonerSV === 'function' ? copiaTonerSV({ spy: true, shades: true }) : elencoCanvas('ramiro', { spy: true, shades: true, feet: true }), true, true);
    pxText(ctx, s, x0 + wb - ws + px, y0 - 12 * px + px, px, '#000'); pxText(ctx, s, x0 + wb - ws, y0 - 12 * px, px, '#d4d7de');
    if (typeof copiaSelloSV === 'function') { const S = copiaSelloSV(false), sw = 118 * k, sh = sw * S.height / S.width; ctx.save(); ctx.imageSmoothingEnabled = true; ctx.translate(x0 + wb * .3, y0 + hb * .62); ctx.rotate(-.1); ctx.drawImage(S, -sw / 2, -sh / 2, sw, sh); ctx.restore(); } }
  /* en medio */
  { const p2 = px * 2, s = 'VS', w = s.length * 6 * p2 - p2; pxText(ctx, s, cx - w / 2 + px, y0 - 4 * p2 + px, p2, '#000'); pxText(ctx, s, cx - w / 2, y0 - 4 * p2, p2, '#ffffff'); }
  ctx.restore(); T0(); }

/* =========================== RAMIRO, CALADO =========================== */
/* el cuadro de Ramiro (el sprite `ramiro` de siempre) empapado: la gabardina y el sombrero oscurecidos y fríos, y brillos de agua. En caché */
function peleaMojadoTN(f) { const key = JSON.stringify(f); let m = PELEA_TN.mojado.get(key); if (m) return m; if (PELEA_TN.mojado.size > 60) PELEA_TN.mojado.clear();
  const src = elencoCanvas('ramiro', f), w = src.width, h = src.height, pal = ELENCO.ramiro.pal, es = (d, q, c) => d[q] === c[0] && d[q + 1] === c[1] && d[q + 2] === c[2]; m = mk(w, h); const g = m.getContext('2d'); g.drawImage(src, 0, 0); const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (y * w + x) * 4; if (!d[q + 3] || es(d, q, pal.K) || es(d, q, pal.T) || es(d, q, pal.k)) continue; const tela = es(d, q, pal.C) || es(d, q, pal.c), fiel = es(d, q, pal.F) || es(d, q, pal.f), pico = es(d, q, pal.Y);
    if (tela && (x * 3 + y * 5) % 9 === 0) { d[q] = 168; d[q + 1] = 206; d[q + 2] = 238; continue; }
    const kk = tela ? .66 : fiel ? .8 : pico ? .94 : .86; d[q] *= kk * .96; d[q + 1] *= kk; d[q + 2] *= Math.min(1, kk * 1.14); }
  g.putImageData(im, 0, 0); m.foot = src.foot; PELEA_TN.mojado.set(key, m); return m; }
/* RAMIRO CALADO BAJO LA LLUVIA en (x, z), fuera de la pelea (el sprite `ramiro` con gabardina y fedora): la gabardina oscurecida, gotas que se le
   hinchan y le caen de las dos puntas del ala del sombrero y del pico, y otras que le resbalan. o.f (opciones de cara: step, blink, shades…; ya
   lleva las de ramTP), o.flip (mira a la izquierda), o.y, o.a, o.zs, o.gotas (0…1: cuánto chorrea: 1),
   o.sacude (0…1: SE SACUDE COMO UN PATO: tirita de lado a lado, se esponja y suelta un abanico de gotas). Registra posMark('ramiro'). */
function ramiroMojadoTN(put_, t, x, z, o = {}) { const y = o.y ?? 0, f = { spy: true, feet: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1), ...(o.f || {}) }, sa = clamp(o.sacude ?? 0), en = sa > 0 && sa < 1 ? Math.sin(sa * PI) : 0, go = clamp(o.gotas ?? 1);
  if (z - CAM.z < 15) return;
  put_(o.zs ?? z - .3, () => { const c = peleaMojadoTN(f), cell = pxCell('ramiro', z, o.k ?? 1), [fx0, fy0] = pxFoot(x, y, z), jx = Math.round(Math.sin(sa * 58) * 1.3 * en) * cell, fx = Math.round(fx0) + jx, fy = Math.round(fy0), sg = o.flip ? -1 : 1, cx = (c.foot ?? c.width / 2) + .5;
    pxShadow('ramiro', x, z, y); pxBlit(c, fx, fy, cell, { flip: o.flip, a: o.a, sq: 1 + .05 * en * Math.sin(sa * 58 + 1) });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const A = o.a ?? 1, sx = col => fx + (col + .5 - cx) * cell * sg, sy = row => fy - (c.height - row) * cell;
    /* las gotas que le cuelgan y caen: de las dos puntas del ala (columnas 3 y 16, fila 7) y del pico (columna 17, fila 11) */
    if (go > .02) { [[3, 7, 1.15, 0], [16, 7, .9, .4], [17, 11, 1.4, .7]].forEach(([col, row, per, fa], i) => { const q = ((t / (per / (.5 + .5 * go)) + fa) % 1 + 1) % 1, gx = Math.round(sx(col) - cell / 2), y0 = sy(row);
        if (q < .4) { const e = q / .4; ctx.fillStyle = `rgba(190,226,255,${.95 * A})`; ctx.fillRect(gx, y0, cell, Math.max(1, Math.round((.4 + e * 1.3) * cell))); }
        else { const e = (q - .4) / .6, yy = lerp(y0 + cell, fy - cell, e * e); if (e < .92) { ctx.fillStyle = `rgba(190,226,255,${.95 * A})`; ctx.fillRect(gx, Math.round(yy), cell, Math.round(1.7 * cell)); ctx.fillStyle = `rgba(255,255,255,${A})`; ctx.fillRect(gx, Math.round(yy), cell, Math.max(1, Math.round(.5 * cell))); }
          else { const sp = (e - .92) / .08; ctx.fillStyle = `rgba(214,236,255,${.9 * A * (1 - sp)})`; for (const dx of [-1, 1]) ctx.fillRect(gx + dx * Math.round((1 + sp * 1.6) * cell), fy - Math.round((1 + sp) * cell), cell, cell); } } });
      /* y las que le resbalan por la gabardina */
      for (let i = 0; i < 3; i++) { const u = ((t * (.55 + hsh(i, 1.9) * .3) + hsh(i, 2.7)) % 1 + 1) % 1, col = 5 + Math.floor(hsh(i, 3.1) * 9), yy = lerp(sy(13), sy(19), u); ctx.fillStyle = `rgba(206,232,255,${.8 * A * go * Math.sin(u * PI)})`; ctx.fillRect(Math.round(sx(col) - cell / 2), Math.round(yy), cell, cell); } }
    /* la sacudida: un abanico de gotas que salen despedidas a los dos lados y caen */
    if (sa > 0 && sa < 1) for (let i = 0; i < 22; i++) { const nace = hsh(i, 6.1) * .6, ag = (sa - nace) / .4; if (ag <= 0 || ag > 1) continue; const an = -PI / 2 + (i % 2 ? 1 : -1) * (.35 + hsh(i, 7.3) * 1.15), v = (9 + hsh(i, 8.9) * 13) * cell, gx = fx + Math.cos(an) * v * ag, gy = fy - 11 * cell + Math.sin(an) * v * ag + ag * ag * 9 * cell;
        if (gy > fy) continue; ctx.fillStyle = `rgba(200,230,255,${.95 * A * (1 - ag * ag)})`; ctx.fillRect(Math.round(gx), Math.round(gy), cell, cell); }
    ctx.restore(); T0();
    posMark('ramiro', x, y, z, 46); if (o.after) o.after(); }); }

LOAD_MO.push(['Escaneando las posturas del duelo…', () => { for (const p of PELEA_TN.POSES) { peleaTonerTN({ p }); peleaTonerTN({ p, beak: 1 }); } peleaSombreroTN(); peleaMojadoTN({ spy: true, feet: true, quack: false, blink: false }); if (typeof copiaCajaSV === 'function') copiaCajaSV(); }]);
