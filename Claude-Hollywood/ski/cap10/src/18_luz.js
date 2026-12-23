/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» · LA LUZ (agente L1) · prefijo luz / LUZ_
   De noche y se lee todo. Un mapa pequeño (320 px de ancho) multiplica el cuadro entero: el ambiente azul más las manchas de luz. Antes, otro
   mapa le quita el COLOR a lo que la lumbre no toca. Encima, el aire encendido alrededor de cada foco.

   CÓMO SE USA (en cada cuadro, dentro de la escena; 99_pelicula.js ya llama a luzEmpiezaSK y luzCierraSK):
     camSet(…); lightsBegin(); T0();
     luzNocheSK('ventisca');                                  // o { amb: [r, g, b], k, color }
     luzLumbreSK(...R_FAROL, t);                              // ANTES de pintar a los personajes, para que luzActorSK la vea
     …decorado…  luzVentiscaSK(put, t, { dir: -1 });
     const R = ski10SK(put, t, x, z, { ...skiEstadoSK(t), ...luzActorSK(x, z, t), anim: … });
     luzCaraSK(R, t);                                         // R = lo que devuelve ski10SK
     flush(); lightsComp(1);
   DOS REGLAS. 1) Aquí la y es ALTURA EN cm HACIA ARRIBA (0 = suelo), como R.farol, R.cara o R.mano; no la y del motor, que va hacia abajo.
   2) LOS DECORADOS SE PINTAN CLAROS, como en una tarde nublada (la nieve del suelo, sobre 215–235, y el blanco puro solo en los
   cantos: así los copos se ven encima; rojos y verdes de verdad): la noche la pone este módulo. Lo que
   se pinta ya oscuro se oscurece dos veces. Un interior con la luz horneada pone luzNocheSK('horneado'): no se multiplica, solo se va el color.
   ===================================================================== */
const LUZ_AMB_SK = {
  noche: [86, 112, 176],       // la noche de siempre, fuera
  ventisca: [98, 120, 170],    // más lechosa: el aire lleno de nieve
  bahia: [76, 104, 168],       // la bahía helada: la más honda, para que el farol y el rayo manden
  estrellas: [84, 110, 180],   // el rompeolas: despejado y sereno
  interior: [112, 114, 144],   // dentro, sin luz horneada
  horneado: [255, 255, 255],   // la luz ya está en el decorado
};
const LUZ_COL_SK = { lumbre: [255, 176, 84], calor: [255, 212, 144], ascua: [255, 232, 190], faro: [255, 240, 198], ventana: [255, 204, 126], frio: [178, 204, 248] };
const LUZ_SK = { t: 0, on: false, amb: null, cielo: 1, hz: 0, vin: 0, color: 1, nivel: null, F: [], H: [], B: [], dest: 0, C: {}, tab: null };
const luzClSK = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), luzSuSK = u => { u = luzClSK(u); return u * u * (3 - 2 * u); }, luzMzSK = (a, b, u) => a + (b - a) * u;
const luzHSK = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
function luzLzSK(n, w, h) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); let c = LUZ_SK.C[n]; if (!c || c.width !== w || c.height !== h) { c = LUZ_SK.C[n] = mk(w, h); c.g = c.getContext('2d'); } const g = c.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; return c; }
const luzDivSK = () => Math.max(4, W / 320, H / 320);

/* ---------- el cuadro ---------- */
function luzEmpiezaSK(t) { const S = LUZ_SK; S.t = t; S.on = false; S.amb = null; S.color = 1; S.nivel = null; S.F.length = 0; S.H.length = 0; S.B.length = 0; S.dest = 0; }
/* cuánto color queda fuera de la luz. Es colorSK(t), salvo mientras el rayo barre la bahía por primera vez: ahí el color lo lleva el rayo */
function luzColorSK(t) { const F = SKFAR; return t >= F.luz && t < F.pueblo + 2 ? luzMzSK(.22, 1, luzSuSK((t - F.pueblo) / 2)) : colorSK(t); }
/* EL AMBIENTE. 'noche' | 'ventisca' | 'bahia' | 'estrellas' | 'interior' | 'horneado' o { amb: [r, g, b] | nombre, k (1; menos = más oscuro), color (0…1: cuánto color queda
   fuera de la luz; de serie luzColorSK(t)), faro (0…1: el cuadro se aclara cada vez que el Faro Nuevo pasa por encima), faroAng (1.6: el pueblo),
   cielo (.7: cuánto más oscuro es lo alto del cuadro; 1 lo quita), vin (.2: las esquinas), oscuro: true (deja bajar de lo que se lee) } */
