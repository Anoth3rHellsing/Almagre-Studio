/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · LA LUZ (agente L2) · prefijo luz / LUZ_
   Dentro, velas: cálido y mullido. Por la Rendija, blanco y duro. Con el velo, de color y suave. Un mapa pequeño (320 px de ancho) multiplica el
   cuadro entero (el ambiente más las manchas de luz); encima va el aire encendido. La hoja de luz se pinta en la escena, en su sitio de la lista.

   CÓMO SE USA (en cada cuadro, dentro de la escena; 99_pelicula.js ya llama a luzEmpiezaSK y luzCierraSK):
     camSet(…); lightsBegin(); T0();
     luzAmbSK('velas');                                        // ambiente; ya sabe si las velas están encendidas (velasSK) y si la Rendija está abierta
     luzVelaSK(-300, 210, 900, t, { orden: .2 });              // las velas y
     luzRendijaSK(put, t, { vista: 'frente', x: 0, z: 4000 }); // la Rendija (y luzVeloSK) ANTES de los personajes, para que luzActorSK las vea
     …decorado…
     const R = ski11SK(put, t, x, z, { ...skiEstadoSK(t), ...luzSkiSK(x, z, t), anim: … });
     nobGenteSK(…{ ...luzActorSK(x, z, t) });
     luzCaraSK(R, t);                                          // R = lo que devuelve ski11SK
     flush(); lightsComp(1);
   TRES REGLAS. 1) Aquí la y es ALTURA EN cm HACIA ARRIBA (0 = suelo), como R.cara o R.manoI; no la y del motor, que va hacia abajo.
   2) LOS DECORADOS SE PINTAN CLAROS, como a mediodía: burdeos, oro y madera de verdad, sin sombras de noche. La penumbra la pone este módulo; lo que ya
   venga oscuro se oscurece dos veces. Un inserto o un interior con la luz ya pintada pone luzAmbSK('horneado').
   Un decorado que ya trae pintada su versión a oscuras hace lo mismo cuando la use, o se verá negro.
   3) UNA SOLA FUENTE POR LUZ: la vela la dibuja K21 o el decorado, y su luz la pone quien llame a luzVelaSK, una vez.

   FIRMAS (no cambian)
   luzEmpiezaSK(t) · luzCierraSK(t)                 los llama el montaje; sin ambiente, focos ni Rendija no tocan el cuadro
   luzAmbSK(nombre | { amb, k, velas, rendija, color, cielo, pie, vin, oscuro })
        nombres: 'velas' (el salón) · 'antesala' · 'guardarropa' · 'penumbra' (solo la Rendija) · 'barra' · 'sombrereras' · 'horneado'
   luzVelaSK(x, alto, z, t, { orden, nivel, radio, k, suelo, aire, col, sem, actor }) → { nivel, k, r }     orden 0…1: en qué puesto se enciende y se apaga
   luzVelaNivelSK(t, orden) → 0…1                   cuánto arde esa vela: para dibujar la llama con lo mismo que alumbra
   luzRendijaSK(put_, t, { vista: 'frente' | 'perfil', x, z, y0, alto, ancho, on, k, col, nucleo, suelo, hasta, abre, largo, foco, eje, motas, zs, zsSuelo }) → { on, px, col, … } | null
   luzVeloSK(put_, t, { x, alto, z, r, on, col, foco }) → { u, col, r }     la luz que atraviesa el velo; el velo lo dibuja sk11VeloSK
   luzActorSK(x, z, t, { alto, filo, k, sombra, tapa }) → { luz, borde, trasluz, trasCol }     se esparce en las opciones de cualquier personaje
   luzSkiSK(x, z, t, o)                             lo mismo para SKI, que ya es oscuro (casi sin sombra encima)
   luzCaraSK(R, t, { k, r })                        la máscara siempre se lee
   luzSombraSK(put_, x, z, t, { ancho, largo, a, zs })     la sombra larga que la Rendija saca hacia la cámara ('frente')
   luzFocoSK(x, alto, z, radioCm, { col, k, aspecto, aire, color, actor }) · luzFocoPantSK(px, py, rPx, o)     cualquier otro foco
   luzMotasSK(put_, t, { n, k, col, z0, z1, ancho, y0, y1, sube })     polvo flotando (dorado de serie)
   luzDestelloSK(x, alto, z, t, { k, r, desde }) → 0…1     el destello de la pierna: clavado en destellosSK()
   luzCiegaSK(k, col)                               la luz que no se deja mirar: 0…1 de blanco sobre todo el cuadro
   luzBrillaSK(f)                                   f() se dibuja después de la penumbra, encima de todo
   luzTapaSK(c, fx, fy, cell, flip, k)              un sprite que tapa la raya blanca (los que pasan por repLucesSK con luzActorSK ya lo hacen)

   EL TRASLUZ (acordado con K19): luzActorSK devuelve trasluz 0…1 (cuánta luz le llega por detrás) y trasCol [r, g, b] (de qué color): las alas de Gasa
   se encienden con eso. Quien no lo entienda, lo ignora.
   ===================================================================== */
/* de cada ambiente: v = con velas; p = sin ellas. cielo y pie: cuánto cambia arriba y abajo del cuadro; vin: las esquinas */
const LUZ_AMB_SK = {
  velas: { v: [206, 164, 138], p: [76, 72, 118], cielo: .74, pie: 1.02, vin: .3 },
  antesala: { v: [212, 172, 138], p: [76, 72, 114], cielo: .82, pie: 1, vin: .26 },
  guardarropa: { v: [202, 168, 136], p: [74, 70, 112], cielo: .8, pie: 1, vin: .3 },
  penumbra: { v: [76, 72, 118], p: [76, 72, 118], cielo: .86, pie: 1.04, vin: .22 },
  barra: { v: [66, 60, 112], p: [66, 60, 112], cielo: .92, pie: .66, vin: .18 },
  sombrereras: { v: [178, 138, 116], p: [178, 138, 116], cielo: .7, pie: 1.28, vin: .3 },
  horneado: { v: [255, 255, 255], p: [255, 255, 255], cielo: 1, pie: 1, vin: 0 },
};
const LUZ_COL_SK = { vela: [255, 218, 158], llama: [255, 240, 208], ambar: [255, 176, 92], oro: [255, 214, 150], blanco: [246, 250, 255], frio: [168, 180, 240], sombra: [70, 62, 104] };
const LUZ_SK = { t: 0, on: false, amb: null, nom: '', v: 1, cielo: 1, pie: 1, hz: .5, vin: 0, color: 1, F: [], R: [], V: [], B: [], ciega: 0, ciegaCol: null, tapa: false, C: {}, S: new Map() };
const luzClSK = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), luzSuSK = u => { u = luzClSK(u); return u * u * (3 - 2 * u); }, luzMzSK = (a, b, u) => a + (b - a) * u, luzMz3SK = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), luzModSK = (a, n) => ((a % n) + n) % n;
const luzHSK = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
function luzLzSK(n, w, h) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); let c = LUZ_SK.C[n]; if (!c || c.width !== w || c.height !== h) { c = LUZ_SK.C[n] = mk(w, h); c.g = c.getContext('2d'); } const g = c.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; return c; }
const luzDivSK = () => Math.max(4, W / 320, H / 320);

