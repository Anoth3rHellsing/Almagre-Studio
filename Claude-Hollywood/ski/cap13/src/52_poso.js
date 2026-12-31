/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · EL POSO Y SE ENTIENDE (D45) · scenePosoSK (SKPOS) · sceneEntiendeSK (SKENT) · posTiemposSK() · prefijo pos / POS13_
   SKPOS: se acaba la tubería y se ve todo; nadie habla encima. La gota, tin, y cuatro luces con la boca abierta. Lo de «antes caía solo» se cuenta con las bocas secas, el barro y la vara.
     La sal, en tres golpes: la bota, el montoncito, «¡SAL!». Ella siempre a la izquierda, mirando a la derecha; SKI a su derecha, mirándola; detrás de ella se esconden los cuatro.
   SKENT: ella a la derecha, con la puerta detrás; SKI a la izquierda, de espaldas a la romana hasta que «se revaloriza» le hace volverse. En «...Igual» no se mueve nada.
     Al irse, sale hacia la derecha por la orilla. No mira atrás.
   ===================================================================== */
const POS13_SK = { pl: null };
const posClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, posSuSK = u => { u = posClSK(u); return u * u * (3 - 2 * u); }, posTrSK = (t, a, b) => posSuSK((t - a) / Math.max(1e-6, b - a)), posLeSK = (a, b, k) => a + (b - a) * k;
const POS13_IDS_SK = ['bruto', 'neto', 'tara', 'merma'];

/* =====================================================================
   1 · LOS PLANOS: [desde, nombre, dónde va el bocadillo]. Los que empiezan por mayúscula son insertos a pantalla completa
   ===================================================================== */
function posPlanosSK() { if (POS13_SK.pl) return POS13_SK.pl; const P = SKPOS, E = SKENT; return POS13_SK.pl = [
  [P.A, 'cielo'], [P.pantano - .1, 'llegan'], [P.gota - .95, 'labio'], [P.gota + 1.1, 'tin'], [P.oncemil - .15, 'oncemil', 'arriba'], [P.devuelvo - .13, 'devuelvo', 'abajo'], [P.antes - .13, 'caia', 'arriba'], [P.antes + 2.75, 'comprarlo', 'arriba'],
  [P.ye - .2, 'ye', 'arriba'], [P.dejaron - .15, 'dejaron', 'abajo'], [P.sigue - .13, 'sigue', 'arriba'], [P.yano - .13, 'yano', 'abajo'], [P.bota - .1, 'bota'], [P.bota + 3, 'monton', 'arriba'], [P.salE + .1, 'acabo', 'abajo'], [P.tarro - .1, 'caza'], [P.primos - .13, 'primos', 'abajo'], [P.primos + 2.45, 'heredaron', 'abajo'], [P.asoman - .1, 'asoman'],
  [E.A, 'casa'], [E.casa + 2.4, 'dentro'], [E.chistera - .1, 'chistera'], [E.talla, 'Talla'], [E.quita - .1, 'quita'], [E.contrato - .1, 'trasluz'], [E.letra - .13, 'letra', 'arriba'], [E.notiene - .13, 'notiene', 'abajo'], [E.seentiende - .15, 'seentiende', 'abajo'], [E.papel, 'Papel'],
  [E.romana - .05, 'romana'], [E.romana + 1.15, 'RomanaB'], [E.bruto - .13, 'bruto', 'arriba'], [E.brutoE + .1, 'tara', 'arriba'], [E.merma - .55, 'merma'], [E.merma + .75, 'RomanaM'], [E.igual - .95, 'Igual', 'abajo'], [E.gramos - .15, 'gramos', 'abajo'], [E.mira - .15, 'mira'], [E.igualG - .13, 'igualG', 'abajo'],
  [E.pone - .2, 'pone'], [E.nada - .13, 'nada', 'arriba'], [E.nada + 2.6, 'tarrogrande', 'arriba'], [E.adonde - .15, 'adonde', 'arriba'], [E.cuidense - .15, 'cuidense', 'arriba'], [E.poco - .15, 'poco', 'abajo'], [E.blup - .1, 'puerta'], [E.blup + 1.6, 'marcha']]; }
function posPlanoSK(t) { const L = posPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : SKENT.END; return { n: L[i][1], lado: L[i][2] || 'abajo', a, b, e: t - a, u: posClSK((t - a) / (b - a)) }; }
const posNombrePlanoSK = t => posPlanoSK(t).n;
const posLadoSK = Q => { const y = Q.lado === 'arriba' ? H : 0; for (const w of ['ski', 'recolectora', 'grimr', 'pliego', 'pequenos', 'bruto', 'neto', 'tara', 'merma']) POS[w] = y; };

/* =====================================================================
   2 · LOS INSTANTES (de aquí salen los dibujos y lo que oye la música)
   ===================================================================== */
