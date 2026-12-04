/* =====================================================================
   SKI · CAPÍTULO 3 «LA ESPADA BARATA» · ESCENAS 1–5: EL MERCADO (agente D1)
   sceneDunasSK (SKDUN)     El túnel (casa con el iris de la cabecera); el cielo blanco de calor; SKI se clava de cabeza en la cresta y baja la
     ladera rodando como una croqueta; la espada sale volando, tres vueltas, y se clava; Brusca aterriza de pie; Pliego cae de canto, rebota y
     se abre. LA ALETA: asoma lejos, viene derecha a la espada y la arena se la traga (GLUP). La vaina vacía; «Lástima.»; Pliego escupe arena;
     se levantan y, en el horizonte, las costillas de Varadero.
   sceneVaraderoSK (SKVAR)  Las costillas desde la duna; el cartel; el mercado bajo los arcos de hueso (lagartos con turbante, el camaleón que
     cambia de color al regatear, las gotas); el puesto-olla de Tenazas: Partecielos, el Lamento de las Viudas, la sin nombre; «¿Y la más
     barata?»: rebusca medio metido en la olla y del fondo de la concha sale Ganga. Los bolsillos vacíos; «Siempre.»
   scenePatronaSK (SKPAT)   La calavera (las cuencas con luz); el tablón de DESAPARECIDOS; la Patrona y su ábaco; la lengua de Pliego hasta el
     suelo; las cláusulas; la firma, el sello y las tres gotas del adelanto, ni una más.
   sceneGangaSK (SKGAN)     Paga las tres gotas; el nombre (Grímr y sus espadas de reyes); «Ganga.»; la alza al sol y la hoja se dobla sola;
     el papelito de garantía, que se come Brusca. «Tenía.»
   sceneEntrenaSK (SKENT)   La caravana por la cresta al sol bajo; Ganga al hombro y Aguijón al lado; la noche y las tres lecciones; EL MONTAJE
     (cactus que devuelve las púas, uno, dos, Pliego de rival, Brusca, el arrastre, el asentimiento) y el combo limpio que corta la rama.
   Lo de otros va con guarda y con respaldo sencillo (así se prueba solo): K1 (../../src/12_reparto3.js: Tenazas, la Patrona, escarabajos,
   Aguijón, extras, utilería) · K2 (../../src/ski.js: o.espada 'ganga' | 'ninguna', o.doblez, anims nuevas; ../../src/13_vieja.js: aletaSK) ·
   E1 (../../src/22_dunas.js: dunasSK, campamentoSK) · E2 (../../src/23_varadero.js: varaderoSK, calaveraSK) · C (SON_SK).
   Ayudas: mer…SK. Todo es función de t; sin ctx.filter. Los instantes para el sonido: merTiemposSK() (al final del archivo).
   ===================================================================== */

/* LOS SITIOS (cm; y hacia abajo, suelo 0). Los de respaldo; en la carga (merSitiosSK) se leen los de E1/E2 si existen.
   DUNA: la duna del aterrizaje (perfil en el plano z = Z: cresta en XC a HC de alto, pie en XF); la espada se clava en ESPADA; SKI acaba en PIE;
     Brusca en BRUSCA, Pliego en PLIEGO; la aleta viene de ALETA0, llega a la espada y se va a ALETA1; el horizonte (las costillas) hacia +z.
   VAR: la calle del mercado va hacia +z (x 0); arcos de costilla cada 700 desde z 1200; el cartel en CARTEL; el puesto de Tenazas en PUESTO
     (la olla en OLLA, el mostrador delante); SKI se planta en SKI.
   CAL: la oficina (dentro del cráneo): mostrador en MOSTRADOR, la Patrona detrás (PATRONA); el tablón en TABLON; SKI y Pliego delante.
   CAMP: el campamento: hoguera en FUEGO, el cactus de las lecciones en CACTUS (la rama a RAMA_Y de alto), Aguijón en AGUIJON. */
const MER_SK = {
  DUNA: { Z: 1600, XC: -520, HC: 430, XF: 360, ESPADA: [820, 1480], PIE: [380, 1600], BRUSCA: [560, 1640], PLIEGO: [170, 1560], ALETA0: [5200, 6200], ALETA1: [-4600, 5600] },
  VAR: { Z0: 1200, PASO: 700, N: 7, ANCHO: 1500, ALTO: 1500, CARTEL: [0, 900], PUESTO: [260, 3600], OLLA: [330, 3640], SKI: [-60, 3420] },
  CAL: { MOSTRADOR: [120, 900], PATRONA: [140, 1010], TABLON: [-560, 1100], SKI: [-120, 760], PLIEGO: [-10, 720] },
  CAMP: { FUEGO: [0, 1400], CACTUS: [-560, 1250], RAMA_Y: 120, AGUIJON: [-380, 1330], SKI: [300, 1360] },
};
function merSitiosSK() {
  try { if (typeof DUNAS_SK !== 'undefined' && DUNAS_SK && DUNAS_SK.LADERA) { const L = DUNAS_SK.LADERA, D = MER_SK.DUNA;
    if (L.cresta) { D.XC = L.cresta[0]; D.HC = L.cresta[1]; if (L.cresta[2] != null) D.Z = L.cresta[2]; } if (L.pie) D.XF = L.pie[0]; } } catch (e) { }
}
const merTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const merEnSK = (t, a, b) => t >= a && t < b;
/* un instante de SON_SK[esc][k] (C; se lee al dibujar) o el de reserva */
const merSonSK = (esc, k, def) => { let Z = null; try { Z = typeof SON_SK !== 'undefined' ? SON_SK : null; } catch (e) { Z = null; }
  const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function merPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = argumentos de cEnc, una función (t, P) que los da o una cámara; con un empuje lento hasta el corte */
function merCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
const merMezclaSK = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: a.zoom * Math.pow(b.zoom / a.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* un recorrido K = [[t, x, z], …] → { x, z, mueve, dir } */
function merRutaSK(t, K, lin) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const f = (t - a[0]) / Math.max(.01, b[0] - a[0]), u = lin ? f : sm(f), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) || (d > 1 ? 1 : 0) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], mueve: false, dir: 0 }; }
/* la y en pantalla (px) de un punto del mundo, para POS */
const merYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];
/* EL PARÓN (hit-stop): la acción se queda quieta d segundos en cada golpe */
function merParonSK(t, L) { let off = 0; for (const [a, d] of L) { if (t >= a && t < a + d) return a - off; if (t >= a + d) off += d; } return t - off; }
/* la línea de DLG que se está diciendo (con su cola) y si se está escribiendo (boca) */
function merLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function merHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function merExprSK(t, def) { const d = merLineaSK('ski', t, .3); return d && d.face && d.face.expr ? d.face.expr : def; }
function merGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, merTSK(t, d.t - .1, d.t + .1) * (1 - merTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
/* el temblor (px, función de t): golpes = [[t0, fuerza, dur], …] */
function merTiemblaSK(t, L) { let k = 0; for (const [a, f, d = .35] of L) { const u = t - a; if (u >= 0 && u < d) k = Math.max(k, f * (1 - u / d)); }
  if (k > 0) { SHX = Math.sin(t * 91) * 7 * k * H / 720; SHY = Math.cos(t * 73) * 6 * k * H / 720; } return k; }

/* =====================================================================
   SKI EN EL MUNDO: con la máscara (sin casco) y sus parches de éter (pecho, antebrazo y hombro izquierdo). o: anim, t0, i, vista, dir, expr,
   k, y, rot, a, luz, espada ('normal' | 'ganga' | 'ninguna'), doblez (0…1), lento, una. Las anims nuevas de K2 (rodarDuna, enderezar, alzar,
   alHombro, arrastrado, colgar) se usan si existen; si no, una de las de siempre. Con Grímr hablando, sus ojos se encienden.
   ===================================================================== */
const MER_ANIM_FB_SK = { rodarDuna: ['caida', 1], enderezar: ['reposo', 0], alzar: ['guardia', 0], alHombro: ['andar', null], arrastrado: ['arrastrarse', null], colgar: ['reposo', 0] };
const merAnimSK = a => !!(SKI.ANIM.tres4[a]);
function merSkiSK(put_, t, x, z, o = {}) {
  const q = { parches: ['pecho', 'brazo', 'hombro'], casco: false, espada: 'normal', ...o }; if (o.expr === undefined) q.expr = merExprSK(t); if (!q.expr) delete q.expr;
  if (q.espada === 'ninguna' && !SKI.ANCLA) q.sinEspada = true;
  if (q.anim && (q.vista || 'tres4') === 'tres4' && !merAnimSK(q.anim) && MER_ANIM_FB_SK[q.anim]) { const [a, i] = MER_ANIM_FB_SK[q.anim]; q.anim = a; if (i != null && q.i === undefined) q.i = i; }
  if (o.i === undefined && q.t0 === undefined) q.t0 = 0;
  let R; if (typeof skiSK === 'function') R = skiSK(put_, t, x, z, q);
  else { put_(z - .3, () => pxDraw('ski', { vista: 'tres4', anim: q.anim || 'reposo', i: q.i ?? 0 }, x, q.y || 0, z, { k: q.k, flip: q.dir === -1, rot: q.rot })); POS.ski = merYSK(x, (q.y || 0) + 146, z); R = { cabeza: [x, (q.y || 0) + 122, z] }; }
  const g = merGrimrSK(t); if (g > .01 && !o.sinGrimr && R && R.cabeza && z - CAM.z > 15) {
    const [hx, hy, hz] = R.cabeza, tumb = R.tumbado, rot = o.rot || 0, s = PS(hz), pul = g * (.75 + .25 * Math.sin(t * 17));
    const dx = (tumb ? 30 : 6 * (o.dir === -1 ? -1 : 1)) * (o.k || 1), dy = tumb ? -6 : -16;
    let ex = hx + dx, ey = hy + dy; if (rot) { const py = (o.y || 0) + 75, vx = ex - hx, vy = ey - py, c = Math.cos(-rot), sn = Math.sin(-rot); ex = hx + vx * c - vy * sn; ey = py + vx * sn + vy * c; }
    const p = PJ(ex, -ey, hz); LGF(p[0], p[1], Math.max(14, 34 * s), '255,170,70', .5 * pul); LGF(p[0], p[1], Math.max(6, 11 * s), '255,236,170', .55 * pul); }
  return R; }

/* =====================================================================
   LOS MONSTRUOS. Brusca y Pliego: los de la serie (monstruoSK / seresSK). Los del capítulo (K1): tenazas, patrona, aguijon, escarabajo
   (o.var 0…3: cobre, verdín, azul acero, oro viejo), lagarto, camaleon (o.color en función de t) en cuanto existan (en REP_ANIM_SK o con su
   función); si no, un respaldo en píxeles pintado aquí (una vez por pose, en caché). o: anim, t0, i, dir, y, k, expr, rot, a, luz, noPos, quien.
   ===================================================================== */
const MER_ALTO_SK = { tenazas: 150, patrona: 120, aguijon: 70, escarabajo: 46, lagarto: 140, camaleon: 120, brusca: 96, pliego: 52 };
const MER_ANIM_K_SK = { tenazas: { reposo: 1, hablar: 1, saca: 1, rebusca: 1, da: 1, cobra: 1 }, patrona: { reposo: 1, hablar: 1, abaco: 1, sella: 1, da: 1, empuja: 1 },
  aguijon: { reposo: 1, andar: 1, hablar: 1, asiente: 1, toque: 1, cuenta: 1, grita: 1 }, escarabajo: { reposo: 1, rueda: 1, desbandada: 1 } };
/* el id de K1 para los de aquí (si publica con otros nombres, se añade aquí) */
function merIdKSK(id, va = 0) {
  if (typeof REP_ANIM_SK === 'undefined') return id;
  if (id === 'escarabajo') { for (const c of ['escarabajo' + (va % 4 + 1), 'escarabajo' + (va % 4), 'escarabajo']) if (REP_ANIM_SK[c]) return c; }
  if (id === 'lagarto') { for (const c of ['lagarto' + (va % 4 + 1), 'lagarto']) if (REP_ANIM_SK[c]) return c; }
  return id; }
function merPropiaSK(id) {
  const F = { tenazas: typeof tenazasSK === 'function' ? tenazasSK : null, patrona: typeof patronaSK === 'function' ? patronaSK : null, aguijon: typeof aguijonSK === 'function' ? aguijonSK : null,
    escarabajo: typeof escarabajoSK === 'function' ? escarabajoSK : null };
  return F[id] || null; }
function merMonSK(put_, t, id, x, z, o = {}) {
  const propia = merPropiaSK(id); if (propia) return propia(put_, t, x, z, o) || { cabeza: [x, 80, z], pies: [x, 0, z] };
  const kid = merIdKSK(id, o.var || 0);
  if (typeof monstruoSK === 'function' && typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK[kid]) {
    const A = REP_ANIM_SK[kid], q = { ...o }; if (o.noPos) q.pos = false; delete q.noPos; if (!q.quien && kid !== id) q.quien = id;
    if (!A[q.anim]) q.anim = o.anim === 'hablar' || o.anim === 'reposo' ? 'reposo' : A.andar && /andar|rueda|correr/.test(o.anim || '') ? 'andar' : 'reposo';
    if (kid === 'camaleon' && Array.isArray(q.color)) q.color = Math.abs(Math.round(q.color[0] * 3 + q.color[1] * 5 + q.color[2] * 7)) % 8;
    const k1 = typeof rep3SerSK === 'function' && /^(tenazas|patrona|aguijon|escarabajo\d|lagarto\d|camaleon|tortuga)$/.test(kid), f = k1 ? rep3SerSK : typeof seresSK === 'function' ? seresSK : monstruoSK;
    const R = f(put_, t, kid, x, z, q) || { cabeza: [x, 80, z], pies: [x, 0, z] };
    if (kid !== id && typeof POS !== 'undefined' && POS[kid] !== undefined && POS[id] === undefined) POS[id] = POS[kid];
    return R; }
  /* respaldo */
  const h = (MER_ALTO_SK[id] || 80) * (o.k || 1), y = o.y || 0;
  put_(o.zs ?? z - .3, () => merMonFbSK(t, id, x, z, o));
  if (!o.noPos) POS[o.quien || id] = merYSK(x, y + h * .92, z);
  return { cabeza: [x, y + h * .9, z], pies: [x, y, z], mano: [x + (o.dir === -1 ? -1 : 1) * h * .4, y + h * .55, z - 2] }; }

/* ---------- EL RESPALDO EN PÍXELES: cada pose se pinta una vez en un lienzo pequeño (2,6 cm por píxel), se endurece y se le pone contorno ---------- */
const MER_FB_SK = new Map();
const MER_K_SK = 'rgb(30,24,28)';
function merSprFbSK(key, w, h, fn) { let c = MER_FB_SK.get(key); if (c) return c;
  const a = mk(w + 2, h + 2), g = a.getContext('2d'); g.translate(1 + w / 2, 1 + h); fn(g); if (typeof decDuroSK === 'function') decDuroSK(a, 100);
  c = mk(w + 2, h + 2); const q = c.getContext('2d'); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) q.drawImage(a, dx, dy);
  q.globalCompositeOperation = 'source-in'; q.fillStyle = MER_K_SK; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = 'source-over'; q.drawImage(a, 0, 0);
  c.foot = 1 + w / 2; MER_FB_SK.set(key, c); if (MER_FB_SK.size > 300) MER_FB_SK.delete(MER_FB_SK.keys().next().value); return c; }
const merElSK = (g, x, y, rx, ry, col, a0 = 0, a1 = TAU, rot = 0) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, a0, a1); g.fill(); };
const merReSK = (g, x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const merLnSK = (g, x0, y0, x1, y1, col, w = 1) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
function merOjosSK(g, x, y, sep, modo) { if (modo === 'parpadeo' || modo === 'cerrado') { for (const s of [-1, 1]) merReSK(g, x + s * sep - 1, y, 3, 1, MER_K_SK); return; }
  for (const s of [-1, 1]) { merReSK(g, x + s * sep - 1, y - 1, 2, 3, MER_K_SK); merReSK(g, x + s * sep - 1, y - 1, 1, 1, '#fff'); } }
const MER_METAL_SK = [['rgb(196,110,60)', 'rgb(140,70,40)', 'rgb(240,170,110)'], ['rgb(80,150,120)', 'rgb(50,100,84)', 'rgb(140,210,170)'], ['rgb(90,120,170)', 'rgb(56,76,120)', 'rgb(150,180,230)'], ['rgb(190,150,60)', 'rgb(130,96,40)', 'rgb(240,210,120)']];
/* pinta la pose: el pie en (0, 0), y hacia arriba negativa; mira a la derecha */
function merFbPoseSK(id, f) {
  const { anim = 'reposo', i = 0, boca, var: va = 0, n = 1, expr } = f, b = boca ? 1 : 0;
  if (id === 'tenazas') return merSprFbSK(`tz|${anim}|${i % 4}|${b}`, 70, 70, g => {
    /* la olla abollada (de lado, la boca hacia la derecha y arriba) con espadas clavadas; el cangrejo asoma por la boca */
    const re = anim === 'rebusca';
    for (let k = 0; k < 9; k++) { const x = -20 + k * 4.5, h = 14 + (k * 7) % 9, a = (k - 4) * .09; merLnSK(g, x, -30, x + Math.sin(a) * h, -30 - h, 'rgb(170,176,186)', 2); merReSK(g, x + Math.sin(a) * h - 2, -32 - h, 4, 2, 'rgb(120,84,52)'); }
    merElSK(g, -2, -18, 26, 18, 'rgb(96,100,108)'); merElSK(g, -4, -20, 23, 15, 'rgb(130,134,142)'); merElSK(g, -12, -27, 8, 4, 'rgb(170,174,182)'); merElSK(g, 8, -14, 5, 4, 'rgb(104,108,116)');
    merElSK(g, 20, -26, 6, 11, 'rgb(40,34,36)', 0, TAU, -.4);
    if (re) { for (const s of [-1, 1]) merLnSK(g, 18, -30, 22 + s * 5 + Math.sin(i * 2 + s) * 3, -40, 'rgb(214,90,50)', 2); return; }
    const hab = anim === 'hablar' || anim === 'saca' || anim === 'da' || anim === 'cobra', up = hab ? (i % 2 ? -6 : 0) : 0;
    merElSK(g, 22, -26, 9, 8, 'rgb(214,90,50)'); merElSK(g, 20, -29, 6, 4, 'rgb(240,130,80)');
    for (const s of [0, 1]) { const ex = 22 + s * 6; merLnSK(g, ex, -32, ex + 1, -42, 'rgb(214,90,50)', 2); merElSK(g, ex + 1, -43, 2.5, 2.5, '#fff'); merReSK(g, ex + 1, -44, 1.5, 2, MER_K_SK); }
    merReSK(g, 23, -22, 6, b ? 2 : 1, 'rgb(90,30,30)');
    const pz = (cx, cy, ab) => { merElSK(g, cx, cy, 7, 5, 'rgb(214,90,50)'); merElSK(g, cx + 4, cy - 3 - ab, 5, 2.5, 'rgb(230,110,64)'); merElSK(g, cx + 4, cy + 2 + ab, 5, 2, 'rgb(190,74,40)'); };
    pz(34, -30 + up, hab ? 2 : 0); pz(30, -16 - (hab && !(i % 2) ? 6 : 0), 1);
    if (anim === 'saca') merLnSK(g, 38, -34 + up, 46, -60 + up, 'rgb(230,220,160)', 2); });
  if (id === 'patrona') return merSprFbSK(`pt|${anim}|${i % 4}|${b}`, 46, 56, g => {
    /* escarabaja pelotera de pie: caparazón verde negro, pañuelo rojo, gafas de arena en la frente, cinturón con frascos */
    for (const s of [-1, 1]) merReSK(g, s * 6 - 2, -10, 4, 10, 'rgb(40,36,40)');
    merElSK(g, 0, -24, 15, 17, 'rgb(36,50,44)'); merElSK(g, -4, -28, 9, 11, 'rgb(70,96,80)'); merLnSK(g, 0, -40, 0, -9, 'rgb(20,28,24)');
    merReSK(g, -15, -18, 30, 4, 'rgb(120,84,52)'); for (let k = 0; k < 4; k++) merReSK(g, -12 + k * 7, -17, 3, 5, 'rgb(120,190,230)');
    const ab = anim === 'abaco' ? (i % 2) * 2 : 0, se = anim === 'sella' && i % 2;
    merReSK(g, 10, -30 - (se ? 6 : 0), 4, 14, 'rgb(40,36,40)'); if (anim === 'abaco') { merReSK(g, 8, -24, 14, 9, 'rgb(130,90,56)'); for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) merReSK(g, 10 + j * 4 + (j === 1 ? ab : 0), -22 + k * 3, 2, 2, ['rgb(220,60,60)', 'rgb(240,220,120)', 'rgb(90,160,220)'][k]); }
    if (anim === 'da') merElSK(g, 18, -26, 3, 4, 'rgb(120,190,240)');
    merElSK(g, 2, -44, 10, 8, 'rgb(40,56,50)'); merReSK(g, -8, -42, 18, 4, 'rgb(200,60,50)'); merReSK(g, -4, -38, 12, 3, 'rgb(220,80,60)');
    merOjosSK(g, 5, -45, 3, expr); merReSK(g, 4, -41, 4, b ? 2 : 1, 'rgb(20,20,20)');
    merElSK(g, 0, -51, 4, 3, 'rgb(160,140,90)'); merElSK(g, 8, -51, 4, 3, 'rgb(160,140,90)'); merElSK(g, 0, -51, 2.5, 2, 'rgb(150,220,240)'); merElSK(g, 8, -51, 2.5, 2, 'rgb(150,220,240)');
    for (const s of [-1, 1]) merLnSK(g, s * 3 + 4, -54, s * 9 + 4, -60, 'rgb(36,50,44)'); });
  if (id === 'aguijon') return merSprFbSK(`ag|${anim}|${i % 4}|${b}|${n}`, 80, 64, g => {
    /* escorpión viejo, bajo y largo: el cuerpo, la cola en arco con el aguijón vendado, dos pinzas (una mellada) y cicatrices */
    const cu = anim === 'cuenta', to = anim === 'toque' && i % 3 === 1, as = anim === 'asiente' && i === 1, gr = anim === 'grita';
    for (let k = 0; k < 4; k++) for (const s of [-1, 1]) merLnSK(g, -10 + k * 6, -8, -14 + k * 6 + s * 2, 0, 'rgb(110,76,46)');
    merElSK(g, -4, -10, 18, 7, 'rgb(150,104,60)'); merElSK(g, -6, -13, 13, 4, 'rgb(190,140,86)'); merLnSK(g, -10, -12, -4, -9, 'rgb(110,70,40)'); merLnSK(g, 0, -13, 4, -9, 'rgb(110,70,40)');
    let px = -22, py = -12; for (let k = 0; k < 6; k++) { const a = -PI * (.15 + k * .17), nx = px + Math.cos(a + PI) * -7, ny = py + Math.sin(a) * 7; merElSK(g, nx, ny, 4.2, 4.2, k % 2 ? 'rgb(150,104,60)' : 'rgb(170,120,70)'); px = nx; py = ny; }
    merElSK(g, px + 4, py + 2, 5, 4, 'rgb(240,236,220)'); merLnSK(g, px + 1, py, px + 7, py + 3, 'rgb(200,190,170)');
    const hy = as ? -6 : -11; merElSK(g, 14, hy, 6, 5, 'rgb(160,112,66)'); merOjosSK(g, 16, hy - 2, 2, expr); merReSK(g, 16, hy + 1, 4, gr ? 3 : b ? 2 : 1, 'rgb(40,20,20)');
    const pz = (cx, cy, mella) => { merElSK(g, cx, cy, 6, 4, 'rgb(170,120,70)'); merElSK(g, cx + 5, cy - 2, 4, 2, 'rgb(190,140,86)'); if (!mella) merElSK(g, cx + 5, cy + 2, 4, 1.6, 'rgb(150,104,60)'); };
    merLnSK(g, 18, -10, 26, -14 - (cu ? 14 : 0), 'rgb(150,104,60)', 3); pz(29, cu ? -32 : to ? -20 : -16, false);
    if (cu && n >= 2) { merLnSK(g, 16, -9, 30, -20, 'rgb(150,104,60)', 3); pz(32, -24, true); } else { merLnSK(g, 16, -9, 24, -5, 'rgb(150,104,60)', 3); pz(27, -5, true); } });
  if (id === 'escarabajo') return merSprFbSK(`es|${anim}|${i % 4}|${va % 4}`, 30, 26, g => {
    const C = MER_METAL_SK[va % 4], p = anim === 'rueda' || anim === 'desbandada' ? (i % 2 ? 1 : -1) : 0;
    for (let k = 0; k < 3; k++) merLnSK(g, -6 + k * 5, -5, -7 + k * 5 + p * (k % 2 ? 1 : -1), 0, MER_K_SK);
    merElSK(g, 0, -9, 10, 7, C[1]); merElSK(g, -1, -11, 8, 5, C[0]); merElSK(g, -4, -13, 3, 1.5, C[2]); merLnSK(g, 0, -16, 0, -3, C[1]);
    merElSK(g, 9, -8, 4, 3.5, C[1]); merReSK(g, 10, -10, 2, 2, '#fff'); merLnSK(g, 11, -11, 14, -15, MER_K_SK); });
  if (id === 'lagarto' || id === 'camaleon') return merSprFbSK(`lg|${id}|${anim}|${i % 4}|${b}|${va}|${f.color || 0}`, 50, 60, g => {
    const cam = id === 'camaleon', col = cam ? (f.color || 'rgb(110,180,90)') : ['rgb(110,150,70)', 'rgb(160,140,70)', 'rgb(90,140,120)'][va % 3], an = anim === 'andar' ? (i % 2 ? 2 : -2) : 0;
    merReSK(g, -6 + an, -14, 4, 14, col); merReSK(g, 2 - an, -14, 4, 14, col);
    g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.moveTo(-6, -16); g.quadraticCurveTo(-20, -10, -18, -2); if (cam) g.arc(-14, -4, 4, PI, TAU * .9); g.stroke();
    merElSK(g, 0, -26, 9, 14, col); merElSK(g, 2, -24, 5, 9, 'rgb(230,214,170)');
    merElSK(g, 4, -42, 8, 6, col); merElSK(g, 10, -40, 5, 3, col); merOjosSK(g, 6, -44, 2, expr); merReSK(g, 9, -39, 5, b ? 2 : 1, MER_K_SK);
    if (!cam) { merElSK(g, 3, -49, 10, 6, ['rgb(230,220,200)', 'rgb(200,70,60)', 'rgb(70,110,180)'][va % 3]); merElSK(g, 1, -51, 6, 3, 'rgb(250,244,230)'); }
    else merElSK(g, 2, -49, 6, 4, col);
    merLnSK(g, 6, -30, 14, -24 - (anim === 'hablar' ? (i % 2) * 6 : 0), col, 3); });
  return merSprFbSK('?', 20, 30, g => merElSK(g, 0, -15, 9, 15, 'rgb(150,150,150)'));
}
function merMonFbSK(t, id, x, z, o) {
  if (z - CAM.z < 15) return; const a = Math.max(0, t - (o.t0 || 0)), anim = o.anim || 'reposo';
  const i = o.i ?? Math.floor(a / (anim === 'andar' || anim === 'rueda' || anim === 'desbandada' ? .12 : anim === 'rebusca' ? .14 : .26));
  const habla = o.habla ?? merHablaSK(o.quien || id, t), f = { anim, i, expr: o.expr, boca: habla && Math.floor(t * 9) % 2 === 0 ? 1 : 0, var: o.var || 0, n: o.n || 1, color: o.color };
  const c = merFbPoseSK(id, f), cell = Math.max(1, Math.round(2.6 * (o.k || 1) * PS(z) * U)), [fx, fy] = toPx(PJ(x, -(o.y || 0), z));
  if (o.sombra !== false && (o.y || 0) < 40) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(90,50,20,.25)'; const w = c.width * cell * .7; ctx.fillRect(Math.round(fx - w / 2), Math.round(fy - cell), Math.round(w), cell * 2); ctx.restore(); T0(); }
  pxBlit(c, fx, fy + cell, cell, { flip: o.dir === -1, rot: o.rot, a: o.a });
}

