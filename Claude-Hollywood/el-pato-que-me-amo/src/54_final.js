/* =====================================================================
   EL PATO QUE ME AMÓ · ACTOS II Y III: la cena, la noche en A.L.M.A., la carrera bajo la lluvia, la cabina, la centralita enchufada
   en Almagre, el epílogo en la cocina, la Junta y el cartel
   ===================================================================== */
const CEN_PQ = { ram: [-125, 425], lina: [125, 425], mesa: SALA_B.MESAS[1] };
/* ---------- la cena en la sala de Brasa y Bruma ---------- */
function sceneCenaPQ(t) { T_TP = t; SOL.on = 0; const S = QCEN, M = CEN_PQ, corren = sm(seg(t, S.corren, S.corren + 2.2)), rx = lerp(M.ram[0], -60, corren), rz = lerp(M.ram[1], 140, corren), lx = lerp(M.lina[0], 60, corren), lz = lerp(M.lina[1], 150, corren), levanta = t > S.levanta;
  const wide = cEnc(0, 420, 1.1, -100, 60, 110, -140), ojo = cEnc(370, SALA_B.ZB, 2.3, -160, 40, SALA_B.ZB - 480, -170), ram = cuTP('ramiro', ...M.ram, 1.0, { d: 220 }), lin = cuTP('lina', ...M.lina, 1.0, { d: 230 }), dos = cEnc(0, 420, 2.0, -70, 60, 240, -110), ram2 = cuTP('ramiro', ...M.ram, 1.2, { d: 200 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.ella, wide]])], [S.ella, ojo], [S.sientan, wide], [S.caso, ram], [S.que, lin], [S.teo, ram], [S.cena, lin], [S.nadie, ram], [S.pausa, dos], [S.ya, lin], [S.piensa, dos], [S.espere, lin], [S.otro, lin], [S.cruza, ram2], [S.carta, lin], [S.cuac, ram2], [S.levanta, dos], [S.antes, lin], [S.sabia, lin], [S.corra, ram], [S.corren, wide]]));
  fill('#000');
  drawBrasaSala(t, { hour: 21, items: put_ => {
    put_(SALA_B.ZB - 2, () => { const z = SALA_B.ZB - 1, [a, b] = SALA_B.PUERTA; if (t < S.sientan + .4 || win(t, S.levanta, S.END)) { ojoBueyPQ('teo', { sweat: true, wide: t > S.ella }, (a * 3 + b) / 4, -160, z - 3); ojoBueyPQ('valeria', { wide: true }, (a + b * 3) / 4, -160, z - 3); } });
    const rf = ramTP(t, { nohat: false, angry: win(t, S.cruza, S.cuac + .6) }); vecTP(put_, t, 'ramiro', { ...rf, ...(corren > 0 && corren < 1 ? waddle(t) : {}) }, rx, rz, { flip: corren > 0 ? true : false, after: () => placaTP(rx + 4, 20, rz - 1, 1) });
    const lf = { blush: win(t, S.que, S.nadie + 1), sad: win(t, S.ya, S.piensa + 1) || win(t, S.sabia, S.corra), wide: win(t, S.espere, S.cuac) || win(t, S.carta, S.levanta), happy: win(t, S.corra, S.corren) || win(t, S.sientan, S.caso), ...(corren > 0 && corren < 1 ? andarTP(t) : {}) };
    vecTP(put_, t, 'lina', lf, lx, lz, { flip: true, after: () => { const p = PJ(lx + 18, -20, lz - 2), s = PS(lz); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
    /* el camarero de la noche: Cícero no, Mateo con la bandeja; y dos mesas con vecinos */ vecTP(put_, t, 'hortensia', { happy: true }, -380, 440, { flip: false }); vecTP(put_, t, 'anselmo', {}, -300, 700, { flip: true });
  } });
  postFx(t, { tone: [255, 214, 180], vig: .55 }); fadesPQ(t, S, .8, .8); }
/* ---------- la noche en A.L.M.A.: la jaula vacía, la centralita enchufada a Rejilla, la patada que no llega, la llamada ---------- */
function sceneNochePQ(t) { T_TP = t; SOL.on = 1; NOCHE_AZUL_TP = 1; const S = QNOC, llegan = sm(seg(t, S.A, S.A + 1.6)), rx = lerp(-100, -300, llegan), rz = lerp(300, 720, llegan), lx = lerp(100, -160, llegan), lz = lerp(300, 700, llegan), gancho = seg(t, S.gancho, S.gancho + 1.0), rejilla = t < S.gancho + .6, kick = win(t, S.patada + .3, S.espere + .4), alTel = sm(seg(t, S.llama - .2, S.llama + 1.4)), rxT = lerp(-300, -60, alTel), rzT = lerp(720, 600, alTel), sale = sm(seg(t, S.corre, S.END)), enCab = win(t, S.entiendo - .3, S.corre - .1);
  if (enCab) { /* Rosa, en la cabina de la plaza, con el auricular */ NOCHE_AZUL_TP = 0; SOL.on = 0; const C = CAB_PQ; camSet(cuTP('rosa', C.x, C.z, .9, { d: 220 })); fill('#000');
    plazaSinHorizonteTP(t, { ren: 1, night: 1, hour: 23.8, lit: .5, wet: 1, rain: 1, items: put_ => { put_(C.z, () => cabinaPQ(t, C.x, C.z, { lit: 1, descolgado: true, manoX: -22, manoY: 90, manoZ: -6 })); vecTP(put_, t, 'rosa', { tired: true }, C.x, C.z, { flip: true, after: () => auricularManoPQ('rosa', {}, C.x, 0, C.z, { flip: true }) }); put_(C.z - 10, () => paraguasVerdePQ(t, C.x + 120, C.z - 10, 1.1, { gotea: true })); } });
    lluviaPQ(t, .7); postFx(t, { tone: [200, 206, 255], vig: .62 }); fadeTo('#000', Math.max(corteFade(t, S.entiendo - .3), corteFade(t, S.corre - .1))); return; }
  const wide = cEnc(-60, 860, .95, -140, 70, 120, -160), jau = cEnc(-560, 980, 2.0, -80, 50, 560, -130), clv = cuTP('clavija', CLV_PQ.x, CLV_PQ.z, .85, { d: 330 }), clvL = cEnc(CLV_PQ.x - 60, CLV_PQ.z - 20, 1.5, -90, 60, 500, -130), lin = cuTP('lina', -160, 700, 1.0, { d: 240 }), ram = cuTP('ramiro', -300, 720, 1.0, { d: 230 }), tel = cEnc(TEL_PQ.x, TEL_PQ.z, 2.4, -70, 60, TEL_PQ.z - 340, -90), ramT = cuTP('ramiro', -60, 600, 1.0, { d: 230 });
  camSet(planoTP(t, [[S.A, wide], [S.vacia, jau], [S.jaula, lin], [S.mira, jau], [S.luces, wide], [S.luces2, clvL], [S.gancho, clvL], [S.clavija, clv], [S.rejilla, lin], [S.pongo, clv], [S.patada, ram], [S.espere, lin], [S.nube, clv], [S.numero, lin], [S.enchufan, clv], [S.donde, ram], [S.puente, clv], [S.cabina, lin], [S.quien, clv], [S.toca, lin], [S.llama, tel], [S.cuac, ramT], [S.corre, wide]]));
  fill('#000');
  try { almaPQ(t, { mode: 'noche', lamps: [0, .5, 0, 0, .35], hour: 21.7, rain: 1, rejilla, sinCordon: !rejilla && t < S.END, clavija: { rojo: rejilla, off: !rejilla && t > S.gancho + 1.2 && t < S.espere, wide: win(t, S.clavija, S.pongo) || win(t, S.quien, S.toca), sad: win(t, S.nube, S.cabina), happy: t > S.toca, cruza: t < S.quien }, tel: { descolgado: t > S.llama + 1.2 && t < S.corre + .4, mano: t > S.llama + 1.2 ? [rxT - 10, 70, rzT - 2] : null } }, put_ => {
    put_(1000 + 1, () => notaPQ(-600, 60, 999, 1));
    /* el cordón de Rejilla, que Lina engancha con el paraguas y arranca */ if (gancho > 0 && gancho < 1) put_(CLV_PQ.z + 1, () => cordonPQ([CLV_PQ.x - 10, -110, CLV_PQ.z + 30], [lerp(ENCH_PQ.x, -140, gancho), -lerp(ENCH_PQ.y, 60, gancho), lerp(ENCH_PQ.z, 700, gancho)], 60 * (1 - gancho), 'rgb(240,64,54)'));
    const rX = t < S.llama - .2 ? rx : rxT, rZ = t < S.llama - .2 ? rz : rzT, rxF = lerp(rX, -40, sale), rzF = lerp(rZ, 240, sale);
    vecTP(put_, t, 'ramiro', ramTP(t, { kick, angry: win(t, S.patada, S.espere + .4), ...((llegan > 0 && llegan < 1) || (alTel > 0 && alTel < 1) || (sale > 0 && sale < 1) ? waddle(t) : {}) }), rxF, rzF, { flip: sale > 0 ? true : kick ? false : t > S.llama - .2 ? false : false, after: () => { placaTP(rxF + 4, 20, rzF - 1, 1); if (t > S.llama + 1.2 && t < S.corre + .4) auricularManoPQ('ramiro', ramTP(t), rxF, 0, rzF, {}); } });
    const lf = { wide: win(t, S.jaula, S.mira) || win(t, S.luces2, S.gancho + 1) || win(t, S.espere, S.etiqueta), sad: win(t, S.nube, S.enchufan), happy: t > S.toca, ...(llegan > 0 && llegan < 1 ? andarTP(t) : {}) };
    vecTP(put_, t, 'lina', lf, lx, lz, { flip: llegan < 1 ? false : t > S.rejilla ? false : true, after: () => { const p = PJ(lx + 14, -20, lz - 2), s = PS(lz); ctx.fillStyle = 'rgb(232,110,150)'; if (gancho > 0 && gancho < 1) { ctx.save(); ctx.translate(p[0], p[1] - 20 * s); ctx.rotate(-1.1); ctx.fillRect(-2 * s, -30 * s, 4 * s, 34 * s); ctx.restore(); } else ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
  }); } finally { NOCHE_AZUL_TP = 0; }
  if (kick) onomaGO(t, S.patada + .3, '¡…!', .4, .35, '255,236,150');
  postFx(t, { tone: [206, 212, 255], vig: .62 });
  etiquetaInsertoPQ(t, pulsoTP(t, S.etiqueta, S.numero + .6, .3, .3));
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- en paralelo: Ramiro corre bajo la lluvia; Lina, en antena ---------- */
function sceneParaleloPQ(t) { T_TP = t; SOL.on = 0; const S = QPAR, radio = win(t, S.lola - .2, S.anonima - .2) || win(t, S.verdad - .2, S.noanon - .2) || win(t, S.lola2 - .2, S.corrige - .2), alma = win(t, S.anonima - .2, S.nocena - .2) || win(t, S.bien - .2, S.verdad - .2) || win(t, S.noanon - .2, S.lola2 - .2);
  if (radio) { camSet(cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 })); fill('#120c14');
    cabinaPlazaMO(t, { onAir: true, listeners: 86, desk: { music: false, spin: false, lines: () => true, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); vecTP(put_, t, 'lola', { phones: true, happy: t > S.corrige, sad: win(t, S.verdad, S.noanon), talk: hablaTP('lola', t) }, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false }); } });
    postFx(t, { tone: [255, 226, 240], vig: .5 }); fadeTo('#000', Math.max(corteFade(t, S.lola - .2), corteFade(t, S.verdad - .2), corteFade(t, S.lola2 - .2))); return; }
  if (alma) { SOL.on = 1; NOCHE_AZUL_TP = 1; camSet(planoTP(t, [[S.A, cEnc(CLV_PQ.x - 90, CLV_PQ.z - 10, 1.6, -90, 60, 480, -130)], [S.noanon - .2, cuTP('lina', CLV_PQ.x - 150, CLV_PQ.z - 20, 1.1, { d: 230 })]])); fill('#000');
    try { almaPQ(t, { mode: 'noche', lamps: [0, .5, 0, 0, .35], hour: 23.8, rain: 1, clavija: { happy: true, auricular: false } }, put_ => { const f = { happy: t > S.bien, wide: win(t, S.anonima, S.nocena) }; vecTP(put_, t, 'lina', f, CLV_PQ.x - 150, CLV_PQ.z - 20, { flip: false, after: () => auricularManoPQ('lina', f, CLV_PQ.x - 150, 0, CLV_PQ.z - 20, {}) }); }); } finally { NOCHE_AZUL_TP = 0; }
    postFx(t, { tone: [206, 212, 255], vig: .62 }); fadeTo('#000', Math.max(corteFade(t, S.anonima - .2), corteFade(t, S.bien - .2), corteFade(t, S.noanon - .2))); return; }
  /* la calle Almagre de noche, con lluvia: Ramiro corre hacia la plaza */ const u = seg(t, S.A, S.END), rx = lerp(8300, 12300, u), lit = [];
  camSet(cuTP('ramiro', rx + 30, 640, .75, { d: 300 })); fill('#0a0c1a');
  calleSinVecinosMO(t, { sinTrafico: true, ...avenida(t, { night: 1, hotelLit: true, hotelLitP: .3, litRects: lit, radioK: 1, lights: LGF }), items: put_ => { put_(CA.ZF - 45, nightLayerSplit);
    vecTP(put_, t, 'ramiro', ramTP(t, { ...waddle(t, .1) }), rx, 640, { flip: false, after: () => { placaTP(rx + 4, 20, 639, 1); empapadoPQ('ramiro', ramTP(t), rx, 0, 640, t); } });
    /* las salpicaduras de los pasos */ put_(641, () => { const p = PJ(rx - 10, 0, 641), s = PS(641); for (let i = 0; i < 5; i++) { const w = (t * 6 + i / 5) % 1; ctx.fillStyle = `rgba(200,220,250,${.7 * (1 - w)})`; ctx.fillRect(p[0] - 10 * s + (hsh(i, 2) - .5) * 30 * s * w, p[1] - w * 18 * s, 2 * s, 2 * s); } }); } });
  nightLayerCompose([34, 40, 92], .72, lit); lluviaPQ(t, .8); postFx(t, { tone: [206, 212, 255], vig: .6 });
  fadeTo('#000', Math.max(1 - seg(t, S.A, S.A + .8), corteFade(t, S.nocena - .2), corteFade(t, S.corrige - .2))); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- la cabina, a medianoche: el pato que me amó ---------- */
function scenePuentePQ(t) { T_TP = t; SOL.on = 0; const S = QPUE, C = CAB_PQ, va = sm(seg(t, S.rosa, S.rosa + 2.4)), rox = lerp(C.x + 130, C.x + 520, va), roz = lerp(C.z - 40, C.z - 20, va), llega = sm(seg(t, S.llega - .4, S.llega + 2.2)), rx = lerp(-1600, rox - 170, llega), rz = lerp(640, roz + 10, llega),
    bajo = sm(seg(t, S.paraguas + .4, S.paraguas + 2.0)), rxF = lerp(rx, rox - 70, bajo), nohat = t > S.sombrero + .6, carX = lerp(3300, -2800, sm(seg(t, S.coche, S.coche + 3.0))), doce = win(t, S.campanas, S.campanas + 2.2);
  const wide = cEnc(C.x + 200, 820, .85, -160, 40, -260, -180), dos = cEnc(rox - 90, roz, 2.4, -60, 60, roz - 260, -100), ros = cuTP('rosa', rox, roz, .9, { d: 230 }), ram = cuTP('ramiro', rox - 170, roz + 10, 1.0, { d: 220 }), ram2 = cuTP('ramiro', rox - 170, roz + 10, 1.25, { d: 200 }), lejos = cEnc(3200, 1500, 1.0, -120, 60, 300, -150), fin = cEnc(rox - 90, roz, 1.1, -120, 60, roz - 520, -140);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.rosa, wide]])], [S.llega, t2 => camKeys(t2, [[S.llega, wide], [S.resfriar, dos]])], [S.resfriar, ros], [S.pato, ram], [S.carton, ros], [S.centralita, ram], [S.valiente, ros], [S.cuac, ram], [S.eso, ros], [S.novaya, ram], [S.cabe, ros], [S.cabia, ram2], [S.sombrero, dos], [S.mintio, ram2], [S.quedese, ram2], [S.pueblo, ros], [S.pormi, ram2],
    [S.campanas, lejos], [S.quiero, ros], [S.cuac2, ram2], [S.entendido, ros], [S.pato2, ram], [S.igual, dos], [S.paraguas, t2 => camKeys(t2, [[S.paraguas, dos], [S.ring, fin]])], [S.coche, lejos], [S.coche + 2.2, t2 => camKeys(t2, [[S.coche + 2.2, fin], [S.END, push(fin, .9)]])]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, night: 1, hour: 23.9, lit: .4, wet: 1, rain: 1, items: put_ => {
    put_(C.z, () => cabinaPQ(t, C.x, C.z, { lit: 1, ring: win(t, S.ring, S.teo + .4) }));
    const rf = { tired: t < S.novaya, happy: t > S.quiero - .4 || win(t, S.cabe, S.sombrero), wide: win(t, S.llega + 1.4, S.resfriar) || win(t, S.pormi, S.campanas), ...(va > 0 && va < 1 ? andarTP(t) : {}) };
    vecTP(put_, t, 'rosa', rf, rox, roz, { flip: va > 0 && va < 1 ? false : true, after: () => { if (t > S.quiero) lagrimaTP('rosa', rf, rox, 0, roz, t - S.quiero, { vel: .4, flip: true }); } });
    put_(roz - 2, () => paraguasVerdePQ(t, rox - 20 - bajo * 30, roz - 2, 1.1, { gotea: true }));
    if (t > S.llega - .4) { const f = ramTP(t, { nohat, ...(llega > 0 && llega < 1 ? waddle(t, .1) : {}) }); vecTP(put_, t, 'ramiro', f, rxF, rz, { flip: false, after: () => { placaTP(rxF + 4, 20, rz - 1, 1); empapadoPQ('ramiro', f, rxF, 0, rz, t); if (nohat) { const p = PJ(rxF - 30, -2, rz - 8), s = PS(rz); ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 16 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(28,24,28)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 9 * s, 4 * s, 0, 0, TAU); ctx.fill(); } } }); }
    if (t > S.entendido) put_(roz - 3, () => corazonesTP(t, rox - 60, -140, roz - 3, S.entendido, .6));
    /* el coche rosa de Headline & Cover espera al fondo, y se va con las campanadas */ if (t < S.coche + 3.2) put_(1500, () => vehiculoGO(t, GOX.coche, carX, 1500, 450, { v: t > S.coche ? 600 : 0, faros: true }));
  } });
  lluviaPQ(t, bajo > .5 ? .5 : .8);
  if (doce) onomaGO(t, S.campanas + Math.floor((t - S.campanas) / .55) * .55, '¡DONG!', .5 + Math.floor((t - S.campanas) / .55) % 2 * .1, .22, '255,226,120');
  postFx(t, { tone: [200, 206, 255], vig: .6 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1)); if (t > S.END - 1.0) fadeTo('#000', seg(t, S.END - 1.0, S.END)); }
