/* =====================================================================
   EL MAÑANA NUNCA MUERE · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de Lina (temaLinaMN): fa mayor, 4/4, ♩ = 84. Su motivo de siempre (fa · la · do · si♭ · la · fa: el de motivoTP('lina'), un tono
     más abajo) vuelto canción de ocho compases: el motivo y su respuesta, el motivo otra vez estirándose hasta el re, una pregunta que se
     queda en el do, y la contestación desde arriba (fa agudo que baja) hasta volver a casa, donde una caja de música repite el motivo
     como un eco. Tres maneras: en caja de música sola (o.box: el hotel, la foto, el cartel), en pizzicato con una melodía suave (por
     defecto: el título, el autobús, la plaza, el desayuno) y entero (o.lleno: bajo, escobillas, cuerdas y la melodía doblada: los aviones);
   · el hilo musical de Sinergia (hiloMusicalMN): una bossa de ascensor en do mayor a 96 (la negra dura lo que un sello: 0,625 s), con su
     órgano barato, su caja de ritmos de juguete y un vibráfono un poco desafinado. En bucle. Se atasca con los aviones (o.atasca) y el
     lunes alguien lo apaga para siempre (megaOffMN);
   · los sellos (sellosMN): tres mil a la vez cada 0,625 s son el pulso de la planta 30; el reloj de fichar (clacMN) cada 1,25 s lo es
     del vestíbulo. Los dos van a compás con el hilo musical;
   · el pulso de la Copia (pulsoCopiaMN): cinco golpes de chapa con eco, uno cada 1,8 s, sobre un pedal de sierra en re grave;
   · foley: el ding-dong de megafonía, el tubo neumático, la silla de Dirección, los pliegues, los aviones, la ventana, el enchufe, el «cuec».
   Las marcas de tiempo son las de src/07_dialogos.js (MN*.marca); los instantes exactos de cada sonido están en SON_MN (las escenas
   pueden leerlos: `typeof SON_MN !== 'undefined'`). Volumen: −14,7 (los aviones) a −16,6 LUFS por capítulo; el hotel, la ventana y el
   tejado, más bajos (−17 a −18,6). El compresor del motor lo iguala casi todo por arriba: lo que tiene que sonar pequeño se escribe con
   v muy por debajo (por debajo del umbral, bajar v a la mitad son 6 dB; por encima, apenas 1), y lo grande lo es por lo que suma
   (bajo, escobillas, cuerdas, octavas), no por subirle v. Lo que sale de un silencio suena fuerte aunque sea una sola nota.
   Silencios del guion: de SON_MN.silencio a SON_MN.enchufa (el reloj desenchufado: ni hilo musical ni clacs), de MNOFI.giran a
   SON_MN.vuelven (tres mil sellos parados: solo la silla, la megafonía y un pedal grave) y MNVEN.piensa (ni música ni casi aire).
   ===================================================================== */
/* ---------- instrumentos ---------- */
/* ruido en bucle con envolvente recta, para lo que dura más de un segundo (el búfer de ruido del motor dura 3 s y noiseHit no lo repite):
   o = {type, f, f2, q, vol, vol2 (el volumen al final del tramo sostenido), atk, rel, brown, dest} */
function ruidoMN(at, dur, o) { const ac = AU.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), atk = Math.min(o.atk ?? .05, dur * .8), rel = Math.min(o.rel ?? .2, dur - atk);
  s.buffer = o.brown ? AU.brown : AU.white; s.loop = true; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f, at); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, at + dur); f.Q.value = o.q ?? 1;
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(o.vol, at + atk); g.gain.linearRampToValueAtTime(o.vol2 ?? o.vol, at + dur - rel); g.gain.linearRampToValueAtTime(0, at + dur);
  s.connect(f); f.connect(g); g.connect(o.dest || AU.bS); s.start(at, hsh(at, 7) * 2); s.stop(at + dur + .05); }
/* una cuerda pellizcada: triángulo que cae, su octava y el dedo */
function pizzMN(n, at, v = 1, dur = .32) { const f = NT(n); tone(f, at, dur, .085 * v, 'triangle', null, AU.bM, .003); tone(f * 2, at, dur * .45, .02 * v, 'sine', null, AU.bM, .003);
  noiseHit(at, .012, { type: 'bandpass', f: Math.min(5200, f * 5), q: 2, vol: .012 * v, dest: AU.bM }); }
/* la voz que canta la melodía: entra blanda y el vibrato le llega tarde */
function cantaMN(n, at, dur, v = 1, type = 'triangle') { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain(), d = Math.max(.1, dur), pk = .04 * v;
  oscW(o, type); o.frequency.value = NT(n); vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, at); vg.gain.setValueAtTime(0, at + Math.min(.16, d * .5)); vg.gain.linearRampToValueAtTime(9, at + d); vib.connect(vg); vg.connect(o.detune);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .03); g.gain.setValueAtTime(pk, at + Math.max(.04, d * .78)); g.gain.linearRampToValueAtTime(0, at + d + .05);
  o.connect(g); g.connect(AU.bM); o.start(at); vib.start(at); o.stop(at + d + .1); vib.stop(at + d + .1); }
/* las cuerdas: dos sierras por nota, un poco desafinadas, por un filtro que las redondea. o = {atk, rel, f, v0 (entra ya sonando: 0…1)} */
function cuerdasMN(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), atk = Math.min(o.atk ?? .28, dur * .9), d = Math.max(atk + .02, dur), rel = o.rel ?? .45, pk = .0115 * v;
  lp.type = 'lowpass'; lp.frequency.value = o.f ?? 2300; lp.Q.value = .5; g.gain.setValueAtTime(pk * (o.v0 ?? 0), at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + rel); lp.connect(g); g.connect(AU.bM);
  for (const n of ns) for (const dt of [-8, 7]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = NT(n); os.detune.value = dt; os.connect(lp); os.start(at); os.stop(at + d + rel + .05); } }
/* ---------- el tema de Lina ---------- */
const LINA_MN = (() => { const F = [65, 69, 72], C = [64, 67, 72], Dm = [65, 69, 74], Bb = [65, 70, 74], C7 = [64, 70, 72];
  return { q: 60 / 84, forma: [0, 1, 2, 3, 4, 5, 6, 7], eco: [89, 93, 96, 94, 93, 89],
    /* [corchea dentro del tema (8 por compás), nota, corcheas] */
    mel: [[0, 77, 1], [1, 81, 1], [2, 84, 1], [3, 82, 1], [4, 81, 2], [6, 77, 2],             /* 0 · fa: el motivo */
      [8, 79, 1], [9, 81, 1], [10, 82, 1], [11, 81, 1], [12, 79, 2], [14, 72, 2],               /* 1 · do/mi: la respuesta, que suspira */
      [16, 77, 1], [17, 81, 1], [18, 86, 1], [19, 84, 1], [20, 81, 2], [22, 77, 2],             /* 2 · re menor: el motivo se estira hasta el re */
      [24, 79, 1], [25, 82, 1], [26, 86, 1], [27, 84, 5],                                        /* 3 · si♭ → do: la pregunta, que se queda arriba */
      [32, 89, 3], [35, 88, 1], [36, 86, 2], [38, 84, 2],                                        /* 4 · fa/la: la contestación, desde el fa agudo */
      [40, 86, 3], [43, 84, 1], [44, 82, 2], [46, 81, 2],                                        /* 5 · si♭: un escalón más abajo */
      [48, 79, 1], [49, 81, 1], [50, 82, 1], [51, 86, 1], [52, 84, 3], [55, 76, 1],             /* 6 · sol menor → do7 */
      [56, 77, 8],                                                                               /* 7 · fa: en casa (y el eco del motivo en la caja de música) */
      [64, 89, 3], [67, 88, 1], [68, 86, 2], [70, 84, 1], [71, 88, 1]],                         /* 8 · la contestación con su cadencia dentro (fa/la · si♭ · do7): para cerrar en dos compases */
    /* por compás, cuatro negras de [bajo, tríada] */
    arm: [[[41, F], [41, F], [36, F], [36, F]], [[40, C], [40, C], [36, C], [36, C]], [[38, Dm], [38, Dm], [33, Dm], [33, Dm]], [[34, Bb], [34, Bb], [36, C], [36, C]],
      [[45, F], [45, F], [41, F], [41, F]], [[46, Bb], [46, Bb], [41, Bb], [41, Bb]], [[43, Bb], [43, Bb], [36, C7], [36, C7]], [[41, F], [41, F], [36, F], [41, F]],
      [[45, F], [45, F], [46, Bb], [36, C7]]] }; })();
/* opciones: box (caja de música sola) · lleno (bajo, escobillas, cuerdas, melodía doblada) · por defecto, pizzicato y una voz suave ·
   v · vel · forma (lista de compases; [i, n] toca solo las n primeras corcheas del compás i) · una (la forma una sola vez) ·
   mel (false: sin melodía; 'pizz': la melodía pellizcada, sin voz) · acomp (false: la melodía sola) · acordes (false: solo el bajo) ·
   cuerdas y bat (0…1: cuerdas y escobillas también en la versión de pizzicato) · caja (0…1: la melodía doblada en caja de música) · eco (false: sin el eco del compás 7) */
