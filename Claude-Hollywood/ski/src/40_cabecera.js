/* =====================================================================
   LAS DESVENTURAS DE SKI · LA CABECERA DE LA SERIE (el opening de ~17 s, la misma en todos los capítulos) · agente INTRO
   La música va en 31_cabecera_musica.js (sonCabeceraSK), con los mismos tiempos (cabTiemposSK).

   USO (en la escena de intro de cada capítulo):
     function sceneIntroSK(t) { cabeceraSK(t, SKINT.A, { numero: 2, capitulo: 'Primer contrato', marcas: {…}, destino: t => … }); }
     y en su 65_musica.js:  sonCabeceraSK(E, SKINT.A, { …las mismas opciones… })
   cabeceraSK(t, t0, o) → T (los tiempos, relativos a t0). Todo es función de t; nada guarda estado entre cuadros (las cachés son dibujos).
     o.numero      el número del capítulo (2)
     o.capitulo    su título ('Primer contrato'): va tallado en la losa, en mayúsculas, con la letra de la serie
     o.nota        (opcional) la letra pequeña bajo el título, en la losa (cap. 2: «* Letra pequeña: véase la cláusula 14.»)
     o.marcas      los tiempos relativos a t0 (de serie CAB_MARCAS_SK): golpe, mascara, frascos, logo, capitulo, funde, fin
                   (el compás sale de mascara → logo: cinco compases de 6/8; los cortes del almacén van a la media parte más cercana a «frascos»)
     o.frascos     los frascos del inventario que se leen al pasar (de serie CAB_FRASCOS_SK); {txt, sub, nuevo} o texto. El último es el más
                   nuevo (brilla en violeta). Cada capítulo puede añadir el suyo.
     o.reparto     los rótulos de presentación {grimr: [nombre, lema], ski: […], brusca: […]} (de serie CAB_REPARTO_SK)
     o.parches     los parches de éter de SKI en el túnel ('pecho,brazo')
     o.destino(t)  lo que hay detrás del iris del fundido (de serie, el túnel: tunelMundosSK(t, t0 + fin)); el capítulo 2 pasa
                   sceneAterrizajeSK, que en el último segundo dibuja su mismo túnel con SKI y Brusca: el corte casa cuadro a cuadro.
   PLANO A PLANO (los tiempos de serie; B = compás de 1,4 s, e8 = corchea de 0,233 s)
     0,0  EL GOLPE · negro. Tres tajos de luz (re… la-si: la cabeza del tema en metales) que dejan cicatrices ámbar que se enfrían.
     1,2  GRÍMR · la música se corta y suena la piedra. La máscara en la oscuridad; siete runas ámbar alrededor se encienden una a una
          (las campanas tocan la cabeza del tema EN MENOR). Rótulo «GRÍMR · Máscara. Lleva las cuentas.». En 4,0 se le encienden los
          ojos (fogonazo) y a los 0,35 s pone cara de «¿y tú qué miras?» (los ojos de sarcasmo).
     4,7  LOS CORTES, a corchea (la huida en re menor, pizzicato, tuba y metales con sordina, el reloj del almacén a doble tiempo):
          · el almacén: travelín por la estantería; los frascos «Pierna izq. (parcial)», «Costado der.» (3 corcheas)
          · SKI cayendo por el túnel de mundos, de cerca. Rótulo «SKI · Mercenario. Mediocre.» (3)
          · el almacén, más adentro: «Antebrazo izq.», «Hombro izq.» (el nuevo, con éter violeta) (2)
          · Brusca, de frente, masticando un contrato sobre un estallido de rayos. Rótulo «BRUSCA · Cabra. Come contratos.» (3)
          · EL SECRETO: al fondo del pasillo, a contraluz, un armazón de sastre con piezas negras colgadas (una pierna a medias, un
            costado, un hombro, un antebrazo que cuelga de un hilo) y sin cabeza. Solo se insinúa: niebla, contraluz y frascos
            desenfocados delante (3)
          · negro y los ojos de Grímr, que lo han visto todo (1); redoble.
     8,2  EL LOGO · «SKI» con letra propia (pixel, hueso con extrusión de éter; la I es una espada) cae con impacto: temblor, chispas.
          Encima, «LAS DESVENTURAS DE» se escribe letra a letra. Detrás, rayos oscuros y un anillo de runas que gira. El tema, épico.
     9,6  un tajo corta el logo en diagonal: la mitad de arriba resbala un pelo por el corte y el corte brilla en violeta.
     11,0 Brusca sube por debajo, se queda mirando la espada de la I y en 11,7 LE MUERDE LA PUNTA. La música se para en seco (parón):
          ¡ÑAC!, tres masticadas y un trombón con sordina que se cae. La I se queda mordida para siempre.
     12,4 EL CAPÍTULO · la música vuelve; el logo sube y una losa de piedra cae donde estaba Brusca (que se agacha justo a tiempo). En la
          losa, tallado: «2 · PRIMER CONTRATO», que se llena de luz ámbar de izquierda a derecha; las runas del borde se encienden; en
          14,0 aparece la letra pequeña. 15,2: el acorde final.
     16,0 EL FUNDIDO · todo se acerca (empuje) y un iris abre desde el centro lo que viene (o.destino): en 16,8 está abierto del todo.
   LA LETRA DE LA SERIE (CAB_LETRAS_SK): pixel de 5×7 (la I de 3), mayúsculas con tildes, eñe y diéresis, cifras y puntuación;
     cabTextoSK(txt, cx, cy, cell, estilo, o) la pinta centrada (estilos: 'ambar', 'hueso', 'tallado', 'luz'); o.k = cuánto se ve de
     izquierda a derecha, o.a, o.brillo (resplandor). El logo (CAB_LOGO_SK) es aparte: S y K de 9×11 y la I-espada de 7×11.
   Sin ctx.filter: los resplandores son degradados y sombras de lienzo; lo pintado se hornea una vez (cabPintaSK, en LOAD_SERIE_SK).
   ===================================================================== */
const CAB_MARCAS_SK = { golpe: 0, mascara: 1.2, frascos: 4.8, logo: 8.2, capitulo: 12.4, funde: 16.0, fin: 16.8 };
const CAB_FRASCOS_SK = ['Pierna izq. (parcial)', 'Costado der.', 'Antebrazo izq.', 'Hombro izq.'];
const CAB_REPARTO_SK = { grimr: ['GRÍMR', 'Máscara. Lleva las cuentas.'], ski: ['SKI', 'Mercenario. Mediocre.'], brusca: ['BRUSCA', 'Cabra. Come contratos.'] };
const CAB_X_SK = { zoom: 1 };   /* lo pintado una vez (y el empuje del fundido del cuadro en curso) */

/* ---------- LOS TIEMPOS (relativos a t0): los comparte la música ---------- */
function cabTiemposSK(o = {}) { const M = { ...CAB_MARCAS_SK, ...(o.marcas || {}) }, B = (M.logo - M.mascara) / 5, e8 = B / 6;
  const fr = M.mascara + Math.max(2, Math.round((M.frascos - M.mascara) / (B / 2))) * B / 2, k = (M.logo - fr) / 15, b0 = M.mascara / 6;
  return { ...M, B, e8, k, b0, frascos: fr,
    cortes: [['almA', 0], ['tunel', 3], ['almB', 6], ['brusca', 8], ['silueta', 11], ['ojos', 14]].map(([n, u]) => [n, fr + u * k]),
    tajos: [.02, 3 * b0, 5 * b0], runas: [0, 3, 5, 6, 8, 9, 11].map(u => M.mascara + u * e8), enciende: M.mascara + 2 * B, sarcasmo: M.mascara + 2 * B + .35,
    tajo: M.logo + B, sube: M.logo + 2 * B, muerde: M.logo + 2 * B + 3 * e8, final: M.capitulo + 2 * B }; }

