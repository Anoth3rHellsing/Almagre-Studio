/* =====================================================================
   ROSCÓN ROYALE · EL FINAL (agente H): Artabán, el siete de enero, la Junta jugando al mus y el cartel
   (sufijo RR; las ayudas propias llevan el prefijo de su escena: art…, epi…, jun…, car…, y fin… las que comparten las cuatro)
   · ARTABÁN (RRART): la plaza justo después de las doce, en calma. El pretil de la fuente es la mesa de la escena: el Rey de pie en
     él (15 cm; altura 50), Ramiro a su lado, el haba, el dedal. Doña Paz, sentada en la silla, pegada a la fuente y a la misma
     profundidad que el Rey para que el dos tiros los tenga a la misma escala. A la izquierda Rosa, Pipa (corona de papel y mantita)
     y Teo; a la derecha el Conde en su caño, Severino, Lina, Próspero. El reloj de la torre marca las 0:00 y salta a 0:01 en `tic`.
   · SIETE DE ENERO (RREPI): la plaza de día; la silla con su placa, Paz haciendo punto, el Rey con bufanda; los niños corren
     alrededor de las sillitas; tres becarios borran con fregona lo que queda de cuadrícula; Rosa le endereza el sombrero a Ramiro.
   · LA JUNTA (RRJUN): la bóveda de Caudal a media luz, los tres catres. En `cartas`, corte: un catre hace de mesa, Caudal sentado
     en una caja reparte una baraja española (oros, copas, espadas y bastos, pintados en la carga).
   · EL CARTEL (RRCAR): la regla sobre negro con azúcar perlado; después la Torre Sinergia en Rejilla, que se apaga planta a planta.
   Lo que escriben otros módulos (sillaRR, placaSillaRR, habaRR, dedalRR, porcionRR, coronaCabezaRR, habaPantRR…) se llama con guarda
   y tiene aquí un sustituto sencillo. Todo es función de t.
   ===================================================================== */
const fadesFinRR = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
const corteFinRR = (t, c, d = .18) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
/* ---------- ayudas comunes del final ---------- */
/* la silla con Doña Paz sentada (sillaRR si existe; si no, la silla del Club y Paz encima). Devuelve la geometría de sillaRR */
function finSillaRR(t, put_, x, z, o = {}, pazF = {}) {
  if (typeof sillaRR === 'function') return sillaRR(t, put_, x, 0, z, { sentada: 1, quien: 'paz', quienF: pazF, sombra: true, ...o }) || { asiento: [x, 40, z], copete: [x, 148, z] };
  put_(z + 20, () => { if (typeof sillaClubCB === 'function') sillaClubCB(x, z, 0, {}); });
  actor(put_, 'paz', pazF, x, 50, z - 6, { shadow: false, flip: (o.dir ?? 0) < 0, zs: z - 30 });
  return { asiento: [x, 50, z], copete: [x, 152, z] }; }
/* la misma geometría sin dibujar nada (para decidir la cámara antes de pintar) */
function finSillaGeoRR(t, x, z, o = {}) { let G = null; if (typeof sillaRR === 'function') G = sillaRR(t, () => {}, x, 0, z, { sentada: 1, ...o }); return { asiento: [x, 50, z], copete: [x, 152, z], ...(G || {}) }; }
/* la corona de papel en la cabeza de alguien (coronaCabezaRR si existe; si no, una banda dorada con cuatro picos) */
function finCoronaRR(id, f, x, y, z, o = {}) { if (typeof coronaCabezaRR === 'function') return coronaCabezaRR(id, f, x, y, z, o);
  const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = C.w * c * .56, h = c * 4; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(C.x, C.y + c * 1.2); ctx.rotate(o.ladeada ? -.18 : 0);
  ctx.fillStyle = 'rgb(236,190,70)'; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2, -h); for (let i = 0; i < 4; i++) { ctx.lineTo(-w / 2 + (i + .5) * w / 4, -h * .45); ctx.lineTo(-w / 2 + (i + 1) * w / 4, -h); } ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(180,130,40)'; ctx.fillRect(-w / 2, -c * .7, w, c * .7); ctx.fillStyle = 'rgb(220,60,70)'; ctx.fillRect(-c * .5, -c * 1.9, c, c); ctx.restore(); T0(); }
/* la gente que mira: [id, x, z, opciones de cara]; con `bote` saltan a destiempo (los vítores) */
function finGenteRR(put_, t, L, o = {}) { const cx = o.cx ?? 0; for (const [id, x, z, f = {}] of L) { const y = o.bote ? Math.max(0, Math.sin(t * 7 + x * .013)) * 7 * o.bote : 0; vecTP(put_, t, id, { ...(o.f || {}), ...f }, x, z, { flip: x > cx, y }); } }
/* =====================================================================
   ARTABÁN · la plaza, 0:00. «Los días buenos se acaban». «Por eso vuelven».
   ===================================================================== */
const ARTP_RR = { PY: 50, REY: [40, 799], RAM: [-72, 799], HABA: [20, 795], DEDAL: [59, 794], SILLA: [196, 780], CONDE: [380, 930],
  ROSA: [-170, 700], PIPA: [-292, 640], TEO: [-402, 700], PLATO: [-207, 50, 690], SEV: [690, 660], LINA: [810, 700], PROS: [930, 650],
  GENTE: [['tito', 1130, 700], ['clemencia', 1232, 640], ['bruno', 1340, 700], ['capitan', -1010, 760], ['fermin', -640, 420], ['valeria', -770, 480], ['hortensia', -1120, 884], ['tarifa', -620, 872], ['beige', -830, 884], ['botones', -985, 906]],
  LOLA: [-900, 640],
  /* los tres cojines del trono, donde cayeron cuando el Rey saltó de la silla (siguen en el suelo) */
  COJINES: [[124, 744], [268, 756], [226, 706]] };
/* sustitutos sencillos por si falta la utilería de 20_cosas.js */
function artHabaRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 15) return; if (typeof habaRR === 'function') return habaRR(x, y, z, k, o);
  const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1] - 1 * s); ctx.fillStyle = 'rgb(150,112,70)'; ctx.beginPath(); ctx.ellipse(0, 0, 1.6 * s, 1 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(196,160,110)'; ctx.beginPath(); ctx.ellipse(-.3 * s, -.25 * s, 1 * s, .5 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(70,48,30)'; ctx.fillRect(-.4 * s, -.9 * s, .8 * s, .25 * s); if (o.brillo) { ctx.fillStyle = `rgba(255,250,220,${o.brillo === true ? 1 : o.brillo})`; ctx.fillRect(.4 * s, -.7 * s, .5 * s, .3 * s); } ctx.restore(); }
function artDedalRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 15) return; if (typeof dedalRR === 'function') return dedalRR(x, y, z, k, o);
  const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.fillStyle = 'rgb(170,176,188)'; ctx.beginPath(); ctx.moveTo(-1.1 * s, -2.5 * s); ctx.lineTo(1.1 * s, -2.5 * s); ctx.lineTo(.95 * s, 0); ctx.lineTo(-.95 * s, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(226,230,238)'; ctx.fillRect(-1.25 * s, -2.7 * s, 2.5 * s, .4 * s); ctx.fillRect(-.8 * s, -2.2 * s, .35 * s, 1.9 * s); if (o.lleno > .02) { ctx.fillStyle = `rgba(190,232,250,${.9 * o.lleno})`; ctx.fillRect(-1 * s, -2.9 * s, 2 * s, .35 * s); } ctx.restore(); }
function artPorcionRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 15) return; if (typeof porcionRR === 'function') return porcionRR(x, y, z, k, o);
  const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); if (o.plato) { ctx.fillStyle = 'rgb(240,238,230)'; ctx.beginPath(); ctx.ellipse(0, 0, 20 * s, 4.5 * s, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(214,150,62)'; ctx.beginPath(); ctx.roundRect(-15 * s, -12 * s, 30 * s, 11 * s, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(244,214,150)'; ctx.fillRect(-15 * s, -5 * s, 30 * s, 3 * s);
  ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 9; i++) ctx.fillRect((-12 + i * 3) * s, (-11.5 + (i % 2)) * s, 1.4 * s, 1 * s); ctx.fillStyle = 'rgb(206,40,56)'; ctx.beginPath(); ctx.arc(-8 * s, -12.5 * s, 2.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,160,80)'; ctx.beginPath(); ctx.arc(9 * s, -12.3 * s, 2.3 * s, 0, TAU); ctx.fill(); ctx.restore(); }
/* la mantita de Pipa (va en pijama): una capa de lana azul claro con topos, por detrás (se dibuja antes que ella: asoma a los lados) */
function artMantaRR(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = C.w * c, y0 = C.y + C.h * c * .5, y1 = C.y + C.h * c * .96; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(128,174,222)'; ctx.beginPath(); ctx.moveTo(C.x - w * .5, y0); ctx.lineTo(C.x + w * .5, y0); ctx.lineTo(C.x + w * .86, y1); ctx.lineTo(C.x - w * .86, y1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(92,134,188)'; ctx.fillRect(Math.round(C.x - w * .86), Math.round(y1 - c), Math.round(w * 1.72), Math.ceil(c)); ctx.fillStyle = 'rgb(238,246,253)'; for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) ctx.fillRect(Math.round(C.x + sg * w * (.56 + i * .08) - c / 2), Math.round(lerp(y0, y1, .3 + i * .25)), Math.ceil(c), Math.ceil(c)); ctx.restore(); T0(); }
/* la chispa que salta de Piloto a la mecha: un punto azul con su estela, de a a b (alturas hacia arriba) en u 0…1 */
function artChispaRR(a, b, u) { if (u <= 0 || u >= 1) return; ctx.save(); for (let i = 0; i < 6; i++) { const v = clamp(u - i * .035), x = lerp(a[0], b[0], v), y = lerp(a[1], b[1], v) + Math.sin(v * PI) * 46, z = lerp(a[2], b[2], v), p = PJ(x, -y, z), s = PS(z);
    ctx.fillStyle = i ? `rgba(130,190,255,${.6 - i * .09})` : 'rgb(236,248,255)'; ctx.beginPath(); ctx.arc(p[0], p[1], (2.6 - i * .32) * s, 0, TAU); ctx.fill(); if (!i) LGT(p[0], p[1], 40 * s / Math.max(1, CAM.zoom * .7), '140,190,255', .5); } ctx.restore(); }
