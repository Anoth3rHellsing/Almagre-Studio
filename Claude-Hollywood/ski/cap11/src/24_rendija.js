/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · LA RENDIJA (agente E15) · prefijo ren / REN_, sufijo SK
   La puerta del armario por dentro, la escalera de cajones, la barra donde bailan, la subida por el gabán y lo que hay fuera. Prueba: ../pruebas/rendija.js

   CÓMO ESTÁ HECHO. Menos la puerta (que va dentro del salón de E14), cada sitio es un fondo entero con SU LUZ YA PUESTA, en celdas de 2 px a 720p: se guarda el color de
   cada celda, cuánta luz de la Rendija recibe, cuánta bruma tiene delante y por qué rayo le llega; en cada cuadro solo se vuelve a encender. Por eso los rayos se mueven, el velo
   tiñe el mundo y la pareja deja su sombra dentro de la luz. Con la cámara QUIETA es barato; si se mueve, se rehace el fondo en cada cuadro (cuesta más: ver el informe).
   → no hay que llamar a luzAmbSK, luzRendijaSK ni luzVeloSK en estas escenas: el fondo llama a luzAmbSK('horneado') (o.luz: false lo evita). luzDestelloSK y luzCaraSK sí se pueden usar.

   EL CONTRATO: camSet(REN_ENC_SK.perfil.ref); const D = renBarraSK(put, t, o); …personajes con put…; flush();     o bien   renBarraSK(put, t, { items: (put_, t, D) => { … } })
     D = { sitios: { nombre: [x, z, alto] }, opcSK(x, z, extra) → { luz, borde, trasluz, trasCol } para esparcir en cualquier personaje, xc, tono [r, g, b] 0…1, fin }
         D.pareja(o) (barra y hacia): SKI y Gasa de verdad, en su sitio de la barra, con el giro de barraSK(t) y a contraluz; o: lo de damParejaSK (anim, t0, ski, ella, sep…) → { ski: R, ella: R }
     renCamSK(a, b, u): de un encuadre a otro (u 0…1; suaviza quien llama)
   MEDIDAS (cm). x a la derecha, z al fondo. ALTO 0 = LO ALTO DE LA BARRA, donde se pisa (los personajes van con y: 0); el suelo del salón queda a −1600.

   1 · renPuertaSK(put_, t, o)   de frente, para el fondo del salón. Dos hojas de 15 × 45 m, junta en x. o: { x (0), z (4000), y0 (0), ancho (60: lo que se abre), rendija (rendijaSK(t)),
        modo: 'claro' (de serie: a mediodía, lo oscurece luzAmbSK) | 'velas' | 'rendija' (con esa luz ya pintada), luz (true: llama a luzRendijaSK si existe), opcLuz (lo que se le añade),
        raya (sin luzRendijaSK, pinta la del suelo), tiembla (cm: el crujido), zs (z + 1) } → { an, x, z, luz }
   2 · renBarraSK(put_, t, o)    LA BARRA, DE PERFIL. barraSK(t).s 0 → x 0; 1 → x 1200; la Rendija, en x 1300, a la derecha. Bajo la barra hay ropa hasta x −230; de ahí a la luz, el vacío.
        o: { lejos: true (dibuja a los dos, pequeños, ellos solos: para gran y velo) | { alas 0…1, solo: 'ski' | 'gasa', rev 0…1 }, veloLejos (el velo pequeño; con lejos sale solo; false lo quita),
        pareja: null (sin nadie: ni sombra), xc (dónde están), altoC (158), pies (0), sombra 0…1, rendija, velo, velas, tono, motas (170) }
        sitios: ski, gasa (giran con barraSK(t).ang), centro, inicio, borde, velo, muchachas (cuatro, sentadas)
   3 · renHaciaSK(put_, t, o)    LA BARRA HACIA LA LUZ, por detrás de ellos. s 0 → z 700; 1 → z 1900; la Rendija, de frente, en z 2000. Mismas opciones (lejos, velo, rendija…). renZSK(s) → z
   4 · renCajonesSK(put_, t, o)  LA ESCALERA DE CAJONES (el mismo mundo de perfil). renCaminoSK(u) → [x, alto], u 0 (al pie) … 1 (en la barra), a saltitos; renPeldSK(i) → [x, alto] del cajón i (0…19)
   5 · renTrepaSK(put_, t, o)    EL GABÁN, de frente. renTrepaCaminoSK(u) → { x, alto, dir, tramo }, u 0 (puño) … 1 (de pie en la barra). SKI, en z 986. o.gaban 0…7 (0, camel)
        sitios: puno, codo, brazo, hombro, solapa, cuello, gancho, barra
   6 · renFueraSK(put_, t, o)    LO DE FUERA. o: { velo 0…1 (0: blanco que ciega; 1: ámbar, y se ve el hilo), hueco (18: media anchura, cm), marco (true: los cantos de la puerta), tono }
        encuadres sin nadie: borde, general, bombilla, hilo. Con los dos de espaldas (sitios: ski, gasa): REN_ENC_SK.fuera.pareja con hueco: 75 (se abre más que en la barra: es una trampa de lente)
   ENCUADRES: REN_ENC_SK.perfil | hacia | cajones | trepa | fuera
   ===================================================================== */
const REN_SK = { filas: 360, buf: {}, T: {}, ult: null, sinHorno: 0 };
const renClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, renSuSK = u => { u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); }, renMzSK = (a, b, u) => a + (b - a) * u, renTrSK = (t, a, b) => renSuSK((t - a) / Math.max(1e-6, b - a));
const renHazSK = (k, f) => REN_SK.T[k] || (REN_SK.T[k] = f());
const renPkSK = c => (255 << 24 | renClSK(c[2] | 0, 0, 255) << 16 | renClSK(c[1] | 0, 0, 255) << 8 | renClSK(c[0] | 0, 0, 255)) >>> 0;
const renGaSK = (x, m, s) => Math.exp(-((x - m) / s) * ((x - m) / s));
/* LAS MEDIDAS DE LA BARRA, vista de perfil (cm). x: a lo largo; alto 0 = lo alto de la barra (donde se pisa); el suelo del salón queda a −1600 */
const REN_BARRA_SK = { X0: 0, X1: 1200, XR: 1300, Z: 1000, R: 15, SUELO: -1600, XE: -1500, G: 18, BOMB: [2250, 260] };
const renXSK = s => REN_BARRA_SK.X0 + (REN_BARRA_SK.X1 - REN_BARRA_SK.X0) * s;

/* =====================================================================
   1 · EL BÚFER CON LUZ. 360 filas (2 px a 720p). Cada celda guarda su color (A), cuánto le da la luz de la Rendija (S: 128 = de lleno), cuánta bruma encendida
   tiene delante (F) y por qué rayo le llega (P). Con la cámara quieta eso se guarda, y en cada cuadro solo se vuelve a encender: la luz cambia de color,
   de fuerza y tiene la sombra de los que bailan sin volver a dibujar nada.
   ===================================================================== */
const REN_NK_SK = 1024, REN_NL_SK = 32;
function renBufSK(n) { const px = Math.max(1, Math.round(H / REN_SK.filas)), m = 5, rw = Math.ceil(W / px) + 2 * m, rh = Math.ceil(H / px) + 2 * m; let B = REN_SK.buf[n];
  if (!B || B.rw !== rw || B.rh !== rh || B.px !== px) { const c = mk(rw, rh), g = c.getContext('2d'), im = g.createImageData(rw, rh), N = rw * rh; B = REN_SK.buf[n] = { n, c, g, im, o: new Uint32Array(im.data.buffer), A: new Uint32Array(N), S: new Uint8Array(N), F: new Uint8Array(N), P: new Uint16Array(N), col: new Uint8Array(rw), fog: new Float32Array(rw), rw, rh, px, m, clave: '' }; }
  const Ub = U / px; B.f = FOC * CAM.zoom * Ub; B.cx = W / (2 * px) + m + CAM.tx * Ub; B.cy = H / (2 * px) + m + CAM.ty * Ub; return B; }
const renEsSK = (B, z) => B.f / Math.max(6, z - CAM.z), renBxSK = (B, x, z) => B.cx + (x - CAM.x) * renEsSK(B, z), renBySK = (B, y, z) => B.cy + (-y - CAM.y) * renEsSK(B, z);
const renClaveSK = extra => [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty].map(v => Math.round(v * 40)).join() + '|' + W + '|' + H + '|' + (extra || '');
/* una lámina plana mirando a la cámara. T: { w, h, cm, ax, ay, A, S }. o: { k (escala), flip, am (cuánta luz de ambiente, 1), luz(x) 0…2, br (cuánta bruma tiene delante, 0…1), det (el tejido, de cerca) } */
function renCartaSK(B, T, x, y, z, o = {}) { if (z - CAM.z < 30) return; const e = renEsSK(B, z), c = T.cm * (o.k ?? 1) * e, { rw, rh, A, S, F } = B, X0 = renBxSK(B, x, z) - (o.flip ? T.w - T.ax : T.ax) * c, Y0 = renBySK(B, y, z) - T.ay * c, x0 = Math.max(0, Math.ceil(X0 - .5)), x1 = Math.min(rw - 1, Math.floor(X0 + T.w * c - .5)), y0 = Math.max(0, Math.ceil(Y0 - .5)), y1 = Math.min(rh - 1, Math.floor(Y0 + T.h * c - .5)); if (x1 < x0 || y1 < y0) return;
  const n = x1 - x0 + 1, U_ = new Int32Array(n), L = new Int32Array(n), N = new Int32Array(n), am = Math.round((o.am ?? 1) * 256), D = c > 1.35 ? renTejidoSK() : null, du = 1 / c;
  for (let i = 0; i < n; i++) { let u = Math.floor((x0 + i + .5 - X0) * du); if (u >= T.w) u = T.w - 1; if (o.flip) u = T.w - 1 - u; U_[i] = u; const xw = CAM.x + (x0 + i + .5 - B.cx) / e; L[i] = Math.round((o.luz ? o.luz(xw) : 1) * 256); N[i] = renClSK(Math.round(B.fog[x0 + i] * (o.br ?? 0)), 0, 255); }
  for (let by = y0; by <= y1; by++) { const v = Math.min(T.h - 1, Math.floor((by + .5 - Y0) * du)), fv = v * T.w, k = by * rw; const dv = D ? ((by - Y0) * du * 3 & 63) << 6 : 0;
    for (let i = 0; i < n; i++) { const a = T.A[fv + U_[i]]; if (!a) continue; const q = k + x0 + i; let s = T.S[fv + U_[i]] * L[i] >> 8, m = am; if (D) { const w = D[dv | ((x0 + i - X0) * du * 3 & 63)]; m = m * w >> 7; s = s * w >> 7; }
      A[q] = m === 256 ? a : (255 << 24 | Math.min(255, (a >> 16 & 255) * m >> 8) << 16 | Math.min(255, (a >> 8 & 255) * m >> 8) << 8 | Math.min(255, (a & 255) * m >> 8)) >>> 0; S[q] = s > 255 ? 255 : s; F[q] = N[i]; } } }
/* el tejido, para los planos de cerca: 64 × 64, 128 = nada */
function renTejidoSK() { return renHazSK('tejido', () => { const d = new Uint8Array(4096), r = mulberry32(1111); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) d[y << 6 | x] = 128 + (r() - .5) * 15 + (y & 1 ? 3 : -3); return d; }); }

/* encender: amb [r, g, b] 0…1 (lo que se ve sin la Rendija), luz: LUT de NL × NK × 3 en 0…1,5 */
const REN_BAYER_SK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function renCurvaSK() { return renHazSK('curva', () => { const L = new Uint8Array(2048); for (let i = 0; i < 2048; i++) { const x = i / 255; let v = 255 * (1 - Math.exp(-1.18 * x)) / (1 - Math.exp(-1.18 * 2.1)); v = Math.round(v / 5.1) * 5.1; L[i] = renClSK(v, 0, 255); } return L; }); }
function renLutsSK() { return renHazSK('luts', () => ({ r: new Int32Array(REN_NL_SK * REN_NK_SK), g: new Int32Array(REN_NL_SK * REN_NK_SK), b: new Int32Array(REN_NL_SK * REN_NK_SK) })); }
function renEnciendeSK(B, amb, L, kf = [1, 1, 1]) { const { rw, rh, A, S, F, P, o, col } = B, C = renCurvaSK(), ar = Math.round(amb[0] * 256), ag = Math.round(amb[1] * 256), ab = Math.round(amb[2] * 256), Lr = L.r, Lg = L.g, Lb = L.b, kr = Math.round(kf[0] * 64), kg = Math.round(kf[1] * 64), kb = Math.round(kf[2] * 64);
  for (let y = 0, i = 0; y < rh; y++) { const by = (y & 3) << 2; for (let x = 0; x < rw; x++, i++) { const a = A[i], k = (col[x] << 10) + P[i], s = S[i], f = F[i], d = REN_BAYER_SK[by | x & 3] - 8 >> 1, lr = Lr[k], lg = Lg[k], lb = Lb[k];
    let r = ((a & 255) * (ar + (s * lr >> 7)) >> 8) + (f * lr * kr >> 14) + d, g = ((a >> 8 & 255) * (ag + (s * lg >> 7)) >> 8) + (f * lg * kg >> 14) + d, b = ((a >> 16 & 255) * (ab + (s * lb >> 7)) >> 8) + (f * lb * kb >> 14) + d;
    r = r < 0 ? 0 : r > 2047 ? 2047 : r; g = g < 0 ? 0 : g > 2047 ? 2047 : g; b = b < 0 ? 0 : b > 2047 ? 2047 : b;
    o[i] = (255 << 24 | C[b] << 16 | C[g] << 8 | C[r]) >>> 0; } } }
