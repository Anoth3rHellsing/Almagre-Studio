/* =====================================================================
   EL PATO QUE ME AMÓ · LAS ESCENAS DEL PRÓLOGO Y DEL ACTO I (la Junta, los títulos, la plaza, la terraza, la cabina, A.L.M.A., la radio,
   el atardecer en A.L.M.A.)
   ===================================================================== */
LOAD_MO.push(['Encendiendo A.L.M.A.…', () => { almaPaint(); calabozoPaint(); }], ['Subiendo al 4.º B de Fermín…', () => { rejillaFSPaint(); pisoPaint(); }],
  ['Poniendo las mesas de Brasa y Bruma…', () => { brumaPaint(); cocinaPaint(); }]);
/* dónde está cada cosa */
const CAB_PQ = { x: 760, z: 820 };                                   // la cabina de la plaza
const CLV_PQ = { x: 600, z: 900 };                                   // el rincón de la centralita en A.L.M.A.
const ENCH_PQ = { x: 700, y: 150, z: AL.ZB - 2 };                     // el enchufe de la pared del fondo
const TEL_PQ = { x: -90, y: 50, z: 540 };                            // el teléfono de baquelita sobre la mesa de Ramiro (T1)
const ROSA_CAM = () => cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 });
const corteFade = (t, c, d = .25) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
const fadesPQ = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* A.L.M.A. con la centralita en su rincón, el enchufe y el teléfono de la mesa. o.clavija: su cara; o.rejilla: enchufada a Rejilla (piloto rojo);
   o.sinCordon: desenchufada; o.tel: {ring, descolgado, mano} */
function almaPQ(t, o, items) { const mode = o.mode || 'dia', f = o.clavija || {};
  drawAlma(t, { mode, shaft: mode === 'dia' ? (o.shaft ?? .17) : 0, board: 1, hour: o.hour ?? 13, lamps: o.lamps ?? 0, cellOpen: 1, rain: o.rain ?? 0, tables: o.tables ?? true, items: put_ => {
    jaulaCosasPR(put_, t, { radio: o.radio ?? .2 });
    if (!o.sinClavija) { vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), ...f }, CLV_PQ.x, CLV_PQ.z, { flip: true });
      put_(AL.ZB - 3, () => enchufePQ(ENCH_PQ.x, ENCH_PQ.y, ENCH_PQ.z, o.rejilla ? 'REJILLA' : 'A.L.M.A.', o.rejilla ? 'rgb(240,64,54)' : 'rgb(96,246,128)', o.sinCordon ? 0 : 1));
      if (o.rejilla) put_(CLV_PQ.z - 2, () => { const p = PJ(CLV_PQ.x, -92, CLV_PQ.z - 2), s = PS(CLV_PQ.z); LGT(p[0], p[1], 90 * s, '255,60,50', .45); });
      if (!o.sinCordon) put_(CLV_PQ.z + 1, () => cordonPQ([CLV_PQ.x - 10, -110, CLV_PQ.z + 30], [ENCH_PQ.x, -ENCH_PQ.y, ENCH_PQ.z], 60, o.rejilla ? 'rgb(240,64,54)' : 'rgb(200,50,60)')); }
    put_(TEL_PQ.z + 1, () => telefonoPQ(t, TEL_PQ.x, TEL_PQ.y, TEL_PQ.z, .9, o.tel || {}));
    if (items) items(put_); } }); }
