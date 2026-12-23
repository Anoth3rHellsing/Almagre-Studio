/* =====================================================================
   LAS DESVENTURAS DE SKI · capítulo 10 · D29 · ¿CÓMO ES? (SKFRI) y SE ANOTA (SKFIN) · prefijo fri / FRI_
     sceneComoSK(t)     la charla del rompeolas, plano a plano (FRI_PLANOS_SK)
     sceneFinSK(t)      el almacén (utdEspejoFrascosSK), la losa con escarcha, el negro con dos voces y el reparto
     friTiemposSK()     los tiempos que oye 65_musica
     friSkiSK · friFilaSK    SKI y la fila en función de t: lo que hacen no depende del plano que los mire
   Prueba: SK_TAG=x node pruebas/fri.js
   ===================================================================== */
const friU = (t, a, b) => clamp((t - a) / (b - a));
const friS = (t, a, b) => { const u = friU(t, a, b); return u * u * (3 - 2 * u); };
/* la mano se hunde en friHundeSK: justo después de «El frío.» la mira, y la mete */
const FRI_HUNDE_SK = SKFRI.mete + 1.9;
function friTiemposSK() { return { SKFRI: { mete: FRI_HUNDE_SK, tirita: [SKFRI.tirita + .15, SKFRI.tac1] }, SKFIN: { llena: [SKFIN.llena, SKFIN.escribe], escribe: [SKFIN.escribe, SKFIN.sombra], empana: SKFIN.empana, piedra: SKFIN.piedra } }; }

/* ---------- SKI sentado de frente y de espaldas (14_ski10 solo lo tiene en 3/4) ---------- */
{ const ML = { manosLibres: true }, ev = (i, ...v) => v[i % v.length];
  const FS = (q = {}) => ({ ...ML, capa: 0, abre: 3, bob: 21, ojos: 'neutro', bajoSuelo: true, pI: { dx: -1, dy: 8 }, pD: { dx: 1, dy: 8 }, bI: { sh: [13, 26], el: [9, 33], ha: [13, 38] }, bD: { sh: [31, 26], el: [35, 33], ha: [31, 38] }, ...q, k10: { brazo: 0, mf: null, flecos: 70, ...(q.k10 || {}) } });
  const F = { friF: [0, 1, 2, 3, 4, 5].map(i => FS({ hy: i > 2 ? 1 : 0, ojos: i === 5 ? 'parpadeo' : 'neutro' })), friA: [0, 1, 2, 3, 4, 5].map(i => FS({ hy: -1, ojos: i === 4 ? 'parpadeo' : 'arriba' })),
    friR: [0, 1, 2, 3, 4, 5].map(i => { const z = i % 2; return FS({ bob: 21 - z, hx: ev(i, 0, 0, -1, -1, 1, 1), hy: -1 + z, ojos: i === 5 ? 'parpadeo' : 'risa', pI: { dx: -1 - z, dy: 8 }, pD: { dx: 1 + z, dy: 7 + z }, bI: { sh: [13, 25 + z], el: [8, 32], ha: [18, 35 - z] }, bD: { sh: [31, 25 + z], el: [36, 32], ha: [26, 36 - z] } }); }) }, TF = { friF: .45, friA: .5, friR: .11 };
  const E = { friE: [{ ...ML, capa: 0, bob: 21, bajoSuelo: true, k10: { corta: 61, brazo: 0, mf: null } }] }, TE = { friE: .5 };
  for (const [v, L, T] of [['frente', F, TF], ['espalda', E, TE]]) for (const n in L) { SKI.ANIM[v][n] = L[n]; SKI.ANIM_T[v][n] = T[n]; if (!SKI.SENTADO.includes(n)) SKI.SENTADO.push(n); } }

/* =====================================================================
   QUIÉN HACE QUÉ, en función de t
   ===================================================================== */
