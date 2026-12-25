/* =====================================================================
   SKI · LA RECOLECTORA (capítulo 4, K2) · prefijo rec
   Un limo babosa enorme, translúcido, verde grisáceo pálido, educadísimo, con chistera. Dentro le flotan frascos de
   éter negro con reflejo morado, como en una despensa; se ven a través de ella, deformados. Dos antenas-ojo lentas.
   No cabe en la rejilla: se pinta píxel a píxel (un campo de gotas que se funden, luz de gelatina y lo de dentro
   refractado), al tamaño de píxel de SKI (2,6 cm), una vez por estado (12 estados por segundo) y con caché.

   API (todo función de t; nada se pinta al cargar):
   · recolectoraSK(put_, t, x, z, o) → R · el personaje con el centro de su base en (x, o.y, z), mirando a la derecha (o.dir: -1, a la izquierda).
       o.anim: 'reposo' | 'desliza' | 'hablar' | 'chistera' | 'tarjeta' | 'examina' | 'tarro' | 'inclina' | 'lapiz' | 'sentada' | 'paga'
       o.u (0…1): la fase del gesto (0 = sin empezar, 1 = hecho y sostenido; en 'chistera', 0 puesta → .5 en alto → 1 puesta otra vez);
                  sin o.u se usa (t - o.t0) / (o.dur || 1.6), recortado a 0…1
       o.hacia: [dx, alto] en cm desde su base (dx hacia donde mira): adónde alarga el seudópodo o las antenas (de serie, a SKI: [250, 105])
       o.chistera: false (sin ella) · o.tarro: 0…1 (el tarro: 0 dentro del cuerpo → 1 fuera, de pie en el suelo, delante) · o.kg, o.kg2, o.tacha, o.escribe (su etiqueta)
       o.sellos: n (en 'paga', los sellos sobre la tarjeta) · o.habla (true/false; de serie, si su línea de DLG se está escribiendo)
       o.mira: [mx, my] (-1…1: adónde miran las pupilas) · o.k (escala) · o.a (alfa) · o.luz (0…1 o [r,g,b] que multiplica) · o.sombra: false
       o.pantalla: [px, py, escala] (en px de pantalla: la base en (px, py), escala = px por píxel suyo)
     R: { cabeza, pies, ojos, boca, mano, tarjeta, tarro, etiqueta, chistera, lapiz, caja } en [x, alto, z] del mundo (caja: [x0, alto0, x1, alto1]);
        mide 285 cm hasta la coronilla y 335 con la chistera; de la cola al morro, unos 500 cm (de x-320 a x+180, mirando a la derecha)
   · recSombraSK(put_, t, x, z, o) · su silueta (con la chistera y las antenas), para el cristal de la puerta: o.col, o.a, o.k, o.dir, o.anim, o.pantalla
   · recRastroSK(put_, t, pts, o) · el rastro brillante en el suelo: pts = [[x, z], …]; o.ancho (cm, 150), o.hasta (0…1), o.a, o.y, o.col
   · recTarjetaSK(put_, t, x, alto, z, o) · la tarjeta (39 × 26 cm; de cerca, legible); o.pantalla: [cx, cy, ancho en px] para el inserto; o.rot, o.sellos, o.a, o.moja (0…1)
   · recTarroSK(put_, t, x, z, o) · el tarro de pie en (x, o.y, z): 78 cm de ancho y 120 de alto (como SKI); o.kg ('4,9 kg'), o.tacha (0…1), o.kg2 ('6,3 kg'),
       o.escribe (0…1), o.k, o.a, o.dir; o.pantalla: [px, py, escala] (la base; con escala ≥ 3 px por píxel, la etiqueta se lee entera)
   · ELENCO.recolectora (retrato para el bocadillo), BOCADILLOS.recolectora (familia 'frasco': etiqueta de frasco, letra inglesa) y su nombre.

   CAPÍTULO 5 («Los Huecos», K2) · prefijo rec5 / REC5_. Sin las opciones nuevas, todo lo del capítulo 4 sale igual, píxel a píxel.
   · o.dentro: true · lleva dentro una figura: el Hueco pequeño (el 8 de 16_huecos.js; si no está ese archivo, una silueta), de pie entre los frascos, como en gelatina.
   · o.copia: true · uno de los frascos del pecho (el grande de delante) no lleva éter: lleva un papel enrollado con su cinta (la «copia»).
   · o.mesa: true · la mesa plegada, dentro (después de 'pliega').
   · o.haciaM / o.hacia2M: [x, alto, z] del MUNDO, en vez de o.hacia / o.hacia2 (se calculan con la cámara de ahora, aunque el punto esté a otro fondo).
   · o.anim nuevos (todos con o.u 0…1, como los de antes):
       'sirve'         alarga un seudópodo a la tetera (o.hacia: su base), la levanta, la inclina sobre la taza (o.hacia2: la base de la taza; de serie, 10 px
                       más allá), sirve, la devuelve a su sitio y recoge el seudópodo. De u = .2 a .9 la tetera la pinta ELLA (con la de 16_huecos.js; o.conTapa:
                       true si lleva la tapa puesta): quítala de la mesa ese rato. R.tetera (la base), R.vierte (true mientras cae el chorro, u .5 … .7).
       'tapa'          se saca la tapa de dentro y se la pone a la tetera (o.hacia: donde queda la tapa). La pinta ella hasta u = .7; desde ahí, puesta (R.puesta).
       'costados'      enseña los costados: dos muñones que se abren y se encogen de hombros («No tengo con qué.»). Reversible (baja o.u).
       'senalaFrasco'  se señala desde fuera el frasco de la copia, con dos toquecitos (pone o.copia sola). R.frasco (el frasco), R.costado (su flanco).
       'blup'          expulsa la figura: toma aire (u < .3), la figura va al costado de delante y abulta (u .3 … .55), ¡blup! (u = .55) y sale volando, de pie y
                       brillante de baba, hasta o.hacia ([dx, alto] de sus pies; de serie [118, 30] px → 307 × 78 cm). La figura la pinta ELLA todo el gesto;
                       en u = 1 suéltala tú (huePuntalSK con desde: R.figura). R.figura (los pies), R.fuera (0…1), R.rot.
       'verguenza'     se quita la chistera y la baja hasta el pecho, la cabeza gacha y las antenas caídas. Reversible (baja o.u y se la pone).
       'pliega'        pliega la mesa (o.hacia: el centro del tablero): alarga el seudópodo (u < .3), la aplasta (u .3 … .45: en u = .45 cambia tú a la mesa
                       plegada), la agarra y, desde u = .6, la pinta ELLA: se la lleva dentro (en u = 1, pásale o.mesa: true). R.plegada, R.llevaMesa.
       'aplana'        se aplana (u < .3), el charco se escurre por la rendija (u .3 … .8) y, cuando ya no queda nada, un seudópodo fino vuelve por la chistera,
                       la aplasta y se la lleva (u .84 … 1). Ponla CENTRADA delante de la puerta: o.hacia = [media anchura de la rendija, alto de la rendija sobre
                       su suelo en pantalla] en cm (de serie [52, 10]). En u = 1 no queda nada.
     R (además): figura, fuera, rot, tetera, vierte, puesta, frasco, costado, plegada, llevaMesa.
   · el tarro del capítulo 5: recTarroSK(put_, t, x, z, { kg: '6,3 kg', kg2: '7,1 kg', tacha: 0…1, escribe: 0…1 }) (y lo mismo en o.kg… de recolectoraSK).
   ===================================================================== */
const REC_W_SK = 330, REC_H_SK = 206, REC_AX_SK = 140, REC_AY_SK = 190, REC_CM_SK = 2.6, REC_T_SK = .3;
const REC_GEL_SK = [[34, 56, 60], [62, 96, 92], [98, 134, 122], [138, 172, 152], [182, 208, 182], [222, 238, 214]];
const REC_COL_SK = { borde: [26, 44, 50], brillo: [250, 255, 244], sombra: [22, 36, 44] };
const REC_FRASCO_SK = { pat: ['..cccc..', '..cCCc..', '.gGGGGg.', 'gG....Gg', 'gEEEEEEg', 'gEqEEEEg', 'gEqqEEEg', 'gEEEEeEg', 'gLLLLLEg', 'gLlLlLEg', 'gEEEEEeg', '.gggggg.'],
  pal: { c: [120, 86, 56], C: [170, 128, 84], g: [176, 206, 200], G: [226, 244, 236], '.': [150, 184, 174], E: [16, 10, 28], q: [186, 166, 255], e: [92, 58, 160], L: [232, 224, 196], l: [120, 100, 90] } };
/* dónde flotan los frascos: [gota del cuerpo (c pecho, r grupa, h cabeza), fx, fy (-1…1 dentro de la gota), escala, fase] · como baldas de despensa */
const REC_DESPENSA_SK = [['c', -.5, -.44, 2, .1], ['c', .06, -.5, 1.5, 1.7], ['c', .56, -.4, 1.5, 2.9], ['c', -.22, .12, 1.5, 4.1], ['c', .36, .1, 2, 5.3], ['c', .02, .62, 1.25, .7],
  ['r', -.56, -.34, 1.5, 2.2], ['r', -.08, -.46, 2, 3.4], ['r', -.3, .24, 1.25, 5.8], ['r', .2, .2, 1.5, 1.2], ['h', -.32, -.22, 1, 3.9]];
const REC_BUF_SK = {};
const REC_CACHE_SK = new Map();
function recCacheSK(key, hazlo, max = 28) { let c = REC_CACHE_SK.get(key); if (c) { REC_CACHE_SK.delete(key); REC_CACHE_SK.set(key, c); return c; }
  c = hazlo(); REC_CACHE_SK.set(key, c); if (REC_CACHE_SK.size > max) REC_CACHE_SK.delete(REC_CACHE_SK.keys().next().value); return c; }
const recSmSK = x => { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
const recHashSK = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const REC_BAYER_SK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);

