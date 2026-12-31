/* =====================================================================
   SKI · CAPÍTULO 2 «PRIMER CONTRATO» · ESCENAS 1–6: LA ALDEA (agente D1)
   sceneAterrizajeSK (SKATE)  El túnel de colores; la lluvia de esporas doradas sobre el bosque de setas-torre (grúa desde lo alto). SKI cae
     sobre un sombrero y rebota tres veces, cada bote más bajo (¡BOING! ¡Boing! boing.), sale despedido y cae de espaldas en el musgo (¡PLOF!).
     Un segundo después Brusca le cae encima, de pie, y sigue masticando. Plano y contraplano tumbado / la máscara (los ojos de Grímr palpitan
     con cada «Sí.» y «Peligro.»). Se levanta; LA VISTA: de espaldas ante el bosque luminoso. «…Vale. Es bonito.» La seta chica que no habla
     (silencio, un pff de esporas) y, cuando se van, abre los ojos y los mira irse.
   sceneAldeaSK (SKALD)       El sendero de setas encendidas; el cartel «BIENBENIDOS» (la B tachada, la V fina); los aldeanos salen de sus puertas;
     «Desde el último.» (y la cara de la máscara); la guirnalda; la cinta que le mide el brazo («¡Para la ropa!»); «Se anota.» / «Todavía.»;
     la visita: la olla enorme («Cabe un buey.» «No.»), el libro de visitas (firma sin mirar; los nombres tachados) y «…A cenar.» a coro.
   sceneMayorSK (SKMAY)       La casa de la Seta Mayor: té y galletas, SKI de rodillas en una mesa enana. «Se nota mucho.» (primer plano dulce y
     siniestro). La palmada; la trampilla; sube el cofre; la lengua de pergamino; las CUATRO FIRMAS (inserto del contrato: aquí, aquí, aquí y
     abajo, diminuta); «…No lo ha leído.»; la trampilla se cierra con Pliego dentro.
   sceneTroncoSK (SKTRO)      El camino; «Peligro, delante.»; desenvaina; entra gritando. Dentro, el Hongo hace punto en su mecedora. Se miran.
     EL COMBATE CÓMICO (nueve segundos, ningún golpe se repite): tajo horizontal (¡TOC! con el bastón), estocada (¡TIC!, se la desvía y se pasa),
     tajo arriba (¡TONC!: el bastón de través, a SKI le vibran los brazos), rueda para flanquearle (y se come el bastón: ¡PLONC!), el tropiezo
     que acaba en tajo (el bastón le engancha el pie), y el toque en la frente: de culo. El Hongo no se levanta ni deja de tejer.
     Luego, sentados: «cuarenta años», las bufandas, «Tres.» (las tres perchas con bufanda y las vacías), «la cláusula catorce».
   sceneAnochecerSK (SKNOC)   SKI y Brusca en lo alto de un sombrero al anochecer; las setas del bosque se encienden en azul, una a una. SKI y
     Grímr, tranquilos: el inserto del antebrazo (el éter); el silencio; Brusca le apoya la cabeza; bajan resbalando por el sombrero.
   sceneSotanoSK (SKSOT)      La aldea de noche, azul. Se cuelan en la casa y bajan por la trampilla: EL SÓTANO, estanterías hasta el techo con
     cientos de contratos firmados, sombreros y botas de forasteros que ya no están, una vela. Pliego encadenado a su escritorio, sin mirar.
     La cláusula catorce (inserto de la letra pequeña). Brusca se come un contrato. La cadena: el tajo le sale fatal (¡CLANG!, le vibran los
     brazos)… y un segundo después el eslabón se abre solo (¡clinc!).
   Lo de otros se llama con guarda y con respaldo sencillo (así se prueba solo): K (../../src/11_reparto2.js: Pliego, la Seta Mayor, los
   aldeanos, el Hongo y su utilería) · E (../../src/21_setas.js: bosqueSetasSK, aldeaSetasSK, casaMayorSK, troncoHuecoSK, sotanoContratosSK)
   · C (SON_SK). Ayudas: ald…SK. Todo es función de t; sin ctx.filter. Los instantes para el sonido: aldTiemposSK() (al final del archivo).
   ===================================================================== */

/* LOS SITIOS (cm; y hacia abajo, suelo 0). Son los de E (21_setas.js: BOSQUE_SK, ALDEA_SK, CASA_SK, TRONCO_SK, SOTANO_SK); aquí están copiados
   de su cabecera para el respaldo, y en la carga (aldSitiosSK) se leen de sus objetos si existen.
   BOSQUE: el sombrero del aterrizaje en SETA (x, z, top = lo alto del sombrero, r = radio donde se puede caer de pie; rv y cup: el dibujo de
     respaldo); SKI cae de espaldas en MUSGO; la seta chica en CHICA. La puerta del tronco del Hongo, por fuera, en PUERTA_TRONCO.
   ALDEA: la plaza en PLAZA; el cartel en CARTEL; el libro en LIBRO; la cocina (la olla) en COCINA; las puertas de las casas en PUERTAS; la casa
     de la Mayor en CASA_MAYOR; el mirador (el sombrero bajo y ancho del anochecer) en MIRADOR.
   CASA: la mesa de té en MESA (sobre a 72), el sillón de la Mayor en SILLON, la silla de SKI en SILLA; la trampilla en TRAMPILLA.
   TRONCO: la mecedora en MECEDORA (asiento a 46); la cesta de ovillos en CESTA; la puerta en PUERTA; se pelea en x −380…380, z 260…620.
   SÓTANO: el escritorio en ESCRITORIO (tablero a 78); la argolla en ARGOLLA; la escalera de la trampilla de ESC0 (techo) a ESC1 (suelo). */
const ALD_SK = {
  SETA: { x: -40, z: 1500, top: 742, r: 190, rv: 270, cup: 84, tallo: 70 }, MUSGO: [300, 1400], CHICA: [470, 1330], PUERTA_TRONCO: [-1150, 2690],
  ALDEA: { PLAZA: [0, 1900], CARTEL: [-330, 760], LIBRO: [260, 820], COCINA: [980, 1900], PUERTAS: [[-560, 2380], [420, 2520], [-980, 1900], [760, 2200]],
    CASA_MAYOR: [-260, 2700], MIRADOR: { x: 620, z: 2900, y: -300, r: 300 } },
  CASA: { MESA: [0, 520], MESA_Y: 72, SILLON: [-190, 560], SILLA: [170, 500], TRAMPILLA: { x: -40, z: 300, w: 110, d: 90 } },
  TRONCO: { MECEDORA: [150, 640], ASIENTO: 46, CESTA: [-260, 600], PUERTA: [-80, 80], FONDO: 1000 },
  SOTANO: { ESCRITORIO: [120, 860], TABLERO: 78, ARGOLLA: [-40, 900], ESC0: [-400, -330, 1165], ESC1: [-400, 0, 805], TECHO: -330 },
};
/* en la carga: los sitios de E, si ya existen */
function aldSitiosSK() { const Q = ALD_SK;
  try { if (typeof BOSQUE_SK !== 'undefined') { const B = BOSQUE_SK; if (B.SOMBRERO) Object.assign(Q.SETA, { x: B.SOMBRERO.x, z: B.SOMBRERO.z, top: -B.SOMBRERO.y, r: B.SOMBRERO.r });
      if (B.MUSGO) Q.MUSGO = B.MUSGO.slice(); if (B.CHICA) Q.CHICA = B.CHICA.slice(); if (B.TRONCO) Q.PUERTA_TRONCO = [B.TRONCO[0], B.TRONCO[1] - 60]; } } catch (e) { }
  try { if (typeof ALDEA_SK !== 'undefined') { const A = ALDEA_SK, D = Q.ALDEA; for (const k of ['CARTEL', 'LIBRO', 'COCINA', 'CASA_MAYOR']) if (A[k]) D[k] = Array.isArray(A[k]) ? A[k].slice(0, 2) : [A[k].x, A[k].z];
      if (A.PUERTAS && A.PUERTAS.length) D.PUERTAS = A.PUERTAS.map(p => Array.isArray(p) ? p.slice(0, 2) : [p.x, p.z]); if (A.MIRADOR) D.MIRADOR = { ...A.MIRADOR }; } } catch (e) { }
  try { if (typeof CASA_SK !== 'undefined' && CASA_SK.TRAMPILLA) Q.CASA.TRAMPILLA = { ...CASA_SK.TRAMPILLA }; } catch (e) { }
  try { if (typeof SOTANO_SK !== 'undefined') { const S = SOTANO_SK; if (S.ESCRITORIO) Q.SOTANO.ESCRITORIO = Array.isArray(S.ESCRITORIO) ? S.ESCRITORIO.slice(0, 2) : [S.ESCRITORIO.x, S.ESCRITORIO.z];
      if (S.ARGOLLA) Q.SOTANO.ARGOLLA = S.ARGOLLA.slice ? S.ARGOLLA.slice(0, 2) : [S.ARGOLLA.x, S.ARGOLLA.z];
      if (S.ESC0) Q.SOTANO.ESC0 = S.ESC0.slice(); if (S.ESC1) Q.SOTANO.ESC1 = S.ESC1.slice(); } } catch (e) { }
  ALD_BOTES_SK = null; }
const aldTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const aldEnSK = (t, a, b) => t >= a && t < b;
/* un instante de SON_SK[esc][k] (C; se lee al dibujar) o el de reserva */
const aldSonSK = (esc, k, def) => { let Z = null; try { Z = typeof SON_SK !== 'undefined' ? SON_SK : null; } catch (e) { Z = null; }
  const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function aldPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = argumentos de cEnc, una función (t, P) que los da o una cámara; con un empuje lento hasta el corte */
function aldCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
const aldMezclaSK = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: a.zoom * Math.pow(b.zoom / a.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* un recorrido K = [[t, x, z], …] → { x, z, mueve, dir } */
function aldRutaSK(t, K, lin) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const f = (t - a[0]) / Math.max(.01, b[0] - a[0]), u = lin ? f : sm(f), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) || (d > 1 ? 1 : 0) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], mueve: false, dir: 0 }; }
/* la y en pantalla (px) de un punto del mundo, para POS */
const aldYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];
/* el cuadro de un movimiento de una vez desde t0 (se queda en el último) y su duración */
const aldMovSK = (t, t0, anim) => clamp(Math.floor((t - t0) / SKI.ANIM_T.tres4[anim]), 0, SKI.ANIM.tres4[anim].length - 1);
const aldDurSK = anim => SKI.ANIM.tres4[anim].length * SKI.ANIM_T.tres4[anim];
/* EL PARÓN (hit-stop): la acción se queda quieta d segundos en cada golpe (la cámara y las esporas siguen) */
function aldParonSK(t, L) { let off = 0; for (const [a, d] of L) { if (t >= a && t < a + d) return a - off; if (t >= a + d) off += d; } return t - off; }
/* la línea de DLG que se está diciendo (con su cola) */
function aldLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
/* ¿quién habla? (la boca se abre y se cierra mientras se escribe su línea) */
function aldHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
/* la cara de SKI mientras dice su línea (la del bocadillo), o la de reserva */
function aldExprSK(t, def) { const d = aldLineaSK('ski', t, .3); return d && d.face && d.face.expr ? d.face.expr : def; }
/* Grímr habla (0…1): los ojos de la máscara palpitan */
function aldGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, aldTSK(t, d.t - .1, d.t + .1) * (1 - aldTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }

/* =====================================================================
   SKI EN EL MUNDO: con la máscara (sin casco) y sus parches de éter (pecho y antebrazo). o: anim, t0, i, vista, dir, expr, k, y, rot, a, luz, borde,
   sinEspada, lento, una. Con Grímr hablando, sus ojos se encienden (un halo ámbar sobre la cabeza, en LGF).
   ===================================================================== */
let ALD_ULT_SKI_SK = null;
function aldSkiSK(put_, t, x, z, o = {}) {
  const q = { parches: ['pecho', 'brazo'], casco: false, ...o }; if (o.expr === undefined) q.expr = aldExprSK(t); if (!q.expr) delete q.expr;
  if (o.i === undefined && q.t0 === undefined) q.t0 = 0;
  ALD_ULT_SKI_SK = { t, x, z, q }; let R; if (typeof skiSK === 'function') R = skiSK(put_, t, x, z, q);
  else { const f = { vista: q.vista || 'tres4', anim: q.anim || 'reposo', i: q.i ?? Math.floor(Math.max(0, t - (q.t0 || 0)) / (SKI.ANIM_T[q.vista || 'tres4'][q.anim || 'reposo'] || .3)) }; if (q.expr) f.expr = q.expr;
    put_(z - .3, () => pxDraw('ski', f, x, q.y || 0, z, { k: q.k, flip: q.dir === -1, rot: q.rot, a: q.a })); POS.ski = aldYSK(x, (q.y || 0) + 146, z); R = { cabeza: [x, (q.y || 0) + 122, z] }; }
  const g = aldGrimrSK(t); if (g > .01 && !o.sinGrimr && R && R.cabeza && z - CAM.z > 15) {
    const [hx, hy, hz] = R.cabeza, tumb = R.tumbado, rot = o.rot || 0, s = PS(hz), pul = g * (.75 + .25 * Math.sin(t * 17));
    /* la cabeza (el ojo cercano) en el mundo: de pie, un poco por debajo de la coronilla; tumbado o girado, se mueve con el giro */
    const dx = (tumb ? 30 : 6 * (o.dir === -1 ? -1 : 1)) * (o.k || 1), dy = tumb ? -6 : -16;
    let ex = hx + dx, ey = hy + dy; if (rot) { const py = (o.y || 0) + 75, vx = ex - hx, vy = ey - py, c = Math.cos(-rot), sn = Math.sin(-rot); ex = hx + vx * c - vy * sn; ey = py + vx * sn + vy * c; }
    const p = PJ(ex, -ey, hz); LGF(p[0], p[1], Math.max(14, 34 * s), '255,170,70', .5 * pul); LGF(p[0], p[1], Math.max(6, 11 * s), '255,236,170', .55 * pul); }
  return R; }

/* =====================================================================
   LOS MONSTRUOS. Brusca y los de la serie: monstruoSK (K). Los de este capítulo (pliego, mayor, niscalo, champi, amanita, cocinero, hongo):
   los de K en cuanto existan (en REP_ANIM_SK o con su función), y si no, un respaldo en píxeles pintado aquí (una vez por pose, en caché).
   o: anim, t0, i, dir, y, k, expr, rot, a, luz, borde, noPos, quien (el id de POS), habla, y los de cada uno (abre, lengua, papel…).
   ===================================================================== */
const ALD_ALTO_SK = { pliego: 52, mayor: 104, niscalo: 74, champi: 68, amanita: 120, cocinero: 82, hongo: 176, brusca: 96 };
/* los ids de K para los de aquí (el respaldo usa los suyos: niscalo/champi con o.var, amanita) */
function aldIdKSK(id, va = 0) { if (id === 'niscalo') return ['niscalo', 'aldeano1', 'aldeano4'][va % 3]; if (id === 'champi') return ['aldeano2', 'aldeano3', 'aldeano2'][va % 3];
  if (id === 'amanita') return va % 2 ? 'amanita2' : 'amanita1'; return id; }
/* las anims de K en el respaldo */
const ALD_ANIM_FB_SK = { servir: 'sirve', aplaude: 'risa', aparta: 'baston', desvia: 'baston', barre: 'baston', da: 'baston', teje: 'reposo', mira: 'reposo', correr: 'andar', ofrece: 'saluda', siniestro: 'reposo' };
function aldMonSK(put_, t, id, x, z, o = {}) {
  /* las funciones propias de K, si las hay */
  const propia = aldPropiaSK(id); if (propia) return propia(put_, t, x, z, o);
  const kid = aldIdKSK(id, o.var || 0);
  if (typeof monstruoSK === 'function' && typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK[kid]) {
    const A = REP_ANIM_SK[kid], q = { ...o }; if (o.noPos) q.pos = false; delete q.noPos; delete q.var; if (!q.quien && kid !== id && id !== 'brusca') q.quien = id;
    if (!A[q.anim]) q.anim = o.anim === 'risa' && A.aplaude ? 'aplaude' : o.anim === 'correr' && A.andar ? 'andar' : 'reposo';
    if (o.abre !== undefined && q.tapa === undefined) q.tapa = Math.round(o.abre * 75);
    const f = typeof seresSK === 'function' ? seresSK : monstruoSK; return f(put_, t, kid, x, z, q) || { cabeza: [x, 80, z], pies: [x, 0, z] }; }
  /* respaldo */
  const h = (ALD_ALTO_SK[id] || 80) * (o.k || 1), y = o.y || 0, q = ALD_ANIM_FB_SK[o.anim] ? { ...o, anim: ALD_ANIM_FB_SK[o.anim] } : o;
  put_(z - .3, () => aldMonFbSK(t, id, x, z, q));
  if (!o.noPos) POS[o.quien || id] = aldYSK(x, y + h * .92, z);
  return { cabeza: [x, y + h * .9, z], pies: [x, y, z] };
}
/* las funciones propias de K por personaje (si las publica con otro nombre, se añade aquí) */
function aldPropiaSK(id) {
  const F = { pliego: typeof pliegoSK === 'function' ? pliegoSK : null, mayor: typeof setaMayorSK === 'function' ? setaMayorSK : typeof mayorSK === 'function' ? mayorSK : null,
    hongo: typeof hongoSK === 'function' ? hongoSK : null, amanita: typeof amanitaSK === 'function' ? amanitaSK : null, cocinero: typeof rebozueloSK === 'function' ? rebozueloSK : null };
  return F[id] || null; }

/* ---------- EL RESPALDO EN PÍXELES: cada pose se pinta una vez en un lienzo pequeño (2,6 cm por píxel), se endurece y se le pone contorno ---------- */
const ALD_FB_SK = new Map();
const ALD_K_SK = 'rgb(30,24,28)';
function aldSprFbSK(key, w, h, fn) { let c = ALD_FB_SK.get(key); if (c) return c;
  const a = mk(w + 2, h + 2), g = a.getContext('2d'); g.translate(1 + w / 2, 1 + h); fn(g); if (typeof decDuroSK === 'function') decDuroSK(a, 100);
  c = mk(w + 2, h + 2); const o = c.getContext('2d'); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) o.drawImage(a, dx, dy);
  o.globalCompositeOperation = 'source-in'; o.fillStyle = ALD_K_SK; o.fillRect(0, 0, c.width, c.height); o.globalCompositeOperation = 'source-over'; o.drawImage(a, 0, 0);
  c.foot = 1 + w / 2; ALD_FB_SK.set(key, c); if (ALD_FB_SK.size > 400) ALD_FB_SK.delete(ALD_FB_SK.keys().next().value); return c; }
const aldElSK = (g, x, y, rx, ry, col, a0 = 0, a1 = TAU) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, a0, a1); g.fill(); };
const aldReSK = (g, x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
/* los ojos de los aldeanos: dos puntos negros con su brillo; cerrados (risa) son dos arcos */
function aldOjosSK(g, x, y, sep, modo) { if (modo === 'risa' || modo === 'contento') { g.strokeStyle = ALD_K_SK; g.lineWidth = 1; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * sep, y + 1, 1.5, PI, TAU); g.stroke(); } return; }
  if (modo === 'parpadeo') { for (const s of [-1, 1]) aldReSK(g, x + s * sep - 1, y, 3, 1, ALD_K_SK); return; }
  for (const s of [-1, 1]) { aldReSK(g, x + s * sep - 1, y - 1, 2, 3, ALD_K_SK); aldReSK(g, x + s * sep - 1, y - 1, 1, 1, '#fff'); } }
