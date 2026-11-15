/* =====================================================================
   LAS BURBUJAS SON ETERNAS · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el vals de las copas (temaCondeCB): el tema del Conde Burbuja, un vals lento de salón de 1962 en mi menor (♩ = 84): copas de cristal
     (senos con caída, rodadas en dos octavas en el dos y el tres), trompeta con sordina (sierra por un paso de banda que se abre: el «ua»
     de la sordina), contrabajo en pizzicato en el uno, escobillas en el dos y el tres, y el PSSHH del sifón como platillo al cierre de cada
     frase de cuatro compases. Dieciséis compases: la frase de la copa (mi · re# · mi sol si) tres veces y el giro cromático descendente
     (si la# la sol# sol fa#: el desprecio elegante). En mi mayor y a cha-cha-chá (4/4 a 120, güiro, congas y las copas en el
     «cha-cha-chá») en el epílogo; solo la melodía en caja de música con o.box;
   · «Sesenta bares» (jefeCB): la música de jefe de la bandeja: recreativa de 16 bits con batería moderna (bombo en negras, caja en 2 y 4,
     charles en corcheas), bajo cuadrado en la menor con saltos de octava, el arpegio de las burbujas subiendo por cada acorde a contratiempo
     y un riff corto y agresivo de dos compases que cita el vals del Conde deformado (la sol# la do mi · re# re | do# do si la · mi sol# la);
     en los compases 7 y 8 la presión sube cromática. Cada asalto, medio tono más alto y un 6 % más rápido;
   · la nana de las burbujas (nanaCB): 6/8 en caja de música sobre un pad lento en do mayor (I · vi · IV · V); dentro, el motivo de Lina
     (sol si re do si sol) y, una vez, las dos notas nerviosas de Fermín (do · do#);
   · reutilizados: el tema de espías de Ramiro, el órgano de la Junta, la marcha del alcalde, la marcha de A.L.M.A., el tema de Rosa, el motivo
     de cada personaje (motivoTP), los cuacs;
   · foley: el PSSHH del sifón, la burbuja que nace y la que revienta, el PLOP en lo mojado, el BOING, el GLUP, el siseo del gas, el tic de
     la aguja del manómetro, el géiser, el zumbido del Gran Sifón, el viento de arriba, el tintineo del vaso, el trago, la nave que se
     desinfla y la espuma.
   Las marcas de tiempo son las de src/07_dialogos.js (CB*.marca). Volumen: −14 a −16 LUFS por sección; el Club, la subida y la cuarta silla
   más bajos a propósito; silencio de música de CBBAN.continue a CBVAS.sirvame (solo el viento y el zumbido).
   ===================================================================== */
/* ---------- instrumentos del Conde ---------- */
/* una copa de cristal: seno con caída y dos parciales inarmónicos cortos (va al bus de música) */
function copaSndCB(n, at, v = 1) { const f = NT(n); tone(f, at, 1.15, .042 * v, 'sine', f * .999, AU.bM); tone(f * 2.32, at, .38, .009 * v, 'sine', null, AU.bM); tone(f * 4.07, at, .14, .004 * v, 'sine', null, AU.bM); }
/* varias copas rodadas (dt entre una y otra) */
function copasSndCB(ns, at, v = 1, dt = .045) { ns.forEach((n, j) => copaSndCB(n, at + j * dt, v)); }
/* la trompeta con sordina: sierra por un paso de banda que se abre al atacar (el «ua» de la sordina harmon), vibrato que entra tarde;
   brillante (bright) para el cha-cha-chá */
function trompetaCB(n, at, dur, v = 1, bright = false) { const ac = AU.ac, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain(), fr = NT(n);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(fr * .985, at); o.frequency.exponentialRampToValueAtTime(fr, at + .06);
  f.type = 'bandpass'; f.Q.value = bright ? 1.1 : 2.4; f.frequency.setValueAtTime(bright ? 1400 : 800, at); f.frequency.linearRampToValueAtTime(bright ? 2600 : 1500, at + Math.min(.22, dur * .5));
  vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(fr * .009, at + Math.min(.6, dur)); vib.connect(vg); vg.connect(o.frequency);
  const A = (bright ? .12 : .14) * v; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(A, at + .035); g.gain.setValueAtTime(A, at + Math.max(.04, dur * .8)); g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(f); f.connect(g); g.connect(AU.bM); o.start(at); vib.start(at); o.stop(at + dur + .03); vib.stop(at + dur + .03); }
/* el contrabajo en pizzicato: triángulo que cae, con el golpe de la cuerda */
function contrabajoCB(n, at, dur, v = 1) { tone(NT(n), at, dur, .13 * v, 'triangle', null, AU.bM); tone(NT(n) * 2, at, .06, .03 * v, 'triangle', NT(n), AU.bM); noiseHit(at, .025, { type: 'bandpass', f: 900, q: 1.5, vol: .02 * v, dest: AU.bM }); }
/* las escobillas sobre la caja: un roce corto de ruido agudo */
function escobillaCB(at, v = 1) { noiseHit(at, .15, { type: 'highpass', f: 4500, vol: .03 * v, atk: .045, dest: AU.bM }); }
/* el güiro del cha-cha-chá: una serie de tics (largo = el raspado del uno y el tres; corto = dos tics) */
function guiroCB(at, largo, v = 1) { const n = largo ? 9 : 2; for (let k = 0; k < n; k++) noiseHit(at + k * (largo ? .028 : .09), .014, { type: 'bandpass', f: 3100 + k * 60, q: 5, vol: .045 * v * (largo ? .6 + .4 * (k / n) : 1), dest: AU.bM }); }
/* la conga: tono abierto (open) o palmada seca */
function congaCB(at, v = 1, open = true) { tone(open ? 190 : 260, at, open ? .22 : .07, .11 * v, 'sine', open ? 150 : 200, AU.bM); noiseHit(at, .03, { type: 'bandpass', f: open ? 1100 : 2200, q: 1, vol: .05 * v, dest: AU.bM }); }
/* la batería moderna de la recreativa (al bus de música) */
function bomboCB(at, v = 1) { tone(150, at, .17, .32 * v, 'sine', 42, AU.bM); noiseHit(at, .03, { type: 'lowpass', f: 1400, vol: .12 * v, dest: AU.bM }); }
function cajaBatCB(at, v = 1) { noiseHit(at, .15, { type: 'bandpass', f: 2200, q: .7, vol: .16 * v, dest: AU.bM }); tone(200, at, .09, .09 * v, 'triangle', 120, AU.bM); }
function charlesCB(at, v = 1, abierto = false) { noiseHit(at, abierto ? .14 : .035, { type: 'highpass', f: 7500, vol: .05 * v, dest: AU.bM }); }
/* de mi menor a mi mayor: sol → sol#, do → do#, re → re# */
const aMayorCB = n => [0, 2, 7].includes(n % 12) ? n + 1 : n;
/* ---------- el vals de las copas ---------- */
const VALS_CB = { q: 60 / 84,
  /* [corchea dentro de los 16 compases de 3/4, nota, corcheas] */
  mel: [[0, 76, 4], [4, 75, 2], [6, 76, 2], [8, 79, 2], [10, 83, 2], [12, 81, 4], [16, 80, 2], [18, 81, 2], [20, 78, 2], [22, 75, 2],
    [24, 76, 4], [28, 75, 2], [30, 76, 2], [32, 79, 2], [34, 84, 2], [36, 83, 2], [38, 81, 2], [40, 79, 2], [42, 78, 2], [44, 76, 4],
    [48, 83, 4], [52, 86, 2], [54, 81, 2], [56, 78, 2], [58, 81, 2], [60, 88, 2], [62, 86, 2], [64, 84, 2], [66, 83, 1], [67, 82, 1], [68, 81, 1], [69, 80, 1], [70, 79, 1], [71, 78, 1],
    [72, 76, 4], [76, 75, 2], [78, 76, 2], [80, 81, 2], [82, 84, 2], [84, 83, 2], [86, 81, 1], [87, 80, 1], [88, 78, 2], [90, 76, 6]],
  /* [contrabajo, tríada] por compás: Em Em Am B7 · Em C B7 Em · G D C B7 · Em Am B7 Em */
  menor: [[28, [52, 55, 59]], [28, [52, 55, 59]], [33, [57, 60, 64]], [35, [59, 63, 66]], [28, [52, 55, 59]], [36, [48, 52, 55]], [35, [59, 63, 66]], [28, [52, 55, 59]],
    [31, [55, 59, 62]], [38, [50, 54, 57]], [36, [48, 52, 55]], [35, [59, 63, 66]], [28, [52, 55, 59]], [33, [57, 60, 64]], [35, [59, 63, 66]], [28, [52, 55, 59]]],
  /* en mi mayor: E E A B7 · E C#m B7 E · G#m B7 A B7 · E A B7 E */
  mayor: [[28, [52, 56, 59]], [28, [52, 56, 59]], [33, [57, 61, 64]], [35, [59, 63, 66]], [28, [52, 56, 59]], [37, [49, 52, 56]], [35, [59, 63, 66]], [28, [52, 56, 59]],
    [32, [56, 59, 63]], [35, [59, 63, 66]], [33, [57, 61, 64]], [35, [59, 63, 66]], [28, [52, 56, 59]], [33, [57, 61, 64]], [35, [59, 63, 66]], [28, [52, 56, 59]]] };
