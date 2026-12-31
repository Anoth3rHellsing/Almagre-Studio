/* =====================================================================
   SKI · CAPÍTULO 8 «La factura» · 1 HUELGA (SKHUE) y 2 LA VENTANILLA (SKMOS) · director de escenas D14
   Todo en la ventanilla de la nave (E7, ../src/32_ventanilla.js: venVentanillaSK, coordenadas de la nave: la pared en z 1650, la ventanilla
   en x 948…1072, el mostrador a 96 cm). La cámara nunca gira: cada plano es un encuadre venEncSK (cámara en un punto, mirando a +z).
   1 · HUELGA · la idea: SKI SENTADO EN EL SUELO, DE ESPALDAS A LA VENTANILLA ENCENDIDA. La ventanilla es el reloj del almacén: está abierta
       y nadie atiende. Los planos de la máscara son SIEMPRE EL MISMO (cada «Sí.» igual que el anterior: el ritmo es el chiste); la pausa
       larga se sostiene con el plano frontal de lejos (los tres pequeñitos bajo el cartel) y una sola pelusa que se asoma; «...Por favor.»
       es el único primerísimo de la máscara, con el temblor de la grieta. SKI se levanta, cobra y firma; Pliego tiembla con la lengua fuera.
   2 · LA VENTANILLA · la idea: EL MOSTRADOR ES LA FRONTERA. Ella siempre detrás del cristal (o de la puerta), él siempre fuera. Al timbre le
       contesta dos veces el mismo plano del despacho vacío; la Recolectora sale por la puerta sin pomo (blup), vuelve a entrar y aparece
       detrás del cristal; los contraplanos de SKI se ruedan DESDE DENTRO, como lo ve ella: él, cliente al otro lado del cristal.
       El rollo cruza el mostrador, cae y pasa por debajo de la cámara; desde dentro se ve irse por la nave oscura hasta perderse.
   Sitios y tiempos de continuidad: HLG_SK (abajo). Los instantes para la música y el sonido: hlgTiemposSK() (al final del archivo).
   Lo de otros (todo con guarda): E7 venVentanillaSK, venEncSK, venCamSK, VEN_V_SK · K8 papTimbreSK, papSitiosSK, papInsertoMundoSK,
   papInsertoPintaSK, papManguitosSK, papRolloSK, papFacturaRuedaSK, papTiemposSK (la grieta del bocadillo de Grímr se engancha sola) · K9 ski8SK,
   sk8BruscaSK, rec8SK, sk8PelReconoceSK, sk8PelOfendidasSK, huePelusaSK, pliegoLenguaSK, seresSK · almPolvoSK · skiEstadoSK (05_base.js).
   ===================================================================== */
const hlgTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i, u } */
function hlgPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.02, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre venEncSK (o una función (t, P) que lo da); empuje lento hasta el corte y, si sh > 0, un temblor */
function hlgCamSK(t, P, C, sh = 0) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = venCamSK(c0), k = lerp(1, P.k, sm(P.u));
  const r = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; if (sh > 0) { r.tx += Math.sin(t * 71) * sh * 1.4; r.ty += Math.cos(t * 57) * sh; } return r; }
