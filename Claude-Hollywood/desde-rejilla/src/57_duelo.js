/* =====================================================================
   DESDE REJILLA CON AMOR · EL DUELO EN EL TEJADO (Ramiro contra su Copia)
   Madame Dúplex imprime una copia de ataque. Pelean en espejo (cada golpe, el mismo golpe) hasta que Ramiro
   salta a un charco de la lluvia de anoche: la copia lo imita y el agua le corre la tinta. Luego imprime tres;
   Lina abre el depósito del agua y Ramiro remata la última a aletazos desde su charco.
   Los charcos reflejan a quien tienen cerca (el cielo del amanecer, recortado a cada charco).
   ===================================================================== */
const DUE = { A: 350.0, PRINT: [350.2, 352.2], WALK: [353.0, 355.0], HITS: [355.6, 357.2, 358.8], HOP: [363.6, 365.0], MELT: [366.0, 368.6],
  PRINT3: [375.0, 376.8], MARCH: 377.0, LINA: [377.0, 378.8], WHEEL: [379.2, 381.6], JET: [379.6, 381.4], JHIT: [380.2, 380.9], SLAP: 381.6,
  BACK: [382.8, 384.8], FIVE: 385.0, HOME: [387.0, 388.6], END: 390.0 };
const DUE_R = [-740, 770], DUE_C = [-520, 770], DUE_IN = [-60, 720], DUE_LT = [-640, 990];
/* los charcos (x, z, rx, rz): dos en la zona del duelo, uno donde aterriza cada pato */
const CHARCOS_TJ = [[-740, 650, 62, 28], [-520, 650, 62, 28], [-120, 990, 80, 30], [380, 600, 76, 28], [-300, 1180, 96, 32], [-180, 560, 54, 22]];
const TANQUE_TJ = { x: -720, z: 1060 };
const DUE_COP = [{ s: [-60, 700], z1: 600, v: 130, t0: 377.0 }, { s: [0, 660], z1: 640, v: 90, t0: 377.2 }, { s: [60, 730], z1: 720, v: 90, t0: 377.4 }];
/* reflejo de un sprite ya hecho (filas invertidas y onduladas), en px de pantalla; c = lienzo, cell = tamaño de la celda */
function reflejoPx(c, cell, fx, fy, t, o = {}) {
  cell = Math.max(1, Math.round(cell)); const sx = o.flip ? -1 : 1, cx = (c.foot ?? c.width / 2) + .5, sq = o.sq || 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? .5;
  for (let r = 0; r < c.height; r++) { const off = Math.round(Math.sin(t * 3.4 + r * .9) * (o.amp ?? .5)) * cell, dy = fy + (c.height - 1 - r) * cell * sq + (o.up ?? 0);
    ctx.save(); ctx.translate(Math.round(fx - cx * cell * sx) + off, Math.round(dy)); ctx.scale(sx, 1); ctx.drawImage(c, 0, r, c.width, 1, 0, 0, c.width * cell, Math.ceil(cell * sq)); ctx.restore(); }
  ctx.restore(); T0();
}
/* un charco: el cielo del amanecer, los reflejos de quien está cerca, el borde mojado y las ondas (rip = [t0, ...]) */
function charcoTJ(t, P, dw, refl, rip = []) {
  const [x, z, rx, rz] = P, pts = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * TAU, w = 1 + .12 * Math.sin(a * 3 + x) + .08 * Math.sin(a * 5 + z); return [x + Math.cos(a) * rx * w, -.4, z + Math.sin(a) * rz * w]; }), Q = poly3(pts);
  if (!Q) return; const a = PJ(x, -.4, z - rz), b = PJ(x, -.4, z + rz);
  ctx.save(); const g = ctx.createLinearGradient(0, b[1], 0, a[1]); g.addColorStop(0, cssc(mixc([40, 46, 84], [120, 150, 210], dw))); g.addColorStop(1, cssc(mixc([70, 60, 96], [250, 196, 170], dw))); ctx.fillStyle = g; ctx.fill(Q);
  ctx.clip(Q);
  for (const r of refl) { if (Math.abs(r.x - x) > rx + 40 || r.z - z < -10 || r.z - z > 220) continue; const [fx, fy] = pxFoot(r.x, 0, r.z), up = Math.round((r.y || 0) * PS(r.z) * U); reflejoPx(r.c, r.cell, fx, fy + up, t, { flip: r.flip, a: (r.a ?? 1) * .55, sq: r.sq }); }
  ctx.restore(); T0();
  /* el brillo del cielo y el borde mojado */
  ctx.save(); ctx.strokeStyle = `rgba(255,236,210,${.25 + .25 * dw})`; ctx.lineWidth = Math.max(1, 1.6 * PS(z)); for (let k = 0; k < 2; k++) { const p = PJ(x - rx * (.5 - k * .3), -.5, z - rz * (.2 - k * .3)), w = rx * (.3 - k * .1) * PS(z); ctx.beginPath(); ctx.moveTo(p[0] - w, p[1]); ctx.lineTo(p[0] + w, p[1]); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(40,40,50,.35)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.stroke(Q);
  for (const r0 of rip) { const u = (t - r0) / 1.4; if (u < 0 || u > 1) continue; for (const k of [0, .3]) { const v = clamp(u - k); if (v <= 0) continue; const R = poly3(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU; return [x + Math.cos(a) * rx * v, -.5, z + Math.sin(a) * rz * v]; })); if (R) { ctx.strokeStyle = `rgba(240,248,255,${.6 * (1 - v)})`; ctx.lineWidth = Math.max(1, 1.4 * PS(z)); ctx.stroke(R); } } }
  ctx.restore();
}
/* salpicadura: gotas cuadradas que saltan del charco */
function salpicaTJ(t, t0, x, z, k = 1) { const age = t - t0; if (age < 0 || age > 1.2) return; const [fx, fy] = pxFoot(x, 0, z); pxBurst(fx, fy, pxCell('ramiro', z), age, Math.round(22 * k), Math.round(x + z), [[210, 230, 250], [255, 255, 255], [150, 190, 230]], 16 * k, 26 * k, 1.1); }
/* la copia que se derrite (u 0…1): se aplasta, se aclara, gotea tinta gris al charco; al final, un folio mojado */
function copiaMoja(put_, t, f, x, y, z, u, o = {}) {
  if (u <= 0) return copiaActor(put_, f, x, y, z, o);
  put_(z - .3, () => {
    const P = poly3(Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU; return [x + Math.cos(a) * (8 + u * 22), -.6, z + Math.sin(a) * (4 + u * 9)]; })); if (P) { ctx.fillStyle = `rgba(70,70,78,${.45 * clamp(u * 2)})`; ctx.fill(P); }
    if (u >= 1) { folioSuelo(x, z); const Q = poly3([[x - 18, -.7, z - 10], [x + 6, -.7, z - 12], [x + 2, -.7, z + 6], [x - 16, -.7, z + 4]]); if (Q) { ctx.fillStyle = 'rgba(150,150,160,.35)'; ctx.fill(Q); } return; }
    const c = copiaCanvas(f, u), cell = pxCell('ramiro', z), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, { flip: o.flip, a: 1 - u * .35, sq: 1 - u * .62 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cw = Math.round(cell); for (let i = 0; i < 7; i++) { const dx = (hsh(i, 41) - .5) * 30 * cell, h0 = c.height * cell * (1 - u * .62) * (.2 + hsh(i, 42) * .6), len = (6 + hsh(i, 43) * 10) * cell * clamp(u * 1.6 - hsh(i, 44) * .4);
      ctx.fillStyle = `rgba(80,80,90,${.75 * (1 - u * .4)})`; ctx.fillRect(Math.round((fx + dx) / cw) * cw, Math.round(fy - h0), cw, Math.round(len)); }
    ctx.restore(); T0();
  });
}
/* el depósito del agua del tejado: cuba en patas, tubería, rueda de la llave y el caño de arriba */
function depositoTJ(t, open) { const { x, z } = TANQUE_TJ, s = PS(z);
  for (const [dx, dz] of [[-50, -30], [50, -30], [-50, 30], [50, 30]]) box3({ x0: x + dx - 5, x1: x + dx + 5, y0: -190, y1: 0, z0: z + dz - 5, z1: z + dz + 5 }, { front: [80, 82, 90], right: [60, 62, 70], left: [60, 62, 70] });
  box3({ x0: x - 70, x1: x + 70, y0: -320, y1: -190, z0: z - 44, z1: z + 44 }, { front: [150, 162, 172], top: [176, 188, 196], right: [116, 126, 136], left: [116, 126, 136] });
  for (const yy of [-300, -210]) { const a = PJ(x - 70, yy, z - 45), b = PJ(x + 70, yy, z - 45); ctx.strokeStyle = 'rgb(96,104,114)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  { const p = PJ(x, -255, z - 45); ctx.fillStyle = 'rgb(40,90,150)'; ctx.font = `700 ${Math.max(4, 22 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AGUA', p[0], p[1]); }
  /* la tubería que baja a la rueda y sube al caño */
  const pipe = [[x + 70, -210, z - 20], [x + 92, -210, z - 20], [x + 92, -70, z - 20], [x + 92, -340, z - 20], [x + 120, -350, z - 20]]; ctx.strokeStyle = 'rgb(110,116,124)'; ctx.lineWidth = Math.max(1.5, 8 * s); ctx.lineCap = 'round'; ctx.beginPath(); pipe.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.lineCap = 'butt';
  const w = PJ(x + 92, -70, z - 24), r = 16 * s, rot = open * 6; ctx.strokeStyle = 'rgb(210,50,56)'; ctx.lineWidth = Math.max(1.5, 4 * s); ctx.beginPath(); ctx.arc(w[0], w[1], r, 0, TAU); ctx.stroke(); for (let k = 0; k < 3; k++) { const a = rot + k * PI / 3; ctx.beginPath(); ctx.moveTo(w[0] - Math.cos(a) * r, w[1] - Math.sin(a) * r); ctx.lineTo(w[0] + Math.cos(a) * r, w[1] + Math.sin(a) * r); ctx.stroke(); }
}
/* el chorro: parábola del caño al blanco, con gotas que corren y salpicadura al llegar (k = fuerza 0…1) */
function chorroTJ(t, T, k) { if (k < .02) return; const N = [TANQUE_TJ.x + 124, 350, TANQUE_TJ.z - 20], pts = [];
  for (let i = 0; i <= 24; i++) { const s = i / 24; pts.push(PJ(lerp(N[0], T[0], s), -(lerp(N[1], T[1], s) + Math.sin(s * PI) * 160), lerp(N[2], T[2], s))); }
  const s0 = PS(N[2]), s1 = PS(T[2]); ctx.save(); ctx.lineCap = 'round';
  for (const [wd, col] of [[13, `rgba(150,196,236,${.55 * k})`], [6, `rgba(232,246,255,${.85 * k})`]]) { ctx.strokeStyle = col; for (let i = 0; i < 24; i++) { ctx.lineWidth = Math.max(1, wd * lerp(s0, s1, i / 24) * (.7 + .3 * k)); ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke(); } }
  ctx.fillStyle = `rgba(240,250,255,${.9 * k})`; for (let i = 0; i < 14; i++) { const s = ((t * 1.6 + i / 14) % 1), j = Math.floor(s * 24), p = pts[j], q = pts[j + 1] || p, d = lerp(s0, s1, s) * 4; ctx.fillRect(p[0] + (q[0] - p[0]) * (s * 24 - j) - d / 2 + (hsh(i, 9) - .5) * 10 * d, p[1] + (q[1] - p[1]) * (s * 24 - j) - d / 2, d, d); }
  ctx.restore(); salpicaTJ(t, t - (t % .4), T[0], T[2], .6);
}
/* dónde está cada copia de las tres y cuándo la moja el agua (o el ala de Ramiro) */
function copia3(t, i) { const C = DUE_COP[i], hit = i === 0 ? DUE.SLAP : DUE.JHIT[i - 1], tm = Math.min(t, hit), m = Math.max(0, tm - C.t0), x = C.s[0] - C.v * m, z = lerp(C.s[1], C.z1, clamp(m / 4));
  return { x, z, born: seg(t, DUE.PRINT3[0] + i * .6, DUE.PRINT3[0] + i * .6 + .8), melt: seg(t, hit, hit + 1.0), walk: t > C.t0 && t < hit }; }
