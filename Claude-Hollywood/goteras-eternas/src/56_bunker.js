/* =====================================================================
   LAS GOTERAS SON ETERNAS · EL BÚNKER (habitación por habitación; la becaria 48; la patada; la Junta con luz; la celda vacía)
   ===================================================================== */
/* ---------- la pelea: vuelos, impactos, mareos, estelas, sacudidas ---------- */
/* el que recibe en t0: sale disparado (dx, dz) con altura h y vueltas; si yEnd > 0 se estampa en la pared y resbala; si no, cae y patina; o.up = se levanta */
function vueloGE(t, t0, x0, z0, dx, dz, o = {}) { const a = t - t0, T = o.T ?? .5, h = o.h ?? 70, dir = o.dir ?? (Math.sign(dx) || 1), giro = dir * (TAU * (o.vueltas ?? 1) + PI / 2), yE = o.yEnd ?? 0;
  if (a <= 0) return { x: x0, y: 0, z: z0, rot: 0, aire: 0, suelo: 0, mareo: 0 };
  if (a < T) { const u = a / T; return { x: x0 + dx * u, y: (o.y0 ?? 0) * (1 - u) + 4 * h * u * (1 - u) + yE * u, z: z0 + dz * u, rot: giro * u, aire: 1, suelo: 0, mareo: 0 }; }
  const b = a - T, L = Math.hypot(dx, dz) || 1, sl = yE > 0 ? 0 : (o.slide ?? 30) * sm(clamp(b / .35)), y = yE > 0 ? yE * (1 - sm(clamp((b - .2) / .35))) : 0;
  const up = o.up != null ? sm(clamp((t - o.up) / .35)) : 0;
  return { x: x0 + dx + dx / L * sl, y, z: z0 + dz + dz / L * sl, rot: lerp(giro, giro - dir * PI / 2, up), aire: 0, suelo: 1 - up, mareo: (b > .15 ? 1 : 0) * (1 - up) + (up > 0 ? .5 * (1 - clamp((t - o.up) / 1.6)) : 0) }; }
function estrellaPathGE(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = -PI / 2 + i * PI / 5, rr = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath(); }
function mareoGE(t, x, y, z, k = 1) { if (k < .02 || z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z); for (let i = 0; i < 3; i++) { const an = t * 5 + i * TAU / 3, f = Math.sin(an) > 0 ? 1 : .6; ctx.fillStyle = `rgba(255,226,90,${(k * f).toFixed(3)})`; estrellaPathGE(p[0] + Math.cos(an) * 22 * s, p[1] + Math.sin(an) * 7 * s, 6 * s * f); ctx.fill(); } }
/* el estallido de tebeo en el punto del golpe */
function impactoGE(t, t0, x, y, z, o = {}) { const a = t - t0, D = o.d ?? .3; if (a < 0 || a > D || z - CAM.z < 20) return; const u = a / D, p = PJ(x, -y, z), s = PS(z), R = (o.r ?? 44) * s * (.6 + u * .9);
  ctx.save(); ctx.globalAlpha = 1 - u * u; ctx.fillStyle = o.col ?? 'rgb(255,250,220)'; ctx.beginPath(); for (let i = 0; i < 20; i++) { const an = i * PI / 10 + hsh(Math.floor(t0 * 10), i) * .25, r = i % 2 ? R * .45 : R * (.85 + hsh(i, 3) * .35); ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgb(255,180,60)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, 2.4 * s); for (let i = 0; i < 8; i++) { const an = i * TAU / 8 + .2, r0 = R * 1.15 + u * 40 * s; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * (r0 + 26 * s), p[1] + Math.sin(an) * (r0 + 26 * s)); ctx.stroke(); } ctx.restore(); }
