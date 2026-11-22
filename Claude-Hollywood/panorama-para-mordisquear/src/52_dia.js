/* =====================================================================
   PANORAMA PARA MORDISQUEAR · EL DÍA EN LA PLAZA: LAS ONCE, LAS DOS y LAS CUATRO (agente E)
   sceneOnceMQ (MQONCE): el reloj de la torre da las once. Don Próspero llega con la llave del local (destello): «Usted viene de Rejilla. Se le
     nota en lo mojado.» «Por exceso de pelo.» «Somos lo peor de esa ciudad» (los dos expulsados, juntos). Sube la persiana (polvo). A Ramiro
     se le cierran los ojos al sol; el narrador: «Los patos duermen mucho»… y, en el mismo plano, el conejo se inclina y SE COME DOS HOJAS
     («Los conejos comemos mucho»). Se baja del banco y se va al local; Ramiro despierta: «...Faltan dos hojas.» El conejo, subido a la
     escalera, pinta BAR en el cristal (la escalera da saltitos con él de letra en letra). «Un bar.» «¿De qué?» «De los de noche.»
   sceneDosMQ (MQDOS): las dos. Rosa con la tartera; Ramiro come de cara a ella, de guardia «con un ojo» (el otro, de reojo hacia la planta).
     El conejo cuelga las lamas del escaparate, baja y vuelve de un salto a su punta del banco, detrás de Ramiro. Mientras Ramiro mira a Rosa,
     en el mismo plano, tres mordiscos: la planta se queda en un palito. Ramiro se vuelve: «...Hay un topo.» «Ramiro. Es un palito.»
   sceneCuatroMQ (MQCUATRO): las cuatro. La trampa: la regadera colgada del respaldo, la lechuga de la tartera en el suelo, el hilo. Ramiro se
     esconde detrás de una papelera (asoma el sombrero). Una paloma picotea y se va. Llega el alcalde, recoge la lechuga, el hilo tira y la
     regadera le cae encima de la chistera: empapado. Y todo el rato, A LA VISTA DE TODOS, el conejo en lo alto de la escalera, colgando el
     neón apagado (chisporrotea una vez). «Un buen detective nunca mira a la escalera.»
   Todo es función de t. Los golpes (campanas, llave, persiana, mordiscos, brocha, tartera, lamas, nudo, paloma, regadera, neón) son los de
   SON_MQ (65_musica.js), leídos con guarda; si no están, las mismas cuentas desde las marcas. Lo de otros módulos (tequilaMQ, ramiroMQ,
   plazaMQ, localMQ, macetaMQ, escaleraMQ, regaderaMQ, lechugaMQ, palomaMQ, tarteraMQ, llaveMQ, maletaMQ) se llama con guarda.
   Ayudas comunes: «dia…MQ»; de cada escena: «once…», «dos…», «cua…MQ». Lo único que se pinta aquí es la papelera de la plaza (y lo pequeño
   que llevan en las manos: el rollo de las lamas).
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
const diaSonMQ = (esc, k, def) => { const Z = typeof SON_MQ !== 'undefined' && SON_MQ ? SON_MQ : null, E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const diaR2MQ = v => Math.round(v * 100) / 100;
const diaListaMQ = v => Array.isArray(v) ? v : [v];
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara, con un empuje lento hasta el corte siguiente */
function diaCorteMQ(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
function diaCamMQ(t, P, C) { const c = C[P.n], k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir } */
function diaRutaMQ(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2], (b[3] ?? 0) - (a[3] ?? 0));
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0 }; }
/* algo en el mundo dibujado en centímetros (+y hacia abajo): el origen en (x, altura y, z) */
function diaEnMQ(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }
/* los fundidos de cada escena y la luz de su hora */
function diaCierraMQ(t, S, hora) { postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(hora) : typeof tonoPlazaMT === 'function' ? tonoPlazaMT() : { tone: [255, 251, 240], vig: .4 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, S.END - 1.0, S.END - .06)); }
/* la plaza a esa hora, con el local en su estado (o la de la película anterior, de reserva) */
function diaPlazaMQ(t, hora, local, items) {
  if (typeof plazaMQ === 'function') return plazaMQ(t, { hora, local, items });
  if (typeof plazaMT === 'function') { plazaMT(t, { dia: 'martes', items }); return null; }
  fill('#8aa4c0'); return null; }
/* el reloj de la torre del Ayuntamiento (en (0, 1650, 1800)), de frente: el plano que dice la hora */
const DIA_TORRE_MQ = [0, 1798, 1.7, -1640, 0, -900, -260];
/* TEQUILA y RAMIRO, de A (con guarda); de reserva, los de D o ramiroCV */
function diaTeqMQ(put_, t, f, x, z, o = {}) { if (typeof tequilaMQ === 'function') return tequilaMQ(put_, t, f, x, z, o); if (typeof proTequilaMQ === 'function') return proTequilaMQ(put_, t, f, x, z, o); return null; }
function diaRamMQ(put_, t, x, z, o = {}) { if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, o); if (typeof proRamiroMQ === 'function') return proRamiroMQ(put_, t, x, z, o);
  if (typeof ramiroCV !== 'function') return null; const { banco, duerme, guardia, escondido, asoma, come, tartera, mira, ...r } = o; if (escondido) return null; return ramiroCV(put_, t, x, z, banco ? { sentado: 1, y: 34, ...r } : r); }