/* ---------- A.L.M.A., de madrugada: Rosa enchufa a la centralita en Almagre ---------- */
function sceneClavijaPQ(t) { T_TP = t; SOL.on = 1; NOCHE_AZUL_TP = 1; const S = QCLV, ench = seg(t, S.enchufa + .4, S.enchufa + 1.6), on = ench >= 1, R = { x: CLV_PQ.x - 170, z: CLV_PQ.z - 30 };
  const dos = cEnc(CLV_PQ.x - 100, CLV_PQ.z - 20, 1.6, -90, 60, 480, -130), ros = cuTP('rosa', R.x, R.z, .9, { d: 240 }), clv = cuTP('clavija', CLV_PQ.x, CLV_PQ.z, .85, { d: 330 }), ench_ = cEnc(ENCH_PQ.x, ENCH_PQ.z, 3.0, -150, 40, ENCH_PQ.z - 300, -150);
  camSet(planoTP(t, [[S.A, dos], [S.siete, ros], [S.jaula, ros], [S.abierta, clv], [S.triturar, clv], [S.junta, ros], [S.enchufa, ench_], [S.quien, clv], [S.cocina, ros], [S.ring, dos], [S.chef, ros], [S.chef2, dos]]));
  fill('#000');
  try { almaPQ(t, { mode: 'noche', lamps: [0, .5, 0, 0, .4], hour: .5, rain: .4, sinCordon: !on, clavija: { off: !on, sad: t < S.junta, wide: win(t, S.quien, S.cocina), happy: t > S.cocina, auricular: t > S.ring } }, put_ => {
    const rf = { happy: win(t, S.abierta, S.triturar) || t > S.junta, blink: win(t, S.siete + .3, S.siete + .55) }; vecTP(put_, t, 'rosa', rf, R.x, R.z, { flip: false, after: () => { if (t > S.ring) auricularManoPQ('rosa', rf, R.x, 0, R.z, {}); } });
    if (ench > 0 && ench < 1) put_(CLV_PQ.z + 1, () => cordonPQ([CLV_PQ.x - 10, -110, CLV_PQ.z + 30], [lerp(R.x + 40, ENCH_PQ.x, ench), -lerp(90, ENCH_PQ.y, ench), lerp(R.z, ENCH_PQ.z, ench)], 50, 'rgb(200,50,60)'));
    vecTP(put_, t, 'ramiro', ramTP(t, { nohat: true }), -120, 640, { flip: false, after: () => { placaTP(-116, 20, 639, 1); empapadoPQ('ramiro', ramTP(t, { nohat: true }), -120, 0, 640, t); } });
    vecTP(put_, t, 'lina', { happy: true }, 60, 700, { flip: false });
  }); } finally { NOCHE_AZUL_TP = 0; }
  postFx(t, { tone: [206, 212, 255], vig: .6 }); fadesPQ(t, S, 1.0, .8); }
