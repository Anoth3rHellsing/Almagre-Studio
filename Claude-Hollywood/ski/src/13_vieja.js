/* =====================================================================
   SKI · CAPÍTULO 3 · LA VIEJA (agente K2): la ballena de arena, por partes y a gran escala, y la utilería de SKI.
   Vieja, callosa, con percebes de piedra, cicatrices de arpón (y un arpón partido clavado en el lomo, con su cabo) y un ojo de
   abuela enfadada. No cabe en la rejilla de los personajes: cada parte se pinta en píxeles a su propia escala (o.res = cm por
   píxel) en un lienzo pequeño (se cachea por estado) y se pone en el mundo sin suavizar. Lo que se mueve (arena, polvo, géiser)
   son motas de píxel en función de t. Sin ctx.filter; nada guarda estado entre cuadros.

   CÓMO CONVIVE CON EL MUNDO (las dos maneras valen para todas las partes):
   · EN EL MUNDO 2.5D (lo normal): la escena pone la cámara (camSet(cEnc(…))) y llama a la parte con put_ (la lista de profundidad del
     motor); la parte mete sus piezas con su z y se ordena con los personajes y el decorado. Coordenadas del mundo: x a lo ancho,
     z profundidad, ALTO en cm hacia arriba sobre la arena (como o.y de skiSK). El ancla de cada parte está en su ficha.
   · COMO CAPA DE PANTALLA: o.pantalla = [px, py, escala] dibuja la parte en ese punto de la pantalla (px de dispositivo; escala =
     px de pantalla por cm) sin cámara ni z; put_ puede ser null. Para insertos y planos cortos sin decorado (el ojo, la boca).
   Opciones comunes: o.k (escala: 1 = la Vieja de serie, ~32 m de largo), o.res (cm por píxel del dibujo), o.luz ('dia' | 'amanecer' |
     'tarde' | 'noche' o [r, g, b] que multiplica), o.a (opacidad), o.dz (empuja su z de orden), o.dir (1 = mira/avanza a la derecha, -1 a la izquierda).
   Todas devuelven R (lo que otros necesitan: dónde está la cabeza, la boca, la cima del géiser, la caja en pantalla…).

   API (t = segundos de película; t0 = cuando empieza lo suyo):
   · aletaSK(put_, t, x, z, o) → { x, z, alto, punta: [x, alto, z] }
       La aleta dorsal cortando la arena. Ancla: (x, z) = el pie delantero de la aleta en la arena. Mide ~550 × 480 cm (k = 1).
       o.asoma (0…1: cuánto sale; de serie 1), o.rumbo (ángulo en el plano x-z hacia donde va: 0 = +x, π/2 = +z (se aleja), −π/2 = hacia
       la cámara; manda sobre o.dir), o.vel (0…1: la fuerza de la ola de proa y del polvo; de serie 1), o.surco (false: sin surco, si lo
       pinta el decorado), o.estela (largo del surco en cm, 1800), o.polvo (false: sin nube), o.res (5).
   · lomoSK(put_, t, x, z, o) → { x, z, alto, cabeza: [x, alto, z], sopla: [x, alto, z], aleta: [x, alto, z] }
       El lomo saliendo de la arena (~34 m de largo; asoma ~5 m más la aleta con k = 1), con la aleta, el arpón y la arena que le cae a chorros.
       Ancla: (x, z) = el centro del lomo en la arena. o.asoma (0…1), o.aleta (false: sin aleta, para ponerla aparte), o.t0 (cuando
       empieza a salir: la arena cae más los primeros 3 s), o.resopla ([t, …]: resoplidos de arena por el espiráculo), o.res (8).
   · ojoSK(put_, t, x, y, z, o) → { centro: [x, alto, z], ancho (cm del ojo), arena (cm del centro del ojo a la arena) }
       El ojo, del tamaño de una casa: el costado de la cabeza que sale de la arena (24 × 10 m, el morro a la derecha) con el ojo
       (~5 m de ancho) en medio. Ancla: (x, y, z) = el centro del ojo (y = alto). Para que la cabeza salga de la arena, y = 500·k
       (= R.arena); más alto, flota (para un inserto con o.pantalla da igual). o.abre (0…1), o.mira ([-1…1, -1…1]: adonde mira la pupila; [1, 0] = hacia delante), o.enfado (0…1,
       de serie 1: el párpado y la ceja caen hacia delante), o.t0 (cuando empieza a abrirse: cae la arena del párpado), o.res (8).
   · bocaSK(put_, t, x, y, z, o) → { centro: [x, alto, z], garganta: [x, alto, z], ancho, alto }
       La cabeza de frente (una cúpula de 18 × 11 m con su sombrero de callos y los ojillos fruncidos a los lados) con la boca: el túnel
       de barbas y oscuridad. Ancla: (x, y, z) = el centro del labio de abajo (y = alto; suele ser 0:
       la mandíbula de abajo hundida en la arena). La boca, ~15 m de ancho y hasta 9 m de alto (abre 1). o.abre (0…1), o.traga (t0: la arena y lo que haya se va hacia dentro,
       2,8 s), o.res (6). Para lo que se traga: vieTragaSK(t, t0, desde, R) (abajo).
   · colaSK(put_, t, x, z, o) → { x, alto, z, fase }
       La cola que barre la arena (las palas en mariposa, 14 m de punta a punta, 7,6 m de alto): sale, barre de lado a lado y se hunde. Ancla: (x, z) = el centro del barrido en la arena.
       o.t0, o.dur (2.4), o.ancho (recorrido en cm, 1600), o.dir (1: barre hacia +x), o.res (6). R.x = dónde está la cola (para que SKI salte).
   · saltoSK(put_, t, x, z, o) → { x, alto, z, ang, caja: [x0, y0, x1, y1] px, fase, cae: [x, z] }
       El salto entero: sale de la arena con una explosión, vuela en arco con cascada de arena y cae con una ola que se abre.
       Ancla: (x, z) = el centro del salto (en la arena, bajo la cima). o.t0, o.dur (tiempo en el aire, 5.4), o.alto (altura de la cima del
       cuerpo, 2400), o.largo (lo que avanza, 3000), o.dir, o.sil (de serie true: silueta a contraluz con borde dorado; false: con luz),
       o.borde ([r,g,b] del contraluz), o.ola (false: sin ola), o.res (12). Tras caer, la ola dura 3 s (R.fase 'ola').
       R.caja = rectángulo en pantalla (para tapar el sol); R.cae = dónde cae.
   · hundeSK(put_, t, x, z, o) → { x, z, fase }
       Se hunde ofendida: resopla dos veces (¡hmpf!), se aleja hundiéndose y la aleta se va la última, tiesa y muy digna.
       Ancla: (x, z) = el centro del lomo al empezar. o.t0, o.dur (4.6), o.dir (hacia donde se va), o.lejos (cm que avanza, 1400), o.res (8).
   · estornudoSK(put_, t, x, z, o) → { cima: [x, alto, z], alto, fase, base: [x, 0, z] }
       El géiser de arena del estornudo: la arena se abomba, revienta en una columna altísima con su corona y se desploma.
       Ancla: (x, z) = la base del géiser. o.t0, o.alto (3200), o.dur (la columna arriba, 3.0), o.ancho (radio de la columna, 380: la columna pintada mide de 6 a 11 m de ancho),
       o.cabeza (true: asoma el morro de la Vieja al pie), o.res (8).
   · vieTiroSK(t, tiro) → null | { x, y, z, giro, fase: 'sube' | 'vuela' | 'suelo', k (0…1 del vuelo) }   (y = alto)
       LA FUNCIÓN DE PARTÍCULA DEL ESTORNUDO, para que D2 lance lo que escupe (bolas, carreta, cartel, SKI). tiro = { t0 (sale de la base),
       base: [x, z], alto (la cima: el de estornudoSK), sube (s dentro del chorro, 0.5), hasta: [x, z] (donde cae), vuelo (s de la cima al
       suelo, 1.6), vueltas (2), rebota (true: un botecito al caer) }. Antes de t0, null. Después de caer, fase 'suelo' (quieto, giro final).
   · vieTragaSK(t, t0, desde, R, o) → null | { x, y, z, k (escala 1 → 0), giro }: lleva algo de 'desde' ([x, alto, z]) a la garganta
       de R (lo que devolvió bocaSK) en o.dur (1.2) s, encogiéndose. Después, null (ya está dentro).
   · espadaViejaSK(put_, t, x, y, z, o) → { x, y, z, ang }
       La espada de siempre de SKI girando en el aire (escena 1) o clavada. Ancla: el centro de la espada (y = alto) o, clavada, la punta
       en la arena. o.tipo ('normal' | 'ganga'), o.ang (radianes, 0 = punta abajo) o bien o.t0 + o.vel (vueltas por segundo, 1.5),
       o.clavada (true: clavada, o.ang = su inclinación), o.hunde (px bajo la arena), o.estela (true: dos fantasmas del giro),
       o.doblez y o.lazo (Ganga), o.k, o.luz/o.borde (como skiSK). VUELO HECHO: o.desde [x, alto, z], o.hasta [x, z], o.t0, o.dur (1.5),
       o.vueltas (3), o.altura (cm sobre el más alto, 260): sale de 'desde', da sus vueltas y se clava en 'hasta' (inclinada o.angFin, 0.25).
       Así la escena 1 es una sola llamada; R dice dónde está (para el polvo del GLUP).
   · empunaduraSK(put_, t, x, z, o) → { x, z, alto }
       La empuñadura de la espada vieja, sin hoja (disuelta: queda un muñón carcomido), clavada en la arena como una cruz pequeña.
       Ancla: (x, z) = donde entra en la arena. o.ang (inclinación; π/2 = tumbada en el suelo, para la barriga), o.hunde, o.k, o.luz/o.borde.
   Rendimiento: cada parte pinta un lienzo de 5 000 a 30 000 píxeles cuando cambia de estado (se cachea: VIE_CACHE_SK, 220 lienzos);
   las motas son rectángulos. En esta máquina, 1–4 ms por parte y cuadro (el salto con ola, ~6). Prueba: cap3/pruebas/vieja.js.
   ===================================================================== */

/* ---------- la paleta de la Vieja ---------- */
const VIE_PAL_SK = {
  piel: [[40, 30, 30], [62, 46, 42], [88, 66, 56], [114, 88, 70], [142, 112, 86], [170, 138, 104], [198, 168, 128], [222, 196, 156]],
  vientre: [[120, 98, 80], [158, 132, 104], [196, 172, 138], [226, 208, 172], [244, 232, 204]],
  callo: [[132, 116, 92], [176, 160, 128], [212, 200, 168], [236, 228, 204], [252, 248, 232]],
  percebe: [[46, 42, 42], [84, 80, 78], [124, 118, 110], [168, 162, 150], [210, 206, 194], [240, 238, 228]],
  arena: [[132, 82, 44], [178, 120, 64], [214, 158, 94], [238, 196, 132], [250, 224, 174], [255, 242, 212]],
  ojo: [[34, 16, 8], [92, 46, 14], [154, 86, 24], [212, 140, 44], [246, 196, 92], [255, 236, 170]],
  blanco: [[150, 124, 96], [196, 174, 138], [226, 210, 176], [242, 232, 206]],
  garganta: [[6, 3, 5], [18, 8, 10], [36, 14, 16], [62, 24, 26], [98, 40, 40], [140, 64, 60]],
  barba: [[44, 34, 28], [70, 56, 44], [102, 84, 64], [138, 118, 90], [176, 158, 124], [214, 200, 166]],
  lengua: [[86, 40, 44], [128, 64, 66], [168, 96, 92], [204, 132, 122]],
  oxido: [[64, 34, 22], [110, 58, 32], [156, 88, 46], [196, 126, 70]],
  cabo: [[92, 72, 46], [140, 112, 74], [186, 158, 110]],
};
const VIE_LUZ_SK = { dia: [255, 252, 244], amanecer: [255, 214, 206], tarde: [255, 214, 150], noche: [96, 112, 168] };
const VIE_BAYER_SK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const vieDitSK = (x, y) => VIE_BAYER_SK[((y & 3) * 4) + (x & 3)];
function vieRampaSK(R, v, x, y) { v = clamp(v) * (R.length - 1); const i = Math.floor(v), f = v - i; return R[Math.min(R.length - 1, f > vieDitSK(x, y) ? i + 1 : i)]; }
const vieHashSK = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const vieSuaveSK = x => { x = clamp(x); return x * x * (3 - 2 * x); };
/* ruido de valor 2D (propio, para no depender del orden de carga) */
function vieRuidoSK(x, y) { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = vieHashSK(xi, yi), b = vieHashSK(xi + 1, yi), c = vieHashSK(xi, yi + 1), d = vieHashSK(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const vieFbmSK = (x, y) => vieRuidoSK(x, y) * .55 + vieRuidoSK(x * 2.1 + 7, y * 2.1 + 3) * .3 + vieRuidoSK(x * 4.3 + 1, y * 4.3 + 9) * .15;

/* ---------- lienzos de píxeles y su caché ---------- */
const VIE_CACHE_SK = new Map();
function vieCacheSK(key, hazlo) { let c = VIE_CACHE_SK.get(key); if (c) { VIE_CACHE_SK.delete(key); VIE_CACHE_SK.set(key, c); return c; }
  c = hazlo(); VIE_CACHE_SK.set(key, c); if (VIE_CACHE_SK.size > 220) VIE_CACHE_SK.delete(VIE_CACHE_SK.keys().next().value); return c; }
/* un búfer RGBA para pintar a mano: set(x, y, [r,g,b], a) · get(x, y) → índice o -1 · lienzo() → canvas */
function vieBufSK(w, h) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const d = new Uint8ClampedArray(w * h * 4);
  return { w, h, d,
    set(x, y, c, a = 255) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h || !c) return; const k = (y * w + x) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = a; },
    on(x, y) { x = Math.round(x); y = Math.round(y); return x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0; },
    col(x, y) { const k = (Math.round(y) * w + Math.round(x)) * 4; return [d[k], d[k + 1], d[k + 2]]; },
    lienzo() { const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h); im.data.set(d); g.putImageData(im, 0, 0); return c; } };
}
/* la luz de la hora sobre un lienzo (multiplica; conserva la transparencia). Cacheado. */
function vieLuzColSK(luz) { return !luz ? null : Array.isArray(luz) ? luz : VIE_LUZ_SK[luz] || null; }
function vieTintaSK(key, c, luz) { const L = vieLuzColSK(luz); if (!L || (L[0] > 250 && L[1] > 246 && L[2] > 238)) return c;
  return vieCacheSK(key + '|' + L.join(','), () => { const o = mk(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'multiply';
    g.fillStyle = `rgb(${L[0]},${L[1]},${L[2]})`; g.fillRect(0, 0, o.width, o.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0); return o; }); }
/* gira un lienzo de píxeles (vecino más cercano, en la rejilla baja: el píxel sigue siendo píxel). ang cuantizado por quien llama */
function vieGiraSK(key, c, ang) { return vieCacheSK(key + '@' + ang.toFixed(3), () => {
  const w = c.width, h = c.height, D = Math.ceil(Math.hypot(w, h)) + 2, src = c.getContext('2d').getImageData(0, 0, w, h).data, o = mk(D, D), g = o.getContext('2d'), im = g.createImageData(D, D), d = im.data;
  const ca = Math.cos(ang), sa = Math.sin(ang), cx = w / 2, cy = h / 2;
  for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const dx = x + .5 - D / 2, dy = y + .5 - D / 2, sx = Math.floor(cx + dx * ca + dy * sa), sy = Math.floor(cy - dx * sa + dy * ca);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue; const ks = (sy * w + sx) * 4, kd = (y * D + x) * 4; d[kd] = src[ks]; d[kd + 1] = src[ks + 1]; d[kd + 2] = src[ks + 2]; d[kd + 3] = src[ks + 3]; }
  g.putImageData(im, 0, 0); o.giro = { D }; return o; }); }

