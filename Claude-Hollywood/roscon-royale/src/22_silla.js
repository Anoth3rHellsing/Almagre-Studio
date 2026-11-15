/* =====================================================================
   ROSCÓN ROYALE · LA CUARTA SILLA (el jefe del episodio)
   La silla de respaldo alto del Club (sillaClubCB: madera oscura, cuero rojo, 48 × 44, asiento a 44–50, respaldo hasta 152), pero VIVA:
   las cuatro patas tienen cadera y rodilla (las de delante doblan la rodilla hacia delante y las de atrás el corvejón hacia atrás, como
   un caballo pequeño) y se resuelven con cinemática inversa: los cascos se quedan en el suelo mientras el cuerpo cabecea, se encabrita
   o se agacha. No es un sprite: es un modelo de cajas orientadas (guiñada, cabeceo y balanceo) que se proyecta con PJ, así que gira de
   verdad (frente, tres cuartos, perfil, espalda) y los cojines y quien vaya encima giran y se inclinan con ella.
   Ejes de la silla: f hacia delante (adonde mira el asiento), u hacia arriba, l de lado. dir 0 = de frente (el asiento hacia la cámara,
   el respaldo detrás); dir −1 mira a la izquierda y dir 1 a la derecha (casi de perfil: 77°, para que se vean las cuatro patas);
   valores intermedios (±.5) dan los tres cuartos. giro (radianes) se suma a esa guiñada.
   sillaRR(t, put_, x, y, z, o): (x, z) el punto del suelo bajo el centro del asiento, y la altura del salto (hacia arriba, como en actor).
     paso (fase: una unidad = un ciclo de las cuatro patas; al paso ≈ distancia / 55, al galope ≈ distancia / 150), marcha (0…1 cuánto
     se nota el paso; 1 si hay paso), galope (0…1), encabrita (0…1), coz (0…1: 0–.35 arma la pata, .35–.85 la suelta recta, 1 = recta),
     pisoton (0…1 es UN pisotón entero: sube hasta .55, GOLPEA en .8 y se recoge; 0 y 1 son la pose neutra, así se puede repetir en
     diente de sierra), giro (rad), abre (0…1 las patas abiertas de la peonza; por defecto se abren solas en cuanto giro ≠ 0),
     planta (0…1: se planta como una mula, las de delante tiesas y la grupa baja), rot (cabeceo: positivo levanta el frente), sx, sy,
     sentada (0…1), tiembla, cojines (0…3: los de cojinesRR, dibujados aquí para que se inclinen con el asiento), rey (opciones del sprite), reyFlip,
     quien, quienF, quienFlip, pano, foco (0…1: el charco de luz cenital; además aclara la madera y el cuero, para el Club a oscuras), sombra, k,
     noche (colores subidos y luz de borde, para debajo del velo de la plaza de noche).
   Devuelve { asiento, rey, copete, respaldo, casco, cascos } como [x, altura, z] del mundo (altura hacia arriba, ya con todo aplicado).
   sillaPolvoRR(t, t0, x, z, k): la polvareda de un casco. placaSillaRR(x, y, z, k, o): la placa de latón del epílogo.
   ===================================================================== */
const SIL_RR = { W2: 24, D2: 22, H: 40, SL: 10, RH: 112, L1: 20.5, L2: 20.5, HF: 17.5, HL: 19.5, YAW: 1.35,
  wood: [46, 26, 22], woodD: [32, 18, 16], cuero: [96, 28, 32], oro: [222, 178, 88], laton: [176, 142, 70], cojin: [170, 30, 42], lino: [238, 234, 224],
  CARAS: [['fp', [1, 3, 7, 5]], ['fm', [0, 4, 6, 2]], ['up', [2, 6, 7, 3]], ['um', [0, 1, 5, 4]], ['lp', [4, 5, 7, 6]], ['lm', [0, 2, 3, 1]]] };
/* nada que precalcular: la silla son polígonos (se deja la función por si alguien la llama en su carga) */
function sillaPaintRR() { return true; }
/* cinemática inversa de dos huesos en 3D (ejes f, u, l): cadera H, casco F, la rodilla se sale hacia `bend` */
function sillaIkRR(H, F, L1, L2, bend) { let dx = F[0] - H[0], dy = F[1] - H[1], dz = F[2] - H[2], d = Math.hypot(dx, dy, dz) || .001; const dm = L1 + L2 - .04;
  if (d > dm) { const q = dm / d; dx *= q; dy *= q; dz *= q; d = dm; F = [H[0] + dx, H[1] + dy, H[2] + dz]; }
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), ux = dx / d, uy = dy / d, uz = dz / d;
  let bx = bend[0], by = bend[1], bz = bend[2]; const dt = bx * ux + by * uy + bz * uz; bx -= dt * ux; by -= dt * uy; bz -= dt * uz; let bl = Math.hypot(bx, by, bz);
  if (bl < .05) { bx = -uy * ux; by = 1 - uy * uy; bz = -uy * uz; bl = Math.hypot(bx, by, bz) || 1; }
  return { K: [H[0] + ux * a + bx / bl * h, H[1] + uy * a + by / bl * h, H[2] + uz * a + bz / bl * h], F }; }
