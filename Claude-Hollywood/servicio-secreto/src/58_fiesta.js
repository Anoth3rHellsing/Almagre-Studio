/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · LA FIESTA DEL PRIMER HIELO (el clímax), EL EPÍLOGO Y LOS CRÉDITOS
   ===================================================================== */
const FIE = { A: 490.0, LAND: [500.0, 505.6], SLED: [507.0, 512.0], COUNT: [514.6, 518.0], BLAST: 518.0, SHIELD: [517.6, 526.0], QG: [520.6, 524.4], FACE: [524.4, 530.0], THROW: [530.4, 532.0], BREATH: [534.0, 536.2], JUMP: [534.3, 535.5], SLIDE: [536.2, 537.8],
  HOOK: [538.6, 540.2], OPEN: 540.2, WEDGE: 541.6, BEEP: [542.0, 572.0], THAW: [544.0, 551.0], CAKE: [552.0, 572.0], END: 572.0 };
const EPS = { A: 572.0, ROSA: [586.0, 596.0], CARD: 596.0, END: 604.0 };
const CRED = { A: 604.0, END: 620.0 };
const SLED_X = t => lerp(-3900, -1500, eio(seg(t, ...FIE.SLED))), SLED_Z = 640, TEMP_X = t => SLED_X(t) - 110;
/* la ola de escarcha: 0…1 por posición x (avanza desde el cañón; se va al abrir la puerta) */
const frio = (t, x) => { const f = clamp(((t - FIE.BLAST) * 1300 - (x + 1240)) / 400 + .2), b = 1 - clamp((t - FIE.THAW[0] - (x + 2000) / 2000) / 2.4); return t < FIE.BLAST ? 0 : Math.min(f, b); };
const frioG = t => t < FIE.BLAST ? 0 : Math.min(clamp((t - FIE.BLAST) / 2.6), 1 - seg(t, ...FIE.THAW));
/* los patinadores: vueltas sobre el hielo (función de t); al helarse se quedan quietos donde estaban */
const SKATERS = [['tito', -700, 1080, 260, .5, 0], ['pipa', -250, 1180, 200, .6, 1.5], ['fermin', 150, 1020, 180, .45, 3], ['teo', 520, 1160, 240, .55, 4.4], ['nora', -1050, 1250, 160, .4, 2.2], ['ivan', 900, 1300, 200, .5, .7], ['ines', 300, 1420, 220, .35, 5.1]];
function skaterPos(t, S) { const [id, cx, cz, r, w, ph] = S, tt = Math.min(t, FIE.BLAST + (cx + 1240) / 1300 + .3) - (t > FIE.THAW[0] ? 0 : 0), a = tt * w + ph; return { id, x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r * .35, flip: Math.sin(a) > 0 }; }
function fiestaGente(put_, t, o = {}) {
  for (const S of SKATERS) { const P = skaterPos(t, S), fz = frio(t, P.x), f = { blink: fz > .5 ? false : blinkAt(t, P.x), happy: fz < .5 && !o.sad, wide: fz > .9, legL: fz > .5 ? 1 : (Math.floor(t * 3 + P.x) % 2) }; if (P.id === 'fermin') f.wide = fz < .5;
    put_(P.z - .3, () => { pxShadow(P.id, P.x, P.z, 0); congelaDraw(P.id, f, P.x + (P.id === 'fermin' && fz < .5 ? trem(t, 1) : 0), 0, P.z, fz, { flip: P.flip }); posMark(P.id, P.x, 0, P.z, ALTO[P.id] ?? 60); }); }
  const fzV = frio(t, EQ.STALL.x); put_(EQ.STALL.z - 100, () => { congelaDraw('valeria', { happy: fzV < .5, blink: blinkAt(t, 8) }, EQ.STALL.x - 40, 0, EQ.STALL.z - 100, fzV, { flip: true }); posMark('valeria', EQ.STALL.x - 40, 0, EQ.STALL.z - 100, 80); });
  const fzP = frio(t, EQ.BRAZIER.x + 120); put_(EQ.BRAZIER.z - 20, () => { congelaDraw('prospero', { happy: fzP < .5, blink: blinkAt(t, 12), talk: o.prosTalk }, EQ.BRAZIER.x + 140, 0, EQ.BRAZIER.z - 20, fzP, { flip: true }); posMark('prospero', EQ.BRAZIER.x + 140, 0, EQ.BRAZIER.z - 20, 110); });
}
function ramiroFI(t) {
  if (t < FIE.LAND[0]) return null;
  if (t < FIE.LAND[1]) { const u = seg(t, ...FIE.LAND); return { x: lerp(-1400, -420, u), y: Math.max(0, lerp(700, 0, u * 1.1)), z: 860, f: PEN_F(t, { wide: true }), umb: true }; }
  if (t < FIE.FACE[0]) return { x: -420, z: 860, f: PEN_F(t, { wide: win(t, FIE.SLED[0], 512) }), umb: win(t, ...FIE.SHIELD), flip: t > FIE.SLED[0] };
  if (t < FIE.FACE[0] + 1.6) { const u = seg(t, FIE.FACE[0], FIE.FACE[0] + 1.6); return { x: lerp(-420, -900, u), z: lerp(860, 760, u), f: PEN_F(t, waddle(t)), flip: true }; }
  if (t < FIE.BREATH[0]) return { x: -900, z: 760, f: PEN_F(t, { angry: true, quack: win(t, 529.8, 530.4) }), flip: true, termo: t < FIE.THROW[1] };
  if (t < FIE.SLIDE[0]) { const u = seg(t, ...FIE.JUMP); return { x: -900, y: hop(u, 90), z: 760, f: PEN_F(t, { wide: true, kick: u > 0 && u < 1 }), flip: true }; }
  if (t < FIE.SLIDE[1]) { const u = seg(t, ...FIE.SLIDE); return { x: lerp(-900, -1380, u), z: lerp(760, 560, u), f: PEN_F(t, { wide: true }), flip: true, rot: PI / 2 * clamp(u * 5) * (1 - clamp((u - .8) * 5)) }; }
  if (t < FIE.CAKE[0] + 8) return { x: -1380, z: 560, f: PEN_F(t, { quack: win(t, 564.6, 565.2), wide: win(t, FIE.OPEN, 542) }), flip: t < FIE.WEDGE + .5 };
  return { x: -1300, z: 560, f: PEN_F(t, { happy: true, quack: win(t, 564.6, 565.2) }), flip: true };
}
function linaFI(t) {
  if (t < FIE.LAND[0]) return null;
  if (t < FIE.LAND[1]) { const u = seg(t, ...FIE.LAND); return { x: lerp(-1480, -520, u), y: Math.max(0, lerp(720, 0, u * 1.1)), z: 860, f: { happy: true, blink: blinkAt(t, 47) } }; }
  if (t < FIE.HOOK[0] - 2) return { x: -540, z: 860, f: { wide: win(t, FIE.SLED[0], 514) || win(t, FIE.BLAST, 526), happy: win(t, 505.6, 507), blink: blinkAt(t, 47) }, flip: t > FIE.SLED[0], shield: win(t, ...FIE.SHIELD) };
  if (t < FIE.HOOK[0]) { const u = seg(t, FIE.HOOK[0] - 2, FIE.HOOK[0]); return { x: lerp(-540, -1500, u), z: lerp(860, 540, u), f: { ...walk(t, .2) }, flip: true }; }
  return { x: -1500, z: 540, f: { wide: win(t, FIE.HOOK[0], 542), happy: t > 553 && t < 556 || t > 562, blink: blinkAt(t, 47) }, flip: t < FIE.CAKE[0], hook: win(t, ...FIE.HOOK) };
}
function sceneFiesta(t) {
  if (t >= FIE.QG[0] && t < FIE.QG[1]) return sceneCuartelHelado(t);
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, R = ramiroFI(t), L = linaFI(t), sx = SLED_X(t), tx = TEMP_X(t), fg = frioG(t), open = t > FIE.OPEN, warm = seg(t, ...FIE.THAW);
  const tTalk = talk(509.2, 511.8) || talk(514.6, 517.6) || talk(525.0, 527.0) || talk(527.4, 529.6) || talk(533.0, 534.0) || talk(540.6, 541.6) || talk(543.0, 544.8) || talk(551.0, 552.4) || talk(555.6, 559.2) || talk(559.6, 562.0) || talk(568.0, 570.4);
  const tf = { t, talk: tTalk, open, warm, angry: win(t, 524.4, 538.6) || win(t, 540.6, 545), blow: win(t, ...FIE.BREATH) || win(t, FIE.BLAST, FIE.BLAST + 2), wide: win(t, FIE.OPEN, 541.6) || win(t, 543.0, 545), sad: win(t, 548, 562), happy: t > 566 || win(t, 509.2, 512) || win(t, 525, 530), blink: blinkAt(t, 9) };
  const wide = cEnc(-100, 1400, .55, -200, 40, -1000, -300), group = cEnc(-150, 1080, 1.5, -60, 60, 200, -110), land = cEnc(-460, 860, 2.4, -60, 70, 420, -90), sled = cEnc(sx + 150, SLED_Z, 1.3, -150, 60, -300, -160), temC = cEnc(tx, SLED_Z, 3.0, -170, 70, 250, -180), duel = cEnc(-1100, 720, 1.5, -90, 70, 0, -120), door = cEnc(tx + 40, SLED_Z, 2.6, -120, 80, 200, -150), thaw = cEnc(-400, 1100, .85, -120, 40, -400, -200), cake = cEnc(-1450, 600, 2.2, -110, 60, 150, -140);
  SOL.on = 0; camSet(t < 496.0 ? camKeys(t, [[FIE.A, push(wide, .95)], [496.0, wide]]) : t < FIE.LAND[0] ? group : t < FIE.SLED[0] ? land : t < 512.0 ? sled : t < FIE.BLAST ? temC : t < FIE.QG[0] ? shake(wide, t, 1 - seg(t, FIE.BLAST, FIE.QG[0])) : t < FIE.FACE[0] + 3 ? temC : t < FIE.HOOK[0] ? duel : t < 544.0 ? door : t < 551.0 ? thaw : t < 562.0 ? door : cake);
  const shield = (L && L.shield) || (R && R.umb && t > FIE.LAND[1]);
  drawEstanque(t, { night: 1, fiesta: true, freeze: fg, snow: .25,
    items: put_ => {
      fiestaGente(put_, t, { prosTalk: talk(494.0, 496.6) || talk(512.0, 514.4) });
      put_(SLED_Z + 80, () => { const res = trineoGlaciar(t, sx, SLED_Z, { lights: true, blast: win(t, FIE.BLAST, FIE.BLAST + 6) ? 1 : 0, melt: seg(t, FIE.THROW[1], FIE.THROW[1] + 1) * (1 - seg(t, 560, 566)),
        rider: p => { const c = elencoCanvas('tempano', tf), cell = pxCell('tempano', SLED_Z), q = toPx(p); pxBlit(c, q[0], q[1], cell, {}); posMark('tempano', tx, 64, SLED_Z, 150); if (t > FIE.WEDGE) { ctx.save(); paraguasCalza(tx - 38, 84, SLED_Z - 6, 1.1); ctx.restore(); } } }); SVX.muzzle = res.muzzle; });
      if (R) { if (R.rot) put_(R.z - .3, () => { pxShadow('pinguino', R.x, R.z, 0); pxDraw('pinguino', R.f, R.x, 0, R.z, { rot: R.rot, flip: R.flip }); posMark('pinguino', R.x, 0, R.z, 40); });
        else actor(put_, 'pinguino', R.f, R.x, R.y ?? 0, R.z, { flip: R.flip, shadow: (R.y ?? 0) < 20, after: () => { if (R.termo) termo(R.x + (R.flip ? -14 : 14), 26, R.z - 1, 1, { rot: win(t, ...FIE.THROW) ? -1.2 : 0 }); } }); }
      if (L) actor(put_, 'linaI', L.f, L.x, L.y ?? 0, L.z, { flip: L.flip, shadow: (L.y ?? 0) < 20, after: () => { if (L.hook) paraguasC(L.x - 10, 40, L.z - 1, { rot: lerp(-.2, -.9, seg(t, ...FIE.HOOK)), k: 1.2 }); } });
      /* el paraguas abierto: aterrizaje (encima de los dos) y escudo contra la escarcha */
      if (R && (R.umb || shield)) put_(Math.min(R.z, L ? L.z : R.z) - 2, () => paraguas((R.x + (L ? L.x : R.x)) / 2, (R.y ?? 0) + (L ? 0 : 0), 858, [246, 120, 170]));
      /* la tarta repartida al final */
      if (t > 566.6) for (const [x, z] of [[-1700, 600], [-1240, 590], [-1900, 650], [-1050, 640]]) put_(z - 2, () => { const p = PJ(x, -40, z - 2), s = PS(z); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 6 * s, p[1] - 4 * s, 12 * s, 3 * s); ctx.fillStyle = 'rgb(246,160,190)'; ctx.fillRect(p[0] - 6 * s, p[1] - 1 * s, 12 * s, 5 * s); });
      if (t > 566.0) for (const [id, x, z, f] of [['tito', -1760, 640, { happy: true }], ['pipa', -1240, 600, { happy: true }], ['fermin', -1960, 680, { happy: true }], ['teo', -1060, 650, { happy: true }]]) { const u = seg(t, 566.0, 567.6); actor(put_, id, { ...f, blink: blinkAt(t, x), ...(u < 1 ? walk(t, .25) : {}) }, lerp(x + (x < -1500 ? -400 : 400), x, u), 0, z, { flip: x > -1500 }); }
    },
    fx: () => {
      if (win(t, FIE.BLAST, FIE.BLAST + 6) && SVX.muzzle) { const m = toPx(SVX.muzzle); aliento(t, m, [W * 1.1, m[1] + H * .1], (1 - seg(t, FIE.BLAST + 5, FIE.BLAST + 6)), { w: 3.4 }); }
      if (win(t, ...FIE.BREATH)) { const m = toPx(PJ(tx, -64 - 88, SLED_Z - 2)), r = toPx(PJ(-900, -30, 760)); aliento(t, m, r, 1 - seg(t, FIE.BREATH[1] - .3, FIE.BREATH[1]), { w: 1 }); }
      if (win(t, ...FIE.THROW) && SVX.muzzle) { const a = toPx(PJ(-900, -30, 758)), b = toPx(SVX.muzzle); chorroChoco(t, a, b, sm(seg(t, FIE.THROW[0], FIE.THROW[0] + .3))); }
      if (open && t < 556) { const d = toPx(PJ(tx, -64 - 40, SLED_Z - 4)); steamPuffs(t, d[0], d[1], 60 * PS(SLED_Z) * U, (1 - seg(t, 550, 556)), { n: 18, col: '236,246,255', rise: 1.2 }); }
      if (win(t, ...FIE.COUNT)) { const n = 10 - Math.floor((t - FIE.COUNT[0]) / (FIE.COUNT[1] - FIE.COUNT[0]) * 10); bigWord(String(Math.max(1, n)), t, FIE.COUNT[0], FIE.COUNT[1], '#ffe9a8', { y: .18, size: 50, still: true }); }
      if (fg > .02) escarcha(fg * .8);
    } });
  postFx(t, { tone: [224, 230, 255], vig: .55 }); fadeTo('#000', 1 - seg(t, FIE.A, FIE.A + .6)); if (t > FIE.END - .6) fadeTo('#000', seg(t, FIE.END - .6, FIE.END));
}
/* mientras tanto, debajo del estanque: los ojos de buey se hielan */
function sceneCuartelHelado(t) { const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, u = seg(t, ...FIE.QG);
  SOL.on = 0; camSet(ctEnc(-60, 760, 1.9, -120, 40, 0, 120));
  drawCuartel(t, { screen: () => (g, w, h) => { g.fillStyle = Math.floor(t * 3) % 2 ? 'rgb(120,20,24)' : 'rgb(60,10,14)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(255,220,220)'; g.font = '700 30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('ALERTA: EL ESTANQUE SE CONGELA', w / 2, h * .45); g.font = '700 14px "Space Mono", monospace'; g.fillText('TECHO DEL CUARTEL: −18 °C', w / 2, h * .7); }, lab: { noJar: true }, items: put_ => { actor(put_, 'rosa', { wide: true, talk: talk(522.0, 523.2), blink: blinkAt(t, 7) }, -200, 0, 720, { dx: trem(t, 1) }); actor(put_, 'tetera', { wide: true, talk: talk(523.6, 524.4), blink: blinkAt(t, 4) }, 120, 0, 700, { flip: true, dx: trem(t, 1) }); },
    fx: () => { for (const x of [-470, 450]) { const p = PJ(x, -170, CU.ZB - 2), s = PS(CU.ZB); ctx.fillStyle = 'rgba(236,246,255,.92)'; ctx.beginPath(); ctx.arc(p[0], p[1], 52 * s, 0, TAU); ctx.fill(); } } });
  escarcha(.4 + u * .5); postFx(t, { tone: [200, 236, 255], vig: .6 }); }
/* ---------- el epílogo: el estanque de día, los refrescos de Témpano, el pato que se desliza ---------- */
function sceneEpilogoS(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, su = ((t - EPS.A) * .12) % 1.4, sl = clamp(su);
  const rx = lerp(-1200, 900, sl), rz = 1050, lx = lerp(-1500, 600, clamp(su - .12)), lz = 1120;
  const wide = cEnc(-100, 1300, .8, -150, 40, -500, -220), skate = cEnc(rx - 60, 1080, 3.0, -40, 60, 820, -80), shore = cEnc(-120, 600, 2.6, -60, 60, 150, -100), stand = cEnc(1050, 560, 2.6, -80, 60, 120, -110);
  SOL.on = 0; camSet(t < 576.0 ? camKeys(t, [[EPS.A, push(wide, .95)], [576.0, wide]]) : t < 581.0 ? skate : t < EPS.ROSA[0] ? stand : t < EPS.CARD ? shore : camKeys(t, [[EPS.CARD, shore], [EPS.END, push(wide, .96)]]));
  drawEstanque(t, { night: 0, fiesta: true, dawn: true, snow: .1,
    items: put_ => {
      if (t < EPS.ROSA[0]) { put_(rz - .3, () => { pxShadow('ramiro', rx, rz, 0); pxDraw('ramiro', { ...SPYW, shades: true, quack: win(t, 579.0, 579.6) || hablaPico('ramiro', t) }, rx, 0, rz, { rot: -.16 + Math.sin(t * 3) * .05 }); posMark('ramiro', rx, 0, rz, 46); });
        actor(put_, 'linaI', { happy: true, legL: Math.floor(t * 3) % 2, blink: blinkAt(t, 47), mouthO: talk(576.4, 578.8) }, lx, 0, lz, {}); }
      else { actor(put_, 'ramiro', { ...SPYW, shades: true, quack: win(t, 590.2, 590.8) || hablaPico('ramiro', t), blink: blinkAt(t, 1) }, -60, 0, 640, { flip: true }); actor(put_, 'linaI', { happy: true, blink: blinkAt(t, 47) }, 40, 0, 650, { flip: true }); }
      actor(put_, 'rosa', { happy: true, talk: talk(587.6, 590.0), blink: blinkAt(t, 7) }, -260, 0, 600, {}); actor(put_, 'tetera', { happy: true, talk: talk(593.0, 596.0), blink: blinkAt(t, 4) }, -420, 0, 620, {});
      /* el puesto de Témpano: ahora solo refrigera */
      put_(560, () => { const x = 1100, z = 560, s = PS(z); box3({ x0: x - 120, x1: x + 120, y0: -70, y1: 0, z0: z - 40, z1: z + 40 }, { front: [150, 110, 80], top: [240, 244, 250] }); const p = PJ(x, -40, z - 41); ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(p[0] - 100 * s, p[1] - 14 * s, 200 * s, 28 * s); ctx.fillStyle = 'rgb(60,110,170)'; ctx.font = `${Math.max(3, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('REFRESCOS TÉMPANO · A 4 °C', p[0], p[1]);
        for (let i = 0; i < 6; i++) { const q = PJ(x - 90 + i * 34, -70, z - 10); ctx.fillStyle = cssc(FAROL_COL[i]); ctx.fillRect(q[0] - 5 * s, q[1] - 22 * s, 10 * s, 22 * s); ctx.fillStyle = 'rgb(240,240,236)'; ctx.fillRect(q[0] - 3 * s, q[1] - 26 * s, 6 * s, 4 * s); } });
      actor(put_, 'tempano', { t, warm: 1, happy: true, talk: talk(581.0, 585.6), blink: blinkAt(t, 9) }, 1150, 0, 640, { h: 150 });
      for (const [id, x, z] of [['fermin', 1420, 600], ['pipa', 1560, 640]]) actor(put_, id, { happy: true, blink: blinkAt(t, x) }, x, 0, z, { flip: false });
    },
    fx: () => { if (t > EPS.CARD) { const k = insK(), a = clamp((t - EPS.CARD) / .8); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,16,28,${.62 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
      insText('RAMIRO LAGOS VOLVERÁ EN', W / 2, H * .42, 40 * k, '"Bebas Neue", sans-serif', 'rgb(232,236,246)', { a }); insText('«EL PATO DE ORO»', W / 2, H * .54, 84 * k, '"Bebas Neue", sans-serif', 'rgb(250,214,96)', { a: clamp((t - EPS.CARD - .6) / .8), glow: 'rgba(255,200,80,.6)' }); } } });
  postFx(t, { tone: [255, 250, 244], vig: .4 }); fadeTo('#000', 1 - seg(t, EPS.A, EPS.A + .6)); if (t > EPS.END - .6) fadeTo('#000', seg(t, EPS.END - .6, EPS.END));
}
/* ---------- los créditos ---------- */
const CREDITOS_S = [['AL SERVICIO SECRETO DEL ESTANQUE', ''], ['Ramiro Lagos', 'agente de A.G.U.A. (y pingüino)'], ['Lina', 'agente en prácticas, con paraguas'], ['El Profesor Témpano', 'ahora solo refrigera'], ['Los cubitos', '«¡Clinc!»'], ['Rosa Mijares', 'la jefa'], ['La Tetera', 'los artilugios'],
  ['Valeria, Tito, Pipa, Fermín, Teo y Don Próspero', 'la Fiesta del Primer Hielo'], ['Los becarios', 'en albornoz'], ['', 'Ningún congelador fue desenchufado'], ['', 'Hecho solo con código: Canvas 2D y WebAudio'], ['Claude Hollywood', 'Almagre']];
function sceneCreditosS(t) {
  const u = t - CRED.A, k = insK(); fill('#0a1222'); nieve(t, .6); escarcha(.35);
  const sp = 150 * k, y0 = Math.max(H + 20 * k - u * sp, H * .42 - (CREDITOS_S.length - 1) * 104 * k);
  CREDITOS_S.forEach(([a, b], i) => { const y = y0 + i * 104 * k; if (y < -100 * k || y > H + 100 * k) return; if (i === 0) insText(a, W / 2, y, 70 * k, '"Bebas Neue", sans-serif', 'rgb(190,226,255)', { glow: 'rgba(0,0,0,.8)' }); else { insText(a, W / 2, y, 40 * k, '"Josefin Sans", sans-serif', 'rgb(250,246,236)', { w: 700, glow: 'rgba(0,0,0,.8)' }); if (b) insText(b, W / 2, y + 40 * k, 30 * k, '"Caveat", cursive', 'rgb(190,226,255)', { w: 700, glow: 'rgba(0,0,0,.8)' }); } });
  fadeTo('#000', 1 - seg(t, CRED.A, CRED.A + .6));
}
