/* =====================================================================
   SKI · CAPÍTULO 4 «PRECIO POR KILO» · ESCENAS 7 Y 8: LA HORA DEL DESAYUNO Y PERSONA (director D4) · prefijo sel, sufijo SK
   sceneSelloSK (SKSEL)    La Sala del Sello, una catedral de la burocracia: la cámara baja del rosetón a la nave (los tres, diminutos, en la
     alfombra); doña Octavia duerme abrazada a la palanca; de puntillas; Pliego cuadra los márgenes del acta (la hoja enorme de la platina) y
     SKI, que se queda sin aire, le pisa una esquina; Brusca muerde la soga y tira: ¡PLOM! El Sello Mayor se queda encima del pie (silencio,
     polvo de tinta, Octavia ronca) y, cuando se levanta, DENEGADO. El éter le cubre el pie con la palabra en relieve (insertos), Grímr lo
     alisa, la bota no; la pompa; la rueda (cinco clacs), la copia que baja planeando, Brusca tira otra vez: ¡PLOM!, APROBADO. Octavia abre un
     ojo, mira el acta, el sello y los márgenes (los tres, de estatuas) y se vuelve a dormir.
   scenePersonaSK (SKPER)  Las doce: del reloj a la sala llena; don Lenguado con el martillo en alto; SKI, de lote, junto al caballete; Pliego
     planta el acta en el mostrador; don Lenguado la lee de reojo (inserto), sella, le descuelga la etiqueta y da el martillazo; las tasas
     (un timbre por tasa); las diecisiete gotas; la tarjeta mojada con cuarenta sellos (inserto); «Es una inversión.»; el burbujero y la
     burbuja nueva; «Porque no me sirve ahogado.»; el lápiz en la etiqueta del tarro (inserto: 4,9 kg tachado, 6,3 kg); la chistera;
     «Cuídese poco.»; se va dejando el rastro.
   Lo de otros: E2 (../../src/25_negociados.js: selloSK, subastasSK) · K1 (14_reparto4.js: rep4SerSK, rep4OctaviaDuermeSK, insertos) ·
   K2 (skiSK, Brusca, Pliego, recolectoraSK, pieEterSK, suelaSK) · continuidad de SKI: skiEstadoSK (05_base.js).
   Todo es función de t; sin ctx.filter. Los instantes para el sonido: selTiemposSK() (al final del archivo).
   ===================================================================== */
const selTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function selPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = argumentos de cEnc, una función (t, P) que los da o una cámara; con un empuje lento hasta el corte */
function selCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
const selMezclaSK = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: a.zoom * Math.pow(b.zoom / a.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* la línea de DLG que se está diciendo (con su cola), si se está escribiendo (boca) y cuánto brilla Grímr (0…1) */
function selLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function selHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function selGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, selTSK(t, d.t - .1, d.t + .1) * (1 - selTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
const selPxSK = (x, alto, z) => toPx(PJ(x, -alto, z));
/* un velo y un degradado a pantalla completa */
function selVeloSK(a, col = '4,14,30') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function selDegradadoSK(c0, c1, c2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(c2 ? .55 : 1, c1); if (c2) g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una onomatopeya en letra pixel, en un punto del mundo (x, alto, z) o de la pantalla (o.pantalla: [fx, fy] en fracciones): sube un poco y se va */
function selOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || typeof pxText !== 'function') return; if (!o.pantalla && z - CAM.z < 15) return;
  const p = o.pantalla ? [W * o.pantalla[0], H * o.pantalla[1] - a * (o.sube ?? 22) * H / 720] : selPxSK(x, h + a * (o.sube ?? 22), z), u = o.pantalla ? 1.4 : PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 180 * (o.k ?? 1))), Math.min(Math.round(H / 46 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#06223a'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#eaffff'); }
  ctx.restore(); T0(); }
/* el coste: la luz del decorado (D.opcSK) son tres pasadas por sprite (oscurecer, tinte y borde); en los planos cortos, con los sprites
   grandes, se llevan 4–8 ms. En ellos (SEL_SK.ligero, que pone cada escena según el plano) queda solo la de oscurecer, que es la que casa
   al personaje con la sala; el tinte y el borde se quedan para los planos generales */
function selLuzSK(o) { if (!SEL_SK.ligero) return o; if (o.luz != null) o.luz = [].concat(o.luz).filter(l => typeof l === 'number'); o.borde = undefined; return o; }
/* SKI, siempre con la continuidad del capítulo (skiEstadoSK): la cara de su línea y los ojos de Grímr encendidos cuando habla la máscara */
function selSkiSK(put_, t, x, z, o = {}) { const q = skiEstadoSK(t, o); if (q.expr === undefined) { const d = selLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = skiSK(put_, t, x, z, selLuzSK(q)), g = o.sinGrimr ? 0 : selGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && (q.vista || 'tres4') !== 'espalda') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .5 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .5 * pul); }
  if (POS.ski !== undefined) POS.grimr = POS.ski;
  return R; }
/* un monstruo de la serie */
function selMonSK(put_, t, id, x, z, o = {}) { const f = /^(pez\d|miron\d|burbujero|lenguado|octavia|funcionario\d?)$/.test(id) ? rep4SerSK : (typeof seresSK === 'function' && id === 'pliego' ? seresSK : monstruoSK); return f(put_, t, id, x, z, selLuzSK(o)) || { cabeza: [x, 60, z], pies: [x, 0, z] }; }
/* los ronquidos de doña Octavia: tres pompas que suben desde (x, alto, z) en cada instante de la lista */
function selRoncaSK(put_, t, x, alto, z, lista) { for (const t0 of lista) { const a = t - t0; if (a < 0 || a > 2.6) continue;
    put_(z - 6, () => { if (z - CAM.z < 20) return; ctx.save(); const s = PS(z); for (let k = 0; k < 3; k++) { const b = a - k * .28; if (b < 0) continue; const p = PJ(x + Math.sin(b * 3 + k * 2) * 9 + k * 7, -(alto + b * 62 + k * 4), z), r = (5 + k * 3.5 + b * 2.2) * s;
        ctx.globalAlpha = clamp(b * 8) * clamp((2.3 - b) / .7) * .8; ctx.strokeStyle = 'rgb(206,240,255)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(206,240,255,.9)'; ctx.fillRect(p[0] - r * .5, p[1] - r * .5, Math.max(1 / U, r * .26), Math.max(1 / U, r * .26)); } ctx.restore(); }); } }

/* =====================================================================
   7 · LA HORA DEL DESAYUNO (SKSEL)
   El Sello Mayor cae 0,45 s después de o.cae: SEL_T.plom es el golpe. Para que se quede ENCIMA del pie hasta la marca levanta, el reloj del
   sello (lo que se le pasa en o.cae) se para en la prensa y luego corre más despacio: selCaeSK(t).
   ===================================================================== */