/* ---------- el tarro: cristal, tapón de corcho y la etiqueta SKI (aprox.) · e = píxeles por píxel de SKI (1: en el mundo; 3 o más: se lee) ---------- */
function recTarroLienzoSK(e = 1, o = {}) {
  const kg = o.kg === undefined ? '4,9 kg' : o.kg, kg2 = o.kg2 || '6,3 kg', tacha = Math.round(recSmSK(o.tacha || 0) * 8) / 8, escribe = Math.round(Math.max(0, Math.min(1, o.escribe || 0)) * 8) / 8;
  return recCacheSK(`tarro|${e}|${kg}|${kg2}|${tacha}|${escribe}`, () => {
    const w = 32 * e, h = 48 * e, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
    const set = (x, y, col, a = 255) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = a; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x + .5) / e - 16, v = (h - y - .5) / e;   /* u: -16…16, v: 0 abajo … 48 */
      if (v > 41) { if (Math.abs(u) < 10.5 - (v > 46.5 ? 1 : 0)) { const lz = u < -6 ? 1 : u > 6 ? -1 : 0; set(x, y, v > 46 || Math.abs(u) > 9.5 ? [104, 74, 48] : lz > 0 ? [198, 156, 104] : lz < 0 ? [128, 94, 62] : (Math.floor(u * 1.3 + v * 2.1) % 5 === 0 ? [140, 102, 66] : [168, 126, 82])); } continue; }
      const hw = v > 38 ? 11.5 : v > 34 ? 11.5 + (38 - v) * .9 : v < 3 ? 15 - (3 - v) * (3 - v) * .22 : 15; if (Math.abs(u) > hw) continue;
      const borde = Math.abs(u) > hw - 1 || v < 1 || (v > 38 && v <= 39), dentro = hw - Math.abs(u);
      if (borde) { set(x, y, u < 0 ? [226, 246, 240] : [150, 190, 186], 250); continue; }
      let col = [170, 208, 202], a = 64;
      if (u > -12 && u < -9.5 && v > 5 && v < 33) { col = [250, 255, 250]; a = 190; } else if (u > -8.6 && u < -7.8 && v > 9 && v < 27) { col = [250, 255, 250]; a = 130; }
      else if (u > 10.5 && u < 12 && v > 8 && v < 20) { col = [236, 250, 246]; a = 120; } else if (v < 3.2) { col = [120, 168, 166]; a = 150; } else if (dentro < 2.2) { col = [140, 186, 182]; a = 110; }
      else if (v > 36) { col = [200, 230, 224]; a = 110; }
      set(x, y, col, a); }
    /* la etiqueta */
    const lx0 = Math.round(3 * e), lx1 = Math.round(29 * e), ly0 = h - Math.round(31 * e), ly1 = h - Math.round(9 * e);
    for (let y = ly0; y < ly1; y++) for (let x = lx0; x < lx1; x++) { const b = x === lx0 || x === lx1 - 1 || y === ly0 || y === ly1 - 1, b2 = e >= 3 && (x === lx0 + 2 || x === lx1 - 3 || y === ly0 + 2 || y === ly1 - 3);
      set(x, y, b ? [150, 132, 100] : b2 ? [176, 160, 126] : recHashSK(x, y) < .06 ? [226, 216, 186] : [240, 232, 206]); }
    g.putImageData(im, 0, 0);
    const tinta = '#2a2030', lapiz = '#5a5a66';
    if (e >= 3 && typeof pxText === 'function') { const p = Math.floor(e / 3), cx = (lx0 + lx1) / 2, T = (s, y, q, col) => pxText(g, s, Math.round(cx - s.length * 3 * q + q / 2), y, q, col);
      T('SKI', ly0 + 2 * p, 2 * p, tinta); T('(aprox.)', ly0 + 23 * p, p, tinta);
      if (kg) { const yk = ly0 + 34 * p, wk = kg.length * 6 * p; T(kg, yk, p, tinta);
        if (tacha > 0) { g.fillStyle = lapiz; const x0 = Math.round(cx - wk / 2 - 2 * p), L = Math.round((wk + 4 * p) * tacha); for (let i = 0; i < L; i += p) { g.fillRect(x0 + i, yk + 5 * p + Math.round(Math.sin(i / p * .9) * .8) * p, p, p); g.fillRect(x0 + i, yk + 7 * p + Math.round(Math.cos(i / p * .7) * .8) * p, p, p); } }
        if (escribe > 0) { const s = kg2.slice(0, Math.ceil(kg2.length * escribe)); pxText(g, s, Math.round(cx - kg2.length * 3 * p + p), yk + 12 * p, p, lapiz); g.fillStyle = lapiz; g.fillRect(Math.round(cx - kg2.length * 3 * p), yk + 23 * p, Math.round(kg2.length * 6 * p * escribe), p); } } }
    else { /* a tamaño de mundo: SKI y dos renglones */ g.fillStyle = tinta; const rows = ['XXX.X.X.X', 'X...X.X.X', 'XXX.XX..X', '..X.X.X.X', 'XXX.X.X.X']; const x0 = Math.round(16 * e - 4.5 * e), y0 = ly0 + 3 * e;
      rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === 'X') g.fillRect(x0 + i * e, y0 + j * e, e, e); }));
      g.fillStyle = '#6a5a60'; for (let i = 0; i < 12; i++) if (i % 4 !== 3) g.fillRect(lx0 + (7 + i) * e, y0 + 8 * e, e, e);
      if (kg) { for (let i = 0; i < 9; i++) if (i !== 3 && i !== 6) g.fillRect(lx0 + (8 + i) * e, y0 + 12 * e, e, e);
        if (tacha > 0) { g.fillStyle = lapiz; g.fillRect(lx0 + 7 * e, y0 + 12 * e, Math.round(11 * tacha) * e, e); g.fillRect(lx0 + 7 * e, y0 + 11 * e, Math.round(6 * tacha) * e, e); }
        if (escribe > 0) { g.fillStyle = lapiz; for (let i = 0; i < Math.round(9 * escribe); i++) if (i !== 3 && i !== 6) g.fillRect(lx0 + (8 + i) * e, y0 + 15 * e, e, e); } } }
    c.pix = g.getImageData(0, 0, w, h).data; return c; }); }

/* ---------- la tarjeta ---------- */
/* de inserto: 196 × 124, legible. moja: 0…1 (la gota que le cuelga); sellos: n encima */
function recTarjetaLienzoSK(o = {}) { const sellos = Math.max(0, Math.min(40, Math.round(o.sellos || 0))), moja = Math.round(Math.max(0, Math.min(1, o.moja ?? .5)) * 6) / 6;
  return recCacheSK(`tarjeta|${sellos}|${moja}`, () => { const w = 196, h = 124 + 14, c = mk(w, h), g = c.getContext('2d'), R = (x, y, a, b, col) => { g.fillStyle = col; g.fillRect(x, y, a, b); };
    R(2, 0, w - 4, 124, '#7c9486'); R(0, 2, w, 120, '#7c9486'); R(2, 2, w - 4, 120, '#f1ecd6');
    for (let k = 0; k < 260; k++) R(Math.floor(recHashSK(k, 1) * (w - 6)) + 3, Math.floor(recHashSK(k, 2) * 116) + 4, 1 + Math.floor(recHashSK(k, 3) * 2), 1, recHashSK(k, 4) < .5 ? '#e6dfc4' : '#f8f5e6');
    /* la orla: doble filete con esquinas de voluta */
    for (const [m, col] of [[6, '#5c7a6c'], [9, '#a9bdae']]) { R(m + 4, m, w - 2 * m - 8, 1, col); R(m + 4, 123 - m, w - 2 * m - 8, 1, col); R(m, m + 4, 1, 124 - 2 * m - 8, col); R(w - 1 - m, m + 4, 1, 124 - 2 * m - 8, col);
      for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? w - 1 - m : m, y = sy ? 123 - m : m, dx = sx ? -1 : 1, dy = sy ? -1 : 1; for (let k = 1; k <= 3; k++) { R(x + dx * k, y + dy * (4 - k), 1, 1, col); } } }
    /* la gota de éter, arriba, entre dos rayas */
    const cx = w / 2; for (let j = 0; j < 11; j++) { const r = j < 5 ? j * .7 : 3.6 * Math.sqrt(Math.max(0, 1 - Math.pow((j - 7) / 4, 2))); for (let i = -Math.round(r); i <= Math.round(r); i++) R(cx + i, 15 + j, 1, 1, i === -1 && j > 5 && j < 9 ? '#b6a6ff' : j > 8 && i > 0 ? '#3c2a66' : '#140e22'); }
    R(cx - 60, 21, 48, 1, '#5c7a6c'); R(cx + 13, 21, 48, 1, '#5c7a6c'); R(cx - 52, 23, 40, 1, '#a9bdae'); R(cx + 13, 23, 40, 1, '#a9bdae');
    if (typeof pxText === 'function') { const T = (s, y, p, col) => pxText(g, s, Math.round(cx - s.length * 3 * p + p / 2), y, p, col);
      T('LA RECOLECTORA', 30, 2, '#241a30'); R(cx - 84, 55, 168, 1, '#5c7a6c'); R(cx - 3, 54, 6, 3, '#5c7a6c');
      T('Compro éter', 60, 1, '#3a2c44'); T('·  Todos los mundos  ·', 76, 1, '#3a2c44'); T('Pago al peso', 92, 1, '#3a2c44'); R(cx - 36, 106, 72, 1, '#a9bdae'); }
    /* húmeda: brillo de baba en una esquina y la gota que cuelga */
    g.globalAlpha = .5; for (let k = 0; k < 90; k++) { const a = recHashSK(k, 9) * 1.57, r = 10 + recHashSK(k, 10) * 34; R(Math.round(w - 6 - Math.cos(a) * r), Math.round(118 - Math.sin(a) * r), 2, 1, recHashSK(k, 11) < .4 ? '#ffffff' : '#bfe0cc'); } g.globalAlpha = 1;
    for (let x = w - 40; x < w - 4; x++) { const hh = Math.round(3 + 2 * Math.sin(x * .5) + 2 * Math.sin(x * .23)); R(x, 122 - hh, 1, hh, 'rgba(170,214,190,.55)'); }
    { const gx = w - 22, L = Math.round(3 + 9 * moja); R(gx, 122, 3, L, 'rgba(160,206,182,.8)'); R(gx - 1, 122 + L, 5, 3, 'rgba(160,206,182,.85)'); R(gx, 125 + L, 3, 1, 'rgba(160,206,182,.85)'); R(gx, 122 + L, 1, 2, '#f4fff8'); }
    /* los sellos, en montoncitos desordenados */
    for (let k = 0; k < sellos; k++) { const col = ['#b84a4a', '#3f7a8c', '#c89a3c', '#6a8a52', '#8a5aa6'][k % 5], x = 16 + Math.floor(recHashSK(k, 21) * (w - 56)), y = 12 + Math.floor(recHashSK(k, 22) * 84);
      R(x - 1, y - 1, 24, 28, 'rgba(30,24,40,.22)'); R(x, y, 22, 26, '#f6f1de'); for (let q = 0; q < 22; q += 3) { R(x + q, y - 1, 2, 1, '#f6f1de'); R(x + q, y + 26, 2, 1, '#f6f1de'); } for (let q = 0; q < 26; q += 3) { R(x - 1, y + q, 1, 2, '#f6f1de'); R(x + 22, y + q, 1, 2, '#f6f1de'); }
      R(x + 2, y + 2, 18, 22, col); R(x + 4, y + 4, 14, 12, 'rgba(255,255,255,.28)'); R(x + 8, y + 7, 6, 6, 'rgba(20,14,34,.75)'); R(x + 5, y + 19, 12, 2, 'rgba(255,255,255,.6)'); }
    return c; }); }
/* de mundo: 15 × 10 px de SKI */
function recTarjetaPixSK(sellos) { return recCacheSK('tarjetaPix' + (sellos ? 1 : 0), () => { const c = mk(15, 10 + 3), g = c.getContext('2d'), R = (x, y, a, b, col) => { g.fillStyle = col; g.fillRect(x, y, a, b); };
  R(0, 0, 15, 10, '#6c8678'); R(1, 1, 13, 8, '#f1ecd6'); R(7, 2, 1, 2, '#140e22'); R(3, 4, 9, 1, '#241a30'); R(4, 6, 7, 1, '#6a5c70'); R(5, 7, 5, 1, '#8a7c8a'); R(12, 7, 2, 2, '#cfeadb'); R(12, 10, 1, 2, 'rgba(170,214,190,.9)');
  if (sellos) { R(2, 2, 4, 4, '#b84a4a'); R(6, 3, 4, 4, '#3f7a8c'); R(9, 1, 4, 4, '#c89a3c'); R(4, 5, 4, 3, '#6a8a52'); R(3, 3, 2, 1, '#f6f1de'); R(10, 2, 2, 1, '#f6f1de'); }
  c.pix = g.getImageData(0, 0, 15, 13).data; return c; }); }

/* =====================================================================
   CAPÍTULO 5 · la figura de dentro, la copia, la tetera, la tapa, la mesa y los ocho gestos nuevos (px suyos: x hacia donde mira, y hacia arriba)
   ===================================================================== */
const REC5_ANIM_SK = ['sirve', 'costados', 'senalaFrasco', 'tapa', 'blup', 'verguenza', 'pliega', 'aplana'];
const REC5_COPIA_SK = { pat: ['..cccc..', '..cCCc..', '.gGGGGg.', 'gG....Gg', 'g..PP..g', 'g.PPpP.g', 'g.PRRP.g', 'g.PRRP.g', 'g.PPpP.g', 'g..Pp..g', 'g......g', '.gggggg.'],
  pal: { ...REC_FRASCO_SK.pal, P: [246, 238, 212], p: [198, 184, 150], R: [196, 56, 60] } };