/* ---------- el cuadro ---------- */
function luzEmpiezaSK(t) { const S = LUZ_SK; S.t = t; S.on = false; S.amb = null; S.nom = ''; S.v = 1; S.color = 1; S.F.length = 0; S.R.length = 0; S.V.length = 0; S.B.length = 0; S.ciega = 0; S.tapa = false; }
/* cuánto arde una vela (0…1). orden 0…1: al apagarse, la 1 va primero; al volver (SKNTB), la 0 es la que enciende alguien junto a SKI y las demás la siguen */
function luzVelaNivelSK(t, orden = 0) { const a = SKRDJ.crujido, N = SKNTB, q = luzClSK(orden);
  if (t >= a && t < a + .9) { const f = a + .16 + .4 * (1 - q); return t < f ? 1 - .35 * luzSuSK((t - f + .14) / .14) : .65 * (1 - luzSuSK((t - f) / .14)); }
  if (t >= N.A && t < N.END) return luzSuSK((velasSK(t) - (.05 + .78 * q)) / .07);
  return velasSK(t); }
/* las velas en conjunto, para el ambiente: como velasSK, sin el salto seco del apagón */
const luzVelasSK = t => { const a = SKRDJ.crujido; return t >= a && t < a + .9 ? 1 - luzSuSK((t - a - .12) / .5) : velasSK(t); };
/* EL AMBIENTE: nombre, o { amb: nombre | [r, g, b], k (1; menos = más oscuro), velas (0…1; de serie las de ese momento), rendija (0…1), color (1; menos = se va el color de lo que está a oscuras: cuesta 3 ms, solo para un plano corto),
   cielo y pie (cuánto se aclara o se oscurece arriba y abajo), vin (las esquinas), oscuro: true (deja bajar de lo que se lee) } */
function luzAmbSK(o = {}) { if (typeof o === 'string') o = { amb: o }; const S = LUZ_SK, t = S.t, nom = Array.isArray(o.amb) ? 'velas' : LUZ_AMB_SK[o.amb] ? o.amb : 'velas', A = LUZ_AMB_SK[nom], v = luzClSK(o.velas ?? luzVelasSK(t)), r = luzClSK(o.rendija ?? rendijaSK(t)), ve = nom === 'barra' || nom === 'penumbra' ? veloSK(t) : 0;
  let a = luzMz3SK(A.p.map(q => nom === 'sombrereras' || nom === 'horneado' ? q : q * (.94 + .16 * r)), Array.isArray(o.amb) ? o.amb : A.v, Math.pow(v, .8)); if (ve > .01) a = luzMz3SK(a, tonoLuzSK(t).map(q => q * .48), .5 * ve); a = a.map(q => q * (o.k ?? 1));
  const lum = a[0] * .3 + a[1] * .59 + a[2] * .11; if (!o.oscuro && lum < 66) a = a.map(q => q * 66 / Math.max(1, lum));   /* por debajo de esto no se lee */
  S.on = true; S.nom = nom; S.v = nom === 'penumbra' || nom === 'barra' ? 0 : nom === 'sombrereras' || nom === 'horneado' ? 1 : v; S.color = luzClSK(o.color ?? 1); S.cielo = o.cielo ?? A.cielo; S.pie = o.pie ?? A.pie; S.vin = o.vin ?? A.vin; S.hz = luzClSK(toPx(PJ(0, 0, CAM.z + 60000))[1] / H, .15, .8); S.amb = a; return S; }

/* ---------- los focos ---------- */
/* un foco en el mundo: (x, alto, z) cm, radio en cm. o: { col, k (0…1), aspecto (alto/ancho de la mancha: .35 en el suelo, 1 una bola), aire (0…1: cuánto enciende el aire), colAire,
   color (1: cuánto color devuelve en la penumbra), actor (1: si da filo a los personajes) } */
function luzFocoSK(x, y, z, r, o = {}) { if (z - CAM.z < 20) return null; const p = toPx(PJ(x, -y, z)); return luzFocoPantSK(p[0], p[1], r * PS(z) * U, { ...o, mundo: [x, y, z, r] }); }
function luzFocoPantSK(px, py, r, o = {}) { const k = luzClSK(o.k ?? 1), asp = o.aspecto ?? 1; if (k < .01 || r < 1) return null; const col = o.col || LUZ_COL_SK.vela, f = { px, py, r, k, col, asp, aire: o.aire ?? .12, color: o.color ?? 1, colAire: o.colAire || col, m: o.mundo || null, act: o.actor ?? 1 }; if (px + r < 0 || px - r > W || py + r * asp < 0 || py - r * asp > H) f.fuera = true; LUZ_SK.F.push(f); return f; }
/* LA LUZ DE UNA VELA en (x, alto, z), que es la llama. o: { orden (0…1, ver luzVelaNivelSK), nivel (0…1, manda sobre orden), radio (190 cm; un candelabro 300, la araña 1400), k (.8), suelo (altura del
   suelo que alumbra debajo; sin ella, ninguno), aire (.28), col, sem (para que no tiemblen a la vez), actor (1) } */
function luzVelaSK(x, y, z, t, o = {}) { const n = luzClSK(o.nivel ?? luzVelaNivelSK(t, o.orden ?? 0)); if (n < .01) return { nivel: 0, k: 0, r: 0 }; const s = o.sem ?? luzHSK(x * .013, z * .017 + y) * 60, gr = luzClSK((o.radio ?? 190) / 600);
  const b = 1 + (1 - .8 * gr) * (.035 * Math.sin(t * 2.1 + s + Math.sin(t * .8 + s)) + .03 * Math.sin(t * 9.7 + s * 3 + 2 * Math.sin(t * 2.7 + s)) + .015 * Math.sin(t * 21.3 + s * 7)), r = (o.radio ?? 190) * b * (.55 + .45 * Math.pow(n, .6)), k = luzClSK((o.k ?? .8) * (.6 + .4 * n) * (.5 + .5 * b)), col = o.col || LUZ_COL_SK.vela;
  if (o.suelo !== undefined && o.suelo !== false) luzFocoSK(x, o.suelo, z - 4, r * 1.3, { col, k: k * .7, aspecto: luzClSK((-CAM.y - o.suelo) / Math.max(60, z - CAM.z) * 1.4, .16, .7), aire: 0, actor: 0 });
  luzFocoSK(x, y, z, r, { col, k, aire: o.aire ?? .28, colAire: o.colAire || LUZ_COL_SK.ambar, actor: o.actor ?? 1 });
  if (gr < .8) luzFocoSK(x, y, z, Math.max(10, r * .16), { col: LUZ_COL_SK.llama, k: Math.min(1, k * 1.2), aire: .5, colAire: LUZ_COL_SK.vela, actor: 0 });
  return { nivel: n, k, r }; }
/* algo que brilla y no se debe oscurecer: f() se dibuja después de la penumbra */
function luzBrillaSK(f) { LUZ_SK.B.push(f); }
/* la luz que no se deja mirar */
function luzCiegaSK(k, col) { if (k > LUZ_SK.ciega) { LUZ_SK.ciega = luzClSK(k); LUZ_SK.ciegaCol = col || tonoLuzSK(LUZ_SK.t); } }

