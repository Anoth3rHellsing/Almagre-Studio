/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · FUERA CARETAS, VOLVERÉ, NO CONSTA y EL CARTEL (agente G)
   sceneConcursoCV (CVCNC): la Plaza Mayor a las seis, con el sol bajo. En el tablado, dieciséis Ramiros en dos filas (ocho delante y ocho en una
     grada de cajones, detrás): los catorce vecinos, Ramiro y la Copia. Severino da fe con su lupa (y los cuenta: del 1 al 16); el alcalde
     presenta y LANZA los premios: el tercero se le pega a Ramiro en la gabardina, el segundo a Fermín en la bolsa de papel y el primero le da
     a la Copia en el plástico… y le resbala hasta el suelo, como el confeti. «¡Fuera caretas!»: catorce fedoras de cartón arriba; a ella le
     pasa la barra y el pato impreso se queda sin sombrero: sigue siendo un pato gris bajo un plástico. La charanga se corta. Pipa lo dice. La
     plaza da un paso atrás (lo que ve la Copia: MIEDO en cada cara). Ramiro cruza el hueco, se pone A SU LADO y se quita el sombrero: cuatro
     frases. El alcalde, Severino y Carmen, que es la primera en volver a dar el paso: un clavel bajo el celo. Rosa aplaude sola; luego tres;
     luego toda la plaza. «Gracias, Rosa» «Carmen, hija» … «...Gracias, Carmen». Madame Dúplex, de espaldas: «Eso no lo ha copiado».
   sceneParadaCV (CVPAR): la parada del siete, a las diez de la noche, bajo los farolillos, delante del morro del autobús (sus faros los
     alumbran). «Vuelve cuando quieras»: la barra le pasa una vez, despacio, y no cambia nada: «Volveré.» Tac, tac, tac: sube; en la puerta se
     vuelve: «...Cuec» «Cuec». El siete se va por detrás de ellos: en la segunda ventanilla, una cartulina gris con un clavel. La plaza vacía.
   sceneEpilogoCV (CVEPI): la planta 100, gris y quieta. Sobre la mesa, la orden sin firmar y, al lado, un vaso de agua con el clavel: lo
     único de color de toda la escena (la sala se pasa a gris después de pintarla y la flor se repinta encima). Blas, con una funda vacía,
     junto a la plastificadora: «¿Lo plastifico?». La Copia mira el clavel y LA BARRA NO PASA. Negro en seco.
   sceneCartelCV (CVCAR): sobre el adoquín y el confeti, la fedora de Ramiro y una de cartón; entre las dos, el clavel: RAMIRO LAGOS VOLVERÁ;
     en un trozo de cinta de carrocero, a boli: «(los dos)».
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_CV, de 65_musica.js: se lee al dibujar, con guarda) y, si no
   existe, las mismas cuentas desde las marcas. Lo de otros módulos (10_patos.js, 20_carnaval.js) se llama con guarda y un dibujo de reserva.
   Prefijos: fin (lo común a las cuatro), cnc (el concurso), par (la parada), epi (el epílogo), crt (el cartel).
   ===================================================================== */
/* ---------- lo común ---------- */
/* un instante de la tabla de la música (SON_CV[escena][clave]), o el de reserva */
const finSonCV = (esc, k, def) => { const Z = typeof SON_CV !== 'undefined' && SON_CV ? SON_CV : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const finR2CV = v => Math.round(v * 100) / 100;
const finFaseCV = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const finAvanceCV = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* hacia dónde hay que volver a cada uno para que mire a `hacia` (los dos patos están dibujados mirando al otro lado) */
const finMiraCV = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
/* un botecito de `alt` cm que dura `dur` desde t0 */
const finBoteCV = (t, t0, dur, alt) => t >= t0 && t < t0 + dur ? Math.sin((t - t0) / dur * PI) * alt : 0;
/* dibujar algo h cm más arriba (lo que cae sobre el tablado, no sobre el adoquín) */
function finSobreCV(h, fn) { const cy = CAM.y; CAM.y = cy + h; try { fn(); } finally { CAM.y = cy; } }
/* la Copia, Ramiro y los disfrazados de 10_patos.js (o los de las películas anteriores) */
function finCopiaCV(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); const { confeti, clavel, apoyada, empuja, ...r } = o; for (const k of ['pose', 'poseDe']) if (r[k] === 'sinSombrero') r[k] = { p: 'stand', hat: 0 };
  return (typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, r) : copiaTN(put_, t, x, z, r)) || {}; }
function finRamiroCV(put_, t, x, z, o = {}) { if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o);
  vecTP(put_, t, 'ramiro', ramTP(t, { ...(o.sombrero === 'ala' && (o.quita ?? 1) > .5 ? { nohat: true } : {}), ...(o.f || {}), ...(o.anda ? andarTP(t, .26) : {}) }), x, z, { flip: o.flip, y: o.y }); }
function finDisfrazCV(put_, t, id, f, x, z, o = {}) { if (typeof disfrazCV === 'function') return disfrazCV(put_, t, id, f, x, z, o); const { fuera, gabardina, ...r } = o; vecTP(put_, t, id, f, x, z, r); }
/* Lina, con su paraguas rosa cerrado (o.apunta 0…1: lo levanta) */
function finLinaCV(put_, t, f, x, z, o = {}) { const mira = !!o.flip, ap = o.apunta ?? 0; vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z >= 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (mira ? 10 : -10), (o.y ?? 0) + 8 * ap, z, !mira, (mira ? 1 : -1) * lerp(.12, 1.05, ap)); if (o.after) o.after(); } }); }
/* la plaza de Carnaval de 20_carnaval.js (o la de «Roscón Royale», pelada) y su tono */
function finPlazaCV(t, o) { if (typeof plazaCV === 'function') return plazaCV(t, o); const noche = o.hora === 'noche';
  plazaRR(t, { dia: 'siete', mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: noche ? 22 : 18, night: noche ? .6 : .12, lit: noche ? .75 : .4, fx: o.fx, items: put_ => {
    if (o.bus && typeof ssBus === 'function') { const b = o.bus, [BX, BZ] = CVV.PARADA.bus, bx = b.x ?? BX; put_(BZ, () => { ssBus(t, bx, BZ, { dir: -1, door: b.puerta ?? 0, v: b.v ?? 0, lights: b.luces ?? .5, inside: b.dentro ?? .7, night: noche }); if (b.encima) b.encima(bx - SSX.busL.L / 2, -1); }); }
    if (o.items) o.items(put_, t); } }); }
const finTonoCV = hora => typeof tonoPlazaCV === 'function' ? tonoPlazaCV(hora) : hora === 'noche' ? { tone: [255, 244, 228], vig: .5 } : { tone: [255, 224, 180], vig: .5 };

/* =====================================================================
   FUERA CARETAS · la Plaza Mayor, a las seis: el concurso de disfraces
   ===================================================================== */
/* EL TABLADO (CVV.TABLADO: x ±430, z 730…870, a 60 cm): DOS FILAS AL TRESBOLILLO, como en una foto de colegio. Delante (ZF), de izquierda a
   derecha: Don Próspero (presenta, junto al micro), Pipa (su hija), Fermín, Carmen, LA COPIA, Anselmo, RAMIRO e Iván. Detrás (ZB), subidos a una
   grada de cajones de GR cm: Bruno, Nora, Mateo, Inés, Lucía, la Tetera, Tito y, en la punta, Severino (el jurado: da fe desde arriba). Entre vecinos de
   una fila, 110; entre filas, 100 de fondo y 50 de lado (112 en diagonal). F y B: [id, x, su número en la cuenta de Severino].
   RAM2: donde se pone Ramiro al cruzar: A SU LADO, a su derecha (ella mira a la plaza y al alcalde, a la izquierda: él no se pone delante).
   PUB: el público, abajo (los bajos, en el centro; los altos, a los lados y lejos del tablado, para no tapar a la fila). MIC: el micrófono */
const CNC_CV = { ZF: 758, ZB: 858, GR: 44, COP: [30, 758], RAM: [250, 758], RAM2: [146, 758], MIC: [-366, 743], NCOP: 5, NRAM: 7,
  F: [['prospero', -410, 1], ['pipa', -300, 2], ['fermin', -190, 3], ['carmen', -80, 4], ['anselmo', 140, 6], ['ivan', 360, 8]],
  B: [['bruno', -360, 9], ['nora', -250, 10], ['mateo', -140, 11], ['ines', -30, 12], ['lucia', 80, 13], ['tetera', 190, 14], ['tito', 300, 15], ['severino', 410, 16]],
  ALT: { prospero: 120, pipa: 64, fermin: 60, severino: 70, tetera: 67, tito: 72 },
  PUB: { duplex: [-400, 505], clemencia: [-520, 565], alba: [40, 590], lina: [215, 575], rosa: [400, 500], teo: [520, 560] } };
