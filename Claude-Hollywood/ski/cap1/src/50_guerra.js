/* =====================================================================
   SKI · CAPÍTULO 1 «FUEGO DE COBERTURA» · ESCENAS 1–5: LA GUERRA (agente D1)
   sceneTrincheraSK (SKTRI)  Frío de abrir: negro con dos retumbos; la grúa baja desde el horizonte (la refinería ardiendo) a la trinchera
     y a la Compañía Gris en fila. «Recapitulemos…» (SKI y Pim, que empuja hacia los dos) · «Correcto.» (Pim, corto) · «…durar.» (SKI).
     LA BENGALA: sube, se abre y cuelga; todos se quedan quietos, las sombras giran con ella. Silencio (plano de SKI, quieto). «…Durar con
     discreción.»: SKI se hunde despacio hasta quedarse de rodillas. El ogro: «¿Tú por qué nunca te quitas el casco?» «Por higiene.»
     «…¿Tuya o nuestra?» «Sí.» y el ogro se aparta un paso.
   scenePagaSK (SKPAG)       Brann entra por la trinchera con su cuaderno. «Buenas noticias…» (contrapicado) · ¡Hurra! (los trasgos saltan) ·
     «La paga está en el carro…» · SEÑALA: por encima del parapeto, la loma con el carro detrás · «…ahí.» · LA EXPLOSIÓN en la cima · «Malas
     noticias, Compañía.» (le cae nieve encima) · SKI levanta la mano: «¿Hay plan B?» · «El plan B es el plan A, pero corriendo.» · ¡A la carga!
   sceneNadieSK (SKNAD)      La carga por la tierra de nadie (travelling): la espada se clava en la nieve y no sale («¡Esto es una técnica!»),
     sale de golpe, tropieza con un trasgo y cae de bruces («¡Se llama caída controlada!»). Duelo con un Escarchero: dos paradas, pierde la
     espada (vuela y se clava detrás), huye en círculo («¡Le estoy cansando!»), se tira a por la espada, el casco salta, plano del casco en el
     aire y la mano que lo caza, SKI de espaldas se lo encasqueta y se vuelve. El Escarchero carga, resbala, se desliza y se da con la hoja:
     ¡clonc! («…¡Ja! ¡Técnica!»). La artillería se acerca, el obús: fogonazo, BLANCO con pitido, y SKI en la nieve, a oscuras, con una mancha.
   sceneContabilidadSK (SKCON) Desde el suelo: llega el carro de la paga. Brann se para: mira a SKI, mira el carro (inserto), vuelve a mirar a SKI.
     Saca el cuaderno y apunta. «…¿Me estás haciendo un presupuesto?» «Nada personal…» «Para que conste…» «Que conste.» y LO APUNTA (inserto de
     la libreta: el lápiz lo escribe). Se van por la izquierda; Pim, el último, mira atrás un momento.
   sceneArrastreSK (SKARR)   SKI solo, diminuto en la nieve; se arrastra mientras cae la artillería y habla para nadie. Otra bengala: se queda
     pegado al suelo con su sombra girando. Sigue. La nieve se agrieta, cede y cae: oscuridad.
   Lo de otros se llama con guarda y con respaldo sencillo (así se prueba solo): skiSK, monstruoSK, carroPagaSK (K) · trincheraSK, tierraNadieSK,
   tiembleSK, grietaSK, nieveSK (E) · SON_SK (C). Ayudas: gue…SK. Todo es función de t; sin ctx.filter.
   ===================================================================== */

/* LOS SITIOS (cm). TRINCHERA: la Compañía en fila a lo largo de x, en z 500, de espaldas al parapeto (TRINCHERA_SK de E: z 640, sacos hasta y −195); la cámara dentro de la
   trinchera mirando hacia +z (el enemigo, la loma y la refinería quedan detrás del parapeto). Brann llega por la derecha y se planta en BRANN.
   TIERRA DE NADIE: se carga hacia +x por z 800 (la vía de SKI); el Escarchero viene por la derecha; el obús cae en OBUS. SKI queda tendido en
   SUELO; el carro vuelve por la derecha hacia la izquierda (z 1040) y se va. En SKARR SKI se arrastra hacia la izquierda desde SUELO. */
const GUE_SK = {
  TRI: { Z: 500, PARED: 640, ALTO: 150, CZ: -600, SKI: 0, PIM: 96, OGRO: -160, OGRO2: -214, BRANN: [470, 420], BRANN0: [980, 430],
    TR: [['trasgo3', -392, 530, 1], ['trasgo1', 232, 494, 1], ['trasgo2', 336, 540, 1], ['trasgo1', -520, 516, 1]],
    LOMA: [1300, 4200], CARRO: [1700, 4500] },
  NAD: { Z: 800, X0: -620, PIEDRA: 180, ESCAR: 470, ESPADA: 40, OBUS: [140, 770], SUELO: 96, CARRO_Z: 1040 },
};
const gueTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* un instante de SON_SK[esc][k] (65_musica.js, de C; se declara después: solo se lee al dibujar) o el de reserva */
const gueSonSK = (esc, k, def) => { let Z = null; try { Z = typeof SON_SK !== 'undefined' ? SON_SK : null; } catch (e) { Z = null; }
  const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; su cámara C[n] (argumentos de cEnc, una función (t, P) que los da, o un
   objeto de cámara) con un empuje lento hasta el corte siguiente */
function guePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
function gueCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(gueTSK(t, P.a, P.b)));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* mezcla de dos cámaras (la grúa) */
const gueMezclaSK = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: lerp(a.zoom, b.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: 0 });
/* un recorrido: K = [[t, x, z], …] → { x, z, mueve, dir } */
function gueRutaSK(t, K, lin) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const f = (t - a[0]) / Math.max(.01, b[0] - a[0]), u = lin ? f : sm(f), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], mueve: false, dir: 0 }; }
/* la y en pantalla (px) de un punto del mundo, para POS */
const gueYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];

/* ---------- LO QUE SE PINTA UNA VEZ: el casco abollado, la espada suelta, el guante (pixel art), y SKI con casco de respaldo ---------- */
let GUE_SPR_SK = null;
function guePixSK(rows, pal) { const c = mk(rows[0].length, rows.length), g = c.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, x) => { const col = pal[ch]; if (col) { g.fillStyle = cssc(col); g.fillRect(x, y, 1, 1); } })); return c; }
function gueSprSK() { if (GUE_SPR_SK) return GUE_SPR_SK; const P = typeof SKI_PAL !== 'undefined' ? SKI_PAL : {};
  const pal = { K: P.K || [30, 24, 28], c: [96, 102, 92], C: [124, 130, 116], h: [70, 74, 68], d: [52, 54, 50], W: [190, 196, 182], r: [86, 58, 38],
    S: P.S || [182, 186, 200], s: P.s || [118, 122, 138], w: [238, 242, 248], Y: P.Y || [200, 152, 78], y: P.y || [136, 98, 50], B: P.B || [46, 44, 54], b: P.b || [30, 28, 36], A: P.A || [54, 54, 66] };
  GUE_SPR_SK = {
    /* el casco de soldado, abollado a la izquierda, con su barboquejo de cuero */
    casco: guePixSK([
      '.....KKKKKK.....',
      '...KKCCCWCcKK...',
      '..KcCCCWWCCccK..',
      '.KhcKCCCCCCcchK.',
      '.KhKdcCCCCCcchK.',
      'KhhcdcCCCCccchhK',
      'KKKKKKKKKKKKKKKK',
      '.KdddddddddddddK',
      '..Kr.........rK.',
      '..Kr.........rK.',
      '...KrK.....KrK..'], pal),
    /* la espada suelta (la del cuadro de SKI): hoja, cruz y empuñadura, de punta (arriba) a pomo */
    espada: guePixSK([
      '..K..', '.KwK.', '.KSK.', '.KwK.', '.KSK.', '.KSK.', '.KwK.', '.KSK.', '.KSK.', '.KwK.', '.KSK.', '.KSK.', '.KSK.', '.KwK.', '.KSs.'.replace('s', 'K'),
      '.KSK.', '.KSK.', '.KsK.', 'KYYYK', 'KyYyK', '.KrK.', '.KrK.', '.KrK.', '.KYK.', '..K..'], pal),
    /* el guante que caza el casco (con el puño de la manga) */
    guante: guePixSK([
      '.KK.KK...', 'KBBKBBK..', 'KBBKBBKK.', 'KBBBBBBBK', 'KBBBBBBbK', 'KBBBBBbbK', '.KBBBbbK.', '.KAAAAAK.', '.KAAAAAK.', '.KAAAAAK.', '.KAAAAAK.', '.KAAAAAK.', '.KAAAAAK.'], pal),
  };
  return GUE_SPR_SK; }
/* SKI con casco de RESPALDO (si K aún no ha hecho skiSK con o.casco): la misma ficha con la máscara teñida de acero en sombra y los ojos en dos
   brasas apagadas. Solo para probar: la de K es la buena */
function gueSkiCascoIdSK() { if (typeof ELENCO === 'undefined') return 'ski'; if (!ELENCO.gueSkiCascoSK) {
  ELENCO.gueSkiCascoSK = Object.assign({}, SKI, { pal: { ...SKI_PAL, M: [70, 76, 70], m: [54, 58, 54], n: [40, 42, 40], G: [236, 190, 120], O: [170, 110, 50], R: [34, 32, 36], z: [60, 62, 58], r: [40, 40, 44] } }); }
  return 'gueSkiCascoSK'; }

/* ---------- SKI EN EL MUNDO ----------
   o: anim, i (cuadro fijo) o t0 (cuándo empieza), vista, dir, expr, casco (true · 'suelto': sin casco, la capucha en sombra · false), k, y (altura sobre
   el suelo; negativa = por debajo), sinEspada, luz, borde, rot. Con skiSK (K) se le pasa todo; sin él, pxDraw de SKI.frame con un casco de respaldo. */