/* la línea de DLG que se está diciendo (con su cola), si se está escribiendo y cuánto brilla Grímr (0…1) */
function hlgLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function hlgHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function hlgGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, hlgTSK(t, d.t - .1, d.t + .1) * (1 - hlgTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
function hlgVelSK(id, anim, def) { const d = typeof pasoSK === 'function' ? pasoSK(id, anim, 1) : 0; return d > 1 ? d : def; }
/* una onomatopeya en letra pixel, en un punto del mundo (x, alto, z): sube un poco y se va (como la de 50_inventario.js del cap. 5) */
function hlgOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 22)), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 180 * (o.k ?? 1))), Math.min(Math.round(H / 46 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#1a1a22'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#f4efe2'); }
  ctx.restore(); T0(); }
/* el velo de pantalla (para los insertos) y el inserto de un papel de K8 sobre el plano oscurecido */
function hlgVeloSK(a, col = '10,8,12') { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function hlgInsertoSK(que, a, o = {}) { if (typeof papInsertoPintaSK !== 'function' || a <= .01) return; hlgVeloSK(.55 * a); papInsertoPintaSK(que, { a, ...o }); }

/* =====================================================================
   LOS SITIOS DE CONTINUIDAD (coordenadas de la nave; dir 1 = mira a la derecha) · quien rueda la escena siguiente lee esto
   cap7       dónde dejó el capítulo 7 a los tres (CAI_SK.almacen): el primer cuadro de HUELGA
   ski        el asiento de la huelga (D.sitios.huelga.ski): sentado de 23,8 a 91,1 mirando a la izquierda (a Pliego); de pie en el mismo sitio hasta 131,3
   pliego     Pliego, de 23,4 hasta el final (mirando a la derecha, a SKI) · brusca: Brusca tumbada (mirando a la izquierda) de 39,7 hasta 209
   timbre     SKI tocando el timbre (mira a +x) · mostrador: SKI en la ventanilla, de cara a la Recolectora (mira a +x; se gira a Pliego en 200)
   recolectora detrás del mostrador (dir −1, k .6, sin chistera) · puerta: asomada en el hueco de la puerta (por dentro, dir 1)
   hoyo       la ratonera donde se asoma la pelusa de la pausa larga (D.bajos[3]) · pelUna / pelResto: las de la ratonera del mostrador (reconocen a
              Brusca) · pelSitio: dónde se quedan, alrededor de Brusca (la primera se sube al lomo) hasta SKMOS.ofendidas
   vamos      hacia dónde echan a andar en «...Vamos.» (la dirección, en cm: por la factura hacia la nave, en diagonal hacia la cámara y a la izquierda)
   ===================================================================== */
const HLG_SK = {
  cap7: { ski: [962, 1452], brusca: [1096, 1474], pliego: [858, 1428] },
  ski: [985, 1588], pliego: [912, 1530], brusca: [1125, 1548],
  timbre: [1024, 1604], mostrador: [966, 1590], recolectora: [1068, 1762], puerta: [806, 1706],
  hoyo: [1046, 2, 1636], pelUna: [1046, 1636], pelResto: [[1056, 1647, 1, 30], [1068, 1630, 1, 31], [1036, 1646, 2, 32]],
  pelSitio: [[1084, 1590, 1, 30], [1178, 1530, 1, 31], [1098, 1520, 2, 32]],
  vamos: { ski: [-14, -96], brusca: [-12, -90], pliego: [-16, -80] } };
/* los instantes que fija la imagen (de las marcas de 07_dialogos.js) */
const HLG_T_SK = (() => { const Hh = SKHUE, M = SKMOS; return {
  nave: [Hh.A, Hh.A + 2.2], anda: [20.95, 22.3], sienta: [Hh.sienta, Hh.cruza], pliVa: [22.0, 23.4], bruVa: [Hh.tumba, Hh.tumba + .9],
  viaje: [Hh.avisa + 1.0, Hh.avisa + 2.4], lomo: [Hh.avisa + 2.4, Hh.avisa + 2.75], gracia: [Hh.gracia, Hh.gracia + 1.8],
  levanta: [Hh.levanta, Hh.levanta + 1.0], sacude: [Hh.sacude, Hh.sacude + .8], polvo: Hh.sacude + .15, boca: [Hh.boca, Hh.boca + .84], cruz: [Hh.cliente, Hh.boca],
  firma: [Hh.firma, Hh.firma + 1.6], contrato: [Hh.firma + .3, Hh.runa + 1.8], lengua: Hh.lengua, alTimbre: [Hh.yaloseE + .15, Hh.yaloseE + .8],
  timbre: M.timbre1 - .4, timbreFin: M.timbre1 - .4 + 3.2, vuelvo: [M.cartel + .55, M.puerta - .2],
  puerta: [M.puerta, M.puerta + .9], gira: M.puerta + .25, aPuerta: [M.puerta + .5, M.puerta + 1.15], blup: [M.blup, M.blup + .45],
  vuelve: [M.mostrador, M.mostrador + .8], cierra: [M.mostrador + 1.0, M.mostrador + 1.7], giraV: M.mostrador + .35, dos: M.manguitos - .1,
  coge: [M.rollo, M.rollo + 1.4], empuja: [M.suelta - .35, M.suelta], suelta: [M.suelta, M.suelta + .45], mira: [M.cae + .4, M.factura - .2],
  pliegoGira: M.coteja - .3, vamos: [M.vamos + .45, M.END], bruVamos: M.vamos + .85, pliVamos: M.vamos + .7 }; })();
/* el camino del rollo en la vista de dentro (girada: xB = −x, zB = 1560 − z) */
const HLG_CAMINO_B_SK = (typeof VEN_V_SK !== 'undefined' && VEN_V_SK.FACTURA ? VEN_V_SK.FACTURA : [[1010, 96, 1694], [1010, 96, 1612], [1008, 40, 1596], [1004, 0, 1572], [985, 0, 1400], [930, 0, 1100], [820, 0, 700], [700, 0, 200], [655, 0, -400]]).map(p => [-p[0], p[1], 1560 - p[2]]);

/* =====================================================================
   LO QUE HACE CADA UNO EN CADA INSTANTE (función de t; los planos solo eligen cámara)
   ===================================================================== */
/* SKI → { x, z, dir, anim, t0, u, i, vista (fuera), vistaB (desde dentro), expr } */
function hlgSkiEstSK(t) { const T = HLG_T_SK, S = HLG_SK, Hh = SKHUE, M = SKMOS, ln = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  const q = (p, o) => ({ x: p[0], z: p[1], dir: -1, anim: 'reposo', t0: 0, vista: 'tres4', vistaB: p === S.timbre || p === S.mostrador ? 'tres4' : 'espalda', ...o });
  if (t < T.anda[0]) return q(S.cap7.ski, { dir: 1, vista: 'espalda', vistaB: 'tres4' });
  if (t < T.anda[1]) { const u = hlgTSK(t, T.anda[0], T.anda[1]); return q(ln(S.cap7.ski, S.ski, u), { dir: 1, vista: 'espalda', vistaB: 'tres4', anim: 'andar', t0: T.anda[0] }); }
  if (t < T.sienta[0]) return q(S.ski, {});
  if (t < T.sienta[1]) return q(S.ski, { anim: 'levanta', u: 1 - sm(hlgTSK(t, T.sienta[0], T.sienta[1])) });
  if (t < T.levanta[0]) { if (t >= T.gracia[0] && t < T.gracia[1]) return q(S.ski, { anim: 'casiRie', t0: T.gracia[0] });
    for (const [a, b, an, ciclo] of hlgGestosSK()) if (t >= a && t < b) { const n = 8, T8 = SKI_ANIM_T_34[an] || .1, k = Math.floor((t - a) / T8); return q(S.ski, { anim: an, i: k < n ? k : ciclo[Math.floor((t - a) / T8 / 1.6) % ciclo.length] }); }
    return q(S.ski, { anim: 'huelga', t0: T.sienta[1], expr: t >= Hh.piensa && t < Hh.levanta ? 'neutro' : undefined }); }
  if (t < T.levanta[1]) return q(S.ski, { anim: 'levanta', u: hlgTSK(t, T.levanta[0], T.levanta[1]) });
  if (t < T.sacude[1]) return q(S.ski, { anim: 'sacude', t0: T.sacude[0] });
  if (t < T.alTimbre[0]) {
    if (t >= T.boca[0] && t < T.boca[1]) return q(S.ski, { anim: 'bocaAbierta', t0: T.boca[0] });
    if (t >= T.firma[0] && t < T.firma[1]) return q(S.ski, { anim: 'firma', t0: T.firma[0] });
    if (t >= T.cruz[0] && t < Hh.cliente + 1.5) return q(S.ski, { anim: 'cruz', t0: T.cruz[0] });
    if (t >= Hh.cliente + 1.5 && t < Hh.clienteE + .4) { const k = Math.floor((t - Hh.cliente - 1.5) / .12); return q(S.ski, { anim: 'cobra', i: k < 6 ? k : 2 + (Math.floor(k / 1.5) % 4) }); }
    if (t >= Hh.respuesta && t < Hh.respuestaE) { const k = Math.floor((t - Hh.respuesta) / .1); return q(S.ski, { anim: 'dedoUno', i: k < 6 ? k : Math.floor((t - Hh.respuesta) / .5) % 5 === 4 ? 4 : 5 }); }
    return q(S.ski, {}); }
  if (t < T.alTimbre[1]) { const u = hlgTSK(t, T.alTimbre[0], T.alTimbre[1]); return q(ln(S.ski, S.timbre, u), { dir: 1, anim: 'andar', t0: T.alTimbre[0] }); }
  if (t < T.timbre) return q(S.timbre, { dir: 1 });
  if (t < T.timbreFin) return q(S.timbre, { dir: 1, anim: 'timbre', t0: T.timbre });
  if (t < T.gira) return q(S.timbre, { dir: 1, expr: t > M.nada2 ? 'sarcasmo' : undefined });
  if (t < T.aPuerta[0]) return q(S.timbre, { dir: -1 });
  if (t < T.aPuerta[1]) { const u = hlgTSK(t, T.aPuerta[0], T.aPuerta[1]); return q(ln(S.timbre, S.mostrador, u), { anim: 'andar', t0: T.aPuerta[0] }); }
  if (t < T.giraV) return q(S.mostrador, {});
  /* en la ventanilla, de cara a la Recolectora (desde dentro se le ve la cara); mira cómo se va la factura (de espaldas al cristal) */
  if (t < T.vamos[0]) { const mira = t >= T.mira[0] && t < T.mira[1], aPli = t >= T.pliegoGira;
    return q(S.mostrador, { dir: aPli ? -1 : 1, vistaB: 'tres4', ...(mira ? { animB: 'miraAtras', t0: T.mira[0] } : {}) }); }
  const v = hlgVelSK('ski', 'andar', 95), e = t - T.vamos[0], L = Math.hypot(...S.vamos.ski), d = Math.min(e * v, 400);
  return q([S.mostrador[0] + S.vamos.ski[0] / L * d, S.mostrador[1] + S.vamos.ski[1] / L * d], { anim: 'andar', t0: T.vamos[0] }); }
/* la huelga, un gesto por queja: [desde, hasta, animación, los cuadros en que se queda (después de los 8 primeros)] */
let HLG_GES_SK = null;
function hlgGestosSK() { const Hh = SKHUE; return HLG_GES_SK || (HLG_GES_SK = [
  [Hh.no - .05, Hh.noE + .1, 'huelgaNo', [0, 0]], [Hh.huelga + .1, Hh.huelgaE - 1.75, 'huelgaNo', [1, 2, 3, 4, 5, 6, 7, 0]], [Hh.huelgaE - 1.7, Hh.huelgaE + .1, 'golpeaSuelo', [6, 7, 7]], [Hh.tumba - .2, Hh.pelusa + 1, 'huelgaTic', [0, 1, 2, 3, 4, 5, 6, 7]],
  [Hh.pie - .05, Hh.pieE + .25, 'huelgaPie', [4, 5, 6, 7]], [Hh.casa - .05, Hh.casaE + .25, 'huelgaPulgar', [4, 5, 6, 7]], [Hh.agujero + .1, Hh.agujeroE + .25, 'huelgaAbajo', [6, 7]], [Hh.dejalo - .05, Hh.dejaloE + .2, 'huelgaHombros', [3, 4]], [Hh.pena - .05, Hh.penaE + .3, 'huelgaHombros', [3, 4, 5, 6]],
  [Hh.larga, Hh.porfavor - .1, 'huelgaTic', [0, 1, 2, 3, 4, 5, 6, 7]], [Hh.siete, Hh.sieteE - 1.0, 'huelgaMascara', [4, 5, 6, 7]], [Hh.sieteE - 1.0, Hh.sieteE + .3, 'huelgaHombros', [3, 4]]]); }
/* Pliego → { x, z, dir, anim, t0, lengua (true: contrato hasta la mano de SKI), firma } */
function hlgPliEstSK(t) { const T = HLG_T_SK, S = HLG_SK, Hh = SKHUE, M = SKMOS;
  if (t < T.pliVa[0]) return { x: S.cap7.pliego[0], z: S.cap7.pliego[1], dir: 1, anim: hlgHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  if (t < T.pliVa[1]) { const u = hlgTSK(t, T.pliVa[0], T.pliVa[1]); return { x: lerp(S.cap7.pliego[0], S.pliego[0], u), z: lerp(S.cap7.pliego[1], S.pliego[1], u), dir: 1, anim: 'saltitos', t0: T.pliVa[0] }; }
  const p = { x: S.pliego[0], z: S.pliego[1], dir: 1, anim: hlgHablaSK('pliego', t) ? 'hablar' : 'reposo', t0: 0 };
  if (t >= Hh.vinculante && t < Hh.vinculanteE) Object.assign(p, { anim: 'encantado', t0: Hh.vinculante });
  if (t >= T.lengua && t < T.firma[0]) Object.assign(p, { anim: 'tiembla', t0: T.lengua });
  if (t >= T.firma[0] && t < T.contrato[1]) Object.assign(p, { anim: 'contrato', t0: T.firma[0], lengua: true, firma: typeof papTiemposSK === 'function' ? papTiemposSK(t).contrato1.firma : hlgTSK(t, Hh.firma, Hh.firma + 1.6) });
  if (t >= T.timbre && t < T.pliegoGira && !hlgHablaSK('pliego', t)) p.anim = 'reposo';
  if (t >= T.pliVamos) { const v = hlgVelSK('pliego', 'saltitos', 68), e = t - T.pliVamos, L = Math.hypot(...S.vamos.pliego), d = Math.min(e * v, 400);
    Object.assign(p, { x: S.pliego[0] + S.vamos.pliego[0] / L * d, z: S.pliego[1] + S.vamos.pliego[1] / L * d, dir: -1, anim: 'saltitos', t0: T.pliVamos }); }
  return p; }
/* Brusca → { x, z, dir, anim, t0, pelusa (la del lomo) } */
function hlgBruEstSK(t) { const T = HLG_T_SK, S = HLG_SK, M = SKMOS;
  if (t < T.bruVa[0]) return { x: S.cap7.brusca[0], z: S.cap7.brusca[1], dir: -1, anim: 'masticar', t0: 0 };
  if (t < T.bruVa[1]) { const u = hlgTSK(t, T.bruVa[0], T.bruVa[1]); return { x: lerp(S.cap7.brusca[0], S.brusca[0], u), z: lerp(S.cap7.brusca[1], S.brusca[1], u), dir: 1, anim: 'andar', t0: T.bruVa[0] }; }
  if (t >= T.bruVamos) { const v = hlgVelSK('brusca', 'andar', 90), e = t - T.bruVamos, L = Math.hypot(...S.vamos.brusca), d = Math.min(e * v, 400);
    return { x: S.brusca[0] + S.vamos.brusca[0] / L * d, z: S.brusca[1] + S.vamos.brusca[1] / L * d, dir: -1, anim: 'andar', t0: T.bruVamos }; }
  const lomo = t >= T.lomo[1] && t < M.ofendidas;
  return { x: S.brusca[0], z: S.brusca[1], dir: -1, anim: 'tumbada', t0: T.bruVa[1], pelusa: lomo ? { tam: 1, sem: 5 } : false }; }
/* la Recolectora → null (no se ve) o { x, z, dir, k, anim, u | t0, dur, putDentro (por la puerta o detrás del cristal) } */
function hlgRecEstSK(t) { const T = HLG_T_SK, S = HLG_SK, M = SKMOS;
  if (t < T.blup[0]) return null;
  if (t < T.vuelve[1]) { const u = hlgTSK(t, T.blup[0], T.blup[1]), el = u >= 1 ? 1 : 1 - Math.cos(u * 9.5) * Math.exp(-u * 4.2), r = hlgTSK(t, T.vuelve[0], T.vuelve[1]);
    const x = lerp(S.puerta[0] - 150, S.puerta[0] - 76, el) + 190 * sm(r), k = t - T.blup[0] > .9 ? .6 : Math.round(60 * (1 + .1 * Math.sin(Math.min(1, (t - T.blup[0]) / .7) * Math.PI * 3) * Math.exp(-(t - T.blup[0]) * 3))) / 100;
    return { x, z: S.puerta[1], dir: 1, k, anim: 'reposo' }; }
  if (t < T.dos) return null;
  const p = { x: S.recolectora[0], z: S.recolectora[1], dir: -1, k: .6, anim: 'reposo' };
  if (t < M.manguitos + 1.7) return { ...p, anim: 'manguitos', t0: M.manguitos, dur: 1.6 };
  if (t >= T.coge[0] && t < T.suelta[1] + .4) { let u; if (t < T.coge[1]) u = .65 * sm(hlgTSK(t, T.coge[0], T.coge[1])); else if (t < T.empuja[0]) u = .65; else if (t < T.empuja[1]) u = lerp(.65, .86, hlgTSK(t, T.empuja[0], T.empuja[1])); else u = lerp(.86, 1, hlgTSK(t, T.suelta[0], T.suelta[1]));
    return { ...p, anim: 'rollo', u }; }
  if (t >= M.polvo && t < M.polvoE + .3) return { ...p, anim: 'apoyada' };
  return p; }
/* la puerta (0…1): se abre al llamar y se cierra cuando ella vuelve a entrar */
function hlgPuertaSK(t) { const T = HLG_T_SK; return t < T.puerta[0] ? 0 : t < T.cierra[0] ? sm(hlgTSK(t, T.puerta[0], T.puerta[1])) : 1 - sm(hlgTSK(t, T.cierra[0], T.cierra[1])); }

/* =====================================================================
   PINTAR · SKI (ski8SK, con la cara de su línea y los ojos de Grímr encendidos mientras habla la máscara), los otros y las pelusas
   ===================================================================== */
function hlgPintaSkiSK(put_, t, x, z, D, o = {}) { if (typeof ski8SK !== 'function') return null;
  const q = typeof skiEstadoSK === 'function' ? skiEstadoSK(t, D && D.opcSK ? D.opcSK(x, z, o) : o) : { ...o };
  if (q.expr === undefined) { const d = hlgLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski8SK(put_, t, x, z, q), g = o.sinGrimr ? 0 : hlgGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && (q.vista || 'tres4') !== 'espalda') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .45 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .45 * pul); }); }
  if (POS.ski !== undefined) POS.grimr = POS.ski; return R; }
