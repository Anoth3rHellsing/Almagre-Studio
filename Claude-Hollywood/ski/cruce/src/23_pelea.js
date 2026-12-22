/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · EL KIT DE PELEA (prefijo pel)
   1 · LAS PISTAS: un actor es una lista de fotogramas clave [t, { x, y, z, anim, u, dir, rot… }, 'ease']; pelPistaCR(K, t) da su estado en t.
       Los números se interpolan hasta el fotograma que los nombra; lo demás cambia de golpe en su instante. `salto: h` en el fotograma de
       llegada mete una parábola de h cm. Todo es función de t.
   2 · LAS POSES DE PELEA DE SKI: animaciones propias (vocabulario de SKI_ANIM_34) y `girado`: cualquier pose tumbada de espaldas, girando la
       rejilla del dibujo (no el lienzo): el píxel sigue en su sitio.
   3 · EL DE PAPEL: el rig de SKI pasado a folio (blanco, impreso, con hiedra y una amapola), con agujeros donde SKI lleva éter y la espada recta.
   4 · EL GIGANTE: el mismo dibujo, donde cada píxel es un folio.
   5 · EFECTOS: rasgar, papelillos, salpicaduras, polvo, líneas de golpe.
   ===================================================================== */
const PEL_CR = {};
const pelU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const pelS = (t, a, b) => sm(pelU(t, a, b));
const PEL_EASE_CR = { lin: u => u, in: u => u * u, out: u => 1 - (1 - u) * (1 - u), golpe: u => u * u * u, ini: () => 0 };
function pelPistaCR(K, t) { if (!K._p) { const st = {}; K._p = K.map(([t0, o, e], i) => { const an = o.anim !== undefined || o.pose !== undefined; for (const k in o) if (k !== 'salto') st[k] = o[k]; if (an) st.t0 = o.t0 ?? t0; for (const k in st) if (st[k] === null) delete st[k]; return { t: t0, o, e, st: { ...st } }; }); }
  const L = K._p; if (t <= L[0].t) return { ...L[0].st, antes: t < L[0].t }; let i = L.length - 1; while (L[i].t > t) i--;
  const a = L[i], b = L[i + 1], r = { ...a.st }; if (!b) return r; const u0 = pelU(t, a.t, b.t), v = (PEL_EASE_CR[b.e] || sm)(u0);
  for (const k in b.o) if (typeof b.o[k] === 'number' && typeof a.st[k] === 'number' && k !== 't0' && k !== 'dir' && k !== 'i') r[k] = lerp(a.st[k], b.o[k], v);
  if (b.o.salto) r.y = (r.y || 0) + b.o.salto * 4 * u0 * (1 - u0); r.mueve = b.o.x !== undefined && Math.abs((b.o.x ?? 0) - (a.st.x ?? 0)) > 1; return r; }
/* la parada de imagen: durante d segundos se ve el cuadro del golpe y después se recupera el tiempo perdido en 2·d (sin saltos) */
function pelParadaCR(t, G, d = .09) { for (const g of G) { const D = Array.isArray(g) ? g[1] : d, g0 = Array.isArray(g) ? g[0] : g; if (t < g0) continue; if (t < g0 + D) return g0; if (t < g0 + 3 * D) return g0 + (t - g0 - D) * 1.5; } return t; }
/* el temblor de cámara de una lista de golpes [t, fuerza] */
function pelTiembla(t, G) { let s = 0; for (const [g, k] of G) if (t >= g && t < g + .4) s = Math.max(s, k * (1 - (t - g) / .4)); return s; }

