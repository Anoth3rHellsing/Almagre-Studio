/* =====================================================================
   ROSCÓN ROYALE · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el minué del Rey (temaReyRR): re menor, 3/4, ♩ = 96. Ocho compases, A-A', sobre la cadencia andaluza (rem · do · sib · la): la cabeza
     «re — la sib la» y su eco un tono más abajo «do — sol la sol», una escala que baja y la pregunta en la dominante; la segunda vez, la
     respuesta «re · la · re». Tres maneras: en caja de música sola (o.box: la figurita; frágil, de vez en cuando un diente de la caja falla),
     en clave (por defecto: una cuerda pellizcada, bajo en el uno, acordes en el dos y el tres y un redoble suave de caja) y como marcha real
     (o.real: el mismo tema en 4/4 con el órgano de la Junta, timbales en re y la, caja de marcha y trompetas). En re mayor con o.mayor (el
     final). o.rigido (0…1) lo va cuadrando para el 6 de enero (bis): trompetas cuadradas, notas secas, la caja en corcheas iguales y un tic
     de máquina de escribir; o.burlon es la marcha de puntillas (la torre);
   · «Doce campanadas» (jefeRR): la música de la pelea. Recreativa de 16 bits (bombo, caja, charles, bajo cuadrado) sobre la misma cadencia
     del minué, construida por tramos entre campanada y campanada: en cada tramo se ajusta el tempo para que la siguiente campanada caiga en
     el uno o en el tres, el último medio compás es un redoble sobre la dominante que desemboca en ella, y la música le deja un hueco (un
     tiempo entero mientras el ¡TING! es diminuto, medio cuando ya suena por la radio, ninguno cuando es una campana). Cada tramo suma una
     capa (charles y caja tras la primera, el arpegio tras la segunda, el minué deformado tras la tercera (con la radio de Lola), el contracanto, las semicorcheas, la octava) y sube medio tono cada cuatro campanadas. Entre la once
     y la doce todo se para menos un pedal agudo en si, la dominante que la campana grande (en mi, como el ¡TING!) resuelve. Suena en mi menor;
   · el tictac (tictacRR): dos clics de madera alternos, 120 por minuto, debajo de toda la plaza. tictacParaRR lo corta (PARA_RR es el segundo
     del último tic; el «cloc» del mecanismo que se traba cae 0,22 s después, justo en RRROY.paran, y después, nada). tictacVuelveRR: cuerda, un «clac» y otra vez;
   · las doce campanadas (tingSndRR): el mismo ¡TING! de reloj de bolsillo (un seno a 2637 Hz) al que se le va sumando el pueblo: la radio de
     Lola (3), los teléfonos de todas las casas (6), la sirena del puerto y una campana que asoma (9) y, en la doce, una campana de verdad;
   · la canción de cumpleaños de Pipa (cumpleRR): original, en re mayor y 4/4 (un arpegio que sube y saluda): no es la tradicional;
   · reutilizados: el tema de espías de Ramiro (y su versión de casino, casinoRR: contrabajo que camina, escobillas con swing, vibráfono y
     trompeta con sordina), el órgano de la Junta, la marcha del alcalde, la marcha de A.L.M.A. (dormida: almaLentaRR), el tema de Rosa, el
     vals del Conde, los motivos de cada personaje;
   · foley: la cuerda de la corona, los cascos y el relincho de bisagra de la silla, el cuero, la coz, los cajones, el tampón del decreto,
     el haba, la porcelana, los bandos, las agujas de la torre, el clac sin campana, la baraja.
   Las marcas de tiempo son las de src/07_dialogos.js (RR*.marca). Volumen: −14 a −16 LUFS por sección; el Club, A.L.M.A., el hotel, la torre
   y la bóveda más bajos; silencios del guion: RRROY.abre, de PARA_RR a RRROY.decreto2 (ni tictac ni música: solo viento), RRBIS.cuando,
   RRPAZ.cajon, RRTOR.nada y de RRCOR.artaban a la campanada doce.
   ===================================================================== */
/* el segundo del último tic (el «cloc» del mecanismo cae 0,22 s después, en RRROY.paran, donde la escena clava la aguja de la torre) y el segundo en que vuelven los relojes */
const PARA_RR = RRROY.paran - .2, VUELVE_RR = RRCOR.relojes + .2;
/* ---------- instrumentos ---------- */
/* el clave: dos cuerdas pellizcadas casi al unísono (pulsos que caen), su octava y el golpe de la púa */
function claveRR(n, at, dur = .3, v = 1) { const f = NT(n), d = Math.max(.16, dur * 1.8) + .35;
  tone(f, at, d, .075 * v, 'pulse12', null, AU.bM, .002); tone(f * 1.003, at, d * .9, .035 * v, 'pulse', null, AU.bM, .002); tone(f * 2, at, Math.min(.3, d * .5), .024 * v, 'sawtooth', null, AU.bM, .002); tone(f * 4.01, at, .06, .009 * v, 'square', null, AU.bM, .002);
  noiseHit(at, .01, { type: 'highpass', f: 5200, vol: .016 * v, dest: AU.bM }); }
/* un timbal afinado (re o la) */
function timbalRR(at, v = 1, n = 50) { const f = NT(n); tone(f, at, .75, .2 * v, 'sine', f * .93, AU.bM, .004); tone(f * 1.5, at, .3, .05 * v, 'sine', null, AU.bM, .004); tone(f * 2, at, .16, .03 * v, 'triangle', null, AU.bM, .004);
  noiseHit(at, .09, { type: 'lowpass', f: 520, vol: .12 * v, brown: true, dest: AU.bM }); }
/* la trompeta de la marcha: sierra con su octava grave cuadrada; con cuad (0…1) se vuelve cuadrada del todo */
function trompetaRR(n, at, dur, v = 1, cuad = 0) { if (cuad < 1) lead(n, at, dur, .5 * v * (1 - cuad), 'sawtooth'); if (cuad > 0) lead(n, at, dur, .4 * v * cuad, 'square'); lead(n - 12, at, dur, .2 * v, 'square'); }
/* un redoble de caja que crece de v0 a v1 (con remate, si fin) */
function redobleRR(at, dur, v0 = .2, v1 = .8, fin = true) { const n = Math.max(2, Math.round(dur * 22));
  for (let k = 0; k < n; k++) { const u = k / n, w = v0 + (v1 - v0) * u * u; noiseHit(at + k * dur / n, .05, { type: 'highpass', f: 1700, vol: .01 + .075 * w, dest: AU.bM }); }
  if (fin) { nsnare(at + dur, 1.2 * v1); nkick(at + dur, v1); } }
/* de re menor a re mayor: fa → fa#, sib → si, do → do# */
const aMayorRR = n => [0, 5, 10].includes(n % 12) ? n + 1 : n;
/* ---------- el minué del Rey ---------- */
const MINUE_RR = { q: 60 / 96, forma: [0, 1, 2, 3, 4, 5, 6, 7], dom: [45, [57, 61, 64]],
  /* en 3/4: [corchea dentro de los 8 compases (6 por compás), nota, corcheas] */
  mel: [[0, 86, 2], [2, 81, 1], [3, 82, 1], [4, 81, 2], [6, 84, 2], [8, 79, 1], [9, 81, 1], [10, 79, 2], [12, 82, 1], [13, 81, 1], [14, 79, 1], [15, 77, 1], [16, 76, 1], [17, 74, 1], [18, 73, 2], [20, 76, 2], [22, 81, 2],
    [24, 86, 2], [26, 81, 1], [27, 82, 1], [28, 81, 2], [30, 84, 2], [32, 79, 1], [33, 81, 1], [34, 79, 2], [36, 82, 1], [37, 81, 1], [38, 79, 1], [39, 77, 1], [40, 76, 1], [41, 73, 1], [42, 74, 2], [44, 69, 2], [46, 74, 2]],
  /* la marcha real, en 4/4 (8 corcheas por compás): la misma cabeza con dos golpes de trompeta de cola */
  marcha: [[0, 86, 2], [2, 81, 1], [3, 82, 1], [4, 81, 2], [6, 81, 1], [7, 81, 1], [8, 84, 2], [10, 79, 1], [11, 81, 1], [12, 79, 2], [14, 79, 1], [15, 79, 1], [16, 82, 1], [17, 81, 1], [18, 79, 1], [19, 77, 1], [20, 76, 2], [22, 74, 2],
    [24, 73, 2], [26, 76, 2], [28, 81, 3], [31, 81, 1], [32, 86, 2], [34, 81, 1], [35, 82, 1], [36, 81, 2], [38, 81, 1], [39, 81, 1], [40, 84, 2], [42, 79, 1], [43, 81, 1], [44, 79, 2], [46, 79, 1], [47, 79, 1],
    [48, 82, 1], [49, 81, 1], [50, 79, 1], [51, 77, 1], [52, 76, 2], [54, 73, 2], [56, 74, 2], [58, 69, 2], [60, 74, 4]],
  /* [bajo, tríada] por compás: rem · do · sib · la | rem · do · solm (→ la) · rem */
  menor: [[50, [62, 65, 69]], [48, [60, 64, 67]], [46, [58, 62, 65]], [45, [57, 61, 64]], [50, [62, 65, 69]], [48, [60, 64, 67]], [43, [58, 62, 67]], [50, [62, 65, 69]]],
  /* en re mayor: re · la7 · sol · la | re · la7 · sol (→ la) · re */
  mayor: [[50, [62, 66, 69]], [45, [61, 64, 67]], [43, [59, 62, 67]], [45, [57, 61, 64]], [50, [62, 66, 69]], [45, [61, 64, 67]], [43, [59, 62, 67]], [50, [62, 66, 69]]] };
/* opciones: box (caja de música sola; roto = probabilidad de que falle una nota; bajo: false sin la nota grave del uno) · real (marcha en 4/4;
   rigido 0…1, burlon) · cuerdas (0…1: en clave, un acorde tenido por compás) · mayor · v · vel · forma (lista de compases, p. ej. [0, 1, 2, 3, 6, 7]) · una (la forma una sola vez, sin repetir) */