function renPegaSK(B) { B.g.putImageData(B.im, 0, 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(B.c, Math.round(-B.m * B.px + SHX), Math.round(-B.m * B.px + SHY), B.rw * B.px, B.rh * B.px); ctx.restore(); T0(); }

/* =====================================================================
   2 · LA ROPA. Cada prenda es una función por punto: forma, pliegues, tejido. Se hornea una vez con su color y con la luz que le daría la Rendija desde la derecha.
   ===================================================================== */
const REN_TELAS_SK = { vino: { c: [158, 44, 58], t: 'lana' }, camel: { c: [214, 172, 118], t: 'lana' }, marino: { c: [62, 74, 124], t: 'raya' }, loden: { c: [70, 116, 88], t: 'lana' }, crema: { c: [238, 222, 194], t: 'raso' }, negro: { c: [66, 56, 74], t: 'tercio' }, espiga: { c: [162, 154, 156], t: 'espiga' },
  teja: { c: [198, 102, 58], t: 'pana' }, tul: { c: [226, 160, 164], t: 'tul' }, oro: { c: [222, 172, 82], t: 'lente' }, beren: { c: [122, 66, 130], t: 'tercio' }, piel: { c: [150, 104, 74], t: 'pelo' }, seda: { c: [64, 132, 132], t: 'raso' }, gabar: { c: [204, 186, 150], t: 'liso' }, cuadro: { c: [184, 74, 64], t: 'cuadro' } };
/* el tejido en un punto: [multiplica el color, brillo de más, cuánto responde de lado] */
function renTelaSK(t, x, v, r) { switch (t) {
  case 'raya': return Math.abs((x + 300) % 18 - 9) < 1.2 ? [1.9, 0] : [1, 0];
  case 'espiga': { const q = Math.floor((x + 300) / 14); return [((v + (q & 1 ? x : -x) + 900) % 9) < 4.5 ? 1.12 : .82, 0]; }
  case 'pana': return [Math.sin(x * .62) > 0 ? 1.1 : .78, 0];
  case 'raso': return [1, .75];
  case 'tercio': return [.86, .3];
  case 'lente': return [.8 + .5 * hsh(Math.floor(x / 5), Math.floor(v / 5)), hsh(Math.floor(x / 5) + 7, Math.floor(v / 5)) > .86 ? 1.6 : .2];
  case 'pelo': return [.72 + .5 * hsh(Math.floor(x / 3), Math.floor((v + 14 * hsh(Math.floor(x / 3), 3)) / 16)), .1];
  case 'cuadro': { const a = ((x + 600) % 56) < 26, b = ((v + 600) % 56) < 26; return [(a ? .74 : 1.06) * (b ? .74 : 1.06) * (Math.abs((x + 600) % 56 - 41) < 1.6 || Math.abs((v + 600) % 56 - 41) < 1.6 ? 1.5 : 1), 0]; }
  case 'lana': return [.93 + .14 * r, 0];
  default: return [1, .08]; } }
function renHorneaSK(w, h, cm, ax, ay, fn) { const A = new Uint32Array(w * h), S = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = fn((x + .5 - ax) * cm, (y + .5 - ay) * cm); if (!q) continue; const a = q[3] ?? 1; A[y * w + x] = renPkSK([q[0] * a, q[1] * a, q[2] * a]); S[y * w + x] = renClSK(q[4] * 128, 0, 255); } return { w, h, cm, ax, ay, A, S }; }
/* una prenda colgada, VISTA DE LADO (la manga delante), como se ve la ropa en una barra. v = 0 en la barra; hacia abajo */
function renPrendaSK(n) { return renHazSK('prenda' + n, () => { const G = [['vino', 'abrigo', 1290], ['camel', 'abrigo', 1230], ['negro', 'vestido', 1330], ['loden', 'abrigo', 1180], ['oro', 'vestido', 1370], ['espiga', 'abrigo', 1250], ['beren', 'vestido', 1300], ['marino', 'abrigo', 1140], ['crema', 'vestido', 1400], ['piel', 'abrigo', 1160], ['teja', 'abrigo', 1210], ['tul', 'vestido', 1360], ['seda', 'vestido', 1290], ['cuadro', 'abrigo', 1220]][n % 14];
    const T = REN_TELAS_SK[G[0]], ab = G[1] === 'abrigo', lar = G[2], s = n * 17.3, cm = 2.2, w = 142, h = Math.ceil((lar + 30) / cm), C = T.c;
    return renHorneaSK(w, h, cm, 71, 0, (x, v) => { if (v < 58) return null; const r = hsh(x * 3.1 + s, v * 1.7);
      /* la percha: el hombro de madera asoma por el cuello */
      const ond = N2(v * .004 + s, 3) * 16 * renClSK(v / 700), X = x - ond;
      const hb = ab ? (v < 92 ? 33 : v < 190 ? 36 + 68 * Math.pow((v - 92) / 98, .62) : 104 + 24 * Math.pow((v - 190) / lar, .8)) : v < 120 ? 10 : v < 380 ? 66 - 22 * renSuSK((v - 120) / 240) : 44 + 88 * Math.pow((v - 380) / (lar - 380), .62);
      const bor = 5 * N2(v * .02 + s, 9) + (T.t === 'pelo' ? 9 * (hsh(Math.floor(v / 5), s) - .5) : 0), dob = lar + 14 * Math.sin(X * .055 + s) - 10 * Math.abs(X / 100);
      if (Math.abs(X) > hb + bor || v > dob) { if (v < 74 && Math.abs(x) < 7) return [120, 92, 60, 1, .6]; return null; }
      const cre = renClSK((v - 260) / 700), fr = ab ? .062 : .088, fa = X * fr + 1.5 * N2(X * .012 + s, v * .0016) + s, pl = Math.sin(fa) * .62 + Math.sin(fa * 2.13 + 1.1) * .3;
      let nx = X / (hb + 8) * .62 + pl * (.18 + .62 * cre) + N2(X * .03 + s, v * .012) * .38, ao = 1 - .5 * cre * renClSK(-pl), esp = 0, c = C, tex = renTelaSK(T.t, X, v, r);
      if (ab) { /* la manga, delante del cuerpo */ const vm = 780 + (n * 37) % 90, xs = 10 * Math.sin(v * .0034 + s), hs = v < 128 ? 0 : v < 210 ? 70 * Math.sqrt(Math.max(0, 1 - Math.pow((210 - v) / 84, 2))) : 70 - 16 * renSuSK((v - 210) / (vm - 210)), m = X - xs;
        if (Math.abs(m) < hs && v < vm + 5 * Math.sin(X * .09)) { nx = m / hs * .96 + N2(X * .02 + s * 2, v * .013) * .55 * (1 - .4 * renClSK(v / 500)) + .22 * Math.sin(v * .021 + X * .05 + s) * renGaSK(v, 470, 130); ao = 1 - .42 * renGaSK(Math.abs(m) / hs, 1, .22) - (v > vm - 80 && v < vm - 74 ? .4 : 0); if (v > vm - 74) ao *= 1.08; if (Math.hypot(m + 26, (v - vm + 40)) < 8) { c = [232, 190, 104]; nx = -.1 + (m + 26) / 8; ao = 1; tex = [1, .9]; } }
        else { ao *= .8; const d = m < 0 ? -m - hs : m - hs; ao *= .5 + .5 * renClSK(d / 34); if (v > vm && v < vm + 90 && Math.abs(m) < hs) ao *= .55 + .45 * (v - vm) / 90; }
        if (v < 128 && Math.abs(X) < 30 + (v - 60) * .42) { /* el cuello, vuelto */ const u = X / (30 + (v - 60) * .42); nx = u * .9 + .1; ao = v > 122 ? .5 : 1 - .3 * renGaSK(v, 92, 7); c = [[84, 40, 48], [120, 78, 56], [232, 214, 190], [96, 70, 62]][n % 4]; tex = [n % 4 === 2 ? .8 + .4 * hsh(Math.floor(x / 4), Math.floor(v / 4)) : 1, .2]; } }
      else if (v > 330 && v < 372) { nx = X / 50; c = [C[0] * .7, C[1] * .7, C[2] * .7]; }
      if (dob - v < 9) ao *= .7; let sr = Math.pow(renClSK(nx * .92 + .1), 1.25) * 1.22 + .05; if (T.t === 'tul') sr = .42 + .5 * renClSK(nx + .4); esp = tex[1] * Math.pow(renClSK(nx * .7 + .42), 5) * 1.3; const ny = .86 + .22 * renClSK(-nx * .7);
      const mu = tex[0] * ao * ny; return [c[0] * mu, c[1] * mu, c[2] * mu, 1, sr * (.7 + .3 * ao) + esp]; }); }); }

/* una textura cualquiera de tablones en vertical: para la pared del fondo */
function renTablasSK() { return renHazSK('tablas', () => renHorneaSK(200, 400, 4, 0, 0, (x, v) => { const q = Math.floor(x / 100), u = x - q * 100, ve = N2(x * .05 + q * 9, v * .004 + q * 3) * .5 + N2(x * .25 + q * 31, v * .012) * .3, j = u < 4 || u > 96; const m = (j ? .42 : .82 + ve * .5) * (.92 + .1 * hsh(q, 5)); return [128 * m, 78 * m, 58 * m, 1, j ? .1 : u > 90 ? .5 : .24 + ve * .2]; })); }

/* =====================================================================
   3 · LA PUERTA DEL ARMARIO, por dentro. Una hoja: 1500 × 4500 cm, desde la junta (x = 0) hacia fuera; la otra es su espejo.
   ===================================================================== */
const REN_PUERTA_SK = { ANCHO: 1500, ALTO: 4500, G: 36 };
/* una moldura: m (cm hacia dentro del borde) → [alto del relieve, cuánto mira hacia fuera] */
function renMoldSK(d) { return d < 0 ? [0, 0] : d < 10 ? [1.08, .5] : d < 16 ? [.55, 0] : d < 34 ? [1.0 + .2 * Math.cos((d - 25) / 9 * 1.57), (d - 25) / -9 * .7] : d < 40 ? [.5, 0] : d < 46 ? [1.3, .3] : null; }
function renHojaSK() { return renHazSK('hoja', () => { const cm = 4, w = 375, h = 1125, P = [[190, 1330, 170, 860], [190, 1330, 1010, 2150], [190, 1330, 2300, 3300], [190, 1330, 3450, 4280]], N_ = [150, 86, 56], CL = [186, 116, 72], OR = [226, 176, 92];
  return renHorneaSK(w, h, cm, 0, h, (x, v) => { const y = -v; let c = N_, m = 1, sr = .12;
    const ve = N2(x * .012 + 3, y * .0016) * .55 + N2(x * .06 + 9, y * .004) * .35 + (hsh(Math.floor(x / 4), Math.floor(y / 60)) - .5) * .1; m = .9 + ve * .5;
    /* el canto de la junta, con su listón de latón */
    if (x < 14) return [OR[0] * .8, OR[1] * .8, OR[2] * .8, x < 4 ? 1.1 : .75, 1.4 - x * .06];
    if (x > 1440) { m *= .7; if (x < 1450) m = .4; }
    for (const [a, b, d, e] of P) { if (x < a - 0 || x > b || y < d || y > e) continue; const dx0 = x - a, dx1 = b - x, dy0 = y - d, dy1 = e - y;
      const D = Math.min(dx0, dx1, dy0, dy1), q = renMoldSK(D), lado = D === dx0 ? 'j' : D === dx1 ? 'f' : D === dy1 ? 'a' : 'b';
      if (q) { c = D > 38 ? OR : CL; m *= q[0] * (lado === 'a' ? .72 : lado === 'b' ? 1.18 : 1); sr = lado === 'f' ? .5 * Math.max(0, q[0] - .2) : lado === 'j' ? .08 : .2; break; }
      /* el tablero: raíz de nogal en espejo, con un rombo de marquetería */
      const X = x - (a + b) / 2, Y = y - (d + e) / 2, W_ = N2(Math.abs(X) * .009 + d, Y * .006) * 2 + N2(Math.abs(X) * .03, Y * .02 + d) * .8, ag = Math.sin(W_ * 7 + Math.abs(X) * .012 + Y * .01); m = .74 + .16 * ag + ve * .2; c = [156, 90, 58]; sr = .13;
      const ro = Math.abs(X) / 330 + Math.abs(Y) / ((e - d) / 2 - 130); if (Math.abs(ro - 1) < .035) { c = OR; m = .95; sr = .3; } else if (ro < .97) { m *= 1.14; const al = Math.hypot(X / 1.0, (Y + 20) / 1.15);
        /* una polilla de marquetería en el centro: dos alas y el cuerpo */
        const ax = Math.abs(X), ala = ax < 150 && Math.abs(Y - (20 + ax * .28)) < 74 * Math.sqrt(Math.max(0, 1 - Math.pow((ax - 74) / 78, 2))), ala2 = Math.hypot((ax - 52) / 50, (Y + 62) / 62) < 1; if (ax < 9 && Y > -90 && Y < 86) { c = [96, 50, 44]; m = 1; } else if (ala || ala2) { c = OR; m = .74 + .24 * Math.sin(al * .13 + ax * .04); if (Math.hypot(ax - 88, Y - 46) < 17) { c = [110, 54, 50]; m = 1; } sr = .3; } else if (Y > 84 && Y < 150 && Math.abs(ax - 8 - (Y - 84) * .5) < 4) { c = OR; m = .9; } }
      break; }
    /* las juntas de los travesaños */
    if (y < 60) m *= .6 + .3 * (y / 60); return [c[0] * m, c[1] * m, c[2] * m, 1, sr]; }); }); }

/* =====================================================================
   4 · LA BARRA, DE PERFIL (y con ella la escalera de cajones). La cámara mira a la barra de lado: la Rendija, a la derecha.
   ===================================================================== */