function temaLinaMN(E, a, b, o = {}) { const T = LINA_MN, v = o.v ?? 1, q = T.q / (o.vel ?? 1), e8 = q / 2, F = o.forma || T.forma, box = !!o.box, lleno = !!o.lleno, cu = o.cuerdas ?? (lleno ? 1 : 0), bat = o.bat ?? (lleno ? 1 : 0), caja = o.caja ?? (lleno ? .45 : 0);
  let tb = a;
  for (let k = 0; ; k++) { if ((o.una && k >= F.length) || tb >= b - .05) break; const f = F[k % F.length], i = Array.isArray(f) ? f[0] : f, nE = Array.isArray(f) ? f[1] : 8, t0 = tb, fin = Math.min(b, t0 + nE * e8), A = T.arm[i], ult = i === 7, cumbre = i === 4 || i === 8;
    const put = (d, fn) => { if (t0 + d < b - .01) E.push([t0 + d, fn]); };
    if (o.acomp !== false) for (let c = 0; c < 4 && c * 2 < nE; c++) { const [bs, ch] = A[c], d = c * q, nuevo = c === 0 || A[c - 1][1] !== ch; let len = 1; while (c + len < 4 && (c + len) * 2 < nE && A[c + len][1] === ch) len++;
      const largo = Math.min(len * q, fin - t0 - d);
      if (box) { if (c === 0) put(0, at => mbox(bs + 24, at, .3 * v)); else if (c === 2 && o.acordes !== false) put(d + .02, at => mbox(ch[1], at, .15 * v)); }
      else if (lleno && ult) { if (c === 0) put(0, at => { tri(bs, at, q * 3.6, .42 * v); tri(bs + 12, at, q * 3.2, .46 * v); cuerdasMN([bs + 12, ...ch.map(n => n - 12), ...ch, ch[0] + 12], at, q * 3.4, cu * v, { rel: 1.3 });
          bomboCB(at, .55 * v * bat); timbalRR(at, .7 * v * bat, 41); noiseHit(at, .9, { type: 'highpass', f: 5200, vol: .05 * v * bat, dest: AU.bM }); for (const n of ch) pizzMN(n + 12, at, .4 * v, .5); }); }
      else if (lleno) { const dos = c % 2 === 1;
        put(d, at => { if (!dos) { tri(bs, at, q * 1.7, .42 * v); tri(bs + 12, at, q * 1.3, .46 * v); bomboCB(at, (c ? .4 : .55) * v * bat); } else { escobillaCB(at, 1.1 * v * bat); nsnare(at, .26 * v * bat); for (const n of ch) pizzMN(n, at, .34 * v, .24); }
          nhat(at, .45 * v * bat); if (nuevo) cuerdasMN([bs + 12, ...ch.map(n => n - 12), ...ch], at, largo, cu * v, { rel: .3, v0: c ? .5 : 0 });
          if (c === 0 && (k === 0 || cumbre)) { noiseHit(at, .9, { type: 'highpass', f: 5200, vol: (cumbre ? .07 : .055) * v * bat, dest: AU.bM }); timbalRR(at, .7 * v * bat, 41); } });
        if (c * 2 + 1 < nE) put(d + e8, at => { nhat(at, .28 * v * bat); mbox(ch[c % 3] + 12, at, (cumbre ? .15 : .07) * v); }); }
      else { const dos = c % 2 === 1;
        put(d, at => { if (!dos) { pizzMN(bs, at, .7 * v, .6); pizzMN(bs + 12, at, .42 * v, .45); if (bat) nkick(at, .3 * v * bat); } else if (o.acordes !== false) { for (const n of ch) pizzMN(n, at, .42 * v, .28); if (bat) escobillaCB(at, .8 * v * bat); }
          if (cu && nuevo) cuerdasMN([...ch.map(n => n - 12), ch[2]], at, largo, .7 * cu * v, { rel: .35 }); });
        if (bat && c * 2 + 1 < nE) put(d + e8, at => nhat(at, .22 * v * bat)); } }
    if (o.mel !== false) for (const [s, n, dn] of T.mel) { if (Math.floor(s / 8) !== i) continue; const p = s % 8; if (p >= nE) continue; const dur = Math.max(.08, Math.min(dn * e8, fin - t0 - p * e8));
      if (box) { const vv = .8 * v * (.85 + .25 * hsh(s, k + 3)); put(p * e8 + hsh(k * 7.3 + s, 11) * .022, at => mbox(n, at, vv)); }
      else if (lleno) { const alto = n + 12 <= 96;   /* la octava de arriba, solo hasta el do: el fa agudo no se dobla por encima (chillaría), se arropa por debajo */
        put(p * e8, at => { lead(n, at, dur * .95, .72 * v, 'pulse'); cantaMN(n, at, dur * .95, .4 * v); cuerdasMN([n, n - 12], at, dur * .9, .75 * v, { atk: .05, rel: .2, f: 3200 }); mbox(alto ? n + 12 : n, at, caja * v * (cumbre || ult ? 1 : .8)); cantaMN(alto ? n + 12 : n - 12, at, dur * .95, (cumbre || ult ? .5 : .28) * v);
          if (cumbre || ult) lead(n - 12, at, dur * .95, .25 * v, 'pulse12'); }); }   /* en la contestación, la melodía se dobla del todo */
      else if (o.mel === 'pizz') put(p * e8, at => { pizzMN(n, at, .85 * v, .45); if (caja) mbox(n + 12, at, caja * v); });
      else put(p * e8, at => { cantaMN(n, at, dur * .94, .95 * v); pizzMN(n - 12, at, .3 * v, .3); if (caja) mbox(n + 12, at, caja * v); }); }
    if (ult && o.eco !== false && o.mel !== false) T.eco.forEach((n, j) => { if (2 + j < nE) put((2 + j) * e8 + (box ? hsh(j, 17) * .02 : 0), at => mbox(n, at, (box ? .34 : .26) * v * (1 - j * .07))); });
    tb += nE * e8; } }
/* la melodía de Lina, mal silbada (alguien ha aprendido a silbar este fin de semana): cada nota llega desde abajo y un poco desafinada, y alguna es solo aire */
function silbaMN(n, at, dur, v = 1, cents = 0, aire = false) { const ac = AU.ac, f = NT(n) * Math.pow(2, cents / 1200), d = Math.min(.95, dur);
  noiseHit(at, d, { type: 'bandpass', f, q: 9, vol: (aire ? .06 : .02) * v, atk: .04 }); if (aire) return;
  const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * .93, at); o.frequency.exponentialRampToValueAtTime(f, at + .07); o.frequency.setValueAtTime(f, at + d * .8); o.frequency.exponentialRampToValueAtTime(f * .97, at + d);
  l.frequency.value = 5.5; lg.gain.value = f * .006; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.03 * v, at + .05); g.gain.setValueAtTime(.03 * v, at + d * .7); g.gain.linearRampToValueAtTime(0, at + d);
  o.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + d + .05); l.stop(at + d + .05); }
function silbidoMN(E, a, b, v = 1) { const e8 = .37; let t = a, k = 0;
  for (const [s, n, dn] of LINA_MN.mel) { if (s >= 16 || t >= b - .2) break; const d = Math.min(dn * e8 * .9, b - t), c = (hsh(k, 51) - .45) * 80 + (n >= 84 ? -45 : 0), aire = k === 9, tt = t;   /* el do agudo se le queda bajo; una nota de la respuesta no le sale */
    E.push([tt, at => silbaMN(n + 12, at, d, v, c, aire)]); t += dn * e8 * (1 + (hsh(k, 53) - .4) * .18) + (s === 6 ? .5 : 0); k++; } }
/* ---------- el hilo musical de Sinergia ---------- */
const HILO_MN = { q: .625,
  /* do con séptima mayor · la menor 7 · re menor 7 · sol 9: [bajo, acorde] */
  ch: [[48, [64, 67, 71]], [45, [64, 67, 72]], [50, [65, 69, 72]], [43, [65, 69, 71]]],
  /* el estribillo pegajoso: [semicorchea dentro de los 4 compases (16 por compás), nota, semicorcheas] */
  mel: [[0, 76, 3], [3, 79, 3], [6, 76, 3], [10, 74, 2], [12, 72, 4], [16, 76, 3], [19, 79, 3], [22, 81, 4], [26, 79, 6],
    [32, 77, 3], [35, 81, 3], [38, 77, 3], [42, 76, 2], [44, 74, 4], [50, 74, 2], [52, 76, 2], [54, 74, 2], [56, 71, 8]] };