function temaReyRR(E, a, b, o = {}) { const v = o.v ?? 1, real = !!o.real, per = real ? 8 : 6, q = MINUE_RR.q / (o.vel ?? 1), e8 = q / 2, L = e8 * per, CH = o.mayor ? MINUE_RR.mayor : MINUE_RR.menor, M = o.mayor ? aMayorRR : (n => n),
    F = o.forma || MINUE_RR.forma, MEL = real ? MINUE_RR.marcha : MINUE_RR.mel, rg = clamp(o.rigido ?? 0), bur = !!o.burlon, roto = o.roto ?? .07;
  for (let bar = 0; ; bar++) { if (o.una && bar >= F.length) break; const t0 = a + bar * L; if (t0 >= b - .05) break; const i = F[bar % F.length], [bs, ch] = CH[i], cad = i === 6, put = (d, f) => { if (t0 + d < b - .01) E.push([t0 + d, f]); };
    if (o.box) { if (o.bajo !== false) put(0, at => mbox(bs + 12, at, .3 * v)); }
    else if (real) {
      for (const h of [0, 1]) { const [b2, c2] = cad && h ? MINUE_RR.dom : [bs, ch], d0 = h * q * 2, bn = b2 - 12 + (h && !cad ? 7 : 0);
        /* de puntillas: tuba y acordes secos · si no: el órgano de la Junta (más corto cuanto más rígido), el bajo y los timbales en el uno y el tres */
        if (bur) { put(d0, at => tri(bn, at, q * .45, .9 * v)); put(d0 + q, at => { for (const n of c2) lead(n, at, q * .3, .14 * v, 'square'); }); }
        else put(d0, at => { organ(c2, at, q * 2 * (1.02 - .55 * rg), .5 * v); tri(bn, at, q * (1.6 - rg), .8 * v); timbalRR(at, (h ? .55 : .85) * v, h ? 45 : 50); }); }
      /* la caja: de marcha (uno, dos, tres-y-a, cuatro) a máquina (corcheas iguales) */
      for (const s of rg > .6 ? [0, 2, 4, 6, 8, 10, 12, 14] : [0, 4, 8, 10, 11, 12, 14]) put(s * e8 / 2, at => nsnare(at, (s % 4 ? .28 : .42) * v * (bur ? .6 : 1)));
      if (rg > 0) for (let k = 0; k < 8; k++) put(k * e8, at => tone(1760, at, .02, .016 * rg * v, 'square', null, AU.bM)); }
    else {
      put(0, at => { tri(bs, at, q * 1.3, .55 * v); claveRR(bs, at, q, .5 * v); if (o.cuerdas) pad(ch, at, cad ? q * 2.2 : L * 1.05, o.cuerdas * v); }); if (o.cuerdas && cad) put(q * 2, at => pad(MINUE_RR.dom[1], at, q * 1.1, o.cuerdas * v));
      for (const k of [1, 2]) { const c2 = cad && k === 2 ? MINUE_RR.dom[1] : ch; put(k * q, at => { for (const n of c2) claveRR(n, at, q * .5, .3 * v); if (cad && k === 2) tri(45, at, q * .8, .5 * v); }); }
      /* el redoble suave: cuatro toques en el tres (y uno en el uno) */
      put(0, at => nsnare(at, .16 * v)); put(q * 2, at => { for (let k = 0; k < 4; k++) noiseHit(at + k * e8 / 2, .04, { type: 'highpass', f: 1800, vol: (.014 + .007 * k) * v, dest: AU.bM }); }); }
    for (const [s, n, d] of MEL) { if (Math.floor(s / per) !== i) continue; const p = s % per, nn = M(n);
      if (o.box) { /* frágil: cada nota llega con su retraso, y de vez en cuando un diente no encuentra su púa (nunca la primera del compás ni, salvo en la caja rota, la cabeza del tema) */
        const dd = p * e8 + hsh(bar * 7.3 + s, 11) * .028, falla = p !== 0 && (bar >= 2 || roto >= .2) && hsh(bar * 13.7 + s, 5) < roto, vv = .8 * v * (.82 + .3 * hsh(s, bar + 3));
        put(dd, falla ? (at => { noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 5, vol: .016 * v, dest: AU.bM }); tone(NT(nn) * .97, at, .05, .006 * v, 'sine', null, AU.bM); }) : (at => mbox(nn, at, vv))); }
      else if (real) { const dur = Math.max(.05, Math.min(d * e8 * (bur ? .42 : .9 - .38 * rg), b - t0 - p * e8));
        put(p * e8, at => { trompetaRR(nn - 12, at, dur, v, rg); lead(nn, at, dur, (bur ? .16 : .12 * (1 - rg)) * v + .0001, bur ? 'square' : 'sawtooth'); }); }
      else { /* en clave, la cabeza lleva su mordente (nota · vecina de arriba · nota) */ const mor = p === 0 && d >= 2 && (i % 4) < 2, sup = M(n + 2);
        put(p * e8, at => { if (mor) { claveRR(nn, at, .05, .9 * v); claveRR(sup, at + .065, .05, .7 * v); claveRR(nn, at + .13, d * e8 - .13, v); } else claveRR(nn, at, d * e8, v); claveRR(nn - 12, at, d * e8, .45 * v); }); } } } }
/* ---------- «Doce campanadas»: la música de la pelea ---------- */
const JEFE_RR = { q: .4, bajo: [0, 0, 12, 0, 0, 12, 0, 7],
  /* todo está escrito en re menor (como el minué) y suena un tono más arriba, en mi menor: el ¡TING! del reloj (2637 Hz) es un mi, y la campana grande también;
     así la campanada es la tónica al principio, la séptima mayor del acorde de espías cuando sube a fa menor y la séptima cuando acaba en fa# menor */
  tono: 2,
  /* rem · do · sib · la: [bajo, tríada] */
  ch: [[38, [62, 65, 69]], [36, [60, 64, 67]], [34, [58, 62, 65]], [33, [57, 61, 64]]],
  /* el minué, deformado: [corchea dentro de 4 compases de 4/4, nota, corcheas] */
  riff: [[0, 86, 2], [2, 81, 1], [3, 82, 1], [4, 81, 2], [6, 77, 1], [7, 81, 1], [8, 84, 2], [10, 79, 1], [11, 81, 1], [12, 79, 2], [14, 76, 1], [15, 79, 1],
    [16, 82, 1], [17, 81, 1], [18, 79, 1], [19, 77, 1], [20, 82, 1], [21, 81, 1], [22, 79, 1], [23, 77, 1], [24, 76, 2], [26, 73, 2], [28, 76, 1], [29, 79, 1], [30, 81, 2]],
  contra: [[0, 77, 4], [4, 74, 4], [8, 76, 4], [12, 72, 4], [16, 74, 4], [20, 70, 4], [24, 73, 4], [28, 69, 4]],
  /* la subida cromática del redoble, en semicorcheas, hasta la sensible */
  sube: [76, 77, 79, 81, 82, 83, 84, 85] };
/* o.campanadas: los doce segundos de las campanadas (RRCOR.c1…c12) · o.v · o.pedalFin: hasta cuándo dura el pedal agudo tras la once */
function jefeRR(E, a, b, o = {}) { const v = o.v ?? 1, J = JEFE_RR, C = (o.campanadas && o.campanadas.length ? o.campanadas.slice() : Array.from({ length: 12 }, (_, k) => a + 2 + k * 4.8)).filter(t => t > a + .3 && t < b + .01), T = [a, ...C];
  const en = (L, bar, k) => L.find(([s]) => Math.floor(s / 8) === bar % 4 && s % 8 === k);
  let qAnt = 0; for (let s = 0; s < T.length - 1 && s < 11; s++) { const t0 = T[s], t1 = T[s + 1], D = t1 - t0, qT = J.q * Math.pow(.988, s), x = D / (qT * 2), coste = h => Math.abs(Math.log(D / (h * 2) / qT)) + (qAnt ? Math.abs(Math.log(D / (h * 2) / qAnt)) : 0),
      /* cuántos medios compases caben: el número que deja el tempo más cerca del que toca y del tramo anterior (la entrada, con calma) */
      H = Math.max(1, s === 0 ? Math.floor(x) : coste(Math.max(1, Math.floor(x))) <= coste(Math.ceil(x)) ? Math.floor(x) : Math.ceil(x)), q = D / (H * 2), e8 = q / 2,
      up = Math.floor(s / 4) + J.tono, upF = Math.floor((s + 1) / 4) + J.tono, hueco = s === 0 ? 0 : (s <= 5 ? 1 : s <= 8 ? .5 : 0) * q, lv = v * (.6 + .04 * s), tF = H > 1 || s > 0 ? t0 + (H - 1) * q * 2 : t1;
    qAnt = s > 0 ? q : 0;
    for (let h = 0; h < H; h++) { const fill = t0 + h * q * 2 >= tF - .001, bar = h >> 1, [bs, ch] = J.ch[fill ? 3 : bar % 4], arp = [ch[0], ch[1], ch[2], ch[0] + 12];
      for (let j = 0; j < 4; j++) { const k = (h % 2) * 4 + j, at0 = t0 + h * q * 2 + j * e8, uno = h === 0 && j === 0 && s > 0;
        /* la campanada cae en el uno: mientras el ¡TING! es diminuto (1…5) suena sola en un tiempo entero de hueco; de la 6 a la 8, con el bombo y medio tiempo de hueco; desde la 9, con el bajo, platillo y acorde */
        if (uno && s >= 6) E.push([at0, at => { bomboCB(at, (s >= 9 ? 1 : .6) * lv); if (s >= 9) { lead(bs + up, at, e8 * 1.6, .9 * lv, 'square'); noiseHit(at, .7, { type: 'highpass', f: 5000, vol: .06 * lv, dest: AU.bM }); for (const n of ch) lead(n + 12 + up, at, q * .9, .2 * lv, 'pulse'); } }]);
        if (s > 0 && at0 < t0 + hueco - .001) continue;
        if (fill) { /* el redoble sobre la dominante que desemboca en la campanada (con un respiro al final mientras el ¡TING! es diminuto) */
          E.push([at0, at => { for (const m of [0, 1]) { const i16 = j * 2 + m, a2 = at + m * e8 / 2; if (s <= 4 && i16 === 7) break;
              cajaBatCB(a2, (.35 + .65 * i16 / 8) * lv * (s === 0 ? .7 : 1)); if (s >= 3) lead(J.sube[i16] + upF, a2, e8 * .42, .4 * lv, 'pulse'); }
            if (j % 2 === 0 && !uno) bomboCB(at, lv); if (!uno) lead(33 + upF + (j === 3 ? 12 : 0), at, e8 * .85, .9 * lv, 'square'); if (s >= 1) charlesCB(at, .8 * lv, j === 3 && s >= 6); }]); continue; }
        E.push([at0, at => { if (j % 2 === 0 && !uno) bomboCB(at, lv);
          if (s >= 1) { charlesCB(at, (k % 2 ? .6 : .9) * lv, s >= 6 && k === 7); if (k === 2 || k === 6) cajaBatCB(at, lv); if (s >= 10 && k % 2) cajaBatCB(at, .45 * lv); }
          if (!uno) lead(bs + up + (s === 0 ? 0 : J.bajo[k]), at, e8 * .85, .9 * lv, 'square');
          if (s >= 2 && k % 2 === 1) { const n = arp[(k - 1) / 2] + 12 + up; tone(NT(n), at, .13, .034 * lv, 'sine', NT(n) * 1.04, AU.bM); }
          if (s >= 7) { charlesCB(at + e8 / 2, .45 * lv); const n = arp[(k + 2) % 4] + 24 + up; tone(NT(n), at + e8 / 2, .08, .016 * lv, 'sine', null, AU.bM); } }]);
        const R = s >= 3 ? en(J.riff, bar, k) : null, K = s >= 5 ? en(J.contra, bar, k) : null;
        if (R) { const n = R[1] + up, dur = Math.max(.05, Math.min(R[2] * e8 * .8, tF - at0 - .01)); E.push([at0, at => { lead(n, at, dur, .5 * lv, 'pulse'); lead(n - 12, at, dur, .22 * lv, 'square'); if (s >= 8) lead(n + 12, at, dur, .14 * lv, 'pulse12'); }]); }
        if (K) { const n = K[1] - 12 + up, dur = Math.max(.05, Math.min(K[2] * e8 * .9, tF - at0 - .01)); E.push([at0, at => lead(n, at, dur, .3 * lv, 'pulse12')]); } } } }
  /* la once: un último golpe (si mayor) y todo se para menos un pedal agudo en si, la dominante que la campana grande, en mi, resuelve */
  if (T.length > 11) { const t0 = T[11], fin = Math.max(t0 + 1, Math.min(o.pedalFin ?? b, b)); E.push([t0, at => { bomboCB(at, v); cajaBatCB(at, v); noiseHit(at, 1, { type: 'highpass', f: 4500, vol: .07 * v, dest: AU.bM });
    for (const n of [59, 63, 66, 71]) lead(n + 12, at, .45, .28 * v, 'pulse'); pad([95, 83], at, fin - t0, 1.2 * v); }]); } }