/* la pose entera (sin dibujar): transformaciones del cuerpo y del respaldo, y las cuatro patas resueltas */
function sillaPoseRR(t, x, y, z, o = {}) { const C = SIL_RR, k = o.k ?? 1, sx = o.sx ?? 1, sy = o.sy ?? 1;
  const sen = sm(clamp(o.sentada ?? 0)), viva = 1 - sen, gal = clamp(o.galope ?? 0), enc = clamp(o.encabrita ?? 0) * viva, coz = clamp(o.coz ?? 0) * viva, pis = clamp(o.pisoton ?? 0) * viva, giro = o.giro ?? 0;
  const abre = clamp(o.abre ?? Math.abs(giro) / .5) * viva, tie = (o.tiembla ?? 0), pla = clamp(o.planta ?? 0) * viva;
  const th = (o.dir ?? 0) * C.YAW + giro, sn = Math.sin(th), cs = Math.cos(th), ns = sn > 0 ? -1 : 1;
  /* (f, u, l) de la silla → mundo [x, y hacia abajo negativo, z] */
  const mund = (f, u, l) => [x + (f * sn + l * cs) * k * sx, -(y + u * k * sy), z + (-f * cs + l * sn) * k * sx];
  const ug = -y / (k * sy), air = sm(-ug / 26);
  const paso = o.paso, anda = paso === undefined ? 0 : clamp(o.marcha ?? 1) * viva, cg = paso === undefined ? 0 : ((paso % 1) + 1) % 1, ga = gal * anda;
  /* la coz (cA arma, cB suelta) y el pisotón (pH la altura de la pata, pI el golpe) */
  const cA = sm(coz / .35), cB = sm((coz - .35) / .5);
  const pH = pis <= 0 || pis >= 1 ? 0 : pis < .55 ? sm(pis / .55) : pis < .8 ? 1 - ((pis - .55) / .25) ** 2 : 0, pI = pis > .8 && pis < 1 ? Math.sin(PI * (pis - .8) / .2) : 0;
  /* el cuerpo: cabeceo phi (positivo levanta el frente), balanceo rho, adelanto of, altura de las caderas oh, y el respaldo, que cimbrea (lean) */
  const prec = giro * .2 - giro;
  const phi = (o.rot ?? 0) + .82 * enc + ga * .15 * Math.cos(TAU * (cg - .175)) + .09 * cA - .05 * cB + .08 * pH - .1 * pI + .1 * pla + .07 * abre * Math.cos(prec);
  const rho = anda * (1 - gal) * .025 * Math.sin(TAU * cg) + tie * .035 * Math.sin(t * 47 + 1) + .07 * abre * Math.sin(prec);
  const of = -4 * cA + 9 * cB - 7 * pla + tie * .8 * Math.sin(t * 61);
  const oh = lerp(C.H, 23, sen) + viva * (1 - ga) * .5 * Math.sin(t * 2.1 + x * .01) + anda * lerp(-Math.cos(2 * TAU * cg), 2.5 + 3.5 * Math.cos(2 * TAU * (cg - .42)), gal) + 2 * enc - 3 * pI - 3 * pla - 7 * abre + tie * .6 * Math.sin(t * 73);
  const lean = ga * .06 * Math.sin(TAU * (cg - .3)) - .08 * cA + .1 * cB - .06 * pH + .16 * pI - .1 * pla + tie * .03 * Math.sin(t * 53) + .3 * enc;
  const cp = Math.cos(phi), sp = Math.sin(phi), cr = Math.cos(rho), sr = Math.sin(rho), pf = -C.HF * enc, cl = Math.cos(lean), sl_ = Math.sin(lean);
  const Bd = (f, u, l) => { const u1 = 5 + (u - 5) * cr - l * sr, l1 = (u - 5) * sr + l * cr; f -= pf; return [pf + f * cp - u1 * sp + of, f * sp + u1 * cp + oh, l1]; };
  const Br = (f, u, l) => Bd(-19 + (f + 19) * cl + (u - 10) * sl_, 10 - (f + 19) * sl_ + (u - 10) * cl, l);
  const legs = [], mix = (A, B, w) => [lerp(A[0], B[0], w), lerp(A[1], B[1], w), lerp(A[2], B[2], w)];
  for (const [sf, sl] of [[1, -1], [1, 1], [-1, -1], [-1, 1]]) { const hip = Bd(sf * C.HF, 0, sl * C.HL); let df = 0, lift = 0;
    if (anda > 0) { /* al paso: diagonales (el casco apoyado recorre 27,5 cm en medio ciclo: 55 cm por ciclo, sin patinar); al galope: las de atrás empujan (0–.35) y las de
         delante reciben (.5–.85), a 150 cm por ciclo: la pata solo alcanza el suelo en el centro del apoyo y el resto va estirada en el aire, como un caballito de tiovivo */
      const cT = (cg + (sf * sl > 0 ? 0 : .5)) % 1; let dT, lT; if (cT < .5) { dT = 27.5 * (.5 - cT / .5); lT = 0; } else { const w = (cT - .5) / .5; dT = 27.5 * (sm(w) - .5); lT = 8 * Math.sin(PI * w); }
      const cG = (cg + (sf > 0 ? .5 : 0) + sl * .035 + 1) % 1; let dG, lG; if (cG < .35) { dG = 52 * (.5 - cG / .35); lG = 0; } else { const w = (cG - .35) / .65; dG = 52 * (sm(w) - .5); lG = 14 * Math.max(0, Math.sin(PI * w)) ** .7; }
      df = lerp(dT, dG, gal) * anda; lift = lerp(lT, lG, gal) * anda; }
    let F = [sf * (C.HF - 1.5 * sen) + df + sf * 15 * abre + (sf > 0 ? 9 : 3) * pla + (sf < 0 ? 5 * enc : 0), ug + lift + 4 * abre, sl * (C.HL + 15 * abre)];
    /* en el aire: las de delante recogidas, las de atrás estiradas */
    if (air > 0) F = mix(F, Bd(sf * C.HF + (sf > 0 ? 10 : -14), -(sf > 0 ? 19 : 24), sl * C.HL), air);
    /* encabritada: las de delante manotean */
    if (sf > 0 && enc > 0) { const a = t * 8 + sl * 1.6; F = mix(F, Bd(C.HF + 15 + 7 * Math.sin(a), -(21 + 7 * Math.cos(a)), sl * C.HL), sm(enc * 1.6)); }
    /* el pisotón y la coz, con la pata de delante del lado de la cámara */
    let est = 1; if (sf > 0 && sl === ns) { if (pH > 0) F = mix(F, Bd(C.HF + 12, -15, sl * C.HL), pH);
      /* la coz estira la pata como en los dibujos animados (hasta vez y media) */
      if (cA > 0) { est = 1 + .5 * cB; F = mix(F, Bd(C.HF + lerp(3, (C.L1 + C.L2) * est - .6, cB), -lerp(22, 2, cB), sl * C.HL), cA); } }
    const R = sillaIkRR(hip, F, C.L1 * est, C.L2 * est, sf > 0 ? [cp, sp, 0] : [-cp, -sp, 0]); legs.push({ H: hip, K: R.K, F: R.F, sf, sl }); }
  return { x, y, z, k, sx, sy, th, sn, cs, ns, mund, Bd, Br, legs, ug, air, abre, giro, phi }; }