function hlgPintaMonSK(put_, t, id, x, z, D, o = {}) { const q = D && D.opcSK ? D.opcSK(x, z, o) : { ...o };
  if (id === 'pliego') { if (o.lenguaA && typeof pliegoLenguaSK === 'function') { delete q.lenguaA; return pliegoLenguaSK(put_, t, x, z, o.lenguaA, q); }
    const f = typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; return f ? f(put_, t, 'pliego', x, z, q) || null : null; }
  if (id === 'brusca' && typeof sk8BruscaSK === 'function') return sk8BruscaSK(put_, t, x, z, q) || null;
  return typeof monstruoSK === 'function' ? monstruoSK(put_, t, id, x, z, q) || null : null; }
/* las pelusas de la ratonera del mostrador: una sale, reconoce a Brusca y avisa; las demás asoman y van con ella; la primera se sube al lomo.
   Se esconden todas, ofendidas, en SKMOS.ofendidas. m(x, z) pasa a la vista en curso. Devuelve nada. */
function hlgPelusasSK(put_, t, m, o = {}) { if (typeof huePelusaSK !== 'function') return; const T = HLG_T_SK, S = HLG_SK, Hh = SKHUE, M = SKMOS;
  if (t >= T.vamos[0]) return;
  if (t < T.viaje[0]) { if (t < Hh.pelusa || typeof sk8PelReconoceSK !== 'function' || o.dentro) return; sk8PelReconoceSK(put_, t, { una: S.pelUna, resto: S.pelResto, brusca: S.brusca[0] }); return; }
  const v = sm(hlgTSK(t, T.viaje[0], T.viaje[1]));
  if (t < M.ofendidas) S.pelResto.forEach(([x0, z0, tam, sem], i) => { const [x1, z1] = S.pelSitio[i], x = lerp(x0, x1, v), z = lerp(z0 - 16, z1, v), [X, Z] = m(x, z);
    huePelusaSK(put_, t, X, Z, v < 1 ? { tam, sem, anim: 'anda', t0: T.viaje[0] + i * .07, ritmo: 4.5, bote: 3, mira: o.dentro ? -Math.sign(x1 - x0) : Math.sign(x1 - x0) } : { tam, sem, mira: hsh(Math.floor(t / 3.1), i) < .4 ? 1 : -1 }); });
  else if (typeof sk8PelOfendidasSK === 'function') sk8PelOfendidasSK(put_, t, S.pelSitio.map(([x, z, tam, sem]) => [...m(x, z), tam, sem]), { mira: -1 });
  /* la primera: va hasta el costado de Brusca y salta al lomo (desde ahí la pinta sk8BruscaSK) */
  if (t < T.lomo[1]) { const B = hlgBruEstSK(t), L = typeof sk8BruscaSK === 'function' ? sk8BruscaSK(() => { }, t, B.x, B.z, { anim: 'tumbada', t0: B.t0, dir: B.dir, pelusa: true }) : null, lomo = L && L.lomo ? L.lomo : [B.x - 10, 40, B.z];
    const a = [S.pelUna[0], S.pelUna[1]], b = [lomo[0] + 14, B.z - 8], w = hlgTSK(t, T.lomo[0], T.lomo[1]);
    const x = t < T.lomo[0] ? lerp(a[0], b[0], v) : lerp(b[0], lomo[0], w), z = t < T.lomo[0] ? lerp(a[1], b[1], v) : lerp(b[1], B.z - .05, w), y = t < T.lomo[0] ? 0 : lerp(0, lomo[1] - 1, w) + Math.sin(w * Math.PI) * 26, [X, Z] = m(x, z);
    huePelusaSK(put_, t, X, Z, { tam: 1, sem: 5, y, anim: t < T.lomo[0] ? 'anda' : 'quieta', t0: T.viaje[0], ritmo: 5, bote: 3, mira: o.dentro ? 1 : -1, sombra: y < 6 }); }
  /* ofendida también la del lomo: se esconde en el lomo */
  if (t >= M.ofendidas && t < M.ofendidas + .3) { const B = hlgBruEstSK(t), L = typeof sk8BruscaSK === 'function' ? sk8BruscaSK(() => { }, t, B.x, B.z, { anim: 'tumbada', dir: B.dir, pelusa: true }) : null;
    if (L && L.lomo) { const [X, Z] = m(L.lomo[0], B.z - .05); huePelusaSK(put_, t, X, Z, { tam: 1, sem: 5, y: L.lomo[1] - 1, anim: 'esconde', t0: M.ofendidas + .03, dur: .22, sombra: false }); } } }