function temaCondeCB(E, a, b, o = {}) { const v = o.v ?? 1, cha = !!o.chacha, q = (cha ? .5 : VALS_CB.q) / (o.vel ?? 1), e8 = q / 2, CH = o.mayor ? VALS_CB.mayor : VALS_CB.menor, M = o.mayor ? aMayorCB : (n => n), L = q * (cha ? 4 : 3);
  for (let bar = 0; ; bar++) { const t0 = a + bar * L; if (t0 >= b - .05) break; const i = bar % 16, [bs, ch] = CH[i], alta = ch.map(n => n + 24), media = ch.map(n => n + 12);
    if (o.box) { /* solo la melodía */ }
    else if (cha) {
      E.push([t0, at => contrabajoCB(bs + 12, at, q * 1.4, .9 * v)]); if (t0 + q * 2 < b) E.push([t0 + q * 2, at => contrabajoCB(bs + 19, at, q * .9, .7 * v)]); if (t0 + q * 3.5 < b) E.push([t0 + q * 3.5, at => contrabajoCB(bs + 12, at, q * .5, .8 * v)]);
      for (let k = 0; k < 4; k++) if (t0 + k * q < b) E.push([t0 + k * q, at => guiroCB(at, k % 2 === 0, v)]);
      if (t0 + q < b) E.push([t0 + q, at => congaCB(at, .7 * v, false)]); if (t0 + q * 3 < b) E.push([t0 + q * 3, at => congaCB(at, v, true)]); if (t0 + q * 3.5 < b) E.push([t0 + q * 3.5, at => congaCB(at, .9 * v, true)]);
      /* las copas en el «cha-cha-chá»: el cuatro, el cuatro-y y el uno siguiente */
      for (const [d, ns, k] of [[q * 3, media, .7], [q * 3.5, media, .7], [q * 4, alta, 1]]) if (t0 + d < b) E.push([t0 + d, at => copasSndCB(ns, at, k * v, .03)]);
      if (i % 4 === 3 && t0 + q * 3.5 < b) E.push([t0 + q * 3.5, at => psshCB(at, .45, .25 * v)]);
    } else {
      E.push([t0, at => contrabajoCB(bs, at, q * 1.8, v)]);
      for (const k of [1, 2]) if (t0 + k * q < b) E.push([t0 + k * q, at => { escobillaCB(at, (k === 1 ? 1 : .7) * v); copasSndCB(k === 1 ? media : alta, at, (k === 1 ? .9 : .6) * v); }]);
      /* el PSSHH del sifón como platillo, al cierre de cada frase de cuatro compases */
      if (i % 4 === 3 && t0 + q * 2 < b) E.push([t0 + q * 2, at => psshCB(at, .6, .3 * v)]);
      if (o.cuerdas) E.push([t0, at => pad(media, at, L * 1.1, .45 * v)]); }
    if (o.mel !== false) for (const [s, n, d] of VALS_CB.mel) { if (Math.floor(s / 6) !== i) continue; const at0 = t0 + (s % 6) * e8; if (at0 >= b) continue; const nn = M(n), dur = Math.min(d * e8, b - at0);
      E.push([at0, o.box ? (at => mbox(nn, at, .8 * v)) : (at => trompetaCB(nn, at, dur * (cha ? .85 : .95), v, cha))]); } } }
/* ---------- «Sesenta bares»: la música de jefe ---------- */
const JEFE_CB = { bpm: 150, ch: [[45, [57, 60, 64]], [41, [53, 57, 60]], [38, [50, 53, 57]], [40, [52, 56, 59]], [45, [57, 60, 64]], [41, [53, 57, 60]], [43, [55, 59, 62]], [40, [52, 56, 59]]],
  riff: [[0, 81, 1], [1, 80, 1], [2, 81, 1], [3, 84, 1], [4, 88, 2], [6, 87, 1], [7, 86, 1], [8, 85, 1], [9, 84, 1], [10, 83, 1], [11, 81, 2], [13, 76, 1], [14, 80, 1], [15, 81, 1]], bajo: [0, 0, 12, 0, 0, 12, 0, 7] };
function jefeCB(E, a, b, o = {}) { const as = o.asalto ?? 1, up = as - 1, v = o.v ?? 1, q = 60 / (JEFE_CB.bpm * Math.pow(1.06, up)), e8 = q / 2;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 8, [bs, ch] = JEFE_CB.ch[i], arp = [ch[0], ch[1], ch[2], ch[0] + 12];
    if (i === 0) E.push([t0, at => noiseHit(at, .5, { type: 'highpass', f: 5000, vol: .07 * v, dest: AU.bM })]);
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * e8; if (at0 >= b) break;
      E.push([at0, at => { charlesCB(at, (k % 2 ? .6 : .9) * v, k === 7); if (k % 2 === 0) bomboCB(at, v); if (k === 2 || k === 6) cajaBatCB(at, v); }]);
      E.push([at0, at => lead(bs + up + JEFE_CB.bajo[k], at, e8 * .85, .9 * v, 'square')]);
      if (k % 2 === 1) { const n = arp[(k - 1) / 2] + 12 + up; E.push([at0, at => tone(NT(n), at, .13, .032 * v, 'sine', NT(n) * 1.04, AU.bM)]); } }
    if (i >= 6) { for (let k = 0; k < 8; k++) { const at0 = t0 + k * e8; if (at0 >= b) break; const n = 69 + (i - 6) * 8 + k + up; E.push([at0, at => { lead(n, at, e8 * .8, .45 * v, 'pulse'); lead(n - 12, at, e8 * .8, .2 * v, 'square'); }]); } }
    else for (const [s, n, d] of JEFE_CB.riff) { if (Math.floor(s / 8) !== i % 2) continue; const at0 = t0 + (s % 8) * e8; if (at0 >= b) continue; const dur = Math.min(d * e8 * .8, b - at0);
      E.push([at0, at => { lead(n + up, at, dur, .5 * v, 'pulse'); lead(n - 12 + up, at, dur, .22 * v, 'square'); }]); } } }
/* ---------- la nana de las burbujas ---------- */
const NANA_CB = { e8: .4, ch: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62], [60, 64, 67], [57, 60, 64], [53, 57, 60], [60, 64, 67]], bajo: [48, 45, 41, 43, 48, 45, 41, 48],
  mel: [[0, 79, 2], [2, 76, 1], [3, 72, 3], [6, 76, 2], [8, 72, 1], [9, 69, 3], [12, 77, 2], [14, 74, 1], [15, 72, 2], [17, 74, 1], [18, 76, 3], [21, 74, 3], [24, 79, 2], [26, 76, 1], [27, 72, 3], [30, 81, 2], [32, 79, 1], [33, 76, 3],
    [36, 77, 1], [37, 76, 1], [38, 74, 1], [39, 72, 1], [40, 71, 1], [41, 74, 1], [42, 72, 6]] };
