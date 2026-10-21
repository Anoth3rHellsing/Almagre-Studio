/* =====================================================================
   PLANTA 99 · CAPÍTULO 4/4: PLANTA 99 (3:02–4:10)
   Colgado sobre el vacío; la sala de máquinas: el monólogo, «¡Puertas cerrándose!», «¡Alarma!»; el recuerdo del vestíbulo
   («cosquillas»), el cuac-fu en todos los botones, FUERA DE SERVICIO; la torre que se enciende; las gracias de los becarios;
   la cabina (¿a qué planta?) y la luz de la cabina que baja por la torre de noche. RAMIRO LAGOS VOLVERÁ y créditos.
   ===================================================================== */
const C4 = { A: 182.0, HANG: [182.0, 185.4], FLIP: [185.4, 186.6], MAQ: 186.6, POP: [186.6, 187.4], WALK: [194.0, 196.6], SLAM: [196.8, 197.4], BACK: [196.6, 197.2], OPEN: [198.4, 199.2],
  BELL: [200.6, 202.8], BLOW: [200.8, 202.0], RECUERDO: [202.8, 204.8], SHADES: 205.2, RUN: [206.4, 207.6], FU: [207.6, 212.6], SIGN: 213.4, OFF: 213.8, LUZ: [215.4, 218.0], BACKON: 218.0,
  BECS: [218.4, 220.0], BLUSH: 223.4, CAB: 229.6, CLOSE: [236.4, 237.6], NOCHE: 238.4, LIFT: [238.6, 242.2], CARD: 242.4, CRED: 246.4, END: 250.0 };