/* una semicorchea del hilo musical: s = cuál (dentro del bucle de 64), k = altura de la cinta (1: normal), len = cuánto se estira, t = el segundo de película (para la desafinación, que va y viene) */
function hiloPasoMN(s, at, v = 1, k = 1, len = 1, t = 0) { const H = HILO_MN, e = H.q / 4, p = s & 15, [bs, ch] = H.ch[(s >> 4) & 3], det = 7 * Math.sin(t * 2.3) + 5 * Math.sin(t * .71),
    voz = (n, dur, vol, type, d2 = 0) => { const o = tone(NT(n) * k, at, dur * len, vol * v, type, null, AU.bM, .006); o.detune.value = det + d2; };
  if (p === 0 || p === 6) voz(bs, .34, .06, 'triangle'); if (p === 8 || p === 14) voz(bs + 7, .3, .05, 'triangle');                                       /* el bajo: tónica y quinta, a la manera de la bossa */
  if (p === 0 || p === 6 || p === 10) for (const n of ch) { voz(n, p === 10 ? .5 : .26, .011, 'square', 14); voz(n + 12, .16, .004, 'square', 14); }     /* el órgano barato, un pelo alto */
  if (p === 0 && k === 1) pad(ch, at, 2.3, .3 * v);
  if (p === 0 || p === 3 || p === 6 || p === 10 || p === 13) tone(1750 * k, at, .028, .011 * v, 'square', null, AU.bM, .001);                          /* la caja de ritmos de juguete: la clave */
  if (p % 2 === 0) noiseHit(at, .035, { type: 'highpass', f: 6500, vol: (p % 4 === 2 ? .011 : .006) * v, dest: AU.bM });                                 /* las maracas */
  if (p === 0 || p === 8) tone(105 * k, at, .1, .045 * v, 'sine', 48 * k, AU.bM);                                                                         /* el bombo */
  const m = H.mel.find(([q0]) => q0 === (s & 63)); if (m) { voz(m[1], Math.max(.24, m[2] * e * .95), .03, 'sine', -16); voz(m[1] + 12, .12, .006, 'triangle', -16); } }   /* el vibráfono, un pelo bajo */
/* o.v · o.c0 (compás del bucle por el que empieza) · o.atasca (segundo en que se atasca: repite el último medio compás, lo vuelve a repetir cada vez más lento y más grave, y se para) */
function hiloMusicalMN(E, a, b, o = {}) { const v = o.v ?? 1, e = HILO_MN.q / 4, s0 = (o.c0 ?? 0) * 16, tA = o.atasca != null && o.atasca < b ? a + Math.max(8, Math.round((o.atasca - a) / (e * 8)) * 8) * e : Infinity;
  for (let j = 0; ; j++) { const t = a + j * e; if (t >= Math.min(b, tA) - .005) break; E.push([t, at => hiloPasoMN(s0 + j, at, v, 1, 1, t)]); }
  if (tA === Infinity) return; const j0 = Math.round((tA - a) / e) - 8;
  for (let j = 0; j < 8; j++) { const t = tA + j * e; E.push([t, at => hiloPasoMN(s0 + j0 + j, at, v, 1, 1, t)]); }
  let t = tA + 8 * e; for (let j = 0; j < 8; j++) { const u = j / 8, k = Math.pow(2, -1.4 * u * u - .3 * u), len = 1 + 1.6 * u, tt = t; E.push([tt, at => hiloPasoMN(s0 + j0 + j, at, v * (1 - .6 * u), k, len, tt)]); t += e * len; }
  const tf = t; E.push([tf, at => { tone(196, at, .8, .03 * v, 'triangle', 38, AU.bM); tone(247, at, .7, .02 * v, 'square', 46, AU.bM); noiseHit(at, .3, { type: 'bandpass', f: 1400, f2: 300, q: 2, vol: .02 * v, dest: AU.bM }); }]); }
/* ---------- los sellos ---------- */
/* un sello solo, bien dado: madera, goma y la mesa */
function pamMN(at, v = 1) { thump(at, .55 * v, 120); noiseHit(at, .035, { type: 'bandpass', f: 1900, q: 2.2, vol: .14 * v }); tone(520, at, .05, .05 * v, 'triangle', 330);
  noiseHit(at + .015, .07, { type: 'lowpass', f: 500, vol: .1 * v, brown: true }); noiseHit(at + .03, .08, { type: 'highpass', f: 3500, vol: .02 * v }); }
/* ¡PAM!: toda la planta a la vez (k = 0…1: cuánta gente sella). El golpe grave, tres mil maderas que no caen del todo juntas, el eco de una sala grande y, a contratiempo, el papel que pasa */
function selloSalaMN(at, v = 1, k = 1) { const w = v * k;
  tone(92, at, .22, .2 * w, 'sine', 50); noiseHit(at, .09, { type: 'lowpass', f: 700, vol: .2 * w, brown: true }); noiseHit(at + .01, .17, { type: 'bandpass', f: 380, q: .9, vol: .13 * w, brown: true }); noiseHit(at + .004, .03, { type: 'bandpass', f: 1500, q: 1.2, vol: .09 * w }); tone(330, at, .05, .03 * w, 'triangle', 220);
  for (let j = 0; j < 3; j++) noiseHit(at + .012 + j * .011, .03, { type: 'bandpass', f: 1100 + j * 350, q: 1.5, vol: .045 * w });
  noiseHit(at + .11, .28, { type: 'lowpass', f: 900, f2: 300, vol: .05 * w, brown: true, atk: .03 }); noiseHit(at + .2, .3, { type: 'bandpass', f: 600, q: .7, vol: .02 * w, atk: .05 });
  noiseHit(at + .29, .14, { type: 'highpass', f: 3200, vol: .018 * w, atk: .05 }); }
/* o.v · o.per (0,625 s) · o.para (segundo en que se van parando: cada vez menos sellos, y ya no a la vez) · o.paraDur (lo que tardan: 4,4 s) */
function sellosMN(E, a, b, o = {}) { const v = o.v ?? 1, per = o.per ?? .625, para = o.para ?? Infinity, D = o.paraDur ?? 4.4;
  for (let k = 0; ; k++) { const t = a + k * per; if (t >= b - .02) break; if (t < para) { E.push([t, at => selloSalaMN(at, v, 1)]); continue; }
    const u = (t - para) / D; if (u >= 1) break; const kk = Math.pow(1 - u, 1.6);
    E.push([t + u * .09 * (hsh(k, 5) - .3), at => selloSalaMN(at, v, kk)]); if (u > .3) E.push([t + per * (.3 + .4 * hsh(k, 7)), at => pamMN(at, .3 * v * (1 - u))]); } }
/* ---------- foley ---------- */
/* ¡CLAC!: el reloj de fichar. La palanca baja, el sello muerde la cartulina (y el armario de chapa lo canta), el muelle la devuelve y una campanilla sorda da fe */
function clacMN(at, v = 1) { noiseHit(at, .03, { type: 'bandpass', f: 2400, q: 3, vol: .16 * v }); tone(880, at, .035, .05 * v, 'square', 560);
  thump(at + .045, .6 * v, 105); noiseHit(at + .045, .05, { type: 'bandpass', f: 1300, q: 1.5, vol: .17 * v }); tone(196, at + .045, .18, .04 * v, 'triangle', 185);
  tone(1480, at + .09, .22, .018 * v, 'triangle', 1180); tone(2210, at + .09, .14, .008 * v, 'sine', 1900); for (let k = 0; k < 4; k++) noiseHit(at + .1 + k * .028, .012, { type: 'bandpass', f: 3200 - k * 300, q: 6, vol: .03 * v * (1 - k * .2) });
  tone(1760, at + .06, .25, .01 * v, 'sine'); }
/* el ding-dong de megafonía: tres notas (mi · sol · do) por un altavoz de pared, con el clic del micrófono que se abre. Dura 1,3 s */
function dingMN(at, v = 1) { noiseHit(at, .25, { type: 'bandpass', f: 1400, q: 3, vol: .03 * v, atk: .01 }); [76, 79, 72].forEach((n, k) => { const f = NT(n), a0 = at + .08 + k * .4;
    tone(f, a0, k === 2 ? 1.0 : .7, .04 * v, 'sine'); tone(f * 2, a0, .3, .012 * v, 'sine'); tone(f * 3.01, a0, .12, .005 * v, 'sine'); tone(f, a0, .35, .007 * v, 'square'); }); }
/* ¡CLIC!: alguien apaga la megafonía, que se va con un quejido descendente */
function megaOffMN(at) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(), d = .85;
  noiseHit(at, .02, { type: 'bandpass', f: 2800, q: 4, vol: .16 }); thump(at, .22, 170); tone(1300, at, .03, .035, 'square');
  o.type = 'sawtooth'; o.frequency.setValueAtTime(640, at + .02); o.frequency.exponentialRampToValueAtTime(58, at + d); bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.setValueAtTime(1500, at); bp.frequency.exponentialRampToValueAtTime(260, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.075, at + .04); g.gain.linearRampToValueAtTime(.03, at + d * .6); g.gain.linearRampToValueAtTime(0, at + d); o.connect(bp); bp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + d + .05);
  noiseHit(at + .01, .5, { type: 'bandpass', f: 1800, f2: 400, q: 2, vol: .04 }); }