const friHablaSK = (t, who) => DLG.some(d => d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1));
const friTacSK = t => { let e = 9; for (const a of tacsSK()) if (t >= a) e = Math.min(e, t - a); return e; };
/* las runas de la máscara: 0 frías · 1 encendidas. Ya no se apagan */
const friRunaSK = t => friS(t, SKFRI.runas + .3, SKFRI.runas + 4);
/* SKI en 3/4: qué postura toca */
function friPoseSK(t) { const F = SKFRI, e = friTacSK(t);
  if (t >= F.mete && t < F.derecha - .05) return { anim: 'metemano', u: t < F.mete + .7 ? .12 : t < FRI_HUNDE_SK - .35 ? .28 : clamp(.28 + (t - FRI_HUNDE_SK + .35) / .9 * .4, .28, t > F.pica + .3 && t < F.pica + .8 ? .66 : 1) };
  if (t >= F.derecha - .05 && t < F.tiemblas - .1) return { anim: 'miraDerecha10' };
  if (t >= F.tirita + .15 && t < F.tac1 - .3) return { anim: 'tirita' };
  if (t >= F.tac1 - .3 && t < F.tac3 + 1.7) return e < .26 ? { anim: 'castanetea', golpe: e / .26 } : t > F.seguido - .1 && t < F.tac3 ? { anim: 'rompeolasEscucha' } : { anim: 'castanetea', golpe: 0 };
  if (t >= F.tac3 + 1.7 && t < F.nogusta - .1) return { anim: 'rie10' };
  if (friHablaSK(t, 'ski')) return { anim: 'rompeolasHabla' };
  if (friHablaSK(t, 'grimr') || (t > F.pausa2 + 2.4 && t < F.dilo) || (t > F.runas && t < F.yahora - .4)) return { anim: 'rompeolasEscucha' };
  return { anim: 'sentadoRompeolas' }; }
/* las runas en el sprite: unos píxeles ámbar en la máscara, a la rejilla de la celda */
const FRI_PX_SK = { tres4: [[-1, -3, 0], [-1, -4, .15], [1, -4, .35], [0, 4, .75]], frente: [[0, -3, 0], [0, -4, .1], [-2, -3, .2], [2, -3, .35], [0, 4, .75]] };
function friRunasPonSK(put_, t, R, vista, n) { if (!R || !R.cara || n <= 0) return; const [x, y, z] = R.cara; put_(z - .9, () => { const c = Math.max(1, Math.round(SKI.cell * PS(z) * U)), p = toPx(PJ(x, -y, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [i, j, a] of FRI_PX_SK[vista]) { const u = clamp((n - a * .8) / .2); if (u <= 0) continue; const L = .8 + .2 * Math.sin(t * 2.2 - a * 5); ctx.globalAlpha = u; ctx.fillStyle = `rgb(${255 * L | 0},${(150 + 40 * u) * L | 0},${50 * L | 0})`; ctx.fillRect(Math.round(p[0] + (i - .5) * c), Math.round(p[1] + (j - .5) * c), c, c); } ctx.restore(); T0(); }); }
function friSkiSK(put_, t, x, z, D, o = {}) { const vista = o.vista || 'tres4', n = friRunaSK(t), P = vista === 'frente' ? { anim: t >= SKFRI.tac3 + 1.4 && t < SKFRI.nogusta - .1 ? 'friR' : friHablaSK(t, 'grimr') || (t > SKFRI.silencio + .4 && t < SKFRI.silencio + 1.5) ? 'friA' : 'friF' } : vista === 'espalda' ? { anim: 'friE' } : friPoseSK(t);
  const e = friTacSK(t), sac = e < .16 && vista !== 'tres4' ? Math.sin(e * 80) * 2.4 * (1 - e / .16) : 0;
  const R = ski10SK(put_, t, x + sac, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), vista, ...P, ...o.ski }); if (!R || !R.cara) return R;
  if (vista !== 'espalda') luzCaraSK(R, t, { k: .5 });
  if (n > 0) { luzFocoSK(R.cara[0], R.cara[1], R.cara[2], 105, { col: [255, 184, 104], k: .5 * n * (.9 + .1 * Math.sin(t * 2.2)), aire: .16, actor: 0 }); if (vista !== 'espalda') friRunasPonSK(put_, t, R, vista, n); }
  return R; }