/* la luz cálida de los faroles sobre el corro de la fuente (se encoge con el zoom para no lavar los primeros planos) */
function artLuzRR(k = 1) { const zz = CAM.zoom * 1155 / Math.max(60, 790 - CAM.z); if (zz > 1.6) return; const s = PS(790), a = k * clamp(1.6 - zz) * .22; for (const [x, z] of [[40, 780], [-300, 680], [540, 690]]) { const p = PJ(x, -60, z); LGT(p[0], p[1], 330 * s, '255,200,140', a); } }
/* la hora que hay que pasarle a drawPlaza para que la torre marque las 0:00 y, en `tic`, salte a las 0:01 (con su rebote) */
function artHoraRR(t, S) { const a = t - S.tic - .9, m = a < 0 ? 0 : a < .18 ? 1.25 * a / .18 : 1 + .25 * Math.exp(-(a - .18) * 14) * Math.cos((a - .18) * 40); return m / 60 - t / 3600; }
function sceneArtabanRR(t) { T_TP = t; SOL.on = 0; const S = RRART, P = ARTP_RR, PY = P.PY, [RX, RZ] = P.REY, [MX, MZ] = P.RAM, [SX, SZ] = P.SILLA;
  const G = finSillaGeoRR(t, SX, SZ, { dir: -1 }), pazY = G.asiento[1], fiesta = seg(t, S.feliz, S.feliz + .5), TV = S.vela + 2.1, lit = seg(t, TV, TV + .25);
  /* el haba: sale de la gabardina, sube en la mano y cae delante del Rey (un botecito al posarse) */
  const hb0 = S.haba + .55, hb1 = S.haba + 1.05, hb2 = S.haba + 1.7, hu = seg(t, hb1, hb2), hup = sm(seg(t, hb0, hb1)), habaP = t < hb0 ? null : t < hb1 ? [MX + 9, PY + 20 + hup * 14, MZ - 4] : [lerp(MX + 9, P.HABA[0], hu), PY + lerp(34, 0, hu * hu) + Math.sin(hu * PI) * 16 + (t > hb2 ? Math.abs(Math.sin((t - hb2) * 22)) * 2.2 * Math.exp(-(t - hb2) * 9) : 0), lerp(MZ - 4, P.HABA[1], hu)];
  /* el dedal es el de Doña Paz (el trono de 1962): se lo deja al lado; el Conde, desde su caño, lo llena con un chorrito por encima de ella */
  const DT = S.dedal, [CX, CZ] = P.CONDE, D0 = S.gustoE - .62, du = seg(t, D0, D0 + .55), dOrg = [SX - 34, pazY + 34, SZ - 12], lever = seg(t, DT - .3, DT - .1) * (1 - seg(t, DT + .6, DT + .85)), CH0 = DT - .22, CUT = DT + 1.3,
    lleno = seg(t, DT + .3, DT + 1.1), sorbo = sm(seg(t, DT + 2.0, DT + 2.35)) * (1 - sm(seg(t, DT + 2.95, DT + 3.25))), bebido = seg(t, DT + 2.35, DT + 2.9);
  const dedalP = t < D0 ? null : du < 1 ? [lerp(dOrg[0], P.DEDAL[0], du), lerp(dOrg[1], PY, du * du) + Math.sin(du * PI) * 22, lerp(dOrg[2], P.DEDAL[1], du)] : [lerp(P.DEDAL[0], RX + 12, sorbo), PY + sorbo * 6.5 + Math.abs(Math.sin((t - D0 - .55) * 20)) * 2 * Math.exp(-(t - D0 - .55) * 8), P.DEDAL[1]];
  let reyF = null;
  /* --- los planos --- */
  const wide = cEnc(0, 800, .8, -110, 130, -330, -215), medio = cEnc(60, 790, 4.2, -90, 40, 300, -82), dos = cEnc(120, 790, 6.9, -(PY + 40), 30, 340, -(PY + 22)),
    reyCU = cuTP('rey', RX, RZ, 1.2, { y: PY, d: 320 }), reyM = cuTP('rey', RX - 6, RZ, .85, { y: PY, d: 320 }), pazCU = cEnc(SX - 4, SZ, 4.2, -(pazY + 46), 50, SZ - 360, -(pazY + 56)),
    ramCU = cuTP('ramiro', MX, MZ, 1, { y: PY, d: 300 }), habaC = cEnc(-18, 798, 7.4, -(PY + 22), 50, 798 - 330, -(PY + 30)), habaCU = cEnc(30, 797, 21, -(PY + 8), 70, 797 - 300, -(PY + 11)),
    sevCU = cuTP('severino', ...P.SEV, 1.3, { d: 300, dx: 24 }), teoCU = cuTP('teo', ...P.TEO, .9, { d: 320, dx: 30 }), pipaCU = cuTP('pipa', ...P.PIPA, 1.0, { d: 300 }), prosCU = cuTP('prospero', ...P.PROS, .9, { d: 340 }),
    relojC = cEnc(0, 1798, 2.5, -1650, -10, 760, -1500), velaC = cEnc(-292, 670, 4.1, -62, 70, 670 - 400, -84), condeCU = cuTP('conde', ...P.CONDE, 1.6, { d: 330, cy: -8 }),
    tresC = cEnc(214, 850, 3.2, -100, 20, 850 - 500, -262), dedalCU = cEnc(48, 797, 23, -(PY + 8), 90, 797 - 300, -(PY + 11));
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.sesenta, wide]])], [S.sesenta, reyCU], [S.perdon, pazCU], [S.undia, dos], [S.mejor, pazCU], [S.acabara, t2 => camKeys(t2, [[S.acabara, reyCU], [S.acaban, push(reyCU, 1.1)]])],
    [S.acaban, medio], [S.vuelven, t2 => camKeys(t2, [[S.vuelven, pazCU], [S.haba, push(pazCU, 1.1)]])], [S.haba, habaC], [S.haba + 1.75, habaCU], [S.pagar, ramCU], [S.anoque, sevCU], [S.elano, reyM], [S.lasdos, teoCU], [S.todos, pipaCU], [S.porundia, reyCU],
    [S.todos2, t2 => camKeys(t2, [[S.todos2, dos], [S.tic, push(dos, 1.07)]])], [S.tic, t2 => camKeys(t2, [[S.tic, relojC], [S.feliz, push(relojC, 1.08)]])], [S.feliz, prosCU], [S.vela, t2 => camKeys(t2, [[S.vela, velaC], [S.conde, push(velaC, 1.07)]])], [S.conde, reyCU], [S.gusto, condeCU],
    [D0 - .1, tresC], [CUT, t2 => camKeys(t2, [[CUT, push(dedalCU, .94)], [S.END, dedalCU]])]]));
  fill('#000');
  plazaRR(t, { dia: 'noche', parado: false, hour: artHoraRR(t, S), night: .72, lit: .7, decretos: 0, rejilla: 0, cajones: 0, silla: null, items: put_ => {
    /* Doña Paz en la silla, vuelta hacia el Rey */
    const pf = { talk: hablaTP('paz', t), blink: blinkAt(t, 9), sad: win(t, S.sesenta, S.undia), happy: (win(t, S.mejor, S.acabara) || t > S.vuelven) && !win(t, CH0, CUT), wide: win(t, CH0, CUT) };
    finSillaRR(t, put_, SX, SZ, { dir: -1, noche: true }, pf);
    if (typeof cojinesRR === 'function') P.COJINES.forEach(([x, z]) => put_(z - 10, () => cojinesRR(x, 0, z, 1, 1)));
    /* el Rey, de pie en el pretil; delante de él, el haba y, al final, el dedal */
    const rf = { blink: blinkAt(t, RX * .013 + RZ * .007), talk: hablaTP('rey', t), sad: t < S.vuelven, happy: win(t, S.todos2 - .3, S.conde) || t > CUT, wide: win(t, hb2 - .1, S.pagar) || win(t, S.elano, S.lasdos) || win(t, DT - .1, CUT), blush: t > S.porfavor + .9 && t < DT + 2.2 };
    reyF = rf; vecTP(put_, t, 'rey', rf, RX, RZ, { y: PY, flip: win(t, S.haba, S.elano), shadow: false });
    if (habaP) put_(habaP[2] - .2, () => artHabaRR(habaP[0], habaP[1], habaP[2], 1.5, { brillo: win(t, hb2, hb2 + .5) ? 1 - (t - hb2) / .5 : 0 }));
    if (dedalP) put_(dedalP[2] - .2, () => { artDedalRR(dedalP[0], dedalP[1], dedalP[2], 1.3, { lleno: lleno * (1 - .6 * bebido) }); if (du > 0 && du < 1) { const p = PJ(dedalP[0], -dedalP[1] - 2, dedalP[2]); LGF(p[0], p[1], 9 * PS(dedalP[2]), '230,240,255', .5); } });
    /* Ramiro, seco y con gabardina, de pie en el pretil */
    vecTP(put_, t, 'ramiro', ramTP(t, {}), MX, MZ, { y: PY, flip: false, shadow: false });
    /* el Conde, en su caño: «Con mucho gusto, Majestad», la palanca y un chorrito finísimo que pasa por encima de Doña Paz y cae en el dedal */
    vecTP(put_, t, 'conde', { happy: t > S.gusto - .1, bares: 12, fizz: lever > .2 ? 1 : 0, ph: Math.floor(t * 5) % 4, lever, wide: win(t, S.conde, S.porfavor + 1.2) }, CX, CZ, { flip: true });
    if (typeof chorroCB === 'function' && t > CH0 && t < CUT) put_(P.DEDAL[1] - .4, () => chorroCB(t, CH0, [CX - 28, 122, CZ - 2], [P.DEDAL[0], PY + 4, P.DEDAL[1]], { dur: .42, fin: .78, w: 1.5, arc: 78 }));
    /* Rosa, con la porción y su vela; Pipa, con la corona de papel y la mantita; Teo trae a Piloto, que enciende la vela de un chispazo */
    { const [x, z] = P.ROSA, f = { happy: t > S.vuelven }; vecTP(put_, t, 'rosa', f, x, z, { flip: true });
      if (t > S.feliz + .9) { const [px, py, pz] = P.PLATO, up = sm(seg(t, S.feliz + .9, S.feliz + 1.6)), y = py - 16 * (1 - up); put_(pz - 1, () => { artPorcionRR(px, y, pz, 1.25, { plato: true }); if (typeof velaOC === 'function') velaOC(t, px + 1, -(y + 15.5), pz - 1, { lit, k: .8, alto: 12 }); }); } }
    { const [x, z] = P.PIPA, f = { noHat: true, happy: t > S.todos - .2, wide: win(t, S.haba, S.pagar) || win(t, S.vela + 1.3, TV + .4) }, y = fiesta ? Math.max(0, Math.sin((t - S.feliz) * 8)) * 6 * (1 - seg(t, S.vela, S.vela + .6)) : 0;
      const mantaG = typeof corMantaRR === 'function';   /* la misma mantita de «La corona» si existe; si no, la capa de aquí, por detrás */
      if (!mantaG) put_(z + .4, () => artMantaRR('pipa', f, x, y, z, {}));
      vecTP(put_, t, 'pipa', f, x, z, { flip: false, y, after: () => { if (mantaG) corMantaRR('pipa', f, x, y, z); finCoronaRR('pipa', f, x, y, z, { ladeada: true }); } }); }
    { const [x, z] = P.TEO, f = { happy: t > S.lasdos }, sube = sm(seg(t, S.vela + .2, S.vela + .9)), pil = [x + 44, 36 + 30 * sube, z - 8]; vecTP(put_, t, 'teo', f, x, z, { flip: false });
      if (sube > .02 && typeof pilotoOC === 'function') put_(pil[2], () => pilotoOC(t, pil[0], -pil[1], pil[2], { k: sube, ojos: true, happy: t > TV, blink: blinkAt(t, 12) }));
      put_(P.PLATO[2] - 2, () => artChispaRR([pil[0], pil[1] + 4, pil[2]], [P.PLATO[0] + 1, P.PLATO[1] + 30, P.PLATO[2] - 1], seg(t, TV - .55, TV))); }
    /* Severino da fe; Lina y Próspero; el pueblo detrás */
    vecTP(put_, t, 'severino', { card: win(t, S.fe - .2, S.elano), happy: t > S.fe }, ...P.SEV, { flip: true });
    vecTP(put_, t, 'lina', { happy: t > S.vuelven }, ...P.LINA, { flip: true, y: fiesta ? Math.max(0, Math.sin(t * 7 + 1)) * 6 : 0 });
    vecTP(put_, t, 'prospero', { sash: true, happy: t > S.tic }, ...P.PROS, { flip: true, y: fiesta ? Math.max(0, Math.sin(t * 7.4)) * 5 : 0 });
    finGenteRR(put_, t, P.GENTE, { bote: fiesta, f: { happy: t > S.vuelven } });
    vecTP(put_, t, 'lola', { happy: true, phones: true }, ...P.LOLA, { flip: false, after: () => { if (typeof radioTP === 'function') radioTP(t, P.LOLA[0] + 50, 0, P.LOLA[1] - 2, 1.3, 1); } });
  }, fx: () => artLuzRR(1) });
  /* la porcelana no se apaga con la noche: el Rey (y su dedal) se repasan por encima del velo, para que se le vea la cara */
  if (reyF && ELENCO.rey) { pxDraw('rey', reyF, RX, PY, RZ, { a: .66, flip: win(t, S.haba, S.elano) }); if (dedalP && du >= 1) artDedalRR(dedalP[0], dedalP[1], dedalP[2], 1.3, { lleno: lleno * (1 - .6 * bebido) }); }
  if (lit > 0 && t < S.conde && typeof confeti === 'function') confeti(t, TV, { n: 46, spread: 1.2 });
  if (win(t, S.tic, S.feliz)) ono('TIC', t, S.tic + .9, 150, 1700, 1790, '#fff2c8', .9);
  postFx(t, { tone: [255, 240, 218], vig: .55 }); fadeTo('#000', Math.max(corteFinRR(t, S.tic), corteFinRR(t, S.feliz)) * .7); fadesFinRR(t, S, 1.0, .7); }