/* la silla en la lista de profundidad; devuelve dónde quedan el asiento, el Rey, el copete, el respaldo y los cascos */
function sillaRR(t, put_, x, y, z, o = {}) { const P = sillaPoseRR(t, x, y || 0, z, o), nC = clamp(Math.round(o.cojines ?? 0), 0, 3), hC = nC * 8 + (o.pano ? 8 : 0);
  const alt = p => [p[0], -p[1], p[2]], cascos = P.legs.map(L => alt(P.mund(...L.F))); let zf = P.mund(...P.Bd(0, 5, 0))[2];
  for (const L of P.legs) zf = Math.min(zf, P.mund(...L.F)[2], P.mund(...L.H)[2]);
  put_(zf - 1, () => sillaDibujaRR(t, P, o, nC));
  return { asiento: alt(P.mund(...P.Bd(0, 10, 0))), rey: alt(P.mund(...P.Bd(1, 10 + hC, 0))), copete: alt(P.mund(...P.Br(-19, 116, 0))), respaldo: alt(P.mund(...P.Br(-15.5, 74, 0))),
    casco: cascos[P.ns < 0 ? 0 : 1], cascos }; }
function sillaDibujaRR(t, P, o, nC) { const C = SIL_RR, { mund, Bd, Br, legs, k } = P, N = !!o.noche, ctr = mund(...Bd(0, 30, 0)); if (ctr[2] - CAM.z < 70 * k) return;
  /* de noche el velo de la plaza se lo come todo: los colores van subidos y lleva una luz de borde; bajo el foco cenital (el Club a oscuras), la madera y el cuero se aclaran */
  const fl = 1 + .85 * clamp(o.foco ?? 0), tn = c => N ? [Math.min(255, c[0] * 1.9 + 14), Math.min(255, c[1] * 1.9 + 12), Math.min(255, c[2] * 1.9 + 18)] : fl > 1 ? [Math.min(255, c[0] * fl + 4), Math.min(255, c[1] * fl + 3), Math.min(255, c[2] * fl + 2)] : c;
  const wood = tn(C.wood), woodD = tn(C.woodD), cuero = tn(C.cuero), oro = tn(C.oro), laton = tn(C.laton), s0 = PS(ctr[2]) * k, px = 1 / U;
  const S2 = p => PJ(p[0], p[1], p[2]), path = pts => { const q = new Path2D(); pts.forEach((p, i) => { const a = S2(p); i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1]); }); q.closePath(); return q; };
  /* una caja orientada: T(f, u, l) → ejes de la silla; solo las caras que mira la cámara, con su tono según la normal */
  const caja = (out, T, f0, f1, u0, u1, l0, l1, cols) => { const V = [], c = [0, 0, 0], vis = {};
    for (let i = 0; i < 8; i++) { const p = mund(...T(i & 1 ? f1 : f0, i & 2 ? u1 : u0, i & 4 ? l1 : l0)); V.push(p); c[0] += p[0] / 8; c[1] += p[1] / 8; c[2] += p[2] / 8; }
    for (const [nm, ix] of C.CARAS) { const col = cols[nm] ?? cols.all; if (!col) continue; const a = V[ix[0]], b = V[ix[2]], fc = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], nx = fc[0] - c[0], ny = fc[1] - c[1], nz = fc[2] - c[2];
      if (nx * (CAM.x - fc[0]) + ny * (CAM.y - fc[1]) + nz * (CAM.z - fc[2]) <= 0) continue; vis[nm] = 1;
      out.push([path(ix.map(i => V[i])), cssc(shc(col, -.06 + .26 * (nx * -.5 + ny * -.75 + nz * -.45) / (Math.hypot(nx, ny, nz) || 1)))]); }
    return vis; };
  const quad = (out, T, pts, col) => out.push([path(pts.map(p => mund(...T(...p)))), cssc(col)]);
  /* tachuelas a lo largo de un contorno (puntos en ejes de la silla): de lejos, un filete dorado */
  const tach = (out, T, pts, paso) => { const q = new Path2D(), r = Math.max(.5 * px, .55 * s0); if (s0 * U * 1.4 < .9) { out.push([path(pts.map(p => mund(...T(...p)))), null, cssc(oro, .7)]); return; }
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / paso));
      for (let j = 0; j < n; j++) { const p = S2(mund(...T(lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n), lerp(a[2], b[2], j / n)))); q.rect(p[0] - r, p[1] - r, r * 2, r * 2); } }
    out.push([q, cssc(oro)]); };
  /* --- el asiento: bastidor de madera, cuero con tachuelas --- */
  const asiento = []; { const v = caja(asiento, Bd, -C.D2, C.D2, 0, C.SL, -C.W2, C.W2, { all: wood });
    if (v.up) { quad(asiento, Bd, [[-19.5, 10.05, -21.5], [19.5, 10.05, -21.5], [19.5, 10.05, 21.5], [-19.5, 10.05, 21.5]], shc(cuero, .06)); tach(asiento, Bd, [[-19.5, 10.1, -21.5], [19.5, 10.1, -21.5], [19.5, 10.1, 21.5], [-19.5, 10.1, 21.5]], 5.4); }
    /* el filo claro del canto de delante, para que el asiento no se empaste con las patas */
    for (const nm of ['fp', 'lp', 'lm', 'fm']) if (v[nm]) { const s = nm === 'fp' ? [[22.05, 9.2, -24], [22.05, 10, -24], [22.05, 10, 24], [22.05, 9.2, 24]] : nm === 'fm' ? [[-22.05, 9.2, -24], [-22.05, 10, -24], [-22.05, 10, 24], [-22.05, 9.2, 24]] : [[-22, 9.2, nm === 'lp' ? 24.05 : -24.05], [-22, 10, nm === 'lp' ? 24.05 : -24.05], [22, 10, nm === 'lp' ? 24.05 : -24.05], [22, 9.2, nm === 'lp' ? 24.05 : -24.05]]; quad(asiento, Bd, s, shc(wood, .22)); } }
  /* --- el respaldo: tablero, cuero con tachuelas por delante, el copete con su arco y la S --- */
  const respaldo = []; { const arco = f => { const pts = [[f, 112, -24]]; for (let i = 0; i <= 8; i++) { const l = -24 + i * 6; pts.push([f, 112 + 5 * Math.cos(PI * l / 48), l]); } pts.push([f, 112, 24]); return pts; };
    const frente = (mund(...Br(-16, 60, 0))[0] - mund(...Br(-22, 60, 0))[0]) * (CAM.x - ctr[0]) + (mund(...Br(-16, 60, 0))[2] - mund(...Br(-22, 60, 0))[2]) * (CAM.z - ctr[2]) > 0;
    quad(respaldo, Br, arco(frente ? -22 : -16), shc(woodD, -.1));
    const v = caja(respaldo, Br, -22, -16, 10, C.RH, -C.W2, C.W2, { all: wood });
    /* el canto del arco (su grueso), de lado a lado, y la cara que mira a la cámara */
    { const A = arco(-22), B = arco(-16); for (let i = 1; i < A.length - 2; i++) quad(respaldo, Br, [A[i], A[i + 1], B[i + 1], B[i]], shc(wood, .16 - .05 * Math.abs(i - 5))); }
    quad(respaldo, Br, arco(frente ? -16 : -22), shc(wood, frente ? .1 : -.04));
    const letra = f => respaldo.push([null, () => { const a = S2(mund(...Br(f, 106, 0))), b = S2(mund(...Br(f, 106, 1))), c = S2(mund(...Br(f, 107, 0))), ex = b[0] - a[0], ey = b[1] - a[1], sg = ex < 0 ? -1 : 1;
      if (Math.abs(ex) < .12 * Math.hypot(c[0] - a[0], c[1] - a[1])) return; ctx.save(); ctx.fillStyle = cssc(oro, .95);
      if (s0 * U * 9 < 5) { ctx.fillRect(a[0] - 1.6 * s0, a[1] - 3 * s0, 3.2 * s0, 6 * s0); ctx.restore(); return; }
      ctx.transform(ex * sg, ey * sg, -(c[0] - a[0]), -(c[1] - a[1]), a[0], a[1]); ctx.scale(.25, .25); ctx.font = '700 44px "Playfair Display", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('S', 0, 3); ctx.restore(); }]);
    if (v.fp) { quad(respaldo, Br, [[-15.95, 17, -19.5], [-15.95, 97, -19.5], [-15.95, 97, 19.5], [-15.95, 17, 19.5]], shc(cuero, -.02));
      /* el capitoné: tres botones hundidos */ for (const u of [37, 57, 77]) quad(respaldo, Br, [[-15.9, u - 1.1, -1.1], [-15.9, u + 1.1, -1.1], [-15.9, u + 1.1, 1.1], [-15.9, u - 1.1, 1.1]], shc(cuero, -.4));
      tach(respaldo, Br, [[-15.9, 17, -19.5], [-15.9, 97, -19.5], [-15.9, 97, 19.5], [-15.9, 17, 19.5]], 5.6); letra(-15.9); }
    if (v.fm) { quad(respaldo, Br, [[-22.05, 18, -19], [-22.05, 96, -19], [-22.05, 96, 19], [-22.05, 18, 19]], shc(wood, .07)); quad(respaldo, Br, [[-22.1, 20, -17], [-22.1, 94, -17], [-22.1, 94, 17], [-22.1, 20, 17]], shc(wood, -.04)); letra(-22.1); } }
  /* --- las patas: muslo, caña, rodilla redonda y casco de latón --- */
  const pata = L => { const out = [], cerca = L.sl === P.ns, cu = shc(cerca ? wood : woodD, cerca ? .1 : 0), cd = shc(cerca ? wood : woodD, cerca ? .02 : -.08), H = mund(...L.H), K = mund(...L.K), F = mund(...L.F);
    const tramo = (A, B, wa, wb, col) => { const p = S2(A), q = S2(B), ra = Math.max(.6 * px, wa / 2 * PS(A[2]) * k), rb = Math.max(.6 * px, wb / 2 * PS(B[2]) * k), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, g = new Path2D();
      g.moveTo(p[0] + nx * ra, p[1] + ny * ra); g.lineTo(q[0] + nx * rb, q[1] + ny * rb); g.lineTo(q[0] - nx * rb, q[1] - ny * rb); g.lineTo(p[0] - nx * ra, p[1] - ny * ra); g.closePath(); g.moveTo(q[0] + rb, q[1]); g.arc(q[0], q[1], rb, 0, TAU); out.push([g, cssc(col)]);
      /* el filo de luz, del lado de arriba a la izquierda */ if (Math.max(ra, rb) > 1.6 * px) { const sg = nx * -.6 + ny * -.8 < 0 ? -1 : 1, h = new Path2D(); h.moveTo(p[0] + nx * ra * sg, p[1] + ny * ra * sg); h.lineTo(q[0] + nx * rb * sg, q[1] + ny * rb * sg); h.lineTo(q[0] + nx * rb * sg * .45, q[1] + ny * rb * sg * .45); h.lineTo(p[0] + nx * ra * sg * .45, p[1] + ny * ra * sg * .45); h.closePath(); out.push([h, cssc(shc(col, .14))]); } };
    const hk = [lerp(H[0], K[0], .06), lerp(H[1], K[1], .06), lerp(H[2], K[2], .06)], cz = [lerp(F[0], K[0], .2), lerp(F[1], K[1], .2), lerp(F[2], K[2], .2)];
    tramo(hk, K, 7.4, 6, cu); tramo(K, cz, 6, 4.8, cd); tramo(cz, F, 6.2, 7, cerca ? laton : shc(laton, -.25));
    /* el pasador de la rodilla */ { const q = S2(K), r = 1.5 * PS(K[2]) * k; if (r > 1.2 * px) { const g = new Path2D(); g.arc(q[0], q[1], r, 0, TAU); out.push([g, cssc(cerca ? laton : shc(laton, -.3))]); } } return out; };
  /* --- lo que va encima: el paño, los cojines y el jinete --- */
  const carga = []; let hB = 10;
  if (o.pano) { caja(carga, Bd, -12, 12, hB, hB + 5, -15, 15, { all: [214, 208, 196], up: C.lino }); caja(carga, Bd, -10, 9, hB + 5, hB + 8, -12, 12, { all: [224, 218, 206], up: [246, 242, 234] }); hB += 8; }
  /* los cojines: los mismos de cojinesRR (terciopelo rojo, ribete y borlas doradas, 22 × 8 cada uno), pero dibujados aquí para que se inclinen y se aplasten
     con la silla (cojinesRR fija su propia transformación): un almohadón de frente a la cámara, apoyado en el eje «arriba» del asiento */
  for (let i = 0; i < nC; i++) carga.push([null, () => { const u0 = hB + i * 8, a = S2(mund(...Bd(0, u0, 0))), b = S2(mund(...Bd(0, u0 + 1, 0))), ux = b[0] - a[0], uy = b[1] - a[1], ul = Math.hypot(ux, uy) || 1, sr = PS(mund(...Bd(0, u0, 0))[2]) * k * P.sx;
    const cx = (hsh(i, 91 + nC) - .5) * 2.4, w = 11, h = 8, c = (r, g, b2, al = 1) => cssc(tn([r, g, b2]), al);
    ctx.save(); ctx.transform(-uy / ul * sr, ux / ul * sr, -ux, -uy, a[0], a[1]); ctx.lineJoin = 'round';
    const forma = () => { ctx.beginPath(); ctx.moveTo(cx - w, -h * .5); ctx.quadraticCurveTo(cx - w * .98, -h * 1.02, cx - w * .55, -h); ctx.quadraticCurveTo(cx, -h * 1.16, cx + w * .55, -h); ctx.quadraticCurveTo(cx + w * .98, -h * 1.02, cx + w, -h * .5); ctx.quadraticCurveTo(cx + w * .98, h * .02, cx + w * .55, 0); ctx.quadraticCurveTo(cx, h * .1, cx - w * .55, 0); ctx.quadraticCurveTo(cx - w * .98, h * .02, cx - w, -h * .5); ctx.closePath(); };
    forma(); const gr = ctx.createLinearGradient(0, -h * 1.1, 0, 0); gr.addColorStop(0, c(214, 52, 62)); gr.addColorStop(.45, c(176, 30, 44)); gr.addColorStop(1, c(112, 16, 32)); ctx.fillStyle = gr; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,170,170,.3)'; ctx.beginPath(); ctx.ellipse(cx - w * .3, -h * .9, w * .5, h * .14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(60,0,16,.3)'; ctx.fillRect(cx + w * .6, -h * 1.2, w * .5, h * 1.4); ctx.restore();
    const lw = v => Math.max(.6 * px / sr, v); ctx.strokeStyle = c(236, 190, 70); ctx.lineWidth = lw(.55); ctx.beginPath(); ctx.moveTo(cx - w, -h * .5); ctx.quadraticCurveTo(cx, -h * .38, cx + w, -h * .5); ctx.stroke();
    forma(); ctx.strokeStyle = N ? 'rgba(236,240,255,.7)' : 'rgba(60,8,20,.85)'; ctx.lineWidth = lw(.4); ctx.stroke();
    for (const sg of [-1, 1]) { const tx = cx + sg * w, ty = -h * .5; ctx.strokeStyle = c(214, 164, 54); ctx.lineWidth = lw(.45); for (let q = -1; q <= 1; q++) { ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + sg * 1.2 + q * .7, ty + 3.4); ctx.stroke(); } ctx.fillStyle = c(250, 214, 96); ctx.beginPath(); ctx.arc(tx, ty, Math.max(.8 * px / sr, .95), 0, TAU); ctx.fill(); }
    if (i === nC - 1) { ctx.fillStyle = c(250, 214, 96); ctx.beginPath(); ctx.ellipse(cx, -h * 1.04, 1, .5, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); }]);
  const hTop = hB + nC * 8, vuelta = P.sn < -.25, rotJ = -P.phi * P.sn;
  if (o.quien) carga.push([null, () => { const id = ELENCO[o.quien] ? o.quien : 'teo', p = mund(...Bd(2, hTop - 2, 0)); pxDraw(id, o.quienF || {}, p[0], -p[1], p[2], { flip: o.quienFlip ?? vuelta, rot: rotJ, k }); posMark(o.quien, p[0], -p[1], p[2], (ALTO[o.quien] ?? 70) * k); }]);
  if (o.rey !== undefined && o.rey !== null && o.rey !== false) carga.push([null, () => { const p = mund(...Bd(1, hTop, 0)), f = o.rey === true ? {} : o.rey;
    if (ELENCO.rey) pxDraw('rey', f, p[0], -p[1], p[2], { flip: o.reyFlip ?? vuelta, rot: rotJ, k });
    else { /* provisional, mientras no exista el sprite: capa morada, cara blanca y corona */ const a = PJ(p[0], p[1], p[2]), s = PS(p[2]) * k; ctx.fillStyle = 'rgb(118,60,156)'; ctx.fillRect(a[0] - 4 * s, a[1] - 8 * s, 8 * s, 8 * s); ctx.fillStyle = 'rgb(250,248,242)'; ctx.fillRect(a[0] - 3 * s, a[1] - 13 * s, 6 * s, 5 * s); ctx.fillStyle = 'rgb(238,192,70)'; ctx.fillRect(a[0] - 3 * s, a[1] - 15 * s, 6 * s, 2 * s); }
    posMark('rey', p[0], -p[1], p[2], (ALTO.rey ?? 15) * k); }]);
  /* --- el orden: patas de detrás, asiento, patas de delante (o al revés si la cámara la ve por debajo) y, encima, respaldo y carga según quién quede más lejos --- */
  const L = [], zA = mund(...Bd(0, 5, 0))[2], zl = l => (mund(...l.H)[2] + mund(...l.K)[2] + mund(...l.F)[2]) / 3, ord = legs.slice().sort((a, b) => zl(b) - zl(a));
  if (CAM.y > mund(...Bd(0, 0, 0))[1]) { L.push(...asiento); for (const l of ord) L.push(...pata(l)); }
  else { for (const l of ord) if (zl(l) > zA) L.push(...pata(l)); L.push(...asiento); for (const l of ord) if (zl(l) <= zA) L.push(...pata(l)); }
  if (mund(...Br(-19, 60, 0))[2] > mund(...Bd(0, 20, 0))[2]) L.push(...respaldo, ...carga); else L.push(...carga, ...respaldo);
  /* la sombra en el suelo (se encoge y se aclara con la altura) */
  if (o.sombra !== false) { const e = 1 - .35 * P.air, q = poly3([[-27, 29], [27, 29], [31, 0], [27, -29], [-27, -29], [-31, 0]].map(([f, l]) => { const p = mund(f * e + (P.abre ? 0 : 0), P.ug, l * e); return [p[0], -.3, p[2]]; })); if (q) { ctx.fillStyle = `rgba(22,14,26,${(N ? .5 : .34) * (1 - .55 * P.air)})`; ctx.fill(q); } }
  /* las rayas de la peonza: dos arcos que giran con ella */
  if (P.abre > .05) { ctx.save(); ctx.strokeStyle = `rgba(${N ? '255,250,240' : '250,246,236'},${.5 * P.abre})`; ctx.lineWidth = Math.max(px, 1.6 * s0); ctx.lineCap = 'round';
    for (const [u, r, f0] of [[4, 44, 0], [62, 36, 2.1], [118, 30, 4]]) { const a0 = P.giro * 1.3 + f0, g = new Path2D(); for (let i = 0; i <= 10; i++) { const a = a0 + i / 10 * 1.5, p = PJ(P.x + Math.cos(a) * r * k, -(P.y + u * k), P.z + Math.sin(a) * r * k); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } ctx.stroke(g); } ctx.restore(); }
  /* la luz de borde de la noche: la silueta entera, corrida un poco hacia la luna */
  if (N) { ctx.save(); ctx.translate(-1.5 * px, -1.5 * px); ctx.fillStyle = 'rgb(240,244,255)'; ctx.strokeStyle = 'rgb(240,244,255)'; for (const [g, c] of L) if (g && c) ctx.fill(g); ctx.restore(); }
  for (const [g, c, st] of L) { if (!g) { c(); continue; } if (c) { ctx.fillStyle = c; ctx.fill(g); } if (st) { ctx.strokeStyle = st; ctx.lineWidth = Math.max(px * .8, .5 * s0); ctx.stroke(g); } }
  /* el foco cenital: un charco de luz en el asiento y su halo */
  if (o.foco > .01) { const c = S2(mund(...Bd(0, 10, 0))), r = 46 * s0, g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); g.addColorStop(0, `rgba(255,240,214,${.3 * o.foco})`); g.addColorStop(1, 'rgba(255,240,214,0)');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(c[0] - r, c[1] - r, r * 2, r * 2); ctx.restore(); LGT(c[0], c[1] - 30 * s0, 70 * s0, '255,240,214', .1 * o.foco); } }