let CNC_T_CV = null;
function cncTiemposCV() { if (CNC_T_CV) return CNC_T_CV; const S = CVCNC, r2 = finR2CV, G = (k, d) => finSonCV('CVCNC', k, d), fuera = G('fuera', Math.ceil(S.fuera + .9)), palmas = G('palmas', r2(S.clavel + 1));
  return CNC_T_CV = { cuenta: r2(S.doyfe + 2.95), cada: .105, premios: G('premios', [r2(S.tercero + .1), r2(S.segundoE + .1), r2(S.premio + .1)]), falla: G('falla', r2(S.tercero + .4)), cucuac: G('cucuac', r2(S.cucuac + .05)),
    ap1: [G('aplauso1', r2(S.premio + .25)), G('aplauso1Fin', r2(S.fuera2 - .1))], fuera, scan: G('scan', [r2(fuera + .6), r2(fuera + 1.8)]), corte: G('corte', r2(fuera + 2.25)), atras: G('pasoAtras', r2(S.silencio + .8)),
    pasos: G('pasos', [r2(S.paso + .5), r2(S.paso + 1)]), sombrero: G('sombrero', r2(S.paso + 1.6)), sube: G('sube', r2(S.clavel + .1)), clavel: G('clavel', r2(S.clavel + .75)),
    solas: G('palmasSolas', [palmas, r2(palmas + .45), r2(palmas + .9)]), tres: G('palmasTres', r2(palmas + 1.35)), ap: G('aplauso', [r2(palmas + 1.8), r2(S.graciasCarmen - .3)]), final: G('final', S.nocopiado) }; }
/* las cámaras del tablado: plano sobre la tarima (el suelo de la fila de delante queda a `sy` del centro: la caja de diálogo va arriba) y plano
   desde el público (el adoquín de z 540 a `sy`: el tablado y sus filas, por encima de las cabezas) */
const cncMCV = (x, ps, sy = 200, d = 560) => cEnc(x, 770, ps, -CVV.TABLADO.alto, sy, 770 - d, -(CVV.TABLADO.alto + 90));
const cncPCV = (x, ps, sy = 330) => cEnc(x, 540, ps, 0, sy, 100, -120);
/* LA GRADA de la fila de atrás: una hilera de cajones de fruta arrimados al fondo del tablado */
function cncGradaCV() { const B = CVV.TABLADO, Q = CNC_CV, y0 = B.alto, x0 = B.x0 + 6, x1 = B.x1 - 6, z0 = Q.ZB - 24, z1 = B.z1 - 1; if (z0 - CAM.z < 40) return;
  box3({ x0, x1, y0: -(y0 + Q.GR), y1: -y0, z0, z1 }, { front: [158, 112, 70], top: [206, 164, 114], left: [120, 82, 52], right: [120, 82, 52] });
  const s = PS(z0), a = PJ(x0, -(y0 + Q.GR), z0), b = PJ(x1, -y0, z0), w = b[0] - a[0], hh = b[1] - a[1]; ctx.fillStyle = 'rgba(84,54,32,.5)'; for (const u of [.3, .66]) ctx.fillRect(a[0], a[1] + hh * u, w, Math.max(1 / U, 1.6 * s));
  ctx.fillStyle = 'rgba(70,44,26,.6)'; for (let x = x0; x <= x1 + 1; x += (x1 - x0) / 8) { const q = PJ(x, 0, z0)[0]; ctx.fillRect(q - 1.6 * s, a[1], 3.2 * s, hh); }
  ctx.fillStyle = 'rgba(40,24,20,.28)'; ctx.fillRect(a[0], b[1] - 2.4 * s, w, 2.4 * s); }
