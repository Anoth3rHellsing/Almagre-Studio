/* =====================================================================
   LAS GOTERAS SON ETERNAS · EL ESTANQUE Y EL CUARTEL (Ups; el sobre N.º 8; el montaje técnico; Sin civiles)
   ===================================================================== */
const YA_GE = (z, fn) => fn();   /* «put» que dibuja en el acto (para lo que ya va ordenado) */
/* el chapoteo de un salto al agua en (x, y, z) a partir de t0 */
function chapoteoGE(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > 1.6 || z - CAM.z < 20) return; const s = PS(z);
  for (let i = 0; i < 3; i++) { const r = (a * 160 - i * 30) * k; if (r <= 0) continue; const p = PJ(x, y, z); ctx.strokeStyle = `rgba(236,246,250,${.7 * (1 - a / 1.6)})`; ctx.lineWidth = Math.max(.8, 2 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * s, r * .25 * s, 0, 0, TAU); ctx.stroke(); }
  if (a < .7) for (let i = 0; i < 18; i++) { const an = -PI * hsh(i, 5), v = 120 + hsh(i, 6) * 160, px = x + Math.cos(an) * v * a, py = y - (Math.sin(-an) * v * a - 480 * a * a), p = PJ(px, py, z); ctx.fillStyle = `rgba(230,244,250,${.9 * (1 - a / .7)})`; ctx.fillRect(p[0] - 1.6 * s, p[1] - 1.6 * s, 3.2 * s, 3.2 * s); } }
/* ---------- UPS: el estanque, el plan lento, el plan rápido y el río ---------- */
const EST_GE = { orden: [['caudal', -620], ['rosa', -460], ['linaI', -300], ['ramiro', -140], ['beige', 20], ['secamanos', 180], ['tempano', 340], ['botones', 500]], z: 560 };
/* el camino de cada uno hasta la escotilla: orilla → salto al fondo → barro → subir por la cúpula; u 0…1 (devuelve x, y de vecTP, z, fase) */
function caminoGE(x0, u, sd) { const zEdge = EG.CZ - EG.RZ * Math.sqrt(Math.max(0, 1 - (x0 * .8 / EG.RX) ** 2)), xb = sd * 70, top = -(EG.FONDO - EG.DOMO.h);
  if (u < .18) { const v = u / .18; return [lerp(x0, x0 * .8, v), 0, lerp(EST_GE.z, zEdge - 20, v), 0]; }
  if (u < .32) { const v = (u - .18) / .14; return [x0 * .8, lerp(0, -EG.FONDO, v * v) + Math.sin(v * PI) * 40, lerp(zEdge - 20, zEdge + 110, v), 1]; }
  if (u < .82) { const v = sm((u - .32) / .5); return [lerp(x0 * .8, xb * 3.4, v), -EG.FONDO, lerp(zEdge + 110, EG.CZ - EG.DOMO.r - 20, v), 2]; }
  const v = sm((u - .82) / .18), a = lerp(PI * 1.5 + sd * .25, PI * 1.5, v), rr = EG.DOMO.r * Math.cos(v * PI / 2) + 20 * (1 - v); return [Math.cos(a) * rr, lerp(-EG.FONDO, top, Math.sin(v * PI / 2)), EG.CZ + Math.sin(a) * rr, 3]; }