function nanaCB(E, a, b, o = {}) { const v = o.v ?? 1, e8 = NANA_CB.e8 / (o.vel ?? 1), L = e8 * 6;
  for (let bar = 0; ; bar++) { const t0 = a + bar * L; if (t0 >= b - .05) break; const i = bar % 8, ch = NANA_CB.ch[i];
    E.push([t0, at => pad(ch, at, Math.min(L * 1.15, b - t0 + .6), .9 * v)]); E.push([t0, at => tone(NT(NANA_CB.bajo[i] - 12), at, L * .9, .05 * v, 'triangle', null, AU.bM)]);
    if (t0 + e8 * 3 < b) E.push([t0 + e8 * 3, at => mbox(ch[0] + 12, at, .22 * v)]);
    if (o.mel !== false) for (const [s, n, d] of NANA_CB.mel) { if (Math.floor(s / 6) !== i) continue; const at0 = t0 + (s % 6) * e8; if (at0 < b) E.push([at0, at => mbox(n, at, .7 * v)]); } }
  /* dentro, el motivo de Lina (sol si re do si sol) y, una vez, las dos notas de Fermín */
  const tl = o.lina ?? (a + L * 11), tf = o.fermin ?? (a + L * 13);
  if (tl > a && tl < b - 1.8) { for (let k = 0; k < 6; k++) E.push([tl + k * .3, at => mbox([79, 83, 86, 84, 83, 79][k], at, .6 * v)]); E.push([tl, at => pad([67, 71, 74], at, 3, .3 * v)]); }
  if (tf > a && tf < b - .5) for (let k = 0; k < 2; k++) E.push([tf + k * .11, at => mbox(k ? 73 : 72, at, .45 * v)]); }
/* las dos notas nerviosas de Fermín, n veces (sin el «¡buu!» de su motivo) */
function ferminNotasCB(at, n = 8, v = 1) { for (let k = 0; k < n; k++) mbox(k % 2 ? 72 : 73, at + k * .11, .35 * v); }
/* ---------- foley ---------- */
/* el sifón: ruido en banda que baja de 3000 a 800 Hz con cola, y el clic de la palanca */
function psshCB(at, dur = .9, v = 1) { noiseHit(at, .03, { type: 'bandpass', f: 1500, q: 2, vol: .08 * v }); noiseHit(at, dur, { type: 'bandpass', f: 3000, f2: 800, q: .8, vol: .17 * v, atk: .012 }); noiseHit(at + dur * .25, dur * .95, { type: 'highpass', f: 2500, vol: .045 * v, atk: dur * .1 }); }
/* una burbuja que nace: seno que sube, 60 ms */
function burbujaNaceCB(at, v = 1, f = 600) { tone(f, at, .06, .055 * v, 'sine', f * 1.8); }
/* una burbuja que revienta: blip con caída de f a f/4 y un clic */
function burbujaRevientaCB(at, v = 1, f = 900) { tone(f, at, .08, .06 * v, 'sine', f / 4); noiseHit(at, .012, { type: 'highpass', f: 4000, vol: .07 * v }); }
/* el PLOP: la que rebota en lo mojado (grave) */
function plopCB(at, v = 1) { burbujaRevientaCB(at, v, 320); thump(at, .25 * v, 160); }
/* el BOING: seno con vibrato corto que sube */
function boingCB(at, v = 1, f = 220) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * 3, at + .32);
  l.frequency.value = 15; lg.gain.setValueAtTime(f * .18, at); lg.gain.linearRampToValueAtTime(0, at + .4); l.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.1 * v, at + .008); g.gain.exponentialRampToValueAtTime(.0005, at + .5); o.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + .55); l.stop(at + .55);
  tone(f * 1.5, at, .12, .03 * v, 'triangle', f * 4); }
/* el GLUP: ruido grave y un seno que titubea 160 → 90 Hz (alguien se hunde), y unas burbujas detrás */
function glupSndCB(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(160, at); o.frequency.linearRampToValueAtTime(118, at + .14); o.frequency.linearRampToValueAtTime(142, at + .24); o.frequency.linearRampToValueAtTime(90, at + .5);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.1 * v, at + .02); g.gain.setTargetAtTime(0, at + .4, .08); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .8);
  noiseHit(at, .45, { type: 'lowpass', f: 420, vol: .2 * v, brown: true, atk: .01 }); for (let k = 0; k < 5; k++) tone(500 + hsh(k, at) * 700, at + .25 + k * .09, .06, .025 * v, 'sine', 1300 + hsh(k, 2) * 600); }
/* el gas que se escapa: ruido fino con caída (uno por cada golpe al Conde) */
function siseoCB(at, dur = .6, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 4200, f2: 2400, q: 1.2, vol: .075 * v, atk: .012 }); }
/* n tics de la aguja del manómetro, cada vez más juntos */
function ticManometroCB(at, n = 3, v = 1) { let t = 0; for (let k = 0; k < n; k++) { tone(2600 + k * 90, at + t, .025, .032 * v, 'square'); noiseHit(at + t, .014, { type: 'bandpass', f: 3300, q: 4, vol: .055 * v }); t += .11 * Math.pow(.86, k); } }
/* el géiser: ruido marrón grave que sube y la lluvia que cae después */
function geiserCB(at, dur = 3, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 220, f2: 1500, vol: .26 * v, brown: true, atk: dur * .22 }); whoosh(at, dur * .6, 1.1 * v, 300, 2600); tone(60, at, dur * .7, .06 * v, 'sine', 140);
  noiseHit(at + dur * .45, dur * 1.1, { type: 'bandpass', f: 2600, q: .5, vol: .07 * v, atk: dur * .3 }); for (let k = 0; k < 7; k++) splash(at + dur * .55 + hsh(k, at) * dur * .8, .35 * v); }
/* el Gran Sifón: dos sierras graves desafinadas (41 y 41,7 Hz) por un filtro que respira; con baja, la nave se queda sin gas y cae de tono */
function zumbidoCB(at, dur = 4, v = 1, baja = false) { const ac = AU.ac, out = ac.createGain(), lp = ac.createBiquadFilter(), lfo = ac.createOscillator(), lg = ac.createGain(); lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.value = 260;
  lfo.frequency.value = .27; lg.gain.value = 140; lfo.connect(lg); lg.connect(lp.frequency); const A = .024 * v, atk = Math.min(1.2, dur * .3);
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(A, at + atk); out.gain.setValueAtTime(A, at + Math.max(atk, dur - 1)); out.gain.linearRampToValueAtTime(0, at + dur); lp.connect(out); out.connect(AU.bS);
  for (const f of [41, 41.7, 82.4]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, at); if (baja) o.frequency.exponentialRampToValueAtTime(f * .68, at + dur); o.connect(lp); o.start(at); o.stop(at + dur + .05); }
  lfo.start(at); lfo.stop(at + dur + .05); }
