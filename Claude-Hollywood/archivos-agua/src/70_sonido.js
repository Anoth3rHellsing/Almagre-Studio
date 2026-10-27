/* =====================================================================
   ARCHIVOS DE A.G.U.A. · EL SONIDO (todo sintetizado, en tiempo real; el núcleo es el del arcade de «Agua pasada»)
   Un juego no puede programar su banda sonora de antemano como las películas: cada golpe suena cuando ocurre.
   Cadena: efectos y música → ganancia → compresor firme (−22 dB, 8:1) → recuperación → limitador suave (WaveShaper recto hasta 0,8 y tanh hasta 0,99) → salida.
   La música está en 72_musica.js: una canción por zona y, en las peleas, el tema de Ramiro en versión extendida.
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
  /* las ondas de pulso de la guitarra surf (12,5 % y 25 %): como en «Licencia para graznar» */
  const pulso = d => { const N = 40, re = new Float32Array(N), im = new Float32Array(N); for (let n = 1; n < N; n++) re[n] = 2 / (n * PI) * Math.sin(n * PI * d); return ac.createPeriodicWave(re, im); };
  sfx.gain.value = .9 * volK(VOL.sfx);
  return { ac, sfx, mus, noise: nb, master, p12: pulso(.125), p25: pulso(.25) };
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
/* ---------- el ambiente de cada zona: lechos de ruido filtrado (tráfico, río, mar, pájaros), en su propio bus ---------- */
const AMB = { node: null, kind: '' };
function ambTick(kind) {
  if (!sOK() || AMB.kind === kind) return; const ac = AU2.ac, at = ac.currentTime;
  if (AMB.node) { const old = AMB.node; old.g.gain.setTargetAtTime(0, at, .3); setTimeout(() => { try { old.src.stop(); } catch (e) { } }, 1500); AMB.node = null; }
  AMB.kind = kind; const P = { calle: ['lowpass', 500, .06], rio: ['bandpass', 900, .05], mar: ['lowpass', 700, .09], parque: ['highpass', 4000, .012], cuartel: ['lowpass', 180, .07], cafe: ['bandpass', 1200, .02], teatro: ['lowpass', 380, .025], cocina: ['bandpass', 3200, .018], casa: ['lowpass', 220, .02], mansion: ['bandpass', 420, .045] }[kind]; if (!P) return;
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
  src.buffer = AU2.noise; src.loop = true; f.type = P[0]; f.frequency.value = P[1]; g.gain.value = 0; g.gain.setTargetAtTime(P[2], at, .6);
  if (kind === 'mar') { lfo.frequency.value = .16; lg.gain.value = P[2] * .8; lfo.connect(lg); lg.connect(g.gain); lfo.start(); }
  src.connect(f); f.connect(g); g.connect(AU2.sfx); src.start(); AMB.node = { src, g };
}
/* pájaros del parque y de la ribera: trinos sueltos */
function sfxPajaro() { if (!sOK()) return; const at = auT(), f = 2400 + Math.random() * 1400; for (let k = 0; k < 3; k++) tn(f * (1 + k * .08), at + k * .07, .06, .025, 'sine', f * 1.3); }
/* la voz de los diálogos: un bleep por letra con la voz del personaje (ELENCO[id].voz) */
function sfxBleep(id, i = 0) { if (!sOK()) return; const v = (ELENCO[id] && ELENCO[id].voz) || (JEFES[id] && JEFES[id].voz) || { base: 300, onda: 'square' }, at = auT(), f = v.base * (1 + ((i * 7) % 5) * .04);
  tn(f, at, .05, .05, v.onda === 'pulse' ? 'square' : v.onda || 'square'); }
