/* =====================================================================
   OPERACIÓN TÓNER · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el duelo (dueloTN): pregunta y fotocopia. Mi menor, 4/4, ♩ = 100 (la negra, 0,6 s, es un «tac» de la Copia: TEMACOP_SV.q). El tema de
     espías de Ramiro (RRIFF, de «Licencia para graznar») por frases de un compás: los compases pares son suyos (guitarra surf con trémolo y
     un poco de swing, su bajo en corcheas, batería, acordes) y, en el impar siguiente, la Copia devuelve LA MISMA FRASE una octava abajo, en
     onda cuadrada (notaCopiaSV), todas las notas iguales y sin swing, con la copiadora (chucJ) de caja y un bajo que no camina: desfila.
     Debajo de los dos, siempre igual, el compás de la casa: la chapa en el uno y un golpe sordo en el tres, sobre un pedal en mi.
     Cada vez que a Ramiro le sale mal algo (o.cansa) su tema pierde instrumentos: 0 todo · 1 sin acordes ni pandereta · 2 sin batería ·
     3 la guitarra sola · 4 la guitarra sin trémolo ni muelle · 5 tres notas pellizcadas · 6 nada. El de la Copia no cambia nunca.
     En el tercer intercambio Ramiro lo da todo (o.todo: un compás con todo, y más); después ya no toca (o.sola) y la Copia, que no tiene
     nada nuevo que copiar, repite su última frase en todos los compases… hasta que se le levanta la esquina: ¡tic!, y la música SE CORTA
     EN SECO a media nota (o.corta), fuera de compás: es lo único que rompe el compás de la Copia en toda la película;
   · el cartel: los dos temas a la vez por primera vez (dueloTN con o.juntos);
   · «Yo me mojo»: el tema de Ramiro de verdad, pequeño, en caja de música, a la velocidad de un «tac», bajo la lluvia;
   · de las películas anteriores: el tema y el pulso de la Copia (temaCopiaSV), las cuatro notas de Blas (temaBlasSV), el vals de Dúplex por
     sus dos caras (valsDuplex, valsDuplexMenorSV), el tema de Rosa (temaRosaTP), el hilo musical y los sellos de Sinergia (hiloMusicalMN,
     sellosMN), la marcha del alcalde (marchaMO), el motivo de la Tetera (motivoTP);
   · foley nuevo: el ¡BOING! del golpe que rebota en plástico, el escáner («chuc» y barrido), el boli y la goma que resbalan sobre plástico,
     el ¡tic! de la esquina, la garrafa, el enchufe, mil cuatrocientas noventa y nueve voces que preguntan «¿por qué?», la megafonía
     atascada, el agujerito, el ¡CHOF!, la lluvia en el paraguas, un pato que se sacude.
   Las marcas son las de src/07_dialogos.js; los instantes exactos de cada sonido están en SON_TN (léela con guarda:
   `typeof SON_TN !== 'undefined'`). Todo lo que hace la Copia en el duelo cae en la rejilla de 0,6 s que empieza en SON_TN.rejilla
   (su compás no se rompe: el golpe devuelto llega exactamente un compás, 2,4 s, después del de Ramiro), menos lo que pasa después del ¡tic!.
   Volumen: de −14 a −16 LUFS por capítulo; A.L.M.A., la lluvia y el epílogo, más bajos (nunca por debajo de −20). AU.vol va a 3,8, como en
   «Solo para tus votos». Los golpes del duelo van escritos con margen (la película anterior salió con un pico real de +1,1 dBFS al codificar).
   Silencios del guion (callan también los lechos: lugarTN devuelve 'calla'): tras la patada al enchufe (de SON_TN.patada + 1 a «...Sigo siendo de cartón»: solo la flor, que sale),
   al entrar la Copia (de SON_TN.callaEntra a la guardia: 'tenso', casi nada), del ¡tic! de la esquina a «¿Lo has visto, querida?»,
   de SON_TN.calla («Ese no soy yo») a que llegan los becarios, y el corte final (del último «cuec» al cartel).
   ===================================================================== */
/* ---------- instrumentos del duelo ---------- */
const DUELO_TN = { q: .6, tr: -12, bajo: [40, 40, 38, 36], sw: .16 };   /* la negra · la fotocopia, una octava abajo · mi · mi · re · do (el bajo de Ramiro, sin caminar) · el swing de Ramiro (la Copia no tiene) */
/* un destino que se cierra en seco en `fin` (tiempo de audio): lo que suene por él se corta ahí. Sin `fin`, el bus tal cual */
function destCorteTN(fin, bus) { if (fin == null) return bus; const g = AU.ac.createGain(); g.gain.setValueAtTime(1, Math.max(0, fin - .01)); g.gain.linearRampToValueAtTime(0, fin); g.connect(bus); return g; }
/* el golpe de chapa de la Copia (chapaMN) que se puede cortar en seco en `fin` */
function chapaCortaTN(at, v = 1, fin = null) { if (fin == null || fin > at + 1.7) return chapaMN(at, v); if (fin <= at + .005) return; const d = destCorteTN(fin, AU.bS), f0 = 69.3;
  for (const [m, k, l] of [[1, 1, 1.5], [1.47, .5, 1.2], [2.09, .55, 1.0], [2.83, .3, .8], [3.91, .22, .6], [5.4, .12, .45], [7.7, .06, .3]]) tone(f0 * m, at, l, .07 * k * v, 'sine', f0 * m * .985, d);
  noiseHit(at, .06, { type: 'bandpass', f: 900, q: .8, vol: .14 * v, dest: d }); noiseHit(at, .5, { type: 'lowpass', f: 500, f2: 150, vol: .1 * v, brown: true, dest: d }); tone(60, at, .25, .15 * v, 'sine', 30, d); noiseHit(at, .08, { type: 'lowpass', f: 600, vol: .09 * v, brown: true, dest: d });
  for (const [dt, k] of [[.37, .4], [.74, .18]]) { tone(f0, at + dt, .9, .05 * k * v, 'sine', f0 * .985, d); tone(f0 * 2.09, at + dt, .6, .03 * k * v, 'sine', null, d); noiseHit(at + dt, .08, { type: 'bandpass', f: 600, q: 1, vol: .07 * k * v, dest: d }); } }
/* el pedal del duelo: el de la Copia (pedalSV), subido a mi para que quepa debajo del tema de Ramiro. rel: lo que tarda en irse (0,012: en seco) */
function pedalDueloTN(at, dur, v = 1, rel = .5) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), atk = Math.min(1.2, dur * .3), r = Math.min(rel, dur * .4); lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(150, at); lp.frequency.linearRampToValueAtTime(260, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.075 * v, at + atk); g.gain.setValueAtTime(.075 * v, at + dur - r); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(AU.bM);
  for (const f of [41.2, 41.47, 82.6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(at); o.stop(at + dur + .05); } }
/* ---------- la música del duelo ---------- */
/* El primer compás empieza en a; hay un compás cada 2,4 s. o.v · o.vR / o.vC (el volumen de cada uno) · o.c0 (compás por el que empieza: los pares son de
   Ramiro; los impares, de la Copia) · o.forma (qué frase del tema, de 0 a 3, le toca a cada pareja de compases) · o.cansa (lista de instantes: en cada
   uno Ramiro pierde instrumentos) · o.nivel (el nivel del que parte) · o.todo (lista de instantes: el compás de Ramiro que empieza ahí va con todo) ·
   o.sola (instante desde el que Ramiro ya no toca y la Copia repite su última frase en todos los compases) · o.juntos (los dos a la vez en todos los
   compases: el cartel) · o.corta (en b se corta EN SECO: el pedal, la chapa y la nota que esté sonando) · o.pedal (false: sin pedal) */
function dueloTN(E, a, b, o = {}) { const T = DUELO_TN, q = T.q, e8 = q / 2, bar = q * 4, v = o.v ?? 1, vR = v * (o.vR ?? 1), vC = v * (o.vC ?? 1), c0 = o.c0 ?? 0, F = o.forma || [0, 1, 2, 3], cansa = o.cansa || [], todo = o.todo || [], sola = o.sola ?? Infinity, corta = !!o.corta;
  const esTodo = t => todo.some(x => Math.abs(x - t) < .05), nivel = t => esTodo(t) ? 0 : (o.nivel ?? 0) + cansa.filter(x => x <= t + .01).length, frase = c => F[(Math.max(0, c) >> 1) % F.length];
  const notas = (i, L) => { const N = RRIFF.filter(([s]) => Math.floor(s / 8) === i); return L >= 6 ? [] : L === 5 ? N.slice(0, 3) : N; }, rec = (dur, at, fin) => fin == null ? dur : Math.max(.03, Math.min(dur, fin - at));
  if (o.pedal !== false) E.push([a - .15, at => pedalDueloTN(at, b - a + .15, .42 * vC, corta ? .012 : .5)]);
  let kS = -1;
  for (let k = 0; ; k++) { const t0 = a + k * bar; if (t0 >= b - .05) break; const c = k + c0, es = t0 >= sola - .01; if (es && kS < 0) kS = k;
    const deR = !es && (o.juntos || c % 2 === 0), deC = es || o.juntos || c % 2 === 1, i = es ? frase(kS + c0 - 1) : frase(c), conTodo = deR && esTodo(t0), L = nivel(t0), LC = es ? 0 : o.juntos ? L : nivel(t0 - bar);
    /* cerca del corte, cada sonido sabe en qué instante (de audio) se corta */
    const put = (d, fn) => { if (t0 + d < b - .01) E.push([t0 + d, at => fn(at, corta && b - t0 - d < 2 ? at + (b - t0 - d) : null)]); };
    /* el compás de la casa: la chapa en el uno y un golpe sordo en el tres. Siempre igual */
    put(0, (at, fin) => chapaCortaTN(at, .36 * vC, fin));
    put(q * 2, (at, fin) => { const d = destCorteTN(fin, AU.bS); tone(58, at, .25, .075 * vC, 'sine', 29, d); noiseHit(at, .08, { type: 'lowpass', f: 600, vol: .045 * vC, brown: true, dest: d }); noiseHit(at, .07, { type: 'bandpass', f: 520, q: 1, vol: .06 * vC, dest: d }); });
    if (deC) { const bs = T.bajo[i];                                                                                        /* LA COPIA: devuelve lo que recibió, nota por nota */
      for (const cc of [1, 3]) put(cc * q, at => chucJ(at, .55 * vC));                                                      /* la copiadora hace de caja: dos y cuatro */
      for (let cc = 0; cc < 4; cc++) put(cc * q, (at, fin) => tri(bs, at, rec(q * .5, at, fin), .55 * vC));                /* el bajo no camina: desfila */
      for (const [s, n] of notas(i, LC)) put((s % 8) * e8, (at, fin) => notaCopiaSV(n + T.tr, at, rec(e8 * .82, at, fin), vC)); }
    if (deR && L < 6) { const sh = [0, 0, -2, -4][i], w = vR * (conTodo ? 1.2 : 1), swing = p => p * e8 + (p % 2 ? T.sw * e8 : 0);   /* RAMIRO: lo que le quede */
      for (const [s, n, d] of notas(i, L)) { const p = s % 8, dur = d * e8;
        if (L <= 3) put(swing(p), at => { surf(n, at, dur, .9 * w, d > 1); if (conTodo) lead(n + 12, at, Math.min(dur, .4), .3 * w, 'pulse'); });
        else if (L === 4) put(swing(p), at => lead(n, at, Math.min(dur * .8, .34), .5 * w, 'pulse12'));
        else put(swing(p), at => pizzMN(n, at, .6 * w, .3)); }
      if (L <= 2) for (let j = 0; j < 8; j++) put(swing(j), at => tri(RBASS[j] + sh, at, e8 * .8, .9 * w));
      if (L <= 1) for (let j = 0; j < 8; j++) put(swing(j), at => { if (j % 4 === 0) nkick(at, .9 * w); if (j % 4 === 2) nsnare(at, .8 * w); nhat(at, (j % 2 ? .5 : .9) * w); if (L === 0 && j % 2) tamb(at, .6 * w); });
      else if (L === 2) for (let j = 0; j < 8; j += 2) put(j * e8, at => nhat(at, .5 * w));
      if (L === 0) put(0, at => { for (const n of RCH[i]) lead(n + 12, at, q * .5, .25 * w, 'pulse'); });
      if (conTodo) put(0, at => { noiseHit(at, .9, { type: 'highpass', f: 5200, vol: .06 * w, dest: AU.bM }); timbalRR(at, .7 * w, 40); }); } } }
