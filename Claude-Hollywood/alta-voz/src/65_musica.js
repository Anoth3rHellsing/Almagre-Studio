/* =====================================================================
   ALTA VOZ · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C
   Cada personaje con su tema, REMASTERIZADO: la melodía no se toca (los datos se copian de su fuente, citada al lado), el arreglo crece por
   secciones y por capas, y la utilería de cada uno es su percusión. Lo grande lo es por lo que suma (octavas, capas, registro), no por subir v:
   el compresor del máster aplasta lo que pasa de −20 dB.
   · LA INFRAESTRUCTURA (toda la película): filmAudioInitAV (los lechos, LA SALA LARGA de 4 s para lo que tiene que sonar grande, el eco de
     búnker y EL AGACHE: la música entera pasa por MUS_AV.duck, que filmBedsAV baja cuando alguien habla), lugarAV (dónde estamos, por
     SON_AV.lugares: los cortes de imagen entre sitios caen ahí), filmBedsAV y filmEventsAV.
   · LOS BUSES (busAV): 'humedo' y 'mojado' (seco + sala), 'catedral' (el órgano), 'bocina' (la megafonía y el hilo musical de Rejilla),
     'lejos', 'sepia' (el recuerdo: paso de banda, un bit menos y la cinta que tiembla), 'gris' (la onda en nueve escalones: lo de las copias),
     'radio' y 'alarma' (lo de Niebla: cerca en el muelle, lejos en la plaza). Se rehacen al saltar (lo pendiente se corta).
   · LOS INSTRUMENTOS NUEVOS (para toda la película): pianoAV (el piano de balada: espectro de piano, dos cuerdas, macillo, filtro que se cierra,
     doble caída y pedal), coroGospelAV (voces por formantes, mm → oo → aa), hammondAV (tiradores y Leslie), guitarraAV (la solista saturada, con
     bends y realimentación), la batería grande (bomboAV, cajaAV, tomAV, platoAV, platoRevesAV, charlesAV, redobleAV), bajoAV, metalesAV,
     acordeonAV, cuerdaAV/rasgueoAV (la guitarra de «Fósforo», remasterizada) y campanillaAV.
   · LOS TEMAS DEL BLOQUE 1: el hilo musical de Sinergia que se estropea y el órgano de la Junta (prólogo) · el título que se ordena desde la onda
     · el desfile de motivos de la mañana (uno por viñeta) · el estanque (el tema de Ramiro al piano, el de la Copia a paladas) · la plaza (el
     tema de Ramiro SINFÓNICO, la alarma de Niebla, «AIRE CALIENTE», el recuerdo en sepia y «PASODOBLE DEL CAÑO») · el camión (LA PELEA GORDA,
     primera parte; el silencio de la letra pequeña; la calma con Rosa al piano).
   · LAS VOCES: los bocadillos traen su bleep y su timbre (17_bocadillos.js). Aquí solo se retocan: la megafonía y las copias grises por bocina
     (megaVozMT, con el clic de su LED), la Copia con la voz de la megafonía metida en la suya, Beige con el megáfono de cono, Severino en el
     recuerdo (sepia) y Tequila (como en «Panorama»). La Copia 3 no tiene bocadillo: su «Cuec» suena aquí (cuecSecoAV).
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS, picos, bandas) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
function r2AV(x) { return Math.round(x * 100) / 100; }
const MUS_AV = { cache: { id: null, nodos: {} }, ac: null, ondas: {}, curvas: {} };
/* ---------- utilidades ---------- */
/* ¿habla alguien entre t y t + dur? (las líneas de ESTE guion mientras se escriben) */
function hablaAV(t, dur = 0) { for (const d of DLG) { const w = d.tw ?? 2; if (t + dur >= d.t - .1 && t <= d.t + w + .15) return true; } return false; }
/* un nodo por salto: se rehace cuando el motor rehace sus buses (AU.buses), y el viejo se desconecta (así lo pendiente se corta) */
function nodoAV(k, mk) { const C = MUS_AV.cache; if (C.id !== AU.buses) { for (const n of Object.values(C.nodos)) { try { n.sal.disconnect(); } catch (e) { } } C.nodos = {}; C.id = AU.buses; }
  return C.nodos[k] || (C.nodos[k] = mk()); }
/* una onda periódica, una vez por contexto */
function ondaAV(nombre, amps) { if (MUS_AV.ac !== AU.ac) { MUS_AV.ac = AU.ac; MUS_AV.ondas = {}; } let w = MUS_AV.ondas[nombre]; if (w) return w;
  const re = new Float32Array(amps.length + 1), im = new Float32Array(amps.length + 1); amps.forEach((a, i) => { im[i + 1] = a; }); return MUS_AV.ondas[nombre] = AU.ac.createPeriodicWave(re, im); }
/* una curva de saturación (se guarda: no depende del contexto) */
function curvaAV(nombre, f) { let c = MUS_AV.curvas[nombre]; if (c) return c; c = new Float32Array(2049); for (let i = 0; i < c.length; i++) c[i] = f(i / 1024 - 1); return MUS_AV.curvas[nombre] = c; }
/* toca fn() con el bus de música del motor cambiado por dest (para pasar por un bus nuestro los instrumentos de otras películas, que escriben en AU.bM) */
function porAV(dest, fn, k = 'bM') { const b = AU[k]; AU[k] = dest; try { fn(); } finally { AU[k] = b; } }
/* LOS BUSES (ver arriba). Todos acaban en un nodo fijo del motor (AU.mus/sfx/amb) o en la sala */
function busAV(nombre) { return busObjAV(nombre).en; }
/* LAS CAPAS (la mezcla por piezas): capaAV('gorda', fn) toca fn con todos sus buses (y AU.bM) a su nivel, CAPA_AV[capa]; así se iguala una pieza entera sin tocar sus notas */
const CAPA_AV = { hilo: 1, organo: .9, titulo: .9, desfile: 1, estanque: 1, grises: .9, sinfonico: .7, aire: .7, recuerdo: 1, paso: .66, gorda: .7, rosa: 1, lola: .8, marcha: .66, vals: .9, fosforo: .85, dron: 1, organo2: .8 };
function capaAV(c, fn) { const b = AU.bM, prev = MUS_AV.capa; MUS_AV.capa = c; try { AU.bM = busAV('seco'); fn(); } finally { AU.bM = b; MUS_AV.capa = prev; } }
function busObjAV(nombre0) { const capa = MUS_AV.capa || '', kc = CAPA_AV[capa] ?? 1, nombre = nombre0; return nodoAV('bus:' + nombre + '|' + capa, () => { const ac = AU.ac, en = ac.createGain(), sal = ac.createGain(), M = MUS_AV; en.gain.value = kc;
  const cadena = (...ns) => { for (let i = 0; i < ns.length - 1; i++) ns[i].connect(ns[i + 1]); return ns[ns.length - 1]; };
  const bq = (type, f, q = .7, g = 0) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; if (g) b.gain.value = g; return b; };
  const o = { en, sal };
  if (nombre === 'humedo' || nombre === 'mojado' || nombre === 'catedral' || nombre === 'salaSola') { const w = { humedo: .32, mojado: .75, catedral: 1.25, salaSola: 1 }[nombre], s = ac.createGain(), d = ac.createGain();
    d.gain.value = nombre === 'salaSola' ? 0 : nombre === 'catedral' ? .8 : 1; s.gain.value = w; en.connect(d); en.connect(s); d.connect(sal); sal.connect(AU.mus); const s2 = ac.createGain(); s2.gain.value = 1; s.connect(s2); s2.connect(M.salaIn || AU.rev); o.sal2 = s2;
    o.sal = { disconnect: () => { try { sal.disconnect(); } catch (e) { } try { s2.disconnect(); } catch (e) { } } }; return o; }
  if (nombre === 'bocina') { const hp = bq('highpass', 380, .7), pk = bq('peaking', 1500, 1, 5), lp = bq('lowpass', 3600, .8); cadena(en, hp, pk, lp, sal); sal.gain.value = .9; sal.connect(AU.mus); return o; }
  if (nombre === 'lejos') { const lp = bq('lowpass', 1100, .6); cadena(en, lp, sal); sal.gain.value = .7; sal.connect(AU.amb); return o; }
  if (nombre === 'sepia') { const hp = bq('highpass', 300, .6), lp = bq('lowpass', 2500, .8), ws = ac.createWaveShaper(), dl = ac.createDelay(.05), l = ac.createOscillator(), lg = ac.createGain(), l2 = ac.createOscillator(), lg2 = ac.createGain();
    const pre = ac.createGain(); pre.gain.value = 6; ws.curve = curvaAV('escalones16', x => Math.round(x * 8) / 8); dl.delayTime.value = .012; l.frequency.value = .9; lg.gain.value = .0026; l.connect(lg); lg.connect(dl.delayTime); l2.frequency.value = 7.3; lg2.gain.value = .0004; l2.connect(lg2); lg2.connect(dl.delayTime); l.start(); l2.start();
    cadena(en, hp, pre, ws, lp, dl, sal); sal.gain.value = .8 / 6; sal.connect(AU.mus); o.lfo = [l, l2]; return o; }
  if (nombre === 'sepiaVoz') { const hp = bq('highpass', 320, .6), lp = bq('lowpass', 2600, .8), pre = ac.createGain(), ws = ac.createWaveShaper(); pre.gain.value = 7; ws.curve = curvaAV('escalones16', x => Math.round(x * 8) / 8); cadena(en, hp, pre, ws, lp, sal); sal.gain.value = 1 / 7; sal.connect(AU.voz); return o; }
  /* LA VOZ EN ALMAGRE: los altavoces de feria (desde dentro de Caudal: lejos, con el eco de la plaza que rebota), la radio de Lola y el teléfono de A.L.M.A.; van al bus de voz */
  if (nombre === 'vozFeria') { const hp = bq('highpass', 260, .7), lp = bq('lowpass', 1500, .7), dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); dl.delayTime.value = .23; fb.gain.value = .38; wet.gain.value = .55;
    cadena(en, hp, lp, sal); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(sal); sal.gain.value = .75; sal.connect(AU.voz); return o; }
  if (nombre === 'vozRadio') { const hp = bq('highpass', 420, .7), pk = bq('peaking', 1600, 1.3, 6), lp = bq('lowpass', 3600, .8), ws = ac.createWaveShaper(); ws.curve = curvaAV('tanh2', x => Math.tanh(2 * x) / Math.tanh(2)); cadena(en, hp, pk, ws, lp, sal); sal.gain.value = .55; sal.connect(AU.voz); return o; }
  if (nombre === 'vozTel') { const hp = bq('highpass', 650, .8), lp = bq('lowpass', 2800, 1), ws = ac.createWaveShaper(); ws.curve = curvaAV('tanh3', x => Math.tanh(3 * x) / Math.tanh(3)); cadena(en, hp, ws, lp, sal); sal.gain.value = .32; sal.connect(AU.voz); return o; }
  /* lo que suena roto (el vals de Dúplex por su cara de atrás): la cinta que tiembla, sin cortar los agudos del todo */
  if (nombre === 'roto') { const dl = ac.createDelay(.05), l = ac.createOscillator(), lg = ac.createGain(), l2 = ac.createOscillator(), lg2 = ac.createGain(), lp = bq('lowpass', 5200, .7), s = ac.createGain();
    dl.delayTime.value = .014; l.frequency.value = .55; lg.gain.value = .0045; l.connect(lg); lg.connect(dl.delayTime); l2.frequency.value = 6.1; lg2.gain.value = .0005; l2.connect(lg2); lg2.connect(dl.delayTime); l.start(); l2.start();
    cadena(en, dl, lp, sal); sal.gain.value = 1; sal.connect(AU.mus); s.gain.value = .6; sal.connect(s); s.connect(M.salaIn || AU.rev); o.sal = { disconnect: () => { try { sal.disconnect(); } catch (e) { } } }; return o; }
  if (nombre === 'gris') { const pre = ac.createGain(), ws = ac.createWaveShaper(), lp = bq('lowpass', 3400, .7); pre.gain.value = 9; ws.curve = curvaAV('escalones9', x => Math.round(x * 4) / 4); cadena(en, pre, ws, lp, sal); sal.gain.value = .1; sal.connect(AU.mus); return o; }   /* como busGris del juego, con más ganancia antes: nuestras notas son más bajas y caían todas en el escalón cero */
  if (nombre === 'radio') { const hp = bq('highpass', 450, .7), pk = bq('peaking', 1700, 1.2, 6), lp = bq('lowpass', 4200, .8), ws = ac.createWaveShaper(); ws.curve = curvaAV('tanh2', x => Math.tanh(2 * x) / Math.tanh(2)); cadena(en, hp, pk, ws, lp, sal); sal.gain.value = .8; sal.connect(AU.mus); return o; }
  if (nombre === 'alarma') { const lp = bq('lowpass', 12000, .6), hp = bq('highpass', 60, .6); cadena(en, hp, lp, sal); sal.gain.value = 1; sal.connect(AU.sfx); const s = ac.createGain(); s.gain.value = 0; lp.connect(s); s.connect(M.salaIn || AU.rev); o.lp = lp; o.eco = s;
    o.sal = { disconnect: () => { try { sal.disconnect(); } catch (e) { } try { s.disconnect(); } catch (e) { } } }; o.g = sal; return o; }
  en.connect(sal); sal.connect(AU.mus); return o; }); }
/* un sitio lejano para efectos: paso bajo hacia el bus de ambiente (como lejosSonDN, pero que se rehace al saltar) */
function lejosAV(f = 1200) { return nodoAV('lejos:' + f, () => { const lp = AU.ac.createBiquadFilter(), sal = AU.ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = f; lp.Q.value = .6; lp.connect(sal); sal.connect(AU.amb); return { en: lp, sal }; }).en; }
/* ---------- los analizadores de partituras en texto (portados de Archivos de A.G.U.A., archivos-agua/src/72_musica.js: notaTxt, melTxt, acUno…) ---------- */
const NOTA_PC_AV = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const notaTxtAV = t => { const m = /^([a-g])([#b]?)(\d)$/.exec(t); if (!m) throw new Error('nota mal escrita: ' + t); return 12 * (+m[3] + 1) + NOTA_PC_AV[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const melTxtAV = t => t.split('|').map(bar => { let p = 0, d = 4; const out = []; for (const tok of bar.trim().split(/\s+/).filter(Boolean)) { const [nm, dd] = tok.split(':'); if (dd) d = +dd; if (nm !== 'r') out.push([p, notaTxtAV(nm), d]); p += d; } return out; });
const AC_TIPO_AV = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], '6': [0, 4, 7, 9], m6: [0, 3, 7, 9], dim: [0, 3, 6], dim7: [0, 3, 6, 9], m7b5: [0, 3, 6, 10], aug: [0, 4, 8], sus4: [0, 5, 7] };
function acUnoAV(t) { const m = /^([A-G])([#b]?)(.*)$/.exec(t), iv = m && AC_TIPO_AV[m[3]]; if (!iv) throw new Error('acorde mal escrito: ' + t);
  const pc = ((NOTA_PC_AV[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0)) % 12 + 12) % 12, k = (pc - 4 + 12) % 12;
  return { r: 40 + k, iv, n: iv.map(i => { let x = 52 + k + i; while (x >= 67) x -= 12; return x; }).sort((a, b) => a - b) }; }
const acTxtAV = t => t.trim().split(/\s+/).map(x => x.split(',').map(acUnoAV));
const largoPAV = (pat, s) => { let k = 1; while (pat[s + k] === '-') k++; return k; };
function bajoNotaAV(ch, A, sig) { const r = A.r; return ch === 'b' ? sig.r - 1 : ch === '3' ? r + A.iv[1] : ch === '5' ? r + A.iv[2] : ch === '7' ? r + (A.iv[3] ?? 10) : r + { 0: 0, 2: 2, 4: 5, 6: 9, 8: 12 }[ch]; }
/* un tema del juego en datos: analiza los textos una vez. J = { bpm, div, bar, partes: { A: { ac, bajo, acP, bat, mel, mel2 } } } */
function temaTxtAV(J) { for (const P of Object.values(J.partes)) { P.acs = acTxtAV(P.ac); if (P.mel) P.mels = melTxtAV(P.mel); if (P.mel2) P.mels2 = melTxtAV(P.mel2); } J.q = 60 / J.bpm / J.div; return J; }
/* lo toca, paso a paso, con instrumentos de película. forma: [[compás (desde a0), parte, compás de la parte, cuántos, { up, capas }]…]; I: los instrumentos
   { mel(n, at, d, v, s), mel2, bajo(n, at, d, v), ac(ns, at, d, v, acento), bat: { k, s, h, … }(at, v), relleno(at, v), extra(t, s, cp, parte, A, so) } · o.v · o.calla(t, capa) */
function cancionAV(E, J, a0, a, b, I, o = {}) { const q = J.q, v = o.v ?? 1, put = (t, f) => { if (t >= a - .001 && t < b - .001) E.push([r2AV(t), o.capa ? (x => capaAV(o.capa, () => f(x))) : f]); };
  for (const [c0, parte, pb0, nb, so = {}] of o.forma) { const P = J.partes[parte], up = so.up || 0, cap = k => !so.capas || so.capas.includes(k);
    for (let c = 0; c < nb; c++) { const tb = a0 + (c0 + c) * J.bar * q, bp = pb0 + c; if (tb >= b - .01 || tb + J.bar * q <= a) continue; const AA = P.acs[bp % P.acs.length];
      for (let s = 0; s < J.bar; s++) { const t = tb + s * q; if (t < a - .001 || t >= b - .001) continue;
        const A0 = AA[AA[1] && s >= J.bar / 2 ? 1 : 0], A = { r: A0.r + up, iv: A0.iv, n: A0.n.map(n => n + up) }, S0 = P.acs[(bp + 1) % P.acs.length][0], sig = { r: S0.r + up }, call = k => o.calla && o.calla(t, k);
        if (P.bat && I.bat && cap('bat') && !call('bat')) for (const k in P.bat) { const ch = P.bat[k][s], w = ch === 'X' ? 1.25 : ch === 'x' ? 1 : ch === 'o' ? .5 : 0; if (w && I.bat[k]) put(t, at => I.bat[k](at, w * v)); }
        if (I.relleno && cap('bat') && !call('bat') && c === nb - 1 && s >= J.bar - J.div) put(t, at => I.relleno(at, (.3 + (s - J.bar + J.div) * .15) * v));
        if (P.bajo && I.bajo && cap('bajo') && !call('bajo') && /[0-8b]/.test(P.bajo[s])) { const n = bajoNotaAV(P.bajo[s], A, sig), d = largoPAV(P.bajo, s) * q * .9; put(t, at => I.bajo(n, at, d, v)); }
        if (P.acP && I.ac && cap('ac') && !call('ac') && /[xX]/.test(P.acP[s])) { const d = largoPAV(P.acP, s) * q * .92, ac = P.acP[s] === 'X'; put(t, at => I.ac(A.n, at, d, v, ac)); }
        if (P.mels && I.mel && cap('mel') && !call('mel')) for (const [p, n, d] of P.mels[bp % P.mels.length]) if (p === s) put(t, at => I.mel(n + up, at, d * q * .95, v, s));
        if (P.mels2 && I.mel2 && cap('mel2') && !call('mel2')) for (const [p, n, d] of P.mels2[bp % P.mels2.length]) if (p === s) put(t, at => I.mel2(n + up, at, d * q * .95, v, s));
        if (I.extra) I.extra(t, s, c0 + c, parte, A, so, put); } } } }
/* ===================================================================== LOS INSTRUMENTOS NUEVOS ===================================================================== */
/* EL PIANO DE BALADA. Un espectro de piano (los parciales caen y el 7.º casi no suena: ahí da el macillo), dos cuerdas a ±1,5 cents (tres en el
   centro), el macillo (un golpe de ruido en banda), un paso bajo que la fuerza abre y que se va cerrando (los agudos se apagan antes), DOBLE CAÍDA
   (el golpe se apaga deprisa y queda el sonido largo) y el pedal: sin él (o.pedal false), la nota se apaga al soltarla. Lo largo depende del
   registro (los graves duran 3 s; los agudos, menos de uno). o.vel (0…1: la fuerza) · o.dest (por defecto, el bus 'humedo': seco + sala) */
const PIANO_AV = [1, .55, .38, .27, .2, .13, .025, .075, .055, .04, .028, .02, .014, .01, .007];
function pianoAV(n, at, dur = 2, v = 1, o = {}) { const ac = AU.ac, f = NT(n), vel = clamp(o.vel ?? .6), d = Math.max(.1, dur), dest = o.dest || busAV('humedo'), tau = 2.6 * Math.pow(2, -(n - 48) / 20);
  const lp = ac.createBiquadFilter(), g = ac.createGain(), pk = .06 * v * (.5 + .5 * vel) * (n < 45 ? 1.2 : n > 84 ? .8 : 1), w = ondaAV('piano', PIANO_AV);
  lp.type = 'lowpass'; lp.Q.value = .5; lp.frequency.setValueAtTime(Math.min(16000, f * (2.5 + 9 * vel) + 1500 * vel), at); lp.frequency.setTargetAtTime(Math.max(f * 1.8, 260), at + .005, .22 + tau * .3);
  const rel = o.pedal === false ? .06 : .32, tR = Math.max(at + .14, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .0025); g.gain.setTargetAtTime(pk * .4, at + .003, .07 + .05 * vel); g.gain.setTargetAtTime(0, at + .13, tau); g.gain.setTargetAtTime(0, tR, rel);
  const fin = tR + rel * 6, cuerdas = n > 52 && n < 84 ? [-1.6, .3, 1.8] : [-1.4, 1.4];
  for (const dt of cuerdas) { const os = ac.createOscillator(); os.setPeriodicWave(w); os.frequency.value = f; os.detune.value = dt + (n - 60) * .12; os.connect(lp); os.start(at); os.stop(fin); }
  if (n < 50) { const s = ac.createOscillator(), sg = ac.createGain(); s.frequency.value = f; sg.gain.value = .35; s.connect(sg); sg.connect(lp); s.start(at); s.stop(fin); }
  lp.connect(g); g.connect(dest); noiseHit(at, .016, { type: 'bandpass', f: Math.min(4800, 1900 + f * .8), q: 1.1, vol: .014 * v * (.3 + vel), dest }); }
/* un acorde de piano, con las notas un pelo arpegiadas (o.arp s entre nota y nota) y la de abajo más fuerte */
function pianoAcAV(ns, at, dur, v = 1, o = {}) { ns.forEach((n, i) => pianoAV(n, at + i * (o.arp ?? .012), dur, v * (i ? .72 : 1), o)); }
/* EL CORO GÓSPEL: cada voz, dos sierras desafinadas (±6…14 cents, distinto por voz y siempre igual: hsh) con su vibrato, que llega tarde, por
   tres formantes compartidos. Vocales: 'mm' (boca cerrada: un paso bajo a 520 Hz), 'oo', 'aa', 'ee'; o.a = la vocal a la que va (las formantes
   se mueven a la mitad de la nota). Entra despacio (o.atk) y crece (o.crece: 0…1) · o.dest */
const VOCALES_AV = { aa: [[730, 1, 6], [1090, .55, 8], [2440, .2, 11]], oo: [[380, 1, 5], [780, .42, 7], [2300, .09, 11]], ee: [[520, 1, 6], [1800, .5, 9], [2500, .22, 11]], mm: [[300, 1, 2], [600, .2, 3], [2200, .02, 8]] };
function coroGospelAV(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.3, dur), atk = Math.min(o.atk ?? .4, d * .6), rel = o.rel ?? .6, v0 = o.voc ?? 'oo', v1 = o.a ?? v0, dest = o.dest || busAV('mojado');
  const src = ac.createGain(), out = ac.createGain(), F0 = VOCALES_AV[v0] || VOCALES_AV.oo, F1 = VOCALES_AV[v1] || F0, fin = at + d + rel * 4, pk = .06 * v * (v0 === 'mm' ? 2.2 : 1);
  F0.forEach(([ff, gn, qq], i) => { const bp = ac.createBiquadFilter(), gg = ac.createGain(); bp.type = 'bandpass'; bp.Q.value = qq; bp.frequency.setValueAtTime(ff, at); if (F1 !== F0) bp.frequency.linearRampToValueAtTime(F1[i][0], at + d * .55);
    gg.gain.setValueAtTime(gn, at); if (F1 !== F0) gg.gain.linearRampToValueAtTime(F1[i][1], at + d * .55); src.connect(bp); bp.connect(gg); gg.connect(out); });
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(pk * (1 - .4 * (o.crece ?? 0)), at + atk); out.gain.linearRampToValueAtTime(pk, at + d); out.gain.setTargetAtTime(0, at + d, rel); out.connect(dest);
  ns.forEach((n, i) => { const h = hsh(n * 7.1 + i, at * .37), l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 4.8 + .9 * h; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(0, at + Math.min(.5, d * .4)); lg.gain.linearRampToValueAtTime(12 + 8 * h, at + Math.min(1.4, d)); l.connect(lg); l.start(at); l.stop(fin);
    for (const dt of [-(6 + 8 * h), 5 + 9 * hsh(i, n)]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = NT(n); os.detune.value = dt; lg.connect(os.detune); os.connect(src); os.start(at); os.stop(fin); } });
  ruidoMN(at, d + rel, { type: 'bandpass', f: 1700, q: .8, vol: .0025 * v * ns.length, atk, rel, dest }); }
/* EL HAMMOND: un oscilador por nota con la onda de sus tiradores (16' 5⅓' 8' 4' 2⅔' 2' 1⅗' 1⅓' 1', de 0 a 8: 3 dB por punto), el Leslie (la amplitud y
   un vibrato que giran a 6,4 Hz; o.lento: el coral, a 0,8) y el clic de la tecla. o.reg ('888000000') · o.perc (la percusión de 2.ª: un golpe que se
   apaga) · o.sucio (0…1: el amplificador apretado) · o.dest */
const HAMMOND_ARM_AV = [1, 3, 2, 4, 6, 8, 10, 12, 16];
function ondaHammondAV(reg) { const amps = new Array(16).fill(0); for (let i = 0; i < 9; i++) { const L = +reg[i] || 0; if (L) amps[HAMMOND_ARM_AV[i] - 1] += Math.pow(10, -(8 - L) * 3 / 20); } return ondaAV('ham' + reg, amps); }
function hammondAV(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, reg = o.reg || '888000000', d = Math.max(.05, dur), dest = o.dest || busAV('humedo'), w = ondaHammondAV(reg), fin = at + d + .3;
  const am = ac.createGain(), g = ac.createGain(), les = ac.createOscillator(), lg = ac.createGain(), vib = ac.createGain(), pk = .02 * v;
  les.frequency.value = o.lento ? .8 : 6.4; lg.gain.value = .2; am.gain.value = .8; les.connect(lg); lg.connect(am.gain); vib.gain.value = o.lento ? 5 : 11; les.connect(vib); les.start(at); les.stop(fin);
  let tail = am; if (o.sucio) { const pre = ac.createGain(), ws = ac.createWaveShaper(), lp = ac.createBiquadFilter(); pre.gain.value = 1 + 5 * o.sucio; ws.curve = curvaAV('tanh3', x => Math.tanh(3 * x) / Math.tanh(3)); lp.type = 'lowpass'; lp.frequency.value = 4200; am.connect(pre); pre.connect(ws); ws.connect(lp); tail = lp; }
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .006); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + .06); tail.connect(g); g.connect(dest);
  for (const n of ns) { const os = ac.createOscillator(); os.setPeriodicWave(w); os.frequency.value = NT(n) / 2; vib.connect(os.detune); os.connect(am); os.start(at); os.stop(fin);
    if (o.perc) { const p = ac.createOscillator(), pg = ac.createGain(); p.frequency.value = NT(n) * 2; pg.gain.setValueAtTime(.5, at); pg.gain.setTargetAtTime(0, at + .005, .18); p.connect(pg); pg.connect(am); p.start(at); p.stop(at + 1.2); } }
  noiseHit(at, .007, { type: 'highpass', f: 2600, vol: .02 * v, dest }); }
/* LA GUITARRA SOLISTA (saturada): sierra y cuadrada → saturación (tanh, k = o.drive ≈ 7) → realce a 1,8 kHz → paso bajo a 4,8 kHz. o.desde (semitonos: la
   nota llega deslizándose desde ahí, el bend) · o.bend [cents, t0, t1] (un bend dentro de la nota) · vibrato ancho que llega tarde · en las largas, la
   realimentación (la octava que entra sola) · o.dest */