function sfxPuerta() { if (!sOK()) return; const at = auT(); tn(220, at, .12, .1, 'triangle', 160); nz(at + .05, .2, { type: 'lowpass', f: 900, vol: .1 }); tn(1320, at + .2, .4, .04, 'sine'); }
function sfxCoge() { if (!sOK()) return; const at = auT(); [76, 81, 88].forEach((n, i) => tn(NF(n), at + i * .06, .18, .08, 'square')); }
function sfxCaso() { if (!sOK()) return; const at = auT(); [[0, 64], [.12, 67], [.24, 71], [.36, 76], [.62, 74], [.74, 76]].forEach(([d, n]) => tn(NF(n), at + d, .3, .1, 'square')); tn(NF(40), at, 1, .2, 'sawtooth'); }
function sfxSello() { if (!sOK()) return; const at = auT(); tn(90, at, .15, .4, 'sine', 50); nz(at, .08, { type: 'lowpass', f: 1500, vol: .3 }); }
function sfxZambullida() { if (!sOK()) return; const at = auT(); nz(at, .5, { type: 'lowpass', f: 1500, f2: 300, vol: .3 }); for (let k = 0; k < 6; k++) tn(500 + k * 120, at + .15 + k * .07, .1, .04, 'sine', 900 + k * 100); }
/* el chorro dispara (un «pfiu» de agua) y el nubarrón descarga (un chaparrón corto) */
function sfxChorro() { if (!sOK()) return; const at = auT(); tn(700, at, .16, .08, 'sine', 1500); nz(at, .18, { f: 2400, f2: 1200, q: 1.5, vol: .08 }); }
function sfxLluvia() { if (!sOK()) return; const at = auT(); nz(at, 1.3, { type: 'highpass', f: 3000, vol: .07, atk: .15 }); for (let k = 0; k < 10; k++) tn(1800 + hsh(k, 4) * 1600, at + k * .12, .04, .02, 'sine', 900); }
/* ---------- los de las cinemáticas y los jefes ---------- */
function sfxToc() { if (!sOK()) return; const at = auT(); tn(1200, at, .06, .2, 'triangle', 900); tn(2400, at, .04, .08, 'sine'); nz(at, .03, { f: 3000, q: 4, vol: .15 }); }
function sfxPuff() { if (!sOK()) return; const at = auT(); nz(at, .5, { type: 'lowpass', f: 1600, f2: 300, vol: .22, atk: .02 }); tn(300, at, .2, .08, 'sine', 120); }
/* el acorde de espías (mi menor con séptima mayor y novena) en trémolo, de «Licencia para graznar» */
function sfxEspia(dur = 1.6) { if (!sOK()) return; const at = auT(); for (let k = 0; k < dur * 10; k++) for (const n of [64, 67, 71, 75, 78]) tn(NF(n), at + k / 10, .08, .035 * (1 - k / (dur * 10)), 'square'); tn(NF(40), at, dur, .25, 'triangle'); }
/* la presentación de un jefe: órgano grave, golpe y subida */
function sfxJefe() { if (!sOK()) return; const at = auT(); for (const n of [40, 47, 52, 55, 58]) tn(NF(n), at, 2.2, .06, 'sawtooth'); tn(70, at, 1.4, .5, 'sine', 30); nz(at, 1.4, { type: 'lowpass', f: 900, f2: 120, vol: .3 }); for (let k = 0; k < 8; k++) tn(NF(64 + k), at + .9 + k * .05, .1, .05, 'square'); }
function sfxPtui() { if (!sOK()) return; const at = auT(); nz(at, .12, { f: 1500, q: 2, vol: .2 }); tn(500, at, .25, .12, 'sine', 1400); }
function sfxSilbato() { if (!sOK()) return; const at = auT(), ac = AU2.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  o.type = 'sine'; o.frequency.value = 2800; l.frequency.value = 38; lg.gain.value = 260; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09, at + .02); g.gain.setValueAtTime(.09, at + .5); g.gain.linearRampToValueAtTime(0, at + .6);
  o.connect(g); g.connect(AU2.sfx); o.start(at); l.start(at); o.stop(at + .65); l.stop(at + .65); }
