/* =====================================================================
   ALGO QUE TRAER · LA FERIA DEL REGALO (el sábado en la plaza), LA CASA DE TODOS (la obra en la Ribera) Y EL FINAL
   ===================================================================== */
const FE = { A: 336.0, TITO: [346.0, 348.2], TURN: 349.0, PIPA: [349.4, 350.6], STOP: 355.0, PRO: [357.0, 358.6], GIVE: 362.0, ETQ: [377.2, 379.0], OPEN: 381.4, TASTE: 383.4, CALL: 386.4, END: 388.0 };
const TITO_F = { x: -2200, z: 700 };
/* quién da qué (en orden): [id, t, x, z, fill de Tito después] */
const DONES = [['teo', 362.2, -2010, 760, 'pan'], ['valeria', 364.0, -1930, 690, 'pan'], ['hortensia', 365.8, -2040, 600, 'pan'], ['paz', 368.6, -2380, 620, 'lana'], ['fermin', 370.8, -2330, 760, 'lana'], ['lola', 372.8, -2440, 700, 'todo']];
const FE_GENTE = [['rosa', -1250, 1100, {}], ['lucia', -1050, 1080, {}], ['clemencia', -80, 1120, {}], ['bruno', 300, 1150, {}], ['mateo', 600, 1100, {}], ['ines', 1500, 1060, {}], ['anselmo', 1700, 960, {}], ['carmen', -1500, 980, {}], ['ivan', 900, 1150, {}], ['nora', 1250, 1000, {}], ['beige', 1100, 900, { party: true }], ['severino', 1900, 1240, {}], ['becario', 200, 980, {}], ['becario', 340, 1000, {}]];
function titoFE(t) {
  let fill = undefined; for (const d of DONES) if (t > d[1] + .6) fill = d[4]; if (t > FE.OPEN) fill = 'todo';
  if (t < FE.TITO[0]) return null;
  const u = seg(t, FE.TITO[0], FE.TITO[1]), back = seg(t, FE.TURN, FE.TURN + .6);
  return { x: lerp(-2900, TITO_F.x, sm(u)) - back * 60, z: TITO_F.z, f: { ...titoWalk(t, (u > 0 && u < 1) || (back > 0 && back < 1)), sad: t < FE.GIVE + 1 && !win(t, 350.4, 352.4), wide: win(t, 350.4, 352.4), talk: win(t, 352.6, 353.4) || win(t, 354.4, 357.0) || win(t, 379.0, 380.6) || win(t, FE.OPEN, 383.0), happy: t > 363.4, tears: win(t, 355.0, 362.0) || win(t, 379.0, 381.4), mud: t < 384, wet: false, scarf: t > 369.2, fill, blink: blinkAt(t, 1) }, flip: t < FE.TURN || t > FE.PIPA[1] };
}
function camFE(t) {
  const wide = fr(-200, 1300, .78, -400, 30), teoS = frc(-1320, 1400, 2.0, -70, 70, 0, 900), cafeS = frc(-700, 1400, 2.4, -90, 50, 0, 900), agua = fr(1650, 1250, 2.2, -150, 40), tito = fr(TITO_F.x - 60, TITO_F.z, 3.6, -40, 50), two = fr(TITO_F.x + 40, TITO_F.z, 2.4, -60, 50), ring = fr(TITO_F.x, TITO_F.z, 1.7, -80, 50), crowdW = fr(-900, 1000, 1.0, -160, 40);
  if (t < 339.4) return camKeys(t, [[FE.A, push(wide, .95)], [339.4, wide]]);
  if (t < 341.4) return teoS;
  if (t < 344.4) return cafeS;
  if (t < FE.TITO[0]) return agua;
  if (t < 350.4) return camKeys(t, [[FE.TITO[0], fr(-2500, 760, 1.8, -80, 50)], [350.4, two]]);
  if (t < 355.0) return camKeys(t, [[350.4, two], [355.0, push(tito, .9)]]);
  if (t < 357.0) return crowdW;
  if (t < 362.0) return camKeys(t, [[357.0, ring], [362.0, push(ring, 1.06)]]);
  for (const [id, a, x, z] of DONES) if (t < a + 1.8) return fr((x + TITO_F.x) / 2, (z + TITO_F.z) / 2, 3.0, -50, 50);
  if (t < FE.ETQ[0]) return camKeys(t, [[375.0, fr(TITO_F.x + 90, TITO_F.z - 40, 3.0, -40, 50)], [FE.ETQ[0], fr(TITO_F.x + 90, TITO_F.z - 40, 3.4, -40, 50)]]);
  if (t < FE.ETQ[1]) return null;
  if (t < FE.TASTE) return push(tito, 1.05);
  return camKeys(t, [[FE.TASTE, ring], [FE.END, push(ring, .9)]]);
}
function sceneFeria(t) {
  const cam = camFE(t); if (!cam) { insertoEtiqueta(t, FE.ETQ[0], FE.ETQ[1] + .3, true); return; }
  SOL.on = 0; camSet(cam); fill('#a8c4d8');
  const T = titoFE(t), stop = t > FE.STOP && t < 374, look = t > FE.STOP + .3, beat = !stop && t < 384;
  drawPlaza(t, { ren: 1, water: 1, night: 0, hour: 10.5, fiesta: true, flag: true, wet: .7,
    balcony: () => pancarta(t, 'FERIA DEL REGALO', 'AQUÍ NADA SE VENDE · TODO SE REGALA'),
    kiosco: () => { const K = PZ.KI; pxDraw('lola', { happy: true, blink: blinkAt(t, 12), talk: !stop && Math.floor(t * 4) % 2 === 0 }, K.x, K.h, K.z); posMark('lola', K.x, K.h, K.z, 84); if (beat) notas(t, K.x + 40, K.h + 120, K.z, 3, '#ffd84a'); },
    items: put_ => {
      for (const P of PUESTOS) put_(P.z, () => puesto(t, P));
      /* los de los puestos, detrás de su mostrador */
      actor(put_, 'teo', { happy: true, blink: blinkAt(t, 2) }, -1260, 0, 1400, { h: 96, noMark: t > 360 });
      actor(put_, 'valeria', { happy: true, blink: blinkAt(t, 3), wink: win(t, 343, 344) }, -760, 0, 1420, { h: 80, noMark: t > 360 });
      actor(put_, 'hortensia', { happy: true, blink: blinkAt(t, 5) }, 760, 0, 1420, { h: 96, noMark: t > 360 });
      actor(put_, 'paz', { happy: true, blink: blinkAt(t, 6) }, 1260, 0, 1380, { h: 84, noMark: t > 360 });
      crowd(put_, t, FE_GENTE.map(([id, x, z, f]) => [id, x, z, { ...f, happy: !stop, wide: look && stop }]), { beat, bpm: 132 });
      /* Lucía recoge su pan; Ramiro devuelve el molinillo */
      actor(put_, 'lucia', { happy: true, blink: blinkAt(t, 13) }, -1400, 0, 1330, { noMark: true });
      actor(put_, 'ramiro', { ...SPYF, blink: blinkAt(t, 1), quack: win(t, 344.0, 344.4) }, -640, 0, 1380, { h: 40, noMark: t > 360 });
      if (t < 343.2) put_(1379, () => molinillo(-690, 20, 1379, 1.3));
      /* Don Tarifa, con su lazo, reparte agua gratis */
      actor(put_, 'tarifa', { happy: true, laugh: win(t, 344.4, 346.0), talk: win(t, 344.4, 346.0) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 8) }, 1650, 0, 1240, { h: 180, flip: true }); put_(1236, () => aguaGratis(t, 1650, 1240));
      if (T) {
        /* Pipa, Próspero y los que le llenan la cesta */
        const pu = seg(t, FE.PIPA[0], FE.PIPA[1]); if (t > FE.PIPA[0]) actor(put_, 'pipa', { ...titoWalk(t, pu < 1), happy: t > 366, wide: win(t, 352.6, 357.0), talk: win(t, 350.4, 352.2) || win(t, FE.TASTE, 384.6), blink: blinkAt(t, 9) }, lerp(-1700, TITO_F.x + 130, sm(pu)), 0, TITO_F.z - 40, { flip: pu >= 1 });
        const pr = seg(t, FE.PRO[0], FE.PRO[1]); if (t > FE.PRO[0]) actor(put_, 'prospero', { ...titoWalk(t, pr < 1), happy: t > 360, sash: true, talk: (win(t, 358.8, 361.6) || win(t, FE.CALL, 388)) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 4) }, lerp(-1200, TITO_F.x + 260, sm(pr)), 0, TITO_F.z + 80, { flip: true, h: 120 });
        for (const [id, a, x, z] of DONES) { if (t < a - 1.4) continue; const u = seg(t, a - 1.4, a - .4); actor(put_, id, { ...titoWalk(t, u < 1), happy: true, talk: win(t, a, a + 1.2) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, a), worry: id === 'fermin', sweat: id === 'fermin' && win(t, a, a + 1.6) }, lerp(x + (x > TITO_F.x ? 600 : -600), x, sm(u)) + (id === 'fermin' ? trem(t, 1) : 0), 0, z, { flip: x > TITO_F.x, h: ALTO[id] }); }
        if (t > 374.4) { const u = seg(t, 374.4, 375.4); actor(put_, 'ramiro', { ...SPYF, ...(u < 1 ? waddle(t) : {}), shades: false, blink: blinkAt(t, 1), happy: t > FE.TASTE }, lerp(TITO_F.x + 500, TITO_F.x + 90, u), 0, TITO_F.z - 40, { flip: true, h: 40 });
          if (t < 379.6) put_(TITO_F.z - 41, () => jamJar(lerp(TITO_F.x + 470, TITO_F.x + 60, u), 30, TITO_F.z - 41, { k: 1.1, wet: true })); }
        actor(put_, 'tito', T.f, T.x, 0, T.z, { flip: T.flip });
        if (t > FE.OPEN) put_(T.z - 2, () => { jamJar(T.x + 50, 0, T.z - 2, { k: 1.2 }); for (let i = 0; i < 5; i++) { const ph = (t * .7 + i / 5) % 1, p = toPx(PJ(T.x + 50 + Math.sin(i * 2 + t) * 20, -(40 + ph * 80), T.z - 2)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.sin(ph * PI) * .8; ctx.fillStyle = 'rgb(255,140,170)'; ctx.font = `${Math.round(14 * U * PS(T.z))}px sans-serif`; ctx.fillText('♥', p[0], p[1]); ctx.restore(); T0(); } });
      }
    },
    fx: () => { if (t > FE.TASTE && t < FE.END) confeti(t, FE.TASTE, { n: 100, spread: 1.8 }); } });
  postFx(t, { tone: [255, 246, 232], vig: .5 });
}
/* =========================== LA CASA DE TODOS (la obra) =========================== */
const BU = { A: 388.0, B0: 389.0, B1: 402.0, SEAL: 398.4, END: 404.0 };
function sceneObra(t) {
  const u = sm(seg(t, BU.B0 - .4, BU.B1 - 1)), wide = frh(550, 1250, 1.25, -260, 40, -320, 250), close = frc(900, 960, 2.2, -100, 50, 0, 300), seal = frc(250, 840, 3.2, -60, 50, 0, 300);
  SOL.on = 0; camSet(t < 395 ? camKeys(t, [[BU.A, wide], [395, push(wide, 1.05)]]) : t < BU.SEAL - .2 ? close : t < 401 ? seal : camKeys(t, [[401, wide], [BU.END, push(wide, 1.06)]])); fill('#a8c4d8');
  drawRibera(t, { hour: 16, house: u >= 1 ? 'new' : 'build', build: u, mud: lerp(.6, 0, u), plums: .3, scarves: 0, birdhouses: 0, hung: 2, lanterns: { n: 0 }, bunting: u > .95, sign: true, fish: true,
    items: put_ => {
      /* los becarios con un tablón */
      const bk = ((t - BU.A) % 4) / 4, bx = lerp(-1200, 200, bk); for (let i = 0; i < 2; i++) actor(put_, 'becario', { ...walk(t + i * .1, .2), happy: true }, bx + i * 140, 0, 900 + i * 10, { flip: false, noMark: true });
      put_(895, () => { const a = PJ(bx - 30, -110, 895), b = PJ(bx + 170, -110, 895), s = PS(895); ctx.fillStyle = 'rgb(200,160,110)'; ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 12 * s); });
      /* los fantasmas suben el tejado; Beige pinta; Ramiro con el nivel; Severino sella */
      for (const [id, x, y, sd] of [['rosaura', 380, 460, 0], ['evaristo', 820, 480, 1], ['pituca', 600, 560, 2]]) { const bob = Math.sin(t * 2.2 + sd) * 8; actor(put_, id, { laugh: true, ph: Math.floor(t * 6 + sd) % 4 }, x, y + bob, 1040, { a: .85, shadow: false, noMark: true }); }
      actor(put_, 'beige', { party: true, laugh: true, blink: blinkAt(t, 7) }, 1040, 0, 980, { flip: true, noMark: true }); put_(978, () => { const p = PJ(980, -170 + Math.sin(t * 8) * 30, 978), s = PS(978); ctx.strokeStyle = 'rgb(120,90,60)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] + 30 * s, p[1] + 30 * s); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = cssc(ORI_LCOL[Math.floor(t) % 6]); ctx.fillRect(p[0] - 4 * s, p[1] - 8 * s, 8 * s, 10 * s); });
      actor(put_, 'ramiro', { ...SPYF, blink: blinkAt(t, 1) }, 760, 0, 880, { h: 40, noMark: true }); put_(879, () => { const p = PJ(790, -30, 879), s = PS(879); ctx.fillStyle = 'rgb(250,206,60)'; ctx.fillRect(p[0] - 20 * s, p[1] - 5 * s, 40 * s, 10 * s); ctx.fillStyle = 'rgb(120,220,240)'; ctx.fillRect(p[0] - 6 * s, p[1] - 3 * s, 12 * s, 6 * s); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p[0] + Math.sin(t * 2) * 3 * s, p[1], 2 * s, 0, TAU); ctx.fill(); });
      actor(put_, 'severino', { happy: true, blink: blinkAt(t, 3), talk: win(t, BU.SEAL, BU.SEAL + 1.6) }, 300, 0, 840, { flip: true, h: 70 });
      actor(put_, 'tito', { happy: true, mud: false, scarf: true, talk: win(t, 392, 393) , blink: blinkAt(t, 1), wide: win(t, BU.SEAL, BU.SEAL + .5) }, 160, 0, 830, { flip: false });
      if (t > BU.SEAL) put_(828, () => { const p = PJ(230, -50, 828), s = PS(828); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(p[0] - 24 * s, p[1] - 30 * s, 48 * s, 34 * s); ctx.strokeStyle = `rgba(200,40,46,${clamp((t - BU.SEAL) / .2)})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - 12 * s, 10 * s, 0, TAU); ctx.stroke(); });
    },
    fx: () => { for (let i = 0; i < 6; i++) { const st = BU.B0 + i * 2.1, a = t - st; if (a < 0 || a > .5) continue; const p = toPx(PJ(400 + i * 80, -200 - i * 40, 1098)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(1100) * U)), a, 8, i, [[236, 206, 150], [250, 240, 220]], 10, 8, .5); } } });
  postFx(t, { tone: [255, 244, 228], vig: .5 });
  bigWord('¡TOC, TOC, TOC!', t, 392.0, 393.2, '#f3ead6', { y: .34, size: 66 });
}
/* =========================== EL FINAL =========================== */
const FI = { A: 404.0, PULL: 416.0, END: 424.0 };
const FI_GENTE = [['prospero', -160, 900, { sash: true, happy: true }], ['ramiro', 40, 880, { spy: true, feet: true, shades: true }], ['teo', -380, 820, { happy: true }], ['valeria', -250, 860, { happy: true }], ['hortensia', 980, 860, { happy: true }], ['lola', 1120, 800, { happy: true }], ['paz', 1250, 900, { happy: true }], ['fermin', -560, 780, { happy: true }], ['beige', 1450, 920, { party: true, laugh: true }], ['severino', -720, 880, { happy: true }]];
function sceneFinal(t) {
  const porch = frc(330, 900, 2.6, -90, 60, 0, 300), wide = frh(300, 1500, .62, -260, 40, -480, -200);
  SOL.on = 0; camSet(t < FI.PULL ? camKeys(t, [[FI.A, push(porch, .9)], [409.0, porch], [FI.PULL, push(porch, 1.08)]]) : camKeys(t, [[FI.PULL, porch], [FI.END, wide]])); fill('#0f1424');
  drawRibera(t, { hour: 21.8, house: 'new', lit: 1, smoke: .4, fireflies: 1, lanterns: { n: 13, k: 1, garland: true }, bunting: true, sign: true, scarves: 0, birdhouses: 0, hung: 3, plums: .3, fish: true,
    items: put_ => { crowd(put_, t, FI_GENTE.map(([id, x, z, f]) => [id, x, z, { ...f }]), { f: {} });
      for (const [id, x, y, sd] of [['rosaura', -200, 260, 0], ['pituca', 1500, 300, 2]]) actor(put_, id, { laugh: true, ph: Math.floor(t * 6 + sd) % 4 }, x, y + Math.sin(t * 2 + sd) * 8, 1150, { a: .8, shadow: false, noMark: true });
      actor(put_, 'pipa', { happy: true, talk: win(t, 409.4, 411.2), blink: blinkAt(t, 9) }, 250, 0, 880, { flip: true });
      actor(put_, 'tito', { happy: true, scarf: true, fill: t > 414.6 ? 'todo' : 'todo', talk: (win(t, 412.0, 414.4) || win(t, 415.0, 416.4)) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 1) }, 380, 80, 925, { flip: false, zs: 870 }); } });
  postFx(t, { tone: [236, 230, 255], vig: .62 });
  if (t > FI.END - 1.6) fadeTo('#000', sm((t - (FI.END - 1.6)) / 1.6));
}
