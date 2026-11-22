/* =====================================================================
   ALTA VOZ · EL ESTANQUE (7:55) Y LA PLAZA (8:00) · agente D2
   sceneEstanqueAV (AVEST): el estanque del Invernadero con niebla de amanecer (estanqueDN). Ramiro flota boca arriba con la fedora sobre los
     ojos · por la carretera del otro lado pasa el camión gris (con su ARCHIVO GENERAL) · de la trasera salta algo: ¡PLOF! · la Copia sale a
     flote PLANA COMO UNA TABLA y rema con las esquinas hasta él · se endereza (tac) en el agua para hablar · el vaso del clavel, intacto · la
     orden, con la voz de la megafonía metida en la suya · «...La otra yo.» · Ramiro mira hacia Rejilla: en el horizonte, sobre la Torre, una
     raya de luz blanca se enciende y empieza a moverse por el cielo · «...Son las ocho.»
   scenePlazaAV (AVPLZ): la Plaza Mayor a las ocho (plazaMQ, con el reloj de la torre a las 8:00). La gente a lo suyo (Teo llega corriendo, Rosa
     con el pan, Pipa a saltitos) hasta que LA LUZ barre la plaza (hazCieloDN) y se quedan quietos · caen folios y DE ELLOS NACEN VECINOS GRISES
     (grisDN): el Severino gris, en el pretil, al lado del de verdad: «Ustedes no constan» · los grises empujan a los de verdad a sus cajas de ARCHIVO
     (Teo, Lina, Fermín, Próspero; Rosa, en la suya junto a la parada; Pipa se les escapa detrás del banco del siete) · EL CAMIÓN entra marcha
     atrás y les tiran las cajas encima (a Próspero no le cabe la chistera: asoma y salta la tapa) · CORTE AL MUELLE: el Capitán Niebla toca todo lo
     que robó (nieblaAlarmaAV) · las ondas y los DIN-DON llegan a la plaza; los grises tiemblan · Beige, con el megáfono de cono · DON CAUDAL abre
     su puerta delante del quiosco y los vecinos entran en fila, por orden alfabético · Ramiro y la Copia llegan corriendo y pegan a la vez: GOLPE
     DOBLE (peleaDN con `copia:`, en las negras de SON_AV.AVPLZ.golpes) · «¿Me copias?» «Lo que hace él.» · la pelea grande (los grises acaban
     hechos bolas de papel) · una Carmen gris descubre a Pipa: corre hasta Ramiro · la regadera de la parada: ¡CHOF! «...Esta sí.» · la Copia
     bajo el chorro de la fuente: «Esta no.» · dos becarios grises cogen la caja de Rosa y PIPA SE METE DE UN SALTO CON ELLA (no la deja sola);
     la tiran al camión; a Ramiro lo sujetan dos grises · «¡Ramiro!» · se los quita de dos patadas; el camión arranca (los becarios, encima) ·
     corre y no llega · «...Con Rosa, no.» · EL BARÓN (en su poste, junto a la fuente): delante, nada (silencio); se da la vuelta y ¡FUUUSH! ·
     vuela con la gabardina hinchada como una vela (ramiroVuelaAV), por encima de los tejados · el arco vuelve: más grises, que rodean a la Copia
     (Severino abre el paraguas: llueven folios) · EL RECUERDO del León del Caño (leonRecuerdoAV) · la llave de paso (llavePasoAV, la vuelta
     entera) · LA FUENTE A TOPE (fuenteTopeDN) barre la plaza y los grises se deshacen en cadena, en los ¡CHOF! de SON_AV.AVPLZ.chofs · Severino,
     empapado · «...Lo sabía él.»
   USA (con guarda y respaldo): de K (10_kit.js) camionDestruAV, nieblaAlarmaAV, baronLanzaAV, ramiroVuelaAV, leonRecuerdoAV, llavePasoAV;
     de C (65_musica.js) SON_AV.AVEST / SON_AV.AVPLZ (golpes, chofs, fush, llave…; ver plaTiemposAV); del kit de «Dr. No Consta» estanqueDN,
     grisDN, peleaDN, peleaDibujaDN, peleaFxDN, camionDN, cajaArchivoDN, foliosDN, hazCieloDN, fuenteTopeDN, onoDN y sus ayudas (proCorteDN,
     proEnDN, ochoClavesDN, ochoRegaderaDN, ochoManoDN); plazaMQ, ramDueloTN, copiaMT, vecTP, baronDraw, blastPx, chorroMT, vasoMT, drawPlaya.
   PUBLICA: EST_AV y PLA_AV (los sitios, por si otra escena los quiere: el poste del Barón, Caudal, el camión) y plaTiemposAV() (los instantes).
   Los bocadillos: POS[who] = la y en pantalla de la cabeza de quien habla (plaCabezaAV). Todo es función de t; sin ctx.filter.
   Ayudas: las del estanque empiezan por «est», las de la plaza por «pla».
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de SON_AV[escena][k], o el de reserva (SON_AV se declara después: solo se lee al dibujar) */
const plaSonAV = (esc, k, def) => { let Z = null; try { Z = typeof SON_AV !== 'undefined' ? SON_AV : null; } catch (e) { Z = null; } const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null;
  return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const plaR2AV = v => Math.round(v * 100) / 100;
const plaFnAV = n => { try { return typeof globalThis[n] === 'function' ? globalThis[n] : null; } catch (e) { return null; } };
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; la cámara: C[n] (argumentos de cEnc o una función de t) con un empuje lento */
function plaCorteAV(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
function plaCamAV(t, P, C) { const c0 = C[P.n], c = typeof c0 === 'function' ? c0(t) : Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(seg(t, P.a, P.b)));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* la y en pantalla de la cabeza (x, altura y, z): para los bocadillos (si está en la mitad de abajo, el bocadillo sube) */
const plaCabezaAV = (x, y, z) => z - CAM.z < 15 ? H : pxFoot(x, y, z)[1];
/* una trayectoria por claves [t, x, z] (suave entre una y otra) → [x, z] */
function plaClavesAV(K, t) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const a = K[i - 1], b = K[i], u = sm(seg(t, a[0], b[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
  const L = K[K.length - 1]; return [L[1], L[2]]; }
/* la velocidad de una trayectoria por claves (cm/s en x, para saber si anda) */
const plaVelAV = (K, t) => (plaClavesAV(K, t + .04)[0] - plaClavesAV(K, t - .04)[0]) / .08;
/* una onomatopeya grande pegada al mundo (onoDN), con tamaño mínimo para que se lea también en los planos abiertos */
function plaOnoAV(s, t, t0, x, y, z, o = {}) { if (t < t0 || t > t0 + (o.dur ?? .8) || typeof onoDN !== 'function') return; const ps = PS(z), k = (o.k ?? 1) * Math.max(1, (o.min ?? 1.2) / Math.max(.05, ps));
  onoDN(s, t, t0, x, y, z, { ...o, k }); }
/* RAMIRO de pie / andando / corriendo (ramDueloTN: el de las peleas, con gabardina) */
function plaRamAV(put_, t, x, z, o = {}) { if (typeof ramDueloTN === 'function') return ramDueloTN(put_, t, x, o.y ?? 0, z, o); if (typeof vecTP === 'function') vecTP(put_, t, 'ramiro', ramTP(t), x, z, { flip: o.flip }); return {}; }
const plaPasoAV = (t, per = .085) => Math.floor(t / per) % 2 ? 'walk1' : 'walk0';
/* LA COPIA (copiaMT, de «Sin tiempo para marchitarse»), con el clavel pegado con el celo */
function plaCopiaAV(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, { clavel: 1, ...o }); return {}; }

/* =====================================================================
   EL ESTANQUE · 7:55
   Planos: el estanque con niebla (general) · Ramiro flota (cerca) · EL CAMIÓN por la carretera del otro lado, entre la niebla · la trasera: la
   Copia se pone de pie en el canto y salta · ¡PLOF! (Ramiro abre un ojo) · LA COPIA REMA plana como una tabla · los dos (se endereza: tac) ·
   el vaso · plano y contraplano de la orden · «¿Tú?» · Ramiro mira al horizonte · LA RAYA DE LUZ sobre la Torre · «...Son las ocho.»
   ===================================================================== */
/* RAM: donde flota Ramiro (el de estanqueDN) · COP: donde se queda la Copia a su lado · CAE: donde cae ¡PLOF! · ROAD: la z de la carretera del
   otro lado (detrás de los sauces, delante del arco: el camión va de izquierda a derecha) · TORRE: Rejilla en el horizonte (x, z, alto en cm) */
const EST_AV = { RAM: [3200, 900], COP: [3075, 906], CAE: [3420, 1380], ROAD: 2290, VCAM: 300, Y_FLOTA: -16, Y_DUERME: -24, ROT: .72, Y_COPIA: -26,
  TORRE: { x: 3000 + 3000, z: 200000, h: 30000 },
  CAM: { gen: [3000, 1100, 1.0, -150, 30, 300, -150], ram: [3195, 900, 5.6, 4, 140, 500, -55], camion: [3060, 2290, .58, -160, 70, 300, -175], plof: [3560, 1750, 1.45, -70, 60, 420, -140],
    dos: [3138, 903, 4.4, -6, 120, 500, -55], ramC: [3205, 900, 8.2, -8, 150, 560, -45], copC: [3070, 906, 8.2, -8, 240, 560, -45], vaso: [3092, 906, 13, -14, 90, 600, -42],
    mira: [3150, 903, 5.4, -10, 330, 560, -38], raya: [3000, 2380, 1.2, -260, 10, 300, -170], fin: [3100, 1000, 1.6, -60, 120, 300, -120] } };
let EST_T_AV = null;
/* los instantes (SON_AV.AVEST o las cuentas): pasa (el camión cruza el claro), salta (la Copia salta de la trasera), plof (cae al agua),
   llega (deja de remar a su lado), endereza (tac: se pone de pie en el agua), vaso (lo saca del agua), enciende (la raya), mueve (empieza a moverse) */
function estTiemposAV() { if (EST_T_AV) return EST_T_AV; const S = AVEST, r2 = plaR2AV, G = (k, d) => plaSonAV('AVEST', k, d);
  const plof = G('plof', r2(S.plof + .55)); return EST_T_AV = { pasa: G('camion', r2(S.camion + .2)), salta: r2(plof - .95), plof, llega: r2(S.lagos - .2), endereza: G('tac', r2(S.lagos2 - .25)),
    vaso: G('vaso', r2(S.vaso + .15)), enciende: G('raya', r2(S.raya + .35)), mueve: r2(S.raya + 2.2), paladas: G('paladas', null) }; }
/* EL CAMIÓN por la carretera del otro lado: de x 1500 a 5600; v cm/s. Devuelve [x, recorrido] */
function estCamionPosAV(t) { const S = AVEST, v = EST_AV.VCAM, t0 = estTiemposAV().pasa - (3060 - 1500) / v, e = t - t0; return [1500 + v * e, v * e]; }
function estCamionAV(put_, t, T) { const [x, rec] = estCamionPosAV(t), z = EST_AV.ROAD; if (x < 400 || x > 6800) return null;
  const sal = t < T.salta + .1, items = (p2, t2, R) => { if (!sal) return; const q = R.en(R.u0 + 30, -20), u = seg(t, T.salta - .9, T.salta - .3);
    /* la Copia: una esquina asoma entre las cajas, se pone de pie en el canto de atrás y salta */
    if (u > 0) plaCopiaAV(p2, t, q[0] - 6, q[2] - 2, { y: q[1] - 40 * (1 - sm(u)), flip: true, a: clamp(u * 3), shadow: false, clavel: 0 }); };
  const o = { put_, anda: EST_AV.VCAM, recorrido: rec, cajas: undefined, rosa: false, items, tarjetas: false };
  if (typeof camionDestruAV === 'function') camionDestruAV(t, x, z, o); else if (typeof camionDN === 'function') camionDN(t, x, z, o);
  return [x, z]; }
/* RAMIRO EN EL AGUA: dormido boca arriba (la fedora sobre los ojos, recostado) hasta el ¡PLOF!; abre un ojo, se quita la fedora y se incorpora;
   despierto, flota y habla (ramDueloTN 'float'). Devuelve la cabeza (para el bocadillo) */
function estRamiroAV(put_, t, T, enAgua) { const S = AVEST, Q = EST_AV, [rx, rz] = Q.RAM, W_ = enAgua(put_, rz), bob = Math.sin(t * 1.3) * 1.6, d0 = T.plof + .5;
  if (t < d0 + .7) { const u = seg(t, d0, d0 + .5), rot = Q.ROT * (1 - sm(u)), y = lerp(Q.Y_DUERME, Q.Y_FLOTA, sm(u)) + bob, quita = t >= d0, ojo = t > T.plof + .15 ? 'o' : 's';
    const f = quita ? { p: 'reach', coat: 1, hat: 0, eye: 'w' } : { p: 'float', coat: 1, hat: 1, eye: ojo, baja: ojo === 's' ? 2 : 1, inclina: 1 };
    W_(rz - .3, () => { const id = ELENCO.ramiroMQ ? 'ramiroMQ' : 'ramiroKF', c = elencoCanvas(id, f), cell = pxCell(id, rz);
      if (typeof pelBlitDN === 'function') pelBlitDN(c, rx, y, rz, cell, { rot, flip: true }); else { const [fx, fy] = pxFoot(rx, y, rz); pxBlit(c, fx, fy, cell, { flip: true }); } });
    if (!quita && ojo === 's' && typeof becZzzMT === 'function') put_(rz - 1, () => becZzzMT(t, [rx + 6, y + 40, rz - 1], 1, 1));
    if (quita && typeof sombreroTN === 'function') { const v = seg(t, d0, d0 + .7), hy = y + 44 + 22 * Math.sin(PI * v) - 4 * v; put_(rz - 1, () => sombreroTN(rx + 3 - 2 * v, hy, rz - 1, .5 * Math.sin(PI * v))); }
    return [rx, y + 30, rz]; }
  const fW = win(t, S.tu - .1, S.tuE + .5) || win(t, T.enciende, S.ocho - .3), cerr = blinkAt(t, 1), eye = fW ? 'w' : win(t, S.fase3 + 1.2, S.fase3E + .4) || win(t, S.ocho, S.END) ? 'f' : cerr ? 's' : 'o';
  /* al mirar a Rejilla se da la vuelta (mira hacia el fondo: de espaldas no hay sprite; se queda de perfil, mirando a la derecha) */
  const mira = t >= S.mira - .2;
  if (typeof ramDueloTN === 'function') ramDueloTN(W_, t, rx, Q.Y_FLOTA + bob, rz, { p: 'float', eye, flip: !mira, shadow: false });
  return [rx, Q.Y_FLOTA + bob + 34, rz]; }
/* la palada de la Copia en t: −1…1 (cada palada de SON_AV.AVEST.paladas es un golpe de esquina, alternando lados) */
function estPaladaAV(t, T) { const L = Array.isArray(T.paladas) ? T.paladas : null; if (!L) return Math.sin((t - T.plof) * 7.5);
  let i = -1; for (let k = 0; k < L.length; k++) if (L[k] <= t) i = k; if (i < 0) return 0; const e = (t - L[i]) / .42; return (i % 2 ? -1 : 1) * Math.sin(PI * clamp(e)) * (e < 1 ? 1 : 0); }
/* LA COPIA: por el aire (de la trasera al agua) · bajo el agua un instante · PLANA, remando con las esquinas (cabecea, y en cada palada salpica
   una esquina) · al llegar, TAC: se endereza y se queda de pie en el agua, con un tercio hundido · el vaso del clavel sale del agua en su esquina */
function estCopiaAV(put_, t, T, enAgua, camPos) { const Q = EST_AV, [cx, cz] = Q.COP, [kx, kz] = Q.CAE;
  if (t < T.salta) return null;
  if (t < T.plof) { /* el salto: desde la trasera del camión (en el instante del salto) en parábola hasta el agua, girando */
    const [x0] = estCamionPosAV(T.salta), A = [x0 - 380, 170, Q.ROAD], u = seg(t, T.salta, T.plof), x = lerp(A[0], kx, u), z = lerp(A[2], kz, u), y = lerp(A[1], 0, u) + 4 * u * (1 - u) * 260;
    plaCopiaAV(put_, t, x, z, { y, rot: u * 5.5, flip: true, shadow: false, clavel: 0 }); return [x, y + 50, z]; }
  const ondas = []; const e = t - T.plof;
  if (e < .5) return [kx, 0, kz];
  /* REMA: de CAE a COP en (llega − plof − .5) s, plana (rot π/2), con el canto de delante hacia Ramiro */
  const t1 = T.llega, u = seg(t, T.plof + .5, t1), x = lerp(kx, cx, sm(u)), z = lerp(kz, cz, sm(u)), pal = estPaladaAV(t, T), W_ = enAgua(put_, z);
  if (t < T.endereza) { const sube = clamp((e - .5) / .4), y = lerp(-30, -3, sube) + (u < 1 ? .8 * pal : Math.sin(t * 2) * .8), tumba = u < 1 ? .9 + .1 * Math.abs(pal) : 1;
    plaCopiaAV(W_, t, x, z - 30, { y, tumba, tumbaDir: 1, rot: u < 1 ? .06 * pal : 0, flip: false, shadow: false, gotas: 1, mojada: 1, clavel: 0 });
    return [x, 20, z]; }
  /* de pie en el agua: el tac (un saltito al enderezarse) y luego se mece */
  const v = seg(t, T.endereza, T.endereza + .3), y = Q.Y_COPIA + (v < 1 ? 26 * Math.sin(PI * v) : 0) + Math.sin(t * 1.4 + 1) * 1.5, rot = -PI / 2 * (1 - sm(v));
  plaCopiaAV(W_, t, cx, cz, { y, ...(v < 1 ? { tumba: 1 - sm(v), tumbaDir: 1 } : {}), flip: false, shadow: false, gotas: 1, mojada: 1, clavel: 0 });
  /* el vaso: sale del agua en su esquina (y se queda en alto mientras habla) */
  const vs = seg(t, T.vaso - .3, T.vaso + .6); if (vs > 0) put_(cz - 3, () => { if (typeof vasoMT === 'function') vasoMT(cx + 24, lerp(-14, 18, sm(vs)) + Math.sin(t * 1.4 + 1) * 1.5, cz - 3, { nivel: .8, mustio: .3, lado: 1, petalos: 3, tallo: .8, t }); });
  return [cx, y + 52, cz]; }
/* REJILLA EN EL HORIZONTE: unas torres grises en la bruma y LA TORRE SINERGIA (la más alta, con la cúpula del Gran Escáner); desde `enciende`,
   en lo alto, un punto de luz que se abre en una RAYA BLANCA hacia el cielo y desde `mueve` barre (gira) hacia la derecha */
function estRejillaAV(t, T, k = 1) { const R = EST_AV.TORRE, z = R.z; if (z - CAM.z < 100) return; const s = PS(z), base = PJ(R.x, 0, z);
  ctx.save(); const col = (a, c = [150, 156, 172]) => `rgba(${c},${a * k})`;
  for (let i = -9; i <= 9; i++) { const x = R.x + i * 2600 + (hsh(i, 3) - .5) * 900, h = (i === 0 ? 0 : (6000 + hsh(i, 4) * 16000) * (1 - Math.abs(i) / 14)), w = 900 + hsh(i, 5) * 900; if (h <= 0) continue;
    const a = PJ(x - w / 2, -h, z), b = PJ(x + w / 2, 0, z); ctx.fillStyle = col(.5 - Math.abs(i) * .02); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  /* la torre: fuste, coronación escalonada y la cúpula */
  const tw = 2400, a = PJ(R.x - tw / 2, -R.h, z), b = PJ(R.x + tw / 2, 0, z); ctx.fillStyle = col(.62, [136, 142, 160]); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const c1 = PJ(R.x - tw * .36, -R.h - 1800, z), c2 = PJ(R.x + tw * .36, -R.h, z); ctx.fillRect(c1[0], c1[1], c2[0] - c1[0], c2[1] - c1[1]);
  const d = PJ(R.x, -R.h - 1800, z); ctx.beginPath(); ctx.ellipse(d[0], d[1], tw * .3 * s, tw * .22 * s, 0, PI, TAU); ctx.fill();
  ctx.fillStyle = col(.16, [230, 232, 240]); for (let f = 0; f < 22; f++) { const yy = PJ(0, -R.h * (f + .5) / 23, z)[1]; ctx.fillRect(a[0] + 2, yy, b[0] - a[0] - 4, Math.max(1, s * 90)); }
  ctx.restore(); }
function estRayaAV(t, T, hz) { const R = EST_AV.TORRE, z = R.z; if (t < T.enciende - .1 || z - CAM.z < 100) return; const top = PJ(R.x, -R.h - 2300, z), on = sm(seg(t, T.enciende, T.enciende + .5)), sube = sm(seg(t, T.enciende + .25, T.enciende + 1.4));
  const ang = -.04 + .62 * sm(seg(t, T.mueve, T.mueve + 6)) + .012 * Math.sin(t * 9), L = H * 2.4 * sube, fl = .9 + .1 * hsh(Math.floor(t * 40), 3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, hz)); ctx.clip(); const p = toPx(top); ctx.globalCompositeOperation = 'lighter';
  /* el destello en lo alto */
  { const r = H * (.05 + .05 * on), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(240,255,246,${.9 * on})`); g.addColorStop(.3, `rgba(170,255,210,${.4 * on})`); g.addColorStop(1, 'rgba(120,255,190,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }
  if (sube > .01) { ctx.translate(p[0], p[1]); ctx.rotate(ang); const w0 = H * .004, w1 = H * .05;
    let g = ctx.createLinearGradient(-w1 * 3, 0, w1 * 3, 0); g.addColorStop(0, 'rgba(120,255,180,0)'); g.addColorStop(.5, `rgba(150,255,200,${.16 * fl})`); g.addColorStop(1, 'rgba(120,255,180,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-w0 * 3, 0); ctx.lineTo(w0 * 3, 0); ctx.lineTo(w1 * 3, -L); ctx.lineTo(-w1 * 3, -L); ctx.closePath(); ctx.fill();
    g = ctx.createLinearGradient(-w1, 0, w1, 0); g.addColorStop(0, 'rgba(200,255,225,0)'); g.addColorStop(.5, `rgba(250,255,250,${.75 * fl})`); g.addColorStop(1, 'rgba(200,255,225,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-w0, 0); ctx.lineTo(w0, 0); ctx.lineTo(w1 * .5, -L); ctx.lineTo(-w1 * .5, -L); ctx.closePath(); ctx.fill(); }
  ctx.restore(); T0(); }
function sceneEstanqueAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVEST, T = estTiemposAV(), Q = EST_AV;
  const C = { ...Q.CAM, rema: tt => { const u = sm(seg(tt, T.plof + .5, T.llega)); return cEnc(lerp(3380, 3150, u), lerp(1330, 960, u), lerp(2.6, 3.6, u), -6, 120, lerp(560, 420, u), -70); } };
  const P = plaCorteAV(t, [[S.A, 'gen', 1.06], [S.flota + 3.3, 'ram', 1.04], [S.camion, 'camion', 1.02], [T.salta - 1.1, 'plof', 1.03], [T.plof + .45, 'ram', 1.02], [T.plof + 1.6, 'rema', 1],
    [S.lagos - .15, 'dos', 1.03], [S.vaso - .1, 'vaso', 1.04], [S.aqui - .12, 'ramC', 1.02], [S.firmada - .12, 'copC', 1.04], [S.fase3 - .12, 'dos', 1.02], [S.quien - .12, 'ramC', 1.02],
    [S.yo - .12, 'copC', 1.02], [S.tu - .12, 'ramC', 1.0], [S.otrayo - .12, 'copC', 1.04], [S.mira - .1, 'mira', 1.03], [S.raya - .1, 'raya', 1.04], [S.ocho - .15, 'ramC', 1.03], [S.ochoE + .2, 'fin', 1.04]]);
  camSet(plaCamAV(t, P, C)); fill('#a8b4bc');
  const [rx, rz] = Q.RAM, ondas = [], k0 = Math.floor(t / 1.3) * 1.3; ondas.push({ x: rx, z: rz, t0: k0, k: .6 }, { x: rx, z: rz, t0: k0 - .65, k: .5 });
  ondas.push({ x: Q.CAE[0], z: Q.CAE[1], t0: T.plof, k: 2.2 }, { x: Q.CAE[0], z: Q.CAE[1], t0: T.plof + .35, k: 1.4 }, { x: rx, z: rz, t0: T.plof + .5, k: 1.2 });
  /* las paladas de la Copia: un anillo por palada mientras rema; el tac */
  for (let i = 0; i < 6; i++) { const tp = T.plof + .9 + i * .84; if (tp > T.llega) break; const u = sm(seg(tp, T.plof + .5, T.llega)); ondas.push({ x: lerp(Q.CAE[0], Q.COP[0], u), z: lerp(Q.CAE[1], Q.COP[1], u), t0: tp, k: .7 }); }
  ondas.push({ x: Q.COP[0], z: Q.COP[1], t0: T.endereza + .2, k: 1 });
  let cab = { ramiro: null, copia: null }, camPos = null;
  const items = put_ => { const enAgua = typeof enAguaCV === 'function' ? (p, z) => enAguaCV(p, z) : (p => p);
    put_(Q.TORRE.z, () => estRejillaAV(t, T, P.n === 'raya' || P.n === 'mira' || P.n === 'fin' ? 1.5 : .8));
    /* el camión, en los planos abiertos (en los cerrados la niebla se lo come) */
    if (!/^(ram|ramC|copC|dos|vaso)$/.test(P.n)) camPos = estCamionAV(put_, t, T); cab.ramiro = estRamiroAV(put_, t, T, enAgua); cab.copia = estCopiaAV(put_, t, T, enAgua, camPos); };
  if (typeof estanqueDN === 'function') estanqueDN(t, { niebla: P.n === 'raya' ? .55 : .8, amanece: 1, ondas, items, patos: [{ x: 1900 + Math.sin(t * .2) * 40, z: 1420, dir: 1 }, { x: 1840 + Math.sin(t * .2 + .4) * 40, z: 1450, dir: 1, cria: true }, { x: 1780 + Math.sin(t * .2 + .8) * 40, z: 1440, dir: 1, cria: true }] });
  else { items(put); flush(); }
  /* los faros del camión en la niebla */
  if (camPos && typeof LGT === 'function') { const p = toPx(PJ(camPos[0] + 300, -60, camPos[1] - 100)); LGT(p[0], p[1], 120 * PS(camPos[1]) * U, '255,236,190', .5); }
  /* ¡PLOF! */
  plaOnoAV('¡PLOF!', t, T.plof, Q.CAE[0], 70, Q.CAE[1], { col: '#cfe8ff', k: 1.3, dur: .9, bote: true, min: 1.6 });
  if (typeof pelSalpicaDN === 'function' && t >= T.plof && t < T.plof + .9) pelSalpicaDN(t, T.plof, Q.CAE[0], 0, Q.CAE[1], 1.6);
  if (t >= T.endereza && t < T.endereza + .6) plaOnoAV('tac', t, T.endereza + .05, Q.COP[0], 60, Q.COP[1] - 2, { col: '#e8eef8', k: .8, dur: .5, min: 1 });
  /* la raya de luz, por encima de la orilla de allá */
  const hz = toPx(PJ(CAM.x, -60, 1900))[1]; estRayaAV(t, T, hz);
  postFx(t, typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.tono ? SITIOS2_DN.tono.estanque : { tone: [250, 242, 240], vig: .42 });
  /* los bocadillos: Ramiro y la Copia (la cabeza en pantalla) */
  if (cab.ramiro) POS.ramiro = plaCabezaAV(...cab.ramiro); if (cab.copia) POS.copia = plaCabezaAV(...cab.copia);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, S.END - .5, S.END - .03)); }

/* =====================================================================
   LA PLAZA · 8:00
   El reloj de la torre marca las ocho (plazaMQ va de 10 a 22: plaPlazaAV le da la hora de verdad al reloj y el puesto de Carmen).
   ===================================================================== */
/* LOS SITIOS (cm; la fuente en (0, 1000), su pretil delante a z 787 y 50 de alto; la parada del siete a la derecha: el poste en (1180, 520) y su
   banco en (1300, 566), con la regadera de «Panorama»):
   SEV: Severino de pie en el pretil (x, z, y) · SEVG: su copia gris, a su lado · POSTE: el secamanos del Barón (SECADOR PÚBLICO · GRATIS, junto a la
   fuente, sopla hacia la derecha) y RB: donde se para Ramiro delante · CAUDAL: la esquina de la izquierda (abre hacia la derecha) · BEIGE y
   CARRITO: Beige con el megáfono y su carrito de helados · CAMION: el centro de la caja de carga (la cabina a la derecha) · REG: la regadera de la
   parada, junto al banco · BANCO: debajo se esconde Pipa · CHORRO / CF: el chorro de la fuente y la Copia debajo · LLAVE: la llave de paso
   delante del pilón (LLC: donde se agacha la Copia) · RF: Ramiro en la pelea (la Copia, DCOPIA cm a su izquierda: espalda con espalda) · ROSACAJA:
   la caja de Rosa en el suelo (la guardan dos becarios grises) · CAJAS: las de los principales ([x, z, etiqueta, quién, u y w en el camión]) */
const PLA_AV = { SEV: [-130, 780, 50], SEVG: [80, 780, 50], POSTE: [470, 610], RB: [575, 612], CAUDAL: [-1660, 930], BEIGE: [-1930, 570], CARRITO: [-2230, 860],
  CAMION: [1720, 900], REG: [1196, 0, 598], BANCO: [1300, 566], CHORRO: [30, 150, 935], CF: [212, 752], LLAVE: [-205, 0, 772], LLC: [-247, 760],
  RF: [880, 700], ROSACAJA: [1480, 742], DCOPIA: 92, VCAM: 520, R0: [-900, 700],
  CAJAS: [[1010, 742, 'TEO CAZORLA (ORIGINAL)', 'teo', -250, 40], [1130, 760, 'LINA · 47 (ORIGINAL)', 'linaI', -180, 46], [1250, 742, 'FERMÍN ARRIETA (ORIGINAL)', 'fermin', -110, 44],
    [1370, 760, 'PRÓSPERO COPETE (ORIGINAL)', 'prospero', -40, 40]],
  /* los de verdad al empezar: [id, x, z, cara, v] (v: llegan andando a ese sitio a v cm/s y se quedan quietos cuando les pasa la luz; los que no van
     en caja se van a Caudal por orden alfabético) */
  VEC: [['rosa', 1080, 690, null, -55], ['teo', 400, 700, null, 210], ['linaI', 690, 742], ['fermin', 800, 738, { blush: true }], ['prospero', 1010, 800, { sash: true }, -38], ['pipa', 230, 660, null, 75],
    ['clemencia', 1120, 810, null, -38], ['carmen', -620, 690], ['anselmo', -1300, 860, null, 40], ['tito', -1020, 760, null, -95], ['hortensia', 620, 900], ['ines', -380, 900, null, 30], ['mateo', 1300, 960, null, -30], ['lucia', -900, 960, null, 25]],
  /* las copias grises que nacen al barrer la luz: [id, x, z, y, nace (s desde AVPLZ.nacen)] */
  GRIS1: [['severino', 80, 780, 50, .3], ['valeria', -420, 700, 0, 1.0], ['teo', 330, 696, 0, 1.6], ['carmen', 1610, 640, 0, 2.1], ['nora', 120, 640, 0, 2.5], ['ivan', 880, 680, 0, 2.8],
    ['anselmo', -1180, 860, 0, 3.1], ['lucia', -700, 900, 0, 3.3], ['mateo', 760, 900, 0, 3.5], ['ines', 1180, 860, 0, 3.7], ['tito', -260, 640, 0, 3.9], ['rosa', 1010, 640, 0, 4.1]],
  /* el orden alfabético de la evacuación (los que entran en Caudal) */
  ALFA: ['anselmo', 'carmen', 'clemencia', 'hortensia', 'ines', 'lucia', 'mateo', 'tito'] };
let PLA_T_AV = null;
/* LOS INSTANTES (SON_AV.AVPLZ con guarda; si no, las cuentas): haz1/haz2 (las dos pasadas de la luz), folios1/folios2, camion (el camión llega
   marcha atrás: llega), carga (cada caja que sube), niebla (se ilumina), ondas (el sonido llega a la plaza), caudal (abre), golpes (la pelea:
   negras), chof (la regadera), rosa (la caja de Rosa: la cogen, sube), arranca, fush, gira (la llave: de, a), abre (la fuente) */
function plaTiemposAV() { if (PLA_T_AV) return PLA_T_AV; const S = AVPLZ, r2 = plaR2AV, G = (k, d) => plaSonAV('AVPLZ', k, d), q = G('negra', .375);
  const hz = G('haz', [r2(S.barrido + .1), r2(S.barrido + 5.3)]), fo = G('folios', [r2(S.nacen - .4), r2(S.nacen + 5.6)]), h2 = G('haz2', [r2(S.mas + .2), r2(S.mas + 4.4)]), ll = G('llave', [r2(S.llave + .2), S.revienta]);
  const T = { q, haz1: hz, folios1: fo[0], haz2: h2, folios2: r2(h2[0] + 1.2),
    llega: G('frena', r2(S.camion + 2.1)), niebla: G('alarma', r2(S.alarma + .1)), ondas: r2(S.suena + 3.8), abreCaudal: G('caudal', r2(S.caudal + .3)),
    chof: G('chof', r2(S.chof + .3)), arranca: G('arranca', r2(S.arranca + .1)), fush: G('fush', r2(S.fush + .02)), chistera: G('chistera', r2(S.nocabeE + .05)),
    gira: ll, abre: G('revienta', S.revienta), recuerdo: S.recuerdo, nacen: G('nacen', null), nacen2: G('nacen2', null), chofs: G('chofs', null), cano: G('cano', [r2(S.cano + .2), r2(S.cajaRosa - .2)]) };
  T.coge = r2(T.chof - .3);
  /* las cajas: empujan (una cada .7 s) y suben al camión (una cada .4 s desde que llega) */
  const cj = G('cajas', [.5, 1.6, 2.8, 3.9, 5.1].map(d => r2(S.empujan + d))), cg = G('carga', [r2(S.camion + 2.8), r2(S.camion + 3.4)]);
  T.mete = [cj[0], cj[1], cj[2], cj[3]]; T.carga = [cg[0], r2(cg[0] + .12), cg[1], r2(cg[1] + .12)];
  T.rosaMete = cj[4] ?? r2(S.empujan + 5.1); T.pipaHuye = r2(S.empujan + 2.4); T.pipaSale = r2(S.carmen + .35); T.rosaCoge = G('cajaRosa', r2(S.cajaRosa + .4)) - .15; T.pipaSalta = r2(S.cajaRosa + 1.25); T.rosaSube = r2(S.cajaRosa + 2.3);
  /* la evacuación: uno cada .55 s */
  const en = G('entran', [r2(S.caudal + 1.4), r2(S.pelea + 1.5)]); T.entra = PLA_AV.ALFA.map((id, i, L) => r2(lerp(en[0] + .3, en[1], i / (L.length - 1)))); T.cierraCaudal = r2(S.pelea2 + 2.0);
  /* LA PELEA: los golpes de la música (SON_AV.AVPLZ.golpes, en negras) o la rejilla de negras; se reparten en la del golpe doble y la grande */
  const gDef1 = [0, 2, 5, 7, 10, 12, 15].map(k => r2(S.paf + .38 + k * q)), gDef2 = [0, 2, 4, 7, 9, 12, 14, 17, 19, 22, 24, 27, 30].map(k => r2(S.pelea2 + .32 + k * q));
  let gol = G('golpes', null); if (!Array.isArray(gol)) gol = null; else gol = gol.map(v => typeof v === 'number' ? v : v && v.t).filter(v => Number.isFinite(v));
  const g1 = gol ? gol.filter(v => v >= S.paf && v < S.copias - .4) : [], g2 = gol ? gol.filter(v => v >= S.pelea2 && v < S.carmen - .5) : [];
  T.g1 = g1.length >= 4 ? g1 : gDef1; T.g2 = g2.length >= 6 ? g2 : gDef2;
  const kk = G('golpesK', null); T.k = Array.isArray(kk) && gol && kk.length >= gol.length ? kk : null; T.gol = gol;
  return PLA_T_AV = T; }
/* el reloj de la torre a la hora de verdad (plazaMQ empieza a las diez): se le cambia la hora a barHoraMQ solo mientras pinta */
function plaPlazaAV(t, o) { const H0 = typeof barHoraMQ === 'function' ? barHoraMQ : null, hr = o.reloj; let R = null;
  if (H0 && hr != null) barHoraMQ = h => ({ ...H0(h), hora: hr });
  try { R = typeof plazaMQ === 'function' ? plazaMQ(t, o) : null; } finally { if (H0) barHoraMQ = H0; }
  if (!R) { fill('#8aa4c0'); if (typeof drawPlaza === 'function') drawPlaza(t, { ren: 1, hour: hr ?? 8, items: o.items, fx: o.fx }); }
  return R; }
LOAD_AV.push(['Llenando el carrito de helados de Beige…', () => { if (typeof NX !== 'undefined' && !NX.cart && typeof paintCart === 'function') NX.cart = paintCart(); }]);
/* ---------- quién empuja a quién (los grises de GRIS1): [índice en GRIS1, índice en VEC (el de verdad), índice de caja (−1: la de Rosa; −2: Pipa, que se escapa)] ---------- */
const PLA_EMP_AV = [[2, 1, 0], [8, 2, 1], [5, 3, 2], [9, 4, 3], [11, 0, -1], [4, 5, -2]];
/* las víctimas de la pelea que salen de GRIS1 (los demás nacen de un folio junto a la pelea): [golpe, lado ('a' Ramiro | 'b' la Copia), índice] */
const PLA_VIC1_AV = [[0, 'a', 2], [0, 'b', 0], [1, 'a', 8], [1, 'b', 10], [2, 'a', 5], [2, 'b', 1], [3, 'a', 9], [3, 'b', 4], [4, 'a', 11], [4, 'b', 7]];
const PLA_IDS_AV = ['teo', 'valeria', 'severino', 'carmen', 'anselmo', 'mateo', 'lucia', 'nora', 'ines', 'ivan', 'tito', 'rosa'];
const plaIdAV = id => ELENCO[id] ? id : 'teo';
/* EL PLAN (una vez): por dónde van Ramiro y la Copia, los golpes y las víctimas, y lo que hace cada gris de GRIS1 */
let PLA_P_AV = null;
function plaPlanAV() { if (PLA_P_AV) return PLA_P_AV; const S = AVPLZ, T = plaTiemposAV(), Q = PLA_AV, r2 = plaR2AV, d = Q.DCOPIA, [rx0, rz] = Q.RF;
  /* ----- RAMIRO: entra corriendo · pelea en RF · va a la regadera · vuelve · lo sujetan dos grises · corre detrás del camión y se para ----- */
  const xReg = Q.REG[0] - 28, zReg = Q.REG[2] + 30;
  const KR = [[r2(S.pelea - .5), Q.R0[0] - 200, rz], [r2(S.pelea + .1), Q.R0[0], rz], [r2(S.paf - .3), rx0, rz], [r2(S.carmen + .6), rx0, rz], [r2(T.coge - .1), xReg, zReg], [r2(T.chof + 1.2), xReg, zReg],
    [r2(S.cajaRosa - .4), 1080, 690], [r2(T.arranca + .6), 1080, 690], [r2(S.corre - .1), 1150, 690]];
  const tCorre = r2(S.corre + .02), xPara = 2650, tPara = r2(S.corre + 3.7), [bx, bz] = Q.RB;
  const R = t => { if (t >= S.baron - .3) { const u = seg(t, S.vuelta + .6, T.fush - .1); return [bx + 25 * sm(u), bz]; }
    if (t <= tCorre) return plaClavesAV(KR, t); const e = Math.min(t, tPara) - tCorre, v = 470, x = 1150 + v * e * sm(clamp(e / .35));
    return [Math.min(xPara + 60, x), lerp(690, 520, sm(clamp(e / .6)))]; };
  const corriendo = t => (t > S.pelea && t < S.paf - .3) || (t > tCorre && t < tPara);
  /* ----- LA COPIA: entra a tacs rápidos detrás de él · espalda con espalda · se va al caño · bajo el chorro · se queda junto a la fuente ----- */
  const KC = [[r2(S.pelea - .2), Q.R0[0] - 300, rz], [r2(S.pelea + .5), Q.R0[0] - 120, rz], [r2(S.paf - .2), rx0 - d, rz], [r2(S.carmen + .2), rx0 - d, rz], [r2(S.cano - .25), Q.CF[0], Q.CF[1]]];
  const C = t => plaClavesAV(KC, t);
  /* ----- LOS GOLPES ----- */
  const V = {}, golpes = [], off = { voladora: 108, giro: 86, patada: 82, puno: 72, canto: 70, empujon: 70 };
  const tipos1 = ['voladora', 'patada', 'puno', 'giro', 'patada', 'canto', 'voladora'], tipos2 = ['patada', 'puno', 'voladora', 'canto', 'giro', 'patada', 'puno', 'voladora', 'patada', 'giro', 'canto', 'puno', 'voladora', 'patada', 'giro', 'voladora'];
  const onos = { voladora: '¡ZAS!', giro: '¡PLAF!', patada: '¡PAF!', puno: '¡PAF!', canto: '¡ZAS!' };
  const de1 = {}; for (const [g, lado, i] of PLA_VIC1_AV) de1[lado + g] = i;
  const tipoK = (t, def, i) => { if (!T.k || !T.gol) return def; const j = T.gol.indexOf(t); if (j < 0) return def; const k = T.k[j]; return k === 1 ? 'voladora' : k === 2 ? 'giro' : i % 2 ? 'patada' : 'puno'; };
  const lista = T.g1.map((t, i) => ({ t, tipo: tipoK(t, tipos1[i % tipos1.length], i), i, fase: 1 })).concat(T.g2.map((t, i) => ({ t, tipo: tipoK(t, tipos2[i % tipos2.length], i), i: i + T.g1.length, fase: 2 })));
  lista.forEach(({ t, tipo, i, fase }) => {
    const [rx] = R(t), [cx] = C(t), dtC = fase === 1 ? .04 : .07, ia = 'a' + i, ib = 'b' + i, zA = rz + (i % 2 ? -8 : 7), zB = rz + (i % 2 ? 6 : -6);
    const tA = [rx + off[tipo], zA], tB = [cx - off[tipo] - (tipo === 'voladora' ? 10 : 0), zB];
    for (const [id, tg, lado] of [[ia, tA, 'a'], [ib, tB, 'b']]) { const g1 = de1[lado + i]; let src = null;
      if (g1 != null) { const G = Q.GRIS1[g1]; src = PLA_EMP_AV.find(e => e[0] === g1) ? null : [G[1], G[3], G[2]]; V[id] = { vec: plaIdAV(G[0]), sp: tg, t, de: src, g1, ap: [r2(t - 1.5), r2(t - .38)] }; }
      else V[id] = { vec: plaIdAV(PLA_IDS_AV[(i * 2 + (lado === 'a' ? 0 : 1)) % PLA_IDS_AV.length]), sp: tg, t, nace: r2(t - 1.6), ap: [r2(t - 1.6), r2(t - .4)] }; }
    golpes.push({ t, quien: 'ramiro', a: ia, tipo, ono: onos[tipo], copia: ib, dtCopia: dtC, ...(i % 4 === 3 ? { final: 'blanco' } : {}) }); });
  /* los grises que empujan: después de meter a su original se quedan junto a la caja; los que son víctima salen de ahí */
  const emp = {}; PLA_EMP_AV.forEach(([g, v, c], j) => { emp[g] = { v, c, j }; });
  for (const id in V) { const Vv = V[id]; if (Vv.g1 == null || Vv.de) continue; const e = emp[Vv.g1]; Vv.de = plaGrisRestoAV(e, T); }
  /* LOS DOS QUE SUJETAN A RAMIRO (cajaRosa): nacen a sus lados y él se los quita de dos patadas al gritar Rosa */
  const [hx, hz] = R(S.cajaRosa + .2), k1 = r2(S.ramiroE + .1), k2 = r2(k1 + .5);
  V.h1 = { vec: 'valeria', sp: [hx + 44, hz + 4], t: k1, nace: r2(S.cajaRosa - .2), ap: [S.cajaRosa - .2, S.cajaRosa - .1], agarra: 1 }; V.h2 = { vec: 'teo', sp: [hx - 50, hz - 4], t: k2, nace: r2(S.cajaRosa), ap: [S.cajaRosa, S.cajaRosa + .1], agarra: -1 };
  golpes.push({ t: k1, quien: 'ramiro', a: 'h1', tipo: 'patada', ono: '¡PAF!' }, { t: k2, quien: 'ramiro', a: 'h2', tipo: 'giro', ono: '¡PLAF!', final: 'blanco' });
  golpes.sort((a, b) => a.t - b.t);
  return PLA_P_AV = { R, C, corriendo, V, golpes, tCorre, tPara, xPara }; }
/* dónde se queda el gris que empujó (junto a la caja de su original) */
function plaGrisRestoAV(e, T) { const Q = PLA_AV; if (!e) return null; if (e.c >= 0) { const B = Q.CAJAS[e.c]; return [B[0] - 70, 0, B[1] + 2]; } if (e.c === -1) return [Q.ROSACAJA[0] - 80, 0, Q.ROSACAJA[1] - 30]; const V = Q.VEC[5]; return [V[1] - 56, 0, V[2] + 2]; }
/* la posición de una víctima en t ([x, y, z]: llega a saltitos desde `de` o nace de un folio en su sitio) y lo que se ve */
function plaVictimaAV(Vv, t) { const [x1, z1] = Vv.sp; if (Vv.nace != null) return { p: [x1, 0, z1], a: 1 };
  const [x0, y0, z0] = Vv.de || [x1 + 260, 0, z1], u = seg(t, Vv.ap[0], Vv.ap[1]), x = lerp(x0, x1, sm(u)), z = lerp(z0, z1, sm(u)), y = lerp(y0, 0, sm(u)) + (u > 0 && u < 1 ? 9 * Math.abs(Math.sin(u * PI * 4)) : 0);
  return { p: [x, y, z], a: 1 }; }
/* ---------- LOS DE VERDAD: dónde está cada uno en t (null: en su caja o dentro de Caudal) ---------- */
function plaVecPosAV(i, t, T) { const S = AVPLZ, Q = PLA_AV, [id, x0, z0, , v] = Q.VEC[i], e = PLA_EMP_AV.find(q => q[1] === i), tS = T.haz1[0] + 1.4;
  /* la mañana: cada uno a lo suyo (llega andando, corriendo, dando saltitos) hasta que le pasa la luz y se queda quieto */
  if (v && t < tS) return { x: x0 - v * (tS - t), z: z0, mueve: true, mira: Math.sign(v), y: id === 'pipa' ? 7 * Math.abs(Math.sin(t * 7)) : 0 };
  /* los que van en caja: empujados hasta ella; Pipa se escapa detrás del banco de la parada y luego sale corriendo */
  if (e) { const m = e[2] === -1 ? T.rosaMete : e[2] === -2 ? T.pipaHuye : T.mete[e[2]], B = e[2] >= 0 ? Q.CAJAS[e[2]] : e[2] === -1 ? Q.ROSACAJA : null;
    if (B) { if (t >= m) return null; const u = seg(t, m - 1.6, m); return { x: lerp(x0, B[0], sm(u)), z: lerp(z0, B[1], sm(u)), mueve: u > 0 && u < 1, empujado: u > 0, mira: Math.sign(B[0] - x0) }; }
    /* Pipa */ const B2 = [Q.BANCO[0] + 20, Q.BANCO[1] + 36], u = seg(t, m, m + 2.0);
    if (t < T.pipaSale) return { x: lerp(x0, B2[0], sm(u)), z: lerp(z0, B2[1], sm(u)), mueve: u > 0 && u < 1, mira: 1, susto: u > 0 };
    const D = plaPlanAV(), [rx, rzz] = D.R(T.chof), H1 = [rx - 70, rzz + 4], v = seg(t, T.pipaSale, T.pipaSale + 1.3);
    if (t < T.pipaSalta - 1.0) return { x: lerp(B2[0], H1[0], sm(v)), z: lerp(B2[1], H1[1], sm(v)), mueve: v > 0 && v < 1, mira: -1, susto: 1 };
    if (t >= T.pipaSalta) return null; const w = seg(t, T.pipaSalta - 1.0, T.pipaSalta), RC = plaRosaCajaAV(T.pipaSalta, T), y = Math.sin(w * PI) * 46 * sm(clamp((w - .6) / .4)) + lerp(0, RC[1] + 40, sm(clamp((w - .7) / .3)));
    return { x: lerp(H1[0], RC[0], sm(w)), z: lerp(H1[1], RC[2] - 2, sm(w)), y, mueve: w < .8, mira: 1, susto: 1 }; }
  /* los que se van a Caudal: andan hasta su puerta y entran en su turno */
  const k = Q.ALFA.indexOf(id); if (k < 0) return { x: x0, z: z0 };
  const te = T.entra[k], door = [Q.CAUDAL[0] + 70, Q.CAUDAL[1] - 6], dist = Math.hypot(door[0] - x0, door[1] - z0), t0 = Math.min(te - .8, Math.max(T.ondas + .5, te - dist / 340));
  if (t >= te) return null; const Wq = [door[0] + 230 + 40 * (k % 3), door[1] - 40], u = seg(t, t0, te - .55), w = seg(t, te - .55, te);
  /* en fila: primero hasta delante de Caudal y luego, en su turno, por la puerta */
  const x = w > 0 ? lerp(Wq[0], door[0], w) : lerp(x0, Wq[0], u), z = w > 0 ? lerp(Wq[1], door[1], w) : lerp(z0, Wq[1], u);
  return { x, z, mueve: (u > 0 && u < 1) || w > 0, mira: -1, entra: clamp((t - (te - .3)) / .3) }; }
/* la caja de Rosa en t: en el suelo · en brazos de los dos becarios · volando al camión · en el camión → [x, y, z, enCamion] */
function plaRosaCajaAV(t, T) { const Q = PLA_AV, [bx, bz] = Q.ROSACAJA; if (t < T.rosaCoge) return [bx, 0, bz, false];
  const lev = sm(seg(t, T.rosaCoge, T.rosaCoge + .5)); if (t < T.rosaSube) return [bx + 30 * seg(t, T.pipaSalta + .2, T.rosaSube), 36 * lev + 4 * Math.abs(Math.sin(t * 12)), bz, false];
  const R = typeof camionPisoDN === 'function' ? camionPisoDN(t, ...plaCamionXZAV(t, T), {}) : null, D = R ? R.en(56, -36) : [Q.CAMION[0] + 56, 118, Q.CAMION[1] - 36], tg = [D[0], D[1] + 52, D[2]];
  const u = seg(t, T.rosaSube, T.rosaSube + .5); if (u >= 1) return [tg[0], tg[1], tg[2], true];
  return [lerp(bx + 30, tg[0], u), lerp(36, tg[1], u) + Math.sin(u * PI) * 70, lerp(bz, tg[2], u), false]; }
/* EL CAMIÓN: entra marcha atrás (de la derecha), aparcado, arranca hacia la derecha → [x, z]; su velocidad (cm/s, con signo) y lo andado */
function plaCamionXZAV(t, T) { const S = AVPLZ, [x0, z0] = PLA_AV.CAMION; if (t < T.llega) { const u = seg(t, S.camion, T.llega); return [x0 + 1900 * (1 - sm(u)), z0]; }
  const e = Math.max(0, t - T.arranca); return [x0 + .5 * 240 * e * e, z0]; }
function plaCamionVAV(t, T) { const S = AVPLZ; if (t < T.llega) { const u = seg(t, S.camion, T.llega), d = T.llega - S.camion; return -1900 * 6 * u * (1 - u) / d; } return t > T.arranca ? 240 * (t - T.arranca) : 0; }
/* EL CAMIÓN con su carga (las cajas según van subiendo; la de Rosa, desde que llega, con su cabeza al gritar) y los becarios grises encima al irse */
function plaCamionAV(put_, t, T, cab) { const S = AVPLZ, Q = PLA_AV; if (t < S.camion - .1) return null; const [x, z] = plaCamionXZAV(t, T); if (x > 9000) return null;
  const v = plaCamionVAV(t, T), rec = t < T.llega ? -(1900 - (x - Q.CAMION[0])) : .5 * 240 * Math.max(0, t - T.arranca) ** 2;
  const cajas = Q.CAJAS.map((c, i) => t >= T.carga[i] ? [c[4], c[5], 0, c[2]] : null).filter(Boolean), rosaEn = t >= T.rosaSube + .5;
  const o = { put_, anda: v, recorrido: rec, cajas, rosa: rosaEn ? { u: 56, w: -36, nivel: 1, dentro: true, asoma: win(t, S.ramiro - .3, S.ramiroE + .6) ? 'cabeza' : 'mano' } : false, tarjetas: false,
    items: (p2, t2, R) => {
      /* la chistera de Próspero, que no cabe: asoma por la tapa de su caja y la tapa salta */
      if (t >= T.carga[3]) { const c = Q.CAJAS[3], q = R.en(c[4], c[5]), sube = 8 + 10 * Math.max(0, Math.sin((t - T.carga[3]) * 9)) * (t < S.nocabeE + .5 ? 1 : .2), tc = PJ(q[0], -(q[1] + 52 + sube), q[2]);
        cab.prospero = [q[0], q[1] + 70 + sube, q[2]];
        p2(q[2] - 27, () => proEnDN(q[0] + 4, q[1] + 50 + sube, q[2] - 27, { rot: .12 * Math.sin(t * 7) }, g => { g.fillStyle = 'rgb(28,26,30)'; g.fillRect(-11, -30, 22, 30); g.fillRect(-17, -3, 34, 4); g.fillStyle = 'rgb(170,40,50)'; g.fillRect(-11, -9, 22, 4); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(-8, -28, 3, 18); })); }
      /* los becarios grises que cargan se suben detrás al arrancar */
      [[-300, 40], [-200, -50], [-100, 30]].forEach(([u, w], i) => { const ts = i < 2 ? T.rosaSube + .05 : T.arranca - 1.2; if (t < ts + .45) return; const q = R.en(u, w); if (typeof grisDN === 'function') grisDN(p2, t, 'becario', {}, q[0], q[2], { flip: false, y: q[1], shadow: false }); });
      if (rosaEn) { const RS = R.rosa || null; cab.rosa = [R.en(56, -36)[0], R.en(56, -36)[1] + 120, R.en(56, -36)[2]]; } } };
  if (typeof camionDestruAV === 'function') camionDestruAV(t, x, z, o); else if (typeof camionDN === 'function') camionDN(t, x, z, o);
  return [x, z]; }
/* LAS CAJAS en el suelo y volando al camión (con alguien dentro: tiemblan) y la de Rosa con sus dos guardianes */
function plaCajasAV(put_, t, T, cab) { const S = AVPLZ, Q = PLA_AV;
  Q.CAJAS.forEach((c, i) => { const [bx, bz] = c, ap = T.mete[i] - 1.9; if (t < ap || t >= T.carga[i]) return; const u = seg(t, T.carga[i] - .5, T.carga[i]);
    let p = [bx, 0, bz]; if (u > 0) { const R = typeof camionPisoDN === 'function' ? camionPisoDN(t, ...plaCamionXZAV(t, T), {}) : null, D = R ? R.en(c[4], c[5]) : [Q.CAMION[0] + c[4], 118, Q.CAMION[1] + c[5]]; p = [lerp(bx, D[0], u), lerp(0, D[1], u) + Math.sin(u * PI) * 90, lerp(bz, D[2], u)]; }
    const dentro = t >= T.mete[i], ab = t < T.mete[i] - .05;
    put_(p[2] - 26, () => { if (typeof cajaArchivoDN === 'function') cajaArchivoDN(t, p[0], p[1], p[2], { etiqueta: c[2], quien: c[3] === 'linaI' ? 'lina' : c[3], dentro, cierra: T.mete[i], sombra: u <= 0, ...(ab ? { abierta: 1 } : {}) }); }); });
  /* la de Rosa: abierta hasta que la meten; dos becarios grises la guardan, la cogen, Pipa se mete de un salto y la tiran al camión */
  if (t >= T.rosaMete - 1.9 && t < T.rosaSube + .5) { const [x, y, z] = plaRosaCajaAV(t, T), lleva = t >= T.rosaCoge;
    put_(z - 26, () => { if (typeof cajaArchivoDN === 'function') cajaArchivoDN(t, x, y, z, { etiqueta: 'ROSA MIJARES (ORIGINAL)', quien: 'rosa', dentro: t >= T.rosaMete, cierra: t < T.pipaSalta ? T.rosaMete : T.pipaSalta + .1,
      ...(t < T.rosaMete - .05 ? { abierta: 1 } : t >= T.pipaSalta - .5 && t < T.pipaSalta + .1 ? { abierta: 1 } : {}), sombra: y < 2, asoma: 'mano' }); });
    if (t >= T.pipaSalta - .4 && t < T.pipaSalta + .6) plaOnoAV('¡HOP!', t, T.pipaSalta - .15, x, y + 120, z, { col: '#ffd7e8', k: .9, dur: .6, min: 1.1 });
    [[-58, 8], [62, 6]].forEach(([dx, dz], i) => { const hop = lleva ? 5 * Math.abs(Math.sin(t * 11 + i)) : 0; if (t >= T.rosaSube) return; if (typeof grisDN === 'function') grisDN(put_, t, 'becario', {}, x + dx, z + dz, { flip: i === 0 ? false : true, y: hop }); }); }
  /* y saltan al camión detrás de la caja */
  if (t >= T.rosaSube && t < T.rosaSube + .5) { const R = typeof camionPisoDN === 'function' ? camionPisoDN(t, ...plaCamionXZAV(t, T), {}) : null, [bx, , bz] = plaRosaCajaAV(T.rosaSube - .01, T), u = seg(t, T.rosaSube, T.rosaSube + .5);
    [[-300, 40, -58], [-200, -50, 62]].forEach(([uu, ww, dx], i) => { const q = R ? R.en(uu, ww) : [bx, 118, bz], x = lerp(bx + dx, q[0], u), y = lerp(0, q[1], u) + Math.sin(u * PI) * 80, z = lerp(bz, q[2], u); if (typeof grisDN === 'function') grisDN(put_, t, 'becario', {}, x, z, { flip: false, y, shadow: false }); }); } }
/* ---------- LOS GRISES DE LA PRIMERA PASADA (GRIS1): nacen de un folio · los que empujan · quietos (con la alarma, tiemblan) · los que pelean
   pasan al kit desde que aparecen (plaPlanAV) ---------- */
function plaGris1AV(put_, t, T, P, cab) { const S = AVPLZ, Q = PLA_AV, alarma = t > T.ondas && t < S.caudal + 2 ? 1 - seg(t, S.caudal, S.caudal + 2) : 0;
  const victima = {}; for (const id in P.V) { const Vv = P.V[id]; if (Vv.g1 != null) victima[Vv.g1] = Vv; }
  Q.GRIS1.forEach(([id, x0, z0, y0, dn], g) => { const nace = Array.isArray(T.nacen) && T.nacen[g] != null ? T.nacen[g] : S.nacen + dn; if (t < nace - 1) return; const Vv = victima[g]; if (Vv && t >= Vv.ap[0]) return;
    let x = x0, z = z0, y = y0, fl = x0 > 0, f = { happy: true }, andar = false; const e = PLA_EMP_AV.find(q => q[0] === g);
    if (e) { const i = e[1], m = e[2] === -1 ? T.rosaMete : e[2] === -2 ? T.pipaHuye : T.mete[e[2]], O = plaVecPosAV(i, Math.min(t, m - .02), T), dir = O && O.mira ? O.mira : 1, w0 = m - 1.6;
      if (t >= w0 - .8 && O) { const u = seg(t, w0 - .8, w0), Oa = plaVecPosAV(i, w0, T), tx = (t < w0 ? Oa.x : O.x) - 56 * dir, tz = (t < w0 ? Oa.z : O.z) + 2;
        x = t < w0 ? lerp(x0, tx, sm(u)) : tx; z = t < w0 ? lerp(z0, tz, sm(u)) : tz; y = t < w0 ? lerp(y0, 0, sm(u)) + 6 * Math.abs(Math.sin(u * PI * 3)) : 0; fl = dir < 0; andar = true; }
      if (t >= m) { const r = plaGrisRestoAV({ c: e[2] }, T); x = r[0]; z = r[2]; y = 0; andar = false; fl = e[2] === -2 ? false : (x < 0); } }
    let moja = t > T.abre ? plaMojaEnAV(x0, z0, T) : undefined; if (moja > 1e8) moja = undefined; if (g === 3 && t > T.pipaSale - .3) { const c = plaCarmenGrisAV(t, T); x = c.x; z = c.z; y = c.y; andar = c.mueve; fl = true; moja = T.chof; }
    if (alarma > 0) x += Math.round(Math.sin(t * 61 + g * 3) * 2.2 * alarma);
    const fr = andar && typeof andarTP === 'function' ? { ...f, ...andarTP(t + g * .2, .2) } : f, who = id === 'severino' && g === 0 ? 'gris' : undefined;
    if (typeof grisDN === 'function') grisDN(put_, t, plaIdAV(id), fr, x, z, { flip: fl, y, nace, ...(moja ? { moja } : {}), ...(who ? { who } : {}) });
    if (who) cab.gris = [x, y + 112, z]; }); }
/* ---------- LOS DE VERDAD (VEC), Severino en el pretil, Beige con su carrito y el megáfono, Caudal y la fila ---------- */
function plaVecinosAV(put_, t, T, cab) { const S = AVPLZ, Q = PLA_AV, susto = t > T.haz1[0] && t < T.haz1[1] + 1.2, mira = t > T.ondas && t < S.caudal + 1.5;
  Q.VEC.forEach(([id, x0, z0, fx], i) => { const p = plaVecPosAV(i, t, T); if (!p) return; const f = { ...(fx || {}), wide: susto || mira || p.empujado || p.susto, ...(p.mueve && typeof andarTP === 'function' ? andarTP(t + i * .13, p.susto ? .12 : .2) : {}) };
    if (id === 'prospero' && win(t, S.nocabe - .1, S.nocabeE + .4)) f.wide = true;
    const fl = p.mira != null ? p.mira < 0 : x0 > 0, a = p.entra ? 1 - p.entra : 1;
    if (typeof vecTP === 'function') vecTP(put_, t, plaIdAV(id), f, p.x + (p.empujado && !p.mueve ? 0 : 0), p.z, { flip: fl, y: p.y ?? 0, a, noMark: true, shadow: (p.y ?? 0) < 4 });
    if (id === 'rosa' && typeof cestaPanMT === 'function') put_(p.z - 6, () => cestaPanMT(p.x + (fl ? -26 : 26), 0, p.z - 6, { n: 2 }));
    if (id === 'pipa') cab.pipa = [p.x, (p.y ?? 0) + 84, p.z]; });
  /* SEVERINO en el pretil (da fe; se le empapa todo al reventar la fuente) */
  { const [x, z, y] = Q.SEV, F = { wide: win(t, T.haz1[0] - .3, S.noconstanE + .5) || win(t, T.ondas, S.caudal) || win(t, T.abre + 1, S.comolosabia + 1.6) || win(t, S.comolosabia + 2.4, S.END), mouthO: win(t, S.noconstan + .2, S.noconstanE + .3),
      umbrella: t > T.haz2[0] && t < T.abre + 1.2, happy: t < T.haz1[0] - .5 };
    if (typeof vecTP === 'function') vecTP(put_, t, 'severino', F, x, z, { flip: false, y, noMark: true });
    if (t > T.abre + 1.4) put_(z - 1, () => plaGotasAV(t, x, y, z, 112, 1)); cab.severino = [x, y + 112, z]; }
  /* BEIGE junto a su carrito; desde la alarma, con el megáfono de cono; Caudal en la esquina */
  { const [bx, bz] = Q.BEIGE, meg = t > S.evacuacion - .6 && t < S.aesE + .8, hab = win(t, S.evacuacion, S.aesE), f = { point: hab && Math.floor(t * 3) % 2 === 0, wide: win(t, T.fush, S.primera) || mira, blink: blinkAt(t, 9) };
    if (typeof cartDraw === 'function' && typeof NX !== 'undefined' && NX.cart) put_(Q.CARRITO[1], () => cartDraw(t, Q.CARRITO[0], Q.CARRITO[1]));
    if (typeof vecTP === 'function') vecTP(put_, t, 'beige', f, bx, bz, { flip: false, noMark: true });
    if (meg && typeof megafono === 'function') put_(bz - 2, () => megafono(bx + 34, 96 + (hab ? 2 * Math.sin(t * 20) : 0), bz - 2, false));
    cab.beige = [bx, 122, bz]; }
  { const [cx, cz] = Q.CAUDAL, ab = t >= T.abreCaudal && t < T.cierraCaudal, f = { open: ab ? 1 : 0, talk: hablaTP('caudal', t), happy: t > T.entra[0] && t < T.cierraCaudal, blink: blinkAt(t, 4) };
    if (typeof vecTP === 'function') vecTP(put_, t, 'caudal', f, cx, cz, { flip: false, k: 1.6, noMark: true });
    if (ab) put_(cz - 3, () => { const p = PJ(cx + 10, -40, cz - 3), s = PS(cz), r = 90 * s; if (typeof LGT === 'function') LGT(...toPx(p), r * U * 1.6, '255,214,140', .5); });
    cab.caudal = [cx, 134, cz]; } }
/* gotas que le caen a alguien empapado (de la cabeza al suelo) y el charquito */
function plaGotasAV(t, x, y, z, h, k = 1) { if (z - CAM.z < 15) return; const s = PS(z); ctx.save(); ctx.fillStyle = 'rgba(200,226,250,.85)';
  for (let i = 0; i < 7; i++) { const u = (t * (1.2 + hsh(i, 3) * .8) + hsh(i, 4)) % 1, xx = x + (hsh(i, 5) - .5) * 40, yy = y + h * (1 - u) * .9, p = PJ(xx, -yy, z - 1); ctx.beginPath(); ctx.ellipse(p[0], p[1], Math.max(1, 1.4 * s * k), Math.max(1.5, 3 * s * k), 0, 0, TAU); ctx.fill(); }
  const g = PJ(x, -y, z); ctx.fillStyle = 'rgba(120,150,190,.25)'; ctx.beginPath(); ctx.ellipse(g[0], g[1], 30 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* ---------- EL BARÓN EN SU POSTE (baronLanzaAV, de K) o el de reserva: poste, cartel y el secamanos; desde t0 el chorro a toda potencia ---------- */
function plaBaronAV(put_, t, T, cab) { const S = AVPLZ, Q = PLA_AV, [x, z] = Q.POSTE, fu = t < T.fush ? 0 : 1 - sm(seg(t, T.fush + 5.5, T.fush + 8));
  if (typeof baronLanzaAV === 'function') { const [rx, rz] = Q.RB; baronLanzaAV(put_, t, x, z, { t0: T.fush, ...(t >= T.fush ? { fuerza: fu } : {}), hacia: [rx + 40, 30, rz] }); cab.secamanos = [x, 232, z]; return; }
  cab.secamanos = [x, 236, z];
  put_(z, () => { const p = PJ(x, 0, z), q = PJ(x, -200, z), s = PS(z); if (z - CAM.z < 15) return; ctx.fillStyle = 'rgb(90,94,104)'; ctx.fillRect(p[0] - 4 * s, q[1], 8 * s, p[1] - q[1]);
    const a = PJ(x - 95, -262, z + 1), b = PJ(x + 95, -212, z + 1); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(60,90,150)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgb(60,90,150)'; ctx.font = `${Math.max(4, 20 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SECADOR PÚBLICO · GRATIS', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1 * s);
    const nada = win(t, S.baron + .6, T.fush), f = { happy: t >= T.fush || t < S.baron, wide: nada && t > S.vuelta, angry: nada && t <= S.vuelta, blow: t >= T.fush && fu > .1, laugh: win(t, S.funciono, S.hoysiE + .5) };
    if (typeof baronDraw === 'function') baronDraw(t, x, 150, z - 1, f, { jet: t >= T.fush ? 0 : .12, still: t >= T.fush, shadow: false, rot: t >= T.fush ? -.5 * fu : 0 });
    if (fu > .02 && typeof blastPx === 'function') { const A = toPx(PJ(x + 26, -150, z - 2)), B = toPx(PJ(x + 330, -60 - 400 * seg(t, T.fush, T.fush + 3), z - 2)); blastPx(t, A, B, fu, 1.1); } }); }
/* ---------- RAMIRO VOLANDO (ramiroVuelaAV, de K) o el de reserva: hecho una bola con la gabardina hinchada detrás como una vela ---------- */
const PLA_VUELO_AV = [[0, 0, 612, 0], [.5, 40, 640, 60], [1.3, 180, 690, 260], [2.6, 520, 760, 620], [4.2, 1060, 900, 980], [6.0, 1760, 1150, 1260], [7.4, 2400, 1420, 1460], [9.4, 3300, 1900, 1640], [12.5, 4800, 2700, 1900]];
function plaVueloPosAV(t, T) { const e = t - T.fush, K = PLA_VUELO_AV, [x0, , z0] = [PLA_AV.RB[0] + 25, 0, PLA_AV.RB[1]];
  if (e <= 0) return [x0, 0, z0]; let i = 1; while (i < K.length - 1 && e > K[i][0]) i++; const a = K[i - 1], b = K[i], u = clamp((e - a[0]) / (b[0] - a[0]));
  const v = u * u * (3 - 2 * u) * .4 + u * .6; return [x0 + lerp(a[1], b[1], v), lerp(a[3], b[3], v), lerp(a[2], b[2], v)]; }
function plaVuelaAV(put_, t, x, y, z, o = {}) { if (typeof ramiroVuelaAV === 'function') { ramiroVuelaAV(put_, t, x, y, z, { k: o.k ?? 1, ojos: o.ojos ?? 'w', estela: true, sombra: 0, a: o.a ?? 1 }); return { cabeza: [x, y + 50, z] }; }
  const k = o.k ?? 1, inf = clamp(o.infla ?? 1), dir = o.flip ? -1 : 1;
  put_(z + .3, () => proEnDN(x - dir * 6, y + 30, z + .3, { k }, g => { const w = 30 + 18 * inf, h = 26 + 16 * inf, fl = Math.sin(t * 17) * 2;
    g.fillStyle = 'rgb(196,164,112)'; g.strokeStyle = 'rgb(120,96,62)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-dir * 2, 12); g.quadraticCurveTo(-dir * (w + fl), -h * .2, -dir * 6, -h); g.quadraticCurveTo(-dir * w * .5, -h * .3, -dir * 2, 12); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(120,96,62,.6)'; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-dir * 2, 10); g.quadraticCurveTo(-dir * w * (.3 + i * .18), -h * .3 + i * 3, -dir * (6 + i), -h + i * 2); g.stroke(); } }));
  if (typeof ramDueloTN === 'function') ramDueloTN(put_, t, x, y, z, { p: Math.floor(t * 8) % 2 ? 'tuck' : 'crouch', eye: 'w', flip: o.flip, shadow: false, rot: .15 * Math.sin(t * 5), beak: o.grita });
  return { cabeza: [x, y + 46, z] }; }
/* ---------- LA CARMEN GRIS que va a por Pipa (la de GRIS1[3]): junto al banco de la parada · la descubre · la persigue · ¡CHOF! ---------- */
function plaCarmenGrisAV(t, T) { const S = AVPLZ, G = PLA_AV.GRIS1[3], A = [G[1], G[2]], B = [1330, 528], u = seg(t, T.pipaSale - .2, T.chof - .05);
  return { x: lerp(A[0], B[0], sm(u)), z: lerp(A[1], B[1], sm(u)), mueve: u > 0 && u < 1, y: u > 0 && u < 1 ? 6 * Math.abs(Math.sin(u * PI * 5)) : 0 }; }
/* ---------- LA REGADERA DE LA PARADA: en el suelo junto al banco · vuela a la mano · riega a la Carmen gris (¡CHOF!) · la deja caer ---------- */
function plaRegaderaAV(put_, t, T, SR, cg) { const S = AVPLZ, [gx, gy, gz] = PLA_AV.REG, dir = (SR.dir ?? 1) < 0 ? -1 : 1, M = typeof ochoManoDN === 'function' ? ochoManoDN(SR) : [SR.x + dir * 16, 22];
  if (typeof ochoRegaderaDN !== 'function') return; const suelta = S.estasiE + .4;
  if (t < T.coge - .3) { put_(gz, () => ochoRegaderaDN(t, gx, gy + 14, gz, 0, 0, null, -1)); return; }
  if (t < T.coge) { const u = sm(seg(t, T.coge - .3, T.coge)), z = lerp(gz, SR.z - .6, u); put_(z, () => ochoRegaderaDN(t, lerp(gx, M[0], u), lerp(gy + 14, M[1], u) + 14 * Math.sin(u * PI), z, 0, 0, null, dir)); return; }
  if (t < suelta) { const al = sm(seg(t, T.chof - .4, T.chof - .1)) * (1 - sm(seg(t, T.chof + .55, T.chof + .9))), vi = t >= T.chof - .12 && t < T.chof + .6 ? 1 : 0, A = [cg.x - 4, 50, cg.z];
    put_(SR.z - .6, () => ochoRegaderaDN(t, M[0], M[1], SR.z - .6, dir * 1.0 * al + Math.sin(t * 6) * .05 * (1 - al), vi, A, dir)); return; }
  const D = plaPlanAV(), [sx, sz] = D.R(suelta), M0 = typeof ochoManoDN === 'function' ? ochoManoDN({ x: sx, y: 0, p: 'stand', dir: 1 }) : [sx + 16, 22], u = seg(t, suelta, suelta + .45), x = lerp(M0[0], M0[0] - 60, u), y = u < 1 ? M0[1] + Math.sin(u * PI) * 30 - M0[1] * u : 4;
  put_(sz + 6, () => ochoRegaderaDN(t, x, y, sz + 6, u < 1 ? -u * 4 : -1.45, 0, null, 1)); }
/* ---------- LA PELEA: Ramiro, la Copia y las víctimas (el kit de «Dr. No Consta») ---------- */
function plaPeleaAV(put_, t, T, P, cab) { const S = AVPLZ, Q = PLA_AV; if (t < S.pelea - .6 || t >= T.fush) return null;
  const [rX, rZ] = P.R(t), [cX, cZ] = P.C(t), dR = P.R(t + .03)[0] - P.R(t - .03)[0], dC = Math.hypot(P.C(t + .03)[0] - P.C(t - .03)[0], P.C(t + .03)[1] - P.C(t - .03)[1]);
  const conCopia = t < S.baron, QQ = { ramiro: { tipo: 'ramiro', x: rX, z: rZ, dir: t > S.baron - .1 ? (t < S.vuelta + .25 ? -1 : 1) : (t > S.carmen + .3 && t < T.chof + 1 ? 1 : 1) } };
  if (conCopia) QQ.copia = { tipo: 'copia', x: cX, z: cZ, dir: t > S.carmen + .2 ? (P.C(t + .1)[0] < cX - .5 ? -1 : 1) : -1, o: { clavel: 1, gotas: .3 } };
  for (const id in P.V) { const Vv = P.V[id]; if (t < Vv.ap[0]) continue; const L = plaVictimaAV(Vv, t);
    QQ[id] = { tipo: 'gris', vec: Vv.vec, pos: () => L.p, f: {}, o: { a: L.a, ...(Vv.nace != null ? { nace: Vv.nace } : {}) }, ...(Vv.agarra ? { dir: -Vv.agarra } : {}) }; }
  if (typeof peleaDN !== 'function') { plaRamAV(put_, t, rX, rZ, {}); if (conCopia) plaCopiaAV(put_, t, cX, cZ, { flip: true }); return null; }
  const PE = peleaDN(t, P.golpes, QQ), SR = PE.de.ramiro, opcR = {}, opcC = {};
  /* las posturas que no son de golpe: corre, anda, jadea, forcejea (cajaRosa), riega */
  if (SR && SR.fase === 'quieto') { if (P.corriendo(t)) opcR.p = plaPasoAV(t, .07); else if (Math.abs(dR) > .5) opcR.p = plaPasoAV(t, .1);
    else if (win(t, S.cajaRosa + .3, S.ramiroE + .1)) opcR.p = Math.floor(t * 9) % 2 ? 'shake' : 'shake2';
    else if (win(t, T.chof - .45, T.chof + .9)) opcR.p = 'reach';
    if (t > P.tPara - .2 && t < S.baron) { opcR.cansado = clamp((t - (P.tPara - .2)) / .8); opcR.p = 'stand'; }
    if (win(t, S.ramiroE + .9, P.tCorre)) opcR.eye = 'w';
    if (t >= S.baron) { opcR.cansado = 1 - .5 * seg(t, S.vuelta, T.fush); opcR.p = win(t, S.vuelta + .6, T.fush - .1) ? plaPasoAV(t, .16) : 'stand'; }
    if (win(t, S.conrosa - .3, S.baron)) opcR.eye = 'f'; else if (t >= S.baron) opcR.eye = win(t, S.baron + 1.2, S.vuelta) ? 's' : 'o'; }
  if (PE.de.copia && PE.de.copia.fase === 'quieto') { if (dC > .5) Object.assign(opcC, { anda: 1, fase: t / .13 });
    const canal = sm(seg(t, T.cano[0] - .2, T.cano[0] + .3)) * (1 - sm(seg(t, T.cano[1] - .5, T.cano[1]))); if (canal > 0) Object.assign(opcC, { canal, caudal: canal });
    if (t > S.estanoE) Object.assign(opcC, { mojada: 1, gotas: .7 }); }
  peleaDibujaDN(put_, t, PE, { opc: { ramiro: opcR, copia: opcC } });
  if (SR) { cab.ramiro = [SR.x, (SR.y || 0) + 48, SR.z]; plaRegaderaAV(put_, t, T, { ...SR, ...(opcR.p ? { p: opcR.p } : {}) }, plaCarmenGrisAV(t, T)); }
  if (PE.de.copia) cab.copia = [PE.de.copia.x, (PE.de.copia.y || 0) + 56, PE.de.copia.z];
  /* el chorro de la fuente sobre la Copia («Esta no.») */
  const cau = sm(seg(t, T.cano[0] - .4, T.cano[0] + .1)) * (1 - sm(seg(t, T.cano[1] - .6, T.cano[1] - .1))); if (cau > .01 && typeof chorroMT === 'function') put_(cZ - 1, () => chorroMT(t, Q.CHORRO, [cX + 6, 58, cZ], { caudal: cau, salpica: .8, arco: .6, anillo: false, desde: T.cano[0] - .45 }));
  return PE; }
/* ---------- LA COPIA cuando no pelea (desde que Ramiro vuela): junto a la fuente, mira, la rodean; se agacha en la llave; se aparta del agua ---------- */
function plaCopiaSolaAV(put_, t, T, cab, oculta) { const S = AVPLZ, Q = PLA_AV; if (t < S.baron || oculta) return; let [x, z] = Q.CF, fl = true, extra = { clavel: 1, mojada: 1, gotas: t > T.abre + 1.5 ? 1 : .3 };
  if (t >= S.acuerdoE - .1 && t < T.gira[1] + .3) { const u = sm(seg(t, S.acuerdoE - .1, S.llave + .1)); x = lerp(Q.CF[0], Q.LLC[0], u); z = lerp(Q.CF[1], Q.LLC[1], u); }
  else if (t >= T.gira[1] + .3) { const u = sm(seg(t, T.gira[1] + .3, T.gira[1] + 1.3)); x = lerp(Q.LLC[0], Q.LLC[0] - 90, u); z = lerp(Q.LLC[1], 700, u); fl = false; }
  if (win(t, S.recuerdo - 1.5, S.recuerdo + .4) || win(t, S.acuerdoE, S.llave)) fl = false;   /* mira a la fuente */
  const mov = (t >= S.acuerdoE - .1 && t < S.llave + .1) || (t >= T.gira[1] + .3 && t < T.gira[1] + 1.3), canal = t > T.abre + 2 ? .5 + .3 * Math.sin(t * 2) : 0;
  plaCopiaAV(put_, t, x, z, { flip: fl, ...extra, ...(mov ? { anda: 1, fase: t / .14 } : {}), ...(canal ? { canal, caudal: canal * .8 } : {}) }); cab.copia = [x, 56, z]; }
/* ---------- LA SEGUNDA PASADA: más grises (nacen detrás de la luz, por toda la plaza) que se acercan a la Copia; el agua los deshace ---------- */
const PLA_G2_AV = (() => { const L = [], ids = ['teo', 'carmen', 'anselmo', 'rosa', 'mateo', 'ines', 'tito', 'lucia', 'nora', 'ivan', 'valeria', 'severino', 'becario', 'clemencia', 'fermin', 'hortensia'];
  for (let i = 0; i < 26; i++) { const a = -PI * .05 + PI * 1.1 * hsh(i, 21), r0 = 640 + 760 * hsh(i, 22), r1 = 230 + 220 * hsh(i, 23), cx = 212, cz = 752;
    let x0 = cx + Math.cos(a) * r0 * 1.25, z0 = cz + Math.sin(a) * r0 * .55 - 120; if (Math.hypot(x0, z0 - 1000) < 300) z0 = 640; z0 = clamp(z0, 470, 1500);
    let x1 = cx + Math.cos(a) * r1 * 1.3, z1 = clamp(cz + Math.sin(a) * r1 * .4 - 40, 560, 980); if (Math.hypot(x1, z1 - 1000) < 280) { z1 = 640; }
    L.push({ id: ids[i % ids.length], x0, z0, x1, z1 }); } return L; })();
function plaGris2AV(put_, t, T, cab) { const S = AVPLZ; if (t < T.haz2[0]) return; const xs = PLA_G2_AV.map(g => g.x0), xa = Math.min(...xs), xb = Math.max(...xs);
  const orden = plaG2OrdenAV(T);
  PLA_G2_AV.forEach((g, i) => { const nace = orden.nace[i], u = seg(t, nace + 1.2, S.revienta - .2), cerca = sm(u) * .82;
    const hop = u > 0 && u < 1 ? 5 * Math.abs(Math.sin(t * 7 + i)) : 0, x = lerp(g.x0, g.x1, cerca), z = lerp(g.z0, g.z1, cerca), moja = orden.moja[i];
    if (z - CAM.z < 260 || PS(z) > 3.2) return;
    if (typeof grisDN === 'function') grisDN(put_, t, plaIdAV(g.id), { happy: true, ...(hop > 1 && typeof andarTP === 'function' ? andarTP(t + i * .1, .22) : {}) }, x, z, { flip: x > 212, y: moja < t ? 0 : hop, nace, moja: moja < 1e9 ? moja : undefined }); }); }
/* cuándo nace cada gris de la segunda pasada (por x, detrás de la luz; los ocho primeros, con SON_AV.AVPLZ.nacen2) y cuándo lo moja el agua (en
   cadena: los doce más cercanos a la fuente, con los ¡CHOF! de SON_AV.AVPLZ.chofs; los demás, cuando les llega) */
let PLA_G2O_AV = null;
function plaG2OrdenAV(T) { if (PLA_G2O_AV) return PLA_G2O_AV; const L = PLA_G2_AV, xs = L.map(g => g.x0), xa = Math.min(...xs), xb = Math.max(...xs), n = L.length;
  const nace = L.map(g => plaR2AV(T.haz2[0] + .4 + (g.x0 - xa) / (xb - xa) * (T.haz2[1] - T.haz2[0]) * .9));
  if (Array.isArray(T.nacen2)) { const porX = L.map((g, i) => i).sort((a, b) => L[a].x0 - L[b].x0); T.nacen2.forEach((tn, k) => { const j = porX[Math.round(k * (n - 1) / Math.max(1, T.nacen2.length - 1))]; if (j != null) nace[j] = tn; }); }
  const fin = L.map(g => [lerp(g.x0, g.x1, .82), lerp(g.z0, g.z1, .82)]), moja = fin.map(([x, z]) => plaMojaEnAV(x, z, T));
  if (Array.isArray(T.chofs)) { const porD = L.map((g, i) => i).sort((a, b) => moja[a] - moja[b]); T.chofs.forEach((tc, k) => { const j = porD[k]; if (j != null) moja[j] = Math.max(tc, T.abre + 1.6); }); }
  return PLA_G2O_AV = { nace, moja, fin }; }
/* el segundo en que el agua de la fuente a tope llega a (x, z) (las mismas cuentas que fuenteTopeDN.mojaEn) */
function plaMojaEnAV(x, z, T) { const d = Math.hypot(x - 0, (z - 1000) / .85), R = 1900; if (d > R) return 1e9; return T.abre + 1.5 + 2.6 * (typeof sitInvSmDN === 'function' ? sitInvSmDN(d / R) : d / R); }
/* ---------- LA LLAVE DE PASO delante del pilón (llavePasoAV, de K; con la Copia agachada en el plano corto) o la de reserva ---------- */
function plaLlaveAV(put_, t, T, conCopia) { const [x, y, z] = PLA_AV.LLAVE, gira = sm(seg(t, T.gira[0], T.gira[1]));
  if (typeof llavePasoAV === 'function') { llavePasoAV(t, x, y, z, { gira, copia: conCopia ? { clavel: 1, mojada: 1 } : false, put_ }); return true; }
  put_(z - .5, () => proEnDN(x, y + 16, z - .5, {}, g => { g.fillStyle = 'rgb(58,52,48)'; g.fillRect(-14, 4, 28, 12); g.fillStyle = 'rgb(176,136,60)'; g.fillRect(-3, -6, 6, 12);
    g.save(); g.rotate(gira * TAU); g.strokeStyle = 'rgb(206,166,72)'; g.lineWidth = 2.4; g.beginPath(); g.arc(0, -8, 9, 0, TAU); g.stroke(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, -8); g.lineTo(Math.cos(i * PI / 2) * 9, -8 + Math.sin(i * PI / 2) * 9); g.stroke(); } g.restore(); }));
  if (conCopia) plaCopiaAV(put_, t, PLA_AV.LLC[0], PLA_AV.LLC[1], { flip: false, rot: .5, clavel: 1, mojada: 1, empuja: gira > 0 && gira < 1 ? (t * 2) % 1 : 0 });
  return false; }
/* ---------- EL RECUERDO (leonRecuerdoAV, de K) o el de reserva: un inserto sepia que entra y sale con un barrido de cinta ---------- */
function plaRecuerdoAV(t, T) { const S = AVPLZ; if (t < S.recuerdo - .05 || t > S.acuerdoE + .6) return null;
  if (typeof leonRecuerdoAV === 'function') return leonRecuerdoAV(t, S.recuerdo, { t1: S.acuerdoE }) || { k: true };
  const a = sm(seg(t, S.recuerdo, S.recuerdo + .5)) * (1 - sm(seg(t, S.acuerdoE, S.acuerdoE + .5))), k = insK(); if (a <= 0) return null;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W * a, H); ctx.clip(); ctx.fillStyle = 'rgb(84,66,44)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgb(150,120,82)'; ctx.fillRect(W * .2, H * .62, W * .6, H * .1); ctx.fillStyle = 'rgb(176,146,96)'; ctx.fillRect(W * .46, H * .3, W * .08, H * .32);
  ctx.fillStyle = 'rgb(214,180,110)'; ctx.font = `700 ${28 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('ARCHIVOS DE A.G.U.A. · CASO 002 · EL LEÓN DEL CAÑO', W / 2, H * .14);
  ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let y = (t * 40) % 6; y < H; y += 6) ctx.fillRect(0, y, W, 2); ctx.restore(); T0(); return null; }
/* ---------- EL MUELLE: el Capitán Niebla, en la punta del muelle de la playa, se ilumina y toca todo lo que robó (nieblaAlarmaAV, de K) ---------- */
const PLA_NIEBLA_AV = [-1700, 120, 3360];
function plaMuelleAV(t, T) { const S = AVPLZ, [nx, ny, nz] = PLA_NIEBLA_AV, cab = {};
  const C = { muelle: [-1680, 3340, 1.5, -220, 50, 1300, -240], niebla: [-1700, nz, 3.6, -(ny + 60), 70, 2700, -(ny + 70)], niebla2: [-1690, nz, 5.0, -(ny + 55), 40, 2860, -(ny + 60)] };
  const P = plaCorteAV(t, [[S.alarma, 'muelle', 1.05], [S.suenatodo - .15, 'niebla', 1.03], [S.suena + .2, 'niebla2', 1.05]]); camSet(plaCamAV(t, P, C)); fill('#9cc4e0');
  const items = (put_, tt) => { if (typeof nieblaAlarmaAV === 'function') { const R = nieblaAlarmaAV(put_, t, nx, nz, { t0: T.niebla, k: 1, y: ny }); cab.capitan = R && R.cabeza ? R.cabeza : [nx, ny + 60, nz]; return; }
    /* de reserva: el Capitán (sprite) que se ilumina, temblando, con las ondas del BUUUOOO */
    const on = t >= T.niebla, f = { rust: !on, happy: on, talk: hablaTP('capitan', t), blink: blinkAt(t, 3) }, jx = on ? Math.sin(t * 70) * 1.2 : 0;
    if (typeof vecTP === 'function') vecTP(put_, t, 'capitan', f, nx + jx, nz, { y: ny, flip: true, noMark: true, k: 1.4 }); cab.capitan = [nx, ny + 80, nz];
    if (on) put_(nz - 2, () => { const p = toPx(PJ(nx - 40, -(ny + 40), nz - 2)), s = PS(nz) * U; ctx.save(); ctx.strokeStyle = 'rgba(255,240,200,.7)'; ctx.lineWidth = Math.max(1, 3 * s);
      for (let i = 0; i < 5; i++) { const u = ((t - T.niebla) * 1.6 + i / 5) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(p[0], p[1], (20 + u * 160) * s, PI * .65, PI * 1.35); ctx.stroke(); } ctx.restore(); }); };
  if (typeof drawPlaya === 'function') drawPlaya(t, { ren: 1, sunset: 0, items }); else { fill('#9cc4e0'); items(put, t); flush(); }
  /* la luz de Niebla al encenderse */
  if (t >= T.niebla && typeof LGT === 'function') { const p = toPx(PJ(nx, -(ny + 40), nz)); LGT(p[0], p[1], 260 * PS(nz) * U, '255,230,170', .55 * sm(seg(t, T.niebla, T.niebla + .4))); }
  postFx(t, { tone: [255, 244, 226], vig: .46 });
  if (cab.capitan) POS.capitan = plaCabezaAV(...cab.capitan);
  fadeTo('#fff', .5 * (1 - seg(t, S.alarma, S.alarma + .25))); }
/* ---------- EL SONIDO LLEGA A LA PLAZA: ondas que entran por la izquierda y lo que suena, a la vez (DIN, PIII, RIIING, BUUUOOO) ---------- */
function plaOndasAV(t, T) { const S = AVPLZ, e = t - T.ondas; if (e < 0 || t > S.caudal + 1.5) return; const k = 1 - seg(t, S.caudal - .5, S.caudal + 1.5);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = -W * .25, cy = H * .3; ctx.lineWidth = Math.max(2, H / 260);
  for (let i = 0; i < 9; i++) { const u = ((e * .55 + i / 9) % 1), r = W * (.2 + u * 1.5); ctx.strokeStyle = `rgba(255,246,220,${.32 * (1 - u) * k * clamp(e * 2)})`; ctx.beginPath(); ctx.arc(cx, cy, r, -PI * .35, PI * .35); ctx.stroke(); }
  ctx.restore(); T0();
  const L = [['¡DIN-DON!', -900, 520, 960], ['¡PIIIII!', -300, 380, 1100], ['¡RIIING!', 300, 460, 900], ['BUUUOOO', -600, 300, 1300], ['¡TILÍN!', 700, 520, 1000], ['¡RING-RING!', -1200, 420, 800]];
  L.forEach(([s, x, y, z], i) => { const t0 = T.ondas + .3 + i * .55 + Math.floor((e - i * .55) / 3.3) * 3.3; if (t0 < T.ondas) return; plaOnoAV(s, t, t0, x, y, z, { col: '#fff6d8', k: 1.2 * k, dur: 1.4, min: 1.4 }); }); }
/* ---------- LAS CÁMARAS (argumentos de cEnc o funciones de t) y EL MONTAJE ---------- */
function plaCamarasAV(T, P) { const S = AVPLZ, Q = PLA_AV, R = P.R;
  const enCamion = (u, w, ps, dy = 50) => t => { const [x, z] = plaCamionXZAV(t, T), Rr = typeof camionPisoDN === 'function' ? camionPisoDN(t, x, z, {}) : null, q = Rr ? Rr.en(u, w) : [x + u, 118, z + w]; return cEnc(q[0], q[2], ps, -(q[1] + dy), 60, q[2] - 340, -(q[1] + dy)); };
  return { gen: [250, 860, 1.0, -210, 90, -650, -170], sev: [-130, 780, 3.6, -120, 40, 250, -150], nacen: [-60, 740, 2.6, -65, 140, 200, -95], dos: [-25, 780, 3.1, -120, 30, 250, -150],
    empujan: [1050, 740, 3.0, -50, 160, 250, -80], camion: [1560, 800, 2.4, -80, 140, 150, -110], nocabe: enCamion(-40, 40, 4.4, 60),
    ondas: [-300, 900, .8, -260, 70, -800, -220], beige: [-1890, 570, 3.8, -100, 70, 10, -130], caudal: [-1700, 860, 2.0, -70, 140, 0, -100], caudalC: [-1650, 930, 4.0, -75, 40, 420, -90],
    llegan: t => cEnc(R(t)[0] + 120, 700, 3.2, -40, 150, 150, -80), paf: [834, 700, 3.0, -40, 110, 100, -100], pafB: [834, 700, 4.2, -30, 140, 250, -50],
    copias: [836, 700, 6.6, -30, 140, 350, -60], p2a: [834, 700, 2.6, -40, 110, 50, -110], p2gen: [700, 820, 1.1, -100, 100, -500, -160], p2b: [900, 700, 3.4, -35, 130, 150, -80],
    p2c: [834, 700, 4.6, -30, 140, 300, -60], carmen: [1240, 620, 3.2, -45, 150, 150, -85], chof: [1230, 630, 3.6, -40, 120, 200, -100], cano: [212, 752, 4.6, -50, 110, 300, -100],
    cajaRosa: [1250, 700, 2.3, -60, 150, 100, -100], rosa: enCamion(56, -36, 4.6, 80), suelta: [1080, 690, 4.0, -40, 120, 250, -90],
    arranca: t => cEnc(lerp(1600, 2900, sm(seg(t, T.arranca, T.arranca + 3.5))), 800, 1.4, -90, 120, -300, -130), corre: t => cEnc(R(t)[0] + 110, R(t)[1], 5.0, -35, 150, R(t)[1] - 400, -60),
    conrosa: t => cEnc(R(t)[0], R(t)[1], 7.4, -35, 140, R(t)[1] - 350, -55), baron: [545, 612, 3.5, -115, 30, 200, -120], fush: [760, 640, 1.6, -260, 40, -300, -200], funciono: [470, 610, 3.4, -190, 90, 250, -160],
    primera: [-1890, 570, 5.4, -105, 80, 110, -130], novuelo: t => { const [x, y, z] = plaVueloPosAV(t, T); return cEnc(x, z, 5.0, -(y + 30), 0, z - 520, -(y + 30)); },
    vuela: t => { const [x, y, z] = plaVueloPosAV(t, T); return cEnc(x + 160, z, 2.3, -(y + 20), 30, z - 1500, -(y - 180)); },
    mas: [0, 900, .72, -300, 60, -900, -240], masC: [212, 752, 3.2, -55, 150, 250, -80], recuerdo: [170, 752, 5.4, -40, 110, 300, -90], agacha: [-20, 760, 3.4, -50, 110, 150, -100],
    llave: [Q.LLAVE[0] - 60, 772, 7.5, -25, 60, 470, -55], revienta: [0, 1000, .62, -420, 30, -900, -260], chofs: [160, 760, 1.8, -80, 130, -200, -110], lluvia: [Q.LLC[0] - 40, 740, 2.2, -90, 110, 0, -60],
    sevM: [-130, 780, 3.8, -120, 40, 250, -150], sabiael: [Q.LLC[0] - 90, 700, 7.0, -35, 140, 350, -60], final: [-150, 900, .9, -280, 50, -700, -200] }; }
function plaMontajeAV(T) { const S = AVPLZ;
  return [[S.A, 'gen', 1.04], [T.haz1[1] - .6, 'sev', 1.03], [S.nacen - .1, 'nacen', 1.03], [S.noconstan - .15, 'dos', 1.03], [S.empujan - .1, 'empujan', 1.02], [S.camion - .1, 'camion', 1.02],
    [S.nocabe - .2, 'nocabe', 1.04], [T.ondas - .3, 'ondas', 1.03], [S.evacuacion - .25, 'beige', 1.03], [S.caudal - .1, 'caudal', 1.03], [S.custodia - .1, 'caudalC', 1.03],
    [S.pelea - .1, 'llegan', 1], [S.paf - .25, 'paf', 1.02], [T.g1[3] - .3, 'pafB', 1.02], [S.copias - .12, 'copias', 1.02], [S.pelea2 - .1, 'p2a', 1.02], [S.pelea2 + 3.6, 'p2gen', 1.03],
    [S.pelea2 + 7.5, 'p2b', 1.02], [S.pelea2 + 10.8, 'p2c', 1.0], [S.carmen - .1, 'carmen', 1.02], [T.coge - .35, 'chof', 1.03], [S.cano - .1, 'cano', 1.03], [S.cajaRosa - .1, 'cajaRosa', 1.02],
    [S.ramiro - .15, 'rosa', 1.04], [S.ramiroE + .05, 'suelta', 1.0], [T.arranca + .3, 'arranca', 1], [S.corre + .4, 'corre', 1], [S.conrosa - .2, 'conrosa', 1.03], [S.baron - .1, 'baron', 1.02],
    [T.fush - .05, 'fush', 1.0], [S.funciono - .1, 'funciono', 1.03], [S.primera - .12, 'primera', 1.02], [S.novuelo - .12, 'novuelo', 1.0], [S.hoysi - .1, 'funciono', 1.02], [S.vuela - .1, 'vuela', 1.0],
    [S.mas - .1, 'mas', 1.03], [S.mas + 3.4, 'masC', 1.04], [S.recuerdo - .1, 'recuerdo', 1.05], [S.acuerdoE - .05, 'agacha', 1.02], [S.llave + .15, 'llave', 1.04], [S.revienta - .1, 'revienta', 1.03],
    [S.revienta + 3.2, 'chofs', 1.02], [S.revienta + 6.2, 'lluvia', 1.03], [S.comolosabia - .15, 'sevM', 1.03], [S.sabiael - .12, 'sabiael', 1.04], [S.sabiaelE + .3, 'final', 1.05]]; }
function scenePlazaAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVPLZ, T = plaTiemposAV(), P = plaPlanAV(), Q = PLA_AV;
  if (t >= S.alarma && t < T.ondas - .3) { plaMuelleAV(t, T); return; }
  /* el recuerdo tapa la pantalla entera: no hace falta pintar la plaza debajo */
  if (typeof leonRecuerdoAV === 'function' && t > S.recuerdo + .7 && t < S.acuerdoE - .7) { camSet(cEnc(170, 752, 5.4, -40, 110, 300, -90)); fill('#000'); plaRecuerdoAV(t, T); POS.copia = POS.severino ?? 0; return; }
  const Pc = plaCorteAV(t, plaMontajeAV(T)), C = plaCamarasAV(T, P); camSet(plaCamAV(t, Pc, C)); fill('#000');
  const cab = {}; let PE = null;
  const items = put_ => {
    plaVecinosAV(put_, t, T, cab); plaGris1AV(put_, t, T, P, cab); plaCajasAV(put_, t, T, cab); plaCamionAV(put_, t, T, cab); plaBaronAV(put_, t, T, cab);
    if (typeof foliosDN === 'function') { if (t >= T.folios1 && t < S.pelea + 2) foliosDN(t, T.folios1, { put_, n: 90, dur: 4.2, x0: -1700, x1: 1900, z0: 460, z1: 1500, alto: [520, 900] });
      if (t >= T.folios2) foliosDN(t, T.folios2, { put_, n: 130, dur: 3.4, x0: -1700, x1: 2000, z0: 460, z1: 1500, alto: [520, 900] }); }
    if (t < T.fush) PE = plaPeleaAV(put_, t, T, P, cab);
    if (t >= S.baron) plaCopiaSolaAV(put_, t, T, cab, Pc.n === 'llave' && typeof llavePasoAV === 'function');
    if (t >= T.fush) { /* lo que quedó de la pelea (las bolas de papel), quieto */
      if (typeof peleaDN === 'function') { const tf = T.fush - .06, QQ = {}; for (const id in P.V) { const Vv = P.V[id], L = plaVictimaAV(Vv, tf); QQ[id] = { tipo: 'gris', vec: Vv.vec, pos: () => L.p, f: {}, o: {} }; }
        QQ.ramiro = { tipo: 'ramiro', x: -9e4, z: 700 }; const PF = peleaDN(tf, P.golpes, QQ); peleaDibujaDN(put_, tf, PF, { sin: ['ramiro', 'copia'] }); }
      /* RAMIRO VUELA (desde el ¡FUUUSH!: la gabardina se hincha) */
      if (t < S.mas + .5) { const [x, y, z] = plaVueloPosAV(t, T), R = plaVuelaAV(put_, t, x, y, z, { infla: sm(seg(t, T.fush, T.fush + .35)), grita: hablaTP('ramiro', t), k: 1 }); cab.ramiro = R && R.cabeza ? R.cabeza : [x, y + 46, z]; }
    }
    plaGris2AV(put_, t, T, cab);
    if (t >= T.abre - .1 && typeof fuenteTopeDN === 'function') fuenteTopeDN(t, put_, { abre: T.abre, placa: false });
    if (t >= S.mas) plaLlaveAV(put_, t, T, Pc.n === 'llave');
  };
  plaPlazaAV(t, { hora: 10, reloj: 8 + (t - S.A) / 3600, local: { estado: 'neon', neon: 0 }, puesto: true, gente: 0, items });
  /* LA LUZ: las dos pasadas (lo que toca, gris un instante) */
  for (const hz of [T.haz1, T.haz2]) if (t >= hz[0] - .1 && t < hz[1] + .6 && typeof hazCieloDN === 'function') hazCieloDN(t, seg(t, hz[0], hz[1]), { zRef: 1000, ancho: 300 });
  if (PE && typeof peleaFxDN === 'function') peleaFxDN(t, PE);
  /* el ¡CHOF! de la regadera, el de la Carmen gris y los de la fuente en cadena */
  { const cg = plaCarmenGrisAV(T.chof, T); if (t >= T.chof && t < T.chof + .9) { if (typeof pelSalpicaDN === 'function') pelSalpicaDN(t, T.chof, cg.x, 50, cg.z - 4, 1); plaOnoAV('¡CHOF!', t, T.chof + .03, cg.x, 90, cg.z - 4, { col: '#cfe8ff', k: 1.3, dur: .8, bote: true, sube: 10 }); } }
  if (t > T.abre + 1.2) { const O = plaG2OrdenAV(T); PLA_G2_AV.forEach((g, i) => { const tm = O.moja[i], [x, z] = O.fin[i]; if (t >= tm && t < tm + .9 && (Array.isArray(T.chofs) ? T.chofs.includes(tm) : i % 2 === 0)) plaOnoAV('¡CHOF!', t, tm + .05, x, 110, z, { col: '#cfe8ff', k: 1.1, dur: .8, bote: true, min: 1.2 }); }); }
  if (t >= T.fush && t < T.fush + 1.2) { const [x, , z] = Q.RB; plaOnoAV('¡FUUUSH!', t, T.fush + .05, x + 60, 160, z, { col: '#ffe2c0', k: 1.5, dur: 1.1, min: 1.6 }); }
  plaOndasAV(t, T);
  const tono = typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(10) : { tone: [255, 251, 240], vig: .4 };
  postFx(t, { ...tono, tone: [255, 246, 226] });
  const Rm = plaRecuerdoAV(t, T);
  /* los bocadillos: la cabeza de quien habla */
  const enRec = t >= S.recuerdo && t < S.acuerdoE + .3;
  for (const w of ['ramiro', 'copia', 'gris', 'prospero', 'beige', 'caudal', 'rosa', 'secamanos', 'severino']) if (cab[w] && !(enRec && (w === 'severino' || w === 'copia'))) POS[w] = plaCabezaAV(...cab[w]);
  /* en el recuerdo: Severino lo pone K (leonRecuerdoAV); la Copia habla encima, del mismo lado */
  if (enRec) { if (typeof leonRecuerdoAV !== 'function') POS.severino = 0; POS.copia = POS.severino ?? 0; }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); fadeTo('#000', seg(t, S.END - .5, S.END - .03)); }
