/* =====================================================================
   ALGO QUE TRAER · LA PARTITURA Y EL FOLEY (todo sintetizado)
   · el vals de Tito (Fa mayor, 3/4): caja de música, bajo de punteo, acordes pellizcados y flauta suave; en la tormenta, en fa menor y roto;
     en la feria vuelve poco a poco, con un instrumento más por cada regalo
   · el expediente: el tema de Ramiro (de «Licencia para graznar») y el motivo de Don Tarifa (un bajo que baja de semitono en semitono y una moneda)
   · la feria: el gancho de Lola con banda (copiado de «Frecuencia Medialuna»), que se corta en seco cuando Tito dice «nada»
   · foley: el río, los pájaros, el martillo, las agujas, la olla, el horno, los farolillos, el viento, la lluvia, los truenos, la casa que cruje,
     la manguera, las chispas, lo que escupe Don Tarifa, el sello
   ===================================================================== */
/* ---------- foley ---------- */
function clapA(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .012, .05, { type: 'bandpass', f: 1500, q: 1.2, vol: .07 * v, dest: AU.bM }); }
function cheerA(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1400, q: .5, vol: .06 * v, atk: dur * .2 }); for (let k = 0; k < dur * 18; k++) noiseHit(at + k / 18 + hsh(k, 7) * .05, .04, { type: 'bandpass', f: 1200 + hsh(k, 6) * 1800, q: 1.5, vol: .03 * v }); }
function thunderA(at, v = 1) { noiseHit(at, .08, { type: 'highpass', f: 1500, vol: .2 * v }); noiseHit(at + .05, 3.4, { type: 'lowpass', f: 500, f2: 70, vol: .45 * v, brown: true, atk: .04 }); for (let k = 0; k < 8; k++) noiseHit(at + .3 + k * .22 + hsh(k, at) * .1, .3, { type: 'lowpass', f: 300, vol: .12 * v * (1 - k / 8), brown: true }); }
function farThunder(at, v = 1) { noiseHit(at, 2.6, { type: 'lowpass', f: 260, f2: 90, vol: .25 * v, brown: true, atk: .3 }); }
function hammerA(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 1800, q: 3, vol: .14 * v }); tone(420, at, .08, .05 * v, 'triangle', 300); }
function knitA(at, v = 1) { tone(3200 + hsh(at, 1) * 600, at, .02, .02 * v, 'square', 2400); }
function bubbleA(at, v = 1) { tone(300 + hsh(at, 2) * 300, at, .08, .03 * v, 'sine', 700); }
function crackleA(at, dur, v = 1) { for (let k = 0; k < dur * 16; k++) noiseHit(at + k / 16 + hsh(k, at) * .05, .015, { type: 'highpass', f: 3000, vol: .05 * v * hsh(k, 9) }); }
function plopA(at, v = 1) { tone(220, at, .09, .1 * v, 'sine', 120); noiseHit(at, .05, { type: 'lowpass', f: 900, vol: .06 * v }); }
function clinkA(at, v = 1) { for (const [f, d] of [[2400, .3], [3600, .2]]) tone(f + hsh(at, 3) * 200, at, d, .025 * v, 'sine', f * .995); }
function clingA(at, v = 1) { for (const [f, d, a] of [[2637, .9, .05], [3520, .6, .03], [5274, .3, .015]]) tone(f, at, d, a * v, 'sine', f * .999); }
function tinkA(at, n = 84, v = 1) { mbox(n, at, .8 * v); }
function matchA(at) { noiseHit(at, .25, { type: 'highpass', f: 2500, vol: .12, atk: .01 }); noiseHit(at + .1, .6, { type: 'bandpass', f: 800, q: .7, vol: .04 }); }
function sprayA(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 1600, vol: .22 * v, atk: .03 }); noiseHit(at, dur, { type: 'bandpass', f: 600, q: .6, vol: .08 * v }); }
function sparkA(at, dur, v = 1) { for (let k = 0; k < dur * 10; k++) noiseHit(at + k / 10 + hsh(k, at) * .08, .03, { type: 'highpass', f: 5000, vol: .07 * v }); tone(120, at, dur, .03 * v, 'sawtooth', 60); }
function powerDown(at, v = 1) { tone(880, at, 1.2, .05 * v, 'square', 60); }
function clonkA(at, v = 1) { tone(180 + hsh(at, 4) * 80, at, .25, .12 * v, 'triangle', 90); noiseHit(at, .06, { type: 'bandpass', f: 1200, q: 2, vol: .08 * v }); }
function stampA(at, v = 1) { thump(at, .9 * v, 110); noiseHit(at, .05, { type: 'lowpass', f: 1400, vol: .14 * v }); }
function radioOn(at) { noiseHit(at, .4, { type: 'bandpass', f: 2400, q: 1, vol: .05, atk: .02 }); tone(1000, at + .35, .08, .015, 'square'); }
function scratchA(at) { noiseHit(at, .35, { type: 'bandpass', f: 1200, f2: 300, q: 1, vol: .14 }); }
function crackHouse(at) { noiseHit(at, .2, { type: 'bandpass', f: 1000, q: 1.5, vol: .3 }); noiseHit(at + .05, 1.4, { type: 'lowpass', f: 400, vol: .3, brown: true, atk: .02 }); thump(at, 1.2, 70); for (let k = 0; k < 6; k++) creak(at + .2 + k * .18, .6); }
function bigSplash(at, v = 1) { noiseHit(at, 1.6, { type: 'lowpass', f: 1800, f2: 400, vol: .35 * v, atk: .01 }); noiseHit(at, .4, { type: 'highpass', f: 2500, vol: .12 * v }); thump(at, .8 * v, 60); }
function stinger(at, v = 1) { for (const n of [55, 59, 62, 66]) lead(n, at, .5, .45 * v, 'pulse'); tri(31, at, .6, 1 * v); }
function drumRollA(at, dur, v = 1) { for (let k = 0; k < dur * 22; k++) { const u = k / (dur * 22); noiseHit(at + k / 22, .05, { type: 'highpass', f: 1800, vol: (.03 + .07 * u) * v, dest: AU.bM }); } }
function cymbalA(at, v = 1) { noiseHit(at, 2.4, { type: 'highpass', f: 5000, vol: .12 * v, atk: .005 }); noiseHit(at, .4, { type: 'bandpass', f: 3000, q: .8, vol: .08 * v }); }
/* ---------- el vals de Tito ---------- */
/* melodía: [pulso (de 24, ocho compases de 3/4), nota, duración en pulsos]; acordes por compás */
const TITO_MEL = [[0, 72, 2], [2, 69, 1], [3, 70, 1], [4, 69, 1], [5, 67, 1], [6, 65, 2], [8, 67, 1], [9, 69, 3], [12, 74, 2], [14, 72, 1], [15, 70, 1], [16, 69, 1], [17, 70, 1], [18, 72, 2], [20, 67, 1], [21, 65, 3]];
const TITO_CH = [[41, [53, 57, 60]], [36, [52, 55, 58]], [41, [53, 57, 60]], [36, [52, 55, 60]], [34, [50, 53, 58]], [41, [53, 57, 60]], [36, [52, 55, 58]], [41, [53, 57, 60]]];
const toMinor = n => [9, 4, 2].includes(((n % 12) + 12) % 12) ? n - 1 : n;   // la, mi, re → la♭, mi♭, re♭ (fa menor)
function titoTheme(E, a, b, o = {}) {
  const q = 60 / (o.bpm ?? 104), v = o.v ?? 1, up = o.up ?? 0, mn = o.minor ? toMinor : (n => n);
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const [root, ch] = TITO_CH[bar % 8];
    if (o.bass !== false) E.push([t0, at => tri(mn(root) + up, at, q * .9, .85 * v)]);
    if (o.chords !== false) for (const k of [1, 2]) { const at0 = t0 + k * q; if (at0 < b) E.push([at0, at => { for (const n of ch) lead(mn(n) + 12 + up, at, q * .35, .16 * v, 'triangle'); }]); }
    if (o.pad) E.push([t0, at => pad(ch.map(n => mn(n) + 12 + up), at, q * 3, .8 * v)]);
    if (o.drums) { E.push([t0, at => nkick(at, .7 * v)]); for (const k of [1, 2]) E.push([t0 + k * q, at => nhat(at, .45 * v)]); if (o.claps && bar % 2) E.push([t0 + q, at => clapA(at, .7 * v)]); }
    if (o.melody !== false && bar >= (o.melFrom ?? 0)) for (const [s, n, d] of TITO_MEL) { if (Math.floor(s / 3) !== bar % 8) continue; const at0 = t0 + (s % 3) * q; if (at0 >= b) continue; const nn = mn(n) + 12 + up + (o.oct ?? 0);
      if (o.box !== false) E.push([at0, at => mbox(nn, at, .9 * v)]);
      if (o.flute) E.push([at0, at => lead(nn, at, Math.min(d * q * .95, b - at0), .35 * v, 'triangle')]); } }
}
/* ---------- el gancho de Lola (de «Frecuencia Medialuna», como en «¡Tic, tac, talento!») ---------- */
const HOOK_L = [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 71, 1], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 64, 1], [9, 67, 1], [10, 71, 1], [11, 69, 1], [12, 67, 3], [15, 62, 1]];
const PCH_L = [[43, [59, 62, 67]], [38, [57, 62, 66]], [40, [59, 64, 67]], [36, [60, 64, 67]]];   // G · D · Em · C
function songL(E, a, b, o = {}) {
  const bpm = o.bpm ?? 132, q = 60 / bpm, e8 = q / 2, v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4, ch = PCH_L[bar % 4]; if (t0 >= b - .05) break;
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * e8; if (at0 >= b) break;
      if (o.drums) { if (k % 2 === 0) E.push([at0, at => nkick(at, .9 * v)]); if (k === 2 || k === 6) E.push([at0, at => clapA(at, .8 * v)]); E.push([at0, at => nhat(at, (k % 2 ? .7 : .35) * v)]); }
      if (o.bass !== false) E.push([at0, at => tri(ch[0] + (k % 2 ? 12 : 0), at, e8 * .8, .85 * v)]); }
    if (o.chords) E.push([t0, at => { for (const n of ch[1]) lead(n + 12, at, q * .45, .2 * v, 'pulse'); }], [t0 + q * 2, at => { for (const n of ch[1]) lead(n + 12, at, q * .45, .18 * v, 'pulse'); }]);
    if (o.hook !== false) for (const [s, n, d] of HOOK_L) { if (Math.floor(s / 8) !== bar % 2) continue; const at0 = t0 + (s % 8) * e8; if (at0 >= b) continue;
      E.push([at0, (o.hook ?? 'pulse') === 'box' ? (at => mbox(n + 12, at, .75 * v)) : (at => lead(n + 12, at, Math.min(d * e8 * .95, b - at0), .6 * v, 'pulse12'))]); } }
}
/* el motivo de Don Tarifa: un bajo que baja de semitono en semitono y una moneda al final */
function tarifaMotif(E, at, v = 1) { [40, 39, 38, 37].forEach((n, i) => E.push([at + i * .28, a => tri(n, a, .26, 1.1 * v)])); E.push([at + 1.12, a => clingA(a, v)]); }
/* ---------- la película ---------- */
function filmEventsAQ() {
  const E = [];
  /* PRÓLOGO: el amanecer en la Ribera; la radio */
  for (let t = .8; t < PR.END; t += 1.4 + hsh(t, 3) * 1.6) E.push([t, at => chirp(at, .7)]);
  titoTheme(E, 2.0, PR.END - .4, { bpm: 104, v: .55, chords: false, bass: true });
  E.push([PR.DOOR, at => creak(at, .7)]); for (let t = PR.OUT[0]; t < PR.OUT[1]; t += .24) E.push([t, at => stepTap(at, .5, 900)]);
  E.push([PR.FISH, at => splash(at, .35)]); E.push([PR.RADIO, at => radioOn(at)]); songL(E, PR.RADIO + .4, 18.0, { bpm: 132, hook: 'box', v: .25, bass: false });
  for (let t = PR.RUN[0]; t < PR.RUN[1]; t += .14) E.push([t, at => stepTap(at, .6, 1100)]);
  /* LA PLAZA: el anuncio */
  E.push([27.4, at => stinger(at, .6)]); E.push([37.6, at => cheerA(at, 2, .9)]); for (const [id, [a]] of Object.entries(SHOUT)) E.push([a + .2, at => cheerA(at, .8, .4)]);
  for (let t = PZA.HOPS[0]; t < PZA.HOPS[1]; t += .4) E.push([t, at => stepTap(at, .7, 1300)]);
  titoTheme(E, 47.0, PZA.END, { bpm: 104, v: .4, chords: false, bass: false });
  /* TÍTULOS */
  titoTheme(E, TIA.A + .2, TIA.END + 2, { bpm: 104, v: .9, pad: true, flute: true });
  E.push([TIA.A + .2, at => cymbalA(at, .5)]);
  /* LUNES: el ciruelo, la olla, los tarros, la etiqueta */
  titoTheme(E, TIA.END + 2, LU.END, { bpm: 104, v: .55, melFrom: 0 });
  for (const a of LU.BUMP) E.push([a, at => { thump(at, .8, 140); noiseHit(at + .05, .6, { type: 'bandpass', f: 1200, q: .5, vol: .06, atk: .05 }); }]);
  for (let i = 0; i < 9; i++) E.push([LU.FALL + i * .11 + .6, at => plopA(at, .7)]);
  for (let t = LU.IN; t < LU.ETQ[0]; t += .35 + hsh(t, 2) * .3) E.push([t, at => bubbleA(at, .8)]);
  for (let i = 0; i < 8; i++) E.push([74.0 + i * 9 / 8, at => clinkA(at, .8)]);
  E.push([LU.ETQ[0] + .4, at => noiseHit(at, 1.6, { type: 'bandpass', f: 3000, q: 2, vol: .02 })]);
  /* MARTES: las agujas y el tendedero */
  titoTheme(E, MA.A, MI.A, { bpm: 104, v: .55, flute: true, box: false, melFrom: 2 });
  for (let t = MA.A; t < MA.LINE; t += .12) E.push([t, at => knitA(at, .8)]); for (let t = MA.LINE; t < MA.END; t += .9 + hsh(t, 4) * .6) E.push([t, at => cloth(at, .4, .3)]);
  /* MIÉRCOLES: el martillo, el pájaro, algo que pasa */
  titoTheme(E, MI.A, MI.SNEAK[0], { bpm: 104, v: .5 });
  for (let t = MI.A + .2; t < MI.BIRD; t += .45) E.push([t, at => hammerA(at, .9)]);
  for (let t = MI.BIRD; t < MI.BIRD + 2.4; t += .25) E.push([t, at => chirp(at, 1)]);
  tarifaMotif(E, MI.SNEAK[0] + .4, .6); E.push([MI.SNEAK[0] + 1.8, at => lead(52, at, .8, .25, 'sawtooth')]); tarifaMotif(E, 128.0, .5);
  /* EXPEDIENTE: la cortinilla, el cuartel */
  E.push([EX.A, at => { stinger(at, 1); whoosh(at, .6, .6); }]);
  theme(E, EX.A + .8, EX.PI, { drums: false, hats: true, chords: true, v: .7 });
  E.push([CQ.DROP[0], at => whoosh(at, .6, .5, 1800, 300)]); E.push([CQ.DROP[1], at => boxThud(at, 1)]); E.push([138.0, at => quack(at, 1, 300)]);
  for (let i = 0; i < 3; i++) E.push([CQ.LIST + .4 + i * 1.1, at => tickBeep(at)]); E.push([CQ.COIN, at => clingA(at, 1)]); E.push([CQ.COIN + 1.2, at => clingA(at, .8)]);
  E.push([154.0, at => clingA(at, .6)]); E.push([158.0, at => quack(at, 1, 300)]);
  /* las pistas */
  theme(E, EX.PI, PIS.TAB[0], { drums: true, chords: false, v: .5 });
  for (const a of [162.6, 171.6, 179.4]) E.push([a, at => clingA(at, .6)]); E.push([161.0, at => clingA(at, .5)]);
  for (let i = 0; i < 3; i++) E.push([PIS.TAB[0] + .2 + i * .5, at => paperFlip(at, .8)]); for (let i = 0; i < 3; i++) E.push([PIS.TAB[0] + 1.6 + i * .3, at => tone(900, at, .3, .02, 'triangle', 1400)]);
  E.push([PIS.TAB[0] + 2.6, at => stinger(at, .8)]);
  /* la rueda de sospechosos */
  for (const a of [190.6, 193.2, 195.6, 198.2]) E.push([a, at => tri(33, at, .5, 1.2)]);
  for (let t = EX.RU; t < RU.PULL[0]; t += SB * 2) E.push([t, at => nhat(at, .4)]); E.push([EX.RU + .4, at => spyChord(at, .6, 3)]); E.push([199.0, at => spyChord(at, .6, 3)]);
  E.push([RU.PULL[0], at => { whoosh(at, .4, .8); cloth(at, .4, 1); }]); tarifaMotif(E, RU.PULL[1], 1.1); E.push([RU.PULL[1] + .2, at => drumRollA(at, 1.2, .6)]);
  theme(E, RU.RUN, PE.SPRAY[0], { drums: true, chords: true, v: 1 });
  /* la persecución: la radio de Tito suena, la manguera, las chispas, lo que escupe */
  for (let t = EX.PE; t < PE.BRIDGE + .6; t += .1) E.push([t, at => stepTap(at, .4, 700)]);
  songL(E, 215.6, 218.6, { bpm: 132, hook: 'box', v: .3, bass: false });
  E.push([PE.SPRAY[0], at => { sprayA(at, 1.6, 1); splash(at + .3, .8); }]); E.push([PE.SPRAY[0] + .4, at => sparkA(at, 2.6, 1)]); E.push([PE.BROKE, at => powerDown(at, 1)]);
  ESCUPE.forEach((e, i) => E.push([PE.SPIT + i * .35 + .6, at => clonkA(at, 1)])); E.push([PE.SPIT + 1.8, at => { for (let k = 0; k < 6; k++) clingA(at + k * .06, .5); }]);
  theme(E, 225.0, EX.OUT, { drums: false, chords: true, v: .6 }); E.push([232.6, at => { stampA(at, 1.2); cymbalA(at + .05, .6); }]);
  for (let i = 0; i < 6; i++) E.push([EX.OUT + i * .12, at => mbox(72 + [0, 4, 7, 12, 16, 19][i], at, .7)]);
  /* JUEVES: los farolillos */
  titoTheme(E, JU.A + .4, JU.END, { bpm: 92, v: .5, pad: true, box: true });
  E.push([JU.LIGHT, at => matchA(at)]); let prev = 0; for (let t = JU.LIGHT; t < JU.END; t += .05) { const n = juLit(t); if (n > prev) { const k = n; E.push([t, at => tinkA(at, 79 + (k % 6) * 2, 1)]); prev = n; } }
  /* VIERNES: el horno, la cuenta, el aviso */
  E.push([VI.A, at => crackleA(at, 6, 1)]); titoTheme(E, VI.A, VI.RADIO, { bpm: 104, v: .5, flute: true });
  for (let k = 0; k < 6; k++) E.push([VI.COUNT + k * 1.0, at => lead(72 + k, at, .2, .3, 'triangle')]); E.push([270.6, at => { stinger(at, .4); for (const n of [65, 69, 72, 77]) mbox(n + 12, at + .1, .7); }]);
  E.push([VI.RADIO - .4, at => radioOn(at)]); for (let k = 0; k < 3; k++) E.push([VI.RADIO + k * .3, at => tone(1320, at, .12, .03, 'square')]);
  /* LA TORMENTA */
  titoTheme(E, TO.A, TO.IN, { bpm: 80, v: .45, minor: true, pad: true, box: false, flute: true, chords: false });
  E.push([281.0, at => farThunder(at, .8)]); E.push([282.8, at => doorSlam(at, .5)]); E.push([283.0, at => doorSlam(at, .4)]);
  for (const a of TO.FL) E.push([a + .35 + hsh(a, 1) * .4, at => thunderA(at, a < TO.OUT ? .45 : .6)]);
  for (let t = TO.DRIP; t < TO.OUT; t += .9) E.push([t, at => tone(1400, at, .08, .03, 'sine', 900)]);
  for (let t = TO.RISE[0]; t < TO.OUT; t += .3) E.push([t, at => bubbleA(at, .6)]);
  E.push([TO.WAKE, at => stinger(at, .6)]);
  for (let t = TO.OUT; t < TO.SNAP[0]; t += 1.1) E.push([t, at => pad([41, 44, 48], at, 1.2, .8)]);
  for (let t = 303.8; t < TO.SNAP[0]; t += .6) E.push([t, at => creak(at, .6)]);
  E.push([TO.SNAP[0] + .8, at => crackHouse(at)]); E.push([TO.JUMP[1], at => splash(at, .6)]); E.push([TO.FLOAT[0], at => bigSplash(at, 1)]);
  for (let t = TO.FLOAT[0] + .8; t < TO.AFTER; t += 1.4) E.push([t, at => creak(at, .3)]);
  titoTheme(E, 311.0, TO.AFTER + .6, { bpm: 76, v: .5, minor: true, pad: true, chords: false, box: false, flute: true, melFrom: 4 });
  E.push([318.0, at => farThunder(at, .5)]); titoTheme(E, 318.4, TO.JAR - .2, { bpm: 66, v: .5, minor: true, chords: false, bass: false });
  E.push([333.0, at => { mbox(77, at, .8); mbox(84, at + .25, .7); }]); E.push([333.4, at => quack(at, .8, 300)]);
  /* LA FERIA: la canción de Lola, el corte en seco y el vals que vuelve con cada regalo */
  songL(E, FE.A + .2, FE.STOP, { bpm: 132, drums: true, chords: true, v: .8 }); E.push([FE.A + .2, at => cheerA(at, 2.4, .6)]);
  E.push([344.6, at => noiseHit(at, .8, { type: 'bandpass', f: 900, q: .8, vol: .05, atk: .05 })]); E.push([FE.STOP, at => scratchA(at)]);
  titoTheme(E, 358.8, 366.0, { bpm: 104, v: .45, chords: false, bass: false });
  titoTheme(E, 366.0, 374.6, { bpm: 104, v: .6, pad: true });
  titoTheme(E, 374.6, FE.END + .4, { bpm: 104, v: .8, pad: true, flute: true });
  for (const [, a] of DONES) E.push([a + .6, at => { clingA(at, .6); mbox(84, at, .6); }]);
  E.push([FE.OPEN, at => cymbalA(at, .7)]); E.push([FE.TASTE, at => { cheerA(at, 3, 1); for (let k = 0; k < 8; k++) clapA(at + .2 + k * .18, .9); }]);
  /* LA OBRA */
  titoTheme(E, BU.A, BU.END, { bpm: 120, v: .85, drums: true, claps: true, flute: true });
  for (let t = BU.B0; t < BU.B1; t += 60 / 120) E.push([t, at => hammerA(at, .7)]); E.push([BU.SEAL, at => stampA(at, 1.2)]); E.push([BU.B1, at => cheerA(at, 2, .8)]);
  /* EL FINAL Y EL CARTEL */
  titoTheme(E, FI.A, FI.END + .2, { bpm: 96, v: .8, pad: true, flute: true }); E.push([FI.END - .2, at => pad([53, 57, 60, 65], at, 3, 1)]);
  titoTheme(E, FN.A + .4, FN.END - 1.2, { bpm: 104, v: .7, pad: true }); E.push([FN.END - 1.4, at => { for (const n of [65, 69, 72, 77]) mbox(n + 12, at, .8); }]);
  /* voz: los bleeps */
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function filmAudioInitAQ() {
  AU.vol = 2.5;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('water', AU.brown, 'bandpass', 320, .8); auBed('birds', AU.white, 'bandpass', 3200, 3);
  auBed('crowd', AU.brown, 'bandpass', 520, .7); auBed('wind', AU.white, 'bandpass', 700, .4); auBed('rain', AU.white, 'highpass', 2600, .3); auBed('night', AU.white, 'bandpass', 5200, 6);
}
function placeAQ(t) {
  if (t < PZA.A) return 'ribera'; if (t < TIA.A) return 'plaza'; if (t < LU.IN) return 'ribera'; if (t < LU.END) return 'casa'; if (t < EX.A) return 'ribera';
  if (t < EX.PI) return t < EX.CU ? 'carton' : 'cuartel'; if (t < PIS.RES[0]) return 'cafe'; if (t < PIS.KIO[0]) return 'reserva'; if (t < PIS.TAB[0]) return 'plaza'; if (t < EX.RU) return 'carton';
  if (t < EX.PE) return 'plazaNoche'; if (t < EX.OUT) return 'atardecer'; if (t < JU.A) return 'carton'; if (t < VI.IN) return 'noche'; if (t < VI.END) return 'casa';
  if (t < TO.IN) return 'viento'; if (t < TO.OUT) return 'casaTormenta'; if (t < TO.AFTER) return 'tormenta'; if (t < FE.A) return 'gris'; if (t < FE.END) return 'feria'; if (t < BU.END) return 'ribera'; if (t < FN.A) return 'noche'; return 'fin';
}
function filmBedsAQ(t, n) {
  const P = placeAQ(t), quiet = t > FE.STOP && t < 358.8;
  bedSet('hiss', .004, n);
  bedSet('water', P === 'ribera' || P === 'atardecer' || P === 'noche' ? .035 : P === 'gris' ? .05 : P === 'tormenta' ? .05 : P === 'cuartel' ? .03 : P === 'plaza' || P === 'plazaNoche' || P === 'feria' ? .015 : 0, n);
  bedSet('birds', P === 'ribera' || P === 'plaza' || P === 'reserva' ? .006 : P === 'feria' ? .003 : 0, n);
  bedSet('night', P === 'noche' || P === 'plazaNoche' ? .01 : 0, n);
  bedSet('room', P === 'casa' || P === 'cafe' || P === 'cuartel' ? .04 : P === 'casaTormenta' ? .03 : 0, n);
  bedSet('crowd', P === 'feria' ? (quiet ? .008 : .06) : P === 'plaza' && t < TIA.A ? .05 : P === 'cafe' ? .025 : 0, n);
  bedSet('wind', P === 'viento' ? .02 + .04 * seg(t, TO.A, TO.IN) : P === 'tormenta' ? .035 : P === 'casaTormenta' ? .02 : P === 'gris' ? .015 : 0, n);
  bedSet('rain', P === 'tormenta' ? .03 : P === 'casaTormenta' ? .025 : P === 'viento' ? .03 * seg(t, TO.A, TO.IN) : P === 'gris' ? .015 : 0, n);
}
