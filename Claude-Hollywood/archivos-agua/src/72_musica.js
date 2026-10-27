/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LA MÚSICA (todo sintetizado y en tiempo real, en el bus de la música)
   Una canción por zona y, en cuanto aparecen gotas, el tema de Ramiro de «Licencia para graznar» (guitarra surf en mi menor)
   en VERSIÓN EXTENDIDA: intro de espías, el riff, el riff doblado con acordes, una parte B nueva, un puente con redoble que sube,
   el riff un tono más arriba y un final con paradas; al repetir vuelve al riff (la intro no se repite).
     · portada: el tema en caja de música      · cuartel: pulso grave y sónar      · créditos: el tema a su tempo de siempre
     · plaza: vals con acordeón (3/4)           · calle: swing con contrabajo        · parque: arpa y flauta
     · ribera: giga con silbato (6/8)           · playa: surf en la mayor            · invernadero: celesta y colchón
     · Molienda: bossa nova
   Cada canción: bpm (pulso), div (pasos por pulso), bar (pasos por compás), len (compases), vuelta (a qué compás vuelve al repetir),
   g (su volumen, igualado en LUFS) y paso(at, s, c, q): s el paso dentro del compás, c el compás, q lo que dura un paso.
   Al cambiar de canción empieza por su primer compás. Volumen de música y efectos: VOL (0…10, en la pausa; se guarda aparte).
   ===================================================================== */