/* la fila: [Brusca, Pliego, la pelusa cuando baja]. Detrás de él, a lo largo del rompeolas: por eso de frente quedan al fondo y de espaldas, más cerca de la cámara que él */
const FRI_SITIO_SK = { perfil: { ski: [46, 500], brusca: [-118, 540, 1], pliego: [-262, 480, 1], bola: [2, 474, 1] }, contra: { ski: [0, 608], brusca: [135, 770, -1], pliego: [-150, 900, 1], bola: [-46, 606, 1] }, mar: { ski: [0, 700], brusca: [-165, 610, 1], pliego: [190, 520, -1], bola: [44, 690, 1] } };
const FRI_BAJA_SK = SKFRI.silencio + .5;
function friFilaSK(put_, t, vista, D, o = {}) { const F = SKFRI, S = FRI_SITIO_SK[vista], baja = t >= FRI_BAJA_SK, rie = t >= F.tac3 + .2 && t < F.nogusta;
  if (o.brusca !== false) { const [x, z, dir] = S.brusca, ap = F.tac2 + .55; let q = { anim: 'masticar' };
    if (t >= F.conversando - .2 && t < F.tiempo) q = { anim: 'quieta' }; else if (t >= F.nocontestabas && t < F.dilo) q = { anim: 'mirar' };
    else if (t >= F.runas + .6 && t < F.yahora) q = { anim: 'notaLumbre', t0: F.runas + .6 }; else if (t >= F.comoes && t < F.derecha) q = { anim: 'mirar' };
    else if (t >= F.paraque && t < F.tirita) q = { anim: 'masticaMira' }; else if (t >= F.tirita && t < ap) q = { anim: 'mirar' };
    else if (t >= ap && t < ap + 2.6) q = { anim: 'apartaSe', t0: ap }; else if (t >= ap + 2.6 && t < F.anadie) q = { anim: 'mirar' };
    brusca10SK(put_, t, x - (t >= ap + 2.6 ? 26 * dir : 0), z, { ...D.opcSK(x, z), dir, ...q, ...(baja ? { pelusa: false } : {}), ...o.bru }); }
  if (o.pliego !== false) { const [x, z, dir] = S.pliego; let q = { anim: 'reposo' };
    if (t >= F.conversando && t < F.tiempo) q = { anim: 'mira10' }; else if (t >= F.pica && t < F.quemaE + .3) q = { anim: 'asustado' }; else if (t >= F.tac3 + .1 && t < F.nogusta) q = { anim: 'emocionado' }; else if (t >= F.tac1 && t < F.seguido) q = { anim: 'mira10' };
    pliego10SK(put_, t, x, z, { ...D.opcSK(x, z), dir, ...q, ...o.pli }); }
  /* la pelusa baja del lomo y se arrima a la máscara, que da calor (o eso cree) */
  if (baja && o.bola !== false) { const [x, z, dir] = S.bola, B = S.brusca, u = friU(t, FRI_BAJA_SK, FRI_BAJA_SK + 1.7), v = Math.min(1, u * 1.02), X = lerp(B[0] + (x > B[0] ? 34 : -34), x, v), Z = lerp(B[1] - 20, z, v), n = 4, y = u < 1 ? Math.abs(Math.sin(u * n * PI)) * 13 + 34 * Math.pow(1 - u, 3) : t > F.tac3 && t < F.tac3 + 1.6 ? Math.abs(Math.sin((t - F.tac3) * 9)) * 9 * (1 - friU(t, F.tac3 + 1, F.tac3 + 1.6)) : 0;
    bolaSK(put_, t, X, Z, { d: 21, gorrito: true, dir: x > B[0] ? 1 : -1, y, ...D.opcSK(X, Z) }); } }

/* =====================================================================
   LOS PLANOS
   ===================================================================== */