/* la pelusa sola de la pausa larga: se asoma en la ratonera de al lado de las botas de SKI y se esconde */
function hlgPelSolaSK(put_, t) { const Hh = SKHUE, [x, y, z] = HLG_SK.hoyo; if (t < Hh.asoma || t > Hh.esconde + .4 || typeof huePelusaSK !== 'function') return;
  huePelusaSK(put_, t, x, z, t < Hh.esconde ? { tam: 2, sem: 61, y, anim: 'asoma', t0: Hh.asoma, dur: .7, sale: 12, mira: t > Hh.asoma + .9 ? 1 : 0 } : { tam: 2, sem: 61, y, anim: 'esconde', t0: Hh.esconde, dur: .25, sale: 12 }); }

/* =====================================================================
   EL DECORADO CON TODOS DENTRO · o.dentro (contraplano, coordenadas giradas), o.nave, o.sin: { ski, pliego, brusca, recolectora, pelusas }
   ===================================================================== */
function hlgRodajeSK(t, cam, o = {}) { camSet(cam); const vB = !!o.dentro, sin = o.sin || {}, M = SKMOS, T = HLG_T_SK, m = (x, z) => vB ? [-x, 1560 - z] : [x, z], R = {};
  if (typeof venVentanillaSK !== 'function') { fill('rgb(20,18,24)'); return R; }
  /* las motas cálidas del haz (solo de fuera) son cuadraditos (almMotasSK): a menos de ~4 m del cristal salen enormes; se apagan */
  venVentanillaSK(put, t, { vista: vB ? 'dentro' : 'fuera', nave: o.nave ?? .45, puerta: hlgPuertaSK(t), timbre: false, papel: vB, motas: vB ? 1 : clamp((1330 - CAM.z) / 250),
    items: (put_, tt, D) => { const putD = D.putDentro ? D.putDentro(put_) : put_; R.D = D;
      /* lo del mostrador (de fuera): el timbre con su polvo y sus dos toques, el papel «Vuelvo en un momento.», los manguitos doblados */
      if (typeof papTimbreSK === 'function' && D.timbre) papTimbreSK(put_, t, D.timbre[0], D.timbre[1], D.timbre[2], {});
      if (!vB && typeof papSitiosSK === 'function') { const S = papSitiosSK(D);
        if (typeof papInsertoMundoSK === 'function') papInsertoMundoSK(put_, 'vuelvo', S.papel[0], S.papel[1], S.papel[2], { cm: S.papelCm, rot: S.papelRot, que: { polvo: 1 } });
        if (t < M.manguitos + .6 && typeof papManguitosSK === 'function') papManguitosSK(putD, t, S.manguitos[0], S.manguitos[1], S.manguitos[2], {}); }
      /* la factura que rueda (desde que la suelta) */
      if (t >= M.suelta && typeof papFacturaRuedaSK === 'function') R.factura = papFacturaRuedaSK(put_, t, vB ? { camino: HLG_CAMINO_B_SK } : { putDentro: putD });
      /* SKI */
      if (!sin.ski) { const s = hlgSkiEstSK(t), [x, z] = m(s.x, s.z), vista = vB ? s.vistaB : s.vista;
        R.ski = hlgPintaSkiSK(put_, t, x, z, D, { dir: vB ? -s.dir : s.dir, anim: vB && s.animB ? s.animB : s.anim, t0: s.t0, ...(s.i !== undefined ? { i: s.i } : {}), ...(s.u !== undefined ? { u: s.u } : {}), ...(s.expr ? { expr: s.expr } : {}), ...(vista === 'espalda' ? { vista: 'espalda', anim: s.anim === 'andar' ? 'alejarse' : 'reposo' } : {}) }); }
      /* Brusca y las pelusas */
      if (!sin.brusca) { const b = hlgBruEstSK(t), [x, z] = m(b.x, b.z); R.brusca = hlgPintaMonSK(put_, t, 'brusca', x, z, D, { dir: vB ? -b.dir : b.dir, anim: b.anim, t0: b.t0, pelusa: b.pelusa }); }
      if (!sin.pelusas) { hlgPelusasSK(put_, t, m, { dentro: vB }); if (!vB) hlgPelSolaSK(put_, t); }
      /* Pliego (con la lengua-contrato hasta la mano de SKI cuando firma) */
      if (!sin.pliego) { const p = hlgPliEstSK(t), [x, z] = m(p.x, p.z), mano = p.lengua && R.ski && (R.ski.mano || R.ski.manoI);
        R.pliego = hlgPintaMonSK(put_, t, 'pliego', x, z, D, { dir: vB ? -p.dir : p.dir, anim: p.anim, t0: p.t0, ...(mano ? { lenguaA: [mano[0] + (vB ? -4 : 4), mano[1] - 4, z - .5], firma: p.firma } : {}) }); }
      /* la Recolectora (por la puerta o detrás del cristal: siempre dentro), y el rollo en su seudópodo hasta que lo suelta */
      if (!sin.recolectora && typeof rec8SK === 'function') { const r = hlgRecEstSK(t); if (r) { const [x, z] = m(r.x, r.z), Sm = typeof papSitiosSK === 'function' ? papSitiosSK(D).manguitos : [1056, 96, 1690];
        const q = { ...(D.opcSK ? D.opcSK(x, z) : {}), dir: vB ? -r.dir : r.dir, k: r.k, chistera: false, mesa: 96, anim: r.anim, ...(r.u !== undefined ? { u: r.u } : {}), ...(r.t0 !== undefined ? { t0: r.t0, dur: r.dur } : {}) };
        if (r.anim === 'manguitos') { const [hx, hz] = m(Sm[0], Sm[2]); q.haciaM = [hx, Sm[1], hz]; }
        R.rec = rec8SK(putD, t, x, z, q);
        if (r.anim === 'rollo' && r.u > .3 && r.u < .86 && R.rec && R.rec.mano && typeof papRolloSK === 'function') { const h = R.rec.mano; papRolloSK(putD, t, h[0], h[1] - 7, h[2] - 2, { vista: 'cara', dir: vB ? -r.dir : r.dir }); } } }
      if (o.items) o.items(put_, tt, D, R); } });
  return R; }