const VOL = { mus: 8, sfx: 8 };   // 8 = la mezcla medida; cada punto son 2 dB; 0 = silencio
const volK = n => n <= 0 ? 0 : Math.pow(10, (n - 8) * 2 / 20);
const VOLKEY = 'archivos-agua-volumen';
try { const v = JSON.parse(localStorage.getItem(VOLKEY) || 'null'); if (v) { VOL.mus = clamp(v.mus | 0, 0, 10); VOL.sfx = clamp(v.sfx | 0, 0, 10); } } catch (e) { }
function volCambia(k, d) {
  VOL[k] = clamp(VOL[k] + d, 0, 10); try { localStorage.setItem(VOLKEY, JSON.stringify(VOL)); } catch (e) { }
  if (sOK()) { AU2.sfx.gain.setTargetAtTime(.9 * volK(VOL.sfx), AU2.ac.currentTime, .03); if (k === 'sfx') sfxGolpe(1); }
}
const MUS = { vol: .55 };
/* ---------- instrumentos ---------- */
function mNota(n, at, dur, vol, type = 'square', o = {}) {
  const ac = AU2.ac, os = ac.createOscillator(), g = ac.createGain(), a = o.atk ?? .005;
  if (type === 'p12' || type === 'p25') os.setPeriodicWave(AU2[type]); else os.type = type;
  os.frequency.setValueAtTime(NF(n), at); if (o.det) os.detune.setValueAtTime(o.det, at);
  if (o.glide) os.frequency.exponentialRampToValueAtTime(NF(n + o.glide), at + dur);
  if (o.vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.vib[0]; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(o.vib[1], at + Math.min(dur, .4)); l.connect(lg); lg.connect(os.detune); l.start(at); l.stop(at + dur + .05); }
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + a);
  if (o.pluck) g.gain.exponentialRampToValueAtTime(.0004, at + Math.max(dur, a + .01));
  else { const r = o.rel ?? Math.min(.06, dur * .3); g.gain.setValueAtTime(vol, at + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(0, at + Math.max(dur, a + .01)); }
  os.connect(g); g.connect(AU2.mus); os.start(at); os.stop(at + dur + .06);
}
const mBajo = (n, at, dur, v = 1) => { mNota(n, at, dur, .22 * v, 'triangle', { pluck: true }); mNota(n, at, dur * .8, .05 * v, 'sawtooth', { pluck: true }); };
/* la guitarra surf: púa en semicorcheas (trémolo) en las notas largas y el «muelle» de la reverb (dos ecos cortos) */
function mSurf(n, at, dur, v, q) {
  if (dur <= q * 2.5) mNota(n, at, dur * .92, .13 * v, 'p12', { rel: .03 });
  else for (let k = 0; k * q < dur - .01; k++) mNota(n, at + k * q, Math.min(q * .9, dur - k * q), .13 * v * (k ? .72 : 1), 'p12', { rel: .02 });
  for (const [dt, g] of [[.09, .25], [.18, .12]]) mNota(n, at + dt, Math.min(.12, dur), .13 * v * g, 'p12');
}
function mCajita(n, at, v = 1, dur = 1.6) { tn(NF(n), at, dur, .1 * v, 'sine', null, AU2.mus); tn(NF(n) * 4.01, at, .3, .016 * v, 'sine', null, AU2.mus); }   // caja de música, celesta
function mPad(ns, at, dur, v = 1, type = 'triangle') { for (const n of ns) for (const d of [-7, 7]) mNota(n, at, dur, .012 * v, type, { det: d, atk: Math.min(.5, dur * .3), rel: dur * .3 }); }
function mFlauta(n, at, dur, v = 1) { mNota(n, at, dur, .075 * v, 'sine', { atk: .05, vib: [5, 14], rel: .08 }); mNota(n + 12, at, dur, .008 * v, 'sine', { atk: .05 }); nz(at, .09, { f: NF(n) * 2, q: 3, vol: .025 * v }, AU2.mus); }
function mSilbato(n, at, dur, v = 1) { mNota(n, at, dur, .06 * v, 'triangle', { atk: .02, vib: [6, 16], rel: .04 }); nz(at, .05, { f: NF(n) * 2, q: 4, vol: .02 * v }, AU2.mus); }
function mAcordeon(n, at, dur, v = 1) { for (const d of [-9, 9]) mNota(n, at, dur, .04 * v, 'p25', { det: d, atk: .03, vib: [5.5, 5], rel: .05 }); mNota(n - 12, at, dur, .02 * v, 'p25', { atk: .03, rel: .05 }); }
function mTrompeta(n, at, dur, v = 1) { mNota(n, at, dur, .05 * v, 'p25', { atk: .025, vib: [5, 10], rel: .04 }); mNota(n, at, dur, .05 * v, 'triangle', { atk: .02, rel: .04 }); }
function mVibra(n, at, dur, v = 1) { tn(NF(n), at, dur, .06 * v, 'sine', null, AU2.mus); tn(NF(n) * 4, at, .25, .01 * v, 'sine', null, AU2.mus); }
const mPulsa = (ns, at, dur, v = 1, type = 'triangle') => ns.forEach((n, i) => mNota(n, at + i * .012, dur, .035 * v, type, { pluck: true }));   // acorde punteado
/* batería */
const mBombo = (at, v = 1) => tn(140, at, .13, .3 * v, 'sine', 45, AU2.mus);
const mCaja = (at, v = 1) => { nz(at, .13, { f: 1900, q: .7, vol: .15 * v }, AU2.mus); tn(210, at, .06, .05 * v, 'triangle', 140, AU2.mus); };
const mHat = (at, v = 1) => nz(at, .03, { type: 'highpass', f: 8000, vol: .05 * v }, AU2.mus);
const mPand = (at, v = 1) => nz(at, .07, { f: 8000, q: 2, vol: .045 * v }, AU2.mus);   // pandereta
const mEscob = (at, v = 1) => nz(at, .14, { type: 'highpass', f: 5000, vol: .03 * v, atk: .04 }, AU2.mus);   // escobillas
const mAro = (at, v = 1) => { nz(at, .03, { f: 2400, q: 5, vol: .1 * v }, AU2.mus); tn(1700, at, .03, .02 * v, 'triangle', null, AU2.mus); };   // golpe de aro (bossa)
const mRide = (at, v = 1) => nz(at, .32, { f: 7200, q: 1.4, vol: .035 * v }, AU2.mus);
const mPlato = (at, v = 1) => nz(at, 1.1, { type: 'highpass', f: 5000, vol: .07 * v }, AU2.mus);
const mTom = (n, at, v = 1) => tn(NF(n), at, .2, .22 * v, 'sine', NF(n - 7), AU2.mus);
const mBodhran = (at, v = 1) => { tn(95, at, .2, .24 * v, 'sine', 55, AU2.mus); nz(at, .05, { type: 'lowpass', f: 700, vol: .06 * v }, AU2.mus); };
/* busca en una tabla [[posición, nota, largo], …] las notas que empiezan en p */
const notasEn = (tab, p) => tab ? tab.filter(e => e[0] === p) : [];
/* ---------- el tema de Ramiro (de «Licencia para graznar»): en corcheas, cuatro compases (Mim · Mim · Re · Do) ---------- */
const RT = {
  riff: [[0, 64, 1], [1, 67, 1], [2, 69, 1], [3, 71, 2], [5, 73, 1], [6, 71, 1], [7, 69, 1], [8, 67, 2], [10, 64, 1], [11, 66, 1], [12, 67, 3], [15, 71, 1],
    [16, 76, 2], [18, 74, 1], [19, 71, 1], [20, 69, 2], [22, 67, 1], [23, 69, 1], [24, 71, 4], [28, 64, 4]],
  bajo: [40, 40, 47, 40, 50, 40, 43, 45], acordes: [[52, 55, 59], [52, 55, 59], [50, 54, 57], [48, 52, 55]],
  /* la parte B, nueva para la pelea: Lam · Do · Re · Si7; la guitarra pregunta y se contesta */
  riffB: [[0, 72, 2], [2, 71, 1], [3, 69, 1], [4, 67, 2], [6, 69, 2], [8, 72, 2], [10, 76, 2], [12, 74, 2], [14, 72, 1], [15, 71, 1], [16, 74, 3], [19, 72, 1], [20, 71, 2], [22, 69, 2], [24, 71, 2], [26, 75, 2], [28, 78, 4]],
  bajoB: [45, 48, 50, 47], acordesB: [[57, 60, 64], [60, 64, 67], [62, 66, 69], [59, 63, 66, 69]],
  /* el puente: sube por cromatismos hasta el fa, que lleva al riff en fa sostenido menor */
  sube: [64, 67, 69, 71, 72, 74, 76, 77],
};
const ESPIA = [52, 55, 59, 63, 66];   // el acorde de espías: mi menor con séptima mayor y novena
/* las partes de la versión extendida: [desde el compás, nombre] (24 compases; al repetir, vuelve al 2) */
const PELEA_FORMA = [[0, 'intro'], [2, 'A'], [10, 'B'], [14, 'P'], [18, 'A2'], [22, 'coda']];
function cPelea(at, s, c, q) {
  let sec = 'intro', c0 = 0; for (const [k, n] of PELEA_FORMA) if (c >= k) { sec = n; c0 = k; }
  const b = c - c0, b4 = b % 4, e = s / 2, ocho = s % 2 === 0, x = q * 2, up = sec === 'A2' ? 2 : 0, doblada = sec === 'A' && b >= 4 || sec === 'A2';
  /* batería */
  if (sec === 'A' || sec === 'A2' || sec === 'B') {
    if (s === 0 || s === 8 || (doblada || sec === 'B') && s === 10) mBombo(at);
    if (s === 4 || s === 12) mCaja(at);
    if (ocho) mHat(at, s % 4 ? .6 : 1); if (s % 4 === 2) mPand(at);
    if (b4 === 3 && s >= 12) mCaja(at, .45 + (s - 12) * .12);   // redoble al final de cada frase
    if (b === 0 && s === 0) mPlato(at);
  } else if (sec === 'intro') {
    if (b === 0 && s === 0) { mBombo(at); mPlato(at, .8); }
    if (b === 1 && s >= 8) mCaja(at, .35 + (s - 8) * .08);
  } else if (sec === 'P') {
    if (b < 2) { if (s === 0 || s === 8) mBombo(at, .9); if (s === 12) mAro(at, .8); mHat(at, s % 4 === 0 ? .7 : .35); }
    else { if (s % 4 === 0) mBombo(at); if (b === 3 || ocho) mCaja(at, .3 + (b - 2) * .25 + s / 50); }
  } else {   // coda: paradas
    if (b === 0 && (s === 0 || s === 3 || s === 6)) { mBombo(at); mPlato(at, .6); }
    if (b === 1) { if (s === 0) { mBombo(at); mPlato(at); } if (s >= 8) mTom(52 - (s - 8), at); }
  }
  /* bajo */
  if (ocho && (sec === 'A' || sec === 'A2')) mBajo(RT.bajo[e] + up + (b4 === 2 ? -2 : b4 === 3 ? -4 : 0), at, x * .85);
  if (ocho && sec === 'B') mBajo(RT.bajoB[b4] + [0, 0, 7, 0, 12, 7, 5, 7][e], at, x * .85);
  if (ocho && (sec === 'intro' && b === 1 || sec === 'P')) mBajo(40 + (sec === 'P' && b >= 2 && e % 2 ? 12 : 0), at, x * .8);
  if (sec === 'coda' && (b === 0 && (s === 0 || s === 3 || s === 6) || b === 1 && s === 0)) mBajo(40, at, b ? x * 3 : x * 1.4, 1.1);
  /* acordes: golpes a contratiempo en el riff doblado; colchón en la B; el acorde de espías en trémolo en la intro y el puente */
  if (doblada && (s === 4 || s === 12)) for (const n of RT.acordes[b4]) mNota(n + 12 + up, at, q * 1.6, .03, 'p25', { rel: .03 });
  if (sec === 'B') { if (s === 0) mPad(RT.acordesB[b4], at, q * 16, 1.6, 'sawtooth'); if (s === 4 || s === 12) for (const n of RT.acordesB[b4]) mNota(n, at, q * 1.6, .028, 'p25', { rel: .03 }); }
  if (sec === 'intro' || sec === 'P' && b < 2) { if (ocho) for (const n of ESPIA.slice(1)) mNota(n + 12, at, q * .7, .02, 'p12'); if (s === 0) mPad(ESPIA, at, q * 16, 1.4, 'sawtooth'); }
  /* la guitarra */
  if (ocho && (sec === 'A' || sec === 'A2' || sec === 'B')) for (const [, n, d] of notasEn(sec === 'B' ? RT.riffB : RT.riff, b4 * 8 + e)) {
    mSurf(n + up, at, d * x, 1, q); if (doblada) mNota(n + 12 + up, at, d * x * .9, .032, 'p25'); }
  if (sec === 'P' && b >= 2 && s % 4 === 0) mSurf(RT.sube[(b - 2) * 4 + s / 4], at, q * 4, .9, q);
  if (sec === 'coda') { if (b === 0 && (s === 0 || s === 3)) mSurf(71, at, x * 1.2, 1, q); if (b === 0 && s === 6) mSurf(64, at, x * 4, 1, q); if (b === 1 && s === 0) mSurf(76, at, x * 4, 1.05, q); }
}
/* la portada: el tema en caja de música, sobre un colchón; la segunda vuelta, una octava más arriba y con platillo suave */
function cTitulo(at, s, c, q) {
  const b4 = c % 4, ch = RT.acordes[b4];
  if (s === 0) { mPad(ch.map(n => n + 12), at, q * 16, 1.3); mBajo(ch[0] - 12, at, q * 6, .8); }
  if (s === 8) mBajo(ch[0] - 5, at, q * 6, .6);
  if (c >= 4 && s % 4 === 2) mHat(at, .35);
  if (s % 2 === 0) for (const [, n] of notasEn(RT.riff, b4 * 8 + s / 2)) { mCajita(n + 12 + (c >= 4 ? 12 : 0), at, .9); if (c >= 4) mCajita(n + 12, at, .4); }
}
/* el cuartel: pulso grave, colchón en diente de sierra y el sónar (Mim · Do · Lam · Si7) */
const CUARTEL_M = { bajo: [40, 36, 45, 47], acordes: [[64, 67, 71], [60, 64, 67], [57, 60, 64], [59, 63, 66, 69]] };
function cCuartel(at, s, c, q) {
  const b = c % 4, B = CUARTEL_M.bajo[b];
  if (s % 4 === 0) tn(NF(B - 24), at, q * 3.5, .34, 'triangle', null, AU2.mus);
  if (s === 0) for (const n of CUARTEL_M.acordes[b]) tn(NF(n - 12), at, q * 15, .045, 'sawtooth', null, AU2.mus);
  if (s === 6 || s === 14) tn(NF(88 + (b % 2) * 3), at, .25, .06, 'sine', null, AU2.mus);
  if (s === 8 && b % 2) nz(at, .3, { f: 600, q: 4, vol: .04 }, AU2.mus);
  if (c % 8 === 7 && s === 0) for (const n of ESPIA) mNota(n + 12, at, q * 14, .012, 'p12', { atk: .3, rel: .5 });
}
/* la plaza: vals en sol mayor (3/4, en corcheas), bajo y acordes «um-pa-pa» y la melodía al acordeón */
const VALS = {
  ch: [[59, 62, 67], [60, 64, 67], [60, 62, 66], [59, 62, 67], [59, 64, 67], [60, 64, 69], [60, 62, 66], [59, 62, 67], [60, 64, 67], [59, 62, 67], [60, 64, 69], [60, 62, 66], [59, 62, 67], [59, 64, 67], [60, 64, 69], [59, 62, 67]],
  bajo: [43, 48, 50, 43, 40, 45, 50, 43, 48, 43, 45, 50, 43, 40, 45, 43],
  mel: [[[0, 71, 2], [2, 74, 2], [4, 79, 2]], [[0, 76, 3], [3, 74, 1], [4, 72, 2]], [[0, 74, 2], [2, 72, 1], [3, 71, 1], [4, 69, 2]], [[0, 67, 4], [4, 71, 2]],
    [[0, 71, 2], [2, 74, 2], [4, 76, 2]], [[0, 72, 3], [3, 71, 1], [4, 69, 2]], [[0, 66, 2], [2, 69, 2], [4, 72, 2]], [[0, 71, 2], [2, 67, 4]],
    [[0, 76, 2], [2, 79, 2], [4, 76, 2]], [[0, 74, 3], [3, 71, 1], [4, 67, 2]], [[0, 72, 2], [2, 76, 2], [4, 72, 2]], [[0, 74, 4], [4, 78, 2]],
    [[0, 79, 2], [2, 78, 1], [3, 76, 1], [4, 74, 2]], [[0, 76, 2], [2, 74, 1], [3, 72, 1], [4, 71, 2]], [[0, 69, 2], [2, 72, 2], [4, 66, 2]], [[0, 67, 6]]],
};
function cPlaza(at, s, c, q) {
  const k = c % 16;
  if (s === 0) { mBajo(VALS.bajo[k], at, q * 2); mBombo(at, .45); }
  if (s === 2 || s === 4) { for (const n of VALS.ch[k]) mNota(n, at, q * 1.1, .026, 'p25', { rel: .04 }); mHat(at, .35); }
  if (s === 5 && k % 4 === 3) mBajo(VALS.bajo[(k + 1) % 16] - 1, at, q, .5);
  for (const [, n, d] of notasEn(VALS.mel[k], s)) mAcordeon(n, at, d * q * .95);
}
/* la calle: swing en fa (corcheas de tresillo: tres pasos por pulso), contrabajo andando, platillo de ride y la trompeta con sordina */
const SWING = {
  ch: [[57, 64, 67], [60, 66, 69], [58, 65, 69], [58, 64, 69], [60, 67, 71], [60, 66, 71], [58, 65, 69], [57, 62, 65]], ch2: { 6: [58, 64, 69] },
  bajo: [[41, 45, 48, 49], [50, 54, 45, 44], [43, 46, 50, 47], [48, 52, 55, 46], [45, 48, 52, 51], [50, 54, 45, 44], [43, 46, 48, 42], [41, 45, 50, 40]],
  mel: [[[0, 72, 3], [3, 69, 2], [5, 72, 1], [6, 76, 5]], [[0, 74, 3], [3, 72, 2], [5, 69, 1], [6, 66, 5]], [[0, 70, 2], [2, 74, 1], [3, 77, 3], [6, 74, 2], [8, 70, 4]], [[0, 72, 3], [3, 70, 2], [5, 69, 1], [6, 67, 5]],
    [[0, 72, 2], [2, 76, 1], [3, 79, 5], [9, 76, 3]], [[0, 78, 3], [3, 74, 2], [5, 72, 1], [6, 69, 5]], [[0, 70, 2], [2, 69, 1], [3, 67, 3], [6, 64, 2], [8, 67, 4]], [[0, 65, 6], [8, 62, 1], [9, 65, 1], [10, 69, 2]]],
};
function cCalle(at, s, c, q) {
  const k = c % 8, beat = s % 3 === 0;
  if (beat) { mBajo(SWING.bajo[k][s / 3], at, q * 2.6, .95); mRide(at, s % 6 ? .8 : 1); }
  if (s === 5 || s === 11) mRide(at, .55);
  if (s === 3 || s === 9) nz(at, .04, { type: 'highpass', f: 6000, vol: .04 }, AU2.mus);   // el charles, con el pie
  if (s === 0 || s === (SWING.ch2[k] ? 6 : 5)) { const ch = s && SWING.ch2[k] ? SWING.ch2[k] : SWING.ch[k]; for (const n of ch) mVibra(n, at, q * 2.5, .6); }
  if (s === 8 && k % 2) mEscob(at, .8);
  for (const [, n, d] of notasEn(SWING.mel[k], s)) mTrompeta(n, at, d * q * .9);
}
/* el parque: arpa en corcheas, flauta y bajo suave (Re · Sol · Sim · La · Sol · Re · Mim · La); sin batería */
const PARQ = {
  ch: [[62, 66, 69], [59, 62, 67], [59, 62, 66], [57, 61, 64], [59, 62, 67], [62, 66, 69], [59, 64, 67], [57, 61, 64]], bajo: [50, 43, 47, 45, 43, 50, 40, 45],
  mel: [[[0, 78, 6], [6, 76, 2], [8, 74, 8]], [[0, 74, 4], [4, 76, 4], [8, 79, 8]], [[0, 78, 6], [6, 76, 2], [8, 74, 4], [12, 73, 4]], [[0, 76, 12]],
    [[0, 74, 6], [6, 76, 2], [8, 78, 8]], [[0, 81, 8], [8, 78, 8]], [[0, 79, 4], [4, 78, 4], [8, 76, 8]], [[0, 73, 8], [8, 76, 8]]],
};
function cParque(at, s, c, q) {
  const k = c % 8, ch = PARQ.ch[k];
  if (s === 0 || s === 8) mBajo(PARQ.bajo[k], at, q * 7, .8);
  if (s % 2 === 0) { const arp = [ch[0], ch[1], ch[2], ch[0] + 12, ch[1] + 12, ch[0] + 12, ch[2], ch[1]]; mNota(arp[s / 2], at, q * 6, .05, 'triangle', { pluck: true }); }
  if (c >= 8) for (const [, n, d] of notasEn(PARQ.mel[k], s)) mFlauta(n, at, d * q * .95);   // la primera vuelta, solo el arpa
}
/* la ribera: giga en la dórico (6/8: tres corcheas por pulso), guitarra rasgueada, bodhrán y silbato */
const RIB = {
  ch: [[57, 60, 64], [55, 59, 62], [57, 60, 64], [55, 59, 64], [57, 60, 65], [55, 59, 62], [57, 60, 64], [57, 60, 64]], bajo: [45, 43, 45, 40, 41, 43, 45, 45],
  mel: [[[0, 76, 2], [2, 72, 1], [3, 69, 2], [5, 72, 1]], [[0, 74, 2], [2, 71, 1], [3, 67, 3]], [[0, 69, 1], [1, 71, 1], [2, 72, 1], [3, 74, 1], [4, 76, 2]], [[0, 79, 3], [3, 76, 3]],
    [[0, 77, 2], [2, 76, 1], [3, 74, 2], [5, 72, 1]], [[0, 74, 2], [2, 72, 1], [3, 71, 3]], [[0, 69, 1], [1, 72, 1], [2, 76, 1], [3, 78, 2], [5, 76, 1]], [[0, 81, 3], [3, 69, 3]]],
};
function cRibera(at, s, c, q) {
  const k = c % 8, ch = RIB.ch[k];
  if (s === 0) { mBajo(RIB.bajo[k], at, q * 2.5); mBodhran(at); } if (s === 3) { mBajo(RIB.bajo[k] + 7, at, q * 2.5, .7); mBodhran(at, .6); } if (s === 5) mBodhran(at, .3);
  if (s % 3) mPulsa(ch, at, q * 1.6, s % 3 === 1 ? .7 : .5, 'sawtooth');
  if (c % 16 >= 8 || c >= 16) for (const [, n, d] of notasEn(RIB.mel[k], s)) mSilbato(n, at, d * q * .92);
  else if (c >= 4) for (const [, n, d] of notasEn(RIB.mel[k], s)) mSilbato(n - 12, at, d * q * .92, .8);   // la primera vez, una octava abajo
}
/* la playa: surf alegre en la mayor (La · La · Re · Mi · La · Fa#m · Re-Mi · La) */
const PLAYA_M = {
  bajo: [45, 45, 50, 40, 45, 42, 50, 45], b2: { 6: 52 }, ch: [[57, 61, 64], [57, 61, 64], [62, 66, 69], [56, 59, 64], [57, 61, 64], [57, 61, 66], [62, 66, 69], [57, 61, 64]],
  mel: [[[0, 69, 4], [4, 73, 4], [8, 76, 6], [14, 78, 2]], [[0, 76, 4], [4, 73, 4], [8, 69, 8]], [[0, 74, 4], [4, 78, 4], [8, 81, 6], [14, 78, 2]], [[0, 80, 8], [8, 76, 8]],
    [[0, 81, 4], [4, 80, 2], [6, 78, 2], [8, 76, 8]], [[0, 73, 4], [4, 76, 4], [8, 78, 8]], [[0, 74, 4], [4, 76, 4], [8, 80, 4], [12, 83, 4]], [[0, 81, 12]]],
};
function cPlaya(at, s, c, q) {
  const k = c % 8, r = s >= 8 && PLAYA_M.b2[k] ? PLAYA_M.b2[k] : PLAYA_M.bajo[k];
  if (s === 0 || s === 8) mBombo(at, .8); if (s === 4 || s === 12) mCaja(at, .7); if (s % 2 === 0) mHat(at, s % 4 ? .5 : .8); if (s % 4 === 2) mPand(at, .7);
  if (s % 2 === 0) mBajo(r + [0, 0, 7, 0, 12, 0, 7, 0][s / 2], at, q * 1.7, .85);
  if (s % 4 === 2) for (const n of PLAYA_M.ch[k]) mNota(n + 12, at, q * 1.2, .022, 'p25', { rel: .03 });
  for (const [, n, d] of notasEn(PLAYA_M.mel[k], s)) mSurf(n - 12, at, d * q, .85, q);
}
/* el invernadero: colchón, celesta y gotitas (do lidio); muy despacio */
const INV = { ch: [[60, 64, 67, 71], [62, 66, 69, 72], [64, 67, 71, 74], [62, 66, 69, 74]], bajo: [36, 36, 40, 38],
  mel: [[[0, 79, 4], [4, 76, 4], [8, 83, 8]], [[0, 81, 4], [4, 78, 4], [8, 86, 8]], [[0, 83, 4], [4, 79, 4], [8, 76, 8]], [[0, 78, 8], [8, 74, 8]]] };
