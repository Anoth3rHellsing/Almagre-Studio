/* =====================================================================
   LICENCIA PARA GRAZNAR · LA PARTITURA Y EL FOLEY (todo sintetizado)
   · el tema de Ramiro: guitarra surf de 8 bits en mi menor (pulso con trémolo y muelle de reverb), bajo en corcheas,
     batería y pandereta, 140 BPM. Original: un riff que sube por la menor con sexta mayor y vuelve.
   · el acorde de espías: mi menor con séptima mayor y novena, en trémolo
   · el tema del Doctor Beige: órgano de oficina en do menor, lento y muy serio
   ===================================================================== */
/* ---------- instrumentos ---------- */
function mbox(n, at, v = 1) {
  const ac = AU.ac, f = NT(n), g = ac.createGain(), end = at + 2.6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.075 * v, at + .004); g.gain.setTargetAtTime(0, at + .02, .55);
  const c = ac.createOscillator(); c.type = 'sine'; c.frequency.value = f; const m = ac.createOscillator(), mg = ac.createGain(); m.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 1.2, at); mg.gain.setTargetAtTime(f * .1, at, .12); m.connect(mg); mg.connect(c.frequency);
  c.connect(g); g.connect(AU.bM); c.start(at); m.start(at); c.stop(end); m.stop(end);
  tone(f * 5.95, at, .25, .012 * v, 'sine', null, AU.bM);
}
function pad(ns, at, dur, v = 1, type = 'triangle') { for (const n of ns) for (const dt of [-6, 6]) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = NT(n); o.detune.value = dt; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.008 * v, at + Math.min(.4, dur * .35)); g.gain.setTargetAtTime(0, at + dur * .7, dur * .15); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + 1); } }
function lead(n, at, dur, v = 1, type = 'pulse') { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); oscW(o, type); o.frequency.value = NT(n); const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 6; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(10, at + dur); vib.connect(vg); vg.connect(o.detune); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.036 * v, at + .005); g.gain.setValueAtTime(.036 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM); o.start(at); vib.start(at); o.stop(at + dur + .02); vib.stop(at + dur + .02); }
function tri(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = NT(n); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .004); g.gain.setValueAtTime(.08 * v, at + dur * .85); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .02); }
function nkick(at, v = 1) { tone(150, at, .14, .22 * v, 'sine', 45, AU.bM); }
function nsnare(at, v = 1) { noiseHit(at, .12, { type: 'highpass', f: 1800, vol: .1 * v, dest: AU.bM }); tone(220, at, .06, .05 * v, 'triangle', 140, AU.bM); }
function nhat(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 7000, vol: .04 * v, dest: AU.bM }); }
function tamb(at, v = 1) { noiseHit(at, .08, { type: 'bandpass', f: 8000, q: 2, vol: .035 * v, dest: AU.bM }); }
/* la guitarra surf: pulso estrecho con trémolo (púa rápida) y un poco de «muelle» (ecos cortos) */
function surf(n, at, dur, v = 1, trem = true) {
  const step = trem ? 60 / 140 / 4 : dur; for (let k = 0; k * step < dur - .01; k++) { const a = at + k * step, d = Math.min(step * .92, dur - k * step); lead(n, a, d, v * (k ? .78 : 1), 'pulse12'); }
  for (const [dt, g] of [[.09, .25], [.18, .12]]) lead(n, at + dt, Math.min(.12, dur), v * g, 'pulse12');
}
function spyChord(at, v = 1, dur = 2.2) { pad([52, 55, 59, 63, 66], at, dur, 1.6 * v, 'sawtooth'); for (let k = 0; k < dur * 8; k++) for (const n of [64, 67, 71, 75]) lead(n, at + k / 8, .06, .25 * v * (1 - k / (dur * 8)), 'pulse12'); }
function organ(ns, at, dur, v = 1) { pad(ns, at, dur, 1.2 * v, 'square'); pad(ns.map(n => n - 12), at, dur, .8 * v, 'triangle'); }
function piano(n, at, v = 1) { const f = NT(n); for (const [m, a, d] of [[1, .07, 2.6], [2, .025, 1.4], [3, .012, .8], [4.02, .006, .5]]) tone(f * m, at, d, a * v, 'sine', null, AU.bM, .003); }
/* ---------- foley ---------- */
function bubbles(at, dur, v = 1) { for (let k = 0; k < dur * 10; k++) tone(400 + hsh(k, at) * 900, at + k / 10 + hsh(k, 2) * .08, .06, .02 * v, 'sine', 1400 + hsh(k, 3) * 800); }
function splash(at, v = 1) { for (let k = 0; k < 6; k++) noiseHit(at + k * .03, .12, { type: 'bandpass', f: 1200 + hsh(at * 7, k) * 2000, q: 2, vol: .05 * v }); tone(500, at, .12, .03 * v, 'sine', 900); }
function quack(at, v = 1, f = 300) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * .78, at + .16); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 3; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .015); g.gain.setTargetAtTime(0, at + .14, .03); o.connect(bp); bp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .3); }
function zap(at, dur = .8, v = 1, up) { tone(up ? 200 : 1800, at, dur, .05 * v, 'sawtooth', up ? 2400 : 120); tone(up ? 300 : 2600, at, dur * .8, .03 * v, 'square', up ? 3600 : 200); noiseHit(at, dur, { type: 'bandpass', f: 3000, f2: 600, q: 4, vol: .05 * v }); }
function boom(at, v = 1) { noiseHit(at, .1, { type: 'lowpass', f: 3000, vol: .3 * v }); tone(90, at, .8, .35 * v, 'sine', 40); noiseHit(at, 1.2, { type: 'lowpass', f: 900, f2: 120, vol: .25 * v, brown: true }); }
function bigBoom(at) { boom(at, 1.4); noiseHit(at + .05, 3.4, { type: 'lowpass', f: 600, f2: 90, vol: .3, brown: true, atk: .05 }); for (let k = 0; k < 18; k++) noiseHit(at + .2 + hsh(k, 1) * 2.2, .2, { type: 'bandpass', f: 600 + hsh(k, 2) * 2200, q: 1.5, vol: .05 }); tone(55, at, 2.6, .3, 'sine', 30); }
function wobble(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.value = 110; l.frequency.value = 6; lg.gain.value = 40; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .1); g.gain.setTargetAtTime(0, at + dur, .2); o.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + dur + 1); l.stop(at + dur + 1); }
function splurt(at, v = 1) { wobble(at, .8, 1.4 * v); noiseHit(at, .4, { type: 'lowpass', f: 900, f2: 200, vol: .2 * v, brown: true }); tone(300, at, .4, .08 * v, 'sine', 70); }
function kick3(at, v = 1) { noiseHit(at, .06, { type: 'bandpass', f: 1800, q: 1.2, vol: .25 * v }); tone(160, at, .2, .2 * v, 'square', 60); whoosh(at - .12, .2, .6 * v, 600, 2600); }
function boxThud(at, v = 1) { thump(at, .6 * v, 140); noiseHit(at, .08, { type: 'bandpass', f: 700, q: 2, vol: .12 * v }); }
function siren(at, dur) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); oscW(o, 'pulse'); o.frequency.value = 760; l.frequency.value = .9; lg.gain.value = 260; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.022, at + .2); g.gain.setValueAtTime(.022, at + dur - .3); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + dur + .1); l.stop(at + dur + .1); }
function klaxon(at) { tone(330, at, .4, .05, 'sawtooth', 300); tone(392, at, .4, .04, 'sawtooth', 370); }
function click(at, v = 1) { noiseHit(at, .015, { type: 'bandpass', f: 3500, q: 6, vol: .06 * v }); }
function keys(at, dur) { for (let k = 0; k < dur * 9; k++) click(at + k / 9 + hsh(k, at) * .06, .4 + hsh(k, 5) * .4); }
function creakChair(at) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(90, at); o.frequency.linearRampToValueAtTime(140, at + 1.0); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 8; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05, at + .1); g.gain.setTargetAtTime(0, at + 1.0, .1); o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + 1.4); }
function staple(at, v = 1) { noiseHit(at, .03, { type: 'bandpass', f: 2600, q: 4, vol: .12 * v }); tone(900, at, .04, .04 * v, 'square', 500); }
function lever(at) { noiseHit(at, .1, { type: 'bandpass', f: 500, q: 2, vol: .15 }); tone(120, at, .2, .12, 'square', 70); }
function partyHorn(at) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(420, at); o.frequency.linearRampToValueAtTime(520, at + .5); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05, at + .05); g.gain.setTargetAtTime(0, at + .5, .06); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .9); noiseHit(at, .5, { type: 'bandpass', f: 1600, q: 3, vol: .03 }); }
function gull(at, v = 1) { for (const [d, f0, f1] of [[0, 1500, 1100], [.22, 1600, 1000]]) tone(f0, at + d, .2, .025 * v, 'square', f1); }
function gong(at) { for (const [m, a] of [[1, .12], [2.4, .05], [3.9, .03]]) tone(110 * m, at, 3.5, a, 'sine', 108 * m, AU.bM); }
function tickBeep(at) { tone(1760, at, .05, .02, 'square'); }
function boing(at) { tone(220, at, .4, .06, 'triangle', 660); }
/* ---------- el tema de Ramiro ---------- */
const SB = 60 / 140, S8 = SB / 2;
const RBASS = [40, 40, 47, 40, 50, 40, 43, 45];   // mi · si · re · sol · la: corcheas que caminan
const RRIFF = [[0, 64, 1], [1, 67, 1], [2, 69, 1], [3, 71, 2], [5, 73, 1], [6, 71, 1], [7, 69, 1], [8, 67, 2], [10, 64, 1], [11, 66, 1], [12, 67, 3], [15, 71, 1],
  [16, 76, 2], [18, 74, 1], [19, 71, 1], [20, 69, 2], [22, 67, 1], [23, 69, 1], [24, 71, 4], [28, 64, 4]];   // en corcheas, 4 compases