/* =====================================================================
   1 · HUELGA (SKHUE, 16,8–132,4)
   ===================================================================== */
const HLG_C_HUE_SK = {
  /* entra: del almacén entero, a lo hondo, a los tres delante de la única luz */
  general: (t, P) => { const a = VEN_ENC_SK.ventanilla.general, b = venEncSK(990, 118, 760, 984, 84, 1500, 2.3, 0, 20), u = sm(clamp((P.u - .12) / .88)); return a.map((v, i) => i === 2 ? v * Math.pow(b[2] / v, u) : lerp(v, b[i], u)); },
  contra: venEncSK(-974, 128, -270, -962, 100, 108, 4.4, 0, -40),
  huelga: VEN_ENC_SK.ventanilla.huelga,
  skiS: venEncSK(950, 82, 1330, 985, 58, 1588, 4.3, 110, -84),
  skiC: venEncSK(1010, 70, 1380, 985, 60, 1588, 5.2, 90, -150),
  mask: venEncSK(972, 76, 1465, 985, 70, 1588, 9, 170, -10),
  maskC: venEncSK(978, 74, 1500, 985, 70, 1588, 13.5, 120, -20),
  pli: venEncSK(890, 40, 1360, 912, 26, 1530, 6.2, -150, 30),
  dosP: venEncSK(950, 72, 1170, 948, 46, 1560, 3.4, 0, 30),
  trio: venEncSK(1015, 92, 1180, 1012, 60, 1570, 3.0, 0, 40),
  pelusa: venEncSK(1000, 25, 1300, 1046, 8, 1636, 4.4, -150, 80),
  larga: venEncSK(1004, 128, 640, 1004, 112, 1650, 1.55, 0, 10),
  asoma: venEncSK(1040, 12, 1570, 1046, 8, 1636, 9, 30, 40),
  skiDe: venEncSK(950, 106, 1310, 985, 94, 1588, 4.2, 150, 30),
  maskDe: venEncSK(970, 104, 1460, 985, 100, 1588, 8.6, 170, -10),
  dosF: venEncSK(950, 90, 1180, 950, 60, 1560, 3.2, 20, 30),
  campana: venEncSK(1075, 100, 1270, 1040, 84, 1610, 3.2, 40, 10) };