function cReserva(at, s, c, q) {
  const k = c % 4, ch = INV.ch[k];
  if (s === 0) { mPad(ch, at, q * 16, 1.6, 'sine'); tn(NF(INV.bajo[k]), at, q * 14, .14, 'triangle', null, AU2.mus); }
  for (const [, n] of notasEn(INV.mel[k], s)) mCajita(n, at, .75, 2.4);
  if (s % 4 === 2 && hsh(c * 16 + s, 3) < .4) mCajita(ch[Math.floor(hsh(c, s) * 4)] + 24, at, .3, 1.2);
  if (s === 10 && c % 2) tn(1400, at, .08, .02, 'sine', 700, AU2.mus);   // una gota que cae del techo de cristal
}
/* Molienda: bossa nova (Rem9 · Sol13 · Do7M · Do7M · Mim7b5 · La7 · Rem9 · Sol7), guitarra de nailon, aro y vibráfono */
const BOSSA = {
  ch: [[53, 57, 60, 64], [53, 59, 64], [52, 55, 59, 62], [52, 55, 59, 62], [50, 55, 58, 62], [55, 61, 64, 67], [53, 57, 60, 64], [53, 59, 62, 65]], bajo: [50, 43, 48, 48, 52, 45, 50, 43],
  mel: [[[0, 76, 6], [6, 74, 2], [8, 72, 8]], [[0, 71, 6], [6, 72, 2], [8, 76, 8]], [[0, 74, 12], [12, 71, 4]], [[0, 72, 16]],
    [[0, 74, 6], [6, 72, 2], [8, 70, 8]], [[0, 73, 6], [6, 76, 2], [8, 79, 8]], [[0, 77, 8], [8, 76, 8]], [[0, 74, 8], [8, 71, 8]]],
  guit: [[0, 3, 6, 10, 12], [2, 6, 8, 12, 14]], aro: [[0, 6, 12], [4, 10]],
};
function cCafe(at, s, c, q) {
  const k = c % 8, B = BOSSA.bajo[k];
  if (s === 0) mBajo(B - 12, at, q * 5.5, .9); if (s === 6 || s === 8) mBajo(B - 5, at, q * (s === 6 ? 1.8 : 5.5), .7); if (s === 14) mBajo(B - 12, at, q * 1.8, .6);
  if (BOSSA.guit[c % 2].includes(s)) mPulsa(BOSSA.ch[k], at, q * 2.4, .8);
  if (BOSSA.aro[c % 2].includes(s)) mAro(at, .55);
  mHat(at, s % 2 ? .18 : .3);
  if (c >= 8) for (const [, n, d] of notasEn(BOSSA.mel[k], s)) mVibra(n, at, d * q * 1.2, .9);
}
/* los jefes: «LA PELEA GORDA» (mi menor, 168 BPM): ostinato de bajo que sube por cromatismos (mi · sol · la · si bemol · si),
   órgano a golpes sincopados y la guitarra en notas largas; en la segunda parte, el riff de Ramiro sobre ese bajo (y medio tono
   más arriba la segunda vez); y un respiro de tambores con el acorde de espías antes de volver. 20 compases. */
