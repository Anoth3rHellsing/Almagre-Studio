/* =====================================================================
   DR. NO CONSTA · CON ROSA, NO y TOQUE DE QUEDA (agente E2; la fuente viene de la primera versión, del agente E)
   sceneCamionDN (DNCAMION): la calle Almagre que corre (calleCamionDN, B2) y el camión gris de Sinergia en marcha (camionDN, P), con la caja de
     ROSA MIJARES (ORIGINAL) encima de la de Anselmo. Ramiro entra corriendo por la izquierda, más deprisa que el camión, y salta a la caja de
     carga por la trasera; la Copia, detrás. En la caja: dos becarios grises encima de las cajas de detrás y UN RAMIRO GRIS de ataque encima de
     una de las de delante. LA PELEA (seis golpes de la música, SON_DN.DNCAMION.golpes): los dos primeros, espalda con espalda: Ramiro pega al
     gris y la Copia, a la vez, el mismo golpe a un becario, que sale despedido por la trasera, cae a la calle y se queda atrás hecho una bola;
     la Copia salta por encima del gris (con su peonza) y los cuatro siguientes son Ramiro y la Copia a la vez contra el gris,
     uno por cada lado; Y EL GRIS DEVUELVE CADA GOLPE DE RAMIRO una negra después
     (SON_DN.DNCAMION.golpesGris): un lío de golpes repetidos; en el último, la patada voladora devuelta tumba a Ramiro. «¡Deja de copiarme!»
     «¡Deja de copiarme!» (los dos frente a frente, en la misma guardia). EL CHARCO: Ramiro se quita la fedora y la saca por la barandilla; el
     camión pisa el charco y la rueda de atrás levanta una cortina de agua que le llena el sombrero; se vuelve y se la echa al gris: ¡CHOF!, un
     folio mojado. EL FRENO: la Copia, que se ha ido a la palanca roja del canto de delante, tira; el camión derrapa (humo de goma), cabecea y
     se para; las cajas se corren. «Freno de mano. Lo he visto en un reglamento.» Ramiro abre la caja de Rosa (de un saltito); Rosa se levanta
     de dentro y baja a la caja de carga: «Llegas tarde, Lagos.» «Llego.» «...¿Y esta?» «Está con nosotros.» «Estoy con vosotros.»
   sceneFuenteDN (DNFUENTE): Almagre, la plaza, con sol: la plaza llena de copias grises (un alcalde gris con la banda, una Rosa gris, un Teo
     gris, una Carmen gris…) y tres cajas de ARCHIVO que tiemblan con los de verdad dentro (el alcalde, Teo, Anselmo). Rosa, junto a la rueda de
     la fuente nueva, con Ramiro y la Copia: «La fuente nueva…» «Ábrela.» Gira la llave (fuenteTopeDN) y las copias se deshacen una detrás de
     otra, ¡CHOF!; las cajas se abren y salen los de verdad; «¡Se han ido!». EL BAJÓN: la luz del Gran Escáner pasa otra vez (hazCieloDN) y se
     levantan ocho copias nuevas. «Imprime más deprisa que la fuente.» EL TOQUE DE QUEDA: las bocinas de la fachada del Ayuntamiento (toc, toc,
     el acople) y Don Próspero en el balcón, al micrófono: «Vecinos de Almagre. Toque de queda.» «Todo el mundo a la bóveda de A.L.M.A. Ya. Por
     favor. Gracias.» Los vecinos echan a correr hacia la izquierda (hacia la bóveda) y la plaza se queda para las copias grises.
   Los instantes de lo que suena son los de SON_DN (65_musica.js, leídos al dibujar, con guarda; si no está, las mismas cuentas desde las
   marcas). Lo de otros módulos (calleCamionDN, camionDN, peleaDN y su kit, copiaAtaqueDN, grisDN, cajaArchivoDN, fuenteTopeDN, hazCieloDN;
   plazaMQ, ramiroMQ, alcaldeMQ, copiaMT, ramDueloTN, sombreroTN, bocinaMN, cncMicroCV) se llama con guarda. Ayudas: las comunes y las de la
   fuente empiezan por «fue»; las del camión, por «camn». Todo es función de t; sin ctx.filter; sin luces de capa.
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de SON_DN[escena][clave], o el de reserva. SON_DN se declara después (65_musica.js): solo se lee al dibujar */
const fueSonDN = (esc, k, def) => { let Z = null; try { Z = typeof SON_DN !== 'undefined' ? SON_DN : null; } catch (e) { Z = null; } const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const fueR2DN = v => Math.round(v * 100) / 100;
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara (C[n]: argumentos de cEnc, o un objeto de cámara), con un
   empuje lento hasta el corte siguiente */
function fueCorteDN(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function fueCamDN(t, P, C) { const c0 = C[P.n], c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir, salta } (suave entre cada dos puntos; un salto si cambia la altura) */
function fueRutaDN(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0, salta: false };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]), dy = Math.abs((b[3] ?? 0) - (a[3] ?? 0)) > 5;
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u) + (dy ? Math.sin(u * PI) * 16 : 0), mueve: d > 1, dir: Math.sign(b[1] - a[1]), salta: dy }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0, salta: false }; }
/* un vecino (vecTP) o su reserva (nada) */
const fueVecDN = (put_, t, id, f, x, z, o) => { if (typeof vecTP === 'function') vecTP(put_, t, id, f, x, z, o); };
const fueRamDN = (put_, t, x, z, o) => typeof ramiroMQ === 'function' ? ramiroMQ(put_, t, x, z, o) : typeof ramiroCV === 'function' ? ramiroCV(put_, t, x, z, o) : null;
/* una copia gris: grisDN (10_copias.js) o, de reserva, el vecino tal cual con un velo gris (sin nacer ni mojarse bien: solo aparece y se va) */
function fueGrisDN(put_, t, id, f, x, z, o = {}) { if (typeof grisDN === 'function') return grisDN(put_, t, id, f, x, z, o);
  if (o.nace != null && t < o.nace + .5) return null; if (o.moja != null && t > o.moja + .6) return null;
  fueVecDN(put_, t, id, { ...(f || {}), talk: false }, x, z, { flip: o.flip, noMark: true }); return null; }