/* Ramiro en la sala de máquinas */
function ramC4(t) {
  const H0 = SM.HATCH, hx = (H0.x0 + H0.x1) / 2, hz = (H0.z0 + H0.z1) / 2;
  if (t < C4.POP[1]) { const u = seg(t, ...C4.POP); return { x: hx, y: lerp(60, -2, u) - hop(u, 60), z: hz, f: { flap: Math.floor(t * 16) % 2, shades: false } }; }
  if (t < C4.WALK[0]) return { x: hx + 20, y: 0, z: hz + 30, f: { shades: true, angry: t > 193.5 } };
  if (t < C4.WALK[1]) { const u = seg(t, ...C4.WALK), a = clamp(u * 2), b = clamp(u * 2 - 1); return { x: lerp(hx + 20, -100, a), y: 0, z: lerp(lerp(hz + 30, 620, a), 740, b), f: { step: Math.floor(t * 6) % 2, shades: true } }; }
  if (t < C4.BACK[1]) { const u = seg(t, ...C4.BACK); return { x: -100, y: -hop(u, 60), z: lerp(740, 640, u), f: { wide: true, flap: Math.floor(t * 16) % 2 } }; }
  if (t < C4.BLOW[0]) return { x: -100, y: 0, z: 640, f: { shades: true, angry: true } };
  if (t < C4.BLOW[1]) { const u = seg(t, ...C4.BLOW); return { x: lerp(-100, -440, easeOut(u)), y: -hop(u, 120), z: lerp(640, 520, u), f: { wide: true, shades: false }, rot: u * 6 }; }
  if (t < C4.SHADES - .6) return { x: -440, y: 0, z: 520, f: { blink: Math.floor(t * 3) % 2 === 0, shades: false }, rot: t < C4.RECUERDO[0] ? -1.4 : 0 };
  if (t < C4.RUN[0]) return { x: -440, y: 0, z: 520, f: { shades: false, angry: true } };
  if (t < C4.RUN[1]) { const u = seg(t, ...C4.RUN); return { x: lerp(-440, -20, u), y: 0, z: lerp(520, 930, u), f: { step: Math.floor(t * 10) % 2, shades: false, angry: true } }; }
  if (t < C4.OFF) { const k = Math.floor(t * 7); return { x: -30 + (k % 3) * 22, y: -(55 + Math.abs(Math.sin(t * 22)) * 50), z: 960, f: { chop: true, kick: k % 2 === 0, shades: false, angry: true }, flip: k % 2 === 1 }; }
  if (t < C4.OFF + .5) { const u = seg(t, C4.OFF, C4.OFF + .5); return { x: -10, y: -lerp(70, 0, u), z: lerp(960, 900, u), f: { shades: false } }; }
  return { x: -110, y: 0, z: 860, f: { shades: t > 227.6, happy: t > 228.0 } };
}
const BOT_LIT = t => { const n = Math.floor(seg(t, ...C4.FU) * 14); return [...Array(Math.min(13, n)).keys()].map(k => (k * 5) % 13); };
function sceneC4Hueco(t) {
  const u = seg(t, ...C4.FLIP), yb = floorY(99), y = t < C4.FLIP[0] ? yb + 52 + Math.sin(t * 2.4) * 4 : lerp(yb + 52, yb, sm(u)) - hop(u, 40);
  camSet(cEnc(-120, 888, 1.9, yb + 40, -120, 0, yb + 260));
  drawHueco(t, { cab: { y: 0, light: false }, cw: { y: floorY(33) }, dark: .3, xcabs: HQ.XL.map((x, i) => ({ x, y: floorY(i === 0 ? 84 : xcFloor(i, 181.9)) })), door: (n, i) => n === 99 && i === 0 ? 1 : 0,
    inside: (n, i, x0, x1, y0, y1, z) => { const p = PJ(x0, y0, z), q = PJ(x1, y1, z); LGF((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 220 * PS(z), '255,200,140', .45); },
    noLedge: (n, i) => n === 99 && i === 0,
    items: put_ => ram(put_, t, { hang: u < .6, shades: false, wide: t < 184.8, angry: t > 184.8 }, HQ.XL[0] + 4, y, 892, { rot: Math.sin(t * 2.4) * .12 * (1 - u) }) });
  postFx(t, { tone: [236, 236, 248], vig: .6 });
}
function sceneC4Maq(t) {
  const R = ramC4(t), off = t > C4.OFF && t < C4.BACKON, laughing = win(t, 208.0, C4.OFF), blush = t > C4.BLUSH;
  const wide = cEnc(-100, 760, .95, -170, 100, 0, -150), bot = cEnc(20, 1040, 1.15, -150, 60, 0, -160), duo = cEnc(-60, 800, 1.3, -120, 120, 0, -110), fu = cEnc(0, 960, 2.2, -90, 80, 0, -90), wall = cEnc(-380, 560, 2.2, -40, 140, 0, -60);
  let cam = t < 190.6 ? wide : t < 193.6 ? bot : t < 195.2 ? cEnc(R.x, R.z, 2.6, -30, 120, 0, -60) : t < C4.BELL[0] ? wide : t < C4.BLOW[1] ? wide : t < C4.SHADES - .4 ? wall : t < C4.RUN[0] ? cEnc(-440, 520, 2.8, -30, 120, 0, -50) : t < C4.RUN[1] ? duo : t < C4.OFF + .6 ? fu : t < C4.BACKON ? bot : t < C4.BLUSH ? cEnc(90, 820, 1.0, -150, 100, 0, -140) : t < 227.8 ? bot : duo;
  if (win(t, C4.SLAM[1], C4.SLAM[1] + .4)) cam = shake(cam, t, 1.2); if (win(t, ...C4.BELL)) cam = shake(cam, t, .6); if (win(t, ...C4.FU)) cam = shake(cam, t, .35);
  camSet(cam);
  const B = SM.BOT, bf = { angry: !laughing && !blush && t < C4.BACKON, laugh: laughing, arms: laughing ? 'up' : t < 199.4 && t > 195.4 ? 'point' : undefined, lit: laughing ? BOT_LIT(t) : blush ? 'all' : win(t, ...C4.BELL) ? [12] : [],
    blush, off, disp: off ? '' : laughing ? String(10 + Math.floor(t * 23) % 90) : t < C4.BACKON + 1 && t > C4.BACKON ? '--' : '99', wide: win(t, 206.6, 208.0) || win(t, 223.4, 225.0), happy: t > 225.0 };
  drawMaquinas(t, { spin: t < C4.OFF ? t * .25 : C4.OFF * .25 + (t > C4.BACKON ? (t - C4.BACKON) * .25 : 0), hatch: 1, slam: clamp(seg(t, ...C4.SLAM) - seg(t, ...C4.OPEN)), bell: win(t, ...C4.BELL) ? 1 : 0, power: off ? .15 : 1, sun: seg(t, 200, 236) * .6,
    items: put_ => {
      botonesA(put_, t, bf, B.x, 0, B.z, B.k, {});
      put_(B.z - 50, () => { cartelFuera(B.x, -48 * 2.6 * B.k - 10, B.z - 60, t, seg(t, C4.SIGN, C4.SIGN + .4) * (1 - seg(t, C4.BACKON + 1, C4.BACKON + 1.6))); });
      ram(put_, t, R.f, R.x, R.y, R.z, { flip: R.flip, rot: R.rot });
      if (t > C4.BECS[0]) { const u = seg(t, ...C4.BECS); [[150, 700, 11], [230, 820, 1], [290, 640, 3]].forEach(([x, z, k], i) => actor(put_, 'becario', { blink: blinkAt(t, k), happy: t > 221, cup: i > 0, ...(u < 1 ? { legL: Math.floor(t * 6 + i) % 2, legR: Math.floor(t * 6 + i + 1) % 2 } : {}) }, lerp(420 + i * 40, x, u), 0, z, { flip: true })); }
    } });
  if (win(t, ...C4.FU)) { const p = PJ(B.x, -120, B.z - 40); chispasP9(t, p[0] * U + W / 2, p[1] * U + H / 2, 1, 3); }
  if (win(t, 212.6, C4.OFF + 1.4)) { const p = PJ(B.x, -300, B.z - 40); for (let i = 0; i < 6; i++) { const a = (t * .7 + i / 6) % 1; ctx.fillStyle = `rgba(220,220,224,${.4 * (1 - a)})`; ctx.beginPath(); ctx.arc(p[0] + Math.sin(i * 3 + t) * 30, p[1] - a * 160, 20 + a * 60, 0, TAU); ctx.fill(); } }
  bigW('¡CLANG!', t, C4.SLAM[1], C4.SLAM[1] + .9, '#ffffff', { y: .3, size: 56 });
  bigW('¡RIIING!', t, C4.BELL[0], C4.BELL[0] + 1.2, '#ffd84a', { y: .3, size: 54 });
  bigW('¡TA-TA-TA!', t, 208.0, 211.4, '#ffd84a', { y: .3, size: 78 });
  postFx(t, { tone: [255, 238, 224], vig: .5 });
}
/* el recuerdo: el becario del vestíbulo pulsando, en sepia y con temblor de recuerdo */
function sceneC4Recuerdo(t) {
  sceneC1Vest(lerp(14.6, 17.8, seg(t, ...C4.RECUERDO)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#777'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(240,206,160)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  slowVig(1); fadeTo('#fff', (1 - seg(t, C4.RECUERDO[0], C4.RECUERDO[0] + .3)) * .8);
}
function sceneC4Luz(t) {
  const u = seg(t, ...C4.LUZ), y = lerp(-1200, TV.TOP + 1600, eio(u));
  camSet(cEnc(0, TV.Z, .3, y, 0, 0, y));
  drawTorre(t, { night: .75, lit: u, lift: null });
  postFx(t, { tone: [230, 230, 255], vig: .5 });
}
function sceneC4Cabina(t) {
  const u = seg(t, ...C4.CLOSE);
  cabinaDentro(t, { ramiro: { spy: true, feet: true, shades: true, quack: boca('ramiro', t), blink: blinkAt(t, 5) }, doors: 1 - u, floor: 99, face: { happy: !habla('botones', t) || t > 235.5, talk: boca('botones', t, 9), disp: '99', blush: t > 235.5 }, lit: t > 232.6 ? [0] : [] });
  postFx(t, { tone: [255, 240, 226], vig: .45 });
}
function sceneC4Noche(t) {
  const y = lerp(TV.TOP + 400, -1600, eio(seg(t, C4.NOCHE, C4.CRED)));
  camSet(cEnc(0, TV.Z, .24, y, 0, 0, y));
  drawTorre(t, { night: 1, lit: 1, lift: seg(t, ...C4.LIFT), screen: (g, w, h, tt) => botonesPantalla(g, w, h, tt, { happy: true, blush: true, disp: '0' }) });
  postFx(t, { tone: [220, 226, 255], vig: .5 });
  if (t > C4.CARD) { const a = clamp((t - C4.CARD) / .4), L = ['RAMIRO LAGOS', 'VOLVERÁ']; clipBox(L, 2, Math.round(H * .4), capP('RAMIRO LAGOS'), ['#ffd84a', '#ffd84a'], a); }
}
function sceneC4Creditos(t) {
  fill('#0c0a10'); const p = capP('PLANTA 99'), k = clamp((t - C4.CRED) / .5) * clamp((C4.END - t) / .6), y0 = Math.round(H * .3);
  clipBox(['PLANTA 99'], 1, y0, p, ['#ffd84a'], k);
  clipBox(['UNA AVENTURA DE RAMIRO LAGOS', 'HECHO SOLO CON CÓDIGO:', 'DIBUJO Y SONIDO'], 0, y0 + 40 * p, Math.max(2, p - 1), ['#ffffff', '#7af0d0', '#7af0d0'], k);
  const c = elencoFace('botones', { happy: true, blush: true, disp: '99' }), cell = Math.max(2, Math.round(H / 260)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.imageSmoothingEnabled = false;
  ctx.drawImage(c, W / 2 - c.width * cell / 2, H * .66, c.width * cell, c.height * cell); ctx.restore(); T0();
}
function sceneC4(t0) {
  const t = t0;
  if (t < C4.MAQ) sceneC4Hueco(t);
  else if (t < C4.RECUERDO[0] || (t >= C4.RECUERDO[1] && t < C4.LUZ[0]) || (t >= C4.BACKON && t < C4.CAB)) sceneC4Maq(t);
  else if (t < C4.RECUERDO[1]) sceneC4Recuerdo(t);
  else if (t < C4.BACKON) sceneC4Luz(t);
  else if (t < C4.NOCHE) sceneC4Cabina(t);
  else if (t < C4.CRED) sceneC4Noche(t);
  else sceneC4Creditos(t);
  if (t > C4.CRED - .5 && t < C4.CRED) fadeTo('#000', seg(t, C4.CRED - .5, C4.CRED));
  capTag(t0, C4.A, 4, 'Planta 99');
}