function sceneEstanqueGE(t) { T_TP = t; SOL.on = 0; const S = QEST, E = EST_GE;
  const seca = sm(seg(t, S.pfff + .2, S.pfff + 1.6)), fillK = t >= S.rio ? seg(t, S.rio, S.llena + 2.0) : undefined, lv = t < S.rio ? 1 - seca : 1, vapor = pulsoTP(t, S.pfff, S.seco + 1.6, .4, 1.4), espalda = win(t, S.espalda + 1.0, S.seco + .4);
  const wyF = fillK === undefined ? 6 : lerp(EG.FONDO - 6, 6, sm(clamp((fillK - .55) / .45)));
  /* Ramiro: a la orilla, al agua, sale con el cubo, vuelve al agua; con el estanque seco, en el fondo; luego sube a la cúpula, abre la escotilla y entra el último */
  const rTo = sm(seg(t, S.bucea - .2, S.bucea + .5)), fuera = win(t, S.cubo + .3, S.carraspea + .6), enFondo = t >= S.pfff + 1.0, rx = -140, rz1 = 700, entra = 183.4 - QEST.A + S.A, cierra = seg(t, entra + .2, entra + .6);
  const sube = seg(t, S.rio + .2, S.abajo + .4), abre = seg(t, S.abajo, S.abajo + .8);
  const wide = cEnc(0, 1250, .55, 100, 120, -500, -900), orilla = cEnc(-60, 560, 1.15, -50, 70, 40, -170), beige = cuTP('beige', 20, E.z, .95, { d: 260 }), ram = cuTP('ramiro', rx, rz1, 1.0, { d: 230 }), bar = cuTP('secamanos', 180, E.z, .9, { d: 280 }), fondo = cEnc(-60, 1200, 1.0, 160, 60, 150, -650), lin = cuTP('linaI', -300, E.z, 1.0, { d: 240 }), ros = cuTP('rosa', -460, E.z, 1.15, { d: 220 }), cup = cEnc(0, 1400, 1.6, 90, 80, 700, -420), esc = cEnc(0, 1480, 3.4, 30, 60, 1180, -140);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.orilla, wide]])], [S.donde, lin], [S.perdida, ros], [S.agua, beige], [S.poreso, ros], [S.bucea, orilla], [S.cubo, t2 => camKeys(t2, [[S.cubo, orilla], [S.marzo, push(orilla, 1.05)]])], [S.marzo, beige], [S.cuac, ram], [S.carraspea, orilla], [S.espalda, bar], [S.pfff, wide], [S.seco, fondo], [S.ups, bar], [S.pi, fondo], [S.rio, wide], [S.abajo, beige], [S.bajan, cup], [S.bajan + 4.6, esc], [S.llena, t2 => camKeys(t2, [[S.llena, wide], [S.END, push(wide, 1.06)]])]]));
  fill('#000');
  drawEstanqueGE(t, { lv, fill: fillK, vapor, cupula: { hatch: abre * (1 - cierra), giro: abre * 6 + cierra * 4, luz: .7 }, items: (put_, tt, putF) => {
    let k = 0; E.orden.forEach(([id, x], i) => { if (id === 'ramiro' || id === 'linaI') return; const sd = k % 2 ? 1 : -1, st = S.abajo + .3 * k++, u = seg(t, st, st + 3.4);
      if (u >= 1) return; const f = { wide: win(t, S.pfff, S.ups + 1) || win(t, S.rio, S.abajo + .4), happy: id === 'secamanos' && win(t, S.seco, S.ups), ...(u > 0 && u < 1 ? andarTP(t + i * .1) : {}) };
      if (u <= 0) { vecTP(put_, t, id, f, x, E.z, { flip: espalda ? (x < 180) : x > 180, after: id === 'caudal' && t > S.rio ? () => vecTP(YA_GE, t, 'linaI', { wide: true }, x, E.z - 1, { y: 112, flip: false, after: () => paraguasAbiertoPR(t, x, E.z - 2, 1, {}) }) : null }); if (id === 'caudal' && t <= S.rio) vecTP(put_, t, 'linaI', { happy: false }, -300, E.z, { flip: espalda }); return; }
      const [cx, cy, cz, fase] = caminoGE(x, u, sd), lleva = id === 'caudal' ? () => vecTP(YA_GE, t, 'linaI', { wide: true }, cx, cz - 1, { y: cy + 112, flip: false }) : null;
      if (fase === 0) vecTP(put_, t, id, f, cx, cz, { flip: false, after: lleva }); else putF(cz, () => vecTP(YA_GE, t, id, f, cx, cz, { y: cy, flip: cx > 0, after: lleva }), cy); });
    if (t <= S.rio && t > S.rio - .1) {}
    /* Ramiro */ if (enFondo && t < entra) { const pr = sube > 0 ? [lerp(-480, -50, sm(sube)), lerp(-EG.FONDO, -(EG.FONDO - EG.DOMO.h), sm(clamp(sube * 1.4 - .4))), lerp(1260, EG.CZ - 20, sm(sube))] : [-480, -EG.FONDO, 1260];
      putF(pr[2], () => vecTP(YA_GE, t, 'ramiro', ramTP(t, { spy: false, fedora: true, wide: t < S.ups + 1, ...(sube > 0 && sube < 1 ? waddle(t, .12) : {}) }), pr[0], pr[2], { y: pr[1], flip: true }), pr[1]); }
    else if (!enFondo) { if (t < S.bucea + .3) vecTP(put_, t, 'ramiro', ramTP(t, { ...(rTo > 0 && rTo < 1 ? waddle(t, .12) : {}) }), rx, lerp(E.z, rz1, rTo), { flip: false });
      else if (fuera) vecTP(put_, t, 'ramiro', ramTP(t, { spy: false, fedora: true }), rx, rz1, { flip: true, after: () => { const p = PJ(rx + 26, -40, rz1 - 1), s = PS(rz1); ctx.fillStyle = 'rgb(150,156,162)'; ctx.fillRect(p[0] - 8 * s, p[1] - 10 * s, 16 * s, 14 * s); if (win(t, S.cubo + 1.2, S.marzo + .6)) { ctx.fillStyle = 'rgba(170,210,236,.85)'; ctx.fillRect(p[0] + 6 * s, p[1] - 4 * s, 4 * s, 44 * s); } } }); }
    /* las ondas de Ramiro buceando */ if (!enFondo && t > S.bucea + .3 && !fuera) put_(800, () => { const p = PJ(rx, 4, 800), s = PS(800); for (let k2 = 0; k2 < 2; k2++) { const r = ((t * 50 + k2 * 30) % 60); ctx.strokeStyle = `rgba(230,240,246,${(.5 * (1 - r / 60)).toFixed(3)})`; ctx.lineWidth = Math.max(.6, 1.4 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (20 + r) * s, (5 + r * .25) * s, 0, 0, TAU); ctx.stroke(); } });
    put_(790, () => { chapoteoGE(t, S.bucea + .35, rx, 4, 790); chapoteoGE(t, S.cubo + .1, rx, 4, 790, .6); chapoteoGE(t, S.carraspea + .6, rx, 4, 790); });
    /* los patitos: nadan; con el estanque seco, sentados en el barro; cuando vuelve el agua, flotan otra vez */ for (let i = 0; i < 3; i++) { const a = t * .25 + i * 2.1, x = 420 + Math.cos(a) * 160 + i * 30, z = 1250 + Math.sin(a) * 90, px = 380 + i * 70, pz = 1180 + i * 30;
      if (lv > .95 && fillK === undefined) actor(put_, 'patitoKF', { blink: blinkAt(t, i) }, x, -4, z, { flip: Math.sin(a) > 0, shadow: false });
      else if (fillK === undefined || wyF > EG.FONDO - 40) putF(pz, () => { actor(YA_GE, 'patitoKF', { blink: blinkAt(t, i), wide: true }, px, -EG.FONDO, pz, { flip: i % 2 === 0 }); if (i === 1 && win(t, S.pi, S.rio)) signoTP('patitoKF', {}, px, -EG.FONDO, pz, '?', 1); });
      else actor(put_, 'patitoKF', { blink: blinkAt(t, i), happy: true }, px, -wyF + 2, pz, { flip: Math.sin(t + i) > 0, shadow: false }); }
  }, fx: tt => { if (win(tt, S.pfff, S.pfff + 1.4)) { const u = seg(tt, S.pfff, S.pfff + 1.4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,190,120,${(.35 * Math.sin(u * PI)).toFixed(3)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } } });
  if (t > S.pfff - .1 && t < S.pfff + 1.2) onomaGO(t, S.pfff, '¡PFFFFF!', .5, .35, '255,200,140');
  if (t > entra + .2 && t < entra + 1.1) onomaGO(t, entra + .2, '¡CLONC!', .5, .3, '255,226,110');
  postFx(t, { tone: [236, 240, 244], vig: .35 }); fadesGE(t, S); }
/* ---------- EL CUARTEL: calientito, el cajón y el sobre N.º 8 ---------- */
const CUA_GE = { rosa: { x: -190, z: 560 }, ram: { x: 40, z: 520 }, lina: { x: -330, z: 470 }, tem: { x: 260, z: 460 }, bei: { x: 400, z: 540 }, bar: { x: 520, z: 470 } };
function sceneCuartelGE(t) { T_TP = t; SOL.on = 1; const S = QCUA, C = CUA_GE, sale = sm(seg(t, S.entra, S.entra + 2.2)), lx = lerp(CU.TUBE.x, C.lina.x, sale), lz = lerp(CU.TUBE.z - 60, C.lina.z, sale), op = sm(seg(t, S.cajon + .2, S.cajon + 1.2)), rva = sm(seg(t, S.ala - .2, S.ala + 1.2)), rx = lerp(C.ram.x, -80, rva), rz = lerp(C.ram.z, 540, rva);
  const wide = cEnc(-20, 700, .78, -130, 80, -150, -170), lin = cuTP('linaI', C.lina.x, C.lina.z, 1.0, { d: 230 }), tem = cuTP('tempano', C.tem.x, C.tem.z, .9, { d: 280 }), mesa = cEnc(-190, 630, 2.0, -70, 60, 300, -130), ros = cuTP('rosa', C.rosa.x, C.rosa.z, 1.15, { d: 220 }), dos = cEnc(-130, 560, 1.9, -60, 60, 240, -120), ram = cuTP('ramiro', C.ram.x, C.ram.z, 1.0, { d: 230 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.entra, wide]])], [S.calientito, lin], [S.grados, tem], [S.nadie, wide], [S.cajon, mesa], [S.siete, ros], [S.hicimos, ros], [S.ala, dos], [S.cafe, lin], [S.vaya, ros]]));
  fill('#000');
  drawCuartelAP(t, { night: 0, lamps: .9, placa: true, lab: { noJar: true }, screen: () => (g, w, h) => { g.fillStyle = 'rgb(6,10,12)'; g.fillRect(0, 0, w, h); }, items: (put_, tt) => {
    mesaRosa(t, op, 0);
    vecTP(put_, t, 'rosa', { sad: win(t, S.cajon2, S.ala + 1), tired: win(t, S.hicimos, S.cajon2), happy: t > S.vaya - .2 }, C.rosa.x, C.rosa.z, { flip: t > S.ala && t < S.cafe });
    const fR = ramTP(t, { wide: win(t, S.abre + .6, S.hicimos), ...(rva > 0 && rva < 1 ? waddle(t, .12) : {}) }); vecTP(put_, t, 'ramiro', fR, rx, rz, { flip: rva > 0, after: () => { vendaGE('ramiro', fR, rx, 0, rz, { flip: rva > 0 }); placaTP(rx + (rva > 0 ? 4 : -4), 20, rz - 1, 1); } });
    if (sale > 0) vecTP(put_, t, 'linaI', { happy: win(t, S.calientito, S.grados), blush: t > S.cafe, ...(sale < 1 ? andarTP(t) : {}) }, lx, lz, { flip: false });
    vecTP(put_, t, 'tempano', { wide: win(t, S.grados, S.nadie) }, C.tem.x, C.tem.z, { flip: true, after: () => termometroGE(C.tem.x - 30, -60, C.tem.z - 2, .8, 1) });
    vecTP(put_, t, 'beige', {}, C.bei.x, C.bei.z, { flip: true }); vecTP(put_, t, 'secamanos', { happy: win(t, S.calientito, S.grados) }, C.bar.x, C.bar.z, { flip: true });
    /* el vapor del secado sale todavía de las juntas del suelo */ put_(300, () => { for (const [x, z] of [[-300, 300], [120, 260], [400, 340]]) steamCols(t, { x, y: -2, z }, { n: 2, h: 90, w: 2, col: [236, 240, 244], a: .18, sway: 10 }); });
  } });
  if (win(t, S.siete - .1, S.ala)) cartaInsertoGE(t, pulsoTP(t, S.siete - .1, S.ala, .4, .4) * (win(t, S.nunca, S.hicimos + .2) ? 1 : 0) + 0, seg(t, S.abre, S.abre + 1.6));
  postFx(t, { tone: [220, 246, 240], vig: .5 }); fadesGE(t, S); }
