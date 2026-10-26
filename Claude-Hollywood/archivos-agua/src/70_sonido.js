/* =====================================================================
   ARCHIVOS DE A.G.U.A. · EL SONIDO (todo sintetizado, en tiempo real; el núcleo es el del arcade de «Agua pasada»)
   Un juego no puede programar su banda sonora de antemano como las películas: cada golpe suena cuando ocurre.
   Cadena: efectos y música → ganancia → compresor firme (−22 dB, 8:1) → recuperación → limitador suave (WaveShaper recto hasta 0,8 y tanh hasta 0,99) → salida.
   La música: un tema de espías propio del primer año, en cuatro modos según la zona y si hay pelea. Se programa 0,2 s por delante.
   `__renderAudio(seg)` la graba sin tiempo real (con una ráfaga de efectos) para medir el volumen en LUFS.
   ===================================================================== */
const AU2 = { ac: null, out: null, sfx: null, mus: null, noise: null, nextT: 0, step: 0, musK: 0, musGain: null, on: false };
const NF = n => 440 * Math.pow(2, (n - 69) / 12);
function auGraph(ac) {
  const pre = ac.createGain(); pre.gain.value = 1.6;
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -22; comp.knee.value = 6; comp.ratio.value = 8; comp.attack.value = .004; comp.release.value = .16;
  const lim = ac.createWaveShaper(), N = 2048, cur = new Float32Array(N); for (let i = 0; i < N; i++) { const x = i / (N - 1) * 2 - 1, a = Math.abs(x); cur[i] = Math.sign(x) * (a < .8 ? a : .8 + .19 * Math.tanh((a - .8) / .19)); } lim.curve = cur;
  const master = ac.createGain(); master.gain.value = 1.95; pre.connect(comp); comp.connect(master); master.connect(lim); lim.connect(ac.destination);
  const sfx = ac.createGain(); sfx.gain.value = .9; sfx.connect(pre); const mus = ac.createGain(); mus.gain.value = 0; mus.connect(pre);
  const nb = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate), d = nb.getChannelData(0); let s = 12345; for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; }
  return { ac, sfx, mus, noise: nb, master };
}
function auInit2() { if (AU2.ac) return; try { const ac = new (window.AudioContext || window.webkitAudioContext)(); Object.assign(AU2, auGraph(ac)); AU2.nextT = ac.currentTime + .1; AU2.on = true; } catch (e) { console.warn(e); } }
const auT = () => AU2.tOver ?? AU2.ac.currentTime + .005;   // tOver: la hora fija al grabar sin tiempo real
/* ---------- instrumentos ---------- */
function tn(f, at, dur, vol, type = 'square', f2 = null, bus = AU2.sfx) {
  const ac = AU2.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .004); g.gain.exponentialRampToValueAtTime(.0005, at + dur); o.connect(g); g.connect(bus); o.start(at); o.stop(at + dur + .02);
}
function nz(at, dur, o = {}, bus = AU2.sfx) {
  const ac = AU2.ac, src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = AU2.noise; src.loop = true;
  f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1000, at); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, at + dur); f.Q.value = o.q ?? 1;
  const v = o.vol ?? .2, atk = o.atk ?? .003; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + atk); g.gain.exponentialRampToValueAtTime(.0005, at + dur);
  src.connect(f); f.connect(g); g.connect(bus); src.start(at, Math.random() * .5); src.stop(at + dur + .02);
}
const sOK = () => AU2.ac && AU2.on;
/* ---------- efectos de la pelea ---------- */
function sfxSwing(pw = 1) { if (!sOK()) return; const at = auT(); nz(at, .12 + .05 * pw, { f: 900, f2: 2600, q: .8, vol: .07 * pw }); }
function sfxGolpe(pw = 1) { if (!sOK()) return; const at = auT(); tn(150 + 30 * pw, at, .14 + .06 * pw, .5, 'sine', 45); nz(at, .07 + .04 * pw, { type: 'lowpass', f: 2400 + pw * 800, vol: .32 + .1 * pw });
  if (pw >= 2) { nz(at + .01, .22, { f: 600, q: 2, vol: .16 }); tn(80, at, .3, .35, 'triangle', 38); } }