function guitarraAV(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), d = Math.max(.08, dur), dest = o.dest || busAV('humedo'), k = o.drive ?? 7, fin = at + d + .5;
  const pre = ac.createGain(), ws = ac.createWaveShaper(), pkf = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(), g = ac.createGain(), pk = .018 * v;
  ws.curve = curvaAV('tanh' + k, x => Math.tanh(k * x) / Math.tanh(k)); ws.oversample = '2x'; pre.gain.value = .55; pkf.type = 'peaking'; pkf.frequency.value = 1800; pkf.Q.value = 1; pkf.gain.value = 5;
  lp.type = 'lowpass'; lp.frequency.value = o.lp ?? 4800; lp.Q.value = .7; hp.type = 'highpass'; hp.frequency.value = 120; pre.connect(ws); ws.connect(hp); hp.connect(pkf); pkf.connect(lp); lp.connect(g); g.connect(dest);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.6; vg.gain.setValueAtTime(0, at); if (d > .45) { vg.gain.setValueAtTime(0, at + .3); vg.gain.linearRampToValueAtTime(o.vib ?? 28, at + Math.min(d, .9)); } vib.connect(vg); vib.start(at); vib.stop(fin);
  for (const [tp, m, a, dt] of [['sawtooth', 1, 1, 0], ['square', 1, .55, 6]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.value = f * m; og.gain.value = a;
    os.detune.setValueAtTime(dt + (o.desde ? o.desde * 100 : 0), at); if (o.desde) os.detune.linearRampToValueAtTime(dt, at + .13); if (o.bend) { const [c, b0, b1] = o.bend; os.detune.setValueAtTime(dt, at + b0); os.detune.linearRampToValueAtTime(dt + c, at + b1); }
    vg.connect(os.detune); os.connect(og); og.connect(pre); os.start(at); os.stop(fin); }
  if (d > 1.1) { const fb = ac.createOscillator(), fg = ac.createGain(); fb.frequency.value = f * 2; fg.gain.setValueAtTime(0, at); fg.gain.setValueAtTime(0, at + .55); fg.gain.linearRampToValueAtTime(.45, at + d); vg.connect(fb.detune); fb.connect(fg); fg.connect(pre); fb.start(at); fb.stop(fin); }
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .004); g.gain.linearRampToValueAtTime(pk * .82, at + .12); g.gain.setValueAtTime(pk * .82, at + d); g.gain.linearRampToValueAtTime(0, at + d + .09);
  noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 1.2, vol: .012 * v, dest }); }
/* LA BATERÍA GRANDE (en el bus 'humedo' por defecto: la caja y los platos con mucha sala) */
function bomboAV(at, v = 1, dest) { const d = dest || busAV('humedo'); tone(118, at, .34, .3 * v, 'sine', 42, d, .002); tone(58, at, .5, .13 * v, 'sine', 41, d, .004); noiseHit(at, .006, { type: 'highpass', f: 2800, vol: .05 * v, dest: d }); noiseHit(at, .05, { type: 'lowpass', f: 900, vol: .09 * v, dest: d }); }
function cajaAV(at, v = 1, dest) { const d = dest || busAV('mojado'); noiseHit(at, .2, { type: 'bandpass', f: 1850, q: .6, vol: .15 * v, dest: d }); tone(192, at, .13, .1 * v, 'triangle', 158, d, .002); tone(330, at, .06, .035 * v, 'sine', 270, d, .002);
  noiseHit(at, .17, { type: 'highpass', f: 4300, vol: .055 * v, dest: d }); }
function tomAV(n, at, v = 1, dest) { const d = dest || busAV('humedo'), f = NT(n); tone(f, at, .45, .22 * v, 'sine', f * .62, d, .002); tone(f * 1.5, at, .12, .05 * v, 'triangle', f * 1.1, d, .002); noiseHit(at, .05, { type: 'bandpass', f: 900, q: 1, vol: .05 * v, dest: d }); }
function charlesAV(at, v = 1, abierto = false, dest) { const d = dest || busAV('humedo'); noiseHit(at, abierto ? .3 : .035, { type: 'highpass', f: 7600, vol: .045 * v, dest: d }); noiseHit(at, abierto ? .12 : .02, { type: 'bandpass', f: 10500, q: 1.5, vol: .02 * v, dest: d }); }
function platoAV(at, v = 1, dur = 2.4, dest) { const d = dest || busAV('mojado'); noiseHit(at, .08, { type: 'bandpass', f: 4200, q: .8, vol: .07 * v, dest: d });
  ruidoMN(at, dur, { type: 'highpass', f: 5200, vol: .05 * v, vol2: .012 * v, atk: .004, rel: dur * .55, dest: d }); ruidoMN(at, dur * .6, { type: 'bandpass', f: 3100, q: 1.1, vol: .02 * v, vol2: .004 * v, atk: .004, rel: dur * .4, dest: d }); }
/* el plato al revés: crece desde nada y se corta EN at + dur (lo que viene después cae ahí) */
function platoRevesAV(at, dur, v = 1, dest) { const d = dest || busAV('mojado'); ruidoMN(at, dur, { type: 'highpass', f: 4600, f2: 6800, vol: .0005, vol2: .06 * v, atk: .01, rel: .02, dest: d }); ruidoMN(at + dur * .3, dur * .7, { type: 'bandpass', f: 2400, f2: 5200, q: .8, vol: .0005, vol2: .03 * v, atk: .01, rel: .02, dest: d }); }
function redobleAV(at, dur, v0 = .2, v1 = .9, dest) { const d = dest || busAV('mojado'), n = Math.max(2, Math.round(dur * 24)); for (let k = 0; k < n; k++) { const u = k / n, w = v0 + (v1 - v0) * u * u, a = at + k * dur / n;
  noiseHit(a, .07, { type: 'bandpass', f: 1900, q: .7, vol: .08 * w, dest: d }); noiseHit(a, .05, { type: 'highpass', f: 4500, vol: .03 * w, dest: d }); } }
/* el bajo eléctrico redondo: sierra por un paso bajo que se cierra y su triángulo */
function bajoAV(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.06, dur), o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = dest || AU.bM, pk = .075 * v;
  o.type = 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(Math.min(2400, f * 9), at); lp.frequency.exponentialRampToValueAtTime(Math.max(160, f * 2.2), at + Math.min(.25, d));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .006); g.gain.setValueAtTime(pk * .8, at + d * .8); g.gain.linearRampToValueAtTime(0, at + d); o.connect(lp); lp.connect(g); g.connect(dd); o.start(at); o.stop(at + d + .05);
  tone(f, at, d, .06 * v, 'triangle', null, dd, .005); }
/* los metales de una sección (el «buah»): dos sierras por nota, un paso bajo que se abre al soplar y se cierra un poco; o.sfz (golpe y cae) */
function metalesAV(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.08, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dest = o.dest || busAV('humedo'), pk = .016 * v, fin = at + d + .2;
  lp.type = 'lowpass'; lp.Q.value = 1.6; lp.frequency.setValueAtTime(400, at); lp.frequency.linearRampToValueAtTime(o.brillo ?? 3200, at + .05); lp.frequency.linearRampToValueAtTime((o.brillo ?? 3200) * .55, at + Math.min(d, .35));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .03); if (o.sfz) g.gain.linearRampToValueAtTime(pk * .35, at + .25); g.gain.setValueAtTime(o.sfz ? pk * .35 : pk * .85, at + d); g.gain.linearRampToValueAtTime(0, at + d + .08); lp.connect(g); g.connect(dest);
  for (const n of ns) for (const dt of [-9, 8]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.setValueAtTime(NT(n) * .985, at); os.frequency.exponentialRampToValueAtTime(NT(n), at + .05); os.detune.value = dt; os.connect(lp); os.start(at); os.stop(fin); } }
/* el acordeón: dos lengüetas de pulso a ±9 cents (el musette) y la octava baja; trémolo de fuelle */
function acordeonAV(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.06, dur), g = ac.createGain(), lp = ac.createBiquadFilter(), dest = o.dest || busAV('humedo'), pk = .011 * v, fin = at + d + .1, w = ondaAV('acordeon', [1, .7, .55, .42, .3, .22, .16, .1]);
  lp.type = 'lowpass'; lp.frequency.value = 3800; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .03); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + .05); lp.connect(g); g.connect(dest);
  for (const n of [].concat(ns)) for (const [dt, m] of [[-9, 1], [9, 1], [0, .5]]) { const os = ac.createOscillator(); os.setPeriodicWave(w); os.frequency.value = NT(n) * m; os.detune.value = dt; os.connect(lp); os.start(at); os.stop(fin); } }
/* LA GUITARRA DE «FÓSFORO», remasterizada: tres cuerdas (dos sierras desafinadas y un triángulo a la octava) por un paso bajo que se cierra, más el
   cuerpo (un paso de banda grave) y la uña */
function cuerdaAV(n, at, dur = .6, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.12, dur), g = ac.createGain(), lp = ac.createBiquadFilter(), cu = ac.createBiquadFilter(), dd = dest || busAV('humedo'), pk = .036 * v;
  lp.type = 'lowpass'; lp.Q.value = 1.8; lp.frequency.setValueAtTime(Math.min(9000, f * 9), at); lp.frequency.exponentialRampToValueAtTime(Math.max(220, f * 1.5), at + d * .5); cu.type = 'peaking'; cu.frequency.value = 210; cu.Q.value = 1.2; cu.gain.value = 6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .002); g.gain.exponentialRampToValueAtTime(.0004, at + d); lp.connect(cu); cu.connect(g); g.connect(dd);
  for (const [tp, m, dt, a] of [['sawtooth', 1, -4, 1], ['sawtooth', 1, 5, .7], ['triangle', 2, 2, .5]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.value = f * m; os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .05); }
  noiseHit(at, .012, { type: 'bandpass', f: 3200, q: 1.4, vol: .01 * v, dest: dd }); }
function rasgueoAV(ns, at, v = 1, golpes = 1, dir = 1, dur = .32, dest) { for (let k = 0; k < golpes; k++) { const a = at + k * .034, kv = v * (golpes > 1 ? .55 + .45 * (k + 1) / golpes : 1), L = dir > 0 ? ns : [...ns].reverse();
  L.forEach((n, i) => cuerdaAV(n, a + i * .01, dur * (k === golpes - 1 ? 1.4 : .5), kv * (.8 + .2 * i / L.length), dest)); noiseHit(a, .035, { type: 'bandpass', f: 2600, q: .8, vol: .01 * kv, dest: dest || busAV('humedo') }); } }
/* una campanilla limpia (la de Piloto curado, la del pase): tres parciales de campana pequeña */
function campanillaAV(n, at, v = 1, dest) { const f = NT(n), d = dest || busAV('humedo'); tone(f, at, 1.6, .03 * v, 'sine', f * .999, d, .002); tone(f * 2.76, at, .6, .01 * v, 'sine', null, d, .002); tone(f * 5.4, at, .25, .005 * v, 'sine', null, d, .001); }
/* las cuerdas en trémolo (la tensión): cuerdasMN con la amplitud que tiembla a 11 Hz */
function tremoloAV(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); am.gain.value = .6; l.frequency.value = o.hz ?? 11; lg.gain.value = .4; l.connect(lg); lg.connect(am.gain); l.start(at); l.stop(at + dur + 1);
  am.connect(o.dest || busAV('humedo')); porAV(am, () => cuerdasMN(ns, at, dur, v, { atk: o.atk ?? .6, rel: o.rel ?? .5, f: o.f ?? 2600 })); }
/* ===================================================================== LOS EFECTOS NUEVOS ===================================================================== */
/* el clic del micrófono de la megafonía y el «tump» del altavoz */
function micClicAV(at, v = 1) { noiseHit(at, .01, { type: 'bandpass', f: 2600, q: 3, vol: .05 * v }); thump(at + .01, .12 * v, 95); noiseHit(at + .02, .25, { type: 'lowpass', f: 400, vol: .02 * v, brown: true }); }
/* el teléfono de baquelita: dos campanas que golpea un martillo a 24 Hz, dos ráfagas (0,4 s) por timbrazo; o.lejos (la sala de la Junta, desde el pasillo) */
function timbreTelefonoAV(at, v = 1, corto = false) { const ac = AU.ac; for (const t0 of corto ? [0] : [0, .6]) { const a = at + t0, g = ac.createGain(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), dd = corto ? .22 : .4;
  l.type = 'square'; l.frequency.value = 24; lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.032 * v, a + .008); g.gain.setValueAtTime(.032 * v, a + dd); g.gain.setTargetAtTime(0, a + dd, .12); am.connect(g); g.connect(AU.bS);
  for (const [fr, k] of [[1093, 1], [1452, .8], [2760, .3], [3610, .18]]) { const o = ac.createOscillator(), og = ac.createGain(); o.frequency.value = fr; og.gain.value = k; o.connect(og); og.connect(am); o.start(a); o.stop(a + 1.2); } l.start(a); l.stop(a + 1.2); } }
/* un cajón de archivador metálico: 'cierra' (corre por sus rodillos y da el golpe, con su chapa y el pestillo) · 'abre' (despacio, chirriando) */
function cajonAV(at, v = 1, tipo = 'cierra', k = 0) { const p = 1 + .1 * (hsh(k, 401) - .5);
  if (tipo === 'abre') { ruidoMN(at, 1.1, { type: 'bandpass', f: 700 * p, f2: 520 * p, q: 1.2, vol: .03 * v, atk: .2, rel: .3 }); for (let j = 0; j < 9; j++) noiseHit(at + .1 + j * .11, .02, { type: 'bandpass', f: 1600, q: 3, vol: .02 * v }); creak(at + .2, .5 * v); thump(at + 1.15, .1 * v, 150); tone(612 * p, at + 1.15, .4, .008 * v, 'sine', 600 * p); return; }
  ruidoMN(Math.max(0, at - .32), .34, { type: 'bandpass', f: 800 * p, f2: 1200 * p, q: 1.1, vol: .04 * v, atk: .1, rel: .04 }); for (let j = 0; j < 5; j++) noiseHit(Math.max(0, at - .3) + j * .06, .015, { type: 'bandpass', f: 1800, q: 3, vol: .02 * v });
  thump(at, .5 * v, 120 * p); noiseHit(at, .06, { type: 'bandpass', f: 900, q: 1.3, vol: .14 * v }); for (const [f, a, d] of [[383, .035, .7], [611, .022, .5], [1021, .012, .35], [1597, .006, .2]]) tone(f * p, at, d, a * v, 'sine', f * p * .99);
  noiseHit(at + .09, .012, { type: 'bandpass', f: 3000, q: 4, vol: .05 * v }); }
/* EL «CUEC» DE LA COPIA 3: más seco y más duro que el de la Copia. Una cuadrada que cae (sin cuerpo), raspada a 70 Hz, y el tóner (un grano de ruido
   que crepita, como una impresora láser que arranca) */
function cuecSecoAV(at, v = 1, o = {}) { const ac = AU.ac, os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), d = o.d ?? .2, p = o.p ?? 1, pk = .1 * v;
  os.type = 'square'; os.frequency.setValueAtTime(205 * p, at); os.frequency.linearRampToValueAtTime(128 * p, at + d); bp.type = 'bandpass'; bp.Q.value = 3.2; bp.frequency.setValueAtTime(1050, at); bp.frequency.linearRampToValueAtTime(640, at + d);
  am.gain.value = .55; l.type = 'square'; l.frequency.value = 70; lg.gain.value = .45; l.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .006); g.gain.setValueAtTime(pk, at + d * .5); g.gain.linearRampToValueAtTime(0, at + d);
  os.connect(bp); bp.connect(am); am.connect(g); g.connect(AU.bS); os.start(at); l.start(at); os.stop(at + d + .05); l.stop(at + d + .05);
  for (let j = 0; j < 10; j++) noiseHit(at + j * .022 + .01 * hsh(j, at), .012, { type: 'highpass', f: 3800 + 2600 * hsh(j, 403), vol: .03 * v * (1 - j * .07) }); tone(60, at, d + .15, .018 * v, 'sawtooth', null, AU.bS); }
/* un paso de papel (la Copia 3 anda a saltos: el folio que pisa, su crujido y un golpecito); o.doble: el cuadro que se repite */
function pasoPapelAV(at, v = 1, k = 0) { const p = 1 + .15 * (hsh(k, 405) - .5); noiseHit(at, .05, { type: 'bandpass', f: 1500 * p, q: 1.2, vol: .05 * v }); thump(at, .08 * v, 200 * p);
  for (let j = 0; j < 3; j++) noiseHit(at + .02 + j * .025, .015, { type: 'highpass', f: 3600 + 900 * j, vol: .02 * v }); }
/* el celo que se arranca (¡RIIIS!): un desgarrón en granos que sube */
function celoAV(at, v = 1, dur = .38) { for (let j = 0, d = 0; d < dur; j++) { noiseHit(at + d, .012, { type: 'bandpass', f: (2400 + 3200 * d / dur) * (1 + .15 * hsh(j, 407)), q: 2.2, vol: .045 * v }); d += .008 + .006 * hsh(j, 409); } noiseHit(at + dur, .02, { type: 'highpass', f: 3000, vol: .04 * v }); }
/* la cinta: el barrido de rebobinado (entra o sale de un recuerdo): un chillido que sube (o baja), el ruido de la cinta y el clac del cabezal */
function cintaBarridoAV(at, dur = .7, v = 1, sale = false) { const s = planoSV(sale ? 4800 : 900, at, dur, .007 * v, 'sawtooth'); s.frequency.setValueAtTime(sale ? 4800 : 900, at); s.frequency.exponentialRampToValueAtTime(sale ? 700 : 5200, at + dur);
  noiseHit(at, dur, { type: 'bandpass', f: sale ? 5000 : 1200, f2: sale ? 900 : 6000, q: 1.6, vol: .04 * v, atk: dur * .3 }); clacMN(at + dur, .5 * v); }
/* la persiana metálica del bar que sube: las lamas que se enrollan (cada vez más deprisa, luego despacio), la chapa que tiembla y el tope */
function persianaAV(at, dur = 1.8, v = 1) { let d = 0, k = 0; while (d < dur - .05) { const u = d / dur, w = v * (.5 + .5 * Math.sin(PI * u)); noiseHit(at + d, .03, { type: 'bandpass', f: 1300 + 600 * hsh(k, 411), q: 2, vol: .05 * w }); tone(260 + 80 * hsh(k, 413), at + d, .05, .01 * w, 'triangle'); d += .05 + .05 * Math.abs(u - .5) * 2; k++; }
  ruidoMN(at, dur, { type: 'bandpass', f: 600, q: .8, vol: .02 * v, atk: .3, rel: .3 }); frameRattle(at + dur * .5, .5 * v, 6); thump(at + dur, .2 * v, 110); noiseHit(at + dur, .1, { type: 'bandpass', f: 800, q: 1, vol: .06 * v }); }
/* ---------- lo que robó el Capitán Niebla (la alarma) ---------- */
/* el silbato de Tito: un pito de bola (seno agudo con el trino de la bolita) */
function silbatoAV(at, dur = .5, v = 1, dest) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), dd = dest || AU.bS; o.frequency.value = 2950; l.frequency.value = 31; lg.gain.value = 170; l.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.022 * v, at + .02); g.gain.setValueAtTime(.022 * v, at + dur - .05); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(dd); o.start(at); l.start(at); o.stop(at + dur + .05); l.stop(at + dur + .05);
  noiseHit(at, dur, { type: 'bandpass', f: 3000, q: 2, vol: .015 * v, atk: .02, dest: dd }); }
/* el timbre del ascensor de Botones (¡ding!, dos notas) · la campanilla del pase de Brasa y Bruma (el timbre de mostrador) · el timbre de bicicleta */
function timbreBotonesAV(at, v = 1, dest) { const dd = dest || AU.bS; tone(NT(88), at, 1.1, .03 * v, 'sine', null, dd, .002); tone(NT(84), at + .24, 1.5, .03 * v, 'sine', null, dd, .002); tone(NT(88) * 2.76, at, .3, .006 * v, 'sine', null, dd); }
function timbrePaseAV(at, v = 1, dest) { const dd = dest || AU.bS; for (const [m, a, d] of [[1, .03, 1.4], [2.41, .012, .7], [4.1, .006, .35], [6.3, .003, .2]]) tone(2730 * m, at, d, a * v, 'sine', 2730 * m * .999, dd, .001); noiseHit(at, .008, { type: 'highpass', f: 4000, vol: .03 * v, dest: dd }); }
function timbreBiciAV(at, v = 1, dest) { const dd = dest || AU.bS; for (const d of [0, .13]) { for (const [f, a] of [[3650, .02], [3720, .015], [7360, .006]]) tone(f, at + d, .5, a * v, 'sine', f * .998, dd, .001); noiseHit(at + d, .006, { type: 'highpass', f: 5000, vol: .025 * v, dest: dd }); } }
/* el gran bocinazo de Niebla, BUUUOOO: tres sierras graves (58, 87 y su doble) por un paso bajo que se abre al soplar, con el vibrato del depósito */
function sirenaNieblaAV(at, dur, v = 1, dest) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), dd = dest || AU.bS, pk = .07 * v; lp.type = 'lowpass'; lp.Q.value = 1.4; lp.frequency.setValueAtTime(180, at); lp.frequency.linearRampToValueAtTime(620, at + .5); lp.frequency.setValueAtTime(620, at + dur - .6); lp.frequency.linearRampToValueAtTime(220, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .35); g.gain.setValueAtTime(pk, at + dur - .4); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(dd);
  for (const f of [58, 87, 58.6, 116.4]) { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .95, at); o.frequency.linearRampToValueAtTime(f, at + .35); l.frequency.value = 6.5; lg.gain.value = f * .01; l.connect(lg); lg.connect(o.frequency); o.connect(lp); o.start(at); l.start(at); o.stop(at + dur + .05); l.stop(at + dur + .05); }
  ruidoMN(at, dur, { type: 'bandpass', f: 320, q: 1.6, vol: .025 * v, atk: .3, rel: .4, dest: dd }); }
/* Niebla se enciende: el relé, el transformador que sube y la lámpara que zumba */
function enciendeNieblaAV(at, v = 1) { thump(at, .4 * v, 70); noiseHit(at, .05, { type: 'bandpass', f: 1400, q: 1.4, vol: .1 * v }); const s = planoSV(50, at, 1.6, .02 * v, 'sawtooth'); s.frequency.setValueAtTime(40, at); s.frequency.linearRampToValueAtTime(100, at + 1.4);
  for (let j = 0; j < 6; j++) noiseHit(at + .1 + j * .07, .02, { type: 'highpass', f: 4000, vol: .03 * v }); tone(2350, at + .3, 1.2, .004 * v, 'sine', 2400); }
/* LA VOZ POR UN MEGÁFONO DE CONO (Beige): la cuadrada por la bocina pequeña: estrecha, apretada y con su eco corto */
function megafonoAV(at, b, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(), ws = ac.createWaveShaper(), g = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 1550; bp.Q.value = 1.5; hp.type = 'highpass'; hp.frequency.value = 600;
  ws.curve = curvaAV('tanh4', x => Math.tanh(4 * x) / Math.tanh(4)); g.gain.value = .085 * v; ws.connect(bp); bp.connect(hp); hp.connect(g); g.connect(AU.bV);   /* la saturación normaliza: el nivel lo pone g */
  const d = b.dur * 1.2; for (const [dt, w] of [[0, 1], [.09, .3], [.19, .12]]) { const os = ac.createOscillator(), gg = ac.createGain(), a0 = at + dt, pk = b.vol * 3.6 * w; oscW(os, 'square'); os.frequency.setValueAtTime(b.f, a0);
    gg.gain.value = 0; gg.gain.setValueAtTime(0, a0); gg.gain.linearRampToValueAtTime(pk, a0 + .004); gg.gain.setValueAtTime(pk, a0 + d * .7); gg.gain.linearRampToValueAtTime(0, a0 + d); os.connect(gg); gg.connect(ws); os.start(a0); os.stop(a0 + d + .02); } }
/* LA VOZ EN EL RECUERDO (Severino, en el píxel antiguo): el bleep por el bus sepia (estrecho, un bit menos y la cinta que tiembla) */
function vozSepiaAV(at, b, v = 1) { const ac = AU.ac, os = ac.createOscillator(), g = ac.createGain(), d = b.dur; oscW(os, 'pulse'); os.frequency.setValueAtTime(b.f * .97, at); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(b.vol * 1.6 * v, at + .004); g.gain.setValueAtTime(b.vol * 1.6 * v, at + d * .7); g.gain.linearRampToValueAtTime(0, at + d);
  os.connect(g); g.connect(busAV('sepiaVoz')); os.start(at); os.stop(at + d + .02); }
/* el ¡FUUUSH! del Barón a toda potencia (el sensor salta, el motor arranca de golpe, la gabardina se hincha) y el aire que no para (dur) */
function fushAV(at, dur = 6, v = 1) { noiseHit(at, .012, { type: 'bandpass', f: 2600, q: 3, vol: .06 * v }); tone(1900, at, .05, .01 * v, 'square');
  const m = planoSV(90, at + .05, dur, .011 * v, 'sawtooth'); m.frequency.setValueAtTime(70, at + .05); m.frequency.exponentialRampToValueAtTime(260, at + .8); m.frequency.setValueAtTime(260, at + dur - .6); m.frequency.exponentialRampToValueAtTime(120, at + dur);
  noiseHit(at + .04, .9, { type: 'bandpass', f: 300, f2: 2600, q: .7, vol: .2 * v, atk: .08 }); noiseHit(at + .05, .5, { type: 'lowpass', f: 700, vol: .18 * v, brown: true });
  ruidoMN(at + .3, dur, { type: 'bandpass', f: 1600, f2: 1100, q: .5, vol: .045 * v, vol2: .03 * v, atk: .3, rel: .8 }); ruidoMN(at + .3, dur, { type: 'lowpass', f: 420, vol: .035 * v, brown: true, atk: .3, rel: .8 });
  thump(at + .32, .5 * v, 70); cloth(at + .3, .6, 1.2 * v); for (let k = 0; k < Math.floor(dur / .23); k++) cloth(at + .9 + k * .23 + .04 * hsh(k, 415), .16, .22 * v * (1 - k / (dur / .23) * .5)); }
/* la llave de paso de latón: la vuelta entera (dur): chirridos del vástago, la tubería que gime y la presión que sube */
function llaveLatonAV(at, dur = 4, v = 1) { for (let k = 0; k < 5; k++) sonLlaveFuenteDN(at + k * dur / 5, .8 * v); const s = planoSV(48, at, dur, .016 * v, 'sawtooth'); s.frequency.setValueAtTime(42, at); s.frequency.linearRampToValueAtTime(78, at + dur);
  ruidoMN(at + .4, dur - .4, { type: 'lowpass', f: 180, f2: 900, brown: true, vol: .02 * v, vol2: .07 * v, atk: .5, rel: .05 }); for (let k = 0; k < 6; k++) noiseHit(at + 1 + k * .45, .25, { type: 'bandpass', f: 220 + 40 * k, q: 3, vol: .02 * v, brown: true }); }
/* el agua que corre por la cartulina plastificada (la Copia bajo el caño): el chorro, y las gotas que tamborilean en el plástico */
function aguaPlasticoAV(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 2600, q: .9, vol: .05 * v, atk: .05, rel: .3 }); for (let k = 0; k < dur * 14; k++) { const a = at + k / 14 + .03 * hsh(k, 417); tone(900 + 900 * hsh(k, 419), a, .04, .012 * v, 'sine', 1900 + 700 * hsh(k, 421)); } }
/* EL LATIGAZO DE CÁMARA (150 plantas de golpe): el aire que sube de grave a agudo, las plantas que pasan (clics cada vez más seguidos y luego menos,
   con la curva del movimiento) y el tope en la 100 */
function latigoAV(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 250, f2: 5200, q: 1.1, vol: .1 * v, atk: dur * .55 }); const s = planoSV(110, at, dur, .012 * v, 'sawtooth'); s.frequency.setValueAtTime(90, at); s.frequency.exponentialRampToValueAtTime(1400, at + dur);
  const cur = u => u * u * u * (u * (u * 6 - 15) + 10); let k0 = 0; for (let i = 1; i <= 60; i++) { const u = i / 60, k = Math.floor(cur(u) * 22); if (k === k0) continue; k0 = k; noiseHit(at + u * dur, .01, { type: 'bandpass', f: 1500 + 2500 * u, q: 3, vol: .025 * v }); }
  thump(at + dur, .35 * v, 90); noiseHit(at + dur, .08, { type: 'bandpass', f: 700, q: 1, vol: .08 * v }); }
/* EL TROMPO: el freno de mano hace girar el camión; las ruedas de atrás chillan más agudo y la gravilla salta del arcén */
function trompoAV(at, dur, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), g = ac.createGain(), z = at + dur, pk = .022 * v; bp.type = 'bandpass'; bp.frequency.setValueAtTime(2100, at); bp.frequency.linearRampToValueAtTime(1500, z); bp.Q.value = 5;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .25); g.gain.setValueAtTime(pk, z - dur * .35); g.gain.linearRampToValueAtTime(0, z); bp.connect(g); g.connect(AU.bS);
  for (const f of [1420, 1515]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * 1.12, at + dur * .4); o.frequency.linearRampToValueAtTime(f * .78, z); o.connect(bp); o.start(at); o.stop(z + .05); }
  for (let k = 0; k < dur * 26; k++) noiseHit(at + k / 26 + .03 * hsh(k, 431), .02, { type: 'bandpass', f: 2000 + 3000 * hsh(k, 433), q: 2, vol: .025 * v * (1 - k / (dur * 26) * .6) });
  ruidoMN(at, dur, { type: 'lowpass', f: 300, brown: true, vol: .04 * v, vol2: .02 * v, atk: .2, rel: .5 }); }