/* pinta la pose: id, pose (anim y cuadro), expr. Coordenadas: el pie en (0, 0), y hacia arriba negativa; mira a la derecha */
function aldFbPoseSK(id, f) {
  const { anim = 'reposo', i = 0, expr, boca, abre = 0, papel = 0, var: va = 0 } = f;
  if (id === 'niscalo' || id === 'champi' || id === 'cocinero') {
    const C = id === 'champi' ? ['rgb(236,226,210)', 'rgb(206,190,170)', 'rgb(250,244,232)'] : id === 'cocinero' ? ['rgb(242,170,40)', 'rgb(206,128,28)', 'rgb(255,206,96)'] :
      [['rgb(226,118,40)', 'rgb(180,82,30)', 'rgb(250,160,80)'], ['rgb(214,98,46)', 'rgb(160,70,34)', 'rgb(246,140,82)'], ['rgb(232,140,52)', 'rgb(186,100,36)', 'rgb(252,184,104)']][va % 3];
    const bob = anim === 'andar' ? [0, -1, 0, 0][i % 4] : anim === 'risa' ? -((i % 2)) : 0, sal = anim === 'saluda' ? Math.min(i, 2) : 0;
    return aldSprFbSK(`${id}|${anim}|${i % 4}|${expr}|${boca}|${va}`, 34, 34, g => {
      g.translate(0, bob);
      /* el pie (tallo) con bracitos y piernas */
      const pa = anim === 'andar' ? (i % 2 ? 2 : -2) : 0; aldReSK(g, -5 + pa, -4, 3, 4, 'rgb(120,84,52)'); aldReSK(g, 2 - pa, -4, 3, 4, 'rgb(120,84,52)');
      aldElSK(g, 0, -11, 7, 9, 'rgb(240,220,186)'); aldReSK(g, 3, -19, 3, 15, 'rgb(214,190,156)');
      if (id === 'cocinero') { aldReSK(g, -6, -15, 12, 11, 'rgb(250,250,244)'); aldReSK(g, -6, -15, 12, 1, 'rgb(220,214,200)'); }
      /* los brazos: saludar (la mano al sombrero), medir (estirado con la cinta), reír (a la tripa) */
      g.fillStyle = 'rgb(226,200,164)';
      if (anim === 'saluda') { aldReSK(g, 5, -22 - sal * 2, 2, 8, 'rgb(226,200,164)'); } else if (anim === 'mide') { aldReSK(g, 6, -14, 9, 2, 'rgb(226,200,164)'); aldReSK(g, 14, -15, 3, 3, 'rgb(240,230,90)'); }
      else { aldReSK(g, -9, -14, 2, 6, 'rgb(226,200,164)'); aldReSK(g, 7, -14, 2, 6, 'rgb(226,200,164)'); }
      /* la cara en el pie, bajo el sombrero */
      aldOjosSK(g, 1, -16, 3, expr); if (boca) aldElSK(g, 1, -11, 2, 1.5, 'rgb(90,40,40)'); else aldReSK(g, 0, -12, 3, 1, 'rgb(120,70,60)');
      /* el sombrero (níscalo: embudo con anillos; champiñón: cúpula blanca); al saludar se levanta */
      g.translate(0, -sal * 4); g.rotate(-sal * .08);
      aldElSK(g, 0, -21, 15, 7, C[1]); aldElSK(g, 0, -23, 14, 6, C[0]); aldElSK(g, -4, -25, 7, 2.5, C[2]);
      if (id !== 'champi') { g.strokeStyle = C[1]; g.lineWidth = 1; g.beginPath(); g.ellipse(0, -23, 9, 3.5, 0, PI * 1.1, PI * 1.9); g.stroke(); }
      if (id === 'cocinero') { aldReSK(g, -5, -33, 10, 6, 'rgb(250,250,244)'); aldElSK(g, 0, -33, 6, 3, 'rgb(250,250,244)'); } }); }
  if (id === 'amanita') return aldSprFbSK(`am|${anim}|${i % 4}|${expr}`, 40, 50, g => {
    aldReSK(g, -6, -5, 4, 5, 'rgb(90,60,50)'); aldReSK(g, 2, -5, 4, 5, 'rgb(90,60,50)'); aldElSK(g, 0, -17, 8, 13, 'rgb(246,240,226)'); aldReSK(g, -9, -24, 18, 3, 'rgb(236,226,206)');
    aldOjosSK(g, 1, -22, 3, expr || 'neutro'); aldReSK(g, -2, -18, 5, 1, ALD_K_SK); aldReSK(g, -3, -25, 7, 1, ALD_K_SK);
    aldReSK(g, 12, -46, 2, 44, 'rgb(120,86,50)'); aldReSK(g, 11, -50, 4, 4, 'rgb(200,206,214)'); aldReSK(g, 8, -18, 6, 2, 'rgb(236,226,206)');
    aldElSK(g, 0, -32, 18, 9, 'rgb(186,30,34)'); aldElSK(g, 0, -34, 17, 8, 'rgb(222,44,40)'); for (const [dx, dy] of [[-9, -36], [-2, -39], [6, -36], [11, -32], [-13, -31], [2, -33]]) aldReSK(g, dx, dy, 3, 2, 'rgb(250,246,236)'); });
  if (id === 'mayor') return aldSprFbSK(`my|${anim}|${i % 4}|${expr}|${boca}`, 44, 44, g => {
    /* la colmenilla: el cuerpo pálido, el chal lila, el bastón y el sombrero cónico de celdillas */
    const ser = anim === 'sirve' ? Math.min(i, 2) : 0, pal = anim === 'palmada';
    aldElSK(g, 0, -10, 11, 10, 'rgb(236,222,196)'); aldReSK(g, -12, -20, 24, 10, 'rgb(150,110,170)'); aldReSK(g, -12, -20, 24, 2, 'rgb(180,140,196)'); for (let k = -10; k < 12; k += 4) aldReSK(g, k, -11, 2, 3, 'rgb(150,110,170)');
    aldReSK(g, -17, -26, 2, 26, 'rgb(110,76,44)'); aldReSK(g, -19, -27, 5, 2, 'rgb(110,76,44)');
    if (pal) { aldReSK(g, -3, -26, 3, 5, 'rgb(226,206,176)'); aldReSK(g, 1, -26, 3, 5, 'rgb(226,206,176)'); } else if (ser) aldReSK(g, 8, -17 - ser, 8, 2, 'rgb(226,206,176)');
    aldOjosSK(g, 3, -24, 3, expr || 'contento'); aldReSK(g, 1, -21, 4, 1, boca ? 'rgb(110,50,50)' : 'rgb(150,100,90)'); aldReSK(g, -3, -22, 2, 1, 'rgb(230,150,140)'); aldReSK(g, 8, -22, 2, 1, 'rgb(230,150,140)');
    g.fillStyle = 'rgb(130,96,62)'; g.beginPath(); g.moveTo(-10, -27); g.quadraticCurveTo(-8, -40, 1, -43); g.quadraticCurveTo(10, -40, 12, -27); g.fill();
    for (let yy = -41; yy < -28; yy += 3) for (let xx = -9; xx < 12; xx += 4) { const sx = xx + ((yy / 3) & 1) * 2; if (Math.abs(sx - 1) < 11 - (yy + 41) * -.0 && Math.abs(sx - 1) < 3 + (yy + 43) * .75) aldReSK(g, sx, yy, 2, 2, 'rgb(84,60,40)'); } });
  if (id === 'hongo') return aldSprFbSK(`hg|${anim}|${i % 4}|${expr}|${boca}`, 90, 76, g => {
    /* el yesquero viejo: una pezuña enorme a capas, gris y parda, con gafas redondas; en su mecedora, con las agujas */
    aldReSK(g, -34, -40, 4, 40, 'rgb(96,62,36)'); aldReSK(g, 26, -36, 4, 36, 'rgb(96,62,36)'); g.strokeStyle = 'rgb(96,62,36)'; g.lineWidth = 3; g.beginPath(); g.arc(-4, -10, 40, .15, PI - .15); g.stroke();
    const capas = [['rgb(70,58,52)', 30, 30], ['rgb(118,100,84)', 28, 25], ['rgb(150,132,110)', 26, 20], ['rgb(176,160,134)', 24, 15], ['rgb(206,190,160)', 21, 10]];
    capas.forEach(([c, rx, yy], k) => aldElSK(g, 0, -10 - k * 9, rx, 12, c, PI * .98, TAU * 1.01));
    aldElSK(g, 0, -12, 30, 10, 'rgb(212,196,168)', 0, PI); aldReSK(g, -30, -14, 60, 3, 'rgb(186,170,142)');
    /* las gafas y los ojillos */
    for (const s of [-1, 1]) { g.strokeStyle = 'rgb(200,170,80)'; g.lineWidth = 1.4; g.beginPath(); g.arc(4 + s * 7, -30, 5, 0, TAU); g.stroke(); aldReSK(g, 3 + s * 7, -30, 2, expr === 'parpadeo' ? 1 : 2, ALD_K_SK); }
    aldReSK(g, 7, -30, 2, 1, 'rgb(200,170,80)'); aldReSK(g, -4, -38, 9, 2, 'rgb(90,74,64)'); aldReSK(g, 9, -38, 8, 2, 'rgb(90,74,64)');
    aldReSK(g, 0, -21, 9, boca ? 2 : 1, boca ? 'rgb(70,30,30)' : 'rgb(80,64,56)');
    /* las manitas con las agujas y el punto (una bufanda a rayas que cuelga) */
    if (anim !== 'baston') { aldReSK(g, -14, -14, 30, 3, 'rgb(170,60,60)'); aldReSK(g, -12, -11, 26, 3, 'rgb(240,220,170)'); aldReSK(g, -10, -8, 22, 4, 'rgb(170,60,60)');
      g.strokeStyle = 'rgb(210,210,220)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-14, -20 + (i % 2)); g.lineTo(-2, -12); g.moveTo(16, -20 - (i % 2)); g.lineTo(4, -12); g.stroke(); } });
  if (id === 'pliego') return aldSprFbSK(`pl|${Math.round(abre * 8)}|${expr}|${f.cadena ? 1 : 0}`, 34, 44, g => {
    /* el cofre: madera oscura con herrajes de latón; la tapa gira sobre la bisagra de atrás (abre 0…1) */
    const W_ = 24, H_ = 14, x0 = -W_ / 2;
    aldReSK(g, x0, -H_, W_, H_, 'rgb(86,52,34)'); aldReSK(g, x0, -H_, W_, 2, 'rgb(118,74,46)'); for (const xx of [x0 + 2, x0 + W_ - 4]) aldReSK(g, xx, -H_, 2, H_, 'rgb(196,150,62)');
    aldReSK(g, x0, -4, W_, 2, 'rgb(196,150,62)'); aldReSK(g, x0 + 2, -1, 3, 1, 'rgb(60,36,24)'); aldReSK(g, x0 + W_ - 5, -1, 3, 1, 'rgb(60,36,24)');
    /* la boca abierta: el hueco oscuro y los dientes de cofre */
    const an = -abre * 1.9;
    if (abre > .05) { aldReSK(g, x0 + 1, -H_ - 1, W_ - 2, 2, 'rgb(40,20,24)'); for (let k = 0; k < 6; k++) aldReSK(g, x0 + 2 + k * 4, -H_ - 2, 2, 2, 'rgb(240,232,210)'); }
    g.save(); g.translate(x0, -H_); g.rotate(an);
    aldReSK(g, 0, -9, W_, 9, 'rgb(96,58,38)'); aldReSK(g, 0, -9, W_, 2, 'rgb(130,84,52)'); aldReSK(g, 2, -9, 2, 9, 'rgb(196,150,62)'); aldReSK(g, W_ - 4, -9, 2, 9, 'rgb(196,150,62)');
    aldReSK(g, W_ / 2 - 2, -3, 4, 4, 'rgb(220,176,80)'); aldReSK(g, W_ / 2 - 1, -2, 2, 2, 'rgb(60,36,24)');
    if (abre > .05) for (let k = 0; k < 6; k++) aldReSK(g, 2 + k * 4, 0, 2, 2, 'rgb(240,232,210)');
    g.restore();
    /* los ojos: bajo la tapa, dos rendijas ámbar (asustado: redondos) */
    if (abre > .15) { const ey = -H_ - 3 - abre * 3; for (const s of [-1, 1]) aldReSK(g, 4 + s * 4, ey, expr === 'susto' ? 2 : 3, expr === 'susto' ? 3 : 1, 'rgb(255,200,90)'); }
    if (f.cadena) { aldReSK(g, x0 - 3, -6, 3, 2, 'rgb(130,134,146)'); aldReSK(g, x0 - 6, -5, 3, 2, 'rgb(100,104,116)'); } });
  return aldSprFbSK('?', 20, 30, g => aldElSK(g, 0, -15, 9, 15, 'rgb(150,150,150)'));
}
/* el respaldo en el mundo: el cuadro de la pose con el pie en (x, y, z), su sombra y su luz */
function aldMonFbSK(t, id, x, z, o) {
  if (z - CAM.z < 15) return; const A = { niscalo: .14, champi: .14, cocinero: .14, amanita: .3, mayor: .45, hongo: .5, pliego: .3 }[id] || .3, a = Math.max(0, t - (o.t0 || 0));
  const anim = o.anim || 'reposo', i = o.i ?? Math.floor(a / (anim === 'andar' || anim === 'correr' ? A * .8 : anim === 'risa' ? .12 : A * 2));
  const habla = o.habla ?? aldHablaSK(o.quien || id, t), f = { anim: anim === 'correr' ? 'andar' : anim, i, expr: o.expr, boca: habla && Math.floor(t * 9) % 2 === 0 ? 1 : 0, abre: o.abre ?? 0, var: o.var || 0, cadena: o.cadena };
  const c = aldFbPoseSK(id, f), cell = Math.max(1, Math.round(2.6 * (o.k || 1) * PS(z) * U)), [fx, fy] = toPx(PJ(x, -(o.y || 0), z));
  if (o.sombra !== false && (o.y || 0) < 40) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(40,24,20,.28)'; const w = c.width * cell * .7; ctx.fillRect(Math.round(fx - w / 2), Math.round(fy - cell), Math.round(w), cell * 2); ctx.restore(); T0(); }
  pxBlit(c, fx, fy + cell, cell, { flip: o.dir === -1, rot: o.rot, a: o.a });
}

/* =====================================================================
   LOS DECORADOS: los de E si existen (bosqueSetasSK, aldeaSetasSK, casaMayorSK, troncoHuecoSK, sotanoContratosSK: D = fn(put, t, o); luego
   D.fin()), y si no, un respaldo. items(put_, D) mete a los personajes en la misma lista de profundidad; despues() pinta encima (antes del postFx).
   o.hora: 'dia' | 'tarde' | 'noche' (el bosque y la aldea); o.trampilla (t0) en la casa; o.tono.
   ===================================================================== */
function aldDecoE_SK(kind) {
  if (kind === 'bosque') return typeof bosqueSetasSK === 'function' ? bosqueSetasSK : null;
  if (kind === 'aldea') return typeof aldeaSetasSK === 'function' ? aldeaSetasSK : null;
  if (kind === 'casa') return typeof casaMayorSK === 'function' ? casaMayorSK : null;
  if (kind === 'tronco') return typeof troncoHuecoSK === 'function' ? troncoHuecoSK : null;
  if (kind === 'sotano') return typeof sotanoContratosSK === 'function' ? sotanoContratosSK : null;
  return null; }
const ALD_TONO_SK = { dia: { tone: [255, 238, 206], vig: .55, paper: .07 }, tarde: { tone: [255, 214, 190], vig: .7, paper: .07 }, noche: { tone: [196, 214, 255], vig: .8, paper: .07 },
  casa: { tone: [255, 226, 190], vig: .7, paper: .07 }, sotano: { tone: [200, 206, 236], vig: .9, paper: .06 } };
function aldMundoSK(kind, t, o, items, despues) {
  const fn = aldDecoE_SK(kind), hora = o.hora || (kind === 'sotano' ? 'noche' : 'dia'); fill(hora === 'noche' ? '#060a18' : '#20160e'); lightsBegin(); T0();
  if (fn) { const D = fn(put, t, { noche: hora === 'noche' ? 1 : hora === 'tarde' ? .3 : 0, ...o }) || {}; items(put, D); if (DLIST.length) flush();
    if (typeof D.fin === 'function') D.fin({ despues }); else { lightsComp(0); lightsComp(1); if (despues) despues(); postFx(t, o.tono || ALD_TONO_SK[kind === 'casa' || kind === 'tronco' ? 'casa' : kind === 'sotano' ? 'sotano' : hora]); }
    return D; }
  const D = aldFondoFbSK(kind, t, { ...o, hora }); items(put, D); flush(); lightsComp(0); if (D.luces) D.luces(); lightsComp(1); if (D.encima) D.encima(); if (despues) despues();
  postFx(t, o.tono || ALD_TONO_SK[kind === 'casa' || kind === 'tronco' ? 'casa' : kind === 'sotano' ? 'sotano' : hora]); return D; }
/* la luz del decorado sobre un personaje (D.luzSK de E, o la del respaldo) */
const aldLuzSK = (D, x, y, z) => D && typeof D.luzSK === 'function' ? D.luzSK(x, y, z) : D && typeof D.luz === 'function' ? (l => l && l.k > .03 ? { col: l.col, a: Math.min(.6, l.k * .55), modo: 'screen' } : undefined)(D.luz(x, y, z)) : undefined;

/* ---------- EL RESPALDO DE LOS DECORADOS ---------- */
/* los colores del cielo por hora: arriba, horizonte, suelo lejano */
const ALD_CIELO_SK = { dia: [[255, 214, 140], [255, 240, 200], [120, 140, 70]], tarde: [[70, 54, 120], [252, 150, 96], [70, 70, 60]], noche: [[6, 10, 30], [22, 34, 70], [14, 22, 30]] };
/* las setas del bosque (x, z, alto del tallo, radio del sombrero, variante) */
const ALD_SETAS_SK = (() => { const L = []; for (let i = 0; i < 64; i++) { const z = 1300 + Math.pow(hsh(i, 1), .8) * 14000, x = (hsh(i, 2) - .5) * (2600 + z * 1.3), h = 600 + hsh(i, 3) * 1600 + z * .05, r = 180 + hsh(i, 4) * 420;
  if (Math.abs(x - ALD_SK.SETA.x) < 700 && z < 2600) continue; L.push([x, z, h, r, i % 4]); } return L; })();
const ALD_SETA_COL_SK = [[[214, 140, 70], [168, 96, 48], [246, 196, 120]], [[238, 224, 196], [196, 176, 150], [255, 248, 230]], [[200, 60, 50], [150, 38, 36], [240, 120, 100]], [[188, 150, 96], [140, 104, 64], [226, 196, 140]]];
/* una seta gigante en el mundo: el tallo, las láminas (por debajo, si se ven), la cúpula con su luz y sus lunares; o.noche: brillo azul */
function aldSetaTorreSK(t, x, z, h, r, v, o = {}) { if (z - CAM.z < 30) return; const s = PS(z), C = ALD_SETA_COL_SK[v], noche = o.hora === 'noche', tarde = o.hora === 'tarde', cup = o.cup ?? r * .34, sq = o.sq || 0;
  const tw = o.tallo ?? r * .24, b = PJ(x, 0, z), tp = PJ(x, -h, z), dk = noche ? .25 : tarde ? .55 : 1, F = c => cssc(c.map(q => q * dk));
  /* tallo: cilindro crema con su sombra a la derecha */
  ctx.fillStyle = F([232, 220, 196]); ctx.fillRect(b[0] - tw * s, tp[1], tw * 2 * s, b[1] - tp[1] + 1); ctx.fillStyle = F([190, 172, 146]); ctx.fillRect(b[0] + tw * .3 * s, tp[1], tw * .7 * s, b[1] - tp[1] + 1);
  ctx.fillStyle = F([250, 242, 224]); ctx.fillRect(b[0] - tw * .8 * s, tp[1], tw * .25 * s, b[1] - tp[1] + 1);
  /* el anillo del tallo */
  const an = PJ(x, -h * .78, z); ctx.fillStyle = F([214, 200, 176]); ctx.beginPath(); ctx.ellipse(an[0], an[1], tw * 1.5 * s, tw * .45 * s, 0, 0, PI); ctx.fill();
  /* las láminas por debajo (si la cámara está por debajo del borde) */
  const ry = r * Math.max(.06, Math.min(.36, (CAM.y + h) / Math.max(300, z - CAM.z) * -1.4 + .1)) ;
  if (CAM.y > -h) { ctx.fillStyle = noche ? 'rgb(40,90,160)' : F(C[1].map(q => q * .7)); ctx.beginPath(); ctx.ellipse(tp[0], tp[1], r * s, Math.max(2, ry * s), 0, 0, TAU); ctx.fill();
    if (noche) { ctx.strokeStyle = 'rgba(140,200,255,.55)'; ctx.lineWidth = Math.max(1, 1.5 * s); for (let k = 0; k < 14; k++) { const a = k / 14 * PI; ctx.beginPath(); ctx.moveTo(tp[0], tp[1]); ctx.lineTo(tp[0] + Math.cos(a) * r * s * .95, tp[1] + Math.sin(a) * ry * s * .9); ctx.stroke(); } } }
  /* la cúpula: media elipse con su luz de arriba a la izquierda */
  const ch = (cup - sq) * s; ctx.fillStyle = F(C[1]); ctx.beginPath(); ctx.ellipse(tp[0], tp[1], r * s * (1 + sq / 400), ch, 0, PI, TAU); ctx.lineTo(tp[0] + r * s, tp[1]); ctx.ellipse(tp[0], tp[1], r * s * (1 + sq / 400), ry * s, 0, 0, PI); ctx.fill();
  ctx.fillStyle = F(C[0]); ctx.beginPath(); ctx.ellipse(tp[0] - r * .08 * s, tp[1] - ch * .08, r * .9 * s, ch * .9, 0, PI, TAU); ctx.fill();
  ctx.fillStyle = F(C[2]); ctx.beginPath(); ctx.ellipse(tp[0] - r * .35 * s, tp[1] - ch * .55, r * .35 * s, ch * .28, -.25, 0, TAU); ctx.fill();
  /* lunares (las rojas) o escamas */
  if (v === 2 || v === 3) { ctx.fillStyle = noche ? 'rgba(150,220,255,.9)' : v === 2 ? F([252, 246, 236]) : F([120, 90, 60]); for (let k = 0; k < 9; k++) { const a = PI + .25 + hsh(k, v + x * .01) * (PI - .5), rr = .2 + .7 * hsh(k, 7 + v);
    const px = tp[0] + Math.cos(a) * r * rr * s, py = tp[1] + Math.sin(a) * ch * rr; ctx.beginPath(); ctx.ellipse(px, py, r * .07 * s, ch * .07 + 1, 0, 0, TAU); ctx.fill(); } }
  /* de noche, el sombrero brilla en azul (con o.encendida 0…1) */
  if (noche) { const e = o.encendida ?? 1; if (e > .01) { LGT(tp[0], tp[1], r * 2.4 * s, '90,170,255', .45 * e); LGT(tp[0], tp[1] + ry * s, r * 1.2 * s, '140,220,255', .35 * e);
    ctx.fillStyle = `rgba(120,200,255,${.55 * e})`; ctx.beginPath(); ctx.ellipse(tp[0], tp[1], r * s, Math.max(2, ry * s), 0, 0, PI); ctx.fill(); } }
  T0(); }
/* el bosque de respaldo: cielo, colinas lejanas de setas en siluetas, suelo de musgo con setitas y helechos, las setas-torre */
function aldBosqueFbSK(put_, t, o) { const hora = o.hora, Cc = ALD_CIELO_SK[hora], hz = CAM.ty;
  const g = ctx.createLinearGradient(0, -520, 0, hz + 10); g.addColorStop(0, cssc(Cc[0])); g.addColorStop(1, cssc(Cc[1])); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 10, -520, SW + 20, hz + 530);
  if (hora === 'noche') { ctx.fillStyle = 'rgba(230,236,255,.8)'; for (let i = 0; i < 70; i++) { const x = (hsh(i, 31) - .5) * SW, y = -500 + hsh(i, 32) * (hz + 480); if (y > hz - 20) continue; const r = .6 + hsh(i, 33) * 1.4; ctx.fillRect(x, y, r, r); } }
  /* el sol bajo entre las setas (de día, cálido) */
  if (hora !== 'noche') { const sx = hora === 'tarde' ? 160 : -260, sy = hz - (hora === 'tarde' ? 40 : 260), gs = ctx.createRadialGradient(sx, sy, 0, sx, sy, 420); gs.addColorStop(0, hora === 'tarde' ? 'rgba(255,170,110,.9)' : 'rgba(255,252,230,.95)'); gs.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = gs; ctx.fillRect(sx - 420, sy - 420, 840, 840); }
  /* siluetas lejanas: tres capas de setas de color de aire */
  for (let L = 0; L < 3; L++) { const zz = 30000 - L * 8000, s = PS(zz), col = mixc(Cc[1], Cc[2], .25 + L * .2); ctx.fillStyle = cssc(col);
    for (let i = 0; i < 26; i++) { const x = (hsh(i, 40 + L) - .5) * 60000, h = 3000 + hsh(i, 50 + L) * 6000, r = 900 + hsh(i, 60 + L) * 1600, b = PJ(x, 0, zz), tp = PJ(x, -h, zz);
      ctx.fillRect(b[0] - r * .2 * s, tp[1], r * .4 * s, b[1] - tp[1]); ctx.beginPath(); ctx.ellipse(tp[0], tp[1], r * s, r * .4 * s, 0, PI, TAU); ctx.fill(); } }
  /* el suelo: musgo hasta el horizonte */
  const gr = ctx.createLinearGradient(0, hz, 0, 520); const su = hora === 'noche' ? [[20, 34, 44], [10, 20, 26]] : hora === 'tarde' ? [[96, 80, 60], [52, 56, 36]] : [[150, 160, 80], [78, 110, 44]];
  gr.addColorStop(0, cssc(su[0])); gr.addColorStop(1, cssc(su[1])); ctx.fillStyle = gr; ctx.fillRect(-SW / 2 - 10, hz, SW + 20, 530 - hz);
  /* matas de musgo, setitas y helechos por el suelo (cerca: en la lista) */
  for (let i = 0; i < 120; i++) { const z = CAM.z + 120 + Math.pow(hsh(i, 71), 1.6) * 5000, x = CAM.x + (hsh(i, 72) - .5) * (z - CAM.z) * 2.2, k = hsh(i, 73);
    put_(z + 5, () => { if (z - CAM.z < 30) return; const s = PS(z), p = PJ(x, 0, z);
      if (k < .55) { ctx.fillStyle = hora === 'noche' ? 'rgba(30,60,70,.9)' : hora === 'tarde' ? 'rgba(80,90,46,.9)' : 'rgba(96,140,52,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (30 + 40 * k) * s, (10 + 12 * k) * s, 0, PI, TAU); ctx.fill(); }
      else if (k < .8) { const h = 14 + 22 * hsh(i, 74); ctx.fillStyle = hora === 'noche' ? 'rgb(80,90,110)' : 'rgb(236,224,200)'; ctx.fillRect(p[0] - 2 * s, p[1] - h * s, 4 * s, h * s);
        ctx.fillStyle = hora === 'noche' ? 'rgb(90,180,255)' : ['rgb(226,120,50)', 'rgb(210,60,50)', 'rgb(240,230,210)'][i % 3]; ctx.beginPath(); ctx.ellipse(p[0], p[1] - h * s, 9 * s, 5 * s, 0, PI, TAU); ctx.fill();
        if (hora === 'noche') LGT(p[0], p[1] - h * s, 60 * s, '90,170,255', .3); }
      else { ctx.strokeStyle = hora === 'noche' ? 'rgba(40,80,80,.9)' : 'rgba(70,120,40,.95)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); for (let f = 0; f < 5; f++) { const a = -PI / 2 + (f - 2) * .45; ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + Math.cos(a) * 20 * s, p[1] + Math.sin(a) * 40 * s, p[0] + Math.cos(a) * 46 * s, p[1] + Math.sin(a) * 30 * s); } ctx.stroke(); }
      T0(); }); }
  for (const [x, z, h, r, v] of ALD_SETAS_SK) put_(z, () => aldSetaTorreSK(t, x, z, h, r, v, { hora, encendida: o.encendidas ? o.encendidas(x, z) : 1 }));
  return { luz: (x, y, z) => hora === 'noche' ? { k: .3, col: [90, 170, 255] } : hora === 'tarde' ? { k: .3, col: [255, 150, 100] } : { k: .25, col: [255, 220, 150] },
    luces: () => { if (hora === 'dia') { const sx = -260, sy = CAM.ty - 260; LGT(sx, sy, 900, '255,230,170', .35); } } }; }
/* el respaldo de los demás decorados (se completan con sus escenas) */
function aldFondoFbSK(kind, t, o) { if (kind === 'bosque') return aldBosqueFbSK(put, t, o);
  if (typeof aldFondoOtrosSK === 'function') return aldFondoOtrosSK(kind, t, o);
  return aldBosqueFbSK(put, t, o); }

/* ---------- LAS ESPORAS que flotan (pantalla, tres capas con paralaje; doradas de día, azules de noche) ---------- */
function aldEsporasSK(t, o = {}) { const n = o.n ?? 90, noche = o.hora === 'noche', k = o.k ?? 1, vy = o.vy ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) { const capa = i % 3, v = (8 + capa * 10) * vy, sz = Math.max(1, Math.round((1 + capa) * H / 720 * (capa === 2 ? 1.6 : 1))), px = CAM.x * (.04 + capa * .05) * U;
    const x = ((hsh(i, 1) * W + Math.sin(t * .6 + i) * 18 * (1 + capa) - px + t * (4 + capa * 3)) % W + W) % W, y = ((hsh(i, 2) * H + t * v * H / 720 + Math.cos(t * .4 + i * 1.7) * 10) % H + H) % H;
    const tw = .55 + .45 * Math.sin(t * (1.3 + hsh(i, 3)) + i), a = (.25 + capa * .2) * tw * k;
    ctx.fillStyle = noche ? `rgba(140,210,255,${a})` : `rgba(255,214,120,${a})`; ctx.fillRect(Math.round(x), Math.round(y), sz, sz);
    if (capa === 2 && i % 4 === 0) { ctx.fillStyle = noche ? `rgba(140,210,255,${a * .25})` : `rgba(255,220,140,${a * .25})`; ctx.fillRect(Math.round(x) - sz, Math.round(y) - sz, sz * 3, sz * 3); } }
  ctx.restore(); T0(); }
/* los haces de luz (de día): bandas diagonales cálidas que respiran */
function aldHacesSK(t, k = 1) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 5; i++) { const x = W * (.1 + i * .22 + .03 * Math.sin(t * .2 + i)), w = W * (.04 + .05 * hsh(i, 9)), a = (.07 + .05 * Math.sin(t * .5 + i * 2)) * k;
    const g = ctx.createLinearGradient(x, 0, x + W * .35, H); g.addColorStop(0, `rgba(255,232,170,${a})`); g.addColorStop(1, 'rgba(255,232,170,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x + w, -10); ctx.lineTo(x + w + W * .35, H + 10); ctx.lineTo(x + W * .35, H + 10); ctx.fill(); }
  ctx.restore(); T0(); }

/* =====================================================================
   LOS GOLPES CON PESO (cómicos): el destello, una estrella de cómic cálida, las esporas o astillas que saltan y la onomatopeya pegada al mundo
   G = [t, tipo, x, y, z, texto, fuerza] · tipo: bote (cúpula de seta), musgo, golpe, madera (el bastón), metal, cadena, papel, palmada
   ===================================================================== */
function aldOnoSK(s, t, t0, x, y, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y + a * 16), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 170 * (o.k ?? 1))), Math.min(Math.round(H / 50), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.1);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#2a1610'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
const ALD_GOLPE_COL_SK = { bote: '#ffe08a', musgo: '#d8f0a0', golpe: '#ffd25a', madera: '#ffcf8a', metal: '#fff2c0', cadena: '#e8eef8', papel: '#fff6e0', palmada: '#ffe08a' };
function aldGolpeSK(t, G) { const [t0, tipo, x, y, z, txt, f] = G, a = t - t0; if (a < 0 || a > .9 || z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z);
  ctx.save(); ctx.lineCap = 'round';
  if (tipo !== 'musgo' && tipo !== 'bote' && tipo !== 'papel') { if (a < .14) { const R = (9 + 15 * clamp(a / .05)) * s * (1 + .6 * f), n = 10; ctx.beginPath();
      for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * TAU + t0 * 5, r = (i % 2 ? .42 : 1) * R * (i % 2 ? 1 : .8 + .4 * hsh(i, t0)); ctx[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); } ctx.closePath();
      ctx.fillStyle = '#2a1610'; ctx.fill(); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(.82, .82); ctx.translate(-p[0], -p[1]); ctx.fillStyle = tipo === 'metal' || tipo === 'cadena' ? '#fff6d6' : '#ffd25a'; ctx.fill(); ctx.restore();
      LGF(p[0], p[1], 70 * s * (1 + f), '255,236,190', .5 * (1 - a / .14)); }
    const e = clamp(a / .28); if (e < 1) for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + t0 * 3, r0 = (14 + e * 30) * s, r1 = r0 + (8 + 10 * hsh(i, t0)) * s * (1 - e * .5);
      ctx.strokeStyle = `rgba(255,248,220,${1 - e})`; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * r1, p[1] + Math.sin(an) * r1); ctx.stroke(); } }
  /* lo que salta: esporas doradas (bote, musgo), astillas (madera), chispas (metal, cadena), trocitos de papel */
  { const n = tipo === 'musgo' ? 26 : tipo === 'bote' ? 18 : 12, cell = Math.max(1, Math.round(2.6 * s * U * 1.3)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const an = -PI / 2 + (hsh(i, t0 * 7) - .5) * (tipo === 'bote' ? 2.8 : 2.4), v = (120 + 260 * hsh(i, t0 * 3)) * (.6 + f), tt = Math.min(a, .9), gk = tipo === 'musgo' || tipo === 'bote' ? 140 : 490;
      const q = toPx(PJ(x + Math.cos(an) * v * tt * .6, -(y + Math.max(-y, -Math.sin(an) * v * tt - gk * tt * tt)), z - 3)); if (a > .8) continue;
      ctx.fillStyle = tipo === 'musgo' || tipo === 'bote' ? (i % 3 ? '#ffd87a' : '#fff3c4') : tipo === 'madera' ? (i % 2 ? '#a0703c' : '#e8c890') : tipo === 'papel' ? (i % 2 ? '#f4ead0' : '#c8b890') : (i % 2 ? '#fff6c0' : '#ffffff');
      ctx.globalAlpha = clamp(1 - a / .8); ctx.fillRect(Math.round(q[0] / cell) * cell, Math.round(q[1] / cell) * cell, cell, cell); } ctx.restore(); }
  ctx.restore(); T0();
  aldOnoSK(txt, t, t0 + .02, x, y + 34, z, { col: ALD_GOLPE_COL_SK[tipo], k: .9 + f * .6, rot: (hsh(t0, 2) - .5) * .4, dur: .55 + .35 * f, a: G[7] ?? 1 }); }

