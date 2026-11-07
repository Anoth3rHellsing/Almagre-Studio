/* =====================================================================
   LAS GOTERAS SON ETERNAS · PRÓLOGO Y ACTO I (la Junta y la cerilla, los títulos, A.L.M.A. en llamas, el salto, la cadena de cubos)
   ===================================================================== */
LOAD_MO.push(['Mojando el estanque de diciembre…', () => estanquePaintGE()], ['Bajando al cuartel de A.G.U.A.…', () => { cuartelPaint(); cqPaint(); }], ['Abriendo la Bóveda Caudal…', () => bovedaPaint()],
  ['Subiendo a la Torre Sinergia…', () => { juntaPaint(); vestibuloPaintDR(); }]);
/* ---------- ayudas de montaje ---------- */
const fadesGE = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
const corteGE = (t, c, d = .22) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
/* A.L.M.A. con la centralita, el teléfono y las goteras, y con o.fx (el fuego va encima del velo de la noche) */
const CUBOS_GE = [[-560, 700, 0], [-220, 840, .37], [200, 760, .71]];
function almaGE(t, o, items, fx) { const mode = o.mode || 'noche', f = o.clavija || {};
  drawAlma(t, { mode, shaft: mode === 'dia' ? (o.shaft ?? .17) : 0, board: 1, hour: o.hour ?? .7, lamps: o.lamps ?? 0, cellOpen: 1, rain: o.rain ?? 0, tables: o.tables ?? true, items: put_ => {
    jaulaCosasPR(put_, t, { radio: o.radio ?? .2 });
    vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), ...f }, CLV_PQ.x, CLV_PQ.z, { flip: true });
    put_(AL.ZB - 3, () => enchufePQ(ENCH_PQ.x, ENCH_PQ.y, ENCH_PQ.z, 'A.L.M.A.', 'rgb(96,246,128)', 1));
    put_(CLV_PQ.z + 1, () => cordonPQ([CLV_PQ.x - 10, -110, CLV_PQ.z + 30], [ENCH_PQ.x, -ENCH_PQ.y, ENCH_PQ.z], 60, 'rgb(200,50,60)'));
    put_(TEL_PQ.z + 1, () => telefonoPQ(t, TEL_PQ.x, TEL_PQ.y, TEL_PQ.z, .9, o.tel || {}));
    if (o.cubos !== false) CUBOS_GE.forEach(([x, z, ph], i) => put_(z, () => cuboGO(t, x, z, { ph, gotea: !(o.roto && i === 0), techo: 470 })));
    if (items) items(put_); }, fx }); }
