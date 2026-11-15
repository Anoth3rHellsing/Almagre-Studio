/* =====================================================================
   CAPITÁN NIEBLA · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · la sirena (BUUUOOO): dos sierras graves (58 y 87 Hz) con un filtro que se abre y un temblor; «limpia» en el epílogo (más brillo, con
     su quinta y sin carraspeo)
   · el tema del Capitán Niebla: una saloma lenta en re menor a 3/4, con acordeón (sierra + cuadrada), contrabajo y glockenspiel;
     o.maj = en re mayor (el epílogo y el cartel)
   · la cajita de Pipa (y la Atronadora), el tema de espías de Ramiro, la marcha de A.L.M.A., los motivos de cada personaje
   · foley: el mar, la campanilla, los faroles, el timbre de la bici, las migas, el bumerán, la patada, el aire caliente, el soldador, vítores
   ===================================================================== */
const QC = 60 / 76;
function sirenaCN(at, dur = 3, v = 1, limpia = false) { const ac = AU.ac, out = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = limpia ? 3 : 6;
  lp.frequency.setValueAtTime(120, at); lp.frequency.exponentialRampToValueAtTime(limpia ? 1400 : 900, at + .5); lp.frequency.setValueAtTime(limpia ? 1400 : 900, at + dur - .6); lp.frequency.exponentialRampToValueAtTime(120, at + dur);
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(.12 * v, at + .35); out.gain.setValueAtTime(.12 * v, at + dur - .5); out.gain.linearRampToValueAtTime(0, at + dur);
  lp.connect(out); out.connect(AU.bS);
  for (const f of limpia ? [73.4, 110, 146.8] : [58, 87, 58.6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .96, at); o.frequency.linearRampToValueAtTime(f, at + .3);
    const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = limpia ? 4.5 : 7; lg.gain.value = f * (limpia ? .004 : .012); l.connect(lg); lg.connect(o.frequency); o.connect(lp); o.start(at); o.stop(at + dur + .05); l.start(at); l.stop(at + dur + .05); }
  if (!limpia) noiseHit(at, dur, { type: 'bandpass', f: 300, q: 2, vol: .03 * v, atk: .3 }); }
/* el acordeón: dos voces desafinadas */
function acordeonCN(n, at, dur, v = 1) { lead(n, at, dur, .3 * v, 'sawtooth'); lead(n + .12, at, dur, .2 * v, 'square'); }
const CN_MEL = [[0, 62, 1], [1, 65, 1], [2, 69, 1], [3, 67, 1], [4, 65, 1], [5, 64, 1], [6, 62, 1], [7, 64, 1], [8, 65, 1], [9, 64, 3], [12, 57, 1], [13, 62, 1], [14, 65, 1], [15, 64, 1], [16, 62, 1], [17, 61, 1], [18, 62, 3], [21, 62, 3]];
const CN_B = [38, 34, 33, 38, 38, 34, 33, 38], CN_CH = [[62, 65, 69], [58, 62, 65], [57, 61, 64], [62, 65, 69], [62, 65, 69], [55, 58, 62], [57, 61, 64], [62, 65, 69]];
const mayorCN = n => [5, 10].includes(n % 12) ? n + 1 : n;   // fa → fa#, si bemol → si: re menor → re mayor
function temaCapitanCN(E, a, b, o = {}) { const q = QC / (o.vel ?? 1), v = o.v ?? 1, M = o.maj ? mayorCN : (n => n);
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const i = bar % 8;
    if (o.bass !== false) E.push([t0, at => tri(M(CN_B[i]) - 12, at, q * 1.6, .8 * v)]);
    if (o.chords !== false) for (const k of [1, 2]) if (t0 + k * q < b) E.push([t0 + k * q, at => { for (const n of CN_CH[i]) acordeonCN(M(n) - 12, at, q * .55, .35 * v); }]);
    if (o.drums) { E.push([t0, at => nkick(at, .7 * v)]); E.push([t0 + q, at => nhat(at, .4 * v)]); E.push([t0 + q * 2, at => nhat(at, .4 * v)]); }
    if (o.mel !== false) for (const [s, n, d] of CN_MEL) { if (Math.floor(s / 3) !== i) continue; const at0 = t0 + (s % 3) * q; if (at0 >= b) continue;
      E.push([at0, o.box ? (at => mbox(M(n) + 12, at, .75 * v)) : (at => { acordeonCN(M(n), at, Math.min(d * q, b - at0) * .92, .8 * v); if (o.glock) mbox(M(n) + 24, at, .3 * v); })]); } } }