/* lo que pasa en el duelo en el instante t: Ramiro, la copia, Lina, la cámara */
function dueloTJ(t) {
  const sp = { spy: true, feet: true, shades: true }, talkR = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  /* el baile en espejo: d = cuánto se acercan al centro; y = el salto del tercer golpe */
  let d = 0, y = 0, chop = false, kick = false;
  DUE.HITS.forEach((h, i) => { if (win(t, h - .45, h + .55)) { d = 86 * (t < h ? sm(seg(t, h - .45, h)) : 1 - sm(seg(t, h, h + .55))); if (i === 2) { y = hop(seg(t, h - .45, h + .55), 70); kick = true; } else chop = win(t, h - .2, h + .3); } });
  const wu = seg(t, ...DUE.WALK), hu = seg(t, ...DUE.HOP), inPud = t >= DUE.HOP[1];
  let rx, rz, ry = y, rf = { ...sp, angry: win(t, DUE.WALK[1], DUE.HOP[0]), chop, kick, ...(wu > 0 && wu < 1 ? { step: Math.floor(t * 8) % 2 } : {}) }, rflip = wu > 0 && wu < 1;
  if (t < DUE.WALK[0]) { rx = RAM_T[0]; rz = RAM_T[1]; }
  else if (t < DUE.HOP[0]) { rx = lerp(RAM_T[0], DUE_R[0], sm(wu)) + d; rz = lerp(RAM_T[1], DUE_R[1], sm(wu)); }
  else if (t < DUE.BACK[0]) { rx = DUE_R[0]; rz = lerp(DUE_R[1], CHARCOS_TJ[0][1], sm(hu)); ry = hop(hu, 60) - (inPud ? 2 : 0); if (inPud) rf = { ...sp, happy: true, quack: talkR(369.4, 370.0) || talkR(380.6, 381.2), chop: win(t, DUE.SLAP - .25, DUE.SLAP + .3) }; }
  else if (t < DUE.HOME[0]) { const u = seg(t, ...DUE.BACK); rx = lerp(CHARCOS_TJ[0][0], -480, sm(u)); rz = lerp(CHARCOS_TJ[0][1], 604, sm(u)); ry = hop(seg(t, DUE.FIVE - .3, DUE.FIVE + .3), 30); rf = { ...sp, ...(u > 0 && u < 1 ? { step: Math.floor(t * 8) % 2 } : {}), chop: win(t, DUE.FIVE - .15, DUE.FIVE + .4) }; }
  else { const u = seg(t, ...DUE.HOME); rx = lerp(-480, RAM_T[0], sm(u)); rz = lerp(604, RAM_T[1], sm(u)); rf = { ...sp, ...(u > 0 && u < 1 ? { step: Math.floor(t * 8) % 2 } : {}) }; }
  if (talkR(353.6, 355.0) || talkR(362.0, 363.0) || talkR(373.6, 374.4)) rf.quack = true;
  const R = { x: rx, y: Math.max(0, ry), z: rz, f: rf, flip: rflip && t < DUE.WALK[1] };
  /* la copia de ataque: nace junto a la Madame, camina a su puesto (espejo de Ramiro) y salta al otro charco */
  const born = seg(t, ...DUE.PRINT), melt = seg(t, ...DUE.MELT); let cx, cz, cy = y;
  if (t < DUE.WALK[0]) { cx = DUE_IN[0]; cz = DUE_IN[1]; } else if (t < DUE.HOP[0]) { cx = lerp(DUE_IN[0], DUE_C[0], sm(wu)) - d; cz = lerp(DUE_IN[1], DUE_C[1], sm(wu)); } else { cx = DUE_C[0]; cz = lerp(DUE_C[1], CHARCOS_TJ[1][1], sm(hu)); cy = t < DUE.HOP[1] ? hop(hu, 60) : 0; }
  const C = { x: cx, y: cy, z: cz, born, melt, f: { spy: true, feet: true, shades: true, angry: win(t, DUE.WALK[1], DUE.HOP[0]), chop, kick, wide: t > DUE.HOP[1] + .3, quack: win(t, 352.6, 353.2) || win(t, 365.6, 366.2), ...(wu > 0 && wu < 1 ? { step: Math.floor(t * 8) % 2 } : {}) }, flip: true };
  /* Lina: mira desde la consola, corre al depósito, abre la llave y vuelve para chocar el ala */
  let lx = LINA_TJ[0], lz = LINA_TJ[1], lf = { wide: win(t, 359.8, 363.0) || win(t, 365.0, 368.0), happy: win(t, 369.0, 371.0) || t > DUE.SLAP + .4, arms: win(t, ...DUE.WHEEL) || win(t, DUE.FIVE - .2, DUE.FIVE + .4) ? 'up' : undefined }, lflip = false;
  if (win(t, DUE.LINA[0], DUE.BACK[0])) { const u = seg(t, ...DUE.LINA); lx = lerp(LINA_TJ[0], DUE_LT[0], sm(u)); lz = lerp(LINA_TJ[1], DUE_LT[1], sm(u)); lflip = true; if (u < 1) Object.assign(lf, walk(t, .22)); }
  else if (t >= DUE.BACK[0]) { const u = seg(t, ...DUE.BACK); lx = lerp(DUE_LT[0], LINA_TJ[0], sm(u)); lz = lerp(DUE_LT[1], LINA_TJ[1], sm(u)); if (u < 1) Object.assign(lf, walk(t, .22)); }
  const L = { x: lx, z: lz, f: lf, flip: lflip, y: hop(seg(t, DUE.FIVE - .3, DUE.FIVE + .3), 20) };
  /* el chorro: del suelo a la copia 2, de la 2 a la 3 */
  const p1 = copia3(DUE.JHIT[0], 1), p2 = copia3(DUE.JHIT[1], 2), jt = t < DUE.JHIT[0] ? [lerp(-420, p1.x, sm(seg(t, DUE.JET[0], DUE.JHIT[0]))), 30, lerp(900, p1.z, sm(seg(t, DUE.JET[0], DUE.JHIT[0])))] : [lerp(p1.x, p2.x, sm(seg(t, DUE.JHIT[0], DUE.JHIT[1]))), 30, lerp(p1.z, p2.z, sm(seg(t, DUE.JHIT[0], DUE.JHIT[1])))];
  const J = { T: jt, k: clamp((t - DUE.JET[0]) / .2) * clamp((DUE.JET[1] - t) / .25) };
  return { R, C, L, J };
}
/* las cámaras del duelo (cEnc: x, z, escala, altura del centro, margen, z y altura de la cámara) */
function camDuelo(t) {
  const print = cEnc(-30, 720, 5.0, -50, 40, 420, -60), wide = cEnc(-420, 820, 2.1, -100, 40, 0, -120), duel = cEnc(-630, 760, 5.0, -34, 40, 330, -70), lina = cEnc(-420, 600, 5.0, -30, 40, 320, -50),
    ram = cEnc(-690, 700, 5.2, -30, 40, 360, -60), pud = cEnc(-630, 690, 4.4, -20, 40, 330, -150), dux = cEnc(DUX_T[0], DUX_T[1], 4.2, -60, 40, 380, -70), five = cEnc(-450, 600, 5.0, -35, 40, 330, -60), roof = cEnc(-200, 680, 1.8, -90, 40, -100, -110);
  let hitK = 0; for (const h of DUE.HITS) if (win(t, h, h + .35)) hitK = Math.max(hitK, 1 - (t - h) / .35);
  if (t < 353.0) return print; if (t < 355.0) return camKeys(t, [[353.0, cEnc(-560, 740, 3.2, -40, 40, 150, -80)], [355.0, duel]]); if (t < 359.8) return shake(duel, t, hitK * .8);
  if (t < 361.8) return lina; if (t < 363.4) return ram; if (t < 369.0) return shake(pud, t, win(t, 365.0, 365.4) ? .6 : 0); if (t < 371.6) return ram; if (t < 373.4) return dux; if (t < 374.6) return ram;
  if (t < 377.0) return print; if (t < 382.6) return shake(wide, t, win(t, DUE.SLAP, DUE.SLAP + .3) ? .4 : 0); if (t < 386.2) return five; if (t < 388.4) return dux; return roof;
}