/* ---------- el tictac ---------- */
/* un clic de madera (k = 0 el tic, 1 el tac; f sube o baja el reloj) */
function ticRR(at, k = 0, v = 1, f = 1) { noiseHit(at, .03, { type: 'bandpass', f: (k ? 1500 : 2050) * f, q: 4, vol: .26 * v }); tone((k ? 640 : 860) * f, at, .04, .07 * v, 'triangle'); }
/* o.v (.25) · o.v1 (el volumen al final, si cambia) · o.per (.5 s entre clic y clic) · o.f (la altura del reloj) */
function tictacRR(E, a, b, o = {}) { const v = o.v ?? .25, v1 = o.v1 ?? v, per = o.per ?? .5, f = o.f ?? 1;
  for (let k = 0; ; k++) { const t0 = a + k * per; if (t0 >= b - .01) break; const vv = v + (v1 - v) * (t0 - a) / Math.max(.01, b - a); E.push([t0, at => ticRR(at, k % 2, vv, f)]); } }
/* el corte: un último tic, el cloc grave del mecanismo que se traba, un muelle que se queda sin fuerza. Y nada */
function tictacParaRR(at, v = 1) { ticRR(at, 0, .55 * v); thump(at + .22, .2 * v, 85); noiseHit(at + .22, .06, { type: 'bandpass', f: 520, q: 2.5, vol: .12 * v }); tone(210, at + .22, .5, .03 * v, 'triangle', 70); tone(1320, at + .24, .18, .012 * v, 'sine', 900); }
/* la vuelta: cuerda, un clac y los dos primeros, que dudan (el tictac sigue en la rejilla desde at + 2,4) */
function tictacVuelveRR(at, v = 1) { cuerdaRR(at, 5, v); noiseHit(at + .98, .05, { type: 'bandpass', f: 1400, q: 2.5, vol: .15 * v }); tone(520, at + .98, .08, .04 * v, 'triangle', 380); ticRR(at + 1.3, 0, .45 * v); ticRR(at + 1.92, 1, .5 * v); }
/* ---------- las doce campanadas ---------- */
/* el mismo ¡TING! saliendo de una radio pequeña: banda estrecha y un poco de ruido */
function tingRadioRR(at, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), g = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 5;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.11 * v, at + .006); g.gain.exponentialRampToValueAtTime(.0004, at + .6); bp.connect(g); g.connect(AU.bS);
  for (const f of [2637, 1318.5]) { const o = ac.createOscillator(); o.type = 'square'; o.frequency.value = f; o.connect(bp); o.start(at); o.stop(at + .65); }
  noiseHit(at, .7, { type: 'bandpass', f: 2600, q: 1.5, vol: .013 * v, atk: .02 }); }
/* m teléfonos lejanos, cada casa con su timbre */
function telefonosRR(at, m = 3, v = 1) { const B = [1400, 1900, 1650, 2250, 1250, 2050, 1750, 2500, 1550];
  for (let p = 0; p < m; p++) { const f = B[p % B.length], a0 = at + hsh(p, 61) * .32, nn = 10 + (p % 3) * 3; for (let k = 0; k < nn; k++) tone(k % 2 ? f * 1.19 : f, a0 + k * .045, .05, .011 * v, 'sine'); } }
/* la sirena del puerto: un seno grave a 110 Hz que entra despacio, con algo de sierra para que se oiga en altavoces pequeños */
function sirenaPuertoRR(at, dur = 2.4, v = 1) { const ac = AU.ac, out = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 1;
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(.075 * v, at + Math.min(.7, dur * .4)); out.gain.setValueAtTime(.075 * v, at + dur * .7); out.gain.linearRampToValueAtTime(0, at + dur); lp.connect(out); out.connect(AU.bS);
  for (const [f, tp, k] of [[110, 'sine', 1], [110.7, 'sawtooth', .35], [55, 'sine', .6], [165, 'sine', .2]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = tp; o.frequency.value = f; g.gain.value = k; o.connect(g); g.connect(lp); o.start(at); o.stop(at + dur + .05); } }
/* una campana de verdad en mi (cuatro octavas por debajo del ¡TING!): zumbido, fundamental, tercera menor, quinta, nominal y parciales altos inarmónicos (cola: segundos de la fundamental) */
function campanaGrandeRR(at, v = 1, cola = 3) { const f0 = 164.81;
  for (const [m, k, d] of [[.5, .5, 1.5], [1, 1, 1.15], [1.183, .6, .9], [1.506, .35, .7], [2, .7, .8], [2.514, .28, .5], [3.011, .22, .4], [4.166, .12, .28], [5.433, .07, .2], [6.8, .04, .14]]) tone(f0 * m, at, cola * d, .085 * k * v, 'sine', f0 * m * .997);
  noiseHit(at, .05, { type: 'bandpass', f: 1300, q: 1, vol: .12 * v }); thump(at, .5 * v, 82); }
/* la campanada n-ésima (1…12) del reloj de bolsillo: 1–2 el tintineo solo · 3–5 más la radio · 6–8 más los teléfonos · 9–11 más la sirena del puerto
   y una campana que asoma · 12 una campana grande de verdad, con todo lo anterior */
function tingSndRR(at, n = 1, v = 1) { n = clamp(Math.round(n), 1, 12); const f = 2637, k = (n - 1) / 11;
  tone(f, at, .5 + .3 * k, (.075 + .03 * k) * v, 'sine', f * .999); tone(f * 2.004, at, .28, .024 * v, 'sine'); tone(f * 3.01, at, .1, .008 * v, 'sine'); noiseHit(at, .008, { type: 'highpass', f: 7000, vol: .035 * v });
  if (n >= 3) tingRadioRR(at + .07, (.55 + .15 * Math.min(n - 3, 4)) * v);
  if (n >= 6) telefonosRR(at + .15, Math.min(9, 3 + (n - 6) * 2), (.8 + .1 * (n - 6)) * v);
  if (n >= 9) { sirenaPuertoRR(at, n === 12 ? 3.6 : 2 + (n - 9) * .5, (n === 12 ? 1.1 : .4 + .15 * (n - 9)) * v); campanaGrandeRR(at, (n === 12 ? 1 : .12 + .09 * (n - 9)) * v, n === 12 ? 3.4 : 1.4 + .3 * (n - 9)); } }
/* ---------- foley ---------- */
/* dar cuerda por la corona: n «cric» de carraca (cada uno, cuatro dientes) */
function cuerdaRR(at, n = 4, v = 1) { for (let k = 0; k < n; k++) { const a0 = at + k * .17 - k * k * .004; for (let j = 0; j < 4; j++) noiseHit(a0 + j * .017, .012, { type: 'bandpass', f: 3000 + j * 260 + k * 60, q: 6, vol: .07 * v * (.6 + .13 * j) });
    tone(1900 + k * 70, a0, .05, .012 * v, 'square', 2300 + k * 70); } }
/* un casco de madera contra el adoquín */
function cascoRR(at, v = 1, f = 1) { noiseHit(at, .035, { type: 'bandpass', f: 1250 * f, q: 3.5, vol: .13 * v }); tone(330 * f, at, .06, .06 * v, 'triangle', 210 * f); tone(95, at, .09, .07 * v, 'sine', 60); }
/* el galope de la silla: cuatro cascos por zancada (ta-ca-ta-CLOC); con vel < 0,7, al paso (cuatro golpes iguales). o.v, o.v0 → o.v1 (se acerca o se aleja) */
function cascosRR(at, dur, o = {}) { const vel = o.vel ?? 1, v = o.v ?? 1, v0 = o.v0 ?? 1, v1 = o.v1 ?? 1, paso = vel < .7, T = (paso ? .8 : .46) / vel, P = paso ? [0, .25, .5, .75] : [0, .16, .32, .56];
  for (let k = 0; k * T < dur; k++) for (let j = 0; j < 4; j++) { const d = (k + P[j]) * T; if (d >= dur) break; cascoRR(at + d, v * (v0 + (v1 - v0) * d / dur) * (j === 3 && !paso ? 1.15 : .9), [1, 1.12, .92, 1.05][j]); } }
/* cuero y madera */
function crujeRR(at, v = 1) { creak(at, .8 * v); noiseHit(at + .04, .5, { type: 'bandpass', f: 380, f2: 820, q: 6, vol: .09 * v, atk: .18 }); for (let k = 0; k < 3; k++) noiseHit(at + .12 + k * .11 + hsh(k, 41) * .04, .02, { type: 'bandpass', f: 1500 + k * 300, q: 4, vol: .03 * v }); }
/* el relincho de bisagra: una sierra con vibrato que sube y baja por un filtro que la acompaña */
function relinchoRR(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain(), d = 1.05;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(520, at); o.frequency.exponentialRampToValueAtTime(1450, at + .28); o.frequency.exponentialRampToValueAtTime(1250, at + .5); o.frequency.exponentialRampToValueAtTime(480, at + d);
  l.frequency.setValueAtTime(9, at); l.frequency.linearRampToValueAtTime(17, at + d); lg.gain.setValueAtTime(10, at); lg.gain.linearRampToValueAtTime(110, at + d * .7); l.connect(lg); lg.connect(o.frequency);
  bp.type = 'bandpass'; bp.Q.value = 4; bp.frequency.setValueAtTime(1500, at); bp.frequency.linearRampToValueAtTime(2400, at + .3); bp.frequency.linearRampToValueAtTime(1300, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.085 * v, at + .05); g.gain.setValueAtTime(.085 * v, at + d * .6); g.gain.linearRampToValueAtTime(0, at + d);
  o.connect(bp); bp.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + d + .05); l.stop(at + d + .05); }