/* ---------- foley ---------- */
/* un golpe del duelo: k = 0 el canto de ala (¡PAF!, seco), 1 la patada voladora (¡ZAS!), 2 la patada giratoria (¡¡ZAS!!, con todo el cuerpo).
   copia: el mismo golpe dado por una cartulina plastificada: el canto de plástico, el aire que aplasta… y llega */
function golpeDueloTN(at, v = 1, k = 0, copia = false) { const w = v * .8;
  noiseHit(at, .05 + .02 * k, { type: 'bandpass', f: 1900 - 250 * k, q: 1.2, vol: (.17 + .03 * k) * w }); tone(170 - 20 * k, at, .16 + .05 * k, (.1 + .02 * k) * w, 'square', 62);
  thump(at, (.32 + .12 * k) * w, 120 - 15 * k); if (k === 2) noiseHit(at + .01, .5, { type: 'lowpass', f: 800, f2: 140, vol: .12 * w, brown: true });
  if (copia) { noiseHit(at, .025, { type: 'bandpass', f: 3000, q: 1.4, vol: .18 * w }); tone(1180, at, .04, .05 * w, 'triangle', 860); noiseHit(at + .005, .09, { type: 'lowpass', f: 2400, vol: .16 * w }); nicSV(at + .09, .8 * w); }
  else noiseHit(at + .004, .03, { type: 'highpass', f: 3500, vol: .07 * w }); }
/* ¡BOING!: el golpe que rebota en el plástico. Grave y elástico: la funda entera tiembla (un vibrato enorme que se va apagando) y tabletea. k: cuánto dura (1 = 0,85 s) */
function boingSndTN(at, v = 1, k = 1) { const ac = AU.ac, d = .85 * k, g = ac.createGain(), lp = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 1100; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.15 * v, at + .01); g.gain.exponentialRampToValueAtTime(.0005, at + d); lp.connect(g); g.connect(AU.bS);
  l.type = 'sine'; l.frequency.setValueAtTime(13, at); l.frequency.linearRampToValueAtTime(8, at + d); lg.gain.setValueAtTime(420, at); lg.gain.exponentialRampToValueAtTime(30, at + d); l.connect(lg);
  for (const [f, a2, type] of [[92, 1, 'sine'], [184.6, .5, 'triangle'], [277, .14, 'sine']]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = type; os.frequency.setValueAtTime(f * 1.6, at); os.frequency.exponentialRampToValueAtTime(f, at + .06); os.frequency.exponentialRampToValueAtTime(f * 1.14, at + d);
    og.gain.value = a2; lg.connect(os.detune); os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .05); }
  l.start(at); l.stop(at + d + .05);
  noiseHit(at, .035, { type: 'bandpass', f: 2600, q: 2, vol: .09 * v }); for (let j = 0; j < 5; j++) noiseHit(at + .05 + j * .075 * k, .02, { type: 'bandpass', f: 3100 - j * 200, q: 6, vol: .05 * v * Math.pow(.7, j) }); }
/* el escáner de la Copia: el «chuc» de la copiadora (en at) y la barra de luz que la recorre durante dur, con el zumbido de la lámpara y un destello al acabar (en at + dur).
   o.baja (la barra baja de tono en vez de subir) · o.chuc (false: sin «chuc») · o.fin (false: sin destello) */
function escanerTN(at, v = 1, dur = .9, o = {}) { const f0 = o.baja ? 980 : 420, f1 = o.baja ? 420 : 980, n0 = o.baja ? 3200 : 1600, n1 = o.baja ? 1600 : 3200, d = Math.max(.2, dur - .04);
  if (o.chuc !== false) { chucJ(at, 1.5 * v); noiseHit(at, .03, { type: 'bandpass', f: 2200, q: 3, vol: .06 * v }); }
  const s = planoSV(f0, at + .04, d - .03, .022 * v, 'triangle'); s.frequency.setValueAtTime(f0, at + .04); s.frequency.exponentialRampToValueAtTime(f1, at + .04 + d);
  noiseHit(at + .04, d, { type: 'bandpass', f: n0, f2: n1, q: 3, vol: .045 * v, atk: d * .3 }); planoSV(100, at + .04, d - .03, .01 * v, 'sawtooth');
  if (o.fin !== false) { tone(2093, at + dur, .16, .03 * v, 'sine', 2637); noiseHit(at + dur, .02, { type: 'highpass', f: 6000, vol: .05 * v }); } }
/* «ñiiic»: la punta del boli sobre el plástico: se apoya, resbala (cada vez más agudo) y se escapa. Dura 1,05 s */
function nicBoliTN(at, v = 1) { const ac = AU.ac, d = .85, a0 = at + .08, o = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  noiseHit(at, .012, { type: 'bandpass', f: 2600, q: 4, vol: .07 * v }); tone(700, at, .03, .02 * v, 'triangle', 400);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(1500, a0); o.frequency.exponentialRampToValueAtTime(2700, a0 + d * .7); o.frequency.exponentialRampToValueAtTime(3400, a0 + d);
  l.type = 'sine'; l.frequency.value = 31; lg.gain.value = 60; l.connect(lg); lg.connect(o.detune);
  bp.type = 'bandpass'; bp.Q.value = 9; bp.frequency.setValueAtTime(2000, a0); bp.frequency.exponentialRampToValueAtTime(3600, a0 + d);
  g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(.05 * v, a0 + .06); g.gain.setValueAtTime(.05 * v, a0 + d * .75); g.gain.linearRampToValueAtTime(0, a0 + d); o.connect(bp); bp.connect(g); g.connect(AU.bS);
  o.start(a0); l.start(a0); o.stop(a0 + d + .05); l.stop(a0 + d + .05);
  noiseHit(a0, d, { type: 'bandpass', f: 3300, f2: 4600, q: 10, vol: .035 * v, atk: .05 });
  noiseHit(a0 + d + .02, .015, { type: 'highpass', f: 4500, vol: .05 * v }); tone(1900, a0 + d + .02, .04, .012 * v, 'triangle', 2600); }
/* ¡ÑIIIC!: la goma de borrar contra el plástico: un chirrido largo y agudo, a saltitos (pega y resbala), que sube al apretar. p: la altura (1; más bajo, más sordo) */
function nicGomaTN(at, dur = 1.4, v = 1, p = 1) { const ac = AU.ac, d = Math.max(.25, dur), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), pk = .045 * v;
  bp.type = 'bandpass'; bp.Q.value = 5; bp.frequency.setValueAtTime(2300 * p, at); bp.frequency.linearRampToValueAtTime(3100 * p, at + d * .6); bp.frequency.linearRampToValueAtTime(2700 * p, at + d);
  am.gain.value = .62; l.type = 'sawtooth'; l.frequency.setValueAtTime(52, at); l.frequency.linearRampToValueAtTime(34, at + d); lg.gain.value = .38; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .05); g.gain.setValueAtTime(pk, at + d - .08); g.gain.linearRampToValueAtTime(0, at + d); bp.connect(am); am.connect(g); g.connect(AU.bS);
  for (const [m, c] of [[1, 0], [1.503, 11], [2.01, -7]]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.detune.value = c; os.frequency.setValueAtTime(1180 * p * m, at); os.frequency.exponentialRampToValueAtTime(1720 * p * m, at + d * .55); os.frequency.exponentialRampToValueAtTime(1500 * p * m, at + d); os.connect(bp); os.start(at); os.stop(at + d + .05); }
  l.start(at); l.stop(at + d + .05); ruidoMN(at, d, { type: 'bandpass', f: 3800 * p, f2: 5200 * p, q: 6, vol: .028 * v, atk: .04, rel: .06 }); }
