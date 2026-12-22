/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · ESCENA 3 · COTEJAR (director D15) · 53_cotejar.js · prefijo cot / COT_, sufijo SK
   sceneCotejarSK (SKCOT 210,5–353,5)  El pasillo de los frascos (venPasilloSK de E7), con la factura por el suelo como una alfombra
     (papFacturaAlfombraSK de K8). Entran siguiendo el papel; detrás, Brusca y una fila de pelusas que BARREN. Pliego lee línea a línea
     (cada línea se ilumina en el suelo), SKI comprueba cada frasco y lo da por bueno: EL FRASCO SE ENCIENDE CON LA LUZ DE SU MUNDO y trae un
     RECUERDO de aquel mundo (cotRecuerdoSK: no se usan planos de otros capítulos, se evoca): nieve en la luz azul de Hvítmark, esporas
     doradas que suben en la verde y violeta de las setas, arena que el viento arrastra en la ámbar de las dunas, burbujas y reflejos de agua
     en la turquesa de Bajamar, nueve motas de polvo que bajan despacio en la cálida del almacén (los nueve señores), florecitas del papel
     pintado en la rosa de la Casa y pavesas que suben en la roja de la Fragua. Y UN DETALLE EN CADA ETIQUETA (cotDetalleSK), que se ve en los
     planos cortos: escarcha en las de Hvítmark, esporas pegadas en la de las setas, una púa de cactus clavada en la caja del índice, arena en
     el borde de la de la mano, la póliza de Bajamar en la del pie («con sello»), polvo en la del almacén, una florecita del papel pintado en la
     de la Casa y una esquina chamuscada en la de la Fragua. Cada recuerdo sube al darla por buena (t2) y se queda luego tenue, en bucle: en el
     plano de los diez (SKCOT.diez) cada frasco sigue guardando un poco de su mundo.
     Después de la última («Por Brann», el plano corto con la pierna negra y la luz roja), la columna «Motivo», «Salgo tres veces», la tapa,
     LOS DIEZ ENCENDIDOS hasta donde llega la luz y, al final, la etiqueta del frasco 8 que Brusca lame (se despega, resbala un poco por el
     cristal y SKI la sujeta con el pulgar), el reverso (el nombre: siempre tapado), las del 7 y el 6 vueltas también, el dedo, «¿Puedo leerlo?»
     (SKI deja cada etiqueta de frente al irse; la del 6, cuando Pliego le pide leerla).
   EL NOMBRE NO SE ESCRIBE: los reversos son el garabato de K8 (papEtiquetaPintaSK / papEtiquetaMundoSK, cara 'dorso') y en pantalla siempre los
     tapa el pulgar, la distancia o el borde.
   Lo de otros (todo con guarda): E7 (venPasilloSK, VEN_P_SK, venEncSK, venCamSK, venFrascoPintaSK) · K8 (papFacturaAlfombraSK, papFacturaPintaSK,
     papEtiquetaPintaSK, papEtiquetaMundoSK, papSegSK) · K9 (ski8SK, seresSK 'pliego' leeSuelo/apunta/cuentaColumna/salgoTres/tapa, monstruoSK
     'brusca' lametones, huePelusaSK + sk8EscobaSK) · 05_base.js (skiEstadoSK, facturaSK, frascosSK).
   Cada cosa tiene su ESTADO en t (cotEstadoSK: dónde está y qué hace cada uno) y la LISTA DE PLANOS ([t0, 'plano', empuje]) elige la cámara.
   Sitios de continuidad (COT_SK.FIN, al final de la escena): SKI ante el frasco 6 (x 145, z 1924, dir −1), Pliego en (40, 1868), Brusca en (−30, 2230).
   Los instantes para la música y el sonido: cotTiemposSK() (al final del archivo).
   ===================================================================== */
const cotTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const cotEnSK = (t, a, b) => t >= a && t < b;
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i, u } */
function cotPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : SKCOT.END;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara: C[n] = encuadre ([cx… como venEncSK ya hecho]) o función (t, P) que lo da; con un empuje lento hasta el corte */
function cotCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? venCamSK(c0) : { ...c0 }, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
function cotLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function cotHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + 1)) return true; return false; }

/* =====================================================================
   LOS SITIOS (coordenadas del pasillo de E7: x a lo ancho, la balda de los frascos en x 188 a 110 de alto; z al fondo)
   SKI se pone en cada frasco 30 cm más al fondo que él (COT_SK.DZ): desde las cámaras del pasillo, el frasco y su etiqueta quedan delante y a un lado, sin taparse con la capucha.
   ===================================================================== */
const COT_SK = { X: 145, DZ: 30, ETQ: 124, BRU: 400, ESPERA: [-70, 2090], CERCA: 115, FIN: { ski: [145, 1924, -1], pliego: [40, 1868], brusca: [-30, 2230] } };
const cotZSK = i => VEN_P_SK.Z0 + VEN_P_SK.PASO * i;
const cotFacXSK = z => -8 + 14 * Math.sin(z * .0021 + .6) + 6 * Math.sin(z * .0057);   /* el centro de la factura en el suelo (la fórmula de E7) */
/* un recorrido: [[t0, t1, x0, z0, x1, z1, dir], …] → { x, z, anda, dir, seg } en t (quieto donde acabó el último tramo empezado) */
function cotRutaPosSK(R, t) { let q = { x: R[0][2], z: R[0][3], anda: false, dir: 1, seg: -1 };
  for (let i = 0; i < R.length; i++) { const [a, b, x0, z0, x1, z1, d] = R[i]; if (t < a) break;
    if (t < b) { const u = (t - a) / (b - a), w = u < .12 ? u * u / .24 : u > .88 ? 1 - (1 - u) * (1 - u) / .24 : u - .06; const v = w / .88; return { x: lerp(x0, x1, v), z: lerp(z0, z1, v), anda: true, dir: d, seg: i }; }
    q = { x: x1, z: z1, anda: false, dir: d, seg: i }; }
  return q; }