/* las tarjetas de Sinergia en el salpicadero: el plástico que se deja (clic) */
function tarjetaAV(at, v = 1) { noiseHit(at, .012, { type: 'highpass', f: 3500, vol: .05 * v }); tone(2100, at, .02, .01 * v, 'square'); noiseHit(at + .01, .05, { type: 'bandpass', f: 1200, q: 2, vol: .02 * v }); }
/* la respiración de Ramiro, sin aliento: aire que entra y sale */
function jadeoAV(at, n = 4, v = 1) { for (let k = 0; k < n; k++) { const a = at + k * .62; noiseHit(a, .26, { type: 'bandpass', f: 900, f2: 1400, q: 1.2, vol: .03 * v * (1 - k * .12), atk: .1 }); noiseHit(a + .3, .24, { type: 'bandpass', f: 1300, f2: 800, q: 1.2, vol: .025 * v * (1 - k * .12), atk: .06 }); } }
/* el folio de la Copia 3 en el viento: aire sobre papel */
function papelVientoAV(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 2100, f2: 1500, q: 1, vol: .018 * v, atk: .3, rel: .4 }); papelJ(at + dur * .3, dur * .4, .4 * v); }
/* ===================================================================== LOS TEMAS (datos de su fuente; la melodía no se toca) ===================================================================== */
/* «Fósforo» (Piloto): vive-y-deja-arder/src/65_musica.js:51–56 (FOS_CH_OC, FOS_B_OC, FOS_MOT_OC, FOS_MEL_OC). ♩ = 96. El motivo de Piloto (:121): la · do# · mi · la */
const FOSFORO_AV = { q: 60 / 96, ch: [[57, 64, 69, 72], [55, 59, 62, 67], [53, 60, 65, 69], [52, 59, 64, 68]], bajo: [45, 43, 41, 40], motivo: [[0, 45, 1], [1, 44, 1], [2, 38, 2]],
  mel: [[4, 76, 1.5], [5.5, 77, .5], [6, 76, 1], [7, 74, 1], [8, 72, .5], [8.5, 74, .5], [9, 72, .5], [9.5, 71, .5], [10, 69, 2], [12, 68, 1], [13, 71, 1], [14, 77, 1], [15, 76, 1], [16, 72, 1], [17, 71, .5], [17.5, 72, .5], [18, 76, 2],
    [20, 74, 1], [21, 72, .5], [21.5, 74, .5], [22, 71, 2], [24, 69, .5], [24.5, 71, .5], [25, 72, .5], [25.5, 71, .5], [26, 69, .5], [26.5, 68, .5], [27, 65, 1], [28, 64, 1], [29, 65, 1], [30, 64, 2]], piloto: [[0, 69], [.42, 73], [.84, 76], [1.4, 81]] };
/* «Prisa» (Teo que entra corriendo): vapor-y-bit/src/50_partitura.js:31–32 (CH, MEL), ♩ = 150, en semicorcheas */
const PRISA_AV = { q: 60 / 150 / 4, ch: [[50, [62, 66, 69]], [45, [61, 64, 69]], [47, [62, 66, 71]], [43, [62, 67, 71]]], mel: [[0, 74, 2], [2, 78, 2], [4, 81, 3], [8, 83, 2], [10, 81, 2], [12, 78, 4], [16, 76, 2], [18, 78, 2], [20, 74, 3], [24, 73, 2], [26, 76, 2], [28, 69, 4]] };
/* el tema de Valeria (la barista): vapor-y-bit/src/50_partitura.js:85–87 (VMEL, VBASS, VCH), 96 con swing, en negras */
const VALERIA_AV = { q: 60 / 96, mel: [[0, 69, .5], [.5, 72, .5], [1, 77, 1], [2, 76, .5], [2.5, 74, .5], [3, 72, 1], [4, 70, .5], [4.5, 72, .5], [5, 74, 1.5], [6.5, 72, .5], [7, 69, 1], [8, 69, .5], [8.5, 72, .5], [9, 77, 1], [10, 79, .5], [10.5, 77, .5], [11, 76, 1], [12, 74, .5], [12.5, 76, .5], [13, 72, 2.5]],
  bajo: [[41, 45, 48, 45], [46, 50, 53, 50], [48, 52, 55, 52], [41, 48, 45, 48]], ch: [[57, 60, 64], [58, 62, 65], [55, 60, 64], [57, 60, 65]] };
/* la caja de música de Hortensia: tictac/src/55_musica.js:42 (nana: Do · Sol · Lam · Fa, 96) */
const HORTENSIA_AV = { q: 60 / 96, ch: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], mel: [76, 74, 72, 74, 76, 79, 77, 72] };
/* el vals de Tito: algo-que-traer/src/55_musica.js:38–39 (TITO_MEL, TITO_CH), 104, 3/4 */
const TITO_AV = { q: 60 / 104, mel: [[0, 72, 2], [2, 69, 1], [3, 70, 1], [4, 69, 1], [5, 67, 1], [6, 65, 2], [8, 67, 1], [9, 69, 3]], ch: [[41, [53, 57, 60]], [36, [52, 55, 58]], [41, [53, 57, 60]], [36, [52, 55, 60]]] };
/* «Chicle», el gancho de Lola: medialuna/src/55_partitura.js:38–39 (HOOK, PCH), 132, en corcheas */
const CHICLE_AV = { q: 60 / 132 / 2, mel: [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 71, 1], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 64, 1], [9, 67, 1], [10, 71, 1], [11, 69, 1], [12, 67, 3], [15, 62, 1]], ch: [[43, [59, 62, 67]], [38, [57, 62, 66]]] };
/* la saloma del Capitán Niebla: capitan-niebla/src/68_musica.js:20–21 (CN_MEL, CN_B, CN_CH), 76, 3/4, re menor */
const NIEBLA_AV = { q: 60 / 76, mel: [[0, 62, 1], [1, 65, 1], [2, 69, 1], [3, 67, 1], [4, 65, 1], [5, 64, 1], [6, 62, 1], [7, 64, 1], [8, 65, 1], [9, 64, 3], [12, 57, 1], [13, 62, 1], [14, 65, 1], [15, 64, 1], [16, 62, 1], [17, 61, 1], [18, 62, 3], [21, 62, 3]],
  bajo: [38, 34, 33, 38, 38, 34, 33, 38], ch: [[62, 65, 69], [58, 62, 65], [57, 61, 64], [62, 65, 69], [62, 65, 69], [55, 58, 62], [57, 61, 64], [62, 65, 69]] };
/* la cajita de música de Pipa (la que se llevó Niebla): capitan-niebla/src/68_musica.js:30 (CAJ_MEL) */
const CAJITA_AV = [79, 76, 72, 76, 79, 84, 83, 81, 79, 77, 76, 74, 72, 74, 76, 72];
/* el tema de Ramiro ampliado por el juego: archivos-agua/src/72_musica.js:66–76 (RT.riffB, bajoB, acordesB: la B nueva, Lam · Do · Re · Si7; RT.sube: el puente) */
const RAMIRO_B_AV = { riff: [[0, 72, 2], [2, 71, 1], [3, 69, 1], [4, 67, 2], [6, 69, 2], [8, 72, 2], [10, 76, 2], [12, 74, 2], [14, 72, 1], [15, 71, 1], [16, 74, 3], [19, 72, 1], [20, 71, 2], [22, 69, 2], [24, 71, 2], [26, 75, 2], [28, 78, 4]],
  bajo: [45, 48, 50, 47], ch: [[57, 60, 64], [60, 64, 67], [62, 66, 69], [59, 63, 66, 69]], sube: [64, 67, 69, 71, 72, 74, 76, 77] };
/* «LA PELEA GORDA»: archivos-agua/src/72_musica.js:230 (JEFE_M): el ostinato en corcheas y la guitarra larga de la A (en semicorcheas desde el compás 0) */
const GORDA_AV = { bpm: 168, bajo: [40, 40, 43, 40, 45, 40, 46, 47], mel: [[0, 76, 16], [16, 74, 8], [24, 71, 8], [32, 72, 16], [48, 71, 8], [56, 75, 8], [64, 76, 16], [80, 79, 8], [88, 78, 8], [96, 77, 8], [104, 76, 8], [112, 75, 8], [120, 71, 8]] };
/* «AIRE CALIENTE» (el Barón) y «PASODOBLE DEL CAÑO» (el León): archivos-agua/src/72_musica.js:577 (JEFE_TEMAS.baron) y :402 (JEFE_TEMAS.leon), tal cual */
const AIRE_AV = temaTxtAV({ bpm: 138, div: 4, bar: 16, partes: {
  A: { ac: 'Cm Bdim Bbm Adim Ab Gdim Fm G7', bajo: '0...0...0...0.0.', acP: 'x..x..x...x..x..', bat: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.' },
    mel: 'c5:4 eb5 g5 c6 | b5:8 ab5:4 f5 | bb5:4 db6 f5:8 | a5:8 c6:4 eb6 | c6:4 ab5 eb5:8 | d5:4 f5 ab5 b5 | c6:4 ab5 f5 ab5 | g5:8 b4' },
  B: { ac: 'C C G7 G7 F F G7 C', bajo: '0-------5-------', acP: '....x.......x...', bat: { k: 'x.......x.......', s: '....x.xx....x.xx', p: 'x.x.x.x.x.x.x.x.' },
    mel: 'c5:2 r c5 e5 g5:8 | e5:2 r e5 g5 c6:8 | b5:4 a5 g5 f5 | d5:12 r:4 | a5:2 r a5 c6 f6:8 | e6:4 d6 c6 a5 | g5:4 b5 d6 f6 | e6:8 c6:4 r',
    mel2: 'e4:2 r e4 g4 c5:8 | g4:2 r g4 c5 e5:8 | d5:4 c5 b4 a4 | b4:12 r:4 | c5:2 r c5 f5 a5:8 | g5:4 f5 e5 c5 | b4:4 d5 f5 b5 | g5:8 e5:4 r' } } });
const PASO_AV = temaTxtAV({ bpm: 132, div: 4, bar: 16, partes: {
  A: { ac: 'Gm Gm D7 D7 Gm Cm D7 Gm', bajo: '0-------5-------', acP: '..x...x...x...x.', bat: { k: 'x.......x.......', s: '....x.......x...', h: '..x...x...x...x.', p: 'o.o.o.o.o.o.o.o.' },
    mel: 'd5:2 g5 a5 bb5 a5:4 g5 | f#5:3 g5:1 a5:4 d5:8 | a5:2 c6 bb5 a5 g5:4 f#5 | a5:12 r:4 | d5:2 g5 a5 bb5 c6:4 bb5 | eb6:4 d6:2 c6 bb5:4 a5 | c6:3 bb5:1 a5:4 f#5 a5 | g5:12 r:4' },
  B: { ac: 'Bb F7 Bb Gm Eb Bb Cm D7', bajo: '0---5---0---5---', acP: '..x.x.x...x.x.x.', bat: { k: 'x.....x.x.......', s: '....x.......x..o', h: 'x.x.x.x.x.x.x.x.', p: '..o...o...o...o.' },
    mel: 'd6:6 c6:2 bb5:4 f5 | a5:6 bb5:2 c6:8 | d6:4 f6 d6 bb5 | g5:12 r:4 | g5:4 bb5 eb6:6 d6:2 | d6:4 c6 bb5:8 | c6:4 eb6 d6 c6 | a5:8 d5',
    mel2: 'bb4:8 d5 | c5:8 f5 | bb4:8 d5 | g4:16 | bb4:8 g5 | f5:8 d5 | eb5:8 g5 | f#5:8 a4' } } });
/* ===================================================================== LOS INSTANTES (para las escenas) =====================================================================
   SON_AV, por escena (segundos de película). LOS NOMBRES NO CAMBIAN; si se mueve un tiempo, se mueve aquí. Las escenas la leen AL DIBUJAR, nunca al
   cargar (este módulo va después de las escenas: arriba del todo daría error), con guarda y respaldo, p. ej.
     const S = (typeof SON_AV !== 'undefined' && SON_AV.AVCAM) || {};  const golpes = S.golpes || [...];
   Arriba: pulsos { accion (la pelea de la plaza: ♩ = 160, negra 0,375, compás 1,5), gorda (el camión: ♩ = 168, 0,357, 1,429), aire (♩ = 138),
   paso (♩ = 132) } · lugares [[hasta, 'lugar']…] (lo que devuelve lugarAV; LOS CORTES ENTRE SITIOS CAEN AHÍ: los lechos cambian en seco).
   EN CADA PELEA (LA REGLA DEL PAPEL: Ramiro es más fuerte que el papel; cada golpe que acierta RASGA, y los grises caen de uno o de dos): golpes [t…] (EL
   IMPACTO de Ramiro: pon ahí la pose de golpe) · golpesK (por golpe, OCHO TIPOS, nunca dos iguales seguidos: 0 canto o puño ¡PAF! · 1 voladora ¡ZAS! · 2 giro
   ¡PLAF! · 3 aletazo doble ¡FLAP-FLAP! · 4 cabezazo ¡TOC! · 5 barrido de pata · 6 fedora bumerán (sale y vuelve: fedora [[sale, golpe, vuelve]…]) · 7
   agarra y rasga ¡RAAS!) · golpesCopia (la Copia, a la vez: + 0,07) · rasgas [t…] (cada ¡RAS! de papel; rasgasTipo: 0 tira · 1 esquina · 2 agujero) · plafs
   (los que se arrugan al caer) · chofs (¡CHOF!: se mojan) · pausas [[de, a]…] (la música calla: un golpe de acorde al empezar).
   AVPRO · siseo (la cinta) · clic (el micro) · ding (el ding-dong) · hilo [de, a] (el hilo musical: se va estropeando) · atasca (se atasca: el disco rayado,
     cuando sale la Copia 3) · muere (la cinta se para) · clac (EL RELOJ DE FICHAR) · plantas [t…] (la subida: un soplo por planta) · telefono [t…] (cada
     timbrazo: dos ráfagas de 0,4 s) · cuelga (deja de sonar) · cajones [t…] (SE CIERRAN SOLOS) · abre (el que se abre: 1,1 s) · figura · respingos [2] (el papel se mueve: «Causa: una.») · recorte (el riff de
     Ramiro, de fantasma) · latigo [de, a] (el latigazo de cámara: 150 plantas de golpe hasta la 100) · zumba, ascensor (DING), puertas [de, a] · pasos3 [t…] (la Copia 3 sale: a saltos) · cuec3 (SU CUEC: no tiene bocadillo) · anda
     [t…] (sus pasos hasta la mesa: hay cuadros que se repiten y otros que faltan) · celo (arranca el boli) · garabato [de, a] (firma) · organo [t…] (cada
     acorde del órgano de la Junta) · destruccion (el acorde grande) · silencio [de, a] · organo2 [t…] · sello (EXPULSADA: al acabar la palabra, como un punto) · vaso (la Copia coge el clavel)
     · copia [de, a] (su tema, bajito) · tacsSale [4] · puerta · lluvia (la calle) · motor [de, a] (al ralentí) · puntillas [t…] (el contrabajo de
     Titular y Portada) · arranca · marcha [de, a] · esquina (la esquina plastificada se mete entre las cajas) · etiquetas (ROSA MIJARES (ORIGINAL)…).
   AVTTL · onda · caos [de, a] (la onda de la bocina, sin orden) · ordena (las voces empiezan a ir a su nota) · letras [7] (A L T A V O Z: cada una con una
     nota del riff de Ramiro) · titulo (EL GOLPE: el título entero) · firma («una película de Ramiro Lagos») · gota · fin.
   AVMAN · motivos [[de, a, 'quién']…] (el desfile: una viñeta, un motivo) · persiana [de, a] · puerta (Teo entra) · pasosTeo [t…] · tazas [t…] · tictac [de, a]
     · doyfe [3] · patito · gotas [t…] · sensor (el del Barón: nada) · sifon · sellos [3] (Avellana, Chocolate, Fresa) · maceta · radio (Lola enciende) ·
     agujas [de, a] (Paz teje) · calla [de, a] (silencio) · gaviotas [t…] · oxido [t…] (Niebla cruje) · narra [[de, a, acorde]…] (Tequila).
   AVEST · piano [de, a] (el tema de Ramiro, al piano) · camion (EL INSTANTE en que pasa por delante) · camionSon [de, a] · plof · paladas [t…] (cada palada
     de la Copia: una nota de su tema) · tac (se endereza) · vaso · organo (el eco del órgano en «destrucción») · otrayo (las dos Copias, a medio tono) ·
     raya (LA RAYA SE ENCIENDE) · tension [de, a] · ocho (el golpe, después de «...Son las ocho.»).
   AVPLZ · haz [de, a] (LA LUZ cruza la plaza) · grisea [t…] (lo que toca se queda gris un instante) · folios [de, a] · nacen [6] (cada vecino gris que se
     levanta: = grisDN nace) · murmullo [de, a] · cajas [5] · camion [de, a] (llega) · frena · carga [2] · chistera · alarma (Niebla se enciende) · suena [de, a]
     (TODO A LA VEZ) · y por cosa: campana, silbato, cajita [de, a], campanilla, timbre (Botones), pase (Brasa y Bruma), bici, buuu [[de, a]…] · caudal (la
     puerta) · entran [de, a] (los pasos) · negra (0,375) · accion { a0 (= paf: el compás 0), intro, compases } · golpes, golpesCopia, golpesK, plafs · papeles [t…] (grises que
     vuelan) · carmen (la Carmen gris: la tensión) · chof (LA REGADERA) · cano [de, a] (el agua por la Copia) · cajaRosa · pipaSalta (Pipa se mete en la caja de Rosa) · grito (¡Ramiro!) · arranca ·
     corre [t…] (los pasos de Ramiro) · paradas [3] (después de «...Con Rosa, no.») · silencio [de, a] · sensor · vuelta · fush (¡FUUUSH!: = baronLanzaAV
     t0) · aire { a0, B (empieza la fanfarria: el vuelo) } · vuela [de, a] · haz2 [de, a] · nacen2 [8] · recuerdo [de, a] · cintaEntra, cintaSale · paso { a0
     (= revienta) } · cae [bool por golpe] (ese golpe tumba a su gris) · caen [t…] (el instante en que cae) · rasgasCopia (los ¡RAS! de los golpes de la
     Copia) · llave [de, a] (la vuelta entera: = llavePasoAV gira de 0 a 1) · revienta (= fuenteTopeDN abre) · chofs [12] (en cadena) · ole (el
     acorde final).
   AVCAM · motor [de, a] (en marcha) · aterriza · aparece (el Ramiro gris: el compás −2) · gorda { a0 (= el compás 0 de la A), B (la B), fin } · golpes, golpesK
     · golpesGris [3] (SOLO TRES: devuelve los dos primeros, una negra después, y el CHOQUE copiado antes de «¡Deja de copiarme!»: choque, a la vez) · golpesGrisK ·
     golpesDevuelta [t | null por golpe] · rasgas, rasgasTipo · trozos [t…] (el remate: el gris pierde trozos) · gag (se queda con un trozo de sí mismo en la mano) ·
     reverencia, reverenciaGris (la copia tarde) · fedora · pausas · cuecGris · patada (LA VOLADORA) · chof (cae al charco) · cajas [t…] (se abren) · fermin · salen [t…] · chistera ·
     rosa (su caja) · letra (SE PARA LA MÚSICA: corte seco) · freno (la carraca) · derrape [de, a] (5 s: unos 2 recto) · gira [de, a] (el trompo) · parada · cala (se cala el motor) · silencio [de, a] ·
     tarjetas [2] · ala · rosaTema [de, a] (el tema de Rosa, al piano) · fin.
   ── EL ACTO II ──
   AVBOV · murmullo [de, a] (Almagre entero, apretado) · cuenta [2] (el contador de Beige: «doce», «trece») · cartas [t…] (el mus de la Junta) · agujas [de, a]
     (Paz teje) · gotas [t…] (la bóveda gotea, con eco) · chorrea [t…] (Ramiro, al lado de Pipa) · rosa [de, a], rosa2 [de, a] (el tema de Rosa al piano, muy bajo) · fin.
   AVVOZ · sintonia (la radio de Lola) · estatica [t…] (chisporrotea) · reles [8] (las clavijas de Clavija, en rojo, en cascada) · telefono [t…] (el de A.L.M.A.) ·
     ding (EL DING-DONG: por los altavoces de feria de la plaza, por la radio y por el teléfono a la vez) · dron [de, a] (el miedo) · quietos [de, a] · nombres [3]
     (EL GOLPE SORDO de cada «no consta»: Rosa, Teo, Pipa) · escaner («Potencia máxima»: el Escáner que sube) · silencio [de, a] (después de «no existirá») ·
     catres [3] (la Junta se pone de pie) · organo [t…] (el órgano bajo de su confesión) · ecos [[t, quién]…] (beige · baron · duplex · grifo · abrio) · micro
     (Lola arranca el micro) · acople · cancion { a0, q, compas, fin } («Chicle», a tope) · ahoga [t…] (lo último de la voz, ahogado) · aplausos [de, a].
   AVEXP · dron [de, a] · baja (el corcho baja) · clava (LA VOZ, en el centro) · hilos [8] (cada hilo que acaba en ella: una cuerda que va a la misma nota) ·
     ecos [[t, quién]…] (el eco de cada villano en su palabra: baron, tempano, grifo, botones, octavo, incendio, conde, tiempo, trizas) · silencio [de, a] (después de
     «Doy fe.»: nada).
   AVESP · tetera (su motivo) · marcha { a0, q, compas, corte } (LA MARCHA DE A.L.M.A. que crece: compás 0 = salen; SE CORTA EN SECO en corte) · espejos [5] y
     espejosTipo (bar, barbería, polvera, cucharas, retrovisor: cada uno, su cristal) · haz [de, a] (el barrido, en el cielo) · brillos [5] (los reflejos) ·
     atasco · cuecs [7] (la Copia, ante el espejo del bar) · corte · pasos [de, a] (los grises, que no paran) · vals { a0, q, compas, fin } («Vals a doble cara»,
     en menor, lento, roto) · chucs [t…] (su chuc-chuc, cojo) · vuelve · serompe (el acorde de Ramiro) · triangulo [3] («Calor», «quemar», «aire»: una nota del
     motivo de Piloto cada una) · trueno (lejos) · horno (miran al horno: el crepitar).
   AVPIL · fosforo { a0 (= el compás 0 del tema), q, compas, intro, fin } («FÓSFORO» ENTERO) · motivos [2] (la · sol# · re, que se apaga) · palmas (entran) ·
     salta (al farol: el motivo de Piloto en caja de música) · caja [de, a] · tapa (el cristal) · frio [de, a] · silencio [de, a] («...Yo voy.»: nada). */