const SEL_SK = { B: [-640, 2181], P: [262, 2128], O: [645, 2070, 1], ENT: { ski: [-40, 1060], pliego: [104, 1012], brusca: [-205, 992] }, T: null, TP: null, ligero: false };
function selSelloTSK() { if (SEL_SK.T) return SEL_SK.T; const L = SKSEL, G = typeof NEG_SELLO_SK !== 'undefined' ? NEG_SELLO_SK.GOLPE : .45, T = {};
  T.plom = L.plom; T.cae = T.plom - G; T.sube0 = L.levanta + .2; T.sube1 = L.levanta + 2.4; T.plom2 = L.plom2; T.cae2 = T.plom2 - G;
  T.muerde = L.muerde; T.tira = T.cae - .5; T.suelta = L.polvo + .5; T.muerde2 = L.tira - .5; T.tira2 = T.cae2 - .5; T.suelta2 = L.aprobado + .4;
  T.sube = L.acta + .25; T.cuadra = L.acta + 1.05; T.rueda0 = L.rueda + .2; T.rueda1 = L.rueda + 3.0; T.copia0 = L.copia + .5; T.copia1 = L.copia + 1.65; T.ojo = L.ojo + .3;
  T.clacs = []; { const p = (T.rueda1 - T.rueda0) / 6; for (let k = 0; k < 6; k++) T.clacs.push(T.rueda0 + (k + .7) * p); }
  /* los ronquidos (el ciclo de 'duerme' dura 3,6 s): se callan mientras alguien habla */
  T.ronca = []; for (let r = L.A + 1.7; r < L.ojo - .4; r += 3.6) if (!DLG.some(d => r > d.t - .5 && r < (d.end ?? d.t + 1) + .2)) T.ronca.push(r); T.ronca.push(L.duerme + 1.1);
  T.pasos = []; for (let r = L.puntillas + .4; r < L.acta - .2; r += .8) T.pasos.push(r);
  T.K = [[L.A, 'boveda', 1], [L.octavia, 'octavia', 1.05], [L.puntillas, 'puntillas', 1], [L.acta, 'mesa', 1.04], [L.margenes - .45, 'pliegoA', 1.03], [L.sinaire - .2, 'skiA', 1.04], [L.valido - .2, 'pliegoA', 1.03],
    [L.muerde - .15, 'soga', 1.04], [T.tira - .3, 'golpe', 1], [L.polvo, 'skiB', 1.03], [L.polvo + 1.1, 'octaviaB', 1.03], [L.levanta - .1, 'acta', 1.05], [L.eter - .1, 'pie', 1], [L.pie - .25, 'skiC', 1.04],
    [L.alisa - .3, 'pie2', 1], [L.bota - .25, 'skiC', 1.03], [L.noesparte + .9, 'suela', 1], [L.lastima - .3, 'skiC', 1.03], [L.pompa - .1, 'pompa', 1.05], [L.rueda, 'rueda', 1.03], [L.rueda + 1.5, 'dado', 1.03],
    [L.copia, 'copia', 1.03], [L.tira - .1, 'soga', 1.03], [T.tira2 - .2, 'golpe', 1], [L.aprobado - .1, 'acta', 1.05], [L.ojo - .2, 'octaviaB', 1.04], [L.ojo + 1.3, 'estatuas', 1.02], [L.estanbien - .25, 'octaviaB', 1.03], [L.duerme + .9, 'final', 1]];
  return SEL_SK.T = T; }
/* el reloj del sello: real hasta que prensa, parado encima del pie, y la subida estirada entre sube0 y sube1 */
function selCaeSK(t) { const T = selSelloTSK(); if (t < T.plom + .45) return T.cae; let a;
  if (t < T.sube0) a = .9 + .05 * selTSK(t, T.plom + .45, T.sube0); else if (t < T.sube1) a = .95 + 1.6 * (t - T.sube0) / (T.sube1 - T.sube0); else a = 2.55 + (t - T.sube1); return t - a; }
const SEL_CAM_SK = {
  boveda: (t) => { const L = SKSEL, a = cEnc(0, 3000, .5, -1050, 0, 300, -700), b = cEnc(0, 2250, .43, -640, -30, -850, -300); return selMezclaSK(a, b, eio(selTSK(t, L.A + .5, L.octavia - .5))); },
  octavia: [640, 2075, 2.15, -200, 10, 1420, -180], octaviaB: [650, 2075, 2.7, -205, 10, 1480, -190],
  puntillas: (t) => { const u = selTSK(t, SKSEL.puntillas, SKSEL.acta); return cEnc(-640 + 70 * u, 2220, 1.4, -150, 20, 1230, -120); },
  mesa: [0, 2250, 1.02, -300, 10, 1000, -190], estatuas: [0, 2250, 1.1, -250, 0, 1050, -180],
  skiA: [-340, 2262, 3.0, -165, 70, 1650, -150], skiB: [-300, 2262, 2.5, -160, 0, 1620, -150], skiC: [-330, 2262, 4.0, -168, -10, 1760, -160], pompa: [-280, 2262, 5.2, -176, 0, 1820, -170],
  pliegoA: [215, 2128, 3.3, -95, 10, 1560, -120], soga: [-505, 2181, 2.3, -150, 10, 1560, -140],
  golpe: [-70, 2250, .95, -330, 0, 1050, -230], acta: [-40, 2250, 1.5, -70, 40, 1500, -720],
  rueda: [400, 2192, 2.3, -130, 20, 1500, -150], dado: [60, 2250, .88, -520, -60, 1400, -60], copia: [110, 2250, 1.55, -150, 30, 1300, -470],
  final: (t) => { const u = eio(selTSK(t, SKSEL.duerme + .9, SKSEL.END)); return selMezclaSK(cEnc(0, 2250, .62, -520, -20, 200, -300), cEnc(0, 2250, .43, -640, -30, -850, -300), u); } };
/* dónde está y qué hace cada uno */
function selSelloEstadoSK(t) { const L = SKSEL, T = selSelloTSK(), [xB, zB] = SEL_SK.B, f2 = t >= L.pompa;
  let cara = 0; if (t >= T.rueda1) cara = 1; else if (t >= T.rueda0) { const p = (T.rueda1 - T.rueda0) / 6, k = Math.floor((t - T.rueda0) / p), u = ((t - T.rueda0) - k * p) / p; cara = (k + eio(clamp(u / .7))) / 6; }
  let ba = 'hundirse', bt0 = 0;
  if (t >= T.muerde && t < T.tira) { ba = 'muerdeSoga'; bt0 = T.muerde; } else if (t >= T.tira && t < T.suelta) { ba = 'tiraSoga'; bt0 = T.tira; }
  else if (t >= T.muerde2 && t < T.tira2) { ba = 'muerdeSoga'; bt0 = T.muerde2; } else if (t >= T.tira2 && t < T.suelta2) { ba = 'tiraSoga'; bt0 = T.tira2; }
  const bo = { anim: ba, t0: bt0, dir: 1, agua: 0 }; let cabo = [xB + 72, 132, zB - 1];
  if (ba !== 'hundirse') { const R = monstruoSK(() => { }, t, 'brusca', xB, zB, { ...bo, pos: false }); if (R && R.boca) { cabo = R.boca;
      /* mordida, la soga baja por DETRÁS del hocico (el pomo del decorado lo tapaba): el cabo que asoma lo pinta el cuadro de Brusca */
      if (ba === 'tiraSoga' || t >= bt0 + .36) cabo = [cabo[0], cabo[1], zB + 1.2]; } }
  return { cara, cae: f2 ? T.cae2 : selCaeSK(t), marca: f2 && t < T.copia1 ? 'DENEGADO' : null, bo, cabo }; }