function luzNocheSK(o = {}) { if (typeof o === 'string') o = { amb: o }; const S = LUZ_SK, t = S.t, b = Array.isArray(o.amb) ? o.amb : LUZ_AMB_SK[o.amb] || LUZ_AMB_SK.noche; let a = b.map(v => v * (o.k ?? 1));
  S.on = true; S.nivel = o.nivel ?? null; S.color = luzClSK(o.color ?? (o.nivel !== undefined ? .3 + .7 * luzSuSK(o.nivel / .5) : luzColorSK(t)));
  if (o.faro) { const p = luzPasaSK(t, o.faroAng) * o.faro; a = a.map((v, i) => luzMzSK(v, LUZ_COL_SK.faro[i], p)); }
  const lum = a[0] * .3 + a[1] * .59 + a[2] * .11; if (!o.oscuro && lum < 78) a = a.map(v => v * 78 / Math.max(1, lum));   /* por debajo de esto no se lee */
  S.cielo = o.cielo ?? (o.amb === 'horneado' ? 1 : o.amb === 'interior' ? .86 : .7); S.vin = o.vin ?? (o.amb === 'horneado' ? 0 : .2); S.hz = luzClSK(toPx(PJ(0, 0, CAM.z + 60000))[1] / H, .12, .8); S.amb = a; return S; }
/* cuánto pasa ahora el rayo del Faro Nuevo por un ángulo (0…1) */
function luzPasaSK(t, ang = 1.6, ancho = .5) { const f = faroSK(t); if (!f.on) return 0; const d = Math.atan2(Math.sin(f.ang - ang), Math.cos(f.ang - ang)); return f.on * Math.exp(-(d * d) / (ancho * ancho)); }

/* ---------- los focos ---------- */
/* un foco en el mundo: (x, alto, z) cm, radio en cm. o: { col, k (0…1), aspecto (alto/ancho de la mancha: .35 en el suelo, 1 una bola), aire (0…1: cuánto enciende el aire), color (1: cuánto
   color devuelve), tine: true (tiñe en vez de aclarar: la lumbre) } */
function luzFocoSK(x, y, z, r, o = {}) { if (z - CAM.z < 20) return null; const p = toPx(PJ(x, -y, z)); return luzFocoPantSK(p[0], p[1], r * PS(z) * U, { ...o, mundo: [x, y, z, r] }); }
/* lo mismo en px del lienzo */
function luzFocoPantSK(px, py, r, o = {}) { const k = luzClSK(o.k ?? 1); if (k < .01 || r < 1) return null; const f = { px, py, r, k, col: o.col || LUZ_COL_SK.calor, asp: o.aspecto ?? 1, aire: o.aire ?? .12, color: o.color ?? 1, tine: !!o.tine, colAire: o.colAire || (o.tine ? LUZ_COL_SK.lumbre : o.col || LUZ_COL_SK.calor), m: o.mundo || null, act: o.actor ?? 1 }; LUZ_SK.F.push(f); return f; }
/* el radio de la luz de la lumbre en cm, según lo viva que esté */
const luzRadioSK = l => l <= 0 ? 0 : 520 * Math.pow(l, .58);
/* el parpadeo: con poca lumbre respira despacio; con mucha, baila */
function luzTiemblaSK(t, l) { return 1 + (.035 + .03 * (1 - l)) * Math.sin(t * 2.3 + Math.sin(t * .9) * 1.4) + .028 * l * Math.sin(t * 11.3 + 2 * Math.sin(t * 3.1)) + .018 * Math.sin(t * 23.7); }
/* LA LUMBRE en (x, alto, z). o: { nivel (de serie lumbreSK(t)), suelo (altura del suelo que alumbra, 0; false: ninguno: en alto, o en un plano cenital), radio (1, multiplica), k } → { r, k, nivel } */
function luzLumbreSK(x, y, z, t, o = {}) { const S = LUZ_SK, l = luzClSK(o.nivel ?? S.nivel ?? lumbreSK(t)); if (l <= .002) return { r: 0, k: 0, nivel: 0 };
  const b = luzTiemblaSK(t, l), r = luzRadioSK(l) * b * (o.radio ?? 1), k = luzClSK((.5 + .5 * luzSuSK(l / .35)) * (o.k ?? 1)), C = LUZ_COL_SK;
  if (o.suelo !== false) luzFocoSK(x, (o.suelo ?? 0) + 1, z - 6, r * 1.35, { col: C.calor, k: k * .85, aspecto: luzClSK(-CAM.y / Math.max(60, z - CAM.z) * 1.4, .24, .7), aire: 0, tine: true, actor: 0 });
  luzFocoSK(x, y, z, r, { col: C.calor, k, aire: .1 + .2 * l, tine: true });
  luzFocoSK(x, y, z, Math.max(16, r * .2), { col: C.ascua, k: k * .95, aire: .3 + .25 * l, colAire: [255, 196, 110], actor: 0 });   /* el corazón: la llama conserva sus blancos */
  return { r, k, nivel: l }; }
/* algo que brilla y no se debe oscurecer: f() se dibuja después de la noche */
function luzBrillaSK(f) { LUZ_SK.B.push(f); }

/* ---------- los personajes ---------- */
/* { luz, borde } para skiSK, brusca, pliego y compañía (repLucesSK): la lumbre por su lado, el rayo si lo toca y un filo frío de nieve que recorta la figura.
   Los focos se ponen ANTES. o: { alto (70: a qué altura se mide), frio (.5: el filo frío; 0 lo quita), k } */