const SON_AV = (() => { const r2 = r2AV, mas = (t0, L) => L.map(d => r2(t0 + d)), cada = (t0, n, p) => Array.from({ length: n }, (_, k) => r2(t0 + k * p));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005), palabra = (t, w, fin = false) => { const d = linea(t); if (!d) return t; const i = d.txt.indexOf(w); return i < 0 ? t : r2(t + revLineaMT(d.txt, d.mood)[i + (fin ? w.length : 0)]); };
  const neg = (a0, q, ks) => ks.map(k => r2(a0 + k * q)), d07 = L => L.map(t => r2(t + .07)), d03 = L => L.map(t => r2(t + .03));
  const AC = { bpm: 160, q: .375, compas: 1.5 }, GO = { bpm: 168, q: 60 / 168, compas: 240 / 168 }, AI = { bpm: 138, q: 60 / 138, compas: 240 / 138 }, PA = { bpm: 132, q: 60 / 132, compas: 240 / 132 };
  /* PRÓLOGO · Rejilla, 5:59 */
  const P = AVPRO, junta = r2(P.reloj + 5.5), tels = [r2(junta + .45), r2(junta + 2.25), r2(junta + 4.05)], dest = P.destruccion, org = cada(r2(dest - 6 * 2.4), 6, 2.4), sello = r2(palabra(P.expulsada, 'Expulsada', true) + .15);
  const anda = [], a3 = P.anda + .1; { let t = a3, k = 0; while (t < P.exp13 - .2) { const h = hsh(k, 31); if (h > .18) anda.push(r2(t)); if (h > .78) anda.push(r2(t + .07)); t += .34 + (h > .9 ? .2 : 0); k++; } }
  const AVPRO_ = { siseo: P.negro, clic: r2(P.negro + .55), ding: r2(P.buenos - 1.42), hilo: [r2(P.identicaE + .3), r2(P.reglaE + .1)], atasca: r2(P.ascensor + .2), muere: r2(P.reglaE - .5),
    clac: r2(P.reloj + 1.6), plantas: mas(P.reloj, [3.1, 3.9, 4.6, 5.2]), junta, telefono: tels, cuelga: r2(tels[2] + .75), cajones: mas(P.cajones, [.5, 1.6, 2.7, 3.5]), abre: r2(P.cajones + 4.9),
    figura: r2(P.figura + .15), respingos: [r2(P.causa + 1.0), r2(P.causa + 1.08)], recorte: r2(P.recorte + .25), latigo: [r2(P.cien - .62), P.cien], zumba: r2(P.dosE - 1.4), ascensor: r2(P.ascensor + .2), puertas: [r2(P.ascensor + .35), r2(P.ascensor + 1.1)],
    pasos3: cada(r2(P.ascensor + 1.3), 3, .42), cuec3: r2(P.cuec3 + .05), anda, celo: r2(P.firma + .45), garabato: [r2(P.firma + 1.1), r2(P.firma + 2.7)], organo: org, destruccion: dest,
    silencio: [P.destruccionE, P.triplicado], organo2: cada(P.triplicado, 5, 2.4).filter(t => t < sello - .3), sello, vaso: r2(P.clavel + 1.0), copia: [r2(P.clavel + .5), r2(P.sale + .3)],
    tacsSale: cada(r2(P.sale + .3), 4, .6), puerta: r2(P.sale + 2.8), lluvia: P.calle, motor: [P.calle, r2(P.arranca + .1)], puntillas: cada(r2(P.otravez - .6), 10, .38), arranca: r2(P.arranca + .1),
    marcha: [r2(P.arranca + .95), P.END], esquina: r2(P.cajas + 1.0), etiquetas: r2(P.cajas + 2.3) };
  /* TÍTULOS */
  const T = AVTTL, letras = cada(r2(T.A + 3.6), 7, .3);
  const AVTTL_ = { onda: r2(T.A + .1), caos: [r2(T.A + .1), r2(T.A + 2.6)], ordena: r2(T.A + 2.6), letras, titulo: r2(letras[6] + .45), firma: r2(letras[6] + 1.7), gota: r2(T.END - 1.9), fin: r2(T.END - .25) };
  /* LA MAÑANA DE ALMAGRE: una viñeta, un motivo */
  const M = AVMAN, V = [['persiana', 'tequila'], ['cocina', 'cocina'], ['molienda', 'molienda'], ['plaza', 'severino'], ['baron', 'baron'], ['conde', 'conde'], ['beige', 'beige'], ['hortensia', 'hortensia'],
    ['pipa', 'pipa'], ['ribera', 'tito'], ['lola', 'lola'], ['hotel', 'hotel'], ['calla', 'calla'], ['muelle', 'niebla']];
  const motivos = V.map(([k, id], i) => [M[k], i + 1 < V.length ? M[V[i + 1][0]] : M.END, id]);
  const AVMAN_ = { motivos, persiana: [r2(M.persiana + .25), r2(M.persiana + 2.1)], puerta: r2(M.llego - .55), pasosTeo: cada(r2(M.llego - .45), 6, .11), tazas: mas(M.molienda, [.6, 2.6, 7.4]),
    tictac: [M.plaza, M.baron], doyfe: [M.sol, M.pan, M.cansado], patito: r2(M.baron + 1.3), gotas: mas(M.baron, [1.7, 2.4, 3.3, 4.6]), sensor: r2(M.baron + 2.6), sifon: r2(M.congasE + .1),
    sellos: [palabra(M.sabores, 'Avellana'), palabra(M.sabores, 'Chocolate'), palabra(M.sabores, 'Fresa')], maceta: r2(M.hortensia + .8), radio: r2(M.lola + .2), agujas: [M.hotel, M.calla],
    calla: [M.calla, M.muelle], gaviotas: mas(M.muelle, [.6, 4.2, 9.1, 12.0]), oxido: mas(M.muelle, [1.8, 6.5]),
    narra: [[r2(M.nadie - .1), r2(M.nadieE + .2), 'm'], [r2(M.suvoz - .1), r2(M.suvozE + .1), 'iv'], [r2(M.dos - .1), r2(M.dosE + .1), 'm'], [r2(M.ninguna - .1), r2(M.ningunaE + .3), 'VI']] };
  /* EL ESTANQUE · 7:55 */
  const ES = AVEST, plof = r2(ES.plof + .55), tac = r2(ES.lagos2 - .25), paladas = []; for (let t = plof + .75; t < tac - .25; t += .42) paladas.push(r2(t));
  const AVEST_ = { piano: [r2(ES.A + .5), r2(plof - .1)], camion: r2(ES.camion + .2), camionSon: [r2(ES.camion - 2.4), r2(ES.camion + 3.4)], plof, paladas, tac, vaso: r2(ES.vaso + .15),
    organo: palabra(ES.fase3, 'destrucción'), otrayo: r2(ES.otrayo + .5), raya: r2(ES.raya + .35), tension: [r2(ES.raya + .35), ES.ocho], ocho: r2(ES.ochoE + .05) };
  /* LA PLAZA · 8:00 */
  const Z = AVPLZ, a0 = Z.paf, qA = AC.q, golA = neg(a0, qA, [0, 1, 4, 6, 9, 11, 14, 16, 18]), golB = neg(a0, qA, [32, 34, 36, 39, 41, 44, 46, 48, 50, 53, 56, 58, 60, 62]), golpes = golA.concat(golB);
  /* los ocho golpes (ver arriba), nunca dos iguales seguidos; y quién cae: los grises de papel caen de un golpe o de dos */
  const kA = [0, 3, 1, 4, 5, 7, 2, 6, 0], kB = [3, 1, 7, 4, 0, 2, 5, 6, 3, 7, 1, 4, 2, 0], caeP = [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1].map(Boolean), chof = r2(a0 + 75 * qA), fush = r2(Z.fush + .02), aiA = fush, aiB = r2(aiA + 4 * AI.compas);
  const paso0 = r2(Z.revienta), qP = PA.q, chofs = neg(paso0, qP, [4, 5, 6, 6.5, 7, 8, 9, 9.5, 10, 11, 12, 13]);
  const pelPar = r2(a0 + 32 * AC.compas), suenaA = r2(Z.suena), alarma = { campana: cada(r2(suenaA + .05), 9, 1.62), silbato: cada(r2(suenaA + .3), 13, 1.08), cajita: [suenaA, r2(Z.caudal + .5)],
    campanilla: cada(r2(suenaA + .6), 15, .9), timbre: cada(r2(suenaA + .9), 7, 2.2), pase: cada(r2(suenaA + .45), 11, 1.3), bici: cada(r2(suenaA + 1.2), 9, 1.7),
    buuu: [[r2(suenaA - .2), r2(suenaA + 2.6)], [r2(suenaA + 3.6), r2(suenaA + 6.4)], [r2(suenaA + 7.6), r2(suenaA + 10.4)], [r2(suenaA + 11.6), r2(suenaA + 14.0)]] };
  const AVPLZ_ = { haz: [r2(Z.barrido + .1), r2(Z.barrido + 5.3)], grisea: mas(Z.barrido, [1.4, 2.2, 3.0, 3.8, 4.6]), folios: [r2(Z.nacen - .4), r2(Z.nacen + 5.6)], nacen: mas(Z.nacen, [.55, 1.25, 1.95, 2.75, 3.6, 4.4]),
    murmullo: [r2(Z.nacen + 1.0), r2(Z.camion + 4.8)], cajas: mas(Z.empujan, [.5, 1.6, 2.8, 3.9, 5.1]), camion: [r2(Z.camion - .6), r2(Z.camion + 2.1)], frena: r2(Z.camion + 2.1), carga: mas(Z.camion, [2.8, 3.4]),
    chistera: r2(Z.nocabeE + .05), alarma: r2(Z.alarma + .1), suena: [suenaA, r2(Z.custodia + .8)], ...alarma, caudal: r2(Z.caudal + .3), entran: [r2(Z.caudal + 1.4), r2(Z.pelea + 1.5)],
    negra: AC.q, accion: { ...AC, a0, intro: r2(a0 - 2 * AC.compas), compases: 33 }, golpes, golpesCopia: d07(golpes), golpesK: kA.concat(kB), cae: caeP, caen: golpes.filter((t, i) => caeP[i]).map(t => r2(t + .25)),
    plafs: golpes.filter((t, i) => caeP[i]).map(t => r2(t + .28)), rasgas: golpes.map(t => r2(t + .02)), rasgasCopia: d07(golpes).map(t => r2(t + .02)), rasgasTipo: golpes.map((t, i) => [0, 2, 1, 0, 1, 2, 2, 0, 1][i % 9]),
    fedora: golpes.map((t, i) => kA.concat(kB)[i] === 6 ? [r2(t - 1.5 * qA), t, r2(t + 1.5 * qA)] : null).filter(Boolean), papeles: neg(a0, qA, [33, 40, 47, 54, 61]),
    carmen: r2(Z.carmen + .1), chof, cano: [r2(Z.cano + .2), r2(Z.cajaRosa - .2)], cajaRosa: r2(Z.cajaRosa + .4), grito: Z.ramiro, arranca: r2(Z.arranca + .1),
    pipaSalta: r2(Z.cajaRosa + 1.25), corre: cada(r2(Z.corre + .1), 22, .17), paradas: neg(pelPar, AC.q / 4, [0, 3, 6]), silencio: [r2(pelPar + 1.0), fush], sensor: r2(Z.baron + 1.2), vuelta: r2(Z.vuelta + .2), fush,
    aire: { ...AI, a0: aiA, B: aiB }, vuela: [aiB, Z.mas], haz2: [r2(Z.mas + .2), r2(Z.mas + 4.4)], nacen2: mas(Z.mas, [2.0, 2.4, 2.8, 3.2, 3.6, 4.0, 4.4, 4.8]),
    recuerdo: [Z.recuerdo, r2(Z.acuerdoE + .2)], cintaEntra: r2(Z.recuerdo - .3), cintaSale: r2(Z.acuerdoE - .1), paso: { ...PA, a0: paso0, intro: r2(paso0 - 2 * PA.compas) },
    llave: [r2(Z.llave + .2), paso0], revienta: paso0, chofs, ole: r2(paso0 + 8 * PA.compas) };
  /* EL CAMIÓN · 8:12 */
  /* LA PELEA DEL CAMIÓN con la regla del papel: el gris solo devuelve las dos primeras (copia al instante) y el choque copiado antes de «¡Deja de copiarme!»;
     desde ahí Ramiro lo desmonta (la B), y al final lo remata mientras el gris pierde trozos: el gag de quedarse con un trozo de sí mismo en la mano, la
     reverencia (Ramiro; el gris la copia tarde) y la voladora al charco */
  const C = AVCAM, g0 = C.pelea, qG = GO.q, kGA = [2, 5, 8, 10, 13, 16, 19, 21, 24, 26, 31], tGA = [0, 1, 3, 4, 5, 0, 6, 2, 7, 1, 4], kGB = [42, 44, 46, 49, 51, 54, 56, 58], tGB = [5, 3, 0, 7, 2, 4, 6, 0];
  const gA = neg(g0, qG, kGA), gB = neg(g0, qG, kGB), patada = r2(g0 + 74 * qG), gol = gA.concat(gB, [patada]), choque = gA[10], tiposG = tGA.concat(tGB, [1]);
  const grisG = [r2(gA[0] + qG), r2(gA[1] + qG), choque], devuelta = gol.map((t, i) => i === 0 ? grisG[0] : i === 1 ? grisG[1] : i === 10 ? choque : null), trozos = neg(g0, qG, [60, 61.5, 63, 65, 66.5, 68]);
  const ultRosa = r2(C.ala - .2), derr = [r2(C.derrape + .25), r2(C.derrape + 5.2)];
  const AVCAM_ = { motor: [C.A, r2(derr[1] + .15)], aterriza: r2(C.cae + 1.1), aparece: r2(g0 - 2 * GO.compas), gorda: { ...GO, a0: g0, B: r2(g0 + 10 * GO.compas), fin: r2(g0 + 20 * GO.compas) },
    golpes: gol, golpesK: tiposG, golpesGris: grisG, golpesGrisK: [0, 1, 4], golpesDevuelta: devuelta, choque, plafs: [], rasgas: gol.filter(t => t !== choque).map(t => r2(t + .02)).concat(trozos).sort((a, b) => a - b),
    rasgasTipo: gol.filter(t => t !== choque).concat(trozos).sort((a, b) => a - b).map((t, i) => [1, 0, 2, 0, 1, 2, 0, 2, 1, 0, 1, 2][i % 12]), trozos, gag: r2(g0 + 64 * qG), reverencia: r2(patada - 3 * qG), reverenciaGris: r2(patada - 1.6 * qG),
    fedora: gol.map((t, i) => tiposG[i] === 6 ? [r2(t - 1.5 * qG), t, r2(t + 1.5 * qG)] : null).filter(Boolean), pausas: [[r2(g0 + 8 * GO.compas), r2(g0 + 10 * GO.compas)]],
    cuecGris: r2(C.cuecGris + .05), patada, chof: r2(patada + .55), cajas: mas(C.cajas, [.3, 1.2, 2.1]), fermin: r2(C.abro - .25), salen: mas(C.salen, [.2, .8, 1.5, 2.2]), chistera: r2(C.chistera + .1),
    rosa: r2(C.ultima + .3), letra: C.letra, freno: r2(C.derrape + .05), derrape: derr, gira: [r2(C.derrape + 2.3), derr[1]], parada: r2(derr[1] + .1), cala: r2(derr[1] + .5), silencio: [r2(derr[1] + .6), C.triturar],
    tarjetas: mas(C.tarjetas, [.6, 1.4]), ala: C.ala, rosaTema: [ultRosa, C.END], fin: C.END };
  /* ===== EL ACTO II ===== */
  /* LA BÓVEDA · 9:30 (dentro de Don Caudal) */
  const BV = AVBOV, gotasB = []; for (let t = BV.A + 1.6, k = 0; t < BV.END - .5; k++) { gotasB.push(r2(t)); t += 1.9 + 1.4 * hsh(k, 53); }
  const AVBOV_ = { murmullo: [BV.dentro, BV.END], cuenta: [palabra(BV.cuenta, 'doce'), palabra(BV.cuenta, 'trece')], cartas: mas(BV.junta, [.5, 1.3, 2.4, 3.1]), agujas: [BV.paz, BV.patitos],
    gotas: gotasB, chorrea: cada(r2(BV.pipa + .4), 6, .9), rosa: [r2(BV.dentro + 2.0), r2(BV.junta + 2.5)], rosa2: [r2(BV.manana - .4), BV.END], fin: BV.END };
  /* BUENOS DÍAS, ALMAGRE · la voz, por primera vez en Almagre */
  const VZ = AVVOZ, CQ = 60 / 132, CC = 4 * CQ;
  const AVVOZ_ = { sintonia: r2(VZ.A + .3), estatica: cada(VZ.chisporrotea, 9, .19), reles: cada(VZ.clavijas, 8, .065), telefono: [r2(VZ.clavijas + .25)], ding: VZ.ding,
    dron: [VZ.ding, VZ.lola], quietos: [VZ.quietos, VZ.junta], nombres: [VZ.rosa, VZ.teo, VZ.pipa].map(t => palabra(t, 'no consta')), escaner: palabra(VZ.prevision, 'Potencia'),
    silencio: [r2(VZ.noexistiraE - .3), r2(VZ.noexistiraE + .9)], catres: mas(VZ.junta, [.2, .7, 1.3]), organo: cada(r2(VZ.esella - .3), 7, 2.4),
    ecos: [[VZ.sobre, 'beige'], [VZ.cohetes, 'baron'], [VZ.copiasobre, 'duplex'], [VZ.grifo, 'grifo'], [palabra(VZ.grifo, 'Alguien'), 'abrio']],
    micro: r2(VZ.lola + .5), acople: r2(VZ.lola + .85), cancion: { bpm: 132, q: CQ, compas: CC, a0: VZ.musica, fin: r2(VZ.musica + 4 * CC) }, ahoga: mas(VZ.musica, [.3, .75, 1.3, 1.9, 2.6]),
    aplausos: [VZ.aplausos, VZ.END] };
  /* EL EXPEDIENTE · el corcho */
  const EX = AVEXP;
  const AVEXP_ = { dron: [EX.corcho, r2(EX.doyfeE - .25)], baja: r2(EX.corcho + .3), clava: r2(EX.tarjeta + .5), hilos: cada(r2(EX.tarjeta + 1.0), 8, .3),
    ecos: [[palabra(EX.secar, 'Secar'), 'baron'], [palabra(EX.secar, 'Congelarlo'), 'tempano'], [palabra(EX.secar, 'Inundarlo'), 'grifo'], [palabra(EX.ahogar, 'Ahogar'), 'botones'],
      [palabra(EX.quemar, 'Quemar el cuartel'), 'octavo'], [palabra(EX.quemar, 'Quemar el pueblo'), 'incendio'], [palabra(EX.burbujas, 'burbujas'), 'conde'], [palabra(EX.burbujas, 'Parar'), 'tiempo'],
      [palabra(EX.triturar, 'triturar'), 'trizas']], silencio: [r2(EX.doyfeE - .25), EX.END] };
  /* EL ESPEJO · la plaza, 12:00 */
  const SP = AVESP, corteE = r2(SP.siguen + .8), vq = 60 / 80, chucsV = [];
  { const v0 = r2(SP.vuelta + .3); for (let k = 0; ; k++) { const t0 = v0 + k * 3 * vq; if (t0 > SP.losiento - .3) break; for (const d of [1, 2]) if (hsh(k * 2 + d, 57) > .3) chucsV.push(r2(t0 + d * vq + (hsh(k, 59) - .5) * .06)); } }
  const AVESP_ = { tetera: r2(SP.todasE + .05), marcha: { bpm: 120, q: .5, compas: 2, a0: SP.salen, corte: corteE }, espejos: mas(SP.espejos, [0, 1.5, 3.0, 4.6, 6.2]),
    espejosTipo: ['bar', 'barberia', 'polvera', 'cucharas', 'retrovisor'], haz: [r2(SP.apuntan - .4), r2(SP.apuntan + 4.2)], brillos: mas(SP.apuntan, [.6, 1.0, 1.5, 2.1, 2.6]),
    atasco: SP.atasco, cuecs: mas(SP.atasco, [.1, .55, 1.0, 1.4, 1.75, 2.1, 2.45]), corte: corteE, pasos: [r2(SP.A + .5), SP.vuelta],
    vals: { bpm: 80, q: vq, compas: 3 * vq, a0: r2(SP.vuelta + .3), fin: r2(SP.losiento + .4) }, chucs: chucsV, vuelve: r2(SP.vuelve + .3), serompe: r2(SP.serompeE + .05),
    triangulo: [palabra(SP.triangulo, 'Calor'), palabra(SP.triangulo, 'quemar'), palabra(SP.triangulo, 'aire')], trueno: r2(SP.llueveE + .2), horno: SP.miran };
  /* PILOTO · la cocina de Brasa y Bruma a oscuras: «FÓSFORO» entero */
  const PL = AVPIL, qF = 60 / 96, cpF = 4 * qF, f0 = r2(PL.cocina + cpF), salta = r2(PL.farol + .6);
  const AVPIL_ = { fosforo: { bpm: 96, q: qF, compas: cpF, a0: f0, intro: PL.cocina, fin: salta }, motivos: [f0, r2(f0 + 8 * cpF)], palmas: r2(f0 + 9 * cpF), salta, caja: [salta, r2(PL.copia - .2)],
    tapa: r2(PL.tapa + .5), frio: [r2(PL.copia - .2), r2(PL.yovoy - .5)], silencio: [r2(PL.yovoy - .5), PL.END] };
  /* LOS SILENCIOS: [de, a, también los lechos (bajan a un tercio)] (la música se calla del todo: la del agache, la sala incluida) */
  const mudos = [[r2(C.letra - .05), r2(C.ala - .25), false], [AVVOZ_.silencio[0], AVVOZ_.silencio[1], true], [AVEXP_.silencio[0], EX.END, true], [corteE, r2(AVESP_.vals.a0 - .05), false], [AVPIL_.silencio[0], PL.END, true]];
  /* dónde estamos: [hasta, lugar] */
  const lugares = [[P.torre, 'negro'], [junta, 'vestibulo'], [P.cajones, 'junta'], [P.cien, 'bunker'], [P.calle, 'cien'], [P.END, 'calleRej'], [T.END, 'titulos'],
    [M.cocina, 'barCalle'], [M.molienda, 'cocina'], [M.plaza, 'molienda'], [M.pipa, 'plazaM'], [M.ribera, 'calleM'], [M.lola, 'ribera'], [M.hotel, 'estudio'], [M.muelle, 'hotel'], [M.END, 'muelle'],
    [ES.END, 'estanque'], [Z.alarma, 'plaza'], [r2(Z.suena + 3.5), 'muelleAlarma'], [aiB, 'plaza'], [Z.mas, 'tejados'], [Z.recuerdo, 'plaza'], [AVPLZ_.recuerdo[1], 'recuerdo'], [paso0, 'plaza'], [Z.END, 'plazaAgua'],
    [AVCAM_.parada, 'camion'], [C.END, 'puente'], [BV.END, 'boveda'], [VZ.ding, 'boveda'], [VZ.musica, 'bovedaQuieta'], [VZ.END, 'boveda'], [AVEXP_.silencio[0], 'boveda'], [EX.END, 'silencioExp'],
    [SP.END, 'plazaMed'], [PL.END, 'cocinaNoche']];
  return { pulsos: { accion: AC, gorda: GO, aire: AI, paso: PA }, lugares, mudos, AVPRO: AVPRO_, AVTTL: AVTTL_, AVMAN: AVMAN_, AVEST: AVEST_, AVPLZ: AVPLZ_, AVCAM: AVCAM_,
    AVBOV: AVBOV_, AVVOZ: AVVOZ_, AVEXP: AVEXP_, AVESP: AVESP_, AVPIL: AVPIL_ }; })();
/* ===================================================================== LA PARTITURA ===================================================================== */
/* ---------- piezas que usan varias escenas ---------- */
/* EL HILO MUSICAL DE SINERGIA QUE SE ESTROPEA (el de «El mañana nunca muere»: hiloPasoMN, por la bocina). La cinta va cada vez peor: el temblor (la
   velocidad que va y viene: baja el tono y el tempo a la vez), los cortes, el disco rayado cuando sale la Copia 3 (repite medio compás cada vez más
   grave) y al final la cinta que se para. X = SON_AV.AVPRO */
function hiloRotoAV(E, X) { const [a, b] = X.hilo, e0 = HILO_MN.q / 4, bus = () => busAV('bocina');
  const est = t => t < X.junta ? { k: 1, w: .002, v: .55, drop: 0 } : t < X.cajones[0] - .5 ? { k: .996, w: .006, v: .42, drop: .04 } : t < AVPRO.cien ? { k: .978, w: .012, v: .26, drop: .14 } :
    t < X.atasca ? { k: .97, w: .014, v: .45, drop: .06 } : { k: .92, w: .03, v: .38, drop: .2 };
  let t = a, s = 0, j = 0, rayado = 0;
  while (t < b - .02) { const E0 = est(t), wow = 1 + E0.w * (Math.sin(t * 2 * PI * .55) + .5 * Math.sin(t * 2 * PI * 1.7 + 1)), atasco = t >= X.atasca && rayado < 24;
    let k = E0.k * wow, v = E0.v; if (t > X.muere) { const u = clamp((t - X.muere) / 1.4); k *= 1 - .85 * u * u; v *= 1 - u; } if (k < .12) break;
    if (atasco) { k *= 1 - .025 * Math.floor(rayado / 8); }
    const ss = atasco ? s - 8 + (rayado % 8) : s, tt = t, kk = k, vv = v;
    if (hsh(j, 17) >= E0.drop) E.push([r2AV(tt), at => capaAV('hilo', () => porAV(bus(), () => hiloPasoMN(ss, at, vv, kk, 1 / kk, tt)))]);
    if (atasco) rayado++; else s++; t += e0 / k; j++; }
  E.push([r2AV(Math.min(b, X.muere + 1.5)), at => { tone(196, at, .7, .02, 'triangle', 36, bus()); noiseHit(at, .4, { type: 'bandpass', f: 1200, f2: 250, q: 2, vol: .02, dest: bus() }); }]); }
/* EL ÓRGANO DE LA JUNTA (el de «Licencia para graznar»: villain, do menor · la bemol · si bemol · sol), remasterizado: un órgano de tubos (el Hammond
   con los tiradores de coral) en la catedral, que gana registros con cada acorde; el pedal de 16' y, en el último, timbales */
const ORGANO_AV = [[48, 51, 55], [44, 48, 51], [46, 50, 53], [43, 47, 50]], REG_AV = ['008000000', '008400000', '608400000', '808600000', '808604000', '828606020', '868808060'];
function organoJuntaAV(E, ts, o = {}) { const v = o.v ?? 1; ts.forEach((t, k) => { const ch = o.ch ? o.ch[k % o.ch.length] : ORGANO_AV[k % 4], reg = REG_AV[Math.min(REG_AV.length - 1, (o.reg0 ?? 0) + k * (o.paso ?? 1))], d = o.dur ? o.dur[k] ?? 2.45 : 2.45;
  E.push([r2AV(t), at => capaAV('organo', () => { hammondAV([...ch, ch[0] + 12, ch[2] - 12], at, d, .9 * v, { reg, lento: true, dest: busAV('catedral') }); hammondAV([ch[0] - 24], at, d, (.6 + .1 * k) * v, { reg: '800000000', lento: true, dest: busAV('catedral') }); })]); }); }
/* el tema de Rosa (truco-o-pato/src/65_musica.js:28: RO_MEL, RO_B, RO_CH) AL PIANO DE BALADA, con cuerdas: vals, fa mayor. o.vel (el tempo) · o.v · o.cuerdas · o.final (el acorde de fa al acabar) */
function rosaPianoAV(E, a, b, o = {}) { const q = RO_Q / (o.vel ?? 1), v = o.v ?? 1, put = (t, f) => { if (t < b - .01) E.push([r2AV(t), x => capaAV('rosa', () => f(x))]); };
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05 || bar >= (o.compases ?? 99)) break; const i = bar % 4, ch = RO_CH[i];
    put(t0, at => pianoAV(RO_B[i] - 12, at, q * 3, .75 * v, { vel: .35 })); for (const k of [1, 2]) put(t0 + k * q, at => pianoAcAV(ch.map(n => n - 12), at, q * .9, .32 * v, { vel: .25, arp: .02 }));
    if (o.cuerdas) put(t0, at => cuerdasMN([ch[0] - 12, ...ch.map(n => n - 12)], at, q * 3, .5 * o.cuerdas * v, { atk: .8, rel: .9, f: 1800 }));
    for (const [s, n, d] of RO_MEL) { if (Math.floor(s / 3) !== i) continue; const t = t0 + (s % 3) * q; put(t, at => pianoAV(n, at, d * q * 1.1, .85 * v, { vel: .45 })); } }
  if (o.final) E.push([r2AV(o.final), at => { pianoAcAV([41, 53, 60, 65, 69, 72], at, 4, .55 * v, { vel: .3, arp: .05 }); if (o.cuerdas) cuerdasMN([53, 57, 60, 65], at, 3.5, .45 * v, { atk: .9, rel: 1.6, f: 1600 }); }]); }
/* el pulso de la Copia 3: el tema de la Copia (temaCopiaSV) por el bus gris, y le faltan cuadros (se calla un paso de cada tantos) */
function temaCopia3AV(E, a, b, o = {}) { const E2 = []; temaCopiaSV(E2, a, b, { sinTema: !!o.sinTema, una: o.una, v: o.v ?? .5, pedal: false });
  E2.forEach(([t, f], k) => { if (hsh(k, 37) < (o.faltan ?? .18)) return; E.push([t, at => porAV(busAV('gris'), () => f(at))]); }); }
/* ---------- las voces ---------- */
function vocesAV(E, at) { const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = d => BL.filter(b => b.who === d.who && b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001);
  const timbre = (a, b) => { const f = b.timbre && BOCADILLO_TIMBRES[b.timbre]; if (f) try { f(a, b); } catch (e) { } };
  const VZ = typeof ELENCO !== 'undefined' && ELENCO.tequila && ELENCO.tequila.voz ? ELENCO.tequila.voz : null, cen = (VZ ? VZ.base : 440) * ((MOODS.lento || {}).pitch ?? .94), kT = clamp(cen, 135, 205) / cen;
  const megaf = [AVPLZ.evacuacion, AVPLZ.aes], sepia = [AVPLZ.llavepaso];
  for (const d of DLG) { const L = deLinea(d); if (!L.length) continue;
    if (d.who === 'megafonia' && d.t >= AVVOZ.A && d.t < AVVOZ.END) for (const b of L) { b.mute = true; at(b.t, a => { vozAlmagreAV(a, b, 1); timbre(a, b); }); }
    else if (d.who === 'megafonia') for (const b of L) { b.mute = true; at(b.t, a => { megaVozMT(a, b, 1.3); timbre(a, b); }); }
    else if (d.who === 'gris') for (const b of L) { b.mute = true; at(b.t, a => { megaVozMT(a, { f: (b.f0 ?? b.f) * .92, vol: b.vol, dur: b.dur }, 1.25); timbre(a, b); }); }
    else if (d.who === 'copia' && d.mood === 'megafonia') for (const b of L) at(r2AV(b.t + .012), a => megaVozMT(a, { f: b.f * 1.01, vol: b.vol * .42, dur: b.dur }, .9));
    else if (d.who === 'beige' && megaf.some(x => Math.abs(d.t - x) < .01)) for (const b of L) { b.mute = true; at(b.t, a => { megafonoAV(a, b, 1); timbre(a, b); }); }
    else if (d.who === 'severino' && sepia.some(x => Math.abs(d.t - x) < .01)) for (const b of L) { b.mute = true; at(b.t, a => { vozSepiaAV(a, b, 1); timbre(a, b); }); }
    else if (d.who === 'tequila' && Math.abs(kT - 1) > .001) for (const b of L) { b.f0 = b.f0 ?? b.f; b.f = b.f0 * kT; b.wave = 'triangle'; } } }
/* ---------- las peleas ---------- */
/* ¡RAS!: el papel que se rasga (cada uno distinto: k). tipo 0 una tira (largo, que sube) · 1 una esquina (corto y seco) · 2 un agujero (el puñetazo que atraviesa) */
function rasgaAV(at, v = 1, k = 0, tipo = 0) { const h = hsh(k, 441), p = 1 + .3 * (h - .5), dur = [.24, .1, .16][tipo] * (.8 + .5 * hsh(k, 443));
  for (let j = 0, d = 0; d < dur; j++) { const u = d / dur, f = (tipo === 0 ? 1800 + 3600 * u : tipo === 1 ? 3800 - 1200 * u : 2600) * p * (1 + .2 * hsh(j, k + 445)); noiseHit(at + d, .01, { type: 'bandpass', f, q: 2.4, vol: .055 * v * (1 - .5 * u) }); d += .006 + .007 * hsh(j, k + 447); }
  if (tipo === 2) { thump(at, .12 * v, 180 * p); noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1.2, vol: .06 * v }); }
  noiseHit(at + dur, .05, { type: 'highpass', f: 3000 * p, vol: .02 * v, atk: .01 }); if (h > .5) papelJ(at + dur + .03, .18, .25 * v); }
/* el sonido de cada tipo de golpe (los tres primeros, los de «Dr. No Consta»; los demás, nuevos). quien: 'ramiro' · 'copia' (plastificada) · 'gris' (papel) */
function golpeTipoAV(at, k, v = 1, quien = 'ramiro', i = 0) { if (k <= 2) { sonGolpeDN(at, v, k, quien); return; } const p = quien === 'copia' ? 1.15 : quien === 'gris' ? .9 : 1;
  if (k === 3) { for (const d of [0, .085]) { noiseHit(at + d, .07, { type: 'bandpass', f: 1300 * p, q: .9, vol: .13 * v }); thump(at + d, .18 * v, 150 * p); cloth(at + d - .01, .12, .5 * v); } }   /* el aletazo doble: ¡FLAP-FLAP! */
  else if (k === 4) { tone(520 * p, at, .09, .05 * v, 'triangle', 340 * p); tone(1250 * p, at, .04, .02 * v, 'square', 900); noiseHit(at, .03, { type: 'bandpass', f: 1500, q: 2.5, vol: .12 * v }); thump(at, .25 * v, 120); }   /* el cabezazo: ¡TOC! */
  else if (k === 5) { whoosh(at - .05, .3, .5 * v, 300, 1100); noiseHit(at + .06, .22, { type: 'bandpass', f: 700, f2: 400, q: 1, vol: .07 * v, atk: .02 }); thump(at + .28, .35 * v, 95); papelJ(at + .3, .25, .3 * v); }   /* el barrido de pata: el pie que barre y el gris que cae */
  else if (k === 6) { noiseHit(at, .03, { type: 'bandpass', f: 1100, q: 1.5, vol: .1 * v }); thump(at, .2 * v, 170); tone(700, at, .05, .012 * v, 'triangle', 500); }   /* la fedora: el impacto (el vuelo va en fedoraAV) */
  else if (k === 7) { cloth(at - .12, .14, .6 * v); thump(at - .1, .12 * v, 200); rasgaAV(at, 1.3 * v, i + 90, 0); noiseHit(at + .05, .35, { type: 'bandpass', f: 2200, f2: 5200, q: 1.5, vol: .05 * v, atk: .05 }); } }   /* agarra y rasga: ¡RAAS! */