function selSelloItemsSK(put_, t, D, P, E) { const L = SKSEL, T = selSelloTSK(), Q = NEG_SELLO_SK, [xB, zB] = SEL_SK.B, [xP, zP] = SEL_SK.P, [xO, zO, dO] = SEL_SK.O, op = (x, z, ex) => ({ ...D.opcSK(x, z), ...ex });
  /* doña Octavia y sus ronquidos */
  const ojo = t >= T.ojo && t < L.duerme;
  rep4OctaviaDuermeSK(put_, t, xO, zO, selLuzSK(op(xO, zO, { y: D.palanca.alto, dir: dO, anim: ojo ? 'ojo' : 'duerme', t0: ojo ? T.ojo : L.A, mira: t < L.ojo + 1.0 ? 0 : t < L.ojo + 1.6 ? 1 : 2, una: ojo ? true : undefined })));
  selRoncaSK(put_, t, xO + dO * 60, D.palanca.alto + 96, zO, T.ronca);
  /* SKI */
  let s;
  if (t < L.puntillas) s = { x: SEL_SK.ENT.ski[0], z: SEL_SK.ENT.ski[1], vista: 'espalda', anim: 'reposo', t0: L.A };
  else if (t < L.acta) s = { x: -800 + pasoSK('ski', 'andarAgua', t - L.puntillas), z: 2236, anim: 'andarAgua', t0: L.puntillas, dir: 1 };
  else if (t < L.rueda) { const an = t < L.sinaire - .3 ? 'reposo' : t < L.muerde - .1 ? 'sinAire' : t < T.plom ? 'reposo' : t < T.sube0 + 1.3 ? 'pisado' : t < L.bota - .3 ? 'miraPie' : t < L.noesparte + .5 ? 'reposo' : t < L.lastima - .3 ? 'miraPie' : t < L.pompa - .1 ? 'reposo' : 'sinAire';
    s = { x: Q.PISOTON.ski[0], z: Q.PISOTON.ski[1], anim: an, t0: an === 'pisado' ? T.plom : L.A, dir: 1, zs: Q.EJE[1] - 2 }; if (an === 'reposo' && t >= L.muerde - .1 && t < T.plom) s.expr = 'alarma'; }
  else { const an = t >= T.rueda0 && t < T.rueda1 ? 'giraRueda' : t < T.plom2 + .2 ? 'sinAire' : 'reposo'; s = { x: D.rueda.ski[0], z: D.rueda.ski[1], anim: an, t0: an === 'giraRueda' ? T.rueda0 : L.A, dir: 1, espada: 'envainada' }; if (t >= T.ojo && t < L.duerme + .6) { s.anim = 'reposo'; s.i = 0; s.expr = 'alarma'; } }
  selSkiSK(put_, t, s.x, s.z, op(s.x, s.z, s));
  /* la nube de tinta del decorado se pinta por delante de todo (z 2120) y le tapaba la cara: mientras cuelga, SKI se repinta encima de ella,
     recortado a lo que queda a la izquierda del dado (lo que el dado tapa, sigue tapado) */
  if (t >= T.plom && t < T.sube1 + 4 && t < L.rueda) { const e = Math.min(toPx(PJ(Q.DADO.x0, -80, Q.DADO.z0))[0], toPx(PJ(Q.DADO.x0, -80, s.z))[0]);
    const putC = (z, f) => put_(Q.DADO.z0 - 31, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, e), H); ctx.clip(); T0(); f(); ctx.restore(); T0(); });
    const pg = POS.ski; selSkiSK(putC, t, s.x, s.z, op(s.x, s.z, { ...s, pos: false, sombra: false })); POS.ski = pg; }
  selVolutasSK(put_, t);
  /* Pliego: el acta es la hoja de la platina (acta: 0: no pinta la suya) */
  let p;
  if (t < L.puntillas) p = { x: SEL_SK.ENT.pliego[0], z: SEL_SK.ENT.pliego[1], anim: 'emocionado', dir: -1 };
  else if (t < L.acta) p = { x: -640 + pasoSK('pliego', 'andar', t - L.puntillas), z: 2196, anim: 'andar', t0: L.puntillas, dir: 1 };
  else { const u = selTSK(t, T.sube, T.sube + .5); p = { x: lerp(xP + 112, xP, eio(u)), z: zP, dir: -1, anim: 'reposo', acta: 0 }; if (u < 1) { p.y = 40 * sm(u) + 64 * Math.sin(u * PI); if (u > 0) p.sombra = false; }
    if (t >= T.cuadra && t < T.cuadra + 1.12) { p.anim = 'cuadra'; p.t0 = T.cuadra; } else if (t >= L.sinaire + .1 && t < L.valido - .15) { p.anim = 'cuadra'; p.t0 = L.sinaire + .1; p.loop = true; }
    else if (t >= T.plom && t < T.plom + .6) { p.anim = 'golpe'; p.t0 = T.plom; } else if (t >= T.plom + .6 && t < T.sube0) p.anim = 'cerrado';
    else if (t >= T.copia0 - .11 && t < T.copia0 + .6) { p.anim = 'planta'; p.t0 = T.copia0 - .11; } else if (t >= T.plom2 && t < T.plom2 + .6) { p.anim = 'golpe'; p.t0 = T.plom2; }
    else if (t >= T.ojo + .2 && t < L.duerme + .7) p.anim = 'cerrado'; else if (t >= L.aprobado + .7 && t < T.ojo + .2) p.anim = 'emocionado';
    else if (selHablaSK('pliego', t)) p.anim = 'hablar'; }
  selMonSK(put_, t, 'pliego', p.x, p.z, op(p.x, p.z, p));
  /* Brusca y la soga (la soga la pinta el decorado hasta E.cabo) */
  let b;
  if (t < L.puntillas) b = { x: SEL_SK.ENT.brusca[0], z: SEL_SK.ENT.brusca[1], anim: 'hundirse', dir: 1, agua: 0 };
  else if (t < L.acta) b = { x: -1078 + pasoSK('brusca', 'andar', t - L.puntillas, { lento: 1.4 }), z: zB, anim: 'andar', lento: 1.4, t0: L.puntillas, dir: 1 };
  else b = { x: xB, z: zB, ...E.bo };
  selMonSK(put_, t, 'brusca', b.x, b.z, op(b.x, b.z, b));
  /* la copia: una hoja en blanco que baja planeando desde Pliego y tapa la denegada */
  if (t >= T.copia0 && t < T.copia1 && typeof negSelloPintaSK === 'function') { const u = selTSK(t, T.copia0, T.copia1), PA = Q.PAPEL, dx = lerp(190, 0, eio(u)) + Math.sin(u * 8) * 26 * (1 - u), alto = lerp(250, PA.alto + 1.5, eio(u)), A = negSelloPintaSK();
    put_(Q.MESA.z1 + .5, () => { if (!A || !A.actas || !A.actas['']) return; const sh = poly3([[PA.x0 + dx * .4, -PA.alto - .6, PA.z0], [PA.x1 + dx * .4, -PA.alto - .6, PA.z0], [PA.x1 + dx * .4, -PA.alto - .6, PA.z1], [PA.x0 + dx * .4, -PA.alto - .6, PA.z1]]); if (sh) { ctx.fillStyle = `rgba(4,8,16,${.3 * u})`; ctx.fill(sh); }
      decNitSK(() => hplane(A.actas[''], PA.x0 + dx, PA.x1 + dx, PA.z0, PA.z1, -alto)); }); }
}
/* la tinta, viva durante la prensa (el reloj del sello está parado y la nube del decorado se queda quieta): volutas que nacen en los
   cantos del dado, suben, se abren y se van. Ninguna nace encima de SKI (x −318): a su izquierda o por el frente */