const REN_CAJ_SK = { N: 20, ALTO: 80, PASO: 68, XC: -1560, X1: -1100 };   /* la cómoda: 20 cajones; del peldaño i sale, hacia la izquierda, su cajón */
const renPeldSK = i => [REN_CAJ_SK.XC - (REN_CAJ_SK.N - i - .5) * REN_CAJ_SK.PASO, REN_BARRA_SK.SUELO + (i + 1) * REN_CAJ_SK.ALTO];
/* el camino de las muchachas: u 0 (al pie de la escalera) … 1 (en la barra, donde espera Gasa: x 0) → [x, alto]. Sube a saltitos, uno por cajón */
function renCaminoSK(u) { const C = REN_CAJ_SK, L1 = C.N, L2 = (0 - C.XC) / C.PASO, q = renClSK(u) * (L1 + L2); if (q >= L1) return [C.XC + (q - L1) * C.PASO, 0]; const i = Math.floor(q), f = q - i, a = i ? renPeldSK(i - 1) : [renPeldSK(0)[0] - C.PASO, REN_BARRA_SK.SUELO], b = renPeldSK(i), s = renSuSK(f); return [renMzSK(a[0], b[0], s), renMzSK(a[1], b[1], renSuSK(f * 1.35)) + 16 * Math.sin(Math.PI * f)]; }
const REN_CAJCOL_SK = [[176, 98, 62], [190, 112, 70], [160, 84, 56], [182, 104, 76]];
function renComodaPxSK(x, y) { const C = REN_CAJ_SK, Y = y - REN_BARRA_SK.SUELO, i = Math.floor(Y / C.ALTO); if (Y < 0 || i >= C.N || x > C.X1) return null; const xl = C.XC - (C.N - i) * C.PASO, v = Y - i * C.ALTO, c = REN_CAJCOL_SK[i % 4];
  const ve = .9 + N2(x * .012 + i * 7, v * .12 + i) * .34 + N2(x * .05, v * .4 + i * 3) * .16;
  if (x > C.XC) { /* el mueble: costado de tablero, con su marco */ const X = x - C.XC, an = C.X1 - C.XC, d = Math.min(X, an - X); let m = .82 * (.9 + N2(X * .02, y * .003) * .5); if (Y > C.N * C.ALTO - 14) return [214, 150, 96, 1, .5]; if (d < 34) m = 1.02; if (Math.abs(d - 36) < 3) m = .5; const yy = Y % 530; if (d > 34 && (yy < 36 || Math.abs(yy - 40) < 4)) m = yy < 36 ? 1.0 : .5; return [156 * m, 84 * m, 58 * m, 1, an - X < 12 ? 1.05 : X < 38 && X > 32 ? .5 : .16]; }
  const fr = x - xl, cu = hsh(i, 5), H_ = C.ALTO; if (fr < 0) { /* el tirador: un pomo de latón al frente del cajón */ const kx = fr + 9, ky = v - 40; if (Math.hypot(kx, ky) < 8.5) return [244, 196, 104, .72 + .4 * renClSK((ky - kx) / 12 + .5), .3]; if (fr > -5 && Math.abs(ky) < 4) return [150, 100, 60, 1, .1]; return null; }
  /* lo que asoma y se descuelga por delante: un calcetín, una bufanda, un pañuelo */
  if (i % 3 !== 1 && fr < 30 + 8 * Math.sin(v * .11 + i) && v > H_ * (.34 + .3 * cu) + 5 * Math.sin(fr * .5)) { const k = Math.floor(cu * 6), t = [[240, 226, 204], [212, 104, 116], [120, 148, 190], [232, 190, 108], [164, 98, 164], [126, 164, 132]][k], ra = (Math.floor(v / 9) & 1) && i % 2 ? .74 : 1; return [t[0] * ra, t[1] * ra, t[2] * ra, .82 + .2 * Math.sin(fr * .4 + i), .3]; }
  if (fr < 16) { /* la frente del cajón: más alta y más clara que el costado */ if (v < 4) return [58, 28, 26, 1, .02]; return [c[0] * 1.26, c[1] * 1.22, c[2] * 1.16, fr < 3 ? 1.12 : fr > 13 ? .6 : 1, .12]; }
  if (v > H_ - 8) return fr < C.PASO + 4 ? [66, 34, 38, 1, .05] : [40, 20, 24, 1, .02];                      /* la boca del cajón y, debajo del de arriba, la sombra */
  if (v > H_ - 13) return [c[0] * 1.34, c[1] * 1.28, c[2] * 1.2, 1, .7]; if (v < 7) return [48, 24, 24, 1, .02];
  if (fr < 24) { const z = (v % 18) < 9; return [c[0] * (z ? 1.16 : .6), c[1] * (z ? 1.16 : .6), c[2] * (z ? 1.16 : .6), 1, .12]; }   /* la cola de milano */
  if (Math.abs(v - 36) < 5) return Math.abs(v - 36) < 2 ? [120, 76, 48, 1, .1] : [226, 172, 96, .9, .4];         /* la guía de latón */
  const so = 1 - .5 * renClSK((v - 40) / 40) * (fr > C.PASO ? 1 : .25); return [c[0] * .78 * ve * so, c[1] * .78 * ve * so, c[2] * .78 * ve * so, 1, .2]; }
function renComodaTexSK() { return renHazSK('comoda', () => { const C = REN_CAJ_SK, cm = 2, x0 = C.XC - C.N * C.PASO - 20, w = Math.ceil((C.X1 - x0) / cm), h = C.N * C.ALTO / cm + 2; return renHorneaSK(w, h, cm, -x0 / cm, 0, (x, v) => renComodaPxSK(x, -v)); }); }

/* los que miran desde abajo: cinco siluetas de polilla, de 60 × 60 a 4 cm */
function renMironSK(n) { return renHazSK('miron' + n, () => { const s = n * 7.7, C = [[150, 104, 84], [176, 140, 92], [128, 84, 110], [120, 116, 132], [186, 150, 130]][n % 5], al = 150 + (n * 13) % 26; return renHorneaSK(46, 52, 4, 23, 52, (x, v) => { const y = -v, an = 42 + (n % 3) * 9; 
  const cab = Math.hypot(x - 5, (y - al + 16) * 1.05) < 16; if (cab) return [C[0] * .8, C[1] * .8, C[2] * .8, 1, .35 + .06 * (x - 5)]; for (const q of [6, 18]) if (y > al - 4 && y < al + 30 && Math.abs(x - q * (.6 + (y - al) * .028) - 2) < 2.6) return [C[0] * .7, C[1] * .7, C[2] * .7, 1, .7];
  const hw = an * Math.sqrt(renClSK((al - 26 - y) / 60 + .12)) * (.86 + .14 * Math.sin(y * .05)); if (y < al - 20 && Math.abs(x) < hw) { const u = x / hw; return [C[0], C[1], C[2], .78 + .16 * Math.sin(u * 9 + s) - (Math.abs(u) < .06 ? .3 : 0), renClSK(u * .9 - .1) * 1.1]; } return null; }); }); }

/* el traje del mundo entero, para una cámara */
function renPerfilSK(B, o) { const Q = REN_BARRA_SK, { rw, rh, A, S, F, P, fog, f, cx, cy } = B, e0 = renEsSK(B, Q.Z), XR = Q.XR, [SX, SY] = Q.BOMB;
  for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e0, d = XR - X; fog[x] = d < 0 ? 12 + 210 * Math.exp(d / 46) : Math.min(255, 7 + 88 * Math.exp(-d / 1000) + 150 * Math.exp(-d / 110)); }
  /* 1 · por qué rayo llega la luz a cada celda */
  for (let y = 0; y < rh; y++) { const Y = -CAM.y - (y + .5 - cy) / e0; for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e0; P[y * rw + x] = renClSK(Math.round(512 + (Y - SY) / Math.max(120, SX - X) * 430), 0, 1023); } }
  const luz = lo => x => lo * (.2 + 1.05 * Math.exp(-Math.max(0, XR - x) / 1500));
  /* 2 · la pared del fondo */
  { const T = renTablasSK(), z = Q.Z + 1750, e = renEsSK(B, z), n = new Int32Array(rw), l = new Float32Array(rw); for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e; n[x] = (Math.floor(X / T.cm) % T.w + T.w) % T.w; l[x] = luz(.42)(Math.min(X, XR)); }
    for (let y = 0; y < rh; y++) { const Y = -CAM.y - (y + .5 - cy) / e, v = (Math.floor(-Y / T.cm) % T.h + T.h) % T.h, os = renClSK(1.05 - Math.max(0, Y - 300) / 3200, .2, 1), cor = (Math.abs(((Y + 3200) % 1500) - 40) < 40); for (let x = 0; x < rw; x++) { const i = y * rw + x, a = T.A[v * T.w + n[x]], m = os * (cor ? 1.3 : .8); A[i] = renPkSK([(a & 255) * m, (a >> 8 & 255) * m, (a >> 16 & 255) * m]); S[i] = Math.min(255, T.S[v * T.w + n[x]] * l[x] * (cor ? 1.8 : 1)); F[i] = fog[x] * .85; } } }
  /* 3 · el suelo del salón, muy abajo, con la raya blanca */
  if (-CAM.y > Q.SUELO) for (let y = 0; y < rh; y++) { const dy = (y + .5 - cy); if (dy <= 0) continue; const z = CAM.z + (-CAM.y - Q.SUELO) * f / dy; if (z > Q.Z + 1750 || z < CAM.z + 40) continue; const e = f / (z - CAM.z), dz = Math.abs(z - Q.Z);
    for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e, i = y * rw + x, d = Math.max(0, XR - X), an = 20 + d * .035, ra = renClSK((an - dz) / 10 + .5), ch = ((Math.floor(X / 90) + Math.floor(z / 90)) & 1) ? 1 : .8, r = hsh(Math.floor(X / 9), Math.floor(z / 40)); A[i] = renPkSK([104 * ch, 62 * ch, 52 * ch]); S[i] = renClSK(12 + 236 * ra * (.45 + .55 * Math.exp(-d / 2500)) + 34 * Math.exp(-dz / 190) + (r > .93 ? 10 : 0), 0, 255); F[i] = renClSK(fog[x] * .55 + ra * 90, 0, 255); } }
  /* 4 · la hoja de la puerta que se aleja, en escorzo; y la que viene hacia la cámara */
  { const T = renHojaSK(), q = (XR - CAM.x) * f; if (q > 0) for (let x = 0; x < rw; x++) { const dx = x + .5 - cx; if (dx <= 0) continue; const z = CAM.z + q / dx, u = Math.abs(z - Q.Z) - Q.G; if (z > Q.Z + 1750) continue; const e = f / (z - CAM.z), rend = u < 0, lej = z > Q.Z, ut = Math.min(T.w - 1, Math.floor(Math.max(0, u) / T.cm)), fl = lej ? fog[x] * .72 : fog[x] * .7;
      for (let y = 0; y < rh; y++) { const Y = -CAM.y - (y + .5 - cy) / e - Q.SUELO; if (Y < 0) continue; const i = y * rw + x; if (rend) { A[i] = 0xff685c60; S[i] = 255; F[i] = 255; continue; } const v = T.h - 1 - Math.floor(Y / T.cm); if (v < 0) { A[i] = 0xff181018; S[i] = 0; F[i] = fl; continue; } const a = T.A[v * T.w + ut]; if (!a) continue; const br = u < 5 ? 2.4 : 1, ma = lej ? .85 : .5; A[i] = renPkSK([(a & 255) * ma, (a >> 8 & 255) * ma, (a >> 16 & 255) * ma]); S[i] = Math.min(255, T.S[v * T.w + ut] * br * (.35 + 1.1 * Math.exp(-u / 260))); F[i] = fl; } } }
  /* 5 · la ropa, por filas, de lejos a cerca */
  const barra = (y, z, r, x0, x1, br, lo) => { const e = renEsSK(B, z), Y0 = renBySK(B, y, z), Y1 = renBySK(B, y - 2 * r, z), a = Math.max(0, Math.round(renBxSK(B, x0, z))), b = Math.min(rw, Math.round(renBxSK(B, x1, z))); for (let py = Math.max(0, Math.round(Y0)); py < Math.min(rh, Math.max(Math.round(Y0) + 1, Math.round(Y1))); py++) { const n = 1 - 2 * renClSK((py + .5 - Y0) / Math.max(1, Y1 - Y0)), m = .5 + .5 * renGaSK(n, .5, .5) - (n < -.55 ? .2 : 0), sp = 1.75 * renGaSK(n, .72, .26) + .34 * renGaSK(n, -.35, .2) + .12; for (let x = a; x < b; x++) { const X = CAM.x + (x + .5 - cx) / e, i = py * rw + x, q = m * (1 + .08 * N2(X * .03, n)); A[i] = renPkSK([232 * q, 172 * q, 84 * q]); S[i] = Math.min(255, 128 * sp * lo * (.3 + 1.0 * Math.exp(-Math.max(0, XR - X) / 1400))); F[i] = fog[x] * br; } } };
  const gancho = (x, y, z, br, lo) => { const e = renEsSK(B, z), g = Math.max(1, Math.round(5 * e)), P0 = []; for (let k = 0; k <= 22; k++) { const a = Math.PI * (1.12 - k / 22 * 1.12); P0.push([x + 21 * Math.cos(a), y - 15 + 21 * Math.sin(a)]); } P0.push([x + 14, y - 38], [x + 3, y - 48], [x, y - 72]); for (let k = 0; k + 1 < P0.length; k++) { const a = P0[k], b = P0[k + 1], n = Math.max(1, Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) * e)); for (let j = 0; j <= n; j++) { const X = renMzSK(a[0], b[0], j / n), Y = renMzSK(a[1], b[1], j / n), bx = Math.round(renBxSK(B, X, z)), by = Math.round(renBySK(B, Y, z)); for (let q = 0; q < g; q++) for (let p = 0; p < g; p++) { const xx = bx + p, yy = by + q; if (xx < 0 || yy < 0 || xx >= rw || yy >= rh) continue; const i = yy * rw + xx; A[i] = p === g - 1 ? 0xffdce4ec : 0xff8a8f9c; S[i] = p === g - 1 ? 220 * lo : 60 * lo; F[i] = fog[xx] * br; } } } };
  const fila = (y, z, x0, x1, paso, sem, br, lo, am, hueco) => { barra(y, z, 13, x0 - 80, x1 + 60, br, lo); const r = mulberry32(sem); let x = x1; const L = []; let k = 0; while (x > x0) { let n = Math.floor(r() * 14); while (L.slice(-4).some(q => q[1] === n)) n = (n + 5) % 14; L.push([x, n, r() < .5]); x -= paso * (.84 + .36 * r()); if (hueco && k++ % hueco[0] === hueco[0] - 1) x -= hueco[1] * (.6 + r()); }
    for (const [X, n, fl] of L) { if (renBxSK(B, X + 170, z) < 0 || renBxSK(B, X - 170, z) > rw) continue; gancho(X, y, z, br, lo); renCartaSK(B, renPrendaSK(n), X, y, z, { luz: luz(lo), am, br, flip: false }); } };
  fila(1590, Q.Z + 1350, -3700, 1130, 236, 31, .78, .5, .72);
  fila(-300, Q.Z + 1150, -3700, 1120, 230, 12, .74, .62, .8);
  fila(-175, Q.Z + 560, -3700, 1060, 262, 7, .56, .95, .9, [4, 260]);
  /* 6 · los que miran, abajo */
  if (-CAM.y > Q.SUELO) { const r = mulberry32(411), L = []; for (let i = 0; i < 46; i++) { const lado = i & 1 ? 1 : -1; L.push([-1000 + 2050 * r(), Q.Z + lado * (120 + 420 * r() * r()), i]); } L.sort((a, b) => b[1] - a[1]); for (const [x, z, i] of L) renCartaSK(B, renMironSK(i), x, Q.SUELO, z, { luz: luz(1.1), br: .5, am: .8 }); }
  /* 7 · la cómoda */
  if (renBxSK(B, REN_CAJ_SK.X1, Q.Z) > 0) { const C = REN_CAJ_SK; renCartaSK(B, renComodaTexSK(), 0, 0, Q.Z + 12, { luz: luz(1.5), am: 1.7, br: .45 }); }
  /* 8 · la barra y lo que cuelga de ella */
  { const r = mulberry32(5), L = []; let x = -230; while (x > REN_CAJ_SK.X1 + 120) { L.push([x, Math.floor(r() * 14)]); x -= 205 * (.86 + .3 * r()); } for (const [X, n] of L) if (renBxSK(B, X + 170, Q.Z) > 0 && renBxSK(B, X - 170, Q.Z) < rw) renCartaSK(B, renPrendaSK(n), X, 0, Q.Z + 2, { luz: luz(1.15), br: .34 }); barra(0, Q.Z, Q.R, REN_CAJ_SK.X1, XR, .3, 1.1); for (const [X] of L) gancho(X, 0, Q.Z, .3, 1); } }

