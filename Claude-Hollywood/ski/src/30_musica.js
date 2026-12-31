/* =====================================================================
   SKI · LO COMÚN DE LA SERIE · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C
   Lo cargan todos los capítulos (tras 10_reparto, 11_reparto2, 20_decorados y 21_setas); cada capítulo pone su partitura en su src/65_musica.js
   (filmEventsSK, filmAudioInitSK, filmBedsSK y su SON_SK). Aquí no se lee NINGUNA marca de capítulo al cargar: solo funciones y constantes.
   · LA INFRAESTRUCTURA
       MUS_SK                       el estado (caché de nodos por salto, curvas, el bus en curso, el máster y sus cadenas)
       sonMasterSK({vol, voz})      el máster propio: AU.master → recorte (MUS_SK.trim) → compresor (−21 dB, 6:1) → techo suave (recto hasta 0,7;
                                    rodilla tanh hasta 0,84; entre compresor y techo, MUS_SK.post); música, efectos y ambiente → agache → paso bajo → máster; EL PARÓN (MUS_SK.paron, en
                                    la música, detrás del agache); las dos salas largas (4,2 s: salaIn para la música, salaFx para los efectos);
                                    'piedra' (Grímr: no se agacha) y 'directo' (ni agache ni paso bajo). Con window.__soloSK = 'voz'|'resto', lineal
                                    y sin compresor (para medir la voz contra el resto: pruebas/audio.js)
       sonMezclaSK(t, n, X, C)      lo de cada cuadro (para filmBedsSK): lechos por sitio (X.lugares), silencios de comedia (X.mudos), el agache bajo
                                    las voces (C.agache: def, <sitio>, grimr, quien[who], sfx, amb, piedra; X.agacheEsp), el paso bajo (C.lp(t)) y el
                                    recorte por escena (C.trim[SKxxx]) y, si lo hay, la ganancia tras el compresor (C.post[SKxxx]); devuelve {P, corte, mudo, ha}
       sonEscenaSK(t) · sonLugarSK(t, lugares) · sonHablaSK(t)
       sonParonesSK(at, parones, g) la música calla g s antes de cada parón (hit-stop ≥ 0,08 s) y vuelve al soltarse la imagen
       golpeSK(t, lista, tau)       un pulso 0…1 que salta en cada golpe de una lista (para que la imagen siga a la música)
       sonBusSK(nombre) · sonConBusSK(bus, fn) · sonDestSK · sonPanSK · sonNodoSK · sonCurvaSK · sonRuidoSK(at, dur, o)
       buses: 'mus', 'sala', 'cueva', 'epica', 'caja', 'sfx', 'sfxSala', 'cuevaFx', 'lejos', 'muylejos', 'directo', 'piedra'
   · LA PARTITURA EN TEXTO: sonMelSK('re4:3 la4:2 | …'), sonAcordeSK('Am'), sonParteSK(mel, acordes) · sonTocaSK(E, o) toca un tema compás a compás
     en una de las VERSION_SK (huida, epica, intima, folk, trinchera; un capítulo puede añadir las suyas: VERSION_SK.x = {bus, paso, mel})
   · LOS INSTRUMENTOS: sonMarcoSK, sonTamborSK, sonTimbalSK, sonPlatoSK, sonRedobleSK, sonPizzSK, sonMetalesSK, sonTubaSK, sonCuerdasSK, sonCoroSK
     (VOCALES_SK), sonCampanaSK, sonSilbaSK, sonKanteleSK, sonZanfonaSK, sonChienSK, sonCuernoSK, sonCajitaSK
   · LOS DEL DESIERTO (capítulo 3): sonOudSK, sonDarbukaSK, sonCrotalosSK, sonPalmasSK, sonAcordeonSK y sonBallenaSK (el canto de ballena)
   · LOS DEL MAR (capítulo 4, al final del archivo): sonArpaPedalSK, sonArpaGlisSK, sonVibrafonoSK, sonCelestaSK, sonTubaLigadaSK, sonClaveSK, sonCastanuelasSK,
     sonMaquinaSK (la máquina de escribir: tecla, espacio, campanilla y retorno de carro) y sonTimbreMostradorSK · LA RECOLECTORA (de toda la serie):
     TEMA_RECOLECTORA_SK, VERSION_SK.viscosa, sonBabosaSK y sonFrascosSK · VERSION_SK.arpa (el tema en arpa sola)
   · LOS DEL ALMACÉN (capítulo 5, al final del archivo): sonArmonioSK (el órgano de fuelle), sonBotellaSK (una botella soplada), sonMaderaSK (bloque, tronco y
     claves) y sonRegistradoraSK (¡chin!)
   · LAS FIRMAS DE LA SERIE
       TEMA_SK (A, B, I = la armonía íntima, Am = en menor: la caja de música)
       sonGrimrSK(at, v, dur) · sonGrimrTodoSK(E, at, peso)    el acorde de Grímr medio segundo antes de cada línea suya (peso(d) → v o null)
       sonEterSK(at, dur, v, o) · sonBrilloEterSK · ETER_FASES_SK   el éter: brota, cubre, brilla y se alisa
       sonTunelSK(at, dur) · sonCaeVacioSK(at, dur) · sonAterrizaSK(at) · sonBrillaSK(at, dur)   el salto entre mundos
       sonRelojSK · sonTictacSK(at, t0, fin, periodo) · sonCajaSK(E, t0, t1) · sonFrascoSK(at)  el almacén: reloj, caja de música y el frasco nuevo
       sonMasticaSK · sonBalidoSK      Brusca
       sonLosaSK(at) · sonCreditosSK(E, at, t0, compas, n)      la tarjeta final de piedra y los créditos (el tema en folk)
       sonEspadaSK · sonParadaSK · sonEstrellasSK            la espada, la parada que se queda sonando y las estrellitas del golpe
   EL TEMA DE SKI (se silba; re mixolidio, 6/8; el do natural es la chulería; la cabeza «re… la-si | do-si-la-fa#» se reconoce sola)
     6/8 en corcheas (3 = negra con punto, 2 = negra, 1 = corchea). Tesitura re4–fa#5 (silbado, una octava arriba).
       A   | re4·3 la4·2 si4·1 | do5·2 si4·1 la4·2 fa#4·1 | sol4·2 la4·1 si4·2 re5·1 | la4·5 –·1        |
           |  D               |  C          ,  D          |  G                       |  A                |
           | re4·3 la4·2 si4·1 | do5·2 re5·1 mi5·2 do5·1  | re5·2 do5·1 la4·2 fa#4·1 | sol4·2 mi4·1 re4·3 |
           |  D               |  C                       |  D7                      |  A7    ,   D       |
       B   | si4·3 re5·2 si4·1 | la4·3 fa#4·3             | sol4·2 la4·1 do5·2 si4·1 | la4·5 –·1         |
           |  G               |  D                       |  C                       |  D                |
           | si4·3 re5·2 mi5·1 | fa#5·2 mi5·1 re5·2 do5·1 | si4·2 sol4·1 la4·2 do#5·1| re5·5 –·1         |
           |  G               |  D                       |  G     ,   A             |  D                |
     LAS VERSIONES (VERSION_SK): huida (♩. ≈ 126: pizzicato a dos octavas, tuba en 1 y 4, metales con sordina en 3 y 6, el trombón que se
       cae en los compases que aguantan; con o.heroico, tambores; con o.tp, la trompeta con sordina dobla) · epica (♩. ≈ 92: trompas a dos
       octavas, cuerdas arriba, coro «aa», tambor grande, timbales, redobles) · intima (♩. ≈ 52: silbido, kantele en arpegio y cuerdas; otra
       armonía: D | Am,D | G | Asus4,A | Bm | C | G,D | A7,D) · folk (los créditos: zanfona, chien, tambor de marco y voces graves) · y la
       caja de música del almacén: el mismo tema EN MENOR (re · la · si♭ | do · si♭ · la · fa…), desafinado y con la cuerda que se acaba.
   EL ACORDE DE GRÍMR: UNA nota de piedra, la1 (55 Hz) con parciales inarmónicos (2,92 · 4,17 · 5,43 · 7,1) y el roce de la piedra; suena al
     empezar cada línea suya, en toda la serie.
   EL ÉTER (firma de la serie): brota (burbujas de brea), cubre (re2 + mi♭2 por un paso bajo que se abre, el chapoteo), brilla (el acorde de
     cristal mi♭6 · la6 · re7 que sube un pelo: sonBrilloEterSK) y se alisa (el barrido que baja). Las fases, en ETER_FASES_SK.
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS por escena, picos, la voz frente al resto) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
const MUS_SK = { cache: { id: null, nodos: {} }, ac: null, ondas: {}, curvas: {}, bus: null };
/* ---------- utilidades ---------- */
function sonNodoSK(k, mk) { const C = MUS_SK.cache; if (C.id !== AU.buses) { for (const n of Object.values(C.nodos)) { for (const s of n.sal || []) { try { s.disconnect(); } catch (e) { } } for (const s of n.stop || []) { try { s.stop(); } catch (e) { } } } C.nodos = {}; C.id = AU.buses; const P = MUS_SK.paron; if (P && P.context === AU.ac) { P.gain.cancelScheduledValues(0); P.gain.value = 1; } }
  return C.nodos[k] || (C.nodos[k] = mk()); }
function sonCurvaSK(nombre, f) { let c = MUS_SK.curvas[nombre]; if (c) return c; c = new Float32Array(2049); for (let i = 0; i < c.length; i++) c[i] = f(i / 1024 - 1); return MUS_SK.curvas[nombre] = c; }
function sonBusSK(nombre) { return sonNodoSK('bus:' + nombre, () => { const ac = AU.ac, M = MUS_SK, en = ac.createGain(), sal = [], stop = [];
  const via = (dest, g, pre) => { const x = ac.createGain(); x.gain.value = g; (pre || en).connect(x); x.connect(dest); sal.push(x); };
  const lpf = f => { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = .6; en.connect(b); return b; };
  switch (nombre) {
    case 'sala': via(AU.bM, .85); via(M.salaIn, .45); break;
    case 'cueva': via(AU.bM, .55); via(M.salaIn, 1); break;
    case 'epica': via(AU.bM, .9); via(M.salaIn, .32); break;
    case 'caja': { const dl = ac.createDelay(.05), l = ac.createOscillator(), lg = ac.createGain(); dl.delayTime.value = .012; l.frequency.value = .7; lg.gain.value = .0035; l.connect(lg); lg.connect(dl.delayTime); l.start(); stop.push(l); en.connect(dl); via(AU.bM, 1, dl); via(M.salaIn, .5, dl); break; }
    case 'sfx': via(AU.bS, 1); break;
    case 'sfxSala': via(AU.bS, .8); via(M.salaFx, .5); break;
    case 'cuevaFx': via(AU.bS, .6); via(M.salaFx, 1); break;
    case 'lejos': via(AU.bA, 1, lpf(1100)); break;
    case 'muylejos': via(AU.bA, 1.4, lpf(300)); break;
    case 'directo': via(M.directo, 1); break;
    case 'piedra': via(M.piedra, 1); via(M.salaFx, .45); break;
    default: via(AU.bM, 1); }
  return { en, sal, stop }; }).en; }
function sonDestSK(d) { return d || sonBusSK(MUS_SK.bus || 'mus'); }
function sonConBusSK(b, fn) { const p = MUS_SK.bus; MUS_SK.bus = b || p; try { fn(); } finally { MUS_SK.bus = p; } }
function sonPanSK(dest, p) { if (!p) return dest; const pn = AU.ac.createStereoPanner(); pn.pan.value = clamp(p, -1, 1); pn.connect(dest); return pn; }
/* ruido en bucle con envolvente recta, para lo que dura más que el búfer (port de ruidoMN): o = {type, f, f2, q, vol, vol2, atk, rel, brown, dest} */
function sonRuidoSK(at, dur, o) { const ac = AU.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), atk = Math.min(o.atk ?? .05, dur * .8), rel = Math.min(o.rel ?? .2, Math.max(.01, dur - atk));
  s.buffer = o.brown ? AU.brown : AU.white; s.loop = true; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f, at); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, at + dur); f.Q.value = o.q ?? 1;
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(o.vol, at + atk); g.gain.linearRampToValueAtTime(o.vol2 ?? o.vol, at + Math.max(atk, dur - rel)); g.gain.linearRampToValueAtTime(0, at + dur);
  s.connect(f); f.connect(g); g.connect(o.dest || sonBusSK('sfx')); s.start(at, hsh(at, 7) * 2); s.stop(at + dur + .05); }