/* el viento de arriba: una ráfaga que sube y cae */
function vientoCB(at, dur = 3, v = 1) { noiseHit(at, dur * .55, { type: 'bandpass', f: 380, f2: 1100, q: .7, vol: .05 * v, atk: dur * .35 }); noiseHit(at + dur * .45, dur * .6, { type: 'bandpass', f: 1100, f2: 420, q: .7, vol: .045 * v, atk: .05 }); }
/* el tintineo del vaso */
function tintineoCB(at, v = 1) { noiseHit(at, .01, { type: 'highpass', f: 6000, vol: .05 * v }); tone(3160, at, .8, .04 * v, 'sine', 3140); tone(5080, at + .01, .35, .014 * v, 'sine'); tone(2093, at + .005, .5, .012 * v, 'sine'); }
/* el trago: tres golpes de garganta */
function tragoCB(at, v = 1) { for (let k = 0; k < 3; k++) { const a = at + k * .3; noiseHit(a, .09, { type: 'lowpass', f: 520, vol: .13 * v, brown: true, atk: .02 }); tone(150, a, .13, .05 * v, 'sine', 85); noiseHit(a + .05, .04, { type: 'bandpass', f: 1400, q: 1, vol: .03 * v }); } }
/* la nave que se desinfla: un PSSHH largo descendente y su motor que se apaga */
function desinflaCB(at, dur = 4, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 2600, f2: 300, q: .7, vol: .13 * v, atk: .15 }); noiseHit(at + dur * .6, dur * .5, { type: 'lowpass', f: 500, f2: 150, vol: .06 * v, brown: true, atk: .2 }); tone(110, at, dur, .025 * v, 'sawtooth', 38); }
/* la espuma: crepitar fino */
function espumaSndCB(at, dur = 2, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 4000, vol: .02 * v, atk: .2 }); for (let k = 0; k < dur * 18; k++) noiseHit(at + k / 18 + hsh(k, at) * .05, .02, { type: 'highpass', f: 5000 + hsh(k, 2) * 3000, vol: .035 * v }); }
/* un golpe de cuac-fu al Conde: el aire, el golpe, el vidrio que suena y el gas que se le escapa */
function golpeSndCB(at, v = 1, f = 90) { whoosh(Math.max(0, at - .1), .16, .7 * v, 500, 2600); thump(at, 1.1 * v, f); noiseHit(at, .09, { type: 'bandpass', f: 1400, q: .8, vol: .16 * v }); tone(1046, at + .01, .45, .035 * v, 'triangle', 1020); siseoCB(at + .08, .55, .8 * v); }
/* las bandas rojas de ¡CUIDADO! JEFE */
function sirenaJefeCB(at, v = 1) { for (let k = 0; k < 4; k++) { tone(1760, at + k * .22, .1, .04 * v, 'square'); tone(880, at + k * .22, .1, .03 * v, 'square'); } thump(at, .8 * v, 60); noiseHit(at, .6, { type: 'lowpass', f: 400, vol: .14 * v, brown: true }); }
/* el cajón de la Junta y los clics de la centralita de Doña Clavija */
function cajonSndCB(at, v = 1) { noiseHit(at, .3, { type: 'bandpass', f: 400, vol: .1 * v }); thump(at + .25, .7 * v, 90); }
function clicCentralCB(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 2600, q: 3, vol: .05 * v }); tone(1200, at, .05, .02 * v, 'square'); tone(350, at + .1, .7, .009 * v, 'sine'); tone(440, at + .1, .7, .009 * v, 'sine'); }
/* ---------- la partitura ---------- */
function filmEventsCB() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); };
  /* EL CLUB: el órgano de la Junta muy bajo; la sombra que va a la barra; el paño; la aguja del Conde; el vals apenas insinuado en «Con mucho gusto»; el PSSHH corto; el cajón */
  villain(E, CBCLB.A + .4, CBCLB.cajon - .3, .26); at(CBCLB.sala + .6, a => creak(a, .3));
  at(CBCLB.barra + .3, a => { creak(a, .5); for (let k = 0; k < 6; k++) stepTap(a + .5 + k * .55, .3, 900); }); at(CBCLB.pano + .2, a => { cloth(a, 1.0, 1); ticManometroCB(a + .7, 2, .5); copasSndCB([88, 91], a + .9, .3, .08); });
  at(CBCLB.sesenta + .4, a => ticManometroCB(a, 3, .6)); at(CBCLB.copa + .6, a => copaSndCB(76, a, .35)); at(CBCLB.vulgar + .3, a => { for (let k = 0; k < 4; k++) burbujaNaceCB(a + k * .13, .4, 500 + k * 90); siseoCB(a, .5, .3); });
  at(CBCLB.palanca + .5, a => psshCB(a, .45, .8)); temaCondeCB(E, CBCLB.gusto, CBCLB.cajon, { box: true, v: .4 }); at(CBCLB.cajon + .2, a => cajonSndCB(a, 1));
  /* TÍTULOS: un vaso en la oscuridad; la columna de burbujas que escribe el título; el tema de Ramiro en caja de música; una revienta */
  at(CBTTL.A + .6, a => tintineoCB(a, 1)); S(CBTTL.A + 1.4, 26, .2, (a, k) => burbujaNaceCB(a + hsh(k, 3) * .05, .5, 480 + k * 45)); at(CBTTL.A + 1.4, a => pad([52, 59, 64, 67], a, 10, .5));
  theme(E, CBTTL.A + 3.4, CBTTL.END - .3, { drums: false, chords: true, box: true, v: .6 }); at(CBTTL.END - 1.8, a => { burbujaRevientaCB(a, 1, 1000); quack(a + .25, .5, 300); });
  /* AGUAS DE ALMAGRE: la marcha del alcalde; el aplauso; la Tetera; las carpas; Severino; Tarifa; el vaso y la moneda; Rosa; el sombrero; Fermín y Lina; el barquito; la llave; el chorro; los vítores */
  marchaMO(E, CBFIE.A + .4, CBFIE.aplauso, .4); at(CBFIE.aplauso, a => vitoresTP(a, 2.2, .8)); motivoTP(E, 'tetera', CBFIE.manantial - .2, .5); at(CBFIE.carpas + .6, a => { splash(a, .4); bubbles(a + .2, .8, .4); });
  motivoTP(E, 'severino', CBFIE.fe - .1, .35); motivoTP(E, 'tarifa', CBFIE.vasos - .2, .5); at(CBFIE.vaso + .4, a => { tone(2600, a, .08, .035, 'square'); tone(1300, a + .08, .2, .03, 'sine'); }); at(CBFIE.vaso + 1.0, a => tintineoCB(a, .9)); at(CBFIE.vaso + 1.8, a => cloth(a, .5, .7));
  temaRosaTP(E, CBFIE.congas - .2, CBFIE.sombrero + 1.2, { v: .35 }); at(CBFIE.sombrero + .3, a => cloth(a, .5, .6)); at(CBFIE.azucar - .2, a => ferminNotasCB(a, 10, .8)); motivoTP(E, 'lina', CBFIE.gracias, .45);
  at(CBFIE.barquito + .4, a => splash(a, .5)); motivoTP(E, 'pipa', CBFIE.barquito + .6, .4);
  at(CBFIE.chorro, a => { creak(a, .6); creak(a + .5, .5); for (let k = 0; k < 5; k++) noiseHit(a + k * .1, .03, { type: 'bandpass', f: 2200, q: 3, vol: .04 }); });
  at(CBFIE.chorro + .8, a => { whoosh(a, 1.6, .9, 200, 1800); noiseHit(a + .2, 4, { type: 'bandpass', f: 1800, q: .6, vol: .08, atk: .5 }); splash(a + 1.2, .8); });
  at(CBFIE.vitores, a => { vitoresTP(a, 2.4, .9); partyHorn(a + .4); }); marchaMO(E, CBFIE.vitores + .2, CBFIE.END, .5);
  /* CON GAS: el siseo y la espuma; el barquito que se hunde; el salto; ¡GLUP!; lo sacan; el vals del Conde; el PSSHH y el enjambre; el PLOP; «Son eternas»; el chorro que lo devuelve; se va; el PLOF */
  at(CBGAS.sisea, a => { siseoCB(a, 2.6, .9); espumaSndCB(a + .5, 3.2, .8); pad([45, 48, 52], a, 5, .35, 'sawtooth'); }); at(CBGAS.mibarco + .3, a => { glupSndCB(a, .45); bubbles(a + .3, .6, .4); });
  at(CBGAS.salta, a => { whoosh(a, .5, .8, 400, 2400); quack(a, .6, 300); }); at(CBGAS.glup, a => { splash(a, 1); glupSndCB(a + .3, 1.2); bubbles(a + .6, 1.4, .6); });
  at(CBGAS.sacan + .4, a => { splash(a, .8); cloth(a + .4, .8, .8); for (let k = 0; k < 6; k++) gotaP(a + 1 + k * .35, .5); }); at(CBGAS.cuac + .3, a => quack(a, .6, 300));
  at(CBGAS.conde, a => copasSndCB([76, 79, 83, 88], a, .6, .07)); temaCondeCB(E, CBGAS.conde + .3, CBGAS.palanca, { v: .55 });
  at(CBGAS.palanca + .3, a => { psshCB(a, 1.1, 1.1); splash(a + .7, .9); }); S(CBGAS.enjambre, 28, .1, (a, k) => burbujaNaceCB(a + hsh(k, 7) * .06, .6, 480 + hsh(k, 8) * 700)); temaCondeCB(E, CBGAS.palanca, CBGAS.plop, { v: .45, mel: false });
  at(CBGAS.plop + .2, a => { plopCB(a, 1); gotaP(a + .3, .6); }); at(CBGAS.plop + .9, a => { burbujaNaceCB(a, 1, 280); whoosh(a + .1, 1.2, .4, 300, 900); });
  at(CBGAS.mojado + .3, a => ferminNotasCB(a, 4, .4)); temaCondeCB(E, CBGAS.nunca, CBGAS.detenido, { v: .45 }); at(CBGAS.eternas + .3, a => copasSndCB([88, 91, 95], a, .5, .06));
  at(CBGAS.detenido + .2, a => spyChord(a, .5, 1.6)); at(CBGAS.salta2, a => { whoosh(a, .5, .8, 400, 2400); quack(a, .6, 300); }); at(CBGAS.splash - .5, a => psshCB(a, .7, 1)); at(CBGAS.splash, a => splash(a, 1.2)); at(CBGAS.glup2, a => { glupSndCB(a, 1.2); bubbles(a + .5, 1.2, .6); });
  temaCondeCB(E, CBGAS.noche, CBGAS.seva + 1.5, { v: .35 }); at(CBGAS.seva, a => { burbujaNaceCB(a, 1, 280); whoosh(a, 2.4, .6, 300, 1400); }); temaCondeCB(E, CBGAS.seva + 1.5, CBGAS.plof, { box: true, v: .35 });
  at(CBGAS.plof, a => { whoosh(a, .3, .5, 800, 2000); burbujaRevientaCB(a + .3, 1.2, 700); thump(a + .8, .6, 120); splash(a + .85, .5); }); at(CBGAS.gustaba + .4, a => { mbox(72, a, .5); mbox(68, a + .55, .4); });
  /* LA TARDE CON GAS: el río que burbujea; la radio de Lola; las barquitas de Tito; los patitos (cuacs agudos); el enfado; Rosa */
  at(CBTAR.rio + .3, a => { noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .05 }); espumaSndCB(a, 4, .4); }); motivoTP(E, 'lola', CBTAR.rio + .5, .6); at(CBTAR.rio + .4, a => pad([57, 60, 64, 67], a, 11, .55)); theme(E, CBTAR.estanque + .4, CBTAR.cuac, { drums: false, chords: false, box: true, v: .42, up: -1 });
  at(CBTAR.barquitas + .4, a => { for (let k = 0; k < 3; k++) glupSndCB(a + k * .45, .35); }); at(CBTAR.estanque + .4, a => { pad([57, 60, 64], a, 5, .5); espumaSndCB(a, 3, .35); });
  at(CBTAR.patitos + .2, a => { quack(a, .5, 700); quack(a + .25, .5, 820); quack(a + .55, .45, 760); }); at(CBTAR.saca + .3, a => { splash(a, .5); splash(a + .5, .4); cloth(a + .8, .6, .6); quack(a + 1.1, .3, 760); });
  at(CBTAR.pio2 + .5, a => quack(a, .3, 680)); at(CBTAR.cuac + .4, a => quack(a, .8, 270)); temaRosaTP(E, CBTAR.enfadado, CBTAR.END - .4, { v: .5 });
  /* EL EXPEDIENTE: el goteo; el tema de Ramiro roto; Clavija (clics y tono de línea); Beige (su órgano, el papel); el Barón; Lina; el plan; el vaso; «Sirviendo»; el aparte de Rosa */
  at(CBEXP.gotea + .2, a => { cloth(a, 1, .8); for (let k = 0; k < 8; k++) gotaP(a + .4 + k * .55, .6); }); theme(E, CBEXP.gotea + .4, CBEXP.lineas - .2, { drums: false, chords: false, box: true, v: .35, up: -1 });
  at(CBEXP.lineas - .2, a => clicCentralCB(a, 1)); at(CBEXP.nueve + 2.2, a => clicCentralCB(a, .6)); at(CBEXP.entero + .4, a => pad([40, 43, 47], a, 3, .35, 'sawtooth'));
  motivoTP(E, 'beige', CBEXP.expediente - .2, .55); at(CBEXP.expediente + .3, a => paperFlip(a, 1)); at(CBEXP.sifon + .2, a => paperFlip(a, .8)); motivoTP(E, 'secamanos', CBEXP.nobebe - .2, .5);
  at(CBEXP.empleados + .2, a => clicCentralCB(a, .5)); motivoTP(E, 'lina', CBEXP.cadauno - .2, .4); theme(E, CBEXP.moje, CBEXP.presion + .6, { drums: false, hats: true, chords: true, v: .35 });
  at(CBEXP.presion + .3, a => tone(1400, a, .7, .02, 'sine', 2100)); motivoTP(E, 'lina', CBEXP.nopuedo - .3, .35); at(CBEXP.suboyo + .2, a => spyChord(a, .5, 1.6)); at(CBEXP.siempre + 1.2, a => gotaP(a, .8));
  motivoTP(E, 'secamanos', CBEXP.paraeso - .2, .6); at(CBEXP.paraeso + .5, a => secadorAP(a, 1.4, .4)); at(CBEXP.beige + .2, a => paperFlip(a, 1)); villain(E, CBEXP.beige + .4, CBEXP.llevado - .2, .22); at(CBEXP.bares + .7, a => ticManometroCB(a, 3, .6));
  at(CBEXP.baja + 1.6, a => copasSndCB([88, 84, 79, 76, 72, 67], a, .5, .18)); at(CBEXP.vaso + .2, a => cloth(a, .5, .7)); at(CBEXP.vaso + .8, a => tintineoCB(a, .9));
  at(CBEXP.sirviendo + .3, a => spyChord(a, .7, 2.2)); theme(E, CBEXP.sirviendo + .5, CBEXP.aparte, { drums: false, chords: true, box: true, v: .4 });
  temaRosaTP(E, CBEXP.aparte + .4, CBEXP.END - .4, { v: .4, strings: true, vel: .9 }); at(CBEXP.bajo + 1.2, a => { mbox(77, a, .5); mbox(72, a + .6, .4); });
  /* LOS PREPARATIVOS: la marcha de A.L.M.A.; la llave; Severino; Fermín y Lina (el chubasquero rosa); la Tetera en la rueda; anochece */
  at(CBPRE.llave + .4, a => { creak(a, .5); for (let k = 0; k < 3; k++) noiseHit(a + .3 + k * .12, .03, { type: 'bandpass', f: 2200, q: 3, vol: .04 }); }); marchaALMA(E, CBPRE.A + .4, CBPRE.punta, { v: .6 }); motivoTP(E, 'severino', CBPRE.nervioso, .3);
  at(CBPRE.punta + .4, a => ferminNotasCB(a, 8, .7)); at(CBPRE.chubasquero + 1.2, a => cloth(a, .7, .8)); at(CBPRE.rosa + .4, a => pad([65, 69, 72], a, 3.4, .35));
  at(CBPRE.damelo + .4, a => { for (let k = 0; k < 6; k++) mbox([79, 83, 86, 84, 83, 79][k], a + k * .25, .55); ferminNotasCB(a + .1, 6, .45); pad([67, 71, 74], a, 3, .3); cloth(a + 1.4, .6, .6); });
  marchaALMA(E, CBPRE.tetera + .2, CBPRE.anochece, { v: .6 }); at(CBPRE.rueda + 1.2, a => creak(a, .5)); at(CBPRE.anochece + .2, a => { pad([40, 47, 52], a, 3.2, .4); for (let k = 0; k < 3; k++) tone(1800, a + .6 + k * .5, .3, .006, 'sine'); });
  /* LA NOCHE DE LAS BURBUJAS: la fiesta como si nada; Lola; el Gran Sifón (zumbido); el Conde baja; el vals entero; el PSSHH y el enjambre; las burbujas que cogen gente una a una; la llave; el géiser;
     los PLOP y las caídas; «¡Vulgares!»; sube con el racimo; Lina desde arriba; el Barón; todos de espaldas; el secador; esponjoso; la burbuja rezagada; «¡Bajo!» */
  marchaMO(E, CBNOC.plaza + .2, CBNOC.arriba - .2, .22); at(CBNOC.arriba - .3, a => noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .05 }));
  /* Nochevieja: las doce campanadas del reloj del Ayuntamiento mientras el Gran Sifón asoma, y vítores; el Conde entra con «Feliz Año Nuevo» */
  at(CBNOC.arriba + .6, a => campanadasTP(a, 12, .7)); at(CBNOC.arriba + .6 + 12 * .22 + .3, a => vitoresTP(a, 1.6, .45));
  at(CBNOC.sifon, a => { zumbidoCB(a, CBNOC.sube - CBNOC.sifon + 3, 1); pad([28, 35, 40], a, 7, .35, 'sawtooth'); whoosh(a + .6, 2.4, .35, 300, 900); }); at(CBNOC.sifon + 1.2, a => rumorMO(a, 2.4, .8));
  at(CBNOC.baja, a => { burbujaNaceCB(a, .9, 300); whoosh(a, 2.6, .5, 1200, 400); tintineoCB(a + 2.7, .6); }); temaCondeCB(E, CBNOC.baja + .4, CBNOC.vulgares, { v: .5 });
  at(CBNOC.palanca + .3, a => psshCB(a, 1.2, 1.2)); S(CBNOC.enjambre, 30, .09, (a, k) => burbujaNaceCB(a + hsh(k, 11) * .06, .6, 480 + hsh(k, 12) * 700));
  for (const [t, f] of [[CBNOC.cogido - .3, 240], [CBNOC.floto - .3, 260], [CBNOC.planta - .3, 300], [CBNOC.suben + .1, 250], [CBNOC.suben + .55, 280], [CBNOC.suben + 1.0, 230]]) at(t, a => { burbujaNaceCB(a, 1, f); tone(f * 2, a + .1, .5, .02, 'sine', f * 3.2); });
  at(CBNOC.planta + .7, a => { tone(1318, a, 1.2, .025, 'sine'); tone(988, a + .18, 1.4, .02, 'sine'); }); at(CBNOC.suben + .7, a => selloJ(a, .8));
  at(CBNOC.llave, a => { creak(a, .8); creak(a + .4, .6); for (let k = 0; k < 6; k++) noiseHit(a + k * .09, .03, { type: 'bandpass', f: 2200, q: 3, vol: .05 }); }); at(CBNOC.geiser, a => geiserCB(a, 4.5, 1.2));
  S(CBNOC.plops, 8, .3, (a, k) => { plopCB(a + hsh(k, 13) * .15, .9); thump(a + .25, .4, 110); if (k % 2) splash(a + .3, .4); }); at(CBNOC.ducha + .6, a => { tone(2600, a, .08, .035, 'square'); tone(1300, a + .08, .2, .03, 'sine'); });
  at(CBNOC.altas + .2, a => copasSndCB([76, 79, 83, 88, 91, 95], a, .4, .2)); at(CBNOC.vulgares + .2, a => { siseoCB(a, .9, .7); copasSndCB([75, 76, 82, 83], a, .5, .02); });
  at(CBNOC.sube, a => { whoosh(a, 2.2, .7, 400, 1600); for (let k = 0; k < 8; k++) burbujaNaceCB(a + k * .2, .5, 300 + k * 60); }); at(CBNOC.sube + 1.5, a => zumbidoCB(a, CBNOC.END - CBNOC.sube + 4, .5));
  motivoTP(E, 'lina', CBNOC.seca - .2, .4); motivoTP(E, 'secamanos', CBNOC.baron + .3, .6); at(CBNOC.vuelta, a => { rumorMO(a, 2, .7); for (let k = 0; k < 12; k++) stepTap(a + k * .17, .3, 1100); });
  at(CBNOC.sopla, a => { whoosh(a, 3.2, 1.2, 300, 1200); secadorAP(a, 3.2, 1); }); at(CBNOC.esponjoso + 1.5, a => { for (let k = 0; k < 4; k++) mbox([79, 83, 86, 84][k], a + k * .12, .45); }); at(CBNOC.cuac + .3, a => quack(a, .6, 300));
  at(CBNOC.burbuja + .4, a => { burbujaNaceCB(a, 1.1, 260); whoosh(a + .2, 2, .5, 300, 1200); }); theme(E, CBNOC.burbuja + .6, CBNOC.arriba2, { drums: false, chords: false, box: true, v: .4, up: 2 });
  at(CBNOC.arriba2 + .2, a => whoosh(a, 2.4, .4, 400, 1400));
  /* LA SUBIDA: solo la nana (empieza en «¡Bajo!» y entra en el cielo); el ovillo de Fermín; Botones; la red; el racimo */
  nanaCB(E, CBNOC.arriba2 + .2, CBSUB.racimo + 3, { v: .55, lina: CBSUB.mirame + .3, fermin: CBSUB.nomires + .4 });
  at(CBSUB.ovillo + .5, a => ferminNotasCB(a, 2, .4)); at(CBSUB.nube + .8, a => tone(1318, a, 1.2, .018, 'sine')); at(CBSUB.lina + .4, a => copasSndCB([88, 91], a, .3, .1));
  S(CBSUB.red + .4, 5, .8, (a, k) => { tone(900 + k * 60, a, .18, .012, 'sine', 1150 + k * 60); noiseHit(a + .1, .04, { type: 'bandpass', f: 1500 + k * 200, q: 4, vol: .03 }); }); at(CBSUB.racimo - 2, a => zumbidoCB(a, CBBAN.A - CBSUB.racimo + 2.5, .8));
  /* LA BANDEJA: el viento y el zumbido; la bienvenida (el vals en caja); «A.L.M.A.»; ¡CUIDADO! JEFE; tres asaltos de «Sesenta bares» con cada golpe; la palanca de toda la nave; CONTINUE? y silencio */
  at(CBBAN.cubierta, a => { vientoCB(a, 3.5, 1); zumbidoCB(a, CBBAN.cuidado - CBBAN.cubierta + 1.5, .9); }); temaCondeCB(E, CBBAN.bienvenido, CBBAN.alma, { box: true, v: .35 }); at(CBBAN.bienvenido - .2, a => copasSndCB([76, 79, 83, 88], a, .5, .06));
  at(CBBAN.alma + .2, a => spyChord(a, .6, 1.6)); at(CBBAN.cuidado, a => sirenaJefeCB(a, 1)); at(CBBAN.cuidado + 2, a => ticManometroCB(a, 4, .8));
  jefeCB(E, CBBAN.cuidado + .4, CBBAN.escudo, { asalto: 1, v: .8 });
  at(CBBAN.chorro1, a => { psshCB(a, .9, 1.1); splash(a + .35, 1); }); at(CBBAN.mojado + .2, a => { cloth(a, .5, .6); for (let k = 0; k < 3; k++) gotaP(a + .3 + k * .25, .6); });
  at(CBBAN.boing1, a => boingCB(a, 1, 220)); at(CBBAN.boing2, a => boingCB(a, 1.1, 260)); at(CBBAN.paf, a => golpeSndCB(a, 1, 90)); at(CBBAN.zas, a => golpeSndCB(a, 1, 80)); at(CBBAN.pum, a => golpeSndCB(a, 1.2, 65));
  at(CBBAN.sombrero, a => { whoosh(a, 1.2, .9, 400, 2600); whoosh(a + 1.2, 1, .7, 2600, 400); }); at(CBBAN.monoculo + .1, a => { tintineoCB(a, 1.1); ticManometroCB(a + .3, 5, .7); siseoCB(a + .2, .6, .6); });
  at(CBBAN.chorro2, a => { psshCB(a, .9, 1.1); splash(a + .4, .9); }); at(CBBAN.rueda, a => { cloth(a, .4, .8); cloth(a + .35, .4, .7); thump(a + .7, .4, 120); }); at(CBBAN.siseo1, a => { siseoCB(a, 1.2, 1); ticManometroCB(a + .3, 3, .6); });
  jefeCB(E, CBBAN.escudo, CBBAN.treinta, { asalto: 2, v: .8 });
  at(CBBAN.escudo, a => { burbujaNaceCB(a, 1.2, 200); pad([76, 79, 83], a, 4, .4, 'sine'); }); at(CBBAN.rebote1, a => { whoosh(Math.max(0, a - .15), .2, .6, 500, 2400); boingCB(a, .9, 300); }); at(CBBAN.rebote2, a => { whoosh(Math.max(0, a - .15), .2, .6, 500, 2400); boingCB(a, .9, 330); });
  at(CBBAN.sacude, a => { for (let k = 0; k < 12; k++) { noiseHit(a + k * .09, .05, { type: 'bandpass', f: 1600 + hsh(k, 5) * 800, q: 1, vol: .06 }); gotaP(a + .05 + k * .09, .3); } quack(a + 1.1, .5, 320); });
  at(CBBAN.ploc, a => { burbujaRevientaCB(a, 1.4, 600); golpeSndCB(a + .05, .9, 90); }); S(CBBAN.lluvia, 20, .12, (a, k) => burbujaNaceCB(a + hsh(k, 17) * .06, .6, 420 + hsh(k, 18) * 800)); S(CBBAN.lluvia, 3, .8, a => psshCB(a, .35, .7));
  S(CBBAN.ciego + .2, 5, .25, (a, k) => burbujaRevientaCB(a, .8, 700 + k * 120)); at(CBBAN.chof, a => { splash(a, 1.1); thump(a + .05, .6, 100); });
  S(CBBAN.abanico, 3, .5, (a, k) => { psshCB(a, .5, .9); splash(a + .3, .5); }); at(CBBAN.furia, a => { siseoCB(a, 1.4, 1); for (let k = 0; k < 10; k++) burbujaNaceCB(a + k * .07, .5, 600 + k * 70); copasSndCB([75, 76, 82, 83], a, .5, .02); });
  at(CBBAN.barrido1, a => { psshCB(a, 1.3, 1.2); whoosh(a + .2, 1.2, .6, 600, 1800); splash(a + .8, .7); }); at(CBBAN.barrido2, a => { psshCB(a, 1.2, 1.2); whoosh(a + .2, 1.1, .6, 1800, 600); splash(a + .7, .7); });
  at(CBBAN.escora, a => { creak(a, 1); tone(60, a, 1.8, .06, 'sawtooth', 50); noiseHit(a + .3, 1.4, { type: 'bandpass', f: 900, f2: 500, q: 1, vol: .06, atk: .3 }); }); at(CBBAN.resbala, a => { noiseHit(a, 1.4, { type: 'bandpass', f: 1200, f2: 700, q: 1, vol: .08, atk: .1 }); thump(a + 1.5, .7, 90); clang(a + 1.5, .4); });
  at(CBBAN.levanta, a => { burbujaNaceCB(a, 1.2, 220); whoosh(a, 1.6, .6, 300, 900); }); at(CBBAN.pincha, a => { psshCB(a, .4, .9); burbujaRevientaCB(a + .25, 1.3, 500); });
  at(CBBAN.cae, a => { whoosh(a, 1.5, .8, 1800, 300); quack(a + .2, .7, 300); }); at(CBBAN.boing3, a => { boingCB(a, 1.3, 180); tone(220, a, .5, .04, 'triangle', 180); }); at(CBBAN.kapow - .3, a => whoosh(a, .35, 1, 400, 3000));
  at(CBBAN.kapow, a => { golpeSndCB(a, 1.4, 60); boom(a + .02, .5); siseoCB(a + .1, 1.2, 1.1); }); at(CBBAN.siseo2, a => { siseoCB(a, 1.4, 1); ticManometroCB(a + .2, 4, .7); });
  jefeCB(E, CBBAN.treinta + .2, CBBAN.sesenta, { asalto: 3, v: .8 });
  at(CBBAN.doble, a => { psshCB(a, 1.4, 1.3); psshCB(a + .08, 1.4, .9); splash(a + .5, 1); }); at(CBBAN.giro, a => { whoosh(a, 1.2, 1, 300, 1800); cloth(a, 1, 1); noiseHit(a + .3, .8, { type: 'highpass', f: 3000, vol: .06, atk: .1 }); });
  at(CBBAN.bola, a => { boingCB(a, 1, 260); whoosh(a + .2, 1, .6, 400, 1600); burbujaRevientaCB(a + 1.3, 1.2, 400); siseoCB(a + 1.35, .6, .8); });
  at(CBBAN.malla, a => { for (let k = 0; k < 6; k++) { tone(1800 + hsh(k, 21) * 1500, a + k * .04, .25, .03, 'triangle'); noiseHit(a + k * .04, .03, { type: 'bandpass', f: 3000, q: 3, vol: .06 }); } });
  S(CBBAN.combo2, 4, .5, (a, k) => golpeSndCB(a + (k === 3 ? .1 : 0), 1 + k * .1, 90 - k * 8)); at(CBBAN.siseo3, a => { siseoCB(a, 1.6, 1.1); ticManometroCB(a + .2, 5, .8); });
  at(CBBAN.sesenta, a => pad([28, 35], a, CBBAN.granchorro - CBBAN.sesenta + 1, .5, 'sawtooth')); at(CBBAN.grito + .2, a => siseoCB(a, .8, .8));
  at(CBBAN.palanca, a => { creak(a, 1.2); thump(a + 1.2, 1, 60); noiseHit(a + 1.2, .15, { type: 'bandpass', f: 500, q: 2, vol: .15 }); zumbidoCB(a, 6, 1.4); });
  at(CBBAN.granchorro, a => { psshCB(a, 2.6, 1.4); noiseHit(a, 2.6, { type: 'lowpass', f: 300, f2: 1200, vol: .2, brown: true, atk: .3 }); whoosh(a, 2.2, 1.4, 300, 2800); splash(a + .5, 1.2); });
  at(CBBAN.granchorro + 1.0, a => { thump(a, 1.2, 70); clang(a, .7); quack(a, .8, 280); }); at(CBBAN.colgado, a => { vientoCB(a, 4, 1); creak(a + .6, .6); });
  /* CONTINUE? 9… 8…: silencio de música; solo el viento, el zumbido y una cuenta de 8 bits apenas audible */
  at(CBBAN.continue, a => { vientoCB(a, 6, .8); zumbidoCB(a, CBVAS.sirvame - CBBAN.continue, .55); }); S(CBBAN.continue + .2, 7, .8, a => tone(1760, a, .04, .008, 'square'));
  /* UN VASO: trepa empapado; saca el vaso (tintineo); camina con el viento; «Sírvame»; las manos tiemblan (el vals en caja, despacio); el PSSHH largo con la espuma y la aguja; SIN GAS; el trago; la nana; la nave baja */
  at(CBVAS.trepa + .3, a => { cloth(a, .8, .7); for (let k = 0; k < 5; k++) gotaP(a + .4 + k * .4, .5); for (let k = 0; k < 4; k++) stepTap(a + 1.2 + k * .4, .4, 1200); creak(a + 1.8, .4); });
  at(CBVAS.saca + .3, a => cloth(a, .6, .8)); at(CBVAS.saca + 1.1, a => tintineoCB(a, 1)); at(CBVAS.camina, a => { vientoCB(a, 3, .7); for (let k = 0; k < 6; k++) { stepTap(a + .2 + k * .42, .5, 700); noiseHit(a + .22 + k * .42, .06, { type: 'bandpass', f: 1200, q: .8, vol: .04 }); } });
  at(CBVAS.tiemblan + .2, a => { for (let k = 0; k < 7; k++) copaSndCB([88, 91, 86][k % 3], a + hsh(k, 23) * 2.2, .22); }); temaCondeCB(E, CBVAS.tiemblan + .3, CBVAS.singas, { box: true, v: .45, vel: .8 });
  at(CBVAS.sirve, a => { psshCB(a, 2.0, 1.0); espumaSndCB(a + .5, 6, .8); ticManometroCB(a + .4, 6, .5); }); at(CBVAS.rebosa, a => { psshCB(a, 3.6, .8); espumaSndCB(a, 4, 1); for (let k = 0; k < 8; k++) gotaP(a + .6 + k * .4, .4); ticManometroCB(a + 1.2, 5, .5); });
  at(CBVAS.singas, a => { siseoCB(a, 1.4, .6); thump(a + 1.2, .5, 140); noiseHit(a + 1.2, .05, { type: 'bandpass', f: 1800, q: 2, vol: .08 }); copaSndCB(88, a + 1.6, .4); });
  at(CBVAS.bebe + .3, a => tragoCB(a, 1)); at(CBVAS.cuac + .4, a => quack(a, .6, 300)); motivoTP(E, 'lina', CBVAS.buena - .1, .3);
  nanaCB(E, CBVAS.esperando + .3, CBBAJ.planea + 1, { v: .5 }); at(CBVAS.bajan + .3, a => { whoosh(a, 2.5, .4, 900, 300); for (let k = 0; k < 6; k++) tone(900 + k * 40, a + k * .4, .18, .01, 'sine', 700); }); at(CBVAS.bajan + .5, a => desinflaCB(a, 9, .8));
  at(CBVAS.desciende, a => zumbidoCB(a, CBBAJ.playa - CBVAS.desciende + 2, .6, true));
  /* LA BAJADA: el mar al amanecer; la nave se posa; Lina planea; los PLOP de la aguja; el tema de Ramiro en caja; «Y aguja»; el Conde flota (su primer acorde mayor); el tema de Rosa; «se le sirve»: el vals en mayor, en caja */
  at(CBBAJ.playa + .4, a => { noiseHit(a, 3, { type: 'lowpass', f: 300, f2: 120, vol: .18, brown: true, atk: .6 }); splash(a + 1.2, 1); creak(a + 2, .8); gull(a + .8, .7); gull(a + 2.6, .5); });
  at(CBBAJ.planea, a => { whoosh(a, 2.4, .5, 900, 300); cloth(a + .3, .8, .5); noiseHit(a + 2.3, .12, { type: 'lowpass', f: 600, vol: .08, brown: true }); });
  for (const [t, f, th] of [[CBBAJ.pincha1 + .2, 800, .5], [CBBAJ.pincha2, 900, .4], [CBBAJ.pincha3, 850, .4]]) at(t, a => { burbujaRevientaCB(a, 1.1, f); thump(a + .3, th, 130); });
  S(CBBAJ.pincha4, 4, .35, (a, k) => { burbujaRevientaCB(a, 1, 780 + k * 90); thump(a + .3, .4, 130); }); at(CBBAJ.pincha4 + .9, a => tone(1318, a, 1, .02, 'sine')); at(CBBAJ.pincha4 + 1.5, a => selloJ(a, .6));
  theme(E, CBBAJ.pincha1 + .4, CBBAJ.escudo, { drums: false, chords: true, box: true, v: .4, up: 3 }); motivoTP(E, 'lina', CBBAJ.aguja + .2, .5); at(CBBAJ.aguja + .4, a => tone(4200, a, .06, .02, 'sine'));
  at(CBBAJ.resbala, a => { noiseHit(a, 1.8, { type: 'bandpass', f: 1000, f2: 600, q: 1, vol: .07, atk: .2 }); splash(a + 2.0, 1.2); bubbles(a + 2.2, 1.2, .5); }); at(CBBAJ.flota + .3, a => { for (let k = 0; k < 3; k++) noiseHit(a + k * .6, .3, { type: 'bandpass', f: 600, q: .8, vol: .035, atk: .1 }); });
  at(CBBAJ.floto + .5, a => { copaSndCB(88, a, .5); pad([64, 68, 71], a, 4, .5); }); temaRosaTP(E, CBBAJ.rosa + .3, CBBAJ.sesirve - .2, { v: .45, strings: true });
  at(CBBAJ.preciosas + 2.2, a => { burbujaRevientaCB(a, .6, 1100); copaSndCB(91, a + .05, .35); }); temaCondeCB(E, CBBAJ.sesirve + .3, CBBAJ.END, { box: true, mayor: true, v: .45 });
  /* LA CUARTA SILLA: el mar y una nota grave; el acorde de la Junta al nombrarla; una copa en «pedirá con gas»; una ola */
  at(CBSIL.sentados + .4, a => tone(NT(28), a, 4.5, .11, 'triangle', null, AU.bM)); at(CBSIL.tres + .3, a => organ([48, 51, 55], a, 3.6, .4)); at(CBSIL.silla + .2, a => tone(NT(28), a, 4, .1, 'triangle', null, AU.bM));
  at(CBSIL.pedira + 2.6, a => { copaSndCB(88, a, .45); organ([43, 47, 50], a, 3, .2); }); at(CBSIL.mar + .2, a => { noiseHit(a, 2.4, { type: 'bandpass', f: 400, q: .6, vol: .08, atk: 1, brown: true }); gull(a + 1, .5); });
  /* EPÍLOGO: el cha-cha-chá en mi mayor; la cola de niños y sus vasos; el PSSHH del servicio; doce bares; el barquito; la burbuja de Fermín; «Del estanque»; la burbuja que sube al sol y revienta; el Conde sonríe (el vals en caja, mayor) */
  temaCondeCB(E, CBEPI.A + .4, CBEPI.sube - .2, { mayor: true, chacha: true, v: .55 }); at(CBEPI.cola + .6, a => risasJ(a, 2, .3)); S(CBEPI.cola + .4, 3, .9, (a, k) => tintineoCB(a + hsh(k, 29) * .3, .4));
  at(CBEPI.sirve + .2, a => { psshCB(a, .9, .9); espumaSndCB(a + .5, 1.6, .5); }); at(CBEPI.sirve + 1.1, a => vitoresTP(a, 1, .3)); at(CBEPI.doce + .4, a => ticManometroCB(a, 2, .5));
  at(CBEPI.barquito + .4, a => { splash(a, .4); copaSndCB(83, a + .3, .35); }); at(CBEPI.pruebo + .2, a => ferminNotasCB(a, 4, .5)); at(CBEPI.burbuja + .4, a => { burbujaNaceCB(a, 1, 500); whoosh(a + .1, 1, .3, 300, 900); burbujaRevientaCB(a + 1.6, .7, 900); });
  at(CBEPI.estanque + .9, a => quack(a, .5, 300)); at(CBEPI.sube + .2, a => { burbujaNaceCB(a, .9, 400); copasSndCB([64, 68, 71, 76, 80, 83, 88], a + .3, .5, .3); });
  at(CBEPI.ooh, a => rumorMO(a, 1.6, .5)); at(CBEPI.revienta + .3, a => { burbujaRevientaCB(a, 1.2, 1200); copasSndCB([88, 92, 95, 99, 100], a + .05, .45, .05); });
  temaCondeCB(E, CBEPI.revienta + .6, CBEPI.END, { box: true, mayor: true, v: .5 });
  /* LA JUNTA: el órgano; la pausa; «Viene»; el cajón */
  villain(E, CBJUN.A + .3, CBJUN.sinbarE, .3); villain(E, CBJUN.limpien, CBJUN.cajon - .2, .3); at(CBJUN.viene2 + .4, a => { organ([43, 47, 50, 55], a, 3, .4); tri(31, a, 2.6, .5); }); at(CBJUN.cajon + .2, a => cajonSndCB(a, 1));
  /* CARTEL: el PSSHH y el tema de Ramiro con batería; las burbujas; una revienta */
  at(CBCAR.A + .3, a => psshCB(a, .7, .9)); theme(E, CBCAR.A + 1.0, CBCAR.END - 1.6, { drums: true, chords: true, v: .78 }); S(CBCAR.A + 1.2, 12, .5, (a, k) => burbujaNaceCB(a + hsh(k, 31) * .2, .35, 500 + hsh(k, 32) * 900));
  at(CBCAR.END - 3.2, a => burbujaRevientaCB(a, .9, 1100)); at(CBCAR.END - 1.6, a => spyChord(a, .9, 2.2));
  return E; }