/* la luz de un cuadro: el rayo k (0…1023) y la zona l (0: antes de los que bailan; 1…31: detrás de ellos, a su sombra). o: { t, xc, pies, alto, sombra 0…1, velo 0…1, xv, tono, tono0, k } */
function renLuzPerfilSK(o) { const L = renLutsSK(), Q = REN_BARRA_SK, [SX, SY] = Q.BOMB, t = o.t, sl = (x, y) => 512 + (y - SY) / Math.max(120, SX - x) * 430, a0 = sl(o.xc, o.pies + 4), a1 = sl(o.xc, o.pies + (o.alto ?? 158)), v = o.velo, v0 = sl(o.xv, o.pies - 40 - 160 * v), v1 = sl(o.xv, o.pies + 60 + 620 * v), p = 4, K = o.k;
  for (let k = 0; k < REN_NK_SK; k++) { const rayo = K * (1 + .4 * N2(k * .034, t * .11) + .3 * N2(k * .11 + 50, t * .23) + .12 * N2(k * .37 + 9, 4)), so = o.sombra * renClSK((k - a0) / p + .5) * renClSK((a1 - k) / p + .5), co = v > .001 ? renClSK((k - v0) / 14) * renClSK((v1 - k) / (10 + 30 * v)) * renClSK(v * 3) : 0, cu = v * .7;
    for (let l = 0; l < REN_NL_SK; l++) { const i = l << 10 | k, q = cu * .5 + (co + (1 - co) * cu - cu * .5) * Math.min(1, l / 8), s = rayo * (1 - so * Math.max(0, l - 8) / 23 * .62); for (let c = 0; c < 3; c++) (c ? c > 1 ? L.b : L.g : L.r)[i] = 256 * s * renMzSK(o.tono0[c], o.tono[c], q) / 255; } }
  return L; }

/* ---------- los dos, muy pequeños, a la escala del búfer: para los planos en que SKI mide menos de un palmo ---------- */
/* [cx, cy]: los pies, en celdas; e: celdas por cm; ang: el giro; luz [r, g, b] 0…1,5 de la derecha; o: { alas 0…1 (abiertas), quieta, solo: 'ski' | 'gasa', pie 0…1 (el pie de Gasa en el aire), rev 0…1 (reverencia), cae } */
function renDosSK(B, t, cx, cy, e, ang, luz, o = {}) { ang += Math.PI; const { rw, rh, o: O } = B, C = renCurvaSK(), ca = Math.cos(ang), sa = Math.sin(ang), R = o.solo ? 0 : 25, xs = o.solo === 'gasa' ? 1e4 : R * ca, xg = o.solo === 'ski' ? 1e4 : -R * ca, zs = sa, ps = Math.sin(ang * 3), sway = 7 * Math.cos(ang + .7), al = .55 + .45 * (o.alas ?? .7), W1 = Math.ceil(125 * e), H1 = Math.ceil(205 * e), rev = o.rev || 0, bal = o.solo ? 0 : 2.4 * Math.abs(ps);
  const sil = (x, y) => { /* 1 SKI · 2 Gasa · 3 ala · 0 nada */ let g = 0; const X = x - xs, Y = y - bal, G = x - xg, YG = y - bal;
    const ski = () => { const ix = X - rev * renClSK((Y - 78) / 80) * 44, hy = 143 - rev * 34; if (Math.hypot(ix - 2 * ca, (Y - hy) * .92) < 13.5) return true; if (Y > hy && Y < hy + 19 && Math.abs(ix + 3 * ca) < (hy + 19 - Y) * .55) return true; if (Y > 14 && Y < 132 - rev * 26) { const u = (132 - Y) / 118, hw = 15 + 21 * Math.pow(u, .8) + 2 * Math.sin(Y * .2 + t * 3), c = -sway * u * u * 1.5; if (Math.abs(ix - c) < hw) return true; } if (Y >= 0 && Y <= 16 && (Math.abs(X - 9 - 4 * ps) < 6 || Math.abs(X + 9 - 4 * ps) < 6)) return true; return false; };
    const gas = () => { if (Math.hypot(G, (YG - 118) * .95) < 12) return true; if (YG > 96 && YG < 110 && Math.abs(G) < 14) return true; if (YG > 6 && YG < 100) { const u = (100 - YG) / 94, hw = 9 + 20 * u * u + 3 * u * Math.sin(ang * 2 + YG * .08); if (Math.abs(G + sway * u * .8) < hw) return true; } if (YG >= -2 && YG < 9 && Math.abs(G - 5 * ps) < 4) return true; for (const s of [-1, 1]) if (YG > 126 && YG < 158) { const q = (YG - 126) / 32, xx = s * (4 + 27 * Math.pow(q, 1.5)); if (Math.abs(G - xx) < 1.5 + (Math.floor(YG / 3.2) & 1 ? 5.5 * Math.sin(q * 3.1) : 0)) return true; } return false; };
    const ala = () => { const y0 = YG - 98, ab = al * (.62 + .38 * Math.abs(sa)); for (const s of [-1, 1]) { const u = s * G / (ab * (s * ca < 0 ? 1.15 : 1 - .8 * Math.abs(ca))); if (u < 0 || u > 78) continue; const top = 14 + 30 * Math.sin(u / 78 * 2.4), bot = -86 + 58 * Math.pow(u / 78, 1.6) + 5 * Math.sin(u * .22 + t); if (y0 < top && y0 > bot) { const n = Math.abs(Math.sin(Math.atan2(y0 + 20, u + 6) * 7)); return n < .16 ? 4 : 3; } } return 0; };
    const b = xs < 1e3 && ski(), h = xg < 1e3 && gas(); if (b && h) return zs > 0 ? 2 : 1; if (b) return 1; if (h) return 2; return xg < 1e3 ? ala() : 0; };
  const x0 = Math.round(cx - W1), y1 = Math.round(cy), w = W1 * 2 + 1, G = new Uint8Array((w + 2) * (H1 + 2)); for (let j = 0; j <= H1; j++) for (let i = 0; i < w; i++) G[(j + 1) * (w + 2) + i + 1] = sil((x0 + i + .5 - cx) / e, (j + .2) / e);
  const T_ = v => renClSK(v * 255, 0, 2047) | 0; for (let j = 0; j <= H1; j++) for (let i = 0; i < w; i++) { const k = (j + 1) * (w + 2) + i + 1, g = G[k]; if (!g) continue; const x = x0 + i, y = y1 - 1 - j; if (x < 0 || y < 0 || x >= rw || y >= rh) continue; const q = y * rw + x, der = G[k + 1], arr = G[k + w + 2]; let r;
    if (g === 1) { const fi = der !== 1 && der !== 2 ? 1.15 : arr === 0 ? .4 : 0; r = [.07 + fi * luz[0], .05 + fi * luz[1], .1 + fi * luz[2]]; if (fi < .1 && !((i + j) % 5)) r[2] += .05; }
    else if (g === 2) { const fi = der !== 2 && der !== 1 ? 1.4 : arr === 0 ? .7 : .34; r = [.16 + fi * luz[0], .13 + fi * luz[1], .2 + fi * luz[2]]; }
    else { const b = O[q], m = g === 4 ? .3 : .62, l = g === 4 ? .5 : der === 0 ? 1.1 : .44; O[q] = (255 << 24 | Math.min(255, (b >> 16 & 255) * m + 255 * l * luz[2] * .72) << 16 | Math.min(255, (b >> 8 & 255) * m + 255 * l * luz[1] * .68) << 8 | Math.min(255, (b & 255) * m + 255 * l * luz[0] * .72)) >>> 0; continue; }
    O[q] = (255 << 24 | C[T_(r[2])] << 16 | C[T_(r[1])] << 8 | C[T_(r[0])]) >>> 0; } }
/* ---------- el velo, visto de perfil y de lejos: sale de la bota y se abre como un paraguas de cristal ahumado, por delante y por encima de los dos ---------- */
function renVeloPerfilSK(B, t, u, xc, pies, e, tono, luz) { if (u < .01) return; const { rw, rh, o: O } = B, ux = renSuSK(u * 1.3), rx = 40 + 66 * ux, ry = 70 + 165 * ux, X0 = xc - 14, Y0 = pies + 20 + 128 * ux, a0 = -1.32, a1 = a0 + 3.75 * renSuSK(u), bx = X => renBxSK(B, X, REN_BARRA_SK.Z), x0 = Math.max(0, Math.floor(bx(X0 - rx * 1.5))), x1 = Math.min(rw - 1, Math.ceil(bx(X0 + rx * 1.1))), y0 = Math.max(0, Math.floor(renBySK(B, Y0 + ry * 1.2, REN_BARRA_SK.Z))), y1 = Math.min(rh - 1, Math.ceil(renBySK(B, pies - 14, REN_BARRA_SK.Z)));
  for (let y = y0; y <= y1; y++) { const Y = -CAM.y - (y + .5 - B.cy) / e - Y0; for (let x = x0; x <= x1; x++) { const X = CAM.x + (x + .5 - B.cx) / e - X0, an = Math.atan2(Y / ry, X / rx), r = Math.hypot(X / rx, Y / ry), q = (an - a0) / 3.75; if (an < a0 || an > a1) continue;
    const w = (an - a0) / (a1 - a0), punta = Math.pow(renClSK((1 - w) * 3.2), .6), pie = .3 + .7 * renClSK(w * 4), on = .035 * Math.sin(an * 7 - t * 1.1) + .02 * Math.sin(an * 13 + t * .7), re = 1 + on, ri = 1 - (.72 + .05 * Math.sin(an * 5 + t * .6)) * punta * pie + on; if (r > re || r < ri) continue;
    const s = (r - ri) / Math.max(.001, re - ri), fi = Math.pow(s, 14), hi = 0, pl = Math.abs(Math.sin(an * 9 + 1.6 * Math.sin(s * 2.6 + t * .5) - t * .35)), ner = pl > .975 ? .4 : 0, i = y * rw + x, p = O[i], op = (.24 + .42 * s * s + .14 * (1 - pl) * s) * (.5 + .5 * punta) + .5 * renClSK(1 - w * 5), l = (fi * .95 + hi + ner * s) * (.4 + .6 * punta), irs = .5 + .5 * Math.sin(an * 3 + s * 4 - t * .4);
    const T = k => Math.min(255, (p >> (k * 8) & 255) * (1 - op) + [40, 18, 58][k] * op * .8 + 255 * op * .42 * luz[k] * s + l * 255 * renMzSK([.72, .5, .98][k], luz[k], .35 + .4 * irs)); O[i] = (255 << 24 | T(2) << 16 | T(1) << 8 | T(0)) >>> 0; } } }
