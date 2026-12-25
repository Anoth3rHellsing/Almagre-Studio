/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · 11 · ME LOS APRENDO y 12 · UN ARO (D51) · sceneAprendoSK (SKMEL) · sceneAroSK (SKARO) · aprTiemposSK() · prefijo apr / APR_
   LOS NUEVE: Grímr pide algo por favor; las runas se encienden una vez por nombre. LA MERMA: ella tacha SKI y escribe MERMA. LA DESPEDIDA: sopla dos veces y no sale nada; el hilito es de Merma.
   UN ARO: el almacén en silencio, el sexto, el espejo, la losa (17_espejo13.js), negro y créditos.
   SKI no respira nunca: ni pecho ni vaho. Ninguna cara suya de cerca: «Lo he gastado» se rueda sobre la de Merma. En el hilito, SKI a la IZQUIERDA y Merma a la derecha, siempre.
   ===================================================================== */
const APR_SK = { m: null, a: null, lz: {} };
const aprClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, aprSuSK = u => { u = aprClSK(u); return u * u * (3 - 2 * u); }, aprTrSK = (t, a, b) => aprSuSK((t - a) / Math.max(1e-6, b - a)), aprLiSK = (t, a, b) => aprClSK((t - a) / Math.max(1e-6, b - a));
const APR_PASO_SK = 3.25 * 2.6;                                             /* lo que avanza cada cuadro de andar, en cm: con `recorrido`, el pie no resbala */
/* dónde está cada uno (nadie se teletransporta). Alcoba: el tarro grande, en x −560; la puerta, en 296 */
const APR_SITIO_SK = { capa: [-478, 822], ultimo: [-556, 846], junto: [-470, 806], reco: [-216, 838], puerta: [292, 688], ski: [-110, 110], merma: [-52, 100], hoyo: [-8, 116, 50], brusca: [-262, 96], pliego: [-214, 150], fuera: [-330, 158] };

/* =====================================================================
   1 · LOS PLANOS: [desde, nombre, { arriba: 1 }] (arriba: el bocadillo, en lo alto del cuadro)
   ===================================================================== */
function aprPlanosSK() { if (APR_SK.m) return APR_SK.m; const M = SKMEL, N = nombresSK(), S = pfffSK().filter(p => p.t > M.sopla && p.t < M.tenga).map(p => p.t); return APR_SK.m = [
  /* los nueve */ [M.A, 'capa'], [M.lavuelta - .12, 'mira'], [M.giran, 'giran'], [M.nueve, 'nueve'], [N[4] - .2, 'runas'], [M.anotas - .16, 'anotas', { arriba: 1 }],
  /* lo suyo */ [M.puerta, 'puerta'], [M.lomio - .1, 'lomio'], [M.cuando, 'cuando', { arriba: 1 }], [M.callan, 'callan'], [M.lavandolos - .1, 'lavandolos', { arriba: 1 }],
  /* la merma */ [M.duerme, 'duerme'], [M.sinsitio - .15, 'sinsitio'], [M.grande, 'grande'], [M.tacha - .05, 'lapiz'], [M.tacha + .72, 'tacha'], [M.tacha + 5.3, 'insulto'], [M.camino, 'camino'], [M.camino + 2.85, 'novendo'],
  /* la despedida */ [M.despedida, 'despedida'], [M.despedida + 1.75, 'tira'], [M.haga - .14, 'haga', { arriba: 1 }], [M.sopla, 'sopla'], [S[0] + .95, 'esperan'], [M.nada + .25, 'nada'], [M.acabado - .3, 'acabado'], [M.piensa - .05, 'piensa'],
  [M.hilito - .55, 'hilito'], [S[2] + .22, 'llega'], [M.tenga - .22, 'tenga'], [M.quieto - .15, 'quieto', { arriba: 1 }], [M.aviso - .2, 'aviso', { arriba: 1 }], [M.dondevamos, 'donde', { arriba: 1 }],
  [M.suelo - .05, 'suelo'], [M.cuidese - .8, 'cuidese'], [M.espera, 'espera', { arriba: 1 }], [M.nocab, 'nocab'], [M.caen, 'caen']]; }
function aprAroPlanosSK() { if (APR_SK.a) return APR_SK.a; const O = SKARO; return APR_SK.a = [
  [O.A, 'nave'], [O.A + 2.7, 'pies'], [O.teoido - .16, 'teoido', { arriba: 1 }], [O.porti - .14, 'porti', { arriba: 1 }], [O.anotando - .14, 'anotando', { arriba: 1 }], [O.suspiro - .1, 'suspiro'],
  [O.sexto, 'paso'], [O.saludo + .22, 'sexto'], [O.espejo, 'espejo'], [O.piedra, 'losa'], [O.negro, 'negro'], [O.creditos, 'creditos']]; }
function aprPlanoSK(t) { const L = t >= SKARO.A ? aprAroPlanosSK() : aprPlanosSK(), fin = t >= SKARO.A ? SKARO.END : SKMEL.END; let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n: L[i][1], i, a, b, e: t - a, u: aprClSK((t - a) / (b - a)), ...(L[i][2] || {}) }; }
/* el lado del bocadillo: solo donde el actor no lo ha puesto ya bien */
const aprLadosSK = P => { const y = P.arriba ? H : 0; for (const w of ['ski', 'grimr', 'recolectora', 'merma']) POS[w] = y; };

/* =====================================================================
   2 · LOS TIEMPOS FINOS (los lee la música: 65_musica.js)
   ===================================================================== */