/* =====================================================================
   SIETE DE ENERO · la plaza, por fin. SILLA LIBRE.
   ===================================================================== */
const EPIP_RR = { SILLA: [196, 780], PLACA: [124, 0, 764], PROS: [360, 700], TITO: [16, 660], CONDE: [-300, 930], LINA: [600, 540], RAM: [730, 580], ROSA: [860, 560], NINOS: ['pipa', 'bruno', 'fermin', 'patitoKF'],
  GENTE: [['severino', -900, 540], ['hortensia', -420, 500], ['teo', -700, 440], ['valeria', -830, 470], ['tarifa', -620, 872], ['clemencia', 1350, 720], ['botones', 1420, 830], ['capitan', -1020, 730]], BEIGE: [-1180, 900] };
/* la placa de latón en su pie, junto a la silla (placaSillaRR si existe; si no, una propia) */
function epiPlacaRR(x, y, z, k = 1) { if (z - CAM.z < 20) return; if (typeof placaSillaRR === 'function') return placaSillaRR(x, 58 * k + y, z, k, { pie: true }); const s = PS(z) * k, b = PJ(x, 0, z), a = PJ(x, -58 * k, z); ctx.save();
  ctx.strokeStyle = 'rgb(60,44,30)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(a[0], a[1]); ctx.stroke(); ctx.fillStyle = 'rgb(50,36,26)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 9 * s, 2.6 * s, 0, 0, TAU); ctx.fill();
  ctx.translate(a[0], a[1]); ctx.fillStyle = 'rgb(120,86,36)'; ctx.fillRect(-26 * s, -19 * s, 52 * s, 30 * s); ctx.fillStyle = 'rgb(216,176,86)'; ctx.fillRect(-24 * s, -17 * s, 48 * s, 26 * s); ctx.fillStyle = 'rgba(255,240,190,.5)'; ctx.fillRect(-24 * s, -17 * s, 48 * s, 3 * s);
  ctx.fillStyle = 'rgb(58,38,18)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(3, 9.5 * s)}px "Cinzel", serif`; ctx.fillText('SILLA LIBRE', 0, -7 * s); ctx.font = `${Math.max(2, 4.6 * s)}px "Cinzel", serif`; ctx.fillText('de quien esté cansado', 0, 3 * s);
  ctx.fillStyle = 'rgb(120,86,36)'; for (const [dx, dy] of [[-21, -14], [21, -14], [-21, 6], [21, 6]]) { ctx.beginPath(); ctx.arc(dx * s, dy * s, 1 * s, 0, TAU); ctx.fill(); } ctx.restore(); }