/* ¡tic!: la esquina de la funda, que se despega: un chasquido seco de celo y, detrás, el plástico que se queja mientras se levanta (0,25 s) */
function ticEsquinaTN(at, v = 1) { noiseHit(at, .009, { type: 'highpass', f: 5200, vol: .13 * v }); noiseHit(at, .016, { type: 'bandpass', f: 3400, q: 3, vol: .11 * v }); tone(3100, at, .022, .04 * v, 'triangle', 2100, AU.bS, .001); tone(420, at, .03, .035 * v, 'sine', 260, AU.bS, .001);
  noiseHit(at + .03, .22, { type: 'bandpass', f: 2800, f2: 4200, q: 9, vol: .035 * v, atk: .05 }); tone(1750, at + .04, .2, .018 * v, 'triangle', 2700, AU.bS, .04); }
/* la garrafa del dispensador: la arranca (plástico hueco), glu, glu, glu, glu… y, dt segundos después, la ola, que sale entera. El ¡CHOF! (aguaSV) va aparte */
function garrafaSndTN(at, v = 1, dt = .8) { thump(at, .4 * v, 150); tone(210, at, .22, .07 * v, 'triangle', 165); noiseHit(at, .05, { type: 'bandpass', f: 900, q: 1.5, vol: .1 * v });
  for (let k = 0; k < 4; k++) { const a0 = at + .14 + k * .15; tone(150 + 30 * (k % 2), a0, .1, .07 * v, 'sine', 330 + 40 * k); noiseHit(a0, .08, { type: 'lowpass', f: 700, vol: .05 * v, brown: true }); }
  const z = at + dt; noiseHit(z, .5, { type: 'bandpass', f: 500, f2: 2200, q: .8, vol: .14 * v, atk: .22 }); ruidoMN(z, .5, { type: 'lowpass', f: 300, f2: 900, vol: .1 * v, brown: true, atk: .3, rel: .05 }); tone(140, z, .45, .05 * v, 'sine', 260); }
/* la patada al enchufe de la plastificadora (parte de enchufeMN): la pata, la clavija y la chispa, y el motor que se viene abajo (1 s) con los rodillos chirriando cada vez más despacio */
function desenchufeTN(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(), d = 1.0;
  thump(at, .8 * v, 110); noiseHit(at, .05, { type: 'bandpass', f: 1500, q: 1, vol: .16 * v }); tone(170, at, .16, .1 * v, 'square', 62);
  noiseHit(at + .03, .03, { type: 'bandpass', f: 1700, q: 2.5, vol: .12 * v }); for (let k = 0; k < 4; k++) noiseHit(at + .05 + k * .04, .018, { type: 'highpass', f: 4500, vol: .13 * v * (1 - k * .2) }); tone(3200, at + .05, .07, .03 * v, 'square', 700);
  o.type = 'sawtooth'; o2.type = 'square'; for (const [x, m] of [[o, 1], [o2, 2.01]]) { x.frequency.setValueAtTime(96 * m, at + .04); x.frequency.exponentialRampToValueAtTime(18 * m, at + d); }
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, at); lp.frequency.exponentialRampToValueAtTime(120, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.085 * v, at + .06); g.gain.linearRampToValueAtTime(.04 * v, at + d * .6); g.gain.linearRampToValueAtTime(0, at + d); o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(AU.bS);
  for (const x of [o, o2]) { x.start(at + .04); x.stop(at + d + .05); }
  let t = .18; for (let k = 0; k < 3; k++) { tone(2050 - k * 300, at + t, .14 + k * .04, .02 * v * (1 - k * .2), 'sine', 2300 - k * 480, AU.bS, .03); t += .19 + k * .1; }
  ruidoMN(at + .1, .8, { type: 'highpass', f: 4200, vol: .03 * v, vol2: .002, atk: .05, rel: .4 }); noiseHit(at + d - .04, .03, { type: 'bandpass', f: 600, q: 2, vol: .06 * v }); thump(at + d - .04, .15 * v, 90); }
/* una voz bajita que pregunta «¿por qué?»: dos sílabas, y la segunda acaba hacia arriba */
function vozPreguntaTN(at, f, v = 1, type = 'square') { tone(f, at, .075, .018 * v, type, f * .97, AU.bS, .004); tone(f * 1.04, at + .1, .2, .022 * v, type, f * 1.5, AU.bS, .006); }
/* mil cuatrocientas noventa y nueve voces bajitas preguntando «¿por qué?»: primero una aquí y otra allí, luego todas; un rumor que crece debajo. Crece hasta casi el final y se apaga en el último 14 % */
function preguntasSndTN(at, dur, v = 1) { const env = u => Math.pow(clamp(u / .86), 1.6) * (1 - sm((u - .86) / .14)), W = ['square', 'triangle', 'pulse', 'square', 'pulse12'];
  ruidoMN(at, dur, { type: 'bandpass', f: 500, f2: 900, q: .7, vol: .004 * v, vol2: .05 * v, brown: true, atk: dur * .1, rel: dur * .14 });
  for (let k = 0, d = 0; d < dur - .25; k++) { const e = env(d / dur), f = 300 + hsh(k, 21) * 560; vozPreguntaTN(at + d, f, v * (.25 + .75 * e) * (.6 + .4 * hsh(k, 23)), W[k % 5]); d += (.35 + .5 * hsh(k, 25)) / (1.2 + 14 * e); } }
/* la megafonía, atascada: «por…», «por…», «por…» (las mismas tres letras, cada 0,4 s, y el salto de la cinta), un zumbido de red que crece, un acople que sube… y el clic que la corta en at + dur */
function atascoMegaTN(at, dur = 2.2, v = 1) { const paso = .4, n = Math.max(2, Math.floor((dur - .3) / paso)), f = 308;
  for (let k = 0; k < n; k++) { const a0 = at + k * paso, w = v * (1 - k * .06); for (let j = 0; j < 3; j++) planoSV(f * [.916, 1.084, .972][j] * (1 - k * .012), a0 + j * .071, .05, .03 * w, 'square', AU.bV); noiseHit(a0 + .24, .03, { type: 'bandpass', f: 1800, q: 4, vol: .035 * w }); }
  planoSV(100, at, dur, .012 * v, 'sawtooth'); planoSV(50.3, at, dur, .016 * v, 'square'); ruidoMN(at, dur, { type: 'bandpass', f: 1400, q: 3, vol: .006 * v, vol2: .03 * v, atk: .1, rel: .04 });
  const s = planoSV(1900, at + dur * .5, dur * .5 - .03, .007 * v, 'sine'); s.frequency.setValueAtTime(1900, at + dur * .5); s.frequency.exponentialRampToValueAtTime(2900, at + dur);
  noiseHit(at + dur, .02, { type: 'bandpass', f: 2800, q: 4, vol: .14 * v }); thump(at + dur, .15 * v, 170); }
/* un agujerito en el plástico: un «pop» mínimo y un silbido fino de aire, que se queda (2 s) */
function agujeroTN(at, v = 1) { noiseHit(at, .008, { type: 'bandpass', f: 1900, q: 2, vol: .16 * v }); tone(950, at, .035, .05 * v, 'sine', 320, AU.bS, .001);
  ruidoMN(at + .03, 1.9, { type: 'bandpass', f: 5600, f2: 6300, q: 22, vol: .05 * v, vol2: .012 * v, atk: .06, rel: 1.0 }); const s = planoSV(5650, at + .03, 1.2, .0035 * v, 'sine'); s.frequency.setValueAtTime(5650, at + .03); s.frequency.linearRampToValueAtTime(6200, at + 1.2);
  noiseHit(at + .03, .5, { type: 'highpass', f: 7000, vol: .012 * v, atk: .05 }); }
/* ¡CHOF!: el pisotón en el charco: el pie, el agua que sale hacia los lados y las gotas que vuelven a caer */
function chofTN(at, v = 1) { thump(at, .4 * v, 95); noiseHit(at, .24, { type: 'bandpass', f: 2200, f2: 900, q: .8, vol: .28 * v }); noiseHit(at, .07, { type: 'lowpass', f: 800, vol: .2 * v, brown: true }); tone(260, at, .1, .05 * v, 'sine', 130);
  for (let k = 0; k < 8; k++) noiseHit(at + .03 + k * .03, .1, { type: 'bandpass', f: 1300 + hsh(k, 31) * 2800, q: 2.5, vol: .08 * v * (1 - k * .09) });
  ruidoMN(at + .12, .9, { type: 'bandpass', f: 2600, f2: 1400, q: 2, vol: .04 * v, vol2: .004 * v, atk: .05, rel: .4 });
  for (let k = 0; k < 6; k++) { const d = .28 + k * .13 + hsh(k, 33) * .09, f = 1500 + hsh(k, 35) * 1500; tone(f, at + d, .05, .022 * v * (1 - k * .1), 'sine', f * .55); } }
/* gotas sobre un paraguas: de tres a cinco golpecitos huecos sobre la tela tensa (0,3 s) */
function lluviaGolpeTN(at, v = 1) { const n = 3 + Math.floor(hsh(at, 41) * 3); for (let k = 0; k < n; k++) { const a0 = at + k * .07 + hsh(k, at) * .05, f = 260 + hsh(k + 1, at) * 160;
    tone(f, a0, .045, .03 * v * (.5 + .5 * hsh(k, 43)), 'sine', f * .6, AU.bS, .002); noiseHit(a0, .018, { type: 'bandpass', f: 1500 + hsh(k, 45) * 900, q: 1.6, vol: .05 * v }); } }
/* un pato que se sacude: plumas y gabardina a un lado y a otro, cada vez más despacio, y las gotas que salen volando (0,9 s) */
function sacudeTN(at, v = 1) { const n = 13; for (let k = 0; k < n; k++) { const u = k / n, a0 = at + k * .055 * (1 + .5 * u), w = v * Math.sin(Math.PI * Math.min(1, u + .12)); noiseHit(a0, .05, { type: 'bandpass', f: k % 2 ? 1500 : 950, q: 1.1, vol: .11 * w + .001, atk: .012 }); tone(k % 2 ? 150 : 115, a0, .05, .035 * w + .001, 'sine', 80); }
  for (let k = 0; k < 9; k++) { const d = .08 + hsh(k, 51) * .75, f = 1800 + hsh(k, 53) * 2200; tone(f, at + d, .04, .016 * v, 'sine', f * .6); noiseHit(at + d, .012, { type: 'highpass', f: 4500, vol: .025 * v }); }
  noiseHit(at, .8, { type: 'highpass', f: 3000, vol: .03 * v, atk: .15 }); }
