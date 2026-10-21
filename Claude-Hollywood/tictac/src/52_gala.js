/* =====================================================================
   ¡TIC, TAC, TALENTO! · LA GALA (1): la apertura y los números de Teo y Valeria, los Ulloa, Don Próspero y Ramiro
   El escenario se ve desde la sala; los artistas pisan y STG (110 cm) entre z 1550 y 2450.
   ===================================================================== */
const trem = (t, k) => k ? (Math.sin(t * 61) * 1.4 + Math.sin(t * 37.3) * .8) * k : 0;
/* los números: inicio, fin y cuándo corre su minuto */
const ACTS = [
  { id: 'teo', A: 92, B: 124, run: [94.5, 117.0], lvl: .72 }, { id: 'ulloa', A: 124, B: 156, run: [127.0, 152.0], lvl: .78 },
  { id: 'prospero', A: 156, B: 188, run: [159.0, 185.0], lvl: .84 }, { id: 'ramiro', A: 188, B: 220, run: [190.6, 213.0], lvl: .8 },
  { id: 'becarios', A: 220, B: 252, run: [223.0, 249.0], lvl: .86 }, { id: 'hortensia', A: 252, B: 282, run: [255.0, 277.0], lvl: .82 },
  { id: 'lola', A: 282, B: 318, run: [285.0, 315.0], lvl: .95 }, { id: 'fermin', A: 318, B: 360, run: [329.6, 357.0], lvl: 1.35 }];