function posHorasSK() { if (POS13_SK.h) return POS13_SK.h; const P = SKPOS, E = SKENT, g = gotasSK().find(q => q.t > P.gota && q.t < P.oncemil); return POS13_SK.h = {
  tin: g ? g.t : P.gota + 1.6, sienta: P.pantano + 2.2, quitaBota: P.bota + .5, sacude: [P.bota + 1.15, P.bota + 1.75, P.bota + 2.35], monton: P.bota + 3.1, llegan: P.bota + 3.7, susto: P.sal - .05, huyen: P.sal + .75, tapa: P.tarro + 2.15, asoman: [0, 1, 2, 3].map(k => P.asoman + .3 + .16 * k),
  coge: E.chistera + 1, suelta: E.quita + 1, trasluz: E.contrato + .15, vuelta: E.contrato + 1.05, lengua: E.contrato + 2.05,
  pesaB: E.romana + .85, bajaB: E.brutoE - 1.35, pesaN: E.brutoE + .3, bajaN: E.tara - .3, pesaT: E.tara - .05, bajaT: E.taraE - .95, pesaM: E.merma + .15, vuelve: E.vuelve - .05, bajaM: E.pone - .4, pone: E.pone + .9, ojean: [0, 1, 2, 3].map(k => E.nadaE - 1.05 + .13 * k) }; }

/* =====================================================================
   3 · LOS PERSONAJES
   ===================================================================== */
const posSkiSK = (t, D, x, z, o) => { luzHaloSK(put, x, z, t); const R = ski13SK(put, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), ...o }); luzCaraSK(R, t, { k: .3 }); return R; };
const posRecoSK = (t, x, z, o) => reco13SK(put, t, x, z, { ...luzActorSK(x, z, t), ...o });
const posPeqSK = (t, id, x, z, o = {}) => { const R = peqSK(put, t, id, x, z, { ...luzActorSK(x, z, t), ...o }); return R; };
/* de a a b, en arco: [x, alto, z] */
const posSaltaSK = (a, b, u, h) => { u = posClSK(u); const k = u; return [posLeSK(a[0], b[0], k), posLeSK(a[1], b[1], k) + h * 4 * u * (1 - u), posLeSK(a[2], b[2], k)]; };

/* =====================================================================
   4 · EL POSO
   ===================================================================== */
