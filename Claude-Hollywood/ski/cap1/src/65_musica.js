/* =====================================================================
   SKI · CAPÍTULO 1 «FUEGO DE COBERTURA» · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C
   LO COMÚN DE LA SERIE está en ../../src/30_musica.js (el máster, el agache y el parón; los buses; la partitura en texto; los instrumentos; EL TEMA
   DE SKI y sus versiones; el acorde de Grímr; el éter; el túnel; el almacén con su reloj y su caja de música; la losa y los créditos). Aquí, lo
   que es solo de Hvítmark:
   · LA INFRAESTRUCTURA DEL CAPÍTULO: filmAudioInitSK (sonMasterSK + los lechos de nieve, guerra y cueva y el dron de zanfona), filmBedsSK
     (sonMezclaSK con los lugares, silencios y agaches de SON_SK, más el paso bajo de los oídos para el obús, el silbido del alambre y el dron)
     y filmEventsSK (cada escena, en su función sonXxxSK).
   · LOS BUSES propios: 'epica' se corta en seco en SKENG.disco; 'lejos' y 'muylejos' (la artillería a través de la roca); 'directo' (el pitido de
     oídos y el corazón: ni agache ni paso bajo).
   · LO QUE PUBLICA PARA LAS ESCENAS: SON_SK (los tiempos), fogonazoSK(t) (la luz de la artillería: {k, pan, d}) y golpeSK(t, lista, tau)
     (de lo común; para la épica: golpeSK(t, SON_SK.SKENG.golpesEpica)).
   EL MOTIVO DE HVÍTMARK (HVIT_SK, la trinchera y el alba; re dórico, zanfona): | re4·2 mi4·1 fa4·2 mi4·1 | re4·3 do4·3 | re4·2 fa4·1 la4·2 sol4·1 | fa4·2 mi4·1 re4·3 |
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS por escena, picos, la voz frente al resto) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
const HVIT_SK = { A: sonParteSK('d4:2 e4:1 f4:2 e4:1 | d4:3 c4:3 | d4:2 f4:1 a4:2 g4:1 | f4:2 e4:1 d4:3', 'Dm | C | Dm | C,Dm') };
/* ===================================================================== LA GUERRA ===================================================================== */
/* la artillería lejana (dist 0…1: cuanto más lejos, más oscura y más larga) y la cercana (chasquido, cuerpo, el golpe en el pecho y lo que cae) */
function sonCanonLejosSK(at, v = 1, dist = .7, pan = 0, bus = 'lejos') { const d = sonPanSK(sonBusSK(bus), pan), fc = 160 + 900 * (1 - dist), k = v * (1.1 - .6 * dist);
  tone(46, at, 1.8, .3 * k, 'sine', 29, d, .01); sonRuidoSK(at, 2.4 + 1.6 * dist, { type: 'lowpass', f: fc, f2: fc * .5, brown: true, vol: .5 * k, vol2: .06 * k, atk: .02 + .05 * dist, rel: 1.8, dest: d });
  if (dist < .55) noiseHit(at, .12, { type: 'bandpass', f: 1400, q: .8, vol: .1 * k * (1 - dist), dest: d }); }
function sonCanonCercaSK(at, v = 1, pan = 0, s = 0) { const d = sonPanSK(sonBusSK('sfx'), pan);
  noiseHit(at, .1, { type: 'highpass', f: 1200, vol: .3 * v, dest: d }); tone(72, at, 1.1, .5 * v, 'sine', 26, d, .003); tone(140, at, .3, .15 * v, 'triangle', 60, d, .002);
  sonRuidoSK(at, 2.2, { type: 'lowpass', f: 1400, f2: 160, brown: true, vol: .8 * v, vol2: .1 * v, atk: .004, rel: 1.4, dest: d });
  sonRuidoSK(at + .25, 2.2, { type: 'highpass', f: 2600, vol: .025 * v, vol2: .004 * v, atk: .2, rel: 1.4, dest: d });
  for (let k = 0; k < 16; k++) { const t = at + .3 + 1.9 * Math.pow(hsh(k, 531 + s), 1.5); noiseHit(t, .025, { type: 'bandpass', f: 1800 + 3000 * hsh(k, 533 + s), q: 2, vol: .035 * v * Math.max(0, 1 - (t - at) / 2.4), dest: d }); } }
/* el silbido del obús que baja */
function sonSilbaObusSK(at, dur, v = 1, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan), ac = AU.ac, os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  os.type = 'sine'; os.frequency.setValueAtTime(1700, at); os.frequency.exponentialRampToValueAtTime(520, at + dur); l.frequency.value = 9; lg.gain.value = 14; l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.012 * v, at + dur * .3); g.gain.linearRampToValueAtTime(.05 * v, at + dur * .97); g.gain.linearRampToValueAtTime(0, at + dur); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + dur + .02); l.stop(at + dur + .02);
  sonRuidoSK(at, dur, { type: 'bandpass', f: 2400, f2: 900, q: 3, vol: .002 * v, vol2: .02 * v, atk: dur * .8, rel: .02, dest: d }); }
/* la bengala: el disparo, la subida, el chasquido al prender y lo que arde colgada (o.arde s; o.lejos) */
function sonBengalaSK(at, v = 1, o = {}) { const d = o.lejos ? sonBusSK('lejos') : sonBusSK('sfx'), arde = o.arde ?? 6;
  tone(170, at, .12, .12 * v, 'triangle', 80, d, .002); noiseHit(at, .05, { type: 'bandpass', f: 900, q: 1, vol: .1 * v, dest: d });
  noiseHit(at + .02, .55, { type: 'bandpass', f: 500, f2: 2600, q: 1.2, vol: .05 * v, atk: .3, dest: d }); tone(600, at + .02, .55, .008 * v, 'sine', 1900, d, .25);
  const ti = at + .55; noiseHit(ti, .05, { type: 'highpass', f: 2500, vol: .09 * v, dest: d }); tone(95, ti, .3, .08 * v, 'sine', 60, d, .003);
  sonRuidoSK(ti, arde, { type: 'highpass', f: 3000, vol: .018 * v, vol2: .007 * v, atk: .15, rel: 2, dest: d });
  for (let k = 0, t = ti + .1; t < ti + arde - 1; k++) { noiseHit(t, .012, { type: 'bandpass', f: 2500 + 2500 * hsh(k, 71), q: 3, vol: .012 * v * hsh(k, 73), dest: d }); t += .05 + .16 * hsh(k, 77); } }
/* un paso en la nieve (o.peso: Brann pesa 2; o.hielo: los Escarcheros, que tintinean; o.s: la semilla) */
function sonPasoNieveSK(at, v = 1, o = {}) { const d = o.dest || sonPanSK(sonBusSK('sfx'), o.pan || 0), k = o.peso || 1, s = o.s ?? 0;
  for (let i = 0; i < 5; i++) { const h = hsh(i + s * 5, 211); noiseHit(at + i * .014 + h * .01, .02, { type: 'bandpass', f: (1100 + 1700 * h) / Math.sqrt(k), q: 1.6, vol: .03 * v * (1 - i * .12), dest: d }); }
  tone(95 / k, at, .07, .04 * v * k, 'sine', 60 / k, d, .002);
  if (k > 1.5) { tone(48, at, .3, .22 * v, 'sine', 32, d, .004); noiseHit(at, .08, { type: 'lowpass', f: 400, vol: .12 * v, brown: true, dest: d }); }
  if (o.hielo) for (let i = 0; i < 3; i++) tone(3200 + 2600 * hsh(i, s + 17), at + .01 + i * .02, .06, .008 * v, 'sine', null, d, .001); }
function sonClavaSK(at, v = 1, boing = true) { const d = sonBusSK('sfx'), ac = AU.ac; noiseHit(at, .07, { type: 'lowpass', f: 900, vol: .2 * v, brown: true, dest: d }); tone(150, at, .12, .12 * v, 'triangle', 90, d, .002); noiseHit(at, .15, { type: 'highpass', f: 2500, vol: .04 * v, dest: d });
  if (!boing) return; const os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'triangle'; os.frequency.value = 230; l.frequency.value = 13; lg.gain.setValueAtTime(40, at + .05); lg.gain.exponentialRampToValueAtTime(2, at + 1.1); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at + .04); g.gain.linearRampToValueAtTime(.05 * v, at + .06); g.gain.exponentialRampToValueAtTime(.0005, at + 1.1); os.connect(g); g.connect(d); os.start(at + .04); l.start(at + .04); os.stop(at + 1.2); l.stop(at + 1.2); }
/* el Escarchero que resbala: el chirrido del hielo, el patinazo y el golpe, con esquirlas que tintinean */
function sonResbalaSK(at, v = 1, soloGolpe = false) { const d = sonBusSK('sfx');
  if (!soloGolpe) { tone(800, at, .28, .025 * v, 'sine', 2300, d, .01); tone(810, at, .28, .012 * v, 'square', 2320, d, .01); noiseHit(at, .5, { type: 'bandpass', f: 2200, f2: 1200, q: 2, vol: .05 * v, atk: .05, dest: d }); }
  const tc = soloGolpe ? at : at + .55; thump(tc, .9 * v, 85); noiseHit(tc, .3, { type: 'lowpass', f: 1600, vol: .1 * v, dest: d });
  for (let k = 0; k < 9; k++) { const h = hsh(k, 401); tone(3000 + 3500 * h, tc + .02 + k * .045 + h * .03, .18, .012 * v, 'sine', null, d, .001); } }