/* el polvo que flota dentro de la luz: motas en el plano de la barra y algo por delante y por detrás */
function renPolvoSK(B, t, n, luz, zonaX, k, sem = 0) { const { rw, rh, o: O, F } = B; if (k < .02) return; for (let i = 0; i < n; i++) { const a = hsh(i, 1 + sem), b = hsh(i, 2 + sem), c = hsh(i, 3 + sem), z = REN_BARRA_SK.Z - 260 + 700 * c, e = renEsSK(B, z), an = rw / e + 200, al = rh / e + 200, m = (v, w) => ((v % w) + w) % w, X = m(a * an - t * (5 + 9 * c) + 16 * Math.sin(t * .4 + i) - CAM.x, an) - an / 2, Y = m(b * al + t * (2.5 + 4 * a) + 12 * Math.sin(t * .31 + i * 2) + CAM.y, al) - al / 2, x = Math.round(B.cx + X * e), y = Math.round(B.cy - Y * e); if (x < 0 || y < 0 || x >= rw || y >= rh) continue; const q = y * rw + x, br = k * (F[q] / 150) * (.35 + .65 * Math.pow(Math.abs(Math.sin(t * (.5 + a) + i * 3)), 2)) * (hsh(i, 9) > .85 ? 1.5 : .8); if (br < .06) continue; const p = O[q]; O[q] = (255 << 24 | Math.min(255, (p >> 16 & 255) + 150 * br * luz[2]) << 16 | Math.min(255, (p >> 8 & 255) + 150 * br * luz[1]) << 8 | Math.min(255, (p & 255) + 150 * br * luz[0])) >>> 0; } }

/* =====================================================================
   5 · LOS ENCUADRES
   ===================================================================== */
const renEncSK = (x, alto, ancho, o = {}) => { const Z = o.z ?? REN_BARRA_SK.Z, zoom = o.zoom ?? 1, d = 1155 * zoom * ancho / (16 / 9 * 1000); return { x, y: -alto, z: Z - d, zoom, tx: o.tx ?? 0, ty: o.ty ?? 0 }; };
const REN_ENC_SK = {
  perfil: { ref: renEncSK(660, 150, 1400, { ty: 60 }), gran: renEncSK(-300, -560, 4200), velo: renEncSK(560, 210, 2100, { ty: 60 }), medio: renEncSK(1000, 100, 620, { ty: 40 }), borde: renEncSK(1130, 95, 470, { ty: 20 }), bajo: renEncSK(820, -260, 1250, { ty: 300 }), inicio: renEncSK(170, 105, 760, { ty: 40 }), muchachas: renEncSK(-60, 110, 1000, { ty: 40 }), vuelta: renEncSK(800, 110, 900, { ty: 40 }), caida: renEncSK(300, -330, 1500, { ty: -40 }) },
  cajones: { general: renEncSK(-1700, -700, 3300), medio: renEncSK(-2300, -950, 900), arriba: renEncSK(-1300, 40, 1100), pie: renEncSK(-2950, -1330, 1000, { ty: 60 }) } };
/* la zona de luz de una columna: 0 delante de ellos; hasta 8, el velo entra; de 8 a 31, su sombra, que se deshace con la distancia (d: cm por detrás) */
const renColSK = d => d < -46 ? 0 : d < 0 ? Math.round((d + 46) / 46 * 8) : 8 + Math.round(23 * renClSK(d / 40) * Math.exp(-d / 1500));
/* lo que se ve sin la Rendija: penumbra morada, o las velas del salón que llegan hasta arriba */
const renAmbSK = (va, rd) => { const q = 1 - renClSK(rd * 1.6); return [.16 + .72 * va + .08 * q, .108 + .5 * va + .1 * q, .19 + .28 * va + .22 * q]; };
function renCamSK(a, b, u) { if (!b) return a; const o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'tx', 'ty']) o[k] = renMzSK(a[k], b[k], u); return o; }

/* =====================================================================
   6 · LO QUE SE LLAMA
   ===================================================================== */
function renBarraSK(put_, t, o = {}) { const Q = REN_BARRA_SK, B = renBufSK('perfil'), cl = renClaveSK('p'); if (B.clave !== cl) { renPerfilSK(B, o); B.clave = cl; }
  const b = o.pareja === null ? null : barraSK(t), xc = o.xc ?? (b ? renXSK(b.s) : -9999), rd = o.rendija ?? rendijaSK(t), ve = o.velo ?? veloSK(t), va = o.velas ?? velasSK(t), tono = o.tono ?? tonoLuzSK(t), pies = o.pies ?? 0, xv = Math.min(xc + 62, Q.XR - 24), e = renEsSK(B, Q.Z), bc = renBxSK(B, xc, Q.Z);
  for (let x = 0; x < B.rw; x++) B.col[x] = renColSK((bc - x) / e);
  const L = renLuzPerfilSK({ t, xc, pies, alto: o.altoC, sombra: o.sombra ?? (b ? 1 : 0), velo: ve, xv, tono, tono0: [246, 250, 255], k: 1.2 * Math.pow(rd, .7) }), amb = o.amb || renAmbSK(va, rd);
  renEnciendeSK(B, amb, L, [renMzSK(.86, 1, ve), renMzSK(.92, 1, ve), renMzSK(1.12, 1, ve)]); const tl = tono.map((v, i) => renMzSK([246, 250, 255][i], v, ve) / 255 * Math.pow(rd, .7));
  if (o.lejos && (b || o.xc !== undefined)) renDosSK(B, t, bc, renBySK(B, pies, Q.Z), e, b ? b.ang : 0, tl, { alas: .8, ...(o.lejos === true ? {} : o.lejos) });
  if (ve > .01 && o.veloLejos !== false && (o.lejos || o.veloLejos)) renVeloPerfilSK(B, t, ve, xc, pies, e, tono, tl);
  renPolvoSK(B, t, o.motas ?? 170, tl, 0, Math.pow(rd, .6)); put_ ? put_(CAM.z + 60000, () => renPegaSK(B)) : renPegaSK(B); const gi = b ? b.ang : 0, k = Math.pow(rd, .7), tc = tl.map(v => v * 255 / Math.max(.01, k)), X = b ? xc : 600;
  return renSaleSK(put_, t, o, { B, xc, tono: tl, sitios: { ski: [X - 24 * Math.cos(gi), Q.Z - 20 * Math.sin(gi), pies], gasa: [X + 24 * Math.cos(gi), Q.Z + 20 * Math.sin(gi), pies], centro: [X, Q.Z, pies], inicio: [0, Q.Z, 0], borde: [Q.X1, Q.Z, 0], velo: [xv, Q.Z - 10, pies + 90], muchachas: [-90, -190, -290, -390].map(x => [x, Q.Z, 0]) },
    opcSK: (x, z, e = {}) => ({ ...renOpcSK(k * (.55 + .45 * Math.exp(-Math.max(0, Q.XR - x) / 900)), tc, .62), ...e }), pareja: (e = {}) => renParejaSK(put_, t, X, Q.Z, gi, tc, k * (.55 + .45 * Math.exp(-Math.max(0, Q.XR - X) / 900)), false, { y: pies, ...e }), fin: () => {} }); }
/* los dos de verdad (damParejaSK, de K19, con ski11SK), en su sitio, con el giro y la luz de aquí. e: lo de damParejaSK (anim, ski, ella, sep…) */
function renParejaSK(put_, t, x, z, ang, col, k, detras, e) { return typeof damParejaSK === 'function' ? damParejaSK(put_ || put, t, 'gasa', x, z, { ang, luzSKI: renOpcSK(k, col, detras ? .45 : .36, detras), luzElla: { ala: .75, ...renOpcSK(k, col, .68, detras) }, ...e }) : null; }
function renCajonesSK(put_, t, o = {}) { return renBarraSK(put_, t, { pareja: null, sombra: 0, ...o }); }

/* =====================================================================
   7 · UN GABÁN DE FRENTE (con sus solapas, botones y mangas): los bastidores de la vista hacia la luz y la pared por la que trepa SKI. v = 0 en la barra
   ===================================================================== */
const REN_FRENTES_SK = [['camel', 0], ['vino', 1], ['marino', 0], ['loden', 2], ['espiga', 1], ['beren', 0], ['piel', 1], ['crema', 2]];
function renGabanPtSK(n, x, v) { const [nt, tip] = REN_FRENTES_SK[n % 8], T = REN_TELAS_SK[nt], C = T.c, s = n * 23.7, LAR = 1300, ax = Math.abs(x), sg = x < 0 ? -1 : 1, r = hsh(x * 2.7 + s, v * 1.3); if (v < 60) return null;
  const cu = v < 78 ? 0 : v < 112 ? 52 : 0, hom = 48 + 160 * Math.pow(renClSK((v - 84) / 62), .72), hb = v < 84 ? 0 : v < 146 ? hom : v < 560 ? 208 - 30 * renSuSK((v - 200) / 360) : 178 + 84 * Math.pow((v - 560) / 740, .8), dob = LAR + 10 * Math.sin(x * .03 + s) + 8 * Math.cos(x / 262 * 1.5);
  let c = C, nx, ao = 1, tex = renTelaSK(T.t, x, v, r), esp = 0;
  /* las mangas */
  const u = (v - 118) / 720, xs = 206 - 26 * renClSK((236 - v) / 102) + 34 * u - 16 * Math.sin(u * 3) + 4 * sg, hs = v < 134 ? 0 : v < 236 ? 56 * Math.pow(Math.max(0, 1 - Math.pow((236 - v) / 102, 2)), .72) : 56 - 12 * renSuSK((v - 236) / 560), m = ax - xs, vm = 838 + 6 * sg;
  if (hs > 0 && Math.abs(m) < hs && v < vm + 3 * Math.sin(x * .1)) { nx = m / hs * sg * .95 + N2(x * .018 + s, v * .012) * .7 + .3 * Math.sin(v * .03 + m * .04 + s) * renGaSK(v, 500, 120); ao = 1 - .45 * renGaSK(Math.abs(m) / hs, 1, .24); if (v > vm - 92) { ao *= v < vm - 86 ? .5 : 1.07; for (let k = 0; k < 3; k++) if (Math.hypot(m + 22, v - vm + 22 + k * 24) < 7.5) { c = [240, 200, 116]; ao = 1; nx = (m + 22) / 7; tex = [1, .9]; } } }
  else { if (v > dob || ax > hb) { return ax < 9 && v < 84 ? [150, 108, 70, 1, .5] : v > 78 && v < 128 && ax < 200 && Math.abs(v - 92 - ax * .2) < 8 ? [150, 108, 70, 1, .5] : null; }
    /* el cuerpo: pliegues que se abren hacia el dobladillo */
    const cre = renClSK((v - 520) / 620), X = x / (hb / 210), pl = Math.sin(X * .055 + 1.2 * N2(X * .012 + s, v * .0014) + s) * .7 + Math.sin(X * .13 + s) * .25; nx = x / hb * .5 + pl * (.08 + .7 * cre) + N2(x * .016 + s, v * .006) * .5; ao = 1 - .45 * cre * renClSK(-pl); const dm = Math.abs(Math.abs(ax - xs) - hs); if (v < vm && ax < xs) ao *= .55 + .45 * renClSK((xs - hs - ax) / 26);
    /* la abertura, las solapas y el cuello */
    const ov = v < 500 ? 46 * Math.pow(1 - (v - 60) / 440, .8) : 0, lp = v < 250 ? ov + 26 + 74 * Math.pow(renClSK((v - 78) / 172), .8) : v < 512 ? ov + 100 * Math.pow(1 - (v - 250) / 262, .72) : 0, muesca = tip !== 2 && v > 196 && v < 214 && ax > lp - 44 + (v - 196) * .9;
    if (ax < ov) { const f = Math.sin(v * .06 + x * .1); c = tip === 1 ? [232, 220, 204] : [110, 46, 62]; nx = x / 46 * .8 + f * .2; ao = .45 + .3 * renClSK((v - 90) / 240); tex = [1, .4]; if (v < 128) c = [150, 108, 70]; }
    else if (ax < lp && !muesca) { const w = (ax - ov) / Math.max(8, lp - ov); nx = sg * (.75 * w - .1) + .12; ao = 1.06 - .28 * renGaSK(w, 0, .16); if (lp - ax < 4) ao *= 1.18; if (v < 200 && tip === 0) { c = [96, 48, 54]; tex = [1, .3]; } if (tip === 2) { c = [250, 236, 214]; tex = [.7 + .5 * hsh(Math.floor(x / 5), Math.floor(v / 6)), .1]; } }
    else if (ax < lp + 14 && v < 512) ao *= .62;
    if (v > 500 && Math.abs(x - 26) < 3) ao *= .42; else if (v > 500 && x > 8 && x < 26) ao *= 1.08;
    for (const vb of [560, 690, 820, 950]) { const d = Math.hypot(x + 8, v - vb); if (d < 17) { c = tip === 1 ? [60, 40, 48] : [236, 194, 112]; nx = (x + 8) / 17; ao = d > 14 ? .7 : (Math.abs(Math.abs(x + 8) - 4.5) < 2.2 && Math.abs(Math.abs(v - vb) - 4.5) < 2.2) ? .3 : 1.05; tex = [1, .9]; } else if (d < 24 && v > vb) ao *= .7; }
    if (ax > 74 && ax < 166) { const q = v - 770 - (ax - 74) * .08; if (q > 0 && q < 44) { ao *= q < 4 ? .55 : 1.08; } else if (q >= 44 && q < 56) ao *= .55; }
    if (x > 66 && x < 128 && v > 356 && v < 372) ao *= v < 360 ? .5 : 1.1; if (tip === 1 && x > 74 && x < 120 && v > 326 && v < 358 && v > 330 + Math.abs(((x - 74) % 24) - 12)) { c = [246, 238, 226]; ao = 1; nx = .3; } }
  if (dob - v < 14 && v > 900) ao *= .8; const sr = (Math.pow(renClSK(nx * .9 + .12), 1.25) * 1.15 + .06) * (.65 + .35 * ao); esp = tex[1] * Math.pow(renClSK(nx * .7 + .4), 5) * 1.2; const mu = tex[0] * ao * (.88 + .2 * renClSK(-nx * .6)); return [c[0] * mu, c[1] * mu, c[2] * mu, 1, sr + esp]; }