/* «...Cuac.», dentro de una caja de cartón: ahogado */
function cuacAhogadoTN(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(250, at); o.frequency.linearRampToValueAtTime(190, at + .2);
  bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 2; lp.type = 'lowpass'; lp.frequency.value = 800; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07 * v, at + .02); g.gain.setTargetAtTime(0, at + .16, .04);
  o.connect(bp); bp.connect(lp); lp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .45); thump(at, .06 * v, 170); noiseHit(at + .01, .08, { type: 'lowpass', f: 500, vol: .03 * v, brown: true }); }
/* el plástico de la ventana, que se hincha con el viento, cruje, se tensa de golpe como una vela y se deshincha */
function plastVentanaTN(at, dur = 2.4, v = 1) { ruidoMN(at, dur * .6, { type: 'bandpass', f: 300, f2: 800, q: .8, vol: .05 * v, atk: dur * .4, rel: dur * .15, brown: true }); ruidoMN(at + dur * .5, dur * .5, { type: 'bandpass', f: 800, f2: 350, q: .8, vol: .04 * v, atk: dur * .1, rel: dur * .35, brown: true });
  for (let k = 0; k < 9; k++) { const u = hsh(k, 61), d = dur * (.15 + .7 * u); noiseHit(at + d, .02 + .03 * hsh(k, 63), { type: 'highpass', f: 3200 + hsh(k, 65) * 2600, vol: .035 * v * Math.sin(Math.PI * u) + .004 }); }
  thump(at + dur * .55, .14 * v, 85); tone(120, at + dur * .55, .3, .03 * v, 'sine', 75); }
/* un acorde tonto (¡ta-chán!) para cada deseo cumplido en copia: k = 0 do, 1 fa, 2 sol */
function acordeTontoTN(at, k = 0, v = 1) { const r = [60, 65, 67][k % 3]; lead(r - 5, at, .1, .2 * v, 'square'); tri(r - 24, at + .15, .5, .5 * v); for (const n of [r, r + 4, r + 7]) lead(n, at + .15, .55, .16 * v, 'square'); mbox(r + 12, at + .15, .5 * v); mbox(r + 16, at + .27, .35 * v); tamb(at + .15, .8 * v); }
/* ---------- los instantes exactos (para las escenas) ---------- */
const SON_TN = (() => { const P = TNPRO, A = TNALM, V = TNVEN, C = TNCOP, D = TNDUE, R = TNARC, X = TNEXP, L = TNLLU, F = TNFIN, q = TEMACOP_SV.q, bar = q * 4, r2 = x => Math.round(x * 100) / 100;
  const tacs = (t0, n, paso = q) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso)), mas = (t0, Ls) => Ls.map(d => r2(t0 + d));
  /* TNPRO: el hilo musical arranca en hilo0 (un compás = 2,5 s); la cola ficha cada 1,25 s (menos durante los tres deseos) */
  const hilo0 = P.vestibulo, clacsPro = []; for (let k = 1; hilo0 + k * 1.25 < P.circular3 - .3; k++) { const t = r2(hilo0 + k * 1.25); if (t < P.deseos + .05 || t > P.nicrece + .1) clacsPro.push(t); }
  const d0 = r2(P.deseos + .1), dp = (P.nicrece - d0) / 3, ttl = r2(TNTTL.A + .4), car = r2(TNCAR.A + .2);
  /* TNDUE: la rejilla del duelo. g0: el uno del primer compás; B(k): el uno del compás k; G(n): la negra n */
  const g0 = r2(D.guardia + .2), B = k => r2(g0 + k * bar), G = n => r2(g0 + n * q), enG = t => G(Math.ceil((t - g0) / q - 1e-6)), par = t => 2 * Math.ceil((t - g0) / (2 * bar) - 1e-6);
  const cambio = (k, dc) => { const ida = B(k); return { ida, boing: r2(ida + .08), scan: [r2(ida + 2 * q), r2(ida + 3.5 * q)], vuelta: r2(ida + bar), cae: r2(ida + bar + dc) }; };
  const k1 = par(D.golpe1 + .6), k2 = par(D.golpe2 + .9), k3 = par(D.tercera + 1.8), X3 = cambio(k3, .55), tic = r2(B(k3 + 2) + q + .12), coge = enG(D.agua + .3), gcoge = enG(D.goma - .45), f0 = r2(D.goma + .28), s3 = enG(D.scan3 + .15), pulsoRod = r2(D.rodilla + .2);
  const tacsExp = tacs(X.blas + .3, 19), pq0 = r2(X.todos + .1), at0 = r2(X.atasco + .05);
  return { tac: q, compas: bar,                                                                           /* lo que dura un «tac» de la Copia (0,6 s) y un compás (2,4 s) */
    /* LO MISMO (TNPRO) · hilo0: arranca el hilo musical · dingsPro: el ding-dong antes de cada megafonía · clacsPro: cada ¡CLAC! del reloj de fichar; bzzPro: [retraso, duración]
       del ¡bzzt! de la plastificadora de tarjetas tras cada ¡CLAC! · boli: la punta se apoya en el «8:00» (resbala de boli + 0,08 a boliFin) · deseos: el ¡ta-chán! de cada uno de los
       tres planos (su primer cuadro); deseosFin: vuelta al vestíbulo · blasNotas: las cuatro notas de su pregunta · megaCorta: la megafonía corta el hilo musical · zumba: [de, a] la
       plastificadora de tarjetas, sola, bajo la mirada de Blas */
    hilo0, dingsPro: [r2(P.buenos - 1.45), r2(P.circular3 - 1.35)], clacsPro, bzzPro: [.3, .7], boli: r2(P.tarjeta + .8), boliFin: r2(P.tarjeta + 1.75), deseos: [d0, r2(d0 + dp), r2(d0 + 2 * dp)], deseosFin: P.nicrece,
    blasNotas: r2(P.pregunta + 1.95), megaCorta: r2(P.circular3 - .29), zumba: [r2(P.mira + .3), r2(P.END - .5)],
    /* TÍTULOS · ttlTema: la primera nota · ttlCompases: el uno de cada compás (cuatro, y el golpe final) · ttlLetras: [de, a] el título se escribe letra a letra (16 pitidos) ·
       ttlGolpe: el golpe del título, ya entero (el uno del tercer compás, donde el tema salta arriba) · ttlScan: [de, a] la barra del escáner cruza la pantalla · ttlFin: el último golpe */
    ttlTema: ttl, ttlCompases: mas(ttl, [0, bar, 2 * bar, 3 * bar, 4 * bar]), ttlLetras: [r2(ttl + bar), r2(ttl + 2 * bar - .3)], ttlGolpe: r2(ttl + 2 * bar), ttlScan: [r2(ttl + 3 * bar), r2(ttl + 3 * bar + 1.8)], ttlFin: r2(ttl + 4 * bar),
    /* A.L.M.A. · puertaAlm: se abre la puerta (lluvia); puertaCierra · avion: Alba deja el avión plastificado en la mesa (¡clac!) · consolaPapel: Dúplex saca la copia de su bandeja ·
       oscuros: los dos acordes («Quien firme por Dirección», «…al archivo») · gomaAlm: el motivo de la Tetera · cuacAlm · ramiro4: cuatro notas de su tema («Voy a por Blas») ·
       rosa: [pregunta, respuesta] las dos notas de «¿Vuelves mañana?» y, en la segunda cifra + 0,68, la que resuelve («Todos los días») · sombreroAlm: se pone el sombrero */
    puertaAlm: r2(A.llega + .2), puertaCierra: r2(A.llega + 2.0), avion: r2(A.novuelanE + .15), consolaPapel: r2(A.consola + .3), oscuros: [r2(A.firme + .15), r2(A.alarchivo + 1.2)], gomaAlm: r2(A.goma + .1), cuacAlm: r2(A.cuac + .05),
    ramiro4: r2(A.porblas + 1.1), rosa: [r2(A.vuelves + .1), r2(A.todos + .2)], sombreroAlm: r2(A.todosE + .1),
    /* LA VENTANA · sellosG0: el primer sello de la planta 30, y uno cada `paso` · hinchas: el plástico de la ventana se hincha (cada vez, 2,4 s; se tensa de golpe a los 1,3 s) · cuacVen */
    sellosG0: V.planta30, paso: .625, hinchas: [r2(V.ventana + .3), r2(V.caja + .4)], cuacVen: r2(V.cuac + .35),
    /* CONSERVACIÓN · dingsCop: el ding-dong antes de cada megafonía · enciende: el interruptor de la plastificadora; piloto: el piloto verde; calienta: [de, a] zumba cada vez más ·
       sube: Blas se sube a la bandeja · cajaMueve: los tramos [de, a] en que la caja avanza (el cartón roza) · patada: ¡PAF!, la pata arranca el enchufe (el motor tarda 1 s en
       pararse del todo; después, SILENCIO) · florSale: la flor plastificada asoma por la otra bandeja, sola, en el silencio (cae 0,42 s después) · tacsCop: los «tac» de la Copia por el pasillo, cada vez más cerca ·
       tacsEntra: los dos últimos, ya en la puerta (dentro de TNDUE) · callaEntra: se corta su pulso: silencio */
    dingsCop: [r2(C.tumbese - 1.45), r2(C.tresdos - 1.4), r2(C.baja - .88)], enciende: r2(C.enciende + .2), piloto: r2(C.enciende + 1.5), calienta: [r2(C.enciende + .3), r2(C.patada + .35)], sube: r2(C.tumba + .3),
    cajaMueve: [[r2(C.caja + .2), r2(C.caja + .9)], [r2(C.caja + 1.5), r2(C.caja + 2.2)], [r2(C.tresdos + .3), r2(C.tresdos + .9)], [r2(C.tresdosE - .9), r2(C.tresdosE + .3)]], patada: r2(C.patada + .35), florSale: r2(C.flor + 1.0),
    tacsCop: tacs(C.tac + .3, 6), tacsEntra: tacs(C.tac + .3 + 6 * q, 2), callaEntra: r2(C.tac + .3 + 7 * q + .5),
    /* DOS PATOS · sombrero: Ramiro se coloca el sombrero · rejilla: el uno del primer compás del duelo (la música entra aquí; de aquí en adelante, una negra cada `tac` y un compás
       cada `compas`) · guardia: [de, a] la barra del escáner imprime la guardia en la cartulina (el «chuc», en el primero; el destello, en el segundo) */
    sombrero: r2(D.entra + 1.4), rejilla: g0, guardia: [g0, r2(g0 + 2 * q)],
    /* cada intercambio: ida (el golpe de Ramiro; el silbido del aire empieza 0,28 s antes) · boing (el rebote: la cartulina tiembla 0,85 s) · scan: [de, a] la barra del
       escáner («chuc» en el primero, destello en el segundo) · vuelta (el MISMO golpe, exactamente un compás después de `ida`) · cae (Ramiro toca suelo: en el primero recupera el
       pie tras dos pasos; en el segundo se estrella contra el palé; en el tercero, contra el frente de la plastificadora) */
    golpe1: cambio(k1, .45), golpe2: cambio(k2, .42),
    /* tercera, además: grulla (se planta en la postura de la grulla) · tacs (la Copia va tras él: tres, hasta TNV.DUE.CALOR) · sombrero (la fedora toca el suelo) */
    tercera: { ...X3, grulla: r2(X3.ida - 2 * q), tacs: mas(X3.vuelta, [q, 2 * q, 3 * q]), sombrero: r2(X3.cae + .45) },
    cuacR: r2(D.cuacR + .05), cuecC: r2(D.cuecC + .1),
    /* el agua: coge (arranca la garrafa: glu, glu) · lanza (el agua sale: t0 de aguaGarrafaTN) · chof (le da a la Copia) · garrafaCae (la garrafa vacía bota en el suelo) · salta (Ramiro
       salta de espaldas) · pisa (cae en el charco) · entra (el primer «tac» de la Copia dentro del charco) · tacs (los dos) */
    agua: { coge, lanza: r2(coge + .8), chof: r2(coge + 2 * q), garrafaCae: r2(coge + 2 * q + .5), salta: r2(coge + 4 * q), pisa: r2(coge + 5 * q), entra: r2(coge + 6 * q), tacs: [r2(coge + 6 * q), r2(coge + 7 * q)] },
    /* la goma: lanza (sale de la mano de Lina) · coge (Ramiro la caza al vuelo) · frotes: [[t0, duración]…] cada ¡ÑIIIC! · frota: [de, a] todo el frotar (la goma se gasta de 0 a 1) ·
       miga (se queda mirando la miga) */
    goma: { lanza: r2(D.lagoma + .45), coge: gcoge, frotes: [[f0, 1.5], [r2(f0 + 1.75), 1.6]], frota: [f0, r2(f0 + 3.35)], miga: r2(f0 + 3.75) },
    /* scan3: [de, a] el escáner copia el frotar · nic3: la Copia le frota el ala del sombrero con una esquina (ñic, 0,55 s) */
    scan3: [s3, r2(s3 + 1.5 * q)], nic3: r2(s3 + 2 * q),
    /* la esquina: calor (la Copia llega junto a los rodillos; el aire caliente sisea) · tic (SE DESPEGA: empieza a levantarse; la música se corta aquí) · quieta (hasta aquí no se
       mueve) · tacs (retrocede: dos, ya fuera de compás) · pared (aprieta la esquina contra la pared) */
    esquina: { calor: r2(X3.vuelta + 3 * q), tic, quieta: r2(tic + 1.1), tacs: [r2(tic + 1.2), r2(tic + 1.95)], pared: r2(tic + 2.55) },
    /* rodilla: pulsoRod (vuelve el pulso, solo) · tacsRod (la Copia vuelve: dos; con el segundo se para a su lado) · calla (se corta todo: silencio para «Ese no soy yo») */
    pulsoRod, tacsRod: [r2(pulsoRod + 2 * q), r2(pulsoRod + 4 * q)], calla: r2(D.nosoyyo - .5),
    /* AL ARCHIVO · dingArc · pasosArc: los dos becarios entran · cajaPosa: dejan la caja en el suelo · cajaAbre: abren las solapas · lista: [de, a] pasan hojas; hojas: cada una ·
       expulsa: el sello, seco («…se expulsa») · cajaCierra · sombreroArc: Lina le pone el sombrero · ecos: [la nota de Ramiro, la de la Copia] («Expulsado.») · tacsArc: la Copia
       se da la vuelta y se va (tres «tac», mientras funde) */
    dingArc: r2(R.circular2 - 1.45), pasosArc: r2(R.llegan + .1), cajaPosa: r2(R.llegan + 1.9), cajaAbre: r2(R.talla + .2), lista: [r2(R.buscan + .2), r2(R.buscan + 2.75)], hojas: mas(R.buscan + .2, [0, .45, .9, 1.35, 1.8, 2.25]),
    expulsa: r2(R.seexpulsa + 1.0), cajaCierra: r2(R.seexpulsaE + .15), sombreroArc: r2(R.lomejorE + .12), ecos: [r2(R.expulsado + .1), r2(R.ecoexp + .12)], tacsArc: tacs(R.ecoexpE + .2, 3),
    /* EL UMBRAL · arco: el arco pita (y arco2, otra vez, más flojo) · tacsExp: la Copia cruza el vestíbulo hacia el ascensor (19 «tac»; con el último se para) · tacVuelve: se vuelve ·
       ecoExp: su «¿Por qué?» · pqs: [de, a] la ola de «¿por qué?» de toda la cola (crece hasta casi el final) · atasco: [de, a] la megafonía, atascada (el hilo musical se atasca
       con ella) · scanExp: [[de, a], [de, a]] la barra del escáner le sube y le baja · tacsSeVa: se va (tres) · ascensor: [las puertas se cierran, el «ding» de arriba] ·
       blasArriba: la quinta nota de Blas, hacia arriba */
    arco: r2(X.arco + 1.9), arco2: r2(X.arco + 2.95), tacsExp, tacVuelve: r2(X.copiapara + 1.2), ecoExp: r2(X.eco1 + .12), pqs: [pq0, r2(at0 + 1.9)], atasco: [at0, r2(at0 + 2.0)], scanExp: [[r2(at0 + .25), r2(at0 + 1.05)], [r2(at0 + 1.05), r2(at0 + 1.85)]],
    tacsSeVa: tacs(at0 + 2.1, 3), ascensor: [r2(at0 + 3.5), r2(at0 + 6.0)], blasArriba: r2(X.tengo + .9 + 6 * BLAS_SV.e8),
    /* YO ME MOJO · chof: Ramiro pisa el charco (da el paso 0,7 s antes) · cajita: la primera nota de su tema en caja de música («Yo me mojo»; dura 9,6 s) · sacude: se sacude
       (0,9 s) · cuac · acorde: «Volveré» · bus: se oye el siete; busFrena; busPuertas */
    chof: r2(L.charco + 2.3), cajita: r2(L.memojo + .05), sacude: r2(L.sale + .25), cuac: r2(L.cuac + .1), acorde: r2(L.volvere + .1), bus: r2(L.bus + .2), busFrena: r2(L.bus + 1.75), busPuertas: r2(L.bus + 2.45),
    /* VOLVERÉ · agujero: el boli atraviesa el plástico (pop, y el hilo de aire) · dingFin · orden: un golpe de chapa, lejos, sobre la orden sin firmar · tic2: se le levanta la
       esquina · aprieta: la aprieta contra el cristal · tic3: vuelve a levantarse, un poco · cuecFin */
    agujero: r2(F.agujero + 1.9), dingFin: r2(F.parte - 1.45), orden: r2(F.orden + .5), tic2: r2(F.esquina + .9), aprieta: r2(F.esquina + 1.85), tic3: r2(F.esquina + 2.6), cuecFin: r2(F.cuec + .3),
    /* CARTEL · carTema: la primera nota (los dos temas a la vez) · carCompases: el uno de cada compás · carGolpe: el golpe final («(este se moja)») · carBoli: [de, a] el boli */
    carTema: car, carCompases: mas(car, [0, bar, 2 * bar, 3 * bar]), carGolpe: r2(car + 4 * bar), carBoli: [r2(car + 4 * bar + .15), r2(car + 4 * bar + 1.05)] }; })();
