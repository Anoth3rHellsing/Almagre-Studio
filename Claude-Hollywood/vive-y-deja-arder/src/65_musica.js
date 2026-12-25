/* =====================================================================
   VIVE Y DEJA ARDER · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · «Fósforo», el tema del Octavo (temaOctavoOC): mi frigio, la cadencia andaluza la-sol-fa-mi a ♩ = 96; rasgueos de guitarra
     sintetizada (cuerdaOC: sierra y triángulo por un paso bajo que se cierra; rasgueoOC: cuatro o cinco pulsos en abanico que caen),
     palmas de ruido en contratiempo, bajo en sierra y el crepitar del fuego como percusión. La melodía empieza por el motivo de
     «Las goteras son eternas» (octavoGE: tres notas graves que se apagan), aquí la-sol#-re, en el primer compás de cada vuelta.
     o.box: despacio y en caja de música (el miedo); o.drums: con batería (el Incendio).
   · «Mil grados», la música de jefe (jefeOC): recreativa de 16 bits (bajo de pulso en corcheas, arpegios en semicorcheas, la melodía en
     cuadrada con eco) y batería moderna (bombo sincopado, caja con palmas, charles en semicorcheas, platos) sobre la misma cadencia.
     o.fase 1, 2, 3: medio tono más alta y un 6 % más rápida cada fase. Cada nota se recorta en b: se corta en seco con el ¡CLONC!.
   · «La Noche de las Velas» (villancicoOC): un villancico original en sol mayor, 3/4, ♩ = 92, 16 compases (A A' B A'', se tararea:
     sol-si-re, re-si, do-mi-re, si-la…). o.box: caja de música y campanillas; o.coro: entero, con coro (coroOC: dos sierras por tres
     formantes, vocales «oo» y «aa»), cuerdas, caja de música y campanas; o.mayor: en la mayor; o.drums: la batería de la serie;
     o.from / o.bars: desde qué compás y cuántos.
   · el swing de Teo y Valeria (swingOC: fa mayor, contrabajo que camina, vibráfono y escobillas); el motivo de Piloto (el del Octavo,
     curado: hacia arriba y en mayor).
   · foley: rasSndOC (la cerilla), crepitaOC, rugidoOC, llamaradaOC, fussOC, tsssOC, hieloOC, hieloRompeOC, chapuzonOC,
     cubetazoSndOC, cloncOC, velaSndOC, chimeneaOC, vientoNieveOC, y los pasos del Incendio, la nieve que cae y la alarma de jefe.
   · la partitura (filmEventsOC) escena por escena contra las marcas de 07_dialogos.js: silencio de música desde OCFU3.clonc hasta
     OCDIE.vela salvo «Fósforo» en caja de música, bajito, mientras la cerilla tiene miedo (OCDIE.nodejeis…anio); la cerilla se apaga
     (OCDIE.humo) sin música.
   Todas las notas son números MIDI (NT): no hay nombres de nota.
   ===================================================================== */
/* ---------- instrumentos ---------- */
/* una cuerda pulsada: sierra + triángulo a la octava por un paso bajo que se cierra (la guitarra sintetizada) */
function cuerdaOC(n, at, dur = .6, v = 1, dest) { const ac = AU.ac, f = NT(n), g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2.2;
  lp.frequency.setValueAtTime(Math.min(9000, f * 10), at); lp.frequency.exponentialRampToValueAtTime(Math.max(180, f * 1.4), at + dur * .55);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.045 * v, at + .003); g.gain.exponentialRampToValueAtTime(.0004, at + dur);
  for (const [type, m, dt] of [['sawtooth', 1, 0], ['triangle', 2, 5]]) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f * m; o.detune.value = dt; o.connect(lp); o.start(at); o.stop(at + dur + .05); }
  lp.connect(g); g.connect(dest || AU.bM); }
/* un rasgueo: «golpes» pulsos en abanico (cada uno, el acorde barrido en 9 ms), que caen; dir −1 = hacia arriba */
function rasgueoOC(ns, at, v = 1, golpes = 1, dir = 1, dur = .32) { for (let k = 0; k < golpes; k++) { const a = at + k * .034, kv = v * (golpes > 1 ? .55 + .45 * (k + 1) / golpes : 1), L = dir > 0 ? ns : [...ns].reverse();
    L.forEach((n, i) => cuerdaOC(n, a + i * .009, dur * (k === golpes - 1 ? 1.4 : .5), kv * (.8 + .2 * i / L.length)));
    noiseHit(a, .035, { type: 'bandpass', f: 2600, q: .8, vol: .012 * kv, dest: AU.bM }); } }
/* las palmas: tres manos a la vez, un poco desfasadas */
function palmaOC(at, v = 1) { for (const [d, f] of [[0, 1300], [.006, 1900], [.013, 2700]]) noiseHit(at + d, .05, { type: 'bandpass', f, q: 1.4, vol: .05 * v, dest: AU.bM }); }
/* el bajo en sierra, redondo */
function bajoOC(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = NT(n); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, at); lp.frequency.exponentialRampToValueAtTime(260, at + dur); lp.Q.value = 3;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07 * v, at + .008); g.gain.setTargetAtTime(0, at + dur * .7, dur * .12); o.connect(lp); lp.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .3); }
/* el crepitar como percusión (en el bus de música) */
function chasquidoOC(at, v = 1, s = 0) { noiseHit(at, .012 + hsh(s, 1.7) * .015, { type: 'highpass', f: 2500 + hsh(s, 2.3) * 3500, vol: .03 * v, dest: AU.bM }); }
/* una voz del coro: dos sierras con vibrato por tres formantes («oo» o «aa») */
function coroOC(n, at, dur, v = 1, voc = 'oo') { const ac = AU.ac, f = NT(n), F = voc === 'aa' ? [[730, 1, 8], [1090, .55, 10], [2440, .2, 14]] : [[320, 1, 6], [800, .45, 9], [2240, .1, 14]];
  const src = ac.createGain(), out = ac.createGain(); src.gain.value = 1;
  for (const dt of [-8, 7]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5 + (dt > 0 ? .4 : 0); lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(14, at + Math.min(.6, dur)); l.connect(lg); lg.connect(o.detune);
    o.connect(src); o.start(at); l.start(at); o.stop(at + dur + .5); l.stop(at + dur + .5); }
  for (const [ff, gn, q] of F) { const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = ff; bp.Q.value = q; const gg = ac.createGain(); gg.gain.value = gn; src.connect(bp); bp.connect(gg); gg.connect(out); }
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(.09 * v, at + .14); out.gain.setValueAtTime(.09 * v, at + Math.max(.15, dur)); out.gain.linearRampToValueAtTime(0, at + dur + .35); out.connect(AU.bM); }
/* ---------- «Fósforo», el tema del Octavo ---------- */
const FQ_OC = 60 / 96;
const FOS_CH_OC = [[57, 64, 69, 72], [55, 59, 62, 67], [53, 60, 65, 69], [52, 59, 64, 68]];   // Am · G · F · E (con su sol#)
const FOS_B_OC = [45, 43, 41, 40];
const FOS_MOT_OC = [[0, 45, 1], [1, 44, 1], [2, 38, 2]];   // el motivo: la · sol# · re, que se apagan con un siseo
const FOS_MEL_OC = [[4, 76, 1.5], [5.5, 77, .5], [6, 76, 1], [7, 74, 1], [8, 72, .5], [8.5, 74, .5], [9, 72, .5], [9.5, 71, .5], [10, 69, 2],
  [12, 68, 1], [13, 71, 1], [14, 77, 1], [15, 76, 1], [16, 72, 1], [17, 71, .5], [17.5, 72, .5], [18, 76, 2], [20, 74, 1], [21, 72, .5], [21.5, 74, .5], [22, 71, 2],
  [24, 69, .5], [24.5, 71, .5], [25, 72, .5], [25.5, 71, .5], [26, 69, .5], [26.5, 68, .5], [27, 65, 1], [28, 64, 1], [29, 65, 1], [30, 64, 2]];   // en negras, 8 compases
