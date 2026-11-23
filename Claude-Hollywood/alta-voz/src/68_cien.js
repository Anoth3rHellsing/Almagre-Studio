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
  const op = { y: -M.top, p: lev ? 'stand' : 'bow', flip: vu, hipo: lev, luz: [255, 60, 40, clamp(rojo * .75)], contra: clamp(rojo * (o.contra ?? .8)), k: 1 };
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
  if (typeof drawClubCB !== 'function' || typeof CLB === 'undefined') { fill('#120c10'); let R = null; if (typeof maquinaVozAV === 'function') R = maquinaVozAV(t, X.MAQ[0], 0, X.MAQ[1], o.maq || {}); return R; }
  const B0 = CLB.BAR, TB0 = CLB.TABURETES, S0 = CLB.SILLAS, F0 = CLBX.barFront, P0 = CLBX.barTop, BX = cieBarraTexAV(); let R = null;
  CLB.BAR = { ...B0, x0: X.BARRA[0], x1: X.BARRA[1] }; CLB.TABURETES = X.TABURETES; CLB.SILLAS = S0.filter((_, i) => i === 1 || i === 2); if (BX) { CLBX.barFront = BX.front; CLBX.barTop = BX.top; }
  try { drawClubCB(t, { lamp: 0, barra: o.barra ?? 0, silla: 0, items: put_ => {
      /* el ventanal: Rejilla encendida, la lluvia en el cristal */
      if (o.ventana !== false) put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); if (typeof finLluviaCristalTN === 'function') finLluviaCristalTN(t, V); });
      if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
      /* LA MÁQUINA en su nicho, con el espejo de botellas */
      if (o.maq !== false) put_(X.MAQ[1] - .5, () => { const mo = { bisagra: -1, ...(o.maq || {}) };
        /* el nicho se ve SOLO por el hueco de la pared (y por donde pasa la puerta al abrirse): si no, sus paredes y sus cables asoman a través de la botellería */
        ctx.save(); const hc = cieHuecoAV(mo); if (hc) ctx.clip(hc);
        if (typeof maquinaVozAV === 'function') R = maquinaVozAV(t, X.MAQ[0], 0, X.MAQ[1], mo); else cieMaqRespaldoAV(t, mo);
        ctx.restore(); T0(); cieEspejoCosasAV(t, o); });
      /* la silla de Dirección, la orden en la mesa y el cerco del vaso del clavel */
      if (typeof sillaDireccionMN === 'function') put_(880, () => sillaDireccionMN(t, 655, 876, { giro: -.5, dir: 1 }));
      put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(360, top, 716, 1.6, { rot: .08, brillo: false }); cieCercoAV(442, top, 708); });
      /* el agave, en la moqueta */ put_(X.AGAVE[1], () => { if (typeof agaveMQ === 'function') agaveMQ(X.AGAVE[0], 0, X.AGAVE[1], { t }); });
      /* el teléfono de la barra (delante de la barra en la lista: si no, su tablero lo tapa) */
      put_(CLB.BAR.z0 - 4, () => { if (typeof telefonoPQ === 'function') telefonoPQ(t, X.TEL[0], X.TEL[1], X.TEL[2], 1, { ring: !!(o.tel && o.tel.ring), descolgado: !!(o.tel && o.tel.descolgado) }); });
      /* el ascensor y la bocina de la planta, en la cara del núcleo */
      if (typeof proAscensorDN === 'function') proAscensorDN(put_, t, clamp(o.asc ?? 0));
      if (typeof bocinaMN === 'function') put_(798, () => bocinaMN(t, -262, 248, 799, { suena: 0, off: rojo > .5 }));
      if (o.items) o.items(put_, t);
    }, fx: () => {
      /* la luz de la ciudad por el ventanal, fría */
      if (o.ventana !== false && typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .08 * (1 - .6 * rojo), dust: 20 });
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
  const ra = clamp(o.raya ?? 0) * (esp > 0 ? 0 : 1); if (ra > .01) { const xe = X.MAQ[0] + 131, a = PJ(xe, -288, z), b = PJ(xe, -4, z), s = PS(z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(255,40,30,${.15 * ra})`); g.addColorStop(.6, `rgba(255,60,40,${.7 * ra})`); g.addColorStop(1, `rgba(255,40,30,${.3 * ra})`); ctx.fillStyle = g; ctx.fillRect(a[0] - 1.2 * s, a[1], 2.4 * s, b[1] - a[1]); ctx.restore(); LGT(a[0], (a[1] + b[1]) / 2, 120 * s, '255,40,30', .22 * ra); LGF(a[0], (a[1] + b[1]) / 2, 30 * s, '255,60,40', .3 * ra); }
  /* la botella falsa de latón: en el estante de abajo, a 248 cm de la bisagra; se vuelca (o.botella) y se va con la puerta */
  if (th < 1.2) { const d = X.BOTELLA, bx = hx + d * Math.cos(th), bz = z - d * Math.sin(th) - .4, p = PJ(bx, -172, bz), s = PS(bz), sx = Math.max(.15, Math.cos(th)), vu = clamp(o.botella ?? 0) * .5;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-vu); ctx.scale(sx, 1); const g = ctx.createLinearGradient(-6 * s, 0, 6 * s, 0); g.addColorStop(0, 'rgb(120,88,36)'); g.addColorStop(.35, 'rgb(250,214,120)'); g.addColorStop(.6, 'rgb(196,150,70)'); g.addColorStop(1, 'rgb(96,70,30)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-6 * s, 0); ctx.lineTo(-6 * s, -22 * s); ctx.quadraticCurveTo(-6 * s, -28 * s, -2 * s, -30 * s); ctx.lineTo(-2 * s, -40 * s); ctx.lineTo(2 * s, -40 * s); ctx.lineTo(2 * s, -30 * s); ctx.quadraticCurveTo(6 * s, -28 * s, 6 * s, -22 * s); ctx.lineTo(6 * s, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,250,220,.55)'; ctx.fillRect(-3.6 * s, -24 * s, 1.4 * s, 20 * s); ctx.restore(); }
}
/* si K3 no está: un armario oscuro con su ojo rojo */
function cieMaqRespaldoAV(t, o) { const X = CIE_AV, a = PJ(X.MAQ[0] - 105, -250, X.MAQ[1] + 30), b = PJ(X.MAQ[0] + 105, 0, X.MAQ[1] + 30), s = PS(X.MAQ[1] + 30); ctx.fillStyle = 'rgb(40,48,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const e = PJ(X.MAQ[0], -231, X.MAQ[1] + 29); ctx.fillStyle = 'rgb(255,50,40)'; ctx.beginPath(); ctx.arc(e[0], e[1], 9 * s, 0, TAU); ctx.fill(); LGT(e[0], e[1], 200 * s, '255,40,30', .4); if (typeof POS !== 'undefined') POS.megafonia = toPx(e)[1]; }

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
    case 'dos': return M(C(-360, 34, 900, -490, 118, 1340, 2.6, -80, 20), C(-364, 34, 916, -490, 118, 1340, 2.72, -80, 20));
    case 'contador': return M(C(mx + 61, 93, 1366, mx + 61, 93, mz, 15, 0, 20), C(mx + 61, 93, 1372, mx + 61, 93, mz, 16.5, 0, 20));
    case 'causa': return M(C(R.x + 70, 38, R.z - 200, R.x, 36, R.z, 7.2, 160, 40), C(R.x + 66, 38, R.z - 196, R.x, 36, R.z, 8.0, 160, 40));
    case 'lagos': return M(C(R.x - 30, 16, R.z - 250, R.x - 60, 80, R.z + 80, 3.4, 260, 20), C(R.x - 30, 16, R.z - 240, R.x - 60, 80, R.z + 80, 3.6, 260, 20));
    case 'consta': return M(C(mx, 231, 1330, mx, 231, mz, 11, 0, 0), C(mx, 231, 1334, mx, 231, mz, 12, 0, 0));
    case 'porque': return M(C(R.x + 60, 40, R.z - 170, R.x, 38, R.z, 9.4, 150, 30), C(R.x + 58, 40, R.z - 168, R.x, 38, R.z, 10, 150, 30));
    case 'nadacambie': return M(C(mx, 82, 1320, mx, 82, mz, 12, 0, 0), C(mx, 82, 1350, mx, 82, mz, 19, 0, 0));
    case 'todocambia': return M(C(R.x + 40, 12, R.z - 180, R.x, 42, R.z, 6.6, 120, 60), C(R.x + 40, 12, R.z - 176, R.x, 42, R.z, 7.0, 120, 60));
    case 'noconsta': return M(C(-280, 10, 560, mx, 135, mz, 1.5, -60, -50), C(-290, 10, 600, mx, 135, mz, 1.62, -60, -50));
    case 'copia3': return M(C(150, 96, 500, X.C3[0], 112, X.C3[1], 4.4, 230, 40), C(162, 96, 520, X.C3[0], 112, X.C3[1], 5.0, 230, 40));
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
  const Rm = cienClubAV(t, { maq, asc: ab, rojo, tel: { ring, descolgado: t >= T.descuelga && t < T.cuelga + .1 }, botella: seg(t, T.tira + .1, T.espejo[0] + .05), raya: seg(t, C.lepongo + 2.6, C.lepongo + 3.4), cable: seg(t, C.lepongo + 2.4, C.lepongo + 3.2),
    items: put_ => { cieRamAV(put_, t, R, { rojo: rojo * (R.x < -300 ? 1 : .4), luz: .85, llama: t >= C.todocambia && t < C.noconsta + .4 ? 1 : .9, calor: t >= C.todocambia && t < C.noconsta ? .8 : 0 }); st = cieC3AV(put_, t, T, rojo * .55 + (t > T.copia3 - .2 ? .25 : 0)); },
    fx: tt => cieLuzCieAV(t, T, R, rojo, voz, nc, ab, P) });
  lightsComp(1);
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
  /* la cabina encendida */ if (ab > .02) { const c = PJ(-165, -100, 800), s = s0(800); LGT(c[0], c[1] + 60 * s, 260 * s, '236,238,226', .5 * ab); }
  /* el farol de Piloto: su luz caliente alrededor de Ramiro (en la mano, delante o a la espalda) */
  if (R.z - CAM.z > 20) { const dir = R.flip ? -1 : 1, fx = R.x + (R.lado === 'detras' ? -dir * 22 : dir * 16), c = PJ(fx, -(R.y + 22), R.z), s = s0(R.z), fl = .9 + .1 * Math.sin(t * 13) + .05 * Math.sin(t * 31), k = t >= AVCIE.todocambia && t < AVCIE.noconsta + .4 ? 1.35 : 1;
    LGT(c[0], c[1], 170 * s * k, '255,190,110', .34 * fl * k); LGT(c[0], c[1], 60 * s, '150,190,255', .25 * fl); }
  /* EL ROJO: desde el nicho, por el suelo y la pared; el ojo, más vivo que el tinte del Club */
  if (rojo > .01) { const mx = X.MAQ[0], mz = X.MAQ[1] + 30, n = PJ(mx, -150, mz), s = s0(mz), o = PJ(mx, -231, mz - 1), f = PJ(mx + 40, 0, X.MAQ[1] - 120);
    LGT(n[0], n[1], 300 * s, '255,40,26', .16 * rojo); LGT(f[0], f[1], 260 * s0(X.MAQ[1] - 120), '255,30,20', .13 * rojo);
    cieGlowAV(toPx(o)[0], toPx(o)[1], 34 * s * U * (1 + .4 * voz + .7 * nc), '255,70,50', (.22 + .3 * voz + .45 * nc) * clamp(rojo));
    /* el haz rojo hacia Ramiro: le da en la cara */ if (R.z - CAM.z > 20) { const c = PJ(R.x + 6, -(R.y + 36), R.z), sr = s0(R.z); LGT(c[0], c[1], 46 * sr, '255,50,36', .12 * rojo * (R.x < -300 ? 1 : .3)); }
    /* «No consta»: la sala entera se tiñe un instante */ cieVeloAV('120,10,8', .12 * nc, 'screen'); } }
