/* =====================================================================
   PANORAMA PARA MORDISQUEAR · BAR TEQUILA y FUI YO (agente F): el corazón del episodio
   sceneBarMQ (MQBAR): las seis. La plaza, tarde dorada: Ramiro en el banco con el palito; el neón TEQUILA se enciende letra a letra (plano de
     la fachada), parpadea; Ramiro cruza la plaza, empuja la puerta y se mete en lo oscuro. DENTRO: corte seco al bar en cine negro (el color
     se va en un segundo: o.gris de .3 a 1). Entra mirando las salidas (el narrador), sube al taburete. «Lagos. Ramiro Lagos.» «Ya lo sé.
     Tequila.» LA PARED DE LOS RECORTES: la panorámica en el mundo (recA → recB) y el inserto de cerca (recortesPantMQ): son todos sus casos.
     «¿Hasta el del roscón?» «Ese dos veces.» (el inserto, con foco en los dos recortes del roscón). «Un pato se mojaba por alguien.» «Un vaso.
     Con gas.»: Tequila salta por detrás de la barra hasta la otra punta, coge el vaso y LO DESLIZA por toda la barra: frena solo y se para
     justo delante del pico de Ramiro (SON_MQ.MQBAR.para). «Del estanque.» (lleva lenteja). El reloj, parado a las diez. «Para los que esperan
     el siete.»
   sceneNueveMQ (MQNUEVE): las nueve, el bar lleno (Carmen y Alba, con su cartera, en las mesitas; el alcalde, todavía goteando, y Rosa en los
     taburetes de las puntas). «¿Y mi esqueje?» Ramiro pone la maceta (el palito) en la barra y ¡CLIC!: LA LÁMPARA (interrogatorio: el cono
     duro, todo lo demás a oscuras, la banda se corta). Tequila baja las orejas. «Fui yo.» … «Se dice perdón.» Saca el agave (en color sobre el
     gris). «...Pincha.» «Por eso.» Alba se lo lleva; la lámpara se apaga y vuelve la banda (retoma). Por la ventana, el siete enciende las luces.
     El narrador. «Gracias, Tequila.» Las diez campanadas. El final: el bar vacío, Ramiro en su taburete con su vaso, Tequila secando, el reloj
     a las diez.
   Todo es función de t. Los instantes de lo que suena salen de SON_MQ (con guarda; si no está, las mismas cuentas desde las marcas). Lo de
   otros módulos (barMQ, plazaMQ, tequilaMQ, ramiroMQ, vasoBarMQ, agaveMQ, macetaMQ, recortesPantMQ) se llama con guarda y tiene reserva.
   Las ayudas de la escena de las seis empiezan por «bar6»; las de las nueve, por «nue».
   EL COLOR EN EL BAR: barMQ pone el gris y luego llama a o.color (pinta en el acto, por delante de todo lo gris). Ahí van el vaso, el agave y
   el vaso que seca Tequila (tequilaMQ con { capa: 'color', enColor: ['vaso'] }), recortando la caja de quien, gris, les queda delante (Ramiro).
   ===================================================================== */
