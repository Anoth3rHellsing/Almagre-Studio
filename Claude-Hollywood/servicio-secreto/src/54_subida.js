/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · EL TELEFÉRICO, LA LLEGADA AL BALNEARIO, LA RECEPCIÓN, EL SALÓN DE HIELO Y EL MONÓLOGO
   ===================================================================== */
const TLF = { A: 196.0, EXT: [196.0, 208.0], INT: [208.0, 230.0], PASS: [212.4, 216.6], ARR: [230.0, 236.0], END: 236.0 };
const BLN = { A: 236.0, WALK: [237.0, 245.6], DESK: [246.0, 268.0], KEY: 261.4, LOBBY: [268.0, 290.0], MAQ: [276.0, 281.6], GUARD: [282.0, 289.0], GONG: 290.0, END: 296.0 };
const SAL = { A: 296.0, TURN: 305.0, CUAC: 337.2, LOOK: 338.6, BLOW: [344.0, 346.4], FROZEN: 346.4, HIDE: [344.0, 345.4], CARRY: [356.0, 364.0], END: 364.0 };
/* ---------- el teleférico ---------- */
function sceneTeleferico(t) {
  if (t >= TLF.INT[0] && t < TLF.INT[1]) { const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
    return cabinaInt(t, ...TLF.INT, { pass: seg(t, ...TLF.PASS), wave: win(t, 213.6, 216.0), lina: { happy: t > 219, wide: win(t, 209.4, 211.6), blink: blinkAt(t, 47), ...(talk(209.4, 211.6) || talk(217.4, 219.0) || talk(220.2, 222.6) || talk(223.0, 226.0) ? { mouthO: true } : {}) },
      pen: { quack: win(t, 212.6, 213.2) || win(t, 226.6, 227.2), blink: blinkAt(t, 1), wide: win(t, 213.0, 214.0) } }); }
  const u = t < TLF.INT[0] ? seg(t, ...TLF.EXT) * .6 : .8 + seg(t, ...TLF.ARR) * .2; telefericoExt(t, u, { pass: t < TLF.INT[0] ? seg(t, 203.0, 207.6) : undefined });
  postFx(t, { tone: [255, 246, 236], vig: .45 }); fadeTo('#000', 1 - seg(t, TLF.A, TLF.A + .6)); if (t > TLF.END - .6) fadeTo('#000', seg(t, TLF.END - .6, TLF.END));
}
/* ---------- la llegada: la explanada, las bañeras, la puerta ---------- */
const PEN_F = (t, o = {}) => ({ feet: true, blink: blinkAt(t, 1), ...o, quack: o.quack || hablaPico('pinguino', t) });
function sceneLlegada(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, u = seg(t, ...BLN.WALK), path = v => [lerp(-1340, -100, v), lerp(760, 1340, v)];
  const wide = ctEnc(-500, 1400, .7, -380, 40, 0, -200), baths = cEnc(-260, 880, 2.0, -40, 70, 200, -90);
  SOL.on = 0; camSet(t < 239.0 ? camKeys(t, [[BLN.A, push(wide, .94)], [239.0, wide]]) : t < 244.6 ? baths : wide);
  const [rx, rz] = path(u), [lx, lz] = path(clamp(u - .06)), mv = u > 0 && u < 1;
  drawBalnearioExt(t, { snow: .25, station: { spin: 0 },
    items: put_ => { if (u < 1) { actor(put_, 'pinguino', PEN_F(t, mv ? waddle(t) : {}), rx, 0, rz, { flip: false }); actor(put_, 'linaI', { ...(mv ? walk(t, .26) : {}), happy: true, blink: blinkAt(t, 47) }, lx - 60, 0, lz - 20, { flip: false }); }
      posMark('becarioA', -520, 20, 860, 30); } });
  POS.becarioA = POS.becarioA ?? H * .5;
  postFx(t, { tone: [255, 244, 232], vig: .45 }); fadeTo('#000', 1 - seg(t, BLN.A, BLN.A + .5)); if (t > BLN.WALK[1] - .3 && t < BLN.WALK[1] + .4) fadeTo('#fff', 1 - Math.abs(t - BLN.WALK[1] - .05) / .35 * .9);
}
/* ---------- la recepción y el vestíbulo ---------- */
const RCP = { x: -620, y: 72, z: 690 }, R_DESK = { x: -400, z: 440 }, L_DESK = { x: -290, z: 450 };
function ramiroBL(t) { if (t < BLN.LOBBY[0]) return { x: R_DESK.x, z: R_DESK.z, f: PEN_F(t, { quack: win(t, 263.0, 263.6) || win(t, 273.2, 273.8) || win(t, 286.0, 286.6), wide: win(t, 264.2, 265.4) }), flip: true };
  const P = [[BLN.LOBBY[0], R_DESK.x, R_DESK.z], [271.0, -620, 860], [274.6, -620, 860], [276.0, 420, 950], [282.0, 420, 950], [284.0, 520, 1100], [290.0, 520, 1100], [293.6, -180, 820], [296.0, -180, 820]];
  const r = route(t, P); return { x: r.x, z: r.z, f: PEN_F(t, { ...(r.moving ? waddle(t) : {}), quack: win(t, 273.2, 273.8) || win(t, 286.0, 286.6) }), flip: r.dir < 0 }; }