/* ---------- LA RENDIJA ---------- */
/* luzRendijaSK(put_, t, o) → { on, vista, x, z, px (la x de la Rendija en el lienzo), col } | null si está cerrada. Una vez por cuadro.
   vista 'frente': la puerta al fondo, vista desde dentro. x (0), z: el plano de la puerta (obligatoria). Hoja de arriba abajo, polvo dentro y la raya en el suelo hasta la cámara.
   vista 'perfil': la barra. x: donde está la junta; la luz sale hacia la izquierda (lado: 1 la manda a la derecha); z: el plano de la barra. Todo lo que hay delante queda a contraluz.
   Comunes: y0 (0) y alto (4500): de qué altura a qué altura va; ancho (90 cm, abierta del todo); on (de serie rendijaSK(t)); k (1); col (de serie tonoLuzSK(t); si hay un luzVeloSK, blanca fuera de él);
   nucleo (true: pinta de blanco la abertura; false si la pinta el decorado, con lo que se ve fuera); motas (70); zs (dónde se ordena la hoja: detrás de los personajes. frente z - 1; perfil z + 80).
   Frente: suelo (altura del suelo de la raya, y0; false: sin raya), hasta (z más cercana de la raya; hasta la cámara), abre (.035: cm que se ensancha la raya por cada cm que se aleja), zsSuelo (z - 2).
   Perfil: largo (1500 cm: hasta dónde llega con fuerza), foco ([x + 700, y0 + alto * .5]: de dónde salen los rayos, fuera), eje (altura del rayo más ancho, el que va
   por detrás de la pareja a lo largo de la barra para que SKI se recorte siempre; de serie, la de la cámara; false lo quita) */
function luzRendijaSK(put_, t, o = {}) { const on = luzClSK((o.on ?? rendijaSK(t))) * (o.k ?? 1), perf = o.vista === 'perfil', z = o.z ?? (perf ? 900 : 4000); if (on < .004 || z - CAM.z < 20) return null;
  const x = o.x ?? 0, y0 = o.y0 ?? 0, al = o.alto ?? 4500, ab = o.on ?? rendijaSK(t), an = (o.ancho ?? 90) * luzClSK(ab), s = PS(z) * U, a = toPx(PJ(x, -y0, z)), b = toPx(PJ(x, -(y0 + al), z));
  const h = { on, vista: perf ? 'perfil' : 'frente', perf, x, z, y0, al, an, s, px: a[0], bot: a[1], top: b[1], hw: Math.max(.6, an * s / 2), col: o.col || null, lado: o.lado === 1 ? 1 : -1, largo: o.largo ?? 1500, nuc: o.nucleo !== false,
    suelo: perf || o.suelo === false ? null : (typeof o.suelo === 'number' ? o.suelo : y0), hasta: Math.max(CAM.z + 30, o.hasta ?? -1e9), abre: o.abre ?? .035, foco: o.foco ? toPx(PJ(o.foco[0], -o.foco[1], z)) : toPx(PJ(x + (o.lado === 1 ? -700 : 700), -(y0 + al * .5), z)), motas: o.motas ?? 70, eje: !perf || o.eje === false ? null : toPx(PJ(x, -(o.eje ?? -CAM.y), z))[1], c: null };
  LUZ_SK.R.push(h); const pon = (zz, f) => put_ ? put_(zz, f) : f();
  pon(o.zs ?? (perf ? z + 80 : z - 1), () => luzHojaDibSK(t, h)); if (h.suelo !== null) pon(o.zsSuelo ?? z - 2, () => luzRayaDibSK(h));
  return { on, vista: h.vista, x, z, px: h.px, col: o.col || tonoLuzSK(t) }; }
/* la raya del suelo a la altura py del lienzo: [centro, medio ancho] en px, o null */
function luzRayaSK(h, z) { const p = toPx(PJ(h.x, -h.suelo, z)), hw = (h.an / 2 + (h.z - z) * h.abre * luzClSK(h.an / 60)) * PS(z) * U; return [p[0], p[1], hw]; }
/* cuánta luz llega de perfil a u largos de la junta */
const luzCaeSK = u => u < 0 ? 0 : (.1 + .9 / (1 + 1.5 * u + 1.6 * u * u)) * (u > 1.6 ? Math.max(0, 1 - (u - 1.6) / 1.4) : 1);
/* el ruido: polvo en el aire (256 × 128, casa por los cuatro lados) y los rayos (una tira de 1024) */
function luzRuidoSK() { const S = LUZ_SK; if (S.ru) return S.ru; const w = 256, h = 128, v = new Float32Array(w * h), r = new Float32Array(1024);
  for (const [cx, cy, a, s] of [[64, 32, .5, 1], [32, 16, .3, 2], [16, 8, .2, 3]]) { const nx = w / cx, ny = h / cy; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x / cx, Y = y / cy, i = Math.floor(X), j = Math.floor(Y), fx = luzSuSK(X - i), fy = luzSuSK(Y - j), q = (a, b) => luzHSK(a % nx + s * 31, b % ny + s * 17); v[y * w + x] += a * luzMzSK(luzMzSK(q(i, j), q(i + 1, j), fx), luzMzSK(q(i, j + 1), q(i + 1, j + 1), fx), fy); } }
  for (let i = 0; i < w * h; i++) v[i] = luzClSK((v[i] - .28) / .44);
  for (const [n, a] of [[16, .45], [40, .33], [96, .22]]) for (let i = 0; i < 1024; i++) { const X = i / 1024 * n, k = Math.floor(X); r[i] += a * luzMzSK(luzHSK(k, n), luzHSK((k + 1) % n, n), luzSuSK(X - k)); } for (let i = 0; i < 1024; i++) r[i] = luzSuSK((r[i] - .22) / .56);
  return S.ru = { v, r }; }
