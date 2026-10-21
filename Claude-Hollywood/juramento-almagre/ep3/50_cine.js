/* =====================================================================
   EL JURAMENTO ROTO · III · EL CINE: la última función (Tito ya no trae hilo rojo: trae cinta verde), el apagón y la cuenta atrás;
   y al final las luces, la sala entera en pie y Próspero que anuncia que el cine se queda
   ===================================================================== */
const C3 = { A: 0, PLATEA: 6.6, SHH: 15.0, DIM: 15.6, BEAM: 17.6, COUNT: 18.2, PRES: 21.2, PUSH: 22.2, END: 26.0 };
const F3 = { A: 314.0, LIGHTS: [314.0, 317.0], PLATEA: 317.2, OVA: 329.6, MAYOR: 336.0, END: 350.0 };
/* la cinta verde atada a la cesta de Tito (en el mundo, y↑) */
function cintaTito(t, x, y, z, k = 1) { if (k < .01) return; const s = PS(z), p = PJ(x, -y, z); ctx.strokeStyle = `rgba(60,170,90,${k})`; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], 30 * s, 7 * s, 0, 0, PI); ctx.stroke();
  ctx.fillStyle = `rgba(60,170,90,${k})`; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0] + 24 * s, p[1] + 6 * s); ctx.lineTo(p[0] + 24 * s + sx * 10 * s, p[1] - 2 * s); ctx.lineTo(p[0] + 24 * s + sx * 10 * s, p[1] + 12 * s); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(p[0] + 24 * s, p[1] + 6 * s); ctx.quadraticCurveTo(p[0] + 34 * s, p[1] + 18 * s + Math.sin(t * 3) * 3 * s, p[0] + 30 * s, p[1] + 28 * s); ctx.stroke(); }
function camC3(t) { const wide = frz(0, 1700, .62, -500, 40), scr = frz(0, CINE.Z, .88, (CINE.Y0 + CINE.Y1) / 2, 0, 0, 500);
  if (t < C3.PUSH) return camKeys(t, [[C3.DIM, wide], [C3.PUSH, push(wide, 1.12)]]); return camKeys(t, [[C3.PUSH, push(wide, 1.12)], [C3.END, push(scr, 1.35)]]); }
