/* =====================================================================
   SKI · LOS HUECOS, LAS PELUSAS, LA UTILERÍA Y LOS INSERTOS (capítulo 5, «Los Huecos») · agente K1 · prefijo hue / HUE_
   Todo es función de t y todo se pinta PEREZOSO (la primera vez que se usa): en los capítulos 1 a 4 este archivo no pinta nada.
   Los «altos» van en cm HACIA ARRIBA (como en skiSK / monstruoSK / rep4UtilSK: el pie en (x, alto, z)).

   1 · LOS HUECOS · huecoSK(put_, t, i, x, z, o) → R (anclajes del mundo)
       i: 0…8 o su nombre. Los nueve (HUE_POSES_SK): 0 'reposo' (el que SKI se carga; brazos colgando) · 1 'guardia' (los dos brazos en alto) ·
       2 'tajo' (zancada, el brazo atrás, la capa parada en el aire) · 3 'golpe' (el brazo lejano estirado al frente, la capa rota) ·
       4 'casco' (firme, con casco de cresta y la capa corta) · 5 'capucha' (capucha de pico calada, el antebrazo en alto) ·
       6 'bajo' (más bajo, cabizbajo) · 7 'estocada' (a fondo, el brazo al frente, sin capa) · 8 'pequeno' (el pequeño: el que la Recolectora lleva dentro).
       Son SKI (misma rejilla, mismas capas: skiGrande + las capas de ski.js) pasado a éter: negro con el borde violeta, la máscara un punto más
       clara con las cuencas vacías, el pecho y el vientre abiertos y vacíos, y escarcha en lo que mira hacia arriba. Miran a la derecha (dir 1).
       o.y (alto del ancla, cm) · o.dir (1 | −1) · o.k (escala; 1) · o.ancla: 'pie' (de serie) | 'pecho' | 'cintura' | 'cabeza' | 'tope' | 'punta' | 'talon' |
         [dx, dy] (px desde el pie: dx hacia donde mira, dy hacia arriba): qué punto de la figura va en (x, o.y, z); la figura gira sobre él.
       o.rot (rad; + = hacia donde mira; gira RÍGIDA) · o.vuelco 0…1 (+ o.hacia 1 | −1, o.ang = PI/2): se vuelca sobre la puntera (o el talón) sin doblarse.
       o.lote: true (su número: i + 1) | 1…9 | false · la etiqueta de frasco de la frente. o.nido: true · la familia de pelusas en el pecho (parpadean).
       o.baba 0…1 · recién salido de la Recolectora: sin escarcha, con baba que le chorrea. o.etiqueta: false quita la de runas de la muñeca; o.mece 0…1 la mece.
       o.escarcha: false (sin destellos) · o.luz, o.borde, o.sil (como skiSK; solo sin girar) · o.sombra, o.sombraCol, o.sombraA · o.zs · o.a
       R = { pies, cabeza, frente, pecho, cintura, manoC, manoL, muneca, hombroC, hombroL, tope, punta, talon } (cada uno [x, alto, z]) + rot, cm, i.
   · huePuntalSK(put_, t, i, xT, yT, z, o): de PUNTAL, encajado entre el suelo y el punto (xT, yT) de lo que sujeta (su «tope» toca ahí). o.lado: 1 (el pie
       queda a la izquierda del tope: «/») | −1 («\»); o.dir; o.u 0…1 con o.desde: [x, alto] (cae rígido desde ahí, de pie, y se encaja con un rebote seco);
       o.suelo (alto del suelo; 0). Devuelve R + { pie: [x, alto, z], rot, largo }. Sin dibujar: huePuntalGeoSK(i, yT, o) → { dx, rot, largo, ancla }.
   · hueCargaSK(put_, t, i, x, y, z, modo, o): a cuestas de SKI, con SKI en (x, y, z) mirando a o.dir: modo 'espalda' | 'hombroD' (su derecha: el hombro
       cercano; se pinta delante de él) | 'hombroI' (el lejano; detrás). o.dx, o.dy (px de SKI, se suman), o.rot, o.ancla y o.zs lo recolocan.
   · hueSiluetaSK(put_, t, i, x, y, z, o): la silueta limpia que deja en el polvo de su nicho (en la tabla del fondo) y sus dos pisadas.
   · hueLienzoSK(i, o) → el lienzo del sprite (132 × 112; el pie en la columna 72, el suelo en la fila 94; .caja = [x0, y0, x1, y1] de lo pintado).
   · hueMedidasSK(i) → { alto, ancho (cm), an (anclajes en px desde el pie), largoTope, id }.
   2 · LOS INSERTOS DE LOS HUECOS · hueManosSK(t, o) (las dos manos) · hueNidoSK(t, o) (el agujero del pecho, con la familia dentro)
   3 · LAS PELUSAS · huePelusaSK · huePelHueleSK · huePelFamiliaSK · huePelEstampidaSK · huePelCuadrillaSK · huePelAterrizaSK
   4 · LA UTILERÍA · hueUtilSK(put_, t, que, x, y, z, o) · hueMesaSK(put_, t, x, z, o)
   5 · LOS PAPELES DE CERCA · hueInsertoSK(que, o) · hueInsertoPintaSK(que, o) · hueInsertoMundoSK(put_, que, x, y, z, o)
   (cada apartado lleva su ficha delante). Hoja: cap5/pruebas/huecos.js → out/hoja_huecos.png, hoja_utileria5.png, hoja_manos.png
   ===================================================================== */
const HUE_SK = { fig: {}, lz: new Map(), pel: new Map(), ins: new Map() };
const hueCap5SK = () => typeof SKBUL !== 'undefined';
const hueQSK = (v, n) => Math.round(repClampSK(v) * n) / n;
/* la paleta del éter parado por el frío (y lo que llevan pegado: papel, cordel, baba, pelusas) */
const HUE_PAL_SK = {
  k: [8, 5, 16], c: [15, 10, 28], E: [24, 16, 42], D: [36, 26, 64], u: [52, 36, 98], e: [96, 62, 170], q: [184, 166, 255],   /* éter: del negro al brillo */
  F: [50, 40, 86], f: [34, 26, 62],                                                                                         /* la máscara, un punto más clara */
  0: [2, 1, 5], 1: [5, 3, 11], 2: [40, 28, 78],                                                                           /* el hueco: vacío, su fondo, el labio de dentro */
  i: [128, 168, 226], I: [230, 243, 255],                                                                                   /* escarcha */
  g: [150, 206, 180], G: [238, 254, 246], h: [96, 150, 134],                                                                /* baba */
  '|': [246, 240, 220], '!': [204, 194, 168], '$': [48, 36, 52], ':': [196, 178, 140], '%': [92, 122, 108],                 /* papel, su sombra, tinta, cordel, filete */
  t: [216, 198, 152], T: [168, 148, 106],                                                                                   /* la etiqueta de runas: pergamino viejo */
  p: [118, 112, 128], P: [172, 166, 178], o: [70, 66, 84], Z: [255, 250, 226],                                              /* las pelusas del nido */
};
/* de letra de SKI a letra de éter (lo que no está aquí es sombra: 'c') */
const HUE_CLASE_SK = (() => { const m = { K: 'k', 0: '0', 1: '1', 2: '2', 3: 'e', 4: 'u' };
  for (const ch of 'Mz') m[ch] = 'F'; for (const ch of 'mn') m[ch] = 'f'; for (const ch of 'GORr') m[ch] = '0';
  for (const ch of 'JWSg') m[ch] = 'u'; for (const ch of 'NADs') m[ch] = 'D'; for (const ch of 'jQadBLTt') m[ch] = 'E'; for (const ch of 'h') m[ch] = 'k'; return m; })();
/* los nueve. Coordenadas de dibujo de ski.js (el pie en la columna 22, el suelo bajo la fila 60); cerca / lejos: [rodilla, tobillo, pie];
   bC / bL: codo y mano desde el hombro; capa: [fase, vuelo, corta] o null; cab: 'pico' | 'casco'; esc: [ancho, alto del cuerpo, cabeza]; tope: con qué toca de puntal */