/* ---------- la partitura ---------- */
function filmEventsTN() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); }, Z = SON_TN, q = TEMACOP_SV.q, bar = q * 4, vbar = 3 * 60 / DUPLEX_T.bpm, hb = HILO_MN.q * 4;
  const P = TNPRO, A = TNALM, V = TNVEN, C = TNCOP, D = TNDUE, R = TNARC, X = TNEXP, L = TNLLU, F = TNFIN;
  const pasos = (t, n = 3, v = .3, dt = .24) => S(t, n, dt, (a, k) => stepTap(a, v * (1 - k * .1), 900 + k * 60));
  const tacs = (Ls, v = 1, sordo = 0) => Ls.forEach((t, k) => at(t, a => tacSV(a, v, k, sordo)));
  const hilo = (h0, k0, k1, v) => hiloMusicalMN(E, h0 + k0 * hb, h0 + k1 * hb, { v, c0: k0 % 4 });                                    /* el hilo musical, por compases (para subirlo y bajarlo sin que pierda el sitio) */
  const oscuro = (t, v = 1, ns = [26, 38, 45, 53]) => at(t, a => { cuerdasMN(ns, a, 2.2, 1.5 * v, { atk: .05, rel: 1.0, f: 420 }); chapaMN(a, .22 * v); pedalSV(a, 2.8, .3 * v, 1.2); });   /* un acorde oscuro: el re de la Copia, lejos */
  /* LO MISMO: el vestíbulo, lunes a las ocho. Ha vuelto el hilo musical; la cola ficha a compás (un ¡CLAC! cada 1,25 s) y, tras cada ¡CLAC!, el ¡bzzt! de la plastificadora de
     tarjetas. Ding-dong y megafonía (el hilo baja mientras habla). El boli resbala. Tres deseos cumplidos en copia: tres ¡ta-chán! tontos. Blas pregunta (sus cuatro notas, que
     se quedan arriba) y el ding-dong le pisa la última: la megafonía corta el hilo musical y, con la circular tres, queda solo el pulso de la Copia. La plastificadora zumba */
  pasos(P.vestibulo + .3, 4, .25, .3); hilo(Z.hilo0, 0, 1, 1.0); hilo(Z.hilo0, 1, 3, .5); hilo(Z.hilo0, 3, 6, .6); hilo(Z.hilo0, 6, 10, .42); hilo(Z.hilo0, 10, 13, .5);
  Z.clacsPro.forEach(t => { const w = t > P.tarjeta && t < P.tachar ? .5 : 1; at(t, a => clacMN(a, .9 * w)); at(t + Z.bzzPro[0], a => bzzPlastSV(a, Z.bzzPro[1], .5 * w)); });
  Z.dingsPro.forEach(t => at(t, a => dingMN(a, .9))); at(Z.boli, a => nicBoliTN(a, 1.1)); Z.deseos.forEach((t, k) => at(t, a => acordeTontoTN(a, k, .8)));
  temaBlasSV(E, Z.blasNotas, P.circular3 + 2, { v: .75 }); at(Z.megaCorta, a => { click(a, 1.6); thump(a, .12, 170); });
  temaCopiaSV(E, r2TN(P.circular3 + .25), P.END - .1, { sinTema: true, v: .42 }); at(Z.zumba[0], a => bzzPlastSV(a, Z.zumba[1] - Z.zumba[0], .5));
  /* TÍTULOS: el tema de la Copia, entero y lleno: cuatro compases. El título se escribe letra a letra (pitidos de consola) durante el segundo; el golpe cae en el uno del tercero
     (donde el tema salta arriba); en el cuarto, la barra del escáner cruza la pantalla; y el último golpe se queda sonando */
  temaCopiaSV(E, Z.ttlTema, Z.ttlFin, { lleno: true, v: .34 }); S(Z.ttlLetras[0], 16, (Z.ttlLetras[1] - Z.ttlLetras[0]) / 16, (a, k) => planoSV([1760, 1568, 2093, 1397][k % 4], a, .035, .02));
  at(Z.ttlGolpe, a => { pamMN(a, .8); chapaMN(a, .4); timbalRR(a, .6, 38); }); at(Z.ttlScan[0], a => escanerTN(a, 1, Z.ttlScan[1] - Z.ttlScan[0]));
  at(Z.ttlFin, a => { chapaMN(a, .35); notaCopiaSV(38, a, .9, .3, { f: 700 }); notaCopiaSV(50, a, .9, .25); tri(26, a, 1.1, .2); });
  /* A.L.M.A.: llueve sobre el tejado (lecho) y gotea. El tema de Rosa, muy bajo. Se abre la puerta: la lluvia entra con Lina y Alba. El avión plastificado no cruje: ¡clac!; en el
     inserto, las cuatro notas de Blas. Dúplex: su vals, y por detrás («Es el empleado perfecto») el mismo, oscuro. La copia de la consola. «Quien firme por Dirección»: un acorde
     oscuro. La Tetera y su goma. «El original… al archivo»: otro, más negro. «Voy a por Blas»: cuatro notas del tema de Ramiro. «¿Vuelves mañana?»: el de Rosa pregunta; «Todos
     los días»: resuelve */
  for (let t = A.A + 1.2, k = 0; t < A.END - 1; t += 1.5 + 2.2 * hsh(k, 3), k++) { const f = 900 + hsh(k, 5) * 700; at(t, a => { tone(f, a, .05, .012, 'sine', f * .55); tone(210, a + .01, .04, .01, 'sine', 140); }); }
  temaRosaTP(E, A.nave + .3, A.nave + .3 + 4 * 3 * RO_Q - .05, { v: .2 });
  at(Z.puertaAlm, a => { creak(a, .4); ruidoMN(a, Z.puertaCierra - Z.puertaAlm + .4, { type: 'highpass', f: 2400, vol: .016, vol2: .004, atk: .25, rel: .5 }); }); pasos(Z.puertaAlm + .5, 4, .22, .3); at(Z.puertaCierra, a => doorSlam(a, .2));
  at(Z.avion, a => plafSV(a, .4)); temaBlasSV(E, A.avion + .5, A.maquina, { v: .5, vel: .85 });
  valsDuplex(E, A.nocambia - .1, A.nocambia - .1 + 3 * vbar, .45); valsDuplexMenorSV(E, A.perfecto - .1, A.perfecto - .1 + vbar, .65); at(Z.consolaPapel, a => paperFlip(a, .9));
  oscuro(Z.oscuros[0], .8); motivoTP(E, 'tetera', Z.gomaAlm, .4); at(Z.cuacAlm, a => quack(a, .35, 300)); oscuro(Z.oscuros[1], .95, [26, 33, 38, 41, 45]);
  RRIFF.slice(0, 4).forEach(([, n], k) => at(Z.ramiro4 + k * .3, a => mbox(n + 12, a, .33)));
  at(Z.rosa[0], a => mbox(74, a, .4)); at(Z.rosa[0] + RO_Q, a => { mbox(76, a, .4); tri(36, a, 1.1, .2); });
  at(Z.rosa[1], a => mbox(79, a, .42)); at(Z.rosa[1] + RO_Q, a => { mbox(77, a, .5); mbox(65, a + .012, .2); for (const n of [69, 72]) mbox(n, a + .03, .13); tri(41, a, 2, .22); pad([53, 57, 60, 65], a, 3.2, .4); });
  at(Z.sombreroAlm, a => cloth(a, .25, .8));
  /* LA VENTANA: la planta 30 sella a compás, con el hilo musical. La ventana, plastificada: el plástico se hincha, cruje y se tensa. La caja, quieta. «...Cuac.», ahogado */
  sellosMN(E, Z.sellosG0, Z.sellosG0 + 5 * Z.paso - .03, { v: 1.5 }); sellosMN(E, Z.sellosG0 + 5 * Z.paso, V.END - .05, { v: 1.3 }); hiloMusicalMN(E, Z.sellosG0, V.END - .05, { v: 1.15 });
  pasos(V.planta30 + .3, 5, .22, .42); Z.hinchas.forEach((t, k) => at(t, a => plastVentanaTN(a, 2.4, 1 + .15 * k))); at(Z.cuacVen, a => cuacAhogadoTN(a, 1));
  /* CONSERVACIÓN: copiadoras dormidas (lecho). Ding-dong y megafonía. El interruptor; la plastificadora se calienta y zumba cada vez más. Blas se sube a la bandeja. Una caja de
     cartón que roza el suelo. «Plastificando en tres. Dos.»: un redoble… y ¡PAF!: el enchufe; el motor se viene abajo. SILENCIO. La flor sale sola. «Para eso sí»: el tema de
     Ramiro de verdad, un compás, alegre. Las cuatro notas de Blas, en menor y hacia abajo. Ding-dong: «Dirección baja». Tac, tac, tac: por el pasillo, cada vez más cerca, con su pulso */
  Z.dingsCop.forEach((t, k) => at(t, a => dingMN(a, k === 2 ? .8 : .9))); pasos(C.copisteria + .4, 3, .25, .4);
  at(Z.enciende, a => { click(a, 1.6); thump(a, .12, 200); }); at(Z.piloto, a => { tone(1568, a, .25, .03, 'sine'); tone(2093, a + .12, .35, .03, 'sine'); });
  at(Z.calienta[0], a => { const d = Z.patada - Z.calienta[0]; bzzPlastSV(a, Z.calienta[1] - Z.calienta[0], .45); ruidoMN(a, d, { type: 'bandpass', f: 900, f2: 1900, q: .7, vol: .004, vol2: .045, atk: .3, rel: .02 }); ruidoMN(a, d, { type: 'highpass', f: 4200, vol: .002, vol2: .022, atk: .3, rel: .02 }); });
  at(Z.sube, a => { thump(a, .3, 150); creak(a + .05, .4); });
  Z.cajaMueve.forEach(([t0, t1]) => at(t0, a => { ruidoMN(a, t1 - t0, { type: 'bandpass', f: 700, q: .8, vol: .035, atk: .08, rel: .12 }); thump(a + t1 - t0, .05, 200); }));
  at(C.tresdos - .1, a => redobleRR(a, Z.patada - C.tresdos + .1, .12, .55, false)); at(Z.patada, a => desenchufeTN(a, 1.05));
  at(Z.florSale, a => { papeletaSndSV(a, .9); nicSV(a + .42, .6); }); at(C.decarton - .55, a => cloth(a, .4, .8));
  theme(E, C.paraesosi + .1, C.paraesosi + .1 + 4 * SB - .04, { drums: true, chords: true, v: .55 });
  [77, 80, 79, 72].forEach((n, k) => at(C.miflor + .1 + k * .5, a => { mbox(n, a, .55); if (k === 3) pad([53, 56, 60], a, 2.6, .5); }));
  at(C.tac + .1, a => cloth(a, .4, .9)); Z.tacsCop.forEach((t, k) => at(t, a => tacSV(a, .3 + .09 * k, k, .8 - .13 * k))); tacs(Z.tacsEntra, .8);
  temaCopiaSV(E, Z.tacsCop[0], Z.callaEntra, { sinTema: true, corta: true, v: .5 }); at(Z.tacsEntra[0] - .5, a => creak(a, .5));
  /* DOS PATOS. UNA COPISTERÍA: silencio al entrar: el sombrero y nada más. En `guardia`, el escáner imprime la guardia y entra dueloTN: pregunta y fotocopia. Tres intercambios,
     cada uno más fuerte, y cada uno con sus cinco sonidos: el aire y el golpe de Ramiro; ¡BOING!; un compás de espera con el «chuc» y el barrido del escáner; el aire y EL MISMO
     golpe, de vuelta; y Ramiro, que toca suelo. Entre medias: la garrafa (glu, glu, la ola, ¡CHOF!, la garrafa vacía que bota), el salto al charco y los «tac» de la Copia
     dentro; la goma (¡ÑIIIC!, ¡ÑIIIC!) y su copia (ñic). Tras el tercero, la Copia va a por él: tac, tac, tac, con su tema ya sola… el calor… ¡tic!: TODO SE CORTA. Nada. Dos
     «tac» fuera de compás; aprieta la esquina contra la pared. Con `rodilla` vuelve solo el pulso: tac. tac. Y silencio para «Ese no soy yo» */
  at(Z.sombrero, a => cloth(a, .25, .9)); at(Z.guardia[0] - .2, a => { whoosh(a, .2, .3, 500, 1600); cloth(a + .05, .2, .7); }); at(Z.guardia[0], a => escanerTN(a, 1, Z.guardia[1] - Z.guardia[0]));
  dueloTN(E, Z.rejilla, Z.esquina.tic - .01, { v: .5, vR: 1.3, forma: [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 3, 2], cansa: [Z.golpe1.cae, Z.golpe2.cae, D.nomoja, D.solo], todo: [Z.tercera.ida], sola: Z.tercera.vuelta + bar, corta: true });
  [Z.golpe1, Z.golpe2, Z.tercera].forEach((G, k) => { const v = [.85, 1, 1.2][k];
    at(G.ida - (k === 2 ? .5 : .28), a => whoosh(a, k === 2 ? .5 : .28, (.5 + .15 * k) * v, 500, 2400 + 200 * k)); at(G.ida, a => golpeDueloTN(a, v, k, false)); at(G.boing, a => boingSndTN(a, v, k === 1 ? 1.4 : 1));
    at(G.scan[0], a => escanerTN(a, .9 + .1 * k, G.scan[1] - G.scan[0]));
    at(G.vuelta - .28, a => whoosh(a, .28, (.5 + .15 * k) * v, 600, 2600)); at(G.vuelta, a => golpeDueloTN(a, v * 1.05, k, true)); });
  at(Z.golpe1.cae - .25, a => stepTap(a, .5, 700)); at(Z.golpe1.cae, a => { stepTap(a, .7, 600); thump(a, .2, 140); cloth(a, .25, .8); });                                   /* dos pasos atrás, tambaleándose */
  at(Z.golpe2.cae, a => { boxThud(a, 1); thump(a, .4, 90); noiseHit(a, .12, { type: 'bandpass', f: 800, q: 1, vol: .12 }); papelJ(a + .05, 1.6, .9); }); S(Z.golpe2.cae + .5, 3, .28, a => paperFlip(a, .5));   /* el palé y los folios */
  at(Z.tercera.grulla, a => { cloth(a, .3, .9); whoosh(a, .5, .25, 300, 900); });
  at(Z.tercera.cae, a => { thump(a, .7, 80); noiseHit(a, .07, { type: 'bandpass', f: 1300, q: .9, vol: .16 }); for (const [f, v, d] of [[310, .04, .5], [947, .025, .6], [1432, .016, .45]]) tone(f, a + .01, d, v, 'sine', f * .985); frameRattle(a + .04, .6, 6); });   /* la chapa de la plastificadora */
  at(Z.tercera.sombrero, a => { thump(a, .08, 300); cloth(a, .15, .7); }); tacs(Z.tercera.tacs, .8);
  at(Z.cuacR, a => quack(a, 1, 300)); at(Z.cuecC, a => cuecMN(a, .9));
  at(Z.agua.coge, a => garrafaSndTN(a, 1, Z.agua.lanza - Z.agua.coge)); at(Z.agua.chof, a => { aguaSV(a, 1.2); noiseHit(a, .3, { type: 'lowpass', f: 500, vol: .18, brown: true }); splash(a + .02, 1); });
  S(Z.agua.garrafaCae, 3, .19, (a, k) => { tone(190 - k * 12, a, .1, .06 * Math.pow(.55, k), 'triangle', 120); noiseHit(a, .03, { type: 'bandpass', f: 800, q: 2, vol: .07 * Math.pow(.55, k) }); });
  at(Z.agua.salta, a => whoosh(a, .5, .35, 500, 1400)); at(Z.agua.pisa, a => chofTN(a, .6)); Z.agua.tacs.forEach((t, k) => at(t, a => { tacSV(a, .8, k, .15); gotaSV(a + .03, .8); splash(a + .01, .5); }));
  at(Z.goma.lanza, a => whoosh(a, Z.goma.coge - Z.goma.lanza, .3, 900, 1800)); at(Z.goma.coge, a => { thump(a, .12, 260); noiseHit(a, .03, { type: 'bandpass', f: 1500, q: 2, vol: .06 }); });
  Z.goma.frotes.forEach(([t, d], k) => at(t, a => nicGomaTN(a, d, 1 + .1 * k))); at(Z.goma.miga, a => { tone(900, a, .03, .012, 'triangle', 500); noiseHit(a, .01, { type: 'highpass', f: 4000, vol: .03 }); });
  at(Z.scan3[0], a => escanerTN(a, .9, Z.scan3[1] - Z.scan3[0])); at(Z.nic3, a => { nicGomaTN(a, .55, .7, .8); nicSV(a + .5, .6); });
  at(Z.esquina.calor, a => { const d = Z.esquina.tic - Z.esquina.calor; if (d > .2) ruidoMN(a, d, { type: 'highpass', f: 5200, vol: .003, vol2: .02, atk: .3, rel: .012 }); }); at(Z.esquina.tic, a => ticEsquinaTN(a, 1.2));
  Z.esquina.tacs.forEach((t, k) => at(t, a => tacSV(a, .65, k, .1))); at(Z.esquina.pared, a => { thump(a, .14, 200); nicSV(a + .03, .9, .9); nicSV(a + .35, .5, 1.1); });
  at(D.rodilla + .1, a => { cloth(a, .5, .8); stepTap(a + .5, .4, 600); }); at(Z.pulsoRod - .2, a => pedalCopiaMN(a, Z.calla - Z.pulsoRod + .2, .22)); at(Z.pulsoRod, a => chapaMN(a, .27)); at(Z.pulsoRod + 2 * q, a => { thump(a, .15, 58); noiseHit(a, .07, { type: 'bandpass', f: 520, q: 1, vol: .027 }); });
  at(Z.pulsoRod + 4 * q, a => chapaCortaTN(a, .27, a + Z.calla - Z.pulsoRod - 4 * q)); tacs(Z.tacsRod, .68);   /* la última chapa se corta en seco en `calla` */
  /* AL ARCHIVO: pasos; ding-dong y megafonía. La caja, al suelo; las solapas. Dúplex da un paso al frente: su vals, amable y lento, debajo. Hojas y más hojas. «...se expulsa»:
     un sello, seco. La caja se cierra, vacía. «Es lo mejor que sé hacer»: el vals, por detrás. El sombrero. «Expulsado.»: una nota; «Expulsado.»: la misma, fotocopiada. Tac, tac, tac */
  pasos(Z.pasosArc, 6, .3, .3); at(Z.dingArc, a => dingMN(a, .9)); at(Z.cajaPosa, a => boxThud(a, .5)); at(Z.cajaAbre, a => { cloth(a, .3, .9); thump(a + .25, .12, 200); });
  pasos(R.duplex + .2, 2, .4, .4); motivo(E, R.duplex + .5, R.duplex + .5 + 5 * 3 * 60 / 96 - .05, DUPLEX_T, { v: .26, bpm: 96, box: false, brass: .5, bass: true, chords: true });
  Z.hojas.forEach((t, k) => at(t, a => paperFlip(a, .8 + .1 * (k % 2)))); motivo(E, R.loqueno + .15, R.loqueno + .15 + 3 * 60 / 96 - .05, DUPLEX_T, { v: .26, bpm: 96, box: false, brass: .5, bass: true, chords: true });
  at(Z.expulsa, a => pamMN(a, 1)); at(Z.cajaCierra, a => { thump(a, .2, 180); noiseHit(a, .05, { type: 'lowpass', f: 900, vol: .08 }); });
  valsDuplexMenorSV(E, R.lomejor + .1, R.lomejor + .1 + 2 * vbar - .05, .6); at(Z.sombreroArc, a => cloth(a, .2, .8));
  at(Z.ecos[0], a => { mbox(76, a, .6); mbox(64, a + .012, .25); }); at(Z.ecos[1], a => notaCopiaSV(52, a, 1.3, .4)); tacs(Z.tacsArc, .75); at(Z.tacsArc[0], a => chapaMN(a, .4));
  /* EL UMBRAL: el vestíbulo, con su hilo musical. El arco pita: DUPLICADO. Fuera, la marcha del alcalde, con Próspero. Dentro, la Copia cruza hacia el ascensor (tac, tac, tac:
     no se para por nadie)… hasta el «¿Por qué?» de Blas (sus cuatro notas). Se vuelve. Su «¿Por qué?»: la misma nota, fotocopiada. Dos becarios. Y TODOS: la ola de preguntas,
     que crece por encima de la megafonía… que se atasca, y con ella el hilo musical. El escáner sube y baja: nada. Se va: tac, tac, tac; el ascensor. «Tengo mil cuatrocientas
     noventa y nueve»: las cuatro notas de Blas y, esta vez, la quinta: hacia arriba. Alguien sigue preguntando */
  hilo(X.arco, 0, 1, .9); hilo(X.arco, 1, 5, .22); hilo(X.arco, 5, 9, .45); hilo(X.arco, 9, 13, .3); hiloMusicalMN(E, X.arco + 13 * hb, Z.atasco[0] + 4, { v: .45, c0: 1, atasca: Z.atasco[0] });
  pasos(X.arco + .2, 5, .35, .32); at(Z.arco, a => pitidoArcoSV(a, .7)); at(Z.arco2, a => pitidoArcoSV(a, .45));
  marchaMO(E, X.umbral - .05, X.umbral + 3.95, .35); marchaMO(E, X.lopeor + 1.4, X.lopeor + 3.4, .3);
  tacs(Z.tacsExp, .75, .1); temaCopiaSV(E, Z.tacsExp[0], Z.tacsExp[Z.tacsExp.length - 1] + .45, { sinTema: true, corta: true, v: .32 });
  temaBlasSV(E, X.porque + 1.15, X.copiapara + 2, { v: .7 }); at(Z.tacVuelve, a => tacSV(a, .65)); at(Z.ecoExp, a => notaCopiaSV(60, a, 1.2, .36));
  at(X.pq1 + .1, a => vozPreguntaTN(a, 520, 2.2, 'square')); at(X.pq1 + .15, a => { mbox(79, a, .32); mbox(84, a + .16, .38); }); at(X.pq2 + .1, a => vozPreguntaTN(a, 410, 2.2, 'pulse')); at(X.pq2 + .15, a => { mbox(76, a, .32); mbox(84, a + .16, .38); });
  at(Z.pqs[0], a => preguntasSndTN(a, Z.pqs[1] - Z.pqs[0], 2)); at(Z.atasco[0], a => atascoMegaTN(a, Z.atasco[1] - Z.atasco[0], 1));
  Z.scanExp.forEach(([t0, t1], k) => at(t0, a => escanerTN(a, .9, t1 - t0, { baja: k === 1, chuc: k === 0, fin: false })));
  Z.tacsSeVa.forEach((t, k) => at(t, a => tacSV(a, .8 - .18 * k, k, .1 + .2 * k))); at(Z.ascensor[0], a => ascensorSV(a, Z.ascensor[1] - Z.ascensor[0], .6));
  temaBlasSV(E, X.tengo + .9, X.END, { v: .6 }); at(Z.blasArriba, a => { mbox(89, a, .55); mbox(77, a + .012, .25); mbox(93, a + BLAS_SV.e8, .3); pad([53, 57, 60, 65], a, 3, .5); });
  [[.5, 430], [.95, 610], [1.5, 350]].forEach(([d, f], k) => at(Z.blasArriba + d, a => vozPreguntaTN(a, f, 1.1 - .25 * k, k % 2 ? 'pulse' : 'square')));
  /* YO ME MOJO: llueve (lecho), y en los paraguas. El vals de Dúplex por detrás, con su confesión. El charco: un paso y ¡CHOF! Y con «Yo me mojo», el tema de Ramiro de verdad,
     pequeño, en caja de música, a la velocidad de un «tac»: los cuatro compases enteros; en los dos últimos lo acompaña un bajo pellizcado. Se sacude. «...Cuac.»: un cuac de
     verdad. «Volveré»: un acorde abierto, sin tercera. El siete llega, frena y abre las puertas */
  at(L.A + .3, a => rafagaMN(a, 3.2, .5)); for (let t = L.calle + .2, k = 0; t < L.bus + 1; k++) { const cerca = t > L.paraguas - .3 && t < L.perdido, tt = t; at(tt, a => lluviaGolpeTN(a, cerca ? .45 : .3)); t += (cerca ? .38 : .62) + .5 * hsh(k, 71); }
  valsDuplexMenorSV(E, L.lobueno - .15, L.lobueno - .15 + 3 * vbar - .05, .75);
  at(Z.chof - .7, a => { stepTap(a, .5, 700); noiseHit(a + .02, .06, { type: 'highpass', f: 2600, vol: .03 }); }); at(Z.chof, a => chofTN(a, .95));
  RRIFF.forEach(([s, n, d]) => at(Z.cajita + s * q / 2, a => { mbox(n + 12, a, .3); if (s % 8 === 0) mbox(n, a + .012, .12); }));
  for (let c = 2; c < 4; c++) for (const k of [0, 2]) at(Z.cajita + c * bar + k * q, a => pizzMN(40 + [0, 0, -2, -4][c] + (k ? 7 : 0), a, .28, .5));
  at(Z.sacude, a => sacudeTN(a, 1)); at(Z.cuac, a => quack(a, .8, 300));
  at(Z.acorde, a => { pad([40, 47, 52, 59, 64], a, 3.4, .45); cuerdasMN([40, 47, 52], a, 2.2, .45, { atk: .3, rel: 1.2 }); mbox(76, a, .28); mbox(71, a + .02, .2); });
  at(Z.bus, a => motorJ(a, L.END - Z.bus - .1, .35, .3)); at(Z.busFrena, a => { frenoJ(a, .7); ruidoMN(a + .05, .7, { type: 'bandpass', f: 1800, f2: 900, q: 1, vol: .03, atk: .1, rel: .4 }); }); at(Z.busPuertas, a => puertaBusJ(a, .7));
  /* VOLVERÉ: la planta 30 sigue sellando. Un boli, un «pop» y un hilo de aire. Arriba, casi nada: la lluvia en el cristal, el radiador. Ding-dong y el parte. La orden, sin
     firmar: un golpe de chapa, lejos. ¡tic!: la esquina. La aprieta contra el cristal… y ¡tic!, otra vez. «Volveré.» «...Cuec.» Y nada */
  sellosMN(E, F.A + .3, F.cien - .1, { v: .35 }); at(Z.agujero - .5, a => click(a, .8)); at(Z.agujero, a => agujeroTN(a, 1.3)); at(Z.agujero + .9, a => nicSV(a, .4));
  S(F.cien + .6, 4, 1.9, (a, k) => { tone(2400 - k * 90, a, .03, .008, 'triangle', 1500); noiseHit(a, .01, { type: 'bandpass', f: 3000, q: 5, vol: .012 }); });   /* el radiador, que hace tic */
  at(Z.dingFin, a => dingMN(a, .7)); at(Z.orden, a => { chapaMN(a, .22); pedalSV(a, 2.6, .3, 1.2); });
  at(Z.tic2, a => ticEsquinaTN(a, 1.1)); at(Z.aprieta, a => { thump(a, .1, 220); nicSV(a + .02, .8, .9); tone(1900, a, .12, .006, 'sine', 1880); }); at(Z.tic3, a => ticEsquinaTN(a, .7)); at(Z.cuecFin, a => cuecMN(a, .9));
  /* CARTEL: los dos temas a la vez por primera vez: el de Ramiro (guitarra y bajo) y, debajo, nota por nota, su fotocopia, con el compás de la casa. Cuatro compases; un golpe;
     alguien escribe a boli «(este se moja)»; y la lluvia, que queda */
  dueloTN(E, Z.carTema, Z.carGolpe - .02, { juntos: true, nivel: 2, v: .4, vR: 1.3 });
  at(Z.carGolpe, a => { chapaMN(a, .35); timbalRR(a, .5, 40); notaCopiaSV(40, a, .9, .3, { f: 700 }); notaCopiaSV(52, a, .9, .25); tri(28, a, 1.1, .2); mbox(76, a, .5); mbox(88, a + .02, .25); });
  at(Z.carBoli[0], a => garabatoMN(a, 7, .9));
  /* Todo va 70 µs tarde, a propósito. noiseHit (y ruidoMN) crean su GainNode con la ganancia a 1 hasta su primer evento: si el ruido arranca justo en una muestra entera (y al
     renderizar la banda sonora, con tiempos de dos decimales a 44,1 o 48 kHz, cae SIEMPRE en una), la primera muestra se cuela a todo volumen: un pico de una sola muestra a
     fondo de escala (el «pico real» de +1,1 dBFS de la película anterior). Con 70 µs ningún sonido arranca en muestra entera. El arreglo de verdad es del motor: g.gain.value = 0 */
  return E.map(([t, f]) => [t + 7e-5, f]); }
