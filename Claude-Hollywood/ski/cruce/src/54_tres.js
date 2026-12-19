/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · DC3 · 54_tres.js (prefijo tre)
   · sceneTresSK(t)   SKTRE 208,2–323,4   «Tres maneras»: tres palizas, tres platillos. El bar, la plaza, el banco.
   · treTiemposSK()   los instantes finos para la música ({ SKTRE: {…} }, las claves que lee mcTiemposCR de 65_musica.js)
   LA REGLA DE LA ESCENA: Ramiro gana las tres con lo mínimo y sin despeinarse; el ridículo lo hace SKI. Ramiro no se gira, no corre, no
   grita: un vaso, un ala, una patada, y la tercera la gana hablando.
   UNA · EL BAR (cine negro, como en «Panorama para mordisquear»: el reloj parado a las diez, Tequila tras la barra, el vaso que resbala). Fuera,
     el neón; dentro, corte seco. La puerta se abre de una patada (la luz de la plaza entra en el gris). Ramiro, en su taburete, de espaldas.
     Tequila narra con la boca cerrada. SKI carga; Ramiro, sin mirar, desliza su vaso hacia atrás; SKI lo coge por reflejo y se queda mirándolo.
     Ramiro sube de un salto a la barra, se desliza por ella como su vaso, un ala: ¡TOC!, y vuelve a su taburete. SKI, en el suelo, con el vaso
     en alto y sin derramar una gota.
   DOS · LA PLAZA (la fuente). Ramiro cruza; SKI, «escondido» detrás del pretil (que le llega por la rodilla), con la cabra y el cofre. Sale,
     descarga a Ganga con las dos manos y la hoja RODEA al pato (R.curva). Planos a la altura del pato (SKI cortado por la cintura) y a la de SKI
     (el pato abajo del todo). En «Por la espada» Ramiro se quita el sombrero y se lo lleva al pecho: el pésame es para la espada. Se lo cala,
     patada voladora (la imagen se para un instante en el golpe), SKI vuela a la fuente: ¡CHOF!
   TRES · EL BANCO (la parada del siete). SKI, chorreando, se sienta al lado del pato. Los patitos (vienen detrás de Brusca desde el estanque)
     se van con Ramiro en «Y patitos». El vale: bancoVale, Pliego le da la vuelta con la lengua y el reverso en inserto. «Tú.» Llega el siete;
     SKI sube; Ramiro se cala el sombrero y va detrás; los patitos se quedan en el banco.
   LOS PLATILLOS: los dos primeros cierran con un iris de espía sobre SKI y el marcador (RAMIRO 1 · SKI 0); el tercero entra de golpe, sin iris,
     y añade «(por convencimiento)». La escena siguiente (el tejado) empieza en negro.
   Todo es función de t (los golpes paran la imagen un instante: treParadaSK). Ningún estado guardado.
   ===================================================================== */
const treTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const treSmSK = (t, a, b) => sm(treTSK(t, a, b));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] */
function trePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: treTSK(t, a, b) }; }
/* su cámara: C[n] = argumentos de cEnc (o función (t, P) → argumentos); un empuje lento hasta el corte; o.tiembla en px */
function treCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = cEnc(...c0), k = lerp(1, P.k, sm(P.u)), q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k };
  const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