/* la fedora bumerán: sale girando (un zumbido que late), da, y vuelve a la cabeza */
function fedoraAV(sale, golpe, vuelve, v = 1) { const ac = AU.ac, d = vuelve - sale, am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), bp = ac.createBiquadFilter(), g = ac.createGain();
  l.frequency.value = 14; lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); bp.type = 'bandpass'; bp.Q.value = 1.4; bp.frequency.setValueAtTime(700, sale); bp.frequency.linearRampToValueAtTime(1900, golpe); bp.frequency.linearRampToValueAtTime(800, vuelve);
  g.gain.setValueAtTime(0, sale); g.gain.linearRampToValueAtTime(.06 * v, sale + .1); g.gain.setValueAtTime(.06 * v, vuelve - .1); g.gain.linearRampToValueAtTime(0, vuelve); bp.connect(am); am.connect(g); g.connect(AU.bS);
  const s = ac.createBufferSource(); s.buffer = AU.white; s.connect(bp); s.start(sale, hsh(sale, 449) * 2); s.stop(vuelve + .05); l.start(sale); l.stop(vuelve + .05); cloth(vuelve, .12, .4 * v); thump(vuelve, .06 * v, 260); }
function peleaSonAV(E, Z, o = {}) { const v = o.v ?? 1, at = (t, f) => E.push([r2AV(t), f]), K = Z.golpesK || [];
  Z.golpes.forEach((t, i) => { const k = K[i] ?? 0; at(t - .22, a => sonAireDN(a, v, Math.min(2, k))); at(t, a => golpeTipoAV(a, k, v, 'ramiro', i)); if (o.copia) at(Z.golpesCopia[i], a => golpeTipoAV(a, k, .9 * v, 'copia', i + 40)); });
  (Z.rasgas || []).forEach((t, i) => at(t, a => rasgaAV(a, .8 * v, i, (Z.rasgasTipo || [])[i] ?? i % 3))); (Z.rasgasCopia || []).forEach((t, i) => at(t, a => rasgaAV(a, .55 * v, i + 200, ((Z.rasgasTipo || [])[i] ?? 0) === 0 ? 1 : 0)));
  (Z.plafs || []).forEach((t, i) => at(t, a => sonPlafDN(a, .7 * v, i)));
  (Z.fedora || []).forEach(([s0, g, s1]) => at(s0, a => fedoraAV(a, a + (g - s0), a + (s1 - s0), .9 * v)));
  (Z.golpesGris || []).forEach((t, i) => { const k = (Z.golpesGrisK || [])[i] ?? 0, choque = Z.choque != null && Math.abs(t - Z.choque) < .01; if (choque) { at(t, a => { golpeTipoAV(a + .015, k, .8 * v, 'gris', 77); tone(330, a, .4, .012 * v, 'sine', 300); }); return; }
    at(t - .2, a => sonAireDN(a, .7 * v, Math.min(2, k))); at(t, a => { golpeTipoAV(a, k, .9 * v, 'gris', i + 60); quack(a + .12, .28 * v, 250 + 20 * (i % 3)); }); });
  if (Z.gag != null) at(Z.gag, a => { rasgaAV(a, .7 * v, 300, 1); cuecSecoAV(a + .55, .3, { p: 1.3, d: .12 }); }); }
/* el acento de la música en cada golpe (en su negra): según el tipo, un golpe de metales, de timbal, dos semicorcheas, un silbido que sube… ch: el acorde del compás */
function acentoGolpeAV(at, k, ch, v = 1) { const hum = busAV('humedo');
  if (k === 1 || k === 2) { metalesAV(ch.map(n => n + 12), at, .18, .7 * v, { sfz: true }); timbalRR(at, .5 * v, ch[0] - 12); }
  else if (k === 3) { for (const d of [0, .085]) metalesAV([ch[2] + 12], at + d, .07, .55 * v, { sfz: true }); }
  else if (k === 4) { timbalRR(at, .7 * v, ch[0] - 5); sonXiloCV(ch[0] + 24, at, .5 * v); }
  else if (k === 5) { cuerdasMN([ch[0] - 12, ch[0]], at, .3, .7 * v, { atk: .01, rel: .1, f: 1500 }); tomAV(43, at + .28, .6 * v, hum); }
  else if (k === 6) { const s = planoSV(NT(ch[2] + 24), at - .3, .3, .004 * v, 'triangle', hum); s.frequency.setValueAtTime(NT(ch[0] + 24), at - .3); s.frequency.exponentialRampToValueAtTime(NT(ch[2] + 24), at); }
  else if (k === 7) { cuerdasMN([ch[1] + 12, ch[2] + 12], at, .35, .8 * v, { atk: .01, rel: .2, f: 4000 }); }
  else metalesAV([ch[0] + 12], at, .12, .5 * v, { sfz: true }); }
/* el motor del camión: trozos de 1 s por una curva [[t, vueltas]…] (sonMotorCamionDN, de «Dr. No Consta») */
function motorAV(E, a0, b0, curva, v = 1, lejos = false, vk) { const f = t => { let i = 0; while (i < curva.length - 2 && t >= curva[i + 1][0]) i++; const [t0, f0] = curva[i], [t1, f1] = curva[i + 1]; return f0 + (f1 - f0) * clamp((t - t0) / (t1 - t0)); };
  for (let t = a0; t < b0 - .05; t += 1) { const d = Math.min(1.18, b0 - t), t0 = r2AV(t), w = v * (vk ? vk(t0) : 1); E.push([t0, a => sonMotorCamionDN(a, d, f(t0), f(t0 + d), w, lejos)]); } }
/* ===================================================================== LAS ESCENAS DEL BLOQUE 1 ===================================================================== */
/* PRÓLOGO · Jornada idéntica. Negro: el siseo de la cinta, el clic del micro y el ding-dong · la torre vacía de abajo arriba con EL HILO MUSICAL QUE SE
   ESTROPEA: el reloj de fichar, el teléfono de la Junta que nadie coge, los cajones del búnker, la figura, el recorte (el riff de Ramiro, de fantasma) ·
   la planta 100: el ascensor, la Copia 3 (a saltos, su cuec seco); el hilo se raya y se muere · la firma: EL ÓRGANO DE LA JUNTA, que crece hasta
   «destrucción certificada»; silencio para «¿Por qué?»; otra vez el órgano, y el sello de EXPULSADA · el clavel y el tema de la Copia, bajito · la calle:
   la lluvia, el camión, el contrabajo de puntillas de Titular y Portada, y las etiquetas (el tema de Rosa en menor, como una sombra) */
function musProAV(E, at) { const X = SON_AV.AVPRO, P = AVPRO;
  at(X.clic, a => micClicAV(a, 1)); at(X.ding, a => dingMN(a, .75));
  hiloRotoAV(E, X);
  at(X.clac, a => { clacMN(a, 1.1); thump(a, .3, 140); noiseHit(a + .03, .1, { type: 'bandpass', f: 1800, q: 2, vol: .05 }); tone(1320, a + .06, .25, .006, 'sine'); });
  X.plantas.forEach((t, k) => at(t, a => whoosh(a, .55, .22 - .03 * k, 260 + 60 * k, 900 + 200 * k)));
  X.telefono.forEach((t, k) => at(t, a => timbreTelefonoAV(a, .85 - .06 * k, k === 2)));
  at(X.junta, a => noiseHit(a, 1.2, { type: 'lowpass', f: 300, vol: .02, brown: true, atk: .3 }));
  X.cajones.forEach((t, k) => at(t, a => cajonAV(a, .95 - .14 * k, 'cierra', k))); at(X.abre, a => cajonAV(a, .8, 'abre'));
  at(X.figura, a => { pliegueMN(a, .5); papelJ(a + .1, .5, .35); tone(NT(40), a, 3.2, .012, 'sine'); cuerdasMN([40, 47], a, 3.2, .6, { atk: 1.2, rel: 1.2, f: 900 }); });
  /* el recorte del Eco: la cabeza del riff de Ramiro (mi · sol · la · si), en caja de música rota, como de otra habitación */
  X.respingos.forEach((t, k) => at(t, a => { noiseHit(a, .05, { type: 'bandpass', f: 2600 + 900 * k, q: 1.4, vol: .035 - .01 * k }); papelJ(a + .01, .12, .3 - .1 * k); }));
  at(X.latigo[0], a => latigoAV(a, X.latigo[1] - X.latigo[0]));
  at(X.recorte, a => porAV(busAV('lejos'), () => { [[0, 76], [.27, 79], [.54, 81], [.81, 83]].forEach(([d, n], i) => mbox(n - (i === 3 ? .35 : 0), a + d, .45)); }));
  at(X.zumba, a => sonAscensorLlegaDN(a, X.ascensor - X.zumba, .9)); at(X.ascensor, a => { timbreBotonesAV(a, .6); }); at(X.puertas[0], a => noiseHit(a, X.puertas[1] - X.puertas[0], { type: 'bandpass', f: 700, f2: 1100, q: 1, vol: .04, atk: .2 }));
  X.pasos3.forEach((t, k) => at(t, a => pasoPapelAV(a, .8, k))); at(X.cuec3, a => cuecSecoAV(a, 1)); X.anda.forEach((t, k) => at(t, a => pasoPapelAV(a, .75, k + 10)));
  /* el pedal de la Copia, frío, mientras la voz lee el expediente; se corta en la firma */
  at(r2AV(P.exp13 - .3), a => pedalCopiaMN(a, P.firma - P.exp13 + .5, .16));
  at(X.celo, a => celoAV(a, .9)); at(X.garabato[0], a => garabatoMN(a, 12, .9));
  organoJuntaAV(E, X.organo, { v: .9 }); at(X.destruccion, a => { hammondAV([36, 48, 51, 55, 60, 63, 67, 72], a, X.silencio[0] - X.destruccion + .05, 1.1, { reg: '888808080', lento: true, dest: busAV('catedral') });
    timbalRR(a, 1, 36); timbalRR(a + .02, .7, 43); thump(a, .5, 50); gong(a); platoAV(a, .6, 3.2); });
  organoJuntaAV(E, X.organo2, { v: .55, reg0: 0, paso: 1 });
  at(X.sello, a => { compulsaSV(a, .9); hammondAV([36, 48, 51, 55, 60], a, 1.6, .8, { reg: '808604000', lento: true, dest: busAV('catedral') }); timbalRR(a, .7, 36); });
  at(X.vaso, a => { tone(1900, a, .12, .012, 'sine', 1880); noiseHit(a, .02, { type: 'bandpass', f: 2400, q: 3, vol: .025 }); tone(2850, a + .02, .5, .004, 'sine'); });
  temaCopiaSV(E, X.copia[0], X.copia[1], { una: true, forma: [0, 1], v: .2, pedal: false });
  X.tacsSale.forEach((t, k) => at(t, a => tacSV(a, .4, k, .6))); at(X.puerta, a => sonAscensorCierraDN(a, .8));
  /* la calle, 6:05: el camión al ralentí, Titular y Portada (el contrabajo de puntillas, como en «Roscón Royale»), el arranque y la marcha */
  motorAV(E, X.motor[0], X.motor[1], [[X.motor[0], 44], [X.motor[1], 46]], .55);
  X.puntillas.forEach((t, k) => at(t, a => pizzMN([40, 43, 45, 47, 45, 43, 40, 38, 40, 35][k % 10], a, .45, .3)));
  at(X.arranca, a => sonArranqueCamionDN(a, 1)); motorAV(E, X.marcha[0], X.marcha[1], [[X.marcha[0], 50], [X.marcha[0] + 1.5, 82], [X.marcha[0] + 3, 70], [X.marcha[1], 60]], 1, false, t => 1 - .75 * clamp((t - X.marcha[0]) / (X.marcha[1] - X.marcha[0])));
  at(X.esquina, a => { noiseHit(a, .25, { type: 'bandpass', f: 1800, f2: 3200, q: 2, vol: .04, atk: .03 }); const s = planoSV(1400, a, .2, .004, 'sawtooth'); s.frequency.setValueAtTime(1400, a); s.frequency.linearRampToValueAtTime(2100, a + .2); tacSV(a + .3, .35, 0, .4); });
  /* las etiquetas: el tema de Rosa en menor (do · fa · sol · la♭), lento y grave, sobre el pedal; se apaga hacia los títulos */
  at(X.etiquetas, a => { [[0, 60], [.6, 65], [1.2, 67], [1.8, 68]].forEach(([d, n]) => mbox(n, a + d, .55)); pad([41, 48, 53, 56], a, 4.5, .45); cuerdasMN([29, 41], a, 5, .7, { atk: 1.5, rel: 1.5, f: 700 }); });
  at(r2AV(X.etiquetas + 3.0), a => pedalCopiaMN(a, P.END - X.etiquetas - 2.6, .12)); }
/* TÍTULOS · la onda de una bocina se ordena en letras: siete voces de bocina que no van a ninguna parte (y la estática) se ponen de acuerdo en el acorde
   de espías; cada letra de ALTA VOZ se enciende con una nota del riff de Ramiro (mi · sol · la · si · do# · si · la); EL GOLPE; la firma y la gota */
function musTtlAV(E, at) { const X = SON_AV.AVTTL, dest = () => busAV('bocina'), dCaos = X.ordena - X.caos[0], obj = [52, 59, 63, 66, 67, 71, 78];
  at(X.caos[0], a => { const ac = AU.ac, g = ac.createGain(), dd = dest(), fin = X.titulo - X.caos[0] + 1.6; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.9, a + .6); g.gain.setValueAtTime(.9, a + fin - 1.4); g.gain.linearRampToValueAtTime(0, a + fin); g.connect(dd);
    obj.forEach((n, i) => { const o = ac.createOscillator(), og = ac.createGain(); oscW(o, i % 2 ? 'pulse' : 'square'); og.gain.value = .0045; let f = 180 + 2400 * hsh(i, 51);
      o.frequency.setValueAtTime(f, a); for (let k = 1; k <= 5; k++) { f = 150 + 2600 * hsh(i * 7 + k, 53); o.frequency.exponentialRampToValueAtTime(f, a + dCaos * k / 5); }
      o.frequency.exponentialRampToValueAtTime(NT(n), a + dCaos + 1.2 + .1 * i); o.connect(og); og.connect(g); o.start(a); o.stop(a + fin + .1); });
    ruidoMN(a, dCaos + 1.4, { type: 'bandpass', f: 2400, q: .7, vol: .025, vol2: .004, atk: .2, rel: .8, dest: dd }); });
  X.letras.forEach((t, i) => at(t, a => { const n = [64, 67, 69, 71, 73, 71, 69][i]; campanillaAV(n + 12, a, .6); mbox(n + 12, a, .42); noiseHit(a, .015, { type: 'highpass', f: 5000, vol: .02 }); }));
  at(r2AV(X.titulo - .6), a => platoRevesAV(a, .6, .8));
  at(X.titulo, a => { spyChord(a, .6, 2.6); bomboAV(a, 1.1); platoAV(a, .75, 3.2); timbalRR(a, .7, 40); pianoAcAV([40, 52, 59, 63, 66], a, 4, .45, { vel: .8, arp: .01 }); cuerdasMN([40, 52, 59, 63, 66, 71], a, 3.2, .7, { atk: .05, rel: 1.6 }); });
  at(X.firma, a => { [[0, 64], [.22, 68], [.44, 71], [.7, 76]].forEach(([d, n]) => mbox(n + 12, a + d, .45)); });
  at(X.gota, a => gotaP(a, .9)); at(r2AV(X.gota + .1), a => pianoAV(76, a, 3, .25, { vel: .3 })); }
/* LA MAÑANA DE ALMAGRE · el desfile de motivos: cada viñeta, el suyo, recortado a su plano y encadenado con el siguiente */
function musManAV(E, at) { const X = SON_AV.AVMAN, M = AVMAN, W = {}; X.motivos.forEach(([a, b, id]) => { W[id] = [a, b]; });
  const put = (t, f) => E.push([r2AV(t), f]);
  /* TEQUILA sube la persiana: el bar a las siete y media (el tema del bar, «Panorama»: Cm9 · Fm9) al piano de balada, contrabajo y escobillas; el saxo contesta */
  { const [a, b] = W.tequila, T = TEMASON_MQ, q = T.q, t0 = X.persiana[1] + .1; at(X.persiana[0], x => persianaAV(x, X.persiana[1] - X.persiana[0], .9));
    for (let k = 0; k < 2; k++) { const c0 = t0 + k * 4 * q, ch = T.acordes[k];
      put(c0, x => { pianoAcAV(T.comp[ch === 'm' ? 'm' : 'iv'], x, q * 3.6, .42, { vel: .35, arp: .03 }); pianoAV(T.raiz[ch] - 12, x, q * 3.8, .5, { vel: .4 }); });
      for (let j = 0; j < 4; j++) { put(c0 + j * q, x => { musBajoMQ([48, 55, 51, 46][j] - (k ? 7 : 0), x, .55, q * .85); musEscobillaMQ(x, .7, 'barre'); if (j % 2) musEscobillaMQ(x, .8, 'golpe'); }); } }
    for (const [s, n, d] of T.mel) { if (s >= 12) break; put(t0 + s * q / 3, x => musSaxMQ(n, x, d * q / 3 * .95, .6, { cae: d >= 6 })); } }
  /* LA COCINA DE BRASA Y BRUMA: el vals de Rosa (caja de música) · Piloto contesta: SU MOTIVO (la · do# · mi · la, curado) sobre el rasgueo de «Fósforo»
     (la menor → mi) y el crepitar · Teo entra corriendo: «Prisa», un compás · «Llegas tarde, Cazorla»: el remate del swing */
  { const [a] = W.cocina, F = FOSFORO_AV; temaRosaTP(E, a + .3, M.buenosRosa - .1, { v: .4, vel: 1.05 });
    const tp = M.buenosRosa - .15; put(tp, x => { rasgueoAV(F.ch[0], x, .55, 5, 1); bajoAV(33, x, 1.2, .5); }); put(tp + F.q * 2, x => rasgueoAV(F.ch[3], x, .5, 3, 1));
    F.piloto.forEach(([d, n]) => put(tp + .25 + d, x => mbox(n + 12, x, .6))); put(tp + .25 + 1.4, x => campanillaAV(88, x, .5)); for (let k = 0; k < 18; k++) { const h = hsh(k, 61); if (h > .45) put(tp + k * .09, x => chasquidoSonAV(x, .5 + .5 * h, k)); }
    at(X.puerta, x => { doorSlam(x, .45); }); X.pasosTeo.forEach((t, k) => at(t, x => stepTap(x, .6, 1000 + 80 * (k % 2))));
    const tq = M.llego - .05, P = PRISA_AV; for (const [s, n, d] of P.mel) { if (s >= 16) break; put(tq + s * P.q, x => lead(n, x, d * P.q * .9, .5, 'pulse')); }
    for (let k = 0; k < 8; k++) put(tq + k * P.q * 2, x => { tri(P.ch[Math.floor(k / 4)][0] - 12, x, P.q * 1.6, .7); if (k % 2) nhat(x, .5); else nkick(x, .5); });
    const tr = M.tardeE - .1; put(tr, x => { vibes(77, x, .9, .7); vibes(72, x + .02, .9, .5); tri(41, x, .5, .8); }); put(tr + .32, x => { vibes(81, x, 1.2, .55); tri(36, x, .4, .7); }); }
  /* MOLIENDA: el tema de Valeria (bossa con swing: vibráfono, contrabajo, escobillas) · Fermín: sus dos notas nerviosas (do · do#) · Lina: su motivo (sol si re do si sol) */
  { const [a] = W.molienda, Vl = VALERIA_AV, q = Vl.q, sw = s => (s % 1 ? s + .17 : s) * q, t0 = a + .2;
    for (let bar = 0; bar < 3; bar++) { const c0 = t0 + bar * 4 * q, i = bar % 4; for (let k = 0; k < 4; k++) put(c0 + k * q, x => { musBajoMQ(Vl.bajo[i][k] - 12, x, .6, q * .8); musEscobillaMQ(x, .6, 'barre'); if (k % 2) musEscobillaMQ(x, .7, 'golpe'); });
      for (const d of [1.5, 3.5]) put(c0 + sw(d), x => { for (const n of Vl.ch[i]) vibes(n, x, .8, .35); }); }
    for (const [s, n, d] of Vl.mel) { if (s >= 8) break; put(t0 + sw(s), x => vibes(n + 12, x, Math.max(.5, d * q * 1.3), .75)); }
    for (let k = 0; k < 10; k++) put(M.tomar + .05 + k * .11, x => mbox(k % 2 ? 73 : 72, x, .3));
    [79, 83, 86, 84, 83, 79].forEach((n, k) => put(M.azucar + .05 + k * .26, x => mbox(n, x, .55))); put(M.azucar, x => pad([67, 71, 74], x, 2.4, .3));
    X.tazas.forEach((t, k) => at(t, x => { tone(2600 + 200 * k, x, .3, .008, 'sine', 2590); noiseHit(x, .02, { type: 'bandpass', f: 3000, q: 3, vol: .02 }); })); }
  /* LA PLAZA: Severino da fe. Su tictac (el reloj de bolsillo) como percusión y una campana en cada «Doy fe»; en «estoy cansado», el reloj se para */
  { const [a, b] = X.tictac; for (let t = a + .4, k = 0; t < X.doyfe[2] + 1.4; k++) { const u = clamp((t - X.doyfe[2]) / 1.4), tt = t; put(tt, x => tone(k % 2 ? 2400 : 1800, x, .03, .022 * (1 - .5 * u), 'square')); t += .5 * (1 + 1.2 * u * u); }
    X.doyfe.forEach((t, k) => put(t - .05, x => { campanaTP([72, 76, 67][k], x, .4); if (k === 2) pianoAcAV([48, 55, 60, 64], x + .3, 3, .3, { vel: .25, arp: .08 }); })); }
  /* EL BARÓN: un patito mojado delante, nada. Su motivo (sol · si♭ · re · do en sierra) que se desinfla, sin aire */
  { at(X.patito, x => quack(x, .5, 620)); X.gotas.forEach(t => at(t, x => gotaSV(x, .3))); at(X.sensor, x => { tone(1900, x, .02, .006, 'square'); });
    put(M.nihoy - .6, x => { for (const [d, n] of [[0, 55], [.4, 58], [.8, 62], [1.2, 60]]) lead(n, x + d, .35, .3, 'sawtooth'); }); put(M.nihoy + .9, x => { const s = planoSV(196, x, .8, .012, 'sawtooth'); s.frequency.setValueAtTime(196, x); s.frequency.exponentialRampToValueAtTime(98, x + .8); noiseHit(x, .5, { type: 'bandpass', f: 600, f2: 200, q: 1, vol: .02, atk: .05 }); }); }
  /* EL CONDE en su caño: el vals de las copas (temaCondeCB), dos compases, y el PSSHH del sifón */
  { const [a] = W.conde; temaCondeCB(E, a + .1, M.beige - .1, { v: .55 }); at(X.sifon, x => noiseHit(x, .5, { type: 'highpass', f: 2600, f2: 4200, vol: .06, atk: .02 })); }
  /* BEIGE ordena los helados: el órgano de la Junta, en pequeño (do menor en registro de flauta) y un sello en cada sabor */
  { const [a] = W.beige; put(a + .2, x => hammondAV([60, 63, 67], x, 2.3, .5, { reg: '008040000' })); put(a + 2.45, x => hammondAV([56, 60, 63], x, 2.3, .45, { reg: '008040000' }));
    X.sellos.forEach((t, k) => at(t, x => { pamMN(x, .35); tone(NT([72, 75, 79][k]), x, .15, .01, 'triangle'); })); }
  /* HORTENSIA con su arbolito: su caja de música (Do · Sol · Lam · Fa), dos compases, más despacio; en «En marzo», el arpegio se queda en el aire */
  { const [a] = W.hortensia, H = HORTENSIA_AV, q = H.q; at(X.maceta, x => { thump(x, .12, 180); noiseHit(x, .05, { type: 'bandpass', f: 600, q: 1.2, vol: .03 }); });
    for (let bar = 0; bar < 2; bar++) { const c0 = a + .1 + bar * 4 * q, ch = H.ch[bar]; put(c0, x => pad(ch, x, q * 4, .45)); for (let k = 0; k < 8; k++) put(c0 + k * q / 2, x => mbox(ch[k % 3] + 12, x, .28)); put(c0, x => mbox(H.mel[bar], x, .6)); } }
  /* PIPA con la mochila: la marcha de Pipa (corten/src/59_musica.js:6, PIPA) con su banda de colegio (xilófono, bombo y platillo) */
  { const [a, b] = W.pipa, q = 60 / PIPA.bpm, t0 = a + .25; for (const [s, n, d] of PIPA.mel) { if (t0 + s * q < b - .3) put(t0 + s * q, x => { sonXiloCV(n + 12, x, .65); lead(n, x, Math.min(d * q * .8, b - t0 - s * q - .1), .25, 'square'); }); }
    for (let k = 0; t0 + k * q < b - .2; k++) put(t0 + k * q, x => { if (k % 2 === 0) chaBomboCV(x, .55, AU.bM); else chaPlatilloCV(x, .5, false, AU.bM); }); }
  /* TITO saluda al río: su vals (fa mayor) en flauta y caja de música, un compás y medio, y el agua */
  { const [a, b] = W.tito, T = TITO_AV, q = T.q * .9; for (let bar = 0; bar < 2; bar++) { const c0 = a + .1 + bar * 3 * q, [r, ch] = T.ch[bar]; put(c0, x => tri(r, x, q * .9, .7)); for (const k of [1, 2]) if (c0 + k * q < b - .2) put(c0 + k * q, x => { for (const n of ch) mbox(n + 12, x, .18); }); }
    for (const [s, n, d] of T.mel) { if (s >= 6 || a + .1 + s * q > b - .3) break; put(a + .1 + s * q, x => { lead(n + 12, x, d * q * .9, .3, 'triangle'); mbox(n + 12, x, .35); }); } }
  /* LOLA en antena: la sintonía de la radio (sintoniaNC) y «Chicle», por la radio */
  { const [a] = W.lola, C = CHICLE_AV, t0 = a + .9; at(X.radio, x => { noiseHit(x, .015, { type: 'bandpass', f: 2500, q: 3, vol: .04 }); noiseHit(x + .02, .3, { type: 'bandpass', f: 1800, q: .7, vol: .015 }); });
    put(a + .25, x => porAV(busAV('radio'), () => sintoniaNC(x, .8)));
    for (const [s, n, d] of C.mel) put(t0 + s * C.q, x => porAV(busAV('radio'), () => { lead(n + 12, x, d * C.q * .9, .55, 'pulse12'); }));
    for (let k = 0; k < 16; k++) put(t0 + k * C.q, x => porAV(busAV('radio'), () => { const ch = C.ch[Math.floor(k / 8)]; tri(ch[0] + (k % 2 ? 12 : 0), x, C.q * .8, .7); if (k % 2 === 0) nkick(x, .7); else nhat(x, .5); })); }
  /* EL HOTEL: Paz teje (las agujas, como percusión) y Artabán, en el timbre del mostrador: su minué en caja de música rota (temaReyRR) */
  { const [a, b] = X.agujas; for (let t = a + .3, k = 0; t < b - .1; k++) { const tt = t; put(tt, x => { noiseHit(x, .008, { type: 'bandpass', f: 4200, q: 6, vol: .025 }); tone(3100, x, .01, .004, 'triangle'); }); t += k % 2 ? .19 : .29; }
    temaReyRR(E, a + .4, b - .05, { box: true, roto: .25, v: .5 }); }
  /* CALLA (no contesta): nada · EL MUELLE: el Capitán Niebla, oxidado: su saloma (re menor, 3/4) en acordeón, lenta, con las gaviotas y el agua; Tequila
     narra encima (el acorde de su línea, como en «Panorama») y la saloma se queda sin última nota: «Algunos, con ninguna» */
  { const [a, b] = W.niebla, N = NIEBLA_AV, q = N.q * 1.12, t0 = a + .4; X.gaviotas.forEach(t => at(t, x => porAV(lejosAV(2400), () => gull(x, .6), 'bS'))); X.oxido.forEach(t => at(t, x => creak(x, .5)));
    for (let bar = 0; bar < 6; bar++) { const c0 = t0 + bar * 3 * q; if (c0 >= b - 1) break; put(c0, x => { tri(N.bajo[bar] - 12, x, q * 1.6, .7); }); for (const k of [1, 2]) put(c0 + k * q, x => acordeonAV(N.ch[bar].map(n => n - 12), x, q * .55, .5));
      for (const [s, n, d] of N.mel) { if (Math.floor(s / 3) !== bar || (bar === 5 && s >= 17)) continue; put(c0 + (s % 3) * q, x => acordeonAV([n], x, d * q * .92, .9)); } } }
  for (const [t0, t1, ch] of X.narra) at(t0, x => sonNarraMQ(x, t1 - t0 + 1.2, ch, .9)); }