function r2TN(x) { return Math.round(x * 100) / 100; }
function filmAudioInitTN() { AU.vol = 3.8; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('aire', AU.brown, 'bandpass', 480, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7); auBed('gente', AU.brown, 'bandpass', 700, .9);
  auBed('lluvia', AU.white, 'highpass', 2600, .3); auBed('tejado', AU.white, 'bandpass', 1100, .6);   /* la lluvia en la calle, y la misma oída desde dentro, sobre el tejado de A.L.M.A. o contra un cristal */
  /* dos lechos con altura (como en «Solo para tus votos»): el zumbido de los fluorescentes y el de las copiadoras dormidas */
  const tonal = (name, fs, lpf) => { const g = ac.createGain(), lp = ac.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = lpf; lp.connect(g); g.connect(AU.amb);
    for (const [f, k] of fs) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f; og.gain.value = k; o.connect(og); og.connect(lp); o.start(0); } AU.bedL[name] = { g, fl: lp }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('copias', [[49.7, 1], [50.15, 1], [100.3, .5], [149.2, .3], [150.4, .25], [250, .08]], 900); }
/* dónde estamos: vestibulo (con megafonía e hilo musical) · tit (el tejado, de noche) · alma (llueve sobre el tejado) · oficina (la planta 30) · copisteria (máquinas) ·
   tenso (la copistería, conteniendo el aliento) · duelo (la copistería, debajo de la música) · calla (los silencios del guion) · lluvia (la calle) · cien (la planta 100: casi
   nada, y la lluvia en el cristal) · cartel (la lluvia que queda) */