function sfxClonk(k = 1) { if (!sOK()) return; const at = auT(); for (const [f, v] of [[620, .12], [1490, .06], [2210, .04]]) tn(f * k, at, .35, v, 'sine'); nz(at, .04, { f: 2000, q: 3, vol: .12 }); }
function sfxVapor(dur = 1) { if (!sOK()) return; const at = auT(); nz(at, dur, { type: 'highpass', f: 2500, f2: 5000, vol: .16, atk: .05 }); tn(1800, at, .3, .04, 'sine', 2600); }
function sfxGlub() { if (!sOK()) return; const at = auT(); for (let k = 0; k < 4; k++) tn(300 + k * 90, at + k * .07, .1, .08, 'sine', 700 + k * 90); nz(at, .3, { type: 'lowpass', f: 900, vol: .15 }); }
function sfxRugido() { if (!sOK()) return; const at = auT(); tn(110, at, .9, .3, 'sawtooth', 70); nz(at, .9, { type: 'lowpass', f: 700, f2: 200, vol: .25 }); for (let k = 0; k < 10; k++) tn(260 + (k % 3) * 60, at + .3 + k * .06, .05, .05, 'sine', 500); }
function sfxCaida() { if (!sOK()) return; const at = auT(); tn(1200, at, .8, .06, 'square', 150); tn(90, at + .8, .4, .4, 'sine', 40); nz(at + .8, .3, { type: 'lowpass', f: 1200, vol: .25 }); }
/* el respingo de un vecino al ver a Ramiro de agente */
function sfxSorpresa() { if (!sOK()) return; const at = auT(); tn(NF(79), at, .09, .1, 'square'); tn(NF(86), at + .08, .2, .1, 'square'); nz(at, .15, { f: 2000, f2: 4000, q: 1, vol: .05 }); }
function sfxMiga() { if (!sOK()) return; const at = auT(); tn(900, at, .15, .05, 'square', 1500); }
function sfxBoom() { if (!sOK()) return; const at = auT(); tn(90, at, .5, .5, 'sine', 35); nz(at, .5, { type: 'lowpass', f: 2000, f2: 200, vol: .4 }); }
/* ---------- medir el volumen: graba la música y una ráfaga de golpes sin tiempo real ---------- */
window.__renderAudio = async (seg = 20, conFx = true, modo = 'pelea') => {
  const sr = 44100, oac = new OfflineAudioContext(1, sr * seg, sr), saved = { ...AU2 }; AU2.grabando = true;   // el bucle de la música en vivo no debe escribir en la grabación
  Object.assign(AU2, auGraph(oac), { on: true }); const C = CANC[modo]; AU2.mus.gain.value = MUS.vol * C.g; AU2.sfx.gain.value = .9;
  const q = cancQ(C); for (let st = 0; st * q < seg - .3; st++) cancPaso(C, .05 + st * q, st);
  const fx = [sfxGolpe, () => sfxGolpe(2), sfxPloc, () => sfxPloc(2), sfxSwing, sfxSalto, sfxCuac, sfxHielo, sfxPfff, sfxStrike, sfxEmbiste, sfxBrum, sfxChapoteo];
  let t = 1; while (conFx && t < seg - 1) { AU2.tOver = t; fx[Math.floor(t * 7) % fx.length](); t += .35 + (Math.floor(t * 13) % 3) * .2; }
  AU2.tOver = null;
  const buf = await oac.startRendering(); Object.assign(AU2, saved, { grabando: false });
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
    [sfxEmbiste, 's'], [sfxEmbiste, 'n'], [sfxEmbiste, 'g'], [sfxBrum], [sfxHielo], [sfxHielo, .5], [sfxPfff], [sfxStrike], [sfxNo], [sfxMoneda], [sfxRound], [sfxOleada], [sfxTic, 5], [sfxTic, 2], [sfxOver], [sfxPajaro], [sfxBleep, 'rosa'], [sfxBleep, 'ramiro'], [sfxPuerta], [sfxCoge], [sfxCaso], [sfxSello], [sfxZambullida], [sfxMiga], [sfxBoom], [sfxSorpresa], [sfxChorro], [sfxLluvia], [sfxToc], [sfxPuff], [sfxEspia], [sfxJefe], [sfxPtui], [sfxSilbato], [sfxClonk], [sfxVapor], [sfxGlub], [sfxRugido], [sfxCaida], [sfxTrueno], [sfxEstatica]];
  casos.push([sfxTelefono], [sfxPagina], [sfxFedora], [sfxParaguas], [sfxPlic], [sfxBleep, 'pituca'], [sfxBleep, 'regadera'], [sfxBleep, 'tragedia'], [sfxBleep, 'olla']);   // los de este año nuevo
  for (const [f, a] of casos) try { a === undefined ? f() : f(a); } catch (e) { err.push(f.name + '(' + a + '): ' + e.message); }
  /* cada canción entera, compás a compás (sin que suene: en un contexto que no se escucha) */
  const oac = new OfflineAudioContext(1, 4410, 44100), saved = { ...AU2 }; Object.assign(AU2, auGraph(oac), { on: true });
  for (const [id, C] of Object.entries(CANC)) try { for (let st = 0; st < C.len * C.bar; st++) cancPaso(C, .01, st); } catch (e) { err.push('canción ' + id + ': ' + e.message); }
  Object.assign(AU2, saved);
  return { n: casos.length + Object.keys(CANC).length, err }; };
/* el teléfono rojo del cuartel (dos timbrazos de campanilla) y la hoja del calendario que se arranca */
function sfxTelefono() { if (!sOK()) return; const at = auT(); for (let r = 0; r < 2; r++) for (let k = 0; k < 14; k++) { const a = at + r * .9 + k * .035; tn(k % 2 ? 1420 : 1180, a, .03, .05, 'square'); } }
function sfxPagina() { if (!sOK()) return; const at = auT(); nz(at, .22, { type: 'bandpass', f: 2600, q: .8, vol: .16, atk: .02 }); nz(at + .12, .1, { type: 'highpass', f: 4200, vol: .07 }); }
/* el bumerán de la fedora (un silbido que sube y baja), el paraguas que se abre y lo que rebota en él */
function sfxFedora() { if (!sOK()) return; const at = auT(); tn(900, at, .5, .03, 'sine', 1700); tn(1700, at + .5, .5, .03, 'sine', 900); nz(at, 1, { type: 'bandpass', f: 1800, q: 3, vol: .03 }); }
function sfxParaguas() { if (!sOK()) return; const at = auT(); nz(at, .14, { type: 'bandpass', f: 900, q: 1.2, vol: .14 }); tn(300, at, .06, .05, 'triangle', 160); }
function sfxPlic() { if (!sOK()) return; const at = auT(); tn(1900, at, .05, .07, 'sine', 900); nz(at, .04, { type: 'highpass', f: 5000, vol: .05 }); }