/* los tramos, calculados una vez de las marcas */
let COT_RUTA_SK = null;
function cotRutasSK() { if (COT_RUTA_SK) return COT_RUTA_SK; const C = SKCOT, F = facturaSK(), X = COT_SK.X, st = i => i <= 1 ? (cotZSK(0) + cotZSK(1)) / 2 : cotZSK(i) + COT_SK.DZ;
  /* SKI: entra; de frasco en frasco (llega un poco antes de que acabe el hueco de la lectura, se va cuando ha contestado); al final */
  /* al empezar ya vienen andando (D14 los suelta en «...Vamos.» hacia cámara-izquierda: aquí, en el contraplano, se alejan por la puerta) */
  const ski = [[C.A, C.costado - .3, 90, 230, X, st(0), 1]], ws = [], we = [];
  for (let j = 2; j < 10; j++) { let b = j === 9 ? F[9].t + .9 : F[j].t2 - 1.1, a = Math.max(F[j - 1].t2 + .8, b - 3);
    if (j === 4) a = Math.max(a, C.muchoE - .1); if (j === 7) a = Math.max(a, C.margenesE - .2); ws.push(a); we.push(b); ski.push([a, b, X, st(j - 1), X, st(j), -1]); }
  ski.push([C.diez + .4, C.diez + 2.0, X, st(9), 74, 2420, -1], [C.nocuenta2E - .7, C.lametones - .1, 74, 2420, 18, cotZSK(8) + 24, 1], [C.despega + .5, C.pulgar - .05, 18, cotZSK(8) + 24, X - 2, cotZSK(8) + 8, 1],
    [C.siguiente + .05, C.siguiente + 1.05, X - 2, cotZSK(8) + 8, X - 2, cotZSK(7) - 6, 1], [C.otro + .02, C.otro + .9, X - 2, cotZSK(7) - 6, X, cotZSK(6) - 6, 1]);
  /* Pliego: lee cada línea desde D.pliego(j) (80 cm antes de su frasco, en la factura); salta a la siguiente cuando ha acabado lo suyo */
  const pz = j => cotZSK(j) - 80, pp = j => [cotFacXSK(pz(j)) - 10, pz(j)], fin = tt => { let e = C.A; for (const d of DLG) if (d.who === 'pliego' && d.t < tt - .05 && d.t > C.A) e = Math.max(e, d.end ?? d.t + 1); return e; };
  const pli = [[C.A + .1, C.costado - .2, -22, 340, ...pp(0), 1]];
  for (let j = 2; j < 10; j++) { const b = F[j].t - .15, a = Math.min(Math.max(fin(F[j].t) + .1, b - 1.6), b - 1.1);   /* si no hay hueco, salta mientras acaba su frase */ pli.push([a, b, ...pp(j - 1), ...pp(j), 1]); }
  pli.push([C.porbrannE - .6, C.margen - .1, ...pp(9), 52, 2428, 1], [C.quien + .1, C.quien + 1.4, 52, 2428, ...COT_SK.FIN.pliego, 1]);
  /* Brusca: detrás de Pliego (COT_SK.BRU: 4 m, por detrás de las cámaras de la lectura), con medio segundo de retraso; al final se va a la etiqueta del frasco 8 */
  const bru = []; let bz = null;   /* al entrar va pegada (1,9 m) para que la fila se vea en el plano de la puerta; luego espera hasta quedarse a 4 m */
  for (const [k, [a, b, x0, z0, x1, z1]] of pli.slice(0, 9).entries()) { const z1b = Math.max(bz ?? -1e9, z1 - (k ? COT_SK.BRU : 190)); bru.push([a + .5, b + .5, x0 - 56, bz ?? z0 - 190, x1 - 56, z1b, 1]); bz = z1b; }
  const lb = cotLameSitioSK();
  bru.push([C.porbrannE - .1, C.margen + .9, pp(9)[0] - 56, bz, ...COT_SK.ESPERA, 1], [C.nocuenta - .4, C.nocuenta2 + .6, ...COT_SK.ESPERA, lb[0], lb[1], 1],
    [C.despega + .55, C.pulgar + .5, lb[0], lb[1], ...COT_SK.FIN.brusca, -1]);
  /* las lecturas de Pliego (de la marca a su E) */
  const lee = F.map(l => { const k = Object.keys(C).find(q => C[q] === l.t && C[q + 'E'] !== undefined); return k ? [l.t, C[k + 'E']] : null; }).filter(Boolean);
  return (COT_RUTA_SK = { ski, pli, bru, ws, we, lee }); }
/* Brusca lamiendo: de pie en el suelo junto al frasco 8, un poco por detrás de la etiqueta (la etiqueta se pinta encima de su hocico; SKI espera más al fondo), de cara a la balda (en el plano corto se la sube hasta la etiqueta: COT_LAME_Y_SK) */
function cotLameSitioSK() { return [112, cotZSK(8) + 10]; }
/* el alto de la etiqueta del frasco 8: la de E7 (110 + h/2) hasta que se despega; luego resbala por el cristal hasta COT_SK.ETQ */
function cotEtq8AltoSK(t) { const C = SKCOT, h0 = VEN_P_SK.ALTO + (typeof venFrascoPintaSK === 'function' ? venFrascoPintaSK(VEN_P_SK.TIPOS[8]).h * .5 : 28.6); return lerp(h0, COT_SK.ETQ, sm(cotTSK(t, C.despega + .1, C.despega + .8))); }
/* cuándo se le da la vuelta a cada etiqueta (el 8 en SKCOT.vuelta; el 7 y el 6, en los dos insertos) y cuándo la vuelve a poner de frente:
   la del 8 al irse al 7 y la del 7 al irse al 6 (dentro de los insertos), la del 6 cuando Pliego pregunta «¿Puedo leerlo?» (y SKI dice que no) */
function cotVueltasSK() { const C = SKCOT; return { 8: [C.vuelta, C.vuelta + .7, C.siguiente - .45, C.siguiente - .05], 7: [C.siguiente + 1.25, C.siguiente + 1.75, C.otro + .45, C.otro + .85],
  6: [C.otro + .1, C.otro + .45, C.leerlo + .2, C.leerlo + .6] }; }
/* el giro en t (0 de frente, 1 del revés): la vuelta y, después, otra vez de frente (SKI la deja como estaba) */
const cotGiroSK = (t, v) => cotTSK(t, v[0], v[1]) - cotTSK(t, v[2], v[3]);

/* =====================================================================
   EL ESTADO DE CADA UNO EN t
   ===================================================================== */