/* los sitios: ella (la cabeza cae 100 cm por delante), SKI, el montoncito, los cuatro cuando se acercan y cuando se esconden */
const POS13_S_SK = { reco: [-170, 132], ski: [150, 110], sal: [84, 92], brusca: [336, 150], pliego: [412, 118], miran: [[-66, 84], [-20, 78], [14, 86], [44, 80]], detras: [[-110, 140], [-66, 168], [-28, 192], [4, 216]], huddle: [[-238, 172], [-186, 178], [-146, 172], [-108, 176]] };
const posOrillaSK = (t, plano, f, o = {}) => oriOrillaSK(put, t, { plano, items: (P, tt, D) => f(D), ...o });
function scenePosoSK(t) { const Q = posPlanoSK(t); lightsBegin(); T0(); posPosoSK(t, Q); posLadoSK(Q); }
function posCierraSK() { flush(); lightsComp(1); T0(); }
function posPosoSK(t, Q) { const P = SKPOS, n = Q.n, h = posHorasSK(), S = POS13_S_SK;
  if (n === 'cielo') { camSet(cnoCamSK('cielo.general', 'cielo.baja', posSuSK(Q.u))); const D = cnoCieloSK(put, t); posCierraSK(); D.fin(); return; }
  if (n === 'caia') { camSet(cnoCamSK('cielo.arriba')); const D = cnoCieloSK(put, t, { sale: 1 }); posCierraSK(); D.fin(); return; }
  if (n === 'labio') { camSet(cnoCamSK('gota.borde')); const D = cnoBordeGotaSK(put, t, { toca: h.tin }); posCierraSK(); D.fin(); return; }
  const reco = (o = {}, x = S.reco[0]) => posRecoSK(t, x, S.reco[1], { dir: 1, anim: 'reposo', haciaM: [S.ski[0], 100, S.ski[1]], ...o }), ski = (D, o = {}) => { const R = posSkiSK(t, D, S.ski[0], S.ski[1], { dir: -1, anim: 'sentado13', ...o }); sk13VahoSK(put, t, R); return R; };
  const sal = f => { if (f > 0) utiSalSK(put, t, S.sal[0], 0, S.sal[1], { f }); };
  const resto = D => { const [a, b] = S.brusca, [c, d] = S.pliego; brusca13SK(put, t, a, b, { ...D.opcSK(a, b), anim: 'reposo', dir: -1 }); pliego13SK(put, t, c, d, { ...D.opcSK(c, d), anim: 'quieto', dir: -1 }); };
  if (n === 'llegan') posOrillaSK(t, [80, 110, .66, 900, 290, 0], D => { const u = posClSK((t - Q.a) / (h.sienta - Q.a)); if (u < 1) posSkiSK(t, D, posLeSK(S.ski[0] + 150, S.ski[0], u), S.ski[1], { anim: 'andar', dir: -1, recorrido: 150 * u }); else ski(D); reco({ anim: u < .9 ? 'desliza' : 'reposo' }, posLeSK(S.reco[0] - 160, S.reco[0], posSuSK((t - Q.a) / 2))); resto(D); });
  else if (n === 'tin') posOrillaSK(t, [170, 400, 1.5, 700, 20, 0], D => { posLucesSK(t, D, h.tin); ski(D, { vista: 'espalda', dir: 1 }); reco({ hacia: [260, 40] }); resto(D); });
  else if (n === 'oncemil') posOrillaSK(t, [130, 110, 3.2, 120, 420, 0], D => { ski(D); });
  else if (n === 'devuelvo') posOrillaSK(t, [-30, 120, 1.9, 130, 225, 0], D => { reco(); ski(D); resto(D); });
  else if (n === 'comprarlo') posOrillaSK(t, [60, 130, .8, 620, 330, 0], D => { const [a, b] = D.al(...S.reco), [c, d] = D.al(...S.ski); posRecoSK(t, a, b, { dir: -1, anim: 'reposo' }); posSkiSK(t, D, c, d, { dir: 1, anim: 'sentado13' }); }, { tierra: 1 });
  else if (n === 'ye') posOrillaSK(t, [130, 110, 3.2, 120, 420, 0], D => { ski(D); });
  else if (n === 'dejaron') posOrillaSK(t, [-90, 132, 2.67, 150, 350, 0], D => { reco(); ski(D); });
  else if (n === 'sigue') posOrillaSK(t, [80, 140, 2.67, 110, 400, 0], D => { ski(D); });
  else if (n === 'yano') posOrillaSK(t, [-60, 130, 1.6, 30, 225, 0], D => { reco({ haciaM: null, hacia: [700, 330] }); ski(D); resto(D); });
  else if (n === 'bota') posOrillaSK(t, [120, 110, 4.27, 74, 330, 0], D => { const e = t - h.quitaBota, sac = h.sacude.some(q => t >= q && t < q + .4), i = e < .42 ? Math.floor(e / .14) : t > h.sacude[2] + .75 ? 11 : 3 + (sac ? Math.floor(e / .07) % 2 : 0), R = ski(D, e < 0 ? {} : { anim: 'sacudeBota13', i: Math.max(0, i) }); sal(h.sacude.reduce((n, q, k) => n + [.3, .3, .4][k] * posTrSK(t, q + .28, q + .6), 0)); posGranosSK(t, R, h); });
  else if (n === 'monton') posOrillaSK(t, [20, 84, 4.27, 22, 250, 0], D => { sal(1); posMiranSK(t); reco(); });
  else if (n === 'acabo') posOrillaSK(t, [-30, 120, 1.9, 130, 225, 0], D => { const e = t - Q.a; sal(1); reco({ anim: 'escudo', u: posClSK((e + .25) / .4) }); ski(D, { anim: 'susto13', i: e < .3 ? Math.floor(e / .1) : t < P.acaboE + .1 ? 3 : 4 }); resto(D); posEscondenSK(t); });
  else if (n === 'caza') posOrillaSK(t, [20, 110, 2.4, 90, 330, 0], D => { posEscondenSK(t); posCazaSK(t); ski(D, { anim: 'quieto13' }); });
  else if (n === 'primos') posOrillaSK(t, [-40, 120, 2.14, 120, 225, 0], D => { posCazaSK(t); ski(D, { anim: 'quieto13' }); resto(D); });
  else if (n === 'heredaron') posOrillaSK(t, [120, 100, 2.9, 80, 222, 0], D => { utiTarroSalSK(put, t, S.sal[0], 0, S.sal[1]); ski(D, { anim: 'quieto13' }); });
  else if (n === 'asoman') posOrillaSK(t, [-190, 140, 3.4, 190, 690, 0], D => { posAsomanSK(t, h); utiTarroSalSK(put, t, S.sal[0], 0, S.sal[1]); reco(); });
  posCierraSK(); }
