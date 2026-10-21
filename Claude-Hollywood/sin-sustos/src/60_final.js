/* =====================================================================
   FERMÍN, SIN SUSTOS · EL REENCUENTRO, LA FIESTA EN REJILLA, LA VUELTA Y LOS CRÉDITOS
   · en la calle a oscuras llegan unos faros: el autobús de Almagre. «¡Cuac!» detrás de él. Farolillos: «¡SORPRESA!». Los Ulloa: «¡BUUU!».
     Fermín grita… y se ríe. «Y yo a vosotros. ¡Hasta a los sustos!»;
   · la fiesta en la calle gris: tarta, confeti, la radio de Lola; un becario baila; vuelve la luz y el cartel dice SONREÍR SÍ COTIZA;
   · el domingo en la plaza: el último «¡Cuac!» (SUSTO Nº 5 · Y CONTANDO) y FIN.
   ===================================================================== */
const RE = { A: 378.0, BUS: [378.4, 383.0], OUT: [384.0, 385.6], RAM: [388.4, 389.0], JUMP: 389.4, LIGHTS: 391.0, BOO: 394.0, HUG: [398.8, 400.6], END: 416.0 };
const FI = { A: 416.0, CONF: 417.0, BLOW: 421.0, POWER: [426.4, 428.4], END: 436.0 };
const VU = { A: 436.0, WALK: [436.6, 440.6], RAM: [440.4, 441.0], JUMP: 441.2, BOO: 449.2, FIN: [451.2, 454.0], END: 454.0 };
const CRD = { A: 454.0, END: 470.0 };
/* dónde está cada amigo en el reencuentro (rodean a Fermín, que está en x −120, z 700): [id, x, z, viene de x] */
const AMIGOS = [['pipa', -260, 690, 600], ['tito', -380, 720, 700], ['lola', 40, 740, 800], ['hortensia', 160, 760, 900], ['beige', -520, 760, 500], ['valeria', 280, 780, 1000], ['teo', 380, 790, 1100], ['severino', -640, 780, 400]];
function sceneReencuentro(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, bu = seg(t, ...RE.BUS), bx = lerp(-2800, 700, 1 - Math.pow(1 - bu, 2)), ou = seg(t, ...RE.OUT), F0 = [-120, 700];
  const fx = lerp(SR.DOOR.x, F0[0], ou), fz = lerp(RJ.ZF - 40, F0[1], ou), ju = seg(t, RE.JUMP, RE.JUMP + .9), jb = seg(t, RE.BOO + 1.2, RE.BOO + 2.0), hug = seg(t, ...RE.HUG), lu = seg(t, RE.LIGHTS, RE.LIGHTS + .6), ru = seg(t, ...RE.RAM);
  const wide = ctEnc(-100, 760, 1.6, -120, 40, 0, 100), two = ctEnc(-80, 700, 3.4, -55, 40, 0, 250), group = ctEnc(-120, 730, 2.4, -70, 40, 0, 200), close = ctEnc(-120, 700, 5.0, -45, 40, 0, 320);
  SOL.on = 0; camSet(t < RE.OUT[1] ? camKeys(t, [[RE.A, { x: -300, y: -40, z: -400, zoom: .45, ty: 400 }], [RE.BUS[1], { x: -200, y: -60, z: -200, zoom: .55, ty: 380 }], [RE.OUT[1], wide]]) : t < RE.LIGHTS ? camKeys(t, [[RE.OUT[1], wide], [RE.RAM[0], two], [RE.LIGHTS, push(two, 1.1)]]) : t < 397.4 ? camKeys(t, [[RE.LIGHTS, group], [397.4, push(group, 1.05)]]) : t < 404.6 ? camKeys(t, [[397.4, close], [404.6, push(close, 1.06)]]) : t < 411.8 ? group : camKeys(t, [[411.8, two], [RE.END, push(two, 1.1)]]));
  drawRJ(t, { night: 1, power: 0, cars: false, off: () => 1,
    items: put_ => {
      if (t > RE.BUS[0]) put_(840, () => ssBus(t, bx, 840, { dir: 1, v: bu < 1 ? 600 : 0, lights: 1, door: t > RE.LIGHTS - .4 ? 1 : 0, inside: t > RE.LIGHTS ? .5 : 0, night: true }));
      if (t > RE.OUT[0]) actor(put_, 'fermin', { ...(ou > 0 && ou < 1 ? walk(t, .25) : {}), worry: t < RE.JUMP, wide: win(t, RE.JUMP, RE.LIGHTS + 1) || win(t, RE.BOO, RE.BOO + 3.4), mouthO: win(t, RE.JUMP, RE.JUMP + 1) || win(t, RE.BOO + 1.2, RE.BOO + 2.6), melt: win(t, RE.BOO + 1.2, RE.BOO + 3.4), sweat: t < RE.BOO + 3.4, happy: t > RE.BOO + 3.4, tears: win(t, 400.0, 412.0), arms: win(t, RE.JUMP, RE.JUMP + 1) || win(t, RE.BOO + 1.2, RE.BOO + 2.4) || (hug > 0 && hug < 1) ? 'up' : undefined, talk: talk(386.4, 387.4) || talk(389.8, 390.8) || talk(395.4, 396.8) || talk(397.6, 399.2) || talk(402.6, 404.2) || talk(408.0, 409.6) || talk(410.2, 411.6) || win(t, 414.4, 416) && Math.floor(t * 8) % 2 === 0, blink: blinkAt(t, 1) }, fx + trem(t, t < RE.BOO + 3.4 ? 1.4 : win(t, 414.4, 416) ? 1.4 : .3), hop(ju, 70) + hop(jb, 90) + hop(seg(t, ...RE.HUG), 40), fz, { flip: win(t, RE.RAM[0], RE.LIGHTS) });
      /* Ramiro aparece detrás de él */
      if (t > RE.RAM[0] - .1) actor(put_, 'ramiro', { quack: win(t, 389.0, 389.8), happy: t > 390, blink: blinkAt(t, 5) }, lerp(-260, -180, ru) + (hug > 0 ? lerp(0, 40, hug) : 0), hop(ru, 30), 680, { flip: false, after: () => { if (t > RE.LIGHTS) ssFarolillo(t, lerp(-260, -180, ru) + 18, 46, 679, FAROL_COL[0], lu, 0); } });
      /* los demás salen del autobús y de detrás de la marquesina, con farolillos */
      if (t > RE.LIGHTS - .2) AMIGOS.forEach(([id, x, z, x0], i) => { const u = seg(t, RE.LIGHTS - .2 + i * .08, RE.LIGHTS + .8 + i * .08), xx = lerp(x0, x, sm(u)) + (hug > 0 ? (F0[0] - x) * .35 * sm(hug) : 0), zz = z;
        actor(put_, id, { ...(u > 0 && u < 1 ? walk(t, .2) : {}), happy: true, wide: win(t, RE.LIGHTS + .8, RE.LIGHTS + 2.4), laugh: id === 'beige' && (win(t, 414.2, 416) || win(t, 397.6, 399.2)), talk: (id === 'pipa' && (talk(391.6, 393.0) || talk(400.6, 402.2))) || (id === 'tito' && talk(404.8, 407.6)) || (id === 'beige' && (talk(412.4, 414.0) || talk(414.2, 416))), tears: id === 'pipa' && win(t, 400.0, 410), lantern: id === 'severino', blink: blinkAt(t, i * 3) }, xx, 0, zz, { flip: xx > fx, noMark: !['pipa', 'tito', 'beige'].includes(id),
          after: () => { if (id !== 'severino' && id !== 'beige') ssFarolillo(t, xx + 18, (ALTO[id] ?? 70) * .62, zz - 1, FAROL_COL[(i + 1) % 6], lu, i); } }); });
      if (t > RE.BOO - .6) ulloas(put_, t, -120, lerp(260, 90, seg(t, RE.BOO - .6, RE.BOO + .2)), 820, { a: seg(t, RE.BOO - .6, RE.BOO), boo: win(t, RE.BOO, RE.BOO + 2.6), laugh: t > RE.BOO + 2.6 });
    },
    fx: () => { if (t > RE.BOO - .6) for (const [, dx, dz] of ULLOA) { const p = PJ(-120 + dx, -lerp(260, 90, seg(t, RE.BOO - .6, RE.BOO + .2)) - 40, 820 + dz); LGF(p[0], p[1], 120 * PS(820), '180,210,255', .5 * seg(t, RE.BOO - .6, RE.BOO)); } } });
  postFx(t, { tone: [214, 222, 255], vig: .55 });
}
/* ---------- la fiesta en la calle gris ---------- */
function sceneFiesta(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, beat = Math.floor(t * 132 / 60) % 2, pw = seg(t, ...FI.POWER), sign = t < FI.POWER[1] ? 'no' : t < FI.POWER[1] + .8 ? (Math.floor(t * 12) % 2 ? 1 : 0) : 'si';
  const wide = ctEnc(-100, 740, 1.7, -110, 40, 0, 50), cake = ctEnc(-120, 700, 4.4, -60, 40, 0, 330), billb = { x: 600, y: -1000, z: 500, zoom: .55, ty: -40 };
  SOL.on = 0; camSet(t < FI.BLOW - 1.6 ? camKeys(t, [[FI.A, wide], [FI.BLOW - 1.6, push(wide, 1.05)]]) : t < FI.BLOW + 2 ? cake : t < FI.POWER[0] ? camKeys(t, [[FI.BLOW + 2, wide], [FI.POWER[0], push(wide, 1.06)]]) : t < 427.6 ? { x: 0, y: -40, z: -400, zoom: .45, ty: 400 } : t < 431.0 ? camKeys(t, [[427.6, billb], [431.0, { ...billb, zoom: .6 }]]) : camKeys(t, [[431.0, wide], [FI.END, push(wide, 1.1)]]));
  drawRJ(t, { night: 1, power: pw > .5 ? 1 : 0, off: i => 1 - seg(t, FI.POWER[0] + hsh(i, 5) * 1.4, FI.POWER[0] + hsh(i, 5) * 1.4 + .3), litCol: [255, 226, 170], glow: '255,210,150', cars: false, bill2: sign,
    items: put_ => {
      put_(705, () => mesaTarta(t, -120, 705, { lit: t < FI.BLOW }));
      actor(put_, 'fermin', { happy: true, mouthO: win(t, FI.BLOW - .3, FI.BLOW + .4), talk: talk(422.0, 423.6) || talk(432.6, 434.6), legL: beat, blink: blinkAt(t, 1) }, -120 + trem(t, .4), beat * 3, 640, {});
      const party = [['pipa', -300, 660], ['tito', -420, 700], ['ramiro', 40, 650], ['lola', 160, 700], ['hortensia', 280, 720], ['beige', -560, 740], ['valeria', 400, 740], ['teo', 500, 760], ['severino', -680, 760]];
      party.forEach(([id, x, z], i) => { const b = (beat + i) % 2; actor(put_, id, { happy: true, laugh: id === 'beige', talk: (id === 'pipa' && talk(426.0, 427.4)) || (id === 'severino' && talk(430.6, 432.4)), legL: b, lantern: id === 'severino', blink: blinkAt(t, i * 5) }, x, b * 4, z, { flip: x > -120, noMark: !['pipa', 'severino', 'lola'].includes(id), after: () => { if (id === 'lola') radioPx(t, x + 26, 30, z - 1, true); } }); });
      /* los becarios se asoman por el portal; uno baila */
      for (let i = 0; i < 3; i++) { const u = seg(t, 419.0 + i * .6, 420.6 + i * .6), x = SR.DOOR.x - 60 + i * 60 + (i === 1 ? lerp(0, 160, seg(t, 424.0, 425.0)) : 0), z = lerp(RJ.ZF - 40, 820, u) + (i === 1 ? lerp(0, -40, seg(t, 424.0, 425.0)) : 0), dance = i === 1 && t > 426.2; actor(put_, 'becario', { happy: dance || t > 428, wide: !dance && t < 426, talk: i === 1 && talk(424.0, 425.6), legL: dance ? beat : 0 }, x, dance ? beat * 5 : 0, z, { flip: i === 2, noMark: i !== 1, h: 90, a: clamp(u * 3) }); }
      ulloas(put_, t, -120, 160 + Math.sin(t * 2) * 10, 900, { a: .9, laugh: true });
    } });
  postFx(t, { tone: [236, 226, 255], vig: .5 });
  confeti(t, FI.CONF, { n: 120, spread: 4 });
  if (t > FI.END - 1.2) fadeTo('#000', seg(t, FI.END - 1.2, FI.END));
}
/* ---------- la vuelta: el domingo en la plaza ---------- */
function sceneVuelta(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, wu = seg(t, ...VU.WALK), fx = lerp(-700, -60, wu), ju = seg(t, VU.JUMP, VU.JUMP + .9), ru = seg(t, ...VU.RAM), rx = lerp(260, 70, ru), boo = t > VU.BOO;
  const walkCam = camKeys(t, [[VU.A, ctEnc(-520, 560, 2.0, -60, 40, 0, 150)], [VU.WALK[1], ctEnc(-80, 560, 2.4, -55, 40, 0, 150)]]), close = ctEnc(-60, 560, 5.0, -40, 40, 0, 300), wide = ctEnc(0, 700, 1.6, -100, 40, 0, 100);
  SOL.on = 1; camSet(t < 445.6 ? walkCam : t < 448.8 ? close : camKeys(t, [[448.8, wide], [VU.END, push(wide, 1.05)]]));
  drawPlaza(t, { ren: 1, water: 1, hour: 10.0, flag: true, fiesta: true,
    items: put_ => {
      actor(put_, 'fermin', { ...(wu > 0 && wu < 1 ? walk(t, .18) : {}), happy: t < VU.JUMP || t > 442.2, mouthO: win(t, VU.JUMP, 442.2) || (boo && t < 450.6), wide: win(t, VU.JUMP, 442.2) || (boo && t < 450.6), melt: win(t, VU.JUMP + .2, 442.2), arms: win(t, VU.JUMP, 442.2) ? 'up' : undefined, talk: talk(442.6, 445.0) || talk(446.0, 448.8), blink: blinkAt(t, 1) }, fx + trem(t, boo ? 2.2 : win(t, VU.JUMP, 442.2) ? 2 : .5), hop(ju, 80) + (boo ? hop(seg(t, VU.BOO + .3, VU.BOO + 1.1), 60) : 0), 560, { flip: wu > 0 && wu < 1 ? false : false, after: () => { if (t < VU.JUMP) ssMaleta(fx + 20, 2, 559); } });
      if (t < VU.JUMP) put_(561, () => {}); else put_(561, () => ssMaleta(fx - 40, 0, 561));
      if (t > VU.RAM[0]) actor(put_, 'ramiro', { quack: win(t, 440.8, 441.6), happy: t > 441.6, blink: blinkAt(t, 5) }, rx, hop(ru, 40), 620, { flip: true });
      gente(put_, t, [['pipa', 300, 760, { happy: true }], ['tito', 420, 800, { happy: true }], ['lola', 540, 780, { happy: true }], ['hortensia', -360, 800, { happy: true }], ['severino', -520, 820, { happy: true }], ['valeria', 660, 830, { happy: true }], ['teo', 760, 840, { happy: true }], ['beige', -660, 840, { laugh: true }]], { cx: -60 });
      ulloas(put_, t, 0, boo ? 90 : 220, 760, { a: 1, boo: win(t, VU.BOO, VU.BOO + 1.6), laugh: t > VU.BOO + 1.6 });
    } });
  postFx(t, { tone: [255, 248, 236], vig: .4 });
  confeti(t, 450.4, { n: 90, spread: 3 });
  sustoSello(t, 450.0, 5, 'SUSTO Nº 5 · Y CONTANDO');
  if (t > VU.FIN[0]) { const k = insK(), a = clamp((t - VU.FIN[0]) / .8); insText('FIN', W / 2, H * .5, 160 * k, '"Bebas Neue", sans-serif', 'rgb(250,246,236)', { a, glow: 'rgba(40,24,14,.9)' }); }
}
/* ---------- créditos ---------- */
const CREDITOS = [['FERMÍN, SIN SUSTOS', ''], ['Fermín Arrieta', 'el flan del 4.º B'], ['Ramiro', '«Cuac»'], ['Rosaura, Evaristo y Pituca Ulloa', '«¡Buu!»'], ['Pipa Copete', '«¡Acción!»'], ['El Doctor Beige', '«¡Muajaja!»'],
  ['Tito Mimbre', 'la cámara de galletas'], ['Lola', 'Radio Medialuna, 88.8'], ['Severino Mansilla', 'el que llegó primero'], ['Hortensia, Valeria y Teo', 'la tarta, el baile y los farolillos'], ['Los becarios de Sinergia', '(sin comentarios)'], ['', 'Hecho solo con código: Canvas 2D y WebAudio'], ['Claude Hollywood', 'Almagre']];
