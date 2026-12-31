/* =====================================================================
   ALTA VOZ · PLANTA 100 (23:47) y REJILLA, SOLA (0:00) · agente F4
   sceneCienAV (AVCIE): EL CLUB, A OSCURAS. Se abre el ascensor y sale Ramiro con Piloto en el farol: la única luz caliente de la planta. El clavel
     ya no está (en la mesa queda el cerco del vaso) y el agave sigue en la moqueta, donde estaba la cuarta silla; en la mesa de Dirección, de
     espaldas y con la cabeza gacha, la Copia 3, quieta como un mueble. Suena el teléfono de la barra: Ramiro corre, salta al taburete y a la
     barra y descuelga. Clavija: «Le pongo, agente. El cable de la voz entra por detrás del espejo.» Ramiro sigue el cable con el farol hasta
     el tramo del espejo de botellas que está libre de barra, ve la raya roja de la rendija, tira de la botella falsa de latón y EL ESPEJO SE ABRE
     (golpea la pared). Detrás, LA MÁQUINA (maquinaVozAV): el armario de cinta de 1962, la luz roja, las bobinas, la placa QUE NADA CAMBIE y los
     cables que suben al tejado y bajan a toda la ciudad. Todo se pone rojo. El diálogo, de tú a tú: el ojo · «Treinta y siete…» (el contador
     INCIDENCIAS 0037) · «Causa: una.» (Ramiro, rojo) · «Lagos. Ramiro Lagos.» · «Consta.» · «¿Por qué?» · «Para que nada cambie.» (la placa) ·
     «Todo cambia.» (Piloto se aviva en el farol) · «No consta.» (la máquina entera, el órgano: impone). Detrás, en la mesa de Dirección, la Copia 3
     levanta la cabeza y se vuelve: «Cuec.» (letra de tóner).
     PLANOS (ciePlanosCieAV): llega (el ascensor se abre: la cabina encendida, Ramiro dentro) · timbre (el teléfono en la punta de la barra:
     ¡RIIING!) · sube (corre, salta al taburete y a la barra, descuelga) · llamada (Clavija, en el auricular) · espejo (mira el espejo; la cámara
     sigue el cable hasta la rendija roja) · tira (la botella falsa: ¡CLIC!) · abre (el espejo se abre y golpea la pared: ¡TOC!) · revela
     (contrapicado: la máquina y Ramiro, pequeño, en rojo) · grua (de la rejilla del altavoz al ojo) · placa · ojo («Agente Lagos.») · dos (la
     máquina y Ramiro) · contador (0037) · causa · lagos · consta · porque · nadacambie (la placa) · todocambia · noconsta (el plano más ancho, que
     empuja) · copia3 (el agave delante; la Copia 3 en la mesa levanta la cabeza y se vuelve: aquí empieza LA PELEA GORDA) · cuec.
   sceneSolaAV (AVSOL): ver más abajo, en su parte.
   EL SITIO (el Club de «Las burbujas son eternas», CLB, el mismo del prólogo; la cámara mira hacia +z): la máquina va en el extremo izquierdo de la
     botellería (CIE_AV.MAQ: el centro del pie del espejo en (−549, 1400); el espejo se abre hacia la cámara con la bisagra a la izquierda, como en
     la cúpula, y queda contra la pared lateral). Para que el espejo pueda abrirse, LA BARRA DE ESTA ESCENA EMPIEZA EN x −390 (en el Club era
     −650): se recortan su frente y su tablero (la textura no se aplasta) y se quita el taburete de la izquierda. El teléfono de baquelita, en la
     punta de la barra. PUBLICA cienClubAV(t, o): este Club entero (para el plano de las bobinas de la cúpula: ver su cabecera).
   USA (con guarda y con respaldo): maquinaVozAV, torreCaeAV, rejillaApagaAV, bocinaMarquesinaAV (K3) · copia3AV, kitCuecAV, kitVozAV (K) ·
     SON_AV.AVCIE / AVSOL (C3) · drawClubCB, ramiroCV, farolCV, telefonoPQ, agaveMQ, proAscensorDN, sillaDireccionMN, ordenTonerTN, finVentanalSV,
     finLluviaCristalTN, luzVentana, bocinaMN (películas anteriores) · drawRJ, ssBus, becariosDN, vecTP, lluviaTN, sngCalleAV (F2: la calle de la Torre).
   Las ayudas de este archivo empiezan por «cie» y acaban en AV. Todo es función de t; nada de ctx.filter por cuadro.
   ===================================================================== */

/* ---------- utilidades ---------- */
function cieSonAV(esc, k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV[esc] : null; } catch (e) { Z = null; } const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const cieR2AV = v => Math.round(v * 100) / 100;
/* una cámara: en (cx, altura ch, cz) mirando a +z; el punto (x, altura h, z) cae en pantalla en (sx, sy) (unidades: alto 1000, origen al centro) con ps unidades por cm */
function cieCamAV(cx, ch, cz, x, h, z, ps, sx = 0, sy = 0) { const zoom = ps * (z - cz) / FOC; return { x: cx, y: -ch, z: cz, zoom, tx: sx - (x - cx) * ps, ty: sy - (-h + ch) * ps }; }
const cieMezAV = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx, B.tx, u), ty: lerp(A.ty, B.ty, u) });
/* la lista de planos [[desde, nombre]…] en t → { n, a, b, u (0…1 dentro del plano) } */
function ciePlanoAV(L, t, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n: L[i][1], a, b, u: clamp((t - a) / Math.max(.1, b - a)), i }; }
/* una ruta [[t, x, z, y?]…] en t → { x, z, y, dx, mueve } */
function cieRutaAV(t, K) { const n = K.length - 1; if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, dx: 0, mueve: false }; if (t >= K[n][0]) return { x: K[n][1], z: K[n][2], y: K[n][3] ?? 0, dx: 0, mueve: false };
  let i = 0; while (i < n - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = (t - a[0]) / Math.max(1e-3, b[0] - a[0]);
  return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), dx: b[1] - a[1], mueve: Math.hypot(b[1] - a[1], b[2] - a[2]) > 2 }; }