function filmAudioInitCB() { AU.vol = 2.9;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('plaza', AU.brown, 'bandpass', 380, .7);
  auBed('mar', AU.brown, 'bandpass', 300, .5); auBed('viento', AU.white, 'bandpass', 900, .5); auBed('agua', AU.white, 'bandpass', 1800, .5); auBed('gas', AU.white, 'bandpass', 5200, 2); }
function lugarCB(t) { const L = [[CBCLB.END, 'club'], [CBTTL.END, 'tit'], [CBFIE.END, 'plaza'], [CBGAS.sisea, 'plaza'], [CBGAS.END, 'plazaGas'], [CBTAR.END, 'rio'], [CBEXP.END, 'interior'], [CBPRE.END, 'plazaTarde'],
    [CBNOC.geiser, 'plazaNoche'], [CBNOC.END, 'plazaMojada'], [CBSUB.END, 'cielo'], [CBVAS.END, 'cubierta'], [CBBAJ.END, 'playa'], [CBSIL.END, 'playaSola'], [CBEPI.END, 'plaza'], [CBJUN.END, 'club']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
/* los ambientes, muy por debajo de la música (la lección de «¿Truco o pato?») */
const AMB_CB = .12;
function filmBedsCB(t, n) { const P = lugarCB(t), k = AMB_CB, plaza = P.startsWith('plaza'), ola = .6 + .4 * Math.sin(t * .9);
  bedSet('hiss', .003 * k, n); bedSet('room', ((P === 'club' || P === 'interior') ? .05 : 0) * k, n);
  bedSet('gente', (P === 'plaza' ? .05 : P === 'plazaGas' || P === 'plazaTarde' ? .035 : P === 'plazaNoche' ? .04 : P === 'plazaMojada' ? .025 : 0) * k, n); bedSet('plaza', (plaza ? .04 : 0) * k, n);
  bedSet('mar', (P === 'playa' ? .09 * ola : P === 'playaSola' ? .2 * ola : P === 'cielo' ? .02 : 0) * k, n);
  bedSet('viento', (P === 'cubierta' ? .045 : P === 'cielo' ? .04 : P === 'playa' || P === 'playaSola' ? .02 : P === 'plazaNoche' || P === 'plazaMojada' ? .012 : 0) * k, n);
  bedSet('agua', (P === 'rio' ? .05 : P === 'plazaMojada' ? .04 : plaza ? .018 : 0) * k, n); bedSet('gas', (P === 'plazaGas' ? .03 : P === 'rio' ? .02 : 0) * k, n); }