/* ---------- EL MONTAJE: la pantalla, los planos, la centralita, Botones, el número que no existe ---------- */
const MON_GE = { corcho: { x: 330, z: 660 }, clv: { x: -420, z: 760 }, ench: { x: -560, y: 150, z: CU.ZB - 2 }, tel: { x: -200, y: 46, z: 640 } };
function pantallaGE(t, S, g, w, h) { const a = t - S.pantalla; if (a < 0) { g.fillStyle = 'rgb(6,10,12)'; g.fillRect(0, 0, w, h); return; }
  if (a < 1.2) { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${200 * hsh(i, Math.floor(t * 20))},${210 * hsh(i, 2)},${210 * hsh(i, 3)},.9)`; g.fillRect(hsh(i, Math.floor(t * 20) + 1) * w, hsh(i, Math.floor(t * 20) + 2) * h, 6, 3); } return; }
  g.fillStyle = 'rgb(16,54,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(120,220,210)'; g.font = `${h * .32}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A.G.U.A.', w / 2, h * .48);
  /* el papel con A.L.M.A. a mano que tapa el logo */ const u = sm(seg(t, S.logo + .4, S.logo + 1.4)); if (u > 0) { g.save(); g.translate(w / 2, lerp(-h * .5, h * .48, u)); g.rotate(-.05); g.fillStyle = 'rgb(240,236,222)'; g.fillRect(-w * .3, -h * .26, w * .6, h * .52); g.fillStyle = 'rgb(220,60,110)'; g.font = `700 ${h * .26}px "Caveat", cursive`; g.fillText('A.L.M.A.', 0, 0); g.fillStyle = 'rgba(200,200,190,.9)'; g.fillRect(-w * .32, -h * .3, w * .1, h * .06); g.fillRect(w * .22, -h * .3, w * .1, h * .06); g.restore(); } }