const RCH = [[52, 55, 59], [52, 55, 59], [50, 54, 57], [48, 52, 55]];   // Em · Em · D · C
function theme(E, a, b, o = {}) {
  const v = o.v ?? 1, up = o.up ?? 0;
  for (let bar = 0; ; bar++) { const t0 = a + bar * SB * 4; if (t0 >= b - .05) break;
    for (let q = 0; q < 8; q++) { const at0 = t0 + q * S8; if (at0 >= b) break;
      if (o.bass !== false) E.push([at0, at => tri(RBASS[q] + up + (bar % 4 === 2 ? -2 : bar % 4 === 3 ? -4 : 0), at, S8 * .8, .9 * v)]);
      if (o.drums) { if (q % 4 === 0) E.push([at0, at => nkick(at, .9 * v)]); if (q % 4 === 2) E.push([at0, at => nsnare(at, .8 * v)]); E.push([at0, at => nhat(at, (q % 2 ? .5 : .9) * v)]); if (q % 2) E.push([at0, at => tamb(at, .6 * v)]); }
      else if (o.hats) E.push([at0, at => nhat(at, (q % 2 ? .3 : .6) * v)]); }
    if (o.chords) E.push([t0, at => { for (const n of RCH[bar % 4]) lead(n + 12 + up, at, SB * .5, .25 * v, 'pulse'); }]);
    if (o.melody !== false && bar >= (o.melFrom ?? 0)) for (const [s, n, d] of RRIFF) { if (Math.floor(s / 8) !== bar % 4) continue; const at0 = t0 + (s % 8) * S8; if (at0 >= b) continue;
      E.push([at0, o.box ? (at => mbox(n + 12 + up, at, .8 * v)) : (at => surf(n + up, at, Math.min(d * S8, b - at0), .9 * v, d > 1))]); } }
}
/* el tema del Doctor: órgano en do menor, acordes largos */
function villain(E, a, b, v = 1) { const CH = [[48, 51, 55], [44, 48, 51], [46, 50, 53], [43, 47, 50]]; for (let k = 0; ; k++) { const t0 = a + k * 2.4; if (t0 >= b) break; E.push([t0, at => organ(CH[k % 4], at, Math.min(2.4, b - t0) + .2, .8 * v)]); E.push([t0, at => tri(CH[k % 4][0] - 12, at, 2.2, .7 * v)]); } }
/* ---------- la película ---------- */
function filmEventsG() {
  const E = [];
  /* PRÓLOGO: grillos, el estanque, el acorde de espías cuando sale del agua */
  for (let t = .4; t < PRO.END; t += .5 + hsh(t, 2) * .7) E.push([t, at => { for (let k = 0; k < 3; k++) tone(4200 + hsh(at, k) * 300, at + k * .05, .03, .008, 'sine'); }]);
  for (let t = 2.2; t < 23.4; t += .55) E.push([t, at => stepTap(at, .25, 2400)]);
  E.push([15.6, at => quack(at, 1.1, 280)]);
  for (let k = 0; k < 8; k++) E.push([17.8 + k * .5, at => tri(40, at, .2, .6)]);
  E.push([PRO.DIVE + .4, at => { splash(at, .9); bubbles(at + .2, 1.2, .8); }]); E.push([PRO.UP, at => { splash(at, 1.1); spyChord(at + .3, 1, 2.6); }]);
  E.push([PRO.SHADES, at => { noiseHit(at, .04, { type: 'bandpass', f: 4000, q: 4, vol: .08 }); tone(1760, at + .05, .3, .02, 'sine'); }]);
  E.push([30.8, at => whoosh(at, 1.2, 1, 300, 3000)]);
  /* TÍTULOS: el tema entero */
  theme(E, TIT.A, TIT.END, { drums: true, chords: true }); E.push([TIT.END - .1, at => spyChord(at, .9, 2.6)]);
  /* CUARTEL */
  E.push([SC2.A, at => { bubbles(at, 3.2, 1); tone(220, at, 3.2, .02, 'sine', 110); }]); E.push([SC2.LAND, at => { thump(at, .3, 120); tone(880, at + .1, .2, .03, 'sine'); }]);
  for (let t = 56; t < SC2.END; t += 1.6 + hsh(t, 4) * 2) E.push([t, at => tone(1200 + hsh(at, 1) * 800, at, .08, .006, 'sine', 600)]);   // gotas
  theme(E, SC2.MAP - .4, SC2.ALERT + 2.4, { melody: false, hats: true, v: .55 });
  E.push([SC2.MAP, at => tickBeep(at)]); E.push([SC2.GRIS, at => tickBeep(at)]); E.push([SC2.BEIGE, at => organ([48, 51, 55], at, 2.4, .8)]); E.push([SC2.ALERT, at => { klaxon(at); klaxon(at + .5); }]);
  E.push([79.0, at => spyChord(at, .6, 1.8)]);
  theme(E, SC2.LAB, SC2.BOOM - .2, { box: true, bass: false, v: .7 });
  E.push([SC2.HOP[0], at => boing(at)]); E.push([SC2.HOP[1] + .3, at => { for (let k = 0; k < 3; k++) click(at + k * .1, .8); }]);
  E.push([SC2.BOOM, at => boom(at, .9)]); E.push([93.6 + 1.2, at => quack(at, .7, 240)]);
  E.push([97.6, at => { noiseHit(at, .3, { type: 'bandpass', f: 2000, f2: 600, q: 2, vol: .08 }); }]);   // el paraguas se abre
  E.push([SC2.THROW[0], at => whoosh(at, 2.2, 1, 400, 2600)]); E.push([SC2.HIT, at => { for (const f of [1320, 1980, 2640]) tone(f, at, .8, .03, 'sine'); thump(at, .3, 200); }]); E.push([SC2.THROW[1], at => noiseHit(at, .05, { type: 'bandpass', f: 1200, q: 2, vol: .06 })]);
  theme(E, 107.2, SC2.END - .3, { melody: true, bass: true, hats: true, v: .6 }); E.push([SC2.END - .4, at => whoosh(at, 1, .8, 400, 2400)]);
  /* CALLE */
  E.push([116.2 + 2.6, at => quack(at, .5, 320)]);
  for (let t = SC3.VAN[0]; t < SC3.VAN[1]; t += .3) E.push([t, at => noiseHit(at, .3, { type: 'lowpass', f: 300, vol: .05, brown: true })]); E.push([SC3.VAN[1] - .2, at => { noiseHit(at, .5, { type: 'bandpass', f: 2600, f2: 1800, q: 6, vol: .04 }); }]);
  for (let k = 0; k < 14; k++) E.push([121.8 + k * SB, at => tri(40, at, .18, .5)]);
  E.push([SC3.ZAP[0], at => zap(at, 1.0, 1.2)]); E.push([SC3.ZAP[1], at => tone(140, at, .6, .04, 'sine', 70)]);
  E.push([131.2, at => spyChord(at, .8, 2.4)]);
  E.push([SC3.GRAB[1], at => { thump(at, .3, 100); noiseHit(at + .3, .2, { type: 'lowpass', f: 800, vol: .1 }); }]);
  E.push([SC3.VAN[2], at => { noiseHit(at, 2, { type: 'lowpass', f: 200, f2: 600, vol: .12, brown: true, atk: .3 }); }]);
  theme(E, SC3.JUMP[0], SC3.END, { drums: true, chords: true, up: 2 }); E.push([SC3.END - .5, at => whoosh(at, 1, .8, 400, 2400)]);
  /* ISLA: el tema en caja de música, lento y en el mar */
  theme(E, SC4.A, SC4.SHORE + .2, { box: true, bass: false, v: .7 }); E.push([SC4.A, at => pad([52, 55, 59, 62], at, 11, 1)]);
  for (let t = SC4.A + .5; t < SC4.END; t += 2.4 + hsh(t, 2) * 3) E.push([t, at => gull(at, .8)]);
  E.push([SC4.DROP[1], at => boxThud(at, .8)]);
  for (let t = 164.6; t < SC4.END; t += .14) E.push([t, at => stepTap(at, .3, 2800)]);
  for (let k = 0; k < 12; k++) E.push([164.8 + k * S8 * 2, at => tri([40, 43, 45, 47][k % 4], at, .12, .6)]);
  /* GUARIDA: teclados, el fluorescente, bajo de puntillas */
  for (let t = SC5.A; t < SC5.ALARM; t += 1.2) E.push([t, at => keys(at, 1.0)]);
  for (let k = 0; k < 28; k++) E.push([SC5.A + .6 + k * S8 * 2, at => tri([40, 40, 43, 44][k % 4], at, .12, .55)]);
  E.push([SC5.TILE, at => { click(at, 1.4); tone(660, at, .1, .03, 'square'); }]); E.push([SC5.DROP[0] - .2, at => whoosh(at, .5, 1, 800, 200)]); E.push([SC5.DROP[1], at => splurt(at, 1.2)]);
  E.push([SC5.TURN[0], at => creakChair(at)]); E.push([190.4, at => { staple(at); staple(at + .25); }]); E.push([197.6, at => staple(at, .8)]);
  villain(E, 190.6, SC5.SLIDES - .2, .9);
  for (let n = 0; n < 5; n++) E.push([SC5.SLIDES + n * 4, at => { click(at, 1.2); tone(220, at, .06, .03, 'square', 160); }]);
  villain(E, SC5.SLIDES, SC5.BACK, .55);
  for (let t = SC5.BACK + 1; t < SC5.SPLOT; t += 1) E.push([t, at => tickBeep(at)]);
  E.push([227.6, at => organ([48, 51, 55, 59], at, 3.4, 1.2)]); E.push([SC5.EXIT[0], at => { for (let k = 0; k < 6; k++) tone([196, 175, 196, 175, 196, 147][k], at + k * .22, .18, .05, 'square'); }]);
  for (let t = 188.4; t < SC5.SPLOT; t += 2.2) E.push([t, at => wobble(at, 1.2, .4)]);
  /* CUAC-FU */
  E.push([236.4, at => gong(at)]); E.push([239.0, at => wobble(at, 2.0, 1.2)]); E.push([SC5.SPLOT, at => { splurt(at, 1.5); boom(at + .05, .5); }]);
  E.push([SC5.ALARM, at => siren(at, SC5.TOCON[1] - SC5.ALARM)]);
  for (let i = 0; i < 4; i++) for (let t = SC5.ALARM + .6 + i * .35; t < SC5.ALARM + 2.2 + i * .35; t += .16) E.push([t, at => stepTap(at, .4, 1600)]);
  theme(E, 244.2, SC5.DONE, { drums: true, chords: true });
  SC5.HITS.forEach((h, i) => { E.push([h, at => kick3(at, 1.1)]); E.push([h + (i === 2 ? 2.0 : 1.0), at => boxThud(at, .9)]); });
  E.push([SC5.HAT[0], at => whoosh(at, 2.4, 1, 400, 2600)]);
  E.push([SC5.DONE, at => spyChord(at, .9, 2.4)]);
  /* LA CONSOLA */
  for (let t = 264; t < SC5.RAINBOW[0]; t += SB) E.push([t, at => tri(40, at, .15, .6)]);
  E.push([SC5.LEV[1] - .1, at => lever(at)]);
  E.push([SC5.RAINBOW[0], at => { zap(at, 1.6, 1, true); for (let k = 0; k < 16; k++) mbox([64, 67, 71, 76, 79, 83][k % 6] + 12, at + k * .14, .5); }]);
  E.push([SC5.SWEEP[0], at => { for (let k = 0; k < 10; k++) mbox([76, 79, 83, 86, 88][k % 5] + 12, at + k * .1, .5); }]);
  E.push([283.0, at => { for (let k = 0; k < 12; k++) stepTap(at + k * .14, .4, 2200); }]);
  E.push([SC5.BEIGE_IN[0], at => { whoosh(at, .4, 1, 300, 1500); organ([48, 51, 55, 58], at + .6, 2.6, 1.3); }]);
  E.push([288.8, at => spyChord(at, .7, 2)]);
  E.push([SC5.PRESS, at => { click(at, 2); tone(180, at, .3, .1, 'square', 90); }]);
  for (let t = SC5.SELF; t < SC9.BOOM; t += 1.0) E.push([t, at => { klaxon(at); tickBeep(at + .5); }]);
  E.push([SC5.ZAPB[0], at => zap(at, 1.2, 1.1, true)]); E.push([SC5.ZAPB[1], at => { partyHorn(at); for (let k = 0; k < 8; k++) mbox([72, 76, 79, 84][k % 4] + 12, at + k * .08, .5); }]);
  E.push([302.4, at => partyHorn(at)]);
  /* LA HUIDA Y LA EXPLOSIÓN */
  E.push([SC9.A, at => { noiseHit(at, .4, { type: 'bandpass', f: 2000, f2: 600, q: 2, vol: .08 }); }]);
  E.push([SC9.BOOM, at => bigBoom(at)]);
  E.push([SC9.WIII[0], at => tone(400, at, 2.2, .04, 'square', 1600)]);
  theme(E, SC9.BOOM + 1.2, SC9.END - .4, { drums: true, chords: true }); E.push([SC9.END - .5, at => spyChord(at, 1, 2.6)]);
  /* EPÍLOGO */
  for (let t = EPI.A + .3; t < EPI.END; t += 1.4 + hsh(t, 3) * 2) E.push([t, at => chirp(at, .8)]);
  E.push([332.8, at => quack(at, 1, 300)]); E.push([340.0, at => quack(at, 1, 300)]);
  E.push([EPI.DIVE + .4, at => splash(at, .7)]); E.push([EPI.UP, at => { splash(at, .9); bubbles(at, .6, .6); }]);
  theme(E, 336.4, EPI.WINK[0], { box: true, bass: false, v: .6 });
  E.push([EPI.WINK[0], at => { noiseHit(at, .05, { type: 'bandpass', f: 5000, q: 4, vol: .06 }); tone(2093, at, .4, .03, 'sine'); spyChord(at + .2, .8, 2.4); }]);
  /* FIN */
  theme(E, FIN.A + .5, FIN.END - 2.6, { chords: true, hats: true, v: .8 }); E.push([FIN.END - 2.6, at => spyChord(at, 1, 2.6)]);
  /* pasos: becarios, Iván, Teo, la caja */
  for (let t = SC5.A; t < SC5.TILE; t += .14) E.push([t, at => stepTap(at, .25, 2800)]);
  /* voz: los bleeps (dentro de la gelatina suenan más apagados) */
  for (const b of FILM.bleeps) { const q = win(b.t, SC5.DROP[1], SC5.SPLOT) && b.f < 260 ? .7 : 1; E.push([b.t, at => bleep(at, q < 1 ? { ...b, vol: b.vol * q } : b)]); }
  return E;
}
function filmAudioInitG() {
  AU.vol = 2.5;   // un poco más alto que el motor por defecto: la película vive mucho en voz baja (noche, mar)
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('night', AU.white, 'bandpass', 5200, 6); auBed('water', AU.brown, 'bandpass', 320, .8);
  auBed('traffic', AU.brown, 'lowpass', 260, .6); auBed('sea', AU.brown, 'lowpass', 500, .4); auBed('hum', AU.white, 'bandpass', 120, 10); auBed('wind', AU.white, 'bandpass', 900, .5); auBed('birds', AU.white, 'bandpass', 3200, 3);
}
function placeG(t) { if (t < TIT.A) return 'noche'; if (t < SC2.A) return 'tit'; if (t < SC3.A) return 'cuartel'; if (t < SC4.A) return 'calle'; if (t < SC5.A) return 'mar'; if (t < SC9.A) return 'guarida'; if (t < EPI.A) return 'cielo'; if (t < FIN.A) return 'parque'; return 'fin'; }
function filmBedsG(t, n) {
  const P = placeG(t), sea = P === 'mar' ? (t < SC4.SHORE ? .09 : .06) + .03 * Math.sin(t * .5) : P === 'cielo' ? .05 : 0;
  bedSet('hiss', .004, n); bedSet('night', P === 'noche' ? .012 : 0, n); bedSet('water', P === 'noche' || P === 'parque' ? .03 : P === 'cuartel' ? .035 : 0, n);
  bedSet('room', P === 'cuartel' ? .05 : P === 'guarida' ? .03 : 0, n); bedSet('hum', P === 'guarida' && t < SC5.ALARM ? .012 : 0, n);
  bedSet('traffic', P === 'calle' ? .07 : 0, n); bedSet('sea', sea, n); bedSet('wind', P === 'cielo' ? .02 : 0, n); bedSet('birds', P === 'parque' ? .006 : 0, n);
}