const REC5_SK = {};
/* los píxeles de un lienzo (RGBA) con su pie: { d, w, h, ax, ay, caja } */
function rec5PixSK(c, ax, ay) { const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 127) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { d, w, h, ax, ay, caja: [x0, y0, x1, y1] }; }
/* la figura: el Hueco pequeño de K1 (16_huecos.js), seco o con baba; si no está, una silueta de respaldo */
function rec5FigPixSK(baba) { const key = baba ? 'figB' : 'fig'; if (REC5_SK[key]) return REC5_SK[key];
  if (typeof hueLienzoSK === 'function') { try { const c = hueLienzoSK(8, baba ? { baba: 1 } : {}); return (REC5_SK[key] = rec5PixSK(c, 72.5, 94.5)); } catch (err) { /* respaldo */ } }
  const c = mk(40, 46), g = c.getContext('2d'), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, N = '#0e091a', V = '#603eaa';
  for (let y = 0; y < 46; y++) { const hw = y < 4 ? 3 + y : y < 12 ? 7 : y < 15 ? 5 : Math.min(11, 6 + (y - 15) * .22), x0 = Math.round(20 - hw), x1 = Math.round(20 + hw); R(x0, y, x1 - x0, 1, N); R(x0, y, 1, 1, V); if (y % 3 === 0) R(x1 - 1, y, 1, 1, V); }
  R(17, 5, 7, 6, '#2a2440'); R(18, 7, 2, 2, N); R(22, 7, 2, 2, N); R(16, 22, 8, 9, '#04020a'); if (baba) for (let x = 12; x < 28; x += 3) R(x, 1 + (x % 5), 1, 3 + (x % 4), '#b6d0b6');
  return (REC5_SK[key] = rec5PixSK(c, 20.5, 45.5)); }
/* la mesa plegada: la de K1 si está; si no, un tablero con el mantel doblado */
function rec5MesaPixSK() { if (REC5_SK.mesa) return REC5_SK.mesa;
  if (typeof hueUtilIdSK === 'function' && typeof elencoCanvas === 'function') { try { const c = elencoCanvas(hueUtilIdSK('mesaPlegada', {}), {}); return (REC5_SK.mesa = rec5PixSK(c, 25.5, 6)); } catch (err) { /* respaldo */ } }
  const c = mk(44, 8), g = c.getContext('2d'); g.fillStyle = '#2a1b19'; g.fillRect(0, 2, 44, 6); g.fillStyle = '#64402c'; g.fillRect(1, 3, 42, 4); g.fillStyle = '#f0ead2'; g.fillRect(8, 0, 26, 3); g.fillStyle = '#a89468'; g.fillRect(8, 2, 26, 1);
  return (REC5_SK.mesa = rec5PixSK(c, 22.5, 4)); }
/* estampa unos píxeles girados (ang + = hacia donde mira) con su pie en (cx, cy) del búfer */
function rec5EstampaSK(d, w, h, F, cx, cy, ang, alfa = 255) { const ca = Math.cos(ang || 0), sa = Math.sin(ang || 0), [x0, y0, x1, y1] = F.caja; if (x1 < x0) return;
  const R = Math.ceil(Math.hypot(Math.max(F.ax - x0, x1 - F.ax), Math.max(F.ay - y0, y1 - F.ay))) + 2;
  for (let y = Math.max(0, Math.floor(cy - R)); y <= Math.min(h - 1, Math.ceil(cy + R)); y++) for (let x = Math.max(0, Math.floor(cx - R)); x <= Math.min(w - 1, Math.ceil(cx + R)); x++) {
    const dx = x + .5 - cx, dy = y + .5 - cy, sx = Math.floor(F.ax + dx * ca + dy * sa), sy = Math.floor(F.ay - dx * sa + dy * ca); if (sx < x0 || sx > x1 || sy < y0 || sy > y1) continue;
    const q = (sy * F.w + sx) * 4; if (F.d[q + 3] < 128) continue; const k = (y * w + x) * 4; d[k] = F.d[q]; d[k + 1] = F.d[q + 1]; d[k + 2] = F.d[q + 2]; d[k + 3] = alfa; } }
/* la cabeza en cada gesto: [lx, ly, la] */
function rec5CabezaSK(an, u, e, t) { const sm = recSmSK;
  if (an === 'verguenza') return [10 * e, -15 * e, -.36 * e];
  if (an === 'costados') return [-2 * e, 3 * e + Math.sin(t * 3) * .8 * e, .14 * e];
  if (an === 'senalaFrasco') return [3 * e, -5 * e, -.16 * e];
  if (an === 'blup') { const toma = sm(u / .28) * (1 - sm((u - .5) / .06)), d = Math.max(0, u - .55), rec = d > 0 ? Math.exp(-d * 7) * Math.cos(d * 26) : 0; return [-5 * toma + 9 * rec, 4 * toma - 5 * rec, .1 * toma - .22 * rec]; }
  if (an === 'aplana') return [0, 0, 0];
  const ex = an === 'sirve' ? sm(u / .2) * (1 - sm((u - .9) / .1)) : an === 'tapa' ? sm(u / .18) * (1 - sm((u - .86) / .14)) : sm(u / .25) * (1 - sm((u - .9) / .1));
  return [6 * ex, -4 * ex, -.1 * ex]; }
/* la figura: flotando de pie en el pecho; en 'blup', toma aire, va al costado, abulta, sale y vuela hasta o.hacia */
function rec5FiguraSK(S, P, G, B, an, u, t) { const sm = recSmSK, c5 = S.c5 = S.c5 || {};
  let x = G.c[0] - 3 + Math.sin(t * .27) * 1.6, y = G.c[1] - 25 + Math.sin(t * .36) * 1.8, ang = Math.sin(t * .22) * .07, fuera = 0;
  if (an === 'blup') { const H = P.hacia || [118, 30], toma = sm(u / .28), va = sm((u - .3) / .25), k = sm((u - .55) / .45), xb = 58, yb = 27;
    x += -7 * toma * (1 - va) + (xb - x) * va; y += 2 * toma * (1 - va) + (yb - y) * va; ang = ang * (1 - va) + .16 * va;
    if (u > .55) { const q = (u - .55) / .45; x = xb + (H[0] - xb) * q; y = yb + (H[1] - yb) * q + Math.sin(q * Math.PI) * 22; ang = .16 * (1 - k) + Math.sin(q * Math.PI) * .2; }
    fuera = sm((u - .5) / .1);
    /* el bulto del costado mientras empuja, y la gota que se despide con ella */
    const env = va * (1 - sm((u - .55) / .1)); if (env > .02) B(x + 2, y + 22, 13 * env + 2, 25 * env + 2);
    const got = sm((u - .55) / .05) * (1 - sm((u - .62) / .16)); if (got > .02) { const q = (u - .55) / .45; for (let i = 1; i <= 3; i++) B(xb + (x - xb) * (i / 4) * .8, yb + 22 + Math.sin(q * 3) * 4 - i * 2, 6 * got * (1 - i / 5), 6 * got * (1 - i / 5)); }
    c5.fuera = fuera; c5.rot = ang; }
  S.figura = { x, y, ang, fuera }; S.anc.figura = [x, y]; }
/* los gestos del seudópodo */
function rec5GestosSK(S, P, K) { const { an, u, e, t, pecho, pod, B, G } = K, sm = recSmSK, hac = P.hacia, c5 = S.c5 = S.c5 || {}; S.anc.costado = [G.c[0] + 49, G.c[1] - 6];
  if (an === 'sirve') { const T0 = hac || [70, 30], T2 = P.hacia2 || [T0[0] + 10, T0[1]], ex = sm(u / .2) * (1 - sm((u - .9) / .1)), lev = sm((u - .22) / .18) * (1 - sm((u - .76) / .14)), inc = sm((u - .42) / .1) * (1 - sm((u - .66) / .1));
    const bx = T0[0] + (T2[0] - 5 - T0[0]) * lev, by = T0[1] + (T2[1] + 5 - T0[1]) * lev + Math.sin(lev * Math.PI) * 2, rotT = .62 * inc;
    S.anc.mano = pod(pecho[0], pecho[1] - 2, bx - 6, by + 8 + 2 * inc, ex, 7, 3.6, -6); S.anc.tetera = [bx, by];
    if (u > .2 && u < .9) (S.util = S.util || []).push({ que: 'tetera', x: bx, y: by, rot: rotT, f: P.conTapa ? {} : { tapa: false } });
    if (inc > .7) S.chorro = { x: bx + 5, y0: by + 4, y1: T2[1] + 4 }; c5.vierte = inc > .7; }
  else if (an === 'tapa') { const T0 = hac || [70, 44], ex = sm(u / .18) * (1 - sm((u - .86) / .14)), q = sm((u - .14) / .5), A = [pecho[0] + 6, pecho[1] - 4];
    const x = A[0] + (T0[0] - A[0]) * q, y = A[1] + (T0[1] - A[1]) * q + Math.sin(q * Math.PI) * 10, suelta = u >= .7;
    S.anc.mano = suelta ? pod(pecho[0], pecho[1] + 6, T0[0] - 1, T0[1] + 6 + 4 * sm((u - .7) / .1), ex, 6.5, 3.2, -8) : pod(pecho[0], pecho[1] + 6, x - 1, y + 5, ex, 6.5, 3.2, -8);
    if (!suelta && ex > .35) (S.util = S.util || []).push({ que: 'tapa', x, y, rot: 0, f: {} }); c5.puesta = suelta; }
  else if (an === 'costados') { const w1 = Math.sin(t * 5) * 1.6 * e, w2 = Math.sin(t * 5 + 1.3) * 1.6 * e, alza = Math.sin(sm(u) * Math.PI * .5);
    pod(pecho[0] - 4, pecho[1] + 2, pecho[0] + 30, pecho[1] + 4 + 20 * alza + w1, e, 8.5, 5.4, -9);
    pod(G.r[0] - 34, G.r[1] + 10, G.r[0] - 66, G.r[1] + 14 + 22 * alza + w2, e, 8.5, 5.4, -9); }
  else if (an === 'senalaFrasco') { const J = S.frascos[4], toque = u > .62 ? Math.max(0, Math.sin((u - .62) / .38 * Math.PI * 4)) * 3 : 0, tx = Math.max(J.x + 30, G.c[0] + 58) - toque, ty = J.y + 6, ox = pecho[0] - 2, oy = pecho[1] + 20, cx = tx + 16, cy = oy + 6;
    const n = 14; let px = ox, py = oy; for (let i = 0; i <= n; i++) { const q = i / n * e, a = 1 - q; px = a * a * ox + 2 * a * q * cx + q * q * tx; py = a * a * oy + 2 * a * q * cy + q * q * ty; B(px, py, 7 - 3.6 * (i / n), 7 - 3.6 * (i / n)); }
    if (e > .9) B(px - 3.5, py - .5, 2.4, 2.4); S.anc.mano = [px, py]; S.anc.frasco = [J.x, J.y]; }
  else if (an === 'pliega') { const T0 = hac || [84, 28], ap = sm((u - .3) / .15), lleva = sm((u - .6) / .36), ex = sm(u / .25) * (1 - sm((lleva - .55) / .45));
    if (u < .6) { const y = T0[1] + 2 - ap * (T0[1] - 5); S.anc.mano = pod(pecho[0], pecho[1] - 2, T0[0] - 2, y, ex, 7.5, 4, u < .3 ? -8 : 4); }
    else { const dx = G.c[0] + 6, x = T0[0] + (dx - T0[0]) * lleva, y = 3 + (18 - 3) * lleva + Math.sin(lleva * Math.PI) * 7; S.mesa = { x, y, ang: -.3 * Math.sin(lleva * Math.PI), dentro: lleva > .93 ? 1 : 0 };
      if (ex > .02) S.anc.mano = pod(pecho[0], pecho[1] - 8, x + 14, y + 4, ex, 7.5, 4, 5); }
    c5.plegada = u >= .45; c5.llevaMesa = u >= .6; }
  else if (an === 'blup' && u > .5 && u < .82) { const b = S.frente.find(q => q.q === 'boca'); if (b) b.abre = 1; } }