let HLG_K_HUE_SK = null;
function hlgPlanosHueSK() { const Hh = SKHUE, T = HLG_T_SK; return HLG_K_HUE_SK || (HLG_K_HUE_SK = [
  [Hh.A, 'general', 1.03], [Hh.peticion - .15, 'contra', 1.03], [T.sienta[0] - .05, 'huelga', 1.02],
  [Hh.no - .15, 'skiS', 1.03], [Hh.nodicho - .15, 'mask', 1.02], [Hh.huelga - .15, 'skiS', 1.05], [Hh.avisado - .15, 'pli', 1.03], [Hh.pliego - .15, 'dosP', 1.02],
  [Hh.redactarla - .15, 'pli', 1.03], [Hh.tumba - .25, 'huelga', 1.02], [Hh.pelusa - .15, 'pelusa', 1.03],
  [Hh.pie - .15, 'skiS', 1.02], [Hh.si1 - .12, 'mask', 1], [Hh.casa - .15, 'trio', 1.02], [Hh.si2 - .12, 'mask', 1], [Hh.agujero - .15, 'skiC', 1.03], [Hh.si3 - .12, 'mask', 1],
  [Hh.frio - .15, 'skiS', 1.02], [Hh.novale - .15, 'mask', 1.02], [Hh.gracia - .1, 'skiC', 1.04],
  [Hh.pedido - .15, 'mask', 1.02], [Hh.dejalo - .15, 'skiS', 1.02], [Hh.manos - .15, 'mask', 1.02], [Hh.pena - .15, 'skiS', 1.02],
  [Hh.larga, 'larga', 1], [Hh.asoma - .15, 'asoma', 1], [Hh.porfavor - .1, 'maskC', 1.06],
  [Hh.vinculante - .15, 'pli', 1.03], [Hh.siete - .15, 'skiC', 1.03], [Hh.falta - .15, 'mask', 1.03], [Hh.piensa - .1, 'skiS', 1.06],
  [Hh.levanta - .1, 'huelga', 1.01], [Hh.cliente - .15, 'skiDe', 1.03], [Hh.quequieres - .15, 'maskDe', 1.02], [Hh.boca - .12, 'skiDe', 1.04],
  [Hh.porescrito - .15, 'pli', 1.02], [Hh.respuesta - .15, 'skiDe', 1.03], [Hh.otra, 'trio', 1], [Hh.una - .15, 'maskDe', 1.03],
  [Hh.lengua - .1, 'pli', 1.04], [Hh.contrato + 2.9, 'dosF', 1.02], [Hh.bonito - .15, 'pli', 1.04], [Hh.firma - .1, 'dosF', 1.0],
  [Hh.cumplo - .15, 'skiDe', 1.02], [Hh.yalose - .15, 'maskDe', 1.02], [T.alTimbre[0] - .1, 'campana', 1.0]]); }