/* cuánto manda el rayo de la barra en cada fila del mapa */
const LUZ_CAE_SUELO_SK = Float32Array.from({ length: 512 }, (_, i) => .6 * Math.exp(-i * 4 / 90) + .3 * Math.exp(-i * 4 / 420));   /* la luz que se derrama a los lados de la raya, cada 4 cm */
function luzLzEjeSK(h, d, n) { const S = LUZ_SK.C, A = S.eje && S.eje.length === n ? S.eje : (S.eje = new Float32Array(n)); for (let y = 0; y < n; y++) { if (h.eje === null) { A[y] = 0; continue; } const q = ((y + .5) * d - h.eje) / h.s; A[y] = .6 * Math.exp(-(q * q) / (q < 0 ? 26000 : 15000)); } return A; }
/* la hoja, celda a celda en el mapa pequeño. Alfa = cuánta luz; color = blanca, o la del velo donde lo atraviesa. Se hornea la primera vez que hace falta (cuando ya están la Rendija y el velo) */
function luzHojaSK(t, h) { if (h.c) return h.c; const S = LUZ_SK, d = luzDivSK(), c = luzLzSK('hoja' + S.R.indexOf(h), Math.ceil(W / d), Math.ceil(H / d)), w = c.width, H_ = c.height, im = c.im && c.im.width === w && c.im.height === H_ ? c.im : (c.im = c.g.createImageData(w, H_)), D = im.data, { v: N, r: Q } = luzRuidoSK();
  const V = S.V[0], raiz = c => c.map(v => Math.sqrt(v * 255)) /* la hoja se pinta y además se multiplica: con el color entero saldría dos veces */, C0 = raiz(h.col || (V ? LUZ_COL_SK.blanco : tonoLuzSK(t))), C1 = V ? raiz(V.col) : C0, vu = V ? V.u : 0, vx = V ? V.px / d : 0, vy = V ? V.py / d : 0, vr = V ? Math.max(1, V.r / d) : 1, cae = Math.round(t * 5), des = Math.round(t * 3);
  const X = h.px / d, cm = d / h.s /* cm por celda */, Bx = h.foco[0] / d, By = h.foco[1] / d, k = 255 * Math.min(1, h.on) * (h.perf ? .78 : .66) /* el alfa va horneado: con globalAlpha, pegarla cuesta el triple; en el mapa se pone dos veces */, AZ = [118, 104, 196];   /* donde llega poca, el aire es malva, no gris */
  if (h.perf) { const ld = h.lado, EJ = luzLzEjeSK(h, d, H_); for (let x = 0; x < w; x++) { const dx = ld * (x + .5 - X), col = luzCaeSK(dx * cm / h.largo); if (col <= .003) { for (let y = 0; y < H_; y++) D[(y * w + x) * 4 + 3] = 0; continue; }
      const pega = .5 * Math.exp(-dx * cm / 130), rx = x + .5 - Bx, inv = 1 / rx, pasa = V && ld * (x + .5 - vx) > 0, qv = pasa ? (vx - Bx) * inv : 0, borde = pasa ? luzSuSK(ld * (x + .5 - vx) / (vr * .5)) : 0;
      for (let y = 0; y < H_; y++) { const m = (y + .5 - By) * inv, ry = Q[((m * 420 + 512 + des * .35) | 0) & 1023], n = N[((y - cae) & 127) * 256 + ((x + des) & 255)]; const ej = EJ[y]; let a = (col * (.52 + .48 * ry) * (1 - ej) + Math.min(.92, .3 + .7 * col) * luzMzSK(.8, 1, ry) * ej) * (.86 + .14 * n) + pega; const f0 = Math.min(1, a * 1.55); let r = AZ[0] + (C0[0] - AZ[0]) * f0, g = AZ[1] + (C0[1] - AZ[1]) * f0, b = AZ[2] + (C0[2] - AZ[2]) * f0;
        if (pasa) { const q = Math.abs(By + (y + .5 - By) * qv - vy) / vr; if (q < 1.15) { const e = vu * borde * (q < .75 ? 1 : 1 - luzSuSK((q - .75) / .4)); a = a + (Math.max(col, ej * .5) * (.5 + .14 * N[((y + cae) & 127) * 256 + ((x - des) & 255)] + .34 * ry) + pega * .4 - a) * e; const l = .3 * Math.max(0, a - .28); r += (C1[0] + (255 - C1[0]) * l - r) * e; g += (C1[1] + (255 - C1[1]) * l - g) * e; b += (C1[2] + (255 - C1[2]) * l - b) * e; } }
        const i = (y * w + x) * 4; D[i] = r; D[i + 1] = g; D[i + 2] = b; D[i + 3] = a > 1 ? k : a * k; } } }
  else { const hw = h.hw / d, top = h.top / d, bot = h.bot / d, F = S.C.fila && S.C.fila.length === w ? S.C.fila : (S.C.fila = new Float32Array(w)); for (let x = 0; x < w; x++) { const q = Math.max(0, Math.abs(x + .5 - X) - hw) * cm; F[x] = .74 * Math.exp(-q / 110) + .26 * Math.exp(-q / 620); }
    const TB = LUZ_CAE_SUELO_SK, K = h.suelo !== null ? (-h.suelo - CAM.y) * U / d : 0, Y0 = (CAM.ty * U + H / 2 + SHY) / d, Xc = (CAM.tx * U + W / 2 + SHX) / d, xw = (h.x - CAM.x) * U / d, FZ = FOC * CAM.zoom, ab = h.abre * luzClSK(h.an / 60);
    for (let y = 0; y < H_; y++) { let fy = 1, cx = X, s = 0, m = 0, en = false; if (y + .5 > bot) { if (h.suelo === null || K <= 0) fy = Math.max(0, 1 - (y + .5 - bot) / 6); else { s = (y + .5 - Y0) / K; if (s > 0) { const z = CAM.z + FZ / s; en = z >= h.hasta - 200; cx = Xc + xw * s; m = (h.an / 2 + (h.z - z) * ab) * s * U / d; fy = 1 / (1 + (h.z - z) / 5200); } } } else if (y + .5 < top) fy = Math.max(0, 1 - (top - y - .5) / 8);
      for (let x = 0; x < w; x++) { let a; if (s > 0) { const q = Math.max(0, Math.abs(x + .5 - cx) - m) * d / (s * U); a = en && q < 2040 ? TB[(q / 4) | 0] * fy : 0; } else a = F[x] * fy;
        const i = (y * w + x) * 4; if (a < .004) { D[i + 3] = 0; continue; } a *= .8 + .2 * N[((y + cae) & 127) * 256 + ((x + des) & 255)]; const f0 = Math.min(1, a * 2.2); let r = AZ[0] + (C0[0] - AZ[0]) * f0, g = AZ[1] + (C0[1] - AZ[1]) * f0, b = AZ[2] + (C0[2] - AZ[2]) * f0;
        if (V) { const q = Math.hypot(x + .5 - vx, y + .5 - vy) / vr; if (q < 1.15) { const e = vu * (q < .8 ? 1 : 1 - luzSuSK((q - .8) / .35)); const l = .3 * Math.min(1, a * 1.3); r += (C1[0] + (255 - C1[0]) * l - r) * e; g += (C1[1] + (255 - C1[1]) * l - g) * e; b += (C1[2] + (255 - C1[2]) * l - b) * e; } }
        D[i] = r; D[i + 1] = g; D[i + 2] = b; D[i + 3] = a * k; } } }
  c.g.putImageData(im, 0, 0); return h.c = c; }