/* se aplana, se escurre por la rendija y vuelve por la chistera (transforma la pose ya hecha) */
function rec5AplanaSK(S, P, u, t) { const sm = recSmSK, f = 1 - .9 * sm(u / .3), dr = sm((u - .3) / .5), H = P.hacia || [20, 4], hw = Math.max(6, H[0]), ys = H[1], ex = 1 + .32 * (1 - f), kx = ex * (1 - dr * (1 - hw / 150));
  const tx = x => x * kx, ty = y => { const q = y * f; return q + (ys + 1.5 - q) * dr; };
  S.blobs = dr > .985 ? [] : S.blobs.map(([x, y, rx, ry, a]) => [tx(x), ty(y), Math.max(2.2, rx * (1 + .2 * (1 - f)) * (1 - .8 * dr)), Math.max(1.3, ry * f * (1 - .75 * dr)), (a || 0) * f]);
  if (f < .55) { S.frascos = []; S.figura = null; S.mesa = null; S.tarro = null; }
  else for (const j of S.frascos) { j.x = tx(j.x); j.y = Math.max(7, ty(j.y)); }
  const hat = S.frente.find(q => q.q === 'chistera'), out = [];
  for (const q of S.frente) { if (q.q === 'chistera') continue; if (q.q === 'ojo') { if (dr > .3) continue; q.x = tx(q.x); q.y = Math.max(6, ty(q.y)); out.push(q); } else if (f > .6) { q.x = tx(q.x); q.y = ty(q.y); if (q.a) q.a *= f; out.push(q); } }
  S.frente = out;
  if (hat) { /* la chistera baja con ella, se queda en el suelo cuando el charco se va y un seudópodo fino vuelve a por ella */
    const pesca = sm((u - .84) / .06), tira = sm((u - .9) / .08), x0 = tx(hat.x) * (1 - .7 * dr), y0 = Math.max(ys + 1 + 4 * (1 - dr), ty(hat.y - 2));
    if (u < .985) { const x = x0 * (1 - tira), sy = 1 - .86 * tira; S.frente.push({ q: 'chistera', x, y: y0 + (ys - y0) * tira, a: hat.a * f * (1 - tira), ...(sy < 1 ? { sy } : {}) }); S.anc.chistera = [x, y0 + 11 * f];
      if (pesca > .02 && dr > .98) { const n = 7; for (let i = 0; i <= n; i++) { const q = i / n * pesca * (1 - tira * .2); S.blobs.push([x * q - 5 * q, ys + 1 + (y0 - ys) * q * (1 - tira), 2.3, 2.1, 0]); } } } }
  S.hx = 0; S.hy = 10 * f; S.anc.cabeza = [0, 12 * f]; }
/* o.haciaM / o.hacia2M (puntos del mundo) → o.hacia / o.hacia2 (cm en su plano), con la cámara de ahora */
function rec5HaciaSK(x, z, o) { if (o.pantalla || typeof PJ !== 'function') return o; const q = { ...o }, dir = o.dir === -1 ? -1 : 1, cell = recCeldaSK(z, o), P0 = toPx(PJ(x, -(o.y ?? 0), z));
  const conv = M => { const P1 = toPx(PJ(M[0], -(M[1] || 0), M[2] ?? z)); return [dir * (P1[0] - P0[0]) / cell * REC_CM_SK, (P0[1] - P1[1]) / cell * REC_CM_SK]; };
  if (o.haciaM) q.hacia = conv(o.haciaM); if (o.hacia2M) q.hacia2 = conv(o.hacia2M); return q; }
/* lo que lleva en el seudópodo (la tetera, la tapa), pintado encima de ella con la utilería de K1, y el chorro del té */
function rec5UtilSK(S, fx, fy, cell, dir, a, o) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a;
  if (S.chorro) { const C = S.chorro, x = Math.round(fx + dir * C.x * cell), y0 = Math.round(fy - C.y0 * cell), y1 = Math.round(fy - C.y1 * cell); for (let y = y0, i = 0; y < y1; y += cell, i++) { ctx.fillStyle = i % 3 === 1 ? '#e0b070' : '#a8643a'; ctx.fillRect(x - (dir < 0 ? cell : 0), y, cell, cell); } }
  ctx.restore(); T0();
  for (const q of S.util || []) { const X = fx + dir * q.x * cell, Y = fy - q.y * cell;
    if (typeof hueUtilIdSK === 'function' && typeof elencoCanvas === 'function' && typeof pxBlit === 'function') { const id = hueUtilIdSK(q.que, q.f), c = elencoCanvas(id, q.f), su = ELENCO[id].suelo ?? c.height - 1; pxBlit(c, X, Y + (c.height - 1 - su) * cell, cell, { flip: dir < 0, a, rot: q.rot ? dir * q.rot : 0 }); }
    else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(Math.round(X), Math.round(Y)); if (q.rot) ctx.rotate(dir * q.rot); const R = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x * cell, -y * cell, w * cell, h * cell); };
      if (q.que === 'tetera') { R(-6, 10, 12, 10, '#181c2c'); R(-5, 9, 10, 8, '#eef0f4'); R(5 * 1, 7, 4, 2, '#eef0f4'); R(-8, 8, 2, 5, '#c8ccd8'); R(-5, 6, 10, 1, '#4a68b8'); } else { R(-4, 3, 8, 3, '#181c2c'); R(-3, 2, 6, 1, '#eef0f4'); R(-1, 4, 2, 1, '#eef0f4'); }
      ctx.restore(); T0(); } } }