/* ---------- EPÍLOGO: la cocina al día siguiente; la llamada para Lina ---------- */
function sceneEpilogoPQ(t) { T_TP = t; const S = QEPI, enAlma = win(t, S.alma - .2, S.fermin - .2) || win(t, S.miedo - .2, S.mucho - .2) || win(t, S.cafe - .2, S.END), enPiso = win(t, S.fermin - .2, S.miedo - .2) || win(t, S.mucho - .2, S.cafe - .2);
  if (enPiso) { SOL.on = 0; camSet(cEnc(-20, 545, 2.6, -80, 40, 0, -110)); fill('#000');
    drawPiso(t, { tv: 0, lamp: 1, night: .2, items: put_ => { const f = { worry: t < S.mucho, happy: t > S.mucho, sweat: true, mouthO: win(t, S.mucho, S.mucho + 1.2) }; actor(put_, 'fermin', f, -30, 42, 545, { flip: true, after: () => { auricularManoPQ('fermin', f, -30, 42, 545, { flip: true }); tarjetaFerminPQ(10, 70, 540, 1); } }); put_(430, () => telefonoPQ(t, 0, 36, 400, .9, { descolgado: true })); } });
    postFx(t, { tone: [255, 238, 220], vig: .5 }); fadeTo('#000', Math.max(corteFade(t, S.fermin - .2), corteFade(t, S.mucho - .2))); return; }
  if (enAlma) { SOL.on = 1; const lin = cuTP('lina', -40, 600, 1.0, { y: 30, d: 230 }), wide = cEnc(-60, 860, .9, -140, 70, 120, -160), clv = cuTP('clavija', CLV_PQ.x, CLV_PQ.z, .85, { d: 330 });
    camSet(planoTP(t, [[S.alma - .2, clv], [S.diga, lin], [S.miedo - .2, lin], [S.cafe - .2, lin], [S.sonrie, t2 => camKeys(t2, [[S.sonrie, wide], [S.END, push(wide, .94)]])]])); fill('#000');
    almaPQ(t, { mode: 'dia', hour: 18, radio: .6, clavija: { happy: true, blink: win(t, S.sonrie + 1, S.sonrie + 1.3) }, tel: { ring: win(t, S.alma, S.llamada), descolgado: t > S.diga - .3, mano: t > S.diga - .3 ? [-50, 70, 598] : null } }, put_ => {
      const f = { blush: t > S.cafe - .2, wide: win(t, S.miedo, S.mucho), happy: t > S.sonrie }; vecTP(put_, t, 'lina', f, -40, 600, { y: 30, flip: false, after: () => { if (t > S.diga - .3) auricularManoPQ('lina', f, -40, 30, 600, {}); } });
      put_(ALMA_PR.CATRE.z + 30, () => catrePR(t, ALMA_PR.CATRE.x, ALMA_PR.CATRE.z, {})); });
    if (win(t, S.alma, S.llamada)) onomaGO(t, S.alma + Math.floor((t - S.alma) / 1.2) * 1.2, '¡RIIING!', .36, .4, '255,226,120');
    postFx(t, { tone: [255, 236, 214], vig: .5 }); fadeTo('#000', Math.max(corteFade(t, S.alma - .2), corteFade(t, S.miedo - .2), corteFade(t, S.cafe - .2))); if (t > S.END - 1.0) fadeTo('#000', seg(t, S.END - 1.0, S.END)); return; }
  /* la cocina de Brasa y Bruma */ SOL.on = 0; const entra = sm(seg(t, S.A + .4, S.entra + 2.4)), rox = lerp(-760, -330, entra);
  const wide = { x: 40, y: -240, z: 0, zoom: .9, ty: -250 }, teo = cuTP('teo', -130, 395, .8, { d: 220 }), val = cuTP('valeria', 130, 395, .8, { d: 220 }), ros = cuTP('rosa', -330, 400, .8, { d: 220 }), ram = cuTP('ramiro', 520, 400, .85, { d: 220 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.vuelves, wide]])], [S.vuelves, teo], [S.ganado, ros], [S.pase, val], [S.cuac, ram], [S.cuac + 1.2, push(wide, 1.03)]]));
  fill('#aab0b8');
  drawCocina(t, { burner: () => 1, clock: () => [17, 55 + (t - S.A) * .5], items: put_ => {
    vecTP(put_, t, 'teo', { happy: t > S.ganado, wide: win(t, S.vuelves, S.ganado), ...(entra > 0 && entra < 1 ? {} : {}) }, -130, 395, { flip: false });
    vecTP(put_, t, 'valeria', { happy: true, wink: win(t, S.pase, S.cuac) }, 130, 395, { flip: true });
    vecTP(put_, t, 'rosa', { happy: true, clogs: true, ...(entra > 0 && entra < 1 ? andarTP(t) : {}) }, rox, 400, { flip: false });
    vecTP(put_, t, 'ramiro', ramTP(t), 520, 400, { flip: true, after: () => placaTP(516, 20, 399, 1) });
  } });
  postFx(t, { tone: [236, 242, 255], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); }