/* el punto de Doña Paz: dos agujas que se cruzan y una bufanda rosa a medio hacer que cuelga (en px, sobre el sprite sentado) */
function epiPuntoRR(x, y, z, t, rey) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z), w = Math.sin(t * 6) * .16; ctx.save();
  /* la tira que ya está tejida baja hasta el cuello del Rey: es su bufanda */
  if (rey) { const q = PJ(rey[0], -rey[1], rey[2]); ctx.strokeStyle = 'rgb(240,136,176)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0] + 4 * s, p[1] + 12 * s); ctx.quadraticCurveTo(p[0] + 8 * s, q[1] + 7 * s, q[0], q[1]); ctx.stroke(); }
  ctx.translate(p[0], p[1]); ctx.fillStyle = 'rgb(240,136,176)'; ctx.fillRect(-8 * s, 0, 16 * s, 12 * s); ctx.fillStyle = 'rgb(214,100,146)'; for (let i = 0; i < 3; i++) ctx.fillRect(-8 * s, (2 + i * 3.6) * s, 16 * s, 1 * s);
  ctx.strokeStyle = 'rgb(226,228,236)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.lineCap = 'round'; for (const sg of [-1, 1]) { ctx.save(); ctx.rotate(sg * (.72 + w * sg)); ctx.beginPath(); ctx.moveTo(0, 5 * s); ctx.lineTo(0, -12 * s); ctx.stroke(); ctx.fillStyle = 'rgb(226,228,236)'; ctx.beginPath(); ctx.arc(0, -12 * s, 1.4 * s, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore(); }
/* la fregona de un becario: el palo desde la mano y el mocho que frota la raya en el suelo */
function epiFregonaRR(x, z, t, i) { if (z - CAM.z < 15) return; const fr = Math.sin(t * 5 + i * 2) * 16, a = PJ(x + 14, -52, z - 2), b = PJ(x + 46 + fr, -2, z - 6), s = PS(z); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(150,116,70)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(226,226,220)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 13 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(180,200,220,.5)'; ctx.beginPath(); ctx.ellipse(b[0] - fr * .4 * s, b[1] + 1 * s, 24 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* el sombrero de Ramiro, suelto (las filas de arriba de su sprite), girado sobre la coronilla: Rosa se lo endereza */
function epiSombreroRR(f, x, y, z, rot, o = {}) { if (z - CAM.z < 15) return; const c = elencoCanvas('ramiro', f), cell = pxCell('ramiro', z), [fx, fy] = pxFoot(x, y, z), cx = (c.foot ?? c.width / 2) + .5, sx = o.flip ? -1 : 1, FILAS = 7, top = fy - c.height * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx + sx * (10 - cx) * cell), Math.round(top + FILAS * cell)); ctx.rotate(rot); ctx.scale(sx, 1); ctx.drawImage(c, 0, 0, c.width, FILAS, Math.round(-10 * cell), -FILAS * cell, c.width * cell, FILAS * cell); ctx.restore(); T0(); }
function sceneEpilogoRR(t) { T_TP = t; SOL.on = 0; const S = RREPI, P = EPIP_RR, [SX, SZ] = P.SILLA, G = finSillaGeoRR(t, SX, SZ, { dir: 0 }), pazY = G.asiento[1];
  const rej = lerp(.325, .3, seg(t, S.A, S.END)), xf = -2400 + rej * 4800, ST = S.sombrero, acerca = sm(seg(t, ST, ST + .5)), endereza = sm(seg(t, ST + .6, ST + 1.0)), rot = lerp(-.42, 0, endereza), [RX, RZ] = P.RAM, rosaX = P.ROSA[0] - 34 * acerca * (1 - sm(seg(t, ST + 1.5, ST + 2.0)));
  const reyP = [SX + 17, pazY, SZ - 19];
  const wide = cEnc(60, 780, .62, -150, 110, -380, -250), sillaC = cEnc(100, 740, 2.4, -100, 50, 740 - 440, -110), sillaCU = cEnc(SX - 22, SZ, 5.6, -(pazY + 40), 60, SZ - 380, -(pazY + 58)), titoCU = cuTP('tito', ...P.TITO, 1.15, { d: 300, dx: 86 }),
    trioC = cEnc(730, 565, 4.1, -56, 70, 565 - 440, -84), ramCU = cuTP('ramiro', RX, RZ, 1.5, { d: 300 }), rosaCU = cuTP('rosa', ...P.ROSA, 1.5, { d: 320, dx: -70 }), duoC = cEnc(816, 570, 5.0, -56, 70, 570 - 400, -76);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.plaza + 1.6, wide]])], [S.plaza + 1.6, t2 => camKeys(t2, [[S.plaza + 1.6, push(sillaCU, .95)], [S.dequien, sillaCU]])], [S.dequien, titoCU], [S.cansado, sillaC], [S.quienmanda, trioC], [S.nadie, ramCU], [S.preocupa, rosaCU],
    [S.vuelves, duoC], [S.todoslos, t2 => camKeys(t2, [[S.todoslos, ramCU], [ST, push(ramCU, 1.07)]])], [ST, t2 => camKeys(t2, [[ST, duoC], [ST + 1.9, push(duoC, 1.06)]])], [ST + 1.9, t2 => camKeys(t2, [[ST + 1.9, push(wide, 1.12)], [S.END, wide]])]]));
  fill('#000');
  plazaRR(t, { dia: 'siete', hour: 10 - S.A / 3600, rejilla: rej, silla: null, items: put_ => {
    /* la silla junto a la fuente, con su placa; Doña Paz hace punto; el Rey, en el asiento a su lado, lleva puesta la bufanda que ella teje */
    const pf = { talk: hablaTP('paz', t), blink: blinkAt(t, 9), happy: true };
    finSillaRR(t, put_, SX, SZ, { dir: 0 }, pf);
    put_(SZ - 31, () => epiPuntoRR(SX - 3, pazY + 27, SZ - 24, t, [reyP[0] - 2, reyP[1] + 8.5, reyP[2]]));
    vecTP(put_, t, 'rey', { bufanda: true, happy: true }, reyP[0], reyP[2], { y: reyP[1], shadow: false, zs: SZ - 32 });
    put_(P.PLACA[2], () => epiPlacaRR(P.PLACA[0], P.PLACA[1], P.PLACA[2], 1.15));
    vecTP(put_, t, 'tito', { wide: win(t, S.dequien, S.cansado), happy: t > S.cansadoE }, ...P.TITO, { flip: false });
    vecTP(put_, t, 'prospero', { sash: true, happy: true }, ...P.PROS, { flip: true });
    vecTP(put_, t, 'conde', { happy: true, bares: 12, ph: Math.floor(t * 5) % 4 }, ...P.CONDE, { flip: false });
    /* Lina, Ramiro y Rosa */
    vecTP(put_, t, 'lina', { happy: t < S.quienmanda || t > S.vuelves }, ...P.LINA, { flip: false });
    { const f = ramTP(t, { blush: t > S.todoslos + .3 }), suelto = t < ST + 1.05, fh = { spy: true, feet: true }; vecTP(put_, t, 'ramiro', suelto ? { ...f, nohat: true } : f, RX, RZ, { flip: false, after: () => { if (suelto) epiSombreroRR(fh, RX, 0, RZ, rot, {}); if (t > ST + 1.0) corazonesTP(t, RX + 40, -70, RZ, ST + 1.0, .7); } }); }
    vecTP(put_, t, 'rosa', { happy: t > S.vuelves - .2, sad: win(t, S.preocupa, S.vuelves - .2) }, rosaX, P.ROSA[1], { flip: true });
    /* los niños juegan a las sillas: corren en corro alrededor de las sillitas */
    P.NINOS.forEach((id, i) => { const a = t * 1.5 + i * TAU / 4, x = PZRR.SILLITAS.x + Math.cos(a) * 110, z = PZRR.SILLITAS.z + Math.sin(a) * 86, y = Math.abs(Math.sin(t * 9 + i)) * 4, f = id === 'patitoKF' ? { eye: 'o' } : { happy: true, noHat: id === 'pipa', ...andarTP(t + i * .1, .18) };
      vecTP(put_, t, id, f, x, z, { flip: Math.sin(a) > 0, y, noMark: true, after: () => { if (id === 'pipa') finCoronaRR('pipa', f, x, y, z, { flip: Math.sin(a) > 0, ladeada: true }); } }); });
    /* tres becarios borran con fregona lo que queda de cuadrícula; Beige lo mira (eso lo hacía él, y lo hacía mal) */
    for (let i = 0; i < 3; i++) { const x = xf - 30 + (i % 2) * 44, z = 560 + i * 200; vecTP(put_, t, i === 1 && ELENCO.becarioA ? 'becarioA' : 'becario', {}, x, z, { flip: false, noMark: true, after: () => epiFregonaRR(x, z, t, i) }); }
    vecTP(put_, t, 'beige', { happy: true }, ...P.BEIGE, { flip: false });
    finGenteRR(put_, t, P.GENTE, { f: { happy: true }, cx: 176 });
  } });
  postFx(t, { tone: [255, 244, 224], vig: .4 }); fadesFinRR(t, S, .9, .8); }
/* =====================================================================
   LA JUNTA · la bóveda de Caudal. «Hacen falta cuatro». «...Yo sé jugar».
   ===================================================================== */
const JUNP_RR = { CATRES: [[170, 700], [400, 900], [630, 700]], CAUDAL: [-120, 770], BOMBILLA: [400, -236, 800],
  /* la partida: el catre del medio hace de mesa; las tres sombras, y Caudal sentado en una caja a la derecha */
  MESA: [520, 760], SOMBRAS: [[332, 770], [456, 912], [596, 912]], CAU2: [724, 768], CAJA: 36,
  /* dónde cae cada carta sobre el catre, por jugador (los tres de la Junta y Caudal) */
  MANOS: [[472, 792], [500, 808], [544, 808], [570, 790]], TURNO: { queda: 0, consilla: 1, solos: 2, quien: 0, mus: 1, tres: 2 } };
const JUNX_RR = { caras: [], dorso: null };
/* un naipe de la baraja española (40 × 62 px): el marco con sus pintas (los cortes de la raya de arriba dicen el palo: oros ninguno,
   copas uno, espadas dos, bastos tres), el índice en las esquinas y la figura del palo en el centro */