/* una caja de ARCHIVO con alguien dentro: cajaArchivoDN (25_cosas.js) o cajaArchivo de «Desde Rejilla» */
function fueCajaDN(t, x, y, z, o = {}) { if (typeof cajaArchivoDN === 'function') return cajaArchivoDN(t, x, y, z, o);
  const ab = o.abre == null ? 0 : clamp((t - o.abre) / .35); if (ab < 1 && typeof cajaArchivo === 'function') cajaArchivo(t, x, y, z, { shake: o.dentro && Math.sin(t * 31) > .55 ? .6 : 0 }); return { boca: [x, y + 52, z] }; }
/* la Copia (copiaMT o, de reserva, copiaCV) */
const fueCopiaDN = (put_, t, x, z, o) => typeof copiaMT === 'function' ? copiaMT(put_, t, x, z, o) : typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, o) : null;

/* =====================================================================
   CON ROSA, NO · la pelea en la caja del camión en marcha
   Planos: la calle (Ramiro entra corriendo y salta) · la caja (cae la Copia; los grises encima de las cajas) · la pelea (los becarios, espalda con
   espalda) · los tres (Ramiro, la Copia y el gris: el lío de golpes) · la pelea (la voladora devuelta) · los dos («¡Deja de copiarme!» × 2) · el
   charco (el camión llega al agua) · el sombrero (la cortina de agua lo llena) · los dos (¡CHOF!) · la palanca · la calle (el derrape) · la Copia
   («Freno de mano…») · la caja de Rosa (la abre; sale) · Rosa · Ramiro · Rosa · Ramiro · la Copia · los tres.
   ===================================================================== */
/* Los sitios, en la caja de carga (u a lo largo, hacia la cabina: de −316 a 112; w a lo ancho, negativo hacia la cámara; dy: altura sobre el
   piso). El camión en (0, 700), la cabina a la derecha; la calle corre hacia la izquierda. FILA: la franja libre de delante (las cajas de
   P van al fondo). RAM, COP, GRIS: los de la pelea. BEC1 encima de la caja de MATEO (−290, −14), BEC2 encima de la pila de detrás (−290, 52, dos
   alturas), GRIS0 encima de la de IVÁN (−40, 56). BARANDA: donde Ramiro saca el sombrero (encima de la rueda de atrás). PALANCA: la Copia, junto
   al freno de mano (P: u 114, w −92); PALANCA2: un paso atrás después de tirar (para que la bola roja no le tape la cara). CAJA_R: Ramiro delante de la caja de Rosa (u 56, w −36, encima de la de Anselmo) para abrirla. ROSA: donde
   baja Rosa. Los de la charla, al final: RAM2, COP2 */
const CAMN_DN = { X: 0, Z: 700, VEL: 650, FILA: -66, RAM: -165, COP: -240, COP_B: [35, -62], GRIS: -60, BEC1: [-290, -14, 52], BEC2: [-290, 52, 104], GRIS0: [-40, 56, 52],
  BAR: [-212, -90], PALANCA: [86, -86], PALANCA2: [62, -86], CAJA_R: [-2, -84], ROSA: [-38, -44], RAM2: [-132, -72], COP2: [36, -80], RUEDA_D: 236 };
let CAMN_T_DN = null;
/* los instantes (SON_DN.DNCAMION): salta, saltaCopia, golpes [6] (Ramiro pega), golpesCopia, golpesGris (el gris devuelve), charco (la rueda de
   delante entra en el agua), sombrero, chof, palanca, derrape, parada, abre, rosa */
function camnTiemposDN() { if (CAMN_T_DN) return CAMN_T_DN; const S = DNCAMION, r2 = fueR2DN, G = (k, d) => fueSonDN('DNCAMION', k, d), q = typeof ACCION_DN !== 'undefined' ? ACCION_DN.q : .375;
  const a0 = r2((typeof DNOCHO !== 'undefined' ? DNOCHO.arranca : S.A - 2.4) + 1), golpes = G('golpes', [15, 19, 23, 26, 29, 32].map(k => r2(a0 + k * q)));
  const palanca = G('palanca', r2(S.freno + .35));
  return CAMN_T_DN = { salta: G('salta', r2(S.salta + .8)), saltaC: G('saltaCopia', r2(S.salta + 1.9)), golpes, gris: G('golpesGris', golpes.map(t => r2(t + q))), dC: .07,
    charco: G('charco', r2(S.charco + .5)), sombrero: G('sombrero', r2(S.charco + 1.3)), chof: G('chof', r2(S.charco + 2.1)), palanca, derrape: G('derrape', [r2(S.freno + .45), r2(S.freno + 2.4)])[0],
    parada: G('parada', r2(S.freno + 2.45)), abre: G('abre', r2(S.abre + .6)), rosa: G('rosa', r2(S.rosa + .2)) }; }
/* LA COREOGRAFÍA (una vez: peleaDN guarda la lista expandida por identidad). Ramiro pega en golpes[i]; la Copia, el mismo golpe a la vez (+.07);
   el gris devuelve el de Ramiro en golpesGris[i]. Los becarios salen por la trasera a la calle (yCae 0) y se arrugan */
let CAMN_G_DN = null;
function camnGolpesDN(T) { if (CAMN_G_DN) return CAMN_G_DN; const g = T.golpes, r = T.gris, d = T.dC, tipos = ['patada', 'puno', 'patada', 'canto', 'giro', 'voladora'], L = [];
  tipos.forEach((tp, i) => { if (g[i] == null) return; const ult = i === tipos.length - 1;
    L.push({ t: g[i], quien: 'ramiro', a: 'gris', tipo: tp, cae: false, empuje: ult ? 40 : 26 });
    if (i < 2) L.push({ t: g[i] + d, quien: 'copia', a: i ? 'bec2' : 'bec1', tipo: tp, cae: true, yCae: 0, lejos: 250, alto: 70, vueltas: 1, final: 'arruga', eco: true });
    else L.push({ t: g[i] + d, quien: 'copia', a: 'gris', tipo: tp, cae: false, empuje: 18, eco: true });
    if (r[i] != null) L.push(ult ? { t: r[i], quien: 'gris', a: 'ramiro', tipo: tp, cae: true, lejos: 70, alto: 34, vueltas: 0, final: 'levanta', levanta: .55 } : { t: r[i], quien: 'gris', a: 'ramiro', tipo: tp, cae: false, empuje: 30 }); });
  L.push({ t: T.chof, quien: 'ramiro', a: 'gris', tipo: 'agua', ono: '¡CHOF!' });
  return CAMN_G_DN = L; }