/* ---------- las partituras en texto: «re4:3 la4:2 si4:1 | …» (corcheas; la duración se queda hasta que cambie; r = silencio) ---------- */
const NOTA_PC_SK = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const AC_TIPO_SK = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], m6: [0, 3, 7, 9], sus4: [0, 5, 7] };
function sonNotaSK(t) { const m = /^([a-g])([#b]?)(\d)$/.exec(t); if (!m) throw new Error('nota mal escrita: ' + t); return 12 * (+m[3] + 1) + NOTA_PC_SK[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); }
function sonMelSK(txt) { return txt.split('|').map(bar => { let p = 0, d = 2; const out = []; for (const tok of bar.trim().split(/\s+/).filter(Boolean)) { const [nm, dd] = tok.split(':'); if (dd) d = +dd; if (nm !== 'r') out.push([p, sonNotaSK(nm), d]); p += d; } return out; }); }
/* un acorde: r = la fundamental en la octava 2 (re2…do#3), n = las notas entre sol3 y fa#4 */
function sonAcordeSK(t) { const m = /^([A-G])([#b]?)(.*)$/.exec(t), iv = m && AC_TIPO_SK[m[3]]; if (!iv) throw new Error('acorde mal escrito: ' + t);
  const pc = ((NOTA_PC_SK[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0)) % 12 + 12) % 12; let r = 36 + pc; if (r < 38) r += 12;
  return { r, n: iv.map(i => 55 + ((pc + i - 7) % 12 + 12) % 12).sort((a, b) => a - b) }; }
function sonParteSK(mel, ac) { return { mels: sonMelSK(mel), acs: ac.split('|').map(b => b.trim().split(',').map(x => sonAcordeSK(x.trim()))) }; }
const TEMA_SK = (() => { const A = 'd4:3 a4:2 b4:1 | c5:2 b4:1 a4:2 f#4:1 | g4:2 a4:1 b4:2 d5:1 | a4:5 r:1 | d4:3 a4:2 b4:1 | c5:2 d5:1 e5:2 c5:1 | d5:2 c5:1 a4:2 f#4:1 | g4:2 e4:1 d4:3';
  return { A: sonParteSK(A, 'D | C,D | G | A | D | C | D7 | A7,D'),
    B: sonParteSK('b4:3 d5:2 b4:1 | a4:3 f#4:3 | g4:2 a4:1 c5:2 b4:1 | a4:5 r:1 | b4:3 d5:2 e5:1 | f#5:2 e5:1 d5:2 c5:1 | b4:2 g4:1 a4:2 c#5:1 | d5:5 r:1', 'G | D | C | D | G | D | G,A | D'),
    I: sonParteSK(A, 'D | Am,D | G | Asus4,A | Bm | C | G,D | A7,D'),
    Am: sonParteSK('d5:3 a5:2 bb5:1 | c6:2 bb5:1 a5:2 f5:1 | g5:2 a5:1 bb5:2 d6:1 | a5:5 r:1 | d5:3 a5:2 bb5:1 | c6:2 d6:1 e6:2 c6:1 | d6:2 c6:1 a5:2 f5:1 | g5:2 e5:1 d5:3', 'Dm | C,Dm | Gm | A | Dm | C | Dm | A,Dm') }; })();
/* ===================================================================== LOS INSTRUMENTOS ===================================================================== */
/* el tambor de marco: 'bajo' (la piel en el centro), 'alto' (en el borde) y 'aro' (el dedo en la madera) */
function sonMarcoSK(at, v = 1, tono = 'bajo', dest) { const d = sonDestSK(dest);
  if (tono === 'aro') { noiseHit(at, .03, { type: 'bandpass', f: 3100, q: 2.5, vol: .03 * v, dest: d }); tone(520, at, .05, .012 * v, 'triangle', 430, d, .001); return; }
  const f = tono === 'alto' ? 170 : 82; tone(f, at, tono === 'alto' ? .2 : .5, .2 * v, 'sine', f * .68, d, .003); tone(f * 1.6, at, .12, .045 * v, 'triangle', f * 1.2, d, .002);
  noiseHit(at, .07, { type: 'lowpass', f: 650, vol: .07 * v, brown: true, dest: d }); noiseHit(at, .025, { type: 'bandpass', f: 1900, q: 1, vol: .025 * v, dest: d }); }
/* el tambor grande (la épica) y el timbal */
function sonTamborSK(at, v = 1, dest) { const d = sonDestSK(dest); tone(64, at, 1.1, .34 * v, 'sine', 40, d, .003); tone(118, at, .25, .1 * v, 'triangle', 72, d, .002); noiseHit(at, .14, { type: 'lowpass', f: 520, vol: .2 * v, brown: true, dest: d }); noiseHit(at, .02, { type: 'bandpass', f: 1300, q: 1, vol: .05 * v, dest: d }); }
function sonTimbalSK(n, at, v = 1, dest) { const d = sonDestSK(dest), f = NT(n); tone(f, at, 1.4, .17 * v, 'sine', f * .985, d, .003); tone(f * 1.5, at, .6, .045 * v, 'sine', f * 1.48, d, .003); tone(f * 2, at, .4, .03 * v, 'sine', null, d, .003); noiseHit(at, .05, { type: 'lowpass', f: 500, vol: .07 * v, brown: true, dest: d }); }
function sonPlatoSK(at, v = 1, dur = 2.6, dest) { const d = sonDestSK(dest); noiseHit(at, .09, { type: 'bandpass', f: 4300, q: .8, vol: .08 * v, dest: d });
  sonRuidoSK(at, dur, { type: 'highpass', f: 5600, vol: .05 * v, vol2: .006 * v, atk: .004, rel: dur * .6, dest: d }); sonRuidoSK(at, dur * .6, { type: 'bandpass', f: 3000, q: 1, vol: .02 * v, vol2: .003 * v, atk: .004, rel: dur * .4, dest: d }); }
function sonRedobleSK(at, dur, v0 = .2, v1 = .9, dest) { const d = sonDestSK(dest), n = Math.max(2, Math.round(dur * 22)); for (let k = 0; k < n; k++) { const u = k / n, w = v0 + (v1 - v0) * u * u, a = at + k * dur / n;
  noiseHit(a, .07, { type: 'bandpass', f: 1900, q: .7, vol: .07 * w, dest: d }); noiseHit(a, .04, { type: 'highpass', f: 4600, vol: .025 * w, dest: d }); } }
/* la cuerda pellizcada (port de pizzMN) */
function sonPizzSK(n, at, v = 1, dur = .3, dest) { const d = sonDestSK(dest), f = NT(n); tone(f, at, dur, .07 * v, 'triangle', null, d, .003); tone(f * 2, at, dur * .45, .018 * v, 'sine', null, d, .003); noiseHit(at, .012, { type: 'bandpass', f: Math.min(5200, f * 5), q: 2, vol: .01 * v, dest: d }); }
/* los metales (port de metalesAV): o.sfz (golpe y cae) · o.mute (sordina: un paso de banda nasal) · o.smear (semitonos que se cae al final: el trombón) · o.brillo */
function sonMetalesSK(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.08, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dest = sonDestSK(o.dest), pk = .016 * v, fin = at + d + .25, br = o.brillo ?? (o.mute ? 2600 : 3200);
  lp.type = 'lowpass'; lp.Q.value = 1.4; lp.frequency.setValueAtTime(400, at); lp.frequency.linearRampToValueAtTime(br, at + .05); lp.frequency.linearRampToValueAtTime(br * .6, at + Math.min(d, .35));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + (o.atk ?? .03)); if (o.sfz) g.gain.linearRampToValueAtTime(pk * .35, at + .22); g.gain.setValueAtTime(o.sfz ? pk * .35 : pk * .85, at + d); g.gain.linearRampToValueAtTime(0, at + d + .08);
  let out = g; if (o.mute) { const bp = ac.createBiquadFilter(), mk = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.6; mk.gain.value = 2.2; g.connect(bp); bp.connect(mk); out = mk; } out.connect(dest); lp.connect(g);
  for (const n of ns) for (const dt of [-8, 7]) { const os = ac.createOscillator(), f = NT(n); os.type = 'sawtooth'; os.frequency.setValueAtTime(f * (o.desde ?? .985), at); os.frequency.exponentialRampToValueAtTime(f, at + .05);
    if (o.smear) { os.frequency.setValueAtTime(f, at + d * .35); os.frequency.exponentialRampToValueAtTime(f * Math.pow(2, o.smear / 12), at + d); } os.detune.value = dt; os.connect(lp); os.start(at); os.stop(fin); } }
/* la tuba (el «um» del um-pa-pa) */
function sonTubaSK(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.08, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(dest), pk = .05 * v;
  lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(220, at); lp.frequency.linearRampToValueAtTime(Math.min(900, f * 9), at + .04); lp.frequency.linearRampToValueAtTime(Math.min(600, f * 5), at + Math.min(d, .25));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .025); g.gain.setValueAtTime(pk * .8, at + d * .8); g.gain.linearRampToValueAtTime(0, at + d + .04); lp.connect(g); g.connect(dd);
  for (const [tp, k] of [['sawtooth', 1], ['square', .5]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f * .97, at); os.frequency.exponentialRampToValueAtTime(f, at + .04); og.gain.value = k; os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .1); }
  tone(f, at, d, .03 * v, 'sine', null, dd, .02); }
/* las cuerdas (port de cuerdasMN, con vibrato): o.atk, o.rel, o.f, o.trem (Hz del trémolo) */
function sonCuerdasSK(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), atk = Math.min(o.atk ?? .28, dur * .9), d = Math.max(atk + .02, dur), rel = o.rel ?? .45, pk = .0115 * v, fin = at + d + rel + .05;
  lp.type = 'lowpass'; lp.frequency.value = o.f ?? 2300; lp.Q.value = .5; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + rel); g.connect(sonDestSK(o.dest));
  if (o.trem) { const am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); am.gain.value = .6; l.frequency.value = o.trem; lg.gain.value = .4; l.connect(lg); lg.connect(am.gain); l.start(at); l.stop(fin); lp.connect(am); am.connect(g); } else lp.connect(g);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.4; vg.gain.value = o.vib ?? 6; vib.connect(vg); vib.start(at); vib.stop(fin);
  for (const n of ns) for (const dt of [-8, 7]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = NT(n); os.detune.value = dt; vg.connect(os.detune); os.connect(lp); os.start(at); os.stop(fin); } }
/* EL CORO SIN PALABRAS (port de coroGospelAV): dos sierras por voz por tres formantes; 'mm' (boca cerrada), 'oo', 'aa'; o.a = la vocal a la que va; o.crece */
const VOCALES_SK = { aa: [[730, 1, 6], [1090, .55, 8], [2440, .2, 11]], oo: [[380, 1, 5], [780, .42, 7], [2300, .09, 11]], mm: [[300, 1, 2], [600, .2, 3], [2200, .02, 8]] };
function sonCoroSK(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.3, dur), atk = Math.min(o.atk ?? .5, d * .6), rel = o.rel ?? .8, v0 = o.voc ?? 'oo', v1 = o.a ?? v0, dest = sonDestSK(o.dest);
  const src = ac.createGain(), out = ac.createGain(), F0 = VOCALES_SK[v0], F1 = VOCALES_SK[v1], fin = at + d + rel * 4, pk = .05 * v * (v0 === 'mm' ? 2.2 : 1);
  F0.forEach(([ff, gn, qq], i) => { const bp = ac.createBiquadFilter(), gg = ac.createGain(); bp.type = 'bandpass'; bp.Q.value = qq; bp.frequency.setValueAtTime(ff, at); if (F1 !== F0) bp.frequency.linearRampToValueAtTime(F1[i][0], at + d * .55);
    gg.gain.setValueAtTime(gn, at); if (F1 !== F0) gg.gain.linearRampToValueAtTime(F1[i][1], at + d * .55); src.connect(bp); bp.connect(gg); gg.connect(out); });
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(pk * (1 - .4 * (o.crece ?? 0)), at + atk); out.gain.linearRampToValueAtTime(pk, at + d); out.gain.setTargetAtTime(0, at + d, rel); out.connect(dest);
  ns.forEach((n, i) => { const h = hsh(n * 7.1 + i, 3.7), l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 4.6 + .9 * h; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(10 + 8 * h, at + Math.min(1.4, d)); l.connect(lg); l.start(at); l.stop(fin);
    for (const dt of [-(6 + 8 * h), 5 + 9 * hsh(i, n)]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = NT(n); os.detune.value = dt; lg.connect(os.detune); os.connect(src); os.start(at); os.stop(fin); } }); }
/* la campana de hielo: cuatro parciales de campana pequeña y una gemela que bate */
function sonCampanaSK(n, at, v = 1, dest) { const d = dest || sonBusSK('cueva'), f = NT(n); [[1, 1, 3.2], [2.76, .42, 1.5], [5.4, .22, .7], [8.93, .1, .35]].forEach(([m, a, du], i) => { tone(f * m, at, du, .022 * v * a, 'sine', f * m * (1 - .0015 * i), d, .002); if (!i) tone(f * 1.003, at, du * .8, .011 * v, 'sine', null, d, .002); }); }
/* el silbido (port de silbaMN, de alguien que silba bien): seno que llega desde abajo, aire en banda y vibrato tarde */
function sonSilbaSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.08, dur), dest = sonDestSK(o.dest);
  noiseHit(at, d, { type: 'bandpass', f, q: 14, vol: .025 * v, atk: .04, dest });
  const os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'sine'; os.frequency.setValueAtTime(f * .95, at); os.frequency.exponentialRampToValueAtTime(f, at + .06); os.frequency.setValueAtTime(f, at + d * .85); os.frequency.exponentialRampToValueAtTime(f * .98, at + d);
  l.frequency.value = 5.6; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(f * .007, at + Math.min(d, .5)); l.connect(lg); lg.connect(os.frequency);
  const pk = .032 * v; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .04); g.gain.setValueAtTime(pk * .9, at + d * .75); g.gain.linearRampToValueAtTime(0, at + d); os.connect(g); g.connect(dest); os.start(at); l.start(at); os.stop(at + d + .05); l.stop(at + d + .05); }
