/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · 4 SE TE NOTA (SKGRD, el guardarropa) y 12 SI LO SUPIERAN TODOS (SKSPR, las sombrereras) · director de escenas D31 · prefijo not / NOT_
   4 · la idea: NADIE DICE LO QUE VE. La del guardarropa mira a SKI, el brazo y los novecientos abrigos; abre la boca, la cierra y desea que se divierta. Es el primer aviso y es de balde.
       Los abrigos están detrás en todos los planos y nadie los nombra. El brazo hace por fuera lo que él hace por dentro. Y Brusca se come las etiquetas, que es de lo que va todo.
   12 · la idea: LA PREGUNTA NO SE CONTESTA, Y ESO ES CONTESTAR. Pocos planos, la cámara quieta y él, pequeño en su balda, con el salón riéndose abajo. La pregunta se hace de espaldas, mirando a los que lo saben.
       El silencio es frontal. A SKI no se le ve nunca la cara de cerca: lo cuentan las manos, la espalda y una cabeza que dice que sí muchas veces.
   Cómo está hecho: una lista de planos por escena (notPlanosSK / notTodosPlanosSK: [desde, nombre, encuadre, opciones]) y la cámara quieta. Los planos Pp e Ins son a pantalla completa:
   notGuardaPpSK (la del guardarropa, con el motor de primeros planos de K20) y notBotonInsSK (el botón en la mano izquierda, con las piezas de K21). uteBruscaPintaSK es de K21.
   SKI de espaldas en la balda: no hay dibujo sentado de espaldas; va de pie detrás del canto (z > borde + 60) y la balda le tapa de la cadera para abajo.
   Los instantes finos, para la música: notTiemposSK() (al final).
   ===================================================================== */
const notU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), notEn = (t, a, b) => t >= a && t < b, notS = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const notLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
const notHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .3))) return true; return false; };
function notGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, notU(t, d.t - .1, d.t + .1) * (1 - notU(t, z, z + .35))); } return h; }
function notPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, o] = L[i]; return { n, a, b: i < L.length - 1 ? L[i + 1][0] : fin, A, i, e: t - a, ...(o || {}) }; }
/* el lado de los bocadillos: abajo, salvo que el plano diga otra cosa. Se pone al final: los muñecos escriben su POS al pintarse */
const notLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'brusca', 'guarda']) POS[w] = y; };
/* SKI con la cara de su línea y los ojos de Grímr encendidos cuando habla */
function notSkiSK(put_, t, x, z, D, o = {}) { const q = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...o }; if (q.expr === undefined) { const d = notLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski11SK(put_, t, x, z, q), g = notGrimrSK(t); if (!R || !R.cara || o.vista === 'espalda' || z - CAM.z < 15) return R; if (typeof luzCaraSK === 'function') luzCaraSK(R, t, { k: o.kCara ?? .4 });
  if (g > .01) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(260, 34 * s)), '255,170,70', .4 * pul); LGF(p[0], p[1], Math.max(6, Math.min(100, 11 * s)), '255,236,170', .4 * pul); }); } return R; }

/* =====================================================================
   4 · EL GUARDARROPA
   ===================================================================== */
