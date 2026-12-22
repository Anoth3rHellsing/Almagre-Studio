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
  return { A: S.A, p1: S.platillo1, p2: S.platillo2, p3: S.platillo3, kick: r(S.puerta + .2), entra: r(S.pocas - .6), anda1: r(S.pocas + .05), B: r(S.platillo1 + 1), vuela: r(S.patada + .32), chof: S.chof, C: r(S.platillo2 + 1), sentado: r(S.banco + 1.35), patitos0: r(S.yaesta - .2), patitos1: r(S.yaestaE + .3) }; }
/* LO QUE ESPERA LA MÚSICA (65_musica.js) */
function treTiemposSK() { const S = SKTRE, T = treTSKT(), U_ = treUnaPistas(), D = treDosPistas();
  return { SKTRE: { musica: S.musica, bar: { t0: S.bar, t1: S.vaso, compas: 2.44 }, puerta: T.kick, carga: [S.carga, S.coge], vaso: [S.vaso, S.coge], clava: S.clava, tac: U_.tac, toc: S.toc, taburete: U_.tb, resbala: [S.resbala, U_.fin], vuelve: S.vuelveU, vuelta1: { t0: S.vuelveU + .5, t1: T.p1, compas: 2.6 }, platillos: [T.p1, T.p2, T.p3],
    plaza: { t0: S.acecha, t1: S.patada, compas: 2.2 }, tajo: [S.tajo, S.tajo + 1.1], estocada: D.est, barre: D.bar, alto: D.alt, pisa: S.pisa, tira: [S.tira, S.sueltaD], pretil: D.alPretil, equilibrio: [S.equilibrio, S.logra], patada: D.golpe, vuela: [T.vuela, T.chof], chof: T.chof,
    banco: { t0: S.banco, t1: S.tu, compas: 2.5 }, sienta: T.sentado, banco2: { t0: S.baja, t1: S.tres, compas: 2.6 }, tres: S.tres } }; }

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
/* la primera paliza (U1–U7), golpe a golpe: pistas de pelPistaCR */
const TRE_U = {};
function treUnaPistas() { if (TRE_U.ok) return TRE_U; const S = SKTRE, U_ = TRE_U; U_.ok = 1; const llega = S.coge, tac = [S.sube + .32, S.sube + .62, S.sube + .92], ala = S.toc, tb = S.taburete, fin = S.resbala + 1.05; Object.assign(U_, { tac, ala, tb, fin });
  U_.ski = [[S.carga, { x: 380, z: 505, y: 0, dir: -1, anim: 'tajoDos', u: 0 }], [S.carga + .5, { u: .38 }], [S.carga + .55, { anim: 'correr', u: null }], [llega - .14, { x: 236, z: 590 }, 'lin'], [llega - .13, { anim: 'cogeVaso' }], [llega + .35, { x: 206, z: 612 }, 'out'], [llega + .45, { anim: 'miraVaso' }], [S.tajoU - .02, { x: 206 }], [S.tajoU, { anim: 'tajoVaso', u: 0 }], [S.clava - .12, { u: .3 }], [S.clava, { x: 164, u: 1 }, 'in'], [S.clava + .1, { anim: 'clavada', u: null }], [S.sube, { anim: 'clavadaMira', x: 164 }], [ala, { x: 164 }], [ala + .01, { anim: 'tiesoVaso', rot: 0 }], [ala + .5, { rot: -.05 }], [S.caeU + .1, { rot: -.1 }], [tb, { rot: -.62, x: 214 }, 'in'], [tb + .01, { anim: 'sueloVaso', rot: 0, y: 48, x: 232 }], [S.resbala, { x: 262, y: 0, salto: 20 }], [fin, { x: 400, z: 585 }, 'out']];
  U_.ram = [[S.carga, { x: -20, z: 640, y: 62, dir: -1, pose: 'vaso' }], [S.vaso, { pose: 'taburete' }], [S.clava - .1, { pose: 'taburete' }], [S.clava, { pose: 'crouch' }], [S.clava + .5, { pose: 'taburete', eye: 's' }], [S.sube - .12, { pose: 'crouch', dir: 1 }], [S.sube, { pose: 'salto' }], [S.sube + .22, { x: 50, z: 611, y: 88, pose: 'anda', salto: 16 }, 'lin'], [tac[2] + .16, { x: 98, y: 90 }, 'lin'], [tac[2] + .17, { pose: 'pie', eye: 'o' }], [ala - .3, { pose: 'pie' }], [ala - .28, { pose: 'alaArriba' }], [ala, { pose: 'ala', x: 104 }], [ala + .45, { pose: 'pie', x: 98 }], [S.caeU + .05, { x: 98, z: 611, y: 90 }], [S.caeU + .06, { pose: 'salto' }], [S.caeU + .4, { x: 60, z: 700, y: 100, salto: 26, pose: 'pie' }, 'lin'], [S.vuelveU, { x: 60, z: 700, y: 100 }], [S.vuelveU + .02, { pose: 'salto', dir: -1, hat: 0 }], [S.vuelveU + .42, { x: -20, z: 640, y: 62, salto: 34 }, 'lin'], [S.vuelveU + .43, { pose: 'taburete' }], [S.vuelveU + .85, { hat: 1 }]];
  return U_; }