/* en la escena, detrás de los personajes: la hoja, la abertura y el polvo */
function luzHojaDibSK(t, h) { const c = luzHojaSK(t, h), px = Math.max(1, Math.round(H / 540)), V = LUZ_SK.V[0], C = h.col || (V ? LUZ_COL_SK.blanco : tonoLuzSK(t)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; { const d = luzDivSK(), m = h.perf ? 0 : 1700 * h.s, ab = h.suelo === null ? h.bot + 8 * d : H; luzPegaSK(c, 'source-over', h.perf ? (h.lado < 0 ? 0 : h.px / d) : (h.suelo !== null ? 0 : (h.px - m) / d), (h.top - 8 * d) / d, h.perf ? (h.lado < 0 ? h.px / d + 1 : c.width) : (h.suelo !== null ? c.width : (h.px + m) / d), ab / d); }
  if (h.nuc) { ctx.globalAlpha = 1; ctx.fillStyle = `rgb(${C.map(Math.round).join()})`; const y0 = Math.round(Math.max(-2, h.top)), y1 = Math.round(Math.min(H + 2, h.bot)); if (h.perf) { const a = Math.round(h.px), b = Math.round(h.px - h.lado * h.an * h.s); ctx.fillRect(Math.min(a, b), y0, Math.max(1, Math.abs(b - a)), y1 - y0); } else { ctx.fillRect(Math.round(h.px - h.hw), y0, Math.max(1, Math.round(h.hw * 2)), y1 - y0);
      if (V && Math.abs(h.px - V.px) < V.r) { const m = Math.sqrt(V.r * V.r - (h.px - V.px) ** 2), q = ctx.createLinearGradient(0, V.py - m * 1.1, 0, V.py + m * 1.1), v = V.col.map(Math.round).join(); q.addColorStop(0, `rgba(${v},0)`); q.addColorStop(.16, `rgba(${v},${V.u})`); q.addColorStop(.84, `rgba(${v},${V.u})`); q.addColorStop(1, `rgba(${v},0)`); ctx.fillStyle = q; ctx.fillRect(Math.round(h.px - h.hw), V.py - m * 1.1, Math.max(1, Math.round(h.hw * 2)), m * 2.2); } } }
  /* el polvo: motas que suben y bajan despacio dentro de la luz */
  const n = h.motas, al = (Math.min(H * 1.1, h.bot) - Math.max(-H * .1, h.top)); ctx.fillStyle = `rgb(${C.map(v => Math.round(Math.min(255, v + 10))).join()})`; const T1 = V ? `rgb(${V.col.map(v => Math.round(Math.min(255, v + 26))).join()})` : null;
  if (al > 4) for (let i = 0; i < n; i++) { const e = luzHSK(i, 1), f = luzHSK(i, 2), g = luzHSK(i, 3); let x, a; if (h.perf) { const q = Math.pow(luzModSK(f + t * (.008 + .012 * g), 1), 1.4) * 1.5; x = h.px + h.lado * q * h.largo * h.s; a = luzCaeSK(q); } else { const q = (f * 2 - 1); x = h.px + (Math.sign(q) * (h.hw + Math.abs(q) ** 2.2 * 190 * h.s) + Math.sin(t * .4 + i) * 9 * h.s); a = 1 - Math.abs(q) * .8; }
    const y = Math.max(-H * .1, h.top) + luzModSK(e * al + Math.sin(t * (.2 + .3 * g) + i * 2.1) * 26 * h.s - t * (3 + 9 * g) * H / 720, al), s = g > .8 ? px * 2 : px; ctx.globalAlpha = h.on * a * (.25 + .75 * Math.abs(Math.sin(t * (.7 + g) + i * 1.7)));
    if (T1 && V.u > .3) { const dent = h.perf ? h.lado * (x - V.px) > 0 && Math.abs(y - V.py) < V.r : Math.hypot(x - V.px, y - V.py) < V.r; ctx.fillStyle = dent ? T1 : `rgb(${C.map(Math.round).join()})`; } ctx.fillRect(Math.round(x), Math.round(y), s, s); }
  ctx.restore(); T0(); }
/* la raya del suelo: canto duro, que nadie pisa */
function luzRayaCaminoSK(g, h, e) { const n = 9, A = []; for (let i = 0; i <= n; i++) { const u = i / n, s = luzMzSK(PS(h.z), PS(Math.min(h.z - 1, h.hasta)), u * u), z = CAM.z + FOC * CAM.zoom / s; A.push(luzRayaSK(h, z)); } g.beginPath(); A.forEach(([x, y, m], i) => g[i ? 'lineTo' : 'moveTo']((x - m) / e, y / e)); A.reverse().forEach(([x, y, m]) => g.lineTo((x + m) / e, y / e)); g.closePath(); return A; }
function luzRayaDibSK(h) { if (-CAM.y <= h.suelo) return; const C = h.col || (LUZ_SK.V[0] ? LUZ_COL_SK.blanco : tonoLuzSK(LUZ_SK.t)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); luzRayaCaminoSK(ctx, h, 1); const q = ctx.createLinearGradient(0, h.bot, 0, Math.max(h.bot + 10, H)); q.addColorStop(0, `rgba(${C.map(Math.round).join()},${.92 * h.on})`); q.addColorStop(1, `rgba(${C.map(Math.round).join()},${.5 * h.on})`); ctx.fillStyle = q; ctx.fill(); ctx.restore(); T0(); }
/* LA SOMBRA LARGA de alguien de pie en (x, z), del lado contrario a la Rendija ('frente'). o: { ancho (60 cm), largo (520), a (.5), zs } */
function luzSombraSK(put_, x, z, t, o = {}) { const h = LUZ_SK.R.find(q => !q.perf); if (!h || h.suelo === null || z >= h.z - 20 || z - CAM.z < 40) return; const dx = x - h.x, dz = z - h.z, L = Math.hypot(dx, dz) || 1, lg = Math.min(o.largo ?? 520, (z - CAM.z - 32) / Math.max(.05, -dz / L)), w = (o.ancho ?? 60) / 2, a = (o.a ?? .5) * h.on / (1 + Math.abs(dx) / 900), ux = dx / L, uz = dz / L, P = (q, m) => toPx(PJ(x + ux * q - uz * m, -h.suelo, z + uz * q + ux * m)); if (lg < 5) return;
  (put_ || ((_, f) => f()))(o.zs ?? h.z - 3, () => { const A = P(0, -w), B = P(0, w), C = P(lg, w * 1.5), D = P(lg, -w * 1.5); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const q = ctx.createLinearGradient(0, A[1], 0, C[1] + .01); q.addColorStop(0, `rgba(22,16,40,${a})`); q.addColorStop(1, 'rgba(22,16,40,0)'); ctx.fillStyle = q; ctx.beginPath(); for (const p of [A, B, C, D]) ctx.lineTo(p[0], p[1]); ctx.fill(); ctx.restore(); T0(); }); }

/* EL VELO: la luz que lo atraviesa llega de color (tonoLuzSK) y suave. El velo en sí lo dibuja sk11VeloSK; aquí, lo que hace con la luz. (x, alto, z): su centro; r (170 cm): su radio, abierto del todo.
   on (de serie veloSK(t)), col (tonoLuzSK(t)), foco (.55: cuánto baña a los dos por delante; 0 lo quita). El orden con luzRendijaSK da igual; las dos, antes que luzActorSK */
function luzVeloSK(put_, t, o = {}) { const u = luzClSK(o.on ?? veloSK(t)), col = o.col || tonoLuzSK(t); if (u < .01) return { u: 0, col, r: 0 }; const x = o.x ?? 0, y = o.alto ?? 90, z = o.z ?? 900, r = (o.r ?? 170) * luzMzSK(.25, 1, u), p = toPx(PJ(x, -y, z)); if (z - CAM.z < 20) return { u, col, r };
  LUZ_SK.V.push({ u, col, x, y, z, rc: r, px: p[0], py: p[1], r: r * PS(z) * U }); const h = LUZ_SK.R[0], ld = h && h.perf ? h.lado : -1, f = o.foco ?? .55; if (f > 0) luzFocoSK(x + ld * r * .55, y, z, r * 1.5, { col: luzMz3SK(col, [255, 255, 255], .25), k: f * u, aire: .14, colAire: col, actor: 0 }); return { u, col, r }; }

/* ---------- los personajes ---------- */
/* { luz, borde, trasluz, trasCol } para skiSK, brusca, pliego y compañía (repLucesSK). Velas: un filo dorado por su lado. Rendija: contraluz (la figura se oscurece, el canto se enciende de blanco).
   Las luces se ponen ANTES. o: { alto (90: a qué altura se mide), filo (.45: el filo de siempre, por arriba; 0 lo quita), k (1), sombra (.8: cuánto se oscurece a contraluz), tapa (1: tapa la raya blanca que tenga detrás) } */
function luzActorSK(x, z, t, o = {}) { const S = LUZ_SK, luz = [], borde = [], al = o.alto ?? 90, K = o.k ?? 1; let m = null, q0 = 0, tr = 0, trc = LUZ_COL_SK.blanco;
  for (const f of S.F) { if (!f.m || !f.act) continue; const [fx, fy, fz, r] = f.m, d = Math.hypot(fx - x, (fy - al) * .6, fz - z), q = f.k * luzSuSK(1 - d / (r * 1.25)); if (q > q0) { q0 = q; m = f; } }
  let c = 0; for (const h of S.R) { const V = S.V[0], dx = h.x - x; let q, col = h.col || (V ? LUZ_COL_SK.blanco : tonoLuzSK(t)), su = o.sombra ?? .8;
    if (h.perf) { const u = -h.lado * dx / h.largo; if (u < -.05) continue; q = h.on * luzMzSK(.45, 1, luzCaeSK(Math.max(0, u))); if (V && h.lado * (x - V.x) > -20) { col = luzMz3SK(col, V.col, V.u); su *= 1 - .55 * V.u; luz.push({ col: V.col.map(v => v * .55), a: .14 * V.u }); } const l = h.lado < 0 ? 'der' : 'izq', la = h.lado < 0 ? 'arribaDer' : 'arribaIzq'; borde.push({ col, a: Math.min(1, .5 * q + .15) * K, lado: la, fuera: true }, { col, a: Math.min(1, .35 + .75 * q) * K, lado: l, grosor: q > .62 ? 2 : 1, fuera: true }); }
    else { if (z > h.z) continue; q = h.on * (.3 / (1 + Math.abs(dx) / 700) + .7 * Math.exp(-Math.abs(dx) / 260)); const cerca = Math.exp(-Math.abs(dx) / 90); borde.push({ col, a: Math.min(1, .2 + .95 * q) * K, lado: dx >= 0 ? 'der' : 'izq', grosor: q > .7 ? 2 : 1, fuera: true }); if (cerca > .2) borde.push({ col, a: .8 * cerca * h.on * K, lado: dx >= 0 ? 'izq' : 'der', fuera: true }); borde.push({ col, a: .55 * q * K, lado: 'arriba', fuera: true }); }
    c = Math.max(c, q); if (q > tr) { tr = q; trc = col; } if (su * q > .03) luz.unshift({ col: LUZ_COL_SK.sombra, a: Math.min(1, su * q), modo: 'multiply' }); if ((o.tapa ?? 1) > 0) luz.push({ tapa: o.tapa ?? 1 }); }
  const fr = (o.filo ?? .45) * (1 - .6 * q0) * (1 - .8 * c), dx = m ? m.m[0] - x : 0; if (fr > .03) borde.unshift({ col: luzMz3SK(LUZ_COL_SK.frio, LUZ_COL_SK.oro, S.v), a: fr * K, lado: m && dx < 0 ? 'arribaDer' : m ? 'arribaIzq' : 'arriba', fuera: true });
  if (m && q0 > .03) { const cara = luzClSK((z - m.m[2] + 20) / 80); luz.push({ col: m.col.map(v => v * .5), a: Math.min(.15, (.05 + .12 * cara) * q0 * K) }); borde.push({ col: luzMz3SK(m.col, LUZ_COL_SK.oro, .4), a: Math.min(1, 1.15 * q0 * K), lado: Math.abs(dx) < 6 ? 'arriba' : dx < 0 ? 'izq' : 'der', grosor: q0 > .65 ? 2 : 1, fuera: true }); }
  if (!S.R.length && m) { tr = .45 * q0 * luzClSK((m.m[2] - z + 40) / 80); trc = m.col; }
  return { luz, borde, trasluz: Math.round(luzClSK(tr) * 16) / 16, trasCol: trc.map(Math.round) }; }
/* SKI ya es oscuro: casi sin sombra encima, y el filo un poco más vivo */
function luzSkiSK(x, z, t, o = {}) { return luzActorSK(x, z, t, { sombra: .2, filo: .6, ...o }); }
/* la máscara no se pierde nunca: un poco de luz en la cara (y más mientras habla Grímr). R: lo que devuelve ski11SK. o: { k (.5), r (24 cm) } */
function luzCaraSK(R, t, o = {}) { if (!R || !R.cara) return null; let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t > d.t - .12 && t < z + .3) h = Math.max(h, Math.min(1, (t - d.t + .12) / .15, (z + .3 - t) / .3)); } return luzFocoSK(R.cara[0], R.cara[1], R.cara[2], o.r ?? 24, { col: [255, 226, 190], k: (o.k ?? .5) + .35 * h, aire: .16 * h, colAire: LUZ_COL_SK.ambar, color: .8, actor: 0 }); }
/* el filo de luz SOLO en el contorno de fuera (borde: { fuera: true }): repBordeSK también enciende cada pliegue de dentro, y SKI deja de ser una figura oscura */
function luzFiloSK(c, lado, n) { const key = lado + n; c._filoSK = c._filoSK || {}; if (c._filoSK[key]) return c._filoSK[key]; const G = c.grid, w = c.width, h = c.height, d = { izq: [-1, 0], der: [1, 0], arriba: [0, -1], abajo: [0, 1], arribaIzq: [-1, -1], arribaDer: [1, -1] }[lado] || [0, -1], ch = (x, y) => { const r = G[y], q = r && r[x]; return !q || q === ' ' ? '.' : q; };
  let F = c._fueraSK; if (!F) { F = c._fueraSK = new Uint8Array((w + 2) * (h + 2)); const P = [[-1, -1]]; F[0] = 1; while (P.length) { const [x, y] = P.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < -1 || Y < -1 || X > w || Y > h) continue; const k = (Y + 1) * (w + 2) + X + 1; if (F[k] || (X >= 0 && Y >= 0 && X < w && Y < h && ch(X, Y) !== '.')) continue; F[k] = 1; P.push([X, Y]); } } }
  const fu = (x, y) => x < 0 || y < 0 || x >= w || y >= h || F[(y + 1) * (w + 2) + x + 1] === 1, m = mk(w, h), g = m.getContext('2d'), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = ch(x, y); if (q === '.' || q === 'K') continue; let e = false; for (let s = 1; s <= n + 1; s++) { const X = x + d[0] * s, Y = y + d[1] * s; if (fu(X, Y)) { e = true; break; } if (ch(X, Y) !== 'K' && s >= n) break; } if (e) { const k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = im.data[k + 3] = 255; } }
  g.putImageData(im, 0, 0); return c._filoSK[key] = m; }