/* ---------- la pose: de (animación, fase, tic) a gotas, frascos, objetos y anclas (en px suyos: x hacia donde mira, y hacia arriba, desde el centro de la base) ---------- */
function recPoseSK(P) {
  const t = P.tk / 12, an = P.anim, u = P.u, S = { blobs: [], frascos: [], frente: [], anc: {}, suelo: 0, luz: P.luz, tarro: null }, B = (x, y, rx, ry, a) => { S.blobs.push([x, y, rx, ry, a || 0]); };
  const br = Math.sin(t * 1.15), br2 = Math.sin(t * 1.15 - 1.2), sent = an === 'sentada', des = an === 'desliza' ? 1 : 0, e = recSmSK(u), hac = P.hacia || [96, 40];
  let lx = 0, ly = 0, la = 0;
  if (an === 'inclina') { lx = 21 * e; ly = -25 * e; la = -.55 * e; }
  else if (an === 'examina') { lx = 24 * e + Math.sin(t * .8) * 5 * e; ly = -12 * e + Math.cos(t * .8) * 3 * e; la = -.3 * e; }
  else if (an === 'tarjeta' || an === 'paga' || an === 'lapiz' || an === 'tarro') { lx = 6 * e; ly = -4 * e; la = -.1 * e; }
  else if (an === 'hablar') { ly = Math.sin(t * 2.4) * 1.2; la = Math.sin(t * 1.3) * .04; }
  const hs = an === 'chistera' ? recSmSK((u - .16) / .26) * recSmSK((.84 - u) / .26) : 0, he = an === 'chistera' ? recSmSK(u / .16) * recSmSK((1 - u) / .16) : 0;
  if (an === 'chistera') { lx = 6 * hs; ly = -5 * hs; la = -.16 * hs; }
  /* capítulo 5: la cabeza en los gestos nuevos */
  const c5 = REC5_ANIM_SK.includes(an);
  if (c5) { const q = rec5CabezaSK(an, u, e, t); lx = q[0]; ly = q[1]; la = q[2]; }
  let G = {}, hx, hy;
  if (!sent) {
    const w = f => Math.sin(t * (des ? 3.4 : .9) - f) * (des ? 1 : .25);
    B(-12, 9, 84, 15);
    G.r = [-40 + 1.5 * w(1.4), 31 + .7 * br2 + 1.6 * w(1.6), 56, 33 + br2 + 1.4 * w(1.6)]; B(...G.r);
    G.c = [14 + lx * .25 + 1.5 * w(.4), 47 + br + ly * .15 + 1.4 * w(.6), 47, 45 + 1.2 * br + 1.2 * w(.6)]; B(...G.c);
    B(26 + lx * .6, 66 + br + ly * .5, 27, 27);
    hx = 38 + lx + 1.2 * w(0); hy = 81 + 1.5 * br + ly + w(-.3);
    for (let i = 0; i <= 6; i++) { const s = i / 6; B(-80 - s * 42, 13 - s * 8 + Math.sin(t * (des ? 3.4 : .8) - 2.6 - i * .9) * (des ? 2.4 : .8) * s, 17 - s * 11, 15 - s * 10); }
    /* el borde del pie, festoneado: la onda de la babosa corre de la cola al morro al deslizarse */
    for (let i = 0; i < 13; i++) { const x = -98 + i * 14 + Math.sin(t * (des ? 3.4 : .5) - i * 1.1) * (des ? 3 : 1); B(x, 2.5, 9, 4.5 + Math.max(0, Math.sin(t * (des ? 3.4 : .5) - i * 1.1)) * (des ? 2 : .6)); }
  } else {
    B(0, 14, 47, 19); G.r = [-4, 22, 40, 24]; G.c = [-2, 44 + br, 42, 40 + br]; B(...G.c); B(8, 63 + br, 26, 26);
    hx = 12 + lx; hy = 81 + 1.5 * br + ly; S.suelo = null;
    B(-46, 3, 12, 15); B(-50, -6 + Math.sin(t * .7) * 1, 7, 9); B(45, 1, 12, 17); B(49, -9 + Math.sin(t * .9 + 1) * 1.5, 7, 10); B(18, -6 + Math.sin(t * .8) * 1.5, 8, 10); B(-20, -5, 7, 8);
  }
  G.h = [hx, hy, 27, 24]; B(hx, hy, 27, 24, la);
  const rot = (dx, dy) => { const c = Math.cos(la), s = Math.sin(la); return [hx + dx * c - dy * s, hy + dx * s + dy * c]; };
  /* los frascos, a la deriva en sus baldas */
  REC_DESPENSA_SK.forEach(([q, fx, fy, esc, ph], i) => { const g = G[q]; S.frascos.push({ x: g[0] + fx * g[2] * .66 + Math.sin(t * .23 + ph) * 3.4, y: g[1] + fy * g[3] * .62 + Math.sin(t * .31 + ph * 1.7) * 2.6, ang: Math.sin(t * .19 + ph * 2.3) * .17, esc }); });
  if (!sent) S.frascos.push({ x: -84 + Math.sin(t * .2) * 2, y: 13, ang: 1.2 + Math.sin(t * .15) * .2, esc: 1 });
  if (P.copia || an === 'senalaFrasco') S.frascos[4].copia = 1;
  if (P.dentro || an === 'blup') rec5FiguraSK(S, P, G, B, an, u, t);
  if (P.mesa) S.mesa = { x: G.r[0] + 4 + Math.sin(t * .21) * 2, y: G.r[1] - 16 + Math.sin(t * .27) * 1.5, ang: .12 + Math.sin(t * .17) * .08, dentro: 1 };
  /* seudópodo: cadena de gotas por una curva; devuelve la punta */
  const pod = (ox, oy, tx, ty, ex, r0 = 7.5, r1 = 3.6, sag = 0) => { if (ex <= .01) return [ox, oy]; const L = Math.hypot(tx - ox, ty - oy), n = Math.max(2, Math.ceil(L / 3.2)), cx = (ox + tx) / 2, cy = (oy + ty) / 2 - sag; let px = ox, py = oy;
    for (let i = 0; i <= n; i++) { const s = i / n * ex, a = 1 - s; px = a * a * ox + 2 * a * s * cx + s * s * tx; py = a * a * oy + 2 * a * s * cy + s * s * ty; const r = r0 + (r1 - r0) * (i / n); B(px, py, r, r); }
    B(px, py, r1 + 1.4, r1 + 1.4); return [px, py]; };
  const pecho = sent ? [26, 50 + br] : [46 + lx * .3, 52 + br];
  /* la chistera */
  if (P.chistera !== false) { const b = rot(-5, 21.5); let cx = b[0] + hs * 24, cy = b[1] + hs * 15 - Math.sin(hs * Math.PI) * 2, a = la + .1 - hs * .8;
    if (an === 'verguenza') { const q = recSmSK((u - .12) / .6); cx = b[0] + q * 25; cy = b[1] - q * 38 + Math.sin(q * Math.PI) * 10; a = la + .1 - q * .5 + la * -q; S.anc.mano = pod(pecho[0] - 4, pecho[1] + 14, cx - 3, cy + 4, recSmSK(u / .16), 6.5, 3.4, -5); }
    if (he > 0) { const ala = [cx + Math.cos(a) * 13, cy + Math.sin(a) * 13 + 1]; S.anc.mano = pod(pecho[0] - 4, pecho[1] + 20, ala[0], ala[1] - 1, he, 6.5, 3.4, -8 - 10 * hs); }
    S.frente.push({ q: 'chistera', x: cx, y: cy, a }); S.anc.chistera = [cx, cy + 11]; }
  /* las antenas-ojo */
  const mira = P.mira || [Math.min(1, Math.max(-1, (hac[0] - hx) / 60)), Math.min(1, Math.max(-1, (hac[1] - hy - 20) / 50))], ex = an === 'examina' ? e : 0, ojos = [];
  [[10, 18, 23, .3, 0], [18, 13, 19, .52, 2.1]].forEach(([bx, by, len, a0, ph], i) => { const b = rot(bx, by), a = a0 - la * .5 + Math.sin(t * .55 + ph) * .16 + (an === 'inclina' ? .5 * e : an === 'verguenza' ? .8 * e : 0) + (an === 'hablar' ? Math.sin(t * 1.9 + ph) * .08 : 0);
    let tx = b[0] + Math.sin(a) * len, ty = b[1] + Math.cos(a) * len;
    if (ex > 0) { const g = [hac[0] + (i ? 16 : -12) + Math.cos(t * .9 + i * 2.6) * 7, hac[1] + (i ? 4 : 24) + Math.sin(t * .9 + i * 2.6) * 5], q = ex * .82; tx += (g[0] - tx) * q; ty += (g[1] - ty) * q; }
    const L = Math.hypot(tx - b[0], ty - b[1]), n = Math.max(3, Math.ceil(L / 2.4)), cx = (b[0] + tx) / 2 - (ty - b[1]) * .16, cy = (b[1] + ty) / 2 + (tx - b[0]) * .16 + (ex > 0 ? 8 * ex : 0);
    for (let k = 0; k <= n; k++) { const s = k / n, q = 1 - s; B(q * q * b[0] + 2 * q * s * cx + s * s * tx, q * q * b[1] + 2 * q * s * cy + s * s * ty, 2.9 - s * .7, 2.9 - s * .7); }
    B(tx, ty, 5.4, 5.4); ojos.push([tx, ty]); const par = recHashSK(Math.floor((t + i * 1.7) / 3.1), 5 + i), cierra = (t + i * 1.7) % 3.1 < .14 && par < .75 ? 1 : 0;
    S.frente.push({ q: 'ojo', x: tx, y: ty, mx: mira[0], my: mira[1], cierra, cortes: an === 'inclina' || an === 'verguenza' ? e : 0 }); });
  S.anc.ojos = [(ojos[0][0] + ojos[1][0]) / 2, (ojos[0][1] + ojos[1][1]) / 2];
  /* la boca y el lazo */
  { const b = rot(17, -6); S.frente.push({ q: 'boca', x: b[0], y: b[1], abre: P.habla ? 1 : 0, a: la }); S.anc.boca = b; const l = rot(9, -24); S.frente.push({ q: 'lazo', x: l[0], y: l[1] + (sent ? 0 : 0), a: la * .6 }); }
  /* el tarro: de dentro (0) a fuera, de pie delante (1) */
  const tu = an === 'tarro' ? u : P.tarro;
  if (tu !== undefined && tu !== null) { const k = recSmSK(tu), tx = 16 + (104 - 16) * k, ty = 20 + (0 - 20) * k + Math.sin(k * Math.PI) * 6, env = 1 - recSmSK((tu - .45) / .5);
    if (env > .02 && !sent) { B(tx, ty + 24, 24 * env + 2, 30 * env + 2); }
    S.tarro = { x: tx, y: ty }; S.anc.tarro = [tx, ty]; S.anc.etiqueta = [tx, ty + 20];
    if (an === 'tarro' && tu > .3) S.anc.mano = pod(pecho[0], pecho[1] - 8, tx - 13, ty + 30, recSmSK((tu - .3) / .4), 7, 4, 4); }
  /* los gestos del seudópodo */
  if (an === 'tarjeta' || an === 'paga') { const plano = an === 'paga', tip = pod(pecho[0], pecho[1] - 2, hac[0] - 8, hac[1], e, 7.5, 3.8, plano ? -6 : 6); S.anc.mano = tip;
    if (e > .15) { const tj = [tip[0] + 7, tip[1] + (plano ? -1 : 2)]; S.frente.push({ q: 'tarjeta', x: tj[0], y: tj[1], sellos: plano && P.sellos ? 1 : 0, plano }); S.anc.tarjeta = tj; } }
  if (an === 'lapiz') { const g = P.hacia ? hac : (S.anc.etiqueta || [104, 20]), tip = pod(pecho[0], pecho[1] + 4, g[0] - 12 + Math.sin(t * 9) * 1.2 * e, g[1] + 9 + Math.cos(t * 7) * 1 * e, e, 7, 3.6, -7); S.anc.mano = tip;
    if (e > .2) { S.frente.push({ q: 'lapiz', x: tip[0], y: tip[1], dx: 10, dy: -7 }); S.anc.lapiz = [tip[0] + 10, tip[1] - 7]; } }
  if (an === 'examina' && e > 0) { /* y rodea: un seudópodo curioso por debajo */ S.anc.mano = pod(pecho[0], pecho[1] - 14, hac[0] - 16 + Math.sin(t * .7) * 5, hac[1] - 18 + Math.cos(t * .7) * 3, e * .9, 7, 3.4, 10); }
  if (c5) rec5GestosSK(S, P, { an, u, e, t, pecho, pod, B, G });
  S.anc.cabeza = [hx, hy + 24]; S.hx = hx; S.hy = hy;
  if (an === 'aplana') rec5AplanaSK(S, P, u, t);
  return S;
}

/* ---------- el pintor ---------- */
function recBlobSK(C, cx, cy, rx, ry, ang) {
  const K = 1.49, RX = rx * K, RY = ry * K, Rm = Math.max(RX, RY), bx = C.ax + cx, by = C.ay - cy, w = C.w, F = C.F;
  const x0 = Math.max(0, Math.floor(bx - Rm)), x1 = Math.min(w - 1, Math.ceil(bx + Rm)), y0 = Math.max(0, Math.floor(by - Rm)), y1 = Math.min(C.h - 1, Math.ceil(by + Rm));
  const ca = ang ? Math.cos(ang) : 1, sa = ang ? Math.sin(ang) : 0, iX = 1 / RX, iY = 1 / RY;
  for (let y = y0; y <= y1; y++) { const dy = by - y; for (let x = x0; x <= x1; x++) { const dx = x - bx, a = (dx * ca + dy * sa) * iX, b = (dy * ca - dx * sa) * iY, d2 = a * a + b * b; if (d2 >= 1) continue; const q = (1 - d2) * (1 - d2); F[y * w + x] += q * q * q; } }
}
/* estampa un patrón de letras girado y escalado en un búfer RGBA */
function recEstampaSK(d, w, h, pat, pal, cx, cy, ang, esc, alfa = 255) {
  const pw = pat[0].length, ph = pat.length, R = Math.ceil(Math.hypot(pw, ph) * esc / 2) + 1, ca = Math.cos(ang), sa = Math.sin(ang);
  for (let y = Math.max(0, Math.floor(cy - R)); y <= Math.min(h - 1, Math.ceil(cy + R)); y++) for (let x = Math.max(0, Math.floor(cx - R)); x <= Math.min(w - 1, Math.ceil(cx + R)); x++) { const dx = x - cx, dy = y - cy, a = (dx * ca + dy * sa) / esc + pw / 2, b = (dy * ca - dx * sa) / esc + ph / 2;
    if (a < 0 || b < 0 || a >= pw || b >= ph) continue; const col = pal[pat[Math.floor(b)][Math.floor(a)]]; if (!col) continue; const k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = alfa; } }