/* el kantele (la cítara nórdica): sierra y triángulo por un paso bajo que se cierra */
function sonKanteleSK(n, at, dur = 1.8, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.3, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(dest), pk = .03 * v;
  lp.type = 'lowpass'; lp.Q.value = 1; lp.frequency.setValueAtTime(Math.min(9000, f * 8), at); lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.6), at + d * .6);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .003); g.gain.exponentialRampToValueAtTime(.0004, at + d); lp.connect(g); g.connect(dd);
  for (const [tp, m, dt, a] of [['sawtooth', 1, -3, .6], ['triangle', 1, 4, 1], ['sine', 2, 1, .3]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.value = f * m; os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .05); }
  noiseHit(at, .01, { type: 'bandpass', f: 3500, q: 1.5, vol: .008 * v, dest: dd }); }
/* LA ZANFONA: la melodía (dos cuerdas a ±5 cents, una caja nasal y la rueda que late) y el chien (el puente que zumbea al dar el golpe de muñeca) */
function sonZanfonaSK(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.08, dur), dd = sonDestSK(dest), hp = ac.createBiquadFilter(), p1 = ac.createBiquadFilter(), p2 = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), am = ac.createGain(), g = ac.createGain(), pk = .016 * v, fin = at + d + .2;
  hp.type = 'highpass'; hp.frequency.value = 220; p1.type = 'peaking'; p1.frequency.value = 620; p1.Q.value = 1.4; p1.gain.value = 7; p2.type = 'peaking'; p2.frequency.value = 1850; p2.Q.value = 2; p2.gain.value = 6; lp.type = 'lowpass'; lp.frequency.value = 3400;
  hp.connect(p1); p1.connect(p2); p2.connect(lp); lp.connect(am); am.connect(g); g.connect(dd);
  const w = ac.createOscillator(), wg = ac.createGain(); w.frequency.value = 6.2; wg.gain.value = .12; am.gain.value = .88; w.connect(wg); wg.connect(am.gain); w.start(at); w.stop(fin);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .025); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + .07);
  for (const dt of [-4, 5]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = f; os.detune.value = dt; os.connect(hp); os.start(at); os.stop(fin); }
  noiseHit(at, .015, { type: 'bandpass', f: 2400, q: 2, vol: .006 * v, dest: dd }); }
function sonChienSK(at, v = 1, dur = .13, dest) { const ac = AU.ac, dd = sonDestSK(dest), os = ac.createOscillator(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), bp = ac.createBiquadFilter(), g = ac.createGain(), fin = at + dur + .3;
  os.type = 'sawtooth'; os.frequency.value = NT(50); l.type = 'square'; l.frequency.value = 37; am.gain.value = .5; lg.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = .9; os.connect(am); am.connect(bp); bp.connect(g); g.connect(dd);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .006); g.gain.setTargetAtTime(0, at + dur * .6, dur * .3); os.start(at); l.start(at); os.stop(fin); l.stop(fin); }
/* el cuerno (un lur): tres sierras que llegan desde abajo, un paso bajo que se abre y aire */
function sonCuernoSK(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.2, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = dest || sonBusSK('sala'), pk = .03 * v, fin = at + d + .5;
  lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(250, at); lp.frequency.linearRampToValueAtTime(1500, at + .18); lp.frequency.linearRampToValueAtTime(1000, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .12); g.gain.setValueAtTime(pk * .9, at + d); g.gain.linearRampToValueAtTime(0, at + d + .3); lp.connect(g); g.connect(dd);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 4.8; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(0, at + .4); vg.gain.linearRampToValueAtTime(12, at + d); vib.connect(vg); vib.start(at); vib.stop(fin);
  for (const [dt, m] of [[-6, 1], [6, 1], [0, .5]]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.setValueAtTime(f * m * .93, at); os.frequency.exponentialRampToValueAtTime(f * m, at + .14); os.detune.value = dt; vg.connect(os.detune); os.connect(lp); os.start(at); os.stop(fin); }
  sonRuidoSK(at, d, { type: 'bandpass', f: f * 3, q: 3, vol: .004 * v, atk: .1, rel: .2, dest: dd }); }
/* una púa de caja de música (desafinada en cents) */
function sonCajitaSK(n, at, v = 1, cents = 0, dest) { const d = dest || sonBusSK('caja'), f = NT(n) * Math.pow(2, cents / 1200); tone(f, at, 1.4, .03 * v, 'sine', null, d, .001); tone(f * 4.07, at, .35, .007 * v, 'sine', null, d, .001); tone(f * 6.9, at, .12, .003 * v, 'sine', null, d, .001); noiseHit(at, .006, { type: 'highpass', f: 5000, vol: .01 * v, dest: d }); }
/* ===================================================================== LOS INSTRUMENTOS DEL DESIERTO (capítulo 3; para toda la serie) =====================================================================
   sonOudSK(n, at, dur, v, o)       el laúd punteado (oud): dos órdenes de cuerda a ±4 cents y un triángulo por un paso bajo que se cierra, la caja (pico en
                                    230 Hz) y la púa; o.desliza (semitonos desde abajo: el oud no tiene trastes), o.trem (Hz: el trémolo de púa en las notas
                                    largas), o.cents, o.dest
   sonDarbukaSK(at, v, golpe, dest) la darbuka: 'dum' (el centro, grave), 'tek' (el borde, seco y brillante), 'ka' (el borde con la otra mano) y 'sak' (palmada)
   sonCrotalosSK(at, v, o)          los crótalos (címbalos de dedo): parciales inarmónicos que baten; o.corto (apagados), o.s (semilla), o.dest
   sonPalmasSK(at, v, n, s, dest)   unas palmas de n personas (cada una a su aire y en su sitio del estéreo)
   sonAcordeonSK(ns, at, dur, v, o) el acordeón de feria (tres lengüetas «musette» a −15, 0 y +14 cents: el temblor); o.stac (picado), o.fuelle (el fuelle que
                                    empuja), o.cae (semitonos que se cae al final: el resoplido), o.brillo, o.atk, o.dest
   sonBallenaSK(at, dur, v, o)      el canto de ballena: un glissando grave (o.f = [Hz al empezar, en la cima, al acabar]; o.pico = cuándo llega a la cima)
                                    que pasa por una vocal «uuoo», con un sub debajo; o.ronco (gruñido), o.alto (el silbido agudo encima), o.vib, o.bus, o.dest */
function sonOudSK(n, at, dur = .7, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.15, dur), dd = sonDestSK(o.dest), pk = .034 * v, fin = at + d + .1;
  if (o.trem && d > .3) { const p = 1 / o.trem; for (let k = 0; k * p < d - .05; k++) sonOudSK(n, at + k * p, k * p + p > d - .05 ? d - k * p : p * 1.8, v * (k ? .62 + .1 * (k % 2) : 1), { ...o, trem: 0, desliza: k ? 0 : o.desliza }); return; }
  const lp = ac.createBiquadFilter(), cu = ac.createBiquadFilter(), g = ac.createGain();
  lp.type = 'lowpass'; lp.Q.value = 1.5; lp.frequency.setValueAtTime(Math.min(7000, f * 9), at); lp.frequency.exponentialRampToValueAtTime(Math.max(260, f * 1.6), at + Math.min(d, .45));
  cu.type = 'peaking'; cu.frequency.value = 230; cu.Q.value = 1.4; cu.gain.value = 6; lp.connect(cu); cu.connect(g); g.connect(dd);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .004); g.gain.exponentialRampToValueAtTime(pk * .4, at + .11); g.gain.exponentialRampToValueAtTime(.0004, at + d);
  const desde = o.desliza ? Math.pow(2, -o.desliza / 12) : .997, llega = o.desliza ? .09 : .015;
  for (const [tp, dt, a] of [['sawtooth', -4, .5], ['sawtooth', 5, .5], ['triangle', 0, .8]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f * desde, at); os.frequency.exponentialRampToValueAtTime(f, at + llega); os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(lp); os.start(at); os.stop(fin); }
  noiseHit(at, .018, { type: 'bandpass', f: Math.min(5000, f * 6), q: 2.5, vol: .02 * v, dest: dd }); noiseHit(at, .03, { type: 'lowpass', f: 400, vol: .012 * v, brown: true, dest: dd }); }
function sonDarbukaSK(at, v = 1, golpe = 'dum', dest) { const d = sonDestSK(dest);
  if (golpe === 'dum') { tone(98, at, .5, .3 * v, 'sine', 64, d, .002); tone(205, at, .09, .07 * v, 'triangle', 130, d, .001); tone(330, at, .16, .02 * v, 'sine', 300, d, .002); noiseHit(at, .06, { type: 'lowpass', f: 450, vol: .08 * v, brown: true, dest: d }); return; }
  if (golpe === 'sak') { noiseHit(at, .05, { type: 'bandpass', f: 1500, q: .8, vol: .16 * v, dest: d }); tone(220, at, .07, .06 * v, 'triangle', 160, d, .001); return; }
  const k = golpe === 'ka' ? .62 : 1, ff = golpe === 'ka' ? .86 : 1;
  noiseHit(at, .035, { type: 'bandpass', f: 3300 * ff, q: 1.6, vol: .13 * v * k, dest: d }); noiseHit(at, .016, { type: 'highpass', f: 6500, vol: .05 * v * k, dest: d });
  tone(1180 * ff, at, .07, .03 * v * k, 'triangle', 1040 * ff, d, .001); tone(2440 * ff, at, .05, .01 * v * k, 'sine', null, d, .001); }
function sonCrotalosSK(at, v = 1, o = {}) { const d = sonDestSK(o.dest), k = 1 + .03 * (hsh(o.s ?? 0, 331) - .5), du = o.corto ? .13 : 1.4;
  noiseHit(at, .012, { type: 'highpass', f: 5200, vol: .045 * v, dest: d });
  [[2390, 1, 1], [3870, .6, .75], [5530, .45, .55], [7410, .25, .4]].forEach(([f, a, x]) => { tone(f * k, at, du * x, .015 * v * a, 'sine', f * k * .9985, d, .001); tone(f * k * 1.0045, at, du * x * .8, .009 * v * a, 'sine', null, d, .001); }); }
function sonPalmasSK(at, v = 1, n = 4, s = 0, dest) { const D = sonDestSK(dest), r = 1 / Math.sqrt(Math.max(1, n));
  for (let j = 0; j < n; j++) { const h = hsh(j + s * 13, 341), a = at + .014 * j * (h - .3), dd = sonPanSK(D, (j / Math.max(1, n - 1) - .5) * 1.2);
    noiseHit(Math.max(0, a), .035, { type: 'bandpass', f: 1050 + 500 * h, q: 1.1, vol: .13 * v * r, dest: dd }); noiseHit(Math.max(0, a) + .008, .05, { type: 'bandpass', f: 1900 + 600 * hsh(j, s + 343), q: 1.3, vol: .06 * v * r, dest: dd }); } }
function sonAcordeonSK(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.07, o.stac ? Math.min(dur, .14) : dur), dd = sonDestSK(o.dest), pk = .012 * v, fin = at + d + .2;
  const hp = ac.createBiquadFilter(), pf = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain();
  hp.type = 'highpass'; hp.frequency.value = 160; pf.type = 'peaking'; pf.frequency.value = 1250; pf.Q.value = 1.3; pf.gain.value = 5; lp.type = 'lowpass'; lp.frequency.value = o.brillo ?? 3600; hp.connect(pf); pf.connect(lp); lp.connect(g); g.connect(dd);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + (o.atk ?? .035)); g.gain.setValueAtTime(pk * (o.fuelle ? .7 : .92), at + d * .3); g.gain.linearRampToValueAtTime(pk * (o.fuelle ? 1.15 : .92), at + d); g.gain.linearRampToValueAtTime(0, at + d + .07);
  for (const n of ns) { const f = NT(n); for (const [dt, tp, a] of [[-15, 'sawtooth', .5], [0, 'square', .4], [14, 'sawtooth', .5]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f, at);
    if (o.cae) { os.frequency.setValueAtTime(f, at + d * .35); os.frequency.exponentialRampToValueAtTime(f * Math.pow(2, o.cae / 12), at + d + .07); } os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(hp); os.start(at); os.stop(fin); } }
  noiseHit(at, Math.min(.12, d), { type: 'bandpass', f: 900, q: .8, vol: .004 * v * ns.length, atk: .02, dest: dd }); }