/* la estela de la patada */
function estelaGE(t, t0, x, y, z, dir = 1, R = 34) { const a = t - t0; if (a < 0 || a > .3 || z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z), u = a / .3; ctx.save(); ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(255,255,255,${(.85 * (1 - u) * (1 - k * .25)).toFixed(3)})`; ctx.lineWidth = Math.max(1, (7 - k * 2) * s); ctx.beginPath(); const r = (R + k * 10) * s; if (dir > 0) ctx.arc(p[0], p[1], r, -PI * .55, -PI * .55 + PI * (.5 + u * .4)); else ctx.arc(p[0], p[1], r, -PI * .45, -PI * .45 - PI * (.5 + u * .4), true); ctx.stroke(); } ctx.restore(); }
/* la sacudida de cámara: suma de golpes que se apagan */
function sacudeGE(t, L, k = 1) { let dx = 0, dy = 0; for (const t0 of L) { const a = t - t0; if (a < 0 || a > .4) continue; const m = 12 * k * (1 - a / .4) ** 2; dx += m * Math.sin(a * 70 + t0); dy += m * .7 * Math.cos(a * 53 + t0); } return [dx, dy]; }
/* el sello de goma en alto, el arma reglamentaria del becario */
function selloGE(x, y, z) { if (z - CAM.z < 20) return; cil3([x, -y, z], [x, -y - 18, z], 3.4, [150, 110, 70], { caps: true }); box3({ x0: x - 10, x1: x + 10, y0: -y - 30, y1: -y - 18, z0: z - 6, z1: z + 6 }, { front: [40, 40, 44], bottom: [200, 40, 36] }); }
/* un becario: estado { x, y, z, rot, f, flip, sello, mareo, a, letra, gorra } */
function becGE(put_, t, B) { const A = 70, lie = Math.abs(Math.sin(B.rot || 0)); if ((B.a ?? 1) < .02) return;
  vecTP(put_, t, 'becario', { angry: !!B.sello, ...(B.f || {}) }, B.x, B.z, { y: (B.y || 0) - lie * A * .12, rot: B.rot || 0, flip: !!B.flip, a: B.a, after: () => {
    if (B.sello && lie < .2) selloGE(B.x + (B.flip ? -24 : 24), (B.y || 0) + A * .5, B.z - 2);
    if (B.letra && lie < .2) { const p = PJ(B.x, -(B.y || 0) - A * .34, B.z - 3), s = PS(B.z); ctx.fillStyle = 'rgb(246,244,236)'; ctx.fillRect(p[0] - 7 * s, p[1] - 8 * s, 14 * s, 16 * s); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(.5, 1 * s); ctx.strokeRect(p[0] - 7 * s, p[1] - 8 * s, 14 * s, 16 * s); ctx.fillStyle = 'rgb(30,30,30)'; ctx.font = `700 ${(12 * s).toFixed(1)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(B.letra, p[0], p[1] + .5 * s); }
    if (B.gorra) { const p = PJ(B.x, -(B.y || 0) - A - 2, B.z - 3), s = PS(B.z); ctx.fillStyle = 'rgb(60,66,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 16 * s, 8 * s, B.rot || 0, PI, TAU); ctx.fill(); ctx.fillRect(p[0] - 18 * s, p[1] - 1 * s, 36 * s, 3 * s); }
    if (B.mareo) mareoGE(t + B.x * .01, B.x, (B.y || 0) + (lie > .5 ? A * .5 : A + 12), B.z - 3, B.mareo); } }); }