/* la melodía de la cajita de Pipa (y la Atronadora, con todo el metal) */
const CAJ_MEL = [79, 76, 72, 76, 79, 84, 83, 81, 79, 77, 76, 74, 72, 74, 76, 72];
function cajitaMusicaCN(E, a, b, o = {}) { const step = (o.step ?? .28), v = o.v ?? 1; for (let k = 0; ; k++) { const at0 = a + k * step * (o.lento ? 1 + Math.max(0, (a + k * step - o.lento) * .05) : 1); if (at0 >= b) break; const n = CAJ_MEL[k % CAJ_MEL.length] - (o.lento && at0 > o.lento ? Math.min(1.5, (at0 - o.lento) * .1) : 0);
    E.push([at0, at => mbox(n, at, .55 * v)]); } }
function atronadoraCN(at, dur, v = 1) { for (let k = 0; k * .14 < dur; k++) { const n = CAJ_MEL[k % CAJ_MEL.length]; for (const d of [-24, -12, 0]) lead(n + d, at + k * .14, .13, .5 * v, 'sawtooth'); if (k % 2 === 0) nkick(at + k * .14, 1.1 * v); if (k % 4 === 2) nsnare(at + k * .14, 1 * v); } boom(at, .8 * v); }
/* foley */
function dinCN(at, v = 1) { for (const [m, a, d] of [[1, .05, .8], [2.7, .02, .5], [5.2, .012, .3]]) tone(2350 * m, at, d, a * v, 'sine'); }
function encenderCN(at, v = 1) { noiseHit(at, .4, { type: 'bandpass', f: 900, f2: 2400, q: 1, vol: .06 * v, atk: .1 }); tone(180, at + .1, .4, .02 * v, 'sine', 260); }
function apagarCN(at, v = 1) { noiseHit(at, .6, { type: 'lowpass', f: 900, f2: 200, vol: .06 * v, atk: .05 }); }
function timbreBiciCN(at, n = 2, v = 1) { for (let k = 0; k < n; k++) { tone(1850, at + k * .22, .35, .04 * v, 'sine'); tone(2470, at + k * .22, .3, .025 * v, 'sine'); } }
function pafCN(at, v = 1) { boom(at, .5 * v); noiseHit(at, .25, { type: 'highpass', f: 1500, vol: .12 * v }); }
function aireCN(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 700, f2: 1400, vol: .12 * v, atk: .4, brown: true }); noiseHit(at, dur, { type: 'bandpass', f: 1800, q: .7, vol: .05 * v, atk: .4 }); }
function soldadorCN(at, dur, v = 1) { for (let k = 0; k < dur * 14; k++) noiseHit(at + k / 14 + hsh(k, at) * .05, .03, { type: 'highpass', f: 4000, vol: .05 * v }); }
function filmEventsCN() { const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO: el mar, una sirena lejana, la campanilla en cada farol, los faroles que mueren, el BUUUOOO de cerca */
  at(1.2, a => pad([38, 45, 50], a, 24, .3)); at(3.0, a => sirenaCN(a, 3.5, .25)); at(14.0, a => sirenaCN(a, 3, .3));
  FAR_CN.forEach((f, i) => { at(f + 1.0, a => dinCN(a, 1)); at(f + .9, a => encenderCN(a, .8)); at(OFF_CN[i], a => apagarCN(a, i === 3 ? 1 : .7)); });
  for (const [s, n] of [[7, 74], [12, 77], [17, 81], [22, 79]]) at(s, a => mbox(n, a, .3));
  at(LUZ_CN.BUU, a => { sirenaCN(a, 3.6, 1.3); boom(a + .1, .4); }); at(LUZ_CN.GIRA + .2, a => stingerJ(a, .7)); at(26.4, a => pad([37, 44, 49], a, 16, .5, 'sawtooth'));
  at(LUZ_CN.OJOS, a => { tone(110, a, 2, .05, 'sine', 220); tone(1760, a + .1, .6, .015, 'sine'); }); for (const d of [0, .45, .9, 1.4, 2.0]) at(LUZ_CN.LLEVA[0] + d, a => dinCN(a, .9 - d * .35)); at(LUZ_CN.APAGA, a => apagarCN(a, 1.2));
  temaCapitanCN(E, 30.0, 40.8, { v: .35, chords: false, vel: .8 });
  /* TÍTULOS: el dedo en el vaho, la sirena y el tema entero */
  at(TTL_CN.A + .2, a => sirenaCN(a, 3, .8)); for (let k = 0; k < 14; k++) at(TTL_CN.A + 1.5 + k * .26, a => tone(2400 + hsh(k, 3) * 600, a, .12, .008, 'sine', 3200));
  temaCapitanCN(E, TTL_CN.A + 1.4, TTL_CN.END - .6, { v: .7, glock: true });
  /* ACTO I · LA PLAZA EN BLANCO: la radio, Fermín, el reloj sin campana, los niños, la lista de Lola, «¡A A.L.M.A.!» */
  at(BLA.A + .4, a => pad([50, 57, 62, 66], a, 7, .28)); motivoTP(E, 'lola', BLA_T.LOLA - .3, .7); for (let k = 0; k < 10; k++) at(63.6 + k * .4, a => stepTap(a, .5, 900));
  at(BLA_T.CHOCA, a => { thump(a, .6, 220); tone(880, a, .5, .02, 'sine'); }); motivoTP(E, 'fermin', 69.4, .6); motivoTP(E, 'prospero', 72.2, .6);
  for (let k = 0; k < 4; k++) at(76.6 + k * .7, a => { noiseHit(a, .15, { type: 'bandpass', f: 500, vol: .03 }); }); at(79.6, a => pad([50, 53, 56], a, 4, .35, 'sawtooth')); motivoTP(E, 'severino', 82.0, .6);
  at(85.0, a => stingerJ(a, .7)); motivoTP(E, 'pipa', 88.4, .7); at(95.0, a => selloJ(a, .6)); motivoTP(E, 'lola', BLA_T.ULT - .2, .6); temaCapitanCN(E, 101.4, 112.6, { v: .3, chords: false, box: true });
  marchaALMA(E, 113.0, BLA.END - .6, { v: .5 });
  /* EL CUARTEL */
  at(CUA_T.TOC, a => tocTP(a, 1)); at(CUA_T.ENTRAN[0], a => whoosh(a, 1.2, .6, 200, 900)); marchaALMA(E, 131.4, 139.6, { v: .32 }); at(140, a => pad([55, 59, 62], a, 3, .3));
  at(CUA_T.FEDORA, a => { cloth(a, .5, .5); quack(a + .5, .4, 300); }); theme(E, 143.4, 145.4, { drums: false, chords: true, box: true, v: .45 });
  temaRosaTP(E, 146.2, 172.0, { v: .34, vel: .9 }); at(156.8, a => pad([45, 52, 57], a, 6, .3)); at(165.2, a => pad([50, 53, 57], a, 7, .32)); motivoTP(E, 'tetera', 175.2, .8); motivoTP(E, 'lina', 181.0, .7); marchaALMA(E, 183.6, CUA.END - .4, { v: .45 });
  /* LA INVESTIGACIÓN: el tema de espías; los testigos; la libreta y «¡SUENA!» */
  theme(E, INV.A + .4, 212.0, { drums: false, hats: true, chords: true, v: .42 }); motivoTP(E, 'botones', 197.0, .6); at(206.8, a => { for (let k = 0; k < 6; k++) tone(1400, a + k * .08, .06, .02, 'square'); });
  theme(E, 212.0, INV_T.CALLE[1] - .4, { drums: false, hats: true, v: .35 }); motivoTP(E, 'fermin', 213.8, .6); at(222.6, a => sirenaCN(a, 1.4, .25));
  motivoTP(E, 'teo', INV_T.BRASA + .4, .7); at(249.0, a => thump(a, .4, 160)); for (let k = 0; k < 12; k++) at(INV_T.LIBRETA[0] + .4 + k * .8, a => mbox([67, 71, 74, 72, 71, 67][k % 6], a, .45));
  for (let k = 0; k < 20; k++) at(INV_T.LIBRETA[0] + .3 + k * .25, a => noiseHit(a, .05, { type: 'highpass', f: 5000, vol: .015 }));
  at(266.6, a => { spyChord(a, .7, 2.6); for (const n of [74, 79, 83, 86]) mbox(n, a, .5); }); motivoTP(E, 'lina', 270.4, .8); theme(E, 274.0, INV.END - .4, { drums: false, chords: true, box: true, v: .4 });
  /* PRIMER ENCUENTRO: el anochecer, el timbre que se corta, el BUUU, la silueta, el bumerán, la risa, el charco */
  at(ENC.A + .2, a => pad([45, 52, 57], a, 6, .3)); at(ENC_T.RING[0], a => timbreBiciCN(a, 2, .9)); at(ENC_T.RING[1] - .2, a => tone(1850, a, .08, .03, 'sine'));
  at(ENC_T.BUU, a => { sirenaCN(a, 3, 1); }); at(ENC_T.SUBE[0], a => pad([38, 41, 44], a, 14, .55, 'sawtooth')); temaCapitanCN(E, 308.6, 320.0, { v: .4, chords: false, vel: .75 });
  at(317.2, a => stingerJ(a, .6)); at(ENC_T.TIRA[0], a => whoosh(a, 1.4, 1, 300, 2600)); at(ENC_T.TIRA[0] + 1.6, a => whoosh(a, 1.4, .8, 2600, 400)); at(ENC_T.CORTE, a => noiseHit(a, .4, { type: 'bandpass', f: 1200, q: 1, vol: .08 }));
  at(ENC_T.TIRA[1], a => cloth(a, .4, .6)); at(ENC_T.DISUELVE[0], a => whoosh(a, 3, .6, 900, 200)); at(333.0, a => pad([50, 53, 57], a, 12, .3)); for (let k = 0; k < 6; k++) at(335.8 + k * .5, a => gotaP(a, .4));
  theme(E, 347.8, ENC.END - .4, { drums: false, chords: true, box: true, v: .35 });
  /* EL INVENTO */
  motivoTP(E, 'tetera', 361.8, .8); at(365.8, a => { for (let k = 0; k < 4; k++) mbox([79, 83, 86, 91][k], a + k * .14, .5); }); at(374.4, a => creak(a, .5));
  at(IVT.ABRE, a => atronadoraCN(a, IVT.CIERRA - IVT.ABRE, .9)); at(IVT.CIERRA, a => thump(a, .5, 300)); at(381.2, a => risasJ(a, 2.2, .5)); motivoTP(E, 'secamanos', 384.0, .7);
  theme(E, 390.2, 395.0, { drums: false, chords: true, box: true, v: .4 }); marchaALMA(E, 395.0, INVT.END - .4, { v: .45 });
  /* LA TRAMPA: la cajita sola en la plaza; las doce sin campana; se ralentiza; los ojos; el jirón */
  at(TRAM.A + .2, a => pad([45, 52, 57], a, 10, .25)); cajitaMusicaCN(E, TRAM.A + .6, TRP.SALTA, { v: .7, lento: 426 }); at(TRP.DOCE - .2, a => { tone(60, a, 1.2, .03, 'sine', 50); });
  at(TRP.NIEBLA[0], a => pad([38, 41, 44], a, 26, .45, 'sawtooth')); at(TRP.OJOS, a => { sirenaCN(a, 2.4, .7); tone(1760, a + .2, .6, .015, 'sine'); }); temaCapitanCN(E, 437.6, 449.8, { v: .35, chords: false, vel: .7 });
  /* LA PELEA en la plaza */
  at(TRP.SALTA, a => { quack(a, .9, 340); whoosh(a, .4, .8); }); at(TRP.AGARRA, a => thump(a, .5, 200)); theme(E, TRP.AGARRA, TRP.RUGE - .1, { drums: true, v: .5 }); cajitaMusicaCN(E, TRP.AGARRA, TRP.LLEVA[1], { v: .35 });
  at(TRP.RUGE, a => { sirenaCN(a, 2.4, 1.4); boom(a, .7); }); at(456.6, a => pad([38, 41, 45], a, 4, .5, 'sawtooth')); at(TRP.PARTE, a => { whoosh(a, 1.2, .7, 200, 1200); stingerJ(a + .6, .5); });
  theme(E, 462.8, 474.0, { drums: true, chords: true, v: .55 }); TRP.MIGAS.forEach(m => { at(m, a => whoosh(a, .5, .4, 800, 2000)); at(m + .5, a => pafCN(a, 1)); });
  at(TRP.SOMBRERO[0], a => whoosh(a, 1, .9, 300, 2600)); at(TRP.SOMBRERO[0] + 1.0, a => whoosh(a, 1, .7, 2600, 400)); at(TRP.LLEVA[0], a => whoosh(a, 1.4, .7, 600, 200)); at(476.2, a => sirenaCN(a, 1.6, .5));
  theme(E, 477.6, PEL.MUELLE - .5, { drums: true, chords: true, v: .55, up: 2 }); cajitaMusicaCN(E, 488.0, PEL.MUELLE + 16, { v: .18, step: .3 });
  /* EL MUELLE */
  at(PEL.MUELLE, a => pad([38, 45, 50], a, 16, .4)); temaCapitanCN(E, 504.4, 516.4, { v: .4, chords: false, vel: .8 }); at(512.4, a => pad([53, 57, 60], a, 4, .3));
  at(MLP.AIRE[0], a => aireCN(a, MLP.AIRE[1] - MLP.AIRE[0] + 1, 1)); at(MLP.VE, a => { stingerJ(a, .8); sirenaCN(a, 1.6, .5); }); at(522.8, a => quack(a, .5, 300));
  theme(E, MLP.CORRE[0], MLP.PATADA, { drums: true, chords: true, v: .65, up: 2 }); at(MLP.SALTO[0], a => whoosh(a, .5, 1, 400, 2400));
  at(MLP.PATADA, a => { boom(a, 1); pafCN(a + .02, 1.2); quack(a + .1, 1, 380); spyChord(a + MLP.STOP, .8, 1.8); }); at(MLP.VUELA[0] + MLP.STOP, a => whoosh(a, 2, .6, 600, 1800));
  at(MLP.VUELA[1] + MLP.STOP, a => { for (const n of [79, 84, 88]) mbox(n, a, .5); }); at(MLP.CAE[0], a => { for (let k = 0; k < 16; k++) mbox(86 - k, a + k * .18, .25); pad([50, 57, 62, 66], a + .4, 5, .4); });
  temaCapitanCN(E, 534.0, PEL.END - .6, { v: .32, box: true, chords: false, vel: .8 });
  /* EL MOTIVO: la saloma despacio; «Agua pasada no mueve molino»; «Hay sitio» */
  for (let t = MOT.A + 1; t < 590; t += 3.2) at(t, a => noiseHit(a, 2.6, { type: 'bandpass', f: 400, q: .6, vol: .015, atk: 1.2, brown: true }));
  temaCapitanCN(E, 553.8, 589.6, { v: .38, vel: .7, glock: true }); at(MOT_T.LAGRIMA, a => { mbox(69, a, .4); mbox(65, a + .9, .35); }); at(590.2, a => pad([50, 54, 57, 62], a, 6, .4));
  theme(E, 593.8, MOT.END - .6, { drums: false, chords: true, box: true, v: .4 }); at(599.0, a => tone(1760, a, .5, .02, 'sine'));
  /* EL EPÍLOGO: la marcha, el gesto de cada antiguo villano, el sello, la sirena limpia, vítores, el tema en mayor */
  marchaALMA(E, EPI_CN.A + .4, EPI_T.SELLO, { v: .32 }); motivoTP(E, 'tetera', EPI_T.SUELDA, .6); at(EPI_T.SUELDA + .3, a => soldadorCN(a, 2.6, .7)); motivoTP(E, 'secamanos', EPI_T.SECA, .6); at(EPI_T.SECA + .2, a => aireCN(a, 2.4, .4));
  motivoTP(E, 'duplex', EPI_T.COPIA, .6); motivoTP(E, 'botones', EPI_T.BOTON, .6); at(EPI_T.BOTON + 1.2, a => tone(1400, a, .1, .03, 'square')); motivoTP(E, 'caudal', EPI_T.DEVUELVE, .6); at(EPI_T.DEVUELVE + 1.4, a => { dinCN(a, .6); mbox(84, a + .3, .4); });
  at(EPI_T.SELLO + .5, a => { thump(a, .9, 120); selloJ(a, 1); }); at(625.6, a => pad([62, 66, 69], a, 3, .3)); at(EPI_T.PULSA - .1, a => tone(1300, a, .08, .03, 'square'));
  at(EPI_T.PULSA, a => { sirenaCN(a, 4.2, 1.2, true); pad([50, 57, 62, 66, 69], a + .3, 6, .5); }); at(EPI_T.VITORES, a => vitoresTP(a, 3.4, .8)); at(636.4, a => sirenaCN(a, 1.2, .7, true));
  temaCapitanCN(E, 637.6, EPI_CN.END - .6, { v: .55, maj: true, glock: true, drums: true }); at(650.6, a => quack(a, .6, 320));
  /* CARTEL: el tema en mayor y la sirena; burbujas */
  at(CAR_CN.A + .3, a => sirenaCN(a, 2.4, .7, true)); temaCapitanCN(E, CAR_CN.A + 1.6, CAR_CN.A + 8.6, { v: .6, maj: true, glock: true, drums: true });
  for (let k = 0; k < 10; k++) at(CAR_CN.A + 7.2 + k * .5, a => tone(600 + hsh(k, 2) * 900, a, .08, .03, 'sine', 1400 + hsh(k, 3) * 900)); at(CAR_CN.END - 2.4, a => spyChord(a, .6, 2));
  return E; }