/* el casco (hueco, de hierro) */
function sonCascoSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .02, { type: 'highpass', f: 2500, vol: .1 * v, dest: d });
  [[640, 1, .5], [1530, .6, .3], [2720, .4, .2], [3900, .2, .12]].forEach(([f, a, du]) => tone(f, at, du, .05 * v * a, 'triangle', f * .99, d, .001)); }
/* el tropiezo: el silbato de émbolo que baja y el cuerpo en la nieve */
function sonTropiezaSK(at, v = 1) { const d = sonBusSK('sfx'); tone(1500, at, .32, .018 * v, 'sine', 520, d, .01); thump(at + .3, .8 * v, 75); noiseHit(at + .3, .35, { type: 'lowpass', f: 1800, vol: .09 * v, dest: d }); sonPasoNieveSK(at + .32, 1.2 * v, { s: 7 }); }
/* los oídos: el pitido (lo que queda del obús) y el corazón; van por 'directo' (no los tapa el paso bajo) */
function sonPitidoSK(at, dur, v = 1) { const d = sonBusSK('directo'); for (const [f, a] of [[3950, 1], [4012, .6], [7900, .12]]) { const os = AU.ac.createOscillator(), g = AU.ac.createGain(); os.frequency.value = f;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.03 * v * a, at + .35); g.gain.setValueAtTime(.03 * v * a, at + dur * .3); g.gain.exponentialRampToValueAtTime(.0003 * a, at + dur); os.connect(g); g.connect(d); os.start(at); os.stop(at + dur + .05); } }
function sonLatidoSK(at, v = 1) { const d = sonBusSK('directo'); tone(58, at, .16, .22 * v, 'sine', 40, d, .006); tone(116, at, .06, .03 * v, 'sine', 80, d, .004); tone(52, at + .2, .18, .15 * v, 'sine', 38, d, .006); }
/* el carro de la paga: el crujido de una rueda (cada vuelta), los cofres, la nieve debajo y, a veces, las monedas */
function sonRuedaSK(at, v = 1, k = 0) { const d = sonBusSK('sfx'), ac = AU.ac, h = hsh(k, 611), o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(65 + 20 * h, at); o.frequency.linearRampToValueAtTime(100 + 30 * h, at + .22); o.frequency.linearRampToValueAtTime(75, at + .45); f.type = 'bandpass'; f.frequency.value = 800 + 400 * h; f.Q.value = 7;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .05); g.gain.setTargetAtTime(0, at + .35, .08); o.connect(f); f.connect(g); g.connect(d); o.start(at); o.stop(at + .7);
  for (let i = 0; i < 4; i++) noiseHit(at + .1 + i * .07 + .03 * hsh(i, k), .03, { type: 'bandpass', f: 700 + 500 * hsh(i, k + 3), q: 3, vol: .04 * v, dest: d });
  sonRuidoSK(at, .85, { type: 'bandpass', f: 1600, q: .8, vol: .012 * v, atk: .1, rel: .2, dest: d });
  if (h > .6) for (let i = 0; i < 3; i++) tone(4200 + 1800 * hsh(i, k + 9), at + .2 + i * .05, .12, .006 * v, 'sine', null, d, .001); }
/* el lápiz de Brann en el cuaderno: trazos y, si toca, el punto final */
function sonLapizSK(at, dur, v = 1, punto = true) { const d = sonBusSK('sfx'); let t = at, k = 0;
  while (t < at + dur - .1) { const h = hsh(k, 701), du = .08 + .16 * h; sonRuidoSK(t, du, { type: 'bandpass', f: 3200 + 1600 * hsh(k, 703), q: 1.3, vol: .03 * v, vol2: .02 * v, atk: .015, rel: .03, dest: d }); t += du + .03 + .07 * hsh(k, 707); k++; }
  if (punto) { noiseHit(at + dur, .015, { type: 'bandpass', f: 2600, q: 2, vol: .06 * v, dest: d }); tone(800, at + dur, .03, .02 * v, 'triangle', null, d, .001); } }
/* arrastrarse: el roce largo, la nieve que cruje y la ropa */
function sonArrastreSK(at, v = 1, k = 0) { const d = sonBusSK('sfx'); sonRuidoSK(at, .95, { type: 'bandpass', f: 800, f2: 1500, q: .8, vol: .05 * v, atk: .4, rel: .3, dest: d });
  for (let i = 0; i < 6; i++) { const h = hsh(i, k * 13 + 5); noiseHit(at + .3 + i * .09 + .04 * h, .025, { type: 'bandpass', f: 1300 + 1500 * h, q: 1.6, vol: .025 * v, dest: d }); } cloth(at + .1, .5, .5 * v); }
/* la nieve que cede (crujidos cada vez más seguidos y un gruñido grave) y la caída (el aire y los golpes contra la roca, con eco) */
function sonGrietaSK(at, dur, v = 1) { const d = sonBusSK('sfx'); for (let k = 0, t = at; t < at + dur; k++) { const u = (t - at) / dur, h = hsh(k, 801); noiseHit(t, .03, { type: 'bandpass', f: 1200 + 2600 * h, q: 2.5, vol: (.03 + .07 * u) * v, dest: d }); if (h > .7) tone(180 + 200 * h, t, .06, .02 * v, 'triangle', 90, d, .001); t += .35 * (1 - u * .85) * (.5 + h); }
  sonRuidoSK(at, dur + .3, { type: 'lowpass', f: 220, brown: true, vol: .05 * v, vol2: .3 * v, atk: dur * .8, rel: .1, dest: d }); }
function sonCaidaSK(at, v = 1, golpes = [.85, 1.35, 1.7, 1.98]) { const d = sonBusSK('sfxSala'); noiseHit(at, .9, { type: 'bandpass', f: 2200, f2: 300, q: .9, vol: .12 * v, atk: .3, dest: d });
  golpes.forEach((g, i) => { const a = at + g, k = v * (1 - i * .15); tone(90 - i * 8, a, .3, .35 * k, 'sine', 45, d, .003); noiseHit(a, .1, { type: 'lowpass', f: 700, vol: .2 * k, brown: true, dest: d }); for (let j = 0; j < 4; j++) noiseHit(a + .05 + j * .06, .03, { type: 'bandpass', f: 2000 + 2500 * hsh(i, j), q: 2, vol: .025 * k, dest: d }); }); }
/* ===================================================================== LA CUEVA, LA MÁSCARA, EL ALBA ===================================================================== */
function sonGoteoSK(at, v = 1, k = 0) { const d = sonBusSK('cuevaFx'), f = 850 + 700 * hsh(k, 901); tone(f, at, .07, .02 * v, 'sine', f * 1.8, d, .002); tone(f * 2.1, at + .01, .03, .005 * v, 'sine', null, d, .001); }
/* una runa que se enciende: el «fsss» de la luz y una piedra que canta (su nota: el arpegio de re menor que sube) */
function sonRunaSK(at, n, v = 1, bus = 'cuevaFx') { const d = sonBusSK(bus), f = NT(n); noiseHit(at, .22, { type: 'bandpass', f: 3400, f2: 1000, q: 1.2, vol: .035 * v, atk: .04, dest: d });
  [[1, .03, 2.4], [2.32, .012, 1.2], [4.1, .006, .6]].forEach(([m, a, du]) => tone(f * m, at + .03, du, a * v, 'sine', f * m * .998, d, .003)); tone(f / 2, at + .03, 1.8, .015 * v, 'triangle', null, d, .08); }
/* la máscara que se ajusta: la succión, el clic, un golpe muy grave y Grímr */
function sonMascaraSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .35, { type: 'bandpass', f: 500, f2: 140, q: 2, vol: .12 * v, atk: .01, dest: d }); tone(880, at, .03, .04 * v, 'square', 600, d, .001); noiseHit(at, .015, { type: 'highpass', f: 3000, vol: .1 * v, dest: d });
  tone(41, at + .02, 2.8, .3 * v, 'sine', 31, d, .01); sonGrimrSK(at + .05, .9 * v, 4.2); }
function sonCuervoSK(at, v = 1, pan = 0, s = 0) { const d = sonPanSK(sonBusSK('lejos'), pan), ac = AU.ac, n = 2 + (hsh(s, 3) > .5 ? 1 : 0);
  for (let i = 0; i < n; i++) { const a = at + i * .32, os = ac.createOscillator(), bp = ac.createBiquadFilter(), bp2 = ac.createBiquadFilter(), g = ac.createGain(); os.type = 'sawtooth'; os.frequency.setValueAtTime(560, a); os.frequency.linearRampToValueAtTime(420, a + .2);
    bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 2.5; bp2.type = 'bandpass'; bp2.frequency.value = 2600; bp2.Q.value = 3; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.06 * v, a + .02); g.gain.setTargetAtTime(0, a + .14, .04);
    os.connect(bp); os.connect(bp2); bp.connect(g); bp2.connect(g); g.connect(d); os.start(a); os.stop(a + .35); noiseHit(a, .18, { type: 'bandpass', f: 1800, q: 1, vol: .015 * v, dest: d }); } }