/* ---------- ponerlo en el mundo (o en la pantalla) ---------- */
/* px de pantalla por cm a la distancia z (o la escala de o.pantalla) */
const vieEscSK = (z, o = {}) => o.pantalla ? o.pantalla[2] : PS(z) * U;
/* un punto del mundo (alto hacia arriba) en px de pantalla; con o.pantalla, relativo a su punto */
function viePxSK(x, alto, z, o = {}, ref) { if (o.pantalla) { const [px, py, s] = o.pantalla; return [px + (x - ref[0]) * s, py - (alto - ref[1]) * s]; } return toPx(PJ(x, -alto, z)); }
/* pone el lienzo c con su píxel (ax, ay) en el ancla (x, alto, z); cm = cm por píxel del lienzo; o.flip (espejo), o.a, o.clip (y de pantalla por debajo de la cual no se dibuja: la arena) */
function vieBlitSK(c, ax, ay, cm, x, alto, z, o = {}, ref) {
  if (!o.pantalla && z - CAM.z < 12) return null;
  const s = cm * vieEscSK(z, o), [fx, fy] = viePxSK(x, alto, z, o, ref || [x, alto]);
  if (!isFinite(fx) || !isFinite(fy) || s <= 0) return null;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (o.a ?? 1);
  if (o.clip !== undefined) { ctx.beginPath(); ctx.rect(-10, -10, W + 20, o.clip + 10); ctx.clip(); }
  const x0 = o.flip ? fx + ax * s : fx - ax * s, y0 = fy - ay * s;
  if (o.flip) { ctx.translate(x0, y0); ctx.scale(-1, 1); ctx.drawImage(c, 0, 0, c.width * s, c.height * s); }
  else ctx.drawImage(c, x0, y0, c.width * s, c.height * s);
  ctx.restore(); T0();
  const xa = o.flip ? x0 - c.width * s : x0; return [xa, y0, xa + c.width * s, y0 + c.height * s];
}
/* la y de pantalla de la arena (alto 0) bajo un punto */
const vieSueloPxSK = (x, z, o, ref) => viePxSK(x, 0, z, o, ref)[1];
/* motas: cuadraditos de píxel (tam en cm) en puntos del mundo. M = [[x, alto, z, tam, col, a], …] */
function vieMotasSK(M, o = {}, ref) { if (!M.length) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const [x, al, z, tam, col, a] of M) { if (!o.pantalla && z - CAM.z < 12) continue; const s = vieEscSK(z, o), [px, py] = viePxSK(x, al, z, o, ref), q = Math.max(1, Math.min(tam * s, o.motaMax ?? H / 40));   /* de cerca, una mota no pasa de un grano gordo (antes: cuadrados de 80 px en la estela) */
    if (px < -q || py < -q || px > W + q || py > H + q) continue;
    ctx.globalAlpha = (a ?? 1) * (o.a ?? 1); ctx.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; ctx.fillRect(Math.round(px - q / 2), Math.round(py - q / 2), Math.ceil(q), Math.ceil(q)); }
  ctx.restore(); T0(); }
/* el color de la arena con la luz de la hora */
function vieArenaColSK(i, luz) { const c = VIE_PAL_SK.arena[Math.max(0, Math.min(5, i))], L = vieLuzColSK(luz) || [255, 255, 255]; return [c[0] * L[0] / 255, c[1] * L[1] / 255, c[2] * L[2] / 255]; }
/* una nube de polvo de píxeles: un disco tramado (cacheado por tamaño y tono) puesto a r cm de radio */
function vieNubeLienzoSK(n, tono) { return vieCacheSK('nube' + n + tono, () => { const B = vieBufSK(n, n), c = (n - 1) / 2, sem = n * 3 + tono.length;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const d = Math.hypot(x - c, y - c) / c + (vieRuidoSK(x * .45 + sem, y * .45) - .5) * .5; if (d > 1) continue;
    const v = 1 - d; if (v * 1.6 < vieDitSK(x, y) + vieHashSK(x + sem, y) * .5) continue; B.set(x, y, VIE_PAL_SK.arena[tono === 'sombra' ? 1 : y < c * .8 ? 4 : 3], 255); }
  return B.lienzo(); }); }
const VIE_NUBE_N_SK = [8, 12, 16, 24, 32, 48, 64, 96];
function vieNubeSK(x, al, z, r, a, o = {}, ref) { if (a < .02 || r <= 0) return; const rp = r * vieEscSK(z, o), n = VIE_NUBE_N_SK.find(v => v >= rp * 2 / 3.5) || 96, c = vieNubeLienzoSK(n, o.tono || 'luz'), L = vieTintaSK('nube' + n + (o.tono || 'luz'), c, o.luz);
  if (o.tono === 'sombra') { /* la sombra va tumbada en la arena: una elipse aplastada, no un disco de pie */
    if (!o.pantalla && z - CAM.z < 12) return; const sc = vieEscSK(z, o), [px, py] = viePxSK(x, al, z, o, ref || [x, al]), ww = 2 * r * sc, hh = ww * .1;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a * .7 * (o.a ?? 1); ctx.drawImage(L, px - ww / 2, py - hh / 2, ww, hh); ctx.restore(); T0(); return; }
  vieBlitSK(L, n / 2, n / 2, 2 * r / n, x, al, z, { ...o, a: a * .7 * (o.a ?? 1), flip: false, clip: undefined }, ref); }
/* el orden: dentro de put_ si hay, si no ahora */
function vieMeteSK(put_, z, f) { if (put_) put_(z, f); else f(); }

/* =====================================================================
   LA PIEL DE LA VIEJA: un pintor común (piel moteada, arrugas, callos, percebes, cicatrices de arpón)
   ===================================================================== */
/* sombreado de la piel en un píxel: v = luz base (0…1), x, y = píxel, sem = semilla, o.callos(x, y) → 0…1, o.cicatrices, o.percebes */
function viePielSK(v, x, y, sem, esc = 1) {
  const m = vieFbmSK(x * .09 / esc + sem, y * .12 / esc), arr = Math.sin(x * .55 / esc + vieRuidoSK(x * .05, y * .08 + sem) * 6) * .5 + .5;
  return v + (m - .5) * .24 + (arr > .86 ? -.12 : 0);
}
/* percebes: una lista de [x, y, r] → pinta conos de piedra con su agujero, luz de arriba a la izquierda */
function viePercebesSK(B, L, luz = 0) {
  for (const [cx, cy, r] of L) { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x, y * 1.15) / r; if (d > 1.05) continue;
      if (!B.on(cx + x, cy + y)) continue;
      const lu = .55 + (-x - y) / (r * 2.4) * .5 + luz, hueco = d < .34 && r >= 2;
      B.set(cx + x, cy + y, hueco ? VIE_PAL_SK.percebe[0] : d > .9 ? VIE_PAL_SK.percebe[1] : vieRampaSK(VIE_PAL_SK.percebe, lu, cx + x, cy + y)); }
    if (r >= 2) B.set(cx - Math.round(r * .5), cy - Math.round(r * .6), VIE_PAL_SK.percebe[5]); }
}
/* un racimo de percebes alrededor de (cx, cy) */
function vieRacimoSK(cx, cy, n, R, sem, rmax = 3) { const L = []; for (let i = 0; i < n; i++) { const a = vieHashSK(i, sem) * TAU, d = Math.sqrt(vieHashSK(i, sem + 1)) * R;
  L.push([Math.round(cx + Math.cos(a) * d), Math.round(cy + Math.sin(a) * d * .7), 1 + Math.floor(vieHashSK(i, sem + 2) * rmax)]); } return L; }

/* =====================================================================
   LA ALETA (forma normalizada: a = 0 detrás … 1 delante, b = 0 base … 1 punta). Vieja: borde de ataque gordo, el de salida
   con dos muescas de arpón y la punta caída hacia atrás.
   ===================================================================== */
function vieAletaBordesSK(b) {
  const tip = .2 - .07 * vieSuaveSK((b - .8) / .2);
  let xT = tip * b + .17 * Math.sin(PI * b);
  for (const [bn, w, h] of [[.38, .055, .07], [.64, .045, .055]]) if (Math.abs(b - bn) < w) xT += h * (1 - Math.abs(b - bn) / w);
  const xL = tip + (1 - tip) * Math.pow(1 - b, .72);
  return [xT, xL];
}
/* pinta la aleta en B: base de bx0 a bx1 (px) en la fila by (la arena), alto hp px. o.sil: silueta (col) */
function vieAletaPintaSK(B, bx0, bx1, by, hp, sem = 3, o = {}) {
  const bw = bx1 - bx0, P = VIE_PAL_SK;
  for (let y = Math.floor(by - hp) - 1; y <= by; y++) { const b = (by - y) / hp; if (b < 0 || b > 1) continue; const [xT, xL] = vieAletaBordesSK(b);
    for (let x = Math.floor(bx0 + xT * bw); x <= Math.ceil(bx0 + xL * bw); x++) { const a = (x - bx0) / bw; if (a < xT || a > xL) continue;
      if (o.sil) { B.set(x, y, o.sil); continue; }
      const d = (xL - a) / Math.max(.02, xL - xT);
      let v = .6 - .3 * d + .18 * b + (d < .07 ? .2 : 0) - (d > .93 ? .15 : 0);
      v = viePielSK(v, x, y, sem, Math.max(.6, bw / 70));
      /* cicatrices de arpón: tres rayas en diagonal, claras con su surco */
      for (const [a0, b0, k, l] of [[.45, .2, .9, .35], [.62, .45, .7, .25], [.3, .55, 1.1, .2]]) { const e = (a - a0) - k * (b - b0); if (b > b0 && b < b0 + l && Math.abs(e) < .012 * 70 / bw + .006) v += .28; else if (b > b0 && b < b0 + l && e > 0 && e < .03) v -= .12; }
      let col = vieRampaSK(P.piel, v, x, y);
      if (b < .22 && vieHashSK(x, y + sem) < (.22 - b) * 3.2) col = vieRampaSK(P.arena, .55 + vieDitSK(x, y) * .3, x, y);   // arena pegada a la base
      B.set(x, y, col); } }
  if (o.sil) return;
  /* callo en el borde de ataque y percebes */
  for (let i = 0; i < 26; i++) { const b = .25 + vieHashSK(i, sem + 5) * .4, [xT, xL] = vieAletaBordesSK(b), a = xL - .02 - vieHashSK(i, sem + 6) * .1, x = Math.round(bx0 + a * bw), y = Math.round(by - b * hp);
    if (B.on(x, y)) B.set(x, y, vieRampaSK(P.callo, .3 + vieHashSK(i, 9) * .6, x, y)); }
  viePercebesSK(B, [...vieRacimoSK(bx0 + bw * .45, by - hp * .18, 7, bw * .1, sem + 11, Math.max(2, Math.round(bw / 40))), ...vieRacimoSK(bx0 + bw * .32, by - hp * .62, 3, bw * .05, sem + 12, 2)]);
}
/* el lienzo de la aleta sola (de serie mira a la derecha): ancla = el pie delantero en la arena */
function vieAletaLienzoSK(res, sil) { return vieCacheSK('aleta' + res + (sil ? 's' : ''), () => {
  const bw = Math.round(380 / res), hp = Math.round(330 / res), w = bw + 6, h = hp + 4, B = vieBufSK(w, h);
  vieAletaPintaSK(B, 3, 3 + bw, h - 1, hp, 3, { sil });
  const c = B.lienzo(); c.ancla = [3 + bw, h - 1]; return c; }); }