/* ---------- ayudas ---------- */
/* un instante (o lista) de la tabla de la música, SON_MQ[escena][clave], o el de reserva */
const bar6SonMQ = (esc, k, def) => { const Z = typeof SON_MQ !== 'undefined' && SON_MQ ? SON_MQ : null, E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const bar6R2MQ = v => Math.round(v * 100) / 100;
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; su cámara, con un empuje lento hasta el corte siguiente. Un plano puede
   ser una función de u (0…1 entre su corte y el siguiente): una panorámica */
function bar6CorteMQ(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function bar6CamMQ(t, P, C) { const u = sm(seg(t, P.a, P.b)), c0 = C[P.n] || C.general, c = typeof c0 === 'function' ? c0(u) : c0, k = lerp(1, P.k, u); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
const bar6MezclaCamMQ = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: lerp(a.zoom, b.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir } (suave entre cada dos puntos) */
function bar6RutaMQ(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u) + (Math.abs((b[3] ?? 0) - (a[3] ?? 0)) > 5 ? Math.sin(u * PI) * 12 : 0), mueve: d > 1, dir: Math.sign(b[1] - a[1]), salta: Math.abs((b[3] ?? 0) - (a[3] ?? 0)) > 5 }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0 }; }
/* repinta f() recortando las cajas (en el mundo: [x0, x1, y0, y1, z], y = altura) de quien, gris, le queda delante a la profundidad z */
function bar6SinMQ(cajas, z, f) { const L = (cajas || []).filter(c => c && c[4] < z - .5 && c[4] - CAM.z >= 15);
  ctx.save(); if (L.length) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, H);
    for (const [x0, x1, y0, y1, zz] of L) { const a = toPx(PJ(x0, -y1, zz)), b = toPx(PJ(x1, -y0, zz)); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    ctx.clip('evenodd'); T0(); }
  try { f(); } finally { ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
/* las cámaras del bar (las probadas de B) y una a medida: cEnc(x, z, ps, alto del centro (−), desplazamiento, z de la cámara, altura (−)) */
const bar6CamBarMQ = n => typeof BAR_MQ !== 'undefined' && BAR_MQ.cam && BAR_MQ.cam[n] ? cEnc(...BAR_MQ.cam[n]) : cEnc(0, 720, 3.4, -118, 110, 150, -125);
/* el bar, o (si B no está) una reserva sencilla en gris */
function bar6BarMQ(t, o) { if (typeof barMQ === 'function') return barMQ(t, o);
  fill('#141214'); const D = MQV.DENTRO, Bb = D.barra; o.items && o.items(put, t); put(Bb.z, () => box3({ x0: Bb.x0, x1: Bb.x1, y0: -Bb.alto, y1: 0, z0: Bb.z - 25, z1: Bb.z + 25 }, { front: [40, 36, 34], top: [70, 64, 60] })); flush(); if (typeof grisMT === 'function') grisMT(1);
  if (o.color) o.color((z, f) => { const fn = typeof z === 'function' ? z : f; ctx.save(); fn(); ctx.restore(); T0(); }, t);
  return { barra: { x0: Bb.x0, x1: Bb.x1, z: Bb.z, alto: Bb.alto, frente: Bb.z - 25 }, tequila: [D.tequila[0], D.tarima, D.tequila[1]], ramiro: [D.ramiro[0], D.asiento, D.ramiro[1]], taburetes: D.taburetes.map(([x, z]) => [x, D.asiento, z]) }; }
/* Tequila (o una reserva: una bola crema con melena) */
function bar6TeqMQ(put_, t, f, x, z, o) { if (typeof tequilaMQ === 'function') return tequilaMQ(put_, t, f, x, z, o);
  if (o.capa === 'color') return null; const y = o.y ?? 0; put_(z, () => { const p = PJ(x, -(y + 24), z), s = PS(z); ctx.fillStyle = 'rgb(220,200,170)'; ctx.beginPath(); ctx.arc(p[0], p[1], 16 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,244,230)'; ctx.beginPath(); ctx.arc(p[0] - 8 * s, p[1] - 6 * s, 11 * s, 0, TAU); ctx.fill(); });
  if (!o.noMark) posMark('tequila', x, y, z, 40); return { x, y, pata: [x - 14, y + 30, z - 2], boca: [x - 14, y + 34, z - 1] }; }
/* Ramiro (ramiroMQ, o ramiroCV) */
function bar6RamMQ(put_, t, x, z, o) { if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, o);
  const { taburete, banco, vaso, bebe, ...r } = o; if (typeof ramiroCV !== 'function') return null; return ramiroCV(put_, t, x, z, taburete ? { sentado: 1, y: 62, ...r } : banco ? { sentado: 1, y: 34, ...r } : r); }
/* el vaso de agua con gas (en color) */
function bar6VasoMQ(x, y, z, o) { if (typeof vasoBarMQ === 'function') return vasoBarMQ(x, y, z, { gas: true, ...o }); if (typeof teqCosaMQ === 'function') return teqCosaMQ(o.t ?? T_TP, 'vaso', x, y, z, o); return null; }
/* la caja de Ramiro sentado en su taburete (para recortar lo que va en color detrás de él) */
const bar6CajaRamMQ = (x, y, z, flip) => [x - (flip ? 15 : 12), x + (flip ? 12 : 15), y - 2, y + 50, z];

/* =====================================================================
   BAR TEQUILA · las seis
   Planos: el banco y el local (Ramiro sentado con el palito; el neón, apagado) · EL NEÓN, de cerca: TEQUILA letra a letra y el parpadeo · la
   fachada: Ramiro cruza, la puerta se abre (la campanilla), entra en lo oscuro y la puerta se cierra · DENTRO (corte seco; el color se va en
   un segundo): el plano general; entra por delante, mirando a un lado y a otro (el narrador) y sube al taburete · Ramiro · Tequila · LA PARED:
   la panorámica y el inserto · Ramiro (mira la pared) · Tequila · la barra · Ramiro · Tequila y el inserto del roscón · Ramiro · Tequila · la
   barra (el corazón) · Ramiro («Un vaso. Con gas.») · la barra entera: Tequila en la otra punta DESLIZA EL VASO · de cerca: el vaso se para
   delante de Ramiro · Tequila («Del estanque.») · Ramiro, con el vaso · el reloj · la barra · Tequila · el general (fundido).
   ===================================================================== */
/* RAMIRO: el banco (MQV.PARADA.ramiro), el suelo delante del banco, la puerta del local (MQV.BAR.puerta) y, dentro, el taburete de en medio.
   ENTRA: por dónde pasa dentro (de delante a la izquierda, hasta su taburete) y cuándo mira a un lado y a otro. TEQUILA: detrás de la barra, en
   su tarima (x 40); para el vaso salta hasta la otra punta (OTRA: x 190). EL VASO: dónde lo pone en la barra y dónde se para (delante del pico) */
const BAR6_MQ = { HORA: 18, SUELO: [1258, 540], PUERTA: MQV.BAR.puerta, TEQ: 40, OTRA: 190, VASO_DE: 172, VASO_A: 2, VASO_Z: 690, BARRA_Y: 100, ALZA: 12,
  ENTRA: [[0, -250, 330], [1.5, -150, 470], [3.3, -90, 560], [4.9, -30, 616]], MIRA: [1.7, 2.6, 3.4] };
let BAR6_T_MQ = null;
function bar6TiemposMQ() { if (BAR6_T_MQ) return BAR6_T_MQ; const S = MQBAR, r2 = bar6R2MQ, G = (k, d) => bar6SonMQ('MQBAR', k, d);
  const neon = G('neon', [0, 1, 2, 3, 4, 5, 6].map(i => r2(S.neon + .3 + i * .27))), puerta = G('puerta', r2(S.entra + .5)), cierra = G('cierra', r2(S.dentro - .25)), vaso = G('vaso', r2(S.vaso + .5)), para = G('para', r2(S.vaso + 2.0));
  return BAR6_T_MQ = { neon, parpadeo: G('parpadeo', r2(neon[neon.length - 1] + .55)), puerta, cierra, dentro: G('dentro', S.dentro), vaso, para, reloj: G('reloj', r2(S.reloj + .6)),
    levanta: r2(S.A + .55), anda0: r2(S.A + .95), llega: r2(puerta - .15), entraP: r2(puerta + .25), sube: r2(S.dentro + 5.0), ida: [r2(S.congas + .4), r2(S.congas + 1.3)], vuelta: [r2(S.sabetodo + .1), r2(S.sabetodo + 1.1)] }; }
function sceneBarMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQBAR, T = bar6TiemposMQ(), Q = BAR6_MQ;
  const dentro = t >= T.dentro;
  if (!dentro) bar6PlazaMQ(t, S, T, Q); else bar6DentroMQ(t, S, T, Q);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); fadeTo('#000', seg(t, S.END - 1.1, S.END - .05)); }