/* ---------- utilidades de pantalla ---------- */
/* dibujar en píxeles de pantalla (con el empuje del fundido, si lo hay) */
function cabPxSK(f) { const Z = CAB_X_SK.zoom; ctx.save(); ctx.setTransform(Z, 0, 0, Z, W / 2 * (1 - Z), H / 2 * (1 - Z)); ctx.imageSmoothingEnabled = false; try { f(); } finally { ctx.restore(); T0(); } }
const cabSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
/* el temblor (px): golpes = [[t, fuerza]…] */
function cabTiembleSK(a, golpes) { let x = 0, y = 0; for (const [h, v] of golpes) { const u = a - h; if (u < 0 || u > .5) continue; const e = v * Math.exp(-u / .09) * H * .018; x += e * Math.sin(u * 83 + h * 7); y += e * Math.cos(u * 71 + h * 3); } return [x, y]; }
/* resplandor aditivo en pantalla */
function cabBrilloSK(x, y, r, col, a) { if (a <= .005 || r < 1) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${Math.min(1, a)})`); g.addColorStop(.35, `rgba(${col},${Math.min(1, a) * .4})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
/* chispas en píxeles que saltan de (x, y) a partir de u = 0 (función del tiempo; semilla sd) */
function cabChispasSK(u, x, y, n, sd, col, o = {}) { if (u < 0 || u > (o.vida ?? .9)) return; const px = Math.max(2, Math.round(H / 360 * (o.k ?? 1)));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const an = (o.an ?? 0) + (hsh(i, sd) - .5) * (o.abre ?? TAU), v = H * (.25 + .9 * hsh(i, sd + 1)) * (o.vel ?? 1), vida = (o.vida ?? .9) * (.4 + .6 * hsh(i, sd + 2));
    if (u > vida) continue; const q = u / vida, xx = x + Math.cos(an) * v * u, yy = y + Math.sin(an) * v * u + H * .9 * u * u * (o.g ?? 1);
    ctx.fillStyle = `rgba(${col},${1 - q})`; ctx.fillRect(Math.round(xx), Math.round(yy), px, px); } ctx.restore(); }
/* rayos (estallido) pixelados: se pintan en un lienzo pequeño y se amplían sin suavizado */
function cabRayosSK(t, c1, c2, n, rot, px = 6, cx = .5, cy = .5) { const w = Math.ceil(W / px), h = Math.ceil(H / px); let B = CAB_X_SK.buf; if (!B || B.width !== w || B.height !== h) B = CAB_X_SK.buf = mk(w, h);
  const g = B.getContext('2d'), R = Math.hypot(w, h); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = c2; g.fillRect(0, 0, w, h); g.fillStyle = c1; g.beginPath();
  for (let i = 0; i < n; i++) { const a0 = rot + i * TAU / n, a1 = a0 + TAU / n / 2; g.moveTo(w * cx, h * cy); g.lineTo(w * cx + Math.cos(a0) * R, h * cy + Math.sin(a0) * R); g.lineTo(w * cx + Math.cos(a1) * R, h * cy + Math.sin(a1) * R); g.closePath(); } g.fill();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(B, 0, 0, w * px, h * px); ctx.restore(); T0(); }

/* =====================================================================
   LA LETRA DE LA SERIE: pixel de 5×7, tallada (las tildes van en dos filas de encima, con una de aire)
   ===================================================================== */
const CAB_LETRAS_SK = {
  A: '.###./#...#/#...#/#####/#...#/#...#/#...#', B: '####./#...#/#...#/####./#...#/#...#/####.', C: '.####/#..../#..../#..../#..../#..../.####', D: '####./#...#/#...#/#...#/#...#/#...#/####.',
  E: '#####/#..../#..../####./#..../#..../#####', F: '#####/#..../#..../####./#..../#..../#....', G: '.####/#..../#..../#.###/#...#/#...#/.###.', H: '#...#/#...#/#...#/#####/#...#/#...#/#...#',
  I: '###/.#./.#./.#./.#./.#./###', J: '..###/...#./...#./...#./...#./#..#./.##..', K: '#...#/#..#./#.#../##.../#.#../#..#./#...#', L: '#..../#..../#..../#..../#..../#..../#####',
  M: '#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#', N: '#...#/##..#/#.#.#/#.#.#/#..##/#...#/#...#', O: '.###./#...#/#...#/#...#/#...#/#...#/.###.', P: '####./#...#/#...#/####./#..../#..../#....',
  Q: '.###./#...#/#...#/#...#/#.#.#/#..#./.##.#', R: '####./#...#/#...#/####./#.#../#..#./#...#', S: '.####/#..../#..../.###./....#/....#/####.', T: '#####/..#../..#../..#../..#../..#../..#..',
  U: '#...#/#...#/#...#/#...#/#...#/#...#/.###.', V: '#...#/#...#/#...#/#...#/.#.#./.#.#./..#..', W: '#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#', X: '#...#/#...#/.#.#./..#../.#.#./#...#/#...#',
  Y: '#...#/#...#/.#.#./..#../..#../..#../..#..', Z: '#####/....#/...#./..#../.#.../#..../#####',
  0: '.###./#...#/#..##/#.#.#/##..#/#...#/.###.', 1: '..#../.##../..#../..#../..#../..#../.###.', 2: '.###./#...#/....#/...#./..#../.#.../#####', 3: '####./....#/....#/.###./....#/....#/####.',
  4: '...#./..##./.#.#./#..#./#####/...#./...#.', 5: '#####/#..../####./....#/....#/#...#/.###.', 6: '.###./#..../#..../####./#...#/#...#/.###.', 7: '#####/....#/...#./..#../..#../..#../..#..',
  8: '.###./#...#/#...#/.###./#...#/#...#/.###.', 9: '.###./#...#/#...#/.####/....#/....#/.###.',
  ' ': '.../.../.../.../.../.../...', '·': '../../##/##/../../..', '.': '../../../../../##/##', ',': '../../../../../##/.#', ':': '../##/##/../##/##/..', ';': '../##/##/../##/.#/#.',
  '-': '..../..../..../####/..../..../....', '!': '##/##/##/##/##/../##', '¡': '##/../##/##/##/##/##', '?': '.###./#...#/....#/..##./..#../...../..#..', '¿': '..#../...../..#../.##../#..../#...#/.###.',
  "'": '#/#/./././././.', '"': '#.#/#.#/.../.../.../.../...', '(': '.#/#./#./#./#./#./.#', ')': '#./.#/.#/.#/.#/.#/#.', '*': '...../#.#.#/.###./#####/.###./#.#.#/.....',
  '%': '##..#/##.#./...#./..#../.#.../.#.##/#..##', '/': '....#/...#./...#./..#../.#.../.#.../#....', 'º': '###/#.#/###/.../###/.../...', 'ª': '###/..#/###/#.#/###/.../...' };
