/* =====================================================================
   EL JURAMENTO ROTO · I · EL CINE: la inauguración (Próspero corta la cinta), el apagón y la cuenta atrás,
   los dos contraplanos del público durante la película y las luces que se encienden al final
   ===================================================================== */
const CI = { A: 0, PLATEA: 8.0, MAYOR: 14.0, CUT: 23.0, MAGOS: 27.4, BIEN: 29.4, DIM: 31.0, BEAM: 33.0, COUNT: 33.6, PRES: 36.6, PUSH: 37.6, END: 42.0 };
const CF = { FANAL: [246.4, 250.0], SOPLO: [293.0, 296.0], A: 372.0, LIGHTS: [372.0, 375.0], PLATEA: 375.2, MAYOR: 383.0, END: 394.0 };
/* ---------- la inauguración ---------- */
function prosperoCI(t) {
  if (t < CI.MAYOR + .4) return null;
  const walk = seg(t, CI.MAYOR + .4, CI.MAYOR + 2.6), x = lerp(1100, 260, sm(walk)), out = seg(t, CI.DIM, CI.DIM + 2.2);
  return { x: out > 0 ? lerp(260, 1200, sm(out)) : x, y: 110, z: 1560, f: { happy: !win(t, 15.2, 22.6), talk: (win(t, 15.0, 22.4) || win(t, CI.CUT - .6, CI.CUT + 1.6) || win(t, CI.MAGOS, CI.MAGOS + 2.2)) && Math.floor(t * 6) % 2 === 0, sash: true, blink: blinkAt(t, 3), ...(walk > 0 && walk < 1 || out > 0 && out < 1 ? walk3(t) : {}) }, flip: out > 0 || walk < 1 };
}
const walk3 = t => walk(t, .2);
function camCI(t) {
  const wide = frz(0, 1700, .62, -500, 40), stage = fcm(250, 1560, 2.4, -190, 50, 0, 1100), two = fcm(160, 1560, 1.4, -220, 60, 0, 1000), scr = frz(0, CINE.Z, .88, (CINE.Y0 + CINE.Y1) / 2, 0, 0, 500);
  if (t < CI.PLATEA) return camKeys(t, [[0, push(wide, .96)], [CI.PLATEA, wide]]);
  if (t < CI.CUT - 1.4) return camKeys(t, [[CI.MAYOR, two], [CI.CUT - 1.4, push(two, 1.06)]]);
  if (t < CI.CUT + 2.4) return stage;
  if (t < CI.DIM) return two;
  if (t < CI.PUSH) return camKeys(t, [[CI.DIM, wide], [CI.PUSH, push(wide, 1.12)]]);
  return camKeys(t, [[CI.PUSH, push(wide, 1.12)], [CI.END, push(scr, 1.35)]], 'in');
}
function sceneCineSala(t) {
  if (t >= CI.PLATEA && t < CI.MAYOR) return sceneCineGente(t);
  if (t >= CI.BIEN && t < CI.DIM) return cinePlatea(t, frz(0, 560, 1.25, -40, 10, 0, -200), id => ({ happy: true, mouthO: ['tito', 'pipa', 'bruno', 'teo'].includes(id) }), { house: 1, cheer: 1 });
  SOL.on = 0; camSet(camCI(t)); fill('#000');
  const house = 1 - seg(t, CI.DIM, CI.DIM + 2), P = prosperoCI(t), proj = seg(t, CI.BEAM, CI.BEAM + .5);
  const screen = t < CI.COUNT ? scrLogo : t < CI.PRES ? scrCuenta(CI.COUNT) : scrTexto([['EL CINE DE ALMAGRE', .07], ['PRESENTA', .12]]);
  drawTeatro(t, { curtain: 1, house, wash: { col: [255, 236, 210], k: lerp(.05, .75, house) }, screen: 'off', foot: lerp(.15, 1, house), audience: true, applause: win(t, CI.CUT, CI.CUT + 4) ? 1 : 0, cheer: win(t, CI.CUT, CI.CUT + 3.6) ? 1 : 0,
    items: put_ => { cinePantalla(t, screen, t < CI.BEAM ? .3 : proj); cineCinta(t, CI.CUT);
      /* Tito y Pipa bajan corriendo por el pasillo */
      if (t < CI.PLATEA) { const u = seg(t, .4, 6.6); actor(put_, 'pipa', { ...walk(t, .15), happy: true, talk: win(t, 4.4, 6.0) }, -30, hop(((t * 3) % 1), 6), lerp(250, 1000, u), { noMark: false }); actor(put_, 'tito', { ...walk(t + .1, .17), wide: win(t, 6.0, 8), talk: win(t, 6.2, 7.8) }, 50, 0, lerp(160, 900, seg(t, .9, 7.2)), {});
        put_(lerp(160, 900, seg(t, .9, 7.2)) - 2, () => palomitas(78, 40, lerp(160, 900, seg(t, .9, 7.2)) - 2, 1)); }
      if (P) { actor(put_, 'prospero', P.f, P.x, P.y, P.z, { flip: P.flip }); put_(P.z - 6, () => tijeras(t, P.x + (P.flip ? -60 : 60), 150, P.z - 6, t < CI.CUT - .5 ? .6 + .4 * Math.sin(t * 2.4) : t < CI.CUT ? 1 : clamp(1 - (t - CI.CUT) * 6), P.flip)); } },
    fx0: t2 => { if (t2 > CI.CUT) teConfetti(t2, CI.CUT + .1, { n: 260, z0: 1300, z1: 2200 }); },
    fx: t2 => { cineHaz(t2, proj); } });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
/* el contraplano de la sala antes de empezar: la gente charla */
function sceneCineGente(t) {
  cinePlatea(t, camKeys(t, [[CI.PLATEA, frz(-60, 560, 1.3, -40, 10, 0, -200)], [CI.MAYOR, frz(60, 560, 1.36, -40, 10, 0, -200)]]), id => ({ happy: id === 'pipa' || id === 'teo', talk: (id === 'valeria' && win(t, 9.4, 11.4)) || (id === 'teo' && win(t, 11.8, 13.4)), quack: id === 'ramiro' && win(t, 8.4, 9.0) }), { house: 1, stage: .4 });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
/* ---------- los dos contraplanos durante la película ---------- */
function sceneCineFanal(t) {
  const u = t - CF.FANAL[0];
  cinePlatea(t, camKeys(t, [[CF.FANAL[0], frz(140, 560, 1.6, -40, 10, 0, -200)], [CF.FANAL[1], frz(160, 560, 1.75, -40, 10, 0, -200)]]), id => ({ wide: true, mouthO: u > .3 && u < 2.4, happy: false }), { col: [110, 240, 140], stage: 1, noPop: u > .5,
    items: put_ => { put_(280, () => palomitasVuelan(t, CF.FANAL[0] + .5, 200, 290)); } });
  postFx(t, { tone: [236, 255, 240], vig: .6 });
}
function sceneCineSoplo(t) {
  cinePlatea(t, frz(-200, 560, 1.7, -40, 10, 0, -200), id => id === 'fermin' ? { blink: true, worry: true, sweat: true } : { wide: true }, { col: [70, 160, 90], stage: .6 });
  postFx(t, { tone: [220, 236, 226], vig: .7 });
}
/* ---------- las luces al final ---------- */
function sceneCineFinal(t) {
  const house = seg(t, CF.LIGHTS[0], CF.LIGHTS[1]);
  if (t >= CF.PLATEA && t < CF.MAYOR) {
    const who = t < 377.6 ? 'pipa' : t < 380.8 ? 'tito' : 'ramiro', cx = { pipa: 260, tito: 180, ramiro: -260 }[who];
    cinePlatea(t, frz(cx * .9, 560, 2.2, -40, 14, 0, -200), id => ({ happy: id !== 'tito', wide: id === 'pipa' && t < 377.6, tears: id === 'tito', sad: id === 'tito' && t < 380.8, talk: id === who, quack: id === 'ramiro' && t > 380.8 }), { house: 1, stage: .3 });
    return postFx(t, { tone: [255, 244, 232], vig: .5 });
  }
  SOL.on = 0; const P = { x: lerp(1100, 300, sm(seg(t, CF.MAYOR, CF.MAYOR + 1.6))), f: { happy: true, sash: true, talk: win(t, CF.MAYOR + 1.4, CF.MAYOR + 4.4) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 3), ...(t < CF.MAYOR + 1.6 ? walk(t, .2) : {}) } };
  camSet(t < CF.MAYOR ? camKeys(t, [[CF.A, frz(0, 1700, .7, -520, 40)], [CF.PLATEA, frz(0, 1700, .62, -500, 40)]]) : camKeys(t, [[CF.MAYOR, fcm(250, 1560, 1.9, -200, 70, 0, 1000)], [CF.END, fcm(220, 1560, 1.6, -210, 70, 0, 1000)]])); fill('#000');
  drawTeatro(t, { curtain: 1, house: t < CF.MAYOR ? house : 1, wash: { col: [255, 236, 210], k: .7 }, screen: 'off', audience: true, applause: t > CF.MAYOR + 4 ? 1.2 : 0, cheer: t > CF.MAYOR + 4.2 ? 1 : 0,
    items: put_ => { cinePantalla(t, scrTexto([['Continuará…', .14], ['Episodio II · La Deuda de Cera', .07]]), t < CF.MAYOR ? 1 - house * .5 : .5); cineCinta(t, -100);
      if (t >= CF.MAYOR) actor(put_, 'prospero', P.f, P.x, 110, 1560, { flip: true }); },
    fx0: t2 => { if (t2 > CF.MAYOR + 4.4) teConfetti(t2, CF.MAYOR + 4.5, { n: 220, z0: 1300, z1: 2200 }); },
    fx: t2 => { cineHaz(t2, t2 < CF.MAYOR ? 1 - house * .7 : .3); } });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