const NOT_LLEGA_SK = 3.3, NOT_ESC_SK = 586;   /* lo que tarda en llegar al mostrador · la x donde se esconde, junto al perchero */
function notPlanosSK() { const G = SKGRD; return [
  [G.A, 'llega', [-90, 880, 1.75, -165, 60, 0, -150], { lado: 'abajo' }],
  [G.abrigo - .2, 'pide', [36, 900, 4.3, -112, 10, 0, -132]],
  [G.nollevo - .2, 'nollevo', [20, 780, 4.1, -100, 40, 0, -125, 0]],
  [G.nollevoE + .26, 'Pp1', null],
  [G.abrigos + 1.25, 'nave', 'guardarropa.enorme'],
  [G.abrigos + 2.95, 'Pp2', null],
  [G.perchero - .18, 'esconde', [560, 700, 2.7, -120, 60, 0, -125]],
  [G.perchero + 1.85, 'pompas', [620, 720, 5, -112, 40, 0, -125]],
  [G.nervioso - .2, 'nervioso', [560, 700, 3.5, -106, 50, 0, -120]],
  [G.noestoy - .2, 'noestoy', [590, 700, 4.3, -98, 50, 0, -115]],
  [G.estira - .02, 'estira', [545, 700, 3.5, -92, 60, 0, -112]],
  [G.siempre - .2, 'siempre', [610, 720, 4.8, -104, 40, 0, -120]],
  [G.dentro - .2, 'dentro', [476, 700, 4.5, -72, 30, 0, -100]],
  [G.pordentro - .2, 'pordentro', [610, 720, 4.8, -104, 40, 0, -120]],
  [G.siento - .2, 'lejos', [330, 800, 1.7, -180, 50, 0, -150]],
  [G.ati - .2, 'ati', [590, 700, 4.3, -98, 50, 0, -115]],
  [G.educacion - .2, 'educacion', [470, 720, 2.5, -132, 50, 0, -135]],
  [G.etiquetas - .22, 'etiquetas', [-815, 700, 3.1, -112, 40, 0, -115]],
  [G.etiquetas + 1.25, 'InsUna', null],
  [G.esono - .2, 'esono', [-716, 690, 3.1, -112, 60, 0, -110], { lado: 'arriba' }],
  [G.otra - .2, 'mira', [-722, 690, 4, -72, 50, 0, -95]],
  [G.otra + .75, 'InsOtra', null]]; }
/* la hora de cada tijeretazo: [segundo en que se suelta, qué etiqueta]. Las dos primeras ya se las había comido */
const notRasgaSK = () => { const E = SKGRD.etiquetas; return { una: E + .75, dos: E + 1.25 + .9, tres: SKGRD.esono + 1.75, otra: SKGRD.otra + 1.5 }; };
const notComidasSK = t => { const T = notRasgaSK(); return t < T.una ? 2 : t < T.dos ? 3 : t < T.tres ? 4 : t < T.otra ? 5 : 6; };
function notGrdSkiSK(P, t, D, Q) { const G = SKGRD, S = D.sitios, x1 = S.ski.x, z1 = S.ski.z;
  if (t < G.perchero - .18) { const tl = G.A + NOT_LLEGA_SK, v = pasoSK('ski', 'tieso11', 1); if (t < tl) return notSkiSK(P, t, x1 - (tl - t) * v, z1, D, { anim: 'tieso11', dir: 1 });
    return notSkiSK(P, t, x1, z1, D, { anim: notEn(t, G.nollevo - .2, G.nollevoE + .26) ? 'brazoCaido' : notEn(t, G.abrigos + 1, G.abrigos + 2.95) ? 'inmovil' : 'disimula', dir: 1, ...(t > G.abrigos + 1 ? { t0: G.abrigos + 1 } : {}) }); }
  const x = NOT_ESC_SK, z = S.ladoPerchero.z, sale = G.perchero - .18, ti = 1.7, v = pasoSK('ski', 'tieso11', 1);
  if (t < sale + ti) return notSkiSK(P, t, x - (sale + ti - t) * v, z, D, { anim: 'tieso11', dir: 1 });
  let q = { anim: 'disimula', dir: 1 };
  if (t < G.quepasaE + .2) q = { anim: t < G.quepasa - .5 ? 'agarraBrazo' : 'miraManga', dir: 1, ...(t < G.quepasa - .5 ? {} : { t0: G.quepasa - .5, dur: 1.4 }) };
  else if (t < G.noestoy - .2) q = { anim: 'agarraBrazo', dir: 1 };
  else if (t < G.estira - .02) q = { anim: 'disimula', dir: -1 };
  else if (t < G.estira + 1.26) q = { anim: 'estira11', dir: -1, t0: G.estira };
  else if (t < G.siempre - .2) q = { anim: 'aprietaBrazo', dir: -1 };
  else if (t < G.siempreE + .2) q = { anim: 'agarraBrazo', dir: 1 };
  else if (t < G.pordentro - .2) q = { anim: 'miraManga', dir: 1, t0: G.dentro - .2, dur: 2.2 };
  else if (t < G.pordentroE + .2) q = { anim: 'deLado', dir: 1 };
  else if (t < G.ati - .2) q = { anim: 'brazoCaido', dir: 1 };
  else if (t < G.educacion - .2) q = { anim: 'deLado', dir: 1 };
  else q = { anim: 'brazoCaido', dir: 1 };
  /* para estirarse da un paso al frente: la mano pasa por delante del paragüero */ return notSkiSK(P, t, x, notEn(t, G.estira - .02, G.siempre - .2) ? 684 : z, D, q); }