/* LA MACETA del esqueje: sin `hojas`, sigue sola la película (los mordiscos son los de SON_MQ) */
function diaMacetaMQ(x, y, z, o = {}) { if (typeof macetaMQ === 'function') return macetaMQ(x, y, z, o); if (typeof proMacetaMQ === 'function') return proMacetaMQ(x, y, z, o); if (typeof macetaMT === 'function') return macetaMT(x, y, z, {}); return null; }
/* LA ESCALERA de tijera (escaleraMQ, 25_cosas.js) o una reserva; y la altura de cada peldaño (la misma cuenta que escaleraMQ) */
function diaEscaleraMQ(x, y, z, alto) { if (typeof escaleraMQ === 'function') return escaleraMQ(x, y, z, { alto });
  diaEnMQ(x, y, z, {}, g => { g.strokeStyle = 'rgb(170,124,76)'; g.lineWidth = 3; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(s * 22, 0); g.lineTo(s * 15, -alto); } for (let i = 1; i < 8; i++) { const h = alto * i / 8; g.moveTo(-22 + 7 * i / 8, -h); g.lineTo(22 - 7 * i / 8, -h); } g.stroke(); }); return null; }
function diaPeldanoMQ(alto, i) { const n = Math.max(2, Math.floor(alto / 30)); i = clamp(i, 0, n); return i === 0 ? 0 : i >= n ? alto : alto * i / (n + .35); }
const diaPeldanoZMQ = (z, h) => z + h * .1;
/* subir o bajar la escalera peldaño a peldaño: de 0 a la altura del peldaño i entre t0 y t1 (sube) o al revés (baja) */
function diaTrepaMQ(t, t0, t1, alto, i, baja) { const u = clamp((t - t0) / Math.max(.01, t1 - t0)), q = baja ? 1 - u : u, j = Math.round(q * i); return diaPeldanoMQ(alto, j); }
/* LA PAPELERA DE LA PLAZA (37 cm, de chapa verde, opaca: Ramiro se esconde detrás). El pie en (x, 0, z) */
const DIA_PAPELERA_MQ = { ALTO: 37 };
function diaPapeleraMQ(t, x, z) { diaEnMQ(x, 0, z, {}, (g, u) => { const lw = Math.max(.15, .9 / u), K = 'rgba(20,30,24,.9)', V = [52, 104, 74], A = DIA_PAPELERA_MQ.ALTO;
  g.fillStyle = 'rgba(30,24,30,.3)'; g.beginPath(); g.ellipse(3, 0, 26, 4.2, 0, 0, TAU); g.fill();
  /* el cuerpo: un cubo de chapa un poco abierto por arriba, con sus costillas */
  const gr = g.createLinearGradient(-21, 0, 21, 0); gr.addColorStop(0, cssc(shc(V, -.25))); gr.addColorStop(.35, cssc(shc(V, .18))); gr.addColorStop(1, cssc(shc(V, -.32))); g.fillStyle = gr;
  g.beginPath(); g.moveTo(-21, -A + 2); g.lineTo(21, -A + 2); g.lineTo(18, 0); g.lineTo(-18, 0); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke();
  g.strokeStyle = cssc(shc(V, -.35)); g.lineWidth = Math.max(lw, .8); g.beginPath(); for (let i = 1; i < 7; i++) { const q = i / 7; g.moveTo(lerp(-21, 21, q), -A + 4); g.lineTo(lerp(-18, 18, q), -1); } g.stroke();
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-12, -A + 4, 2.2, A - 6);
  /* el aro de arriba (más oscuro) y lo que asoma: un papel arrugado y un cucurucho */
  g.fillStyle = cssc(shc(V, -.4)); g.beginPath(); g.ellipse(0, -A + 2, 21.5, 2.6, 0, 0, TAU); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke();
  g.fillStyle = 'rgb(236,232,220)'; g.beginPath(); g.arc(-9, -A + 1, 3.4, PI, 0); g.fill(); g.strokeStyle = 'rgba(120,110,100,.7)'; g.lineWidth = Math.max(.1, .4 / u); g.stroke();
  g.fillStyle = 'rgb(214,170,110)'; g.beginPath(); g.moveTo(6, -A + 1); g.lineTo(12, -A - 4); g.lineTo(14, -A + 1); g.closePath(); g.fill();
  /* la placa: el escudo de Almagre y «ALMAGRE» */
  g.fillStyle = 'rgb(236,226,196)'; g.fillRect(-8, -22, 16, 7); g.strokeStyle = K; g.lineWidth = Math.max(.1, .5 / u); g.strokeRect(-8, -22, 16, 7);
  if (u / U > 2.5) { g.fillStyle = 'rgb(150,40,40)'; g.font = '700 3.6px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALMAGRE', 0, -18.4, 14); }
  /* las dos patas cortas */ g.fillStyle = 'rgb(40,46,44)'; g.fillRect(-15, -1, 3, 2.2); g.fillRect(12, -1, 3, 2.2); }); }