function filmAudioInitCN() { AU.vol = 2.95; auBed('mar', AU.brown, 'bandpass', 320, .6); auBed('olas', AU.white, 'bandpass', 900, .5); auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5);
  auBed('calle', AU.brown, 'lowpass', 260, .7); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('viento', AU.white, 'bandpass', 900, .5); }
function lugarCN(t) { if (t < PRO.END) return 'mar'; if (t < TTL_CN.END) return 'tit'; if (t < BLA.END) return 'plaza'; if (t < CUA.END) return 'alma'; if (t < INV_T.CALLE[1]) return 'calle'; if (t < INV.END) return 'plaza'; if (t < ENC.END) return 'calle';
  if (t < INVT.END) return 'alma'; if (t < TRP.PASEO[0]) return 'plaza'; if (t < CAR_CN.A) return 'mar'; return 'fin'; }
/* los ambientes, de fondo y muy bajos (la nota del director en «¿Truco o pato?») */
const AMB_CN = .1;
function filmBedsCN(t, n) { const P = lugarCN(t), k = AMB_CN; bedSet('hiss', .003 * k, n); bedSet('mar', (P === 'mar' ? .06 : 0) * k, n); bedSet('olas', (P === 'mar' ? .02 * (.6 + .4 * Math.sin(t * .9)) : 0) * k, n);
  bedSet('room', (P === 'alma' ? .04 : 0) * k, n); bedSet('calle', (P === 'calle' ? .05 : 0) * k, n); bedSet('gente', (P === 'plaza' && t < TRAM.A ? .02 : 0) * k, n); bedSet('viento', (P === 'mar' || P === 'plaza' ? .008 : 0) * k, n); }