function notGrdGuardaSK(P, t, D) { const G = SKGRD, S = D.sitios.guarda, o = { ...D.opcSK(S.x, S.z), y: S.y, dir: -1, anim: 'espera' }; if (notHablaSK('guarda', t)) o.anim = 'habla'; else if (notEn(t, G.nollevoE, G.abrigos + 3)) { o.anim = 'mira'; o.t0 = G.abrigos + 1.25 - 1.32; } return nobPoneSK(P, t, 'guarda', S.x, S.z, o); }
/* Brusca va de abrigo en abrigo por la barra; Pliego llega cuando ya es tarde */
function notGrdBruscaSK(P, t, D) { const G = SKGRD, T = notRasgaSK(), z = D.sitios.brusca.z, en = i => D.etiquetas[i][0] - 60, v = pasoSK('brusca', 'sigilo', 1) || pasoSK('brusca', 'andar', 1), L = D.opcSK(-900, z); let x = en(2), q = { anim: 'comeEtiqueta', t0: T.una - 1.2, dir: 1 };
  if (t >= T.una + 1.2) { const t1 = T.tres - 1.2; x = en(4); q = t < t1 ? { anim: 'masticar', dir: 1 } : { anim: 'comeEtiqueta', t0: t1, dir: 1 }; if (t < t1) x = Math.max(en(3), en(4) - (t1 - t) * v), q = { anim: x > en(3) ? 'andar' : 'masticar', dir: 1 }; }
  if (t >= T.tres + 1.75) q = { anim: 'masticaMira', dir: 1 };
  return brusca11SK(P, t, x, z, { ...L, ...q }); }
function notGrdPliegoSK(P, t, D) { const G = SKGRD, z = 664, x1 = -566, o = D.opcSK(x1, z); if (t < G.etiquetas - 1) return pliego11SK(P, t, -330, 800, { ...D.opcSK(-330, 800), anim: 'reposo', dir: 1 }); const v = pasoSK('pliego', 'andar', 1) || 60, tl = G.esono + .1; if (t < tl) return pliego11SK(P, t, x1 + (tl - t) * v, z, { ...o, anim: 'andar', dir: -1 }); return pliego11SK(P, t, x1, z, { ...o, anim: notHablaSK('pliego', t) ? 'hablar' : 'asustado', dir: -1 }); }
function sceneNotaSK(t) { const G = SKGRD, P = notPlanoSK(t, notPlanosSK(), G.END), T = notRasgaSK();
  if (P.n === 'Pp1' || P.n === 'Pp2') notGuardaPpSK(t, P.n === 'Pp1' ? 0 : 1, P.e);
  else if (P.n === 'InsUna') uteBruscaPintaSK(t, { e: t - T.dos + 1.25 });
  else if (P.n === 'InsOtra') uteBruscaPintaSK(t, { otra: true, e: t - T.otra + .75 });
  else { camSet(antCamSK(P.A)); const izq = P.a >= G.etiquetas - .3; antGuardarropaSK(put, t, { cae: Math.pow(notU(t, G.estira + .42, G.estira + 1.02), 1.7), comidas: notComidasSK(t), comeT: T.una,
      items: (Q, t, D) => { notGrdGuardaSK(Q, t, D); if (!izq) notGrdSkiSK(Q, t, D, P); if (izq) notGrdBruscaSK(Q, t, D); if (izq || t < G.perchero) notGrdPliegoSK(Q, t, D); if (!izq && t < G.perchero) brusca11SK(Q, t, -420, 800, { ...D.opcSK(-420, 800), anim: 'mirar', dir: -1 }); } }); }
  notLadoSK(P); }