function junNaipeRR(palo, n) { const w = 40, h = 62, c = mk(w * 2, h * 2), g = c.getContext('2d'); g.scale(2, 2); g.fillStyle = 'rgb(248,244,230)'; g.beginPath(); g.roundRect(0, 0, w, h, 4); g.fill(); g.strokeStyle = 'rgb(60,50,40)'; g.lineWidth = 1; g.beginPath(); g.roundRect(.5, .5, w - 1, h - 1, 4); g.stroke();
  const col = ['rgb(214,160,40)', 'rgb(200,50,56)', 'rgb(50,96,170)', 'rgb(60,140,74)'][palo]; g.strokeStyle = col; g.lineWidth = 1.2; g.strokeRect(4.5, 4.5, w - 9, h - 9);
  g.fillStyle = 'rgb(248,244,230)'; for (let i = 0; i < palo; i++) { const x = w * (i + 1) / (palo + 1); g.fillRect(x - 2, 3, 4, 3); g.fillRect(x - 2, h - 6, 4, 3); }
  g.fillStyle = 'rgb(40,34,30)'; g.font = '700 9px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 10, 12); g.fillText(String(n), w - 10, h - 11);
  g.translate(w / 2, h / 2 + 1); g.fillStyle = col; g.strokeStyle = 'rgb(60,44,30)'; g.lineWidth = .8;
  if (palo === 0) { g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.fill(); g.stroke(); g.fillStyle = 'rgb(250,214,110)'; g.beginPath(); g.arc(0, 0, 7.5, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(0, 0, 3, 0, TAU); g.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.fillRect(Math.cos(a) * 5.4 - .7, Math.sin(a) * 5.4 - .7, 1.4, 1.4); } }
  else if (palo === 1) { g.beginPath(); g.moveTo(-10, -12); g.lineTo(10, -12); g.quadraticCurveTo(9, 2, 2, 3); g.lineTo(2, 9); g.lineTo(8, 12); g.lineTo(-8, 12); g.lineTo(-2, 9); g.lineTo(-2, 3); g.quadraticCurveTo(-9, 2, -10, -12); g.fill(); g.stroke(); g.fillStyle = 'rgb(250,214,110)'; g.fillRect(-9, -10, 18, 2.4); g.fillRect(-6, 10, 12, 1.6); }
  else if (palo === 2) { g.fillStyle = 'rgb(150,176,214)'; g.beginPath(); g.moveTo(0, -17); g.lineTo(3, -12); g.lineTo(2.4, 7); g.lineTo(-2.4, 7); g.lineTo(-3, -12); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgb(214,160,40)'; g.fillRect(-8, 7, 16, 2.6); g.strokeRect(-8, 7, 16, 2.6); g.fillStyle = col; g.fillRect(-1.8, 9.6, 3.6, 6); g.beginPath(); g.arc(0, 16.5, 2.4, 0, TAU); g.fill(); }
  else { g.save(); g.rotate(.2); g.beginPath(); g.moveTo(-3, 16); g.lineTo(-5.5, -12); g.quadraticCurveTo(0, -19, 5.5, -12); g.lineTo(3, 16); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgb(120,84,44)'; for (const [x, y] of [[-6, -8], [5.4, -4], [-5, 2], [4.6, 7]]) { g.beginPath(); g.arc(x, y, 1.8, 0, TAU); g.fill(); } g.fillStyle = 'rgb(140,200,120)'; g.beginPath(); g.ellipse(7, -13, 4, 1.8, -.6, 0, TAU); g.fill(); g.restore(); }
  return c; }
function junPaintRR() { JUNX_RR.caras = [junNaipeRR(0, 1), junNaipeRR(1, 12), junNaipeRR(2, 7), junNaipeRR(3, 3)];
  const w = 40, h = 62, c = mk(w * 2, h * 2), g = c.getContext('2d'); g.scale(2, 2); g.fillStyle = 'rgb(248,244,230)'; g.beginPath(); g.roundRect(0, 0, w, h, 4); g.fill(); g.fillStyle = 'rgb(40,84,66)'; g.beginPath(); g.roundRect(3, 3, w - 6, h - 6, 2.5); g.fill();
  g.strokeStyle = 'rgb(214,176,86)'; g.lineWidth = .9; g.save(); g.beginPath(); g.rect(4, 4, w - 8, h - 8); g.clip(); for (let i = -70; i < 80; i += 7) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 62, 62); g.moveTo(i + 62, 0); g.lineTo(i, 62); g.stroke(); } g.restore(); g.strokeStyle = 'rgb(214,176,86)'; g.strokeRect(5.5, 5.5, w - 11, h - 11); JUNX_RR.dorso = c; }
LOAD_MO.push(['Barajando en la bóveda…', junPaintRR]);
/* un naipe en el mundo: (x, altura, z), k = centímetros de ancho, rot en pantalla, cara ≥ 0 (qué cara) o −1 (el dorso),
   sx = −1…1 (el giro sobre su eje: se estrecha al volverse), plano = 0…1 (tumbado sobre la mesa: se achata) */
