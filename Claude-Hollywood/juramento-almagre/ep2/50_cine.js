/* =====================================================================
   EL JURAMENTO ROTO · II · EL CINE: la segunda función (Tito se ha atado un hilo rojo de lana), el apagón y la cuenta atrás;
   y las luces del final (Tito se lo quita, «por si acaso»)
   ===================================================================== */
const C2 = { A: 0, PLATEA: 6.6, SHH: 15.0, DIM: 15.6, BEAM: 17.6, COUNT: 18.2, PRES: 21.2, PUSH: 22.2, END: 26.0 };
const F2 = { A: 322.0, LIGHTS: [322.0, 325.0], PLATEA: 325.2, MAYOR: 336.0, END: 344.0 };
/* el hilo de lana roja atado alrededor de la cesta de Tito (en el mundo, y↑) */
function lanaTito(t, x, y, z, k = 1) { if (k < .01) return; const s = PS(z), p = PJ(x, -y, z); ctx.strokeStyle = `rgba(214,40,52,${k})`; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], 30 * s, 7 * s, 0, 0, PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p[0] + 26 * s, p[1] + 3 * s); ctx.quadraticCurveTo(p[0] + 40 * s, p[1] + 14 * s + Math.sin(t * 3) * 3 * s, p[0] + 34 * s, p[1] + 26 * s); ctx.stroke(); }
function camC2(t) { const wide = frz(0, 1700, .62, -500, 40), scr = frz(0, CINE.Z, .88, (CINE.Y0 + CINE.Y1) / 2, 0, 0, 500);
  if (t < C2.PUSH) return camKeys(t, [[C2.DIM, wide], [C2.PUSH, push(wide, 1.12)]]); return camKeys(t, [[C2.PUSH, push(wide, 1.12)], [C2.END, push(scr, 1.35)]]); }
function sceneCine2(t) {
  if (t < C2.PLATEA || (t >= C2.PLATEA && t < C2.DIM)) {
    if (t < C2.PLATEA) { SOL.on = 0; camSet(camKeys(t, [[0, push(frz(0, 1700, .62, -500, 40), .95)], [C2.PLATEA, frz(0, 1700, .62, -500, 40)]])); fill('#000');
      drawTeatro(t, { curtain: 1, house: 1, wash: { col: [255, 236, 210], k: .7 }, screen: 'off', audience: true, items: put_ => { cinePantalla(t, scrTitulo('EPISODIO II', 'La Deuda de Cera', .8), .3); } });
      return postFx(t, { tone: [255, 244, 232], vig: .5 }); }
    const tito = t < 13.4 ? (t < 10.6 ? 'tito' : 'pipa') : 'tito', cx = { tito: 180, pipa: 240 }[tito];
    cinePlatea(t, camKeys(t, [[C2.PLATEA, fcm(cx, 560, 2.4, -60, 40, 0, -200)], [C2.SHH, fcm(cx, 560, 2.6, -60, 40, 0, -200)]]), id => ({ happy: id === 'tito' && t < 10.6, talk: (id === 'tito' && (win(t, 7.6, 10.2) || win(t, 13.4, 14.6))) || (id === 'pipa' && win(t, 10.8, 13.0)), wide: id === 'tito' && t > 12.6, quack: id === 'ramiro' && t > 15 }),
      { house: 1, stage: .4, items: put_ => { put_(290, () => lanaTito(t, 180, 58, 292)); } });
    return postFx(t, { tone: [255, 244, 232], vig: .5 });
  }
  SOL.on = 0; camSet(camC2(t)); fill('#000');
  const house = 1 - seg(t, C2.DIM, C2.DIM + 2), proj = seg(t, C2.BEAM, C2.BEAM + .5), screen = t < C2.COUNT ? scrTitulo('EPISODIO II', 'La Deuda de Cera', .8) : t < C2.PRES ? scrCuenta(C2.COUNT) : scrTexto([['EL CINE DE ALMAGRE', .07], ['PRESENTA', .12]]);
  drawTeatro(t, { curtain: 1, house, wash: { col: [255, 236, 210], k: lerp(.05, .7, house) }, screen: 'off', foot: lerp(.15, 1, house), audience: true, items: put_ => { cinePantalla(t, screen, t < C2.BEAM ? .3 : proj); }, fx: t2 => cineHaz(t2, proj) });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
function sceneCine2Final(t) {
  const house = seg(t, F2.LIGHTS[0], F2.LIGHTS[1]);
  if (t >= F2.PLATEA && t < F2.MAYOR) { const who = t < 328.6 ? 'tito' : t < 331.2 ? 'pipa' : 'valeria', cx = { tito: 180, pipa: 240, valeria: 282 }[who], untie = seg(t, 325.6, 328.0);
    cinePlatea(t, fcm(cx, 560, 2.4, -60, 40, 0, -200), id => ({ happy: id !== 'tito' || t > 328, talk: id === who, wide: id === 'tito' && t < 326, laugh: id === 'pipa' }), { house: 1, stage: .3, items: put_ => { put_(290, () => lanaTito(t, 180 + untie * 30, 58 - untie * 40, 292, 1 - untie)); } });
    return postFx(t, { tone: [255, 244, 232], vig: .5 }); }
  SOL.on = 0; const P = { x: lerp(1100, 300, sm(seg(t, F2.MAYOR, F2.MAYOR + 1.6))), f: { happy: true, sash: true, talk: win(t, F2.MAYOR + 1.4, F2.MAYOR + 4.4) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 3), ...(t < F2.MAYOR + 1.6 ? walk(t, .2) : {}) } };
  camSet(t < F2.MAYOR ? camKeys(t, [[F2.A, frz(0, 1700, .7, -520, 40)], [F2.PLATEA, frz(0, 1700, .62, -500, 40)]]) : camKeys(t, [[F2.MAYOR, fcm(250, 1560, 1.9, -200, 70, 0, 1000)], [F2.END, fcm(220, 1560, 1.6, -210, 70, 0, 1000)]])); fill('#000');
  drawTeatro(t, { curtain: 1, house: t < F2.MAYOR ? house : 1, wash: { col: [255, 236, 210], k: .7 }, screen: 'off', audience: true, applause: t > F2.MAYOR + 4 ? 1.2 : 0, cheer: t > F2.MAYOR + 4.2 ? 1 : 0,
    items: put_ => { cinePantalla(t, scrTexto([['Continuará…', .14], ['Episodio III · La Última Luna', .07]]), t < F2.MAYOR ? 1 - house * .5 : .5); if (t >= F2.MAYOR) actor(put_, 'prospero', P.f, P.x, 110, 1560, { flip: true }); },
    fx0: t2 => { if (t2 > F2.MAYOR + 4.4) teConfetti(t2, F2.MAYOR + 4.5, { n: 200, z0: 1300, z1: 2200 }); }, fx: t2 => cineHaz(t2, t2 < F2.MAYOR ? 1 - house * .7 : .3) });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