/* ---------- LA CITA: la sala de Brasa y Bruma, de noche; Ramiro llega con el traje del pingüino ---------- */
function sceneCitaPQ(t) { T_TP = t; SOL.on = 0; const S = QCIT, M = CEN_PQ, entra = sm(seg(t, S.entra, S.entra + 2.6)), rx = lerp(-40, M.ram[0], entra), rz = lerp(150, M.ram[1], entra), sienta = seg(t, S.sientese + 1.4, S.sientese + 2.4), rie = win(t, S.rie, S.rie + 1.6) || win(t, S.elegante, S.rosa), llora = t > S.lagos2;
  const wide = cEnc(0, 420, 1.1, -100, 60, 110, -140), ojo = cEnc(370, SALA_B.ZB, 2.3, -160, 40, SALA_B.ZB - 480, -170), ros = cuTP('rosa', M.lina[0], M.lina[1], 1.0, { d: 230 }), ram = cuTP('ramiroGala', M.ram[0], M.ram[1], 1.0, { d: 220 }), dos = cEnc(0, 420, 2.0, -70, 60, 240, -110), ramL = cuTP('ramiroGala', -60, 290, .8, { d: 140 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.entra, wide]])], [S.entra, ramL], [S.lagos, ros], [S.pinguino + 1.2, ram], [S.traje, ram], [S.pajarita, ros], [S.rie, dos], [S.parecido, ram], [S.elegante, ros], [S.rosa, ram], [S.ensayado, cuTP('ramiroGala', M.ram[0], M.ram[1], 1.3, { d: 190 })], [S.sombrero, ros], [S.sombrero + 1.2, cuTP('ramiroGala', M.ram[0], M.ram[1], 1.3, { d: 190 })], [S.lagos2, ros], [S.patitos, ram], [S.sientese, ros], [S.sientese + 2.4, dos], [S.cuac, ram], [S.copas, dos], [S.mejor, ojo], [S.fin, t2 => camKeys(t2, [[S.fin, dos], [S.END, push(wide, 1.02)]])]]));
  fill('#000');
  drawBrasaSala(t, { hour: 21.5, items: put_ => {
    put_(SALA_B.ZB - 2, () => { const z = SALA_B.ZB - 1, [a, b] = SALA_B.PUERTA; if (t > S.entra - .4) { ojoBueyPQ('teo', { happy: true, mouthO: win(t, S.shh, S.shh + 1) }, (a * 3 + b) / 4, -160, z - 3); ojoBueyPQ('valeria', { happy: true, wink: win(t, S.mejor, S.shh) }, (a + b * 3) / 4, -160, z - 3); } });
    const rf = { happy: (t > S.pajarita && t < S.rosa) || t > S.sientese, wide: win(t, S.lagos, S.pajarita) || win(t, S.quiero, S.lagos2), blink: win(t, S.rie + .3, S.rie + .55) || win(t, S.lagos2 + .4, S.lagos2 + .7) }; vecTP(put_, t, 'rosa', rf, M.lina[0], M.lina[1], { flip: true, y: rie ? Math.abs(Math.sin(t * 14)) * 4 : 0, after: () => { if (rie) signoTP('rosa', rf, M.lina[0], 0, M.lina[1], '~', .9, '255,220,150', { flip: true }); if (llora) lagrimaTP('rosa', rf, M.lina[0], 0, M.lina[1], t - S.lagos2, { vel: .4, flip: true }); } });
    if (t > S.entra - .2) vecTP(put_, t, 'ramiroGala', { feet: true, quack: hablaTP('ramiroGala', t), blink: blinkAt(t, 3) || win(t, S.respira, S.quiero), ...(entra > 0 && entra < 1 ? waddle(t) : {}) }, rx, rz, { flip: false, y: sienta > 0 ? -sienta * 2 : 0 });
    /* los corazones de Ramiro, mientras lo dice */ if (win(t, S.quiero, S.patitos + 2)) put_(rz - 2, () => corazonesTP(t, rx, -70, rz - 2, S.quiero, .5));
    if (t > S.copas) put_(M.mesa[1] - 3, () => { const p = PJ(M.mesa[0], -92, M.mesa[1] - 3), s = PS(M.mesa[1]), u = clamp((t - S.copas) / 1.2), dx = lerp(26, 8, u); for (const sd of [-1, 1]) { const q = [p[0] + sd * dx * s, p[1]]; ctx.strokeStyle = 'rgba(220,236,240,.9)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0], q[1] + 10 * s); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], 4 * s, 2 * s, 0, 0, TAU); ctx.stroke(); } });
    if (t > S.copas + 1.2) put_(M.mesa[1] - 4, () => corazonesTP(t, M.mesa[0], -120, M.mesa[1] - 4, S.copas + 1.2, .5));
    vecTP(put_, t, 'hortensia', { happy: true }, -380, 440, { flip: false }); vecTP(put_, t, 'anselmo', { happy: t > S.rie }, -300, 700, { flip: true });
  } });
  postFx(t, { tone: [255, 214, 180], vig: .55 }); fadesPQ(t, S, 1.0, 1.0); }
/* ---------- la Junta: el teléfono que no contestan ---------- */
function sceneJuntaPQ(t) { T_TP = t; const S = QJUN, ring = win(t, S.ring, S.nocontesten - .2) || win(t, S.ring2, S.pongo - .1), T_ = JAP.T;
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, cEnc(0, 600, 1.4, -150, 40, -80, -170)], [S.ring, cEnc(0, 600, 1.6, -150, 40, 0, -170)]])], [S.ring, cEnc(0, 480, 2.8, -70, 60, 170, -90)], [S.nocontesten, cEnc(0, 600, 1.75, -150, 40, 40, -170)], [S.ring2, cEnc(0, 480, 3.2, -70, 60, 190, -90)], [S.pongo + .8, cEnc(0, 600, 1.75, -150, 40, 40, -170)]])); fill('#000');
  drawJuntaAP(t, { lamp: 1, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); put_(T_.z0 + 60, () => telefonoPQ(t, 0, -T_.top, T_.z0 + 50, 1.1, { ring })); } });
  if (ring) { const r0 = t < S.nocontesten ? S.ring : S.ring2; onomaGO(t, r0 + Math.floor((t - r0) / 1.2) * 1.2, '¡RIIING!', .5, .32, '255,226,120'); }
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- el cartel ---------- */
function sceneCartelPQ(t) { T_TP = t; const S = QCAR, a = t - S.A, k = insK(); fill('#0b0a10');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a / .8); ctx.fillStyle = 'rgb(255,226,170)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${170 * k}px "Bebas Neue", sans-serif`; ctx.fillText('EL PATO QUE ME AMÓ', W / 2, H * .3);
  ctx.font = `600 ${46 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(236,140,176)'; ctx.fillText('«Por teléfono no se entiende. Hay que cruzar la plaza»', W / 2, H * .46);
  pxPantallaMO('ramiro', { spy: true, feet: true, nohat: true }, W * .42, H * .86, H * .22); pxPantallaMO('rosa', { happy: true }, W * .54, H * .86, H * .34); pxPantallaMO('lina', { happy: true }, W * .3, H * .86, H * .2); pxPantallaMO('clavija', { happy: true }, W * .7, H * .86, H * .36);
  ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillText('RAMIRO LAGOS VOLVERÁ…', W / 2, H * .94); ctx.restore(); T0();
  if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