const JEFE_M = { bajo: [40, 40, 43, 40, 45, 40, 46, 47], mel: [[0, 76, 16], [16, 74, 8], [24, 71, 8], [32, 72, 16], [48, 71, 8], [56, 75, 8], [64, 76, 16], [80, 79, 8], [88, 78, 8], [96, 77, 8], [104, 76, 8], [112, 75, 8], [120, 71, 8]] };
function cJefe(at, s, c, q) {
  const parte = c < 8 ? 'A' : c < 16 ? 'B' : 'R', b = c % 4, x = q * 2, up = parte === 'B' && c >= 12 ? 1 : 0;
  if (parte !== 'R') {
    if (s === 0 || s === 6 || s === 8 || (c % 2 && s === 14)) mBombo(at, 1.05); if (s === 4 || s === 12) mCaja(at, 1.1); if (s % 2 === 0) mHat(at, s % 4 ? .5 : .9); else mHat(at, .3);
    if (s === 0 && c % 4 === 0) mPlato(at, .9);
    if (s % 2 === 0) mBajo(JEFE_M.bajo[s / 2] + up + (b === 3 && s >= 8 ? 2 : 0), at, x * .8, 1.1);
    if (s === 0 || s === 3 || s === 6) for (const n of [52, 59, 64]) mNota(n + up, at, q * 1.5, .032, 'square', { rel: .03 });
    if (parte === 'A') { for (const [p0, n, d] of JEFE_M.mel) if (p0 === c * 16 + s) mSurf(n, at, d * q, 1, q); }
    else if (s % 2 === 0) for (const [, n, d] of notasEn(RT.riff, (c % 4) * 8 + s / 2)) { mSurf(n + up, at, d * x, 1, q); mNota(n + 12 + up, at, d * x * .9, .03, 'p25'); }
  } else {
    if (s % 4 === 0) mTom(48 - (s / 4) * 3 - (c - 16) * 2, at, .9); if (c >= 18 && s % 2 === 0) mCaja(at, .3 + (c - 18) * .3 + s / 40); if (s === 0) mPad(ESPIA, at, q * 16, 1.6, 'sawtooth');
    if (s % 2 === 0) for (const n of ESPIA.slice(1)) mNota(n + 12, at, q * .7, .02, 'p12'); if (s % 4 === 0) mBajo(40, at, x * 1.6, 1);
  }
}
/* la Mansión Ulloa: «EL VALS DE LOS ULLOA» (re menor, 3/4): órgano en el primer tiempo, celesta en los otros dos y un theremin
   (seno con mucho vibrato) que canta el vals de la familia; las campanadas del reloj de la torre cada ocho compases */