function temaOctavoOC(E, a, b, o = {}) { const box = !!o.box, q = FQ_OC / (o.vel ?? (box ? .72 : 1)), v = o.v ?? 1, up = o.up ?? 0, at = (t, f) => { if (t < b) E.push([t, f]); };
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4, ch = FOS_CH_OC[i].map(n => n + up), bs = FOS_B_OC[i] + up, cyc = bar % 8;
    if (box) { at(t0, x => tri(bs, x, q * 1.8, .7 * v)); for (let k = 1; k < 4; k++) at(t0 + k * q, x => mbox(ch[k], x, .25 * v)); }
    else {
      at(t0, x => bajoOC(bs - 12, x, q * 1.7, v)); at(t0 + q * 2, x => bajoOC(bs - 12, x, q * .9, .8 * v)); at(t0 + q * 3, x => bajoOC(bs - 5, x, q * .9, .7 * v));
      at(t0, x => rasgueoOC(ch, x, .9 * v, 5, 1)); at(t0 + q * 1.5, x => rasgueoOC(ch, x, .55 * v, 1, -1, .18)); at(t0 + q * 2, x => rasgueoOC(ch, x, .7 * v, 1, 1, .22));
      at(t0 + q * 3, x => rasgueoOC(ch, x, .8 * v, 3, 1, .26)); at(t0 + q * 3.5, x => rasgueoOC(ch, x, .5 * v, 1, -1, .18));
      if (o.palmas !== false) for (const d of [.5, 1.5, 2.5, 3.5]) at(t0 + d * q, x => palmaOC(x, (d === 3.5 ? .9 : .7) * v));
      for (let s = 0; s < 16; s++) { const h = hsh(bar * 16 + s, 4.4); if (h > .55) at(t0 + s * q / 4, x => chasquidoOC(x, (.4 + h * .6) * v, bar * 16 + s)); }
      if (o.drums) for (let s = 0; s < 8; s++) { const x0 = t0 + s * q / 2; if (s === 0 || s === 3 || s === 4) at(x0, x => nkick(x, .9 * v)); if (s === 2 || s === 6) at(x0, x => nsnare(x, .8 * v)); at(x0, x => nhat(x, (s % 2 ? .45 : .8) * v)); }
      if (o.drums && i === 0) at(t0, x => noiseHit(x, 1.1, { type: 'highpass', f: 5000, vol: .05 * v, dest: AU.bM })); }
    if (o.mel !== false) {
      if (cyc === 0) for (const [s, n, d] of FOS_MOT_OC) { const x0 = t0 + s * q; at(x0, x => { tone(NT(n + up), x, d * q * 1.4, .05 * v, 'sawtooth', NT(n + up) * .97, AU.bM); tone(NT(n + up + 12), x, d * q, (box ? .03 : .02) * v, 'triangle', null, AU.bM); }); }
      if (cyc === 0) at(t0 + q * 3.3, x => noiseHit(x, q * 1.6, { type: 'highpass', f: 3200, f2: 1400, vol: .025 * v, atk: .05, dest: AU.bM }));
      for (const [s, n, d] of FOS_MEL_OC) { if (Math.floor(s / 4) !== cyc) continue; const x0 = t0 + (s % 4) * q, dd = Math.min(d * q, b - x0);
        at(x0, box ? (x => mbox(n + up, x, .8 * v)) : (x => { cuerdaOC(n + up, x, Math.max(.35, dd * 1.3), 1.5 * v); if (o.drums) lead(n + up, x, dd * .9, .35 * v, 'sawtooth'); })); } } } }
/* ---------- «Mil grados», la música de jefe ---------- */
const JEF_MEL_OC = [[0, 81, 2], [2, 80, 1], [3, 74, 3], [6, 76, 1], [7, 77, 1], [8, 79, 2], [10, 77, 1], [11, 76, 1], [12, 74, 2], [14, 71, 2],
  [16, 72, 1], [17, 74, 1], [18, 77, 2], [20, 76, 1], [21, 74, 1], [22, 72, 2], [24, 71, 1], [25, 72, 1], [26, 74, 1], [27, 77, 1], [28, 76, 4]];   // en corcheas, 4 compases
const JEF_ARP_OC = [[57, 60, 64, 69], [55, 59, 62, 67], [53, 57, 60, 65], [52, 56, 59, 64]];
function jefeOC(E, a, b, o = {}) { const f = Math.max(1, Math.min(3, o.fase ?? 1)), up = f - 1, q = 60 / 150 / Math.pow(1.06, f - 1), e = q / 2, s16 = q / 4, v = o.v ?? 1;
  const at = (t, fn) => { if (t < b - .005) E.push([t, fn]); }, cl = (t, d) => Math.max(.02, Math.min(d, b - t));
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4, r = FOS_B_OC[i] + up, ar = JEF_ARP_OC[i].map(n => n + up + 12);
    for (let k = 0; k < 8; k++) { const x0 = t0 + k * e, n = r - 12 + (k % 2 ? 12 : 0) + (k === 7 ? 7 : 0); at(x0, x => tone(NT(n), x, cl(x0, e * .9), .055 * v, 'pulse', null, AU.bM)); }
    at(t0, x => tri(r - 12, x, cl(t0, q * 1.8), .9 * v)); at(t0 + q * 2, x => tri(r - 12, x, cl(t0 + q * 2, q * 1.8), .8 * v));
    for (let k = 0; k < 16; k++) { const x0 = t0 + k * s16, n = ar[[0, 1, 2, 3, 2, 1][k % 6]] + (f >= 2 && k % 4 === 3 ? 12 : 0); at(x0, x => tone(NT(n), x, cl(x0, s16 * .9), .016 * v, 'pulse12', null, AU.bM)); }
    for (let k = 0; k < 16; k++) { const x0 = t0 + k * s16; if (k === 0 || k === 6 || k === 8 || k === 11) at(x0, x => nkick(x, 1.1 * v)); if (k === 4 || k === 12) at(x0, x => { nsnare(x, 1 * v); palmaOC(x + .004, .8 * v); });
      at(x0, x => nhat(x, (k % 4 === 2 ? .9 : k % 2 ? .35 : .55) * v)); }
    if (bar % 4 === 3) for (let k = 0; k < 4; k++) at(t0 + q * 3 + k * s16, x => nsnare(x, (.5 + k * .15) * v));
    if (i === 0) at(t0, x => noiseHit(x, cl(t0, 1.3), { type: 'highpass', f: 4800, vol: .06 * v, dest: AU.bM }));
    if (o.mel !== false) for (const [s, n, d] of JEF_MEL_OC) { if (Math.floor(s / 8) !== i) continue; const x0 = t0 + (s % 8) * e, dd = cl(x0, d * e * .92);
      at(x0, x => { lead(n + up, x, dd, .55 * v, 'square'); if (f === 3) lead(n + up + 12, x, dd, .22 * v, 'pulse12'); }); at(x0 + e * .75, x => lead(n + up, x, cl(x0 + e * .75, Math.min(dd, e)), .16 * v, 'square')); } } }
/* ---------- «La Noche de las Velas», el villancico ---------- */
const VQ_OC = 60 / 92;
const VIL_MEL_OC = [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 74, 2], [5, 71, 1], [6, 72, 1], [7, 76, 1], [8, 74, 1], [9, 71, 2], [11, 69, 1],
  [12, 67, 1], [13, 69, 1], [14, 71, 1], [15, 72, 2], [17, 69, 1], [18, 71, 1], [19, 69, 1], [20, 66, 1], [21, 69, 3],
  [24, 67, 1], [25, 71, 1], [26, 74, 1], [27, 79, 2], [29, 78, 1], [30, 76, 1], [31, 74, 1], [32, 72, 1], [33, 72, 2], [35, 71, 1],
  [36, 71, 1], [37, 74, 1], [38, 72, 1], [39, 71, 1], [40, 69, 1], [41, 67, 1], [42, 69, 2], [44, 66, 1], [45, 67, 3]];   // en negras, 16 compases de 3/4