/* la voz que suena ahora (0…1) */
const cieVozAV = (t, who = 'megafonia') => typeof kitVozAV === 'function' ? kitVozAV(t, who) : 0;
/* la silueta de un cuadro de sprite en un color (para teñirlo de luz), en caché en el propio lienzo */
function cieSilAV(c, col) { const k = 'cieSil' + col; if (c[k]) return c[k]; const s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, s.width, s.height); s.foot = c.foot; return c[k] = s; }
/* ¿se ve algo de estos puntos (x, y abajo, z) en pantalla? (para no pintar lo que cae fuera del plano) */
function cieVisAV(pts) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; for (const q of pts) { if (q[2] - CAM.z < 8) continue; const p = PJ(q[0], q[1], q[2]); n++; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return n > 0 && x1 > -SW / 2 - 20 && x0 < SW / 2 + 20 && y1 > -520 && y0 < 520; }
/* un velo de pantalla (screen: luz; multiply: sombra) */
function cieVeloAV(col, a, comp = 'screen') { if (a <= .004) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = comp; ctx.globalAlpha = clamp(a); ctx.fillStyle = `rgb(${col})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un resplandor radial en px de pantalla (aditivo) */
function cieGlowAV(x, y, r, col, a) { if (a <= .004 || r < 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${Math.min(1, a)})`); g.addColorStop(.4, `rgba(${col},${Math.min(1, a) * .35})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); }

/* =========================== LA PLANTA 100: EL SITIO =========================== */
const CIE_AV = {
  MAQ: [-549, 1400],                 /* la máquina: el centro del pie del espejo, en la pared del fondo (CLB.ZB); el nicho, hacia +z */
  BARRA: [-390, 200],                /* la barra de esta escena (en el Club, de −650 a 200) */
  TABURETES: [[-300, 1150], [-100, 1150]],
  TEL: [-348, 117.2, 1292],          /* el teléfono de baquelita, en la punta de la barra (el tablero está a 117,2) */
  BAR_Y: 117.2,
  BOTELLA: 248,                      /* la botella falsa de latón (el tirador): a 248 cm de la bisagra, en el estante de abajo (a 172) */
  AGAVE: [300, 636],                 /* el agave, en la moqueta, al pie de la mesa (en el prólogo estaba encima) */
  C3: [396, 724],                    /* la Copia 3, de pie en la mesa de Dirección (la del prólogo) */
  CABINA: [-165, 852], SALE: [-172, 742], ESQ: [-338, 772], PIE: [-342, 1128], TAB: [-300, 1150], SOBRE: [-381, 1256], SUELO: [-398, 1196], ANTE: [-418, 1238],
  VENT: { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 } };
/* el frente y el tablero de la barra, recortados por la izquierda (una vez) */
const CIE_X_AV = {};
function cieBarraTexAV() { if (CIE_X_AV.barra !== undefined) return CIE_X_AV.barra; CIE_X_AV.barra = null; if (typeof CLBX === 'undefined' || !CLBX.barFront || !CLBX.barTop) return null;
  const B = CLB.BAR, f = (CIE_AV.BARRA[0] - B.x0) / (B.x1 - B.x0), cr = (T, u0) => { const c = mk(Math.max(1, Math.round(T.c.width * (1 - u0))), T.c.height); c.getContext('2d').drawImage(T.c, -Math.round(T.c.width * u0), 0); return { c, g: c.getContext('2d'), w: T.w * (1 - u0), h: T.h, d: T.d }; };
  const f2 = (CIE_AV.BARRA[0] - 3 - (B.x0 - 3)) / (B.x1 - B.x0 + 6);
  return CIE_X_AV.barra = { front: cr(CLBX.barFront, f), top: cr(CLBX.barTop, f2) }; }

/* ---------- los instantes de la planta 100 ---------- */
let CIE_T_AV = null;
function cieTiemposAV() { if (CIE_T_AV) return CIE_T_AV; const C = AVCIE, G = (k, d) => cieSonAV('AVCIE', k, d), r2 = cieR2AV, par = (v, d) => Array.isArray(v) && v.length > 1 ? [+v[0], +v[1]] : d;
  const T = { llega: +G('llega', r2(C.A + .15)), puertas: par(G('puertas', null), [r2(C.A + .4), r2(C.A + 1.2)]), timbres: [].concat(G('telefono', [r2(C.club + 1.6), r2(C.club + 3.0)])).map(Number),
    descuelga: +G('descuelga', r2(C.lepongo - .35)), espejo: par(G('espejo', null), [C.empuja, C.maquina]), maquina: +G('maquina', r2(C.maquina + .2)),
    noconsta: +G('noconsta', C.noconsta), spy: +G('spy', r2(C.todocambia + .1)), copia3: +G('copia3', C.copia3), cuec3: +G('cuec3', r2(C.cuec3 + .05)),
    organo: [].concat(G('organo', [])).map(Number), clics: [].concat(G('clics', [])).map(Number) };
  /* Ramiro: sale de la cabina; oye el teléfono; corre a la barra; salta al taburete y a la barra; descuelga; cuelga; tira de la botella; baja */
  const e0 = T.espejo[0];
  Object.assign(T, { sale: T.puertas[1] + .15, oye: T.timbres[0], corre: T.timbres[0] + .32, pie: T.timbres[0] + .32 + 1.62, tab: [0, 0], bar: [0, 0], cuelga: C.lepongoE + .05,
    tira: e0 - .22, baja: [T.espejo[1] - .42, T.espejo[1] - .12], anda: [T.maquina + 1.2, T.maquina + 2.1], cierra: [T.timbres[0] + 1.1, T.timbres[0] + 1.8] });
  T.tab = [T.pie, T.pie + .26]; T.bar = [T.pie + .46, T.pie + .72];
  return CIE_T_AV = T; }

/* ---------- RAMIRO, en t: { x, y, z, pose, flip, eye, anda, fase, tel (el auricular en la oreja), farolLado } ---------- */
function cieRamEstAV(t, T) { const X = CIE_AV, C = AVCIE, R = { x: X.CABINA[0], y: 0, z: X.CABINA[1], pose: null, flip: false, eye: 'o', anda: false, fase: 0, tel: 0, lado: 'delante' };
  const salto = (a, b, A, B, alto) => { const u = seg(t, a, b); return { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), y: lerp(A[2], B[2], u) + Math.sin(u * PI) * alto }; };
  if (t < T.sale) return R;
  if (t < T.oye) { const u = seg(t, T.sale, T.oye); Object.assign(R, { x: lerp(X.CABINA[0], X.SALE[0], u), z: lerp(X.CABINA[1], X.SALE[1], u), anda: true, fase: (t - T.sale) / .2 }); return R; }
  if (t < T.corre) { Object.assign(R, { x: X.SALE[0], z: X.SALE[1], eye: 'w', flip: t > T.oye + .12 }); return R; }
  if (t < T.pie) { const K = [[T.corre, X.SALE[0], X.SALE[1]], [T.corre + .5, X.ESQ[0], X.ESQ[1]], [T.pie, X.PIE[0], X.PIE[1]]], p = cieRutaAV(t, K);
    Object.assign(R, { x: p.x, z: p.z, anda: true, fase: (t - T.corre) / .1, flip: true, eye: 'f' }); return R; }
  if (t < T.tab[1]) { const p = salto(T.pie, T.tab[1], [X.PIE[0], X.PIE[1], 0], [X.TAB[0], X.TAB[1], 76], 26); Object.assign(R, p, { pose: 'salto', flip: false, lado: 'detras' }); return R; }
  if (t < T.bar[0]) { Object.assign(R, { x: X.TAB[0], z: X.TAB[1], y: 76, flip: true }); return R; }
  if (t < T.bar[1]) { const p = salto(T.bar[0], T.bar[1], [X.TAB[0], X.TAB[1], 76], [X.SOBRE[0], X.SOBRE[1], X.BAR_Y], 30); Object.assign(R, p, { pose: 'salto', flip: true, lado: 'detras' }); return R; }
  Object.assign(R, { x: X.SOBRE[0], z: X.SOBRE[1], y: X.BAR_Y });
  if (t < T.descuelga - .2) { R.flip = false; return R; }
  if (t < T.descuelga) { Object.assign(R, { pose: 'reach', flip: false, lado: 'detras' }); return R; }
  if (t < T.cuelga) { const mira = t > C.lepongo + 2.6; Object.assign(R, { pose: 'stand', lado: 'detras', tel: 1, flip: mira, eye: mira ? 'f' : 'o' }); return R; }
  if (t < T.cuelga + .18) { Object.assign(R, { pose: 'reach', flip: false, lado: 'detras' }); return R; }
  if (t < T.espejo[0]) { Object.assign(R, { pose: t > T.tira ? 'reach' : 'stand', flip: true, lado: 'detras', eye: 'f' }); return R; }
  if (t < T.baja[0]) { const u = seg(t, T.espejo[0], T.espejo[0] + .35); Object.assign(R, { x: X.SOBRE[0] + 10 * sm(u), flip: true, eye: t < T.espejo[0] + 1.1 ? 'w' : 'o' }); return R; }
  if (t < T.baja[1]) { const p = salto(T.baja[0], T.baja[1], [X.SOBRE[0] + 10, X.SOBRE[1], X.BAR_Y], [X.SUELO[0], X.SUELO[1], 0], 18); Object.assign(R, p, { pose: 'salto', flip: true, lado: 'detras' }); return R; }
  Object.assign(R, { x: X.SUELO[0], z: X.SUELO[1], y: 0, flip: true });
  if (t < T.anda[0]) return R;
  if (t < T.anda[1]) { const u = seg(t, T.anda[0], T.anda[1]); Object.assign(R, { x: lerp(X.SUELO[0], X.ANTE[0], u), z: lerp(X.SUELO[1], X.ANTE[1], u), anda: true, fase: (t - T.anda[0]) / .3 }); return R; }
  Object.assign(R, { x: X.ANTE[0], z: X.ANTE[1] });
  if (t >= C.todocambia - .15 && t < C.noconstaE) R.eye = 'f';
  return R; }

/* ---------- RAMIRO DIBUJADO: ramiroCV con el farol (Piloto dentro) y, encima, su silueta teñida por la luz roja de la máquina ---------- */
function cieRamAV(put_, t, R, o = {}) { if (!R || R.z - CAM.z < 15) return; const rojo = clamp(o.rojo ?? 0), lz = o.luz ?? .8;
  const op = { y: R.y, flip: R.flip, eye: R.eye, farol: true, farolLado: R.lado, anda: R.anda, fase: R.fase, piloto: { ojos: true, luz: lz, llama: o.llama ?? 1, calor: o.calor ?? 0, happy: false } };
  if (R.pose) op.pose = R.pose;
  if (typeof ramiroCV === 'function') ramiroCV(put_, t, R.x, R.z, op); else put_(R.z - .3, () => pxDraw('ramiro', { spy: true }, R.x, R.y, R.z, { flip: R.flip }));
  /* el auricular en la oreja (y el cordón hasta la base) */
  if (R.tel) put_(R.z - .5, () => cieAuricularAV(t, R));
  /* la luz roja: su silueta, encima, en rojo (más por el lado de la máquina) */
  if (rojo > .02 && typeof elencoCanvas === 'function' && ELENCO.ramiroKF) put_(R.z - .45, () => { const paso = R.anda ? ((Math.floor(R.fase) % 2) + 2) % 2 === 1 : false;
    let p = R.pose == null || R.pose === 'stand' ? (R.lado !== 'detras' ? 'farol' + (paso ? '1' : '') : (paso ? 'walk1' : 'stand')) : R.pose;
    const f = { p, coat: 1, hat: 1, eye: R.eye }; if (typeof hablaTP === 'function' && hablaTP('ramiro', t)) f.beak = 1;
    const c = elencoCanvas('ramiroKF', f), cell = pxCell('ramiroKF', R.z), [fx, fy] = pxFoot(R.x, R.y, R.z), cx = (c.foot ?? c.width / 2) + .5, S = cieSilAV(c, 'rgb(255,46,30)');
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .26 * rojo; ctx.translate(Math.round(fx), Math.round(fy)); ctx.scale(R.flip ? -1 : 1, 1); ctx.drawImage(S, -cx * cell, -c.height * cell, c.width * cell, c.height * cell);
    /* el filo: la silueta corrida un píxel hacia la máquina, más viva */ ctx.globalAlpha = .3 * rojo; ctx.globalCompositeOperation = 'lighter'; ctx.save(); ctx.beginPath(); ctx.rect(-cx * cell - cell, -c.height * cell, c.width * cell + 2 * cell, c.height * cell); ctx.clip(); ctx.drawImage(cieSilAV(c, 'rgb(255,90,60)'), -cx * cell + cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore();
    ctx.restore(); T0(); }); }
/* el auricular de baquelita junto a la cabeza (mira hacia R.flip) y el cordón rizado hasta el teléfono de la barra */
function cieAuricularAV(t, R) { const dir = R.flip ? -1 : 1, s = PS(R.z), h = toPx(PJ(R.x - dir * 1, -(R.y + 40), R.z)), base = toPx(PJ(CIE_AV.TEL[0], -(CIE_AV.TEL[1] + 12), CIE_AV.TEL[2])), u = s * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el cordón */ ctx.strokeStyle = 'rgb(16,16,20)'; ctx.lineWidth = Math.max(1, 1.1 * u); ctx.beginPath(); const N = 28, a = [h[0] + dir * 3 * u, h[1] + 9 * u]; for (let i = 0; i <= N; i++) { const k = i / N, x = lerp(a[0], base[0], k), y = lerp(a[1], base[1], k) + Math.sin(k * PI) * 14 * u, r = 1.6 * u; i ? ctx.lineTo(x + Math.cos(i * 2.2) * r, y + Math.sin(i * 2.2) * r) : ctx.moveTo(x, y); } ctx.stroke();
  /* el auricular: la barra y las dos copas */ ctx.translate(h[0] + dir * 2 * u, h[1]); ctx.rotate(dir * .25); ctx.fillStyle = 'rgb(14,13,16)'; ctx.beginPath(); ctx.roundRect(-2.2 * u, -9 * u, 4.4 * u, 18 * u, 2 * u); ctx.fill();
  for (const yy of [-9, 9]) { ctx.beginPath(); ctx.ellipse(-dir * 1.5 * u, yy * u, 3.8 * u, 2.6 * u, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(200,200,220,.35)'; ctx.fillRect(dir * 1 * u, -7 * u, .8 * u, 13 * u); ctx.restore(); T0(); }

/* ---------- LA COPIA 3 en la mesa de Dirección: de espaldas y gacha hasta que levanta la vista y se vuelve ---------- */
function cieC3AV(put_, t, T, rojo, o = {}) { const X = CIE_AV, M = CLB.MESA, lev = t >= T.copia3 + .3, vu = t >= T.copia3 + .95;
  const op = { y: -M.top, p: lev ? 'stand' : 'bow', flip: vu, hipo: lev, luz: [255, 60, 40, clamp(rojo * .55)], contra: clamp(rojo * (o.contra ?? .22)), k: 1 };
  if (typeof copia3AV === 'function') copia3AV(put_, t, X.C3[0], X.C3[1], op); else if (typeof copiaAtaqueDN === 'function') copiaAtaqueDN(put_, t, X.C3[0], -M.top, X.C3[1], { p: op.p, flip: vu });
  return [X.C3[0], -M.top + (lev ? 46 : 40), X.C3[1]]; }

/* =========================== EL CLUB, A OSCURAS (PÚBLICA) =========================== */
/* cienClubAV(t, o): la planta 100 de esta escena (el Club con la barra acortada, el teléfono, el agave en la moqueta, la mesa de Dirección con la
   orden, el ascensor, la bocina, el ventanal y LA MÁQUINA en su nicho). o.maq: opciones de maquinaVozAV (espejo, arde, muere, muereDur…) o false ·
   o.asc (0…1: las puertas del ascensor) · o.tel ({ ring, descolgado }) · o.botella (0…1: la botella falsa, volcada) · o.raya (0…1: la rendija roja,
   antes de abrirse) · o.cable (0…1: el cable de la voz, iluminado) · o.rojo (0…1: la luz roja en la sala) · o.items(put_, t) · o.fx(t) · o.ventana (false).
   Devuelve lo que devuelve maquinaVozAV (ojo, placa, bobinas…) o null. Para el plano de las bobinas de la cúpula: la máquina está en
   CIE_AV.MAQ = (−549, 1400) (el de la cúpula la ponía en (0, 1300): x −549, z +100) y se abre con la bisagra a la izquierda */
function cienClubAV(t, o = {}) { const X = CIE_AV, M = CLB.MESA, top = -M.top, V = typeof FIN_SV !== 'undefined' && FIN_SV.V ? FIN_SV.V : X.VENT, rojo = clamp(o.rojo ?? 0);
  const veVent = o.ventana !== false && cieVisAV([[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]]), veMesa = cieVisAV([[M.x - M.r, -M.top, M.z - M.r], [M.x + M.r, -M.top, M.z - M.r], [M.x + M.r, -M.top, M.z + M.r], [M.x - M.r, -M.top, M.z + M.r]]);
  if (typeof drawClubCB !== 'function' || typeof CLB === 'undefined') { fill('#120c10'); let R = null; if (typeof maquinaVozAV === 'function') R = maquinaVozAV(t, X.MAQ[0], 0, X.MAQ[1], o.maq || {}); return R; }
  const B0 = CLB.BAR, TB0 = CLB.TABURETES, S0 = CLB.SILLAS, F0 = CLBX.barFront, P0 = CLBX.barTop, BX = cieBarraTexAV(); let R = null;
  CLB.BAR = { ...B0, x0: X.BARRA[0], x1: X.BARRA[1] }; CLB.TABURETES = X.TABURETES; CLB.SILLAS = S0.filter((_, i) => i === 1 || i === 2); if (BX) { CLBX.barFront = BX.front; CLBX.barTop = BX.top; }
  try { drawClubCB(t, { lamp: 0, barra: o.barra ?? 0, silla: 0, items: put_ => {
      /* el ventanal: Rejilla encendida, la lluvia en el cristal */
      if (veVent) put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); if (typeof finLluviaCristalTN === 'function') finLluviaCristalTN(t, V); });
      if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
      /* LA MÁQUINA en su nicho, con el espejo de botellas */
      if (o.maq !== false) put_(X.MAQ[1] - .5, () => { const mo = { bisagra: -1, ...(o.maq || {}) };
        /* el nicho se ve SOLO por el hueco de la pared (y por donde pasa la puerta al abrirse): si no, sus paredes y sus cables asoman a través de la botellería */
        ctx.save(); const hc = cieHuecoAV(mo); if (hc) ctx.clip(hc);
        if (typeof maquinaVozAV === 'function') R = maquinaVozAV(t, X.MAQ[0], 0, X.MAQ[1], mo); else cieMaqRespaldoAV(t, mo);
        ctx.restore(); T0(); cieEspejoCosasAV(t, o); });
      /* la silla de Dirección, la orden en la mesa y el cerco del vaso del clavel */
      if (typeof sillaDireccionMN === 'function') put_(880, () => sillaDireccionMN(t, 655, 876, { giro: -.5, dir: 1 }));
      if (veMesa) put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(360, top, 716, 1.6, { rot: .08, brillo: false }); cieCercoAV(442, top, 708); });
      /* el agave, en la moqueta */ put_(X.AGAVE[1], () => { if (typeof agaveMQ === 'function') agaveMQ(X.AGAVE[0], 0, X.AGAVE[1], { t }); });
      /* el teléfono de la barra (delante de la barra en la lista: si no, su tablero lo tapa) */
      put_(CLB.BAR.z0 - 4, () => { if (typeof telefonoPQ === 'function') telefonoPQ(t, X.TEL[0], X.TEL[1], X.TEL[2], 1, { ring: !!(o.tel && o.tel.ring), descolgado: !!(o.tel && o.tel.descolgado) }); });
      /* el ascensor y la bocina de la planta, en la cara del núcleo */
      if (typeof proAscensorDN === 'function') proAscensorDN(put_, t, clamp(o.asc ?? 0));
      if (typeof bocinaMN === 'function') put_(798, () => bocinaMN(t, -262, 248, 799, { suena: 0, off: rojo > .5 }));
      if (o.items) o.items(put_, t);
    }, fx: () => {
      /* la luz de la ciudad por el ventanal, fría */
      if (veVent && typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .08 * (1 - .6 * rojo), dust: 20 });
      if (o.fx) o.fx(t); } });
  } finally { CLB.BAR = B0; CLB.TABURETES = TB0; CLB.SILLAS = S0; CLBX.barFront = F0; CLBX.barTop = P0; }
  return R; }
/* el recorte del nicho: el hueco de la pared más el cuadrilátero de la puerta (bisagra a la izquierda), un poco holgados */
function cieHuecoAV(mo) { const X = CIE_AV, x0 = X.MAQ[0] - 131, x1 = X.MAQ[0] + 131, z = X.MAQ[1], th = sm(clamp(mo.espejo ?? 0)) * 1.72, w = 262, sd = mo.bisagra ?? -1, hx = X.MAQ[0] + sd * w / 2;
  const P = new Path2D(), add = pts => { const q = clipNear(pts); if (q.length < 3) return; const r = pj3(q); P.moveTo(r[0][0], r[0][1]); for (let i = 1; i < r.length; i++) P.lineTo(r[i][0], r[i][1]); P.closePath(); };
  add([[x0, -296, z + .2], [x1, -296, z + .2], [x1, 2, z + .2], [x0, 2, z + .2]]);
  if (th > .005) { const ex = hx - sd * w * Math.cos(th), ez = z - w * Math.sin(th), m = 12, ux = (ex - hx) / w, uz = (ez - z) / w;
    add([[hx - ux * 4, -300, z - uz * 4 + 3], [ex + ux * m, -300, ez + uz * m - 3], [ex + ux * m, 4, ez + uz * m - 3], [hx - ux * 4, 4, z - uz * 4 + 3]]); }
  return P; }
/* el cerco seco del vaso del clavel, en la mesa */
function cieCercoAV(x, y, z) { if (z - CAM.z < 20) return; const P = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [x + Math.cos(a) * 3.6, -y - .3, z + Math.sin(a) * 3.6]; })); if (!P) return; ctx.strokeStyle = 'rgba(150,170,150,.45)'; ctx.lineWidth = Math.max(.6 / U, .5 * PS(z)); ctx.stroke(P); }
/* lo del espejo que no pinta la máquina: el cable de la voz que entra por detrás, la rendija roja y la botella falsa de latón (el tirador) */
function cieEspejoCosasAV(t, o) { const X = CIE_AV, hx = X.MAQ[0] - 131, z = X.MAQ[1] - .8, esp = clamp((o.maq && o.maq.espejo) ?? 0), th = sm(esp) * 1.72, cl = clamp(o.cable ?? 0);
  /* el cable de la voz: baja del techo por la esquina y se mete detrás del marco del espejo */
  { const pts = [[X.MAQ[0] + 400, 322, z - 6], [X.MAQ[0] + 160, 320, z - 3], [X.MAQ[0] + 128, 312, z - 1.5], [X.MAQ[0] + 126, 296, z - 1]]; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [w, col] of [[5.2, 'rgb(8,8,10)'], [1.4, `rgba(${150 + 105 * cl},${120 + 40 * cl},${100},${.25 + .45 * cl})`]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, w * PS(z)); ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(q[0] - (w < 2 ? 1.2 : 0), -q[1] - (w < 2 ? 1.2 : 0), q[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
    const q = PJ(X.MAQ[0] + 126, -296, z), s = PS(z); ctx.fillStyle = 'rgb(150,140,120)'; ctx.fillRect(q[0] - 4 * s, q[1] - 1.2 * s, 8 * s, 2.4 * s); }
  /* la rendija roja por el canto libre del espejo (antes de abrirse; luego la pinta la máquina) */
  const ra = clamp(o.raya ?? 0) * (esp > 0 ? 0 : 1); if (ra > .01) { const xe = X.MAQ[0] + 131, a = PJ(xe, -288, z), b = PJ(xe, -4, z), s = PS(z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(255,40,30,${.15 * ra})`); g.addColorStop(.6, `rgba(255,60,40,${.7 * ra})`); g.addColorStop(1, `rgba(255,40,30,${.3 * ra})`); ctx.fillStyle = g; ctx.fillRect(a[0] - 1.2 * s, a[1], 2.4 * s, b[1] - a[1]); ctx.restore(); LGT(a[0], (a[1] + b[1]) / 2, 120 * s, '255,40,30', .22 * ra); for (let i = 0; i < 7; i++) LGF(a[0], lerp(a[1], b[1], (i + .5) / 7) + Math.sin(t * 3 + i) * 3 * s, 16 * s, '255,70,50', .38 * ra); }
  /* la botella falsa de latón: en el estante de abajo, a 248 cm de la bisagra; se vuelca (o.botella) y se va con la puerta */
  if (th < 1.2) { const d = X.BOTELLA, bx = hx + d * Math.cos(th), bz = z - d * Math.sin(th) - .4, p = PJ(bx, -172, bz), s = PS(bz), sx = Math.max(.15, Math.cos(th)), vu = clamp(o.botella ?? 0) * .5;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-vu); ctx.scale(sx, 1); const g = ctx.createLinearGradient(-6 * s, 0, 6 * s, 0); g.addColorStop(0, 'rgb(120,88,36)'); g.addColorStop(.35, 'rgb(250,214,120)'); g.addColorStop(.6, 'rgb(196,150,70)'); g.addColorStop(1, 'rgb(96,70,30)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-6 * s, 0); ctx.lineTo(-6 * s, -22 * s); ctx.quadraticCurveTo(-6 * s, -28 * s, -2 * s, -30 * s); ctx.lineTo(-2 * s, -40 * s); ctx.lineTo(2 * s, -40 * s); ctx.lineTo(2 * s, -30 * s); ctx.quadraticCurveTo(6 * s, -28 * s, 6 * s, -22 * s); ctx.lineTo(6 * s, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,250,220,.55)'; ctx.fillRect(-3.6 * s, -24 * s, 1.4 * s, 20 * s); ctx.restore(); const gb = clamp(o.brillo ?? 0); if (gb > .02) { const q = PJ(bx - 3 * sx, -194, bz); LGF(q[0], q[1], 14 * s, '255,236,170', .7 * gb); } }
}
/* si K3 no está: un armario oscuro con su ojo rojo */
function cieMaqRespaldoAV(t, o) { const X = CIE_AV, a = PJ(X.MAQ[0] - 105, -250, X.MAQ[1] + 30), b = PJ(X.MAQ[0] + 105, 0, X.MAQ[1] + 30), s = PS(X.MAQ[1] + 30); ctx.fillStyle = 'rgb(40,48,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const e = PJ(X.MAQ[0], -231, X.MAQ[1] + 29); ctx.fillStyle = 'rgb(255,50,40)'; ctx.beginPath(); ctx.arc(e[0], e[1], 9 * s, 0, TAU); ctx.fill(); LGT(e[0], e[1], 200 * s, '255,40,30', .4); if (typeof POS !== 'undefined') POS.megafonia = toPx(e)[1]; }

LOAD_AV.push(['Apagando el Club de la planta 100…', () => { cieBarraTexAV(); }],
  /* la calle de la Torre de F2 se pinta la primera vez que sale (unos 4 s): si se salta directamente a Rejilla, sola, mejor tenerla ya */
  ['Mojando la calle de la Torre…', () => { if (typeof sngCallePintaAV === 'function') sngCallePintaAV(); }]);
/* =========================== LA ESCENA: PLANTA 100 =========================== */
/* los planos */
let CIE_PL_AV = null;
function ciePlanosCieAV(T) { if (CIE_PL_AV) return CIE_PL_AV; const C = AVCIE;
  return CIE_PL_AV = [[C.A - .2, 'llega'], [T.oye - .05, 'timbre'], [T.timbres[1] - .05, 'sube'], [C.lepongo, 'llamada'], [C.lepongo + 2.4, 'espejo'], [T.cuelga - .05, 'tira'], [T.espejo[0] + .35, 'abre'],
    [T.maquina + .45, 'revela'], [T.maquina + 2.85, 'grua'], [T.maquina + 5.0, 'placa'], [C.agente - .15, 'ojo'], [C.procedimientos - .2, 'dos'], [C.procedimientos + 2.9, 'contador'], [C.causa - .2, 'causa'],
    [C.lagos - .1, 'lagos'], [C.consta - .08, 'consta'], [C.porque - .1, 'porque'], [C.nadacambie - .1, 'nadacambie'], [C.todocambia - .1, 'todocambia'], [C.noconsta - .08, 'noconsta'],
    [T.copia3 - .1, 'copia3'], [T.cuec3 - .25, 'cuec']]; }
/* la cámara de cada plano */
function cieCamCieAV(P, t, T, R) { const C = cieCamAV, X = CIE_AV, e = sm(P.u), M = (A, B) => cieMezAV(A, B, e), mx = X.MAQ[0], mz = X.MAQ[1] + 30;
  switch (P.n) {
    case 'llega': return M(C(10, 92, 230, -150, 92, 800, 1.42, -120, 30), C(0, 90, 260, -150, 90, 800, 1.56, -120, 30));
    case 'timbre': return M(C(-290, 128, 1080, X.TEL[0], 128, X.TEL[2], 9.0, 30, 50), C(-292, 128, 1090, X.TEL[0], 128, X.TEL[2], 9.8, 30, 50));
    case 'sube': return M(C(-480, 80, 700, -330, 95, 1200, 2.5, 60, 70), C(-490, 84, 720, -340, 100, 1220, 2.7, 60, 60));
    case 'llamada': return M(C(-300, 150, 1000, X.SOBRE[0], 152, X.SOBRE[1], 6.6, 120, 0), C(-302, 150, 1010, X.SOBRE[0], 152, X.SOBRE[1], 7.2, 120, 0));
    case 'espejo': return M(C(-330, 168, 1040, X.SOBRE[0] - 10, 158, X.SOBRE[1] + 60, 4.8, 240, 0), C(-362, 176, 1060, X.MAQ[0] + 119, 182, X.MAQ[1], 4.0, -150, 10));
    case 'tira': return M(C(-372, 172, 1100, X.MAQ[0] + 118, 175, X.MAQ[1], 5.0, -200, 0), C(-374, 172, 1110, X.MAQ[0] + 118, 175, X.MAQ[1], 5.4, -200, 0));
    case 'abre': return M(C(-330, 120, 600, mx, 150, X.MAQ[1], 1.55, -60, -10), C(-340, 118, 640, mx, 150, X.MAQ[1], 1.62, -60, -10));
    case 'revela': return M(C(-410, 26, 760, mx, 125, mz, 1.75, -40, -70), C(-420, 24, 820, mx, 125, mz, 2.0, -40, -70));
    case 'grua': { const h = lerp(40, 222, eio(P.u)); return C(mx + 40, h, 1150, mx, h + 8, mz, 3.9, 0, 0); }
    case 'placa': return M(C(mx, 86, 1330, mx, 86, mz, 11, 0, 0), C(mx, 86, 1340, mx, 86, mz, 12.5, 0, 0));
    case 'ojo': return M(C(mx + 20, 210, 1220, mx, 205, mz, 5.4, 0, -60), C(mx + 18, 210, 1236, mx, 208, mz, 6.0, 0, -60));
    case 'dos': return M(C(-650, 40, 900, mx, 125, mz, 2.7, -250, -30), C(-650, 40, 916, mx, 125, mz, 2.8, -250, -30));
    case 'contador': return M(C(mx + 61, 93, 1366, mx + 61, 93, mz, 15, 0, 20), C(mx + 61, 93, 1372, mx + 61, 93, mz, 16.5, 0, 20));
    case 'causa': return M(C(R.x + 70, 38, R.z - 200, R.x, 36, R.z, 7.2, 160, 40), C(R.x + 66, 38, R.z - 196, R.x, 36, R.z, 8.0, 160, 40));
    case 'lagos': return M(C(R.x - 100, 14, R.z - 200, R.x, 30, R.z, 5.0, 420, 170), C(R.x - 96, 14, R.z - 194, R.x, 30, R.z, 5.3, 420, 170));
    case 'consta': return M(C(mx, 231, 1330, mx, 231, mz, 11, 0, 0), C(mx, 231, 1334, mx, 231, mz, 12, 0, 0));
    case 'porque': return M(C(R.x + 60, 40, R.z - 170, R.x, 38, R.z, 9.4, 150, 30), C(R.x + 58, 40, R.z - 168, R.x, 38, R.z, 10, 150, 30));
    case 'nadacambie': return M(C(mx, 82, 1320, mx, 82, mz, 12, 0, 0), C(mx, 82, 1350, mx, 82, mz, 19, 0, 0));
    case 'todocambia': return M(C(R.x + 40, 12, R.z - 180, R.x, 42, R.z, 6.6, 120, 60), C(R.x + 40, 12, R.z - 176, R.x, 42, R.z, 7.0, 120, 60));
    case 'noconsta': return cieMezAV(C(-280, 10, 560, mx, 135, mz, 1.45, -60, -50), C(-300, 12, 700, mx, 140, mz, 2.05, -60, -60), eio(P.u));
    case 'copia3': return M(C(300, 56, 540, X.C3[0], 105, X.C3[1], 5.0, 80, -170), C(304, 56, 548, X.C3[0], 105, X.C3[1], 5.4, 80, -170));
    case 'cuec': return M(C(300, 112, 600, X.C3[0], 112, X.C3[1], 10, 40, 90), C(304, 112, 606, X.C3[0], 112, X.C3[1], 10.8, 40, 90));
  }
  return C(0, 120, 300, -200, 120, 1200, 1.4); }

function sceneCienAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const C = AVCIE, T = cieTiemposAV(), P = ciePlanoAV(ciePlanosCieAV(T), t, C.END), X = CIE_AV, R = cieRamEstAV(t, T);
  /* la luz: el espejo se abre y la sala se pone roja; con la voz, late; «No consta.», un fogonazo */
  const ue = seg(t, T.espejo[0], T.espejo[1]), esp = .82 * ue, voz = cieVozAV(t), nc = t >= T.noconsta ? Math.exp(-(t - T.noconsta) * 1.6) : 0;
  const rojo = clamp(sm(seg(t, T.espejo[0] + .1, T.maquina + .8)) * (.82 + .18 * voz) + .5 * nc, 0, 1.4);
  const ring = T.timbres.some(a => (t >= a && t < a + .4) || (t >= a + .6 && t < a + 1.0)) && t < T.descuelga, ab = sm(seg(t, T.puertas[0], T.puertas[1])) * (1 - sm(seg(t, T.cierra[0], T.cierra[1])));
  SHX = 0; SHY = 0; if (nc > .3 && P.n === 'noconsta') { SHX = Math.sin(t * 61) * 5 * nc * H / 720; SHY = Math.cos(t * 47) * 4 * nc * H / 720; }
  camSet(cieCamCieAV(P, t, T, R)); fill('#05040a');
  const maq = { espejo: esp, bisagra: -1 }; let st = null;
  const Rm = cienClubAV(t, { maq, asc: ab, rojo, tel: { ring, descolgado: t >= T.descuelga && t < T.cuelga + .1 }, botella: seg(t, T.tira + .1, T.espejo[0] + .05), brillo: Math.max(seg(t, C.lepongo + 3.3, C.lepongo + 3.8) * (1 - seg(t, T.espejo[0], T.espejo[0] + .5)), 0), raya: seg(t, C.lepongo + 2.6, C.lepongo + 3.4), cable: seg(t, C.lepongo + 2.4, C.lepongo + 3.2),
    items: put_ => { cieRamAV(put_, t, R, { rojo: rojo * (R.x < -300 ? 1 : .4), luz: .5, llama: t >= C.todocambia && t < C.noconsta + .4 ? 1 : .9, calor: t >= C.todocambia && t < C.noconsta ? .8 : 0 }); st = cieC3AV(put_, t, T, rojo * .55 + (t > T.copia3 - .2 ? .25 : 0)); },
    fx: tt => cieLuzCieAV(t, T, R, rojo, voz, nc, ab, P) });
  lightsComp(1);
  /* las onomatopeyas: el timbre en la oscuridad, el clic de la botella falsa y el golpe del espejo contra la pared */
  if (typeof onoDN === 'function') { const Tl = X.TEL; for (const a of T.timbres) for (const d of [0, .6]) if (t < T.descuelga) onoDN('¡RIIING!', t, a + d, Tl[0] + 6, Tl[1] + 34, Tl[2] - 40, { col: '#f2ead8', k: .7, dur: .42, tiembla: true });
    onoDN('¡CLIC!', t, T.espejo[0], X.MAQ[0] + 117, 205, X.MAQ[1] - 10, { col: '#ffe6a0', k: .6, dur: .5 }); if (P.n === 'abre') onoDN('¡TOC!', t, T.espejo[1], X.MAQ[0] - 150, 160, X.MAQ[1] - 140, { col: '#e8d8c8', k: .8, dur: .6 }); }
  if (P.n === 'abre' && t > T.espejo[1] && t < T.espejo[1] + .3) { const k = 1 - (t - T.espejo[1]) / .3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .12 * k; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, { tone: [232, 226, 236], vig: .72 });
  /* los bocadillos: Clavija, en el auricular; la voz, en el ojo (si se ve) o arriba */
  const hp = (x, y, z) => z - CAM.z > 15 ? toPx(PJ(x, -y, z))[1] : null;
  if (R.tel) POS.clavija = hp(R.x, R.y + 40, R.z) ?? H * .7; else POS.clavija = H * .7;
  const ojo = Rm && Rm.ojo ? hp(Rm.ojo[0], Rm.ojo[1], Rm.ojo[2]) : null; POS.megafonia = ojo != null && ojo > 0 && ojo < H ? ojo : H;
  if (['causa', 'porque', 'todocambia', 'lagos'].includes(P.n)) POS.megafonia = H;
  /* el «Cuec» de la Copia 3, en tóner */
  if (st && t >= T.cuec3 - .02 && typeof kitCuecAV === 'function') kitCuecAV(t, T.cuec3, st[0], st[1] + 10, st[2], { seco: true, dur: 2.4, lado: -1, k: P.n === 'cuec' ? 1.1 : .9 });
  /* entra desde el ascensor (fundido corto) y sale a la cúpula */
  fadeTo('#000', 1 - seg(t, C.A, C.A + .35)); fadeTo('#000', seg(t, C.END - .35, C.END - .02));
  SHX = 0; SHY = 0; }