const ULL = { ch: [[62, 65, 69], [62, 67, 70], [61, 64, 67], [62, 65, 69], [62, 65, 70], [62, 67, 70], [59, 64, 68], [61, 64, 69]], bajo: [38, 43, 45, 38, 46, 43, 40, 45],
  mel: [[[0, 74, 4], [4, 77, 2]], [[0, 79, 3], [3, 77, 1], [4, 74, 2]], [[0, 76, 6]], [[0, 74, 4], [4, 69, 2]], [[0, 77, 4], [4, 74, 2]], [[0, 79, 2], [2, 77, 2], [4, 74, 2]], [[0, 76, 3], [3, 74, 1], [4, 71, 2]], [[0, 73, 6]]] };
function cMansion(at, s, c, q) {
  const k = c % 8, ch = ULL.ch[k];
  if (s === 0) { for (const d of [0, 12]) mNota(ULL.bajo[k] + d, at, q * 5.5, d ? .02 : .05, 'p25', { atk: .03, rel: .2 }); }
  if (s === 2 || s === 4) for (const n of ch) mCajita(n + 12, at, .45, .9);
  if (c >= 4) for (const [, n, d] of notasEn(ULL.mel[k], s)) mNota(n, at, d * q * .98, .07, 'sine', { atk: .09, vib: [5.5, 28], rel: .12 });
  if (s === 0 && c % 8 === 7) for (let i = 0; i < 2; i++) tn(NF(62), at + i * q * 3, 1.8, .05, 'sine', null, AU2.mus);
}
/* el teatro: «OBERTURA DEL TEATRO PRINCIPAL», una marcha de music hall en do (tuba, metales a contratiempo, caja y la trompeta) */
const TEA = { bajo: [[36, 43], [43, 38], [36, 43], [41, 36], [36, 43], [43, 38], [41, 43], [36, 36]],
  ch: [[64, 67, 72], [62, 65, 71], [64, 67, 72], [65, 69, 72], [64, 67, 72], [62, 65, 71], [65, 69, 74], [64, 67, 72]],
  mel: [[[0, 72, 4], [4, 76, 4], [8, 79, 6], [14, 76, 2]], [[0, 77, 4], [4, 74, 4], [8, 71, 8]], [[0, 72, 2], [2, 74, 2], [4, 76, 4], [8, 79, 4], [12, 84, 4]], [[0, 81, 6], [6, 77, 2], [8, 72, 8]],
    [[0, 79, 4], [4, 76, 2], [6, 79, 2], [8, 84, 8]], [[0, 83, 4], [4, 79, 4], [8, 74, 8]], [[0, 77, 2], [2, 81, 2], [4, 84, 4], [8, 83, 4], [12, 79, 4]], [[0, 84, 8], [8, 72, 4]]] };