const CAB_TILDES_SK = { 'Á': ['A', 'agu'], 'É': ['E', 'agu'], 'Í': ['I', 'agu'], 'Ó': ['O', 'agu'], 'Ú': ['U', 'agu'], 'Ñ': ['N', 'til'], 'Ü': ['U', 'die'] };
/* un glifo: 10 filas (2 de tilde, 1 de aire, 7 de letra) */
function cabGlifoSK(ch) { const [base, ac] = CAB_TILDES_SK[ch] || [ch, null], s = CAB_LETRAS_SK[base] ?? CAB_LETRAS_SK['?'], rows = s.split('/'), w = rows[0].length;
  const g = [0, 1, 2].map(() => Array(w).fill(0)); for (const r of rows) g.push(r.split('').map(c => c === '#' ? 1 : 0));
  const c = Math.floor(w / 2); if (ac === 'agu') { g[0][Math.min(w - 1, c + 1)] = 1; g[1][c] = 1; } else if (ac === 'til') { '.##.#'.split('').forEach((q, i) => { if (q === '#' && i < w) g[0][i] = 1; }); '#.##.'.split('').forEach((q, i) => { if (q === '#' && i < w) g[1][i] = 1; }); }
  else if (ac === 'die') { g[1][Math.max(0, c - 1)] = 1; g[1][Math.min(w - 1, c + 1)] = 1; } return g; }
/* la rejilla de un texto (en mayúsculas, un píxel entre letras) */
function cabRejillaSK(txt) { const k = 'r:' + txt; if (CAB_X_SK[k]) return CAB_X_SK[k]; const G = Array.from({ length: 10 }, () => []);
  [...txt.toLocaleUpperCase('es')].forEach((ch, n) => { const g = cabGlifoSK(ch); if (n) G.forEach(r => r.push(0)); g.forEach((r, j) => G[j].push(...r)); });
  return (CAB_X_SK[k] = G); }
/* un lienzo de píxeles desde una rejilla de códigos (0 = vacío): o.sombras [[dx, dy, col]…] (la extrusión), o.borde (col: contorno en las
   ocho direcciones alrededor de la cara y la extrusión), o.m (margen); pal(código, i, j, lados) → color */
function cabLienzoSK(G, pal, o = {}) { const h = G.length, w = G[0].length, m = o.m ?? 3, W2 = w + 2 * m, H2 = h + 2 * m, px = new Array(W2 * H2).fill(null);
  const lleno = (i, j) => j >= 0 && j < h && i >= 0 && i < w && !!G[j][i], set = (x, y, c) => { if (x >= 0 && y >= 0 && x < W2 && y < H2) px[y * W2 + x] = c; };
  for (const [dx, dy, col] of o.sombras || []) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (lleno(i, j)) set(i + m + dx, j + m + dy, col);
  if (o.borde) { const oc = (x, y) => (x >= 0 && y >= 0 && x < W2 && y < H2 && px[y * W2 + x] !== null) || lleno(x - m, y - m), add = [];
    for (let y = 0; y < H2; y++) for (let x = 0; x < W2; x++) if (!oc(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => oc(x + a, y + b))) add.push([x, y]);
    for (const [x, y] of add) set(x, y, o.borde); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (lleno(i, j)) set(i + m, j + m, pal(G[j][i], i, j, { arriba: !lleno(i, j - 1), abajo: !lleno(i, j + 1), izq: !lleno(i - 1, j), der: !lleno(i + 1, j) }));
  const c = decPixSK(W2, H2, (x, y) => px[y * W2 + x]); c.m = m; return c; }
/* los estilos de la letra */
const CAB_ESTILOS_SK = {
  ambar: { pal: (c, i, j, L) => L.arriba ? [255, 240, 196] : mixc([255, 210, 120], [214, 118, 34], clamp((j - 3) / 6)), o: { m: 2, borde: [18, 10, 14], sombras: [[1, 1, [80, 34, 14]]] } },
  hueso: { pal: (c, i, j, L) => L.arriba ? [255, 254, 246] : L.der ? [170, 168, 176] : mixc([244, 240, 232], [196, 194, 200], clamp((j - 3) / 6)), o: { m: 2, borde: [12, 8, 16], sombras: [[1, 1, [44, 30, 82]]] } },
  tallado: { pal: (c, i, j, L) => (L.arriba || L.izq) ? [6, 6, 10] : (L.abajo || L.der) ? [92, 100, 122] : [16, 16, 24], o: { m: 1 } },
  luz: { pal: (c, i, j, L) => L.arriba ? [255, 244, 210] : [255, 182, 78], o: { m: 1 } } };
function cabTextoLienzoSK(txt, estilo) { const k = 't:' + estilo + ':' + txt; if (CAB_X_SK[k]) return CAB_X_SK[k]; const E = CAB_ESTILOS_SK[estilo] || CAB_ESTILOS_SK.ambar;
  return (CAB_X_SK[k] = cabLienzoSK(cabRejillaSK(txt), E.pal, E.o)); }
/* pinta un texto centrado en (cx, cy) con celdas de cell px. o.k: cuánto se ve de izquierda a derecha · o.a · o.brillo [col, blur] · o.izq: x es el borde izquierdo */
function cabTextoSK(txt, cx, cy, cell, estilo = 'ambar', o = {}) { const c = cabTextoLienzoSK(txt, estilo), w = c.width * cell, h = c.height * cell, k = o.k ?? 1; if (k <= 0 || (o.a ?? 1) <= 0) return { w, h };
  cabPxSK(() => { const x0 = Math.round(o.izq ? cx : cx - w / 2), y0 = Math.round(cy - h / 2); ctx.globalAlpha = o.a ?? 1;
    if (k < 1) { ctx.beginPath(); ctx.rect(x0, y0 - h, w * k, h * 3); ctx.clip(); }
    if (o.brillo) { ctx.shadowColor = o.brillo[0]; ctx.shadowBlur = o.brillo[1]; } ctx.drawImage(c, x0, y0, w, h); }); return { w, h }; }
/* el ancho en celdas de un texto */
const cabAnchoSK = (txt, estilo = 'ambar') => cabTextoLienzoSK(txt, estilo).width;

/* =====================================================================
   EL LOGO: «SKI» (S y K de hueso, la I es una espada: pomo y guarda de latón, hoja de acero). Cortado en diagonal (arriba / abajo)
   y, abajo, mordido (la punta de la espada: Brusca)
   ===================================================================== */
const CAB_LOGO_SK = {
  S: ['..bbbbbbb', '.bbbbbbbb', 'bbb....bb', 'bbb......', 'bbbb.....', '.bbbbbbb.', '.....bbbb', '......bbb', 'bb....bbb', 'bbbbbbbb.', 'bbbbbbb..'],
  K: ['bbb...bbb', 'bbb..bbb.', 'bbb.bbb..', 'bbbbbb...', 'bbbbb....', 'bbbb.....', 'bbbbb....', 'bbbbbb...', 'bbb.bbb..', 'bbb..bbb.', 'bbb...bbb'],
  I: ['..ggg..', '..ggg..', 'ggggggg', '.ggggg.', '..sss..', '..sss..', '..sss..', '..sss..', '..sss..', '..sss..', '...s...'],
  /* el corte: y = c0 + p·x (en celdas); el mordisco: centro y radio */
  corte: [7.5, -.2], mordisco: [26.2, 10.4, 1.9] };
function cabLogoRejillaSK() { const L = CAB_LOGO_SK, h = 11, G = Array.from({ length: h }, () => []);
  ['S', 'K', 'I'].forEach((n, q) => { L[n].forEach((r, j) => { if (q) G[j].push(0, 0); G[j].push(...r.split('').map(c => c === '.' ? 0 : c)); }); }); return G; }
function cabLogoPalSK(c, i, j, L) {
  if (c === 'g') return L.arriba ? [255, 226, 150] : L.der || L.abajo ? [136, 98, 50] : [206, 158, 80];
  if (c === 's') { const col = (i - 22) === 3 ? [214, 222, 240] : L.izq ? [176, 184, 206] : L.der ? [70, 74, 92] : [124, 130, 152]; return L.abajo && j > 9 ? [230, 236, 250] : col; }
  return L.arriba ? [255, 254, 246] : L.izq ? [252, 248, 238] : L.der || L.abajo ? [158, 156, 168] : mixc([244, 241, 232], [190, 188, 196], clamp(j / 10)); }
function cabLogoPintaSK() { if (CAB_X_SK.logo) return CAB_X_SK.logo; const G = cabLogoRejillaSK(), [c0, p] = CAB_LOGO_SK.corte, [mx, my, mr] = CAB_LOGO_SK.mordisco;
  const arriba = (i, j) => j + .5 < c0 + p * (i + .5), parte = f => G.map((r, j) => r.map((c, i) => c && f(i, j) ? c : 0));
  const mordido = (i, j) => Math.hypot(i + .5 - mx, (j + .5 - my) * 1.15) < mr + .5 * (hsh(i, j * 3 + 1) - .5);
  const o = { m: 3, borde: [10, 6, 14], sombras: [[2, 2, [18, 12, 30]], [1, 1, [64, 40, 118]]] }, mk_ = g => cabLienzoSK(g, cabLogoPalSK, o);
  /* las dos mitades se recortan en vivo del logo entero (ent, o entM: mordido) por la línea del corte: así no cambia el dibujo, solo resbala */
  return (CAB_X_SK.logo = { G, w: G[0].length, h: G.length, ent: mk_(G), entM: mk_(parte((i, j) => arriba(i, j) || !mordido(i, j))),
    trozo: mk_(G.map((r, j) => r.map((c, i) => c && !arriba(i, j) && mordido(i, j) ? c : 0))) }); }

/* =====================================================================
   LAS RUNAS (5×7, de la familia de las de Hvítmark) y LA MÁSCARA
   ===================================================================== */
const CAB_RUNAS_SK = ['#..#./#.#../##..#/#..#./#.#../##.../#....', '##.../#.#../#..#./#...#/#...#/#...#/#...#', '#..../##.../#.#../#..#./#.#../##.../#....', '#..../##.../#.#../##.#./#.#../#..#./#....',
  '###../#..#./#.#../##.../#.#../#..#./#...#', '...#./..#../.#.../#..../.#.../..#../...#.', '#...#/.#.#./..#../.#.#./#...#/...../.....', '..#../.#.#./#...#/.#.#./..#../.#.#./#...#',
  '#.#.#/.###./..#../..#../..#../..#../..#..', '..#../.###./#.#.#/..#../..#../..#../..#..', '#...#/##.##/#.#.#/##.##/#...#/#...#/#...#'];
function cabRunaLienzoSK(i, on) { const k = 'runa:' + i + ':' + on; if (CAB_X_SK[k]) return CAB_X_SK[k]; const G = CAB_RUNAS_SK[i % CAB_RUNAS_SK.length].split('/').map(r => r.split('').map(c => c === '#' ? 1 : 0));
  return (CAB_X_SK[k] = on ? cabLienzoSK(G, (c, x, y, L) => L.arriba ? [255, 236, 190] : [255, 170, 60], { m: 1 }) : cabLienzoSK(G, CAB_ESTILOS_SK.tallado.pal, { m: 1 })); }
/* una runa en (x, y) px, de celdas cell; k: 0 apagada (tallada) … 1 encendida (y más: fogonazo) */
function cabRunaSK(i, x, y, cell, k, a = 1) { const off = cabRunaLienzoSK(i, false), on = cabRunaLienzoSK(i, true), w = off.width * cell, h = off.height * cell;
  cabPxSK(() => { const x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2); ctx.globalAlpha = a; ctx.drawImage(off, x0, y0, w, h);
    if (k > 0) { ctx.globalAlpha = a * clamp(k); ctx.shadowColor = 'rgba(255,140,40,.9)'; ctx.shadowBlur = cell * 3 * clamp(k); ctx.drawImage(on, x0, y0, w, h); } });
  if (k > 0) cabPxSK(() => cabBrilloSK(x, y, cell * 9 * Math.min(1.6, k), '255,150,50', .22 * k * a)); }