const VIL_CH_OC = 'G G C D Em C D D G G C Am G Em D G'.split(' ');
const VIL_AC_OC = { G: [43, [55, 59, 62]], C: [48, [55, 60, 64]], D: [50, [57, 62, 66]], Em: [40, [55, 59, 64]], Am: [45, [57, 60, 64]] };
/* la segunda voz: la nota del acorde que queda por debajo de la melodía, a una tercera o más */
function segundaOC(n, ch) { let best = n - 12; for (const c of ch) for (let o = -24; o <= 12; o += 12) { const m = c + o; if (m <= n - 3 && m > best) best = m; } return best; }
function villancicoOC(E, a, b, o = {}) { const q = VQ_OC / (o.vel ?? 1), v = o.v ?? 1, up = o.mayor ? 2 : 0, from = o.from ?? 0, nb = o.bars ?? 99, at = (t, f) => { if (t < b) E.push([t, f]); };
  for (let k = 0; k < nb; k++) { const t0 = a + k * q * 3; if (t0 >= b - .05) break; const bar = (from + k) % 16, [bs, ch0] = VIL_AC_OC[VIL_CH_OC[bar]], ch = ch0.map(n => n + up), voc = Math.floor(bar / 4) % 2 ? 'aa' : 'oo';
    at(t0, x => tri(bs + up - (o.coro ? 12 : 0), x, q * 1.7, .75 * v)); if (o.coro) at(t0 + q * 2, x => tri(bs + up - 5, x, q * .9, .5 * v));
    for (const j of [1, 2]) at(t0 + j * q, x => { for (const n of ch) mbox(n + 12, x, (o.coro ? .12 : .2) * v); });
    if (o.coro) { at(t0, x => pad(ch.map(n => n - 12), x, q * 3.1, .9 * v, 'sawtooth')); at(t0, x => { for (const n of ch) coroOC(n, x, q * 2.8, .22 * v, 'oo'); }); }
    if (o.box && bar % 2 === 0) at(t0, x => campanillaPQ(ch[2] + 24, x, .35 * v));
    if (o.box) for (let j = 0; j < 3; j++) at(t0 + j * q, x => noiseHit(x, .05, { type: 'highpass', f: 7500, vol: (j ? .008 : .014) * v, dest: AU.bM }));
    if (o.coro && bar % 4 === 0) at(t0, x => campanaTP(ch[0] + 12, x, .5 * v));
    if (o.drums) { at(t0, x => nkick(x, .8 * v)); at(t0 + q, x => { nsnare(x, .45 * v); tamb(x, .6 * v); }); at(t0 + q * 2, x => { nsnare(x, .35 * v); tamb(x, .5 * v); }); for (let j = 0; j < 6; j++) at(t0 + j * q / 2, x => nhat(x, (j % 2 ? .35 : .6) * v)); }
    for (const [s, n, d] of VIL_MEL_OC) { if (Math.floor(s / 3) !== bar) continue; const x0 = t0 + (s % 3) * q, dd = Math.min(d * q, b - x0), m = n + up;
      if (o.coro) at(x0, x => { coroOC(m, x, dd * .95, .55 * v, voc); coroOC(segundaOC(m, ch), x, dd * .95, .3 * v, voc); mbox(m + 12, x, .35 * v); });
      else at(x0, x => mbox(m + 12, x, .85 * v)); } } }
/* ---------- el swing de Teo y Valeria (fa mayor) ---------- */
const SWG_B_OC = [[53, 57, 60, 62], [50, 53, 57, 60], [55, 58, 62, 64], [48, 52, 55, 58]], SWG_CH_OC = [[64, 69, 72], [65, 69, 72], [65, 70, 74], [64, 67, 70]];
const SWG_MEL_OC = [[0, 77, 1.5], [1.5, 76, .5], [2, 74, 1], [3, 72, 1], [4, 74, 2], [6, 77, 1], [7, 81, 1], [8, 79, 1.5], [9.5, 77, .5], [10, 74, 1], [11, 70, 1], [12, 72, 3]];
function swingOC(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 112), v = o.v ?? 1, sw = s => (s % 1 ? s + .17 : s) * q, at = (t, f) => { if (t < b) E.push([t, f]); };
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4;
    for (let k = 0; k < 4; k++) { const x0 = t0 + k * q; at(x0, x => tri(SWG_B_OC[i][k] - 12, x, q * .85, .9 * v)); at(x0, x => noiseHit(x, q * .7, { type: 'bandpass', f: 4000, q: .5, vol: .012 * v, atk: q * .4, dest: AU.bM }));
      if (k % 2) at(x0, x => noiseHit(x, .06, { type: 'bandpass', f: 2600, q: .8, vol: .045 * v, dest: AU.bM })); at(t0 + sw(k + .5), x => noiseHit(x, .03, { type: 'highpass', f: 6000, vol: .02 * v, dest: AU.bM })); }
    for (const d of [1.5, 3.5]) at(t0 + sw(d), x => { for (const n of SWG_CH_OC[i]) vibes(n, x, .9, .45 * v); });
    if (o.mel !== false) for (const [s, n, d] of SWG_MEL_OC) { if (Math.floor(s / 4) !== i) continue; const x0 = t0 + sw(s % 4); at(x0, o.box ? (x => mbox(n, x, .75 * v)) : (x => vibes(n + 12, x, Math.max(.5, d * q * 1.3), 1 * v))); } } }
/* el motivo de Piloto: el del Octavo, curado (la · do# · mi, hacia arriba), con campanillas */
function motivoPilotoOC(at, v = 1) { for (const [d, n] of [[0, 69], [.42, 73], [.84, 76], [1.4, 81]]) mbox(n, at + d, .7 * v); campanillaPQ(88, at + 1.4, .4 * v); pad([57, 61, 64], at, 3.2, .5 * v); }
/* ---------- foley ---------- */
/* la cerilla que raspa (¡RASS!): ruido en banda alta 0,15 s, en granos, y una llamarada pequeña */
function rasSndOC(at, v = 1) { for (let k = 0; k < 7; k++) noiseHit(at + k * .021, .03, { type: 'bandpass', f: 3500 + hsh(k, 4.2) * 3500, q: 1.5, vol: .1 * v });
  noiseHit(at, .16, { type: 'highpass', f: 4200, vol: .07 * v, atk: .01 }); noiseHit(at + .12, .7, { type: 'bandpass', f: 500, f2: 1700, q: .7, vol: .09 * v, atk: .07 });
  noiseHit(at + .14, .9, { type: 'lowpass', f: 900, vol: .06 * v, brown: true, atk: .05 }); tone(140, at + .12, .5, .02 * v, 'sine', 230); crepitaOC(at + .3, .8, .45 * v); }
/* el crepitar: chasquidos aleatorios pero deterministas (siempre los mismos para la misma duración) y un fondo marrón */
function crepitaOC(at, dur, v = 1) { const n = Math.ceil(dur * 16), sd = 7.3 + n * .013;
  for (let k = 0; k < n; k++) { const h = hsh(k, sd); if (h < .25) continue; const a = at + (k + hsh(k, sd + 2.9)) / 16;
    noiseHit(a, .012 + h * .02, { type: 'highpass', f: 2200 + hsh(k, sd + 5.1) * 4000, vol: (.02 + .05 * hsh(k, sd + 8.7)) * v }); if (h > .9) noiseHit(a, .05, { type: 'bandpass', f: 700 + hsh(k, sd + 1.7) * 500, q: 2, vol: .06 * v }); }
  noiseHit(at, dur, { type: 'lowpass', f: 450, vol: .03 * v, brown: true, atk: Math.min(.4, dur * .3) }); }
/* el rugido del Incendio: ruido marrón grave que respira (un LFO lento en la ganancia) */
function rugidoOC(at, dur, v = 1) { const ac = AU.ac, s = ac.createBufferSource(); s.buffer = AU.brown; s.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 360; lp.Q.value = 1.4;
  const g = ac.createGain(), br = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = .33; lg.gain.value = .42; br.gain.value = .6; l.connect(lg); lg.connect(br.gain);
  const ra = Math.min(1, dur * .3); g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.24 * v, at + ra); g.gain.setValueAtTime(.24 * v, at + Math.max(ra + .01, dur - 1)); g.gain.linearRampToValueAtTime(0, at + dur);
  s.connect(lp); lp.connect(br); br.connect(g); g.connect(AU.bS); s.start(at, hsh(dur, 3) * 2); s.stop(at + dur + .1); l.start(at); l.stop(at + dur + .1); }
/* la llamarada: un whoosh que sube y un golpe de aire caliente */
function llamaradaOC(at, v = 1) { noiseHit(at, 1.0, { type: 'bandpass', f: 250, f2: 2200, q: .8, vol: .2 * v, atk: .35 }); noiseHit(at + .1, 1.4, { type: 'lowpass', f: 700, f2: 300, vol: .2 * v, brown: true, atk: .3 });
  tone(80, at + .2, .9, .05 * v, 'sine', 130); crepitaOC(at + .3, 1.2, .6 * v); }
/* ¡FUSS!: algo que prende */
function fussOC(at, v = 1) { noiseHit(at, .45, { type: 'bandpass', f: 900, f2: 3200, q: .8, vol: .15 * v, atk: .03 }); noiseHit(at + .05, .8, { type: 'lowpass', f: 1200, f2: 400, vol: .1 * v, brown: true, atk: .05 }); crepitaOC(at + .2, .9, .5 * v); }
/* el TSSSS: agua sobre fuego (siseo, borboteo y el vapor grave) */
function tsssOC(at, dur = 1.6, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 3600, f2: 1800, vol: .1 * v, atk: .03 }); noiseHit(at, dur * .8, { type: 'bandpass', f: 6000, q: .7, vol: .05 * v, atk: .02 });
  noiseHit(at + .05, dur * 1.1, { type: 'lowpass', f: 500, vol: .06 * v, brown: true, atk: .2 }); for (let k = 0; k < dur * 6; k++) noiseHit(at + k / 6 + hsh(k, 6.1) * .1, .04, { type: 'bandpass', f: 1500 + hsh(k, 2.2) * 1500, q: 3, vol: .025 * v }); }