function cotEstadoSK(t) { const C = SKCOT, F = facturaSK(), R = cotRutasSK(), st = {};
  /* SKI */
  const ps = cotRutaPosSK(R.ski, t), s = { x: ps.x, z: ps.z, dir: ps.dir, anim: ps.anda ? 'andar' : 'reposo' };
  if (!ps.anda) { s.dir = 1;
    /* ante el frasco: lo mira desde que llega hasta un poco después de darlo por bueno */
    for (let j = 1; j < 10; j++) { const a = j === 1 ? C.costado - .3 : R.we[j - 2], b = F[j].t2 + 1.1; if (cotEnSK(t, a, b)) { s.anim = 'miraFrasco'; break; } }
    /* las que le dice a Pliego, de cara a él */
    for (const k of ['porti', 'mucho', 'margenes', 'otravez']) if (cotEnSK(t, C[k] + .25, C[k + 'E'] + .3)) { s.dir = -1; s.anim = 'reposo'; }
    if (cotEnSK(t, C.tarda, C.porbrann + .2)) { s.anim = 'tarda'; s.t0 = C.tarda; }
    if (cotEnSK(t, C.porbrannE + .3, C.diez)) s.dir = -1;
    if (cotEnSK(t, C.diez + 2.0, C.nocuenta2E - .7)) { s.dir = -1; s.expr = t < C.muchosE ? 'neutro' : undefined; }
    if (cotEnSK(t, C.lametones, C.pulgar)) s.anim = 'reposo';
    if (cotEnSK(t, C.pulgar, C.vuelta)) s.anim = 'pulgar';
    if (cotEnSK(t, C.vuelta, C.vuelta + 1.08)) { s.anim = 'giraEtiqueta'; s.t0 = C.vuelta; }
    if (cotEnSK(t, C.vuelta + 1.08, C.siguiente)) s.anim = 'pulgar';
    if (cotEnSK(t, C.siguiente + 1.05, C.otro)) { s.anim = 'leeEtiqueta'; s.u = cotTSK(t, C.siguiente + 1.05, C.siguiente + 1.9); }
    if (cotEnSK(t, C.otro + .9, C.quien)) { s.anim = 'leeEtiqueta'; s.u = cotTSK(t, C.otro + .9, C.otro + 1.5); }
    if (cotEnSK(t, C.dedo, C.hacia)) s.anim = 'dedoLetras';
    if (cotEnSK(t, C.leerlo, C.digno)) s.dir = -1;
    if (cotEnSK(t, C.correcta - .3, C.END)) s.dir = -1; }
  const ex = cotLineaSK('ski', t, .3); if (s.expr === undefined && ex && ex.face && ex.face.expr) s.expr = ex.face.expr; if (!s.expr) delete s.expr;
  st.ski = s;
  /* Pliego */
  const pp = cotRutaPosSK(R.pli, t), p = { x: pp.x, z: pp.z, dir: pp.dir, anim: pp.anda ? 'saltitos' : 'reposo' };
  if (!pp.anda) { let lee = false; for (const [a, e] of R.lee) if (cotEnSK(t, a - .1, e + .2)) lee = true;
    if (lee) p.anim = 'leeSuelo'; else if (cotHablaSK('pliego', t)) p.anim = 'hablar';
    if (cotEnSK(t, C.margen, C.columna)) p.anim = 'apunta';
    if (cotEnSK(t, C.repasa, C.tresveces)) p.anim = 'cuentaColumna';
    if (cotEnSK(t, C.tresveces, C.tresvecesE + .3)) { p.anim = 'salgoTres'; p.t0 = C.tresveces; }
    if (cotEnSK(t, C.tapa - .36, C.abre + .5)) { p.anim = 'tapa'; p.t0 = C.tapa - .36; }
    if (cotEnSK(t, C.abre2 - 2.16, C.abre2 + .4)) { p.anim = 'tapa'; p.t0 = C.abre2 - 2.16; }
    if (cotEnSK(t, C.porbrannE, C.quien + .1)) p.dir = 1; }
  st.pliego = p;
  /* Brusca */
  const pb = cotRutaPosSK(R.bru, t), b = { x: pb.x, z: pb.z, dir: pb.dir, anim: pb.anda ? 'andar' : 'masticar' };
  if (!pb.anda) { if (cotEnSK(t, C.diez, C.muchosE)) b.anim = 'mirar';
    if (cotEnSK(t, C.lametones - .3, C.despega + .55)) { const L = cotLameSitioSK(); b.x = L[0]; b.z = L[1]; b.dir = 1; b.anim = 'lametones'; }
    if (cotEnSK(t, C.pulgar + .6, C.quien)) { b.anim = 'mirar'; b.dir = -1; } }
  st.brusca = b;
  /* las etiquetas: la del 8 se despega y resbala; la del 8, la del 7 y la del 6 se vuelven */
  const V = cotVueltasSK(), sinE = []; if (t >= C.lametones - .3) sinE.push(8); if (t >= V[7][0]) sinE.push(7); if (t >= V[6][0]) sinE.push(6);
  st.sinE = sinE; st.giro = { 8: cotGiroSK(t, V[8]), 7: cotGiroSK(t, V[7]), 6: cotGiroSK(t, V[6]) };
  /* el pulgar de éter tapa el reverso mientras SKI la sujeta: la del 8 desde que la coge; la del 6 mientras la lee */
  st.pulgar = { 8: t >= C.pulgar && t < C.siguiente, 6: t >= C.otro + .9 && t < C.leerlo + .6 };
  return st; }

/* =====================================================================
   LOS RECUERDOS: lo que trae cada mundo a la luz de su frasco (función de t; nada se guarda)
   cotRecuerdoKSK(t, i) → 0…1: sube en el hueco antes de darla por buena (cuando entra la caja de música), llena al darla (t2), y a los 3 s baja
   a un resto tenue que se queda en bucle. Las dos primeras (Hvítmark: costado y pierna) a la vez.
   ===================================================================== */
const COT_REC_SK = { 1: { n: 22, col: [226, 242, 255] }, 2: { n: 18, col: [255, 222, 120] }, 3: { n: 26, col: [255, 196, 104] }, 4: { n: 13, col: [170, 250, 240] },
  5: { n: 9, col: [255, 226, 170] }, 6: { n: 11, col: [255, 176, 206] }, 7: { n: 22, col: [255, 140, 50] } };
function cotRecuerdoKSK(t, i) { const l = facturaSK()[i]; if (!l) return 0; const a = t - l.t2; if (a < -.9) return 0;
  return a < 0 ? .3 * sm((a + .9) / .9) : a < .25 ? .3 + .7 * sm(a / .25) : a < 3.2 ? 1 : lerp(1, .32, sm((a - 3.2) / 3.5)); }