function luzActorSK(x, z, t, o = {}) { const luz = [], borde = [], al = o.alto ?? 70, K = o.k ?? 1; let m = null, mk_ = 0;
  for (const f of LUZ_SK.F) { if (!f.m || !f.act) continue; const [fx, fy, fz, r] = f.m, d = Math.hypot(fx - x, (fy - al) * .6, fz - z), q = f.k * luzSuSK(1 - d / (r * 1.1)); if (q > mk_) { mk_ = q; m = f; } }
  const fr = (o.frio ?? .6) * (1 - .55 * mk_), dx = m ? m.m[0] - x : 0; if (fr > .03) borde.push({ col: LUZ_COL_SK.frio, a: fr, lado: m && dx < 0 ? 'arribaDer' : m ? 'arribaIzq' : 'arriba', fuera: true });
  if (m && mk_ > .03) { const c = m.tine ? LUZ_COL_SK.lumbre : m.col, cara = luzClSK((z - m.m[2] + 20) / 80); luz.push({ col: c.map(v => v * .5), a: (.08 + .2 * cara) * mk_ * K }); borde.push({ col: m.tine ? [255, 206, 122] : m.col, a: Math.min(1, 1.3 * mk_ * K), lado: Math.abs(dx) < 6 ? 'abajo' : dx < 0 ? 'izq' : 'der', grosor: mk_ > .6 ? 2 : 1, fuera: true }); }
  return { luz, borde }; }

/* la máscara no se pierde nunca: un poco de luz en la cara (y más mientras habla Grímr). R: lo que devuelve ski10SK. Se llama después de pintarlo. o: { k (.5), r (24 cm) } */
function luzCaraSK(R, t, o = {}) { if (!R || !R.cara) return null; let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t > d.t - .12 && t < z + .3) h = Math.max(h, Math.min(1, (t - d.t + .12) / .15, (z + .3 - t) / .3)); } return luzFocoSK(R.cara[0], R.cara[1], R.cara[2], o.r ?? 24, { col: [255, 226, 190], k: (o.k ?? .5) + .35 * h, aire: .16 * h, colAire: LUZ_COL_SK.lumbre, color: .8, actor: 0 }); }
/* el filo de luz SOLO en el contorno de fuera (borde: { fuera: true }): repBordeSK también enciende cada pliegue de dentro, y SKI deja de ser una figura oscura */
function luzFiloSK(c, lado, n) { const key = lado + n; c._filoSK = c._filoSK || {}; if (c._filoSK[key]) return c._filoSK[key]; const G = c.grid, w = c.width, h = c.height, d = { izq: [-1, 0], der: [1, 0], arriba: [0, -1], abajo: [0, 1], arribaIzq: [-1, -1], arribaDer: [1, -1] }[lado] || [0, -1], ch = (x, y) => { const r = G[y], q = r && r[x]; return !q || q === ' ' ? '.' : q; };
  let F = c._fueraSK; if (!F) { F = c._fueraSK = new Uint8Array((w + 2) * (h + 2)); const P = [[-1, -1]]; F[0] = 1; while (P.length) { const [x, y] = P.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < -1 || Y < -1 || X > w || Y > h) continue; const k = (Y + 1) * (w + 2) + X + 1; if (F[k] || (X >= 0 && Y >= 0 && X < w && Y < h && ch(X, Y) !== '.')) continue; F[k] = 1; P.push([X, Y]); } } }
  const fu = (x, y) => x < 0 || y < 0 || x >= w || y >= h || F[(y + 1) * (w + 2) + x + 1] === 1, m = mk(w, h), g = m.getContext('2d'), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = ch(x, y); if (q === '.' || q === 'K') continue; let e = false; for (let s = 1; s <= n + 1; s++) { const X = x + d[0] * s, Y = y + d[1] * s; if (fu(X, Y)) { e = true; break; } if (ch(X, Y) !== 'K' && s >= n) break; } if (e) { const k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = im.data[k + 3] = 255; } }
  g.putImageData(im, 0, 0); return c._filoSK[key] = m; }