/* una figura que tapa lo que la Rendija tiene de duro (la abertura y la raya): su silueta se quita de esa parte del mapa. Los px, como los de repLucesSK */
function luzTapaSK(c, fx, fy, cell, flip, k = 1) { const S = LUZ_SK; if (!S.R.length) return; const d = luzDivSK(), q = luzLzSK('tapa', Math.ceil(W / d), Math.ceil(H / d)), g = q.g; if (!S.tapa) { g.clearRect(0, 0, q.width, q.height); S.tapa = true; } const cx = (c.foot ?? c.width / 2) + .5, s = cell / d; g.globalAlpha = k; g.imageSmoothingEnabled = false; g.translate(fx / d, fy / d); g.scale(flip ? -1 : 1, 1); g.drawImage(c, -cx * s, -c.height * s, c.width * s, c.height * s); }
/* las capas de luz de un sprite se componen a su tamaño y se pegan una vez (de ../../cap7/src/97_integracion.js: mismo dibujo, la tercera parte del coste), y además entiende `fuera` y `tapa` */
const LUZ_BASE_SK = repLucesSK;
repLucesSK = function (c, fx, fy, cell, flip, o) { const capas = []; for (const l of [].concat(o.luz ?? [])) { if (typeof l === 'number') { if (l < .99) capas.push([c, [6, 8, 20], 1 - l, 'source-over']); } else if (l && l.tapa) luzTapaSK(c, fx, fy, cell, flip, l.tapa * (o.a ?? 1)); else if (l && l.col) capas.push([c, l.col, l.a ?? .4, l.modo || 'screen']); }
  for (const b of [].concat(o.borde ?? [])) { if (!b || (b.a ?? .7) < .02) continue; let lado = b.lado || 'arriba'; if (flip) lado = { izq: 'der', der: 'izq', arribaIzq: 'arribaDer', arribaDer: 'arribaIzq' }[lado] || lado; capas.push([(b.fuera && c.grid ? luzFiloSK : repBordeSK)(c, lado, b.grosor || 1), b.col || [255, 255, 255], b.a ?? .7, b.modo || 'screen', lado + (b.grosor || 1) + (b.fuera ? 'f' : '')]); }
  if (o.sil) capas.push([c, o.sil, 1, 'source-over']); const V = capas.filter(k => k[2] >= .02); if (!V.length) return; if (o.a != null && o.a < 1) return LUZ_BASE_SK(c, fx, fy, cell, flip, o);
  /* lo ya compuesto se guarda con el sprite (alfas en doce escalones): una multitud quieta no se vuelve a componer en cada cuadro */
  const w = c.width, h = c.height, S = LUZ_SK.C, clave = V.map(k => { k[2] = Math.max(1, Math.round(Math.min(1, k[2]) * 12)) / 12; return (k[4] || '') + k[1].map(v => v >> 3).join() + '|' + k[2].toFixed(2) + k[3]; }).join(';'), mem = c._luzSK || (c._luzSK = new Map()); let A = mem.get(clave);
  if (A) { mem.delete(clave); mem.set(clave, A); } else { if (mem.size >= 4) { const v = mem.keys().next().value; A = mem.get(v); mem.delete(v); } else { A = mk(w, h); A.g = A.getContext('2d'); } mem.set(clave, A);
    let M = S.spM; if (!M || M.width < w || M.height < h) { M = S.spM = mk(Math.max(w, 160, M ? M.width : 0), Math.max(h, 160, M ? M.height : 0)); M.g = M.getContext('2d'); } const g = A.g, gm = M.g; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.drawImage(c, 0, 0);
    for (const [mas, col, a, modo] of V) { gm.globalCompositeOperation = 'source-over'; gm.clearRect(0, 0, w, h); gm.drawImage(mas, 0, 0); gm.globalCompositeOperation = 'source-in'; gm.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; gm.fillRect(0, 0, w, h); g.globalCompositeOperation = modo; g.globalAlpha = Math.min(1, a); g.drawImage(M, 0, 0, w, h, 0, 0, w, h); } }
  const cx = (c.foot ?? w / 2) + .5, sx = flip ? -1 : 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.translate(Math.round(fx - cx * cell * sx), Math.round(fy - h * cell)); ctx.scale(sx, 1); ctx.drawImage(A, 0, 0, w, h, 0, 0, w * cell, h * cell); ctx.restore(); T0(); };