const HUE_POSES_SK = [
  { id: 'reposo', hy: 1, bC: { el: [0, 6], ha: [0, 12] }, bL: { el: [1, 6], ha: [1, 12] }, capa: [0, 0, 0], tope: 'cabeza' },
  { id: 'guardia', hy: -1, cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'], bC: { el: [-6, -3], ha: [-9, -11] }, bL: { el: [6, -4], ha: [10, -12] }, brazoDelante: true, capa: [.3, 0, 2], tope: 'manoL' },
  { id: 'tajo', dx: 2, dy: 2, hx: 1, hy: 1, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'], bC: { el: [-5, 4], ha: [-10, 8] }, bL: { el: [4, 4], ha: [9, 6] }, capa: [.2, .45, 0], tope: 'cabeza' },
  { id: 'golpe', dx: 1, cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'], bC: { el: [-4, 4], ha: [-2, 9] }, bL: { el: [6, 1], ha: [12, -1] }, capa: [.6, .15, 9], tope: 'manoL' },
  { id: 'casco', cab: 'casco', bC: { el: [0, 6], ha: [0, 12] }, bL: { el: [0, 6], ha: [0, 12] }, capa: [.1, 0, 15], tope: 'cabeza' },
  { id: 'capucha', cab: 'pico', dy: 1, bC: { el: [-3, 5], ha: [-5, 10] }, bL: { el: [4, 3], ha: [6, -4] }, capa: [.45, 0, -2], tope: 'cabeza' },
  { id: 'bajo', esc: [1, .84, 1], hx: 2, hy: 3, hombros: 1, bC: { el: [-1, 6], ha: [-1, 11] }, bL: { el: [1, 6], ha: [2, 11] }, capa: [.7, 0, 0], tope: 'cabeza' },
  { id: 'estocada', dx: 2, dy: 2, hx: 1, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'], bC: { el: [-5, 2], ha: [-9, 5] }, bL: { el: [6, 0], ha: [12, 0] }, capa: null, tope: 'manoL' },
  { id: 'pequeno', esc: [.68, .6, .76], hy: -1, bC: { el: [-1, 6], ha: [-2, 11] }, bL: { el: [2, 6], ha: [3, 11] }, capa: [.3, 0, 6], tope: 'cabeza' },
];
const hueIndiceSK = i => { if (typeof i === 'string') { const k = HUE_POSES_SK.findIndex(p => p.id === i); return k < 0 ? 0 : k; } return ((Math.round(i || 0) % 9) + 9) % 9; };
/* el torso de SKI sin la bolsita */
function hueTorsoSK() { const g = ski34Torso(); for (let y = 35; y <= 40; y++) for (let x = 16; x <= 26; x++) skiSet(g, x, y, '.'); return g; }
/* el pecho y el vientre ABIERTOS: un boquete de borde roto (cada uno el suyo) en lo ya compuesto (torso y faldón), vacío */
function hueBoqueteSK(g, X, by, sem = 0) {
  const HW = [1.3, 2.4, 3.3, 3.8, 4.2, 4.5, 4.4, 4.0, 3.5, 3.1, 3.3, 3.2, 2.7, 1.9, 1.0], cx0 = 22.5 + X + (repHashSK(sem, 3) - .5) * .8, y0 = 23 + by;
  const dentro = (x, y) => { const k = y - y0; if (k < 0 || k >= HW.length || x < 18 + X || x > 27 + X) return false; const j = (repHashSK(y + sem * 7, 11) - .5) * 1.2, cc = cx0 + (repHashSK(y, sem + 5) - .5) * .8; return Math.abs(x + .5 - cc) <= HW[k] + j; };
  for (let y = y0 - 2; y <= y0 + HW.length + 1; y++) for (let x = 16 + X; x <= 29 + X; x++) {
    if (dentro(x, y)) { if (skiGet(g, x, y) !== '.') skiSet(g, x, y, !dentro(x + 1, y) || !dentro(x, y + 1) ? '2' : !dentro(x - 1, y) || !dentro(x, y - 1) ? '1' : '0'); }
    else if (skiGet(g, x, y) !== '.' && skiGet(g, x, y) !== 'K') { if (dentro(x + 1, y) || dentro(x, y + 1)) skiSet(g, x, y, '3'); else if (dentro(x - 1, y) || dentro(x, y - 1)) skiSet(g, x, y, '4'); } }
  /* las grietas que salen del borde */
  for (let k = 0; k < 3; k++) { const a = repHashSK(sem + k, 21) * 6.283, L = 2 + Math.floor(repHashSK(sem + k, 22) * 2); let x = cx0 + Math.cos(a) * 3.5, y = y0 + 6 + Math.sin(a) * 6, n = 0;
    for (let s = 0; s < 10 && n < L; s++) { x += Math.cos(a) * .9; y += Math.sin(a) * .9; const xi = Math.floor(x), yi = Math.round(y), ch = skiGet(g, xi, yi); if (dentro(xi, yi) || '01234'.includes(ch)) continue; if (ch === '.' || ch === 'K') break; skiSet(g, xi, yi, 'K'); n++; } } }
/* la cabeza: la de SKI (capucha y máscara); 'pico': la capucha de pico, calada hasta los ojos; 'casco': un casco con cresta */
function hueCabezaSK(tipo) { const g = ski34Cabeza('neutro');
  if (tipo === 'pico') {
    for (const [y, x0, x1] of [[-1, 14, 20], [-2, 13, 18], [-3, 12, 16], [-4, 11, 14], [-5, 10, 12], [-6, 9, 10]]) for (let x = x0; x <= x1; x++) skiSet(g, x, y, x === x0 ? 'J' : x - x0 <= 1 ? 'j' : 'H');
    for (let x = 19; x <= 30; x++) { if (skiGet(g, x, 8) !== '.') skiSet(g, x, 8, 'h'); if (skiGet(g, x, 9) !== '.') skiSet(g, x, 9, x < 21 ? 'j' : 'h'); if ('Mm'.includes(skiGet(g, x, 10))) skiSet(g, x, 10, 'n'); }
    for (let y = 18; y <= 24; y++) for (let x = 9 + (y > 22 ? 1 : 0); x <= 12; x++) skiSet(g, x, y, x <= 9 + (y > 22 ? 1 : 0) ? 'J' : 'H'); }
  else if (tipo === 'casco') {
    for (let y = -2; y <= 9; y++) for (let x = 8; x <= 34; x++) skiSet(g, x, y, '.');
    for (let y = 10; y <= 21; y++) for (let x = 8; x <= 34; x++) if (x < 13 || x > 31) skiSet(g, x, y, '.');
    for (let y = 19; y <= 21; y++) for (let x = 13; x <= 31; x++) if (x < 15 || x > 29) skiSet(g, x, y, '.');
    const D = [[17, 27], [15, 29], [14, 30], [13, 31], [13, 31], [13, 31], [13, 31], [12, 32], [12, 32], [12, 32]];
    D.forEach(([x0, x1], y) => { for (let x = x0; x <= x1; x++) skiSet(g, x, y, y >= 8 ? (x === x0 ? 'W' : 's') : x === x0 ? 'W' : x - x0 <= 2 ? 'S' : x1 - x <= 1 ? 's' : (x + y) % 5 === 0 ? 's' : 'S'); });
    for (let y = 9; y <= 13; y++) { skiSet(g, 24, y, 'S'); skiSet(g, 25, y, 's'); }
    for (let x = 12; x <= 28; x++) { const y = Math.round(-1 - 3.2 * Math.sin((x - 12) / 16 * Math.PI)); for (let j = y; j <= 0; j++) skiSet(g, x, j, j === y ? 'J' : (x + j) % 2 ? 'T' : 't'); }
    for (let k = 0; k <= 7; k++) { skiSet(g, 12 - k, -1 + k, 'J'); skiSet(g, 13 - k, -1 + k, 'T'); skiSet(g, 13 - k, k, 't'); } }
  return g; }
/* la figura de SKI en su postura, sin espada ni bolsas → { g (letras de SKI, 132 × 112), an (anclajes, en coordenadas de dibujo) } */
function hueFiguraSK(P, sem = 0) {
  return skiGrande(() => { const prev = skiEstilo; skiEstilo = null; try {
    const out = skiBlank(), X = P.dx || 0, by = P.dy || 0, hx = X + (P.hx || 0), hy = by + (P.hy || 0), lay = (g, dx = 0, dy = 0) => skiStamp(out, skiOutline(skiShift(g, dx, dy)));
    const add = (a, b) => [a[0] + b[0], a[1] + b[1]], abs = p => [p[0] + X, p[1]];
    const hs = P.hombros || 0, shC = [16 + X, 25 + by + hs], shL = [29 + X, 24 + by + hs], hC = [20 + X, 37 + by], hL = [25 + X, 36 + by];
    const cer = P.cerca || [[20, 48], [19, 57], 'plano'], lej = P.lejos || [[25, 47], [25, 56], 'plano'], bC = P.bC || { el: [0, 6], ha: [1, 11] }, bL = P.bL || { el: [1, 6], ha: [1, 11] };
    if (P.capa) lay(ski34Capa(P.capa[0], P.capa[1], P.capa[2] + (by > 3 ? by : 0)), X, by);
    { const g = skiBlank(); skiBrazoLado(g, shL, add(shL, bL.el), add(shL, bL.ha), false); lay(g); }
    { const g = skiBlank(); skiPiernaLado(g, hL, abs(lej[0]), abs(lej[1]), lej[2], false); lay(g); }
    { const g = skiBlank(); skiPiernaLado(g, hC, abs(cer[0]), abs(cer[1]), cer[2], true); lay(g); }
    lay(ski34Faldon(P.capa ? P.capa[0] : .3, 0), X, by); lay(hueTorsoSK(), X, by); hueBoqueteSK(out, X, by, sem); lay(ski34Esclavina(0), X, by);
    const brazo = () => { const g = skiBlank(); skiBrazoLado(g, shC, add(shC, bC.el), add(shC, bC.ha), true); lay(g); };
    if (!P.brazoDelante) brazo(); lay(hueCabezaSK(P.cab), hx, hy); if (P.brazoDelante) brazo();
    for (let y = SKI_OY + 61; y < SKI_H; y++) out[y].fill('.');
    const mC = add(shC, bC.ha), mL = add(shL, bL.ha), eC = add(shC, bC.el);
    const an = { pie: [22.5, 61], cabeza: P.cab === 'casco' ? [20.5 + hx, -4 + hy] : [21.5 + hx, hy], frente: [24.5 + hx, 4.5 + hy], pecho: [22.5 + X, 28.5 + by], cintura: [22.5 + X, 36 + by],
      manoC: [mC[0] + .5, mC[1] + 2], manoL: [mL[0] + .5, mL[1] + 2], muneca: [eC[0] + (mC[0] - eC[0]) * .8 + .5, eC[1] + (mC[1] - eC[1]) * .8 + .5], hombroC: [shC[0] + .5, shC[1] - 2], hombroL: [shL[0] + .5, shL[1] - 1],
      punta: [Math.max(cer[1][0], lej[1][0]) + X + 5, 61], talon: [Math.min(cer[1][0], lej[1][0]) + X - 1, 61] };
    an.tope = P.tope === 'manoL' ? [mL[0] + 1.5, mL[1] + .5] : an.cabeza;
    return { g: out, an };
  } finally { skiEstilo = prev; } }); }
/* encoge la figura (el bajo, el pequeño): cuerpo y cabeza por separado, desde el pie */
function hueEscalaSK(F, esc) { const [sx, sy, sc] = esc, HB = 40, g = F.g, w = g[0].length, h = g.length, o = g.map(r => r.map(() => '.')), OX = 50, OY = 34;
  const alto = hh => hh <= HB * sy ? hh / sy : HB + (hh - HB * sy) / sc;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const hh = 61 - (y - OY + .5); if (hh < 0) continue; const cab = hh > HB * sy, ys = Math.floor(61 - alto(hh)) + OY, xs = Math.floor(22.5 + (x - OX + .5 - 22.5) / (cab ? sc : sx)) + OX;
    const ch = g[ys] && g[ys][xs]; if (ch && ch !== '.') o[y][x] = ch; }
  /* el contorno, rehecho donde se haya perdido */
  const falta = []; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if (o[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => o[y + b][x + a] !== '.' && o[y + b][x + a] !== 'K')) falta.push([x, y]);
  for (const [x, y] of falta) o[y][x] = 'K';
  for (let y = OY + 61; y < h; y++) o[y].fill('.');
  const P = p => { const hh = 61 - p[1], cab = hh > HB; return [22.5 + (p[0] - 22.5) * (cab ? sc : sx), 61 - (cab ? HB * sy + (hh - HB) * sc : hh * sy)]; }, an = {};
  for (const k in F.an) an[k] = P(F.an[k]); return { g: o, an }; }
/* de SKI a éter parado: negro, el borde violeta del lado de la luz (arriba a la izquierda), escarcha en lo que mira hacia arriba */
function hueEterSK(G, sem = 0, escarcha = 1) { const h = G.length, w = G[0].length, at = (x, y) => (G[y] && G[y][x]) || '.', lleno = ch => ch !== '.' && ch !== 'K';
  const o = G.map(r => r.map(ch => ch === '.' ? '.' : HUE_CLASE_SK[ch] || 'c'));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = G[y][x]; if (ch === '.') continue; const r = repHashSK(x + sem * 13, y), r2 = repHashSK(x * 3 + sem, y * 7 + 2);
    if (ch === 'K') { const fuera = at(x + 1, y) === '.' || at(x - 1, y) === '.' || at(x, y + 1) === '.' || at(x, y - 1) === '.'; if (!fuera) { o[y][x] = 'k'; continue; }
      const arriba = lleno(at(x, y + 1)) && at(x, y - 1) === '.', izq = lleno(at(x + 1, y)) && at(x - 1, y) === '.';
      o[y][x] = arriba && r < .2 * escarcha ? 'I' : arriba && r < .62 * escarcha ? 'i' : arriba || izq ? (r2 < .07 ? 'q' : 'e') : 'u'; continue; }
    if ('0123'.includes(ch) || 'Ff0'.includes(o[y][x])) continue;
    const sobre = at(x, y - 1) === 'K' && at(x, y - 2) === '.', lado = at(x - 1, y) === 'K' && at(x - 2, y) === '.';
    if (sobre) o[y][x] = r < .3 * escarcha ? 'i' : r < .7 ? 'u' : 'D'; else if (lado) o[y][x] = r < .75 ? 'u' : 'D'; }
  return o; }
const HUE_DIG_SK = { 1: ['.$.', '$$.', '.$.', '.$.', '$$$'], 2: ['$$.', '..$', '.$.', '$..', '$$$'], 3: ['$$.', '..$', '.$.', '..$', '$$.'], 4: ['$.$', '$.$', '$$$', '..$', '..$'], 5: ['$$$', '$..', '$$.', '..$', '$$.'],
  6: ['.$$', '$..', '$$.', '$.$', '.$.'], 7: ['$$$', '..$', '.$.', '.$.', '.$.'], 8: ['.$.', '$.$', '.$.', '$.$', '.$.'], 9: ['.$.', '$.$', '.$$', '..$', '$$.'] };
/* el cuadro del sprite. o: { i, lote (0 | 1…9), nido (0 | 1 | 2 | 3: quién parpadea), baba (0 | .25 … 1) } */
function hueBaseSK(i) { if (HUE_SK.fig[i]) return HUE_SK.fig[i]; const P = HUE_POSES_SK[i]; let F = hueFiguraSK(P, i * 3 + 1); if (P.esc) F = hueEscalaSK(F, P.esc);
  const an = {}; for (const k in F.an) an[k] = [F.an[k][0] - 22.5, 61 - F.an[k][1]];   /* px desde el pie: dx hacia delante, dy hacia arriba */
  return (HUE_SK.fig[i] = { g: F.g, an, P }); }
function hueDibSK(o = {}) { const i = hueIndiceSK(o.i), B = hueBaseSK(i), baba = o.baba || 0, g = hueEterSK(B.g, i * 3 + 1, baba > 0 ? 0 : 1), OX = 50, OY = 34, h = g.length, w = g[0].length;
  const pon = (x, y, ch) => { x = Math.round(x) + OX; y = Math.round(y) + OY; if (g[y] && g[y][x] !== undefined) g[y][x] = ch; }, lee = (x, y) => { x = Math.round(x) + OX; y = Math.round(y) + OY; return (g[y] && g[y][x]) || '.'; };
  /* la familia en el pecho: una grande y tres pequeñas, solo donde hay hueco */
  if (o.nido) { const V = []; for (let y = OY; y < h; y++) for (let x = 0; x < w; x++) if ('012'.includes(g[y][x])) V.push([x - OX, y - OY]);
    if (V.length > 12) { const x0 = Math.min(...V.map(p => p[0])), x1 = Math.max(...V.map(p => p[0])), y1 = Math.max(...V.map(p => p[1])), en = (x, y) => '012poPZ'.includes(lee(x, y)), cx = Math.round((x0 + x1) / 2);
      const fila = (x, y, s) => { for (let k = 0; k < s.length; k++) if (s[k] !== '.' && en(x + k, y)) pon(x + k, y, s[k]); }, cierra = n => o.nido === n + 1;
      for (let x = x0; x <= x1; x++) for (let y = y1 - 1; y <= y1; y++) if (en(x, y)) pon(x, y, (x + y) % 2 ? 'o' : 'p');
      fila(cx - 3, y1 - 4, '.pPp.'); fila(cx - 3, y1 - 3, cierra(1) ? 'ppppp' : 'pZpZp'); fila(cx - 3, y1 - 2, 'opPpo');
      fila(cx + 1, y1 - 2, cierra(2) ? '.ppp' : '.ZpZ'); fila(cx + 2, y1 - 1, 'opo');
      fila(cx - 1, y1 - 7, cierra(2) ? 'ppp' : 'ZpZ'); fila(cx - 1, y1 - 6, 'opo');
      fila(cx - 3, y1 - 9, cierra(1) ? 'ppp' : 'ZpZ'); fila(cx - 3, y1 - 8, '.o.'); } }
  /* la etiqueta de frasco, recién pegada en la frente, con su número */
  if (o.lote) { const [fx, fy] = B.an.frente, x0 = Math.round(22.5 + fx - 2.5), y0 = Math.round(61 - fy - 3.5), D = HUE_DIG_SK[o.lote] || HUE_DIG_SK[1];
    for (let j = 0; j < 7; j++) for (let k = 0; k < 5; k++) pon(x0 + k, y0 + j, j === 6 || k === 4 ? '!' : '|'); for (let k = 0; k < 4; k++) pon(x0 + k, y0, '%');
    D.forEach((r, j) => { for (let k = 0; k < 3; k++) if (r[k] === '$') pon(x0 + 1 + k, y0 + 1 + j, '$'); }); }
  /* la baba de la Recolectora: lo que mira hacia arriba, mojado; chorretones que bajan y gotas que cuelgan */
  if (baba > 0) { const lleno = (x, y) => { const ch = (g[y] && g[y][x]) || '.'; return ch !== '.'; };
    for (let x = 1; x < w - 1; x++) { let y = 0; while (y < h && !lleno(x, y)) y++; if (y >= h) continue; const r = repHashSK(x + i * 5, 77), r2 = repHashSK(x * 3 + i, 78);
      if (r < .5 + baba * .5) { g[y][x] = r2 < .25 ? 'G' : 'g'; if (lleno(x, y + 1) && r2 < .6) g[y + 1][x] = 'h'; }
      if (r < baba * .34) { const L = 2 + Math.floor(r2 * (3 + baba * 9)); for (let j = 1; j <= L && lleno(x, y + j); j++) g[y + j][x] = j === L ? 'G' : j % 3 === 0 ? 'h' : 'g'; }
      let yb = h - 1; while (yb > 0 && !lleno(x, yb)) yb--; if (yb < OY + 56 && repHashSK(x + i, 79) < baba * .3 && !lleno(x, yb + 1)) { g[yb + 1][x] = 'g'; if (r2 < .5 && yb + 2 < h) g[yb + 2][x] = 'G'; } }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if ('eu'.includes(g[y][x]) && repHashSK(x + i, y * 3 + 5) < baba * .16) g[y][x] = repHashSK(x, y) < .4 ? 'G' : 'g'; }
  return g; }
function hueIdSK() { const id = 'huecoSK'; if (typeof ELENCO !== 'undefined' && !ELENCO[id]) ELENCO[id] = { nombre: 'Hueco', rol: 'Portador de antes. Éter parado por el frío', pal: HUE_PAL_SK, cell: REP_CELL_SK, foot: 72, suelo: 94, cab: 47, sombraW: 16, frame(o = {}) { return hueDibSK(o); } }; return id; }
function hueCuadroSK(i, o = {}) { const f = { i: hueIndiceSK(i) }; if (o.lote) f.lote = o.lote === true ? f.i + 1 : Math.max(1, Math.min(9, Math.round(o.lote))); if (o.nido) f.nido = o.nido === true ? 1 : o.nido; if (o.baba > 0) f.baba = Math.max(.25, hueQSK(o.baba, 4)); return f; }
function hueLienzoSK(i, o = {}) { const c = elencoCanvas(hueIdSK(), hueCuadroSK(i, o)); if (!c.caja) { const G = c.grid; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (G[y][x] !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } c.caja = [x0, y0, x1, y1]; c.suelo = 94; } return c; }
function hueMedidasSK(i) { i = hueIndiceSK(i); const B = hueBaseSK(i), c = hueLienzoSK(i), cm = REP_CELL_SK, t = B.an.tope;
  return { i, id: B.P.id, alto: (95 - c.caja[1]) * cm, ancho: (c.caja[2] - c.caja[0] + 1) * cm, an: B.an, largoTope: { punta: Math.hypot(t[0] - B.an.punta[0], t[1]) * cm, talon: Math.hypot(t[0] - B.an.talon[0], t[1]) * cm } }; }
/* la etiqueta de runas de la muñeca (5 × 8 px de sprite, con su cordel) */
function hueTagLzSK() { if (HUE_SK.tag) return HUE_SK.tag; const R = ['..:..', '.:.:.', 'ttttt', 't$t$t', 't$$tt', 'tt$$T', 't$t$T', 'TTTTT'], c = mk(5, 8), g = c.getContext('2d');
  R.forEach((r, y) => { for (let x = 0; x < 5; x++) { const col = HUE_PAL_SK[r[x]]; if (col) { g.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`; g.fillRect(x, y, 1, 1); } } }); return (HUE_SK.tag = c); }
/* los píxeles de escarcha de un cuadro (para los destellos) */
function hueEscarchaSK(c) { if (c._hueEsc) return c._hueEsc; const L = [], G = c.grid; for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (G[y][x] === 'I' || G[y][x] === 'G') L.push([x, y]); return (c._hueEsc = L); }
function huecoSK(put_, t, i, x, z, o = {}) {
  i = hueIndiceSK(i); const id = hueIdSK(), E = ELENCO[id], B = hueBaseSK(i), k = o.k ?? 1, y = o.y ?? 0, dir = o.dir === -1 ? -1 : 1, cm = E.cell * k;
  let anc = o.ancla || 'pie', rot = o.rot || 0;
  if (o.vuelco) { const ha = o.hacia === -1 ? -1 : 1; rot += ha * repClampSK(o.vuelco) * (o.ang ?? Math.PI / 2); if (anc === 'pie') anc = ha > 0 ? 'punta' : 'talon'; }
  const A = Array.isArray(anc) ? anc : anc === 'pie' ? [0, 0] : B.an[anc] || [0, 0], sa = dir * rot, ca = Math.cos(sa), sn = Math.sin(sa);
  /* con vuelco, (x, y, z) sigue siendo donde pisaba el pie de pie: el pivote es su puntera o su talón */
  const px0 = o.vuelco && !o.ancla ? x + dir * A[0] * cm : x, M = p => { const vx = dir * (p[0] - A[0]) * cm, vy = (p[1] - A[1]) * cm; return [px0 + vx * ca + vy * sn, y - vx * sn + vy * ca, z]; };
  const R = { i, rot, cm, pies: M([0, 0]) }; for (const q in B.an) if (q !== 'pie') R[q] = M(B.an[q]);
  if (typeof POS !== 'undefined' && o.pos) POS[o.quien || 'hueco'] = toPx(PJ(R.cabeza[0], -R.cabeza[1], z))[1];
  if (z - CAM.z < 15) return R;
  const f = hueCuadroSK(i, o); if (f.nido === 1) { const s = Math.floor(t * 1.7 + i * 3.1), r = hsh(s, 41 + i); f.nido = r < .1 ? 2 : r < .2 ? 3 : 1; }
  put_(o.zs ?? z - .3, () => { const c = elencoCanvas(id, f), cell = pxCell(id, z, k), P = pxFoot(px0, y, z), flip = dir < 0, ax = E.foot + .5 + A[0], ay = E.suelo + 1 - A[1], al = o.a ?? 1; if (al <= 0) return;
    if (o.sombra ?? (!rot && anc === 'pie')) { const ys = o.suelo ?? (y < 60 ? 0 : y), lift = clamp(1 - (y - ys) / 120), sw = Math.round((o.sombraW ?? (i === 8 ? 10 : E.sombraW)) * k * (.5 + .5 * lift)) * cell, q = pxFoot(R.pies[0], ys, z);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${o.sombraCol || '10,12,30'},${(o.sombraA ?? .36) * lift * al})`; ctx.fillRect(Math.round(q[0] - sw / 2), Math.round(q[1] - cell * .5), sw, cell * 2); ctx.restore(); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = al;
    if (sa) { ctx.translate(Math.round(P[0]), Math.round(P[1])); ctx.rotate(sa); ctx.scale(dir, 1); ctx.translate(-Math.round(ax * cell), -Math.round(ay * cell)); }
    else { ctx.translate(Math.round(P[0] - dir * ax * cell), Math.round(P[1] - ay * cell)); ctx.scale(dir, 1); }
    ctx.drawImage(c, 0, 0, c.width, c.height, 0, 0, c.width * cell, c.height * cell);
    /* la escarcha (o la baba) destella: dos o tres chispas que cambian de sitio */
    if (o.escarcha !== false) { const L = hueEscarchaSK(c); if (L.length) for (let n = 0; n < 3; n++) { const q = t * (.55 + n * .13) + n * .37 + i * .21, s = Math.floor(q), u = q - s, p = L[Math.floor(hsh(s, 17 + n * 5 + i) * L.length)], a = Math.pow(Math.sin(u * Math.PI), 3);
      if (a < .08) continue; ctx.globalAlpha = al * a; ctx.fillStyle = '#ffffff'; ctx.fillRect(p[0] * cell, p[1] * cell, cell, cell); if (a > .55) { ctx.globalAlpha = al * (a - .5); ctx.fillRect((p[0] - 1) * cell, p[1] * cell, cell * 3, cell); ctx.fillRect(p[0] * cell, (p[1] - 1) * cell, cell, cell * 3); } } }
    ctx.restore(); T0();
    if (!sa && (o.luz !== undefined || o.borde || o.sil)) repLucesSK(c, P[0] - dir * A[0] * cell, P[1] + A[1] * cell + (c.height - 1 - E.suelo) * cell, cell, flip, o);
    /* la etiqueta de runas cuelga de la muñeca: siempre hacia abajo, gire como gire la figura */
    if (o.etiqueta !== false && !o.sil) { const m = toPx(PJ(R.muneca[0], -R.muneca[1], z)), tg = hueTagLzSK(), e = Math.max(1, Math.round(cell * (i === 8 ? .75 : 1))), ang = (o.mece || 0) * .22 * Math.sin(t * 2.3 + i * 1.7);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = al; ctx.translate(Math.round(m[0]), Math.round(m[1])); if (ang) ctx.rotate(ang);
      ctx.drawImage(tg, -Math.round(2.5 * e), 0, 5 * e, 8 * e); ctx.restore(); T0(); }
    if (o.despues) o.despues(R, { cell, P }); });
  return R; }
/* de puntal: la geometría (sin dibujar). yT: alto del tope sobre el suelo en que pisa; o.lado, o.dir, o.k */
function huePuntalGeoSK(i, yT, o = {}) { i = hueIndiceSK(i); const B = hueBaseSK(i), dir = o.dir === -1 ? -1 : 1, lado = o.lado === -1 ? -1 : 1, cm = REP_CELL_SK * (o.k ?? 1), ancla = lado * dir > 0 ? 'punta' : 'talon', C = B.an[ancla], T = B.an.tope;
  const vx = dir * (T[0] - C[0]) * cm, vy = (T[1] - C[1]) * cm, L = Math.hypot(vx, vy), yy = Math.min(Math.max(0, yT), L * .985), bx = lado * Math.sqrt(L * L - yy * yy), sa = Math.atan2(vy, vx) - Math.atan2(yy, bx);
  return { dx: bx, rot: sa * dir, largo: L, ancla, yT: yy }; }
function huePuntalSK(put_, t, i, xT, yT, z, o = {}) { const y0 = o.suelo ?? 0, G = huePuntalGeoSK(i, yT - y0, o), u = o.u === undefined ? 1 : repClampSK(o.u), xF = xT - G.dx; let px = xF, py = y0, rot = G.rot;
  if (u < 1) { const D = o.desde || [xF, y0], e1 = sm(repClampSK(u / .45)), e2 = Math.pow(repClampSK((u - .25) / .55), 2), tt = repClampSK((u - .8) / .2);
    px = lerp(D[0], xF, Math.pow(repClampSK((u - .2) / .6), .8)); py = lerp(D[1], y0, e2); rot = G.rot * (.7 * e1 + .3 * e2) + (u > .8 ? G.rot * .035 * Math.exp(-4 * tt) * Math.cos(tt * 16) * (1 - tt) : 0); }
  const R = huecoSK(put_, t, i, px, z, { ...o, y: py, rot, ancla: G.ancla, vuelco: 0, sombra: false, u: undefined });
  /* su sombra en el suelo, a lo largo */
  if (o.sombra !== false && u > .6) put_((o.zs ?? z - .3) + .05, () => { const a = toPx(PJ(Math.min(xF, xT), -y0, z)), b = toPx(PJ(Math.max(xF, xT), -y0, z)), cell = pxCell(hueIdSK(), z, o.k ?? 1);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${o.sombraCol || '10,12,30'},${(o.sombraA ?? .3) * repClampSK((u - .6) / .4)})`; ctx.fillRect(Math.round(a[0]) - cell * 2, Math.round(a[1]) - cell, Math.round(b[0] - a[0]) + cell * 4, cell * 2); ctx.restore(); T0(); });
  R.pie = [xF, y0, z]; R.largo = G.largo; R.rotFin = G.rot; R.encajado = u >= .8; return R; }
/* a cuestas de SKI. (x, y, z): los pies de SKI; o.dir: hacia donde mira SKI. Los px son de SKI (2,6 cm · o.k): dx hacia donde mira, dy hacia arriba */
const HUE_CARGA_SK = { espalda: { dx: -7, dy: 43, rot: .22, ancla: 'pecho', dz: .35 }, hombroD: { dx: -7, dy: 40, rot: 1.42, ancla: 'cintura', dz: -.35 }, hombroI: { dx: 8, dy: 41, rot: -1.42, ancla: 'cintura', dz: .35 } };
function hueCargaSK(put_, t, i, x, y, z, modo = 'espalda', o = {}) { const C = HUE_CARGA_SK[modo] || HUE_CARGA_SK.espalda, dir = o.dir === -1 ? -1 : 1, cm = REP_CELL_SK * (o.k ?? 1);
  return huecoSK(put_, t, i, x + dir * (C.dx + (o.dx || 0)) * cm, z, { sombra: false, ...o, y: (y || 0) + (C.dy + (o.dy || 0)) * cm, rot: o.rot ?? C.rot, ancla: o.ancla || C.ancla, zs: o.zs ?? z + C.dz, dx: undefined, dy: undefined }); }
/* la silueta limpia en el polvo del nicho: en la tabla del fondo (x, y = alto de la balda, z = la tabla) y las dos pisadas en la balda.
   o.col ([r, g, b] de la madera limpia; de serie oscura y cálida), o.a (.5), o.polvo ([r, g, b] del cerco de polvo), o.dir, o.k, o.pisadas: false */
function hueSiluetaSK(put_, t, i, x, y, z, o = {}) { i = hueIndiceSK(i); const id = hueIdSK(), E = ELENCO[id], k = o.k ?? 1, dir = o.dir === -1 ? -1 : 1; if (z - CAM.z < 15) return;
  put_(o.zs ?? z + .2, () => { const c = elencoCanvas(id, { i }), cell = pxCell(id, z, k), [fx, fy0] = pxFoot(x, y, z), fy = fy0 + (c.height - 1 - E.suelo) * cell, a = o.a ?? .5;
    repTintaSK(c, null, fx - cell, fy - cell, cell, dir < 0, o.polvo || [214, 208, 204], a * .5, 'source-over');
    repTintaSK(c, null, fx, fy, cell, dir < 0, o.col || [52, 40, 38], a, 'source-over');
    if (o.pisadas !== false) { const B = hueBaseSK(i); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${(o.col || [52, 40, 38]).join(',')},${a})`;
      for (const q of [B.an.talon[0] + 3, B.an.punta[0] - 3]) ctx.fillRect(Math.round(fx + dir * q * cell - 3 * cell), Math.round(fy0), 6 * cell, Math.max(2, cell)); ctx.restore(); T0(); } }); }
/* =====================================================================
   3 · LAS PELUSAS: bolas de polvo con ojos (dos puntitos brillantes, sin boca). Sprites horneados y en caché (huePelLzSK), a 2,6 cm por píxel.
   Tamaños (o.tam): 0 (8 cm) · 1 (13) · 2 (18; de serie) · 3 (23) · 4 (31: la madre). o.sem cambia el pelo.
   · huePelusaSK(put_, t, x, z, o) → { x, y, z, cabeza } · una. o.y (alto), o.k, o.a, o.mira (−1 | 0 | 1), o.dir, o.osc (en penumbra), o.sombra, o.suelo, o.zs
       o.anim: 'quieta' (respira y parpadea) · 'anda' (a botes; la posición la das tú; o.ritmo 3.2 botes/s, o.bote 4.5 cm) ·
               'asoma' (con o.t0 u o.u 0…1: primero los dos ojos en lo oscuro, luego sale o.sale cm hacia la cámara) · 'esconde' (lo mismo al revés, en .22 s) ·
               'susto' (o.t0: salta, eriza el pelo y abre los ojos; luego tiembla) · 'huele' (estirada hacia o.dir, olisqueando)
       o.ojos: 'a' abiertos | 'c' cerrados | 's' de susto | 'x' solo los ojos · o.sq: −1 estirada | 1 aplastada
   · huePelHueleSK(put_, t, t0, A, Hh, B, o) → { x, z, fase, fin, lee } · la que sale a oler una huella: va de A = [x, z] hasta el borde de la huella Hh = [x, z],
       la olisquea, LA LEE (un respingo), LA RODEA con mucho cuidado (o.radio 30 cm; o.lado: 'cerca' pasa por delante, 'lejos' por detrás) y sigue hasta B.
       Dura 6,3 s · o.lento (HUE_HUELE_T_SK: va 1,3 · huele 1,3 · lee .7 · rodea 2 · sigue 1). `lee` es el instante del respingo (para el sonido).
   · huePelFamiliaSK(put_, t, x, y, z, o): la familia suelta en el mundo (una grande y tres pequeñas, mirando a o.mira): fuera del pecho, en una balda.
   · huePelEstampidaSK(put_, t, t0, o) → { fin, activo } · CIENTOS cruzando el plano de o.x0 a o.x1, entre o.z0 y o.z1: o.n (300), o.vel (300 cm/s), o.dur (3,5 s
       saliendo), o.patas: [[x, z, radio]] (las esquivan), o.bandas (6: una entrada de la lista de profundidad por banda), o.y, o.k, o.sem, o.polvo: false.
       Coste: un drawImage de un sprite de 10 px por pelusa visible (300 → ~0,4 ms).
   · huePelCuadrillaSK(put_, t, x, z, alto, o) → { cima } · un montón que empuja hacia arriba hasta `alto` (el canto de lo que levantan): o.ancho (70 cm la base),
       o.ritmo (1,5 «¡aúpa!» por segundo: empujan todas a la vez, con los ojos apretados), o.vienen (3: las que llegan a botes), o.hasta: [x2, z2, alto2] con
       o.pilas (3) reparte varios montones a lo largo de un canto.
   · huePelAterrizaSK(put_, t, t0, x, y, z, o) → { posada, y } · cae de o.desde (240 cm) más arriba, se posa en (x, y, z) con un bote y SE QUEDA, mirando a los lados.
       En la cabeza de SKI: x = xSKI − dir · 2, y = ySKI + 152 · k (su coronilla), z = zSKI − .5.
   ===================================================================== */
const HUE_PEL_R_SK = [1.5, 2.5, 3.5, 4.5, 6];
const HUE_PEL_COL_SK = { P: [196, 190, 200], p: [142, 136, 152], o: [92, 88, 106], d: [54, 50, 68], Z: [255, 250, 226], W: [255, 255, 255] };
function huePelLzSK(r, sem = 0, o = {}) {
  const fase = o.fase || 0, sq = o.sq || 0, mira = o.mira || 0, ojos = o.ojos || 'a', key = [r, sem, fase, sq, mira, ojos, o.osc ? 1 : 0].join('|'); let c = HUE_SK.pel.get(key); if (c) return c;
  const rx = r * (1 + .2 * sq), ry = r * (1 - .2 * sq), pic = ojos === 's' ? .34 : .17, m = Math.ceil(r * .5) + 2, w = Math.ceil(rx) * 2 + m * 2 + 1, h = Math.ceil(ry * 2) + m + 1, cx = w / 2, cy = h - ry;
  c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, C = HUE_PEL_COL_SK;
  const set = (x, y, col, a = 255) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = a; }, hay = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
  const borde = a => 1 + pic * (.55 * Math.sin(a * 5 + sem * 1.3 + fase * 2.1) + .45 * Math.sin(a * 9 + sem * 2.7 - fase * 1.4)) + (r > 8 ? .04 * Math.sin(a * 23 + sem + fase) : 0);
  if (ojos !== 'x') { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry, dd = Math.hypot(dx, dy), a = Math.atan2(dy, dx), R = borde(a); if (dd > R) continue;
      const hz = repHashSK(x + sem * 17, y), fuera = dd > R - Math.max(.16, 1.1 / r), l = -dy * .55 - dx * .28 + (hz - .5) * .55 - (dd < .6 ? .2 : 0);
      let col = l > .34 ? C.P : l > -.12 ? C.p : l > -.5 ? C.o : C.d; if (o.osc) col = col === C.P ? C.p : col === C.p ? C.o : C.d;
      set(x, y, col, fuera && r > 2 ? (hz < .5 ? 140 : 230) : 255); }
    /* pelos sueltos */
    if (r >= 2.4) for (let k = 0; k < Math.round(r * 2.2); k++) { const a = repHashSK(k + sem * 3, 5 + fase) * 6.283, R = borde(a) + (.6 + repHashSK(k, sem + 7) * .9) / r * (ojos === 's' ? 2 : 1); if (Math.sin(a) > .7) continue;
      set(Math.floor(cx + Math.cos(a) * R * rx), Math.floor(cy + Math.sin(a) * R * ry), Math.sin(a) < -.2 ? C.P : C.p, 180); } }
  /* los ojos */
  const es = r < 5 ? (ojos === 's' && r >= 3 ? 2 : 1) : r < 8 ? 2 : Math.max(3, Math.round(r * .24)), eh = r < 3 ? 1 : r < 5 ? 2 : ojos === 's' ? es + 1 : es, sep = Math.max(1, Math.round(rx * .42)), ex = Math.round(cx - .5 + mira * Math.max(1, r * .16)), ey = Math.round(cy - ry * .1 - eh / 2);
  for (const s of [-1, 1]) { const x0 = s < 0 ? ex - sep - es + 1 : ex + sep;
    if (ojos !== 'x' && r >= 3) for (let j = -1; j <= eh; j++) for (let q = -1; q <= es; q++) { const fj = j < 0 || j >= eh, fq = q < 0 || q >= es; if ((fj || fq) && !(fj && fq) && hay(x0 + q, ey + j)) set(x0 + q, ey + j, C.d); }
    if (ojos === 'c') { for (let j = 0; j < eh; j++) for (let q = 0; q < es; q++) set(x0 + q, ey + j, j === eh - 1 ? C.d : C.o); continue; }
    if (es >= 3) { const rr = es / 2; for (let j = -1; j <= es; j++) for (let q = -1; q <= es; q++) { const dd = Math.hypot(q + .5 - rr, j + .5 - rr); if (dd <= rr + .1) set(x0 + q, ey + j, dd < rr * .45 && q < rr && j < rr ? C.W : C.Z); else if (dd <= rr + 1.1 && ojos !== 'x' && hay(x0 + q, ey + j)) set(x0 + q, ey + j, C.d); } }
    else { for (let j = 0; j < eh; j++) for (let q = 0; q < es; q++) set(x0 + q, ey + j, C.Z); if (es >= 2 || eh >= 2) set(x0, ey, C.W); } }
  g.putImageData(im, 0, 0); HUE_SK.pel.set(key, c); return c; }
