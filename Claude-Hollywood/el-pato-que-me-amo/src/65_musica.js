/* =====================================================================
   EL PATO QUE ME AMÓ · LA MÚSICA Y EL FOLEY
   · el timbre de baquelita (dos campanillas a 20 golpes por segundo, en ráfagas de un segundo), el tono de marcar, el disco que gira,
     el clic de colgar y el «ocupado»;
   · el tema de la centralita: un vals lento en la menor sobre el tono de línea (350 + 440 Hz), con el timbre como percusión; en la mayor,
     y con las campanillas limpias, cuando la enchufan en Almagre;
   · el tema de Rosa (vals en fa, de ¿Truco o pato?) en caja de música mientras duda y entero, con cuerdas, en «desde la primera lluvia»;
   · el tema de espías de Ramiro, roto (caja de música) en la deducción y con batería en la carrera; la marcha de A.L.M.A. bajo la lluvia;
   · el motivo de Lina (caja de música) y el de Fermín (dos notas nerviosas) que se mezclan al final; el swing de Teo y Valeria; Lola.
   ===================================================================== */
function timbrePQ(at, v = 1, rafagas = 2) { for (let r = 0; r < rafagas; r++) { const a0 = at + r * 2.0; for (let k = 0; k < 20; k++) { const f = k % 2 ? 1980 : 2420; tone(f, a0 + k * .05, .07, .028 * v, 'sine', f * .97); } noiseHit(a0, .9, { type: 'bandpass', f: 2200, q: 1.5, vol: .012 * v, atk: .02 }); } }
function tonoLineaPQ(at, dur, v = 1) { tone(350, at, dur, .012 * v, 'sine'); tone(440, at, dur, .012 * v, 'sine'); }
function discoPQ(at, n = 6, v = 1) { for (let k = 0; k < n; k++) { const a0 = at + k * .7, m = 3 + Math.floor(hsh(k, at) * 6); noiseHit(a0, .08, { type: 'bandpass', f: 1800, q: 2, vol: .04 * v }); for (let i = 0; i < m; i++) stepTap(a0 + .25 + i * .09, .5 * v, 2200); } }
function colgarPQ(at, v = 1) { thump(at, .4 * v, 260); noiseHit(at, .06, { type: 'bandpass', f: 1600, q: 2, vol: .06 * v }); }
function ocupadoPQ(at, n = 3, v = 1) { for (let k = 0; k < n; k++) tone(480, at + k * .5, .25, .03 * v, 'square'); }
function clicPQ(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 2600, q: 3, vol: .05 * v }); tone(1200, at, .05, .02 * v, 'square'); }
function campanillaPQ(n, at, v = 1) { const f = NT(n); for (const [m, a, d] of [[1, .05, 1.6], [2.4, .02, .9], [4.1, .008, .5]]) tone(f * m, at, d, a * v, 'sine', undefined, AU.bM); }
/* el tema de la centralita: vals lento (la menor; o la mayor) */
const CV_Q = 60 / 72, CV_MEL = [[0, 69, 1], [1, 72, 1], [2, 76, 1], [3, 74, 2], [5, 72, 1], [6, 71, 2], [8, 69, 1], [9, 67, 1], [10, 64, 2]], CV_MELM = [[0, 69, 1], [1, 73, 1], [2, 76, 1], [3, 78, 2], [5, 76, 1], [6, 74, 2], [8, 73, 1], [9, 71, 1], [10, 69, 2]],
  CV_B = [33, 29, 31, 28], CV_CH = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]], CV_CHM = [[57, 61, 64], [54, 57, 61], [55, 59, 62], [52, 56, 59]];