/* ---------- lo que flota y lo que destella ---------- */
/* polvo en el aire. o: { n (50), k (.8), col (dorado), z0 y z1 (300…1600: a qué distancia de la cámara), ancho (cm; de serie, lo que se ve), y0 y y1 (0…400: entre qué alturas), sube (6 cm/s) } */
function luzMotasSK(put_, t, o = {}) { const n = o.n ?? 50, z0 = o.z0 ?? 300, z1 = o.z1 ?? 1600, y0 = o.y0 ?? 0, y1 = o.y1 ?? 400, px = Math.max(1, Math.round(H / 540)); (put_ || ((_, f) => f()))(CAM.z + z0, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgb(${(o.col || [255, 226, 150]).join()})`;
  for (let i = 0; i < n; i++) { const h = q => luzHSK(i + 31, q), dz = z0 + (z1 - z0) * h(1), z = CAM.z + dz, s = PS(z), an = o.ancho ?? SW / s, x = CAM.x + (luzModSK(h(2) + (Math.sin(t * .13 + i) * 20 + t * (h(4) - .5) * 8) / an, 1) - .5) * an, y = y0 + luzModSK(h(3) * (y1 - y0) + t * (o.sube ?? 6) * (.4 + h(5)) + Math.sin(t * .5 + i * 2) * 8, y1 - y0), p = toPx(PJ(x, -y, z)), u = (y - y0) / (y1 - y0), r = dz < z0 + (z1 - z0) * .3 ? px * 2 : px; ctx.globalAlpha = luzClSK((o.k ?? .8) * (.2 + .8 * Math.sin(t * (.6 + h(6)) + i) ** 2) * Math.min(1, u * 6, (1 - u) * 6)); ctx.fillRect(Math.round(p[0]), Math.round(p[1]), r, r); } ctx.restore(); T0(); }); }
/* EL DESTELLO de la pierna en la raya blanca, clavado en destellosSK(). Se llama en cada cuadro con el punto de la bota; devuelve 0…1 (0: ahora no hay). o: { k, r (46 cm), desde (un segundo propio en vez de los de destellosSK) } */
function luzDestelloSK(x, y, z, t, o = {}) { let e = 9; for (const q of o.desde !== undefined ? [o.desde] : destellosSK()) if (t >= q && t - q < e) e = t - q; if (e > .42 || z - CAM.z < 20) return 0; const u = (e < .05 ? e / .05 : Math.pow(1 - (e - .05) / .37, 1.6)) * (o.k ?? 1), r = o.r ?? 46; luzFocoSK(x, y, z, r * 2.2, { col: LUZ_COL_SK.blanco, k: u, aire: .8, actor: 0 });
  luzBrillaSK(() => { const p = toPx(PJ(x, -y, z)), s = PS(z) * U, c = Math.max(1, Math.round(H / 360)), L = Math.round(r * s * u / c), P = (a, b, w, h) => ctx.fillRect(Math.round(p[0]) + a * c, Math.round(p[1]) + b * c, w * c, h * c); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.min(1, u * 1.3); ctx.fillStyle = 'rgb(255,255,255)'; P(-L, 0, L * 2 + 1, 1); P(0, -L, 1, L * 2 + 1); const m = Math.round(L * .4); P(-m, -1, m * 2 + 1, 3); P(-1, -m, 3, m * 2 + 1); const q = Math.round(L * .2); P(-q, -q, q * 2 + 1, q * 2 + 1); T0(); }); return u; }

/* ---------- el cierre: el color, la penumbra, el aire y lo que brilla ---------- */
/* una mancha redonda, pintada una vez por color (96 × 96). 'luz': del centro casi blanco al canto cálido; 'aire': más cerrada; 'hueco': solo alfa */
function luzSprSK(tipo, col) { const S = LUZ_SK.S, k = tipo + col.map(v => v >> 3).join(); let c = S.get(k); if (c) return c; if (S.size > 90) S.clear(); c = mk(96, 96); const g = c.getContext('2d'), q = g.createRadialGradient(48, 48, 0, 48, 48, 48), C = u => col.map((v, i) => Math.round(luzClSK(tipo === 'luz' ? luzMzSK(luzMzSK(v, 255, .35 * (1 - u)), v * [.98, .72, .62][i] + 0, col[0] > col[2] + 30 ? u * u * .9 : 0) : v, 0, 255))).join();
  for (let i = 0; i <= 12; i++) { const u = i / 12, w = Math.pow(1 - luzSuSK(u), tipo === 'aire' ? 2.2 : 1.05); q.addColorStop(u, `rgba(${C(u)},${w})`); } g.fillStyle = q; g.fillRect(0, 0, 96, 96); S.set(k, c); return c; }
function luzManchaSK(g, f, d, tipo, a, col, kr = 1) { const r = f.r / d * kr; if (r < .5 || a < .004 || f.fuera) return; g.globalAlpha = Math.min(1, a); g.drawImage(luzSprSK(tipo, col), f.px / d - r, f.py / d - r * f.asp, r * 2, r * 2 * f.asp); }
/* un grano finísimo en el mapa: sin él, los degradados hacen escalones */
function luzGranoSK(g, w, h) { const S = LUZ_SK; if (!S.grano) { const c = mk(64, 64), q = c.getContext('2d'), im = q.createImageData(64, 64), az = mulberry32(1111); for (let i = 0; i < 4096; i++) { const v = az(); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v < .5 ? 0 : 255; im.data[i * 4 + 3] = 3; } q.putImageData(im, 0, 0); S.grano = c; } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = g.createPattern(S.grano, 'repeat'); g.fillRect(0, 0, w, h); }
/* pega un mapa pequeño sobre el cuadro, solo el trozo que hace falta (caja en celdas del mapa) */
function luzPegaSK(c, modo, x0 = 0, y0 = 0, x1 = c.width, y1 = c.height) { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(c.width, Math.ceil(x1)); y1 = Math.min(c.height, Math.ceil(y1)); if (x1 <= x0 || y1 <= y0) return; const ex = W / c.width, ey = H / c.height; ctx.globalCompositeOperation = modo; ctx.drawImage(c, x0, y0, x1 - x0, y1 - y0, x0 * ex, y0 * ey, (x1 - x0) * ex, (y1 - y0) * ey); }
/* lo duro de la Rendija (la abertura y la raya), en el mapa y sin las figuras que tiene delante */
function luzDuroSK(w, h, d) { const S = LUZ_SK, c = luzLzSK('duro', w, h), g = c.g; g.clearRect(0, 0, w, h); for (const q of S.R) { g.globalAlpha = Math.min(1, q.on * 1.1); g.fillStyle = `rgb(${(q.col || LUZ_COL_SK.blanco).map(Math.round).join()})`; const y0 = Math.max(-1, q.top / d), y1 = Math.min(h + 1, q.bot / d); if (q.perf) { const a = q.px / d, b = a - q.lado * q.an * q.s / d; g.fillRect(Math.min(a, b) - .5, y0, Math.abs(b - a) + 1, y1 - y0); } else g.fillRect((q.px - q.hw) / d - .5, y0, q.hw * 2 / d + 1, y1 - y0); if (q.suelo !== null && -CAM.y > q.suelo) { luzRayaCaminoSK(g, q, d); g.fill(); } }
  if (S.tapa) { g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out'; g.drawImage(S.C.tapa, 0, 0); } return c; }
function luzCierraSK(t) { const S = LUZ_SK; if (!S.on && !S.F.length && !S.R.length && !S.ciega) { luzSueltaSK(); return; }
  if (!S.on && (S.F.length || S.R.length)) luzAmbSK('velas'); const d = luzDivSK(), w = Math.ceil(W / d), h = Math.ceil(H / d), gris = 1 - S.color; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = false;
  if (S.on) { for (const q of S.R) luzHojaSK(t, q); const duro = S.R.length ? luzDuroSK(w, h, d) : null;
    /* 1 · el color se va de lo que está a oscuras */
    if (gris > .03) { const c = luzLzSK('gris', w, h), g = c.g; g.clearRect(0, 0, w, h); g.fillStyle = `rgba(128,128,128,${gris})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out'; for (const f of S.F) if (f.color) { luzManchaSK(g, f, d, 'hueco', f.k * f.color, [0, 0, 0], 1.05); } g.globalAlpha = 1; for (const q of S.R) g.drawImage(q.c, 0, 0); luzPegaSK(c, 'saturation'); }
    /* 2 · la penumbra */
    const amb = S.amb, col = k => `rgb(${amb.map(v => Math.round(Math.min(255, v * k))).join()})`;
    if (Math.min(...amb) < 250) { const c = luzLzSK('mapa', w, h), g = c.g, q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, col(S.cielo)); q.addColorStop(S.hz, col(1)); q.addColorStop(1, col(S.pie)); g.fillStyle = q; g.fillRect(0, 0, w, h);
      if (S.vin > .01) { const q = g.createRadialGradient(w / 2, h * .52, h * .42, w / 2, h * .52, Math.hypot(w, h) * .56), v = S.v > .5 ? '44,14,24' : '12,10,34'; q.addColorStop(0, `rgba(${v},0)`); q.addColorStop(1, `rgba(${v},${S.vin})`); g.fillStyle = q; g.fillRect(0, 0, w, h); }
      g.globalCompositeOperation = 'lighten'; g.imageSmoothingEnabled = true; for (const f of S.F) luzManchaSK(g, f, d, 'luz', f.k, f.col); g.globalAlpha = 1; for (const q of S.R) { g.drawImage(q.c, 0, 0); g.drawImage(q.c, 0, 0); } if (duro) g.drawImage(duro, 0, 0); luzGranoSK(g, w, h); luzPegaSK(c, 'multiply'); }
    /* 3 · el aire encendido alrededor de cada foco */
    const A = S.F.filter(f => f.aire > .01 && !f.fuera); if (A.length) { const c = luzLzSK('aire', w, h), g = c.g; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; for (const f of A) { const r = f.r * .8; luzManchaSK(g, f, d, 'aire', f.k * f.aire, f.colAire, .8); x0 = Math.min(x0, (f.px - r) / d); x1 = Math.max(x1, (f.px + r) / d); y0 = Math.min(y0, (f.py - r * f.asp) / d); y1 = Math.max(y1, (f.py + r * f.asp) / d); } luzPegaSK(c, 'source-over', x0, y0, x1, y1); } }
  if (S.ciega > .01) { ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(${S.ciegaCol.map(Math.round).join()},${S.ciega})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0(); luzSueltaSK(); }
function luzSueltaSK() { for (const f of LUZ_SK.B) { ctx.save(); T0(); f(); ctx.restore(); } LUZ_SK.B.length = 0; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; T0(); }