function sonBallenaSK(at, dur = 3, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.6, dur), dd = o.dest || sonBusSK(o.bus || 'sfxSala'), F = o.f || [55, 98, 41], fin = at + d + .5, pk = .1 * v;
  const fr = p => { p.setValueAtTime(F[0], at); p.exponentialRampToValueAtTime(F[1], at + d * (o.pico ?? .4)); p.exponentialRampToValueAtTime(F[2], at + d); };
  const g = ac.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + d * (o.atk ?? .25)); g.gain.setValueAtTime(pk, at + d * .7); g.gain.linearRampToValueAtTime(0, at + d + .35); g.connect(dd);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = o.vib ?? 4.2; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(20, at + d); vib.connect(vg); vib.start(at); vib.stop(fin);
  const am = ac.createGain(), bp = ac.createBiquadFilter(), bg = ac.createGain(), lp = ac.createBiquadFilter(); am.gain.value = o.ronco ? .55 : 1;
  if (o.ronco) { const l = ac.createOscillator(), lg = ac.createGain(); l.type = 'square'; l.frequency.value = 27; lg.gain.value = .45 * o.ronco; l.connect(lg); lg.connect(am.gain); l.start(at); l.stop(fin); }
  bp.type = 'bandpass'; bp.Q.value = 3.5; bp.frequency.setValueAtTime(300, at); bp.frequency.linearRampToValueAtTime(650, at + d * .45); bp.frequency.linearRampToValueAtTime(260, at + d); bg.gain.value = 2.2;
  lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 1; am.connect(bp); bp.connect(bg); bg.connect(g); am.connect(lp); lp.connect(g);
  const saw = ac.createOscillator(); saw.type = 'sawtooth'; fr(saw.frequency); vg.connect(saw.detune); saw.connect(am); saw.start(at); saw.stop(fin);
  const sub = ac.createOscillator(), sg = ac.createGain(); sub.type = 'sine'; fr(sub.frequency); vg.connect(sub.detune); sg.gain.value = 1.1; sub.connect(sg); sg.connect(g); sub.start(at); sub.stop(fin);
  if (o.alto) { const w = ac.createOscillator(), wg = ac.createGain(), a0 = at + d * .15; w.type = 'sine'; w.frequency.setValueAtTime(F[0] * 9, a0); w.frequency.exponentialRampToValueAtTime(F[1] * 11, a0 + d * .35); w.frequency.exponentialRampToValueAtTime(F[2] * 7, at + d * .9); vg.connect(w.detune);
    wg.gain.setValueAtTime(0, a0); wg.gain.linearRampToValueAtTime(.05 * v * o.alto, a0 + d * .2); wg.gain.linearRampToValueAtTime(0, at + d * .9); w.connect(wg); wg.connect(dd); w.start(a0); w.stop(fin); } }
/* ===================================================================== LAS FIRMAS: GRÍMR Y EL ÉTER ===================================================================== */
/* EL ACORDE DE GRÍMR: una sola nota de piedra (la1) que vuelve cada vez que habla. Suena medio segundo ANTES de su voz (la anuncia) y lo que
   pasa de 150 Hz se apaga en menos de un segundo: debajo de sus letras solo queda la piedra grave (si no, la tapa: medido) */
function sonGrimrSK(at, v = 1, dur = 3.4) { const ac = AU.ac, d = sonBusSK('piedra'), f = 55, g = ac.createGain();
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.17 * v, at + .06); g.gain.setTargetAtTime(0, at + .1, .2 + dur * .1); g.connect(d);
  for (const [ff, a] of [[f, 1], [f * 1.011, .7], [f * 2, .35]]) { const os = ac.createOscillator(), og = ac.createGain(); os.frequency.setValueAtTime(ff * 1.02, at); os.frequency.exponentialRampToValueAtTime(ff, at + .25); og.gain.value = a; os.connect(og); og.connect(g); os.start(at); os.stop(at + dur * 2.2); }
  [[2.92, .3, .9], [4.17, .2, .6], [5.43, .12, .4], [7.1, .07, .25]].forEach(([m, a, du]) => tone(f * m, at, du * .8, .028 * v * a, 'sine', f * m * .995, d, .004));
  noiseHit(at, .35, { type: 'bandpass', f: 150, q: 1.8, vol: .08 * v, brown: true, atk: .03, dest: d }); noiseHit(at, .08, { type: 'bandpass', f: 900, q: 1.2, vol: .015 * v, dest: d }); }
/* Grímr: su piedra medio segundo antes de cada línea suya (peso(d): la fuerza de esa línea, o null para la de siempre: más floja si es corta) */
function sonGrimrTodoSK(E, at, peso) { for (const d of DLG) if (d.who === 'grimr') { const v = (peso && peso(d)) ?? (d.txt.length < 7 ? .75 : 1); at(Math.max(0, d.t - .55), a => sonGrimrSK(a, v)); } }
/* las fases del éter (fracción de su duración), las mismas que dibuja eterFxSK */
const ETER_FASES_SK = { brota: 0, cubre: .25, brilla: .55, alisa: .75 };
/* el brillo del éter: el acorde de cristal mi♭6 · la6 · re7 que sube un pelo, y un batido violeta encima */
function sonBrilloEterSK(at, v = 1, dest) { const d = dest || sonBusSK('sfx'); [[87, .9], [93, .7], [98, .5]].forEach(([n, a], i) => { const f = NT(n); tone(f, at + i * .05, 1.6, .018 * v * a, 'sine', f * 1.018, d, .05); });
  tone(NT(99), at + .1, 1.2, .006 * v, 'sine', null, d, .2); tone(NT(99) * 1.0025, at + .1, 1.2, .006 * v, 'sine', null, d, .2); }
/* EL ÉTER: brota, cubre, brilla y se alisa (ETER_FASES_SK). o.corto (una herida en plena pelea) · o.bus */
function sonEterSK(at, dur = 3, v = 1, o = {}) { const ac = AU.ac, d = o.dest || sonBusSK(o.bus || 'sfx'), D = Math.max(.8, dur), F = ETER_FASES_SK;
  /* lo oscuro: re2 + mi♭2 (y re1) por un paso bajo que se abre al cubrir y se cierra al alisarse */
  const lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.setValueAtTime(120, at); lp.frequency.exponentialRampToValueAtTime(900, at + D * F.cubre + .3); lp.frequency.exponentialRampToValueAtTime(180, at + D);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + D * F.cubre + .2); g.gain.linearRampToValueAtTime(.05 * v, at + D * F.alisa); g.gain.linearRampToValueAtTime(0, at + D + .3); lp.connect(g); g.connect(d);
  for (const [n, tp] of [[38, 'sawtooth'], [39, 'sawtooth'], [26, 'sine']]) { const os = ac.createOscillator(); os.type = tp; os.frequency.value = NT(n); os.connect(lp); os.start(at); os.stop(at + D + .4); }
  /* lo viscoso: burbujas de brea, muchas al brotar y cada vez menos */
  const nb = Math.round(D * (o.corto ? 5 : 8)); for (let k = 0; k < nb; k++) { const h = hsh(k, 913), u = Math.pow(k / nb, 1.4) * F.alisa, t = at + u * D + h * .05, f0 = 70 + 150 * hsh(k, 917); tone(f0, t, .09 + .06 * h, .06 * v * (1 - .5 * u), 'sine', f0 * (1.6 + .5 * h), d, .006); }
  /* el chapoteo: ruido pardo por un paso de banda que se menea */
  { const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), gg = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), t0 = at + D * .12, t1 = at + D * F.brilla + .2; s.buffer = AU.brown; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 5; bp.frequency.value = 520; l.frequency.value = 7.5; lg.gain.value = 300; l.connect(lg); lg.connect(bp.frequency);
    gg.gain.setValueAtTime(0, t0); gg.gain.linearRampToValueAtTime(.22 * v, t0 + .25); gg.gain.linearRampToValueAtTime(0, t1); s.connect(bp); bp.connect(gg); gg.connect(d); s.start(t0); l.start(t0); s.stop(t1 + .05); l.stop(t1 + .05); }
  /* lo brillante y el alisado */
  sonBrilloEterSK(at + D * F.brilla, v, d);
  const ta = at + D * F.alisa; tone(900, ta, D * .22 + .2, .02 * v, 'sine', 140, d, .02); noiseHit(ta, D * .2 + .15, { type: 'bandpass', f: 3000, f2: 380, q: 1.5, vol: .04 * v, atk: .03, dest: d }); noiseHit(at + D, .02, { type: 'bandpass', f: 1800, q: 3, vol: .02 * v, dest: d }); }
/* ===================================================================== ENTRE MUNDOS Y EL ALMACÉN ===================================================================== */
/* la caída al vacío (entre mundos): un aire largo que baja */
function sonCaeVacioSK(at, dur, v = 1) { const d = sonBusSK('sfx'); sonRuidoSK(at, dur, { type: 'bandpass', f: 2400, f2: 260, q: .8, vol: .02 * v, vol2: .1 * v, atk: dur * .5, rel: .3, dest: d }); tone(700, at, dur, .012 * v, 'sine', 120, d, dur * .3); }
/* EL SALTO ENTRE MUNDOS: el aire que se abre y, al pasar, un trozo de cada mundo (cuerno de Hvítmark, setas, ballena de arena, burbujas, juguete, forja) */
function sonTunelSK(at, dur, v = 1) { const d = sonBusSK('sfx');
  sonRuidoSK(at, dur, { type: 'bandpass', f: 300, f2: 2600, q: .7, vol: .02 * v, vol2: .09 * v, atk: dur * .3, rel: dur * .25, dest: d }); sonRuidoSK(at, dur, { brown: true, type: 'lowpass', f: 300, vol: .2 * v, vol2: .3 * v, atk: .3, rel: 1, dest: d });
  [.12, .28, .42, .56, .7, .84].forEach((u, i) => { const a = at + u * dur, dd = sonPanSK(d, i % 2 ? .7 : -.7); whoosh(a, .5, .5 * v, 300, 2000);
    if (i === 0) sonCuernoSK(50, a, .6, .5 * v, dd);
    if (i === 1) { tone(180, a, .5, .05 * v, 'triangle', 320, dd, .02); tone(320, a + .25, .4, .04 * v, 'triangle', 150, dd, .02); }
    if (i === 2) tone(300, a, 1, .03 * v, 'sine', 190, dd, .2);
    if (i === 3) for (let k = 0; k < 8; k++) tone(400 + 300 * hsh(k, 41), a + k * .06, .06, .02 * v, 'sine', 900 + 300 * hsh(k, 43), dd, .003);
    if (i === 4) [86, 90, 93].forEach((n, k) => sonCajitaSK(n, a + k * .09, .6 * v, 0, dd));
    if (i === 5) [[1180, .5], [2650, .3], [3700, .2]].forEach(([f, x]) => tone(f, a, .5, .03 * v * x, 'triangle', f * .99, dd, .001)); }); }
function sonAterrizaSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(85, at, .35, .4 * v, 'sine', 42, d, .003); noiseHit(at, .12, { type: 'lowpass', f: 900, vol: .25 * v, brown: true, dest: d }); noiseHit(at, .2, { type: 'bandpass', f: 420, q: 2.5, vol: .1 * v, dest: d }); creak(at + .25, .6 * v); noiseHit(at + .1, .8, { type: 'bandpass', f: 2500, q: .7, vol: .02 * v, atk: .2, dest: d }); }
/* el suelo que brilla (para el siguiente salto) */
function sonBrillaSK(at, dur, v = 1) { const d = sonBusSK('sala'); [81, 86, 88, 93].forEach((n, i) => { const f = NT(n); tone(f, at + i * dur * .12, dur * (1 - i * .12), .008 * v, 'sine', f * 1.06, d, dur * .4); }); sonRuidoSK(at, dur, { type: 'highpass', f: 4000, f2: 8000, vol: .001, vol2: .012 * v, atk: .1, rel: .4, dest: d }); }
/* el reloj de pared de la sala de espera: tic (k par) y tac (k impar) */
function sonRelojSK(at, k, v = 1) { const d = sonBusSK('sfxSala'), p = k % 2 ? .78 : 1; noiseHit(at, .012, { type: 'bandpass', f: 3000 * p, q: 4, vol: .05 * v, dest: d }); tone(1500 * p, at, .03, .006 * v, 'square', null, d, .001); tone(420 * p, at, .05, .014 * v, 'sine', 300 * p, d, .001); }
/* el tictac de t0 a fin (tic, tac…) */
function sonTictacSK(at, t0, fin, periodo = 1, v = 1) { for (let k = 0, t = t0; t < fin; k++, t += periodo) { const kk = k; at(t, a => sonRelojSK(a, kk, v)); } }
/* el frasco nuevo en la estantería: su brillo de éter y unas cuerdas graves */
function sonFrascoSK(at, v = 1) { sonBrilloEterSK(at + .05, .45 * v, sonBusSK('sala')); sonConBusSK('sala', () => sonCuerdasSK([38, 50], at, 3.4, .6 * v, { atk: .4, rel: 1.2, f: 900 })); }
/* Brusca: masca (papel: un contrato, claro) y bala (un «meeeh» con temblor de cabra: sierra por tres formantes, trémolo a 8,5 Hz) */
function sonMasticaSK(at, v = 1, k = 0) { const d = sonBusSK('sfx'); for (let i = 0; i < 3; i++) noiseHit(at + i * .035 + .015 * hsh(i, k), .03, { type: 'bandpass', f: 2600 + 2200 * hsh(i, k + 1), q: 1.8, vol: .025 * v, dest: d }); tone(120, at, .05, .02 * v, 'sine', 90, d, .002); }
function sonBalidoSK(at, v = 1, dur = .8) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), am = ac.createGain(), la = ac.createGain(), g = ac.createGain(), fin = at + dur + .1;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(360, at); os.frequency.linearRampToValueAtTime(330, at + dur); l.frequency.value = 8.5; lg.gain.value = 22; l.connect(lg); lg.connect(os.frequency); am.gain.value = .6; la.gain.value = .4; l.connect(la); la.connect(am.gain); os.connect(am);
  [[650, 1, 5], [1900, .6, 7], [2700, .35, 9]].forEach(([f, a, q]) => { const bp = ac.createBiquadFilter(), bg = ac.createGain(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(f * .9, at); bp.frequency.linearRampToValueAtTime(f, at + .1); bp.Q.value = q; bg.gain.value = a; am.connect(bp); bp.connect(bg); bg.connect(g); });
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.16 * v, at + .05); g.gain.setValueAtTime(.14 * v, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur); g.connect(d); os.start(at); l.start(at); os.stop(fin); l.stop(fin); }
/* la losa de la tarjeta final: piedra que arrastra y se asienta */
function sonLosaSK(at, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, 1.1, { type: 'bandpass', f: 230, q: 1.6, brown: true, vol: .3 * v, vol2: .1 * v, atk: .15, rel: .4, dest: d }); thump(at + 1, .6 * v, 70); }
/* ===================================================================== EL TEMA Y SUS VERSIONES ===================================================================== */
/* sonTocaSK(E, o): toca un tema (o.tema: TEMA_SK, HVIT_SK) compás a compás. o = { ver, t0, compas, forma: [[parte, compás de la parte, cuántos]…],
   desde, hasta (las notas fuera no se programan), v, mel(b) (¿melodía en el compás b?), tp(b) (la trompeta), heroico, ligero, voces } */