function linaBL(t) { if (t < BLN.LOBBY[0]) return { x: L_DESK.x, z: L_DESK.z, f: { happy: win(t, 257.0, 259.0), wide: win(t, 264.2, 266.6), blink: blinkAt(t, 47) }, flip: true };
  const P = [[BLN.LOBBY[0] + .3, L_DESK.x, L_DESK.z], [271.2, -500, 820], [274.8, -500, 820], [276.2, 700, 950], [282.2, 700, 950], [284.2, 420, 1120], [290.2, 420, 1120], [293.8, -320, 830], [296.0, -320, 830]];
  const r = route(t, P); return { x: r.x, z: r.z, f: { ...(r.moving ? walk(t, .26) : {}), happy: win(t, 270.6, 272.6), wide: win(t, 276.0, 279.0) || win(t, 283.4, 285.0), blink: blinkAt(t, 47) }, flip: r.dir < 0 }; }
function sceneRecepcion(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, R = ramiroBL(t), L = linaBL(t);
  const desk = cEnc(-480, 560, 2.6, -50, 60, 60, -90), lobby = x => cEnc(x, 900, 1.3, -80, 40, -200, -120), maq = cEnc(SLH.DOME.x - 20, SLH.DOME.z, 3.4, -100, 60, 420, -130), guard = cEnc(560, 1080, 1.8, -120, 40, 300, -120), gong = cEnc(0, 1000, 1.0, -120, 40, -300, -150);
  SOL.on = 0; camSet(t < BLN.LOBBY[0] ? desk : t < BLN.MAQ[0] ? lobby(lerp(-500, 200, seg(t, BLN.LOBBY[0], BLN.MAQ[0]))) : t < BLN.MAQ[1] ? push(maq, 1 + seg(t, ...BLN.MAQ) * .08) : t < BLN.GUARD[1] ? guard : gong);
  drawSalonHielo(t, { win: 'tarde', sled: { lights: false }, door: { open: 0 },
    desk: () => { const c = elencoCanvas('cubito', { tie: true, talk: talk(247.0, 249.6) || talk(250.0, 251.2) || talk(255.6, 256.8) || talk(259.0, 262.8) || talk(264.2, 265.2), wide: win(t, 264.2, 265.4), blink: blinkAt(t, 33) }), cell = pxCell('cubito', RCP.z), [fx, fy] = pxFoot(RCP.x, RCP.y, RCP.z); pxBlit(c, fx, fy, cell, {}); posMark('cubito', RCP.x, RCP.y, RCP.z, 40);
      if (t > BLN.KEY - .6 && t < BLN.KEY + .2) { const p = PJ(SLH.DESK.x1 - 40, SLH.DESK.top - 14, SLH.DESK.z0 + 30), s = PS(SLH.DESK.z0); LGF(p[0], p[1], 30 * s, '255,240,180', .6); } },
    items: put_ => {
      actor(put_, 'pinguino', R.f, R.x, 0, R.z, { flip: R.flip }); actor(put_, 'linaI', L.f, L.x, 0, L.z, { flip: L.flip });
      if (t > BLN.KEY && t < BLN.LOBBY[0]) put_(L.z - 1, () => { const p = PJ(L.x - 16, -30, L.z - 1), s = PS(L.z); ctx.fillStyle = 'rgb(214,180,90)'; ctx.fillRect(p[0] - 1 * s, p[1], 2 * s, 10 * s); ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(p[0] - 5 * s, p[1] + 9 * s, 10 * s, 7 * s); });
      /* el portero: un cubito grande junto a la puerta de la cámara */
      actor(put_, 'cubito', { angry: true, talk: talk(283.4, 285.0), blink: blinkAt(t, 35) }, SLH.X - 80, 0, (SLH.DOOR.z0 + SLH.DOOR.z1) / 2 - 40, { k: 2.0, flip: true, h: 90 });
      /* los huéspedes en albornoz cruzan hacia los sillones al sonar el gong */
      const gu = seg(t, BLN.GONG + .4, BLN.END); SLH.CHAIRS.forEach(([x, z], i) => { const sx = lerp(-700 + i * 60, x, gu), sz = lerp(560 + i * 20, z - 40, gu); if (t > BLN.GONG) actor(put_, 'becarioA', { ...(gu > 0 && gu < 1 ? walk(t + i * .1, .3) : {}), blink: blinkAt(t, i + 40) }, sx, 0, sz, { flip: false }); });
    } });
  postFx(t, { tone: [236, 246, 255], vig: .45 }); fadeTo('#000', 1 - seg(t, BLN.DESK[0], BLN.DESK[0] + .4));
  if (t > BLN.END - .5) fadeTo('#000', seg(t, BLN.END - .5, BLN.END));
}
function sceneBalneario(t) { if (t < BLN.DESK[0]) return sceneLlegada(t); return sceneRecepcion(t); }
/* ---------- el salón del Profesor: el monólogo, el «cuac», el aliento y el bloque de hielo ---------- */
const R_SAL = { x: -160, z: 860 }, L_SAL = { x: -300, z: 870 }, L_HIDE = { x: -760, z: 1050 }, CAM_DOOR = { x: SPROF.X - 40, z: 1230 };
function sceneSalon(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, T = SPROF.TEMPANO, turned = t > SAL.TURN, carry = seg(t, ...SAL.CARRY);
  const tTalk = talk(306.0, 308.8) || talk(309.2, 313.6) || talk(314.0, 319.0) || talk(319.4, 322.2) || talk(322.6, 324.8) || talk(327.0, 332.0) || talk(332.4, 335.4) || talk(335.8, 336.8) || talk(338.6, 340.0) || talk(340.4, 342.8) || talk(348.0, 350.0) || talk(350.4, 353.6) || talk(354.0, 356.0);
  const tf = { t, talk: tTalk, angry: win(t, 322.6, 325.6) || win(t, 338.6, 346.4), happy: win(t, 309.2, 313.6) || win(t, 332.4, 337.0) || t > 353.6, blow: win(t, ...SAL.BLOW), wide: win(t, SAL.LOOK, 340.0), blink: blinkAt(t, 9) };
  const wide = cEnc(0, 1300, .82, -220, 40, -500, -180), tem = cEnc(T.x, T.z, 3.0, -100, 70, 800, -120), duo = cEnc(-230, 870, 3.0, -40, 70, 600, -80), chairs = cEnc(0, 1100, 1.6, -80, 60, 400, -110), blast = cEnc(-120, 1150, 1.15, -110, 50, 0, -140), carryC = x => cEnc(x, 1150, 1.3, -80, 50, 200, -120);
  SOL.on = 0; camSet(t < SAL.TURN - 1.6 ? camKeys(t, [[SAL.A, push(wide, .95)], [SAL.TURN - 1.6, wide]]) : t < 318.0 ? push(tem, 1 + seg(t, SAL.TURN, 318) * .06) : t < 319.4 ? chairs : t < 326.0 ? tem : t < 336.6 ? push(tem, 1.06) : t < 338.4 ? duo : t < 343.6 ? tem : t < 349.0 ? blast : t < SAL.CARRY[0] ? cEnc(-70, 1250, 1.5, -100, 60, 300, -130) : carryC(lerp(-200, 500, carry)));
  const blk = { x: lerp(R_SAL.x, CAM_DOOR.x, carry), z: lerp(R_SAL.z, CAM_DOOR.z, carry), y: carry > 0 && carry < 1 ? 30 + Math.abs(Math.sin(t * 8)) * 4 : 0 };
  drawSalonProfesor(t, { sled: { lights: t > 327 }, door: { open: win(t, 361.0, 364.0) ? 1 : 0 }, console: { lever: win(t, 327, 332) ? 1 : 0 },
    refl: [['pinguino', PEN_F(t), R_SAL.x, R_SAL.z], ['linaI', {}, L_SAL.x, L_SAL.z], ['tempano', { t }, T.x, T.z, .3]].filter((r, i) => (i !== 0 || t < SAL.FROZEN) && (i !== 2 || turned)), frost: Math.max(0, 1 - Math.abs(t - 345.4) / 1.2) * .6,
    tempano: () => { if (turned) { const f = elencoCanvas('tempano', tf), cell = pxCell('tempano', T.z), [fx, fy] = pxFoot(T.x, 0, T.z); pxShadow('tempano', T.x, T.z, 0, { w: 26 }); pxBlit(f, fx, fy, cell, { flip: t > 343.6 && t < 347 }); posMark('tempano', T.x, 0, T.z, 150); }
      else { const c = silCanvas('tempano', {}, 'rgb(40,50,80)'), cell = pxCell('tempano', T.z), [fx, fy] = pxFoot(T.x, 0, T.z); pxBlit(c, fx, fy, cell, {}); posMark('tempano', T.x, 0, T.z, 150); } },
    items: put_ => {
      SPROF.CHAIRS.forEach(([x, z], i) => put_(z - 1, () => { const c = elencoCanvas('becarioA', { blink: blinkAt(t, i + 40), wide: win(t, 322.6, 326.0) || win(t, SAL.LOOK, 341.0), happy: win(t, 312.0, 313.6) }), cell = pxCell('becarioA', z), [fx, fy] = pxFoot(x, 30, z); pxBlit(c, fx, fy, cell, { crop: 13, flip: i > 1 }); posMark('becarioA', x, 30, z, 30); }));
      /* Ramiro: de pie, el «cuac», luego helado en su bloque (y se lo llevan) */
      if (t < SAL.FROZEN) actor(put_, 'pinguino', PEN_F(t, { quack: win(t, SAL.CUAC, SAL.CUAC + .6), wide: win(t, 340.4, SAL.FROZEN) }), R_SAL.x, 0, R_SAL.z, { flip: false });
      else if (carry < 1) put_(blk.z - .3, () => { bloqueHielo(t, 'pinguino', PEN_F(t, { wide: true }), blk.x, blk.y, blk.z, { w: 66, h: 78 }); posMark('pinguino', blk.x, blk.y, blk.z, 46); });
      if (carry > 0 && carry < 1) for (const dx of [-50, 50]) actor(put_, 'cubito', { ...walk(t, .2), blink: blinkAt(t, dx) }, blk.x + dx, 0, blk.z - 30, { flip: false });
      if (t > SAL.FROZEN && carry === 0) for (const [i, dx] of [[0, -150], [1, 150]].entries()) { const u = seg(t, 352.0 + i * .3, 355.6); actor(put_, 'cubito', { ...(u > 0 && u < 1 ? walk(t, .2) : {}), blink: blinkAt(t, i) }, lerp(dx < 0 ? -800 : 700, blk.x + dx * .33, u), 0, blk.z - 30, { flip: dx > 0 }); }
      /* Lina: se esconde detrás del pato de hielo */
      const hu = seg(t, ...SAL.HIDE); actor(put_, 'linaI', { ...(hu > 0 && hu < 1 ? walk(t, .2) : {}), wide: win(t, SAL.CUAC, 346) || t > 356, sad: win(t, 343.0, 344.0), blink: blinkAt(t, 47) }, lerp(L_SAL.x, L_HIDE.x, hu), 0, lerp(L_SAL.z, L_HIDE.z, hu), { flip: hu > 0 && hu < 1 });
    },
    fx: () => { if (win(t, ...SAL.BLOW)) { const m = toPx(PJ(T.x, -88, T.z - 2)), r = toPx(PJ(R_SAL.x, -24, R_SAL.z)); aliento(t, m, r, sm(seg(t, SAL.BLOW[0], SAL.BLOW[0] + .4)) * (1 - seg(t, SAL.BLOW[1] - .3, SAL.BLOW[1])), { w: 1.2 }); } } });
  postFx(t, { tone: [236, 244, 255], vig: .5 }); fadeTo('#000', 1 - seg(t, SAL.A, SAL.A + .5)); if (t > SAL.END - .6) fadeTo('#000', seg(t, SAL.END - .6, SAL.END));
}