/* el cañón volcado que SKI levanta: el hierro que gime y rasca */
function sonHierroSK(at, dur, v = 1) { const d = sonBusSK('sfx'), ac = AU.ac, os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  os.type = 'sawtooth'; os.frequency.setValueAtTime(48, at); os.frequency.linearRampToValueAtTime(62, at + dur); bp.type = 'bandpass'; bp.frequency.value = 600; bp.Q.value = 9; l.frequency.value = .9; lg.gain.value = 180; l.connect(lg); lg.connect(bp.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + .3); g.gain.setValueAtTime(.12 * v, at + dur - .2); g.gain.linearRampToValueAtTime(0, at + dur); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + dur + .05); l.stop(at + dur + .05);
  sonRuidoSK(at, dur, { type: 'bandpass', f: 2600, q: 2, vol: .015 * v, atk: .2, rel: .2, dest: d }); }
/* el círculo de luz ámbar que se abre: un zumbido que sube y un aire fino */
function sonCirculoSK(at, dur, v = 1) { const d = sonBusSK('sfx'); tone(110, at, dur, .03 * v, 'triangle', 220, d, dur * .5); tone(165, at, dur, .015 * v, 'sine', 330, d, dur * .5); sonRuidoSK(at, dur, { type: 'bandpass', f: 900, f2: 3000, q: 2, vol: .005 * v, vol2: .03 * v, atk: dur * .7, rel: .05, dest: d }); }
/* EL DISCO RAYADO: la aguja que va y vuelve (ruido en banda y una sierra que la sigue) y el «tk» del final */
function sonDiscoSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain(), os = ac.createOscillator(), og = ac.createGain(), lp = ac.createBiquadFilter();
  const P = [[0, 700], [.07, 2600], [.15, 450], [.22, 3000], [.33, 600], [.42, 220]]; s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 3.5;
  P.forEach(([u, f], i) => i ? bp.frequency.linearRampToValueAtTime(f, at + u) : bp.frequency.setValueAtTime(f, at));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.2 * v, at + .01); g.gain.setValueAtTime(.2 * v, at + .3); g.gain.linearRampToValueAtTime(0, at + .44); s.connect(bp); bp.connect(g); g.connect(d); s.start(at); s.stop(at + .5);
  os.type = 'sawtooth'; P.forEach(([u, f], i) => i ? os.frequency.linearRampToValueAtTime(f * .35, at + u) : os.frequency.setValueAtTime(f * .35, at)); lp.type = 'lowpass'; lp.frequency.value = 2200;
  og.gain.setValueAtTime(0, at); og.gain.linearRampToValueAtTime(.05 * v, at + .01); og.gain.linearRampToValueAtTime(0, at + .42); os.connect(lp); lp.connect(og); og.connect(d); os.start(at); os.stop(at + .5);
  noiseHit(at + .45, .012, { type: 'bandpass', f: 1500, q: 2, vol: .05 * v, dest: d }); }
function sonSetasSK(at, v = 1) { const d = sonBusSK('sfx'); tone(170, at, .55, .06 * v, 'triangle', 300, d, .02); tone(300, at + .3, .5, .05 * v, 'triangle', 140, d, .02); sonSilbaSK(84, at + .2, .18, .6 * v, { dest: d }); sonSilbaSK(88, at + .42, .3, .6 * v, { dest: d }); }
/* ===================================================================== LOS TIEMPOS (SON_SK) =====================================================================
   Por escena, con su nombre (SON_SK.SKTRI…): así lo leen 50_guerra.js (gueSonSK) y 60_ruinas.js (ruiSonSK). Lo que las escenas ya leen va en su
   formato: SKTRI.retumbos [t…], SKTRI.bengala t, SKPAG.explota t, SKARR.bengala t, SKENG.disco t, SKENG.golpes [t…] (los golpes de la forja del
   rótulo). SKNAD.obus y SKNAD.explosiones NO se publican: los manda la escena; el sonido los sigue (gueTiemposSK de 50_guerra.js, con guarda). */