/* el crepitar de Piloto (como chasquidoOC de «Vive y deja arder»: no está en esta cadena) */
function chasquidoSonAV(at, v = 1, s = 0) { noiseHit(at, .012 + hsh(s, 1.7) * .015, { type: 'highpass', f: 2500 + hsh(s, 2.3) * 3500, vol: .03 * v, dest: AU.bM }); }
/* EL ESTANQUE · el tema de Ramiro (RRIFF) al piano de balada, como un nocturno, mientras flota · el camión pasa por la carretera (de lejos) · ¡PLOF! · la
   Copia rema como una tabla: CADA PALADA, UNA NOTA DE SU TEMA · tac · el vaso · la orden: el pedal frío y, en «destrucción», el eco del órgano de la Junta ·
   «La otra yo»: las dos Copias a medio tono · la raya de luz: el trémolo que crece · «...Son las ocho.»: el golpe */
function musEstAV(E, at) { const X = SON_AV.AVEST, S = AVEST, put = (t, f) => E.push([r2AV(t), f]);
  for (let t = S.A + .5, k = 0; t < X.plof - .4; k++) { const kk = k; put(t, x => sonGorrionesMT(x, .8, kk + 40)); t += 1.4 + 2.2 * hsh(k, 71); }
  { const [a, b] = X.piano, e8 = .36; for (let bar = 0; bar < 4; bar++) { const c0 = a + bar * 8 * e8; if (c0 >= b) break; const ch = RCH[bar], dd = Math.min(8 * e8, b - c0); put(c0, x => { pianoAV(ch[0] - 12, x, dd, .5, { vel: .3 }); pianoAcAV(ch.map(n => n), x + e8 * 2, Math.max(.2, dd - e8 * 2), .26, { vel: .25, arp: .05 }); cuerdasMN(ch, x, dd, .35, { atk: 1, rel: .3, f: 1500 }); }); }
    for (const [s, n, d] of RRIFF) { const t = a + s * e8; if (t >= b - .1) continue; put(t, x => pianoAV(n + 12, x, d * e8 * 1.2, .7, { vel: .4 })); } }
  motorAV(E, X.camionSon[0], X.camionSon[1], [[X.camionSon[0], 70], [X.camionSon[1], 72]], 1.1, true, t => .25 + .75 * Math.exp(-Math.pow((t - X.camion) / 1.8, 2)));
  at(X.plof, x => { splash(x, 1.5); splash(x + .05, 1.1); thump(x, .3, 110); bubbles(x + .15, .9, .6); noiseHit(x, .5, { type: 'lowpass', f: 800, vol: .1, brown: true }); });
  X.paladas.forEach((t, k) => { const n = RRIFF[k % RRIFF.length][1] + TEMACOP_SV.tr + 12; at(t, x => { splash(x, .32); notaCopiaSV(n, x + .03, .22, .5); }); });
  at(X.tac, x => { tacSV(x, .6, 0, .2); splash(x + .05, .4); }); at(X.vaso, x => { splash(x, .25); tone(1900, x + .2, .12, .012, 'sine', 1880); tone(2850, x + .22, .5, .004, 'sine'); });
  at(r2AV(S.aqui - .2), x => pedalCopiaMN(x, S.otrayoE - S.aqui + 1, .14));
  at(X.organo, x => porAV(busAV('lejos'), () => hammondAV([36, 48, 51, 55], x, 2.6, .9, { reg: '808400000', lento: true })));
  at(X.otrayo, x => { notaCopiaSV(62, x, 1.6, .35); notaCopiaSV(63, x + .07, 1.6, .3); });
  at(X.raya, x => { sonHazDN(x, 4.6, .45); tremoloAV([52, 59, 64, 67], x, X.tension[1] - X.raya, .8, { atk: 3.2, rel: .2, f: 2000 }); });
  at(X.ocho, x => { timbalRR(x, .9, 40); spyChord(x, .55, 2.0); cuerdasMN([28, 40], x, 2.4, .9, { atk: .02, rel: 1.4, f: 600 }); }); }
/* LA PLAZA · 8:00 */
function musPlzAV(E, at) { const X = SON_AV.AVPLZ, Z = AVPLZ, put = (t, f) => E.push([r2AV(t), f]);
  /* LA LUZ: el trueno de papel, encima; lo que toca se queda gris (un acorde que pierde los armónicos) · los folios y los grises que nacen · su murmullo · el
     pulso de la Copia 3 por el bus gris, con cuadros que faltan · las cajas · el camión (llega marcha atrás, frena, cargan) · la chistera */
  at(X.haz[0], x => sonHazDN(x, X.haz[1] - X.haz[0], 1.1)); X.grisea.forEach((t, k) => at(t, x => { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3800, x); lp.frequency.exponentialRampToValueAtTime(300, x + .7); g.gain.setValueAtTime(0, x); g.gain.linearRampToValueAtTime(.012, x + .03); g.gain.linearRampToValueAtTime(0, x + .8); lp.connect(g); g.connect(AU.bM);
    for (const n of [[64, 67, 71], [62, 66, 69], [60, 64, 67], [64, 68, 71], [62, 65, 69]][k]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NT(n); o.connect(lp); o.start(x); o.stop(x + .85); } noiseHit(x, .4, { type: 'bandpass', f: 3000, f2: 600, q: 1, vol: .02 }); }));
  at(X.folios[0], x => sonFoliosDN(x, X.folios[1] - X.folios[0], 1)); X.nacen.forEach((t, k) => at(t, x => sonNaceDN(x, .8 - .04 * k, k)));
  at(X.murmullo[0], x => sonMurmulloGrisDN(x, X.murmullo[1] - X.murmullo[0], .9)); temaCopia3AV(E, X.nacen[0], Z.alarma - .1, { v: .55 });
  at(X.nacen[0], x => pedalCopiaMN(x, Z.alarma - X.nacen[0], .14));
  X.cajas.forEach((t, k) => at(t - .4, x => { sonCajaDN(x + .4, .85 - .05 * k); cloth(x + .2, .3, .4); }));
  motorAV(E, X.camion[0], X.frena + 2.6, [[X.camion[0], 70], [X.frena, 52], [X.frena + .4, 44], [X.frena + 2.6, 44]], .9); at(X.frena, x => { frenoJ(x, .8); noiseHit(x + .4, .5, { type: 'highpass', f: 3000, vol: .05, atk: .01 }); });
  motorAV(E, X.frena + 2.6, X.arranca, [[X.frena + 2.6, 44], [X.arranca, 45]], .35, true);
  X.carga.forEach(t => at(t, x => { boxThud(x, .6); noiseHit(x + .05, .08, { type: 'bandpass', f: 400, q: 1.2, vol: .05 }); })); at(X.chistera, x => { thump(x, .2, 300); const s = planoSV(330, x, .4, .01, 'square'); s.frequency.setValueAtTime(330, x); s.frequency.exponentialRampToValueAtTime(150, x + .4); });
  /* LA ALARMA DE NIEBLA: se enciende; todo lo que robó, a la vez y cada uno con su ritmo, por el bus 'alarma' (en el muelle, cerca; en la plaza, lejos) */
  const al = () => busAV('alarma'); at(X.alarma, x => enciendeNieblaAV(x, 1));
  X.campana.forEach(t => at(t, x => porAV(al(), () => sonCampanaMQ(x, .7, {}), 'bA'))); X.silbato.forEach(t => at(t, x => silbatoAV(x, .5, .9, al())));
  for (let t = X.cajita[0], k = 0; t < X.cajita[1]; k++, t += .28) { const n = CAJITA_AV[k % 16], tt = t; put(tt, x => porAV(al(), () => mbox(n, x, .55))); }
  X.campanilla.forEach(t => at(t, x => porAV(al(), () => campanillaMN(x, .9), 'bS'))); X.timbre.forEach(t => at(t, x => timbreBotonesAV(x, 1, al()))); X.pase.forEach(t => at(t, x => { timbrePaseAV(x, 1, al()); timbrePaseAV(x + .16, .7, al()); }));
  X.bici.forEach(t => at(t, x => timbreBiciAV(x, 1, al()))); X.buuu.forEach(([a, b]) => at(a, x => sirenaNieblaAV(x, b - a, .5, al())));
  at(X.caudal, x => { sonCompuertaDN(x, 1.1, true); noiseHit(x + .9, 1.2, { type: 'lowpass', f: 200, vol: .08, brown: true, atk: .2 }); }); at(X.entran[0], x => sonPasosMuchosDN(x, X.entran[1] - X.entran[0], .8, false, 7));
  /* LA PELEA: EL TEMA DE RAMIRO, SINFÓNICO (el riff de «Licencia para graznar» con la forma de la versión extendida del juego): intro (el ostinato en mi, el
     acorde de espías en las cuerdas, redoble) · A (la guitarra surf, cuerdas, bajo, batería grande) · A' (tutti: el riff doblado por las cuerdas a la octava,
     metales a contratiempo, timbales) · B (la parte nueva del juego, Lam · Do · Re · Si7: la Carmen gris, la regadera) · el puente que sube · A2 (un tono arriba:
     el camión se lleva a Rosa, Ramiro corre) · las paradas de la coda después de «...Con Rosa, no.» */
  ramiroSinfonicoAV(E, X); peleaSonAV(E, X, { copia: true, v: .7 }); X.papeles.forEach(t => at(t, x => { papelJ(x, .4, .5); whoosh(x, .35, .3, 900, 2600); }));
  at(X.chof, x => { sonRegaderaMQ(Math.max(0, x - .45), .8); sonRegaderaMQ(Math.max(0, x - .1), .8, true); sonAguaCaeMQ(Math.max(0, x - .05), 1.0, .8); sonChofDN(x + .1, 1.1, 0); });
  at(X.cano[0], x => aguaPlasticoAV(x, X.cano[1] - X.cano[0], .45)); at(X.pipaSalta, x => { cloth(Math.max(0, x - .3), .3, .4); boxThud(x + .05, .45); noiseHit(x + .07, .1, { type: 'bandpass', f: 1300, q: 1, vol: .04 }); }); at(X.cajaRosa, x => { boxThud(x, .8); for (const [f, a2] of [[240, .03], [395, .018]]) tone(f, x + .02, .6, a2, 'sine', f * .98); clacMN(x + .3, .5); });
  at(X.arranca, x => sonArranqueCamionDN(x, .55)); motorAV(E, X.arranca + .9, Z.conrosa + 1, [[X.arranca + .9, 50], [X.arranca + 2.4, 86], [Z.conrosa + 1, 80]], 1, true, t => clamp(1 - (t - X.arranca) / 9, .15, 1));
  X.corre.forEach((t, k) => at(t, x => stepTap(x, .55 * (1 - k / 30), 900 + 100 * (k % 2)))); at(r2AV(Z.conrosa - .4), x => jadeoAV(x, 3, .8));
  /* EL BARÓN: silencio (la plaza, el agua, Ramiro sin aliento) · el sensor que no salta · se da la vuelta · ¡FUUUSH! y «AIRE CALIENTE» */
  at(X.silencio[0], x => jadeoAV(x, 6, .7)); at(X.sensor, x => tone(1900, x, .02, .006, 'square')); at(X.vuelta, x => { cloth(x, .3, .4); stepTap(x + .3, .4, 800); });
  at(X.fush, x => fushAV(x, X.vuela[1] - X.fush + .5, 1)); aireCalienteAV(E, X);
  /* el arco vuelve: más grises · EL RECUERDO (la cinta entra; el «Pasodoble del caño» tal como sonaba en el juego, en sepia; Severino; la cinta sale) · LA LLAVE (la
     vuelta entera, el redoble) · LA FUENTE A TOPE y el «PASODOBLE DEL CAÑO» remasterizado, con los ¡CHOF! en cadena a tempo */
  at(X.haz2[0], x => sonHazDN(x, X.haz2[1] - X.haz2[0], 1)); X.nacen2.forEach((t, k) => at(t, x => sonNaceDN(x, .75 - .04 * k, k + 20))); at(X.haz2[0], x => pedalCopiaMN(x, X.recuerdo[0] - X.haz2[0] + .3, .2));
  temaCopia3AV(E, X.nacen2[0], X.cintaEntra, { v: .6, faltan: .3 });
  at(X.cintaEntra, x => cintaBarridoAV(x, .55, 1)); at(X.cintaSale, x => cintaBarridoAV(x, .5, 1, true)); pasodobleAV(E, X);
  at(X.llave[0], x => llaveLatonAV(x, X.llave[1] - X.llave[0], 1)); at(X.revienta - .45, x => { sonChorroDN(x + .45, .6); bigBoomAV(x + .45); rugidoLeonAV(x + .5, .7); });
  for (let t = X.revienta + .6, k = 0; t < Z.END - .3; t += 1, k++) { const kk = k; put(t, x => sonLluviaFuenteDN(x, .45, kk)); }
  X.chofs.forEach((t, k) => at(t, x => sonChofDN(x, .95 - .03 * k, k + 1))); }
/* el rugido del León del Caño (el del puente de su tema en el juego: una sierra grave que sube una quinta por un paso bajo) y su gruñido */
function rugidoLeonAV(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), d = 1.7;
  o.type = 'sawtooth'; o2.type = 'square'; o.frequency.setValueAtTime(NT(31), at); o.frequency.exponentialRampToValueAtTime(NT(38), at + d * .7); o2.frequency.setValueAtTime(NT(31) * 1.01, at); o2.frequency.exponentialRampToValueAtTime(NT(38) * 1.01, at + d * .7);
  lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.setValueAtTime(250, at); lp.frequency.linearRampToValueAtTime(900, at + .5); lp.frequency.linearRampToValueAtTime(300, at + d); l.frequency.value = 23; lg.gain.value = .35; am.gain.value = .65; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .12); g.gain.setValueAtTime(.06 * v, at + d * .6); g.gain.linearRampToValueAtTime(0, at + d); o.connect(lp); o2.connect(lp); lp.connect(am); am.connect(g); g.connect(busAV('humedo'));
  for (const x of [o, o2, l]) { x.start(at); x.stop(at + d + .05); } ruidoMN(at, d, { type: 'bandpass', f: 420, q: 1.4, vol: .03 * v, atk: .1, rel: .5, brown: true }); }
/* un reventón grave (sin el brillo de bigBoom) */
function bigBoomAV(at) { thump(at, .4, 60); noiseHit(at, 1.4, { type: 'lowpass', f: 500, f2: 90, vol: .1, brown: true, atk: .03 }); }
/* el tema de Ramiro sinfónico (la rejilla de SON_AV.AVPLZ.accion) */
function ramiroSinfonicoAV(E, X) { const A = X.accion, a0 = A.a0, q = A.q, e8 = q / 2, cp = A.compas, put = (t, f) => E.push([r2AV(t), x => capaAV('sinfonico', () => f(x))]), hum = () => busAV('humedo');
  const sec = c => c < 0 ? 'intro' : c < 8 ? 'A' : c < 16 ? 'A2' : c < 20 ? 'B' : c < 24 ? 'P' : c < 31 ? 'A3' : c < 32 ? 'hold' : 'coda';
  const callaMel = t => t > AVPLZ.copias - .3 && t < AVPLZ.haceE + .1 || t > AVPLZ.estasi - .2 && t < AVPLZ.estanoE + .1 || t > AVPLZ.ramiro - .2 && t < AVPLZ.ramiroE + .15 || t > AVPLZ.conrosa - .2 && t < AVPLZ.conrosaE;
  for (let c = -2; c < 33; c++) { const t0 = a0 + c * cp, s = sec(c), up = s === 'A3' ? 2 : 0, i = ((c % 4) + 4) % 4;
    if (s === 'intro') { for (let j = 0; j < 8; j++) put(t0 + j * e8, x => { bajoAV(40, x, e8 * .8, .7 + .1 * (c + 2)); }); put(t0, x => { tremoloAV([52, 55, 59, 63, 66], x, cp, .7 + .3 * (c + 2), { atk: .3, rel: .1 }); timbalRR(x, .5, 40); });
      if (c === -1) put(t0, x => { redobleAV(x, cp, .15, 1); platoRevesAV(x, cp, .8); }); continue; }
    if (s === 'hold') { put(t0, x => { tremoloAV([40, 47, 52, 55], x, cp + .4, .9, { atk: .1, rel: .4, f: 1200 }); bajoAV(40, x, cp, .8); redobleAV(x, cp, .1, .35); }); continue; }
    if (s === 'coda') { X.paradas.forEach((t, k) => put(t, x => { metalesAV(k === 2 ? [52, 59, 64, 67] : [52, 59, 64], x, k === 2 ? 1.4 : .2, 1.3, { sfz: k < 2 }); bomboAV(x, 1.2); bajoAV(40, x, k === 2 ? 1.4 : .2, 1); if (k === 2) { platoAV(x, 1, 2.6); timbalRR(x, 1, 40); cuerdasMN([40, 52, 59, 64, 67], x, 1.2, 1.2, { atk: .01, rel: 1.4 }); } else cajaAV(x, .9); })); continue; }
    const ch = (s === 'B' ? RAMIRO_B_AV.ch[i] : RCH[i]).map(n => n + up), bs = s === 'B' ? RAMIRO_B_AV.bajo[i] : null, tutti = s === 'A2' || s === 'A3', P = s === 'P';
    /* batería grande: bombo en 1, 3 y el «y» del 3; caja en 2 y 4; charles en corcheas; plato en cada frase */
    for (let j = 0; j < 8; j++) { const t = t0 + j * e8; if (P && c < 22) { if (j % 4 === 0) put(t, x => tomAV(45 - (c - 20) * 3 - j / 2, x, .8)); if (j % 2 === 0) put(t, x => charlesAV(x, .5)); continue; }
      if (j === 0 || j === 4 || j === 5) put(t, x => bomboAV(x, j === 5 ? .7 : 1)); if (j === 2 || j === 6) put(t, x => cajaAV(x, .85)); put(t, x => charlesAV(x, j % 2 ? .45 : .8)); }
    if (P && c >= 22) put(t0, x => redobleAV(x, cp, .3 + (c - 22) * .3, .7 + (c - 22) * .3));
    if (c === 23) put(t0, x => platoRevesAV(x, cp, 1));
    if (i === 0 || c === 0) put(t0, x => platoAV(x, c === 0 || c === 8 ? 1.1 : .7));
    /* el bajo: el de surf en corcheas (RBASS) o el de la B */
    for (let j = 0; j < 8; j++) { const t = t0 + j * e8, n = P ? 40 + (j % 2 ? 12 : 0) : bs != null ? bs + [0, 0, 7, 0, 12, 7, 5, 7][j] - 12 : RBASS[j] + up + (i === 2 ? -2 : i === 3 ? -4 : 0); put(t, x => bajoAV(n, x, e8 * .85, .8)); }
    /* cuerdas: los acordes, largos; en el tutti, también la melodía a la octava baja; metales a contratiempo; timbales en el uno */
    put(t0, x => cuerdasMN([ch[0] - 12, ...ch], x, cp, P ? .7 : tutti ? .9 : .6, { atk: .08, rel: .3, v0: c > 0 ? .6 : 0 }));
    if (tutti) { put(t0, x => timbalRR(x, .7, 40 + up)); for (const j of [3, 7]) put(t0 + j * e8, x => metalesAV(ch.map(n => n + 12), x, e8 * .9, .9, { sfz: true })); }
    if (s === 'B' && c === 16) put(t0, x => { cuerdasMN([33, 45], x, cp * 4, .8, { atk: .5, rel: .5, f: 900 }); });
    if (P) put(t0, x => { for (let k = 0; k < 4; k++) surf(RAMIRO_B_AV.sube[(c - 20) * 2 + Math.floor(k / 2)], x + k * q, q * .95, .7, true); });
    /* la melodía: el riff (o la B) en la guitarra surf; en el tutti, doblada por las cuerdas y una trompeta */
    if (!P) { const R = s === 'B' ? RAMIRO_B_AV.riff : RRIFF; for (const [st, n, d] of R) { if (Math.floor(st / 8) !== i) continue; const t = t0 + (st % 8) * e8, dur = d * e8, nn = n + up; if (callaMel(t)) continue;
      put(t, x => { surf(nn, x, dur, .75, d > 1); if (tutti) { cuerdasMN([nn, nn - 12], x, dur * .95, .7, { atk: .03, rel: .15, f: 3200 }); chaTrompetaCV(nn, x, dur * .9, .5, { dest: hum() }); } }); } } }
  /* los acentos en los golpes (en su negra; según el tipo) */
  X.golpes.forEach((t, i) => { const c = Math.floor((t - a0) / cp + 1e-6), s = sec(c), i4 = ((c % 4) + 4) % 4, up = s === 'A3' ? 2 : 0, ch = (s === 'B' ? RAMIRO_B_AV.ch[i4] : RCH[i4]).map(n => n + up); put(t, x => acentoGolpeAV(x, X.golpesK[i], ch, .75)); });
  /* la Carmen gris: el trémolo grave y el golpe de la regadera */
  put(X.carmen, x => tremoloAV([45, 51, 57], x, X.chof - X.carmen, .9, { atk: .4, rel: .1, f: 1400 })); put(X.chof, x => { metalesAV([57, 60, 64], x, .3, 1.2, { sfz: true }); bomboAV(x, 1); });
}
/* «AIRE CALIENTE» remasterizado (la segunda mitad de la A: La♭ · Sol° · Fam · Sol7, y la fanfarria del baño, la B, en do mayor): metales en lugar de la
   trompeta de 8 bits, el Hammond sucio en los acordes disminuidos, la tuba, la batería grande, el motor del Gran Secador que sube y su «fsss» */
function aireCalienteAV(E, X) { const A = X.aire, J = AIRE_AV, hum = () => busAV('humedo');
  const I = { mel: (n, at, d, v) => { chaTrompetaCV(n, at, d, .8 * v, { dest: hum() }); metalesAV([n - 12], at, d, .5 * v); }, mel2: (n, at, d, v) => chaTrompetaCV(n, at, d, .6 * v, { dest: hum(), onda: 'pulse' }),
    bajo: (n, at, d, v) => { chaBombardinoCV(n - 12, at, d, .9 * v, hum()); bajoAV(n, at, d, .4 * v); }, ac: (ns, at, d, v, ac) => hammondAV(ns.map(n => n + 12), at, d, (ac ? .8 : .6) * v, { reg: '888600000', sucio: .5, perc: true }),
    bat: { k: (at, v) => bomboAV(at, v), s: (at, v) => cajaAV(at, .8 * v), h: (at, v) => charlesAV(at, .7 * v), p: (at, v) => tamb(at, .8 * v) },
    extra: (t, s, cp, parte, Ac, so, put) => { if (s === 0 && cp === 0) put(t, at => { const m = planoSV(65, at, J.q * 64, .018, 'sawtooth'); m.frequency.setValueAtTime(65, at); m.frequency.exponentialRampToValueAtTime(130, at + J.q * 64); platoAV(at, 1.1, 2.6); });
      if (s === 0 && cp === 4) put(t, at => { platoAV(at, 1.2, 2.8); cuerdasMN([48, 52, 55, 60, 64, 67], at, J.q * 32, .9, { atk: .1, rel: .4 }); }); if (s === 12 && cp === 6) put(t, at => noiseHit(at, J.q * 4, { type: 'bandpass', f: 1100, f2: 500, q: .5, vol: .06, atk: .05 })); } };
  /* mientras habla el Barón («¡Funciono!»… «¡Hoy sí!»), la A sin melodía (el Hammond, la tuba, la batería y el motor): la fanfarria entera llega con el vuelo */
  const calla = (t, k) => (k === 'mel' || k === 'mel2') && t > AVPLZ.funciono - .15 && t < AVPLZ.hoysiE;
  cancionAV(E, J, A.a0, A.a0, X.haz2[0], I, { forma: [[0, 'A', 4, 4], [4, 'B', 0, 4]], capa: 'aire', calla }); E.push([r2AV(X.haz2[0]), at => capaAV('aire', () => { metalesAV([50, 55, 59, 65], at, .5, 1, { sfz: true }); timbalRR(at, .8, 43); })]); }
/* «PASODOBLE DEL CAÑO»: en el recuerdo, como sonaba en el juego (pulso del 25 %, triángulo y pandereta, por el bus sepia); y cuando la Copia abre la llave,
   REMASTERIZADO: la vuelta entera es la intro (la tuba y el redoble que crece), y con la fuente a tope, la A con trompetas a dos voces, acordeón, tuba, cuerdas,
   bombo, caja, pandereta y castañuelas, y un «¡olé!» de acorde al final */
function pasodobleAV(E, X) { const A = X.paso, J = PASO_AV, a0 = A.a0, cp = A.compas, hum = () => busAV('humedo'), sep = () => busAV('sepia');
  /* el recuerdo: del compás −8 (≈ cuando entra) hasta que sale la cinta */
  const Is = { mel: (n, at, d, v) => porAV(sep(), () => { lead(n, at, d, .55 * v, 'pulse'); lead(n, at, d, .25 * v, 'triangle'); }), bajo: (n, at, d, v) => porAV(sep(), () => tri(n - 12, at, d, .8 * v)),
    ac: (ns, at, d, v) => porAV(sep(), () => { for (const n of ns) lead(n + 12, at, Math.min(d, .2), .14 * v, 'pulse'); }), bat: { k: (at, v) => porAV(sep(), () => nkick(at, .7 * v)), s: (at, v) => porAV(sep(), () => nsnare(at, .5 * v)), p: (at, v) => porAV(sep(), () => tamb(at, .6 * v)) } };
  cancionAV(E, J, a0, X.recuerdo[0], X.cintaSale, Is, { forma: [[-8, 'A', 0, 6]], v: .8, capa: 'recuerdo' });
  /* la llave: la intro (la tuba en el pedal de re, el redoble que crece, el plato al revés) */
  const pP = (t, f) => E.push([r2AV(t), x => capaAV('paso', () => f(x))]);
  for (let k = 0; k < 8; k++) pP(A.intro + k * J.q * 4, at => { chaBombardinoCV(k % 2 ? 45 : 38, at, J.q * 3.4, .8 + .05 * k, hum()); if (k % 2 === 0) timbalRR(at, .5 + .06 * k, 38); });
  pP(A.intro, at => redobleAV(at, 2 * cp, .1, 1)); pP(a0 - cp, at => platoRevesAV(at, cp, 1.1));
  const I = { mel: (n, at, d, v, s) => { chaTrompetaCV(n, at, d, .85 * v, { dest: hum() }); chaTrompetaCV(n - (n % 12 === 7 || n % 12 === 2 ? 4 : 3), at, d, .45 * v, { dest: hum(), onda: 'pulse' }); cuerdasMN([n, n - 12], at, d * .95, .5 * v, { atk: .03, rel: .2, f: 3200 }); },
    bajo: (n, at, d, v) => { chaBombardinoCV(n - 12, at, d, 1 * v, hum()); }, ac: (ns, at, d, v) => acordeonAV(ns, at, Math.min(d, .3), .9 * v),
    bat: { k: (at, v) => bomboAV(at, .9 * v), s: (at, v) => cajaAV(at, .7 * v), h: (at, v) => { charlesAV(at, .5 * v); }, p: (at, v) => { tamb(at, .9 * v); noiseHit(at + .03, .02, { type: 'bandpass', f: 3400, q: 3, vol: .02 * v, dest: AU.bM }); } },
    extra: (t, s, cp_, parte, Ac, so, put) => { if (s === 0 && cp_ === 0) put(t, at => { platoAV(at, .85, 3); timbalRR(at, .75, 43); cuerdasMN([43, 55, 58, 62, 67], at, J.q * 16, 1, { atk: .02, rel: .3 }); }); if (s === 0 && cp_ === 4) put(t, at => platoAV(at, .9, 2.4)); } };
  const calla = (t, k) => (k === 'mel' || k === 'mel2') && (t > AVPLZ.comolosabia - .15 && t < AVPLZ.comolosabiaE || t > AVPLZ.sabiael - .15 && t < AVPLZ.sabiaelE);
  cancionAV(E, J, a0, a0, X.ole, I, { forma: [[0, 'A', 0, 8]], capa: 'paso', calla });
  pP(X.ole, at => { metalesAV([55, 62, 67, 70, 74], at, 1.8, 1.3, {}); chaTrompetaCV(79, at, 1.8, .9, { dest: hum() }); chaBombardinoCV(31, at, 1.8, 1, hum()); bomboAV(at, 1.2); platoAV(at, 1.2, 3.2); timbalRR(at, 1, 43); acordeonAV([55, 58, 62], at, 1.6, 1); }); }