function huePelusaSK(put_, t, x, z, o = {}) {
  const tam = Math.max(0, Math.min(4, o.tam ?? 2)), r = o.r ?? HUE_PEL_R_SK[tam], sem = o.sem ?? 0, k = o.k ?? 1, anim = o.anim || 'quieta', e = t - (o.t0 ?? 0), cm = REP_CELL_SK * k;
  let y = o.y ?? 0, a = o.a ?? 1, sq = 0, ojos = 'a', mira = o.mira ?? (o.dir || 0), fase = Math.floor(t * 1.6 + sem * .7) % 3, dx = 0, dz = 0, soloOjos = false;
  const parp = ((t + sem * 1.37) / (2.4 + repHashSK(sem, 9) * 2.2)) % 1 < .05;
  if (anim === 'anda') { const ph = (((e * (o.ritmo ?? 3.2) + sem * .31) % 1) + 1) % 1; y += Math.sin(ph * Math.PI) * (o.bote ?? 4.5) * k; sq = ph < .12 || ph > .92 ? 1 : ph < .5 ? -1 : 0; fase = Math.floor(Math.abs(e) * 6 + sem) % 3; }
  else if (anim === 'asoma' || anim === 'esconde') { const u = o.u ?? (anim === 'asoma' ? sm(clamp(e / (o.dur ?? .6))) : 1 - sm(clamp(e / (o.dur ?? .22))));
    if (u <= 0) return null; soloOjos = u < .5; a *= u < .5 ? clamp(u / .25) : clamp((u - .5) / .18 + .35); dz = -(o.sale ?? 16) * sm(clamp((u - .5) / .5)); if (anim === 'esconde' && u > .6) ojos = 's'; }
  else if (anim === 'susto') { if (e >= 0) { y += Math.sin(clamp(e / .36) * Math.PI) * (o.bote ?? 11) * k; if (e < 1.1) { ojos = 's'; dx = e > .36 ? Math.sin(e * 110) * .5 : 0; fase = Math.floor(e * 14) % 3; } sq = e < .1 ? -1 : e > .34 && e < .46 ? 1 : 0; } }
  else if (anim === 'huele') { const b = Math.sin(e * 15) > .3 ? 1 : 0; sq = 1; dx = (o.dir || 1) * (1.5 + b * 1.5); fase = b; }
  if (parp && ojos === 'a') ojos = 'c'; if (o.ojos) ojos = o.ojos; if (o.sq !== undefined) sq = o.sq;
  const R = { x: x + dx, y, z: z + dz, cabeza: [x + dx, y + (r * 2 + 1) * cm, z + dz] }; if (z + dz - CAM.z < 15 || a <= 0) return R;
  put_(o.zs ?? z + dz - .2, () => { const cell = Math.max(1, Math.round(cm * PS(z + dz) * U)), c = huePelLzSK(r, sem, { fase, sq, mira: Math.sign(mira), ojos: soloOjos ? 'x' : ojos, osc: o.osc }), [fx, fy] = pxFoot(x + dx, y, z + dz);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    if (o.sombra !== false && !soloOjos) { const sy = pxFoot(x + dx, o.suelo ?? (o.y ?? 0), z + dz)[1], sw = Math.round(r * 1.7) * cell; ctx.fillStyle = `rgba(${o.sombraCol || '10,12,30'},${(o.sombraA ?? .26) * a})`; ctx.fillRect(Math.round(fx - sw / 2), Math.round(sy - cell * .5), sw, cell); }
    ctx.globalAlpha = a; ctx.drawImage(c, Math.round(fx - c.width / 2 * cell), Math.round(fy - c.height * cell), c.width * cell, c.height * cell); ctx.restore(); T0(); });
  return R; }