function cTeatro(at, s, c, q) {
  const k = c % 8;
  if (s === 0 || s === 8) mBajo(TEA.bajo[k][s / 8] - 12, at, q * 3.5, 1.1);
  if (s === 4 || s === 12) for (const n of TEA.ch[k]) mNota(n, at, q * 1.6, .028, 'p25', { rel: .04 });
  if (s === 4 || s === 12) mCaja(at, .5); if (s === 0) mBombo(at, .7); if (k === 7 && s >= 8 && s % 2 === 0) mCaja(at, .25 + s / 40);
  if (c >= 2) for (const [, n, d] of notasEn(TEA.mel[k], s)) mTrompeta(n, at, d * q * .9, .9);
  if (s === 0 && k === 0) mPlato(at, .5);
}
/* los interiores (el estudio de Teo, el 4.º B, el hotel): «LO-FI DE ANDAR POR CASA», piano eléctrico, bajo y escobillas, muy tranquilo */
const LOFI = { ch: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], bajo: [41, 40, 38, 36],
  mel: [[[0, 72, 6], [8, 69, 4], [12, 67, 4]], [[0, 71, 8], [10, 67, 6]], [[0, 69, 4], [4, 72, 4], [8, 74, 8]], [[0, 71, 12]]] };
function cCasa(at, s, c, q) {
  const k = c % 4, ch = LOFI.ch[k], sw = s % 2 ? q * .18 : 0;
  if (s === 0 || s === 10) mBajo(LOFI.bajo[k], at, q * 5, .8); if (s === 0 || s === 7) mBombo(at, .45); if (s === 4 || s === 12) mEscob(at, .9);
  mHat(at + sw, s % 2 ? .25 : .4);
  if (s === 0 || s === 6) for (const n of ch) mVibra(n, at + sw, q * 5, .55);
  if (c >= 4) for (const [, n, d] of notasEn(LOFI.mel[k], s)) mVibra(n + 12, at + sw, d * q, .7);
}
/* Brasa y Bruma: «TARANTELA DE LOS FOGONES» (la menor, 6/8 deprisa): acordeón, pandereta y el bajo que salta */
const TAR = { ch: [[57, 60, 64], [56, 59, 64], [57, 60, 64], [56, 59, 62], [53, 57, 60], [52, 56, 59], [57, 60, 64], [56, 59, 64]], bajo: [45, 40, 45, 40, 41, 40, 45, 40],
  mel: [[[0, 76, 1], [1, 77, 1], [2, 76, 1], [3, 72, 3]], [[0, 71, 1], [1, 72, 1], [2, 71, 1], [3, 68, 3]], [[0, 69, 1], [1, 72, 1], [2, 76, 1], [3, 81, 2], [5, 79, 1]], [[0, 77, 3], [3, 76, 3]],
    [[0, 77, 1], [1, 76, 1], [2, 74, 1], [3, 72, 2], [5, 74, 1]], [[0, 76, 2], [2, 74, 1], [3, 71, 3]], [[0, 69, 1], [1, 71, 1], [2, 72, 1], [3, 74, 1], [4, 76, 2]], [[0, 69, 3], [3, 64, 3]]] };