/* ---- la del guardarropa, de cerca. Rejilla de 320 × 180. Detrás, los abrigos ---- */
const NOT_PP_SK = new Map();
function notAbrigosPpSK() { let c = NOT_PP_SK.get('fondo'); if (c) return c; c = mk(320, 180); const g = c.getContext('2d'); g.drawImage(nobFondoPpSK('salon'), 0, 0); const C = [[104, 52, 40], [70, 58, 66], [126, 84, 44], [66, 74, 56], [120, 66, 62], [92, 70, 50], [58, 52, 74], [134, 98, 66]], r = (x, y, w, h, q, k) => { g.fillStyle = `rgb(${q.map(v => Math.round(Math.min(255, v * k))).join(',')})`; g.fillRect(x, y, w, h); };
  for (const [fila, y0, an, k0] of [[0, 14, 20, 1.25], [1, 40, 34, .92]]) { r(0, y0 - 5, 320, 2 + fila, [196, 138, 66], 1); for (let i = 0; i * an < 330; i++) { const x = i * an - 6 - (fila ? 9 : 0), q = C[Math.floor(hsh(i, 61 + fila) * 8)], L = 180 - y0; for (let j = 0; j < an - 1; j++) { const u = (j + .5) / an, hom = Math.round(Math.pow(Math.abs(u - .5) * 2, 2) * an * .3), pli = Math.sin(j * (fila ? .8 : 1.2) + i) * .08; r(x + j, y0 + hom, 1, L, q, k0 * (.78 + .34 * (1 - u) + pli)); } const m = x + Math.round(an / 2); r(m - 1, y0 - 5, 1, 5, [230, 190, 110], 1); r(m - 3, y0, 6, 3, q, k0 * .55); r(m, y0 + 4, 1, L, q, k0 * .5); for (let b = 0; b < 4; b++) r(m + 2, y0 + 22 + b * 22, 2, 2, [240, 206, 122], .9 * k0); } }
  const G = g.createRadialGradient(160, 92, 30, 160, 92, 190); G.addColorStop(0, 'rgba(255,196,110,.3)'); G.addColorStop(.5, 'rgba(60,20,20,.16)'); G.addColorStop(1, 'rgba(30,8,14,.6)'); g.fillStyle = G; g.fillRect(0, 0, 320, 180); NOT_PP_SK.set('fondo', c); return c; }
/* las caras: 0 mira a SKI · 1 mira el brazo · 2 parpadeo · 3 coge aire · 4 la boca abierta y el dedo en alto · 5 se lo piensa · 6 la cierra · 7, 8, 9 «que se divierta» · 10 se queda */
const notCaraPSK = i => { const b = { a: 24, ...nobMosSK, ojos: 'abierto', ab: 1, mira: [.4, -.6], cp: 8, cejaY: 1, lab: 1, an: [0, .1, .1] }, d = (h, m) => ({ bI: [.62, h, 1.0], mI: { dir: [0, 1, .1], polo: [1, -.6, 0], palma: 1 }, boca: m, hom: 1.4, an: [-.2, -.2, .2], cp: 11 });
  return { ...b, ...[{}, { mira: [.75, .9], cp: -6, ab: 1.1 }, { ab: 0 }, { boca: .15, cp: 11 }, d(.8, .7), { ...d(.72, .35), mira: [-.6, 0] }, { ab: .1, cp: -4, an: [.15, .3, 0] }, { boca: .5, ab: .75, cp: 2, an: [.1, .2, 0] }, { boca: .15, ab: .75, cp: 2, an: [.1, .2, 0] }, { boca: .3, ab: .75, cp: 4, an: [.15, .2, 0] }, { ab: .75, cp: 2, an: [.15, .3, 0], mira: [.5, .2] }][i] }; };
const notCaraFigSK = i => nobPpFigSK('notGuarda' + i, { ...NOB_NOMBRES_SK.guarda, n: 7 }, notCaraPSK(i), { e: 3.5, X: 0, Y: 6 });
/* mira hacia la izquierda, que es donde está SKI: el dibujo, vuelto del revés (una vez) */
function notCaraLzSK(i) { const k = 'cara' + i; let c = NOT_PP_SK.get(k); if (c) return c; const F = notCaraFigSK(i), l = nobPpLzSK(F, 'salon'), s = mk(320, 180), g = s.getContext('2d'); g.imageSmoothingEnabled = false; g.translate(320, 0); g.scale(-1, 1); const t = l.c || l; g.drawImage(t, 160 + F.dx, 90 + F.dy); NOT_PP_SK.set(k, s); return s; }
function notGuardaPpSK(t, cual, e) { let i; const ha = notHablaSK('guarda', t); if (!cual) i = e < .62 ? 0 : e < .72 ? 2 : 1; else if (ha) i = [7, 8, 9, 8, 7, 9, 7, 8][Math.floor(t * 8) % 8]; else i = e < .2 ? 3 : e < .82 ? 4 : e < 1.08 ? 5 : e < 1.32 ? 6 : 10;
  uteRejaSK(q => { q.D(notAbrigosPpSK()); q.D(notCaraLzSK(i), 0, i === 1 ? 2 : i === 4 ? -2 : 0); }, { junto: true }); }