const HUE_HUELE_T_SK = [1.3, 1.3, .7, 2.0, 1.0];
function huePelHueleSK(put_, t, t0, A, Hh, B, o = {}) { const T = HUE_HUELE_T_SK.map(v => v * (o.lento ?? 1)), R0 = o.radio ?? 30, e = t - t0, tot = T[0] + T[1] + T[2] + T[3] + T[4], oo = { tam: 2, sem: 3, ...o };
  const a0 = Math.atan2(A[1] - Hh[1], A[0] - Hh[0]), a1 = Math.atan2(B[1] - Hh[1], B[0] - Hh[0]); let da = a1 - a0; while (da <= 0) da += Math.PI * 2;
  const cerca = (o.lado || 'cerca') === 'cerca'; if ((Math.sin(a0 + da / 2) < 0) !== cerca) da -= Math.PI * 2;
  const en = (a, rr) => [Hh[0] + Math.cos(a) * rr, Hh[1] + Math.sin(a) * rr], P1 = en(a0, R0), P2 = en(a0 + da, R0 + 5), haciaH = Math.sign(Hh[0] - P1[0]) || 1, R = { fin: t0 + tot, lee: t0 + T[0] + T[1] };
  let p, fase, q;
  if (e < 0) { if (o.antes === false) return { ...R, fase: 'antes' }; p = A; fase = 'antes'; q = { anim: 'quieta', mira: haciaH }; }
  else if (e < T[0]) { const u = e / T[0]; p = [lerp(A[0], P1[0], u), lerp(A[1], P1[1], u)]; fase = 'va'; q = { anim: 'anda', t0, mira: haciaH }; }
  else if (e < T[0] + T[1]) { p = P1; fase = 'huele'; q = { anim: 'huele', t0: t0 + T[0], dir: haciaH, mira: haciaH }; }
  else if (e < T[0] + T[1] + T[2]) { p = [P1[0] - haciaH * 6, P1[1]]; fase = 'lee'; q = { anim: 'susto', t0: t0 + T[0] + T[1], bote: 6, mira: haciaH }; }
  else if (e < tot - T[4]) { const u = sm((e - T[0] - T[1] - T[2]) / T[3]), a = a0 + da * u; p = en(a, R0 + 5 * Math.min(1, u * 4)); fase = 'rodea'; q = { anim: 'anda', t0, ritmo: 6.5, bote: 1.6, mira: Math.sign(Hh[0] - p[0]) }; }
  else if (e < tot) { const u = (e - (tot - T[4])) / T[4]; p = [lerp(P2[0], B[0], u), lerp(P2[1], B[1], u)]; fase = 'sigue'; q = { anim: 'anda', t0, mira: Math.sign(B[0] - P2[0]) }; }
  else { if (o.despues === false) return { ...R, fase: 'fin' }; p = B; fase = 'fin'; q = { anim: 'quieta', mira: 0 }; }
  huePelusaSK(put_, t, p[0], p[1], { ...oo, ...q }); return { ...R, x: p[0], z: p[1], fase }; }
function huePelFamiliaSK(put_, t, x, y, z, o = {}) { const k = o.k ?? 1, s = o.sem ?? 0, cm = REP_CELL_SK * k;
  [[0, 0, 4, 0], [11, -1, 1, 1], [-10, -1, 1, 2], [5, -2, 0, 3]].forEach(([dx, dz, tam, q], j) => { const f = t * 2.2 + q * 2.1, bote = j && hsh(Math.floor(f / Math.PI), q + s) < .35 ? Math.abs(Math.sin(f)) * 3 : 0;
    huePelusaSK(put_, t + q * .9, x + dx * cm, z + dz, { ...o, y: (y || 0) + bote * k, suelo: y || 0, tam, sem: s + q * 5, k, anim: 'quieta', zs: (o.zs ?? z) - .2 - j * .02 }); }); }
function huePelEstampidaSK(put_, t, t0, o = {}) { const n = o.n ?? 300, x0 = o.x0 ?? -900, x1 = o.x1 ?? 900, z0 = o.z0 ?? 500, z1 = o.z1 ?? 900, dur = o.dur ?? 3.5, vel = o.vel ?? 300, sem = o.sem ?? 0, nb = o.bandas ?? 6, y = o.y ?? 0, k = o.k ?? 1;
  const sg = x1 >= x0 ? 1 : -1, largo = Math.abs(x1 - x0), e = t - t0, Pt = o.patas || [], fin = t0 + dur + largo / (vel * .7), cm = REP_CELL_SK * k; if (e < 0 || t > fin) return { fin, activo: false };
  for (let b = 0; b < nb; b++) { const zb = lerp(z0, z1, (b + .5) / nb); if (zb - CAM.z < 15) continue;
    put_(zb, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
      for (let i = b; i < n; i += nb) { const h1 = hsh(i, 3 + sem), v = vel * (.7 + .6 * hsh(i, 5 + sem)), s = v * (e - h1 * dur); if (s < 0 || s > largo) continue;
        let zi = lerp(z0, z1, (b + hsh(i, 7 + sem)) / nb) + Math.sin(s * .012 + i) * 6; const x = x0 + sg * s;
        for (const p of Pt) { const ax = Math.abs(x - p[0]), rr = p[2] ?? 18; if (ax < 60) { const dz = zi - p[1]; zi += (dz >= 0 ? 1 : -1) * Math.max(0, rr - Math.abs(dz)) * (1 - ax / 60); } }
        const h2 = hsh(i, 9 + sem), tam = h2 < .45 ? 0 : h2 < .8 ? 1 : h2 < .95 ? 2 : 3, ph = (s / (26 + tam * 8) + h1 * 7) % 1, cell = Math.max(1, Math.round(cm * PS(zi) * U));
        const c = huePelLzSK(HUE_PEL_R_SK[tam], i % 3, { fase: Math.floor(ph * 3) % 3, sq: ph < .14 ? 1 : ph < .5 ? -1 : 0, mira: sg, ojos: h2 > .62 && tam ? 's' : 'a' });
        const bt = Math.sin(ph * Math.PI) * (4 + tam * 2) * k, [fx, fy] = pxFoot(x, y + bt, zi), al = Math.min(1, s / 30, (largo - s) / 30);
        if (o.polvo !== false && i % 3 === 0) { ctx.globalAlpha = al * .3; ctx.fillStyle = '#cfc8ce'; const q = Math.floor(ph * 4); ctx.fillRect(Math.round(fx - sg * (5 + q * 2) * cell), Math.round(fy - (1 + q) * cell + bt * PS(zi) * U), cell, cell); }
        ctx.globalAlpha = al; ctx.drawImage(c, Math.round(fx - c.width / 2 * cell), Math.round(fy - c.height * cell), c.width * cell, c.height * cell); }
      ctx.restore(); T0(); }); }
  return { fin, activo: true }; }
function huePelCuadrillaSK(put_, t, x, z, alto, o = {}) {
  if (o.hasta) { const np = o.pilas ?? 3; for (let j = 0; j < np; j++) { const u = np === 1 ? .5 : j / (np - 1); huePelCuadrillaSK(put_, t, lerp(x, o.hasta[0], u), lerp(z, o.hasta[1], u), lerp(alto, o.hasta[2] ?? alto, u), { ...o, hasta: null, sem: (o.sem ?? 0) + j * 11 }); } return { cima: [x, alto, z] }; }
  const k = o.k ?? 1, sem = o.sem ?? 0, ancho = o.ancho ?? 70, y0 = o.y ?? 0, paso = 10.5 * k, filas = Math.max(1, Math.round((alto - 14 * k) / paso) + 1), rit = o.ritmo ?? 1.5, ph = (((t * rit + sem * .13) % 1) + 1) % 1, emp = ph < .4 ? Math.sin(ph / .4 * Math.PI) : 0, cm = REP_CELL_SK * k;
  if (z - CAM.z < 15) return { cima: [x, alto, z] };
  put_(o.zs ?? z - .2, () => { const cell = Math.max(1, Math.round(cm * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
    const una = (c, xx, yy) => { const [fx, fy] = pxFoot(xx, yy, z); ctx.drawImage(c, Math.round(fx - c.width / 2 * cell), Math.round(fy - c.height * cell), c.width * cell, c.height * cell); };
    /* las que llegan a botes por los lados */
    for (let j = 0; j < (o.vienen ?? 3); j++) { const lado = j % 2 ? 1 : -1, u = (((t * .32 + hsh(j, 61 + sem)) % 1) + 1) % 1, bp = (t * 3.4 + j * .37) % 1, xx = x + lado * (ancho / 2 + 110 * (1 - u));
      ctx.globalAlpha = (o.a ?? 1) * Math.min(1, u * 5, (1 - u) * 6); una(huePelLzSK(HUE_PEL_R_SK[1], j % 3, { fase: Math.floor(bp * 3), sq: bp < .14 ? 1 : bp < .5 ? -1 : 0, mira: -lado }), xx, y0 + Math.sin(bp * Math.PI) * 5 * k); }
    ctx.globalAlpha = o.a ?? 1;
    for (let f = 0; f < filas; f++) { const u = filas === 1 ? 1 : f / (filas - 1), wf = lerp(ancho, 14, Math.pow(u, .65)), nf = Math.max(1, Math.round(wf / (12 * k))), arriba = f === filas - 1;
      for (let j = 0; j < nf; j++) { const q = f * 31 + j + sem * 7, tam = arriba ? 2 : hsh(q, 3) < .55 ? 1 : 2, xx = x + (nf === 1 ? 0 : (j / (nf - 1) - .5) * wf) + (hsh(q, 5) - .5) * 5 + (f % 2 ? 2.5 : -2.5) + (emp > .3 && u > .6 ? Math.sin(t * 43 + q) * .7 : 0);
        const yy = y0 + (alto - 14 * k) * (filas === 1 ? 1 : u) + emp * 2.6 * u * k - (arriba ? 0 : (hsh(q, 8) - .5) * 3);
        una(huePelLzSK(HUE_PEL_R_SK[tam], q % 3, { fase: Math.floor(t * 4 + q) % 3, sq: emp > .25 ? (u > .5 ? -1 : 1) : 0, mira: hsh(q, 9) < .3 ? (hsh(q, 10) < .5 ? -1 : 1) : 0, ojos: emp > .45 ? 'c' : 'a' }), xx, yy); } }
    ctx.restore(); T0(); });
  return { cima: [x, alto + emp * 2.6 * k, z], empuje: emp }; }
function huePelAterrizaSK(put_, t, t0, x, y, z, o = {}) { const e = t - t0, T = o.cae ?? .6, k = o.k ?? 1; if (e < 0) return { posada: false, y };
  let yy = y, dx = 0, q = {};
  if (e < T) { const u = e / T; yy = y + (o.desde ?? 240) * (1 - u * u); dx = Math.sin(u * 9) * 3 * (1 - u); q = { sq: -1, ojos: 's' }; }
  else { const b = e - T; if (b < .1) q = { sq: 1, ojos: 'c' }; else if (b < .42) { yy = y + Math.sin((b - .1) / .32 * Math.PI) * 6 * k; q = { ojos: 's' }; } else if (b < .52) q = { sq: 1 }; else q = { mira: b > .9 ? [0, -1, 0, 1][Math.floor((b - .9) / 1.3) % 4] : 0 };
    if (b < .45) put_((o.zs ?? z - .2) - .01, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * k * PS(z) * U)), [fx, fy] = pxFoot(x, y, z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#d6d0d6'; ctx.globalAlpha = (1 - b / .45) * .7;
      for (let j = 0; j < 6; j++) { const s = j % 2 ? 1 : -1, d = (4 + j * 1.5 + b * 26) * cell; ctx.fillRect(Math.round(fx + s * d), Math.round(fy - (1 + (j % 3)) * cell - Math.sin(b / .45 * Math.PI) * 3 * cell), cell, cell); } ctx.restore(); T0(); }); }
  huePelusaSK(put_, t, x + dx, z, { tam: 2, sem: 5, sombra: false, ...o, y: yy, anim: 'quieta', ...q }); return { posada: e >= T, y: yy }; }

/* =====================================================================
   2 · LOS INSERTOS DE LOS HUECOS (a pantalla completa; lienzos de 320 × 180 a 4 px de pantalla de 720 por píxel, enteros)
   · hueManosSK(t, o) · EL PLANO DEL CAPÍTULO: la mano de éter de SKI (a la izquierda: su manga, su brazal de plata y, de la muñeca abajo, éter) y la mano
       del Hueco (a la derecha: la misma mano, la misma manga y el mismo brazal, todo de éter; escarcha, y la etiqueta de runas atada a la muñeca).
       Las dos manos salen de la MISMA función con la misma geometría: son la misma.
       o.u 0…1 (1): la de SKI llega desde la izquierda hasta ponerse al lado · o.entra 0…1 (1): la del Hueco entra por la derecha (0: fuera de cuadro)
       o.flex 0…1: SKI cierra los dedos, uno detrás de otro (la otra no se mueve) · o.brillo 0…1: un reflejo morado que baja por las dos A LA VEZ
       o.etiqueta: false (sin la de runas) · o.pan (px de 720 a lo ancho) · o.a · o.motas: false
   · hueNidoSK(t, o) · el agujero del pecho, de cerca, y dentro la familia de pelusas mirando a cámara: una grande, dos pequeñas y otra encima.
       o.asoman 0…1 (1): primero solo los ojos en lo negro, de dos en dos; luego ellas · o.mira −1 | 0 | 1 · o.a
   Se llaman después de pintar (o en vez de) la escena: pintan encima de todo, sin lista de profundidad.
   ===================================================================== */