/* las capas de luz de un sprite se componen a su tamaño y se pegan una vez (de ../../cap7/src/97_integracion.js: mismo dibujo, la tercera parte del coste), y además entiende `fuera` */
const LUZ_BASE_SK = repLucesSK;
repLucesSK = function (c, fx, fy, cell, flip, o) { const capas = []; for (const l of [].concat(o.luz ?? [])) { if (typeof l === 'number') { if (l < .99) capas.push([c, [6, 8, 20], 1 - l, 'source-over']); } else if (l && l.col) capas.push([c, l.col, l.a ?? .4, l.modo || 'screen']); }
  for (const b of [].concat(o.borde ?? [])) { if (!b || (b.a ?? .7) < .02) continue; let lado = b.lado || 'arriba'; if (flip) lado = { izq: 'der', der: 'izq', arribaIzq: 'arribaDer', arribaDer: 'arribaIzq' }[lado] || lado; capas.push([(b.fuera && c.grid ? luzFiloSK : repBordeSK)(c, lado, b.grosor || 1), b.col || [255, 255, 255], b.a ?? .7, b.modo || 'screen']); }
  if (o.sil) capas.push([c, o.sil, 1, 'source-over']); const V = capas.filter(k => k[2] >= .02); if (!V.length) return; if (o.a != null && o.a < 1) return LUZ_BASE_SK(c, fx, fy, cell, flip, o);
  const w = c.width, h = c.height, S = LUZ_SK.C, L = n => { let q = S[n]; if (!q || q.width < w || q.height < h) { q = S[n] = mk(Math.max(w, 160, q ? q.width : 0), Math.max(h, 160, q ? q.height : 0)); q.g = q.getContext('2d'); } return q; }, A = L('spA'), M = L('spM'), g = A.g, gm = M.g; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.drawImage(c, 0, 0);
  for (const [mas, col, a, modo] of V) { gm.globalCompositeOperation = 'source-over'; gm.clearRect(0, 0, w, h); gm.drawImage(mas, 0, 0); gm.globalCompositeOperation = 'source-in'; gm.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; gm.fillRect(0, 0, w, h); g.globalCompositeOperation = modo; g.globalAlpha = Math.min(1, a); g.drawImage(M, 0, 0, w, h, 0, 0, w, h); }
  const cx = (c.foot ?? w / 2) + .5, sx = flip ? -1 : 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.translate(Math.round(fx - cx * cell * sx), Math.round(fy - h * cell)); ctx.scale(sx, 1); ctx.drawImage(A, 0, 0, w, h, 0, 0, w * cell, h * cell); ctx.restore(); T0(); };

/* ---------- el rayo del Faro Nuevo ---------- */
/* luzRayoSK(put_, t, desde, hacia, o) → { on, ang, a: [x, alto, z], b } | null. desde: [x, alto, z] de la linterna. hacia: [x, alto, z] donde da, o null: sale de faroSK(t).ang
   (ángulo 0 = +z; o.base lo gira, o.largo 9000, o.cae: cuánto baja, 600). o: { on, k (1), r0 (40) y r1 (de serie, el 7 % del largo): radios del haz, col, copos (70), zs (dónde se ordena), mancha: radio cm o false } */
function luzRayoSK(put_, t, desde, hacia, o = {}) { const f = faroSK(t), on = (o.on ?? f.on) * (o.k ?? 1), ang = f.ang + (o.base || 0); if (on < .01) return null;
  const lg = o.largo ?? 9000, B0 = hacia || [desde[0] + Math.sin(ang) * lg, desde[1] - (o.cae ?? 600), desde[2] + Math.cos(ang) * lg], L = Math.hypot(B0[0] - desde[0], B0[1] - desde[1], B0[2] - desde[2]) || 1, r0 = o.r0 ?? 40, r1 = o.r1 ?? L * .07, col = o.col || LUZ_COL_SK.faro, zn = CAM.z + 40;
  { const D = [0, 1, 2].map(i => (B0[i] - desde[i]) / L), C = [CAM.x - desde[0], -CAM.y - desde[1], CAM.z - desde[2]], s = C[0] * D[0] + C[1] * D[1] + C[2] * D[2]; if (s > 0) { const u = Math.min(1, s / L), d = Math.hypot(C[0] - D[0] * s, C[1] - D[1] * s, C[2] - D[2] * s), R = luzMzSK(r0, r1, u) * 3 + 60; LUZ_SK.dest = Math.max(LUZ_SK.dest, on * luzSuSK(1 - d / R) * (o.destello ?? 1)); } }
  const R_ = { on, ang, a: desde, b: B0 }; let a = desde, b = B0, ra = r0, rb = r1; if (a[2] < zn && b[2] < zn) return R_;
  if (a[2] < zn || b[2] < zn) { const u = (zn - a[2]) / (b[2] - a[2]), m = a.map((v, i) => luzMzSK(v, b[i], u)), rm = luzMzSK(ra, rb, u); if (a[2] < zn) { a = m; ra = rm; } else { b = m; rb = rm; } }
  const A = toPx(PJ(a[0], -a[1], a[2])), Z = toPx(PJ(b[0], -b[1], b[2])), wa = Math.max(1.5, ra * PS(a[2]) * U), wb = Math.min(H * .9, Math.max(3, rb * PS(b[2]) * U));
  const h = luzHazHornoSK(t, { A, Z, wa, wb, k: on, col, corta: !!hacia, n: LUZ_SK.H.length }); LUZ_SK.H.push(h);
  if (desde[2] > zn) luzFocoSK(desde[0], desde[1], desde[2], r0 * 9, { col, k: on, aire: .75, actor: 0 }); if (o.mancha !== false && hacia) luzHazManchaSK(hacia[0], hacia[1], hacia[2], o.mancha || r1 * 1.6, { col, k: on });
  const pinta = () => luzHazDibSK(t, h, o.copos ?? 70); if (put_) put_(o.zs ?? Math.max(zn, (a[2] + b[2]) / 2), pinta); else pinta(); return R_; }