function sonTocaSK(E, o) { const T = o.tema || TEMA_SK, B = o.compas, e8 = B / 6, v = o.v ?? 1, desde = o.desde ?? -1e9, hasta = o.hasta ?? 1e9, V = VERSION_SK[o.ver], bus = o.bus || V.bus || 'mus';
  const put = (t, f) => { if (t >= desde - 1e-4 && t < hasta - 1e-4) E.push([t, a => sonConBusSK(bus, () => f(a))]); };
  const nb = o.forma.reduce((s, f) => s + f[2], 0); let b = 0;
  for (const [parte, k0, n] of o.forma) { const P = T[parte];
    for (let i = 0; i < n; i++, b++) { const k = k0 + i, tb = o.t0 + b * B, acs = P.acs[k % P.acs.length], info = { b, k, parte, nb, o, B, e8, split: acs.length > 1 };
      for (let s = 0; s < 6; s++) if (V.paso) V.paso(s, acs[acs.length > 1 && s >= 3 ? 1 : 0], tb + s * e8, v, info, put);
      if (V.mel && (!o.mel || o.mel(b))) for (const [p, nn, d] of P.mels[k % P.mels.length]) put(tb + p * e8, a => V.mel(nn, a, d * e8, v, info)); } } }
const VERSION_SK = {
  /* LA HUIDA: pizzicato a dos octavas, um-pa-pa de tuba y metales con sordina, el trombón que se cae en los compases que aguantan */
  huida: { bus: 'mus', paso(s, A, t, v, I, put) { const e8 = I.e8, o = I.o, aguanta = I.k % 4 === 3;
      if (s === 0) { put(t, a => sonTubaSK(A.r, a, e8 * 1.5, (o.ligero ? .6 : 1) * v)); put(t, a => sonMarcoSK(a, (o.ligero ? .3 : .55) * v)); if (o.heroico) put(t, a => sonTamborSK(a, (I.k % 4 === 0 ? .7 : .45) * v)); }
      if (s === 3) { const q = A.r + 7 > 49 ? A.r - 5 : A.r + 7; put(t, a => sonTubaSK(q, a, e8 * 1.4, (o.ligero ? .5 : .85) * v)); put(t, a => sonMarcoSK(a, .35 * v, o.heroico ? 'alto' : 'bajo')); }
      if (o.ligero) { if (s === 5) put(t, a => sonMarcoSK(a, .3 * v, 'aro')); return; }
      if (s === 2 && aguanta) put(t, a => sonMetalesSK([A.r + 12], a, e8 * 3, .75 * v, { smear: -3, brillo: 1800 }));
      else if (s === 2 || s === 5) put(t, a => sonMetalesSK(A.n, a, e8 * .55, .5 * v, { mute: true, sfz: true }));
      if (s === 5) put(t, a => sonMarcoSK(a, .3 * v, 'aro')); },
    mel(n, a, d, v, I) { sonPizzSK(n + 12, a, .9 * v, Math.min(.32, d + .05)); sonPizzSK(n, a, .45 * v, .25); if (I.o.tp && I.o.tp(I.b)) sonMetalesSK([n + 12], a, Math.min(d * .8, .45), .45 * v, { mute: true, brillo: 3200 }); } },
  /* LA ÉPICA: trompas a dos octavas y cuerdas arriba; abajo, cuerdas graves, tuba, coro «aa» y trompas en acorde; tambor grande en 1 y 4, timbal, marcos en cada corchea y un redoble al final de cada frase */
  epica: { bus: 'epica', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0 || (s === 3 && I.split)) { const du = (I.split ? 3 : 6) * e8; put(t, a => { sonCuerdasSK([A.r, A.r + 12], a, du * .95, 1.1 * v, { atk: .05, f: 1600 }); sonTubaSK(A.r, a, du * .9, .7 * v); sonCoroSK(A.n, a, du, .8 * v, { voc: 'aa', atk: .15, rel: .5 }); sonMetalesSK(A.n, a, du * .85, .5 * v, { brillo: 2000 }); }); }
      if (s === 0) put(t, a => { sonTamborSK(a, (I.k % 2 ? .8 : 1.05) * v); sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .8 * v); });
      if (s === 3) put(t, a => sonTamborSK(a, .7 * v));
      put(t, a => sonMarcoSK(a, (s === 0 || s === 3 ? .5 : .28) * v, s % 3 ? 'alto' : 'bajo'));
      if (I.k % 4 === 3 && s === 3) put(t, a => sonRedobleSK(a, 3 * e8, .15, .8)); },
    mel(n, a, d, v) { sonMetalesSK([n, n - 12], a, d * .95, .95 * v, { brillo: 2800 }); sonCuerdasSK([n + 12], a, d, .6 * v, { atk: .05, f: 3200 }); } },
  /* LA ÍNTIMA: el silbido, el kantele en arpegio y unas cuerdas lejos */
  intima: { bus: 'sala', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0 || (s === 3 && I.split)) { const du = (I.split ? 3 : 6) * e8; put(t, a => sonCuerdasSK([A.r + 12, ...A.n], a, du, .5 * v, { atk: .5, rel: .8, f: 1500 })); }
      if (s === 0) put(t, a => sonKanteleSK(A.r + 12, a, 2.2, .8 * v)); if (s === 2) put(t, a => sonKanteleSK(A.n[1], a, 1.8, .6 * v)); if (s === 4) put(t, a => sonKanteleSK(A.n[2], a, 1.6, .55 * v)); },
    mel(n, a, d, v) { sonSilbaSK(n + 12, a, d * .92, .85 * v); } },
  /* EL FOLK (los créditos): la zanfona con la melodía, el chien en 1 y 4, el tambor de marco y las voces graves con boca cerrada */
  folk: { bus: 'mus', paso(s, A, t, v, I, put) {
      if (s === 0) put(t, a => { sonMarcoSK(a, .9 * v); sonChienSK(a, .7 * v); sonCoroSK([A.r, A.r + 7], a, I.B * (I.split ? .48 : .95), .5 * v, { voc: 'mm', atk: .2 }); });
      if (s === 3) put(t, a => { sonMarcoSK(a, .55 * v); sonChienSK(a, .45 * v); if (I.split) sonCoroSK([A.r, A.r + 7], a, I.B * .48, .5 * v, { voc: 'mm', atk: .2 }); });
      if (s === 5) put(t, a => sonMarcoSK(a, .3 * v, 'aro')); },
    mel(n, a, d, v) { sonZanfonaSK(n, a, d * .95, v); } },
  /* LA TRINCHERA (el motivo de Hvítmark): tambores de marco lentos, el chien cada dos compases y las voces graves */
  trinchera: { bus: 'mus', paso(s, A, t, v, I, put) { const o = I.o;
      if (s === 0) put(t, a => { sonMarcoSK(a, (I.b % 2 ? .75 : 1) * v); if (I.b % 2 === 0) sonChienSK(a, .5 * v, .2); if (o.voces) sonCoroSK([A.r, A.r + 7], a, I.B * .95, .45 * v, { voc: 'mm', atk: .6, rel: .8 }); });
      if (s === 3) put(t, a => sonMarcoSK(a, .5 * v)); if (s === 5) put(t, a => sonMarcoSK(a, .25 * v, 'aro')); },
    mel(n, a, d, v) { sonZanfonaSK(n, a, d * .95, .9 * v); } } };
/* LA CAJA DE MÚSICA de la sala de espera: el tema de SKI en menor, desafinado, con la cuerda que se acaba (cada vez más lento) hasta la
   última nota, que cae justo en t1 (el frasco) */
function sonCajaSK(E, t0, t1) { const P = TEMA_SK.Am, N = []; P.mels.forEach((bar, k) => bar.forEach(([p, n, d]) => N.push([k * 6 + p, n, false])));
  P.acs.forEach((acs, k) => acs.forEach((A, j) => N.push([k * 6 + j * 3, A.r + 24, true])));
  const U = Math.max(...N.filter(x => !x[2]).map(x => x[0])), e8 = .24, r = Math.max(0, (t1 - t0) / (e8 * U) - 1), tw = u => t0 + e8 * u * (1 + r * Math.pow(u / U, 2));
  N.forEach(([u, n, bajo], i) => { if (u > U) return; const c = (hsh(i, 61) - .5) * 60 + (bajo ? -20 : 0) + (u === U ? -35 : 0), v = bajo ? .45 : .9 * (1 - .25 * u / U); E.push([tw(u), a => sonCajitaSK(n, a, v, c)]); }); }
/* LOS CRÉDITOS: el tema en folk (n compases de A) y el acorde final (zanfona, marco, chien y voces graves) */
function sonCreditosSK(E, at, t0, compas, n = 8) { sonTocaSK(E, { ver: 'folk', t0, compas, forma: [['A', 0, n]] });
  at(t0 + n * compas, a => sonConBusSK('mus', () => { sonZanfonaSK(62, a, 2.2, 1); sonZanfonaSK(57, a, 2.2, .7); sonMarcoSK(a, 1); sonChienSK(a, .8, .3); sonCoroSK([38, 45, 50], a, 2.4, .7, { voc: 'mm', atk: .2 }); })); }
/* ===================================================================== LA PELEA (lo que se repite) ===================================================================== */
/* las espadas: el choque (parciales de acero) */
function sonEspadaSK(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan), k = 1 + .06 * (hsh(s, 307) - .5);
  noiseHit(at, .03, { type: 'highpass', f: 3000, vol: .16 * v, dest: d }); noiseHit(at, .012, { type: 'bandpass', f: 1200, q: 1, vol: .1 * v, dest: d });
  [[1870, 1, .9], [2730, .7, .6], [3980, .5, .5], [5230, .35, .35], [6610, .2, .25]].forEach(([f, a, du]) => tone(f * k, at, du, .03 * v * a, 'sine', f * k * .997, d, .001)); }
/* la parada: ¡CLANG! y el acero que se queda sonando */
function sonParadaSK(at, v = 1) { const d = sonBusSK('sfx'); sonEspadaSK(at, 1.3 * v, 77); [[1870, .5, 2.4], [2730, .3, 1.8], [3980, .15, 1.2]].forEach(([f, a, du]) => { tone(f, at, du, .02 * v * a, 'sine', f * .998, d, .002); tone(f * 1.004, at, du * .8, .012 * v * a, 'sine', null, d, .002); }); thump(at, .3 * v, 140); }
/* las estrellitas del culetazo (y del KO): tres campanitas que dan vueltas de lado a lado */
function sonEstrellasSK(at, v = 1, vueltas = 2) { const d = sonBusSK('sfx'); for (let k = 0; k < 3 * vueltas; k++) { const a = at + k * .17, f = [2637, 3136, 3520][k % 3]; tone(f, a, .22, .012 * v * (1 - k / (3 * vueltas + 1)), 'sine', f * 1.03, sonPanSK(d, [-.5, 0, .5][k % 3]), .004); tone(f * 2.01, a, .08, .003 * v, 'sine', null, d, .002); } }
/* ===================================================================== LA INFRAESTRUCTURA DE MEZCLA ===================================================================== */
/* EL MÁSTER PROPIO (para filmAudioInitSK; o.vol: el volumen del máster del motor, o.voz: la ganancia del bus de las voces). El del motor tiene el
   techo en 0,99; aquí el pico tiene que quedarse por debajo de 0,85. AU.master → recorte → compresor → techo suave (recto hasta 0,7; rodilla tanh
   hasta 0,84); entre el compresor y el techo, MUS_SK.post (C.post[SKxxx]: la ganancia tras el compresor, para las escenas que el compresor no deja
   subir con el recorte). En las pruebas por partes (window.__soloSK = 'voz' | 'resto'), lineal y sin compresor. Los lechos los pone cada capítulo después */