/* ----- fuera: la plaza a las seis ----- */
function bar6PlazaMQ(t, S, T, Q) { const V = MQV.PARADA, [rx, rz] = V.ramiro, [mx, , mz] = [V.maceta[0], 34, V.maceta[1] - 1.5], [px, pz] = Q.PUERTA;
  /* la puerta: se abre con la campanilla, se cierra detrás de él */
  const ab = sm(seg(t, T.puerta, T.puerta + .3)) * (1 - sm(seg(t, T.cierra - .3, T.cierra)));
  /* Ramiro: sentado; se baja del banco; cruza la plaza hasta la puerta; espera a que se abra; entra en lo oscuro */
  const ruta = [[T.levanta, rx, rz, 34], [T.levanta + .35, Q.SUELO[0], Q.SUELO[1], 0], [T.anda0, Q.SUELO[0], Q.SUELO[1], 0], [T.anda0 + 1.1, Q.SUELO[0] + 150, Q.SUELO[1] + 170, 0],
    /* (el bar está al fondo de la plaza, a la derecha del Teatro: la travesía larga pasa mientras se ve el neón de cerca; en el plano de la fachada entra por la izquierda) */
    ...(() => { const tc = T.neon[Math.min(4, T.neon.length - 1)] + .05; return tc > T.anda0 + 1.2 && tc < T.llega - 1 ? [[tc - .02, px - 420, pz - 120, 0]] : []; })(), [T.llega - .9, px - 70, pz - 38, 0], [T.llega, px - 6, pz - 18, 0],
    [T.entraP, px - 6, pz - 18, 0], [T.entraP + .75, px + 2, pz + 14, 0]];
  const R = bar6RutaMQ(t, ruta), sentado = t < T.levanta, a = 1 - sm(seg(R.z, pz - 8, pz + 12));
  const C = { local: bar6CamPlazaMQ('bancoLocal', cEnc(1450, 840, 1.25, -170, 40, 100, -140)), neon: bar6CamPlazaMQ('neon', cEnc(1584, 840, 5.2, -330, 0, 400, -200)), fachada: bar6CamPlazaMQ('fachada', cEnc(1590, 840, 2.2, -190, 0, 300, -150)) };
  const P = bar6CorteMQ(t, [[S.A, 'local', 1.02], [S.neon - .07, 'neon', 1.05], [T.neon[Math.min(4, T.neon.length - 1)] + .05, 'fachada', 1.07]]);
  camSet(bar6CamMQ(t, P, C)); fill('#000');
  const items = put_ => {
    if (typeof macetaMQ === 'function') put_(mz, () => macetaMQ(mx, 34, mz, { lado: 1, t }));
    if (a > .01) { if (sentado) bar6RamMQ(put_, t, rx, rz, { banco: true, flip: false });
      else bar6RamMQ(put_, t, R.x, R.z, { y: R.y, anda: R.mueve && !R.salta, flip: R.dir < 0, a }); } };
  const local = { estado: 'neon', neon: T.neon, parpadeo: T.parpadeo, zumba: 1, abierta: ab };
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: Q.HORA, local, items });
  else if (typeof plazaNC === 'function') plazaNC(t, { hora: 'tarde', hour: 18, buzon: false, corazones: false, altavoces: false, velador: false, parada: true, items });
  else fill('#c08850');
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : { tone: [255, 230, 200], vig: .46 }); }
const bar6CamPlazaMQ = (n, d) => typeof BAR_MQ !== 'undefined' && BAR_MQ.cam && BAR_MQ.cam[n] ? cEnc(...BAR_MQ.cam[n]) : d;