const SON_SK = (() => { const T = SKTRI, P = SKPAG, N = SKNAD, C = SKCON, A = SKARR, R = SKRUI, E = SKETE, M = SKPIM, G = SKENG, S = SKSAL, F = SKFIN;
  const cada = (t0, t1, p, f = (t, k) => t) => { const o = []; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
  /* lo que dibuja D1 (50_guerra.js): sus instantes mandan; si no está, los de reserva */
  let D1 = {}; try { if (typeof gueTiemposSK === 'function') D1 = gueTiemposSK() || {}; } catch (e) { D1 = {}; }
  const gT = D1.SKTRI || {}, gN = D1.SKNAD || {}, gC = D1.SKCON || {}, gA = D1.SKARR || {};
  const impacto = gN.obus ?? N.obus + .9, blanco = gN.blanco ?? impacto + .1, vuelve = gN.vuelve ?? N.suelo;
  /* los fogonazos: [estallido (cuando se oye), distancia 0…1, pan, fuerza]; la luz llega antes (la distancia por 1,05 s; los cercanos, a la vez) */
  const B = [[1.0, .92, -.4], [2.5, .6, .5], [6.2, .85, .2], [11.4, .8, -.6], [15.2, .75, .4], [25.0, .85, -.2], [30.2, .8, .6], [33.4, .7, -.5],
    [37.6, .8, .3], [44.0, .85, -.4], [55.2, .8, .5], [58.4, .7, -.3],
    [102.0, .85, .4], [108.8, .9, -.5], [115.4, .85, .2], [122.7, .9, -.3],
    [128.0, .6, .5], [131.6, .75, -.4], [135.2, .35, .6], [139.5, .65, -.2], [147.1, .55, .4], [151.9, .4, -.6], [155.3, .7, .2], [158.3, .25, -.3],
    [277.9, .9, .4], [286.2, .95, -.5], [304.6, .9, .3], [320.0, .9, -.4]];
  const fz = (b, d, pan, k = 1) => ({ t: Math.max(0, b - (d < .3 ? 0 : d * 1.05)), boom: b, d, pan, k });
  /* la explosión de la loma (se ve en P.explota + .1, como la dibuja D1) y las de la tierra de nadie, copiadas de sceneNadieSK ([t, x, z] → la distancia sale de z) */
  const X0 = -620;   /* GUE_SK.NAD.X0 */
  const NAD = [[N.corre + .4, X0 + 900, 3200], [N.corre + 1.6, X0 + 1900, 4200], [N.corre + 2.9, X0 + 300, 2600], [N.clava + 1.2, 1400, 4800], [N.duelo - 1.2, -900, 3600], [N.cansando, 2600, 5200],
    [N.artilleria + .2, 1600, 3600], [N.artilleria + .9, 1100, 2500], [N.artilleria + 1.6, 700, 1700], [N.artilleria + 2.2, 420, 1200]];
  const ARRIBA = [[187.0, .9, 0], [199.2, .9, 0], [R.mira + 2.0, .7, .2], [R.mira + 2.9, .6, -.2]];
  const eng0 = G.loma + .3, engB = (G.rotulo_falso - eng0) / 6, explota = P.explota + .1;
  const fog = B.map(([b, d, pan]) => fz(b, d, pan)).concat([{ t: explota, boom: explota, d: .2, pan: .25, k: .9 }],
    NAD.map(([t, x, z]) => { const d = clamp((z - 600) / 5000, .12, .95); return { t, boom: t + (d < .3 ? 0 : d * 1.05), d, pan: clamp((x - 200) / 2600, -.8, .8), k: 1 }; }),
    [{ t: impacto, boom: impacto, d: 0, pan: .1, k: 1.4, obus: true }],
    ARRIBA.map(([b, d, pan]) => ({ t: b - d * 1.05, boom: b, d, pan, k: .6, arriba: true })),
    [2, 4, 7, 9].map((b, i) => ({ t: eng0 + b * engB - .3, boom: eng0 + b * engB, d: .97, pan: [-.5, .4, -.2, .6][i], k: .5, epica: true }))).sort((a, b) => a.t - b.t);
  const grimr = DLG.filter(d => d.who === 'grimr').map(d => d.t);
  const nadB = (N.ja - N.corre) / 24, pimB = (M.gana - M.pelea) / 11;
  /* las campanas de la cueva, en los huecos entre línea y línea */
  const huecos = []; { const L = DLG.filter(d => d.t > R.skuggi - .1 && d.t < R.quita); for (let i = 0; i < L.length - 1; i++) { const fin = L[i].t + L[i].txt.length / 12 + .3; if (L[i + 1].t - fin > 1.1) huecos.push(fin); } }
  return {
    /* dónde estamos (decide los lechos y el agache): [desde, nombre] */
    lugares: [[0, 'negro'], [T.trinchera, 'trinchera'], [N.A, 'nadie'], [blanco, 'blanco'], [vuelve, 'sordo'], [A.A, 'arrastre'], [A.oscuro, 'oscuro'], [R.A, 'cueva'],
      [M.A, 'amanecer'], [G.A, 'loma'], [G.disco, 'nada'], [G.cae, 'tunel'], [S.aterriza, 'sala'], [F.A, 'fin']],
    /* LOS SILENCIOS DE COMEDIA: [desde, hasta, cuánto ambiente queda]; la música se calla del todo */
    mudos: [[T.bengala, T.ogro - .05, .45], [explota, P.malas - .02, 1], [blanco, vuelve, 0], [A.oscuro, A.END, 0], [M.quieto, M.odio, .3], [M.dolido - .05, M.gana - .03, .7], [G.disco, G.cae, 0]],
    /* agaches especiales (la música que tiene que oírse debajo de la voz): [desde, hasta, nivel] */
    agacheEsp: [[M.odio, M.pelea, .6], [M.porque - .2, M.inventario2, .5], [G.loma, G.disco, .32]],
    /* las fases del éter (fracción de su duración), las mismas que dibuja eterFxSK */
    eterFases: ETER_FASES_SK,
    /* TODA la artillería: {t (la luz), boom (el sonido), d, pan, k, obus|arriba|epica}; la luz se lee con fogonazoSK(t) */
    fogonazos: fog, grimr, oidos: { impacto, blanco, vuelve },
    SKTRI: { retumbos: [1.0, 2.5], bengala: gT.bengala ?? T.bengala + .05, bengalaArde: 6.5, arrodilla: gT.arrodilla ?? T.discrecion - .2, ogroPaso: gT.ogroPaso ?? T.siE + .45, compas: 2.0, groove: [4.0, 22.2] },
    SKPAG: { explota, pasosBrann: cada(P.brann, P.brann + 2.4, .62), tension: [P.malas + .1, P.carga], cuerno: [P.carga, P.carga + .5] },
    SKNAD: { tema: { t0: N.corre, compas: nadB, compases: 24, golpes: cada(N.corre, N.ja + .01, nadB) }, pasos: cada(N.corre + .07, N.clava - .1, .29),
      clava: gN.clava ?? N.clava + .27, tirones: gN.tirones ?? [], tropieza: gN.tropieza ?? N.tropieza + .5, alSuelo: gN.alSuelo ?? N.tropieza + 1,
      pierde: gN.pierde ?? N.pierde + .2, espadaClavada: gN.espadaClavada ?? N.pierde + 1.05,
      /* LA PELEA (D1): golpes [[t, tipo, fuerza]], parones [[t, d]] (hit-stop), escarchero {llega, zarpazos, salto, aterriza, derrapa, carga}, movs {tajo, estocada…};
         silencioParon: cuánto calla la música ANTES de cada parón grande (d ≥ 0,08) */
      golpes: gN.golpes ?? [[N.duelo + 2.2, 'metal', .45]], parones: gN.parones ?? [], escarchero: gN.escarchero ?? {}, movs: gN.movs ?? {}, silencioParon: .14,
      zambullida: gN.zambullida ?? N.casco + .05, cascoSalta: gN.cascoSalta ?? N.casco + .45, cascoCazado: gN.cascoCazado ?? N.casco + 1.15, cascoPuesto: gN.cascoPuesto ?? N.casco + 1.75,
      resbala: gN.resbala ?? N.resbala + .55, clonc: gN.clonc ?? N.resbala + 1.25, ja: N.ja, silba: impacto - 1.45, impacto, blanco, vuelve, pitido: [impacto + .04, impacto + 9.5],
      latidos: cada(vuelve + .1, C.mira, 1, (t, k) => t + .02 * k * k).filter(t => t < C.mira) },
    SKCON: { ruedas: [[C.carro, 1], [C.carro + .85, .9], [C.carro + 1.7, .7]].concat(cada((gC.seVan ?? C.se_van + .2) + .07, C.END - .1, .85, (t, k) => [t, Math.max(.25, .9 - .13 * k)])), para: gC.carroPara ?? C.mira - .1,
      pasosTrasgos: cada(C.carro + .1, C.carro + 2.1, .33, t => [t, 1]).concat(cada((gC.seVan ?? C.se_van) + .15, C.END - .2, .36, (t, k) => [t, Math.max(.2, 1 - .08 * k)])),
      miradas: [C.mira, C.mira + .9, C.mira + 1.8], lapiz: [[gC.lapiz1 ?? C.cuaderno + .3, (gC.lapiz1 ?? C.cuaderno + .3) + 1.4], [gC.lapiz2 ?? C.apunta, (gC.lapiz2 ?? C.apunta) + 1.0]], seVan: gC.seVan ?? C.se_van + .2 },
    SKARR: { tirones: cada(A.arrastra, A.grieta - .3, 1.4), bengala: gA.bengala ?? A.bengala2 + .05, grieta: [gA.grieta ?? A.grieta, gA.cae ?? A.cae], golpes: [.85, 1.35, 1.7, 1.98].map(x => (gA.cae ?? A.cae) + x), gota: A.oscuro + 1.4,
      coro: [[127.5, [38, 45, 50, 53]], [132.6, [34, 46, 50, 53]], [137.7, [31, 43, 50, 55]], [142.8, [33, 45, 49, 52]], [147.9, [38, 45, 50, 53]], [153.0, [34, 46, 50, 53]]].map(([t, ns]) => [t, ns, 5.2]) },
    SKRUI: { goteos: (() => { const o = []; for (let t = R.cueva + .6, k = 0; t < E.END - .5; k++) { o.push(t); t += 2.2 + 2.6 * hsh(k, 19); } return o; })(),
      runas: [0, .39, .74, 1.05, 1.32, 1.57].map((x, i) => [R.runas + x, [50, 53, 57, 60, 62, 65][i]]),
      coro: [[R.cueva + .3, [38, 50, 53, 57], 5.0, 'oo', null, .7], [R.huecos, [39, 50, 57], 4.2, 'oo', 'mm', .7], [R.pedestal, [38, 50, 57, 64], 3.6, 'oo', null, .6]]
        .concat(cada(R.skuggi + 1.8, R.quita - 1, 6.5, (t, k) => [t, [[38, 50, 53, 57], [34, 50, 53, 58], [31, 50, 55, 58], [33, 49, 52, 57]][k % 4], 6.8, 'mm', null, .45])),
      campanas: [[R.cueva + 2.2, 81, .5], [R.cueva + 3.9, 86, .4], [R.huecos + 2.5, 75, .4], [R.pedestal + .1, 86, .8], [R.pedestal + .45, 81, .7], [R.pedestal + .8, 77, .6], [R.pedestal + 1.15, 74, .6]]
        .concat(huecos.map((t, k) => [t, [81, 77, 86, 74, 79][k % 5], .45])),
      arriba: ARRIBA.map(x => x[0]), quita: R.quita, casco: R.quita + .8, crece: R.quita + .2, pone: R.pone },
    SKETE: { eter: [{ t0: E.eter + .4, dur: 3.0, donde: 'costado' }, { t0: E.eter + 3.6, dur: 2.6, donde: 'pierna' }], salto: { t: E.salto, cae: E.salto + .42 }, tema: { t0: E.aleja, compas: 1.0, corta: E.inventario1 },
      coro: [[245.2, [38, 50, 54, 57], 6], [251.5, [43, 50, 55, 59], 6], [257.8, [45, 52, 57, 61], 4]] },
    SKPIM: { alba: { t0: M.sale + .2, compas: 1.7 }, cuervos: [[M.sale + .9, -.6], [M.ve + 1.3, .5]], pasosEscarcha: cada(M.escarcheros, M.quieto - .05, .55),
      semilla: [[M.odio + .05, 74, .6, .5], [M.odio + .75, 81, .3, .8], [M.odio + 1.05, 83, .2, .8], [M.odio + 1.25, 84, .45, .85]],
      tema: { t0: M.pelea, compas: pimB, compases: 11, golpes: cada(M.pelea, M.gana + .01, pimB) }, choques: [.84, 1.34, 1.94, 3.94, 6.04, 6.64].map(x => M.pelea + x),
      brazo: { t: M.brazo, eter: { t0: M.brazo + .35, dur: 2.6 } }, gana: M.gana, ganaCae: M.gana + .9, saca: [M.saca + .3, M.saca + 1.6], intimo: { t0: M.porque - .18, compas: 1.15 },
      pimCorre: cada(M.pim_corre, M.pim_corre + 1.75, .16) },
    SKENG: { t0: eng0, compas: engB, golpes: [G.rotulo_falso, G.rotulo_falso + engB / 2], golpesEpica: [].concat(...cada(eng0, G.disco, engB, (t, b) => [[t, b === 6 ? 1 : b % 2 ? .55 : .75], [t + engB / 2, .4]])).filter(x => x[0] < G.disco),
      grande: G.rotulo_falso, runas: G.runas, circulo: G.circulo, disco: G.disco, atasco: .42, cae: G.cae },
    SKSAL: { tunel: [S.tunel, S.aterriza], caida: [G.cae, S.tunel], aterriza: S.aterriza, tictac: { t0: S.almacen, periodo: 1.0, fin: S.cae2 }, caja: { t0: S.almacen + .7, fin: S.frasco },
      mascar: cada(S.brusca, S.cae2 - .2, .42).filter(t => t < S.cabra - .3 || t > S.cabra + 1.0), balido: S.cabra, frasco: S.frasco, brilla: S.brilla, setas: S.setas, cae: S.cae2 },
    SKFIN: { losa: F.piedra, creditos: { t0: F.creditos, compas: .952, final: F.creditos + 8 * .952 } } }; })();
/* LA LUZ DE LA ARTILLERÍA, para las escenas: {k: 0…1, pan, d} del fogonazo que más luce en t (se apaga en ~0,15–0,35 s; los cercanos, más) */
function fogonazoSK(t) { let k = 0, pan = 0, d = 1; for (const f of SON_SK.fogonazos) { if (f.t > t) break; const x = f.k * (1.15 - f.d) * Math.exp(-(t - f.t) / (.12 + .25 * (1 - f.d))); if (x > k) { k = x; pan = f.pan; d = f.d; } } return { k: Math.min(1, k), pan, d }; }
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* la artillería de toda la película (lo que suena; la luz, en fogonazoSK) */
function sonArtilleriaSK(E, at) { for (const f of SON_SK.fogonazos) { if (f.obus) continue; at(f.boom, a => f.d < .3 ? sonCanonCercaSK(a, f.k, f.pan, f.boom | 0) : sonCanonLejosSK(a, f.k, f.d, f.pan, f.arriba ? 'muylejos' : 'lejos'));
  if (f.arriba) at(f.boom + .35, a => sonRuidoSK(a, .8, { type: 'highpass', f: 3500, vol: .01, atk: .1, rel: .5, dest: sonBusSK('sfxSala') })); } }
/* Grímr: su piedra al empezar cada línea (sonGrimrTodoSK, de lo común); aquí, sus dos líneas grandes pesan más */
const sonPesoGrimrSK = d => d.t === SKENG.no2 ? 1.15 : d.t === SKRUI.skuggi ? 1.25 : null;
/* 1 · FRÍO DE ABRIR: los retumbos en negro, el rótulo (tambor y voces graves), la trinchera (motivo de Hvítmark), LA BENGALA y su silencio */
function sonTriSK(E, at) { const T = SKTRI, X = SON_SK.SKTRI;
  at(T.rotulo, a => sonConBusSK('sala', () => { sonMarcoSK(a, 1.3); sonCoroSK([38, 45], a, 4.4, .9, { voc: 'mm', atk: 1.4, rel: 1.4 }); }));
  sonTocaSK(E, { tema: HVIT_SK, ver: 'trinchera', t0: X.groove[0], compas: X.compas, forma: [['A', 0, 4], ['A', 0, 2]], mel: b => b < 2, voces: true, hasta: T.bengala - .02 });
  at(X.bengala, a => sonBengalaSK(a, 1, { arde: X.bengalaArde }));
  at(X.arrodilla, a => { cloth(a, .35, .6); sonPasoNieveSK(a + .15, .7, { s: 2 }); }); at(X.ogroPaso, a => sonPasoNieveSK(a, 1, { peso: 2.6, s: 9 }));
  sonTocaSK(E, { tema: HVIT_SK, ver: 'trinchera', t0: X.groove[1], compas: X.compas, forma: [['A', 0, 4], ['A', 0, 4], ['A', 0, 4], ['A', 0, 2]], mel: b => b === 5 || b === 6, voces: true, hasta: SON_SK.SKPAG.explota - .02, v: .85 }); }
/* 2 · LA PAGA: los cascos de Brann (y su tuba), el ¡hurra!, la explosión en la loma (en fogonazos) y su silencio, la tensión y el cuerno de la carga */
function sonPagSK(E, at) { const P = SKPAG, X = SON_SK.SKPAG;
  X.pasosBrann.forEach((t, k) => at(t, a => sonPasoNieveSK(a, 1, { peso: 2.2, s: k })));
  [[38, 0], [33, .45], [38, .9]].forEach(([n, dt]) => at(P.brann + dt, a => sonConBusSK('mus', () => sonTubaSK(n, a, .38, 1.1))));
  at(P.hurra, a => sonConBusSK('mus', () => { sonMarcoSK(a, .8, 'alto'); sonMarcoSK(a + .14, 1); sonChienSK(a, .6, .25); }));
  at(X.tension[0], a => sonConBusSK('mus', () => sonCuerdasSK([38, 39, 50], a, X.tension[1] - X.tension[0], .8, { atk: 1.5, trem: 9, f: 1200, rel: .2 })));
  for (let t = X.tension[0] + .2, k = 0; t < X.tension[1] - .2; t += .75, k++) { const v = .35 + .03 * k; at(t, a => sonTimbalSK(38, a, v, sonBusSK('mus'))); }
  at(X.cuerno[0], a => { sonCuernoSK(45, a, .55, 1); sonRedobleSK(a, SKNAD.corre - X.cuerno[0], .2, 1, sonBusSK('mus')); }); at(X.cuerno[1], a => sonCuernoSK(50, a, .7, 1.1)); }
/* ===================================================================== LA PELEA DE LA TIERRA DE NADIE (la de D1, golpe a golpe) ===================================================================== */
/* el chirrido del hielo al resbalar (sin el golpe: ese llega en su golpe) */
function sonChirridoSK(at, v = 1) { const d = sonBusSK('sfx'); tone(800, at, .28, .025 * v, 'sine', 2300, d, .01); tone(810, at, .28, .012 * v, 'square', 2320, d, .01); noiseHit(at, .5, { type: 'bandpass', f: 2200, f2: 1200, q: 2, vol: .05 * v, atk: .05, dest: d }); }
/* el hielo que rasca al derrapar: ruido arenoso (trémolo cuadrado a 38 Hz) que baja, y un chillido */
function sonRaspaHieloSK(at, dur = .9, v = 1, pan = 0) { const ac = AU.ac, d = sonPanSK(sonBusSK('sfx'), pan), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.setValueAtTime(3400, at); bp.frequency.exponentialRampToValueAtTime(1500, at + dur); l.type = 'square'; l.frequency.value = 38; lg.gain.value = .45; am.gain.value = .55; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + .04); g.gain.linearRampToValueAtTime(.05 * v, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur); s.connect(bp); bp.connect(am); am.connect(g); g.connect(d); s.start(at, hsh(at, 3) * 2); l.start(at); s.stop(at + dur + .05); l.stop(at + dur + .05);
  tone(1700, at + .05, dur * .6, .008 * v, 'sine', 1200, d, .02); }