/* la mancha que deja el rayo donde da: color de verdad. (x, alto, z), radio en cm; o como luzFocoSK */
function luzHazManchaSK(x, y, z, r, o = {}) { return luzFocoSK(x, y, z, r, { col: LUZ_COL_SK.faro, aspecto: .62, aire: .07, ...o }); }
/* el haz, píxel a píxel en el mapa pequeño: ancho lineal, más denso en el centro y junto a la linterna, con la nieve que lo cruza */
function luzHazHornoSK(t, h) { const d = luzDivSK(), c = luzLzSK('haz' + h.n, W / d, H / d), w = c.width, H_ = c.height, im = c.im && c.im.width === w && c.im.height === H_ ? c.im : (c.im = c.g.createImageData(w, H_)), D = im.data, N = luzPolvoSK().v, ax = h.A[0] / d, ay = h.A[1] / d, dx = h.Z[0] / d - ax, dy = h.Z[1] / d - ay, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2), wa = h.wa / d, wb = h.wb / d, [q, C1, C2] = h.col, des = Math.round(luzAireSK(t)[0] * .06), cae = Math.round(t * 9);
  D.fill(0); const m = Math.max(wa, wb) + 2, y0 = Math.max(0, Math.floor(Math.min(ay, ay + dy) - m)), y1 = Math.min(H_, Math.ceil(Math.max(ay, ay + dy) + m)), x0 = Math.max(0, Math.floor(Math.min(ax, ax + dx) - m)), x1 = Math.min(w, Math.ceil(Math.max(ax, ax + dx) + m));
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const px = x + .5 - ax, py = y + .5 - ay, u = (px * dx + py * dy) / L2; if (u < 0 || u > 1) continue; const v = Math.abs(px * dy - py * dx) / L / (wa + (wb - wa) * u); if (v >= 1) continue;
    let a = (1 - v * v); a = a * a * (.45 + .55 / (1 + 5 * u)); if (h.corta && u > .55) a *= 1 - luzSuSK((u - .55) / .45); a *= .72 + .28 * N[((y - cae) & 127) * 256 + ((x - des) & 255)]; const k = (y * w + x) * 4; D[k] = q; D[k + 1] = C1; D[k + 2] = C2; D[k + 3] = a * 255; }
  c.g.putImageData(im, 0, 0); h.c = c; h.caja = [x0, y0, x1, y1]; return h; }
function luzHazDibSK(t, h, copos) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .46 * h.k; luzPegaSK(h.c, 'screen', ...h.caja);
  ctx.globalCompositeOperation = 'source-over'; const dx = h.Z[0] - h.A[0], dy = h.Z[1] - h.A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, av = luzAireSK(t)[0], px = Math.max(1, Math.round(H / 540)); ctx.fillStyle = 'rgb(255,252,240)';
  for (let i = 0; i < copos; i++) { const u0 = (luzHSK(i, 1) + av * (.00035 + .0003 * luzHSK(i, 4))) % 1, u = Math.pow(u0, .7), v = (luzHSK(i, 2) * 2 - 1) * .8, w = luzMzSK(h.wa, h.wb, u) * v, X = h.A[0] + dx * u + nx * w, Y = h.A[1] + dy * u + ny * w + ((t * 14 + 40 * luzHSK(i, 5)) % 40 - 20) * H / 720; ctx.globalAlpha = h.k * (1 - Math.abs(v)) * (.35 + .65 * Math.abs(Math.sin(t * (1.4 + luzHSK(i, 3)) + i))) * Math.min(1, u0 * 8, (1 - u0) * 8); const s = luzHSK(i, 6) < .25 ? px * 2 : px; ctx.fillRect(Math.round(X), Math.round(Y), s, s); }
  ctx.restore(); T0(); }

/* ---------- la ventisca ---------- */
/* lo que ha recorrido el aire hasta t: [a lo ancho, cayendo] en cm. Es la integral de vientoSK: así los copos no saltan cuando el viento cambia, y al pararse se quedan donde están */
function luzAireSK(t) { let T = LUZ_SK.tab; const P = .05; if (!T) { const n = Math.ceil(SKFIN.END / P) + 40; T = LUZ_SK.tab = { x: new Float32Array(n), y: new Float32Array(n) }; let x = 0, y = 0; for (let i = 0; i < n; i++) { T.x[i] = x; T.y[i] = y; const w = vientoSK(i * P); x += P * luzSoplaSK(i * P); y += P * (46 + 96 * w); } }
  const u = luzClSK(t / P, 0, T.x.length - 2), i = Math.floor(u), f = u - i; return [luzMzSK(T.x[i], T.x[i + 1], f), luzMzSK(T.y[i], T.y[i + 1], f)]; }