/* las luces de la planta 100 (después del tinte del Club: no las apaga) */
function cieLuzCieAV(t, T, R, rojo, voz, nc, ab, P) { const X = CIE_AV, s0 = z => PS(z);
  /* el agave, en la luz fría del ventanal */ { const g = PJ(X.AGAVE[0], -24, X.AGAVE[1]), sg = s0(X.AGAVE[1]); if (X.AGAVE[1] - CAM.z > 20) LGT(g[0], g[1], 70 * sg, '160,190,230', .16); }
  /* la cabina encendida */ if (ab > .02) { const c = PJ(-165, -100, 800), s = s0(800); LGT(c[0], c[1] + 60 * s, 260 * s, '236,238,226', .5 * ab); }
  /* el farol de Piloto: su luz caliente alrededor de Ramiro (en la mano, delante o a la espalda) */
  if (R.z - CAM.z > 20) { const dir = R.flip ? -1 : 1, fx = R.x + (R.lado === 'detras' ? -dir * 22 : dir * 16), c = PJ(fx, -(R.y + 22), R.z), s = s0(R.z), fl = .9 + .1 * Math.sin(t * 13) + .05 * Math.sin(t * 31), k = t >= AVCIE.todocambia && t < AVCIE.noconsta + .4 ? 1.35 : 1;
    LGT(c[0], c[1], 120 * s * k, '255,190,110', .2 * fl * k); LGT(c[0], c[1], 40 * s, '150,190,255', .12 * fl); }
  /* EL ROJO: desde el nicho, por el suelo y la pared; el ojo, más vivo que el tinte del Club */
  if (rojo > .01) { const mx = X.MAQ[0], mz = X.MAQ[1] + 30, n = PJ(mx, -150, mz), s = s0(mz), o = PJ(mx, -231, mz - 1), f = PJ(mx + 40, 0, X.MAQ[1] - 120), kz = clamp(2.4 / s, .2, 1);
    LGT(n[0], n[1], 300 * s, '255,40,26', .16 * rojo * kz); LGT(f[0], f[1], 260 * s0(X.MAQ[1] - 120), '255,30,20', .13 * rojo * kz);
    cieGlowAV(toPx(o)[0], toPx(o)[1], 34 * s * U * (1 + .4 * voz + .7 * nc), '255,70,50', (.22 + .3 * voz + .45 * nc) * clamp(rojo));
    /* el haz rojo hacia Ramiro: le da en la cara */ if (R.z - CAM.z > 20) { const c = PJ(R.x + 6, -(R.y + 36), R.z), sr = s0(R.z); LGT(c[0], c[1], 46 * sr, '255,50,36', .12 * rojo * (R.x < -300 ? 1 : .3)); }
    /* el rebote rojo por la sala, hasta la mesa de Dirección */ { const q = PJ(120, -150, 1330), sq = s0(1330); LGT(q[0], q[1], 700 * sq, '255,40,30', .09 * rojo * kz); }
    /* «No consta»: la sala entera se tiñe un instante */ cieVeloAV('120,10,8', .12 * nc, 'screen'); } }