function sceneMontajeGE(t) { T_TP = t; SOL.on = 1; const S = QMON, M = MON_GE, ring = win(t, S.ring, S.noexiste - .1), enJunta = win(t, S.clic, S.vuelve);
  if (enJunta) { camSet(cEnc(-60, 600, 2.2, -150, 40, 150, -170)); fill('#000'); drawJuntaAP(t, { lamp: 1, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); put_(381, () => telefonoPQ(t, 0, 58, 380, 1, { descolgado: true })); } }); postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', Math.max(corteGE(t, S.clic), corteGE(t, S.vuelve))); return; }
  const wide = cEnc(-20, 700, .78, -130, 80, -150, -170), pant = cEnc(-20, CU.ZB - 20, 1.1, -200, 40, 300, -200), cor = cEnc(M.corcho.x, M.corcho.z, 1.5, -160, 60, 260, -170), clv = cuTP('clavija', M.clv.x, M.clv.z, .85, { d: 300 }), bot = cEnc(-20, 840, 1.6, -80, 60, 460, -130), tel = cEnc(M.tel.x, M.tel.z, 2.6, -60, 60, M.tel.z - 330, -110), ros = cuTP('rosa', -60, 780, 1.15, { d: 230 });
  camSet(planoTP(t, [[S.A, wide], [S.pantalla, pant], [S.planos, cor], [S.clavija, clv], [S.botones, bot], [S.ring, tel], [S.noexiste, clv], [S.vuelve, wide], [S.oimos, ros], [S.pongo, clv], [S.logo, pant]]));
  fill('#000');
  drawCuartelAP(t, { night: t > S.clavija ? .6 : 0, lamps: .9, placa: true, lab: { noJar: true }, screen: () => (g, w, h) => pantallaGE(t, S, g, w, h), items: (put_, tt) => {
    mesaRosa(t, 0, 0); put_(M.tel.z + 1, () => telefonoPQ(t, M.tel.x, M.tel.y, M.tel.z, .9, { ring, descolgado: t > S.noexiste - .2 }));
    vecTP(put_, t, 'rosa', { happy: t > S.oimos }, -60, 780, { flip: false, after: () => { if (t < S.planos) { const p = PJ(-30, -40, 778), s = PS(778); ctx.strokeStyle = 'rgb(170,170,176)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 16 * s, p[1] - 10 * s); ctx.stroke(); } } });
    put_(M.corcho.z + 6, () => corchoGE(t, M.corcho.x, M.corcho.z, { fotos: 0, dentro: 1 }));
    vecTP(put_, t, 'beige', { happy: t > S.planos + 1 }, M.corcho.x - 190, M.corcho.z - 40, { flip: false });
    vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), happy: t > S.pongo, wide: win(t, S.ring, S.noexiste) }, M.clv.x, M.clv.z, { flip: false });
    put_(CU.ZB - 3, () => enchufePQ(M.ench.x, M.ench.y, M.ench.z, 'A.G.U.A.', 'rgb(96,246,128)', 1)); put_(M.clv.z + 1, () => cordonPQ([M.clv.x - 10, -110, M.clv.z + 30], [M.ench.x, -M.ench.y, M.ench.z], 50, 'rgb(200,50,60)'));
    vecTP(put_, t, 'botones', { disp: '·', happy: true }, 60, 830, { flip: false });
    vecTP(put_, t, 'ramiro', ramTP(t), 200, 560, { flip: true });
  } });
  postFx(t, { tone: [220, 246, 240], vig: .5 }); fadesGE(t, S); fadeTo('#000', corteGE(t, S.vuelve)); }