/* EL MICRÓFONO de pie del alcalde */
function cncMicroCV(x, y, z) { if (z - CAM.z < 30) return; const s = PS(z), a = PJ(x, -y, z), b = PJ(x, -(y + 62), z); ctx.fillStyle = 'rgba(40,30,30,.3)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 10 * s, 2.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(48,48,54)'; ctx.fillRect(a[0] - 8 * s, a[1] - 2.2 * s, 16 * s, 2.6 * s); ctx.fillRect(a[0] - 1.1 * s, b[1], 2.2 * s, a[1] - b[1]);
  ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(-.5); ctx.fillStyle = 'rgb(70,70,78)'; ctx.fillRect(-2.2 * s, -9 * s, 4.4 * s, 10 * s); ctx.fillStyle = 'rgb(176,180,190)'; ctx.beginPath(); ctx.arc(0, -10.5 * s, 4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(40,40,46,.5)'; ctx.fillRect(-4 * s, -11 * s, 8 * s, 1 * s); ctx.restore(); }
/* LAS BASES DEL CONCURSO, en la mano de Severino: una cuartilla (la lee con la lupa) */
function cncBasesCV(x, y, z, rot = 0) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgba(40,30,30,.25)'; ctx.fillRect(-6.4 * s, -8.4 * s, 14 * s, 18 * s);
  ctx.fillStyle = 'rgb(250,246,232)'; ctx.fillRect(-7 * s, -9 * s, 14 * s, 18 * s); ctx.fillStyle = 'rgb(176,44,56)'; ctx.fillRect(-5 * s, -7.2 * s, 10 * s, 1.8 * s); ctx.fillStyle = 'rgba(60,56,70,.7)'; for (let i = 0; i < 6; i++) ctx.fillRect(-5 * s, (-3.8 + i * 2) * s, (i === 5 ? 6 : 10) * s, .8 * s); ctx.restore(); }
/* LA CUENTA de Severino: un cartelito con su número encima de cada uno (del 1 al 16), que salta al contarlo */
function cncNumeroCV(t, T, n, x, y, z, a = 1) { const e = t - (T.cuenta + (n - 1) * T.cada); if (e < 0 || z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z) * (1 + .7 * Math.exp(-e * 12)), w = 19 * s, h = 14 * s;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(p[0], p[1] - 9 * s * Math.exp(-e * 9)); ctx.fillStyle = 'rgba(40,24,20,.35)'; ctx.fillRect(-w / 2 + s, -h / 2 + s, w, h); ctx.fillStyle = n === 16 ? 'rgb(255,226,120)' : 'rgb(252,246,228)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = 'rgb(176,44,56)'; ctx.lineWidth = Math.max(1 / U, 1.2 * s); ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(52,40,44)'; ctx.font = `700 ${11.5 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 0, .6 * s); ctx.restore(); }
/* los catorce disfrazados en el segundo t: dónde están, qué cara llevan, cuánto se han quitado la fedora */
function cncVecinosCV(t, T) { const S = CVCNC, Q = CNC_CV, Y0 = CVV.TABLADO.alto, cx = Q.COP[0], L = [];
  const pon = (id, x0, n, fila) => { const h = hsh(n, 7.7), d = x0 - cx, lado = d < 0 ? -1 : 1, ad = Math.abs(d), alc = id === 'prospero', alto = Q.ALT[id] ?? 60, yb = Y0 + (fila ? Q.GR : 0);
    /* el paso atrás (el alcalde no lo da) y la vuelta, con el aplauso */
    const tv = T.ap[0] - .15 + h * .5, at = alc ? 0 : sm(seg(t, T.atras + h * .06, T.atras + .3 + h * .06)) - sm(seg(t, tv, tv + .5));
    let x = x0 + lado * (fila ? 26 * Math.exp(-ad / 260) : 44 * Math.exp(-Math.max(0, ad - 110) / 300)) * at, z = (fila ? Q.ZB : Q.ZF) + (fila ? 5 : 40) * at, anda = false;
    /* Carmen: se aparta como todos; es la primera que vuelve a dar el paso: tres, hasta ella, con el clavel; y se queda en su sitio */
    if (id === 'carmen') { const R = rutaCB(t, [[T.atras, x0, Q.ZF], [T.atras + .35, -124, 798], [T.sube - .05, -124, 798], [T.clavel - .12, -58, 761], [T.clavel + .6, -58, 761], [T.clavel + 1.2, -84, Q.ZF]]); x = R.x; z = R.z; anda = R.mueve && t > T.sube - .1; }
    /* Anselmo: se aparta y, cuando Ramiro cruza, le deja el paso y se queda en el sitio que él deja */
    if (id === 'anselmo') { const R = rutaCB(t, [[T.atras, x0, Q.ZF], [T.atras + .35, 174, 798], [T.pasos[0] - .3, 174, 798], [T.pasos[1] + .2, 268, 798], [tv, 268, 798], [tv + .5, 256, Q.ZF + 2]]); x = R.x; z = R.z; anda = R.mueve && win(t, T.pasos[0] - .3, T.pasos[1] + .2); }
    /* el miedo llega primero a los de al lado; se les pasa con el alcalde */
    const tm = T.scan[1] - .35 + Math.min(1, ad / 440) * .7 + fila * .12, calma = S.lamiaE - .3 + h * .9, miedo = !alc && t >= tm && t < calma && !(id === 'carmen' && t >= T.sube - .4),
      contento = t < tm || t >= tv - .1 || (id === 'severino' && t >= S.megusta + .9) || (id === 'carmen' && t >= T.sube - .4) || (alc && (t < T.corte || t >= S.lamia - .1));
    /* los botes: la cuenta, las risas, el aplauso del primer premio, «fuera caretas» y el aplauso de verdad */
    let bote = finBoteCV(t, T.cuenta + (n - 1) * T.cada, .24, 5) + (alc ? 0 : finBoteCV(t, T.atras + h * .06, .3, 5));
    if (!alc && win(t, T.falla + .6, T.falla + 1.5)) bote = Math.abs(Math.sin((t - T.falla - .6) * 9 + n)) * 3 * clamp((T.falla + 1.5 - t) / .3);
    if (win(t, T.ap1[0], T.ap1[1])) bote = Math.abs(Math.sin((t - T.ap1[0]) * 10.5 + n * 1.7)) * 4 * clamp((T.ap1[1] - t) / .5);
    const tf = T.fuera + h * .09; if (win(t, tf, tf + .5)) bote = Math.sin((t - tf) / .5 * PI) * 17; else if (t >= tf + .5 && t < tm) bote = Math.abs(Math.sin((t - tf) * 11 + n)) * 3.5 * clamp((tm - t) / .3);
    if (t >= tv) bote = Math.abs(Math.sin((t - tv) * 10.5 + n * 1.7)) * 4.5 * clamp((T.ap[1] + .9 - t) / 1.4);
    if (id === 'fermin') { bote += finBoteCV(t, T.cucuac - .05, .5, 12); if (miedo) x += Math.sin(t * 37) * 1.1; }
    /* la fedora: arriba de golpe; ahí se queda mientras vitorean; cuando la charanga se corta, baja despacio hasta la mano */
    const tb = T.corte + .3 + h * .7, fu = t < tf ? 0 : t < tb ? .4 * seg(t, tf, tf + .16) : .4 + .6 * sm(seg(t, tb, tb + .9));
    /* miran al que presenta; desde el primer premio, a ella */
    const hacia = alc ? cx : t < T.premios[2] - .3 ? -900 : cx;
    L.push({ id, x, z, y: yb + bote, yb, alto, n, fila, fu, miedo, alc, flip: finMiraCV(id, x, hacia), f: { ...(alc ? { sash: true } : {}), happy: contento && !miedo, wide: miedo, ...(anda ? andarTP(t, .2) : {}) } }); };
  for (const [id, x, n] of Q.F) pon(id, x, n, 0); for (const [id, x, n] of Q.B) pon(id, x, n, 1); return L; }
/* el público, abajo: Madame Dúplex y Doña Clemencia a la izquierda; Alba y Lina en el centro; Rosa y Teo a la derecha. Rosa aplaude sola */
function cncPublicoCV(put_, t, T) { const S = CVCNC, P = CNC_CV.PUB, cx = CNC_CV.COP[0], at = sm(seg(t, T.atras + .05, T.atras + .4)) - sm(seg(t, T.ap[0] + .6, T.ap[0] + 1.3)), antes = t < T.scan[1] - .1;
  const palma = (t0, n) => t >= t0 ? Math.abs(Math.sin((t - t0) * 10.5 + n)) * 4 * clamp((T.ap[1] + .9 - t) / 1.4) : 0, ap1 = n => win(t, T.ap1[0], T.ap1[1]) ? Math.abs(Math.sin((t - T.ap1[0]) * 10.5 + n)) * 3.5 * clamp((T.ap1[1] - t) / .5) : 0,
    viva = n => win(t, T.fuera, T.scan[1] - .2) ? Math.abs(Math.sin((t - T.fuera) * 10 + n)) * 4 * clamp((T.scan[1] - .2 - t) / .3) : 0, sola = T.solas.reduce((a, c) => a + finBoteCV(t, c, .24, 4), 0);
  { const [x, z] = P.rosa; vecTP(put_, t, 'rosa', { happy: antes || t >= S.cena - .2, blush: win(t, S.cena, S.duda + 1.2) }, x, z, { flip: finMiraCV('rosa', x, cx), y: (t >= T.tres ? palma(T.tres, 1) : sola) + ap1(1) + viva(1) }); }
  { const [x0, z0] = P.lina, x = x0 + 16 * at, z = z0 - 44 * at, grita = win(t, S.esusted - .15, S.esustedE + .2);
    finLinaCV(put_, t, { wide: grita || win(t, T.scan[1] + .1, T.atras + .6), angry: win(t, T.atras + .6, S.cenaE), happy: grita || (antes && t > S.regular) || t >= T.ap[0] + 1.5 }, x, z, { flip: finMiraCV('lina', x, t < T.premios[2] ? CNC_CV.RAM[0] + 200 : cx), y: palma(T.ap[0] + .8, 2) + finBoteCV(t, S.esusted, .3, 7) + ap1(2) + finBoteCV(t, T.atras + .05, .32, 5), apunta: grita ? .8 : 0 }); }
  { const [x, z] = P.alba; albaCV(put_, t, { happy: antes || t >= T.tres - .2, wide: win(t, T.scan[1], T.atras + 1) }, x, z, { flip: finMiraCV('b48', x, cx), y: palma(T.tres + .05, 3) + ap1(3) + viva(3) }); }
  { const [x, z] = P.teo; vecTP(put_, t, 'teo', { happy: antes || t >= T.tres - .2 }, x, z, { flip: finMiraCV('teo', x, cx), y: palma(T.tres + .1, 4) + ap1(4) + viva(4) }); }
  { const [x, z] = P.duplex; duplexCV(put_, t, x, z, { flip: finMiraCV('duplex', x, cx), f: { happy: antes || t >= T.ap[0] }, y: palma(T.ap[0] + .2, 5) + ap1(5) }); }
  { const [x0, z0] = P.clemencia, x = x0 - 14 * at, z = z0 - 40 * at; vecTP(put_, t, 'clemencia', { happy: antes || t >= T.ap[0] + .4, wide: win(t, T.scan[1] + .2, S.lamiaE) }, x, z, { flip: finMiraCV('clemencia', x, cx), y: palma(T.ap[0] + .4, 6) + ap1(6) + viva(6) + finBoteCV(t, T.atras + .08, .32, 5) }); } }
function sceneConcursoCV(t) { T_TP = t; SOL.on = 0; const S = CVCNC, Q = CNC_CV, T = cncTiemposCV(), A = S.A, Y0 = CVV.TABLADO.alto, [cx, cz] = Q.COP, ZF = Q.ZF, M = cncMCV, P = cncPCV;
  /* ----- las cámaras ----- */
  const gen = cEnc(0, 1000, .62, -420, 40, -900, -260), tab = cEnc(0, 780, 1.6, -150, 0, -500, -200), tabM = M(0, 1.84, 150, 640), copC = cEnc(cx, cz, 10.6, -(Y0 + 29), 30, cz - 520, -(Y0 + 40)), dup = cEnc(-250, 520, 2.8, 0, 330, 100, -120);
  const tTab = A + 2.3, tCuenta = T.cuenta - .2, tPaso = S.paso - .15, tDuo = S.micopia - .12, tMiedo = T.atras + .45, tPub = T.solas[0] - .05, tCorto = S.piensa - .1;
  const cams = [[A, torLentoMN(gen, A, tTab, 1.08)], [tTab, torLentoMN(tab, tTab, S.doyfe, 1.03)], [S.doyfe - .13, torLentoMN(M(215, 2.5), S.doyfe, tCuenta, 1.04)], [tCuenta, torLentoMN(tabM, tCuenta, S.tercer, 1.03)],
    [S.tercer - .13, M(-215, 2.5)], [T.premios[0] - .19, torLentoMN(M(268, 4.4), S.tercero, S.esusted, 1.04)], [S.esusted - .12, torLentoMN(P(300, 3.0), S.esusted, S.regularE, 1.04)],
    [S.segundo - .14, torLentoMN(M(-215, 2.5), S.segundo, S.premio, 1.04)], [T.premios[2] - .24, torLentoMN(M(30, 3.0), S.premio, S.fuera2, 1.06)], [S.fuera2 - .13, torLentoMN(M(-215, 2.5), S.fuera2, S.fuera2E, 1.04)],
    [T.fuera - 1.25, torLentoMN(tabM, T.fuera - 1.25, T.fuera + .55, 1.03)], [T.scan[0] - .08, torLentoMN(M(30, 4.8, 215), T.scan[0], S.noselo, 1.07)], [S.noselo - .13, torLentoMN(M(-392, 5.6), S.noselo, S.noseloE, 1.03)], [S.noes - .14, torLentoMN(M(-135, 2.6), S.noes, S.noesE, 1.04)],
    [S.silencio - .14, tab], [tMiedo - .25, torLentoMN(tabM, tMiedo - .25, S.ladeRejilla, 1.03)], [S.ladeRejilla - .06, torLentoMN(M(165, 3.0), S.ladeRejilla, S.ladeRejillaE, 1.04)], [S.quienes - .13, torLentoMN(M(-215, 2.5), S.quienes, S.quienesE, 1.05)], [S.quienesC - .13, torLentoMN(M(30, 3.2), S.quienesC, S.paso, 1.06)],
    [tPaso, torLentoMN(M(140, 3.0), tPaso, tDuo, 1.04)], [tDuo, torLentoMN(M(88, 3.6), tDuo, S.devisita, 1.03)], [S.devisita - .2, torLentoMN(M(84, 5.8, 215), S.devisita - .2, S.cenaE, 1.08)],
    [S.duda - .2, tab], [S.amable - .13, torLentoMN(M(-400, 3.6), S.amable, S.amableE, 1.04)], [S.lamia - .14, torLentoMN(M(-215, 2.5), S.lamia, S.lamiaE, 1.04)], [S.nopone - .14, torLentoMN(M(330, 3.6), S.nopone, S.noponeE, 1.05)], [S.megusta - .16, torLentoMN(M(195, 2.9), S.megusta, S.clavel, 1.04)],
    [S.clavel - .16, torLentoMN(M(-46, 3.8), S.clavel, tPub, 1.04)], [tPub, torLentoMN(P(280, 2.9), tPub, S.graciasRosa, 1.03)], [S.graciasRosa - .05, torLentoMN(M(30, 3.3), S.graciasRosa, S.graciasRosaE, 1.04)],
    [S.carmen - .16, torLentoMN(M(26, 4.6, 210), S.carmen, S.carmenE, 1.03)], [tCorto, torLentoMN(copC, tCorto, S.graciasCarmenE, 1.05)], [S.nocopiado - .16, torLentoMN(dup, S.nocopiado, S.END, 1.04)]];
  camSet(planoTP(t, cams)); fill('#000'); const conPub = CAM.z <= 100, V = cncVecinosCV(t, T), porId = {}; for (const v of V) porId[v.id] = v;
  /* Ramiro: en su sitio; cruza el hueco (dos pasos sobre la madera) y se quita el sombrero. Desde el plano del paso lleva ya el dibujo de cuac-fu */
  const w = sm(seg(t, T.pasos[0] - .2, T.pasos[1] + .45)), rx = lerp(Q.RAM[0], Q.RAM2[0], w), rAnda = w > .01 && w < .99, rQuita = seg(t, T.sombrero - .12, T.sombrero + .5), miraRosa = win(t, S.yosiE + .03, S.cena - .03),
    ry = Y0 + finBoteCV(t, T.cuenta + (Q.NRAM - 1) * T.cada, .24, 5), rF = { angry: win(t, T.falla - .05, S.regularE + .3), sad: win(t, S.yosi + 1.25, S.cena - .05) };
  /* la Copia: quieta. La barra le quita el sombrero al pato impreso; el confeti le resbala; el clavel se queda */
  const conf = t < T.ap1[0] ? .3 : t < T.atras ? lerp(.3, .8, seg(t, T.ap1[0], T.ap1[0] + 1)) : t < T.ap[0] ? lerp(.8, .25, seg(t, T.atras, S.paso)) : lerp(.25, .7, seg(t, T.ap[0], T.ap[0] + 1.5)),
    cPose = t < T.scan[0] ? {} : t < T.scan[1] ? { poseDe: null, pose: 'sinSombrero', scan: seg(t, T.scan[0], T.scan[1]) } : { pose: 'sinSombrero' }, cClavel = seg(t, T.clavel - .1, T.clavel + .25);
  /* los premios: [n, cuándo lo enseña, cuándo llega, a quién] */
  const mano = [Q.F[0][1] + 40, Y0 + 92, ZF - 4], fer = porId.fermin, premios = [[3, S.tercer - .35, T.premios[0], [rx - 9, ry + 17, ZF - 3]], [2, S.segundo - .25, T.premios[1], [fer.x - 1, fer.y + 21, fer.z - 3]], [1, S.primero - .25, T.premios[2], [cx + 8, Y0 + 30, cz - 3]]];
  const charanga = t < T.corte ? 1 : t < T.ap[0] ? .1 : 1, confeti = t < T.corte ? .6 : t < T.ap[0] ? .1 : .9;
  finPlazaCV(t, { hora: 'tarde', tablado: true, bus: null, charanga, confeti, gente: 0, items: put_ => {
    put_(866, cncGradaCV); put_(Q.MIC[1], () => cncMicroCV(Q.MIC[0], Y0, Q.MIC[1]));
    /* los catorce */
    for (const v of V) { const esSev = v.id === 'severino', esCar = v.id === 'carmen';
      finDisfrazCV(put_, t, v.id, v.f, v.x, v.z, { y: v.y, flip: v.flip, fuera: v.fu, ...(v.id === 'fermin' ? { gabardina: true } : {}), after: () => {
        /* Severino: la lupa (da fe mirando la fila; lee las bases del concurso) */
        if (esSev) { const mira = win(t, S.doyfe - .3, S.doyfeE + .2), lee = win(t, S.nopone - .4, S.megusta + .8), d = v.flip ? 1 : -1;
          if (lee) cncBasesCV(v.x + d * 30, v.y + 40, v.z - 2, d * .12); if (typeof canLupaSV === 'function') { if (mira) canLupaSV(v.x + d * (24 + 5 * Math.sin((t - S.doyfe) * 2.4)), v.y + 50, v.z - 3, 1.15, d > 0 ? 2.2 : .9); else if (lee) canLupaSV(v.x + d * (27 + 3 * Math.sin(t * 2.2)), v.y + 42, v.z - 3, 1.05, d > 0 ? 2.3 : .8); else canLupaSV(v.x - d * 26, v.y + 26, v.z - 2, .9, 1.2); } }
        /* Carmen, la de las flores: lleva un clavel desde el principio; lo levanta y se lo sujeta bajo el celo */
        if (esCar && typeof clavelCV === 'function') { const sube = sm(seg(t, T.sube + .25, T.clavel - .06)), a = 1 - seg(t, T.clavel - .1, T.clavel + .02), d = v.flip ? 1 : -1; if (a > 0) clavelCV(lerp(v.x + d * 23, cx - 20, sube), lerp(v.y + 24, Y0 + 47, sube), v.z - 2, { rot: d * lerp(.35, .12, sube), k: .95, a }); } } }); }
    /* Ramiro y la Copia */
    finRamiroCV(put_, t, rx, ZF, { y: ry, flip: !miraRosa, f: rF, anda: rAnda, ...(t >= tPaso ? { sombrero: 'ala', quita: rQuita } : {}) });
    finCopiaCV(put_, t, cx, cz, { y: Y0, ...cPose, confeti: conf, clavel: cClavel });
    /* los premios: en la mano del alcalde; por el aire; pegado… o resbalando por el plástico hasta el suelo */
    if (typeof premioCV === 'function') for (const [n, t0, tl, D] of premios) { if (t < t0) continue; const tt = tl - .36; let p, rot = 0, k = .8, a = 1;
      if (t < tt) p = [mano[0], mano[1] + Math.sin(t * 5) * 2 + 10 * (1 - sm(seg(t, t0, t0 + .25))), mano[2]];
      else if (t < tl) { const u = (t - tt) / .36; p = [lerp(mano[0], D[0], u), lerp(mano[1], D[1], u) + Math.sin(u * PI) * 70, lerp(mano[2], D[2], u)]; rot = u * TAU * 2; }
      else if (n === 1) { const e = t - tl, u = seg(t, tl + .55, tl + 1.15), c = u * u; p = [D[0] + 12 * c, lerp(D[1], Y0 + 5.2, c), D[2] - 2 * c]; rot = .15 * Math.sin(e * 30) * Math.exp(-e * 9) + 1.1 * c; }
      else { p = D; rot = (n === 3 ? -.12 : .1) + .3 * Math.sin((t - tl) * 30) * Math.exp(-(t - tl) * 8); k = .72; if (n === 3) a = 1 - seg(rQuita, .25, .45); }
      put_(p[2] - .1, () => premioCV(p[0], p[1], p[2], { n, k, rot, a })); }
    if (conPub) cncPublicoCV(put_, t, T);
    /* lo que salta: los números de la cuenta, los golpes y el confeti */
    put_(-300, () => { const fin = T.cuenta + 16 * T.cada + 1.1;
      if (win(t, T.cuenta - .1, fin)) { const a = clamp((fin - t) / .3); for (const v of V) cncNumeroCV(t, T, v.n, v.x, v.y + Math.min(v.alto, 70) + 24, v.z, a); cncNumeroCV(t, T, Q.NCOP, cx, Y0 + 70, cz, a); cncNumeroCV(t, T, Q.NRAM, rx, ry + 60, ZF, a); }
      for (const [n, , tl, D] of premios) if (t >= tl && t < tl + .45) ono('¡chin!', t, tl, D[0] + 30, D[1] + 36, D[2] - 6, '#ffe08a', .45);
      if (t >= T.premios[2] + 1.15 && t < T.premios[2] + 1.5) ono('tic', t, T.premios[2] + 1.15, cx + 52, Y0 + 12, cz - 6, '#eef2ff', .35);
      if (t >= T.cucuac && t < T.cucuac + .6) ono('¡CU-CUAC!', t, T.cucuac, fer.x - 30, fer.yb + 96, fer.z - 6, '#ffe08a', .6);
      T.pasos.forEach((c, i) => { if (t >= c && t < c + .32) ono('toc', t, c, lerp(Q.RAM[0], Q.RAM2[0], .3 + i * .5) + 30, Y0 + 6, ZF - 6, '#f0dcc0', .32); });
      /* las palmas: Rosa, sola; luego tres; luego todos */
      if (conPub) { const [ox, oz] = Q.PUB.rosa; T.solas.forEach(c => { if (t >= c && t < c + .32) ono('¡plas!', t, c, ox - 40, 112, oz - 6, '#fff3c4', .32); }); if (t >= T.tres && t < T.tres + .34) for (const k of ['teo', 'alba']) ono('¡plas!', t, T.tres, Q.PUB[k][0] - 20, k === 'teo' ? 112 : 72, Q.PUB[k][1] - 6, '#fff3c4', .34); }
      if (t >= T.ap[0] && t < T.ap[1]) for (let k = 0; k < 7; k++) { const c = T.ap[0] + .05 + k * .42; if (t >= c && t < c + .34) { const v = V[(k * 5 + 2) % V.length]; ono('¡plas!', t, c, v.x + 16, v.yb + v.alto + 22, v.z - 6, '#fff3c4', .34); } }
      if (typeof confetiCV === 'function') finSobreCV(Y0, () => { const tira = (c, id, k) => { const v = porId[id]; confetiCV(t, v.x, 66 + (v.fila ? Q.GR : 0), v.z - 2, { t0: c, n: 30, dir: Math.sign(cx - v.x) * .6, seed: k, dur: 5 }); };
        tira(T.ap1[0] + .1, 'carmen', 1); tira(T.ap1[0] + .5, 'anselmo', 2); tira(T.ap1[0] + 1.1, 'ines', 3); tira(T.fuera + .1, 'pipa', 4); tira(T.fuera + .15, 'lucia', 5); tira(T.fuera + .3, 'tito', 6); tira(T.fuera + .25, 'bruno', 7);
        tira(T.ap[0] + .1, 'ines', 8); tira(T.ap[0] + .5, 'fermin', 9); tira(T.ap[0] + .9, 'lucia', 10); tira(T.ap[0] + 1.5, 'anselmo', 11); tira(T.ap[0] + 2.4, 'mateo', 12); tira(T.ap[0] + 3.3, 'ivan', 13); tira(T.ap[0] + 4.4, 'pipa', 14); }); });
  }, fx: () => {} });
  postFx(t, finTonoCV('tarde'));
  /* LO QUE VE LA COPIA: en cada cara, MIEDO (en la de Ramiro, no; en las de Rosa, Alba, Teo y Madame Dúplex, tampoco) */
  if (typeof visionCV === 'function' && typeof cajaVisionCV === 'function') {
    if (t >= tMiedo - .2 && t < S.ladeRejilla - .06) { const C = V.filter(v => !v.alc).map(v => [v.id, v.x, v.z, v.y, Math.abs(v.x - cx) + v.fila * 60]).concat(conPub ? [['lina', Q.PUB.lina[0] + 16, Q.PUB.lina[1] - 44, 0, 300], ['clemencia', Q.PUB.clemencia[0] - 14, Q.PUB.clemencia[1] - 40, 0, 520]] : []).sort((a, b) => a[4] - b[4]);
      visionCV(t, { a: clamp((t - (tMiedo - .2)) / .2), gris: .42, cajas: C.map(([id, x, z, y], i) => cajaVisionCV(id, x, z, { y, cara: true, txt: 'MIEDO', t0: tMiedo + i * .05, centro: true, px: 26 })) }); }
    if (t >= tPub && t < S.graciasRosa - .05) visionCV(t, { a: clamp((t - tPub) / .15), gris: .14, pie: .2, lineas: [[T.solas[0] + .1, 'APLAUSO'], [T.solas[1] + .2, 'DESTINATARIO: COPIA'], [T.tres - .1, 'PRECEDENTE: NO CONSTA']] }); }
  if (t >= tCorto && t < S.nocopiado - .16) POS.copia = 0;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - .75, S.END - .08)); }

/* =====================================================================
   VOLVERÉ · la parada del siete, a las diez de la noche
   ===================================================================== */
/* delante del morro del autobús (que mira a la izquierda: sus faros los alumbran), de izquierda a derecha: Madame Dúplex, Lina, Rosa, Ramiro
   y la Copia, junto a la puerta. VENT: la ventanilla en la que se queda (la segunda: x0 + 185…295, de 190 a 270 de alto) */
const PAR_CV = { DUP: [365, 688], LIN: [505, 690], ROS: [640, 682], RAM: [765, 690], COP: [880, 690], VENT: 240 };
let PAR_T_CV = null;
function parTiemposCV() { if (PAR_T_CV) return PAR_T_CV; const S = CVPAR, r2 = finR2CV, G = (k, d) => finSonCV('CVPAR', k, d), q = finSonCV(null, 'tac', .6), L = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, [BX, BZ] = CVV.PARADA.bus, x0 = BX - L / 2;
  return PAR_T_CV = { L, x0, DX: x0 + 86, elige: G('elige', [r2(S.elige + .35), r2(S.elige + 2.45)]), tacs: G('tacs', [r2(S.sube + .25), r2(S.sube + .25 + q), r2(S.sube + .25 + 2 * q)]), vuelve: G('vuelve', r2(S.sube + 2.2)),
    puerta: G('puerta', r2(S.sale + .15)), sale: G('sale', r2(S.sale + .95)), cuac: G('cuac', r2(S.cuac + .35)) }; }
/* la Copia en la parada: junto a Ramiro; tac: al pie de la puerta; tac: sube el escalón; tac: en la puerta; se vuelve; y, antes de que cierre, entra */
function parCopiaCV(t, T) { const Q = PAR_CV, [BX, BZ] = CVV.PARADA.bus, fase = finFaseCV(t, T.tacs), av = finAvanceCV(fase), pie = [T.DX - 24, BZ - 9], tEntra = T.puerta - .7;
  if (t >= tEntra + .4) return { dentro: true };
  if (av <= 0) return { x: Q.COP[0], z: Q.COP[1], y: 0, flip: true };
  if (av < 1) return { x: lerp(Q.COP[0], pie[0], av), z: lerp(Q.COP[1], pie[1], av), y: 0, flip: false, anda: 1, fase };
  if (av < 2) { const u = av - 1; return { x: lerp(pie[0], T.DX, u), z: lerp(pie[1], BZ - 2, u), y: 42 * sm(u) + Math.sin(u * PI) * 5, flip: false, anda: 1, fase, enPuerta: u > .45 }; }
  const g = seg(t, T.vuelve - .06, T.vuelve + .3), e = seg(t, tEntra, tEntra + .4);
  return { x: T.DX + 4 * Math.min(1, av - 2) + 30 * e, z: BZ - 2, y: 42, enPuerta: true, flip: e > 0 ? false : g >= .4, ...(av < 3 ? { anda: 1, fase } : g > 0 && g < 1 ? { anda: 1, fase: g } : e > 0 ? { anda: 1, fase: e } : {}) }; }
const parMCV = (x, ps, sy = 170, h = 40, d = 520) => cEnc(x, 690, ps, -h, sy, 690 - d, -(h + 46));
function sceneParadaCV(t) { T_TP = t; SOL.on = 0; const S = CVPAR, Q = PAR_CV, T = parTiemposCV(), A = S.A, [BX, BZ] = CVV.PARADA.bus, M = parMCV, [dx, dz] = Q.DUP, [lx, lz] = Q.LIN, [ox, oz] = Q.ROS, [rx, rz] = Q.RAM;
  const cop = parCopiaCV(t, T);
  /* el siete: espera con la puerta abierta y el motor en marcha; cierra; se va hacia la izquierda, por detrás de ellos */
  const u = seg(t, T.sale, T.sale + 5.4), busX = BX - 3000 * u * u * (.4 + .6 * u), x0 = busX - T.L / 2, door = 1 - sm(seg(t, T.puerta - .1, T.puerta + .4)), hayBus = u < 1, busV = u > 0 ? -520 * Math.min(1, u * 4) : 0, vx = x0 + Q.VENT;
  /* ----- las cámaras ----- */
  const gen = cEnc(700, 690, 1.45, -70, 70, 60, -150), fin = cEnc(640, 700, 1.15, -100, 60, -140, -210), copC = cEnc(Q.COP[0], Q.COP[1], 10, -29, 30, Q.COP[1] - 520, -42), puerta = cEnc(888, 700, 4.3, -52, 120, 180, -96);
  const tVent = T.sale + .75, tVent2 = S.orden - .16, vent = t2 => { const uu = seg(t2, T.sale, T.sale + 5.4), xb = BX - 3000 * uu * uu * (.4 + .6 * uu) - T.L / 2 + Q.VENT; return cEnc(xb + lerp(-70, 30, seg(t2, tVent, tVent2)), BZ, 4.4, -226, 0, BZ - 560, -210); };
  const cams = [[A, torLentoMN(gen, A, S.ceniza, 1.07)], [S.ceniza - .13, torLentoMN(M(762, 3.7), S.ceniza, S.vuelvesoloE, 1.05)], [S.cuandoquieras - .14, torLentoMN(M(824, 5.8), S.cuandoquieras, S.elige, 1.03)], [S.elige - .14, torLentoMN(copC, S.elige, S.volvereE, 1.06)],
    [S.hoy - .14, torLentoMN(M(432, 5), S.hoy, S.hoyE, 1.03)], [S.semanas - .14, torLentoMN(M(824, 5.8), S.semanas, S.semanasE, 1.03)], [S.elegido - .14, torLentoMN(M(326, 6.2, 250), S.elegido, S.elegidoE, 1.05)],
    [S.sube - .13, torLentoMN(M(880, 3.0), S.sube, S.cuec, 1.04)], [S.cuec - .13, torLentoMN(puerta, S.cuec, S.cuecRE, 1.05)], [S.mal - .14, torLentoMN(M(635, 4.0), S.mal, S.comoellaE, 1.04)],
    [S.sale - .15, torLentoMN(M(760, 2.0, 190), S.sale, tVent, 1.03)], [tVent, vent], [tVent2, torLentoMN(M(652, 3.6), tVent2, S.mirarE, 1.05)], [S.invierno - .14, torLentoMN(M(702, 5.5), S.invierno, S.havueltoE, 1.07)], [S.havueltoE + .12, torLentoMN(fin, S.havueltoE, S.END, 1.05)]];
  camSet(planoTP(t, cams)); fill('#000');
  /* hacia dónde miran: a ella; al autobús mientras pasa; y luego, entre ellos */
  const ida = t >= T.sale + .3 && t < T.sale + 3.6, tras = t >= T.sale + 3.6, hacia = cop.dentro ? vx : cop.x, mira = (id, x, luego) => finMiraCV(id, x, tras ? luego : hacia);
  const ventana = (xa, dir) => { if (!cop.dentro || BZ - CAM.z < 30) return; const wx = xa + Q.VENT, bob = busV ? Math.sin(t * 9) * .8 : 0, a = PJ(wx - 55, -270 + bob, BZ - 1), b = PJ(wx + 55, -190 + bob, BZ - 1);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.fillStyle = 'rgba(255,226,170,.3)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    finCopiaCV((z, f) => f(), t, wx + 6, BZ - 1.2, { y: 195 + bob, flip: true, shadow: false, brillo: false, clavel: 1 }); ctx.restore(); T0(); ctx.fillStyle = 'rgba(200,220,255,.1)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); };
  finPlazaCV(t, { hora: 'noche', night: .54, gente: 0, bus: hayBus ? { x: busX, puerta: door, luces: .28, dentro: .8, v: busV, encima: ventana } : null, items: put_ => {
    duplexCV(put_, t, dx, dz, { flip: mira('duplex', dx, dx - 500) });
    finLinaCV(put_, t, { wide: win(t, S.mal - .2, S.malE + .2), happy: t >= S.mirarE }, lx, lz, { flip: mira('lina', lx, rx) });
    vecTP(put_, t, 'rosa', { happy: win(t, S.vuelvesolo - .1, S.elige) || t >= S.invierno - .3, blush: t >= S.havuelto }, ox, oz, { flip: mira('rosa', ox, rx) });
    finRamiroCV(put_, t, rx, rz, { flip: finMiraCV('ramiro', rx, tras ? (t >= S.invierno - .4 ? ox : lx) : hacia), f: { sad: win(t, T.sale, S.orden) } });
    /* la Copia: en la acera; en la puerta (recortada por su hueco); dentro, en la ventanilla (la pinta el autobús) */
    if (!cop.dentro) { const co = { y: cop.y, flip: cop.flip, anda: cop.anda, fase: cop.fase, clavel: 1, ...(win(t, T.elige[0], T.elige[1] + .02) ? { poseDe: 'stand', pose: 'stand', scan: seg(t, T.elige[0], T.elige[1]) } : {}) };
      if (cop.enPuerta) put_(BZ - 1, () => { const a = PJ(T.DX - 30, -268, BZ - 1), b = PJ(T.DX + 30, -40, BZ - 1); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1] - 40 * PS(BZ), b[0] - a[0], b[1] - a[1] + 40 * PS(BZ)); ctx.clip(); finCopiaCV((z, f) => f(), t, cop.x, cop.z, { ...co, shadow: false }); ctx.restore(); T0(); });
      else finCopiaCV(put_, t, cop.x, cop.z, co); }
    put_(-300, () => { T.tacs.forEach((c, k) => { if (t >= c && t < c + .4) ono('tac', t, c, [900, T.DX - 70, T.DX - 62][k], [8, 12, 56][k], BZ - 30, '#c8cee0', .4); });
      if (t >= T.vuelve && t < T.vuelve + .35) ono('tac', t, T.vuelve, T.DX - 62, 60, BZ - 30, '#c8cee0', .35);
      if (t >= T.puerta && t < T.puerta + .5) ono('pssh', t, T.puerta, T.DX - 70, 150, BZ - 30, '#d8e0f0', .5); });
  }, fx: () => {
    /* la luz: los faros del siete y la puerta abierta, sobre los cinco; cuando se va, la de los farolillos */
    const p = PJ(620, -40, 690), s = PS(690), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(560, 360 * s), '255,226,170', .15 * k);
    if (hayBus && door > .05) { const q = PJ(T.DX + x0 - (BX - T.L / 2), -60, BZ - 30); LGT(q[0], q[1], Math.min(300, 150 * s), '255,220,160', .2 * door * k); } } });
  postFx(t, finTonoCV('noche'));
  if (t >= S.elige - .14 && t < S.hoy - .14) POS.copia = 0;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - 1.1, S.END - .12)); }

/* =====================================================================
   NO CONSTA · la planta 100 de la Torre, pasada la medianoche
   ===================================================================== */
/* COP, la Copia, a la derecha de la mesa, vuelta hacia ella; BLAS y la plastificadora de tarjetas, a la izquierda; SILLA, la de Dirección, detrás
   (vacía: nunca se sienta; Blas y la máquina van por delante de la silla del Club de (240, 600), que los taparía); ORD y VASO: la orden sin firmar y el vaso con el clavel, sobre la mesa (respecto a su centro) */
const EPI_CV = { COP: [612, 742], BLAS: [322, 585], PLAS: [214, 562], SILLA: [655, 876], ORD: [-20, -44], VASO: [62, -52] };
/* todo a gris de fotocopia (un relleno en `saturation`: nunca ctx.filter) */
function epiGrisCV(a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sceneEpilogoCV(t) { T_TP = t; SOL.on = 0; const S = CVEPI, Q = EPI_CV, A = S.A, M = CLB.MESA, top = -M.top, [cx, cz] = Q.COP, [bx, bz] = Q.BLAS, [px, pz] = Q.PLAS, [sx, sz] = Q.SILLA, ox = M.x + Q.ORD[0], oz = M.z + Q.ORD[1], vx = M.x + Q.VASO[0], vz = M.z + Q.VASO[1];
  const noScan = finSonCV('CVEPI', 'noScan', finR2CV(S.no + .9)), corte = finSonCV('CVEPI', 'corte', finR2CV(S.noconstaE + .6)), V = typeof FIN_SV !== 'undefined' ? FIN_SV.V : { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 };
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); if (t >= corte) { fill('#000'); for (const k of ['blas', 'copia', 'megafonia']) POS[k] = H; return; }
  /* ----- las cámaras ----- */
  const mx = M.x + 22, mz = M.z - 48, gen = cEnc(410, 760, 1.4, -92, 60, 168, -150), mesa = cEncXCB(mx, mz, 7.2, M.top, 40, mx, mz - 205, M.top - 230), mesa2 = cEncXCB(mx + 4, mz, 7.8, M.top, 40, mx + 4, mz - 205, M.top - 230),
    blasC = cEncXCB(330, 590, 5.0, -30, 170, 330, 190, -64), copC = cEncXCB(535, 730, 5.4, -58, 90, 535, 330, -88), tres = cEncXCB(380, 720, 3.2, -38, 150, 380, 170, -82);
  const tMesa = S.cien + 1.9, cams = [[A, torLentoMN(gen, A, tMesa, 1.07)], [tMesa, torLentoMN(mesa, tMesa, S.plastifico, 1.07)], [S.plastifico - .15, torLentoMN(blasC, S.plastifico, S.no, 1.04)], [S.no - .1, torLentoMN(copC, S.no, S.mustio, 1.06)],
    [S.mustio - .15, torLentoMN(tres, S.mustio, S.noconsta, 1.08)], [S.noconsta - .12, torLentoMN(mesa2, S.noconsta, corte, 1.05)]];
  camSet(planoTP(t, cams)); fill('#000');
  /* Blas: enseña la funda («¿Lo plastifico?»); espera; la baja. Al final mira hacia arriba, a la megafonía */
  const sube = sm(seg(t, S.plastifico - .35, S.plastifico + .05)) - sm(seg(t, noScan + 1.5, noScan + 2.3)), bF = { sad: win(t, S.mustio - .2, S.porque - .2), wide: win(t, S.porque - .2, S.porqueE + .3) || t >= S.quees - .2, blink: blinkAt(t, 5) };
  const vaso = () => { if (typeof vasoClavelCV === 'function') vasoClavelCV(vx, top, vz, {}); else if (typeof clavelCV === 'function') clavelCV(vx, top, vz, {}); };
  drawClubCB(t, { lamp: 1, barra: .5, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); }); if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
    put_(sz + 4, () => { if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: -.5, dir: 1 }); });
    /* sobre la mesa: la orden, sin firmar, y el vaso con el clavel */
    put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(ox, top, oz, 1.6, { rot: .08, brillo: false }); });
    put_(M.z - M.r - 1.2, vaso);
    put_(pz - 15, () => { if (typeof plastiTarjetasTN === 'function') plastiTarjetasTN(t, px, pz, { piloto: 'verde' }); });
    blasCV(put_, t, bF, bx, bz, { flip: true, after: () => { if (typeof fundaTN === 'function' && bz - CAM.z > 30) fundaTN(bx + 27 + 5 * sube, 22 + 30 * sube, bz - 3, 13, 18, { rot: .5 - .42 * sube, brillo: false, sombra: 0 }); } });
    finCopiaCV(put_, t, cx, cz, { flip: true, brillo: false });
  }, fx: () => {
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 30 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .2 * k); const c = PJ(cx - 4, -30, cz), sc = PS(cz); LGT(c[0], c[1], Math.min(300, 62 * sc), '210,220,255', .3 * Math.min(1, 2.4 / sc));
      const b = PJ(bx, -28, bz), sb = PS(bz); LGT(b[0], b[1], Math.min(280, 74 * sb), '255,236,200', .46 * Math.min(1, 2.4 / sb)); } } });
  postFx(t, { tone: [224, 224, 232], vig: .62 });
  /* gris y quieto, como Rejilla; y una sola cosa de color */
  epiGrisCV(.94); vaso();
  POS.megafonia = H; POS.blas = H; POS.copia = H;
  fadeTo('#000', 1 - seg(t, A + .1, A + .9)); }

/* =====================================================================
   EL CARTEL · «RAMIRO LAGOS VOLVERÁ» «(los dos)»
   ===================================================================== */
const CRTX_CV = {};
/* el suelo de la plaza de noche, visto desde arriba: adoquines, el charco de luz de un farolillo y el confeti que ha quedado (una vez) */
function crtSueloCV() { if (CRTX_CV.suelo) return CRTX_CV.suelo; const Wc = 1280, Hc = 720, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(5634); g.fillStyle = 'rgb(30,27,36)'; g.fillRect(0, 0, Wc, Hc);
  for (let j = 0, y = -6; y < Hc; j++) { const hh = 40 + r() * 10; for (let x = -40 + (j % 2) * 26 - r() * 14; x < Wc;) { const w = 40 + r() * 22, v = 44 + r() * 20; g.fillStyle = `rgb(${v + 6},${v},${v + 12})`; g.beginPath(); g.roundRect(x + 2.5, y + 2.5, w - 5, hh - 5, 10); g.fill();
      g.fillStyle = 'rgba(255,240,220,.05)'; g.fillRect(x + 6, y + 4, w - 14, 3); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x + 5, y + hh - 8, w - 10, 4); x += w; } y += hh; }
  { const gr = g.createRadialGradient(Wc * .5, Hc * .66, 30, Wc * .5, Hc * .66, Hc * .86); gr.addColorStop(0, 'rgba(255,206,130,.4)'); gr.addColorStop(.5, 'rgba(255,190,120,.12)'); gr.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, Wc, Hc); }
  const col = typeof CAR_COL_CV !== 'undefined' ? CAR_COL_CV : [[236, 90, 120], [250, 200, 70], [90, 180, 220], [120, 200, 110], [200, 120, 230], [250, 140, 40]];
  for (let i = 0; i < 520; i++) { const x = r() * Wc, y = Hc * (.3 + .7 * Math.sqrt(r())), C = col[i % 6], w = 7 + r() * 6, d = Math.hypot((x - Wc * .5) / Wc, (y - Hc * .66) / Hc), lum = clamp(1.05 - d * 1.5, .3, 1); g.save(); g.translate(x, y); g.rotate(r() * PI);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-w / 2 + 1.5, -w * .3 + 2, w, w * .6); g.fillStyle = `rgb(${C[0] * lum | 0},${C[1] * lum | 0},${C[2] * lum | 0})`; g.fillRect(-w / 2, -w * .3, w, w * .6); g.restore(); }
  { const gr = g.createRadialGradient(Wc * .5, Hc * .56, Hc * .3, Wc * .5, Hc * .56, Hc * 1.02); gr.addColorStop(0, 'rgba(8,6,14,0)'); gr.addColorStop(1, 'rgba(8,6,14,.86)'); g.fillStyle = gr; g.fillRect(0, 0, Wc, Hc); const g2 = g.createLinearGradient(0, 0, 0, Hc * .5); g2.addColorStop(0, 'rgba(8,6,14,.78)'); g2.addColorStop(1, 'rgba(8,6,14,0)'); g.fillStyle = g2; g.fillRect(0, 0, Wc, Hc * .5); }
  return CRTX_CV.suelo = c; }
/* LA FEDORA DE RAMIRO, la de verdad, en el mismo dibujo que las de cartón: fieltro oscuro, la cinta y su pellizco (una vez) */
function crtFedoraCV() { if (CRTX_CV.fedora) return CRTX_CV.fedora; const G = ['.......KKKK..KKKK.......', '......KLFFFKKFFFFK......', '.....KLFFFFFFFFFFFK.....', '.....KFFFFFFFFFFFfK.....', '.....KFFFFFFFFFFFfK.....', '.....KbbbbbbbbbbbbK.....', '.....KBbbbbbbbbbbbK.....', '.KKKKKFFFFFFFFFFFFKKKKK.', 'KLFFFFFFFFFFFFFFFFFFFffK', '.KKffffffffffffffffffKK.', '...KKKKKKKKKKKKKKKKKK...'];
  const pal0 = typeof ELENCO !== 'undefined' && ELENCO.ramiroKF && ELENCO.ramiroKF.pal ? ELENCO.ramiroKF.pal : {}, F = (pal0.F || [92, 74, 62]).map(v => Math.min(255, v * 1.25 + 18)), f = (pal0.f || [66, 52, 46]).map(v => Math.min(255, v * 1.2 + 10)), pal = { K: [22, 18, 22], F, f, L: F.map(v => Math.min(255, v + 50)), b: [34, 28, 32], B: [70, 60, 64] };
  const w = G[0].length, h = G.length, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const C = pal[G[j][i]]; if (!C) continue; const q = (j * w + i) * 4; im.data[q] = C[0]; im.data[q + 1] = C[1]; im.data[q + 2] = C[2]; im.data[q + 3] = 255; }
  g.putImageData(im, 0, 0); return CRTX_CV.fedora = c; }
LOAD_MO.push(['Barriendo el confeti de la plaza…', () => { crtSueloCV(); crtFedoraCV(); }]);
/* un puñado de confeti que salta cuando algo cae al suelo (pantalla) */
function crtSaltaCV(t, t0, x, y, n, seed) { const e = t - t0; if (e < 0 || e > 1.6) return; const k = insK(), col = typeof CAR_COL_CV !== 'undefined' ? CAR_COL_CV : [[236, 90, 120], [250, 200, 70], [90, 180, 220]];
  for (let i = 0; i < n; i++) { const an = -PI * (.1 + .8 * hsh(i, seed)), v = (160 + hsh(i, seed + 1) * 260) * k, dr = 1 - Math.exp(-e * 3), C = col[i % col.length], w = (9 + hsh(i, seed + 2) * 6) * k, px = x + Math.cos(an) * v * dr / 1.6, py = y + Math.sin(an) * v * dr / 3 + 150 * k * e * e * .5;
    ctx.save(); ctx.globalAlpha = clamp((1.6 - e) / .5); ctx.translate(px, py); ctx.rotate(e * (3 + hsh(i, seed + 3) * 5) + i); ctx.scale(1, .3 + .7 * Math.abs(Math.cos(e * 7 + i))); ctx.fillStyle = `rgb(${C[0]},${C[1]},${C[2]})`; ctx.fillRect(-w / 2, -w * .3, w, w * .6); ctx.restore(); } }
function sceneCartelCV(t) { T_TP = t; SOL.on = 0; const S = CVCAR, a = t - S.A, k = insK(), tema = finSonCV('CVCAR', 'tema', finR2CV(S.A + .1)), C = finSonCV('CVCAR', 'compases', [0, 2.4, 4.8, 7.2].map(d => finR2CV(tema + d))), tG = finSonCV('CVCAR', 'golpe', finR2CV(tema + 9.6)), [b0, b1] = finSonCV('CVCAR', 'boli', [finR2CV(tG - 1.3), finR2CV(tG - .15)]);
  const tR = C[0], tK = C[1] ?? tR + 2.4, tF = C[2] ?? tR + 4.8, tT = C[3] ?? tR + 7.2, golpe = t >= tG ? Math.exp(-(t - tG) * 9) : 0, tiembla = golpe * 5 * k * Math.cos((t - tG) * 46);
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#06050a'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(crtSueloCV(), 0, tiembla * .4, W, H);
  /* lo que cae: llega desde arriba, girando, da en el suelo y cabecea */
  const cae = t0 => { const e = clamp((t - t0 + .5) / .5), f = (1 - e) * (1 - e), g = t - t0; return [e, f, g > 0 ? Math.exp(-g * 7) * Math.sin(g * 26) : 0]; }, sombra = (x, y, w, al) => { ctx.fillStyle = `rgba(4,3,8,${.5 * al})`; ctx.beginPath(); ctx.ellipse(x, y, w * .56, w * .075, 0, 0, TAU); ctx.fill(); };
  const yS = H * .79, xR = W * .5 - 420 * k, xK = W * .5 + 420 * k, wS = 330 * k;
  /* la frase */
  { const u = clamp((t - (tF + .05)) / .22); if (u > 0) { const sc = 1 + .5 * (1 - sm(u)) * (1 - sm(u)), dy = tiembla; ctx.save(); ctx.globalAlpha = clamp(u * 3); ctx.translate(W * .5, H * .25 + dy); ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      for (const [dx, dy2, col] of [[5 * k, 6 * k, 'rgba(6,4,10,.8)'], [0, 0, 'rgb(250,240,214)']]) { ctx.fillStyle = col; ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.fillText('RAMIRO LAGOS', dx, -86 * k + dy2); ctx.font = `${230 * k}px "Bebas Neue", sans-serif`; ctx.fillText('VOLVERÁ', dx, 106 * k + dy2); }
      ctx.restore(); } }
  /* la cinta de carrocero y, a boli, «(los dos)» */
  { const u = clamp((t - (b0 - .3)) / .14); if (u > 0) { const cw = 430 * k, ch = 92 * k, eb = seg(t, b0, b1), px = 94 * k, col = typeof TINTA_MN !== 'undefined' ? TINTA_MN.boli : [38, 52, 120]; ctx.save(); ctx.translate(W * .5 + 16 * k, H * .485 + tiembla); ctx.rotate(-.045 + (1 - u) * .2); ctx.globalAlpha = u;
      ctx.fillStyle = 'rgba(4,3,8,.45)'; ctx.fillRect(-cw / 2 + 5 * k, -ch / 2 + 7 * k, cw, ch); ctx.fillStyle = 'rgb(236,224,186)'; ctx.beginPath(); ctx.moveTo(-cw / 2, -ch / 2); ctx.lineTo(cw / 2, -ch / 2); for (let i = 1; i <= 6; i++) ctx.lineTo(cw / 2 - (i % 2 ? 7 * k : 0), -ch / 2 + ch * i / 6); ctx.lineTo(-cw / 2, ch / 2); for (let i = 5; i >= 0; i--) ctx.lineTo(-cw / 2 + (i % 2 ? 7 * k : 0), -ch / 2 + ch * i / 6); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-cw / 2 + 10 * k, -ch / 2 + 6 * k, cw - 20 * k, ch * .14); ctx.fillStyle = 'rgba(150,130,90,.16)'; for (let i = 0; i < 9; i++) ctx.fillRect(-cw / 2 + cw * hsh(i, 91), -ch / 2, 2 * k, ch);
      if (t >= b0) { let fin = [0, 0]; if (typeof manoMN === 'function') { const r2 = manoMN(ctx, '(los dos)', px, eb, col); fin = [r2[1], 0]; } else { ctx.fillStyle = 'rgb(38,52,120)'; ctx.font = `700 ${px}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('(los dos)'.slice(0, Math.round(9 * eb)), 0, 0); }
        if (eb > 0 && eb < 1 && typeof urBoliSV === 'function') urBoliSV(ctx, fin[0] + px * .05, px * .12 + Math.sin(t * 38) * px * .08, .8, k * .62, { L: 620 }); }
      ctx.restore(); } }
  /* la fedora de Ramiro (a la izquierda) y la de cartón (a la derecha) */
  { const [e, f, bo] = cae(tR); if (e > 0) { const c = crtFedoraCV(), cell = Math.max(1, Math.round(wS / c.width)), w = c.width * cell, h = c.height * cell, y = yS - f * H * .9 + tiembla; sombra(xR, yS + 6 * k, w, e * e); ctx.save(); ctx.translate(xR, y); ctx.rotate(-.07 + f * .5 + bo * .09); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, -w / 2, -h, w, h); ctx.restore(); } crtSaltaCV(t, tR, xR, yS, 22, 11); }
  { const [e, f, bo] = cae(tK); if (e > 0) { const y = yS - f * H * .9 + tiembla; sombra(xK, yS + 6 * k, wS, e * e); if (typeof fedoraCartonPantCV === 'function') fedoraCartonPantCV(xK, y, wS, { rot: .09 - f * .5 - bo * .1, sem: 2 }); else { ctx.fillStyle = 'rgb(202,160,108)'; ctx.fillRect(xK - wS / 2, y - 16 * k, wS, 16 * k); ctx.fillRect(xK - wS * .28, y - 110 * k, wS * .56, 100 * k); } } crtSaltaCV(t, tK, xK, yS, 22, 23); }
  ctx.restore(); T0();
  /* el clavel, entre las dos */
  { const [e, f, bo] = cae(tF); if (e > 0 && typeof clavelPantCV === 'function') clavelPantCV(t, { x: .5 - .058, y: (yS + 26 * k - f * H * .9 + tiembla) / H, h: 330, rot: .78 + f * .9 + bo * .05, a: 1, sombra: .4 * e * e }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); crtSaltaCV(t, tF, W * .5, yS, 16, 37); ctx.restore(); T0(); }
  /* confeti que sigue cayendo, poco */
  if (typeof confetiPantCV === 'function') confetiPantCV(t, { t0: S.A - 4, gris: 0, n: 34, a: .8, k: 1.2, seed: 5 });
  /* abajo, pequeño */
  { const u = clamp((t - tT) / .8); if (u > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * .96; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = 'rgba(6,4,10,.7)'; ctx.fillRect(W * .5 - 330 * k, H * .893, 660 * k, 92 * k); ctx.fillStyle = 'rgb(250,232,190)'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.fillText('UN PATO NUNCA ES SUFICIENTE', W * .5, H * .94); ctx.font = `${24 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(206,180,140)'; ctx.fillText('ALMAGRE STUDIOS', W * .5, H * .974); ctx.restore(); T0(); } }
  if (t >= tG && t < tG + .1) fadeTo('#fff', .14 * (1 - (t - tG) / .1));
  fadeTo('#000', 1 - seg(t, S.A + .1, S.A + .55)); }