/* correr de a a b entre t0 y t1 (con las piernas), devuelve [x, z, corriendo] */
function carreraGE(t, t0, t1, a, b) { const u = clamp((t - t0) / (t1 - t0)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), u > 0 && u < 1]; }
const piernasGE = (t, on, per = .12) => on ? andarTP(t, per) : {};
/* ---------- HABITACIÓN POR HABITACIÓN ---------- */
/* VIGILANCIA: tres becarios dejan las sillas; dos patadas y una barriga; Botones aprieta todo y se va la luz */
function salaVigilanciaGE(t, S) { const k1 = S.patadaA, k2 = S.patadaA + .8, k3 = S.patadaA + 1.5, off = sm(seg(t, S.apagon, S.apagon + 1.3));
  const wide = cEnc(0, 760, 1.25, -110, 70, 150, -150), bajo = cEnc(-20, 560, 1.6, -70, 60, 190, -60), lado = cEnc(-20, 640, 1.25, -110, 70, 170, -140);
  camSet(planoTP(t, [[S.vigilancia, wide], [S.carga + .5, bajo], [k1 - .4, lado], [S.bot - .7, cuTP('botones', 240, 690, .85, { d: 300, y: 84 })], [S.apagon + .3, wide]]));
  { const sh = sacudeGE(t, [k1, k1 + .55, k2, k2 + .4, k3]); CAM.x += sh[0]; CAM.y += sh[1]; }
  const gira = t > S.vigilancia + .5, alza = t > S.carga + .2;
  /* las tres carreras */ const c1 = carreraGE(t, S.carga + .6, k1 - .05, [40, 590], [-5, 420]), c2a = carreraGE(t, S.carga + .7, k1, [-150, 590], [-140, 470]), c2b = carreraGE(t, k2 - .35, k2, [-140, 470], [-95, 410]), c3a = carreraGE(t, S.carga + .65, k1, [200, 590], [185, 470]), c3b = carreraGE(t, k3 - .35, k3, [185, 470], [172, 420]);
  const v1 = vueloGE(t, k1, -5, 420, -65, 450, { h: 150, T: .55, yEnd: 110, dir: 1 }), v2 = vueloGE(t, k2, -95, 410, -255, 60, { h: 80, T: .4, yEnd: 90, dir: -1 }), v3 = vueloGE(t, k3, 172, 420, 30, 210, { h: 70, T: .45, dir: 1, slide: 24 });
  const B1 = t < k1 ? { x: c1[0], z: c1[1], f: { ...piernasGE(t, c1[2]), wide: gira && !alza }, sello: alza, flip: false } : { ...v1, f: { wide: true } };
  const p2 = t < k2 - .35 ? c2a : c2b, B2 = t < k2 ? { x: p2[0], z: p2[1], f: { ...piernasGE(t + .05, p2[2]), wide: gira && !alza }, sello: alza, flip: true } : { ...v2, f: { wide: true } };
  const p3 = t < k3 - .35 ? c3a : c3b, B3 = t < k3 ? { x: p3[0], z: p3[1], f: { ...piernasGE(t + .1, p3[2]), wide: gira && !alza }, sello: alza } : { ...v3, f: { wide: true } };
  /* Ramiro: salto con patada a la derecha; giro y patada a la izquierda */ const h1 = seg(t, k1 - .3, k1 + .2), h2 = seg(t, k2 - .25, k2 + .15), rx = lerp(-40, -50, sm(h1)) - 10 * sm(h2), rz = lerp(360, 395, sm(h1)), ry = Math.sin(h1 * PI) * 50 + Math.sin(h2 * PI) * 34;
  const kick = win(t, k1 - .12, k1 + .28) || win(t, k2 - .1, k2 + .28), rflip = t > k2 - .25 && t < k2 + 1.2;
  /* Botones sube a la consola */ const bs = sm(seg(t, S.bot - .6, S.bot - .1)), bx = lerp(270, 240, bs), bz = lerp(340, 690, bs), by = lerp(0, 84, bs) + Math.sin(bs * PI) * 60 + (t > S.bot ? Math.abs(Math.sin(t * 12)) * 5 : 0);
  drawSalaGE(t, 'vigilancia', { off, luces: 1 - off * .9, rotos: { 8: k1 + .55, 9: k1 + .62, 2: k1 + .7 }, pulsa: t > S.bot ? 1 : -1, vuelca: { 200: k3 + .42 }, sillas: [[-150, 600, gira ? .6 : 0], [40, 600, gira ? -.4 : 0], [200, 600, gira ? .3 : 0]],
    items: put_ => { becGE(put_, t, B1); becGE(put_, t, B2); becGE(put_, t, B3);
      const fR = ramTP(t, { kick, angry: t > S.carga }); vecTP(put_, t, 'ramiro', fR, rx, rz, { y: ry, flip: rflip });
      vecTP(put_, t, 'rosa', { wide: win(t, k1, k1 + 1) }, -175, 330, { flip: false }); vecTP(put_, t, 'linaI', { wide: win(t, k2, k2 + 1) }, -275, 300, { flip: false });
      vecTP(put_, t, 'caudal', { happy: t > k3 + .2 }, 170, 380, { flip: true, y: t > k3 && t < k3 + .3 ? Math.sin((t - k3) / .3 * PI) * 6 : 0 }); vecTP(put_, t, 'botones', { happy: t < S.apagon, wide: t > S.apagon }, bx, bz, { y: by, flip: true }); },
    fx: tt => { estelaGE(tt, k1 - .05, rx + 18, ry + 22, rz - 2, 1); estelaGE(tt, k2 - .05, rx - 18, ry + 22, rz - 2, -1); impactoGE(tt, k1, 0, 40, 418); impactoGE(tt, k2, -100, 40, 408); impactoGE(tt, k3, 172, 50, 416, { col: 'rgb(255,236,236)' });
      impactoGE(tt, k1 + .55, -70, 120, 866, { r: 60 }); impactoGE(tt, k2 + .4, -350, 100, 470); if (tt > k1 + .55 && tt < k1 + 1.4) chispasMO(tt, -70, -120, 880, 1 - seg(tt, k1 + .55, k1 + 1.4)); } });
  if (t > k1 + .5) onomaGO(t, k1 + .55, '¡CRASH!', .44, .3, '255,236,190'); if (t > k2 + .3) onomaGO(t, k2 + .4, '¡PAF!', .24, .42); if (t > k3 - .1) onomaGO(t, k3, '¡BOING!', .64, .4, '255,180,210');
  if (t > S.apagon - .1) onomaGO(t, S.apagon, '¡CLIC!', .5, .24, '230,230,236');
  if (off > .01) tint('20,20,40', .45 * off); }