function recRenderSK(S, W_ = REC_W_SK, H_ = REC_H_SK, AX = REC_AX_SK, AY = REC_AY_SK) {
  const w = W_, h = H_, n = w * h, T = REC_T_SK, T3 = T * T * T;
  let M = REC_BUF_SK[n]; if (!M) M = REC_BUF_SK[n] = { F: new Float32Array(n), V: new Float32Array(n), In: new Uint8ClampedArray(n * 4), Out: new Uint8ClampedArray(n * 4) };
  const F = M.F, V = M.V, In = M.In, Out = M.Out; F.fill(0); In.fill(0); Out.fill(0);
  const C = { w, h, ax: AX, ay: AY, F }; for (const b of S.blobs) recBlobSK(C, b[0], b[1], b[2], b[3], b[4]);
  const ySuelo = S.suelo === null ? h : AY - S.suelo;
  for (let i = 0; i < n; i++) V[i] = F[i] > 1e-5 ? Math.cbrt(F[i]) : 0;
  if (ySuelo < h) for (let i = (ySuelo + 1) * w; i < n; i++) V[i] = 0;
  /* lo de dentro */
  for (const f of S.frascos) { const q = f.copia ? REC5_COPIA_SK : REC_FRASCO_SK; recEstampaSK(In, w, h, q.pat, q.pal, AX + f.x, AY - f.y, -f.ang, f.esc, 255); }
  /* capítulo 5: la figura (dentro: refractada con los frascos; saliendo: por delante) y la mesa plegada */
  if (S.mesa) rec5EstampaSK(S.mesa.dentro ? In : Out, w, h, rec5MesaPixSK(), AX + S.mesa.x, AY - S.mesa.y, S.mesa.ang, 255);
  if (S.figura) rec5EstampaSK(S.figura.fuera > 0 ? Out : In, w, h, rec5FigPixSK(S.figura.fuera > 0), AX + S.figura.x, AY - S.figura.y, S.figura.ang, 255);
  if (S.tarro) { const tc = recTarroLienzoSK(1, S.tarroOp || {}), p = tc.pix, x0 = Math.round(AX + S.tarro.x - 16), y0 = Math.round(AY - S.tarro.y - 48);
    for (let y = 0; y < 48; y++) for (let x = 0; x < 32; x++) { const a = p[(y * 32 + x) * 4 + 3]; if (!a) continue; const X = x0 + x, Y = y0 + y; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const k = (Y * w + X) * 4, s = (y * 32 + x) * 4; Out[k] = p[s]; Out[k + 1] = p[s + 1]; Out[k + 2] = p[s + 2]; Out[k + 3] = a; } }
  const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), D = im.data, G = REC_GEL_SK;
  const Lx = -.52, Ly = .68, Lz = .52, Hx = -.31, Hy = .4, Hz = .86, lz = S.luz, lm = lz === undefined || lz === null ? null : typeof lz === 'number' ? [lz, lz, lz * .9 + .1] : [lz[0] / 255, lz[1] / 255, lz[2] / 255];
  const tk = S.tk || 0;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, v = V[i], k = i * 4;
    if (v < T) { if (Out[k + 3]) { D[k] = Out[k]; D[k + 1] = Out[k + 1]; D[k + 2] = Out[k + 2]; D[k + 3] = Out[k + 3]; } continue; }
    const vl = V[i - 1], vr = V[i + 1], vu = V[i - w], vd = y >= ySuelo ? v : V[i + w];
    let col, a;
    if (vl < T || vr < T || vu < T || (vd < T && y < ySuelo)) { col = REC_COL_SK.borde; a = 235; }
    else {
      let gx = (vr - vl) * .5, gy = (vu - vd) * .5; const gm = Math.hypot(gx, gy) + 1e-6, dist = (v - T) / gm, nx = -gx / gm, ny = -gy / gm;   /* normal hacia fuera (y hacia arriba) */
      const s = dist > 15 ? 1 : dist / 15, nz = Math.sqrt(s * (2 - s)), nq = Math.sqrt(1 - nz * nz), X3 = nx * nq, Y3 = ny * nq;
      const dif = Math.max(0, X3 * Lx + Y3 * Ly + nz * Lz), sp = Math.max(0, X3 * Hx + Y3 * Hy + nz * Hz), tras = Math.max(0, -(nx * Lx + ny * Ly)) * nq;
      const yl = AY - y;
      let val = .38 + .62 * (dif - .52) + .3 * tras * recSmSK(dist / 4) + .16 * (yl / 105 - .45) - .07 * s + (dist < 2.6 && nx * Lx + ny * Ly > .1 ? .22 : 0);
      if (S.suelo !== null && yl < 9) val -= .16 * (1 - yl / 9);
      const esp = Math.pow(sp, 34);
      /* refracción de lo de dentro: se aprieta hacia los bordes y tiembla */
      const rx = Math.round(x + nx * nq * 7 + Math.sin(y * .21 + tk * .5) * .9), ry = Math.round(y - ny * nq * 6 + Math.sin(x * .17 + tk * .4) * .7), ki = (ry * w + rx) * 4;
      const dth = REC_BAYER_SK[((y & 3) << 2) + (x & 3)];
      if (esp > .42 + dth * .3) { col = REC_COL_SK.brillo; a = 250; }
      else { val = val < 0 ? 0 : val > 1 ? 1 : val; const q = val * (G.length - 1), qi = Math.floor(q), tono = G[Math.min(G.length - 1, (q - qi - .5) * 2.6 + .5 > dth ? qi + 1 : qi)];
        const oa = Out[ki + 3], ia = In[ki + 3];
        if (oa > 0) { const m = oa > 200 ? .3 : .72; col = [Out[ki] * (1 - m) + tono[0] * m, Out[ki + 1] * (1 - m) + tono[1] * m, Out[ki + 2] * (1 - m) + tono[2] * m]; a = 248; }
        else if (ia > 0 && dist > 2.5) { const m = .2 + .18 * (1 - s); col = [In[ki] * (1 - m) + tono[0] * m, In[ki + 1] * (1 - m) + tono[1] * m, In[ki + 2] * (1 - m) + tono[2] * m]; a = 250; }
        else { col = tono; a = dist < 2.6 ? 228 : Math.round(212 - 62 * s + (val > .62 ? 30 : 0)); } } }
    if (lm) { D[k] = col[0] * lm[0]; D[k + 1] = col[1] * lm[1]; D[k + 2] = col[2] * lm[2]; } else { D[k] = col[0]; D[k + 1] = col[1]; D[k + 2] = col[2]; } D[k + 3] = a; }
  /* burbujas de dentro: suben despacio */
  const set = (x, y, col, a = 255) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h) return; const k = (y * w + x) * 4; if (lm) { D[k] = col[0] * lm[0]; D[k + 1] = col[1] * lm[1]; D[k + 2] = col[2] * lm[2]; } else { D[k] = col[0]; D[k + 1] = col[1]; D[k + 2] = col[2]; } D[k + 3] = a; };
  const dentro = (x, y, m = .12) => { x = Math.round(x); y = Math.round(y); return x > 1 && y > 1 && x < w - 2 && y < h - 2 && V[y * w + x] > T + m; };
  for (let b = 0; b < 16; b++) { const t = tk / 12, px = AX - 96 + recHashSK(b, 31) * 170, sp = 2.5 + recHashSK(b, 32) * 3, py = AY - ((recHashSK(b, 33) * 110 + t * sp) % 110), r = recHashSK(b, 34) < .4 ? 1 : 0, x = px + Math.sin(t * .8 + b) * 2;
    if (!dentro(x, py) || !dentro(x + 2, py - 2)) continue; if (r) { set(x, py - 1, G[5], 220); set(x - 1, py, G[4], 200); set(x + 1, py, G[2], 200); set(x, py + 1, G[2], 200); } else set(x, py, G[5], 230); }
  /* lo de delante: chistera, ojos, boca, lazo, tarjeta, lápiz */
  const caja = (cx, cy, a, u0, u1, v0, v1, fn) => { const ca = Math.cos(a), sa = Math.sin(a), Rm = Math.max(Math.abs(u0), Math.abs(u1), Math.abs(v0), Math.abs(v1)) * 1.5 + 2, bx = AX + cx, by = AY - cy;
    for (let y = Math.floor(by - Rm); y <= Math.ceil(by + Rm); y++) for (let x = Math.floor(bx - Rm); x <= Math.ceil(bx + Rm); x++) { const dx = x - bx, dy = by - y, uu = dx * ca + dy * sa, vv = dy * ca - dx * sa; if (uu < u0 || uu > u1 || vv < v0 || vv > v1) continue; const col = fn(uu, vv); if (col) set(x, y, col, col[3] ?? 255); } };
  for (const f of S.frente) {
    if (f.q === 'chistera') { caja(f.x, f.y, f.a, -15, 15, -.5, f.sy ? 23.5 * f.sy : 23.5, (u_, v_) => { if (f.sy) v_ /= f.sy; const copa = 9.4 + Math.max(0, v_ - 4) * .085;
        if (v_ < 2.6) return Math.abs(u_) > 14.4 || v_ < .4 ? [10, 9, 16] : v_ > 1.7 ? [78, 74, 98] : [28, 26, 38];
        if (Math.abs(u_) > copa) return null; if (Math.abs(u_) > copa - 1 || v_ > 22.4) return [10, 9, 16];
        if (v_ < 6.4) return v_ > 5.4 ? [168, 138, 220] : u_ < -5 ? [150, 118, 204] : u_ > 5 ? [78, 56, 122] : [116, 86, 168];
        if (v_ > 21.2) return [70, 66, 90];
        return u_ > -7.2 && u_ < -5 ? [96, 92, 122] : u_ > -4.4 && u_ < -3.6 ? [62, 58, 80] : u_ > 5.5 ? [18, 16, 26] : [32, 30, 44]; }); }
    else if (f.q === 'ojo') { const bx = AX + f.x, by = AY - f.y; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d2 = i * i + j * j; if (d2 > 26) continue; const x = bx + i, y = by + j;
        if (d2 > 17) { set(x, y, REC_COL_SK.borde, 245); continue; }
        const parp = f.cierra ? 5 : -2.6 + (f.cortes || 0) * 2; if (j <= parp) { set(x, y, j === Math.floor(parp) ? G[1] : G[3], 250); continue; }
        const pxx = Math.round(f.mx * 1.5), pyy = Math.round(-f.my * 1.2) + 1, di = i - pxx, dj = j - pyy; set(x, y, di * di + dj * dj <= 2 ? (di === -1 && dj === -1 ? [250, 255, 250] : [18, 22, 30]) : i > 2 || j > 2 ? [196, 214, 196] : [240, 246, 232], 255); } }
    else if (f.q === 'boca') { const bx = AX + f.x, by = AY - f.y; if (f.abre) { for (let j = -1; j <= 2; j++) for (let i = -3; i <= 2; i++) if ((i + .5) * (i + .5) / 9 + (j - .5) * (j - .5) / 4 <= 1) set(bx + i, by + j, j === 2 ? [70, 40, 60] : [24, 34, 40], 245); }
      else { for (let i = -4; i <= 3; i++) set(bx + i, by + (i === -4 || i === 3 ? -1 : 0), [28, 46, 50], 235); set(bx + 4, by - 2, [28, 46, 50], 220); } }
    else if (f.q === 'lazo') { const pat = ['wW..m..Ww', 'WWW.M.WWW', 'WwWMMMWwW', 'WWW.M.WWW', 'wW..m..Ww'], pal = { W: [54, 34, 84], w: [34, 22, 56], M: [96, 68, 150], m: [70, 46, 110] }; recEstampaSK(D, w, h, pat, pal, AX + f.x, AY - f.y, -f.a, 1, 252); }
    else if (f.q === 'tarjeta') { const tc = recTarjetaPixSK(f.sellos), p = tc.pix, x0 = Math.round(AX + f.x - 7), y0 = Math.round(AY - f.y - 5); for (let y = 0; y < 13; y++) for (let x = 0; x < 15; x++) { const s = (y * 15 + x) * 4; if (p[s + 3] > 40) set(x0 + x, y0 + (f.plano ? Math.round(y * .6) + 2 : y), [p[s], p[s + 1], p[s + 2]], 255); } }
    else if (f.q === 'lapiz') { const L = Math.hypot(f.dx, f.dy); for (let q = 0; q <= L + 9; q += .5) { const x = AX + f.x + f.dx * (1 - q / L), y = AY - (f.y + f.dy * (1 - q / L)); const col = q < 1.5 ? [30, 28, 36] : q < 3.5 ? [214, 180, 130] : q > L + 6.5 ? [226, 120, 140] : q > L + 5 ? [170, 170, 180] : [236, 190, 60]; set(x, y, col); if (q >= 3.5) set(x, y + 1, q > L + 6.5 ? [190, 90, 110] : q > L + 5 ? [120, 120, 130] : [190, 140, 40]); } }
  }
  g.putImageData(im, 0, 0); return c;
}
/* los parámetros que definen un estado (lo que entra en la clave de la caché) */
function recParamSK(t, o = {}) { const an = ['reposo', 'desliza', 'hablar', 'chistera', 'tarjeta', 'examina', 'tarro', 'inclina', 'lapiz', 'sentada', 'paga'].includes(o.anim) || REC5_ANIM_SK.includes(o.anim) ? o.anim : 'reposo';
  const u = o.u !== undefined ? o.u : o.t0 !== undefined ? (t - o.t0) / (o.dur || 1.6) : (an === 'reposo' || an === 'desliza' || an === 'hablar' || an === 'sentada' ? 0 : 1), cm = REC_CM_SK;
  const P = { anim: an, u: Math.round(Math.max(0, Math.min(1, u)) * 40) / 40, tk: Math.floor(Math.max(0, t) * 12) };
  if (o.hacia) P.hacia = [Math.round(o.hacia[0] / cm), Math.round(o.hacia[1] / cm)];
  if (o.chistera === false) P.chistera = false; if (o.tarro !== undefined && o.tarro !== null && o.tarro !== false) P.tarro = Math.round(Math.max(0, Math.min(1, o.tarro === true ? 1 : o.tarro)) * 40) / 40;
  if (o.habla ?? (typeof repHablaSK === 'function' && repHablaSK('recolectora', t))) { if (Math.floor(t * 7) % 2 === 0) P.habla = 1; if (an === 'reposo') P.anim = 'hablar'; }
  if (o.mira) P.mira = [Math.round(o.mira[0] * 4) / 4, Math.round(o.mira[1] * 4) / 4]; if (o.sellos) P.sellos = 1;
  if (o.luz !== undefined && o.luz !== null) P.luz = typeof o.luz === 'number' ? Math.round(o.luz * 20) / 20 : o.luz;
  if (o.hacia2) P.hacia2 = [Math.round(o.hacia2[0] / cm), Math.round(o.hacia2[1] / cm)];
  for (const k of ['dentro', 'copia', 'mesa', 'conTapa']) if (o[k]) P[k] = 1;
  for (const k of ['kg', 'kg2', 'tacha', 'escribe']) if (o[k] !== undefined) (P.tarroOp = P.tarroOp || {})[k] = typeof o[k] === 'number' ? Math.round(o[k] * 8) / 8 : o[k];
  return P; }