/* =====================================================================
   12 · LAS SOMBRERERAS
   ===================================================================== */
function notTodosPlanosSK() { const S = SKSPR; return [
  [S.A, 'general', 'sombrereras.general'],
  [S.sombrereras + 2.7, 'brusca', 'sombrereras.brusca'],
  [S.cofre - .2, 'cofre', [40, 600, 3, -60, 0, 0, -90]],
  [S.y - .2, 'y', [0, 600, 4.2, -54, 0, 0, -84]],
  [S.sesientaE + .22, 'nadie', [-70, 600, 1.9, -140, 30, 0, -130]],
  [S.final - .2, 'final', [40, 600, 3, -60, 0, 0, -90]],
  [S.buenos - .2, 'buenos', [0, 600, 4.2, -54, 0, 0, -84]],
  [S.rie - .18, 'abajo', [-60, 700, 2.2, -90, 230, 0, -400], { esp: 1 }],
  [S.rie + 2.3, 'InsBoton', null],
  [S.oye - .2, 'oye', [110, 640, 3.5, -62, 0, 0, -86]],
  [S.dirias - .2, 'pregunta', [30, 700, 2.7, -44, 190, 0, -230], { esp: 1, lado: 'arriba' }],
  [S.calla - .16, 'calla', [0, 600, 3.6, -56, 0, 0, -86]],
  [S.calla + 2.9, 'ojo', [205, 730, 8.6, -88, 20, 0, -95]],
  [S.noquiero - .2, 'noquiero', [40, 600, 3, -60, 0, 0, -90]],
  [S.asiente - .15, 'asiente', [0, 600, 3.6, -56, 0, 0, -86]],
  [S.queeducado - .2, 'queeducado', [110, 640, 3.5, -62, 0, 0, -86]],
  [S.abajo - .1, 'vals', 'sombrererasEspaldas.lejos', { esp: 1 }]]; }
/* dormida, con la cabeza algo menos caída que en duerme11, para que la oreja no le tape el ojo (aquí el ojo cuenta). 0–7 duerme · 11 el ojo abierto */
REP_ANIM_SK.brusca.notDuerme = Array.from({ length: 12 }, (_, i) => ({ pose4: 'c5', agua: 0, echada: 1, dy: 11, cab: [3, 3 + (i % 8 > 3 && i < 8 ? 1 : 0)], giro: .08, etq: .35, aprieta: 1, sk11Hilo: 6, expr: i === 11 ? 'fijo' : 'parpadeo' })); REP_ANIM_T_SK.brusca.notDuerme = .4; REP_CAP5_SK.brusca.push('notDuerme');
/* Brusca duerme encima de una sombrerera. Abre un ojo una vez, en el silencio, y lo cierra */
function notDuermeSK(P, t, D) { const b = D.sitios.brusca, T = SKSPR.calla + 3.7, i = notEn(t, T, T + .95) ? 11 : Math.floor(t / .4) % 8; const R = brusca11SK(P, t, b.x, b.z, { ...D.opcSK(b.x, b.z), y: b.y, anim: 'notDuerme', i, dir: -1 });
  /* en esta postura la oreja le tapa el ojo: se pinta delante, cerrado o abierto */ if (R && R.boca) { const c = REP_CELL_SK, e = t - T, ab = e < 0 || e > .95 ? 0 : e < .1 || e > .85 ? 1 : 2; sk11LienzoSK(P, b.z, b.z - .6, REP_CELL_SK / SKI.cell, B => { const o = B.en(R.boca[0] + 4.6 * c, R.boca[1] + 9 * c), n = 'rgb(26,16,20)', a = 'rgb(236,186,66)', q = 'rgb(255,226,130)';
      if (!ab) { B.p(o, -2, 0, n, 4); B.p(o, -3, -1, n); B.p(o, 2, -1, n); } else { B.p(o, -3, ab > 1 ? -2 : -1, n, 6, ab > 1 ? 4 : 3); B.p(o, -2, ab > 1 ? -1 : 0, a, 4, ab > 1 ? 2 : 1); if (ab > 1) B.p(o, -2, -1, q, 4); B.p(o, -2, ab > 1 ? 0 : 0, n, 2); } }); }
  return R; }
