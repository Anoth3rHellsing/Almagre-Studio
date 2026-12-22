/* =====================================================================
   SKI · capítulo 7 «La Compañía Gris» · director D10 · 53_guardia.js (prefijo gua)
   · sceneGuardiaSK(t)   SKGUA  177,6–361,1  la guardia de noche: SKI y Pim al pie de la rueda; la cabra; la fragua de Rescoldo, el temple de Ganga;
                          la subida y el alba que empieza (la boca del cráter, negra con dos estrellas al empezar y azul al acabar)
   · guaTiemposSK()      los instantes finos para la música ({ SKGUA: {…} }; los lee m7TiemposSK de 65_musica.js)
   Dos sitios: la pasarela de E6 (psrPasarelaSK, sus coordenadas: SKI y Pim sentados de espaldas a la peana, mirando al lago) y la fragua a ras de
   suelo de E5 (fraSueloSK, sus coordenadas: el puesto de Rescoldo, el pozo de la escoria); y la boca del cráter (fraHondaSK, el plano «boca»).
   Como en el capítulo 5, cada parte tiene el ESTADO del mundo en t (dónde está cada uno: guaEstRuedaSK / guaEstFraguaSK) y la LISTA DE PLANOS
   ([t0, 'plano', empuje]) con su cámara: el plano solo elige la cámara y los insertos; lo que pasa entre dos cortes casa.
   Continuidad: SKI con ski7SK (skiEstadoSK dentro: Ganga la tiene Rescoldo de SKGUA.clonc a SKGUA.cuantoes; templada desde SKGUA.agua); la luz
   del sitio con D.opcSK; el alba (albaSK) y la lava del tubo (lavaSK) las ponen los decorados solos. Rescoldo y Chispa son de K6 (tiznesSK), Pim de
   K5 (ciaSK), Brusca de la serie (monstruoSK, comeMandil de K7). Los sitios de esta escena están en GUA_SK (las demás no los necesitan: SKRUE
   empieza con SKI de pie ante la rueda, en psrSitiosSK().suelo.skiDePie).
   Coste: en la fragua, planos fijos (un travelling rompe la caché del cráter de E5); el empuje lento solo en la pasarela y en la boca.
   ===================================================================== */
const guaTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const guaEnSK = (t, a, b) => t >= a && t < b;
function guaPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : SKGUA.END;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
function guaLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function guaGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, guaTSK(t, d.t - .1, d.t + .1) * (1 - guaTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
function guaVeloSK(a, col = '0,0,0') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* de un punto a otro (lineal) entre t0 y t1 */
function guaVaSK(t, t0, t1, a, b) { const u = guaTSK(t, t0, t1); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; }
/* la y de pantalla (px) de un punto del mundo [x, alto, z] (para POS) */
function guaPySK(x, alto, z) { if (!(z - CAM.z > 10) || !isFinite(alto)) return null; const y = toPx(PJ(x, -alto, z))[1]; return isFinite(y) ? y : null; }

/* ---------- LOS SITIOS ----------
   rueda (coordenadas de E6): SKI sentado en psrSitiosSK().suelo.skiSentado; Pim un poco más cerca que el suyo (sentado le llega por el codo).
   suelo (coordenadas de E5): el puesto de Rescoldo (FRA_SUELO_SK.PUESTO). El yunque de SKI es mío: uno bajo (cara a 26 cm, el de sentadoYunque),
   delante a la izquierda de la pila, entre el puesto y el pozo. Brusca, a la derecha del puesto, tira del mandil de un Tizne del coro. */
const GUA_SK = {
  rueda: { ski: [-50, 664], pim: [62, 662], manos: { pim: [-9, 0, 650] } },
  suelo: { baja: [-2000, -1840, 430], llega: [-400, 570], para: [-300, 570], asiento: [-380, 600], trabajo: [-70, 752], escalon: 12, recibe: [-215, 615],
    fragua: [-173, 835], pila: [-290, 676], hombro: [-432, 592], lee: [-322, 584], devuelve: [-332, 586], chispa: [-462, 872], chispaPelea: [-300, 548], brusca: [430, 615], bruscaSki: [-488, 668],
    palero: [[-110, 548], [-650, 560]], pozo: [-780, 700] },
  sube: { u0: .44, u1: .62 },
};

/* ---------- LOS PERSONAJES (con la luz del sitio) ---------- */
/* SKI: ski7SK con la continuidad del capítulo, la luz de D.opcSK, la cara de su línea y los ojos de Grímr encendidos mientras habla la máscara */
function guaSkiSK(put_, t, x, z, D, o = {}) { const { est, ...resto } = o, q = { ...(est ? skiEstadoSK(t, est) : {}), ...(D && D.opcSK ? D.opcSK(x, z) : {}), ...resto };
  if (est) q.estado = false;
  if (q.expr === undefined) { const d = guaLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const fr = SKGUA.frio, ru = t >= fr - .05 && t < fr + 1.6 ? (t < fr + .5 ? 2 : 1) : 0; if (ru && q.runas === undefined) q.runas = ru;
  const R = ski7SK(put_, t, x, z, q), g = guaGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    put_(z - 1, () => { LGF(p[0], p[1], clamp(36 * s, 14, 70), '255,170,70', .4 * pul); LGF(p[0], p[1], clamp(12 * s, 6, 24), '255,236,170', .4 * pul); }); }
  return R; }
function guaPimSK(put_, t, x, z, o = {}) { if (typeof ciaSK !== 'function') return null; return ciaSK(put_, t, 'pim', x, z, { alba: albaSK(t), ...o }); }
const GUA_CANTO_SK = [255, 160, 70];
function guaTizSK(put_, t, id, x, z, o = {}, D) { if (typeof tiznesSK !== 'function') return null; const L = D && D.opcSK ? D.opcSK(x, z) : {};
  if (D && id !== 'tizne') { L.luz = [.96, { col: GUA_CANTO_SK, a: .03, modo: 'screen' }];
    L.borde = [{ col: GUA_CANTO_SK, a: .85, lado: 'der' }, { col: GUA_CANTO_SK, a: .22, lado: 'izq' }, { col: [168, 190, 236], a: .5, lado: 'arriba' }]; }
  return tiznesSK(put_, t, id, x, z, { ...L, ...o }); }
/* un resplandor de fuego en la cara de alguien oscuro (Rescoldo se lee poco: oscuro sobre oscuro) */
function guaLuzCaraSK(put_, p, k = 1, col = '255,150,70') { if (!p || p[2] - CAM.z < 15) return; put_(p[2] - 2, () => { const q = PJ(p[0], -p[1], p[2]), s = PS(p[2]); LGT(q[0], q[1], Math.max(30, 90 * s), col, .5 * k); }); }

/* =====================================================================
   PARTE 1 · LA RUEDA (de SKGUA.A a SKGUA.mandil): la pasarela de noche
   ===================================================================== */
function guaEstRuedaSK(t) { const S = SKGUA, P = GUA_SK.rueda, st = {};
  const s = { x: P.ski[0], z: P.ski[1], dir: 1, anim: 'sentadoRueda' };
  if (guaEnSK(t, S.problema, S.temporadaE + .3)) s.anim = 'miraManoRueda';
  if (guaEnSK(t, S.rien, S.falta)) s.expr = 'risa';
  if (guaEnSK(t, S.falta + .15, S.falta + .75)) s.dir = -1;
  if (guaEnSK(t, S.falta, S.cabraE + .4)) s.expr = 'alarma';
  st.ski = s;
  const p = { x: P.pim[0], z: P.pim[1], dir: -1, anim: 'sentado' };
  if (guaEnSK(t, S.brazo, S.temporadaE)) p.anim = 'miraBrazo';
  if (guaEnSK(t, S.toca, S.toca + 1.15)) { p.anim = 'toca'; p.t0 = S.toca + .1; }
  if (guaEnSK(t, S.rien, S.falta + .2)) p.anim = 'rie';
  st.pim = p;
  return st; }
let GUA_RUE_K_SK = null;
function guaRuePlanosSK() { const S = SKGUA; return GUA_RUE_K_SK || (GUA_RUE_K_SK = [[S.A, 'noche', 1.05], [S.sentados, 'ancho', 1.03], [S.tubo, 'tubo', 1.04], [S.brazo, 'dos', 1.03],
  [S.duele - .1, 'dPim', 1.02], [S.problema - .1, 'ski', 1.04], [S.toca, 'dDedo', 1.04], [S.fria - .1, 'pim', 1.03], [S.temporada - .1, 'dSki', 1.02], [S.donde - .1, 'dos', 1.02], [S.estado, 'dosL', 1.05],
  [S.estado + 3.0, 'dSkiC', 1.03], [S.estado + 5.8, 'dPimO', 1.03], [S.estado + 8.2, 'vertigo', 1.06], [S.pimcalla, 'dPimC', 1.03], [S.orden - .1, 'ski', 1.03], [S.trinchera - .1, 'dos2', 1.02],
  [S.tiempo - .1, 'dPimT', 1.02], [S.durar - .1, 'ski', 1.03], [S.rien - .1, 'dPimR', 1.02], [S.rien + 1.0, 'dos', 1.03], [S.falta, 'dos', 1.01], [S.cabra - .1, 'dSkiA', 1.02]]); }
/* los primeros planos de la rueda (57_detalle2.js) */
function guaRueDetSK(n, t) { const S = SKGUA, h = guaLineaSK('pim', t, 0) ? 1 : 0;
  switch (n) {
    case 'dPim': return ['pimCara', { habla: h }];
    case 'dDedo': return ['brazo', { quien: 'pim', toca: t < S.toca + .45 ? -1 : t - S.toca - .45, zoom: 1.04 }];
    case 'dSki': return ['skiCara', { ojos: 'sarcasmo', mira: [2, 0] }];
    case 'dSkiC': return ['skiCara', { ojos: t < S.estado + 4.4 ? 'neutro' : 'alarma', mira: [t < S.estado + 3.8 ? -3 : t < S.estado + 4.9 ? 0 : 3, t < S.estado + 4.4 ? -1 : 0] }];
    case 'dPimO': return ['pimCara', { ojos: 'platos', habla: 0 }];
    case 'dPimC': return ['pimCara', { ojos: 'platos', triste: t > S.pimcalla + .7 ? 1 : 0, mira: [-1, 0] }];
    case 'dPimT': return ['pimCara', { habla: h, triste: 1 }];
    case 'dPimR': return ['pimCara', { risa: 1 }];
    default: return ['skiCara', { ojos: 'alarma', mira: [t < S.cabra + .5 ? -4 : 4, 0] }]; } }
const GUA_RUE_CAM_SK = {
  boca: { sitio: 'honda', e: [0, 6500, .18, -4300, -200, 1500, 1000] },
  ancho: { e: [40, 700, 1.9, -80, 50, 0, -130] }, guardia: { e: [10, 664, 2.05, -60, 120, 60, -92] }, vertigo: { e: [100, 900, .21, 700, -40, -4200, -1400] },
  tubo: { e: [-250, 978, 2.2, -130, 0, 500, -130] }, noche: { sitio: 'honda', e: [0, 6500, .18, -4300, -200, 1500, 1000] },
  dos: { e: [6, 663, 4.6, -85, 40, 300, -80] }, dos2: { e: [6, 663, 3.8, -85, 70, 250, -100] }, dosL: { e: [6, 663, 4.6, -85, 40, 300, -80] },
  pim: { e: [62, 662, 5.5, -70, 50, 400, -80, 210] }, pimC: { e: [62, 662, 6.2, -70, 40, 430, -78, 230] },
  ski: { e: [-50, 664, 5.5, -85, 50, 400, -82, -210] }, skiLento: { e: [-50, 664, 5.5, -85, 50, 400, -82, -210] },
  manos: { e: [-30, 655, 6.5, -45, 0, 500, -50] } };
/* la cámara de un plano: el encuadre del decorado y un empuje lento hasta el corte */
function guaCamSK(t, P, C, fn) { let e = C.e; if (typeof e === 'function') e = e(t, P); const c = { ...fn(e) }, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
function guaRuedaSK(t, P) { const S = SKGUA, C = GUA_RUE_CAM_SK[P.n], st = guaEstRuedaSK(t), n = P.n;
  if (/^d[A-Z]/.test(n)) { const [k, q] = guaRueDetSK(n, t); dt7SK(k, t, { zoom: lerp(1, P.k, sm(P.u)), ...q }); POS.ski = POS.pim = POS.grimr = H * .3; return; }
  if (C.sitio === 'honda') { camSet(guaCamSK(t, P, C, e => fraCamSK(e))); fraHondaSK(put, t, { alba: albaSK(t), lava: lavaSK(t), items: () => { } }); POS.ski = POS.pim = POS.grimr = H * .7; return; }
  camSet(guaCamSK(t, P, C, e => psrCamSK(e))); const R = {}; PSR_SK.sinBaranda = !['vertigo', 'ancho', 'tubo'].includes(n);
  psrPasarelaSK(put, t, { items: (put_, tt, D) => {
    const s = st.ski, p = st.pim, man = n === 'manos';
    R.ski = guaSkiSK(put_, tt, s.x, s.z, D, { anim: s.anim, dir: s.dir, expr: s.expr, t0: s.t0 });
    const px = man ? GUA_SK.rueda.manos.pim : [p.x, 0, p.z];
    R.pim = guaPimSK(put_, tt, px[0], px[2], { anim: p.anim, t0: p.t0, dir: p.dir, y: px[1], fuego: .55, zs: man ? px[2] - 30 : undefined });
  } });
  PSR_SK.sinBaranda = false; const s = st.ski, p = st.pim, hy = (Rr, x, z) => Rr && Rr.cabeza ? guaPySK(Rr.cabeza[0], Rr.cabeza[1], z) : null;
  POS.ski = (R.ski && R.ski.cara ? guaPySK(R.ski.cara[0], R.ski.cara[1], s.z) : null) ?? H * .3; POS.pim = hy(R.pim, p.x, p.z) ?? H * .3; POS.grimr = POS.ski;
  if (['vertigo', 'ancho', 'tubo', 'guardia'].includes(n)) POS.ski = POS.pim = POS.grimr = H * .7; }

/* =====================================================================
   PARTE 2 · LA FRAGUA (de SKGUA.mandil a SKGUA.sube): a ras de suelo, el puesto de Rescoldo
   ===================================================================== */
/* el fuelle de Chispa: un soplo cada dos golpes del pulso (como su animación 'fuelle'); quieto si no está */
function guaFuelleSK(t, st) { if (!st.chispa || st.chispa.anim !== 'fuelle') return .7; const p = tizPulsoSK(t), ph = (((p.n % 2) + 2) % 2 + p.fase) / 2; return .5 + .45 * Math.cos(ph * TAU); }
function guaEstFraguaSK(t) { const S = SKGUA, Q = GUA_SK.suelo, st = {};
  /* SKI */
  const s = { dir: 1, anim: 'reposo' };
  if (t < S.detiene) { s.x = lerp(Q.baja[0], Q.baja[1], guaTSK(t, S.baja, S.detiene)); s.z = Q.baja[2]; s.anim = 'bajaYunques'; }
  else if (t < S.para) { [s.x, s.z] = guaVaSK(t, S.detiene - .9, S.para, Q.llega, Q.para); s.anim = 'bajaYunques'; }
  else if (t < S.sienta) { [s.x, s.z] = Q.para; s.anim = 'reposo';
    if (guaEnSK(t, S.da, S.clonc + .4)) { s.anim = 'daEspada'; s.t0 = S.da; }
    if (t >= S.clonc - .3) s.est = { espada: 'ninguna' }; }
  else if (t < S.sienta + .6) { [s.x, s.z] = guaVaSK(t, S.sienta, S.sienta + .6, Q.para, Q.asiento); s.anim = 'andar'; s.dir = -1; }
  else { [s.x, s.z] = Q.asiento; s.anim = 'sentadoYunque'; s.dir = guaEnSK(t, S.pozo + .2, S.escoria + 1.2) ? -1 : 1;
    if (guaEnSK(t, S.tiembla, S.queeseso + .2)) s.anim = 'tiemblaSentado';
    if (guaEnSK(t, S.hombro, S.lee)) s.anim = 'hombro';
    if (guaEnSK(t, S.lee, S.lavieja)) s.anim = 'brazoLeido'; }
  st.ski = s;
  /* RESCOLDO */
  const r = { dir: 1, anim: 'reposo', ganga: false, y: 0 }, esc = Q.escalon;
  if (t < S.detiene) { [r.x, r.z] = Q.trabajo; r.anim = 'trabaja'; r.y = esc; }
  else if (t < S.yo) { [r.x, r.z] = Q.trabajo; r.anim = 'para'; r.t0 = S.detiene; r.y = esc; }
  else if (t < S.mentira) { [r.x, r.z] = Q.trabajo; r.anim = 'ladea'; r.t0 = S.yo; r.dir = -1; r.y = esc; }
  else if (t < S.alarga) { const u = guaTSK(t, S.mentira + .2, S.mentira + 3.4); [r.x, r.z] = guaVaSK(t, S.mentira + .2, S.mentira + 3.4, Q.trabajo, Q.recibe); r.dir = -1; r.anim = u > 0 && u < 1 ? 'tantea' : 'habla'; r.y = u > .06 ? 0 : esc; }
  else if (t < S.fuego) { [r.x, r.z] = Q.recibe; r.dir = -1; r.anim = 'alarga'; r.t0 = S.alarga;
    if (t >= S.clonc - .3) { r.anim = 'una'; r.t0 = S.clonc - .3; r.ganga = 'fria'; } }
  else if (t < S.trabaja) { [r.x, r.z] = Q.fragua; r.dir = -1; r.anim = 'fuego'; r.t0 = S.fuego; r.ganga = t < S.fuego + .5 ? 'fria' : 'rojo'; r.calor = guaTSK(t, S.fuego + .5, S.fuego + 5); }
  else if (t < S.pozo) { [r.x, r.z] = Q.trabajo; r.anim = 'forja'; r.ganga = 'rojo'; r.calor = 1 - .3 * guaTSK(t, S.trabaja, S.pozo); r.y = esc; }
  else if (t < S.escoria) { [r.x, r.z] = Q.trabajo; r.anim = 'reposo'; r.dir = -1; r.y = esc; }
  else if (t < S.hombro) { const u = guaTSK(t, S.escoria + .2, S.hombro - .25); [r.x, r.z] = guaVaSK(t, S.escoria + .2, S.hombro - .25, Q.trabajo, Q.hombro); r.dir = -1; r.anim = u < 1 ? 'tantea' : 'reposo'; r.y = u > .04 ? 0 : esc; }
  else if (t < S.fuelle) { [r.x, r.z] = Q.hombro; r.dir = 1; r.anim = 'hombro'; r.t0 = S.hombro;
    /* «le recorre el brazo»: da la vuelta por delante (tanteando) y lo lee de cara, del hombro a los dedos */
    if (t >= S.lee) { const v = guaTSK(t, S.lee, S.lee + 1.8); [r.x, r.z] = guaVaSK(t, S.lee, S.lee + 1.8, [Q.hombro[0], Q.hombro[1] - 14], Q.lee); if (v > 0 && v < 1) { r.anim = 'tantea'; r.dir = 1; r.z = Q.hombro[1] - 14 - 10 * Math.sin(v * Math.PI); }
      else { r.dir = -1; r.anim = 'leeBrazo'; r.u = sm(guaTSK(t, S.lee + 1.8, S.sustituyeE)); r.x = lerp(Q.lee[0] - 6, Q.lee[0] + 4, r.u); } }
    if (t >= S.lavieja) { r.anim = 'habla'; } }
  else if (t < S.agua) { const u = guaTSK(t, S.fuelle + .4, S.agua - .5); [r.x, r.z] = guaVaSK(t, S.fuelle + .4, S.agua - .5, Q.lee, Q.pila); r.dir = 1; r.anim = u > 0 && u < 1 ? 'tantea' : 'reposo'; }
  else if (t < S.curva + 4.2) { [r.x, r.z] = Q.pila; r.dir = 1; r.anim = 'agua'; r.t0 = S.agua; r.ganga = 'agua';
    if (t >= S.nota - .2) { r.anim = 'una'; r.t0 = S.nota - .2; r.ganga = 'templada'; } }
  else if (t < S.devuelve) { const u = guaTSK(t, S.curva + 4.2, S.devuelve - .2); [r.x, r.z] = guaVaSK(t, S.curva + 4.2, S.devuelve - .2, Q.pila, Q.devuelve); r.dir = -1; r.anim = u < 1 ? 'tantea' : 'reposo'; r.ganga = 'templada'; }
  else { [r.x, r.z] = Q.devuelve; r.dir = -1; r.anim = 'devuelve'; r.t0 = S.devuelve; r.ganga = t < S.cuantoes ? 'templada' : false; if (t >= S.cuantoes + .3) r.anim = 'habla'; }
  st.resc = r;
  /* CHISPA: al fuelle; corre hasta SKI para el «¡Yo voy a pelear!», enseña el martillito y vuelve */
  const c = { dir: 1, anim: 'fuelle' }; [c.x, c.z] = Q.chispa;
  if (guaEnSK(t, S.delante + .4, S.pelear)) { [c.x, c.z] = guaVaSK(t, S.delante + .4, S.pelear - .1, Q.chispa, Q.chispaPelea); c.anim = 'anda'; }
  else if (guaEnSK(t, S.pelear, S.pozo + 1)) { [c.x, c.z] = Q.chispaPelea; c.dir = -1; c.anim = t < S.martillito ? 'pelear' : t < S.izquierdaE + .4 ? 'martillito' : 'mira'; c.t0 = t < S.martillito ? S.pelear : S.martillito; }
  else if (guaEnSK(t, S.pozo + 1, S.pozo + 5)) { [c.x, c.z] = guaVaSK(t, S.pozo + 1, S.pozo + 4.8, Q.chispaPelea, Q.chispa); c.anim = 'anda'; c.dir = -1; }
  st.chispa = c;
  /* BRUSCA: el mandil del Tizne; en el silencio del fuelle cruza el puesto y se echa junto a SKI */
  const b = { dir: 1, anim: 'masticar' }; [b.x, b.z] = Q.brusca;
  if (guaEnSK(t, S.mandil + .4, S.mandil + 1.85)) { b.anim = 'comeMandil'; b.t0 = S.mandil + .4; }
  if (t >= S.molde) { const u = guaTSK(t, S.molde + .5, S.frio + 1); [b.x, b.z] = guaVaSK(t, S.molde + .5, S.frio + 1, Q.brusca, Q.bruscaSki); b.dir = -1; b.anim = u > 0 && u < 1 ? 'andar' : 'masticar'; }
  st.brusca = b;
  /* EL PALERO que pasa delante de SKI con la pala llena (tiembla la mano) y los del pozo */
  if (guaEnSK(t, S.pozo, S.hombro)) { const u = guaTSK(t, S.pozo + .3, S.pozo + 6.2); st.palero = { x: lerp(Q.palero[0][0], Q.palero[1][0], u), z: lerp(Q.palero[0][1], Q.palero[1][1], u), anim: u < 1 ? 'anda' : 'cargan', llena: u < 1 }; }
  return st; }
let GUA_FRA_K_SK = null;
function guaFraPlanosSK() { const S = SKGUA; return GUA_FRA_K_SK || (GUA_FRA_K_SK = [[S.mandil, 'mandil'], [S.baja, 'baja'], [S.detiene, 'resc'], [S.para - .1, 'dPara'], [S.yo - .1, 'skiP'], [S.mentira - .1, 'rescW'], [S.mentira + 1.9, 'dMentira'],
  [S.alarga, 'dosR'], [S.clonc - .25, 'dUna'], [S.pagaste - .1, 'dPagaste'], [S.tres - .05, 'dTres'], [S.deben - .05, 'dDeben'], [S.fuego, 'fuego'], [S.eh, 'skiP'], [S.hoja, 'rescF'], [S.hoja + 3.7, 'dHoja'],
  [S.trabaja, 'puesto'], [S.abrir, 'skiS'], [S.papel, 'forja'], [S.noosvais, 'skiS'], [S.trescientos, 'general'], [S.trescientos + 2.6, 'dTresc'], [S.tambien - .1, 'dTambien'], [S.delante - .1, 'dDelante'],
  [S.pelear - 1.0, 'skiChispa'], [S.pelear, 'chispa'], [S.martillito, 'martillito'], [S.izquierda, 'skiChispa'], [S.pozo, 'pozo'], [S.tiembla, 'tiembla'], [S.queeseso, 'skiS2'],
  [S.escoria, 'rescW2'], [S.escoria + 2.4, 'dEscoria'], [S.escoria + 4.6, 'skiPozo'], [S.escoria + 6.3, 'dSkiE'], [S.gracias - .1, 'dGracias'], [S.hombro, 'hombro'], [S.bastante - .1, 'dBastante'], [S.lee, 'dLee'], [S.sustituye - .1, 'dSustituye'], [S.sustituye + 3.3, 'lee'],
  [S.forma - .1, 'dForma'], [S.forma + 3.2, 'dSkiForma'], [S.lavieja - .1, 'skiH'], [S.molde - .1, 'dMolde'], [S.molde + 3.2, 'dSkiMolde'], [S.fuelle, 'puesto'], [S.frio, 'skiH'], [S.agua, 'pila'], [S.nota, 'nota'], [S.curva, 'rescP'], [S.curva + 4.2, 'dosD'],
  [S.cuantoes, 'skiH'], [S.nada - .1, 'dNada'], [S.nada + 1.9, 'dSkiNada'], [S.nadaE - .1, 'dNadaF']]); }
/* los primeros planos de la fragua (57_detalle2.js): el viejo, su ojo, sus dedos; y la cara de SKI, que escucha */
function guaFraDetSK(n, t) { const S = SKGUA, u = (a, b) => guaTSK(t, a, b), rh = guaLineaSK('rescoldo', t, 0) ? 1 : 0, R = (as, o) => ['rescoldoCara', { habla: rh, ascua: as, ...o }], K = (ojos, o) => ['skiCara', { fondo: 'fragua', ojos, ...o }];
  switch (n) {
    case 'dPara': return R(.2 + .6 * u(S.para, S.para + .3)); case 'dMentira': return R(.3, { ojos: t > S.mentira + 2.6 && t < S.mentira + 3.1 ? 'cerrados' : undefined });
    case 'dUna': return ['una', { u: .02 + .98 * u(S.clonc + .08, S.clonc + .55), clonc: t < S.clonc + .55 ? t - S.clonc : t - (S.clonc + .55), sx: (t > S.clonc && t < S.clonc + .15) || (t > S.clonc + .55 && t < S.clonc + .8) ? Math.sin(t * 90) * .8 : 0 }];
    case 'dPagaste': return R(.5, { x: 90 }); case 'dTres': return K('alarma', { mira: [-3, 1] }); case 'dDeben': return R(.7, { zoom: 1.12, sy: 3 });
    case 'dHoja': return R(.4 + .5 * u(S.hoja + 3.7, S.hoja + 5.4), { zoom: lerp(1.2, 1.36, sm(u(S.hoja + 3.7, S.trabaja))), sx: 10, sy: 8 });
    case 'dTresc': return R(.35 + .3 * Math.sin(t * 2) ** 2); case 'dTambien': return K('neutro', { mira: [3, 1] }); case 'dDelante': return R(.4 + .6 * u(S.delante + .6, S.delante + 1.6), { zoom: lerp(1.05, 1.6, sm(u(S.delante, S.pelear - 1))), sx: 12 * sm(u(S.delante, S.pelear - 1)), sy: 9 * sm(u(S.delante, S.pelear - 1)) });
    case 'dGracias': return K('triste', { mira: [t < S.gracias + .5 ? -3 : 2, 2] }); case 'dBastante': return K('triste', { mira: [t < S.bastante + .9 ? 3 : 0, t < S.bastante + .9 ? 0 : 3], baja: 2 * u(S.bastante + .8, S.bastante + 1.4) });
    case 'dLee': return ['brazo', { quien: 'rescoldo', u: u(S.lee + .1, S.lee + 2.2), zoom: 1.03 }];
    case 'dSustituye': return R(.35, { ojos: t < S.sustituye + .5 ? 'cerrados' : undefined }); case 'dForma': return R(.45, { x: 92, zoom: 1.1, sy: 4 }); case 'dSkiForma': return K('neutro', { mira: [t < S.forma + 4.4 ? 2 : 0, 3], baja: 1, zoom: lerp(1, 1.1, sm(u(S.forma + 3.2, S.lavieja))) });
    case 'dMolde': return R(.5, { zoom: lerp(1.25, 1.35, u(S.molde, S.molde + 3.2)), sx: 9, sy: 8 }); case 'dEscoria': return R(.4, { x: 88 }); case 'dSkiE': return K('neutro', { mira: [t < S.escoria + 7 ? -3 : 0, 3], zoom: 1.05 }); case 'dSkiMolde': return K(t < S.molde + 4.2 ? 'neutro' : 'triste', { mira: [2, 1], zoom: lerp(1, 1.1, sm(u(S.molde + 3.2, S.fuelle))) });
    case 'dNada': return R(.6); case 'dSkiNada': return K(t < S.nada + 3 ? 'neutro' : 'triste', { mira: [3, 1] }); default: return R(.9 - .7 * u(S.nadaE, S.sube), { zoom: 1.1, sy: 3 }); } }
/* encuadres de la fragua: las cabezas de quien habla por debajo del centro (el bocadillo va arriba, sobre el coro); SKI de pie 122 cm, sentado la cara a 85;
   Rescoldo 62; Chispa 37 */
const GUA_FRA_CAM_SK = {
  mandil: [470, 620, 4.0, -35, 90, 300, -60], baja: [-1900, 430, 1.7, -60, 120, -250, -230],
  resc: [-60, 760, 5.5, -74, 80, 520, -80], llega: [-200, 650, 2.6, -70, 100, 250, -110], rescW: [-160, 690, 3.6, -62, 160, 330, -90],
  skiP: [-300, 570, 4.2, -122, 20, 250, -110, -100], rescC: [-215, 615, 5, -62, 120, 250, -70, 150], dosR: [-258, 592, 4.2, -122, 20, 250, -100],
  clonc: [-255, 600, 6, -80, 60, 380, -80], fuego: [-210, 840, 6, -40, 100, 745, -60], rescF: [-190, 835, 6, -62, 120, 745, -70],
  puesto: [-150, 700, 1.4, -70, 150, 150, -260], forja: [-60, 760, 5.5, -74, 60, 500, -80], general: [0, 700, .5, 0, 250, -1200, -700],
  skiS: [-380, 600, 6, -85, 60, 400, -85, -120], skiS2: [-380, 600, 6, -85, 60, 400, -85, 120],
  chispa: [-300, 548, 7, -37, 120, 430, -40, 260], martillito: [-302, 548, 10, -25, 60, 470, -30, 350], skiChispa: [-340, 575, 5.5, -85, 40, 380, -70],
  pozo: [-520, 640, 1.9, -50, 120, 200, -140], tiembla: [-386, 600, 7, -65, 60, 450, -70], rescW2: [-250, 650, 3.4, -62, 150, 330, -70], skiPozo: [-350, 600, 3.0, -85, 60, 300, -90, -100],
  hombro: [-400, 597, 6, -85, 40, 400, -80], rescH: [-350, 590, 7, -62, 110, 440, -66, 160], skiH: [-380, 600, 7, -85, 60, 420, -85, 60], lee: [-362, 594, 7.5, -62, 60, 460, -62],
  dosD: [-350, 595, 5.5, -85, 40, 380, -80],
  pila: [-245, 690, 5.5, -50, 100, 470, -60], nota: [-262, 676, 8, -70, 40, 520, -75], rescP: [-335, 640, 4, -85, 40, 300, -90] };
function guaFraguaSK(t, P) { const S = SKGUA, Q = GUA_SK.suelo, st = guaEstFraguaSK(t), n = P.n, R = {};
  if (/^d[A-Z]/.test(n)) { const [k, q] = guaFraDetSK(n, t); dt7SK(k, t, q); POS.ski = POS.rescoldo = POS.chispa = POS.grimr = H * .3; if (n === 'dUna') ruePanOnoSK('clonc', t, S.clonc + .55, .3, .24, 1.3, .8); return; }
  camSet(fraCamSK(GUA_FRA_CAM_SK[n]));
  fraSueloSK(put, t, { alba: albaSK(t), lava: lavaSK(t), fuelle: tt => guaFuelleSK(tt, st), vapor: S.agua + .15, blup: t < S.tiembla ? S.pozo + .8 : S.escoria + 2.5,
    items: (put_, tt, D) => {
      /* el yunque bajo de SKI y el escalón de Rescoldo */
      if (typeof tizUtilSK === 'function') tizUtilSK(put_, tt, 'yunque', Q.asiento[0] + 2, 0, Q.asiento[1] + 2, { alto: 10, dir: 1 });
      put_(Q.trabajo[1] + 14, () => { const [x, z] = Q.trabajo, h = Q.escalon; decPolySK([[x - 34, -h, z - 16], [x + 30, -h, z - 16], [x + 30, -h, z + 22], [x - 34, -h, z + 22]], 'rgb(46,26,20)');
        decPolySK([[x - 34, -h, z - 16], [x + 30, -h, z - 16], [x + 30, 0, z - 16], [x - 34, 0, z - 16]], 'rgb(24,14,12)'); });
      /* Ganga en la pila, del temple al agua (solo asoma el puño) */
      if (t >= S.pozo && t < S.agua && typeof tizGangaSK === 'function') tizGangaSK(put_, tt, -228, 30, 706, { estado: 'agua', ang: 1.15 });
      const s = st.ski;
      if (t >= S.baja) R.ski = guaSkiSK(put_, tt, s.x, s.z, D, { anim: s.anim, dir: s.dir, t0: s.t0, est: s.est });
      const r = st.resc, q = { anim: r.anim, t0: r.t0, u: r.u, dir: r.dir, y: r.y, ganga: r.ganga, calor: r.calor };
      if (R.ski && ['alarga', 'devuelve'].includes(r.anim)) q.hacia = R.ski.mano ? [R.ski.mano[0], R.ski.mano[1]] : undefined;
      if (R.ski && ['hombro', 'leeBrazo'].includes(r.anim)) { const B = tizBrazoSkiSK(R.ski); q.brazo = B; q.hacia = B[0]; }
      R.resc = guaTizSK(put_, tt, 'rescoldo', r.x, r.z, q, D);
      const c = st.chispa; R.chispa = guaTizSK(put_, tt, 'chispa', c.x, c.z, { anim: c.anim, t0: c.t0, dir: c.dir }, D);
      const b = st.brusca; if (typeof monstruoSK === 'function') R.brusca = monstruoSK(put_, tt, 'brusca', b.x, b.z, { ...D.opcSK(b.x, b.z), anim: b.anim, t0: b.t0, dir: b.dir });
      if (st.palero) { const pl = st.palero, Rp = guaTizSK(put_, tt, 'tizne', pl.x, pl.z, { anim: pl.anim, dir: -1, v: 2, hacia: [Q.pozo[0], 0] });
        if (pl.llena && Rp && Rp.mano && typeof tizUtilSK === 'function') tizUtilSK(put_, tt, 'pala', Rp.mano[0] - 14, Rp.mano[1] - 10, pl.z - 1, { llena: 1, dir: -1 }); }
      if (typeof tiznesSK === 'function') D.pozo.paleros.forEach(([x, z, d], i) => guaTizSK(put_, tt, 'tizne', x, z, { anim: 'cargan', dir: d, v: (i + 3) % 6, t0: i * .5, hacia: [Q.pozo[0], 0] }));
    } });
  const hy = (Rr, z) => Rr && Rr.cabeza ? guaPySK(Rr.cabeza[0], Rr.cabeza[1], z) : null;
  POS.ski = (R.ski && R.ski.cara ? guaPySK(R.ski.cara[0], R.ski.cara[1], st.ski.z) : null) ?? H * .3; POS.rescoldo = hy(R.resc, st.resc.z) ?? H * .3; POS.chispa = hy(R.chispa, st.chispa.z) ?? H * .3; POS.grimr = POS.ski;
  for (const k of ['ski', 'rescoldo', 'chispa', 'grimr']) if (['general', 'puesto', 'pozo', 'baja', 'mandil'].includes(n)) POS[k] = H * .7; }

/* =====================================================================
   PARTE 3 · LA SUBIDA (de SKGUA.sube al final): la escalera de la pasarela, el tubo en la tercera marca y la boca, azul
   ===================================================================== */
const GUA_SUB_CAM_SK = { sube: { e: [-2850, 930, 2.1, 170, 40, 200, 50] }, tubo3: { e: [-250, 978, 2.2, -130, 0, 500, -130] }, azul: { sitio: 'honda', e: [0, 6500, .18, -4300, -200, 1500, 1000] } };
function guaSubeSK(t, P) { const S = SKGUA, C = GUA_SUB_CAM_SK[P.n];
  if (C.sitio === 'honda') { camSet(guaCamSK(t, P, C, e => fraCamSK(e))); fraHondaSK(put, t, { alba: albaSK(t), lava: lavaSK(t), items: () => { } }); return; }
  camSet(guaCamSK(t, P, C, e => psrCamSK(e)));
  psrPasarelaSK(put, t, { items: (put_, tt, D) => {
    /* Pim sigue de guardia en la rueda (la noche entera); SKI y Brusca suben por la escalera y llegan a la pasarela con el azul */
    if (P.n !== 'sube') { const Pr = GUA_SK.rueda.pim; guaPimSK(put_, tt, Pr[0], Pr[1], { anim: 'sentado', dir: -1, fuego: .45 }); }
    if (P.n === 'alba') { const x = lerp(-760, -600, guaTSK(tt, S.azul, S.END)); guaSkiSK(put_, tt, x, 640, D, { anim: 'andar', dir: 1, expr: 'neutro' });
      if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x - 95, 660, { ...D.opcSK(x - 95, 660), anim: 'andar', dir: 1 }); return; }
    if (P.n !== 'sube') return;
    const u = lerp(GUA_SK.sube.u0, GUA_SK.sube.u1, guaTSK(tt, S.sube, S.tercera)), e = D.escalera(u), eb = D.escalera(Math.max(0, u - .085));
    guaSkiSK(put_, tt, e[0], e[2], D, { anim: 'sube', dir: 1, y: e[1], expr: 'neutro' });
    if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', eb[0], eb[2] + 15, { ...D.opcSK(eb[0], eb[2]), y: eb[1], anim: 'andar', dir: 1 }); } });
  POS.ski = POS.grimr = H * .3; }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
let GUA_SUB_K_SK = null;
function guaSubPlanosSK() { const S = SKGUA; return GUA_SUB_K_SK || (GUA_SUB_K_SK = [[S.sube, 'sube', 1.02], [S.tercera, 'tubo3', 1.04], [S.azul, 'azul', 1.05]]); }
function sceneGuardiaSK(t) { const S = SKGUA; SHX = 0; SHY = 0;
  if (t < S.mandil) guaRuedaSK(t, guaPlanoSK(t, guaRuePlanosSK()));
  else if (t < S.sube) guaFraguaSK(t, guaPlanoSK(t, guaFraPlanosSK()));
  else guaSubeSK(t, guaPlanoSK(t, guaSubPlanosSK()));
  fadeTo('#000', 1 - guaTSK(t, S.A, S.A + .7)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA (las claves que lee m7TiemposSK de 65_musica.js; formas nu / par / li / pares)
   ===================================================================== */
/* las paladas de los tres paleros del pozo ('cargan': bucle de 8 × 0,16 s, echan en el cuadro 5; el palero i empieza en i·0,5 s): las que caen en el plano del pozo */
function guaPaladasSK(a, b) { const T = 8 * .16, out = []; for (let i = 0; i < 3; i++) { const f = i * .5 + 5 * .16; for (let n = Math.ceil((a - f) / T); f + n * T < b; n++) out.push(+(f + n * T).toFixed(2)); } return out.sort((x, y) => x - y); }
function guaTiemposSK() { const S = SKGUA, r = v => +(+v).toFixed(2), pasos = []; for (let t = S.sube + .25; t < S.tercera - .1; t += .52) pasos.push(r(t));
  return { SKGUA: { baja: r(S.baja), detiene: r(S.detiene), rescoldo: [[r(S.baja + .8), r(S.detiene)], [r(S.trabaja), r(S.pozo)]], clonc: r(S.clonc), fuego: r(S.fuego + .45),
    trabaja: r(S.trabaja), martillito: r(S.martillito + .25), mandil: [r(S.mandil + .8), r(S.mandil + 2.0)], pozo: [r(S.pozo), r(S.hombro)], paladas: guaPaladasSK(S.pozo + .3, S.tiembla),
    agua: r(S.agua + .05), nota: r(S.nota + .1), devuelve: r(S.devuelve + .45), pasos, tercera: r(S.tercera + .3), azul: r(S.azul + .2) } }; }