/* ===================================================================== 2 · LAS POSES DE SKI ===================================================================== */
let PEL_SENT_CR = false;
{ const f0 = ski34Faldon, s0 = ski34, t0 = ski34Tumbado;
  /* sentado, el faldón se queda en el regazo (de pie cuelga hasta media pierna: sentado parecía otro par de piernas cortadas) */
  ski34Faldon = function (ph = 0, abre = 0) { if (!PEL_SENT_CR) return f0(ph, abre); const g = skiBlank();
    for (let y = 34; y <= 38; y++) for (let x = 15; x <= 27 + (y - 34) * .5; x++) { let c = (x - 15) % 4 === 2 ? 'a' : 'A'; if (x === 15) c = 'J'; if (y === 38) c = 'a'; skiSet(g, x, y, c); } return g; };
  ski34 = function (o = {}) { const p = PEL_SENT_CR; PEL_SENT_CR = !!o.sent; try { return s0(o); } finally { PEL_SENT_CR = p; } };
  /* girado (grados, hacia atrás): la pose de pie, tumbada sobre la espalda; el píxel más bajo del cuerpo queda en el suelo (alza: por encima) */
  ski34Tumbado = function (o = {}) { if (o.girado === undefined) return t0(o); const g = s0({ ...o, tumbado: undefined, dx: 0, dy: 0, bajoSuelo: true }), h = g.length, w = g[0].length, a = o.girado * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cx = SKI_OX + 21, cy = SKI_OY + 36, out = skiBlank();
    /* directo solo para medir; el dibujo, a la inversa (sin huecos) */ let bajo = -1e9; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] !== '.') { const ex = x - cx, ey = y - cy, Y = ey * ca - ex * sa; if (Y > bajo) bajo = Y; }
    const oy = SKI_OY + 59 - Math.round(bajo) - (o.alza || 0) + 2, ox = SKI_OX + 22 + (o.dx || 0);
    for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { const dx = X - ox, dy = Y - oy, x = Math.round(cx + dx * ca - dy * sa), y = Math.round(cy + dx * sa + dy * ca); const c = g[y] && g[y][x]; if (c && c !== '.') out[Y][X] = c; }
    const M = p => { if (!p) return p; const ex = p[0] + SKI_OX - cx, ey = p[1] + SKI_OY - cy; return [ex * ca + ey * sa + ox - SKI_OX, -ex * sa + ey * ca + oy - SKI_OY]; }; out.mano = M(g.mano); out.manoI = M(g.manoI); if (g.punta && g.punta.length) out.punta = M(g.punta);
    for (let y = SKI_OY + 61; y < h; y++) out[y].fill('.'); return out; }; }
{ const P4 = skiPunta4, ML = { manosLibres: true }, r = Math.round, sin = Math.sin, cos = Math.cos, TA = Math.PI * 2;
  const G = { cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'] }, LU = { dy: 2, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'] };
  const SU = f => ({ dy: 21, sent: true, cerca: [[31, 50], [36, 57], 'plano'], lejos: [[35, 50], [41, 57], 'plano'], ...f });         /* sentado en el suelo: las rodillas arriba y las botas apoyadas */
  const BA = f => ({ dy: 21, sent: true, bajoSuelo: true, cerca: [[30, 58], [32, 70], 'plano'], lejos: [[33, 57], [36, 69], 'plano'], ...f });   /* en un asiento de 34 cm: el muslo en el asiento, la espinilla colgando y la bota en el suelo */
  const dos = (H, esp) => ({ bC: { el: [r((H[0] - 16) * .55) - 1, r((H[1] - 25) * .5) + 2], ha: [H[0] - 16, H[1] - 25], esp }, bL: { el: [r((H[0] - 29) * .5), r((H[1] - 24) * .5) + 2], ha: [H[0] - 29, H[1] - 24] } });
  Object.assign(SKI_ANIM_34, {
    /* --- las que estaban con las piernas mal --- */
    sueloVaso: [0, 0, 1, 0].map((s, i) => P4(SU({ capa: i / 4, hx: -1, hy: 1 + s, bL: { el: [4, -5], ha: [6, -13 + s] }, bC: { el: [-4, 5], ha: [-8, 8], esp: 186 }, ojos: ['sarcasmo', 'sarcasmo', 'parpadeo', 'dolor'][i] }))),
    fuente: [0, 0, 1, 0].map((s, i) => P4(SU({ capa: i / 4, hx: 1, hy: 2 + s, brazoDelante: true, bC: { el: [6, 3], ha: [11, 0], esp: 64 }, bL: { el: [3, 4], ha: [7, 1] }, ojos: ['sarcasmo', 'triste', 'parpadeo', 'sarcasmo'][i] }))),
    banco: [[9, -2, 8, 2, 1], [10, -5, 10, 0, 1], [8, 1, 7, 5, 0], [11, -3, 11, -2, 1], [9, 0, 8, 3, 0], [7, 4, 6, 6, 0]].map(([lx, ly, cx, cy, pa], i) => P4(BA({ ...ML, capa: i / 6, hy: 1, hx: i === 3 ? 2 : 1, brazoDelante: true,
      bL: { el: [r(lx / 2) + 1, r(ly / 2) + 2], ha: [lx, ly] }, palma: !!pa, bC: { el: [r(cx / 2) + 1, r(cy / 2) + 2], ha: [cx, cy] }, ojos: i === 4 ? 'parpadeo' : i % 2 ? 'sarcasmo' : 'neutro' }))),
    bancoVale: [0, 1].map((s, i) => P4(BA({ ...ML, capa: i / 2, hy: 1, hx: 2, brazoDelante: true, bL: { el: [5, 0], ha: [9, -6 + s] }, bC: { el: [3, 5], ha: [6, 6] }, ojos: s ? 'sarcasmo' : 'neutro' }))),
    /* en la silla libre: al borde, las manos en las rodillas, tieso; luego baja los hombros; con patitos encima */
    silla: [0, 0, 1, 0].map((s, i) => P4(BA({ ...ML, capa: i / 4, hy: s, hx: 0, brazoDelante: true, bC: { el: [5, 6], ha: [10, 8] }, bL: { el: [2, 6], ha: [5, 8] }, ojos: i === 2 ? 'parpadeo' : 'neutro' }))),
    sillaFloja: [0, 1, 1, 0].map((s, i) => P4(BA({ ...ML, capa: i / 4, hy: 2 + s, hx: 1, hombros: 1, brazoDelante: true, bC: { el: [4, 7], ha: [9, 9] }, bL: { el: [2, 6], ha: [5, 9] }, ojos: i === 2 ? 'parpadeo' : 'neutro' }))),
    sillaMira: [0, 1].map((s, i) => P4(BA({ ...ML, capa: i / 2, hy: 1, hx: -1, cabezaAtras: true, brazoDelante: true, bC: { el: [4, 7], ha: [9, 9] }, bL: { el: [2, 6], ha: [5, 9] }, ojos: 'neutro' }))),
    /* el bar: la hoja clavada en la barra, el vaso en alto en la otra mano; tieso tras el toque */
    clavada: [0, 1].map(k => P4({ ...G, hx: 1 + k, brazoDelante: true, bC: { el: [6, 4], ha: [11, 3 + k], esp: -4 }, bL: { el: [6, -7], ha: [5, -18] }, ojos: k ? 'dolor' : 'sarcasmo' })),
    clavadaMira: [0, 1].map(k => P4({ ...G, hx: 1, brazoDelante: true, bC: { el: [6, 4], ha: [11, 3], esp: -4 }, bL: { el: [6, -7], ha: [5, -18] }, ojos: k ? 'parpadeo' : 'neutro' })),
    tajoVaso: [P4({ ...G, brazoDelante: true, bC: { el: [-2, -5], ha: [-2, -11], esp: 128 }, bL: { el: [6, -5], ha: [6, -15] }, ojos: 'sarcasmo' }), P4({ ...LU, brazoDelante: true, bC: { el: [6, -3], ha: [11, -5], esp: 50 }, bL: { el: [6, -7], ha: [5, -18] }, ojos: 'sarcasmo' }), P4({ ...G, brazoDelante: true, bC: { el: [6, 4], ha: [11, 3], esp: -4 }, bL: { el: [6, -7], ha: [5, -18] }, ojos: 'sarcasmo' })],
    tiesoVaso: [P4({ bC: { el: [2, 6], ha: [3, 12], esp: -62 }, bL: { el: [6, -7], ha: [5, -18] }, ojos: 'alarma' })],
    tajoBajo: [P4({ ...G, brazoDelante: true, bC: { el: [-4, 5], ha: [-8, 9], esp: 200 }, bL: { el: [2, 5], ha: [0, 10] }, ojos: 'sarcasmo' }), P4({ ...LU, hx: 2, hy: 3, brazoDelante: true, bC: { el: [3, 8], ha: [5, 15], esp: -34 }, bL: { el: [1, 7], ha: [2, 13] }, ojos: 'alarma' }), P4({ ...LU, hx: 3, hy: 3, brazoDelante: true, bC: { el: [6, 7], ha: [11, 13], esp: -14 }, bL: { el: [3, 7], ha: [5, 13] }, ojos: 'alarma' }), P4({ ...LU, hx: 2, hy: 2, brazoDelante: true, bC: { el: [7, 5], ha: [13, 8], esp: 20 }, bL: { el: [4, 6], ha: [7, 10] }, ojos: 'sarcasmo' })],
    /* --- caer --- */
    /* de espaldas: el golpe en la cara, los brazos al aire, los pies que se van y la espalda en el suelo, con un bote */
    caeEspaldas: [P4({ dx: -1, hx: -3, hy: -1, bC: { el: [-2, 1], ha: [-5, -2], esp: 150 }, bL: { el: [4, -1], ha: [8, -4] }, ojos: 'alarma', vuelo: -.2 }),
      ...[[16, 1, 2], [36, 3, 1], [60, 4, 0], [82, 3, -2], [90, 0, -3], [90, 3, -4], [90, 0, -5], [90, 0, -5]].map(([gi, al, dx], i) => ({ ...P4({ capa: i / 8, hx: i < 4 ? -2 : i === 5 ? 1 : 0, cerca: [[i < 4 ? 26 : 28, 46], [i < 4 ? 30 : 20 + (i === 6 ? 2 : 0), i < 4 ? 53 : 56], 'aire'], lejos: [[i < 4 ? 29 : 26, 45], [i < 4 ? 35 : 24, i < 4 ? 50 : 56], 'aire'],
        bC: { el: [i < 4 ? 3 : -3, i < 4 ? -4 : 3], ha: [i < 4 ? 7 : -2, i < 4 ? -9 : 9], esp: i < 4 ? 70 : -80 }, bL: { el: [i < 4 ? 5 : 3, i < 4 ? -3 : -4], ha: [i < 4 ? 10 : 4, i < 4 ? -8 : -11] }, ojos: i < 4 ? 'alarma' : i < 7 ? 'dolor' : 'sarcasmo' }), tumbado: true, girado: gi, alza: al, dx }))],
    /* tumbado de espaldas, mirando al cielo (bucle) */
    bocarriba: [0, 0, 1, 0].map((s, i) => ({ ...P4({ capa: i / 4, hx: s, cerca: [[28, 47], [20, 56], 'aire'], lejos: [[26, 46], [24, 56], 'aire'], bC: { el: [-3, 3], ha: [-2, 9], esp: -80 }, bL: { el: [3, -4], ha: [4, -11] }, ojos: i === 2 ? 'parpadeo' : 'neutro' }), tumbado: true, girado: 90, alza: 0, dx: -5 })),
    /* de espaldas y se arrastra hacia atrás con los codos y los talones */
    arrastraAtras: Array.from({ length: 4 }, (_, i) => P4(SU({ capa: i / 4, hx: -2, hy: i % 2, dx: [0, -1, -2, -1][i], cerca: [[30 + (i % 2) * 2, 49 + (i % 2)], [36 + (i < 2 ? 2 : -1), 57], 'plano'], lejos: [[33, 50 - (i % 2)], [39 + (i < 2 ? -1 : 2), 57], 'plano'], ...ML,
      bC: { el: [-5, 2 + (i % 2)], ha: [-9, 10] }, bL: { el: [5, 0], ha: [10, -2 + (i % 2)] }, ojos: 'alarma' }))),
    /* sentado de culo (se cae de culo y se queda) */
    deCulo: [0, 1, 0, 0].map((s, i) => P4(SU({ capa: i / 4, hx: 1, hy: 1 + s, bC: { el: [-4, 5], ha: [-8, 9], esp: 190 }, bL: { el: [3, 5], ha: [6, 8] }, ojos: ['dolor', 'dolor', 'sarcasmo', 'parpadeo'][i] }))),
    /* hace equilibrios en el borde de la fuente: los brazos como aspas, una pierna y otra (bucle rápido) */
    equilibrio: Array.from({ length: 8 }, (_, i) => { const a = i / 8 * TA, s = sin(a), c = cos(a); return P4({ capa: i / 8, dx: r(1.5 * s), hx: r(-2 * s), hy: 1, vuelo: -.15 * s, cerca: [[21, 47], s > .2 ? [25, 52] : [21, 57], s > .2 ? 'aire' : 'plano'], lejos: [[26, 46], s < -.2 ? [30, 50] : [24, 56], s < -.2 ? 'aire' : 'plano'],
      bC: { el: [r(5 * c) - 2, r(5 * s) - 1], ha: [r(10 * c) - 3, r(10 * s) - 2], esp: r(-a * 57.3) }, bL: { el: [r(-5 * c) + 2, r(-5 * s)], ha: [r(-10 * c) + 3, r(-10 * s)] }, ojos: 'alarma', fx: i % 2 ? ['sudor'] : [] }); }),
    /* lo ha conseguido: de pie, los brazos abiertos, contento */
    conseguido: [0, 0, 1, 0].map((s, i) => P4({ capa: i / 4, hy: s, bC: { el: [-5, 1], ha: [-10, 0], esp: 176 }, bL: { el: [6, 0], ha: [11, -1] }, ojos: 'risa' })),
    /* tira de la espada, que alguien le está pisando: cada cuadro, más atrás */
    tira: [0, 1, 2, 3, 4, 5].map(k => P4({ capa: k / 6, dy: 2 + (k >> 1), dx: -(k >> 1), hx: -1 - (k >> 1), hy: k % 2, vuelo: -.1, brazoDelante: true, cerca: [[17 - (k >> 1), 50], [12 - (k >> 1), 57], 'plano'], lejos: [[29, 49], [32, 57], 'plano'], ...dos([28 - (k >> 1), 39 + (k % 2)], -24), doblez0: .3 + k * .1, ojos: k < 2 ? 'sarcasmo' : k % 2 ? 'dolor' : 'alarma', fx: k > 1 ? ['sudor'] : [] })),
    /* CABEZAZO de máscara: se echa atrás entero y mete la cara */
    cabezazo: [{ dx: -1, hx: -3, hy: 0, vuelo: .1, ojos: 'sarcasmo' }, { dx: -2, dy: 1, hx: -5, hy: 1, vuelo: .15, ojos: 'sarcasmo' }, { dx: 3, dy: 1, hx: 6, hy: 2, vuelo: .5, ojos: 'alarma', fx: ['lineas'] }, { dx: 4, dy: 2, hx: 8, hy: 4, vuelo: .6, ojos: 'dolor' },
      { dx: 4, dy: 2, hx: 7, hy: 4, vuelo: .3, ojos: 'dolor' }, { dx: 2, dy: 1, hx: 2, hy: 1, ojos: 'sarcasmo' }].map((f, i) => P4({ capa: i / 6, ...(i > 1 ? LU : G), bC: { el: [-3, 4], ha: [-7, 6], esp: -150 }, bL: { el: [-1, 5], ha: [-3, 8] }, ...f })),
    /* LANZA la espada como quien tira un palo: arma atrás, suelta y se queda mirando dónde va (fase) */
    lanza: skiInter4([[0, { ...G, dx: -1, hx: -1, brazoDelante: true, bC: { el: [-4, -2], ha: [-8, -7], esp: 160 }, bL: { el: [5, 0], ha: [10, -2] }, ojos: 'sarcasmo' }], [.35, { ...G, dx: -2, hx: -2, brazoDelante: true, bC: { el: [-5, -4], ha: [-9, -10], esp: 170 }, bL: { el: [6, -1], ha: [11, -4] }, ojos: 'sarcasmo' }],
      [.55, { ...LU, dx: 3, hx: 3, brazoDelante: true, bC: { el: [6, -3], ha: [13, -5], esp: 10 }, bL: { el: [-2, 4], ha: [-5, 6] }, vuelo: .5, ojos: 'alarma' }], [1, { ...LU, dx: 3, hx: 3, brazoDelante: true, bC: { el: [6, 0], ha: [12, 2], esp: -20 }, bL: { el: [-2, 4], ha: [-5, 6] }, vuelo: .2, ojos: 'neutro' }]], 12),
    /* la coge al vuelo SIN MIRAR: el brazo arriba y atrás, la cabeza hacia el pato */
    atrapa: [P4({ hx: 1, bC: { el: [-5, -6], ha: [-6, -14], esp: 100 }, ojos: 'neutro' }), P4({ hx: 1, dy: 1, bC: { el: [-5, -6], ha: [-7, -14], esp: 96 }, ojos: 'sarcasmo' })],
    /* EL TRAMPOLÍN: rodilla en tierra, la hoja plana hacia delante sobre el hombro bajo; con u se dobla y suelta */
    trampolin: skiInter4([[0, { dy: 9, hx: -1, hy: 2, cerca: [[24, 57], [15, 57], 'atras'], lejos: [[33, 48], [33, 56], 'plano'], brazoDelante: true, ...dos([31, 44], 4), doblez0: .1, ojos: 'sarcasmo' }], [.45, { dy: 11, hx: -2, hy: 3, cerca: [[24, 57], [15, 57], 'atras'], lejos: [[33, 49], [33, 56], 'plano'], brazoDelante: true, ...dos([31, 47], -14), doblez0: .9, ojos: 'dolor' }],
      [.6, { dy: 6, hx: 0, hy: -1, cerca: [[24, 55], [16, 57], 'atras'], lejos: [[33, 47], [33, 56], 'plano'], brazoDelante: true, ...dos([31, 36], 48), doblez0: 0, ojos: 'alarma' }], [1, { dy: 7, hx: 0, hy: -1, cerca: [[24, 56], [16, 57], 'atras'], lejos: [[33, 48], [33, 56], 'plano'], brazoDelante: true, ...dos([31, 38], 34), doblez0: 0, ojos: 'neutro' }]], 12),
    /* EL MOLINO: los brazos rectos por delante, echado hacia atrás con el peso (la escena cambia de vista para que gire) */
    molino: [0, 1].map(i => P4({ ...ML, dx: -2, dy: 2, hx: -3, hy: 0, capa: i / 2, vuelo: .6, brazoDelante: true, cerca: [[17, 49], [20, 57], 'plano'], lejos: [[27, 48], [29, 57], 'plano'], bC: { el: [8, 1], ha: [15, 1] }, bL: { el: [6, 1], ha: [12, 1] }, ojos: i ? 'alarma' : 'dolor' })),
    mareado: Array.from({ length: 6 }, (_, i) => { const s = sin(i / 6 * TA); return P4({ capa: i / 6, dx: r(2 * s), hx: r(-2 * s), hy: r(1 + s), cerca: [[20, 48], [18 - (s > .5 ? 2 : 0), 57], 'plano'], lejos: [[27, 47], [28 + (s < -.5 ? 2 : 0), 56], 'plano'], ...ML, bC: { el: [-3, 4], ha: [-6, 7 - r(2 * s)] }, bL: { el: [4, 4], ha: [8, 6 + r(2 * s)] }, ojos: 'dolor', fx: ['estrellas'], estrellas: i }); }),
    /* EN VOLANDAS: colgado de la mano negra, que le agarran desde arriba; patalea */
    volandas: Array.from({ length: 6 }, (_, i) => { const s = sin(i / 6 * TA), c = cos(i / 6 * TA); return P4({ ...ML, capa: i / 6, vuelo: .1 * s, hx: 1, hy: 1, dx: r(s), cerca: [[22 + r(3 * s), 47], [19 + r(5 * s), 54 + (s > 0 ? -2 : 1)], 'aire'], lejos: [[27 - r(3 * s), 46], [27 - r(5 * s), 53 + (s < 0 ? -2 : 1)], 'aire'], brazoDelante: true, bC: { el: [-4, -9], ha: [-3, -24] }, bL: { el: [5, 2 + r(c)], ha: [9, -1 + r(3 * c)] }, ojos: i % 3 === 2 ? 'dolor' : 'alarma' }); }),
    /* le tira el sombrero al pato con la izquierda, colgado */
    volandasLanza: [0, 1, 2, 3].map(i => P4({ ...ML, capa: i / 4, hx: 2, hy: 1, cerca: [[22, 47], [18, 55], 'aire'], lejos: [[27, 46], [30, 53], 'aire'], brazoDelante: true, bC: { el: [-4, -9], ha: [-3, -24] }, bL: { el: i < 1 ? [-1, 1] : [7, 0], ha: i < 1 ? [-3, -2] : [13, 1 + i] }, ojos: 'alarma' })),
    /* LE PONE LA MANO DELANTE: despacio, la negra, abierta, a la altura del pecho */
    ofrece: skiInter4([[0, { ...ML }], [.35, { ...ML, hy: 1, brazoDelante: true, bC: { el: [6, 5], ha: [13, 5] }, ojos: 'neutro' }], [1, { ...ML, hy: 0, hx: 1, brazoDelante: true, bC: { el: [12, 1], ha: [25, -1] }, ojos: 'neutro' }]], 12),
    /* suelta la espada: baja el brazo y abre la mano */
    suelta: skiInter4([[0, { ...G, bC: { el: [3, -3], ha: [6, -8], esp: 80 }, ojos: 'alarma', brazoDelante: true }], [.45, { bC: { el: [2, 4], ha: [5, 8], esp: -40 }, ojos: 'neutro', brazoDelante: true }], [1, { bC: { el: [0, 6], ha: [1, 11], esp: -86 }, ojos: 'neutro' }]], 10),
    /* desenvaina: la mano va atrás, a la cadera; sale; arriba; en guardia */
    desenvaina: skiInter4([[0, { ...G, bC: { el: [-4, 5], ha: [-3, 10], esp: 214 }, ojos: 'sarcasmo' }], [.3, { ...G, hx: 1, bC: { el: [-3, 4], ha: [2, 7], esp: 200 }, ojos: 'sarcasmo' }], [.6, { ...G, brazoDelante: true, bC: { el: [-3, -3], ha: [-5, -9], esp: 130 }, bL: { el: [4, 2], ha: [8, 0] }, ojos: 'sarcasmo' }], [1, { ...G, brazoDelante: true, dy: 1, bC: { el: [7, 4], ha: [15, 3], esp: 62 }, bL: { el: [2, 4], ha: [4, 6] }, ojos: 'sarcasmo' }]], 10),
    /* en guardia, con los brazos por delante para que se vea la hoja (la 'guardia' de la serie tapa la cara) */
    guardiaP: [0, 1].map(s => P4({ ...G, capa: s / 2, brazoDelante: true, dy: 1 + s, bC: { el: [7, 4], ha: [15, 3], esp: 62 - 4 * s }, bL: { el: [2, 4], ha: [4, 6] }, ojos: 'sarcasmo' })),
    /* cruza la hoja con otra y empuja con todo el cuerpo (tiembla) */
    cruza: [0, 1, 0, 2].map((s, i) => P4({ ...LU, capa: i / 4, dx: 1 + (s & 1), hx: 2, hy: s & 1, brazoDelante: true, ...dos([33 + (s === 2 ? 1 : 0), 24], 74), vuelo: .15, ojos: i % 2 ? 'dolor' : 'alarma', fx: i % 2 ? ['sudor'] : [] })),
    /* empuja con el cuerpo entero contra la hoja del otro: el pie de atrás patina (bucle) */
    empujaP: [0, 1, 2, 3].map(i => P4({ dy: 4 + (i & 1), dx: 3, hx: 5, hy: 2 + (i & 1), capa: i / 4, vuelo: .35, brazoDelante: true, cerca: [[13 - i, 50], [6 - 2 * i, 57], 'punta'], lejos: [[33, 50], [35, 57], 'plano'], ...dos([35 + (i & 1), 25], 78), ojos: i % 2 ? 'dolor' : 'alarma', fx: i % 2 ? ['sudor'] : [] })),
    /* recula a zancadas, echado atrás, con la hoja atravesada delante (bucle) */
    retrocede: [0, 1, 2, 3].map(i => P4({ dy: 2 + (i & 1), dx: -2, hx: -4, hy: i & 1, capa: i / 4, vuelo: -.3, brazoDelante: true, cerca: [[i < 2 ? 14 : 24, 49], [i < 2 ? 7 + 3 * i : 26 - 3 * (i - 2), 57], i === 1 ? 'punta' : 'plano'], lejos: [[i < 2 ? 31 : 21, 48], [i < 2 ? 35 - 3 * i : 13 + 3 * (i - 2), 57], 'plano'], bC: { el: [8, 0], ha: [15, -5], esp: 108 - 6 * (i & 1) }, bL: { el: [4, 0], ha: [10, -6] }, ojos: 'alarma', fx: i % 2 ? ['sudor'] : [] })),
    /* avanza en guardia, sin prisa y sin fallar un paso (bucle) */
    avanza: [0, 1, 2, 3].map(i => P4({ dy: 2, dx: 2, hx: 3, hy: 0, capa: i / 4, vuelo: .2, brazoDelante: true, cerca: [[i < 2 ? 15 : 25, 49], [i < 2 ? 10 + 4 * i : 31 - 4 * (i - 2), 57], 'plano'], lejos: [[i < 2 ? 32 : 22, 48], [i < 2 ? 37 - 4 * i : 15 + 4 * (i - 2), 57], 'plano'], bC: { el: [8, 2], ha: [17, 0], esp: 56 }, bL: { el: [3, 4], ha: [6, 6] }, ojos: 'neutro' })),
    /* el gigante: el puño que sube y cae (u 0 arriba · 1 en el suelo) y el que sostiene a alguien en alto */
    puno: skiInter4([[0, { ...ML, dx: -1, hx: -1, brazoDelante: true, bC: { el: [3, -10], ha: [6, -22] }, bL: { el: [4, 3], ha: [8, 1] }, ojos: 'sarcasmo' }], [.3, { ...ML, dx: -2, hx: -2, brazoDelante: true, bC: { el: [0, -11], ha: [0, -25] }, bL: { el: [4, 3], ha: [8, 1] }, ojos: 'sarcasmo' }],
      [.75, { ...ML, ...LU, dy: 4, dx: 3, hx: 5, hy: 2, brazoDelante: true, bC: { el: [14, 10], ha: [22, 27] }, bL: { el: [-1, 5], ha: [-4, 7] }, vuelo: .4, ojos: 'alarma' }], [1, { ...ML, ...LU, dy: 5, dx: 3, hx: 5, hy: 3, brazoDelante: true, bC: { el: [14, 11], ha: [22, 28] }, bL: { el: [-1, 5], ha: [-4, 7] }, ojos: 'neutro' }]], 14),
    sostiene: [0, 0, 1, 1].map((s, i) => P4({ ...ML, capa: i / 4, hx: 2, hy: s, brazoDelante: true, bC: { el: [13, -4], ha: [26, -12 + s] }, bL: { el: [4, 5], ha: [9, 6] }, ojos: i === 3 ? 'parpadeo' : 'neutro' })),
    manotazo: skiInter4([[0, { ...ML, brazoDelante: true, hx: 1, bC: { el: [13, -4], ha: [26, -12] }, bL: { el: [-6, 0], ha: [-16, 6] }, ojos: 'sarcasmo' }], [.5, { ...ML, hx: 3, hy: 2, dy: 2, brazoDelante: true, bC: { el: [13, -4], ha: [26, -12] }, bL: { el: [5, 12], ha: [10, 27] }, ojos: 'alarma' }], [1, { ...ML, hx: 3, hy: 1, dy: 1, brazoDelante: true, bC: { el: [13, -4], ha: [26, -12] }, bL: { el: [10, 5], ha: [22, 8] }, ojos: 'neutro' }]], 12),
    /* la mano en el respaldo de la silla */
    respaldo: [0, 0, 1, 0].map((s, i) => P4({ ...ML, capa: i / 4, hx: 1, hy: 1 + s, brazoDelante: true, bC: { el: [11, 4], ha: [22, 5] }, ojos: i === 2 ? 'parpadeo' : 'neutro' })),
    respaldoMira: [0, 1].map(i => P4({ ...ML, capa: i / 2, hx: -1, hy: 1, cabezaAtras: true, brazoDelante: true, bC: { el: [11, 4], ha: [22, 5] }, ojos: 'neutro' })),
    /* con el otro de poncho: los brazos fuera, a ciegas */
    ciego: Array.from({ length: 4 }, (_, i) => { const s = i % 2 ? 1 : -1; return P4({ ...ML, capa: i / 4, dx: s, hx: s, cerca: [[20 + s, 48], [18 + 2 * s, 57], 'plano'], lejos: [[26 + s, 47], [28 + s, 56], 'plano'], brazoDelante: true, vuelo: .3, bC: { el: [-5, 1], ha: [-10, -1 + s] }, bL: { el: [6, 1], ha: [11, -1 - s] }, ojos: 'alarma' }); }),
    /* mira hacia abajo (al pato, al de papel) */
    miraAbajo: [0, 0, 1, 0].map((s, i) => P4({ capa: i / 4, hx: 2, hy: 2 + s, ojos: i === 2 ? 'parpadeo' : 'neutro' })),
    miraAbajoSin: [0, 0, 1, 0].map((s, i) => P4({ ...ML, capa: i / 4, hx: 2, hy: 2 + s, ojos: i === 2 ? 'parpadeo' : 'neutro' })),
    /* la foto en la mano, el brazo estirado para comparar */
    compara: [0, 1].map((s, i) => P4({ ...ML, capa: i / 2, hx: 2, hy: 1, bL: { el: [6, -1], ha: [11, -4 + s] }, bC: { el: [0, 6], ha: [1, 11] }, ojos: 'sarcasmo' })),
  });
  Object.assign(SKI_ANIM_T_34, { tajoBajo: .12, clavada: .3, clavadaMira: .9, tajoVaso: .11, tiesoVaso: .5, silla: .5, sillaFloja: .6, sillaMira: .8, caeEspaldas: .055, bocarriba: .6, arrastraAtras: .11, deCulo: .35, equilibrio: .06, conseguido: .4, tira: .12, cabezazo: .075, lanza: .05, atrapa: .12, trampolin: .05, molino: .1, mareado: .16, volandas: .12, volandasLanza: .09, ofrece: .12, empujaP: .09, retrocede: .1, avanza: .11, puno: .06, sostiene: .5, manotazo: .06, suelta: .1, desenvaina: .09, guardiaP: .3, cruza: .07, respaldo: .6, respaldoMira: .8, ciego: .08, miraAbajo: .6, miraAbajoSin: .6, compara: .5 });
  SKI.UNA.push('tajoBajo', 'tajoVaso', 'caeEspaldas', 'cabezazo', 'lanza', 'atrapa', 'trampolin', 'volandasLanza', 'ofrece', 'suelta', 'desenvaina', 'puno', 'manotazo'); SKI.FASE.push('tajoVaso', 'desenvaina', 'puno', 'manotazo', 'caeEspaldas', 'tira', 'cabezazo', 'lanza', 'trampolin', 'ofrece', 'suelta', 'vuela');
  SKI.SENTADO.push('silla', 'sillaFloja', 'sillaMira', 'deCulo', 'arrastraAtras'); }