const renGabanSK = (n, cm = 2.8) => renHazSK('gaban' + n + '_' + cm, () => renHorneaSK(Math.ceil(620 / cm), Math.ceil(1325 / cm), cm, 310 / cm, 0, (x, v) => renGabanPtSK(n, x, v)));

/* =====================================================================
   8 · LA BARRA HACIA LA LUZ (desde detrás de ellos). x = 0 es la barra; se va hacia el fondo; la Rendija, de frente, en z 2000. s = 0 → z 700 · s = 1 → z 1900
   ===================================================================== */
const REN_FONDO_SK = { Z0: 700, Z1: 1900, ZP: 2000, BOMB: 240 }, renZSK = s => renMzSK(REN_FONDO_SK.Z0, REN_FONDO_SK.Z1, s);
function renFondoSK(B, o) { const Q = REN_FONDO_SK, { rw, rh, A, S, F, P, f, cx, cy, col } = B, eP = renEsSK(B, Q.ZP), T = renHojaSK(), SU = REN_BARRA_SK.SUELO; col.fill(0);
  const fog = (X, Y) => Math.min(255, 4 + 250 * Math.exp(-Math.pow(Math.abs(X) / 46, .8)) + 74 * Math.exp(-Math.abs(X) / 330) * (.55 + .45 * Math.exp(-Math.abs(Y - Q.BOMB) / 900)) + 60 * Math.exp(-Math.hypot(X, (Y - Q.BOMB) * .8) / 420)); B.fog2 = fog;
  for (let y = 0; y < rh; y++) { const Y = -CAM.y - (y + .5 - cy) / eP; for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / eP, i = y * rw + x, r = Math.hypot(X, Y - Q.BOMB); P[i] = Math.min(31, Math.floor(r / 34)) << 10 | (Math.round((Math.atan2(Y - Q.BOMB, X) / 6.28319 + 1) * 1024) & 1023);
    const ax = Math.abs(X), yy = Y - SU; F[i] = fog(X, Y); if (ax < 18) { A[i] = 0xff685c60; S[i] = 255; F[i] = 255; continue; } if (yy < 0) { A[i] = 0xff201018; S[i] = 0; continue; }
    const ut = Math.floor((ax - 18) / T.cm), v = T.h - 1 - Math.floor(yy / T.cm); if (ut >= T.w || v < 0) { A[i] = 0xff1c1218; S[i] = 0; continue; } const a = T.A[v * T.w + ut], q = .75; A[i] = renPkSK([(a & 255) * q, (a >> 8 & 255) * q, (a >> 16 & 255) * q]); S[i] = Math.min(255, T.S[v * T.w + ut] * (.25 + 1.6 * Math.exp(-ax / 90) + .5 * Math.exp(-ax / 500))); } }
  /* el suelo, con la alfombra de luz que viene hacia nosotros */
  if (-CAM.y > SU) for (let y = 0; y < rh; y++) { const dy = y + .5 - cy; if (dy <= 0) continue; const z = CAM.z + (-CAM.y - SU) * f / dy; if (z > Q.ZP || z < CAM.z + 40) continue; const e = f / (z - CAM.z), an = 20 + (Q.ZP - z) * .05; for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e, i = y * rw + x, ax = Math.abs(X); if (ax > 1500) { A[i] = 0xff140c12; S[i] = 0; F[i] = 3; continue; } const ra = renClSK((an - ax) / 14 + .5), ch = ((Math.floor(X / 90) + Math.floor(z / 90)) & 1) ? 1 : .78; A[i] = renPkSK([110 * ch, 64 * ch, 54 * ch]); S[i] = 14 + 230 * ra + 44 * Math.exp(-ax / 160); F[i] = Math.min(255, 60 * Math.exp(-ax / 330) + 90 * ra); } }
  { const r = mulberry32(977), L = []; for (let i = 0; i < 40; i++) { const lado = i & 1 ? 1 : -1; L.push([lado * (130 + 620 * r() * r()), 600 + 1300 * r(), i]); } L.sort((a, b) => b[1] - a[1]); for (const [x, z, i] of L) { if (z < CAM.z + 60) continue; B.fog.fill(26); renCartaSK(B, renMironSK(i), x, SU, z, { flip: x > 0, br: 1, am: .7, luz: () => .9 }); } }
  /* los bastidores: gabanes de frente en dos barras a los lados, y otra fila arriba */
  const L = []; { let k = 0; for (let z = 1880; z > CAM.z + 90; z -= 205) for (const l of [-1, 1]) { k++; L.push([l * (560 + 24 * hsh(k, 3)), -30, z, (k * 5 + (k >> 3)) % 8, l]); if (z > 500) L.push([l * (640 + 30 * hsh(k, 8)), 1480, z + 60, (k * 3 + 1 + (k >> 2)) % 8, l]); } } L.sort((a, b) => b[2] - a[2]);
  for (const [x, y, z, n, l] of L) { const e = renEsSK(B, z), d = (Q.ZP - z) / 1300, lejos = Math.exp(-d * .9); for (let i = 0; i < rw; i++) { const X = CAM.x + (i + .5 - cx) / e; B.fog[i] = 5 + 80 * lejos * Math.exp(-Math.max(0, Math.abs(X) - 250) / 260); }
    const cz = 1; renCartaSK(B, renGabanSK(n), x, y, z, { flip: l > 0, br: cz, am: .62 + .2 * (1 - lejos), luz: X => (.25 + .95 * lejos) * Math.exp(-Math.max(0, Math.abs(X) - 280) / 190) }); renFierroSK(B, x, y, z); }
  /* la barra: un tubo de latón que se va hasta la luz; por el lomo le corre la Rendija reflejada */
  if (-CAM.y > 0) { const y0 = renBySK(B, 0, Q.ZP); for (let y = Math.max(0, Math.floor(y0)); y < rh; y++) { const dy = y + .5 - cy, z = CAM.z + (-CAM.y) * f / dy; if (!(z > CAM.z + 20) || z > Q.ZP + 4) continue; const e = f / (z - CAM.z), xc = cx + (0 - CAM.x) * e, hw = 15 * e, a = Math.max(0, Math.round(xc - hw)), b = Math.min(rw, Math.max(a + 1, Math.round(xc + hw))); for (let x = a; x < b; x++) { const u = (x + .5 - xc) / hw, i = y * rw + x, m = .34 + .66 * Math.sqrt(Math.max(0, 1 - u * u)), re = renGaSK(u, 0, .3), q = m * (1 + .06 * N2(z * .02, u * 2)); A[i] = renPkSK([232 * q, 168 * q, 82 * q]); S[i] = Math.min(255, 20 + 225 * re + 70 * renGaSK(Math.abs(u), .82, .12)); F[i] = 26 + 120 * Math.exp(-(Q.ZP - z) / 420); } } } }
/* el gancho de una percha y el trozo de barra que lo sostiene, visto de frente */
function renFierroSK(B, x, y, z) { const e = renEsSK(B, z), bx = Math.round(renBxSK(B, x, z)), y0 = Math.round(renBySK(B, y + 10, z)), y1 = Math.round(renBySK(B, y - 66, z)), g = Math.max(1, Math.round(6 * e)); for (let yy = Math.max(0, y0); yy < Math.min(B.rh, y1); yy++) for (let p = 0; p < g; p++) { const xx = bx + p; if (xx < 0 || xx >= B.rw) continue; const i = yy * B.rw + xx; B.A[i] = 0xff8a8f9c; B.S[i] = 120; } }
function renLuzFondoSK(o) { const L = renLutsSK(), t = o.t, v = o.velo; for (let k = 0; k < REN_NK_SK; k++) { const a = k / 1024 * 6.28319, ca = Math.cos(a), sa = Math.sin(a), rayo = o.k * (1 + .5 * N2(ca * 5 + 20, sa * 5 + t * .1) + .34 * N2(ca * 14 + 40, sa * 14 - t * .16) + .16 * N2(ca * 40, sa * 40));
    for (let l = 0; l < REN_NL_SK; l++) { const i = l << 10 | k, q = v > .001 ? renClSK(v * 2.6 - l / 31 * 1.5 + .25) * renClSK(v * 4) : 0, rr = 1 + (rayo / o.k - 1) * renClSK(l / 7), s = o.k * rr; for (let c = 0; c < 3; c++) (c ? c > 1 ? L.b : L.g : L.r)[i] = 256 * s * renMzSK(o.tono0[c], o.tono[c], q) / 255; } } return L; }
function renHaciaSK(put_, t, o = {}) { const Q = REN_FONDO_SK, B = renBufSK('fondo'), cl = renClaveSK('f'); if (B.clave !== cl) { renFondoSK(B, o); B.clave = cl; } const b = o.pareja === null ? null : barraSK(t), z = renZSK(b ? b.s : 0), rd = Math.pow(o.rendija ?? rendijaSK(t), .7), ve = o.velo ?? veloSK(t), va = o.velas ?? velasSK(t), tono = o.tono ?? tonoLuzSK(t), tl = tono.map((v, i) => renMzSK([246, 250, 255][i], v, ve) / 255 * rd);
  renEnciendeSK(B, o.amb || renAmbSK(va, rd), renLuzFondoSK({ t, velo: ve, tono, tono0: [246, 250, 255], k: 1.15 * rd }), [renMzSK(.9, 1, ve), renMzSK(.93, 1, ve), renMzSK(1.1, 1, ve)]);
  /* su sombra, que corre por el lomo de la barra hacia la cámara */
  if (b && -CAM.y > 0) { const zc = z; for (let y = 0; y < B.rh; y++) { const dy = y + .5 - B.cy; if (dy <= 0) continue; const zz = CAM.z + (-CAM.y) * B.f / dy; if (zz > zc || zz < CAM.z + 20) continue; const e = B.f / (zz - CAM.z), hw = 15 * e, xc = B.cx - CAM.x * e, d = (zc - zz) / 700, w = 6 * Math.cos(b.ang); for (let x = Math.max(0, Math.round(xc - hw)); x < Math.min(B.rw, Math.round(xc + hw)); x++) { const k = 1 - .62 * Math.exp(-d) * renGaSK((x - xc) / e, w * .5, 12), i = y * B.rw + x, p = B.o[i]; B.o[i] = (255 << 24 | (p >> 16 & 255) * k << 16 | (p >> 8 & 255) * k << 8 | (p & 255) * k) >>> 0; } } }
  const e = renEsSK(B, z), cx = renBxSK(B, 0, z), cy = renBySK(B, 0, z); if (o.lejos && b) renDosSK(B, t, cx, cy, e, b.ang + Math.PI / 2, tl, { alas: 1, contra: 1, ...(o.lejos === true ? {} : o.lejos) });
  if (ve > .01 && (o.lejos || o.veloLejos) && o.veloLejos !== false) renVeloFrenteSK(B, t, ve, cx, cy, e, tl);
  renPolvoSK(B, t, o.motas ?? 150, tl, 0, rd * 1.2, 40); const pega = () => renPegaSK(B); put_ ? put_(CAM.z + 60000, pega) : pega(); const gi = b ? b.ang : 0;
  return renSaleSK(put_, t, o, { B, xc: 0, z, tono: tl, sitios: { ski: [22 * Math.sin(gi), z - 20 * Math.cos(gi), 0], gasa: [-22 * Math.sin(gi), z + 20 * Math.cos(gi), 0], centro: [0, z, 0] }, opcSK: (x, zz, e = {}) => ({ ...renOpcSK(rd, tl.map(v => v * 255 / Math.max(.01, rd)), .68, true), ...e }), pareja: (e = {}) => renParejaSK(put_, t, 0, z, gi + Math.PI / 2, tl.map(v => v * 255 / Math.max(.01, rd)), rd, true, e), fin: () => {} }); }
/* el velo, desde detrás de ellos: dos hojas de cristal ahumado que se abren a los lados de la luz, como unas alas */
function renVeloFrenteSK(B, t, u, cx, cy, e, luz) { const { rw, rh, o: O } = B, R = (60 + 250 * renSuSK(u)) * e, yc = cy - (60 + 90 * renSuSK(u)) * e, x0 = Math.max(0, Math.floor(cx - R * 1.32)), x1 = Math.min(rw - 1, Math.ceil(cx + R * 1.32)), y0 = Math.max(0, Math.floor(yc - R * 1.1)), y1 = Math.min(rh - 1, Math.ceil(yc + R * .36)), am = .35 + 1.12 * renSuSK(u * 1.2), n = 512, k1 = Math.min(1, u * 2), SN = renHazSK('seno', () => Float32Array.from({ length: 1024 }, (_, i) => Math.sin(i / 1024 * TAU))), sn = v => SN[Math.floor(v * 162.9747) & 1023];
  /* lo que solo depende del ángulo, una vez por cuadro */
  const bo = new Float32Array(n + 1), ca = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const aa = Math.abs(i / n * 2 - 1), an = (i / n * 2 - 1) * am; bo[i] = (1.25 - .3 * aa * aa) * (1 + .03 * Math.sin(an * 9 + t) + .02 * Math.sin(an * 17 - t * .8)); ca[i] = Math.pow(aa, 26) * .6; }
  const f1 = [0, 1, 2].map(k => [44, 18, 62][k] * .7), lz = luz.map(v => 255 * .3 * v), c0 = [.74, .52, .98];
  for (let y = y0; y <= y1; y++) { const Y = (yc - y - .5) / R + .3; for (let x = x0; x <= x1; x++) { const X = (x + .5 - cx) / R, r2 = X * X + Y * Y; if (r2 > 1.75) continue; const an = Math.atan2(X, Y); if (an > am || an < -am) continue; const q = Math.round((an / am + 1) * .5 * n), r = Math.sqrt(r2); if (r > bo[q]) continue;
    const s = r / bo[q], i = y * rw + x, p = O[i], pl = Math.abs(sn(an * 6.5 + .8 * sn(s * 3 + t * .4) + 100)), s4 = s * s * s * s, s16 = s4 * s4 * s4 * s4, op = (.3 + .16 * (1 - pl)) * k1 * renClSK(s * 5), l = (s16 * s4 * .8 + ca[q] * renClSK(s * 3) + (pl > .998 ? .3 * s : 0)) * k1 * 255, ir = .3 + .25 * (1 + sn(an * 4 + s * 3 - t * .4 + 100)), m = 1 - op, d = op * (1 - s * .6);
    const v0 = (p & 255) * m + f1[0] * op + lz[0] * d + l * (c0[0] + (luz[0] - c0[0]) * ir), v1 = (p >> 8 & 255) * m + f1[1] * op + lz[1] * d + l * (c0[1] + (luz[1] - c0[1]) * ir), v2 = (p >> 16 & 255) * m + f1[2] * op + lz[2] * d + l * (c0[2] + (luz[2] - c0[2]) * ir);
    O[i] = (255 << 24 | (v2 > 255 ? 255 : v2) << 16 | (v1 > 255 ? 255 : v1) << 8 | (v0 > 255 ? 255 : v0)) >>> 0; } } }