/* el tubo neumático: ¡FUUUP! (la tapa, el aire que se lo lleva y el taponazo de arriba) y ¡FLOP! (baja, choca con el tope y escupe el papel) */
function fuupMN(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 1800, q: 3, vol: .06 * v }); noiseHit(at + .03, .42, { type: 'bandpass', f: 350, f2: 2600, q: 2.2, vol: .14 * v, atk: .12 }); tone(180, at + .03, .42, .03 * v, 'sine', 620);
  thump(at + .45, .3 * v, 190); noiseHit(at + .45, .04, { type: 'bandpass', f: 1100, q: 2, vol: .08 * v }); }
function flopMN(at, v = 1) { noiseHit(at, .38, { type: 'bandpass', f: 2400, f2: 380, q: 2.2, vol: .12 * v, atk: .05 }); tone(600, at, .38, .03 * v, 'sine', 170);
  thump(at + .38, .5 * v, 130); noiseHit(at + .38, .05, { type: 'bandpass', f: 900, q: 1.5, vol: .12 * v }); tone(240, at + .38, .12, .03 * v, 'triangle', 200); paperFlip(at + .5, .7 * v); }
/* la silla de Dirección rodando sobre moqueta: el peso, el roce y una rueda que chilla a cada vuelta (cada vez más despacio); al parar, el respaldo se queja */
function ruedasMN(at, dur, v = 1) { ruidoMN(at, dur, { type: 'lowpass', f: 260, vol: .12 * v, brown: true, atk: .25, rel: .35 }); ruidoMN(at, dur, { type: 'bandpass', f: 900, q: .8, vol: .012 * v, atk: .3, rel: .3 });
  for (let d = .12, k = 0; d < dur - .1; k++) { const u = d / dur; tone(1750 + hsh(k, 3) * 500, at + d, .06, .012 * v, 'sine', 2100 + hsh(k, 5) * 400); noiseHit(at + d, .02, { type: 'bandpass', f: 700, q: 3, vol: .03 * v }); d += (.2 + .16 * u) * (.85 + .3 * hsh(k, 9)); }
  creak(at + dur - .05, .5 * v); }
/* un pliegue: la hoja que se dobla, la uña que repasa el doblez y el toque en la mesa */
function pliegueMN(at, v = 1) { noiseHit(at, .1, { type: 'highpass', f: 3800, vol: .06 * v, atk: .03 }); noiseHit(at + .09, .07, { type: 'bandpass', f: 2600, f2: 5200, q: 2.5, vol: .07 * v, atk: .01 }); noiseHit(at + .17, .015, { type: 'bandpass', f: 1500, q: 3, vol: .05 * v }); }
/* escribir a boli: n trazos cortos con el ritmo de una letra de colegio */
function garabatoMN(at, n = 12, v = 1) { let d = 0; for (let k = 0; k < n; k++) { const l = .06 + .07 * hsh(k, at); noiseHit(at + d, l, { type: 'bandpass', f: 2800 + hsh(k, 13) * 1400, q: 3, vol: .035 * v, atk: .01 }); d += l + .04 + .06 * hsh(k, 15) + (k % 5 === 4 ? .12 : 0); }
  noiseHit(at + d + .05, .012, { type: 'bandpass', f: 2200, q: 4, vol: .05 * v }); }
/* una ráfaga de viento (sube y se va) */
function rafagaMN(at, dur = 3, v = 1) { ruidoMN(at, dur * .6, { type: 'bandpass', f: 380, f2: 1000, q: .7, vol: .045 * v, atk: dur * .35, rel: dur * .22 }); ruidoMN(at + dur * .42, dur * .58, { type: 'bandpass', f: 1000, f2: 420, q: .7, vol: .04 * v, atk: dur * .12, rel: dur * .4 }); }
/* un avión de papel que sale: «fffiu» */
function avionSndMN(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 900, f2: 3000, q: 1.6, vol: .06 * v, atk: .16 }); noiseHit(at + .3, .45, { type: 'bandpass', f: 3000, f2: 1400, q: 1.6, vol: .035 * v, atk: .05 }); tone(1300, at + .05, .5, .006 * v, 'sine', 2100); }
/* miles de aviones: un aleteo de papel que crece como un aplauso suave, se sostiene y se aleja */
function bandadaSndMN(at, dur, v = 1) { const env = u => sm(u / .45) * (1 - .75 * sm((u - .78) / .22));
  ruidoMN(at, dur, { type: 'bandpass', f: 2600, q: .6, vol: .024 * v, atk: dur * .45, rel: Math.min(2.5, dur * .25) }); ruidoMN(at, dur, { type: 'bandpass', f: 800, q: .7, vol: .05 * v, brown: true, atk: dur * .45, rel: Math.min(2.5, dur * .25) });
  for (let d = 0, k = 0; d < dur; k++) { const e = env(d / dur); noiseHit(at + d, .045 + .04 * hsh(k, 1), { type: 'bandpass', f: 1600 + hsh(k, 2) * 3200, q: 1.6, vol: .03 * v * (.4 + .6 * hsh(k, 3)) * (.3 + .7 * e) }); d += (.5 + hsh(k, 4)) / (4 + 40 * e); } }
/* la patada a la ventana: el golpe en el marco, el cristal que cede sin romperse (tiembla), el pestillo que salta, la bisagra, la hoja contra la fachada y el viento que entra */
function ventanaMN(at, v = 1) { whoosh(Math.max(0, at - .12), .15, .7 * v, 500, 2600); thump(at, v, 95); noiseHit(at, .07, { type: 'bandpass', f: 1300, q: .9, vol: .2 * v }); boom(at + .01, .3 * v);
  for (const [f, a, d] of [[310, .05, .5], [947, .03, .7], [1432, .022, .55], [2218, .012, .4]]) tone(f, at + .01, d, a * v, 'sine', f * .985); frameRattle(at + .04, .8 * v, 7);
  noiseHit(at + .05, .03, { type: 'bandpass', f: 3200, q: 4, vol: .1 * v }); tone(1800, at + .05, .04, .03 * v, 'square', 900); creak(at + .12, .8 * v); thump(at + .55, .3 * v, 140); frameRattle(at + .57, .4 * v, 4);
  ruidoMN(at + .2, 2.8, { type: 'bandpass', f: 500, f2: 1100, q: .8, vol: .06 * v, atk: .6, rel: 1.6 }); }
/* la patada al enchufe: el golpe, la chispa y el reloj que se apaga (un zumbido que cae y un último relé) */
function enchufeMN(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(), d = .95;
  whoosh(Math.max(0, at - .12), .15, .6 * v, 500, 2400); thump(at, .9 * v, 110); noiseHit(at, .05, { type: 'bandpass', f: 1500, q: 1, vol: .16 * v });
  for (let k = 0; k < 3; k++) noiseHit(at + .02 + k * .045, .02, { type: 'highpass', f: 4500, vol: .12 * v * (1 - k * .25) }); tone(3200, at + .02, .06, .03 * v, 'square', 800);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(100, at + .03); o.frequency.exponentialRampToValueAtTime(26, at + d); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, at); lp.frequency.exponentialRampToValueAtTime(140, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + .05); g.gain.linearRampToValueAtTime(.05 * v, at + d * .6); g.gain.linearRampToValueAtTime(0, at + d); o.connect(lp); lp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + d + .05);
  tone(400, at + .03, .55, .02 * v, 'triangle', 60); noiseHit(at + d - .05, .03, { type: 'bandpass', f: 600, q: 2, vol: .05 * v }); }
/* y Lina lo vuelve a enchufar: las clavijas, una chispita y el zumbido que sube (el ¡CLAC! va aparte, medio segundo después) */
function reenchufeMN(at, v = 1) { noiseHit(at, .025, { type: 'bandpass', f: 1700, q: 2.5, vol: .12 * v }); thump(at, .25 * v, 180); noiseHit(at + .04, .015, { type: 'highpass', f: 5000, vol: .06 * v });
  tone(30, at + .05, .5, .05 * v, 'sawtooth', 100); tone(60, at + .05, .5, .02 * v, 'triangle', 200); }
/* la campanilla de la puerta del hotel: un muelle con su badajo, cuatro toques que se apagan */
function campanillaMN(at, v = 1) { for (let k = 0; k < 4; k++) { const a0 = at + k * .17 + k * k * .012, w = v * Math.pow(.62, k); tone(2489, a0, .6, .03 * w, 'sine', 2480); tone(2489 * 2.76, a0, .25, .009 * w, 'sine'); tone(2489 * 1.5, a0, .3, .006 * w, 'sine'); noiseHit(a0, .008, { type: 'highpass', f: 6000, vol: .02 * w }); } }
/* el secamanos: el Barón sopla (un motor que arranca y aire, mucho aire) */
function soploBaronMN(at, dur = 2.8, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2000, q: 3, vol: .06 * v }); tone(170, at, dur, .022 * v, 'sawtooth', 520, AU.bS, .3);
  ruidoMN(at, dur, { type: 'bandpass', f: 700, f2: 1500, q: .5, vol: .075 * v, atk: .5, rel: .9 }); ruidoMN(at + .2, dur - .2, { type: 'highpass', f: 3800, vol: .012 * v, atk: .6, rel: .8 }); }
