/* =====================================================================
   SOLO LAS PUNTAS · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de espías de Ramiro (bajo de surf, caja y acorde de espía) en los títulos, la calle, el duelo y el final
   · el tema de Don Nack: un vals de peluquería de barrio con las tijeras de percusión (¡snip, snip!); el órgano del Doctor Beige
     cuando arranca la Gran Permanente
   · foley: tijeras, la micro (motor, frenazo, puerta), pájaros, la campanilla, la máquina que sopla, la niebla, el ¡BOING! del tupé,
     el muelle de Chile al encogerse, el ¡PUF! de talco
   ===================================================================== */
function snipN(at, v = 1) { for (const d of [0, .07]) { noiseHit(at + d, .025, { type: 'highpass', f: 5200, vol: .09 * v, dest: AU.bM }); tone(3400 - d * 4000, at + d, .03, .02 * v, 'square', 2600); } }
function clangN(at, v = 1) { for (const [f, d, a] of [[1180, 1.2, .06], [1770, .9, .04], [2630, .6, .025], [590, 1.4, .03]]) tone(f, at, d, a * v, 'triangle', f * .99); noiseHit(at, .06, { type: 'highpass', f: 3000, vol: .15 * v }); }
function crackN(at, v = 1) { noiseHit(at, .12, { type: 'bandpass', f: 1600, q: 2, vol: .25 * v }); tone(240, at, .12, .1 * v, 'square', 90); }
function clacN(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 2200, q: 1.5, vol: .28 * v }); tone(420, at, .06, .08 * v, 'square', 200); thump(at, .4 * v, 120); }
function bellN(at, v = 1) { for (const [f, d, a] of [[2637, .9, .04], [3951, .6, .02]]) tone(f, at, d, a * v, 'sine', f * .998); tone(2637, at + .14, .7, .025 * v, 'sine'); }
/* la micro: el motor (sube o baja de vueltas), el frenazo con su resoplido y la puerta neumática */
function microN(at, dur, v = 1, sale) { tone(sale ? 60 : 110, at, dur, .05 * v, 'sawtooth', sale ? 130 : 55); tone(sale ? 120 : 220, at, dur, .018 * v, 'square', sale ? 260 : 110); noiseHit(at, dur, { type: 'lowpass', f: 400, vol: .08 * v, atk: sale ? .1 : dur * .5, brown: true }); }
function frenoN(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 3200, q: 4, vol: .05 * v, atk: .05 }); noiseHit(at + .5, .5, { type: 'highpass', f: 2500, vol: .08 * v, atk: .02 }); }
function puertaMicroN(at, v = 1) { noiseHit(at, .35, { type: 'highpass', f: 2000, vol: .09 * v, atk: .01 }); thump(at + .3, .3 * v, 140); }
function springN(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(900, at); o.frequency.exponentialRampToValueAtTime(140, at + 2.2);
  l.frequency.value = 9; lg.gain.value = 60; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + .03); g.gain.exponentialRampToValueAtTime(.001, at + 2.4); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + 2.5); l.start(at); l.stop(at + 2.5); }