/* ===================================================================== 3 · EL DE PAPEL ===================================================================== */
/* cada letra del dibujo de SKI pasa a un tono de folio por su luz; el éter es agujero (con unas gotas en el borde); el contorno, tinta */
{ const pal = ELENCO.ski4 ? ELENCO.ski4.pal : SKI.pal, TONO = {}; for (const c in pal) { const p = pal[c], l = p[0] * .3 + p[1] * .59 + p[2] * .11; TONO[c] = l < 34 ? '1' : l < 46 ? '2' : l < 62 ? '3' : l < 100 ? '4' : l < 170 ? '5' : '6'; }
  for (const c of 'GORzr') TONO[c] = 'v'; TONO[SKI_PAL.K === pal.K ? 'K' : 'K'] = 'K'; for (const c of 'Tt') TONO[c] = '5'; for (const c of 'Yy') TONO[c] = '4';
  const PAL = { K: [58, 62, 84], 1: [172, 172, 178], 2: [192, 192, 194], 3: [212, 211, 208], 4: [228, 226, 218], 5: [241, 239, 230], 6: [255, 254, 248], t: [128, 132, 150], v: [126, 78, 214], V: [208, 176, 255], E: [24, 14, 40], e: [104, 64, 180], G: [96, 150, 66], g: [54, 104, 52], h: [150, 192, 92], R: [226, 62, 44], r: [160, 30, 34], N: [44, 28, 34] };
  const X0 = ELENCO.ski4.foot - 22, Y0 = ELENCO.ski4.suelo - 60;
  const H2 = (a, b) => { const v = Math.sin(a * 91.7 + b * 47.3) * 9631.7; return v - Math.floor(v); };
  ELENCO.papelCR = { ...(ELENCO.ski4 || SKI), nombre: 'El de papel', pal: PAL, frame(o = {}) { const { gotas = 1, flor = 1, hiedra = 1, ...f } = o, A = (ELENCO.ski4 || SKI).frame({ espada: 'ganga', recta: 1, doblez: 0, lazo: 0, parches: 'pecho,brazo', hombro: 1, manoD: 1, indiceD: 1, pieI: 1, hombroD: 1, ...f });
      const h = A.length, w = A[0].length, at = (x, y) => (A[y] && A[y][x]) || '.', HU = (x, y) => { const a = at(x, y); if (!'Eequ'.includes(a)) return false; if (a === 'E') { const nb = [at(x + 1, y), at(x - 1, y), at(x, y + 1), at(x, y - 1)]; if (nb.some(q => 'Mmn'.includes(q)) && !nb.some(q => 'equ'.includes(q))) return false; } return true; };
      const B = A.map((row, y) => row.map((c, x) => { if (c === '.') return '.'; if (HU(x, y)) return '.'; if (c === 'K') { let eter = 0, otro = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = at(x + a, y + b); if (HU(x + a, y + b)) eter++; else if (q !== '.' && q !== 'K') otro++; } return eter && !otro ? '.' : 'K'; }
        let q = TONO[c] || '4'; if (c === 'E') q = 'K'; if ('1234'.includes(q) && y % 3 === 0 && H2(x >> 1, y) < .42) q = 't'; return q; }));
      const bt = (x, y) => (B[y] && B[y][x]) || '.';
      /* el borde de los agujeros: tinta, y por abajo unas gotas de éter */
      const ed = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (B[y][x] !== '.' && B[y][x] !== 'K' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => bt(x + a, y + b) === '.')) ed.push([x, y, HU(x, y - 1)]);
      for (const [x, y, ab] of ed) { B[y][x] = 'K'; if (gotas && ab && H2(x, y) < .55) { B[y][x] = 'E'; if (bt(x, y + 1) !== '.') B[y + 1][x] = H2(x, y + 7) < .5 ? 'e' : 'E'; if (H2(y, x) < .35 && bt(x, y + 2) !== '.') B[y + 2][x] = 'E'; } }
      /* la hiedra: un tallo que sube por la capa, con sus hojas */
      if (hiedra) for (let y = 0; y < h; y++) { let x0 = -1; for (let x = 0; x < w; x++) if (B[y][x] !== '.' && B[y][x] !== 'K') { x0 = x; break; } if (x0 < 0 || y < Y0 + 12) continue; const s = x0 + 2 + Math.round(1.6 + 1.6 * Math.sin(y * .42)); if ('123456t'.includes(bt(s, y))) B[y][s] = 'g'; if (H2(y, 3) < .4) for (const [a, b, c] of [[1, 0, 'G'], [2, 0, 'h'], [1, -1, 'G'], [-1, 0, 'G']]) if ('123456t'.includes(bt(s + a, y + b))) B[y + b][s + a] = c; }
      /* fuera las motas sueltas (lo que flotaba alrededor de un agujero) */
      { const vi = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (B[y][x] === '.' || vi[y * w + x]) continue; const Q = [[x, y]]; vi[y * w + x] = 1; for (let q = 0; q < Q.length; q++) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const X = Q[q][0] + a, Y = Q[q][1] + b; if (X >= 0 && Y >= 0 && X < w && Y < h && !vi[Y * w + X] && B[Y][X] !== '.') { vi[Y * w + X] = 1; Q.push([X, Y]); } } if (Q.length < 22) for (const [X, Y] of Q) B[Y][X] = '.'; } }
      /* la amapola en lo alto de la capucha */
      const fr = SKI.ANIM.tres4[f.anim] && SKI.ANIM.tres4[f.anim][f.i || 0]; if (flor && fr && fr.tumbado && fr.girado > 55) { let lx = -1, ly = 0; for (let x = 0; x < w && lx < 0; x++) { const L = []; for (let y = 0; y < h; y++) if (B[y][x] !== '.' && bt(x + 6, y) !== '.' && bt(x + 4, y + 2) !== '.') L.push(y); if (L.length > 3) { lx = x; ly = L[L.length >> 1]; } } if (lx > 4) ['.KKK.', 'KRRRK', 'gRNRK', 'KRrRK', '.KKK.'].forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') B[ly - 2 + j][lx - 4 + i] = c; })); }
      else if (flor && !(fr && fr.tumbado)) { let ty = -1, tx = 0; for (let y = 0; y < h && ty < 0; y++) { const L = []; for (let x = X0 + 4; x < X0 + 40; x++) if (B[y][x] !== '.' && bt(x, y + 6) !== '.' && bt(x - 3, y + 6) !== '.' && bt(x + 3, y + 6) !== '.') L.push(x); if (L.length > 2) { ty = y; tx = L[L.length >> 1] - 3; } }
        if (ty > 3) ['.KKK.', 'KRRRK', 'KRNRK', 'KRrRK', '.KgK.'].forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') B[ty - 4 + j][tx - 2 + i] = c; })); }
      B.mano = A.mano; B.manoI = A.manoI; B.punta = A.punta; return B; } }; }