const HUE_RAMPA_SK = [[6, 4, 12], [14, 9, 26], [24, 16, 42], [36, 26, 64], [52, 36, 98], [96, 62, 170], [184, 166, 255]];
const HUE_RAMPA_PLATA_SK = [[44, 46, 62], [78, 82, 100], [118, 122, 138], [150, 154, 170], [182, 186, 200], [214, 218, 228], [242, 246, 252]];
const HUE_RAMPA_TELA_SK = [[18, 18, 26], [26, 26, 36], [36, 36, 46], [46, 46, 58], [54, 54, 66], [78, 78, 94], [104, 104, 122]];
const HUE_RAMPA_FONDO_SK = [[7, 9, 20], [11, 15, 30], [16, 22, 42], [23, 31, 57], [32, 43, 75], [44, 59, 96], [62, 81, 122]];
const HUE_BAYER_SK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/* las cápsulas de la mano (origen: el centro de la muñeca; y hacia abajo). flex 0…1 cierra los dedos, del índice al meñique */
function hueManoGeoSK(flex = 0) { const C = [], cap = (ax, ay, ra, bx, by, rb, grupo, alto) => C.push({ ax, ay, ra, bx, by, rb, grupo, alto });
  cap(0, -84, 15, 0, -8, 11.5, 0, 0); cap(0, -4, 11.5, 0.5, 14, 15, 1, 1); cap(0.5, 14, 15, 0, 33, 16.2, 1, 1);
  const D = [[-11.8, 36, 31, 5.1, -4], [-3.7, 38, 36, 5.4, -1], [4.6, 37, 33, 5.0, 2.5], [12.3, 34, 26, 4.4, 6]];
  D.forEach(([x, y, L, r, ang], k) => { const f = sm(clamp(flex * 1.7 - k * .22)), a = (ang - f * 9) * Math.PI / 180, L1 = L * .56 * (1 - .22 * f), L2 = L * .44 * (1 - .5 * f), a2 = a - (.1 + f * .5);
    const mx = x + Math.sin(a) * L1, my = y + Math.cos(a) * L1; cap(x, y, r + .5, mx, my, r, 2 + k, 3 + f * 2); cap(mx, my, r, mx + Math.sin(a2) * L2, my + Math.cos(a2) * L2, r * .86, 2 + k, 3.4 + f * 4); });
  const ft = sm(clamp(flex * 1.4)); cap(-12, 9, 6.6, -21.5 + ft * 2, 24, 5.6, 6, 2.5); cap(-21.5 + ft * 2, 24, 5.6, -24 + ft * 6, 39 - ft * 2, 4.7, 6, 2.8);
  return C; }
/* un brazo entero (128 × 180; la muñeca en (56, 62)). tipo: 'ski' | 'hueco' */
function hueManoLzSK(tipo, flex = 0, etiqueta = true) { const key = 'mano' + tipo + flex + (etiqueta ? 1 : 0); let c = HUE_SK.lz.get(key); if (c) return c;
  const w = 128, h = 180, OX = 56, OY = 62, C = hueManoGeoSK(flex); c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, ton = new Uint8Array(w * h).fill(255);
  const Lx = -.5, Ly = -.62, Lz = .6, Ll = Math.hypot(Lx, Ly, Lz), Hx = Lx / Ll, Hy = Ly / Ll, Hz = Lz / Ll + 1, Hl = Math.hypot(Hx, Hy, Hz), G = new Int8Array(w * h).fill(-1);
  const N = new Float32Array(w * h * 3);
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const x = px + .5 - OX, y = py + .5 - OY; let mejor = -1e9, nx = 0, ny = 0, nz = 0, gr = -1;
    for (const q of C) { const vx = q.bx - q.ax, vy = q.by - q.ay, l2 = vx * vx + vy * vy, tt = clamp(((x - q.ax) * vx + (y - q.ay) * vy) / l2), cx = q.ax + vx * tt, cy = q.ay + vy * tt, r = q.ra + (q.rb - q.ra) * tt, ex = x - cx, ey = y - cy, dd = ex * ex + ey * ey; if (dd >= r * r) continue;
      const hz = Math.sqrt(r * r - dd), alt = hz + q.alto * 3; if (alt > mejor) { mejor = alt; nx = ex / r; ny = ey / r; nz = hz / r; gr = q.grupo; } }
    if (gr < 0) continue; const k = py * w + px; G[k] = gr; N[k * 3] = nx; N[k * 3 + 1] = ny; N[k * 3 + 2] = nz; }
  const pon = (k, col) => { d[k * 4] = col[0]; d[k * 4 + 1] = col[1]; d[k * 4 + 2] = col[2]; d[k * 4 + 3] = 255; };
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const k = py * w + px, gr = G[k]; if (gr < 0) continue; const x = px + .5 - OX, y = py + .5 - OY, nx = N[k * 3], ny = N[k * 3 + 1], nz = N[k * 3 + 2];
    const dif = Math.max(0, (nx * Lx + ny * Ly + nz * Lz) / Ll), esp = Math.pow(Math.max(0, (nx * Hx + ny * Hy + nz * Hz) / Hl), 30), by = (HUE_BAYER_SK[(py & 3) * 4 + (px & 3)] / 16 - .5), hz = repHashSK(px, py);
    const costura = (px > 0 && G[k - 1] !== gr && Math.min(G[k - 1], gr) >= 1) || (py > 0 && G[k - w] !== gr && Math.min(G[k - w], gr) >= 1), lit = -(nx * .64 + ny * .77);
    /* de qué es: tela (arriba), plata (el brazal) o éter. En el Hueco todo es éter, con el mismo relieve */
    const yb = y + 2.2 * Math.sin(x * .7) + (hz - .5) * 2.4, brz = gr <= 1, zona = !brz ? 2 : y < -50 ? 0 : yb < -10 ? 1 : 2, rombo = Math.min(Math.abs(((x * .95 + (y + 30)) % 13 + 13) % 13 - 6.5), Math.abs(((-x * .95 + (y + 30)) % 13 + 13) % 13 - 6.5)) < 1.05;
    const filo = brz && ((y > -50 && y < -46.5) || (y > -14.5 && y < -11)), ranura = brz && ((y >= -51.5 && y <= -50) || (y >= -11 && y <= -9.6));
    if (tipo === 'ski' && zona === 0) { let l = .2 + .55 * dif + .13 * Math.sin(y * .33 + x * .21) + by * .14; if (nz < .3 && lit > 0) l += .2; if (y > -53.5) l -= .16; if (y > -56 && y <= -53.5) l += .1; pon(k, HUE_RAMPA_TELA_SK[Math.max(0, Math.min(6, Math.floor(l * 7)))]); continue; }
    if (tipo === 'ski' && zona === 1 && y < -9.6) { let l = .3 + .5 * dif + .9 * esp + by * .16; if (rombo) l -= .24; if (filo) l += .16; if (ranura) l -= .3; if (nz < .28) l += lit > 0 ? .16 : -.12; pon(k, HUE_RAMPA_PLATA_SK[Math.max(0, Math.min(6, Math.floor(l * 7)))]); continue; }
    let l = .15 + .5 * dif + .95 * esp, idx = Math.floor(l * 6 + by * .9);
    if (brz && tipo === 'hueco') { if (y < -9.6 && y > -50 && rombo) idx -= 1; if (filo) idx += 1; if (ranura) idx -= 2; if (y < -50) idx += Math.sin(y * .33 + x * .16) > .5 ? 1 : 0; }
    if (nz < .34) idx = lit > .1 ? Math.max(idx, nz < .2 ? 5 : 4) : Math.max(idx, nz < .16 ? 3 : idx);
    if (costura) idx = Math.min(idx, 1) - 1;
    /* nudillos y uñas: un brillo corto */
    if (gr >= 2 && gr <= 5 && esp > .5 && hz < .7) idx = Math.max(idx, 5);
    idx = Math.max(0, Math.min(6, idx)); ton[k] = idx; pon(k, HUE_RAMPA_SK[idx]);
    /* la escarcha del Hueco: en lo que mira hacia arriba, y en los nudillos */
    if (tipo === 'hueco' && -ny > .5 && nz < .75 && hz < .34 + (gr >= 2 ? .12 : 0)) { pon(k, hz < .1 ? [230, 243, 255] : [128, 168, 226]); ton[k] = 255; } }
  g.putImageData(im, 0, 0);
  if (tipo === 'hueco' && etiqueta) { /* el cordel, dos vueltas a la muñeca, y la etiqueta que cuelga por fuera */
    const R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(OX + x, OY + y, ww, hh); };
    for (let x = -13; x <= 13; x++) { const yy = Math.round(-5 + Math.abs(x) * .06 + Math.sin(x * .5) * .6); if (G[(OY + yy) * w + OX + x] < 0) continue; R(x, yy, 1, 1, x % 3 ? '#c4b28c' : '#8a7858'); R(x, yy + 2, 1, 1, x % 3 === 1 ? '#8a7858' : '#b09c74'); }
    for (let j = 0; j < 9; j++) R(12 + Math.round(j * .9), -4 + j, 1, 1, j % 2 ? '#c4b28c' : '#8a7858');
    g.save(); g.translate(OX + 21, OY + 5); g.rotate(.09); g.fillStyle = '#a8946a'; g.fillRect(-9 + 1, 1, 19, 31); g.fillStyle = '#d8c698'; g.beginPath(); g.moveTo(-9, 5); g.lineTo(-4, 0); g.lineTo(5, 0); g.lineTo(9, 5); g.lineTo(9, 30); g.lineTo(-9, 30); g.closePath(); g.fill();
    g.fillStyle = '#e6d6aa'; g.fillRect(-8, 6, 2, 23); g.fillStyle = '#1c1426'; g.fillRect(-1, 3, 2, 2);
    hueRunasSK(g, 'sku', -6, 9, 4, 8, '#2a1c3a', 1, 1); hueRunasSK(g, 'ggi', -6, 19, 4, 8, '#2a1c3a', 1, 1); g.restore(); }
  c.ton = ton; HUE_SK.lz.set(key, c); return c; }
/* el fondo de los insertos: la nave fría, desenfocada (pintado una vez) */
function hueFondoInsSK() { let c = HUE_SK.lz.get('fondoIns'); if (c) return c; const w = 320, h = 180; c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  const B = []; for (let k = 0; k < 16; k++) B.push([hsh(k, 91) * w, hsh(k, 92) * h, 6 + hsh(k, 93) * 16, .04 + hsh(k, 94) * .07]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = (x - 70 - y * .55) / 60; let l = .3 - .14 * (y / h) + .3 * Math.exp(-s * s) + .12 * Math.exp(-Math.pow((x - 250 - y * .55) / 30, 2));
    for (const b of B) { const dd = Math.hypot(x - b[0], y - b[1]); if (dd < b[2]) l += b[3] * (dd > b[2] - 2 ? .5 : 1); }
    const izq = clamp((58 + 10 * Math.sin(y * .035) - x) / 26), der = clamp((x - 268 + 8 * Math.sin(y * .05 + 1)) / 22); l *= 1 - .72 * sm(izq); l *= 1 - .8 * sm(der);
    l *= 1 - .35 * Math.pow(Math.hypot((x - 160) / 200, (y - 90) / 120), 2);
    const idx = Math.max(0, Math.min(6, Math.floor(l * 7 + (HUE_BAYER_SK[(y & 3) * 4 + (x & 3)] / 16 - .5) * 1.1))), col = HUE_RAMPA_FONDO_SK[idx], k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); HUE_SK.lz.set('fondoIns', c); return c; }
function hueMotasInsSK(t, e, ox, oy, n, capa, a) { for (let k = 0; k < n; k++) { const v = .6 + hsh(k, 31 + capa) * 1.4, x = ((hsh(k, 33 + capa) * 320 + t * v * 2.2) % 330) - 5, y = ((hsh(k, 35 + capa) * 180 - t * v * 1.1 + Math.sin(t * .4 + k) * 6) % 190 + 190) % 190 - 5, tw = .35 + .65 * Math.pow(Math.sin(t * (.5 + hsh(k, 37)) + k * 2.1) * .5 + .5, 2), s = capa && hsh(k, 39) < .3 ? 2 : 1;
    ctx.globalAlpha = a * tw * (capa ? .55 : .35); ctx.fillStyle = capa ? '#c2d2f2' : '#8ea4cc'; ctx.fillRect(ox + Math.round(x) * e, oy + Math.round(y) * e, s * e, s * e); } }