function lugarTN(t) { const Z = SON_TN, Ls = [[TNPRO.END, 'vestibulo'], [TNTTL.END, 'tit'], [TNALM.END, 'alma'], [TNVEN.END, 'oficina'], [Z.patada + 1.0, 'copisteria'], [TNCOP.decarton - .3, 'calla'], [Z.callaEntra, 'copisteria'],
    [Z.rejilla, 'tenso'], [Z.esquina.tic - .02, 'duelo'], [TNDUE.visto - .2, 'calla'], [Z.calla, 'tenso'], [TNARC.llegan, 'calla'], [TNARC.END, 'copisteria'], [TNEXP.END, 'vestibulo'], [TNLLU.END, 'lluvia'],
    [TNFIN.cien, 'oficina'], [Z.cuecFin + .8, 'cien'], [TNFIN.END, 'calla'], [TNCAR.END, 'cartel']];
  for (const [b, n] of Ls) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo; en los silencios del guion se van casi del todo, y deprisa */
const AMB_TN = { room: { vestibulo: .03, alma: .012, oficina: .02, copisteria: .02, tenso: .008, duelo: .014, calla: .002, cien: .006 },
  aire: { vestibulo: .012, alma: .005, oficina: .035, copisteria: .008, tenso: .003, duelo: .006 }, zumbido: { vestibulo: .005, oficina: .006, copisteria: .003, tenso: .0015, duelo: .003 }, copias: { copisteria: .012, tenso: .005, duelo: .01 },
  gente: { vestibulo: .006 }, viento: { tit: .009, lluvia: .004, cien: .002 }, calle: { tit: .005, lluvia: .012, cartel: .004 }, lluvia: { lluvia: .005, cartel: .004, cien: .0015 }, tejado: { alma: .009, cien: .004 } };
const CORTES_TN = [SON_TN.patada + 1.0, TNCOP.decarton - .3, SON_TN.callaEntra, SON_TN.esquina.tic - .02, TNDUE.visto - .2, SON_TN.calla, TNARC.llegan, SON_TN.cuecFin + .8, TNFIN.END];
function filmBedsTN(t, n) { const P = lugarTN(t), calla = P === 'calla', tc = calla || CORTES_TN.some(x => Math.abs(t - x) < .7) ? .06 : .4;
  bedSet('hiss', calla ? .0008 : .003, n, tc); for (const k in AMB_TN) bedSet(k, AMB_TN[k][P] ?? 0, n, tc); }