/* EL CORTE DE LA ESTACA: el ¡CLINC! de la hoja, la madera que salta y el alambre que se suelta y vibra («bwoiiing») */
function sonCorteSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'); [[2900, 1, .35], [4300, .6, .25], [6100, .3, .15]].forEach(([f, a, du]) => tone(f, at, du, .03 * v * a, 'sine', f * .997, d, .001)); noiseHit(at, .02, { type: 'highpass', f: 3500, vol: .1 * v, dest: d });
  noiseHit(at + .01, .06, { type: 'bandpass', f: 950, q: 2, vol: .08 * v, dest: d }); tone(310, at + .01, .07, .04 * v, 'triangle', 240, d, .001);
  const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), a = at + .04, du = 1.3; os.type = 'sawtooth'; os.frequency.setValueAtTime(190, a); os.frequency.exponentialRampToValueAtTime(150, a + du);
  l.frequency.value = 9; lg.gain.setValueAtTime(26, a); lg.gain.exponentialRampToValueAtTime(2, a + du); l.connect(lg); lg.connect(os.frequency); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 1.6;
  g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.06 * v, a + .01); g.gain.exponentialRampToValueAtTime(.0005, a + du); os.connect(bp); bp.connect(g); g.connect(d); os.start(a); l.start(a); os.stop(a + du + .05); l.stop(a + du + .05); }
/* el zarpazo del Escarchero: aire rápido y uñas de hielo */
function sonZarpaSK(at, v = 1, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan); noiseHit(at, .22, { type: 'bandpass', f: 900, f2: 3200, q: 1.1, vol: .1 * v, atk: .12, dest: d });
  for (let i = 0; i < 4; i++) tone(3400 + 900 * hsh(i, 5), at + .1 + i * .018, .05, .008 * v, 'sine', null, d, .001); }
/* hielo hueco: el ¡TONC! (la espada en la cabeza de cristal) y el ¡CLONC! grande */
function sonToncSK(at, v = 1) { const d = sonBusSK('sfx'); tone(330, at, .3, .12 * v, 'triangle', 250, d, .002); tone(990, at, .15, .03 * v, 'sine', 800, d, .002); noiseHit(at, .05, { type: 'bandpass', f: 1300, q: 1.5, vol: .1 * v, dest: d });
  for (let k = 0; k < 5; k++) tone(3200 + 2800 * hsh(k, 61), at + .03 + k * .04, .15, .008 * v, 'sine', null, d, .001); }