/* =====================================================================
   sceneSolaAV (AVSOL) · REJILLA, SOLA (0:00). Rejilla de lejos, bajo la lluvia, con la Torre encendida: se apaga PLANTA A PLANTA de arriba abajo
     (torreCaeAV) y, desde la calle, tres mil becarios (y Lina, Dúplex y Botones) ven cómo la oscuridad baja por la fachada hasta el vestíbulo.
     LA TORRE SE DERRUMBA HACIA DENTRO; en la calle, el polvo y los folios caen como nieve. Botones: «¡Tres mil! ¡Ding!» (su pantallita solo tiene
     tres cifras: 3 · 000). REJILLA SE APAGA MANZANA A MANZANA (rejillaApagaAV): de lejos; desde una calle, los rótulos, las torres y las farolas,
     una a una; de lejos otra vez, las últimas. LA GENTE GRIS sale de las oficinas a la calle y mira arriba, bajo la lluvia. LLEGAN LOS SIETES, con
     los faros en la lluvia, uno detrás de otro, a la marquesina, y se llenan. DEJA DE LLOVER: en el haz de los faros, la lluvia se acaba; Lina baja
     el paraguas y saca la mano. EL CIELO: por primera vez, estrellas sobre Rejilla, cada una con su campanilla. Los sietes se van. En la marquesina
     vacía, la última bocina, con la batería: «Parte de cierre. Proyectos: ninguno. Plantilla: ninguna.» «Ciudad: ...no consta.» Chisporrotea y se
     apaga. La calle, vacía y en silencio, con el cielo encima. Negro.
   PLANOS (ciePlanosSolAV): lejos (torreCaeAV) · calle (sngCalleAV de F2: la fachada se apaga planta a planta, sincronizada con las nueve últimas
     franjas de SON_AV.AVSOL.plantas) · cae (el derrumbe, con folios) · botones · apaga (rejillaApagaAV) · neon (una calle, drawRJ: las torres, los
     rótulos y las farolas se apagan en los golpes 5, 6 y 7 de SON_AV.AVSOL.manzanas) · ultimas · gente (los portales se encienden en
     SON_AV.AVSOL.puertas y sale la gente) · miran · sietes (llegan en SON_AV.AVSOL.sietes y frenan 1,6 s después; suben en fila) · para (la lluvia
     de SON_AV.AVSOL.lluvia se acaba en el haz de los faros; Lina baja el paraguas) · cielo (en SON_AV.AVSOL.acorde; las nueve estrellas en
     SON_AV.AVSOL.estrellas) · marquesina (el último siete se va) · bocina · ciudad (muere en SON_AV.AVSOL.apaga, de cerca) · vacia (la grúa sube
     de la marquesina al cielo; fundido a negro en el silencio).
   ===================================================================== */