/* lo andado en el almacén (cm), por tramos: deprisa no va nadie. Cada paso, un pie: 4 cuadros de andar */
const APR_VEL_SK = 50;
const aprPasoCmSK = () => APR_PASO_SK * 4;
/* los pies que se oyen: del principio a que se para a suspirar; y otra vez delante de los nueve, hasta el saludo; y al irse */
function aprPasosSK() { const O = SKARO, L = [], T = aprPasoCmSK() / APR_VEL_SK; for (let t = O.A + T; t < aprParaSK(); t += T) L.push(t); const T2 = aprPasoCmSK() / APR_VELN_SK; for (let t = O.sexto + T2 * .5; t < aprLlegaSK() + .02; t += T2) L.push(t); for (let t = aprSigueSK() + T2 * .6; t < O.espejo; t += T2) L.push(t); return L.map(v => +v.toFixed(2)); }
const aprParaSK = () => SKARO.suspiro - .15, APR_VELN_SK = 72, aprLlegaSK = () => SKARO.saludo + .2, aprSaludaSK = () => SKARO.saludo + .85, aprSigueSK = () => SKARO.saludo + 3.05;
const aprAndadoSK = t => APR_VEL_SK * Math.max(0, Math.min(t, aprParaSK()) - SKARO.A);
function aprTiemposSK() { const M = SKMEL, O = SKARO, pf = pfffSK().filter(p => p.t > M.sopla && p.t < M.tenga).map(p => p.t), va = [], R = RESP_SK; for (let t = O.empana; t < O.aro - .5; t += R) va.push(+t.toFixed(2)); return {
  SKMEL: {
    recoge: aprCapaT0SK() + .3,                                   /* la mano coge la capa, encima del tarro grande */
    hombros: M.capa + 2.2,                                        /* y se la echa a los hombros */
    giran: [M.giran + .55, M.giran + 3.55, M.nueve + .02],       /* cada tarro que se oye girar: EYVIND · SIXTEN · el último (los de en medio, entre planos) */
    pone: [M.giran + 1.75, M.giran + 4.75, M.nueve + .62],       /* …y el culo del tarro, que vuelve a posarse */
    luces: nombresSK(),                                          /* las nueve luces de las runas, una por nombre */
    dedal: M.suelo + .55,                                        /* ella se quita el dedal */
    tacha: [M.tacha + 1, M.tacha + 1.9], escribe: [M.tacha + 2.5, M.tacha + 4.5],   /* el lápiz: tacha SKI · escribe MERMA */
    desliza: [M.despedida + .5, M.despedida + 1.9],              /* Merma, por el barro, hasta la capa */
    tira: M.despedida + 2.55,                                    /* tira de la capa: dos tirones */
    agacha: M.sopla,                                             /* SKI, rodilla en tierra */
    mudos: pf.slice(0, 2),                                       /* los dos soplidos: no suena nada */
    hincha: M.hilito + .5, hilito: pf[2], llega: aprLlegaHSK(),  /* Merma se hincha · el hilito · le da en la máscara */
    levanta: M.aviso - .15,                                      /* SKI se pone de pie */
    suelo: M.suelo + .25,                                        /* se abre el suelo */
    caen: M.caen + .55 },                                        /* caen: Brusca y Pliego en + .2; él, aquí */
  SKARO: {
    pasos: aprPasosSK(),                                         /* cada pie. Entre ellos, nada: es lo que falta */
    runas: O.runas + .35,                                        /* se encienden las runas */
    para: aprParaSK(), suspiro: [O.suspiro + .8, O.suspiro + 2.6],   /* se para · los hombros suben y bajan (mudo) */
    llega: aprLlegaSK(),                                         /* se para delante del sexto */
    saludo: aprSaludaSK() + .56, baja: aprSaludaSK() + 1.4,      /* dos dedos en el ala que no está · la mano baja */
    sigue: aprSigueSK(),                                         /* sigue andando */
    corcho: O.espejo + 1.78, pluma: [O.espejo + 2.1, O.espejo + 3],  /* el frasco se cierra solo · la etiqueta se escribe sola */
    vaho: va,                                                    /* cada vez que se empaña el cristal */
    aro: O.aro + 1.5, deshace: O.aro + 6,                        /* sale el aro · se deshace */
    losa: O.piedra, anota: [O.piedra + 1.9, O.piedra + 2.8], queda: O.queda,   /* la losa, muda · «Se anota.», letra a letra · nada */
    negro: O.negro, creditos: O.creditos, titulo: O.creditos + .25 } }; }
/* recogeCapa: 9 cuadros de .15; en el quinto la lleva puesta, y ese es el instante de capaSK */
const aprCapaT0SK = () => SKMEL.capa + 2.2 - .75;
const aprLlegaHSK = () => aprPlanosSK().find(p => p[1] === 'llega')[0] + .75;

/* =====================================================================
   3 · SKI, SUS RUNAS Y LOS PEQUEÑOS
   ===================================================================== */
/* lo encendidas que están las runas: con cada nombre, y mientras habla Grímr */
function aprRunasSK(t) { let g = t > SKMEL.nueve && t < SKMEL.anotas ? nombreSK(t) : 0; for (const d of DLG) if (d.who === 'grimr' && t > d.t - .25 && t < (d.end ?? d.t + 3) + .4) g = Math.max(g, Math.min(aprTrSK(t, d.t - .25, d.t + .1), 1 - aprTrSK(t, (d.end ?? d.t + 3) - .1, (d.end ?? d.t + 3) + .4))); if (t > SKARO.runas - .1 && t < SKARO.porti) g = Math.max(g, .85 * aprTrSK(t, SKARO.runas + .25, SKARO.runas + .7) * (1 - aprTrSK(t, SKARO.porti - .5, SKARO.porti))); return g; }
/* SKI. o: lo de ski13SK, y halo (la bruma de detrás; false, sin ella), cara (luzCaraSK), brillo (cuánto ámbar) */
function aprSkiSK(P, t, x, z, D, o = {}) { const { halo, cara, brillo, ...q } = o, g = aprRunasSK(t), detras = q.vista === 'espalda'; if (halo !== false) luzHaloSK(P, x, z, t, { k: halo ?? 1 });
  const R = ski13SK(P, t, x, z, { ...skiEstadoSK(t), ...(D ? D.opcSK(x, z) : {}), ...(g > .12 && !detras ? { runas: .1 + .72 * g } : {}), ...q }); if (!R) return R; if (cara !== 0) luzCaraSK(R, t, { k: (cara ?? .6) * (1 - .6 * g) });
  if (g > .01 && R.cara && z - CAM.z > 15) { const s = PS(z), p = PJ(R.cara[0], -R.cara[1], z), k = g * (brillo ?? 1); luzBrillaSK(() => { esjGloSK(ctx, p[0], p[1], aprClSK(46 * s, 20, 360), .26 * k, [255, 150, 60]); if (!detras) esjGloSK(ctx, p[0], p[1] - 3 * s, aprClSK(13 * s, 6, 100), .16 * k, [255, 196, 104]); }); }
  return R; }