function notSentadoSK(P, t, D, n) { const S = SKSPR, s = D.sitios.ski; let q = { anim: 'sentadoAlto' };
  if (n === 'general' || n === 'cofre' || n === 'y') q = { anim: 'botonDedos' };
  if (n === 'nadie') q = { anim: 'sentadoAlto', i: 0 };
  if (n === 'calla') q = { anim: 'sentadoAlto', i: 0 };
  if (n === 'noquiero') q = { anim: 'sentadoAlto', i: t < S.noquieroE - .5 ? 0 : 4 };
  if (n === 'asiente') { const e = t - S.asiente - .25, T = 1.12; q = { anim: 'asiente11', u: e < 0 ? 0 : Math.min(.999, (e % T) / T) }; }
  return notSkiSK(P, t, s.x, s.z, D, { ...q, y: s.y, dir: 1 }); }
const NOT_CADERA_SK = 50;   /* de los pies a la balda, cuando se sienta (cm) */
/* al final, con el vals de abajo, se mece: una celda a cada lado, un compás cada una */
function notEspaldaSK(P, t, D, n) { const z = D.borde + 63, v = n === 'vals' && t > SKSPR.abajo + 1 ? valsSK(t) : null, x = D.sitios.ski.x + (v ? (v.n % 2 ? 1 : -1) * (v.b === 0 && v.ub < .5 ? 0 : 1) * SKI.cell : 0); return notSkiSK(P, t, x, z, D, { vista: 'espalda', anim: 'reposo', y: -NOT_CADERA_SK, sombra: false, dir: 1, luz: [{ col: [8, 5, 12], a: .45 }] }); }
function sceneTodosSK(t) { const S = SKSPR, P = notPlanoSK(t, notTodosPlanosSK(), S.END);
  if (P.n === 'InsBoton') notBotonInsSK(t, P.e, P.b - P.a);
  else { camSet(antCamSK(P.A)); antSombrererasSK(put, t, { vista: P.esp ? 'espaldas' : 'frente', items: (Q, t, D) => { notDuermeSK(Q, t, D); if (P.esp) notEspaldaSK(Q, t, D, P.n); else notSentadoSK(Q, t, D, P.n); } }); }
  notLadoSK(P); }
/* ---- EL BOTÓN en la mano izquierda: le da vueltas con el pulgar; en las yemas, polvo de ala ---- */
const NOT_ORO_SK = ['#fff0b8', '#ffd66e', '#e8a63c'];
function notManoLzSK(k) { return uteManoLzSK('notBoton|' + k, { x: 214, y: 208, esc: 2.35, rot: Math.PI - .32, palma: true, esp: true, f: [.3 + .03 * k, .27 + .02 * k, .36, .46], ab: .8, pa: 14 - 4 * k, pf: .28 + .07 * k, pz: .5 }, UTE_AMB_SK.calido); }
function notBotonInsSK(t, e, dur) { const ph = e * .62, k = Math.round(2 + 2 * Math.sin(ph * 6.283)), M = notManoLzSK(k), g0 = Math.cos(ph * 6.283 * .5), w = Math.max(.16, Math.abs(g0)), be = Math.round(Math.sin(t * 1.1) * 1);
  uteInsertoSK(t, {}, q => { const g = q.g, T = M.tips, a = T[0], b = T[4], bx = Math.round((a[0] + b[0]) / 2), by = Math.round((a[1] + b[1]) / 2) + be; q.D(uteFondoLzSK('salon')); uteGloSK(g, 150, 176, 150, .34 + .04 * Math.sin(t * 2.1), '255,196,110'); q.D(M, 0, be);
    /* el polvo de las alas, en las yemas */ for (let j = 0; j < 4; j++) for (let i = 0; i < 40; i++) { const an = hsh(i, 301 + j) * 6.283, r = 11 * Math.sqrt(hsh(i, 311 + j)), x = T[j][0] + Math.cos(an) * r, y = T[j][1] + be + Math.sin(an) * r * .9; const br = Math.sin(t * 2.2 + i * 1.9 + j) > .8; q.R(x, y, 1, 1, br ? '#ffffff' : NOT_ORO_SK[i % 3]); }
    /* el botón, de canto y de cara */ const N = uteNacarLzSK(ph * 9, 22), W2 = Math.max(3, Math.round(N.width * w)); g.globalAlpha = .4; g.fillStyle = '#08050a'; g.beginPath(); g.ellipse(bx + 3, by + 5, W2 / 2, 21, 0, 0, 7); g.fill(); g.globalAlpha = 1; if (w < .5) { g.fillStyle = '#8f7c92'; g.beginPath(); g.ellipse(bx + 3, by, W2 / 2 + 1, 21, 0, 0, 7); g.fill(); } g.drawImage(N, 0, 0, N.width, N.height, bx - (W2 >> 1), by - (N.height >> 1), W2, N.height); if (w > .93) uteGloSK(g, bx, by, 34, .2, '255,230,236');
    /* lo que se suelta y cae */ for (let i = 0; i < 16; i++) { const vi = 2.2, u = ((e + hsh(i, 331) * vi) % vi) / vi, x = T[i % 4][0] + (hsh(i, 332) - .5) * 16 + 5 * Math.sin(u * 5 + i), y = T[i % 4][1] + 6 + u * 74; g.globalAlpha = (1 - u) * .95; q.R(x, y, i % 5 ? 1 : 2, i % 5 ? 1 : 2, NOT_ORO_SK[i % 3]); } g.globalAlpha = 1; }); }