/* un golpe de cuac-fu a la silla: el aire, el golpe y la madera que suena */
function pafRR(at, v = 1) { whoosh(Math.max(0, at - .1), .15, .7 * v, 500, 2600); thump(at, v, 92); noiseHit(at, .08, { type: 'bandpass', f: 1400, q: .8, vol: .16 * v }); tone(430, at, .07, .07 * v, 'triangle', 290); noiseHit(at + .03, .03, { type: 'highpass', f: 3000, vol: .05 * v }); }
/* la coz: el aire, madera contra algo, y lo que cruje después */
function cozRR(at, v = 1) { whoosh(Math.max(0, at - .12), .16, .7 * v, 500, 2400); thump(at, 1.1 * v, 105); noiseHit(at, .07, { type: 'bandpass', f: 950, q: 1.6, vol: .2 * v }); tone(260, at, .09, .08 * v, 'triangle', 150);
  noiseHit(at + .035, .03, { type: 'highpass', f: 2600, vol: .09 * v }); noiseHit(at + .09, .2, { type: 'bandpass', f: 600, f2: 300, q: 3, vol: .05 * v, atk: .02 }); }
/* un cajón de archivador que se abre (o se cierra): las guías, el traqueteo y el tope, que suena a chapa (con madera, el cajoncito de la Junta o el de una niña) */
function cajonRR(at, v = 1, abre = true, madera = false) { const f = madera ? .55 : 1, e = at + .34;
  noiseHit(at, .34, { type: 'bandpass', f: (abre ? 620 : 1300) * f, f2: (abre ? 1300 : 620) * f, q: 2.2, vol: .085 * v, atk: .08 });
  for (let k = 0; k < 6; k++) noiseHit(at + .03 + k * .05, .018, { type: 'bandpass', f: (madera ? 900 : 2300) + hsh(k, 71) * 500, q: 5, vol: .03 * v });
  thump(e, (abre ? .45 : .8) * v, madera ? 120 : 95); noiseHit(e, .06, { type: 'bandpass', f: madera ? 500 : 780, q: 1.5, vol: (abre ? .1 : .17) * v });
  if (!madera) for (const [fr, d, k] of [[523, .32, .028], [1187, .2, .016], [1760, .12, .008]]) tone(fr, e, d * (abre ? 1 : .6), k * v, 'triangle', fr * .99); }
/* el tampón del decreto: ¡PLOM! grave y el clic de la madera */
function selloRR(at, v = 1) { thump(at, 1.15 * v, 64); noiseHit(at, .22, { type: 'lowpass', f: 320, vol: .2 * v, brown: true }); noiseHit(at, .035, { type: 'bandpass', f: 1700, q: 3, vol: .12 * v }); tone(640, at, .05, .05 * v, 'triangle', 420); noiseHit(at + .02, .09, { type: 'highpass', f: 3000, vol: .03 * v }); }
/* ¡CRAC!: morder el haba */
function crujidoHabaRR(at, v = 1) { for (const [d, k] of [[0, 1], [.03, .7], [.075, .85], [.13, .4]]) { noiseHit(at + d, .03, { type: 'highpass', f: 1900, vol: .16 * v * k }); tone(1500 - d * 4000, at + d, .035, .04 * v * k, 'square', 520); } tone(190, at, .08, .07 * v, 'sine', 110); }
/* un «tin» de porcelana (los pasitos del Rey) */
function porcelanaRR(at, v = 1) { const f = 3300 + hsh(Math.round(at * 37), 3) * 700; noiseHit(at, .006, { type: 'highpass', f: 6500, vol: .03 * v }); tone(f, at, .14, .03 * v, 'sine', f * .995); tone(f * 1.52, at, .07, .01 * v, 'sine'); }
/* un bando que se pega o se despega */
function papelRR(at, v = 1) { noiseHit(at, .2, { type: 'bandpass', f: 3000, f2: 1700, q: 1.2, vol: .06 * v, atk: .03 }); paperFlip(at + .16, .8 * v); noiseHit(at + .26, .03, { type: 'lowpass', f: 900, vol: .05 * v }); }
/* las agujas de la torre girando deprisa: una carraca que acelera y el eje que se queja */
function agujasRR(at, dur = 3, v = 1) { let d = 0; for (let k = 0; k < 300 && d < dur; k++) { const u = d / dur; noiseHit(at + d, .014, { type: 'bandpass', f: 2300 + u * 900, q: 5, vol: .06 * v * (.6 + .4 * u) }); tone(820 + u * 500, at + d, .022, .014 * v, 'square'); d += .17 * Math.pow(.2, u); }
  const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(62, at); o.frequency.exponentialRampToValueAtTime(175, at + dur); bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 5;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.045 * v, at + dur * .3); g.gain.setValueAtTime(.045 * v, at + dur * .85); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(bp); bp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05); }
/* las doce en la torre: el martillo se arma, cae un clac sordo y no hay campana */
function nadaRR(at, v = 1) { noiseHit(Math.max(0, at - .45), .42, { type: 'bandpass', f: 1500, q: 6, vol: .02 * v, atk: .3 }); thump(at, .75 * v, 115); noiseHit(at, .055, { type: 'bandpass', f: 780, q: 2, vol: .15 * v }); tone(300, at, .09, .045 * v, 'triangle', 190); }
/* barajar: n cascadas de naipes con su puente, y el taco contra la mesa */
function barajaRR(at, v = 1, n = 2) { for (let r = 0; r < n; r++) { const a0 = at + r * .8; for (let k = 0; k < 16; k++) noiseHit(a0 + k * .022 * (1 + k * .015), .014, { type: 'bandpass', f: 2600 + hsh(k, 91 + r) * 1600, q: 3, vol: .05 * v * (.5 + .5 * k / 16) });
    noiseHit(a0 + .45, .16, { type: 'bandpass', f: 1800, f2: 3200, q: 1.2, vol: .05 * v, atk: .1 }); } noiseHit(at + n * .8 + .1, .04, { type: 'bandpass', f: 900, q: 2, vol: .08 * v }); }
/* ---------- temas prestados, a la manera de esta película ---------- */
/* el tema de espías de Ramiro en versión de casino: contrabajo que camina en negras, escobillas con swing, un acorde de piano a contratiempo,
   el riff en vibráfono (caja de música) y, en las notas largas, trompeta con sordina. Con mel: false queda la tensión sola */
function casinoRR(E, a, b, o = {}) { const v = o.v ?? 1, q = 60 / (o.bpm ?? 112), sw = .64, Wk = [[40, 43, 45, 47], [40, 47, 45, 43], [38, 42, 45, 42], [36, 40, 43, 47]];
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4, put = (d, f) => { if (t0 + d < b - .01) E.push([t0 + d, f]); };
    for (let k = 0; k < 4; k++) { put(k * q, at => { contrabajoCB(Wk[i][k], at, q * .9, (k === 0 ? 1 : .8) * v); escobillaCB(at, (k % 2 ? 1 : .45) * v); }); if (k % 2) put(k * q + q * sw, at => escobillaCB(at, .4 * v)); }
    if (o.acordes !== false) put(q * (1 + sw), at => { for (const n of RCH[i]) piano(n + 12, at, .22 * v); });
    if (o.mel !== false) for (const [s, n, d] of RRIFF) { if (Math.floor(s / 8) !== i) continue; const p = s % 8;
      put(Math.floor(p / 2) * q + (p % 2 ? q * sw : 0), at => { mbox(n + 12, at, .7 * v); if (d >= 2) trompetaCB(n, at, Math.min(d * q / 2 * .9, 1.2), .3 * v); }); } } }
/* la marcha de A.L.M.A., dormida: el bajo y un acorde por compás, un toque de caja y la melodía en caja de música */
function almaLentaRR(E, a, b, v = 1) { const q = .92; for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4;
    E.push([t0, at => { tri(MA_B[i], at, q * 3, .5 * v); pad(MA_CH[i].map(n => n - 12), at, Math.min(q * 4.2, b - t0 + .8), .55 * v); nsnare(at, .12 * v); }]); if (t0 + q * 2 < b) E.push([t0 + q * 2, at => nsnare(at, .08 * v)]);
    if (i < 2) for (const [d, n] of MA_MEL) { if (Math.floor(d / 8) !== i) continue; const st = t0 + (d % 8) * q / 2; if (st < b) E.push([st, at => mbox(n, at, .5 * v)]); } } }
/* la canción de cumpleaños de Pipa (original): re mayor, 4/4, cuatro compases en caja de música. Devuelve el segundo en que acaba */
const CUMPLE_RR = { mel: [[0, 78], [1, 81], [2, 86], [4, 83], [5, 81], [6, 78], [8, 79], [9, 83], [10, 88], [12, 86], [13, 85], [14, 81], [16, 78], [17, 81], [18, 86], [20, 90], [22, 88], [23, 86], [24, 85], [26, 88], [28, 86]],
  bajo: [[0, 62], [4, 57], [8, 55], [12, 57], [16, 62], [20, 55], [24, 57], [28, 62], [30, 74]] };