/* quién duerme en cada tarro de la alcoba: los tres, y Merma en el grande, encima del cojín */
function aprDentroSK(t) { const f = {}, L = (x, z, a) => luzActorSK(x, z, t, { y: a, alto: 14 }); for (const id of ['bruto', 'neto', 'tara']) f[id] = (P, R) => { const [x, a, z] = R.fondo; peqSK(P, t, id, x, z, { y: a, anim: 'duerme', vista: 'tres4', dir: 1, ...L(x, z, a), sombra: false }); };
  return { dentro: f, grande: { giro: .3, ...(mermaSK(t) !== 'cojin' ? {} : { dentro: (P, R) => { const [x, a, z] = R.fondo; peqSK(P, t, 'merma', x - 11, z, { y: a, anim: 'duerme', vista: 'tres4', dir: 1, ...L(x, z, a), sombra: false }); } }) } }; }
/* LOS HACES DE LUZ DE LA ALCOBA, horneados: frsHacesSK pinta cada cuadro veinte degradados grandes en «lighter», que es lo más caro de estos planos tan cerrados. Como cada haz está de pie
   en z = 850, basta una textura por haz (en cm del mundo, un píxel cada 3): aquí solo se mece y late, con los mismos números. La mancha del suelo, igual que la suya */
const APR_HAZ_SK = { x: [-470, -270, -40, 150], w: [34, 58, 46, 30], a: [.26, .4, .36, .22], c: -96, z: 850, alto: 470, cm: 3 };
function aprHazLzSK(i) { const k = 'haz' + i; return APR_SK.lz[k] || (APR_SK.lz[k] = (() => { const Q = APR_HAZ_SK, w = Q.w[i], x0 = Q.c - w * 1.875 - 6, x1 = w * .75 + 6, c = mk(Math.ceil((x1 - x0) / Q.cm), Math.ceil(Q.alto / Q.cm)), g = c.getContext('2d'); g.scale(1 / Q.cm, 1 / Q.cm); g.translate(-x0, 0); g.globalCompositeOperation = 'lighter';
  for (const [e, al] of [[1.25, .16], [1.05, .2], [.85, .22], [.62, .22], [.38, .2]]) { const q = g.createLinearGradient(0, 0, 0, Q.alto); q.addColorStop(0, `rgba(130,164,255,${al})`); q.addColorStop(.55, `rgba(120,170,255,${al * .7})`); q.addColorStop(1, `rgba(120,190,255,${al * .25})`); g.fillStyle = q; g.beginPath(); g.moveTo(-w * e * .6, 0); g.lineTo(w * e * .6, 0); g.lineTo(Q.c + w * e * 1.5, Q.alto); g.lineTo(Q.c - w * e * 1.5, Q.alto); g.fill(); }
  c.x0 = x0; return c; })()); }
function aprHacesSK(P, t) { const Q = APR_HAZ_SK; frsLuzAguaSK(P, t, FRS_ALC_SK.x0, FRS_ALC_SK.x1, .5, .36);
  P(8.7e4, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; for (let i = 0; i < 4; i++) { const x = Q.x[i] + 16 * Math.sin(t * (.31 + i * .07) + i * 2.1), a = Q.a[i] * (.8 + .2 * Math.sin(t * .8 + i * 1.7)), c = aprHazLzSK(i), p = frsPxSK(x + c.x0, Q.alto, Q.z), an = c.width * Q.cm * p[2], al = c.height * Q.cm * p[2];
    if (p[0] < W && p[0] + an > 0 && p[1] + al > 0) { ctx.globalAlpha = a; ctx.drawImage(c, p[0], p[1], an, al); ctx.globalAlpha = 1; }
    if (frsPxSK(x, 0, 860)[1] < H) for (const [e, k] of [[1.5, .34], [1, .4], [.6, .4]]) { const L = []; for (let n = 0; n < 22; n++) { const b = n / 22 * TAU; L.push([x + Q.c * 1.15 + Math.cos(b) * Q.w[i] * 1.9 * e, .3, 770 + Math.sin(b) * 84 * e]); } frsCaraSK(ctx, L, [120, 176, 255], a * k); } } ctx.restore(); T0(); }); }
const aprAlcobaSK = (t, enc, items, o = {}) => { camSet(typeof enc === 'string' ? frsCamSK('alcoba.' + enc) : Array.isArray(enc[0]) ? frsCamSK(enc[0], enc[1], aprSuSK(enc[2])) : frsCamSK(enc)); const me = mermaSK(t) === 'cojin', q = aprDentroSK(t);
  return frsAlcobaSK(put, t, { ...q, girados: aprGiradosSK(t), agua: 0, ...o, items: (P, tt, D) => { aprHacesSK(P, t); for (const id of ['bruto', 'neto', 'tara']) { const s = D.sitios[id]; if (s) luzPequeSK(s[0], s[2] + 16, s[1], t, id, { duerme: true }); } if (me) luzPequeSK(-560, 196, 922, t, 'merma', { duerme: true, k: 1.2 }); if (items) items(P, D); } }); };