/* ---------- SIN CIVILES: el corcho, el simulacro de los jueves, las tres flechas y Fermín ---------- */
const PLN_GE = { corcho: { x: 60, z: 680 }, ram: { x: -130, z: 560 }, rosa: { x: -280, z: 540 }, bei: { x: 260, z: 560 }, lina: { x: -420, z: 600 }, fer: { x: -360, z: 520 } };
function scenePlanGE(t) { T_TP = t; SOL.on = 1; const S = QPLN, P = PLN_GE, sale = sm(seg(t, S.escotilla, S.escotilla + 1.8)), oscuro = sm(seg(t, S.noche, S.noche + 1.4));
  const fotos = Math.round(16 * clamp(seg(t, S.chinchetas, S.chinchetas + 1.8))), dentro = 1 - seg(t, S.mueve + .2, S.END - .3), jueves = seg(t, S.escribe, S.escribe + 1.6), flechas = seg(t, S.uno, S.tres + 1.6), civiles = seg(t, S.sinciviles, S.sinciviles + .8);
  const wide = cEnc(-60, 720, .85, -130, 80, -100, -170), cor = cEnc(P.corcho.x, P.corcho.z, 2.0, -170, 40, 360, -180), bei = cuTP('beige', P.bei.x, P.bei.z, .95, { d: 260 }), ros = cuTP('rosa', P.rosa.x, P.rosa.z, 1.15, { d: 220 }), ram = cuTP('ramiro', P.ram.x, P.ram.z, 1.0, { d: 230 }), clv = cuTP('clavija', -470, 820, .85, { d: 300 }),
    lin = cuTP('linaI', P.lina.x, P.lina.z, 1.0, { d: 240 }), fer = cuTP('fermin', P.fer.x, P.fer.z, 1.0, { d: 240 }), dos = cEnc(-200, 600, 1.7, -60, 60, 260, -120);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.corcho, wide]])], [S.vacia, bei], [S.chinchetas, cor], [S.dentro, ros], [S.cuac, ram], [S.escotilla, wide], [S.rejilla, lin], [S.nohesido, fer], [S.jueves, lin], [S.bien, ram], [S.escribe, cor], [S.fuego, lin], [S.prueben, ros], [S.flechas, cor], [S.alguien, bei], [S.senala, cor], [S.sinciviles, cor], [S.autobus, ros], [S.temblando, fer], [S.noche, dos], [S.mueve, t2 => camKeys(t2, [[S.mueve, cor], [S.END, push(cor, 1.1)]])]]));
  fill('#000');
  drawCuartelAP(t, { night: 1, lamps: lerp(1, .45, oscuro), placa: true, lab: { noJar: true }, screen: () => (g, w, h) => { g.fillStyle = 'rgb(16,54,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(240,236,222)'; g.fillRect(w * .2, h * .22, w * .6, h * .52); g.fillStyle = 'rgb(220,60,110)'; g.font = `700 ${h * .26}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A.L.M.A.', w / 2, h * .48); }, items: (put_, tt) => {
    mesaRosa(t, 0, 0); put_(P.corcho.z + 6, () => corchoGE(t, P.corcho.x, P.corcho.z, { fotos, dentro, jueves, flechas, civiles }));
    const fR = ramTP(t, { happy: win(t, S.bien, S.escribe) }); vecTP(put_, t, 'ramiro', fR, P.ram.x, P.ram.z, { flip: win(t, S.rejilla, S.escribe), after: () => vendaGE('ramiro', fR, P.ram.x, 0, P.ram.z, {}) });
    vecTP(put_, t, 'rosa', { happy: win(t, S.prueben, S.alguien) }, P.rosa.x, P.rosa.z, { flip: false });
    if (t < S.noche + 1) vecTP(put_, t, 'beige', {}, P.bei.x, P.bei.z, { flip: true, a: 1 - oscuro });
    vecTP(put_, t, 'clavija', {}, -470, 820, { flip: false });
    if (sale > 0 && t < S.noche + 1) { const a = 1 - oscuro; vecTP(put_, t, 'linaI', { happy: true, blush: win(t, S.bien, S.escribe + 1), ...(sale < 1 ? andarTP(t) : {}) }, lerp(CU.TUBE.x, P.lina.x, sale), lerp(CU.TUBE.z, P.lina.z, sale), { flip: false, a });
      vecTP(put_, t, 'fermin', { worry: true, sweat: win(t, S.nohesido, S.autobus), ...(sale < 1 ? andarTP(t + .1) : {}) }, lerp(CU.TUBE.x + 20, P.fer.x, sale), lerp(CU.TUBE.z - 30, P.fer.z, sale), { flip: false, a, after: () => { tazaGE(t, lerp(CU.TUBE.x + 20, P.fer.x, sale) + 20, -46, lerp(CU.TUBE.z - 30, P.fer.z, sale) - 2, .8, 1, .6); } }); }
  } });
  postFx(t, { tone: [210, 230, 246], vig: .55 }); fadesGE(t, S, .8, 1.0); }