function sfxPloc(k = 1) { if (!sOK()) return; const at = auT(); tn(900 / Math.sqrt(k), at, .16 + .05 * k, .2 * Math.min(1.4, k), 'sine', 180); nz(at, .12, { type: 'highpass', f: 2500, vol: .05 * k });
  if (k >= 1.5) { nz(at, .5, { type: 'lowpass', f: 1400, f2: 300, vol: .25 }); tn(110, at, .4, .3, 'sine', 50); } }
function sfxChapoteo() { if (!sOK()) return; const at = auT(); nz(at, .09, { f: 1800, q: 1.4, vol: .05 }); tn(1400, at, .05, .03, 'sine', 700); }
function sfxSalto() { if (!sOK()) return; const at = auT(); tn(260, at, .14, .09, 'square', 620); }
function sfxAterriza() { if (!sOK()) return; const at = auT(); tn(110, at, .09, .2, 'sine', 60); nz(at, .05, { type: 'lowpass', f: 800, vol: .08 }); }
/* «¡Cuac!»: la voz de Ramiro (196 Hz, pulso) con un formante que sube y baja */
function sfxCuac(v = 1) { if (!sOK()) return; const ac = AU2.ac, at = auT(), o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(330, at); o.frequency.linearRampToValueAtTime(420, at + .05); o.frequency.exponentialRampToValueAtTime(220, at + .2);
  f.type = 'bandpass'; f.Q.value = 5; f.frequency.setValueAtTime(900, at); f.frequency.linearRampToValueAtTime(1500, at + .06); f.frequency.exponentialRampToValueAtTime(700, at + .2);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.34 * v, at + .01); g.gain.exponentialRampToValueAtTime(.001, at + .22); o.connect(f); f.connect(g); g.connect(AU2.sfx); o.start(at); o.stop(at + .25); }
function sfxCae() { if (!sOK()) return; const at = auT(); tn(90, at, .35, .4, 'sine', 40); nz(at, .25, { type: 'lowpass', f: 900, vol: .18 }); }
function sfxAgarre() { if (!sOK()) return; const at = auT(); tn(500, at, .12, .12, 'sine', 300); nz(at, .1, { f: 1200, q: 3, vol: .06 }); }
function sfxEmbiste(tipo) { if (!sOK()) return; const at = auT(), b = tipo === 'g' ? .5 : tipo === 's' ? 1.5 : 1; tn(400 * b, at, .2, .08, 'triangle', 900 * b); nz(at, .2, { f: 1400 * b, f2: 3000 * b, q: 1, vol: .06 }); }
function sfxBrum() { if (!sOK()) return; const at = auT(); tn(70, at, .7, .6, 'sine', 30); nz(at, .6, { type: 'lowpass', f: 600, f2: 120, vol: .4 }); }
function sfxHielo(v = 1) { if (!sOK()) return; const at = auT(); nz(at, .5, { type: 'highpass', f: 3000, f2: 7000, vol: .1 * v }); for (let k = 0; k < 5; k++) tn(1800 + k * 360, at + k * .04, .25, .03 * v, 'sine'); for (let k = 0; k < 5; k++) nz(at + k * .06, .04, { f: 2500 + k * 500, q: 4, vol: .08 * v }); }
function sfxPfff() { if (!sOK()) return; const at = auT(); nz(at, .6, { f: 1100, f2: 500, q: .5, vol: .16, atk: .05 }); }
function sfxStrike() { if (!sOK()) return; const at = auT(); for (let k = 0; k < 9; k++) { nz(at + k * .035, .08, { f: 1500 + (k % 3) * 700, q: 6, vol: .12 }); tn(700 + k * 90, at + k * .035, .12, .04, 'triangle'); } }
function sfxNo() { if (!sOK()) return; const at = auT(); tn(140, at, .18, .12, 'square', 120); tn(147, at, .18, .1, 'square', 126); }
function sfxMoneda() { if (!sOK()) return; const at = auT(); tn(NF(83), at, .08, .18, 'square'); tn(NF(88), at + .08, .45, .18, 'square'); }
function sfxRound() { if (!sOK()) return; const at = auT(); [74, 78, 81, 86].forEach((n, i) => tn(NF(n), at + i * .07, .2, .1, 'square')); tn(NF(62), at, .5, .2, 'sawtooth', NF(62)); }
function sfxOleada() { if (!sOK()) return; const at = auT(); [[0, 74], [.12, 78], [.24, 81], [.36, 86], [.6, 85], [.72, 86]].forEach(([d, n]) => tn(NF(n), at + d, .25, .12, 'square')); }
function sfxTic(n) { if (!sOK()) return; const at = auT(); tn(n > 3 ? 880 : 660, at, .08, .1, 'square'); }
function sfxOver() { if (!sOK()) return; const at = auT(); [74, 72, 69, 65, 62].forEach((n, i) => tn(NF(n), at + i * .22, .35, .12, 'triangle')); }
/* ---------- la música: el tema de espías del primer año (mi menor, surf de 8 bits; original) ----------
   Cuatro modos con la misma progresión (Mim · Do · Lam · Si7): «paseo» (ligero, sin batería fuerte), «pelea» (más rápido, con batería
   y la guitarra doblada), «cuartel» (pulso grave y campanitas de radar) y «cafe» (lento, con escobillas). 16 semicorcheas por compás. */