let CIE_S_AV = null;
const cieAcelAV = (t0, t1, d0, k, dmin) => { const L = []; for (let t = t0, d = d0; t < t1 - .01; t += d, d = Math.max(dmin, d * k)) L.push(cieR2AV(t)); return L; };
function cieSolTiemposAV() { if (CIE_S_AV) return CIE_S_AV; const L = AVSOL, G = (k, d) => cieSonAV('AVSOL', k, d), r2 = cieR2AV, par = (v, d) => Array.isArray(v) && v.length > 1 ? [+v[0], +v[1]] : d, lista = (v, d) => (Array.isArray(v) && v.length ? v : d).map(Number);
  const S = { plantas: lista(G('plantas', null), cieAcelAV(r2(L.torre + .6), r2(L.torre + 7), .5, .9, .16)), derrumbe: par(G('derrumbe', null), [r2(L.torre + 7.3), r2(L.tresmil - .3)]), ding: +G('ding', r2(L.tresmil + .9)),
    manzanas: lista(G('manzanas', null), cieAcelAV(r2(L.apaga + 1.2), r2(L.gente - .4), 1.25, .955, .75)), puertas: lista(G('puertas', null), [0, 1, 2, 3, 4].map(k => r2(L.gente + .4 + k * 1.3))),
    sietes: lista(G('sietes', null), [.2, 1.7, 3.2].map(d => r2(L.sietes + d))), lluvia: par(G('lluvia', null), [r2(L.cielo - .4), r2(L.cielo + 4.6)]), acorde: +G('acorde', r2(L.cielo + 3)),
    estrellas: lista(G('estrellas', null), Array.from({ length: 9 }, (_, k) => r2(L.cielo + 3.2 + k * .52))), apaga: +G('apaga', r2(L.ciudadE + .3)) };
  S.parar = S.sietes.map(a => r2(a + 1.6)); S.vanse = [r2(S.lluvia[1] - .7), r2(S.lluvia[1] + .2), r2(S.lluvia[1] + 1.1)];
  return CIE_S_AV = S; }
const cieLluviaAV = (t, S) => 1 - sm(seg(t, S.lluvia[0], S.lluvia[1]));