/* ---------- aletaSK ---------- */
const VIE_ALETA_K_SK = 1.45;
function aletaSK(put_, t, x, z, o = {}) {
  const k = (o.k ?? 1) * VIE_ALETA_K_SK, res = o.res ?? 5, asoma = clamp(o.asoma ?? 1), vel = clamp(o.vel ?? 1), luz = o.luz;   // k de la aleta: la de serie mide 550 × 480 cm
  const rumbo = o.rumbo ?? ((o.dir ?? 1) < 0 ? PI : 0), hx = Math.cos(rumbo), hz = Math.sin(rumbo), lateral = Math.abs(hx), ref = [x, 0];
  const R = { x, z, alto: 330 * k * asoma, punta: [x - hx * 300 * k, 330 * k * asoma, z - hz * 300 * k] };
  if (o.pantalla || z - CAM.z > 12) {
    /* el surco: dos lomos de arena que se abren detrás (en el suelo), con su sombra; se borra con la distancia */
    if (o.surco !== false) vieMeteSK(put_, z + 40 + (o.dz || 0), () => { const L = (o.estela ?? 1800) * k, n = 26, M = [];
      for (let i = 0; i < n; i++) { const u = i / n, d = 60 * k + u * L, ab = (40 + u * 180) * k, cx = x - hx * d, cz = z - hz * d, fade = (1 - u) * asoma;
        for (const s of [-1, 1]) { const px = cx - hz * ab * s, pz = cz + hx * ab * s, ond = Math.sin(t * 6 - u * 9 + s) * 6 * k;
          M.push([px, 6 * k + ond * .2, pz, 34 * k * (1 - u * .5), vieArenaColSK(4, luz), .85 * fade]);
          M.push([px + hz * 30 * k * s, 2 * k, pz - hx * 30 * k * s, 30 * k * (1 - u * .5), vieArenaColSK(1, luz), .55 * fade]); }
        M.push([cx, 1, cz, 40 * k * (1 - u * .4), vieArenaColSK(0, luz), .5 * fade]); }
      vieMotasSK(M, o, ref); });
    /* la aleta: se aplasta de lado cuanto más viene de frente (con un mínimo, para que se lea), y se hunde con asoma */
    vieMeteSK(put_, z + (o.dz || 0), () => { const c0 = vieAletaLienzoSK(res, false), c = vieTintaSK('aleta' + res, c0, luz), cm = res * k;
      const sq = Math.max(.32, lateral), flip = hx < -.05 || (lateral < .05 && (o.dir ?? 1) < 0), clipY = vieSueloPxSK(x, z, o, ref);
      const tmp = vieCacheSK('aletaSq' + res + '|' + sq.toFixed(2) + (luz || ''), () => { const w = Math.max(2, Math.round(c.width * sq)), m = mk(w, c.height), g = m.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, w, c.height); m.ancla = [Math.round(c0.ancla[0] * sq), c0.ancla[1]]; return m; });
      vieBlitSK(tmp, tmp.ancla[0], tmp.ancla[1], cm, x, -(1 - asoma) * 330 * k, z, { ...o, flip, clip: clipY + 1 }, ref);
      /* la ola de proa: un labio de arena que rompe delante de la aleta */
      const M = [], f = vel * asoma;
      for (let i = 0; i < 40; i++) { const life = .55, ph = ((t / life + vieHashSK(i, 1)) % 1), sd = (vieHashSK(i, 2) - .5) * 2, alc = (90 + 160 * vieHashSK(i, 3)) * k * f;
        const d = 20 * k + ph * 60 * k, lat = sd * (30 + ph * 150) * k, up = alc * ph * (1 - ph) * 4 * .5;
        M.push([x + hx * d - hz * lat, up, z + hz * d + hx * lat, (10 + 10 * vieHashSK(i, 4)) * k, vieArenaColSK(2 + Math.floor(vieHashSK(i, 5) * 3), luz), (1 - ph) * f]); }
      /* la arena que se desliza por la aleta al subir */
      if (asoma > .05 && asoma < 1) for (let i = 0; i < 14; i++) { const ph = (t * 1.4 + vieHashSK(i, 7)) % 1, a = .25 + .6 * vieHashSK(i, 8);
        M.push([x - hx * a * 320 * k, (330 * asoma * (1 - a * .4) - ph * 200) * k, z - hz * a * 320 * k - 2, 9 * k, vieArenaColSK(3, luz), 1 - ph]); }
      vieMotasSK(M, o, ref);
      if (o.polvo !== false) for (let i = 0; i < 6; i++) { const ph = (t * .5 + i / 6) % 1, d = (80 + ph * 900) * k;
        vieNubeSK(x - hx * d + (vieHashSK(i, 3) - .5) * 200 * k, (40 + ph * 160) * k, z - hz * d - 5, (90 + ph * 260) * k, .55 * (1 - ph) * f, { ...o, luz }, ref); } });
  }
  return R;
}

/* =====================================================================
   EL CUERPO DE PERFIL (para el lomo, el salto y el hundimiento): u = 0 la cola … 1 el morro; grosor y línea de la boca.
   ===================================================================== */
const VIE_GROSOR_SK = [[0, .05], [.1, .09], [.22, .3], [.36, .62], [.5, .86], [.6, .97], [.72, 1], [.82, .93], [.9, .78], [.96, .55], [1, .22]];
function vieGrosorSK(u) { const P = VIE_GROSOR_SK; if (u <= 0) return P[0][1]; if (u >= 1) return P[P.length - 1][1];
  for (let i = 1; i < P.length; i++) if (u <= P[i][0]) { const k = (u - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return lerp(P[i - 1][1], P[i][1], vieSuaveSK(k)); } return .2; }
/* el perfil entero en un búfer: w × h px, el cuerpo de x 0.08w a 0.995w, línea media en h·0.5; o.sil = silueta; devuelve marcas (en px) */
function vieCuerpoPintaSK(w, h, o = {}) {
  const B = vieBufSK(w, h), P = VIE_PAL_SK, mid = h * .5, T = h * .36, x0 = w * .1, x1 = w * .995, L = x1 - x0, sem = 17;
  const U = x => (x - x0) / L, arriba = u => mid - T * vieGrosorSK(u) * 1.05 - (u > .7 && u < .98 ? T * .12 * Math.sin((u - .7) / .28 * PI) : 0), abajo = u => mid + T * vieGrosorSK(u) * .95;
  const boca = u => mid + T * (.12 + .22 * Math.sin(clamp((u - .66) / .33) * PI * .9));   // la línea de la boca: baja hacia atrás (cara de malas pulgas)
  const marcas = {};
  for (let x = 0; x < w; x++) { const u = U(x); if (u < -.02 || u > 1) continue; const yt = arriba(u), yb = abajo(u);
    /* el contorno con bultos de percebes y callos */
    const bulto = (vieHashSK(Math.floor(x / 3), 4) > .78 ? -1 : 0) - (u > .8 && vieHashSK(Math.floor(x / 2), 6) > .6 ? 1 : 0);
    for (let y = Math.floor(yt + bulto); y <= Math.ceil(yb); y++) { if (y < 0 || y >= h) continue;
      if (o.sil) { B.set(x, y, o.sil); continue; }
      const q = (y - mid) / Math.max(1, T * vieGrosorSK(u)), luz = .55 - q * .34 - (x < w * .5 ? .04 : 0);
      let v = viePielSK(luz, x, y, sem, h / 90), col;
      const enBoca = u > .66 && y > boca(u);
      if (q > .25 && u > .45 && !enBoca) col = vieRampaSK(P.vientre, .35 + (1 - q) * .4 + (Math.sin(y * 1.3) > .7 ? -.2 : 0), x, y);   // los pliegues del vientre
      else if (enBoca) col = vieRampaSK(P.piel, v - .1, x, y);
      else col = vieRampaSK(P.piel, v, x, y);
      if (u > .66 && Math.abs(y - boca(u)) < .8) col = P.piel[0];
      if (u > .66 && Math.abs(y - boca(u) - 1.2) < .6) col = P.piel[1];
      B.set(x, y, col); } }
  /* la cola: las dos palas de la aleta caudal (un poco abiertas, para que se lea la silueta) */
  if (!o.sinCola) for (const [dy, s] of [[-1, 1], [1, .85]]) for (let i = 0; i < w * .14; i++) { const k = i / (w * .14), xx = x0 + w * .02 - i, half = Math.max(.5, (1 - k) * h * .05 + Math.sin(k * PI) * h * .06);
    const yc = mid + dy * (k * h * .28 * s + h * .02); for (let y = Math.floor(yc - half); y <= Math.ceil(yc + half); y++) B.set(xx, y, o.sil || vieRampaSK(P.piel, .45 + (dy < 0 ? .1 : -.05) - k * .1, xx, y)); }
  if (o.sil) { marcas.contorno = true; return { B, marcas }; }
  /* el ojo (pequeño de lejos, con su ceja de malas pulgas), el espiráculo, la aleta pectoral, callos y percebes */
  const ex = Math.round(x0 + L * .74), ey = Math.round(boca(.74) - T * .22);
  for (let y = -2; y <= 2; y++) for (let x = -3; x <= 3; x++) if (x * x / 9 + y * y / 4 <= 1) B.set(ex + x, ey + y, y < 0 ? P.piel[1] : P.blanco[1]);
  B.set(ex, ey, P.ojo[3]); B.set(ex + 1, ey, P.ojo[0]); for (let x = -4; x <= 4; x++) B.set(ex + x, ey - 3 + Math.round(x * .35), P.piel[6]); for (let x = -4; x <= 4; x++) B.set(ex + x, ey - 2 + Math.round(x * .35), P.piel[1]);
  marcas.ojo = [ex, ey]; const sx = Math.round(x0 + L * .8); marcas.sopla = [sx, Math.round(arriba(.8))];
  B.set(sx, Math.round(arriba(.8)) + 1, P.piel[0]); B.set(sx + 2, Math.round(arriba(.8)) + 1, P.piel[0]);
  { const px = x0 + L * .64, py = mid + T * .55; for (let i = 0; i < h * .32; i++) { const k = i / (h * .32), xx = px - i * .55, half = Math.sin(k * PI * .9 + .2) * h * .045;
    for (let y = Math.floor(py + i * .8 - half); y <= py + i * .8 + half; y++) B.set(xx, y, vieRampaSK(P.piel, .4 - k * .15 + (y < py + i * .8 ? .12 : 0), xx, y)); } }
  /* callos en la cabeza (como una ballena franca, en vieja): parches blancos rugosos sobre el morro y la barbilla */
  for (const [u0, u1, lado] of [[.84, .97, -1], [.78, .83, -1], [.88, .98, 1]]) for (let x = Math.floor(x0 + L * u0); x <= x0 + L * u1; x++) { const u = U(x), yb = lado < 0 ? arriba(u) : abajo(u);
    for (let j = 0; j < h * .07; j++) { const y = Math.round(yb - lado * (j + 1)); if (vieFbmSK(x * .3, y * .3 + 5) > .52 && B.on(x, y)) B.set(x, y, vieRampaSK(P.callo, .3 + vieFbmSK(x * .6, y * .6) * .8, x, y)); } }
  const per = []; for (let i = 0; i < 14; i++) { const u = .28 + vieHashSK(i, 31) * .62; per.push(...vieRacimoSK(x0 + L * u, arriba(u) + T * (.15 + vieHashSK(i, 32) * .5), 3 + Math.floor(vieHashSK(i, 33) * 5), h * .05, i * 7 + 40, Math.max(1, Math.round(h / 60)))); }
  viePercebesSK(B, per);
  /* las cicatrices de arpón (rayas claras) */
  for (const [u0, du, dv] of [[.42, .08, .35], [.55, .06, .45], [.7, .05, .3]]) for (let i = 0; i < L * du; i++) { const xx = Math.round(x0 + L * u0 + i), yy = Math.round(arriba(u0) + T * dv + i * .4);
    if (B.on(xx, yy)) { B.set(xx, yy, P.callo[2]); if (B.on(xx, yy + 1)) B.set(xx, yy + 1, P.piel[1]); } }
  marcas.arpon = [Math.round(x0 + L * .46), Math.round(arriba(.46)) + 2];
  return { B, marcas, arriba, abajo, x0, L, mid, T };
}
/* el arpón partido clavado (en el búfer, desde (ax, ay) hacia arriba y atrás) con su cabo que cuelga */
function vieArponSK(B, ax, ay, esc, sil) { const P = VIE_PAL_SK, n = Math.round(10 * esc);
  for (let i = 0; i < n; i++) { const x = Math.round(ax - i * .55), y = Math.round(ay - i); B.set(x, y, sil || vieRampaSK(P.oxido, .3 + (i % 3 === 0 ? .4 : 0), x, y)); if (esc > 1.4) B.set(x + 1, y, sil || P.oxido[0]); }
  const ex = Math.round(ax - n * .55), ey = ay - n; B.set(ex - 1, ey, sil || P.oxido[3]); B.set(ex + 1, ey + 1, sil || P.oxido[2]);   // la punta rota, astillada
  for (let i = 0; i < Math.round(8 * esc); i++) { const x = Math.round(ax - n * .4 + Math.sin(i * .6) * 1.2 + i * .25), y = Math.round(ay - n * .7 + i); B.set(x, y, sil || P.cabo[i % 3 === 0 ? 2 : 1]); } }

/* ---------- lomoSK ---------- */
function vieLomoLienzoSK(res, asoma, aleta) { return vieCacheSK(`lomo${res}|${asoma}|${aleta ? 1 : 0}`, () => {
  /* el lomo es el cuerpo de perfil hundido: se pinta el cuerpo entero y se deja solo lo que asoma por encima de la línea de arena */
  const largo = 3400 / res, w = Math.round(largo / .9), h = Math.round(w * .3), C = vieCuerpoPintaSK(w, h, { sinCola: true }), B = C.B;
  const hAle = Math.round(330 * VIE_ALETA_K_SK / res), top = Math.round(C.mid - C.T * 1.05) - hAle - 2, linea = Math.round(C.mid - C.T * (.28 + (1 - asoma) * .9));
  const out = vieBufSK(w, Math.max(4, linea - top + 3));
  if (aleta) { const ax = C.x0 + C.L * .4, ay = Math.round(C.arriba(.4)) + 2; vieAletaPintaSK(B, Math.round(ax - 380 * VIE_ALETA_K_SK / res * .55), Math.round(ax + 380 * VIE_ALETA_K_SK / res * .45), ay, hAle * .85, 5); }
  vieArponSK(B, C.marcas.arpon[0], C.marcas.arpon[1], Math.max(1, 26 / res));
  for (let y = top; y < linea; y++) for (let x = 0; x < w; x++) if (B.on(x, y)) out.set(x, y - top, B.col(x, y));
  /* el labio de arena donde sale: un cordón irregular, claro arriba */
  for (let x = 0; x < w; x++) { let hay = false; for (let y = linea - 6; y < linea; y++) if (B.on(x, y)) hay = true; if (!hay) continue;
    const alto = 1 + Math.round(vieRuidoSK(x * .15, 3) * 3); for (let j = 0; j <= alto; j++) out.set(x, linea - top - j, vieRampaSK(VIE_PAL_SK.arena, .45 + j / alto * .4, x, j)); }
  const c = out.lienzo(); c.ancla = [Math.round(w / 2), linea - top]; c.marcas = { ...C.marcas, top, linea, w, x0: C.x0, L: C.L, arriba: u => C.arriba(u) - top };
  return c; }); }
function lomoSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, res = o.res ?? 8, asoma = Math.round(clamp(o.asoma ?? 1) * 16) / 16, dir = (o.dir ?? 1) < 0 ? -1 : 1, luz = o.luz, ref = [x, 0];
  const c0 = vieLomoLienzoSK(res, asoma, o.aleta !== false), cm = res * k, Mk = c0.marcas, X = px => x + dir * (px - c0.ancla[0]) * cm, Y = py => (c0.ancla[1] - py) * cm;
  const R = { x, z, alto: (c0.ancla[1]) * cm, cabeza: [X(Mk.x0 + Mk.L * .95), Y(Mk.arriba(.9)), z], sopla: [X(Mk.sopla[0]), Y(Mk.sopla[1] - Mk.top), z], aleta: [X(Mk.x0 + Mk.L * .38), Y(Mk.arriba(.4)) + 280 * k, z] };
  if (asoma <= 0 || (!o.pantalla && z - CAM.z < 12)) return R;
  vieMeteSK(put_, z + (o.dz || 0), () => {
    const c = vieTintaSK(`lomo${res}|${asoma}|${o.aleta !== false}`, c0, luz);
    /* sombra en la arena */
    if (!o.pantalla) vieNubeSK(x, 0, z + 30, c0.width * cm * .42, .25 * asoma, { ...o, tono: 'sombra' }, ref);
    vieBlitSK(c, c0.ancla[0], c0.ancla[1], cm, x, 0, z, { ...o, flip: dir < 0 }, ref);
    /* la arena que le cae a chorros por los costados (más al salir) y el polvo */
    const M = [], salir = o.t0 !== undefined ? clamp(1 - (t - o.t0) / 3) : .3;
    for (let i = 0; i < 46; i++) { const u = .15 + vieHashSK(i, 3) * .8, ph = (t * (.7 + vieHashSK(i, 4) * .6) + vieHashSK(i, 5)) % 1, hy = Y(Mk.arriba(u));
      if (vieHashSK(i, 6) > .35 + salir * .6) continue; const px = X(Mk.x0 + Mk.L * u) + dir * (vieHashSK(i, 7) - .5) * 60 * k;
      for (let j = 0; j < 3; j++) M.push([px, hy * (1 - ph) - j * 14 * k, z - 4, 9 * k, vieArenaColSK(3 + (j === 0 ? 1 : 0), luz), (1 - ph * .6)]); }
    vieMotasSK(M, o, ref);
    if (salir > .02) for (let i = 0; i < 5; i++) vieNubeSK(X(Mk.x0 + Mk.L * (.15 + i * .18)), 60 * k, z - 10, (140 + 50 * (i % 3)) * k, .35 * salir, { ...o, luz }, ref);
    /* resoplidos (¡hmpf!) por el espiráculo */
    for (const tr of [].concat(o.resopla ?? [])) { const a = t - tr; if (a < 0 || a > 1.4) continue; const [sx, sy] = R.sopla;
      for (let i = 0; i < 4; i++) { const q = clamp(a / (1 + i * .1)); vieNubeSK(sx + dir * (q * 120 + i * 30) * k, sy + (q * 260 + i * 40) * k, z - 6, (40 + q * 110) * k, (1 - q) * .7, { ...o, luz }, ref); }
      const M2 = []; for (let i = 0; i < 18; i++) { const q = clamp(a / .9), an = (vieHashSK(i, 8) - .5) * 1.4, v = (300 + 200 * vieHashSK(i, 9)) * k;
        M2.push([sx + dir * Math.sin(an) * v * q * .5, sy + Math.cos(an) * v * q - 500 * k * q * q, z - 7, 10 * k, vieArenaColSK(4, luz), 1 - q]); } vieMotasSK(M2, o, ref); }
  });
  return R;
}