function sonMasterSK(o = {}) { const ac = AU.ac, M = MUS_SK, solo = (typeof window !== 'undefined' && window.__soloSK) || null;
  AU.vol = o.vol ?? 3.0; M.cache = { id: null, nodos: {} }; M.solo = solo;
  try { AU.master.disconnect(); } catch (e) { }
  M.trim = ac.createGain(); M.trim.gain.value = 1; AU.master.connect(M.trim);
  if (solo) { const g = ac.createGain(); g.gain.value = .25; M.trim.connect(g); g.connect(ac.destination); }
  else { const comp = ac.createDynamicsCompressor(), techo = ac.createWaveShaper(); comp.threshold.value = -21; comp.knee.value = 8; comp.ratio.value = 6; comp.attack.value = .004; comp.release.value = .22;
    techo.curve = sonCurvaSK('techo', x => { const m = Math.abs(x); return Math.sign(x) * (m <= .7 ? m : .7 + .14 * Math.tanh((m - .7) / .14)); }); M.post = ac.createGain(); M.post.gain.value = 1; M.trim.connect(comp); comp.connect(M.post); M.post.connect(techo); techo.connect(ac.destination); }
  /* LOS AGACHES Y LOS OÍDOS: cada bus fijo del motor (música, efectos, ambiente) → agache → paso bajo → (solo) → máster, y su envío a la reverb del motor detrás */
  const cadena = (bus, rv) => { const duck = ac.createGain(), lp = ac.createBiquadFilter(), so = ac.createGain(), s = ac.createGain(); try { bus.disconnect(); } catch (e) { }
    bus.connect(duck); duck.connect(lp); lp.type = 'lowpass'; lp.frequency.value = ac.sampleRate * .45; lp.Q.value = .5; lp.connect(so); so.gain.value = solo === 'voz' ? 0 : 1; so.connect(AU.master); s.gain.value = rv; so.connect(s); s.connect(AU.rev); return { duck, lp, so }; };
  M.M = cadena(AU.mus, .2); M.S = cadena(AU.sfx, .14); M.A = cadena(AU.amb, .25);
  /* EL PARÓN: una ganancia más en la música (detrás del agache) que solo mueven los eventos de la pelea; se pone a 1 al saltar */
  M.paron = ac.createGain(); M.M.duck.disconnect(); M.M.duck.connect(M.paron); M.paron.connect(M.M.lp);
  AU.voz.gain.value = solo === 'resto' ? 0 : (o.voz ?? 1.5);
  /* LAS SALAS LARGAS (4,2 s, oscuras al final): una para la música (sale por su agache: los silencios la callan) y otra para los efectos */
  const sala = (seed, dest, k) => { const len = Math.floor(ac.sampleRate * 4.2), ir = ac.createBuffer(2, len, ac.sampleRate), r = mulberry32(seed);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < len; i++) { const u = i / len, w = r() * 2 - 1; l += (w - l) * (.8 - .65 * u); d[i] = l * Math.pow(1 - u, 2.4) * (i < 800 ? i / 800 : 1); } }
    const cv = ac.createConvolver(), pre = ac.createDelay(.1), en = ac.createGain(), so = ac.createGain(); cv.buffer = ir; pre.delayTime.value = .03; so.gain.value = k; en.connect(pre); pre.connect(cv); cv.connect(so); so.connect(dest); return en; };
  M.salaIn = sala(4207, M.M.duck, .35); M.salaFx = sala(4211, M.S.duck, .3);
  M.piedra = ac.createGain(); M.piedra.connect(M.S.lp);
  M.directo = ac.createGain(); M.directo.gain.value = solo === 'voz' ? 0 : 1; M.directo.connect(AU.master);
  return M; }
/* la escena que suena en t (por ESCENAS_SK y Q_SK de 99_pelicula.js: solo se leen al sonar) y el sitio (lugares = [[desde, nombre]…]) */
function sonEscenaSK(t) { let k = ESCENAS_SK[0][0]; for (const [q] of ESCENAS_SK) if (t >= Q_SK[q].A) k = q; return k; }
function sonLugarSK(t, lugares) { let n = 'negro'; for (const [a, x] of lugares) if (t >= a) n = x; return n; }
/* ¿quién habla en t? (las letras de su bocadillo mientras se escriben) */
function sonHablaSK(t) { for (const d of DLG) { const w = d.tw ?? d.txt.length / 15; if (t >= d.t - .12 && t <= d.t + w + .2) return d.who; } return null; }
/* LA MEZCLA DE CADA CUADRO (para filmBedsSK). X = el SON_SK del capítulo ({lugares, mudos: [[desde, hasta, ambiente que queda]…], agacheEsp:
   [[desde, hasta, nivel]…]}); C = { amb: {lecho: {sitio: nivel}}, racha: [lechos que van a rachas], agache: {def, <sitio>, grimr, quien: {who: nivel},
   sfx, amb}, trim: {SKxxx: k}, lp: t → Hz (opcional) }. La música baja cuando alguien habla (un pelo antes); en los silencios, nada.
   Devuelve {P, corte, mudo, ha} para lo propio del capítulo (otros lechos, drones…) */
function sonMezclaSK(t, n, X, C) { const M = MUS_SK; if (!M.M) return null; const P = sonLugarSK(t, X.lugares), corte = X.lugares.some(([a]) => Math.abs(t - a) < .6), tc = corte ? .05 : .4;
  const mudo = (X.mudos || []).find(([a, b]) => t >= a && t < b), kA = mudo ? mudo[2] : 1, gust = .72 + .28 * Math.sin(t * .41) * Math.sin(t * .173 + .6), R = C.racha || [];
  for (const k in C.amb) bedSet(k, (C.amb[k][P] ?? 0) * (R.includes(k) ? gust : 1), n, tc);
  const ha = sonHablaSK(t + .06), esp = (X.agacheEsp || []).find(([a, b]) => t >= a && t < b), A = C.agache, Q = (A.quien && ha) ? A.quien[ha] : null;
  const dM = mudo ? 0 : ha ? (Q ?? (ha === 'grimr' ? A.grimr : esp ? esp[2] : (A[P] ?? A.def))) : 1;
  M.M.duck.gain.setTargetAtTime(dM, n, mudo ? .012 : ha ? .07 : .35);
  M.S.duck.gain.setTargetAtTime(ha ? A.sfx : 1, n, ha ? .08 : .3);
  M.A.duck.gain.setTargetAtTime(kA * (ha ? A.amb : 1), n, mudo ? .03 : ha ? .1 : .4);
  if (A.piedra != null) M.piedra.gain.setTargetAtTime(ha === 'grimr' ? A.piedra : 1, n, ha ? .25 : .4);   /* el acorde de Grímr se asienta bajo su línea (si el capítulo lo pide) */
  const fs = Math.min(C.lp ? C.lp(t) : 20000, AU.ac.sampleRate * .45); for (const c of [M.M, M.S, M.A]) c.lp.frequency.setTargetAtTime(fs, n, .06);
  const esc = sonEscenaSK(t); M.trim.gain.setTargetAtTime(C.trim[esc] ?? 1, n, corte ? .05 : .3);
  if (M.post && C.post) M.post.gain.setTargetAtTime(C.post[esc] ?? 1, n, corte ? .05 : .3);
  return { P, corte, mudo, ha }; }
/* LOS PARONES (hit-stop): la música (y solo ella) calla g s antes de cada parón grande (d ≥ 0,08) y vuelve cuando se suelta la imagen */
function sonParonesSK(at, parones, g = .14) { for (const [t, d] of parones || []) if (d >= .08) at(Math.max(0, t - g), a => { const P = MUS_SK.paron; if (!P) return; P.gain.cancelScheduledValues(a); P.gain.setTargetAtTime(0, a, .012); P.gain.setTargetAtTime(1, a + g + d, .06); }); }
/* un pulso 0…1 que salta en cada golpe de la lista ([t] o [[t, peso]]) y se apaga con tau */
function golpeSK(t, lista, tau = .22) { let m = 0; for (const x of lista) { const a = Array.isArray(x) ? x[0] : x, w = Array.isArray(x) ? x[1] : 1; if (a > t) continue; const y = w * Math.exp(-(t - a) / tau); if (y > m) m = y; } return m; }
/* ===================================================================== LOS INSTRUMENTOS DEL MAR (capítulo 4; para toda la serie) =====================================================================
   sonArpaPedalSK(n, at, dur, v, o)      el arpa de concierto (la del capítulo 2, sonArpaSK, es la del bosque y vive allí): triángulo con parciales un pelo altos por un
                                         paso bajo que se cierra, el pellizco del dedo y la caja; cae en dos tiempos (el golpe y la cola). o.apagada (étouffé), o.armonico
                                         (el armónico: suena una octava arriba, casi un seno), o.cents, o.dest
   sonArpaGlisSK(n0, n1, at, dur, v, o)  un glissando de arpa de n0 a n1 por las notas de o.escala (clases de nota 0…11; si no, re mixolidio); o.curva, o.dur, o.dest
   sonVibrafonoSK(n, at, dur, v, o)      el vibráfono: el parcial de la lámina (×4) y el de la baqueta (×10), una gemela que bate y el motor (o.motor Hz; 0 = parado);
                                         o.seco (con el pedal quitado: corto), o.cents, o.dest
   sonCelestaSK(n, at, v, o)             la celesta: una campanita de fieltro (seno con su octava y su duodécima, la gemela y el macillo); o.dur, o.cents, o.dest
   sonTubaLigadaSK(n, at, dur, v, o)     la tuba que canta ligado: llega a la nota resbalando desde o.desde (otra nota; si no, desde un pelo abajo) en o.porta s, con
                                         vibrato tardío; o.cae (semitonos que se cae al final), o.atk, o.vib, o.dest
   sonClaveSK(n, at, dur, v, o)          el clave (el del capítulo 2, sonClavecinSK, es el de Pliego y vive allí): dos registros (8' de sierra y de pulso estrecho, y 4'),
                                         la púa, el brillo nasal y el martinete que cae al soltar; o.laud (el registro de laúd: apagado), o.cents, o.dest
   sonCastanuelasSK(at, v, golpe, o)     las castañuelas: 'ta' (la mano derecha), 'pi' (la izquierda, más aguda) y 'ria' (el redoble de cuatro dedos); o.lento 0…1 las pasa
                                         a cámara lenta (más graves, más largas y con el aire que llega antes); o.pan, o.dest
   sonMaquinaSK(at, v, tipo, o)          LA MÁQUINA DE ESCRIBIR como percusión: 'tecla' (el tipo contra el rodillo y el rebote), 'espacio' (la barra), 'campanilla' (el
                                         margen: ¡tin!) y 'carro' (el retorno: la carraca que sube y el tope; o.dur = cuánto tarda, el tope cae en at + o.dur); o.s
                                         (semilla), o.pan, o.dest
   sonTimbreMostradorSK(at, v, o)        el timbre de mostrador (¡tin!): el émbolo y la campana, afinada en o.n (nota MIDI; re7 si no); o.apagado (una mano encima),
                                         o.dur, o.pan, o.dest
   LA RECOLECTORA (aparece en cualquier mundo: su música es de la serie)
     TEMA_RECOLECTORA_SK (A y B)         su vals, lento y viscoso, educadísimo: re menor con el mi♭ napolitano (re y mi♭ son las dos notas del éter). 3/4 escrito en
                                         corcheas (6 por compás), como todo: | re5·4 fa5·2 | la5·6 | si♭5·2 la5·2 sol5·2 | mi5·4 do#5·2 | re5·4 fa5·2 | si♭5·4 la5·2 |
                                         sol5·2 mi♭5·2 do#5·2 | re5·6 | sobre Dm | Dm | E♭ | A7 | Dm | Gm | E♭,A7 | Dm. B baja por semitonos (fa mi mi♭ re).
     VERSION_SK.viscosa                  la tuba ligada (cada bajo resbala desde el anterior) y la celesta, que llega siempre un pelo tarde. o.nivel(b) → 0 (ese compás
                                         calla), 1 (solo la tuba) o 2 (todo); o.cuerdas (un colchón grave). La melodía, con o.mel(b), como siempre.
     sonBabosaSK(at, dur, v, o)          se desliza: el roce húmedo que ondula (o.onda Hz), lo pegajoso y el brillo del rastro; o.acerca, o.aleja, o.s, o.dest
     sonFrascosSK(at, v, n, s, dest)     los frascos que le tintinean dentro: n toques de cristal grueso, apagados por la gelatina, con un hilo del brillo del éter
   VERSION_SK.arpa                       EL TEMA DE SKI EN ARPA SOLA (o cualquier tema): el bajo, dos notas de arpegio y la melodía una octava arriba; o.sinArp,
                                         o.armonicos(b) (la melodía de ese compás, en armónicos) */