/* TODA LA PELEA: los golpes (por tipo y por cuál es), los movimientos de SKI, el Escarchero y los parones (la música calla un instante antes de los grandes) */
function sonPeleaSK(E, at, X) { const Mv = X.movs || {}, Es = X.escarchero || {}, ids = { clava: X.clava, suelta: X.suelta ?? Mv.tropiezo, alSuelo: X.alSuelo, culo: Mv.recibe != null ? Mv.recibe + .28 : null, aterriza: Es.aterriza, derrapa: Es.derrapa };
  const es = (t, k) => ids[k] != null && Math.abs(t - ids[k]) < .03;
  for (const [t, tipo, f] of X.golpes) { const v = .7 + f;
    if (tipo === 'nieve') { if (es(t, 'clava')) at(t, a => sonClavaSK(a, 1));
      else if (es(t, 'suelta')) at(t, a => { tone(480, a, .09, .05, 'sine', 1100, AU.bS, .002); noiseHit(a, .2, { type: 'highpass', f: 2500, vol: .05 }); });
      else if (es(t, 'culo')) at(t, a => { thump(a, 1.1, 68); noiseHit(a, .35, { type: 'lowpass', f: 1600, vol: .1 }); sonEstrellasSK(a + .18, 1, 2); });
      else if (es(t, 'aterriza')) at(t, a => sonPasoNieveSK(a, 1.2, { peso: 2.4, hielo: true, s: 21 }));
      else if (es(t, 'derrapa')) at(t, a => sonRaspaHieloSK(a, .9, 1, .4));
      else at(t, a => { thump(a, .5 + f, 80); noiseHit(a, .3, { type: 'lowpass', f: 1600, vol: .1 * v }); sonPasoNieveSK(a, v, { s: (t * 7) | 0 }); }); }
    else if (tipo === 'corte') at(t, a => sonCorteSK(a, 1));
    else if (tipo === 'golpe') at(t, a => { thump(a, .6 + f, 100); noiseHit(a, .05, { type: 'bandpass', f: 1500, q: 1, vol: .15 * v }); cloth(a, .25, .7); });
    else if (tipo === 'metal') at(t, a => sonParadaSK(a, v));
    else if (tipo === 'hielo') at(t, a => { sonToncSK(a, v); if (f >= .6) { sonCascoSK(a, .8); sonEstrellasSK(a + .25, .9, 3); } });
    else if (tipo === 'clavada') at(t, a => sonClavaSK(a, .8, true));
    else if (tipo !== 'zarpa') at(t, a => thump(a, v, 90)); }
  /* los zarpazos (el aire antes del golpe), el salto, la llegada y la carga del Escarchero */
  (Es.zarpazos || []).forEach((t, k) => at(Math.max(0, t - .12), a => sonZarpaSK(a, 1, k % 2 ? .3 : -.2)));
  if (Es.salto != null) at(Es.salto, a => { whoosh(a, .35, .5, 300, 1200); sonPasoNieveSK(a, .8, { hielo: true, s: 23 }); });
  if (Es.llega != null) for (let k = 0; k < 4; k++) at(Es.llega - 1.4 + k * .35, a => sonPasoNieveSK(a, .5 + k * .15, { peso: 1.6, hielo: true, s: 30 + k, pan: .5 }));
  if (Es.carga != null) for (let t = Es.carga, k = 0; t < X.resbala - .05; t += .21, k++) at(t, a => sonPasoNieveSK(a, .8, { peso: 1.6, hielo: true, s: 40 + k, pan: .3 }));
  /* los movimientos de SKI: el aire de cada tajo, la esquiva, rodar por la nieve, levantarse, huir */
  const corte = (t, du, v, f0, f1) => { if (t != null) at(t, a => whoosh(a, du, v, f0, f1)); };
  corte(Mv.tajo, .25, .6, 500, 2600); corte(Mv.estocada, .18, .55, 800, 3000); corte(Mv.parada, .12, .4, 700, 2200); corte(Mv.contra, .1, .55, 900, 3200); corte(Mv.tajoH, .3, .7, 500, 2800); corte(Mv.tajoArriba, .25, .7, 600, 3400);
  if (Mv.esquiva != null) at(Mv.esquiva, a => { cloth(a, .25, .8); whoosh(a, .2, .3, 300, 1000); });
  if (Mv.rodar != null) at(Mv.rodar, a => { cloth(a, .5, .9); for (let k = 0; k < 3; k++) sonPasoNieveSK(a + .08 + k * .15, .7, { s: 50 + k }); });
  if (Mv.caida != null && X.alSuelo != null) at(Mv.caida, a => tone(1500, a, Math.max(.2, X.alSuelo - Mv.caida), .016, 'sine', 480, AU.bS, .01));   /* el silbato de émbolo que baja */
  if (Mv.levantarse != null) at(Mv.levantarse, a => { cloth(a, .4, .6); sonPasoNieveSK(a + .3, .6, { s: 55 }); });
  if (Mv.huye != null && Mv.vuelta != null) { for (let t = Mv.huye, k = 0; t < Mv.vuelta; t += .27, k++) at(t, a => sonPasoNieveSK(a, .75, { s: 60 + k, pan: .2 })); at(Mv.vuelta, a => { cloth(a, .3, .6); sonRaspaHieloSK(a, .3, .4); }); }
  /* LOS PARONES (sonParonesSK, de lo común): la música calla X.silencioParon s antes de cada parón grande y vuelve cuando se suelta la imagen */
  sonParonesSK(at, X.parones, X.silencioParon); }
/* 3 · TIERRA DE NADIE: EL TEMA DE SKI EN HUIDA (A · B · A con trompeta), los golpes del duelo torpe (en los instantes que dibuja D1), el ¡Ja!,
   la artillería que se acerca, EL OBÚS, el pitido y el corazón */
function sonNadSK(E, at) { const N = SKNAD, X = SON_SK.SKNAD;
  sonTocaSK(E, { ver: 'huida', t0: X.tema.t0, compas: X.tema.compas, forma: [['A', 0, 8], ['B', 0, 8], ['A', 0, 8]], tp: b => b >= 16, hasta: N.ja });
  at(N.ja, a => sonConBusSK('mus', () => { sonMetalesSK([50, 54, 57, 62], a, .7, 1.3, { sfz: true }); sonTubaSK(38, a, .6, 1.2); sonPlatoSK(a, .8, 1.8); sonMarcoSK(a, 1.1); }));
  X.pasos.forEach((t, k) => at(t, a => sonPasoNieveSK(a, .8, { s: k, pan: -.2 })));
  at(X.clava, a => sonClavaSK(a)); X.tirones.forEach((t, k) => at(t, a => { noiseHit(a, .08, { type: 'bandpass', f: 1500 + 300 * (k % 3), q: 2, vol: .05 }); tone(260 + 20 * k, a, .12, .015, 'triangle', 200, AU.bS, .002); }));
  sonPeleaSK(E, at, X);
  [.1, .32, .54].forEach(dt => at(X.pierde + dt, a => whoosh(a, .2, .35, 900, 2200)));
  at(X.zambullida, a => { whoosh(a, .25, .4, 400, 1400); sonPasoNieveSK(a + .2, 1, { s: 13 }); });
  at(X.cascoSalta, a => sonCascoSK(a, 1)); [.12, .34, .56].forEach(dt => at(X.cascoSalta + dt, a => whoosh(a, .18, .3, 800, 2000)));
  at(X.cascoCazado, a => { sonCascoSK(a, .45); cloth(a, .2, .6); }); at(X.cascoPuesto, a => sonCascoSK(a, .3));
  at(X.resbala, a => sonChirridoSK(a, 1));
  at(X.silba, a => sonSilbaObusSK(a, X.impacto - X.silba, 1.1, .15));
  at(X.impacto, a => { sonCanonCercaSK(a, 1.35, .1, 7); sonPitidoSK(a + .04, X.pitido[1] - X.pitido[0], 1); });
  X.latidos.forEach((t, k) => at(t, a => sonLatidoSK(a, Math.max(.35, 1 - k * .06)))); }
/* 4 · CONTABILIDAD: el carro que llega, tres miradas (tres pizzicatos), el lápiz (y su punto final), el carro que se va y Pim que mira atrás */
function sonConSK(E, at) { const C = SKCON, X = SON_SK.SKCON;
  X.ruedas.forEach(([t, v], k) => at(t, a => sonRuedaSK(a, v, k)));
  X.pasosTrasgos.forEach(([t, v], k) => at(t, a => sonPasoNieveSK(a, .45 * v, { s: k + 40, pan: .3 })));
  X.miradas.forEach((t, k) => at(t, a => sonConBusSK('mus', () => sonPizzSK([38, 33, 38][k], a, 1.4, .5))));
  at(C.cuaderno, a => paperFlip(a, .8)); X.lapiz.forEach(([a0, a1], k) => at(a0, a => sonLapizSK(a, a1 - a0, 1, k === 1)));
  at(C.pim_mira, a => sonConBusSK('sala', () => sonCoroSK([38, 45, 50, 53], a, 3.2, .55, { voc: 'mm', atk: .8, rel: 1.2 }))); }
/* 5 · ARRASTRARSE: los tirones, un coro bajo y solo, la bengala lejos, la nieve que cede, la caída y la gota en la oscuridad */
function sonArrSK(E, at) { const X = SON_SK.SKARR;
  X.tirones.forEach((t, k) => at(t, a => sonArrastreSK(a, 1, k)));
  X.coro.forEach(([t, ns, du]) => at(t, a => sonConBusSK('sala', () => sonCoroSK(ns, a, du, .5, { voc: 'oo', atk: 1.5, rel: 1.5 }))));
  at(X.bengala, a => sonBengalaSK(a, .8, { lejos: true, arde: 5 }));
  at(X.grieta[0], a => sonGrietaSK(a, X.grieta[1] - X.grieta[0])); at(X.grieta[1], a => sonCaidaSK(a, 1, X.golpes.map(t => t - X.grieta[1])));
  at(X.gota, a => sonGoteoSK(a, 1.3, 3)); }