/* =====================================================================
   1 · ATERRIZAJE (SKATE)
   ===================================================================== */
/* LA CAÍDA Y LOS BOTES: una sola función de t para todos los planos → { x, y, z, rot, anim, i, expr, en: 'aire' | 'seta' | 'musgo' }
   Cae sobre el sombrero (bote1), rebota (alto), otra vez (medio), otra (poco) y sale despedido por el borde; aterriza de espaldas en el musgo. */
function aldTechoSetaSK(x, sq = 0) { const S = ALD_SK.SETA, d = clamp(Math.abs(x - S.x) / S.r); return -(S.top - sq - 30 * d * d); }
function aldBotesSK() { const S = SKATE, Q = ALD_SK.SETA, M = ALD_SK.MUSGO;
  const B = [[S.cae - .9, Q.x - 100, -(Q.top + 1400)], [S.bote1, Q.x - 70, aldTechoSetaSK(Q.x - 70)], [S.bote2, Q.x + 50, aldTechoSetaSK(Q.x + 50)], [S.bote3, Q.x + 150, aldTechoSetaSK(Q.x + 150)], [S.musgo, M[0], 0]];
  return { B, alt: [0, 330, 150, 70], fuerza: [1, .62, .3] }; }
let ALD_BOTES_SK = null;
function aldCaidaSK(t) { const S = SKATE, Bt = ALD_BOTES_SK || (ALD_BOTES_SK = aldBotesSK()), B = Bt.B, M = ALD_SK.MUSGO;
  if (t >= S.musgo) return { x: M[0], y: 0, z: M[1], rot: 0, en: 'musgo' };
  let k = 0; while (k < B.length - 2 && t >= B[k + 1][0]) k++;
  const a = B[k], b = B[k + 1], u = aldTSK(t, a[0], b[0]), y = lerp(-a[2], -b[2], u) + Bt.alt[k] * 4 * u * (1 - u);
  /* z: sobre el sombrero hasta el último bote; luego hacia el musgo */
  const z = k < 3 ? ALD_SK.SETA.z - 30 : lerp(ALD_SK.SETA.z - 30, M[1], u);
  const rot = k === 0 ? -.3 - u * .6 : k === 1 ? -TAU * sm(u) - .9 * (1 - u) : k === 2 ? -PI * sm(u) : -PI - PI * .5 * u;
  return { x: lerp(a[1], b[1], u), y, z, rot, en: 'aire', k, u }; }