/* un plano del mundo: cámara (a → b), la fila y SKI. o.alto de los bocadillos: siempre abajo (nada importante ahí) */
function friMundoSK(t, vista, a, b, u, o = {}) { camSet(pueCamSK(a, b || a, b ? u : 0)); if (o.ty) CAM.ty += o.ty; lightsBegin(); T0(); let R = null;
  pueRompeolasSK(put, t, { vista, ...(o.deco || {}), items: (p, tt, D) => { if (vista === 'perfil') p(507, () => pueBillSK(pueMuroSK(78), 94, -5, 507)); /* la losa suelta de la punta: ahí mete la mano */ if (o.antes) o.antes(p, tt, D); if (o.fila !== false) friFilaSK(p, t, vista, D, o); const S = FRI_SITIO_SK[vista].ski; if (o.sinSki !== true) R = friSkiSK(p, t, S[0], S[1], D, { vista: vista === 'contra' ? 'frente' : vista === 'mar' ? 'espalda' : 'tres4', ski: o.ski }); if (o.items) o.items(p, tt, D, R); } });
  if (!o.sinFlush) { flush(); lightsComp(1); } return R; }
const friPerfilSK = (a, b, o) => (t, u) => friMundoSK(t, 'perfil', a, b, u, o), friContraSK = (a, b, o) => (t, u) => friMundoSK(t, 'contra', a, b, u, o), friMarSK = (a, b, o) => (t, u) => friMundoSK(t, 'mar', a, b, u, o);

/* el último copo: baja mientras la cámara baja con él; se posa donde están ellos */
function friCopoSK(t, u, desde, hasta) { const x = W * (.44 + .05 * Math.sin(t * 1.3) + .03 * Math.sin(t * 2.9)) + (hasta[0] - W * .44) * friS(u, .55, 1), y = lerp(desde * H, hasta[1], friS(u, 0, 1)), c = Math.max(2, Math.round(H / 260)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - friU(u, .97, 1); ctx.fillStyle = '#ffffff'; for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) ctx.fillRect(Math.round(x + i * c), Math.round(y + j * c), c, c); ctx.restore(); T0(); }
function friGeneralSK(t, k, o = {}) { /* k 0…1: cuánto mira al cielo */ camSet(pueCamSK([-300, 500, .3, -240, 90, -2300, -260])); CAM.ty += 620 * k; lightsBegin(); T0(); let P = null;
  pueRompeolasSK(put, t, { vista: 'perfil', items: (p, tt, D) => { pueSkiLejosSK(p, tt, 40, 500, { q: 'sienta', dir: 1, fila: true, y: 0, bola: 34 }); const n = friRunaSK(t); if (n > 0) luzFocoSK(52, 66, 500, 90, { col: [255, 190, 110], k: .8 * n, aire: .3, actor: 0 }); P = toPx(PJ(56, -80, 500)); if (o.items) o.items(p, tt, D); } }); flush(); lightsComp(1); return P; }