/* =====================================================================
   EL OJO, de cerca: piel vieja y arrugada, la ceja callosa de malas pulgas, párpados gordos, bolsas, patas de gallo, pestañas
   sueltas de abuela y percebes alrededor. abre 0…1, mira, enfado.
   ===================================================================== */
const VIE_OJO_W_SK = 2400, VIE_OJO_H_SK = 1000;   // cm del costado de la cabeza que se ve (el ojo, en el centro: x 62 %, y 50 %)
function vieOjoBaseSK(res) { return vieCacheSK('ojoBase' + res, () => {
  const w = Math.round(VIE_OJO_W_SK / res), h = Math.round(VIE_OJO_H_SK / res), B = vieBufSK(w, h), P = VIE_PAL_SK, cx = Math.round(w * .62), cy = Math.round(h * .5), rx = 260 / res, ry = 160 / res, e = rx / 32;
  /* la silueta: el costado de la cabeza que sale de la arena; por delante (derecha) el morro baja hasta la arena */
  const top = x => { const u = x / w; return h * (.05 + .02 * Math.sin(u * 7) + .92 * Math.pow(vieSuaveSK((u - .74) / .26), 1.4) + .75 * Math.pow(vieSuaveSK((.14 - u) / .14), 1.6)); };
  const boca = x => { const u = x / w; return h * (.83 - .2 * vieSuaveSK((u - .55) / .45) + .05 * Math.sin(u * 5)); };   // la comisura, hacia abajo y atrás: cara de pocos amigos
  for (let x = 0; x < w; x++) { const yt = top(x); for (let y = Math.max(0, Math.floor(yt)); y < h; y++) {
    const dx = (x - cx) / (rx * 2.2), dy = (y - cy) / (ry * 2.6), bulbo = Math.max(0, 1 - Math.hypot(dx, dy));
    let v = .66 - (y - yt) / h * .34 + bulbo * .16 - dy * bulbo * .25 + (y - yt < 2 * e ? .22 : y - yt < 5 * e ? -.06 : 0);
    /* arrugas largas a lo largo de la cabeza (piel de elefante), irregulares */
    const ar = Math.sin(y * .32 / e + vieRuidoSK(x * .02 / e, y * .03) * 5 + x * .01), trozo = vieRuidoSK(x * .025 / e, y * .05 / e + 3) > .5; if (trozo && ar > .93 && bulbo < .3) v -= .16; else if (trozo && ar > .8 && ar <= .93 && bulbo < .3) v += .06;
    v = viePielSK(v, x, y, 23, e * .8);
    let col = vieRampaSK(P.piel, v, x, y);
    const yb = boca(x); if (x / w > .3 && y > yb) col = vieRampaSK(P.vientre, .3 + (1 - (y - yb) / (h - yb + 1)) * .25 + (Math.sin(y * 1.1) > .75 ? -.2 : 0), x, y);
    if (x / w > .3 && Math.abs(y - yb) < 1.2 * e) col = P.piel[0]; else if (x / w > .3 && y > yb && y < yb + 2.4 * e) col = P.piel[2];
    B.set(x, y, col); } }
  /* pliegues alrededor del ojo: tres arcos encima (el párpado viejo) y dos bolsas debajo; patas de gallo hacia atrás */
  for (const [k, dd, up] of [[1.45, 0, 1], [1.8, 1, 1], [2.15, 2, 1], [1.4, 0, -1], [1.75, 1, -1]]) for (let x = Math.floor(cx - rx * (1.05 + dd * .15)); x <= cx + rx * (.95 - dd * .1); x++) {
    const q = (x - cx) / (rx * (1.1 + dd * .12)); if (Math.abs(q) > 1) continue; const y = Math.round(cy - up * ry * k * Math.sqrt(1 - q * q) * (up < 0 ? .7 : 1) + (up > 0 ? q * ry * .35 : 0));
    if (vieHashSK(Math.floor(x / (3 * e)), dd + up * 5) < .18) continue;
    B.set(x, y, P.piel[1]); B.set(x, y - up, P.piel[5 - dd]); }
  for (const [a0, L] of [[-.35, 1], [0, 1.25], [.32, .9]]) for (let i = 0; i < rx * .8 * L; i++) { const x = cx - rx * 1.08 - i, y = cy + a0 * i * .8 + Math.sin(i * .15) * e; B.set(x, y, P.piel[1]); B.set(x, y - 1, P.piel[5]); }
  /* la ceja: un reborde calloso gordo que baja hacia delante (derecha): mal genio */
  for (let x = Math.floor(cx - rx * 1.5); x <= cx + rx * 1.45; x++) { const k = (x - (cx - rx * 1.5)) / (rx * 2.95), yb = cy - ry * 1.65 - Math.sin(k * PI) * ry * .35 + k * ry * .95, grue = ry * (.5 + .3 * Math.sin(k * PI));
    for (let y = Math.floor(yb - grue); y <= yb + grue * .25; y++) { const q = (y - (yb - grue)) / (grue * 1.25), rugo = vieFbmSK(x * .3 / e, y * .3 / e);
      B.set(x, y, rugo > .62 ? vieRampaSK(P.callo, .05 + (1 - q) * .35 + (rugo - .62), x, y) : vieRampaSK(P.piel, .6 + (1 - q) * .3 - (q > .8 ? .2 : 0), x, y)); }
    for (let j = 1; j <= Math.ceil(e); j++) B.set(x, Math.round(yb + grue * .25) + j, P.piel[0]); }
  /* callos (parches rugosos) por la cabeza, sobre todo arriba y en el labio; percebes en racimos; dos cicatrices de arpón */
  const parche = (px, py, rx2, ry2, s) => { for (let y = -ry2; y <= ry2; y++) for (let x = -rx2; x <= rx2; x++) { if ((x / rx2) ** 2 + (y / ry2) ** 2 > 1) continue; const r = vieFbmSK((px + x) * .35 / e + s, (py + y) * .35 / e);
    if (r > .53 && B.on(px + x, py + y)) B.set(px + x, py + y, vieRampaSK(P.callo, .05 + (r - .53) * 2 - y / (ry2 * 3), px + x, py + y)); } };
  for (let i = 0; i < 9; i++) { const u = .05 + vieHashSK(i, 51) * .9, px = Math.round(u * w), py = Math.round(top(px) + (3 + vieHashSK(i, 52) * 8) * e); if (Math.hypot(px - cx, py - cy) < rx * 2) continue; parche(px, py, Math.round(10 * e), Math.round(5 * e), i); }
  for (let i = 0; i < 5; i++) { const u = .62 + i * .08, px = Math.round(u * w); parche(px, Math.round(boca(px) - 3 * e), Math.round(7 * e), Math.round(3 * e), 9 + i); }
  for (const [u0, v0, L, s] of [[.08, .38, .2, .25], [.22, .62, .14, .3]]) for (let i = 0; i < L * w; i++) { const x = Math.round(u0 * w + i), y = Math.round(v0 * h + i * s); if (B.on(x, y)) { B.set(x, y, P.callo[2]); B.set(x, y + 1, P.piel[1]); } }
  const pc = Math.max(2, Math.round(3 * e)); viePercebesSK(B, [...vieRacimoSK(w * .2, h * .7, 16, w * .05, 61, pc), ...vieRacimoSK(cx + rx * 2, cy + ry * 1.9, 10, w * .035, 62, pc), ...vieRacimoSK(w * .4, h * .22, 9, w * .03, 63, pc),
    ...vieRacimoSK(w * .05, h * .2, 8, w * .03, 64, pc), ...vieRacimoSK(cx - rx * 2.2, cy + ry * .6, 6, w * .02, 65, Math.max(2, pc - 1)), ...vieRacimoSK(w * .88, top(w * .88) + 8 * e, 7, w * .025, 66, pc)]);
  /* pelos de abuela: tres cerdas en la ceja y dos en el labio */
  for (const [px, py, ln, an] of [[cx + rx * .8, cy - ry * 1.75, 12, -.7], [cx + rx * .95, cy - ry * 1.55, 9, -.35], [cx - rx * .1, cy - ry * 2.15, 9, -1.4], [w * .7, boca(w * .7) - 1, 8, -2.2], [w * .74, boca(w * .74) - 1, 7, -1.9]])
    for (let i = 0; i < ln * e; i++) B.set(px + Math.cos(an) * i + Math.sin(i * .25) * .6, py + Math.sin(an) * i, P.piel[0]);
  /* la arena: el labio donde sale y la que se le ha quedado encima */
  for (let x = 0; x < w; x++) { const hA = (2 + vieRuidoSK(x * .07, 2) * 5) * e; for (let j = 0; j < hA; j++) if (B.on(x, h - 1 - j) || j < 2) B.set(x, h - 1 - j, vieRampaSK(P.arena, .4 + (j / hA) * .45, x, j));
    const yt = Math.ceil(top(x)); if (vieRuidoSK(x * .12, 5) > .55) for (let j = 0; j < 2 * e; j++) B.set(x, yt + j, vieRampaSK(P.arena, .7 - j * .1, x, yt + j)); }
  return { B, cx, cy, rx, ry, e, w, h }; }); }