function selVolutasSK(put_, t) { const T = selSelloTSK(), Q = NEG_SELLO_SK, t0 = T.plom + .15, t1 = T.sube1 + 1.6; if (t < t0 || t > t1) return;
  const env = clamp((t - t0) / .5) * clamp((t1 - t) / 1.6);
  put_(Q.DADO.z0 - 34, () => { ctx.save();
    for (let i = 0; i < 11; i++) { const h = q => hsh(i, q + 520), per = 2.2 + h(1) * 1.6, u = ((t - t0) / per + h(2)) % 1, lado = i % 3;   /* 0: izquierda, 1: frente, 2: derecha */
      const x0 = lado === 0 ? -400 - h(3) * 90 : lado === 2 ? 300 + h(3) * 120 : -240 + h(3) * 470, z = lado === 1 ? Q.DADO.z0 - 20 - h(4) * 50 : Q.EJE[1] - 60 + h(4) * 120;
      const x = x0 + (lado === 0 ? -1 : lado === 2 ? 1 : h(5) - .5) * 90 * u + Math.sin(t * (.9 + h(6)) + i * 2.1) * 22 * u, alto = 44 + (60 + h(7) * 150) * u + Math.sin(t * 1.3 + i) * 8, r = (34 + 70 * u) * (.7 + h(8) * .6);
      const zz = Math.max(z, CAM.z + 50), p = PJ(x, -alto, zz), k = PS(zz), a = env * Math.sin(u * PI) * (.2 + .16 * h(9)) * (lado === 1 ? 1 - .7 * selTSK(t, T.sube0, T.sube0 + .8) : 1); if (a < .01) continue;
      for (const [ox, oy, rr] of [[0, 0, 1], [.55 * Math.cos(t * .8 + i), -.4, .6], [-.5 * Math.sin(t * .7 + i * 3), -.75, .42]]) { const cx = p[0] + ox * r * k, cy = p[1] + oy * r * k, R = r * rr * k, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        g.addColorStop(0, `rgba(44,84,206,${a})`); g.addColorStop(.55, `rgba(40,76,196,${a * .5})`); g.addColorStop(1, 'rgba(40,76,196,0)'); ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2); } }
    ctx.restore(); }); }