const MUS = { vol: .55, modo: 'paseo', bajo: [40, 36, 45, 47], acordes: [[64, 67, 71], [60, 64, 67], [57, 60, 64], [59, 63, 66, 69]],
  /* el riff [semicorchea en dos compases, nota, largo]: sube por la escala con la sexta mayor y baja con la séptima menor */
  riff: [[0, 64, 2], [2, 67, 1], [3, 69, 1], [4, 71, 2], [6, 73, 2], [8, 74, 3], [11, 71, 1], [12, 69, 2], [14, 67, 2], [16, 64, 2], [18, 67, 2], [20, 66, 2], [22, 64, 1], [23, 62, 1], [24, 64, 8]],
  BPM: { paseo: 120, pelea: 152, cuartel: 96, cafe: 84, titulo: 108 } };
function musPaso(at, step, bus, modo) {
  const q = 60 / MUS.BPM[modo] / 4, bar = Math.floor(step / 16) % 4, s = step % 16, pelea = modo === 'pelea';
  const B = MUS.bajo[bar];
  if (modo === 'pelea' || modo === 'paseo' || modo === 'titulo') {
    const kick = s === 0 || s === 8 || (pelea && (s === 6 || s === 14)), snare = s === 4 || s === 12, hat = pelea ? s % 2 === 0 : s % 4 === 2;
    if (kick) tn(140, at, .12, pelea ? .32 : .2, 'sine', 45, bus);
    if (snare) nz(at, .14, { f: 1900, q: .7, vol: pelea ? .2 : .1 }, bus);
    if (hat) nz(at, .03, { type: 'highpass', f: 8000, vol: pelea ? .06 : .04 }, bus);
    /* bajo de surf: corcheas con la quinta */
    if (s % 2 === 0) tn(NF(B - 12 + (s % 8 === 6 ? 7 : 0)), at, q * 1.7, pelea ? .24 : .17, 'sawtooth', null, bus);
    /* la «guitarra»: el riff en pulso, con un eco suave (y doblado a la octava en la pelea) */
    const s2 = (bar % 2) * 16 + s;
    for (const [d, n, l] of MUS.riff) if (d === s2) { const v = pelea ? .11 : .08; tn(NF(n), at, l * q * .9, v, 'square', null, bus); tn(NF(n), at + q * 3, l * q * .7, v * .35, 'square', null, bus); if (pelea) tn(NF(n - 12), at, l * q * .9, .06, 'sawtooth', null, bus); }
    if (s === 0 || s === 10) for (const n of MUS.acordes[bar]) tn(NF(n - 12), at, q * 3, pelea ? .03 : .02, 'triangle', null, bus);
  } else if (modo === 'cuartel') {
    if (s % 4 === 0) tn(NF(B - 24), at, q * 3.5, .34, 'triangle', null, bus);
    if (s === 0) for (const n of MUS.acordes[bar]) tn(NF(n - 12), at, q * 15, .045, 'sawtooth', null, bus);
    if (s === 6 || s === 14) tn(NF(88 + (bar % 2) * 3), at, .25, .06, 'sine', null, bus);   // el sónar del cuartel
    if (s === 8 && bar % 2) nz(at, .3, { f: 600, q: 4, vol: .04 }, bus);
  } else if (modo === 'cafe') {
    if (s % 4 === 0) tn(NF(B - 12 + [0, 7, 12, 7][s / 4]), at, q * 3.5, .2, 'triangle', null, bus);
    if (s % 4 === 2) nz(at, .12, { type: 'highpass', f: 5000, vol: .03, atk: .04 }, bus);   // escobillas
    if (s === 0 || s === 6) for (const n of MUS.acordes[bar]) tn(NF(n + 7), at, q * 5, .022, 'sine', null, bus);
    const s2 = (bar % 2) * 16 + s; for (const [d, n, l] of MUS.riff) if (d === s2 && d % 4 === 0) tn(NF(n + 12), at, l * q * 1.4, .04, 'sine', null, bus);
  }
}
function musTick() {
  if (!sOK()) return; const ac = AU2.ac, modo = musModo(), q = 60 / MUS.BPM[modo || 'paseo'] / 4;
  AU2.mus.gain.setTargetAtTime(modo ? MUS.vol : 0, ac.currentTime, .2);
  if (AU2.nextT < ac.currentTime) AU2.nextT = ac.currentTime + .05;
  while (AU2.nextT < ac.currentTime + .2) { if (modo) musPaso(AU2.nextT, AU2.step, AU2.mus, modo); AU2.nextT += q; AU2.step++; }
}
/* ---------- el ambiente de cada zona: lechos de ruido filtrado (tráfico, río, mar, pájaros), en su propio bus ---------- */
const AMB = { node: null, kind: '' };
function ambTick(kind) {
  if (!sOK() || AMB.kind === kind) return; const ac = AU2.ac, at = ac.currentTime;
  if (AMB.node) { const old = AMB.node; old.g.gain.setTargetAtTime(0, at, .3); setTimeout(() => { try { old.src.stop(); } catch (e) { } }, 1500); AMB.node = null; }
  AMB.kind = kind; const P = { calle: ['lowpass', 500, .06], rio: ['bandpass', 900, .05], mar: ['lowpass', 700, .09], parque: ['highpass', 4000, .012], cuartel: ['lowpass', 180, .07], cafe: ['bandpass', 1200, .02] }[kind]; if (!P) return;
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
  src.buffer = AU2.noise; src.loop = true; f.type = P[0]; f.frequency.value = P[1]; g.gain.value = 0; g.gain.setTargetAtTime(P[2], at, .6);
  if (kind === 'mar') { lfo.frequency.value = .16; lg.gain.value = P[2] * .8; lfo.connect(lg); lg.connect(g.gain); lfo.start(); }
  src.connect(f); f.connect(g); g.connect(AU2.sfx); src.start(); AMB.node = { src, g };
}
/* pájaros del parque y de la ribera: trinos sueltos */
function sfxPajaro() { if (!sOK()) return; const at = auT(), f = 2400 + Math.random() * 1400; for (let k = 0; k < 3; k++) tn(f * (1 + k * .08), at + k * .07, .06, .025, 'sine', f * 1.3); }
/* la voz de los diálogos: un bleep por letra con la voz del personaje (ELENCO[id].voz) */
function sfxBleep(id, i = 0) { if (!sOK()) return; const v = (ELENCO[id] && ELENCO[id].voz) || { base: 300, onda: 'square' }, at = auT(), f = v.base * (1 + ((i * 7) % 5) * .04);
  tn(f, at, .05, .05, v.onda === 'pulse' ? 'square' : v.onda || 'square'); }