/* dónde quedan las cosas de Tequila (la brocha, las manos) sin pintar nada ni marcar su sitio para las cajas */
function diaDondeTeqMQ(t, x, z, o = {}) { if (typeof tequilaMQ !== 'function') return null; return tequilaMQ(() => {}, t, {}, x, z, { ...o, noMark: true }); }
/* el rollo de las lamas en las manos de Tequila (de una mano a la otra) */
function diaRolloMQ(R) { if (!R || !R.pata || !R.pata2) return; const a = R.pata, b = R.pata2, z = Math.min(a[2], b[2]) - .5; if (z - CAM.z < 15) return; const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 + 2;
  diaEnMQ(cx, cy, z, {}, (g, u) => { const lw = Math.max(.12, .8 / u); g.fillStyle = 'rgb(206,200,186)'; g.strokeStyle = 'rgba(60,54,46,.9)'; g.lineWidth = lw; g.beginPath(); g.roundRect(-17, -3, 34, 6, 3); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(120,112,100,.6)'; g.beginPath(); for (let i = -14; i <= 14; i += 4) { g.moveTo(i, -2.6); g.lineTo(i, 2.6); } g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-16, -2.4, 32, 1); }); }

/* =====================================================================
   LAS ONCE · el alcalde, la llave, los dos expulsados, la persiana, la siesta, el segundo mordisco y BAR en el cristal
   Planos: el reloj de la torre (las once) · los cuatro: llega el alcalde con la llave (destello) · el alcalde y el conejo · el conejo · el
   alcalde · el conejo · los dos expulsados («Somos lo peor de esa ciudad») · LA PERSIANA (el alcalde la abre; polvo) · Ramiro se duerme ·
   los tres (el narrador) · EL MORDISCO: Ramiro dormido delante, la planta en medio y el conejo inclinándose · el conejo, masticando
   («Los conejos comemos mucho») · el banco y el local: se baja y se va · Ramiro y la planta: «...Faltan dos hojas.» · EL ESCAPARATE: el conejo
   en la escalera pinta BAR · Ramiro con el local al fondo · el escaparate · Ramiro · el escaparate · el banco y el local.
   ===================================================================== */
/* ALC: dónde se para el alcalde (a la derecha del banco, junto al conejo); ALC0: de dónde viene; ALCL: junto a la persiana; MALETA y REGADERA:
   donde las dejó D; SUELO: donde cae Tequila al bajarse del banco; BASE: el pie de la escalera; ESC: la escalera (z del pie de delante, alto,
   el peldaño donde pinta); INCLINA: lo que se acerca a la planta para el mordisco */
const ONCE_MQ = { HORA: 11, ALC: [1428, 554], ALC0: [1640, 650], ALCL: [2482, 2212], MALETA: [1397, 604], REGADERA: [1212, 556], SUELO: [1378, 544], BASE: [2258, 2190],
  /* (el bar está en la fila de fachadas, a la derecha del Teatro: Tequila sale del plano del banco por la derecha y aparece en el local en el corte) */
  SALE: [1760, 980], LLEGA: [2150, 2120],
  ESC: { z: 2208, alto: 240, peldano: 3 }, INCLINA: -11, MOJADO: .4 };
let ONCE_T_MQ = null;
function onceTiemposMQ() { if (ONCE_T_MQ) return ONCE_T_MQ; const S = MQONCE, r2 = diaR2MQ, G = (k, d) => diaSonMQ('MQONCE', k, d);
  const crunch = G('crunch2', r2(S.nibble2 + .9)), mas = diaListaMQ(G('mastica', [r2(crunch + .25), r2(crunch + 1.25)])), per = diaListaMQ(G('persiana', [r2(S.persiana + .6), r2(S.persiana + 2.4)]));
  let br = diaListaMQ(G('brocha', [])); if (br.length < 9) br = [.3, .75, 1.1, 1.8, 2.2, 2.6, 3.4, 3.8, 4.2].map(d => r2(S.letrero + d));
  /* BAR, letra a letra: cada una entre su primera y su última pincelada; entre letras, la escalera da un salto */
  const letras = [[br[0] - .15, br[2] + .2], [br[3] - .15, br[5] + .2], [br[6] - .15, br[8] + .2]].map(([a, b]) => [r2(a), r2(b)]);
  const salta = r2(S.comemos + 1.6);
  return ONCE_T_MQ = { llega: r2(S.A + 1.35), llave: G('llave', r2(S.llave + .8)), cerrojo: G('cerrojo', r2(S.persiana + .1)), persiana: [per[0], per[per.length - 1]], cabecea: G('cabecea', r2(S.cabecea + .8)),
    crunch, mastica: [mas[0], mas[mas.length - 1]], despierta: G('despierta', r2(S.despierta + .15)), brocha: br, letras, salta, suelo: r2(salta + .45), base: r2(S.despierta + 2.0), arriba: r2(S.despierta + 2.5),
    escalera: r2(S.cabecea) }; }
/* lo pintado de BAR (0…1) a cada instante: B hasta .36, A hasta .68, R hasta 1 */
function oncePintadoMQ(t, L) { const F = [0, .36, .68, 1]; for (let i = 2; i >= 0; i--) if (t >= L[i][0]) return lerp(F[i], F[i + 1], clamp((t - L[i][0]) / (L[i][1] - L[i][0]))); return 0; }
/* dónde está la escalera (x y el bote del salto) a cada instante: en la B, en la A, en la R */
function onceEscaleraMQ(t, T, xs) { const L = T.letras, salto = (i, a, b) => { const u = clamp((t - a) / Math.max(.05, b - a)); return { x: lerp(xs[i], xs[i + 1], sm(u)), y: Math.sin(u * PI) * 7 }; };
  if (t < L[0][1]) return { x: xs[0], y: 0 }; if (t < L[1][0]) return salto(0, L[0][1], L[1][0]); if (t < L[1][1]) return { x: xs[1], y: 0 }; if (t < L[2][0]) return salto(1, L[1][1], L[2][0]); return { x: xs[2], y: 0 }; }
/* el centro de cada letra en el cristal (la punta de la brocha de B, 20_bar.js) y dónde se pone la escalera para que la brocha caiga ahí */
let ONCE_X_MQ = null;
function onceLetrasXMQ(t) { if (ONCE_X_MQ) return ONCE_X_MQ; const C = typeof BAR_MQ !== 'undefined' ? BAR_MQ.casa : { x: 1590, z: 840 }, E = ONCE_MQ.ESC, h = diaPeldanoMQ(E.alto, E.peldano);
  const xs = [1 / 6, .5, 5 / 6].map(u => { const p = typeof barBrochaMQ === 'function' ? barBrochaMQ(t, C.x, C.z, u) : null; return p ? p[0] : C.x - 64 + (u - .5) * 110; });
  const R = diaDondeTeqMQ(t, 1500, diaPeldanoZMQ(E.z, h), { escalera: { alto: h, dibuja: false }, lleva: 'brocha', pinta: 0 }), off = R && R.brocha ? R.brocha[0] - 1500 : -12;
  return ONCE_X_MQ = { letras: xs, esc: xs.map(x => x - off), off }; }
function sceneOnceMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQONCE, T = onceTiemposMQ(), Q = ONCE_MQ, V = MQV.PARADA, [rx, rz] = V.ramiro, [mx, mz] = V.maceta, [qx, qz] = V.tequila;
  const E = Q.ESC, hP = diaPeldanoMQ(E.alto, E.peldano), LX = onceLetrasXMQ(t), u = oncePintadoMQ(t, T.letras), EP = onceEscaleraMQ(t, T, LX.esc);
  /* ----- el alcalde: llega por la derecha y se para junto al conejo; luego, en el local, junto a la persiana ----- */
  const RA = diaRutaMQ(t, [[T.llega - .2, Q.ALC0[0], Q.ALC0[1]], [T.llega + 1.6, Q.ALC[0], Q.ALC[1]]]), enLocal = t >= S.persiana - .1;
  /* ----- Ramiro: se duerme al sol (cabecea) y despierta de golpe ----- */
  const duerme = t < T.despierta ? sm(seg(t, T.cabecea - .5, T.cabecea + 1.6)) : 1 - seg(t, T.despierta, T.despierta + .25);
  const fR = { wide: t >= T.despierta && t < S.faltanE + .3 };
  /* ----- Tequila: en su punta del banco; el mordisco; se baja, va al local y sube a la escalera; pinta ----- */
  const inc = Q.INCLINA * (sm(seg(t, T.crunch - .55, T.crunch - .12)) - sm(seg(t, T.crunch + .5, T.crunch + 1.0)));
  const mordisquea = pulsoTP(t, T.crunch - .3, T.crunch + .35, .15, .2), mastica = t >= T.mastica[0] - .1 && t < T.mastica[1] + .9 ? 1 : 0;
  const enBanco = t < T.salta, enEsc = t >= T.base, narra = (t >= S.durmio - .1 && t < S.durmioE + .1) || (t >= S.comemos - .1 && t < S.comemosE + .1);
  const fT = { ...(narra ? { talk: false } : {}), blush: t >= S.comemos && t < S.comemosE + .4, happy: t >= S.lopeor + .3 && t < S.persiana };
  const ruta = diaRutaMQ(t, [[T.salta, qx, qz + .5, 34], [T.suelo, Q.SUELO[0], Q.SUELO[1], 0], [S.despierta - .12, Q.SALE[0], Q.SALE[1], 0], [S.despierta - .1, Q.LLEGA[0], Q.LLEGA[1], 0], [T.base, Q.BASE[0], Q.BASE[1], 0]]);
  const yEsc = enEsc ? diaTrepaMQ(t, T.base, T.arriba, E.alto, E.peldano) : 0, xEsc = EP.x, zEsc = diaPeldanoZMQ(E.z, yEsc);
  const pintando = T.letras.some(([a, b]) => t >= a && t < b), lean = 0;
  /* ----- los planos ----- */
  const mid = (rx + qx) / 2, C = { torre: cEnc(...DIA_TORRE_MQ),
    grupo: cEncXCB(1350, 562, 3.6, -92, 40, 1350, 150, -90), alc: cEncXCB(1395, 558, 4.2, -85, 0, 1395, 250, -95), teq: cEncXCB(qx - 36, qz, 10, -54, 120, qx - 36, 320, -62),
    dos: cEncXCB(1386, 558, 4.4, -88, 10, 1400, 240, -60), persiana: cEncXCB(2380, 2244, 2.3, -150, 60, 2360, 1714, -140), ram: cEncXCB(rx + 18, rz, 10, -56, 110, rx + 18, 300, -66),
    tres: cEncXCB(mid, rz, 7.2, -50, 70, mid, 240, -70), mordisco: cEncXCB(1308, 566, 9, -52, 90, 1308, 300, -64), sale: cEncXCB(1450, 690, 1.9, -95, 80, 1390, 120, -110),
    ramPlanta: cEncXCB(1290, 566, 10, -52, 110, 1290, 300, -62), pinta: cEncXCB(2302, 2234, 4, -128, 20, 2290, 1864, -140), ramLocal: cEncXCB(1452, 566, 2.2, -60, 170, 1247, -260, -80),
    fin: cEnc(1820, 2254, .46, 0, 150, -300, -150) };
  const P = diaCorteMQ(t, [[S.A, 'torre', 1.02], [T.llega, 'grupo', 1.03], [S.mojado - .12, 'alc', 1.03], [S.expulsado - .12, 'teq', 1.02], [S.amabilidad - .12, 'alc', 1.02],
    [S.pelo - .12, 'teq', 1.02], [S.lopeor - .12, 'dos', 1.03], [S.persiana - .1, 'persiana', 1.03], [S.cabecea - .1, 'ram', 1.03], [S.durmio - .1, 'tres', 1.03],
    [S.nibble2 - .1, 'mordisco', 1.04], [S.comemos - .1, 'teq', 1.03], [T.salta - .45, 'sale', 1.02], [S.despierta - .1, 'ramPlanta', 1.03], [S.letrero - .1, 'pinta', 1.03],
    [S.quepone - .12, 'ramLocal', 1.02], [S.unbar - .12, 'pinta', 1.02], [S.deque - .12, 'ramLocal', 1.02], [S.denoche - .12, 'pinta', 1.02], [S.denocheE + .1, 'fin', 1.03]]);
  camSet(diaCamMQ(t, P, C)); fill('#000');
  /* ----- lo que se pinta ----- */
  const items = put_ => {
    diaRamMQ(put_, t, rx, rz, { banco: true, duerme, f: fR });
    put_(mz - 1.5, () => diaMacetaMQ(mx, 34, mz - 1.5, { lado: 1, t }));
    put_(Q.REGADERA[1], () => { if (typeof regaderaMQ === 'function') regaderaMQ(t, Q.REGADERA[0], 0, Q.REGADERA[1], {}); });
    put_(Q.MALETA[1], () => { if (typeof maletaMQ === 'function') maletaMQ(Q.MALETA[0], 0, Q.MALETA[1], { mojada: .2, k: .8, t }); else if (typeof proMaletaMQ === 'function') proMaletaMQ(Q.MALETA[0], 0, Q.MALETA[1], { k: .8 }); });
    /* el alcalde, con la llave en la mano (el destello con la de SON) */
    if (t >= T.llega - .2 && typeof alcaldeMQ === 'function') { const ax = enLocal ? Q.ALCL[0] : RA.x, az = enLocal ? Q.ALCL[1] : RA.z, anda = !enLocal && RA.mueve;
      if (!(enLocal && t > S.cabecea)) { alcaldeMQ(put_, t, { happy: t >= S.bienvenido && t < S.bienvenidoE + .2 || t >= S.amabilidad && t < S.amabilidadE || t >= S.lopeor - .2 && t < S.persiana + 3, ...(anda && typeof andarTP === 'function' ? andarTP(t, .28) : {}) }, ax, az, { flip: true });
        const kx = enLocal ? ax - 58 : ax - 30, ky = enLocal ? 26 + 6 * sm(seg(t, T.cerrojo - .5, T.cerrojo)) * (1 - seg(t, T.persiana[0], T.persiana[0] + .4)) : 52 + Math.sin(t * 2.3) * 1.2, kz = az - 4;
        if (typeof llaveMQ === 'function' && !(enLocal && t > T.persiana[0] + .4)) put_(kz, () => llaveMQ(kx, ky, kz, { rot: enLocal ? 0 : -.5 + Math.sin(t * 2.3) * .06, destello: enLocal ? T.cerrojo : T.llave, k: .9, t })); } }
    /* la escalera, en el escaparate (la pone mientras Ramiro duerme), y el conejo */
    if (t >= T.escalera) put_(E.z + 30, () => diaEscaleraMQ(xEsc, EP.y, E.z, E.alto));
    if (enBanco) diaTeqMQ(put_, t, fT, qx + inc, qz + .5, { y: 34, sentado: 1, mojado: Q.MOJADO, mordisquea, mastica });
    else if (!enEsc) diaTeqMQ(put_, t, fT, ruta.x, ruta.z, { y: ruta.y, flip: ruta.dir >= 0, anda: ruta.mueve ? 1 : 0, sentado: !ruta.mueve, mojado: Q.MOJADO * .9, zs: ruta.y > 1 ? qz - 1 : undefined });
    else { const tope = t >= T.arriba - .02; diaTeqMQ(put_, t, fT, xEsc + lean, zEsc, { y: yEsc + EP.y, escalera: tope ? { alto: yEsc + EP.y, dibuja: false } : undefined, lleva: tope ? 'brocha' : undefined, pinta: pintando ? 1 : 0,
      anda: tope ? 0 : 1, sentado: !tope, mojado: Q.MOJADO * .8, shadow: false, zs: E.z - 1 }); }
  };
  const lo = { estado: 'persiana', persiana: T.persiana, pintado: u };
  diaPlazaMQ(t, Q.HORA, lo, items);
  diaCierraMQ(t, S, Q.HORA); }

/* =====================================================================
   LAS DOS · HAY UN TOPO. Rosa y la tartera; Ramiro, de guardia con un ojo; las lamas; tres mordiscos a la espalda de Ramiro; el palito
   Planos: el reloj de la torre (las dos) · Rosa y Ramiro (la tartera) · Ramiro · Rosa · Ramiro (la guardia) · Rosa · Ramiro · los dos ·
   Ramiro («Con el otro como») · AL FONDO, EL LOCAL: el conejo cuelga las lamas, baja y vuelve · Ramiro · LOS CUATRO: Rosa, Ramiro de cara a ella,
   la planta y el conejo, que se sube a su punta del banco y SE COME LO QUE QUEDA en el mismo plano · Ramiro se vuelve: el palito · los cuatro.
   ===================================================================== */
/* ROSA: de pie a la izquierda del banco, de cara a Ramiro; TARTERA: en el asiento, delante de Ramiro (que mira a la izquierda); ESC: la escalera
   en el escaparate (el peldaño de las lamas); BASE: su pie; VUELTA: por donde vuelve al banco; MALETA: ya en la puerta del local */
const DOS_MQ = { HORA: 14, ROSA: [1128, 590], TARTERA: [1257, 34, 560], REGADERA: [1212, 556], MALETA: [2422, 2220], BASE: [2258, 2190], VUELTA: [1418, 560], SALE: [2050, 1700], LLEGA: [1660, 760], ESC: { z: 2208, alto: 240, peldano: 7 }, INCLINA: -11 };
let DOS_T_MQ = null;
function dosTiemposMQ() { if (DOS_T_MQ) return DOS_T_MQ; const S = MQDOS, r2 = diaR2MQ, G = (k, d) => diaSonMQ('MQDOS', k, d);
  const c3 = G('crunch3', r2(S.nibble3 + 1.0)), cr = diaListaMQ(G('crunches', [c3, r2(c3 + .55), r2(c3 + 1.1)])), mas = diaListaMQ(G('mastica', [r2(cr[cr.length - 1] + .2), r2(cr[cr.length - 1] + .6)])), lamas = G('lamas', r2(S.lamas + .5));
  return DOS_T_MQ = { corte: r2(S.A + 1.7), tartera: G('tartera', r2(S.tartera + 1.0)), guardia: G('guardia', r2(S.guardia + .4)), lamas: [lamas, r2(lamas + 1.4)], baja: r2(lamas + 1.55), suelo: r2(lamas + 2.35),
    banco: r2(S.megusta + 1.2), crunches: cr, mastica: [mas[0], mas[mas.length - 1]], topo: G('topo', r2(S.topo + .3)), comeA: r2(S.espero), comeB: r2(S.comoE + .4) }; }
function sceneDosMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQDOS, T = dosTiemposMQ(), Q = DOS_MQ, V = MQV.PARADA, [rx, rz] = V.ramiro, [mx, mz] = V.maceta, [qx, qz] = V.tequila;
  const E = Q.ESC, hP = diaPeldanoMQ(E.alto, E.peldano), LX = onceLetrasXMQ(t), xEsc = LX.esc[1];
  /* ----- Ramiro: de cara a Rosa (flip), come; de guardia con un ojo (el otro, de reojo hacia la planta) hasta que vuelve el conejo; luego mira a
     Rosa; se vuelve en `topo` ----- */
  const vuelto = t >= T.topo, come = t >= T.comeA && t < T.comeB ? 1 : 0, guardia = t >= T.guardia && !vuelto, mira = t >= S.megusta - .2 ? 'delante' : 'atras';
  const fR = { wide: t >= S.hayuntopo - .3 && t < S.palitoE };
  /* ----- Tequila: en la escalera con el rollo de las lamas; las cuelga; baja; vuelve al banco por detrás de Ramiro; tres mordiscos ----- */
  const cr = T.crunches, b0 = cr[0], b1 = cr[cr.length - 1];
  const inc = Q.INCLINA * (sm(seg(t, b0 - .55, b0 - .12)) - sm(seg(t, b1 + .45, b1 + .95)));
  let mordisquea = 0; for (const c of cr) mordisquea = Math.max(mordisquea, pulsoTP(t, c - .28, c + .3, .12, .15));
  const mastica = t >= T.mastica[0] - .15 && t < T.mastica[1] + .35 ? 1 : 0;
  const enEsc = t < T.suelo, enBanco = t >= T.banco, yEsc = t < T.baja ? hP : diaTrepaMQ(t, T.baja, T.suelo, E.alto, E.peldano, true);
  const ruta = diaRutaMQ(t, [[T.suelo, Q.BASE[0], Q.BASE[1], 0], [S.denocheR - .14, Q.SALE[0], Q.SALE[1], 0], [S.denocheR - .12, Q.LLEGA[0], Q.LLEGA[1], 0], [T.banco - .55, Q.VUELTA[0], Q.VUELTA[1], 0], [T.banco, qx, qz + .5, 34]]);
  const fT = { blink: t >= T.topo + .2 && t < T.topo + .45, happy: t >= T.lamas[1] && t < T.lamas[1] + 1.2 };
  /* ----- los planos ----- */
  const C = { torre: cEnc(...DIA_TORRE_MQ), rosa2: cEncXCB(1215, 578, 5.2, -52, 60, 1215, 260, -70), ram: cEncXCB(rx + 24, rz, 9, -54, 110, rx + 24, 300, -66),
    rosa: cEncXCB(1100, 590, 6.5, -45, 80, 1120, 300, -60), fondo: cEncXCB(2330, 2234, 2.4, -150, 30, 2330, 1600, -140), cuatro: cEncXCB(1232, 578, 5.4, -52, 70, 1232, 280, -66), mordisco: cEncXCB(1302, 566, 9, -52, 90, 1302, 300, -64),
    ramPlanta: cEncXCB(1300, 566, 9.5, -52, 110, 1300, 300, -62) };
  const P = diaCorteMQ(t, [[S.A, 'torre', 1.02], [T.corte, 'rosa2', 1.03], [S.espero - .12, 'ram', 1.02], [S.ocho - .12, 'rosa', 1.02], [S.alguien - .12, 'ram', 1.04],
    [S.quien - .12, 'rosa', 1.02], [S.vigilo - .12, 'ram', 1.02], [S.unojo - .12, 'rosa2', 1.02], [S.como - .12, 'ram', 1.02], [S.lamas - .1, 'fondo', 1.03],
    [S.denocheR - .12, 'ram', 1.02], [S.megusta - .12, 'cuatro', 1.03], [S.nibble3 - .1, 'mordisco', 1.04], [S.topo - .1, 'ramPlanta', 1.03], [S.palito - .12, 'cuatro', 1.02]]);
  camSet(diaCamMQ(t, P, C)); fill('#000');
  const items = put_ => {
    diaRamMQ(put_, t, rx, rz, { banco: true, flip: !vuelto, come, tartera: false, guardia, mira, f: fR });
    put_(mz - 1.5, () => diaMacetaMQ(mx, 34, mz - 1.5, { lado: 1, t }));
    if (t >= T.tartera) { const dy = 5 * (1 - seg(t, T.tartera, T.tartera + .12)); put_(Q.TARTERA[2] - .3, () => { if (typeof tarteraMQ === 'function') tarteraMQ(Q.TARTERA[0], Q.TARTERA[1] + dy, Q.TARTERA[2], { abierta: 1, lechuga: 2, k: .9, t }); }); }
    put_(Q.REGADERA[1], () => { if (typeof regaderaMQ === 'function') regaderaMQ(t, Q.REGADERA[0], 0, Q.REGADERA[1], {}); });
    put_(Q.MALETA[1], () => { if (typeof maletaMQ === 'function') maletaMQ(Q.MALETA[0], 0, Q.MALETA[1], { k: .8, t }); });
    /* Rosa */
    if (typeof vecTP === 'function') vecTP(put_, t, 'rosa', { happy: t >= S.sigues && t < S.siguesE || t >= S.unojo && t < S.unojoE + .3 || t >= S.megusta && t < T.topo, wide: t >= S.quien && t < S.quienE + .2 }, Q.ROSA[0], Q.ROSA[1], {});
    /* la escalera y el conejo */
    put_(E.z + 30, () => diaEscaleraMQ(xEsc, 0, E.z, E.alto));
    if (enEsc) { const arriba = t < T.baja; diaTeqMQ(put_, t, fT, xEsc, diaPeldanoZMQ(E.z, yEsc), { y: yEsc, escalera: arriba ? { alto: yEsc, dibuja: false } : undefined, lleva: arriba && t < T.lamas[1] ? 'lamas' : undefined,
      anda: arriba ? 0 : 1, sentado: !arriba, shadow: false, zs: E.z - 1, after: arriba && t < T.lamas[0] + .25 ? diaRolloMQ : undefined }); }
    else if (!enBanco) diaTeqMQ(put_, t, fT, ruta.x, ruta.z, { y: ruta.y, flip: ruta.dir > 0, anda: ruta.mueve ? 1 : 0, sentado: !ruta.mueve, zs: ruta.y > 1 ? qz - 1 : undefined });
    else diaTeqMQ(put_, t, fT, qx + inc, qz + .5, { y: 34, sentado: 1, mordisquea, mastica });
  };
  diaPlazaMQ(t, Q.HORA, { estado: 'lamas', lamas: T.lamas }, items);
  diaCierraMQ(t, S, Q.HORA); }

/* =====================================================================
   LAS CUATRO · LA TRAMPA. Lechuga, hilo, regadera; la papelera; la paloma; el alcalde, empapado; el conejo en la escalera, con el neón apagado
   Planos: el reloj de la torre (las cuatro) · la trampa: Ramiro cuelga la regadera del respaldo y ata el hilo · Ramiro · EL ACECHO: el banco, la
   trampa, la papelera con el sombrero asomando y, al fondo, el conejo en lo alto de la escalera · la papelera de cerca · la paloma · EL ALCALDE:
   recoge la lechuga, el hilo tira, la regadera le cae en la chistera · la papelera («Tampoco es») · EL CONEJO EN LA ESCALERA, con el neón
   (chisporrotea) · todo a la vez: «Un buen detective nunca mira a la escalera».
   ===================================================================== */
/* PAPELERA: donde se esconde Ramiro (y él, detrás); LECHUGA: en el suelo, delante de la punta derecha del banco; GANCHO: el asa de la regadera
   en el respaldo (bancoParadaMT: y 64, z + 11, x + 52); ALC: donde se para el alcalde a recogerla; ALC0: de dónde viene; RAM0: dónde monta la trampa;
   PALOMA: de dónde viene y dónde picotea; ESC: la escalera bajo el neón (alto 240: arriba, sus manos llegan al letrero, LETRERO .92: a medio colgar) */
const CUA_MQ = { HORA: 16, PAPELERA: [1470, 590], RAM: [1478, 604], LECHUGA: [1374, 0, 527], GANCHO: [1352, 64, 577], ALC: [1374, 541], ALC0: [1080, 576], RAM0: [1414, 542],
  REG0: [1386, 0, 552], PALOMA: [[1250, 505], [1354, 522]], ESC: { x: 2354, z: 2210, alto: 240 }, LETRERO: .92, TARTERA: [1257, 34, 560], MALETA: [2422, 2220] };
/* lo alto de la chistera del alcalde EN ESTE PLANO (el sprite se escala en píxeles enteros: según el zoom mide algo menos de 183) */
function cuaChisteraMQ(z) { if (typeof elencoCanvas !== 'function' || typeof pxCell !== 'function' || !ELENCO.prospero || z - CAM.z < 15) return 183;
  const c = elencoCanvas('prospero', { sash: true }), top = typeof cajaTP === 'function' ? cajaTP(c).top : 0; return (c.height - top) * pxCell('prospero', z) / (PS(z) * U); }
let CUA_T_MQ = null;
function cuaTiemposMQ() { if (CUA_T_MQ) return CUA_T_MQ; const S = MQCUATRO, r2 = diaR2MQ, G = (k, d) => diaSonMQ('MQCUATRO', k, d), hilo = G('hilo', r2(S.cae + .25));
  return CUA_T_MQ = { corte: r2(S.A + 1.7), cuelga: G('cuelga', r2(S.trampa + 1.4)), nudo: G('nudo', r2(S.trampa + 2.3)), esconde: G('esconde', r2(S.esconde + .5)), paloma: G('paloma', r2(S.paloma + .35)),
    vuela: G('vuela', r2(S.nopalomaE + .15)), hilo, cae: hilo, neon: G('neonPrueba', r2(S.mira + 1.0)), alc0: r2(S.alcalde + .1), alc1: r2(S.alcalde + 2.05), coge: [r2(S.selehacaido + 1.1), r2(S.selehacaido + 2.0)],
    tensa: [r2(S.selehacaido + 2.0), r2(hilo - .05)], binC: r2(S.papelera + 4.2) }; }
function sceneCuatroMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQCUATRO, T = cuaTiemposMQ(), Q = CUA_MQ, V = MQV.PARADA, [mx, mz] = V.maceta, E = Q.ESC;
  /* ----- Ramiro: cuelga la regadera, ata el hilo, se va a la papelera y se esconde (asoma más cuando habla) ----- */
  const RR = diaRutaMQ(t, [[T.esconde - .95, Q.RAM0[0], Q.RAM0[1]], [T.esconde - .1, Q.RAM[0], Q.RAM[1]]]), esc = t >= T.esconde - .1;
  const habla = (t >= S.nopaloma - .3 && t < S.nopalomaE) || (t >= S.tampoco - .3 && t < S.tampocoE + .3) || (t >= S.selehacaido && t < S.regaderaE);
  const asoma = habla ? 1 : .4 + .25 * Math.max(0, Math.sin(t * .9));
  /* ----- la regadera: del suelo al respaldo (cuelga) y, al tirar el hilo, encima de la chistera ----- */
  const sube = seg(t, T.cuelga - .45, T.cuelga), G0 = Q.REG0, G1 = Q.GANCHO;
  const regX = lerp(G0[0], G1[0], sm(sube)), regY = t >= T.cuelga ? G1[1] : lerp(G0[1] + 26, G1[1], sm(sube)) + Math.sin(sube * PI) * 14, regZ = lerp(G0[2], G1[2], sm(sube)), cuelga = t >= T.cuelga - .45;
  const encima = t >= T.cae + .5;
  /* ----- la paloma ----- */
  const PA = Q.PALOMA, pu = seg(t, S.paloma, S.paloma + .85), px = lerp(PA[0][0], PA[1][0], pu), pz = lerp(PA[0][1], PA[1][1], pu);
  /* ----- el alcalde: llega, recoge la lechuga, el hilo tira, empapado ----- */
  const RA = diaRutaMQ(t, [[T.alc0, Q.ALC0[0], Q.ALC0[1]], [T.alc1, Q.ALC[0], Q.ALC[1]]]), coge = sm(seg(t, T.coge[0], T.coge[1])), tenso = seg(t, T.tensa[0], T.tensa[1]);
  /* ----- Tequila, arriba en la escalera, con el neón ----- */
  const fT = { happy: t >= S.escalera && t < S.END, wide: t >= T.neon && t < T.neon + .5, ...((t >= S.papelera - .1 && t < S.papeleraE + .1) || (t >= S.nomemovi - .1) ? { talk: false } : {}) };
  /* ----- los planos ----- */
  const C = { torre: cEnc(...DIA_TORRE_MQ), trampa: cEncXCB(1385, 552, 5, -58, 60, 1385, 260, -70), ramT: cEncXCB(1402, 542, 9, -50, 100, 1402, 300, -60),
    acecho: cEncXCB(1452, 640, 1.9, -110, 60, 1420, 150, -120), bin: cEncXCB(1516, 596, 8, -36, 70, 1500, 330, -50), pal: cEncXCB(1418, 545, 5, -42, 110, 1418, 270, -60),
    alc: cEncXCB(1410, 541, 3.0, -143, 0, 1410, 230, -100), esc: cEncXCB(2354, 2232, 4.2, -262, 60, 2330, 1814, -230), final: cEncXCB(1468, 680, 1.6, -60, -60, 1410, 100, -130) };
  const P = diaCorteMQ(t, [[S.A, 'torre', 1.02], [T.corte, 'trampa', 1.03], [S.viene - .12, 'ramT', 1.03], [S.esconde - .1, 'acecho', 1.02], [T.binC, 'bin', 1.03],
    [S.paloma - .1, 'pal', 1.03], [S.alcalde - .1, 'alc', 1.02], [S.tampoco - .12, 'bin', 1.02], [S.mira - .1, 'esc', 1.03], [S.escalera - .12, 'final', 1.02]]);
  camSet(diaCamMQ(t, P, C)); fill('#000');
  const items = put_ => {
    /* el banco: la maceta (un palito) y la tartera de Rosa, con una hoja de lechuga menos */
    put_(mz - 1.5, () => diaMacetaMQ(mx, 34, mz - 1.5, { lado: 1, t }));
    put_(Q.TARTERA[2] - .3, () => { if (typeof tarteraMQ === 'function') tarteraMQ(Q.TARTERA[0], Q.TARTERA[1], Q.TARTERA[2], { abierta: 1, lechuga: 1, k: .9, t }); });
    put_(Q.MALETA[1], () => { if (typeof maletaMQ === 'function') maletaMQ(Q.MALETA[0], 0, Q.MALETA[1], { k: .8, t }); });
    /* Ramiro */
    if (!esc) diaRamMQ(put_, t, RR.x, RR.z, { flip: !RR.mueve, anda: RR.mueve ? 1 : 0 });
    else diaRamMQ(put_, t, Q.RAM[0], Q.RAM[1], { escondido: DIA_PAPELERA_MQ.ALTO, asoma, flip: true });
    put_(Q.PAPELERA[1], () => diaPapeleraMQ(t, Q.PAPELERA[0], Q.PAPELERA[1]));
    /* la regadera y la lechuga con su hilo (el hilo, desde el nudo: después de la regadera, que da el asa) */
    let Rg = null; const sobre = [Q.ALC[0], cuaChisteraMQ(Q.ALC[1]), Q.ALC[1] - 6], regZk = encima ? Q.ALC[1] - 7 : Math.max(regZ, 560);
    put_(regZk, () => { if (typeof regaderaMQ !== 'function') return; Rg = cuelga ? regaderaMQ(t, regX, regY, regZ, { colgada: true, cae: T.cae, sobre, lado: 1 }) : regaderaMQ(t, G0[0], 0, G0[2], {}); });
    const lx = lerp(Q.LECHUGA[0], Q.ALC[0] + 22, coge), ly = lerp(0, 44, coge), lz = lerp(Q.LECHUGA[2], Q.ALC[1] - 9, coge);
    put_(lz, () => { if (typeof lechugaMQ !== 'function') return; const hilo = t >= T.nudo && Rg ? Rg.asa : null; lechugaMQ(lx, ly, lz, { hilo, tenso, alzada: coge, rot: .3, t }); });
    /* la paloma */
    if (t >= S.paloma && typeof palomaMQ === 'function') put_(pz, () => palomaMQ(t, px, 0, pz, { flip: true, anda: pu > 0 && pu < 1, picotea: pu >= 1 ? 1 : 0, vuela: T.vuela, k: 1 }));
    /* el alcalde */
    if (t >= T.alc0 && typeof alcaldeMQ === 'function') alcaldeMQ(put_, t, { happy: t < T.cae + .2, wide: t >= T.cae + .2, ...(RA.mueve && typeof andarTP === 'function' ? andarTP(t, .3) : {}) }, RA.x, RA.z, {});
    /* la escalera y el conejo, arriba, sujetando el neón */
    put_(E.z + 30, () => diaEscaleraMQ(E.x, 0, E.z, E.alto));
    diaTeqMQ(put_, t, fT, E.x + 4, diaPeldanoZMQ(E.z, E.alto), { y: E.alto, escalera: { alto: E.alto, dibuja: false }, lleva: 'neon', shadow: false, zs: E.z - 1 });
  };
  diaPlazaMQ(t, Q.HORA, { estado: 'lamas', letrero: Q.LETRERO, chispa: T.neon }, items);
  diaCierraMQ(t, S, Q.HORA); }
