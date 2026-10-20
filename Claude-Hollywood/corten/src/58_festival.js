/* =====================================================================
   ¡CORTEN! · EL FESTIVAL: el anuncio de Sinergia (y la sala que se duerme), «¡Corten!» como película muda en blanco y negro,
   la ovación y el aplausómetro que revienta, la última toma (congelada en B/N con iris) y los créditos con las tomas falsas
   ===================================================================== */
const FS = { A: 282.0, SIN: 289.4, SINEND: 307.4, CLAPS: 307.8, PRO: 309.0, PLA: [312.4, 316.6], DIM: 316.6, BEAM: 317.0, COUNT: 317.2, PUSH: 319.6, END: 321.0 };
const BECS = [[-760, 1620], [-640, 1660], [-880, 1660]];
function becariosStage(put_, t, f = {}) { for (const [i, [x, z]] of BECS.entries()) actor(put_, 'becario', { happy: true, blink: blinkAt(t, i + 2), ...f }, x, 110, z, { noMark: i > 0, h: 90 }); }
function sceneFestival(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 6) % 2 === 0;
  /* los contraplanos de la sala: aburrimiento; y Pipa que no quiere mirar */
  if (win(t, 295.0, 299.0) || win(t, 303.4, 306.0)) { const late = t > 300;
    plateaCT(t, ctEnc(late ? -200 : 120, 560, 2.0, -60, 40, 0, -200), id => ({ blink: ['ramiro', 'tito', 'fermin', 'teo', 'bruno'].includes(id) || (late && ['severino', 'hortensia'].includes(id)), mouthO: id === 'fermin' && !late && win(t, 296, 297.6), sleep: id === 'tito' }), { house: .08, stage: .7, col: [196, 200, 210], noPop: true,
      items: put_ => { const [rx, rz] = seatOf('ramiro'); put_(rz - 1, () => { const p = PJ(rx + 10, -100, rz - 1), s = PS(rz); ctx.fillStyle = 'rgba(240,240,250,.9)'; ctx.font = `700 ${Math.max(5, 16 * s)}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText('z', p[0] + Math.sin(t * 2) * 4 * s, p[1] - ((t * 20) % 30) * s); ctx.fillText('Z', p[0] + 14 * s, p[1] - 20 * s - ((t * 20 + 15) % 30) * s); }); } });
    return postFx(t, { tone: [220, 226, 240], vig: .6 }); }
  if (win(t, ...FS.PLA)) { const [px, pz] = seatOf('pipa');
    plateaCT(t, ctEnc(220, 560, 3.0, -60, 40, 0, -100), id => ({ wide: id === 'pipa', sad: id === 'pipa', blink: id === 'pipa' ? true : undefined, happy: id === 'tito', talk: (id === 'pipa' && talk(313.4, 314.8)) || (id === 'tito' && talk(315.0, 316.0)) }), { house: .4, stage: .4 });
    return postFx(t, { tone: [255, 244, 232], vig: .55 }); }
  SOL.on = 0; const dim = t > FS.SIN && t < FS.SINEND + .6 ? 1 : seg(t, FS.DIM, FS.DIM + 1.2), house = 1 - dim * .92;
  const wide = frz(0, 1700, .62, -500, 40), scr = ctEnc(0, CINE.Z, .92, (CINE.Y0 + CINE.Y1) / 2, 0, 0, 400), stage = ctEnc(250, 1560, 1.9, -200, 70, 0, 1000);
  const cam = t < FS.SIN ? camKeys(t, [[FS.A, push(wide, .96)], [285.4, wide], [FS.SIN, stage]]) : t < FS.SINEND ? camKeys(t, [[FS.SIN, wide], [292.0, scr], [FS.SINEND, push(scr, 1.04)]]) : t < FS.PUSH ? camKeys(t, [[FS.SINEND, wide], [FS.PUSH, push(wide, 1.12)]]) : camKeys(t, [[FS.PUSH, push(wide, 1.12)], [FS.END, push(scr, 1.35)]], 'in');
  camSet(cam); fill('#000');
  const screen = t < FS.SIN ? scrFestival : t < FS.SINEND + .4 ? scrSinergia(FS.SIN) : t < FS.COUNT ? scrFestival : t < FS.COUNT + 2.4 ? scrCuenta(FS.COUNT) : scrTexto([['PIPA COPETE', .07], ['PRESENTA', .12]]);
  drawTeatro(t, { curtain: 1, house, wash: { col: [255, 236, 210], k: lerp(.05, .7, house) }, screen: 'off', foot: lerp(.15, 1, house), audience: true, applause: win(t, FS.CLAPS, FS.CLAPS + 1.6) ? .08 : 0,
    items: put_ => { cinePantalla(t, screen, t < FS.SIN || win(t, FS.SINEND + .4, FS.BEAM) ? .45 : 1);
      if (t < FS.DIM) prosperoStage(put_, t, FS.A - 1.6, { talk: talk(285.8, 287.8) || talk(288.0, 289.6) || talk(FS.PRO, 312.0), wide: win(t, FS.SINEND, FS.PRO) }, 520);
      if (t > FS.SIN - .6 && t < FS.DIM) becariosStage(put_, t, { happy: true, talk: false }); },
    fx: t2 => cineHaz(t2, t2 > FS.SIN && t2 < FS.SINEND + .4 ? 1 : seg(t2, FS.BEAM, FS.BEAM + .5)) });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
/* =========================== LA PELÍCULA MUDA =========================== */
/* [desde, hasta, tipo, …]: 'rot' (líneas), 't1'…'t5' (variante, tl inicial, velocidad), 'contra' (quién) */
const PM = [
  [321.0, 325.4, 'rot', [['Pipa Copete presenta', .8], ['¡CORTEN!', 2.2, false], ['o el Pato Enmascarado', .8]]],
  [325.4, 328.6, 'rot', [['Almagre dormía tranquilo…', 1], ['hasta que llegó un héroe.', 1]]],
  [328.6, 331.6, 't1', 1, -.5, 1.5], [331.6, 333.4, 'contra', 'risa'],
  [333.4, 335.4, 'rot', [['¡Nuestro héroe no se rinde!', 1.1]]],
  [335.4, 337.6, 't1', 2, -.3, 1.8], [337.6, 340.4, 't1', 7, -.3, 1.4],
  [340.4, 343.4, 'rot', [['Mientras tanto, junto al río,', 1], ['acechaba un fantasma terrible…', 1]]],
  [343.4, 351.2, 't2', 0, 4.4, 1.5], [351.2, 353.2, 'contra', 'fermin'],
  [353.2, 355.8, 'rot', [['¡Los fantasmas se llevaron', 1], ['el susto de su vida!', 1]]],
  [355.8, 357.8, 'rot', [['Y en la playa… el amor.', 1.1]]],
  [357.8, 362.8, 't3', 0, 3.4, 1.4],
  [362.8, 365.2, 'rot', [['El amor… siempre moja.', 1.3]]],
  [365.2, 368.2, 'rot', [['El malvado Doctor Beige rió…', 1], ['y rió… y rió…', 1]]],
  [368.2, 372.6, 't4', 0, 0, 2.6], [372.6, 374.6, 'contra', 'beige'],
  [374.6, 376.6, 'rot', [['Y entonces… ¡el gran final!', 1.2]]],
  [376.6, 384.4, 't5', 0, 1.4, 2.0],
  [384.4, 388.0, 'rot', [['FIN', 2.0, false], ['Una película de Pipa Copete', .9], ['y todo Almagre', .9]]],
];
/* una toma vista desde la cámara de Tito (sin equipo), en el tiempo tq (a saltos) */
function filmToma(n, tq, tl, v = 1) {
  SOL.on = n === 1 || n === 5 ? 1 : 0;
  if (n === 1) { const T = toma1(tq, tl, v, { film: true }); camSet(T.film); fill('#a8c4d8'); drawPlaza(tq, { ren: 1, water: 1, hour: 11, flag: true, items: T.items, fx: T.fx }); }
  if (n === 2) { const T = toma2(tq, tl, { film: true }); camSet(T.film); fill('#d8a890'); drawRibera(tq, { hour: 18.6, mist: .3, fish: true, plums: .3, lanterns: { n: 0 }, scarves: 0, birdhouses: 0, hung: 0, items: T.items, fx: T.fx }); }
  if (n === 3) { const T = toma3(tq, tl, { film: true }); camSet(T.film); fill('#f0b080'); drawPlaya(tq, { ren: 1, sunset: .82, umbrellas: false, items: T.items, fx: T.fx }); }
  if (n === 4) { const T = toma4(tq, tl, { film: true }); camSet(T.film); fill('#a8c4d8'); drawPlaza(tq, { ren: 1, water: 0, hour: T.hour, night: T.night, lit: .8, flag: true, balcony: T.balcony }); }
  if (n === 5) { const T = toma5(tq, tl, { film: true }); camSet(T.film); fill('#a8c4d8'); drawPlaza(tq, { ren: 1, water: 1, hour: 10.5, night: .25 * T.rain, flag: true, items: T.items, fx: T.fx }); }
}
function contraMudo(t, who) {
  const f = id => ({ happy: true, mouthO: ['tito', 'pipa', 'bruno', 'teo', 'fermin'].includes(id) && Math.floor(t * 5) % 2 === 0, tears: id === 'fermin' || id === 'tito', laugh: id === 'beige' || id === 'pipa', point: id === 'beige' && who === 'beige' });
  const cam = who === 'fermin' ? ctEnc(-200, 560, 2.6, -60, 40, 0, -200) : who === 'beige' ? ctEnc(260, 760, 2.4, -60, 40, 0, -100) : ctEnc(200, 560, 2.2, -60, 40, 0, -200);
  plateaCT(t, cam, f, { house: .06, stage: 1, col: [214, 214, 220], cheer: .6 });
  postFx(t, { tone: [226, 228, 236], vig: .6 });
}
function scenePeliMuda(t) {
  const P = PM.find(p => t >= p[0] && t < p[1]) || PM[PM.length - 1], tq = mudoT(t);
  if (P[2] === 'rot') return mudoRotulo(t, P[0], P[1], P[3]);
  if (P[2] === 'contra') return contraMudo(t, P[3]);
  const n = +P[2][1], tl = P[4] + (tq - P[0]) * P[5]; filmToma(n, tq, tl, P[3] || 1);
  mudoPost(t, { k: 1 });
}
/* =========================== LA OVACIÓN =========================== */
const OV = { A: 388.0, METER: [388.4, 391.8], BURST: 391.8, WIN: 395.0, WALK: [396.6, 399.0], END: 408.0 };
const OV_EQ = [['pipa', -420], ['tito', -260], ['bruno', -120], ['severino', 20]];
function sceneOvacion(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 6) % 2 === 0, m = t < OV.BURST ? sm(seg(t, ...OV.METER)) * 1.15 : 1.2 + .1 * Math.sin(t * 30), bu = t - OV.BURST, w = seg(t, ...OV.WALK);
  const meter = ctEnc(-760, 1394, 1.15, -540, 40, 0, 300), wide = ctEnc(0, 1560, 1.9, -200, 60, 0, 1000), pipa = ctEnc(-330, 1560, 3.0, -180, 50, 0, 1150), bec = ctEnc(-760, 1640, 2.6, -190, 50, 0, 1100);
  SOL.on = 0; camSet(t < OV.WIN - .6 ? shake(meter, t, win(t, OV.BURST, OV.BURST + .5) ? .8 : 0) : t < 399.4 ? wide : t < 406.2 ? camKeys(t, [[399.4, pipa], [406.2, push(pipa, 1.06)]]) : bec); fill('#000');
  drawTeatro(t, { curtain: 1, house: 1, wash: { col: [255, 236, 210], k: .8 }, screen: 'off', audience: true, applause: m, cheer: t > OV.BURST ? 1.3 : .6, chase: true,
    items: put_ => { cinePantalla(t, scrTexto([['¡CORTEN!', .16], ['de Pipa Copete y todo Almagre', .07]]), .5);
      prosperoStage(put_, t, OV.A - 1.6, { talk: talk(392.6, 394.6) || talk(395.0, 397.4), wide: win(t, OV.BURST, 392.6) }, 380);
      becariosStage(put_, t, { happy: true, wide: win(t, OV.BURST, 395), talk: talk(406.4, 408.0) });
      if (t > OV.WALK[0]) for (const [i, [id, x]] of OV_EQ.entries()) actor(put_, id, { happy: true, tears: id === 'pipa' && t > 404, talk: id === 'pipa' && (talk(399.6, 401.8) || talk(402.2, 404.0) || talk(404.4, 406.0)), blink: blinkAt(t, i), ...(w < 1 ? walk(t + i * .1, .22) : {}) }, lerp(-1500 - i * 140, x, sm(w)), 110, 1520 + i * 10, { h: ALTO[id] }); },
    fx0: t2 => { if (t2 > OV.WIN + .4) teConfetti(t2, OV.WIN + .4, { n: 320, z0: 1300, z1: 2300 }); },
    fx: t2 => { /* el aplausómetro revienta: chispas y trozos de bombilla */
      if (bu > 0 && bu < 2.4) { const top = toPx(PJ(-1120, -880, TE.CZ - 30)), s = PS(TE.CZ) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 70; i++) { const an = -PI / 2 + (hsh(i, 1) - .5) * 2.6, v = 300 + hsh(i, 2) * 500, x = top[0] + Math.cos(an) * v * bu * s * .8, y = top[1] + Math.sin(an) * v * bu * s * .8 + 600 * bu * bu * s; ctx.fillStyle = `rgba(255,${180 + hsh(i, 3) * 70 | 0},${80 + hsh(i, 4) * 120 | 0},${1 - bu / 2.4})`; ctx.fillRect(x, y, 3 * U, 3 * U); }
        const g = ctx.createRadialGradient(top[0], top[1], 0, top[0], top[1], 200 * s); g.addColorStop(0, `rgba(255,240,200,${.9 * Math.max(0, 1 - bu * 2)})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(top[0] - 200 * s, top[1] - 200 * s, 400 * s, 400 * s); ctx.restore(); T0(); } } });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
  bigWord('¡BOING!', t, OV.BURST, OV.BURST + 1.0, '#ffd84a', { y: .22, size: 50 });
}
/* =========================== LA ÚLTIMA TOMA (congelada en B/N, con iris) =========================== */
const FT = { A: 408.0, CLAP: 413.4, ACC: 414.2, LOOK: 416.2, FREEZE: 417.4, BW: [417.4, 418.4], IRIS: [418.6, 421.0], FIN: 421.0, END: 424.0 };
const FT_LINE = [['valeria', -560, 1700], ['teo', -450, 1720], ['hortensia', -680, 1740], ['beige', 520, 1700], ['lola', 640, 1730], ['fermin', 400, 1680], ['prospero', 760, 1760], ['clemencia', 880, 1740], ['becario', -800, 1760]];
function sceneUltimaToma(t) {
  const tf = t < FT.FREEZE ? t : FT.FREEZE, talk = (a, b) => win(tf, a, b) && Math.floor(tf * 6) % 2 === 0, wide = ctEnc(0, 1600, 1.45, -230, 70, 0, 900), pipa = ctEnc(-300, 1540, 3.6, -170, 50, 0, 1150);
  if (t >= FT.FIN) return mudoRotulo(t, FT.FIN, FT.END + 1, [['FIN', 2.4, false], ['¡Corten!', 1.1]]);
  SOL.on = 0; camSet(t < FT.LOOK || t >= FT.FREEZE ? wide : pipa); fill('#000');
  let rp = null;
  drawTeatro(tf, { curtain: 1, house: 1, wash: { col: [255, 236, 210], k: .85 }, screen: 'off', audience: true, applause: .5, cheer: tf > FT.ACC ? .8 : .3,
    items: put_ => { cinePantalla(tf, scrTexto([['¡CORTEN!', .16]]), .4);
      for (const [id, x, z] of FT_LINE) actor(put_, id, { happy: true, sash: id === 'prospero', blink: blinkAt(tf, x * .01), legL: tf > FT.ACC && Math.floor(tf * 4 + x) % 2 }, x, 110, z, { flip: x > 0, noMark: true });
      for (const [id, x, y, sd] of [['rosaura', -300, 330, 0], ['evaristo', 0, 380, 1], ['pituca', 300, 340, 2]]) actor(put_, id, { laugh: true, ph: Math.floor(tf * 6 + sd) % 4 }, x, y + Math.sin(tf * 2 + sd) * 10, 1900, { a: .8, shadow: false, noMark: true });
      actorX(put_, 'pipa', { happy: tf > FT.LOOK, talk: talk(408.6, 411.2) || talk(414.2, 415.0) || talk(416.4, 417.4), blink: blinkAt(tf, 9) }, -300, 110, 1540, { h: 64, flip: tf > FT.LOOK ? false : false });
      put_(1538, () => ctMegafono(tf, -270, 180, 1538, false, win(tf, 414.2, 415.0) ? 1 : 0));
      actor(put_, 'tito', { happy: true, blink: blinkAt(tf, 1) }, -520, 110, 1560, {}); put_(1555, () => ctCamara(tf, -440, 110, 1555, { roll: tf > FT.ACC }));
      actor(put_, 'bruno', { happy: true, blink: blinkAt(tf, 5) }, 200, 110, 1560, { flip: true }); put_(1555, () => ctPertiga(tf, [190, 156, 1555], [40, 330, 1560]));
      actor(put_, 'severino', { happy: true, talk: talk(411.6, 413.2), blink: blinkAt(tf, 3) }, 300, 110, 1580, { flip: true }); put_(1576, () => ctClaqueta(tf, 266, 174, 1576, FT.CLAP, ['ESC. FINAL', 'TOMA 1', 'DIR. PIPA']));
      put_(1500, () => { const x = 0, y = 110, z = 1500; ctCapa(tf, x, y, z, { flap: .6 }); pxDraw('ramiro', { ...SPY_R, quack: win(tf, 415.2, 415.8), happy: true }, x, y, z, {}); posMark('ramiro', x, y, z, 40); rp = toPx(PJ(x, -(y + 25), z)); }); },
    fx0: t2 => teConfetti(t2, FT.A - 3, { n: 120, z0: 1300, z1: 2300 }) });
  postFx(tf, { tone: [255, 244, 232], vig: .5 });
  if (t >= FT.FREEZE) { const ix = rp ? rp[0] / W : .5, iy = rp ? rp[1] / H : .5; mudoPost(t, { k: sm(seg(t, ...FT.BW)), iris: sm(seg(t, ...FT.IRIS)) * .985, ix, iy, box: t > FT.BW[1] - .4 }); }
}
/* =========================== LOS CRÉDITOS (con las tomas falsas en B/N) =========================== */
const CRD = { A: 424.0, END: 444.0 };
const CRD_SEG = [[424.0, 428.0, 1, 2, -.3, 1.4, [['Dirección', 'PIPA COPETE'], ['Cámara', 'TITO MIMBRE'], ['Sonido (y calcetín)', 'BRUNO COPETE']]],
  [428.0, 432.0, 2, 1, 6.6, 1.6, [['El Pato Enmascarado', 'RAMIRO LAGOS'], ['El fantasma', 'FERMÍN'], ['Los fantasmas de verdad', 'ROSAURA, EVARISTO Y PITUCA']]],
  [432.0, 436.0, 3, 1, 6.4, 1.2, [['La pareja', 'VALERIA OCAMPO Y TEO CAZORLA'], ['El malo', 'DOCTOR BEIGE'], ['Música', 'LOLA FRECUENCIA']]],
  [436.0, 440.0, 5, 1, 3.6, 2.4, [['El castillo', 'HORTENSIA'], ['Claqueta', 'SEVERINO MANSILLA'], ['Presentó', 'DON PRÓSPERO COPETE']]]];
function sceneCreditos(t) {
  const k = H / 1000;
  if (t >= 440.0) { mudoRotulo(t, 440.0, CRD.END + 1, [['¡Corten!', 2.0, false], ['Almagre Studios · hecho solo con código', .7]]); return fadeTo('#000', seg(t, CRD.END - 1.6, CRD.END)); }
  const S = CRD_SEG.find(s => t >= s[0] && t < s[1]) || CRD_SEG[0], tq = mudoT(t), tl = S[4] + (tq - S[0]) * S[5];
  filmToma(S[2], tq, tl, S[3]); mudoPost(t, { k: 1 });
  /* la banda de los créditos */
  const [x0, w] = mudoBox(), a = clamp((t - S[0]) / .4) * clamp((S[1] - t) / .4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x0, H * .62, w, H * .32);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; S[6].forEach(([r, n], i) => { const cx = x0 + w * (i + .5) / 3; ctx.fillStyle = 'rgb(220,214,200)'; ctx.font = `italic ${Math.round(24 * k)}px "Playfair Display", Georgia, serif`; ctx.fillText(r, cx, H * .72); ctx.fillStyle = 'rgb(250,246,236)'; ctx.font = `700 ${Math.round((n.length > 18 ? 22 : 30) * k)}px "Playfair Display", Georgia, serif`; ctx.fillText(n, cx, H * .8); });
  ctx.restore(); T0();
  fadeTo('#000', 1 - seg(t, CRD.A, CRD.A + .4));
}