/* la máscara de Grímr (SKI_MASCARA) en (cx, cy) px: luz (0…1, la cara), on (0…1, los ojos), ojos (SKI_OJOS) */
function cabMascaraSK(cx, cy, cell, luz, on, ojos = 'neutro', o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return;
  const M = SKI_MASCARA.map(r => r.split('')), P = SKI_PAL, E = typeof SKI_OJOS !== 'undefined' ? SKI_OJOS[ojos] : null, w = 12, h = M.length;
  if (E) { const y0 = 3 - (E.length - 4); for (const ex of [1, 7]) E.forEach((r, j) => { for (let i = 0; i < 4; i++) if (M[y0 + j]) M[y0 + j][ex + i] = r[i] === 'K' ? 'n' : r[i]; }); }
  const x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), amb = o.ambar ?? .2;
  cabPxSK(() => { ctx.globalAlpha = o.a ?? 1; ctx.fillStyle = 'rgb(6,4,10)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M;
      if ('RGOzr'.includes(ch)) c = mixc([26, 16, 20], c, on); else { c = mixc([8, 6, 12], c, luz); c = mixc(c, [255, 170, 80], amb * luz * (y < 6 ? 1 : .5)); }
      ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
    if (on > .3) for (const ex of [3, 9]) cabBrilloSK(x0 + ex * cell, y0 + 5 * cell, cell * 6 * on, '255,160,50', .35 * on); }); }
/* el rótulo de presentación (abajo a la izquierda): nombre en ámbar y el lema en hueso, sobre una franja negra sesgada; u = segundos desde que entra */
function cabRotuloSK(par, u, a = 1) { if (!par || u < 0) return; const [nombre, lema] = par, e = sm(u / .12), c1 = Math.max(2, Math.round(H / 720 * 5)), c2 = Math.max(1, Math.round(H / 720 * 2)), x = W * .06 - (1 - e) * W * .3, y = H * .8;
  const w1 = cabAnchoSK(nombre) * c1, w2 = cabAnchoSK(lema, 'hueso') * c2, bw = Math.max(w1, w2) + c1 * 6;
  cabPxSK(() => { ctx.globalAlpha = .82 * a * e; ctx.fillStyle = 'rgb(8,6,12)'; ctx.beginPath(); ctx.moveTo(x - c1 * 3, y - c1 * 7); ctx.lineTo(x + bw, y - c1 * 7); ctx.lineTo(x + bw - c1 * 3, y + c1 * 9); ctx.lineTo(x - c1 * 6, y + c1 * 9); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = a * e; ctx.fillStyle = 'rgb(252,182,60)'; ctx.fillRect(Math.round(x - c1 * 3), Math.round(y - c1 * 7), c1, Math.round(c1 * 16)); });
  cabTextoSK(nombre, x, y - c1 * 1.5, c1, 'ambar', { izq: true, a: a * e }); cabTextoSK(lema, x + c1 * .3, y + c1 * 5.2, c2, 'hueso', { izq: true, a: a * clamp((u - .12) / .1) }); }

/* =====================================================================
   LO PINTADO UNA VEZ: la losa, el armazón del secreto, la mancha desenfocada y la piedra del fondo
   ===================================================================== */