/* ---------- el cielo: las nubes bajas mientras llueve (tapan lo de arriba) y, cuando escampa, las estrellas (las nueve que suenan, más vivas) ---------- */
const CIE_EST_AV = [[.16, .13], [.31, .07], [.44, .21], [.58, .09], [.71, .17], [.86, .06], [.25, .3], [.52, .34], [.8, .29]];
function cieNubesAV(t, k, hasta = .5) { if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * hasta); g.addColorStop(0, `rgba(20,22,32,${.97 * k})`); g.addColorStop(.6, `rgba(26,28,40,${.85 * k})`); g.addColorStop(1, 'rgba(26,28,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * hasta);
  /* los jirones, que corren */ for (let i = 0; i < 7; i++) { const x = ((hsh(i, 41) * 1.4 + t * (.012 + .01 * hsh(i, 42))) % 1.4 - .2) * W, y = H * (.05 + .3 * hsh(i, 43)), r = H * (.18 + .14 * hsh(i, 44)), gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(40,42,56,${.5 * k})`); gr.addColorStop(1, 'rgba(40,42,56,0)'); ctx.fillStyle = gr; ctx.fillRect(x - r, y - r * .5, 2 * r, r); }
  ctx.restore(); T0(); }
function cieEstrellasAV(t, S, a, hasta = .45, soloNueve = false) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  if (!soloNueve) for (let i = 0; i < 140; i++) { const x = hsh(i, 51) * W, y = Math.pow(hsh(i, 52), 1.3) * H * hasta, tw = .55 + .45 * Math.sin(t * (1.3 + hsh(i, 53) * 2) + i), s = Math.max(1, H / 720 * (hsh(i, 54) < .15 ? 1.6 : 1)); ctx.fillStyle = `rgba(230,236,255,${a * (.3 + .5 * hsh(i, 55)) * tw})`; ctx.fillRect(x, y, s, s); }
  /* las nueve que suenan: cada una se enciende en su campanilla, con un destello */
  CIE_EST_AV.forEach(([fx, fy], k) => { const t0 = S.estrellas[k] ?? 1e9, e = t - t0; if (e < 0) return; const x = fx * W, y = fy * H * (hasta / .45), q = H / 720, fl = Math.exp(-e * 2.5), r = (2.2 + 6 * fl) * q, al = a * (.75 + .25 * Math.sin(t * 2 + k));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, `rgba(240,246,255,${al})`); g.addColorStop(.25, `rgba(200,220,255,${al * .35})`); g.addColorStop(1, 'rgba(200,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
    ctx.strokeStyle = `rgba(240,246,255,${al * (.4 + .6 * fl)})`; ctx.lineWidth = Math.max(1, q); ctx.beginPath(); ctx.moveTo(x - r * 3, y); ctx.lineTo(x + r * 3, y); ctx.moveTo(x, y - r * 3); ctx.lineTo(x, y + r * 3); ctx.stroke();
    if (e < 1.2) { ctx.strokeStyle = `rgba(220,232,255,${.5 * (1 - e / 1.2) * a})`; ctx.beginPath(); ctx.arc(x, y, (6 + 40 * e) * q, 0, TAU); ctx.stroke(); } });
  ctx.restore(); T0(); }

/* una vía láctea muy tenue, en diagonal (de una vez, en caché) */
function cieViaLacteaAV(t, a) { if (a <= .01) return; if (!CIE_X_AV.via || CIE_X_AV.via.width !== Math.round(W / 2)) { const c = mk(Math.round(W / 2), Math.round(H / 2)), g = c.getContext('2d'), r = mulberry32(4242), w = c.width, h = c.height;
    g.save(); g.translate(w * .5, h * .25); g.rotate(-.42); for (let i = 0; i < 26; i++) { const x = (r() - .5) * w * 1.3, y = (r() - .5) * h * .1, rr = h * (.08 + .14 * r()), gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(150,170,230,.09)'); gr.addColorStop(1, 'rgba(150,170,230,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    for (let i = 0; i < 900; i++) { const x = (r() - .5) * w * 1.3, y = (r() + r() + r() - 1.5) * h * .06; g.fillStyle = `rgba(230,236,255,${.15 + .5 * r()})`; g.fillRect(x, y, 1, 1); } g.restore();
    /* solo en lo alto del cielo: se desvanece antes de llegar a los edificios */ g.globalCompositeOperation = 'destination-in'; const m = g.createLinearGradient(0, 0, 0, h * .42); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(.6, 'rgba(0,0,0,.7)'); m.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(0, 0, w, h); CIE_X_AV.via = c; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a); ctx.drawImage(CIE_X_AV.via, 0, 0, W, H); ctx.restore(); T0(); }
/* ---------- el polvo del derrumbe y los folios que caen como nieve (en pantalla) ---------- */
function ciePolvoAV(t, t0, a = 1, base = .8) { const e = t - t0; if (e < 0 || a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 14; i++) { const x = (hsh(i, 61) * 1.3 - .15) * W + Math.sin(t * .2 + i) * W * .03 + (hsh(i, 62) - .5) * e * W * .03, y = H * (base - .45 * hsh(i, 63)) - e * H * .01, r = H * (.25 + .3 * hsh(i, 64)) * (1 + e * .08), g = ctx.createRadialGradient(x, y, 0, x, y, r), al = a * .35 * clamp(e / 1.2) * clamp(1.4 - e * .07);
    g.addColorStop(0, `rgba(130,128,128,${al})`); g.addColorStop(.6, `rgba(110,108,110,${al * .5})`); g.addColorStop(1, 'rgba(110,108,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.restore(); T0(); }
function cieFoliosAV(t, t0, n = 60, a = 1) { const e = t - t0; if (e < 0 || a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const q = H / 720;
  for (let i = 0; i < n; i++) { const per = 5 + 4 * hsh(i, 71), u = ((e / per + hsh(i, 72)) % 1), x = hsh(i, 73) * W * 1.1 - W * .05 + Math.sin(e * (1 + hsh(i, 74)) + i) * 30 * q, y = -H * .1 + u * H * 1.2, rot = e * (1.5 + 2 * hsh(i, 75)) + i, w = (6 + 8 * hsh(i, 76)) * q * (hsh(i, 77) < .3 ? 1.6 : 1);
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * .9); ctx.scale(1, .3 + .7 * Math.abs(Math.cos(rot))); ctx.globalAlpha = a * clamp(e / .8) * (.55 + .45 * hsh(i, 78)); ctx.fillStyle = 'rgb(226,226,220)'; ctx.fillRect(-w / 2, -w * .65, w, w * 1.3); ctx.fillStyle = 'rgba(90,90,100,.6)'; for (let l = 0; l < 3; l++) ctx.fillRect(-w * .35, -w * .4 + l * w * .3, w * .7, Math.max(1, .6 * q)); ctx.restore(); }
  ctx.restore(); T0(); }

/* ---------- LA CALLE DE LA TORRE (la de F2, sngCalleAV), con los tres mil delante; la fachada se apaga de arriba abajo ---------- */
function cieCalleTorreAV(t, S, o = {}) { const conF2 = typeof sngCalleAV === 'function' && typeof SNG_AV !== 'undefined';
  const items = put_ => { if (typeof becariosDN === 'function') becariosDN(put_, t, { filas: [{ x0: -1700, x1: 1700, z: 1060, n: 46, capas: 3, dcapa: [23, 0, -60], jit: 18 }, { x0: -1400, x1: 1400, z: 760, n: 34, capas: 2, dcapa: [31, 0, -70], jit: 22 }, { x0: -1100, x1: 1100, z: 470, n: 22, capas: 2, dcapa: [27, 0, -80], jit: 26 }, ...(o.delante ? [{ x0: -420, x1: 380, z: o.delante, n: 7, capas: 1, jit: 20 }] : [])],
      estado: o.estado ?? 'miran+sorpresa', mira: [0, 1700], semilla: 7, vida: .2, lote: true });
    if (conF2) put_(SNG_AV.C.ZF - 2, () => cieFachadaOscuraAV(t, S));
    if (o.items) o.items(put_, t); };
  if (conF2) sngCalleAV(t, { items, fx: () => { const P = S.plantas, e8 = P[P.length - 1] ?? 1e9; if (t >= e8) cieVeloAV('60,64,84', .3 * clamp((t - e8) / .5), 'multiply'); if (o.fx) o.fx(t); } });
  else { fill('#141824'); if (typeof torreCaeAV === 'function') torreCaeAV(t, { k: 2.4, tx: .5 }); }
  return conF2; }
/* la oscuridad que baja por la fachada (las últimas franjas de plantas de torreCaeAV son las de abajo, las que se ven desde la calle) */
function cieFachadaOscuraAV(t, S) { const P = S.plantas, n = P.length, E = j => P[Math.max(0, n - 9 + j)] ?? 1e9, C = SNG_AV.C, z = C.ZF - 1.5; let j = -1; while (j < 8 && t >= E(j + 1)) j++;
  /* lo de arriba de la fachada ya está a oscuras; cada franja, una planta (340 cm); la novena, el vestíbulo y las letras */
  const lv = j < 0 ? 3200 : j < 8 ? 3000 - 340 * j : -40, parp = j >= 0 && t < E(j) + .1 ? .55 : 1, Q = poly3([[C.X0, -6000, z], [C.X1, -6000, z], [C.X1, -lv, z], [C.X0, -lv, z]]); if (!Q) return;
  ctx.save(); ctx.fillStyle = `rgba(8,10,16,${.94 * parp})`; ctx.fill(Q); ctx.restore(); }

/* ---------- LAS CALLES DE REJILLA (drawRJ, de «Sin sustos»): la que se apaga, la de la gente gris, la de los sietes y la marquesina ---------- */
const CIE_RJ_AV = { MQ: [-600, 600], PUERTA_X: -480, BUS_Z: 820, BUS_DX: 1250, SALEN: [-300, -700, 100, -1100, 500] };   /* los portales por donde sale la gente gris, en el orden en que se abren */
const cieBusLAV = () => typeof SSX !== 'undefined' && SSX.busR ? SSX.busR.L : 1100;
/* dónde está cada siete en t: { x (centro), v, puerta, luces, dentro } */
function cieBusAV(t, S, k) { const L = cieBusLAV(), xs = CIE_RJ_AV.PUERTA_X - L / 2 + 87 - k * CIE_RJ_AV.BUS_DX, ta = S.sietes[k] - .3, tp = S.parar[k], tv = S.vanse[k], u = seg(t, ta, tp);
  if (t < ta) return null; let x = xs - 2400 * (1 - u) * (1 - u), v = u < 1 ? 2400 * 2 * (1 - u) / Math.max(.1, tp - ta) : 0; if (t > tv) { const e = t - tv; x = xs + 420 * e * e + 160 * e; v = 840 * e + 160; }
  const pu = sm(seg(t, tp + .25, tp + .75)) * (1 - sm(seg(t, tv - .7, tv - .2))), lleno = clamp((t - (tp + .8)) / 4.5); return { x, v, puerta: pu, luces: 1, dentro: .45 + .55 * lleno, lleno, z: CIE_RJ_AV.BUS_Z }; }
/* la calle: o.pw (las luces de la ciudad: 1…0), o.off(i) (el apagón en cadena), o.lluvia (0…1), o.cielo (0…1: las estrellas), o.items, o.fx */
function cieCalleRJAV(t, S, o = {}) { if (typeof drawRJ !== 'function') { fill('#10131c'); return false; }
  const ll = clamp(o.lluvia ?? 1), ci = clamp(o.cielo ?? 0);
  /* las caras de lado de las fachadas, en escorzo, con el pintado exacto píxel a píxel (vplaneSW) costaban 60–75 ms por cuadro en los planos
     anchos; de noche y apagadas no se nota la diferencia: aquí van por tiras (el camino de siempre de vplane) */
  const SW0 = typeof vplaneSW === 'function' ? vplaneSW : null; if (SW0) vplaneSW = undefined;
  try { drawRJ(t, { night: 1, power: o.pw ?? 0, off: o.off, wet: .85, rain: ll, cars: false, walkers: false, bill2: 'no', litP: o.litP, items: (put_, tt) => { if (o.items) o.items(put_, tt); },
    fx0: () => { cieNubesAV(t, (o.pw ?? 0) > .5 ? .3 * ll : Math.max(ll, 1 - ci), .55); cieEstrellasAV(t, S, ci, o.hastaCielo ?? .14, true); }, fx: () => { if (o.fx) o.fx(t); } }); } finally { if (SW0) vplaneSW = SW0; }
  if (ll > .02 && typeof lluviaTN === 'function') lluviaTN(t, ll * 1.1, { viento: .16, a: .85 });
  return true; }
/* los sietes en la calle (y la gente que sube) */
function cieSietesAV(put_, t, S, o = {}) { const L = cieBusLAV();
  for (let k = 0; k < 3; k++) { const B = cieBusAV(t, S, k); if (!B) continue; if (typeof ssBus === 'function') put_(B.z, () => { ssBus(t, B.x, B.z, { dir: 1, door: B.puerta, v: B.v, lights: B.luces, inside: B.dentro, night: true });
      /* las cabezas en las ventanillas: se van llenando */ const n = Math.round(8 * B.lleno); for (let j = 0; j < n; j++) { const xx = B.x - L / 2 + 140 + j * 118 + 30, p = PJ(xx, -232, B.z - 1.5), s = PS(B.z); ctx.fillStyle = 'rgba(40,34,30,.85)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 13 * s, 15 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] - 18 * s, p[1] + 10 * s, 36 * s, 30 * s); } }); }
  /* la gente sube: una fila hacia cada puerta, desde la acera */
  if (o.suben !== false && typeof becariosDN === 'function') for (let k = 0; k < 3; k++) { const B = cieBusAV(t, S, k), xd = CIE_RJ_AV.PUERTA_X - k * CIE_RJ_AV.BUS_DX; if (B && t > S.vanse[k] - .7) continue;
    becariosDN(put_, t, { camino: { pts: [[xd - 70, 660], [xd, 660], [xd, 800]], n: 16, paso: 44, vel: 150, t0: S.parar[k] + .7, d0: 70, fin: 'desaparece' }, estado: b => b.anda ? 'andan' : 'miran', mira: [xd], semilla: 30 + k, lote: false }); } }
/* la marquesina vacía con la última bocina */
function cieMarquesinaAV(put_, t, S, o = {}) { const M = CIE_RJ_AV.MQ; let R = null; put_(M[1] + 30, () => { if (typeof bocinaMarquesinaAV === 'function') R = bocinaMarquesinaAV(t, M[0], 0, M[1], { luz: 0, marca: o.marca ?? true, k: 1 }); });
  /* las últimas gotas del techo de la marquesina */ if (o.gotas) put_(M[1] - 25, () => { for (let i = 0; i < 7; i++) { const per = .9 + hsh(i, 81) * 1.4, ph = (t / per + hsh(i, 82)) % 1, xx = M[0] - 150 + i * 46 + hsh(i, 83) * 20, yy = 236 * (1 - ph * ph), z = M[1] - 20; if (hsh(Math.floor(t / per + hsh(i, 82)) + i * 13, 84) > o.gotas) continue; const p = PJ(xx, -yy, z), s = PS(z); ctx.fillStyle = 'rgba(214,228,250,.85)'; ctx.fillRect(p[0] - .7 * s, p[1] - 5 * s, 1.4 * s, 6 * s); } });
  return () => R; }

/* ---------- los planos de Rejilla, sola ---------- */
let CIE_PS_AV = null;
function ciePlanosSolAV(S) { if (CIE_PS_AV) return CIE_PS_AV; const L = AVSOL;
  return CIE_PS_AV = [[L.A - .2, 'lejos'], [L.A + 4.45, 'calle'], [S.derrumbe[0] - .1, 'cae'], [L.tresmil - 1.15, 'botones'], [L.apaga + .1, 'apaga'], [L.apaga + 6.1, 'neon'], [L.apaga + 9.4, 'ultimas'],
    [L.gente, 'gente'], [L.gente + 4.2, 'miran'], [L.sietes, 'sietes'], [L.cielo - .2, 'para'], [S.acorde - .1, 'cielo'], [L.marquesina, 'marquesina'], [L.cierre - .1, 'bocina'], [L.ciudad - .1, 'ciudad'], [S.apaga + 1.0, 'vacia']]; }

function sceneSolaAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const L = AVSOL, S = cieSolTiemposAV(), P = ciePlanoAV(ciePlanosSolAV(S), t, L.END), e = sm(P.u), ll = cieLluviaAV(t, S), C = cieCamAV, M = (A, B) => cieMezAV(A, B, e);
  const cielo = sm(seg(t, S.acorde - .8, S.estrellas[8] + .6)); SHX = 0; SHY = 0; let tono = [214, 220, 240];
  try {
  switch (P.n) {
    /* ---------- LA TORRE, DE LEJOS: planta a planta ---------- */
    case 'lejos': case 'cae': { fill('#0c0e16'); const R = typeof torreCaeAV === 'function' ? torreCaeAV(t, { k: P.n === 'lejos' ? lerp(1.0, 1.1, e) : lerp(1.06, 1.0, e), lluvia: ll }) : null;
      if (R && R.sacude) { SHX = Math.sin(t * 53) * R.sacude * .6 * H / 720; SHY = Math.cos(t * 41) * R.sacude * .5 * H / 720; }
      if (P.n === 'cae') cieFoliosAV(t, S.derrumbe[0] + 1.2, 40, .8);
      if (typeof lluviaTN === 'function') lluviaTN(t, ll, { viento: .2, a: .7 }); tono = [206, 212, 236]; break; }
    /* ---------- DESDE LA CALLE: los tres mil miran arriba; la oscuridad baja por la fachada ---------- */
    case 'calle': { camSet(M(C(-60, 22, -160, 0, 900, 1700, .36, 0, -40), C(-60, 22, -130, 0, 860, 1700, .37, 0, -30)));
      cieCalleTorreAV(t, S, { delante: 60, items: put_ => cieTresAV(put_, t, S, 'calle') });
      if (typeof lluviaTN === 'function') lluviaTN(t, ll * 1.1, { viento: .14, a: .85 }); tono = [206, 216, 240]; break; }
    /* ---------- BOTONES: «¡Tres mil! ¡Ding!», entre el polvo y los folios ---------- */
    case 'botones': { camSet(M(C(80, 80, 60, 160, 80, 380, 3.6, -330, 60), C(84, 80, 76, 160, 80, 380, 3.8, -330, 60)));
      cieCalleTorreAV(t, S, { estado: t > L.tresmil + .5 ? 'alegres+vida' : 'miran+sorpresa', items: put_ => cieTresAV(put_, t, S, 'botones') });
      ciePolvoAV(t, S.derrumbe[0] + 1, .55, .45); cieFoliosAV(t, S.derrumbe[0] + 1, 70, 1);
      if (typeof lluviaTN === 'function') lluviaTN(t, ll, { viento: .14, a: .7 }); tono = [210, 212, 228]; break; }
    /* ---------- REJILLA SE APAGA, MANZANA A MANZANA ---------- */
    case 'apaga': case 'ultimas': { fill('#0b0d14'); if (typeof rejillaApagaAV === 'function') rejillaApagaAV(t, { k: P.n === 'apaga' ? lerp(1.0, 1.08, e) : lerp(1.18, 1.1, e), pan: P.n === 'apaga' ? 0 : lerp(.35, .2, e), torre: 'polvo', lluvia: ll });
      if (typeof lluviaTN === 'function') lluviaTN(t, ll * .9, { viento: .2, a: .6 }); tono = [206, 212, 236]; break; }
    case 'neon': { camSet(M(C(-200, 160, -900, 200, 500, 1300, .55, 0, -120), C(-160, 160, -880, 200, 500, 1300, .58, 0, -120)));
      const mz = S.manzanas, a = mz[5] ?? L.apaga + 6.9, b = mz[6] ?? L.apaga + 7.9, c = mz[7] ?? L.apaga + 8.9, off = i => i < 9 ? 1 : i < 12 ? (t >= a ? 1 : 0) : i < 16 ? (t >= b ? 1 : 0) : (t >= c ? 1 : 0);
      const pw = t >= c ? 0 : 1, par = [a, b, c].some(q => t >= q && t < q + .14) ? 1 : 0; cieCalleRJAV(t, S, { pw, off, lluvia: ll });
      if (par) cieVeloAV('200,214,255', .07, 'screen'); tono = [206, 212, 236]; break; }
    /* ---------- LA GENTE GRIS: sale a la calle y mira arriba ---------- */
    case 'gente': case 'miran': { const ancho = P.n === 'gente';
      camSet(ancho ? M(C(-470, 46, 560, -330, 100, 1250, 2.0, -120, 40), C(-470, 46, 590, -330, 100, 1250, 2.12, -120, 40)) : M(C(-250, 40, 260, -300, 70, 1150, 2.6, 0, 60), C(-250, 40, 280, -300, 70, 1150, 2.75, 0, 60)));
      cieCalleRJAV(t, S, { pw: 0, off: () => 1, lluvia: ll, items: put_ => cieGrisesAV(put_, t, S, false, !ancho), fx: () => cieVeloAV('26,30,46', ancho ? .16 : .05, 'screen') }); tono = [200, 208, 234]; break; }
    /* ---------- LOS SIETES ---------- */
    case 'sietes': { camSet(cieMezAV(C(-560, 90, -360, -800, 150, 820, 1.05, 120, 20), C(-1500, 90, -420, -1850, 150, 820, .95, 0, 20), sm(seg(t, AVSOL.sietes + 1.6, AVSOL.cielo - .6))));
      cieCalleRJAV(t, S, { pw: 0, off: () => 1, lluvia: ll, items: put_ => { cieSietesAV(put_, t, S); cieMarquesinaAV(put_, t, S, { marca: false }); cieGrisesAV(put_, t, S, true); } }); tono = [206, 210, 230]; break; }
    /* ---------- DEJA DE LLOVER: en el haz de los faros; Lina baja el paraguas ---------- */
    case 'para': { camSet(M(C(-430, 60, 330, -470, 62, 600, 4.6, -260, 60), C(-430, 60, 340, -470, 62, 600, 4.9, -260, 60)));
      cieCalleRJAV(t, S, { pw: 0, off: () => 1, lluvia: ll, cielo: cielo * .6, items: put_ => { cieSietesAV(put_, t, S); cieMarquesinaAV(put_, t, S, { marca: false }); cieLinaAV(put_, t, S); } });
      cieHazAV(t, S, ll); tono = [212, 214, 234]; break; }
    /* ---------- EL CIELO ---------- */
    case 'cielo': { fill('#070912'); if (typeof rejillaApagaAV === 'function') rejillaApagaAV(t, { k: lerp(1.0, 1.05, e), pan: .1, torre: 'polvo', lluvia: ll, estrellas: cielo });
      cieEstrellasAV(t, S, cielo * .5, .5); cieViaLacteaAV(t, cielo * .8); tono = [220, 224, 246]; break; }
    /* ---------- LA MARQUESINA VACÍA Y LA ÚLTIMA BOCINA ---------- */
    case 'marquesina': case 'bocina': case 'ciudad': case 'vacia': { const Mq = CIE_RJ_AV.MQ, h = [Mq[0] - 70, 212, Mq[1] - 6];
      const cams = { marquesina: M(C(-260, 110, -520, Mq[0], 140, Mq[1], 1.45, 120, 40), C(-280, 110, -480, Mq[0], 140, Mq[1], 1.55, 120, 40)),
        bocina: M(C(h[0] + 90, 190, h[2] - 260, h[0], 175, h[2], 4.2, 260, 60), C(h[0] + 88, 190, h[2] - 250, h[0], 175, h[2], 4.5, 260, 60)),
        ciudad: M(C(h[0] + 40, 208, h[2] - 130, h[0], 210, h[2], 10, 140, -40), C(h[0] + 36, 208, h[2] - 124, h[0], 210, h[2], 11.5, 140, -40)),
        vacia: cieMezAV(C(-280, 110, -480, Mq[0], 140, Mq[1], 1.55, 120, 40), C(-340, 300, -1100, -600, 2100, 1300, .3, 60, 100), eio(P.u)) };
      camSet(cams[P.n]); let Rb = null;
      cieCalleRJAV(t, S, { pw: 0, off: () => 1, lluvia: ll, cielo, items: put_ => { if (P.n === 'marquesina') cieSietesAV(put_, t, S, { suben: false }); Rb = cieMarquesinaAV(put_, t, S, { gotas: clamp(1 - (t - S.lluvia[1]) / 6) * .7 }); },
        fx: () => { cieVeloAV('34,40,70', .16 * cielo, 'screen'); } });
      const r = Rb && Rb(); if (r && r.boca && r.boca[2] - CAM.z > 15) { const y = toPx(PJ(r.boca[0], -r.boca[1], r.boca[2]))[1]; POS.megafonia = y > 0 && y < H ? y : H; } else POS.megafonia = H;
      tono = [214, 218, 240]; break; }
  }
  } finally { SHX = 0; SHY = 0; T0(); }
  postFx(t, { tone: tono, vig: .66 });
  /* entra del negro (la cúpula acaba en negro) y acaba en negro, en silencio */
  fadeTo('#000', 1 - seg(t, L.A, L.A + .6)); fadeTo('#000', seg(t, L.END - 1.7, L.END - .1)); }

/* ---------- los tres mil, y Lina, Dúplex y Botones delante (calle de la Torre) ---------- */
function cieTresAV(put_, t, S, plano) { const L = AVSOL, B = plano === 'botones' ? [160, 380] : [-60, 300];
  /* Botones: «¡Tres mil! ¡Ding!» (tres cifras: 3 · 000); los brazos arriba en el Ding */
  const ding = t >= S.ding - .05, habla = t >= L.tresmil && t < L.tresmilE, disp = ding ? (Math.floor((t - S.ding) * 3) % 2 ? '000' : '3') : habla ? (Math.floor(t * 6) % 2 ? '3' : '000') : t > S.derrumbe[0] ? 'v' : '^';
  if (typeof vecTP === 'function') vecTP(put_, t, 'botones', { disp, happy: ding || habla, wide: !ding && !habla && t > S.derrumbe[0], arms: ding ? 'up' : undefined, lit: ding ? 'all' : undefined }, B[0], B[1], { flip: false, who: 'botones' });
  POS.botones = toPx(PJ(B[0], -112, B[1]))[1];
  if (plano === 'calle') { if (typeof vecTP === 'function') { vecTP(put_, t, 'linaI', { wide: true }, B[0] - 150, B[1] + 40, { flip: false, who: 'linaI' }); vecTP(put_, t, 'duplex', {}, B[0] + 170, B[1] + 60, { flip: true, who: 'duplex' }); }
    put_(B[1] + 39, () => { if (typeof paraguasLinaCB === 'function') paraguasLinaCB(B[0] - 144, 30, B[1] + 39, .78); }); } }
/* la gente gris que sale de las oficinas (en fila desde cada portal) y se queda en la calle mirando arriba, bajo la lluvia */
function cieGrisesAV(put_, t, S, lejos, corrillo = true) { if (typeof becariosDN !== 'function') return; const X = CIE_RJ_AV.SALEN;
  /* cada portal que se abre: un rectángulo de luz gris de la escalera, y su luz en la acera */
  X.forEach((x, k) => { const t0 = S.puertas[k] ?? AVSOL.gente + k, a = sm(seg(t, t0 - .15, t0 + .25)) * (1 - .5 * sm(seg(t, t0 + 4, t0 + 7))); if (a <= .01) return;
    put_(1297, () => { const P = poly3([[x - 42, -205, 1297], [x + 42, -205, 1297], [x + 42, 0, 1297], [x - 42, 0, 1297]]); if (!P) return; ctx.fillStyle = `rgba(170,176,190,${.8 * a})`; ctx.fill(P); const c = PJ(x, -80, 1290), s = PS(1290), kk = clamp(2.2 / s, .3, 1); LGT(c[0], c[1], 380 * s, '170,180,205', .42 * a * kk); LGT(c[0], c[1] + 120 * s, 300 * s, '170,180,205', .3 * a * kk); }); });
  X.forEach((x, k) => { const t0 = S.puertas[k] ?? AVSOL.gente + k; becariosDN(put_, t, { camino: { pts: [[x, 1296], [x - 20, 1140], [x + 260 * (k % 2 ? -1 : 1), 980]], n: 11, paso: 50, vel: 105, t0, d0: -20, fin: 'cola' }, estado: b => b.anda ? 'andan' : 'miran+sorpresa', semilla: 50 + k, lote: !!lejos }); });
  /* y los que ya estaban fuera: un corrillo en la acera de delante, con la cabeza arriba */
  if (corrillo) becariosDN(put_, t, { filas: [{ x0: -900, x1: 300, z: 560, n: 12, capas: 2, dcapa: [30, 0, 50], jit: 30 }], estado: lejos ? 'miran' : 'miran+sorpresa', mira: [-300, 1300], semilla: 61, lote: !!lejos }); }
/* Lina con su paraguas rosa en la marquesina: cuando escampa, lo baja y saca la mano */
function cieLinaAV(put_, t, S) { const x = -470, z = 600, baja = sm(seg(t, S.lluvia[0] + 1.7, S.lluvia[0] + 2.7)), mira = t > S.lluvia[0] + 2.4;
  if (typeof vecTP === 'function') vecTP(put_, t, 'linaI', { wide: mira, happy: t > S.acorde - .6 }, x, z, { flip: false, who: 'linaI' });
  if (baja < .98) put_(z - 1.5, () => { if (typeof paraguasLinaCB === 'function') paraguasLinaCB(x - 6, 30 - 40 * baja, z - 1.5, .78); });
  POS.linaI = toPx(PJ(x, -66, z))[1]; }
/* el haz de los faros del primer siete, con la lluvia dentro (que se acaba) */
function cieHazAV(t, S, ll) { const B = cieBusAV(t, S, 0); if (!B) return; const L = cieBusLAV(), fx = B.x + L / 2 - 8, z = B.z - 2, a = PJ(fx, -103, z), s = PS(z); if (z - CAM.z < 20) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const len = 900 * s, g = ctx.createLinearGradient(a[0], a[1], a[0] + len, a[1]); g.addColorStop(0, 'rgba(255,240,200,.32)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 8 * s); ctx.lineTo(a[0] + len, a[1] - 160 * s); ctx.lineTo(a[0] + len, a[1] + 120 * s); ctx.lineTo(a[0], a[1] + 8 * s); ctx.closePath(); ctx.fill();
  ctx.clip(); ctx.strokeStyle = 'rgba(255,246,220,.75)'; ctx.lineWidth = Math.max(1, 1.2 * s * U); ctx.beginPath(); const n = Math.round(90 * ll); for (let i = 0; i < n; i++) { const x = a[0] + hsh(i, 91) * len, y = a[1] - 170 * s + ((t * 900 + hsh(i, 92) * 700) % 330) * s; ctx.moveTo(x, y); ctx.lineTo(x - 3 * s, y + 22 * s); } ctx.stroke();
  /* las últimas gotas, sueltas, que se ven caer */ if (ll < .3 && ll > 0) for (let i = 0; i < 4; i++) { const ph = (t * .9 + i * .27) % 1, x = a[0] + (.15 + .2 * i) * len, y = a[1] - 170 * s + ph * 300 * s; ctx.fillStyle = `rgba(255,246,220,${.8 * (1 - ll / .3)})`; ctx.fillRect(x, y, 1.6 * s * U, 10 * s); }
  ctx.restore(); T0(); }