/* los párpados: la línea de arriba y la de abajo en x (px). abre 0…1; enfado baja el de arriba hacia delante (derecha), en diagonal */
function vieParpadosSK(Ob, x, abre, enf) { const { cx, cy, rx, ry } = Ob, q = (x - cx) / rx; if (Math.abs(q) > 1) return null;
  const s = Math.sqrt(1 - q * q), cierre = cy + ry * .2, inf = lerp(cierre, cy + ry * s * .8, Math.min(1, abre * 1.3));
  let sup = lerp(cierre, cy - ry * s * 1.02, abre) + enf * abre * ry * .62 * (q + .45) * s;
  return [Math.min(sup, inf - .5), inf]; }
function vieOjoLienzoSK(res, abre, mx, my, enf) { return vieCacheSK(`ojo${res}|${abre}|${mx}|${my}|${enf}`, () => {
  const Ob = vieOjoBaseSK(res), { B: B0, cx, cy, rx, ry, e, w, h } = Ob, P = VIE_PAL_SK, B = vieBufSK(w, h); B.d.set(B0.d);
  /* el globo: blanco amarillento con venitas, iris ámbar con su anillo oscuro y estrías, pupila, el brillo */
  const ix = cx + mx * rx * .4, iy = cy + my * ry * .3, ir = ry * .72;
  for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const L = vieParpadosSK(Ob, x, abre, enf); if (!L) continue; const [sup, inf] = L;
    for (let y = Math.ceil(sup); y <= inf; y++) { const di = Math.hypot(x - ix, (y - iy) * 1.05) / ir, sombra = (y - sup) < 3 * e ? .3 : 0;
      let col;
      if (di < .34) col = P.ojo[0];
      else if (di < 1) col = vieRampaSK(P.ojo, .8 - di * .4 - sombra + (Math.sin(Math.atan2(y - iy, x - ix) * 11) > .55 ? .1 : 0) - (di > .85 ? .45 : 0), x, y);
      else { col = vieRampaSK(P.blanco, .72 - sombra * 1.6 - Math.abs(x - cx) / rx * .35, x, y); if (vieRuidoSK(x * .45 / e, y * .9 / e) > .8) col = [176, 92, 70]; }
      B.set(x, y, col); }
    /* el párpado de arriba: gordo, con su borde oscuro y el pliegue encima; el de abajo, fino y húmedo */
    const s0 = Math.floor(L[0]); for (let j = 0; j < 2.2 * e; j++) B.set(x, s0 - j, j < e ? P.piel[0] : P.piel[3]);
    for (let j = Math.round(2.2 * e); j < 6 * e; j++) { const yy = s0 - j; if (yy < 0) break; B.set(x, yy, vieRampaSK(P.piel, .55 + (j / (6 * e)) * .25, x, yy)); }
    B.set(x, s0 - Math.round(6 * e), P.piel[1]);
    B.set(x, Math.ceil(L[1]) + 1, P.piel[1]); B.set(x, Math.ceil(L[1]), abre > .2 ? P.blanco[3] : P.piel[0]); }
  if (abre > .15) { const bx = Math.round(ix - ir * .45), by = Math.round(iy - ir * .45); for (let y = 0; y < 2 * e; y++) for (let x = 0; x < 2.5 * e; x++) { const L = vieParpadosSK(Ob, bx + x, abre, enf); if (L && by + y > L[0] + 1) B.set(bx + x, by + y, [255, 250, 226]); } }
  /* las pestañas: pocas, gordas y caídas (de abuela) */
  for (let i = 0; i < 7; i++) { const q = -.8 + i * .27, x0 = cx + q * rx, L = vieParpadosSK(Ob, x0, abre, enf); if (!L) continue;
    for (let j = 0; j < 5 * e; j++) B.set(x0 - j * .45 + j * j * .02, L[0] - 1.5 * e + j * (abre > .3 ? .35 : .6), P.piel[0]); }
  const c = B.lienzo(); c.ancla = [cx, cy]; return c; }); }
function ojoSK(put_, t, x, y, z, o = {}) {
  const k = o.k ?? 1, res = o.res ?? 8, abre = Math.round(clamp(o.abre ?? 1) * 24) / 24, enf = Math.round(clamp(o.enfado ?? 1) * 4) / 4, M = o.mira || [0, 0];
  const mx = Math.round(clamp(M[0], -1, 1) * 4) / 4, my = Math.round(clamp(M[1], -1, 1) * 4) / 4, dir = (o.dir ?? 1) < 0 ? -1 : 1, ref = [x, y];
  const Ob0 = vieOjoBaseSK(res), R = { centro: [x, y, z], ancho: 2 * Ob0.rx * res * k, arena: (Ob0.h - Ob0.cy) * res * k };
  if (!o.pantalla && z - CAM.z < 12) return R;
  vieMeteSK(put_, z + (o.dz || 0), () => {
    const c0 = vieOjoLienzoSK(res, abre, mx, my, enf), c = vieTintaSK(`ojo${res}|${abre}|${mx}|${my}|${enf}`, c0, o.luz), cm = res * k;
    vieBlitSK(c, c0.ancla[0], c0.ancla[1], cm, x, y, z, { ...o, flip: dir < 0 }, ref);
    /* la arena que se cae del párpado al abrirse y el polvo */
    if (o.t0 !== undefined) { const a = t - o.t0; if (a > 0 && a < 3.2) { const Ms = [], Ob = Ob0;
      for (let i = 0; i < 60; i++) { const q = -.95 + vieHashSK(i, 1) * 1.9, L = vieParpadosSK(Ob, Ob.cx + q * Ob.rx, abre, enf); if (!L) continue; const t1 = vieHashSK(i, 2) * 1.6, b = a - t1; if (b < 0 || b > 1.3) continue;
        const px = x + dir * q * Ob.rx * cm, py = y + (Ob.cy - L[0] + 6 * Ob.e) * cm - 490 * b * b * k - 20 * b * k;
        Ms.push([px, py, z - 3, (10 + 10 * vieHashSK(i, 3)) * k, vieArenaColSK(2 + Math.floor(vieHashSK(i, 4) * 3), o.luz), clamp(1.3 - b)]); }
      vieMotasSK(Ms, o, ref); for (let i = 0; i < 3; i++) vieNubeSK(x + dir * (i - 1) * 180 * k, y - (150 + a * 100) * k, z - 4, (110 + a * 80) * k, .4 * clamp(1 - a / 3), { ...o }, ref); } }
  });
  return R;
}

/* =====================================================================
   LA BOCA, de frente: el arco de la mandíbula de arriba con sus callos, las barbas colgando como una cortina de peines,
   la lengua y la garganta que se va a oscuras (anillos), el labio de abajo hundido en la arena y la arena que entra.
   ===================================================================== */
