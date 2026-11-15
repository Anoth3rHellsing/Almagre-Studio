/* =====================================================================
   FERMÍN, SIN SUSTOS · LA NOCHE DEL SÁBADO EN EL MÓDULO 47-B
   · el cumpleaños: la magdalena con una vela, «Cumpleaños feliz…» cantado bajito, la radio rosa (Lola: «Almagre te echa de menos»);
   · el apagón: Rejilla se apaga torre a torre; en la cápsula, oscuridad y silencio; Fermín vuelve a temblar;
   · el flashback: lo que pasaba DESPUÉS de cada susto (la mano que te levanta); «Lo que me da miedo de verdad… es estar solo».
   ===================================================================== */
const CM = { A: 312.0, LIGHT: 314.6, SING: 316.4, RADIO: 326.0, BLOW: 339.6, END: 342.0 };
const AP = { A: 342.0, OFF: [343.0, 346.0], DARK: 347.2, FB: [356.0, 360.0, 364.0, 368.0, 372.0], END: 378.0 };
function sceneCumple(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, lit = t > CM.LIGHT && t < CM.BLOW ? 1 : 0, smoke = t > CM.BLOW ? t - CM.BLOW : -1, radio = t > CM.RADIO;
  const two = cEnc(-60, 330, 4.2, -50, 40, 120, -85), cake = cEnc(-116, 318, 8.0, -60, 30, 230, -85), wide = cEnc(0, 320, 2.6, -80, 40, 40, -85), face = cEnc(0, 330, 6.4, -40, 40, 200, -85);
  SOL.on = 0; camSet(t < CM.LIGHT + 1 ? camKeys(t, [[CM.A, wide], [CM.LIGHT, two]]) : t < 325.6 ? camKeys(t, [[CM.LIGHT + 1, cake], [325.6, push(cake, 1.1)]]) : t < 334.4 ? camKeys(t, [[325.6, two], [334.4, push(two, 1.1)]]) : t < CM.BLOW + 1.2 ? face : camKeys(t, [[CM.BLOW + 1.2, two], [CM.END, wide]]));
  drawCapsula(t, { night: 1, lamp: 0, radio, cake: { lit, smoke }, clock: '21:00',
    items: put_ => actor(put_, 'fermin', { sad: t > 323.4, happy: win(t, CM.LIGHT, 323.4), tears: win(t, 334.4, 341.6), talk: talk(316.6, 319.6) || talk(320.2, 323.0) || talk(323.4, 325.6), mouthO: win(t, CM.BLOW - .3, CM.BLOW + .4), blink: blinkAt(t, 1) || win(t, 335.6, 337.2) }, 10, 0, 330, { flip: true }) });
  postFx(t, { tone: [255, 236, 220], vig: .6 });
  if (t > CM.END - .8) fadeTo('#000', seg(t, CM.END - .8, CM.END));
}
/* el orden del apagón: cada torre y cada bloque a su hora (0…1 = apagado) */
const apagado = (t, i) => seg(t, AP.OFF[0] + hsh(i, 9) * (AP.OFF[1] - AP.OFF[0] - .4), AP.OFF[0] + hsh(i, 9) * (AP.OFF[1] - AP.OFF[0] - .4) + .25);
/* un recuerdo: cálido, con viñeta ovalada y el borde que tiembla un poco (sin filtros por cuadro) */
function recuerdoFx(t, t0, t1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,226,186)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .85); g.addColorStop(0, 'rgba(255,240,214,0)'); g.addColorStop(.7, 'rgba(255,236,206,.35)'); g.addColorStop(1, 'rgba(255,232,200,.95)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const a = clamp((t - t0) / .35) * clamp((t1 - t) / .35); ctx.fillStyle = `rgba(255,246,230,${1 - a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function flashback(t) {
  const [f0, f1, f2, f3, f4] = AP.FB, talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  if (t < f1) {   /* lunes: Ramiro le recoge las naranjas y le da una */
    SOL.on = 1; camSet(ctEnc(0, 650, 3.4, -40, 40, 0, 200));
    drawPlaza(t, { ren: 1, water: 1, hour: 9.4, items: put_ => { actor(put_, 'fermin', { happy: t > f0 + 1.2, sweat: t < f0 + 1.2, blink: blinkAt(t, 1) }, -60, 0, 640, { flip: false }); actor(put_, 'ramiro', { happy: true, quack: win(t, 357.0, 357.6), blink: blinkAt(t, 5) }, 60, 0, 660, { flip: true, after: () => ssNaranja(lerp(40, -30, seg(t, f0 + .6, f0 + 1.6)), 20, 659) }); for (let i = 0; i < 4; i++) put_(650, () => ssNaranja(-130 + i * 30, 0, 650 + i * 6)); } });
    recuerdoFx(t, f0, f1);
  } else if (t < f2) {   /* martes: los Ulloa lo abanican y lo tapan con una manta */
    SOL.on = 0; camSet(ctEnc(-300, 1000, 3.0, -60, 40, 0, 400));
    drawRibera(t, { hour: 18.8, mist: .3, lanterns: { n: 0 }, scarves: 0, birdhouses: 0, hung: 0, items: put_ => { actor(put_, 'fermin', { happy: t > f1 + 1.6, blink: t < f1 + 1.4 }, -300, 0, 980, { rot: t < f1 + 1.4 ? PI / 2 * .9 : 0 }); if (t > f1 + 1.4) put_(979, () => { const a = PJ(-330, -30, 979), b = PJ(-270, -2, 979); ctx.fillStyle = 'rgb(150,40,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); });
      ulloas(put_, t, -300, 50, 1060, { a: 1, laugh: t > f1 + 2, wave: true }); } });
    recuerdoFx(t, f1, f2);
  } else if (t < f3) {   /* miércoles: Pipa le da su helado («para el susto») */
    SOL.on = 1; camSet(ctEnc(-200, 1000, 3.4, -60, 40, 0, 560));
    drawPlaya(t, { ren: 1, sunset: .2, umbrellas: true, items: put_ => { actor(put_, 'fermin', { happy: t > f2 + 1.4, blink: blinkAt(t, 1) }, -260, 0, 1000, {}); actor(put_, 'pipa', { happy: true, talk: talk(365.0, 366.6), blink: blinkAt(t, 9) }, -150, 0, 1010, { flip: true, after: () => ssHelado(lerp(-170, -230, seg(t, f2 + .8, f2 + 1.6)), 30, 1009) }); actor(put_, 'tito', { happy: true, blink: blinkAt(t, 3) }, -40, 0, 1060, { flip: true }); } });
    recuerdoFx(t, f2, f3);
  } else {   /* jueves: Beige y Fermín se ríen juntos */
    SOL.on = 0; const beat = Math.floor(t * 6) % 2; camSet(ctEnc(-120, 720, 3.2, -80, 40, 0, 300));
    drawPlaza(t, { ren: 1, water: 1, hour: 21.6, night: 1, lit: .8, items: put_ => { actor(put_, 'beige', { laugh: true, blink: blinkAt(t, 4) }, -220, beat * 3, 740, {}); actor(put_, 'fermin', { happy: true, mouthO: beat === 1, blink: blinkAt(t, 1) }, -40, beat * 2, 720, { flip: true }); } });
    recuerdoFx(t, f3, f4);
  }
}
function sceneApagon(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  if (t < AP.DARK) {   /* la ciudad se apaga torre a torre */
    const pw = t < AP.OFF[1] + .3 ? 1 : 0; SOL.on = 0; camSet({ x: -300, y: -40, z: -400, zoom: .45, ty: 400 });
    drawRJ(t, { night: 1, power: pw, off: i => apagado(t, i), cars: false, bill2: 'no' });
    postFx(t, { tone: [220, 226, 255], vig: .55 });
    fadeTo('#000', 1 - seg(t, AP.A, AP.A + .5));
    return;
  }
  if (t >= AP.FB[0] && t < AP.FB[4]) return flashback(t);
  const dark = cEnc(-20, 340, 4.6, -45, 40, 140, -85), far = cEnc(0, 320, 2.4, -80, 40, 20, -85);
  SOL.on = 0; camSet(t < AP.FB[0] ? camKeys(t, [[AP.DARK, far], [AP.FB[0], dark]]) : camKeys(t, [[AP.FB[4], dark], [AP.END, push(dark, 1.15)]]));
  const back = t > AP.FB[4];
  drawCapsula(t, { night: 1, dark: 1, lamp: 0, cake: { lit: 0, smoke: -1 },
    items: put_ => actor(put_, 'fermin', { worry: !back, sad: back, wide: win(t, 347.6, 353.6), sweat: !back, tears: back, talk: talk(348.6, 349.6) || talk(351.0, 352.6) || talk(353.8, 355.8) || talk(372.6, 374.8) || talk(375.4, 377.0), blink: blinkAt(t, 1) }, -20 + trem(t, back ? .6 : 1.6), 0, 340, { flip: false, a: .9 }) });
  /* en la oscuridad, solo se ven sus ojos: una máscara que deja a Fermín en penumbra */
  postFx(t, { tone: [200, 210, 250], vig: .75 });
  fadeTo('#000', 1 - seg(t, AP.DARK, AP.DARK + .6));
}