/* el hielo que cruje: chasquidos, el gemido grave y el «piu» del hielo que canta */
function hieloOC(at, v = 1) { for (let k = 0; k < 7; k++) noiseHit(at + k * .07 + hsh(k, 1.3) * .05, .04, { type: 'bandpass', f: 1800 + hsh(k, 2.4) * 2600, q: 4, vol: .08 * v });
  const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(55, at); o.frequency.linearRampToValueAtTime(95, at + .5); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 7;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .05); g.gain.setTargetAtTime(0, at + .45, .08); o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .9);
  tone(3000, at + .05, .45, .012 * v, 'sine', 700); }
/* el hielo que se abre: el chasquido, las esquirlas, el golpe grave */
function hieloRompeOC(at, v = 1) { noiseHit(at, .05, { type: 'highpass', f: 2500, vol: .25 * v }); thump(at, .9 * v, 70); cristalesP(at + .03, .5 * v);
  for (let k = 0; k < 10; k++) noiseHit(at + .05 + k * .05 + hsh(k, 3.3) * .04, .06, { type: 'bandpass', f: 1200 + hsh(k, 4.4) * 2500, q: 3, vol: .1 * v * (1 - k / 12) });
  noiseHit(at + .02, 1.2, { type: 'lowpass', f: 600, f2: 120, vol: .18 * v, brown: true }); tone(3200, at + .05, .6, .015 * v, 'sine', 500); }
/* el chapuzón en agua helada */
function chapuzonOC(at, v = 1) { chapuzonJ(at, v); splash(at + .05, v); bubbles(at + .4, .8, .6 * v); noiseHit(at + .1, .9, { type: 'lowpass', f: 300, vol: .12 * v, brown: true, atk: .05 }); }
/* el cubetazo: el cubo de cinc, el agua que vuela 0,35 s y ¡CHOF! al llegar */
function cubetazoSndOC(at, v = 1) { tone(900, at - .06, .15, .02 * v, 'triangle', 760); noiseHit(at, .35, { type: 'bandpass', f: 500, f2: 1400, q: .8, vol: .1 * v, atk: .15 });
  noiseHit(at + .35, .5, { type: 'bandpass', f: 900, q: .7, vol: .26 * v }); noiseHit(at + .37, .9, { type: 'lowpass', f: 2600, f2: 400, vol: .12 * v }); splash(at + .36, 1.1 * v); tone(140, at + .35, .2, .06 * v, 'sine', 70); }
/* ¡CLONC!: la puerta de la caja fuerte (Caudal) que se cierra: el golpe, el acero que suena y el cerrojo */
function cloncOC(at, v = 1) { thump(at, 1.4 * v, 55); noiseHit(at, .3, { type: 'lowpass', f: 900, vol: .3 * v, brown: true });
  for (const [f, d, a] of [[196, 2.2, .07], [311, 1.6, .045], [523, 1.1, .03], [829, .8, .02], [1244, .5, .012]]) tone(f, at + .005, d, a * v, 'triangle', f * .995);
  noiseHit(at + .35, .05, { type: 'bandpass', f: 2200, q: 3, vol: .1 * v }); tone(1600, at + .36, .06, .03 * v, 'square', 1200); noiseHit(at + .55, .04, { type: 'bandpass', f: 1800, q: 3, vol: .08 * v }); }
/* la puerta de Caudal que se abre (una rendija o entera): el cerrojo, el gemido de las bisagras */
function puertaCaudalOC(at, v = 1, dur = 1.6) { noiseHit(at, .05, { type: 'bandpass', f: 1800, q: 3, vol: .08 * v }); tone(1400, at + .02, .06, .025 * v, 'square', 1100); chirridoRueda(at + .2, dur, .5 * v); tone(98, at + .2, dur, .03 * v, 'triangle', 92); }
/* una vela que se enciende: un soplo suave */
function velaSndOC(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 700, f2: 1300, q: .9, vol: .05 * v, atk: .15 }); noiseHit(at + .1, .35, { type: 'highpass', f: 3000, vol: .012 * v, atk: .05 }); tone(320, at + .12, .6, .01 * v, 'sine', 360); }
/* una chimenea que prende (o, con apaga, que se apaga: el aire que cae y el siseo de las brasas) */
function chimeneaOC(at, v = 1, apaga = false) { if (apaga) { noiseHit(at, .9, { type: 'lowpass', f: 900, f2: 150, vol: .1 * v, brown: true, atk: .02 }); noiseHit(at + .1, .7, { type: 'highpass', f: 3000, f2: 2000, vol: .025 * v, atk: .05 }); return; }
  noiseHit(at, .8, { type: 'lowpass', f: 400, f2: 900, vol: .1 * v, brown: true, atk: .25 }); noiseHit(at + .1, .5, { type: 'bandpass', f: 600, q: .8, vol: .04 * v, atk: .1 }); crepitaOC(at + .3, .7, .35 * v); }
/* el viento de nieve: ruido blanco por un paso de banda que se mueve despacio, en el bus de ambiente */
function vientoNieveOC(at, dur, v = 1) { const ac = AU.ac, s = ac.createBufferSource(); s.buffer = AU.white; s.loop = true; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.6; const g = ac.createGain();
  bp.frequency.setValueAtTime(500, at); for (let k = 1; k * 1.3 < dur; k++) bp.frequency.linearRampToValueAtTime(380 + hsh(k, 9.2) * 900, at + k * 1.3);
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + Math.min(1.5, dur * .3)); for (let k = 1; k * 1.7 < dur - 1; k++) g.gain.linearRampToValueAtTime((.025 + .04 * hsh(k, 4.6)) * v, at + k * 1.7);
  g.gain.linearRampToValueAtTime(0, at + dur); s.connect(bp); bp.connect(g); g.connect(AU.bA); s.start(at, hsh(dur, 1.1) * 2); s.stop(at + dur + .1); }