/* los nueve se giran entre planos: al volver del inserto queda el último, y es el que vemos */
const aprGiradosSK = t => { const M = SKMEL; return t < M.giran ? 0 : t < M.nueve ? 2 : 8 + aprTrSK(t, M.nueve - .06, M.nueve + .55); };
/* LA CAPA, encima del tarro grande: le cuelga por delante de la balda hasta 112 cm; al cogerla se escurre hacia la mano. u 0…1 */
function aprCapaLzSK() { return APR_SK.lz.capa || (APR_SK.lz.capa = (() => { const w = 40, h = 62, C = k => SKI_PAL[k], c = decPixSK(w, h, (x, y) => { const X = x + .5 - w / 2, v = y / (h - 1), am = y < 5 ? 9 + y * 1.6 : 15.6 + 1.1 * Math.sin(y * .22 + 1) + (v > .45 ? (v - .45) * 5 : 0), fin = h - 3 - Math.abs(Math.round(3.2 * Math.sin(x * .55) + 2 * Math.sin(x * 1.3 + 1))) - (x > 27 && x < 32 ? 6 : 0); if (Math.abs(X) > am || y > fin) return null; if (Math.abs(X) > am - 1 || y > fin - 1 || y === 0) return C('K');
    const pl = Math.sin(X * (.42 + .1 * v) + Math.sin(y * .06 + X * .05) * 1.4) * (.35 + .65 * v) + (y < 9 ? .75 : 0) + (X < -am * .6 ? .4 : 0) + (hsh(x, y) - .5) * .24; return C(pl > .82 ? 'j' : pl > .1 ? 'h' : pl > -.6 ? 'H' : 'J') || C('H'); }); return c; })()); }
function aprCapaTarroSK(P, t, x) { const t0 = aprCapaT0SK(), u = aprTrSK(t, t0 + .26, t0 + .56); if (u >= .98) return; P(880, () => { const z = 880, s = PS(z), c = aprCapaLzSK(), k = 1 - .5 * u, alto = lerp(278, 128, u), xx = lerp(x, x + 34, u), p = PJ(xx, -alto, z), cel = Math.max(1, Math.round(2.6 * s * U)) / U, w = c.width * cel * k, h = c.height * cel * (1 - .45 * u); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, p[0] - w / 2, p[1], w, h); ctx.restore(); }); }
/* la gente de la orilla, para los planos abiertos */
function aprPequeSK(P, t, id, x, z, o = {}) { const r = peqSK(P, t, id, x, z, { ...luzActorSK(x, z, t, { alto: 14 }), dir: -1, vista: 'tres4', anim: 'reposo', ...o }); luzPequeSK(x, 14, z, t, id); return r; }
const APR_FILA_SK = { tara: [104, 92], neto: [144, 78], bruto: [192, 90] };
function aprTresSK(P, t, o = {}) { const F = APR_FILA_SK, R = {}; for (const id of ['tara', 'neto', 'bruto']) R[id] = aprPequeSK(P, t, id, F[id][0], F[id][1], typeof o === 'function' ? o(id) : o); return R; }
const aprRecoSK = (P, t, x, z, D, o = {}) => reco13SK(P, t, x, z, { ...(D ? D.opcSK(x, z) : luzActorSK(x, z, t)), ...o });

/* =====================================================================
   4 · EL SUELO QUE SE ABRE (el del 12, con mi prefijo): sal, y luz de abajo
   ===================================================================== */