function cabPintaSK() { if (CAB_X_SK.listo) return; CAB_X_SK.listo = true; cabLogoPintaSK();
  const R = [[22, 24, 34], [34, 38, 52], [50, 56, 72], [70, 78, 96], [96, 104, 122]];
  CAB_X_SK.losa = decPixSK(180, 64, (x, y) => { const bx = Math.min(x, 179 - x), by = Math.min(y, 63 - y); if (bx + by < 3) return null; if (bx < 1 || by < 1) return [10, 10, 16];
    let v = clamp(.48 + FBM(x * .05, y * .08, 4) * .55 + FBM(x * .15 + 9, y * .15, 2) * .15 - (bx < 6 || by < 6 ? 0 : .04));
    if ((bx === 3 && by >= 3) || (by === 3 && bx >= 3)) v -= .4; else if ((bx === 4 && by >= 4) || (by === 4 && bx >= 4)) v += .18;
    if (Math.abs(N2(x * .09 + 3, y * .2)) < .025 && hsh(x, y) < .8) v -= .3; return R[Math.max(0, Math.min(4, Math.floor(v * 5)))]; });
  CAB_X_SK.piedra = decPixSK(160, 90, (x, y) => { const v = clamp(.45 + FBM(x * .06 + 20, y * .06, 4) * .6 + ((x + y) % 5 === 0 ? .04 : 0)); return mixc([10, 9, 14], [44, 40, 50], v); });
  CAB_X_SK.mancha = (() => { const c = mk(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(4,3,6,.95)'); gr.addColorStop(.6, 'rgba(4,3,6,.7)'); gr.addColorStop(1, 'rgba(4,3,6,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c; })();
  /* EL ARMAZÓN (el secreto de Grímr, solo insinuado): un maniquí de sastre de alambre con las piezas que ya tiene (negras, de éter, con
     costuras violetas y el filo ámbar del contraluz) y sin cabeza: un gancho donde iría */
  CAB_X_SK.figura = decPiezaSK(40, 78, (g, w, h, F) => { const A = [34, 30, 40], K = [10, 6, 16], e = [84, 52, 150], r = [170, 110, 60];
    F(10, 74, 20, 4, [20, 16, 16]); F(11, 74, 18, 1, [150, 100, 60]); F(19, 40, 2, 34, [26, 22, 24]); F(19, 40, 1, 34, [120, 80, 50]);
    /* el alambre de lo que falta: el tronco, el brazo derecho, la pierna derecha y la izquierda desde la rodilla */
    const lin = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) F(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, 1, A); };
    /* el busto de sastre, macizo y oscuro (a contraluz se lee como silueta, no como dibujo de alambre) */
    for (let y = 16; y <= 40; y++) { const l = y <= 30 ? 13 - (y - 16) / 14 : 12 + (y - 30) / 5, r_ = y <= 30 ? 27 + (y - 16) / 14 : 28 - (y - 30) / 5; F(Math.round(l), y, Math.round(r_ - l) + 1, 1, [16, 12, 20]); }
    lin(13, 16, 27, 16); lin(13, 16, 12, 30); lin(27, 16, 28, 30); lin(12, 30, 14, 40); lin(28, 30, 26, 40); lin(14, 40, 26, 40); lin(16, 24, 24, 24); lin(15, 32, 25, 32);
    lin(27, 17, 31, 28); lin(31, 28, 32, 38); lin(23, 41, 24, 56); lin(24, 56, 24, 72); lin(16, 56, 16, 72);
    /* el gancho del cuello (no hay cabeza) */ lin(20, 9, 20, 15); lin(20, 9, 22, 7); lin(22, 7, 23, 8); F(19, 15, 3, 1, A);
    /* las piezas: hombro izquierdo, costado derecho, la pierna izquierda (parcial: hasta la rodilla) y el antebrazo que cuelga de un hilo */
    F(9, 15, 6, 5, K); F(10, 15, 4, 1, r); F(23, 21, 5, 13, K); F(27, 22, 1, 11, r); F(14, 41, 5, 15, K); F(14, 41, 1, 14, r);
    lin(6, 0, 6, 30); F(4, 30, 4, 11, K); F(4, 30, 1, 10, r);
    for (const [x, y] of [[11, 17], [25, 25], [24, 30], [16, 46], [15, 52], [5, 35]]) F(x, y, 1, 1, e);
    lin(20, 0, 20, 7); });
  CAB_X_SK.figuraSpr = decSprSK(CAB_X_SK.figura, 2.6);
  for (let i = 0; i < CAB_RUNAS_SK.length; i++) { cabRunaLienzoSK(i, false); cabRunaLienzoSK(i, true); }
  for (const t of ['LAS DESVENTURAS DE']) cabTextoLienzoSK(t, 'ambar');
  for (const k in CAB_REPARTO_SK) { cabTextoLienzoSK(CAB_REPARTO_SK[k][0], 'ambar'); cabTextoLienzoSK(CAB_REPARTO_SK[k][1], 'hueso'); } }
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(['Tallando la cabecera…', () => cabPintaSK()]);

/* =====================================================================
   LOS PLANOS
   ===================================================================== */