/* ---------- PRÓLOGO: la Junta recibe a la centralita jubilada ---------- */
function scenePrologoPQ(t) { T_TP = t; const S = QPRO, entra = sm(seg(t, S.A + .4, S.entra + 3.2)), cx = lerp(1100, 420, entra), tapada = 1 - seg(t, S.veinte, S.veinte + 1.4), off = t < S.luces + .4, anda = entra > 0 && entra < 1;
  const wide = cEnc(200, 600, 1.1, -150, 40, -200, -170), clv = cuTP('clavija', 420, 520, .85, { d: 330 }), jun = cEnc(-120, 600, 2.3, -150, 40, 160, -170);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.veinte, wide]])], [S.veinte, clv], [S.nube, jun], [S.pongo, clv], [S.nadie, jun], [S.pato, t2 => camKeys(t2, [[S.pato, jun], [S.despues, push(jun, 1.08)]])], [S.despues, clv], [S.enchufar, jun], [S.luces, clv], [S.cajon, wide]]));
  fill('#000');
  drawJuntaAP(t, { lamp: 1, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false });
    vecTP(put_, t, 'clavija', { tapada, off, talk: hablaTP('clavija', t), happy: t > S.paso, blink: win(t, S.luces + .4, S.luces + .7) }, cx, 520, { flip: false });
    for (const [dx, z, i] of [[120, 560, 0], [150, 470, 1]]) if (t < S.cajon) vecTP(put_, t, 'becario', { wide: t > S.luces, ...(anda ? andarTP(t + i * .1) : {}) }, cx + dx, z, { flip: true }); } });
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadesPQ(t, S, 1.2, .8); }
/* ---------- TÍTULOS: un teléfono negro suena en la oscuridad y el cordón escribe el título ---------- */
function sceneTitulosPQ(t) { T_TP = t; const S = QTTL, a = t - S.A, k = insK(); fill('#0b0a10');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2, cy = H * .66, s = 2.6 * k, ring = a > .8 && a < 4.2 && Math.floor(a * 2) % 2 === 0, sh = ring ? Math.sin(a * 60) * 3 * k : 0;
  /* el charco de luz y el teléfono */ { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 360 * k); g.addColorStop(0, 'rgba(255,226,170,.22)'); g.addColorStop(1, 'rgba(255,226,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.save(); ctx.translate(cx + sh, cy); ctx.fillStyle = 'rgb(22,22,26)'; ctx.beginPath(); ctx.moveTo(-60 * s, 0); ctx.lineTo(60 * s, 0); ctx.lineTo(46 * s, -44 * s); ctx.lineTo(-46 * s, -44 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(214,214,220)'; ctx.beginPath(); ctx.arc(0, -22 * s, 20 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,30,36)'; for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + .3 + (ring ? a * 4 : 0); ctx.beginPath(); ctx.arc(Math.cos(an) * 14 * s, -22 * s + Math.sin(an) * 14 * s, 3 * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(-36 * s, -58 * s, 10 * s, 16 * s); ctx.fillRect(26 * s, -58 * s, 10 * s, 16 * s);
  const lift = a > 4.6 ? sm(clamp((a - 4.6) / 1.2)) * 40 * s : 0; ctx.fillStyle = 'rgb(16,16,20)'; ctx.beginPath(); ctx.roundRect(-64 * s, -70 * s - lift, 128 * s, 18 * s, 9 * s); ctx.fill(); ctx.fillRect(-64 * s, -78 * s - lift, 26 * s, 28 * s); ctx.fillRect(38 * s, -78 * s - lift, 26 * s, 28 * s); ctx.restore();
  /* las ondas del timbre */ if (ring) for (let r = 0; r < 3; r++) { const u = ((a * 1.6) + r / 3) % 1; ctx.strokeStyle = `rgba(255,226,170,${(1 - u) * .7})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.arc(cx, cy - 40 * s, (80 + u * 260) * k, 0, TAU); ctx.stroke(); }
  /* el cordón rojo que sube y escribe el título */ const u = clamp((a - 4.8) / 2.2); if (u > 0) { ctx.strokeStyle = 'rgb(200,50,60)'; ctx.lineWidth = 6 * k; ctx.beginPath(); const n = Math.floor(u * 120); for (let i = 0; i <= n; i++) { const v = i / 120, x = cx - 64 * s + Math.sin(v * 46) * 10 * k + (v > .5 ? (v - .5) * 2 * (-W * .36) : 0), y = cy - 70 * s - lift - v * H * .32; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  const tu = clamp((a - 6.2) / 1.2); if (tu > 0) { ctx.globalAlpha = tu; ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `${150 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EL PATO QUE ME AMÓ', cx, H * .3 + (1 - tu) * 30 * k);
    ctx.font = `600 ${44 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(236,140,176)'; ctx.globalAlpha = clamp((a - 7.6) / .8); ctx.fillText('una de Ramiro Lagos', cx, H * .44); }
  ctx.globalAlpha = clamp(a / .6) * (1 - clamp((a - 4.2) / .5)); ctx.fillStyle = 'rgb(200,200,210)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('ALMAGRE STUDIOS PRESENTA', cx, H * .1);
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- la plaza: Teléfonos de Almagre ---------- */
const GENTE_PQ = [['lola', -700, 640, { phones: true }], ['pipa', -560, 560], ['tito', -500, 620], ['clemencia', -300, 560], ['tetera', 160, 700], ['hortensia', 560, 720], ['anselmo', 940, 680], ['carmen', -900, 720], ['mateo', 1060, 780], ['bruno', -420, 620]];
function scenePlazaPQ(t) { T_TP = t; SOL.on = 0; const S = QPLA, C = CAB_PQ, va = sm(seg(t, S.primera + .6, S.marca + 1.4)), px = lerp(60, C.x, va), pz = lerp(600, C.z, va), enCabina = va >= 1, tapada = 1 - seg(t, S.presenta + .4, S.presenta + 1.8), ring = win(t, S.marca + 1.6, S.fermin - .1);
  if (win(t, S.fermin - .15, S.fermin2 - .2)) { /* el 4.º B: Fermín contesta */ camSet(cEnc(-20, 545, 2.6, -80, 40, 0, -110)); fill('#000');
    drawPiso(t, { tv: 0, lamp: 1, night: 0, items: put_ => { const f = { worry: true, wide: true, sweat: true, talk: hablaTP('fermin', t) }; actor(put_, 'fermin', f, -30, 42, 545, { flip: true, after: () => auricularManoPQ('fermin', f, -30, 42, 545, { flip: true }) }); put_(430, () => telefonoPQ(t, 0, 36, 400, .9, { descolgado: true })); } });
    postFx(t, { tone: [255, 238, 220], vig: .5 }); fadeTo('#000', Math.max(corteFade(t, S.fermin - .15), corteFade(t, S.fermin2 - .2))); return; }
  const wide = cEnc(140, 760, .8, -160, 40, -200, -180), pros = cuTP('prospero', 60, 600, .8, { d: 340 }), tar = cuTP('tarifa', -420, 740, .7, { d: 340 }), clv = cuTP('clavija', -240, 700, .85, { y: 20, d: 330 }), sev = cuTP('severino', -130, 680, .9, { d: 280 }),
    cab = cEnc(C.x, C.z, 1.45, -120, 60, C.z - 440, -150), dos = cEnc(330, 620, 1.9, -70, 60, 320, -110), lin = cuTP('lina', 380, 620, 1.0, { d: 240 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.luz, wide]])], [S.luz, pros], [S.aplauso, wide], [S.tarifa, tar], [S.quien, pros], [S.factura, tar], [S.presenta, clv], [S.fe, sev], [S.primera, pros], [S.marca, cab], [S.fermin2, cab], [S.perdon, clv], [S.risas, wide], [S.lina, dos], [S.cuac, cuTP('ramiro', 280, 600, 1.0, { d: 230 })], [S.entiende, dos]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 10, items: put_ => {
    put_(C.z, () => cabinaPQ(t, C.x, C.z, { descolgado: enCabina && t > S.marca + .6, ring, manoX: -14, manoY: 70, manoZ: 0 }));
    /* la carretilla con la centralita, y su funda */ put_(700, () => box3({ x0: -340, x1: -140, y0: -20, y1: 0, z0: 660, z1: 740 }, { front: [110, 80, 50], top: [140, 104, 64], left: [90, 64, 40], right: [90, 64, 40] }));
    vecTP(put_, t, 'clavija', { tapada, happy: win(t, S.buenos, S.fe) || t > S.perdon, blink: win(t, S.presenta + 1.8, S.presenta + 2.1) }, -240, 700, { y: 20, flip: false });
    vecTP(put_, t, 'prospero', { sash: true, happy: t < S.fermin2 || t > S.risas, wide: win(t, S.fermin2, S.risas), ...(va > 0 && va < 1 ? andarTP(t) : {}) }, px, pz, { flip: va > 0 && va < 1 ? false : enCabina ? true : false, after: () => { if (enCabina && t > S.marca + .6) auricularManoPQ('prospero', {}, px, 0, pz, { flip: true }); } });
    vecTP(put_, t, 'tarifa', { happy: true }, -420, 740, {});
    vecTP(put_, t, 'severino', { card: true }, -130, 680, {});
    vecTP(put_, t, 'ramiro', ramTP(t), 280, 600, { flip: true, after: () => placaTP(284, 20, 599, 1) });
    vecTP(put_, t, 'lina', { happy: t > S.entiende, wide: win(t, S.lina, S.cuac) }, 380, 620, { flip: true, after: () => { const p = PJ(362, -20, 618), s = PS(618); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
    for (const [id, x, z, f] of GENTE_PQ) vecTP(put_, t, id, { happy: win(t, S.aplauso, S.tarifa) || win(t, S.risas, S.lina), wide: win(t, S.fermin2, S.risas), ...(f || {}) }, x, z, { flip: x > 0, y: win(t, S.aplauso, S.aplauso + 2) ? Math.max(0, Math.sin(t * 9 + x)) * 10 : 0 });
  } });
  if (ring) onomaGO(t, S.marca + 1.6 + Math.floor((t - S.marca - 1.6) / 1.2) * 1.2, '¡RIIING!', .68, .3, '255,226,120');
  postFx(t, { tone: [255, 238, 218], vig: .45 }); fadesPQ(t, S); fadeTo('#000', corteFade(t, S.fermin2 - .2)); }
/* ---------- la terraza de Brasa y Bruma: Teo y Valeria deciden intervenir ---------- */
const TER_PQ = { teo: [1165, 1150], val: [1285, 1160], tel: [1000, 1130] };
function sceneTerrazaPQ(t) { T_TP = t; SOL.on = 0; const S = QBRU, T_ = TER_PQ, des = seg(t, S.descuelga, S.descuelga + 1.2), vx = lerp(T_.val[0], T_.tel[0] + 60, sm(des));
  const wide = cEnc(1100, 1180, .9, -150, 40, 400, -170), two = cEnc(1200, 1155, 2.0, -80, 60, 450, -120), teo = cuTP('teo', ...T_.teo, 1.1, { y: 30, d: 500 }), val = cuTP('valeria', ...T_.val, 1.1, { y: 30, d: 500 }), tel = cEnc(1060, 1160, 2.4, -70, 60, 450, -120);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.nada, wide]])], [S.nada, val], [S.mira, teo], [S.lluvia, val], [S.cena, teo], [S.callado, val], [S.llamo, teo], [S.yo, val], [S.pato, two], [S.descuelga, tel]]));
  fill('#000');
  drawBruma(t, { hour: 13, mist: .18, items: put_ => {
    /* el teléfono de la terraza: un poste con su caja */ put_(BRU.TER.z0 - 2, () => { box3({ x0: T_.tel[0] - 6, x1: T_.tel[0] + 6, y0: -150, y1: -30, z0: T_.tel[1] - 6, z1: T_.tel[1] + 6 }, { front: [60, 60, 66], left: [40, 40, 46], right: [40, 40, 46] }); telefonoPQ(t, T_.tel[0], 150, T_.tel[1], .8, { descolgado: des > .5, mano: des > .5 ? [vx - 10, 90, T_.val[1] - 4] : null }); });
    vecTP(put_, t, 'teo', { happy: win(t, S.cena, S.callado) || win(t, S.llamo, S.yo), sweat: win(t, S.callado, S.llamo), sad: win(t, S.mira, S.lluvia) }, ...T_.teo, { y: 30, flip: false, zs: BRU.TER.z0 - 1 });
    vecTP(put_, t, 'valeria', { wink: win(t, S.callado, S.llamo), happy: win(t, S.pato, S.END), ...(des > 0 && des < 1 ? andarTP(t) : {}) }, vx, T_.val[1], { y: 30, flip: true, zs: BRU.TER.z0 - 1, after: () => { if (des > .5) auricularManoPQ('valeria', {}, vx, 30, T_.val[1], { flip: true }); } });
    /* dos vecinos comen en otra mesa */ vecTP(put_, t, 'ines', { happy: true }, 1480, 1160, { y: 30, flip: true, zs: BRU.TER.z0 - 1 }); vecTP(put_, t, 'ivan', {}, 1600, 1170, { y: 30, zs: BRU.TER.z0 - 1 });
  } });
  postFx(t, { tone: [255, 240, 224], vig: .42 }); fadesPQ(t, S); }
/* ---------- la cabina: la llamada cruzada ---------- */
function sceneCabinaPQ(t) { T_TP = t; SOL.on = 0; const S = QCAB, C = CAB_PQ, pasa = sm(seg(t, S.pasa - .4, S.ring + 1.6)), lx = lerp(-1300, C.x, pasa), lz = lerp(600, C.z, pasa), dentro = pasa >= 1, ring = win(t, S.ring, S.diga - .2), desc = t > S.diga - .3 && t < S.cuelga + .6;
  const wide = cEnc(0, 760, .78, -160, 40, -260, -180), cab = cEnc(C.x, C.z, 1.5, -110, 60, C.z - 440, -140), lin = cuTP('lina', C.x, C.z, 1.0, { d: 210 }), lin2 = cuTP('lina', C.x, C.z, 1.25, { d: 190 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, wide], [S.ring, push(wide, 1.06)]])], [S.ring, cab], [S.diga, lin], [S.mesa, cab], [S.el, lin], [S.palabra, cab], [S.cuelga, t2 => camKeys(t2, [[S.cuelga, lin], [S.END, lin2]])]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 13, items: put_ => {
    put_(C.z, () => cabinaPQ(t, C.x, C.z, { descolgado: desc, ring, manoX: -14, manoY: 44, manoZ: -6 }));
    const f = { wide: win(t, S.el, S.palabra) || win(t, S.ring, S.diga), blush: t > S.yo - .4, happy: win(t, S.mesa, S.el), ...(pasa > 0 && pasa < 1 ? andarTP(t) : {}) };
    vecTP(put_, t, 'lina', f, lx, lz, { flip: dentro, after: () => { if (desc) auricularManoPQ('lina', f, lx, 0, lz, { flip: true }); else { const p = PJ(lx - 18, -20, lz - 2), s = PS(lz); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } } });
    for (const [id, x, z] of [['anselmo', 940, 680], ['carmen', -600, 720], ['mateo', 300, 820]]) vecTP(put_, t, id, {}, x, z, { flip: x > 0 });
    if (t > S.yo) put_(C.z - 2, () => corazonesTP(t, C.x, -120, C.z - 2, S.yo, .5));
  } });
  if (ring) onomaGO(t, S.ring + Math.floor((t - S.ring) / 1.2) * 1.2, '¡RIIING!', .66, .28, '255,226,120');
  postFx(t, { tone: [255, 238, 218], vig: .45 }); fadesPQ(t, S); }
/* ---------- A.L.M.A.: «un caso»; la centralita le cuenta a Rosa; la llamada que se corta ---------- */
function sceneAlmaPQ(t) { T_TP = t; SOL.on = 1; const S = QALM, ring = win(t, S.ring, S.cuac0 - .2), desc = win(t, S.cuac0 - .3, S.cuelga + .4), entra = sm(seg(t, S.entra, S.entra + 1.8)), lx = lerp(200, 70, entra), lz = lerp(260, 600, entra), ring2 = win(t, S.ring2, S.digame - .2), desc2 = win(t, S.digame - .3, S.cortan - .2);
  const wide = cEnc(-60, 860, .9, -140, 70, 120, -160), ram = cuTP('ramiro', -40, 600, 1.0, { y: 30, d: 230 }), clv = cuTP('clavija', CLV_PQ.x, CLV_PQ.z, .85, { d: 330 }), ros = ROSA_CAM(), lin = cuTP('lina', 70, 600, 1.0, { d: 240 }), tel = cEnc(TEL_PQ.x, TEL_PQ.z, 2.6, -70, 60, TEL_PQ.z - 330, -90);
  camSet(planoTP(t, [[S.A, wide], [S.ring, tel], [S.cuac0, ram], [S.teo, ram], [S.cuelga, wide], [S.clav, clv], [S.cena, ros], [S.alegro + 1.2, clv], [S.entra, wide], [S.ring2, tel], [S.digame, lin], [S.ocupada, clv], [S.cortan, lin], [S.otra, ram], [S.cosas, lin]]));
  fill('#000');
  almaPQ(t, { mode: 'dia', hour: 13.3, clavija: { happy: win(t, S.clav, S.alegro) || win(t, S.ocupada, S.cortan) }, tel: { ring: ring || ring2, descolgado: desc || desc2, mano: desc ? [-50, 70, 598] : desc2 ? [50, 44, 598] : null } }, put_ => {
    vecTP(put_, t, 'ramiro', ramTP(t, {}), -40, 600, { y: 30, flip: false, after: () => { placaTP(-36, 50, 599, 1); if (desc) auricularManoPQ('ramiro', ramTP(t), -40, 30, 600, {}); } });
    rosaPR(put_, t, { tired: t > S.cena, blink: win(t, S.alegro, S.alegro + .25) });
    if (t > S.entra) { const f = { blush: t > S.cosas, happy: win(t, S.entra, S.ring2), wide: win(t, S.soy, S.corta + .3), ...(entra > 0 && entra < 1 ? andarTP(t) : {}) }; vecTP(put_, t, 'lina', f, lx, lz, { flip: entra < 1 ? false : true, after: () => { if (desc2) auricularManoPQ('lina', f, lx, 0, lz, { flip: true }); } }); }
  });
  if (ring || ring2) { const r0 = ring ? S.ring : S.ring2; onomaGO(t, r0 + Math.floor((t - r0) / 1.2) * 1.2, '¡RIIING!', .5, .32, '255,226,120'); }
  postFx(t, { tone: [255, 238, 222], vig: .5 }); fadesPQ(t, S); }
/* ---------- la cabina y la radio: Lina sale en antena ---------- */
function sceneRadioPQ(t) { T_TP = t; SOL.on = 0; const S = QRAD, C = CAB_PQ, enRadio = win(t, S.lola - .2, S.radio - .2) || win(t, S.directo - .2, S.miran - .3) || win(t, S.pato - .3, S.jaula - .3), enJaula = t > S.jaula - .3;
  if (enJaula) { SOL.on = 1; camSet(camKeys(t, [[S.jaula - .3, ROSA_CAM()], [S.END, push(ROSA_CAM(), 1.1)]])); fill('#000');
    almaPQ(t, { mode: 'dia', hour: 16.2, radio: 1, clavija: { happy: true } }, put_ => { rosaPR(put_, t, { tired: true }); });
    postFx(t, { tone: [255, 236, 214], vig: .55 }); fadeTo('#000', corteFade(t, S.jaula - .3)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); return; }
  if (enRadio) { camSet(cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 })); fill('#120c14');
    cabinaPlazaMO(t, { onAir: true, listeners: 1204, desk: { music: false, spin: false, lines: () => true, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); vecTP(put_, t, 'lola', { phones: true, happy: true, wide: win(t, S.cuacL, S.pato), talk: hablaTP('lola', t) }, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false }); } });
    postFx(t, { tone: [255, 226, 240], vig: .5 }); fadeTo('#000', Math.max(corteFade(t, S.lola - .2), corteFade(t, S.directo - .2), corteFade(t, S.pato - .3))); return; }
  const wide = cEnc(0, 760, .8, -160, 40, -260, -180), cab = cEnc(C.x, C.z, 1.5, -110, 60, C.z - 440, -140), lin = cuTP('lina', C.x, C.z, 1.0, { d: 210 }), gente = cEnc(-100, 700, 1.0, -120, 60, -150, -150);
  camSet(planoTP(t, [[S.A, cab], [S.lina, lin], [S.radio, lin], [S.miran, gente], [S.cuacL, lin], [S.plaza, wide]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 16, items: put_ => {
    put_(C.z, () => cabinaPQ(t, C.x, C.z, { descolgado: t > S.marca + .8, manoX: -14, manoY: 44, manoZ: -6 }));
    const f = { blush: true, wide: t > S.radio - .2, ...(t < S.marca + .6 ? {} : {}) }; vecTP(put_, t, 'lina', f, C.x, C.z, { flip: true, after: () => { if (t > S.marca + .8) auricularManoPQ('lina', f, C.x, 0, C.z, { flip: true }); } });
    const mira = t > S.miran; for (const [id, x, z] of [['anselmo', -300, 660], ['carmen', -700, 720], ['mateo', 100, 800], ['tetera', -500, 600], ['hortensia', 300, 700], ['pipa', -120, 560], ['tito', 40, 600], ['severino', -860, 640]]) vecTP(put_, t, id, { wide: mira, happy: t > S.plaza }, x, z, { flip: !mira ? x > 0 : false, after: mira && id === 'pipa' ? () => signoTP('pipa', {}, x, 0, z, '!', 1) : null });
  } });
  postFx(t, { tone: [255, 236, 214], vig: .45 }); fadeTo('#000', Math.max(1 - seg(t, S.A, S.A + .8), corteFade(t, S.radio - .2), corteFade(t, S.miran - .3))); }
/* ---------- A.L.M.A. al atardecer: la nota por línea interna; Rosa empuja a Lina ---------- */
function sceneRosaPQ(t) { T_TP = t; SOL.on = 1; const S = QROS, sale = sm(seg(t, S.carta + 1.2, S.carta + 3.0)), lin = sm(seg(t, S.lina, S.lina + 1.8)), lva = sm(seg(t, S.plan + 1.2, S.sola + 2.0)), lx = lerp(lerp(260, -610, lin), 260, lva), lz = lerp(lerp(300, 890, lin), 300, lva), anda = (lin > 0 && lin < 1) || (lva > 0 && lva < 1);
  const wide = cEnc(-60, 860, .9, -140, 70, 120, -160), clv = cuTP('clavija', CLV_PQ.x, CLV_PQ.z, .85, { d: 330 }), ros = ROSA_CAM(), dos = cEnc(-610, 960, 1.9, -70, 60, 640, -120), li = cuTP('lina', -610, 890, 1.0, { d: 240 }), sola = push(ROSA_CAM(), 1.15);
  camSet(planoTP(t, [[S.A, wide], [S.carta, clv], [S.lee + .6, ros], [S.lina, wide], [S.novoy, li], [S.porque, ros], [S.aqui, li], [S.mesa, ros], [S.mira, dos], [S.usted, li], [S.plan, ros], [S.sola, t2 => camKeys(t2, [[S.sola, sola], [S.END, push(sola, 1.1)]])]]));
  fill('#000');
  almaPQ(t, { mode: 'dia', hour: 18, shaft: .1, radio: t < S.carta ? 1 : .2, clavija: { happy: win(t, S.carta, S.lee), wide: win(t, S.mesa, S.plan) } }, put_ => {
    /* la nota sale de la rendija de la centralita y llega a la jaula (la lleva un becario de A.L.M.A.: Botones, por la línea interna) */
    if (sale > 0) { const nx = lerp(CLV_PQ.x - 40, -600, sale), nz = lerp(CLV_PQ.z - 10, 1000, sale), ny = lerp(90, 60, sale); if (sale < 1) vecTP(put_, t, 'botones', { disp: 'PB', ...andarTP(t) }, nx + 30, nz + 10, { flip: true, after: () => notaPQ(nx, ny, nz - 2, 1) }); else put_(1000 + 1, () => notaPQ(-600, 60, 999, 1)); }
    rosaPR(put_, t, { tired: win(t, S.lee, S.lina) || t > S.plan, happy: win(t, S.mesa, S.plan), blink: win(t, S.coche, S.coche + .25), wide: win(t, S.lee, S.lee + .8) });
    if (t > S.lina) vecTP(put_, t, 'lina', { sad: win(t, S.novoy, S.ve), happy: win(t, S.ve, S.usted), blush: win(t, S.ve, S.plan), ...(anda ? andarTP(t) : {}) }, lx, lz, { flip: lva > 0 ? false : lin < 1 ? false : true, after: () => { const p = PJ(lx - 18, -20, lz - 2), s = PS(lz); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
  });
  postFx(t, { tone: [255, 208, 170], vig: .55 });
  notaInsertoPQ(t, pulsoTP(t, S.lee + .4, S.coche + 2.6, .3, .3));
  fadesPQ(t, S, .8, 1.0); }