function sceneCreditos(t) {
  const u = t - CRD.A, k = insK();
  SOL.on = 0; camSet(ctEnc(0, 1100, 1.4, -150, 40, 0, 100));
  drawPlaza(t, { ren: 1, water: 1, hour: 21.4, night: 1, lit: .9, fiesta: true, flag: true, balcony: () => pancarta(t, '¡FELIZ CUMPLE, FERMÍN!', 'de parte de todo Almagre'),
    items: put_ => gente(put_, t, [['fermin', 0, 760, { happy: true }], ['ramiro', 120, 760, { happy: true }], ['pipa', -140, 780, { happy: true }], ['tito', -260, 800, { happy: true }], ['lola', 260, 800, { happy: true }], ['beige', 400, 820, { laugh: true }], ['severino', -400, 820, { happy: true, lantern: true }], ['hortensia', 520, 840, { happy: true }], ['valeria', -520, 840, { happy: true }], ['teo', -640, 860, { happy: true }]], { beat: true, bpm: 132 }) });
  grade([120, 110, 130]); postFx(t, { tone: [226, 228, 255], vig: .6 });
  const sp = 170 * k, y0 = Math.max(H + 20 * k - u * sp, H * .42 - (CREDITOS.length - 1) * 104 * k);
  CREDITOS.forEach(([a, b], i) => { const y = y0 + i * 104 * k; if (y < -100 * k || y > H + 100 * k) return; if (i === 0) insText(a, W / 2, y, 86 * k, '"Bebas Neue", sans-serif', 'rgb(250,214,128)', { glow: 'rgba(0,0,0,.8)' }); else { insText(a, W / 2, y, 40 * k, '"Josefin Sans", sans-serif', 'rgb(250,246,236)', { w: 700, glow: 'rgba(0,0,0,.8)' }); if (b) insText(b, W / 2, y + 40 * k, 30 * k, '"Caveat", cursive', 'rgb(250,214,160)', { w: 700, glow: 'rgba(0,0,0,.8)' }); } });
  fadeTo('#000', 1 - seg(t, CRD.A, CRD.A + .6));
}