function sonArpaPedalSK(n, at, dur = 2.6, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * (o.armonico ? 2 : 1) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.25, o.apagada ? Math.min(dur, .32) : dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(o.dest), pk = .036 * v * (o.armonico ? .8 : 1), fin = at + d + .08;
  lp.type = 'lowpass'; lp.Q.value = .8; lp.frequency.setValueAtTime(Math.min(9500, f * (o.armonico ? 4 : 11)), at); lp.frequency.exponentialRampToValueAtTime(Math.max(380, f * 1.8), at + Math.min(d * .4, 1.1));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .004); g.gain.exponentialRampToValueAtTime(pk * .42, at + Math.min(.14, d * .3)); g.gain.exponentialRampToValueAtTime(.0003, at + d); lp.connect(g); g.connect(dd);
  for (const [tp, m, a, dt] of o.armonico ? [['sine', 1, 1, 0], ['sine', 2, .12, 2]] : [['triangle', 1, 1, -2], ['sine', 2, .42, 1], ['sine', 3.004, .2, 0], ['sine', 4.01, .09, 3], ['sawtooth', 1, .1, 3]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.value = f * m; os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(lp); os.start(at); os.stop(fin); }
  noiseHit(at, .012, { type: 'bandpass', f: Math.min(5500, f * 3.5), q: 1.8, vol: .009 * v, dest: dd }); tone(Math.min(220, f * .5), at, .09, .01 * v, 'sine', 110, dd, .003); }
function sonArpaGlisSK(n0, n1, at, dur = .9, v = 1, o = {}) { const esc = o.escala || [2, 4, 6, 7, 9, 11, 0], up = n1 >= n0, N = []; for (let n = n0; up ? n <= n1 : n >= n1; n += up ? 1 : -1) if (esc.includes(((n % 12) + 12) % 12)) N.push(n);
  N.forEach((n, i) => { const u = N.length > 1 ? i / (N.length - 1) : 0; sonArpaPedalSK(n, at + dur * Math.pow(u, o.curva ?? .85), o.dur ?? 1.8, v * (.55 + .45 * u), { dest: o.dest }); }); }
function sonVibrafonoSK(n, at, dur = 2.4, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.12, o.seco ? Math.min(dur, .3) : dur), dd = sonDestSK(o.dest), g = ac.createGain(), am = ac.createGain(), pk = .042 * v, fin = at + d + .1, mot = o.motor ?? 4.6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .003); g.gain.exponentialRampToValueAtTime(pk * .55, at + Math.min(.09, d * .4)); g.gain.exponentialRampToValueAtTime(.0003, at + d); g.connect(am); am.connect(dd);
  if (mot && !o.seco) { const l = ac.createOscillator(), lg = ac.createGain(); am.gain.value = .72; l.frequency.value = mot; lg.gain.value = .28; l.connect(lg); lg.connect(am.gain); l.start(at); l.stop(fin); }
  for (const [m, a, k] of [[1, 1, 1], [1.0016, .3, .8], [4, .2, .3], [10.02, .05, .05]]) { const os = ac.createOscillator(), og = ac.createGain(); os.frequency.value = Math.min(f * m, 20000); og.gain.setValueAtTime(a, at); og.gain.exponentialRampToValueAtTime(a * .02 + 1e-4, at + Math.max(.03, d * k)); os.connect(og); og.connect(g); os.start(at); os.stop(fin); }
  noiseHit(at, .014, { type: 'lowpass', f: Math.min(4000, f * 3), vol: .012 * v, dest: dd }); }
function sonCelestaSK(n, at, v = 1, o = {}) { const f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = sonDestSK(o.dest), du = o.dur ?? 1.3;
  tone(f, at, du, .034 * v, 'sine', f * .9995, d, .002); tone(f * 1.002, at, du * .8, .012 * v, 'sine', null, d, .002); tone(f * 2, at, du * .45, .011 * v, 'sine', null, d, .002); tone(Math.min(f * 3.01, 20000), at, du * .2, .004 * v, 'sine', null, d, .002); tone(Math.min(f * 5.4, 20000), at, .06, .004 * v, 'sine', null, d, .001);
  noiseHit(at, .008, { type: 'bandpass', f: Math.min(5000, f * 2.5), q: 1.5, vol: .007 * v, dest: d }); tone(Math.max(180, f * .25), at, .05, .008 * v, 'triangle', null, d, .002); }
function sonTubaLigadaSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), f0 = o.desde != null ? NT(o.desde) : f * .94, d = Math.max(.15, dur), po = Math.min(o.porta ?? .22, d * .6), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(o.dest), pk = .05 * v, atk = Math.min(o.atk ?? .07, d * .4), fin = at + d + .3;
  lp.type = 'lowpass'; lp.Q.value = 1; lp.frequency.setValueAtTime(200, at); lp.frequency.linearRampToValueAtTime(Math.min(700, f * 6), at + atk + .05); lp.frequency.linearRampToValueAtTime(Math.min(480, f * 4), at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.setValueAtTime(pk * .85, at + d * .75); g.gain.linearRampToValueAtTime(0, at + d + .12); lp.connect(g); g.connect(dd);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 4.4; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(o.vib ?? 7, at + d); vib.connect(vg); vib.start(at); vib.stop(fin);
  for (const [tp, k] of [['sawtooth', 1], ['square', .45], ['sine', .6]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f0, at); os.frequency.exponentialRampToValueAtTime(f, at + po);
    if (o.cae) { os.frequency.setValueAtTime(f, at + d * .6); os.frequency.exponentialRampToValueAtTime(f * Math.pow(2, o.cae / 12), at + d + .1); } vg.connect(os.detune); og.gain.value = k; os.connect(og); og.connect(tp === 'sine' ? g : lp); os.start(at); os.stop(fin); } }
function sonClaveSK(n, at, dur = .5, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.1, o.laud ? Math.min(dur, .16) : dur), hp = ac.createBiquadFilter(), pf = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(o.dest), pk = .016 * v, cola = Math.min(d, o.laud ? .12 : 1.1);
  hp.type = 'highpass'; hp.frequency.value = 150; pf.type = 'peaking'; pf.frequency.value = 2400; pf.Q.value = 1.2; pf.gain.value = 5; lp.type = 'lowpass'; lp.Q.value = 1; lp.frequency.setValueAtTime(Math.min(10500, f * 16), at); lp.frequency.exponentialRampToValueAtTime(Math.max(900, f * 3.5), at + Math.min(.5, d));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .002); g.gain.exponentialRampToValueAtTime(pk * .5, at + Math.min(.06, cola * .4)); g.gain.exponentialRampToValueAtTime(pk * .06, at + cola); g.gain.setValueAtTime(pk * .06, at + d + .001); g.gain.linearRampToValueAtTime(0, at + d + .04);
  hp.connect(pf); pf.connect(lp); lp.connect(g); g.connect(dd);
  for (const [m, a, dt, tp] of [[1, 1, -4, 'sawtooth'], [1, .6, 5, 'pulse12'], [2, .5, 2, 'sawtooth']]) { const os = ac.createOscillator(), og = ac.createGain(); oscW(os, tp); os.frequency.value = f * m; os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(hp); os.start(at); os.stop(at + d + .1); }
  noiseHit(at, .005, { type: 'highpass', f: 4000, vol: .014 * v, dest: dd }); if (!o.laud && d > .2) noiseHit(at + d, .012, { type: 'bandpass', f: 1500, q: 2, vol: .004 * v, dest: dd }); }
function sonCastanuelasSK(at, v = 1, golpe = 'ta', o = {}) { const L = clamp(o.lento ?? 0), D = o.pan ? sonPanSK(sonDestSK(o.dest), o.pan) : sonDestSK(o.dest), kf = 1 - .5 * L, kd = 1 + 5 * L;
  if (golpe === 'ria') { for (let j = 0; j < 4; j++) sonCastanuelasSK(at + j * .045 * kd, v * (.45 + .14 * j), j === 3 ? 'ta' : 'pi', { lento: L, dest: D }); return; }
  const f = (golpe === 'pi' ? 2350 : 1750) * kf, k = golpe === 'pi' ? .7 : 1;
  if (L > .05) noiseHit(Math.max(0, at - .09 * kd), .09 * kd, { type: 'bandpass', f: f * .8, f2: f, q: 2, vol: .02 * v * k * L, atk: .085 * kd, dest: D });
  noiseHit(at, .02 * kd, { type: 'bandpass', f: f * 1.3, q: 2.2, vol: .13 * v * k, dest: D }); tone(f, at, .035 * kd, .04 * v * k, 'triangle', f * .82, D, .001); tone(f * 1.52, at, .02 * kd, .014 * v * k, 'sine', null, D, .001); tone(f * .5, at, .05 * kd, .02 * v * k, 'sine', f * .42, D, .002); }
function sonMaquinaSK(at, v = 1, tipo = 'tecla', o = {}) { const d = o.pan ? sonPanSK(sonDestSK(o.dest), o.pan) : sonDestSK(o.dest), h = hsh(o.s ?? 0, 517), k = 1 + .12 * (h - .5);
  if (tipo === 'campanilla') { const f = 2093 * (o.k ?? 1); [[1, 1, 1.1], [2.76, .35, .5], [5.4, .12, .2]].forEach(([m, a, du]) => tone(Math.min(f * m, 20000), at, du, .03 * v * a, 'sine', Math.min(f * m, 20000) * .9992, d, .001)); tone(f * 1.004, at, .8, .01 * v, 'sine', null, d, .001); noiseHit(at, .008, { type: 'bandpass', f: 3000, q: 3, vol: .03 * v, dest: d }); return; }
  if (tipo === 'carro') { const du = o.dur ?? .34, nn = 13; noiseHit(at, du, { type: 'bandpass', f: 1300, f2: 3600, q: 1.4, vol: .05 * v, atk: du * .7, dest: d });
    for (let j = 0; j < nn; j++) { const u = j / nn; noiseHit(at + du * Math.pow(u, .8), .012, { type: 'bandpass', f: 2200 + 1600 * u, q: 4, vol: .05 * v * (.5 + .5 * u), dest: d }); }
    noiseHit(at + du, .05, { type: 'bandpass', f: 900, q: 1.2, vol: .16 * v, dest: d }); tone(170, at + du, .1, .09 * v, 'triangle', 110, d, .001); tone(2600, at + du + .01, .05, .008 * v, 'square', null, d, .001); return; }
  if (tipo === 'espacio') { noiseHit(at, .03, { type: 'bandpass', f: 750 * k, q: 1.5, vol: .11 * v, dest: d }); tone(210 * k, at, .06, .05 * v, 'triangle', 150, d, .001); return; }
  noiseHit(at, .006, { type: 'highpass', f: 4200, vol: .07 * v, dest: d }); noiseHit(at, .022, { type: 'bandpass', f: 1900 * k, q: 2.4, vol: .12 * v, dest: d }); tone(340 * k, at, .045, .05 * v, 'triangle', 210 * k, d, .001); tone(1250 * k, at, .02, .012 * v, 'square', null, d, .001);
  noiseHit(at + .034 + .01 * h, .012, { type: 'bandpass', f: 2900 * k, q: 3, vol: .035 * v, dest: d }); }
function sonTimbreMostradorSK(at, v = 1, o = {}) { const d = o.pan ? sonPanSK(sonDestSK(o.dest), o.pan) : sonDestSK(o.dest), f = NT(o.n ?? 98), du = o.apagado ? .22 : (o.dur ?? 1.7);
  noiseHit(at, .012, { type: 'bandpass', f: 1100, q: 2, vol: .07 * v, dest: d }); tone(300, at, .03, .03 * v, 'triangle', 200, d, .001);
  [[1, 1, 1], [2.41, .45, .55], [3.93, .22, .3], [5.6, .1, .15]].forEach(([m, a, x]) => { const ff = Math.min(f * m, 20000); tone(ff, at + .004, du * x, .03 * v * a, 'sine', ff * .9994, d, .001); tone(ff * 1.0035, at + .004, du * x * .8, .014 * v * a, 'sine', null, d, .001); });
  if (o.apagado) noiseHit(at + du, .03, { type: 'lowpass', f: 500, vol: .02 * v, brown: true, dest: d }); }
/* ---------- LA RECOLECTORA ---------- */
const TEMA_RECOLECTORA_SK = {
  A: sonParteSK('d5:4 f5:2 | a5:6 | bb5:2 a5:2 g5:2 | e5:4 c#5:2 | d5:4 f5:2 | bb5:4 a5:2 | g5:2 eb5:2 c#5:2 | d5:6', 'Dm | Dm | Eb | A7 | Dm | Gm | Eb,A7 | Dm'),
  B: sonParteSK('f5:4 e5:2 | eb5:4 d5:2 | c#5:2 d5:2 e5:2 | a4:6 | f5:4 e5:2 | eb5:2 d5:2 bb4:2 | a4:2 c#5:2 e5:2 | d5:6', 'Dm | Eb | A7 | A7 | Dm | Eb | A7 | Dm') };