/* un recorrido K = [[t, x, z, y?], …] → { x, z, y, mueve, dir } */
function treRutaSK(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = (t - a[0]) / Math.max(.01, b[0] - a[0]), v = b[4] === 'lin' ? u : sm(u), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], v), z: lerp(a[2], b[2], v), y: lerp(a[3] ?? 0, b[3] ?? 0, v), mueve: d > 1, dir: Math.sign(b[1] - a[1]) || 0, u }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0 }; }
/* LOS GOLPES PARAN LA IMAGEN: durante d segundos después de cada golpe se pinta el cuadro del golpe (sin desajustar nada después) */
function treParadaSK(t, golpes, d = .13) { for (const g of golpes) if (t >= g && t < g + d) return g; return t; }
/* la línea de diálogo de who que se está viendo en t (para la cara de SKI) */
function treLineaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .2) return d; return null; }
function treHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? d.txt.length / 14)) return true; return false; }
const treHashSK = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
/* SKI con su cara de la línea (si habla) y el resto de lo suyo (skiCR ya mete skiEstadoSK) */
function treSkiSK(put_, t, x, z, o) { const q = { ...o }, d = treLineaSK('ski', t); if (q.expr === undefined && d && d.face && d.face.expr) q.expr = d.face.expr; if (!q.expr) delete q.expr; return skiCR(put_, t, x, z, q); }
/* un rótulo de golpe en el mundo, encima de todo (TOC, CHOF): letras pixel con borde, como los de la serie */
function treOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 14)), z));
  const px = Math.max(2, Math.round(H / 52 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 14)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03); ctx.translate(Math.round(clamp(p[0], w * .6, W - w * .6)), Math.round(Math.max(p[1], 10 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1], [2, 2]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#0c1222'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff');
  ctx.restore(); T0(); }

/* =====================================================================
   LOS TIEMPOS (de las marcas de SKTRE; los instantes de lo que se ve)
   ===================================================================== */
function treTSKT() { const S = SKTRE, r = v => Math.round(v * 100) / 100;
  const T = { A: S.A, p1: S.platillo1, p2: S.platillo2, p3: S.platillo3,
    /* UNA */ kick: r(S.puerta + .2), carga0: r(S.carga), corre: r(S.carga + .55), vaso: r(S.vaso), coge: r(S.coge), sube: r(S.coge + .45), barra: r(S.coge + .75), toc: S.toc, cae: r(S.toc + .13), suelo: S.suelo,
      baja: r(S.toc + .5), sienta: r(S.toc + .95), entra: r(S.pocas - .6), anda1: r(S.pocas + .05),
    /* DOS */ B: r(S.platillo1 + 1), sale: r(S.tajo - .7), tajo: S.tajo, tajoF: r(S.tajo + 1.1), quita: r(S.porlaespada + .05), pone: r(S.porlaespadaE - .25), patada: S.patada, golpe: r(S.patada + .3),
      vuela: r(S.patada + .43), chof: S.chof, rama: r(S.dos + .7),
    /* TRES */ C: r(S.platillo2 + 1), sentado: r(S.banco + 1.35), vale: r(S.senala - .25), lengua: S.vuelta, gira: r(S.vuelta + .9), levanta: S.levanta, de_pie: r(S.levanta + .45),
      bus0: r(S.levanta + 1.6), bus1: r(S.llueve - .2), abre: r(S.llueve + .1), va: r(S.ya + .2), cala: S.cala, salta: r(S.cala + .75), sube1: r(S.cuenta - .6), cierra: r(S.platillo3 - .55), arranca: r(S.platillo3 - .1),
      patitos0: r(S.yaesta - .2), patitos1: r(S.yaestaE + .3) };
  return T; }

/* LO QUE ESPERA LA MÚSICA (65_musica.js, mcTiemposCR: nu = número, par = [desde, hasta], li = lista, compases = { t0, t1, compas }) */
function treTiemposSK() { const S = SKTRE, T = treTSKT();
  return { SKTRE: {
    musica: S.musica,
    bar: { t0: S.bar, t1: T.vaso, compas: 2.44 },              /* el blues del bar, hasta que Ramiro suelta el vaso */
    puerta: T.kick,                                             /* la patada a la puerta: el golpe y la luz */
    carga: [T.carga0, T.coge],                                  /* SKI levanta a Ganga y corre */
    vaso: [T.vaso, T.coge],                                     /* el vaso resbala por la barra … y se para en su mano */
    toc: T.toc, suelo: T.suelo,
    vuelta1: { t0: T.suelo + .8, t1: T.p1, compas: 2.6 },
    platillos: [T.p1, T.p2, T.p3],
    plaza: { t0: S.acecha, t1: S.patada, compas: 2.2 },
    tajo: [T.tajo, T.tajoF],                                    /* la hoja que rodea al pato sin tocarlo */
    patada: T.golpe,                                            /* la patada voladora: el impacto (la imagen se para ahí) */
    vuela: [T.vuela, T.chof], chof: T.chof,
    banco: { t0: S.banco, t1: S.cae, compas: 2.5 },
    sienta: T.sentado,                                          /* el banco mojado: SKI se sienta */
    vuelta: T.gira,                                             /* Pliego le da la vuelta al vale (el papel) */
    cae: S.cae, levanta: S.levanta,
    banco2: { t0: S.levanta + .3, t1: S.tres, compas: 2.6 },
    llueve: S.llueve, cala: S.cala, tres: S.tres,
    bus: [T.bus0, T.bus1], abre: T.abre, cierra: T.cierra, arranca: T.arranca } }; }   /* el siete (por si se quiere oír: no lo lee nadie todavía) */

/* =====================================================================
   LOS PLATILLOS: el iris de espía que se cierra sobre SKI y el marcador
   ===================================================================== */
/* el iris: negro fuera de un círculo de radio r (px) centrado en c; un aro blanco fino en el borde, como el cañón de las de espías */
function treIrisSK(c, r) { if (r > Math.hypot(W, H)) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H);
  if (r > .5) ctx.arc(c[0], c[1], r, 0, TAU, true); ctx.fill('evenodd');
  if (r > 2) { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, H / 360); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + r * .004; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r); ctx.lineTo(c[0] + Math.cos(a + .5) * r * 1.6, c[1] + Math.sin(a + .5) * r * 1.6); ctx.stroke(); } }
  ctx.restore(); T0(); }