function sceneCine3(t) {
  if (t < C3.DIM) {
    if (t < C3.PLATEA) { SOL.on = 0; camSet(camKeys(t, [[0, push(frz(0, 1700, .62, -500, 40), .95)], [C3.PLATEA, frz(0, 1700, .62, -500, 40)]])); fill('#000');
      drawTeatro(t, { curtain: 1, house: 1, wash: { col: [255, 236, 210], k: .7 }, screen: 'off', audience: true, items: put_ => { cinePantalla(t, scrTitulo('EPISODIO III', 'La Última Luna', .8), .3); } });
      return postFx(t, { tone: [255, 244, 232], vig: .5 }); }
    const who = t < 12.4 ? 'tito' : 'pipa', cx = { tito: 180, pipa: 240 }[who];
    cinePlatea(t, camKeys(t, [[C3.PLATEA, fcm(cx, 560, 2.4, -60, 40, 0, -200)], [C3.SHH, fcm(cx, 560, 2.6, -60, 40, 0, -200)]]), id => ({ happy: (id === 'tito' && t < 12.4) || id === 'pipa', talk: (id === 'tito' && (win(t, 7.6, 9.6) || win(t, 10.2, 12.2))) || (id === 'pipa' && win(t, 12.6, 14.4)), quack: id === 'ramiro' && t > 15 }),
      { house: 1, stage: .4, items: put_ => { put_(290, () => cintaTito(t, 180, 58, 292)); } });
    return postFx(t, { tone: [255, 244, 232], vig: .5 });
  }
  SOL.on = 0; camSet(camC3(t)); fill('#000');
  const house = 1 - seg(t, C3.DIM, C3.DIM + 2), proj = seg(t, C3.BEAM, C3.BEAM + .5), screen = t < C3.COUNT ? scrTitulo('EPISODIO III', 'La Última Luna', .8) : t < C3.PRES ? scrCuenta(C3.COUNT) : scrTexto([['EL CINE DE ALMAGRE', .07], ['PRESENTA', .12]]);
  drawTeatro(t, { curtain: 1, house, wash: { col: [255, 236, 210], k: lerp(.05, .7, house) }, screen: 'off', foot: lerp(.15, 1, house), audience: true, items: put_ => { cinePantalla(t, screen, t < C3.BEAM ? .3 : proj); }, fx: t2 => cineHaz(t2, proj) });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
/* las luces, los comentarios, la ovación de pie y Próspero en el escenario */
function sceneCine3Final(t) {
  const house = seg(t, F3.LIGHTS[0], F3.LIGHTS[1]);
  if (t >= F3.PLATEA && t < F3.OVA) { const who = t < 320.4 ? 'tito' : t < 323.4 ? 'pipa' : t < 326.4 ? 'valeria' : 'ramiro', cx = { tito: 180, pipa: 240, valeria: 282, ramiro: -260 }[who];
    cinePlatea(t, fcm(cx * .95, 560, 2.3, -60, 40, 0, -200), id => ({ happy: true, tears: id === 'tito', talk: id === who && who !== 'ramiro', quack: id === 'ramiro' && who === 'ramiro', laugh: id === 'pipa' && who === 'pipa' }), { house: 1, stage: .3, items: put_ => { put_(290, () => cintaTito(t, 180, 58, 292)); } });
    return postFx(t, { tone: [255, 244, 232], vig: .5 }); }
  if (t >= F3.OVA && t < F3.MAYOR) { const u = seg(t, F3.OVA, F3.OVA + 1.2);
    cinePlatea(t, camKeys(t, [[F3.OVA, frz(0, 560, 1.15, -40, 10, 0, -200)], [F3.MAYOR, frz(0, 560, 1.05, -60, 10, 0, -200)]]), id => ({ happy: true, mouthO: ['tito', 'pipa', 'bruno', 'teo'].includes(id), tears: id === 'tito' }), { house: 1, cheer: .4 + 1.2 * u, stage: .3 });
    return postFx(t, { tone: [255, 244, 232], vig: .5 }); }
  SOL.on = 0; const P = { x: lerp(1100, 300, sm(seg(t, F3.MAYOR, F3.MAYOR + 1.6))), f: { happy: true, sash: true, talk: (win(t, F3.MAYOR + 1.4, F3.MAYOR + 4.6) || win(t, 342.4, 345.4)) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 3), ...(t < F3.MAYOR + 1.6 ? walk(t, .2) : {}) } };
  camSet(t < F3.MAYOR ? camKeys(t, [[F3.A, frz(0, 1700, .7, -520, 40)], [F3.PLATEA, frz(0, 1700, .62, -500, 40)]]) : camKeys(t, [[F3.MAYOR, fcm(250, 1560, 1.9, -200, 70, 0, 1000)], [F3.END, fcm(150, 1560, 1.3, -260, 70, 0, 900)]])); fill('#000');
  drawTeatro(t, { curtain: 1, house: t < F3.MAYOR ? house : 1, wash: { col: [255, 236, 210], k: .7 }, screen: 'off', audience: true, applause: t > F3.MAYOR - .1 ? 1.4 : 0, cheer: t > F3.MAYOR - .1 ? 1.2 : 0,
    items: put_ => { cinePantalla(t, scrTexto([['Fin', .16], ['El Juramento Roto', .07]]), t < F3.MAYOR ? 1 - house * .5 : .5); if (t >= F3.MAYOR) actor(put_, 'prospero', P.f, P.x, 110, 1560, { flip: true }); },
    fx0: t2 => { if (t2 > F3.MAYOR + 4.6) teConfetti(t2, F3.MAYOR + 4.7, { n: 300, z0: 1200, z1: 2200 }); }, fx: t2 => cineHaz(t2, t2 < F3.MAYOR ? 1 - house * .7 : .3) });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
