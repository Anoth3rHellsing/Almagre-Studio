/* =====================================================================
   ¡PROTESTO! · ACTO IV · LA SEGUNDA SESIÓN (martes 10, con lluvia): Rosa en el estrado, el alegato del fiscal, ¡PROTESTO! (el alegato
   de Ramiro con las pruebas A–D) y el veredicto (el sol vuelve en «No culpable»)
   ===================================================================== */
/* la lluvia del día: llueve hasta el veredicto; luego escampa y entra el sol */
const lluviaPR = t => 1 - seg(t, QVER.noculpable, QVER.noculpable + 2.4), solPR = t => seg(t, QVER.noculpable + .4, QVER.noculpable + 3);
/* el corte de «momento clave»: fondo de color, líneas y el personaje en grande (en pantalla) */
function corteClavePR(t, id, f, a, o = {}) { if (a < .01) return; fondoGolpePR(t, a, o.c0, o.c1); const k = insK();
  spriteEnPantallaPR(id, f, W * (o.x ?? .5), H * (o.y ?? .95), Math.max(2, Math.round((o.cell ?? 14) * k)), { flip: o.flip, a }); }
/* Ramiro en la sala: en la galería, de pie sobre el banco, cruzando el portillo o en el centro */
function ramiroSalaPR(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'ramiro', ramTP(t, f), x, z, { flip: o.flip ?? false, y: o.y ?? 0, after: () => placaTP(x + (o.flip ? -4 : 4), 20 + (o.y ?? 0), z - 1, 1) }); }
function sceneEstradoPR(t) { T_TP = t; SOL.on = 0; const S = QEST, sube = seg(t, S.estrado + .6, S.jura - .2), rx = lerp(-330, SP.TESTIGO.x, sube), rz = lerp(760, SP.TESTIGO.z, sube), tri = seg(t, S.jura - .4, S.jura + .8);
  const jz = CAMS_PR.jueza(), gen = CAMS_PR.generalBaja(), ro = CAMS_PR.testigo('rosa', .95), roCU = CAMS_PR.testigo('rosa', 1.25), fis = cuTP('trizas', 160, 900, 1.0, { d: 250, cy: 30 }), teo = CAMS_PR.teo(), ram = CAMS_PR.ramiroGal(1.1), gal = CAMS_PR.galeria();
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(gen, .95)], [S.estrado, gen]])], [S.estrado, jz], [S.estrado + 1.8, gen], [S.jura, fis], [S.pregunta + 2.6, ro], [S.pausa, t2 => camKeys(t2, [[S.pausa, ro], [S.no, roCU]])],
    [S.pausa + 1.1, teo], [S.pausa + 2.1, ram], [S.no, roCU], [S.trabajo + 1.2, gal], [S.orden, jz]]));
  fill('#000');
  const L = lluviaPR(t), gente = win(t, S.trabajo + 1.2, S.orden);
  if (win(t, S.pausa + 2.1, S.no) || gente) drawGaleriaPR(t, { hour: 10, lluvia: L, sol: 0, items: put_ => publicoGalPR(put_, t, gente ? { lola: { wide: true }, hortensia: { wide: true }, fermin: { wide: true, sweat: true }, tetera: { sad: true }, prospero: { wide: true }, ramiro: {} } : {}, { fuera: ['lina'] }) });
  else drawSalaPR(t, { hour: 10, lluvia: L, sol: 0, espaldas: true, items: put_ => {
    fielDibPR(put_, t, { mazo: mazoEnPR(t, S.orden), serio: t > S.no }); severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t);
    if (sube < 1) vecTP(put_, t, 'rosa', { ...(sube > 0 ? andarTP(t) : {}) }, rx, rz, {}); else testigoDibPR(put_, t, 'rosa', { sad: win(t, S.pausa, S.no), blink: win(t, S.pausa + 1, S.pausa + 1.4) });
    trizasDibPR(put_, t, { smug: t > S.trabajo, talk: hablaTP('trizas', t), ...(tri > 0 && tri < 1 ? andarTP(t) : {}) }, { x: lerp(SP.TRI.x, 160, tri), z: lerp(SP.TRI.z, 900, tri) });
    defensaDibPR(put_, t, { blink: win(t, S.pausa + 1, S.trabajo + 1), sad: t > S.no }, { worry: true });
  } });
  if (gente) { fielInsertoPR(t, pulsoTP(t, S.trabajo + 1.2, S.orden, .2, .3));}
  postFx(t, { tone: [214, 222, 240], vig: .55 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8));
}
function sceneAlegatoFiscalPR(t) { T_TP = t; SOL.on = 0; const S = QALF, c = { x: 120, z: 780 }, w = seg(t, S.A, S.senoria + .6);
  const fis = cuTP('trizas', c.x, c.z, .9, { d: 280, cy: 20 }), fisCU = cuTP('trizas', c.x, c.z, 1.25, { d: 220, cy: 30, sy: 120 }), gen = CAMS_PR.generalBaja(), rosa = CAMS_PR.testigo('rosa', 1.1);
  camSet(planoTP(t, [[S.A, gen], [S.senoria + .8, fis], [S.quien - 2.3, rosa], [S.quien, t2 => camKeys(t2, [[S.quien, fis], [S.conste, fisCU]])], [S.conste, fisCU]]));
  fill('#000');
  drawSalaPR(t, { hour: 10.2, lluvia: 1, sol: 0, espaldas: true, items: put_ => {
    fielDibPR(put_, t, { serio: true }); severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t); testigoDibPR(put_, t, 'rosa', { sad: true });
    trizasDibPR(put_, t, { smug: t > S.conste, talk: hablaTP('trizas', t), señala: win(t, S.quien, S.conste), ...(w > 0 && w < 1 ? andarTP(t) : {}) }, { x: lerp(160, c.x, w), z: lerp(900, c.z, w) });
    defensaDibPR(put_, t, { sad: true }, { worry: true });
  } });
  if (t > S.conste - .4) fielInsertoPR(t, seg(t, S.conste - .4, S.conste + .2));
  postFx(t, { tone: [214, 222, 240], vig: .58 });
}
/* ---------- ¡PROTESTO! ---------- */
function sceneProtestoPR(t) { T_TP = t; SOL.on = 0; const S = QPRT, cruza = seg(t, S.baja, S.uno - .2), C = SP.CENTRO, rxs = lerp(-60, C.x, cruza), rzs = lerp(380, C.z, cruza);
  const cut = win(t, S.protesto - .05, S.eco + .4), gal = CAMS_PR.galeria(), ramG = CAMS_PR.ramiroGal(1.15), jz = CAMS_PR.jueza(), juCU = CAMS_PR.juezaCU(), val = CAMS_PR.valeria(), gen = CAMS_PR.generalBaja(), cen = CAMS_PR.centro(.85), cenCU = CAMS_PR.centro(1.2),
    fis = CAMS_PR.fiscal(.9), fisCU = CAMS_PR.fiscalCU(), carta = cEnc(-390, SP.ZB, 2.6, -330, 10, SP.ZB - 400, -330), rosa = CAMS_PR.testigo('rosa', 1.1), def = CAMS_PR.defensa(), galW = cEnc(0, 860, 1.05, -90, 40, 20, -150);
  const P = [[S.A, ramG], [S.eco, galW], [S.quien, jz], [S.quien + 1.8, ramG], [S.acepta, val], [S.clin, juCU], [S.baja, gen], [S.uno, cen], [S.uno + 3.6, rosa], [S.uno + 5.2, cen], [S.art1, t2 => camKeys(t2, [[S.art1, carta], [S.tritura, push(carta, 1.12)]])],
    [S.tritura, fis], [S.dos, cenCU], [S.pA, cen], [S.pB, cen], [S.pC, cen], [S.pD, cen], [S.abrio, fisCU], [S.tres, cenCU], [S.manip, t2 => camKeys(t2, [[S.manip, cenCU], [S.manipE, push(cenCU, 1.18)]])], [S.jaula, cen], [S.gasp, galW],
    [S.protT, fisCU], [S.denT, juCU], [S.denT + 1.4, fis], [S.cuatro, cen], [S.cuatro + 4, rosa], [S.cuatro + 6, t2 => camKeys(t2, [[S.cuatro + 6, cen], [S.cuac, cenCU]])], [S.cuac, cenCU], [S.aguja, t2 => camKeys(t2, [[S.aguja, juCU], [S.END, push(juCU, 1.08)]])]];
  camSet(planoTP(t, P)); fill('#000');
  const enGal = t < S.baja && !win(t, S.quien, S.quien + 1.8) && !win(t, S.acepta, S.baja) || win(t, S.gasp, S.protT), pa = (a, b) => win(t, a, b);
  if (enGal) drawGaleriaPR(t, { hour: 10.5, lluvia: 1, sol: 0, items: put_ => publicoGalPR(put_, t, { ramiro: { chop: pa(S.protesto - .2, S.eco + 1.2), quack: hablaTP('ramiro', t) }, lola: { wide: true }, hortensia: { wide: t > S.eco }, fermin: { wide: true }, prospero: { wide: t > S.eco }, tetera: { wide: pa(S.gasp, S.protT) }, lina: { wide: pa(S.protesto, S.acepta), happy: pa(S.acepta, S.END) } }, { fuera: [], de_pie: [], pos: { ramiro: [-150, 662] } }) });
  else drawSalaPR(t, { hour: 10.5, lluvia: 1, sol: 0, portillo: pa(S.baja, S.uno) ? Math.sin(seg(t, S.baja, S.uno) * PI) : 0, items: put_ => {
    fielDibPR(put_, t, { serio: !pa(S.aguja, S.END), wide: pa(S.cuac, S.END), mazo: mazoEnPR(t, S.denT) }); severinoDibPR(put_, t, { card: true, wide: pa(S.jaula, S.cuatro) }); caudalDibPR(put_, t, { happy: t > S.pD });
    testigoDibPR(put_, t, 'rosa', { sad: t < S.tres, wide: pa(S.manip, S.cuatro), happy: false });
    const sienta = t > S.denT + 1.4, triF = { talk: hablaTP('trizas', t), tritura: pa(S.tritura, S.conciencia) ? seg(t, S.tritura, S.conciencia) : 0, señala: pa(S.conciencia, S.dos), suda: t > S.pD + 2, angry: pa(S.abrio, S.protT), wide: pa(S.jaula, S.protT), atasco: sienta, smug: false };
    trizasDibPR(put_, t, triF);
    defensaDibPR(put_, t, { happy: t > S.pB, wide: pa(S.manip, S.jaulaE) }, { happy: t > S.acepta && t < S.uno || t > S.pC });
    if (t >= S.baja) ramiroSalaPR(put_, t, { ...(cruza > 0 && cruza < 1 ? waddle(t) : {}), chop: pa(S.uno, S.uno + 1) || pa(S.pA, S.pA + 1) || pa(S.pB, S.pB + 1) || pa(S.pC, S.pC + 1) || pa(S.pD, S.pD + 1) || pa(S.manip, S.manip + 1.4) }, rxs, rzs, { flip: false });
  } });
  /* el corte de «¡PROTESTO!»: Ramiro en grande sobre el fondo de golpe */
  if (cut) corteClavePR(t, 'ramiro', { spy: true, feet: true, chop: true, quack: true }, pulsoTP(t, S.protesto - .05, S.eco + .4, .08, .3), { cell: 16, y: 1.02, c0: [255, 226, 140], c1: [214, 70, 40] });
  if (pa(S.manip, S.manip + 1.4)) lineasPR(t, .5 * pulsoTP(t, S.manip, S.manip + 1.4, .1, .4), '255,250,230');
  /* las pruebas */ for (const [k, a, b] of [['A', S.pA, S.pB - .3], ['B', S.pB, S.pC - .3], ['C', S.pC, S.pD - .3], ['D', S.pD, S.abrio + .6]]) if (pa(a, b)) { pruebaPR(t, k, pulsoTP(t, a, b, .35, .3), a, { s: .78, x: .6, y: .5 }); fielInsertoPR(t, pulsoTP(t, a, b, .35, .3)); }
  if (pa(S.aguja, S.END)) fielInsertoPR(t, pulsoTP(t, S.aguja, S.END, .4, .3), { r: 150, x: W * .5, y: H * .52 });
  postFx(t, { tone: [214, 222, 240], vig: .55 });
}
/* ---------- el veredicto ---------- */
function sceneVeredictoPR(t) { T_TP = t; SOL.on = 1; const S = QVER, L = lluviaPR(t), so = solPR(t), C = SP.CENTRO;
  const jz = CAMS_PR.jueza(), juCU = CAMS_PR.juezaCU(), gen = CAMS_PR.generalBaja(), galW = cEnc(0, 860, 1.05, -90, 40, 20, -150), def = CAMS_PR.defensa(), sev = CAMS_PR.severino(), cen = CAMS_PR.centro(.95), fisCU = CAMS_PR.fiscalCU(),
    pros = cuTP('prospero', 300, 662, .7, { d: 330, y: 0 }), vill = cEnc(-430, 960, 1.6, -100, 60, 520, -150), cau = CAMS_PR.caudal();
  camSet(planoTP(t, [[S.A, juCU], [S.mazo - .4, jz], [S.noculpable, t2 => camKeys(t2, [[S.noculpable, juCU], [S.estalla, push(juCU, 1.1)]])], [S.estalla, galW], [S.proteccion, jz], [S.tapa, def], [S.pros, pros], [S.nongrata + 1.3 - .6, sev],
    [S.nongrata, pros], [S.miran, galW], [S.miran + .8, cau], [S.planes, cen], [S.planes + 2.9, pros], [S.planes + 4.4, sev], [S.carpeta, fisCU]]));
  fill('#000');
  const fiesta = t > S.estalla, galeria = win(t, S.estalla, S.proteccion) || win(t, S.pros, S.nongrata + .7) || win(t, S.nongrata, S.miran + .8) || win(t, S.planes + 2.9, S.planes + 4.4);
  if (galeria) drawGaleriaPR(t, { hour: 11, lluvia: L, sol: so, items: put_ => publicoGalPR(put_, t, { lola: { happy: true }, hortensia: { happy: true }, fermin: { happy: true }, tetera: { happy: true }, lina: { happy: true }, clemencia: { happy: true },
      prospero: { happy: true, arms: win(t, S.nongrata, S.miran) ? 'up' : undefined }, beige: { worry: win(t, S.miran, S.planes) }, duplex: { worry: win(t, S.miran, S.planes) }, pipa: { happy: true }, tito: { happy: true } }, { fuera: ['ramiro'], de_pie: win(t, S.pros, S.planes + 4.4) ? ['prospero'] : [], pos: { prospero: [300, 600] } }) });
  else drawSalaPR(t, { hour: 11, lluvia: L, sol: so, items: put_ => {
    fielDibPR(put_, t, { mazo: mazoEnPR(t, S.mazo + .4), happy: t > S.noculpable && t < S.carpeta, serio: t < S.noculpable }); severinoDibPR(put_, t, { card: true, happy: t > S.nongrata }); caudalDibPR(put_, t, { happy: !win(t, S.miran, S.planes), worry: win(t, S.miran, S.planes) });
    testigoDibPR(put_, t, 'rosa', { happy: fiesta, wide: win(t, S.noculpable, S.estalla) });
    trizasDibPR(put_, t, { atasco: true, angry: t > S.noculpable, suda: t < S.carpeta, tritura: t > S.carpeta ? clamp((t - S.carpeta) / 1.4) : 0, talk: hablaTP('trizas', t) });
    const lev = win(t, S.tapa - 1, S.pros) ? 40 : 0; defensaDibPR(put_, t, { happy: fiesta, arms: lev ? 'up' : undefined }, { happy: fiesta, laugh: lev > 0 }, { valY: lev, valAt: lev ? { x: SP.TEO.x + 30, z: SP.TEO.z - 4 } : null });
    ramiroSalaPR(put_, t, { blink: blinkAt(t, 5) }, C.x, C.z);
  } });
  if (win(t, S.billete, S.estalla)) fielInsertoPR(t, pulsoTP(t, S.billete, S.estalla, .3, .4));
  if (win(t, S.estalla, S.proteccion)) confetiPR(t, S.estalla);
  if (win(t, S.miran, S.miran + .8)) for (const id of ['beige', 'duplex']) signoTP(id, {}, GAL_PR[id][0], 42, GAL_PR[id][1] + 2, '?', 1, '255,240,120');
  postFx(t, { tone: mixc([214, 222, 240], [255, 240, 214], so), vig: .5 });
}
/* papelitos de colores que caen sobre la galería (la fiesta del veredicto) */
function confetiPR(t, t0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = insK(); for (let i = 0; i < 70; i++) { const u = ((t - t0) * (.25 + hsh(i, 1) * .2) + hsh(i, 2) * .3), x = W * hsh(i, 3) + Math.sin(t * 2 + i) * 20 * k, y = -20 * k + u * H * 1.1;
    if (y > H) continue; ctx.fillStyle = ['rgb(236,90,120)', 'rgb(250,200,70)', 'rgb(90,180,220)', 'rgb(120,200,110)', 'rgb(250,250,240)'][i % 5]; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillRect(-5 * k, -3 * k, 10 * k, 6 * k); ctx.restore(); } ctx.restore(); T0(); }