/* 6 · LAS RUINAS: gotas, coro sin palabras, campanas de hielo, los Huecos, LAS RUNAS una a una, la artillería por encima de la roca, el casco y LA MÁSCARA */
function sonRuiSK(E, at) { const R = SKRUI, X = SON_SK.SKRUI;
  X.goteos.forEach((t, k) => at(t, a => sonGoteoSK(a, .7 + .5 * hsh(k, 5), k)));
  X.coro.forEach(([t, ns, du, voc, a2, v]) => at(t, a => sonConBusSK('cueva', () => sonCoroSK(ns, a, du, v, { voc, a: a2 || undefined, atk: 1.2, rel: 1.6 }))));
  at(R.huecos, a => sonRuidoSK(a, 3.5, { type: 'bandpass', f: 260, q: 1.4, brown: true, vol: .03, vol2: .06, atk: 1.5, rel: 1.5, dest: sonBusSK('cuevaFx') }));
  X.campanas.forEach(([t, n, v]) => at(t, a => sonCampanaSK(n, a, v)));
  X.runas.forEach(([t, n]) => at(t, a => sonRunaSK(a, n, 1)));
  at(X.quita, a => { sonRuidoSK(a, .45, { type: 'bandpass', f: 2200, q: 2, vol: .025, atk: .1, rel: .15, dest: sonBusSK('sfx') }); cloth(a, .4, .6); }); at(X.casco, a => sonCascoSK(a, .7));
  const dc = X.pone - X.crece; at(X.crece, a => sonConBusSK('cueva', () => { sonCoroSK([38, 50, 57, 62], a, dc, .8, { voc: 'oo', a: 'aa', crece: 1, atk: dc - .2, rel: .3 }); sonRuidoSK(a, dc, { type: 'highpass', f: 3000, f2: 7000, vol: .0005, vol2: .04, atk: dc - .05, rel: .02, dest: sonBusSK('cueva') }); }));
  at(X.pone, a => { sonMascaraSK(a, 1); sonConBusSK('cueva', () => { sonCoroSK([38, 50, 54, 57, 62], a, 2.8, 1, { voc: 'aa', atk: .05, rel: 1.4 }); sonTimbalSK(38, a, 1); }); }); }
/* 7 · EL ÉTER: el costado y la pierna (cuando los cubre el inserto de D2), levantarse, el saltito, el coro que se aclara y la cabeza del tema que
   pavonea (y que corta Grímr) */
function sonEteSK(E, at) { const T = SKETE, X = SON_SK.SKETE;
  X.eter.forEach(e => at(e.t0, a => sonEterSK(a, e.dur, 1, { bus: 'cuevaFx' })));
  at(T.levanta, a => { cloth(a, .7, .8); sonPasoNieveSK(a + .5, .6, { s: 3, hielo: true }); creak(a + .3, .4); });
  at(T.manos, a => sonBrilloEterSK(a, .35, sonBusSK('cuevaFx')));
  at(X.salto.t, a => whoosh(a, .3, .4, 500, 1800)); at(X.salto.cae, a => { sonPasoNieveSK(a, 1, { s: 5, hielo: true }); sonConBusSK('mus', () => { sonPizzSK(62, a, 1, .2); sonPizzSK(69, a + .09, 1, .25); }); });
  X.coro.forEach(([t, ns, du]) => at(t, a => sonConBusSK('cueva', () => sonCoroSK(ns, a, du, .4, { voc: 'oo', atk: 1.5, rel: 1.5 }))));
  sonTocaSK(E, { ver: 'huida', t0: X.tema.t0, compas: X.tema.compas, forma: [['A', 0, 4]], hasta: X.tema.corta, v: .8, ligero: true }); }
/* 8 · EL TRASGO: el alba (Hvítmark en zanfona, cuervos), los Escarcheros, EL SILENCIO, «...Odio esto» (la semilla íntima, silbada), la pelea con el tema
   heroico, el brazo (éter corto), «...Eso debería haber dolido» en seco, el cañón, LA VERSIÓN ÍNTIMA y Pim que corre */
function sonPimSK(E, at) { const M = SKPIM, X = SON_SK.SKPIM;
  sonTocaSK(E, { tema: HVIT_SK, ver: 'trinchera', t0: X.alba.t0, compas: X.alba.compas, forma: [['A', 0, 2]], hasta: M.ve, v: .8 });
  X.cuervos.forEach(([t, p], k) => at(t, a => sonCuervoSK(a, 1, p, k)));
  at(M.ve, a => sonConBusSK('mus', () => sonCuerdasSK([38, 39, 50], a, M.quieto - M.ve, .7, { atk: 1.2, trem: 10, f: 1100, rel: .05 })));
  X.pasosEscarcha.forEach((t, k) => at(t, a => sonPasoNieveSK(a, .7, { s: k, hielo: true, pan: .4 })));
  X.semilla.forEach(([t, n, d, v]) => at(t, a => sonConBusSK('sala', () => sonSilbaSK(n, a, d, v))));
  at(M.odio, a => sonConBusSK('sala', () => sonCuerdasSK([50, 54, 57], a, M.pelea - M.odio + .3, .35, { atk: .6, rel: .3, f: 1400 })));
  sonTocaSK(E, { ver: 'huida', t0: X.tema.t0, compas: X.tema.compas, forma: [['A', 0, 8], ['B', 0, 3]], heroico: true, tp: b => b >= 4, hasta: M.gana });
  at(X.gana, a => sonConBusSK('mus', () => { sonMetalesSK([50, 54, 57, 62], a, .8, 1.3, { sfz: true }); sonTubaSK(38, a, .7, 1.2); sonPlatoSK(a, .9, 2); sonTamborSK(a, 1); }));
  X.choques.forEach((t, k) => { at(t - .14, a => whoosh(a, .16, .5, 600, 2600)); at(t, a => sonEspadaSK(a, 1, k + 20, k % 2 ? .3 : -.3)); });
  at(X.brazo.t, a => { noiseHit(a, .05, { type: 'bandpass', f: 900, q: 1, vol: .15 }); thump(a, .4, 120); }); at(X.brazo.eter.t0, a => sonEterSK(a, X.brazo.eter.dur, .8, { corto: true }));
  at(X.gana + .45, a => sonResbalaSK(a, .8)); at(X.ganaCae, a => sonResbalaSK(a, 1, true));
  at(X.saca[0], a => sonHierroSK(a, X.saca[1] - X.saca[0])); at(X.saca[1], a => { thump(a, 1, 70); noiseHit(a, .3, { type: 'lowpass', f: 1500, vol: .08 }); });
  sonTocaSK(E, { ver: 'intima', t0: X.intimo.t0, compas: X.intimo.compas, forma: [['I', 0, 8]], hasta: M.inventario2 + .3 });
  X.pimCorre.forEach((t, k) => at(t, a => sonPasoNieveSK(a, .45 * (1 - k / X.pimCorre.length), { s: k + 70, pan: .5 * k / X.pimCorre.length }))); }
/* EL YUNQUE: los golpes de la forja del rótulo falso */
function sonYunqueSK(at, v = 1, dest) { const d = dest || sonBusSK('epica'); noiseHit(at, .03, { type: 'highpass', f: 2500, vol: .12 * v, dest: d });
  [[1180, 1, 1.4], [2650, .6, .9], [3720, .4, .6], [5100, .25, .4]].forEach(([f, a, du]) => tone(f, at, du, .035 * v * a, 'triangle', f * .995, d, .001)); thump(at, .5 * v, 110); }
/* 9 · EL ENGAÑO: la intro (cuerno, tambores, redoble), LA ÉPICA (A entera y el arranque de B), los golpes de la forja del rótulo, «No.», las runas,
   el círculo y EL DISCO RAYADO: la música se corta en seco y el disco se atasca 0,42 s (tres veces el mismo trozo, como la imagen) antes de que salte la aguja */