/* los insertos del pie: la bota de lado en la platina (el éter la cubre; Grímr alisa el relieve) y la suela */
function selInsertoPieSK(t, n) { const L = SKSEL, e = H / 720, R = v => Math.round(v * e);
  selDegradadoSK('rgb(5,14,28)', 'rgb(14,40,62)', 'rgb(10,28,46)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* al fondo, desenfocado: el haz del rosetón y la cortina */
  { const g = ctx.createRadialGradient(W * .6, H * .32, 0, W * .6, H * .32, H * .85); g.addColorStop(0, 'rgba(130,200,236,.42)'); g.addColorStop(1, 'rgba(130,200,236,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const k = ctx.createLinearGradient(W * .78, 0, W, 0); k.addColorStop(0, 'rgba(30,50,150,0)'); k.addColorStop(1, 'rgba(34,56,160,.4)'); ctx.fillStyle = k; ctx.fillRect(W * .78, 0, W * .22, H); }
  /* la tinta en suspensión: nubes blandas y motas */
  for (let i = 0; i < 5; i++) { const h = q => hsh(i, q + 60), x = W * (h(1) + Math.sin(t * .12 + i * 2) * .05), y = H * (.3 + h(2) * .5 - t * .004 % .2), r = H * (.22 + h(3) * .2), g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(40,80,200,${.14 + .1 * h(4)})`); g.addColorStop(1, 'rgba(40,80,200,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 46; i++) { const h = q => hsh(i, q + 40), x = (h(1) * 1.2 - .1 + Math.sin(t * .3 + i) * .012) * W, y = ((h(2) + t * (.012 + h(3) * .02)) % 1) * H, r = Math.round((1 + h(4) * 2.4) * e); ctx.fillStyle = `rgba(${i % 3 ? '80,130,220' : '170,205,250'},${.16 + .26 * h(5)})`; ctx.fillRect(Math.round(x), Math.round(H - y), r, r); }
  if (n !== 'suela') { const sy = Math.round(H * .5 + 39 * 6 * e), yF = sy - R(92), yN = sy + R(16);
    /* la platina de hierro vista un poco desde arriba (con sus remaches) y, encima, el acta: el pie está dentro del margen */
    ctx.fillStyle = 'rgb(52,68,92)'; ctx.fillRect(0, yF - R(12), W, yN - yF + R(12)); ctx.fillStyle = 'rgb(96,116,146)'; ctx.fillRect(0, yF - R(12), W, R(3));
    { const g = ctx.createLinearGradient(0, yF, 0, yN); g.addColorStop(0, 'rgb(178,190,196)'); g.addColorStop(1, 'rgb(246,240,218)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(W * .13, yF); ctx.lineTo(W, yF); ctx.lineTo(W, yN); ctx.lineTo(W * .07, yN); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = 'rgb(214,70,80)'; ctx.lineWidth = R(3); ctx.beginPath(); ctx.moveTo(W * .185, yF); ctx.lineTo(W * .135, yN); ctx.stroke();
    /* la tinta azul del sello, todavía fresca, tumbada en el papel */
    ctx.save(); ctx.transform(1, 0, -.42, .42, W * .56, yF + R(14)); const px = R(13); ctx.strokeStyle = 'rgb(52,92,200)'; ctx.lineWidth = px; ctx.strokeRect(-px * 3, -px * 3, px * 54, px * 17); ctx.lineWidth = Math.max(1, px * .4); ctx.strokeRect(-px * 1.4, -px * 1.4, px * 50.8, px * 13.8);
    if (typeof pxText === 'function') pxText(ctx, 'DENEGADO', 0, 0, px, 'rgb(52,92,200)'); ctx.restore();
    ctx.fillStyle = 'rgb(60,76,102)'; ctx.fillRect(0, yN, W, H - yN); ctx.fillStyle = 'rgb(126,148,178)'; ctx.fillRect(0, yN, W, R(4)); ctx.fillStyle = 'rgb(40,52,72)'; ctx.fillRect(0, yN + R(40), W, R(6)); ctx.fillStyle = 'rgb(30,40,58)'; ctx.fillRect(0, yN + R(46), W, H);
    for (let k = 0; k < 9; k++) { const x = Math.round((k * .125 + .03) * W); ctx.fillStyle = 'rgb(140,160,188)'; ctx.fillRect(x, yN + R(16), R(9), R(9)); ctx.fillStyle = 'rgb(34,44,62)'; ctx.fillRect(x, yN + R(25), R(9), R(3)); ctx.fillStyle = 'rgb(196,212,232)'; ctx.fillRect(x + R(2), yN + R(18), R(3), R(3)); } }
  else { const g = ctx.createRadialGradient(W * .5, H * .6, 0, W * .5, H * .6, H * .62); g.addColorStop(0, 'rgba(120,96,220,.26)'); g.addColorStop(1, 'rgba(120,96,220,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
  if (n === 'suela') { suelaSK(null, t, { pantalla: [W * .5, H * .6, H * .92], rot: -1.36 + Math.sin(t * .9) * .012, relieve: 1 }); POS.ski = POS.grimr = H * .8; }
  else { const eter = n === 'pie' ? selTSK(t, L.eter + .15, L.eter + 2.0) : 1, rel = n === 'pie' ? sm(selTSK(t, L.eter + 1.5, L.eter + 2.3)) : clamp(1 - (t - L.alisa) / 1.6);
    pieEterSK(null, t, { pantalla: [W * .47, H * .5, Math.round(6 * e)], eter, relieve: rel, dir: 1 });
    if (n === 'pie2') { const u = selTSK(t, L.alisa, L.alisa + 1.6), a = Math.sin(u * PI); if (a > .01) { const cx = W * (.47 + lerp(-.2, .26, u)), cy = H * .56, r = H * .2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(255,190,90,${.5 * a})`); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); ctx.restore(); T0(); } }
    POS.ski = POS.grimr = H * .2; }
  /* viñeta */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(2,6,14,0)'); g.addColorStop(1, 'rgba(2,6,14,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sceneSelloSK(t) { const L = SKSEL, T = selSelloTSK(), P = selPlanoSK(t, T.K), n = P.n;
  if (n === 'pie' || n === 'pie2' || n === 'suela') selInsertoPieSK(t, n);
  else { camSet(selCamSK(t, P, SEL_CAM_SK)); const E = selSelloEstadoSK(t), cerca = ['octavia', 'octaviaB', 'skiA', 'skiB', 'skiC', 'pompa', 'pliegoA', 'soga', 'rueda', 'acta', 'copia', 'puntillas'].includes(n), gala = n === 'boveda' || n === 'final';   /* el coste: las tres capas del agua, solo en la presentación y en la despedida */
    SEL_SK.ligero = cerca;
    selloSK(put, t, { cara: E.cara, cae: E.cae, marca: E.marca, cabo: E.cabo, causticas: gala ? undefined : 0, agua: cerca ? 0 : undefined, rayos: gala || ['octavia', 'octaviaB', 'skiA', 'pliegoA', 'soga', 'puntillas'].includes(n) ? undefined : 0, items: (put_, tt, D) => selSelloItemsSK(put_, t, D, P, E) });
    selOnoSK('¡PLOM!', t, T.plom, 0, 0, 0, { pantalla: [.5, .3], dur: 1.2, k: 3.2, max: 2.6, sube: 8, rot: -.05 }); selOnoSK('¡PLOM!', t, T.plom2, 0, 0, 0, { pantalla: [.5, .3], dur: 1.2, k: 3.2, max: 2.6, sube: 8, rot: .04 });
    if (n === 'rueda' || n === 'dado') for (const c of T.clacs) selOnoSK('clac', t, c, 470, 190, 2180, { dur: .4, k: .9, rot: .06 });
    if (n === 'pompa') selOnoSK('pif', t, L.pompa + .4, -290, 190, 2255, { dur: .6, k: .5, rot: .05 });
    if (POS.ski !== undefined) POS.grimr = POS.ski; }
  fadeTo('#000', Math.max(1 - selTSK(t, L.A, L.A + .5), selTSK(t, L.END - .7, L.END - .05))); }

/* =====================================================================
   8 · PERSONA (SKPER)
   SKI está de lote en el estrado, junto al caballete, de espaldas al mostrador (la etiqueta le cuelga por detrás: así se la descuelgan).
   Don Lenguado va subido a su tarima detrás del mostrador, en el extremo que da al lote (y 153: el sello le cae justo en el tablero). Para la
   etiqueta baja de un salto al estrado, junto a SKI, y vuelve de otro al taburete (TAB: 25 cm más arriba, para que el mazo pegue EN el tablero).
   El mazo solo existe en su mano (subastasSK va con mazo: false): cuando no lo blande lo tiene bajo el mostrador.
   ===================================================================== */
const SEL_PER_SK = { SKI: [-320, 1575], LEN: [-104, 1640, 153], TAB: 178, LEN2: [-216, 1580, 90], PLI: [40, 1530], PLI0: [-235, 1548], BRU: [-520, 1452], REC0: [420, 1330], REC1: [450, 1440], SONDA: null };
function selPersonaTSK() { if (SEL_SK.TP) return SEL_SK.TP; const L = SKPER, T = {};
  T.mart = L.doce + .5; T.planta = L.planta; T.reojo = L.constaE + .15; T.sella0 = L.sella + .75; T.sella = T.sella0 + .27; T.desc0 = L.sella + 1.75; T.descuelga = T.desc0 + .24; T.mart0 = L.sella + 2.72; T.martillo = T.mart0 + .14;
  T.tasas = [1.0, 2.2, 3.4, 4.7].map(d => L.tasas + d); T.rec0 = L.agua - .3; T.paga0 = L.desliza + .2; T.paga1 = L.desliza + 2.2; T.encaja = L.burbuja - .4; T.respira0 = L.burbuja + 1.0;
  T.tarro0 = L.esodije + .1; T.tarro1 = L.lapiz - .1; T.tacha0 = L.lapiz + .3; T.tacha1 = L.lapiz + .9; T.escribe0 = L.lapiz + 1.5; T.escribe1 = L.lapiz + 3.2; T.chis0 = L.chistera + .25; T.chis1 = L.chistera + 1.45; T.va0 = L.rastro + .1;
  T.baja0 = T.sella0 + .57; T.baja1 = T.desc0 - .03; T.sube0 = T.mart0 - .34; T.sube1 = T.mart0 - .06; T.fin = L.rastro + 2.4;
  T.K = [[L.A, 'doce', 1], [L.lote - .3, 'estrado', 1.04], [L.planta - .15, 'mostrador', 1.04], [L.sella - .1, 'actaIns', 1], [T.sella0 - .2, 'mostrador', 1.02], [T.baja0 - .03, 'etiqueta', 1.03], [T.sube0 + .02, 'estrado', 1.02], [L.tasas + .7, 'mostrador2', 1.05],
    [L.gotas - .25, 'skiP', 1.04], [L.agua - .2, 'lenP', 1.03], [L.desliza - .1, 'tarjeta', 1], [L.inversion - .35, 'recA', 1.03], [L.burbuja - .5, 'burbuja', 1.04], [L.ahogado - .25, 'recP', 1.04], [L.esodije - .2, 'skiP2', 1.04],
    [L.esodijeE + .1, 'recB', 1.02], [L.lapiz + .25, 'tarroIns', 1], [L.quehace - .25, 'skiP2', 1.03], [L.revaloriza - .2, 'recB', 1.04], [L.revaloriza + 3.0, 'pieP', 1.04], [L.chistera - .1, 'recB', 1.03], [L.cuidese - .2, 'recA', 1.03], [L.rastro - .1, 'sale', 1], [T.fin, 'skiFin', 1]];
  return SEL_SK.TP = T; }
const SEL_CAMP_SK = {
  doce: (t) => { const L = SKPER, a = cEnc(0, 2298, 2.0, -650, 0, 1100, -420), b = cEnc(0, 1000, .62, -330, -20, -840, -260); return selMezclaSK(a, b, eio(selTSK(t, L.doce + 1.0, L.lote - .5))); },
  general: [0, 1000, .62, -330, -20, -840, -260], estrado: [-235, 1560, 1.35, -330, 10, 520, -280], mostrador: [-40, 1530, 2.3, -265, 10, 950, -250], mostrador2: [22, 1560, 2.9, -276, 20, 1010, -260],
  skiFin: (t) => { const u = eio(selTSK(t, selPersonaTSK().fin, SKPER.END)); return selMezclaSK(cEnc(0, 1560, 1.45, -250, 10, 560, -270), cEnc(-200, 1572, 2.35, -205, 10, 860, -215), u); },
  etiqueta: [-215, 1590, 3.1, -205, 0, 1100, -205], skiP: [-320, 1575, 3.4, -200, 70, 1080, -190], skiP2: [-300, 1575, 3.4, -185, 0, 1080, -190], lenP: [-55, 1640, 3.2, -262, 0, 1120, -250],
  recA: [120, 1480, 1.4, -230, 10, 520, -230], burbuja: [-345, 1575, 3.2, -182, 0, 1080, -186], recP: [330, 1440, 2.0, -205, 0, 760, -200], recB: [300, 1440, 1.7, -175, 0, 700, -190], pieP: [-320, 1575, 3.0, -210, 30, 1050, -170],
  sale: (t) => { const u = selTSK(t, SKPER.rastro - .1, SKPER.END); return cEnc(lerp(420, 700, sm(u)), 1300, .95, -215, -10, 60, -230); } };
/* dónde le queda la burbuja al burbujero y dónde el centro de la escafandra de SKI, desde sus pies (sin pintar) */
function selSondaSK() { if (SEL_PER_SK.SONDA) return SEL_PER_SK.SONDA; const nada = () => { }, S = { burb: [40, 112], ski: [-8, 112] };
  try { const Rb = rep4SerSK(nada, 0, 'burbujero', 0, 1e4, { anim: 'encaja', i: 3, dir: 1, pos: false }), Rs = skiSK(nada, 0, 0, 1e4, { casco: false, espada: 'ganga', burbuja: 1, anim: 'reposo', i: 0, dir: -1, pos: false });
    if (Rb && Rb.burbuja) S.burb = [Rb.burbuja[0], Rb.burbuja[1]]; if (Rs && Rs.burbuja) S.ski = [Rs.burbuja.centro[0], Rs.burbuja.centro[1]]; } catch (e) { }
  return SEL_PER_SK.SONDA = S; }
/* el tablero del mostrador, de cerca (para los insertos): madera a tablas, pintada una vez */
function selTableroSK() { if (SEL_PER_SK.tab) return SEL_PER_SK.tab; const w = 320, h = 180, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const tb = Math.floor(y / 36), xx = x + tb * 57, v = hsh(Math.floor(xx / 3), tb * 7 + Math.floor(y / 2) * 0) * .5 + hsh(Math.floor(xx / 11), tb) * .5, junta = y % 36 === 0 || (xx % 140 === 0), nudo = Math.hypot((xx % 140) - 70, (y % 36) - 18) < 4 && hsh(Math.floor(xx / 140), tb + 3) > .6;
      const k = junta ? .45 : nudo ? .6 : .82 + v * .3, q = (y * w + x) * 4; d[q] = 92 * k; d[q + 1] = 60 * k; d[q + 2] = 44 * k; d[q + 3] = 255; }
  g.putImageData(im, 0, 0); return SEL_PER_SK.tab = c; }