/* el agujero con la forma de Ramiro (el sombrero también): el lienzo del de papel con el sprite del pato recortado en el pecho */
function pelHuecoCR(c, f) { const key = 'h' + f.anim + '|' + f.i; let q = PEL_CR[key]; if (q) return q; q = mk(c.width, c.height); const g = q.getContext('2d'), P = elencoCanvas('ramiro', { spy: true, feet: true }), E = ELENCO.papelCR, X = Math.round(E.foot - P.width / 2 - 1), Y = E.suelo - 46; g.drawImage(c, 0, 0);
  const b = mk(P.width, P.height), h = b.getContext('2d'); h.drawImage(P, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = 'rgb(58,62,84)'; h.fillRect(0, 0, b.width, b.height); g.globalCompositeOperation = 'source-atop'; for (const [a, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.drawImage(b, X + a, Y + d); g.globalCompositeOperation = 'destination-out'; g.drawImage(P, X, Y); return PEL_CR[key] = q; }
/* papelCR(put_, t, x, z, o) · uno. o.anim / o.i / o.u / o.t0 (las tablas de SKI), dir, y, rot (sobre el centro si o.piv), sx, sy (sx pequeño: de canto), a, zs, sombra,
   blando 0…1 (mojado: se encoge y se vence), corte: { y0, y1 } (filas que se ven, 0 arriba … 1 abajo: para partirlo), espada: false. Devuelve R (cara, mano, manoI, pecho, pies) */
/* el brazo sin mano: borra del sprite lo que pasa de la muñeca y deja el borde rasgado (una vez por lienzo) */
const PEL_MUNON = new WeakMap();
function pelMunonCR(c, m, E) { let q = PEL_MUNON.get(c); if (q) return q; q = mk(c.width, c.height); const g = q.getContext('2d'), X = Math.round(E.foot + m[0] - 22) - 1, Y = Math.round(E.suelo - 60 + m[1]); g.drawImage(c, 0, 0); for (let j = -5; j <= 5; j++) { const b = X + [0, 1, 0, -1][(j + 8) % 4]; g.clearRect(b, Y + j, 8, 1); const d = g.getImageData(b - 1, Y + j, 1, 1).data; if (d[3]) { g.fillStyle = j % 2 ? '#ffffff' : '#2b3044'; g.fillRect(b - 1, Y + j, 1, 1); } } PEL_MUNON.set(c, q); return q; }
function papelCR(put_, t, x, z, o = {}) { const vista = o.vista || 'tres4', L = SKI.ANIM[vista][o.anim] ? o.anim : 'reposo', F = SKI.ANIM[vista][L], n = F.length, una = SKI.UNA.includes(L) || REP_UNA_SKI_SK.includes(L), Tq = SKI.ANIM_T[vista][L] * (o.lento || 1);
  let i = o.i ?? (o.u !== undefined && SKI.FASE.includes(L) ? Math.round(clamp(o.u) * (n - 1)) : Math.floor(Math.max(0, t - (o.t0 || 0)) / Tq)); i = una ? Math.min(Math.max(0, i), n - 1) : ((i % n) + n) % n;
  const f = { vista, anim: L, i }; if (o.espada === false) f.espada = 'ninguna', f.vaina = false; if (o.expr) f.expr = o.expr; if (o.flor === 0) f.flor = 0;
  const dir = o.dir === -1 ? -1 : 1, k = o.k ?? SKI_K_CR, cm = SKI.cell * k, y = o.y ?? 0, E = ELENCO.papelCR, M = p => p && [x + dir * (p[0] - 22) * cm * (o.sx ?? 1), y + (60 - p[1]) * cm * (o.sy ?? 1), z];
  const R = { x, y, z, dir, f }; if (z - CAM.z < 15) return R; let c = elencoCanvas('papelCR', f); const G = c.grid; if (o.hueco) c = pelHuecoCR(c, f); if (o.munon && G.manoI) c = pelMunonCR(c, G.manoI, E); R.mano = M(G.mano); R.manoI = M(G.manoI); R.pecho = M([20 + ((F[i] || {}).dx || 0), 30 + ((F[i] || {}).dy || 0)]); R.cara = M([25, 15 + ((F[i] || {}).dy || 0)]);
  put_(o.zs ?? z - .3, () => { const cell = Math.max(1, Math.round(pxCell('ski4', z, k))), P = pxFoot(x, y, z), b = clamp(o.blando ?? 0);
    if (o.sombra !== false && y < 120) pxShadow('ski4', x, z, y, { w: 14 * k * (o.sx ?? 1), col: '16,20,44', a: .3 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; const pv = o.piv ? 30 * cell : 0; ctx.translate(Math.round(P[0]), Math.round(P[1]) - pv); if (o.rot) ctx.rotate(o.rot); ctx.scale(dir * (o.sx ?? 1), (o.sy ?? 1) * (1 - .45 * b));
    const W0 = c.width, H0 = c.height, fx = E.foot + .5, fy = E.suelo + 1, y0 = o.corte ? E.suelo - 60 + Math.round((o.corte[0]) * 62) : 0, y1 = o.corte ? E.suelo - 60 + Math.round((o.corte[1]) * 62) : H0;
    if (b > .02) { /* se vence: filas que se deslizan */ for (let j = 0; j < H0; j += 2) { const q = (fy - j) / 60, s = Math.round(b * 5 * Math.sin(q * 4 + (o.sem || 0)) * q); ctx.drawImage(c, 0, j, W0, 2, (-fx + s) * cell, (j - fy) * cell + pv, W0 * cell, 2 * cell); } }
    else ctx.drawImage(c, 0, y0, W0, y1 - y0, -fx * cell, (y0 - fy) * cell + pv, W0 * cell, (y1 - y0) * cell);
    ctx.restore(); T0(); }); return R; }

/* ===================================================================== 4 · EL GIGANTE DE FOLIOS =====================================================================
   gigCR(put_, t, x, z, o): cada píxel del de papel es un folio de o.celda cm (6,6: cuatro metros). o.forma 0…1 (los folios llegan volando desde el suelo de la plaza y se
   colocan de abajo arriba) · o.roto 0…1 (se deshace; o.empuja: cm que se van a un lado) · o.sin (px, py) → true (los que ya no están: la mano cortada, el tobillo) · o.rot (inclinación sobre los pies) */
function gigCR(put_, t, x, z, o = {}) { const g0 = o.celda ?? 6.6, dir = o.dir === -1 ? -1 : 1, L = SKI.ANIM.tres4[o.anim] ? o.anim : 'reposo', F = SKI.ANIM.tres4[L], n = F.length, una = SKI.UNA.includes(L) || REP_UNA_SKI_SK.includes(L);
  let i = o.i ?? (o.u !== undefined && SKI.FASE.includes(L) ? Math.round(clamp(o.u) * (n - 1)) : Math.floor(Math.max(0, t - (o.t0 || 0)) / (SKI.ANIM_T.tres4[L] * (o.lento ?? 1.8)))); i = una ? Math.min(Math.max(0, i), n - 1) : ((i % n) + n) % n;
  const c = elencoCanvas('papelCR', { vista: 'tres4', anim: L, i, ...(o.espada === false ? { espada: 'ninguna', vaina: false } : {}) }), G = c.grid, y = o.y ?? 0, rot = o.rot || 0, cr = Math.cos(rot), sr = Math.sin(rot), W3 = (px, py) => { const a = dir * (px - 22) * g0, b = (60 - py) * g0; return [x + a * cr + b * sr, y - a * sr + b * cr]; };
  const M = p => p && [...W3(p[0], p[1]), z], R = { mano: M(G.mano), manoI: M(G.manoI), punta: M(G.punta), cara: M([25, 15 + ((F[i] || {}).dy || 0)]), pecho: M([20, 30]), tobillo: M([19, 57]) };
  if (z - CAM.z < 15) return R; const X0 = ELENCO.papelCR.foot - 22, Y0 = ELENCO.papelCR.suelo - 60, forma = clamp(o.forma ?? 1), roto = clamp(o.roto ?? 0), pal = ELENCO.papelCR.pal;
  put_(o.zs ?? z - .3, () => { const s = PS(z) * U, B = toPx(PJ(x, 0, z)), q = Math.max(1, g0 * s), sem = o.sem || 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
    if (forma > .3 && y < 60) { ctx.fillStyle = `rgba(16,20,44,${.34 * forma * (1 - roto)})`; ctx.beginPath(); ctx.ellipse(B[0], B[1], 150 * s, 26 * s, 0, 0, TAU); ctx.fill(); }
    for (let gy = 0; gy < G.length; gy++) for (let gx = 0; gx < G[0].length; gx++) { const ch = G[gy][gx]; if (ch === '.') continue; const px = gx - X0, py = gy - Y0; if (o.sin && o.sin(px, py)) continue; const h1 = hsh(gx * 1.3 + sem, gy * .7), h2 = hsh(gx * .9, gy * 1.7 + 5), w = W3(px, py);
      let X = w[0], Y = w[1], k = 1, an = (h1 - .5) * .5;
      if (forma < 1) { const e = clamp((forma * 1.5 - (62 - py) / 62 * .45 - h1 * .25) / .6); if (e <= 0) continue; const v = sm(e), a0 = h1 * TAU, R0 = 380 + h2 * 520; X = lerp(x + Math.cos(a0 + v * 3) * R0, X, v); Y = lerp(h2 * 90, Y, v) + Math.sin(v * PI) * 90 * h1; an += (1 - v) * (t * 7 + h1 * 9); }
      if (roto > 0) { const e = clamp((roto * 1.5 - h1 * .4)); X += (h1 - .5) * 620 * e + (o.empuja || 0) * e; Y += (240 * h2 - 60) * e - 520 * e * e; if (Y < 1) { Y = 1 + h2 * 3; } an += e * 8 * (h2 - .5); k = 1 - .2 * e; }
      else { X += Math.sin(t * 5 + gx * .6 + gy * .4) * .9; Y += Math.cos(t * 4.3 + gx * .5) * .7; }
      const p0 = B[0] + (X - x) * s, p1 = B[1] - Y * s, mj = o.moja ? clamp((o.moja * 74 - (60 - py)) / 12 + h1 * .4) : 0, c0 = pal[ch], col = mj > 0 && ch !== 'K' ? [c0[0] * (1 - .42 * mj), c0[1] * (1 - .36 * mj), c0[2] * (1 - .12 * mj)] : c0; if (mj > .5 && h2 > .93) { ctx.fillStyle = 'rgb(206,232,250)'; const g = (t * 1.6 + h1 * 7) % 1; ctx.fillRect(p0, p1 + g * g * 60 * s, Math.max(2, 2.4 * s), Math.max(3, 6 * s)); } if (p0 < -40 || p0 > W + 40 || p1 < -40 || p1 > H + 40) continue; const d = ch === 'K' ? 0 : (h2 - .5) * 22;
      ctx.fillStyle = `rgb(${clamp(col[0] + d, 0, 255) | 0},${clamp(col[1] + d, 0, 255) | 0},${clamp(col[2] + d, 0, 255) | 0})`; const lw = q * 1.22 * k * (1 + .12 * mj), lh = q * 1.32 * k;
      if (Math.abs(an) > .16 && ch !== 'K') { ctx.setTransform(Math.cos(an), Math.sin(an), -Math.sin(an), Math.cos(an), p0, p1); ctx.fillRect(-lw / 2, -lh / 2, lw, lh); ctx.fillStyle = 'rgba(60,64,90,.18)'; ctx.fillRect(-lw / 2, lh / 2 - Math.max(1, q * .12), lw, Math.max(1, q * .12)); ctx.setTransform(1, 0, 0, 1, 0, 0); }
      else ctx.fillRect(p0 - lw / 2, p1 - lh / 2, lw, lh); }
    ctx.restore(); T0(); }); return R; }

/* ===================================================================== 5 · LOS EFECTOS ===================================================================== */
/* papelillos: trozos de folio que saltan de (x, y, z) en t0 y planean hasta el suelo. o.n, o.v (cm/s), o.dir (−1…1), o.mojado, o.dur, o.verde */
function pelTrozosCR(put_, t, t0, x, y, z, o = {}) { const e = t - t0, dur = o.dur ?? 2.4; if (e < 0 || e > dur) return; const n = o.n ?? 26, v = o.v ?? 240;
  put_(z - (o.dz ?? 6), () => { const s = PS(z) * U, B = toPx(PJ(x, -y, z)), S = toPx(PJ(x, 0, z))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const a = hsh(i, t0) * TAU, q = .3 + .7 * hsh(i * 2.1, t0 + 1), k = (1 - Math.exp(-e * 3.2)) / 3.2, X = Math.cos(a) * v * q * k + (o.dir || 0) * v * k + Math.sin(e * 5 + i) * 6 * e, Y = Math.sin(a) * v * q * k * .8 + v * .45 * k - (o.mojado ? 420 : 95) * e * e * .6, py = Math.min(S - hsh(i, 9) * 4 * s, B[1] - Y * s), suelo = py >= S - 5 * s, w = (o.k ?? 1) * (4 + 7 * hsh(i, 4)) * s, an = suelo ? hsh(i, 5) * 6 : e * (6 + 6 * hsh(i, 6)) + i;
      ctx.globalAlpha = clamp((dur - e) / .6); ctx.fillStyle = (o.verde ?? 1) && i % 9 === 0 ? 'rgb(96,150,66)' : o.mojado ? 'rgb(206,212,216)' : i % 3 ? 'rgb(250,248,240)' : 'rgb(222,220,212)'; ctx.setTransform(Math.cos(an), Math.sin(an) * (suelo ? .2 : 1), -Math.sin(an), Math.cos(an) * (suelo ? .25 : Math.abs(Math.cos(e * 9 + i)) * .8 + .2), B[0] + X * s, py); ctx.fillRect(-w / 2, -w * .35, w, w * .7); }
    ctx.restore(); T0(); }); }
/* agua: gotas que salen de (x, y, z). o.n, o.v, o.dir, o.alto */
function pelAguaCR(put_, t, t0, x, y, z, o = {}) { const e = t - t0, dur = o.dur ?? 1.3; if (e < 0 || e > dur) return; const n = o.n ?? 40, v = o.v ?? 260;
  put_(z - (o.dz ?? 8), () => { const s = PS(z) * U, B = toPx(PJ(x, -y, z)), S = toPx(PJ(x, 0, z))[1], c = Math.max(2, Math.round(2.6 * s)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const a = -PI * (.08 + .84 * hsh(i, t0)), q = .35 + .65 * hsh(i * 1.7, t0 + 2), X = (Math.cos(a) * v * q + (o.dir || 0) * v) * e, Y = -Math.sin(a) * v * q * (o.alto ?? 1) * e - 490 * e * e, py = B[1] - Y * s; if (py > S + 4 * s) continue; ctx.globalAlpha = clamp((dur - e) / .4); ctx.fillStyle = i % 3 ? 'rgb(214,240,252)' : i % 2 ? '#fff' : 'rgb(120,190,226)'; ctx.fillRect(Math.round(B[0] + X * s), Math.round(py), c, c * (i % 4 ? 1 : 2)); }
    ctx.restore(); T0(); }); }
/* polvo a ras de suelo */
function pelPolvoCR(put_, t, t0, x, z, o = {}) { const e = t - t0, dur = o.dur ?? .7; if (e < 0 || e > dur) return; const n = o.n ?? 12;
  put_(z - (o.dz ?? 4), () => { const s = PS(z) * U, B = toPx(PJ(x, 0, z)), c = Math.max(2, Math.round(2.6 * s)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const d = (i % 2 ? 1 : -1) * (o.dir ? (o.dir * (i % 2 ? 1 : -1)) : 1), X = d * (12 + 90 * hsh(i, t0)) * (1 - Math.exp(-e * 6)) * (o.k ?? 1), Y = (4 + 26 * hsh(i, t0 + 2)) * (1 - Math.exp(-e * 4)) * (o.k ?? 1), w = c * (1 + Math.floor(3 * hsh(i, 7) * (1 + e))); ctx.globalAlpha = .6 * (1 - e / dur); ctx.fillStyle = i % 3 ? 'rgb(214,196,168)' : 'rgb(240,228,204)'; ctx.fillRect(Math.round(B[0] + X * s), Math.round(B[1] - Y * s), w, w); } ctx.restore(); T0(); }); }
/* el arco de un tajo, de papel o de acero: del ángulo a0 al a1 (rad, 0 = delante, PI/2 = arriba) alrededor de (x, y, z), radio r cm; se ve .16 s */
function pelArcoCR(put_, t, t0, x, y, z, r, a0, a1, o = {}) { const e = t - t0, dur = o.dur ?? .2; if (e < 0 || e > dur) return;
  put_(z - (o.dz ?? 5), () => { const s = PS(z) * U, B = toPx(PJ(x, -y, z)), dir = o.dir === -1 ? -1 : 1, u = clamp(e / (dur * .5)), v = clamp((e - dur * .35) / (dur * .65)), A0 = lerp(a0, a1, v), A1 = lerp(a0, a1, u); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = o.col || 'rgba(255,255,255,.85)'; ctx.beginPath(); const N = 14;
    for (let i = 0; i <= N; i++) { const a = lerp(A0, A1, i / N); ctx.lineTo(B[0] + dir * Math.cos(a) * r * s, B[1] - Math.sin(a) * r * s); } for (let i = N; i >= 0; i--) { const a = lerp(A0, A1, i / N), q = r - (o.w ?? 16) * (i / N); ctx.lineTo(B[0] + dir * Math.cos(a) * q * s, B[1] - Math.sin(a) * q * s); } ctx.fill(); ctx.restore(); T0(); }); }
/* la estrella del golpe, pequeña y seca (3 cuadros) */
/* el golpe, según lo que da: 'hoja' (acero contra acero: una cruz fina y limaduras naranjas que caen) · 'papel' (se arruga: un estallido blanco
   irregular con pliegues grises) · 'seco' (en el cuerpo: dos medias lunas y rayas cortas) · 'polvo' (en el suelo: un aro bajo que se abre) */
function pelChispaCR(put_, t, t0, x, y, z, k = 1, tipo = 'hoja') { const e = t - t0, dur = tipo === 'hoja' ? .34 : .26; if (e < 0 || e > dur) return; put_(z - 12, () => { const s = PS(z) * U * k, B = toPx(PJ(x, -y, z)), u = e / dur, c = Math.max(2, Math.round(2.6 * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, B[0], B[1]);
  if (tipo === 'hoja') { if (e < .1) { const L = (30 + 160 * e) * s, w = (5 - 38 * e) * s; ctx.save(); ctx.rotate(.35 + hsh(t0 * 9 | 0, 1)); ctx.fillStyle = '#fff'; for (let i = 0; i < 2; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(-L * (i ? 1 : .55), 0); ctx.lineTo(0, -w); ctx.lineTo(L * (i ? 1 : .55), 0); ctx.lineTo(0, w); ctx.fill(); } ctx.restore(); }
    for (let i = 0; i < 12; i++) { const a = hsh(i, t0) * TAU, v = (70 + 150 * hsh(i, t0 + 1)) * s, X = Math.cos(a) * v * e, Y = -Math.sin(a) * v * e * .7 - 40 * s * e + 420 * s * e * e; ctx.fillStyle = i % 3 ? 'rgb(255,176,74)' : '#fff6d8'; ctx.fillRect(Math.round(X), Math.round(Y), c, c); } }
  else if (tipo === 'papel') { const r = (14 + 90 * e) * s; ctx.rotate(t0 * 5); ctx.globalAlpha = 1 - u * u; ctx.fillStyle = '#fbfaf4'; ctx.strokeStyle = 'rgb(120,122,146)'; ctx.lineWidth = Math.max(1.5, 1.4 * s); ctx.beginPath(); const N = 11, P = []; for (let i = 0; i < N; i++) { const a = i / N * TAU, q = r * (.55 + .7 * hsh(i, t0 + 3)); P.push([Math.cos(a) * q, Math.sin(a) * q]); ctx.lineTo(...P[i]); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); for (let i = 0; i < N; i += 2) { ctx.moveTo(P[i][0] * .9, P[i][1] * .9); ctx.lineTo(P[(i + 5) % N][0] * .2, P[(i + 5) % N][1] * .2); } ctx.stroke(); }
  else if (tipo === 'seco') { const r = (16 + 70 * e) * s; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(2, 5 * s * (1 - u)); for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(0, 0, r, (d < 0 ? Math.PI : 0) - .8, (d < 0 ? Math.PI : 0) + .8); ctx.stroke(); } ctx.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const a = -.5 - i * .42, q = r * 1.25; ctx.save(); ctx.rotate(a); ctx.fillRect(q, -c / 2, 12 * s * (1 - u), c); ctx.restore(); } }
  else { ctx.globalAlpha = .8 * (1 - u); ctx.strokeStyle = 'rgb(236,220,190)'; ctx.lineWidth = Math.max(2, 7 * s * (1 - u)); ctx.beginPath(); ctx.ellipse(0, 0, (20 + 260 * e) * s, (4 + 40 * e) * s, 0, 0, TAU); ctx.stroke(); }
  ctx.restore(); T0(); }); }
/* líneas de velocidad a pantalla (un destello de dibujos): o.c = [px, py] centro */
function pelLineasCR(t, t0, dur, c, o = {}) { const e = t - t0; if (e < 0 || e > dur) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${(o.a ?? .5) * (1 - e / dur)})`; const F = Math.floor(e * 24); for (let i = 0; i < 26; i++) { const a = (i + hsh(i, F)) / 26 * TAU, r0 = H * (.34 + .2 * hsh(i, F + 3)), w = .006 + .012 * hsh(i, F + 5); ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a) * r0, c[1] + Math.sin(a) * r0); ctx.lineTo(c[0] + Math.cos(a - w) * W, c[1] + Math.sin(a - w) * W); ctx.lineTo(c[0] + Math.cos(a + w) * W, c[1] + Math.sin(a + w) * W); ctx.fill(); } ctx.restore(); T0(); }
/* la cámara: C = [x, z, ps, yc, sy, cz, cy]; pelCamCR(A, B, u) mezcla dos encuadres */
function pelCamCR(A, B, u) { return A.map((a, i) => lerp(a, B[i], u)); }
/* LA LUZ DE LAS FAROLAS: la plaza de noche queda velada y plana; esto la abre: cálida y clara donde pasa la pelea (c = [px, py]), azul y más oscura en los bordes.
   Dos degradados por encima de todo (superposición y suma). Va después de postFx y antes de los rótulos. k 0…1 · o.r (fracción del alto) · o.col */
function pelLuzCR(c, k = 1, o = {}) { const r = H * (o.r ?? .95), a = [clamp(c[0], W * .2, W * .8), clamp(c[1], H * .25, H * .7)]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  let g = ctx.createRadialGradient(a[0], a[1], r * .1, a[0], a[1], r); g.addColorStop(0, `rgba(${o.col || '255,216,150'},${.62 * k})`); g.addColorStop(.5, `rgba(190,150,140,${.3 * k})`); g.addColorStop(1, `rgba(26,22,74,${.55 * k})`); ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(a[0], a[1], 0, a[0], a[1], r * .8); g.addColorStop(0, `rgba(${o.col || '255,190,110'},${.13 * k})`); g.addColorStop(1, 'rgba(255,160,80,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* LA CÁMARA SE LADEA: gira y acerca el cuadro ya pintado (ang en radianes, k ≥ 1 para que no se vean las esquinas) alrededor de c */
let PEL_COPIA_CR = null;
function pelLadeaCR(ang, k, c) { if (Math.abs(ang) < .002 && (k ?? 1) < 1.003) return; const cv = ctx.canvas; if (!PEL_COPIA_CR || PEL_COPIA_CR.width !== cv.width || PEL_COPIA_CR.height !== cv.height) PEL_COPIA_CR = mk(cv.width, cv.height); const g = PEL_COPIA_CR.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0); g.globalCompositeOperation = 'source-over';
  const q = Math.max(k ?? 1, Math.cos(ang) + Math.abs(Math.sin(ang)) * cv.width / cv.height), p = c || [cv.width / 2, cv.height / 2]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cv.width / 2, cv.height / 2); ctx.rotate(ang); ctx.scale(q, q); ctx.translate(-lerp(cv.width / 2, p[0], 1 - 1 / q), -lerp(cv.height / 2, p[1], 1 - 1 / q)); ctx.drawImage(PEL_COPIA_CR, 0, 0); ctx.restore(); T0(); }
/* un golpe de cámara: empuje y ladeo que entran de golpe y se van en d s. L = [[t, ángulo, zoom, d]…] */
function pelGolpeCamCR(t, L, c) { let a = 0, k = 1; for (const [g, an, z, d] of L) if (t >= g && t < g + (d || .35)) { const u = 1 - (t - g) / (d || .35); a += an * u * u; k = Math.max(k, 1 + (z - 1) * u * u); } pelLadeaCR(a, k, c); }
/* GANGA en vuelo: el centro en (x, y, z), girada ang (rad). Con estela */
function pelGangaCR(put_, t, x, y, z, ang, o = {}) { put_(o.zs ?? z - 1, () => { const c = elencoCanvas('ganVueCR', {}), cell = pxCell('ski4', z, SKI_K_CR), P = pxFoot(x, y, z); if (z - CAM.z < 15) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const ec = ELENCO.ganVueCR; for (let i = (o.estela ?? 3); i >= 0; i--) { ctx.globalAlpha = i ? .16 : 1; ctx.setTransform(1, 0, 0, 1, Math.round(P[0]), Math.round(P[1])); ctx.rotate(ang - i * .34); ctx.drawImage(c, -(ec.foot + .5) * cell, -(ec.suelo + .5) * cell, c.width * cell, c.height * cell); } ctx.restore(); T0(); }); }
ELENCO.ganVueCR = { nombre: 'Ganga en vuelo', rol: 'utilería', pal: ELENCO.ski4.pal, cell: SKI.cell, foot: 40, suelo: 30, frame() { const g = ELENCO.ski4.frame({ vista: 'tres4', anim: 'conseguido', i: 0, espada: 'ganga', lazo: 0, vaina: false }), X0 = ELENCO.ski4.foot, Y0 = ELENCO.ski4.suelo - 60, out = Array.from({ length: 60 }, () => Array(80).fill('.')); let sx = 0, sy = 0, n = 0; const P = [];
  /* la hoja y la empuñadura se recortan del cuadro en que SKI la lleva en horizontal, hacia atrás */
  for (let y = 0; y < Y0 + 34; y++) for (let x = 0; x < X0 - 13; x++) if (g[y][x] !== '.') { P.push([x, y, g[y][x]]); sx += x; sy += y; n++; } sx = Math.round(sx / Math.max(1, n)); sy = Math.round(sy / Math.max(1, n)); for (const [x, y, c] of P) { const X = x - sx + 40, Y = y - sy + 30; if (out[Y] && X >= 0 && X < 80) out[Y][X] = c; } return out; } };