/* GUARDIA: la partida de cartas, la carga con sellos, cinco golpes, el «¡Alto!» y el armario general */
const GUA_GE = { letras: ['D', 'A', 'F', 'C', 'B', 'E'], ini: [[-160, 560], [0, 560], [-80, 680], [-200, 650], [300, 470], [260, 650]] };
function salaGuardiaGE(t, S) { const p = S.pelea, G = GUA_GE;
  const ka = p, kb = p + .8, kc = p + 1.0, kd = p + 1.8, ke = p + 2.7, kf = p + 3.8, tMesa = kb + .45, para = t > S.para, cerr = sm(seg(t, S.archivados - .6, S.archivados - .1));
  const wide = cEnc(0, 700, 1.0, -110, 70, 100, -150), bajo = cEnc(0, 540, 1.45, -70, 60, 170, -60), beigeCU = cuTP('beige', -40, 420, 1.25, { d: 260 });
  camSet(planoTP(t, [[S.guardia, wide], [S.cargan + .3, bajo], [p - .1, cEnc(60, 470, 1.4, -90, 70, 170, -110)], [kb - .15, cEnc(-250, 520, 1.35, -100, 70, 160, -120)], [kd - .35, cEnc(150, 470, 1.4, -90, 70, 160, -110)],
    [ke - .45, cEnc(-200, 470, 1.4, -90, 70, 160, -110)], [kf - .5, cEnc(0, 560, 1.1, -130, 70, 120, -60)], [kf + 1.0, wide], [S.fila - .1, beigeCU], [S.filaE, wide], [S.archivados - .2, beigeCU], [S.archivadosE, wide]]));
  { const sh = sacudeGE(t, [ka, ka + .4, kb, kc, tMesa, kd, ke + .3, kf, kf + .5]); CAM.x += sh[0]; CAM.y += sh[1]; }
  const levanta = t > S.guardia + .5, corre = t > S.cargan + .5;
  /* hacia dónde corre cada uno (te), cuándo recibe (tk) y cómo vuela */ const tk = [ka, kb, kf, kc, kd, ke], te = [ka, kb, kf - .35, kc, kd, ke], meta = [[40, 370], [-290, 420], [-20, 470], [-350, 440], [250, 390], [-190, 345]];
  const VU = [[40, 370, 300, 70, { h: 70, T: .4, yEnd: 100, dir: 1 }], [-290, 420, 150, 220, { h: 90, T: .45, dir: 1 }], [-5, 425, 130, 220, { h: 200, y0: 100, T: .7, dir: 1, vueltas: 2, slide: 10 }], [-350, 440, -40, 250, { h: 70, T: .45, dir: -1 }], [250, 390, 40, 240, { h: 60, T: .5, dir: 1, vueltas: 2 }], [-190, 345, -200, 110, { h: 40, T: .35, yEnd: 80, dir: -1 }]];
  const reagrupa = [[-200, 600], [-60, 620], [80, 600], [-300, 640], [200, 620], [-120, 560]], linea = i => [-250 + 'ABCDEF'.indexOf(G.letras[i]) * 100, 690];
  const B = G.ini.map((ini, i) => { const up = p + 4.6 + i * .12, sale = (i === 2 ? p + 2.4 : S.cargan + .5 + i * .08);
    if (t < te[i]) { const c = carreraGE(t, sale, te[i], ini, meta[i]); return { x: c[0], z: c[1], f: { ...piernasGE(t + i * .05, c[2]), wide: levanta && !corre }, sello: corre, flip: meta[i][0] < ini[0] }; }
    if (t < tk[i]) { const u = (t - te[i]) / (tk[i] - te[i]); return { x: lerp(-20, -5, u), z: lerp(470, 425, u), y: Math.sin(u * PI * .5) * 100, f: { angry: true, legL: 2, legR: 2 }, sello: true }; }
    const [x0, z0, dx, dz, op] = VU[i], vu = vueloGE(t, tk[i], x0, z0, dx, dz, { ...op, up });
    let st = { ...vu, f: { wide: vu.aire > 0, angry: t > up + .3 }, gorra: i === 5 && t > ke + .55 };
    if (t > up + .35 && t < S.fila) { const c = carreraGE(t, up + .4, S.para - .05, [vu.x, vu.z], reagrupa[i]); st = { ...st, x: c[0], z: c[1], f: { ...piernasGE(t + i * .05, c[2] && !para), angry: true }, sello: true, rot: st.rot }; }
    if (t >= S.fila) { const ln = linea(i), c0 = carreraGE(t, S.fila + .2 + i * .08, S.fila + 1.4 + i * .08, reagrupa[i], ln); st = { x: c0[0], z: c0[1], y: 0, rot: vu.rot, f: { ...piernasGE(t + i * .05, c0[2], .09), wide: t < S.filaE }, letra: G.letras[i], gorra: i === 5 };
      const j = 'ABCDEF'.indexOf(G.letras[i]), e0 = S.armario + .2 + j * .38, c1 = carreraGE(t, e0, e0 + .5, ln, [ln[0] * .45, 830]); if (t > e0) st = { ...st, x: c1[0], z: c1[1], f: { ...piernasGE(t, c1[2]) }, a: 1 - seg(t, e0 + .38, e0 + .52) }; }
    return st; });
  /* Ramiro: patada a la derecha (ka); el doble salto con patada (kf) */ const j1 = seg(t, ka - .25, ka + .15), j2 = seg(t, kf - .35, kf + .35), ry = Math.sin(j1 * PI) * 40 + Math.sin(j2 * PI) * 100, kick = win(t, ka - .1, ka + .25) || (t > kf - .15 && t < kf + .3 && Math.floor((t - kf) * 14) % 2 === 0), rx = lerp(0, 10, sm(j1)), rz = lerp(340, 380, sm(j2));
  /* Rosa se aparta; Lina abre el paraguas; Beige avanza al «¡Alto!» */ const rosaX = lerp(-210, -140, sm(seg(t, ke - .35, ke - .1))), para0 = sm(seg(t, kd - .5, kd - .2)), bg = sm(seg(t, S.para, S.para + .9)), bgx = lerp(-330, -40, bg), bgz = lerp(230, 420, bg);
  drawSalaGE(t, 'guardia', { cerrado: cerr, tSello: S.archivados - .05, abolla: { 2: clamp((t - ka - .4) * 8) }, mesa: sm(seg(t, tMesa, tMesa + .35)), tMesa, mesaX: -80, mesaZ: 600, luces: kf + .35 < t && t < kf + 1.1 ? (Math.floor(t * 18) % 2 ? .2 : 1) : 1,
    items: put_ => { B.forEach(b => becGE(put_, t, b));
      vecTP(put_, t, 'ramiro', ramTP(t, { kick, angry: t > S.cargan && t < S.para }), rx, rz, { y: ry, flip: false });
      vecTP(put_, t, 'rosa', { wide: win(t, ke - .4, ke + .8), happy: t > ke + 1 && t < S.para }, rosaX, 330, { flip: false, y: t > ke - .4 && t < ke + .2 ? -6 : 0 });
      vecTP(put_, t, 'linaI', { happy: t > kd + .3 && t < S.para }, 230, 320, { flip: true, after: () => { if (para0 > .02 && t < S.para + .4) paraguasAbiertoPR(t, 214, 316, para0, {}); } });
      vecTP(put_, t, 'caudal', { happy: t > kb + .2 }, -340, 390, { flip: false, y: [kb, kc].reduce((y, k) => y + (t > k && t < k + .3 ? Math.sin((t - k) / .3 * PI) * 6 : 0), 0) });
      if (para) vecTP(put_, t, 'beige', { ...piernasGE(t, bg > 0 && bg < 1), talk: hablaTP('beige', t), happy: t > S.archivados, angry: win(t, S.para, S.filaE) }, bgx, bgz, { flip: false, after: () => { if (win(t, S.para, S.para + .6)) { const q = PJ(bgx + 40, -150, bgz - 2), s = PS(bgz); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(q[0] - 7 * s, q[1] - 16 * s, 14 * s, 22 * s); } } }); },
    fx: tt => { estelaGE(tt, ka - .05, rx + 18, ry + 16, rz - 2, 1); estelaGE(tt, kf - .1, rx + 18, ry + 16, rz - 2, 1); estelaGE(tt, kf + .05, rx - 18, ry + 26, rz - 2, -1);
      impactoGE(tt, ka, 40, 40, 368); impactoGE(tt, ka + .4, 340, 110, 438, { r: 50 }); impactoGE(tt, kb, -290, 50, 418, { col: 'rgb(255,236,236)' }); impactoGE(tt, kc, -350, 50, 438, { col: 'rgb(255,236,236)' }); impactoGE(tt, tMesa, -90, 50, 610, { r: 70 });
      impactoGE(tt, kd, 240, 60, 380, { col: 'rgb(255,226,240)' }); impactoGE(tt, ke + .35, -380, 90, 455); impactoGE(tt, kf, 0, 130, 470, { r: 56 }); impactoGE(tt, kf + .35, 130, 280, 640, { r: 40 });
      if (para && t < S.para + .5) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${(.35 * (1 - seg(t, S.para, S.para + .5))).toFixed(3)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } } });
  for (const [k, txt, x, y, c] of [[ka + .4, '¡PAF!', .7, .32], [kb, '¡BOING!', .26, .44, '255,180,210'], [tMesa, '¡CATAPLÁN!', .62, .22, '255,226,110'], [kd, '¡PLOF!', .66, .36, '255,180,210'], [ke + .35, '¡CLONK!', .22, .34], [kf, '¡ZAS!', .52, .26, '255,236,190']]) if (t > k - .05) onomaGO(t, k, txt, x, y, c);
  if (t > S.archivados - .1) onomaGO(t, S.archivados - .05, '¡PLAM!', .5, .22, '255,120,110'); }