function hueManosSK(t, o = {}) { const e = Math.max(1, Math.round(4 * H / 720)), ox = Math.round((W - 320 * e) / 2), oy = Math.round((H - 180 * e) / 2), a = o.a ?? 1; if (a <= 0) return;
  const u = o.u === undefined ? 1 : sm(clamp(o.u)), en = o.entra === undefined ? 1 : sm(clamp(o.entra)), flex = hueQSK(o.flex || 0, 10), pan = Math.round((o.pan || 0) / 4), XS = 116, XH = 204;
  const sx = XS - 56 + pan - Math.round((1 - u) * 150), sy = -Math.round((1 - u) * 10) + Math.round(Math.sin(t * 1.25) * 1.2 + .5), hx = XH - 56 + pan + Math.round((1 - en) * 150);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.fillStyle = '#070914'; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(hueFondoInsSK(), ox, oy, 320 * e, 180 * e); if (o.motas !== false) hueMotasInsSK(t, e, ox, oy, 14, 0, a); ctx.globalAlpha = a;
  const cH = hueManoLzSK('hueco', 0, o.etiqueta !== false), cS = hueManoLzSK('ski', flex, false);
  if (en > 0) ctx.drawImage(cH, ox + hx * e, oy, 128 * e, 180 * e);
  if (u > 0) ctx.drawImage(cS, ox + sx * e, oy + sy * e, 128 * e, 180 * e);
  /* el reflejo que baja por las dos a la vez */
  if (o.brillo > 0 && o.brillo < 1) { const yb = Math.round(lerp(-8, 172, o.brillo)); for (const [c, bx, by] of [[cH, hx, 0], [cS, sx, sy]]) for (let dy = -5; dy <= 5; dy++) { const yy = yb + dy - by; if (yy < 0 || yy >= 180) continue; const sube = 3 - Math.floor(Math.abs(dy) / 2);
      for (let xx = 0; xx < 128; xx++) { const tn = c.ton[yy * 128 + xx + Math.round(dy * .4)]; if (tn === undefined || tn > 6) continue; const n2 = Math.min(6, tn + sube); if (n2 <= tn) continue; const col = HUE_RAMPA_SK[n2]; ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`; ctx.fillRect(ox + (bx + xx + Math.round(dy * .4)) * e, oy + (by + yy) * e, e, e); } } }
  if (o.motas !== false) hueMotasInsSK(t, e, ox, oy, 7, 1, a);
  ctx.restore(); T0(); }
/* el pecho de cerca: el éter (con las correas en relieve), el boquete de borde roto y lo negro de dentro */
function hueNidoFondoSK() { let c = HUE_SK.lz.get('nidoFondo'); if (c) return c; const w = 320, h = 180, cx = 160, cy = 86; c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  const borde = a => 1 + .09 * Math.sin(a * 3 + 1) + .06 * Math.sin(a * 7 + .5) + .09 * (hsh(Math.floor((a + 3.2) * 2.9), 51) - .5) + .05 * (hsh(Math.floor((a + 3.2) * 7.3), 52) - .5);
  const G = []; for (let k = 0; k < 7; k++) { const a = hsh(k, 53) * 6.283, L = 16 + hsh(k, 54) * 30; G.push([a, L, hsh(k, 55) * 6]); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = x + .5 - cx, dy = y + .5 - cy, a = Math.atan2(dy / 64, dx / 96), rr = Math.hypot(dx / 96, dy / 64), E = borde(a), by = HUE_BAYER_SK[(y & 3) * 4 + (x & 3)] / 16 - .5, hz = repHashSK(x, y), lit = -(dx / 96 * .7 + dy / 64 * .7) / (rr || 1);
    let idx, col = null;
    if (rr < E - .11) { idx = Math.floor((.05 + .1 * clamp((dy + 20) / 80) * clamp(1 - rr)) * 6 + by * .5); }                         /* lo negro de dentro */
    else if (rr < E) { idx = lit < -.15 ? Math.floor(3.2 + (rr - E + .11) / .11 * 1.6 + by) : lit < .2 ? 1 : 0; }                          /* el canto de dentro (el grosor de la cáscara) */
    else if (rr < E + .035) { idx = lit > 0 ? (hz < .3 ? 6 : 5) : 4; if (lit > .3 && dy < 0 && hz < .5) col = hz < .16 ? [230, 243, 255] : [128, 168, 226]; }   /* el labio, con escarcha arriba */
    else { /* el pecho: éter, con las correas en X en relieve y el cinto abajo */
      let l = .2 + .16 * (1 - Math.pow((x - 150) / 190, 2)) - .05 * (y / h); const c1 = Math.abs(dx - dy * 1.25) / 1.6, c2 = Math.abs(dx + dy * 1.25) / 1.6, cr = Math.min(c1, c2);
      if (cr < 10) { l += .07; const s1 = (c1 < c2 ? dx - dy * 1.25 : -(dx + dy * 1.25)) / 1.6; if (s1 < -7) l += .2; else if (s1 > 7.5) l -= .12; }
      if (y > 166) { l += y < 169 ? .22 : .06; } if (y < 14 && (x < 70 || x > 250)) l -= .1;
      for (const q of G) { const da = Math.atan2(Math.sin(a - q[0]), Math.cos(a - q[0])), dist = (rr - E) * 80, zig = Math.sin(dist * .5 + q[2]) * .012 * Math.min(1, dist / 6); if (dist > 0 && dist < q[1] && Math.abs(da - zig) < .012 + .01 * (1 - dist / q[1])) l = -1; else if (dist > 0 && dist < q[1] && Math.abs(da - zig + .03) < .014) l += .16; }
      idx = Math.floor(l * 7 + by * .9); if (y < 60 && hz < .012) col = [128, 168, 226]; }
    col = col || HUE_RAMPA_SK[Math.max(0, Math.min(6, idx))]; const k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; }
  /* el lecho del nido: polvo amontonado en el fondo del hueco */
  for (let x = 60; x < 262; x++) { const top = 133 + Math.round(5 * Math.sin(x * .07) + 3 * Math.sin(x * .19)); for (let y = top; y < 160; y++) { const dx = x + .5 - cx, dy = y + .5 - cy, rr = Math.hypot(dx / 96, dy / 64), E = borde(Math.atan2(dy / 64, dx / 96)); if (rr > E - .11) continue;
      const hz = repHashSK(x * 3, y * 5), col = y === top ? [150, 144, 160] : hz < .25 ? [104, 100, 118] : hz < .7 ? [70, 66, 86] : [48, 44, 62], k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; } }
  g.putImageData(im, 0, 0); HUE_SK.lz.set('nidoFondo', c); return c; }
const HUE_NIDO_FAM_SK = [[150, 142, 27, 0], [203, 145, 10, 1], [101, 144, 11, 2], [158, 91, 8, 3]];   /* x, base, radio, semilla */
function hueNidoSK(t, o = {}) { const e = Math.max(1, Math.round(4 * H / 720)), ox = Math.round((W - 320 * e) / 2), oy = Math.round((H - 180 * e) / 2), a = o.a ?? 1, as = o.asoman === undefined ? 1 : clamp(o.asoman); if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.fillStyle = '#06040c'; ctx.fillRect(0, 0, W, H); ctx.drawImage(hueNidoFondoSK(), ox, oy, 320 * e, 180 * e);
  HUE_NIDO_FAM_SK.forEach(([x, yb, r, s], j) => { const u = clamp((as * 1.6 - j * .14) / .6); if (u <= 0) return; const solo = u < .5, parp = ((t + s * 1.9) / (2.6 + s * .7)) % 1 < .045, f = t * 2 + s * 2.3, bote = j && hsh(Math.floor(f / Math.PI), s) < .3 ? Math.round(Math.abs(Math.sin(f)) * 2) : 0;
    const c = huePelLzSK(r, s + 20, { fase: Math.floor(t * (j ? 1.6 : 1.1) + s) % 3, mira: Math.sign(o.mira || 0), ojos: solo ? 'x' : parp ? 'c' : 'a' });
    ctx.globalAlpha = a * (solo ? clamp(u / .25) : clamp((u - .5) / .25 + .3)); ctx.drawImage(c, ox + Math.round(x - c.width / 2) * e, oy + (yb - bote - c.height) * e, c.width * e, c.height * e); });
  ctx.restore(); T0(); }
/* =====================================================================
   4 · LA UTILERÍA (sprites de rejilla a 2,6 cm por píxel, sin dueño) · hueUtilSK(put_, t, que, x, y, z, o): con el pie abajo, en el centro, en (x, y = alto, z).
   que: 'mesa' (la plegable, con su mantel: 104 cm de ancho, el tablero a 73 de alto) · 'mesaPlegada' (el tablero con las patas recogidas y el mantel doblado encima) ·
        'tetera' (o.tapa: false sin ella) · 'tapa' · 'taza' (con su plato; o.llena) · 'romana' (de bolsillo; o.colgada: en alto, pesando) ·
        'caja' (la de runas: o.abre 0 | .5 | 1; o.etiqueta: false cuando Brusca se la ha comido; o.bota, o.cuchara, o.papel: false quita lo que asoma) ·
        'bota' · 'cuchara' · 'contrato' (el papel doblado, con su lacre; o.abierto) · 'blanca' (la etiqueta en blanco de una balda; o.rota: lo que queda
        cuando Brusca arranca media) · 'lote' (la etiqueta de frasco suelta; o.n 1…9) · 'runa' (la de runas colgada de su clavo: o.clavo: false sin él,
        o.vuelta: por detrás, con lo que SKI ha escrito). o.k agranda; o.dir, o.luz, o.borde, o.a, o.rot, o.zs como monstruoSK.
   · hueMesaSK(put_, t, x, z, o) → anclajes · la mesa PUESTA: mantel, tetera humeante, dos tazas y la romana. o.y, o.k, o.dir · o.plegada: true (solo el tablero
        plegado, en el suelo) · o.tapa: false · o.vapor 0…1 (1) · o.servida: true (la taza 1, llena) · o.tiembla 0…1 (la taza 2 tiembla en su plato) ·
        o.salto: t0 | [t0, t1…] (las dos tazas saltan y caen en su plato; la tapa repiquetea) · o.romana: false · o.tetera: false · o.tazas: 0 | 1 | 2
        Devuelve { tablero, tetera, pico, tapa, taza1, taza2, romana (cada uno [x, alto, z]), patas: [[x, z, radio] × 2] (para o.patas de la estampida), alto }.
   ===================================================================== */
const HUE_PAL_UTIL_SK = { ...REP4_PAL_UTIL_SK, a: [66, 42, 34], b: [42, 27, 25], c: [100, 64, 44], d: [208, 116, 44], e: [112, 74, 46], f: [72, 46, 34], g: [154, 108, 68],
  h: [206, 176, 96], i: [156, 126, 62], t: [216, 198, 152], T: [168, 148, 106], E: [24, 16, 42], u: [60, 42, 110], v: [150, 176, 158], w: [92, 122, 108], m: [240, 234, 210] };
function hueUtilDibSK(o = {}) { const que = o.que || 'taza';
  if (que === 'mesa') { const C = repCuadroSK(50, 36, 25, 33);
    C.capa(g => { /* las patas de tijera */ for (const s of [-1, 1]) { for (let k = 0; k <= 17; k++) { const x = s * (8 + k * .55), x2 = s * (17.5 - k * .55); repPonSK(g, x, -k, k % 5 === 4 ? '7' : '6'); repPonSK(g, x + s, -k, '7'); repPonSK(g, x2, -k, '5'); repPonSK(g, x2 + s, -k, '6'); } repPonSK(g, s * 12.5, -9, '9'); }
      for (let x = -17; x <= 17; x++) repPonSK(g, x, -14, Math.abs(x) % 6 === 5 ? '7' : '6'); });
    C.capa(g => { /* el tablero y el mantel: cae 9 px por delante, con su festón y un bordado rojo */
      for (let x = -20; x <= 20; x++) { repPonSK(g, x, -28, '|'); repPonSK(g, x, -27, Math.abs(x) === 20 ? '{' : '|'); const fest = [0, 1, 1, 0][((x + 40) % 4)];
        for (let y = -26; y <= -18 + fest; y++) { const pl = ((x + 40) % 7 === 3) ? '}' : ((x + 40) % 7 === 4) ? '|' : '{'; repPonSK(g, x, y, y === -26 ? '}' : y === -20 ? ')' : y === -22 && (x + 40) % 4 === 1 ? ')' : pl); } } });
    return C.out; }
  if (que === 'mesaPlegada') { const C = repCuadroSK(50, 14, 25, 11);
    C.capa(g => { for (let x = -20; x <= 20; x++) { repPonSK(g, x, -3, '5'); repPonSK(g, x, -2, x % 7 === 0 ? '7' : '6'); repPonSK(g, x, -1, '6'); repPonSK(g, x, 0, '7'); } for (let x = -16; x <= 16; x += 4) repPonSK(g, x, -1, '7'); repPonSK(g, -12, -2, '9'); repPonSK(g, 12, -2, '9'); });
    C.capa(g => { repFilasSK(g, -6, -8, ['.||||||||||.', '|{|{{|{{|{|}', '|{{{){{{){{}', '}}}}}}}}}}}}']); }); return C.out; }
  if (que === 'tetera') { const C = repCuadroSK(18, 16, 8, 13);
    C.capa(g => { repFilasSK(g, -6, -9, o.tapa === false ? ['............', '....@@@@....', '.::."""""..:', ':..:"""""":"', ':.:""+"""":.', '.::"""""""..', '..:*"*"*":..', '...:""""::..', '....::::....'] :
      ['.....".......', '....""":....', '.::."""""..:', ':..:"""""":"', ':.:""+"""":.', '.::"""""""..', '..:*"*"*":..', '...:""""::..', '....::::....']); }); return C.out; }
  if (que === 'tapa') { const C = repCuadroSK(10, 8, 5, 5); C.capa(g => { repFilasSK(g, -2, -2, ['..".', '."":', '""":']); }); return C.out; }
  if (que === 'taza') { const C = repCuadroSK(12, 10, 6, 7); C.capa(g => { repFilasSK(g, -3, -4, [o.llena ? '.";;;".' : '.""""".', '."*"*"::', '.""""":.', '..""":..', ':"""""":']); }); return C.out; }
  if (que === 'romana') { if (o.colgada) { const C = repCuadroSK(22, 24, 9, 21);
      C.capa(g => { repFilasSK(g, -1, -19, ['.9.', '9.9', '.9.', '.0.']); for (let x = -6; x <= 9; x++) { repPonSK(g, x, -15, x % 3 === 0 ? '8' : '9'); repPonSK(g, x, -14, '0'); } repFilasSK(g, 5, -13, ['.0.', '999', '909', '#0#']);
        for (let j = 0; j < 5; j++) repPonSK(g, -5, -13 + j, j % 2 ? '0' : '9'); repFilasSK(g, -7, -8, ['.9.9.', '9...9', '09990']); }); return C.out; }
    const C = repCuadroSK(16, 8, 7, 5); C.capa(g => { repFilasSK(g, -5, -3, ['9.........', '89989989.0', '.0000000990', '.......#00']); }); return C.out; }
  if (que === 'caja') { const C = repCuadroSK(40, 40, 20, 37), ab = o.abre || 0;
    if (ab >= 1) C.capa(g => { /* la tapa abierta, de pie detrás (se le ve el forro) */ for (let y = -32; y <= -19; y++) for (let x = -12; x <= 12; x++) repPonSK(g, x, y, y === -32 || Math.abs(x) === 12 ? 'c' : (x + 20) % 6 === 0 ? 'b' : 'a'); repPonSK(g, -12, -32, '='); repPonSK(g, 12, -32, '='); });
    if (ab > 0) C.capa(g => { /* lo que asoma: la caña de una bota, el mango de una cuchara y la esquina de un papel doblado */
      if (o.bota !== false) repFilasSK(g, -9, -24, ['.gee.', 'geeef', 'geeef', 'geeef', 'eeeff', 'eeeff']); if (o.cuchara !== false) { for (let k = 0; k < 6; k++) repPonSK(g, 1 + Math.round(k * .5), -19 - k, k > 3 ? '"' : ':'); repPonSK(g, 4, -25, '"'); repPonSK(g, 3, -25, ':'); }
      if (o.papel !== false) repFilasSK(g, 6, -22, ['tttt.', 'tTTtt', 't)ttT', 'ttttT']); });
    C.capa(g => { /* el cajón: tablas viejas, cantoneras de hierro y las runas, con su rescoldo */
      for (let y = -18; y <= 0; y++) for (let x = -13; x <= 13; x++) { let ch = (y + 18) % 6 === 5 ? 'b' : (x * 7 + y * 3 + 400) % 11 === 0 ? 'c' : 'a'; if (y === -18) ch = ab > 0 ? 'b' : 'c'; if (Math.abs(x) === 13) ch = 'b'; if (y === 0) ch = 'b'; repPonSK(g, x, y, ch); }
      for (const s of [-1, 1]) { repFilasSK(g, s < 0 ? -13 : 11, -18, ['===', '=?.', '=..'].map(r => s < 0 ? r : r.split('').reverse().join(''))); repFilasSK(g, s < 0 ? -13 : 11, -2, ['=..', '=?.', '==='].map(r => s < 0 ? r : r.split('').reverse().join(''))); }
      /* runas grabadas en la tabla de arriba */ const R = [['d.d', "'d'", 'd.d'], ['.d.', "d'.", '.d.'], ["d'd", 'd.d', 'd.d'], ['d..', "'d.", 'd.d']]; R.forEach((r, k) => repFilasSK(g, -10 + k * 5 + (k > 1 ? 1 : 0), -16, r));
      if (o.etiqueta !== false) repFilasSK(g, -5, -11, ['ttttttttttT', 't(t(t(t((tT', 't((t(t(t(tT', 'ttttttttttT', '.TTTTTTTTT.']);
      else { repPonSK(g, -4, -11, 't'); repPonSK(g, -3, -11, 'T'); repPonSK(g, 5, -8, 'T'); } });
    if (ab > 0 && ab < 1) C.capa(g => { /* la tapa, a medio abrir */ for (let k = 0; k <= 26; k++) { const x = -13 + k, y = -19 - Math.round((26 - k) * .42); repPonSK(g, x, y, 'c'); repPonSK(g, x, y + 1, 'a'); repPonSK(g, x, y + 2, 'b'); } });
    if (ab <= 0) C.capa(g => { for (let x = -14; x <= 14; x++) { repPonSK(g, x, -21, 'c'); repPonSK(g, x, -20, (x + 20) % 6 === 0 ? 'b' : 'a'); repPonSK(g, x, -19, 'b'); } repPonSK(g, -14, -20, '='); repPonSK(g, 14, -20, '='); repFilasSK(g, -1, -19, ['9', '0']); });
    return C.out; }
  if (que === 'bota') { const C = repCuadroSK(14, 14, 6, 11); C.capa(g => { repFilasSK(g, -3, -9, ['.gee..', 'geeef.', 'geeef.', '.eeef.', '.eeef.', '.geeef.', '.geeeef', 'geeeeef', 'eeeeefff', 'bbbbbbbb']); }); return C.out; }
  if (que === 'cuchara') { const C = repCuadroSK(14, 8, 6, 5); C.capa(g => { repFilasSK(g, -5, -2, ['.""........', '"::"::::::"', '.""........']); }); return C.out; }
  if (que === 'contrato') { const C = repCuadroSK(16, 18, 7, 15);
    C.capa(g => { if (o.abierto) repFilasSK(g, -5, -13, ['tttttttttt.', 't((((((ttT.', 'tttttttttT.', 't(((t(((tT.', 'tttttttttT.', 't((((t(ttT.', 'tttttttttT.', 't((t((((tT.', 'tttttttttT.', 'tttttt))tT.', 'ttttttt)%T.', '.TTTTTTTTT.']);
      else repFilasSK(g, -4, -6, ['tttttttt.', 'tTTTTTTtT', 'ttt))tttT', 'ttt)%tttT', 'ttttttttT', '.TTTTTTT.']); }); return C.out; }
  if (que === 'blanca') { const C = repCuadroSK(12, 10, 5, 7); C.capa(g => { repFilasSK(g, -4, -5, o.rota ? ['90000.....', '9||{......', '9|{.......', '9||{{.....', '0####.....'] : ['9000000009', '9||||||||0', '9||||||{{0', '9|||||{{{0', '0########0']); }); return C.out; }
  if (que === 'lote') { const C = repCuadroSK(10, 12, 4, 9), D = HUE_DIG_SK[o.n] || HUE_DIG_SK[1];
    C.capa(g => { for (let j = 0; j < 7; j++) for (let k = 0; k < 5; k++) repPonSK(g, -2 + k, -7 + j, j === 0 ? 'w' : j === 6 || k === 4 ? '{' : 'm'); D.forEach((r, j) => { for (let k = 0; k < 3; k++) if (r[k] === '$') repPonSK(g, -1 + k, -6 + j, '('); }); }, null, ','); return C.out; }
  /* la etiqueta de runas, colgada de su clavo */
  const C = repCuadroSK(12, 18, 5, 15);
  C.capa(g => { if (o.clavo !== false) repFilasSK(g, -1, -13, ['=?', '.?']); repFilasSK(g, -2, -11, ['.`.`.', '.`.`.', '..`..']);
    repFilasSK(g, -3, -8, o.vuelta ? ['.ttttt.', 'ttttttt', 'tEtEEtt', 'tEEtEtt', 'ttttttT', 'tEEEEtT', 'ttttttT', '.TTTTT.'] : ['.ttttt.', 'tt(t(tt', 'tt((ttt', 't(t((tt', 'tt(t(tT', 't((t(tT', 'ttttttT', '.TTTTT.']); }, null, ','); return C.out; }
const HUE_UTIL_PIE_SK = { mesa: [25, 33, 21], mesaPlegada: [25, 11, 20], tetera: [8, 13, 4], tapa: [5, 5, 2], taza: [6, 7, 3], romana: [7, 5, 4], romanaC: [9, 21, 0], caja: [20, 37, 12], bota: [6, 11, 4], cuchara: [6, 5, 4], contrato: [7, 15, 4], blanca: [5, 7, 0], lote: [4, 9, 0], runa: [5, 15, 0] };
function hueUtilIdSK(que, f = {}) { const v = que === 'romana' && f.colgada ? 'romanaC' : que, id = 'hueUtil_' + v;
  if (typeof ELENCO !== 'undefined' && !ELENCO[id]) { const P = HUE_UTIL_PIE_SK[v] || HUE_UTIL_PIE_SK.taza; ELENCO[id] = { nombre: 'Utilería del capítulo 5', rol: que, pal: HUE_PAL_UTIL_SK, cell: REP_CELL_SK, foot: P[0], suelo: P[1], sombraW: P[2], frame(o = {}) { return hueUtilDibSK({ ...o, que }); } }; } return id; }
function hueUtilSK(put_, t, que, x, y, z, o = {}) { const f = {}; for (const k of ['tapa', 'llena', 'colgada', 'etiqueta', 'bota', 'cuchara', 'papel', 'abierto', 'rota', 'n', 'clavo', 'vuelta']) if (o[k] !== undefined) f[k] = o[k];
  if (o.abre !== undefined) f.abre = o.abre >= .85 ? 1 : o.abre > .12 ? .5 : 0; const id = hueUtilIdSK(que, f), sw = ELENCO[id].sombraW;
  return repPintaSK(put_, id, f, x, z, { ...o, y, pos: false, sombra: o.sombra ?? (sw > 0 && (y || 0) < 5), sombraCol: o.sombraCol || '10,12,30' }, 8); }
function hueMesaSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, y = o.y ?? 0, dir = o.dir === -1 ? -1 : 1, cm = REP_CELL_SK * k, L = { ...o, k, dir, salto: undefined, tiembla: undefined };
  if (o.plegada) { hueUtilSK(put_, t, 'mesaPlegada', x, y, z, L); return { tablero: [x, y + 4 * cm, z], patas: [], alto: 4 * cm }; }
  const alto = 28 * cm, ya = y + alto, X = d => x + dir * d * k, R = { tablero: [x, ya, z], alto, patas: [[X(-33), z, 16], [X(33), z, 16]], tetera: [X(-13), ya, z - .3], taza1: [X(14), ya, z - .3], taza2: [X(36), ya, z - .3], romana: [X(-40), ya, z - .3] };
  R.pico = [X(1.5), ya + 20 * k, z - .3]; R.tapa = [X(-13.5), ya + 23 * k, z - .3];
  hueUtilSK(put_, t, 'mesa', x, y, z, L);
  const saltos = o.salto === undefined ? [] : [].concat(o.salto), brinco = q => { let b = 0; for (const s of saltos) { const e = t - s - q * .06; if (e > 0 && e < .42) b = Math.max(b, Math.sin(e / .42 * Math.PI) * (9 - q * 2) * k); else if (e >= .42 && e < .6) b = Math.max(b, Math.abs(Math.sin((e - .42) / .18 * Math.PI)) * 1.6 * k); } return b; };
  if (o.romana !== false) hueUtilSK(put_, t, 'romana', R.romana[0], ya, z, { ...L, zs: z - .5, sombra: false });
  if (o.tetera !== false) { const bt = brinco(2) * .35; hueUtilSK(put_, t, 'tetera', R.tetera[0], ya + bt, z, { ...L, tapa: o.tapa, zs: z - .5, sombra: false });
    const vap = o.vapor ?? 1; if (vap > 0 && z - CAM.z > 15) put_(z - .55, () => { const cell = Math.max(1, Math.round(cm * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const hilos = o.tapa === false ? [[R.pico[0], R.pico[1], 0], [R.tetera[0] - dir * 2 * k, ya + 20 * k, 1], [R.tetera[0] + dir * 3 * k, ya + 20 * k, 2]] : [[R.pico[0], R.pico[1], 0], [R.pico[0] + dir * 2 * k, R.pico[1], 1]];
      for (const [hx, hy, q] of hilos) for (let j = 0; j < 7; j++) { const u = (((t * .55 + j / 7 + q * .37) % 1) + 1) % 1, [fx, fy] = pxFoot(hx + Math.sin(u * 6 + q * 2 + j) * (1 + u * 5) * k, hy + bt + u * 34 * k, z); ctx.globalAlpha = vap * (o.a ?? 1) * Math.sin(u * Math.PI) * .6; ctx.fillStyle = u < .5 ? '#f4f6fc' : '#c4ccdc'; const s = u > .6 ? 2 : 1; ctx.fillRect(Math.round(fx), Math.round(fy), cell * s, cell * s); }
      ctx.restore(); T0(); }); }
  const nt = o.tazas ?? 2; for (let q = 0; q < nt; q++) { const P = q ? R.taza2 : R.taza1, ti = q === 1 ? (o.tiembla || 0) : 0, dxt = ti ? Math.round(Math.sin(t * 47) * ti) * .9 * k : 0, b = brinco(q);
    hueUtilSK(put_, t, 'taza', P[0] + dxt, ya + b + (ti && Math.sin(t * 31) > .6 ? .8 * ti * k : 0), z, { ...L, llena: q === 0 && o.servida ? true : undefined, zs: z - .5, sombra: false, rot: b > 2 ? Math.sin(t * 9 + q) * .12 : 0 }); }
  return R; }

/* =====================================================================
   5 · LOS PAPELES DE CERCA, para leerlos (letra FONT5 de 16_dialogo.js). hueInsertoSK(que, o) → un lienzo de píxel 1:1, en caché.
   que y medidas (px):
     'skuggi' 192 × 104 · la etiqueta de runas, a la luz: seis runas talladas (ᛋᚲᚢᚷᚷᛁ) y, debajo de cada una, su letra: s k u g g i.
         o.lee 0…1 (1): cuántas letras se han leído ya (0: solo las runas) · o.sem (0…8: cada etiqueta, su desgaste) · o.cordel: false
     'reverso' 192 × 104 · la misma por detrás, con lo que SKI escribe con el dedo, en negro de éter: SKI y, debajo, NO HAY PRISA.
         o.u 0…1: de 0 a .36 escribe SKI, se lo piensa hasta .5 y de .5 a 1 escribe NO HAY PRISA (o por separado: o.uSki, o.uPrisa 0…1)
     'lote' 150 × 72 · la etiqueta de frasco: LOTE 1 … LOTE 9 (o.n) · o.pegada: false (sin el brillo de cola)
     'contrato' 300 × 172 · la lengua de Pliego: «Porte de nueve bultos.» «Cuarenta sellos, ya cobrados.» y la firma de SKI (o.firma 0…1). No dice adónde.
     'libro' 300 × 176 · la página del libro de Pliego, a dos columnas: ENTRA: éter, un hombro. | SALE: (en blanco). o.u 0…1 (1): lo que lleva escrito del asiento
     'pedidos' 232 × 46 · el cartel de la ventanilla, con polvo: PEDIDOS · CERRADO
     'caja' 220 × 150 · la caja de runas por dentro, desde arriba: una bota, una cuchara y un papel doblado (o.bota, o.cuchara, o.papel: false)
     'blanca' 96 × 44 · una etiqueta de balda, en blanco · 'runas' 132 × 52 · la etiqueta de la caja, en runas viejas
   hueInsertoPintaSK(que, o): en pantalla, centrado en (o.x, o.y) en fracciones del cuadro (.5, .5), a o.esc px de pantalla de 720 por px de papel (3), con
     o.rot, o.a, o.sombra: false, o.que: { las opciones del papel }. A esc 4, 'skuggi' y 'reverso' llenan el cuadro (768 × 416): son planos enteros.
   hueInsertoMundoSK(put_, que, x, y, z, o): en el mundo, con el centro en (x, y = alto, z), a o.cm cm por px (.5), o.rot, o.a, o.ancho (−1…1: de canto), o.zs, o.que.
   ===================================================================== */
const HUE_INS_MED_SK = { skuggi: [192, 104], reverso: [192, 104], lote: [150, 72], contrato: [300, 172], libro: [300, 176], pedidos: [232, 46], caja: [220, 150], blanca: [96, 44], runas: [132, 52] };
/* las runas (futhark antiguo), a trazos en una caja de w × h: s ᛋ · k ᚲ · u ᚢ · g ᚷ · i ᛁ (y unas cuantas más para las cajas) */
const HUE_RUNAS_SK = { s: [[.85, 0, .15, .34], [.15, .34, .85, .66], [.85, .66, .15, 1]], k: [[.85, .12, .15, .5], [.15, .5, .85, .88]], u: [[.15, 1, .15, 0], [.15, 0, .85, .42], [.85, .42, .85, 1]], g: [[.08, 0, .92, 1], [.92, 0, .08, 1]], i: [[.5, 0, .5, 1]],
  a: [[.25, 0, .25, 1], [.25, 0, .8, .3], [.25, .3, .8, .6]], r: [[.2, 0, .2, 1], [.2, 0, .8, .25], [.8, .25, .2, .5], [.2, .5, .8, 1]], t: [[.5, 0, .5, 1], [.5, 0, .1, .35], [.5, 0, .9, .35]], n: [[.5, 0, .5, 1], [.2, .3, .8, .6]], f: [[.25, 0, .25, 1], [.25, .25, .85, 0], [.25, .55, .85, .3]], o: [[.5, 0, .1, .35], [.5, 0, .9, .35], [.1, .35, .9, 1], [.9, .35, .1, 1]], m: [[.15, 0, .15, 1], [.85, 0, .85, 1], [.15, 0, .85, .45], [.85, 0, .15, .45]] };
function hueRunasSK(g, texto, x, y, w, h, col, gr = 1, sep = 2) { g.fillStyle = col;
  for (let k = 0; k < texto.length; k++) { const R = HUE_RUNAS_SK[texto[k]]; if (!R) continue; const x0 = x + k * (w + sep);
    for (const [ax, ay, bx, by] of R) { const X0 = ax * (w - gr), Y0 = ay * (h - gr), X1 = bx * (w - gr), Y1 = by * (h - gr), n = Math.max(1, Math.ceil(Math.max(Math.abs(X1 - X0), Math.abs(Y1 - Y0)))); for (let s = 0; s <= n; s++) g.fillRect(Math.round(x0 + X0 + (X1 - X0) * s / n), Math.round(y + Y0 + (Y1 - Y0) * s / n), gr, gr); } } }
/* los píxeles de un texto en FONT5, en orden de escritura: [[x, y, n de letra], …] (x, y en px de letra) */
function hueLetraPxSK(s) { if (!HUE_SK.f5) HUE_SK.f5 = FONT5.c.getContext('2d').getImageData(0, 0, FONT5.c.width, FONT5.c.height); const D = HUE_SK.f5, P = [];
  for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const n = FONT5.idx[s[i]] ?? FONT5.idx['?']; for (let cx = 0; cx < 5; cx++) for (let cy = 0; cy < 11; cy++) if (D.data[(cy * D.width + n * 6 + cx) * 4 + 3] > 0) P.push([i * 6 + cx, cy, i]); } return P; }
/* escribe con el dedo (éter negro): cada píxel de letra, un pegote; lo recién escrito, todavía con su brillo morado. u 0…1 */
function hueDedoSK(g, s, x, y, p, u, sem = 0) { const P = hueLetraPxSK(s), N = Math.floor(P.length * repClampSK(u));
  for (let k = 0; k < N; k++) { const [px, py, i] = P[k], dy = Math.round((repHashSK(i, 3 + sem) - .5) * p * .5), X = x + px * p, Y = y + (py - 2) * p + dy, j = repHashSK(px + i * 9, py + sem), fresco = u < 1 && k > N - P.length * .05;
    g.fillStyle = fresco ? '#5e3ea6' : '#18102a'; if (p >= 4) g.fillRect(X - (j < .3 ? 1 : 0), Y - (j > .7 ? 1 : 0), p + (j < .3 || j > .85 ? 1 : 0), p + (j > .55 ? 1 : 0)); else g.fillRect(X - (j < .1 ? 1 : 0), Y, p + (j < .1 ? 1 : 0), p + (j > .9 ? 1 : 0));
    if (p >= 3 && j > .35 && j < .62) { g.fillStyle = fresco ? '#b6a6ff' : '#3c2a6e'; g.fillRect(X + 1, Y + 1, Math.max(1, p - 3), 1); } }
  return N < P.length && N > 0 ? [x + P[N - 1][0] * p, y + (P[N - 1][1] - 2) * p] : null; }
function hueInsertoSK(que, o = {}) { const key = que + JSON.stringify(o); let c = HUE_SK.ins.get(key); if (c) return c;
  const [w, h] = HUE_INS_MED_SK[que] || HUE_INS_MED_SK.lote; c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const PAP = '#f0ead2', PAPS = '#d4c8a6', PERG = '#d8c698', PERGL = '#e8d9b0', PERGS = '#a8946a', TIN = '#2a2440', FLO = '#8a84a0', REN = '#c2bcae', LACRE = '#b0282c', LACREO = '#701a26', ETER = '#18102a';
  const R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); }, tx = (s, x, y, p = 1, col = TIN) => pxText(g, s, x, y - 2 * p, p, col), an = (s, p = 1) => s.length * 6 * p - p;
  const cen = (s, y, p = 1, col = TIN, x0 = 0, x1 = w) => tx(s, Math.round((x0 + x1 - an(s, p)) / 2), y, p, col);
  /* una etiqueta de colgar: pergamino viejo con el pico y el ojal a un lado (ojo: 'izq' | 'der'), manchas según la semilla */
  const colgante = (ojo, sem, limpia) => { const pico = 20; for (let y = 2; y < h - 2; y++) { const m = Math.max(0, Math.round(pico * (1 - Math.min(y - 2, h - 3 - y) / ((h - 4) * .36)))), x0 = ojo === 'izq' ? m : 2, x1 = ojo === 'izq' ? w - 2 : w - m;
      R(x0, y, x1 - x0, 1, y >= h - 4 ? PERGS : PERG); R(x0, y, 1, 1, PERGS); R(x1 - 1, y, 1, 1, PERGS); if (y === 2) R(x0, y, x1 - x0, 1, PERGL); }
    for (let k = 0; k < (limpia ? 60 : 170); k++) { const x = 24 + Math.floor(hsh(k, 71 + sem) * (w - 50)), y = 5 + Math.floor(hsh(k, 72 + sem) * (h - 12)); R(x, y, 1 + Math.floor(hsh(k, 73) * 3), 1, hsh(k, 74 + sem) < .5 ? '#ccb98a' : PERGL); }
    if (!limpia) for (let k = 0; k < 4; k++) { const cx = 30 + hsh(k, 75 + sem) * (w - 60), cy = 10 + hsh(k, 76 + sem) * (h - 20), rr = 4 + hsh(k, 77 + sem) * 7; for (let a = 0; a < 6.283; a += .25) R(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr * .7), 1, 1, '#c2ae80'); }
    const ex = ojo === 'izq' ? 13 : w - 14, ey = h >> 1; for (let a = 0; a < 6.283; a += .15) { R(Math.round(ex + Math.cos(a) * 5), Math.round(ey + Math.sin(a) * 5), 1, 1, '#7a6a4a'); R(Math.round(ex + Math.cos(a) * 4), Math.round(ey + Math.sin(a) * 4), 1, 1, '#9a8860'); } g.clearRect(ex - 2, ey - 3, 5, 6); g.clearRect(ex - 3, ey - 2, 7, 4);
    if (o.cordel !== false) { const s = ojo === 'izq' ? -1 : 1; for (let k = 0; k < 16; k++) { const x = ex + s * k, y = ey - Math.round(k * .5 + Math.sin(k * .5) * 1.2); if (x < 0 || x >= w) break; R(x, y, 1, 2, k % 3 ? '#c4b28c' : '#8a7858'); R(x, y + 4 + Math.round(k * .3), 1, 1, k % 3 === 1 ? '#8a7858' : '#b09c74'); } } };
  if (que === 'skuggi') { const sem = o.sem || 0, T = 'skuggi', rw = 16, rh = 38, sp = 8, x0 = 34, y0 = 14, lee = o.lee === undefined ? 1 : repClampSK(o.lee); colgante('izq', sem, false);
    for (let k = 0; k < 6; k++) { const x = x0 + k * (rw + sp), dy = Math.round((hsh(k, 81 + sem) - .5) * 3); hueRunasSK(g, T[k], x + 1, y0 + dy + 1, rw, rh, PERGL, 3, 0); hueRunasSK(g, T[k], x, y0 + dy, rw, rh, '#241832', 3, 0); hueRunasSK(g, T[k], x, y0 + dy, rw, rh, '#3a2856', 1, 0);
      if (lee * 6 > k + .01) { const a = repClampSK(lee * 6 - k); g.globalAlpha = a; pxText(g, T[k], x + 3, y0 + rh + 8 - 4, 2, '#5a3aa0'); g.globalAlpha = 1; } }
    /* el desgaste: arañazos que se comen el borde de alguna runa */
    for (let k = 0; k < 26; k++) R(x0 + Math.floor(hsh(k, 83 + sem) * 140), y0 + Math.floor(hsh(k, 84 + sem) * rh), 1 + Math.floor(hsh(k, 85) * 2), 1, PERG); }
  else if (que === 'reverso') { const u = o.u, uS = o.uSki ?? (u === undefined ? 1 : repClampSK(u / .36)), uP = o.uPrisa ?? (u === undefined ? 1 : repClampSK((u - .5) / .5)); colgante('der', 5, true);
    if (uS > 0) hueDedoSK(g, 'SKI', 44, 12, 5, uS, 1); if (uP > 0) hueDedoSK(g, 'NO HAY PRISA', 14, 66, 2, uP, 2); }
  else if (que === 'lote') { g.clearRect(0, 0, w, h); R(2, 2, w - 4, h - 4, PAPS); R(2, 2, w - 5, h - 5, PAP); for (const [m, col] of [[5, '#5c7a6c'], [8, '#96b09e']]) { R(m, m, w - 2 * m, 1, col); R(m, h - m - 1, w - 2 * m, 1, col); R(m, m, 1, h - 2 * m, col); R(w - m - 1, m, 1, h - 2 * m, col); }
    for (let k = 0; k < 90; k++) R(10 + Math.floor(hsh(k, 91) * (w - 22)), 10 + Math.floor(hsh(k, 92) * (h - 22)), 2, 1, hsh(k, 93) < .5 ? '#e6dfc4' : '#faf6e4');
    cen('LOTE ' + (o.n ?? 1), 20, 3, TIN); R(30, 50, w - 60, 1, '#96b09e'); R(w / 2 - 2, 48, 5, 5, '#5c7a6c'); R(w / 2 - 1, 49, 3, 3, PAP);
    if (o.pegada !== false) { for (let x = 16; x < w - 20; x++) { const hh = Math.round(1.4 + Math.sin(x * .45) + Math.sin(x * .17 + 1)); if (hh > 0) R(x, h - 3, 1, hh, '#b0dcc4'); } R(w - 26, h - 2, 3, 4, '#b0dcc4'); R(w - 25, h + 1, 1, 1, '#eefef6'); R(12, 12, 6, 1, '#eefef6'); R(12, 13, 1, 4, '#eefef6'); } }
  else if (que === 'contrato') { g.clearRect(0, 0, w, h); /* la lengua: una tira de pergamino rosado que se enrolla abajo */
    for (let y = 0; y < h; y++) { const m = y > h - 16 ? Math.round((y - (h - 16)) * .6) : 0, onda = Math.round(Math.sin(y * .05) * 2); R(6 + m + onda, y, w - 12 - 2 * m, 1, y > h - 7 ? '#c8a69a' : y > h - 16 ? '#e2c4b4' : '#f2dcc8'); R(6 + m + onda, y, 2, 1, '#d4b0a0'); R(w - 8 - m + onda, y, 2, 1, '#c49c90'); }
    for (let k = 0; k < 200; k++) R(12 + Math.floor(hsh(k, 61) * (w - 26)), 4 + Math.floor(hsh(k, 62) * (h - 26)), 2, 1, hsh(k, 63) < .5 ? '#ead0bc' : '#f8e8d8');
    R(16, 10, w - 32, 1, TIN); R(16, 12, w - 32, 1, TIN); cen('Porte de nueve bultos.', 24, 2, TIN); R(40, 50, w - 80, 1, FLO);
    cen('Cuarenta sellos, ya cobrados.', 62, 1, TIN); R(60, 78, w - 120, 1, REN);
    tx('Firma:', 40, 118, 1, FLO); R(86, 126, 150, 1, TIN);
    /* la firma de SKI: un garabato con rúbrica, sin leer */
    const f = repClampSK(o.firma ?? 0), NF = 150; for (let k = 0; k < Math.floor(NF * f); k++) { const q = k / NF, x = 92 + q * 128, y = 114 + Math.sin(q * 30) * (7 - q * 3) * (q < .7 ? 1 : .4) + Math.sin(q * 7) * 3 - (q > .82 ? (q - .82) * 60 : 0) + (q > .92 ? (q - .92) * 180 : 0); R(Math.round(x), Math.round(y), 2, 2, '#1c2a6a'); }
    if (f >= 1) { for (let k = 0; k < 40; k++) R(98 + k * 3, 130 + Math.round(Math.sin(k * .4) * 1.5), 2, 1, '#1c2a6a'); }
    for (let a = 0; a < 6.283; a += .06) for (let rr = 0; rr < 11; rr++) { const x = Math.round(w - 44 + Math.cos(a) * rr * (1 + .12 * Math.sin(a * 5))), y = Math.round(138 + Math.sin(a) * rr * (1 + .12 * Math.cos(a * 4))); R(x, y, 1, 1, rr > 8 ? LACREO : rr < 3 && a > 3.4 && a < 5 ? '#e06a60' : LACRE); } R(w - 47, 135, 6, 1, LACREO); R(w - 45, 133, 1, 6, LACREO); }
  else if (que === 'libro') { /* la página: dos columnas, ENTRA y SALE */ R(0, 0, w, h, '#5a3a2c'); R(3, 3, w - 6, h - 6, PAPS); R(3, 3, w - 7, h - 7, PAP);
    for (let k = 0; k < 260; k++) R(6 + Math.floor(hsh(k, 41) * (w - 14)), 6 + Math.floor(hsh(k, 42) * (h - 14)), 2, 1, hsh(k, 43) < .5 ? '#e4dcc0' : '#fbf7e6'); for (let y = 3; y < h - 3; y++) R(3, y, 4, 1, y % 2 ? '#c9bd9c' : '#d8ccaa');
    const xm = 150; R(xm - 1, 10, 1, h - 20, TIN); R(xm + 1, 10, 1, h - 20, TIN); R(12, 34, w - 24, 1, TIN); R(12, 36, w - 24, 1, FLO);
    tx('ENTRA:', 18, 14, 2, TIN); tx('SALE:', xm + 12, 14, 2, TIN);
    for (let k = 0; k < 7; k++) { const y = 56 + k * 16; R(14, y, xm - 22, 1, REN); R(xm + 8, y, w - xm - 22, 1, REN); }
    /* los asientos de antes, que ya no se leen (solo en ENTRA) */ for (let k = 0; k < 3; k++) { const y = 46 + k * 16; for (let x = 18; x < 18 + 70 + hsh(k, 45) * 40; x += 2 + Math.floor(hsh(x, k + 46) * 4)) R(x, y + Math.round(Math.sin(x * .7 + k) * 1.5) + 3, 1 + Math.floor(hsh(x + 3, k) * 3), 1, '#b6b0c0'); }
    const U = o.u === undefined ? 1 : repClampSK(o.u), S1 = 'éter,', S2 = 'un hombro.', nT = S1.length + S2.length, n = Math.round(U * nT);
    tx(S1.slice(0, Math.min(S1.length, n)), 18, 90, 2, '#1c2a6a'); if (n > S1.length) tx(S2.slice(0, n - S1.length), 18, 106, 2, '#1c2a6a');
    R(w - 30, h - 16, 16, 1, FLO); tx('9', w - 24, h - 14, 1, FLO); }
  else if (que === 'pedidos') { g.clearRect(0, 0, w, h); R(0, 2, w, h - 2, '#141a1c'); R(0, 0, w, h - 3, '#2c383a'); R(2, 2, w - 4, h - 7, '#222c2e'); R(3, 3, w - 6, 1, '#3c4a4c');
    cen('PEDIDOS · CERRADO', 15, 2, '#e8dcb4'); for (const x of [6, w - 9]) { R(x, 7, 3, 3, '#8a8f9c'); R(x, 7, 1, 1, '#d0d4dc'); }
    /* el polvo: posado arriba y en cada letra, y una telaraña en la esquina */
    for (let x = 0; x < w; x++) { const hh = 1 + Math.floor(hsh(x, 31) * 2.4); R(x, 0, 1, hh, hsh(x, 32) < .5 ? '#b8b4b8' : '#9c989e'); }
    for (let k = 0; k < 420; k++) { const x = Math.floor(hsh(k, 33) * w), y = 3 + Math.floor(Math.pow(hsh(k, 34), 1.6) * (h - 8)); g.globalAlpha = .28; R(x, y, 1 + Math.floor(hsh(k, 35) * 2), 1, '#c8c4c8'); } g.globalAlpha = 1;
    for (let k = 0; k < 5; k++) { for (let s = 0; s < 22; s++) R(w - 1 - Math.round(s * Math.cos(k * .36)), 2 + Math.round(s * Math.sin(k * .36)), 1, 1, 'rgba(210,210,220,.5)'); } for (const rr of [8, 15, 21]) for (let a = 0; a < 1.5; a += .06) R(w - 1 - Math.round(Math.cos(a) * rr), 2 + Math.round(Math.sin(a) * rr * (1 - .08 * Math.sin(a * 8))), 1, 1, 'rgba(210,210,220,.45)'); }
  else if (que === 'caja') { /* por dentro, desde arriba: tablas, paja, y lo que guardó alguien */ R(0, 0, w, h, '#2a1b19'); R(8, 8, w - 16, h - 16, '#42291f'); R(12, 12, w - 24, h - 24, '#1e1412');
    for (let x = 0; x < w; x += 4) { R(x, 0, 1, 8, '#1e1412'); R(x, h - 8, 1, 8, '#1e1412'); } for (const [x, y] of [[2, 2], [w - 8, 2], [2, h - 8], [w - 8, h - 8]]) { R(x, y, 6, 6, '#54505e'); R(x + 1, y + 1, 2, 2, '#8a8698'); }
    for (let k = 0; k < 520; k++) { const x = 13 + hsh(k, 21) * (w - 30), y = 13 + hsh(k, 22) * (h - 28), a = hsh(k, 23) * 3.14, L = 4 + hsh(k, 24) * 9; g.fillStyle = ['#ceb060', '#9c7e3e', '#e2c878', '#7a6030'][k % 4]; for (let s = 0; s < L; s++) g.fillRect(Math.round(x + Math.cos(a) * s), Math.round(y + Math.sin(a) * s), 1, 1); }
    if (o.bota !== false) { /* la bota, tumbada: la caña a la izquierda, la puntera a la derecha */ const B = (x, y, ww, hh, col) => R(22 + x, 26 + y, ww, hh, col);
      for (let x = 0; x < 86; x++) { const y0 = x < 44 ? 6 + Math.round(Math.sin(x * .2) * 1.5) : x < 56 ? 6 + Math.round((x - 44) * 1.6) : 26 + Math.round(8 * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((x - 56) / 30, 2))))), y1 = x < 86 ? 46 : 40; for (let y = y0; y < y1; y++) B(x, y, 1, 1, y >= 42 ? '#2c1c18' : y - y0 < 2 ? '#a8744a' : (x * 3 + y * 5) % 17 === 0 ? '#5a3826' : y - y0 < 6 ? '#8a5a3a' : '#6e4630'); }
      for (let k = 0; k < 5; k++) { B(40 - k * 7, 10 + k % 2, 5, 1, '#d8c698'); B(42 - k * 7, 9 + k % 2, 1, 3, '#3a2620'); } B(2, 4, 3, 40, '#a8744a'); B(0, 8, 2, 32, '#4a2e22'); B(60, 34, 14, 2, '#a8744a'); }
    if (o.cuchara !== false) { g.save(); g.translate(150, 34); g.rotate(.5); g.fillStyle = '#7c8090'; g.fillRect(-1, 13, 5, 52); g.fillStyle = '#c4c8d6'; g.fillRect(0, 13, 2, 52); g.fillStyle = '#7c8090'; g.beginPath(); g.ellipse(1.5, 2, 10, 14, 0, 0, 6.283); g.fill(); g.fillStyle = '#c4c8d6'; g.beginPath(); g.ellipse(1.5, 2, 8, 12, 0, 0, 6.283); g.fill(); g.fillStyle = '#9498a8'; g.beginPath(); g.ellipse(3, 4, 5, 8, 0, 0, 6.283); g.fill(); g.fillStyle = '#f0f2f8'; g.fillRect(-3, -5, 2, 6); g.restore(); }
    if (o.papel !== false) { g.save(); g.translate(92, 112); g.rotate(-.12); g.fillStyle = '#8a7858'; g.fillRect(-37, -15, 78, 34); g.fillStyle = PERG; g.fillRect(-40, -18, 78, 34); g.fillStyle = PERGL; g.fillRect(-40, -18, 78, 2); g.fillStyle = PERGS; g.fillRect(-40, -2, 78, 1); g.fillRect(-14, -18, 1, 34); g.fillRect(12, -18, 1, 34);
      hueRunasSK(g, 'frmanr', -34, -13, 5, 8, '#3a2856', 1, 3); for (let k = 0; k < 3; k++) for (let x = -34; x < 20 + k * 4; x += 3 + (((x * 7 + k) % 4) + 4) % 4) g.fillRect(x, 3 + k * 4, 2, 1);
      g.fillStyle = LACRE; g.beginPath(); g.arc(26, 6, 7, 0, 6.283); g.fill(); g.fillStyle = LACREO; g.fillRect(23, 5, 7, 1); g.fillRect(26, 2, 1, 7); g.fillStyle = '#e06a60'; g.fillRect(22, 2, 2, 2); g.restore(); } }
  else if (que === 'blanca') { g.clearRect(0, 0, w, h); R(0, 0, w, h, '#8a6a2c'); R(0, 0, w - 1, h - 1, '#c89a48'); R(1, 1, w - 3, 1, '#ecd08a'); R(5, 5, w - 10, h - 10, PAPS); R(5, 5, w - 11, h - 11, PAP); for (let k = 0; k < 40; k++) R(7 + Math.floor(hsh(k, 11) * (w - 16)), 7 + Math.floor(hsh(k, 12) * (h - 16)), 2, 1, '#e6dfc4');
    for (const x of [2, w - 4]) R(x, (h >> 1) - 1, 2, 2, '#5a4218'); for (let x = 0; x < w; x++) if (hsh(x, 13) < .6) R(x, 0, 1, 1, '#b8b4b8'); }
  else { /* 'runas': la etiqueta de la caja, en la letra vieja */ g.clearRect(0, 0, w, h); R(2, 3, w - 3, h - 4, PERGS); R(1, 1, w - 3, h - 4, PERG); R(1, 1, w - 3, 1, PERGL); for (let k = 0; k < 70; k++) R(4 + Math.floor(hsh(k, 15) * (w - 10)), 4 + Math.floor(hsh(k, 16) * (h - 10)), 2, 1, hsh(k, 17) < .5 ? '#ccb98a' : PERGL);
    hueRunasSK(g, 'manrsfot', 10, 10, 10, 22, '#241832', 2, 4); hueRunasSK(g, 'tnia', 12, 38, 5, 8, '#5a4a6a', 1, 3); for (const [x, y] of [[4, 4], [w - 8, 4], [4, h - 9], [w - 8, h - 9]]) R(x, y, 2, 2, '#54505e'); }
  HUE_SK.ins.set(key, c); return c; }