/* «...Cuec.»: el graznido de la Copia. Grave, gris (dos osciladores que se rozan) y con el zumbido de la red por dentro */
function cuecMN(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), d = .42;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(168, at); o.frequency.linearRampToValueAtTime(118, at + d); o2.type = 'square'; o2.frequency.setValueAtTime(173, at); o2.frequency.linearRampToValueAtTime(112, at + d);
  bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.setValueAtTime(820, at); bp.frequency.linearRampToValueAtTime(560, at + d); am.gain.value = .65; l.type = 'square'; l.frequency.value = 50; lg.gain.value = .35; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.13 * v, at + .02); g.gain.setValueAtTime(.13 * v, at + .24); g.gain.linearRampToValueAtTime(0, at + d); o.connect(bp); o2.connect(bp); bp.connect(am); am.connect(g); g.connect(AU.bS);
  for (const x of [o, o2, l]) { x.start(at); x.stop(at + d + .05); }
  tone(50, at, d + .5, .04 * v, 'sawtooth'); tone(100, at, d + .4, .02 * v, 'sine'); noiseHit(at + d * .6, .1, { type: 'highpass', f: 5000, vol: .02 * v }); }
/* ---------- el pulso de la Copia ---------- */
/* un golpe de chapa: parciales que no casan y que se vencen hacia abajo, el golpe, y dos ecos cada vez más oscuros */
function chapaMN(at, v = 1) { const f0 = 69.3;
  for (const [m, k, d] of [[1, 1, 1.5], [1.47, .5, 1.2], [2.09, .55, 1.0], [2.83, .3, .8], [3.91, .22, .6], [5.4, .12, .45], [7.7, .06, .3]]) tone(f0 * m, at, d, .07 * k * v, 'sine', f0 * m * .985);
  noiseHit(at, .06, { type: 'bandpass', f: 900, q: .8, vol: .14 * v }); noiseHit(at, .5, { type: 'lowpass', f: 500, f2: 150, vol: .1 * v, brown: true }); thump(at, .5 * v, 60);
  for (const [dt, k] of [[.37, .4], [.74, .18]]) { tone(f0, at + dt, .9, .05 * k * v, 'sine', f0 * .985); tone(f0 * 2.09, at + dt, .6, .03 * k * v, 'sine'); noiseHit(at + dt, .08, { type: 'bandpass', f: 600, q: 1, vol: .07 * k * v }); } }