function junCartaRR(x, y, z, k, rot, cara, sx = 1, plano = 0) { if (z - CAM.z < 15 || !JUNX_RR.dorso) return; const p = PJ(x, -y, z), s = PS(z) * k / 40, c = cara >= 0 ? JUNX_RR.caras[cara % 4] : JUNX_RR.dorso; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, 1 - .62 * plano); ctx.rotate(rot); ctx.scale(Math.max(.06, Math.abs(sx)) * s, s); ctx.drawImage(c, -20, -31, 40, 62); ctx.restore(); }
/* la caja de madera en la que se sienta Caudal */
function junCajaRR(x, z, h) { const m = [142, 104, 64], d = [108, 78, 46]; box3({ x0: x - 40, x1: x + 40, y0: -h, y1: 0, z0: z - 26, z1: z + 30 }, { front: m, top: [168, 128, 82], left: d, right: d });
  const a = PJ(x - 40, -h, z - 26), b = PJ(x + 40, 0, z - 26), s = PS(z - 26); ctx.strokeStyle = 'rgba(70,46,24,.7)'; ctx.lineWidth = Math.max(1, 1.6 * s); for (const u of [.33, .66]) { const yy = lerp(a[1], b[1], u); ctx.beginPath(); ctx.moveTo(a[0], yy); ctx.lineTo(b[0], yy); ctx.stroke(); }
  ctx.fillStyle = 'rgba(60,40,22,.75)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CUSTODIA', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
/* la bombilla que cuelga sobre los catres */
function junBombillaRR(put_, B, k = 1) { put_(B[2], () => { epLine([B[0], BV.CE, B[2]], B, 1.5, 'rgb(40,36,34)'); const p = PJ(...B), s = PS(B[2]); ctx.fillStyle = 'rgb(255,236,190)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 4 * s, 5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 520 * s / Math.max(1, CAM.zoom * .6), '255,196,130', .34 * k); LGF(p[0], p[1] + 4 * s, 16 * s, '255,240,200', .5 * k); }); }
/* qué sombra habla (0, 1, 2) según las marcas de la escena */
function junTurnoRR(t, S) { for (const k in JUNP_RR.TURNO) if (t >= S[k] - .1 && t < S[k + 'E'] + .2) return JUNP_RR.TURNO[k]; return -1; }
/* las dieciséis cartas del reparto: [t de salida, jugador, cuál de sus cuatro] (una cada 0,17 s, en corro) */
const junRepartoRR = S => Array.from({ length: 16 }, (_, i) => [S.cartas + .4 + i * .15, i % 4, i >> 2]);
function sceneJuntaRR(t) { T_TP = t; SOL.on = 0; const S = RRJUN, P = JUNP_RR, mus = t >= S.cartas, turno = junTurnoRR(t, S), [KX, KZ] = P.CAUDAL;
  const abre = seg(t, S.yose + 1.35, S.yose + 1.6), saca = sm(seg(t, S.yose + 1.6, S.yose + 2.1)), abanico = sm(seg(t, S.yose + 2.0, S.yose + 2.5));
  const wide = cEnc(300, 800, 1.45, -110, 70, 130, -170), sombra = i => cEnc(P.CATRES[i][0], P.CATRES[i][1], 2.5, -112, 30, P.CATRES[i][1] - 400, -128), caudalC = cEnc(KX + 34, KZ, 4.6, -50, 40, KZ - 400, -62),
    musC = cEnc(528, 800, 2.75, -62, 70, 800 - 470, -330);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .93)], [S.queda, wide]])], [S.queda, sombra(0)], [S.consilla, sombra(1)], [S.solos, t2 => camKeys(t2, [[S.solos, sombra(2)], [S.quien, push(sombra(2), 1.06)]])], [S.quien, t2 => camKeys(t2, [[S.quien, wide], [S.mus, push(wide, 1.07)]])],
    [S.mus, sombra(1)], [S.tres, sombra(2)], [S.yose - .15, t2 => camKeys(t2, [[S.yose - .15, caudalC], [S.cartas, push(caudalC, 1.07)]])], [S.cartas, t2 => camKeys(t2, [[S.cartas, musC], [S.END, push(musC, 1.06)]])]]));
  fill('#000');
  drawGaleria(t, { statue: false, clock: '10:20', items: put_ => {
    if (!mus) { /* los tres catres, cada sombra en el suyo; Caudal, de guardia a la izquierda */
      P.CATRES.forEach(([x, z], i) => { put_(z + 40, () => catreBovCB(x, z, i)); actor(put_, 'junta', { talk: hablaTP('junta', t) && turno === i }, x, 40, z, { shadow: false, flip: i === 2, noMark: turno !== i, zs: z - 6 }); });
      junBombillaRR(put_, P.BOMBILLA, 1);
      const cf = { talk: hablaTP('caudal', t), blink: blinkAt(t, 21), wide: win(t, S.tres, S.yose), happy: t > S.yose + 1.2, spin: t > S.yose ? Math.floor((t - S.yose) * 5) : 0, open: abre > .5 ? 1 : 0, shine: t > S.yose + 1.6 };
      vecTP(put_, t, 'caudal', cf, KX, KZ, { flip: false });
      /* la baraja sale de su propia puerta: sube el mazo y se abre en abanico con los cuatro palos */
      if (saca > 0) put_(KZ - 6, () => { const bx = KX + 30 + 34 * saca, by = 22 + 34 * saca; for (let i = 0; i < 4; i++) { const u = (i - 1.5) * abanico; junCartaRR(bx + u * 13, by + 9 - Math.abs(u) * 2.8, KZ - 6 - i * .1, 18, u * .3, i, 1, 0); } }); }
    else { /* la partida: el catre de mesa, cuatro alrededor, y las cartas que vuelan de la mano de Caudal a cada sitio */
      const [MX, MZ] = P.MESA, [CX2, CZ2] = P.CAU2, R = junRepartoRR(S), fin = S.cartas + .4 + 15 * .15 + .46;
      put_(1200, () => { catreBovCB(250, 1130, 0); catreBovCB(790, 1130, 2); });
      put_(MZ + 71, () => catreBovCB(MX, MZ, 1));
      P.SOMBRAS.forEach(([x, z], i) => actor(put_, 'junta', {}, x, 0, z, { shadow: true, flip: i === 2, noMark: true }));
      put_(CZ2 + 31, () => junCajaRR(CX2, CZ2, P.CAJA));
      vecTP(put_, t, 'caudal', { happy: true, blink: blinkAt(t, 21), spin: Math.floor(t * 6) }, CX2, CZ2, { y: P.CAJA, flip: true, shadow: false });
      junBombillaRR(put_, [MX, -250, MZ + 30], 1.1);
      /* el mazo en la mano de Caudal, que mengua, y las cartas ya repartidas (boca abajo, en abanico) y en el aire (girando: se ve la cara) */
      const mano = [CX2 - 44, P.CAJA + 40, CZ2 - 8], quedan = R.filter(([t0]) => t < t0).length;
      if (quedan) put_(mano[2], () => { for (let i = 0; i < Math.min(4, quedan); i++) junCartaRR(mano[0] - i * .8, mano[1] + i * .9, mano[2], 13, -.25, -1); });
      put_(MZ - 23, () => { for (const [t0, j, n] of R) { const u = (t - t0) / .42; if (u < 0) continue; const [hx, hz] = P.MANOS[j], dst = [hx + (n - 1.5) * 7 * (j === 1 || j === 2 ? 1 : .6), 42, hz - n * 1.5];
        if (u >= 1) junCartaRR(dst[0], dst[1], dst[2], 13, (n - 1.5) * .22 + (j - 1.5) * .3, -1, 1, 1);
        else { const v = sm(u), x = lerp(mano[0], dst[0], v), y = lerp(mano[1], dst[1], v) + Math.sin(v * PI) * 34, z = lerp(mano[2], dst[2], v), sp = Math.cos(u * PI * 3); junCartaRR(x, y, z, 14, u * 5 + j, sp > 0 ? -1 : (j + n) % 4, sp, v * v * .9); } } });
      if (t > fin) put_(MZ - 24, () => ono('¡MUS!', t, fin, MX, 170, MZ - 24, '#ffe6a0', 1.6)); }
  } });
  /* la media luz va en el tono del postFx (un relleno en multiply a pantalla completa menos que con tint) */
  postFx(t, { tone: mus ? [176, 164, 150] : [146, 142, 166], vig: .8 }); fadeTo('#000', corteFinRR(t, S.cartas, .22)); fadesFinRR(t, S, 1.0, .5); }
/* =====================================================================
   EL CARTEL · la regla; la Torre Sinergia, que se apaga planta a planta. EN REJILLA NO MANDA NADIE.
   ===================================================================== */
const CARX_RR = { fondo: null, W: 1600, H: 900, TX: .7, TW: .2, TOP: .11, PISOS: 30, VENT: 11 };
/* el fondo (una vez, en la carga): el cielo de Rejilla, las torres de atrás con sus pocas ventanas frías, la bruma y el cuerpo oscuro
   de la Torre Sinergia (sus luces se pintan en vivo, para poder apagarlas) */