/* EL CAMIÓN · la carretera de Rejilla. El motor (por trozos), la carretera y el aire · Ramiro cae en la caja · EL RAMIRO GRIS (el compás −2 de LA PELEA GORDA) ·
   LA PELEA GORDA, primera parte: A (la guitarra larga, el ostinato que sube) · A' (+ golpes de Hammond sucio y metales en 3+3+2, timbales) · la pausa de «¡Deja
   de copiarme!» y el cuec gris · B (el riff de Ramiro sobre el ostinato, doblado; medio tono arriba a la mitad) · LA VOLADORA y el charco · la coda · las cajas,
   Fermín, los que salen, la chistera · Rosa: «Llegas tarde.» «Llego.» (su tema, al piano) · LA LETRA PEQUEÑA: SE PARA LA MÚSICA (corte seco; queda la
   carretera) · la cabina · el freno de mano y el derrape · SILENCIO (se cala el motor; el río debajo del puente) · las tarjetas · el ala: la calma con Rosa */
function musCamAV(E, at) { const X = SON_AV.AVCAM, C = AVCAM, put = (t, f) => E.push([r2AV(t), f]);
  motorAV(E, X.motor[0], X.motor[1], [[X.motor[0], 80], [X.patada, 84], [C.puerta, 78], [C.cabina, 82], [X.freno, 84], [X.derrape[0] + .6, 64], [X.derrape[1], 40]], .72);
  at(X.aterriza - .35, x => sonSaltoChapaDN(x + .35, 1)); at(r2AV(X.aparece - .1), x => papelVientoAV(x, 2.2, .8));
  laPeleaGordaAV(E, X); peleaSonAV(E, X, { v: .7 });
  at(X.cuecGris, x => cuecSecoAV(x, .85, { p: 1.08 })); at(X.chof, x => { sonChofDN(x, 1.2, 9); splash(x + .05, 1); sonCharcoCamionDN(x + .1, .4); });
  X.cajas.forEach((t, k) => at(t, x => sonCajaDN(x, .9, true))); at(X.fermin, x => { quack(x, .4, 700); for (let k = 0; k < 8; k++) mbox(k % 2 ? 73 : 72, x + .3 + k * .1, .3); });
  X.salen.forEach((t, k) => at(t, x => { sonCajaDN(x, .7, true); cloth(x + .1, .3, .4); })); at(X.chistera, x => { const s = planoSV(311, x, .7, .01, 'sawtooth'); s.frequency.setValueAtTime(311, x); s.frequency.exponentialRampToValueAtTime(155, x + .7); noiseHit(x, .3, { type: 'bandpass', f: 500, q: 1, vol: .03 }); });
  at(X.rosa, x => { sonCajaDN(x, .6, true); cloth(x + .3, .4, .5); });
  /* después de la pelea: el ostinato, bajito y filtrado, mientras abren las cajas; las dos notas de Fermín; y con Rosa, su tema al piano (dos compases) hasta la letra */
  { const g0 = X.gorda, q = g0.q, t1 = X.gorda.fin; for (let t = t1, k = 0; t < X.letra - .05; t += q / 2, k++) { const n = GORDA_AV.bajo[k % 8], tt = t, w = .45 * (1 - .5 * clamp((tt - t1) / 10)); put(tt, x => porAV(busAV('lejos'), () => bajoAV(n, x, q * .4, w))); }
    rosaPianoAV(E, C.llegastarde - .2, X.letra, { v: .55, vel: .95, cuerdas: .5, compases: 2 }); }
  /* LA LETRA PEQUEÑA: se para la música, en seco (lo que suena se corta; nada nuevo empieza hasta el ala). Solo la carretera, el motor y el aire */
  at(X.letra, x => tone(1200, x, .05, .004, 'sine'));
  at(X.freno, x => sonFrenoManoDN(x, 1)); at(X.derrape[0], x => sonDerrapeDN(x, X.derrape[1] - X.derrape[0], 1)); at(X.gira[0], x => trompoAV(x, X.gira[1] - X.gira[0], 1)); at(X.parada, x => sonParadaCamionDN(x, 1));
  at(X.cala, x => { for (let k = 0; k < 3; k++) { thump(x + k * .22, .18 - .04 * k, 70); noiseHit(x + k * .22, .08, { type: 'lowpass', f: 500, vol: .06, brown: true }); } });
  X.tarjetas.forEach((t, k) => at(t, x => tarjetaAV(x, .9 - .2 * k)));
  /* el ala: la calma con Rosa. Su tema al piano de balada, despacio, con cuerdas; se queda en el do (la dominante) y resuelve a fa después de «Pero estoy.» */
  rosaPianoAV(E, X.rosaTema[0], C.END - .95, { v: .5, vel: 1, cuerdas: .7, final: r2AV(C.END - .95) }); }
/* «LA PELEA GORDA», primera parte (la rejilla de SON_AV.AVCAM.gorda: ♩ = 168, semicorcheas) */
function laPeleaGordaAV(E, X) { const G = X.gorda, a0 = G.a0, q = G.q, s16 = q / 4, cp = G.compas, J = GORDA_AV, put = (t, f) => E.push([r2AV(t), x => capaAV('gorda', () => f(x))]), hum = () => busAV('humedo');
  const sec = c => c < 0 ? 'intro' : c < 4 ? 'A' : c < 8 ? 'A2' : c < 10 ? 'pausa' : c < 14 ? 'B' : c < 18 ? 'B2' : c < 20 ? 'coda' : null;
  for (let c = -2; c < 20; c++) { const t0 = a0 + c * cp, s = sec(c), up = s === 'B2' ? 1 : 0, b4 = ((c % 4) + 4) % 4;
    if (s === 'pausa') { if (c === 8) put(t0, x => { for (const n of [52, 59, 64]) metalesAV([n, n + 12], x, .4, .8, { sfz: true }); bomboAV(x, 1.1); platoAV(x, .7, 1.4); timbalRR(x, .8, 40); });
      for (let j = 0; j < 4; j++) put(t0 + j * q, x => { timbalRR(x, .25, 40); }); if (c === 9) put(t0 + 2 * q, x => { for (let k = 0; k < 8; k++) cajaAV(x + k * s16, .3 + .08 * k); platoRevesAV(x, 2 * q, .8); }); continue; }
    if (s === 'coda') { if (c === 18) put(t0, x => { spyChord(x + 2 * q, .6, 2.4); }); for (let j = 0; j < 4; j++) put(t0 + j * q, x => tomAV(50 - j * 3 - (c - 18) * 6, x, .7)); if (c === 19) put(t0, x => cuerdasMN([40, 52, 55, 59, 63], x, cp * 1.5, .6, { atk: .3, rel: 1.2, f: 1500 })); continue; }
    /* el ostinato (bajo en corcheas que sube por cromatismos: mi mi sol mi la mi si♭ si) */
    for (let j = 0; j < 8; j++) { const n = J.bajo[j] + up + (b4 === 3 && j >= 4 ? 2 : 0), t = t0 + j * q / 2; put(t, x => { bajoAV(n, x, q * .42, .85); if (s !== 'intro') bajoAV(n + 12, x, q * .3, .3); }); }
    if (s === 'intro') { put(t0, x => { pad([52, 55, 59, 63, 66], x, cp, 1.3, 'sawtooth'); if (c === -2) { metalesAV([40, 52], x, .4, 1, { sfz: true }); timbalRR(x, .8, 40); } });
      if (c === -1) for (let j = 0; j < 8; j++) put(t0 + 2 * q + j * s16, x => tomAV(52 - j, x, .5 + .05 * j)); continue; }
    /* batería: bombo en 0, 6, 8 (y 14 en los impares); caja en 4 y 12; charles en semicorcheas; plato cada cuatro compases */
    for (let st = 0; st < 16; st++) { const t = t0 + st * s16; if (st === 0 || st === 6 || st === 8 || (c % 2 && st === 14)) put(t, x => bomboAV(x, 1.05)); if (st === 4 || st === 12) put(t, x => cajaAV(x, 1));
      put(t, x => charlesAV(x, st % 4 === 0 ? .8 : st % 2 ? .3 : .5)); }
    if (c % 4 === 0) put(t0, x => platoAV(x, 1, 2.4));
    /* los golpes 3+3+2 (mi · si · mi): en la A', Hammond sucio y metales; en la B, solo el Hammond */
    if (s !== 'A') for (const st of [0, 3, 6]) put(t0 + st * s16, x => { hammondAV([52 + up, 59 + up, 64 + up], x, q * 1.4 / 4 * 1.5, .9, { reg: '888800000', sucio: .8 }); if (s === 'A2') metalesAV([52 + up, 59 + up, 64 + up], x, q * .35, .8, { sfz: true }); });
    if (s === 'A2' && (b4 === 0 || b4 === 2)) put(t0, x => timbalRR(x, .8, [40, 43, 45, 46][c % 4]));
    /* la melodía: en la A, LA GUITARRA SOLISTA en notas largas que bajan (las semicorcheas de JEFE_M.mel); en la A', doblada por las cuerdas · en la B, el riff de Ramiro (surf, y doblado a la octava en pulso) */
    if (s === 'A' || s === 'A2') { for (const [p0, n, d] of J.mel) { if (Math.floor(p0 / 16) !== c) continue; const t = t0 + (p0 % 16) * s16, dur = d * s16; put(t, x => { guitarraAV(n, x, dur * .96, .9, { desde: p0 % 32 === 0 ? -2 : 0, vib: 30 }); if (s === 'A2') cuerdasMN([n - 12, n - 24], x, dur * .95, .8, { atk: .1, rel: .3 }); }); } }
    else for (const [st, n, d] of RRIFF) { if (Math.floor(st / 8) !== b4) continue; const t = t0 + (st % 8) * q / 2, dur = d * q / 2, nn = n + up; put(t, x => { surf(nn, x, dur, .85, d > 1); lead(nn + 12, x, dur * .9, .3, 'pulse'); if (s === 'B2') guitarraAV(nn - 12, x, dur * .95, .45, { drive: 5 }); }); }
    if (s === 'B2' && c === 14) put(t0, x => { platoAV(x, 1.2, 2.6); });
    /* en la B', el coro (las voces de la casa, «aa») sostiene los acordes del riff, medio tono arriba */
    if (s === 'B2') put(t0, x => coroGospelAV(RCH[b4].map(n => n + 12 + up), x, cp * .98, .55, { voc: 'aa', atk: .12, rel: .25 })); }
  X.golpes.forEach((t, i) => { if (t === X.patada) return; const c = Math.floor((t - a0) / cp + 1e-6), up = sec(c) === 'B2' ? 1 : 0; put(t, x => acentoGolpeAV(x, X.golpesK[i], [52 + up, 55 + up, 59 + up], .7)); });
  /* el remate: cada trozo que pierde el gris, un pizzicato que baja */
  (X.trozos || []).forEach((t, i) => put(t, x => pizzMN(76 - 2 * i, x, .5, .25)));
  put(X.patada, x => { metalesAV([52, 59, 64, 67, 71], x, .5, 1.05, { sfz: true }); bomboAV(x, 1.1); platoAV(x, .9, 2.8); timbalRR(x, .85, 40); bajoAV(40, x, .6, .9); }); }
/* ===================================================================== EL ACTO II ===================================================================== */
/* ---------- instrumentos y efectos ---------- */
/* las palmas (tres manos, un pelo desfasadas) y el cajón flamenco (grave: el centro de la tapa · agudo: el canto, con su bordón) */
function palmasAV(at, v = 1) { const d = busAV('humedo'); for (const [dt, f] of [[0, 1300], [.006, 1900], [.013, 2700]]) noiseHit(at + dt, .05, { type: 'bandpass', f, q: 1.4, vol: .05 * v, dest: d }); }
function cajonFlamencoAV(at, v = 1, grave = 1) { const d = busAV('humedo'); if (grave) { tone(95, at, .22, .22 * v, 'sine', 62, d, .002); noiseHit(at, .05, { type: 'lowpass', f: 600, vol: .1 * v, dest: d }); return; }
  noiseHit(at, .09, { type: 'bandpass', f: 2300, q: .9, vol: .1 * v, dest: d }); noiseHit(at + .004, .12, { type: 'highpass', f: 4000, vol: .03 * v, dest: d }); tone(240, at, .05, .05 * v, 'triangle', 180, d); }
/* un violín (dos sierras con vibrato que llega tarde y el roce del arco): por defecto, por el bus 'roto' (la cinta que tiembla) */
function violinAV(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.1, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain(), dd = dest || busAV('roto'), pk = .016 * v;
  lp.type = 'lowpass'; lp.frequency.value = 3400; lp.Q.value = .8; vib.frequency.value = 5.4; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(16, at + Math.min(.5, d)); vib.connect(vg);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + Math.min(.18, d * .4)); g.gain.setValueAtTime(pk * .9, at + d); g.gain.linearRampToValueAtTime(0, at + d + .18); lp.connect(g); g.connect(dd);
  for (const dt of [-6, 5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; vg.connect(o.detune); o.connect(lp); o.start(at); o.stop(at + d + .25); } vib.start(at); vib.stop(at + d + .25);
  ruidoMN(at, d, { type: 'bandpass', f: Math.min(6000, f * 3), q: 1.5, vol: .002 * v, atk: .05, rel: .1, dest: dd }); }
/* LA VOZ EN ALMAGRE: megaVozMT a la vez por los altavoces de feria (lejos, un pelo tarde, con su eco), la radio de Lola y el teléfono de A.L.M.A. */
function vozAlmagreAV(at, b, v = 1) { porAV(busAV('vozFeria'), () => megaVozMT(at + .08, b, .72 * v), 'bV'); porAV(busAV('vozRadio'), () => megaVozMT(at, b, .46 * v), 'bV'); porAV(busAV('vozTel'), () => megaVozMT(at + .02, b, .4 * v), 'bV'); }
function dingAlmagreAV(at, v = 1) { porAV(busAV('vozFeria'), () => dingMN(at + .08, .85 * v), 'bS'); porAV(busAV('vozRadio'), () => dingMN(at, .6 * v), 'bS'); porAV(busAV('vozTel'), () => dingMN(at + .02, .55 * v), 'bS'); }
/* EL DRON DEL MIEDO (dur): cuerdas graves en semitono y tritono (la · si♭ · mi · si♭), dos senos agudos que se baten (el cristal) y un aliento grave. o.sube (0…1: crece) */
function dronAV(at, dur, v = 1, o = {}) { const ac = AU.ac, sube = o.sube ?? 0, z = at + dur, g = ac.createGain();
  cuerdasMN([45, 46, 52, 58], at, dur, .55 * v * (1 + .5 * sube), { atk: Math.min(3, dur * .3), rel: 1.4, f: 900 + 900 * sube });
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.003 * v, at + Math.min(4, dur * .4)); g.gain.linearRampToValueAtTime(.003 * v * (1 + 2 * sube), Math.max(at + .1, z - .5)); g.gain.linearRampToValueAtTime(0, z); g.connect(busAV('mojado'));
  for (const f of [1864, 1871.5]) { const os = ac.createOscillator(); os.frequency.value = f; os.connect(g); os.start(at); os.stop(z + .05); }
  ruidoMN(at, dur, { type: 'bandpass', f: 140, q: 1.5, vol: .02 * v, atk: dur * .3, rel: 1, brown: true, dest: busAV('humedo') }); }
/* el golpe sordo de cada nombre («...no consta»): el golpe grave, el aire que empuja y un sello lejos */
function golpeSordoAV(at, v = 1) { thump(at, .75 * v, 52); noiseHit(at, .3, { type: 'lowpass', f: 320, vol: .12 * v, brown: true }); tone(82, at, .9, .07 * v, 'sine', 55); porAV(lejosAV(900), () => pamMN(at + .03, .45 * v), 'bS'); }
/* el Gran Escáner que sube a potencia máxima (dur): sus 60 Hz con armónicos que se abren y el pitido que sube, lejos */
function escanerSubeAV(at, dur, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), z = at + dur; lp.type = 'lowpass'; lp.frequency.setValueAtTime(200, at); lp.frequency.exponentialRampToValueAtTime(1800, z);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.025 * v, z - .1); g.gain.linearRampToValueAtTime(0, z + .05); lp.connect(g); g.connect(lejosAV(2400));
  for (const [f, w] of [[60, 'sawtooth'], [120, 'square'], [180.5, 'sawtooth']]) { const o = ac.createOscillator(); o.type = w; o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * 1.06, z); o.connect(lp); o.start(at); o.stop(z + .1); }
  const w = planoSV(800, at, dur, .004 * v, 'sine'); w.frequency.setValueAtTime(800, at); w.frequency.exponentialRampToValueAtTime(3200, z); }
/* EL ECO DE CADA VILLANO (un acorde o un motivo de su tema, de lejos y con sala): beige · baron · tempano · grifo · botones · octavo · incendio · conde · tiempo · trizas · duplex · abrio */
function ecoVillanoAV(at, id, v = 1) { const M = busAV('mojado'), Cat = () => busAV('catedral');
  switch (id) {
    case 'beige': hammondAV([48, 51, 55, 60], at, 1.8, .7 * v, { reg: '808400000', lento: true, dest: Cat() }); break;
    case 'baron': whoosh(at, 1.0, .5 * v, 300, 1200); [[0, 55], [.3, 58], [.6, 62], [.9, 60]].forEach(([d, n]) => metalesAV([n], at + d, .32, .5 * v, { dest: M })); break;
    case 'tempano': [[0, 84], [.2, 88], [.4, 91], [.6, 96]].forEach(([d, n]) => mbox(n, at + d, .45 * v)); ruidoMN(at, 1.6, { type: 'bandpass', f: 2400, f2: 3400, q: 3, vol: .012 * v, atk: .4, rel: .8, dest: M }); break;
    case 'grifo': hammondAV([50, 53, 57], at, 1.8, .55 * v, { reg: '806000000', lento: true, dest: Cat() }); porAV(M, () => tri(38, at, 1.6, .6 * v)); gotaP(at + .5, .7 * v); gotaP(at + 1.1, .5 * v); break;
    case 'botones': [60, 64, 67, 71, 74].forEach((n, i) => vibes(n + 12, at + i * .04, 1.2, .35 * v)); timbreBotonesAV(at + .5, .5 * v); break;
    case 'octavo': for (const [d, n] of [[0, 45], [.35, 44], [.7, 38]]) tone(NT(n), at + d, .6, .045 * v, 'sawtooth', NT(n) * .97, M); noiseHit(at + 1.0, .8, { type: 'highpass', f: 3200, f2: 1400, vol: .02 * v, atk: .05, dest: M }); break;
    case 'incendio': ruidoMN(at, 1.6, { type: 'lowpass', f: 300, f2: 1400, brown: true, vol: .05 * v, atk: .5, rel: .6, dest: M }); guitarraAV(57, at, 1.2, .5 * v, { drive: 9, dest: M }); guitarraAV(64, at, 1.2, .4 * v, { drive: 9, dest: M }); break;
    case 'conde': [[0, 64], [.22, 63], [.44, 64], [.66, 67], [.88, 71]].forEach(([d, n]) => porAV(M, () => copaSndCB(n + 12, at + d, .6 * v))); noiseHit(at + 1.2, .4, { type: 'highpass', f: 2600, f2: 4200, vol: .03 * v, atk: .02 }); break;
    case 'tiempo': for (let k = 0; k < 6; k++) tone(k % 2 ? 2400 : 1800, at + k * .22 * (1 + k * .15), .03, .02 * v, 'square'); porAV(M, () => campanaTP(62, at + 1.5, .35 * v)); break;
    case 'trizas': ruidoMN(at, 1.2, { type: 'bandpass', f: 600, f2: 300, q: 1.2, vol: .05 * v, atk: .05, rel: .4 }); for (let k = 0; k < 14; k++) noiseHit(at + k * .07, .03, { type: 'bandpass', f: 1800 + 1500 * hsh(k, 461), q: 2, vol: .03 * v });
      porAV(M, () => { for (const n of [50, 56, 62]) lead(n, at, 1.2, .2 * v, 'square'); }); break;
    case 'duplex': chucJ(at, .7 * v); chucJ(at + .5, .6 * v); porAV(M, () => { claveRR(62, at + .02, .4, .6 * v); claveRR(65, at + .25, .4, .5 * v); claveRR(69, at + .5, .5, .5 * v); }); break;
    case 'abrio': gotaP(at + .3, .9 * v); hammondAV([38, 50, 53], at + .3, 2.2, .45 * v, { reg: '800400000', lento: true, dest: Cat() }); break;
  } }
/* la radio de Lola: el chisporroteo · las clavijas: un relé · Lola arranca el micro (el cable, el golpe) · el acople que chilla */
function estaticaAV(at, v = 1, k = 0) { const h = hsh(k, 463); noiseHit(at, .04 + .1 * h, { type: 'bandpass', f: 1200 + 3200 * hsh(k, 465), q: 1, vol: .03 * v, dest: busAV('radio') }); for (let j = 0; j < 4; j++) noiseHit(at + j * .02, .008, { type: 'highpass', f: 5000, vol: .02 * v }); }
function releAV(at, v = 1, k = 0) { noiseHit(at, .01, { type: 'bandpass', f: 3000 + 400 * (k % 3), q: 3, vol: .05 * v }); tone(900 + 60 * k, at, .03, .008 * v, 'square'); thump(at, .05 * v, 300); }
function microArrancaAV(at, v = 1) { whoosh(at, .25, .4 * v, 600, 2600); thump(at + .2, .3 * v, 120); noiseHit(at + .2, .06, { type: 'bandpass', f: 900, q: 1.3, vol: .08 * v }); for (let k = 0; k < 4; k++) noiseHit(at + .26 + k * .03, .02, { type: 'highpass', f: 3000, vol: .03 * v }); }
function acopleAV(at, dur = .9, v = 1) { const s = planoSV(2600, at, dur, .012 * v, 'sine'); s.frequency.setValueAtTime(2550, at); s.frequency.linearRampToValueAtTime(3150, at + dur); noiseHit(at + dur, .02, { type: 'bandpass', f: 2500, q: 3, vol: .03 * v }); }
/* un espejo levantado (bar: el cristal grande y sus botellas · barberia · polvera · cucharas · retrovisor) y un reflejo del barrido */
function espejoAV(at, tipo, v = 1) { if (tipo === 'bar') { thump(at, .25 * v, 110); for (let k = 0; k < 7; k++) tone(2200 + 900 * hsh(k, 467), at + .05 + k * .06, .25, .006 * v, 'sine'); noiseHit(at, .2, { type: 'bandpass', f: 3500, q: 1, vol: .02 * v }); }
  else if (tipo === 'barberia') { creak(at, .4 * v); tone(3100, at + .2, .6, .008 * v, 'sine'); tone(4650, at + .2, .4, .004 * v, 'sine'); }
  else if (tipo === 'polvera') { noiseHit(at, .012, { type: 'highpass', f: 4000, vol: .06 * v }); tone(2600, at, .03, .01 * v, 'square'); noiseHit(at + .05, .3, { type: 'highpass', f: 2500, vol: .01 * v, atk: .05 }); }
  else if (tipo === 'cucharas') { for (let k = 0; k < 6; k++) tone(3300 + 700 * hsh(k, 469), at + k * .07, .3, .008 * v, 'sine', 3290 + 700 * hsh(k, 469)); }
  else { thump(at, .2 * v, 160); noiseHit(at, .05, { type: 'bandpass', f: 1200, q: 1.2, vol: .05 * v }); tone(1800, at + .03, .4, .006 * v, 'sine'); } }
function brilloAV(at, v = 1, k = 0) { campanillaAV(96 + (k % 3) * 2, at, .4 * v); noiseHit(at, .2, { type: 'highpass', f: 7000, vol: .01 * v, atk: .05 }); }
/* corta en seco todo lo que suena por los buses de una capa (lo que ya sonaba, incluida su sala) */
function corteCapaAV(E, capa, t) { E.push([r2AV(t), x => { const C = MUS_AV.cache; if (C.id !== AU.buses) return; for (const [k, nd] of Object.entries(C.nodos)) if (k.endsWith('|' + capa) && nd.en && nd.en.gain) { nd.en.gain.setValueAtTime(nd.en.gain.value, x); nd.en.gain.linearRampToValueAtTime(0, x + .025); } }]); }
/* ---------- los temas ---------- */
/* «Vals a doble cara» (Madame Dúplex): archivos-agua/src/72_musica.js:597 (JEFE_TEMAS.duplex, la A, re menor), aquí a ♩ = 80 */
const DUPLEX_VALS_AV = temaTxtAV({ bpm: 80, div: 4, bar: 12, partes: { A: { ac: 'Dm Dm Gm Gm A7 A7 Dm Dm', bajo: '0-----------', acP: '....x...x...', bat: { k: 'x...........' },
  mel: 'a5:8 f5:2 e5 | d5:8 a4:4 | bb5:8 g5:2 f5 | e5:8 d5:4 | c#5:4 e5 a5 | g5:6 f5:2 e5:4 | f5:4 a5 d6 | d6:12' } } });
/* «CHICLE» (Lola, a tope, con bajos): el gancho de medialuna (HOOK, PCH) a 132, con bombo, palmas, bajo eléctrico, metales y la caja de música encima */
function chicleAV(E, X) { const Cn = X.cancion, q = Cn.q, e8 = q / 2, put = (t, f) => E.push([r2AV(t), x => capaAV('lola', () => f(x))]), H = CHICLE_AV, PCH = [[43, [59, 62, 67]], [38, [57, 62, 66]], [40, [59, 64, 67]], [36, [60, 64, 67]]];
  for (let bar = 0; bar < 4; bar++) { const t0 = Cn.a0 + bar * 4 * q, [r, ch] = PCH[bar];
    for (let k = 0; k < 8; k++) { const t = t0 + k * e8; put(t, x => { bajoAV(r + (k % 2 ? 12 : 0), x, e8 * .85, .9); charlesAV(x, k % 2 ? .7 : .4); }); if (k % 2 === 0) put(t, x => bomboAV(x, 1)); if (k === 2 || k === 6) put(t, x => { cajaAV(x, .7); palmasAV(x, 1); }); }
    put(t0, x => { metalesAV(ch.map(n => n + 12), x, q * .9, .7, { sfz: true }); if (bar === 0) platoAV(x, 1, 2.2); }); put(t0 + 2 * q, x => metalesAV(ch.map(n => n + 12), x, q * .9, .6, { sfz: true }));
    for (const [st, n, d] of H.mel) { if (Math.floor(st / 8) !== bar % 2) continue; const t = t0 + (st % 8) * e8; put(t, x => { lead(n + 12, x, d * e8 * .95, .6, 'pulse12'); lead(n + 24, x, d * e8 * .9, .22, 'pulse'); mbox(n + 24, x, .3); }); } }
  put(Cn.fin, x => { metalesAV([55, 59, 62, 67], x, 1.2, 1, {}); bomboAV(x, 1.1); platoAV(x, 1, 2.6); bajoAV(43, x, 1.2, 1); }); }
/* LA MARCHA DE A.L.M.A. (agua-pasada/src/65_musica.js:26: MA_B, MA_CH, MA_MEL; re mayor, 120) QUE CRECE: caja y glockenspiel · + bajo y bombo · + metales y
   trompeta · + cuerdas, timbales y el coro, la melodía doblada; y SE CORTA EN SECO en X.marcha.corte (corteCapaAV) */
function marchaALMAAV(E, X) { const M = X.marcha, q = M.q, e8 = q / 2, cp = M.compas, hum = () => busAV('humedo'), put = (t, f) => { if (t < M.corte - .005) E.push([r2AV(t), x => capaAV('marcha', () => f(x))]); };
  for (let bar = 0; ; bar++) { const t0 = M.a0 + bar * cp; if (t0 >= M.corte) break; const i = bar % 4, bs = MA_B[i], ch = MA_CH[i], L = bar < 2 ? 0 : bar < 4 ? 1 : bar < 6 ? 2 : 3;
    for (let k = 0; k < 8; k++) { const t = t0 + k * e8; put(t, x => cajaAV(x, (k % 2 ? .3 : .55) * (L ? 1 : .7))); if (L >= 1 && k % 4 === 0) put(t, x => bomboAV(x, .9)); if (L >= 1 && k % 2 === 0) put(t, x => bajoAV(bs + (k === 4 ? 7 : 0), x, e8 * 1.8, .7)); }
    if (L >= 2) { put(t0, x => metalesAV(ch.map(n => n - 12), x, q * 1.6, .8)); put(t0 + 2 * q, x => metalesAV(ch.map(n => n - 12), x, q * 1.2, .65)); }
    if (L >= 3) { put(t0, x => { cuerdasMN([ch[0] - 24, ...ch.map(n => n - 12), ...ch], x, cp, .8, { atk: .1, rel: .4 }); timbalRR(x, .7, bs); coroGospelAV(ch, x, cp * .98, .5, { voc: 'aa', atk: .2, rel: .3 }); }); if (i === 0) put(t0, x => platoAV(x, .9, 2.4)); }
    if (bar === 5) put(t0, x => platoRevesAV(x, cp, .8));
    if (i < 2) for (const [d, n, l] of MA_MEL) { const bi = Math.floor(d / 8); if (bi !== i) continue; const t = t0 + (d % 8) * e8, dur = l * e8;
      put(t, x => { mbox(n + 12, x, .5); if (L >= 2) chaTrompetaCV(n, x, dur * .92, .8, { dest: hum() }); if (L >= 3) { chaTrompetaCV(n + 12, x, dur * .9, .45, { dest: hum() }); cuerdasMN([n, n - 12], x, dur * .95, .55, { atk: .03, rel: .15 }); } }); }
    else if (L >= 1) [0, 2, 4, 6].forEach((d, j) => put(t0 + d * e8, x => { const n = [ch[0], ch[1], ch[2], ch[0] + 12][j]; mbox(n + 12, x, .4); if (L >= 2) chaTrompetaCV(n, x, e8 * 1.8, .6, { dest: hum() }); })); }
  corteCapaAV(E, 'marcha', M.corte); }