function sfxPuerta() { if (!sOK()) return; const at = auT(); tn(220, at, .12, .1, 'triangle', 160); nz(at + .05, .2, { type: 'lowpass', f: 900, vol: .1 }); tn(1320, at + .2, .4, .04, 'sine'); }
function sfxCoge() { if (!sOK()) return; const at = auT(); [76, 81, 88].forEach((n, i) => tn(NF(n), at + i * .06, .18, .08, 'square')); }
function sfxCaso() { if (!sOK()) return; const at = auT(); [[0, 64], [.12, 67], [.24, 71], [.36, 76], [.62, 74], [.74, 76]].forEach(([d, n]) => tn(NF(n), at + d, .3, .1, 'square')); tn(NF(40), at, 1, .2, 'sawtooth'); }
function sfxSello() { if (!sOK()) return; const at = auT(); tn(90, at, .15, .4, 'sine', 50); nz(at, .08, { type: 'lowpass', f: 1500, vol: .3 }); }
function sfxZambullida() { if (!sOK()) return; const at = auT(); nz(at, .5, { type: 'lowpass', f: 1500, f2: 300, vol: .3 }); for (let k = 0; k < 6; k++) tn(500 + k * 120, at + .15 + k * .07, .1, .04, 'sine', 900 + k * 100); }
function sfxMiga() { if (!sOK()) return; const at = auT(); tn(900, at, .15, .05, 'square', 1500); }
function sfxBoom() { if (!sOK()) return; const at = auT(); tn(90, at, .5, .5, 'sine', 35); nz(at, .5, { type: 'lowpass', f: 2000, f2: 200, vol: .4 }); }
/* ---------- medir el volumen: graba la música y una ráfaga de golpes sin tiempo real ---------- */
window.__renderAudio = async (seg = 20, conFx = true, modo = 'pelea') => {
  const sr = 44100, oac = new OfflineAudioContext(1, sr * seg, sr), saved = { ...AU2 };
  Object.assign(AU2, auGraph(oac), { on: true }); AU2.mus.gain.value = MUS.vol;
  const q = 60 / MUS.BPM[modo] / 4; for (let st = 0; st * q < seg - .3; st++) musPaso(.05 + st * q, st, AU2.mus, modo);
  const fx = [sfxGolpe, () => sfxGolpe(2), sfxPloc, () => sfxPloc(2), sfxSwing, sfxSalto, sfxCuac, sfxHielo, sfxPfff, sfxStrike, sfxEmbiste, sfxBrum, sfxChapoteo];
  let t = 1; while (conFx && t < seg - 1) { AU2.tOver = t; fx[Math.floor(t * 7) % fx.length](); t += .35 + (Math.floor(t * 13) % 3) * .2; }
  AU2.tOver = null;
  const buf = await oac.startRendering(); Object.assign(AU2, saved);
  const d = buf.getChannelData(0); let pk = 0; for (const v of d) pk = Math.max(pk, Math.abs(v));
  /* a WAV de 16 bits en base64, para medirlo fuera con ffmpeg (ebur128) */
  const n = d.length, ab = new ArrayBuffer(44 + n * 2), dv = new DataView(ab), w = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true);
  let bin = ''; const u8 = new Uint8Array(ab); for (let i = 0; i < u8.length; i += 32768) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
  return { peak: pk, wav: btoa(bin) };
};
/* ---------- prueba de todos los efectos (sin errores) ---------- */
window.__audioTest = () => { auInit2(); const err = [];
  const casos = [[sfxSwing, 1], [sfxSwing, 2], [sfxGolpe, 1], [sfxGolpe, 2], [sfxPloc, .4], [sfxPloc, 1], [sfxPloc, 2], [sfxChapoteo], [sfxSalto], [sfxAterriza], [sfxCuac], [sfxCae], [sfxAgarre],
    [sfxEmbiste, 's'], [sfxEmbiste, 'n'], [sfxEmbiste, 'g'], [sfxBrum], [sfxHielo], [sfxHielo, .5], [sfxPfff], [sfxStrike], [sfxNo], [sfxMoneda], [sfxRound], [sfxOleada], [sfxTic, 5], [sfxTic, 2], [sfxOver], [sfxPajaro], [sfxBleep, 'rosa'], [sfxBleep, 'ramiro'], [sfxPuerta], [sfxCoge], [sfxCaso], [sfxSello], [sfxZambullida], [sfxMiga], [sfxBoom]];
  for (const [f, a] of casos) try { a === undefined ? f() : f(a); } catch (e) { err.push(f.name + '(' + a + '): ' + e.message); }
  try { for (const m of Object.keys(MUS.BPM)) for (let s = 0; s < 64; s++) musPaso(AU2.ac.currentTime + s * .01, s, AU2.mus, m); } catch (e) { err.push('musPaso: ' + e.message); }
  return { n: casos.length + 1, err }; };