/* ----- dentro: el bar en cine negro ----- */
function bar6DentroMQ(t, S, T, Q) { const D = MQV.DENTRO, [tx, tz] = D.tequila, ty = D.tarima + BAR6_MQ.ALZA, [rx, rz] = D.ramiro, ry = D.asiento, BY = Q.BARRA_Y, VZ = Q.VASO_Z;
  /* RAMIRO: entra por delante, mirando las salidas, y sube a su taburete; mira la pared de los recortes; el vaso, en la mano desde «Se lo sabe todo» */
  const t0 = T.dentro, E = Q.ENTRA.map(([d, x, z]) => [t0 + d, x, z, 0]).concat([[T.sube - .1, rx, rz - 14, 0], [T.sube + .45, rx, rz, ry]]), RR = bar6RutaMQ(t, E), enTab = t >= T.sube + .45;
  const giros = Q.MIRA.filter(d => t >= t0 + d).length, mirandoSalidas = !enTab && giros % 2 === 1;
  const miraPared = t >= S.recortes + .1 && t < S.todos - .1, conVaso = t >= S.sabetodo - .2, bebe = conVaso ? pulsoTP(t, S.sabetodoE + .2, S.sabetodoE + 1.3, .3, .35) : 0;
  const ramO = enTab ? { taburete: true, flip: miraPared, f: { wide: t >= S.miscasos && t < S.miscasosE + .2 } } : { y: RR.y, anda: RR.mueve && !RR.salta, flip: mirandoSalidas || (RR.dir < 0 && !RR.mueve) };
  if (enTab && conVaso) Object.assign(ramO, { vaso: { lenteja: true }, bebe });
  /* TEQUILA: seca un vaso; para servir salta hasta la otra punta, coge el vaso, lo desliza y vuelve */
  const [i0, i1] = T.ida, [v0, v1] = T.vuelta, tqX = t < i1 ? lerp(Q.TEQ, Q.OTRA, sm(seg(t, i0, i1))) : t < v0 ? Q.OTRA : lerp(Q.OTRA, Q.TEQ, sm(seg(t, v0, v1))), salta = (t >= i0 && t < i1) || (t >= v0 && t < v1);
  const empuja = T.vaso - .35, desl = t >= empuja && t < v0 ? sm(seg(t, empuja, empuja + .35)) * (1 - sm(seg(t, T.para + .2, T.para + .8))) : null;
  const narra = t >= S.entro - .1 && t < S.entroE + .1;
  const teqF = { ...(narra ? { talk: false } : {}), wide: t >= S.tequila - .1 && t < S.tequila + .6 };
  const teqO = salta ? { y: ty, anda: 1, flip: t < i1, delantal: true } : desl != null ? { y: ty, desliza: desl, delantal: true } : t >= i1 && t < v0 ? { y: ty, seca: t < empuja - .05 ? 1 : 0, vasoO: { lenteja: true }, delantal: true, ...(t >= empuja - .05 ? { erguido: true, seca: null } : {}) } : { y: ty, seca: 1, delantal: true };
  /* EL VASO por la barra: aparece donde lo deja (VASO_DE) y se desliza hasta delante del pico de Ramiro; se queda hasta que él lo coge */
  const hayVaso = t >= empuja && !conVaso, vasoD = { t0: T.vaso, de: [Q.VASO_DE, BY, VZ], a: [Q.VASO_A, BY, VZ], dur: Math.max(.6, T.para - T.vaso) };
  /* LOS PLANOS */
  const cam = n => bar6CamBarMQ(n), C = { general: cam('general'), ramiro: cam('ramiro'), tequila: cEnc(Q.TEQ + 45, tz, 7, -124, 50, 400, -125), barra: cam('barra'), reloj: cam('reloj'),
    pared: u => bar6MezclaCamMQ(cam('recA'), cam('recB'), u), larga: cEnc(85, 720, 3.0, -118, 110, 150, -125), vasoC: cEnc(-6, VZ, 9, -104, 70, 470, -114),
    otra: cEnc(Q.OTRA + 10, tz, 7, -124, 50, 400, -125), entra: cEnc(-90, 800, 1.9, -130, 40, -150, -135) };
  const tI = bar6R2MQ((S.recortes + S.miscasos) / 2 + .35), roscon0 = bar6R2MQ(S.dosveces + .85);
  const K = [[t0, 'entra', 1.1], [S.lagos - .1, 'ramiro', 1.03], [S.tequila - .1, 'tequila', 1.04], [S.recortes - .1, 'pared', 1], [S.miscasos - .06, 'ramiro', 1.04], [S.todos - .1, 'tequila', 1.05],
    [S.prohibido - .1, 'barra', 1.04], [S.roscon - .1, 'ramiro', 1.03], [S.dosveces - .1, 'tequila', 1.03], [S.porque - .1, 'ramiro', 1.03], [S.nopasaba - .1, 'tequila', 1.05], [S.semojaba - .1, 'barra', 1.09],
    [S.congas - .1, 'ramiro', 1.03], [i1 + .1, 'larga', 1.02], [T.para - .55, 'vasoC', 1.03], [S.estanque - .1, 'otra', 1.03], [S.sabetodo - .1, 'ramiro', 1.03], [S.reloj - .05, 'reloj', 1.06],
    [S.parado - .1, 'barra', 1.03], [S.siempre - .1, 'tequila', 1.05], [S.esperan - .1, 'general', 1.1]];
  const P = bar6CorteMQ(t, K); camSet(bar6CamMQ(t, P, C)); fill('#000');
  let ram = null;
  const gris = .3 + .7 * sm(seg(t, t0, t0 + 1.1));
  bar6BarMQ(t, { gris, lampara: 0, lleno: 0,
    items: put_ => {
      ram = bar6RamMQ(put_, t, RR.x, RR.z, ramO);
      bar6TeqMQ(put_, t, teqF, tqX, tz, teqO);
    },
    /* en color: el vaso por la barra, el de Tequila (seca) y el de Ramiro; recortando a Ramiro si le queda delante */
    color: () => { const caja = enTab ? [bar6CajaRamMQ(rx, ry, rz, miraPared)] : [];
      if (hayVaso) bar6SinMQ(caja, VZ, () => bar6VasoMQ(0, BY, VZ, { desliza: vasoD, lenteja: true, t }));
      if (typeof tequilaMQ === 'function') bar6SinMQ(caja, tz, () => tequilaMQ((z, f) => f(), t, teqF, tqX, tz, { ...teqO, capa: 'color', enColor: ['vaso'], noMark: true }));
      if (ram && ram.vaso && conVaso) bar6VasoMQ(ram.vaso[0], ram.vaso[1], ram.vaso[2], { lenteja: true, t, rot: .5 * bebe }); } });
  postFx(t, typeof BAR_MQ !== 'undefined' ? BAR_MQ.tono : { tone: [232, 232, 232], vig: .8 });
  /* LOS INSERTOS: la pared de los recortes de cerca (la panorámica) y el del roscón (los dos) */
  if (typeof recortesPantMQ === 'function') {
    if (t >= tI && t < S.miscasos - .06) recortesPantMQ(t, { t0: tI, pan: lerp(.08, .62, sm(seg(t, tI, S.miscasos))), panY: .4, zoom: 1.05 });
    if (t >= roscon0 && t < S.porque - .1) recortesPantMQ(t, { t0: roscon0, foco: 'roscon', zoom: lerp(1, 1.08, seg(t, roscon0, S.porque)) }); } }