function selFondoTableroSK(t, osc = .34) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(selTableroSK(), 0, 0, W, H); ctx.fillStyle = `rgba(6,22,40,${osc})`; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(2,6,14,0)'); g.addColorStop(1, 'rgba(2,6,14,.72)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un punto de la curva (la misma de recRastroSK) que pasa por pts, en la fracción f */
function selCurvaSK(pts, f) { const n = pts.length - 1, q = clamp(f) * n, i = Math.min(n - 1, Math.floor(q)), s = q - i, p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)], s2 = s * s, s3 = s2 * s;
  const g = k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * s + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * s2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * s3); return [g(0), g(1)]; }
/* los insertos de la subasta: el acta que lee don Lenguado, la tarjeta mojada con sus cuarenta sellos y la etiqueta del tarro */
function selInsertoPerSK(t, n, P) { const L = SKPER, T = selPersonaTSK(), e = H / 720;
  if (n === 'actaIns') { selFondoTableroSK(t); rep4InsertoPintaSK('acta', { que: { sello: 'aprobado' }, x: .5 + .004 * Math.sin(t * .8), y: .52 - .02 * sm(P.u), esc: 4 }); POS.lenguado = H * .2; }
  else if (n === 'tarjeta') { selFondoTableroSK(t); const u = 1 - Math.pow(1 - selTSK(t, T.paga0, T.paga1 - .5), 3), cx = lerp(W * 1.32, W * .52, u), cy = H * (.53 + .02 * (1 - u)), an = Math.round(780 * e);
    /* el rastro mojado que deja */
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(cx, 0, W, 0); g.addColorStop(0, 'rgba(170,230,214,.26)'); g.addColorStop(1, 'rgba(170,230,214,.05)'); ctx.fillStyle = g; ctx.fillRect(cx, cy - an * .26, W - cx, an * .52);
    ctx.fillStyle = 'rgba(220,255,244,.2)'; for (let k = 0; k < 7; k++) ctx.fillRect(Math.round(cx + an * .5 + hsh(k, 3) * (W - cx)), Math.round(cy - an * .24 + hsh(k, 5) * an * .46), Math.round((10 + hsh(k, 7) * 30) * e), Math.round(2 * e)); ctx.restore(); T0();
    recTarjetaSK(null, t, 0, 0, 0, { pantalla: [cx, cy, an], sellos: 40, rot: -.05 * (1 - u) }); POS.recolectora = H * .8; }
  else { selDegradadoSK('rgb(6,18,32)', 'rgb(16,44,62)', 'rgb(10,28,44)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < 30; i++) { const h = q => hsh(i, q + 80), x = h(1) * W, y = ((h(2) + t * (.02 + h(3) * .03)) % 1) * H, r = Math.round((1 + h(4) * 2) * e); ctx.fillStyle = `rgba(170,230,240,${.1 + .16 * h(5)})`; ctx.fillRect(Math.round(x), Math.round(H - y), r, r); }
    ctx.fillStyle = 'rgb(54,34,30)'; ctx.fillRect(0, Math.round(H * .93), W, H); ctx.fillStyle = 'rgb(96,62,48)'; ctx.fillRect(0, Math.round(H * .93), W, Math.round(4 * e)); ctx.restore(); T0();
    recTarroSK(null, t, 0, 0, { pantalla: [W * .5, H * .93 + 14 * e * lerp(1, 0, sm(P.u)), Math.round(lerp(13, 14, sm(P.u)) * e)], kg: '4,9 kg', kg2: '6,3 kg', tacha: selTSK(t, T.tacha0, T.tacha1), escribe: selTSK(t, T.escribe0, T.escribe1) });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(2,6,14,0)'); g.addColorStop(1, 'rgba(2,6,14,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); POS.recolectora = H * .2; POS.ski = POS.grimr = H * .2; } }
function selPersonaItemsSK(put_, t, D, P) { const L = SKPER, T = selPersonaTSK(), n = P.n, [xs, zs] = SEL_PER_SK.SKI, op = (x, z, ex) => ({ ...D.opcSK(x, z), ...ex });
  /* el público: las gradas y la primera fila */
  const at = t >= T.paga0 - .3;
  (D.gradas || []).forEach((g, k) => { const [x, alto, z] = g, id = 'pez' + (1 + (k * 5 + (k >> 2) * 3) % 8); rep4SerSK(put_, t, id, x, z, { y: alto, anim: at && (k % 3) ? 'atiende' : 'sienta', t0: -hsh(k, 9) * 7, dir: x < 0 ? 1 : -1, pos: false, habla: false, n: String((k * 37 + 11) % 100).padStart(2, '0'), sombra: false }); });
  (D.butacas || []).forEach((g, k) => { const [x, alto, z] = g; if (x >= 700 || x > -400) return; rep4SerSK(put_, t, 'pez' + (1 + (k * 3 + 2) % 8), x, z, { y: alto, anim: at ? 'atiende' : 'sienta', t0: -hsh(k, 4) * 5, dir: 1, pos: false, habla: false, sombra: false }); });
  /* la Recolectora: en su hueco de primera fila (con el tarro en la butaca de al lado) y luego junto al mostrador */
  const [x0, z0] = SEL_PER_SK.REC0, [x1, z1] = SEL_PER_SK.REC1, uR = eio(selTSK(t, T.rec0, T.paga0)), va = selTSK(t, T.va0, L.END - 1.5), SAL = [[x1, z1], [x1 + 70, z1 - 110], [800, 1170], [1200, 1080], [1750, 1040]], fS = (va < .3 ? va * va / .6 : va - .15) / .85, pS = selCurvaSK(SAL, fS), xR = va > 0 ? pS[0] : lerp(x0, x1, uR), zR = va > 0 ? pS[1] : lerp(z0, z1, uR);
  const r = { dir: t >= L.rastro - .1 ? 1 : -1, anim: 'sentada' };
  if (t >= T.rec0) { r.tarro = 0; r.anim = uR < 1 ? 'desliza' : 'reposo';
    if (t >= T.paga0 && t < L.burbuja - .5) { r.anim = 'paga'; r.u = selTSK(t, T.paga0, T.paga1 - .4) * (1 - selTSK(t, L.inversionE - .2, L.burbuja - .6)); r.sellos = 40; r.hacia = [xR - 150, 204]; }
    else if (t >= T.tarro0 && t < T.tarro1) { r.anim = 'tarro'; r.u = selTSK(t, T.tarro0, T.tarro1); }
    else if (t >= T.tarro1 && t < L.chistera - .1) { r.tarro = 1; r.kg = '4,9 kg'; r.kg2 = '6,3 kg'; r.tacha = selTSK(t, T.tacha0, T.tacha1); r.escribe = selTSK(t, T.escribe0, T.escribe1); if (t < T.escribe1 + .4) { r.anim = 'lapiz'; r.u = selTSK(t, T.tarro1, T.tarro1 + .35) * (1 - selTSK(t, T.escribe1, T.escribe1 + .4)); } }
    else if (t >= L.chistera - .1) { r.tarro = t < L.rastro - .1 ? 1 : 0; if (r.tarro) { r.kg = '4,9 kg'; r.kg2 = '6,3 kg'; r.tacha = 1; r.escribe = 1; } /* el saludo entero: se la quita (u .5, en alto) y se la encaja (u .9 en SKPER.chistera) */
      if (t < T.chis1 + .2) { r.anim = 'chistera'; r.u = selTSK(t, T.chis0 - .2, T.chis0 + .95); } else if (t >= T.va0) r.anim = 'desliza'; } }
  else recTarroSK(put_, t, D.tarro[0], D.tarro[2], { y: D.tarro[1], kg: '4,9 kg' });
  if (va > 0) recRastroSK(put_, t, SAL, { hasta: fS, a: .9 });
  else if (uR > 0) recRastroSK(put_, t, [[x0 + 40, z0], [(x0 + x1) / 2, (z0 + z1) / 2 + 20], [x1 + 40, z1]], { hasta: uR, a: .7 });
  if (va > 0 && uR >= 1) recRastroSK(put_, t, [[x0 + 40, z0], [(x0 + x1) / 2, (z0 + z1) / 2 + 20], [x1 + 40, z1]], { hasta: 1, a: .7 });
  if (xR < 1740) recolectoraSK(put_, t, xR, zR, r);
  /* don Lenguado: en su tarima; baja de un salto junto a SKI, le descuelga la etiqueta y vuelve de otro salto al taburete, a dar el martillazo */
  { const [xa, za, ya] = SEL_PER_SK.LEN, [xc, zc, yc] = SEL_PER_SK.LEN2, yT = SEL_PER_SK.TAB; let xl = xa, zl = za, yl = t >= T.sube1 ? yT : ya;
    const l = { dir: t < L.planta - .15 || (t >= L.gotas - .3 && t < L.desliza) ? -1 : 1, anim: 'reposo' };
    if (t >= T.baja0 && t < T.baja1) { const u = selTSK(t, T.baja0, T.baja1); xl = lerp(xa, xc, u); zl = lerp(za, zc, u); yl = lerp(ya, yc, u) + 46 * Math.sin(u * PI); l.dir = -1; l.anim = 'andar'; l.t0 = T.baja0; l.sombra = false; }
    else if (t >= T.baja1 && t < T.sube0) { xl = xc; zl = zc; yl = yc; l.dir = -1; if (t < T.desc0) l.i = 0; else { l.anim = 'descuelga'; l.t0 = T.desc0; } }
    else if (t >= T.sube0 && t < T.sube1) { const u = selTSK(t, T.sube0, T.sube1); xl = lerp(xc, xa, u); zl = lerp(zc, za, u); yl = lerp(yc, yT, u) + 52 * Math.sin(u * PI); l.dir = 1; l.anim = 'reojo'; l.hoja = 'etiqueta'; l.sombra = false; }
    else if (t >= T.mart && t < L.planta + .3) { l.anim = 'martillo'; l.t0 = T.mart; }
    else if (t >= T.reojo && t < T.sella0) { l.anim = 'reojo'; l.hoja = 'acta'; l.hojaSello = 'aprobado'; }
    else if (t >= T.sella0 && t < T.baja0) { l.anim = 'sella'; l.t0 = T.sella0; }
    else if (t >= T.sube1 && t < T.mart0) { l.anim = 'martillo'; l.i = 4; }
    else if (t >= T.mart0 && t < T.mart0 + .5) { l.anim = 'martillazo'; l.t0 = T.mart0; }
    else if (selHablaSK('lenguado', t)) l.anim = 'hablar';
    else if (t >= T.paga1 - .6 && t < L.burbuja) l.anim = 'reojo';
    selMonSK(put_, t, 'lenguado', xl, zl, { ...D.opcSK(xl, zl), ...l, y: yl }); }
  /* un timbre por tasa, en el tablero */
  { const nt = T.tasas.filter(q => t >= q).length; if (nt > 0 && t < L.END) rep4UtilSK(put_, t, 'timbres', 132, D.mostrador.alto + 1, 1526, { n: nt, sombra: false }); }
  /* Pliego: al pie del mostrador y, de un salto, encima */
  { const [xp, zp] = SEL_PER_SK.PLI, [xq, zq] = SEL_PER_SK.PLI0, enc = t >= L.planta - .15, p = enc ? { x: xp, z: zp, y: D.mostrador.alto, dir: -1, anim: 'reposo', acta: 1, actaSello: 1, sombra: false } : { x: xq, z: zq, y: D.estrado.alto, dir: 1, anim: 'reposo' };
    if (enc) { if (t < L.planta + .66) { p.anim = 'planta'; p.t0 = L.planta; delete p.acta; delete p.actaSello; if (t < L.planta) p.i = 0; } else if (t >= T.reojo && t < T.sella0) p.acta = 0; if (p.anim === 'reposo') { if (selHablaSK('pliego', t)) p.anim = 'hablar'; else if (t >= L.tasas + .6 && t < L.tasasE + .3) p.anim = 'cuentas'; else if (t >= L.gotas && t < L.desliza) p.anim = 'emocionado'; } }
    selMonSK(put_, t, 'pliego', p.x, p.z, { ...D.opcSK(p.x, p.z), ...p }); }
  /* SKI, de lote */
  { const izq = t < T.desc0 + .9 || (t >= L.burbuja - .9 && t < L.porque - .7), s = { y: D.estrado.alto, dir: izq ? -1 : 1, anim: 'sinAire', t0: L.A, etiqueta: t < T.descuelga ? 1 : 0 };
    if (t >= T.desc0 - .5 && t < T.desc0 + .9) { s.anim = 'reposo'; s.expr = 'alarma'; }
    if (t >= L.burbuja - .9) { s.anim = 'reposo'; if (t >= L.burbuja && t < L.burbuja + .8) s.pop = L.burbuja; if (t >= T.respira0 && t < T.respira0 + 1.2) { s.anim = 'respira'; s.t0 = T.respira0; } if (n === 'pieP' || t >= L.END - 1.7) s.anim = 'miraPie'; }
    selSkiSK(put_, t, xs, zs, { ...D.opcSK(xs, zs), ...s });
    /* el burbujero: llega por la izquierda con la burbuja nueva y se la encaja */
    if (t >= L.inversion && t < L.lapiz) { const Z = selSondaSK(), xb = xs + Z.ski[0] - Z.burb[0], yb = D.estrado.alto + Math.max(0, Z.ski[1] - Z.burb[1]), cerca = t >= L.burbuja - .5, uv = selTSK(t, L.inversion, L.burbuja - .6);
      const b = cerca ? { x: xb, y: yb, dir: 1, anim: 'reposo' } : { x: lerp(-1000, -470, uv), y: 0, dir: 1, anim: 'andar' };
      if (cerca && t < T.encaja) { b.anim = 'encaja'; b.i = Math.floor(t * 2.5) % 2; } else if (cerca && t < T.encaja + .8) { b.anim = 'encaja'; b.t0 = T.encaja; }
      const zb = cerca ? zs + 2 : 1470; selMonSK(put_, t, 'burbujero', b.x, zb, { ...D.opcSK(b.x, zb), ...b, pos: false, habla: false }); } }
  /* Brusca, a lo suyo */
  { const [xb, zb] = SEL_PER_SK.BRU; selMonSK(put_, t, 'brusca', xb, zb, { ...D.opcSK(xb, zb), anim: 'hundirse', dir: 1, agua: 0 }); }
}
function scenePersonaSK(t) { const L = SKPER, T = selPersonaTSK(), P = selPlanoSK(t, T.K), n = P.n;
  if (n === 'actaIns' || n === 'tarjeta' || n === 'tarroIns') selInsertoPerSK(t, n, P);
  else { camSet(selCamSK(t, P, SEL_CAMP_SK)); const cerca = !['doce', 'general', 'recA', 'estrado', 'sale', 'skiFin'].includes(n), gala = n === 'doce' || n === 'general'; SEL_SK.ligero = cerca;
    subastasSK(put, t, { hora: 12, lote: 31, mazo: false, causticas: gala ? undefined : 0, agua: cerca ? 0 : undefined, rayos: gala ? undefined : 0, items: (put_, tt, D) => { selPersonaItemsSK(put_, t, D, P); } });
    selOnoSK('¡PAM!', t, T.sella, -60, 262, 1600, { dur: .3, k: .8 }); selOnoSK('¡TOC!', t, T.martillo, 30, 330, 1600, { dur: .6, k: 1.5, sube: 8, rot: .05 }); selOnoSK('POP', t, L.burbuja, SEL_PER_SK.SKI[0] - 10, 250, 1570, { dur: .5, k: .7 });
    if (n === 'pieP') POS.recolectora = H * .8;
    if (POS.ski !== undefined) POS.grimr = POS.ski; }
  fadeTo('#000', Math.max(1 - selTSK(t, L.A, L.A + .35), selTSK(t, L.END - .9, L.END - .05))); }

/* =====================================================================
   LOS INSTANTES PARA EL SONIDO
   La forma y las claves son las de api/api_c.txt; lo que mi imagen no fija (campanadas, golpes) no se publica.
   SKSEL: ronca [ ] cada ronquido de Octavia (calla durante las líneas) · pasos [ ] las puntillas · acta: Pliego cae en la platina ·
     cuadra [3] los toques de lengua · muerde: Brusca cierra la boca en la soga · tira [desde, hasta] · plom: el sello toca ·
     levanta [desde, hasta]: el sello sube (al final se lee DENEGADO) · eter {t0, dur}: el éter cubre el pie · alisa: Grímr empieza a alisar (1,6 s) ·
     pif [ ]: la pompa · rueda [desde, hasta] · clacs [6]: un diente por cara · copia: Pliego suelta la hoja nueva · tira2 [desde, hasta] ·
     plom2: el sello toca · aprobado: se lee APROBADO · ojo [abre, mira el acta, mira el sello, mira los márgenes] · duerme: se le cierra.
   SKPER: planta: el lacre de Pliego · sella: el ¡PAM! de don Lenguado · descuelga: coge la etiqueta · martillo: el martillazo ·
     tasas [4]: un timbre por tasa · desliza [desde, hasta]: la tarjeta por el tablero · burbuja: el POP · respira ·
     lapiz [tacha0, tacha1, escribe0, escribe1] · chistera: se la encaja · rastro [desde, hasta].
   ===================================================================== */
function selTiemposSK() { const L = SKSEL, P = SKPER, T = selSelloTSK(), Q = selPersonaTSK();
  return { SKSEL: { ronca: T.ronca.slice(), pasos: T.pasos.slice(), acta: T.sube + .5, cuadra: [T.cuadra + .14, T.cuadra + .42, T.cuadra + .7], muerde: T.muerde + .36, tira: [T.tira, T.plom - .1], plom: T.plom, levanta: [T.sube0, T.sube1],
      eter: { t0: L.eter + .15, dur: 1.85 }, alisa: L.alisa, pif: [L.pompa + .4], rueda: [T.rueda0, T.rueda1], clacs: T.clacs.slice(), copia: T.copia0, tira2: [T.tira2, T.plom2 - .1], plom2: T.plom2, aprobado: L.aprobado - .05,
      ojo: [T.ojo, L.ojo + .6, L.ojo + 1.0, L.ojo + 1.6], duerme: L.duerme + .5 },
    SKPER: { planta: Q.planta + .38, sella: Q.sella, descuelga: Q.descuelga, martillo: Q.martillo, tasas: Q.tasas.slice(), desliza: [Q.paga0, Q.paga1 - .5], burbuja: P.burbuja, respira: Q.respira0 + .3,
      lapiz: [Q.tacha0, Q.tacha1, Q.escribe0, Q.escribe1], chistera: Q.chis0 + (Q.chis1 - Q.chis0) * .68, rastro: [Q.va0, P.END - 1.5] } }; }