function gueSkiSK(put_, t, x, z, o = {}) {
  const vista = o.vista || 'tres4', anim = o.anim || 'reposo', L = SKI.ANIM[vista][anim] || SKI.ANIM[vista].reposo, dt = SKI.ANIM_T[vista][anim] || .3;
  const casco = o.casco === undefined ? true : o.casco, y = o.y || 0;
  const i = o.i !== undefined ? o.i : Math.floor(Math.max(0, t - (o.t0 ?? 0)) / dt), fi = ((i % L.length) + L.length) % L.length, tumbado = vista === 'tres4' && !!(L[fi] || {}).tumbado;
  if (typeof skiSK === 'function' && !o.crudo) {
    const q = { vista, anim, i, dir: o.dir, expr: o.expr, casco, sinEspada: o.sinEspada, y, k: o.k, a: o.a, rot: o.rot, luz: o.luz, borde: o.borde ?? gueBordeSK(z), loop: true };
    if (o.i === undefined) { delete q.i; q.t0 = o.t0 ?? 0; } skiSK(put_, t, x, z, q); return; }
  const id = casco === true ? gueSkiCascoIdSK() : 'ski';
  let f = { vista, anim, i: fi }; if (o.expr) f.expr = o.expr;
  if (o.sinEspada) { const b = L[fi] || {}; f = { ...f, bC: { ...(b.bC || { el: [0, 6], ha: [1, 11] }), tip: null } }; }
  put_(z, () => { if (y > -5) pxShadow(id, x, z, Math.max(0, y), { w: tumbado ? 30 : 16, a: .38, col: '10,14,24' });
    if (y < 0) { const c = toPx(PJ(x, 0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, c[1]); ctx.clip(); T0(); }
    pxDraw(id, f, x, y, z, { k: o.k, flip: o.dir === -1, a: o.a });
    if (y < 0) { ctx.restore(); T0(); } });
  POS.ski = gueYSK(x, y + (tumbado ? 34 : 146) * (o.k || 1), z);
}
/* la luna da un borde frío por arriba a la izquierda a todos (K: o.borde) */
const GUE_BORDE_SK = { col: [150, 176, 230], a: .32, lado: 'arribaIzq' };
/* solo si el píxel del sprite se ve (3 px o más): de lejos no se nota y cuesta una composición por personaje */
const gueBordeSK = z => z - CAM.z > 15 && SKI.cell * PS(z) * U >= 3 ? GUE_BORDE_SK : undefined;
/* la luz de un decorado de E (D.luz → {k, col}) como tinte de K ({col, a, modo}) */
const gueLuzSK = (D, x, y, z) => { if (!D || typeof D.luz !== 'function') return undefined; const l = D.luz(x, y, z); return l && l.k > .03 ? { col: l.col, a: .3 * Math.min(1, l.k), modo: 'screen' } : undefined; };
/* ---------- LOS MONSTRUOS (K: monstruoSK) con un respaldo de bulto: cuerpo, cabeza, ojos y lo que distingue a cada uno ----------
   o: anim, t0, i, dir, y, k, expr, rot, vuelve, noPos (no anota POS), rapido (la animación de andar al doble: correr de quien no tiene correr).
   Los nombres de las animaciones son los de K (brann: apunta, senala, mira; trasgos: hurra, arrastra; escarchero: atacar, resbalar, caer, tendido) */
const GUE_MON_SK = { brann: [290, 104, [96, 72, 58]], ogro: [240, 100, [98, 112, 86]], pim: [140, 44, [118, 132, 84]], trasgo1: [150, 50, [108, 122, 80]],
  trasgo2: [146, 52, [100, 114, 88]], trasgo3: [152, 48, [116, 118, 78]], escarchero: [170, 72, [168, 204, 232]], brusca: [120, 90, [150, 150, 150]] };
function gueMonSK(put_, t, id, x, z, o = {}) {
  const M = GUE_MON_SK[id] || [100, 50, [120, 120, 120]], h = M[0] * (o.k || 1), y = o.y || 0;
  if (typeof monstruoSK === 'function' && typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK[id]) {
    const A = REP_ANIM_SK[id], TT = REP_ANIM_T_SK[id] || {}, q = { ...o, borde: o.borde ?? gueBordeSK(z) }; if (o.noPos) q.pos = false; delete q.noPos; delete q.rapido;
    if (!A[q.anim]) { if ((q.anim === 'correr' || o.rapido) && A.andar) q.anim = 'andar'; else q.anim = 'reposo'; }
    if (o.rapido || o.anim === 'correr' && q.anim === 'andar') { q.i = Math.floor(Math.max(0, t - (o.t0 || 0)) / ((TT.andar || .1) * .55)); q.loop = true; }
    return monstruoSK(put_, t, id, x, z, q); }
  put_(z, () => gueMonFbSK(t, id, x, z, o));
  const caido = o.anim === 'caer' || o.anim === 'tendido' || o.anim === 'resbalar' && t - (o.t0 || 0) > .3;
  if (!o.noPos) POS[id] = gueYSK(x, y + (caido ? h * .3 : h * .92), z);
  if (/^trasgo/.test(id) && !o.noPos && POS.trasgos === undefined) POS.trasgos = POS[id];
  return { mano: [x + (o.dir || 1) * 20, y + 40, z - 1] };
}
function gueMonFbSK(t, id, x, z, o) {
  if (z - CAM.z < 20) return; const M = GUE_MON_SK[id] || [100, 50, [120, 120, 120]], k = o.k || 1, h = M[0] * k, w = M[1] * k, col = M[2], dir = o.dir || 1, a = t - (o.t0 || 0);
  let y = -(o.y || 0), rot = 0, bob = 0;
  if (o.anim === 'andar' || o.anim === 'arrastrar' || o.anim === 'correr') bob = Math.abs(Math.sin(a * (o.anim === 'correr' ? 16 : 9))) * 4 * k;
  if (o.anim === 'hurra') y -= Math.max(0, Math.sin(clamp(a / .45) * PI)) * 30 * k;
  if (o.anim === 'caer' || o.anim === 'tendido') rot = -dir * PI / 2 * clamp(a / .3);
  if (o.rot) rot = o.rot;
  if (o.anim === 'resbalar') rot = -dir * PI / 2 * clamp((a - .15) / .25);
  const b = PJ(x, y, z), s = PS(z);
  ctx.save(); ctx.translate(b[0], b[1] - bob * s); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(6,8,16,.4)'; ctx.beginPath(); ctx.ellipse(0, 0, w * .6 * s, 5 * s, 0, 0, TAU); ctx.fill();
  const c0 = cssc(col), c1 = cssc(shc(col, -.35)), c2 = cssc(shc(col, .25));
  /* cuerpo */
  ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(0, -h * .38 * s, w * .5 * s, h * .4 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = c0; ctx.beginPath(); ctx.ellipse(-w * .06 * dir * s, -h * .4 * s, w * .4 * s, h * .36 * s, 0, 0, TAU); ctx.fill();
  if (id === 'brann') { ctx.fillStyle = 'rgb(92,96,104)'; ctx.fillRect(-w * .55 * s, -h * .78 * s, w * 1.1 * s, h * .56 * s); }
  /* cabeza */
  const hr = (id === 'brann' ? .16 : id === 'ogro' ? .17 : .24) * h, hy = -h + hr;
  ctx.fillStyle = c0; ctx.beginPath(); ctx.arc(w * .08 * dir * s, hy * s, hr * s, 0, TAU); ctx.fill();
  if (id === 'brann') { ctx.strokeStyle = 'rgb(232,222,196)'; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.moveTo(-hr * .8 * s, (hy - hr * .5) * s); ctx.quadraticCurveTo(-hr * 1.6 * s, (hy - hr * 1.4) * s, -hr * 1.1 * s, (hy - hr * 2) * s);
    ctx.moveTo(hr * .9 * s, (hy - hr * .5) * s); ctx.quadraticCurveTo(hr * 1.8 * s, (hy - hr * 1.4) * s, hr * 1.3 * s, (hy - hr * 2) * s); ctx.stroke(); }
  if (id === 'ogro' || id === 'pim') { ctx.fillStyle = id === 'ogro' ? 'rgb(60,60,66)' : 'rgb(84,90,76)'; ctx.beginPath(); ctx.ellipse(w * .08 * dir * s, (hy - hr * .3) * s, hr * 1.15 * s, hr * .8 * s, 0, PI, TAU); ctx.fill(); }
  if (/^trasgo|^pim/.test(id)) { ctx.fillStyle = c2; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * hr * .8 * s, hy * s); ctx.lineTo(sx * hr * 2 * s, (hy - hr * .6) * s); ctx.lineTo(sx * hr * .7 * s, (hy + hr * .3) * s); ctx.fill(); } }
  if (id === 'escarchero') { ctx.fillStyle = 'rgba(230,246,255,.8)'; for (let i = 0; i < 4; i++) { const px = (-hr + i * hr * .66) * s; ctx.beginPath(); ctx.moveTo(px, (hy - hr * .6) * s); ctx.lineTo(px + 6 * s, (hy - hr * 1.6) * s); ctx.lineTo(px + 12 * s, (hy - hr * .6) * s); ctx.fill(); } }
  /* ojos */
  ctx.fillStyle = id === 'escarchero' ? 'rgb(40,90,160)' : 'rgb(250,232,170)'; for (const ex of [.1, .5]) ctx.fillRect((w * .08 * dir + ex * hr * dir) * s - 2 * s, (hy - hr * .1) * s, 4 * s, 5 * s);
  /* brazos: arriba (¡hurra!), señalando, o el cuaderno */
  ctx.strokeStyle = c1; ctx.lineWidth = Math.max(1, w * .16 * s); ctx.lineCap = 'round'; ctx.beginPath();
  const sh = [w * .3 * dir * s, -h * .66 * s];
  if (o.anim === 'hurra') { ctx.moveTo(sh[0], sh[1]); ctx.lineTo(sh[0] + 6 * dir * s, sh[1] - h * .4 * s); ctx.moveTo(-sh[0], sh[1]); ctx.lineTo(-sh[0] - 6 * dir * s, sh[1] - h * .4 * s); }
  else if (o.anim === 'senala') { ctx.moveTo(sh[0], sh[1]); ctx.lineTo(sh[0] + w * .9 * dir * s, sh[1] - h * .16 * s); }
  else if (o.anim === 'atacar') { const u = Math.sin(clamp(a / .35) * PI); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(sh[0] + w * (.3 + .7 * u) * dir * s, sh[1] + h * (.1 - .3 * u) * s); }
  else { ctx.moveTo(sh[0], sh[1]); ctx.lineTo(sh[0] + 4 * dir * s, sh[1] + h * .34 * s); }
  ctx.stroke();
  if (o.anim === 'apunta' || id === 'brann' && o.cuaderno) { ctx.fillStyle = 'rgb(214,198,160)'; ctx.fillRect(sh[0] + (dir > 0 ? 0 : -26) * s, sh[1] + 10 * s, 26 * s, 18 * s); }
  ctx.restore(); T0();
}
/* ---------- EL CARRO DE LA PAGA (K: carroPagaSK) o un respaldo: caja de tablas, tres cofres y dos ruedas que giran con x ---------- */
function gueCarroSK(put_, t, x, z, o = {}) { if (typeof carroPagaSK === 'function') return carroPagaSK(put_, t, x, z, { borde: GUE_BORDE_SK, ...o });
  put_(z, () => { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, 0, z), r = 34;
    ctx.fillStyle = 'rgba(6,8,16,.4)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 120 * s, 8 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(84,60,42)'; ctx.fillRect(p[0] - 110 * s, p[1] - 90 * s, 220 * s, 46 * s); ctx.fillStyle = 'rgb(60,42,30)'; for (let i = 0; i < 4; i++) ctx.fillRect(p[0] - 110 * s, p[1] - (86 - i * 11) * s, 220 * s, 2 * s);
    for (const [dx, c] of [[-70, [120, 86, 50]], [-5, [110, 80, 46]], [60, [126, 90, 52]]]) { ctx.fillStyle = cssc(c); ctx.fillRect(p[0] + (dx - 28) * s, p[1] - 130 * s, 56 * s, 40 * s); ctx.fillStyle = 'rgb(200,160,80)'; ctx.fillRect(p[0] + (dx - 4) * s, p[1] - 118 * s, 8 * s, 10 * s); }
    for (const dx of [-72, 72]) { const c = [p[0] + dx * s, p[1] - r * s], ang = -x / r; ctx.strokeStyle = 'rgb(50,36,26)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.arc(c[0], c[1], r * s, 0, TAU); ctx.stroke();
      ctx.lineWidth = 3 * s; ctx.beginPath(); for (let k = 0; k < 4; k++) { const a = ang + k * PI / 4; ctx.moveTo(c[0] - Math.cos(a) * r * s, c[1] - Math.sin(a) * r * s); ctx.lineTo(c[0] + Math.cos(a) * r * s, c[1] + Math.sin(a) * r * s); } ctx.stroke(); }
    T0(); }); }

/* ---------- LA BENGALA: sube desde el parapeto, se abre y cuelga de su paracaídas meciéndose; devuelve { I, x, y, z } (I: intensidad 0…1) ---------- */
function gueBengalaSK(t, t0, x0, z0) { const a = t - t0; if (a < 0 || a > 9) return { I: 0, x: x0, y: -200, z: z0 };
  const sube = sm(a / .55), y = a < .55 ? lerp(-150, -1500, sube) : -1500 + (a - .55) * 70, x = x0 + Math.sin(a * 1.1) * 40 * clamp(a - .55);
  const I = a < .5 ? .25 * a / .5 : a < .8 ? lerp(.25, 1, (a - .5) / .3) : a < 5.2 ? 1 - .12 * Math.sin(a * 23) * .2 : 1 - sm((a - 5.2) / 2.6);
  return { I: clamp(I), x, y, z: z0, a }; }