Object.assign(REN_ENC_SK, { hacia: { general: { x: 0, y: -330, z: -700, zoom: 1, tx: 0, ty: -60 }, medio: { x: 0, y: -175, z: 900, zoom: 1, tx: 0, ty: 60 }, borde: { x: 0, y: -120, z: 1440, zoom: 1, tx: 0, ty: 50 }, bajo: { x: 60, y: -26, z: 1250, zoom: 1, tx: 0, ty: 260 } } });

/* =====================================================================
   9 · LA PUERTA, DE FRENTE: el fondo del salón
   ===================================================================== */
/* las dos hojas en un lienzo (a 4 cm por celda), con la junta en el medio. modo: 'claro' (como a mediodía, para el mapa de luzAmbSK) · 'velas' y 'rendija' (con la luz ya puesta) */
function renPuertaTexSK(modo) { return renHazSK('puerta_' + modo, () => { const T = renHojaSK(), c = mk(T.w, T.h), g = c.getContext('2d'), im = g.createImageData(T.w, T.h), d = im.data, C = renCurvaSK(); for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { const i = y * T.w + x, a = T.A[i], s = T.S[i] / 128, u = x * T.cm, al = (T.h - y) * T.cm; let q;
    if (modo === 'velas') { const v = .2 + .74 * Math.exp(-al / 1500) + .12 * Math.exp(-Math.pow((al - 1100) / 700, 2)); q = [v * 1.12, v * .8, v * .6]; } else if (modo === 'rendija') { const l = s * 1.7 * (Math.exp(-u / 150) + .22 * Math.exp(-u / 900)), v = .2 + .1 * Math.exp(-al / 1200); q = [v * .8 + l, v * .66 + l, v * 1.15 + l]; } else { const v = .92 + .16 * s; q = [v, v, v]; }
    d[i * 4] = Math.min(255, (a & 255) * q[0]); d[i * 4 + 1] = Math.min(255, (a >> 8 & 255) * q[1]); d[i * 4 + 2] = Math.min(255, (a >> 16 & 255) * q[2]); d[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); return c; }); }
function renPuertaSK(put_, t, o = {}) { const x = o.x ?? 0, z = o.z ?? 4000, y0 = o.y0 ?? 0, rd = renClSK(o.rendija ?? rendijaSK(t)), an = (o.ancho ?? 60) * rd, modo = o.modo || 'claro', pon = (zz, f) => put_ ? put_(zz, f) : f(), con = o.luz !== false && typeof luzRendijaSK === 'function'; if (z - CAM.z < 40) return { an, x, z };
  const c = renPuertaTexSK(modo), P = REN_PUERTA_SK, tie = o.tiembla ? Math.sin(t * 61) * o.tiembla : 0;
  pon(o.zs ?? z + 1, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const a = toPx(PJ(x, -y0, z)), s = PS(z) * U, hw = an / 2 * s, w = P.ANCHO * s, h = P.ALTO * s, xi = Math.round(a[0] - hw + tie * s), xd = Math.round(a[0] + hw + tie * s), y = Math.round(a[1] - h); ctx.imageSmoothingEnabled = P.ANCHO * s < c.width * 1.6;
    if (rd > .002) { ctx.fillStyle = modo === 'claro' && con ? '#fff' : 'rgb(' + tonoLuzSK(t).map(v => Math.round(renMzSK(255, v, veloSK(t)))).join() + ')'; ctx.fillRect(Math.min(xi, xd - 1) - 1, y, Math.max(1, xd - xi) + 2, Math.ceil(h)); }
    ctx.drawImage(c, xd, y, Math.ceil(w), Math.ceil(h)); ctx.translate(xi, 0); ctx.scale(-1, 1); ctx.drawImage(c, 0, y, Math.ceil(w), Math.ceil(h)); ctx.restore(); T0(); });
  let luz = null; if (rd > .004) { if (con) luz = luzRendijaSK(put_, t, { vista: 'frente', x, z, y0, on: rd, ancho: o.ancho ?? 60, ...(o.opcLuz || {}) }); else if (o.raya) pon(z - 2, () => { const A = toPx(PJ(x - an / 2, -y0, z)), B_ = toPx(PJ(x + an / 2, -y0, z)), zc = CAM.z + 40, ab = an / 2 + (z - zc) * .035, C = toPx(PJ(x + ab, -y0, zc)), D = toPx(PJ(x - ab, -y0, zc)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(248,250,255,.92)'; ctx.beginPath(); for (const p of [A, B_, C, D]) ctx.lineTo(p[0], p[1]); ctx.fill(); ctx.restore(); T0(); }); }
  return { an, x, z, luz }; }

/* =====================================================================
   10 · LA SUBIDA POR EL GABÁN. El gabán, de frente y claro, cuelga de la barra (alto 0); la Rendija, a la derecha. SKI sube por la manga, la solapa y el cuello
   ===================================================================== */
const REN_TREPA_SK = { Z: 1000, LUZ: [900, 40], CAM_: [[236, -835], [226, -600], [205, -330], [186, -178], [112, -214], [72, -128], [40, -60], [14, 0]], N_: ['puno', 'codo', 'brazo', 'hombro', 'solapa', 'cuello', 'gancho', 'barra'] };
/* u 0 (el puño de la manga) … 1 (de pie en la barra) → { x, alto, dir, tramo } */
function renTrepaCaminoSK(u) { const P = REN_TREPA_SK.CAM_, L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const q = renClSK(u) * L[L.length - 1]; let i = 1; while (i < P.length - 1 && L[i] < q) i++; const f = (q - L[i - 1]) / (L[i] - L[i - 1]); return { x: renMzSK(P[i - 1][0], P[i][0], f), alto: renMzSK(P[i - 1][1], P[i][1], f), dir: P[i][0] < P[i - 1][0] - 30 ? -1 : 1, tramo: REN_TREPA_SK.N_[i] }; }
const renGabanCercaSK = n => renHazSK('gabanC' + n, () => renHorneaSK(390, 830, 1.6, 195, 0, (x, v) => renGabanPtSK(n, x, v)));
function renTrepaHaceSK(B, n) { const { rw, rh, A, S, F, P, fog, cx, cy, col } = B, Q = REN_TREPA_SK, e0 = renEsSK(B, Q.Z), [SX, SY] = Q.LUZ; col.fill(0);
  for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e0; fog[x] = Math.min(255, 10 + 90 * Math.exp(-Math.max(0, SX - X) / 420)); }
  for (let y = 0; y < rh; y++) { const Y = -CAM.y - (y + .5 - cy) / e0; for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e0, i = y * rw + x; P[i] = renClSK(Math.round(512 + (Y - SY) / Math.max(120, SX - X) * 430), 0, 1023); } }
  { const T = renTablasSK(), z = Q.Z + 1900, e = renEsSK(B, z); for (let y = 0; y < rh; y++) { const Y = -CAM.y - (y + .5 - cy) / e, v = (Math.floor(-Y / T.cm) % T.h + T.h) % T.h; for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e, u = (Math.floor(X / T.cm) % T.w + T.w) % T.w, i = y * rw + x, a = T.A[v * T.w + u]; A[i] = renPkSK([(a & 255) * .6, (a >> 8 & 255) * .55, (a >> 16 & 255) * .7]); S[i] = T.S[v * T.w + u] * .35 * Math.exp(-Math.max(0, SX - X) / 1500); F[i] = fog[x] * .9; } } }
  const L = X => .25 + 1.05 * Math.exp(-Math.max(0, SX - 250 - X) / 700);
  for (const [z, d, am, br] of [[Q.Z + 900, 520, .42, .75], [Q.Z + 330, 560, .6, .5]]) for (let k = -4; k <= 4; k++) { if (!k && z < Q.Z + 500) continue; const X = k * d + (z > Q.Z + 500 ? 240 : 0); renCartaSK(B, renGabanSK((k * 3 + 26 + (z > Q.Z + 500 ? 1 : 0)) % 8), X, 0, z, { am, br, luz: x => L(x) * am * 1.1 }); renFierroSK(B, X, 0, z); }
  { const e = renEsSK(B, Q.Z), pinta = (z, r, br) => { const e = renEsSK(B, z), a = Math.max(0, Math.floor(renBySK(B, 0, z))), b = Math.min(rh, Math.ceil(renBySK(B, -2 * r, z))); for (let y = a; y < b; y++) { const n = 1 - 2 * renClSK((y + .5 - renBySK(B, 0, z)) / (2 * r * e)), m = .5 + .5 * renGaSK(n, .5, .5), sp = 1.5 * renGaSK(n, .72, .26) + .3 * renGaSK(n, -.35, .2) + .1; for (let x = 0; x < rw; x++) { const X = CAM.x + (x + .5 - cx) / e, i = y * rw + x; A[i] = renPkSK([232 * m, 172 * m, 84 * m]); S[i] = Math.min(255, 128 * sp * L(X)); F[i] = fog[x] * br; } } };
    pinta(Q.Z + 330, 13, .5); fog.fill(6); renCartaSK(B, renGabanCercaSK(n), 0, 0, Q.Z, { am: 1.12, br: 1, luz: L }); pinta(Q.Z, 15, .4);
    /* el gancho, de frente: sube del cuello y abraza la barra */
    for (let v = 24; v < 86; v += .4 / e) for (let k = -4 * e; k < 4 * e; k++) { const x = Math.round(renBxSK(B, 0, Q.Z) + k), y = Math.round(renBySK(B, -v, Q.Z)); if (x >= 0 && y >= 0 && x < rw && y < rh) { const i = y * rw + x; A[i] = k > 1.5 * e ? 0xffe4ecf2 : 0xff8a8f9c; S[i] = k > 1.5 * e ? 220 : 60; } } } }
function renTrepaSK(put_, t, o = {}) { const n = o.gaban ?? 0, B = renBufSK('trepa'), cl = renClaveSK('t' + n); if (B.clave !== cl) { renTrepaHaceSK(B, n); B.clave = cl; } const rd = Math.pow(o.rendija ?? rendijaSK(t), .7), va = o.velas ?? velasSK(t), w = [246, 250, 255];
  renEnciendeSK(B, o.amb || renAmbSK(va, rd).map((v, i) => v + [.12, .11, .13][i]), renLuzPerfilSK({ t, xc: -9999, pies: 0, sombra: 0, velo: 0, xv: 0, tono: w, tono0: w, k: 1.1 * rd }), [.86, .92, 1.12]); renPolvoSK(B, t, o.motas ?? 90, w.map(v => v / 255 * rd), 0, rd, 70);
  if (put_) put_(CAM.z + 60000, () => renPegaSK(B)); else renPegaSK(B); const c = REN_TREPA_SK, D = { B, camino: renTrepaCaminoSK, sitios: Object.fromEntries(c.N_.map((k, i) => [k, [c.CAM_[i][0], c.Z - 14, c.CAM_[i][1]]])), opcSK: (x, z, e = {}) => ({ ...renOpcSK(rd, w, .35), ...e }), fin: () => {} }; return renSaleSK(put_, t, o, D); }

/* =====================================================================
   11 · LO DE FUERA. El borde de la Rendija (z 1000) y, detrás, una habitación inmensa a oscuras con una bombilla colgada de un cable
   ===================================================================== */
const REN_FUERA_SK = { Z: 1000, BOMB: [0, 300, 3600], X: 3600, SUELO: -1700, TECHO: 4300, FONDO: 8200, R: 95 };
function renFueraPtSK(X, Y, z, cara) { const Q = REN_FUERA_SK;
  if (cara === 'suelo') { const q = Math.floor((X + 9000) / 260), u = (X + 9000) - q * 260, j = u < 9 || ((z + q * 977) % 2100) < 14, m = (j ? .4 : .8 + .24 * N2(X * .02 + q * 7, z * .002)) * (.86 + .2 * hsh(q, 4)), al = Math.hypot((X - 200) / 1500, (z - 4300) / 1250); if (al < 1) { const f = al > .93 ? [214, 176, 128] : al > .86 ? [96, 40, 54] : Math.sin(al * 40) > .3 ? [150, 66, 70] : [124, 50, 62]; return [...f, .7]; } return [126 * m, 86 * m, 66 * m, .75]; }
  if (cara === 'techo') return [70, 60, 74, .35];
  if (cara === 'lado') { const q = Math.floor(z / 420) & 1; return Y < -900 ? [104, 84, 84, .5] : [q ? 96 : 84, q ? 78 : 66, q ? 104 : 92, .5]; }
  /* la pared del fondo: papel de rayas, zócalo, una ventana altísima con la noche detrás y una cama */
  const wx = X + 1500, wy = Y - 1150; if (Math.abs(wx) < 760 && Math.abs(wy) < 1350) { const m = Math.abs(wx) > 690 || Math.abs(wy) > 1280 || Math.abs(wx) < 26 || Math.abs(wy + 200) < 26; if (m) return [170, 150, 140, .8]; const es = hsh(Math.floor(X / 26), Math.floor(Y / 26)) > .9965 ? 1 : 0; return [22 + 110 * es, 34 + 110 * es, 84 + 100 * es, 0, 1]; }
  if (Math.abs(wx) < 1180 && Math.abs(wy - 60) < 1560) { const f = .7 + .3 * Math.sin(X * .035 + 1.5 * Math.sin(Y * .001)); if (Math.abs(wx) > 760) return [150 * f, 70 * f, 84 * f, .8]; }
  if (X > 700 && X < 3300 && Y < -640) { const h = Y + 1700; if (X > 3080 || X < 860) return h < 1060 ? [112, 66, 50, .9] : [84, 70, 92, .5]; if (h > 330 && h < 800 + 60 * Math.sin((X - 900) * .0035)) { const p = (Math.floor((X - 860) / 170) + Math.floor(h / 150)) & 3; const c = [[178, 92, 86], [212, 178, 134], [96, 110, 150], [150, 120, 80]][p]; return [...c, .85]; } if (h < 330) return h > 270 ? [100, 58, 46, .8] : [30, 22, 30, .3]; }
  if (Y < -1520) return [140, 118, 108, .7]; const q = Math.floor((X + 9000) / 150) & 1; return [q ? 116 : 100, q ? 92 : 78, q ? 122 : 108, .55]; }
function renFueraHaceSK(B, o) { const Q = REN_FUERA_SK, { rw, rh, A, S, F, P, f, cx, cy, col } = B, [bx, by, bz] = Q.BOMB, eb = renEsSK(B, bz), px = renBxSK(B, bx, bz), py = renBySK(B, by, bz), eR = renEsSK(B, Q.Z), hw = (o.hueco ?? 18), marco = o.marco !== false && Q.Z - CAM.z > 12, T = renHojaSK(); col.fill(0);
  for (let y = 0; y < rh; y++) { const dy = -(y + .5 - cy) / f; for (let x = 0; x < rw; x++) { const i = y * rw + x, dx = (x + .5 - cx) / f, D = Math.hypot(x + .5 - px, y + .5 - py) / eb; P[i] = Math.min(1023, Math.floor(Math.sqrt(D) * 14)); 
      if (marco) { const X = CAM.x + dx * (Q.Z - CAM.z), u = Math.abs(X) - hw; if (u > 0) { const Y = -CAM.y + dy * (Q.Z - CAM.z), v = T.h - 1 - Math.floor((Y + 1600) / T.cm), a = T.A[renClSK(v, 0, T.h - 1) * T.w + Math.min(T.w - 1, Math.floor(u / T.cm))], m = u < 3 ? .8 : .26; A[i] = renPkSK([(a & 255) * m, (a >> 8 & 255) * m, (a >> 16 & 255) * m]); S[i] = u < 1.6 ? 255 : u < 3 ? 120 : 26 * Math.exp(-u / 9); F[i] = 46 * Math.exp(-u / 5); continue; } }
      let z = Q.FONDO, cara = 'fondo', k = (z - CAM.z); const ks = dy < 0 ? (Q.SUELO + CAM.y) / dy : 1e9, kt = dy > 0 ? (Q.TECHO + CAM.y) / dy : 1e9, kl = dx > 0 ? (Q.X - CAM.x) / dx : dx < 0 ? (-Q.X - CAM.x) / dx : 1e9; if (ks < k) { k = ks; cara = 'suelo'; } if (kt < k) { k = kt; cara = 'techo'; } if (kl < k) { k = kl; cara = 'lado'; }
      z = CAM.z + k; const X = CAM.x + dx * k, Y = -CAM.y + dy * k, c = renFueraPtSK(X, Y, z, cara), r = Math.hypot(X - bx, Y - by, z - bz); A[i] = renPkSK(c); S[i] = Math.min(255, 255 * c[3] * 2.1 / (1 + Math.pow(r / 1900, 2.4)) * (cara === 'suelo' ? .55 + 900 / (r + 600) : .8)); if (c[4]) S[i] = 0; F[i] = c[4] ? 120 : 200; } }
  /* el cable */ const g = Math.max(1, Math.round(9 * eb)); for (let y = 0; y < py - Q.R * 1.9 * eb; y++) for (let k = 0; k < g; k++) { const x = Math.round(px - g / 2 + k + 1.2 * Math.sin(y * .01)); if (y >= 0 && y < rh && x >= 0 && x < rw) { const i = Math.floor(y) * rw + x; if (marco && Math.abs(CAM.x + (x + .5 - cx) / eR) > hw) continue; A[i] = 0xff241c22; S[i] = k ? 30 : 190; } } }
function renFueraSK(put_, t, o = {}) { const Q = REN_FUERA_SK, B = renBufSK('fuera'), cl = renClaveSK('u' + (o.hueco ?? '') + (o.marco === false)); if (B.clave !== cl) { renFueraHaceSK(B, o); B.clave = cl; } const ve = renClSK(o.velo ?? veloSK(t)), rd = o.rendija ?? 1, L = renLutsSK(), tono = o.tono ?? tonoLuzSK(t), w = [250, 252, 255], par = 1 + .015 * N2(t * 7, 1) + .02 * N2(t * 1.3, 5), sv = renSuSK(ve);
  /* sin velo, el resplandor se lo come todo; con velo, se recoge alrededor del cristal y la habitación aparece */
  for (let k = 0; k < REN_NK_SK; k++) { const D = Math.pow(k / 14, 2), am = tono.map((v, i) => v * [1, .9, .62][i]), ce = (9 * Math.exp(-D / 340) + 2.6 * Math.exp(-D / 1500) + .55) * rd, su = (1.5 * Math.exp(-D / 105) + .42 * Math.exp(-D / 420) + .1 * Math.exp(-D / 1500)) * rd * par, q = Math.pow(1 - sv, 2.2) * ce + sv * su; for (let c = 0; c < 3; c++) (c ? c > 1 ? L.b : L.g : L.r)[k] = 256 * q * renMzSK(w[c], am[c], sv) / 255; }
  renEnciendeSK(B, [.1 + .07 * sv, .08 + .03 * sv, .16 + .08 * sv], L, [1.05, 1.05, 1.05]);
  /* la bombilla: el cristal, el casquillo y el hilo */
  { const { rw, rh, o: O } = B, eb = renEsSK(B, Q.BOMB[2]), px = renBxSK(B, Q.BOMB[0], Q.BOMB[2]), py = renBySK(B, Q.BOMB[1], Q.BOMB[2]), R = Q.R, C = renCurvaSK(), eR = renEsSK(B, Q.Z), hw = o.hueco ?? 18, marco = o.marco !== false && Q.Z - CAM.z > 12, hilo = [], T_ = v => C[renClSK(v * 255, 0, 2047) | 0]; for (let i = 0; i <= 60; i++) { const u = i / 60; hilo.push([-30 + 60 * u, 6 + 15 * Math.sin(u * Math.PI) + 5.5 * Math.sin(u * TAU * 5)]); }
    /* la forma no cambia con la cámara quieta: de cada celda, qué es (casquillo o cristal) y a qué distancia del hilo está */
    if (B.bombi !== B.clave) { B.bombi = B.clave; const L = B.bom = []; const de = (X, Y) => { let m = 1e9; for (let i = 0; i < 60; i++) { const a = hilo[i], b = hilo[i + 1], vx = b[0] - a[0], vy = b[1] - a[1], s = renClSK(((X - a[0]) * vx + (Y - a[1]) * vy) / (vx * vx + vy * vy)), d = Math.hypot(X - a[0] - vx * s, Y - a[1] - vy * s); if (d < m) m = d; } return m; };
      for (let y = Math.max(0, Math.floor(py - R * 2.1 * eb)); y < Math.min(rh, py + R * 1.1 * eb); y++) for (let x = Math.max(0, Math.floor(px - R * 1.1 * eb)); x < Math.min(rw, px + R * 1.1 * eb); x++) { if (marco && Math.abs(CAM.x + (x + .5 - B.cx) / eR) > hw) continue; const X = (x + .5 - px) / eb, Y = (py - y - .5) / eb, r = Math.hypot(X, Y), cu = Y > 0 ? Math.max(34, R * Math.sqrt(Math.max(0, 1 - Math.pow(Y / (R * 1.35), 2)))) : 0;
        if (Y >= 120 && Y < 186 && Math.abs(X) < 36 - (Y > 172 ? (Y - 172) * 1.4 : 0)) L.push(y * rw + x, -(.55 + .5 * renClSK(1 - Math.abs(X + 10) / 40)) * (Math.floor(Y / 11) & 1 ? .72 : 1.1), 0);
        else if (r < R || (Y > 0 && Y < 128 && Math.abs(X) < cu)) { const b = Y > 0 ? renClSK((cu - Math.abs(X)) / 20) : renClSK((R - r) / 20), dh = de(X, Y), da = Y > 16 && Y < 124 ? Math.abs(Math.abs(X) - (30 - (Y - 6) * .16)) : 99; const nu = Math.exp(-Math.min(dh, da + 7) / 26) * .95 + 5 * Math.exp(-Math.pow(dh / 2.4, 2)) + .5 * Math.exp(-Math.pow(da / 1.6, 2)), br = .55 * renGaSK(r, R * .78, 5) * (Math.abs(Math.atan2(Y, X) - 2.35) < .42 ? 1 : 0); L.push(y * rw + x, nu, (.5 + .5 * Math.exp(-r / 60)) * .8 + (1 - b) * .5 + br); } } }
    const L_ = B.bom, k1 = Math.pow(1 - sv, 1.1), am = [tono[0] / 255, tono[1] / 255 * .92, tono[2] / 255 * .7]; for (let j = 0; j < L_.length; j += 3) { const i = L_[j], nu = L_[j + 1], base = L_[j + 2], p = O[i]; let v = 0; for (let k = 2; k >= 0; k--) { const pk = p >> k * 8 & 255, c = nu < 0 ? -nu * [.62, .5, .36][k] : pk / 510 + base * am[k] + nu * par * renMzSK(am[k], 1, renClSK(nu / 5)); v = v << 8 | Math.min(255, Math.round(T_(c) * (1 - k1) + pk * k1)); } O[i] = (255 << 24 | v) >>> 0; } }
  if (put_) put_(CAM.z + 60000, () => renPegaSK(B)); else renPegaSK(B); const tl = tono.map((v, i) => renMzSK(w[i], v, ve) / 255); return renSaleSK(put_, t, o, { B, sitios: { ski: [44, Q.Z - 30, 0], gasa: [-44, Q.Z - 26, 0] }, opcSK: (x, z, e = {}) => ({ ...renOpcSK(1, tl.map(v => v * 255), .75, true), ...e }), fin: () => {} }); }

/* =====================================================================
   12 · LO COMÚN: cómo se encienden los personajes aquí arriba, y la salida
   ===================================================================== */
/* casi en silueta y con el filo encendido por la derecha (o por los dos lados, si la luz está detrás). k: cuánta luz; os: cuánto se oscurece */
const renOpcSK = (k, col, os = .6, detras = false) => { const c = col.map(Math.round), q = renClSK(k); return { luz: q > .03 ? [{ col: [26, 18, 44], a: renClSK(os * (.35 + .65 * q)), modo: 'multiply' }] : [{ col: [40, 32, 66], a: .72, modo: 'multiply' }], borde: q < .03 ? [] : detras ? [{ col: c, a: .9 * q, lado: 'der', fuera: true }, { col: c, a: .9 * q, lado: 'izq', fuera: true }, { col: c, a: .7 * q, lado: 'arriba', fuera: true }] : [{ col: c, a: .5 * q, lado: 'arribaDer', fuera: true }, { col: c, a: q, lado: 'der', grosor: 2, fuera: true }], trasluz: Math.round(q * 15) / 16, trasCol: c }; };
function renSaleSK(put_, t, o, D) { if (o.luz !== false && typeof luzAmbSK === 'function') luzAmbSK('horneado'); if (o.items) { o.items(put_ || put, t, D); flush(); D.fin(); } return D; }
Object.assign(REN_ENC_SK, {
  trepa: { general: { x: 40, y: 560, z: 1000 - 1155 * 1.35, zoom: 1, tx: 0, ty: 0 }, manga: { x: 150, y: 600, z: 1000 - 1155 * .5, zoom: 1, tx: 0, ty: 0 }, hombro: { x: 130, y: 250, z: 1000 - 1155 * .5, zoom: 1, tx: 0, ty: 0 }, solapa: { x: 90, y: 200, z: 1000 - 1155 * .36, zoom: 1, tx: 0, ty: 0 }, cuello: { x: 40, y: 30, z: 1000 - 1155 * .42, zoom: 1, tx: 0, ty: 60 } },
  fuera: { pareja: { x: 0, y: -105, z: 560, zoom: 1, tx: 0, ty: 0 }, borde: { x: 0, y: -105, z: 925, zoom: 1, tx: 0, ty: 0 }, general: { x: 0, y: -110, z: 960, zoom: .8, tx: 0, ty: 0 }, bombilla: { x: 0, y: -300, z: 2700, zoom: 1.6, tx: 0, ty: 0 }, hilo: { x: 0, y: -310, z: 2700, zoom: 3.6, tx: 0, ty: 0 } } });

/* =====================================================================
   13 · LA CARGA
   ===================================================================== */
LOAD_SK.push(['Colgando los abrigos…', () => { for (let i = 0; i < 7; i++) renPrendaSK(i); }], ['Colgando los vestidos…', () => { for (let i = 7; i < 14; i++) renPrendaSK(i); }],
  ['Cerrando el armario…', () => { renHojaSK(); renPuertaTexSK('claro'); renTablasSK(); renComodaTexSK(); for (let i = 0; i < 15; i++) renMironSK(i); }], ['Cepillando un gabán…', () => { for (let i = 0; i < 8; i++) renGabanSK(i); renGabanCercaSK(0); renCurvaSK(); renTejidoSK(); }]);