/* la velocidad del aire (cm/s) en t */
const luzSoplaSK = t => { const w = vientoSK(t); return w * (330 + 420 * w * rachaSK(t)); };
const LUZ_CAPAS_SK = [{ d: 250, n: 8, r: 2.6 }, { d: 430, n: 54, r: 1.7 }, { d: 820, n: 120, r: 1.9 }, { d: 1600, n: 170, r: 2.3 }, { d: 3400, n: 170, r: 2.8 }];
/* el polvo de nieve: ruido estirado a lo ancho, que casa por los cuatro lados (256 × 128), en cinco escalones de alfa */
function luzPolvoSK() { const S = LUZ_SK; if (S.polvo) return S.polvo; const w = 256, h = 128, v = new Float32Array(w * h), c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h);
  for (const [cx, cy, a, s] of [[64, 16, .5, 1], [32, 8, .3, 2], [16, 4, .2, 3]]) { const nx = w / cx, ny = h / cy; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x / cx, Y = y / cy, i = Math.floor(X), j = Math.floor(Y), fx = luzSuSK(X - i), fy = luzSuSK(Y - j), q = (a, b) => luzHSK(a % nx + s * 31, b % ny + s * 17); v[y * w + x] += a * luzMzSK(luzMzSK(q(i, j), q(i + 1, j), fx), luzMzSK(q(i, j + 1), q(i + 1, j + 1), fx), fy); } }
  for (let i = 0; i < w * h; i++) { const u = v[i] = luzClSK((v[i] - .32) / .4), k = i * 4, tr = ((i & 1) ^ ((i >> 8) & 1)) * .5; im.data[k] = 236; im.data[k + 1] = 243; im.data[k + 2] = 255; im.data[k + 3] = Math.floor(luzClSK((u - .3) / .7) * 5 + tr) / 5 * 255; }
  g.putImageData(im, 0, 0); return S.polvo = { c, v }; }
/* luzVentiscaSK(put_, t, o): { k (1; desde SKFRI, 0: ha parado de nevar), dir (1: sopla hacia la derecha; -1: hacia la izquierda), cerca (.6: los copos gordos de delante; 0 en un plano que no los quiera),
   suelo (altura en cm del suelo por el que corre la nieve, 0; false: ninguna), polvo (1: las rachas) }. Lo de detrás de los personajes va en la lista (put_); lo de delante (a menos de 5 m) se pinta después de la noche, para que brille */
function luzVentiscaSK(put_, t, o = {}) { const k = o.k ?? (t >= SKFRI.A ? 0 : 1); if (k < .01) return; const pon = (d, f) => put_ ? put_(CAM.z + d, f) : f(), w = vientoSK(t), rf = w * (.3 + .7 * rachaSK(t)) * k * (o.polvo ?? 1);
  LUZ_CAPAS_SK.forEach((L, i) => { const kk = i < 1 ? k * (o.cerca ?? .6) / .6 : k; if (kk < .01) return; if (i < 2) { const f = luzCapaSK(t, L, i, kk, o); luzBrillaSK(f); } else pon(L.d, () => luzCapaSK(t, L, i, kk, o)()); });
  if (rf > .02) pon(1500, () => luzRachaSK(t, rf, o));
  if (o.suelo !== false && w > .05) { const y = o.suelo ?? 0; [[300, 520], [520, 900], [900, 1600], [1600, 3000]].forEach(([a, b], i) => { if (!i) luzBrillaSK(luzRasSK(t, a, b, 20, y, w * k, o, 0)); else pon((a + b) / 2, () => luzRasSK(t, a, b, 34, y, w * k, o, i)()); }); } }
/* las rachas: el polvo cruza el cuadro por detrás de los personajes, en dos planos que se componen en pequeño y se pegan una vez */
function luzRachaSK(t, rf, o) { const P = luzPolvoSK().c, d0 = luzDivSK(), c = luzLzSK('racha', W / d0, H / d0), g = c.g, dir = o.dir === -1 ? -1 : 1, [ax, ay] = luzAireSK(t), m = (v, n) => ((v % n) + n) % n; g.clearRect(0, 0, c.width, c.height); g.imageSmoothingEnabled = false;
  for (const [d, a, e] of [[2300, .95, 1], [1100, .55, 1.6]]) { const sc = FOC * CAM.zoom / d * U / d0, w = Math.round(P.width * e), h = Math.round(P.height * e), X = Math.round(m((ax * dir * .9 - CAM.x) * sc, w)) - w, Y = Math.round(m((ay * .35 - CAM.y * .5) * sc + d * .7, h)) - h; g.globalAlpha = Math.min(1, a * rf); for (let y = Y; y < c.height; y += h) for (let x = X; x < c.width; x += w) if (x + w > 0 && y + h > 0) g.drawImage(P, x, y, w, h); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; luzPegaSK(c, 'source-over'); ctx.restore(); T0(); }
/* la nieve que corre a ras de suelo, entre dos distancias de la cámara */
function luzRasSK(t, da, db, n, y0, w, o, i) { const dir = o.dir === -1 ? -1 : 1, ax = luzAireSK(t)[0] * dir, P = new Path2D(), Q = new Path2D(), cal = i ? [] : LUZ_SK.F.filter(f => f.tine), tope = Math.round(H / 240); for (let j = 0; j < n; j++) { const h = q => luzHSK(j + i * 613 + 77, q), z = CAM.z + da + (db - da) * h(1), s = PS(z), an = SW / s + 400, x = ((((h(2) * an + ax * (1 + .5 * h(3)) - CAM.x) % an) + an) % an) - an / 2 + CAM.x, al = h(4) * h(4) * 26 + 4 * Math.sin(t * 6 + j * 2), p = toPx(PJ(x, -(y0 + Math.max(1, al)), z)), L = Math.min(W * .11, (40 + 110 * h(5)) * w * s * U), e = Math.max(1, Math.min(tope, Math.round(2.2 * s * U)));
    if (p[1] < 0 || p[1] > H) continue; const R = cal.some(f => Math.hypot(p[0] + L / 2 - f.px, (p[1] - f.py) / f.asp) < f.r * .8) ? Q : P; R.rect(Math.round(p[0]), Math.round(p[1]), Math.round(L * .6), e); R.rect(Math.round(p[0] + L * .35), Math.round(p[1]) - e, Math.round(L * .65), e); }
  return () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = (i ? .8 : .3) * Math.min(1, w * 1.3); ctx.fillStyle = i ? 'rgb(255,255,255)' : 'rgb(176,198,240)'; ctx.fill(P); if (cal.length) { ctx.fillStyle = 'rgb(255,220,164)'; ctx.fill(Q); } ctx.restore(); T0(); }; }