/* quién no sale en cada plano (para no cortar a nadie por el borde) */
const HLG_SIN_SK = {
  contra: { pliego: 1, brusca: 1, pelusas: 1 }, mask: { pliego: 1, brusca: 1 }, maskC: { pliego: 1, brusca: 1, pelusas: 1 }, maskDe: { pliego: 1, brusca: 1 },
  pli: { ski: 1, brusca: 1 }, skiS: { pliego: 1, brusca: 1 }, skiC: { pliego: 1, brusca: 1 }, skiDe: { pliego: 1, brusca: 1 }, pelusa: { pliego: 1 }, asoma: { ski: 1, pliego: 1, brusca: 1 },
  oficina: { ski: 1, pliego: 1, brusca: 1, pelusas: 1 }, timbre: { pliego: 1, brusca: 1, pelusas: 1 }, cartel: { ski: 1, pliego: 1, brusca: 1, pelusas: 1 },
  calendario: { ski: 1, pliego: 1, brusca: 1, pelusas: 1 }, recV: { ski: 1, pliego: 1, brusca: 1, pelusas: 1 }, recC: { ski: 1, pliego: 1, brusca: 1, pelusas: 1 }, maskV: { pliego: 1, brusca: 1 }, skiV: { pliego: 1, brusca: 1 },
  skiV2: { recolectora: 1, brusca: 1 }, pliM: { ski: 1, brusca: 1 }, campana: { pliego: 1, brusca: 1 }, pelOf: { ski: 1, pliego: 1 }, contraS: { pliego: 1, brusca: 1, pelusas: 1, recolectora: 1 }, sigue: { pliego: 1, brusca: 1 } };
/* dónde va el bocadillo de quien habla sin salir (fracción de H: > .5, arriba) */
const HLG_POS_SK = { general: .3, larga: .3, oficina: .8, timbre: .8, cartel: .2, calendario: .78, pelusa: .8, pelOf: .8, asoma: .8, contraS: .3 };
function hlgPosSK(n) { const f = HLG_POS_SK[n] ?? .8; for (const k of ['ski', 'grimr', 'pliego', 'recolectora']) POS[k] = H * f; }

function sceneHuelgaSK(t) { t = Math.max(t, SKHUE.A); T_TP = t; SHX = 0; SHY = 0; const Hh = SKHUE, T = HLG_T_SK, P = hlgPlanoSK(t, hlgPlanosHueSK()), n = P.n;
  hlgPosSK(n);
  const sh = n === 'maskC' && t >= Hh.crac ? 2.6 * Math.exp(-(t - Hh.crac) * 5) : 0;
  const nave = n === 'general' ? lerp(0, .45, sm(hlgTSK(t, T.nave[0], T.nave[1]))) : .45;
  hlgRodajeSK(t, hlgCamSK(t, P, HLG_C_HUE_SK, sh), { nave, dentro: n === 'contra', sin: HLG_SIN_SK[n],
    items: (put_, tt, D, R) => {
      /* el polvo que se sacude (de los muslos y del trasero) */
      if (t >= T.polvo && t < T.polvo + 2.2 && typeof almPolvoSK === 'function' && n !== 'contra') almPolvoSK(put_, t, HLG_SK.ski[0], HLG_SK.ski[1] + 4, { t0: T.polvo, r: 46, n: 9, dur: 1.8, a: .4, sem: 81, largo: 60 }); } });
  /* el contrato: se firma solo y le sale la runa */
  if (t >= T.contrato[0] && t < T.contrato[1] && typeof papTiemposSK === 'function') { const a = hlgTSK(t, T.contrato[0], T.contrato[0] + .25) * (1 - hlgTSK(t, T.contrato[1] - .3, T.contrato[1]));
    hlgInsertoSK('contrato8', a, { esc: 2.5, que: papTiemposSK(t).contrato1 }); POS.ski = POS.grimr = POS.pliego = H * .2; }
  if (POS.grimr === undefined) POS.grimr = POS.ski; }

/* =====================================================================
   2 · LA VENTANILLA (SKMOS, 132,4–210,5)
   ===================================================================== */
const HLG_C_MOS_SK = {
  campana: HLG_C_HUE_SK.campana,
  oficina: venEncSK(1010, 172, 1480, 1010, 160, 1800, 3.0, 0, 10),
  timbre: venEncSK(-1036, 112, -260, -1042, 100, -70, 7.5, 0, 40),
  cartel: VEN_ENC_SK.ventanilla.cartel,
  puerta: VEN_ENC_SK.ventanilla.puerta,
  recP: venEncSK(905, 130, 1250, 880, 128, 1700, 3.6, -80, 10),
  skiP: venEncSK(935, 108, 1350, 966, 96, 1590, 5.0, 160, 30),
  calendario: venEncSK(1000, 166, 1560, 1107, 167, 1909, 5.2, 0, 70),
  dos: venEncSK(1000, 100, 1050, 1010, 118, 1650, 2.4, 0, -10),
  contraS: venEncSK(-985, 138, -260, -966, 124, -30, 5.4, 20, -50),
  recC: venEncSK(1035, 150, 1500, 1026, 146, 1750, 6.6, 0, -40),
  recV: venEncSK(1040, 150, 1430, 1009, 146, 1740, 4.8, 70, 10),
  maskV: venEncSK(945, 106, 1460, 966, 100, 1590, 8.6, -170, -10),
  skiV: venEncSK(940, 104, 1320, 966, 98, 1590, 4.8, -150, 0),
  skiV2: venEncSK(1000, 104, 1320, 966, 92, 1590, 4.4, 150, 30),
  rueda: venEncSK(1030, 60, 1330, 1000, 70, 1600, 4.2, -30, 0),
  sigue: venEncSK(700, 78, -420, 960, 70, 1500, .95, 110, 10),
  pelOf: venEncSK(1100, 30, 1360, 1120, 25, 1555, 4.6, -40, 20),
  pliM: venEncSK(895, 42, 1340, 912, 28, 1530, 5.6, -150, 30),
  final: venEncSK(800, 140, 600, 980, 90, 1500, 1.9, 120, 20) };