/* el marcador: el número grande con el golpe del platillo (se agranda y vuelve), y debajo RAMIRO n · SKI 0 */
function treMarcadorSK(t, t0, n) { const a = t - t0; if (a < 0 || a > 1.05) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const k = 1 + .32 * Math.exp(-a * 11) * Math.cos(a * 30), cx = W / 2 + (a < .12 ? Math.sin(a * 140) * H * .006 : 0), cy = H * .45;
  /* el destello del golpe */ if (a < .2) { ctx.fillStyle = `rgba(255,250,235,${.5 * (1 - a / .2)})`; ctx.fillRect(0, 0, W, H); }
  ctx.translate(cx, cy); ctx.scale(k, k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = H / 300; ctx.beginPath(); ctx.arc(0, 0, H * .2, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#f4efe2'; ctx.font = `${Math.round(H * .3)}px "Bebas Neue", sans-serif`; ctx.fillText(String(n), 0, H * .015);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = clamp((a - .08) / .12);
  ctx.fillStyle = '#d8d2c4'; ctx.font = `700 ${Math.round(H * .042)}px "Space Mono", monospace`; ctx.fillText(`RAMIRO ${n}  ·  SKI 0`, W / 2, H * .77);
  if (n === 3) { ctx.globalAlpha = clamp((a - .3) / .15); ctx.fillStyle = '#9a9488'; ctx.font = `${Math.round(H * .03)}px "Space Mono", monospace`; ctx.fillText('(por convencimiento)', W / 2, H * .83); }
  ctx.restore(); T0(); }

/* =====================================================================
   UNA · EL BAR
   ===================================================================== */
/* RAMIRO en su taburete (el del medio, de espaldas a la puerta: mira a la izquierda). EL VASO resbala de VASO_DE a VASO_A por la barra (a 100,
   z 690). SKI: la puerta (la de la calle está en la pared derecha, x 560, z 300…420), espera, se acerca, carga hasta COGE y cae en SUELO.
   RAMIRO SOBRE LA BARRA: sube (de su taburete a la barra), se desliza hasta GOLPE y vuelve. BRUSCA entra detrás de SKI y se queda junto a la puerta. */
const TRE_BAR_SK = { RAM: [-20, 62, 640], TEQ: [40, 84, 790], BARRA_Y: 100, VASO_Z: 692, VASO_DE: 14, VASO_A: 180, PUERTA: [500, 392], ESPERA: [372, 520], CARGA0: [380, 505],
  COGE: [200, 612], SUELO: [262, 592], SUBE: [12, 100, 700], GOLPE: [160, 100, 700], BRUSCA: [[0, 560, 330], [1.4, 490, 400]], BRUSCA2: [500, 575] };
function treBarSK(t) { const S = SKTRE, T = treTSKT(), Q = TRE_BAR_SK, tf = treParadaSK(t, [T.toc]);
  if (t < S.bar) { treFachadaSK(t, tf); return; }
  /* --- SKI --- */
  let sk;
  if (tf < S.retirarteE + .2) sk = { x: Q.PUERTA[0], z: Q.PUERTA[1], anim: tf < T.kick + .5 ? 'patadaPuerta' : 'reposo', t0: T.kick - .16, dir: -1 };
  else if (tf < T.carga0) { const R = treRutaSK(tf, [[T.anda1, ...Q.PUERTA], [T.anda1 + 2.6, ...Q.CARGA0]]); sk = { x: R.x, z: R.z, anim: R.mueve && R.u < 1 ? 'andar' : 'reposo', dir: -1 }; }
  else if (tf < T.coge) { const R = treRutaSK(tf, [[T.corre, ...Q.CARGA0], [T.coge, ...Q.COGE, 0, 'lin']]); sk = { x: R.x, z: R.z, anim: tf < T.corre ? 'guardia' : 'correr', dir: -1, t0: T.corre }; }
  else if (tf < T.toc) sk = { x: Q.COGE[0], z: Q.COGE[1], anim: tf < T.coge + .5 ? 'cogeVaso' : 'miraVaso', t0: T.coge - .14, dir: -1 };
  else if (tf < T.suelo) { const u = treSmSK(tf, T.cae, T.suelo); sk = { x: lerp(Q.COGE[0], Q.SUELO[0], u), z: lerp(Q.COGE[1], Q.SUELO[1], u), anim: 'recibe', t0: T.cae, dir: -1, vaso: false }; }
  else sk = { x: Q.SUELO[0], z: Q.SUELO[1], anim: 'sueloVaso', t0: T.suelo, dir: -1 };
  const enPuerta = tf < S.retirarteE + .2;
  /* --- Brusca: entra detrás, se queda mascando junto a la puerta y mira --- */
  const bR = treRutaSK(tf, Q.BRUSCA.map(([d, x, z]) => [S.retirarteE + d, x, z])), bAnda = tf >= S.retirarteE && tf < S.retirarteE + 1.4, b2 = tf >= T.anda1 + .6 ? treRutaSK(tf, [[T.anda1 + .6, bR.x, bR.z], [T.anda1 + 3, ...Q.BRUSCA2]]) : null;
  const brusca = tf < S.retirarteE ? null : b2 ? { x: b2.x, z: b2.z, anim: b2.mueve && b2.u < 1 ? 'andar' : (tf >= T.toc ? 'masticaMira' : 'masticar'), dir: -1 } : { x: bR.x, z: bR.z, anim: bAnda ? 'andar' : 'masticar', dir: -1 };
  /* --- Ramiro: con su vaso; lo suelta sin mirar; sube a la barra, se desliza, el ala, vuelve a su taburete --- */
  let ram;
  if (tf < T.vaso) ram = { pose: 'vaso', x: Q.RAM[0], z: Q.RAM[2], o: { flip: true, bebe: tf > S.nogira && tf < S.nogira + 1.1 ? Math.sin(treTSK(tf, S.nogira, S.nogira + 1.1) * PI) * .8 : 0 } };
  else if (tf < T.sube) ram = { pose: 'taburete', x: Q.RAM[0], z: Q.RAM[2], o: { flip: true } };
  else if (tf < T.barra) { const u = treSmSK(tf, T.sube, T.barra); ram = { pose: 'salto', x: lerp(Q.RAM[0], Q.SUBE[0], u), z: lerp(Q.RAM[2], Q.SUBE[2], u), o: { y: lerp(62, 100, u) + Math.sin(u * PI) * 26, flip: false } }; }
  else if (tf < T.toc - .14) { const u = treSmSK(tf, T.barra, T.toc - .14); ram = { pose: 'guardia', x: lerp(Q.SUBE[0], Q.GOLPE[0], u), z: Q.SUBE[2], o: { y: 100, flip: false } }; }
  else if (tf < T.baja) ram = { pose: tf < T.toc + .25 ? 'ala' : 'pie', x: Q.GOLPE[0], z: Q.GOLPE[2], o: { y: 100, flip: false } };
  else if (tf < T.sienta) { const u = treSmSK(tf, T.baja, T.sienta); ram = { pose: 'salto', x: lerp(Q.GOLPE[0], Q.RAM[0], u), z: lerp(Q.GOLPE[2], Q.RAM[2], u), o: { y: lerp(100, 62, u) + Math.sin(u * PI) * 30, flip: true } }; }
  else ram = { pose: 'taburete', x: Q.RAM[0], z: Q.RAM[2], o: { flip: true } };
  /* --- Tequila: seca un vaso; narra con la boca cerrada; «Invita la casa», de pie en la tarima y hablando --- */
  const narra = (tf >= S.lasdiez - .1 && tf < S.lasdiezE + .1) || (tf >= S.pocas - .1 && tf < S.pocasE + .1), invita = tf >= S.invita - .3 && tf < S.invitaE + .3;
  const teqO = { y: Q.TEQ[1], f: narra ? { talk: false } : {}, ...(invita ? { erguido: true } : { seca: 1 }) };
  /* --- el vaso por la barra: desde que lo suelta hasta que SKI lo coge --- */
  const hayVaso = tf >= T.vaso && tf < T.coge + .02, vasoD = { t0: T.vaso, de: [Q.VASO_DE, Q.BARRA_Y, Q.VASO_Z], a: [Q.VASO_A, Q.BARRA_Y, Q.VASO_Z], dur: Math.max(.5, T.coge - T.vaso) };
  /* --- la puerta: se abre de golpe (rebota) y se queda abierta; la luz de la plaza entra --- */
  const ab = tf < T.kick ? 0 : Math.min(1.12, 1.12 * sm((tf - T.kick) / .12)) - .12 * sm((tf - T.kick - .12) / .4);
  /* --- LOS PLANOS --- */
  const C = { reloj: CAM_CR.barReloj, general: CAM_CR.barGeneral, puerta: CAM_CR.barPuerta, ramiro: CAM_CR.barRamiro, tequila: CAM_CR.barTequila,
    entra: [300, 520, 2.4, -110, 40, -200, -130], larga: [110, 690, 3.3, -105, 60, 120, -125], coge: [185, 615, 7, -112, 0, 380, -125],
    suelo: [175, 600, 4.2, -62, 60, 150, -60], unaSK: [250, 592, 6.5, -62, 20, 330, -55], ramVaso: [-30, 640, 5.4, -92, 40, 350, -108], toc: [175, 650, 5.6, -122, 0, 330, -125] };
  const K = [[S.bar, 'reloj', 1.04], [S.bar + 1.1, 'general', 1.05], [S.puerta - .02, 'puerta', 1.02], [S.nogira, 'ramiro', 1.05], [S.lasdiez, 'tequila', 1.05], [S.pocas - .6, 'entra', 1.04],
    [S.pocasE - 2.6, 'ramVaso', 1.04], [S.carga, 'larga', 1.0], [S.coge - .05, 'coge', 1.04], [T.sube - .1, 'larga', 1.0], [T.toc - .32, 'toc', 1.03], [T.suelo + .1, 'suelo', 1.03], [S.invita - .05, 'tequila', 1.04], [S.una - .05, 'unaSK', 1.05]];
  const P = trePlanoSK(t, K), golpe = t >= T.toc && t < T.toc + .3;
  camSet(treCamSK(t, P, C, { tiembla: golpe ? 5 * (1 - (t - T.toc) / .3) : 0 })); fill('#000');
  let RR = null, SK = null;
  const pinta = (put_, color) => {
    if (!color) { treLuzPuertaSK(put_, tf, ab); RR = ramiroCR(put_, tf, ram.pose, ram.x, ram.z, ram.o); tequilaCR(put_, tf, Q.TEQ[0], Q.TEQ[2], teqO); }
    if (brusca) monstruoSK(put_, tf, 'brusca', brusca.x, brusca.z, { k: SKI_K_CR, anim: brusca.anim, dir: brusca.dir, t0: S.retirarteE, ...(color ? { pos: false } : {}) });
    const R = treSkiSK(put_, tf, sk.x, sk.z, { ...sk, ...(color ? { pos: false } : {}) }); if (!color) SK = R; };
  const R = barCR((put_, tt) => pinta(put_, false), tf, { lampara: 0, color: (put_, tt) => {
    /* en color: el vaso que resbala (por detrás de SKI, que se repinta después), el de Ramiro en la mano, SKI y Brusca */
    if (hayVaso) vasoCR(0, Q.BARRA_Y, Q.VASO_Z, { desliza: vasoD, gas: true, t: tf });
    if (RR && RR.vaso && ram.pose === 'vaso') vasoCR(RR.vaso[0], RR.vaso[1], RR.vaso[2], { gas: true, t: tf, rot: .5 * (ram.o.bebe || 0) });
    pinta(put_, true); } });
  postFx(t, R.tono);
  impactoCR(tf, T.toc, Q.GOLPE[0] + 24, 132, Q.GOLPE[2] - 40, 1, { txt: '¡TOC!' });
  if (SK && SK.cara) POS.ski = POS.grimr = toPx(PJ(SK.cara[0], -SK.cara[1], sk.z))[1];
  if (P.n === 'tequila') POS.tequila = H * .3;
  if (P.n === 'unaSK' || P.n === 'suelo') POS.ski = POS.grimr = H * .8;
  if (POS.tequila === undefined) POS.tequila = H * .8;
  /* el iris del primer platillo */
  if (t >= T.p1 - .55) { const c = SK && SK.cara ? toPx(PJ(SK.cara[0], -SK.cara[1] + 10, sk.z)) : [W * .6, H * .7]; treIrisSK(c, Math.hypot(W, H) * (1 - sm(treTSK(t, T.p1 - .55, T.p1)))); }
  fadeTo('#000', 1 - treSmSK(t, S.bar, S.bar + .25)); }
/* la puerta de la calle (pared derecha, x 560, z 300…420): el hueco con la luz de la plaza, la hoja que gira hacia dentro (bisagra en z 420) y la
   cuña de luz en el suelo. Dentro de `pon` (sale en gris, como el bar). ab 0…1(+) */
function treLuzPuertaSK(put_, t, ab) { if (ab <= .002) return; const X = 560, Z0 = 300, Z1 = 420, HT = 230, P = (x, y, z) => toPx(PJ(x, -y, z));
  put_(Z1 + 12, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    /* el hueco: la plaza de día, quemada de luz */ const a = P(X, 0, Z0), b = P(X, HT, Z0), c = P(X, HT, Z1), d = P(X, 0, Z1);
    ctx.fillStyle = `rgba(232,230,222,${Math.min(1, ab)})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.fill();
    /* la cuña de luz en el suelo */ const e = P(X - 340, 0, Z0 - 40), f = P(X - 340, 0, Z1 + 120); ctx.fillStyle = `rgba(255,255,250,${.12 * Math.min(1, ab)})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(f[0], f[1]); ctx.lineTo(e[0], e[1]); ctx.fill();
    ctx.restore(); T0(); });
  put_(Z1 + 6, () => { const an = Math.min(1.12, ab) * 1.75, L = Z1 - Z0, xe = X - Math.sin(an) * L, ze = Z1 - Math.cos(an) * L; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const a = P(X, 0, Z1), b = P(X, HT, Z1), c = P(xe, HT, ze), d = P(xe, 0, ze); ctx.fillStyle = 'rgb(46,40,36)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.fill();
    ctx.strokeStyle = 'rgb(20,16,14)'; ctx.lineWidth = 2; ctx.stroke();
    /* la ventanilla con lamas de la hoja */ const m = (u, v) => P(lerp(X, xe, u), v, lerp(Z1, ze, u)), p1 = m(.12, 120), p2 = m(.88, 120), p3 = m(.88, 214), p4 = m(.12, 214);
    ctx.fillStyle = 'rgb(150,150,156)'; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.fill();
    ctx.restore(); T0(); }); }
/* FUERA: la fachada del Bar Tequila con su neón (la plaza a las diez de la mañana); SKI llega con la cabra y se planta delante de la puerta */
function treFachadaSK(t, tf) { const S = SKTRE; camSet(treCamSK(t, { n: 'f', u: treTSK(t, S.A, S.bar), k: 1.05 }, { f: [2360, 2254, 2.2, -175, 0, 1714, -150] }));
  fill('#000'); let SK = null;
  const R = plazaCR((put_, tt, A) => { const x = lerp(2120, 2300, treSmSK(tf, S.A, S.bar - .5)), anda = tf < S.bar - .5;
    SK = treSkiSK(put_, tf, x, 2180, { anim: anda ? 'andar' : 'reposo', dir: 1 }); skcBruscaCR(put_, tf, x - 120, 2195, { anim: anda ? 'andar' : 'masticar', dir: 1 }); }, tf, { gente: .3 });
  postFx(t, R.tono); fadeTo('#000', 1 - treSmSK(t, S.A, S.A + .5)); }

/* =====================================================================
   DOS · LA PLAZA
   ===================================================================== */
/* La fuente de la Plaza Mayor (centro 0, 1000; radio 230; pretil a 50). RAMIRO cruza por delante (de RAM0 a RAM) y se para. SKI, ESCONDIDO detrás
   del pretil por la derecha (agachado: se le ve entero), sale corriendo hasta SKI (delante de Ramiro, mirando a la izquierda: el pato le queda en
   S.sitio.pato, 62 cm por delante) y descarga. La patada lo lanza a la fuente (FUENTE: sentado en el pilón, bajo el caño). Brusca y Pliego,
   «escondidos» con él; los patitos detrás de Brusca. */
const TRE_PLAZA_SK = { RAM0: [-380, 692], RAM: [-100, 700], ESCONDE: [236, 1018], SKI: [-38, 706], FUENTE: [26, 950, 12], BRUSCA: [340, 1075], PLIEGO: [168, 1096], RAMV: [-74, 700] };
function trePlazaSK(t) { const S = SKTRE, T = treTSKT(), Q = TRE_PLAZA_SK, tf = treParadaSK(t, [T.golpe], .15);
  /* --- Ramiro --- */
  let ram;
  if (tf < S.tajo) { const R = treRutaSK(tf, [[T.B, ...Q.RAM0], [S.tajo - .35, ...Q.RAM]]); ram = { pose: R.mueve && R.u < 1 ? 'anda' : 'pie', x: R.x, z: R.z, o: { flip: false } }; }
  else if (tf < T.quita) ram = { pose: 'pie', x: Q.RAM[0], z: Q.RAM[1], o: { flip: false, eye: tf < S.torcida ? 'w' : 'o' } };
  else if (tf < T.patada) { const u = tf < T.pone ? treSmSK(tf, T.quita, T.quita + .6) : 1 - treSmSK(tf, T.pone, T.patada - .05); ram = { pose: u > .02 ? 'sombrero' : 'pie', x: Q.RAM[0], z: Q.RAM[1], o: { flip: false, u, eye: 's' } }; }
  else if (tf < T.golpe + .3) { const u = treTSK(tf, T.patada, T.golpe + .3); ram = { pose: 'voladora', x: lerp(Q.RAM[0], Q.RAMV[0], Math.min(1, u * 1.6)), z: Q.RAM[1], o: { y: Math.sin(u * PI) * 92, flip: false } }; }
  else if (tf < S.dos + .9) ram = { pose: 'pie', x: Q.RAM[0] + 8, z: Q.RAM[1], o: { flip: false, eye: 'o' } };
  else { const R = treRutaSK(tf, [[S.dos + .9, Q.RAM[0] + 8, Q.RAM[1]], [S.dos + 3.2, 170, 690, 0, 'lin']]); ram = { pose: 'anda', x: R.x, z: R.z, o: { flip: false } }; }
  /* --- SKI --- */
  let sk;
  if (tf < T.sale) sk = { x: Q.ESCONDE[0], z: Q.ESCONDE[1], anim: 'agachado', dir: -1 };
  else if (tf < S.tajo) { const R = treRutaSK(tf, [[T.sale, ...Q.ESCONDE], [S.tajo - .05, ...Q.SKI, 0, 'lin']]); sk = { x: R.x, z: R.z, anim: 'correr', dir: -1, t0: T.sale }; }
  else if (tf < T.vuela) sk = { x: Q.SKI[0], z: Q.SKI[1], anim: 'tajoDos', u: treTSK(tf, S.tajo, T.tajoF), dir: -1 };
  else if (tf < T.chof) { const u = treTSK(tf, T.vuela, T.chof), P = skcParabolaCR(u, [Q.SKI[0], 0, Q.SKI[1]], [Q.FUENTE[0], Q.FUENTE[2], Q.FUENTE[1]], 150); sk = { x: P[0], z: P[2], y: P[1], anim: 'vuela', t0: T.vuela, dir: -1, sombra: false }; }
  else sk = { x: Q.FUENTE[0], z: Q.FUENTE[1], y: Q.FUENTE[2], anim: 'fuente', chorro: true, dir: -1 };
  /* --- LOS PLANOS --- */
  const C = { acecha: [-10, 860, 2.4, -90, 60, -300, -140], tajo: [-60, 706, 5.0, -95, 0, -60, -120], ramBajo: [-85, 700, 9, -48, 30, 250, -38], skiAlto: [-55, 706, 5.6, -102, 0, 150, -150],
    dos: [-64, 706, 4.2, -90, 20, -40, -120], fuente: [10, 1000, 1.05, -160, 60, -420, -190], fuenteDos: [-40, 880, 3.6, -80, 30, -50, -120] };
  const K = [[T.B, 'acecha', 1.04], [S.tajo - .1, 'tajo', 1.03], [S.torcida, 'ramBajo', 1.04], [S.curva, 'skiAlto', 1.04], [S.cuac2, 'dos', 1.03], [S.hacer, 'skiAlto', 1.04], [S.porlaespada, 'ramBajo', 1.05],
    [T.pone - .25, 'dos', 1.0], [T.vuela, 'fuente', 1.02], [S.dos - .4, 'fuenteDos', 1.04]];
  const P = trePlanoSK(t, K), golpe = t >= T.golpe && t < T.golpe + .35, splash = t >= T.chof && t < T.chof + .4;
  camSet(treCamSK(t, P, C, { tiembla: golpe ? 6 * (1 - (t - T.golpe) / .35) : splash ? 3 * (1 - (t - T.chof) / .4) : 0 })); fill('#bcd');
  let SK = null, RA = null;
  const R = plazaCR((put_, tt, A) => {
    RA = ramiroCR(put_, tf, ram.pose, ram.x, ram.z, ram.o);
    SK = treSkiSK(put_, tf, sk.x, sk.z, sk);
    const esc = tf < S.porlaespadaE;   /* los dos «escondidos» se quedan detrás de la fuente mirando */
    skcBruscaCR(put_, tf, Q.BRUSCA[0], Q.BRUSCA[1], { anim: esc ? 'masticar' : 'masticaMira', dir: -1, patitos: true, patitosOp: { flip: false } });
    monstruoSK(put_, tf, 'pliego', Q.PLIEGO[0], Q.PLIEGO[1], { k: SKI_K_CR, anim: 'reposo', dir: -1 });
    treChofSK(put_, tf, T.chof, Q.FUENTE[0], Q.FUENTE[1]); }, tf, { gente: .35 });
  postFx(t, R.tono);
  impactoCR(tf, T.golpe, Q.RAMV[0] + 30, 98, Q.RAM[1] - 8, 1.15, { txt: '¡PAF!' });
  if (sk.anim === 'vuela') estelaCR(tf, T.vuela, [Q.SKI[0], 60, Q.SKI[1]], [Q.FUENTE[0], 60, Q.FUENTE[1]], { dur: T.chof - T.vuela, h: 150 });
  treOnoSK('CHOF', t, T.chof, Q.FUENTE[0], 150, Q.FUENTE[1], { dur: 1.1, k: .85, col: '#dff4ff' });
  if (SK && SK.cara) POS.ski = POS.grimr = toPx(PJ(SK.cara[0], -SK.cara[1], sk.z))[1];
  /* SKI y Grímr hablan desde arriba (el pato está abajo); solo en el plano general de la fuente el bocadillo sigue a SKI */
  if (P.n !== 'fuente') POS.ski = POS.grimr = H * .8;
  if (P.n === 'skiAlto') POS.ramiro = H * .95;
  /* el iris que se abre (viene del negro del platillo) y el del segundo platillo */
  if (t < T.B + .5) treIrisSK([W * .45, H * .55], Math.hypot(W, H) * sm(treTSK(t, T.B, T.B + .5)));
  if (t >= T.p2 - .55) { const c = SK && SK.cara ? toPx(PJ(SK.cara[0], -SK.cara[1] + 10, sk.z)) : [W * .5, H * .5]; treIrisSK(c, Math.hypot(W, H) * (1 - sm(treTSK(t, T.p2 - .55, T.p2)))); } }
/* el ¡chof! de la fuente: una corona de agua que sube y cae, gotas y un anillo en el pilón (dentro de `pon`, delante de SKI) */
function treChofSK(put_, t, t0, x, z) { const a = t - t0; if (a < 0 || a > 1.6) return;
  put_(z - 8, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cell = Math.max(2, Math.round(PS(z) * U * 3));
    for (let i = 0; i < 46; i++) { const an = treHashSK(i, 1) * TAU, v = 110 + treHashSK(i, 2) * 240, up = 160 + treHashSK(i, 3) * 380, tt = a * (.9 + treHashSK(i, 4) * .3);
      const px = x + Math.cos(an) * v * tt, pz = z + Math.sin(an) * v * tt * .5, py = 40 + up * tt - 490 * tt * tt; if (py < 30 || pz - CAM.z < 15) continue;
      const p = toPx(PJ(px, -py, pz)); ctx.globalAlpha = .9 * clamp(1 - a / 1.4); ctx.fillStyle = i % 3 ? '#e6f6ff' : '#9fd2ec'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), cell, cell * (i % 4 ? 1 : 2)); }
    /* la corona */ if (a < .5) { const e = a / .5, c = toPx(PJ(x, -44, z)), r = (40 + e * 90) * PS(z) * U; ctx.globalAlpha = .7 * (1 - e); ctx.strokeStyle = '#f2fbff'; ctx.lineWidth = Math.max(2, cell); ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .3, 0, 0, TAU); ctx.stroke(); }
    ctx.restore(); T0(); }); }