/* una capa de copos: con viento son rayas; sin él, copos que caen rectos y despacio. Los de delante se vuelven de ámbar junto a la lumbre */
function luzCapaSK(t, L, i, k, o) { const dir = o.dir === -1 ? -1 : 1, n = Math.round(L.n * k), sc = FOC * CAM.zoom / L.d * U, [ax, ay] = luzAireSK(t), vx = luzSoplaSK(t) * dir, mg = 60, SX = W + mg * 2, SY = H + mg * 2, tope = H / 720 * (i ? i > 1 ? 4 : 5 : 10), raf = Math.min(H * .1, Math.abs(vx) * sc * .02), A = [new Path2D(), new Path2D(), new Path2D()], cal = i < 2 ? LUZ_SK.F.filter(f => f.tine && f.act) : [], T = LUZ_SK.on, Uh = (46 + 96 * vientoSK(t)) / (Math.abs(vx) + 1) * dir;
  for (let j = 0; j < n; j++) { const h = q => luzHSK(j + i * 997, q), v = .8 + h(5) * .4, m = (a, b) => ((a % b) + b) % b, y = m(h(2) * SY + (ay * v - CAM.y) * sc, SY) - mg, x = m(h(1) * SX + (ax * dir * v - CAM.x + Math.sin(t * (.7 + h(6)) + h(7) * 9) * 7) * sc, SX) - mg, s = Math.max(1, Math.round(Math.min(tope, L.r * (.6 + h(3) * .9) * sc))), l = Math.round(raf * v), X = Math.round(x), Y = Math.round(y); let P = A[h(4) < .45 ? 1 : 0];
    for (const f of cal) if (Math.hypot(x - f.px, y - f.py) < f.r * .8) P = A[2];
    if (l <= s * 1.5) { if (s < 5) P.rect(X, Y, s, s); else { const e = Math.round(s / 4); P.rect(X + e, Y, s - e * 2, s); P.rect(X, Y + e, e, s - e * 2); P.rect(X + s - e, Y + e, e, s - e * 2); } }
    else { const c = Math.max(1, Math.round(l / 3)), q = Math.max(1, Math.round(s * .7)), dy = Math.max(-q, Math.min(q, Math.round(c * Uh) || Math.sign(Uh))); P.rect(X, Y, c + 1, s); P.rect(X + c, Y + dy, c + 1, s); P.rect(X + c * 2, Y + dy * 2, c, s); } }
  return () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const pt = i < 2 && T; ctx.fillStyle = pt ? 'rgb(190,208,244)' : 'rgb(255,255,255)'; ctx.globalAlpha = i ? .6 : .3; ctx.fill(A[0]); ctx.globalAlpha = i ? 1 : .45; ctx.fill(A[1]); if (cal.length) { ctx.fillStyle = 'rgb(255,214,150)'; ctx.globalAlpha = i ? .95 : .4; ctx.fill(A[2]); } ctx.restore(); T0(); }; }