function cumpleRR(E, a, o = {}) { const v = o.v ?? 1, e8 = (o.q ?? .4) / 2; for (const [s, n] of CUMPLE_RR.mel) E.push([a + s * e8, at => mbox(n, at, .85 * v)]); for (const [s, n] of CUMPLE_RR.bajo) E.push([a + s * e8, at => mbox(n, at, .4 * v)]);
  if (o.pad !== false) for (const [s, ch] of [[0, [62, 66, 69]], [8, [55, 59, 62]], [12, [57, 61, 64]], [16, [62, 66, 69]], [24, [57, 61, 64]], [28, [62, 66, 69]]]) E.push([a + s * e8, at => pad(ch, at, e8 * 9, .5 * v)]);
  return a + 32 * e8; }
/* ---------- la partitura ---------- */
function filmEventsRR() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); };
  const decreto = (t, v = 1) => { at(t - .34, a => redobleRR(a, .4, .3, .8, false)); at(t + .1, a => selloRR(a, v)); }, cabeza = (t, v = 1, lento = 1) => at(t, a => { mbox(86, a, .45 * v); mbox(81, a + .62 * lento, .38 * v); });
  /* EL CAJÓN: el órgano de la Junta muy bajo; el paño; el cajoncito; el minué en caja de música (frágil); los pasitos de porcelana; los tres cojines; la silla echa a andar */
  villain(E, RRCAJ.A + .4, RRCAJ.cajon - .4, .24); at(RRCAJ.sala + .5, a => creak(a, .3)); S(RRCAJ.sala + 1.2, 3, .9, a => cloth(a, .5, .5)); S(RRCAJ.brillo + .3, 4, .75, a => cloth(a, .45, .4));
  at(RRCAJ.cajon + .55, a => { creak(a, .5); creak(a + .4, .35); cajonRR(a + .6, .8, true, true); }); at(RRCAJ.cajon + 1.75, a => { porcelanaRR(a, .7); porcelanaRR(a + .22, .5); });
  temaReyRR(E, RRCAJ.dia, RRCAJ.majestad - .2, { box: true, v: .42, vel: .9 }); [.2, .55, 1.3, 1.75, 2.05].forEach((d, k) => at(RRCAJ.sube + d, a => porcelanaRR(a, .5 + k * .1))); at(RRCAJ.sube + 2.15, a => crujeRR(a, .5));
  villain(E, RRCAJ.presa, RRCAJ.cojin - .2, .2); S(RRCAJ.cojines + .4, 3, .7, (a, k) => { cloth(a, .35, .7); thump(a + .2, .22, 150 - k * 10); }); at(RRCAJ.cojines + 2.3, a => porcelanaRR(a, .7));
  temaReyRR(E, RRCAJ.come, RRCAJ.anda - .2, { box: true, v: .45 });
  at(RRCAJ.anda + .2, a => { crujeRR(a, .9); crujeRR(a + .7, .6); }); at(RRCAJ.anda + 1.2, a => cascosRR(a, RRCAJ.END - RRCAJ.anda - 1.0, { vel: .5, v: .8, v1: .45 }));
  /* TÍTULOS: el minué en clave (la pregunta y la respuesta: seis compases). Empieza 0,3 s antes para que la escala caiga con la corona de papel (3,6 s), la dominante con las letras que se reparten
     (5,6…7,0 s) y el golpe de timbal y platillo con el título completo (7,2 s) */
  const tt = RRTTL.A - .3, LB = MINUE_RR.q * 3; at(tt, a => timbalRR(a, .7, 50)); temaReyRR(E, tt, RRTTL.END + .3, { v: 1.05, cuerdas: .8, forma: [0, 1, 2, 3, 6, 7], una: true });
  at(RRTTL.A + 3.6, a => { papelRR(a, .7); thump(a, .2, 200); }); S(RRTTL.A + 5.6, 10, .11, a => noiseHit(a, .05, { type: 'bandpass', f: 2600, f2: 1500, q: 2, vol: .045 }));
  at(tt + LB * 4, a => { timbalRR(a, 1.1, 45); noiseHit(a, .7, { type: 'highpass', f: 5000, vol: .06, dest: AU.bM }); }); at(RRTTL.A + 7.35, a => tintineoCB(a, .5)); at(tt + LB * 5, a => { pad([50, 57, 62, 65], a, 2.8, .7); timbalRR(a, .8, 50); });
  /* LA VÍSPERA: el tema de Rosa, alegre y bajo; la llamarada de Piloto; el timbre; Titular y Portada (un contrabajo de puntillas); la caja (dos notas del minué); el horno (un acorde oscuro) */
  temaRosaTP(E, RRVIS.cocina + .3, RRVIS.timbre - .3, { v: .42, vel: 1.12 }); at(RRVIS.llama + .3, a => { whoosh(a, .5, .5, 300, 1400); noiseHit(a + .1, .5, { type: 'lowpass', f: 500, vol: .09, brown: true, atk: .08 }); });
  at(RRVIS.timbre + .15, a => { tone(1318, a, .5, .05, 'sine'); tone(1046, a + .4, .7, .05, 'sine'); });
  for (let k = 0, t = RRVIS.reparto - .2; t < RRVIS.casitodo; t += .62, k++) at(t, a => { contrabajoCB([38, 41, 44, 45, 44, 41][k % 6], a, .5, .55); if (k % 2) escobillaCB(a + .31, .5); });
  at(RRVIS.gratis2 + .2, a => { for (let k = 0; k < 4; k++) mbox([72, 76, 79, 84][k], a + k * .1, .4); });
  at(RRVIS.caja + .5, a => { creak(a, .5); noiseHit(a + .45, .05, { type: 'bandpass', f: 700, q: 2, vol: .08 }); }); cabeza(RRVIS.caja + 1.5); at(RRVIS.caja + 2.6, a => tone(4200, a, .1, .012, 'sine'));
  at(RRVIS.horno + .2, a => creak(a, .6)); at(RRVIS.horno + .75, a => { doorSlam(a, .35); clang(a, .25); }); at(RRVIS.horno + 1.6, a => { pad([38, 45, 50, 53], a, 3.2, .8, 'sawtooth'); tri(26, a, 2.4, .5); });
  at(RRVIS.horno + 2.3, a => { mbox(86, a, .3); mbox(81, a + .5, .25); mbox(82, a + .8, .22); mbox(81, a + 1.1, .2); });
  /* EL BANDO: el tictac desde aquí (hasta PARA_RR); la marcha del alcalde, que se corta para el juego de las sillas; Próspero; el redoble; el bando; «Doy fe»; la corona de Severino (la cuerda);
     «¿Como los reyes?» (la cabeza del minué, de lejos); Ramiro de gala: su tema en versión de casino */
  const g0 = PARA_RR - .5 * Math.floor((PARA_RR - RRBAN.plaza) / .5), g1 = PARA_RR - .5 * Math.floor((PARA_RR - RRROY.decreto1) / .5); tictacRR(E, g0, g1 - .01, { v: .2 }); tictacRR(E, g1, PARA_RR - .01, { v: .2, v1: .5 });
  marchaMO(E, RRBAN.A + .4, RRBAN.sevilla - 1.0, .42); at(RRBAN.sevilla - .95, a => { for (let k = 0; k < 7; k++) stepTap(a + k * .09, .5, 1000 + k * 60); thump(a + .7, .35, 150); risasJ(a + .8, 1.2, .25); });
  motivoTP(E, 'prospero', RRBAN.gala - .1, .7); at(RRBAN.elbando + .5, a => redobleRR(a, RRBAN.bando - RRBAN.elbando - .7, .15, .7)); at(RRBAN.bando + .2, a => { paperFlip(a, 1); pad([50, 57, 62], a, 12.5, .5); });
  at(RRBAN.fe + .5, a => { selloJ(a, 1); campanaTP(72, a + .05, .4); }); at(RRBAN.sombrero + .3, a => vitoresTP(a, 1.6, .5)); marchaMO(E, RRBAN.sombrero + .2, RRBAN.corona - .2, .3);
  at(RRBAN.ruedecita + .5, a => { cuerdaRR(a, 4, 1); tone(4200, a + .9, .25, .012, 'sine'); });
  at(RRBAN.reyes + .9, a => { mbox(86, a, .3); mbox(81, a + .32, .25); mbox(82, a + .48, .22); mbox(81, a + .64, .22); }); at(RRBAN.fe2 + .5, a => { selloJ(a, .9); campanaTP(72, a + .05, .35); });
  at(RRBAN.gala2 + .2, a => spyChord(a, .3, 1.4)); casinoRR(E, RRBAN.gala2 + .5, RRBAN.END - .3, { v: .5 }); at(RRBAN.cuac + .5, a => quack(a, .6, 300));
  /* ROSCÓN ROYALE: la tensión de casino (contrabajo y escobillas); las porciones resbalan; «No va más»: caras de póquer (el acorde de espías, quieto, y el tictac); ¡CRAC!, el haba; la caja registradora;
     la figurita: fanfarria y vítores; SILENCIO cuando abre los ojos; el minué en caja, en clave («Su Majestad Artabán») y marcha real («Yo he salido en el roscón»); SILENCIO; «Doy fe»; el galope;
     el vals del Conde; decreto primero: el tictac se queda solo y SE CORTA (PARA_RR): ni tictac ni música hasta el decreto segundo; «Mañana también»: la marcha real, lenta */
  casinoRR(E, RRROY.mesa, RRROY.novamas + .2, { v: .5, mel: false }); S(RRROY.reparte + .3, 8, .34, a => { noiseHit(a, .22, { type: 'bandpass', f: 1800, f2: 900, q: 1.2, vol: .05, atk: .02 }); thump(a + .22, .12, 200); });
  at(RRROY.novamas + .3, a => pad([52, 55, 59, 63], a, 5.5, .5)); at(RRROY.miradas + 1.4, a => contrabajoCB(40, a, 1.2, .6)); at(RRROY.miradas + 2.8, a => contrabajoCB(39, a, 1.2, .6)); at(RRROY.paso + .2, a => ferminNotasCB(a, 4, .4));
  at(RRROY.muerde + .02, a => crujidoHabaRR(a, 1)); at(RRROY.haba + 1.0, a => fallidoTP(a, .5));
  at(RRROY.adelantadoE - .2, a => { tone(2093, a, .08, .03, 'square'); tone(2637, a + .09, .35, .03, 'sine'); noiseHit(a + .1, .1, { type: 'bandpass', f: 3000, q: 3, vol: .03 }); });
  at(RRROY.guarda + .5, a => { cloth(a, .6, .7); tone(1568, a + .8, .3, .02, 'sine'); });
  motivoTP(E, 'pipa', RRROY.figurita - .1, .5); at(RRROY.viva + .2, a => { fanfarriaE(a, .5); vitoresTP(a + .3, 2.2, .7); }); marchaMO(E, RRROY.corona + .3, RRROY.abre - .05, .38); at(RRROY.corona + .8, a => papelRR(a, .8));
  at(RRROY.abre + 1.0, a => { porcelanaRR(a, .9); porcelanaRR(a + .2, .9); });
  temaReyRR(E, RRROY.suelteme, RRROY.artaban - .15, { box: true, v: .5 }); at(RRROY.habla + .3, a => rumorMO(a, 1.4, .7));
  at(RRROY.salta + .2, a => { whoosh(a, .6, .4, 600, 2200); porcelanaRR(a + .8, 1); noiseHit(a + .8, .12, { type: 'highpass', f: 5000, vol: .03 }); });
  temaReyRR(E, RRROY.artaban, RRROY.detenido - .2, { v: .55 }); at(RRROY.fundador + .3, a => organ([50, 53, 57], a, 4, .35)); at(RRROY.detenido + .3, a => spyChord(a, .5, 1.8)); temaReyRR(E, RRROY.lea, RRROY.hesalido - .2, { v: .55 });
  temaReyRR(E, RRROY.hesalido, RRROY.silencio, { real: true, v: .62, forma: [0], una: true }); at(RRROY.hesalido + MINUE_RR.q * 4, a => { timbalRR(a, 1.1, 50); for (const n of [62, 65, 69, 74]) lead(n, a, .22, .4, 'sawtooth'); });
  at(RRROY.fe + 1.2, a => { selloJ(a, .8); campanaTP(69, a + .05, .3); }); at(RRROY.feE, a => { organ([50, 53, 57], a, 2.4, .4); rumorMO(a, 1.6, .6); });
  at(RRROY.erayo + .4, a => { mbox(88, a, .4); mbox(86, a + .5, .35); mbox(84, a + 1.0, .3); mbox(81, a + 1.6, .25); }); at(RRROY.misilla + .5, a => relinchoRR(a, .5));
  at(RRROY.galope, a => cascosRR(a, 1.9, { vel: 1.25, v: 1, v0: .3, v1: 1 })); at(RRROY.galope + 1.9, a => { relinchoRR(a, 1); crujeRR(a + .05, .6); }); at(RRROY.galope + 2.25, a => whoosh(a, 1.0, 1, 300, 1600));
  at(RRROY.galope + 3.35, a => { for (let k = 0; k < 4; k++) cascoRR(a + k * .05, 1.25, 1 - k * .05); thump(a, .9, 80); cascosRR(a + .22, .45, { vel: .9, v: .7, v1: .4 }); crujeRR(a + .5, .8); });
  temaReyRR(E, RRROY.galope + .2, RRROY.vacia - .2, { real: true, v: .6 }); at(RRROY.monta + .25, a => { whoosh(a, .9, .35, 700, 2400); porcelanaRR(a + 1.2, 1); cloth(a + 1.2, .3, .7); crujeRR(a + 1.3, .6); });
  temaCondeCB(E, RRROY.vacia + .2, RRROY.decreto1 - .5, { v: .34 }); at(RRROY.nosirveE - .3, a => siseoCB(a, .5, .4));
  decreto(RRROY.decreto1); at(PARA_RR, a => tictacParaRR(a, 1)); decreto(RRROY.decreto2);
  temaReyRR(E, RRROY.tambien + .3, RRBIS.otravez - .3, { real: true, v: .6, vel: .8 });
  /* 6 DE ENERO (BIS): sin tictac. Los mismos calcetines; el roscón suena a madera; a cada decreto, su sello y la marcha real cada vez más cuadrada; «Bu»; las cajoneras; la cuadrícula;
     el cumpleaños de Pipa, de puntillas; «¿cuándo es mañana?»: todo calla y queda una nota larga */
  at(RRBIS.otravez + .2, a => partyHorn(a)); S(RRBIS.abre + .3, 2, .3, a => papelRR(a, .7)); at(RRBIS.abre + .9, a => cloth(a, .6, .5)); at(RRBIS.calcetines + .5, a => { mbox(76, a, .4); mbox(72, a + .45, .35); mbox(69, a + .9, .3); }); for (const d of [.15, .62]) at(RRBIS.toc + d, a => { thump(a, .5, 220); noiseHit(a, .05, { type: 'bandpass', f: 1800, q: 2, vol: .06 }); tone(520, a, .06, .04, 'triangle', 380); });
  decreto(RRBIS.decreto3); temaReyRR(E, RRBIS.decreto3E, RRBIS.bu - .2, { real: true, v: .58, rigido: .3 }); S(RRBIS.sorpresas + .2, 8, .3, a => papelRR(a, .5));
  at(RRBIS.buE - .25, a => tone(330, a, .12, .03, 'square')); at(RRBIS.avisar + .4, a => ferminNotasCB(a, 2, .35));
  temaReyRR(E, RRBIS.plaza2 + .2, RRBIS.decreto4 - .2, { real: true, v: .55, rigido: .5 }); decreto(RRBIS.decreto4); temaReyRR(E, RRBIS.decreto4E, RRBIS.alfabetico - .2, { real: true, v: .58, rigido: .7 });
  S(RRBIS.cajones + .2, 8, .36, (a, k) => cajonRR(a, .7, k % 2 === 0)); at(RRBIS.alfabetico + .2, a => organ([48, 51, 55], a, 4.4, .3));
  decreto(RRBIS.decreto5); temaReyRR(E, RRBIS.decreto5E, RRBIS.cumple - .3, { real: true, v: .55, rigido: 1 }); S(RRBIS.rectas + .3, 4, .6, a => noiseHit(a, .45, { type: 'bandpass', f: 900, f2: 1500, q: 1.5, vol: .05, atk: .1 }));
  at(RRBIS.cumple + .6, a => { mbox(78, a, .3); mbox(81, a + .3, .3); mbox(86, a + .6, .3); }); at(RRBIS.previsto + .4, a => tone(NT(38), a, 1.4, .06, 'square', null, AU.bM));
  at(RRBIS.cuando + .3, a => { pad([81], a, RRBIS.END - RRBIS.cuando - .5, 1.3); pad([69], a, RRBIS.END - RRBIS.cuando - .5, .5); }); at(RRBIS.mira + .8, a => { tri(28, a, 2.2, .5); mbox(64, a, .3); });
  /* ES LEGAL: la marcha de A.L.M.A., dormida; la Tetera; el Barón; Clavija (y, lejos, la silla que no duerme); el cajón de Beige; «Artabán»: dos notas del minué; la letra: el tema de Rosa */
  almaLentaRR(E, RRALM.sala, RRALM.golpe - .3, .55); motivoTP(E, 'tetera', RRALM.golpe - .2, .35); motivoTP(E, 'secamanos', RRALM.quede - .2, .4); at(RRALM.guarda - .2, a => clicCentralCB(a, .8));
  at(RRALM.guardaE - 1.1, a => cascosRR(a, .8, { vel: .5, v: .3 })); almaLentaRR(E, RRALM.dedonde, RRALM.expediente - .2, .5);
  at(RRALM.expediente + .4, a => cajonRR(a, 1, true)); at(RRALM.expediente + 1.5, a => paperFlip(a, 1)); at(RRALM.nina + .5, a => pad([50, 57, 62, 66], a, 7, .5)); cabeza(RRALM.artabanE - 1.3, 1, 1.15);
  temaRosaTP(E, RRALM.letra, RRALM.END - .3, { v: .45, vel: .9 });
  /* DOÑA PAZ: el timbre del mostrador; el nombre (dos notas); 1962: el minué en caja de música, en mayor, con el siseo y los chasquidos de un disco; la aguja se levanta;
     el segundo recuerdo (el cajón): el minué roto y lento, que se queda a medias cuando el cajón se cierra (RRPAZ.olvido + 3,0: la escena se queda a oscuras); SILENCIO; «Llévenme a la plaza»: el tema de Ramiro en caja */
  at(RRPAZ.vestibulo + .5, a => { tone(2093, a, 1.2, .03, 'sine'); tone(4186, a, .5, .008, 'sine'); }); cabeza(RRPAZ.nombre + .9, .8, 1.3); at(RRPAZ.siete + .4, a => pad([53, 57, 60, 65], a, 4.5, .5));
  at(RRPAZ.flash, a => { noiseHit(a, .25, { type: 'highpass', f: 3000, vol: .06 }); thump(a + .1, .2, 150); }); temaReyRR(E, RRPAZ.flash + .4, RRPAZ.despues - .4, { box: true, mayor: true, v: .4, vel: 1.08, roto: .03 });
  for (let k = 0; k < 70; k++) at(RRPAZ.flash + .3 + hsh(k, 83) * (RRPAZ.despues - RRPAZ.flash - .6), a => noiseHit(a, .006, { type: 'highpass', f: 2500 + hsh(k, 84) * 3000, vol: .05 * (.3 + hsh(k, 85)) }));
  at(RRPAZ.despues - .25, a => noiseHit(a, .18, { type: 'bandpass', f: 2400, f2: 800, q: 2, vol: .06 }));
  temaReyRR(E, RRPAZ.cajon + .3, RRPAZ.olvido + 2.6, { box: true, v: .42, vel: .6, roto: .25 }); for (let k = 0; k < 30; k++) at(RRPAZ.cajon + .3 + hsh(k, 87) * (RRPAZ.olvido + 2.4 - RRPAZ.cajon), a => noiseHit(a, .006, { type: 'highpass', f: 2500 + hsh(k, 88) * 3000, vol: .05 * (.3 + hsh(k, 89)) }));
  at(RRPAZ.olvido + 2.65, a => cajonRR(a, 1, false, true));
  at(RRPAZ.sesenta + .3, a => tri(26, a, 2, .5)); at(RRPAZ.quiere + .4, a => pad([50, 57, 62, 65], a, 6, .55)); at(RRPAZ.acabar + .3, a => { for (const [d, n] of [[0, 72], [.68, 77], [1.36, 79], [2.04, 81]]) mbox(n, a + d, .35); });
  theme(E, RRPAZ.llevenme + 1.0, RRPAZ.END - .2, { drums: false, chords: true, box: true, v: .4 });
  /* LA TORRE: el tema de espías, sigiloso (bajo y charles; en la cornisa, la melodía en caja); el viento; la silla en la puerta, Lina se la lleva; las agujas (la carraca que acelera);
     el clac de las doce y NADA; el Rey y su badajo: la marcha, burlona; la coz, la caída y el ¡GLUP! */
  at(RRTOR.A + .4, a => vientoCB(a, 3.5, .9)); theme(E, RRTOR.sube + .2, RRTOR.coja - .3, { drums: false, hats: true, chords: false, melody: false, v: .4 }); at(RRTOR.sube + .9, a => { cascosRR(a, 1.5, { vel: .5, v: .5 }); crujeRR(a + .3, .5); });
  at(RRTOR.cojaE - .1, a => relinchoRR(a, .8)); at(RRTOR.persigue + .1, a => cascosRR(a, 2.4, { vel: 1.2, v: .9, v1: .2 })); motivoTP(E, 'lina', RRTOR.persigue + .3, .35);
  at(RRTOR.esfera + .1, a => vientoCB(a, 3.2, 1.1)); theme(E, RRTOR.esfera + .3, RRTOR.empuja - .2, { drums: false, hats: true, chords: false, box: true, v: .36 }); at(RRTOR.cuac + .5, a => quack(a, .5, 300));
  at(RRTOR.empuja + .1, a => { whoosh(a, .45, .5, 500, 2000); clang(a + .45, .3); creak(a + .45, .9); }); at(RRTOR.empuja + .55, a => agujasRR(a, RRTOR.ultimo - .3 - RRTOR.empuja - .55, 1));
  S(RRTOR.ultimo - .1, 3, (RRTOR.nada - RRTOR.ultimo) / 3.4, (a, k) => { creak(a, .6 + .15 * k); cloth(a + .1, .3, .5); }); at(RRTOR.nada - .2, a => agujasRR(a, .2, .7));
  at(RRTOR.nada, a => nadaRR(a, 1)); at(RRTOR.nada + 1.2, a => vientoCB(a, 2.2, .5));
  temaReyRR(E, RRTOR.esto + .2, RRTOR.nofe - .2, { real: true, burlon: true, v: .42, vel: 1.12 }); at(RRTOR.badajo + .25, a => cajonRR(a, .8, true)); at(RRTOR.badajo + 1.3, a => tone(196, a, .5, .04, 'triangle', 190));
  at(RRTOR.nofe + 2.2, a => tone(NT(72), a, .12, .02, 'sine')); at(RRTOR.bajeE - .3, a => relinchoRR(a, 1)); at(RRTOR.cae - .5, a => cascosRR(a, 1.0, { vel: 1.3, v: .9, v0: .4 })); at(RRTOR.cae + .62, a => { cozRR(a, 1.3); boom(a + .03, .35); });
  at(RRTOR.cae + .95, a => quack(a, .8, 320)); { const t0 = RRTOR.cae + 1.55, d = Math.max(.4, RRTOR.glup - .35 - t0); at(t0, a => { tone(900, a, d, .03, 'sine', 180); whoosh(a, d, .8, 1800, 300); }); }
  at(RRTOR.glup - .33, a => splash(a, 1.2)); at(RRTOR.glup + .25, a => { glupSndCB(a, 1.2); bubbles(a + .4, 1.4, .6); espumaSndCB(a + .5, 2, .5); }); at(RRTOR.hunde + .2, a => copasSndCB([76, 79, 83], a, .4, .07));
  /* LA CORONA: una nota larga y triste; un solo tic (la idea); el redoble que crece con la letra de la ley, y el Rey que lo corta dos veces; la corona de Severino; el tema de Ramiro;
     ¡CUIDADO! JEFE; «Doce campanadas»: antes de cada una, la cuerda; en cada una, su ¡TING!; tras la once, el pedal; Paz se sienta (el cuero, un acorde mayor); SILENCIO; la doce;
     «Doy fe»: el último sello; los relojes vuelven: cuerda, clac, y todos los tictacs de Almagre en canon, con sus campanillas */
  at(RRCOR.plaza, a => { pad([50, 57], a, RRCOR.reloj - RRCOR.plaza + .5, 1.1); pad([65], a + 1.5, 5, .6); }); S(RRCOR.plaza + .6, 6, .9, (a, k) => gotaP(a + hsh(k, 97) * .3, .45)); at(RRCOR.piensa + 1.1, a => ticRR(a, 0, .5));
  at(RRCOR.soy + .2, a => redobleRR(a, RRCOR.torreE - RRCOR.soy - .4, 0, .5)); at(RRCOR.parados + .1, a => { timbalRR(a, .9, 50); for (const n of [62, 65, 69]) lead(n, a, .5, .3, 'sawtooth'); });
  at(RRCOR.parense + .2, a => redobleRR(a, RRCOR.cuerdaE - RRCOR.parense - .4, .1, .65)); at(RRCOR.faltacorona + .1, a => { timbalRR(a, 1, 50); for (const n of [64, 67, 70, 73]) lead(n, a, .5, .3, 'sawtooth'); });
  at(RRCOR.venia + .2, a => redobleRR(a, RRCOR.senala - RRCOR.venia - .3, .2, .8));
  at(RRCOR.senala + .15, a => { tintineoCB(a, .8); for (let k = 0; k < 5; k++) mbox([76, 80, 83, 88, 92][k], a + .15 + k * .1, .5); pad([64, 68, 71, 76], a + .1, 3.2, .7); });
  theme(E, RRCOR.dele, RRCOR.silla - .2, { drums: false, hats: true, chords: true, v: .4 }); at(RRCOR.silla + .4, a => { relinchoRR(a, 1); cascosRR(a + .5, 1.3, { vel: 1.2, v: .8, v0: .4 }); });
  at(RRCOR.cuidado, a => sirenaJefeCB(a, 1)); const CAMP = [RRCOR.c1, RRCOR.c2, RRCOR.c3, RRCOR.c4, RRCOR.c5, RRCOR.c6, RRCOR.c7, RRCOR.c8, RRCOR.c9, RRCOR.c10, RRCOR.c11, RRCOR.c12];
  jefeRR(E, RRCOR.cuidado + .4, RRCOR.c12, { campanadas: CAMP, v: .8, pedalFin: RRCOR.artaban - .3 });
  CAMP.forEach((c, i) => { const n = i + 1; at(c - (n === 12 ? 1.5 : 1.05), a => cuerdaRR(a, n === 12 ? 6 : 4, n === 12 ? 1.2 : 1)); at(c, a => tingSndRR(a, n, 1)); });
  /* la pelea: la silla carga antes de cada campanada (cascos en c − 2,3) y Ramiro la para (golpe en c − 1,45): son los instantes que usa 56_corona.js (CT_RR). Si esa escena está, cada golpe
     de su lista IMP_RR suena según su onomatopeya; si no, los cinco golpes de siempre */
  const KT = typeof CT_RR !== 'undefined' ? CT_RR : {}, atK = (t, f) => { if (Number.isFinite(t)) at(t, f); };
  for (const n of [1, 2, 4, 8, 9]) at(CAMP[n - 1] - 2.3, a => cascosRR(a, .8, { vel: 1.3, v: .7, v0: .4 })); at(RRCOR.c8 - 2.25, a => whoosh(a, 1, .9, 300, 2000));
  if (typeof IMP_RR !== 'undefined' && IMP_RR.length) { for (const I of IMP_RR) { const o = I.ono, v = clamp(.4 + .22 * (I.pw ?? 1), .5, 1.1);
      atK(I.t, a => { if (o === '¡TIN!') porcelanaRR(a, 1); else if (o === '¡ÑEC!') { crujeRR(a, 1); cloth(a + .1, .5, .5); } else if (o === '¡PSSSH!') splash(a, .6); else if (o === '¡BOING!') boingCB(a, .9, 240);
        else if (o === '¡PLOF!') { thump(a, .5, 120); cloth(a, .3, .8); } else if (o === '¡HOP!') whoosh(a, .3, .6, 600, 2200); else if (o === '¡ÑAC!') { noiseHit(a, .04, { type: 'bandpass', f: 1800, q: 3, vol: .09 }); creak(a + .03, .5); }
        else if (o === '¡CRAC!') { noiseHit(a, .05, { type: 'highpass', f: 1500, vol: .12 }); thump(a, .5, 140); } else if (I.by === 's') cozRR(a, v); else { pafRR(a, v * (I.pw >= 3 ? 1.25 : 1)); if (I.pw >= 3) boom(a + .02, .3); } }); }
    atK(KT.carga, a => cascosRR(a, .75, { vel: 1.3, v: .7, v0: .5 })); atK(KT.ole, a => whoosh(a, .35, .6, 500, 2200)); for (const h of KT.hops || []) atK(h, a => { cascoRR(a, .8); cascoRR(a + .07, .6, 1.1); }); atK(KT.para, a => crujeRR(a, .7)); }
  else { for (const n of [1, 2, 4, 8, 9]) at(CAMP[n - 1] - 1.45, a => { n === 2 ? cozRR(a, 1) : pafRR(a, .9); if (n === 4) cloth(a, .4, 1); });
    at(RRCOR.salto + 1.2, a => porcelanaRR(a, 1)); at(RRCOR.sesienta + .9, a => { crujeRR(a, 1); cloth(a + .1, .5, .5); }); at(RRCOR.suelta + .3, a => porcelanaRR(a, .8)); }
  at(RRCOR.radio + .1, a => { noiseHit(a, .35, { type: 'bandpass', f: 1200, f2: 3200, q: 2, vol: .05 }); for (let k = 0; k < 4; k++) lead([79, 83, 86, 91][k], a + .4 + k * .13, .11, .22, 'square'); });
  at(RRCOR.subeE + .2, a => { psshCB(a, 1.0, 1); whoosh(a + .2, 1.2, .8, 300, 2200); }); S(RRCOR.lineas + .3, 3, .5, (a, k) => clicCentralCB(a, .7)); at(RRCOR.sietefeE - .3, a => selloJ(a, .9));
  at(CAMP[8] - 3, a => ferminNotasCB(a, 6, .5)); at(RRCOR.salto + .3, a => whoosh(a, .5, .6, 500, 2400)); S(RRCOR.llega + .1, 7, .2, a => porcelanaRR(a, .6));
  at(RRCOR.sesienta + 1.5, a => pad([64, 68, 71, 76], a, 4.2, .9)); at(RRCOR.quieta + .2, a => { cascoRR(a, .5); cascoRR(a + .3, .35); crujeRR(a + .5, .5); });
  S(RRCOR.sevilla + .1, 6, .2, (a, k) => mbox([81, 78, 81, 83, 81, 78][k], a, .35)); at(RRCOR.perdioE - .2, a => risasJ(a, 1, .3));
  at(RRCOR.c12 + 1.0, a => pad([52, 59, 64, 68], a, 6, .9)); at(RRCOR.feE - .35, a => { selloRR(a, 1); campanaTP(74, a + .05, .5); }); S(RRCOR.feE + .1, 5, .22, a => papelRR(a, .5));
  at(VUELVE_RR, a => tictacVuelveRR(a, 1));
  for (let k = 0; k < 8; k++) tictacRR(E, VUELVE_RR + 1.5 + k * .27, RRART.quieto + 2.5, { v: .2, v1: .02, per: .5 * [1, .75, 1.5, .5, 1.25, .66, 2, .9][k], f: [1.3, .8, 1.6, 2.1, .7, 1.15, .5, 1.8][k] });
  S(VUELVE_RR + 1.8, 7, .38, (a, k) => campanaTP([76, 83, 80, 88, 71, 85, 92][k], a, .3)); at(VUELVE_RR + 2.2, a => vitoresTP(a, 2.4, .7));
  /* ARTABÁN: el tictac, otra vez (hasta el final del epílogo); el minué en caja, lento; «Por eso vuelven»: un pad cálido y el minué en mayor; el haba; «¡Todos los años!»;
     la torre da las 0:01; la canción de cumpleaños de Pipa; Piloto enciende la vela; «Por favor»: el vals del Conde en mayor; el dedal */
  tictacRR(E, VUELVE_RR + 2.4, RREPI.END - .3, { v: .15 });
  temaReyRR(E, RRART.quieto + .5, RRART.acaban - .3, { box: true, v: .42, vel: .72, roto: .04 });
  at(RRART.vuelven + .3, a => pad([50, 57, 62, 66, 69], a, 6.5, .9)); temaReyRR(E, RRART.vuelvenE - .9, RRART.unhaba - .2, { box: true, mayor: true, v: .45, vel: .8, roto: 0 });
  at(RRART.haba + .55, a => { cloth(a, .5, .7); tone(1568, a + .5, .3, .022, 'sine'); thump(a + 1.15, .12, 300); noiseHit(a + 1.15, .03, { type: 'bandpass', f: 2200, q: 3, vol: .04 }); }); at(RRART.pagar + .9, a => { contrabajoCB(38, a, .5, .7); contrabajoCB(45, a + .3, .5, .6); });
  at(RRART.fe + .5, a => { selloJ(a, .9); campanaTP(72, a + .05, .35); }); at(RRART.elanoE - .6, a => { mbox(86, a, .35); mbox(90, a + .4, .3); });
  temaReyRR(E, RRART.todos + .2, RRART.tic - .2, { box: true, mayor: true, v: .5, roto: 0 }); at(RRART.todos2 + .3, a => pad([50, 57, 62, 66], a, 4, .7));
  at(RRART.tic + .9, a => { ticRR(a, 0, 1.6, .5); thump(a, .3, 120); tone(1760, a + .02, .25, .02, 'sine'); }); at(RRART.feliz + .3, a => { vitoresTP(a, 2.6, .8); partyHorn(a + .5); }); cumpleRR(E, RRART.feliz + .5, { v: .6 });
  at(RRART.vela + 1.3, a => { whoosh(a, .35, .4, 500, 1600); noiseHit(a + .1, .3, { type: 'lowpass', f: 600, vol: .06, brown: true, atk: .05 }); }); at(RRART.vela + 2.2, a => vitoresTP(a, 1.3, .4));
  temaCondeCB(E, RRART.gusto, RRART.dedal + .3, { box: true, mayor: true, v: .35 });
  at(RRART.dedal + .5, a => psshCB(a, .45, .7)); at(RRART.dedal + 1.5, a => tintineoCB(a, .9)); at(RRART.dedal + 2.2, a => { for (let k = 0; k < 4; k++) burbujaNaceCB(a + k * .12, .35, 700 + k * 120); });
  /* SIETE DE ENERO: el tictac y la marcha del alcalde, tranquila; las agujas de punto de Paz; «Nadie»: una nota grave y cuadrada (Rejilla); «Todos los días»: el tema de Rosa */
  marchaMO(E, RREPI.A + .4, RREPI.quienmanda - .2, .5); S(RREPI.plaza + .5, 6, .55, (a, k) => tone(2400 + (k % 2) * 300, a, .03, .012, 'triangle'));
  at(RREPI.nadie + .3, a => { tone(NT(38), a, 3.2, .05, 'square', null, AU.bM); pad([38, 45], a, 3.4, .6, 'square'); });
  temaRosaTP(E, RREPI.vuelves - .2, RREPI.END - .2, { v: .7, strings: true }); at(RREPI.sombrero + .5, a => cloth(a, .5, .6));
  /* LA JUNTA: el órgano, muy bajo; el silencio (una gota); Caudal abre su propia puerta y baraja; reparte (dieciséis naipes) y el órgano, casi alegre; ¡MUS! */
  villain(E, RRJUN.A + .3, RRJUN.quienE, .26); at(RRJUN.silencio + 1.2, a => gotaP(a, .5)); at(RRJUN.mus + .3, a => organ([48, 52, 55], a, 2.2, .25)); at(RRJUN.yose + 1.35, a => { creak(a, .7); clang(a + .25, .2); }); at(RRJUN.yose + 1.9, a => barajaRR(a, 1, 1));
  S(RRJUN.cartas + .4, 16, .15, a => noiseHit(a, .05, { type: 'bandpass', f: 2600, f2: 1500, q: 2, vol: .04 }));
  [[0, [48, 52, 55]], [.6, [53, 57, 60]], [1.2, [55, 59, 62]], [1.8, [55, 59, 62, 65]]].forEach(([d, ch]) => at(RRJUN.cartas + .5 + d, a => { organ(ch, a, .45, .4); tri(ch[0] - 12, a, .4, .6); if (d < 1.8) organ(ch, a + .3, .2, .25); }));
  at(RRJUN.cartas + 3.11, a => { organ([48, 52, 55, 60, 64], a, 1.5, .5); tri(36, a, 1.2, .7); });
  /* CARTEL: el minué en re mayor, en clave (la pregunta y la respuesta); la Torre Sinergia se apaga planta a planta (un clic por planta); y, al final, una nota grave: Rejilla */
  at(RRCAR.A + .3, a => timbalRR(a, .9, 50)); temaReyRR(E, RRCAR.A + .3, RRCAR.END, { mayor: true, v: 1.1, cuerdas: .8, forma: [0, 1, 2, 3, 6, 7], una: true });
  S(RRCAR.A + 6.5, 30, .135, (a, k) => tone(1500 - k * 28, a, .03, .006, 'square'));
  at(RRCAR.A + 11.3, a => { tone(NT(26), a, 3.4, .16, 'sine', null, AU.bM); tone(NT(38), a, 3.4, .09, 'triangle', null, AU.bM); pad([38, 45], a, 3, .9, 'sawtooth'); });
  return E; }