const VIE_BOCA_W_SK = 1800, VIE_BOCA_H_SK = 1100;   // cm: la cabeza entera de frente (una cúpula); la boca abierta, ~1 500 de ancho y ~900 de alto
function vieBocaLienzoSK(res, abre) { return vieCacheSK(`boca${res}|${abre}`, () => {
  const w = Math.round(VIE_BOCA_W_SK / res), h = Math.round(VIE_BOCA_H_SK / res), B = vieBufSK(w, h), P = VIE_PAL_SK, cx = w / 2, base = h - 3, e = w / 300;
  const ancho = w * .41, alto = h * (.1 + .72 * abre), dentro = (x, y) => { const q = (x - cx) / ancho; if (Math.abs(q) > 1) return false; return y > base - alto * Math.pow(1 - q * q, .55) && y < base - 1; };
  /* la cabeza: una cúpula ancha y achatada (frente de ballena franca), más oscura en los costados, con el «sombrero» de callos arriba */
  const Ht = Math.min(base - 2, alto + h * .2), techo = q => base - Ht * Math.pow(Math.max(0, 1 - q * q), .32) * (1 + .03 * Math.sin(q * 9));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (x - cx) / (w * .5); if (Math.abs(q) >= 1 || y < techo(q)) continue;
    const prof = (y - techo(q)) / Math.max(1, base - techo(q));
    let v = .66 - Math.abs(q) ** 2.2 * .42 - q * .06 + (prof < .04 ? .16 : 0) - prof * .12; v = viePielSK(v, x, y, 71, e);
    const ar = Math.sin(y * .5 / e + vieRuidoSK(x * .03 / e, 3) * 4 + Math.abs(q) * 9); if (ar > .94 && Math.abs(q) > .5) v -= .25;   // arrugas en los carrillos
    B.set(x, y, vieRampaSK(P.piel, v, x, y)); }
  /* el sombrero calloso: un parche grande y rugoso en lo alto, y callos sueltos en los carrillos */
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (x - cx) / (w * .5); if (!B.on(x, y)) continue; const dt = (y - techo(q)) / (h * .16);
    if (Math.abs(q) < .3 && dt < 1 - Math.abs(q) * 2.2) { const r = vieFbmSK(x * .25 / e, y * .25 / e); if (r > .44) B.set(x, y, vieRampaSK(P.callo, .1 + (r - .44) * 2.4 - dt * .2, x, y)); } }
  /* dentro: la garganta en anillos que se cierran hacia el fondo, oscuridad en el centro */
  const gx = cx, gy = base - alto * .42;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!dentro(x, y)) continue; const d = Math.hypot((x - gx) / ancho, (y - gy) / (alto * .75 + 1)), anillo = Math.sin(Math.pow(d, .6) * 28) > .55;
    B.set(x, y, vieRampaSK(P.garganta, Math.pow(d, 1.6) * .9 + (anillo ? .12 : 0) - .05, x, y)); }
  /* la lengua: un monte rosado abajo */
  for (let x = Math.floor(cx - ancho * .7); x <= cx + ancho * .7; x++) { const q = (x - cx) / (ancho * .7), top = base - 1 - alto * .28 * Math.sqrt(Math.max(0, 1 - q * q)) - 2;
    for (let y = Math.floor(top); y < base - 1; y++) if (dentro(x, y)) B.set(x, y, vieRampaSK(P.lengua, .7 - (y - top) / (alto * .3 + 1) * .5 - Math.abs(q) * .3 + (Math.abs(q) < .05 ? -.25 : 0), x, y)); }
  /* las barbas: placas de queratina que cuelgan del arco de arriba, con flecos; dos filas que se abren en medio, la de delante más clara */
  for (const fila of [1, 0]) for (let x = Math.floor(cx - ancho); x <= cx + ancho; x++) { const q = (x - cx) / ancho; if (Math.abs(q) > .97) continue; const top = base - alto * Math.pow(1 - q * q, .55);
    const largo = alto * (fila ? .52 : .7) * (.55 + .45 * Math.abs(q)) * (Math.abs(q) < .14 ? Math.abs(q) / .14 : 1), placa = (Math.floor((x - cx) / (2.2 * e)) & 1), fleco = vieHashSK(x, fila) * 4 * e;
    for (let y = Math.floor(top); y < top + largo + fleco; y++) { if (!dentro(x, y) && y > top + 1) continue; const k = (y - top) / (largo + fleco);
      const v = (fila ? .78 : .5) - k * .55 + placa * .1 - (y > top + largo ? .2 : 0);
      if (y > top + largo && (x + y) % 2) continue;   // los flecos, ralos
      B.set(x, y, vieRampaSK(P.barba, v, x, y)); } }
  /* el labio de arriba: gordo, con callos; la comisura cae a cada lado (cara de pocos amigos) */
  for (let x = Math.floor(cx - ancho - 3 * e); x <= cx + ancho + 3 * e; x++) { const q = clamp((x - cx) / ancho, -1, 1), top = base - alto * Math.pow(1 - q * q, .55);
    for (let j = 0; j < 5 * e; j++) { const y = Math.round(top - j - 1), r = vieFbmSK(x * .3 / e, y * .3 / e); B.set(x, y, j < e * .8 ? P.piel[0] : r > .55 ? vieRampaSK(P.callo, .3 + (r - .55) * 2, x, y) : vieRampaSK(P.piel, .72 - j / (5 * e) * .3, x, y)); } }
  /* el labio de abajo (la mandíbula) entra en la arena */
  for (let x = Math.floor(cx - ancho - 4 * e); x <= cx + ancho + 4 * e; x++) for (let j = 0; j < 6 * e; j++) { const y = base - j, q = Math.abs(x - cx) / (ancho + 4 * e);
    B.set(x, y, j > 5 * e ? P.piel[1] : vieRampaSK(P.piel, .66 - q * .3 - (j > 3 * e ? .1 : 0), x, y)); }
  /* los ojos, a los costados, pequeños desde aquí y con el ceño fruncido hacia el centro */
  for (const s of [-1, 1]) { const ex = Math.round(cx + s * w * .43), ey = Math.round(base - h * .2), rx = 7 * e, ry = 4 * e;
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { if ((x / rx) ** 2 + (y / ry) ** 2 > 1) continue; const cej = y < -ry * .1 + (x * s) * .45; if (cej) continue;
      B.set(ex + x, ey + y, Math.hypot(x + s * 2 * e, y) < 2.4 * e ? P.ojo[0] : Math.hypot(x + s * 2 * e, y) < 3.4 * e ? P.ojo[2] : P.blanco[1]); }
    for (let x = -rx - 2 * e; x <= rx + 2 * e; x++) for (let j = 0; j < 2.4 * e; j++) B.set(ex + x, Math.round(ey - ry * .1 + (x * s) * .45 - j), j < e ? P.piel[0] : vieRampaSK(P.callo, .3, ex + x, ey)); }
  viePercebesSK(B, [...vieRacimoSK(cx - ancho * 1.05, base - alto - h * .03, 12, w * .05, 81, Math.round(3 * e)), ...vieRacimoSK(cx + ancho * .98, base - alto * .7 - h * .06, 9, w * .04, 82, Math.round(3 * e)),
    ...vieRacimoSK(cx + ancho * .25, base - alto - h * .09, 6, w * .03, 83, Math.round(2 * e)), ...vieRacimoSK(cx - w * .44, base - h * .45, 8, w * .03, 84, Math.round(3 * e))]);
  /* la arena en el labio de abajo: un banco que lo tapa a medias, y un poco por encima de la cabeza */
  for (let x = 0; x < w; x++) { const hA = (3 + vieRuidoSK(x * .08, 1) * 6) * e; for (let j = 0; j < hA; j++) B.set(x, base + 2 - j, vieRampaSK(P.arena, .45 + (j / hA) * .4, x, j));
    const q = (x - cx) / (w * .5); if (Math.abs(q) < .9 && vieRuidoSK(x * .1, 7) > .6) { const yt = Math.ceil(techo(q)); for (let j = 0; j < 1.5 * e; j++) B.set(x, yt + j, vieRampaSK(P.arena, .75, x, yt + j)); } }
  const c = B.lienzo(); c.ancla = [cx, base]; c.garg = [gx, gy]; c.dim = [ancho, alto]; return c; }); }
function bocaSK(put_, t, x, y, z, o = {}) {
  const k = o.k ?? 1, res = o.res ?? 6, abre = Math.round(clamp(o.abre ?? 1) * 20) / 20, ref = [x, y];
  const c0 = vieBocaLienzoSK(res, abre), cm = res * k;
  const R = { centro: [x, y + (c0.ancla[1] - c0.garg[1]) * cm * .6, z], garganta: [x + (c0.garg[0] - c0.ancla[0]) * cm, y + (c0.ancla[1] - c0.garg[1]) * cm, z + 600 * k], ancho: c0.dim[0] * 2 * cm, alto: c0.dim[1] * cm };
  if (!o.pantalla && z - CAM.z < 12) return R;
  vieMeteSK(put_, z + (o.dz || 0), () => {
    const c = vieTintaSK(`boca${res}|${abre}`, c0, o.luz);
    vieBlitSK(c, c0.ancla[0], c0.ancla[1], cm, x, y, z, o, ref);
    /* la arena que entra por el labio de abajo, como una catarata hacia dentro; al tragar, un remolino hacia la garganta */
    const M = [], tr = o.traga !== undefined ? t - o.traga : -1, fuerza = tr >= 0 && tr < 2.8 ? Math.sin(clamp(tr / 2.8) * PI) : 0;
    const gx = R.garganta[0], gy = R.garganta[1];
    for (let i = 0; i < 70 + fuerza * 90; i++) { const sp = .5 + fuerza * 1.6, ph = (t * sp * (.6 + vieHashSK(i, 2) * .5) + vieHashSK(i, 3)) % 1, q = (vieHashSK(i, 1) - .5) * 2;
      const sx = x + q * R.ancho * .45, sy = y + 10 * k, ex = lerp(sx, gx, .7), ey = gy;
      const px = lerp(sx, ex, ph * ph), py = lerp(sy, ey, ph) + Math.sin(ph * PI) * 60 * k * (1 - fuerza);
      M.push([px, py, z - 2, (8 + 8 * vieHashSK(i, 4)) * k * (1 - ph * .6), vieArenaColSK(2 + Math.floor(vieHashSK(i, 5) * 3), o.luz), (1 - ph) * (.5 + fuerza * .5)]); }
    vieMotasSK(M, o, ref);
    if (fuerza > 0) for (let i = 0; i < 4; i++) vieNubeSK(x + (i - 1.5) * R.ancho * .25, y + 40 * k, z - 5, (150 + 80 * fuerza) * k, .45 * fuerza, { ...o }, ref);
  });
  return R;
}
/* lleva algo hacia la garganta de la boca (R de bocaSK), encogiéndose */
function vieTragaSK(t, t0, desde, R, o = {}) { const dur = o.dur ?? 1.2, q = (t - t0) / dur; if (q < 0) return { x: desde[0], y: desde[1], z: desde[2], k: 1, giro: 0 }; if (q > 1 || !R) return null;
  const e = q * q, g = R.garganta; return { x: lerp(desde[0], g[0], e), y: lerp(desde[1], g[1], e) + Math.sin(q * PI) * 80, z: lerp(desde[2], g[2], e), k: 1 - e * .9, giro: q * 4 }; }

/* =====================================================================
   LA COLA: las dos palas, vistas desde atrás, saliendo de la arena; barre de lado a lado ladeándose y levanta una ola.
   ===================================================================== */
function vieColaLienzoSK(res) { return vieCacheSK('cola' + res, () => {
  /* 1 400 × 760 cm: las dos palas en mariposa (las puntas arriba y afuera, la escotadura en medio, el borde de salida mellado) y el pedúnculo que sale de la arena */
  const w = Math.round(1400 / res), h = Math.round(760 / res), B = vieBufSK(w, h), P = VIE_PAL_SK, cx = w / 2, e = w / 230;
  const sup = aq => .36 - .31 * Math.pow(aq, 1.5) + (aq < .05 ? (.05 - aq) * 2.4 : 0) + .012 * Math.sin(aq * 40) * (aq > .2 ? 1 : 0) + (vieHashSK(Math.floor(aq * 30), 2) > .82 ? .018 : 0);
  const inf = aq => .7 - .6 * Math.pow(aq, 2.6);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (x - cx) / (w * .5), aq = Math.abs(q), yy = y / h;
    const pala = aq < .985 && yy > sup(aq) && yy < inf(aq), ped = yy > .5 && aq < .13 + (yy - .5) * .22;
    if (!pala && !ped) continue;
    const grosor = pala ? (yy - sup(aq)) / Math.max(.01, inf(aq) - sup(aq)) : .6;
    let v = .6 + (q < 0 ? .07 : -.07) - grosor * .3 + (pala && grosor < .12 ? .14 : 0) - (ped ? .08 + Math.abs(q) * 1.2 : 0); v = viePielSK(v, x, y, 91, e);
    let col = vieRampaSK(P.piel, v, x, y);
    if (pala && grosor > .88) col = vieRampaSK(P.vientre, .3 + (1 - grosor) * 2, x, y);   // el canto de abajo, claro (la panza de la cola)
    if (pala && Math.abs(yy - sup(aq)) * h < 1) col = P.piel[0];
    B.set(x, y, col); }
  /* las rayas de los tendones, la escotadura marcada y el contorno de abajo */
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) for (let t = 0; t < 1; t += 1 / (w * .5)) { const aq = .1 + t * .8, yy = lerp(sup(aq), inf(aq), .3 + i * .1) + t * .02, x = Math.round(cx + s * aq * w * .5), y = Math.round(yy * h);
    if (B.on(x, y) && vieHashSK(Math.floor(t * 20), i + s * 7) > .35) B.set(x, y, P.piel[2]); }
  for (let y = Math.round(h * .3); y < h * .66; y++) B.set(Math.round(cx), y, P.piel[1]);
  for (let x = 0; x < w; x++) for (let y = h - 1; y > 0; y--) if (B.on(x, y) && !B.on(x, y + 1)) { B.set(x, y, P.piel[1]); break; }
  /* percebes y callos (más en la pala izquierda), una muesca vieja en el borde derecho */
  for (const s of [-1, 1]) viePercebesSK(B, vieRacimoSK(cx + s * w * .2, h * .42, s < 0 ? 12 : 7, w * .05, 95 + s, Math.max(2, Math.round(3 * e))));
  viePercebesSK(B, vieRacimoSK(cx, h * .8, 6, w * .03, 97, Math.max(2, Math.round(3 * e))));
  for (let i = 0; i < 60; i++) { const x = Math.round(cx + (vieHashSK(i, 7) - .5) * w * .8), y = Math.round(h * (.3 + vieHashSK(i, 8) * .18)); if (B.on(x, y) && B.on(x, y - 1)) B.set(x, y, vieRampaSK(P.callo, .4 + vieHashSK(i, 9) * .5, x, y)); }
  { const mx = Math.round(cx + w * .3), my = Math.round(sup(.6) * h); for (let y = -3 * e; y < 5 * e; y++) for (let x = -3 * e; x < 3 * e; x++) if (Math.abs(x) < 3 * e - y * .4) B.set(mx + x, my + y, [0, 0, 0], 0); }
  const c = B.lienzo(); c.ancla = [cx, h - 1]; return c; }); }
function colaSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, res = o.res ?? 6, dur = o.dur ?? 2.4, t0 = o.t0 ?? 0, q = (t - t0) / dur, dir = (o.dir ?? 1) < 0 ? -1 : 1, ancho = (o.ancho ?? 1600) * k, ref = [x, 0];
  const sube = vieSuaveSK(q / .2), baja = vieSuaveSK((q - .8) / .2), bq = clamp((q - .15) / .7), barre = vieSuaveSK(bq);
  const cx = x + dir * (barre - .5) * ancho, asoma = q < 0 || q > 1 ? 0 : sube * (1 - baja), lade = Math.sin(clamp((q - .1) / .8) * PI) * .38 * dir;
  const R = { x: cx, alto: 760 * k * asoma, z, fase: q < 0 ? 'antes' : q < .2 ? 'sale' : q < .8 ? 'barre' : q <= 1 ? 'hunde' : 'fin' };
  if (asoma <= 0.01 || (!o.pantalla && z - CAM.z < 12)) return R;
  vieMeteSK(put_, z + (o.dz || 0), () => {
    const c0 = vieColaLienzoSK(res), ang = Math.round(lade * 48) / 48, g = vieGiraSK('cola' + res, c0, ang), c = vieTintaSK('colaG' + res + ang, g, o.luz), cm = res * k;
    const clipY = vieSueloPxSK(cx, z, o, ref);
    /* el giro es alrededor del centro del lienzo: se coloca el centro donde toca (el ancla de abajo, girada) */
    const D = g.giro.D, hy = (c0.height / 2) * cm * Math.cos(ang), hx = (c0.height / 2) * cm * Math.sin(ang);
    vieBlitSK(c, D / 2, D / 2, cm, cx - hx, hy - (1 - asoma) * 800 * k, z, { ...o, clip: clipY + 1 }, ref);
    /* la ola de arena que levanta al barrer (delante) y el surco */
    const M = [], f = q > .15 && q < .9 ? 1 : .3;
    for (let i = 0; i < 70; i++) { const life = .8, ph = (t / life + vieHashSK(i, 1)) % 1, sd = vieHashSK(i, 2), v = (300 + 500 * vieHashSK(i, 3)) * k;
      M.push([cx + dir * (60 * k + ph * v * .8) + (sd - .5) * 200 * k, ph * v * (1 - ph) * 1.6, z + (sd - .5) * 300 * k, (10 + 14 * vieHashSK(i, 4)) * k, vieArenaColSK(2 + Math.floor(vieHashSK(i, 5) * 3), o.luz), (1 - ph) * f]); }
    vieMotasSK(M, o, ref);
    for (let i = 0; i < 5; i++) vieNubeSK(cx - dir * i * 180 * k, (60 + i * 20) * k, z + 20, (120 + i * 50) * k, .5 * f * (1 - i / 6), { ...o }, ref);
  });
  return R;
}