let HLG_K_MOS_SK = null;
function hlgPlanosMosSK() { const M = SKMOS, T = HLG_T_SK; return HLG_K_MOS_SK || (HLG_K_MOS_SK = [
  [M.A, 'campana', 1.02], [M.nada1, 'oficina', 1.01], [M.timbre2 - .2, 'timbre', 1.0], [M.nada2, 'oficina', 1.01], [M.cartel - .07, 'cartel', 1.03],
  [M.puerta - .07, 'puerta', 1.0], [M.jueves - .12, 'recP', 1.03], [M.esjueves - .1, 'skiP', 1.02], [M.siempre - .1, 'calendario', 1.02], [M.mostrador - .1, 'puerta', 1.0],
  [T.dos, 'dos', 1.02], [M.vengo - .1, 'contraS', 1.02], [M.nombre - .12, 'recV', 1.02], [M.mio - .12, 'maskV', 1.02], [M.titular - .12, 'recV', 1.03],
  [M.quetitular - .12, 'skiV', 1.02], [M.usted - .12, 'recC', 1.05], [M.rollo - .1, 'dos', 1.02], [M.corriente - .1, 'recV', 1.05], [M.deque - .12, 'skiV', 1.02],
  [M.almacenaje - .12, 'recC', 1.04], [M.suelta - .3, 'rueda', 1.0], [M.cae + 1.0, 'sigue', 1.0], [M.factura - .12, 'recC', 1.03], [M.cobrando - .12, 'skiV', 1.03],
  [M.polvo - .12, 'recV', 1.04], [M.ofendidas - .25, 'pelOf', 1.02], [M.nopago - .12, 'dos', 1.02], [M.coteja - .12, 'pliM', 1.03], [M.quees - .12, 'skiV2', 1.02],
  [M.linea - .12, 'pliM', 1.03], [M.vamos - .2, 'final', 1.0]]); }

function sceneVentanillaSK(t) { T_TP = t; SHX = 0; SHY = 0; const M = SKMOS, T = HLG_T_SK, P = hlgPlanoSK(t, hlgPlanosMosSK()), n = P.n;
  hlgPosSK(n);
  const sin = { ...(HLG_SIN_SK[n] || {}) }; if (n === 'recP' || n === 'skiP') sin.brusca = 1;
  hlgRodajeSK(t, hlgCamSK(t, P, HLG_C_MOS_SK), { dentro: n === 'contraS' || n === 'timbre', sin,
    items: (put_, tt, D, R) => {
      /* ¡blup! cuando se asoma por la puerta */
      if ((n === 'puerta') && t >= M.blup && t < M.blup + .8) put_(CAM.z + 30, () => hlgOnoSK('blup.', t, M.blup + .05, HLG_SK.puerta[0] + 50, 190, 1690, { k: .9, max: 1.1, dur: .75, rot: -.06 })); } });
  /* el papel del cristal, en grande: «Vuelvo en un momento.» */
  if (t >= T.vuelvo[0] && t < T.vuelvo[1]) { const a = hlgTSK(t, T.vuelvo[0], T.vuelvo[0] + .25) * (1 - hlgTSK(t, T.vuelvo[1] - .3, T.vuelvo[1])); hlgInsertoSK('vuelvo', a, { esc: 4.5, que: { polvo: 1 } }); }
  if (POS.grimr === undefined) POS.grimr = POS.ski; }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO: hlgTiemposSK() → { SKHUE: {…}, SKMOS: {…} } (segundos de película; solo lo que fija la imagen)
   SKHUE  nave: [la nave se enciende de 0 a .45 (el primer plano)] · anda: [SKI echa a andar hacia el mostrador, llega] · sienta: [empieza a
          sentarse, ya sentado con la pierna cruzada = SKHUE.cruza] · pliego: [Pliego da saltitos hasta su sitio] · tumba: [Brusca va, se tumba]
          · pelusa: { asoma (la primera), susto (la reconoce), avisa, asoman: [las otras tres], van: [van hacia Brusca], lomo: [salta al lomo, aterriza] }
          · gracia: [casi se ríe] · sola: [la pelusa de la pausa asoma, se esconde] · crac (la grieta: el temblor del plano corto) · levanta: [se
          levanta] · sacude: [se sacude; el polvo sale en sacude[0] + .15] · boca: [abre la boca, la cierra] · firma: [firma, la runa sale] ·
          contrato: [entra el inserto, sale] · alTimbre: [va al timbre, llega] · cortes: los cortes que marcan un golpe
   SKMOS  toques: los dos toques del timbre (ding; el primero levanta el polvo) · vuelvo: [entra el inserto del papel, sale] · puerta: [se abre,
          abierta] · blup (sale por la puerta; rebota 0,45 s) · vuelve: [se mete] · cierra: [la puerta se cierra, cerrada] · manguitos: [empieza,
          puestos] · rollo: [lo saca de debajo del mostrador, lo sostiene, lo empuja, lo suelta] · factura: { suelta, cae, sigue, pierde } (las marcas:
          rueda papFacturaRuedaSK) · ofendidas (se esconden todas, también la del lomo) · vamos: { ski, brusca, pliego } (echan a andar por la
          factura) · pasos: [SKI va del timbre a la ventanilla] · cortes
   ===================================================================== */
function hlgTiemposSK() { const Hh = SKHUE, M = SKMOS, T = HLG_T_SK, r = v => +(+v).toFixed(2), rr = a => a.map(r);
  return {
    SKHUE: { nave: rr(T.nave), anda: rr(T.anda), sienta: rr(T.sienta), pliego: rr(T.pliVa), tumba: rr(T.bruVa),
      pelusa: { asoma: r(Hh.pelusa), susto: r(Hh.pelusa + 1.2), avisa: r(Hh.avisa), asoman: [0, 1, 2].map(i => r(Hh.avisa + .25 + i * .1)), van: rr(T.viaje), lomo: rr(T.lomo) },
      gracia: rr(T.gracia), sola: [r(Hh.asoma), r(Hh.esconde)], crac: r(Hh.crac), levanta: rr(T.levanta), sacude: rr(T.sacude), boca: rr(T.boca), firma: [r(Hh.firma), r(Hh.runa)],
      contrato: rr(T.contrato), alTimbre: rr(T.alTimbre), cortes: [r(Hh.peticion - .15), r(Hh.larga), r(Hh.porfavor - .1), r(Hh.levanta - .1)] },
    SKMOS: { toques: [r(M.timbre1), r(M.timbre2)], vuelvo: rr(T.vuelvo), puerta: rr(T.puerta), blup: r(M.blup), vuelve: rr(T.vuelve), cierra: rr(T.cierra),
      manguitos: [r(M.manguitos), r(M.manguitos + 1.6)], rollo: [r(T.coge[0]), r(T.coge[1]), r(T.empuja[0]), r(M.suelta)], factura: { suelta: r(M.suelta), cae: r(M.cae), sigue: r(M.sigue), pierde: r(M.pierde) },
      ofendidas: r(M.ofendidas), vamos: { ski: r(T.vamos[0]), brusca: r(T.bruVamos), pliego: r(T.pliVamos) }, pasos: rr(T.aPuerta),
      cortes: [r(M.nada1), r(M.nada2), r(M.puerta - .07), r(M.suelta - .3), r(M.cae + 1.0)] } };
}