/* CALDERAS: rociadores, hielo; dos becarios de refuerzo resbalan; el secador */
function salaCalderasGE(t, S) { const ag = seg(t, S.rociadores, S.rociadores + .4), hi = seg(t, S.hielo + .3, S.hielo + 1.1), seco = seg(t, S.pfff, S.pfff + .8), h0 = S.hielo;
  const wide = cEnc(0, 600, 1.0, -120, 70, 50, -160); camSet(planoTP(t, [[S.rociadores, wide], [S.hielo, cuTP('tempano', -120, 420, .9, { d: 280 })], [S.hielo + 1.0, wide], [S.nomiren, cuTP('secamanos', 220, 420, .9, { d: 280 })], [S.pfff, wide]]));
  const s1 = h0 + 1.75, s2 = h0 + 1.95, cl = h0 + 2.75; { const sh = sacudeGE(t, [cl, s2 + .95]); CAM.x += sh[0]; CAM.y += sh[1]; }
  const resbala = (t0, ini, pie, fin, dir, i) => { if (t < t0) { const c = carreraGE(t, h0 + 1.2 + i * .15, t0, ini, pie); return { x: c[0], z: c[1], f: { ...piernasGE(t + i * .05, c[2], .1), angry: true }, sello: t > h0 + 1.2 }; }
    const u = clamp((t - t0) / .95), e = 1 - (1 - u) ** 2; return { x: lerp(pie[0], fin[0], e), z: lerp(pie[1], fin[1], e), y: u < .12 ? Math.sin(u / .12 * PI) * 30 : 0, rot: dir * (PI / 2 + u * TAU * 1.5), f: { wide: true }, mareo: u >= 1 ? 1 : 0 }; };
  const B1 = resbala(s1, [-150, 860], [-200, 650], [-370, 300], -1, 0), B2 = resbala(s2, [60, 860], [40, 660], [370, 520], 1, 1), rh = seg(t, s1 + .4, s1 + .75), rjy = Math.sin(rh * PI) * 46;
  drawSalaGE(t, 'calderas', { agua: ag, hielo: hi, seco, giro: ag * 3, items: put_ => { if (t > h0 + 1.15) { becGE(put_, t, B1); becGE(put_, t, B2); }
    vecTP(put_, t, 'linaI', { wide: ag > 0 && hi < 1 }, 60, 480, { flip: false, after: () => paraguasAbiertoPR(t, 60, 478, 1, { gotea: hi < .5 }) }); vecTP(put_, t, 'tempano', { happy: hi > .9 }, -120, 420, { flip: false }); vecTP(put_, t, 'secamanos', { happy: seco > .5 }, 220, 420, { flip: true }); vecTP(put_, t, 'ramiro', ramTP(t, { wide: rh > 0 && rh < 1 }), -280, 460, { flip: false, y: rjy }); },
    fx: tt => { impactoGE(tt, cl, -370, 40, 305); impactoGE(tt, s2 + .95, 370, 40, 518); } });
  if (t > s1 - .05 && t < s1 + 1) onomaGO(t, s1, '¡FIUUU!', .3, .5, '200,236,255'); if (t > cl - .05) onomaGO(t, cl, '¡CLONG!', .2, .4, '255,226,110');
  if (t > S.pfff && t < S.pfff + 1) onomaGO(t, S.pfff, '¡PFFF!', .62, .38, '255,200,140'); }