/* el sombrero en el ala de Ramiro: boca arriba, con agua desde `lleno` (la cortina de la rueda) hasta que lo vacía en `vacia` */
function camnSombreroDN(t, x, y, z, lleno, vacia, k = 1) { if (z - CAM.z < 20) return; if (typeof sombreroTN === 'function') sombreroTN(x, y, z, PI, k);
  const w = seg(t, lleno, lleno + .25) * (1 - seg(t, vacia - .1, vacia + .05)); if (w <= .01) return; const p = PJ(x, -(y + 2.5), z), s = PS(z);
  ctx.save(); ctx.fillStyle = `rgba(150,200,240,${.9 * w})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 13 * s, 3.2 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(240,250,255,${.8 * w})`; ctx.fillRect(p[0] - 6 * s, p[1] - 1.4 * s, 5 * s, 1.1 * s);
  /* gotas que rebosan */ for (let i = 0; i < 3; i++) { const u = ((t * 2.2 + i / 3) % 1), q = PJ(x + (i - 1) * 8, -(y - u * 30), z - 1); ctx.fillStyle = `rgba(170,214,246,${.8 * w * (1 - u)})`; ctx.fillRect(q[0] - s, q[1], 2 * s, 3.4 * s); } ctx.restore(); }
/* LA OLA: una cortina de agua que sube por el costado del camión de y0 a y1 (en x, z) desde t0 y se deshace en gotas */
function camnOlaDN(t, t0, x, y0, y1, z) { const a = t - t0; if (a < 0 || a > .95 || z - CAM.z < 20) return; const s = PS(z); ctx.save();
  for (let i = 0; i < 26; i++) { const h = j => hsh(i, j + 40), d = a - h(1) * .18; if (d < 0) continue; const v = clamp(d / .4), up = y0 + (y1 - y0 + 30 * h(2)) * (1 - (1 - v) * (1 - v)) - (d > .4 ? 300 * (d - .4) * (d - .4) : 0);
    const xx = x + (h(3) - .5) * 34 + (h(4) - .5) * 40 * d, p = PJ(xx, -up, z - h(5) * 10), r = (1.4 + 2 * h(6)) * s * (1 - .4 * clamp((d - .4) / .5)), al = .85 * (1 - clamp((d - .55) / .4));
    ctx.fillStyle = i % 4 ? `rgba(160,208,244,${al})` : `rgba(246,251,255,${al})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * 1.5, 0, 0, TAU); ctx.fill(); }
  /* la sábana de agua, translúcida */ if (a < .5) { const pa = PJ(x - 22, -y0, z), pb = PJ(x + 22, -y0, z), top = PJ(x, -(y0 + (y1 - y0) * sm(a / .35)), z); ctx.fillStyle = `rgba(200,230,250,${.35 * (1 - a / .5)})`; ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.quadraticCurveTo(top[0] - 14 * s, top[1], top[0], top[1]); ctx.quadraticCurveTo(top[0] + 14 * s, top[1], pb[0], pb[1]); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
/* el agua que vuela del sombrero al gris (un chorro de gotas en arco, de `a` a `b` entre t0 y t1) */
function camnChorroDN(t, t0, t1, a, b) { if (t < t0 || t > t1 + .12) return; ctx.save(); for (let i = 0; i < 14; i++) { const u = clamp((t - t0) / (t1 - t0) - i * .035); if (u <= 0 || u >= 1) continue;
    const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(u * PI) * 26, z = lerp(a[2], b[2], u); if (z - CAM.z < 20) continue; const p = PJ(x, -y, z), s = PS(z);
    ctx.fillStyle = i % 3 ? 'rgba(150,204,244,.9)' : 'rgba(244,250,255,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (3.4 - i * .12) * s, (2.4 - i * .08) * s, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
/* LOS SITIOS DE CADA UNO EN LA CAJA, en t: { u, w, dy, mueve, dir } (fueRutaDN con x = u, z = w, y = dy) */
function camnRutasDN(t, T) { const S = DNCAMION, Q = CAMN_DN, F = Q.FILA;
  const ram = fueRutaDN(t, [[T.salta, -252, F, 0], [T.salta + .55, -252, F, 0], [T.golpes[0] - .9, Q.RAM, F, 0], [S.deja2E + .05, Q.RAM, F, 0], [S.deja2E + .65, Q.BAR[0], Q.BAR[1], 0],
    [T.sombrero + .2, Q.BAR[0], Q.BAR[1], 0], [T.chof - .45, Q.RAM + 10, F, 0], [T.palanca + .05, Q.RAM + 10, F, 0], [T.palanca + .5, Q.RAM + 60, F, 0], [S.abre - .2, Q.RAM + 60, F, 0],
    [S.abre + .4, Q.CAJA_R[0], Q.CAJA_R[1], 0], [T.abre - .3, Q.CAJA_R[0], Q.CAJA_R[1], 0], [T.abre - .05, Q.CAJA_R[0], Q.CAJA_R[1], 26], [T.abre + .3, Q.CAJA_R[0], Q.CAJA_R[1], 26],
    [T.abre + .6, Q.CAJA_R[0] - 8, Q.CAJA_R[1], 0], [T.rosa + .2, Q.CAJA_R[0] - 8, Q.CAJA_R[1], 0], [T.rosa + 1.0, Q.RAM2[0], Q.RAM2[1], 0]]);
  const l0 = T.golpes[1] + .5, l1 = T.golpes[2] - .45;
  const cop = fueRutaDN(t, [[T.saltaC, -262, F, 0], [T.saltaC + .5, -262, F, 0], [T.golpes[0] - 1.0, Q.COP, F, 0], [l0, Q.COP, F, 0], [l1, Q.COP_B[0], Q.COP_B[1], 0],
    [S.deja2E + .1, Q.COP_B[0], Q.COP_B[1], 0], [T.palanca - 1.0, Q.PALANCA[0], Q.PALANCA[1], 0], [T.palanca + .7, Q.PALANCA[0], Q.PALANCA[1], 0], [T.palanca + 1.3, Q.PALANCA2[0], Q.PALANCA2[1], 0], [T.rosa + 1.3, Q.PALANCA2[0], Q.PALANCA2[1], 0], [T.rosa + 2.2, Q.COP2[0], Q.COP2[1], 0]]);
  /* EL SALTO DE LA COPIA por encima del gris (de detrás de Ramiro al otro lado del gris: así le pegan los dos, uno por cada lado) */
  if (t >= l0 && t < l1) { const u = (t - l0) / (l1 - l0); cop.x = lerp(Q.COP, Q.COP_B[0], u); cop.z = lerp(F, Q.COP_B[1], u); cop.y = Math.sin(u * PI) * 96; cop.salto = u; cop.mueve = false; }
  return { ram, cop }; }
function sceneCamionDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNCAMION, T = camnTiemposDN(), Q = CAMN_DN, F = Q.FILA, GL = camnGolpesDN(T);
  const RT = camnRutasDN(t, T), enCaja = t >= T.salta, copEnCaja = t >= T.saltaC;
  const pelea0 = T.golpes[0] - 1.0, pelea1 = T.gris[T.gris.length - 1] + 1.6;
  /* ----- las cámaras (argumentos de cEnc; el camión en x 0: la cámara no se mueve con él, es la calle la que corre) ----- */
  const SC = typeof SITIOS2_DN !== 'undefined' ? SITIOS2_DN.cam : {}, sc = (n, d) => SC[n] || d;
  const C = { calle: [-290, 700, 1.75, -150, 20, -200, -210], parada: [0, 700, 1.9, -170, 30, -150, -260], caja: [-160, 650, 2.6, -150, 10, 0, -360], pelea: [-100, 640, 3.6, -148, 0, 140, -380],
    tres: [-65, 636, 4.4, -148, 0, 220, -360], dos: [-112, 634, 5.6, -146, 0, 300, -330], charco: [-40, 700, 1.7, -110, 40, -150, -260],
    sombrero: [-200, 616, 5.0, -150, -10, 250, -330], palanca: [70, 620, 4.8, -165, 0, 240, -340], copia: [Q.PALANCA2[0] + 4, 614, 6.2, -150, 20, 330, -300],
    caja_r: [10, 640, 3.6, -190, 20, 180, -360], rosa: [-60, 650, 5.0, -175, 10, 280, -330], ram: [Q.RAM2[0] + 22, 628, 6.6, -146, 20, 360, -300], trio: [-40, 650, 3.0, -170, 20, 100, -340], cop2: [Q.COP2[0] + 18, 620, 6.2, -150, 20, 330, -300] };
  const P0 = fueCorteDN(t, [[S.A, 'calle', 1.03], [T.salta + .2, 'caja', 1.03], [pelea0 + .3, 'pelea', 1.03], [T.golpes[2] - .5, 'tres', 1.04], [T.golpes[5] - .5, 'pelea', 1.02],
    [S.deja - .25, 'dos', 1.04], [S.deja2E + .2, 'charco', 1.04], [T.charco + .45, 'sombrero', 1.03], [T.chof - .45, 'dos', 1.03], [T.palanca - .6, 'palanca', 1.04], [T.palanca + .25, 'parada', 1.02],
    [S.freno2 - .2, 'copia', 1.04], [S.freno2E + .1, 'caja_r', 1.03], [T.rosa + 1.05, 'rosa', 1.03], [S.llego - .15, 'ram', 1.04], [S.yesta - .15, 'rosa', 1.03], [S.connosotros - .15, 'ram', 1.03],
    [S.convosotros - .15, 'cop2', 1.04], [S.convosotrosE + .1, 'trio', 1.03]]);
  camSet(fueCamDN(t, P0, C)); fill('#000');
  /* ----- LA CALLE QUE CORRE y el camión ----- */
  let P = null, R = null, ramMano = null;
  const charcoT = T.charco + Q.RUEDA_D / Q.VEL, frenaDur = Math.max(.6, T.parada - T.palanca);
  const items = put_ => {
    const calleD = typeof sit2RecorridoDN === 'function' ? sit2RecorridoDN(Math.min(t, T.palanca), { vel: Q.VEL }).d : Q.VEL * Math.min(t, T.palanca);
    const vel = t < T.palanca ? Q.VEL : Q.VEL * (1 - sm(clamp((t - T.palanca) / frenaDur)));
    const opc = { put_, anda: vel, recorrido: calleD, frena: T.palanca, derrapa: T.derrape, palanca: sm(seg(t, T.palanca - .35, T.palanca)), rosa: { abre: T.abre },
      items: (pp, tt, RR) => { R = RR; camnActoresDN(pp, tt, RR); } };
    if (typeof camionDN === 'function') camionDN(t, Q.X, Q.Z, opc);
    else put_(Q.Z, () => { const a = PJ(-330, -190, Q.Z), b = PJ(312, 0, Q.Z); ctx.fillStyle = 'rgb(132,136,146)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); });
    /* Ramiro y la Copia, en la calle, antes de subir (corren detrás del camión, más deprisa que él) */
    camnCorrenDN(put_, t, T);
  };
  /* LOS DE LA CAJA: la pelea (peleaDN) y, fuera de ella, cada uno a mano */
  function camnActoresDN(pp, tt, RR) { const en = (u, w, dy = 0) => { const p = RR.en(u, w); return [p[0], p[1] + dy, p[2]]; };
    const lurch = 34 * sm(seg(tt, T.palanca + .05, T.palanca + .55)), lu = u => u + (tt >= T.palanca ? lurch * (1 - .35 * sm(seg(tt, T.palanca + .55, T.parada))) : 0);
    const habG = typeof hablaTP === 'function' && hablaTP('gris', tt);
    const grisPos = tt => { if (tt < S.salta + 2.2) return en(Q.GRIS0[0], Q.GRIS0[1], Q.GRIS0[2]); const u = seg(tt, S.salta + 2.2, S.salta + 2.65); return en(lerp(Q.GRIS0[0], Q.GRIS, u), lerp(Q.GRIS0[1], F, u), Q.GRIS0[2] * (1 - u) + Math.sin(u * PI) * 22); };
    const becPos = (B, bajaT, impacto) => tt2 => { const drift = impacto != null && tt2 > impacto + .72 ? -Q.VEL * (tt2 - impacto - .72) : 0, u = seg(tt2, bajaT, bajaT + .45);
      const p = en(lerp(B[0], -300, u), lerp(B[1], F - 4, u), B[2] * (1 - u) + Math.sin(u * PI) * 20); return [p[0] + drift, p[1], p[2]]; };
    const Qp = { ramiro: { tipo: 'ramiro', pos: () => en(lu(RT.ram.x), RT.ram.z), mira: 'gris' },
      copia: { tipo: 'copia', pos: () => en(RT.cop.x, RT.cop.z, RT.cop.y), mira: tt < T.golpes[1] + .55 ? -1 : 'gris', o: { mojada: .2 } },
      gris: { tipo: 'ataque', pos: grisPos, mira: 'ramiro', o: { who: 'gris', beak: habG && Math.floor(tt * 9) % 2 ? 1 : 0 } },
      bec1: { tipo: 'gris', vec: 'becario', pos: becPos(Q.BEC1, S.salta + 2.0, T.golpes[0] + T.dC), dir: 1, guardia: false },
      bec2: { tipo: 'gris', vec: 'becario', pos: becPos(Q.BEC2, T.golpes[1] - .9, T.golpes[1] + T.dC), dir: 1, guardia: false } };
    P = typeof peleaDN === 'function' ? peleaDN(tt, GL, Qp) : null;
    /* quién va a mano: Ramiro y la Copia antes de subir (los pinta camnCorrenDN) y fuera de la pelea; el gris mientras salta de la caja */
    const ramPel = enCaja && ((tt >= pelea0 && tt < pelea1) || (tt >= T.chof - .6 && tt < T.chof + .9)), copPel = copEnCaja && tt >= pelea0 && tt < pelea1, grisMano = tt >= S.salta + 2.2 && tt < S.salta + 2.65;
    const sin = []; if (!ramPel) sin.push('ramiro'); if (!copPel) sin.push('copia'); if (grisMano) sin.push('gris');
    const sinSomb = tt >= S.deja2E + .1 && tt < T.palanca + 1.4;
    if (P && typeof peleaDibujaDN === 'function') peleaDibujaDN(pp, tt, P, { sin, opc: { ramiro: sinSomb ? { hat: 0 } : {}, copia: RT.cop.salto != null ? { peonza: RT.cop.salto, flip: false } : {} } });
    if (grisMano && typeof copiaAtaqueDN === 'function') { const g = grisPos(tt); copiaAtaqueDN(pp, tt, g[0], g[1], g[2], { p: 'tuck', flip: true, who: 'gris' }); }
    /* RAMIRO A MANO: aterriza agachado, en guardia; quieto y con ceño en «¡Deja de copiarme!»; en la barandilla con el sombrero fuera; el tirón
       del frenazo; el saltito a la caja de Rosa; de pie en la charla */
    if (enCaja && !ramPel && typeof ramiroPeleaDN === 'function') { const r = RT.ram, p = en(lu(r.x), r.z, r.y), aterr = tt < T.salta + .3, enBar = tt >= S.deja2E + .65 && tt < T.sombrero + .2, tir = seg(tt, T.palanca + .05, T.palanca + .8);
      const sube = tt >= T.abre - .3 && tt < T.abre + .6, charla = tt >= T.rosa + 1.0, dir = enBar ? -1 : (r.mueve ? (r.dir || 1) : charla ? 1 : tt >= T.abre - .6 && tt < T.rosa + 1.0 ? 1 : 1);
      const pose = aterr ? 'crouch' : r.mueve ? (Math.floor(tt * 10) % 2 ? 'walk1' : 'walk0') : enBar ? 'reach' : tir > 0 && tir < 1 ? 'block' : sube ? 'reach' : charla || tt > T.palanca + 1 ? 'stand' : 'guard';
      const eye = enBar ? (tt > T.sombrero - .1 && tt < T.sombrero + .4 ? 'w' : 'f') : charla ? (hablaTP('ramiro', tt) || tt < S.tarde ? 'o' : 'o') : tt > T.palanca + 1 ? 'o' : 'f';
      const rot = tir > 0 && tir < 1 ? .14 * Math.sin(tir * PI) : 0;
      ramiroPeleaDN(pp, tt, { x: p[0], y: p[1], z: p[2], p: pose, dir, eye, rot }, { hat: sinSomb ? 0 : 1, tiembla: tir > 0 && tir < .6 ? 1 - tir / .6 : 0 });
      ramMano = { x: p[0] + dir * 15, y: p[1] + (pose === 'reach' ? 36 : 28), z: p[2] - 2 }; }
    else if (P && P.de.ramiro) { const s = P.de.ramiro; ramMano = { x: s.x + s.dir * 16, y: s.y + 30, z: s.z - 2 }; }
    /* LA FEDORA EN LA MANO (desde que se la quita hasta que se la pone, después del frenazo) */
    if (sinSomb && ramMano) { const m = ramMano; pp(m.z, () => camnSombreroDN(tt, m.x, m.y, m.z, T.sombrero - .05, T.chof - .02)); }
    /* LA CORTINA DE AGUA que sube por el costado (la rueda de atrás en el charco) y le llena el sombrero */
    if (ramMano && tt > T.sombrero - .5 && tt < T.sombrero + .6) { const m = ramMano, piso = RR.suelo; pp(Q.Z - 112, () => camnOlaDN(tt, T.sombrero - .38, m.x, piso - 70, m.y + 10, Q.Z - 116)); }
    /* el agua del sombrero al gris */
    if (P && P.de.gris && ramMano) { const g = P.de.gris; pp(Math.min(ramMano.z, g.z) - 3, () => camnChorroDN(tt, T.chof - .16, T.chof, [ramMano.x, ramMano.y, ramMano.z], [g.x, g.y + 34, g.z])); }
    /* LA COPIA A MANO: aterriza; anda a tacs hacia la palanca; tira; habla; mira a Rosa y a Ramiro */
    if (copEnCaja && !copPel) { const c = RT.cop, p = en(c.x, c.z, c.y), tira = seg(tt, T.palanca - .45, T.palanca), aterr = seg(tt, T.saltaC, T.saltaC + .3);
      const haciaIzq = tt >= S.yesta - .2 || (tt >= S.freno2 - .3 && tt < S.freno2E + .2) ? true : c.mueve ? c.dir < 0 : tt < T.golpes[0] ? true : false;
      const o = { y: p[1], flip: haciaIzq, mojada: .2, ...(c.mueve ? { anda: 1, fase: tt / .3 } : {}), ...(tira > 0 && tt < T.palanca + .9 ? { pose: 'alaArriba', rot: -.16 * sm(tira) * (1 - seg(tt, T.palanca + .3, T.palanca + .9)) } : {}),
        ...(aterr > 0 && aterr < 1 ? { sy: 1 - .12 * Math.sin(aterr * PI) } : {}), ...(tt >= T.palanca && tt < T.palanca + .7 ? { vibra: 1 - (tt - T.palanca) / .7 } : {}) };
      fueCopiaDN(pp, tt, p[0], p[2], o); }
    /* ROSA: se levanta dentro de su caja (abierta), sale y baja a la caja de carga */
    if (tt >= T.rosa - .1 && RR.rosa) { const b = RR.rosa.boca, sal = seg(tt, T.rosa, T.rosa + .35), baja = seg(tt, T.rosa + .38, T.rosa + .75), ab = en(Q.ROSA[0], Q.ROSA[1]);
      const x = lerp(b[0], ab[0], sm(baja)), z = lerp(b[2], ab[2], sm(baja)), y = baja > 0 ? lerp(b[1], ab[1], sm(baja)) + Math.sin(baja * PI) * 30 : b[1] - 58 * (1 - sm(sal)) + Math.sin(clamp(sal * 1.4) * PI) * 6;
      const miraC = tt >= S.yesta - .2 && tt < S.connosotros - .2 || tt >= S.convosotros - .1, f = { wide: win(tt, S.yesta - .2, S.yestaE + .4) || win(tt, T.rosa, T.rosa + .6), happy: win(tt, S.llegoE, S.yesta - .3) || win(tt, S.convosotrosE + .2, S.END) };
      fueVecDN(pp, tt, 'rosa', f, x, z, { y, flip: miraC || baja < 1, zs: baja < 1 ? b[2] + 1 : undefined }); }
  }
  /* RAMIRO Y LA COPIA EN LA CALLE: corren hacia la trasera (en el suelo, a la altura de la fila) y saltan dentro */
  function camnCorrenDN(put_, tt, T) { const z1 = Q.Z + F, z0 = Q.Z - 170, piso = typeof camionPisoDN === 'function' ? camionPisoDN(tt, Q.X, Q.Z, { anda: Q.VEL }).suelo : 118;
    /* por la calzada, delante del costado (z0); el salto cruza la barandilla de este lado (190 cm) y cae en la fila (z1) */
    const corre = (t0, t1, x0, x1, xl) => { if (tt >= t1) return null; const tj = t1 - .5; if (tt < tj) { const u = clamp((tt - t0) / (tj - t0)); return { x: lerp(x0, x1, u), y: 0, z: z0, salta: 0 }; }
      const u = (tt - tj) / .5; return { x: lerp(x1, xl, u), y: piso * u + Math.sin(u * PI) * 120, z: lerp(z0, z1, sm(u)), salta: u }; };
    const r = corre(T.salta - 1.6, T.salta, -1100, -400, -252);
    if (r && typeof ramiroPeleaDN === 'function') ramiroPeleaDN(put_, tt, { x: r.x, y: r.y, z: r.z, p: r.salta ? (r.salta < .75 ? 'tuck' : 'crouch') : (Math.floor(tt * 14) % 2 ? 'walk1' : 'walk0'), dir: 1, eye: 'f', rot: r.salta ? -TAU * sm(clamp(r.salta / .8)) : 0 }, {});
    const c = corre(T.saltaC - 1.6, T.saltaC, -1180, -420, -262);
    if (c && tt >= T.saltaC - 1.6) fueCopiaDN(put_, tt, c.x, c.z, { y: c.y, flip: false, ...(c.salta ? { peonza: c.salta } : { anda: 1, fase: tt / .16 }) }); }
  let CR = null;
  if (typeof calleCamionDN === 'function') CR = calleCamionDN(t, { vel: Q.VEL, frena: T.palanca, durFrena: frenaDur, charco: charcoT, ruedas: [-232, 236], cerca: t < T.palanca, items });
  else { fill('#9a968c'); items(put); flush(); }
  if (P && typeof peleaFxDN === 'function') peleaFxDN(t, P);
  postFx(t, typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.tono ? SITIOS2_DN.tono.calle : { tone: [255, 248, 236], vig: .36 });
  POS.gris = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .35)); fadeTo('#000', seg(t, S.END - .5, S.END - .04)); }

/* =====================================================================
   LA FUENTE Y EL TOQUE DE QUEDA · la plaza llena de copias grises
   Planos: el medio (las copias, las cajas que tiemblan) · el grupo (Rosa junto a la rueda, Ramiro y la Copia): «La fuente nueva…» · la llave:
   «Ábrela.», Rosa gira la rueda · la fuente: el chorro sube y las primeras copias, ¡CHOF! · más cerca: las demás · las cajas: salen los de verdad,
   «¡Se han ido!» · la plaza entera: LA LUZ OTRA VEZ y las copias nuevas · Ramiro y la Copia: «Imprime más deprisa…» · LAS BOCINAS de la
   fachada: el acople · EL BALCÓN: Don Próspero al micrófono, «Toque de queda.» · más cerca: «…Ya. Por favor. Gracias.» · la plaza: corren.
   ===================================================================== */
/* Los sitios: ROSA, en la rueda de la llave (DNV.PLAZA.llave); RAM y COPIA a su derecha; CARMEN delante. GRISES: [id, x, z, f] las que se mojan
   (se ordenan por la distancia a la fuente: así se deshacen de la más cercana a la más lejana). CAJAS: [id, x, z, x de salida, z de salida,
   etiqueta]. NUEVAS: [id, x, z] las que nacen con la luz, de izquierda a derecha (como pasa la banda). ALC: el alcalde en el balcón del
   Ayuntamiento (PZ.BAL: el suelo a 654, de z 1700 a la fachada en 1800), con su micrófono (MIC); BOC: las dos bocinas de la fachada. HUYEN: x a la
   que corren los vecinos (hacia la izquierda: la bóveda) */
const FUE_DN = { HORA: 10, ROSA: [-360, 950], RAM: [-242, 926], COPIA: [-160, 904], CARMEN: [200, 610],
  GRISES: [['prospero', -150, 1200, { sash: true }], ['rosa', 170, 820], ['teo', 380, 800], ['anselmo', -560, 620], ['carmen', 650, 900], ['teo', -900, 800]],
  CAJAS: [['prospero', 40, 700, -10, 680, 'D. PRÓSPERO (ORIGINAL)'], ['teo', 300, 690, 350, 670, 'TEO (ORIGINAL)'], ['anselmo', 480, 630, 420, 600, 'ANSELMO (ORIGINAL)']],
  NUEVAS: [['carmen', -1000, 780], ['teo', -760, 1060], ['prospero', -560, 1110], ['rosa', -150, 1260], ['anselmo', 270, 1150], ['teo', 440, 760], ['carmen', 650, 980], ['rosa', 880, 820]],
  ALC: [-40, 686, 1746], MIC: [16, 654, 1724], BOC: [[-250, 760, 1797], [250, 760, 1797]], HUYEN: -1900 };
let FUE_T_DN = null;
/* los instantes (SON_DN.DNFUENTE): llave (la rueda empieza a girar: = fuenteTopeDN abre, para que el chorro asome en SON.abre), chof [6] (cada copia:
   = grisDN moja), cajas [3], haz/hazFin, nacen [8], acople (las bocinas), corren [de, a] */
function fueTiemposDN() { if (FUE_T_DN) return FUE_T_DN; const S = DNFUENTE, r2 = fueR2DN, G = (k, d) => fueSonDN('DNFUENTE', k, d), HZ = typeof HAZ_DN !== 'undefined' ? HAZ_DN : 3.2;
  const abre = G('abre', r2(S.abre + .5)), llave = G('llave', r2(abre - .4)), chof = G('chof', [0, .53, .98, 1.53, 2.08, 2.68].map(d => r2(S.chof + d))), cajas = G('cajas', [.1, .48, .93].map(d => r2(S.aplauso + d)));
  const haz = G('haz', r2(S.haz + .1)), otra = G('otra', r2(S.otra + .1)), nacen = G('nacen', Array.from({ length: 8 }, (_, i) => r2(otra + i * .32)));
  return FUE_T_DN = { abre, llave, chof, cajas, aplauso: G('aplauso', r2(S.aplauso + .35)), haz, hazFin: G('hazFin', r2(haz + HZ)), nacen, acople: G('acople', r2(S.altavoz + .05)), corren: G('corren', [S.corren, S.END])[0] }; }
/* LA PLAZA SE VACÍA: cada vecino corre de donde está hacia la izquierda, uno detrás de otro, deprisa → { x, z, corre } */
function fueHuyeDN(t, t0, x0, z0, i) { const a = t0 + i * .16 + hsh(i, 7) * .12, v = 300 + hsh(i, 3) * 90; if (t < a) return { x: x0, z: z0, corre: false };
  const e = t - a, d = v * (e - .25 * (1 - Math.exp(-e / .25))); return { x: x0 - d, z: z0 + (hsh(i, 5) - .5) * 60 * clamp(e), corre: true }; }
function sceneFuenteDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNFUENTE, T = fueTiemposDN(), Q = FUE_DN;
  const [rsx, rsz] = Q.ROSA, [rmx, rmz] = Q.RAM, [cpx, cpz] = Q.COPIA, [kx, kz] = Q.CARMEN, FU = typeof PZ !== 'undefined' && PZ.FU ? PZ.FU : { x: 0, z: 1000 };
  /* ----- las cámaras ----- */
  const SC = typeof SITIOS_DN !== 'undefined' ? SITIOS_DN.cam : {}, sc = (n, d) => SC[n] || d, [ax, ay, az] = Q.ALC;
  const C = { plaza: sc('plaza', [0, 1000, .62, -420, 40, -900, -260]), fuente: sc('fuente', [0, 1000, .95, -250, 60, -500, -220]), llave: sc('llave', [-330, 960, 3.2, -70, 60, 200, -120]),
    grupo: [-280, 935, 2.5, -60, 90, 150, -110], medio: [-40, 800, 1.55, -130, 70, -250, -150], cajas: [255, 660, 2.1, -60, 100, 0, -110],
    dos: [-205, 915, 3.6, -40, 110, 400, -90], altavoz: [Q.BOC[1][0] - 20, Q.BOC[1][2], 5.0, -760, 20, 1250, -760], balcon: [ax + 40, az, 2.4, -(ay + 110), 40, 1150, -735],
    alcalde: [ax + 10, az, 4.2, -(ay + 60), 40, 1300, -740], huyen: [-300, 720, 2.0, -70, 60, 0, -150] };
  const P = fueCorteDN(t, [[S.A, 'medio', 1.05], [S.fuente - .1, 'grupo', 1.03], [S.abrela - .25, 'llave', 1.04], [T.abre + .35, 'fuente', 1.04], [T.chof[2] - .2, 'medio', 1.04],
    [S.aplauso - .1, 'cajas', 1.03], [S.haz - .1, 'fuente', 1.05], [S.deprisa - .12, 'dos', 1.03], [S.altavoz - .05, 'altavoz', 1.05], [S.toque - .15, 'balcon', 1.03], [S.boveda - .1, 'alcalde', 1.04],
    [S.corren - .1, 'huyen', 1.03]]);
  camSet(fueCamDN(t, P, C)); fill('#000');
  /* ----- las copias que se mojan: de la más cercana a la fuente a la más lejana, una por cada ¡CHOF! ----- */
  const dist = (x, z) => Math.hypot(x - FU.x, (z - FU.z) / .85), orden = Q.GRISES.map((g, i) => [i, dist(g[1], g[2])]).sort((a, b) => a[1] - b[1]).map(a => a[0]), mojaDe = [];
  orden.forEach((gi, j) => { mojaDe[gi] = T.chof[Math.min(j, T.chof.length - 1)]; });
  /* Rosa: mira la rueda (a su derecha) mientras la gira; luego, a Ramiro. Ramiro, a Rosa. Carmen, contenta al ver salir a los de las cajas */
  const gira = t >= T.llave - .4 && t < T.llave + 1.4, salto = gira ? Math.abs(Math.sin((t - T.llave) * 9)) * 3 : 0;
  const fR = { wide: win(t, T.abre, T.abre + 1.5) || win(t, T.haz, T.haz + 1.6) || win(t, T.acople, T.acople + 1.2), sad: win(t, S.deprisaE, S.altavoz), happy: win(t, T.aplauso, S.haz) };
  const fRam = { wide: win(t, T.abre + .2, T.abre + 1.8) || win(t, T.acople, T.acople + 1), tired: win(t, S.deprisa - .2, S.deprisaE + .4) };
  const fC = { happy: win(t, T.cajas[0], S.haz + .4), wide: win(t, T.haz + .6, T.hazFin + 1) || win(t, T.acople, T.acople + 1.4) };
  const corren = T.corren, huye = (i, x, z) => fueHuyeDN(t, corren, x, z, i), anda = H_ => H_.corre && typeof andarTP === 'function' ? andarTP(t, .13) : {};
  const alcPlaza = (() => { const t0 = S.ido + .4, t1 = S.altavoz - .6; return t < t0 ? null : fueRutaDN(t, [[t0, -10, 680], [t0 + 2.6, -460, 1240], [t1, -160, 1680]]); })();
  const items = put_ => {
    /* LA FUENTE A TOPE (la rueda la gira ella sola desde `llave`) */
    if (typeof fuenteTopeDN === 'function') fuenteTopeDN(t, put_, { abre: T.llave });
    /* los de verdad (al toque de queda, corren) */
    { const h = huye(0, rsx, rsz); fueVecDN(put_, t, 'rosa', { ...fR, ...anda(h) }, h.x, h.z, { flip: h.corre ? false : gira || win(t, T.llave, T.llave + 2.6), y: h.corre ? 0 : salto }); }
    { const h = huye(1, rmx, rmz); fueRamDN(put_, t, h.x, h.z, { flip: h.corre ? true : t < T.llave + 2.6 || t >= S.toque - .3, f: fRam, ...(h.corre ? { anda: 1 } : {}) }); }
    { const h = huye(2, cpx, cpz), moj = .6 * seg(t, T.chof[0], T.chof[0] + 2.5); fueCopiaDN(put_, t, h.x, h.z, { flip: h.corre ? true : !(t >= T.acople && t < S.corren), mojada: moj, ...(h.corre ? { anda: 1, fase: t / .14 } : {}) }); }
    { const h = huye(3, kx, kz), sb = fC.happy && !h.corre ? Math.abs(Math.sin((t - T.cajas[0]) * 7)) * 6 * (1 - seg(t, S.ido + 1, S.ido + 2)) : 0; fueVecDN(put_, t, 'carmen', { ...fC, ...anda(h) }, h.x, h.z, { flip: h.corre ? false : false, y: sb }); }
    /* las cajas de ARCHIVO con los de verdad dentro: tiemblan; en `cajas` se abren y sale cada uno de un salto (el alcalde se va al Ayuntamiento) */
    Q.CAJAS.forEach(([id, x, z, x2, z2, et], i) => { const ab = T.cajas[i] ?? T.cajas[T.cajas.length - 1], k = 1.25, cz = z - 26 * k;
      put_(cz, () => { fueCajaDN(t, x, 0, z, { dentro: t < ab, abre: ab, k, etiqueta: et, quien: id }); });
      if (t < ab + .1) return;
      if (id === 'prospero' && alcPlaza) { if (t < S.altavoz - .6) fueVecDN(put_, t, 'prospero', { sash: true, ...(alcPlaza.mueve && typeof andarTP === 'function' ? andarTP(t, .2) : {}) }, alcPlaza.x, alcPlaza.z, { flip: alcPlaza.dir < 0 }); return; }
      const u = seg(t, ab + .1, ab + .7), h = huye(4 + i, x2, z2), xx = h.corre ? h.x : lerp(x, x2, sm(u)), zz = h.corre ? h.z : lerp(z + 1, z2, sm(u)), yy = h.corre ? 0 : 34 * (1 - u) + Math.sin(u * PI) * 24;
      const f = { ...(id === 'prospero' ? { sash: true } : {}), happy: t > ab + .7 && t < S.haz + .5, wide: win(t, T.acople, T.acople + 1.2), ...anda(h) };
      fueVecDN(put_, t, id, f, xx, zz, { y: yy, flip: h.corre ? false : x2 < x }); });
    /* DON PRÓSPERO EN EL BALCÓN, al micrófono (desde un poco antes del acople) */
    if (t >= S.altavoz - .6) { if (typeof alcaldeMQ === 'function') alcaldeMQ(put_, t, { wide: win(t, S.boveda + 2.0, S.bovedaE + .2) }, ax, az, { y: ay }); else fueVecDN(put_, t, 'prospero', { sash: true }, ax, az, { y: ay });
      put_(Q.MIC[2], () => { if (typeof cncMicroCV === 'function') cncMicroCV(Q.MIC[0], ay + 6, Q.MIC[2]); }); }
    /* LAS BOCINAS de la fachada: suenan con el acople y con su voz */
    const suena = t >= T.acople && t < S.END ? Math.max(1 - clamp((t - T.acople) / 1.0) * .5, typeof hablaTP === 'function' && hablaTP('prospero', t) ? 1 : .25) : 0;
    for (const [bx, by, bz] of Q.BOC) put_(bz - 1, () => { if (typeof bocinaMN === 'function') bocinaMN(t, bx, by, bz, { suena }); });
    /* LAS COPIAS GRISES: quietas, de guardia, hasta que les llega el agua (¡CHOF!) y se quedan en un folio mojado */
    Q.GRISES.forEach(([id, x, z, f], i) => fueGrisDN(put_, t, id, f || {}, x, z, { flip: x < FU.x, moja: mojaDe[i] }));
    /* LAS NUEVAS: caen folios secos a su paso y se levantan (más que antes); al toque de queda, avanzan despacio hacia el centro */
    if (t >= T.nacen[0] - 1) Q.NUEVAS.forEach(([id, x, z], i) => { const av = seg(t, S.toque + i * .2, S.END + 2) * 160, xx = x + Math.sign(FU.x - x) * av * .6, zz = z - av * .3;
      fueGrisDN(put_, t, id, { ...(id === 'prospero' ? { sash: true } : {}), ...(av > 1 && typeof andarTP === 'function' ? andarTP(t + i * .1, .4) : {}) }, xx, zz, { flip: x < FU.x, nace: T.nacen[i] ?? T.nacen[T.nacen.length - 1] }); });
    /* ¡CHOF! sobre cada una */
    put_(-300, () => { const O = typeof onoDN === 'function' ? onoDN : typeof ono === 'function' ? (s, tt, t0, x, y, z, o) => ono(s, tt, t0, x, y, z, o.col, o.dur) : null; if (!O) return;
      Q.GRISES.forEach(([, x, z], i) => { const m = mojaDe[i]; if (t >= m && t < m + .7) O('¡CHOF!', t, m, x, 95, z - 4, { col: '#cfe8ff', dur: .7, k: 1.2, bote: true }); }); });
  };
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: Q.HORA, local: { estado: 'vacio' }, puesto: true, items });
  else if (typeof plazaMT === 'function') plazaMT(t, { dia: 'martes', items });
  /* LA LUZ DEL ESCÁNER, otra vez */
  if (t >= T.haz && t < T.hazFin + .2 && typeof hazCieloDN === 'function') hazCieloDN(t, seg(t, T.haz, T.hazFin), {});
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.plaza : { tone: [255, 250, 240], vig: .38 });
  /* las cajas de diálogo, arriba (la plaza tiene a todos abajo; el alcalde, en el balcón, se queda en su sitio) */
  POS.rosa = H; POS.ramiro = H; POS.carmen = H; POS.copia = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); fadeTo('#000', seg(t, S.END - .9, S.END - .06)); }