function recLienzoSK(P) { return recCacheSK('rec|' + JSON.stringify(P), () => { const S = recPoseSK(P); S.tk = P.tk; S.tarroOp = P.tarroOp; return recRenderSK(S); }); }
/* la escala en px de pantalla de un píxel suyo, en píxeles enteros como SKI */
function recCeldaSK(z, o = {}) { return o.pantalla ? o.pantalla[2] : Math.max(1, Math.round(REC_CM_SK * (o.k ?? 1) * PS(z) * U)); }
function recPonSK(c, ax, ay, fx, fy, cell, flip, a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a;
  if (flip) { ctx.translate(Math.round(fx + ax * cell), Math.round(fy - ay * cell)); ctx.scale(-1, 1); } else ctx.translate(Math.round(fx - ax * cell), Math.round(fy - ay * cell));
  ctx.drawImage(c, 0, 0, c.width, c.height, 0, 0, c.width * cell, c.height * cell); ctx.restore(); T0(); }
function recolectoraSK(put_, t, x, z, o = {}) {
  if (o.haciaM || o.hacia2M) o = rec5HaciaSK(x, z, o);
  const P = recParamSK(t, o), S = recPoseSK(P), k = o.k ?? 1, cm = REC_CM_SK * k, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, A = S.anc, M = p => p ? [x + dir * p[0] * cm, y + p[1] * cm, z] : null;
  const con = P.chistera !== false, R = { cabeza: [x + dir * S.hx * cm, y + (S.hy + 24 + (con ? 22 : 0)) * cm, z], pies: [x, y, z], ojos: M(A.ojos), boca: M(A.boca), mano: M(A.mano), tarjeta: M(A.tarjeta), tarro: M(A.tarro), etiqueta: M(A.etiqueta), chistera: M(A.chistera), lapiz: M(A.lapiz),
    caja: [x + (dir > 0 ? -124 : -180) * cm, y, x + (dir > 0 ? 180 : 124) * cm, y + 130 * cm] };
  R.costado = M(A.costado || [63, 41]);
  if (S.c5) { const q = S.c5; for (const key of ['figura', 'tetera', 'frasco']) if (A[key]) R[key] = M(A[key]); for (const key of ['fuera', 'rot', 'vierte', 'puesta', 'plegada', 'llevaMesa']) if (q[key] !== undefined) R[key] = q[key]; }
  if (!o.pantalla && typeof POS !== 'undefined' && o.pos !== false && z - CAM.z > 15) POS[o.quien || 'recolectora'] = toPx(PJ(x + dir * S.hx * cm, -R.cabeza[1], z))[1];
  if (!o.pantalla && z - CAM.z < 15) return R;
  const pinta = () => { const cell = recCeldaSK(z, o), [fx, fy] = o.pantalla ? [o.pantalla[0], o.pantalla[1]] : toPx(PJ(x, -y, z)), a = o.a ?? 1;
    if (o.sombra !== false && P.anim !== 'sentada' && !(P.anim === 'aplana' && P.u > .2)) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${o.sombraCol || '10,16,30'},${(o.sombraA ?? .3) * a})`;
      for (const [x0, x1, j] of [[-118, 76, 0], [-104, 68, 1], [-80, 52, 2]]) ctx.fillRect(Math.round(fx + (dir > 0 ? x0 : -x1) * cell), Math.round(fy + (j - .5) * cell), (x1 - x0) * cell, cell); ctx.restore(); T0(); }
    recPonSK(recLienzoSK(P), REC_AX_SK + .5, REC_AY_SK + 1, fx, fy, cell, dir < 0, a);
    if (S.util || S.chorro) rec5UtilSK(S, fx, fy, cell, dir, a, o);
    if (o.despues) o.despues(R, { fx, fy, cell }); };
  if (put_) put_(o.zs ?? z - .3, pinta); else pinta();
  return R; }

/* ---------- su sombra: la silueta entera, de un color, con el borde blando (se prepara una vez por estado) ---------- */
function recSombraSK(put_, t, x, z, o = {}) {
  const P = recParamSK(t, { anim: o.anim || 'desliza', u: o.u, habla: false }); P.tk = Math.floor(P.tk / 2) * 2;
  const col = o.col || [14, 20, 34], pinta = () => { const sil = recCacheSK('sil|' + col.join(',') + JSON.stringify(P), () => { const c = recLienzoSK(P), w = c.width, h = c.height, m = mk(w, h), g = m.getContext('2d');
      g.globalAlpha = .22; for (const [dx, dy] of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1], [1, -1], [-1, 1]]) g.drawImage(c, dx, dy); g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-in'; g.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`; g.fillRect(0, 0, w, h); return m; }, 40);
    const dir = o.dir === -1 ? -1 : 1, s = o.pantalla ? o.pantalla[2] : REC_CM_SK * (o.k ?? 1) * PS(z) * U, [fx, fy] = o.pantalla ? [o.pantalla[0], o.pantalla[1]] : toPx(PJ(x, -(o.y ?? 0), z));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = o.a ?? .6; ctx.translate(fx, fy); ctx.transform(dir, 0, o.sesgo || 0, o.estira ?? 1, 0, 0);
    ctx.drawImage(sil, -(REC_AX_SK + .5) * s, -(REC_AY_SK + 1) * s, sil.width * s, sil.height * s); ctx.restore(); T0(); };
  if (!o.pantalla && z - CAM.z < 15) return; if (put_) put_(o.zs ?? z, pinta); else pinta(); }

/* ---------- el rastro brillante en el suelo: una cinta de baba por pts = [[x, z], …] ---------- */
function recRastroSK(put_, t, pts, o = {}) {
  if (!pts || pts.length < 2) return; const an = (o.ancho ?? 150) / 2, y = o.y ?? 0, hasta = Math.max(0, Math.min(1, o.hasta ?? 1)), a = o.a ?? 1, col = o.col || [176, 226, 204]; if (hasta <= 0 || a <= .01) return;
  /* la curva, afinada, con su longitud */
  const Q = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < 1; s += .125) { const s2 = s * s, s3 = s2 * s, f = k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * s + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * s2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * s3); Q.push([f(0), f(1)]); } }
  Q.push(pts[pts.length - 1]); const N = Math.max(2, Math.ceil(Q.length * hasta)), zm = Math.min(...Q.map(p => p[1]));
  const pinta = () => { const iz = [], de = [], ce = [];
    for (let i = 0; i < N; i++) { const p = Q[i], q = Q[Math.min(Q.length - 1, i + 1)], r = Q[Math.max(0, i - 1)]; let tx = q[0] - r[0], tz = q[1] - r[1]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
      const wv = an * (.86 + .14 * Math.sin(i * .9)) * (i > N - 4 && hasta < 1 ? (N - i) / 4 : 1) * (i < 2 ? .6 + .2 * i : 1); if (p[1] - CAM.z < 20 || q[1] - CAM.z < 20) { iz.push(null); de.push(null); ce.push(null); continue; }
      iz.push(toPx(PJ(p[0] - tz * wv, -y, p[1] + tx * wv))); de.push(toPx(PJ(p[0] + tz * wv, -y, p[1] - tx * wv))); ce.push(toPx(PJ(p[0], -y, p[1]))); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const tramo = (A, B, k0, k1, estilo) => { ctx.fillStyle = estilo; for (let i = 0; i < N - 1; i++) { if (!A[i] || !A[i + 1] || !B[i] || !B[i + 1]) continue; const m = (P_, Q_, k) => [P_[0] + (Q_[0] - P_[0]) * k, P_[1] + (Q_[1] - P_[1]) * k];
      const a0 = m(A[i], B[i], k0), a1 = m(A[i + 1], B[i + 1], k0), b0 = m(A[i], B[i], k1), b1 = m(A[i + 1], B[i + 1], k1); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(b0[0], b0[1]); ctx.closePath(); ctx.fill(); } };
    const c = (r, al) => `rgba(${col[0] * r | 0},${col[1] * r | 0},${col[2] * r | 0},${al * a})`;
    tramo(iz, de, 0, 1, c(.36, .46)); tramo(iz, de, .05, .95, c(.82, .3)); tramo(iz, de, .09, .2, c(1.15, .6)); tramo(iz, de, .8, .9, c(1.1, .42)); tramo(iz, de, .3, .64, `rgba(236,255,244,${.2 * a})`); tramo(iz, de, .12, .15, `rgba(255,255,255,${.5 * a})`);
    /* destellos: cuadraditos que se encienden y se apagan, cada uno a su ritmo */
    for (let i = 1; i < N - 1; i++) { if (!iz[i] || !de[i]) continue; for (let j = 0; j < 3; j++) { const h1 = recHashSK(i * 3 + j, 41), k = .08 + recHashSK(i * 3 + j, 42) * .84, tw = Math.sin(t * (1.6 + h1 * 2.4) + h1 * 40); if (tw < .55) continue;
      const px = iz[i][0] + (de[i][0] - iz[i][0]) * k, py = iz[i][1] + (de[i][1] - iz[i][1]) * k, s = Math.max(1, Math.round(Math.abs(de[i][0] - iz[i][0]) / 46 + .6)), b = (tw - .55) / .45;
      ctx.fillStyle = `rgba(255,255,255,${.85 * b * a})`; ctx.fillRect(Math.round(px), Math.round(py), s, s); if (b > .7) { ctx.fillStyle = `rgba(220,255,236,${.5 * a})`; ctx.fillRect(Math.round(px) - s, Math.round(py), 3 * s, s); ctx.fillRect(Math.round(px), Math.round(py) - s, s, 3 * s); } } }
    ctx.restore(); T0(); };
  if (put_) put_(o.zs ?? Math.max(...Q.slice(0, N).map(p => p[1])) + 1, pinta); else pinta(); return { fin: Q[N - 1], zmin: zm }; }

/* ---------- utilería suelta: la tarjeta y el tarro ---------- */
function recTarjetaSK(put_, t, x, alto, z, o = {}) {
  const pinta = () => { let wpx, cx, cy; if (o.pantalla) { [cx, cy, wpx] = o.pantalla; } else { if (z - CAM.z < 15) return; [cx, cy] = toPx(PJ(x, -alto, z)); wpx = 15 * REC_CM_SK * (o.k ?? 1) * PS(z) * U; }
    const fino = wpx >= 110, c = fino ? recTarjetaLienzoSK({ sellos: o.sellos, moja: o.moja ?? (.5 + .5 * Math.sin(t * 1.3)) }) : recTarjetaPixSK(o.sellos), s = fino ? wpx / 196 : Math.max(1, Math.round(wpx / 15)), hh = fino ? 124 : 10;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(cx), Math.round(cy)); if (o.rot) ctx.rotate(o.rot);
    if (o.sombra !== false && fino) { ctx.fillStyle = 'rgba(8,12,24,.3)'; ctx.fillRect(Math.round(-98 * s + 5 * s), Math.round(-hh / 2 * s + 6 * s), Math.round(196 * s), Math.round(124 * s)); }
    ctx.drawImage(c, 0, 0, c.width, c.height, Math.round(-c.width / 2 * s), Math.round(-hh / 2 * s), Math.round(c.width * s), Math.round(c.height * s)); ctx.restore(); T0(); };
  if (put_) put_(o.zs ?? z, pinta); else pinta(); }
function recTarroSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, y = o.y ?? 0, cm = REC_CM_SK * k, R = { pies: [x, y, z], etiqueta: [x, y + 20 * cm, z], boca: [x, y + 48 * cm, z], caja: [x - 16 * cm, y, x + 16 * cm, y + 48 * cm] };
  const pinta = () => { let fx, fy, cell; if (o.pantalla) [fx, fy, cell] = o.pantalla; else { if (z - CAM.z < 15) return; [fx, fy] = toPx(PJ(x, -y, z)); cell = Math.max(1, Math.round(cm * PS(z) * U)); }
    const e = cell >= 6 ? 6 : cell >= 3 ? 3 : 1, s = Math.max(1, cell / e), c = recTarroLienzoSK(e, o), w = c.width * s, h = c.height * s;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
    if (o.sombra !== false) { ctx.fillStyle = `rgba(10,16,30,${.3 * (o.a ?? 1)})`; ctx.fillRect(Math.round(fx - 17 * cell), Math.round(fy - cell * .5), 34 * cell, Math.max(2, cell * 2)); }
    ctx.drawImage(c, 0, 0, c.width, c.height, Math.round(fx - w / 2), Math.round(fy - h), Math.round(w), Math.round(h)); ctx.restore(); T0(); };
  if (put_) put_(o.zs ?? z - .2, pinta); else pinta(); return R; }

/* ---------- el retrato (para el bocadillo): el busto, pintado con el mismo pintor y pasado a rejilla ---------- */
const REC_RETRATO_SK = { pal: {}, n: 0, idx: {} };
function recRetratoSK(o = {}) { const key = o.boca ? 'b' : 'a'; if (REC_RETRATO_SK[key]) return REC_RETRATO_SK[key];
  const S = { blobs: [[0, -14, 30, 20, 0], [1, 11, 15.5, 13.5, -.08]], frascos: [{ x: -11, y: -8, ang: .25, esc: 1 }, { x: 9, y: -9, ang: -.2, esc: 1 }], frente: [], anc: {}, suelo: -2, tk: 3 }, B = (x, y, r) => S.blobs.push([x, y, r, r, 0]);
  [[5, 21, 8.5, 33], [11, 18, 16.5, 28]].forEach(([bx, by, tx, ty], i) => { for (let k = 0; k <= 5; k++) { const s = k / 5; B(bx + (tx - bx) * s + Math.sin(s * 3.1) * 1, by + (ty - by) * s, 2.3 - s * .5); } B(tx, ty, 4.4); S.frente.push({ q: 'ojo', x: tx, y: ty, mx: .6, my: -.5, cierra: 0, cortes: .3 }); });
  S.frente.push({ q: 'chistera', x: -4, y: 22.5, a: .16 }); S.frente.push({ q: 'boca', x: 9, y: 7, abre: o.boca ? 1 : 0, a: 0 }); S.frente.push({ q: 'lazo', x: 5, y: -3, a: 0 });
  const w = 40, h = 52, c = recRenderSK(S, w, h, 19, 49), d = c.getContext('2d').getImageData(0, 0, w, h).data, M = REC_RETRATO_SK, g = [];
  for (let y = 0; y < h; y++) { const row = []; for (let x = 0; x < w; x++) { const k = (y * w + x) * 4; if (d[k + 3] < 30) { row.push('.'); continue; } const id = (d[k] >> 2) + '_' + (d[k + 1] >> 2) + '_' + (d[k + 2] >> 2); let ch = M.idx[id]; if (!ch) { ch = M.idx[id] = 'c' + (M.n++); M.pal[ch] = [d[k], d[k + 1], d[k + 2], Math.max(210, d[k + 3])]; } row.push(ch); } g.push(row); }
  return M[key] = g; }
if (typeof ELENCO !== 'undefined') ELENCO.recolectora = { nombre: 'La Recolectora', rol: 'Limo babosa enorme, translúcido y educadísimo, con chistera; compra éter en todos los mundos y paga al peso', pelicula: 'Las desventuras de SKI',
  voz: { base: 150, paso: 1.02, onda: 'sine' }, pal: REC_RETRATO_SK.pal, cell: REC_CM_SK, foot: 19, suelo: 49, cab: 50, faceRect: [0, 0, 40, 52], frame(o = {}) { return recRetratoSK(o); } };

/* ---------- su bocadillo: etiqueta de frasco, con letra inglesa ---------- */
/* la letra inglesa: la fuente de siempre, inclinada, con el rabito que une las minúsculas */
function recInglesaSK(col) { const F = FONT5, k = typeof col === 'string' ? col : `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; F.recIng = F.recIng || {}; let c = F.recIng[k]; if (c) return c;
  const n = F.c.width / 6; c = F.recIng[k] = mk(n * 9, 11); const g = c.getContext('2d'), min = {}; for (const ch of 'abcdefghijklmnopqrstuvwxyzáéíóúñü') if (F.idx[ch] !== undefined) min[F.idx[ch]] = 1;
  for (let i = 0; i < n; i++) { for (let r = 0; r < 11; r++) g.drawImage(F.c, i * 6, r, 5, 1, i * 9 + 1 + Math.round((8 - r) * .3), r, 5, 1); if (min[i]) { g.fillStyle = '#fff'; g.globalAlpha = .55; g.fillRect(i * 9 + 6, 8, 1, 1); g.globalAlpha = 1; } }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = k; g.fillRect(0, 0, c.width, 11); return c; }
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, disco, anillo, linea, ruido, encima, mix, osc, cla, RZ } = K;
  if (typeof BOCADILLO_EFECTOS !== 'undefined' && !BOCADILLO_EFECTOS.inglesa) BOCADILLO_EFECTOS.inglesa = { letra(Z, K_, n, x, y, age) { const g = Z.g, p = Z.p, c = recInglesaSK(age < .2 ? (Z.C.humeda || Z.tinta) : Z.tinta), ga = g.globalAlpha; if (age < .08) g.globalAlpha = ga * .55;
    g.drawImage(c, n * 9, 0, 9, 11, Math.round(x - p), Math.round(y), 9 * p, 11 * p); g.globalAlpha = ga; } };
  F.frasco = { entrada: 'pega', letra: 'inglesa', sonido: 'viscosa', mayus: false,
    colores() { return { papel: [240, 234, 210], tinta: [44, 30, 62], humeda: [112, 80, 170], borde: [92, 122, 108], filete: [150, 176, 158], sombraP: [214, 204, 174], eter: [20, 14, 34], lila: [182, 166, 255], baba: [176, 220, 196], tabTinta: [240, 234, 210], marca: [92, 122, 108] }; },
    medidas: () => ({ slot: { x: 9, y: 8, w: 34, h: 36 }, tabX: 52, tabSube: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* la etiqueta: esquinas cortadas en curva hacia dentro, como las de botica */
      const forma = (d, col) => { for (let y = d; y < h - d; y++) { const e = Math.min(y - d, h - 1 - d - y), m = e < 5 ? Math.round(5 - Math.sqrt(25 - (5 - e) * (5 - e))) + (e < 1 ? 1 : 0) : 0; R(u, d + m, y, w - 2 * d - 2 * m, 1, col); } };
      forma(0, osc(C.borde, .3)); forma(1, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [150, 130, 90], .05, 411, .3);
        for (const [m, col] of [[3, C.borde], [5, C.filete]]) { R(u, m + 6, m, w - 2 * m - 12, 1, col); R(u, m + 6, h - 1 - m, w - 2 * m - 12, 1, col); R(u, m, m + 6, 1, h - 2 * m - 12, col); R(u, w - 1 - m, m + 6, 1, h - 2 * m - 12, col);
          for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? w - 1 - m : m, y = sy ? h - 1 - m : m, dx = sx ? -1 : 1, dy = sy ? -1 : 1; for (let k = 1; k <= 5; k++) P(u, x + dx * k, y + dy * (6 - k), col); } }
        /* la rúbrica de abajo: una voluta de pluma y la gota de éter */
        for (let x = 0; x < 20; x++) P(u, w - 36 + x, h - 8 + Math.round(Math.sin(x * .55) * 1.6 * (1 - x / 20)), mix(C.tinta, C.papel, .45));
        const gx = w - 12, gy = h - 9; for (let j = 0; j < 7; j++) { const r = j < 3 ? j * .6 : 2.4 * Math.sqrt(Math.max(0, 1 - Math.pow((j - 4.2) / 2.8, 2))); for (let i = -Math.round(r); i <= Math.round(r); i++) P(u, gx + i, gy + j - 3, i === -1 && j > 2 && j < 5 ? C.lila : C.eter); } });
      /* húmeda: la baba que rebosa por abajo */
      for (let x = 14; x < 44; x++) { const hh = Math.round(1.5 + Math.sin(x * .5) + Math.sin(x * .21)); if (hh > 0) R(u, x, h, 1, hh, mix(C.baba, C.papel, .2)); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; K.ovalo(u, cx, cy, s.w / 2 + 2, s.h / 2 + 2, C.borde); K.ovalo(u, cx, cy, s.w / 2 + 1, s.h / 2 + 1, C.filete); K.ovalo(u, cx, cy, s.w / 2, s.h / 2, [58, 78, 84]); K.ovalo(u, cx - 2, cy - 3, s.w / 2 - 5, s.h / 2 - 6, [70, 94, 98]); },
    caraClip(Z, g) { const s = Z.L.slot, p = Z.p; g.ellipse(Z.x + (s.x + s.w / 2) * p, Z.y + (s.y + s.h / 2) * p, (s.w / 2) * p, (s.h / 2) * p, 0, 0, TAU); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x + 1, T.y, T.w - 2, T.h, osc(C.borde, .35)); R(u, T.x, T.y + 1, T.w, T.h - 1, osc(C.borde, .35)); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, C.borde); R(u, T.x + 2, T.y + 1, T.w - 4, 1, cla(C.borde, .3)); },
    vivoAlto(Z) { /* la gota que cuelga de la baba, crece y cae */ const C = Z.C, k = (Z.t * .22) % 1, x = 30, L = k < .7 ? Math.round(k / .7 * 5) : 0, cae = k >= .7 ? Math.round((k - .7) / .3 * 16) : 0; RZ(Z, x, Z.hu + 1, 1, L + 1, C.baba); RZ(Z, x - 1, Z.hu + 1 + L + cae, 3, 2, C.baba, k >= .7 ? 1 - (k - .7) / .3 : 1); RZ(Z, x - 1, Z.hu + 1 + L + cae, 1, 1, [250, 255, 250], k >= .7 ? 1 - (k - .7) / .3 : 1); } };
  if (typeof BOCADILLO_TIMBRES !== 'undefined') BOCADILLO_TIMBRES.viscosa = (at, b) => { const h = hsh(b.t * 13.7, b.f * .01); if (h < .4) { const f = 170 + h * 220; tone(f, at, .09, .02, 'sine', f * .55, AU.bV); } if (b.fin) { tone(240, at + .12, .16, .03, 'sine', 90, AU.bV); tone(420, at + .3, .07, .018, 'sine', 700, AU.bV); } };
  if (typeof BOCADILLOS !== 'undefined') BOCADILLOS.recolectora = { fam: 'frasco' };
  if (typeof BOCADILLO_NOMBRES !== 'undefined') BOCADILLO_NOMBRES.recolectora = { es: 'LA RECOLECTORA', en: 'THE COLLECTOR' };
}