/* =====================================================================
   LOS DECORADOS: los de E1/E2 si existen (dunasSK, campamentoSK, varaderoSK, calaveraSK: D = fn(put, t, o); luego D.fin()), y si no, un
   respaldo. items(put_, D) mete a los personajes en la misma lista de profundidad; despues() pinta encima (antes del postFx).
   o.hora: 'dia' | 'tarde' | 'noche' | 'amanecer' (dunas); o.vista: 'fuera' | 'dentro' (varadero, calavera); o.tono.
   ===================================================================== */
function merDecoE_SK(kind) {
  if (kind === 'dunas') return typeof dunasSK === 'function' ? dunasSK : null;
  if (kind === 'campamento') return typeof campamentoSK === 'function' ? campamentoSK : null;
  if (kind === 'varadero') return typeof varaderoSK === 'function' ? varaderoSK : null;
  if (kind === 'calavera') return typeof calaveraSK === 'function' ? calaveraSK : null;
  return null; }
const MER_TONO_SK = { dia: { tone: [255, 236, 206], vig: .5, paper: .05 }, tarde: { tone: [255, 206, 150], vig: .62, paper: .05 }, noche: { tone: [176, 196, 255], vig: .8, paper: .05 },
  amanecer: { tone: [255, 210, 214], vig: .6, paper: .05 }, sombra: { tone: [236, 220, 206], vig: .66, paper: .05 }, dentro: { tone: [255, 214, 170], vig: .78, paper: .05 } };
function merMundoSK(kind, t, o, items, despues) {
  const fn = merDecoE_SK(kind), hora = o.hora || (kind === 'campamento' ? 'noche' : 'dia'); fill('#2a1a10'); lightsBegin(); T0();
  if (fn) { let D = null; try { D = fn(put, t, { hora, ...o }) || {}; } catch (e) { D = null; DLIST = []; }
    if (D) { if (D.luz && !D.luzSK) D.luzSK = (x, y, z) => { const L = D.luz(x, y ?? -80, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.6, L.k * .55), modo: 'screen' } : undefined; };
      items(put, D); if (DLIST.length) flush();
      if (typeof D.fin === 'function') D.fin({ despues }); else { lightsComp(0); lightsComp(1); if (despues) despues(); postFx(t, o.tono || MER_TONO_SK[hora] || MER_TONO_SK.dia); }
      return D; } }
  const D = merFondoFbSK(kind, t, { ...o, hora }); items(put, D); flush(); lightsComp(0); if (D.luces) D.luces(); lightsComp(1); if (despues) despues();
  postFx(t, o.tono || (kind === 'calavera' && o.vista !== 'fuera' ? MER_TONO_SK.dentro : MER_TONO_SK[hora] || MER_TONO_SK.dia)); return D; }
const merLuzSK = (D, x, y, z) => D && typeof D.luzSK === 'function' ? D.luzSK(x, y, z) : undefined;
/* de pie en la arena (E1): sombra, borde y luz del decorado; y la pone quien llama si la necesita */
const merOpcSK = (D, x, z, y) => { if (!D || typeof D.opcSK !== 'function') return {}; try { const q = { ...D.opcSK(x, z, {}) }; if (y != null) { q.y = y; if (y > 4 + (D.opcSK(x, z, {}).y || 0)) q.sombra = false; } return q; } catch (e) { return {}; } };

/* ---------- EL RESPALDO DE LOS DECORADOS ---------- */
const MER_CIELO_SK = { dia: [[150, 190, 222], [236, 238, 226], [255, 246, 222]], tarde: [[120, 70, 90], [246, 150, 70], [255, 214, 120]], noche: [[4, 8, 26], [16, 26, 62], [40, 50, 90]],
  amanecer: [[90, 100, 160], [240, 170, 180], [255, 220, 196]] };
const MER_ARENA_SK = { dia: [[250, 214, 150], [214, 150, 86]], tarde: [[220, 140, 70], [120, 60, 40]], noche: [[46, 56, 96], [18, 22, 44]], amanecer: [[226, 170, 160], [150, 100, 110]] };
/* el cielo, el sol (o la luna y las estrellas), las dunas lejanas en capas y la arena hasta el horizonte (pantalla, en unidades) */
function merCieloSK(t, hora, o = {}) {
  const C = MER_CIELO_SK[hora] || MER_CIELO_SK.dia, A = MER_ARENA_SK[hora] || MER_ARENA_SK.dia, hz = CAM.ty, X0 = -SW / 2 - 10, X1 = SW / 2 + 10;
  const g = ctx.createLinearGradient(0, -520, 0, hz); g.addColorStop(0, cssc(C[0])); g.addColorStop(.75, cssc(C[1])); g.addColorStop(1, cssc(C[2])); ctx.fillStyle = g; ctx.fillRect(X0, -520, X1 - X0, Math.max(0, hz + 521));
  if (hora === 'noche') { /* la vía láctea y las estrellas (titilan) */
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 160; i++) { const u = hsh(i, 41), x = lerp(X0, X1, u), y = -560 + (u * .9 + (hsh(i, 42) - .5) * .35) * (hz + 400); if (y > hz - 10) continue;
      ctx.fillStyle = `rgba(170,180,255,${.05 + .06 * hsh(i, 43)})`; const r = 20 + 50 * hsh(i, 44); ctx.beginPath(); ctx.ellipse(x, y, r, r * .5, -.4, 0, TAU); ctx.fill(); } ctx.restore();
    for (let i = 0; i < 260; i++) { const x = lerp(X0, X1, hsh(i, 51)), y = -520 + hsh(i, 52) * (hz + 500); if (y > hz - 6) continue; const r = .7 + hsh(i, 53) * (i % 17 ? 1.2 : 2.6), tw = .55 + .45 * Math.sin(t * (1 + hsh(i, 54) * 3) + i);
      ctx.fillStyle = `rgba(236,240,255,${tw * (.5 + .5 * hsh(i, 55))})`; ctx.fillRect(x, y, r, r); }
    const mx = X1 * .55, my = -360; ctx.fillStyle = 'rgb(236,234,214)'; ctx.beginPath(); ctx.arc(mx, my, 26, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(C[0]); ctx.beginPath(); ctx.arc(mx + 10, my - 6, 22, 0, TAU); ctx.fill(); }
  else { const sx = o.solX ?? (hora === 'tarde' ? X1 * .25 : hora === 'amanecer' ? X0 * .4 : X1 * .4), sy = o.solY ?? (hora === 'tarde' ? hz - 50 : hora === 'amanecer' ? hz - 30 : -330), sr = hora === 'dia' ? 34 : 48;
    const gs = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 9); gs.addColorStop(0, hora === 'dia' ? 'rgba(255,255,244,1)' : 'rgba(255,236,170,1)'); gs.addColorStop(.12, hora === 'dia' ? 'rgba(255,252,236,.85)' : 'rgba(255,200,120,.75)'); gs.addColorStop(1, 'rgba(255,230,180,0)');
    ctx.fillStyle = gs; ctx.fillRect(sx - sr * 9, sy - sr * 9, sr * 18, sr * 18); ctx.fillStyle = hora === 'dia' ? 'rgb(255,255,250)' : 'rgb(255,226,150)'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill(); }
  /* las dunas lejanas: tres capas (paralaje con CAM.x), de color de aire */
  for (let L = 0; L < 3; L++) { const col = mixc(C[2], A[1], .2 + L * .22), amp = 16 + L * 14, par = .004 + L * .012, base = hz + 2 + L * 3; ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(X0, base + 40);
    for (let x = X0; x <= X1 + 20; x += 20) { const w = x + CAM.x * par * 10; ctx.lineTo(x, base - amp * (.55 + .45 * Math.sin(w * .006 + L * 2.1) * Math.sin(w * .0023 + L))); } ctx.lineTo(X1, base + 40); ctx.closePath(); ctx.fill(); }
  /* la arena: degradado hasta abajo y ondas que se acercan */
  const gr = ctx.createLinearGradient(0, hz, 0, 520); gr.addColorStop(0, cssc(mixc(A[0], C[2], .35))); gr.addColorStop(1, cssc(A[1])); ctx.fillStyle = gr; ctx.fillRect(X0, hz + 8, X1 - X0, 530 - hz);
  if (hora !== 'noche' && hora !== 'tarde') { ctx.save(); ctx.globalAlpha = .1; ctx.fillStyle = 'rgb(255,252,240)'; for (let i = 0; i < 4; i++) ctx.fillRect(X0, hz - 4 - i * 6 + Math.sin(t * 3 + i) * 1.5, X1 - X0, 2); ctx.restore(); }
}
/* las ondas de la arena en el mundo (cerca de la cámara), en la lista */
function merOndasSK(put_, hora, n = 70) { const A = MER_ARENA_SK[hora] || MER_ARENA_SK.dia;
  for (let i = 0; i < n; i++) { const z = CAM.z + 160 + Math.pow(hsh(i, 61), 1.5) * 5200, x = CAM.x + (hsh(i, 62) - .5) * (z - CAM.z) * 2.4, w = 60 + 120 * hsh(i, 63);
    put_(z + 8, () => { if (z - CAM.z < 30) return; const s = PS(z), p = PJ(x, 0, z); ctx.strokeStyle = cssc(mixc(A[1], [80, 40, 30], .3), .35); ctx.lineWidth = Math.max(1 / U, 3 * s);
      ctx.beginPath(); ctx.moveTo(p[0] - w * s, p[1]); ctx.quadraticCurveTo(p[0], p[1] - 6 * s, p[0] + w * s, p[1] + 2 * s); ctx.stroke(); }); } }
function merFondoFbSK(kind, t, o) {
  const hora = o.hora || 'dia';
  if (kind === 'varadero' && hora === 'dia' && typeof desiertoAsomaSK === 'function' && o.vista !== 'dentro') {
    const D = desiertoAsomaSK(put, t, {}) || {}; if (kind === 'varadero') merVaraderoFbSK(put, t, o);
    return { luzSK: () => ({ col: [255, 226, 170], a: .25, modo: 'screen' }), luces: null }; }
  merCieloSK(t, kind === 'calavera' ? 'dia' : hora, o);
  if (kind === 'campamento') { merOndasSK(put, 'noche', 40); merCampFbSK(put, t, o);
    return { luzSK: (x, y, z) => { const F = MER_SK.CAMP.FUEGO, d = Math.hypot(x - F[0], z - F[1]), k = clamp(1 - d / 900) * (.8 + .2 * Math.sin(t * 13)); return k > .03 ? { col: [255, 150, 70], a: .55 * k, modo: 'screen' } : undefined; },
      luces: () => { const F = MER_SK.CAMP.FUEGO, p = PJ(F[0], -40, F[1]); if (F[1] - CAM.z > 20) LGT(p[0], p[1], 900 * PS(F[1]), '255,150,70', .55 + .08 * Math.sin(t * 11)); } }; }
  if (kind === 'varadero') { merOndasSK(put, hora, 40); merVaraderoFbSK(put, t, o); return { luzSK: (x, y, z) => ({ col: [255, 220, 170], a: .2, modo: 'screen' }) }; }
  if (kind === 'calavera') { merCalaveraFbSK(put, t, o); return { luzSK: (x, y, z) => ({ col: [255, 210, 150], a: .3, modo: 'screen' }), luces: null }; }
  merOndasSK(put, hora); return { luzSK: () => hora === 'tarde' ? { col: [255, 170, 90], a: .3, modo: 'screen' } : hora === 'amanecer' ? { col: [255, 190, 200], a: .25, modo: 'screen' } : undefined };
}
/* una costilla de hueso: un arco en el plano z, de x0 a x1 en el suelo, con su alto; gruesa, blanqueada, con la sombra a la derecha */
function merCostillaSK(x0, x1, alto, z, g = 70, o = {}) { if (z - CAM.z < 20) return; const s = PS(z), n = 22, P = [];
  for (let i = 0; i <= n; i++) { const u = i / n, a = PI * (1 - u), x = lerp(x0, x1, .5) + Math.cos(a) * (x1 - x0) / 2, y = -Math.sin(a) * alto * (1 - .12 * Math.pow(Math.cos(a), 2)); P.push(PJ(x, y, z)); }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [w, col] of [[g * 1.08, o.sombra || 'rgb(150,124,96)'], [g * .86, o.col || 'rgb(232,220,196)'], [g * .3, o.luz || 'rgb(250,246,232)']]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, w * s); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0] - (w === g * .3 ? g * .2 * s : 0), p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  ctx.lineCap = 'butt'; }
/* las costillas pequeñas en el horizonte (escena 1) */
function merCostillasLejosSK(put_, t, x, z, k = 1) { put_(z, () => { for (let j = 0; j < 6; j++) merCostillaSK(x - 1200 * k + j * 260 * k, x + 1200 * k - j * 200 * k, (1500 - j * 120) * k, z + j * 320 * k, 120 * k, { col: 'rgb(246,226,196)', sombra: 'rgb(214,170,130)', luz: 'rgb(255,246,226)' });
  const p = PJ(x, 0, z); ctx.save(); ctx.globalAlpha = .25; ctx.fillStyle = 'rgb(255,246,226)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 600 * k * PS(z), p[1] - 12 - i * 8 + Math.sin(t * 4 + i) * 2, 1200 * k * PS(z), 2); ctx.restore(); }); }
/* Varadero de respaldo: la calle de costillas hacia +z, toldos de colores, faroles azules, puestos; el cartel; el puesto de Tenazas */
const MER_TOLDOS_SK = [[210, 70, 60], [240, 180, 60], [70, 140, 170], [170, 80, 140], [230, 120, 50], [90, 150, 90]];
function merVaraderoFbSK(put_, t, o) { const V = MER_SK.VAR, w = V.ANCHO / 2;
  for (let j = 0; j < V.N; j++) { const z = V.Z0 + j * V.PASO; put_(z + 30, () => merCostillaSK(-w - 300, w + 300, V.ALTO, z, 110));
    for (const s of [-1, 1]) { const zz = z + V.PASO * .5, c = MER_TOLDOS_SK[(j * 2 + (s > 0 ? 1 : 0)) % 6];
      put_(zz + 20, () => { const P = poly3([[s * 160, -460, z + 40], [s * (w + 100), -360, z + 40], [s * (w + 100), -360, z + V.PASO - 40], [s * 160, -460, z + V.PASO - 40]]); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); }
        for (let k = 0; k < 5; k++) { const P2 = poly3([[s * 160, -460, z + 40 + k * 120], [s * (w + 100), -360, z + 40 + k * 120], [s * (w + 100), -360, z + 100 + k * 120], [s * 160, -460, z + 100 + k * 120]]); if (P2) { ctx.fillStyle = 'rgba(255,250,230,.35)'; ctx.fill(P2); } }
        /* el puesto: mostrador con cántaros y fruta rara */
        const x0 = s * 260, x1 = s * (w - 40); box3({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), y0: -90, y1: 0, z0: zz - 160, z1: zz + 160 }, { front: [150, 100, 62], top: [190, 140, 90], left: [120, 80, 50], right: [120, 80, 50] });
        for (let k = 0; k < 4; k++) { const q = PJ(lerp(x0, x1, .2 + k * .2), -110, zz - 120), r = 22 * PS(zz); ctx.fillStyle = k % 2 ? 'rgb(200,110,60)' : 'rgb(230,170,60)'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); }
        /* el farol de vidrio azul */
        const f = PJ(s * 200, -470 + 10 * Math.sin(t * 1.5 + j), z + V.PASO * .5), rr = 18 * PS(zz); ctx.fillStyle = 'rgb(90,150,230)'; ctx.fillRect(f[0] - rr, f[1], rr * 2, rr * 2.4); ctx.fillStyle = 'rgba(200,230,255,.9)'; ctx.fillRect(f[0] - rr * .4, f[1] + rr * .4, rr * .8, rr * 1.4);
        LGT(f[0], f[1], 260 * PS(zz), '110,170,255', .35); }); } }
  /* la sombra fresca bajo los toldos: bandas en el suelo */
  put_(V.Z0 + V.N * V.PASO + 200, () => { for (let j = 0; j < V.N; j++) { const z = V.Z0 + j * V.PASO, P = poly3([[-w, 0, z + 60], [w, 0, z + 60], [w, 0, z + V.PASO - 60], [-w, 0, z + V.PASO - 60]]); if (P) { ctx.fillStyle = 'rgba(80,40,60,.22)'; ctx.fill(P); } } });
  merCartelSK(put_, t, V.CARTEL[0], V.CARTEL[1]);
  merPuestoFbSK(put_, t); }
/* el cartel: VARADERO · SE ACEPTAN GOTAS · NO SE FÍA (tablones sobre dos palos) */
function merCartelSK(put_, t, x, z) { if (typeof varaderoSK === 'function') return; put_(z, () => { if (z - CAM.z < 20) return; const s = PS(z);
  for (const dx of [-230, 230]) { const a = PJ(x + dx, 0, z), b = PJ(x + dx, -330, z); ctx.fillStyle = 'rgb(110,74,44)'; ctx.fillRect(a[0] - 7 * s, b[1], 14 * s, a[1] - b[1]); }
  const a = PJ(x - 270, -340, z), b = PJ(x + 270, -200, z); ctx.fillStyle = 'rgb(150,104,62)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(176,128,80)'; ctx.fillRect(a[0], a[1], b[0] - a[0], (b[1] - a[1]) * .15);
  ctx.fillStyle = 'rgb(120,80,48)'; for (let k = 1; k < 3; k++) ctx.fillRect(a[0], lerp(a[1], b[1], k / 3), b[0] - a[0], Math.max(1 / U, 2 * s));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const A = toPx(PJ(x, -300, z)), B = toPx(PJ(x, -232, z)), p1 = Math.max(1, Math.round(22 * s * U / 7)), p2 = Math.max(1, Math.round(11 * s * U / 7));
  const tx = (str, P, px, col) => { const w2 = str.length * 6 * px; pxText(ctx, str, Math.round(P[0] - w2 / 2), Math.round(P[1] - 3 * px), px, col); };
  tx('VARADERO', A, p1, 'rgb(250,236,200)'); tx('SE ACEPTAN GOTAS - NO SE FIA', B, p2, 'rgb(40,24,16)'); ctx.restore(); T0(); }); }
/* el sitio del puesto de Tenazas (el toldo, el mostrador y su cartel); la olla la pinta K1 (o el respaldo de Tenazas) */
function merPuestoFbSK(put_, t) { if (typeof varaderoSK === 'function') return; const [x, z] = MER_SK.VAR.PUESTO;
  put_(z + 120, () => { const P = poly3([[x - 260, -420, z + 160], [x + 320, -420, z + 160], [x + 340, -330, z - 200], [x - 280, -330, z - 200]]); if (P) { ctx.fillStyle = 'rgb(200,80,70)'; ctx.fill(P); }
    for (let k = 0; k < 6; k++) { const P2 = poly3([[x - 260 + k * 100, -420, z + 160], [x - 210 + k * 100, -420, z + 160], [x - 210 + k * 100, -330, z - 200], [x - 260 + k * 100, -330, z - 200]]); if (P2) { ctx.fillStyle = 'rgba(255,240,220,.7)'; ctx.fill(P2); } }
    const a = PJ(x - 120, -520, z + 150), s = PS(z + 150); ctx.fillStyle = 'rgb(236,214,170)'; ctx.fillRect(a[0], a[1], 300 * s, 60 * s);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const A = toPx(PJ(x + 30, -490, z + 150)), px = Math.max(1, Math.round(7 * s * U / 7)), str = '2a MANO - 3a MANO - 4a PINZA'; pxText(ctx, str, Math.round(A[0] - str.length * 3 * px), Math.round(A[1] - 3 * px), px, 'rgb(60,30,20)'); ctx.restore(); T0(); }); }