/* el pedal: dos sierras en re grave que baten, por un filtro que se abre poco a poco; crece hasta b y se corta */
function pedalCopiaMN(at, dur, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(140, at); lp.frequency.linearRampToValueAtTime(330, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + Math.min(1.5, dur * .4)); g.gain.linearRampToValueAtTime(.11 * v, at + dur - .12); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(AU.bM);
  for (const f of [36.71, 36.95, 73.6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(at); o.stop(at + dur + .05); } }
/* o.n (5 golpes) · o.per (1,8 s entre golpe y golpe) · o.v. El primer golpe cae en a; el pedal dura hasta b */
function pulsoCopiaMN(E, a, b, o = {}) { const n = o.n ?? 5, per = o.per ?? 1.8, v = o.v ?? 1; E.push([a - .3, at => pedalCopiaMN(at, b - a + .3, v)]);
  for (let k = 0; k < n; k++) { const t = a + k * per; if (t < b) E.push([t, at => chapaMN(at, v * (.75 + .07 * k))]); } }
/* ---------- los instantes exactos (para las escenas) ---------- */
const SON_MN = (() => { const R = MNREL, O = MNOFI, V = MNVEN, A = MNAVI, bar = LINA_MN.q * 4, paso = HILO_MN.q, comp = paso * 2, g0 = R.vestibulo, pat = R.patada + 1.1, ench = R.enchufa + .9, g1 = ench + .5, clacs = [];
  for (let k = 0; g0 + k * comp < R.companeros - .5; k++) clacs.push(g0 + k * comp);                                         /* la cola ficha hasta que Lina grita */
  for (let k = Math.ceil((R.siguen + .25 - g0) / comp); g0 + k * comp < pat - .2; k++) clacs.push(g0 + k * comp);          /* «siguen» */
  for (let k = 0; g1 + k * comp < R.END - .1; k++) clacs.push(g1 + k * comp);                                                 /* y otra vez, enchufado */
  const kp = Math.ceil((O.sella + .5 - O.oficina) / paso), ttl = MNTTL.A + .6, tej = MNTEJ.charco - 1.8, car = MNCAR.A + .5;
  return { proClac: MNPRO.clac + .5, proClac2: MNPRO.clac2 + .6,                                                               /* los dos ¡CLAC! del prólogo */
    ttlClac: MNTTL.A + .2, ttlTema: ttl, ttlSello: ttl + 2 * bar / 1.1,                                                        /* títulos: el ¡CLAC!, la primera nota y el sello del título */
    campanilla: MNHOT.puerta + 1.2, descuelga: MNHOT.telefono + .4, tarjeta: MNBUS.tarjeta + 1.1, cuacBus: MNBUS.cuac + .3,
    relojG0: g0, clacs, patada: pat, silencio: pat + .95, enchufa: ench, relojVuelve: g1,                                      /* el vestíbulo: los ¡CLAC!, la patada al enchufe, cuándo ya no suena nada, el enchufe y el primer ¡CLAC! de vuelta */
    sellosG0: O.oficina, paso, fuup1: O.tubo + .4, flop1: O.tubo + 1.9, pam: [0, 1, 2].map(k => O.oficina + (kp + k) * paso), fuup2: O.vuelve + .3, flop2: O.vuelve + 1.9,
    paran: O.giran, ruedas: [O.silla + .3, O.silla + 2.6], boli: O.deja + 1.2, vuelven: O.no + .55,                            /* los sellos paran de golpe · la silla rueda de… a… · el boli toca la mesa · los sellos vuelven */
    nota: V.despacio + .35, escribe: V.escribe + .3, pliegues: [0, 1, 2, 3, 4].map(k => V.pliega + .35 + k * .65), paf: V.paf + .7, avion: V.vuela + .4, temaVuela: V.vuela + .9,
    aviG0: A.A, subida: A.torre - 7 * bar, atasca: A.megaf + 2.2, salen: A.salen + .2, lleno: A.torre, cumbre: A.torre + 3.5 * bar, acorde: A.torre + 4.5 * bar,   /* el tema entra pequeño · el hilo se atasca · el primer avión · el tema entero · el fa agudo (≈ MNAVI.cielo) · el acorde final */
    soplo: MNALM.sopla + .6, despegan: MNALM.sopla + 1.2, megaOff: MNLUN.apaga + .5, redoble: MNLUN.votar + 1.0,
    chapas: [0, 1, 2, 3, 4].map(k => tej + k * 1.8), cuec: MNTEJ.cuec + .3, carTema: car, carChapa: car + 4 * bar / 1.25 + .1 }; })();
/* ---------- la partitura ---------- */
function filmEventsMN() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); }, Z = SON_MN, bar = LINA_MN.q * 4, q = LINA_MN.q, comp = HILO_MN.q * 2;
  const pasos = (t, n = 3, v = .3) => S(t, n, .24, (a, k) => stepTap(a, v * (1 - k * .15), 900 + k * 60));
  /* LO DE AYER: viento frío y una quinta vacía sobre la Torre a oscuras; la cola: el hilo musical, muy bajo; el ding-dong y la megafonía; ¡CLAC!, y la cola avanza un paso */
  at(MNPRO.A + .3, a => rafagaMN(a, 3.6, .7)); at(MNPRO.torre + .2, a => { pad([38, 45], a, 6.5, .9); pad([62], a + 1.2, 4, .4); }); at(MNPRO.torre + 2.2, a => rafagaMN(a, 2.6, .5));
  hiloMusicalMN(E, MNPRO.cola, Z.ttlClac, { v: 1 }); at(MNPRO.buenos - 1.45, a => dingMN(a, .9));
  at(Z.proClac, a => clacMN(a, 1)); pasos(Z.proClac + .45); at(Z.proClac2, a => clacMN(a, 1)); pasos(Z.proClac2 + .45);
  /* TÍTULOS: ¡CLAC! (se corta el hilo musical) y el tema de Lina en pizzicato: el motivo, la respuesta y la cadencia; el sello del título cae en el uno del tercer compás */
  at(Z.ttlClac, a => clacMN(a, 1.15)); temaLinaMN(E, Z.ttlTema, MNTTL.END + .2, { forma: [0, 1, 6, 7], una: true, vel: 1.1, v: .76, cuerdas: .6, caja: .3 });
  at(Z.ttlSello, a => { pamMN(a, 1.3); noiseHit(a, .3, { type: 'lowpass', f: 300, vol: .16, brown: true }); });
  /* EL SIETE: el hotel de madrugada. Las agujas de punto de Paz; la 48 baja de puntillas; el tema de Lina en caja de música, lento: la primera mitad se queda en la pregunta («...Donde siempre»);
     la puerta y su campanilla (y un «tin» de porcelana: el guiño del Rey); la segunda mitad cuando Paz se queda sola; descuelga y llama a la centralita */
  S(MNHOT.vestibulo + .5, 5, .52, (a, k) => tone(2400 + (k % 2) * 300, a, .03, .012, 'triangle')); S(MNHOT.baja + .3, 6, .36, (a, k) => stepTap(a, .3, 1200 + (k % 2) * 150)); at(MNHOT.baja + 1.3, a => creak(a, .25));
  const h0 = MNHOT.vestibulo + .4, hb = bar / .8; temaLinaMN(E, h0, h0 + 4 * hb, { box: true, forma: [0, 1, 2, 3], una: true, vel: .8, v: .38 });
  at(MNHOT.puerta + .4, a => porcelanaRR(a, .6)); at(MNHOT.puerta + .85, a => creak(a, .5)); at(Z.campanilla, a => campanillaMN(a, 1)); at(MNHOT.puerta + 2.15, a => { doorSlam(a, .22); campanillaMN(a + .05, .35); });
  temaLinaMN(E, h0 + 5 * hb, MNHOT.END + .2, { box: true, forma: [4, 5, 6, 7], una: true, vel: .8, v: .38 });
  at(Z.descuelga, a => { noiseHit(a, .03, { type: 'bandpass', f: 1500, q: 2.5, vol: .1 }); thump(a, .12, 220); }); at(MNHOT.telefono + 1.0, a => clicCentralCB(a, .9));
  /* LÍNEA 7: el motor (lecho) y el traqueteo; la puerta; el tema en pizzicato, bajo (las presentaciones); «¿Por qué vuelves?»: se queda sin melodía; la tarjeta: nada más que el motor y un sello;
     Fermín («De sellador»): vuelve el pizzicato; la caja de atrás; un «cuac» tapado; fuera todo es gris: el acompañamiento solo, y por debajo asoma el hilo musical */
  for (let t = MNBUS.A + 1.6, k = 0; t < MNBUS.END - .5; t += 3.6 + hsh(k, 21) * 3, k++) at(t, a => { thump(a, .14, 70); frameRattle(a + .03, .22, 4); });
  at(MNBUS.suben + .2, a => puertaBusJ(a, .9)); pasos(MNBUS.suben + .9, 4, .4);
  const b0 = MNBUS.suben + 1.0; temaLinaMN(E, b0, b0 + 4 * bar, { forma: [0, 1, 2, 3], una: true, v: .95 }); temaLinaMN(E, b0 + 4 * bar, MNBUS.tarjeta - .1, { forma: [4, 5], una: true, v: .8, mel: false });
  at(Z.tarjeta, a => pamMN(a, .7)); at(MNBUS.manana + .5, a => { tone(NT(76), a, .9, .012, 'sine'); tone(NT(79), a + .4, .9, .012, 'sine'); tone(NT(72), a + .8, 1.2, .012, 'sine'); });   /* el ding-dong, de memoria */
  temaLinaMN(E, MNBUS.sellador + .2, MNBUS.caja - .1, { forma: [0, 1], una: true, v: .92 });
  at(MNBUS.caja + .5, a => { noiseHit(a, .3, { type: 'bandpass', f: 520, f2: 300, q: 1, vol: .1, brown: true, atk: .05 }); thump(a + .38, .3, 180); }); at(Z.cuacBus, a => { quack(a, .45, 250); thump(a, .12, 210); });
  temaLinaMN(E, MNBUS.gris + .2, MNBUS.END - .1, { forma: [0, 1], una: true, v: .62, vel: .9, mel: false }); at(MNBUS.gris + .3, a => pad([41, 48], a, 3.2, .8));
  hiloMusicalMN(E, Z.relojG0 - comp * 2, Z.relojG0, { v: .28, c0: 3 });
  /* EL RELOJ DE FICHAR: el hilo musical y un ¡CLAC! cada dos tiempos (1,25 s); Lina se sube al banco y grita: los clacs callan (todos la miran); «Entonces no hay circular»: siguen;
     la patada al enchufe: ¡PAF!, la chispa y el zumbido que cae. SILENCIO (ni hilo musical); el ding-dong; «once días»; Lina lo enchufa: zumbido, ¡CLAC!, y todo vuelve */
  hiloMusicalMN(E, Z.relojG0, Z.patada, { v: 1.8 }); for (const t of Z.clacs) at(t, a => clacMN(a, 1.35)); for (const t of Z.clacs) if (t < Z.patada) pasos(t + .4, 2, .22);
  at(MNREL.sube + .7, a => { thump(a, .25, 150); creak(a + .05, .5); }); at(MNREL.miran + .1, a => cloth(a, .35, .7));
  at(Z.patada - .75, a => { noiseHit(a, .25, { type: 'bandpass', f: 600, f2: 300, q: 1, vol: .1, brown: true, atk: .04 }); whoosh(a + .2, .5, .7, 400, 1800); }); at(Z.patada, a => enchufeMN(a, 1.1));
  at(MNREL.incidencia - 1.45, a => dingMN(a, .9));
  at(Z.enchufa, a => reenchufeMN(a, 1)); hiloMusicalMN(E, Z.relojVuelve, MNREL.END, { v: 1.8 }); at(MNREL.cuac2 + .3, a => quack(a, .45, 235));
  /* QUIEN FIRMA, MANDA: los sellos (uno por negra del hilo musical, que suena por debajo); el tubo: ¡FUUUP! y ¡FLOP!; los tres sellos de Fermín, a tiempo con la sala; el 7-B sube y vuelve;
     «¿Y si lo firmo yo?»: tres mil sellos PARAN DE GOLPE (y el hilo musical con ellos): un roce de tres mil cabezas, y nada. La silla llega rodando; el ding-dong; un pedal grave que crece
     mientras Lina mira el bolígrafo; lo deja en la mesa y el pedal se va. «No.»: los sellos vuelven */
  const o0 = Z.sellosG0 - Z.paso; sellosMN(E, o0, MNOFI.giran - .05, { v: 2.3 }); hiloMusicalMN(E, o0 + Z.paso, MNOFI.giran - .03, { v: 1.35 });
  at(Z.fuup1, a => fuupMN(a, 1)); at(Z.flop1, a => flopMN(a, 1)); at(MNOFI.mesa + .8, a => { cloth(a, .4, .5); creak(a + .3, .35); });
  Z.pam.forEach((t, k) => at(t, a => { pamMN(a, 1.25); tone(NT(72 + [0, 4, 7][k]), a, .2, .012, 'triangle'); })); at(Z.pam[2] + .5, a => paperFlip(a, .8));
  at(Z.fuup2, a => fuupMN(a, 1)); at(Z.flop2, a => flopMN(a, 1.1));
  at(MNOFI.giran + .12, a => { cloth(a, .4, 1.3); noiseHit(a, .3, { type: 'lowpass', f: 500, vol: .1, brown: true, atk: .08 }); });
  at(Z.ruedas[0], a => ruedasMN(a, Z.ruedas[1] - Z.ruedas[0], .45)); at(MNOFI.suSilla - 1.4, a => dingMN(a, .9));
  at(MNOFI.suSilla + .3, a => { const d = Z.boli - MNOFI.suSilla - .3; cuerdasMN([25, 32, 37], a, d, 1.1, { atk: d * .9, rel: .25, f: 420 }); tri(25, a + d * .35, d * .65, .2); });
  at(MNOFI.boli + .2, a => { cuerdasMN([79, 80], a, Z.boli - MNOFI.boli - .2, .22, { atk: 3, rel: .2, f: 1800 }); }); at(MNOFI.boli + 1.3, a => { click(a, 1.2); click(a + .16, .9); });
  at(Z.boli, a => { noiseHit(a, .02, { type: 'bandpass', f: 2300, q: 4, vol: .09 }); thump(a, .1, 260); noiseHit(a + .09, .18, { type: 'bandpass', f: 1800, q: 5, vol: .02, atk: .02 }); });
  sellosMN(E, Z.vuelven, MNOFI.END - .02, { v: 2.3 }); hiloMusicalMN(E, Z.vuelven, MNOFI.END, { v: 1.35 });
  /* LA VENTANA: solo el aire acondicionado y la máquina de café (un gorgoteo); la foto; el tema en caja de música, muy lento, hasta la pregunta («¿Qué harías mañana?»); «Una cosa. Pequeña.»
     SILENCIO mientras la 48 piensa. «...Desayunar despacio»: una nota (el fa). Lo escribe; cinco pliegues, cada uno con su nota del motivo; la ventana no se abre; ¡PAF!: «Para eso sí», y entra
     el viento; el avión sale («fffiu») y el tema, en pizzicato: el motivo entero y a casa */
  at(MNVEN.cafe + .3, a => { cafeteraJ(a, 1.7, 1.3); tone(700, a + 1.9, .1, .03, 'sine', 380); }); at(MNVEN.cafe + 2.3, a => { thump(a, .1, 240); noiseHit(a, .03, { type: 'bandpass', f: 1300, q: 2, vol: .04 }); });
  at(MNVEN.foto + .7, a => paperFlip(a, .9)); temaLinaMN(E, MNVEN.vifoto + .25, MNVEN.nose - .05, { box: true, forma: [0, 1, 2, 3], una: true, vel: .56, v: .52 });
  at(Z.nota, a => { mbox(77, a, .4); mbox(65, a + .012, .18); });
  at(Z.escribe, a => garabatoMN(a, 14, 1)); Z.pliegues.forEach((t, k) => at(t, a => { pliegueMN(a, .65); mbox([77, 81, 84, 82, 81][k], a + .09, .26); }));
  for (const d of [.4, 1.0]) at(MNVEN.noabre + d, a => { thump(a, .2, 200); noiseHit(a, .03, { type: 'bandpass', f: 1600, q: 3, vol: .08 }); frameRattle(a + .03, .5, 3); });
  at(Z.paf, a => ventanaMN(a, 1.3)); at(Z.avion, a => avionSndMN(a, 1.2)); temaLinaMN(E, Z.temaVuela, MNVEN.END + .4, { forma: [0, 7], una: true, v: .8 });
  /* TRES MIL: de vuelta entre las mesas: los sellos y el hilo musical. El de al lado coge un formulario. Con «Ver el mar» entra el tema, pequeño, y con cada deseo le crece una capa (la cuadrícula
     llega justa a MNAVI.torre): pizzicato solo · los acordes y la voz · las cuerdas y la caja de música · las escobillas. En «cadena» los sellos se van parando y la planta se llena de bolis y pliegues;
     el ding-dong y la megafonía; el hilo musical SE ATASCA y se cae; los primeros aviones; un compás de dominante que crece (redoble, timbal, la escala que sube) y, en la Torre desde fuera,
     el tema ENTERO: lo más alto del episodio. El fa agudo cae en el cielo lleno (Z.cumbre ≈ MNAVI.cielo), con la cadencia y el acorde final; el aleteo de tres mil aviones por encima */
  sellosMN(E, Z.aviG0, MNAVI.megaf, { v: .8, para: MNAVI.cadena, paraDur: 4.2 }); hiloMusicalMN(E, Z.aviG0, MNAVI.salen + 2, { v: .42, atasca: Z.atasca });
  at(MNAVI.coge + .7, a => paperFlip(a, .9)); at(MNAVI.coge + 1.3, a => garabatoMN(a, 7, .9)); at(MNAVI.marE + .1, a => pliegueMN(a, .8));
  const u0 = Z.subida; temaLinaMN(E, u0, u0 + bar, { forma: [0], una: true, v: .36, mel: 'pizz', acordes: false });
  S(u0 + q * 2, 2, q, a => { for (const n of [65, 69, 72]) pizzMN(n, a, .15, .28); });                                              /* «Aprender a silbar»: los acordes, en el tres */
  temaLinaMN(E, u0 + bar, u0 + 2 * bar, { forma: [1], una: true, v: .42 });                                                           /* «Dormir la siesta»: la voz */
  temaLinaMN(E, u0 + 2 * bar, u0 + 3 * bar, { forma: [2], una: true, v: .5, cuerdas: .5, caja: .3 });                                /* «Tener nombre»: las cuerdas y la caja de música */
  temaLinaMN(E, u0 + 3 * bar, u0 + 4 * bar, { forma: [3], una: true, v: .58, cuerdas: .7, caja: .35, bat: .6 });                       /* de mesa en mesa: las escobillas */
  temaLinaMN(E, u0 + 4 * bar, u0 + 6 * bar, { forma: [0, 1], una: true, v: .45, cuerdas: .8, caja: .5, bat: .8, mel: 'pizz' });        /* la megafonía: el tema no se va */
  for (let k = 0; k < 34; k++) { const t = MNAVI.cadena + .2 + (MNAVI.torre - .5 - MNAVI.cadena) * Math.sqrt(hsh(k, 31)), w = .25 + .3 * hsh(k, 33); at(t, a => pliegueMN(a, w)); }
  for (let k = 0; k < 14; k++) at(MNAVI.cadena + .1 + (MNAVI.salen - MNAVI.cadena) * hsh(k, 35), a => garabatoMN(a, 4 + Math.floor(hsh(k, 37) * 4), .35));
  at(MNAVI.megaf - 1.4, a => dingMN(a, .8));
  [0, .75, 1.25, 1.6, 1.88, 2.1, 2.3, 2.47, 2.62].forEach((d, k) => at(Z.salen + d, a => avionSndMN(a, 1 - k * .05))); at(MNAVI.salen + .5, a => bandadaSndMN(a, MNAVI.END - MNAVI.salen - .3, 1));
  const w0 = u0 + 6 * bar; at(w0, a => { const d = Z.lleno - w0 - .12; cuerdasMN([36, 48, 55, 60, 65, 67], a, d, 1.15, { atk: d * .97, rel: .07, v0: .08 }); redobleRR(a + q * 2, d - q * 2, .03, .6, false);
    ruidoMN(a + q * 2, d - q * 2, { type: 'highpass', f: 6000, vol: .05, atk: d - q * 2 - .04, rel: .03, dest: AU.bM }); });
  S(w0, 8, q / 2, (a, k) => { timbalRR(a, .04 + .065 * k, 36); if (k % 2 === 0) pizzMN(48, a, .2 + .07 * k, .4); });
  [67, 69, 70, 72, 74, 76].forEach((n, k) => at(w0 + (2 + k) * q / 2, a => { cantaMN(n, a, q / 2 * (k === 5 ? .62 : .9), .3 + .1 * k); pizzMN(n, a, .3 + .1 * k, .3); mbox(n + 12, a, .15 + .06 * k); }));
  temaLinaMN(E, Z.lleno, MNAVI.END + .7, { lleno: true, forma: [0, 1, 2, [3, 4], 8, 7], una: true, v: 1.05 });
  at(Z.cumbre, a => { cuerdasMN([89, 96], a, bar * .9, .5, { atk: .2, rel: .5, f: 4000 }); noiseHit(a, .9, { type: 'highpass', f: 7000, vol: .03, dest: AU.bM }); });
  /* A CONTESTAR: la plaza, de mañana: pájaros, la marcha del alcalde, tranquila; los aviones que se abren; Radio Medialuna; Próspero y su banda; todo el pueblo escribe: el motivo de Lina, en casa;
     «No me miren»: nada. El Barón sopla, los aviones despegan y el tema contesta desde arriba (la misma frase del cielo lleno, en pequeño) */
  for (let t = MNALM.A + .8, k = 0; t < MNALM.sopla; t += 1.7 + hsh(k, 41) * 2.2, k++) at(t, a => chirp(a, 1.6));
  marchaMO(E, MNALM.plaza + .3, MNALM.lola - .3, .34); for (const t of [MNALM.lee + .5, MNALM.semillas - .45, MNALM.tenernombre - .45]) at(t, a => { paperFlip(a, .9); pliegueMN(a + .15, .5); });
  at(MNALM.lola + .3, a => { noiseHit(a, .35, { type: 'bandpass', f: 1200, f2: 3200, q: 2, vol: .05 }); for (let k = 0; k < 4; k++) lead([79, 83, 86, 91][k], a + .4 + k * .13, .11, .24, 'square'); });
  motivoTP(E, 'prospero', MNALM.contestar - .15, .6); at(MNALM.contestarE - .1, a => vitoresTP(a, 1.4, .45));
  temaLinaMN(E, MNALM.contestan + .2, MNALM.nomiren - .1, { forma: [0, 7], una: true, vel: 1.1, v: .8, cuerdas: .4 });
  for (let k = 0; k < 9; k++) at(MNALM.contestan + .3 + hsh(k, 43) * 3, a => garabatoMN(a, 4 + Math.floor(hsh(k, 45) * 4), .55)); S(MNALM.contestan + 2.4, 4, .32, (a, k) => pliegueMN(a, .6 + .1 * k));
  at(Z.soplo, a => soploBaronMN(a, 3.2, .55)); at(Z.despegan, a => bandadaSndMN(a, MNALM.END - Z.despegan - .1, .45)); S(Z.despegan, 4, .22, a => avionSndMN(a, .6));
  temaLinaMN(E, Z.despegan, MNALM.END + .4, { forma: [8, 7], una: true, vel: 1.25, v: .5, cuerdas: .7, caja: .4, bat: .4 });
  /* ALBA: la terraza: pájaros, tazas; el tema en caja de música hasta la pregunta («¿cómo te llamas?»); «Lina»: su motivo, solo; SILENCIO mientras piensa; «Alba»: el tema, en pizzicato y con cuerdas,
     y a casa; un sorbo, despacio; «¿Vuelven?»: dos notas del tema de Rosa; «El que quiera»: el fa, y el eco del motivo */
  for (let t = MNDES.A + .6, k = 0; t < MNDES.END - 1; t += 2 + hsh(k, 47) * 2.6, k++) at(t, a => chirp(a, 1.4));
  for (const t of [MNDES.terraza + 1.2, MNDES.terraza + 2.7, MNDES.lee - .9, MNDES.sola + 2.2, MNDES.hora + 3.3, MNDES.corriendo + 1.9]) at(t, a => tintineoCB(a, .4));
  at(MNDES.avion + .6, a => { paperFlip(a, .9); pliegueMN(a + .2, .6); pliegueMN(a + .55, .5); });
  const d0 = MNDES.terraza + .6; temaLinaMN(E, d0, d0 + 4 * hb, { box: true, forma: [0, 1, 2, 3], una: true, vel: .8, v: .52 });
  temaLinaMN(E, MNDES.linea + .15, MNDES.piensa, { box: true, forma: [0], una: true, vel: .9, v: .52 });
  temaLinaMN(E, MNDES.alba + .45, MNDES.sorbo + .4, { forma: [0, 1, 6, 7], una: true, v: .75, cuerdas: .6, caja: .35 });
  at(MNDES.sorbo + .8, a => { noiseHit(a, .55, { type: 'bandpass', f: 1700, f2: 2700, q: 3, vol: .035, atk: .2 }); tone(150, a + .7, .13, .04, 'sine', 85); noiseHit(a + .7, .09, { type: 'lowpass', f: 520, vol: .08, brown: true, atk: .02 }); });
  at(MNDES.sorbo + 1.9, a => tintineoCB(a, .55));
  at(MNDES.vuelven - .2, a => { mbox(72, a, .5); mbox(77, a + .68, .5); pad([53, 57, 60], a, 3, .5); });
  temaLinaMN(E, MNDES.quiera + .9, MNDES.END + .1, { forma: [7], una: true, vel: 1.2, v: .6, cuerdas: .5 });
  /* LUNES: el hilo musical y el ding-dong, como siempre; «...una jornada...» ¡CLIC!: alguien apaga la megafonía y el hilo musical SE ACABA PARA SIEMPRE. Los ¡CLAC!, sueltos, sin compás;
     alguien silba (mal) la canción de Lina; piensan; «¿Qué es votar?»: un redoble de caja pequeño, que se corta con el plano */
  hiloMusicalMN(E, MNLUN.A + .3, Z.megaOff, { v: 1.25 }); at(MNLUN.buenos - 1.45, a => dingMN(a, .9)); at(Z.megaOff, a => megaOffMN(a));
  for (const t of [MNLUN.cola + 1.2, MNLUN.buenos + 1.9, MNLUN.buenos + 3.4, MNLUN.quiero + 1.1, MNLUN.nose + 1.2, MNLUN.votarlo + 1.0]) { at(t, a => clacMN(a, 1)); pasos(t + .45, 2, .22); }
  silbidoMN(E, Z.megaOff + 1.3, MNLUN.piensan - .2, .3);
  at(Z.redoble, a => redobleRR(a, MNLUN.END - Z.redoble - .06, .03, 1, false));
  /* EL TEJADO: viento; el goteo del tóner; el pulso de la Copia (cinco golpes de chapa: el segundo, con el charco; el cuarto, con el pico) sobre su pedal, que se corta; y, del silencio, «...Cuec.» */
  at(MNTEJ.A + .2, a => rafagaMN(a, 3.2, .7)); at(MNTEJ.charco + .6, a => rafagaMN(a, 3, .4)); at(MNTEJ.cuecE - .4, a => rafagaMN(a, 1.6, .4));
  for (const t of [MNTEJ.tejado + .9, MNTEJ.tejado + 2.5, MNTEJ.charco + .5, MNTEJ.charco + 1.4, MNTEJ.charco + 2.9, MNTEJ.pico + .9, MNTEJ.cuec + 2.0]) at(t, a => { tone(640, a, .1, .045, 'sine', 300); tone(1280, a + .01, .05, .012, 'sine'); });
  pulsoCopiaMN(E, Z.chapas[0], MNTEJ.cuec - .1, { v: .35 }); at(Z.cuec, a => cuecMN(a, .9));
  /* CARTEL: el tema en caja de música (el motivo, la respuesta, la cadencia y a casa) y, donde iría el compás siguiente, un golpe de la chapa de la Copia */
  temaLinaMN(E, Z.carTema, Z.carChapa, { box: true, forma: [0, 1, 6, 7], una: true, vel: 1.25, v: .42 });
  at(Z.carChapa, a => { chapaMN(a, .6); pedalCopiaMN(a, 2.6, .45); });
  return E; }