/* =====================================================================
   TRES · EL BANCO (la parada del siete, en la plaza)
   ===================================================================== */
/* El banco de la parada: asiento a 34. RAMIRO a la izquierda (BANCO[0] − 40), SKI a la derecha (+ 40), mirándose. PLIEGO a la derecha de SKI;
   BRUSCA y los patitos detrás, a la derecha; en «Y patitos» los patitos se van a los pies de Ramiro y se quedan allí cuando todos suben al siete.
   EL SIETE llega por la derecha y para en la parada (x 1500, z 700): la puerta delantera queda en PUERTA; suben por orden y se cierra. */
const TRE_BANCO_SK = { RAM: [1260, 566], SKI: [1340, 566], LLEGA: [1600, 600], PLIEGO: [1442, 584], PLIEGO0: [1700, 610], BRUSCA: [1560, 650], BRUSCA0: [1760, 660], PAT0: [1610, 652], PAT: [1196, 534],
  PUERTA: [1052, 660], BUS: [1500, 700], BUS0: 3300 };
function treBancoSK(t) { const S = SKTRE, T = treTSKT(), Q = TRE_BANCO_SK, tf = t;
  /* --- el siete: llega, abre, cierra y arranca --- */
  const busX = tf < T.bus0 ? null : tf < T.arranca ? lerp(Q.BUS0, Q.BUS[0], sm(Math.min(1, treTSK(tf, T.bus0, T.bus1) * 1.0))) : Q.BUS[0] - 900 * Math.pow(treTSK(tf, T.arranca, T.arranca + 3), 2);
  const puertaBus = treSmSK(tf, T.abre, T.abre + .5) * (1 - treSmSK(tf, T.cierra, T.cierra + .45)), bus = busX == null ? false : { x: busX, z: Q.BUS[1], puerta: puertaBus, dir: -1 };
  /* quién sube cuándo (y se desvanece al cruzar la puerta) */
  const subeT = { ski: T.sube1 - 1.6, pliego: T.sube1 - .9, brusca: T.sube1 - .3, ramiro: T.sube1 + .4 }, fuera = (k) => 1 - treSmSK(tf, subeT[k], subeT[k] + .45);
  /* --- SKI --- */
  const habla = treHablaSK('ski', tf), conVale = tf >= T.vale && tf < T.lengua;
  let sk;
  if (tf < S.banco + 1.0) { const R = treRutaSK(tf, [[S.banco - .4, ...Q.LLEGA], [S.banco + 1.0, ...Q.SKI]]); sk = { x: R.x, z: R.z, anim: 'andar', dir: -1, mojado: 1 }; }
  else if (tf < T.sentado) { const u = treSmSK(tf, S.banco + 1.0, T.sentado); sk = { x: Q.SKI[0], z: Q.SKI[1], y: 34 * u, anim: u < .5 ? 'reposo' : 'banco', i: 0, dir: -1 }; }
  else if (tf < T.levanta) sk = { x: Q.SKI[0], z: Q.SKI[1], y: 34, anim: conVale ? 'bancoVale' : 'banco', ...(habla || conVale ? {} : { i: 0 }), dir: -1 };
  else if (tf < T.va) { const u = treSmSK(tf, T.levanta, T.de_pie); sk = { x: Q.SKI[0] + 6 * u, z: Q.SKI[1], y: 34 * (1 - u), anim: u < .6 ? 'banco' : 'reposo', i: 0, dir: -1 }; }
  else if (tf < S.nopegado - .3) { const R = treRutaSK(tf, [[T.va, Q.SKI[0] + 6, Q.SKI[1]], [T.va + 2.4, ...Q.PUERTA]]); sk = { x: R.x, z: R.z, anim: R.mueve && R.u < 1 ? 'andar' : 'reposo', dir: -1 }; }
  else { const R = treRutaSK(tf, [[subeT.ski, ...Q.PUERTA], [subeT.ski + .45, Q.PUERTA[0] - 20, Q.PUERTA[1] + 34]]); sk = { x: R.x, z: R.z, anim: tf < subeT.ski ? 'reposo' : 'andar', dir: tf < subeT.ski ? 1 : -1, a: fuera('ski') }; }
  /* --- Ramiro --- */
  let ram;
  if (tf < T.cala) ram = { pose: 'banco', x: Q.RAM[0], z: Q.RAM[1], o: { flip: false, eye: tf >= S.tu - .1 && tf < S.tuE ? 'f' : 'o', rot: tf >= S.senala && tf < S.senala + 1.1 ? -.18 * Math.sin(treTSK(tf, S.senala, S.senala + 1.1) * PI) : 0 } };
  else if (tf < T.salta) { const u = treTSK(tf, T.cala, T.salta); ram = { pose: 'banco', x: Q.RAM[0], z: Q.RAM[1], o: { flip: false, eye: u > .3 && u < .8 ? 's' : 'f' } }; }
  else if (tf < T.salta + .35) { const u = treSmSK(tf, T.salta, T.salta + .35); ram = { pose: 'salto', x: Q.RAM[0] - 10 * u, z: lerp(Q.RAM[1], Q.RAM[1] - 20, u), o: { y: 34 * (1 - u) + Math.sin(u * PI) * 14, flip: true } }; }
  else { const R = treRutaSK(tf, [[T.salta + .35, Q.RAM[0] - 10, Q.RAM[1] - 20], [S.cuenta - .4, Q.PUERTA[0] + 60, Q.PUERTA[1] - 4], [subeT.ramiro, Q.PUERTA[0] + 60, Q.PUERTA[1] - 4], [subeT.ramiro + .45, Q.PUERTA[0] + 10, Q.PUERTA[1] + 30]]);
    ram = { pose: R.mueve && R.u < 1 ? 'anda' : 'pie', x: R.x, z: R.z, o: { flip: true, a: fuera('ramiro') } }; }
  /* el sombrero calado: la mano al ala un instante (sombrero, u .25) */
  if (tf >= T.cala && tf < T.cala + .6) ram = { ...ram, pose: 'sombrero', o: { ...ram.o, u: .3 * Math.sin(treTSK(tf, T.cala, T.cala + .6) * PI) } };
  /* --- Pliego: llega a saltitos; lee el vale; sube --- */
  let pl;
  if (tf < S.banco + 1.8) { const R = treRutaSK(tf, [[S.banco, ...Q.PLIEGO0], [S.banco + 1.8, ...Q.PLIEGO]]); pl = { x: R.x, z: R.z, anim: 'saltitos', dir: -1 }; }
  else if (tf < T.va + .4) pl = { x: Q.PLIEGO[0], z: Q.PLIEGO[1], anim: tf >= T.lengua && tf < S.originalE + .3 ? 'leeVale' : 'reposo', t0: T.lengua, dir: -1, habla: treHablaSK('pliego', tf) };
  else { const R = treRutaSK(tf, [[T.va + .4, ...Q.PLIEGO], [T.va + 3.2, Q.PUERTA[0] + 120, Q.PUERTA[1] + 6], [subeT.pliego, Q.PUERTA[0] + 120, Q.PUERTA[1] + 6], [subeT.pliego + .45, Q.PUERTA[0] + 40, Q.PUERTA[1] + 36]]);
    pl = { x: R.x, z: R.z, anim: R.mueve && R.u < 1 ? 'saltitos' : 'reposo', dir: -1, a: fuera('pliego') }; }
  /* --- Brusca y los patitos --- */
  let br;
  if (tf < S.banco + 2.4) { const R = treRutaSK(tf, [[S.banco + .3, ...Q.BRUSCA0], [S.banco + 2.4, ...Q.BRUSCA]]); br = { x: R.x, z: R.z, anim: 'andar', dir: -1 }; }
  else if (tf < T.va + .8) br = { x: Q.BRUSCA[0], z: Q.BRUSCA[1], anim: tf >= S.tengo && tf < S.tengoE + 2 ? 'masticaMira' : 'masticar', dir: -1 };
  else { const R = treRutaSK(tf, [[T.va + .8, ...Q.BRUSCA], [T.va + 3.8, Q.PUERTA[0] + 220, Q.PUERTA[1] + 14], [subeT.brusca, Q.PUERTA[0] + 220, Q.PUERTA[1] + 14], [subeT.brusca + .45, Q.PUERTA[0] + 120, Q.PUERTA[1] + 40]]);
    br = { x: R.x, z: R.z, anim: R.mueve && R.u < 1 ? 'andar' : 'reposo', dir: -1, a: fuera('brusca') }; }
  const pat = treRutaSK(tf, [[S.banco + .3, Q.PAT0[0] + 200, Q.PAT0[1] + 8], [S.banco + 2.6, ...Q.PAT0], [T.patitos0, ...Q.PAT0], [T.patitos1, ...Q.PAT, 0, 'lin']]), patAnda = pat.mueve && pat.u < 1;
  /* --- LOS PLANOS --- */
  const C = { llega: [1380, 590, 3.0, -80, 40, 0, -120], dos: [1300, 566, 4.0, -60, 40, 150, -110], skiA: [1340, 566, 6.5, -85, 0, 260, -126], /* SKI ya de pie («Si no lo canjeo…»): el skiA cortaba la cabeza y el bocadillo tapaba la cara (integración) */ skiP: [1330, 566, 4.6, -122, 0, 220, -140], ramB: [1265, 566, 8.5, -60, 20, 300, -55],
    patitos: [1570, 645, 5.5, -55, 40, 300, -66], pliego: [1410, 578, 5.0, -80, 20, 240, -104], todos: [1360, 590, 3.0, -75, 40, 60, -115], grande: [1250, 610, 1.8, -115, 40, -260, -140],
    bus: [1150, 650, 2.6, -100, 40, -100, -130] };
  const K = [[T.C, 'llega', 1.03], [S.retiras - .1, 'dos', 1.02], [S.pension - .05, 'skiA', 1.04], [S.tengo - .05, 'ramB', 1.04], [S.tengo + 1.05, 'patitos', 1.03], [S.yaesta - .05, 'dos', 1.0],
    [S.caso - .05, 'ramB', 1.03], [S.cual - .05, 'skiA', 1.03], [S.tu - .05, 'ramB', 1.09], [S.senala - .05, 'dos', 1.02], [S.unvale - .05, 'skiA', 1.03], [S.leelo - .05, 'ramB', 1.03],
    [S.vuelta - .05, 'pliego', 1.03], [S.originalE - .2, 'pliego', 1.02], [S.queoriginal - .05, 'skiA', 1.02], [S.tu2 - .05, 'ramB', 1.1], [S.cae - .05, 'skiA', 1.14], [S.trampa + .9, 'skiA', 1.02],
    [S.porque - .05, 'dos', 1.02], [S.tresveces - .05, 'todos', 1.03], [S.levanta - .05, 'llega', 1.0], [S.nosalto - .05, 'skiP', 1.03], [S.llueve - .05, 'ramB', 1.04], [S.ya - .05, 'grande', 1.03], [S.nopegado - .05, 'bus', 1.03],
    [S.cuenta - .05, 'grande', 1.04]];
  const P = trePlanoSK(t, K);
  camSet(treCamSK(t, P, C)); fill('#bcd');
  let SK = null;
  const R = plazaCR((put_, tt, A) => {
    ramiroCR(put_, tf, ram.pose, ram.x, ram.z, ram.o);
    if (sk.a === undefined || sk.a > .01) SK = treSkiSK(put_, tf, sk.x, sk.z, sk);
    if (pl.a === undefined || pl.a > .01) monstruoSK(put_, tf, 'pliego', pl.x, pl.z, { k: SKI_K_CR, ...pl });
    if (br.a === undefined || br.a > .01) monstruoSK(put_, tf, 'brusca', br.x, br.z, { k: SKI_K_CR, ...br });
    patitosCR(put_, tf, pat.x, pat.z, { flip: true, anda: patAnda, bob: !patAnda, pio: tf >= T.patitos1 && tf < T.patitos1 + .5 }); }, tf, { gente: .35, bus });
  postFx(t, R.tono);
  if (SK && SK.cara) POS.ski = POS.grimr = toPx(PJ(SK.cara[0], -SK.cara[1], sk.z))[1];
  POS.ski = POS.grimr = H * .8;   /* en el banco SKI y Grímr hablan siempre desde arriba: abajo están el pato y los patitos */
  if (P.n === 'skiA') POS.ramiro = H * .95;
  if (P.n === 'pliego' || P.n === 'patitos') POS.ramiro = H * .9;
  /* el reverso del vale, en inserto, mientras Pliego lo lee */
  const i0 = S.original - .15, i1 = S.originalE - .25;
  if (t >= i0 && t < i1) { const a = treSmSK(t, i0, i0 + .25) * (1 - treSmSK(t, i1 - .25, i1)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(8,10,16,${.55 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    utiValeInsertoCR(t, { cara: 'reverso', a, y: .44, w: 900, rot: -.05 + .01 * Math.sin(t * 1.3) }); POS.pliego = H * .9; }
  /* el iris que se abre (desde el negro del platillo 2) */
  if (t < T.C + .5) treIrisSK([W * .55, H * .55], Math.hypot(W, H) * sm(treTSK(t, T.C, T.C + .5))); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneTresSK(t) { T_TP = t; SHX = 0; SHY = 0; const T = treTSKT();
  if (t < T.p1 + 1) { if (t < T.p1) treBarSK(t); else treMarcadorSK(t, T.p1, 1); }
  else if (t < T.p2 + 1) { if (t < T.p2) trePlazaSK(t); else treMarcadorSK(t, T.p2, 2); }
  else { if (t < T.p3) treBancoSK(t); else treMarcadorSK(t, T.p3, 3); }
  for (const k of ['ski', 'grimr', 'ramiro', 'tequila', 'pliego']) if (POS[k] === undefined) POS[k] = H * .8; }