function temaClavijaPQ(E, a, b, o = {}) { const q = CV_Q / (o.vel ?? 1), v = o.v ?? 1, M = o.mayor ? CV_MELM : CV_MEL, CH = o.mayor ? CV_CHM : CV_CH;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const i = bar % 4;
    E.push([t0, at => tri(CV_B[i] - 12, at, q * 1.6, .7 * v)]); for (const k of [1, 2]) if (t0 + k * q < b) E.push([t0 + k * q, at => { for (const n of CH[i]) lead(n, at, q * .5, .07 * v, 'triangle'); }]);
    if (o.linea !== false && bar % 2 === 0) E.push([t0, at => tonoLineaPQ(at, q * 5.8, .6 * v)]);
    if (o.timbre && bar % 4 === 0) E.push([t0, at => timbrePQ(at, .25 * v, 1)]);
    for (const [s, n, d] of M) { if (Math.floor(s / 3) !== i) continue; const at0 = t0 + (s % 3) * q; if (at0 < b) E.push([at0, o.campanillas ? (at => campanillaPQ(n, at, .8 * v)) : (at => mbox(n, at, .8 * v))]); } } }
/* el motivo de Fermín (dos notas nerviosas) y el de Lina a la vez: los dos en caja de música */
function duoLinaFerminPQ(E, a, v = 1) { for (let k = 0; k < 6; k++) E.push([a + k * .3, at => mbox([79, 83, 86, 84, 83, 79][k], at, .6 * v)]); for (let k = 0; k < 10; k++) E.push([a + .15 + k * .18, at => mbox(k % 2 ? 72 : 73, at, .3 * v)]); E.push([a, at => pad([67, 71, 74], at, 3, .3 * v)]); E.push([a + 2.2, at => { for (const n of [72, 76, 79, 84]) mbox(n, at + (n - 72) * .03, .7 * v); }]); }
function filmEventsPQ() {
  const E = [], at = (t, f) => E.push([t, f]), lluvia = () => { };
  /* PRÓLOGO: el órgano de Sinergia; las ruedas de la centralita; sus pilotos; el cajón */
  villain(E, QPRO.A + .4, QPRO.cajon, .35); at(QPRO.A + .6, a => { for (let k = 0; k < 14; k++) noiseHit(a + k * .22, .1, { type: 'bandpass', f: 500 + hsh(k, 1) * 300, q: 2, vol: .03 }); });
  at(QPRO.pongo, a => tonoLineaPQ(a, 1.4, .8)); at(QPRO.luces + .4, a => { clicPQ(a, 1); tone(880, a + .05, .4, .03, 'sine', 1320); tone(1320, a + .3, .5, .03, 'sine'); }); at(QPRO.paso, a => tonoLineaPQ(a, 2, .7));
  at(QPRO.cajon + .2, a => { noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .1 }); thump(a + .25, .7, 90); });
  /* TÍTULOS: el timbre en la oscuridad, el auricular que se levanta, el tema de Ramiro en caja de música */
  at(QTTL.A + .8, a => timbrePQ(a, 1.1, 2)); at(QTTL.A + 4.7, a => { clicPQ(a, 1.2); tonoLineaPQ(a + .1, 1.6, .9); }); theme(E, QTTL.A + 6.2, QTTL.END - .3, { drums: false, chords: true, box: true, v: .6 });
  /* LA PLAZA: la marcha del alcalde; el aplauso; la funda; el disco; el timbre; las risas; el motivo de Lina */
  marchaMO(E, QPLA.A + .4, QPLA.aplauso, .45); at(QPLA.aplauso, a => vitoresTP(a, 2.2, .8)); motivoTP(E, 'tarifa', QPLA.tarifa, .5); at(QPLA.presenta + .4, a => cloth(a, 1.4, 1.2)); at(QPLA.buenos, a => tonoLineaPQ(a, 1.2, .6));
  at(QPLA.marca + .2, a => discoPQ(a, 2, 1)); at(QPLA.marca + 1.6, a => timbrePQ(a, .9, 1)); at(QPLA.fermin - .1, a => clicPQ(a, 1)); at(QPLA.risas, a => vitoresTP(a, 1.8, .5)); motivoTP(E, 'lina', QPLA.lina - .2, .4); at(QPLA.cuac, a => quack(a, .5, 300));
  /* LA TERRAZA: el swing de Teo y Valeria con el mar; el disco */ motivoTP(E, 'teo', QBRU.A + .6, .6); motivoTP(E, 'valeria', QBRU.cena, .5); at(QBRU.descuelga + .2, a => { clicPQ(a, 1); discoPQ(a + .3, 3, .9); });
  /* LA CABINA: el motivo de Lina; el timbre; la voz al otro lado; el corazón */ motivoTP(E, 'lina', QCAB.pasa, .45); at(QCAB.ring, a => timbrePQ(a, 1, 2)); at(QCAB.diga - .2, a => clicPQ(a, 1)); at(QCAB.cuelga + .1, a => { colgarPQ(a, 1); ocupadoPQ(a + .4, 3, .7); });
  at(QCAB.yo, a => { for (let k = 0; k < 6; k++) mbox([76, 79, 83, 86, 83, 79][k], a + k * .14, .6); pad([64, 67, 71], a, 3, .3); });
  /* A.L.M.A.: el timbre; la voz de Teo; el tema de Rosa en caja de música; la línea ocupada */ at(QALM.ring, a => timbrePQ(a, 1, 1)); at(QALM.cuac0 - .2, a => clicPQ(a, 1)); at(QALM.cuelga, a => colgarPQ(a, 1));
  temaRosaTP(E, QALM.clav, QALM.entra + 1.2, { v: .35 }); at(QALM.ring2, a => timbrePQ(a, .9, 1)); at(QALM.ocupada + .6, a => ocupadoPQ(a, 3, .8)); at(QALM.corta, a => colgarPQ(a, .8));
  /* LA RADIO: el disco; el pop de Lola; la plaza que se gira; la jaula */ at(QRAD.marca + .2, a => discoPQ(a, 3, .9)); at(QRAD.antena, a => { noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .05 }); }); motivoTP(E, 'lola', QRAD.lola, .5);
  at(QRAD.miran, a => rumorMO(a, 1.8, 1)); at(QRAD.cuacL + .2, a => quack(a, .35, 380)); at(QRAD.pato, a => { partyHorn(a); vitoresTP(a + .3, 2, .6); }); temaRosaTP(E, QRAD.jaula, QRAD.END, { v: .3, vel: .9 });
  /* EL ATARDECER: el tema de la centralita, bajito; la nota; el tema de Rosa; Lina se va */ temaClavijaPQ(E, QROS.A + .4, QROS.lee, { v: .55 }); at(QROS.carta + 1.2, a => paperFlip(a, 1)); at(QROS.lee + .6, a => { for (let k = 0; k < 3; k++) noiseHit(a + k * .4, .3, { type: 'bandpass', f: 2200, q: 2, vol: .03 }); });
  temaRosaTP(E, QROS.novoy, QROS.sola, { v: .5, strings: true }); motivoTP(E, 'lina', QROS.ve, .5); temaClavijaPQ(E, QROS.sola, QROS.END, { v: .5, linea: false });
  /* LA CENA: las copas y la araña (un vals de sala: el tema de Rosa con cuerdas, muy bajo); el tema de Ramiro roto en la deducción; el silencio de «Ya» */
  temaRosaTP(E, QCEN.A + .4, QCEN.pausa, { v: .42, strings: true, vel: .95 }); at(QCEN.ella, a => { for (let k = 0; k < 3; k++) noiseHit(a + k * .25, .08, { type: 'bandpass', f: 2800, q: 3, vol: .04 }); });
  at(QCEN.sientan + .4, a => { for (const d of [0, .6]) noiseHit(a + d, .2, { type: 'bandpass', f: 700, q: 1, vol: .06 }); }); theme(E, QCEN.espere, QCEN.cuac, { drums: false, chords: false, box: true, v: .4 }); at(QCEN.cuac, a => quack(a, .8, 300));
  motivoTP(E, 'lina', QCEN.antes, .5); at(QCEN.corren, a => { for (let k = 0; k < 10; k++) stepTap(a + k * .16, .6, 1700); doorSlam(a + 1.8, .4); });
  /* LA NOCHE: la lluvia; el órgano de Sinergia muy bajo; el gancho; la patada que no llega (silencio); la confesión; la llamada */
  villain(E, QNOC.luces, QNOC.gancho + .6, .3); at(QNOC.gancho + .4, a => { whoosh(a, .5, .8, 300, 1800); clicPQ(a + .4, 1.4); noiseHit(a + .5, .4, { type: 'bandpass', f: 180, q: 1, vol: .1, brown: true }); });
  at(QNOC.patada + .3, a => whoosh(a, .8, 1.0, 200, 2400)); theme(E, QNOC.nube, QNOC.donde, { drums: false, chords: false, box: true, v: .4, up: -1 }); temaClavijaPQ(E, QNOC.cuarenta, QNOC.donde, { v: .4, linea: false });
  at(QNOC.llama + .4, a => { clicPQ(a, 1); discoPQ(a + .2, 1, .8); timbrePQ(a + 1.4, .8, 1); }); at(QNOC.cuac, a => quack(a, .6, 300)); at(QNOC.entiendo + 2.0, a => colgarPQ(a, 1)); at(QNOC.corre, a => { for (let k = 0; k < 8; k++) stepTap(a + k * .14, .7, 1600); });
  /* EN PARALELO: la marcha de A.L.M.A. bajo la lluvia; la radio */ marchaALMA(E, QPAR.A + .2, QPAR.END, { v: .55 }); at(QPAR.antena, a => noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .04 }));
  /* LA CABINA: la lluvia y las gotas del paraguas; silencio de música hasta «no se vaya»; el tema de Rosa en caja de música; las campanadas; el tema entero; el timbre; el coche */
  theme(E, QPUE.novaya, QPUE.sombrero, { drums: false, chords: false, box: true, v: .3 }); at(QPUE.sombrero + .4, a => cloth(a, .8, .8)); temaRosaTP(E, QPUE.mintio, QPUE.campanas, { v: .4 });
  at(QPUE.campanas, a => campanadasTP(a, 12, .7)); temaRosaTP(E, QPUE.quiero, QPUE.ring, { v: .6, strings: true }); at(QPUE.cuac2, a => quack(a, .5, 300)); at(QPUE.ring, a => timbrePQ(a, .9, 1)); at(QPUE.coche, a => motorMO(a, 3.0, .9));
  temaRosaTP(E, QPUE.coche + .4, QPUE.END, { v: .5, strings: true });
  /* LA CENTRALITA EN ALMAGRE: el tema de la centralita en la mayor, con campanillas; el enchufe; el timbre; Teo */ temaClavijaPQ(E, QCLV.A + .4, QCLV.enchufa, { v: .55, linea: false }); at(QCLV.enchufa + 1.4, a => { clicPQ(a, 1.3); tone(880, a + .05, .4, .03, 'sine', 1320); tonoLineaPQ(a + .3, 1.6, .8); });
  temaClavijaPQ(E, QCLV.quien, QCLV.END, { v: .7, mayor: true, campanillas: true, linea: false }); at(QCLV.ring, a => timbrePQ(a, .7, 1)); at(QCLV.chef2 + .6, a => vitoresTP(a, 1.4, .3));
  /* EPÍLOGO: la cocina (el swing de Teo y Valeria, la campana del pase); A.L.M.A. (el timbre; el dúo de Lina y Fermín) */
  motivoTP(E, 'teo', QEPI.A + .4, .6); at(QEPI.ganado, a => campanaTP(79, a, .6)); motivoTP(E, 'valeria', QEPI.pase, .5); at(QEPI.cuac, a => quack(a, .5, 300));
  at(QEPI.alma, a => timbrePQ(a, .9, 2)); at(QEPI.diga - .2, a => clicPQ(a, 1)); motivoTP(E, 'fermin', QEPI.fermin, .5); duoLinaFerminPQ(E, QEPI.cafe, .7); temaClavijaPQ(E, QEPI.sonrie, QEPI.END, { v: .4, mayor: true, campanillas: true, linea: false });
  /* LA CITA: el tema de Rosa en la sala, con cuerdas; el motivo de hielo de Témpano (el balneario) cuando ve el pingüino; la risa; las copas */
  temaRosaTP(E, QCIT.A + .6, QCIT.lagos, { v: .4, strings: true, vel: .95 }); at(QCIT.entra + .4, a => { for (let k = 0; k < 8; k++) stepTap(a + k * .3, .5, 1500); });
  motivoTempano(E, QCIT.pinguino + .6, .5); at(QCIT.rie, a => { for (let k = 0; k < 6; k++) mbox([79, 83, 86, 84, 86, 91][k], a + k * .12, .5); }); temaRosaTP(E, QCIT.parecido, QCIT.rosa, { v: .55, strings: true }); theme(E, QCIT.cuacs, QCIT.quiero, { drums: false, chords: false, box: true, v: .3 }); temaRosaTP(E, QCIT.quiero, QCIT.END - .4, { v: .6, strings: true, vel: .9 }); at(QCIT.quiero, a => { for (const n of [65, 69, 72, 77]) mbox(n, a + (n - 65) * .04, .6); });
  at(QCIT.copas + 1.1, a => { tone(2093, a, .9, .04, 'sine'); tone(2637, a + .02, .8, .03, 'sine'); }); at(QCIT.cuac, a => quack(a, .5, 300));
  /* LA JUNTA y el CARTEL */ villain(E, QJUN.A + .2, QJUN.ring, .35); at(QJUN.ring, a => timbrePQ(a, 1.1, 1)); at(QJUN.ring2, a => timbrePQ(a, 1.2, 1)); at(QJUN.pongo, a => tonoLineaPQ(a, 1.6, .9)); at(QJUN.cajon + .2, a => { noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .1 }); thump(a + .25, .7, 90); });
  at(QCAR.A + .4, a => timbrePQ(a, 1, 1)); theme(E, QCAR.A + 1.2, QCAR.END - 1, { drums: true, chords: true, v: .65 });
  return E; }