function cCocina(at, s, c, q) {
  const k = c % 8;
  if (s === 0) mBajo(TAR.bajo[k], at, q * 2.5); if (s === 3) mBajo(TAR.bajo[k] + 7, at, q * 2.5, .8);
  if (s % 3) mPulsa(TAR.ch[k], at, q * .9, .6, 'p25'); mPand(at, s % 3 ? .45 : .9);
  if (c >= 2) for (const [, n, d] of notasEn(TAR.mel[k], s)) mAcordeon(n, at, d * q * .9, .9);
}
/* la Isla Gris: «EL TEMA DE RAMIRO, EN MENOR (LA ISLA GRIS)»: el riff despacio, con trémolo, sobre un colchón de olas y el bajo de espías */
function cIsla(at, s, c, q) {
  const k = c % 4;
  if (s === 0) { mPad(ESPIA, at, q * 16, 1.4, 'sine'); mBajo(40 + [0, 0, 3, -2][k], at, q * 7, .8); } if (s === 8) mBajo(47 + [0, 0, 3, -2][k], at, q * 7, .6);
  if (s % 4 === 2) nz(at, .5, { type: 'lowpass', f: 600, vol: .02 }, AU2.mus);   // la ola
  if (c >= 2 && s % 2 === 0) for (const [, n, d] of notasEn(RT.riff, (c % 4) * 8 + s / 2)) mSurf(n - 12, at, d * q * 2, .7, q);
}
/* la guarida: «MÚSICA DE ESPERA DE SINERGIA S.A.»: vibráfono de ascensor, bajo que no se mueve y un pitido de fax cada cuatro compases */
const MUZAK = { ch: [[60, 64, 67, 71], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65]], mel: [[[0, 76, 4], [4, 74, 4], [8, 72, 8]], [[0, 71, 8], [8, 72, 8]], [[0, 74, 4], [4, 76, 4], [8, 77, 8]], [[0, 74, 16]]] };
function cGuarida(at, s, c, q) {
  const k = c % 4, ch = MUZAK.ch[k];
  if (s === 0 || s === 8) mBajo(ch[0] - 12, at, q * 7, .6); if (s % 4 === 0) mHat(at, .25); if (s === 4 || s === 12) mAro(at, .4);
  if (s === 0) for (const n of ch) mVibra(n, at, q * 14, .45);
  for (const [, n, d] of notasEn(MUZAK.mel[k], s)) mVibra(n + 12, at, d * q, .7);
  if (c % 4 === 3 && s === 14) tn(2100, at, .3, .015, 'square', null, AU2.mus);   // el fax
}
/* ---------- las canciones ---------- */
const CANC = {
  pelea: { nombre: 'EL TEMA DE RAMIRO (VERSIÓN EXTENDIDA)', bpm: 150, div: 4, bar: 16, len: 24, vuelta: 2, g: 0.78, paso: cPelea },
  jefe: { nombre: 'LA PELEA GORDA', bpm: 168, div: 4, bar: 16, len: 20, vuelta: 0, g: .75, paso: cJefe },
  creditos: { nombre: 'EL TEMA DE RAMIRO', bpm: 140, div: 4, bar: 16, len: 24, vuelta: 2, g: 0.8, paso: cPelea },
  titulo: { nombre: 'EL TEMA DE RAMIRO (CAJA DE MÚSICA)', bpm: 100, div: 4, bar: 16, len: 8, vuelta: 0, g: 0.56, paso: cTitulo },
  cuartel: { nombre: 'CUARTEL DE A.G.U.A.', bpm: 96, div: 4, bar: 16, len: 8, vuelta: 0, g: 1.08, paso: cCuartel },
  plaza: { nombre: 'VALS DE LA PLAZA MAYOR', bpm: 138, div: 2, bar: 6, len: 16, vuelta: 0, g: 0.72, paso: cPlaza },
  calle: { nombre: 'SWING DE LA CALLE ALMAGRE', bpm: 116, div: 3, bar: 12, len: 8, vuelta: 0, g: 0.6, paso: cCalle },
  parque: { nombre: 'MAÑANA EN EL ESTANQUE', bpm: 84, div: 4, bar: 16, len: 16, vuelta: 0, g: 0.6, paso: cParque },
  ribera: { nombre: 'GIGA DE LA RIBERA', bpm: 72, div: 3, bar: 6, len: 24, vuelta: 8, g: 0.72, paso: cRibera },
  playa: { nombre: 'SURF DEL PASEO MARÍTIMO', bpm: 138, div: 4, bar: 16, len: 8, vuelta: 0, g: 0.82, paso: cPlaya },
  reserva: { nombre: 'BAJO EL CRISTAL', bpm: 66, div: 4, bar: 16, len: 4, vuelta: 0, g: 0.53, paso: cReserva },
  cafe: { nombre: 'BOSSA DE MOLIENDA', bpm: 126, div: 4, bar: 16, len: 16, vuelta: 0, g: 1.03, paso: cCafe },
  mansion: { nombre: 'EL VALS DE LOS ULLOA', bpm: 112, div: 2, bar: 6, len: 16, vuelta: 4, g: 0.54, paso: cMansion },
  teatro: { nombre: 'OBERTURA DEL TEATRO PRINCIPAL', bpm: 116, div: 4, bar: 16, len: 8, vuelta: 0, g: 0.75, paso: cTeatro },
  casa: { nombre: 'LO-FI DE ANDAR POR CASA', bpm: 78, div: 4, bar: 16, len: 8, vuelta: 4, g: 0.97, paso: cCasa },
  isla: { nombre: 'EL TEMA DE RAMIRO, EN MENOR (LA ISLA GRIS)', bpm: 96, div: 4, bar: 16, len: 8, vuelta: 2, g: 0.63, paso: cIsla },
  guarida: { nombre: 'MÚSICA DE ESPERA DE SINERGIA S.A.', bpm: 92, div: 4, bar: 16, len: 8, vuelta: 0, g: 0.9, paso: cGuarida },
  cocina: { nombre: 'TARANTELA DE LOS FOGONES', bpm: 138, div: 3, bar: 6, len: 16, vuelta: 2, g: 0.72, paso: cCocina },
};
const cancQ = C => 60 / C.bpm / C.div;
/* el paso número st de la canción: en qué compás cae (con la vuelta) y en qué paso del compás */
function cancPaso(C, at, st) {
  let c = Math.floor(st / C.bar); if (c >= C.len) c = C.vuelta + (c - C.vuelta) % (C.len - C.vuelta);
  C.paso(at, st % C.bar, c, cancQ(C));
}
function musTick() {
  if (!sOK() || AU2.grabando) return; const ac = AU2.ac, id = musModo(), C = id && CANC[id];
  AU2.mus.gain.setTargetAtTime(C ? MUS.vol * C.g * volK(VOL.mus) : 0, ac.currentTime, .2);
  if (id !== AU2.cancion) { AU2.cancion = id; AU2.step = 0; AU2.nextT = Math.max(AU2.nextT, ac.currentTime + .06); }
  if (AU2.nextT < ac.currentTime) AU2.nextT = ac.currentTime + .05;
  if (!C) return;
  while (AU2.nextT < ac.currentTime + .2) { if (VOL.mus > 0) cancPaso(C, AU2.nextT, AU2.step); AU2.nextT += cancQ(C); AU2.step++; }
}