function treBarSK(t) { const S = SKTRE, T = treTSKT(), Q = TRE_BAR_SK, P0 = treUnaPistas(), tf = pelParadaCR(t, [[S.clava, .08], [P0.ala, .16], [P0.tb, .06]]);
  if (t < S.bar) { treFachadaSK(t, tf); return; }
  let sk, ram;
  if (tf < S.retirarteE + .2) sk = { x: Q.PUERTA[0], z: Q.PUERTA[1], anim: tf < T.kick + .5 ? 'patadaPuerta' : 'reposo', t0: T.kick - .16, dir: -1 };
  else if (tf < S.carga) { const R = treRutaSK(tf, [[T.anda1, ...Q.PUERTA], [T.anda1 + 2.6, ...Q.CARGA0]]); sk = { x: R.x, z: R.z, anim: R.mueve && R.u < 1 ? 'andar' : 'reposo', dir: -1 }; }
  else { sk = pelPistaCR(P0.ski, tf); for (const k in sk) if (sk[k] === null) delete sk[k]; }
  if (tf < S.vaso) ram = { pose: 'vaso', x: Q.RAM[0], z: Q.RAM[2], y: 62, dir: -1, bebe: tf > S.nogira && tf < S.nogira + 1.1 ? Math.sin(treTSK(tf, S.nogira, S.nogira + 1.1) * PI) * .8 : 0 };
  else ram = pelPistaCR(P0.ram, tf);
  /* --- Brusca: entra detrás, se queda mascando junto a la puerta y mira --- */
  const bR = treRutaSK(tf, Q.BRUSCA.map(([d, x, z]) => [S.retirarteE + d, x, z])), bAnda = tf >= S.retirarteE && tf < S.retirarteE + 1.4, b2 = tf >= T.anda1 + .6 ? treRutaSK(tf, [[T.anda1 + .6, bR.x, bR.z], [T.anda1 + 3, ...Q.BRUSCA2]]) : null;
  const brusca = tf < S.retirarteE ? null : b2 ? { x: b2.x, z: b2.z, anim: b2.mueve && b2.u < 1 ? 'andar' : (tf >= S.toc ? 'masticaMira' : 'masticar'), dir: -1 } : { x: bR.x, z: bR.z, anim: bAnda ? 'andar' : 'masticar', dir: -1 };
  const narra = (tf >= S.lasdiez - .1 && tf < S.lasdiezE + .1) || (tf >= S.pocas - .1 && tf < S.pocasE + .1), invita = tf >= S.invita - .3 && tf < S.invitaE + .3;
  const teqO = { y: Q.TEQ[1], f: narra ? { talk: false } : {}, ...(invita ? { erguido: true } : { seca: 1 }) };
  /* el vaso por la barra: desde que lo suelta hasta que SKI lo coge */
  const hayVaso = tf >= S.vaso && tf < S.coge + .02, vasoD = { t0: S.vaso, de: [Q.VASO_DE, Q.BARRA_Y, Q.VASO_Z], a: [Q.VASO_A, Q.BARRA_Y, Q.VASO_Z], dur: Math.max(.5, S.coge - S.vaso) };
  const ab = tf < T.kick ? 0 : Math.min(1.12, 1.12 * sm((tf - T.kick) / .12)) - .12 * sm((tf - T.kick - .12) / .4);
  const C = { reloj: CAM_CR.barReloj, general: CAM_CR.barGeneral, puerta: CAM_CR.barPuerta, ramiro: CAM_CR.barRamiro, tequila: CAM_CR.barTequila,
    entra: [300, 520, 2.4, -110, 40, -200, -130], ramVaso: [-30, 640, 5.4, -92, 40, 350, -108],
    alza: [372, 505, 6.4, -112, 60, 60, -40], botas: tt => [sk.x - 40, sk.z, 5.2, -70, 40, sk.z - 330, -16], desliza: tt => { const u = treTSK(tt, S.vaso, S.coge); return [lerp(0, 170, sm(u)), 692, 9.5, -108, 60, 330, -120]; },
    coge: [185, 615, 6.6, -112, 40, 380, -125], largo: [84, 620, 4.5, -104, 40, 110, -112], filo: [30, 620, 8.4, -98, 40, 300, -104], anda: [92, 611, 7.6, -116, 40, 260, -104], ojos: [122, 611, 13, -122, 30, 380, -120], cae: [170, 600, 4.3, -86, 50, 110, -64], resb: [300, 590, 4.2, -66, 60, 90, -44], vuelve: [-4, 640, 7, -98, 40, 300, -100], unaSK: [400, 585, 7.4, -62, 60, 250, -52] };
  const K = [[S.bar, 'reloj', 1.04], [S.bar + 1.1, 'general', 1.05], [S.puerta - .02, 'puerta', 1.02], [S.nogira, 'ramiro', 1.05], [S.lasdiez, 'tequila', 1.05], [S.lasdiez + 3.0, 'reloj', 1.06], [S.lasdiez + 4.9, 'ramiro', 1.03], [S.pocas - .6, 'entra', 1.04],
    [S.pocasE - 2.6, 'ramVaso', 1.04], [S.carga, 'alza', 1.05], [S.carga + .58, 'botas', 1.0], [S.vaso - .08, 'desliza', 1.0], [S.coge - .12, 'coge', 1.04], [S.tajoU - .05, 'largo', 1.0], [S.clava + .35, 'filo', 1.05], [S.sube - .15, 'anda', 1.02], [S.ojo - .05, 'ojos', 1.05], [S.toc + .42, 'cae', 1.0], [S.resbala - .02, 'resb', 1.0], [S.vuelveU - .05, 'vuelve', 1.03], [S.vuelveU + 1.05, 'unaSK', 1.04], [S.invita - .05, 'tequila', 1.04], [S.una - .05, 'unaSK', 1.05]];
  const P = trePlanoSK(t, K); camSet(treCamSK(t, P, C, { tiembla: pelTiembla(t, [[S.clava, 4], [S.toc, 3], [P0.tb, 4]]) })); fill('#000');
  let RR = null, SK = null; const { pose, x: rx, z: rz, dir: rd, ...ro } = ram, rO = { flip: rd === -1, ...ro }; for (const k in rO) if (rO[k] === null) delete rO[k]; const suelta = tf >= S.sube + .2 && tf < S.caeU + .2;
  const pinta = (put_, color) => {
    if (!color) { treLuzPuertaSK(put_, tf, ab); RR = ramiroCR(put_, tf, pose, rx, rz, rO); tequilaCR(put_, tf, Q.TEQ[0], Q.TEQ[2], teqO); }
    if (brusca) monstruoSK(put_, tf, 'brusca', brusca.x, brusca.z, { k: SKI_K_CR, anim: brusca.anim, dir: brusca.dir, t0: S.retirarteE, ...(color ? { pos: false } : {}) });
    const { x, z, ...so } = sk; if (tf >= S.clava && tf < S.clava + .6) so.rot = .02 * Math.sin((tf - S.clava) * 60) * (1 - (tf - S.clava) / .6); const R = treSkiSK(put_, tf, x, z, { ...so, ...(so.anim && /Vaso|clavada/.test(so.anim) ? { vaso: true } : {}), ...(color ? { pos: false } : {}) }); if (!color) SK = R;
    if (color && R && /clavada|tajoVaso|tiesoVaso/.test(so.anim) && R.manoI) put_(z - 3, () => vasoCR(R.manoI[0], R.manoI[1] - 2, z - 3, { gas: true, t: tf }));
    /* subido a Ganga, el pato coge color: es lo único del bar que no es suyo */
    if (color && suelta) ramiroCR((zz, f) => put_(rz - 4, f), tf, pose, rx, rz, { ...rO, shadow: false });
    if (color) { pelChispaCR(put_, tf, S.clava, 62, 96, z, 1.1, 'seco'); P0.tac.forEach((c, i) => pelPolvoCR(put_, tf, c, 62 + i * 14, rz, { n: 0 })); pelChispaCR(put_, tf, S.toc, 133, 134, z - 6, .42, 'seco'); pelArcoCR(put_, tf, S.tajoU + .28, 150, 96, z, 92, 1.9, -.05, { dir: -1, w: 20 }); pelPolvoCR(put_, tf, P0.tb, 236, z, { n: 14 }); for (let i = 0; i < 6; i++) pelPolvoCR(put_, tf, S.resbala + .1 + i * .15, 280 + i * 22, z, { n: 8, k: .8 }); } };
  /* el taburete que gira (el de la espalda) */
  const tabu = put_ => put_(596, () => { const g = tf - P0.tb, a = g > 0 ? g * 22 * Math.exp(-g * .9) : 0, s = PS(596) * U, x = 246 + (g > 0 ? 16 * (1 - Math.exp(-g * 4)) : 0), P1 = toPx(PJ(x, 0, 600)); ctx.save(); ctx.setTransform(s, 0, 0, s, P1[0], P1[1]); ctx.fillStyle = '#2a2826'; ctx.fillRect(-3, -56, 6, 56); ctx.fillRect(-16, -4, 32, 4); ctx.fillStyle = '#6a6660'; ctx.beginPath(); ctx.ellipse(0, -58, 18, 5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#a8a298'; for (let i = 0; i < 4; i++) { const b = a + i * PI / 2; if (Math.sin(b) > -.2) ctx.fillRect(Math.cos(b) * 15 - 1.5, -60 + Math.sin(b) * 3, 4, 5); } ctx.restore(); T0(); });
  const R = barCR((put_, tt) => { treRelojSK(put_, tf, 15 + (tf - S.bar) / 60); tabu(put_); pinta(put_, false); }, tf, { lampara: 0, color: (put_, tt) => {
    if (hayVaso) vasoCR(0, Q.BARRA_Y, Q.VASO_Z, { desliza: vasoD, gas: true, t: tf });
    if (RR && RR.vaso && pose === 'vaso') vasoCR(RR.vaso[0], RR.vaso[1], RR.vaso[2], { gas: true, t: tf, rot: .5 * (ram.bebe || 0) });
    pinta(put_, true); } });
  postFx(t, R.tono);
  treOnoSK('¡TOC!', t, S.clava, 70, 122, 600, { k: 1.1, dur: .6 }); P0.tac.forEach((c, i) => treOnoSK('tac', t, c, 60 + i * 22, 74, 600, { k: .6, dur: .4, sube: -8 })); treOnoSK('toc', t, S.toc, 150, 154, 600, { k: .9, dur: .6 }); treOnoSK('¡CLONC!', t, P0.tb, 262, 100, 600, { k: 1, dur: .6 });
  POS.ski = POS.grimr = H * .8; POS.ramiro = H * .8; POS.tequila = P.n === 'tequila' || P.n === 'reloj' ? H * .3 : H * .8; if (P.n === 'puerta') POS.ski = H * .2;
  if (t >= T.p1 - .55) { const c = SK && SK.cara ? toPx(PJ(SK.cara[0], -SK.cara[1] + 10, sk.z)) : [W * .6, H * .7]; treIrisSK(c, Math.hypot(W, H) * (1 - sm(treTSK(t, T.p1 - .55, T.p1)))); }
  fadeTo('#000', 1 - treSmSK(t, S.bar, S.bar + .25)); }
/* el reloj del bar, que ya anda (el decorado prestado lo lleva parado a las diez): esfera nueva encima, con su segundero. min: minutos pasados las diez */
function treRelojSK(put_, t, min) { put_(958, () => { const c = toPx(PJ(20, -262, 959)), s = PS(959) * U, r = 15.5 * s; ctx.save(); ctx.setTransform(1, 0, 0, 1, c[0], c[1]); ctx.fillStyle = '#efe9da'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.fillStyle = '#2a2620'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; ctx.save(); ctx.rotate(a); ctx.fillRect(-r * .025, -r * .93, r * .05 * (i % 3 ? 1 : 2), r * (i % 3 ? .1 : .18)); ctx.restore(); }
    const m = (a, l, w, col) => { ctx.save(); ctx.rotate(a); ctx.fillStyle = col; ctx.fillRect(-w * r / 2, -l * r, w * r, l * r * 1.12); ctx.restore(); }; m((10 + min / 60) * PI / 6, .5, .09, '#2a2620'); m(min * PI / 30, .76, .06, '#2a2620'); const q = Math.floor(t), f = t - q; m((q + Math.min(1, f * 9) + (f < .2 ? .12 * Math.sin(f * 60) : 0)) * PI / 30, .84, .025, '#8a2420'); ctx.fillStyle = '#2a2620'; ctx.beginPath(); ctx.arc(0, 0, r * .07, 0, TAU); ctx.fill(); ctx.restore(); T0(); }); }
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
/* la segunda paliza (D1–D8): pistas. El pretil: borde z 770, alto 50 */
const TRE_D = {};
function treDosPistas() { if (TRE_D.ok) return TRE_D; const S = SKTRE, D = TRE_D, z = 700; D.ok = 1; const lib = S.sueltaD, alPretil = lib + .42, arriba = S.logra, golpe = S.patada + .3, chof = S.chof; Object.assign(D, { golpe, alPretil, est: S.estocada + .42, bar: S.barre + .36, alt: S.alto + .62, chof });
  D.ski = [[S.platillo1, { x: 236, z: 1018, y: 0, dir: -1, anim: 'agachado' }], [S.tajo - .7, { anim: 'correr' }], [S.tajo - .05, { x: -38, z: 706 }, 'lin'], [S.tajo, { anim: 'tajoDos', u: 0 }], [S.tajo + 1.1, { u: 1 }, 'lin'], [S.estocada - .3, { u: 1 }],
    [S.estocada - .28, { anim: 'avanza', u: null, x: -20 }], [S.estocada + .2, { anim: 'estocada', x: -14 }], [D.est, { x: -46 }, 'in'], [S.barre - .06, { x: -46 }], [S.barre, { anim: 'tajoBajo', x: -34, sx: 1 }], [S.barre + .7, { x: -40 }], [S.alto, { anim: 'tajoDos', u: 0, x: -34 }], [S.alto + .45, { u: .38 }], [D.alt, { u: .8, x: -40 }, 'in'], [S.pisa, { anim: 'tira', u: 0 }], [S.tira, { u: .2 }], [S.sueltaD - .05, { u: 1, x: -26 }],
    [lib, { anim: 'retrocede', u: null, dir: -1, x: -26 }], [alPretil, { x: 44, z: 752 }, 'lin'], [alPretil + .01, { anim: 'susto' }], [S.equilibrio, { x: 52, z: 786, y: 50, salto: 18 }, 'lin'], [S.equilibrio + .01, { anim: 'equilibrio' }], [arriba, { x: 52 }], [arriba + .01, { anim: 'conseguido' }], [golpe, { x: 52, z: 786, y: 50 }], [golpe + .01, { anim: 'vuela', u: 0, sombra: false }], [chof, { x: 40, z: 950, y: 12, salto: 150, u: 1 }, 'lin'], [chof + .01, { anim: 'fuente', u: null, y: 12 }]];
  D.ram = [[S.platillo1, { x: -380, z: 692, y: 0, dir: 1, pose: 'anda' }], [S.tajo - .35, { x: -100, z }, 'lin'], [S.tajo - .34, { pose: 'pie', eye: 'w' }], [S.torcida, { eye: 'o' }], [S.porlaespada, { pose: 'sombrero', u: 0, eye: 's' }], [S.porlaespada + .6, { u: 1 }], [S.porlaespadaE - .1, { u: 1 }], [S.estocada - .05, { u: 0 }], [S.estocada, { pose: 'pie', u: null, eye: 'o' }],
    [D.est - .1, { pose: 'grulla', y: 0 }], [D.est + .4, { pose: 'grulla' }], [S.barre - .02, { pose: 'pie' }], [D.bar - .14, { pose: 'crouch', y: 0 }], [D.bar, { pose: 'salto', y: 30 }, 'out'], [D.bar + .22, { y: 0 }, 'in'], [D.bar + .23, { pose: 'pie' }], [S.alto + .2, { pose: 'sombrero', u: 0 }], [S.alto + .5, { u: 1 }], [D.alt + .3, { u: 1 }], [D.alt + .62, { u: 0 }], [D.alt + .63, { pose: 'pie', u: null }],
    [S.pisa - .1, { x: -100 }], [S.pisa + .06, { x: -92, y: 8, pose: 'pie', eye: 'o' }], [S.sueltaD - .12, { y: 8 }], [S.sueltaD, { pose: 'grulla', y: 12 }], [S.sueltaD + .35, { y: 0 }], [S.sueltaD + .36, { pose: 'pie', eye: 'o' }], [arriba + .7, { x: -92 }], [arriba + .72, { eye: 'f' }], [S.patada - .3, { pose: 'crouch' }], [S.patada, { x: -92, y: 0, z, pose: 'voladora' }], [golpe, { x: 24, y: 134, z: 780 }, 'lin'], [golpe + .02, { pose: 'giro' }], [golpe + .6, { x: -30, y: 0, z: 704, salto: 40 }, 'lin'], [golpe + .61, { pose: 'pie', dir: 1, eye: 'o' }], [S.dos + .9, { x: -30 }], [S.dos + .92, { pose: 'anda' }], [S.dos + 3.2, { x: 190, z: 690 }, 'lin']];
  return D; }
function trePlazaSK(t) { const S = SKTRE, T = treTSKT(), Q = TRE_PLAZA_SK, D = treDosPistas(), tf = pelParadaCR(t, [[D.golpe, .18]]);
  const sk = pelPistaCR(D.ski, tf), ram = pelPistaCR(D.ram, tf); for (const o of [sk, ram]) for (const k in o) if (o[k] === null) delete o[k]; if (sk.anim === 'fuente') sk.chorro = true;
  const tirando = tf >= S.tira && tf < S.sueltaD; if (tirando) sk.x += Math.sin(tf * 43) * 1.6 * treTSK(tf, S.tira, S.sueltaD);
  const C = { acecha: [-10, 860, 2.4, -90, 60, -300, -140], asoma: [236, 1018, 4.6, -92, 60, 500, -70], tajo: [-60, 706, 5.0, -95, 40, -60, -120], ramBajo: [-85, 700, 9, -48, 60, 250, -38], skiAlto: [-52, 706, 6.6, -112, 60, 150, -112],
    hombro: [-60, 706, 6.2, -84, 60, 230, -30], sombrero: [-100, 700, 11, -36, 60, 330, -34], esq: [-72, 704, 5.8, -72, 60, 180, -22], ala: [-92, 702, 9.5, -54, 40, 300, -46], pisa: [-74, 702, 10.5, -30, 60, 330, -20], tira: [-50, 704, 5.4, -80, 50, 60, -70], equi: [42, 786, 4.2, -122, 50, 200, -70], logra: [54, 786, 7.6, -164, 50, 300, -150], logRam: [-60, 716, 4.4, -96, 60, 60, -20], ramM: [-92, 700, 13, -38, 40, 400, -34], pata: [0, 760, 3.8, -110, 50, 60, -44], vuela: [16, 850, 2.9, -140, 60, 30, -70], fuente: [36, 950, 5.2, -72, 60, 330, -90], fuenteDos: [-10, 900, 3.4, -80, 40, 40, -80] };
  const K = [[T.B, 'acecha', 1.04], [S.acecha + .75, 'asoma', 1.03], [S.tajo - .45, 'tajo', 1.03], [S.rodea + .5, 'hombro', 1.03], [S.torcida - .05, 'ramBajo', 1.04], [S.curva - .05, 'skiAlto', 1.04], [S.cuac2 - .05, 'ramBajo', 1.03], [S.losiente - .05, 'skiAlto', 1.03], [S.hacer - .05, 'skiAlto', 1.06], [S.porlaespada - .05, 'sombrero', 1.05],
    [S.estocada - .3, 'esq', 1.02], [S.alto - .05, 'tajo', 1.0], [S.alto + .4, 'ala', 1.02], [S.pisa - .08, 'pisa', 1.03], [S.tira - .05, 'tira', 1.06], [S.sueltaD - .22, 'pisa', 1.0], [S.sueltaD + .06, 'equi', 1.0], [S.logra - .02, 'logra', 1.04], [S.logra + .85, 'ramM', 1.05], [S.patada - .3, 'pata', 1.0], [D.golpe + .3, 'vuela', 1.0], [S.chof + .75, 'fuente', 1.03], [S.dos - .4, 'fuenteDos', 1.04]];
  const P = trePlanoSK(t, K); camSet(treCamSK(t, P, C, { tiembla: pelTiembla(t, [[D.alt, 4], [D.golpe, 7], [S.chof, 4], [D.alPretil, 3], [S.pisa + .04, 2]]) })); fill('#bcd');
  let SK = null, RA = null; const z = 700;
  const R = plazaCR((put_, tt, A) => { const { pose, x: rx, z: rz, dir: rd, ...ro } = ram; RA = ramiroCR(put_, tf, pose, rx, rz, { flip: rd === -1, ...ro }); const { x, z: sz, ...so } = sk; SK = treSkiSK(put_, tf, x, sz, so); const esc = tf < S.porlaespadaE;
    skcBruscaCR(put_, tf, Q.BRUSCA[0], Q.BRUSCA[1], { anim: esc ? 'masticar' : 'masticaMira', dir: -1, patitos: true, patitosOp: { flip: false } }); monstruoSK(put_, tf, 'pliego', Q.PLIEGO[0], Q.PLIEGO[1], { k: SKI_K_CR, anim: 'reposo', dir: -1 });
    treChofSK(put_, tf, T.chof, Q.FUENTE[0] + 14, Q.FUENTE[1]); pelAguaCR(put_, tf, T.chof, Q.FUENTE[0] + 14, 50, Q.FUENTE[1] - 20, { n: 80, v: 480, dur: 1.4 });
    pelArcoCR(put_, tf, S.barre + .2, -44, 14, z, 82, -.25, .5, { dir: -1, w: 16 }); pelPolvoCR(put_, tf, D.bar - .06, -96, z, { n: 14 }); pelArcoCR(put_, tf, D.alt - .1, -44, 70, z, 96, 1.7, -.6, { dir: -1, w: 24 }); pelPolvoCR(put_, tf, D.alt + .02, -112, z, { n: 14 }); pelChispaCR(put_, tf, D.alt, -118, 6, z, .7, 'polvo'); pelPolvoCR(put_, tf, S.pisa + .06, -96, z, { n: 8 }); for (let i = 0; i < 5; i++) pelPolvoCR(put_, tf, S.tira + .4 + i * .36, -20, z, { n: 6, k: .7 }); for (let i = 0; i < 4; i++) pelPolvoCR(put_, tf, S.sueltaD + .05 + i * .1, -10 + i * 16, z + i * 12, { n: 7 }); pelChispaCR(put_, tf, D.golpe, 46, 158, 780, 1.5, 'seco'); }, tf, { gente: .35 });
  postFx(t, R.tono);
  if (t >= D.golpe && t < D.golpe + .1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${.4 * (1 - (t - D.golpe) / .1)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (tf >= T.vuela && tf < T.chof) estelaCR(tf, T.vuela, [52, 110, 786], [40, 60, 950], { dur: T.chof - T.vuela, h: 150 });
  treOnoSK('¡PAF!', t, D.golpe, 90, 214, 780, { k: 1.2, dur: .6 }); treOnoSK('¡CHOF!', t, T.chof, -70, 150, 950, { dur: .9, k: .9, col: '#dff4ff' }); treOnoSK('ñec', t, S.tira + .5, 10, 128, z, { k: .6, dur: .5 }); treOnoSK('ÑEC', t, S.tira + 1.1, 14, 132, z, { k: .8, dur: .5 }); treOnoSK('¡ÑEEEC!', t, S.tira + 1.65, 10, 136, z, { k: 1, dur: .5 });
  POS.ski = POS.grimr = H * .8; POS.ramiro = H * .8;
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
  /* SKI llega chorreando, se sienta; enseña la foto del contrato; al final baja, mira a los lados y va detrás */
  const habla = treHablaSK('ski', tf), foto = tf >= S.ensena && tf < S.nosalto - .2; let sk;
  if (tf < S.banco + 1.0) { const R = treRutaSK(tf, [[S.banco - .4, ...Q.LLEGA], [S.banco + 1.0, ...Q.SKI]]); sk = { x: R.x, z: R.z, anim: 'andar', dir: -1, mojado: 1 }; }
  else if (tf < T.sentado) { const u = treSmSK(tf, S.banco + 1.0, T.sentado); sk = { x: Q.SKI[0], z: Q.SKI[1], y: 34 * u, anim: u < .5 ? 'reposo' : 'banco', i: 0, dir: -1 }; }
  else if (tf < S.detras - .5) sk = { x: Q.SKI[0], z: Q.SKI[1], y: 34, anim: foto ? 'bancoVale' : 'banco', vale: false, ...(habla || foto ? {} : { i: tf > S.dondeBE ? 4 : 0 }), dir: tf > S.anda + .4 && tf < S.espera ? (Math.floor((tf - S.anda) / .5) % 2 ? -1 : 1) : -1 };
  else { const R = treRutaSK(tf, [[S.detras - .2, Q.SKI[0] + 4, Q.SKI[1] - 6], [S.cuenta + 3.6, 1100, 610]]), u = treSmSK(tf, S.detras - .5, S.detras - .2); sk = { x: R.x, z: R.z, y: 34 * (1 - u), anim: u < .6 ? 'banco' : R.mueve && tf > S.detras + .1 ? 'andar' : 'reposo', dir: -1, ...(u < .6 ? { i: 0 } : {}), expr: tf > S.nopegado - .1 && tf < S.nopegadoE + .2 ? 'alarma' : undefined }; }
  /* Ramiro: baja de un salto, tres pasos, se para y espera sin volverse */
  let ram; const pasos = [[S.baja + .35, 1240, 546], [S.anda, 1240, 546], [S.anda + 1.5, 1150, 560], [S.detras + .5, 1150, 560], [S.cuenta + 3.6, 920, 606]];
  if (tf < S.baja) ram = { pose: 'banco', x: Q.RAM[0], z: Q.RAM[1], o: { flip: false, eye: tf >= S.tu - .1 && tf < S.calla1 + .8 ? 'f' : 'o' } };
  else if (tf < S.baja + .35) { const u = treSmSK(tf, S.baja, S.baja + .35); ram = { pose: 'salto', x: lerp(Q.RAM[0], 1240, u), z: lerp(Q.RAM[1], 546, u), o: { y: 34 * (1 - u) + Math.sin(u * PI) * 14, flip: true } }; }
  else { const R = treRutaSK(tf, pasos); ram = { pose: R.mueve && R.u > 0 && R.u < 1 ? 'anda' : 'pie', x: R.x, z: R.z, o: { flip: true, eye: 'o' } }; }
  if (tf >= S.espera + .5 && tf < S.espera + 1.1) ram = { ...ram, pose: 'sombrero', o: { ...ram.o, u: .3 * Math.sin(treTSK(tf, S.espera + .5, S.espera + 1.1) * PI) } };
  let pl; if (tf < S.banco + 1.8) { const R = treRutaSK(tf, [[S.banco, ...Q.PLIEGO0], [S.banco + 1.8, ...Q.PLIEGO]]); pl = { x: R.x, z: R.z, anim: 'saltitos', dir: -1 }; } else { const R = treRutaSK(tf, [[S.tres, ...Q.PLIEGO], [S.cuenta + 3.6, 1220, 640]]); pl = { x: R.x, z: R.z, anim: R.mueve && tf > S.tres ? 'saltitos' : 'reposo', dir: -1 }; }
  let br; if (tf < S.banco + 2.4) { const R = treRutaSK(tf, [[S.banco + .3, ...Q.BRUSCA0], [S.banco + 2.4, ...Q.BRUSCA]]); br = { x: R.x, z: R.z, anim: 'andar', dir: -1 }; } else { const R = treRutaSK(tf, [[S.tres + .4, ...Q.BRUSCA], [S.cuenta + 3.6, 1340, 650]]); br = { x: R.x, z: R.z, anim: R.mueve && tf > S.tres + .4 ? 'andar' : tf >= S.tengo && tf < S.tengoE + 2 ? 'masticaMira' : 'masticar', dir: -1 }; }
  const pat = treRutaSK(tf, [[S.banco + .3, Q.PAT0[0] + 200, Q.PAT0[1] + 8], [S.banco + 2.6, ...Q.PAT0], [T.patitos0, ...Q.PAT0], [T.patitos1, ...Q.PAT, 0, 'lin'], [S.anda + .6, ...Q.PAT], [S.anda + 1.9, 1196, 566], [S.detras + .7, 1196, 566], [S.cuenta + 3.6, 968, 612]]), patAnda = pat.mueve && pat.u < 1;
  const C = { llega: [1380, 590, 3.0, -80, 60, 0, -120], dos: [1300, 566, 4.8, -66, 60, 150, -84], skiA: [1332, 566, 8.0, -112, 60, 200, -112], skiCerca: [1334, 566, 11.5, -116, 60, 300, -114], ramB: [1262, 566, 11, -66, 60, 330, -64], ramC: [1262, 566, 16, -72, 60, 400, -70], ramHom: [1292, 566, 7.6, -84, 60, 260, -92],
    patitos: [1570, 645, 5.5, -55, 60, 300, -40], patR: [1220, 550, 7, -46, 60, 280, -30], anda: [1200, 560, 3.6, -70, 60, 60, -34], espera: [1150, 560, 9, -32, 60, 280, -26], detras: [1240, 566, 3.8, -84, 60, 60, -80], todos: tt => { const x = lerp(1290, 1180, treSmSK(tt, S.tres, S.cuenta + 3)); return [x, 590, 3.2, -80, 60, 30, -90]; } };
  const K = [[T.C, 'llega', 1.03], [S.retiras - .1, 'dos', 1.02], [S.pension - .05, 'skiA', 1.04], [S.tengo - .05, 'ramB', 1.04], [S.tengo + 1.05, 'patitos', 1.03], [S.yaesta - .05, 'skiA', 1.03], [S.caso - .05, 'ramB', 1.03], [S.cual - .05, 'skiA', 1.03], [S.tu - .05, 'ramC', 1.04], [S.calla1 - .1, 'skiCerca', 1.05], [S.quien - .05, 'ramB', 1.03],
    [S.ensena - .05, 'ramHom', 1.04], [S.delpapel - .05, 'skiA', 1.03], [S.yano - .05, 'ramB', 1.04], [S.quien2 - .05, 'skiA', 1.03], [S.nadie - .05, 'ramC', 1.05], [S.mirapapel - .1, 'skiCerca', 1.05], [S.nosalto - .05, 'skiA', 1.05], [S.tequedas - .05, 'ramB', 1.04], [S.calla2 - .1, 'skiCerca', 1.05], [S.baja - .05, 'anda', 1.02], [S.espera - .05, 'espera', 1.04], [S.espera + 1.15, 'skiCerca', 1.03], [S.detras - .55, 'detras', 1.02], [S.tres - .05, 'todos', 1.0]];
  const P = trePlanoSK(t, K); camSet(treCamSK(t, P, C)); fill('#bcd'); let SK = null;
  const R = plazaCR((put_, tt, A) => { ramiroCR(put_, tf, ram.pose, ram.x, ram.z, ram.o); SK = treSkiSK(put_, tf, sk.x, sk.z, sk); if (foto && SK && SK.manoI) put_(sk.z - 4, () => ruiFotoMundoCR(SK.manoI[0] - 4, SK.manoI[1] + 6, sk.z - 4, 1, -.08)); monstruoSK(put_, tf, 'pliego', pl.x, pl.z, { k: SKI_K_CR, ...pl }); monstruoSK(put_, tf, 'brusca', br.x, br.z, { k: SKI_K_CR, ...br });
    patitosCR(put_, tf, pat.x, pat.z, { flip: tf < S.anda, anda: patAnda, bob: !patAnda, pio: tf >= T.patitos1 && tf < T.patitos1 + .5 }); }, tf, { gente: .35, bus: false });
  postFx(t, R.tono); POS.ski = POS.grimr = H * .8; POS.ramiro = H * .8; POS.pliego = H * .8;
  if (t >= S.ensena + .25 && t < S.delpapel - .1) { const e = 1 - Math.pow(1 - treTSK(t, S.ensena + .25, S.ensena + .55), 3); ruiFotoPantallaCR(t, W * .5, H * lerp(1.6, .52, e), H * .86, -.04 + .012 * Math.sin(t * 2)); }
  if (t < T.C + .5) treIrisSK([W * .55, H * .55], Math.hypot(W, H) * sm(treTSK(t, T.C, T.C + .5))); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneTresSK(t) { T_TP = t; SHX = 0; SHY = 0; const T = treTSKT();
  if (t < T.p1 + 1) { if (t < T.p1) treBarSK(t); else treMarcadorSK(t, T.p1, 1); }
  else if (t < T.p2 + 1) { if (t < T.p2) trePlazaSK(t); else treMarcadorSK(t, T.p2, 2); }
  else { if (t < T.p3) treBancoSK(t); else treMarcadorSK(t, T.p3, 3); }
  for (const k of ['ski', 'grimr', 'ramiro', 'tequila', 'pliego']) if (POS[k] === undefined) POS[k] = H * .8; }