function filmAudioInitPQ() { AU.vol = 2.95;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('calle', AU.brown, 'bandpass', 380, .7); auBed('mar', AU.brown, 'bandpass', 300, .5); auBed('lluvia', AU.white, 'bandpass', 2600, .5); auBed('cocina', AU.white, 'bandpass', 3200, .6); }
function lugarPQ(t) { const L = [[QPRO.END, 'interior'], [QTTL.END, 'tit'], [QPLA.END, 'plaza'], [QBRU.END, 'mar'], [QCAB.END, 'plaza'], [QALM.END, 'interior'], [QRAD.jaula, 'plaza'], [QRAD.END, 'interior'], [QROS.END, 'interior'], [QCEN.END, 'sala'],
    [QNOC.entiendo, 'interiorLluvia'], [QNOC.corre, 'plazaLluvia'], [QNOC.END, 'interiorLluvia'], [QPAR.END, 'calleLluvia'], [QPUE.END, 'plazaLluvia'], [QCLV.END, 'interiorLluvia'], [QEPI.alma, 'cocina'], [QEPI.END, 'interior'], [QCIT.END, 'sala'], [QJUN.END, 'interior']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
function filmBedsPQ(t, n) { const P = lugarPQ(t), k = .12, llu = P.endsWith('Lluvia') ? 1 : 0, fuera = P.startsWith('plaza') || P.startsWith('calle');
  bedSet('hiss', .003 * k, n); bedSet('room', ((P.startsWith('interior') || P === 'sala') ? .05 : 0) * k, n); bedSet('gente', (P === 'plaza' ? .05 : P === 'sala' ? .03 : 0) * k, n);
  bedSet('calle', (P.startsWith('calle') ? .05 : 0) * k, n); bedSet('mar', (P === 'mar' ? .08 : 0) * k, n); bedSet('lluvia', (llu ? (fuera ? .09 : .035) : 0) * k, n); bedSet('cocina', (P === 'cocina' ? .04 : 0) * k, n); }
