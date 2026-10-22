/* =====================================================================
   SOLO LAS PUNTAS · LA TORTUGA Y LOS QUILTROS (un inserto de 30 s en la calle Los Rizos, entre el paradero y la peluquería)
   La Tortuga del barrio hiberna en mitad de la vereda (y repta en sueños, muy despacio). Ramiro la rodea de puntillas y, al otro lado,
   le cierran el paso diez quiltros (larga historia). Corre alrededor de la tortuga, los perros lo siguen en fila, Ramiro salta al
   caparazón y los perros, mareados de tanta vuelta, se desploman y se duermen con los ronquidos de la tortuga.
   El inserto empuja todo lo que viene después NK_INS.D segundos: las escenas de después reciben el tiempo de antes (t − D).
   ===================================================================== */
const NK_INS = { A: 95.6, D: 30 };
const NKX = { A: 95.6, WALK: [95.6, 97.6], ROCA: 97.8, REVEAL: [97.6, 99.2], ROSA: 99.4, AROUND: [102.4, 105.2], GRR: 105.4, DOGS: [105.4, 106.8], DIEZ: 107.0, LARGA: 108.4, GUAU: 110.6,
  CHASE: [111.0, 117.4], JUMP: [117.4, 118.2], DIZZY: [118.2, 119.6], PLOF: [119.6, 120.6], NOCHES: 120.8, SLIDE: [122.0, 123.0], WALK2: [123.2, 125.6], END: 125.6 };
let NK_TNOW = null;   // el tiempo real de la película (las escenas de después del inserto reciben t − D)
/* la tortuga repta en sueños por la vereda, muy despacio (t real) */
const tortX = t => lerp(170, 60, clamp((t - 84) / (NKX.END - 84)));
const NK_TZ = 860, NK_E = { rx: 360, rz: 170, w: 2.1 };
/* el ángulo de Ramiro y de cada perro alrededor de la tortuga (0 = a la derecha; negativo = pasa por delante) */
const angR = t => -NK_E.w * (clamp(t, NKX.CHASE[0], NKX.JUMP[0]) - NKX.CHASE[0]);
function angPerro(k, t) { const a0 = angR(t) - .5 - k * .3, d = NKX.DIZZY[1] - NKX.JUMP[0], u = clamp(t - NKX.JUMP[0], 0, d); return a0 - NK_E.w * (u - u * u / (2 * d)); }
const elip = (a, t) => ({ x: tortX(t) + Math.cos(a) * NK_E.rx, z: NK_TZ + Math.sin(a) * NK_E.rz });
/* dónde está cada perro: llegan por la derecha, cierran el paso, persiguen y se duermen donde caen */
function perroAt(k, t) { const block = { x: 520 + k * 58, z: 770 + (k % 3) * 55 };
  if (t < NKX.DOGS[0]) return null;
  if (t < NKX.CHASE[0]) { const u = sm(seg(t, NKX.DOGS[0] + k * .08, NKX.DOGS[1] + k * .08)); return { x: lerp(1500 + k * 70, block.x, u), z: block.z, f: { run: u < 1 ? Math.floor(t * 8 + k) % 2 : 0, bark: (t > NKX.GRR && Math.floor(t * 3 + k) % 3 === 0) || win(t, NKX.GUAU, NKX.GUAU + .5), wag: 0 }, flip: true }; }
  const a = angPerro(k, t), E = elip(a, t), join = sm(seg(t, NKX.CHASE[0] + k * .06, NKX.CHASE[0] + .9 + k * .06)), x = lerp(block.x, E.x, join), z = lerp(block.z, E.z, join);
  const fall = seg(t, NKX.PLOF[0] + k * .08, NKX.PLOF[0] + .3 + k * .08), dx = Math.sin(a) * NK_E.rx;
  if (fall >= 1) return { x, z, f: { sleep: true }, flip: dx < 0, sleep: true };
  return { x, z, y: fall > 0 ? hop(fall, 20) : 0, f: { run: Math.floor(t * 9 + k) % 2, bark: t < NKX.JUMP[0] && Math.floor(t * 4 + k) % 4 === 0, dizzy: t > NKX.JUMP[0] + .4 }, flip: dx < 0, rot: t > NKX.DIZZY[0] ? Math.sin(t * 10 + k) * .15 : 0 }; }