/* la nieve que cae: casi nada, unos granos muy agudos */
function nieveCaeOC(at, dur, v = 1) { for (let k = 0; k < dur * 5; k++) noiseHit(at + k / 5 + hsh(k, 3.7) * .18, .02, { type: 'highpass', f: 6000 + hsh(k, 1.9) * 3000, vol: .006 * v, dest: AU.bA }); }
/* los pasos del Incendio: un golpe grave, la tierra que tiembla y un bocado de fuego */
function pasosIncendioOC(at, n = 4, dt = .7, v = 1) { for (let k = 0; k < n; k++) { const a = at + k * dt; thump(a, .9 * v, 48); noiseHit(a, .6, { type: 'lowpass', f: 300, f2: 90, vol: .12 * v, brown: true }); crepitaOC(a + .05, .35, .4 * v); } }
/* ¡CUIDADO! JEFE: la alarma de recreativa (dos tonos en cuadrada) y una sierra que baja */
function alarmaJefeOC(at, v = 1) { for (let k = 0; k < 6; k++) { tone(880, at + k * .34, .15, .035 * v, 'square', null, AU.bM); tone(660, at + k * .34 + .17, .15, .035 * v, 'square', null, AU.bM); } tone(220, at, 2.0, .04 * v, 'sawtooth', 55, AU.bM); nkick(at, 1.1 * v); }
/* el termómetro que baja: un seno que se desliza hacia abajo */
function bajaOC(at, dur, v = 1) { tone(1400, at, dur, .02 * v, 'sine', 120); tone(1404, at, dur, .01 * v, 'triangle', 121); }
/* el sifón de la Junta: PSSHH */
function sifonOC(at, v = 1) { noiseHit(at, 1.3, { type: 'highpass', f: 2600, f2: 1600, vol: .1 * v, atk: .02 }); noiseHit(at, .9, { type: 'bandpass', f: 5000, q: .6, vol: .04 * v, atk: .01 }); bubbles(at + .25, 1.1, .6 * v); }
/* ---------- la partitura ---------- */
function filmEventsOC() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO · el cuartel de guardia: las goteras; la gota negra; Témpano; el techo naranja (el roce frigio fa-mi); los pasos en el hielo;
     la cara: «Fósforo» empieza por su motivo; el hielo cruje y se abre; el agua cae sobre la llama (¡TSSSSS!); la escotilla; el viento */
  { const S = OCPRO; for (let t = S.A + .4; t < S.naranja; t += 2.2) at(t, a => gotaP(a, .45)); at(S.gota, a => { gotaP(a, .8); noiseHit(a + .02, 1.6, { type: 'highpass', f: 3200, f2: 1400, vol: .07 }); }); at(S.gota + .6, a => octavoGE(a, .6));
    motivoTempano(E, S.cuatro + .2, .5); at(S.cinco + .3, a => tone(1900, a, .1, .02, 'square', 2100));
    at(S.naranja, a => { pad([40, 47, 53], a, S.cara - S.naranja + 1, .9, 'sawtooth'); noiseHit(a, 5, { type: 'lowpass', f: 200, f2: 700, vol: .05, brown: true, atk: 4 }); });
    for (let k = 0; k < 4; k++) at(S.pasos + .2 + k * .6, a => { thump(a, .45, 58); hieloOC(a + .05, .25); });
    temaOctavoOC(E, S.cara, S.grieta, { v: .5 }); at(S.cara + .2, a => crepitaOC(a, S.cae - S.cara, .35));
    at(S.grieta, a => { hieloOC(a, 1); hieloOC(a + .7, .7); }); at(S.cae, a => { hieloRompeOC(a, 1); inundaP(a + .1, 1.8, 1); tsssOC(a + .2, 3.4, 1.3); });
    for (let t = S.oscuro + .6; t < S.subeR; t += .7) at(t, a => gotaP(a, .5));
    at(S.subeR, a => { noiseHit(a, .5, { type: 'bandpass', f: 420, vol: .08 }); thump(a + .45, .5, 120); cloth(a + .8, .6, .6); }); at(S.subeR + .6, a => vientoNieveOC(a, S.END - S.subeR, .8));
    at(S.agujero, a => { tsssOC(a, 2, .3); octavoGE(a + .5, .7); }); at(S.rastro, a => crepitaOC(a, 2, .3)); at(S.rastro + .4, a => spyChord(a, .45, 2.4)); at(S.cuac, a => quack(a, .5, 300)); }
  /* TÍTULOS · ¡RASS! en la oscuridad y «Fósforo» entero, sin batería, mientras la llama escribe el título; los ojos a cámara */
  { const S = OCTTL; at(S.A + .8, a => rasSndOC(a, 1.2)); at(S.A + 1.1, a => crepitaOC(a, S.END - S.A - 1.4, .3)); temaOctavoOC(E, S.A + 1.3, S.END - .5, { v: .6 });
    at(S.END - 1.6, a => { tone(1760, a, .5, .012, 'sine', 2093, AU.bM); tone(2637, a + .08, .5, .008, 'sine', null, AU.bM); }); }
  /* EL SOBRE N.º 8 · el tema de Rosa en caja de música; el sobre; la caja de cerillas (el motivo); Beige; la orden: «Fósforo» en caja
     de música; «Me lo mandaron a mí»: el tema de Rosa con cuerdas; Lina; Beige; Témpano */
  { const S = OCSOB; for (let t = S.A + .5; t < S.abre; t += 2.4) at(t, a => gotaP(a, .35)); temaRosaTP(E, S.mesa + .2, S.abre, { v: .42, vel: .9 });
    at(S.abre, a => { paperFlip(a, 1.2); noiseHit(a + .2, .5, { type: 'bandpass', f: 2600, f2: 1500, q: 1.2, vol: .05, atk: .1 }); });
    at(S.caja, a => { for (let k = 0; k < 7; k++) noiseHit(a + k * .05, .03, { type: 'bandpass', f: 2400 + k * 120, q: 4, vol: .03 }); }); at(S.caja + .4, a => octavoGE(a, .9));
    villain(E, S.falta, S.orden, .35); at(S.orden, a => paperFlip(a, 1)); temaOctavoOC(E, S.orden + .5, S.ami - .1, { box: true, v: .52 });
    temaRosaTP(E, S.ami, S.ala + 1.8, { v: .56, strings: true }); motivoTP(E, 'lina', S.donde, .4); at(S.cualquierE - .5, a => octavoGE(a, .55)); motivoTP(E, 'tempano', S.diciembre + .2, .35); }
  /* EL BANDO · la plaza con la primera nieve: el rumor; la fanfarria de Próspero; las chimeneas que se apagan una a una; Severino;
     Pipa y las velas; la tradición: «La Noche de las Velas» en caja de música y campanillas (8 compases); «el año que viene» */
  { const S = OCBAN; at(S.A + .3, a => rumorMO(a, 4, .8)); motivoTP(E, 'prospero', S.plaza + .4, .55);
    for (let k = 0; k < 5; k++) at(S.chimeneas + .1 + k * .5, a => { chimeneaOC(a, .8 - k * .1, true); mbox(76 - k * 2, a, .3); });
    motivoTP(E, 'severino', S.fe, .4); at(S.nohabra + .4, a => pad([52, 55, 59], a, 4, .45)); at(S.pasar + .6, a => mbox(64, a, .35));
    villancicoOC(E, S.cuenta + .2, S.viene, { box: true, v: .45, bars: 8 }); at(S.viene + .4, a => { mbox(78, a, .4); mbox(79, a + .6, .35); campanillaPQ(91, a + .6, .2); }); }
  /* LA BÓVEDA · la puerta de Caudal; el órgano de Sinergia; el motivo cuando hablan de la cerilla; «Custodia»; ¡CLONC! */
  { const S = OCBOV; at(S.abre, a => puertaCaudalOC(a, 1, 1.8)); villain(E, S.catres, S.veremos, .32); at(S.unavezE - .4, a => octavoGE(a, .5)); at(S.nadieE - .3, a => octavoGE(a, .6));
    at(S.veremos + .2, a => spyChord(a, .35, 1.8)); motivoTP(E, 'caudal', S.custodia, .7); at(S.cierra, a => cloncOC(a, 1)); }
  /* EL FRÍO · el montaje sin fuego, con el viento: el swing de Teo, apagado; Fermín; Tito y sus bufandas; Lina y Fermín; Tarifa;
     Botones; los patitos; Lola en la radio; la gota quemada en la chimenea */
  { const S = OCFRI; at(S.A, a => vientoNieveOC(a, S.END - S.A, .7)); motivoTP(E, 'teo', S.cocina + .2, .45); motivoTP(E, 'fermin', S.fermin, .4); motivoTP(E, 'tito', S.tito, .45);
    duoLinaFerminPQ(E, S.lina + .2, .5); motivoTP(E, 'tarifa', S.tarifa, .45); motivoTP(E, 'botones', S.plantas, .5);
    at(S.patitos + .4, a => { for (let k = 0; k < 3; k++) quack(a + k * .22, .3, 700 + k * 70); }); at(S.gabardina + .3, a => cloth(a, .7, .8)); motivoTP(E, 'lola', S.radio, .45);
    at(S.chimenea + .2, a => { crepitaOC(a, 1.4, .25); octavoGE(a + .3, .8); }); }
  /* LA TAPA · la cocina fría: el swing de Teo y Valeria, despacio; la sartén; el recuerdo (la llamarada del primer episodio y la tapa);
     el triángulo en harina: una nota por lado; «Quítale una»; el cuac; «El fuego bueno…»: el motivo de Teo */
  { const S = OCTEO; at(S.entran, a => doorSlam(a, .35)); swingOC(E, S.entran + .3, S.sarten, { v: .38, bpm: 100, box: true });
    at(S.sarten, a => { clang(a, .6); thump(a + .05, .3, 160); }); at(S.recuerdo, a => whoosh(a, .5, .6, 400, 2400)); at(S.recuerdo + .4, a => { llamaradaOC(a, .9); vitoresTP(a + .3, .9, .25); });
    at(S.recuerdo + 1.6, a => { clang(a, .8); thump(a, .5, 140); tsssOC(a + .05, .7, .35); });
    at(S.triangulo, a => pad([45, 52, 57], a, S.bueno - S.triangulo, .45)); for (let k = 0; k < 3; k++) at(S.triangulo + k * .35, a => noiseHit(a, .25, { type: 'bandpass', f: 1800, q: 1, vol: .025, atk: .05 }));
    for (const [d, n] of [[0, 69], [.95, 72], [2.0, 76]]) at(S.calor + d, a => { mbox(n, a, .6); mbox(n + 12, a + .02, .2); });
    at(S.quita + .5, a => { tone(880, a, .8, .02, 'sine', 330, AU.bM); chimeneaOC(a + .3, .5, true); }); at(S.cuac, a => quack(a, .5, 300)); motivoTP(E, 'teo', S.bueno, .5); }
  /* LA RIBERA · el río de noche: el tema de Ramiro, pensativo; el horno tibio; sale la cerilla; habla: «Fósforo» despacio; el hombre de
     leña: «Fósforo» con batería y el rugido; la patada; ¡FUSS!; ¡CUAC!; al río (¡CHOF!); la patada mojada (tsss); se deshace; huye;
     la amenaza; Tito; «Un pato mojado no se quema»: el tema de Ramiro en caja de música */
  { const S = OCRIB; theme(E, S.mapa, S.horno, { drums: false, chords: true, box: true, v: .35 }); at(S.horno, a => pad([40, 47, 52], a, S.sale - S.horno, .4)); at(S.tibio + .3, a => crepitaOC(a, 1.6, .25));
    at(S.sale, a => { fussOC(a, .45); octavoGE(a + .4, .8); }); temaOctavoOC(E, S.sabes, S.pisa, { v: .42, palmas: false });
    at(S.pisa, a => { thump(a, .6, 90); crepitaOC(a, .6, .5); }); at(S.lena, a => llamaradaOC(a, 1.3)); at(S.lena + .2, a => rugidoOC(a, S.deshace - S.lena + .8, .8)); at(S.lena + .3, a => crepitaOC(a, S.deshace - S.lena, .5));
    temaOctavoOC(E, S.lena + .6, S.deshace, { drums: true, v: .5 }); at(S.patada - .15, a => whoosh(a, .2, .6, 600, 2400)); at(S.patada, a => { kick3(a, 1.1); thump(a + .05, .6, 90); });
    at(S.fuss, a => fussOC(a, 1)); at(S.cuacG, a => quack(a, 1, 340)); at(S.rio, a => whoosh(a, .5, .7, 1600, 300)); at(S.rio + .5, a => { hieloRompeOC(a, .6); chapuzonOC(a + .05, 1.1); tsssOC(a + .1, 1, .5); });
    at(S.moja, a => { for (let k = 0; k < 6; k++) gotaP(a + .2 + k * .18, .6); }); at(S.patada2 - .15, a => whoosh(a, .2, .6, 600, 2400)); at(S.patada2, a => { kick3(a, 1.1); tsssOC(a + .05, 1, .8); thump(a, .6, 80); });
    at(S.deshace, a => { noiseHit(a, 1.6, { type: 'lowpass', f: 900, f2: 120, vol: .15, brown: true, atk: .05 }); crepitaOC(a, 1.6, .4); tone(220, a, 1.4, .03, 'sawtooth', 55); });
    at(S.huye, a => { for (let k = 0; k < 10; k++) stepTap(a + k * .11, .35, 3200); crepitaOC(a, 1.3, .25); }); at(S.nochebuenaE - .3, a => octavoGE(a, .8));
    at(S.tito, a => creak(a, .7)); at(S.mihornoE, a => { mbox(84, a, .3); mbox(79, a + .25, .25); }); theme(E, S.mojado, S.END, { drums: false, chords: true, box: true, v: .45 }); }
  /* EL PLAN · el cuartel: la marcha de A.L.M.A. bajita; las chinchetas; el motivo de cada uno en su frase (Beige, Caudal, Témpano y el
     Barón); «Nada», «Nada», «Nada»; «...Vale»; Rosa: la marcha otra vez, más alta; Clavija pone la línea */
  { const S = OCPLA; for (let k = 0; k < 8; k++) at(S.corcho + .3 + k * .22, a => tone(2400, a, .03, .03, 'square')); marchaALMA(E, S.corcho + .4, S.beige - .2, { v: .35 });
    villain(E, S.beige, S.custodia - .1, .4); valsCaudal(E, S.custodia, S.helado - .1, { v: .45, mayor: true }); motivoTempano(E, S.helado, .5); at(S.galleta + 1.2, a => hieloOC(a, .5)); motivoBaron(E, S.yo, .6);
    for (const [k, n] of [['nada', 79], ['nada2', 76], ['nada3', 72]]) at(S[k], a => { mbox(n, a, .5); tone(NT(n - 24), a, .2, .03, 'triangle', null, AU.bM); });
    at(S.vale + .2, a => fallidoTP(a, .7)); marchaALMA(E, S.cubo, S.END - .2, { v: .5 }); at(S.pongo, a => { clicPQ(a, 1); tonoLineaPQ(a + .1, 1.4, .6); }); }
  /* LA VÍSPERA · la orilla del estanque helado: el tema de Rosa en caja de música y, desde la venda, con cuerdas; la nieve */
  { const S = OCVIS; at(S.A, a => vientoNieveOC(a, S.END - S.A, .5)); temaRosaTP(E, S.orilla + .4, S.ala, { v: .38, vel: .9 }); temaRosaTP(E, S.ala, S.END - .4, { v: .48, strings: true, vel: .9 });
    at(S.yaloseE - .4, a => { for (const n of [65, 69, 72, 77]) mbox(n, a + (n - 65) * .04, .45); }); at(S.nieva, a => nieveCaeOC(a, S.END - S.nieva, 1)); }
  /* NOCHEBUENA · la plaza a oscuras: el viento; Lola; Rosa con el cubo (su tema, bajito); los patitos; Fermín y Lina; Clavija; el
     silencio; ¡RASS! en la estrella; «Feliz Nochebuena»; el árbol prende; el Incendio se levanta («Fósforo» con batería); ¡CUIDADO! JEFE */
  { const S = OCNOC; at(S.A, a => vientoNieveOC(a, S.prende - S.A, .7)); at(S.plaza + .4, a => rumorMO(a, 2.4, .4)); motivoTP(E, 'lola', S.diez, .35);
    temaRosaTP(E, S.rosa, S.patitos, { v: .3, vel: .85 }); at(S.patitos + .3, a => { for (let k = 0; k < 3; k++) quack(a + k * .2, .25, 720 + k * 60); });
    motivoTP(E, 'fermin', S.sipasa, .35); at(S.nada + .4, a => { for (let k = 0; k < 6; k++) mbox([79, 83, 86, 84, 83, 79][k], a + k * .3, .4); }); at(S.cinco, a => tonoLineaPQ(a, 1.6, .5));
    at(S.silencio + .4, a => nieveCaeOC(a, 2.2, 1.2)); at(S.rass, a => rasSndOC(a, 1.3)); at(S.rass + .4, a => crepitaOC(a, S.prende - S.rass, .3)); at(S.felizE - .2, a => octavoGE(a, .9));
    at(S.prende, a => { fussOC(a, 1.2); llamaradaOC(a + .3, 1.3); crepitaOC(a + .4, 2.4, .8); }); at(S.prende + .6, a => rugidoOC(a, S.END - S.prende + .6, 1));
    at(S.levanta, a => { boom(a, .8); llamaradaOC(a + .1, 1.4); }); temaOctavoOC(E, S.levanta + .4, S.cuidado, { drums: true, v: .55 }); at(S.corran + .6, a => pasosIncendioOC(a, 2, .7, .7));
    at(S.cuidado, a => alarmaJefeOC(a, .9)); }
  /* FASE 1 · LO QUE QUEMA: «Mil grados», fase 1; la feria que arde; la cadena de regalos; la fuente que se derrite; los cubetazos y los
     golpes; el barrido, la bola de fuego; el combo; se encoge; el Barón sopla (¡PFFF!) y crece; «...Ups»; mira el estanque: el motivo */
  { const S = OCFU1; jefeOC(E, S.A, S.pfff, { fase: 1, v: .5 }); at(S.A, a => rugidoOC(a, S.END - S.A, .7));
    at(S.agarra, a => { llamaradaOC(a, 1); noiseHit(a + .1, .3, { type: 'bandpass', f: 600, q: 1.5, vol: .1 }); crepitaOC(a, 2.5, .6); });
    for (let k = 0; k < 16; k++) at(S.cadena + k * .4, a => { noiseHit(a, .18, { type: 'bandpass', f: 900 + hsh(k, 2.6) * 1400, q: 1, vol: .035, atk: .03 }); if (k % 3 === 0) paperFlip(a + .1, .5); });
    at(S.custodia + .5, a => { thump(a, .5, 110); tone(1200, a, .5, .02, 'triangle', 1190); }); at(S.derrite, a => { tsssOC(a, 1.6, .5); aguaE(a + .4, 1.4, .8); });
    for (const k of ['chof1', 'chof2', 'chof3']) at(S[k], a => cubetazoSndOC(a, 1)); at(S.chof3 + .4, a => tsssOC(a, 1.2, .9));
    at(S.pretil, a => { for (let k = 0; k < 6; k++) stepTap(a + k * .16, .7, 1500); });
    for (const [k, v] of [['paf', 1.1], ['pum', 1], ['zas', 1.2]]) { at(S[k] - .15, a => whoosh(a, .2, .6, 600, 2600)); at(S[k], a => { kick3(a, v); thump(a + .02, .6, 100); tsssOC(a + .05, .6, .5); }); }
    at(S.rama, a => { whoosh(a, .7, 1, 300, 1600); crepitaOC(a, .8, .6); }); at(S.rueda, a => { cloth(a, .9, 1); for (let k = 0; k < 3; k++) thump(a + k * .25, .3, 140); });
    at(S.cobro, a => monedasP(a, .8, .9)); at(S.barre, a => { whoosh(a, 1.0, 1.3, 200, 1800); llamaradaOC(a + .1, .8); }); at(S.salta, a => whoosh(a, .45, .8, 500, 2200));
    at(S.bola, a => { llamaradaOC(a, 1); whoosh(a + .4, .9, .9, 300, 1200); });
    for (const d of [0, .35, .75]) at(S.combo + d, a => { kick3(a, d === .75 ? 1.3 : 1); thump(a + .02, .5, d === .75 ? 70 : 110); }); at(S.combo + .9, a => tsssOC(a, .8, .5));
    at(S.encoge, a => { tone(440, a, 1.6, .03, 'sawtooth', 110); noiseHit(a, 1.8, { type: 'lowpass', f: 700, f2: 200, vol: .1, brown: true }); }); at(S.ayudo + .3, a => secadorAP(a, .6, .5));
    at(S.pfff, a => { secadorAP(a, 1.8, 1.4); whoosh(a, 1.6, 1.2, 200, 1400); noiseHit(a + .4, 2.4, { type: 'highpass', f: 2000, f2: 600, vol: .1, atk: .3 }); });
    at(S.crece, a => { rugidoOC(a, 4.5, 1.2); boom(a + .2, .9); llamaradaOC(a + .5, 1.3); tone(55, a, 3, .1, 'sawtooth', 110); });
    jefeOC(E, S.crece + 1.2, S.ups, { fase: 1, v: .55, mel: false }); at(S.ups, a => { for (const n of [76, 72, 67]) mbox(n, a + (76 - n) * .04, .5); });
    at(S.mira, a => { pad([40, 46, 53], a, S.anda - S.mira + 1, .9, 'sawtooth'); }); at(S.estanqueE - .3, a => octavoGE(a, 1.1)); at(S.dentroE, a => stingerJ(a, .6));
    at(S.anda, a => pasosIncendioOC(a, 6, .75, 1)); at(S.anda + .4, a => rollE(a, S.END - S.anda - .4, .7)); }
  /* FASE 2 · EL CALOR: «Mil grados», fase 2 (medio tono más alta); el estanque helado: Ramiro corre; el Incendio pisa (vapor); el
     manotazo; ¡CRAC! ¡CRAC! ¡CRAC!; se hunde: la música se corta; ¡TSSSSSSSS!; el termómetro baja; silencio; la cerilla sale girando:
     «Fósforo» con batería; el paraguas de Lina arde (¡FUSS!) */
  { const S = OCFU2; jefeOC(E, S.A + .2, S.hunde + .15, { fase: 2, v: .5 }); at(S.A, a => vientoNieveOC(a, S.END - S.A, .6)); at(S.llega, a => rugidoOC(a, S.hunde - S.llega + .6, .8));
    at(S.corre, a => { for (let k = 0; k < 10; k++) stepTap(a + k * .2, .6, 2600); }); at(S.corre + 2.2, a => noiseHit(a, .8, { type: 'bandpass', f: 3000, f2: 1500, q: 2, vol: .04, atk: .1 }));
    at(S.llega, a => pasosIncendioOC(a, 2, .8, .9)); at(S.pisa, a => { pasosIncendioOC(a, 1, 1, 1); tsssOC(a + .05, 1.4, .8); hieloOC(a + .2, .8); });
    at(S.golpe, a => { whoosh(a, .6, 1.2, 250, 1800); llamaradaOC(a + .1, .7); }); at(S.esquiva, a => noiseHit(a, 1.0, { type: 'bandpass', f: 3500, f2: 1800, q: 2, vol: .06, atk: .05 }));
    for (const k of ['crac1', 'crac2', 'crac3']) at(S[k], a => { thump(a, .7, 50); hieloOC(a, 1.1); tsssOC(a + .1, .9, .6); });
    at(S.hunde, a => { hieloRompeOC(a, 1.3); chapuzonOC(a + .1, 1.4); boom(a + .05, .8); }); at(S.tsss, a => tsssOC(a, 5.2, 1.8)); at(S.tsss + .2, a => noiseHit(a, 4, { type: 'lowpass', f: 600, f2: 200, vol: .14, brown: true, atk: .3 }));
    at(S.baja, a => bajaOC(a, 1.8, 1)); at(S.silencio, a => nieveCaeOC(a, 2.6, 1.2));
    at(S.gira, a => { for (let k = 0; k < 4; k++) whoosh(a + k * .3, .28, .5, 800, 2400); fussOC(a + .2, .5); }); temaOctavoOC(E, S.gira + .4, S.END, { drums: true, v: .5 });
    at(S.cae, a => { stepTap(a, 1, 2200); crepitaOC(a, 1.2, .4); }); at(S.abre, a => noiseHit(a, .3, { type: 'bandpass', f: 2000, f2: 600, q: 2, vol: .08 }));
    at(S.fuss, a => { fussOC(a, 1.2); crepitaOC(a + .3, 1.4, .8); }); at(S.suelta, a => { for (let k = 0; k < 3; k++) stepTap(a + k * .09, .8, 1300); }); at(S.salta, a => whoosh(a, .5, .9, 400, 2200)); }
  /* FASE 3 · EL AIRE: «Mil grados», fase 3; el duelo en el hielo: el salto, el ala mojada (tsss), la fedora que vuelve ardiendo, el agua;
     la venda; los juncos; la patada que corta el junco; Caudal abre; ¡PAF!; la cerilla entra girando; «Custodia»; ¡CLONC! (la música
     se corta en seco); silencio: solo la nieve */
  { const S = OCFU3; jefeOC(E, S.A, S.clonc, { fase: 3, v: .52 }); at(S.A, a => vientoNieveOC(a, S.END - S.A, .55));
    at(S.salta1, a => { whoosh(a, .35, .8, 600, 2600); crepitaOC(a, .6, .5); }); at(S.bloquea, a => { thump(a, .4, 160); tsssOC(a + .02, .7, .7); });
    at(S.fedora, a => { whoosh(a, .55, .9, 600, 2600); whoosh(a + .6, .5, .6, 2600, 600); }); at(S.arde, a => { fussOC(a, .8); whoosh(a + .1, .6, .8, 2400, 500); });
    at(S.apaga, a => { splash(a, .9); tsssOC(a + .05, 1, .7); }); at(S.venda, a => { fussOC(a, .5); tsssOC(a + .4, .6, .4); });
    at(S.juncos, a => { for (let k = 0; k < 12; k++) stepTap(a + k * .2, .5, 2500); noiseHit(a, 2.4, { type: 'highpass', f: 3500, vol: .03, atk: .5 }); for (let k = 0; k < 3; k++) kick3(a + .4 + k * .7, .7); });
    at(S.arriba, a => whoosh(a, .5, .8, 500, 2600)); at(S.patada, a => { kick3(a, 1.2); noiseHit(a + .03, .08, { type: 'bandpass', f: 1400, q: 3, vol: .15 }); });
    at(S.cae, a => { for (let k = 0; k < 3; k++) whoosh(a + k * .3, .28, .4, 2400, 800); }); at(S.caudal, a => puertaCaudalOC(a, .9, 1.2));
    at(S.golpe - .15, a => whoosh(a, .2, .7, 600, 2600)); at(S.golpe, a => { kick3(a, 1.3); boingJ(a + .03, .6); thump(a, .7, 120); });
    at(S.entra, a => { for (let k = 0; k < 3; k++) whoosh(a + k * .25, .22, .4, 2600, 900); tone(2200, a + .8, .15, .02, 'triangle', 2100); stepTap(a + .85, .7, 2800); });
    at(S.clonc, a => cloncOC(a, 1.3)); at(S.nieve, a => nieveCaeOC(a, S.END - S.nieve, 1.5)); }
  /* DIEZ SEGUNDOS · Caudal abre una rendija; la llamita azul; «No me dejéis apagarme»: «Fósforo» en caja de música, bajito, hasta «me
     han durado un año»; Rosa de rodillas; Teo llega corriendo; «Una llama no se gasta por encender otra»: el tema de Rosa con cuerdas;
     la vela prende; la cerilla se apaga (sin música); en la llama se abren dos ojos: el villancico asoma en caja de música */
  { const S = OCDIE; at(S.A, a => vientoNieveOC(a, S.END - S.A, .35)); at(S.rendija, a => puertaCaudalOC(a, .7, 1.4));
    at(S.azul, a => { tone(196, a, 2.2, .012, 'sine', 185); noiseHit(a, 2.2, { type: 'bandpass', f: 900, q: 2, vol: .01, atk: .6 }); });
    temaOctavoOC(E, S.nodejeis, S.anioE + .4, { box: true, v: .38, vel: .62 }); at(S.rodillas, a => cloth(a, .7, .7));
    at(S.teo - .2, a => { for (let k = 0; k < 9; k++) stepTap(a + k * .17, .6, 1600); }); at(S.ofrece + .3, a => cloth(a, .4, .5));
    temaRosaTP(E, S.vela, S.humo - .5, { v: .42, strings: true, vel: .9 }); at(S.prende, a => { velaSndOC(a, 1.2); campanillaPQ(86, a + .3, .3); });
    at(S.humo, a => { noiseHit(a, 1.2, { type: 'highpass', f: 2600, f2: 1400, vol: .02, atk: .05 }); tone(220, a, 1.2, .01, 'sine', 110); });
    at(S.ojos, a => { for (const n of [79, 83, 86, 91]) mbox(n, a + (n - 79) * .03, .45); }); villancicoOC(E, S.ojos + 1.2, S.END, { box: true, v: .35, vel: .8 }); }
  /* LA NOCHE DE LAS VELAS · las doce campanadas (una por negra, en sol); el villancico entero, con coro y cuerdas; una vela por cada mano;
     el Barón quiere soplar; todo el pueblo; «Feliz Navidad»; las chimeneas vuelven a encenderse; el acorde final */
  { const S = OCVEL, v0 = S.campanas + 3 * VQ_OC; for (let k = 0; k < 12; k++) at(S.campanas + k * VQ_OC, a => campanaTP(k % 2 ? 50 : 55, a, .8));
    villancicoOC(E, v0, S.END, { coro: true, v: .6, bars: 16 }); at(v0 + 16 * 3 * VQ_OC, a => { for (const n of [55, 59, 62, 67]) coroOC(n, a, 2.6, .25, 'aa'); pad([43, 50, 55], a, 3, .8); mbox(91, a, .4); });
    for (const k of ['pasa1', 'pasa2', 'pasa3', 'pasa4']) at(S[k] + .3, a => velaSndOC(a, 1));
    at(S.patitos + .3, a => { for (let k = 0; k < 3; k++) { velaSndOC(a + k * .4, .6); quack(a + k * .4 + .1, .2, 760 + k * 50); } });
    at(S.secamanos, a => whoosh(a, .8, .3, 300, 900)); at(S.todos, a => { rumorMO(a, 3.4, .5); for (let k = 0; k < 14; k++) velaSndOC(a + .1 + k * .24, .35 + hsh(k, 2) * .3); });
    at(S.feliz + 1.6, a => vitoresTP(a, 1.8, .35)); for (let k = 0; k < 5; k++) at(S.chimeneas + .2 + k * .55, a => chimeneaOC(a, .5)); }
  /* PILOTO · Navidad en Brasa y Bruma: el swing de Teo, bajito; el horno; la llama pasa a la ventanita: el motivo de Piloto; el nombre:
     el tema de Rosa en caja de música; ¡Fuego! (la llamarada, bien cuidada); el swing entero; la mesa larga; el paraguas: Lina y Fermín;
     la venda: el tema de Rosa con cuerdas; el cuac */
  { const S = OCNAV; swingOC(E, S.A + .4, S.pasa, { v: .3, box: true }); at(S.horno, a => { creak(a, .6); crepitaOC(a + .4, 2, .25); }); at(S.pasa, a => velaSndOC(a, 1)); at(S.pasa + .5, a => motivoPilotoOC(a, .8));
    temaRosaTP(E, S.nombre, S.fuego, { v: .32, vel: .9 }); at(S.llamarada, a => { llamaradaOC(a, 1.1); vitoresTP(a + 1, 1.6, .45); });
    swingOC(E, S.llamarada + 1.6, S.regalo, { v: .5 }); at(S.sala, a => rumorMO(a, 3, .5)); at(S.navidad + .4, a => vitoresTP(a, 2, .5));
    at(S.regalo, a => noiseHit(a, .3, { type: 'bandpass', f: 2000, f2: 600, q: 2, vol: .06 })); duoLinaFerminPQ(E, S.regalo + .4, .55);
    temaRosaTP(E, S.venda, S.END - .2, { v: .45, strings: true }); at(S.cuac, a => quack(a, .5, 300)); }
  /* LA BÓVEDA · la Junta en sus catres: el órgano, bajito; «Nos queda el Club»; a oscuras, el sifón: PSSHH */
  { const S = OCJUN; at(S.A + .2, a => tone(60, a, S.END - S.A, .02, 'sine')); villain(E, S.catres, S.pssh, .32); at(S.clubE - .2, a => pad([36, 43, 51], a, 3, .7, 'sawtooth')); at(S.pssh, a => sifonOC(a, 1)); }
  /* EL CARTEL · el tema de Ramiro con batería (4 compases) y el villancico en la mayor con la batería de la serie (los 4 últimos) */
  { const S = OCCAR, c0 = S.A + .3 + 4 * SB * 4 + .05; theme(E, S.A + .3, c0 - .1, { drums: true, chords: true, v: .6 });
    villancicoOC(E, c0, S.END, { coro: true, mayor: true, drums: true, v: .6, from: 12, bars: 4 }); at(c0 + 4 * 3 * VQ_OC, a => { for (const n of [57, 61, 64, 69]) coroOC(n, a, 2.4, .25, 'aa'); pad([45, 52, 57], a, 2.6, .8); nkick(a, .8); }); }
  return E.filter(e => Number.isFinite(e[0])); }