function aprBoqueteSK(P, t, a, x, z, r, cierra) { const v = aprTrSK(t, a, a + .3) * (cierra ? 1 - aprTrSK(t, cierra, cierra + .35) : 1); if (v <= .01) return null; const c = PJ(x, 0, z), s = Math.max(2, 2.6 * PS(z)), rx = r * PS(z) * v, ry = Math.max(3, Math.abs(PJ(x, 0, z - r * .5)[1] - PJ(x, 0, z + r * .5)[1]) / 2 * v);
  P(z + 60, () => { ctx.save(); const fila = (k, col) => { ctx.fillStyle = col; for (let y = -ry * k; y < ry * k; y += s) { const w = Math.round(rx * k * Math.sqrt(Math.max(0, 1 - ((y + s / 2) / (ry * k)) ** 2)) / s) * s; if (w > 0) ctx.fillRect(Math.round(c[0] / s) * s - w, Math.round((c[1] + y) / s) * s, 2 * w, s + .5); } };
    fila(1.1, '#26305e'); fila(1, '#5b479e'); fila(.88, '#a55fc8'); fila(.74, '#e28fb4'); fila(.58, '#ffc983'); fila(.4, '#fff0c4');
    for (let i = 0; i < 20; i++) { const an = i / 20 * TAU + hsh(i, 3), d = .95 + .16 * hsh(i, 5); ctx.fillStyle = i % 2 ? '#aebbe8' : '#6f7cc0'; ctx.fillRect(c[0] + Math.cos(an) * rx * d - s, c[1] + Math.sin(an) * ry * d - s, s * (1 + Math.round(hsh(i, 6) * 3)), s); } ctx.restore(); });
  luzFocoSK(x, 20, z, 190, { col: [255, 204, 140], k: .8 * v, aire: .1, actor: .5 });
  P(z + 58, () => { ctx.save(); ctx.globalCompositeOperation = 'screen'; const al = 260 * PS(z) * v, g = ctx.createLinearGradient(0, c[1], 0, c[1] - al); g.addColorStop(0, 'rgba(255,206,140,.55)'); g.addColorStop(.4, 'rgba(210,130,190,.2)'); g.addColorStop(1, 'rgba(120,80,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(c[0] - rx * .94, c[1]); ctx.lineTo(c[0] - rx * 1.25, c[1] - al); ctx.lineTo(c[0] + rx * 1.25, c[1] - al); ctx.lineTo(c[0] + rx * .94, c[1]); ctx.ellipse(c[0], c[1], rx * .94, ry * .94, 0, 0, PI); ctx.fill(); ctx.restore(); });
  return { c, rx, ry, v }; }
/* lo que se hunde, cortado por el borde de delante */
const aprCuelaSK = (P, B) => (z, f) => P(z, () => { ctx.save(); ctx.beginPath(); ctx.rect(B.c[0] - 4000, B.c[1] - 4000, 8000, 4000); ctx.ellipse(B.c[0], B.c[1], B.rx, B.ry, 0, 0, PI); ctx.clip(); f(); ctx.restore(); T0(); });
/* LA CARA DE LA RECOLECTORA («Cuídese.» y «No, caballero.»), subida para que el bocadillo no le tape la boca. Su dibujo acaba justo en el borde del cuadro y al subirlo
   se vería el corte: lo que falta por abajo se rellena repitiendo dos filas (así queda el grano y los bordes no hacen sierra), sin contar el contorno */
const APR_SUBE_SK = 56;
function aprCaraRecoSK(t) { rc13CaraSK(t, 'cuidese', { fondo: 'orilla', sube: -APR_SUBE_SK });
  const e = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)), n = 2 * e, y0 = Math.round(H / 2 - 90 * e) + 180 * e - Math.round(APR_SUBE_SK / 4) * e;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; for (let y = y0 - 2 * e; y < H; y += n) ctx.drawImage(ctx.canvas, 0, y0 - n - 2 * e, W, n, 0, y, W, n); ctx.restore(); T0(); }

/* =====================================================================
   5 · ESCENA 11
   ===================================================================== */
const aprOrillaSK = (t, enc, f, o = {}) => { lightsBegin(); T0(); const q = Array.isArray(enc) && Array.isArray(enc[0]) ? { plano: enc[0], hasta: enc[1], u: enc[2] } : { plano: enc }, D = oriOrillaSK(put, t, { ...q, ...o }); if (f) f(put, D); flush(); lightsComp(1); T0(); return D; };
function sceneAprendoSK(t) { const M = SKMEL, S = APR_SITIO_SK, Q = aprPlanoSK(t), n = Q.n, e = Q.e, u = Q.u; lightsBegin(); T0(); aprAprendoSK(t, M, S, n, e, u, Q); T0(); if (t > M.END - .35) fadeTo('#000', aprTrSK(t, M.END - .34, M.END - .03)); aprLadosSK(Q); }
function aprAprendoSK(t, M, S, n, e, u, Q) { const alc = (enc, f, o) => aprAlcobaSK(t, enc, f, o), pone = (P, D, s, o) => aprSkiSK(P, t, s[0], s[1], D, { dir: -1, ...o });
  /* ---------- los nueve ---------- */
  if (n === 'capa') { alc([-440, 860, 3, -146, 0, 60, -130], (P, D) => { const t0 = aprCapaT0SK(), an = 65 * Math.max(0, 1.2 - e), [x, z] = S.capa; aprCapaTarroSK(P, t, -560); aprSkiSK(P, t, x + an, z, D, { dir: -1, ...(an > 0 ? { anim: 'andar', recorrido: 65 * e } : t < t0 ? { anim: 'reposo13' } : t < t0 + 1.35 ? { anim: 'recogeCapa', t0 } : { anim: 'reposo13' }) }); }); return; }
  if (n === 'mira') { const ag = M.lavueltaE - .1; alc([[-470, 870, 5.12, -100, 0, 150, -92], [-486, 870, 5.56, -86, 0, 150, -80], u], (P, D) => { pone(P, D, S.capa, t < ag ? { anim: 'reposo13' } : { anim: 'giraTarros', i: 0 }); }); return; }
  if (n === 'giran') { luzAmbSK('horneado'); utiGiranPintaSK(t); return; }
  if (n === 'nueve') { alc([-500, 880, 4.9, -76, 10, 160, -56], (P, D) => { aprReflejosSK(P, t); pone(P, D, S.ultimo, { anim: 'giraTarros', i: e < 1.1 ? Math.min(7, 4 + Math.floor(e / .17)) : 7, cara: .9 }); }); return; }
  if (n === 'runas') { alc([[-510, 880, 6.18, -76, 10, 240, -58], [-514, 880, 6.62, -78, 10, 240, -60], u], (P, D) => { aprReflejosSK(P, t); pone(P, D, S.ultimo, { anim: 'giraTarros', i: 7, cara: .9 }); }); return; }
  if (n === 'anotas') { alc([-490, 880, 6, -86, 10, 200, -70], (P, D) => { aprReflejosSK(P, t); pone(P, D, S.ultimo, { anim: 'giraTarros', i: 6 }); }); return; }

  /* ---------- lo suyo ---------- */
  if (n === 'puerta' || n === 'lomio') { const [x, z] = S.puerta; alc(n === 'puerta' ? [150, 720, 2.9, -148, 20, 0, -130] : [250, 700, 3.9, -150, 0, 40, -160], (P, D) => { const ent = n === 'puerta' ? 1 - aprTrSK(t, M.puerta - .5, M.puerta + .9) : 0; aprRecoSK(P, t, x + 66 * ent, z, D, { anim: n === 'puerta' ? 'umbral' : 'umbral', dir: -1, haciaM: [-500, -110, 846], habla: n === 'lomio' }); }); return; }
  if (n === 'cuando') { alc([-500, 880, 5.6, -92, 60, 200, -76], (P, D) => { pone(P, D, S.ultimo, { dir: 1, anim: 'agachado13', i: 0 }); }); return; }
  if (n === 'callan') { alc([-150, 760, 1.62, -190, 20, -240, -150], (P, D) => { pone(P, D, S.ultimo, { dir: 1, anim: 'agachado13', i: 0 }); const [x, z] = S.puerta; aprRecoSK(P, t, x, z, D, { anim: 'umbral', dir: -1, haciaM: [-500, -110, 846] }); }); return; }
  if (n === 'lavandolos') { alc([-506, 880, 6.4, -96, 70, 200, -80], (P, D) => { pone(P, D, S.ultimo, { dir: 1, anim: 'agachado13', i: t > M.lavandolosE - .6 ? 5 : 0 }); }); return; }

  /* ---------- la merma ---------- */
  if (n === 'duerme') { alc([[-552, 926, 5.6, -214, 0, 300, -190], [-556, 926, 6.6, -206, 0, 300, -186], u]); return; }
  if (n === 'sinsitio') { alc([-392, 880, 2.95, -156, 0, 60, -130], (P, D) => { pone(P, D, S.junto, { anim: 'reposo13' }); const [x, z] = S.reco; aprRecoSK(P, t, x + 90 * (1 - aprTrSK(t, M.sinsitio - .6, M.sinsitio + .7)), z, D, { dir: -1, anim: 'hablar', haciaM: [-560, -210, 926] }); }); return; }
  if (n === 'grande') { alc([-490, 880, 4.8, -150, -105, 200, -130], (P, D) => { pone(P, D, S.junto, { anim: 'reposo13' }); }); return; }
  if (n === 'lapiz') { alc([-392, 880, 2.95, -156, 0, 60, -130], (P, D) => { pone(P, D, S.junto, { anim: 'reposo13' }); const [x, z] = S.reco; aprRecoSK(P, t, x, z, D, { dir: -1, anim: 'lapiz', t0: M.tacha - .05, dur: .9 }); }); return; }
  if (n === 'tacha') { luzAmbSK('horneado'); utiSkiAproxPintaSK(t); return; }
  if (n === 'insulto') { alc([[-500, 880, 4.6, -158, -105, 180, -140], [-506, 880, 5, -162, -100, 180, -140], u], (P, D) => { pone(P, D, S.junto, { anim: 'reposo13' }); }); return; }
  if (n === 'camino') { alc([-318, 860, 3.9, -205, -10, 100, -180], (P, D) => { const [x, z] = S.reco; pone(P, D, S.junto, { anim: 'reposo13' }); aprRecoSK(P, t, x, z, D, { dir: -1, anim: 'hablar', haciaM: [-560, -210, 926] }); }); return; }
  if (n === 'novendo') { alc([[-556, 926, 7.6, -200, -100, 340, -186], [-558, 926, 8.4, -196, -110, 340, -184], u]); return; }

  /* ---------- la despedida ---------- */
  const T = aprDesTSK(), [sx, sz] = S.ski, [mx, mz] = S.merma, ski = (P, D, o = {}) => aprSkiSK(P, t, o.x ?? sx, sz, D, { dir: 1, halo: false, ...o, x: undefined }), merma = (P, o = {}) => aprPequeSK(P, t, 'merma', o.x ?? mx, mz, { ...o, x: undefined }), socios = (P, D, o = {}) => { const L = (x, z) => D.opcSK(x, z); brusca13SK(P, t, S.brusca[0], S.brusca[1], { ...L(...S.brusca), dir: 1, anim: 'reposo', ...o }); pliego13SK(P, t, S.pliego[0], S.pliego[1], { ...L(...S.pliego), dir: 1, anim: 'reposo', ...o }); };
  if (n === 'despedida') { aprOrillaSK(t, [-20, 100, 2.1, 90, 330, 20], (P, D) => { const v = aprTrSK(t, T.va, T.va + 1.4); socios(P, D); ski(P, D, { dir: -1, anim: 'reposo13' }); aprTresSK(P, t, { anim: 'reposo', mira: [sx, 120, sz] }); merma(P, { x: lerp(30, -78, v), anim: t < T.va ? 'reposo' : t < T.va + 1.4 ? 'desliza' : 'tiraCapa', t0: t < T.va + 1.4 ? T.va : T.tira }); const [x, z] = S.fuera; aprRecoSK(P, t, x, z, D, { dir: 1, anim: 'espera' }); }); return; }
  if (n === 'tira') { aprOrillaSK(t, [-84, 100, 4.8, 24, 350, 6], (P, D) => { const v = aprTrSK(t, T.va, T.va + 1.4); ski(P, D, { dir: -1, anim: 'reposo13' }); merma(P, { x: lerp(30, -78, v), anim: v < 1 ? 'desliza' : 'tiraCapa', t0: v < 1 ? T.va : T.tira }); aprTresSK(P, t, { anim: 'reposo' }); }); return; }
  if (n === 'haga') { aprOrillaSK(t, [-80, 100, 10.5, 16, 330, 8], (P, D) => { ski(P, D, { dir: -1, anim: 'reposo13' }); merma(P, { x: -78, anim: 'mira', mira: [sx, 130, sz], habla: true }); }); return; }
  if (n === 'sopla') { aprOrillaSK(t, [-78, 100, 5.4, 34, 350, 6], (P, D) => { ski(P, D, { anim: 'soplaNada' }); merma(P, { anim: 'mira', mira: [sx + 14, 88, sz] }); aprTresSK(P, t, { anim: 'mira', mira: [sx + 14, 88, sz] }); }); return; }
  if (n === 'esperan') { aprOrillaSK(t, [130, 86, 7.4, 18, 300, 0], (P, D) => { const F = APR_FILA_SK; aprTresSK(P, t, id => ({ anim: 'mira', mira: [F[id][0] - 90, 150 + 30 * aprTrSK(e, 0, 1.2), 60] })); }); return; }
  if (n === 'nada') { aprOrillaSK(t, [-84, 100, 6.6, 40, 335, 4], (P, D) => { ski(P, D, { anim: 'soplaNada' }); merma(P, { anim: 'mira', mira: [sx + 14, 88, sz] }); aprTresSK(P, t, { anim: 'mira', mira: [sx + 14, 88, sz] }); }); return; }
  if (n === 'acabado') { peqCaraSK(t, 'acabado', { sube: -72 }); return; }
  if (n === 'piensa') { /* la que piensa es ella: de él, solo la mano */ aprOrillaSK(t, [-50, 100, 12.2, 14, 265, 8], (P, D) => { ski(P, D, { anim: 'quietoVaho' }); merma(P, { anim: 'piensa' }); }); return; }
  if (n === 'hilito') { peqCaraSK(t, 'hilito'); return; }
  if (n === 'llega') { aprOrillaSK(t, [-88, 100, 7.6, 44, 330, 2], (P, D) => { const R = ski(P, D, { anim: 'quietoVaho' }), m = merma(P, { anim: 'yaesta', mira: [sx + 14, 88, sz] }); if (R && m) sk13HilitoSK(P, t, m.boca, [R.boca[0], R.boca[1], R.boca[2] - 1], { t0: Q.a - .12, dura: .85, R, k: 1.35 }); }); return; }
  if (n === 'tenga') { peqCaraSK(t, 'tenga', { sube: -72 }); return; }
  if (n === 'quieto') { /* no se mueve él ni se mueve la cámara */ aprOrillaSK(t, [-85, 100, 6.4, 41, 430, 4], (P, D) => { const R = ski(P, D, { anim: 'quietoVaho' }); merma(P, { anim: 'mira', mira: [sx + 14, 88, sz] }); aprTresSK(P, t, { anim: 'mira', mira: [sx + 14, 88, sz] }); aprRestoSK(P, t, R); }); return; }
  if (n === 'aviso') { aprOrillaSK(t, [-104, 110, 4.4, 90, 446, 8], (P, D) => { ski(P, D, { anim: 'reposo13' }); merma(P, { anim: 'mira', mira: [sx, 140, sz] }); }); return; }
  if (n === 'donde') { /* Merma vuelve con los suyos: cuando el suelo se abra, ella ya no está ahí */ const va = M.dondevamos + 1.3, llega = M.menosmal + 1, v = aprTrSK(t, va, llega);
    aprOrillaSK(t, [-76, 110, 2.8, 26, 330, 10], (P, D) => { ski(P, D, { anim: 'reposo13' }); socios(P, D); merma(P, { x: lerp(mx, 66, v), ...(t < va || t > llega ? { anim: 'mira', mira: [sx, 140, sz] } : { dir: 1, anim: 'desliza', t0: va }) }); aprTresSK(P, t, { anim: 'mira', mira: [sx, 140, sz] }); }); return; }
  const hoyo = (P, cierra) => aprBoqueteSK(P, t, M.suelo + .25, S.hoyo[0], S.hoyo[1], S.hoyo[2], cierra);
  if (n === 'suelo') { aprOrillaSK(t, [-90, 110, 2.1, 110, 330, 0], (P, D) => { hoyo(P); socios(P, D); ski(P, D, { anim: 'reposo13' }); merma(P, { x: 66, anim: 'mira' }); aprTresSK(P, t, id => ({ anim: 'reposo' })); const [x, z] = S.fuera; aprRecoSK(P, t, x, z, D, { dir: 1, anim: 'quitaDedal', t0: M.suelo + .1, dur: 1.5 }); }); return; }
  if (n === 'cuidese') { aprCaraRecoSK(t); return; }
  if (n === 'espera') { aprOrillaSK(t, [-96, 110, 4.4, 90, 446, 8], (P, D) => { hoyo(P); ski(P, D, { dir: -1, anim: 'reposo13' }); }); return; }
  if (n === 'nocab') { aprCaraRecoSK(t); return; }   /* el mismo encuadre: ella sigue ahí, igual */
  /* caen: él, el último, de pie y sin cambiar la cara */ aprOrillaSK(t, [-70, 110, 2.1, 110, 330, 0], (P, D) => { const B = hoyo(P, M.caen + 1.15), [hx, hz] = S.hoyo, [x, z] = S.fuera; aprRecoSK(P, t, x, z, D, { dir: 1, anim: 'despide', u: 1 }); aprTresSK(P, t, { anim: 'mira', mira: [hx, 20, hz] }); merma(P, { x: 66, anim: 'mira', mira: [hx, 20, hz] });
    if (!B) return; const C = aprCuelaSK(P, B), salto = (a, x0, f) => { const v = t - a; if (v < 0) return f(P, x0, 0); const w = aprClSK(v / .42), X = lerp(x0, hx, w), Y = 60 * Math.sin(w * PI * .55) * (1 - w * .6) - Math.max(0, v - .3) ** 2 * 900; if (Y > -260) f(v > .3 ? C : P, X, Y); };
    salto(M.caen + .02, S.brusca[0] + 100, (p, x_, y) => brusca13SK(p, t, x_, hz, { ...D.opcSK(x_, hz), dir: 1, anim: 'reposo', y, sombra: y === 0 })); salto(M.caen + .2, S.pliego[0] + 80, (p, x_, y) => pliego13SK(p, t, x_, hz + 2, { ...D.opcSK(x_, hz), dir: 1, anim: 'reposo', y, sombra: y === 0 })); salto(M.caen + .5, sx, (p, x_, y) => aprSkiSK(p, t, x_, hz - 1, D, { halo: false, dir: 1, y, anim: 'reposo13', sombra: y === 0 })); }); }
/* cuándo llega Merma a la capa */
const aprDesTSK = () => ({ va: SKMEL.despedida + .5, tira: SKMEL.despedida + 2.4 });
/* las runas, en el cristal de los nueve: cada nombre, una chispa ámbar en los tarros de al lado */
function aprReflejosSK(P, t) { const g = aprRunasSK(t); if (g < .02) return; for (let i = 0; i < 6; i++) { const x = -602 + 76 * i, d = Math.abs(x + 500) / 76, k = g * Math.max(0, 1 - d * .24); if (k < .03) continue; P(860, () => { const s = PS(866), lado = x < -556 ? 1 : -1, p = PJ(x + lado * 21, -84, 866); luzBrillaSK(() => esjGloSK(ctx, p[0], p[1] + 4 * s, aprClSK(17 * s, 5, 130), .5 * k, [255, 160, 70])); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,206,130,${(.75 * k).toFixed(3)})`; const c = Math.max(2, 1.3 * s); for (const [a, b] of [[0, 0], [0, 1], [0, 2], [1, 1], [0, 3], [0, 5], [0, 6]]) ctx.fillRect(p[0] + a * c * lado, p[1] + b * c, c, c); ctx.restore(); }); } }
/* lo que queda del hilito, deshaciéndose delante de la máscara mientras SKI no se mueve */
function aprRestoSK(P, t, R) { if (!R || !R.boca) return; const e = t - aprLlegaHSK(); if (e < 0 || e > 9) return; sk13VahoSK(P, t, R, { a: .5 * (1 - aprTrSK(e, 5, 8.5)), L: [0, 1, 2].map(i => ({ u: aprClSK((e - 1.4 + i * .8) / 6.5), f: .5, id: 90 + i })) }); }

/* =====================================================================
   6 · ESCENA 12, LA TARJETA Y LOS CRÉDITOS
   ===================================================================== */
/* el pasillo de las baldas vacías: gris, con niebla detrás; SKI anda y la cámara le acompaña. lead: dónde queda en cuadro (cm a la izquierda del centro) */
function aprVaciasSK(t, enc, f) { luzAmbSK('horneado'); camSet(almCamSK(enc)); almVaciasSK(put, t, { items: (P, tt, D) => f(P, D), post: true }); }
const APR_X0_SK = -900, aprXSK = t => APR_X0_SK + aprAndadoSK(t);
function aprAroAndaSK(P, t, D, z, o = {}) { const an = aprAndadoSK(t), quieto = t >= aprParaSK(); return aprSkiSK(P, t, aprXSK(t), z, D, { halo: false, cara: 0, dir: 1, ...(quieto ? { anim: 'reposo13' } : { anim: 'andar', recorrido: an }), ...o }); }
function sceneAroSK(t) { const O = SKARO, Q = aprPlanoSK(t), n = Q.n, e = Q.e, u = Q.u, X = aprXSK(t); lightsBegin(); T0(); aprAroSK(t, O, n, e, u, X, Q); T0(); if (t < O.A + .5) fadeTo('#000', 1 - aprTrSK(t, O.A + .05, O.A + .5)); aprLadosSK(Q); }
function aprAroSK(t, O, n, e, u, X, Q) {
  if (n === 'nave') { luzAmbSK('horneado'); camSet(almCamSK([-240, 1500, .82, -300, 0, -420, -110])); almNaveSK(put, t, { lampara: .5, items: (P, tt, D) => { for (let i = 0; i < 9; i++) { const [hx, hy, hz] = D.nichos[i]; huecoSK(P, 60, i, hx, hz, { ...D.opcSK(hx, hz), y: hy, dir: 1, sombra: false }); } const x = -420 + aprAndadoSK(t), z = 760; aprSkiSK(P, t, x, z, D, { halo: false, cara: 0, dir: 1, anim: 'andar', recorrido: aprAndadoSK(t) }); } }); return; }
  if (n === 'pies') { aprVaciasSK(t, [X + 10, 540, 8.4, -26, 170, 120, -18], (P, D) => aprAroAndaSK(P, t, D, 540)); return; }
  if (n === 'teoido') { aprVaciasSK(t, [X + 34, 540, 4.6, -104, 20, 0, -104], (P, D) => aprAroAndaSK(P, t, D, 540)); return; }
  if (n === 'porti') { aprVaciasSK(t, [X + 60, 540, 3, -118, 40, -120, -96], (P, D) => aprAroAndaSK(P, t, D, 540)); return; }
  if (n === 'anotando') { aprVaciasSK(t, [X + 26, 540, 5.6, -116, 20, 60, -116], (P, D) => aprAroAndaSK(P, t, D, 540)); return; }
  if (n === 'suspiro') { aprVaciasSK(t, [X + 10, 540, 6.4, -112, 10, 60, -116], (P, D) => aprAroAndaSK(P, t, D, 540, { anim: 'suspira', t0: O.suspiro + .6 })); return; }
  if (n === 'paso') { const x = ESJ_N_SK.SKI.sexto - APR_VELN_SK * Math.max(0, aprLlegaSK() - t), v = 1 - Math.pow(1 - aprClSK((x + 640) / (ESJ_N_SK.SKI.sexto + 640)), 1 / 1.25); esjNueveSK(put, t, { plano: 'paso', u: v, cam: aprSuSK(.34 + .66 * u), items: (P, tt, D) => { D.halo(x); aprSkiSK(P, t, x, D.ski[1], D, { halo: false, cara: 0, dir: 1, anim: 'andar', recorrido: APR_VELN_SK * (t - O.sexto) }); } }); return; }
  if (n === 'sexto') { esjNueveSK(put, t, { plano: 'sexto', items: (P, tt, D) => { const [x, z] = D.ski, sa = aprSaludaSK(), si = aprSigueSK(), dx = APR_VELN_SK * Math.max(0, t - si); D.halo(x + dx); aprSkiSK(P, t, x + dx, z, D, { halo: false, cara: 0, vista: undefined, dir: t < si ? -1 : 1, ...(t < sa ? { anim: 'reposo13' } : t < si ? { anim: 'saludo', t0: sa } : { anim: 'andar', recorrido: dx }) }); } }); return; }
  if (n === 'espejo') { esjEspejoSK(t); return; }
  if (n === 'losa') { esjLosaSK(t); return; }
  luzAmbSK('horneado'); if (n === 'negro') { fill('#000'); return; }
  aprCreditosSK(t); }
/* los créditos, como en los demás capítulos: la máscara, el título, el capítulo y el reparto */
const APR_REPARTO_SK = ['La Recolectora', 'Bruto', 'Neto', 'Tara', 'Merma', 'Sixten'];
function aprMascaraSK(cx, cy, cell, on, a = 1) { const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); } ctx.restore(); T0(); }
function aprCreditosSK(t) { const c0 = SKARO.creditos, a1 = aprTrSK(t, c0 + .25, c0 + .75), a2 = aprTrSK(t, c0 + .4, c0 + .9); fill('#000'); aprMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .72 + .1 * Math.sin(t * 1.9), a1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
  ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('13  ·  El desagüe', W / 2, H * .445);
  ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,170,214)'; ctx.globalAlpha = aprTrSK(t, c0 + .7, c0 + 1.1) * .9; ctx.fillText('con', W / 2, H * .55);
  ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(224,214,206)'; APR_REPARTO_SK.forEach((s, i) => { ctx.globalAlpha = aprTrSK(t, c0 + .8 + i * .1, c0 + 1.3 + i * .1); ctx.fillText(s, W * (.5 + (i % 3 - 1) * .3), H * (.62 + Math.floor(i / 3) * .065)); });
  ctx.globalAlpha = aprTrSK(t, c0 + 1.5, c0 + 2); ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83); ctx.restore(); T0(); }
/* para las pruebas: cómo se llama el plano de t */
const aprNombreSK = t => aprPlanoSK(t).n;

/* =====================================================================
   7 · LA CARGA: las posturas de SKI que más cuesta plegar en estas dos escenas, y las texturas propias
   ===================================================================== */
const APR_CARGA_SK = [['Aprendiéndose nueve nombres…', () => { const M = SKMEL; aprCapaLzSK(); for (let i = 0; i < 4; i++) aprHazLzSK(i);
  sk13HornoSK(M.nueve + 1, ['giraTarros']); sk13HornoSK(M.sopla + 1, ['agachado13', 'soplaNada', 'quietoVaho']); sk13HornoSK(SKARO.suspiro + 1, ['suspira', 'saludo']); }]];
LOAD_SK.push(...APR_CARGA_SK);