/* Zzz que suben (en px) */
function npZzz(t, x, y, z, k = 1, seed = 0) { const p = toPx(PJ(x, -y, z)), s = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${Math.max(8, 16 * s * k)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = 0; i < 3; i++) { const ph = (t * .45 + i / 3 + seed * .37) % 1; ctx.fillStyle = `rgba(255,255,255,${Math.sin(ph * PI) * .9})`; ctx.fillText('z', p[0] + (ph * 30 + Math.sin(ph * 6 + seed) * 6) * s, p[1] - ph * 60 * s * k); } ctx.restore(); T0(); }
/* la tortuga (y, si ya pasó la persecución, los diez quiltros dormidos a su alrededor). t real */
function tortugaYPerros(put_, t) {
  const tx = tortX(t), snore = Math.floor(t / 1.6) % 2;
  put_(NK_TZ, () => { pxShadow('tortuga', tx, NK_TZ, 0, { w: 200 }); pxDraw('tortuga', { snore, step: t < NKX.END ? Math.floor(t / 2.4) % 2 + 1 : 0 }, tx, 0, NK_TZ); posMark('tortuga', tx, 0, NK_TZ, 200); });
  put_(NK_TZ - 60, () => npZzz(t, tx + 190, 150, NK_TZ - 60, 1.4, 1));
  if (t >= NKX.END) for (let k = 0; k < 10; k++) { const P = perroAt(k, NKX.END); put_(P.z, () => { pxDraw('perro' + k, { sleep: true }, P.x, 0, P.z, { flip: P.flip }); }); if (k % 3 === 0) put_(P.z - 1, () => npZzz(t, P.x, 30, P.z, .7, k)); }
}
function sceneTortuga(t) {
  const tx = tortX(t);
  /* Ramiro */
  let R;
  if (t < NKX.WALK[1]) { const u = seg(t, ...NKX.WALK); R = { x: lerp(CALLE.PARADERO + 120, -260, u), y: 0, z: 900, f: { ...RAM, shades: true, ...(u < 1 ? waddle(t) : {}) } }; }
  else if (t < NKX.AROUND[0]) R = { x: -260, y: 0, z: 900, f: { ...RAM, shades: t < NKX.ROCA, wide: t > NKX.ROCA + 1.6 } };
  else if (t < NKX.CHASE[0]) { const u = sm(seg(t, ...NKX.AROUND)), a = PI + u * PI * .95; const E = { x: tx + Math.cos(a) * 330, z: NK_TZ + Math.sin(a) * -150 };
    R = u >= 1 || t > NKX.AROUND[1] ? { x: E.x, y: 0, z: E.z, f: { ...RAM, wide: t > NKX.GRR, shades: false } } : { x: E.x, y: 0, z: E.z, f: { ...RAM, shades: false, ...(Math.floor(t * 3) % 2 ? { step: 1 } : {}) }, flip: false }; }
  else if (t < NKX.JUMP[0]) { const a = angR(t), E = elip(a, t); R = { x: E.x, y: 0, z: E.z, f: { ...RAM, wide: true, shades: false, ...waddle(t, .09) }, flip: Math.sin(a) < 0 }; }
  else if (t < NKX.SLIDE[0]) { const u = seg(t, ...NKX.JUMP), E = elip(angR(NKX.JUMP[0]), t); R = { x: lerp(E.x, tx - 20, u), y: lerp(0, 232, u) + hop(u, 90), z: lerp(E.z, NK_TZ - 4, u), f: { ...RAM, shades: t > NKX.NOCHES - .4, wide: win(t, NKX.JUMP[1], NKX.PLOF[1]), blink: blinkAt(t, 1), quack: npHabla('ramiro', t) }, onTop: u >= 1 }; }
  else if (t < NKX.WALK2[0]) { const u = seg(t, ...NKX.SLIDE); R = { x: lerp(tx - 20, 400, u), y: lerp(232, 0, u * u), z: lerp(NK_TZ - 4, 900, u), f: { ...RAM, shades: true }, rot: -.5 * Math.sin(u * PI), onTop: true }; }
  else { const u = seg(t, ...NKX.WALK2); R = { x: lerp(400, 430, u), y: 0, z: 900, f: { ...RAM, shades: true, ...(u > 0 && u < 1 ? waddle(t) : {}) } }; }
  /* los planos */
  const wide = cEnc(tx + 120, 900, .95, -140, 50, 0, -140);
  let cam;
  if (t < NKX.REVEAL[0]) cam = cEnc(R.x + 60, 900, 2.6, -50, 80, 0, -90);
  else if (t < NKX.REVEAL[1]) cam = camKeys(t, [[NKX.REVEAL[0], cEnc(-200, 900, 2.6, -60, 80, 0, -90)], [NKX.REVEAL[1], wide]]);
  else if (t < NKX.AROUND[0]) cam = wide;
  else if (t < NKX.GRR) cam = cEnc(R.x, 800, 1.9, -80, 60, 0, -100);
  else if (t < NKX.DIEZ) cam = cEnc(760, 840, 1.5, -80, 60, 0, -100);
  else if (t < NKX.LARGA) cam = cEnc(R.x + 30, R.z, 3.6, -30, 70, 0, -60);
  else if (t < NKX.CHASE[0]) cam = shake(cEnc(600, 840, 1.4, -80, 60, 0, -100), t, win(t, NKX.GUAU, NKX.GUAU + .4) ? .5 : 0);
  else if (t < NKX.PLOF[1]) cam = shake(cEnc(tx, 860, 1.45, -110, 70, 0, -120), t, t < NKX.JUMP[0] ? .12 : 0);
  else if (t < NKX.SLIDE[0]) cam = cEnc(tx, 860, 2.2, -260, 70, 0, -240);
  else cam = camKeys(t, [[NKX.SLIDE[0], wide], [NKX.END, cEnc(560, 960, 1.4, -100, 60, 0, -110)]]);
  camSet(cam);
  drawCalleCN(t, { luz: 'dia', cerrado: true,
    items: put_ => {
      tortugaYPerros(put_, t);
      for (let k = 0; k < 10; k++) { const P = perroAt(k, t); if (P) put_(P.z, () => { if (!P.sleep) pxShadow('perro' + k, P.x, P.z, 0, { w: 14 }); pxDraw('perro' + k, P.f, P.x, P.y ?? 0, P.z, { flip: P.flip, rot: P.rot }); posMark('perro' + k, P.x, 0, P.z, 40); }); }
      if (t > NKX.PLOF[1]) for (let k = 0; k < 10; k += 3) { const P = perroAt(k, t); put_(P.z - 1, () => npZzz(t, P.x, 30, P.z, .7, k)); }
      put_(R.onTop ? NK_TZ - 30 : R.z, () => { if (!R.onTop && !R.y) pxShadow('ramiro', R.x, R.z, 0, { w: 12 }); pxDraw('ramiro', R.f, R.x, R.y, R.z, { flip: R.flip, rot: R.rot }); posMark('ramiro', R.x, R.y, R.z, 40); });
      for (let i = 0; i < 2; i++) { const [x, z] = NKA_R[i]; put_(z, () => { pxShadow('rulo', x, z, 0); pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: blinkAt(t, 3 + i) }, x, 0, z, { flip: i === 1 }); }); }
    },
    fx: t2 => { if (win(t2, NKX.PLOF[0], NKX.PLOF[1] + .4)) { const p = toPx(PJ(tx, -20, NK_TZ - 160)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(700) * U)), t2 - NKX.PLOF[0], 26, 61, [[220, 210, 190], [250, 248, 240]], 40, 10, .8); } } });
  if (win(t, NKX.DOGS[0], NKX.LARGA + 1)) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = insK(); titleText('× 10', W * .84, H * .2, 70 * k, '#ffd84a', { a: clamp((t - NKX.DOGS[0] - .2) / .4) }); ctx.restore(); T0(); }
  npGaviotas(t, 4, { col: 'rgba(60,60,70,.8)' });
  postFx(t, { tone: [255, 248, 236], vig: .45 });
  bigWord('¡GRRR!', t, NKX.GRR, NKX.GRR + 1.2, '#ff9a6a', { y: .3, size: 56 });
  bigWord('¡GUAU!', t, NKX.GUAU, NKX.GUAU + 1.0, '#ffd84a', { y: .26, size: 72 });
  bigWord('¡PLOF!', t, NKX.PLOF[0] + .2, NKX.PLOF[0] + 1.2, '#ffffff', { y: .3, size: 64 });
}
/* ---------- el sonido del inserto (tiempos reales) ---------- */
function ronquidoN(at, v = 1) { noiseHit(at, 1.1, { type: 'lowpass', f: 260, f2: 160, vol: .16 * v, atk: .5, brown: true }); tone(62, at, 1.1, .04 * v, 'sawtooth', 58); noiseHit(at + 1.3, .7, { type: 'bandpass', f: 900, q: .6, vol: .025 * v, atk: .3 }); }
function ladridoN(at, v = 1, f = 520) { tone(f, at, .09, .07 * v, 'square', f * .55, AU.bV); noiseHit(at, .08, { type: 'bandpass', f: 1100, q: 1.5, vol: .1 * v }); tone(f * .8, at + .12, .1, .05 * v, 'square', f * .45, AU.bV); }
function grunidoN(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 85; l.frequency.value = 24; lg.gain.value = .04 * v; l.connect(lg); lg.connect(g.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .3); g.gain.setValueAtTime(.05 * v, at + dur - .3); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05); l.start(at); l.stop(at + dur + .05); }
function silbatoN(at, v = 1) { tone(1900, at, 1.4, .04 * v, 'sine', 300); }
function filmEventsTortuga() {
  const E = [], at = (t, f) => E.push([t, f]);
  for (let t = NKX.A + .4; t < NKX.END; t += 3.2) at(t, a => ronquidoN(a, t > NKX.PLOF[1] ? 1.2 : 1));
  for (let t = NKX.WALK[0]; t < NKX.WALK[1]; t += .32) at(t, a => stepTap(a, .4, 1800));
  at(NKX.ROCA - .2, a => tone(330, a, .4, .02, 'triangle', 290)); at(NKX.REVEAL[0] + .2, a => pad([45, 52, 57], a, 2.4, .7));
  for (let t = NKX.AROUND[0]; t < NKX.AROUND[1]; t += .5) at(t, a => { tone(1400 + hsh(t, 2) * 300, a, .05, .015, 'sine'); stepTap(a, .2, 2600); });
  at(NKX.GRR, a => { grunidoN(a, 1.8, 1.2); spyChord(a + .2, .6, 1.4); }); for (let k = 0; k < 10; k++) at(NKX.DOGS[0] + k * .12, a => stepTap(a, .3, 2400));
  for (let t = NKX.DOGS[1]; t < NKX.GUAU - .2; t += .55) at(t, a => ladridoN(a, .6, 480 + hsh(t, 3) * 220));
  for (let k = 0; k < 10; k++) at(NKX.GUAU + k * .035, a => ladridoN(a, 1, 420 + k * 30));
  surfChase(E, NKX.CHASE[0], NKX.JUMP[0] + .4); for (let t = NKX.CHASE[0] + .2; t < NKX.JUMP[0]; t += .4) at(t, a => ladridoN(a, .7, 460 + hsh(t, 5) * 300));
  at(NKX.JUMP[0], a => { whoosh(a, .6, .7, 500, 1800); boing(a + .5); }); at(NKX.DIZZY[0], a => silbatoN(a, 1));
  for (let k = 0; k < 10; k++) at(NKX.PLOF[0] + k * .08, a => thump(a, .35, 120 + k * 6)); at(NKX.PLOF[0] + 1, a => { for (let k = 0; k < 4; k++) tone(392 - k * 30, a + k * .3, .5, .02, 'triangle', 360 - k * 30); });
  valsNack(E, NKX.SLIDE[0], NKX.END + 1, { v: .45, mayor: true, snip: false }); at(NKX.SLIDE[0], a => whoosh(a, .9, .6, 1200, 400));
  return E;
}