function hueInsertoPintaSK(que, o = {}) { const c = hueInsertoSK(que, o.que || {}), e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)); if ((o.a ?? 1) <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot);
  if (o.sombra !== false) ctx.drawImage(hueSombraInsSK(c), -Math.round(c.width * e / 2) + 3 * e, -Math.round(c.height * e / 2) + 3 * e, c.width * e, c.height * e);
  ctx.drawImage(c, -Math.round(c.width * e / 2), -Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); if (typeof T0 === 'function') T0(); }
/* la sombra de un papel: su misma silueta (los colgantes no son rectángulos) */
function hueSombraInsSK(c) { if (c._hueSom) return c._hueSom; const s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgba(6,8,22,.4)'; g.fillRect(0, 0, c.width, c.height); return (c._hueSom = s); }
function hueInsertoMundoSK(put_, que, x, y, z, o = {}) { put_(o.zs ?? z, () => { if (z - CAM.z < 15) return; const c = hueInsertoSK(que, o.que || {}), e = Math.max(1, Math.round((o.cm ?? .5) * PS(z) * U)), p = toPx(PJ(x, -y, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (o.rot) ctx.rotate(o.rot); if (o.ancho !== undefined) ctx.scale(Math.max(.04, Math.abs(o.ancho)), 1);
  ctx.drawImage(c, -Math.round(c.width * e / 2), -Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); T0(); }); }
/* la carga (solo en el capítulo 5): los nueve, las manos, el pecho y las pelusas de la estampida, para que el primer plano no dé un tirón */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(['Enfriando a los Huecos…', () => { if (!hueCap5SK() || typeof elencoCanvas !== 'function') return;
  for (let i = 0; i < 9; i++) { hueLienzoSK(i); hueLienzoSK(i, { lote: true }); } hueFondoInsSK(); hueManoLzSK('hueco', 0, true); hueManoLzSK('ski', 0, false); hueNidoFondoSK();
  for (let tam = 0; tam < 4; tam++) for (let s = 0; s < 3; s++) for (let f = 0; f < 3; f++) for (const sq of [-1, 0, 1]) for (const mira of [-1, 1]) huePelLzSK(HUE_PEL_R_SK[tam], s, { fase: f, sq, mira, ojos: 'a' }); }]);