/* =====================================================================
   FUI YO · las nueve
   Planos: el bar lleno (la gente, las mesitas) · Carmen, con el alcalde detrás («¿Y mi esqueje?») · Ramiro · LA LÁMPARA: la maceta en la barra y ¡CLIC!
   · Tequila bajo la lámpara (las orejas, «Fui yo» y la confesión) · la lámpara (los dos) · Rosa («Se dice perdón») · Tequila · la lámpara: saca el
   agave · el agave de cerca (los tres: la maceta, el agave, Ramiro y Tequila): «Esta no me la como», PINCHA, «Por eso.» · Alba («Me la llevo»;
   la lámpara se apaga) · el bar: Alba se va con el agave y, por la ventana, el siete enciende las luces · la ventana (el narrador) · el general,
   ya vacío (el narrador) · la barra: «Aquí siempre son las diez»; las campanadas; el siete se va; fundido.
   ===================================================================== */
/* LA GENTE (en los taburetes, y = asiento; en las sillas de las mesitas, y 46): [id, x, z, y, flip]. EL ALCALDE gotea (todavía mojado de las
   cuatro). TEQUILA, para el interrogatorio, un poco más a la izquierda (debajo de la luz). LA MACETA y EL AGAVE en la barra, bajo la lámpara */
const NUE_MQ = { TEQ: 34, MACETA: [-58, 696], AGAVE: [-14, 694], BARRA_Y: 100,
  /* los dos taburetes de al lado de Ramiro, vacíos (el interrogatorio: nadie cortado en los planos de la lámpara). En las sillas de dentro de
     las mesitas, Carmen (izquierda) y Alba (derecha), que son bajitas; detrás de ellas, en los taburetes de las puntas, el alcalde (asoma la
     cara y la chistera por encima de Carmen, goteando) y Rosa (por encima de Alba).
     ALBA: se va con el agave hacia delante, a la derecha */
  GENTE: [['carmen', -250, 476, 46, false], ['b48', 220, 476, 46, true], ['prospero', -330, 640, 62, false], ['rosa', 290, 640, 62, true]],
  ALBA: [[0, 120, 590], [3.6, 300, 300]] };