/* la calavera de respaldo: dentro (pared curva de hueso, las dos cuencas con luz, el mostrador, el tablón) o fuera (el cráneo en la arena) */
function merCalaveraFbSK(put_, t, o) { const C = MER_SK.CAL;
  if (o.vista === 'fuera') { put_(3000, () => { const s = PS(3000), c = PJ(0, -700, 3000); ctx.fillStyle = 'rgb(224,206,176)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 1100 * s, 720 * s, 0, PI * .92, PI * 2.08); ctx.fill();
      ctx.fillStyle = 'rgb(196,170,136)'; ctx.fillRect(c[0] - 900 * s, c[1], 1800 * s, 700 * s); for (const sx of [-1, 1]) { const e = PJ(sx * 420, -560, 2990); ctx.fillStyle = 'rgb(40,24,20)'; ctx.beginPath(); ctx.ellipse(e[0], e[1], 230 * s, 190 * s, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,200,110,.8)'; ctx.beginPath(); ctx.ellipse(e[0], e[1] + 30 * s, 150 * s, 110 * s, 0, 0, TAU); ctx.fill(); LGT(e[0], e[1], 400 * s, '255,190,100', .35); }
      const d = PJ(0, -150, 2990); ctx.fillStyle = 'rgb(50,30,24)'; ctx.fillRect(d[0] - 140 * s, d[1] - 150 * s, 280 * s, 300 * s); for (let k = 0; k < 8; k++) { ctx.fillStyle = 'rgb(240,228,206)'; ctx.fillRect(d[0] - 700 * s + k * 190 * s, c[1] + 560 * s, 120 * s, 140 * s); } });
    merOndasSK(put_, 'dia', 50); return; }
  /* dentro (con las medidas de E2: CALAVERA_SK; la pared del fondo en z 1200 con las cuencas en x ±380, y −300; techo −520) */
  const Q = merCalSK(), Z = Q.FONDO;
  put_(Z + 40, () => { if (Z - CAM.z < 20) return; const s = PS(Z), a = PJ(-760, -560, Z), b = PJ(760, 0, Z); ctx.fillStyle = 'rgb(214,192,158)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    for (let k = 0; k < 14; k++) { const p = PJ(-700 + hsh(k, 1) * 1400, -40 - hsh(k, 2) * 460, Z); ctx.fillStyle = 'rgba(150,120,90,.35)'; ctx.fillRect(p[0], p[1], (20 + 60 * hsh(k, 3)) * s, 2 * s); }
    for (const sx of [-1, 1]) { const e = PJ(sx * 380, -300, Z), w = 150 * s, h = 112 * s; ctx.fillStyle = 'rgb(150,118,86)'; ctx.beginPath(); ctx.ellipse(e[0], e[1], w + 18 * s, h + 16 * s, 0, 0, TAU); ctx.fill();
      const g = ctx.createLinearGradient(0, e[1] - h, 0, e[1] + h); g.addColorStop(0, 'rgb(150,200,240)'); g.addColorStop(.7, 'rgb(250,226,170)'); g.addColorStop(1, 'rgb(236,190,120)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(e[0], e[1], w, h, 0, 0, TAU); ctx.fill(); LGT(e[0], e[1], 520 * s, '255,226,170', .45); } });
  put_(Z + 30, () => { const P = poly3([[-760, 0, -200], [760, 0, -200], [760, 0, Z], [-760, 0, Z]]); if (P) { ctx.fillStyle = 'rgb(186,150,108)'; ctx.fill(P); }
    for (const sx of [-1, 1]) { const W = poly3([[sx * 640, 0, -200], [sx * 640, -560, -200], [sx * 640, -560, Z], [sx * 640, 0, Z]]); if (W) { ctx.fillStyle = 'rgb(190,166,130)'; ctx.fill(W); } }
    const T = poly3([[-760, -540, -200], [760, -540, -200], [760, -540, Z], [-760, -540, Z]]); if (T) { ctx.fillStyle = 'rgb(150,120,90)'; ctx.fill(T); }
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const sx of [-1, 1]) { const a = PJ(sx * 380 - 120, -300, Z), b = PJ(sx * 380 + 120, -300, Z), c2 = PJ(sx * 200 + 140, 0, 380), d = PJ(sx * 200 - 120, 0, 380);
      ctx.fillStyle = 'rgba(255,226,160,.13)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c2[0], c2[1]); ctx.lineTo(d[0], d[1]); ctx.fill(); } ctx.restore(); });
  const M = Q.MOS; put_(M.z0 - 2, () => box3({ x0: M.x0, x1: M.x1, y0: M.y, y1: 0, z0: M.z0, z1: M.z1 }, { front: [118, 80, 50], top: [160, 116, 74], left: [92, 62, 40], right: [92, 62, 40] }));
  const B = Q.TAB; put_(B.z - 2, () => merTablonFbSK(t, B.x, B.z, B.y, B.ancho, B.alto)); }
/* el tablón de los desaparecidos: carteles clavados con caras de monstruos (uno con cara de no esperárselo) */
function merTablonFbSK(t, x, z, yc = -200, an = 520, al = 280) { if (z - CAM.z < 20) return; const s = PS(z), a = PJ(x - an / 2, yc - al / 2, z), b = PJ(x + an / 2, yc + al / 2, z); ctx.fillStyle = 'rgb(130,92,58)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  for (let k = 0; k < 6; k++) { const cx = x - an * .33 + (k % 3) * an * .33, cy = yc + (k < 3 ? -al * .24 : al * .24), p = PJ(cx - an * .13, cy - al * .2, z - 1), q = PJ(cx + an * .13, cy + al * .2, z - 1), w = q[0] - p[0], h = q[1] - p[1], r = hsh(k, 3) - .5;
    ctx.save(); ctx.translate(p[0] + w / 2, p[1] + h / 2); ctx.rotate(r * .12); ctx.fillStyle = 'rgb(236,222,186)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(70,40,30)'; ctx.fillRect(-w * .38, -h * .44, w * .76, h * .1);
    const col = ['rgb(120,150,80)', 'rgb(160,90,60)', 'rgb(90,110,160)', 'rgb(170,140,70)', 'rgb(130,90,140)', 'rgb(100,130,120)'][k]; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, h * .06, w * .26, h * .24, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#111'; const sor = k === 4; for (const e of [-1, 1]) { ctx.beginPath(); ctx.arc(e * w * .1, 0, (sor ? .07 : .035) * w, 0, TAU); ctx.fill(); } if (sor) { ctx.beginPath(); ctx.ellipse(0, h * .17, w * .05, h * .07, 0, 0, TAU); ctx.fill(); } else ctx.fillRect(-w * .08, h * .15, w * .16, Math.max(1, h * .02));
    ctx.fillStyle = 'rgb(180,40,30)'; ctx.fillRect(-w / 2 + w * .04, -h / 2 + h * .04, w * .08, h * .08); ctx.restore(); } }
/* el campamento de respaldo: la hoguera, cactus, las bolas de la caravana en círculo y tiendas pequeñas */
function merCampFbSK(put_, t, o) { const C = MER_SK.CAMP, [fx, fz] = C.FUEGO, nn = o.hora === 'dia' || o.hora === 'tarde' ? 0 : 1;
  put_(fz, () => { if (fz - CAM.z < 20) return; const s = PS(fz), p = PJ(fx, 0, fz); ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(p[0] - 50 * s, p[1] - 10 * s, 100 * s, 12 * s);
    for (let k = 0; k < 7; k++) { const h = (60 + 40 * Math.sin(t * 9 + k * 2)) * (1 - Math.abs(k - 3) / 4), x = fx - 36 + k * 12, a = PJ(x, -h, fz); ctx.fillStyle = k % 2 ? 'rgb(255,200,80)' : 'rgb(250,120,40)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + 10 * s, p[1] - 8 * s); ctx.lineTo(a[0] - 10 * s, p[1] - 8 * s); ctx.fill(); }
    LGF(p[0], p[1] - 40 * s, 160 * s, '255,180,90', nn ? .6 : .25); if (nn) LGT(p[0], p[1] - 40 * s, 900 * s, '255,150,70', .5 + .08 * Math.sin(t * 11)); });
  for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + .3, x = fx + Math.cos(a) * 900, z = fz + 600 + Math.sin(a) * 500; if (Math.abs(x - C.CACTUS[0]) < 200 && Math.abs(z - C.CACTUS[1]) < 300) continue; merBolaSK(put_, t, x, z, { r: 90, rueda: 0, noche: nn }); }
  for (const [x, z, h] of [[-1200, 2600, 260], [1500, 3000, 330], [-2400, 4200, 300], [2600, 2200, 220]]) merCactusSK(put_, t, x, z, { h, noche: nn });
  if (typeof campamentoSK !== 'function') merCactusSK(put_, t, C.CACTUS[0], C.CACTUS[1], { h: 230, noche: nn, rama: o.rama, puas: o.puas });
  for (const [x, z] of [[-900, 2000], [700, 2300]]) put_(z, () => { const a = PJ(x - 120, 0, z), b = PJ(x, -140, z), c = PJ(x + 120, 0, z); ctx.fillStyle = 'rgb(120,90,90)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.fill(); ctx.fillStyle = 'rgba(255,170,90,.25)'; ctx.fill(); }); }
/* un cactus de brazos (saguaro): o.h; o.rama (t0): la rama derecha se corta limpia y cae; o.puas (t0): suelta las púas; o.noche */
function merCactusSK(put_, t, x, z, o = {}) { put_(z, () => { if (z - CAM.z < 20) return; const s = PS(z), h = o.h || 220, n = o.noche, C0 = n ? 'rgb(40,80,70)' : 'rgb(80,140,70)', C1 = n ? 'rgb(24,50,50)' : 'rgb(50,96,50)', C2 = n ? 'rgb(90,130,110)' : 'rgb(140,200,110)';
  const tubo = (pts, r) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [w, c] of [[r * 2, C1], [r * 1.6, C0], [r * .5, C2]]) { ctx.strokeStyle = c; ctx.lineWidth = Math.max(1 / U, w * s); ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(q[0] - (c === C2 ? r * .35 : 0), -q[1], q[2] ?? z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); } ctx.lineCap = 'butt'; };
  tubo([[x, 0], [x, h]], 22); tubo([[x - 16, h * .45], [x - 60, h * .45], [x - 60, h * .78]], 13);
  const ra = o.rama != null ? t - o.rama : -1, cut = ra >= 0;
  if (!cut) tubo([[x + 16, h * .55], [x + 62, h * .55], [x + 62, h * .9]], 13);
  else { tubo([[x + 16, h * .55], [x + 40, h * .55]], 13); const u = Math.min(ra, 1.2), dx = 30 + u * 60, dy = Math.max(-h * .55 + 14, -490 * u * u + 40 * u), rot = Math.min(1.45, u * 2.6);
    ctx.save(); const c = PJ(x + 62 + dx * .3, -(h * .7 + dy), z - 2); ctx.translate(c[0], c[1]); ctx.rotate(rot); ctx.translate(-c[0], -c[1]); tubo([[x + 46 + dx * .3, h * .55 + dy], [x + 62 + dx * .3, h * .55 + dy], [x + 62 + dx * .3, h * .9 + dy]], 13); ctx.restore();
    if (ra < .3) { const p = PJ(x + 42, -h * .55, z - 3); ctx.fillStyle = `rgba(255,255,230,${1 - ra / .3})`; ctx.fillRect(p[0] - 2 * s, p[1] - 16 * s, 4 * s, 32 * s); } }
  /* las púas: rayitas claras, y las que salen volando hacia SKI (o.puas) */
  ctx.strokeStyle = n ? 'rgba(200,220,210,.6)' : 'rgba(250,246,220,.8)'; ctx.lineWidth = Math.max(1 / U, 1.4 * s); for (let k = 0; k < 18; k++) { const yy = 20 + k * (h - 30) / 18, sd = k % 2 ? 1 : -1, p = PJ(x + sd * 22, -yy, z - 1); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + sd * 6 * s, p[1] - 3 * s); ctx.stroke(); }
  const pT = o.puas && typeof o.puas === 'object' ? o.puas.t : o.puas; if (pT != null && t >= pT && t < pT + .6) { const u = (t - pT) / .6; for (let k = 0; k < 16; k++) { const a = PI + (hsh(k, 8) - .5) * 1.1, d = 30 + u * (160 + 80 * hsh(k, 9)), p = PJ(x - 20 + Math.cos(a) * d, -(h * .5 + Math.sin(a) * d * .5), z - 4);
      ctx.strokeStyle = 'rgba(250,246,220,.95)'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 8 * s, p[1]); ctx.stroke(); } } }); }
/* una bola de la caravana (cántaros envueltos en barro): o.r (radio en cm), o.rueda (cm rodados: gira), o.var, o.rota (cáscara abierta) */
function merBolaSK(put_, t, x, z, o = {}) { if (typeof rep3BolaSK === 'function') return rep3BolaSK(put_, t, x, o.y || 0, z, { r: clamp(Math.round((o.r || 110) / (typeof REP_CELL_SK !== 'undefined' ? REP_CELL_SK : 5)), 6, 30), giro: o.rueda != null ? o.rueda / (o.r || 110) : undefined, semilla: o.semilla, luz: o.luz });
  const r = o.r || 110;
  put_(z + 1, () => { if (z - CAM.z < 20) return; const s = PS(z), c = PJ(x, -r - (o.y || 0), z), R = r * s, n = o.noche, rot = (o.rueda || 0) / r;
    ctx.fillStyle = n ? 'rgba(10,10,30,.35)' : 'rgba(110,60,30,.3)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + R, R * 1.05, R * .18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = n ? 'rgb(90,74,80)' : 'rgb(170,116,70)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill();
    ctx.fillStyle = n ? 'rgb(120,100,104)' : 'rgb(206,150,96)'; ctx.beginPath(); ctx.arc(c[0] - R * .2, c[1] - R * .2, R * .72, 0, TAU); ctx.fill();
    ctx.strokeStyle = n ? 'rgba(40,30,40,.6)' : 'rgba(110,70,40,.7)'; ctx.lineWidth = Math.max(1 / U, 4 * s); for (let k = 0; k < 3; k++) { const a = rot + k * PI / 3; ctx.beginPath(); ctx.ellipse(c[0], c[1], R * Math.abs(Math.cos(a)) + .5, R, 0, 0, TAU); ctx.stroke(); }
    ctx.strokeStyle = n ? 'rgba(160,140,130,.5)' : 'rgba(250,220,170,.6)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * .85, -2.6, -1.6); ctx.stroke(); }); }

/* =====================================================================
   LA UTILERÍA: las espadas de Tenazas (las de K1 si existen), Ganga suelta, la espada vieja girando, las gotas, el papelito; la aleta.
   ===================================================================== */
/* una espada en el mundo, con la empuñadura en (x, y = alto en cm, z) y la hoja hacia ang (0 = hacia arriba, positivo = a la derecha).
   tipo: 'partecielos' (enorme, dorada, con gemas) | 'lamento' (negra y curva) | 'sinnombre' (sencilla y seria) | 'ganga' (oxidada, torcida,
   mella, lazo rosa; o.doblez) | 'vieja' (la de SKI). o.k (escala), o.brillo (0…1: destello de feria), o.hunde (cm bajo la arena). */
const MER_ESP_K_SK = { partecielos: 'partecieloSK', lamento: 'lamentoSK', sinnombre: 'sinNombreSK', ganga: 'gangaSK', vieja: 'espadaViejaSK' };
function merEspadaSK(put_, t, tipo, x, y, z, o = {}) {
  if ((tipo === 'vieja' || tipo === 'ganga') && typeof espadaViejaSK === 'function' && (!o.respaldo || o.clavada)) { try { const tp = tipo === 'ganga' ? 'ganga' : 'normal';
    return o.clavada ? espadaViejaSK(put_, t, x, 0, z, { tipo: tp, clavada: true, ang: o.angClav ?? .3, hunde: o.hunde, doblez: o.doblez, k: o.k, luz: o.luz })
      : espadaViejaSK(put_, t, x, y, z, { tipo: tp, ang: (o.ang || 0) + PI, doblez: o.doblez, k: o.k, luz: o.luz, zs: o.zs, estela: o.estela }); } catch (e) { } }
  const fk = MER_ESP_K_SK[tipo] && tipo !== 'vieja' ? MER_ESP_K_SK[tipo] : null, F = fk && typeof globalThis[fk] === 'function' ? globalThis[fk] : null;
  if (F && !o.respaldo) { try { return F(put_, t, x, y, z, { ...o, giro: o.ang }); } catch (e) { } }
  if (tipo === 'vieja' && typeof espadaVuelaSK === 'function' && !o.hunde && !o.respaldo) return espadaVuelaSK(put_, t, x, y, z, { giro: (o.ang || 0) - PI / 2, k: o.k, zs: o.zs });
  put_(o.zs ?? z - .4, () => { if (z - CAM.z < 15) return; const s = PS(z) * (o.k || 1), p = PJ(x, -y, z), a = o.ang || 0, L = { partecielos: 150, lamento: 118, sinnombre: 104, ganga: 92, vieja: 96 }[tipo] || 100;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); const hu = o.hunde ? clamp(o.hunde / L) : 0; if (hu > 0) { ctx.beginPath(); ctx.rect(-80 * s, -400 * s, 160 * s, 400 * s); ctx.clip(); ctx.translate(0, hu * L * s); }
    const hoja = (w, c1, c2, curva = 0, dob = 0) => { ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(-w * s, -8 * s); for (let k = 0; k <= 10; k++) { const u = k / 10, bx = curva * u * u * 30 + dob * Math.pow(u, 2) * 34; ctx.lineTo((bx - w * (1 - u * .85)) * s, -(8 + u * L) * s); }
      for (let k = 10; k >= 0; k--) { const u = k / 10, bx = curva * u * u * 30 + dob * Math.pow(u, 2) * 34; ctx.lineTo((bx + w * (1 - u * .85)) * s, -(8 + u * L) * s); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = c2; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); for (let k = 0; k <= 10; k++) { const u = k / 10, bx = curva * u * u * 30 + dob * Math.pow(u, 2) * 34; ctx[k ? 'lineTo' : 'moveTo']((bx - w * .2) * s, -(8 + u * L * .96) * s); } ctx.stroke(); };
    if (tipo === 'partecielos') { hoja(9, 'rgb(250,214,96)', 'rgb(255,250,210)'); ctx.fillStyle = 'rgb(200,150,40)'; ctx.fillRect(-26 * s, -10 * s, 52 * s, 8 * s); for (const [gx, gc] of [[-18, 'rgb(220,40,60)'], [0, 'rgb(60,200,120)'], [18, 'rgb(70,120,240)']]) { ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(gx * s, -6 * s, 4 * s, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgb(120,40,60)'; ctx.fillRect(-4 * s, -2 * s, 8 * s, 26 * s); ctx.fillStyle = 'rgb(250,214,96)'; ctx.beginPath(); ctx.arc(0, 26 * s, 6 * s, 0, TAU); ctx.fill(); }
    else if (tipo === 'lamento') { hoja(6, 'rgb(36,30,44)', 'rgb(120,110,150)', 1); ctx.fillStyle = 'rgb(60,50,70)'; ctx.fillRect(-16 * s, -9 * s, 32 * s, 5 * s); ctx.fillStyle = 'rgb(30,26,34)'; ctx.fillRect(-3.5 * s, -4 * s, 7 * s, 24 * s); ctx.fillStyle = 'rgb(150,40,60)'; ctx.beginPath(); ctx.arc(0, 22 * s, 5 * s, 0, TAU); ctx.fill(); }
    else if (tipo === 'sinnombre' || tipo === 'vieja') { hoja(5, 'rgb(186,192,204)', 'rgb(240,244,250)'); ctx.fillStyle = tipo === 'vieja' ? 'rgb(200,152,78)' : 'rgb(90,90,100)'; ctx.fillRect(-14 * s, -9 * s, 28 * s, 5 * s); ctx.fillStyle = 'rgb(86,58,38)'; ctx.fillRect(-3.5 * s, -4 * s, 7 * s, 22 * s); }
    else { /* ganga: oxidada, torcida, con mella y lazo rosa */ const d = .25 + (o.doblez || 0); hoja(5.5, 'rgb(150,96,60)', 'rgb(200,150,110)', 0, d);
      const mu = .55, mx = d * mu * mu * 34 + 5.5 * (1 - mu * .85); ctx.fillStyle = 'rgb(40,24,20)'; ctx.beginPath(); ctx.arc(mx * s, -(8 + mu * L) * s, 3 * s, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(110,60,34,.7)'; for (let k = 0; k < 6; k++) { const u = .15 + k * .13, bx = d * u * u * 34; ctx.fillRect((bx - 3 + hsh(k, 2) * 4) * s, -(8 + u * L) * s, 3 * s, 4 * s); }
      ctx.fillStyle = 'rgb(130,110,90)'; ctx.fillRect(-13 * s, -9 * s, 26 * s, 5 * s); ctx.fillStyle = 'rgb(96,64,42)'; ctx.fillRect(-3.5 * s, -4 * s, 7 * s, 22 * s);
      const fl = Math.sin(t * 7 + x * .01), fl2 = Math.sin(t * 9 + 1); ctx.fillStyle = 'rgb(246,130,170)'; ctx.beginPath(); ctx.ellipse(-6 * s, 4 * s, 6 * s, 3.5 * s, -.5, 0, TAU); ctx.ellipse(6 * s, 4 * s, 6 * s, 3.5 * s, .5, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgb(246,130,170)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.moveTo(0, 5 * s); ctx.quadraticCurveTo((8 + fl * 6) * s, 16 * s, (14 + fl2 * 8) * s, 26 * s); ctx.moveTo(0, 5 * s); ctx.quadraticCurveTo((-4 + fl2 * 5) * s, 18 * s, (2 + fl * 7) * s, 28 * s); ctx.stroke(); }
    ctx.restore();
    if (o.brillo > 0) { const q = PJ(x + Math.sin(a) * L * .7 * (o.k || 1), -y - Math.cos(a) * L * .7 * (o.k || 1), z - 1); LGF(q[0], q[1], 120 * s, tipo === 'partecielos' ? '255,230,140' : '230,240,255', .5 * o.brillo);
      ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(t * 2); ctx.fillStyle = `rgba(255,255,240,${o.brillo})`; for (let k = 0; k < 4; k++) { ctx.rotate(PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(3 * s, 18 * s * o.brillo); ctx.lineTo(-3 * s, 18 * s * o.brillo); ctx.fill(); } ctx.restore(); } }); }
/* las gotas: frascos pequeños de agua azul (las de K1 si existen) */
function merGotaSK(put_, t, x, y, z, o = {}) { if (typeof gotasSK === 'function') return gotasSK(put_, t, x, y, z, o);
  put_(o.zs ?? z - .5, () => { if (z - CAM.z < 15) return; const s = PS(z) * (o.k || 1), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(120,84,52)'; ctx.fillRect(p[0] - 2.5 * s, p[1] - 15 * s, 5 * s, 3 * s);
    ctx.fillStyle = 'rgba(200,230,240,.9)'; ctx.fillRect(p[0] - 2 * s, p[1] - 12 * s, 4 * s, 3 * s); ctx.fillStyle = 'rgb(70,150,230)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4.5 * s, 5 * s, 5 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(220,245,255,.95)'; ctx.fillRect(p[0] - 3 * s, p[1] - 7 * s, 1.6 * s, 2.5 * s); if (o.brillo !== false) LGF(p[0], p[1] - 5 * s, 22 * s, '140,200,255', .3); }); }
/* el papelito de garantía (o.arruga 0…1, o.giro) */
function merPapelitoSK(put_, t, x, y, z, o = {}) { if (typeof papelitoSK === 'function') return papelitoSK(put_, t, x, y, z, o);
  put_(o.zs ?? z - .5, () => { if (z - CAM.z < 15) return; const s = PS(z) * (o.k || 1), p = PJ(x, -y, z), ar = o.arruga || 0; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.giro || -.15); ctx.scale(1 - ar * .6, 1 - ar * .5);
    ctx.fillStyle = 'rgb(246,238,214)'; ctx.fillRect(-9 * s, -12 * s, 18 * s, 24 * s); ctx.fillStyle = 'rgb(150,130,100)'; for (let k = 0; k < 4; k++) ctx.fillRect(-6 * s, (-8 + k * 5) * s, (k === 3 ? 6 : 12) * s, 1.2 * s); ctx.fillStyle = 'rgb(200,60,60)'; ctx.beginPath(); ctx.arc(4 * s, 8 * s, 2.5 * s, 0, TAU); ctx.fill(); ctx.restore(); }); }

/* LA ALETA de la Vieja: la de K2 (aletaSK) si existe; si no, una aleta dorsal enorme, gris parda, con muescas, percebes de piedra y una cicatriz,
   que corta la arena: estela en V, surco y polvo. x, z = la base de la aleta (en el suelo); o.asoma (0…1), o.dir (hacia dónde va), o.k (escala; alto 420 cm),
   o.rastro = función tt → [x, z] (la trayectoria, para pintar la estela de lo ya recorrido) */
function merAletaSK(put_, t, x, z, o = {}) {
  if (typeof aletaSK === 'function' && !o.respaldo) { try { return aletaSK(put_, t, x, z, o); } catch (e) { } }
  const k = o.k || 1, as = o.asoma ?? 1, dir = o.dir || -1, hA = 420 * k * as;
  /* la estela: los puntos de antes (tt − i·0,12) */
  if (o.rastro) put_(z + 30, () => { const P = []; for (let i = 0; i < 26; i++) { const q = o.rastro(t - i * .12); if (q) P.push(q); } if (P.length < 2) return;
    for (const [lado, col, an] of [[1, 'rgba(255,236,196,.55)', 90], [-1, 'rgba(150,96,56,.4)', 70], [0, 'rgba(176,118,70,.35)', 30]]) { ctx.strokeStyle = col; ctx.lineCap = 'round';
      for (let i = 1; i < P.length; i++) { const [xa, za] = P[i - 1], [xb, zb] = P[i]; if (Math.min(za, zb) - CAM.z < 30) continue; const f = i / P.length, ab = PJ(xa, 0, za + lado * an * (.4 + f)), bb = PJ(xb, 0, zb + lado * an * (.4 + f));
        ctx.lineWidth = Math.max(1 / U, (lado ? 16 : 40) * PS(za) * (1 - f) * k); ctx.globalAlpha = (1 - f) * as; ctx.beginPath(); ctx.moveTo(ab[0], ab[1]); ctx.lineTo(bb[0], bb[1]); ctx.stroke(); } }
    ctx.globalAlpha = 1; ctx.lineCap = 'butt'; });
  if (as < .01) return;
  put_(z, () => { if (z - CAM.z < 30) return; const s = PS(z), F = PJ(x + dir * 170 * k, 0, z), B = PJ(x - dir * 210 * k, 0, z), T = PJ(x - dir * 250 * k, -hA, z), cF = PJ(x + dir * 40 * k, -hA * .9, z), cB = PJ(x - dir * 110 * k, -hA * .3, z);
    const b0 = B, b1 = F, tp = T;
    const forma = () => { ctx.beginPath(); ctx.moveTo(F[0], F[1] + 3 * s); ctx.quadraticCurveTo(cF[0], cF[1], T[0], T[1]); ctx.quadraticCurveTo(cB[0], cB[1], B[0], B[1] + 3 * s); ctx.closePath(); };
    const g = ctx.createLinearGradient(F[0], 0, B[0], 0); g.addColorStop(0, 'rgb(122,104,96)'); g.addColorStop(.45, 'rgb(86,72,70)'); g.addColorStop(1, 'rgb(54,44,48)'); ctx.fillStyle = g; forma(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,170,150,.7)'; ctx.lineWidth = Math.max(1 / U, 3 * s * k); ctx.beginPath(); ctx.moveTo(F[0], F[1]); ctx.quadraticCurveTo(cF[0], cF[1], T[0], T[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,22,26,.9)'; ctx.lineWidth = Math.max(1 / U, 2.5 * s * k); forma(); ctx.stroke();
    /* muescas del borde de atrás, una cicatriz y percebes de piedra */
    ctx.fillStyle = 'rgb(240,200,150)'; for (const u of [.4, .66]) { const p = [lerp(lerp(B[0], cB[0], u), lerp(cB[0], T[0], u), u), lerp(lerp(B[1], cB[1], u), lerp(cB[1], T[1], u), u)]; ctx.beginPath(); ctx.moveTo(p[0] - dir * 3 * s, p[1]); ctx.lineTo(p[0] + dir * 12 * s * k, p[1] + 6 * s); ctx.lineTo(p[0] - dir * 3 * s, p[1] + 14 * s * k); ctx.fill(); }
    ctx.strokeStyle = 'rgb(170,150,140)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); const c0 = PJ(x - dir * 80 * k, -hA * .45, z), c1 = PJ(x + dir * 30 * k, -hA * .25, z); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.stroke();
    for (let i = 0; i < 9; i++) { const u = hsh(i, 4), v = hsh(i, 5) * .5, p = PJ(x - dir * (180 - u * 200) * k, -hA * v, z - 1), r = (4 + 5 * hsh(i, 6)) * s * k; ctx.fillStyle = 'rgb(200,190,170)'; ctx.beginPath(); ctx.arc(p[0], p[1], r, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(110,100,90)'; ctx.fillRect(p[0] - r * .3, p[1] - r * .6, r * .6, r * .3); }
    /* la arena que se abre delante (la proa) y el reborde */
    ctx.fillStyle = 'rgb(240,206,150)'; for (let i = 0; i < 26; i++) { const per = .5 + hsh(i, 1) * .4, u = ((t + hsh(i, 2) * per) % per) / per, xx = x + dir * (190 + u * 160 * hsh(i, 3)) * k, yy = -u * (90 + 80 * hsh(i, 4)) * k + u * u * 150 * k, p = PJ(xx, Math.min(0, yy), z - 4 + (hsh(i, 5) - .5) * 60), r = Math.max(1.2, 6 * s * k * (1 - u));
      ctx.globalAlpha = .85 * (1 - u) * as; ctx.fillRect(p[0], p[1], r, r); } ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgb(226,176,110)'; ctx.beginPath(); ctx.ellipse(lerp(b0[0], b1[0], .5), b0[1], Math.abs(b1[0] - b0[0]) * .7, 14 * s * k, 0, PI, TAU); ctx.fill(); }); }

/* =====================================================================
   LOS GOLPES CON PESO (cómicos): el destello, la estrella de cómic, lo que salta (arena, chispas, astillas, papel) y la onomatopeya pegada al mundo
   G = [t, tipo, x, y, z, texto, fuerza, alfa] · tipo: arena, metal, madera, papel, gota, cactus
   ===================================================================== */
function merOnoSK(s, t, t0, x, y, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y + a * 16), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 170 * (o.k ?? 1))), Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.1);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#2a1610'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
const MER_GOLPE_COL_SK = { arena: '#ffe0a0', metal: '#fff2c0', madera: '#ffcf8a', papel: '#fff6e0', gota: '#bfe6ff', cactus: '#d8f0a0', golpe: '#ffd25a' };
function merGolpeSK(t, G) { const [t0, tipo, x, y, z, txt, f] = G, a = t - t0; if (a < 0 || a > .9 || z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z);
  ctx.save(); ctx.lineCap = 'round';
  if (tipo === 'metal' || tipo === 'madera' || tipo === 'golpe') { if (a < .14) { const R = (9 + 15 * clamp(a / .05)) * s * (1 + .6 * f), n = 10; ctx.beginPath();
      for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * TAU + t0 * 5, r = (i % 2 ? .42 : 1) * R * (i % 2 ? 1 : .8 + .4 * hsh(i, t0)); ctx[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); } ctx.closePath();
      ctx.fillStyle = '#2a1610'; ctx.fill(); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(.82, .82); ctx.translate(-p[0], -p[1]); ctx.fillStyle = tipo === 'metal' ? '#fff6d6' : '#ffd25a'; ctx.fill(); ctx.restore();
      LGF(p[0], p[1], 70 * s * (1 + f), '255,236,190', .5 * (1 - a / .14)); }
    const e = clamp(a / .28); if (e < 1) for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + t0 * 3, r0 = (14 + e * 30) * s, r1 = r0 + (8 + 10 * hsh(i, t0)) * s * (1 - e * .5);
      ctx.strokeStyle = `rgba(255,248,220,${1 - e})`; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * r1, p[1] + Math.sin(an) * r1); ctx.stroke(); } }
  { const n = tipo === 'arena' ? 34 : tipo === 'gota' ? 8 : 12, cell = Math.max(1, Math.round(2.6 * s * U * 1.3)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const an = -PI / 2 + (hsh(i, t0 * 7) - .5) * (tipo === 'arena' ? 2.6 : 2.4), v = (120 + 260 * hsh(i, t0 * 3)) * (.6 + f), tt = Math.min(a, .9), gk = tipo === 'arena' ? 420 : 490;
      const q = toPx(PJ(x + Math.cos(an) * v * tt * .6, -(y + Math.max(-y, -Math.sin(an) * v * tt - gk * tt * tt)), z - 3)); if (a > .8) continue;
      ctx.fillStyle = tipo === 'arena' ? (i % 3 ? '#f2c886' : '#fff0cc') : tipo === 'madera' ? (i % 2 ? '#a0703c' : '#e8c890') : tipo === 'papel' ? (i % 2 ? '#f4ead0' : '#c8b890') : tipo === 'gota' ? (i % 2 ? '#bfe6ff' : '#ffffff') : tipo === 'cactus' ? (i % 2 ? '#8ccf6e' : '#f4f0d0') : (i % 2 ? '#fff6c0' : '#ffffff');
      ctx.globalAlpha = clamp(1 - a / .8); ctx.fillRect(Math.round(q[0] / cell) * cell, Math.round(q[1] / cell) * cell, cell, cell); } ctx.restore(); }
  ctx.restore(); T0();
  merOnoSK(txt, t, t0 + .02, x, y + (G[8] ?? 34), z, { col: MER_GOLPE_COL_SK[tipo], k: .9 + f * .6, rot: (hsh(t0, 2) - .5) * .4, dur: .55 + .35 * f, a: G[7] ?? 1 }); }
/* el polvo de arena que se queda flotando (una nube que se abre y cae): t0, x, z, o.r, o.n */
function merPolvoSK(put_, t, t0, x, z, o = {}) { const a = t - t0, dur = o.dur ?? 1.6; if (a < 0 || a > dur) return; put_(z - 2, () => { if (z - CAM.z < 20) return; const s = PS(z), n = o.n ?? 14, r = o.r ?? 120;
  for (let i = 0; i < n; i++) { const an = (hsh(i, 11 + t0) - .5) * PI * .9 - PI / 2, d = r * (.3 + .7 * hsh(i, 12)) * (1 - Math.exp(-a * 3)), p = PJ(x + Math.sin(an) * d * 1.4, -(30 + Math.abs(Math.cos(an)) * d * .6 - a * 18), z + (hsh(i, 13) - .5) * 40), rr = (20 + 30 * hsh(i, 14)) * s * (.6 + a * .6) * (o.rr ?? 1);
    ctx.fillStyle = `rgba(${o.col || '246,214,160'},${(o.a ?? .5) * (1 - a / dur)})`; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, TAU); ctx.fill(); } }); }
/* el velo de pantalla (negro, blanco o calor) */
function merVeloSK(a, col = '0,0,0') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* las rayas de velocidad del montaje (pantalla) */
function merRayasSK(t, k = 1, col = '255,240,200') { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 26; i++) { const y = H * hsh(i, 3), x = ((hsh(i, 4) * W * 2 - t * W * (1.5 + hsh(i, 5))) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, w = W * (.08 + .1 * hsh(i, 6));
    ctx.fillStyle = `rgba(${col},${.25 * k})`; ctx.fillRect(x, y, w, Math.max(1, H / 360)); } ctx.restore(); T0(); }
/* la calima: el aire que tiembla sobre la arena caliente (bandas suaves que suben) */
function merCalimaSK(t, k = 1) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) { const y = ((H * (1 - hsh(i, 7)) - t * H * .03 * (1 + hsh(i, 8))) % H + H) % H, g = ctx.createLinearGradient(0, y - H * .04, 0, y + H * .04); g.addColorStop(0, 'rgba(255,248,230,0)'); g.addColorStop(.5, `rgba(255,248,230,${.06 * k})`); g.addColorStop(1, 'rgba(255,248,230,0)');
    ctx.fillStyle = g; ctx.fillRect(0, y - H * .04, W, H * .08); } ctx.restore(); T0(); }

/* =====================================================================
   1 · ATERRIZAJE EN LAS DUNAS (SKDUN)
   La duna (respaldo; la de E1 si publica DUNAS_SK.LADERA): una cresta a lo largo de x con la cara de sotavento hacia la cámara: cresta en
   z = ZC (HC de alto), pie en z = ZF; se acaba hacia XR y a la derecha se ve el llano hasta el horizonte (allí, lejos, las costillas). SKI se
   clava en la cresta y rueda hacia la cámara como una croqueta. La espada se clava en ESP; la aleta viene del llano de la derecha.
   ===================================================================== */
const MER_DUNA_SK = { ZC: 2600, ZF: 1500, HC: 520, XL: -7000, XR: 1300, SKI0: [-260, 2600], PIE: [-200, 1430], ESP: [430, 1120], BRUSCA: [-520, 1420], PLIEGO: [130, 1360],
  VAN: [1150, 780], ALETA: [[0, 7400, 12000], [2.4, 3000, 5200], [5.8, 470, 1230], [7.2, 2600, 1500], [10, 8200, 5200]], COSTILLAS: [9000, 52000, 2.4] };
/* con E1: la ladera de verdad (DUN_LADERA_SK, dunLaderaSK, dunAlturaSK 'ladera') */
function merDunaE1SK() { const D = MER_DUNA_SK; if (D.E1 != null) return D.E1; D.E1 = typeof DUN_LADERA_SK !== 'undefined' && typeof dunLaderaSK === 'function' && typeof dunasSK === 'function';
  if (D.E1) { const Q = DUN_LADERA_SK; D.SKI0 = [Q.CRESTA[0], Q.CRESTA[1]]; D.ZC = Q.CRESTA[1]; D.HC = Q.CRESTA[2]; D.PIE = Q.PIE.slice(); D.ESP = Q.ESPADA.slice(); D.BRUSCA = Q.BRUSCA.slice(); D.PLIEGO = Q.PLIEGO.slice(); }
  return D.E1; }
function merAltoDunaSK(x, z) { const D = MER_DUNA_SK; let h; if (merDunaE1SK()) return dunAlturaSK(x, z, 'ladera');
  if (typeof DUNAS_SK !== 'undefined' && DUNAS_SK && typeof DUNAS_SK.alto === 'function') { try { return DUNAS_SK.alto(x, z); } catch (e) { } }
  if (z <= D.ZF) h = 0; else if (z <= D.ZC) h = D.HC * Math.pow((z - D.ZF) / (D.ZC - D.ZF), 1.3); else h = D.HC * (1 - sm((z - D.ZC) / 2800));
  const tp = 1 - sm((x - (D.XR - 1100)) / 1100), tl = sm((x - D.XL) / 1500); return h * tp * tl * (1 + .05 * Math.sin(x * .0011 + 1)); }
/* la duna de respaldo: rebanadas en z de lejos a cerca, cada una rellena de su perfil al suelo (en la lista, con su z) */
function merDunaFbSK(put_, t) { if (merDecoE_SK('dunas')) return; const D = MER_DUNA_SK, Z = [];
  for (let z = D.ZC + 2800; z > D.ZC; z -= 140) Z.push(z); for (let k = 0; k <= 30; k++) Z.push(D.ZC - (D.ZC - D.ZF) * (k / 30));
  for (let i = 0; i < Z.length; i++) { const z = Z[i], z2 = Z[i + 1] ?? z - 40; put_(z + 2, () => { if (z - CAM.z < 30) return; const P = new Path2D(); let first = true;
    for (let x = D.XL; x <= D.XR + 60; x += 90) { const p = PJ(x, -merAltoDunaSK(x, z), z); if (first) { P.moveTo(p[0], PJ(x, 0, z)[1]); first = false; } P.lineTo(p[0], p[1]); }
    const e = PJ(D.XR + 60, 0, z); P.lineTo(e[0], e[1]); P.closePath();
    const slip = z <= D.ZC, u = slip ? (z - D.ZF) / (D.ZC - D.ZF) : 1, col = slip ? mixc([226, 160, 92], [252, 214, 150], Math.pow(u, .7)) : mixc([255, 234, 186], [246, 214, 160], (z - D.ZC) / 2800);
    ctx.fillStyle = cssc(col); ctx.fill(P);
    /* el filo de la cresta, brillante; y las ondas (rizos más oscuros) en algunas rebanadas */
    if (z === D.ZC || (slip && i % 4 === 0)) { ctx.strokeStyle = z === D.ZC ? 'rgba(255,250,232,.9)' : 'rgba(170,104,56,.22)'; ctx.lineWidth = Math.max(1 / U, (z === D.ZC ? 5 : 3) * PS(z)); ctx.beginPath(); let f = true;
      for (let x = D.XL; x <= D.XR - 200; x += 90) { const p = PJ(x, -merAltoDunaSK(x, z) + (slip ? Math.sin(x * .02 + i) * 3 : 0), z); f ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); f = false; } ctx.stroke(); } }); } }
/* dónde está SKI (una sola función de t para todos los planos) → { x, y, z, rot, anim, i, dir, expr, espada, vista } */
function merSkiDunaSK(t) { const S = SKDUN, D = MER_DUNA_SK, [x0, z0] = D.SKI0, [xp, zp] = D.PIE, hC = merAltoDunaSK(x0, z0);
  if (t < S.cae) { const u = merTSK(t, S.cae - 1.1, S.cae); return { x: x0 - 40 * (1 - u), z: z0, y: hC - 20 + 2600 * Math.pow(1 - u, 2), rot: PI - .2 * (1 - u), anim: 'caida', i: 0, expr: 'alarma', espada: 'normal' }; }
  if (t < S.rueda - .25) { const a = t - S.cae; return { x: x0, z: z0, y: hC - 22 - (a < .12 ? 14 * Math.sin(a / .12 * PI) : 0), rot: PI + .06 * Math.sin(a * 9), anim: a < .5 ? 'caida' : 'correr', i: a < .5 ? 0 : undefined, t0: S.cae + .5, expr: 'alarma', espada: 'normal', planta: 1 }; }
  if (t < S.rueda) { const u = merTSK(t, S.rueda - .25, S.rueda); return { x: x0, z: z0 - 40 * u, y: hC - 22 + 40 * Math.sin(u * PI), rot: lerp(PI, PI * 1.5, sm(u)), anim: 'caida', i: 1, expr: 'dolor', espada: 'normal' }; }
  const tS = S.espada - .4;
  if (t < tS) { const u = merTSK(t, S.rueda, tS), f = u * u * (1.7 - .7 * u), L = D.E1 ? dunLaderaSK(f) : null, x = L ? L[0] : lerp(x0, xp, f), z = L ? L[1] : lerp(z0, zp, f), dist = Math.hypot(xp - x0, zp - z0) * f, ang = dist / 26, med = Math.floor(ang / PI);
    if (merAnimSK('rodarDuna')) return { x, z, y: merAltoDunaSK(x, z), rot: 0, anim: 'rodarDuna', i: Math.floor(ang / (TAU / 8)) % 8, espada: 'normal', rueda: 1, ang };
    const bote = Math.abs(Math.sin(ang)) * 10 * (.4 + u); return { x, z, y: merAltoDunaSK(x, z) + bote, rot: med % 2 ? PI : 0, anim: 'caida', i: 3, dir: 1, expr: med % 3 ? 'dolor' : 'alarma', espada: 'normal', rueda: 1, ang }; }
  /* boca abajo en el pie; la espada sale volando de la vaina en S.espada */
  if (t < S.sacude) { const a = t - tS; return { x: xp + Math.min(a, .2) * 60, z: zp - Math.min(a, .2) * 30, y: (a < .2 ? 6 * Math.sin(a / .2 * PI) : 0), rot: 0, anim: 'caida', i: 3, expr: t < S.brusca + .5 ? 'dolor' : 'parpadeo', espada: t < S.espada ? 'normal' : 'ninguna' }; }
  const X = xp + 12, Z = zp - 6, lev = merTSK(t, S.levanta, S.levanta + 1.0);
  if (t < S.levanta) { const sa = merTSK(t, S.sacude, S.sacude + .6); return { x: X, z: Z, y: 0, rot: 0, anim: 'levantarse', i: sa < 1 ? 0 : 1, expr: merExprSK(t, t < S.vaina ? 'parpadeo' : 'triste'), espada: 'ninguna', sentado: 1 }; }
  if (lev < 1) return { x: X, z: Z, y: 0, rot: 0, anim: 'levantarse', i: lev < .5 ? 1 : 2, expr: 'sarcasmo', espada: 'ninguna' };
  if (t < S.horizonte - .1) return { x: X, z: Z, y: 0, anim: 'reposo', t0: S.levanta, espada: 'ninguna' };
  if (t < S.caminan) return { x: X, z: Z, y: 0, anim: 'reposo', vista: 'espalda', t0: S.horizonte, espada: 'ninguna' };
  const r = merRutaSK(t, [[S.caminan, X, Z], [S.END + 1, X + MER_DUNA_SK.VAN[0], Z + MER_DUNA_SK.VAN[1]]], true); return { x: r.x, z: r.z, y: 0, anim: 'alejarse', vista: 'espalda', t0: S.caminan, espada: 'ninguna' }; }
/* la aleta: trayectoria (tt → [x, z]) y cuánto asoma */
function merAletaDunaSK(tt) { const S = SKDUN, K = MER_DUNA_SK.ALETA, a = tt - S.aleta; if (a < 0 || a > K[K.length - 1][0]) return null;
  let i = 0; while (i < K.length - 2 && a >= K[i + 1][0]) i++; const u = sm((a - K[i][0]) / (K[i + 1][0] - K[i][0])); return [lerp(K[i][1], K[i + 1][1], u), lerp(K[i][2], K[i + 1][2], u)]; }
function sceneDunasSK(t) { merDunaE1SK(); const S = SKDUN, D = MER_DUNA_SK, [xp, zp] = D.PIE, [xs, zs] = D.ESP, [xb, zb] = D.BRUSCA, [xl, zl] = D.PLIEGO;
  /* --- EL TÚNEL: SKI, Brusca y Pliego dando vueltas entre los mundos (antes de S.tunel, quieto: lo que se ve tras el iris de la cabecera) --- */
  if (t < S.cielo) { if (typeof tunelMundosSK === 'function') tunelMundosSK(t, S.tunel, { dur: S.cielo - S.tunel + .05, vel: 1.1 }); else fill('#fff');
    const a = Math.max(0, t - S.tunel), cS = Math.max(2, Math.round(H / 720 * (3.2 + a * .7))), cB = Math.max(2, Math.round(H / 720 * (2.2 + a * .5)));
    try { const cb = elencoCanvas('brusca', { anim: 'reposo', i: Math.floor(a * 6) % 4 }); pxBlit(cb, W * (.64 + .05 * Math.sin(a * 1.7)), H * (.34 + .04 * Math.cos(a * 2.1)) + cb.height * cB * .5, cB, { rot: -a * 2.4 }); } catch (e) { }
    try { if (ELENCO.pliego) { const cp = elencoCanvas('pliego', { anim: 'asustado', i: Math.floor(a * 8) % 2 }); pxBlit(cp, W * (.3 + .04 * Math.cos(a * 1.5)), H * (.32 + .05 * Math.sin(a * 1.8)) + cp.height * cB * .5, cB, { rot: a * 1.9 + 1 }); } } catch (e) { }
    const cs = elencoCanvas('ski', { vista: 'tres4', anim: 'esquiva', i: 2, parches: 'pecho,brazo,hombro', expr: 'alarma' }); pxBlit(cs, W * (.46 + .04 * Math.sin(a * 1.3)), H * (.54 + .03 * Math.cos(a * 1.9)) + cs.height * cS * .45, cS, { rot: a * 3.1 });
    if (typeof tunelMundosSK === 'function') { const fl = merTSK(t, S.cielo - .3, S.cielo); if (fl > 0) fadeTo('#fff', fl); }
    POS.ski = H * .5; return; }
  const K = merSkiDunaSK(t), hC = merAltoDunaSK(D.SKI0[0], D.SKI0[1]);
  /* desde que para al pie, su y es sobre la arena de ese punto (la altura del decorado, no 0) */
  if (t >= S.espada - .4) K.y = (K.y || 0) + merAltoDunaSK(K.x, K.z);
  /* la espada vieja: vuela (tres vueltas) de la cadera a ESP, se clava y la arena se la traga en GLUP */
  const tEs = S.espada, tCl = merSonSK('SKDUN', 'clava', S.clava), tGl = merSonSK('SKDUN', 'glup', S.glup);
  const esp = t < tEs ? null : t < tCl ? (() => { const u = merTSK(t, tEs, tCl); return { x: lerp(xp + 20, xs, u), z: lerp(zp, zs, u), y: lerp(40, 70, u) + 620 * 4 * u * (1 - u), ang: PI + .28 + (1 - u) * 3 * TAU, vuela: 1 }; })()
    : t < tGl + .5 ? { x: xs, z: zs, y: 70 - (t < tCl + .1 ? 14 * Math.sin(merTSK(t, tCl, tCl + .1) * PI) : 0) - 110 * Math.pow(merTSK(t, tGl, tGl + .3), 1.5), ang: PI + .28 + (t < tCl + .35 ? .12 * Math.sin((t - tCl) * 40) * Math.exp(-(t - tCl) * 9) : 0) } : null;
  /* Brusca: cae de pie a su lado; Pliego: de canto, rebota y se abre */
  const tB = merSonSK('SKDUN', 'brusca', S.brusca), tP = merSonSK('SKDUN', 'pliego', S.pliego);
  const brY = t < tB - .7 ? null : t < tB ? 900 * Math.pow(1 - merTSK(t, tB - .7, tB), 2) : 0;
  const plq = t < tP - .7 ? null : t < tP ? { y: 1000 * Math.pow(1 - merTSK(t, tP - .7, tP), 2), rot: PI / 2, anim: 'cerrado' } : t < tP + .55 ? (u => ({ y: 120 * 4 * u * (1 - u), rot: PI / 2 * (1 - u) - u * TAU, anim: 'cerrado' }))(merTSK(t, tP, tP + .55))
    : t < tP + .7 ? { y: 0, rot: 0, anim: 'cerrado' } : { y: 0, rot: 0, anim: t < tP + 1.4 ? 'abrir' : 'reposo', t0: tP + .7 };
  /* la aleta */
  const KAL = D.E1 ? dunAletaClavesSK({ aleta: S.aleta, espada: D.ESP }, 'ladera') : null, AE = KAL ? dunAletaSK(KAL, t, 'ladera') : null,
    AL = KAL ? (AE ? [AE.x, AE.z] : null) : merAletaDunaSK(t), alAs = AE ? AE.k : AL ? merTSK(t, S.aleta, S.aleta + 1) * (1 - merTSK(t, S.vaina - .4, S.vaina + .4)) : 0;
  /* los golpes */
  const GOL = [[S.cae, 'arena', D.SKI0[0], hC, D.SKI0[1] - 20, '¡PUMF!', 1], [tCl, 'arena', xs, 4, zs - 6, '¡CHAS!', .6, 1, 150], [tB, 'arena', xb, 4, zb - 6, 'puf.', .25, .9], [tP, 'madera', xl, 30, zl - 6, '¡TONC!', .5], [tP + .55, 'arena', xl, 4, zl - 6, 'toc.', .2, .9]];
  /* --- los planos --- */
  const C = {
    cielo: tt => { const u = eio(merTSK(tt, S.cielo, S.cae - .35)); return merMezclaSK(cEnc(D.SKI0[0] + 300, D.ZC, .34, -2200, 0, -2500, -300), cEnc(D.SKI0[0] + 500, D.ZC, .42, -520, 150, -2500, -300), u); },
    cresta: D.E1 ? [D.SKI0[0] + 30, D.SKI0[1], 1.5, -hC - 60, 60, -900, -120] : [D.SKI0[0] + 20, D.SKI0[1], 2.6, -hC - 70, 40, D.SKI0[1] - 700, -hC - 110],
    croquetaG: tt => { const u = merTSK(tt, S.rueda, S.rueda + 1.3); return D.E1 ? cEnc(lerp(-560, -480, u), 1900, .66, -300, 70, -900, -110) : cEnc(lerp(D.SKI0[0], xp, .5), 2000, .75, lerp(-330, -300, u), lerp(-60, -40, u), 820, -70); },
    croqueta: tt => { const q = merSkiDunaSK(tt), h = merAltoDunaSK(q.x, q.z); return cEnc(q.x + 10, q.z, 2.1, -h - 30, 90, q.z - 640, -h - 110); },
    croquetaOld: tt => { const q = merSkiDunaSK(tt), u = merTSK(tt, S.rueda, S.espada - .4); return cEnc(lerp(D.SKI0[0], xp, .5) + (q.x - lerp(D.SKI0[0], xp, .5)) * .5, 2000, .75, lerp(-330, -200, sm(u)), lerp(-60, 10, sm(u)), 820, -70); },
    dos: D.E1 ? [lerp(xb, xl, .5), lerp(zp, zs, .5), 1.1, -110, 90, zs - 1150, -150] : [lerp(xp, xs, .45), 1300, 1.0, -120, 80, -120, -170], skiS: D.E1 ? [xp + 140, zp, 3.2, -40, 110, zp - 420, -60] : [xp + 40, zp, 3.6, -40, 110, zp - 420, -60],
    pliego: [xl, zl, 3.4, -40, 110, zl - 420, -60],
    llano: tt => { const u = sm(merTSK(tt, S.aleta, S.acerca)); return D.E1 ? cEnc(lerp(500, 700, u), 1900, lerp(.5, .6, u), -60, 200, -900, -150) : cEnc(lerp(1200, 1600, u), 3200, lerp(.5, .62, u), -200, 140, -900, -120); },
    espada: tt => { const u = sm(merTSK(tt, S.acerca, tGl)); return cEnc(xs + 40, zs, lerp(.9, 1.1, u), -60, 150, zs - 520, -46); },
    miran: [lerp(xb, xl, .5) + 120, zp - 40, 2.4, -70, 60, zp - 560, -80],
    glup: D.E1 ? [xs + 60, zs, 2.0, -60, 150, zs - 640, -40] : [xs + 20, zs, 4.6, -40, 140, zs - 330, -40],
    aleja: tt => D.E1 ? cEnc(xs - 700, zs + 1400, .5, -120, 150, zs - 1300, -110) : cEnc(2400, 3600, .55, -160, 130, -700, -110),
    vaina: [xp + 30, zp, 4.4, -60, 40, zp - 260, -70], skiC: [xp + 26, zp, 4.0, -86, 80, zp - 300, -84], grimr: [xp + 34, zp, 6.2, -100, 10, zp - 200, -96],
    dosC: [lerp(xp, xl, .5), zp, 3.0, -60, 100, zp - 500, -70], levanta: [xp + 60, zp, 2.8, -100, 70, zp - 560, -110],
    horizonte: tt => { const u = sm(merTSK(tt, S.horizonte, S.caminan + 1)); return D.E1 ? cEnc(lerp(xp + 60, xp + 220, u), zp + 300, lerp(.85, .95, u), -200, 60, zp - 900, -170) : cEnc(lerp(xp + 400, xp + 900, u), lerp(2400, 3800, u), lerp(.9, 1.15, u), -200, 60, zp - 900, -170); },
    /* se van hacia el horizonte por el llano: la cámara los acompaña (los tres siguen del mismo tamaño de celda: de lejos, un personaje a 1 px por celda y otro a 2 parecen de dos escalas) */
    caminan: tt => { const u = merTSK(tt, S.caminan, S.END + 1) * .85; return cEnc(xp + 330 + D.VAN[0] * u, zp + D.VAN[1] * u, 1.25, -150, 120, zp - 1300 + D.VAN[1] * u, -150); } };
  const P = merPlanoSK(t, [[S.cielo, 'cielo', 1], [S.cae - .35, 'cresta', 1.06], [S.rueda - .1, 'croquetaG', 1], [S.rueda + 1.3, 'croqueta', 1], [S.espada - .25, 'dos', 1.02], [S.sacude - .1, 'skiS', 1.04],
    [S.aleta, 'llano', 1], [S.acerca, 'espada', 1], [S.acerca + 1.5, 'miran', 1.05], [S.acerca + 2.5, 'espada', 1.04], [tGl - .15, 'glup', 1.03], [S.aleja, 'aleja', 1.02],
    [S.vaina, 'vaina', 1.05], [S.cuenta + 1.4, 'skiC', 1.03], [S.no - .1, 'grimr', 1.04], [S.noseanota - .15, 'skiC', 1.03], [S.lastima - .1, 'grimr', 1.08],
    [S.arena - .1, 'pliego', 1.04], [S.criterio - .15, 'skiC', 1.03], [S.peligro - .1, 'grimr', 1.06], [S.gracias - .15, 'dosC', 1.03], [S.levanta - .1, 'levanta', 1.02],
    [S.horizonte, 'horizonte', 1], [S.caminan, 'caminan', 1.03]]);
  camSet(merCamSK(t, P, C));
  /* el empujón de cámara en cada golpe y el temblor */
  let pu = 0; for (const G of GOL) { const a = t - G[0]; if (a >= 0 && a < .35) pu = Math.max(pu, G[6] * Math.exp(-a / .07)); }
  if (pu > 0) { CAM.zoom *= 1 + .05 * pu; SHY = Math.sin(t * 80) * 6 * pu * H / 720; }
  if (P.n === 'glup') merTiemblaSK(t, [[tGl, .5, .5]]);
  merMundoSK('dunas', t, { hora: 'dia', sitio: 'ladera', ladera: 1, horizonte: 1, varadero: t >= S.horizonte - .2 ? { x: 9500, z: 42000 } : false, ...(D.E1 ? { aleta: S.aleta, espada: D.ESP, hundimiento: { t: tGl - .15, x: xs, z: zs, r: 110, dur: .9, cierra: tGl + 1.4 }, actores: [[K.x, K.z, K.rueda || K.planta ? 50 : 120, 40], [xb, zb, 100, 60], [xl, zl, 50, 50]] } : {}) }, (put_, D2) => {
    merDunaFbSK(put_, t);
    const L = merLuzSK(D2, K.x, -80, K.z);
    /* SKI */
    const so = { ...(K.planta || t < S.cae ? {} : merOpcSK(D2, K.x, K.z, K.y)), anim: K.anim, i: K.i, t0: K.t0 ?? S.cae, rot: K.rot, y: K.y, dir: K.dir, expr: K.expr, vista: K.vista, espada: K.espada, luz: L, sinGrimr: t < S.vaina };
    merSkiSK(put_, t, K.x, K.z, so);
    /* la arena tapa la cabeza mientras está clavado, y la estela de la croqueta */
    if (K.planta) put_(K.z - 6, () => { const s = PS(K.z), p = PJ(K.x, -hC + 6, K.z - 6); ctx.fillStyle = 'rgb(232,150,78)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 6 * s, 50 * s, 24 * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,180,104)'; ctx.beginPath(); ctx.ellipse(p[0] - 12 * s, p[1] + 2 * s, 26 * s, 10 * s, 0, PI, TAU); ctx.fill(); });
    if (t >= S.rueda && t < S.espada + 1.2) { const tS = S.espada - .4, n = 44; put_(zp + 400, () => { ctx.strokeStyle = 'rgba(176,110,60,.13)'; ctx.lineCap = 'round';   /* un surco blando que sigue el relieve (muchos tramos cortos y un vaivén), no una raya recta */
      for (let i = 0; i < n; i++) { const t1 = S.rueda + (Math.min(t, tS) - S.rueda) * i / n, t2 = S.rueda + (Math.min(t, tS) - S.rueda) * (i + 1) / n, a = merSkiDunaSK(t1), b = merSkiDunaSK(t2); if (Math.min(a.z, b.z) - CAM.z < 30) continue;
        const wa = 14 * Math.sin(i * .9) + 8 * Math.sin(i * 2.3), wb = 14 * Math.sin((i + 1) * .9) + 8 * Math.sin((i + 1) * 2.3), pa = PJ(a.x + wa, -merAltoDunaSK(a.x + wa, a.z) + 2, a.z), pb = PJ(b.x + wb, -merAltoDunaSK(b.x + wb, b.z) + 2, b.z); ctx.lineWidth = Math.max(1 / U, (20 + 8 * Math.sin(i * 1.7)) * PS(b.z)); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); } ctx.lineCap = 'butt'; });
      if (K.rueda) merPolvoSK(put_, t, Math.floor(t * 6) / 6, K.x, K.z - 10, { r: 70, n: 6, dur: .5 }); }
    /* la espada vieja */
    if (esp) { if (esp.vuela) merEspadaSK(put_, t, 'vieja', esp.x, esp.y, esp.z, { ang: esp.ang, zs: esp.z - 1 });
      else if (typeof espadaViejaSK === 'function') merEspadaSK(put_, t, 'vieja', esp.x, 0, esp.z, { clavada: true, angClav: esp.ang - PI, hunde: 4 + Math.max(0, 70 - esp.y) / 2.6, luz: merLuzSK(D2, esp.x, -40, esp.z) });
      else put_(esp.z - .4, () => { const g = PJ(esp.x, 0, esp.z); ctx.save(); ctx.beginPath(); ctx.rect(-SW, -600, SW * 2, g[1] + 600); ctx.clip(); const q = []; merEspadaSK((z, f) => q.push(f), t, 'vieja', esp.x, esp.y, esp.z, { ang: esp.ang, respaldo: 1 }); q.forEach(f => f()); ctx.restore(); }); }
    /* el remolino del GLUP */
    if (!D.E1 && t >= tGl - .3 && t < tGl + 1.4) put_(zs - 2, () => { if (zs - CAM.z < 20) return; const a = t - tGl, s = PS(zs), c = PJ(xs, 0, zs), k = clamp((a + .3) / .3) * (1 - clamp((a - .7) / .7));
      ctx.lineWidth = Math.max(1 / U, 3 * s); for (let r = 0; r < 4; r++) { ctx.strokeStyle = `rgba(${r % 2 ? '170,104,56' : '255,236,196'},${.7 * k})`; ctx.beginPath(); for (let j = 0; j <= 30; j++) { const an = j / 30 * TAU * 1.3 + t * 9 + r * 1.6, rr = (20 + r * 22 + j * 1.2) * (1 + a * .3); const x2 = c[0] + Math.cos(an) * rr * s, y2 = c[1] + Math.sin(an) * rr * s * .3; j ? ctx.lineTo(x2, y2) : ctx.moveTo(x2, y2); } ctx.stroke(); }
      ctx.fillStyle = `rgba(150,90,50,${.5 * k})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], 30 * s * k, 9 * s * k, 0, 0, TAU); ctx.fill(); });
    /* Brusca */
    const vC = t >= S.caminan ? merRutaSK(t, [[S.caminan, 0, 0], [S.END + 1, D.VAN[0], D.VAN[1]]], true) : null, anda = !!vC;
    if (brY != null) { const cv = vC ? sm(merTSK(t, S.caminan, S.caminan + 1.8)) : 0, bx = xb + (vC ? vC.x - 30 * cv : 0), bz = zb + (vC ? vC.z + cv * (zp - 70 - zb) : 0); const ob = merOpcSK(D2, bx, bz); merMonSK(put_, t, 'brusca', bx, bz, { ...ob, anim: anda ? 'andar' : t > S.acerca && t < S.aleja ? 'mirar' : 'reposo', t0: anda ? S.caminan + .07 : S.A, y: (ob.y || 0) + (anda ? 0 : brY), sombra: !(brY > 4) && ob.sombra !== false, dir: 1, luz: merLuzSK(D2, bx, -60, bz) }); }
    /* Pliego */
    if (plq) { const ab = plq.anim === 'abrir' ? merTSK(t, tP + .7, tP + 1.2) : plq.anim === 'reposo' ? 1 : 0, mied = t >= S.acerca && t < S.aleja + .8, esc = t >= S.arena && t < S.arena + 1.8;
      const lx = xl + (vC ? vC.x : 0), lz = zl + (vC ? vC.z : 0);
      const ol = merOpcSK(D2, lx, lz); merMonSK(put_, t, 'pliego', lx, lz, { ...ol, anim: anda ? 'andar' : mied ? 'asustado' : esc ? 'lengua' : plq.anim, t0: anda ? S.caminan : esc ? S.arena : plq.t0 ?? tP, y: (ol.y || 0) + (anda ? 0 : plq.y), sombra: !(plq.y > 4) && ol.sombra !== false, rot: plq.rot, dir: anda ? 1 : -1, abre: ab, lengua: esc ? .3 : undefined, lenguaModo: 'colgando', expr: mied ? 'miedo' : undefined, luz: merLuzSK(D2, xl, -40, zl) });
      if (esc) for (let k = 0; k < 3; k++) { const t0 = S.arena + .3 + k * .45; GOL.push([t0, 'arena', xl - 40, 30, zl - 8, k === 2 ? 'ptú.' : '', .15, .9]); } }
    /* la aleta y su estela */
    /* (aletaSK no sabe de alturas: se le da el punto de pantalla del suelo de la duna, para que ni ella ni su polvo queden bajo la arena) */
    if (AE && alAs > .01) { const ha = AE.alto || 0, pp = ha > 2 && AE.z - CAM.z > 30 ? toPx(PJ(AE.x, -ha, AE.z)) : null; merAletaSK(put_, t, AE.x, AE.z, { asoma: alAs, rumbo: AE.ang, vel: clamp(AE.v / 600), surco: false, k: .62, ...(pp ? { pantalla: [pp[0], pp[1], PS(AE.z) * U] } : {}) }); }
    else if (AL && alAs > .01) merAletaSK(put_, t, AL[0], AL[1], { asoma: alAs, dir: (merAletaDunaSK(t + .05) || AL)[0] < AL[0] ? -1 : 1, rastro: merAletaDunaSK, k: 1 });
    if (AL && !AE) merPolvoSK(put_, t, Math.floor(t * 3) / 3, AL[0], AL[1] + 20, { r: 200, n: 8, dur: .9, col: '250,226,180' });
    /* las costillas, pequeñas en el horizonte (de verdad, muy lejos) */
    if (!merDecoE_SK('dunas') && t >= S.horizonte - .2) merCostillasLejosSK(put_, t, D.COSTILLAS[0], D.COSTILLAS[1], D.COSTILLAS[2]);
    for (const G of GOL) if (t >= G[0] && t < G[0] + .9) put_(G[4] - 8, () => merGolpeSK(t, G));
    if (K.planta || (t >= S.sacude + .5 && t < S.sacude + 1.6)) merPolvoSK(put_, t, K.planta ? S.cae : S.sacude + .5, K.x, K.z - 10, { r: K.planta ? 160 : 90, n: 12 });
  }, () => {
    if (t >= tGl - .05 && t < tGl + .9) merOnoSK('GLUP', t, tGl, xs, 60, zs - 10, { col: '#ffe8b0', k: 1.6, max: 1.6, dur: .9, rot: .05 });
    if (K.planta && t > S.cae + .6) merOnoSK('mmf mmf', t, S.cae + .7, D.SKI0[0] + 60, hC + 120, D.SKI0[1] - 20, { col: '#fff', k: .7, dur: .7, rot: -.05 });
    merCalimaSK(t, P.n === 'cielo' || P.n === 'llano' || P.n === 'aleja' || P.n === 'horizonte' || P.n === 'caminan' ? 1 : .5); });
  /* el puntito que cae del cielo en el plano general */
  if (P.n === 'cielo' && t > S.cae - 1.6) { const u = merTSK(t, S.cae - 1.6, S.cae - .35), p = toPx(PJ(D.SKI0[0] - 40, -lerp(hC + 4000, hC + 700, u * u), D.SKI0[1])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(40,30,40)'; const r = Math.max(2, H / 300); ctx.fillRect(p[0] - r, p[1] - r * 1.6, r * 2, r * 3.2); ctx.restore(); }
  if (P.n === 'skiC' || P.n === 'vaina' || P.n === 'skiS') POS.ski = Math.max(POS.ski ?? 0, H * .62);
  if (P.n === 'grimr') POS.ski = H * .7;
  POS.grimr = POS.ski; if (P.n === 'pliego') POS.pliego = H * .7;
  fadeTo('#fff', 1 - merTSK(t, S.cielo, S.cielo + .8));
  fadeTo('#000', merTSK(t, S.END - .5, S.END));
}

/* =====================================================================
   AYUDAS DE ESCENA: el trío (SKI, Brusca, Pliego) en un sitio, andando o quieto; los regateos con cifras; los trastos que vuelan;
   la polilla; el destello de una espada buena.
   ===================================================================== */
/* el paso de alguien por una ruta: anim, vista y dir según hacia dónde va (hacia el fondo: de espaldas) */
function merPasoSK(t, K, quien = 'ski') { const R = merRutaSK(t, K), R2 = merRutaSK(t + .06, K), dx = R2.x - R.x, dz = R2.z - R.z;
  if (!R.mueve || Math.hypot(dx, dz) < .5) return { ...R, anim: 'reposo', mueve: false };
  const fondo = dz > Math.abs(dx) * 1.2; if (quien === 'ski') return fondo ? { ...R, vista: 'espalda', anim: 'alejarse', dir: 1 } : { ...R, anim: 'andar', dir: dx < 0 ? -1 : 1 };
  return { ...R, anim: 'andar', dir: dx < 0 ? -1 : dx > 0 ? 1 : 1, fondo }; }
/* el trío: P = { ski: {x, z, …opciones}, brusca: {…}, pliego: {…} } (el que falte no sale) */
function merTrioSK(put_, t, D, P) { const R = {};
  if (P.ski) { const { x, z, ...o } = P.ski; R.ski = merSkiSK(put_, t, x, z, { luz: merLuzSK(D, x, -80 - (o.y || 0), z), ...o }); }
  if (P.brusca) { const { x, z, ...o } = P.brusca; R.brusca = merMonSK(put_, t, 'brusca', x, z, { anim: 'reposo', luz: merLuzSK(D, x, -60, z), ...o }); }
  if (P.pliego) { const { x, z, ...o } = P.pliego; R.pliego = merMonSK(put_, t, 'pliego', x, z, { anim: 'reposo', luz: merLuzSK(D, x, -40, z), ...o }); }
  return R; }
/* un bocadillo pequeño con una cifra (los regateos de los extras): en (x, alto, z), de t0 a t1 */
function merCifraSK(t, t0, t1, x, h, z, txt, o = {}) { if (t < t0 || t > t1 || z - CAM.z < 20) return; const p = toPx(PJ(x, -h, z)), e = Math.min(1, (t - t0) / .12, (t1 - t) / .12), px = Math.max(2, Math.round(H / 260 * (o.k || 1)));
  const w = (txt.length * 6 - 1) * px + px * 6, hh = 7 * px + px * 5, x0 = Math.round(p[0] - w / 2), y0 = Math.round(p[1] - hh - px * 4 - (1 - e) * px * 4);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = e; ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(x0 - px, y0 - px, w + px * 2, hh + px * 2); ctx.fillStyle = o.fondo || '#fff8e8'; ctx.fillRect(x0, y0, w, hh);
  ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(Math.round(p[0]) - px, y0 + hh, px * 3, px * 2); ctx.fillStyle = o.fondo || '#fff8e8'; ctx.fillRect(Math.round(p[0]), y0 + hh, px, px);
  pxText(ctx, txt, x0 + px * 3, y0 + px * 2.5, px, o.col || 'rgb(40,30,34)'); ctx.restore(); }
/* un trasto que vuela en arco (bota, cucharón, raspa de pescado, frasco): de A [x, alto, z] a B en dur s desde t0, girando; luego queda en B */
function merTrastoSK(put_, t, tipo, t0, A, B, o = {}) { if (t < t0) return null; const dur = o.dur ?? .8, u = clamp((t - t0) / dur), x = lerp(A[0], B[0], u), z = lerp(A[2], B[2], u),
    y = lerp(A[1], B[1], u) + (o.alto ?? 160) * 4 * u * (1 - u), ang = (o.giro ?? 2) * TAU * u + (u >= 1 ? 0 : 0) + (o.ang0 || 0);
  if (o.hasta != null && t > o.hasta) return { x, y, z };
  put_(z - .5, () => { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u >= 1 ? (o.angFin ?? .3) : ang); const k = s * (o.k || 1), K = 'rgb(30,24,28)';
    const R = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(a * k, b * k, w * k, h * k); };
    if (tipo === 'bota') { R(-9, -12, 12, 18, K); R(-8, -11, 10, 16, 'rgb(120,74,44)'); R(-9, 3, 22, 7, K); R(-8, 4, 20, 5, 'rgb(96,58,36)'); R(-6, -9, 3, 10, 'rgb(150,98,60)'); }
    else if (tipo === 'cucharon') { R(-2, -22, 4, 22, K); R(-1, -21, 2, 20, 'rgb(170,176,190)'); ctx.fillStyle = K; ctx.beginPath(); ctx.ellipse(0, 4 * k, 9 * k, 7 * k, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(190,196,210)'; ctx.beginPath(); ctx.ellipse(0, 4 * k, 7.5 * k, 5.5 * k, 0, 0, TAU); ctx.fill(); R(-4, 1, 3, 2, '#fff'); }
    else if (tipo === 'raspa') { R(-16, -1.5, 30, 3, K); R(-15, -.8, 28, 1.6, 'rgb(236,228,206)'); for (let i = 0; i < 6; i++) { R(-11 + i * 4, -7, 1.6, 14, 'rgb(236,228,206)'); } ctx.fillStyle = 'rgb(236,228,206)'; ctx.beginPath(); ctx.moveTo(14 * k, 0); ctx.lineTo(22 * k, -8 * k); ctx.lineTo(22 * k, 8 * k); ctx.fill(); R(-20, -5, 6, 10, 'rgb(236,228,206)'); R(-19, -3, 1.5, 1.5, K); }
    else if (tipo === 'polvo') { ctx.fillStyle = 'rgba(230,200,150,.6)'; ctx.beginPath(); ctx.arc(0, 0, 10 * k, 0, TAU); ctx.fill(); }
    ctx.restore(); });
  return { x, y, z }; }
/* la polilla que sale del bolsillo vacío: sube haciendo eses desde (x, alto, z) en t0 */
function merPolillaSK(put_, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? 2.6; if (a < 0 || a > dur) return; const X = x + Math.sin(a * 5) * 16 + a * 22 * (o.dir || 1), Y = h + a * 46 + Math.sin(a * 9) * 6, al = Math.abs(Math.sin(a * 26));
  put_(z - 3, () => { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(X, -Y, z - 3), k = Math.max(1 / U, 2.4 * s); ctx.fillStyle = 'rgb(60,48,44)'; ctx.fillRect(p[0] - k, p[1] - k, k * 2, k * 3);
    ctx.fillStyle = 'rgb(214,198,170)'; ctx.fillRect(p[0] - k * (1 + 3 * al), p[1] - k * 2 * al, k * 3 * al, k * 2.2); ctx.fillRect(p[0] + k, p[1] - k * 2 * al, k * 3 * al, k * 2.2); }); }
/* el destello de una espada buena (una estrella de cuatro puntas) en (x, alto, z) */
function merDestelloSK(t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -h, z)), e = Math.sin(a / dur * PI), r = (o.r || 26) * PS(z) * U * e * (o.k || 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = o.col || 'rgba(255,248,210,.95)'; ctx.translate(p[0], p[1]); ctx.rotate(a * 1.5);
  for (const [w, l] of [[r * .16, r * 1.6], [r * .1, r * .9]]) { ctx.beginPath(); ctx.moveTo(0, -l); ctx.lineTo(w, -w); ctx.lineTo(l, 0); ctx.lineTo(w, w); ctx.lineTo(0, l); ctx.lineTo(-w, w); ctx.lineTo(-l, 0); ctx.lineTo(-w, -w); ctx.closePath(); ctx.fill(); ctx.rotate(PI / 4); }
  ctx.restore(); if (typeof LGF === 'function') LGF(p[0], p[1], Math.max(10, r * 3), '255,240,190', .5 * e); }
/* los bolsillos vueltos del revés (dos trapitos colgando de las caderas) y el chorrito de arena */
function merBolsillosSK(put_, t, t0, x, z, o = {}) { const a = t - t0; if (a < 0) return; put_(z - 1, () => { if (z - CAM.z < 20) return; const s = PS(z);
  for (const sg of [-1, 1]) { const p = PJ(x + sg * 22, -58, z - 1), sal = clamp(a / .25), w = 9 * s, h = 13 * s * sal; ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(p[0] - w / 2 - 1 / U, p[1], w + 2 / U, h + 1 / U); ctx.fillStyle = 'rgb(232,222,200)'; ctx.fillRect(p[0] - w / 2, p[1], w, h);
    const ch = a - (sg < 0 ? .1 : 1.0); if (ch > 0 && ch < 1.1) { const k = clamp(ch / .15) * (1 - clamp((ch - .7) / .4)); ctx.fillStyle = `rgba(236,196,130,${.9 * k})`; for (let i = 0; i < 9; i++) { const q = ((t * 3 + i / 9) % 1), yy = p[1] + h + q * 58 * s; ctx.fillRect(p[0] - 1.5 * s + Math.sin(i * 7) * 2 * s, yy, 3 * s, 3 * s); } } } }); }

/* =====================================================================
   LOS VECINOS DEL MERCADO (la vida de la calle): tenderos detrás de cada mostrador, clientes que regatean, parejas de charla, paseantes
   que cruzan con su cántaro o su compra, dos críos que se persiguen, escarabajos que ruedan su carga. Una lista fija (sembrada con los
   puestos de E2) y todo función de t: cada uno con su bucle y su desfase. Son los del reparto de K1 (sprites ya horneados; un blit cada uno).
   Nadie entra en el sitio de Tenazas (x −520…720, z 3120…3980) ni en el pasillo del trío. o.sin {lag, cam, got}: los grupos que la
   escena pone ella; o.pasillo: [x0, x1, z0, z1] donde los que cruzan no entran (se quedan en su orilla); o.calma: [x0, x1, z0, z1] sin nadie
   (el fondo limpio detrás de la espada en los primeros planos).
   ===================================================================== */
const MER_VEC_SK = { L: null };
function merVecListaSK() { if (MER_VEC_SK.L) return MER_VEC_SK.L; const L = [], Q = typeof VARADERO_SK !== 'undefined' ? VARADERO_SK : null, PU = Q && Q.PUESTOS.length ? Q.PUESTOS : [], h = (i, k) => hsh(i * 7 + 3, k + 20);
  const TEND = ['lagarto2', 'tortuga', 'lagarto3', 'camaleon', 'lagarto1', 'lagarto3', 'tortuga', 'lagarto2'], CLI = ['lagarto1', 'escarabajo2', 'lagarto4', 'camaleon', 'escarabajo4', 'lagarto3', 'lagarto2', 'escarabajo1'];
  PU.forEach((p, n) => { const key = p.i === 2 && p.lado < 0 ? 'lag' : p.i === 2 && p.lado > 0 ? 'cam' : p.i === 1 && p.lado > 0 ? 'got' : null, zT = p.i === 3 || p.i === 4;
    L.push({ que: 'tendero', id: TEND[n % 8], x: p.lado * 742, z: p.z - 50 + 70 * h(n, 1), dir: -p.lado, k: .96 + .1 * h(n, 2), n, key: key === 'got' ? key : null, color: (n * 3) % 8, y: 8 });
    if (!key && !(zT && p.lado < 0) && n % 5 !== 4) L.push({ que: 'cliente', id: CLI[n % 8], x: p.lado * (345 + 40 * h(n, 3)), z: p.z - 60 + 90 * h(n, 4), dir: p.lado, k: .92 + .12 * h(n, 5), n, color: (n * 5 + 2) % 8, par: n });
    if (!key && !zT && n % 3 === 1) L.push({ que: 'cliente', id: CLI[(n + 3) % 8], x: p.lado * (300 + 30 * h(n, 6)), z: p.z + 70 + 40 * h(n, 7), dir: p.lado, k: .9 + .1 * h(n, 8), n: n + 40, color: (n * 5 + 5) % 8, par: n, mira: 1 }); });
  /* las parejas de charla (de pie, en la calle) */
  for (const [x, z, a, b] of [[-190, 4290, 'lagarto2', 'lagarto1'], [215, 5080, 'lagarto3', 'camaleon'], [-240, 5650, 'lagarto1', 'lagarto3'], [300, 1800, 'lagarto2', 'escarabajo3']]) {
    L.push({ que: 'charla', id: a, x: x - 48, z, dir: 1, k: 1, n: L.length, turno: 0, color: 3 }); L.push({ que: 'charla', id: b, x: x + 48, z: z - 12, dir: -1, k: .97, n: L.length, turno: 1, color: 6 }); }
  /* los que cruzan la calle: [z, x0, x1, cm/s, quién, lo que lleva] */
  [[2200, 190, 345, 34, 'lagarto4', 'cesta'], [2990, -330, 310, 52, 'lagarto1', 'cantaro'], [4080, -340, 330, 46, 'escarabajo2', 'compra'], [4460, -320, 300, 58, 'lagarto3', 'compra'], [4840, -300, 330, 40, 'lagarto4', 'cesta'],
    [5260, -330, 320, 50, 'escarabajo4', 'compra'], [5820, -300, 300, 44, 'lagarto2', null]].forEach(([z, x0, x1, v, id, lleva], n) => L.push({ que: 'cruza', id, z, x0, x1, v, lleva, k: id === 'lagarto4' ? .86 : 1, n: 60 + n, fase: h(n, 9) }));
  /* los críos: dos lagartijas (y un camaleoncito) que se persiguen en corro */
  for (const [x, z, id, k, des] of [[-70, 4610, 'lagarto4', .62, 0], [-70, 4610, 'camaleon', .58, 2.4], [120, 5470, 'lagarto4', .58, 0], [120, 5470, 'lagarto4', .64, 3.3]]) L.push({ que: 'crio', id, x, z, k, des, n: L.length, color: 4 });
  /* la carga: escarabajos que ruedan su bola por la calle */
  for (const [z, x0, x1, v, id] of [[4215, -310, 320, 26, 'escarabajo3'], [5560, -300, 300, 22, 'escarabajo1'], [2420, 185, 350, 16, 'escarabajo4']]) L.push({ que: 'carga', id, z, x0, x1, v, n: L.length, fase: h(L.length, 10) });
  return (MER_VEC_SK.L = L); }
/* ir y venir de x0 a x1 a v cm/s, con un alto en cada orilla → { x, dir, anda } */
function merVaivenSK(t, x0, x1, v, fase = 0) { const d = Math.abs(x1 - x0), T = d / v, P = 2 * (T + 1.6), u = ((t + fase * P) % P + P) % P;
  if (u < T) return { x: lerp(x0, x1, u / T), dir: Math.sign(x1 - x0), anda: true }; if (u < T + 1.6) return { x: x1, dir: Math.sign(x1 - x0), anda: false };
  if (u < 2 * T + 1.6) return { x: lerp(x1, x0, (u - T - 1.6) / T), dir: -Math.sign(x1 - x0), anda: true }; return { x: x0, dir: -Math.sign(x1 - x0), anda: false }; }
function merVecinosSK(put_, t, D, o = {}) { const L = merVecListaSK(), sin = o.sin || {}, PA = o.pasillo, CA = o.calma;
  for (const v of L) { if (v.key && sin[v.key]) continue; let x = v.x, z = v.z, q = { k: v.k, noPos: 1, dir: v.dir, anim: 'reposo', t0: -v.n * .37 };
    if (v.que === 'tendero') { const per = 6 + (v.n % 4), u = ((t + v.n * 1.3) % per) / per; q.anim = v.id === 'tortuga' ? (u < .7 ? 'abanico' : 'hablar') : u > .5 && u < .85 ? 'hablar' : 'reposo'; q.y = v.y; if (v.id === 'camaleon') q.color = v.color; }
    else if (v.que === 'cliente') { const per = 6 + (v.par % 4), u = ((t + v.par * 1.3) % per) / per, esc = v.id[0] === 'e'; q.anim = v.mira ? 'reposo' : u < .45 ? (esc ? 'reposo' : 'regatea') : u < .5 ? 'hablar' : 'reposo';
      if (esc) q.compra = 1; else if (v.id === 'camaleon') q.color = u < .45 ? (Math.floor(t * 1.2) + v.n) % 8 : v.color; else if (v.id === 'lagarto1') q.lleva = 'cantaro'; else if (v.id === 'lagarto4') q.lleva = 'cesta'; }
    else if (v.que === 'charla') { const u = ((t * .45 + v.n * .21) % 2); q.anim = (u < 1) === !v.turno ? (v.id[0] === 'e' ? 'reposo' : 'hablar') : 'reposo'; if (v.id === 'camaleon') q.color = v.color; if (v.id[0] === 'e') q.compra = 1; }
    else if (v.que === 'cruza' || v.que === 'carga') { let x0 = v.x0, x1 = v.x1; if (PA && v.z > PA[2] && v.z < PA[3]) { if (x0 < PA[0] && x1 > PA[0]) x1 = PA[0] - 40; if (x0 < PA[1] && x1 > PA[1]) x0 = PA[1] + 40; }
      const R = merVaivenSK(t, x0, x1, v.v, v.fase); x = R.x; z = v.z + 18 * Math.sin(t * .31 + v.n); q.dir = R.dir || 1; q.anim = R.anda ? (v.que === 'carga' ? 'rueda' : 'andar') : 'reposo'; q.t0 = 0; q.lento = .7; q.anda = R.anda;
      if (v.id[0] === 'e' && v.que === 'cruza') q.compra = 1; else if (v.lleva) q.lleva = v.lleva; }
    else if (v.que === 'crio') { const a = t * 1.5 + v.des, a2 = a + .05; x = v.x + 150 * Math.cos(a) + 40 * Math.sin(a * .37); z = v.z + 62 * Math.sin(a); q.dir = v.x + 150 * Math.cos(a2) + 40 * Math.sin(a2 * .37) >= x ? 1 : -1; q.anim = 'andar'; q.t0 = 0; q.lento = .45; if (v.id === 'camaleon') q.color = Math.floor(t * 2 + 1) % 8; }
    const dz = z - CAM.z; if (dz < 200 || dz > 5600 || Math.abs(x - CAM.x) > dz * 1.25 + 260) continue;
    if (dz < 1100 && toPx(PJ(x, 0, z))[1] > H * .95) continue;   /* nadie cortado por el borde de abajo */
    if (x > -520 && x < 720 && z > 3120 && z < 3980) continue;
    if (CA && x > CA[0] && x < CA[1] && z > CA[2] && z < CA[3]) continue;
    const anda = q.anda; delete q.anda;
    if (v.que === 'carga' && typeof rep3CaravanaSK === 'function') { try { rep3CaravanaSK(put_, t, v.id, x, z, { r: 11, dir: q.dir, dist: x * q.dir, anim: anda ? 'rueda' : 'reposo', t0: 0, luz: q.luz, pos: false }); } catch (e) { } continue; }
    merMonSK(put_, t, v.id, x, z, q); } }

/* =====================================================================
   2 · VARADERO (SKVAR): las costillas desde la duna; el cartel; el mercado bajo los arcos; los lagartos y su regateo; el camaleón;
   las gotas; el puesto-olla de Tenazas (Partecielos, el Lamento, la sin nombre); «¿Y la más barata?»: rebusca, vuelan los trastos y del fondo
   de la concha sale Ganga. Los bolsillos; «Siempre.»
   ===================================================================== */
function merVarSitiosSK() { const Q = typeof VARADERO_SK !== 'undefined' ? VARADERO_SK : null; if (Q && typeof varAldeaListaSK === 'function') { try { varAldeaListaSK(); } catch (e) { } }
  const T = Q ? Q.TENAZAS : null, P = Q && Q.PUESTOS.length ? Q.PUESTOS : [], pu = (lado, i) => P.find(p => p.lado === lado && p.i === i), gt = P.find(p => p.tipo === 'gotas');
  return { TZ: T ? [T.x, T.z - 70] : MER_SK.VAR.OLLA, SKI: T ? [T.cliente[0] + 20, T.cliente[1] + 20] : MER_SK.VAR.SKI, CARTEL: Q ? [Q.CARTEL.x, Q.CARTEL.z] : MER_SK.VAR.CARTEL,
    LAG: pu(-1, 2) || { x: -540, z: 2730, vendedor: [-760, 2750], cliente: [-300, 2690] }, LAG2: pu(-1, 3) || { x: -540, z: 3210, vendedor: [-760, 3230], cliente: [-300, 3170] },
    CAM: pu(1, 2) || { x: 540, z: 2730, vendedor: [760, 2750], cliente: [300, 2690] }, GOT: gt || { x: 540, z: 2250, vendedor: [760, 2270], cliente: [300, 2210], mostrador: { x0: 430, x1: 650, y: -92 } } }; }
let MER_VAR_SK = null;
const MER_CAMA_COL_SK = [[96, 176, 92], [214, 70, 60], [70, 120, 214], [232, 190, 60], [170, 90, 190]];
function sceneVaraderoSK(t) { const S = SKVAR, V = MER_VAR_SK || (MER_VAR_SK = merVarSitiosSK()), [tx, tz] = V.TZ, [sx, sz] = V.SKI, bx = sx - 330, bz = sz + 170, lx = sx - 170, lz = sz + 50;
  const tSaca = [S.saca1, S.saca2, S.saca3], tipos = ['partecielos', 'lamento', 'sinnombre'], tReb = S.rebusca, tGan = S.saca;
  /* los corros de la calle (delante de sus puestos, en la calle, sin nada que los tape): LG el regateo de los lagartos, CM el del camaleón, GO el pago en gotas */
  const LG = [V.LAG.x + 210, V.LAG.z - 35], CM = [V.CAM.x - 390, V.CAM.z - 85], GM = V.GOT.mostrador || { x0: 430, x1: 650, z0: V.GOT.z - 144, y: -92 }, GO = [GM.x0 - 112, (GM.z0 ?? V.GOT.z - 144) + 26];
  /* la cámara de los planos de Tenazas: desde la calle (a la izquierda del puesto de especias), encuadrando en xs */
  const cT = (...a) => merCTSK(tz, ...a);
  /* --- los planos --- */
  const C = {
    general: merVarEncSK() ? VAR_ENC_SK.varadero.general : [0, 2400, .3, -700, 0, -3600, -380],
    duna: merVarEncSK() ? VAR_ENC_SK.varadero.duna : [-200, -2900, 1.0, -110, 140, -4100, -260],
    cartel: tt => { const u = sm(merTSK(tt, S.cartel, S.mercado)); return cEnc(lerp(-2050, -1650, u), -350, 1.55, -220, 40, -1350, -150); },
    mercado: tt => { const d = 650 * merTSK(tt, S.mercado, S.lagartos); return cEnc(0, 3000 + d, .5, -900, -200, 1300 + d, -55); },
    lagartos: tt => cEnc(LG[0] + 100, LG[1], lerp(2.35, 2.55, merTSK(tt, S.lagartos, S.camaleon)), -92, 105, LG[1] - 560, -112),
    camaleon: tt => cEnc(CM[0] + 30, CM[1], lerp(2.5, 2.8, sm(merTSK(tt, S.camaleon, S.gotas))), -86, 105, CM[1] - 520, -106),
    gotas: { ...cEnc(GO[0] - 40, GO[1], 2.5, -100, 85, GO[1] - 300, -128), tx: -265 * 2.5 },   /* desde la calle (delante hay otro puesto), encuadrando el canto del mostrador */
    puesto: tt => cEnc(lerp(40, 160, sm(merTSK(tt, S.puesto, S.puesto + 2.6))), 3480, 1.35, -120, 80, 2500, -150),
    otsT: cT(270, sz - 300, tx - 70, 2.5, -150, 30), skiC: [sx + 10, sz, 3.3, -86, 100, sz - 380, -96], skiM: [sx + 10, sz, 2.3, -80, 80, sz - 520, -95],
    ancho: cT(140, sz - 430, 195, 1.85, -135, 70, -140),
    espada: cT(285, sz - 190, tx - 80, 4.0, -160, 95, -160),
    rebusca: tt => cT(250, sz - 400, tx - 90, lerp(2.3, 2.5, merTSK(tt, tReb, tGan)), -140, 60),
    ganga: tt => { const u = sm(merTSK(tt, tGan - .2, S.tres)); return cT(285, sz - 200, tx - 75, lerp(3.2, 4.0, u), -155, 80, -155); },
    tenC: tt => cT(275, sz - 250, tx - 50, lerp(2.9, 3.2, sm(merTSK(tt, S.esesta, S.esestaE))), -150, 40),
    pliC: [lx + 50, lz, 3.2, -36, 120, lz - 380, -55], dosC: [lerp(sx, lx, .5), sz, 2.6, -70, 90, sz - 560, -85], calle: merVarEncSK() ? VAR_ENC_SK.varadero.calle : [0, 3600, .62, -330, 40, 1500, -165] };
  const P = merPlanoSK(t, [[S.A, 'general', 1.07], [S.costillas + 2.4, 'duna', 1.04], [S.cartel, 'cartel', 1], [S.mercado, 'mercado', 1], [S.lagartos, 'lagartos', 1.03], [S.camaleon, 'camaleon', 1],
    [S.gotas, 'gotas', 1.04], [S.puesto, 'puesto', 1.02], [S.pase - .1, 'otsT', 1.04], [S.tanto - .1, 'skiC', 1.03], [S.torcido - .1, 'otsT', 1.03], [S.torcidoE - .2, 'skiM', 1.02],
    [S.muestra, 'ancho', 1.02], [S.partecielos - .1, 'espada', 1.05], [S.saca2 - .05, 'ancho', 1.02], [S.lamento - .1, 'espada', 1.05], [S.saca3 - .05, 'ancho', 1.02], [S.reyes - .1, 'espada', 1.06],
    [S.barata - .1, 'skiC', 1.03], [S.barataE - .1, 'otsT', 1.01], [tReb, 'rebusca', 1], [tGan - .2, 'ganga', 1], [S.tres - .05, 'otsT', 1.03], [S.porque - .1, 'skiC', 1.04], [S.esesta - .1, 'tenC', 1],
    [S.bolsillos, 'skiM', 1.03], [S.contrato - .1, 'pliC', 1.04], [S.siempre - .1, 'skiC', 1.03], [S.siempre2 - .1, 'pliC', 1.06], [S.siempre2E - .2, 'calle', 1.02]]);
  camSet(merCamSK(t, P, C));
  /* --- quién está dónde --- */
  const enDuna = P.n === 'general' || P.n === 'duna', enCartel = P.n === 'cartel', enMercado = P.n === 'mercado';
  const rS = [[S.cartel, -2700, -340], [S.cartel + 1.8, -1880, -340], [S.cartel + 2.9, -1880, -340], [S.mercado, -1250, -330]];
  const rM = [[S.mercado, -60, 1880], [S.lagartos, -60, 2400]];
  const llegan = [[S.puesto, sx - 110, sz - 640], [S.puesto + 2.6, sx, sz]];
  const tSa = tSaca.findIndex((a, i) => t >= a && t < (tSaca[i + 1] ?? S.barata)), tipoS = tSa >= 0 ? tipos[tSa] : null;
  /* Tenazas: lo que hace en cada momento */
  const ten = (() => { const habla = merHablaSK('tenazas', t);
    if (t >= tGan) return t < tGan + 1.47 ? { anim: 'saca', t0: tGan, espada: 'ganga' } : { anim: 'muestra', espada: 'ganga', t0: tGan + 1.47 };
    if (t >= tReb) return { anim: 'rebusca', t0: tReb };
    if (tipoS) { const a0 = tSaca[tSa]; return t < a0 + 1.47 ? { anim: 'saca', t0: a0, espada: tipoS } : { anim: 'muestra', espada: tipoS, t0: a0 + 1.47 }; }
    return { anim: habla ? 'hablar' : 'reposo', t0: S.puesto }; })();
  /* los trastos de la rebusca: [t, tipo, adónde] (la raspa, a la boca de Brusca) */
  const TR = [[tReb + .85, 'bota', [sx + 170, 0, sz - 120]], [tReb + 1.35, 'cucharon', [sx - 120, 0, sz + 160]], [tReb + 1.85, 'raspa', [bx + 30, 70, bz - 10]]];
  const ollaB = [tx - 60, 90, tz - 60];
  /* los golpes */
  const GOL = [[S.cartel + 2.2, 'madera', V.CARTEL[0], 175, V.CARTEL[1] - 5, '', .1, .6], ...TR.slice(0, 2).map(([a, k, B]) => [a + .8, 'metal', B[0], 4, B[2] - 4, k === 'bota' ? '¡poc!' : '¡clonc!', .25, .8]),
    [tGan + .35, 'arena', tx - 50, 70, tz - 80, '', .3, .9]];
  merMundoSK('varadero', t, { hora: 'dia', viento: 1, faroles: .5, actores: [[sx, sz, 130, 40], [bx, bz, 100, 60], [lx, lz, 50, 50]] }, (put_, D) => {
    /* el trío */
    if (enDuna) { const lev = t > S.costillas + 3.2; merTrioSK(put_, t, D, { ski: { x: -200, z: -2950, vista: 'espalda', anim: 'reposo', expr: 'neutro' }, brusca: { x: -420, z: -2900, anim: lev ? 'mirar' : 'reposo', dir: 1, t0: S.A },
      pliego: { x: -40, z: -2980, anim: t > S.costillas + 3.6 && t < S.cartel - .4 ? 'abrir' : 'reposo', t0: S.costillas + 3.6, dir: -1 } }); }
    else if (enCartel) { const R = merPasoSK(t, rS), mira = t >= S.cartel + 1.8 && t < S.cartel + 2.9;
      merTrioSK(put_, t, D, { ski: { x: R.x, z: R.z, anim: mira ? 'reposo' : R.anim, vista: R.vista, dir: R.dir || 1, t0: S.cartel, expr: mira ? 'sarcasmo' : undefined },
        brusca: { x: R.x - 330 + (mira ? 60 : 0), z: R.z + 40, anim: R.mueve && !mira ? 'andar' : 'masticar', dir: 1, t0: S.cartel }, pliego: { x: R.x - 160 + (mira ? 40 : 0), z: R.z - 30, anim: R.mueve && !mira ? 'andar' : 'reposo', dir: 1, t0: S.cartel } }); }
    else if (enMercado) { const R = merPasoSK(t, rM); merTrioSK(put_, t, D, { ski: { x: R.x, z: R.z, vista: 'espalda', anim: 'alejarse', t0: S.mercado }, brusca: { x: R.x - 230, z: R.z + 90, anim: 'andar', dir: -1, t0: S.mercado },
      pliego: { x: R.x + 150, z: R.z - 40, anim: 'andar', dir: 1, t0: S.mercado } }); }
    /* LA VIDA DE LA CALLE (dentro del mercado) */
    const dentro = t >= S.mercado - .05;
    if (dentro) merVecinosSK(put_, t, D, { sin: { lag: 1, cam: 1, got: 1 }, pasillo: enMercado ? [-400, 180, 1700, 2620] : null, calma: P.n === 'espada' || P.n === 'ganga' ? [-420, 800, 3900, 5700] : null });
    /* los lagartos regatean (con cifras): el mercader y el del cántaro, cara a cara en la calle; la lagartija de la cesta mira a uno y a otro */
    if (dentro) { const hab = (a, b) => merEnSK((t - S.lagartos + 4) % 1, a, b), trato = t >= S.lagartos + 3.4 && t < S.camaleon + 2, z = LG[1];
      merMonSK(put_, t, 'lagarto3', LG[0], z, { anim: trato ? 'hablar' : hab(.35, .75) ? 'regatea' : 'reposo', t0: S.lagartos, dir: 1, luz: merLuzSK(D, LG[0], -80, z), noPos: 1 });
      merMonSK(put_, t, 'lagarto1', LG[0] + 200, z - 12, { anim: trato ? 'hablar' : hab(.85, 1) || hab(0, .25) ? 'regatea' : 'reposo', t0: S.lagartos + .1, dir: -1, lleva: 'cantaro', luz: merLuzSK(D, LG[0] + 200, -80, z), noPos: 1 });
      merMonSK(put_, t, 'lagarto4', LG[0] + 322, z + 46, { anim: 'reposo', t0: S.lagartos, dir: -1, k: .8, lleva: 'cesta', luz: merLuzSK(D, LG[0] + 322, -80, z), noPos: 1 }); }
    /* el camaleón: cambia de color cada vez que le regatean (el viejo de las tinajas, delante de sus tinajas; el escarabajo del hatillo mira) */
    const tCa = merSonSK('SKVAR', 'camaleon', [S.camaleon + .4, S.camaleon + 1.2, S.camaleon + 2.0, S.camaleon + 2.8]);
    if (dentro) { const nC = tCa.filter(a => t >= a).length, reg = merEnSK(t, tCa[0] - .3, tCa[3] + .5), z = CM[1];
      merMonSK(put_, t, 'camaleon', CM[0], z, { anim: reg ? 'regatea' : 'reposo', t0: S.camaleon, dir: 1, color: (nC * 3) % 8, luz: merLuzSK(D, CM[0], -80, z), noPos: 1 });
      merMonSK(put_, t, 'lagarto2', CM[0] + 165, z + 8, { anim: reg ? (Math.floor((t - S.camaleon) / .8) % 2 ? 'regatea' : 'hablar') : 'reposo', t0: S.camaleon, dir: -1, luz: merLuzSK(D, CM[0] + 165, -80, z), noPos: 1 });
      merMonSK(put_, t, 'escarabajo4', CM[0] - 125, z - 40, { anim: 'reposo', t0: S.camaleon, dir: 1, compra: 1, luz: merLuzSK(D, CM[0] - 125, -40, z), noPos: 1 });
      if (P.n === 'camaleon') for (let k = 0; k < tCa.length; k++) GOL.push([tCa[k], 'golpe', CM[0] + 10, 150, z - 20, ['¡puf!', '¡fiuu!', '¡plop!', '¡zas!'][k % 4], 0, .5]); }
    /* las gotas: el escarabajo (subido a su cajón) paga: tres frascos por el aire al mostrador (tink, tink, tink) y la mano del lagarto se los lleva */
    const tGo = merSonSK('SKVAR', 'gotas', [S.gotas + .5, S.gotas + .85, S.gotas + 1.2, S.gotas + 1.9]);
    if (dentro) { const my = -(GM.y ?? -92), ex = GO[0], ez = GO[1], lgx = GM.x1 + 78, en = P.n === 'gotas';
      put_(ez + 3, () => { if (ez - CAM.z < 20) return; const s = PS(ez), a = PJ(ex - 36, -44, ez), w = 72 * s, hh = 44 * s; ctx.fillStyle = 'rgb(46,30,24)'; ctx.fillRect(a[0] - 2 * s, a[1] - 2 * s, w + 4 * s, hh + 2 * s); ctx.fillStyle = 'rgb(168,118,70)'; ctx.fillRect(a[0], a[1], w, hh);
        ctx.fillStyle = 'rgb(128,84,50)'; for (let k = 1; k < 4; k++) ctx.fillRect(a[0], a[1] + k * hh / 4 - s, w, 2 * s); ctx.fillStyle = 'rgb(206,160,104)'; ctx.fillRect(a[0], a[1], w, 3 * s); ctx.fillStyle = 'rgb(110,70,42)'; ctx.fillRect(a[0] + w * .12, a[1], 4 * s, hh); ctx.fillRect(a[0] + w * .82, a[1], 4 * s, hh); });
      merMonSK(put_, t, 'escarabajo2', ex, ez, { anim: 'reposo', t0: S.gotas, dir: 1, y: 44, sombra: false, luz: merLuzSK(D, ex, -40, ez), noPos: 1 });
      merMonSK(put_, t, 'lagarto3', lgx, ez + 14, { anim: en && t > tGo[3] - .4 ? 'regatea' : en && t > tGo[0] ? 'reposo' : 'hablar', t0: S.gotas, dir: -1, luz: merLuzSK(D, lgx, -80, ez), noPos: 1 });
      if (en) for (let k = 0; k < 3; k++) { const a = tGo[k], vu = clamp((t - a + .32) / .32), ida = t > tGo[3] ? sm(clamp((t - tGo[3]) / .4)) : 0; if (t < a - .32) continue;
        const gx = GM.x0 + 46 + k * 30, gz = ez - 6 + k * 5, x = lerp(ex + 26, gx, vu) + ida * (lgx - 60 - gx), y = lerp(84, my, vu) + 70 * 4 * vu * (1 - vu) * (vu < 1 ? 1 : 0) + (vu >= 1 ? 3 * Math.abs(Math.sin((t - a) * 30)) * Math.exp(-(t - a) * 9) : 0) + ida * 14;
        merGotaSK(put_, t, x, y, gz, { k: 1.15 }); GOL.push([a, 'gota', gx, my + 8, gz - 2, 'tink', 0, .5]); } }
    /* EL PUESTO DE TENAZAS */
    if (t >= S.puesto) {
      const llR = merPasoSK(t, llegan), sk = t < S.puesto + 2.6 ? llR : { x: sx, z: sz, anim: 'reposo', dir: 1 };
      const tor = t >= S.torcido && t < S.torcidoE + .3, endereza = t >= S.torcidoE - .1 && t < S.muestra, bol = t >= S.bolsillos;
      const sExpr = t >= tGan + .6 && t < S.porque ? 'alarma' : bol && t < S.contrato ? 'sarcasmo' : undefined;
      const R = merTrioSK(put_, t, D, { ski: { x: sk.x, z: sk.z, anim: sk.mueve ? sk.anim : 'reposo', vista: sk.mueve ? sk.vista : undefined, dir: 1, t0: S.puesto, rot: tor ? -.07 : endereza ? -.07 * (1 - merTSK(t, S.torcidoE - .1, S.torcidoE + .25)) : 0, expr: sExpr, espada: 'ninguna' },
        brusca: { x: sk.x - 330, z: sk.z + 170, anim: t >= TR[2][0] + .8 ? 'masticar' : t >= S.tres && t < S.esestaE ? 'mirar' : (sk.mueve ? 'andar' : 'reposo'), dir: 1, t0: t >= TR[2][0] + .8 ? TR[2][0] + .8 : S.puesto },
        pliego: { x: sk.x - 170, z: sk.z + 50, anim: merHablaSK('pliego', t) ? 'hablar' : sk.mueve ? 'andar' : t >= S.saca1 && t < S.barata ? 'reposo' : 'reposo', dir: 1, t0: S.puesto } });
      const RT = (typeof rep3SerSK === 'function' && typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK.tenazas ? rep3SerSK : merMonSK)(put_, t, 'tenazas', tx, tz, { ...ten, y: MER_TEN_Y_SK, k: MER_TEN_K_SK, dir: -1, luz: merLuzSK(D, tx, -100, tz) }) || {};
      /* los trastos */
      for (const [a, k, B] of TR) merTrastoSK(put_, t, k, a, ollaB, B, { dur: .8, alto: k === 'raspa' ? 120 : 220, giro: k === 'raspa' ? 1 : 2.5, hasta: k === 'raspa' ? a + .85 : null, angFin: k === 'bota' ? 1.4 : .2 });
      /* el destello de las buenas; el polvo de Ganga al salir */
      if (tipoS && tipoS !== 'lamento') { const pu = RT.punta || [tx - 90, 190, tz - 20]; merDestelloSK(t, tSaca[tSa] + 1.6, pu[0], pu[1], pu[2] - 30, { r: 30 }); merDestelloSK(t, tSaca[tSa] + 2.3, pu[0] + 10, pu[1] - 40, pu[2] - 30, { r: 18 }); }
      if (tipoS === 'lamento') { const pu = RT.punta || [tx - 90, 190, tz - 20]; merDestelloSK(t, tSaca[1] + 1.7, pu[0], pu[1], pu[2] - 30, { r: 24, col: 'rgba(190,150,255,.9)' }); }
      merPolvoSK(put_, t, tGan + .3, tx - 60, tz - 70, { r: 90, n: 10, dur: 1.3, col: '220,200,170' });
      /* los bolsillos */
      if (bol) { merBolsillosSK(put_, t, S.bolsillos + .2, sk.x, sk.z); merPolillaSK(put_, t, S.bolsillos + 1.8, sk.x + 22, 58, sk.z, { dur: 2.6 }); }
      if (P.n === 'otsT' || P.n === 'tenC' || P.n === 'ganga') POS.tenazas = Math.min(POS.tenazas ?? H, H * .4);
      if (P.n === 'espada') POS.tenazas = H * .8;   /* el bocadillo, arriba: la espada que enseña se ve entera */
    }
    for (const G of GOL) if (t >= G[0] && t < G[0] + .9) put_(G[4] - 8, () => merGolpeSK(t, G));
  }, () => {
    /* las cifras del regateo de los lagartos */
    if (P.n === 'lagartos') { const L = V.LAG, a = t - S.lagartos, N = [['10', 0], ['2', 1], ['8', 0], ['3', 1], ['5', 0], ['5', 1]];
      N.forEach(([s, w], i) => { const t0 = S.lagartos + .35 + i * .5; merCifraSK(t, t0, t0 + .45, w ? LG[0] + 200 : LG[0], 158, LG[1] - 14, s, { k: 1 }); });
      if (a > 3.4) merOnoSK('¡trato!', t, S.lagartos + 3.4, LG[0] + 100, 170, LG[1] - 20, { col: '#fff', k: .8, dur: .7 }); }
    if (P.n === 'cartel') merOnoSK('...', t, S.cartel + 2.0, -1880, 150, -360, { col: '#fff', k: .7, dur: .8 });
    if (P.n === 'ganga') merOnoSK('ñic.', t, tGan + 1.6, tx - 110, 150, tz - 90, { col: '#ffe8c8', k: .8, dur: .8, rot: -.08 }); });
  if (P.n === 'skiC' || P.n === 'skiM') POS.ski = Math.max(POS.ski ?? 0, H * .64);
  if (P.n === 'pliC') POS.pliego = H * .72;
  if (P.n === 'otsT') POS.ski = H * .7;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - merTSK(t, S.A, S.A + .5));
  fadeTo('#000', merTSK(t, S.END - .5, S.END));
}
/* la cámara de los planos de Tenazas: en (cx, cz), en la calle, encuadrando xs a la profundidad tz (ps, yc, sy como cEnc) */
function merCTSK(tz, cx, cz, xs, ps, yc, sy, cy = -150) { return { ...cEnc(cx, tz, ps, yc, sy, cz, cy), tx: -(xs - cx) * ps }; }
const merVarEncSK = () => typeof VAR_ENC_SK !== 'undefined' && VAR_ENC_SK.varadero;
const MER_TEN_Y_SK = 70, MER_TEN_K_SK = 1.25;

/* =====================================================================
   3 · LA PATRONA (SKPAT): la calavera por fuera (las cuencas con luz); dentro, el tablón de DESAPARECIDOS; la Patrona sale de detrás del
   mostrador con su ábaco; «Va incluida.»; LA LENGUA DE PLIEGO se desenrolla por el suelo (plano a ras de suelo); las cláusulas; la firma
   en la lengua, el sello de la Patrona (¡PAM!) y las tres gotas del adelanto, una a una, ni una más.
   ===================================================================== */
/* la oficina: las medidas de E2 (CALAVERA_SK) o las mismas escritas aquí */
function merCalSK() { const C = typeof VAR_CALAVERA_SK !== 'undefined' ? VAR_CALAVERA_SK : null, M = C ? C.MOSTRADOR : { x0: -140, x1: 380, z0: 870, z1: 930, y: -105 },
    T0 = C ? C.TABLON : { x: -560, z: 1100, y0: -370, y1: -70, ancho: 400 }, T = { x: T0.x, z: T0.z, y: (T0.y0 + T0.y1) / 2, ancho: T0.ancho, alto: T0.y1 - T0.y0 };
  return { MOS: M, TAB: T, PAT: C ? C.PATRONA : [140, 1010], SKI: C ? C.CLIENTE : [-120, 760], PLI: C ? C.PLIEGO : [-10, 720], BRU: C ? C.BRUSCA : [-330, 690], FONDO: C ? C.Z1 : 1800 }; }
function scenePatronaSK(t) { const S = SKPAT, Q = merCalSK(), [px, pz] = Q.PAT, [sx, sz] = Q.SKI, [lx, lz] = Q.PLI, [bx, bz] = Q.BRU, M = Q.MOS, B = Q.TAB, my = -M.y;
  const tDen = merSonSK('SKPAT', 'puerta', S.dentro + .2), tBola = merSonSK('SKPAT', 'bola', S.patrona + .2), tLen = merSonSK('SKPAT', 'lengua', S.lengua + .2),
    tFir = S.firma + .1, tSel = merSonSK('SKPAT', 'sello', S.sello + .3), tGo = merSonSK('SKPAT', 'gotas', [S.adelanto + .6, S.adelanto + 1.5, S.adelanto + 2.4]), tRet = tGo[2] + .7;
  const fuera = t < S.dentro;
  /* --- los planos --- */
  const C = {
    fuera: tt => { const u = sm(merTSK(tt, S.calavera, S.dentro)); return merVarEncSK() ? cEnc(...VAR_ENC_SK.varadero.calavera.map((v, i) => i === 2 ? v * lerp(1, 1.12, u) : v)) : cEnc(0, 0, .55 * lerp(1, 1.12, u), -520, 40, -2200, -170); },
    entra: tt => { const u = sm(merTSK(tt, S.dentro, S.tablon)); return cEnc(lerp(-60, 40, u), 1200, lerp(.7, .78, u), -300, -20, -500, -190); },
    tablon: tt => { const u = eio(merTSK(tt, S.tablon + .2, S.patrona - .6)); return cEnc(B.x + lerp(-.28, .28, u) * B.ancho, B.z, lerp(2.5, 3.0, u), B.y, 0, B.z - 600, B.y + 10); },
    patrona: tt => { const u = sm(merTSK(tt, S.patrona, S.escolta)); return cEnc(px + 10, pz, lerp(2.4, 2.1, u), -110, 70, sz - 520, -130); },
    patC: [px + 30, pz, 3.0, -112, 90, sz - 260, -125], skiC: [sx + 10, sz, 3.4, -86, 110, sz - 330, -96], dos: [lerp(lx, sx, .5), sz, 2.0, -80, 80, sz - 520, -95],
    lengua: tt => { const u = sm(merTSK(tt, tLen - .3, S.siete)); return cEnc(lx + lerp(60, 120, u), lz, lerp(3.2, 2.6, u), -12, 170, lz - 240, -10); },
    pliC: [lx + 10, lz, 3.8, -36, 120, lz - 330, -55], firma: [lx + 70, lz - 10, 4.6, -10, 60, lz - 230, -60],
    sello: [lerp(lx, px, .5), pz - 100, 1.8, -95, 80, sz - 560, -125], mesa: [lx + 70, M.z0, 4.6, -my - 4, 70, M.z0 - 320, -my - 70] };
  const P = merPlanoSK(t, [[S.A, 'fuera', 1], [S.dentro, 'entra', 1], [S.tablon, 'tablon', 1], [S.patrona - .05, 'patrona', 1], [S.escolta + 2.6, 'patC', 1.03], [S.ballena - .1, 'skiC', 1.04],
    [S.incluida - .1, 'patC', 1.05], [S.lengua, 'lengua', 1], [S.siete + 1.2, 'dos', 1.02], [S.justo - .1, 'skiC', 1.03], [S.nueve - .1, 'pliC', 1.03], [S.herederos - .1, 'skiC', 1.04],
    [S.ami - .1, 'pliC', 1.07], [S.firmo - .1, 'skiC', 1.03], [S.firma - .1, 'firma', 1.04], [S.sello - .3, 'sello', 1], [S.consta - .1, 'pliC', 1.04], [S.adelanto, 'mesa', 1.03], [tRet + .6, 'skiC', 1.02]]);
  camSet(merCamSK(t, P, C));
  if (P.n === 'sello') merTiemblaSK(t, [[tSel, .6, .4]]);
  /* la Patrona: escondida detrás del mostrador hasta que sale (con la bola del ábaco) */
  const sube = merTSK(t, S.patrona - .15, S.patrona + .2), pY = lerp(-90, 0, sube) + (t > S.patrona + .2 && t < S.patrona + .45 ? 6 * Math.sin((t - S.patrona - .2) * 25) : 0);
  const patA = t >= tSel - .5 && t < tSel + .7 ? { anim: 'sella', t0: tSel - .28 } : t >= S.adelanto && t < tRet + .3 ? { anim: 'da', t0: S.adelanto } : merHablaSK('patrona', t) ? { anim: 'hablar', t0: S.escolta }
    : t >= S.escolta + 3.0 && t < S.escolta + 3.7 ? { anim: 'abaco', t0: S.escolta + 3.0 } : t < S.patrona + .8 ? { anim: 'abaco', t0: S.patrona } : { anim: 'reposo', t0: S.patrona };
  /* Pliego: la lengua (sale por el suelo en S.lengua y se queda), escribe, firma, sella */
  const pli = t >= S.sello - .1 ? { anim: t < S.sello + .6 ? 'sellar' : 'reposo', t0: S.sello - .1, lengua: 1 } : t >= S.firma ? { anim: 'firmar', t0: tFir, lengua: 1 } : t >= S.lengua ? (t < tLen + .7 ? { anim: 'lengua', t0: tLen } : { anim: merHablaSK('pliego', t) ? 'escribir' : 'escribir', t0: tLen + .7 }) : { anim: merHablaSK('pliego', t) ? 'hablar' : 'reposo', t0: S.dentro };
  const GOL = [[tBola, 'madera', px - 30, 112, pz - 30, '¡clac!', .2, .6], [tSel, 'golpe', px - 70, my + 6, M.z0 + 5, '¡PAM!', 1, 1.2], ...tGo.map((a, k) => [a, 'gota', lx + 40 + k * 24, my + 4, M.z0 + 10, 'tink', 0, .5])];
  merMundoSK(fuera ? 'varadero' : 'calavera', t, fuera ? { hora: 'dia', viento: 1, faroles: .7 } : { vista: 'dentro', faroles: 1, polvo: 1 }, (put_, D) => {
    if (fuera) { const K = [[S.A, -700, -1250], [S.dentro - .25, -20, -60]], R = merPasoSK(t, K);
      merTrioSK(put_, t, D, { ski: { x: R.x, z: R.z, vista: R.mueve ? 'espalda' : 'espalda', anim: R.mueve ? 'alejarse' : 'reposo', t0: S.A, espada: 'ninguna' },
        brusca: { x: R.x - 240, z: R.z - 120, anim: R.mueve ? 'andar' : 'reposo', dir: 1, t0: S.A }, pliego: { x: R.x + 160, z: R.z - 70, anim: R.mueve ? 'andar' : 'reposo', dir: -1, t0: S.A } });
      return; }
    /* entran desde la puerta (z < 0) */
    const ent = (x, z, d) => merPasoSK(t, [[S.dentro + d, x, z - 520], [S.dentro + d + 2.2, x, z]]);
    const rS = ent(sx, sz, 0), rL = ent(lx, lz, .3), rB = ent(bx, bz, .6), tumb = t >= S.tablon && t < S.patrona + .4;
    const sk = merTrioSK(put_, t, D, { ski: { x: rS.x, z: rS.z, vista: rS.mueve ? 'espalda' : tumb ? 'espalda' : undefined, anim: rS.mueve ? 'alejarse' : 'reposo', dir: 1, t0: S.dentro, espada: 'ninguna', expr: t >= S.patrona && t < S.patrona + 1.2 ? 'alarma' : undefined },
      brusca: { x: rB.x, z: rB.z, anim: rB.mueve ? 'andar' : 'masticar', dir: 1, t0: S.dentro },
      pliego: { x: rL.x, z: rL.z, ...pli, lenguaModo: 'suelo', dir: 1 } });
    if (P.n !== 'tablon' || t > S.patrona - .4) merMonSK(put_, t, 'patrona', px, pz, { ...patA, y: pY, dir: -1, luz: merLuzSK(D, px, -100, pz) });
    /* las tres gotas del adelanto, una a una, en el mostrador */
    tGo.forEach((a, k) => { if (t < a - .22) return; const c = clamp((t - a + .22) / .22); merGotaSK(put_, t, lx + 40 + k * 24, my + 34 * (1 - c) + (c >= 1 ? 3 * Math.abs(Math.sin((t - a) * 30)) * Math.exp(-(t - a) * 9) : 0), M.z0 + 12, { k: 1.1 }); });
    if (P.n === 'patrona' || P.n === 'patC') POS.patrona = Math.min(POS.patrona ?? H, H * .42);
    for (const G of GOL) if (t >= G[0] && t < G[0] + 1.2) put_(G[4] - 8, () => merGolpeSK(t, G));
    merPolvoSK(put_, t, tSel, px - 70, M.z0 + 4, { r: 70, n: 10, dur: 1.0, col: '230,210,180' });
  }, () => {
    if (P.n === 'mesa' && t > tRet) merOnoSK('...', t, tRet + .1, lx + 70, my + 40, M.z0 + 6, { col: '#fff', k: .6, dur: 1.2 });
    if (P.n === 'lengua' && t > tLen + .2) merOnoSK('frrrrr', t, tLen + .15, lx + 80, 30, lz - 8, { col: '#fff6e0', k: .6, dur: .8, rot: -.04 }); });
  if (P.n === 'skiC') POS.ski = Math.max(POS.ski ?? 0, H * .64);
  if (P.n === 'pliC' || P.n === 'firma') POS.pliego = H * .74;
  if (P.n === 'lengua' || P.n === 'dos') POS.pliego = H * .7;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - merTSK(t, S.A, S.A + .4));
  if (t >= S.dentro - .25 && t < S.dentro + .25) fadeTo('#000', 1 - Math.abs(t - S.dentro) / .25);
  fadeTo('#000', merTSK(t, S.END - .5, S.END));
}

/* =====================================================================
   4 · GANGA (SKGAN): paga las tres gotas; Tenazas cobra y le da Ganga; «Necesita un nombre.»; Grímr y las espadas de su pueblo (con los
   cortes a los que escuchan); «Ganga.»; LA ALZA AL SOL (contrapicado a contraluz) y la hoja se dobla sola; la garantía: un papelito,
   que se come Brusca. «Tenía.»
   ===================================================================== */
function sceneGangaSK(t) { const S = SKGAN, V = MER_VAR_SK || (MER_VAR_SK = merVarSitiosSK()), [tx, tz] = V.TZ, [sx, sz] = V.SKI, bx = sx - 330, bz = sz + 170, lx = sx - 170, lz = sz + 50;
  const Q = typeof VARADERO_SK !== 'undefined' ? VARADERO_SK.TENAZAS.mostrador : { x0: 150, x1: 540, z0: 3480, z1: 3550, y: -95 }, my = -Q.y;
  const tGo = merSonSK('SKGAN', 'gotas', [S.paga + .4, S.paga + 1.0, S.paga + 1.6]), tCob = merSonSK('SKGAN', 'cobra', S.paga + 2.1), tCoge = merSonSK('SKGAN', 'coge', S.coge + .5),
    tDob = merSonSK('SKGAN', 'dobla', S.dobla + .3), tRec = merSonSK('SKGAN', 'recibo', S.recibo + .4), tCome = merSonSK('SKGAN', 'come', [S.come + .1, S.come + 2.2]);
  const CM = [V.CAM.x - 390, V.CAM.z - 85], cT = (...a) => merCTSK(tz, ...a), gx0 = 262;   /* el corro del camaleón (como en SKVAR), la cámara de Tenazas y dónde caen las gotas (al alcance de la pinza) */
  const tienes = t >= tCoge, dob = t < tDob ? 0 : sm(clamp((t - tDob) / .7)) + .06 * Math.sin((t - tDob) * 14) * Math.exp(-(t - tDob) * 3) * (t > tDob + .7 ? 1 : 0);
  /* --- los planos --- */
  const C = {
    puesto: tt => cEnc(lerp(160, 120, sm(merTSK(tt, S.puesto, S.paga))), 3480, 1.4, -120, 80, 2500, -150),
    mesa: tt => cT(275, sz - 250, tx - 95, lerp(2.9, 3.1, merTSK(tt, S.paga, S.coge)), -140, 60),
    ancho: tt => cT(140, sz - 430, 195, lerp(1.85, 2.0, sm(merTSK(tt, S.coge - .1, S.nombre))), -135, 70, -140),
    skiC: [sx + 10, sz, 3.3, -86, 100, sz - 380, -96], skiG: tt => cEnc(sx + 10, sz, lerp(3.6, 4.4, sm(merTSK(tt, S.piensa, S.gangaE))), -92, 120, sz - 300, -98),
    tenC: cT(275, sz - 250, tx - 50, 3.0, -150, 40), bruC: [bx + 20, bz, 3.0, -60, 110, bz - 380, -70], pliC: [lx + 10, lz, 3.8, -36, 120, lz - 330, -55],
    camaleon: [CM[0] + 30, CM[1], 2.7, -86, 105, CM[1] - 520, -106],
    grimr: [sx + 22, sz, 6.0, -98, 40, sz - 220, -98],
    alza: tt => { const u = sm(merTSK(tt, S.alza, S.dobla + .2)); return cEnc(sx - 20, sz, lerp(2.45, 2.65, u), -130, 60, sz - 380, -40); },
    tres: [lerp(bx, sx, .5) + 40, sz + 40, 1.9, -80, 80, sz - 560, -95] };
  const P = merPlanoSK(t, [[S.A, 'puesto', 1.03], [S.paga, 'mesa', 1.03], [S.coge - .1, 'ancho', 1.02], [S.nombre - .1, 'skiC', 1.03], [S.pueblo - .05, 'grimr', 1.05], [S.pueblo + 2.1, 'pliC', 1.04],
    [S.pueblo + 3.9, 'tenC', 1.03], [S.pueblo + 5.6, 'bruC', 1.04], [S.pueblo + 7.2, 'camaleon', 1.03], [S.pueblo + 8.6, 'skiC', 1.03], [S.piensa - .1, 'skiG', 1], [S.impropio - .1, 'grimr', 1.05],
    [S.pareja - .1, 'skiC', 1.04], [S.alza - .1, 'alza', 1], [S.dobla + 1.8, 'skiC', 1.03], [S.papelito - .1, 'tenC', 1.03], [S.recibo - .05, 'tres', 1.02], [S.tenia - .1, 'tenC', 1.05]]);
  camSet(merCamSK(t, P, C));
  /* Tenazas */
  const ten = t >= S.recibo - .3 && t < tRec + .3 ? { anim: 'da', t0: S.recibo - .3, lleva: 'papelito' } : t >= tCob - .4 && t < tCob + 1.2 ? { anim: 'cobra', t0: tCob - .4 }
    : t >= S.coge - .2 && t < tCoge + .2 ? { anim: 'da', t0: S.coge - .2, ...(t < tCoge - .34 ? { lleva: 'ganga', espada: 'ganga' } : {}) } : t < S.coge - .2 ? { anim: 'muestra', espada: 'ganga', t0: S.A }
    : { anim: merHablaSK('tenazas', t) ? 'hablar' : 'reposo', t0: S.A };
  /* el papelito: de la pinza a la mano de SKI (recibo) y de ahí a la boca de Brusca (come) */
  const mano = [sx + 34, 70, sz - 10], boca = [bx + 50, 78, bz - 12];
  const pap = t < tRec - .1 ? null : t < tRec + .35 ? (u => [lerp(tx - 120, mano[0], u), lerp(110, mano[1], u) + 30 * Math.sin(u * PI), lerp(tz - 120, mano[2], u)])(merTSK(t, tRec - .1, tRec + .35))
    : t < tCome[0] ? mano : t < tCome[0] + .25 ? (u => [lerp(mano[0], boca[0], u), lerp(mano[1], boca[1], u) + 20 * Math.sin(u * PI), lerp(mano[2], boca[2], u)])(merTSK(t, tCome[0], tCome[0] + .25)) : null;
  const GOL = [...tGo.map((a, k) => [a, 'gota', gx0 + k * 28, my + 4, Q.z0 + 8, 'tink', 0, .5]), [tCome[0] + .25, 'papel', boca[0], boca[1], boca[2], '¡ÑAM!', .3, .9]];
  merMundoSK('varadero', t, { hora: 'dia', viento: 1, faroles: .5, actores: [[sx, sz, 130, 40], [bx, bz, 100, 60], [lx, lz, 50, 50]] }, (put_, D) => {
    const alza = t >= S.alza && t < S.papelito - .1,   /* hasta el corte a Tenazas: no baja el brazo en mitad del plano */ cara = t >= S.pareja && t < S.alza ? 'risa' : t >= S.dobla + 1 && t < S.garantia ? 'neutro' : undefined;
    merTrioSK(put_, t, D, { ski: { x: sx, z: sz, anim: alza ? 'alzar' : 'reposo', t0: alza ? S.alza : S.A, dir: 1, espada: tienes && !alza ? 'ganga' : 'ninguna', doblez: tienes ? dob : undefined, expr: cara },
      brusca: { x: bx, z: bz, anim: t >= tCome[0] + .2 && t < tCome[1] + .4 ? 'come' : merEnSK(t, S.pueblo + 5.6, S.pueblo + 7.2) ? 'masticar' : 'reposo', dir: 1, t0: t >= tCome[0] ? tCome[0] + .2 : S.A,
        contrato: t >= tCome[0] + .2 && t < tCome[1] + .4 ? clamp((t - tCome[0] - .2) / (tCome[1] - tCome[0])) : undefined, traga: t >= tCome[1] - .3 && t < tCome[1] + .4 ? 1 : undefined },
      pliego: { x: lx, z: lz, anim: merEnSK(t, S.pueblo + .2, S.puebloE) ? 'escribir' : 'reposo', t0: S.pueblo + .2, lenguaModo: 'suelo', dir: 1 } });
    const RT = (typeof rep3SerSK === 'function' && typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK.tenazas ? rep3SerSK : merMonSK)(put_, t, 'tenazas', tx, tz, { ...ten, y: MER_TEN_Y_SK, k: MER_TEN_K_SK, dir: -1, luz: merLuzSK(D, tx, -100, tz) }) || {};
    merVecinosSK(put_, t, D, { sin: { cam: 1 }, calma: P.n === 'alza' ? [-300, 260, 3400, 6400] : null });
    /* GANGA AL SOL: entera y grande sobre la cabeza de SKI (y a los tres segundos, se dobla sola) */
    if (alza) { const su = sm(merTSK(t, S.alza, S.alza + .5)); merEspadaSK(put_, t, 'ganga', lerp(sx - 100, sx - 44, su), lerp(96, 192, su), sz - 2, { ang: lerp(-1.2, -.08, su), k: 1.5, doblez: dob }); }   /* (x, alto) es el centro de la hoja: el lazo queda en la mano */
    /* Ganga cambia de dueño: de la pinza a la mano de SKI, por encima del mostrador */
    if (t >= tCoge - .34 && t < tCoge) { const u = merTSK(t, tCoge - .34, tCoge); merEspadaSK(put_, t, 'ganga', lerp(tx - 100, sx + 46, u), lerp(150, 84, u) + 60 * Math.sin(u * PI), lerp(tz - 40, sz - 6, u), { ang: lerp(-.5, -2.2, u) }); }
    /* las tres gotas: de la mano de SKI al mostrador, en arco (tink, tink, tink), y la pinza se las lleva */
    tGo.forEach((a, k) => { if (t < a - .3 || t > tCob + .25) return; const c = clamp((t - a + .3) / .3), ida = sm(merTSK(t, tCob - .1, tCob + .25)), gx = gx0 + k * 28;
      merGotaSK(put_, t, lerp(sx + 60, gx, c) + ida * (tx - 60 - gx), lerp(84, my, c) + 150 * c * (1 - c) + (c >= 1 ? 3 * Math.abs(Math.sin((t - a) * 30)) * Math.exp(-(t - a) * 9) : 0) + ida * 30, lerp(sz, Q.z0 + 14 + k * 6, c), { k: 1.15 }); });
    if (pap) merPapelitoSK(put_, t, pap[0], pap[1], pap[2], { giro: t < tRec + .35 ? t * 8 : 0 });
    /* el camaleón aburrido, de fondo (se pone gris) */
    if (CM[1] - CAM.z > 300) { const g = clamp((t - S.pueblo - 7.2) / 1.2), col = [lerp(96, 150, g), lerp(176, 150, g), lerp(92, 150, g)].map(Math.round), z = CM[1];
      merMonSK(put_, t, 'camaleon', CM[0], z, { anim: 'reposo', dir: 1, color: typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK.camaleon ? (g > .5 ? 5 : 2) : col, luz: merLuzSK(D, CM[0], -80, z), noPos: 1 });
      merMonSK(put_, t, 'lagarto2', CM[0] + 165, z + 8, { anim: P.n === 'camaleon' ? 'hablar' : 'reposo', t0: S.A, dir: -1, luz: merLuzSK(D, CM[0] + 165, -80, z), noPos: 1 });
      merMonSK(put_, t, 'escarabajo4', CM[0] - 125, z - 40, { anim: 'reposo', t0: S.A, dir: 1, compra: 1, luz: merLuzSK(D, CM[0] - 125, -40, z), noPos: 1 }); }
    if (P.n === 'tenC' || P.n === 'puesto' || P.n === 'mesa') POS.tenazas = Math.min(POS.tenazas ?? H, H * .4);
    for (const G of GOL) if (t >= G[0] && t < G[0] + 1.0) put_(G[4] - 8, () => merGolpeSK(t, G));
  }, () => {
    /* el sol detrás de la espada alzada: el contrapicado a contraluz */
    if (P.n === 'alza') { const u = merTSK(t, S.alza, S.alza + 1.2), p = toPx(PJ(sx + 70, -250, sz + 600)), r = H * .22; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 2.4); g.addColorStop(0, `rgba(255,250,220,${.6 * u})`); g.addColorStop(.18, `rgba(255,230,170,${.4 * u})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.translate(p[0], p[1]); for (let k = 0; k < 12; k++) { ctx.rotate(TAU / 12); ctx.fillStyle = `rgba(255,240,200,${.07 * u * (1 - merTSK(t, S.dobla + .3, S.dobla + 1.2) * .7)})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 3, -r * .12); ctx.lineTo(r * 3, r * .12); ctx.fill(); }
      ctx.restore(); merOnoSK('boing', t, tDob, sx + 50, 262, sz - 20, { col: '#fff', k: .9, dur: .9, rot: -.12 }); }
    if (P.n === 'tres' && t > tCome[1] - .2) merOnoSK('glup.', t, tCome[1] - .1, boca[0], boca[1] + 30, boca[2], { col: '#fff', k: .7, dur: .8 }); });
  if (P.n === 'skiC' || P.n === 'skiG' || P.n === 'grimr') POS.ski = Math.max(POS.ski ?? 0, H * .66);
  if (P.n === 'alza') POS.ski = H * .8;
  if (P.n === 'pliC') POS.pliego = H * .72;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - merTSK(t, S.A, S.A + .4));
  fadeTo('#000', merTSK(t, S.END - .5, S.END));
}

/* =====================================================================
   5 · EL ENTRENAMIENTO (SKENT): la caravana por la cresta al sol bajo (siluetas: escarabajos empujando sus bolas, la Patrona delante);
   Ganga al hombro y Aguijón al lado; la noche y las tres lecciones; EL MONTAJE (el cactus que devuelve las púas y el dedo índice; Aguijón
   le quita la espada dos veces y cuenta; Pliego de rival; Brusca masca; Brusca lo arrastra y no la suelta; Aguijón asiente) y, de noche,
   el combo limpio: tajo, parada, estocada y LA RAMA DEL CACTUS CORTADA LIMPIA (parón). «¿Has visto eso?» y Ganga se dobla.
   ===================================================================== */
/* el combo: [t relativo a SKENT.combo, anim, dur] y los golpes; el parón de la rama */
const MER_COMBO_SK = { tajo: .9, parada: 1.7, estocada: 2.5, rama: 3.1, paron: .32 };
function sceneEntrenaSK(t) { const S = SKENT, CK = typeof CAMP_SK !== 'undefined' ? CAMP_SK : null, [fx, fz] = CK ? CK.FUEGO : MER_SK.CAMP.FUEGO, [cx, cz] = CK ? CK.CACTUS : MER_SK.CAMP.CACTUS, ch = CK ? 260 : 230, CB = MER_COMBO_SK;
  const RAMA = CK && CK.RAMA ? CK.RAMA : [cx + 30, -120, cz - 2], ramaY = -RAMA[1];
  const tCac = merSonSK('SKENT', 'cactus', S.cactus + .8), tPuas = merSonSK('SKENT', 'puas', S.cactus + 1.35), tQu = merSonSK('SKENT', 'quita', [S.quita1 + .9, S.quita2 + .9]),
    tCu = merSonSK('SKENT', 'cuenta', [S.uno + .3, S.dos + .3]), tArr = merSonSK('SKENT', 'arrastra', [S.arrastra + .5, S.arrastra + .6, S.arrastra + 2.6]), tAs = merSonSK('SKENT', 'asiente', S.asiente + .5),
    tDob = merSonSK('SKENT', 'dobla', S.dobla + .4), tPl = [S.pliego + .9, S.pliego + 2.2, S.pliego + 3.5], tRama = S.combo + CB.rama;
  /* el parón de la rama: el tiempo de la acción (tA) se queda quieto CB.paron s en el corte */
  const tA = t >= S.combo ? merParonSK(t, [[tRama, CB.paron]]) : t;
  const dia = t >= S.montaje && t < S.noche2, cresta = t < S.noche, hora = cresta ? 'tarde' : 'noche';
  /* --- la caravana por la cresta --- */
  const cabeza = x0 => -2300 + 150 * (t - S.caravana) + x0, CAR = [['patrona', 0], ['escarabajo1', -520], ['escarabajo2', -980], ['escarabajo3', -1440], ['aguijon', -1860], ['ski', -2120], ['pliego', -2330], ['brusca', -2560], ['escarabajo4', -2980]];
  const enCresta = x => typeof dunCrestaSK === 'function' ? dunCrestaSK(x) : [x, 2700, 0];
  /* --- los planos --- */
  const sk0 = [fx + 300, fz - 40], ag0 = [fx - 380, fz - 70], mt = CK ? [CK.ENTRENA[0], CK.ENTRENA[1]] : [cx - 200, cz], agM = [mt[0] - 300, mt[1] + 40];
  /* EL ARRASTRE: Brusca muerde la punta de Ganga (¡ÑAC!) y recula tirando; SKI va detrás por la arena sin soltarla. De arrX0 a arrX1 */
  const arrX0 = mt[0] - 640, arrX1 = mt[0] - 20, arrZ = mt[1] - 100, arrT0 = S.arrastra + .5, arrT1 = S.asiente - .4, arrEn = tt => lerp(arrX0, arrX1, Math.pow(merTSK(tt, arrT0, arrT1), .85));
  const C = {
    silueta: tt => { const u = sm(merTSK(tt, S.caravana, S.sale)); return cEnc(lerp(-1500, -900, u), 2700, .55, -480, -80, -900, -60); },
    larga: tt => { const u = sm(merTSK(tt, S.sale, S.camino)); return cEnc(lerp(-200, 300, u), 2700, .3, -400, -30, -2500, -90); },
    camino: tt => { const x = cabeza(-2120) + 60, [X, Z, h] = enCresta(x); return cEnc(X - 40, Z, 1.6, -h - 80, 90, Z - 650, -h - 100); },
    noche: tt => { const u = sm(merTSK(tt, S.noche, S.leccion1)); return cEnc(lerp(-160, -60, u), fz + 200, lerp(.6, .68, u), -110, 240, fz - 2100, -150); },
    agC: [ag0[0] + 20, ag0[1], 3.4, -60, 110, ag0[1] - 360, -75], skiC: [sk0[0] + 10, sk0[1], 3.3, -86, 100, sk0[1] - 380, -96], fuego: [lerp(ag0[0], sk0[0], .5), fz + 60, 1.7, -80, 90, fz - 700, -100],
    montaje: tt => cEnc(lerp(cx - 140, cx - 60, sm(merTSK(tt, S.montaje, S.cactus))), cz, 2.0, -130, 50, cz - 750, -110),
    cactus: [cx - 90, cz, 2.0, -110, 70, cz - 600, -115], puas: [mt[0] + 10, mt[1], 4.2, -96, 110, mt[1] - 300, -100], mano: [mt[0] + 25, mt[1], 5.2, -72, 40, mt[1] - 230, -74],
    duelo: [lerp(agM[0], mt[0], .5), cz, 1.7, -90, 90, cz - 680, -100], agCu: [agM[0] + 20, agM[1], 3.4, -60, 110, agM[1] - 360, -72],
    rival: [mt[0] - 110, mt[1], 2.6, -70, 100, mt[1] - 520, -80], bruC: [mt[0] - 610, mt[1] + 120, 3.2, -60, 110, mt[1] - 260, -70],
    arrastra: tt => cEnc(arrEn(tt) + 60, arrZ, 2.3, -45, 150, arrZ - 700, -70),
    asiente: [arrX1 - 30, arrZ, 1.8, -60, 110, arrZ - 700, -70],
    noche2: [cx - 260, cz, 1.0, -160, 80, cz - 1200, -160], combo: [cx - 120, cz, 2.0, -110, 80, cz - 620, -110], corte: [RAMA[0] + 10, RAMA[2], 4.4, -ramaY, 30, RAMA[2] - 300, -ramaY - 10],
    mira: tt => cEnc(mt[0] + 10, mt[1], lerp(3.4, 4.2, sm(merTSK(tt, S.mira, S.dobla + 1))), -90, 110, mt[1] - 300, -96) };
  const P = merPlanoSK(t, [[S.A, 'silueta', 1], [S.sale, 'larga', 1], [S.camino, 'camino', 1], [S.noche, 'noche', 1], [S.leccion1 - .1, 'agC', 1.04], [S.dos_q - .1, 'skiC', 1.03], [S.leccion2 - .1, 'agC', 1.05],
    [S.tres_q - .1, 'skiC', 1.03], [S.rapido - .1, 'agC', 1.07], [S.rapidoE - .3, 'fuego', 1.02], [S.montaje, 'montaje', 1], [S.cactus, 'cactus', 1.02], [tPuas + .1, 'puas', 1.03], [S.indice - .1, 'mano', 1.04],
    [S.quita1, 'duelo', 1.02], [S.uno - .1, 'agCu', 1.04], [S.quita2, 'duelo', 1.03], [S.dos - .1, 'agCu', 1.05], [S.pliego, 'rival', 1.02], [S.brusca, 'bruC', 1.04], [S.arrastra, 'arrastra', 1],
    [S.asiente, 'asiente', 1.03], [S.noche2, 'noche2', 1.03], [S.combo, 'combo', 1], [tRama - .02, 'corte', 1], [tRama + CB.paron + .02, 'combo', 1.02], [S.mira, 'mira', 1]]);
  camSet(merCamSK(t, P, C));
  if (P.n === 'corte' || P.n === 'combo') merTiemblaSK(t, [[tRama + CB.paron, .35, .3]]);
  /* SKI: lo que hace en cada tramo */
  const quitada = (t >= tQu[0] && t < S.uno + .9) || (t >= tQu[1] && t < S.dos + .9), dedo = t >= S.indice + .3, parches = ['pecho', 'brazo', 'hombro', ...(dedo ? ['indiceD'] : [])];
  const skA = (() => {
    if (t >= S.combo && t < S.mira) { const a = tA - S.combo; return a < CB.tajo - .3 ? { anim: 'guardia' } : a < CB.parada - .3 ? { anim: 'tajo', t0: S.combo + CB.tajo - .3 } : a < CB.estocada - .3 ? { anim: 'parada', t0: S.combo + CB.parada - .3 }
      : a < CB.rama - .3 ? { anim: 'estocada', t0: S.combo + CB.estocada - .3 } : a < CB.rama + 1.6 ? { anim: 'tajoH', t0: S.combo + CB.rama - .3, lento: tA < tRama + .01 && t >= tRama ? 1 : undefined } : { anim: 'guardia' }; }
    if (t >= S.mira) return { anim: 'reposo', expr: t >= S.visto ? 'risa' : 'neutro' };
    if (t >= arrT0 && t < S.noche2) return { anim: 'arrastrado', t0: arrT0 };
    if (t >= S.pliego && t < S.brusca) { const k = tPl.findIndex(a => t >= a - .25 && t < a + .45); return k >= 0 ? { anim: 'parada', t0: tPl[k] - .25 } : { anim: 'guardia' }; }
    if (t >= S.quita1 && t < S.pliego) { if (quitada) return { anim: 'reposo', expr: 'alarma' }; return { anim: 'guardia' }; }
    if (t >= S.cactus && t < S.quita1) return t < tCac - .3 ? { anim: 'guardia' } : t < tCac + .5 ? { anim: 'tajo', t0: tCac - .3 } : { anim: 'reposo', expr: 'dolor' };
    if (dia) return { anim: 'guardia' };
    return { anim: merHablaSK('ski', t) ? 'reposo' : 'reposo' }; })();
  /* la espada que vuela cuando Aguijón se la quita: de la mano a la arena */
  const vuelo = k => { const a = tQu[k], b = a + .95; if (t < a || t > (k ? S.dos + .9 : S.uno + .9)) return null; const u = merTSK(t, a, b);
    return u < 1 ? { x: lerp(mt[0] - 30, mt[0] + 150, u), y: 70 + 260 * 4 * u * (1 - u), z: mt[1] + 160 * u, ang: u * TAU * 2.2, vuela: 1 } : { x: mt[0] + 150, y: 30, z: mt[1] + 160, ang: PI + .5 }; };
  const esp = vuelo(0) || vuelo(1);
  const GOL = [[tCac, 'cactus', cx - 30, 120, cz - 10, '¡CHAC!', .5, .9], [tPuas, 'cactus', mt[0] + 20, 110, mt[1] - 10, '¡FSSST!', .4, .9], ...tQu.map(a => [a, 'metal', mt[0] - 40, 80, mt[1] - 6, '¡TIC!', .4, .9]),
    ...tPl.map(a => [a, 'madera', mt[0] - 80, 60, mt[1] - 6, '¡CLONC!', .35, .8]), [tArr[0], 'golpe', arrX0 + 110, 60, arrZ - 4, '¡ÑAC!', .2, .7],
    [S.combo + CB.tajo, 'metal', cx - 70, 110, cz - 10, '', .3, .5], [S.combo + CB.parada + .1, 'metal', cx - 70, 120, cz - 10, '', .3, .5], [S.combo + CB.estocada + .1, 'metal', cx - 60, 100, cz - 10, '', .3, .5],
    [tRama, 'cactus', RAMA[0], ramaY, RAMA[2] - 10, 'tsk.', .6, 1.0], [tRama + CB.paron + .45, 'arena', RAMA[0] + 50, 6, RAMA[2] - 20, 'puf.', .2, .8]];
  if (esp && !esp.vuela) GOL.push([tQu[t >= tQu[1] ? 1 : 0] + .95, 'arena', mt[0] + 150, 10, mt[1] + 150, '', .2, .7]);
  const items = (put_, D) => {
    if (cresta) {
      /* de lejos (silueta, larga) la malla de la duna va a escalones de varios píxeles: la caravana se asienta 4 u (≈1–2 px) en la arena para que ningún pie quede por encima del canto */
      const hund = P.n === 'camino' ? 0 : 4;
      for (const [id, x0] of CAR) { const x = cabeza(x0), [X, Z, h0] = enCresta(x), h = h0 - hund, L = merLuzSK(D, X, -h - 80, Z), Q = { ...(D.opcSK ? D.opcSK(X, Z, {}) : {}), y: h };
        if (id === 'ski') merSkiSK(put_, t, X, Z, { ...Q, anim: merAnimSK('alHombro') ? 'alHombro' : 'andar', t0: S.A, dir: 1, espada: 'ganga', y: Q.y ?? h, luz: L });
        else if (id === 'pliego' || id === 'brusca') merMonSK(put_, t, id, X, Z, { ...Q, anim: 'andar', t0: S.A, dir: 1, y: Q.y ?? h, luz: L });
        else if (id === 'aguijon') merMonSK(put_, t, 'aguijon', X, Z, { ...Q, anim: 'andar', t0: S.A, dir: 1, y: Q.y ?? h, luz: L });
        else if (typeof rep3CaravanaSK === 'function') { try { rep3CaravanaSK(put_, t, id, X, Z, { ...Q, y: Q.y ?? h, dir: 1, dist: x, t0: S.A, luz: L }); } catch (e) { } }
        else { merMonSK(put_, t, id === 'patrona' ? 'patrona' : 'escarabajo', X, Z, { ...Q, anim: 'rueda', var: +id.slice(-1) || 0, dir: 1, y: Q.y ?? h, luz: L, noPos: 1 }); merBolaSK(put_, t, X + 110, Z, { r: id === 'patrona' ? 120 : 90, rueda: x, y: Q.y ?? h }); } }
      return; }
    const L = (x, z) => merLuzSK(D, x, -80, z);
    if (!dia) {
      /* la noche: las lecciones junto a la hoguera; luego SKI solo con el cactus */
      if (t < S.noche2) { merTrioSK(put_, t, D, { ski: { x: sk0[0], z: sk0[1], ...skA, dir: -1, espada: 'ganga', t0: S.noche, parches },
          brusca: { x: fx - 900, z: fz + 180, anim: 'masticar', dir: 1, t0: S.noche }, pliego: { x: fx + 90, z: fz + 300, anim: 'reposo', dir: 1, t0: S.noche } });
        merMonSK(put_, t, 'aguijon', ag0[0], ag0[1], { anim: merHablaSK('aguijon', t) ? 'hablar' : 'reposo', t0: S.noche, dir: 1, luz: L(ag0[0], ag0[1]) }); }
      else { merSkiSK(put_, t, mt[0], mt[1], { ...skA, t0: skA.t0 ?? S.noche2, dir: 1, espada: 'ganga', doblez: t >= tDob ? sm(clamp((t - tDob) / .8)) : 0, parches, luz: L(mt[0], mt[1]) });
        merMonSK(put_, t, 'aguijon', fx - 300, fz + 200, { anim: 'reposo', t0: S.noche2, dir: 1, luz: L(fx, fz) });
        merMonSK(put_, t, 'brusca', fx - 520, fz + 360, { anim: 'reposo', t0: S.noche2, dir: 1, luz: L(fx, fz) }); }
    } else {
      /* el montaje (de día) */
      const enArr = t >= S.arrastra && t < S.noche2, arr = t >= arrT0 && t < S.noche2, ax = arr ? arrEn(t) : enArr ? arrX0 : mt[0], tira = arr && t < arrT1;
      const RS = merSkiSK(put_, t, ax, enArr ? arrZ : mt[1], { ...skA, t0: skA.t0 ?? S.montaje, dir: t >= S.quita1 && t < S.brusca ? -1 : 1, espada: quitada || arr ? 'ninguna' : 'ganga', parches, luz: L(ax, enArr ? arrZ : mt[1]) }) || {};
      /* las púas en la cara (del cactus hasta el índice) */
      if (t >= tPuas + .1 && t < S.quita1) put_(mt[1] - 2, () => { const s = PS(mt[1]); ctx.strokeStyle = 'rgba(250,246,220,.95)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); for (let k = 0; k < 9; k++) { const p = PJ(mt[0] + 4 + hsh(k, 2) * 26, -(98 + hsh(k, 3) * 30), mt[1] - 2);
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + (6 + 4 * hsh(k, 4)) * s, p[1] - 2 * s); ctx.stroke(); } });
      if (t >= S.quita1 && t < S.arrastra) merMonSK(put_, t, 'aguijon', t >= S.pliego ? mt[0] - 430 : agM[0], t >= S.pliego ? mt[1] + 260 : agM[1], { anim: t >= tQu[0] - .35 && t < tQu[0] + .4 || t >= tQu[1] - .35 && t < tQu[1] + .4 ? 'toque' : t >= tCu[0] - .3 && t < S.quita2 ? 'cuenta' : t >= tCu[1] - .3 ? 'cuenta' : 'reposo',
        t0: t >= tQu[1] - .35 ? (t >= tCu[1] - .3 ? tCu[1] - .3 : tQu[1] - .2) : t >= tCu[0] - .3 ? tCu[0] - .3 : tQu[0] - .2, /* toque: impacto en el cuadro 2 (.1 s/cuadro) = tQu */ n: t >= tCu[1] - .3 ? 2 : t >= tCu[0] - .3 ? 1 : 0, dir: 1, luz: L(agM[0], agM[1]) });
      if (t >= S.montaje && t < S.quita1) merMonSK(put_, t, 'aguijon', agM[0] - 200, agM[1] + 160, { anim: 'reposo', dir: 1, luz: L(agM[0], agM[1]) });
      if (t >= S.asiente - .2 && t < S.noche2) merMonSK(put_, t, 'aguijon', arrX1 - 290, arrZ + 110, { anim: t >= tAs - .28 ? 'asiente' : 'reposo', t0: tAs - .28, dir: 1, luz: L(arrX1 - 290, arrZ + 110) });
      if (esp) { if (esp.vuela) merEspadaSK(put_, t, 'ganga', esp.x, esp.y, esp.z, { ang: esp.ang, zs: esp.z - 1, estela: 1 }); else merEspadaSK(put_, t, 'ganga', esp.x, esp.y, esp.z, { ang: esp.ang, respaldo: 1, clavada: 1, angClav: .45, hunde: 6 }); }
      /* Pliego de rival: tres embestidas, SKI para las tres; Brusca masca; Brusca lo arrastra */
      if (t >= S.pliego && t < S.brusca) { const k = tPl.findIndex(a => t >= a - .5 && t < a + .4), emb = k >= 0 ? Math.sin(clamp((t - tPl[k] + .5) / .9) * PI) : 0, mar = t > tPl[2] + .5;
        merMonSK(put_, t, 'pliego', mt[0] - 240 + emb * 120, mt[1] + 10, { anim: mar ? 'asustado' : emb > .1 ? 'hablar' : 'reposo', t0: S.pliego, dir: 1, y: emb * 30, luz: L(mt[0], mt[1]) }); }
      if (t >= S.brusca && t < S.arrastra) merMonSK(put_, t, 'brusca', mt[0] - 620, mt[1] + 120, { anim: 'masticar', t0: S.brusca, dir: 1, luz: L(mt[0] - 620, mt[1]) });
      if (enArr) { /* Ganga, entera, de la mano de SKI (RS.mano) a los dientes de Brusca: la boca va en la punta en todos los cuadros; ella, de frente a él, recula */
        const BO = typeof REP3_BRUSCA_BOCA_SK !== 'undefined' && typeof rep3EspadaSK === 'function' ? REP3_BRUSCA_BOCA_SK : null, cm = 2.6, mano = RS.mano || [ax + 36, 8, arrZ];
        let pun = ax + 94; if (arr && BO) { const RE = rep3EspadaSK(put_, t, mano[0] + 3 * cm, mano[1] + 1.5 * cm, arrZ - .8, { tipo: 'ganga', ang: 0, viento: Math.floor(t * 8) % 4 / 4, luz: L(ax, arrZ) }) || {}; pun = RE.punta ? RE.punta[0] : mano[0] + 25 * cm; }
        const bxA = !arr ? arrX0 + 190 : BO ? pun + (BO[0] - 2.5) * cm : pun + 60;
        merMonSK(put_, t, 'brusca', bxA, arrZ - 1.5, { anim: arr && BO ? 'tira' : 'masticar', i: arr && BO && !tira ? 0 : undefined, t0: arr ? arrT0 : S.brusca, dir: -1, luz: L(bxA, arrZ) });
        if (arr) { /* el surco que deja SKI y la arena que levantan las pezuñas */
          put_(arrZ + 6, () => { const s = PS(arrZ), a = PJ(arrX0 - 60, -1, arrZ), b = PJ(ax - 60, -1, arrZ); ctx.fillStyle = 'rgba(8,10,30,.3)'; ctx.fillRect(a[0], a[1] - 5 * s, b[0] - a[0], 10 * s); ctx.fillStyle = 'rgba(150,165,225,.22)'; ctx.fillRect(a[0], a[1] - 8 * s, b[0] - a[0], 2.5 * s); });
          if (tira) { merPolvoSK(put_, t, Math.floor(t * 5) / 5, bxA + 20, arrZ - 6, { r: 40, n: 5, dur: .5, col: '170,180,230', rr: .28, a: .35 }); merPolvoSK(put_, t, Math.floor(t * 4) / 4 + .07, ax - 50, arrZ - 6, { r: 46, n: 5, dur: .6, col: '170,180,230', rr: .3, a: .3 }); } } }
      if (t >= S.montaje && t < S.brusca) merTrioSK(put_, t, D, { brusca: P.n === 'agCu' || t >= S.pliego ? null : { x: mt[0] - 600, z: mt[1] + 320, anim: 'masticar', dir: 1, t0: S.montaje }, pliego: t < S.pliego ? { x: mt[0] + 110, z: mt[1] + 300, anim: 'reposo', dir: -1, t0: S.montaje } : null });
    }
    /* el dedo índice de éter: un destello en la mano en S.indice */
    if (P.n === 'mano' && t >= S.indice + .3 && t < S.indice + 1.2) { const p = toPx(PJ(mt[0] + 30, -70, mt[1] - 4)), e = Math.sin(merTSK(t, S.indice + .3, S.indice + 1.2) * PI); LGF(p[0], p[1], H * .12, '170,120,255', .6 * e); }
    for (const G of GOL) if (t >= G[0] && t < G[0] + 1.0) put_(G[4] - 8, () => merGolpeSK(t, G));
  };
  const despues = () => {
    if (P.n === 'corte' && t >= tRama && t < tRama + CB.paron) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const p = toPx(PJ(RAMA[0], -ramaY, RAMA[2] - 3));
      ctx.fillStyle = 'rgba(255,255,240,.9)'; ctx.fillRect(p[0] - W * .3, p[1] - H * .004, W * .6, H * .008); ctx.restore(); }
    if (P.n === 'agCu') { const n = t >= S.dos - .1 ? 2 : 1, a0 = n === 2 ? tCu[1] : tCu[0]; merOnoSK(n === 2 ? 'dos.' : 'uno.', t, a0, agM[0] + 40, 120, agM[1] - 10, { col: '#fff', k: .9, dur: 1.4 }); }
    if (P.n === 'mira' && t >= tDob) merOnoSK('boing', t, tDob, mt[0] + 60, 170, mt[1] - 10, { col: '#fff', k: .9, dur: .9, rot: -.1 });
    };
  if (cresta) merMundoSK('dunas', t, { sitio: 'cresta', hora: 'tarde', viento: .7, actores: CAR.map(([, x0]) => { const [X, Z] = enCresta(cabeza(x0)); return [X, Z, 120, 50]; }) }, items, despues);
  else merMundoSK('campamento', t, { hora: 'noche', rama: tRama, puas: { t: tPuas, dir: -1 } }, items, despues);
  if (P.n === 'skiC' || P.n === 'mira' || P.n === 'puas') POS.ski = Math.max(POS.ski ?? 0, H * .64);
  if (P.n === 'agC' || P.n === 'agCu') POS.aguijon = H * .7;
  if (P.n === 'mano') POS.ski = H * .7;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - merTSK(t, S.A, S.A + .4));
  if (t >= S.noche - .3 && t < S.noche + .3) fadeTo('#000', 1 - Math.abs(t - S.noche) / .3);
  if (t >= S.montaje - .15 && t < S.montaje + .15) fadeTo('#fff', 1 - Math.abs(t - S.montaje) / .15);
  if (t >= S.noche2 - .3 && t < S.noche2 + .3) fadeTo('#000', 1 - Math.abs(t - S.noche2) / .3);
  fadeTo('#000', merTSK(t, S.END - .6, S.END));
}

/* =====================================================================
   LOS INSTANTES PARA EL SONIDO (C los lee con guarda: sonTiemposSK en 65_musica.js). {ESCENA: {clave: segundo | [segundos] | {…}}}.
   Son los mismos números con los que se dibuja (si C publica SON_SK, las escenas leen de ahí con merSonSK y esto sigue casando).
   ===================================================================== */
function merTiemposSK() { const D = SKDUN, V = SKVAR, P = SKPAT, G = SKGAN, N = SKENT, r2 = x => +(+x).toFixed(2), r2s = a => a.map(r2), CB = MER_COMBO_SK;
  const tRama = N.combo + CB.rama;
  return {
    SKDUN: { impacto: r2(D.cae), rueda: r2s([D.rueda, D.espada - .4]), vueltas: 9, vuela: r2s([D.espada, D.clava]), clava: r2(D.clava), brusca: r2(D.brusca), pliego: r2s([D.pliego, D.pliego + .55, D.pliego + .75]),
      sacude: r2s([D.sacude + .5, D.sacude + .9, D.sacude + 1.3]), aleta: r2(D.aleta), glup: r2(D.glup), aleja: r2(D.aleja), vaina: r2(D.vaina + .4), escupe: r2s([D.arena + .3, D.arena + .75, D.arena + 1.2]),
      levanta: r2(D.levanta + .2), mmf: r2(D.cae + .7) },
    SKVAR: { nosefia: r2(V.cartel + 2.2), camaleon: r2s([V.camaleon + .4, V.camaleon + 1.2, V.camaleon + 2.0, V.camaleon + 2.8]), gotas: r2s([V.gotas + .5, V.gotas + .85, V.gotas + 1.2, V.gotas + 1.9]),
      trato: r2(V.lagartos + 3.4), saca: r2s([V.saca1 + .5, V.saca2 + .5, V.saca3 + .5]), destellos: r2s([V.saca1 + 1.6, V.saca2 + 1.7, V.saca3 + 1.6]), rebusca: r2s([V.rebusca + .2, V.saca - .1]),
      trastos: r2s([V.rebusca + 1.65, V.rebusca + 2.15]), raspa: r2(V.rebusca + 2.7), ganga: r2(V.saca + .8), polvoGanga: r2(V.saca + .35), nic: r2(V.saca + 1.6),
      bolsillos: r2s([V.bolsillos + .3, V.bolsillos + 1.2]), arenilla: r2(V.bolsillos + 1.8) },
    SKPAT: { puerta: r2(P.dentro + .2), bola: r2(P.patrona + .2), abaco: r2s([P.escolta + 3.2]), lengua: r2(P.lengua + .2), firma: r2s([P.firma + .1, P.sello - .15]), sello: r2(P.sello + .3),
      gotas: r2s([P.adelanto + .6, P.adelanto + 1.5, P.adelanto + 2.4]), retira: r2(P.adelanto + 3.1) },
    SKGAN: { gotas: r2s([G.paga + .4, G.paga + 1.0, G.paga + 1.6]), cobra: r2(G.paga + 2.1), coge: r2(G.coge + .5), alza: r2(G.alza), dobla: r2(G.dobla + .3), recibo: r2(G.recibo + .4),
      come: r2s([G.come + .1, G.come + 2.2]), nam: r2(G.come + .35) },
    SKENT: { cactus: r2(N.cactus + .8), puas: r2(N.cactus + 1.35), dedo: r2(N.indice + .3), quita: r2s([N.quita1 + .9, N.quita2 + .9]), vuela: [r2s([N.quita1 + .9, N.quita1 + 1.85]), r2s([N.quita2 + .9, N.quita2 + 1.85])],
      cuenta: r2s([N.uno + .3, N.dos + .3]), pliego: r2s([N.pliego + .9, N.pliego + 2.2, N.pliego + 3.5]), arrastra: r2s([N.arrastra + .5, N.arrastra + .6, N.arrastra + 2.6]), asiente: r2(N.asiente + .5), toque: r2s([N.quita1 + .9, N.quita2 + .9]),
      combo: { tajo: r2(N.combo + CB.tajo), parada: r2(N.combo + CB.parada + .1), estocada: r2(N.combo + CB.estocada + .1), rama: r2(tRama) }, ramaCae: r2(tRama + CB.paron + 1.0),
      parones: [[r2(tRama), CB.paron]], dobla: r2(N.dobla + .4) } }; }
LOAD_SK.push(['Levantando las dunas…', () => { merSitiosSK(); }]);