/* «VALS A DOBLE CARA» en menor, lento y casi roto (la confesión de Dúplex): el violín por la cinta que tiembla, el clavecín al que le faltan notas, el
   contrabajo con arco y el chuc-chuc cojo; se queda en un acorde en «...Lo siento.» */
function valsRotoAV(E, X) { const V = X.vals, J = DUPLEX_VALS_AV, rot = () => busAV('roto');
  const I = { mel: (n, at, d, v) => violinAV(n, at, d * 1.05, .95 * v), ac: (ns, at, d, v) => ns.forEach((n, k) => { if (hsh(at * 3.1 + k, 471) < .3) return; porAV(rot(), () => claveRR(n + 12, at + k * .02, Math.min(d, .4), .45 * v)); }),
    bajo: (n, at, d, v) => porAV(rot(), () => cuerdasMN([n - 12], at, d, .7 * v, { atk: .15, rel: .3, f: 700 })), bat: { k: (at, v) => thump(at, .05 * v, 90) } };
  cancionAV(E, J, V.a0, V.a0, V.fin, I, { forma: [[0, 'A', 0, 8], [8, 'A', 0, 6]], capa: 'vals', v: .9 });
  X.chucs.forEach((t, k) => E.push([r2AV(t), x => capaAV('vals', () => chucJ(x, .35 + .1 * hsh(k, 473)))]));
  E.push([r2AV(V.fin - .4), x => capaAV('vals', () => { cuerdasMN([38, 50, 53, 57], x, 3.4, .55, { atk: .4, rel: 2 }); violinAV(74, x, 3, .6); })]); }
/* «FÓSFORO» REMASTERIZADO (Piloto; vive-y-deja-arder/src/65_musica.js:49–72, ♩ = 96, la cadencia andaluza): la guitarra (rasgueo de rumba), el bajo, el
   crepitar a compás y el motivo que se apaga; el segundo pase gana capas nuevas: las palmas, el cajón, las cuerdas, el requinto (una tercera por debajo de la
   melodía), la voz y el coro «oo», que abre a «aa» en «Te traigo yo»; al saltar al farol, la cadencia a la MAYOR y el motivo de Piloto en caja de música, y
   «Fósforo» en caja, despacio */
function fosforoAV(E, X) { const F = FOSFORO_AV, Z = X.fosforo, q = Z.q, cp = Z.compas, a0 = Z.a0, cap = f => x => capaAV('fosforo', () => f(x)), put = (t, f) => { if (t < Z.fin - .02) E.push([r2AV(t), cap(f)]); }, putF = (t, f) => E.push([r2AV(t), cap(f)]);
  putF(Z.intro, x => cuerdasMN([45, 57], x, cp + .5, .45, { atk: 1.5, rel: .5, f: 900 }));
  for (let s = 0; s < 16; s++) { const h = hsh(s, 4.4); if (h > .5) putF(Z.intro + s * q / 4, x => chasquidoSonAV(x, .4 + .6 * h, s)); }
  for (let c = 0; ; c++) { const t0 = a0 + c * cp; if (t0 >= Z.fin - .05) break; const i = c % 4, ch = F.ch[i], bs = F.bajo[i], cyc = c % 8, pase = c < 8 ? 1 : 2, L = c < 8 ? 0 : c < 9 ? 1 : c < 10 ? 2 : c < 11 ? 3 : 4, gv = pase === 1 ? .38 : .6;
    put(t0, x => bajoAV(bs, x, q * 1.7, .55)); put(t0 + 2 * q, x => bajoAV(bs, x, q * .9, .45)); put(t0 + 3 * q, x => bajoAV(bs + 7, x, q * .9, .4));
    put(t0, x => rasgueoAV(ch, x, .9 * gv, 5, 1)); put(t0 + q * 1.5, x => rasgueoAV(ch, x, .55 * gv, 1, -1, .18)); put(t0 + q * 2, x => rasgueoAV(ch, x, .7 * gv, 1, 1, .22));
    put(t0 + q * 3, x => rasgueoAV(ch, x, .8 * gv, 3, 1, .26)); put(t0 + q * 3.5, x => rasgueoAV(ch, x, .5 * gv, 1, -1, .18));
    for (let s = 0; s < 16; s++) { const h = hsh(c * 16 + s, 4.4); if (h > .55) put(t0 + s * q / 4, x => chasquidoSonAV(x, .4 + .6 * h, c * 16 + s)); }
    if (L >= 1) for (const d of [.5, 1.5, 2.5, 3.5]) put(t0 + d * q, x => palmasAV(x, d === 3.5 ? .9 : .65));
    if (L >= 2) for (const [d, g] of [[0, 1], [1.5, 0], [2, 1], [3, 0], [3.5, 0]]) put(t0 + d * q, x => cajonFlamencoAV(x, g ? .9 : .6, g));
    if (L >= 3) put(t0, x => cuerdasMN([ch[0] - 12, ...ch], x, cp, .55, { atk: .4, rel: .4, v0: .4 }));
    if (L >= 4 && c <= 13) put(t0, x => coroGospelAV(ch, x, cp * .98, .4, { voc: c === 13 ? 'aa' : 'oo', atk: .5, rel: .5 }));
    if (cyc === 0) { for (const [s, n, d] of F.motivo) put(t0 + s * q, x => { tone(NT(n), x, d * q * 1.4, .05, 'sawtooth', NT(n) * .97, AU.bM); tone(NT(n + 12), x, d * q, .022, 'triangle', null, AU.bM); });
      put(t0 + q * 3.3, x => noiseHit(x, q * 1.6, { type: 'highpass', f: 3200, f2: 1400, vol: .025, atk: .05, dest: AU.bM })); }
    for (const [s, n, d] of F.mel) { if (Math.floor(s / 4) !== cyc) continue; const t = t0 + (s % 4) * q, dd = d * q;
      put(t, x => { cuerdaAV(n, x, Math.max(.35, dd * 1.3), 1.3); if (L >= 4) cuerdaAV(n - (n % 12 === 4 || n % 12 === 9 ? 3 : 4), x, Math.max(.3, dd * 1.2), .55); if (L >= 3) cantaMN(n, x, dd * .95, .35); }); } }
  putF(Z.fin, x => { rasgueoAV([57, 64, 69, 73, 76], x, .8, 5, 1, .6); cuerdasMN([45, 57, 61, 64, 69], x, 3.2, .6, { atk: .05, rel: 1.6 }); bajoAV(45, x, 1.6, .55); });
  F.piloto.forEach(([d, n]) => putF(Z.fin + .3 + d, x => mbox(n + 12, x, .7))); putF(Z.fin + .3 + 1.4, x => { campanillaAV(88, x, .6); pad([57, 61, 64], x, 3.2, .5); });
  /* «Fósforo» en caja de música (♩ ≈ 69), los compases 1 y 2 de la melodía, hasta la puerta */
  const [c0, c1] = X.caja, qb = q / .72, tb = c0 + 2.6; for (let k = 0; k < 2; k++) { const t0 = tb + k * 4 * qb; if (t0 >= c1 - .3) break; const i = (k + 1) % 4, ch = F.ch[i];
    putF(t0, x => tri(F.bajo[i], x, qb * 1.8, .55)); for (let j = 1; j < 4; j++) putF(t0 + j * qb, x => mbox(ch[j], x, .22));
    for (const [s, n, d] of F.mel) { if (Math.floor(s / 4) !== k + 1) continue; const t = t0 + (s % 4) * qb; if (t < c1 - .2) putF(t, x => mbox(n, x, .7)); } } }
/* ---------- las escenas ---------- */
/* LA BÓVEDA · dentro de Don Caudal: el eco de la bóveda, el murmullo apretado, el contador de Beige, el mus, las agujas, las gotas y, muy bajo, el tema de Rosa al piano */
function musBovAV(E, at) { const X = SON_AV.AVBOV;
  for (let t = X.murmullo[0], k = 0; t < X.murmullo[1] - .5; t += 4, k++) { const d = Math.min(4.3, X.murmullo[1] - t), kk = k, b1 = t + 4 >= X.murmullo[1] - .5; at(t, a => sonMurmulloBecasDN(a, d, .5, 80 + kk, kk === 0, b1)); }
  X.cuenta.forEach(t => at(t, a => { noiseHit(a, .012, { type: 'bandpass', f: 3300, q: 4, vol: .05 }); tone(1500, a, .02, .01, 'square'); noiseHit(a + .03, .02, { type: 'bandpass', f: 2200, q: 3, vol: .02 }); }));
  X.cartas.forEach((t, k) => at(t, a => { noiseHit(a, .03, { type: 'bandpass', f: 1700 + 300 * k, q: 1.5, vol: .04 }); thump(a, .05, 240); }));
  for (let t = X.agujas[0] + .2, k = 0; t < X.agujas[1]; k++) { const tt = t; at(tt, a => { noiseHit(a, .008, { type: 'bandpass', f: 4200, q: 6, vol: .02 }); tone(3100, a, .01, .003, 'triangle'); }); t += k % 2 ? .19 : .29; }
  X.gotas.forEach((t, k) => at(t, a => gotaP(a, .5 - .15 * hsh(k, 475)))); X.chorrea.forEach((t, k) => at(t, a => gotaSV(a, .28 - .03 * k)));
  rosaPianoAV(E, X.rosa[0], X.rosa[1], { v: .6, vel: .85 }); rosaPianoAV(E, X.rosa2[0], X.fin - 1.3, { v: .62, vel: .9, cuerdas: .4, final: r2AV(X.fin - 1.3) }); }
/* BUENOS DÍAS, ALMAGRE · la voz, por primera vez en Almagre */
function musVozAV(E, at) { const X = SON_AV.AVVOZ, V = AVVOZ;
  at(X.sintonia, a => porAV(busAV('radio'), () => sintoniaNC(a, .55))); X.estatica.forEach((t, k) => at(t, a => estaticaAV(a, .9 + .1 * k, k)));
  X.reles.forEach((t, k) => at(t, a => releAV(a, .9, k))); X.telefono.forEach(t => at(t, a => timbreTelefonoAV(a, .75)));
  at(X.ding, a => dingAlmagreAV(a, 1));
  /* el miedo: el dron, que se corta en el silencio de «no existirá» y vuelve bajo los villanos */
  E.push([r2AV(X.dron[0] + .4), x => capaAV('dron', () => dronAV(x, X.silencio[0] - X.dron[0] - .4, .9, { sube: .6 }))]);
  E.push([r2AV(V.miran - .4), x => capaAV('dron', () => dronAV(x, X.micro - V.miran + .2, .7, { sube: .3 }))]);
  X.nombres.forEach(t => at(t, a => golpeSordoAV(a, 1))); at(X.escaner, a => escanerSubeAV(a, V.previsionE - X.escaner + .3, 1));
  at(r2AV(X.silencio[0]), a => { thump(a, .4, 45); });
  X.catres.forEach((t, k) => at(t, a => creak(a, .45 - .08 * k)));
  /* la confesión de la Junta, sobre el órgano bajo (el suyo: do menor · la♭ · si♭ · sol, solo con la flauta de 8' y el pedal) */
  X.organo.forEach((t, k) => E.push([r2AV(t), x => capaAV('organo2', () => { const ch = ORGANO_AV[k % 4]; hammondAV(ch.map(n => n - 12), x, 2.45, .7, { reg: '008000000', lento: true, dest: busAV('catedral') }); hammondAV([ch[0] - 24], x, 2.45, .5, { reg: '800000000', lento: true, dest: busAV('catedral') }); })]));
  X.ecos.forEach(([t, id]) => at(t, a => ecoVillanoAV(a, id, .9)));
  at(X.micro, a => microArrancaAV(a, 1)); at(X.acople, a => acopleAV(a, .8, .9));
  chicleAV(E, X);
  X.ahoga.forEach((t, k) => at(t, a => { for (let j = 0; j < 3; j++) porAV(busAV('vozFeria'), () => megaVozMT(a + j * .07, { f: 260 + 140 * hsh(k * 3 + j, 477), vol: .04 * (1 - k * .17), dur: .06 }, 1.2), 'bV'); }));
  at(X.aplausos[0], a => sonAplausoCV(a, X.aplausos[1] - X.aplausos[0] + .6, .9, { sube: .5, baja: .9 })); }
/* EL EXPEDIENTE · el dron de tensión; LA VOZ clavada en el centro y los hilos que acaban en ella; el eco de cada villano en su palabra; y «Doy fe.»: silencio */
function musExpAV(E, at) { const X = SON_AV.AVEXP, V = AVEXP;
  E.push([r2AV(X.dron[0]), x => capaAV('dron', () => dronAV(x, V.nocaso - X.dron[0], .8, { sube: .5 }))]); E.push([r2AV(V.nocaso - .2), x => capaAV('dron', () => dronAV(x, X.dron[1] - V.nocaso + .2, .9, { sube: 1 }))]);
  at(X.baja, a => { creak(a, .5); creak(a + .6, .4); thump(a + 1.4, .3, 110); });
  at(X.clava, a => { thump(a, .4, 160); noiseHit(a, .02, { type: 'highpass', f: 3500, vol: .05 }); tone(NT(40), a, 2.4, .02, 'sine'); });
  X.hilos.forEach((t, k) => at(t, a => cuerdaAV(76 + [7, -5, 4, -3, 2, -2, 1, 0][k], a, 1.2, .9)));
  X.ecos.forEach(([t, id]) => at(t, a => ecoVillanoAV(a, id, .8))); }
/* EL ESPEJO · la plaza a mediodía: la marcha de A.L.M.A. crece mientras salen los espejos (la esperanza); la Copia se atasca; los grises siguen andando: SE CORTA;
   Dúplex da la vuelta y confiesa, con su vals roto; el plan: «Entonces se rompe», el triángulo del fuego (tres notas del motivo de Piloto) y miran al horno */
function musEspAV(E, at) { const X = SON_AV.AVESP, S = AVESP;
  motivoTP(E, 'tetera', X.tetera, .45);
  at(X.pasos[0], a => sonPasosMuchosDN(a, X.corte - X.pasos[0], .35, false, 9)); at(X.corte, a => sonPasosMuchosDN(a, X.pasos[1] - X.corte + .5, .8, false, 11));
  marchaALMAAV(E, X); X.espejos.forEach((t, k) => at(t, a => espejoAV(a, X.espejosTipo[k], 1)));
  at(X.haz[0], a => sonHazDN(a, X.haz[1] - X.haz[0], .8)); X.brillos.forEach((t, k) => at(t, a => brilloAV(a, 1, k)));
  X.cuecs.forEach((t, k) => at(t, a => cuecDN(a, .6, { p: 1 + .03 * k }))); at(r2AV(X.atasco + .3), a => atascoJ(a, .5));
  at(S.vuelta, a => { chucJ(a, .6); paperFlip(a + .4, .5); }); valsRotoAV(E, X);
  at(X.vuelve, a => tacSV(a, .5, 0, .2)); at(X.serompe, a => { spyChord(a, .5, 2.0); timbalRR(a, .6, 40); });
  X.triangulo.forEach((t, k) => at(t, a => { cuerdaAV([81, 80, 74][k], a, 1.6, .8); campanillaAV([93, 92, 86][k], a, .25); }));
  at(X.trueno, a => porAV(lejosAV(700), () => truenoJ(a, .5), 'bS'));
  for (let k = 0; k < 14; k++) { const h = hsh(k, 479); if (h > .3) at(r2AV(X.horno + k * .17), a => chasquidoSonAV(a, .5 + .5 * h, k)); } at(r2AV(X.horno + 1.2), a => cuerdaAV(69, a, 1.4, .7)); }
/* PILOTO · la cocina a oscuras: «Fósforo» entero; el salto al farol; la tapa de cristal; el frío de la Copia en la puerta; y «...Yo voy.» en silencio (solo el farol) */
function musPilAV(E, at) { const X = SON_AV.AVPIL, P = AVPIL;
  fosforoAV(E, X);
  at(X.tapa, a => { tone(3200, a, .5, .01, 'sine', 3195); tone(4800, a, .3, .005, 'sine'); noiseHit(a, .02, { type: 'highpass', f: 4000, vol: .04 }); thump(a, .06, 300); });
  at(X.frio[0], a => pedalCopiaMN(a, X.frio[1] - X.frio[0], .14));
  for (let t = X.caja[0] + 1, k = 0; t < P.END - .3; k++) { const h = hsh(k, 481); if (h > .35) { const tt = t; at(tt, a => chasquidoSonAV(a, .35 + .4 * h, k + 500)); } t += .12 + .2 * hsh(k, 483); } }
/* ===================================================================== FILMEVENTS ===================================================================== */
/* LOS GANCHOS (para los módulos de música que se cargan detrás, como 67_musica3.js): eventos [['nombre', fn(E, at)]…] · init [fn()] (al final de
   filmAudioInitAV) · lechos [fn(t, n, lugar)] (al final de filmBedsAV) */
const GANCHOS_AV = { eventos: [], init: [], lechos: [] };
function filmEventsAV() { const E = [], at = (t, f) => E.push([r2AV(t), f]);
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('música · ' + nombre, e); } };
  parte('voces', vocesAV); parte('AVPRO', musProAV); parte('AVTTL', musTtlAV); parte('AVMAN', musManAV); parte('AVEST', musEstAV); parte('AVPLZ', musPlzAV); parte('AVCAM', musCamAV);
  parte('AVBOV', musBovAV); parte('AVVOZ', musVozAV); parte('AVEXP', musExpAV); parte('AVESP', musEspAV); parte('AVPIL', musPilAV);
  for (const [n, f] of GANCHOS_AV.eventos) parte(n, f);
  return E; }
/* ===================================================================== LOS LECHOS, DÓNDE ESTAMOS Y EL AGACHE ===================================================================== */
function filmAudioInitAV() { AU.vol = 3.8; const ac = AU.ac, M = MUS_AV; M.cache = { id: null, nodos: {} };
  /* EL AGACHE: AU.mus (toda la música) pasa por MUS_AV.duck; el envío a la reverberación del motor se rehace detrás */
  const agache = (bus, rv) => { const g = ac.createGain(); g.gain.value = 1; try { bus.disconnect(); } catch (e) { } bus.connect(g); g.connect(AU.master); const s = ac.createGain(); s.gain.value = rv; g.connect(s); s.connect(AU.rev); return g; };
  M.duck = agache(AU.mus, .25); M.duckS = agache(AU.sfx, .18); M.duckA = agache(AU.amb, .3); const duck = M.duck; AU.voz.gain.value = VOZ_AV;
  /* LA SALA LARGA (4,2 s, oscura al final): para el piano, el coro, la batería grande y el órgano. Entra por MUS_AV.salaIn y sale por el agache */
  const len = Math.floor(ac.sampleRate * 4.2), ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < len; i++) { const u = i / len, w = Math.random() * 2 - 1; l += (w - l) * (.85 - .7 * u); d[i] = l * Math.pow(1 - u, 2.2) * (i < 900 ? i / 900 : 1) * (1 + .3 * Math.exp(-i / 2400)); } }
  const cv = ac.createConvolver(), pre = ac.createDelay(.1), sin = ac.createGain(), sal = ac.createGain(); cv.buffer = ir; pre.delayTime.value = .028; sin.gain.value = 1; sal.gain.value = .3; sin.connect(pre); pre.connect(cv); cv.connect(sal); sal.connect(duck); M.salaIn = sin;
  /* los lechos */
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('cinta', AU.white, 'bandpass', 5200, .4); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7);
  auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('aguaAlta', AU.white, 'bandpass', 3400, .8); auBed('carretera', AU.brown, 'bandpass', 380, .6); auBed('aire', AU.white, 'bandpass', 1500, .4);
  auBed('chorro', AU.white, 'bandpass', 2300, .6); auBed('cae', AU.brown, 'bandpass', 900, .7); auBed('mar', AU.brown, 'bandpass', 420, .7); auBed('rio', AU.white, 'bandpass', 1100, .6);
  auBed('lluSorda', AU.brown, 'lowpass', 330, .5); auBed('lluPlast', AU.brown, 'bandpass', 620, .7); auBed('lluMedia', AU.white, 'bandpass', 1900, .5); auBed('lluClara', AU.white, 'highpass', 5200, .4); auBed('sepia', AU.white, 'bandpass', 3000, .5);
  const tonal = (nombre, parciales, f, tipo = 'lowpass', qq = .7) => { const g = ac.createGain(), fl = ac.createBiquadFilter(); g.gain.value = 0; fl.type = tipo; fl.frequency.value = f; fl.Q.value = qq; fl.connect(g); g.connect(AU.amb);
    for (const [fr, k, w] of parciales) { const o = ac.createOscillator(), og = ac.createGain(); o.type = w || 'sine'; o.frequency.value = fr; og.gain.value = k; o.connect(og); og.connect(fl); o.start(0); } AU.bedL[nombre] = { g, fl }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('horno', [[85, 1, 'sawtooth'], [170, .3]], 400, 'lowpass', 1.2); tonal('barraLuz', [[1180, .5], [2360, .3, 'square'], [1187, .4]], 2400, 'bandpass', 1.2);
  /* EL ECO DE BÚNKER (el archivo de la Planta −50): voz y efectos a dos retardos que se realimentan (como el de «Dr. No Consta») */
  const en = ac.createGain(), d1 = ac.createDelay(1), d2 = ac.createDelay(1), f1 = ac.createGain(), f2 = ac.createGain(), lpE = ac.createBiquadFilter(), se = ac.createGain();
  en.gain.value = 0; d1.delayTime.value = .13; d2.delayTime.value = .29; f1.gain.value = .42; f2.gain.value = .36; lpE.type = 'lowpass'; lpE.frequency.value = 2200; se.gain.value = .8;
  AU.voz.connect(en); AU.sfx.connect(en); en.connect(lpE); lpE.connect(d1); lpE.connect(d2); d1.connect(f1); f1.connect(d1); d2.connect(f2); f2.connect(d2); d1.connect(se); d2.connect(se); se.connect(AU.master); M.eco = en;
  for (const f of GANCHOS_AV.init) { try { f(); } catch (e) { console.warn('música · arranque', e); } } }
/* dónde estamos (decide los lechos, el eco, la alarma y el agache). LOS CORTES DE IMAGEN ENTRE SITIOS CAEN AQUÍ (SON_AV.lugares) */
function lugarAV(t) { for (const [b, n] of SON_AV.lugares) if (t < b) return n; return 'fin'; }
const AMB_AV = { room: { vestibulo: .012, junta: .008, bunker: .012, cien: .01, titulos: .003, barCalle: .003, cocina: .008, estudio: .008, hotel: .009, recuerdo: .004, boveda: .016, bovedaQuieta: .01, silencioExp: .006, cocinaNoche: .007 },
  hiss: { negro: .004, cien: .002, titulos: .002, recuerdo: .003 }, cinta: { negro: .006, recuerdo: .005 }, sepia: { recuerdo: .006 },
  calle: { calleRej: .006, barCalle: .006, molienda: .006, plazaM: .005, calleM: .006, plaza: .004, plazaAgua: .003, tejados: .003, plazaMed: .005 },
  viento: { estanque: .003, calleRej: .003, plaza: .004, muelle: .006, muelleAlarma: .007, tejados: .014, plazaAgua: .003, camion: .008, puente: .004 },
  carretera: { camion: .017 }, aire: { camion: .007, tejados: .006 }, gente: { molienda: .004, plazaM: .004, plaza: .005, plazaAgua: .006, boveda: .011, plazaMed: .004 },
  agua: { estanque: .012, plazaM: .012, plaza: .013, plazaAgua: .011, muelle: .006, ribera: .006, plazaMed: .011 }, aguaAlta: { estanque: .002, plazaM: .003, plaza: .004, plazaAgua: .006, plazaMed: .003 },
  chorro: { plazaAgua: .003 }, cae: { plazaAgua: .005 }, mar: { muelle: .016, muelleAlarma: .016 }, rio: { ribera: .009, puente: .006 },
  lluSorda: { vestibulo: .008, junta: .007, bunker: .002, cien: .009 }, lluPlast: { cien: .004, vestibulo: .003 }, lluMedia: { calleRej: .014 }, lluClara: { calleRej: .003 },
  zumbido: { vestibulo: .002, junta: .0015, bunker: .003, cien: .0018, boveda: .0028, bovedaQuieta: .0032, silencioExp: .002 }, horno: { cocina: .004, cocinaNoche: .006 }, barraLuz: {} };
const ECO_AV = { bunker: .34, vestibulo: .1, junta: .08, boveda: .3, bovedaQuieta: .24, silencioExp: .26 };
/* el agache de la música debajo de las voces (el resto, 1) y los sitios donde la música se calla del todo */
const AGACHE_AV = { def: .34, cocina: .38, molienda: .38, estudio: .42, recuerdo: .28, plaza: .28, plazaAgua: .2, camion: .3, cien: .4, bunker: .4, estanque: .34, boveda: .4, bovedaQuieta: .34, plazaMed: .3, cocinaNoche: .26 };
/* la voz (el bus del motor, con los timbres de los bocadillos) un poco por encima de lo de siempre; los efectos y el ambiente se apartan un poco cuando alguien habla */
const VOZ_AV = 1.45, AGACHE_SFX_AV = .5, AGACHE_AMB_AV = .6;
function filmBedsAV(t, n) { const P = lugarAV(t), L = SON_AV.lugares, tc = L.some(([x]) => Math.abs(t - x) < .7) ? .05 : .4;
  const kb = (SON_AV.mudos.find(([a, b, l]) => l && t >= a && t < b)) ? .35 : 1;
  bedSet('hiss', (AMB_AV.hiss[P] ?? .0012) * kb, n, tc); for (const k in AMB_AV) if (k !== 'hiss') bedSet(k, (AMB_AV[k][P] ?? 0) * kb, n, tc);
  if (MUS_AV.eco) MUS_AV.eco.gain.setTargetAtTime(ECO_AV[P] ?? 0, n, .1);
  /* la raya de luz en el horizonte y el mar que respira */
  const X = SON_AV.AVEST; if (t > X.raya && t < AVEST.END) bedSet('barraLuz', .0016 * clamp((t - X.raya) / 3), n, .3); if (P === 'muelle' || P === 'muelleAlarma') bedSet('mar', .016 * (.65 + .35 * Math.sin(t * .9)), n, .3);
  /* la alarma de Niebla: en el muelle, cerca; en la plaza, lejos (paso bajo, más sala) y más baja cuando habla alguien */
  const B = busObjAV('alarma'), cerca = P === 'muelleAlarma', ha = hablaAV(t + .1);
  B.lp.frequency.setTargetAtTime(cerca ? 12000 : 1500, n, tc); B.g.gain.setTargetAtTime((cerca ? .72 : .42) * (ha ? .32 : 1), n, .12); B.eco.gain.setTargetAtTime(cerca ? .15 : .5, n, tc);
  /* el agache: la música baja cuando alguien habla (un pelo antes: la voz se programa por delante); en la letra pequeña, nada hasta el ala */
  const MU = SON_AV.mudos.find(([a, b]) => t >= a && t < b), mudo = !!MU; if (MUS_AV.duck) MUS_AV.duck.gain.setTargetAtTime(mudo ? 0 : ha ? (AGACHE_AV[P] ?? AGACHE_AV.def) : 1, n, mudo ? .015 : ha ? .09 : .3);
  if (MUS_AV.duckS) { MUS_AV.duckS.gain.setTargetAtTime(ha ? AGACHE_SFX_AV : 1, n, ha ? .08 : .3); MUS_AV.duckA.gain.setTargetAtTime(ha ? AGACHE_AMB_AV : 1, n, ha ? .1 : .4); }
  for (const f of GANCHOS_AV.lechos) f(t, n, P); }