let NUE_T_MQ = null;
function nueTiemposMQ() { if (NUE_T_MQ) return NUE_T_MQ; const S = MQNUEVE, r2 = bar6R2MQ, G = (k, d) => bar6SonMQ('MQNUEVE', k, d);
  const lampara = G('lampara', r2(S.lampara + 1.1)), diez = G('diez', Array.from({ length: 10 }, (_, k) => r2(S.buenoscasosE + .15 + k * .7)));
  return NUE_T_MQ = { lampara, maceta: G('maceta', r2(S.lampara + .5)), orejas: G('orejas', r2(S.orejas + .6)), agave: G('agave', r2(S.perdonTE + .9)), pincha: G('pincha', r2(S.pincha + .8)),
    retoma: G('retoma', r2(S.poresoE + .3)), bus: G('bus', r2(S.bus + .3)), diez, busSale: G('busSale', r2(diez[0] + .5)), sale: r2(S.mellevoE + .3), vacio: r2(S.buenoscasos - .1) }; }
function sceneNueveMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQNUEVE, T = nueTiemposMQ(), Q = NUE_MQ, D = MQV.DENTRO;
  const [, tz] = D.tequila, ty = D.tarima + BAR6_MQ.ALZA, [rx, rz] = D.ramiro, ry = D.asiento, BY = Q.BARRA_Y, [mx, mz] = Q.MACETA, [gx, gz] = Q.AGAVE;
  const vacio = t >= T.vacio, lleno = vacio ? 0 : 1;
  /* LA LÁMPARA: ¡clic! en `lampara` (barMQ hace el parpadeo); después de «Por eso.» se apaga despacio */
  const lamp = t < T.retoma ? [T.lampara] : 1 - sm(seg(t, T.retoma, T.retoma + 1.4));
  /* TEQUILA: seca (la gente); bajo la lámpara, quieto, con las manos al pecho; las orejas abajo; saca el agave; vuelve a secar al final */
  const interroga = t >= T.lampara - .4 && t < T.retoma + 1.4, orejas = t < T.orejas ? 0 : t < S.poreso ? -.5 * sm(seg(t, T.orejas, T.orejas + .45)) : -.5 + .5 * sm(seg(t, S.poreso, S.poreso + .6));
  const tqX = lerp(D.tequila[0], Q.TEQ, sm(seg(t, T.lampara - 2.2, T.lampara - 1.4))) + (D.tequila[0] - Q.TEQ) * sm(seg(t, T.retoma + 1.4, T.retoma + 2.4));
  const narra = (t >= S.noche - .1 && t < S.nocheE + .1) || (t >= S.buenoscasos - .1 && t < S.buenoscasosE + .1);
  const teqF = { ...(narra ? { talk: false } : {}), wide: t >= T.pincha && t < T.pincha + .8 };
  const sacando = t >= T.agave - .8 && t < T.agave + .2, teqO = { y: ty, delantal: true, ...(interroga ? (sacando ? { desliza: sm(seg(t, T.agave - .8, T.agave - .3)) * (1 - sm(seg(t, T.agave, T.agave + .2))) } : { erguido: true }) : { seca: 1 }), ...(orejas ? { orejas } : {}) };
  /* LA MACETA: Ramiro la deja en la barra (baja un poco y toca la barra en `maceta`); AGAVE: sube de debajo de la barra y se posa en `agave`;
     Ramiro lo toca en `pincha` (se inclina); Alba se lo lleva (desde el corte de `sale` lo lleva ella) */
  const hayMaceta = t >= T.maceta - .55, mY = BY + 9 * (1 - sm(seg(t, T.maceta - .55, T.maceta))), hayAgave = t >= T.agave - .7 && t < T.sale, aY = BY - 16 * (1 - sm(seg(t, T.agave - .7, T.agave - .05))) + 4 * Math.sin(PI * seg(t, T.agave - .7, T.agave));
  const inclina = 8 * (sm(seg(t, T.pincha - .45, T.pincha - .05)) - sm(seg(t, T.pincha + .1, T.pincha + .6)));
  /* ALBA: en su taburete; desde `sale`, andando hacia la puerta (delante, a la derecha) con el agave en brazos */
  const albaR = bar6RutaMQ(t, Q.ALBA.map(([d, x, z]) => [T.sale + d, x, z, 0])), albaVa = t >= T.sale && !vacio;
  /* EL SIETE por la ventana: enciende las luces en `bus` y se va en `busSale` */
  const bus = sm(seg(t, T.bus - .2, T.bus + .4)) * (1 - sm(seg(t, T.busSale + .4, T.busSale + 2.2)));
  /* Ramiro: con el vaso al final */
  const conVaso = t >= S.gracias - .1, bebe = conVaso ? pulsoTP(t, S.vuelvaE + .1, S.vuelvaE + 1.4, .35, .4) : 0;
  /* LOS PLANOS */
  const cam = n => bar6CamBarMQ(n), C = { lleno: cam('lleno'), general: cam('general'), ramiro: cam('ramiro'), tequila: cEnc(Q.TEQ + 32, tz, 9, -122, 40, 420, -125), barra: cam('barra'), lampara: cam('lampara'), ventana: cam('ventana'),
    carmen: cEnc(-270, 520, 3.4, -90, 60, 100, -115), rosa: cEnc(250, 580, 3.2, -100, 60, 150, -120), agave: cEnc(-14, 690, 5.6, -100, 60, 430, -118), alba: cEnc(220, 476, 4, -80, 60, 100, -110) };
  const K = [[S.A, 'lleno', 1.06], [S.miesqueje - .1, 'carmen', 1.03], [S.esopregunto - .1, 'ramiro', 1.03], [S.esopreguntoE + .25, 'lampara', 1.06], [S.orejas - .1, 'tequila', 1.06], [S.compulsada - .1, 'lampara', 1.04],
    [S.tierno - .1, 'tequila', 1.04], [S.perdon - .1, 'rosa', 1.03], [S.perdonT - .1, 'tequila', 1.03], [S.perdonTE + .1, 'lampara', 1.03], [S.agave + .3, 'agave', 1.05], [S.mellevo - .1, 'alba', 1.03],
    [T.sale, 'lleno', 1.05], [S.gracias - .1, 'barra', 1.03], [S.noche - .1, 'ventana', 1.05], [T.vacio, 'general', 1.06], [S.vuelva - .1, 'barra', 1.07]];
  const P = bar6CorteMQ(t, K); camSet(bar6CamMQ(t, P, C)); fill('#000');
  let ram = null;
  bar6BarMQ(t, { lampara: lamp, lleno, bus,
    items: put_ => {
      ram = bar6RamMQ(put_, t, rx + inclina, rz, { taburete: true, y: ry + inclina, f: { wide: t >= T.pincha && t < S.pinchaRE + .2 }, ...(conVaso ? { vaso: { lenteja: true }, bebe } : {}) });
      bar6TeqMQ(put_, t, teqF, tqX, tz, teqO);
      if (hayMaceta && typeof macetaMQ === 'function') put_(mz, () => macetaMQ(mx, mY, mz, { lado: 1, t }));
      if (!vacio) for (const [id, x, z, y, flip] of Q.GENTE) { if (id === 'b48' && t >= T.sale) continue; const f = id === 'prospero' ? { sash: true, sad: true } : id === 'b48' ? { lazo: true, sinCorbata: true } : {};
        if (typeof vecTP === 'function') vecTP(put_, t, id, f, x, z, { y, flip }); if (id === 'prospero') nueGotasMQ(put_, t, x, y, z); }
      if (albaVa && typeof vecTP === 'function') vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(albaR.mueve && typeof andarTP === 'function' ? andarTP(t, .24) : {}) }, albaR.x, albaR.z, { flip: false });
    },
    color: () => { const caja = [bar6CajaRamMQ(rx + inclina, ry, rz, false)];
      if (hayAgave && typeof agaveMQ === 'function') bar6SinMQ(t < T.agave - .05 ? caja.concat([[-260, 260, 0, BY, 680]]) : caja, gz, () => agaveMQ(gx, aY, gz, { toca: T.pincha, t }));
      if (albaVa && typeof agaveMQ === 'function') agaveMQ(albaR.x + 12, 22, albaR.z - 2, { t, k: .9 });
      if (typeof tequilaMQ === 'function' && !interroga) bar6SinMQ(caja, tz, () => { tequilaMQ((z, f) => f(), t, teqF, tqX, tz, { ...teqO, capa: 'color', enColor: ['vaso'], noMark: true }); });
      if (ram && ram.vaso && conVaso) bar6VasoMQ(ram.vaso[0], ram.vaso[1], ram.vaso[2], { lenteja: true, t, rot: .5 * bebe }); } });
  /* la confesión: la lámpara le da en la cara a Tequila (una luz suave sobre la cabeza, para que se le lean los ojos y las orejas) */
  if (interroga && P.n === 'tequila') { const k = sm(seg(t, T.lampara, T.lampara + .3)) * (1 - sm(seg(t, T.retoma, T.retoma + 1.4))), p = toPx(PJ(tqX - 4, -(ty + 30), tz - 2)), r = 46 * PS(tz) * U;
    if (k > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
      gr.addColorStop(0, `rgba(255,255,255,${.42 * k})`); gr.addColorStop(.6, `rgba(255,255,255,${.14 * k})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); T0(); } }
  postFx(t, typeof BAR_MQ !== 'undefined' ? BAR_MQ.tono : { tone: [232, 232, 232], vig: .8 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, S.END - 1.2, S.END - .05)); }
/* el alcalde, todavía mojado de las cuatro: gotas que caen del ala de la chistera y de la banda al suelo, y un charquito bajo la silla */
function nueGotasMQ(put_, t, x, y, z) { put_(z - .6, () => { if (z - CAM.z < 20) return; const s = PS(z) * U, g = Math.max(1, Math.round(s * 1.2));
  { const c = PJ(x, -.3, z + 4), r = 26 * PS(z); ctx.fillStyle = 'rgba(200,210,226,.35)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .18, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { const per = .8 + hsh(i, 71) * .5, u = (((t + hsh(i, 72) * 3) / per) % 1 + 1) % 1, h0 = y + [118, 112, 64, 58, 40, 120][i], dx = [-16, 14, -10, 9, 4, -4][i], hh = h0 * (1 - u * u);
    const p = toPx(PJ(x + dx, -hh, z - 1)); ctx.fillStyle = `rgba(210,226,246,${.85 * (1 - u * .5)})`; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), g, g * 2); }
  ctx.restore(); T0(); }); }