/* =====================================================================
   EL SALTO: la Vieja entera en el aire, a contraluz (silueta con borde dorado) o con luz; cascada de arena y ola al caer.
   ===================================================================== */
function vieCuerpoLienzoSK(res, sil, borde) { return vieCacheSK(`cuerpo${res}|${sil ? 1 : 0}|${borde || ''}`, () => {
  const w = Math.round(3200 / res / .9), h = Math.round(w * .3), C = vieCuerpoPintaSK(w, h, sil ? { sil: [44, 30, 30] } : {}), B = C.B;
  vieArponSK(B, Math.round(w * .1 + w * .885 * .46), Math.round(h * .5 - h * .36 * .9), Math.max(1, 30 / res), sil ? [44, 30, 30] : null);
  if (sil) { /* el borde de contraluz: arriba dorado y grueso, abajo apenas */
    const bc = borde || [255, 210, 130], O = vieBufSK(w, h); O.d.set(B.d);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!B.on(x, y)) continue;
      const arr = !B.on(x, y - 1) || !B.on(x, y - 2) && vieHashSK(x, 3) > .4, lado = !B.on(x - 1, y) || !B.on(x + 1, y), abj = !B.on(x, y + 1);
      if (arr) O.set(x, y, vieHashSK(x, y) > .25 ? bc : [bc[0] * .8, bc[1] * .7, bc[2] * .6]); else if (lado) O.set(x, y, [bc[0] * .6, bc[1] * .45, bc[2] * .35]); else if (abj) O.set(x, y, [90, 56, 46]);
      else if (y < h * .5 && vieHashSK(x * 3, y) > .985) O.set(x, y, [70, 48, 42]); }
    const c = O.lienzo(); c.dim = [w, h]; return c; }
  const c = B.lienzo(); c.dim = [w, h]; return c; }); }
function saltoSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, res = o.res ?? 12, dur = o.dur ?? 5.4, t0 = o.t0 ?? 0, q = (t - t0) / dur, dir = (o.dir ?? 1) < 0 ? -1 : 1, alto = (o.alto ?? 2400) * k, largo = (o.largo ?? 3000) * k, ref = [x, 0];
  const sil = o.sil !== false, cm = res * k;
  /* la trayectoria: el centro del cuerpo sale de bajo la arena, sube a alto y vuelve a entrar; el morro manda */
  const pos = p => [x + dir * (p - .5) * largo, alto * 4 * p * (1 - p) * 1.25 - alto * .25];
  const [cx, cy] = pos(clamp(q, 0, 1)), dp = .01, [ax, ay] = pos(clamp(q, 0, 1) - dp), [bx, by] = pos(clamp(q, 0, 1) + dp);
  let ang = Math.atan2(by - ay, (bx - ax) * dir) * 1.15; ang = Math.round(ang * 40) / 40;
  const R = { x: cx, alto: cy, z, ang, caja: null, fase: q < 0 ? 'antes' : q <= 1 ? 'vuela' : q < 1 + 3 / dur ? 'ola' : 'fin', cae: [x + dir * largo * .5, z] };
  if (q < -.15 || (!o.pantalla && z - CAM.z < 12)) return R;
  vieMeteSK(put_, z + (o.dz || 0), () => {
    const luz = o.luz, M = [];
    /* antes de salir: la arena tiembla y se abomba */
    if (q < 0) { const a = 1 + q / .15, [sx] = pos(0); for (let i = 0; i < 4; i++) vieNubeSK(sx + (i - 1.5) * 200 * k, 30 * k, z, 140 * k * a, .5 * a, { ...o, luz }, ref); return; }
    /* el cuerpo (con la parte que aún está bajo la arena recortada) */
    if (q <= 1) { const c0 = vieCuerpoLienzoSK(res, sil, o.borde), g = vieGiraSK(`cuerpo${res}${sil ? 's' : 'l'}${o.borde || ''}`, c0, -ang) /* el espejo (dir < 0) ya invierte el giro: girar siempre con el morro arriba al subir */, c = sil ? g : vieTintaSK(`cuerpoG${res}${ang}`, g, luz), D = g.giro.D;
      const clipY = vieSueloPxSK(cx, z, o, ref);
      R.caja = vieBlitSK(c, D / 2, D / 2, cm, cx, cy, z, { ...o, flip: dir < 0, clip: clipY + 1 }, ref);
      /* la sombra en la arena */
      if (!o.pantalla) vieNubeSK(cx, 0, z + 50, c0.dim[0] * cm * .45 * clamp(1 - cy / (alto * 3)), .3, { ...o, tono: 'sombra' }, ref);
      /* la cascada de arena: chorros que se le caen del lomo y de las aletas */
      const Lc = c0.dim[0] * cm * .9, ca = Math.cos(ang), sa = Math.sin(ang);
      for (let i = 0; i < 160; i++) { const te = t0 + (i / 160) * dur * .9, a = t - te; if (a < 0 || a > 2.4) continue; const pe = (te - t0) / dur; if (pe > 1) continue;
        const [ex, ey] = pos(pe), u = (vieHashSK(i, 1) - .5) * .85, ox = u * Lc * Math.cos(ang) * dir, oy = u * Lc * Math.sin(ang) + Lc * .1 * (1 - Math.abs(u) * 2);
        const [vx, vy] = [(pos(pe + .01)[0] - pos(pe - .01)[0]) / (.02 * dur), (pos(pe + .01)[1] - pos(pe - .01)[1]) / (.02 * dur)];
        const px = ex + ox + vx * a * .3, py = ey + oy + vy * a * .3 - 490 * a * a; if (py < 0) continue;
        for (let j = 0; j < 3; j++) M.push([px, py + j * 22 * k, z - 3, (12 + 10 * vieHashSK(i, 2)) * k, sil ? (j ? [196, 132, 70] : [255, 214, 150]) : vieArenaColSK(3 + (j ? 0 : 1), luz), clamp(1 - a / 2.4) * (.9 - j * .2)]); }
    }
    /* la explosión al salir (los primeros 1,2 s) y la ola al caer */
    const sal = (t - t0); if (sal >= 0 && sal < 1.6) { const [sx] = pos(0), a = sal / 1.6;
      for (let i = 0; i < 90; i++) { const an = -PI / 2 + (vieHashSK(i, 3) - .5) * 1.6, v = (700 + 900 * vieHashSK(i, 4)) * k, tt = sal * (.8 + vieHashSK(i, 5) * .4);
        const py = Math.sin(-an) * v * tt - 490 * tt * tt; if (py < 0) continue; M.push([sx + Math.cos(an) * v * tt * .6 + dir * 300 * k, py, z - 4, (14 + 14 * vieHashSK(i, 6)) * k, vieArenaColSK(2 + Math.floor(vieHashSK(i, 7) * 4), luz), 1 - a]); }
      for (let i = 0; i < 6; i++) vieNubeSK(sx + (i - 2.5) * 260 * k, (80 + a * 300) * k, z - 6, (200 + a * 300) * k, .7 * (1 - a), { ...o, luz }, ref); }
    const cae = t - (t0 + dur); if (o.ola !== false && cae >= -.1 && cae < 3) { const a = clamp(cae / 3), [lx] = pos(1);
      /* el anillo de la ola que se abre (arena levantada en un círculo en el suelo) y la columna del golpe */
      const r = (200 + a * 2600) * k, n = 120;
      for (let i = 0; i < n; i++) { const an = i / n * TAU, rr = r * (1 + (vieHashSK(i, 8) - .5) * .12), h = (260 * (1 - a) + 40) * k * (.6 + vieHashSK(i, 9) * .8);
        for (let j = 0; j < 3; j++) M.push([lx + Math.cos(an) * rr, h * (1 - j / 3), z + Math.sin(an) * rr * .9, 26 * k, vieArenaColSK(j === 0 ? 4 : 2, luz), (1 - a) * .9]); }
      for (let i = 0; i < 80; i++) { const an = -PI / 2 + (vieHashSK(i, 10) - .5) * 1.2, v = (900 + 900 * vieHashSK(i, 11)) * k, tt = Math.max(0, cae) * (.9 + vieHashSK(i, 12) * .3);
        const py = Math.sin(-an) * v * tt - 490 * tt * tt; if (py < 0) continue; M.push([lx + Math.cos(an) * v * tt * .7, py, z - 4, (18 + 16 * vieHashSK(i, 13)) * k, vieArenaColSK(2 + Math.floor(vieHashSK(i, 14) * 4), luz), 1 - a]); }
      for (let i = 0; i < 8; i++) vieNubeSK(lx + (i - 3.5) * 400 * k * (.4 + a), (100 + a * 500) * k, z - 8, (300 + a * 700) * k, .7 * (1 - a), { ...o, luz }, ref); }
    vieMotasSK(M, o, ref);
  });
  return R;
}

/* =====================================================================
   SE HUNDE OFENDIDA y EL ESTORNUDO
   ===================================================================== */
function hundeSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, dur = o.dur ?? 4.6, t0 = o.t0 ?? 0, q = (t - t0) / dur, dir = (o.dir ?? 1) < 0 ? -1 : 1, lejos = (o.lejos ?? 1400) * k;
  const av = vieSuaveSK(clamp((q - .25) / .75)), lx = x + dir * av * lejos, cuerpo = q < 0 ? 1 : 1 - vieSuaveSK((q - .3) / .45), ale = q < 0 ? 1 : 1 - vieSuaveSK((q - .7) / .3);
  const R = { x: lx, z, fase: q < 0 ? 'antes' : q < .3 ? 'resopla' : q < .75 ? 'se va' : q <= 1 ? 'aleta' : 'fin' };
  if (q > 1) return R;
  const L = lomoSK(put_, t, lx, z, { ...o, asoma: Math.max(0, .85 * cuerpo), aleta: false, resopla: [t0 + .2, t0 + 1.1], t0: undefined });
  /* la aleta: tiesa, muy digna, la última en irse (levantada un poco, el morro en alto) */
  if (ale > .02) aletaSK(put_, t, L.aleta[0] + dir * 275 * k, z - 4, { ...o, asoma: ale * (q < .7 ? 1 : 1.04), rumbo: dir > 0 ? 0 : PI, vel: q > .25 ? .6 : 0, surco: q > .3, estela: 900, polvo: q > .3 });
  return R;
}
/* la columna del géiser, pintada: 64 × 200 px (ancho y alto se estiran al chorro), 8 fases que suben; centro claro, bordes deshilachados */
function vieChorroLienzoSK(fase) { return vieCacheSK('chorro' + fase, () => {
  const w = 64, h = 200, B = vieBufSK(w, h), P = VIE_PAL_SK, cx = w / 2, sc = fase / 8 * h;
  for (let y = 0; y < h; y++) { const u = 1 - y / h, yy = y + sc;
    const hw = (.42 + .3 * u + (u < .08 ? (.08 - u) * 4 : 0)) * w * .5 * (1 + (vieRuidoSK(yy * .09, 3) - .5) * .5);
    for (let x = 0; x < w; x++) { const dx = (x - cx) / hw, adx = Math.abs(dx), borde = 1 + (vieRuidoSK(yy * .25, x * .3 + 9) - .5) * .5; if (adx > borde) continue;
      if (adx > borde - .25 && vieDitSK(x, y) > (borde - adx) * 4) continue;
      if (u > .9 && vieDitSK(x, y) < (u - .9) * 9) continue;
      const veta = Math.sin(dx * 7 + vieRuidoSK(yy * .05, x * .2) * 5) > .6;
      B.set(x, y, vieRampaSK(P.arena, .9 - adx * .55 - (dx > 0 ? .12 : 0) + (veta ? .1 : -.02) - (u < .1 ? .15 : 0), x, y)); } }
  return B.lienzo(); }); }
function estornudoSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, t0 = o.t0 ?? 0, a = t - t0, alto = (o.alto ?? 3200) * k, dur = o.dur ?? 3, anchoC = (o.ancho ?? 380) * k, luz = o.luz, ref = [x, 0];
  const sube = vieSuaveSK((a - .35) / .45), cae = vieSuaveSK((a - .35 - dur) / 1.4), h = alto * sube * (1 - cae * .9);
  const R = { cima: [x, h, z], alto: h, base: [x, 0, z], fase: a < 0 ? 'antes' : a < .35 ? 'abomba' : a < .8 ? 'revienta' : a < .35 + dur ? 'columna' : a < 1.75 + dur ? 'cae' : 'fin' };
  if (a < -.2 || a > dur + 3.2 || (!o.pantalla && z - CAM.z < 12)) return R;
  /* el morro de la Vieja que asoma al pie (el lomo pequeño, de lado) */
  if (o.cabeza !== false && a > 0 && a < dur + 2.4) lomoSK(put_, t, x - 900 * k, z + 60, { ...o, asoma: .45 * vieSuaveSK(a / .4) * (1 - vieSuaveSK((a - dur - 1) / 1.4)), aleta: false, dz: 5, t0: t0 });
  vieMeteSK(put_, z + (o.dz || 0) - 2, () => {
    const M = [];
    /* abomba: la arena se levanta en un montículo que tiembla */
    if (a < .5) { const b = clamp(a / .35); for (let i = 0; i < 5; i++) vieNubeSK(x + (i - 2) * 90 * k, 20 * k, z, (90 + 40 * b) * k, .6 * b, { ...o, luz }, ref); }
    /* la columna: motas en franjas que suben muy deprisa, con el borde que se deshilacha; el centro más claro */
    if (h > 10) { const n = 160, fz = Math.floor(((a * 2.2) % 1) * 8), cc = vieChorroLienzoSK(fz), ct = vieTintaSK('chorro' + fz, cc, luz), s = vieEscSK(z, o), [bx, by] = viePxSK(x, -30 * k, z, o, ref), [, ty] = viePxSK(x, h * 1.04, z, o, ref), wpx = anchoC * 4 * s * (1 + cae * .6);
      if (by - ty > 2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (o.a ?? 1) * (1 - cae * .85); ctx.drawImage(ct, bx - wpx / 2, ty, wpx, by - ty); ctx.restore(); T0(); }
      for (let i = 0; i < n; i++) { const v = (i / n), ph = ((a * 2.2 + vieHashSK(i, 1)) % 1), yy = (ph * 1.05) * h, sd = (vieHashSK(i, 2) - .5) * 2, ens = 1 + (yy / Math.max(1, alto)) * 1.4;
        const px = x + sd * anchoC * ens * (.6 + .4 * Math.sin(yy * .004 + a * 6 + i)), pz = z + (vieHashSK(i, 3) - .5) * anchoC * .8;
        M.push([px, yy, pz, (18 + 20 * vieHashSK(i, 4)) * k * (.7 + yy / Math.max(1, alto)), vieArenaColSK(Math.abs(sd) < .45 ? 4 + (v > .7 ? 1 : 0) : 2 + Math.floor(vieHashSK(i, 5) * 2), luz), cae > 0 ? 1 - cae * .6 : 1]); }
      /* la corona: un paraguas de arena que se abre arriba y se cae */
      for (let i = 0; i < 140; i++) { const ph = ((a * .9 + vieHashSK(i, 6)) % 1), an = vieHashSK(i, 7) * TAU, vr = (300 + 500 * vieHashSK(i, 8)) * k, tt = ph * 1.6;
        M.push([x + Math.cos(an) * vr * tt, h + 200 * k * tt - 490 * tt * tt * .9, z + Math.sin(an) * vr * tt * .6, (16 + 14 * vieHashSK(i, 9)) * k, vieArenaColSK(3 + Math.floor(vieHashSK(i, 10) * 2), luz), (1 - ph) * (1 - cae * .5)]); }
      for (let i = 0; i < 7; i++) vieNubeSK(x + (vieHashSK(i, 11) - .5) * anchoC * 3, h * (.15 + i * .13), z - 4, (anchoC * 1.2 + i * 40 * k), .35, { ...o, luz }, ref);
      vieNubeSK(x, h, z - 6, anchoC * 2.6, .6, { ...o, luz }, ref); }
    /* se desploma: una cortina que cae y una nube a ras de suelo */
    if (cae > 0) { for (let i = 0; i < 120; i++) { const ph = ((a * 1.4 + vieHashSK(i, 12)) % 1), r = anchoC * (1.5 + 3 * vieHashSK(i, 13)), an = vieHashSK(i, 14) * TAU;
        M.push([x + Math.cos(an) * r, h * (1 - ph) * (1 - cae), z + Math.sin(an) * r * .5, 16 * k, vieArenaColSK(3, luz), (1 - ph) * (1 - cae * .7)]); }
      for (let i = 0; i < 6; i++) vieNubeSK(x + (i - 2.5) * 260 * k * (1 + cae), 80 * k, z - 3, (200 + cae * 400) * k, .6 * (1 - vieSuaveSK((a - dur - 1.2) / 1.8)), { ...o, luz }, ref); }
    vieMotasSK(M, o, ref);
  });
  return R;
}
/* la trayectoria de lo que escupe: sube dentro del chorro, sale por la cima en arco y cae donde se le diga */
function vieTiroSK(t, tiro = {}) {
  const t0 = tiro.t0 ?? 0, a = t - t0; if (a < 0) return null;
  const [bx, bz] = tiro.base || [0, 0], alto = tiro.alto ?? 3200, sube = tiro.sube ?? .5, [hx, hz] = tiro.hasta || [bx + 600, bz], vuelo = tiro.vuelo ?? 1.6, vueltas = tiro.vueltas ?? 2;
  if (a < sube) { const q = a / sube; return { x: bx + Math.sin(q * 9) * 20, y: alto * q * q * (3 - 2 * q), z: bz, giro: q * TAU * .5, fase: 'sube', k: 0 }; }
  const b = a - sube; if (b < vuelo) { const q = b / vuelo, vy0 = (0 - alto + 490 * vuelo * vuelo) / vuelo;
    return { x: lerp(bx, hx, q), y: alto + vy0 * b - 490 * b * b, z: lerp(bz, hz, q), giro: PI + q * TAU * vueltas, fase: 'vuela', k: q }; }
  const c = b - vuelo, bote = tiro.rebota === false ? 0 : Math.max(0, Math.sin(clamp(c / .45) * PI)) * 60 * (1 - clamp(c / .45));
  return { x: hx, y: bote, z: hz, giro: PI + TAU * vueltas, fase: 'suelo', k: 1 };
}

/* =====================================================================
   LA UTILERÍA DE SKI: su espada de siempre (girando, en vuelo hecho o clavada) y la empuñadura sin hoja.
   Mismo píxel que SKI (SKI.cell) y su paleta; se pinta con skiEspada / skiGanga de ski.js.
   ===================================================================== */
if (typeof ELENCO !== 'undefined') {
  /* en el aire: el centro de la espada en el centro del cuadro (suelo = la fila del centro) */
  ELENCO.vieEspadaSK = { nombre: 'La espada vieja de SKI', rol: 'girando en el aire', pal: SKI.pal, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 30, sombraW: 4,
    frame(o = {}) { const g = skiBlank(), a = o.ang || 0, ux = -Math.sin(a), uy = Math.cos(a), est = o.tipo === 'ganga' ? { espada: 'ganga', doblez: o.doblez || 0, lazo: o.lazo || 0, viento: o.viento ?? -1 } : null;
      skiEspada(g, [Math.round(22 - ux * 9), Math.round(30 - uy * 9)], [Math.round(22 + ux * 21), Math.round(30 + uy * 21)], est); return skiOutline(g); } };
  /* clavada: la punta en la arena (suelo = la fila 60) */
  ELENCO.vieEspadaClavSK = { nombre: 'La espada vieja, clavada', rol: 'clavada en la arena', pal: SKI.pal, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 60, sombraW: 4,
    frame(o = {}) { const g = skiBlank(), a = o.ang || 0, est = o.tipo === 'ganga' ? { espada: 'ganga', doblez: o.doblez || 0, lazo: o.lazo || 0, viento: o.viento ?? -1 } : null;
      skiEspada(g, [Math.round(22 + 27 * Math.sin(a)), Math.round(60 - 27 * Math.cos(a))], [22, 63], est); return skiOutline(g); } };
  /* la empuñadura sin hoja: guarda torcida de latón, puño de cuero, pomo, y un muñón de hoja carcomido (verdín y óxido) */
  ELENCO.vieEmpunaSK = { nombre: 'La empuñadura de la espada vieja', rol: 'sin hoja, clavada como una cruz', pal: SKI.pal, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 60, sombraW: 5,
    frame(o = {}) { const g = skiBlank(), a = o.ang || 0, ux = Math.sin(a), uy = -Math.cos(a), px = -uy, py = ux, P = (d, s, c) => skiSet(g, Math.round(22 + ux * d + px * s), Math.round(60 + uy * d + py * s), c);
      /* el muñón (d 0 → 4): estrecho, mordido, con agujeros */
      for (let d = 0; d <= 4; d += .5) for (let s = -1; s <= 1; s += .5) { if (d > 2.5 && s > 0 && d > 3.5 - s) continue; const h = skiHash(d * 2, s * 2 + 3); P(d, s, h < .3 ? 'C' : h < .5 ? '%' : s < 0 ? 'T' : 't'); }
      for (let s = -4; s <= 4; s += .5) P(5 + (s > 2.5 ? (s - 2.5) * .5 : 0), s, Math.abs(s) > 3.5 ? 'y' : 'Y');
      for (let s = -4; s <= 4; s += .5) P(6, s, Math.abs(s) > 3 ? 'y' : skiHash(s * 2, 9) < .3 ? 'y' : 'Y');
      for (let d = 7; d <= 11; d += .5) { P(d, -.5, Math.round(d) % 2 ? 'l' : 'L'); P(d, .5, 'l'); }
      P(12, 0, 'Y'); P(12, -1, 'Y'); P(12, 1, 'y'); P(13, 0, 'y'); P(12.5, -.5, 'W');
      return skiOutline(g); } };
}
/* la espada de siempre girando en el aire (o en su vuelo hecho, o clavada) */
function espadaViejaSK(put_, t, x, y, z, o = {}) {
  const tipo = o.tipo === 'ganga' ? 'ganga' : 'normal', k = o.k ?? 1, ex = tipo === 'ganga' ? { doblez: Math.round((o.doblez || 0) * 10) / 10, lazo: Math.floor(Math.max(0, t) * 7) % 6 / 6 } : {};
  let X = x, Y = y, Z = z, ang = o.ang, clavada = !!o.clavada;
  if (o.desde && o.hasta) { const dur = o.dur ?? 1.5, q = (t - (o.t0 ?? 0)) / dur, [dx, dy, dz] = o.desde, [hx, hz] = o.hasta, fin = o.angFin ?? .25;
    if (q >= 1) { X = hx; Y = 0; Z = hz; ang = fin; clavada = true; }
    else { const qq = Math.max(0, q), h0 = dy, hm = Math.max(dy, 0) + (o.altura ?? 260), c2 = 2 * (h0 - 2 * hm), c1 = 4 * hm - 3 * h0;   /* parábola: h0 → cima a la mitad → 0 */
      X = lerp(dx, hx, qq); Z = lerp(dz, hz, qq); Y = Math.max(h0 + c1 * qq + c2 * qq * qq, 30 * k); ang = fin + (1 - qq) * TAU * (o.vueltas ?? 3); } }
  else if (ang === undefined) ang = (t - (o.t0 ?? 0)) * TAU * (o.vel ?? 1.5);
  const angQ = Math.round(((ang % TAU) + TAU) % TAU / (TAU / 32)) % 32 * (TAU / 32), R = { x: X, y: Y, z: Z, ang };
  if (clavada) { repPintaSK(put_, 'vieEspadaClavSK', { ang: Math.round(clamp(ang, -1.2, 1.2) * 20) / 20, tipo, ...ex }, X, Z, { ...o, pos: false, sombra: o.sombra ?? true, hunde: o.hunde ?? 4 }, 20); return R; }
  if (o.estela) for (const [d, a] of [[-.26, .22], [-.13, .4]]) { const aq = Math.round(((((ang + d * 1.6) % TAU) + TAU) % TAU) / (TAU / 32)) % 32 * (TAU / 32); repPintaSK(put_, 'vieEspadaSK', { ang: aq, tipo, ...ex }, X, Z, { ...o, y: Y, a: a, pos: false, sombra: false, zs: Z + .1 }, 30); }
  repPintaSK(put_, 'vieEspadaSK', { ang: angQ, tipo, ...ex }, X, Z, { ...o, y: Y, pos: false, sombra: o.sombra ?? Y < 200 }, 30);
  return R;
}
/* la empuñadura sin hoja, clavada como una cruz (o tumbada con o.ang = π/2) */
function empunaduraSK(put_, t, x, z, o = {}) {
  const ang = Math.round(clamp(o.ang || 0, -1.6, 1.6) * 20) / 20; repPintaSK(put_, 'vieEmpunaSK', { ang }, x, z, { ...o, pos: false, sombra: o.sombra ?? true, hunde: o.hunde ?? 0 }, 12);
  return { x, z, alto: 13 * SKI.cell * (o.k ?? 1) }; }