/* la luz del recuerdo (lavado de su color, encima de la luz de E7) y las partículas, delante del frasco i */
function cotRecuerdoSK(put_, t, i) {
  const k = cotRecuerdoKSK(t, i); if (k < .02) return; const P = VEN_P_SK, z = cotZSK(i), cap = P.CAP[i], M = COT_REC_SK[cap]; if (!M || z - CAM.z < 30) return;
  const lejos = z - CAM.z > 1300;   /* de lejos solo la luz: las partículas no se verían */
  const hf = typeof venFrascoPintaSK === 'function' ? venFrascoPintaSK(P.TIPOS[i]).h : 50, h0 = P.ALTO, cs = P.COL[cap].join(','), fuerte = Math.max(0, k - .32) / .68;
  put_(z - 4, () => { if (z - CAM.z < 30) return; const s = PS(z), q = Math.max(1 / U, 1.25 * s), Q = Math.max(1 / U, 2.3 * s), sq = v => Math.round(v * U) / U;
    /* el lavado del color de su mundo: más grande y más fuerte al darla por buena */
    const c = PJ(P.X - 6, -(h0 + hf * .8), z); if (fuerte > .01) { LGT(c[0], c[1], 190 * s, cs, .22 * fuerte); LGT(c[0], c[1], 60 * s, cs, .09 * fuerte); }   /* por encima de la etiqueta: que se siga leyendo */
    if (lejos) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const dot = (x, h, dz, col, a, big) => { if (a <= .01) return; const p = PJ(x, -h, z + dz); ctx.fillStyle = cssc(col, Math.min(1, a)); const w = big ? Q : q; ctx.fillRect(sq(p[0] - w / 2), sq(p[1] - w / 2), w, w); };
    for (let n = 0; n < M.n; n++) { const h1 = hsh(n + i * 31, 1), h2 = hsh(n + i * 31, 2), h3 = hsh(n + i * 31, 3), h4 = hsh(n + i * 31, 4), dz = (h4 - .5) * 70;
      if (cap === 1) {        /* nieve: copos que caen despacio, con un vaivén, y se deshacen en la balda */
        const ph = (t * (.07 + .06 * h1) + h2) % 1, x = 150 + 44 * h3 + 5 * Math.sin(t * 1.1 + n * 1.7), h = h0 + hf + 46 - ph * (hf + 52);
        dot(x, h, dz, M.col, k * .85 * Math.sin(ph * Math.PI), h1 < .25); }
      else if (cap === 2) {   /* las esporas, como nieve dorada, suben y titilan */
        const ph = (t * (.05 + .05 * h1) + h2) % 1, x = 152 + 40 * h3 + 7 * Math.sin(t * .8 + n * 2.3), h = h0 - 4 + ph * (hf + 60);
        dot(x, h, dz, hsh(n, 9) < .3 ? [196, 140, 255] : M.col, k * .9 * Math.sin(ph * Math.PI) * (.6 + .4 * Math.sin(t * 6 + n)), h1 < .2); }
      else if (cap === 3) {   /* arena que el viento arrastra por delante de la balda, hacia la derecha, cayendo un poco */
        const ph = (t * (.32 + .3 * h1) + h2) % 1, x = 118 + ph * 96, h = h0 + 4 + h3 * (hf + 26) - ph * 14;
        dot(x, h, dz, h4 < .5 ? M.col : [232, 150, 70], k * .8 * Math.sin(ph * Math.PI), false);
        if (n < 4) { const y2 = h0 + 8 + n * hf * .3 + Math.sin(t * 3 + n) * 2; dot(150 + 40 * ((t * .4 + n * .3) % 1), y2, 0, [255, 220, 160], k * .25, false); } }
      else if (cap === 4) {   /* burbujas que suben haciendo eses (un aro con su brillo) y la luz del agua en la balda */
        const ph = (t * (.11 + .08 * h1) + h2) % 1, x = 154 + 36 * h3 + 4 * Math.sin(t * 3 + n * 2), h = h0 + 2 + ph * (hf + 70), a = k * .85 * Math.min(1, (1 - ph) * 3) * Math.min(1, ph * 8);
        const p = PJ(x, -h, z + dz), w = (h1 < .35 ? 3 : 2) * q; ctx.strokeStyle = cssc(M.col, a); ctx.lineWidth = q * .9; ctx.strokeRect(sq(p[0] - w / 2), sq(p[1] - w / 2), w, w);
        ctx.fillStyle = cssc([255, 255, 255], a); ctx.fillRect(sq(p[0] - w / 2), sq(p[1] - w / 2), q, q);
        if (n < 6) { const xx = 150 + n * 8 + 5 * Math.sin(t * 1.7 + n * 1.3), p2 = PJ(xx, -(h0 + .5), z - 14 + 6 * Math.sin(t * 1.1 + n)); ctx.fillStyle = cssc(M.col, k * .28 * (.5 + .5 * Math.sin(t * 2.4 + n * 2))); ctx.fillRect(sq(p2[0]), sq(p2[1]), 4 * q, q); } }
      else if (cap === 5) {   /* nueve motas grandes que bajan muy despacio en la luz cálida (y polvo menudo alrededor) */
        const ph = (t * .045 + n / 9) % 1, x = 156 + 30 * h3 + 6 * Math.sin(t * .5 + n * 2.1), h = h0 + hf + 64 - ph * (hf + 66);
        dot(x, h, dz * .5, M.col, k * .9 * Math.sin(ph * Math.PI), true);
        const ph2 = (t * .1 + h1) % 1; dot(146 + 50 * h2 + 9 * Math.sin(t + n), h0 + ph2 * (hf + 40), dz, [255, 210, 150], k * .35 * Math.sin(ph2 * Math.PI), false); }
      else if (cap === 6) {   /* florecitas del papel pintado que bajan dando vueltas */
        const ph = (t * (.06 + .04 * h1) + h2) % 1, x = 150 + 42 * h3 + 9 * Math.sin(t * .9 + n * 1.9), h = h0 + hf + 50 - ph * (hf + 54), a = k * .9 * Math.sin(ph * Math.PI);
        const p = PJ(x, -h, z + dz), gi = Math.floor(t * 3 + n) % 2; ctx.fillStyle = cssc(M.col, a);
        for (const [dx, dy] of gi ? [[0, -1], [-1, 0], [1, 0], [0, 1]] : [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(sq(p[0] + dx * q - q / 2), sq(p[1] + dy * q - q / 2), q, q);
        ctx.fillStyle = cssc([250, 214, 80], a); ctx.fillRect(sq(p[0] - q / 2), sq(p[1] - q / 2), q, q); }
      else if (cap === 7) {   /* pavesas que suben deprisa y parpadean */
        const ph = (t * (.22 + .2 * h1) + h2) % 1, x = 154 + 34 * h3 + 8 * Math.sin(t * 2.2 + n * 1.4) * ph, h = h0 + ph * (hf + 80), fl = .55 + .45 * Math.sin(t * 17 + n * 3);
        dot(x, h, dz, mixc(M.col, [255, 226, 130], h1), k * fl * (1 - ph) * Math.min(1, ph * 6), h1 < .18); } }
    ctx.restore(); }); }

/* UN DETALLE EN LA ETIQUETA de cada frasco (la de E7, en D.etiquetas[i]: 30 × 12 cm), solo cuando se ve grande: el recuerdo pegado al papel */
function cotDetalleSK(put_, t, i, D) {
  const E = D.etiquetas && D.etiquetas[i]; if (!E) return; const z = E[2], cap = VEN_P_SK.CAP[i]; if (z - CAM.z < 30) return; const s0 = PS(z); if (s0 * 30 * U < 70) return;
  put_(z - 1.6, () => { const s = PS(z), c = PJ(E[0], -E[1], z), q = Math.max(1 / U, s * .9), sq = v => Math.round(v * U) / U, R = (x, y, col, a = 1, w = 1, h = 1) => { ctx.fillStyle = cssc(col, a); ctx.fillRect(sq(c[0] + x * s), sq(c[1] + y * s), w * q, h * q); };
    ctx.save();
    if (cap === 1) { for (let k = 0; k < 16; k++) { const x = -15 + k * 1.95 + (hsh(k, i) - .5), y = -6.3 + hsh(k, 7) * 1.4; R(x, y, [236, 248, 255], .85); if (k % 3 === 0) R(x, y + 1, [190, 226, 255], .6); }
      for (let k = 0; k < 6; k++) R(13.6 - (k % 2), -5 + k * 1.6, [226, 244, 255], .75); R(-14.6, 4.4, [236, 248, 255], .7); R(-13.6, 5.2, [236, 248, 255], .6); }
    else if (cap === 2) { for (let k = 0; k < 7; k++) R(8 + hsh(k, 3) * 5, 1 + hsh(k, 4) * 4, k % 3 ? [236, 196, 84] : [255, 236, 150], .9); R(9.5, 2.5, [120, 200, 110], .35, 3, 2); }
    else if (cap === 3 && VEN_P_SK.TIPOS[i] === 'caja') {   /* la púa del cactus, clavada en una esquina (y la mancha de savia) */
      for (let k = 0; k < 9; k++) R(9 + k * .7, -9 + k * .95, k > 6 ? [250, 236, 200] : [120, 96, 60], 1); R(10.6, -6.4, [150, 170, 90], .45, 2, 2); }
    else if (cap === 3) { for (let k = 0; k < 14; k++) R(-14 + k * 2.1 + hsh(k, 5), 5.2 + hsh(k, 6) * 1.2, k % 2 ? [236, 170, 90] : [214, 140, 70], .9); R(12, 3.6, [236, 170, 90], .8); }
    else if (cap === 4) {   /* la póliza de Bajamar: un sello dentado, turquesa, con su ola */
      const x0 = 8.2, y0 = -6.8; ctx.fillStyle = cssc([246, 244, 236]); ctx.fillRect(sq(c[0] + x0 * s), sq(c[1] + y0 * s), 7 * s, 7.6 * s);
      for (let k = 0; k < 7; k++) { R(x0 + k + .3, y0 - .5, [40, 50, 60], .5); R(x0 + k + .3, y0 + 7.4, [40, 50, 60], .5); }
      ctx.fillStyle = cssc([54, 176, 170]); ctx.fillRect(sq(c[0] + (x0 + 1) * s), sq(c[1] + (y0 + 1) * s), 5 * s, 5.6 * s); for (let k = 0; k < 5; k++) R(x0 + 1 + k, y0 + 3.6 + (k % 2 ? -.6 : .4), [220, 250, 246], .9);
      R(x0 - 1.5, y0 + 2, [150, 40, 50], .55, 5, 1); }
    else if (cap === 5) { for (let k = 0; k < 26; k++) R(-15 + hsh(k, 8) * 30, -6.2 + hsh(k, 9) * 2.4, [150, 140, 128], .55); R(4, -1, [120, 110, 100], .25, 4, 3); }
    else if (cap === 6) { const fx = -12.6, fy = 3.4; for (const [a, b] of [[0, -1.2], [-1.2, 0], [1.2, 0], [0, 1.2]]) R(fx + a, fy + b, [240, 140, 180], .95); R(fx, fy, [244, 206, 70], 1); R(fx + 1.4, fy + 1.6, [120, 170, 100], .8); }
    else if (cap === 7) { for (let y = 0; y < 5; y++) for (let x = 0; x < 6 - y; x++) R(15 - x - 1, 6 - y - 1, y + x > 3 ? [92, 60, 40] : [40, 26, 20], .9); R(12.6, 4.2, [255, 140, 50], .5 + .5 * Math.sin(t * 9)); }
    ctx.restore(); }); }

/* =====================================================================
   LAS PELUSAS, en fila detrás de Brusca, barriendo con sus escobitas (huePelusaSK + sk8EscobaSK de K9). La fila va a lo hondo (z): cada una
   barre a un lado (alternan). anda: si dan saltitos o barren quietas
   ===================================================================== */
function cotPelusasSK(put_, t, bx, bz, anda, D, o = {}) { if (typeof huePelusaSK !== 'function') return;
  for (let k = 0; k < (o.n ?? 5); k++) { const x = bx - 8 + 12 * Math.sin(k * 2.3), z = bz - 70 - 30 * k, tam = [2, 1, 2, 1, 1][k], mira = k % 2 ? -1 : 1, L = D && D.opcSK ? D.opcSK(x, z) : {};
    const R = huePelusaSK(put_, t, x, z, { tam, sem: 11 + k, anim: anda ? 'anda' : undefined, ritmo: 3.2, bote: anda ? 2.5 : 0, mira, t0: k * .13, osc: L.luz !== undefined && L.luz < .5 ? 1 - L.luz : 0 });
    if (R && typeof sk8EscobaSK === 'function' && o.escobas !== false) sk8EscobaSK(put_, R, tam, mira, 1, t * (anda ? 7 : 5) + k * 1.3, z - .25); } }

/* =====================================================================
   EL REPARTO Y LO DE LA ESCENA en el pasillo (dentro de o.items de venPasilloSK)
   ===================================================================== */
const COT_LAME_Y_SK = 52;   /* lo que se sube a Brusca en el plano corto de los lametones (los pies quedan fuera de cuadro) */
function cotRepartoSK(put_, t, D, st, n) { const C = SKCOT, R = {}, opc = (x, z) => D.opcSK ? D.opcSK(x, z) : {};
  /* la factura en el suelo, con sus líneas que se iluminan al leerlas */
  if (typeof papFacturaAlfombraSK === 'function') papFacturaAlfombraSK(put_, t, {});
  /* los recuerdos de los frascos ya leídos, y los detalles de las etiquetas */
  for (let i = 0; i < 10; i++) { cotRecuerdoSK(put_, t, i); if (!st.sinE.includes(i)) cotDetalleSK(put_, t, i, D); }
  /* las etiquetas que han dejado de ser de E7: la del 8 (se despega, resbala, se vuelve), la del 7 y la del 6 (vueltas) */
  if (typeof papEtiquetaMundoSK === 'function') for (const i of st.sinE) { const E = D.etiquetas[i], h = i === 8 ? cotEtq8AltoSK(t) : E[1];
    const esq = i === 8 ? (typeof papSegSK === 'function' ? papSegSK(t, C.lametones, C.despega) * .25 * (.7 + .3 * Math.sin(t * 9)) + papSegSK(t, C.despega, C.despega + .35) * .4 : 0) : 0;
    papEtiquetaMundoSK(put_, t, E[0], h, E[2], { n: i + 1, giro: st.giro[i] ?? 0, esquina: st.giro[i] > 0 ? 0 : esq, pulgar: !!st.pulgar[i], polvo: i === 8 ? .2 : .6 }); }
  /* Brusca, Pliego, SKI y las pelusas */
  const b = st.brusca && st.brusca.z - CAM.z > COT_SK.CERCA ? st.brusca : null; if (b && typeof monstruoSK === 'function') { const y = b.anim === 'lametones' && n === 'lame' ? COT_LAME_Y_SK : 0;
    R.brusca = monstruoSK(put_, t, 'brusca', b.x, b.z, { ...opc(b.x, b.z), anim: b.anim, dir: b.dir, t0: b.anim === 'lametones' ? C.lametones : 0, y, sombra: y === 0 }); }
  const p = st.pliego; if (p && typeof seresSK === 'function') R.pliego = seresSK(put_, t, 'pliego', p.x, p.z, { ...opc(p.x, p.z), anim: p.anim, dir: p.dir, t0: p.t0 });
  const s = st.ski; if (s) { const fn = typeof ski8SK === 'function' ? ski8SK : skiSK, q = { ...skiEstadoSK(t), ...opc(s.x, s.z), anim: s.anim, dir: s.dir };
    if (s.u !== undefined) q.u = s.u; if (s.t0 !== undefined) q.t0 = s.t0; if (s.expr) q.expr = s.expr; R.ski = fn(put_, t, s.x, s.z, q); }
  /* las pelusas del pasillo (las de la nave se quedan allí, HLG_SK.pelSitio): en fila detrás de Brusca desde SKCOT.fila; no se pintan si quedan diminutas */
  if (b && n !== 'lame' && t >= C.fila && b.z - CAM.z < 1100) { const pb = cotRutaPosSK(cotRutasSK().bru, t); cotPelusasSK(put_, t, b.x - (t > C.porbrannE ? -10 : 6), b.z, pb.anda, D); }
  return R; }

/* =====================================================================
   LOS PLANOS
   ===================================================================== */
let COT_K_SK = null;
function cotPlanosSK() { if (COT_K_SK) return COT_K_SK; const C = SKCOT;
  return (COT_K_SK = [[C.A, 'entrada', 1.06], [C.fila, 'fila', 1.04], [C.costado, 'lee0', 1.04], [C.piernaizq + .3, 'insF', 1], [C.costadoE + .3, 'fr01', 1.05],
    [C.presentesE - .4, 'trav', 1], [C.hombroizq, 'lee3', 1.04], [C.hombroizqE - .2, 'dos3', 1.03], [C.muchoE + .1, 'trav', 1], [C.indiceE + .55, 'caja', 1.05],
    [C.cactusE + .2, 'trav', 1], [C.pie, 'lee6', 1.04], [C.pieE - .7, 'fr6', 1.04], [C.valido, 'pliC6', 1.04], [C.validoE, 'gen', 1.04], [C.senores - .4, 'fr7', 1.05],
    [C.senoresE + .1, 'trav', 1], [C.piernadcha - .1, 'lee9', 1.04], [C.piernadchaE + .2, 'tarda', 1.09], [C.margen, 'dosF', 1.03], [C.porotro, 'insM', 1],
    [C.enlasqueno, 'skiF', 1.04], [C.canon, 'pliF', 1.04], [C.empezo, 'skiF', 1.03], [C.repasa, 'insR', 1], [C.tresveces, 'pliF', 1.05], [C.caro, 'dosF2', 1.04],
    [C.diez, 'diez', 1.1], [C.muchos - .1, 'skiD', 1.05], [C.diecisiete, 'skiD2', 1.04], [C.nocuenta, 'dosD', 1.03], [C.lametones, 'lame', 1.05], [C.despega + .5, 'pulg', 1.04],
    [C.elnombre, 'insN', 1], [C.siguiente, 'sig', 1.02], [C.siguiente + 1.2, 'insN2', 1], [C.otro, 'insN3', 1], [C.quien, 'skiQ', 1.04], [C.niabrann, 'filaEt', 1.03],
    [C.dentro, 'skiQ2', 1.04], [C.dedo, 'insD', 1], [C.hacia, 'skiQ2', 1.05], [C.leerlo, 'pliL', 1.04], [C.no, 'skiQ', 1.03], [C.digno - .5, 'pliL', 1.04], [C.ya - .3, 'final', 1.04]]); }
/* la cámara de cada plano: venEncSK(cx, calto, cz, x, alto, z, ps, sx, sy) (cámara en (cx, calto, cz); el punto (x, alto, z) a ps px por cm, desplazado sx, sy) */
const COT_CAM_SK = {
  entrada: (t, P) => venEncSK(0, 150, lerp(-320, -240, sm(P.u)), 30, 70, 800, 1.35, 0, 110),
  fila: (t, P) => { const b = cotRutaPosSK(cotRutasSK().bru, t); return venEncSK(-120, 40, b.z - 400, -76, 24, b.z - 130, 4.3, 10, 120); },
  lee0: (t, P) => cotCamPliSK(t, 0), lee3: (t, P) => cotCamPliSK(t, 3), lee6: (t, P) => cotCamPliSK(t, 6), lee9: (t, P) => cotCamPliSK(t, 9),
  fr01: venEncSK(-10, 132, 940 - 270, 160, 122, 940, 3.3, 130, -50),
  trav: (t, P) => { const s = cotRutaPosSK(cotRutasSK().ski, t); return venEncSK(-40, 138, s.z - 300, 150, 122, s.z, 3.1, 120, -56); },
  dos3: venEncSK(-70, 118, cotZSK(3) - 300, 104, 112, cotZSK(3) - 20, 3.4, 40, -50),
  caja: venEncSK(90, 126, cotZSK(4) - 170, 172, 122, cotZSK(4), 4.2, 60, -56),
  fr6: venEncSK(10, 130, cotZSK(6) - 240, 160, 124, cotZSK(6), 4.4, 110, -56),
  pliC6: (t, P) => cotCamPliCSK(t),
  gen: (t, P) => venEncSK(-40, 140, lerp(120, 300, sm(P.u)), 30, 120, 1500, 1.05, 60, -30),
  fr7: venEncSK(10, 136, cotZSK(7) - 230, 158, 126, cotZSK(7), 4.2, 110, -56),
  tarda: venEncSK(80, 122, cotZSK(9) - 190, 156, 118, cotZSK(9), 4.6, 60, -56),
  dosF: venEncSK(-90, 112, 2150, 96, 92, 2440, 3.4, 0, -30), dosF2: venEncSK(-40, 100, 2230, 100, 104, 2440, 4.0, 10, -50),
  skiF: venEncSK(40, 150, 2464 - 160, 145, 124, 2464, 6.6, -60, -56), /* con SKI detrás, entero, y el bocadillo abajo: arriba le tapaba la cabeza */
  pliF: (t, P) => { const p = cotEstadoSK(t).pliego; return venEncSK(p.x - 70, 60, p.z - 170, p.x, 50, p.z, 5.0, -110, 20); },
  diez: (t, P) => venEncSK(60, 116, lerp(520, 640, sm(P.u)), 140, 120, 2000, .86, 120, 10),
  skiD: venEncSK(-10, 148, 2420 - 170, 74, 124, 2420, 6.0, 40, -56), skiD2: venEncSK(-10, 150, 2420 - 130, 74, 124, 2420, 7.8, 40, -56),
  dosD: venEncSK(-60, 125, 2140, 90, 112, 2420, 3.6, 20, -50),
  lame: venEncSK(70, 132, cotZSK(8) - 260, 100, 124, cotZSK(8), 5.2, 30, -10),
  pulg: venEncSK(120, 132, cotZSK(8) - 300, 176, 122, cotZSK(8), 4.2, 40, 10),
  sig: venEncSK(-50, 132, cotZSK(7) - 300, 150, 112, cotZSK(7) + 40, 2.5, 140, 10),
  skiQ: venEncSK(30, 150, cotZSK(6) - 170, 145, 124, cotZSK(6), 6.4, -40, -56), skiQ2: venEncSK(40, 150, cotZSK(6) - 140, 145, 124, cotZSK(6), 7.8, -50, -58),
  filaEt: venEncSK(30, 142, cotZSK(6) - 260, 172, 124, cotZSK(7), 3.4, 130, -60),
  pliL: (t, P) => { const p = cotEstadoSK(t).pliego; return venEncSK(p.x - 90, 26, p.z - 150, p.x + 30, 50, p.z, 3.4, -40, 136); },
  final: (t, P) => venEncSK(-30, 140, lerp(1250, 1330, sm(P.u)), 90, 100, 1930, 2.2, 40, -20) };
/* Pliego leyendo la línea j: bajo, a ras de la factura, con la línea encendida delante y SKI al fondo, en la balda */
/* en el de la pierna izquierda (j 6) SKI se queda muy a la derecha y el borde lo cortaba: el encuadre se corre a la izquierda */
function cotCamPliSK(t, j) { const p = cotEstadoSK(t).pliego; return venEncSK(p.x - 120, 70, p.z - 200, p.x + 40, 34, p.z + 30, j === 6 ? 3.3 : 3.0, j === 6 ? -190 : -170, j === 6 ? 70 : 124); }
/* Pliego de cerca (habla) */
function cotCamPliCSK(t) { const p = cotEstadoSK(t).pliego; return venEncSK(p.x - 70, 52, p.z - 140, p.x, 36, p.z, 6.2, -40, 40); }
/* dónde va el bocadillo: .7 arriba (lo importante está abajo: Pliego, el suelo, un inserto), .3 abajo */
const COT_POS_SK = { entrada: .3, fila: .7, lee0: .7, lee3: .7, lee6: .7, lee9: .7, insF: .7, insM: .7, insR: .7, pliC6: .7, pliF: .3, pliL: .7, lame: .3, insN: .3, insN2: .3, insN3: .3, insD: .3 };

/* =====================================================================
   LOS INSERTOS: el papel a pantalla, delante de la luz de los frascos desenfocada (barata: degradados)
   ===================================================================== */
function cotFondoSK(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * .5, H * .42, 0, W * .5, H * .5, W * .75);
  g.addColorStop(0, 'rgb(74,52,60)'); g.addColorStop(.5, 'rgb(34,22,34)'); g.addColorStop(1, 'rgb(8,6,12)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* el bokeh de los frascos encendidos, cada uno de su color */
  const n = Math.min(10, frascosSK(t)); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const c = VEN_P_SK.COL[VEN_P_SK.CAP[i]], x = W * (.08 + .84 * hsh(i, 41)) + Math.sin(t * .3 + i) * W * .01, y = H * (.15 + .7 * hsh(i, 42)), r = H * (.1 + .08 * hsh(i, 43)), a = .16 + .06 * Math.sin(t * .9 + i * 2);
    const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, cssc(c, a)); gr.addColorStop(.7, cssc(c, a * .5)); gr.addColorStop(1, cssc(c, 0)); ctx.fillStyle = gr; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = .45; for (let k = 0; k < 22; k++) { const x = ((hsh(k, 2) * W + t * (6 + 10 * hsh(k, 3))) % (W + 40)) - 20, y = hsh(k, 4) * H, r = 2 + hsh(k, 5) * 4; ctx.fillStyle = 'rgba(255,226,180,.4)'; ctx.fillRect(x, y, r, r); }
  ctx.restore(); T0(); }
const COT_INS_SK = new Set(['insF', 'insM', 'insR', 'insN', 'insN2', 'insN3', 'insD']);
function cotInsertoSK(t, P, n) { const C = SKCOT, e = cotTSK(t, P.a, P.a + .18), dy = .015 * (1 - e); cotFondoSK(t);
  if (n === 'insF' || n === 'insM' || n === 'insR') { if (typeof papFacturaPintaSK === 'function') papFacturaPintaSK(t, { x: .5 + .005 * Math.sin(t * .5), y: .62 + dy, esc: 2, alto: 205, rot: -.012, a: e }); return; }
  if (typeof papEtiquetaPintaSK !== 'function') return; const V = cotVueltasSK();
  /* los reversos: el pulgar tapa el medio y el borde del plano corta el final (el nombre nunca se ve entero) */
  if (n === 'insN') papEtiquetaPintaSK(t, { n: 9, x: .76, y: .5 + dy, esc: 7, rot: -.03, polvo: .8, a: e });
  if (n === 'insN2') papEtiquetaPintaSK(t, { n: 8, giro: cotTSK(t, V[7][0], V[7][1]), pulgar: true, esquina: 0, dedo: 0, x: .76, y: .48 + dy, esc: 7, rot: .02, polvo: .8, a: e });
  if (n === 'insN3') papEtiquetaPintaSK(t, { n: 7, giro: cotTSK(t, V[6][0], V[6][1]), pulgar: true, esquina: 0, dedo: 0, x: .78, y: .5 + dy, esc: 7, rot: -.02, polvo: .8, a: e });
  if (n === 'insD') papEtiquetaPintaSK(t, { n: 7, giro: 1, pulgar: true, esquina: 0, x: .7, y: .47 + dy, esc: 5, rot: -.015, polvo: .8, a: 1 }); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
/* LOS CANTOS DE LAS BALDAS, por tramos. almacenSK (../src/20_decorados.js) pinta el canto de cada balda de una vez, del pie de la cámara hasta 64 m, y
   lo apunta a CAM.z + 42: sale POR ENCIMA de todo lo que hay en el pasillo (una raya que le cruza la cara a SKI y el lomo a Brusca cuando están junto a
   la balda). Aquí esa llamada se cambia por los mismos cantos en tramos de 180 cm, cada uno apuntado a su fondo: lo que está delante de un tramo (SKI,
   Brusca, un frasco sobre la balda) se pinta después. Más allá de 15 m, un solo tramo. (El arreglo de fondo va en almacenSK: apuntar cada tramo a su z.) */
function cotCantosPutSK(put_) { const zC = Math.max(CAM.z + 40, 0) + 2, Q = typeof ALMACEN_SK !== 'undefined' ? ALMACEN_SK : null; if (!Q) return put_;
  return (z, f) => { if (z !== zC) { put_(z, f); return; }
    const zA = Math.max(CAM.z + 14, 0), zB = CAM.z + 6400, zN = Math.min(zB, CAM.z + 1500), XS = Q.XS, P = Q.TRAMO || 180;
    const tramo = (a, b) => put_(b, () => { for (const yb of Q.BALDAS) for (const sd of [-1, 1]) { const xa = sd * XS, xb = sd * (XS - 12); decPolySK([[xa, yb, a], [xb, yb, a], [xb, yb, b], [xa, yb, b]], CAM.y < yb ? 'rgb(84,60,42)' : 'rgb(20,14,12)'); } });
    for (let a = zA; a < zN; a += P) tramo(a, Math.min(zN, a + P)); if (zN < zB) tramo(zN, zB); }; }
function sceneCotejarSK(t) { const C = SKCOT, P = cotPlanoSK(t, cotPlanosSK()), n = P.n;
  if (COT_INS_SK.has(n)) cotInsertoSK(t, P, n);
  else { camSet(cotCamSK(t, P, COT_CAM_SK)); const st = cotEstadoSK(t);
    venPasilloSK(cotCantosPutSK(put), t, { sinEtiqueta: st.sinE, items: (put_, tt, D) => { cotRepartoSK(put_, tt, D, st, n); } }); }
  const pos = H * (COT_POS_SK[n] ?? .3); POS.ski = POS.grimr = POS.pliego = POS.recolectora = pos;
  fadeTo('#000', 1 - cotTSK(t, C.A, C.A + .4)); fadeTo('#000', cotTSK(t, C.END - .35, C.END)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO (C8: léelos con guarda). Todo en segundos de película.
   lineas[j]: { n, cap (el capítulo: su tema en caja de música), lee (Pliego la lee: se ilumina en el suelo), mira (SKI ya está delante del
     frasco: el hueco donde entran los cuatro compases), enciende (t2: el vidrio, la nota, la luz), recuerdo [desde, lleno, tenue] }
   pasos: [[desde, hasta], …] (SKI andando) · saltitos: (Pliego) · barren: las escobitas (siempre que se ve la fila) · vuelta / siguiente / otro (las etiquetas del 8, el 7 y el 6): [se vuelve, vuelta, otra vez de frente, de frente] ·
   resbala: la del 8 baja por el cristal · el resto, los gestos.
   ===================================================================== */
function cotTiemposSK() { const C = SKCOT, F = facturaSK(), R = cotRutasSK(), r = v => +(+v).toFixed(2), V = cotVueltasSK();
  return { SKCOT: {
    lineas: F.map((l, j) => ({ n: l.n, cap: l.cap, lee: r(l.t), mira: r(j <= 1 ? C.costado - .3 : R.we[j - 2]), enciende: r(l.t2), recuerdo: [r(l.t2 - .9), r(l.t2 + .25), r(l.t2 + 6.7)] })),
    pasos: R.ski.map(s => [r(s[0]), r(s[1])]), saltitos: R.pli.map(s => [r(s[0]), r(s[1])]), barren: [r(C.fila), r(C.porbrannE)],
    tarda: [r(C.tarda), r(C.porbrann)], porbrann: r(C.porbrann), margen: r(C.margen + .1), repasa: [r(C.repasa + .2), r(C.tresveces - .3)], salgotres: r(C.tresveces),
    tapa: [r(C.tapa), r(C.abre)], diez: r(C.diez + .2),
    lametones: [r(C.lametones), r(C.despega)], despega: r(C.despega + .15), resbala: [r(C.despega + .1), r(C.despega + .8)], pulgar: r(C.pulgar + .25),
    vuelta: V[8].map(r), elnombre: r(C.elnombre), siguiente: V[7].map(r), otro: V[6].map(r), dedo: [r(C.dedo + .1), r(C.dedo + 2.3)], digno: [r(C.abre2 - 1.8), r(C.abre2)] } }; }