function sonBabosaSK(at, dur, v = 1, o = {}) { const ac = AU.ac, d = o.dest || sonBusSK('sfxSala'), D = Math.max(.5, dur), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), lf = ac.createGain(), fin = at + D + .1, v0 = o.acerca ? .25 : 1, v1 = o.aleja ? .15 : 1;
  s.buffer = AU.brown; s.loop = true; bp.type = 'bandpass'; bp.frequency.value = 380; bp.Q.value = 1.1; l.frequency.value = o.onda ?? 1.1; lg.gain.value = .42; am.gain.value = .58; l.connect(lg); lg.connect(am.gain); lf.gain.value = 130; l.connect(lf); lf.connect(bp.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.3 * v * v0, at + Math.min(.4, D * .3)); g.gain.linearRampToValueAtTime(.3 * v * v1, at + D * .8); g.gain.linearRampToValueAtTime(0, at + D); s.connect(bp); bp.connect(am); am.connect(g); g.connect(d); s.start(at, 1.3); l.start(at); s.stop(fin); l.stop(fin);
  const n = Math.round(D * 3.2); for (let k = 0; k < n; k++) { const h = hsh(k + (o.s ?? 0) * 7, 941), u = (k + h) / n, a = at + u * D, f = 130 + 160 * hsh(k, 943), w = v0 + (v1 - v0) * u; tone(f, a, .1 + .08 * h, .05 * v * w, 'sine', f * .55, d, .012); if (h > .6) noiseHit(a + .05, .03, { type: 'bandpass', f: 900 + 500 * h, q: 3, vol: .018 * v * w, dest: d }); }
  sonRuidoSK(at, D, { type: 'highpass', f: 6200, vol: .004 * v * v0, vol2: .004 * v * v1, atk: D * .3, rel: D * .3, dest: d }); }
function sonFrascosSK(at, v = 1, n = 3, s = 0, dest) { const d = dest || sonBusSK('sfxSala'); let a = at;
  for (let k = 0; k < n; k++) { const h = hsh(k + s * 13, 951), kf = 1 + .16 * (h - .5), dd = sonPanSK(d, (hsh(k, s + 953) - .5) * .9), w = v * (1 - .12 * k);
    [[1480, 1, .5], [2210, .55, .35], [3460, .25, .2]].forEach(([f, x, du]) => tone(f * kf, a, du, .02 * w * x, 'sine', f * kf * .997, dd, .003)); noiseHit(a, .012, { type: 'bandpass', f: 1800, q: 2, vol: .012 * w, dest: dd });
    tone(NT([87, 93, 98][(k + s) % 3]), a + .03, .9, .0045 * w, 'sine', null, dd, .08); a += .11 + .2 * hsh(k, s + 955); } }
Object.assign(VERSION_SK, {
  viscosa: { bus: 'sala', paso(s, A, t, v, I, put) { const o = I.o, e8 = I.e8, niv = o.nivel ? o.nivel(I.b) : 2; if (!niv) { if (s === 0) o._r = null; return; }
      if (s === 0 || (s === 4 && I.split)) { const desde = o._r ?? A.r - 1, du = s ? e8 * 1.7 : e8 * (I.split ? 3.6 : 4.4); o._r = A.r; put(t, a => sonTubaLigadaSK(A.r, a, du, (niv > 1 ? .9 : .6) * v, { desde, porta: Math.min(.32, e8 * .9) })); }
      if (niv > 1 && (s === 2 || (s === 4 && !I.split))) put(t + .035, a => A.n.forEach((n, i) => sonCelestaSK(n + 12, a + i * .022, (s === 2 ? .42 : .34) * v, { dur: .9 })));
      if (niv > 1 && s === 0 && o.cuerdas) put(t, a => sonCuerdasSK([A.r + 12, A.r + 19], a, 6 * e8, .4 * v * o.cuerdas, { atk: .6, rel: .7, f: 700 })); },
    mel(n, a, d, v) { const t = a + .045; sonCelestaSK(n + 12, t, .95 * v, { dur: Math.max(1.1, d + .5) }); sonCelestaSK(n, t + .012, .4 * v, { dur: Math.max(.9, d + .3) }); } },
  arpa: { bus: 'sala', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0 || (s === 3 && I.split)) put(t, a => { sonArpaPedalSK(A.r + 12, a, e8 * 7, .8 * v); if (s === 0) sonArpaPedalSK(A.r, a + .012, e8 * 7, .35 * v); });
      if (I.o.sinArp) return;
      if (s === 2) put(t, a => sonArpaPedalSK(A.n[1], a, e8 * 5, .5 * v)); if (s === 4) put(t, a => sonArpaPedalSK(A.n[2], a, e8 * 4, .45 * v)); if (s === 5 && !I.split) put(t, a => sonArpaPedalSK(A.n[0] + 12, a, e8 * 4, .36 * v)); },
    mel(n, a, d, v, I) { const arm = !!(I.o.armonicos && I.o.armonicos(I.b)); sonArpaPedalSK(arm ? n : n + 12, a, Math.max(1.8, d + 1.2), .95 * v, { armonico: arm }); } } });
/* ===================================================================== LOS INSTRUMENTOS DEL ALMACÉN (capítulo 5; para toda la serie) =====================================================================
   sonArmonioSK(ns, at, dur, v, o)   EL ÓRGANO DE FUELLE (un armonio viejo): por nota, dos lengüetas (sierra y pulso, a −6 y +5 cents) y la octava de 4', flojita, por la
                                     caja (paso alto en 70 Hz, pico en 650 Hz) y un paso bajo (o.brillo Hz); el fuelle respira (el volumen sube y baja muy despacio:
                                     o.fuelle Hz) y el aire se oye (o.aire 0…1). Entra despacio (o.atk) y suelta despacio (o.rel); o.crece (0…1: empieza flojo y
                                     llega al final), o.dest
   sonBotellaSK(n, at, dur, v, o)    UNA BOTELLA SOPLADA: el aire que roza la boca (ruido por un paso de banda estrecho en la nota, con el «ch» del principio), el
                                     seno hueco que llega desde un pelo abajo y su duodécima, casi nada. Cada botella está un poco desafinada (según la nota; o.cents
                                     la fija); o.aire (0…1: cuánto soplo), o.corta (un soplido: sin cola), o.vacia (solo el soplo: la nota no sale), o.pan, o.dest
   sonMaderaSK(at, v, n, o)          PERCUSIÓN DE MADERA afinada en la nota n: el bloque (hueco y corto); o.tronco (el tambor de tronco: una octava abajo, con
                                     cuerpo), o.claves (dos palos: seco y agudo); o.pan, o.dest
   sonRegistradoraSK(at, v, o)       LA CAJA REGISTRADORA: la tecla (¡clac!), la campanilla (¡chin!, afinada en o.n; si6 si no) y el cajón que sale con sus monedas;
                                     o.sinCajon (solo la tecla y la campanilla), o.pan, o.dest */
function sonArmonioSK(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, atk = Math.min(o.atk ?? .4, dur * .7), d = Math.max(atk + .05, dur), rel = o.rel ?? .7, dd = sonDestSK(o.dest), pk = .013 * v, fin = at + d + rel + .1;
  const hp = ac.createBiquadFilter(), pf = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), am = ac.createGain(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  hp.type = 'highpass'; hp.frequency.value = 70; pf.type = 'peaking'; pf.frequency.value = 650; pf.Q.value = 1; pf.gain.value = 4; lp.type = 'lowpass'; lp.frequency.value = o.brillo ?? 1700; lp.Q.value = .6;
  hp.connect(pf); pf.connect(lp); lp.connect(am); am.connect(g); g.connect(dd); l.frequency.value = o.fuelle ?? .42; lg.gain.value = .14; am.gain.value = .86; l.connect(lg); lg.connect(am.gain); l.start(at); l.stop(fin);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk * (1 - .6 * (o.crece ?? 0)), at + atk); g.gain.linearRampToValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + rel);
  for (const n of ns) { const f = NT(n); for (const [tp, m, dt, a] of [['sawtooth', 1, -6, .55], ['pulse', 1, 5, .5], ['sawtooth', 2, 2, .12]]) { const os = ac.createOscillator(), og = ac.createGain(); oscW(os, tp); os.frequency.value = f * m; os.detune.value = dt; og.gain.value = a * (n < 45 ? 1.25 : 1); os.connect(og); og.connect(hp); os.start(at); os.stop(fin); } }
  const ai = o.aire ?? .5; if (ai) sonRuidoSK(at, d + rel, { type: 'bandpass', f: 900, q: .6, vol: .0035 * v * ai, atk, rel, dest: dd }); }
function sonBotellaSK(n, at, dur = 1.2, v = 1, o = {}) { const ac = AU.ac, c = o.cents ?? (hsh(n, 617) - .5) * 26, f = NT(n) * Math.pow(2, c / 1200), d = Math.max(.12, dur), dd = o.pan ? sonPanSK(sonDestSK(o.dest), o.pan) : sonDestSK(o.dest), ai = o.aire ?? 1, pk = .05 * v, tk = o.vacia ? 0 : pk, atk = Math.min(.07, d * .4), rel = o.corta ? .06 : Math.min(.35, d * .5), fin = at + d + rel + .05;
  /* el soplo: el ruido por la boca de la botella (y el aire que se escapa por arriba) */
  const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), bg = ac.createGain(); s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 14; bg.gain.value = 0;
  bg.gain.setValueAtTime(0, at); bg.gain.linearRampToValueAtTime(pk * 20 * ai, at + .03); bg.gain.linearRampToValueAtTime(pk * 9 * ai, at + atk + .08); bg.gain.setValueAtTime(pk * 9 * ai, at + d); bg.gain.linearRampToValueAtTime(0, at + d + rel); s.connect(bp); bp.connect(bg); bg.connect(dd); s.start(at, hsh(n, 613) * 2); s.stop(fin);
  if (ai) sonRuidoSK(at, d + rel * .5, { type: 'bandpass', f: Math.min(9000, f * 5.5), q: .8, vol: .004 * v * ai, atk: .02, rel, dest: dd });
  /* el tono hueco */
  const os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'sine'; os.frequency.setValueAtTime(f * .965, at); os.frequency.exponentialRampToValueAtTime(f, at + .09); if (!o.corta) { os.frequency.setValueAtTime(f, at + d); os.frequency.exponentialRampToValueAtTime(f * .985, at + d + rel); }
  l.frequency.value = 4.1 + hsh(n, 619); lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(f * .004, at + Math.min(d, .7)); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(tk, at + atk); g.gain.setValueAtTime(tk * .9, at + d); g.gain.linearRampToValueAtTime(0, at + d + rel); os.connect(g); g.connect(dd); os.start(at); l.start(at); os.stop(fin); l.stop(fin);
  if (!o.vacia) tone(f * 3, at + .01, Math.min(d, .5), .0035 * v, 'sine', null, dd, .03); }
function sonMaderaSK(at, v = 1, n = 72, o = {}) { const d = o.pan ? sonPanSK(sonDestSK(o.dest), o.pan) : sonDestSK(o.dest), f = NT(n);
  if (o.claves) { noiseHit(at, .008, { type: 'highpass', f: 3500, vol: .06 * v, dest: d }); tone(Math.min(f * 4, 9000), at, .06, .06 * v, 'sine', Math.min(f * 3.96, 8900), d, .001); tone(Math.min(f * 10.8, 9500), at, .025, .015 * v, 'sine', null, d, .001); return; }
  if (o.tronco) { tone(f / 2, at, .32, .22 * v, 'sine', f / 2 * .93, d, .002); tone(f, at, .12, .07 * v, 'triangle', f * .9, d, .002); tone(f * 1.48, at, .08, .03 * v, 'sine', null, d, .002);
    noiseHit(at, .025, { type: 'bandpass', f: Math.min(2400, f * 3), q: 1.5, vol: .1 * v, dest: d }); noiseHit(at, .08, { type: 'lowpass', f: 420, vol: .06 * v, brown: true, dest: d }); return; }
  tone(f, at, .09, .1 * v, 'sine', f * .96, d, .001); tone(f * 2.42, at, .04, .03 * v, 'triangle', null, d, .001); tone(f * .5, at, .05, .03 * v, 'sine', null, d, .002); noiseHit(at, .014, { type: 'bandpass', f: Math.min(5000, f * 3.2), q: 2.5, vol: .1 * v, dest: d }); }
function sonRegistradoraSK(at, v = 1, o = {}) { const d = o.pan ? sonPanSK(sonDestSK(o.dest), o.pan) : sonDestSK(o.dest), f = NT(o.n ?? 95), b = at + .07;
  noiseHit(at, .03, { type: 'bandpass', f: 1100, q: 1.6, vol: .13 * v, dest: d }); tone(250, at, .06, .06 * v, 'triangle', 170, d, .001);   /* la tecla */
  [[1, 1, 1.5], [2.76, .4, .7], [5.4, .16, .3]].forEach(([m, a, x]) => { const ff = f * m; if (ff < 10500) tone(ff, b, x, .034 * v * a, 'sine', ff * .9994, d, .001); }); tone(f * 1.0035, b, 1.1, .012 * v, 'sine', null, d, .001); noiseHit(b, .008, { type: 'bandpass', f: 3200, q: 3, vol: .035 * v, dest: d });   /* ¡chin! */
  if (o.sinCajon) return;
  const c = at + .16, t = c + .2; noiseHit(c, .2, { type: 'bandpass', f: 380, f2: 1100, q: 1.2, vol: .07 * v, atk: .15, dest: d }); noiseHit(t, .04, { type: 'bandpass', f: 700, q: 1.4, vol: .14 * v, dest: d }); tone(150, t, .1, .1 * v, 'sine', 95, d, .002);   /* el cajón y su tope */
  for (let k = 0; k < 5; k++) { const h = hsh(k, 631), ff = 3400 + 2600 * h; tone(ff, t + .015 + k * .028 + .012 * h, .09, .008 * v * (1 - k / 7), 'sine', ff * .998, d, .001); } }