/* ---------- el cierre: el color, la noche, el aire y lo que brilla ---------- */
const LUZ_CAIDA_SK = [[0, 1], [.2, .88], [.45, .54], [.72, .18], [1, 0]];
function luzManchaSK(g, f, d, fn) { const r = f.r / d; if (r < .5) return; g.save(); g.translate(f.px / d, f.py / d); g.scale(1, f.asp); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); for (const [u, w] of LUZ_CAIDA_SK) q.addColorStop(u, fn(w, u)); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
/* la lumbre no se funde con el azul por el gris: del ámbar pasa al cobre y del cobre al malva */
const LUZ_TINE_SK = [[0, [255, 222, 162], 1], [.18, [255, 206, 134], .96], [.4, [248, 170, 98], .78], [.62, [206, 124, 96], .48], [.82, [140, 96, 128], .2], [1, [96, 90, 150], 0]];
function luzTineSK(g, f, d) { const r = f.r / d; if (r < .5) return; g.save(); g.translate(f.px / d, f.py / d); g.scale(1, f.asp); const q = g.createRadialGradient(0, 0, 0, 0, 0, r), F = f.col.map((v, i) => v / LUZ_COL_SK.calor[i]); for (const [u, c, a] of LUZ_TINE_SK) q.addColorStop(u, `rgba(${c.map((v, i) => Math.min(255, Math.round(v * F[i]))).join()},${a * f.k})`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
/* un grano finísimo en el mapa: sin él, los degradados de noche hacen escalones */
function luzGranoSK(g, w, h) { const S = LUZ_SK; if (!S.grano) { const c = mk(64, 64), q = c.getContext('2d'), im = q.createImageData(64, 64), az = mulberry32(1010); for (let i = 0; i < 4096; i++) { const v = az(); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v < .5 ? 0 : 255; im.data[i * 4 + 3] = 3; } q.putImageData(im, 0, 0); S.grano = c; } g.globalCompositeOperation = 'source-over'; g.fillStyle = g.createPattern(S.grano, 'repeat'); g.fillRect(0, 0, w, h); }
/* pega un mapa pequeño sobre el cuadro, solo el trozo que hace falta (caja en celdas del mapa) */
function luzPegaSK(c, modo, x0 = 0, y0 = 0, x1 = c.width, y1 = c.height) { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(c.width, Math.ceil(x1)); y1 = Math.min(c.height, Math.ceil(y1)); if (x1 <= x0 || y1 <= y0) return; const ex = W / c.width, ey = H / c.height; ctx.globalCompositeOperation = modo; ctx.drawImage(c, x0, y0, x1 - x0, y1 - y0, x0 * ex, y0 * ey, (x1 - x0) * ex, (y1 - y0) * ey); }
function luzCierraSK(t) { const S = LUZ_SK; if (!S.on && !S.F.length && !S.H.length) { luzSueltaSK(); return; }
  if (!S.on) luzNocheSK('noche'); const d = luzDivSK(), w = Math.ceil(W / d), h = Math.ceil(H / d), gris = 1 - S.color; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = false;
  /* 1 · el color se va */
  if (gris > .03) { const c = luzLzSK('gris', w, h), g = c.g; g.clearRect(0, 0, w, h); g.fillStyle = `rgba(128,128,128,${gris})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out';
    for (const f of S.F) if (f.color) luzManchaSK(g, { ...f, r: f.r * 1.05 }, d, v => `rgba(0,0,0,${Math.min(1, v * f.k * f.color * 1.4)})`); for (const q of S.H) for (let i = 0; i < 2; i++) { g.globalAlpha = q.k; g.drawImage(q.c, 0, 0); } g.globalAlpha = 1; luzPegaSK(c, 'saturation'); }
  /* 2 · la noche */
  const a0 = S.amb, L = a0[0] * .3 + a0[1] * .59 + a0[2] * .11, amb = a0.map(v => luzMzSK(v, L, .3 * gris)), col = k => `rgb(${amb.map(v => Math.round(Math.min(255, v * k))).join()})`;
  if (Math.min(...amb) < 250) { const c = luzLzSK('mapa', w, h), g = c.g; if (S.cielo < 1) { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, col(S.cielo)); q.addColorStop(S.hz, col(1)); q.addColorStop(1, col(.94)); g.fillStyle = q; } else g.fillStyle = col(1); g.fillRect(0, 0, w, h);
    if (S.vin > .01) { const q = g.createRadialGradient(w / 2, h * .52, h * .42, w / 2, h * .52, Math.hypot(w, h) * .56); q.addColorStop(0, 'rgba(14,16,44,0)'); q.addColorStop(1, `rgba(14,16,44,${S.vin})`); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    for (const f of S.F) if (f.tine) luzTineSK(g, f, d); g.globalCompositeOperation = 'lighten';
    for (const f of S.F) if (!f.tine) luzManchaSK(g, f, d, v => `rgba(${f.col.join()},${v * f.k})`); for (const q of S.H) { g.globalAlpha = q.k; g.drawImage(q.c, 0, 0); } g.globalAlpha = 1; luzGranoSK(g, w, h); luzPegaSK(c, 'multiply'); }
  /* 3 · el aire encendido alrededor de cada foco */
  { const A = S.F.filter(f => f.aire > .01); if (A.length) { const c = luzLzSK('aire', w, h), g = c.g; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; for (const f of A) { const r = f.r * .8; luzManchaSK(g, { ...f, r }, d, v => `rgba(${f.colAire.join()},${v * v * f.k * f.aire})`); x0 = Math.min(x0, (f.px - r) / d); x1 = Math.max(x1, (f.px + r) / d); y0 = Math.min(y0, (f.py - r * f.asp) / d); y1 = Math.max(y1, (f.py + r * f.asp) / d); } luzPegaSK(c, 'screen', x0, y0, x1, y1); } }
  if (S.dest > .01) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(${LUZ_COL_SK.faro.join()},${.75 * S.dest})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0(); luzSueltaSK(); }
function luzSueltaSK() { for (const f of LUZ_SK.B) { ctx.save(); T0(); f(); ctx.restore(); } LUZ_SK.B.length = 0; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; T0(); }