/* la polvareda de un casco contra el adoquín: seis bocanadas que se abren a ras de suelo y unas chinas que saltan (0,7 s desde t0) */
function sillaPolvoRR(t, t0, x, z, k = 1) { const a = t - t0; if (a < 0 || a > .7 || z - CAM.z < 20) return; const u = a / .7, s = PS(z);
  ctx.save(); for (let i = 0; i < 6; i++) { const an = (i / 6 + hsh(i, t0) * .12) * TAU, d = (5 + 26 * (1 - (1 - u) ** 2)) * k * (.7 + hsh(i, 3) * .6), p = PJ(x + Math.cos(an) * d, -(2 + 9 * u * (.5 + hsh(i, 5))) * k, z + Math.sin(an) * d * .5), r = (4 + 9 * u) * k * s * (.7 + hsh(i, 7) * .6);
    ctx.fillStyle = `rgba(222,210,188,${.55 * (1 - u) ** 1.5})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.3, r, 0, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 5; i++) { const an = hsh(i, t0 + 9) * TAU, d = (10 + 30 * hsh(i, 11)) * u * k, h = (26 * hsh(i, 13) + 8) * 4 * u * (1 - u) * k, p = PJ(x + Math.cos(an) * d, -h, z + Math.sin(an) * d * .4), r = Math.max(1 / U, 1.1 * k * s);
    ctx.fillStyle = `rgba(120,108,92,${1 - u})`; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } ctx.restore(); }
/* la placa de latón del epílogo, mirando a cámara: 40 × 17 cm × k centrada en (x, altura y, z); o.pie: en un pie de latón clavado junto a la silla */
function placaSillaRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, w = 40 * s, h = 17 * s, x0 = p[0] - w / 2, y0 = p[1] - h / 2;
  ctx.save();
  if (o.pie) { const b = PJ(x, 0, z); ctx.fillStyle = 'rgba(20,14,24,.3)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 11 * s, 3.2 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(112,88,44)'; ctx.fillRect(p[0] - 1.3 * s, p[1], 2.6 * s, b[1] - p[1]); ctx.fillStyle = 'rgb(200,164,84)'; ctx.fillRect(p[0] - 1.3 * s, p[1], .9 * s, b[1] - p[1]); ctx.fillStyle = 'rgb(146,116,58)'; ctx.beginPath(); ctx.ellipse(b[0], b[1] - 1 * s, 8 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(20,12,10,.35)'; ctx.fillRect(x0 + .8 * s, y0 + 1 * s, w, h);
  const g = ctx.createLinearGradient(x0, y0, x0 + w * .4, y0 + h); g.addColorStop(0, 'rgb(232,200,112)'); g.addColorStop(.45, 'rgb(196,158,76)'); g.addColorStop(.6, 'rgb(226,192,106)'); g.addColorStop(1, 'rgb(158,122,56)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  ctx.strokeStyle = 'rgba(96,70,26,.75)'; ctx.lineWidth = Math.max(.6 / U, .5 * s); ctx.strokeRect(x0 + 1.3 * s, y0 + 1.3 * s, w - 2.6 * s, h - 2.6 * s); ctx.fillStyle = 'rgba(255,246,210,.6)'; ctx.fillRect(x0, y0, w, .6 * s);
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const cx = x0 + (a ? w - 2.6 * s : 2.6 * s), cy = y0 + (b ? h - 2.6 * s : 2.6 * s); ctx.fillStyle = 'rgb(118,90,40)'; ctx.beginPath(); ctx.arc(cx, cy, .95 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(40,28,10,.8)'; ctx.lineWidth = Math.max(.4 / U, .25 * s); ctx.beginPath(); ctx.moveTo(cx - .7 * s, cy - .4 * s); ctx.lineTo(cx + .7 * s, cy + .4 * s); ctx.stroke(); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(255,244,206,.5)'; ctx.font = `700 ${5.6 * s}px "Cinzel", serif`; ctx.fillText('SILLA LIBRE', p[0] + .25 * s, y0 + 6.5 * s + .3 * s); ctx.fillStyle = 'rgb(58,40,14)'; ctx.fillText('SILLA LIBRE', p[0], y0 + 6.5 * s);
  ctx.font = `italic ${2.9 * s}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(72,52,20)'; ctx.fillText('de quien esté cansado', p[0], y0 + 12.6 * s); ctx.restore(); }