function filmAudioInitRR() { AU.vol = 2.9;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('plaza', AU.brown, 'bandpass', 380, .7);
  auBed('viento', AU.white, 'bandpass', 900, .5); auBed('agua', AU.white, 'bandpass', 1800, .5); auBed('gas', AU.white, 'bandpass', 5200, 2); auBed('fuego', AU.brown, 'bandpass', 240, 1.2); auBed('disco', AU.white, 'highpass', 5200, .5); }
/* dónde estamos: club · tit · cocina · plaza (la gala) · parado (de RRROY.paran al decreto segundo: solo viento) · plazaRey · plazaBis · plazaTer · alma · hotel · sepia (1962) ·
   plazaNoche · torre · plazaViva (los relojes han vuelto) · boveda · fin */
function lugarRR(t) { const L = [[RRCAJ.END, 'club'], [RRTTL.END, 'tit'], [RRVIS.END, 'cocina'], [RRROY.paran, 'plaza'], [RRROY.decreto2, 'parado'], [RRROY.END, 'plazaRey'], [RRBIS.ter, 'plazaBis'], [RRBIS.END, 'plazaTer'], [RRALM.END, 'alma'],
    [RRPAZ.flash + .15, 'hotel'], [RRPAZ.despues - .2, 'sepia'], [RRPAZ.cajon + .15, 'hotel'], [RRPAZ.olvido + 3, 'sepia'], [RRPAZ.END, 'hotel'], [RRTOR.esfera, 'plazaNoche'], [RRTOR.cae + 1.6, 'torre'], [VUELVE_RR + 1.5, 'plazaNoche'], [RRART.END, 'plazaViva'], [RREPI.END, 'plaza'], [RRJUN.END, 'boveda']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
/* los ambientes, muy por debajo de la música; cuando se paran los relojes, se van de golpe */
const AMB_RR = .12;
function filmBedsRR(t, n) { const P = lugarRR(t), k = AMB_RR, pl = P.startsWith('plaza'), tc = Math.abs(t - RRROY.paran) < .8 ? .03 : .4, G = { plaza: .05, plazaRey: .02, plazaBis: .03, plazaTer: .015, plazaNoche: .008, plazaViva: .04 },
    R = { club: .05, cocina: .03, alma: .05, hotel: .04, sepia: .02, boveda: .06 }, V = { parado: .008, torre: .05, plazaNoche: .02, plazaTer: .012, plazaRey: .012, boveda: .01 };
  bedSet('hiss', .003 * k, n, tc); bedSet('room', (R[P] ?? 0) * k, n, tc); bedSet('gente', (G[P] ?? 0) * k, n, tc); bedSet('plaza', (pl ? .04 : 0) * k, n, tc); bedSet('viento', (V[P] ?? 0) * k, n, tc);
  bedSet('agua', (pl ? .018 : 0) * k, n, tc); bedSet('gas', (pl ? .012 : 0) * k, n, tc); bedSet('fuego', (P === 'cocina' ? .05 : 0) * k, n, tc); bedSet('disco', (P === 'sepia' ? .09 : 0) * k, n, tc); }