/* SKI tumbado de espaldas en el musgo: el sprite de pie girado un cuarto de vuelta (la cara al cielo) y hundido hasta el suelo */
const ALD_TUMBA_SK = { rot: -PI / 2, y: -52 };
function sceneAterrizajeSK(t) { const S = SKATE, Q = ALD_SK.SETA, M = ALD_SK.MUSGO, CH = ALD_SK.CHICA;
  /* --- EL TÚNEL: SKI y Brusca dando vueltas entre los mundos --- */
  if (t < S.esporas) { if (typeof tunelMundosSK === 'function') tunelMundosSK(t, S.tunel, { dur: S.esporas - S.tunel + .05, vel: 1.1 }); else fill('#fff');
    const a = t - S.tunel, cS = Math.max(2, Math.round(H / 720 * (3.2 + a * .7))), cB = Math.max(2, Math.round(H / 720 * (2.2 + a * .5)));
    try { const cb = elencoCanvas('brusca', { anim: 'reposo', i: Math.floor(a * 6) % 4 }); pxBlit(cb, W * (.62 + .05 * Math.sin(a * 1.7)), H * (.36 + .04 * Math.cos(a * 2.1)) + cb.height * cB * .5, cB, { rot: -a * 2.4 }); } catch (e) { }
    const cs = elencoCanvas('ski', { vista: 'tres4', anim: 'esquiva', i: 2, parches: 'pecho,brazo', expr: 'alarma' }); pxBlit(cs, W * (.44 + .04 * Math.sin(a * 1.3)), H * (.52 + .03 * Math.cos(a * 1.9)) + cs.height * cS * .45, cS, { rot: a * 3.1 });
    if (typeof tunelMundosSK === 'function') { const fl = aldTSK(t, S.esporas - .3, S.esporas); if (fl > 0) fadeTo('#fff', fl); }
    POS.ski = H * .5; return; }
  const BT = aldBotesSK(), Fz = BT.fuerza, K = aldCaidaSK(t);
  /* los golpes: los tres botes (cada uno más flojo), el musgo y Brusca */
  const tB = aldSonSK('SKATE', 'botes', [S.bote1, S.bote2, S.bote3]), tBr = aldSonSK('SKATE', 'brusca', S.brusca);
  const GOL = [[tB[0], 'bote', BT.B[1][1], -BT.B[1][2], Q.z - 40, '¡BOING!', 1], [tB[1], 'bote', BT.B[2][1], -BT.B[2][2], Q.z - 40, '¡Boing!', .6], [tB[2], 'bote', BT.B[3][1], -BT.B[3][2], Q.z - 40, 'boing.', .25, .8],
    [S.musgo, 'musgo', M[0], 4, M[1] - 10, '¡PLOF!', .7], [tBr, 'musgo', M[0] + 10, 40, M[1] - 12, 'puf.', .25]];
  /* el sombrero se hunde con cada bote (cada vez menos) */
  let sq = 0; tB.forEach((tb, k) => { const a = t - tb; if (a > -.04 && a < .45) sq = Math.max(sq, Q.cup * .55 * Fz[k] * (a < 0 ? 1 + a / .04 : Math.exp(-a * 9) * Math.cos(a * 22))); });
  /* Brusca: cae del cielo y aterriza de pie sobre SKI; se baja con «levanta» */
  const brY = t < tBr - .7 ? null : t < tBr ? lerp(900, 34, (aldTSK(t, tBr - .7, tBr)) ** 2) : t < S.levanta + .1 ? 34 + (t < tBr + .12 ? -8 * Math.sin(aldTSK(t, tBr, tBr + .12) * PI) : 0) : null;
  const brSalta = aldTSK(t, S.levanta + .1, S.levanta + .6), brX = t < S.levanta + .1 ? M[0] - 4 : lerp(M[0] - 4, M[0] + 120, brSalta), brYs = t >= S.levanta + .1 ? Math.max(0, 34 * (1 - brSalta) + 70 * 4 * brSalta * (1 - brSalta)) : brY;
  /* SKI levantándose: de espaldas → sentado → de pie (el giro vuelve a cero) */
  const lev = aldTSK(t, S.levanta + .35, S.levanta + 1.3);
  /* --- los planos --- */
  const C = {
    cielo: tt => { const u = eio(aldTSK(tt, S.esporas, S.cae - .1)); return aldMezclaSK(cEnc(-200, 9000, .09, -2400, -40, -2600, -3200), cEnc(Q.x + 40, Q.z, .55, -Q.top, -60, -400, -Q.top - 800), u); },
    seta: tt => { const u = sm(aldTSK(tt, S.cae, S.bote3 + .3)); return cEnc(Q.x + lerp(-20, 80, u), Q.z, 1.55, -Q.top + 60, -20, Q.z - 1450, -Q.top - 40); },
    musgo: [M[0] - 20, M[1], 3.1, -40, 90, M[1] - 520, -34],
    ski1: [M[0] - 30, M[1], 4.6, -50, 50, M[1] - 420, -60], grimr: [M[0] - 50, M[1], 7.2, -44, 20, M[1] - 330, -60],
    dos: [M[0] - 10, M[1], 4.6, -60, 60, M[1] - 400, -46], levanta: [M[0] + 30, M[1], 3.3, -80, 60, M[1] - 520, -70],
    vista: tt => { const u = sm(aldTSK(tt, S.mira_bosque, S.bonito)); return cEnc(M[0] + 170, M[1], lerp(1.55, 1.75, u), -170, 150, M[1] - 560, -150); },
    skiF: [M[0] + 10, M[1], 4.2, -110, 20, M[1] - 380, -100],
    chica: [(M[0] + CH[0]) / 2 + 30, CH[1], 4.6, -50, 90, CH[1] - 330, -40], chicaC: [CH[0] - 24, CH[1], 6.6, -42, 60, CH[1] - 280, -38],
    normal: [(M[0] + CH[0]) / 2 + 20, CH[1], 3.6, -80, 70, CH[1] - 420, -60], adios: tt => [CH[0] + 40, CH[1], lerp(5.2, 6, aldTSK(tt, S.normalE, S.END)), -30, 120, CH[1] - 260, -26] };
  const P = aldPlanoSK(t, [[S.esporas, 'cielo', 1], [S.cae - .1, 'seta', 1.0], [S.bote3 + .42, 'musgo', 1.03], [S.eliges - .2, 'ski1', 1.04], [S.si - .15, 'grimr', 1.05], [S.criterio - .2, 'ski1', 1.03],
    [S.peligro - .15, 'grimr', 1.08], [S.azar - .2, 'dos', 1.04], [S.levanta - .1, 'levanta', 1.02], [S.mira_bosque - .1, 'vista', 1], [S.bonito - .2, 'skiF', 1.05],
    [S.seta_chica - .1, 'chica', 1.03], [S.hablas + .6, 'chicaC', 1.04], [S.normal - .2, 'normal', 1.03], [S.normalE + .2, 'adios', 1]]);
  camSet(aldCamSK(t, P, C));
  /* el empujón de cámara en cada golpe y el temblor */
  let pu = 0; for (const G of GOL) { const a = t - G[0]; if (a >= 0 && a < .35) pu = Math.max(pu, G[6] * Math.exp(-a / .07)); }
  if (pu > 0) { CAM.zoom *= 1 + .05 * pu; SHY = Math.sin(t * 80) * 6 * pu * H / 720; }
  /* SKI: en el aire (de una vuelta a otra), en el musgo de espaldas, levantándose, de pie; el inserto de la máscara tumbada */
  const dirAdios = t >= S.normalE + .2 ? 1 : 1;
  aldMundoSK('bosque', t, { hora: 'dia', sombrero: { sq } }, (put_, D) => {
    const L = aldLuzSK(D, K.x, -80, K.z);
    if (K.en === 'aire') { const k = K.k, anim = k === 0 ? 'caida' : k === 3 ? 'esquiva' : 'recibe', i = k === 0 ? 0 : k === 3 ? 2 : 1, cerca = tB.some(tb => Math.abs(t - tb) < .06);
      aldSkiSK(put_, t, K.x, K.z, { anim: cerca ? 'golpe' : anim, i: cerca ? 1 : i, y: K.y - (cerca ? sq : 0), rot: cerca ? 0 : K.rot, expr: 'alarma', luz: L, sinGrimr: true }); }
    else if (t < S.levanta + .35) aldSkiSK(put_, t, M[0], M[1], { anim: 'reposo', i: 0, rot: ALD_TUMBA_SK.rot, y: ALD_TUMBA_SK.y - (t >= tBr && t < tBr + .2 ? 4 * Math.sin(aldTSK(t, tBr, tBr + .2) * PI) : 0),
      expr: t < S.musgo + .9 ? 'dolor' : t >= tBr && t < tBr + .8 ? 'dolor' : t < S.eliges ? 'parpadeo' : undefined, luz: L });
    else if (lev < 1) aldSkiSK(put_, t, M[0], M[1], { anim: lev < .5 ? 'caida' : 'levantarse', i: lev < .5 ? 1 : 2, rot: ALD_TUMBA_SK.rot * (1 - sm(lev * 1.8)), y: ALD_TUMBA_SK.y * (1 - sm(lev * 2)), expr: 'sarcasmo', luz: L });
    else if (t < S.mira_bosque - .1) aldSkiSK(put_, t, M[0], M[1], { anim: 'reposo', t0: S.levanta, luz: L });
    else if (t < S.bonito - .2) aldSkiSK(put_, t, M[0], M[1], { vista: 'espalda', anim: 'reposo', t0: S.mira_bosque, luz: L });
    else if (t < S.seta_chica) aldSkiSK(put_, t, M[0], M[1], { anim: 'reposo', t0: S.bonito, expr: t < S.bonitoE ? 'triste' : undefined, luz: L });
    else if (t < S.normal - .3) { const ag = aldTSK(t, S.seta_chica, S.seta_chica + .5); aldSkiSK(put_, t, lerp(M[0], CH[0] - 70, sm(ag)), lerp(M[1], CH[1], sm(ag)), { anim: ag < 1 ? 'andar' : 'caida', t0: S.seta_chica, i: ag < 1 ? undefined : 1, expr: t >= S.silencio_seta + 1 ? 'parpadeo' : undefined, luz: L }); }
    else if (t < S.normalE + .2) aldSkiSK(put_, t, CH[0] - 70, CH[1], { anim: t < S.normal ? 'levantarse' : 'reposo', i: t < S.normal ? 2 : undefined, t0: S.normal, luz: L });
    else { const r = aldRutaSK(t, [[S.normalE + .2, CH[0] - 70, CH[1]], [S.END + .4, CH[0] + 420, CH[1] + 40]], true); aldSkiSK(put_, t, r.x, r.z, { anim: 'andar', t0: S.normalE, dir: dirAdios, luz: L }); }
    /* Brusca */
    if (brYs != null) aldMonSK(put_, t, 'brusca', brX, M[1] - 2, { anim: 'reposo', t0: S.A, y: brYs, dir: -1, mira: t >= S.azar && t < S.levanta ? 1 : undefined, luz: L });
    else if (t >= S.levanta + .6) { const r = t < S.normalE + .4 ? aldRutaSK(t, [[S.seta_chica, M[0] + 120, M[1] + 60], [S.seta_chica + 1.6, M[0] - 40, M[1] + 130]], true) : aldRutaSK(t, [[S.normalE + .4, M[0] - 40, M[1] + 130], [S.END + .4, CH[0] + 420, CH[1] + 120]], true);
      aldMonSK(put_, t, 'brusca', r.x, r.z, { anim: r.mueve ? 'andar' : 'reposo', t0: S.A, dir: r.mueve ? 1 : -1, luz: L }); }
    /* el sombrero del aterrizaje (si el decorado es el de respaldo: el de E trae el suyo) y la seta chica */
    if (!aldDecoE_SK('bosque')) put_(Q.z, () => aldSetaTorreSK(t, Q.x, Q.z, Q.top - Q.cup, Q.rv, 0, { hora: 'dia', cup: Q.cup, sq, tallo: Q.tallo }));
    put_(CH[1], () => aldSetaChicaSK(t, CH[0], CH[1], S));
    for (const G of GOL) if (t >= G[0] && t < G[0] + .9) put_(G[4] - 8, () => aldGolpeSK(t, G));
  }, () => { aldHacesSK(t, P.n === 'cielo' || P.n === 'vista' ? 1 : .5); aldEsporasSK(t, { n: P.n === 'cielo' ? 160 : 90, k: P.n === 'cielo' ? 1.3 : 1 }); });
  /* el puntito que cae del cielo en el plano general (SKI, de lejos) */
  if (P.n === 'cielo' && t > S.cae - 1.4) { const u = aldTSK(t, S.cae - 1.4, S.cae - .1), p = toPx(PJ(Q.x - 120, -lerp(Q.top + 2400, Q.top + 500, u * u), Q.z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(40,30,40)'; const r = Math.max(2, H / 300); ctx.fillRect(p[0] - r, p[1] - r * 1.6, r * 2, r * 3.2); ctx.restore(); }
  if (P.n === 'cielo' || P.n === 'seta') POS.ski = H * .2;
  if (P.n === 'grimr' || P.n === 'ski1') POS.ski = H * .7;
  POS.grimr = POS.ski;
  fadeTo('#fff', 1 - aldTSK(t, S.esporas, S.esporas + .8));
  fadeTo('#000', aldTSK(t, S.END - .4, S.END));
}
/* la seta chica (normal, de rodilla de alto): no habla; un pff de esporas en el silencio; cuando se van, abre los ojos y los mira irse */
function aldSetaChicaSK(t, x, z, S) { if (z - CAM.z < 15) return; const conE = !!aldDecoE_SK('bosque'), s = PS(z), p = PJ(x, 0, z), h = conE ? 51 : 44, r = 22, pf = aldTSK(t, S.silencio_seta + 1.0, S.silencio_seta + 1.25), ojos = aldTSK(t, S.normalE + 1.0, S.normalE + 1.15);
  const sq = pf > 0 && pf < 1 ? Math.sin(pf * PI) * 3 : 0;
  if (!conE) { ctx.fillStyle = 'rgb(236,224,200)'; ctx.fillRect(p[0] - 5 * s, p[1] - h * s, 10 * s, h * s); ctx.fillStyle = 'rgb(200,184,156)'; ctx.fillRect(p[0] + 2 * s, p[1] - h * s, 3 * s, h * s);
  ctx.fillStyle = 'rgb(168,96,48)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - (h - sq) * s, r * s, (r * .55 - sq) * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,140,70)'; ctx.beginPath(); ctx.ellipse(p[0] - 2 * s, p[1] - (h - sq + 1) * s, r * .85 * s, (r * .48 - sq) * s, 0, PI, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(246,196,120)'; ctx.beginPath(); ctx.ellipse(p[0] - 8 * s, p[1] - (h + 7) * s, 6 * s, 2.5 * s, -.2, 0, TAU); ctx.fill(); }
  /* los ojos: se abren (dos rayas que se hacen puntos) y miran a la derecha, por donde se van */
  if (ojos > 0) { const e = Math.max(1, s * (1 + 2.5 * ojos)), mx = (t > S.normalE + 1.6 ? 2 : 0) * s; ctx.fillStyle = 'rgb(30,24,28)'; for (const dx of [-3.5, 3.5]) ctx.fillRect(p[0] + dx * s + mx - s, p[1] - h * .66 * s - e / 2, 2.2 * s, e); }
  /* el pff: una nubecita de esporas que sube de la cúpula */
  if (pf > 0 && t < S.silencio_seta + 2.6) { const a = t - S.silencio_seta - 1.0; for (let i = 0; i < 14; i++) { const an = -PI / 2 + (hsh(i, 3) - .5) * 1.4, v = 30 + 50 * hsh(i, 4), q = PJ(x + Math.cos(an) * v * a, -(h + 10) + Math.sin(an) * v * a * .8 - 6 * a, z);
    ctx.fillStyle = `rgba(255,220,130,${clamp(1 - a / 1.4) * .9})`; const rr = Math.max(1.5, 2.6 * s); ctx.fillRect(q[0], q[1], rr, rr); } }
  T0(); }

/* para las cargas: los respaldos en píxeles se pintan la primera vez que se piden (así la carga no espera) */
LOAD_SK.push(['Sembrando el bosque de setas…', () => { aldSitiosSK(); ALD_BOTES_SK = aldBotesSK(); }]);

/* =====================================================================
   LOS RESPALDOS DE LA ALDEA, LA CASA, EL TRONCO Y EL SÓTANO (sencillos: E pinta los buenos)
   ===================================================================== */
function aldFondoOtrosSK(kind, t, o) {
  if (kind === 'aldea') { const D = aldBosqueFbSK(put, t, o), A = ALD_SK.ALDEA, noche = o.hora === 'noche';
    /* la plaza de tierra */
    put(A.PLAZA[1] + 1100, () => { const P = poly3([[-1400, 0, A.PLAZA[1] - 1300], [1400, 0, A.PLAZA[1] - 1300], [1400, 0, A.PLAZA[1] + 1000], [-1400, 0, A.PLAZA[1] + 1000]]); if (P) { ctx.fillStyle = noche ? 'rgb(30,34,52)' : 'rgb(196,160,108)'; ctx.fill(P); } T0(); });
    A.PUERTAS.forEach(([x, z], i) => put(z + 40, () => aldCasitaFbSK(t, x, z + 40, i, noche)));
    put(A.CASA_MAYOR[1] + 40, () => aldCasitaFbSK(t, A.CASA_MAYOR[0], A.CASA_MAYOR[1] + 40, 7, noche, 1.5));
    put(A.CARTEL[1], () => aldCartelFbSK(A.CARTEL[0], A.CARTEL[1]));
    put(A.LIBRO[1], () => aldLibroFbSK(t, A.LIBRO[0], A.LIBRO[1]));
    put(A.COCINA[1], () => aldOllaFbSK(t, A.COCINA[0], A.COCINA[1], noche));
    const M = A.MIRADOR; put(M.z + 20, () => aldSetaTorreSK(t, M.x, M.z + 20, -M.y - 40, M.r, 3, { hora: o.hora, cup: 40, tallo: 60, encendida: o.encienden != null ? aldTSK(t, o.encienden, o.encienden + 1) : 1 }));
    return D; }
  if (kind === 'casa') return aldCasaFbSK(t, o);
  if (kind === 'tronco') return aldTroncoFbSK(t, o);
  if (kind === 'sotano') return aldSotanoFbSK(t, o);
  return aldBosqueFbSK(put, t, o); }
/* una casita en el pie de una seta: el tallo gordo con su puerta redonda, dos ventanas y el sombrero de tejado */
function aldCasitaFbSK(t, x, z, i, noche, k = 1) { aldSetaTorreSK(t, x, z, 420 * k, 320 * k, i % 4, { hora: noche ? 'noche' : 'dia', tallo: 150 * k, cup: 120 * k });
  if (z - CAM.z < 30) return; const s = PS(z), p = PJ(x, 0, z), d = PJ(x, -150, z); ctx.fillStyle = noche ? 'rgb(60,40,30)' : 'rgb(110,70,40)'; ctx.beginPath(); ctx.moveTo(p[0] - 45 * s, p[1]); ctx.lineTo(p[0] - 45 * s, d[1] + 45 * s); ctx.arc(d[0], d[1] + 45 * s, 45 * s, PI, TAU); ctx.lineTo(p[0] + 45 * s, p[1]); ctx.fill();
  for (const dx of [-95, 95]) { const w = PJ(x + dx * k, -250 * k, z); ctx.fillStyle = noche ? 'rgb(255,200,110)' : 'rgb(90,70,60)'; ctx.fillRect(w[0] - 16 * s, w[1] - 16 * s, 32 * s, 32 * s); if (noche) LGT(w[0], w[1], 160 * s, '255,190,100', .5); }
  T0(); }
/* el cartel pintado a mano: «BIENBENIDOS, FORASTEROS», la B tachada y una V fina encima (la letra de Pliego) */
function aldCartelFbSK(x, z) { if (z - CAM.z < 20) return; const s = PS(z), a = PJ(x - 150, -214, z), b = PJ(x + 150, -150, z);
  ctx.fillStyle = 'rgb(100,64,38)'; for (const dx of [-120, 120]) { const q = PJ(x + dx, 0, z), r = PJ(x + dx, -214, z); ctx.fillRect(q[0] - 5 * s, r[1], 10 * s, q[1] - r[1]); }
  ctx.fillStyle = 'rgb(176,128,80)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(140,98,60)'; ctx.fillRect(a[0], b[1] - 4 * s, b[0] - a[0], 4 * s);
  const p = Math.max(1, 3.6 * s), tx = '¡BIENBENIDOS,', ty = 'FORASTEROS!'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const A = toPx(a), B = toPx(b), pp = p * U, w1 = tx.length * 6 * pp, cx = (A[0] + B[0]) / 2;
  pxText(ctx, tx, cx - w1 / 2, A[1] + 6 * pp, pp, '#f4ead8'); pxText(ctx, ty, cx - ty.length * 3 * pp, A[1] + 16 * pp, pp, '#f4ead8');
  /* la B tachada (la cuarta letra: «¡BIE·N·B…») y la V fina encima */
  const bx = cx - w1 / 2 + 5 * 6 * pp; ctx.strokeStyle = '#3a2010'; ctx.lineWidth = Math.max(1, pp * .9); ctx.beginPath(); ctx.moveTo(bx - pp, A[1] + 12 * pp); ctx.lineTo(bx + 6 * pp, A[1] + 5 * pp); ctx.stroke();
  ctx.strokeStyle = '#2a2a60'; ctx.lineWidth = Math.max(1, pp * .45); ctx.beginPath(); ctx.moveTo(bx, A[1] + .5 * pp); ctx.lineTo(bx + 2.5 * pp, A[1] + 4 * pp); ctx.lineTo(bx + 5 * pp, A[1] + .5 * pp); ctx.stroke(); ctx.restore(); T0(); }
/* el libro de visitas en su atril: dos páginas con nombres (casi todos tachados) */
function aldLibroFbSK(t, x, z) { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, 0, z), q = PJ(x, -100, z); ctx.fillStyle = 'rgb(96,62,36)'; ctx.fillRect(p[0] - 6 * s, q[1], 12 * s, p[1] - q[1]); ctx.fillRect(p[0] - 30 * s, p[1] - 4 * s, 60 * s, 4 * s);
  const a = PJ(x - 46, -126, z); ctx.fillStyle = 'rgb(120,40,40)'; ctx.fillRect(a[0] - 2 * s, a[1] - 2 * s, 96 * s, 30 * s); ctx.fillStyle = 'rgb(240,228,200)'; ctx.fillRect(a[0], a[1], 92 * s, 26 * s);
  ctx.fillStyle = 'rgba(60,40,30,.7)'; for (let i = 0; i < 7; i++) for (const c of [0, 1]) { const y = a[1] + (3 + i * 3.2) * s, x0 = a[0] + (4 + c * 46) * s; ctx.fillRect(x0, y, (22 + 14 * hsh(i, c)) * s, Math.max(1, .8 * s)); } T0(); }
/* la olla de la cocina comunal: enorme, de hierro, sobre su fuego, con su vapor */
function aldOllaFbSK(t, x, z, noche) { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, 0, z), r = 115, h = 150; const top = PJ(x, -h, z);
  ctx.fillStyle = 'rgb(60,50,44)'; ctx.beginPath(); ctx.moveTo(p[0] - r * s, top[1]); ctx.quadraticCurveTo(p[0] - r * 1.1 * s, p[1], p[0], p[1] - 4 * s); ctx.quadraticCurveTo(p[0] + r * 1.1 * s, p[1], p[0] + r * s, top[1]); ctx.fill();
  ctx.fillStyle = 'rgb(40,34,30)'; ctx.beginPath(); ctx.ellipse(top[0], top[1], r * s, 20 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,110,60)'; ctx.beginPath(); ctx.ellipse(top[0], top[1] + 3 * s, r * .88 * s, 14 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(255,150,60)'; for (let i = 0; i < 6; i++) { const fx = p[0] + (i - 2.5) * 30 * s, fh = (24 + 16 * Math.sin(t * 9 + i * 2)) * s; ctx.beginPath(); ctx.moveTo(fx - 9 * s, p[1]); ctx.lineTo(fx, p[1] - fh); ctx.lineTo(fx + 9 * s, p[1]); ctx.fill(); }
  LGT(p[0], p[1] - 20 * s, 380 * s, '255,150,70', .4);
  for (let i = 0; i < 8; i++) { const a = ((t * .35 + hsh(i, 5)) % 1), q = PJ(x + (hsh(i, 6) - .5) * 160 + Math.sin(t + i) * 20, -h - 20 - a * 260, z - 4); ctx.fillStyle = `rgba(255,250,240,${.3 * (1 - a)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (20 + 50 * a) * s, 0, TAU); ctx.fill(); }
  T0(); }

/* LA GUIRNALDA de setitas que le cuelgan al cuello (SKALD y SKMAY): un arco de setitas de colores sobre los hombros, con la cabeza de SKI */
const aldBajaSK = (anim, i) => anim === 'recibe' ? (i >= 2 && i <= 4 ? 34 : i === 5 ? 26 : 0) : anim === 'caida' && i === 1 ? 30 : 0;
function aldGuirnaldaSK(put_, R, z, o = {}) { if (!R || !R.cabeza || R.tumbado) return;
  /* la de K (sigue el cuadro de SKI: su dy, su dx); la última llamada a aldSkiSK dice cuál */
  const U_ = ALD_ULT_SKI_SK; if (typeof guirnaldaSK === 'function' && U_ && U_.z === z) { if (!U_.q.rot) guirnaldaSK(put_, U_.t, U_.x, U_.q.y || 0, z, { ...U_.q, modo: 'puesta' }); return; } const [hx, hy] = R.cabeza, dir = o.dir === -1 ? -1 : 1;
  put_(z - .6, () => { if (z - CAM.z < 15) return; const s = PS(z), cell = Math.max(1, Math.round(2.6 * s * U)), c = toPx(PJ(hx + 2 * dir, -(hy - 36 - (o.baja || 0)), z));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = 9; for (let i = 0; i < n; i++) { const a = PI * (.1 + .8 * i / (n - 1)), x = c[0] + Math.cos(a) * 9 * cell, y = c[1] + Math.sin(a) * 5 * cell - 3 * cell;
      ctx.fillStyle = ['#e2763a', '#f4ead2', '#d24a3c', '#f0b040'][i % 4]; ctx.fillRect(Math.round(x - cell * 1.5), Math.round(y - cell), cell * 3, cell * 2); ctx.fillStyle = '#f4ead2'; ctx.fillRect(Math.round(x - cell * .5), Math.round(y + cell), cell, cell);
      ctx.fillStyle = '#4a8a30'; if (i % 2) ctx.fillRect(Math.round(x + cell), Math.round(y + cell), cell * 2, cell); } ctx.restore(); T0(); }); }
/* LA CINTA DE MEDIR: de un punto a otro del mundo (amarilla, con sus rayitas) */
function aldCintaSK(put_, a, b, z, u = 1) { if (typeof cintaMedirSK === 'function') return cintaMedirSK(put_, 0, [a[0], a[1], z], [lerp(a[0], b[0], u), lerp(a[1], b[1], u), z], { comba: 4 }); put_(z - .7, () => { if (z - CAM.z < 15) return; const p = toPx(PJ(a[0], -a[1], z)), q0 = toPx(PJ(b[0], -b[1], z)), q = [lerp(p[0], q0[0], u), lerp(p[1], q0[1], u)], cell = Math.max(1, Math.round(2.6 * PS(z) * U));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = '#f2d24a'; ctx.lineWidth = cell * 1.6; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]); ctx.fillStyle = '#5a3a10'; for (let d = cell * 3; d < L; d += cell * 3) { const f = d / L; ctx.fillRect(Math.round(lerp(p[0], q[0], f)), Math.round(lerp(p[1], q[1], f)) - cell * .5, Math.max(1, cell * .5), cell); }
  ctx.restore(); T0(); }); }

/* =====================================================================
   2 · LA ALDEA (SKALD)
   ===================================================================== */
/* los aldeanos: [id, variante, de qué puerta sale, dónde se queda (x, z), retraso] (el primero es el níscalo que guía) */
const ALD_ALDEANOS_SK = [['niscalo', 0, 0, [-60, 690], 0], ['champi', 0, 1, [150, 900], .3], ['niscalo', 1, 2, [-520, 960], .15], ['niscalo', 2, 3, [330, 1020], .5],
  ['champi', 1, 0, [40, 1080], .7], ['niscalo', 1, 1, [-300, 1120], .45], ['champi', 2, 2, [240, 1180], .9], ['niscalo', 0, 3, [-120, 1240], 1.1]];
function sceneAldeaSK(t) { aldAldeaSK(); const S = SKALD, A = ALD_SK.ALDEA, CT = A.CARTEL, LB = A.LIBRO, CO = A.COCINA;
  /* SKI: llega por el sendero, se para ante el cartel; se vuelve a la gente; la visita (cortes: la olla, el libro) */
  const sk0 = [CT[0] + 120, CT[1] - 150], ola = [CO[0] - 250, CO[1] - 220], lib = [LB[0] - 90, LB[1] - 60];
  const skR = t < S.visita ? aldRutaSK(t, [[S.A, -980, 260], [S.cartel - .3, sk0[0], sk0[1]]], true) : t < S.olla - .1 ? aldRutaSK(t, [[S.visita + .6, sk0[0], sk0[1]], [S.olla + .4, sk0[0] + 330, sk0[1] + 200]], true)
    : t < S.libro - .1 ? aldRutaSK(t, [[S.olla - .1, ola[0] - 160, ola[1] - 60], [S.olla + 1.4, ola[0], ola[1]]], true) : aldRutaSK(t, [[S.libro - .1, lib[0] - 140, lib[1] - 40], [S.libro + 1.2, lib[0], lib[1]]], true);
  const brR = t < S.visita ? aldRutaSK(t, [[S.A + .5, -1120, 200], [S.cartel + .2, sk0[0] - 130, sk0[1] - 40]], true) : t < S.olla - .1 ? aldRutaSK(t, [[S.visita + 1, sk0[0] - 130, sk0[1] - 40], [S.olla + .4, sk0[0] + 150, sk0[1] + 140]], true)
    : t < S.libro - .1 ? { x: ola[0] - 170, z: ola[1] - 80, mueve: false } : { x: lib[0] - 150, z: lib[1] + 30, mueve: false };
  /* el níscalo guía: sale de su puerta, corre hasta SKI, cuelga la guirnalda (un salto), y tira de él en la visita */
  const G0 = ALD_ALDEANOS_SK[0], gp = A.PUERTAS[G0[2]], gA = [sk0[0] + 110, sk0[1] - 40];
  const giR = t < S.visita ? aldRutaSK(t, [[S.salen, gp[0], gp[1]], [S.forastero - .1, gA[0], gA[1]]], true) : t < S.olla - .1 ? aldRutaSK(t, [[S.visita, gA[0], gA[1]], [S.olla + .3, gA[0] + 360, gA[1] + 210]], true)
    : t < S.libro - .1 ? { x: ola[0] + 110, z: ola[1] - 30, mueve: false } : { x: lib[0] + 120, z: lib[1] - 50, mueve: false };
  const salto = t >= S.guirnalda && t < S.guirnalda + .7 ? Math.sin(aldTSK(t, S.guirnalda, S.guirnalda + .7) * PI) * 120 : 0;
  const tG = aldSonSK('SKALD', 'guirnalda', S.guirnalda + .35), conG = t >= tG;
  /* el champiñón de la cinta: llega con «mide», sube a un taburete y mide el brazo (la cinta se estira) */
  const mdX = sk0[0] - 70, mdZ = sk0[1] - 60, cinta = aldTSK(t, S.mide + .4, S.mide + 1.2);
  const C = {
    sendero: tt => { const u = sm(aldTSK(tt, S.A, S.cartel)); return cEnc(lerp(-760, -420, u), 700, lerp(.8, .9, u), -220, 120, -900, -170); },
    cartel: [CT[0] + 10, CT[1], 3.1, -170, -60, CT[1] - 420, -170], salen: [80, 1500, .95, -160, 90, -620, -160],
    dos: [sk0[0] + 50, sk0[1], 3.6, -70, 90, sk0[1] - 420, -70], ski: [sk0[0] + 6, sk0[1], 6.6, -116, 10, sk0[1] - 260, -110], nis: [gA[0] - 10, gA[1], 5.6, -58, 30, gA[1] - 300, -56],
    guir: [sk0[0] + 40, sk0[1], 4.6, -95, 30, sk0[1] - 360, -90], mide: [sk0[0] - 10, sk0[1], 3.3, -90, 70, sk0[1] - 460, -80],
    bru: [sk0[0] - 50, sk0[1], 3.2, -90, 80, sk0[1] - 480, -80], grimr: [sk0[0] + 4, sk0[1], 8.4, -120, 0, sk0[1] - 230, -112],
    visita: tt => { const r = aldRutaSK(tt, [[S.visita + .6, sk0[0], sk0[1]], [S.olla + .4, sk0[0] + 330, sk0[1] + 200]], true); return [r.x + 60, r.z, 2.2, -90, 90, r.z - 560, -80]; },
    olla: [CO[0] - 120, CO[1], 1.5, -150, 110, CO[1] - 900, -130], ollaSki: [ola[0] + 10, ola[1], 5.6, -114, 20, ola[1] - 280, -108], nis2: [ola[0] + 114, ola[1] - 30, 6.4, -44, 50, ola[1] - 250, -40],
    libro: [LB[0] - 40, LB[1], 2.8, -100, 80, LB[1] - 520, -90], hoja: [LB[0], LB[1], 9.5, -116, 0, LB[1] - 160, -170], coro: [lib[0] + 160, 1000, 1.35, -110, 120, -320, -110],
    ja: [lib[0] + 10, lib[1], 4.2, -100, 40, lib[1] - 380, -90] };
  const P = aldPlanoSK(t, [[S.A, 'sendero', 1], [S.cartel - .2, 'cartel', 1.07], [S.salen - .1, 'salen', 1.03], [S.forastero - .2, 'dos', 1.03], [S.tanto - .15, 'ski', 1.03], [S.ultimo - .15, 'nis', 1.06],
    [S.ultimoE - .05, 'ski', 1.02], [S.guirnalda - .15, 'guir', 1.02], [S.mide - .2, 'mide', 1.03], [S.encantadora - .2, 'bru', 1.04], [S.seanota1 - .15, 'grimr', 1.04], [S.nada - .2, 'ski', 1.04],
    [S.todavia - .15, 'grimr', 1.1], [S.visita - .1, 'visita', 1], [S.olla - .1, 'olla', 1.03], [S.bueyes - .2, 'ollaSki', 1.03], [S.no_bueyes - .15, 'nis2', 1.05], [S.no_bueyesE + .1, 'ollaSki', 1.04],
    [S.libro - .1, 'libro', 1.03], [S.tachados - .2, 'hoja', 1.06], [S.sefueron - .15, 'libro', 1.02], [S.acenar - .2, 'coro', 1.04], [S.humor - .2, 'ja', 1.04]]);
  camSet(aldCamSK(t, P, C));
  /* SKI firma el libro sin mirar (unos garabatos con la pluma) */
  const tFL = aldSonSK('SKALD', 'firma', S.firme + 1.0);
  aldMundoSK('aldea', t, { hora: 'dia' }, (put_, D) => {
    const L = x => aldLuzSK(D, x, -80, 700);
    /* SKI */
    const skDir = t >= S.encantadora - .1 && t < S.seanota1 ? -1 : skR.mueve ? (skR.dir || 1) : t >= S.salen + .6 && t < S.visita ? 1 : 1;
    const skA = skR.mueve ? { anim: 'andar', t0: S.A } : t >= tFL - .1 && t < tFL + .9 ? { anim: 'golpe', i: Math.floor((t - tFL) * 14) % 2 ? 0 : 3 } : { anim: 'reposo', t0: S.A };
    const exS = t >= S.cartel && t < S.salen ? 'sarcasmo' : t >= S.ultimoE && t < S.guirnalda ? 'parpadeo' : t >= S.no_bueyesE && t < S.libro ? 'alarma' : undefined;
    const R = aldSkiSK(put_, t, skR.x, skR.z, { ...skA, dir: skDir, expr: aldExprSK(t, exS), luz: L(skR.x) });
    if (conG) aldGuirnaldaSK(put_, R, skR.z, { dir: skDir });
    /* Brusca: detrás, masticando; en «¡A cenar!» mira a cámara */
    aldMonSK(put_, t, 'brusca', brR.x, brR.z, { anim: brR.mueve ? 'andar' : t >= S.humor + 1.6 ? 'mirar' : 'reposo', t0: S.A, dir: brR.mueve ? 1 : t >= S.libro ? 1 : -1, luz: L(brR.x) });
    /* el níscalo guía */
    if (t >= S.salen) { const sal = t >= S.salen + .2 && t < S.forastero - .4; aldMonSK(put_, t, 'niscalo', giR.x, giR.z, { anim: giR.mueve ? 'andar' : sal ? 'saluda' : t >= S.risitas && t < S.humorE ? 'risa' : 'reposo', t0: S.salen, i: sal ? Math.floor((t - S.salen) * 6) : undefined,
      dir: giR.mueve ? (giR.dir || 1) : -1, y: salto, var: 0, expr: t >= S.ultimo && t < S.ultimoE + .3 ? 'contento' : undefined, luz: L(giR.x) }); }
    /* los demás: salen de sus puertas con el sombrero en alto y se van acercando; a coro, «…A cenar.» */
    if (t >= S.salen - .2 && t < S.visita + 1.5) ALD_ALDEANOS_SK.slice(1).forEach(([id, va, pu, fin, d], k) => { const p0 = A.PUERTAS[pu % A.PUERTAS.length], t0 = S.salen + d, r = aldRutaSK(t, [[t0, p0[0], p0[1] - 60], [t0 + 2.4, fin[0], fin[1]]], true);
      if (t < t0) return; aldMonSK(put_, t, id, r.x, r.z, { anim: r.mueve ? 'andar' : t >= S.ropa && t < S.ropaE + .3 ? 'saluda' : 'reposo', t0, i: !r.mueve && t >= S.ropa ? 2 : undefined, var: va, dir: r.x < skR.x ? 1 : -1, noPos: true, luz: L(r.x) }); });
    /* el champiñón de la cinta, en su taburete */
    if (t >= S.mide - .4 && t < S.seanota1 - .2) { const ll = aldTSK(t, S.mide - .4, S.mide + .2); aldMonSK(put_, t, 'champi', lerp(mdX - 160, mdX, ll), mdZ, { anim: ll < 1 ? 'andar' : 'mide', t0: S.mide, var: 1, dir: 1, y: ll < 1 ? 0 : 38, noPos: t < S.ropa - .5, quien: 'aldea', luz: L(mdX) });
      if (ll >= 1) put_(mdZ + 1, () => { const s = PS(mdZ), p = PJ(mdX, 0, mdZ), q = PJ(mdX, -38, mdZ); ctx.fillStyle = 'rgb(120,80,50)'; ctx.fillRect(p[0] - 16 * s, q[1], 32 * s, 6 * s); ctx.fillRect(p[0] - 14 * s, q[1], 4 * s, p[1] - q[1]); ctx.fillRect(p[0] + 10 * s, q[1], 4 * s, p[1] - q[1]); T0(); });
      if (cinta > 0 && t < S.ropaE + .6) aldCintaSK(put_, [mdX + 22, 70], [skR.x + 20, 92], skR.z - 2, sm(cinta)); }
    /* a coro: todos juntos detrás de SKI en el libro */
    if (t >= S.libro - .1) ALD_ALDEANOS_SK.slice(1).forEach(([id, va], k) => { const x = lib[0] + 60 + (k - 3) * 70 + (k % 2) * 20, z = lib[1] + 260 + (k % 3) * 70, ri = t >= S.risitas && t < S.humorE;
      aldMonSK(put_, t, id, x, z, { anim: ri ? 'risa' : 'reposo', t0: S.risitas + k * .05, var: va, dir: x < lib[0] ? 1 : -1, noPos: k !== 2, quien: 'aldea', expr: t >= S.acenar && t < S.risitas ? 'contento' : undefined, luz: L(x) }); });
    /* el rebozuelo cocinero, removiendo la olla (no dice nada; ya saldrá) */
    if (t >= S.olla - .1 && t < S.libro - .1) aldMonSK(put_, t, 'cocinero', CO[0] + 150, CO[1] - 90, { anim: 'reposo', t0: S.A, dir: -1, noPos: true, luz: L(CO[0]) });
    /* los garabatos de la firma en el libro */
    if (t >= tFL && P.n === 'hoja') put_(LB[1] - 2, () => aldGarabatoSK(t, tFL, LB[0] - 4, -114, LB[1] - 6, .9));
  }, () => { aldEsporasSK(t, { n: 70 }); if (P.n === 'sendero' || P.n === 'salen' || P.n === 'coro') aldHacesSK(t, .6); });
  if (P.n === 'cartel' || P.n === 'olla' || P.n === 'salen' || P.n === 'sendero') { POS.ski = H * .8; POS.niscalo = POS.niscalo ?? H * .8; }
  if (P.n === 'hoja') { POS.niscalo = H * .8; POS.ski = H * .8; }
  if (P.n === 'coro') POS.aldea = H * .8;
  if (POS.aldea === undefined) POS.aldea = H * .8;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - aldTSK(t, S.A, S.A + .5)); fadeTo('#000', aldTSK(t, S.END - .35, S.END));
}
/* una firma con pluma, de garabatos que salen de izquierda a derecha (k = escala); en el mundo */
function aldGarabatoSK(t, t0, x, y, z, k = 1, dur = .7) { const u = aldTSK(t, t0, t0 + dur); if (u <= 0 || z - CAM.z < 10) return; const s = PS(z) * k;
  ctx.strokeStyle = 'rgb(30,30,70)'; ctx.lineWidth = Math.max(1 / U, 1.2 * s); ctx.beginPath(); const n = Math.floor(30 * u);
  for (let i = 0; i <= n; i++) { const f = i / 30, p = PJ(x - 20 * k + f * 40 * k, y + Math.sin(f * 26 + t0) * 2.4 * k - Math.sin(f * 7) * 1.5 * k, z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); T0(); }

/* =====================================================================
   RESPALDOS DE INTERIOR (casa, tronco, sótano): paredes, suelo y muebles sencillos; E pinta los buenos
   ===================================================================== */
/* un cuadrilátero del mundo, relleno (pts: [x, y, z] con y hacia abajo) */
function aldParedSK(pts, col) { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); } }
/* la trampilla en el suelo (abre 0…1): el hueco oscuro con su luz de vela y la tapa que se levanta hacia atrás */
function aldTrampillaSK(T, abre, noche) { const { x, z, w, d } = T, x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
  put(1e6, () => { aldParedSK([[x0 - 6, 0, z0 - 6], [x1 + 6, 0, z0 - 6], [x1 + 6, 0, z1 + 6], [x0 - 6, 0, z1 + 6]], 'rgb(70,44,28)');
    if (abre > .02) { aldParedSK([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], 'rgb(18,10,8)'); const p = PJ(x, 0, z); LGT(p[0], p[1], 260 * PS(z), '255,170,90', .5 * abre); }
    else { aldParedSK([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], 'rgb(120,80,48)'); const a = PJ(x0, 0, z), b = PJ(x1, 0, z); ctx.fillStyle = 'rgb(90,58,34)'; ctx.fillRect(a[0], a[1] - 1, b[0] - a[0], 2); } T0(); });
  if (abre > .02) put(z1 + 1, () => { const h = d * Math.sin(abre * PI), dz = d * Math.cos(abre * PI); aldParedSK([[x0, 0, z1], [x1, 0, z1], [x1, -h, z1 - dz], [x0, -h, z1 - dz]], 'rgb(132,88,52)');
    const m = PJ(x, -h * .5, z1 - dz * .5); ctx.fillStyle = 'rgb(196,150,62)'; ctx.fillRect(m[0] - 4 * PS(z), m[1] - 3 * PS(z), 8 * PS(z), 6 * PS(z)); T0(); }); }
function aldCasaFbSK(t, o) { const C = ALD_SK.CASA, ab = typeof o.trampilla === 'function' ? o.trampilla(t) : 0;
  put(2e6, () => { fill('#2a1a10'); const Y = -360;
    aldParedSK([[-520, 0, 900], [520, 0, 900], [520, Y, 900], [-520, Y, 900]], 'rgb(214,182,134)');
    aldParedSK([[-520, 0, -200], [-520, 0, 900], [-520, Y, 900], [-520, Y, -200]], 'rgb(184,150,108)'); aldParedSK([[520, 0, -200], [520, 0, 900], [520, Y, 900], [520, Y, -200]], 'rgb(176,142,100)');
    aldParedSK([[-520, 0, -200], [520, 0, -200], [520, 0, 900], [-520, 0, 900]], 'rgb(150,102,62)');
    ctx.strokeStyle = 'rgba(80,50,30,.5)'; ctx.lineWidth = 1 / U; for (let x = -480; x < 520; x += 80) { const a = PJ(x, 0, Math.max(CAM.z + 40, -200)), b = PJ(x, 0, 900); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    aldParedSK([[-520, Y, -200], [520, Y, -200], [520, Y, 900], [-520, Y, 900]], 'rgb(120,84,56)'); ctx.strokeStyle = 'rgba(70,44,28,.7)'; for (let x = -500; x < 520; x += 40) { const a = PJ(x, Y, Math.max(CAM.z + 40, -200)), b = PJ(x * .2, Y, 900); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    /* la ventana redonda del fondo (atardece) y las repisas con tarros */
    const w = PJ(260, -220, 900), s = PS(900); ctx.fillStyle = 'rgb(90,60,36)'; ctx.beginPath(); ctx.arc(w[0], w[1], 66 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,200,140)'; ctx.beginPath(); ctx.arc(w[0], w[1], 56 * s, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(90,60,36)'; ctx.fillRect(w[0] - 3 * s, w[1] - 56 * s, 6 * s, 112 * s); ctx.fillRect(w[0] - 56 * s, w[1] - 3 * s, 112 * s, 6 * s);
    for (const [sx, sy] of [[-300, -200], [-300, -120]]) { const a = PJ(sx - 110, sy, 900), b = PJ(sx + 110, sy, 900); ctx.fillStyle = 'rgb(110,72,42)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 6 * s);
      for (let k = 0; k < 6; k++) { const j = PJ(sx - 95 + k * 38, sy, 900); ctx.fillStyle = ['rgb(200,120,60)', 'rgb(160,190,120)', 'rgb(230,200,120)', 'rgb(180,110,140)'][k % 4]; ctx.fillRect(j[0], j[1] - (22 + 10 * hsh(k, sy)) * s, 22 * s, (22 + 10 * hsh(k, sy)) * s); } }
    /* la alfombra redonda de ganchillo */ const r = PJ(0, 0, 520); ctx.fillStyle = 'rgb(176,120,150)'; ctx.beginPath(); ctx.ellipse(r[0], r[1], 300 * PS(520), 300 * PS(520) * Math.max(.12, Math.abs(r[1] - PJ(0, 0, 600)[1]) / (80 * PS(520))), 0, 0, TAU); ctx.fill();
    T0(); });
  aldTrampillaSK(C.TRAMPILLA, ab);
  /* la mesa de té (redonda, de seta), el sillón de la Mayor y la sillita de SKI */
  const [mx, mz] = C.MESA; put(mz, () => { if (mz - CAM.z < 20) return; const s = PS(mz), p = PJ(mx, 0, mz), q = PJ(mx, -C.MESA_Y, mz); ctx.fillStyle = 'rgb(214,196,160)'; ctx.fillRect(p[0] - 14 * s, q[1], 28 * s, p[1] - q[1]);
    ctx.fillStyle = 'rgb(160,96,56)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 95 * s, 22 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(196,126,72)'; ctx.beginPath(); ctx.ellipse(q[0], q[1] - 3 * s, 92 * s, 19 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(246,236,214)'; ctx.beginPath(); ctx.ellipse(q[0], q[1] - 4 * s, 60 * s, 11 * s, 0, 0, TAU); ctx.fill(); T0(); });
  const [sx, sz] = C.SILLON; put(sz + 30, () => { if (sz - CAM.z < 20) return; const s = PS(sz), p = PJ(sx, 0, sz + 30); ctx.fillStyle = 'rgb(120,70,100)'; ctx.fillRect(p[0] - 60 * s, p[1] - 130 * s, 120 * s, 130 * s); ctx.fillStyle = 'rgb(150,96,128)'; ctx.fillRect(p[0] - 52 * s, p[1] - 124 * s, 104 * s, 70 * s); T0(); });
  const [cx, cz] = C.SILLA; put(cz + 20, () => { if (cz - CAM.z < 20) return; const s = PS(cz), p = PJ(cx, 0, cz + 20); ctx.fillStyle = 'rgb(140,90,52)'; ctx.fillRect(p[0] - 26 * s, p[1] - 70 * s, 52 * s, 8 * s); ctx.fillRect(p[0] - 24 * s, p[1] - 38 * s, 48 * s, 6 * s); for (const dx of [-24, 18]) ctx.fillRect(p[0] + dx * s, p[1] - 38 * s, 6 * s, 38 * s); T0(); });
  return { luces: () => { const l = PJ(0, -300, 520), w = PJ(260, -220, 900); LGT(l[0], l[1], 700 * PS(520), '255,196,130', .4); LGT(w[0], w[1], 260 * PS(900), '255,190,140', .35); },
    luzSK: () => ({ col: [255, 200, 140], a: .18, modo: 'screen' }) }; }
/* el servicio de té (utilería de K, o el respaldo): tetera, tazas y galletas que van quedando */
function aldTazasSK(put_, t, x, y, z, o = {}) { if (typeof tazasTeSK === 'function') return tazasTeSK(put_, t, x, y, z, o);
  put_(z - 2, () => { if (z - CAM.z < 20) return; const s = PS(z);
    for (const [dx, dz] of [[-40, -10], [44, -20]]) { const p = PJ(x + dx, -y, z + dz); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(p[0] - 9 * s, p[1] - 14 * s, 18 * s, 14 * s); ctx.fillStyle = 'rgb(150,90,50)'; ctx.fillRect(p[0] - 7 * s, p[1] - 14 * s, 14 * s, 3 * s);
      if (o.vapor !== false) for (let k = 0; k < 3; k++) { const a = (t * .6 + k / 3) % 1; ctx.fillStyle = `rgba(255,255,255,${.35 * (1 - a)})`; ctx.beginPath(); ctx.arc(p[0] + Math.sin(t * 2 + k) * 4 * s, p[1] - (16 + a * 40) * s, (3 + a * 6) * s, 0, TAU); ctx.fill(); } }
    if (o.tetera !== false) { const p = PJ(x - 4, -y, z + 20); ctx.fillStyle = 'rgb(176,130,196)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 16 * s, 20 * s, 16 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 16 * s, p[1] - 24 * s, 12 * s, 4 * s); }
    const n = o.galletas ?? 6; for (let k = 0; k < n; k++) { const p = PJ(x + 6 + (k % 3) * 12, -y, z - 30 + Math.floor(k / 3) * 8); ctx.fillStyle = 'rgb(214,160,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 2 * s, 6 * s, 2.5 * s, 0, 0, TAU); ctx.fill(); }
    T0(); }); }
/* EL INSERTO DEL CONTRATO: el pergamino a pantalla completa y las cuatro firmas (la última, diminuta, abajo del todo) */
function aldInsertoSK(t, S, tF) { const a = clamp((t - (S.firma1 - .35)) / .2) * clamp((S.noleido - .05 - t) / .2); if (a <= 0) return; const u = H / 720;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const ox = W * .5 + Math.sin(t * .7) * 4 * u, oy = H * .5 - (t - S.firma1) * 9 * u, sc = 1 + (t - S.firma1) * .02;
  ctx.translate(ox, oy); ctx.scale(sc, sc); ctx.rotate(-.025);
  ctx.fillStyle = '#ead9b4'; ctx.fillRect(-W * .62, -H * .62, W * 1.24, H * 1.4); ctx.fillStyle = 'rgba(160,120,70,.16)'; for (let i = 0; i < 140; i++) ctx.fillRect((hsh(i, 1) - .5) * W * 1.2, (hsh(i, 2) - .5) * H * 1.3, (20 + 80 * hsh(i, 3)) * u, Math.max(1, u));
  const px = Math.max(2, Math.round(3.2 * u)); pxText(ctx, 'CONTRATO DE SERVICIOS', -W * .3, -H * .44, px, '#4a2a18'); pxText(ctx, 'MODALIDAD: HOSPITALIDAD COMPLETA', -W * .3, -H * .36, Math.max(1, px - 1), '#6a4a30');
  ctx.fillStyle = 'rgba(70,46,30,.55)'; for (let i = 0; i < 9; i++) ctx.fillRect(-W * .3, -H * .27 + i * 18 * u, W * (.5 + .1 * hsh(i, 4)), 4 * u);
  /* las líneas de firma: aquí, aquí, aquí… y la de la letra pequeña */
  const L = [[-W * .3, -H * .04, 1], [-W * .3, H * .1, 1], [W * .02, H * .1, 1], [W * .16, H * .36, .28]];
  L.forEach(([x, y, k], i) => { ctx.fillStyle = '#4a2a18'; ctx.fillRect(x, y, W * .22 * k, Math.max(1, 2 * u * k)); pxText(ctx, 'FIRME AQUÍ', x, y + 6 * u * k, Math.max(1, Math.round(px * k * .7)), '#7a5a40');
    if (i === 3) { ctx.fillStyle = 'rgba(70,46,30,.6)'; for (let j = 0; j < 5; j++) ctx.fillRect(x - W * .08, y - (20 - j * 3.4) * u, W * .3, Math.max(1, u * .7)); }
    const g = aldTSK(t, tF[i], tF[i] + .42 * (k < 1 ? .7 : 1)); if (g > 0) { ctx.strokeStyle = '#1e1e50'; ctx.lineWidth = Math.max(1, 2.6 * u * k); ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(34 * g);
      for (let j = 0; j <= n; j++) { const f = j / 34, xx = x + 6 * u * k + f * W * .19 * k, yy = y - (10 + Math.sin(f * 24 + i) * 7 + Math.sin(f * 7) * 5) * u * k; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
      if (g < 1) { const f = n / 34, xx = x + 6 * u * k + f * W * .19 * k, yy = y - (10 + Math.sin(f * 24 + i) * 7 + Math.sin(f * 7) * 5) * u * k; ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 70 * u, yy - 90 * u); ctx.lineTo(xx + 80 * u, yy - 84 * u); ctx.closePath(); ctx.fill(); } } });
  ctx.restore();
  /* el borde (viñeta de papel) */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .5; const gr = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .7); gr.addColorStop(0, 'rgba(60,30,10,0)'); gr.addColorStop(1, 'rgba(60,30,10,1)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); }
/* la lengua de pergamino de Pliego en el suelo (respaldo de K): de la boca (x0, z) hasta x1, con renglones que aparecen (escrito 0…1) */
function aldLenguaSK(put_, x0, x1, z, u, escrito) { if (u <= 0) return; put_(z - .5, () => { if (z - CAM.z < 20) return; const xe = lerp(x0, x1, u), s = PS(z), a = PJ(x0, -12, z), b = PJ(xe, 0, z), c = PJ(xe, 0, z + 30), d = PJ(x0, -12, z + 30);
  ctx.fillStyle = 'rgb(236,222,190)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.fill();
  const r = PJ(xe, -6, z + 15); ctx.fillStyle = 'rgb(214,196,160)'; ctx.beginPath(); ctx.arc(r[0], r[1], 7 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,30,.7)'; const n = Math.floor(8 * escrito * u); for (let i = 0; i < n; i++) { const f = (i + .5) / 8, p = PJ(lerp(x0, x1, f), -lerp(12, 0, f) * .5, z + 8 + (i % 3) * 7); ctx.fillRect(p[0], p[1], 24 * s * lerp(.6, 1, hsh(i, 2)), Math.max(1, s)); }
  T0(); }); }

/* =====================================================================
   3 · LA CASA DE LA SETA MAYOR (SKMAY)
   ===================================================================== */
function sceneMayorSK(t) { const S = SKMAY, C = ALD_SK.CASA, TR = C.TRAMPILLA, [mx, mz] = C.MESA;
  const tPal = aldSonSK('SKMAY', 'palmada', S.palmada), tTr = aldSonSK('SKMAY', 'trampilla', S.trampilla), tLe = aldSonSK('SKMAY', 'lengua', S.lengua), tCi = aldSonSK('SKMAY', 'salta', S.cierra - .2) + .2;
  const tF = aldSonSK('SKMAY', 'firmas', [S.firma1, S.firma2, S.firma3, S.firma4]);
  const abre = tt => aldTSK(tt, tTr, tTr + .45) * (1 - aldTSK(tt, tCi + .55, tCi + .85));
  /* SKI entra agachado (la casa es baja para él), y se arrodilla a la mesa: no cabe en la sillita */
  const skP = [mx + 175, mz - 50], skR = aldRutaSK(t, [[S.A, 470, 180], [S.casa + 2.6, skP[0], skP[1]]], true), kneel = t >= S.casa + 2.9;
  const myP = [C.SILLON[0] + 10, C.SILLON[1] - 20];
  /* Pliego: salta de la trampilla (arco), saca la lengua hacia SKI, y vuelve a saltar dentro al cerrar */
  const pS0 = tTr + .7, pS1 = pS0 + .55, pX = TR.x + 30, pZ = TR.z + 95, pliY = t < pS0 ? -1 : t < pS1 ? Math.sin(aldTSK(t, pS0, pS1) * PI) * 70 : t < tCi - .2 ? 0 : t < tCi + .35 ? Math.sin(aldTSK(t, tCi - .2, tCi + .35) * PI) * 60 : -1;
  const pliX = t < tCi - .2 ? pX : lerp(pX, TR.x, aldTSK(t, tCi - .2, tCi + .35)), pliVis = t >= pS0 && t < tCi + .3;
  const pliZ = t < pS1 ? lerp(TR.z, pZ, aldTSK(t, pS0, pS1)) : t < tCi - .2 ? pZ : lerp(pZ, TR.z, aldTSK(t, tCi - .2, tCi + .3));
  const lenU = aldTSK(t, tLe, tLe + 1.0) * (1 - aldTSK(t, tCi - .7, tCi - .2)), escrito = aldTSK(t, S.contrato, S.contratoE - 1);
  const C_ = {
    casa: tt => { const u = sm(aldTSK(tt, S.A, S.coma - .2)); return cEnc(lerp(80, 10, u), 540, lerp(1.24, 1.36, u), -140, 80, lerp(-420, -360, u), -160); },
    mayor: [myP[0] + 30, myP[1], 3.3, -70, 40, myP[1] - 420, -80], may2: [myP[0] + 24, myP[1], 5.2, -76, 30, myP[1] - 300, -80],
    ski: [skP[0] - 10, skP[1], 3.3, -80, 40, skP[1] - 430, -86], ski2: [skP[0] + 6, skP[1], 6.4, -84, 10, skP[1] - 240, -86],
    dos: [-10, 520, 1.75, -90, 60, -60, -100], palm: [myP[0] + 10, myP[1], 4.2, -60, 30, myP[1] - 340, -60],
    tramp: [TR.x + 20, TR.z, 3.0, -30, 50, TR.z - 470, -24], pli: [pX + 40, pZ, 5.0, -34, 30, pZ - 560, -34], pli2: [pX + 12, pZ, 7.6, -28, 0, pZ - 420, -28],
    lengua: [lerp(pX, skP[0], .5), pZ, 2.4, -40, 70, pZ - 520, -40], cierra: [-20, 460, 1.6, -80, 70, -120, -90] };
  const P = aldPlanoSK(t, [[S.A, 'casa', 1], [S.coma - .2, 'mayor', 1.04], [S.huesos - .15, 'ski', 1.03], [S.senota - .2, 'mayor', 1], [S.senota + 1.5, 'may2', 1.08], [S.senotaE + .2, 'dos', 1.02],
    [S.problema - .1, 'mayor', 1.04], [S.clase - .15, 'ski2', 1.03], [S.gruñon - .15, 'may2', 1.05], [S.gruñon + 3.2, 'dos', 1.02], [S.eche - .15, 'ski2', 1.04], [S.pagamos - .15, 'mayor', 1.05],
    [tPal - .35, 'palm', 1.02], [tTr - .1, 'tramp', 1.04], [tLe - .2, 'lengua', 1.03], [S.contrato - .1, 'pli', 1.05], [S.contrato + 3.6, 'ski', 1.03], [S.contrato + 5.6, 'pli2', 1.04],
    [tF[0] - .4, 'lengua', 1], [S.noleido - .1, 'pli2', 1.06], [S.falta - .15, 'ski2', 1.03], [S.nunca - .15, 'pli', 1.06], [tCi - .6, 'cierra', 1.03]]);
  camSet(aldCamSK(t, P, C_));
  aldMundoSK('casa', t, { trampilla: abre, actores: [[skR.x, skR.z, 120], [myP[0], myP[1], 100]] }, (put_, D) => {
    const L = (x, z) => aldLuzSK(D, x, -80, z);
    /* SKI */
    const skA = skR.mueve ? { anim: 'andar', t0: S.A } : kneel ? { anim: 'caida', i: 1 } : { anim: 'reposo', t0: S.A };
    const exS = t >= S.senota + 1.5 && t < S.senotaE + 1 ? 'alarma' : t >= tPal && t < tTr + 1.5 ? 'alarma' : undefined;
    const R = aldSkiSK(put_, t, skR.x, skR.z, { ...skA, dir: -1, expr: aldExprSK(t, exS), luz: L(skR.x, skR.z) });
    aldGuirnaldaSK(put_, R, skR.z, { dir: -1, baja: aldBajaSK(skA.anim, skA.i) });
    /* la Seta Mayor: sirve el té, sonríe (con «Se nota mucho», la sonrisa se tuerce), da la palmada */
    const myA = t >= S.coma && t < S.coma + 2.6 ? 'servir' : t >= tPal - .15 && t < tPal + .6 ? 'palmada' : t >= S.senota + 1.5 && t < S.senotaE + .3 ? 'siniestra' : 'reposo';
    aldMonSK(put_, t, 'mayor', myP[0], myP[1], { anim: myA, t0: myA === 'palmada' ? tPal - .15 : S.coma, i: myA === 'servir' && !aldEnSK(t, S.coma + .3, S.coma + 2.3) ? 0 : undefined, dir: 1,
      expr: myA === 'siniestra' ? 'siniestro' : t >= S.firma1 && t < tCi + 1 ? 'siniestro' : undefined, luz: L(myP[0], myP[1]) });
    /* el té y las galletas: SKI se las va comiendo */
    aldTazasSK(put_, t, mx, C.MESA_Y, mz, { tazas: 2, galletas: Math.max(0, 6 - Math.floor(Math.max(0, t - S.huesosE) / 4)), tetera: true, vapor: true });
    /* Brusca, junto a la puerta, se asoma a mirar el agujero */
    aldMonSK(put_, t, 'brusca', 400, 700, { anim: t >= tTr && t < tTr + 3 ? 'mirar' : 'reposo', t0: S.A, dir: -1, luz: L(400, 700) });
    /* Pliego */
    if (pliVis) { const an = t >= tLe - .2 && t < tCi - .4 ? (t >= tF[0] - .2 && t < tF[3] + .8 ? 'firmar' : t >= S.contrato ? 'escribir' : 'lengua') : t >= tCi - .4 ? 'cerrar' : 'abrir';
      const ab = an === 'abrir' ? aldTSK(t, pS0 + .2, pS1 + .3) : an === 'cerrar' ? 1 - aldTSK(t, tCi - .4, tCi - .1) : 1;
      aldMonSK(put_, t, 'pliego', pliX, pliZ, { anim: an, t0: an === 'abrir' ? pS0 + .2 : an === 'lengua' ? tLe : an === 'escribir' ? S.contrato : an === 'firmar' ? tF[0] : tCi - .4, dir: 1, y: pliY, abre: ab,
        lengua: lenU, lenguaModo: 'suelo', escrito, firma: aldTSK(t, tF[0], tF[3] + .4), expr: t >= S.noleido && t < S.noleidoE + .4 ? 'abajo' : undefined, luz: L(pliX, pZ) });
      if (!(typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK.pliego)) aldLenguaSK(put_, pliX + 30, skR.x - 40, pZ + 6, lenU, escrito); }
    /* el polvo al aterrizar Pliego */
    aldGolpeSK(t, [pS1, 'bote', pX, 0, pZ, 'tunk', .4]);
  }, () => {
    aldGolpeSK(t, [tPal, 'palmada', myP[0] + 6, 70, myP[1] - 4, '¡PLAS!', .8]);
    aldGolpeSK(t, [tTr, 'madera', TR.x, 10, TR.z, '¡CLONC!', .6]);
    aldGolpeSK(t, [tCi + .8, 'madera', TR.x, 10, TR.z, '¡PAM!', .8]);
    aldInsertoSK(t, S, tF); });
  /* los bocadillos: Pliego, abajo; en el inserto, todos abajo */
  if (P.n === 'tramp' || P.n === 'lengua') POS.pliego = H * .8;
  if (P.n === 'mayor' || P.n === 'may2' || P.n === 'palm') POS.mayor = H * .8;
  if (t >= tF[0] - .4 && t < S.noleido) { POS.pliego = POS.ski = POS.mayor = H * .8; }
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - aldTSK(t, S.A, S.A + .5)); fadeTo('#000', aldTSK(t, S.END - .4, S.END));
}

/* el interior del tronco hueco (respaldo): la pared curva de corteza por dentro, el suelo de serrín, el farol, la cesta de ovillos y,
   en la pared del fondo, las tres bufandas colgadas y muchas perchas vacías */
function aldTroncoFbSK(t, o) { const T = ALD_SK.TRONCO;
  put(2e6, () => { fill('#1a120c'); const n = 28, R = 560, cz = 500;
    for (let i = 0; i < n; i++) { const a0 = PI * (i / n), a1 = PI * ((i + 1) / n), x0 = -Math.cos(a0) * R, z0 = cz + Math.sin(a0) * R, x1 = -Math.cos(a1) * R, z1 = cz + Math.sin(a1) * R, k = .55 + .45 * Math.sin(a0 + .2);
      aldParedSK([[x0, 0, z0], [x1, 0, z1], [x1, -520, z1], [x0, -520, z0]], cssc([120 * k, 84 * k, 56 * k])); }
    aldParedSK([[-R, 0, -100], [R, 0, -100], [R, 0, cz + R], [-R, 0, cz + R]], 'rgb(150,112,74)');
    ctx.fillStyle = 'rgba(90,60,40,.5)'; for (let i = 0; i < 60; i++) { const p = PJ((hsh(i, 1) - .5) * 900, 0, 150 + hsh(i, 2) * 800); ctx.fillRect(p[0], p[1], 6 * PS(500), 2 * PS(500)); }
    /* los anillos del tronco en la pared */ ctx.strokeStyle = 'rgba(70,46,30,.5)'; ctx.lineWidth = 2 / U; for (let y = -480; y < 0; y += 70) { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const a = PI * i / 20, p = PJ(-Math.cos(a) * R * .995, y + Math.sin(i * 1.3) * 6, cz + Math.sin(a) * R * .995); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    T0(); });
  /* las perchas del fondo: tres bufandas y once perchas vacías */
  put(T.FONDO + 30, () => aldBufandasFbSK(t, T.FONDO + 30));
  /* la cesta de ovillos */
  const [bx, bz] = T.CESTA; put(bz, () => { if (bz - CAM.z < 20) return; const s = PS(bz), p = PJ(bx, 0, bz); ctx.fillStyle = 'rgb(150,104,56)'; ctx.fillRect(p[0] - 46 * s, p[1] - 40 * s, 92 * s, 40 * s); ctx.fillStyle = 'rgb(120,80,44)'; for (let k = 0; k < 5; k++) ctx.fillRect(p[0] - 46 * s, p[1] - (36 - k * 8) * s, 92 * s, 2 * s);
    for (const [dx, c] of [[-24, 'rgb(190,50,46)'], [4, 'rgb(90,130,60)'], [28, 'rgb(220,190,120)'], [-6, 'rgb(190,50,46)']]) { const q = PJ(bx + dx, -48 - (dx === -6 ? 16 : 0), bz - 4); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(q[0], q[1], 16 * s, 0, TAU); ctx.fill(); } T0(); });
  /* la mecedora (si el Hongo de K no la trae, la del respaldo la trae) y el farol colgado */
  return { luces: () => { const l = PJ(-60, -380, 700), d = PJ(-80, -100, 60); LGT(l[0], l[1], 900 * PS(700), '255,190,110', .45); LGT(d[0], d[1], 300 * PS(100), '255,230,180', .2); },
    luzSK: () => ({ col: [255, 190, 120], a: .16, modo: 'screen' }) }; }
function aldBufandasFbSK(t, z) { if (z - CAM.z < 20) return; const s = PS(z);
  for (let i = 0; i < 14; i++) { const x = -455 + i * 70, p = PJ(x, -300, z); ctx.fillStyle = 'rgb(84,56,36)'; ctx.fillRect(p[0] - 3 * s, p[1] - 3 * s, 6 * s, 14 * s); ctx.fillRect(p[0] - 3 * s, p[1] + 6 * s, 14 * s, 4 * s);
    if (i === 4 || i === 6 || i === 9) { const L = 170 + 20 * (i % 3), sw = Math.sin(t * 1.1 + i) * 3 * s; for (let j = 0; j < L; j += 12) { ctx.fillStyle = Math.floor(j / 24) % 2 ? 'rgb(90,130,60)' : 'rgb(190,50,46)'; ctx.fillRect(p[0] - 14 * s + sw * j / L, p[1] + (10 + j) * s, 26 * s, 12 * s); }
      for (let k = 0; k < 4; k++) { ctx.fillStyle = 'rgb(220,190,120)'; ctx.fillRect(p[0] - 12 * s + k * 7 * s + sw, p[1] + (10 + L) * s, 2 * s, 12 * s); } } }
  T0(); }

/* =====================================================================
   4 · EL TRONCO HUECO (SKTRO)
   El combate cómico va en «tiempo de acción» τ (sin los parones); los golpes, en tiempo real (para C).
   ===================================================================== */
const ALD_COMBATE_SK = (() => { const c = SKTRO.combate, H_ = [150, 640];
  /* SKI: [τ0, anim, x0, z0, x1, z1, dir, dur, i fijo] */
  const M = [[c, 'correr', -180, 520, 0, 600, 1, .45], [c + .45, 'tajoH', 0, 600, 0, 600, 1, .56], [c + 1.01, 'golpe', 0, 600, -70, 590, 1, .48],
    [c + 1.6, 'estocada', -70, 590, -40, 592, 1, .3], [c + 1.9, 'estocada', -40, 592, 300, 560, 1, .55, 4], [c + 2.45, 'reposo', 300, 560, 300, 560, 1, .2, 0], [c + 2.65, 'guardia', 300, 560, 300, 560, -1, .15],
    [c + 2.8, 'tajoArriba', 300, 560, 300, 560, -1, .48], [c + 3.28, 'tajoArriba', 300, 560, 300, 560, -1, .4, 5], [c + 3.7, 'esquiva', 300, 560, 350, 562, -1, .45],
    [c + 4.2, 'rodar', 350, 562, 222, 575, -1, .46], [c + 4.66, 'golpe', 222, 575, 275, 575, -1, .5, 2], [c + 5.2, 'andar', 275, 575, 235, 575, -1, .45],
    [c + 5.65, 'tajo', 235, 575, 235, 575, -1, .15], [c + 5.8, 'tropiezo', 235, 575, -60, 560, -1, .7], [c + 6.5, 'reposo', -60, 560, -60, 560, -1, .2, 0],
    [c + 6.7, 'guardia', -60, 560, -60, 560, 1, .85], [c + 7.55, 'correr', -60, 560, 8, 600, 1, .4], [c + 7.95, 'correr', 8, 600, 10, 600, 1, .15, 2], [c + 8.1, 'recibe', 10, 600, 10, 600, 1, 99]];
  /* los golpes: [τ, tipo, onomatopeya, fuerza, parón, x, alto, z] */
  const G = [[c + .69, 'madera', '¡TOC!', .8, .12, 70, 118, 610], [c + 1.84, 'madera', '¡TIC!', .5, .1, 66, 96, 610], [c + 2.96, 'madera', '¡TONC!', 1, .15, 225, 150, 590],
    [c + 4.66, 'madera', '¡PLONC!', .7, .1, 200, 40, 590], [c + 5.8, 'madera', '¡CLAC!', .5, 0, 205, 14, 585], [c + 8.0, 'golpe', '¡TOC!', 1, .15, 30, 128, 595]];
  /* el Hongo: [τ0, anim, dir] (las de una vez se quedan en su último cuadro y vuelve a tejer) */
  const HG = [[c - 10, 'teje', -1], [c + .6, 'aparta', -1], [c + 1.25, 'teje', -1], [c + 1.75, 'desvia', -1], [c + 2.4, 'teje', 1], [c + 2.87, 'aparta', 1], [c + 3.5, 'teje', 1],
    [c + 5.6, 'barre', 1], [c + 6.3, 'teje', -1], [c + 7.88, 'desvia', -1], [c + 8.6, 'teje', -1]];
  let off = 0; const par = [], golpes = []; for (const g of G) { const real = g[0] + off; golpes.push([+real.toFixed(3), g[1], g[3], g[2], g[5], g[6], g[7]]); if (g[4] > 0) { par.push([+real.toFixed(3), g[4]]); off += g[4]; } }
  return { M, G, HG, par, golpes, H: H_, paron: off }; })();
function aldSkiCombateSK(ta) { const M = ALD_COMBATE_SK.M; let m = M[0]; for (const q of M) if (ta >= q[0]) m = q; const u = clamp((ta - m[0]) / m[7]);
  const lin = m[1] === 'correr' || m[1] === 'andar' || m[1] === 'rodar', f = lin ? u : m[1] === 'estocada' && m[8] === 4 ? 1 - Math.pow(1 - u, 2.2) : sm(u);
  const T = SKI.ANIM_T.tres4[m[1]] || .3, n = (SKI.ANIM.tres4[m[1]] || [0]).length, loop = m[1] === 'correr' || m[1] === 'andar' || m[1] === 'guardia' || m[1] === 'reposo';
  let i = m[8] ?? Math.floor((ta - m[0]) / T); i = loop ? i % n : Math.min(i, n - 1);
  return { x: lerp(m[2], m[4], f), z: lerp(m[3], m[5], f), anim: m[1], i, dir: m[6], t0: m[0] }; }
function sceneTroncoSK(t) { const S = SKTRO, T = ALD_SK.TRONCO, CB = ALD_COMBATE_SK, HX = T.MECEDORA[0], HZ = T.MECEDORA[1], PT = ALD_SK.PUERTA_TRONCO;
  const fuera = t < S.dentro, ta = aldParonSK(t, CB.par), c = S.combate, sit = S.culo;
  /* FUERA: el sendero al tocón; Grímr avisa; desenvaina; entra corriendo y gritando */
  const sk0 = [PT[0] + 90, PT[1] - 260];
  const skF = aldRutaSK(t, [[S.camino, PT[0] + 640, PT[1] - 900], [S.delante - .2, sk0[0], sk0[1]], [S.entra, sk0[0], sk0[1]], [S.entra + .9, PT[0], PT[1] + 10]], true);
  const brF = aldRutaSK(t, [[S.camino + .4, PT[0] + 820, PT[1] - 980], [S.delante + .3, sk0[0] + 170, sk0[1] - 80]], true);
  /* DENTRO: irrumpe por la puerta y se planta en guardia */
  const G0 = [-180, 520], skD = aldRutaSK(t, [[S.dentro, T.PUERTA[0], T.PUERTA[1]], [S.dentro + .8, G0[0], G0[1]]], true);
  const brD = aldRutaSK(t, [[S.miran, T.PUERTA[0] - 60, T.PUERTA[1] + 60], [S.miran + 2.4, -340, 380]], true);
  const enPelea = t >= c && t < sit + 1, cb = aldSkiCombateSK(ta);
  const sx = enPelea || t >= sit ? cb.x : skD.x, sz = enPelea || t >= sit ? cb.z : skD.z;
  /* la cámara de la pelea: entre los dos, con un empujón en cada golpe */
  const pelea = tt => { const q = aldSkiCombateSK(aldParonSK(tt, CB.par)), mx = lerp(q.x, HX, .45); let k = 1; for (const g of CB.golpes) { const a = tt - g[0]; if (a >= 0 && a < .5) k = Math.max(k, 1 + .08 * g[2] * Math.exp(-a * 9)); }
    const C = cEnc(mx, 600, 2.7, -92, 50, 600 - 560, -92); return { ...C, zoom: C.zoom * k }; };
  const C_ = {
    camino: tt => { const u = sm(aldTSK(tt, S.A, S.delante)); return cEnc(lerp(PT[0] + 380, PT[0] + 140, u), PT[1] - 300, lerp(.95, 1.25, u), -240, 80, lerp(PT[1] - 1500, PT[1] - 1250, u), -170); },
    grimr: [sk0[0] + 4, sk0[1], 8.2, -120, 0, sk0[1] - 230, -112], desen: [sk0[0] - 30, sk0[1], 3.4, -90, 50, sk0[1] - 470, -88],
    entra: [PT[0] + 40, PT[1] - 120, 1.6, -150, 80, PT[1] - 860, -130],
    interior: typeof SET_ENC_SK !== 'undefined' && SET_ENC_SK.tronco && SET_ENC_SK.tronco.general ? SET_ENC_SK.tronco.general : [-20, 560, 1.3, -170, 80, -420, -150], hongo: [HX - 10, HZ, 3.2, -100, 50, HZ - 440, -100], hongoC: [HX + 35, HZ, 6.0, -64, 30, HZ - 340, -64],
    skiC: [G0[0] + 6, G0[1], 6.4, -116, 0, G0[1] - 260, -112], skiG: [G0[0] + 20, G0[1], 3.2, -90, 50, G0[1] - 470, -90],
    pelea, skiS: [10, 600, 4.6, -66, 30, 600 - 380, -62], dos2: [80, 610, 2.4, -95, 70, 610 - 560, -95],
    bufandas: tt => { const u = sm(aldTSK(tt, S.tres + .7, S.mira_ovillos)); return cEnc(lerp(-300, 110, u), T.FONDO, 2.7, -150, 40, T.FONDO - 700, -150); },
    agujas: [HX + 2, HZ, 7.0, -56, 10, HZ - 280, -60] };
  const P = aldPlanoSK(t, [[S.A, 'camino', 1], [S.delante - .15, 'grimr', 1.06], [S.desenvaina - .3, 'desen', 1.03], [S.entra + .1, 'entra', 1.02],
    [S.dentro, 'interior', 1.03], [S.miran, 'hongoC', 1.02], [S.miran + .9, 'skiC', 1.02], [S.otro - .1, 'hongoC', 1.05], [S.guardia - .15, 'skiG', 1.03], [S.sientate - .15, 'hongo', 1.04],
    [c - .1, 'pelea', 1], [sit + 1.1, 'dos2', 1.02], [S.firmado - .1, 'hongoC', 1.04], [S.cuatro - .15, 'skiS', 1.04], [S.leiste - .1, 'hongoC', 1.05], [S.todos - .15, 'skiS', 1.03],
    [S.cuarenta - .1, 'hongo', 1.08], [S.cuarenta + 4.6, 'dos2', 1.03], [S.tejes - .15, 'skiS', 1.03], [S.bufandas - .1, 'hongoC', 1.04], [S.bufandas + 3.6, 'dos2', 1.03],
    [S.cuantas - .15, 'skiS', 1.04], [S.tres - .1, 'hongoC', 1.08], [S.tres + .7, 'bufandas', 1], [S.mira_ovillos, 'agujas', 1.05], [S.catorce - .1, 'hongo', 1.07], [S.catorce + 3.6, 'dos2', 1.02]]);
  camSet(aldCamSK(t, P, C_));
  if (fuera) {
    aldMundoSK('bosque', t, { esporas: .6, actores: [[skF.x, skF.z, 122]] }, (put_, D) => {
      const tD = S.desenvaina, an = skF.mueve ? (t >= S.entra ? 'correr' : 'andar') : t >= tD ? 'guardia' : 'reposo';
      const R = aldSkiSK(put_, t, skF.x, skF.z, { anim: an, t0: an === 'guardia' ? tD : S.A, dir: t >= S.delante - .2 && t < S.entra ? -1 : (skF.dir || -1), expr: aldExprSK(t, t >= tD ? 'alarma' : undefined), luz: aldLuzSK(D, skF.x, -80, skF.z), vista: t >= S.entra + .35 ? 'espalda' : undefined });
      aldGuirnaldaSK(put_, R, skF.z, { dir: -1 });
      aldMonSK(put_, t, 'brusca', brF.x, brF.z, { anim: brF.mueve ? 'andar' : t >= S.entra ? 'mirar' : 'reposo', t0: S.A, dir: -1, luz: aldLuzSK(D, brF.x, -80, brF.z) });
    }, () => { aldEsporasSK(t, { n: 40 });
      aldGolpeSK(t, [S.desenvaina + .15, 'metal', sk0[0] + 30, 90, sk0[1] - 5, '¡SHING!', .7]);
      if (t >= S.entra) aldOnoSK('¡AAAAAAH!', t, S.entra + .05, lerp(sk0[0], PT[0], .4), 190, sk0[1] + 80, { dur: 1.3, k: 1.1, rot: -.06 }); });
    if (P.n === 'camino' || P.n === 'entra') POS.ski = H * .8;
  } else {
    aldMundoSK('tronco', t, { mece: 1, actores: [[sx, sz, 122], [HX, HZ, 150]] }, (put_, D) => {
      const L = (x, z) => aldLuzSK(D, x, -80, z);
      /* SKI */
      let so; if (t >= sit - .3 || enPelea) { so = { anim: cb.anim, i: cb.i, dir: cb.dir };
        if (cb.anim === 'recibe') { const a = ta - cb.t0; so.i = a < .28 ? Math.floor(a / .14) : a < .7 ? 3 : a < 1.2 ? 4 : 2; so.dir = 1; }
        /* los brazos vibran después del ¡TONC! */
        if (cb.anim === 'tajoArriba' && cb.i === 5) so.x = Math.sin(t * 90) * 3 * Math.exp(-(ta - (c + 3.28)) * 4); }
      else so = skD.mueve ? { anim: 'correr', t0: S.dentro } : t >= S.dentro + .8 ? { anim: 'guardia', t0: S.dentro + .8 } : { anim: 'reposo' };
      const exS = t >= sit ? (t < S.firmado ? 'dolor' : undefined) : t >= S.miran && t < S.otro ? 'parpadeo' : enPelea ? (cb.anim === 'guardia' ? 'sarcasmo' : undefined) : 'alarma';
      const R = aldSkiSK(put_, t, sx + (so.x || 0), sz, { anim: so.anim, i: so.i, t0: so.t0, dir: so.dir ?? 1, expr: so.anim === 'recibe' && so.i !== 2 ? undefined : aldExprSK(t, exS), luz: L(sx, sz) });
      aldGuirnaldaSK(put_, R, sz, { dir: so.dir ?? 1, baja: aldBajaSK(so.anim, so.i) });
      /* el Hongo: teje y teje; mira por encima de las gafas; aparta, desvía, barre (sin levantarse) */
      let hA = 'teje', hT = S.A, hD = -1; if (t >= c && t < sit + .8) { for (const h of CB.HG) if (ta >= h[0]) { hA = h[1]; hT = h[0]; hD = h[2]; } }
      if (t >= S.miran && t < S.miran + 1.4 || t >= S.leiste && t < S.leisteE || t >= S.tres && t < S.tres + .8) hA = 'mira';
      const hTr = hA === 'aparta' || hA === 'desvia' || hA === 'barre' ? (ta - hT) : 0;
      aldMonSK(put_, t, 'hongo', HX, HZ, { anim: hA, t0: hA === 'teje' || hA === 'mira' ? S.A : t - hTr, dir: hD, expr: t >= S.bufandas && t < S.bufandasE ? 'cansado' : t >= S.tres && t < S.tresE + 1 ? 'tierno' : undefined,
        rot: aldDecoE_SK('tronco') ? 0 : Math.sin(t * 2.2) * .03, luz: L(HX, HZ) });
      /* Brusca entra después, se acerca a la cesta y no le hace caso a nadie */
      if (t >= S.miran) aldMonSK(put_, t, 'brusca', brD.x, brD.z, { anim: brD.mueve ? 'andar' : t >= c && t < sit + .5 ? 'mirar' : 'reposo', t0: S.A, dir: brD.mueve ? 1 : 1, luz: L(brD.x, brD.z) });
    }, () => {
      for (const g of CB.golpes) aldGolpeSK(t, [g[0], g[1], g[4], g[5], g[6], g[3], g[2]]);
      /* las estrellitas de la caída: ¡PUF! */
      aldGolpeSK(t, [sit, 'musgo', 10, 10, 598, '¡PUF!', .8]);
      if (t >= S.entra && t < S.dentro + 1.2) aldOnoSK('¡AAAAAAH!', t, S.dentro - .2, T.PUERTA[0] + 40, 200, T.PUERTA[1] + 60, { dur: 1.3, k: 1.1 }); });
    if (P.n === 'interior' || P.n === 'pelea' || P.n === 'bufandas') { POS.ski = H * .8; POS.hongo = H * .8; }
    if (P.n === 'agujas') POS.hongo = H * .8;
  }
  POS.grimr = POS.ski;
  /* el corte de fuera a dentro: un golpe de negro (la puerta) */
  fadeTo('#000', 1 - aldTSK(t, S.A, S.A + .4)); fadeTo('#000', aldTSK(t, S.dentro - .25, S.dentro) * (1 - aldTSK(t, S.dentro, S.dentro + .15))); fadeTo('#000', aldTSK(t, S.END - .4, S.END));
}

/* =====================================================================
   5 · EL ANOCHECER (SKNOC): en lo alto de un sombrero bajo del bosque, las setas se encienden una a una
   ===================================================================== */
/* el sombrero donde se sientan (el segundo escalón de E; si no, uno propio) */
function aldCapNocheSK() { try { if (typeof setBosquePintaSK === 'function' && typeof BOSQUE_SK !== 'undefined') { setBosquePintaSK(); const c = BOSQUE_SK.SOMBREROS && BOSQUE_SK.SOMBREROS[0]; if (c) return { x: c.x, z: c.z, h: -c.y, r: c.r, propio: false }; } } catch (e) { }
  return { x: 700, z: 2300, h: 420, r: 220, propio: true }; }
function sceneAnochecerSK(t) { const S = SKNOC, K = aldCapNocheSK(), h = K.h, sx = K.x - 30, sz = K.z - 20, bx = K.x - 150, bz = K.z + 50, cab = h + 84;
  const noche = 1, grado = lerp(.4, 1, sm(aldTSK(t, S.A, S.encienden + 1.5))), tEn = (e => Array.isArray(e) ? (Array.isArray(e[0]) ? e[0][0] : e[0]) : e)(aldSonSK('SKNOC', 'encienden', S.encienden));
  /* se levanta con «Vamos…», y se tira sombrero abajo */
  const tUp = S.vamos + .6, tB = aldSonSK('SKNOC', 'salta', S.bajan + .2), tL = tB + .85, aB = aldTSK(t, tB, tL);
  const jx = lerp(sx, K.x + K.r + 140, aB), jy = t < tB ? h : lerp(h, 0, aB) + Math.sin(aB * PI) * 120 * (1 - aB * .4);
  const bB0 = tB + .35, aBr = aldTSK(t, bB0, bB0 + .85), brx = t < bB0 ? (t >= S.brusca ? lerp(bx, sx - 70, aldTSK(t, S.brusca, S.brusca + 1.2)) : bx) : lerp(sx - 70, K.x + K.r + 10, aBr), bry = t < bB0 ? h : lerp(h, 0, aBr) + Math.sin(aBr * PI) * 140;
  const C_ = {
    ancho: tt => { const u = sm(aldTSK(tt, S.A, S.encienden)); return cEnc(K.x + lerp(260, 120, u), K.z, lerp(.62, .74, u), -h * .7, 60, K.z - lerp(2300, 2000, u), -h * .5); },
    vista: [sx + 260, sz + 300, 1.45, -cab, 160, sz - 700, -cab - 40], dos: [sx - 40, sz, 3.4, -cab + 20, 40, sz - 470, -cab + 20],
    ski: [sx + 4, sz, 6.2, -cab - 8, 0, sz - 270, -cab - 6], mascara: [sx + 4, sz, 9.6, -cab - 14, -10, sz - 210, -cab - 12], brazo: [sx + 16, sz, 9, -h - 52, 0, sz - 220, -h - 52],
    silencio: tt => { const u = sm(aldTSK(tt, S.silencio, S.mio)); return cEnc(sx + lerp(60, 0, u), sz, lerp(1.25, 1.5, u), -h - 90, -20, sz - 900, -h - 40); },
    bajan: [K.x + K.r * .6, K.z, .9, -h * .55, 70, K.z - 1550, -h * .45] };
  const P = aldPlanoSK(t, [[S.A, 'ancho', 1], [S.encienden - .3, 'vista', 1.05], [S.grimr - .2, 'dos', 1.03], [S.puntos - .1, 'mascara', 1.04], [S.duele - .15, 'ski', 1.04], [S.no1 - .1, 'mascara', 1.04],
    [S.ami - .15, 'ski', 1.03], [S.tampoco - .1, 'mascara', 1.05], [S.parches - .1, 'brazo', 1.06], [S.preocupa - .15, 'ski', 1.05], [S.silencio, 'silencio', 1], [S.mio - .15, 'ski', 1.04],
    [S.anotado - .1, 'mascara', 1.05], [S.respuesta - .15, 'ski', 1.03], [S.unica - .1, 'mascara', 1.07], [S.brusca - .2, 'dos', 1.04], [S.vamos + .2, 'ski', 1.03], [tB - .5, 'bajan', 1.02]]);
  camSet(aldCamSK(t, P, C_));
  aldMundoSK('bosque', t, { noche, grado, encienden: tEn, esporas: .8, hora: 'tarde', actores: [] }, (put_, D) => {
    const L = (x, z) => aldLuzSK(D, x, -h - 80, z);
    if (K.propio) put_(K.z + 1, () => aldSetaTorreSK(t, K.x, K.z, h, K.r * 1.25, 1, { hora: 'noche', encendida: aldTSK(t, tEn, tEn + 1) }));
    /* SKI sentado (con las piernas por fuera del ala); de pie al final; el salto */
    let so; if (t < tUp) so = { anim: 'recibe', i: 2 }; else if (t < tUp + .3) so = { anim: 'recibe', i: 5 }; else if (t < tUp + .55) so = { anim: 'recibe', i: 6 }; else if (t < tB) so = { anim: 'reposo', t0: tUp };
    else if (t < tL) so = { anim: 'correr', i: 2 }; else if (t < tL + .35) so = { anim: 'caida', i: 1 }; else so = { anim: 'reposo', t0: tL };
    const exS = t >= S.silencio && t < S.mio - .2 ? 'triste' : t >= S.unicaE && t < S.vamos ? 'triste' : undefined;
    const R = aldSkiSK(put_, t, t < tB ? sx : jx, sz, { ...so, y: t < tB ? h : jy, dir: 1, expr: aldExprSK(t, exS), luz: L(sx, sz), sinGrimr: false });
    aldGuirnaldaSK(put_, R, sz, { dir: 1, baja: aldBajaSK(so.anim, so.i) });
    /* Brusca, tumbada al lado; con «brusca», se arrima y apoya la cabeza en él */
    aldMonSK(put_, t, 'brusca', brx, bz, { anim: t >= S.brusca && t < S.brusca + 1.2 ? 'andar' : 'reposo', t0: S.A, y: bry, dir: 1, rot: t >= S.brusca + 1.2 && t < tUp ? .12 : 0, luz: L(brx, bz) });
  }, () => { /* el último rojo del ocaso (la noche entera cuesta la mitad que la mezcla día-noche: el anochecer va en el grado y aquí) */
    const kO = 1 - sm(aldTSK(t, S.A + 1, S.encienden + 1.5)); if (kO > .01) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,150,110,.55)'); g.addColorStop(.55, 'rgba(255,190,140,.18)'); g.addColorStop(1, 'rgba(255,190,140,0)');
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = kO; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createLinearGradient(0, 0, 0, H * .6); g2.addColorStop(0, 'rgba(255,130,90,.26)'); g2.addColorStop(1, 'rgba(255,130,90,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H * .6); ctx.restore(); }
    aldGolpeSK(t, [tL, 'musgo', jx, 0, sz, 'pof', .5]); aldGolpeSK(t, [bB0 + .85, 'musgo', K.x + K.r + 10, 0, bz, 'plof', .4]); });
  if (P.n === 'ancho' || P.n === 'vista' || P.n === 'silencio' || P.n === 'bajan') POS.ski = H * .8;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - aldTSK(t, S.A, S.A + .6)); fadeTo('#000', aldTSK(t, S.END - .5, S.END));
}

/* =====================================================================
   EL SÓTANO (respaldo): estanterías hasta el techo con cientos de contratos, la repisa de los sombreros y las botas de los que ya no están,
   la escalera desde la trampilla del techo, el escritorio con su vela y la argolla de la cadena
   ===================================================================== */
function aldEstantesSK(x0, z0, x1, z1, ab) { const n = 6, Y = -330; for (let r = 0; r < n; r++) { const y = -20 - r * 52;
  aldParedSK([[x0, y, z0], [x1, y, z1], [x1, y - 6, z1], [x0, y - 6, z0]], 'rgb(70,50,40)');
  const m = 26; for (let k = 0; k < m; k++) { const f = (k + .5) / m, x = lerp(x0, x1, f), z = lerp(z0, z1, f); if (z - CAM.z < 30) continue; const p = PJ(x, y - 8, z), s = PS(z), hh = (20 + 18 * hsh(k, r * 7 + ab)) * s;
    ctx.fillStyle = ['rgb(214,200,170)', 'rgb(196,180,150)', 'rgb(230,218,190)'][(k + r) % 3]; ctx.fillRect(p[0] - 5 * s, p[1] - hh, 10 * s, hh); if ((k * 7 + r) % 5 === 0) { ctx.fillStyle = 'rgb(160,40,40)'; ctx.fillRect(p[0] - 3 * s, p[1] - hh * .6, 6 * s, 4 * s); } } } }
function aldSotanoFbSK(t, o) { const Q = ALD_SK.SOTANO, ab = o.trampilla != null ? aldTSK(t, o.trampilla, o.trampilla + .6) : 0;
  put(2e6, () => { fill('#05060c');
    aldParedSK([[-620, 0, 1500], [620, 0, 1500], [620, -330, 1500], [-620, -330, 1500]], 'rgb(40,36,40)'); aldParedSK([[-620, 0, -100], [-620, 0, 1500], [-620, -330, 1500], [-620, -330, -100]], 'rgb(32,30,36)');
    aldParedSK([[620, 0, -100], [620, 0, 1500], [620, -330, 1500], [620, -330, -100]], 'rgb(30,28,34)'); aldParedSK([[-620, 0, -100], [620, 0, -100], [620, 0, 1500], [-620, 0, 1500]], 'rgb(52,44,40)');
    aldParedSK([[-620, -330, -100], [620, -330, -100], [620, -330, 1500], [-620, -330, 1500]], 'rgb(24,20,22)');
    aldEstantesSK(-600, 1490, 600, 1490, 1); aldEstantesSK(-610, 100, -610, 1490, 2); aldEstantesSK(610, 1490, 610, 100, 3);
    /* la repisa de los que ya no están: sombreros y botas */ const s = PS(1480); for (let k = 0; k < 7; k++) { const p = PJ(-420 + k * 120, -332 + 52 * 5 - 70, 1480); ctx.fillStyle = k % 2 ? 'rgb(60,50,70)' : 'rgb(90,60,40)';
      if (k % 2) { ctx.fillRect(p[0] - 16 * s, p[1] - 6 * s, 32 * s, 6 * s); ctx.fillRect(p[0] - 9 * s, p[1] - 22 * s, 18 * s, 16 * s); } else { ctx.fillRect(p[0] - 10 * s, p[1] - 26 * s, 10 * s, 26 * s); ctx.fillRect(p[0] - 10 * s, p[1] - 6 * s, 20 * s, 6 * s); } }
    /* la trampilla del techo y su luz de luna */ if (ab > 0) { const a = PJ(Q.ESC0[0] - 60, -330, Q.ESC0[2] - 40), b = PJ(Q.ESC0[0] + 60, -330, Q.ESC0[2] + 40); ctx.fillStyle = `rgba(150,180,255,${.8 * ab})`; ctx.fillRect(a[0], b[1], b[0] - a[0], Math.max(2, a[1] - b[1])); }
    T0(); });
  /* la escalera */ put(Q.ESC1[2] + 60, () => { const n = 9; for (let k = 0; k < n; k++) { const f = k / (n - 1), y = lerp(Q.ESC0[1], Q.ESC1[1], f), z = lerp(Q.ESC0[2], Q.ESC1[2], f); aldParedSK([[Q.ESC0[0] - 60, y, z], [Q.ESC0[0] + 60, y, z], [Q.ESC0[0] + 60, y, z + 40], [Q.ESC0[0] - 60, y, z + 40]], 'rgb(90,64,44)'); } T0(); });
  /* el escritorio y la vela */ const [ex, ez] = Q.ESCRITORIO; put(ez + 30, () => { if (ez - CAM.z < 20) return; const s = PS(ez), a = PJ(ex - 110, -Q.TABLERO, ez), b = PJ(ex + 110, 0, ez); ctx.fillStyle = 'rgb(70,44,30)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 10 * s);
    ctx.fillRect(a[0] + 6 * s, a[1], 10 * s, b[1] - a[1]); ctx.fillRect(b[0] - 16 * s, a[1], 10 * s, b[1] - a[1]); const v = PJ(ex + 80, -Q.TABLERO, ez - 10); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(v[0] - 3 * s, v[1] - 22 * s, 6 * s, 22 * s);
    ctx.fillStyle = 'rgb(255,200,90)'; ctx.beginPath(); ctx.ellipse(v[0], v[1] - 27 * s + Math.sin(t * 13) * s, 3 * s, 6 * s, 0, 0, TAU); ctx.fill(); T0(); });
  /* la argolla */ const [ax, az] = Q.ARGOLLA; put(az + 1, () => { const p = PJ(ax, 0, az), s = PS(az); ctx.strokeStyle = 'rgb(120,124,136)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 10 * s, 6 * s, 0, 0, TAU); ctx.stroke(); T0(); });
  return { luces: () => { const [ex, ez] = Q.ESCRITORIO, v = PJ(ex + 80, -Q.TABLERO - 30, ez - 10); LGT(v[0], v[1], (520 + 30 * Math.sin(t * 9)) * PS(ez), '255,170,80', .55);
      if (ab > 0) { const m = PJ(Q.ESC0[0], -100, Q.ESC0[2] + 200); LGT(m[0], m[1], 600 * PS(600), '130,160,255', .35 * ab); } },
    luzSK: (x, y, z) => { const [ex, ez] = Q.ESCRITORIO, d = Math.hypot(x - ex, z - ez); return { col: [255, 170, 90], a: clamp(.45 - d / 2000), modo: 'screen' }; } }; }

/* =====================================================================
   6 · EL SÓTANO (SKSOT)
   ===================================================================== */
/* el frío del sótano: la viñeta oscura y un velo azul encima del decorado (una pasada; sin filtros) */
/* un velo plano detrás de lo que importa: oscurece y aplana todo lo que está más lejos que z (se dibuja en la lista, en su z) */
function aldVeloSK(put_, z, a, col = '10,8,16') { if (a < .01) return; put_(z, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
function aldFrioSK(t, k) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = k; ctx.fillStyle = 'rgb(150,162,215)'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; const g = ctx.createRadialGradient(W * .5, H * .5, H * .32, W * .5, H * .5, W * .72); g.addColorStop(0, 'rgba(4,6,18,0)'); g.addColorStop(1, `rgba(4,6,18,${.85 * Math.min(1, k * 1.6)})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
/* bajar la escalera del sótano: la de E (setBajadaSK, peldaño a peldaño) o, de respaldo, en línea recta de ESC0 a ESC1 */
function aldBajadaSK(a, o = {}) { if (typeof setBajadaSK === 'function') return setBajadaSK(a, o);
  const Q = ALD_SK.SOTANO, dur = 2.4, u = clamp(a / dur); return { x: Q.ESC1[0], h: -Q.ESC0[1] * (1 - u), z: lerp(Q.ESC0[2], Q.ESC1[2], u), dur, paso: u * 10, fase: u < 1 ? 'peldaño' : 'abajo' }; }
/* quien asoma por el hueco del techo o baja por él: lo que queda por encima del techo se recorta (salvo por el hueco abierto) */
function aldPutTechoSK(put_, D, P) { if (!P || !(P.y > 90) || !D || typeof D.bajoTecho !== 'function') return put_;
  return (z, f) => put_(z, () => { ctx.save(); D.bajoTecho(P.z); f(); ctx.restore(); }); }
function sceneSotanoSK(t) { aldAldeaSK(); const S = SKSOT, A = ALD_SK.ALDEA, Q = ALD_SK.SOTANO, [ex, ez] = Q.ESCRITORIO, CM = A.CASA_MAYOR, fuera = t < S.sotano;
  const tTr = S.sotano - .2, tCome = aldSonSK('SKSOT', 'come', S.come), tCl = aldSonSK('SKSOT', 'golpe', S.cadena), tRo = aldSonSK('SKSOT', 'eslabon', S.cadena + 1.8);
  /* fuera: de puntillas por la plaza azul hasta la puerta de la Mayor */
  const skF = aldRutaSK(t, [[S.A, CM[0] + 900, CM[1] - 900], [S.cuela, CM[0] + 360, CM[1] - 380], [S.sotano - .4, CM[0] + 40, CM[1] - 60]], true);
  /* dentro: baja la escalera; se acerca al escritorio; Brusca se va a la estantería */
  /* bajan por la escalera de verdad, peldaño a peldaño y de cara (SKI delante, Brusca detrás): entran por el hueco y llegan al pie (aldBajadaSK) */
  const skP = [ex - 230, ez - 80], tB = S.sotano + .2, bS = aldBajadaSK(t - tB, { paso: .19 }), tBF = tB + bS.dur, tBr = tB + 1.0, bB = aldBajadaSK(t - tBr, { paso: .19, entra: .5 }), tBrF = tBr + bB.dur;
  const skD = t < tBF ? { ...bS, y: bS.h, mueve: true, baja: true } : (r => ({ ...r, y: 0 }))(aldRutaSK(t, [[tBF, bS.x, bS.z], [S.clausula - .3, skP[0], skP[1]]], true));
  const brD = t < tBrF ? { ...bB, y: bB.h, mueve: true, baja: true } : (r => ({ ...r, y: 0 }))(aldRutaSK(t, [[tBrF, bB.x, bB.z], [S.sotano + 6.2, 380, 1060], [tCome - 1.6, 380, 1060], [tCome - .6, 470, 1160]], true));
  /* el tajo a la cadena: ¡CLANG!, parón, los brazos vibran; la cadena se abre sola un rato después */
  const tTj = tCl - .27, par = [[tCl, .22]], ta = aldParonSK(t, par);
  const C_ = {
    plaza: tt => { const u = sm(aldTSK(tt, S.A, S.cuela)); return cEnc(lerp(CM[0] + 700, CM[0] + 420, u), CM[1] - 400, .95, -200, 80, CM[1] - 1600, -170); },
    cuela: [CM[0] + 220, CM[1] - 240, 2.4, -100, 70, CM[1] - 860, -100],
    baja: tt => { const u = sm(aldTSK(tt, S.sotano, S.pliego)); return cEnc(lerp(-260, 0, u), lerp(800, 1100, u), lerp(1.2, 1.0, u), lerp(-200, -160, u), 60, lerp(-80, -200, u), -150); },
    pliego: tt => { const u = sm(aldTSK(tt, S.pliego, S.clausula)); return cEnc(ex, ez, lerp(3.4, 4.2, u), -110, 30, ez - 440, -110); },
    ski: [skP[0] + 6, skP[1], 5.8, -116, 10, skP[1] - 270, -112], pli: [ex - 6, ez, 6.0, -104, 10, ez - 300, -104], dos: [lerp(skP[0], ex, .5), ez, 2.4, -110, 60, ez - 560, -110],
    brusca: [500, 1160, 5.4, -70, 10, 1160 - 400, -72], cadena: [lerp(skP[0], ex, .55), ez, 3.3, -80, 50, ez - 470, -80], eslabon: [ex - 30, ez, 4.4, -110, 30, ez - 380, -110] };
  const P = aldPlanoSK(t, [[S.A, 'plaza', 1], [S.cuela, 'cuela', 1.04], [S.sotano, 'baja', 1], [S.pliego, 'pliego', 1], [S.clausula - .15, 'ski', 1.03], [S.cena - .1, 'pli', 1.06], [S.dequien - .15, 'ski', 1.04],
    [S.salsa - .1, 'pli', 1.04], [S.noponia - .15, 'ski', 1.04], [S.preciosa - .1, 'pli', 1.05], [tCome - .9, 'brusca', 1.04], [S.archivo - .05, 'pli', 1.03], [S.porque - .15, 'ski', 1.03],
    [S.margenes - .1, 'pli', 1.07], [S.margenes + 4, 'dos', 1.03], [S.salir - .15, 'ski', 1.04], [S.bisagras - .1, 'pli', 1.04], [S.llevo - .15, 'ski', 1.03], [S.concontrato - .1, 'pli', 1.04],
    [S.loquequieras - .15, 'ski', 1.03], [tTj - .5, 'cadena', 1.02], [tRo - .7, 'eslabon', 1.05], [tRo + .5, 'dos', 1.02]]);
  let cam = aldCamSK(t, P, C_); if (t >= tCl && t < tCl + .5) cam = { ...cam, zoom: cam.zoom * (1 + .08 * Math.exp(-(t - tCl) * 8)) }; camSet(cam);
  if (fuera) {
    aldMundoSK('aldea', t, { hora: 'noche', noche: 1, brillo: 1, esporas: .6 }, (put_, D) => {
      /* de puntillas: andar lento con los pasos muy altos */
      const R = aldSkiSK(put_, t, skF.x, skF.z, { anim: skF.mueve ? 'andar' : 'reposo', t0: S.A, lento: 1.9, y: skF.mueve ? Math.abs(Math.sin((t - S.A) * PI / (SKI.ANIM_T.tres4.andar * 1.9 * 2))) * 8 : 0, dir: -1, expr: aldExprSK(t, 'alarma'), luz: aldLuzSK(D, skF.x, -80, skF.z) });
      aldGuirnaldaSK(put_, R, skF.z, { dir: -1 });
      aldMonSK(put_, t, 'brusca', skF.x + 150, skF.z + 40, { anim: skF.mueve ? 'andar' : 'reposo', t0: S.A, lento: 1.9, dir: -1, luz: aldLuzSK(D, skF.x + 150, -80, skF.z + 40) });
    }, () => aldEsporasSK(t, { n: 60, hora: 'noche' }));
    POS.ski = H * .8;
  } else {
    aldMundoSK('sotano', t, { trampilla: tTr, cadena: [ex - 22, Q.TABLERO - 12, ez - 8], rompe: tRo, hora: 'noche' }, (put_, D) => {
      /* detrás de Pliego (y de la cabra en el inserto), las estanterías en penumbra: la vela solo alumbra el escritorio */
      const nP = P.n, kV = nP === 'pli' || nP === 'pliego' || nP === 'eslabon' ? .7 : nP === 'dos' || nP === 'cadena' ? .55 : nP === 'ski' ? .42 : nP === 'brusca' ? .55 : .22;
      aldVeloSK(put_, nP === 'brusca' ? 1260 : ez + 40, kV);
      const L = (x, z) => aldLuzSK(D, x, -80, z);
      /* SKI: baja, se planta, lee… y el tajo */
      /* en la escalera, de frente, un paso de los pies por peldaño (tres cuadros de andar por paso); abajo, andando a 3/4 */
      let so = skD.baja ? { vista: 'frente', anim: 'andar', i: Math.floor(skD.paso * 3) % 6 } : skD.mueve ? { anim: 'andar', t0: S.sotano } : { anim: 'reposo', t0: S.A };
      if (t >= tTj - .1) { const a = ta - tTj; so = a < aldDurSK('tajo') ? { anim: 'tajo', i: Math.min(4, Math.floor(a / .09)) } : { anim: 'tajo', i: 4 }; if (t >= tCl + .22 && t < tCl + 1.1) so.x = Math.sin(t * 95) * 3 * Math.exp(-(t - tCl - .22) * 4);
        if (t >= tCl + 1.3) so = { anim: 'reposo', t0: tCl + 1.3 }; }
      const exS = t >= tCl + .3 && t < tRo ? 'sarcasmo' : t >= tRo + .1 ? 'risa' : t >= S.sotano && t < S.pliego + 1 ? 'alarma' : undefined;
      const R = aldSkiSK(aldPutTechoSK(put_, D, skD), t, (skD.x) + (so.x || 0), skD.z, { ...so, y: skD.y || 0, dir: 1, expr: aldExprSK(t, exS), luz: L(skD.x, skD.z) });
      aldGuirnaldaSK(aldPutTechoSK(put_, D, skD), R, skD.z, { dir: 1 });
      /* Pliego, encadenado en su escritorio, escribe sin mirar; con «¡Eso es un archivo!» levanta la tapa de golpe */
      const pa = t >= tRo ? 'rota' : t >= S.archivo - .1 && t < S.archivoE + .3 ? 'hablar' : 'encadenado';
      aldMonSK(put_, t, 'pliego', ex, ez - 4, { anim: pa, t0: pa === 'rota' ? tRo : S.A, y: Q.TABLERO, dir: -1, cadena: false, /* una sola cadena: la de E, de la argolla del suelo al costado (la de K no llega al suelo) */
        abre: pa === 'hablar' ? 1 : .5, expr: pa === 'hablar' ? 'enfado' : t >= S.loquequieras && t < tTj ? 'sorpresa' : undefined, luz: L(ex, ez) });
      /* el filo cálido de la vela (que está a su derecha) en la tapa y en los herrajes */
      put_(ez - 12, () => { if (ez - CAM.z < 15) return; const s = PS(ez), fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 5.7), y0 = Q.TABLERO;
        for (const [dx, dy, r, k] of [[30, -46, 34, .42], [34, -22, 26, .3], [14, -50, 22, .3], [4, -18, 12, .34]]) { const p = PJ(ex + dx, y0 + dy, ez - 8); LGF(p[0], p[1], r * s, '255,176,96', k * fl); } });
      /* Brusca: se va a la estantería y se come un contrato entero */
      aldMonSK(aldPutTechoSK(put_, D, brD), t, 'brusca', brD.x, brD.z, { y: brD.y || 0, anim: brD.mueve ? 'andar' : t >= tCome - .6 && t < tCome + 2.8 ? 'come' : t >= tCome + 2.8 && t < S.porque ? 'mirar' : 'reposo', t0: t >= tCome ? tCome : S.A, dir: brD.baja ? -1 : brD.mueve ? (brD.dir || 1) : 1,
        /* lo saca de la balda y lo sujeta entero en la boca; con el ¡ÑAM!, lo mastica despacio (que se lea) y se lo traga */
        i: !brD.mueve && t >= tCome - .6 && t < tCome ? 0 : undefined, lento: t >= tCome - .6 && t < tCome + 2.8 ? 1.4 : undefined, luz: L(brD.x, brD.z) });
    }, () => {
      aldGolpeSK(t, [tCl, 'metal', lerp(skP[0], ex, .62), 60, ez - 20, '¡CLANG!', 1]);
      if (t >= tCl + .22 && t < tCl + 1.2) aldOnoSK('brrrrr', t, tCl + .22, skP[0] + 40, 150, skP[1] - 10, { dur: .9, k: .6, rot: .05 });
      aldGolpeSK(t, [tRo, 'cadena', ex - 60, 30, ez - 10, '¡clinc!', .35]);
      aldGolpeSK(t, [tCome + .15, 'papel', 530, 96, 1150, '¡ÑAM!', 1]);
      aldFrioSK(t, lerp(.5, .26, aldTSK(t, S.sotano, S.pliego + 2))); });
    if (P.n === 'baja' || P.n === 'brusca' || P.n === 'cadena' || P.n === 'eslabon') { POS.ski = H * .8; POS.pliego = H * .8; }
  }
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - aldTSK(t, S.A, S.A + .5)); fadeTo('#000', aldTSK(t, S.sotano - .3, S.sotano) * (1 - aldTSK(t, S.sotano, S.sotano + .4))); fadeTo('#000', aldTSK(t, S.END - .5, S.END));
}

/* la aldea de E rellena sus puertas y su mirador al pintarse: se copian aquí la primera vez que hacen falta */
let ALD_ALDEA_LISTA_SK = false;
function aldAldeaSK() { if (ALD_ALDEA_LISTA_SK) return; try { if (typeof setAldeaPintaSK === 'function' && typeof ALDEA_SK !== 'undefined') { setAldeaPintaSK(); const A = ALDEA_SK, D = ALD_SK.ALDEA;
  if (A.PUERTAS && A.PUERTAS.length >= 4) D.PUERTAS = A.PUERTAS.slice(0, 8).map(p => Array.isArray(p) ? p.slice(0, 2) : [p.x, p.z]); if (A.CASA_MAYOR) D.CASA_MAYOR = A.CASA_MAYOR.slice(0, 2); if (A.MIRADOR) D.MIRADOR = { ...A.MIRADOR }; } } catch (e) { }
  ALD_ALDEA_LISTA_SK = true; }

/* =====================================================================
   LOS INSTANTES DE LAS ACCIONES (para que C los sonorice; los lee con guarda o los copia a SON_SK). Si SON_SK[esc][k] existe, las escenas
   lo siguen a él (aldSonSK), así que mover un instante en SON_SK mueve la imagen.
   Los golpes llevan su tipo (bote, musgo, golpe, madera, metal, cadena, papel, palmada) y su fuerza 0…1: golpes = [[t, tipo, fuerza, texto], …];
   los parones (hit-stop) = [[t, d], …]; movs = los arranques de los movimientos de SKI.
   ===================================================================== */
function aldTiemposSK() { const A = SKATE, B = ALD_BOTES_SK || aldBotesSK(), L = SKALD, M = SKMAY, T = SKTRO, N = SKNOC, S = SKSOT, CB = ALD_COMBATE_SK, r2 = x => +(+x).toFixed(2);
  const off = tau => { let o = 0; for (const [a, d] of CB.par) if (tau + o >= a) o += d; return tau + o; };
  const tL = N.bajan + .2 + .85, tCl = S.cadena;
  return {
    SKATE: { tunel: A.tunel, esporas: A.esporas, silbido: r2(A.cae - .9), botes: [A.bote1, A.bote2, A.bote3], botesFuerza: B.fuerza, musgo: A.musgo, brusca: A.brusca, bruscaSilbido: r2(A.brusca - .7),
      levanta: A.levanta, seArrodilla: r2(A.seta_chica + .5), pff: r2(A.silencio_seta + 1.0), ojosSeta: r2(A.normalE + 1.0) },
    SKALD: { cartel: L.cartel, puertas: r2(L.salen), sombreros: r2(L.salen + .4), guirnalda: r2(L.guirnalda + .35), cinta: [r2(L.mide + .4), r2(L.mide + 1.2)], firmaLibro: r2(L.firme + 1.0),
      olla: L.olla, risitas: L.risitas },
    SKMAY: { entra: M.casa, te: [r2(M.coma + .3), r2(M.coma + 2.3)], palmada: M.palmada, trampilla: M.trampilla, pliegoSale: r2(M.trampilla + .7), pliegoAterriza: r2(M.trampilla + 1.25),
      lengua: M.lengua, escribe: M.contrato, firmas: [M.firma1, M.firma2, M.firma3, M.firma4], cierra: M.cierra, pliegoSalta: r2(M.cierra - .2), trampillaGolpe: r2(M.cierra + .8) },
    SKTRO: { desenvaina: r2(T.desenvaina + .15), grito: r2(T.entra + .05), puerta: T.dentro, combate: T.combate, culo: T.culo, puf: T.culo,
      golpes: CB.golpes.map(g => [g[0], g[1], g[2], g[3]]), parones: CB.par,
      movs: { correr: off(CB.M[0][0]), tajoH: r2(off(CB.M[1][0])), golpe: r2(off(CB.M[2][0])), estocada: r2(off(CB.M[3][0])), resbala: r2(off(CB.M[4][0])), tajoArriba: r2(off(CB.M[7][0])),
        vibra: r2(off(CB.M[8][0])), esquiva: r2(off(CB.M[9][0])), rodar: r2(off(CB.M[10][0])), tajo: r2(off(CB.M[13][0])), tropiezo: r2(off(CB.M[14][0])), recibe: r2(off(CB.M[19][0])) },
      hongo: CB.HG.slice(1).map(h => [r2(off(h[0])), h[1]]) },
    SKNOC: { encienden: N.encienden, levanta: r2(N.vamos + .6), salta: r2(N.bajan + .2), aterriza: r2(tL), bruscaAterriza: r2(N.bajan + .2 + .35 + .85) },
    SKSOT: { puerta: r2(S.sotano - .4), trampilla: r2(S.sotano - .2), escalera: [r2(S.sotano + .6), r2(S.sotano + 2.5)], peldanos: Array.from({ length: 10 }, (_, m) => r2(S.sotano + .6 + m * .19 + .16)), peldanosBrusca: Array.from({ length: 10 }, (_, m) => r2(S.sotano + 1.5 + m * .19 + .16)), come: S.come, nam: r2(S.come + .5), tajo: r2(tCl - .27), cadenaGolpe: tCl,
      parones: [[tCl, .22]], vibra: r2(tCl + .22), cadenaRota: r2(tCl + 1.8) } }; }