function filmAudioInitMN() { AU.vol = 2.9; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('aire', AU.brown, 'bandpass', 480, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7);
  auBed('motor', AU.brown, 'lowpass', 150, .8); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('plaza', AU.brown, 'bandpass', 380, .7); auBed('agua', AU.white, 'bandpass', 1800, .5);
  /* dos lechos con altura: el zumbido de los fluorescentes y de la máquina de café (100 Hz y sus armónicos) y el motor del autobús (dos sierras graves por un filtro, con su traqueteo) */
  const tonal = (name, fs, type, lpf, lfo) => { const g = ac.createGain(), lp = ac.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = lpf; lp.connect(g); g.connect(AU.amb);
    for (const [f, k] of fs) { const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = f; og.gain.value = k; o.connect(og); og.connect(lp); o.start(0);
      if (lfo) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = lfo; lg.gain.value = f * .04; l.connect(lg); lg.connect(o.frequency); l.start(0); } }
    AU.bedL[name] = { g, fl: lp }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 'sine', 2000); tonal('motorT', [[46, 1], [69.4, .6], [92.5, .35]], 'sawtooth', 240, 7.3); }
/* dónde estamos: calle (la Torre al alba) · vestibulo · apagado (el reloj desenchufado) · tit · hotel · bus · oficina · quietos (los sellos parados) · cafe · piensa · cafeAbierta (la ventana,
   de una patada) · oficinaAbierta · torre (desde fuera, al atardecer) · plaza · terraza · lunes (sin megafonía) · tejado · fin */