const AP = { A: 72.0, DIM: [72.4, 75.0], OPEN: [75.4, 78.4], END: 92.0 };
const actAt = t => ACTS.find(a => t >= a.A && t < a.B);
/* el reloj del arco: 60 → 0 mientras corre el número (en el de Fermín se queda parado hasta las maracas) */
function clockAt(t) { const a = actAt(t); if (!a) return t >= 83 && t < AP.END ? 60 : null; if (t < a.run[0]) return 60; return 60 * (1 - seg(t, a.run[0], a.run[1])); }
/* el aplausómetro: sube al acabar cada número hasta su nivel y luego baja despacio */
function applauseAt(t) { let v = 0; for (const a of ACTS) { const e = a.run[1]; if (t < e) continue; const up = sm(seg(t, e, e + 2.2)) * a.lvl, down = Math.max(0, (t - e - 5) * .08); v = Math.max(v * 0, up - down); } return clamp(v, 0, 1.4); }
const cheerAt = t => { for (const a of ACTS) { const e = a.run[1]; if (t >= e && t < e + 4) return 1 - seg(t, e + 2.5, e + 4); } return 0; };
/* Severino de presentador: entra por la izquierda al inicio de cada número, presenta y se va entre las patas */
const HOST = { x: -760, z: 1700 };
/* con Fermín, Severino se queda en su atril hasta «Haga lo que mejor sabe hacer» */
function hostAt(t) { const a = actAt(t); if (!a) return null; const fe = a.id === 'fermin', u0 = seg(t, a.A - .4, a.A + .6), u1 = fe ? seg(t, a.A + 10.6, a.A + 11.8) : seg(t, a.A + 3.4, a.A + 4.6); if (u1 >= 1) return null; return { x: lerp(-1250, HOST.x, sm(u0)) + lerp(0, -500, sm(u1)), z: HOST.z, moving: (u0 > 0 && u0 < 1) || (u1 > 0 && u1 < 1) }; }
function drawHost(put_, t, H, f = {}) { if (!H) return; put_(H.z, () => { const st = H.moving ? Math.floor(t * 6) % 2 : 0; onStage('severino', { happy: true, blink: blinkAt(t, 3), legL: st, legR: 1 - st, ...f }, H.x, H.z, { flip: H.moving && H.x < HOST.x, h: 70 }); }); }
/* el jurado: Rosa, Doña Paz y la Tetera detrás de su mesa (o.wet: empapados; o.cards: paletas arriba 0…1; o.scarf: la bufanda de Paz) */
const JURY = [['rosa', -1450], ['paz', -1320], ['tetera', -1190]];
function juryDraw(t, o = {}) { for (const [i, [id, x]] of JURY.entries()) { const z = TE.JURY.z + 34, f = { blink: blinkAt(t, 30 + i), happy: (o.happy ?? 0) > 0, wide: !!o.wide }; pxDraw(id, f, x, 92, z); posMark(id === 'rosa' ? 'rosa' : id, x, 92, z, 60);
  if (o.wet) { const p = PJ(x, -136, z - 1), s = PS(z); ctx.fillStyle = 'rgba(150,210,250,.85)'; for (let k = 0; k < 5; k++) { const ph = (t * 1.2 + k / 5 + i * .3) % 1; ctx.beginPath(); ctx.ellipse(p[0] + (k - 2) * 10 * s, p[1] + ph * 60 * s, 2 * s, 3.4 * s, 0, 0, TAU); ctx.fill(); } }
  if (o.cards) ttPaddle(x + 20, 146, z - 6, '10', o.cards); }
  if (o.scarf) { const a = PJ(-1360, -176 - Math.sin(t * 4) * 6, TE.JURY.z + 30), b = PJ(-1240, -176 + Math.sin(t * 4) * 6, TE.JURY.z + 30), s = PS(TE.JURY.z); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(a[0], a[1] - 12 * s * o.scarf, b[0] - a[0], 24 * s * o.scarf); ctx.fillStyle = 'rgb(250,240,250)'; ctx.font = `${Math.max(4, 18 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (o.scarf > .6) ctx.fillText('L O L A', (a[0] + b[0]) / 2, a[1] + 1 * s); } }
/* los encuadres de la sala */
/* fr con la cámara adelantada al pasillo (cz): mismo tamaño de sujeto, sin las cabezas del patio delante */
const frc = (x, z, zoom, yc, sy = 30, dx = 0, cz = 1000) => frz(x, z, zoom * (z - cz) / z, yc, sy, dx, cz);
const CAMG = {
  wide: fr(0, 1400, .86, -510, -40), wideHi: fr(0, 1400, .74, -560, -20),
  /* los planos de escenario ponen la cámara en el pasillo (z 1000), con las butacas detrás: desde la fila 0 las cabezas tapaban el número; el zoom se compensa para el mismo tamaño */
  stage: (x = 0, z = 1900, zoom = 2.6, yc = -STG - 60, sy = 50, cz = 1000) => frz(x, z, zoom * (z - cz) / z, yc, sy, 0, cz),
  mid: (x, z, k = 1) => frz(x, z, 4.0 * k * (z - 1000) / z, -STG - 40, 60, 0, 1000),
  jury: frc(-1320, 1150, 2.6, -150, 70, 0, 980), host: frc(HOST.x + 60, HOST.z, 4.4, -STG - 40, 60) };
/* una toma de la gala: cámara, escenario y lo común (reloj, aplausómetro, jurado, presentador, público) */
function galaShot(t, cam, o = {}) {
  SOL.on = 0; camSet(cam); fill('#08060a');
  const H = o.noHost ? null : hostAt(t);
  drawTeatro(t, { curtain: o.curtain ?? 1, house: o.house ?? 0, wash: o.wash || { col: [255, 236, 210], k: .8 }, screen: o.screen ?? 'logo', screenK: o.screenK, screenGlow: o.screenGlow, clock: o.clock !== undefined ? o.clock : clockAt(t), applause: o.applause ?? applauseAt(t),
    chase: o.chase ?? true, foot: o.foot ?? .7, spots: o.spots, follow: o.follow, movers: o.movers ?? 0, moverMode: o.moverMode, fog: o.fog ?? .3, haze: o.haze ?? .4, hazeCol: o.hazeCol, mirror: o.mirror ?? 0, lasers: o.lasers ?? 0, laserOpts: o.laserOpts,
    piano: o.piano, audience: true, cheer: o.cheer ?? cheerAt(t), jury: () => juryDraw(t, o.juryO || {}), truss: o.truss, ghostLight: o.ghostLight, dark: o.dark, marquee: o.marquee,
    items: put_ => { drawHost(put_, t, H, o.hostF || {}); if (o.items) o.items(put_); }, fx0: o.fx0, fx: o.fx });
  postFx(t, { tone: o.tone || [255, 240, 232], vig: .62 });
}
/* =========================== LA APERTURA =========================== */
function sceneApertura(t) {
  const cur = sm(seg(t, AP.OPEN[0], AP.OPEN[1])), house = 1 - sm(seg(t, AP.DIM[0], AP.DIM[1]));
  const cam = t < 78.6 ? camKeys(t, [[AP.A, CAMG.wideHi], [78.6, CAMG.wide]]) : t < 87.2 ? camKeys(t, [[78.6, CAMG.stage(0, 1650, 2.4, -STG - 50, 50)], [87.2, CAMG.stage(0, 1650, 2.8, -STG - 50, 50)]]) : t < 90.6 ? CAMG.jury : CAMG.wide;
  galaShot(t, cam, { curtain: cur, house, noHost: true, screen: 'logo', clock: t > 83 ? 60 : null, applause: 0, follow: cur > .3 ? [0, 1650, 120, cur] : null, fog: .8 * cur, haze: .6 * cur, movers: t > 89.6 ? seg(t, 89.6, 90.6) : 0, cheer: win(t, 78.4, 80.6) || t > 90.6 ? 1 : 0,
    juryO: { happy: t > 88.6 ? 1 : 0 },
    items: put_ => put_(1650, () => onStage('severino', { happy: true, blink: blinkAt(t, 3), point: win(t, 83.2, 86) }, 0, 1650, { h: 70 })),
    fx: t2 => { teSparks(t2, 78.4, -800, 1560, 2); teSparks(t2, 78.4, 800, 1560, 2); } });
}
/* =========================== 1 · TEO Y VALERIA: «BRASA Y ESPUMA» =========================== */
const A1 = { FIRE: [99.4, 101.4], POUR: [104.2, 109.0], TOSS: [111.0, 114.4], BOW: 116.0 };
function sceneTeo(t) {
  const fire = win(t, A1.FIRE[0] - .6, A1.FIRE[1] + .6), heart = sm(seg(t, A1.POUR[0] + .6, A1.POUR[1] - .4)), toss = seg(t, A1.TOSS[0], A1.TOSS[1]);
  const cam = t < 95.0 ? CAMG.host : t < 99.0 ? CAMG.stage(0, 1850, 2.6) : t < 102.4 ? shake(CAMG.stage(-100, 1850, 3.2), t, win(t, A1.FIRE[0], A1.FIRE[0] + .5) ? .6 : 0) : t < A1.POUR[0] ? CAMG.wide : t < 110.4 ? CAMG.mid(240, 1830, 1.1) : t < 115.4 ? CAMG.stage(0, 1850, 2.4) : t < 118 ? CAMG.wide : CAMG.stage(0, 1850, 2.2);
  const scr = t < 98 ? 'logo' : t < A1.POUR[0] ? 'llamas' : t < 111 ? 'corazon' : 'fiesta';
  galaShot(t, cam, { screen: scr, screenK: { heart }, wash: { col: fire ? [255, 170, 110] : [255, 236, 210], k: .85 }, follow: t > 94.6 && t < 118 ? [0, 1850, 260, .8] : null, fog: .4, haze: .5, hazeCol: fire ? [180, 90, 40] : [120, 110, 160],
    items: put_ => {
      put_(1800, () => { ttCounter(t, 0, 1800, { burner: t > 96 ? 1 : 0, panLift: toss > 0 && toss < 1 ? 0 : 0, crepe: toss > 0 && toss < 1 ? { y: Math.sin(toss * PI) * 260, rot: toss * TAU * 2 } : t < A1.TOSS[0] && t > 106 ? { y: 0 } : null }); if (t > A1.POUR[0] - 1) ttBigCup(t, 70, 1800, { steam: true }); });
      const tf = { blink: blinkAt(t, 1), happy: win(t, 101.4, 104) || t > A1.BOW, love: win(t, 108.6, 111), blush: win(t, 108.6, 112), mouthO: win(t, A1.FIRE[0], A1.FIRE[0] + 1) };
      put_(1830, () => onStage('teo', tf, -230, 1830, { y: t > A1.BOW && t < A1.BOW + 1 ? -4 : 0 }));
      const vf = { blink: blinkAt(t, 2), happy: true, wink: win(t, 108.6, 110), cup: win(t, A1.POUR[0], A1.TOSS[1] + 2) };
      put_(1830, () => onStage('valeria', vf, 240, 1830, { flip: true }));
      if (t > A1.TOSS[1]) put_(1829, () => { const p = PJ(200, -STG - 60, 1829), s = PS(1829); ctx.fillStyle = 'rgb(250,248,240)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 26 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,190,110)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 3 * s, 20 * s, 4 * s, 0, 0, TAU); ctx.fill(); });
    },
    fx: t2 => { teFire(t2, A1.FIRE[0], -65, 1799, A1.FIRE[1] - A1.FIRE[0], 380, -STG - 96); teSparks(t2, A1.BOW, -800, 1560, 2); teSparks(t2, A1.BOW, 800, 1560, 2); } });
  bigWord('¡FUSSH!', t, A1.FIRE[0], A1.FIRE[0] + 1.1, '#ffb070', { y: .2, size: 64 });
}
/* =========================== 2 · LOS ULLOA: «VALS EN EL AIRE» =========================== */
const A2 = { LEV: 131.0, CHOMP: 149.2, BOW: 152.6 };
const PIANO_G = t => ({ x: -520, z: 1290, y: -40, yaw: 0, lid: t > A2.CHOMP - .3 && t < A2.CHOMP + 1.2 ? 1 : .35 + .1 * Math.sin(t * 2.6), chomp: t > A2.CHOMP && t < A2.CHOMP + .8 ? (t - A2.CHOMP) * 18 : 0, eyes: t > 127 ? .8 : .3, angry: win(t, A2.CHOMP - .3, A2.CHOMP + 1.4) });
function sceneUlloa(t) {
  const lev = sm(seg(t, A2.LEV, A2.LEV + 2.4)) * (1 - sm(seg(t, A2.BOW - .6, A2.BOW + .6)));
  const cam = t < 127 ? CAMG.host : t < 131 ? CAMG.stage(0, 1950, 2.0, -STG - 120, 40) : t < 137 ? CAMG.mid(0, 1900, .9) : t < 142 ? CAMG.stage(-400, 2000, 2.6, -STG - 120) : t < 146 ? CAMG.wide : t < 151.6 ? shake(frc(-520, 1290, 3.0, -190, 30), t, win(t, A2.CHOMP, A2.CHOMP + .5) ? .6 : 0) : CAMG.wide;
  galaShot(t, cam, { screen: 'luna', screenGlow: '140,160,255', wash: { col: [150, 170, 255], k: .55 }, fog: 1, haze: .8, hazeCol: [80, 100, 200], piano: PIANO_G(t), spots: [[0, 1900, 200, '150,170,255', .6], [-400, 2000, 160, '170,150,255', .5], [380, 1850, 150, '150,200,255', .5]],
    truss: x => (Math.abs(x) < 400 ? '150,170,255' : null),
    items: put_ => {
      const gh = (id, x, z, y, sd, f = {}) => put_(z, () => { const ph = Math.floor(t * 6 + sd) % 4, bob = Math.sin(t * 2.2 + sd) * 8; pxDraw(id, { ph, ...f }, x, STG + y + bob, z, { a: .92 }); const p = PJ(x, -STG - y - 60, z); LGT(p[0], p[1], 220 * PS(z), '170,190,255', .4); teHole(p[0], p[1], 280 * PS(z), .8); posMark(id, x, STG + y, z, 70); });
      gh('rosaura', 0, 1900, 40 + lev * 30, 0, { mouthO: Math.floor(t * 1.4) % 2 === 0 && t > 129 && t < A2.BOW, blink: blinkAt(t, 3) });
      gh('evaristo', -420, 2000, 30, 1, { laugh: lev > .5, arms: lev > .1 ? 'up' : undefined, angry: win(t, 150.4, 152.6) });
      gh('pituca', 380, 1850, 50, 2, { laugh: true });
      if (lev > 0) for (let i = 0; i < 3; i++) { const a = t * .9 + i / 3 * TAU, x = -420 + Math.cos(a) * 260, z = 2000 + Math.sin(a) * 160, y = 120 + lev * 140 + Math.sin(t * 2 + i) * 20; put_(z, () => ttFloat(TTX.chair, x, y, z, Math.sin(t + i) * .3, lev)); }
      if (lev > 0) put_(1899, () => ttCandelabra(t, 0, 260 + lev * 60, 1899, Math.sin(t * .8) * .15));
      /* el atril del director en el foso (hasta que el piano se lo come) */
      if (t < A2.CHOMP + .3) put_(1300, () => { const p = PJ(-330, -120, 1300), s = PS(1300); ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(p[0] - 2 * s, p[1], 4 * s, 120 * s); ctx.fillRect(p[0] - 26 * s, p[1] - 6 * s, 52 * s, 30 * s); ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(p[0] - 22 * s, p[1] - 3 * s, 44 * s, 24 * s); });
    },
    fx: t2 => { ttMarbles(t2, 380, 140, 1849, 7, 90); if (t2 > A2.BOW) teConfetti(t2, A2.BOW, { n: 120, z0: 1500, z1: 2100 }); } });
  bigWord('¡CHOMP!', t, A2.CHOMP, A2.CHOMP + 1, '#ff6a5a', { y: .24, size: 66 });
}
/* =========================== 3 · DON PRÓSPERO: «EL SOMBRERO SIN FONDO» =========================== */
const A3 = { OFF: 159.0, DOVE: 161.0, FLAGS: [164.0, 167.4], UMB: 168.0, PIPA: 170.6, BRUNO: 172.8, CLEM: 174.8, BARON: 181.4, BOOM: 184.6 };
const PX3 = 0, PZ3 = 1850, HAT3 = { x: 70, y: 70 };   // la chistera, boca arriba en la mano
function popOut(t, t0, to, dur = .9) { const u = seg(t, t0, t0 + dur); return { u, x: lerp(PX3 + HAT3.x, to, u), y: HAT3.y + Math.sin(u * PI) * 160 - (u >= 1 ? HAT3.y : u * HAT3.y) }; }
function sceneProspero(t) {
  const cam = t < 159 ? CAMG.host : t < 164 ? CAMG.mid(30, PZ3, .9) : t < 168 ? CAMG.stage(-200, PZ3, 2.0) : t < 176 ? CAMG.stage(60, PZ3, 2.4) : t < 181 ? CAMG.mid(-60, PZ3, .85) : t < 184.4 ? CAMG.mid(70, PZ3, .8) : CAMG.wide;
  const noHat = t > A3.OFF;
  galaShot(t, cam, { screen: t < A3.BOOM ? 'estrellas' : 'fiesta', wash: { col: [255, 230, 200], k: .8 }, follow: t > 158 && t < 186 ? [0, PZ3, 300, .85] : null, spots: [[-500, 2100, 160, '255,200,120', .5], [500, 2100, 160, '255,200,120', .5]],
    items: put_ => {
      put_(PZ3, () => { onStage('prospero', { happy: true, blink: blinkAt(t, 5), sash: true, noHat, wide: win(t, A3.BARON, A3.BARON + 2.2), talk: win(t, 176.4, 178.4) }, PX3, PZ3, { h: noHat ? 60 : 120 });
        if (noHat) hatAt(PX3 + HAT3.x, STG + HAT3.y - 20, PZ3 - 2, PI, { k: 1 }); else if (t > 158.4) hatAt(PX3, STG + 60, PZ3 - 1, 0, { k: 1 }); });
      /* lo que sale de la chistera */
      if (win(t, A3.DOVE, A3.DOVE + 3.4)) { const u = seg(t, A3.DOVE, A3.DOVE + 3.4); put_(PZ3 - 5, () => ttDove(t, PX3 + HAT3.x - u * 900, HAT3.y + 40 + u * 520, PZ3 - 5, 0)); }
      if (t > A3.FLAGS[0]) put_(PZ3 - 4, () => ttFlags(t, [PX3 + HAT3.x, HAT3.y + 30], [PX3 + HAT3.x - 900, HAT3.y + 200], PZ3 - 4, sm(seg(t, A3.FLAGS[0], A3.FLAGS[1]))));
      if (win(t, A3.UMB, A3.PIPA)) put_(PZ3 - 3, () => ttUmbrella(PX3 + HAT3.x, HAT3.y + 110 + seg(t, A3.UMB, A3.UMB + .5) * 40, PZ3 - 3, sm(seg(t, A3.UMB, A3.UMB + .5))));
      for (const [id, t0, to, z] of [['pipa', A3.PIPA, 260, PZ3 + 30], ['bruno', A3.BRUNO, 470, PZ3 + 60], ['clemencia', A3.CLEM, -260, PZ3 + 40]]) if (t > t0) { const P = popOut(t, t0, to); put_(z, () => onStage(id, { happy: true, blink: blinkAt(t, id.length), talk: id === 'clemencia' && win(t, 178.8, 181) }, P.x, z, { y: Math.max(0, P.y) })); }
      if (t > A3.BARON) { const u = seg(t, A3.BARON, A3.BARON + 1.6); put_(PZ3 - 6, () => baronDraw(t, PX3 + HAT3.x + u * 200, STG + HAT3.y + u * 220, PZ3 - 6, { wide: u < 1, happy: u >= 1 }, { jet: .4, shadow: false })); }
    },
    fx: t2 => { for (const t0 of [A3.DOVE, A3.UMB, A3.PIPA, A3.BRUNO, A3.CLEM, A3.BARON]) if (win(t2, t0, t0 + .5)) { const p = toPx(PJ(PX3 + HAT3.x, -STG - HAT3.y - 20, PZ3 - 7)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(PZ3) * U)), t2 - t0, 14, Math.floor(t0), [[255, 240, 200], [255, 200, 240], [200, 230, 255]], 14, 16, .5); }
      teConfetti(t2, A3.BOOM, { n: 260 }); teStreamers(t2, A3.BOOM + .2); teSparks(t2, A3.BOOM, -800, 1560, 2.2); teSparks(t2, A3.BOOM, 800, 1560, 2.2); } });
  bigWord('¡TACHÁN!', t, A3.PIPA, A3.PIPA + 1, '#ffd84a', { y: .2, size: 60 });
}
/* =========================== 4 · RAMIRO LAGOS: «CUAC-FU Y TERCERA VEZ» =========================== */
const A4 = { CH1: 191.6, CH2: 193.6, KICK: 195.6, HAT: [197.6, 200.4], CLIMB: [201.0, 203.6], WALK: [203.6, 204.4], DIVE: [205.6, 206.6], OUT: 212.6, BOW: 213.4 };
const TOWER = { x: 180, z: 2000 }, CANDL = { x: -560, z: 2100 }, BOARDS = [[-240, 1860, 50], [240, 1860, 50], [0, 1960, 120]];
function ramiroA4(t) { const base = { spy: true, feet: true, shades: true };
  if (t < A4.CH1 - .4) return { x: 0, y: 0, z: 1850, f: { ...base, blink: blinkAt(t, 1) } };
  if (t < A4.CH2 - .4) return { x: -160, y: 0, z: 1850, f: { ...base, chop: win(t, A4.CH1 - .2, A4.CH1 + .3) }, flip: true };
  if (t < A4.KICK - .6) return { x: 160, y: 0, z: 1850, f: { ...base, chop: win(t, A4.CH2 - .2, A4.CH2 + .3) } };
  if (t < A4.KICK + .6) { const u = seg(t, A4.KICK - .6, A4.KICK + .6); return { x: lerp(160, 0, u), y: hop(u, 140), z: lerp(1850, 1940, u), f: { ...base, kick: true, chop: true }, rot: -u * TAU }; }
  if (t < A4.CLIMB[0]) return { x: 0, y: 0, z: 1940, f: { ...base, nohat: win(t, A4.HAT[0], A4.HAT[1]), chop: win(t, A4.HAT[0] - .3, A4.HAT[0] + .3) } };
  if (t < A4.CLIMB[1]) { const u = seg(t, A4.CLIMB[0], A4.CLIMB[1]); return { x: TOWER.x - 20, y: u * 500, z: TOWER.z - 2, f: { ...base, step: Math.floor(t * 5) % 2 } }; }
  if (t < A4.DIVE[0]) { const u = seg(t, A4.WALK[0], A4.WALK[1]); return { x: TOWER.x - 20 + u * 120, y: 500 + 4, z: TOWER.z - 2, f: { ...base, ...(u > 0 && u < 1 ? waddle(t) : { blink: blinkAt(t, 1) }) } }; }
  if (t < A4.DIVE[1]) { const u = seg(t, A4.DIVE[0], A4.DIVE[1]); return { x: lerp(TOWER.x + 100, TANK.x, u), y: lerp(504, 40, u * u) + hop(u, 80), z: lerp(TOWER.z - 2, TANK.z, u), f: { ...base, chop: true }, rot: u * 2.6 }; }
  if (t < A4.OUT) return { swim: true };
  const u = seg(t, A4.OUT, A4.OUT + .7); return { x: lerp(TANK.x, TANK.x - 200, u), y: TANK.h * (1 - u) + hop(u, 60), z: lerp(TANK.z, 1800, u), f: { ...base, blink: blinkAt(t, 1) } };
}
function sceneRamiroA(t) {
  const R = ramiroA4(t), splash = t > A4.DIVE[1], hatGone = t > A4.HAT[0] + 1.1;
  const cam = t < 190.6 ? CAMG.host : t < 196.6 ? shake(CAMG.stage(0, 1880, 3.0), t, [A4.CH1, A4.CH2, A4.KICK].some(a => win(t, a, a + .3)) ? .5 : 0) : t < 200.8 ? CAMG.stage(-260, 2000, 2.4, -STG - 120) : t < 205.4 ? frc(TOWER.x + 60, TOWER.z, 2.6, -STG - 420, 20) : t < 207.8 ? CAMG.wide : t < 210.6 ? CAMG.jury : t < 212.6 ? CAMG.mid(TANK.x, TANK.z, .9) : CAMG.wide;
  galaShot(t, cam, { screen: 'dojo', screenGlow: '255,160,120', wash: { col: [255, 236, 210], k: .85 }, follow: t > 190 && t < 214 && !R.swim ? [R.x ?? 0, R.z ?? 1850, 160, .8] : null, juryO: { wet: t > 207.6, wide: win(t, 207.6, 210.4) },
    items: put_ => {
      /* las tablas, que sujetan dos becarios y Severino (la de arriba) */
      for (const [i, [x, z, y]] of BOARDS.entries()) { const tB = [A4.CH1, A4.CH2, A4.KICK][i]; put_(z + 4, () => { const who = i < 2 ? 'becario' : 'severino'; onStage(who, { wide: true, blink: blinkAt(t, 10 + i), mouthO: who === 'severino' && win(t, tB, tB + .8) }, x + (i === 0 ? -60 : i === 1 ? 60 : 0), z + 30, { flip: i === 1, h: 60 }); });
        put_(z, () => ttBoard(t, x, y, z, t < tB ? -1 : t - tB)); }
      /* el candelabro con tres velas que apaga la fedora */
      put_(CANDL.z, () => { bill(TTX.cand, CANDL.x, -STG, CANDL.z, { k: 1.4 }); for (const [k, dx] of [-50, 0, 50].entries()) { const off = t > A4.HAT[0] + .6 + k * .25; if (!off) { candleFlame(t, CANDL.x + dx, -STG - 122, CANDL.z - 1, dx + 7, 1, { light: false }); const p = PJ(CANDL.x + dx, -STG - 126, CANDL.z); LGT(p[0], p[1], 120 * PS(CANDL.z), '255,190,110', .4); teHole(p[0], p[1], 160 * PS(CANDL.z), .8); }
        else if (t < A4.HAT[0] + 2.6 + k * .25) { const p = toPx(PJ(CANDL.x + dx, -STG - 126, CANDL.z)); steamPuffs(t, p[0], p[1], 10 * PS(CANDL.z) * U, .6, { n: 3, rise: 2 }); } } });
      put_(TOWER.z, () => bill(TTX.tower, TOWER.x, -STG, TOWER.z));
      put_(TANK.z, () => ttTank(t, { slosh: splash ? Math.max(0, 1 - (t - A4.DIVE[1]) * .3) : 0, inside: wl => { if (R.swim) { const c = pxCell('ramiro', TANK.z), [fx, fy] = pxFoot(TANK.x + Math.sin(t) * 30, -(wl) - 6, TANK.z - 10); pxBlit(elencoCanvas('ramiro', { spy: true, shades: true, quack: win(t, 211.6, 212.2) }), fx, fy, c, { crop: 18 }); posMark('ramiro', TANK.x, STG + TANK.h, TANK.z, 30); } } }));
      if (!R.swim) put_(R.z - 1, () => { pxShadow('ramiro', R.x, R.z, STG + R.y, { w: 12 }); pxDraw('ramiro', R.f, R.x, STG + R.y, R.z, { rot: R.rot, flip: R.flip }); posMark('ramiro', R.x, STG + R.y, R.z, 40); });
    },
    fx: t2 => { if (win(t2, A4.HAT[0], A4.HAT[1])) { const u = seg(t2, A4.HAT[0], A4.HAT[1]), [x, y, z] = boomerang(u, [0, -STG - 56, 1940], [CANDL.x, -STG - 130, CANDL.z], 60), p = toPx(PJ(x, y, z)); fedoraPx(p[0], p[1], 16 * PS(z) * U, t2 * 18); }
      ttSplash(t2, A4.DIVE[1], -1320, 1130); if (win(t2, A4.DIVE[1], A4.DIVE[1] + .6)) { const p = toPx(PJ(TANK.x, -STG - TANK.h - 10, TANK.z)); pxBurst(p[0], p[1], Math.max(2, Math.round(4 * PS(TANK.z) * U)), t2 - A4.DIVE[1], 24, 7, [[170, 220, 250], [255, 255, 255]], 26, 30, .6); }
      teSparks(t2, A4.BOW, -800, 1560, 2); teSparks(t2, A4.BOW, 800, 1560, 2); } });
  for (const [a, w] of [[A4.CH1, '¡CRAC!'], [A4.CH2, '¡CRAC!'], [A4.KICK, '¡CUAC-FU!']]) bigWord(w, t, a, a + .9, '#ffd84a', { y: .2, size: 64 });
  bigWord('¡SPLASH!', t, A4.DIVE[1], A4.DIVE[1] + 1.2, '#8ad8ff', { y: .24, size: 66 });
}