/* BLINDADAS: las puertas se cierran, la moneda de Tarifa las atasca y el equipo pasa en fila (Caudal, con apuros) */
const BLI_GE = [['ramiro', -130, 520], ['rosa', 140, 520], ['linaI', -200, 600], ['tempano', -290, 590], ['secamanos', 270, 600], ['beige', -340, 470], ['tarifa', 0, 600], ['caudal', 330, 500]];
function salaBlindadasGE(t, S) { const c = seg(t, S.puertas, S.puertas + 1.4), cz = S.cruzan;
  camSet(planoTP(t, [[S.puertas, cEnc(0, 700, 1.0, -110, 70, 100, -150)], [S.pago, cuTP('tarifa', 0, 600, .85, { d: 300 })], [cz - .1, cEnc(0, 760, 1.15, -110, 70, 170, -130)], [cz + 7 * .2 + .45, cEnc(0, 840, 2.6, -80, 60, 560, -100)]]));
  const atasco = cz + 7 * .2 + .55, pop = atasco + .35;
  drawSalaGE(t, 'blindadas', { cierre: c, monedas: t > S.pago - .3, items: put_ => BLI_GE.forEach(([id, x, z], i) => { const llega = carreraGE(t, S.puertas - .2 + i * .06, S.puertas + .9 + i * .06, [x * .6, 230], [x, z]), t0 = cz + i * .2, a1 = carreraGE(t, t0, t0 + .55, id === 'tarifa' ? [190, 680] : [x, z], [(i % 2 ? 1 : -1) * 6, 790]);
    let px = llega[0], pz = llega[1], mov = llega[2], a = 1, f = { wide: t > S.puertas && t < S.pago }; if (id === 'tarifa' && t < t0) { const ap = carreraGE(t, cz, cz + .45, [0, 600], [190, 680]); px = ap[0]; pz = ap[1]; mov = ap[2]; f = { happy: t > S.pago }; }
    if (t > t0) { px = a1[0]; pz = a1[1]; mov = a1[2];
      if (id === 'caudal') { if (t > t0 + .55 && t < pop) { px += Math.sin(t * 60) * 3; f = { wide: true }; pz = 820; } else if (t >= pop) { pz = lerp(820, 940, clamp((t - pop) / .2)); a = 1 - clamp((t - pop) / .2); } }
      else { const e = carreraGE(t, t0 + .55, t0 + .8, [px, 790], [px, 930]); if (t > t0 + .55) { pz = e[1]; mov = true; a = 1 - clamp((t - t0 - .62) / .18); } } }
    if (a < .02) return; const fr = id === 'ramiro' ? ramTP(t, { ...piernasGE(t, mov), ...f }) : { ...piernasGE(t + i * .05, mov), ...f }; vecTP(put_, t, id, fr, px, pz, { flip: px > 0, a }); }) });
  if (t > S.pago - .2 && t < S.pago + .7) onomaGO(t, S.pago - .2, '¡CLINC!', .5, .3, '255,226,110');
  if (t > atasco && t < pop) onomaGO(t, atasco, 'ñññ…', .5, .34, '230,230,236'); if (t > pop - .05) onomaGO(t, pop, '¡POP!', .5, .3, '255,180,210'); }