/* cuatro luces que corren a por la gota, con la boca abierta. De lejos: todavía no se sabe qué son */
function posLucesSK(t, D, t0) { const g = D.gotas.find(q => Math.abs(q.t - t0) < .1), X = g ? g.x : 75, Z = g ? g.z : 400; POS13_IDS_SK.forEach((id, k) => { const sale = t0 + .3 + .1 * k, u = posClSK((t - sale) / (2.1 + .1 * k)), x = posLeSK(800 + 46 * k, X + 26 + 38 * k, u), z = posLeSK(372, Z - 6 + 14 * (k & 1), u); if (t < sale) return; const l = luzPequeSK(x, 18, z, t, id, { k: 1.5 }), c = (l && l.col) || [180, 240, 210]; posPeqSK(t, id, x, z, { dir: -1, vista: 'lado', anim: u < 1 ? 'corre' : 'bebe', sil: [70, 96, 128] }); posPuntoSK(x, 16, z, c); }); }
/* un punto de luz, que brilla después de la penumbra */
const posPuntoSK = (x, al, z, c) => luzBrillaSK(() => { const p = toPx(PJ(x, -al, z)), q = Math.max(2, Math.round(5 * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = cssc(c); ctx.globalAlpha = .35; ctx.fillRect(Math.round(p[0] - 1.5 * q), Math.round(p[1] - 1.5 * q), 3 * q, 3 * q); ctx.globalAlpha = 1; ctx.fillRect(Math.round(p[0] - q / 2), Math.round(p[1] - q / 2), q, q); ctx.restore(); T0(); });
/* la sal que cae de la bota: un chorro por sacudida, en arco hasta el montoncito, y dos o tres granos que rebotan */
function posGranosSK(t, R, h) { if (!R || !R.manoD || t < h.sacude[0]) return; const [mx, my, mz] = R.manoD, X = POS13_S_SK.sal[0]; put(mz - 14, () => { const q = Math.max(2, Math.round(1.9 * PS(mz) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  h.sacude.forEach((s0, n) => { for (let i = 0; i < 44; i++) { const k = i + 44 * n, e = t - s0 - .02 - .3 * hsh(k, 3); if (e < 0) continue; const x0 = mx - 9 - 5 * hsh(k, 7), y0 = my - 7, vy = 30 + 50 * hsh(k, 9), cae = (vy + Math.sqrt(vy * vy + 4 * 420 * (y0 - 3))) / 840, xf = X + (hsh(k, 5) - .5) * 26; let x, y; if (e < cae) { x = posLeSK(x0, xf, e / cae); y = y0 + vy * e - 420 * e * e; } else { const f = (e - cae) / .24; if (i % 5 || f > 1) continue; x = xf + (hsh(k, 11) - .6) * 22 * f; y = 3 + 9 * 4 * f * (1 - f); }
    const p = toPx(PJ(x, -y, mz - 14)), w = i % 3 ? q : Math.round(q * 1.5); ctx.fillStyle = i % 4 ? '#ffffff' : '#b9c4ec'; ctx.fillRect(Math.round(p[0] / q) * q, Math.round(p[1] / q) * q, w, q); } }); ctx.restore(); T0(); }); }
/* los cuatro se acercan al montoncito, lo miran… y salen corriendo */
function posMiranSK(t) { const h = posHorasSK(), S = POS13_S_SK; POS13_IDS_SK.forEach((id, k) => { const [x1, z1] = S.miran[k], x0 = x1 - 220 - 14 * k, u = posClSK((t - h.monton + .05 - .07 * (3 - k)) / .7), hu = posClSK((t - h.huyen - .07 * k) / .5); let o = u < 1 ? { anim: 'corre' } : { anim: 'mira', mira: [S.sal[0], 6, S.sal[1]] }, x = posLeSK(x0, x1, u); if (t >= h.susto) o = { anim: 'susto', t0: h.susto + .05 * k, habla: true }; if (hu > 0) { x = posLeSK(x1, x1 - 380, hu); o = { anim: 'corre', dir: -1 }; } posPeqSK(t, id, x, z1, { dir: 1, vista: 'tres4', ...o }); luzPequeSK(x, 18, z1, t, id); }); }
/* el tarro, como quien caza una araña: se acerca, espera, y ¡clac! */
function posCazaSK(t) { const h = posHorasSK(), S = POS13_S_SK, e = t - SKPOS.tarro, u = t > h.tapa - .16 ? .34 + .28 * (t - h.tapa + .16) / .16 : .3 * posSuSK(e / 1.1), d = S.sal[0] - S.reco[0]; if (t >= h.tapa) { utiTarroSalSK(put, t, S.sal[0], 0, S.sal[1]); posRecoSK(t, S.reco[0], S.reco[1], t < h.tapa + .7 ? { dir: 1, anim: 'escudo', u: 1 - .6 * posTrSK(t, h.tapa + .3, h.tapa + .7) } : { dir: 1, anim: 'reposo', haciaM: [S.ski[0], 150, S.ski[1]] }); } else { utiSalSK(put, t, S.sal[0], 0, S.sal[1], { f: 1 }); posRecoSK(t, S.reco[0], S.reco[1], { dir: 1, anim: 'tapaSal', u, hacia: [d, 0] }); } }
/* ella es de gelatina: se ven, borrosos, detrás */
function posEscondenSK(t) { const S = POS13_S_SK; POS13_IDS_SK.forEach((id, k) => { const [dx, z] = S.huddle[k]; posPeqSK(t, id, S.reco[0] + dx, z, { dir: 1, vista: 'tres4', anim: 'esconde', sombra: false }); }); }
/* cuatro pares de antenas, por encima de su lomo */
function posAsomanSK(t, h) { const S = POS13_S_SK; POS13_IDS_SK.forEach((id, k) => { const u = posTrSK(t, h.asoman[k], h.asoman[k] + .28); if (u <= 0) return; const [dx, al] = S.detras[k], x = S.reco[0] + dx; posPeqSK(t, id, x, 176, { dir: 1, vista: 'tres4', anim: 'asomado', y: al - 46 * (1 - u), mira: [S.sal[0], 20, S.sal[1]], sombra: false }); }); }

/* =====================================================================
   5 · SE ENTIENDE
   ===================================================================== */
const POS13_C_SK = { ski: [-215, 690], reco: [215, 772], plato: [-19, 78], cola: [[72, 648], [112, 640], [150, 650], [184, 640]], hechos: [[-60, 640], [-96, 648], [-130, 640], [-160, 648]], fila: [[60, 650], [98, 644], [134, 650], [166, 644]] };
function sceneEntiendeSK(t) { const Q = posPlanoSK(t); lightsBegin(); T0(); posEntiendeSK(t, Q); posLadoSK(Q); }
const posCasaSK = (t, cam, f, o = {}) => { camSet(frsCamSK(...cam)); return frsCasaSK(put, t, { romana: false, items: (P, tt, D) => f(D, D.sitios), ...o }); };
function posChisteraSK(R, o = {}) { if (!R || !R.sombrero) return; const [x, y, z] = R.sombrero; put(...frsDirSK(z - 6, g => frsPonSK(g, frsChisteraSK(), x, y - 6, z - 6, o))); }
function posEntiendeSK(t, Q) { const E = SKENT, n = Q.n, h = posHorasSK(), S = POS13_C_SK;
  if (n === 'Talla') { utiTallaPintaSK(t); posCierraSK(); return; } if (n === 'Papel') { utiContratoPintaSK(t); posCierraSK(); return; }
  if (n === 'RomanaB') { utiRomanaPintaSK(t - .75, { cual: 'bruto' }); posCierraSK(); return; } if (n === 'RomanaM') { utiRomanaPintaSK(t - .45, { cual: 'merma' }); posCierraSK(); return; }
  if (n === 'Igual') { rc13CaraSK(t, 'igual'); posCierraSK(); return; }
  if (n === 'casa') { posOrillaSK(t, 'casa', D => { const a = 82 * Q.e, x = -130 - a; posSkiSK(t, D, x, 186, { dir: -1, anim: 'andar', recorrido: a }); [[60, 180], [130, 174]].forEach(([dx, z], k) => { const X = x + 40 + dx * 1.3; if (k) pliego13SK(put, t, X, z, { ...D.opcSK(X, z), anim: 'andar', dir: -1 }); else brusca13SK(put, t, X, z, { ...D.opcSK(X, z), anim: 'andar6', recorrido: a, dir: -1 }); }); POS13_IDS_SK.forEach((id, k) => { const X = -170 - 40 * k - 105 * Q.e, z = 160 + 8 * (k & 1); if (X < -372) return; posPeqSK(t, id, X, z, { dir: -1, vista: 'lado', anim: 'desliza' }); luzPequeSK(X, 18, z, t, id); }); }); posCierraSK(); return; }
  if (n === 'puerta' || n === 'marcha') { posMarchaSK(t, Q); posCierraSK(); return; }
  const ski = (D, x, z, o) => posSkiSK(t, D, x, z, { anim: 'quieto13', dir: 1, ...o }), reco = (o, x = S.reco[0], z = S.reco[1]) => posRecoSK(t, x, z, { dir: -1, anim: 'reposo', ...o }), pli = (D, x, z, o) => pliego13SK(put, t, x, z, { ...D.opcSK(x, z), dir: 1, ...o }), bru = (D, x = -330, z = 706) => brusca13SK(put, t, x, z, { ...D.opcSK(x, z), anim: 'reposo', dir: 1 });
  if (n === 'dentro') posCasaSK(t, ['casa.general'], D => { ski(D, -210, 690, { anim: 'quieto13' }); reco({}, 190); bru(D); pli(D, 10, 640, { anim: 'quieto' }); POS13_IDS_SK.forEach((id, k) => posPeqSK(t, id, S.fila[k][0] + 60, S.fila[k][1] - 10, { dir: -1, vista: 'tres4', anim: 'mira', mira: [-210, 160, 690] })); });
  else if (n === 'chistera') posCasaSK(t, [[-126, 716, 4.3, -92, 10, 60, -90]], D => { const R = ski(D, -165, 712, t < h.coge - .16 ? { anim: 'quieto13' } : { anim: 'cogeChistera', t0: h.coge - .16 }); posChisteraSK(R); });
  else if (n === 'quita') posCasaSK(t, [[20, 720, 2.6, -150, 0, 0, -130]], D => { const R = ski(D, -110, 700, { anim: 'devuelve', t0: h.suelta - .6 }); if (t < h.suelta) posChisteraSK(R); reco({ anim: 'quitaChistera', t0: h.suelta - .68, dur: 1.7, hacia: [236, 100] }, 170); });
  else if (n === 'trasluz' || n === 'letra') posCasaSK(t, [n === 'trasluz' ? [10, 690, 4.4, -100, 0, 0, -70] : [10, 690, 5, -80, 40, 60, -60]], D => { posLameSK(t, D, -20, 680, n); });
  else if (n === 'notiene') posCasaSK(t, [[70, 770, 3.4, -175, 0, 60, -150]], D => { reco({ haciaM: [-60, 30, 690] }, 190); });
  else if (n === 'seentiende') posCasaSK(t, [[-120, 690, 3.6, -100, -135, 0, -110]], D => { pli(D, -96, 680, { anim: 'reposo', dir: -1 }); ski(D, -200, 700, { anim: 'quieto13' }); reco({}, 260); });
  else posPesaSK(t, Q, n, h, { ski, reco, pli, bru });
  posCierraSK(); }
/* el contrato: a la luz del farol, sujeto con la punta de la lengua; por detrás; y luego lo lame */
function posLameSK(t, D, x, z, n) { const h = posHorasSK(), lame = t >= h.lengua - .5, ba = posTrSK(t, h.lengua - .75, h.lengua - .3), hx = posLeSK(x + 34, x + 62, ba), ha = posLeSK(126, 46, ba) + 1.5 * Math.sin(t * 2.3), da = PI * posTrSK(t, h.vuelta, h.vuelta + .4), k = Math.cos(da), o = D.opcSK(x, z);
  if (n === 'trasluz') { if (lame) pliego13SK(put, t, x, z, { ...o, dir: 1, anim: 'lame', t0: h.lengua - .5 }); else pliego9SK(put, t, x, z, { ...o, dir: 1, anim: 'mide', lenguaA: [hx, ha - 14, z] }); } else pliego13SK(put, t, x, z, { ...o, dir: 1, anim: 'reposo' });
  if (n === 'trasluz') put(z - 8, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const c = utiContratoLzSK({ firma: 0 }), s = PS(z) * U * .17, p = toPx(PJ(hx, -ha, z)), w = c.width * s * Math.max(.05, Math.abs(k)), hh = c.height * s; ctx.imageSmoothingEnabled = true; if (k >= 0) ctx.drawImage(c, p[0] - w / 2, p[1] - hh / 2, w, hh); else { ctx.fillStyle = '#d8c8a4'; ctx.fillRect(p[0] - w / 2, p[1] - hh / 2, w, hh); ctx.globalAlpha = .16; ctx.scale(-1, 1); ctx.drawImage(c, -p[0] - w / 2, p[1] - hh / 2, w, hh); } ctx.restore(); T0(); }); }
/* la romana: quién está en el platillo, y cuánto marca */
const posPlatoSK = () => { const h = posHorasSK(); return [['bruto', h.pesaB, h.bajaB, .95], ['neto', h.pesaN, h.bajaN, .5], ['tara', h.pesaT, h.bajaT, .56], ['merma', h.pesaM, h.bajaM, .1]]; };
function posPesaSK(t, Q, n, h, K) { const S = POS13_C_SK, E = SKENT;
  const cam = { romana: [[0, 700, 2.4, -140, 20, 0, -130]], bruto: [[-30, 760, 2.9, -165, -20, 40, -140]], tara: [[-60, 700, 2.9, -150, 0, 40, -120]], merma: [[10, 760, 5, -130, 0, 100, -130]], gramos: [[-110, 700, 4, -130, -30, 0, -120]], mira: [[40, 770, 3.8, -190, 0, 60, -150]], igualG: [[-110, 700, 4, -130, -30, 0, -120]], pone: ['casa.umbral'], nada: [[38, 700, 2.05, -165, 20, -60, -145]], tarrogrande: [[124, 650, 6, -60, 60, 0, -50]], adonde: [[84, 700, 2.4, -150, 20, 0, -140]], cuidense: [[50, 690, 2.7, -140, 62, 0, -110]], poco: [[70, 700, 1.9, -150, -66, 0, -130]] }[n];
  const fuera = ['pone', 'nada', 'tarrogrande', 'adonde', 'cuidense', 'poco'].includes(n);
  posCasaSK(t, cam, D => {
    if (!fuera) { const L = posPlatoSK(); let en = null, ag = 0; for (const [id, a, b, m] of L) if (t >= a && t < b) { en = id; ag = m * (1 - Math.exp(-(t - a) * 6) * Math.cos((t - a) * 16)); }
      const esc = t > h.bajaB + .35 && t < E.brutoE + .1 || t > h.bajaT + .35 && t < E.merma - .55, R = n === 'mira' ? K.reco({ anim: 'miraMascara', u: posClSK((t - Q.a - .1) / .7) }) : esc ? K.reco({ anim: 'apunta', u: 1 }) : K.reco({ anim: 'pesa', u: posClSK((t - E.romana) / .7), aguja: posClSK(ag), gesto: en === 'merma' ? posTrSK(t, h.pesaM + .4, h.pesaM + 1.2) : 0 });
      const pl = R && R.platillo; if (pl && !esc) rc13PlatilloSK(put, pl, S.reco[1]);
      if (n !== 'mira') L.forEach(([id, a, b], k) => { if ((n === 'gramos' || n === 'igualG') && id !== 'merma') return; const c = [S.cola[k][0], 0, S.cola[k][1]], f = [S.hechos[k][0], 0, S.hechos[k][1]], p = pl && !esc ? [pl[0], pl[1], S.reco[1] - .3] : [S.plato[0], S.plato[1], S.reco[1] - .3]; let q = c, o = { anim: 'mira', mira: [S.plato[0], 100, 770], dir: -1 }; if (t >= b + .45) { q = f; o = { anim: 'mira', dir: 1, mira: [S.plato[0], 100, 770] }; } else if (t >= b) { q = posSaltaSK(p, f, (t - b) / .45, 30); o = { anim: 'quieto', dir: -1 }; } else if (t >= a) { q = p; o = n === 'gramos' || n === 'igualG' ? { anim: 'platillo', dir: -1, mira: [S.ski[0], 150, S.ski[1]] } : { anim: 'platillo', dir: 1 }; } else if (t >= a - .45) { q = posSaltaSK(c, p, (t - a + .45) / .45, 40); o = { anim: 'quieto', dir: -1 }; } posPeqSK(t, id, q[0], q[2], { y: q[1], vista: 'tres4', sombra: q[1] < 2, suelo: 0, ...o }); });
      if (n === 'tara') K.ski(D, -205, 590, t < h.vuelve ? { dir: -1 } : { dir: -1, anim: 'giraCabeza', t0: h.vuelve }); else if (n === 'mira') K.ski(D, -92, 560, { dir: 1, vista: 'espalda' }); else K.ski(D, S.ski[0], S.ski[1], { dir: t < E.merma ? -1 : 1 }); if (n === 'romana' || n === 'bruto') K.pli(D, -300, 690, { anim: 'quieto' }); return; }
    /* en la puerta */
    const x = 450, z = 706, hab = { haciaM: n === 'nada' || n === 'cuidense' || n === 'tarrogrande' ? [110, 20, 650] : [-60, 150, 690] }; if (n === 'pone') K.reco({ anim: 'pone', t0: h.pone - .88 * 1.2, dur: 1.2 }, x, z); else K.reco({ anim: n === 'cuidense' ? 'amable' : 'reposo', ...(n === 'cuidense' ? { u: .45 * posTrSK(t, Q.a, Q.a + .6) } : {}), ...hab }, x, z);
    /* con «el tarro grande», Bruto echa un ojo hacia la cortina de la alcoba, y los demás detrás de él */
    POS13_IDS_SK.forEach((id, k) => { const [a, b] = S.fila[k], ojea = n === 'tarrogrande' && t > h.ojean[k] && t < h.ojean[k] + .75; posPeqSK(t, id, a, b, { dir: ojea ? -1 : 1, vista: 'tres4', anim: !ojea && (n === 'nada' || n === 'tarrogrande') ? 'asiente' : 'mira', mira: ojea ? [-396, 90, 700] : [350, 200, 700] }); });
    if (n !== 'tarrogrande') K.ski(D, -60, 700, { dir: 1 }); if (n === 'pone' || n === 'nada') K.pli(D, -190, 690, { anim: 'quieto' }); }); }
/* se va por la orilla. No mira atrás; los cuatro, sí la miran */
function posMarchaSK(t, Q) { const largo = Q.n === 'marcha', x = largo ? 790 + 120 * Q.e : 60 + 190 * Q.e; posOrillaSK(t, largo ? [420, 250, .82, 120, 280, 0] : [-190, 180, 2.4, 70, 330, 0], D => { const z = largo ? D.orillaZ(x) - 70 : 178; posRecoSK(t, x, z, { dir: 1, anim: 'desliza' });
  POS13_IDS_SK.forEach((id, k) => { const a = [-300, -252, -212, -178][k], b = 172 + 6 * (k & 1); posPeqSK(t, id, a, b, { vista: largo ? 'tres4atras' : 'tres4', dir: 1, anim: 'mira', mira: [x, 150, z] }); luzPequeSK(a, 16, b, t, id); }); posSkiSK(t, D, -372, 196, { dir: 1, anim: 'quieto13' }); }); }

/* =====================================================================
   6 · PARA LA MÚSICA Y LA CARGA
   ===================================================================== */
/* segundos de la película; lo que es una lista va en orden. La música lee estas claves: si cambia un gesto, cambia posHorasSK() y suena donde toca */
function posTiemposSK() { const h = posHorasSK(), P = SKPOS, E = SKENT; return {
  SKPOS: {
    sale: P.A + .05,                                            /* se acaba la tubería y se abre el cielo de caños: el golpe grande */
    respira: [P.A + .4, P.pantano - .2],                        /* nadie habla: siete segundos de cielo */
    llegan: P.pantano - .1, sienta: h.sienta,                   /* los dos, diminutos, en el barro · SKI se sienta */
    tin: h.tin,                                                 /* la gota toca el agua: es la de gotasSK() */
    corren: [0, 1, 2, 3].map(k => h.tin + .3 + .1 * k),         /* salen las cuatro luces, de derecha a izquierda (Bruto, Neto, Tara, Merma) */
    beben: [0, 1, 2, 3].map(k => h.tin + 2.4 + .2 * k),         /* llegan y beben */
    secas: P.antes - .13, tierra: P.antes + 2.75,               /* las bocas secas, desde abajo · la casa y ellos dos, solos en el barro */
    bota: h.quitaBota, sacude: h.sacude, monton: h.sacude[1],   /* se quita la bota · tres sacudidas · empieza a verse el montoncito */
    llegan4: h.llegan, susto: h.susto, huyen: h.huyen,          /* se acercan a mirarlo · «¡SAL!» · se van corriendo hacia la izquierda, detrás de ella */
    acecha: P.tarro, tapa: h.tapa,                              /* el tarro, despacio · ¡clac! */
    asoman: h.asoman },                                         /* cuatro pares de antenas, uno a uno, de izquierda a derecha */
  SKENT: {
    entra: E.casa, dentro: E.casa + 2.4,
    coge: h.coge, talla: E.talla, quita: h.suelta,              /* SKI coge la chistera · la etiqueta · ella se la quita */
    papel: h.trasluz, vuelta: h.vuelta, lengua: h.lengua,       /* la hoja a la luz · por detrás · la lame */
    firma: [E.papel + 1.45, E.papel + 2.5],
    pesa: [h.pesaB, h.pesaT, h.pesaM], pesaNeto: h.pesaN,       /* cae en el platillo: Bruto, Tara, Merma (Neto, sin frase, entre medias) */
    apunta: [h.bajaB + .4, h.bajaT + .4],                       /* el lápiz en la etiqueta */
    vuelve: h.vuelve,                                           /* SKI vuelve la cabeza: «se revaloriza usted sola» */
    aguja: E.merma + .75, calla: [E.igual - 1.4, E.igual - .05],/* la aguja baja · ella la mira y no dice nada: aquí, silencio */
    mira: E.mira, pone: h.pone,                                 /* mira a la máscara · se pone la chistera: clop */
    ojean: h.ojean,                                             /* los cuatro miran de reojo hacia la alcoba: el tarro grande */
    blup: E.blup, nada: [E.blup, E.END - .2], largo: E.blup + 1.6 } }; } /* se va, sin mirar atrás · el plano largo */
/* cada escena pinta una vez lo suyo antes de empezar: los planos que traen algo nuevo */
const POS13_ENSAYA_SK = [['llegan', 'tin', 'caia', 'comprarlo', 'dejaron', 'bota', 'monton', 'acabo', 'caza', 'asoman'], ['casa', 'dentro', 'chistera', 'Talla', 'quita', 'trasluz', 'Papel', 'romana', 'RomanaB', 'tara', 'Igual', 'mira', 'pone', 'cuidense', 'marcha']];
function posCargaSK(q) { const pos = POS, cam = { ...CAM }, L = posPlanosSK(), f = q ? sceneEntiendeSK : scenePosoSK; POS = {}; try { L.forEach(([a, n], i) => { if (!POS13_ENSAYA_SK[q].includes(n)) return; const b = i + 1 < L.length ? L[i + 1][0] : SKENT.END, t = a + .55 * (b - a); luzEmpiezaSK(t); f(t); luzCierraSK(t); }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Mirando el Poso desde abajo…', () => posCargaSK(0)], ['Buscando la letra pequeña…', () => posCargaSK(1)]);