function filmAudioInitOC() { AU.vol = 3.3; /* medido: 2,9 dejaba el día en −16,5 LUFS */
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('viento', AU.white, 'bandpass', 600, .5);
  auBed('fuego', AU.brown, 'lowpass', 500, .8); auBed('rio', AU.white, 'bandpass', 1400, .5); auBed('cocina', AU.white, 'bandpass', 3200, .6); auBed('zumbido', AU.brown, 'bandpass', 120, .9); auBed('agua', AU.white, 'bandpass', 1100, .5); }
function lugarOC(t) { const L = [[OCPRO.subeR, 'cuartel'], [OCPRO.END, 'estanque'], [OCTTL.END, 'tit'], [OCSOB.END, 'cuartel'], [OCBAN.END, 'plazaNieve'], [OCBOV.END, 'boveda'], [OCFRI.END, 'frio'], [OCTEO.END, 'cocinaFria'],
    [OCRIB.lena, 'rio'], [OCRIB.deshace + 1.5, 'rioFuego'], [OCRIB.END, 'rio'], [OCPLA.END, 'cuartel'], [OCVIS.END, 'estanque'], [OCNOC.prende, 'plazaNoche'], [OCFU1.END, 'plazaFuego'], [OCFU2.hunde, 'estanqueFuego'],
    [OCFU3.clonc, 'estanque'], [OCDIE.END, 'silencio'], [OCVEL.END, 'velas'], [OCNAV.sala, 'cocina'], [OCNAV.END, 'sala'], [OCJUN.END, 'boveda']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
function filmBedsOC(t, n) { const P = lugarOC(t), k = .12, interior = ['cuartel', 'boveda', 'cocinaFria', 'cocina', 'sala'].includes(P);
  bedSet('hiss', .003 * k, n); bedSet('room', (interior ? .05 : 0) * k, n);
  bedSet('gente', ({ plazaNieve: .05, plazaNoche: .035, velas: .04, sala: .05, plazaFuego: .03 }[P] ?? 0) * k, n);
  bedSet('viento', ({ estanque: .05, plazaNieve: .03, plazaNoche: .045, frio: .05, rio: .03, rioFuego: .02, estanqueFuego: .03, silencio: .03, velas: .02, plazaFuego: .02 }[P] ?? 0) * k, n);
  bedSet('fuego', ({ plazaFuego: .14, estanqueFuego: .12, rioFuego: .1, cocina: .03 }[P] ?? 0) * k, n); bedSet('rio', (P.startsWith('rio') ? .04 : 0) * k, n);
  bedSet('cocina', (P === 'cocina' ? .03 : 0) * k, n); bedSet('zumbido', (P === 'boveda' ? .07 : 0) * k, n); bedSet('agua', (P === 'cuartel' ? .02 : 0) * k, n); }