/* la bengala en el cielo (después de flush): el punto blanco, su chispa, el paracaídas y la estela de humo; la luz va a LGT y a LGF */
function gueBengalaDrawSK(B) { if (B.I <= .01 && (B.a ?? 9) > 7.8) return; if (B.z - CAM.z < 30) return; const p = PJ(B.x, B.y, B.z), s = PS(B.z), a = B.a ?? 0;
  /* estela: de donde salió hasta donde está */
  ctx.strokeStyle = `rgba(200,206,220,${.35 * clamp(1 - (a - 1) / 6)})`; ctx.lineWidth = Math.max(1 / U, 10 * s); ctx.beginPath(); const p0 = PJ(B.x - 30, -150, B.z); ctx.moveTo(p0[0], p0[1]);
  ctx.quadraticCurveTo(p0[0] + 12 * s, lerp(p0[1], p[1], .6), p[0], p[1]); ctx.stroke();
  if (a > .55) { ctx.fillStyle = 'rgba(210,214,224,.8)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 46 * s, 34 * s, 16 * s, 0, PI, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(210,214,224,.6)'; ctx.lineWidth = Math.max(.6 / U, 1.5 * s); ctx.beginPath(); ctx.moveTo(p[0] - 32 * s, p[1] - 46 * s); ctx.lineTo(p[0], p[1]); ctx.lineTo(p[0] + 32 * s, p[1] - 46 * s); ctx.stroke(); }
  const r = Math.max(2.4, 9 * s); ctx.fillStyle = `rgba(255,255,250,${clamp(B.I * 1.4)})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r);
  LGF(p[0], p[1], Math.max(30, 260 * s), '255,252,236', .9 * B.I); }
/* su luz sobre el suelo y la sombra que gira: un cuadrilátero oscuro desde los pies, alejándose de la bengala */
function gueSombraBengalaSK(x, z, h, B) { if (B.I < .03 || z - CAM.z < 20) return; const dx = x - B.x, dz = z - B.z, d = Math.hypot(dx, dz) || 1, L = clamp(h * d / Math.max(200, -B.y - h), 0, 900);
  const ux = dx / d, uz = dz / d, w = h * .16, P = (xx, zz) => PJ(xx, -.5, zz), q = [P(x - uz * w, z + ux * w), P(x + uz * w, z - ux * w), P(x + ux * L + uz * w * .6, z + uz * L - ux * w * .6), P(x + ux * L - uz * w * .6, z + uz * L + ux * w * .6)];
  ctx.fillStyle = `rgba(8,12,26,${.42 * B.I})`; ctx.beginPath(); ctx.moveTo(...q[0]); ctx.lineTo(...q[1]); ctx.lineTo(...q[2]); ctx.lineTo(...q[3]); ctx.fill(); T0(); }
/* el blanco de la bengala sobre todo el cuadro (frío) */
function gueLuzBengalaSK(I) { if (I < .01) return; tint('205,218,238', .22 * I, 'screen'); tint('235,240,255', .12 * I, 'overlay'); }

/* ---------- LAS EXPLOSIONES (respaldo de las de tierraNadieSK y la de la loma): fogonazo, bola, nieve y tierra que suben, humo ---------- */
function gueExplosionSK(t, t0, x, z, k = 1) { const a = t - t0; if (a < 0 || a > 4 || z - CAM.z < 30) return; const s = PS(z), b = PJ(x, 0, z);
  const fl = clamp(1 - a / .35); if (fl > 0) { LGT(b[0], b[1] - 60 * s * k, Math.max(40, 1400 * s * k), '255,190,110', .85 * fl); LGF(b[0], b[1] - 80 * s * k, Math.max(30, 500 * s * k), '255,226,170', .7 * fl); }
  /* humo que sube y se abre */
  for (let i = 0; i < 7; i++) { const u = clamp((a - .1 - i * .04) / 3.4); if (u <= 0) continue; const r = (60 + 140 * Math.sqrt(u)) * k * (1 + hsh(i, x) * .4), xx = x + (hsh(i, 2) - .5) * 160 * k + u * 60, yy = -(80 + 380 * u * (.6 + hsh(i, 3) * .6)) * k;
    const p = PJ(xx, yy, z + i); ctx.fillStyle = `rgba(${44 + i * 3},${44 + i * 3},${52 + i * 3},${.55 * (1 - u)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r * s, 0, TAU); ctx.fill(); }
  /* bola de fuego */
  const fb = clamp(1 - a / .8); if (fb > 0) { const r = (90 + 140 * (1 - fb)) * k * s; ctx.fillStyle = `rgba(255,${150 + 80 * fb},${70 + 120 * fb},${fb})`; ctx.beginPath(); ctx.arc(b[0], b[1] - r * .6, r, PI, TAU); ctx.fill(); }
  /* la columna de nieve y tierra: terrones que suben y caen (parábolas sin estado) */
  for (let i = 0; i < 80; i++) { const v = (300 + 700 * hsh(i, 4.1)) * k * .8, an = -PI / 2 + (hsh(i, 5.2) - .5) * 1.5, tt = a - hsh(i, 6) * .06; if (tt < 0) continue;
    const xx = x + Math.cos(an) * v * tt * .9, yy = Math.sin(an) * v * tt + 490 * tt * tt; if (yy > 0) continue; const p = PJ(xx, yy, z + (hsh(i, 7) - .5) * 60), r = Math.max(1.2 / U, (i % 3 ? 9 : 16) * s * k);
    ctx.fillStyle = i % 4 === 0 ? 'rgba(54,44,40,.95)' : 'rgba(226,232,240,.95)'; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
  T0(); }
/* el temblor de cámara por las explosiones (E: tiembleSK; si no, aquí): SHX/SHY en px, antes de dibujar nada */
function gueTiembleSK(t, L, amp = 1) { if (typeof tiembleSK === 'function') { tiembleSK(t, L, { k: amp }); return; } let k = 0;
  for (const [t0, x, z, f] of L) { const a = t - t0; if (a < 0 || a > 1.2) continue; const d = Math.max(.25, Math.hypot(x - CAM.x, z - CAM.z) / 1000); k += (f || 1) * Math.exp(-a * 5) / d; }
  k = Math.min(1.6, k * amp); SHX = Math.sin(t * 91) * 9 * k * U * 2; SHY = Math.cos(t * 77) * 7 * k * U * 2; }

/* ---------- LOS DECORADOS: E (trincheraSK, tierraNadieSK) o un respaldo; los personajes (items) van a la misma lista de profundidad ---------- */
function gueMundoSK(kind, t, o, items, despues) {
  const fn = kind === 'trinchera' ? (typeof trincheraSK === 'function' ? trincheraSK : null) : (typeof tierraNadieSK === 'function' ? tierraNadieSK : null);
  fill('#05070c'); lightsBegin(); T0();
  if (fn) { const D = fn(put, t, { temblor: false, ...o }) || {}; items(put, D); if (DLIST.length) flush();
    const des = () => { gueFogonazoSK(t); if (despues) despues(); };
    if (typeof D.fin === 'function') D.fin({ despues: des }); else { lightsComp(0); lightsComp(1); des(); postFx(t, GUE_TONO_SK.noche); } return D; }
  items(put, null); if (kind === 'trinchera') gueTrincheraFbSK(put, t, o); else gueNadieFbSK(put, t, o);
  flush(); lightsComp(0); if (o.bengalaFb) gueBengalaDrawSK(o.bengalaFb); lightsComp(1); gueNieveSK(t, { n: 150 }); gueFogonazoSK(t); if (despues) despues(); postFx(t, GUE_TONO_SK.noche);
  if (o.bengalaFb) gueLuzBengalaSK(o.bengalaFb.I); return null;
}
/* la artillería lejana (C: fogonazoSK, la misma que suena): un resplandor ámbar que late en el horizonte, hacia su lado; solo la lejana */
function gueFogonazoSK(t) { if (typeof fogonazoSK !== 'function') return; let F; try { F = fogonazoSK(t); } catch (e) { return; } if (!F || F.k < .02 || F.d < .45) return;
  const hz = typeof decHorSK === 'function' ? decHorSK() : CAM.ty * U + H / 2, x = W * (.5 + .45 * F.pan), r = H * (.5 + .4 * F.d), g = ctx.createRadialGradient(x, hz, 0, x, hz, r);
  g.addColorStop(0, `rgba(255,170,90,${.32 * F.k})`); g.addColorStop(.4, `rgba(255,140,70,${.12 * F.k})`); g.addColorStop(1, 'rgba(255,140,70,0)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(Math.max(0, x - r), Math.max(0, hz - r), r * 2, r * 2); ctx.restore(); T0(); }
function gueCieloFbSK(t) { const hz = CAM.ty, g = ctx.createLinearGradient(0, -500, 0, hz + 40); g.addColorStop(0, 'rgb(6,9,20)'); g.addColorStop(.7, 'rgb(22,30,50)'); g.addColorStop(1, 'rgb(48,52,66)');
  ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 10, -510, SW + 20, hz + 550);
  /* la refinería: chimeneas en el horizonte que arden */
  for (let i = 0; i < 7; i++) { const x = -14000 + i * 4300 + hsh(i, 1) * 1500, z = 40000, hh = 5000 + 4000 * hsh(i, 2), b = PJ(x, 0, z), tp = PJ(x, -hh, z), s = PS(z);
    ctx.fillStyle = 'rgb(16,16,24)'; ctx.fillRect(b[0] - 220 * s, tp[1], 440 * s, b[1] - tp[1] + 2); const fl = .7 + .3 * Math.sin(t * 7 + i * 2) * Math.sin(t * 3.1 + i);
    ctx.fillStyle = `rgba(255,${150 + 50 * fl},70,.9)`; ctx.beginPath(); ctx.ellipse(tp[0], tp[1] - 260 * s * fl, 200 * s, 380 * s * fl, 0, 0, TAU); ctx.fill(); LGT(tp[0], tp[1] - 300 * s, 3000 * s, '255,140,60', .35 * fl); }
  ctx.fillStyle = 'rgb(20,20,28)'; ctx.fillRect(-SW / 2 - 10, hz - 6, SW + 20, 8); }
function gueTrincheraFbSK(put_, t, o) { const Q = GUE_SK.TRI; gueCieloFbSK(t);
  const hz = CAM.ty, g = ctx.createLinearGradient(0, hz, 0, 500); g.addColorStop(0, 'rgb(70,78,96)'); g.addColorStop(1, 'rgb(110,118,136)'); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 10, hz, SW + 20, 520 - hz);
  /* el suelo de tablones de la trinchera */
  put_(Q.PARED + 2, () => { const a = PJ(-4000, 0, Q.PARED), b = PJ(4000, 0, Q.PARED), zc = CAM.z + 30, c = PJ(4000, 0, zc), d = PJ(-4000, 0, zc);
    ctx.fillStyle = 'rgb(58,50,46)'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill();
    ctx.strokeStyle = 'rgba(30,24,22,.8)'; ctx.lineWidth = 1 / U; for (let zz = Q.PARED - 30; zz > zc; zz -= 34) { const l = PJ(-4000, 0, zz), r = PJ(4000, 0, zz); ctx.beginPath(); ctx.moveTo(...l); ctx.lineTo(...r); ctx.stroke(); }
    ctx.fillStyle = 'rgba(220,228,240,.5)'; for (let i = 0; i < 60; i++) { const p = PJ(-1800 + hsh(i, 2) * 3600, 0, Q.PARED - hsh(i, 3) * 500), s = PS(Q.PARED); ctx.fillRect(p[0], p[1], 10 * s, 3 * s); } });
  /* el parapeto: la pared de tierra con tablones, los sacos terreros y su nieve, alambre arriba */
  put_(Q.PARED, () => { const s = PS(Q.PARED), a = PJ(-4000, -Q.ALTO, Q.PARED), b = PJ(4000, 0, Q.PARED);
    ctx.fillStyle = 'rgb(46,40,38)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgb(70,56,44)'; for (let x = -4000; x < 4000; x += 30) { const p = PJ(x, -Q.ALTO + 20, Q.PARED); ctx.fillRect(p[0], p[1], 27 * s, (Q.ALTO - 40) * s); }
    for (let r = 0; r < 2; r++) for (let x = -4000 + r * 30; x < 4000; x += 60) { const p = PJ(x + 30, -Q.ALTO - 8 - r * 18, Q.PARED); ctx.fillStyle = r ? 'rgb(120,108,86)' : 'rgb(104,94,76)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 31 * s, 11 * s, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgb(214,222,236)'; for (let x = -4000; x < 4000; x += 60) { const p = PJ(x + 30, -Q.ALTO - 44, Q.PARED); ctx.beginPath(); ctx.ellipse(p[0], p[1] + 4 * s, 30 * s, 6 * s, 0, PI, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(40,40,46,.8)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * s); ctx.beginPath(); for (let x = -4000; x < 4000; x += 25) { const p = PJ(x, -Q.ALTO - 70 - 8 * Math.sin(x * .05), Q.PARED + 30); x === -4000 ? ctx.moveTo(...p) : ctx.lineTo(...p); } ctx.stroke();
    T0(); });
  /* faroles colgados de dos postes */
  for (const fx of [-640, 400]) put_(Q.PARED - 20, () => { const s = PS(Q.PARED - 20), b = PJ(fx, 0, Q.PARED - 20), tp = PJ(fx, -200, Q.PARED - 20), l = PJ(fx + 14, -170, Q.PARED - 20), fl = gueParpadeoSK(t, fx);
    ctx.fillStyle = 'rgb(40,30,24)'; ctx.fillRect(b[0] - 4 * s, tp[1], 8 * s, b[1] - tp[1]); ctx.fillStyle = `rgb(255,${190 + 30 * fl},110)`; ctx.fillRect(l[0] - 7 * s, l[1] - 10 * s, 14 * s, 18 * s);
    LGT(l[0], l[1], 520 * s, '255,170,80', .55 * fl); T0(); });
  if (o.bengala != null) { const B = gueBengalaSK(t, o.bengala, 260, 2600); if (B.I > 0) { const q = PJ(B.x, B.y, B.z); LGT(q[0], q[1] + 200 * PS(B.z), 2600 * PS(B.z), '230,236,255', .5 * B.I); } }
}
const gueParpadeoSK = (t, sd) => .82 + .1 * Math.sin(t * 13 + sd) + .08 * Math.sin(t * 31 + sd * 2);
function gueNadieFbSK(put_, t, o) { gueCieloFbSK(t);
  const hz = CAM.ty, g = ctx.createLinearGradient(0, hz, 0, 500); g.addColorStop(0, 'rgb(84,92,110)'); g.addColorStop(1, 'rgb(150,158,176)'); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 10, hz, SW + 20, 520 - hz);
  /* cráteres y estacas con alambre, repartidos por el campo */
  for (let i = 0; i < 46; i++) { const x = -5000 + hsh(i, 11) * 10000, z = 500 + hsh(i, 12) * 7000, r = 60 + 120 * hsh(i, 13); if (Math.abs(z - 800) < 120 && Math.abs(x) < 900) continue;
    put_(z + 200, () => { const s = PS(z), p = PJ(x, 0, z); if (z - CAM.z < 30) return; ctx.fillStyle = 'rgba(44,46,56,.8)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * s, r * .22 * s, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(200,206,220,.6)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - r * .05 * s, r * .8 * s, r * .15 * s, 0, PI, TAU); ctx.fill(); T0(); }); }
  for (let i = 0; i < 18; i++) { const x = -4000 + i * 470 + hsh(i, 21) * 120, z = 1500 + hsh(i, 22) * 300; put_(z, () => { if (z - CAM.z < 30) return; const s = PS(z), b = PJ(x, 0, z), tp = PJ(x, -110, z);
    ctx.strokeStyle = 'rgb(36,30,28)'; ctx.lineWidth = Math.max(1 / U, 5 * s); ctx.beginPath(); ctx.moveTo(b[0] - 14 * s, b[1]); ctx.lineTo(tp[0] + 14 * s, tp[1]); ctx.moveTo(b[0] + 14 * s, b[1]); ctx.lineTo(tp[0] - 14 * s, tp[1]); ctx.stroke();
    const n = PJ(x + 470, -90, z); ctx.strokeStyle = 'rgba(30,30,36,.7)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * s); ctx.beginPath(); ctx.moveTo(tp[0], tp[1] + 20 * s); ctx.quadraticCurveTo((tp[0] + n[0]) / 2, tp[1] + 40 * s, n[0], n[1]); ctx.stroke(); T0(); }); }
  for (const [te, x, z, k] of o.explosiones || []) put_(z, () => gueExplosionSK(t, te, x, z, k || 1));
}
/* ---------- LA NIEVE QUE CAE (E: nieveSK) o un respaldo en dos capas en pantalla ---------- */
function gueNieveSK(t, o = {}) { if (typeof nieveSK === 'function') { nieveSK(t, o); return; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = o.n ?? 160, k = o.k ?? 1, vx = o.viento ?? 18;
  for (let i = 0; i < n; i++) { const capa = i % 3, v = (40 + capa * 40) * k, sz = Math.max(1, Math.round((1 + capa) * H / 720)), x = ((hsh(i, 1) * W + t * vx * (1 + capa) + Math.sin(t * 1.3 + i) * 8) % W + W) % W, y = ((hsh(i, 2) * H + t * v * H / 720) % H + H) % H;
    ctx.fillStyle = `rgba(236,242,250,${.35 + capa * .2})`; ctx.fillRect(Math.round(x), Math.round(y), sz, sz); }
  ctx.restore(); T0(); }
/* el tono de la noche nórdica y la viñeta */
const GUE_TONO_SK = { noche: { tone: [214, 222, 246], vig: .72, paper: .08 }, blanco: { tone: [240, 240, 246], vig: .5, paper: .06 } };

/* ---------- LOS SPRITES SUELTOS: la espada (clavada o volando) y el casco (en el aire), en el mundo, a la escala de SKI ---------- */
function gueSueltoSK(c, x, y, z, rot, o = {}) { if (z - CAM.z < 15) return; const cell = Math.max(1, Math.round(SKI.cell * (o.k || 1) * PS(z) * U)), p = toPx(PJ(x, -y, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(rot); if (o.flip) ctx.scale(-1, 1);
  const ax = o.ax ?? c.width / 2, ay = o.ay ?? c.height; ctx.drawImage(c, -ax * cell, -ay * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* la espada clavada en la nieve (de punta, inclinada) con su montoncito de nieve */
function gueEspadaClavadaSK(put_, x, z, rot = .18, hund = 6) { put_(z + 1, () => { const E = gueSprSK().espada; gueSueltoSK(E, x, 0, z, Math.PI + rot, { ay: hund });
  const s = PS(z), p = PJ(x, 0, z); ctx.fillStyle = 'rgb(222,228,238)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 3.4 * s, 0, PI, TAU); ctx.fill(); T0(); }); }

/* =====================================================================
   1 · FRÍO DE ABRIR (SKTRI)
   ===================================================================== */
function sceneTrincheraSK(t) { const S = SKTRI, Q = GUE_SK.TRI;
  /* --- negro: dos retumbos (un resplandor muy bajo en el borde, como si se oyera) --- */
  if (t < S.trinchera) { fill('#000'); const R = gueSonSK('SKTRI', 'retumbos', [S.negro + .1, S.negro + 1.5]);
    for (const [i, r] of R.entries()) { const a = t - r; if (a < 0 || a > 1.4) continue; const k = (i ? .14 : .07) * Math.exp(-a * 2.6) * clamp(a / .06);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * (i ? .62 : .3), H * 1.1, 0, W * (i ? .62 : .3), H * 1.1, H * .9); g.addColorStop(0, `rgba(255,150,70,${k})`); g.addColorStop(1, 'rgba(255,150,70,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    return; }
  const BEN = gueSonSK('SKTRI', 'bengala', S.bengala + .05), B = gueBengalaSK(t, BEN, 260, 2600), conE = typeof trincheraSK === 'function';
  /* --- los planos --- */
  const C = {
    grua: (tt) => { const u = eio(gueTSK(tt, S.trinchera + .2, S.recap - .1)); return gueMezclaSK({ x: 180, y: -620, z: Q.CZ, zoom: 1.1, ty: 230 }, cEnc(-30, Q.Z, 1.25, -105, 110, Q.CZ, -120), u); },
    linea: [40, Q.Z, 1.35, -100, 70, Q.CZ, -110], pim: [118, Q.Z, 4.4, -72, 70, 330, -78], ski: [14, Q.Z, 3.7, -112, 30, 300, -104],
    bengala: [60, Q.Z, .9, -300, 10, Q.CZ, -40], quieto: [6, Q.Z, 5.2, -118, 10, 300, -110], ogro: [-80, Q.Z, 2.25, -122, 40, 190, -110],
    skiC: [26, Q.Z, 5.4, -128, 10, 320, -118], ogroC: [-178, Q.Z, 3.3, -178, -20, 280, -160], final: [-96, Q.Z, 1.9, -120, 90, -200, -110] };
  const P = guePlanoSK(t, [[S.trinchera, 'grua', 1], [S.recap - .05, 'linea', 1.13], [S.correcto - .2, 'pim', 1.03], [S.durar - .2, 'ski', 1.05], [BEN - .25, 'bengala', 1.02],
    [S.silencio - .05, 'quieto', 1.1], [S.ogro - .1, 'ogro', 1.04], [S.higiene - .25, 'skiC', 1.04], [S.tuya - .2, 'ogroC', 1.05], [S.si - .2, 'skiC', 1.08], [S.siE + .2, 'final', 1.02]]);
  camSet(gueCamSK(t, P, C));
  /* --- SKI: quieto; con «…con discreción» se hunde hasta quedarse de rodillas; con el ogro se levanta y se vuelve hacia él --- */
  const ski = t < S.discrecion - .2 ? { anim: 'reposo', t0: S.A, expr: t >= BEN && t < BEN + 2.6 ? 'alarma' : undefined }
    : t < S.ogro + .25 ? { anim: 'caida', i: t < S.discrecion + .5 ? 0 : 1, expr: 'neutro' }
    : t < S.ogro + .85 ? { anim: 'levantarse', i: t < S.ogro + .55 ? 1 : 2, dir: -1 } : { anim: 'reposo', t0: S.A, dir: -1, expr: t >= S.si && t < S.siE + .4 ? 'sarcasmo' : undefined };
  /* el ogro: mira al frente; con su pregunta, a SKI; con «Sí.» se aparta un paso */
  const og = gueRutaSK(t, [[S.siE + .45, Q.OGRO, Q.Z + 10], [S.siE + 1.15, Q.OGRO2, Q.Z + 14]]);
  const act = [[Q.SKI, Q.Z, 150], [Q.PIM, Q.Z - 6, 88], [og.x, og.z, 210], ...Q.TR.map(r => [r[1], r[2], 100])];
  gueMundoSK('trinchera', t, { bengala: { t: BEN, x: 260, z: 2600, alto: -1700, dur: 12 }, actores: act, bengalaFb: B }, (put_, D) => {
    gueSkiSK(put_, t, Q.SKI, Q.Z, { ...ski, luz: gueLuzSK(D, Q.SKI, -80, Q.Z) });
    gueMonSK(put_, t, 'pim', Q.PIM, Q.Z - 6, { anim: 'reposo', t0: S.A, dir: t >= S.correcto - .1 && t < S.bengala ? -1 : 1, luz: gueLuzSK(D, Q.PIM, -50, Q.Z), expr: t >= BEN && t < BEN + 3 ? 'miedo' : undefined });
    gueMonSK(put_, t, 'ogro', og.x, og.z, { anim: og.mueve ? 'andar' : 'reposo', t0: S.A, dir: og.mueve ? -1 : 1, luz: gueLuzSK(D, og.x, -100, og.z), expr: t >= S.tuya && t < S.siE + .2 ? 'serio' : undefined });
    for (const [id, x, z] of Q.TR) gueMonSK(put_, t, id, x, z, { anim: 'reposo', t0: S.A + x * .01, noPos: true, luz: gueLuzSK(D, x, -50, z) });
    /* las sombras de la bengala (sin E; con E, o.actores) */
    if (!conE && B.I > .03) for (const [x, z, h] of act) put_(z + 3, () => gueSombraBengalaSK(x, z, h, B));
  });
  if (P.n === 'grua') POS.ski = POS.pim = 0;
  fadeTo('#000', 1 - gueTSK(t, S.trinchera, S.trinchera + 1.4)); fadeTo('#000', gueTSK(t, S.END - .35, S.END));
}

/* =====================================================================
   2 · LA PAGA (SKPAG)
   ===================================================================== */
/* la loma de la paga, a lo lejos: su perfil nevado, el carro asomando detrás, y la explosión en la cima */
function gueLomaSK(t, tExp) { const [lx, lz] = GUE_SK.TRI.LOMA, s = PS(lz); if (lz - CAM.z < 30) return;
  ctx.fillStyle = 'rgb(118,126,146)'; ctx.beginPath(); const a = PJ(lx - 2600, 0, lz); ctx.moveTo(a[0], a[1] + 4);
  for (let i = 0; i <= 40; i++) { const u = i / 40, xx = lx - 2600 + u * 5200, yy = -Math.pow(Math.sin(u * PI), 1.6) * 520 - 30 * Math.sin(u * 19); const p = PJ(xx, yy, lz); ctx.lineTo(p[0], p[1]); }
  const b = PJ(lx + 2600, 0, lz); ctx.lineTo(b[0], b[1] + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,228,240,.7)'; ctx.lineWidth = Math.max(1 / U, 8 * s); ctx.stroke();
  /* el carro, detrás: solo asoman las ruedas y un cofre */
  const c = PJ(GUE_SK.TRI.CARRO[0] - 900, -480, lz + 10); ctx.fillStyle = 'rgb(54,40,32)'; ctx.fillRect(c[0] - 70 * s, c[1] - 50 * s, 140 * s, 50 * s); ctx.fillStyle = 'rgb(200,160,80)'; ctx.fillRect(c[0] - 8 * s, c[1] - 38 * s, 16 * s, 12 * s);
  if (tExp != null) gueExplosionSK(t, tExp, lx - 300, lz - 20, 4.5);
  T0(); }
function scenePagaSK(t) { const S = SKPAG, Q = GUE_SK.TRI, EXP = gueSonSK('SKPAG', 'explota', S.explota + .1);
  const C = {
    brann: [380, 470, 1.5, -150, 90, -300, -120], brannM: [470, 420, 2.3, -150, 20, 200, -90], hurra: [10, Q.Z, 1.35, -100, 110, Q.CZ, -90],
    senala: { x: 520, y: -262, z: 200, zoom: .9, ty: 150 }, malas: [470, 420, 2.8, -170, -40, 240, -120],
    ski: [40, Q.Z, 3.0, -114, 40, 300, -100], brannC: [470, 420, 3.4, -190, -60, 260, -140], carga: [80, Q.Z, .95, -160, 90, Q.CZ, -130] };
  const P = guePlanoSK(t, [[S.A, 'brann', 1.03], [S.buenas - .2, 'brannM', 1.05], [S.hurra - .12, 'hurra', 1.02], [S.loma - .15, 'brannM', 1.06], [S.senala - .05, 'senala', 1.03],
    [S.malas - .25, 'malas', 1.04], [S.planb - .2, 'ski', 1.05], [S.corriendo - .2, 'brannC', 1.05], [S.carga - .15, 'carga', 1.02]]);
  camSet(gueCamSK(t, P, C)); gueTiembleSK(t, [[EXP, Q.LOMA[0], 2200]], P.n === 'senala' ? 1 : .6);
  /* Brann: entra por la derecha andando, se planta; señala (por encima del parapeto, a la derecha y al fondo) y da la orden */
  const br = gueRutaSK(t, [[S.brann, ...Q.BRANN0], [S.buenas - .15, ...Q.BRANN]]);
  const brA = br.mueve ? 'andar' : t >= S.senala && t < S.malas - .3 ? 'senala' : t >= S.carga - .1 ? 'senala' : 'reposo';
  /* la carga: cada uno sube a la banqueta y al parapeto a su hora, y pasa por encima (detrás de los sacos ya no se ve) */
  const salta = (k, z) => { const t0 = S.carga + .05 + k * .14, u = gueTSK(t, t0, t0 + .7); if (u <= 0) return { y: 0, z, u };
    return { y: 200 * sm(u / .55) - (u > .8 ? 200 * sm((u - .8) / .2) : 0), z: u < .55 ? lerp(z, Q.PARED - 30, sm(u / .55)) : lerp(Q.PARED - 30, Q.PARED + 120, sm((u - .55) / .45)), u }; };
  gueMundoSK('trinchera', t, { explosiones: [[EXP, Q.LOMA[0], Q.LOMA[1]]] }, (put_, D) => {
    /* SKI: levanta la mano (el brazo de la espada arriba) con «Pregunta técnica»; en la carga, el último */
    const sk = salta(4.2, Q.Z), skO = t >= S.planb - .1 && t < S.planbE + .2 ? { anim: 'tajo', i: 0, expr: 'sarcasmo' } : t >= S.carga + .6 ? { anim: 'correr', t0: S.carga } : { anim: 'reposo', t0: S.A };
    gueSkiSK(put_, t, Q.SKI, sk.z, { ...skO, y: sk.y });
    const pi = salta(1, Q.Z - 6), og = salta(2.6, Q.Z + 10);
    gueMonSK(put_, t, 'pim', Q.PIM, pi.z, { anim: t >= S.hurra - .05 && t < S.hurraE + .3 ? 'hurra' : 'reposo', t0: t >= S.hurra - .05 && t < S.hurraE + .3 ? S.hurra - .05 : S.A, y: pi.y, dir: 1 });
    gueMonSK(put_, t, 'ogro', Q.OGRO, og.z, { anim: t >= S.hurra && t < S.hurraE + .3 ? 'hurra' : 'reposo', t0: S.hurra, y: og.y });
    Q.TR.forEach(([id, x, z], k) => { const j = salta(k === 0 ? 3.4 : k === 1 ? .2 : k === 2 ? 1.6 : 2.2, z), hu = t >= S.hurra - .05 + k * .05 && t < S.hurraE + .4;
      gueMonSK(put_, t, id, x, j.z, { anim: hu ? 'hurra' : 'reposo', t0: hu ? S.hurra - .05 + k * .05 : S.A + k, y: j.y, noPos: true }); });
    gueMonSK(put_, t, 'brann', br.x, br.z, { anim: brA, t0: br.mueve ? S.brann : brA === 'senala' ? (t >= S.carga - .1 ? S.carga - .1 : S.senala) : S.A, dir: br.mueve ? -1 : 1, cuaderno: !br.mueve });
    /* la loma, a lo lejos (solo se ve por encima del parapeto) */
    put_(Q.LOMA[1], () => gueLomaSK(t, EXP));
    /* la nieve de la explosión que llueve sobre Brann (malas noticias) */
    if (t > EXP + .8 && t < S.planb) put_(Q.BRANN[1] - 30, () => { const a = t - EXP - .8; for (let i = 0; i < 26; i++) { const tt = a - hsh(i, 3) * 1.4; if (tt < 0) continue;
      const xx = Q.BRANN[0] + (hsh(i, 4) - .5) * 160, yy = -360 + tt * 240; if (yy > 0) continue; const p = PJ(xx, yy, Q.BRANN[1] - 30), s = PS(Q.BRANN[1] - 30), r = Math.max(1.5 / U, (i % 3 ? 3 : 6) * s);
      ctx.fillStyle = 'rgba(236,240,248,.95)'; ctx.fillRect(p[0], p[1], r, r); } T0(); });
  }, () => { /* el fogonazo de la explosión también ilumina el plano de Brann */ const fl = clamp(1 - (t - EXP) / .5); if (t >= EXP && fl > 0) tint('255,200,140', .3 * fl, 'screen'); });
  if (P.n === 'senala') POS.brann = 0;
  fadeTo('#000', 1 - gueTSK(t, S.A, S.A + .25));
}

/* =====================================================================
   3 · TIERRA DE NADIE (SKNAD)
   ===================================================================== */
/* la carga: la velocidad de correr sin patinar (SKI.AVANCE) */
const GUE_V_SK = () => SKI.AVANCE.tres4.correr * SKI.cell / SKI.ANIM_T.tres4.correr;
/* dónde está SKI y qué hace en cada instante de SKNAD (una sola función de t para todos los planos) */
function gueSkiNadieSK(t) { const S = SKNAD, N = GUE_SK.NAD, V = GUE_V_SK(), xC = N.X0 + V * (S.clava - S.corre);
  const SALTA = S.tropieza + .05, CAE = SALTA + .45, xT = xC + 110;
  const T = { pierde: S.pierde + .2, vuelaFin: S.pierde + 1.05, huye: S.pierde + .55, zamb: S.casco + .05, salta: S.casco + .45, caza: S.casco + 1.15, puesto: S.casco + 1.75, gira: S.casco + 2.05,
    slip: S.resbala + .55, bonk: S.resbala + 1.25, obus: gueSonSK('SKNAD', 'obus', S.obus + .9) };
  let o;
  if (t < S.clava) o = { x: N.X0 + V * Math.max(0, t - S.corre), anim: 'correr', t0: S.corre };
  else if (t < S.clava + .36) o = { x: xC + 40 * gueTSK(t, S.clava, S.clava + .36), anim: 'tajo', i: Math.min(3, Math.floor((t - S.clava) / .09)), expr: 'alarma' };
  else if (t < SALTA) { const tir = Math.sin((t - S.clava) * 15) > 0; o = { x: xC + 40 - (tir ? 5 : 0), anim: 'tajo', i: 3, expr: tir ? 'dolor' : 'alarma', tira: tir }; }
  else if (t < CAE) o = { x: xC + 40 + 140 * gueTSK(t, SALTA, CAE), anim: 'correr', t0: SALTA, expr: 'alarma' };
  else if (t < S.caidaE - .1) o = { x: xT + 70 + 50 * sm(gueTSK(t, CAE, CAE + .5)), anim: 'caida', i: Math.min(3, Math.floor((t - CAE) / .16)), expr: 'alarma' };
  else if (t < S.duelo + .5) o = { x: xT + 120, anim: 'levantarse', i: Math.min(2, Math.floor((t - S.caidaE + .1) / .3)), expr: 'sarcasmo' };
  else if (t < T.pierde - .25) { const e1 = S.duelo + 1.05, e2 = S.duelo + 2.15, par = t >= e1 && t < e1 + .35 || t >= e2 && t < e2 + .35; o = { x: xT + 120 - (par ? 8 : 0), anim: 'guardia', i: par ? 1 : 0, expr: par ? 'alarma' : 'sarcasmo' }; }
  else if (t < T.pierde) o = { x: xT + 120, anim: 'tajo', i: Math.min(2, Math.floor((t - T.pierde + .25) / .09)), expr: 'alarma' };
  else if (t < T.huye) o = { x: xT + 120 - 30 * gueTSK(t, T.pierde, T.huye), anim: 'golpe', i: Math.min(3, Math.floor((t - T.pierde) / .12)), sinEspada: true, expr: 'alarma' };
  else if (t < T.zamb) { /* huye en círculo alrededor de la piedra: a la izquierda, por delante, y vuelve a por la espada */
    const u = gueTSK(t, T.huye, T.zamb), ang = PI * 1.1 * u, cx = (xT + 90 + N.ESPADA) / 2, r = (xT + 90 - N.ESPADA) / 2;
    o = { x: cx + r * Math.cos(ang), z: N.Z - 120 * Math.sin(ang), anim: 'correr', t0: T.huye, sinEspada: true, dir: -1, expr: 'alarma' }; }
  else if (t < T.caza) o = { x: N.ESPADA + 60 - 50 * gueTSK(t, T.zamb, T.salta), anim: 'caida', i: Math.min(3, Math.floor((t - T.zamb) / .14)), dir: -1, sinEspada: t < T.salta, expr: 'alarma', sinCasco: t >= T.salta };
  else if (t < T.gira) o = { x: N.ESPADA + 6, anim: 'reposo', vista: 'espalda', i: 0, sinCasco: t < T.puesto };
  else if (t < S.resbala + 1.35) o = { x: N.ESPADA + 6, anim: t >= T.slip - .2 ? 'guardia' : 'reposo', i: 0, t0: S.A, expr: t >= T.slip ? 'alarma' : undefined };
  else if (t < S.artilleria) o = { x: N.ESPADA + 6, anim: t < S.ja - .2 ? 'guardia' : 'tajo', i: 0, expr: 'sarcasmo' };
  else if (t < T.obus) o = { x: N.ESPADA + 6, anim: 'reposo', t0: S.A, expr: 'alarma', dir: t > S.artilleria + .6 && t < S.obus ? -1 : 1 };
  else o = { x: N.SUELO, anim: 'caida', i: 3, expr: 'dolor' };
  o.z = o.z ?? N.Z; o.T = T; o.xC = xC; o.xT = xT; o.SALTA = SALTA; o.CAE = CAE; return o; }
/* el Escarchero: llega por la derecha, ataca dos veces, le quita la espada, persigue, carga, resbala, se desliza y se da con la hoja */
function gueEscarSK(t, K) { const S = SKNAD, N = GUE_SK.NAD, T = K.T, xE = K.xT + 240;
  if (t < S.duelo - .2 || t >= T.obus + .1) return null;
  if (t < S.duelo + .6) return { x: lerp(xE + 400, xE, sm(gueTSK(t, S.duelo - .2, S.duelo + .6))), z: N.Z, anim: 'andar', t0: S.duelo, dir: -1 };
  const e1 = S.duelo + .85, e2 = S.duelo + 1.95;
  if (t < T.pierde - .1) return { x: xE, z: N.Z, anim: t >= e1 && t < e1 + .5 || t >= e2 && t < e2 + .5 ? 'atacar' : 'reposo', t0: t >= e2 ? e2 : e1, dir: -1 };
  if (t < T.huye) return { x: xE, z: N.Z, anim: 'atacar', t0: T.pierde - .15, dir: -1 };
  if (t < T.zamb) { const u = gueTSK(t, T.huye + .2, T.zamb); return { x: lerp(xE, K.xT + 60, u), z: N.Z, anim: 'andar', t0: T.huye, dir: -1 }; }
  if (t < S.resbala) return { x: K.xT + 140, z: N.Z, anim: 'reposo', t0: S.A, dir: -1 };
  if (t < T.slip) return { x: lerp(K.xT + 140, K.xT, gueTSK(t, S.resbala, T.slip)), z: N.Z, anim: 'correr', t0: S.resbala, dir: -1 };
  const xs = lerp(K.xT, N.ESPADA + 70, sm(gueTSK(t, T.slip, T.bonk)));
  return { x: xs, z: N.Z, anim: t < T.bonk + .1 ? 'resbalar' : t < T.bonk + .65 ? 'caer' : 'tendido', t0: t < T.bonk + .1 ? T.slip : t < T.bonk + .65 ? T.bonk + .1 : T.bonk + .65, dir: -1, ko: t >= T.bonk };
}
/* las estrellitas del KO (sin gore): tres puntos que giran sobre la cabeza */
function gueKoSK(t, x, h, z) { if (z - CAM.z < 20) return; const s = PS(z); for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3, p = PJ(x + Math.cos(a) * 26, -h + Math.sin(a) * 6, z);
  ctx.fillStyle = 'rgb(255,236,150)'; const r = Math.max(2, 5 * s); ctx.fillRect(p[0] - r / 2, p[1] - r * 1.5, r, r * 3); ctx.fillRect(p[0] - r * 1.5, p[1] - r / 2, r * 3, r); } T0(); }
/* la mancha (pocos píxeles, oscura) en la nieve, junto al costado y la pierna */
function gueManchaSK(x, z, u) { if (u <= 0 || z - CAM.z < 20) return; const cell = Math.max(1, Math.round(SKI.cell * PS(z) * U)), p = toPx(PJ(x, 0, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const px = [[0, 0], [1, 0], [-1, 0], [0, 1], [2, 0], [1, 1], [-2, 1], [3, 1], [6, 0], [7, 0], [6, 1]];
  px.forEach(([i, j], n) => { if (n / px.length > u) return; ctx.fillStyle = n % 3 ? 'rgb(110,24,34)' : 'rgb(78,16,26)'; ctx.fillRect(Math.round(p[0] + i * cell), Math.round(p[1] + j * cell - cell), cell, cell); });
  ctx.restore(); T0(); }
function sceneNadieSK(t) { const S = SKNAD, N = GUE_SK.NAD, K = gueSkiNadieSK(t), T = K.T, E = gueEscarSK(t, K);
  /* la artillería: lejos al principio; con «artilleria» se acerca a SKI en cuatro golpes; el obús cae a su lado */
  const X0 = N.X0, ex = [[S.corre + .4, X0 + 900, 3200], [S.corre + 1.6, X0 + 1900, 4200], [S.corre + 2.9, X0 + 300, 2600], [S.clava + 1.2, 1400, 4800], [S.duelo - 1.2, -900, 3600], [S.cansando, 2600, 5200],
    [S.artilleria + .2, 1600, 3600], [S.artilleria + .9, 1100, 2500], [S.artilleria + 1.6, 700, 1700], [S.artilleria + 2.2, 420, 1200], [T.obus, N.OBUS[0], N.OBUS[1], 1.6]];
  const EXPS = gueSonSK('SKNAD', 'explosiones', ex);
  /* los planos */
  const xs = K.x, C = {
    carga: (tt) => [lerp(X0 + 360, X0 + 760, gueTSK(tt, S.A, S.clava)), N.Z, 1.45, -110, 90, -500, -150],
    clava: [K.xC + 40, N.Z, 2.6, -90, 60, 200, -80], tropieza: (tt) => [lerp(K.xC + 60, K.xT + 140, sm(gueTSK(tt, S.tropieza, S.caida))), N.Z, 2.0, -80, 80, 100, -60],
    caida: [K.xT + 110, N.Z, 3.6, -40, 140, 300, -40], duelo: [K.xT + 210, N.Z, 2.5, -90, 70, 200, -90], perdida: [K.xT + 60, N.Z, 1.75, -130, 60, 0, -120],
    huye: [(K.xT + N.ESPADA) / 2 + 60, N.Z, 1.15, -100, 70, -300, -110], zamb: [N.ESPADA + 60, N.Z, 2.6, -80, 80, 150, -60],
    casco: { x: N.ESPADA + 20, y: -60, z: 500, zoom: 2.2, ty: -40 }, pone: [N.ESPADA + 10, N.Z, 3.0, -120, 40, 300, -110], resbala: [N.ESPADA + 150, N.Z, 1.75, -90, 80, 0, -80],
    ja: [N.ESPADA + 20, N.Z, 3.4, -120, 40, 150, -110], arti: [N.ESPADA + 380, N.Z, .95, -260, 80, -700, -160], obus: [N.ESPADA + 30, N.Z, 4.4, -130, 30, 300, -120],
    suelo: [N.SUELO + 30, N.Z, 4.6, -22, 150, N.Z - 420, -34] };
  const P = guePlanoSK(t, [[S.A, 'carga', 1.0], [S.clava - .3, 'clava', 1.05], [S.tropieza - .05, 'tropieza', 1.0], [S.caida - .1, 'caida', 1.04], [S.duelo - .05, 'duelo', 1.03],
    [T.pierde - .3, 'perdida', 1.02], [S.cansando - .3, 'huye', 1.02], [S.casco - .1, 'zamb', 1.02], [T.salta - .05, 'casco', 1.08], [T.caza + .25, 'pone', 1.03],
    [S.resbala - .05, 'resbala', 1.02], [S.ja - .2, 'ja', 1.05], [S.artilleria - .05, 'arti', 1.04], [S.obus - .1, 'obus', 1.1], [S.suelo - .3, 'suelo', 1.05]]);
  camSet(gueCamSK(t, P, C)); gueTiembleSK(t, EXPS.map(e => [e[0], e[1], e[2], e[3] || 1]));
  const enBlanco = t >= T.obus + .1 && t < S.suelo - .3;
  if (P.n === 'casco') { /* EL CASCO EN EL AIRE: contra el cielo de noche, dando vueltas; la mano entra por abajo y lo caza */
    gueCascoAireSK(t, T); }
  else if (!enBlanco) gueMundoSK('nadie', t, { explosiones: t >= S.suelo - .3 ? EXPS.filter(e => e[0] < S.artilleria) : EXPS }, put_ => {
    /* SKI */
    /* sin casco (del salto a cuando se lo encasqueta): 'suelto' = la capucha en sombra; de espaldas no se le ve nada */
    const skO = { anim: K.anim, i: K.i, t0: K.t0, vista: K.vista, dir: K.dir, expr: K.expr, sinEspada: K.sinEspada, casco: K.sinCasco ? 'suelto' : true, luz: K.luz };
    gueSkiSK(put_, t, K.x, K.z, skO);
    /* el casco que salta al tirarse (sube y sale por arriba) y el que se encasqueta de espaldas */
    if (t >= T.salta && t < T.caza) { const a = t - T.salta; gueCascoSueltoSK(put_, t, K.x - 10 - a * 40, 60 + a * 900 - 400 * a * a, K.z - 2, a * 9); }
    if (t >= T.caza && t < T.puesto) { const u = sm(gueTSK(t, T.caza + .25, T.puesto)); gueCascoSueltoSK(put_, t, K.x - 4, lerp(240, 128, u), K.z - 2, (1 - u) * .8); }
    /* la espada: clavada en la nieve (el tirón), volando (la pierde) y clavada detrás; luego en su mano */
    if (t >= T.pierde && t < T.vuelaFin) put_(N.Z - 4, () => { const u = gueTSK(t, T.pierde, T.vuelaFin), x = lerp(K.xT + 150, N.ESPADA, u), y = 120 + Math.sin(u * PI) * 160 - u * 120;
      gueSueltoSK(gueSprSK().espada, x, y, N.Z - 4, u * 13 + .2, { ay: 12 }); });
    if (t >= T.vuelaFin && t < T.salta) { if (typeof espadaSK === 'function') espadaSK(put_, t, N.ESPADA, N.Z - 4, { ang: -.35, hunde: 6 }); else gueEspadaClavadaSK(put_, N.ESPADA, N.Z - 4, -.3, 7); }
    if (t >= S.clava + .2 && t < K.SALTA + .1) put_(N.Z - 1, () => { const p = PJ(K.xC + 40 + 72, 0, N.Z), s = PS(N.Z), a = (t - S.clava) % .3;
      for (let i = 0; i < 6; i++) { const r = Math.max(1.5 / U, 4 * s); ctx.fillStyle = 'rgba(236,240,250,.9)'; ctx.fillRect(p[0] + (hsh(i, 1) - .5) * 40 * s, p[1] - a * 120 * s * hsh(i, 2), r, r); } T0(); });
    /* el trasgo con el que tropieza: cruza por delante corriendo, rueda y sigue */
    { const tz = N.Z - 70, t0 = K.SALTA - .5, u = gueTSK(t, t0, K.SALTA + 1.8), x = lerp(K.xC - 160, K.xT + 700, u), rod = t >= K.SALTA + .25 && t < K.SALTA + .9;
      if (t > t0 && t < K.SALTA + 1.8) gueMonSK(put_, t, 'trasgo2', rod ? K.xT + 10 + (t - K.SALTA - .25) * 140 : x, tz, { anim: rod ? 'reposo' : 'correr', t0: rod ? K.SALTA + .25 : t0, noPos: true, rot: rod ? (t - K.SALTA - .25) * 10 : 0, expr: rod ? 'miedo' : 'enfado' }); }
    /* la Compañía, que corre por delante y por detrás */
    if (t < S.duelo + 1) for (const [id, dx, dz, d0] of [['trasgo1', 260, 340, .2], ['ogro', 160, 520, .4], ['trasgo3', 420, 150, 0], ['pim', 60, 260, .5], ['brann', 600, 700, .1], ['trasgo1', -200, 900, .6]]) {
      const x = X0 + dx + GUE_V_SK() * 1.05 * Math.max(0, t - S.corre - d0); gueMonSK(put_, t, id, x, N.Z + dz, { anim: 'correr', t0: S.corre + d0, noPos: id !== 'pim' }); }
    /* el Escarchero */
    if (E) { gueMonSK(put_, t, 'escarchero', E.x, E.z, { anim: E.anim, t0: E.t0, dir: E.dir }); if (E.ko && typeof monstruoSK !== 'function') put_(E.z - 1, () => gueKoSK(t, E.x, 60, E.z)); }
    if (t >= T.bonk && t < T.bonk + .25) put_(N.Z - 5, () => { const p = PJ(N.ESPADA + 60, -60, N.Z), s = PS(N.Z), u = (t - T.bonk) / .25; LGF(p[0], p[1], 120 * s, '255,250,220', .9 * (1 - u));
      ctx.strokeStyle = `rgba(255,250,220,${1 - u})`; ctx.lineWidth = Math.max(1, 3 * s); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, r0 = 14 * s * (1 + u * 2), r1 = r0 + 18 * s; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(a) * r0, p[1] + Math.sin(a) * r0); ctx.lineTo(p[0] + Math.cos(a) * r1, p[1] + Math.sin(a) * r1); ctx.stroke(); } T0(); });
    /* después del obús: la mancha en la nieve */
    if (t >= S.suelo - .3) put_(N.Z + 2, () => gueManchaSK(N.SUELO + 10, N.Z + 2, gueTSK(t, S.suelo, S.suelo + 1.6)));
  });
  /* EL OBÚS: el silbido (C), el fogonazo, BLANCO (con el pitido de oídos de C) y la vuelta: oscura, desenfocada por la viñeta, que late */
  if (t >= T.obus) { const fb = t < T.obus + .12 ? gueTSK(t, T.obus, T.obus + .12) : t < S.suelo ? 1 : 1 - sm(gueTSK(t, S.suelo, S.suelo + 1.8)); fadeTo('#fff', fb);
    if (t >= S.suelo - .3) { tint('60,66,96', .25 * (1 - .5 * gueTSK(t, S.suelo, S.END)), 'multiply'); slowVig(1.2 - .5 * gueTSK(t, S.suelo, S.END)); slowVig(.4 + .3 * Math.sin((t - S.suelo) * 2.2)); } }
  if (P.n === 'arti' || P.n === 'carga') POS.ski = 0;
}
/* el giro en dieciseisavos de vuelta (el lienzo de cada cuadro se guarda en caché por sus opciones: con el giro continuo, la caché no pararía de crecer) */
const gueGiroSK = a => Math.round(a / (TAU / 16)) * (TAU / 16) % TAU;
/* el casco suelto en el mundo: el de K (cascoSK) o el de respaldo */
function gueCascoSueltoSK(put_, t, x, y, z, giro) { if (typeof cascoSK === 'function') { cascoSK(put_, t, x, y, z, { giro: gueGiroSK(giro), borde: GUE_BORDE_SK }); return; }
  put_(z, () => gueSueltoSK(gueSprSK().casco, x, y, z, giro)); }
/* EL CASCO EN EL AIRE (inserto): cielo de noche con la nieve, el casco que gira subiendo y cayendo, y el guante que entra por abajo y lo caza */
function gueCascoAireSK(t, T) { fill('#0b1020'); const g = ctx.createLinearGradient(0, -500, 0, 500); g.addColorStop(0, 'rgb(8,12,26)'); g.addColorStop(1, 'rgb(40,46,66)'); ctx.fillStyle = g; ctx.fillRect(-SW / 2, -500, SW, 1000);
  /* una explosión lejana ilumina las nubes desde abajo */
  const fl = .4 + .6 * Math.max(0, Math.sin((t - T.salta) * 2.3)), gb = ctx.createLinearGradient(0, 100, 0, 500); gb.addColorStop(0, 'rgba(255,160,90,0)'); gb.addColorStop(1, `rgba(255,160,90,${.2 * fl})`); ctx.fillStyle = gb; ctx.fillRect(-SW / 2, 100, SW, 400);
  const a = t - T.salta, u = gueTSK(t, T.salta, T.caza), y = 260 - Math.sin(Math.min(1, u * 1.05) * PI * .85) * 520 + u * 160, x = -40 + u * 70, rot = a * 8.5 * (1 - .6 * u);
  const cell = Math.max(2, Math.round(H / 1000 * 13)), C = gueSprSK();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const cx = W / 2 + x * U, cy = H / 2 + y * U;
  if (typeof ELENCO !== 'undefined' && ELENCO.cascoSK) { const c = elencoCanvas('cascoSK', { giro: gueGiroSK(rot) }), k2 = Math.max(2, Math.round(cell * 1.5)); ctx.translate(Math.round(cx), Math.round(cy)); ctx.drawImage(c, -c.width / 2 * k2, -c.height * .7 * k2, c.width * k2, c.height * k2); }
  else { ctx.translate(Math.round(cx), Math.round(cy)); ctx.rotate(rot); ctx.drawImage(C.casco, -8 * cell, -6 * cell, 16 * cell, 11 * cell); } ctx.restore();
  /* el guante: sube rápido desde abajo en los últimos instantes y se cierra sobre el casco */
  const gu = gueTSK(t, T.caza - .28, T.caza); if (gu > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    const gx = Math.round(cx + 2 * cell), gy = Math.round(lerp(H + 20, cy - 2 * cell, sm(gu))); ctx.drawImage(C.guante, gx - 4 * cell, gy, 9 * cell, 13 * cell); ctx.fillStyle = cssc(SKI_PAL.A); ctx.fillRect(gx - 2 * cell, gy + 13 * cell, 5 * cell, H); ctx.restore(); }
  T0(); gueNieveSK(t, { n: 120, k: 1.6 }); postFx(t, GUE_TONO_SK.noche); POS.ski = 0; }

/* =====================================================================
   4 · CONTABILIDAD (SKCON)
   ===================================================================== */
/* el cuaderno de Brann a pantalla completa: la página de cuentas, la letra que va saliendo y el lápiz que la escribe */
const GUE_LIBRETA_SK = [['PAGA - COMPAÑÍA GRIS', 0], ['Carro ....... 3 cofres', 0], ['SKI ......... no cabe', 1], ['Debo a SKI: 3 pagas', 2], ['y 1 disculpa.', 2], ['Que conste.', 2]];
function gueLibretaSK(t, t1, t2) { fill('#1c1612'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la capa gris de Brann y su pelo, desenfocados por la distancia (un degradado) */
  let g = ctx.createRadialGradient(W * .5, H * .5, H * .1, W * .5, H * .5, H); g.addColorStop(0, 'rgb(70,64,62)'); g.addColorStop(1, 'rgb(22,18,16)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const p = Math.max(2, Math.round(H / 200)), pw = 25 * 6 * p + 22 * p, ph = H * .86, px = Math.round(W * .5 - pw / 2), py = Math.round(H * .07);
  ctx.translate(W * .5, H * .5); ctx.rotate(-.035); ctx.translate(-W * .5, -H * .5);
  ctx.fillStyle = 'rgb(208,192,150)'; ctx.fillRect(px - p * 3, py - p * 3, pw + p * 6, ph + p * 6); ctx.fillStyle = 'rgb(236,226,196)'; ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = 'rgba(120,140,180,.45)'; for (let y = py + 15 * p; y < py + ph; y += 15 * p) ctx.fillRect(px, y, pw, Math.max(1, p / 2));
  ctx.fillStyle = 'rgba(190,80,70,.5)'; ctx.fillRect(px + 9 * p, py, Math.max(1, p / 2), ph);
  /* las líneas: las de antes ya escritas (las 0), «no cabe» con el primer apunte (t1), las de deuda con el segundo (t2) */
  let lx = px + 12 * p, pen = null; const tp = [-1e9, t1, t2];
  GUE_LIBRETA_SK.forEach(([s, k], j) => { const y = py + (6 + j * 15) * p * 1.05, t0 = tp[k] + (k === 2 ? [0, .7, 1.15][j - 3] : 0), n = k ? Math.floor(clamp((t - t0) / (s.length / 26)) * s.length) : s.length;
    if (n <= 0) return; pxText(ctx, s.slice(0, n), lx, y, p, k === 2 ? 'rgb(40,46,90)' : 'rgb(48,40,36)'); if (k && n < s.length && t >= t0) pen = [lx + n * 6 * p, y + 9 * p]; });
  /* subraya «Que conste.» dos veces */
  if (t > t2 + 1.65) { ctx.fillStyle = 'rgb(40,46,90)'; const y = py + (6 + 5 * 15) * p * 1.05 + 12 * p, w = 11 * 6 * p * gueTSK(t, t2 + 1.65, t2 + 1.85); ctx.fillRect(lx, y, w, p); if (t > t2 + 1.9) ctx.fillRect(lx + p * 2, y + p * 2, 11 * 6 * p * gueTSK(t, t2 + 1.9, t2 + 2.05) - p * 4, p); if (t < t2 + 2.05) pen = [lx + w, y]; }
  /* el lápiz (y la mano de Brann, enorme, a la derecha) */
  if (pen) { const [x, y] = pen, jx = Math.sin(t * 40) * p * .6; ctx.save(); ctx.translate(x + jx, y); ctx.rotate(PI - .55);
    ctx.fillStyle = 'rgb(60,50,44)'; ctx.fillRect(-p, -p * 2, p * 2, p * 2); ctx.fillStyle = 'rgb(226,190,150)'; ctx.fillRect(-p * 2, -p * 6, p * 4, p * 4);
    ctx.fillStyle = 'rgb(230,184,60)'; ctx.fillRect(-p * 2, -p * 40, p * 4, p * 34); ctx.fillStyle = 'rgb(200,150,40)'; ctx.fillRect(p, -p * 40, p, p * 34); ctx.fillStyle = 'rgb(220,120,120)'; ctx.fillRect(-p * 2, -p * 44, p * 4, p * 4);
    /* la mano de Brann (pixel, pelo pardo): tres dedos que abrazan el lápiz y la palma; el puño del jubón detrás */
    const R_ = (x0, y0, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x0 * p, y0 * p, w * p, h * p); };
    R_(-12, -40, 24, 14, 'rgb(74,58,52)'); R_(-11, -40, 22, 2, 'rgb(98,84,78)');
    R_(-9, -30, 18, 12, 'rgb(112,78,56)'); R_(-9, -30, 18, 2, 'rgb(140,100,70)');
    for (const [dx, dy] of [[-8, -18], [-3, -16], [2, -17]]) { R_(dx, dy, 6, 7, 'rgb(118,84,60)'); R_(dx, dy + 5, 6, 2, 'rgb(84,60,44)'); R_(dx + 1, dy, 2, 1, 'rgb(150,110,80)'); }
    R_(5, -24, 7, 8, 'rgb(100,72,52)'); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneContabilidadSK(t) { const S = SKCON, N = GUE_SK.NAD, xS = N.SUELO, zS = N.Z, ZC = N.CARRO_Z;
  /* el carro llega por la derecha y se para; se va por la izquierda */
  const carro = gueRutaSK(t, [[S.carro, 1500, ZC], [S.mira - .1, 520, ZC], [S.se_van + .2, 520, ZC], [S.END + 1, -1400, ZC]], false);
  const brann = gueRutaSK(t, [[S.carro, 1150, 930], [S.mira - .15, 250, 930], [S.se_van, 250, 930], [S.END + 1, -1700, 930]]);
  const pimR = gueRutaSK(t, [[S.carro, 1720, 1160], [S.mira, 760, 1160], [S.se_van + .8, 760, 1160], [S.pim_mira - .2, 120, 1160], [S.pim_mira + 1.6, 120, 1160], [S.END + .6, -420, 1160]]);
  /* mira a SKI (izquierda), al carro (derecha), a SKI otra vez; apunta; habla; se va */
  const m1 = S.mira, m2 = S.mira + .75, m3 = S.mira + 1.75, brDir = t < m1 ? -1 : t < m2 ? -1 : t < m3 ? 1 : -1;
  const brAnim = brann.mueve ? 'andar' : t >= S.cuaderno && t < S.presupuesto + 1.2 || t >= S.apunta - .1 && t < S.se_van ? 'apunta' : 'reposo';
  const C = {
    llega: { x: xS + 170, y: -30, z: zS - 260, zoom: .8, ty: 70 }, brannC: [brann.x - 20, brann.z, 3.0, -228, -60, brann.z - 360, -40],
    carro: [carro.x + 40, ZC, 1.6, -100, 40, 300, -110], ski: [xS + 40, zS, 5.0, -24, 160, zS - 300, -30], dos: [(xS + brann.x) / 2 + 20, 880, 2.0, -130, 60, 300, -70],
    skiC: [xS + 30, zS, 6.6, -26, 160, zS - 240, -26], libreta: { x: 0, y: 0, z: 0, zoom: 1, ty: 0 }, van: [xS + 60, zS + 200, .95, -110, 60, -200, -60],
    pim: [pimR.x + 30, 1160, 3.4, -70, 40, 900, -60], solo: { x: xS + 80, y: -260, z: zS - 700, zoom: .5, ty: -10 } };
  const P = guePlanoSK(t, [[S.A, 'llega', 1.03], [S.mira - .3, 'brannC', 1.0], [m3 - .25, 'carro', 1.04], [m3 + .45, 'brannC', 1.03], [S.presupuesto - .15, 'ski', 1.05], [S.presupuesto + 3.0, 'dos', 1.03],
    [S.contabilidad - .2, 'brannC', 1.04], [S.conste - .2, 'dos', 1.02], [S.conste + 3.6, 'skiC', 1.05], [S.queconste - .2, 'brannC', 1.06], [S.apunta - .1, 'libreta', 1],
    [S.se_van + 1.0, 'van', 1.02], [S.pim_mira - .15, 'pim', 1.05], [S.pim_mira + 2.0, 'solo', 1.0]]);
  if (P.n === 'libreta') { gueLibretaSK(t, S.cuaderno + .3, S.apunta); POS.brann = 0; return; }
  camSet(gueCamSK(t, P, C)); const EX = [[S.A + 1.5, -2400, 6000], [S.cuaderno + .4, 2600, 7000], [S.conste + 2, -3000, 6500], [S.se_van + 1, 3400, 8000]];
  gueMundoSK('nadie', t, { explosiones: EX }, put_ => {
    gueSkiSK(put_, t, xS, zS, { anim: 'caida', i: 3, expr: t > S.mira && t < S.presupuesto ? 'parpadeo' : 'dolor' });
    put_(zS + 2, () => gueManchaSK(xS + 10, zS + 2, 1));
    gueCarroSK(put_, t, carro.x, ZC, { dir: -1, mueve: carro.mueve });
    /* los trasgos que tiran del carro, delante de él */
    for (const [id, dx, dz] of [['trasgo1', -150, -30], ['trasgo3', -170, 40]]) gueMonSK(put_, t, id, carro.x + dx, ZC + dz, { anim: carro.mueve ? 'arrastra' : 'reposo', t0: S.carro, dir: -1, noPos: true });
    gueMonSK(put_, t, 'ogro', carro.x + 190, ZC + 420, { anim: carro.mueve ? 'andar' : 'reposo', t0: S.carro, dir: -1, noPos: true });
    gueMonSK(put_, t, 'brann', brann.x, brann.z, { anim: brAnim, t0: brAnim === 'apunta' ? (t >= S.apunta - .1 ? S.apunta - .1 : S.cuaderno) : S.carro, dir: brann.mueve ? -1 : brDir, cuaderno: true });
    const pimMira = t >= S.pim_mira && t < S.pim_mira + 1.6; gueMonSK(put_, t, 'pim', pimR.x, 1160, { anim: pimMira ? 'mira' : pimR.mueve ? 'andar' : 'reposo', t0: pimMira ? S.pim_mira : S.carro, dir: -1, expr: pimMira ? 'triste' : undefined });
  });
  /* lo de después del obús: todo más oscuro y la viñeta que late (se va pasando) */
  slowVig(.6 + .25 * Math.sin(t * 1.7));
  if (P.n === 'llega' || P.n === 'van' || P.n === 'solo') POS.ski = H * .8;
  fadeTo('#000', gueTSK(t, S.END - .4, S.END));
}

/* =====================================================================
   5 · ARRASTRARSE (SKARR)
   ===================================================================== */
function gueArrastreXSK(t) { const S = SKARR, v = SKI.AVANCE.tres4.arrastrarse * SKI.cell / SKI.ANIM_T.tres4.arrastrarse, B0 = S.bengala2 + .05, B1 = S.piernas - .2;
  const mov = Math.max(0, Math.min(t, B0) - S.arrastra) + Math.max(0, Math.min(t, S.grieta) - B1); return GUE_SK.NAD.SUELO - v * mov; }
function sceneArrastreSK(t) { const S = SKARR, N = GUE_SK.NAD, z = N.Z, x = gueArrastreXSK(t), B0 = S.bengala2 + .05, B1 = S.piernas - .2, conG = typeof grietaSK === 'function';
  const BEN = gueSonSK('SKARR', 'bengala', B0), BX = N.SUELO - 420, B = gueBengalaSK(t, BEN, BX, 2400);
  /* quieto: antes de empezar, con la bengala (pegado al suelo), y desde la grieta */
  const quieto = t < S.arrastra || t >= B0 && t < B1 || t >= S.grieta;
  const C = {
    gran: { x: x - 150, y: -420, z: z - 2000, zoom: .95, ty: -40 }, lado: (tt) => [x - 70, z, 2.6, -40, 110, z - 360, -50], cerca: (tt) => [x - 40, z, 5.2, -28, 120, z - 220, -30],
    bengala: [x - 120, z, 1.3, -200, 120, z - 700, -260], grieta: [x - 30, z, 3.0, -30, 60, z - 380, -170], cae: [x - 20, z, 1.8, -10, -60, z - 520, -220] };
  const P = guePlanoSK(t, [[S.A, 'gran', 1.08], [S.contratiempo - .15, 'lado', 1.04], [S.contratiempo + 6.2, 'cerca', 1.03], [BEN - .3, 'bengala', 1.03], [B1 - .1, 'lado', 1.03],
    [S.piernas + 6.0, 'cerca', 1.04], [S.grieta - .1, 'grieta', 1.06], [S.cae - .3, 'cae', 1.0]]);
  camSet(gueCamSK(t, P, C));
  const EX = [[S.arrastra + .3, -2600, 5200], [S.arrastra + 2.6, 1800, 3400], [S.contratiempo + 2.2, -3600, 7000], [S.contratiempo + 6.8, 2200, 4400], [S.contratiempo + 10.5, -1200, 3000],
    [S.piernas + 1.5, 2800, 6000], [S.piernas + 5.8, -2000, 4000], [S.piernas + 9.6, 1500, 3000], [S.grieta + .4, -3000, 6000]];
  gueTiembleSK(t, EX, .6);
  /* LA CAÍDA: con E, su caída a oscuras (la boca de la grieta que se aleja arriba) y SKI que rueda en el haz y se golpea; sin E, el respaldo */
  if (t >= S.cae + .3 && conG) { fill('#000'); grietaSK(t, S.grieta, { cae: S.cae, oscuro: S.oscuro }); gueSkiCaeSK(t, S); POS.ski = 0; fadeTo('#000', gueTSK(t, S.END - .6, S.END)); return; }
  if (t >= S.oscuro) { fill('#000'); POS.ski = 0; gueOscuroSK(t, S); return; }
  const cae = conG ? 0 : gueTSK(t, S.cae, S.cae + .9), yS = -460 * cae * cae;
  gueMundoSK('nadie', t, { explosiones: EX, bengala: { t: BEN, x: BX, z: 2400, dur: 6.5, alto: -1900 }, actores: [[x, z, 40, 60]], bengalaFb: B }, (put_, D) => {
    const sk = { anim: 'arrastrarse', dir: -1, expr: t >= BEN && t < B1 ? 'alarma' : t >= S.grieta ? 'alarma' : undefined, luz: gueLuzSK(D, x, -30, z), y: yS };
    if (quieto) sk.i = 0; else sk.t0 = S.arrastra;
    if (t >= S.cae) { sk.anim = 'caida'; sk.i = 2; }
    gueSkiSK(put_, t, x, z, sk);
    /* el rastro que deja en la nieve (desde donde cayó) y la mancha */
    put_(z + 4, () => { if (z - CAM.z < 20) return; const a = PJ(N.SUELO + 20, 0, z + 4), b = PJ(x + 30, 0, z + 4), s = PS(z); ctx.fillStyle = 'rgba(70,78,100,.45)'; ctx.fillRect(Math.min(a[0], b[0]), a[1] - 6 * s, Math.abs(a[0] - b[0]), 9 * s); T0(); });
    put_(z + 3, () => gueManchaSK(N.SUELO + 10, z + 3, 1));
    if (typeof tierraNadieSK !== 'function' && B.I > .03) put_(z + 2, () => gueSombraBengalaSK(x, z, 40, B));
    /* LA GRIETA (E: grietaSK con el punto en el mundo, en el suelo de la lista) o un respaldo */
    if (t >= S.grieta) { if (conG) grietaSK(t, S.grieta, { cae: S.cae, oscuro: S.oscuro, x: x - 10, z, put: put_ }); else put_(z + 6, () => gueGrietaFbSK(t, x, z, S)); }
  });
  if (conG && t >= S.cae) grietaSK(t, S.grieta, { cae: S.cae, oscuro: S.oscuro });
  slowVig(.5 + .2 * Math.sin(t * 1.5));
  if (!conG) fadeTo('#000', gueTSK(t, S.cae + .9, S.oscuro));
  fadeTo('#000', 1 - gueTSK(t, S.A, S.A + .5));
  if (P.n === 'gran' || P.n === 'bengala') POS.ski = 0;
}
/* SKI cae por la grieta (sobre la caída de E): rueda en el haz que entra por la boca, se da contra la pared (sacudida y chispa de hielo) y se pierde abajo */
function gueSkiCaeSK(t, S) { const G = gueSonSK('SKARR', 'golpes', [S.cae + .85, S.cae + 1.35]), f = t - S.cae, golpe = G[1] ?? S.cae + 1.35, jolt = G.reduce((k, g) => Math.max(k, t >= g && t < g + .2 ? 1 - (t - g) / .2 : 0), 0), u = gueTSK(t, S.cae + .25, S.oscuro + .4); if (u >= 1 || typeof ELENCO === 'undefined') return;
  const fr = { vista: 'tres4', anim: 'caida', i: f < .6 ? 2 : 3, casco: 1 }; if (!ELENCO.ski || typeof skiSK !== 'function') { fr.anim = 'caida'; }
  let c; try { c = elencoCanvas(typeof skiSK === 'function' ? 'ski' : gueSkiCascoIdSK(), fr); } catch (e) { return; }
  const cell = Math.max(2, Math.round(H / 720 * 6 * (1 - .55 * u))), sacude = Math.sin(t * 90) * 10 * H / 720 * jolt;
  const fx = W * (.5 + .05 * Math.sin(f * 1.7)) + sacude + (t > golpe ? W * .06 * sm((t - golpe) * 2) : 0), fy = H * (.45 + .25 * u) + c.height * cell * .5;
  ctx.save(); ctx.globalAlpha = clamp((S.oscuro + .4 - t) / .8) * clamp(f / .25); pxBlit(c, fx, fy, cell, { rot: f * (t > golpe ? 4.2 : 2.6) + (t > golpe ? 1.2 : 0), a: ctx.globalAlpha }); ctx.restore();
  if (t > golpe && t < golpe + .3) { const k = 1 - (t - golpe) / .3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(214,232,255,${k})`; const r = Math.round(H / 120);
    for (let i = 0; i < 9; i++) { const a = i * TAU / 9, d = (1 - k) * H * .08 + r; ctx.fillRect(Math.round(fx - W * .07 + Math.cos(a) * d), Math.round(fy - c.height * cell * .5 + Math.sin(a) * d), r, r); } ctx.restore(); }
  T0(); }
/* la grieta de respaldo: grietas que se abren desde SKI y, con «cae», el agujero negro que se lo traga, con terrones */
function gueGrietaFbSK(t, x, z, S) { if (z - CAM.z < 20) return; const u = gueTSK(t, S.grieta, S.cae), s = PS(z), c = PJ(x, 0, z);
  ctx.strokeStyle = 'rgba(30,36,60,.9)'; ctx.lineWidth = Math.max(1, 2.4 * s);
  for (let i = 0; i < 9; i++) { let px = x + (hsh(i, 1) - .5) * 40, pz = z, a = hsh(i, 2) * TAU, L = (60 + 160 * hsh(i, 3)) * u; const q = PJ(px, 0, pz); ctx.beginPath(); ctx.moveTo(q[0], q[1]);
    for (let k = 1; k <= 5; k++) { a += (hsh(i, k + 4) - .5) * 1.2; px += Math.cos(a) * L / 5; pz += Math.sin(a) * L / 5 * .5; const r = PJ(px, 0, pz); ctx.lineTo(r[0], r[1]); } ctx.stroke(); }
  const h = gueTSK(t, S.cae - .2, S.cae + .5); if (h > 0) { ctx.fillStyle = 'rgb(4,4,10)'; ctx.beginPath(); ctx.ellipse(c[0] - 20 * s, c[1], 130 * s * sm(h), 34 * s * sm(h), 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 16; i++) { const tt = t - S.cae - hsh(i, 8) * .4; if (tt < 0) continue; const p = PJ(x - 20 + (hsh(i, 9) - .5) * 220, -10 + 400 * tt * tt, z), r = Math.max(2, (5 + 6 * hsh(i, 10)) * s);
      ctx.fillStyle = 'rgb(214,222,236)'; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); } }
  T0(); }
/* la oscuridad del final: un poco de nieve que cae en el haz de la boca de la grieta, arriba, cada vez más lejos */
function gueOscuroSK(t, S) { const u = gueTSK(t, S.oscuro, S.END); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(W * .5, -H * .1, 0, W * .5, -H * .1, H * .9 * (1 - .6 * u)); g.addColorStop(0, `rgba(120,140,180,${.18 * (1 - u)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const y = ((hsh(i, 1) + (t - S.oscuro) * .25) % 1) * H * .8, x = W * .5 + (hsh(i, 2) - .5) * W * .3 * (y / H + .3), r = Math.max(1, Math.round(H / 400));
    ctx.fillStyle = `rgba(220,228,240,${.5 * (1 - u) * (1 - y / H)})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); }
  ctx.restore(); T0(); }

/* para las cargas: nada que pintar aún (los sprites sueltos se hacen la primera vez que se piden; así la carga no espera) */
LOAD_SK.push(['Cavando la trinchera…', () => { gueSprSK(); gueSkiCascoIdSK(); }]);
/* LOS INSTANTES DE LAS ACCIONES DE ESTAS ESCENAS (para que el sonido los siga; C los puede leer con guarda o copiarlos a SON_SK):
   golpes de la espada, el tropiezo, el casco, el ¡clonc!, las explosiones que se ven… Todo sale de las marcas de 07_dialogos.js */
function gueTiemposSK() { const N = gueSkiNadieSK(SKNAD.A), T = N.T, S = SKNAD;
  return { SKTRI: { bengala: gueSonSK('SKTRI', 'bengala', SKTRI.bengala + .05), arrodilla: SKTRI.discrecion - .2, ogroPaso: SKTRI.siE + .45 },
    SKPAG: { explota: gueSonSK('SKPAG', 'explota', SKPAG.explota + .1), carga: SKPAG.carga + .05 },
    SKNAD: { clava: S.clava + .27, tirones: [0, 1, 2, 3, 4, 5, 6].map(k => +(S.clava + .36 + k * .42).toFixed(2)).filter(x => x < N.SALTA), suelta: N.SALTA, tropieza: N.CAE, alSuelo: N.CAE + .5,
      paradas: [S.duelo + 1.05, S.duelo + 2.15], pierde: T.pierde, espadaClavada: T.vuelaFin, zambullida: T.zamb, cascoSalta: T.salta, cascoCazado: T.caza, cascoPuesto: T.puesto,
      resbala: T.slip, clonc: T.bonk, obus: T.obus, blanco: T.obus + .1, vuelve: S.suelo },
    SKCON: { carroPara: SKCON.mira - .1, lapiz1: SKCON.cuaderno + .3, lapiz2: SKCON.apunta, seVan: SKCON.se_van + .2 },
    SKARR: { bengala: gueSonSK('SKARR', 'bengala', SKARR.bengala2 + .05), grieta: SKARR.grieta, cae: SKARR.cae } }; }