function sceneBunkerGE(t) { T_TP = t; SOL.on = 0; const S = QBUN;
  const sala = t < S.vigilancia - .1 ? 'pasillo' : t < S.guardia - .1 ? 'vigilancia' : t < S.rociadores - .1 ? 'guardia' : t < S.puertas - .1 ? 'calderas' : t < S.archivo - .1 ? 'blindadas' : t < S.puerta - .1 ? 'archivo' : 'direccion';
  fill('#000');
  if (sala === 'pasillo') { const av = sm(seg(t, S.A, S.cadauno + .6)); camSet(camKeys(t, [[S.A, cEnc(0, 900, .95, -120, 80, -100, -170)], [S.vigilancia, cEnc(0, 1000, 1.1, -120, 80, 100, -170)]]));
    drawBunkerGE(t, { fin: 'direccion', items: put_ => EQ_GE.slice(0, 8).forEach(([id, dx], i) => { const x = (i % 3 - 1) * 120, z = lerp(200, 700, av) + Math.floor(i / 3) * -110; vecTP(put_, t, id, { ...(av < 1 ? andarTP(t + i * .07) : {}), wide: win(t, S.intrusos, S.puestos) }, x, z, { flip: false }); }) }); }
  else if (sala === 'vigilancia') salaVigilanciaGE(t, S);
  else if (sala === 'guardia') salaGuardiaGE(t, S);
  else if (sala === 'calderas') salaCalderasGE(t, S);
  else if (sala === 'blindadas') salaBlindadasGE(t, S);
  else if (sala === 'archivo') { const salta = seg(t, S.archivo + .4, S.archivo + 1.2), caida = sm(seg(t, S.estanteria, S.estanteria + .5)) * .45, lleva = sm(seg(t, S.lleva, S.ninguna)), bx = lerp(200, -300, lleva), bz = lerp(700, 300, lleva);
    camSet(planoTP(t, [[S.archivo, cEnc(0, 600, 1.4, -100, 60, 220, -140)], [S.custodia, cuTP('caudal', 0, 520, .85, { d: 330 })], [S.bien, cEnc(150, 690, 1.8, -60, 60, 330, -120)], [S.lleva, cEnc(0, 600, 1.4, -100, 60, 220, -140)], [S.ninguna, cuTP('rosa', -320, 400, 1.15, { d: 230 })]]));
    drawSalaGE(t, 'archivo', { caida, items: put_ => { vecTP(put_, t, 'becario', { wide: win(t, S.estanteria, S.era), happy: t > S.era }, bx, bz, { flip: lleva > 0, ...(lleva > 0 && lleva < 1 ? {} : {}) }); vecTP(put_, t, 'caudal', {}, lerp(-160, 0, sm(seg(t, S.estanteria, S.estanteria + .4))), lerp(460, 520, sm(seg(t, S.estanteria, S.estanteria + .4))), { flip: false });
      vecTP(put_, t, 'linaI', { happy: t > S.era }, lerp(280, bx + 90, sm(seg(t, S.estanteria + .4, S.bien))), lerp(560, bz + 10, sm(seg(t, S.estanteria + .4, S.bien))), { flip: true, after: () => { if (t > S.estanteria + .5) paraguasAbiertoPR(t, lerp(280, bx + 90, sm(seg(t, S.estanteria + .4, S.bien))) - 30, bz + 6, 1); } });
      vecTP(put_, t, 'ramiro', ramTP(t, { wide: salta > 0 && salta < 1 }), -200, 420, { flip: false }); vecTP(put_, t, 'rosa', { happy: t > S.ninguna }, -320, 400, { flip: false });
      if (t < S.estanteria) vecTP(put_, t, 'becario', { angry: true }, lerp(-60, -180, salta), 480, { y: Math.sin(salta * PI) * 80, flip: true }); } });
    if (t > S.custodia - .3 && t < S.custodia + .6) onomaGO(t, S.custodia - .3, '¡CLONG!', .5, .3, '255,226,110'); }
  else { const kick = seg(t, S.patada, S.patada + .5), caida = sm(seg(t, S.patada + .3, S.patada + .9)), fA = sm(seg(t, S.puerta, S.puerta + .8));
    camSet(planoTP(t, [[S.puerta, cEnc(0, 1600, 1.3, -120, 70, 1000, -160)], [S.patada, cEnc(0, 1650, 1.7, -110, 60, 1250, -150)]]));
    drawBunkerGE(t, { fin: 'direccion', caida, luzDir: caida, items: put_ => { const fR = ramTP(t, { kick: kick > 0 && kick < 1, angry: kick > 0 }); vecTP(put_, t, 'ramiro', fR, lerp(-60, 0, kick), lerp(1560, 1700, kick), { flip: false, after: () => vendaGE('ramiro', fR, lerp(-60, 0, kick), 0, lerp(1560, 1700, kick), {}) });
      vecTP(put_, t, 'fermin', { worry: true }, lerp(120, 60, fA) - (t > S.patada - .8 ? 80 : 0), 1620, { flip: true }); vecTP(put_, t, 'rosa', {}, -200, 1500, { flip: false }); vecTP(put_, t, 'linaI', {}, 200, 1480, { flip: true }); } });
    if (t > S.patada + .25 && t < S.patada + 1.2) onomaGO(t, S.patada + .25, '¡PAM!', .5, .35, '255,226,110'); }
  postFx(t, { tone: [236, 214, 214], vig: .6 });
  for (const c of [S.vigilancia, S.guardia, S.rociadores, S.puertas, S.archivo, S.puerta]) fadeTo('#000', corteGE(t, c - .1, .18));
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); if (t > S.END - .3) fadeTo('#fff', seg(t, S.END - .3, S.END) * .8); }
/* ---------- LA JUNTA, CON LUZ; «él»; la celda vacía ---------- */
function sceneJuntaGE(t) { T_TP = t; const S = QJUN, T_ = JAP.T, M = MAPA_GE, enCelda = win(t, S.celda - .2, S.chincheta - .2), dentro = sm(seg(t, S.custodia + .2, S.custodia + 1.4));
  if (enCelda) { SOL.on = 0; const carta = win(t, S.carta, S.chincheta - .2);
    camSet(planoTP(t, [[S.celda - .2, cEnc(0, 420, 1.3, -120, 60, -80, -150)], [S.caliente, cEnc(100, 420, 2.6, -110, 50, 170, -120)]])); fill('#000');
    drawSalaGE(t, 'celda', { calor: 1 - seg(t, S.celda, S.chincheta) * .7, items: put_ => { vecTP(put_, t, 'tempano', { wide: t > S.caliente }, 170, 330, { flip: true, after: () => termometroGE(130, -64, 328, .3 + seg(t, S.caliente - .6, S.caliente + .4) * .65, 1.2) }); vecTP(put_, t, 'rosa', { worry: true }, -60, 300, { flip: false }); const fR = ramTP(t); vecTP(put_, t, 'ramiro', fR, -200, 320, { flip: false, after: () => vendaGE('ramiro', fR, -200, 0, 320, {}) }); } });
    if (carta) { const a = pulsoTP(t, S.carta, S.chincheta - .2, .3, .3), mid = (S.carta + S.chincheta) / 2; if (t < mid) gotaInsertoGE(t, a, { metal: true, ember: .5 }); else cartaInsertoGE(t, a, 0); }
    postFx(t, { tone: [236, 214, 214], vig: .6 }); fadeTo('#000', corteGE(t, S.celda - .2)); return; }
  SOL.on = 0; const fin = t > S.chincheta - .2, lit = fin ? .4 : 1;
  const wide = cEnc(0, 450, .9, -150, 60, -280, -170), jun = cEnc(0, 600, 2.0, -160, 40, 150, -170), ram = cuTP('ramiro', -40, 140, 1.0, { d: 230 }), ros = cuTP('rosa', -170, 150, 1.15, { d: 220 }), mapa = cEnc(30, 430, 3.4, T_.top, 30, 120, -330), pin = cEnc(-25, 455, 7.5, T_.top, 30, 300, -240), cau = cEnc(0, 400, 1.2, -120, 60, -60, -160);
  camSet(planoTP(t, [[S.A, wide], [S.detenidos, ram], [S.cajon, jun], [S.mapa, mapa], [S.tarea, jun], [S.quien, ros], [S.calla, jun], [S.custodia, cau], [S.chincheta - .2, t2 => camKeys(t2, [[S.chincheta - .2, mapa], [S.END, pin]])]]));
  fill('#000');
  drawJuntaAP(t, { lamp: 1, items: put_ => { if (!fin && dentro < 1) actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false, a: 1 - dentro });
    put_(M.z1 + 1, () => mapaJuntaGE(t, M.x0, M.x1, M.z0, M.z1, T_.top - .6, { pins: [[.24, .3], [.52, .7], [.8, .4], [.62, .2], [.35, .8], [.88, .78], [.43, .35, 'rgb(20,20,20)']] }));
    if (!fin) { const fR = ramTP(t, {}); vecTP(put_, t, 'ramiro', fR, -40, 140, { flip: false, after: () => { vendaGE('ramiro', fR, -40, 0, 140, {}); placaTP(-36, 30, 139, 1.4); } }); vecTP(put_, t, 'rosa', { wide: t > S.tarea }, -170, 150, { flip: false }); vecTP(put_, t, 'linaI', {}, 120, 130, { flip: true });
      vecTP(put_, t, 'caudal', { happy: dentro > .5 }, lerp(300, 180, sm(seg(t, S.calla, S.custodia))), lerp(160, 360, sm(seg(t, S.calla, S.custodia))), { flip: true }); vecTP(put_, t, 'beige', {}, 260, 110, { flip: true }); } },
    fx: tt => { if (lit > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(170,150,120,${.42 * lit * (fin ? 0 : 1)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
      if (fin) { const p = PJ(lerp(M.x0, M.x1, .43), T_.top - 3, lerp(M.z1, M.z0, .35)), s = PS(450); brilloGE(p[0], p[1], 40 * s, '255,120,40', .25 + .15 * Math.sin(tt * 4)); } } });
  postFx(t, { tone: [236, 220, 206], vig: .6 }); fadeTo('#fff', (1 - seg(t, S.A, S.A + .5)) * .8); fadeTo('#000', corteGE(t, S.chincheta - .2)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