function carPaintRR() { const X = CARX_RR, w = X.W, h = X.H, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(3007);
  const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, 'rgb(10,12,22)'); sk.addColorStop(.6, 'rgb(26,30,46)'); sk.addColorStop(1, 'rgb(52,56,76)'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(230,236,255,${.15 + r() * .5})`; g.fillRect(r() * w, r() * h * .5, 1.4, 1.4); }
  for (let capa = 0; capa < 3; capa++) { const base = [[30, 34, 50], [24, 27, 40], [17, 19, 30]][capa]; let x = -40 - r() * 60;
    while (x < w + 40) { const bw = 70 + r() * 90 + capa * 20, bh = h * (.22 + r() * .34 + capa * .05), y0 = h - bh; g.fillStyle = `rgb(${base})`; g.fillRect(x, y0, bw, bh); g.fillStyle = `rgba(0,0,0,.25)`; g.fillRect(x + bw * .86, y0, bw * .14, bh);
      const cw = 9 + capa * 2, ch = 12 + capa * 3; for (let yy = y0 + 10; yy < h - 10; yy += ch) for (let xx = x + 6; xx < x + bw - cw; xx += cw) { if (r() < .07 + capa * .02) { g.fillStyle = `rgba(206,222,246,${.35 + r() * .45})`; g.fillRect(xx, yy, cw - 4, ch - 6); } }
      if (r() < .4) { g.fillStyle = `rgb(${base})`; g.fillRect(x + bw / 2 - 1.5, y0 - 26 - r() * 30, 3, 60); }
      x += bw + 6 + r() * 30; }
    g.fillStyle = `rgba(70,78,104,${.2 - capa * .05})`; g.fillRect(0, 0, w, h); }
  /* la Torre Sinergia: más alta que todas, escalonada arriba, con su antena */
  const tx = w * X.TX, tw = h * X.TW, top = h * X.TOP; g.fillStyle = 'rgb(12,13,20)'; g.fillRect(tx - tw / 2, top, tw, h - top); g.fillRect(tx - tw * .36, top - h * .035, tw * .72, h * .04); g.fillRect(tx - tw * .2, top - h * .06, tw * .4, h * .03); g.fillRect(tx - 2, top - h * .1, 4, h * .05);
  g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(tx - tw / 2, top, 3, h - top); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(tx + tw * .38, top, tw * .12, h - top);
  const gr = g.createLinearGradient(0, h * .8, 0, h); gr.addColorStop(0, 'rgba(60,66,90,0)'); gr.addColorStop(1, 'rgba(60,66,90,.55)'); g.fillStyle = gr; g.fillRect(0, h * .8, w, h * .2); X.fondo = c; }
LOAD_MO.push(['Apagando la Torre Sinergia…', carPaintRR]);
/* la torre en vivo: las ventanas de cada planta, que se apagan de arriba abajo (cada planta parpadea un instante y se va), el rótulo
   de la azotea (lo primero que se apaga) y la baliza roja de la antena, que es lo único que queda */
function carTorreRR(a, t0, dt) { const X = CARX_RR, sx = W / X.W, sy = H / X.H, tx = W * X.TX, tw = H * X.TW, top = H * X.TOP, ph = (H * .94 - top) / X.PISOS, vw = tw * .86 / X.VENT; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (X.fondo) ctx.drawImage(X.fondo, 0, 0, W, H); else { ctx.fillStyle = 'rgb(14,16,28)'; ctx.fillRect(0, 0, W, H); }
  const viva = (a2, T) => a2 < T ? 1 : a2 < T + .16 ? (Math.sin((a2 - T) * 90) > 0 ? .55 : 0) : 0; let enc = 0;
  /* el rótulo de la azotea */ { const k = viva(a, t0 - .7); if (k > 0) { ctx.globalAlpha = k; ctx.fillStyle = 'rgb(214,228,255)'; ctx.font = `${H * .042}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA', tx, top + H * .028); ctx.globalAlpha = 1; } }
  for (let p = 0; p < X.PISOS; p++) { const k = viva(a, t0 + p * dt); if (k <= 0) continue; enc++; const y = top + H * .06 + p * ph + ph * .2;
    for (let v = 0; v < X.VENT; v++) { const hh = hsh(p * 13 + v, 5); if (hh > .8) continue; ctx.fillStyle = `rgba(${hh < .12 ? '255,226,170' : '204,222,250'},${k * (.55 + hh * .5)})`; ctx.fillRect(Math.round(tx - tw * .43 + v * vw), Math.round(y), Math.max(1, Math.round(vw * .68)), Math.max(1, Math.round(ph * .56))); } }
  if (enc) { const g = ctx.createRadialGradient(tx, H * .55, 0, tx, H * .55, H * .6); g.addColorStop(0, `rgba(150,176,230,${.13 * enc / X.PISOS})`); g.addColorStop(1, 'rgba(150,176,230,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  /* la baliza */ if ((a % 1.6) < .8) { const bx = tx, by = top - H * .1; ctx.fillStyle = 'rgb(255,70,60)'; ctx.beginPath(); ctx.arc(bx, by, H * .0045, 0, TAU); ctx.fill(); const g = ctx.createRadialGradient(bx, by, 0, bx, by, H * .04); g.addColorStop(0, 'rgba(255,60,50,.5)'); g.addColorStop(1, 'rgba(255,60,50,0)'); ctx.fillStyle = g; ctx.fillRect(bx - H * .04, by - H * .04, H * .08, H * .08); }
  ctx.restore(); T0(); return enc; }
/* la regla del episodio, sobre negro, con azúcar perlado cayendo despacio y el haba debajo */
function carReglaRR(a, al) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al;
  for (let i = 0; i < 70; i++) { const u = ((a * (.018 + hsh(i, 1) * .03) + hsh(i, 2)) % 1), x = W * hsh(i, 3) + Math.sin(a * .6 + i) * 8 * k, y = H * (u * 1.1 - .05), r = (1.6 + hsh(i, 4) * 3.4) * k; ctx.fillStyle = `rgba(255,250,240,${(.1 + hsh(i, 5) * .28) * al})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(255,232,180)'; ctx.font = `italic ${112 * k}px "Playfair Display", serif`; ctx.globalAlpha = al * clamp((a - .5) / .9); ctx.fillText('Lo bueno no es que dure.', W / 2, H * .36);
  ctx.font = `700 ${150 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(255,214,120)'; ctx.globalAlpha = al * clamp((a - 2.0) / .9); ctx.fillText('Es que vuelva.', W / 2, H * .55);
  const ah = al * clamp((a - 2.9) / .8); if (ah > 0 && typeof habaPantRR === 'function') { ctx.globalAlpha = 1; habaPantRR(W / 2, H * .76, H * .04, -.3, ah); }
  ctx.restore(); T0(); }
function sceneCartelRR(t) { T_TP = t; SOL.on = 0; const S = RRCAR, a = t - S.A, k = insK(), T1 = 5.2, T0f = 6.5, DT = .135; fill('#07070b'); camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 });
  if (a < T1 + .7) carReglaRR(a, 1 - clamp((a - T1 + .5) / .7));
  if (a > T1) { const al = clamp((a - T1) / .9); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; ctx.restore(); if (al < 1) { carTorreRR(a, T0f, DT); fadeTo('#07070b', 1 - al); } else carTorreRR(a, T0f, DT);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; const x0 = W * .075;
    /* el rótulo entra línea a línea mientras la torre se apaga */
    [['EN REJILLA', 7.3, 'rgb(214,226,250)'], ['NO MANDA', 7.9, 'rgb(214,226,250)'], ['NADIE', 8.5, 'rgb(255,214,120)']].forEach(([s, t0, col], i) => { const u = clamp((a - t0) / .5); if (u <= 0) return; ctx.globalAlpha = u; ctx.fillStyle = col; ctx.font = `${(i === 2 ? 200 : 132) * k}px "Bebas Neue", sans-serif`; ctx.fillText(s, x0 - (1 - sm(u)) * 20 * k, H * (.3 + i * .135 + (i === 2 ? .05 : 0))); });
    { const u = clamp((a - 10.9) / .8); if (u > 0) { ctx.globalAlpha = u; ctx.fillStyle = 'rgb(236,236,244)'; ctx.font = `${72 * k}px "Bebas Neue", sans-serif`; ctx.fillText('RAMIRO LAGOS VOLVERÁ', x0, H * .83); ctx.fillStyle = 'rgb(160,164,186)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ROSCÓN ROYALE · ALMAGRE STUDIOS', x0, H * .89); } }
    ctx.restore(); T0(); }
  if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