function lugarMN(t) { const Z = SON_MN, L = [[MNPRO.cola, 'calle'], [Z.ttlClac, 'vestibulo'], [MNTTL.END, 'tit'], [MNHOT.END, 'hotel'], [MNBUS.END, 'bus'], [Z.patada, 'vestibulo'], [Z.enchufa, 'apagado'], [MNREL.END, 'vestibulo'],
    [MNOFI.giran, 'oficina'], [Z.vuelven, 'quietos'], [MNOFI.END, 'oficina'], [MNVEN.piensa, 'cafe'], [MNVEN.despacio, 'piensa'], [Z.paf, 'cafe'], [MNVEN.END, 'cafeAbierta'], [MNAVI.torre, 'oficinaAbierta'], [MNAVI.END, 'torre'],
    [MNALM.END, 'plaza'], [MNDES.END, 'terraza'], [Z.megaOff, 'vestibulo'], [MNLUN.END, 'lunes'], [MNTEJ.END, 'tejado']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo; en los tres silencios (el enchufe, los sellos parados, la 48 pensando) se van casi del todo, y deprisa */
const AMB_MN = { room: { vestibulo: .03, lunes: .028, apagado: .005, hotel: .028, bus: .01, oficina: .02, quietos: .005, cafe: .012, piensa: .004, cafeAbierta: .01, oficinaAbierta: .02 },
  aire: { vestibulo: .012, lunes: .012, oficina: .035, quietos: .006, cafe: .015, piensa: .004, cafeAbierta: .012, oficinaAbierta: .025 },
  zumbido: { vestibulo: .005, lunes: .003, oficina: .006, quietos: .0015, cafe: .005, piensa: .0015, cafeAbierta: .004, oficinaAbierta: .005 },
  viento: { calle: .006, bus: .003, cafeAbierta: .008, oficinaAbierta: .006, torre: .01, tejado: .008 }, calle: { calle: .03, cafeAbierta: .008, oficinaAbierta: .006, torre: .02, lunes: .004 },
  motor: { bus: .05 }, motorT: { bus: .015 }, gente: { plaza: .03, terraza: .02 }, plaza: { plaza: .03, terraza: .015 }, agua: { plaza: .008, terraza: .003 } };
function filmBedsMN(t, n) { const P = lugarMN(t), Z = SON_MN, cerca = x => Math.abs(t - x) < .7, tc = cerca(Z.patada) || cerca(MNOFI.giran) || cerca(MNVEN.piensa) || cerca(Z.megaOff) ? .05 : .4, calla = P === 'apagado' || P === 'quietos' || P === 'piensa';
  bedSet('hiss', calla ? .001 : .003, n, tc); for (const k in AMB_MN) bedSet(k, AMB_MN[k][P] ?? 0, n, tc); }