/* =====================================================================
   LA CARGA Y LOS TIEMPOS
   ===================================================================== */
/* pinta dos cuadros de cada plano en la carga, para que el corte no se note: el decorado quieto y las posturas, ya con su luz */
function notPintaCargaSK(L, fn, fin) { const pos = POS, cam = { ...CAM }; POS = {}; try { L.forEach((P, i) => { if (!P[2]) return; const b = i + 1 < L.length ? L[i + 1][0] : fin; const T = [P[0] + .9 * (b - P[0]), P[0] + .02]; if (P[1] === 'estira') for (let k = 0; k < 14; k++) T.push(P[0] + .07 + .09 * k); /* el brazo que se estira: catorce posturas */ for (const t of T) { luzEmpiezaSK(t); fn(t); luzCierraSK(t); } }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Contando abrigos…', () => { notAbrigosPpSK(); for (let i = 0; i < 11; i++) notCaraLzSK(i); for (let k = 0; k < 5; k++) notManoLzSK(k); for (let i = 0; i < 16; i++) uteNacarLzSK(i, 22); }],
  ['Buscando dónde esconderse…', () => notPintaCargaSK(notPlanosSK(), sceneNotaSK, SKGRD.END)], ['Subiendo a la balda…', () => notPintaCargaSK(notTodosPlanosSK(), sceneTodosSK, SKSPR.END)]);
/* para 65_musica.js y quien quiera clavar algo. SKGRD: pasos, abrigos (cada vistazo), perchero, estira [sale, el paragüero toca el suelo], etiquetas y otra (cuando se sueltan).
   SKSPR: las de la música, y además: ojo (Brusca lo abre), cabezadas (cada sí) */
function notTiemposSK() { const G = SKGRD, S = SKSPR, T = notRasgaSK(), paso = (SKI.ANIM_T.tres4.tieso11 || .12) * (SKI.ANIM.tres4.tieso11 || [0, 0, 0, 0, 0, 0, 0, 0]).length / 2, pasos = []; for (let t = G.A + NOT_LLEGA_SK; t > G.A + .1; t -= paso) pasos.unshift(+t.toFixed(3));
  return { SKGRD: { pasos, abrigos: [.05, .7, 1.4, 1.75, 2.05, 2.35, 2.7, 3.1].map(x => G.abrigos + x), perchero: G.perchero + 1.5, estira: [G.estira, G.estira + 1.02], etiquetas: [T.una, T.dos, T.tres], otra: T.otra },
    SKSPR: { sombrereras: S.sombrereras, cofre: S.cofre, sienta: S.sesienta, abajo: S.abajo, ojo: S.calla + 3.7, cabezadas: [0, 1, 2].map(k => S.asiente + .25 + k * 1.12 + .5) } }; }