/* 1 · EL GOLPE: tres tajos de luz sobre negro que dejan su cicatriz ámbar */
const CAB_TAJOS_SK = [[.08, .86, .9, .1], [.1, .12, .92, .88], [.04, .53, .96, .47]];
function cabGolpeSK(t, a, T, o) { fill('#000'); const sh = cabTiembleSK(a, T.tajos.map((h, i) => [h, i ? .55 : 1.1]));
  cabPxSK(() => { ctx.translate(sh[0], sh[1]); ctx.lineCap = 'round';
    T.tajos.forEach((h, i) => { const u = a - h; if (u < 0) return; const [x0, y0, x1, y1] = CAB_TAJOS_SK[i], p = sm(u / .07), X0 = x0 * W, Y0 = y0 * H, X1 = X0 + (x1 * W - X0) * p, Y1 = Y0 + (y1 * H - Y0) * p, v = i ? .75 : 1;
      const cic = Math.exp(-u / .9) * (1 - cabSegSK(a, T.mascara - .25, T.mascara)), nuc = Math.exp(-u / .09);
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,120,30,${.25 * nuc * v})`; ctx.lineWidth = H * .07 * v; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X1, Y1); ctx.stroke();
      ctx.strokeStyle = `rgba(255,150,50,${.85 * cic})`; ctx.lineWidth = Math.max(2, H * .008); ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X1, Y1); ctx.stroke();
      ctx.strokeStyle = `rgba(255,250,235,${nuc})`; ctx.lineWidth = Math.max(2, H * .012 * v); ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X1, Y1); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
      for (let q = 0; q < 3; q++) { const f = (q + 1) / 4; cabChispasSK(u - .03, X0 + (x1 * W - X0) * f, Y0 + (y1 * H - Y0) * f, 10, 40 + i * 7 + q, '255,190,90', { vida: .7, vel: .6 }); } }); });
  /* los ojos que se asoman donde se cruzan los tajos, justo antes de que corte la música */
  const asoma = cabSegSK(a, T.mascara - .3, T.mascara); if (asoma > 0) cabMascaraSK(W / 2, H * .46, Math.max(2, Math.round(H * .4 / 14)), 0, .25 * asoma, 'neutro', { a: asoma });
  T0(); }
/* 2 · GRÍMR: la máscara en la oscuridad y las runas que se encienden una a una */
function cabGrimrSK(t, a, T, o) { const u = a - T.mascara, dur = T.frascos - T.mascara, z = 1 + .07 * sm(u / dur), cx = W / 2, cy = H * .46;
  const k = T.runas.map(r => a < r ? 0 : 1 + 1.2 * Math.exp(-(a - r) / .14)), L = k.filter(x => x > 0).length / k.length, ign = a < T.enciende ? 0 : Math.exp(-(a - T.enciende) / .2);
  fill('rgb(5,4,8)');
  cabPxSK(() => { ctx.globalAlpha = .15 + .5 * L; ctx.drawImage(CAB_X_SK.piedra, 0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'multiply';
    const g = ctx.createRadialGradient(cx, cy, H * .1, cx, cy, H * .75); g.addColorStop(0, 'rgb(255,200,150)'); g.addColorStop(1, 'rgb(0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
    cabBrilloSK(cx, cy, H * .55 * z, '255,130,40', .12 * L + .35 * ign); });
  const rc = Math.max(2, Math.round(H / 720 * 5 * z)), R = H * .34 * z;
  k.forEach((kk, i) => { const an = -PI / 2 + (i - 3) * .52, fl = kk > 0 ? .85 + .15 * Math.sin(t * 9 + i * 2.3) : 0; cabRunaSK(i, cx + Math.cos(an) * R * 1.25, cy + Math.sin(an) * R, rc, kk * fl); });
  const on = a < T.enciende ? .1 + .06 * Math.sin(t * 5) + .1 * L : Math.min(1, .7 + ign), cell = Math.max(2, Math.round(H * .4 / 14 * z));
  cabMascaraSK(cx, cy, cell, .25 + .55 * L + .2 * ign, on, a >= T.sarcasmo ? 'sarcasmo' : 'neutro', { ambar: .25 });
  if (ign > 0) cabPxSK(() => { cabBrilloSK(cx, cy - cell, H * .5, '255,170,70', .5 * ign); cabChispasSK(a - T.enciende, cx, cy - cell, 30, 77, '255,200,110', { vida: .6, vel: .8 }); });
  cabRotuloSK((o.reparto || CAB_REPARTO_SK).grimr, a - (T.mascara + 1.05));
  postFx(t, { tone: [255, 236, 220], vig: .85 }); fadeTo('#000', 1 - cabSegSK(a, T.mascara, T.mascara + .15)); }
/* 3 · LOS CORTES */
function cabFrascosSK(o) { return (o.frascos || CAB_FRASCOS_SK).map((f, i, L) => { const F = typeof f === 'string' ? { txt: f } : { ...f }; if (F.nuevo == null) F.nuevo = i === L.length - 1; if (F.sub == null) F.sub = 'skuggi'; return F; }); }
function cabAlmacenSK(t, u, cam, lista, extra) { camSet(cam(u)); fill('rgb(8,6,10)'); if (typeof almacenSK !== 'function') return;
  almacenSK(put, t, { niebla: 1, items: (put_, tt) => { if (!CAB_X_SK.frasco && DEC_SK.almFrasco) CAB_X_SK.frasco = decSprSK(DEC_SK.almFrasco, 1.3); if (extra) extra(put_, tt);
    for (const F of lista) put_(F.z - 3, () => { if (F.z - CAM.z < 15) return; if (CAB_X_SK.frasco) decBillSK(CAB_X_SK.frasco, F.x, F.y, F.z);
      if (F.nuevo) { const p = PJ(F.x, F.y - 22, F.z), s = PS(F.z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let q = 0; q < 12; q++) { const an = tt * (1 + hsh(q, 3)) + hsh(q, 4) * TAU, pp = PJ(F.x + Math.cos(an) * 6, F.y - 14 - hsh(q, 5) * 22, F.z - 1); ctx.fillStyle = `rgba(190,140,255,${.45 + .4 * Math.sin(tt * 3 + q)})`; ctx.fillRect(pp[0], pp[1], Math.max(1.2 / U, 1.6 * s), Math.max(1.2 / U, 1.6 * s)); } ctx.restore();
        LGT(p[0], p[1], 110 * s, '180,120,255', .5); LGF(p[0], p[1], 26 * s, '210,170,255', .45); }
      decEtiquetaSK(F.txt, F.x, F.y - 26, F.z - 1, Math.max(26, F.txt.length * 2.3), { alto: 12, sub: F.sub, rot: F.nuevo ? .03 : -.03 }); }); } }); }
function cabCorteSK(n, t, a, a0, a1, T, o) { const u = (a - a0) / Math.max(1e-3, a1 - a0), d = a1 - a0, R = o.reparto || CAB_REPARTO_SK, F = cabFrascosSK(o), mitad = Math.ceil(F.length / 2);
  if (n === 'almA' || n === 'almB') { const B_ = n === 'almB', L = (B_ ? F.slice(mitad) : F.slice(0, mitad)).map((f, j) => ({ ...f, x: 184, y: j % 2 ? -200 : -110, z: (B_ ? 1000 : 560) + j * 130 }));
    cabAlmacenSK(t, u, uu => ({ x: B_ ? 60 : 30, y: B_ ? -150 : -175, z: (B_ ? 690 : 250) + uu * (B_ ? 150 : 180), zoom: 1.05, tx: -250, ty: B_ ? -30 : 10 }), L); }
  else if (n === 'tunel') { if (typeof tunelMundosSK === 'function') tunelMundosSK(t, o.t0 + a0, { dur: 30, vel: 1.6 }); else fill('#fff');
    if (typeof elencoCanvas === 'function') { try { const cb = elencoCanvas('brusca', { anim: 'reposo', i: Math.floor(a * 6) % 4 }), c2 = Math.max(2, Math.round(H / 720 * 2.2)); pxBlit(cb, W * (.78 + .03 * Math.sin(a * 2)), H * (.26 + .03 * Math.cos(a * 2.6)) + cb.height * c2 * .5, c2, { rot: -a * 3 }); } catch (e) { }
      const cs = elencoCanvas('ski', { vista: 'tres4', anim: 'esquiva', i: 2, parches: o.parches ?? 'pecho,brazo', expr: 'alarma' }), cS = Math.max(3, Math.round(H / 720 * (7 + 1.5 * u)));
      pxBlit(cs, W * (.5 + .04 * Math.sin(a * 1.7)), H * (.55 + .03 * Math.cos(a * 2.3)) + cs.height * cS * .45, cS, { rot: -.6 + u * 2.6 }); }
    cabRotuloSK(R.ski, a - a0 - .05); }
  else if (n === 'brusca') { cabRayosSK(t, 'rgb(240,176,64)', 'rgb(206,120,40)', 14, t * .5, Math.max(4, Math.round(H / 120)), .45, .42);
    if (typeof elencoCanvas === 'function') { try { const bc = Math.max(3, Math.round(H / 720 * 10)), c = elencoCanvas('brusca', { mira: 1, masca: Math.floor(a * 12) % 4, papel: clamp(1 - u * .8), expr: u > .7 && u < .8 ? 'parpadeo' : undefined });
      pxBlit(c, W * .36, H * .46 + 37 * bc, bc, {}); } catch (e) { } }
    cabRotuloSK(R.brusca, a - a0 - .03); postFx(t, { tone: [255, 240, 220], vig: .7 }); }
  else if (n === 'silueta') { const fz = 600, cam = uu => ({ x: -20, y: -125, z: 40 + uu * 110, zoom: 1.25, tx: 30, ty: 20 });
    /* el armazón A CONTRALUZ: detrás, el resplandor de la lámpara de z 810 en la niebla; él se pinta después de la luz del almacén, oscuro,
       con el filo ámbar y las costuras violetas que laten; delante, frascos desenfocados */
    cabAlmacenSK(t, u, cam, [], put_ => put_(fz + 80, () => { const p = PJ(0, -130, fz + 80), s = PS(fz + 80); cabBrilloSK(p[0], p[1], 260 * s, '255,196,130', .55); cabBrilloSK(p[0], p[1] - 60 * s, 120 * s, '255,230,190', .4); }));
    if (CAB_X_SK.figuraSpr) { camSet(cam(u)); T0(); decBillSK(CAB_X_SK.figuraSpr, 0, 0, fz); const s = PS(fz);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x, y] of [[11, 17], [25, 25], [24, 30], [16, 46], [15, 52], [5, 35]]) { const p = PJ((x - 20) * 2.6, -(78 - y) * 2.6, fz), k = .4 + .6 * Math.max(0, Math.sin(t * 4 + x * .7)); ctx.fillStyle = `rgba(170,120,255,${.8 * k})`; ctx.fillRect(p[0] - 1.6 * s, p[1] - 1.6 * s, 3.2 * s, 3.2 * s); } ctx.restore(); }
    cabPxSK(() => { const m = CAB_X_SK.mancha, mw = H * .9; ctx.imageSmoothingEnabled = true; ctx.drawImage(m, -mw * .45 - u * H * .1, H * .15, mw, mw * 1.3); ctx.drawImage(m, W - mw * .4 + u * H * .05, -H * .1, mw * .9, mw * 1.4); }); }
  else if (n === 'ojos') { fill('#000'); const cell = Math.max(3, Math.round(H * 1.1 / 14)); cabMascaraSK(W / 2, H * .5 + cell * 1.5, cell, .05, .9 + .1 * Math.sin(t * 30), 'brillo', { ambar: 0 }); }
  /* cada corte entra con un destello */
  const fl = 1 - cabSegSK(a, a0, a0 + .06); if (fl > 0 && n !== 'almA') fadeTo('#fff', .35 * fl);
  if (n === 'almA') fadeTo('#000', 1 - cabSegSK(a, a0, a0 + .05)); }
/* 4 · EL LOGO, 5 · EL CAPÍTULO y 6 · EL FUNDIDO */
function cabLogoPlanoSK(t, a, T, o) { const Lg = cabLogoPintaSK(), u = a - T.logo, cap = a >= T.capitulo, uc = a - T.capitulo, fu = cabSegSK(a, T.funde, T.fin);
  CAB_X_SK.zoom = 1 + 1.4 * fu * fu * fu;
  /* el fondo: rayos oscuros que giran y un anillo de runas */
  cabRayosSK(t, 'rgb(30,18,42)', 'rgb(14,9,20)', 16, -t * .12, Math.max(4, Math.round(H / 120)));
  cabPxSK(() => cabBrilloSK(W / 2, H * .45, H * .6, '120,60,200', .18)); const rc = Math.max(2, Math.round(H / 720 * 3));
  for (let i = 0; i < 14; i++) { const an = i / 14 * TAU + t * .08, R = H * .47; cabRunaSK(i, W / 2 + Math.cos(an) * R * 1.45, H * .45 + Math.sin(an) * R, rc, .25 + .2 * Math.sin(t * 2 + i), .55); }
  /* dónde va el logo: cae del cielo (2,5 → 1) en 0,12 s; con el capítulo sube y se encoge */
  const cell0 = Math.max(4, Math.round(W * .5 / Lg.w)), up = sm(cabSegSK(a, T.capitulo, T.capitulo + .22)), esc = (u < .12 ? 1 + 1.5 * (1 - sm(u / .12)) : 1) * lerp(1, .62, up);
  const cell = Math.max(2, Math.round(cell0 * esc)), cx = W / 2, cy = lerp(H * .47, H * .25, up), lw = Lg.ent.width * cell, lh = Lg.ent.height * cell, x0 = Math.round(cx - lw / 2), y0 = Math.round(cy - lh / 2);
  const sh = cabTiembleSK(a, [[T.logo, 1.3], [T.tajo, .6], [T.muerde, .5], [T.capitulo, .8], [T.final, .6]]);
  cabPxSK(() => { ctx.translate(sh[0], sh[1]); ctx.globalAlpha = clamp(u / .05); cabBrilloSK(cx, cy, lw * .8, '255,150,60', .25 + .6 * Math.exp(-u / .25));
    if (a < T.tajo) ctx.drawImage(Lg.ent, x0, y0, lw, lh);
    else { const [c0, p] = CAB_LOGO_SK.corte, dl = Math.hypot(1, p), d = .6 * sm((a - T.tajo) / .1), dx = Math.round(d / dl * cell), dy = Math.round(d * p / dl * cell);
      const X0 = x0 - W, X1 = x0 + lw + W, YL = x => y0 + (c0 + p * ((x - x0) / cell - Lg.ent.m) + Lg.ent.m) * cell, media = (img, abajo, ox, oy) => { ctx.save(); ctx.beginPath(); ctx.moveTo(X0, YL(X0)); ctx.lineTo(X1, YL(X1)); ctx.lineTo(X1, abajo ? H * 3 : -H * 3); ctx.lineTo(X0, abajo ? H * 3 : -H * 3); ctx.closePath(); ctx.clip(); ctx.drawImage(img, x0 + ox, y0 + oy, lw, lh); ctx.restore(); };
      const img = a >= T.muerde ? Lg.entM : Lg.ent; media(img, true, 0, 0); media(img, false, dx, dy);
      /* el corte brilla en violeta (y se apaga a un filo) */
      const k = .35 + .65 * Math.exp(-(a - T.tajo) / .3), X = i => x0 + (i + Lg.ent.m) * cell, Y = i => y0 + (c0 + p * i + Lg.ent.m) * cell;
      ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(190,130,255,${.7 * k})`; ctx.lineWidth = Math.max(2, cell * .35); ctx.beginPath(); ctx.moveTo(X(-1), Y(-1)); ctx.lineTo(X(Lg.w + 1), Y(Lg.w + 1)); ctx.stroke();
      ctx.strokeStyle = `rgba(255,255,255,${Math.exp(-(a - T.tajo) / .08)})`; ctx.lineWidth = Math.max(2, cell * .5); ctx.beginPath(); ctx.moveTo(X(-3) - W * .1, Y(-3) + W * .1 * -p); ctx.lineTo(X(Lg.w + 3) + W * .1, Y(Lg.w + 3) + W * .1 * p); ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
      cabChispasSK(a - T.tajo, X(Lg.w * .6), Y(Lg.w * .6), 26, 91, '200,150,255', { vida: .7, vel: .7 }); }
    cabChispasSK(u, cx, y0 + lh, 40, 13, '255,200,120', { vida: .8, an: -PI / 2, abre: 2.4, vel: 1.2 }); cabChispasSK(u, cx, cy, 24, 29, '255,240,200', { vida: .5 }); });
  /* «LAS DESVENTURAS DE», letra a letra */
  const sc = Math.max(2, Math.round(cell * .3)); cabTextoSK('LAS DESVENTURAS DE', cx + sh[0], y0 - sc * 4 + sh[1], sc, 'ambar', { k: cabSegSK(a, T.logo + .1, T.logo + .75), brillo: ['rgba(255,140,40,.6)', sc * 2] });
  /* BRUSCA: sube por debajo, mira la espada, LE MUERDE LA PUNTA, masca y se agacha justo cuando cae la losa */
  if (a >= T.sube - .05 && a < T.capitulo + .45 && typeof elencoCanvas === 'function') { try {
    const [mx, my] = CAB_LOGO_SK.mordisco, bx = x0 + (mx + Lg.ent.m) * cell, by = y0 + (my + Lg.ent.m - .4) * cell, bc = Math.max(2, Math.round(cell0 * .55)), sube = sm(cabSegSK(a, T.sube, T.sube + .45)), baja = sm(cabSegSK(a, T.capitulo - .08, T.capitulo + .18));
    const lunge = a > T.muerde - .1 && a < T.muerde + .12 ? -Math.sin(cabSegSK(a, T.muerde - .1, T.muerde + .12) * PI) * bc * 2 : 0, masca = a < T.muerde ? Math.floor(a * 5) % 4 : Math.floor(a * 14) % 4;
    /* de frente y volteada (el cuerpo hacia la derecha, fuera del logo): la boca queda 14,5 celdas a la izquierda del pie y 30 por encima */
    const c = elencoCanvas('brusca', { mira: 1, masca, expr: a > T.muerde + .45 && a < T.muerde + .55 ? 'parpadeo' : undefined }), fx = bx + 14.5 * bc, fy = by + 30 * bc + (1 - sube) * H * .7 + baja * H * .8 + lunge;
    pxBlit(c, fx + sh[0], fy + sh[1], bc, { flip: true });
    /* el trozo de espada en la boca (la boca, en el mismo sitio que el mordisco), que se va haciendo pequeño */
    if (a >= T.muerde && a < T.muerde + .6) { const q = 1 - .8 * cabSegSK(a, T.muerde, T.muerde + .6), tr = Lg.trozo; cabPxSK(() => { ctx.translate(fx - 14.5 * bc + sh[0], fy - 29 * bc + sh[1]); ctx.scale(q * .7, q * .7);
      ctx.drawImage(tr, -(mx + Lg.ent.m) * cell, -(my + Lg.ent.m - .4) * cell, lw, lh); }); }
    if (a >= T.muerde) cabPxSK(() => cabChispasSK(a - T.muerde, bx, by, 18, 57, '220,226,250', { vida: .5, vel: .5 })); } catch (e) { } }
  /* LA LOSA del capítulo */
  if (cap) { const ent = cabSegSK(a, T.capitulo, T.capitulo + .18), bote = ent < 1 ? 0 : Math.exp(-(uc - .18) / .08) * Math.sin((uc - .18) * 40) * H * .01, lw2 = W * .66, lh2 = lw2 * 64 / 180;
    const ly = lerp(H * 1.25, H * .66, sm(ent)) + bote, lx = W / 2 - lw2 / 2, ttl = `${o.numero ?? 2} · ${o.capitulo ?? ''}`.trim(), kL = sm(cabSegSK(a, T.capitulo + .25, T.capitulo + 1.5));
    cabPxSK(() => { ctx.translate(sh[0], sh[1]); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(Math.round(lx + lw2 * .02), Math.round(ly - lh2 / 2 + lh2 * .08), Math.round(lw2), Math.round(lh2)); ctx.drawImage(CAB_X_SK.losa, Math.round(lx), Math.round(ly - lh2 / 2), Math.round(lw2), Math.round(lh2));
      cabBrilloSK(W / 2, ly, lw2 * .6, '255,150,60', .18 * kL); });
    const tc = Math.max(2, Math.floor(Math.min(lw2 * .84 / cabAnchoSK(ttl, 'tallado'), H / 720 * 6.5))), ty = ly - (o.nota ? lh2 * .08 : 0);
    cabTextoSK(ttl, W / 2 + sh[0], ty + sh[1], tc, 'tallado'); cabTextoSK(ttl, W / 2 + sh[0], ty + sh[1], tc, 'luz', { k: kL, brillo: ['rgba(255,140,40,.9)', tc * 2.5], a: .9 + .1 * Math.sin(t * 3) });
    const nr = 9, rc2 = Math.max(2, Math.round(lh2 / 64 * 1.2)); for (let i = 0; i < nr * 2; i++) { const top = i < nr, j = top ? i : i - nr, x = lx + lw2 * (.1 + .8 * (j + .5) / nr), y = ly + (top ? -1 : 1) * lh2 * .5 * .72, kk = clamp((uc - .2) * 6 - i * .35);
      cabRunaSK(i + 3, x + sh[0], y + sh[1], rc2, kk > 0 ? kk * (.8 + .2 * Math.sin(t * 6 + i)) : 0); }
    if (o.nota) { const nc = Math.max(1, Math.round(H / 720 * 1.5)), kn = sm(cabSegSK(a, T.capitulo + 1.6, T.capitulo + 2.3)); cabTextoSK(o.nota, W / 2 + sh[0], ly + lh2 * .2 + sh[1], nc, 'tallado', { k: kn }); cabTextoSK(o.nota, W / 2 + sh[0], ly + lh2 * .2 + sh[1], nc, 'luz', { k: kn, a: .55 }); }
    cabPxSK(() => { if (ent >= 1) { for (const sd of [-1, 1]) cabChispasSK(uc - .18, W / 2 + sd * lw2 * .48, ly + lh2 * .5, 14, 61 + sd, '150,140,150', { vida: .7, an: sd > 0 ? -.3 : PI + .3, abre: 1.2, vel: .5, g: .4 }); } }); }
  /* el acorde final: un fogonazo ámbar */
  if (a >= T.final) cabPxSK(() => cabBrilloSK(W / 2, H * .5, H * .8, '255,170,80', .3 * Math.exp(-(a - T.final) / .3)));
  postFx(t, { tone: [255, 236, 224], vig: .8 }); fadeTo('#fff', .5 * Math.exp(-u / .06));
  /* EL FUNDIDO: un iris que abre lo que viene (o.destino) desde el centro */
  if (fu > 0) { const r = Math.hypot(W, H) * .56 * Math.min(1, sm(fu * 1.04) ** 1.3); CAB_X_SK.zoom = 1;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(W / 2, H / 2, Math.max(1, r), 0, TAU); ctx.clip();
    try { if (o.destino) o.destino(t); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, o.t0 + T.fin, { dur: 4 }); else fill('#fff'); } finally { ctx.restore(); T0(); }
    if (fu < .98) cabPxSK(() => { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,200,120,${.8 * (1 - fu)})`; ctx.lineWidth = Math.max(2, H * .012); ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, TAU); ctx.stroke(); }); }
  CAB_X_SK.zoom = 1; }

/* =====================================================================
   LA CABECERA
   ===================================================================== */
function cabeceraSK(t, t0, o = {}) { const T = cabTiemposSK(o), a = t - t0, q = { ...o, t0 }; cabPintaSK(); CAB_X_SK.zoom = 1;
  if (a < T.mascara) cabGolpeSK(t, a, T, q);
  else if (a < T.frascos) cabGrimrSK(t, a, T, q);
  else if (a < T.logo) { let k = T.cortes.length - 1; while (k > 0 && a < T.cortes[k][1]) k--; const [n, a0] = T.cortes[k], a1 = k + 1 < T.cortes.length ? T.cortes[k + 1][1] : T.logo; cabCorteSK(n, t, a, a0, a1, T, q); }
  else cabLogoPlanoSK(t, a, T, q);
  CAB_X_SK.zoom = 1; T0(); return T; }