function pufN(at, v = 1) { noiseHit(at, .9, { type: 'lowpass', f: 1400, f2: 300, vol: .3 * v, atk: .01 }); noiseHit(at, 1.6, { type: 'bandpass', f: 600, q: .5, vol: .08 * v, atk: .1 }); }
function sopladoN(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 500, f2: 1200, q: .6, vol: .1 * v, atk: .4 }); tone(110, at, dur, .03 * v, 'sawtooth', 112); tone(220, at, dur, .012 * v, 'square', 224); }
function nieblaN(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 600, f2: 300, vol: .16 * v, atk: dur * .4, brown: true }); noiseHit(at, dur, { type: 'bandpass', f: 2600, q: .4, vol: .03 * v, atk: dur * .5 }); }
/* el vals de peluquería (3/4): bajo en la uno, acordes en la dos y la tres, melodía de caja de música y tijeras de percusión; o.menor para cuando amenaza */
const VN_CH = [[57, [60, 64, 69]], [52, [59, 64, 68]], [57, [60, 64, 69]], [50, [62, 65, 69]], [52, [59, 64, 68]], [57, [60, 64, 69]], [52, [59, 62, 68]], [57, [60, 64, 69]]];
const VN_MEL = [76, 74, 72, 71, 72, 74, 76, 0, 77, 76, 74, 72, 71, 69, 68, 0, 76, 74, 72, 71, 72, 74, 76, 79, 77, 76, 74, 71, 69, 0, 0, 0];
function valsNack(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 156), v = o.v ?? 1, up = o.mayor ? 3 : 0;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const [bs, ch] = VN_CH[bar % 8];
    E.push([t0, at => tri(bs - 12 + up, at, q * .9, .9 * v)]); for (const k of [1, 2]) E.push([t0 + k * q, at => { for (const n of ch) lead(n + up, at, q * .4, .14 * v, 'pulse'); }]);
    if (o.snip !== false) E.push([t0 + q * 2, at => snipN(at, .6 * v)]);
    if (o.mel !== false) for (let k = 0; k < 3; k++) { const n = VN_MEL[(bar * 3 + k) % 32]; if (n && t0 + k * q < b) E.push([t0 + k * q, at => mbox(n + up, at, .75 * v)]); } }
}
function filmEventsN() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO: la noche, el vals, la ventana, la niebla, el ¡boing!, la máquina y la risa */
  valsNack(E, 1.2, NKP.FRIZZ - .2, { v: .7 }); at(NKP.SPIN[0], a => whoosh(a, .9, .4, 300, 900));
  at(NKP.OPEN[0], a => creak(a, .8)); at(NKP.FOG, a => nieblaN(a, 3, .8)); at(NKP.FRIZZ, a => boing(a)); at(NKP.CLOSE[0], a => doorSlam(a, .6));
  at(NKP.PEINA, a => { for (let k = 0; k < 4; k++) noiseHit(a + k * .1, .05, { type: 'highpass', f: 4000, vol: .05 }); });
  at(NKP.MACH, a => pad([57, 60, 64], a, 3, .8)); at(NKP.ON[0], a => { sopladoN(a, 4, .9); tone(60, a, 1.4, .06, 'sawtooth', 120); }); at(NKP.ALASKA, a => { stabT2(a, 1); });
  for (let k = 0; k < 8; k++) at(NKP.RISA + k * .3, a => snipN(a, .9)); villain(E, NKP.ALASKA, NKP.END - .6, .8);
  /* TÍTULOS: el tema de espías */
  at(NKT.A, a => spyChord(a, .8, 1.4)); theme(E, NKT.A + .2, NKT.END - .1, { drums: true, chords: true, v: 1 }); for (const p of [NKT.B, NKT.C, NKT.D]) at(p, a => snipN(a, 1));
  /* CUARTEL */
  theme(E, NKC.A + .4, NKC.MAPA + 1.2, { drums: false, hats: true, chords: true, melody: false, v: .5 }); theme(E, NKC.MUCHO, NKC.END - .6, { drums: false, hats: true, chords: true, melody: false, v: .5 });
  at(NKC.FICHA, a => { for (let k = 0; k < 5; k++) tone(1400, a + .3 + k * .35, .05, .02, 'square'); });
  at(NKC.MAPA + 1.2, a => { tone(220, a, 3.6, .05, 'triangle', 660); pad([57, 61, 64], a, 4, .6); }); at(NKC.MUCHO, a => quack(a, .7, 280));
  /* VIAJE: el avioncito con el tema de espías y un motor que pasa */
  theme(E, NKV.A + .3, NKV.END - .3, { drums: true, chords: false, v: .8 }); at(NKV.A + .6, a => tone(140, a, 6, .03, 'sawtooth', 110));
  /* LA CALLE LOS RIZOS: pájaros, la micro que llega frenando y se va, los pasos y el tema de espías */
  for (let t = NKA.A + .6; t < NKA.END; t += 1.6 + hsh(t, 3) * 2) at(t, a => chirp(a, .7));
  valsNack(E, NKA.A + .3, NKA.GO[0], { v: .45, mayor: true, snip: false });
  at(NKA.BUS[0], a => microN(a, NKA.BUS[1] - NKA.BUS[0], 1)); at(NKA.BUS[1] - .5, a => frenoN(a, 1)); at(NKA.DOORB[0], a => puertaMicroN(a, 1)); at(NKA.GO[0], a => microN(a, NKA.GO[1] - NKA.GO[0], 1, true));
  theme(E, NKA.GO[0], NKA.KICK - .3, { drums: false, hats: true, chords: true, v: .6 }); for (let t = NKA.WALK[0]; t < NKA.WALK[1]; t += .32) at(t, a => stepTap(a, .4, 1800));
  at(NKA.KICK, a => { kick3(a, 1.2); quack(a + .1, 1, 300); }); for (let k = 0; k < 9; k++) at(NKA.ROLL[0] + .3 + k * .42, a => { thump(a, .35, 170); tone(520 - k * 30, a, .06, .02, 'square'); });
  at(NKA.DOOR[0], a => bellN(a, 1));
  /* LA PELUQUERÍA: el vals, la trampa, el plan con el órgano, la máquina, la niebla de la bahía */
  valsNack(E, NKG.A + .4, NKG.CLIC - .2, { v: .6 }); at(NKG.CLIC, a => snipN(a, 1.2)); at(NKG.GO[0], a => whoosh(a, .5, .8, 400, 1600)); at(NKG.BACK[0], a => whoosh(a, .8, .7, 1600, 400)); at(NKG.CLAC, a => clacN(a, 1.2));
  at(NKG.CAPA, a => cloth(a, .5, 1)); valsNack(E, NKG.CAPA + .6, NKG.LEVER - .4, { v: .55, snip: true });
  at(NKG.LEVER, a => clacN(a, .8)); at(NKG.ON[0], a => sopladoN(a, NKN.JAM[1] - NKG.ON[0], .8)); villain(E, NKG.ON[0], NKG.CAMAN - .4, .9);
  at(NKG.FOG[0], a => nieblaN(a, 4, .4)); at(NKG.CAMAN - .3, a => spyChord(a, .7, 1.6));
  at(NKG.CRAC, a => { crackN(a, 1.2); kick3(a, 1); }); at(NKG.CAPEFLY[0], a => whoosh(a, .8, .7, 500, 1800)); at(NKG.MMF, a => thump(a, .5, 140));
  /* EL DUELO: el tema de espías a tope */
  theme(E, NKD.A, NKD.ULTIMO - .2, { drums: true, chords: true, v: .95 });
  at(NKD.SNIP, a => snipN(a, 1.4)); at(NKD.KICK, a => kick3(a, 1.1)); at(NKD.CLANG, a => clangN(a, 1));
  for (let t = NKD.RULOS[0] + .2; t < NKD.BOING1; t += .18) at(t, a => stepTap(a, .5, 2200)); at(NKD.SPIN[0], a => whoosh(a, 1.6, .7, 300, 1400));
  at(NKD.BOING1, a => boing(a)); at(NKD.BOING2, a => boing(a)); for (const s of NKD.SINK) at(s, a => splash(a, .8));
  at(NKD.ULTIMO - .2, a => pad([45, 48, 52], a, NKD.LATCH - NKD.ULTIMO + .4, 1, 'sawtooth')); at(NKD.HUMEDAD + .9, a => drumRoll2(a, .8, .8));
  at(NKD.LATCH, a => { kick3(a, 1); clacN(a + .1, .8); }); at(NKD.OPEN[0], a => creak(a, 1));
  /* LA CAMANCHACA: la niebla, el ¡boing!, la máquina atascada, Chile que se encoge, el talco */
  at(NKN.FOG[0], a => nieblaN(a, 4, 1.2)); at(NKN.FRIZZ, a => { boing(a); boing(a + .12); }); at(NKN.JAM[0], a => { for (let k = 0; k < 10; k++) noiseHit(a + k * .11, .04, { type: 'highpass', f: 3000 + k * 200, vol: .06 }); tone(110, a, 1.4, .05, 'sawtooth', 40); });
  at(NKN.MAPA[0] + .4, a => springN(a, 1)); at(NKN.PUF, a => pufN(a, 1)); at(NKN.STRAP, a => clacN(a, 1));
  valsNack(E, NKN.PEINE - .4, NKN.END - .4, { v: .5, mayor: true, snip: false });
  /* EPÍLOGO: pájaros, el vals amable, la micro y, al irse Ramiro, su tema */
  for (let t = NKE.A + .5; t < NKE.END; t += 2 + hsh(t, 5) * 2) at(t, a => chirp(a, .5));
  at(NKE.BUS[0], a => microN(a, NKE.BUS[1] - NKE.BUS[0], .9)); at(NKE.BUS[1] - .5, a => frenoN(a, .9)); at(NKE.BUS[1] + .2, a => puertaMicroN(a, .9)); at(NKE.GO[0], a => microN(a, NKE.GO[1] - NKE.GO[0], .9, true));
  valsNack(E, NKE.A + .4, NKE.SHADES - .3, { v: .45, mayor: true, snip: false }); at(NKE.SHADES, a => spyChord(a, .7, 1.4)); theme(E, NKE.SHADES + 1.2, NKE.END - .4, { drums: true, chords: true, v: .8 });
  /* CARTEL */
  theme(E, NKF.A + .2, NKF.END - 2.4, { drums: true, chords: true, v: .9 }); at(NKF.END - 2.4, a => { spyChord(a, .9, 2); snipN(a + .3, 1.2); });
  /* voz */
  for (const b of FILM.bleeps) at(b.t, a => bleep(a, b));
  return E;
}
function stabT2(at, v = 1) { for (const n of [57, 60, 64, 69]) lead(n, at, .3, .5 * v, 'pulse'); tri(33, at, .4, .9 * v); }
function drumRoll2(at, dur, v = 1) { for (let k = 0; k < dur * 22; k++) { const u = k / (dur * 22); noiseHit(at + k / 22, .05, { type: 'highpass', f: 1800, vol: (.03 + .07 * u) * v, dest: AU.bM }); } }
function filmAudioInitN() { AU.vol = 2.6; auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('sea', AU.brown, 'lowpass', 260, .7);   // el rumor de la ciudad
  auBed('wind', AU.white, 'bandpass', 900, .4); }
function filmBedsN(t, n) { const ext = (t >= NKA.A && t < NKA.END) || (t >= NKE.A && t < NKE.END && !win(t, ...NKE.CUT)), pelu = (t < NKP.END) || (t >= NKG.A && t < NKN.END) || win(t, ...NKE.CUT);
  bedSet('hiss', .004, n); bedSet('sea', ext ? .03 : pelu ? .008 : 0, n); bedSet('wind', ext ? .006 : t >= NKN.FOG[0] && t < NKN.END ? .02 : 0, n); bedSet('room', pelu ? .025 : t >= NKC.A && t < NKC.END ? .03 : 0, n); }