/* la estrella que tirita: la cámara sube hasta encontrarla */
function friEstrellaSK(t) { const p = toPx([150, CAM.ty - 700]), c = Math.max(2, Math.round(H / 210)), v = .72 + .28 * Math.sin(t * 9) * Math.sin(t * 3.7), n = v > .8 ? 4 : 3; if (p[1] < 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff4d6'; for (let i = -n; i <= n; i++) { ctx.globalAlpha = v * (1 - Math.abs(i) / (n + 1.5)); ctx.fillRect(Math.round(p[0] + i * c), Math.round(p[1]), c, c); if (i) ctx.fillRect(Math.round(p[0]), Math.round(p[1] + i * c), c, c); } ctx.restore(); T0(); if (typeof luzFocoPantSK === 'function') luzFocoPantSK(p[0], p[1], 34 * U, { col: [255, 240, 208], k: v, aire: .3, actor: 0 }); }
/* el rito, de lejos: dos estibadoras se cruzan. Una se toca la gorra; un vaho; la otra contesta; siguen */
function friRitoSK(t, u, t0, t1) { const a = t0 + 1.15, b = t0 + 3.4, c = t0 + 4.8, z = 5200, y = -130, e = t - t0, X0 = 1130, v = 105, xA = X0 - 118 - v * Math.max(0, a - .3 - t) + v * Math.max(0, t - c), xB = X0 + 118 + v * Math.max(0, a - .3 - t) - v * Math.max(0, t - c - .25);
  camSet(pueCamSK([X0, z, 1.35, 130, 90, -500, -330])); lightsBegin(); T0();
  pueRompeolasSK(put, t, { vista: 'mar', gente: 0, items: (p, tt, D) => { const an = (q, t2, t3, cc) => t < a - .3 || t > cc ? { anim: 'anda' } : t >= t2 && t < t3 ? { anim: 'saluda', t0: t2, luego: 'reposo' } : { anim: 'reposo' };
    for (const [q, x, dir, t2, cc, s] of [[2, xA, 1, a, c, 1], [5, xB, -1, b, c + .25, 5]]) { luzFocoSK(x + dir * 40, -60, z, 250, { col: [255, 206, 122], k: .85, aire: .22 }); const R = morPoneSK(p, t, q, x, z + (s === 1 ? 0 : 60), { ...D.opcSK(x, z), y, dir, sem: s, ...an(q, t2, t2 + 1.2, cc) }); } } }); flush(); lightsComp(1); }

const friInsertoSK = fn => (t, u, a, b) => { fn(t, u, a, b); };
/* los encuadres: [x, z, ps, alto, y del cuadro, z de la cámara, altura de la cámara, tx]. En los cortos la cara va por encima del centro: abajo caben los bocadillos */
const FRI_ENC_SK = { grupo: [-60, 500, 1.55, -70, 20, -500, -190], dos: [-20, 500, 2.7, -62, -60, -500, -165], primerDos: [0, 500, 3.9, -66, -90, -500, -135], solo: [46, 500, 4.3, -66, -90, -500, -135, -330], mano: [58, 500, 3.6, -48, -40, -500, -150], oyen: [-150, 520, 2.5, -50, -40, -500, -165],
  frente: [0, 560, 3.7, -86, -80, -500, -130], frenteMedio: [0, 560, 2.3, -84, -20, -500, -145], frenteAncho: [0, 560, 1.7, -90, -20, -500, -170], espalda: [0, 700, 2.4, -50, 130, -500, -190] };
const FRI_PLANOS_SK = [
  [SKFRI.A, (t, u) => { const k = 1 - friS(u, .12, .95), P = friGeneralSK(t, k); friCopoSK(t, friU(u, .02, .97), .3, P || [W / 2, H / 2]); fadeTo('#000', 1 - friU(t, SKFRI.A, SKFRI.A + .5)); }],
  [680.3, friPerfilSK(FRI_ENC_SK.grupo)],
  [SKFRI.nada - .15, friPerfilSK(FRI_ENC_SK.dos)],
  [SKFRI.tantas - .2, friPerfilSK(FRI_ENC_SK.primerDos)],
  [SKFRI.conversando - .2, friContraSK(FRI_ENC_SK.frente)],
  [SKFRI.tiempo - .15, friRitoSK],
  [SKFRI.nocontestabas - .2, friPerfilSK(FRI_ENC_SK.solo)],
  [SKFRI.pausa2 - .1, friMarSK(FRI_ENC_SK.espalda)],
  [SKFRI.dilo - .35, friPerfilSK(FRI_ENC_SK.solo)],
  [SKFRI.frio6 - .2, friContraSK(FRI_ENC_SK.frente)],
  [SKFRI.runas + .15, friInsertoSK(t => utdMascaraPintaSK(t, { tac: false }))],
  [SKFRI.yahora - .2, friPerfilSK(FRI_ENC_SK.solo)],
  [SKFRI.eraeso - .15, friPerfilSK(FRI_ENC_SK.dos)],
  [SKFRI.corto - .2, friContraSK(FRI_ENC_SK.frenteAncho)],
  [SKFRI.silencio - .1, friMarSK(FRI_ENC_SK.espalda)],
  [SKFRI.comoes - .15, friContraSK(FRI_ENC_SK.frente)],
  [SKFRI.elque - .12, friPerfilSK(FRI_ENC_SK.solo)],
  [SKFRI.mete - .2, friPerfilSK(FRI_ENC_SK.mano)],
  [FRI_HUNDE_SK - .1, friInsertoSK(t => utdManoNievePintaSK(t, { u: friS(t, FRI_HUNDE_SK + .05, FRI_HUNDE_SK + .7) }))],
  [SKFRI.quema - .1, friPerfilSK(FRI_ENC_SK.mano)],
  [SKFRI.lamala - .2, friPerfilSK(FRI_ENC_SK.dos)],
  [SKFRI.derecha, friInsertoSK(t => utdDerechaPintaSK(t))],
  [SKFRI.tiemblas - .3, friPerfilSK(FRI_ENC_SK.solo)],
  [SKFRI.paraque - .15, friPerfilSK(FRI_ENC_SK.oyen)],
  [SKFRI.funciona - .15, friPerfilSK(FRI_ENC_SK.primerDos)],
  [SKFRI.ensename - .15, friContraSK(FRI_ENC_SK.frente)],
  [SKFRI.tirita, friPerfilSK(FRI_ENC_SK.mano)],
  [SKFRI.tac1 + .15, friInsertoSK(t => utdMascaraPintaSK(t, { runas: 1 }))],
  [SKFRI.tac2 + .1, friPerfilSK(FRI_ENC_SK.dos)],
  [SKFRI.seguido - .15, friContraSK(FRI_ENC_SK.frente)],
  [SKFRI.tac3 - .05, friInsertoSK(t => utdMascaraPintaSK(t, { n: 'tac', runas: 1, ab: 1 }))],
  [SKFRI.tac3 + 1.45, friPerfilSK(FRI_ENC_SK.primerDos)],
  [SKFRI.asi - .1, friContraSK(FRI_ENC_SK.frenteMedio)],
  [SKFRI.nogusta - .12, friPerfilSK(FRI_ENC_SK.solo)],
  [SKFRI.estrellas - .1, (t, u) => { friGeneralSK(t, friS(u, .22, .95) * .95); friEstrellaSK(t); }],
];
function sceneComoSK(t) { T_TP = t; SHX = 0; SHY = 0; t = clamp(t, SKFRI.A, SKFRI.END - 1e-3); const L = FRI_PLANOS_SK; let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : SKFRI.END; L[i][1](t, (t - a) / (b - a), a, b); fadeTo('#000', friU(t, SKFRI.END - .5, SKFRI.END - .05)); POS.ski = 0; POS.grimr = 0; }

/* =====================================================================
   SE ANOTA
   ===================================================================== */
const FRI_REPARTO_SK = ['Doña Amarra', 'Boya', 'Las morsas', 'Candil', 'Borrego', 'La Señora'], FRI_K_SK = {};
function friTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1, peso = 700) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `${peso} ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip(); ctx.globalAlpha = a * lerp(.55, 1, pul); ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .5 * pul; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = `rgba(255,240,200,${.6 * pul})`; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
function friMascaraSK(cx, cy, cell, on, a = 1) { const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); } ctx.restore(); T0(); }
/* la losa de siempre, con sus runas; aquí, además, helada */
function friLosaSK() { if (FRI_K_SK.losa) return FRI_K_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3); const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20); g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (FRI_K_SK.losa = c); }
function friRunaLosaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1); if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]); return L; }
function friLosaPlanoSK(t) { const S = SKFIN, pul = .8 + .2 * Math.sin((t - S.piedra) * 1.9), a = 1 - friU(t, S.negro - .55, S.negro); fill('#000'); if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, friS(t, S.piedra, S.negro)); ctx.globalAlpha = a; ctx.drawImage(friLosaSK(), W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
  const n = 22, u = friU(t, S.piedra, S.eter33 + .3); for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i) * lerp(.55, 1, pul), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .7, s = H * .03; ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of friRunaLosaSK(910 + i)) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
  ctx.restore(); T0();
  friTalladoSK('ÉTER: 33 %', W / 2, H * .31, H * .13, friS(t, S.eter33, S.eter33 + 1.4), a, pul); friTalladoSK('Se anota.', W / 2, H * .5, H * .08, friS(t, S.seanota, S.seanota + .9), a, pul);
  /* la escarcha crece desde los bordes y no llega a la talla */
  ctx.save(); ctx.globalAlpha = a; utdEscarchaPantSK(.22 + .2 * friS(t, S.piedra, S.seanota + 1), { hueco: [.5, .4, .42, .36] }); ctx.restore(); T0();
  lightsBegin(); T0(); LGF(0, -H * .1 / U, H * .9 / U, '255,160,60', .24 * pul * friS(t, S.eter33, S.eter33 + 1.4) * a); lightsComp(1); }
function friCreditosSK(t) { const c0 = SKFIN.creditos, a1 = friS(t, c0 + .25, c0 + .75), a2 = friS(t, c0 + .4, c0 + .9); fill('#000'); friMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .72 + .1 * Math.sin(t * 1.9), a1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
  ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('10  ·  Hace frío', W / 2, H * .445);
  ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = friS(t, c0 + .7, c0 + 1.1) * .9; ctx.fillText('con', W / 2, H * .55);
  ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; FRI_REPARTO_SK.forEach((s, i) => { ctx.globalAlpha = friS(t, c0 + .8 + i * .1, c0 + 1.3 + i * .1); ctx.fillText(s, W * (.5 + (i % 3 - 1) * .27), H * (.62 + Math.floor(i / 3) * .065)); });
  ctx.globalAlpha = friS(t, c0 + 1.5, c0 + 2); ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83); ctx.restore(); T0(); }
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN; t = clamp(t, S.A, S.END); if (t < S.piedra) { utdEspejoFrascosSK(t); return; }
  if (t < S.negro) friLosaPlanoSK(t); else if (t < S.creditos) fill('#000'); else friCreditosSK(t);
  if (t < S.negro || t >= S.creditos) postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = t < S.negro ? H * .2 : 0; POS.ski = 0; fadeTo('#000', 1 - friU(t, S.piedra, S.piedra + .4)); fadeTo('#000', friU(t, S.END - .5, S.END)); }

/* ---------- la carga: los sprites y, después, un cuadro cada poco para que ningún corte estrene nada ---------- */
const friTramoSK = (a, b, s) => { const L = []; for (let t = a; t < b; t += s) L.push(t); return L; };
function friCalientaSK(fn, ts) { ctx.save(); try { for (const t of ts) { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(t); (t >= SKFIN.A ? sceneFinSK : fn)(t); } } catch (e) { if (typeof console !== 'undefined') console.warn('fri · carga: ' + e.message); } ctx.restore(); T0(); POS = {}; }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(
  ['Aprendiendo a tiritar…', () => { sk10HornoSK(SKFRI.A + 5, ['sentadoRompeolas', 'rompeolasHabla', 'rompeolasEscucha', 'metemano', 'miraDerecha10', 'tirita', 'castanetea', 'rie10'].map(anim => ({ anim })).concat([...['friF', 'friA', 'friR'].map(anim => ({ anim, vista: 'frente' })), { anim: 'friE', vista: 'espalda' }])); friLosaSK(); }],
  ['Poniéndose la mano en la nieve…', () => friCalientaSK(sceneComoSK, friTramoSK(SKFRI.A + 4, SKFRI.mete, 1.1))], ['Dejando de notarla…', () => friCalientaSK(sceneComoSK, friTramoSK(SKFRI.mete + .2, SKFRI.tirita, .8))], ['Más seguido…', () => friCalientaSK(sceneComoSK, friTramoSK(SKFRI.tirita + .1, SKFRI.estrellas, .37).concat(SKFIN.piedra + 1))]);