/* ---------- PRÓLOGO: la Junta, el mapa de Almagre y una cerilla que alguien deja encima ---------- */
const MAPA_GE = { x0: -170, x1: 170, z0: 330, z1: 520 };
function scenePrologoGE(t) { T_TP = t; const S = QPRO, T_ = JAP.T, M = MAPA_GE, cer = sm(seg(t, S.cerilla + .3, S.cerilla + 2.0)), cx = lerp(360, 70, cer);
  const wide = cEnc(150, 600, 1.05, -150, 40, -220, -180), jun = cEnc(-60, 600, 2.2, -150, 40, 150, -170), mapa = cEnc(30, 430, 3.4, T_.top, 30, 120, -330), cer2 = cEnc(70, 440, 7.0, T_.top, 40, 250, -260);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.oye, wide]])], [S.oye, jun], [S.gotera, t2 => camKeys(t2, [[S.gotera, jun], [S.cerilla, push(jun, 1.08)]])], [S.cerilla, mapa], [S.esquina, jun], [S.viernes, t2 => camKeys(t2, [[S.viernes, mapa], [S.humo, cer2]])], [S.humo, cer2]]));
  fill('#000');
  drawJuntaAP(t, { lamp: 1, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false });
    put_(M.z1 + 1, () => { mapaJuntaGE(t, M.x0, M.x1, M.z0, M.z1, T_.top - .6, { pins: [[.24, .3], [.52, .7], [.8, .4]] }); if (cer > 0) cerillaGE(t, cx, T_.top - 1.5, 440, { humo: seg(t, S.humo - .4, S.humo + 1.2) }); }); } });
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadesGE(t, S, 1.2, .8); }
/* ---------- TÍTULOS: una gota cae en un cubo de cinc; la onda escribe el título; al final, una gota negra ---------- */
function sceneTitulosGE(t) { T_TP = t; const S = QTTL, a = t - S.A, k = insK(); fill('#0a0b10');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2, cy = H * .78, R = 210 * k, Rv = 46 * k;
  { const g = ctx.createRadialGradient(cx, cy - 120 * k, 0, cx, cy - 120 * k, 520 * k); g.addColorStop(0, 'rgba(160,190,210,.16)'); g.addColorStop(1, 'rgba(160,190,210,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  /* el cubo visto desde arriba y de lado: el borde y el agua */ { const g = ctx.createLinearGradient(cx - R, 0, cx + R, 0); g.addColorStop(0, 'rgb(70,76,82)'); g.addColorStop(.3, 'rgb(170,178,184)'); g.addColorStop(.6, 'rgb(120,128,134)'); g.addColorStop(1, 'rgb(56,60,66)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx - R * .82, cy + 200 * k); ctx.lineTo(cx + R * .82, cy + 200 * k); ctx.lineTo(cx + R, cy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(30,46,54)'; ctx.beginPath(); ctx.ellipse(cx, cy, R, Rv, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(200,206,210)'; ctx.lineWidth = 6 * k; ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, R - 4 * k, Rv - 2 * k, 0, 0, TAU); ctx.clip();
    /* las ondas de cada gota (a 1.0, 3.2 y 5.4 s) */ for (const t0 of [1.0, 3.2, 5.4]) { const u = a - t0; if (u < 0) continue; for (let i = 0; i < 4; i++) { const r = (u * 180 - i * 40) * k; if (r <= 0 || r > R * 1.2) continue; ctx.strokeStyle = `rgba(200,230,240,${.6 * (1 - r / (R * 1.2))})`; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * Rv / R, 0, 0, TAU); ctx.stroke(); } }
    /* la gota negra: humo al tocar el agua */ const ub = a - 9.0; if (ub > 0) { ctx.fillStyle = `rgba(10,8,8,${.6 * clamp(1 - ub / 2)})`; ctx.beginPath(); ctx.ellipse(cx, cy, 60 * k * (1 + ub), 12 * k * (1 + ub), 0, 0, TAU); ctx.fill(); }
    ctx.restore(); }
  /* las gotas que caen */ for (const t0 of [1.0, 3.2, 5.4, 9.0]) { const u = a - (t0 - .7); if (u < 0 || u > .7) continue; const y = lerp(-20 * k, cy, (u / .7) ** 2), black = t0 === 9.0; ctx.fillStyle = black ? 'rgb(16,12,12)' : 'rgba(190,226,240,.95)'; ctx.beginPath(); ctx.ellipse(cx, y, 7 * k, 12 * k, 0, 0, TAU); ctx.fill(); if (black) { ctx.strokeStyle = 'rgba(255,120,40,.8)'; ctx.lineWidth = 1.5 * k; ctx.stroke(); } }
  if (a > 9.0) { ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const g = ctx.createLinearGradient(0, cy - 300 * k, 0, cy); g.addColorStop(0, 'rgba(60,56,60,0)'); g.addColorStop(1, `rgba(60,56,60,${.4 * clamp(1 - (a - 9.4) / 2)})`); ctx.strokeStyle = g; ctx.lineWidth = 3 * k; ctx.beginPath(); for (let j = 0; j <= 20; j++) { const v = j / 20, x = cx + Math.sin(v * 8 + a * 2 + i * 2) * 14 * k * v + (i - 1) * 10 * k, y = cy - v * 300 * k * clamp((a - 9) / 1.2); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }
  /* el título que escribe la onda */ const tu = clamp((a - 3.4) / 1.4); if (tu > 0) { ctx.globalAlpha = tu; ctx.fillStyle = 'rgb(214,236,244)'; ctx.font = `${100 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LAS GOTERAS SON ETERNAS', cx, H * .3 + (1 - tu) * 30 * k);
    ctx.font = `600 ${44 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(236,140,176)'; ctx.globalAlpha = clamp((a - 5.2) / .8); ctx.fillText('una de Ramiro Lagos', cx, H * .44); }
  ctx.globalAlpha = clamp(a / .6) * (1 - clamp((a - 3.2) / .5)); ctx.fillStyle = 'rgb(200,200,210)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('ALMAGRE STUDIOS PRESENTA', cx, H * .1);
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- A.L.M.A. DE MADRUGADA: la calma, el golpe, el fuego, la gotera y el salto ---------- */
const FU_GE = { puerta: [520, 1176], estantes: [[650, 520], [640, 780], [430, 1150]], ventana: [-728, 700] };
const ventanaFuegoGE = (t, S) => clamp(seg(t, S.fuego + 1.2, S.salida + 1.0)) * (1 - seg(t, S.agua + .3, S.agua + 1.6) * .92);
function fuegoAlmaGE(t, S) { const k = seg(t, S.bum, S.bum + .6), kk = k * (1 + seg(t, S.fuego, S.salta) * .4);
  if (k <= 0) return;
  /* la puerta del fondo reventada: el hueco con el fuego dentro */ { const [x, z] = FU_GE.puerta, P = poly3([[x - 70, -230, z + 20], [x + 70, -230, z + 20], [x + 70, 0, z + 20], [x - 70, 0, z + 20]]); if (P) { ctx.fillStyle = 'rgb(255,150,60)'; ctx.fill(P); } fuegoGE(t, x, 0, z, 220, 280 * kk, 1, 3, { direct: true }); }
  FU_GE.estantes.forEach(([x, z], i) => { const ki = seg(t, S.bum + .3 + i * .7, S.bum + 1.6 + i * .7) * kk; fuegoGE(t, x, 0, z, 200, 230 * ki, ki, 10 + i, { direct: true }); brasasGE(t, x, -60, z, 160, 300, ki, 18, i); });
  /* las llamas que lamen el marco de la ventana del medio (en la pared izquierda) */ const kv = ventanaFuegoGE(t, S); if (kv > .01) { const [x, z] = FU_GE.ventana; fuegoGE(t, x, -250, z, 160, 150, kv, 21, { direct: true }); fuegoGE(t, x + 10, -120, z - 70, 120, 140, kv * .9, 22, { direct: true }); brasasGE(t, x, -300, z, 120, 200, kv, 14, 7); }
  /* el vapor al caer el agua sobre la ventana */ vaporGE(t, S.agua + .4, FU_GE.ventana[0] + 40, -140, FU_GE.ventana[1], 220, 1, 3.4); }
function sceneCalmaGE(t) { T_TP = t; SOL.on = 1; NOCHE_AZUL_TP = 1; const S = QCAL, golpe = t >= S.bum, sacude = golpe ? Math.exp(-(t - S.bum) * 3.5) : 0, R0 = { x: -400, z: 1010 }, Rv = { x: -600, z: 740 }, Ro0 = ALMA_PR.ROSA, Rov = { x: -660, z: 760 };
  /* Ramiro va hacia las cajas de la ventana; Rosa sale de la jaula y se pone a su lado */ const va = sm(seg(t, S.salida + .3, S.mira)), rx = lerp(R0.x, Rv.x, va), rz = lerp(R0.z, Rv.z, va), sale = sm(seg(t, S.salida - .4, S.mira + .2)), ox = lerp(Ro0.x, Rov.x, sale), oz = lerp(Ro0.z, Rov.z, sale);
  const jump = sm(seg(t, S.salta + .1, S.END - .3)), jx = lerp(Rv.x, -735, jump), jy = Math.sin(jump * PI * .5) * 300, jz = lerp(Rv.z, 700, jump);
  const lanza = t >= S.fedora && t < S.agua + .2, P0 = [Rv.x + 10, -70, Rv.z], P1 = [FU_GE.ventana[0] + 120, AL.Y0 + 6, FU_GE.ventana[1]];
  const wide = cEnc(-300, 900, .95, -140, 70, 140, -170), dos = cEnc(-500, 1010, 2.1, -60, 60, 610, -120), ram = cuTP('ramiro', R0.x, R0.z, 1.0, { d: 240 }), ros = ROSA_CAM(), clv = cuTP('clavija', CLV_PQ.x, CLV_PQ.z, .85, { d: 330 }),
    fuego = cEnc(300, 950, 1.1, -140, 70, 260, -170), venta = cEnc(-600, 760, 1.9, -170, 60, 300, -140), techo = cEnc(-560, 720, 1.7, -300, 60, 260, -150), salto = cEnc(-640, 750, 2.2, -150, 60, 360, -130);
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.calma, wide]])], [S.quede, ros], [S.cuac, ram], [S.falta, ros], [S.taza, dos], [S.ring, clv], [S.bum, wide], [S.fuego, fuego], [S.salida, wide], [S.mira, venta], [S.que, venta], [S.fedora, techo], [S.agua, t2 => camKeys(t2, [[S.agua, techo], [S.agua + 1.2, salto]])], [S.salta, salto]]);
  if (sacude > .01) cam = { ...cam, x: cam.x + Math.sin(t * 61) * 12 * sacude, y: cam.y + Math.cos(t * 53) * 8 * sacude };
  camSet(cam); fill('#000');
  const lamps = golpe ? [0, 0, 0, 0, 0] : [.0, .7, 0, 0, .45], roto = t > S.fedora + .5;
  almaGE(t, { mode: 'noche', lamps, hour: .7, roto, clavija: { wide: t > S.oigo - .3, talk: hablaTP('clavija', t), off: golpe && Math.floor(t * 7) % 3 === 0 }, tel: { ring: win(t, S.ring, S.oigo - .1) } }, put_ => {
    const fR = ramTP(t, { nohat: lanza, wide: win(t, S.bum, S.salida + .4) || win(t, S.mira, S.fedora), ...(va > 0 && va < 1 ? waddle(t, .12) : {}) });
    if (jump > 0) { const fJ = ramTP(t, { spy: false, fedora: true, wide: true }); actor(put_, 'ramiro', fJ, jx, jy, jz, { flip: false }); actor(put_, 'rosa', { wide: true }, jx + 14, jy + 30, jz - 1, { flip: false, after: () => { const p = PJ(jx + 14, -jy - 20, jz - 2), s = PS(jz); ctx.fillStyle = 'rgba(196,170,120,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 22 * s, 16 * s, .2, 0, TAU); ctx.fill(); } }); return; }
    vecTP(put_, t, 'ramiro', fR, rx, rz, { flip: va > 0 ? false : true, after: () => placaTP(rx + (va > 0 ? -4 : 4), 20, rz - 1, 1) });
    if (jump <= 0) rosaPR(put_, t, { happy: win(t, S.falta, S.ring), wide: t > S.bum, worry: t > S.salida, ...(sale > 0 && sale < 1 ? andarTP(t) : {}) }, sale > 0 ? { at: { x: ox, z: oz }, flip: false } : {});
    if (win(t, S.taza - .2, S.ring)) put_(R0.z - 2, () => cafePR(t, R0.x - 28, 44, R0.z - 2, .9));
  }, t2 => {
    /* el golpe: destello, humo bajo el techo, el fuego, la gotera rota y el agua */ fuegoAlmaGE(t2, S);
    if (t2 > S.fedora + .5) { const [x, z] = FU_GE.ventana; agujeroTechoGE(x + 120, z, AL.Y0, sm(seg(t2, S.fedora + .5, S.fedora + .7))); cascadaGE(t2, S.fedora + .55, x + 110, z, AL.Y0, 1.2, 70); }
    if (lanza) fedoraVueloGE(t2, S.fedora, S.agua + .2 - S.fedora, P0, P1, 40);
    humoTechoGE(t2, seg(t2, S.bum + .2, S.salta) * .85);
  });
  if (golpe) { const fl = Math.exp(-(t - S.bum) * 5); fadeTo('rgb(255,226,170)', fl * .9); }
  postFx(t, { tone: [255, 226, 210], vig: .6 }); fadesGE(t, S, .8, 0); if (t > S.END - .5) fadeTo('#fff', seg(t, S.END - .5, S.END) * .9);
  NOCHE_AZUL_TP = 0; }
/* ---------- LA ESQUINA POR FUERA: la ventana revienta, el toldo, el regaño y la marca ---------- */
const SAL_GE = { win: alfP(-1, 560, -330, 30), suelo: { x: -380, z: 980 }, rosa: { x: -250, z: 990 } };
function fuegoFueraGE(t, k) { if (k < .01) return; for (const [u0, u1] of ALF.HALL) { const u = (u0 + u1) / 2, p = alfP(-1, u, -260, -10); fuegoGE(t, p[0], p[1], p[2], 280, 230, k, u * .01, { direct: true }); brasasGE(t, p[0], -420, p[2], 220, 500, k, 16, u); humoGE(t, p[0], -480, p[2] + 40, 320, 900, k * .8, u * .02); } }
/* los cristales de la ventana: salen despedidos desde W0 en tc y caen; el tiempo va a cámara lenta (k) mientras dura la caída */
function cristalesVueloGE(t, t0, W0, tl) { if (tl <= 0) return; for (let i = 0; i < 46; i++) { const vx = (hsh(i, 11) - .3) * 520, vy = -(80 + hsh(i, 12) * 260), vz = -(120 + hsh(i, 13) * 420), x = W0[0] + vx * tl, y = W0[1] + vy * tl + 490 * tl * tl, z = W0[2] + vz * tl;
    if (y > -2 || z - CAM.z < 30) continue; const p = PJ(x, y, z), s = PS(z), r = (3 + hsh(i, 14) * 7) * s, an = tl * (4 + hsh(i, 15) * 9) + i, fl = .5 + .5 * Math.sin(an * 2);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(an); ctx.fillStyle = `rgba(${200 + fl * 55 | 0},${226 + fl * 29 | 0},255,.85)`; ctx.beginPath(); ctx.moveTo(-r, -r * .3); ctx.lineTo(r * .6, -r); ctx.lineTo(r, r * .5); ctx.closePath(); ctx.fill(); ctx.restore();
    if (fl > .9) brilloGE(p[0], p[1], r * 3, '255,220,180', .4); } }
function sceneSaltoGE(t) { T_TP = t; SOL.on = 0; const S = QSAL, W0 = SAL_GE.win, G = SAL_GE.suelo;
  /* el tiempo de la caída: lento (cámara lenta) y al final de golpe; tl = tiempo «físico» de los cristales */
  const u = seg(t, S.cae, S.impacto), v = .55 * u + .45 * u ** 5, cae = t >= S.cristal + .45 && t < S.impacto, ll = t >= S.impacto, tl = t < S.cae ? (t - S.cristal - .3) : (S.cae - S.cristal - .3) + (Math.min(t, S.impacto) - S.cae) * .3 + Math.max(0, t - S.impacto);
  const salto = seg(t, S.cristal + .45, S.cae), fx = cae ? lerp(W0[0], G.x, t < S.cae ? salto * .08 : .08 + v * .92) : ll ? G.x : W0[0], fy = cae ? (t < S.cae ? 330 + Math.sin(salto * PI) * 40 : 330 * (1 - v) + Math.sin(v * PI) * 30) : ll ? 0 : 330, fz = cae ? lerp(W0[2], G.z, t < S.cae ? salto * .08 : .08 + v * .92) : ll ? G.z : W0[2];
  const rueda = seg(t, S.impacto, S.impacto + .7), gx = lerp(G.x, G.x + 60, sm(rueda)), rot = cae ? -.3 - v * .9 : ll ? -1.2 * (1 - sm(rueda)) + Math.sin(rueda * PI) * 1.4 : 0, sacude = ll ? Math.exp(-(t - S.impacto) * 5) : 0;
  const sale = sm(seg(t, S.arriba, S.arriba + 1.2)), ox = lerp(gx + 40, SAL_GE.rosa.x, sale), oz = lerp(G.z - 6, SAL_GE.rosa.z, sale), abrigo = t > S.cuello + .8;
  const ventana = cEnc(W0[0] + 40, W0[2], 1.5, -320, 70, W0[2] - 620, -40), sigue = cEnc(fx + 20, fz, 3.1, -fy - 40, 60, fz - 420, -fy * .7 - 70), golpe = cEnc(G.x + 40, G.z, 2.4, -30, 50, G.z - 420, -60),
    wide = cEnc(-600, 1250, .62, -220, 80, -160, -220), dos = cEnc(-320, 990, 1.7, -50, 60, 520, -110), ram = cuTP('ramiro', gx, G.z, 1.0, { d: 230 }), ros = cuTP('rosa', SAL_GE.rosa.x, SAL_GE.rosa.z, 1.15, { d: 220 }), marca = cEnc(-190, ALF.Z - 2, 4.2, -170, 40, ALF.Z - 340, -170);
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(ventana, .9)], [S.cristal + .3, ventana]])], [S.cae, sigue], [S.impacto, golpe], [S.arriba, t2 => camKeys(t2, [[S.arriba, wide], [S.tonto, push(wide, 1.1)]])], [S.tonto, ros], [S.cuac, ram], [S.nodiga, ros], [S.no, ram], [S.cuello, dos], [S.marca, marca]]);
  if (sacude > .01) cam = { ...cam, x: cam.x + Math.sin(t * 71) * 18 * sacude, y: cam.y + Math.cos(t * 59) * 14 * sacude };
  camSet(cam); fill('#000');
  drawAlmaFuera(t, { neon: 0, lit: 1, rain: 0, dawn: 0, items: put_ => {
    if (t < S.cristal + .45) return;
    const fr = ramTP(t, { spy: abrigo, fedora: true, wide: cae || win(t, S.tonto, S.cuac), sad: win(t, S.pensado, S.no), angry: cae && v > .6, blink: blinkAt(t, 1) }), fo = { wide: cae || t < S.tonto + .4, worry: win(t, S.tonto, S.no), sad: win(t, S.pensado, S.cuello), happy: t > S.cuello + .4 };
    if (cae || (ll && rueda < 1)) { const yy = ll ? 0 : fy; actor(put_, 'ramiro', fr, ll ? gx : fx, yy, fz, { rot, shadow: ll }); actor(put_, 'rosa', fo, (ll ? gx : fx) + 16, yy + 30, fz - 1, { rot: rot * .9, shadow: false, after: () => { const p = PJ((ll ? gx : fx) + 16, -yy - 34, fz - 2), s = PS(fz); ctx.fillStyle = 'rgba(196,170,120,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 17 * s, 9 * s, rot, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(150,120,80,.9)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(); } }); return; }
    vecTP(put_, t, 'ramiro', fr, gx, G.z, { flip: true, after: () => { vendaGE('ramiro', fr, gx, 0, G.z, { flip: true }); if (abrigo) placaTP(gx + 4, 20, G.z - 1, 1); } });
    vecTP(put_, t, 'rosa', fo, ox, oz, { flip: false, after: () => { if (!abrigo) { const p = PJ(ox + 26, -6, oz - 1), s = PS(oz); ctx.fillStyle = 'rgb(196,170,120)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 26 * s, 8 * s, .1, 0, TAU); ctx.fill(); } } });
  }, fx: t2 => { fuegoFueraGE(t2, 1);
    /* la ventana revienta: la bola de fuego que sale, el destello y los cristales */ const b = t2 - S.cristal - .3; if (b > 0 && b < 2.4) { const p = PJ(...W0), s = PS(W0[2]), r = (60 + b * 260) * s * (t2 < S.cae ? 1 : .6); const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(255,230,160,${(.9 * clamp(1 - b / 1.6)).toFixed(3)})`); g.addColorStop(.5, `rgba(255,120,40,${(.6 * clamp(1 - b / 1.8)).toFixed(3)})`); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); fuegoGE(t2, W0[0], W0[1] + 60, W0[2] - 20, 260, 200 * clamp(1.6 - b), 1, 77, { direct: true }); }
    cristalesVueloGE(t2, S.cristal + .3, W0, tl);
    /* las chispas que caen con ellos */ if (cae) brasasGE(t2, fx, -fy - 60, fz - 4, 120, -160, .9, 16, 31);
    /* el golpe: polvo y agua del charco */ const a = t2 - S.impacto; if (a > 0 && a < 1.6) { const s = PS(G.z); for (let k = 0; k < 3; k++) { const r = (a * 260 - k * 50); if (r <= 0) continue; const c = PJ(G.x + 20, -2, G.z); ctx.strokeStyle = `rgba(220,214,206,${(.6 * (1 - a / 1.6)).toFixed(3)})`; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], r * s, r * .25 * s, 0, 0, TAU); ctx.stroke(); }
      for (let i = 0; i < 26; i++) { const an = -PI * hsh(i, 21), vv = 160 + hsh(i, 22) * 260, q = PJ(G.x + 20 + Math.cos(an) * vv * a, -(Math.sin(-an) * vv * a - 500 * a * a), G.z + (hsh(i, 23) - .5) * 80); if (-(Math.sin(-an) * vv * a - 500 * a * a) > 0) continue; ctx.fillStyle = `rgba(200,210,226,${(.85 * (1 - a / 1.6)).toFixed(3)})`; ctx.fillRect(q[0] - 2 * s, q[1] - 2 * s, 4 * s, 4 * s); }
      humoGE(t2, G.x + 20, -10, G.z, 160, 120 + a * 80, clamp(1 - a / 1.6), 51, [150, 140, 136], 8); }
    gotaQuemadaGE(-190, -170, ALF.Z - 2, 22, 1, { ember: .6 + .3 * Math.sin(t2 * 5) });
  } });
  if (t > S.impacto - .05 && t < S.impacto + .9) onomaGO(t, S.impacto - .05, '¡PLAF!', .5, .42, '255,226,110');
  if (cae) { /* cámara lenta: bandas de cine y un poco de desenfoque de color */ const k = sm(clamp((t - S.cae) / .4)) * (1 - sm(clamp((t - S.impacto + .3) / .3))); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${(.9 * k).toFixed(3)})`; ctx.fillRect(0, 0, W, H * .09 * k); ctx.fillRect(0, H * (1 - .09 * k), W, H * .09 * k); ctx.restore(); T0(); }
  postFx(t, { tone: [255, 220, 200], vig: .55 }); fadeTo('#fff', (1 - seg(t, S.A, S.A + .5)) * .9); if (ll) fadeTo('#fff', Math.exp(-(t - S.impacto) * 9) * .7); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- LO NORMAL: la cadena de cubos, la centralita ahumada, el amanecer y el reloj ---------- */
const CAD_GE = { x0: -3900, x1: -150, z: 880, gente: ['tito', 'pipa', 'clemencia', 'teo', 'valeria', 'hortensia', 'anselmo', 'bruno', 'carmen', 'mateo', 'ines', 'ivan', 'tetera', 'lola', 'severino', 'cicero'] };
function sceneCadenaGE(t) { T_TP = t; SOL.on = 0; const S = QCAD, C = CAD_GE, dawn = sm(seg(t, S.amanecer - 1, S.amanecer + 3)), fuegoK = 1 - sm(seg(t, S.A, S.amanecer + 2)) * .92, cau = sm(seg(t, S.caudal, S.caudal + 2.4)), lin = sm(seg(t, S.lina, S.lina + 1.8)), lx = lerp(1000, 400, lin);
  const R = { x: 170, z: 1010 }, Ro = { x: 270, z: 1020 }, Pr = { x: -330, z: 990 }, Ta = { x: -470, z: 1030 };
  const wide = cEnc(-120, 1000, .62, -260, 80, -320, -220), cad = cEnc(-650, C.z, 1.25, -60, 60, 300, -120), bei = cuTP('beige', -1000, 760, .95, { d: 280 }), bar = cuTP('secamanos', 360, 900, .9, { d: 300 }), tem = cuTP('tempano', -640, 770, .9, { d: 260 }),
    cau_ = cEnc(-160, 1060, 1.6, -70, 60, 600, -120), clv = cuTP('clavija', -110, 1030, .85, { d: 300 }), pro = cuTP('prospero', Pr.x, Pr.z, .9, { d: 300 }), tar = cuTP('tarifa', Ta.x, Ta.z, .8, { d: 300 }), lina = cuTP('linaI', 400, 960, 1.0, { d: 240 }), dos = cEnc(290, 1000, 1.9, -60, 60, 560, -110), ros = cuTP('rosa', Ro.x, Ro.z, 1.1, { d: 230 }), ram = cuTP('ramiro', R.x, R.z, 1.0, { d: 230 });
  camSet(planoTP(t, [[S.A, wide], [S.cadena + 1.2, cad], [S.orden, bei], [S.seco, bar], [S.hielo, tem], [S.caudal, cau_], [S.ahumada, clv], [S.amanecer, t2 => camKeys(t2, [[S.amanecer, wide], [S.semanas, push(wide, 1.1)]])], [S.semanas, pro], [S.gratis, tar], [S.lina, dos], [S.bien, lina], [S.placa, dos], [S.otra, lina], [S.reloj, ram], [S.sin, lina], [S.dias, ros], [S.primero, t2 => camKeys(t2, [[S.primero, ros], [S.END, push(ros, 1.12)]])]]));
  fill('#000');
  drawAlmaFuera(t, { neon: 0, lit: fuegoK, rain: 0, dawn: dawn, items: put_ => {
    /* la cadena: cada vecino pasa el cubo al siguiente; el cubo viaja de mano en mano hacia la puerta */
    /* la cadena llega hasta fuera del plano por la izquierda: 32 vecinos; cada cubo pasa de mano en mano (0,9 s por relevo, con su pausa) */
    const N = 32, px = i => lerp(C.x0, C.x1, i / (N - 1)), pz = i => C.z + (i % 2) * 26;
    for (let i = 0; i < N; i++) { const x = px(i); if (Math.abs(x - CAM.x) > 2600) continue; const id = C.gente[(i * 7) % C.gente.length], sw = Math.sin(t * 2.2 + i * 1.2); vecTP(put_, t, id, { worry: true, legL: sw > .6 ? 1 : 0 }, x, pz(i), { flip: i % 5 === 3 }); }
    for (let j = 0; j < 11; j++) { const pos = (t / .9 + j * 3) % (N - 1), i = Math.floor(pos), f = pos - i, e = sm(clamp((f - .25) / .6)), x = lerp(px(i), px(i + 1), e) + 18, z = lerp(pz(i), pz(i + 1), e) - 4, y = -50 - Math.sin(e * PI) * 14; if (Math.abs(x - CAM.x) > 2600) continue;
      put_(z - 2, () => { const p = PJ(x, y, z - 2), s = PS(z); ctx.fillStyle = 'rgb(150,156,162)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 8 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 6 * s, p[1] + 4 * s); ctx.lineTo(p[0] - 6 * s, p[1] + 4 * s); ctx.fill(); ctx.fillStyle = 'rgba(160,210,236,.8)'; ctx.fillRect(p[0] - 7 * s, p[1] - 10 * s, 14 * s, 2 * s); ctx.strokeStyle = 'rgb(110,114,120)'; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.arc(p[0], p[1] - 10 * s, 7 * s, PI, 0); ctx.stroke(); }); }
    /* el último echa el agua al fuego de la puerta */ { const ph = (t / .9) % 1; if (ph < .5) put_(C.z - 10, () => { const a = PJ(C.x1 + 40, -60, C.z - 10), b = PJ(C.x1 + 200, -10, ALF.Z - 120), s = PS(C.z); ctx.strokeStyle = `rgba(170,214,240,${(.7 * (1 - ph * 2)).toFixed(3)})`; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - 40 * s, b[0], b[1]); ctx.stroke(); }); }
    vecTP(put_, t, 'beige', { talk: hablaTP('beige', t), happy: false }, -1000, 760, { flip: false });
    vecTP(put_, t, 'secamanos', {}, 360, 900, { flip: true });
    vecTP(put_, t, 'tempano', { wide: win(t, S.hielo, S.caudal) }, -640, 770, { flip: false, after: () => { if (t > S.hielo) { const p = PJ(-610, -50, 768), s = PS(958); ctx.fillStyle = 'rgba(200,236,250,.9)'; ctx.fillRect(p[0] - 9 * s, p[1] - 12 * s, 18 * s, 16 * s); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.strokeRect(p[0] - 9 * s, p[1] - 12 * s, 18 * s, 16 * s); } } });
    /* Don Caudal sale del humo con la centralita en brazos */ if (cau > 0) { const cz = lerp(ALF.Z - 20, 1060, cau); vecTP(put_, t, 'caudal', { ...(cau < 1 ? andarTP(t) : {}) }, -200, cz, { flip: true }); vecTP(put_, t, 'clavija', { sad: true, wide: t > S.oi, talk: hablaTP('clavija', t) }, -110, cz - 30, { y: 30, flip: true }); }
    vecTP(put_, t, 'prospero', { sash: true, sad: true }, Pr.x, Pr.z, { flip: true }); vecTP(put_, t, 'tarifa', { happy: t > S.gratis }, Ta.x, Ta.z, { flip: true });
    /* Ramiro y Rosa en los escalones */ const fR = ramTP(t, { sad: false }); vecTP(put_, t, 'ramiro', fR, R.x, R.z, { flip: true, y: 0, after: () => { vendaGE('ramiro', fR, R.x, 0, R.z, { flip: true }); placaTP(R.x + 4, 20, R.z - 1, 1); } });
    rosaPR(put_, t, { tired: true, worry: t > S.dias }, { at: Ro, flip: false });
    if (lin > 0) vecTP(put_, t, 'linaI', { wide: win(t, S.lina, S.placa), happy: win(t, S.otra, S.reloj), sad: win(t, S.sin, S.END), ...(lin < 1 ? andarTP(t) : {}) }, lx, 960, { flip: true });
  }, fx: t2 => { fuegoFueraGE(t2, fuegoK * .7); gotaQuemadaGE(-190, -170, ALF.Z - 2, 22, 1, { ember: fuegoK * .5 }); } });
  if (win(t, S.reloj + .2, S.sin - .2)) gotaInsertoGE(t, pulsoTP(t, S.reloj + .2, S.sin - .2, .3, .3), { ember: .2 });
  postFx(t, { tone: [255, 226, 214], vig: .5 }); fadesGE(t, S); }