function sonEngSK(E, at) { const G = SKENG, X = SON_SK.SKENG, e0 = X.t0, B = X.compas;
  const epi = (t, f) => { if (t < X.disco - .01) at(t, a => sonConBusSK('epica', () => f(a))); };
  epi(e0, a => sonCuernoSK(45, a, 1.15, 1, sonBusSK('epica'))); epi(e0 + B, a => sonCuernoSK(50, a, 1.2, 1.1, sonBusSK('epica')));
  for (let b = 0; b < 2; b++) for (const s of [0, 3]) epi(e0 + b * B + s * B / 6, a => sonTamborSK(a, (b ? .9 : .7) * (s ? .75 : 1)));
  for (let s = 0; s < 12; s++) epi(e0 + s * B / 6, a => sonMarcoSK(a, .15 + .3 * s / 12, s % 3 ? 'alto' : 'bajo'));
  epi(e0, a => sonCuerdasSK([38, 45, 50], a, 2 * B, .9, { atk: 2 * B - .2, rel: .2, f: 1400 })); epi(e0 + 1.5 * B, a => sonRedobleSK(a, B / 2, .2, 1));
  sonTocaSK(E, { ver: 'epica', t0: e0 + 2 * B, compas: B, forma: [['A', 0, 8], ['B', 0, 2]], hasta: X.disco });
  epi(e0 + 2 * B, a => sonPlatoSK(a, .8, 2.2)); epi(X.grande, a => { sonPlatoSK(a, 1.3, 3); sonTamborSK(a, 1.3); sonTimbalSK(38, a, 1.2); });
  X.golpes.forEach((t, k) => epi(t, a => sonYunqueSK(a, k ? .8 : 1.1)));
  at(X.runas, a => sonRunaSK(a, 62, .9, 'sfx')); at(X.circulo, a => sonCirculoSK(a, X.disco - X.circulo + .1));
  at(X.disco, a => { const g = sonBusSK('epica').gain; g.cancelScheduledValues(a); g.setValueAtTime(1, a); g.linearRampToValueAtTime(0, a + .012);
    const tr = X.atasco / 3; for (let k = 0; k < 3; k++) { const b = a + k * tr; sonMetalesSK([57, 62, 66], b, tr * .8, .9, { atk: .005, dest: sonBusSK('sfx'), brillo: 2400 }); sonMarcoSK(b, .6, 'alto', sonBusSK('sfx')); noiseHit(b, .02, { type: 'highpass', f: 3000, vol: .03 }); }
    sonDiscoSK(a + X.atasco, 1); });
  at(X.cae, a => sonCaeVacioSK(a, SKSAL.A - X.cae + .3)); }
/* 10 · LA SALA DE ESPERA: el túnel de mundos, el aterrizaje, EL RELOJ, LA CAJA DE MÚSICA (el tema en menor, que se acaba en el frasco), Brusca, el brillo y las setas */
function sonSalSK(E, at) { const S = SKSAL, X = SON_SK.SKSAL;
  at(X.tunel[0], a => sonTunelSK(a, X.tunel[1] - X.tunel[0])); at(X.aterriza, a => sonAterrizaSK(a, 1));
  sonTictacSK(at, X.tictac.t0, X.tictac.fin, X.tictac.periodo, 1);
  sonCajaSK(E, X.caja.t0, X.caja.fin);
  X.mascar.forEach((t, k) => at(t, a => sonMasticaSK(a, 1, k))); at(X.balido, a => sonBalidoSK(a, 1, .8));
  at(X.frasco, a => sonFrascoSK(a, 1));
  at(X.brilla, a => sonBrillaSK(a, S.nonono - X.brilla + .5, 1)); at(X.setas, a => sonSetasSK(a, 1));
  at(X.cae, a => sonCaeVacioSK(a, S.END - X.cae + .3)); }
/* 11 · SE ANOTA: la losa, Grímr (en sonGrimrTodoSK) y LOS CRÉDITOS: el tema en folk */
function sonFinSK(E, at) { const X = SON_SK.SKFIN;
  at(X.losa, a => sonLosaSK(a, 1));
  sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('artillería', sonArtilleriaSK); parte('Grímr', (E, at) => sonGrimrTodoSK(E, at, sonPesoGrimrSK)); parte('SKTRI', sonTriSK); parte('SKPAG', sonPagSK); parte('SKNAD', sonNadSK); parte('SKCON', sonConSK);
  parte('SKARR', sonArrSK); parte('SKRUI', sonRuiSK); parte('SKETE', sonEteSK); parte('SKPIM', sonPimSK); parte('SKENG', sonEngSK); parte('SKSAL', sonSalSK); parte('SKFIN', sonFinSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL AGACHE ===================================================================== */
const VOL_SK = 3.0, VOZ_SK = 1.5;
/* el recorte por escena (antes del compresor: así cada escena llega a −14 LUFS sin tocar sus notas) */
const TRIM_SK = { SKTRI: 1.08, SKPAG: 1.2, SKNAD: .96, SKCON: 1.04, SKARR: 1.04, SKRUI: 1.1, SKETE: 1.05, SKPIM: 1.35, SKENG: .88, SKSAL: 1.9, SKFIN: .88 };
/* los ambientes por sitio */
const AMB_SK = { viento: { negro: .004, trinchera: .011, nadie: .012, sordo: .008, arrastre: .015, oscuro: .002, cueva: .0035, amanecer: .009, loma: .013 },
  silbo: { trinchera: .0022, nadie: .0018, sordo: .001, arrastre: .003, amanecer: .0015, loma: .002 },
  rumor: { negro: .008, trinchera: .014, nadie: .02, sordo: .016, arrastre: .015, cueva: .005, amanecer: .008, loma: .012 },
  nieve: { trinchera: .0022, nadie: .002, arrastre: .003, amanecer: .0016, loma: .0016 },
  cueva: { cueva: .014, oscuro: .004 }, room: { sala: .011, fin: .007 } };
/* la música baja cuando alguien habla (Grímr la baja más); los efectos y el ambiente, un poco */
const AGACHE_SK = { def: .32, cueva: .3, sala: .35, grimr: .16, sfx: .62, amb: .55 };
/* el dron de zanfona: [entra, lleno, empieza a irse, ido, nivel] */
const DRON_SK = [[SKTRI.rotulo, SKTRI.rotulo + 2.5, SKPAG.malas - 1, SKPAG.malas, .016], [SKCON.se_van, SKCON.se_van + 2.5, SKARR.grieta - .6, SKARR.grieta + .4, .011],
  [SKPIM.sale, SKPIM.sale + 1.6, SKPIM.ve - .4, SKPIM.ve + .3, .013], [SKFIN.creditos - .2, SKFIN.creditos + 1, SKFIN.END, SKFIN.END + .5, .015]];
function sonDronSK(t) { let v = 0; for (const [a, b, c, d, k] of DRON_SK) if (t > a && t < d) v = Math.max(v, k * Math.min(sm((t - a) / (b - a)), 1 - sm((t - c) / (d - c)))); return v; }
/* LOS OÍDOS: desde el obús, el mundo se tapa (paso bajo en música, efectos y ambiente) y vuelve despacio durante «Contabilidad» */
function sonSordoSK(t) { const O = SON_SK.oidos, o = O.impacto, b = O.blanco, s = O.vuelve, c = SKCON.contabilidad, e = SKCON.END, lg = (f0, f1, u) => f0 * Math.pow(f1 / f0, clamp(u));
  if (t < o || t >= e) return 20000; if (t < b) return lg(1200, 260, (t - o) / (b - o)); if (t < s) return 260; if (t < c) return lg(320, 3500, (t - s) / (c - s)); return lg(3500, 20000, (t - c) / (e - c)); }
function filmAudioInitSK() { const ac = AU.ac; sonMasterSK({ vol: VOL_SK, voz: VOZ_SK });
  /* LOS LECHOS: el viento (y su silbido en el alambre), el retumbo de la guerra, la nieve fina, la cueva y la sala */
  auBed('viento', AU.white, 'bandpass', 520, .6); auBed('silbo', AU.white, 'bandpass', 1500, 6); auBed('rumor', AU.brown, 'lowpass', 110, .7);
  auBed('nieve', AU.white, 'highpass', 5200, .4); auBed('cueva', AU.brown, 'bandpass', 240, 1.6); auBed('room', AU.brown, 'lowpass', 200, .5);
  /* EL DRON DE LA ZANFONA (re2 · re2 · la2 · re3 en sierra por la caja nasal, con el aire de la rueda); va por la música */
  { const g = ac.createGain(), hp = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), lp = ac.createBiquadFilter(); g.gain.value = 0; hp.type = 'highpass'; hp.frequency.value = 70; pk.type = 'peaking'; pk.frequency.value = 650; pk.Q.value = 1.2; pk.gain.value = 6; lp.type = 'lowpass'; lp.frequency.value = 1800;
    hp.connect(pk); pk.connect(lp); lp.connect(g); g.connect(AU.mus);
    for (const [n, dt, k] of [[38, -4, 1], [38, 5, .8], [45, 2, .7], [50, -3, .5]]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = NT(n); o.detune.value = dt; og.gain.value = k; o.connect(og); og.connect(hp); o.start(0); }
    const s = ac.createBufferSource(), sf = ac.createBiquadFilter(), sg = ac.createGain(); s.buffer = AU.white; s.loop = true; sf.type = 'bandpass'; sf.frequency.value = 2400; sf.Q.value = .8; sg.gain.value = .05; s.connect(sf); sf.connect(sg); sg.connect(g); s.start(0);
    AU.bedL.zanfona = { g, fl: lp }; } }
/* la mezcla de este capítulo para sonMezclaSK: los ambientes (viento y silbo a rachas), el agache, el recorte por escena y los oídos */
const MEZCLA1_SK = { amb: AMB_SK, racha: ['viento', 'silbo'], agache: AGACHE_SK, trim: TRIM_SK, lp: sonSordoSK };
function filmBedsSK(t, n) { if (!sonMezclaSK(t, n, SON_SK, MEZCLA1_SK)) return;
  const S = AU.bedL.silbo; if (S) S.fl.frequency.setTargetAtTime(1250 + 450 * Math.sin(t * .23) + 200 * Math.sin(t * .71), n, .3);
  bedSet('zanfona', sonDronSK(t), n, .25); }
