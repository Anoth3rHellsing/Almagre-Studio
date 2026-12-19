/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · director D18 · 59_sitio.js (prefijo sit / SIT_ · sufijo SK) · el final de la temporada
   · sceneSitioSK(t)   SKSIT 642,0–684,0  EL DÉCIMO SITIO. La nave de los Huecos con su luz de hielo; los nueve en sus nichos y el décimo vacío con la
                       etiqueta del capítulo 5 (SKI · NO HAY PRISA). SKI la descuelga, se mira el índice negro, escribe debajo NI GANAS (inserto de
                       K8) y la vuelve a colgar. Los mira uno por uno (paneo); al pequeño le quita la pelusa del hombro, la pelusa protesta y se la
                       devuelve. «No os acordáis.» Se sienta en la balda con las piernas colgando (una de cada color). La fila de los diez, de frente:
                       nueve negros y uno de color. El pato. «Eso no consta.» El clac lejano (la nave vacía en la niebla) y SKI que sonríe.
   · sceneSaltoSK(t)   SKSAL 684,0–716,1  EL SIGUIENTE SALTO. Baja de la balda; Brusca se despide de las pelusas y se lleva una en el lomo sin
                       enterarse; Pliego guarda los dos contratos. «¿Listo?» y SKI quieto (nadie se lo había preguntado). El diálogo corto, Ganga
                       fuera de la vaina y su nota, el suelo que brilla, «Que Brann me guarda el sitio.», «Se anota.», el suelo que se abre y caen.
   · sceneFinSK(t)     SKFIN 716,1–734,0  LA TARJETA. La losa tallada de siempre: ÉTER: 19 % · Se anota. y, debajo y más pequeño, FIN DE LA PRIMERA
                       TEMPORADA. Después, los créditos (8 · La factura).
   · sceneEspejoSK(t)  SKESP 734,0–753,6  EL ESPEJO. El pasillo de los frascos, vacío. La Recolectora empuja el espejo tapado hasta el fondo, lo deja
                       de cara a los frascos y se va (se aplana y se escurre bajo la balda). La sábana resbala por una esquina; en el trozo de luna se
                       reflejan los once frascos casi con forma de alguien (E7). Con el acorde de Grímr, el reflejo respira una vez: los once se
                       encienden de arriba abajo y se apagan. Negro, en seco.
   · sitTiemposSK()    los instantes finos para la música: { SKSIT: {…}, SKSAL: {…}, SKFIN: {…}, SKESP: {…} } (la ficha, al final).
   · SIT_SK            los sitios (coordenadas de la nave, vista A de almNaveSK; y del pasillo de E7 para el espejo).
   Como en los capítulos 5 a 7: el ESTADO del mundo en t (dónde está cada uno y qué hace) y la LISTA DE PLANOS ([t0, plano, empuje]) con su cámara.
   Todo es función de t y de las marcas de 07_dialogos.js. Lo que dan otros (K8, K9, E7) se llama con guarda.
   ===================================================================== */
const SIT_SK = {
  Y: 135,                                   /* el alto de la balda */
  decimo: [146, 1595],                      /* SKI delante del décimo nicho (el clavo de la etiqueta, en D.clavo [190, 290, 1648]) */
  junto: [112, 1636],                       /* SKI junto al pequeño, a su derecha y DETRÁS de él (más al fondo): si no, lo tapa entero */
  borde: [160, 1558],                       /* donde se sienta: el canto de la balda, delante de su nicho */
  baja: [200, 1556],                        /* donde baja de la balda (bajaBalda) */
  peq: 8, peqDx: 8,                         /* el Hueco pequeño (nicho 8, x 70), un poco a la derecha de su nicho, hacia SKI */
  brusca: [330, 1400], pliego: [40, 1440],  /* abajo, en el suelo, mientras SKI está en la balda */
  pelusas: [[282, 1372, 1, -1], [372, 1366, 2, 1], [262, 1418, 1, 1], [398, 1424, 2, -1]],   /* [x, z, tam, mira] alrededor de Brusca */
  salto: { c: [165, 1440], ski: [170, 1452], brusca: [300, 1446], pliego: [40, 1455] },     /* SKSAL: los tres, en el suelo que se abre */
  espejo: { x: -20, z0: 2250, z1: 2980 }, rec: { dx: 95, dz: -30, k: .5, sale: [-110, 2890] } };   /* la Recolectora, a la derecha del espejo y un poco delante, mirando a él (la cola hacia la derecha: el pasillo va de x −200 a 200) */
const sitTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const sitEnSK = (t, a, b) => t >= a && t < b;
function sitPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre [x, z, ps, yc, sy, cz, cy, tx] o función (t, P); empuje lento hasta el corte; o.tiembla (px de 720) */
function sitCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? almCamSK(c0) : { ...c0 }, k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }, sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
function sitHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + 1) - .2) return true; return false; }
function sitVeloSK(a, col = '4,8,16') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* detrás de un inserto: la luz de hielo de la nave, desenfocada (un degradado y motas) */
function sitFondoSK(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * .46, H * .3, 0, W * .5, H * .5, W * .7); g.addColorStop(0, 'rgb(84,110,150)'); g.addColorStop(.45, 'rgb(30,40,54)'); g.addColorStop(1, 'rgb(8,10,18)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = .5; for (let k = 0; k < 26; k++) { const x = ((hsh(k, 2) * W + t * (8 + 14 * hsh(k, 3))) % (W + 40)) - 20, y = hsh(k, 4) * H, r = 2 + hsh(k, 5) * 5; ctx.fillStyle = 'rgba(190,214,255,.35)'; ctx.fillRect(x, y, r, r); } ctx.restore(); T0(); }
/* un foco: oscurece todo menos un óvalo alrededor de un punto del mundo */
function sitFocoSK(p3, k, r = .55) { if (!p3 || k < .01) return; const p = toPx(PJ(p3[0], -p3[1], p3[2])), R = H * r; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(1.35, 1);
  const g = ctx.createRadialGradient(0, 0, R * .35, 0, 0, R); g.addColorStop(0, 'rgba(4,6,14,0)'); g.addColorStop(1, `rgba(4,6,14,${k})`); ctx.fillStyle = g; ctx.fillRect(-W, -H * 2, W * 2, H * 4); ctx.restore(); T0(); }

/* =====================================================================
   EL REPARTO EN LA NAVE (vista A): st = { huecos (true: los nueve en sus nichos), runa {colgada}, ski, brusca, pliego, pelusas ('vida' | 'adios' | false),
   corro (las cuatro de Brusca: {t0 salto, esconde}), pelusa {sobre: 'hombro' | 'mano', protesta}, extra(put_, t, D, R) }
   ===================================================================== */
function sitOpcSK(D, x, z, sinLuz) { if (!D || !D.opcSK) return {}; const q = { ...D.opcSK(x, z, {}) }; if (sinLuz) delete q.luz; return q; }
function sitSkiSK(put_, t, x, z, D, o = {}) { const f = typeof ski8SK === 'function' ? ski8SK : typeof skiSK === 'function' ? skiSK : null; if (!f) return null;
  const w = { ...skiEstadoSK(t), ...sitOpcSK(D, x, z), ...o }; if (!w.expr) delete w.expr; if (o.y === undefined && D && D.altoSK) w.y = D.altoSK(x, z); return f(put_, t, x, z, w) || null; }
function sitMonSK(put_, t, id, x, z, D, o = {}) { const w = { ...sitOpcSK(D, x, z), ...o }; if (o.y === undefined && D && D.altoSK) w.y = D.altoSK(x, z);
  if (id === 'brusca' && typeof sk8BruscaSK === 'function') return sk8BruscaSK(put_, t, x, z, w) || null;
  const f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; return f ? f(put_, t, id, x, z, w) || null : null; }
/* las pelusas de debajo de la balda (D.bajos): se asoman, miran y se esconden, en bucle; o.quietas en los silencios */
function sitBajosSK(put_, t, D, o = {}) { if (typeof huePelusaSK !== 'function' || !D.bajos) return;
  D.bajos.forEach((p, i) => { if (i % 2) return; const per = 6 + hsh(i, 31) * 5, ph = ((t + hsh(i, 32) * per) % per) / per; let u = ph < .6 ? (ph < .08 ? sm(ph / .08) : ph > .52 ? 1 - sm((ph - .52) / .08) : 1) : 0;
    if (o.esconde != null && t >= o.esconde) u *= 1 - clamp((t - o.esconde - hsh(i, 3) * .3) / .2); if (u <= 0) return;
    huePelusaSK(put_, t, p[0], p[2], { anim: 'asoma', u, tam: 1 + (i % 3), sem: 40 + i, y: Math.max(0, p[1] - 70), mira: o.quietas ? 1 : Math.sin(t * .7 + i) > 0 ? 1 : -1, sale: 10 }); }); }
/* el corro de pelusas alrededor de Brusca: saltitos; o.adios (t0): saltan más alto, mirando a SKI, y desde o.esconde se van */
function sitCorroSK(put_, t, D, o = {}) { if (typeof huePelusaSK !== 'function') return;
  SIT_SK.pelusas.forEach(([x, z, tam, mira], i) => { if (o.falta === i) return; let y = Math.abs(Math.sin(t * (2.2 + .4 * i) + i * 1.7)) * 3 * (Math.sin(t * .9 + i) > .2 ? 1 : 0), m = mira, a = 1;
    if (o.adios != null && t >= o.adios) { const e = t - o.adios - i * .12; if (e > 0) { y = Math.abs(Math.sin(e * 7)) * 9 * Math.exp(-Math.max(0, e - 1.5) * .8); m = -1; } }
    if (o.esconde != null && t >= o.esconde) { a = 1 - clamp((t - o.esconde - i * .15) / .35); if (a <= .02) return; }
    huePelusaSK(put_, t, x, z, { tam, sem: 60 + i, y, mira: m, a, ...sitOpcSK(D, x, z, true) }); }); }
function sitReparteSK(put_, t, D, st) { const R = { huecos: [] }, Q = SIT_SK;
  if (st.huecos && typeof huecoSK === 'function') for (let i = 0; i < 9; i++) { const p = D.nichos[i];
    if (typeof hueSiluetaSK === 'function') hueSiluetaSK(put_, t, i, p[0], p[1], 1648, { dir: 1, a: .35 });
    R.huecos[i] = huecoSK(put_, t, i, p[0] + (i === Q.peq ? Q.peqDx : 0), p[2], { y: p[1], dir: 1, ...sitOpcSK(D, p[0], p[2], true), sombra: false, nido: i === 0, ...(st.hueco && st.hueco[i] || {}) }); }
  if (st.runa && st.runa.colgada !== false && D.clavo && typeof hueUtilSK === 'function') { const c = D.clavo; hueUtilSK(put_, t, 'runa', c[0], c[1] - 44, c[2] - 3, { vuelta: true, dir: 1, ...sitOpcSK(D, c[0], c[2], true), sombra: false }); }
  if (st.ski) { const q = { ...st.ski }, x = q.x, z = q.z; delete q.x; delete q.z; R.ski = sitSkiSK(put_, t, x, z, D, q); }
  for (const id of ['pliego', 'brusca']) if (st[id]) { const q = { ...st[id] }, x = q.x, z = q.z; delete q.x; delete q.z; R[id] = sitMonSK(put_, t, id, x, z, D, q); }
  /* la pelusa del hombro del pequeño: en su hombro, en la mano de SKI (R.pelusa de quitaPelusa) mientras se la quita y protesta, y de vuelta */
  if (st.pelusa && typeof huePelusaSK === 'function') { const h = R.huecos[Q.peq], ho = h && h.hombroC, ma = R.ski && R.ski.pelusa, v = ma ? clamp(st.pelusa.mano ?? 0) : 0;
    const p = ho && ma ? [lerp(ho[0], ma[0], v), lerp(ho[1], ma[1], v), lerp(ho[2], ma[2], v)] : ho; const pr = st.pelusa.protesta;
    if (p) { const zs = Math.min(p[2], ho ? ho[2] : p[2]) - 1.2, tam = 2;   /* siempre delante del pequeño (SKI está detrás de él) */
      if (v > .99 && pr != null && t >= pr && typeof sk8PelProtestaSK === 'function') sk8PelProtestaSK(put_, t, p[0], p[1] - 1, p[2], { t0: pr, dur: 1.2, tam, sem: 8, zs, mira: 1 });
      else huePelusaSK(put_, t, p[0], p[2], { tam, sem: 8, y: p[1] - 1, mira: v > .5 ? 1 : -1, sombra: false, zs, ojos: st.pelusa.ojos }); } }
  if (st.corro) sitCorroSK(put_, t, D, st.corro);
  if (st.pelusas) sitBajosSK(put_, t, D, st.pelusas);
  if (st.extra) st.extra(put_, t, D, R);
  return R; }
/* la nave (almNaveSK, vista A o B) con el reparto y la cámara del plano */
function sitNaveSK(t, cam, st, o = {}) { camSet(cam); let R = {}; if (typeof almNaveSK !== 'function') { fill('rgb(8,10,18)'); return R; }
  almNaveSK(put, t, { haces: 1, lampara: .5, ...o, items: (put_, tt, D) => { R = o.vista === 'domino' ? {} : sitReparteSK(put_, tt, D, st); R.D = D; } }); return R; }

/* =====================================================================
   ESCENA 8 · EL DÉCIMO SITIO (SKSIT)
   ===================================================================== */
/* los instantes de la pelusa: la coge (quitaPelusa de .0 a .55), la sujeta mientras protesta, se la devuelve (.55 a 1) */
const sitPelusaSK = () => { const C = SKSIT; return { coge: C.pelusa, cogida: C.pelusa + .8, protesta: C.protesta, devuelve: C.devuelve, suelta: C.devuelve + .8 }; };
function sitEstSitSK(t) { const C = SKSIT, Q = SIT_SK, Y = Q.Y, Pz = sitPelusaSK(), st = { huecos: true, runa: { colgada: !sitEnSK(t, C.descuelga + .7, C.cuelga + .7) }, pelusas: { quietas: t >= C.clac - .4 }, corro: {} };
  const s = { x: Q.decimo[0], z: Q.decimo[1], y: Y, dir: 1, anim: 'reposo' };
  if (t < C.para - .2) { s.x = lerp(-430, Q.decimo[0], sitTSK(t, C.A + .1, C.para - .2)); s.anim = 'andar'; }
  else if (t < C.descuelga) s.expr = 'arriba';
  else if (t < C.moja) { s.anim = 'descuelga'; s.u = sitTSK(t, C.descuelga, C.descuelga + 1.44); }
  else if (t < C.escribe) { s.anim = 'miraMano'; s.t0 = C.moja; }
  else if (t < C.cuelga) { s.anim = 'escribeDedo'; s.tinta = 2; s.t0 = C.escribe; }
  else if (t < C.nueve) { s.anim = 'cuelga'; s.u = sitTSK(t, C.cuelga, C.cuelga + 1.44); if (t > C.cuelga + 1.6) { s.anim = 'reposo'; delete s.u; } }
  else if (t < C.sienta) { s.dir = -1; const u = sitTSK(t, C.nueve, C.nueve + .9); s.x = lerp(Q.decimo[0], Q.junto[0], u); s.z = lerp(Q.decimo[1], Q.junto[1], u); if (u < 1) s.anim = 'andar';
    else if (t < Pz.coge) s.expr = 'abajo';
    else if (t < Pz.suelta + .2) { s.anim = 'quitaPelusa'; s.u = t < Pz.devuelve ? .55 * sitTSK(t, Pz.coge, Pz.cogida) : .55 + .45 * sitTSK(t, Pz.devuelve, Pz.suelta); if (sitEnSK(t, Pz.protesta, Pz.devuelve)) s.expr = 'alarma'; }
    else if (t >= C.acordais) s.expr = t < C.acordaisE ? 'triste' : 'neutro'; }
  else { const u = sitTSK(t, C.sienta, C.sienta + .8); if (u < 1) { s.x = lerp(Q.junto[0], Q.borde[0], u); s.z = lerp(Q.junto[1], Q.borde[1], u); s.anim = 'andar'; s.dir = 1; }
    else { s.x = Q.borde[0]; s.z = Q.borde[1]; s.anim = 'sentadoBalda'; s.dir = -1;
      if (sitEnSK(t, C.vivo, C.vivoE)) s.expr = 'neutro'; else if (sitEnSK(t, C.pato, C.patoE)) s.expr = 'sarcasmo'; else if (sitEnSK(t, C.noconsta, C.igual)) s.expr = 'arriba'; else if (sitEnSK(t, C.igual, C.igualE)) s.expr = 'sarcasmo';
      else if (sitEnSK(t, C.clac, C.sonrie)) s.expr = 'abajo'; else if (t >= C.sonrie) s.expr = 'risa'; } }
  st.ski = s;
  /* la pelusa: en el hombro del pequeño, en la mano de SKI y de vuelta */
  st.pelusa = { mano: s.anim === 'quitaPelusa' ? Math.min(sitTSK(s.u, .28, .4), 1 - sitTSK(s.u, .84, .95)) : 0, protesta: Pz.protesta, ojos: t >= Pz.suelta && t < Pz.suelta + 1.2 ? 'c' : undefined };
  /* abajo: Brusca tumbada, con su corro de pelusas; Pliego, quieto (tiembla al oír «estar vivo») */
  st.brusca = { x: Q.brusca[0], z: Q.brusca[1], y: 0, dir: -1, anim: 'tumbada' };
  st.pliego = { x: Q.pliego[0], z: Q.pliego[1], y: 0, dir: 1, anim: sitEnSK(t, C.vivo + .4, C.vivoE + .4) ? 'tiembla' : 'reposo' };
  return st; }
let SIT_SIT_K_SK = null;
function sitSitPlanosSK() { const C = SKSIT; return SIT_SIT_K_SK || (SIT_SIT_K_SK = [
  [C.A, 'general', 1.02], [C.nave + 1.5, 'balda', 1.02], [C.decimo + .4, 'decimo', 1.04], [C.descuelga - .2, 'decimoS', 1.03], [C.moja, 'skiE', 1.04],
  [C.escribe + .25, 'insDecimo', 1], [C.cuelga - .1, 'decimoS', 1.03], [C.nueve, 'nueve', 1], [C.pelusa - .2, 'pelusa', 1.04], [C.acordais - .2, 'acordais', 1.03],
  [C.sienta + 1.0, 'piernas', 1.04], [C.vivo, 'fila', 1.02], [C.pato, 'skiS', 1.03], [C.noconsta, 'mascara', 1.04], [C.igual, 'medio', 1.02],
  [C.clac - .3, 'clac', 1.02], [C.clac + 1.6, 'mascaraS', 1.05]]); }
const SIT_SIT_CAM_SK = {
  general: [-260, 1650, .74, -300, -30, -380, -130],
  balda: (t, P) => [lerp(-520, -40, sm(P.u)), 1600, 1.25, -200, 0, 350, -130],
  decimo: [152, 1622, 3.4, -235, 0, 1100, -225], decimoS: [160, 1610, 3.8, -230, -10, 1150, -225], skiE: [146, 1595, 5.0, -245, -50, 1180, -245], insDecimo: [146, 1595, 5.0, -245, -50, 1180, -245],
  nueve: (t, P) => [lerp(-860, 30, sm(P.u)), 1620, 2.2, -235, 0, 900, -205],
  pelusa: [100, 1625, 4.6, -215, 10, 1150, -215], acordais: [10, 1600, 2.0, -215, 10, 900, -190],
  piernas: [162, 1558, 3.8, -118, 30, 1150, -105], fila: [-350, 1610, 1.3, -205, 20, 320, -175],
  skiS: [172, 1558, 3.8, -195, -40, 1150, -190], mascara: [160, 1558, 6.2, -212, -30, 1250, -212], mascaraS: (t, P) => [160, 1558, lerp(5.6, 6.4, sm(P.u)), -212, -30, 1250, -212],
  medio: [70, 1570, 2.2, -200, 0, 950, -175], clac: (t, P) => { const e = ALM_ENC_SK.naveB.general; return [e[0] + 40 * sm(P.u), e[1], e[2], e[3], e[4], e[5], e[6], e[7]]; } };
/* el anclaje de los bocadillos por plano (.3: abajo; .7: arriba) */
const SIT_SIT_POS_SK = { decimo: .3, decimoS: .3, skiE: .3, pelusa: .3, acordais: .3, piernas: .7, fila: .3, skiS: .3, mascara: .3, mascaraS: .3, medio: .3, clac: .3 };
function sceneSitioSK(t) { const C = SKSIT, P = sitPlanoSK(t, sitSitPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  if (n === 'insDecimo') { const e = sitTSK(t, P.a, P.a + .2); sitFondoSK(t);
    if (typeof papInsertoPintaSK === 'function') papInsertoPintaSK('decimo', { x: .5, y: .5 + .02 * (1 - e), esc: 3.6, rot: -.03 + .015 * Math.sin(t * .7), a: e, que: { u: typeof papTiemposSK === 'function' ? papTiemposSK(t).decimo.u : sitTSK(t, C.escribe, C.escribe + 2.4) } }); }
  else if (n === 'clac') sitNaveSK(t, sitCamSK(t, P, SIT_SIT_CAM_SK), {}, { vista: 'domino', niebla: 1, haces: .7, lampara: 0, motas: .6 });
  else { const st = sitEstSitSK(t), R = sitNaveSK(t, sitCamSK(t, P, SIT_SIT_CAM_SK), st, { vista: 'balda', rendija: .4 });
    if ((n === 'mascara' || n === 'mascaraS') && R.ski) sitFocoSK(R.ski.cara, n === 'mascaraS' ? .45 * sitTSK(t, P.a, P.a + 1.2) : .3, .6); }
  POS.ski = POS.grimr = POS.pliego = POS.recolectora = H * (SIT_SIT_POS_SK[n] ?? .3);
  fadeTo('#000', 1 - sitTSK(t, C.A, C.A + .5)); }

/* =====================================================================
   ESCENA 9 · EL SIGUIENTE SALTO (SKSAL) · el suelo delante de la balda brilla y se abre
   ===================================================================== */
const sitBajaSK = () => SKSAL.depie;
function sitEstSalSK(t) { const Z = SKSAL, Q = SIT_SK, S = Q.salto, tb = sitBajaSK(), st = { huecos: true, runa: { colgada: true }, pelusas: { esconde: Z.brilla }, corro: {} };
  /* SKI: sentado, baja, va a su sitio; ¿Listo? (quieto); el diálogo corto; desenvaina; Ganga en la mano */
  const s = { x: Q.borde[0], z: Q.borde[1], y: Q.Y, dir: -1, anim: 'sentadoBalda', expr: 'risa' };
  if (sitEnSK(t, tb, tb + 1.6)) { s.anim = 'bajaBalda'; s.u = sitTSK(t, tb, tb + 1.5); s.x = Q.baja[0]; s.z = Q.baja[1]; s.y = typeof skiBajaYSK === 'function' ? skiBajaYSK(s.u, Q.Y) : Q.Y * (1 - s.u); s.dir = 1; delete s.expr; }
  else if (t >= tb + 1.6) { const u = sitTSK(t, tb + 1.6, tb + 2.8); s.y = 0; delete s.expr; s.x = lerp(Q.baja[0], S.ski[0], u); s.z = lerp(Q.baja[1], S.ski[1], u); s.dir = u < 1 ? -1 : 1; s.anim = u < 1 ? 'andar' : 'reposo';
    if (sitEnSK(t, Z.quieto, Z.quehay)) { s.anim = 'listo'; s.t0 = Z.quieto; }
    else if (sitEnSK(t, Z.quehay, Z.desenvaina)) s.expr = t < Z.peligro ? 'neutro' : t < Z.cual ? 'alarma' : t < Z.comoencasa ? 'neutro' : 'sarcasmo';
    else if (sitEnSK(t, Z.desenvaina, Z.desenvaina + 1.3)) { s.anim = 'desenvaina'; s.u = sitTSK(t, Z.desenvaina, Z.desenvaina + 1.2); }
    else if (t >= Z.desenvaina + 1.3) { s.anim = 'reposo'; s.expr = t < Z.deverdad ? 'brillo' : t < Z.seanota ? 'neutro' : t < Z.seanotaE + .3 ? 'arriba' : t < Z.abre ? 'risa' : 'alarma'; } }
  st.ski = s;
  /* Brusca: tumbada; se levanta y les da un lametón de despedida; una pelusa se le sube al lomo sin que se entere; va a su sitio */
  const b = { x: Q.brusca[0], z: Q.brusca[1], y: 0, dir: -1, anim: 'tumbada' }, tb2 = Z.brusca;
  if (sitEnSK(t, tb2, tb2 + 1.5)) { b.anim = 'lameton'; b.t0 = tb2; }
  else if (t >= tb2 + 1.5) { const u = sitTSK(t, tb2 + 1.5, tb2 + 3.0); b.x = lerp(Q.brusca[0], S.brusca[0], u); b.z = lerp(Q.brusca[1], S.brusca[1], u); b.anim = u < 1 ? 'andar' : t > Z.abre ? 'mirar' : 'reposo'; }
  if (t >= tb2 + 1.05) b.pelusa = { tam: 1, sem: 61 };
  st.brusca = b;
  st.corro = { adios: tb2 + .2, falta: t >= tb2 + 1.05 ? 0 : -1, esconde: Z.brilla - .4 };
  /* Pliego: guarda los dos contratos, uno encima del otro; tiembla cuando se abre el suelo */
  const p = { x: Q.pliego[0], z: Q.pliego[1], y: 0, dir: 1, anim: 'reposo' };
  if (t >= tb + 1.6) { const u = sitTSK(t, tb + 1.6, tb + 2.6); p.x = lerp(Q.pliego[0], S.pliego[0], u); p.z = lerp(Q.pliego[1], S.pliego[1], u); }
  if (sitEnSK(t, Z.contratos, Z.contratos + 1.5)) { p.anim = 'guardaDos'; p.t0 = Z.contratos; }
  else if (sitEnSK(t, Z.contratos + 1.5, Z.listo)) p.anim = 'cerrado';
  else if (t >= Z.abre) p.anim = 'tiembla';
  st.pliego = p;
  st.extra = (put_, tt, D, R) => { if (typeof domBrillaSK !== 'function') return; R.brilla = domBrillaSK(put_, tt, { x: S.c[0], z: S.c[1], R: 170, quedan: [[S.ski[0], S.ski[1], 32], [S.brusca[0], S.brusca[1], 46], [S.pliego[0], S.pliego[1], 30]] }); };
  return st; }
let SIT_SAL_K_SK = null;
function sitSalPlanosSK() { const Z = SKSAL; return SIT_SAL_K_SK || (SIT_SAL_K_SK = [
  [Z.A, 'baja', 1.02], [Z.brusca + .1, 'brusca', 1.03], [Z.contratos - .1, 'pliS', 1.04], [Z.listo - .3, 'tres', 1.02], [Z.quieto - .2, 'mascara', 1.08],
  [Z.quehay - .05, 'skiS', 1.03], [Z.peligro - .05, 'mascaraC', 1.03], [Z.cual - .05, 'skiS', 1.03], [Z.todos - .05, 'mascaraC', 1.04], [Z.comoencasa - .05, 'tres', 1.02],
  [Z.desenvaina - .2, 'desenv', 1.03], [Z.nota - .1, 'ganga', 1.05], [Z.brilla, 'brilla', 1.04], [Z.deverdad, 'skiS', 1.03], [Z.deverdad + 2.0, 'tres', 1.03],
  [Z.seanota - .1, 'mascaraS', 1.06], [Z.abre, 'abre', 1.03], [Z.cae, 'tunel', 1]]); }
const SIT_SAL_CAM_SK = {
  baja: [188, 1520, 2.1, -112, 30, 800, -120], brusca: [318, 1410, 3.2, -36, 50, 1040, -48], pliS: [40, 1455, 3.6, -45, 30, 1100, -50],
  tres: [160, 1450, 2.2, -100, 20, 850, -110], skiS: [170, 1452, 3.4, -110, -20, 900, -115], mascara: (t, P) => [170, 1452, lerp(5.0, 6.0, sm(P.u)), -125, -90, 1050, -125],
  mascaraC: [170, 1452, 5.6, -125, -90, 1050, -125], mascaraS: (t, P) => [170, 1452, lerp(5.2, 6.2, sm(P.u)), -125, -90, 1050, -125],
  desenv: [172, 1452, 2.8, -95, 0, 900, -100], ganga: [182, 1452, 4.2, -100, -10, 1000, -104],
  brilla: [150, 1450, 1.45, -90, 40, 600, -140], abre: [165, 1440, 1.25, -60, 110, 470, -190] };
const SIT_SAL_POS_SK = { brusca: .7, pliS: .7, mascara: .3, mascaraC: .3, mascaraS: .3, abre: .3 };
function sitTunelSK(t, t0) { const Z = SKSAL; if (typeof domCaidaSK === 'function') domCaidaSK(t, t0, { dur: Math.max(.6, Z.END - t0), flores: false }); else fill('rgb(250,248,240)');
  const a = t - t0, k = lerp(1.3, 2.6, clamp(a / 1.4)); camSet(cEnc(0, 1000, 1, 0, 0, 0, 0));
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.4 + j) + j * 2; sitMonSK(put, t, id, 420 * Math.cos(ang), 1000 + j, null, { anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -200 * Math.sin(ang) - 40, k: k * .8, rot: -a * 1.6 + j, sombra: false, pos: false, pelusa: id === 'brusca' ? { tam: 1, sem: 61 } : undefined }); }
  sitSkiSK(put, t, Math.sin(a * 2) * 90, 1002, null, { anim: 'caida', i: Math.floor(a * 6) % 2, expr: 'risa', y: -150 * k * .5 - 30, k, rot: a * 2.2, sombra: false, pos: false });
  flush(); }
function sceneSaltoSK(t) { const Z = SKSAL, P = sitPlanoSK(t, sitSalPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  if (n === 'tunel') sitTunelSK(t, Z.cae);
  else { const st = sitEstSalSK(t), cam = sitCamSK(t, P, SIT_SAL_CAM_SK, { tiembla: sitEnSK(t, Z.abre, Z.abre + 1.6) ? 2.5 : 0 }), R = sitNaveSK(t, cam, st, { vista: 'balda', lampara: .5, rendija: .4 });
    /* la luz verde de abajo, en la cara (barato: un degradado) */
    const kb = R.brilla ? R.brilla.k : 0; if (kb > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, H, 0, H * .35); g.addColorStop(0, `rgba(120,255,170,${.22 * kb})`); g.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    if (n === 'mascara' || n === 'mascaraS') sitFocoSK(R.ski && R.ski.cara, .45 * sitTSK(t, P.a, P.a + 1.4), .5); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (SIT_SAL_POS_SK[n] ?? .3);
  if (n === 'tunel') fadeTo('#fff', 1 - sitTSK(t, Z.cae, Z.cae + .25)); }

/* =====================================================================
   ESCENA 10 · SE ANOTA (SKFIN) · la losa tallada (la tarjeta de los capítulos anteriores, con nombres de aquí)
   ÉTER: 19 % · Se anota. · FIN DE LA PRIMERA TEMPORADA (más pequeño, debajo) · los créditos (8 · La factura)
   ===================================================================== */
const SIT_X_SK = {};
function sitRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function sitMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function sitLosaPintaSK() { if (SIT_X_SK.losa) return SIT_X_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (SIT_X_SK.losa = c); }
function sitTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1, peso = 700) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `${peso} ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
const SIT_REPARTO_SK = ['la Recolectora', 'los nueve Huecos', 'las pelusas'];
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, L = sitLosaPintaSK(); fill('#000');
  const cred = sitTSK(t, S.creditos - .2, S.creditos + .8);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(sitTSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const n = 22, u = sitTSK(t, S.piedra, S.eter19 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .7, R = sitRunaSK(810 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3);
    sitTalladoSK('ÉTER: 19 %', W / 2, H * .29, H * .13, sm(sitTSK(t, S.eter19, S.eter19 + 1.4)), 1 - cred, pul);
    sitTalladoSK('Se anota.', W / 2, H * .46, H * .08, sm(sitTSK(t, S.seanota, S.seanota + .9)), 1 - cred, pul);
    /* debajo, más pequeño: el fin de la temporada (se talla de golpe, sin barrido: ya no lo dice nadie) */
    const kt = sm(sitTSK(t, S.temporada, S.temporada + 1.1)); sitTalladoSK('FIN DE LA PRIMERA TEMPORADA', W / 2, H * .585, H * .042, kt, (1 - cred) * (.35 + .65 * kt), .7, 400);
    lightsBegin(); T0(); LGF(0, -H * .1 / U, H * .9 / U, '255,160,60', .22 * sm(sitTSK(t, S.eter19, S.eter19 + 1.4)) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const c0 = S.creditos, a1 = sm(sitTSK(t, c0 + .3, c0 + 1.3)), a2 = sm(sitTSK(t, c0 + 1.2, c0 + 2.2)), a3 = sm(sitTSK(t, c0 + 4.4, c0 + 5.4));
    if (a1 > 0) sitMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('8  ·  La factura', W / 2, H * .445);
    ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = sm(sitTSK(t, c0 + 2.0, c0 + 2.8)) * .9; ctx.fillText('con', W / 2, H * .56);
    ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; SIT_REPARTO_SK.forEach((s, i) => { const r = Math.floor(i / 3), j = i % 3; ctx.globalAlpha = sm(sitTSK(t, c0 + 2.3 + i * .32, c0 + 3.0 + i * .32)); ctx.fillText(s, W * (.5 + (j - 1) * .27), H * (.63 + r * .065)); });
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .2;   /* el bocadillo, abajo: la talla y las runas quedan por encima */
  fadeTo('#000', 1 - sitTSK(t, S.A, S.piedra + .2)); fadeTo('#000', sitTSK(t, S.END - .5, S.END)); }

/* =====================================================================
   ESCENA 11 · EL ESPEJO (SKESP) · el último plano de la temporada (venFondoSK de E7; sin diálogo)
   ===================================================================== */
/* el espejo: dónde está (rueda de empuja a deja, frenando), cuánto ha resbalado la sábana (dos tirones) y cuánto se ve el reflejo */
function sitEspejoSK(t) { const E = SKESP, Q = SIT_SK.espejo, u = sitTSK(t, E.empuja, E.deja), v = u < .7 ? u / .7 * .82 : .82 + .18 * Math.sin((u - .7) / .3 * PI / 2);
  const sab = t < E.sabana ? 0 : t < E.sabana + .45 ? .14 * sm(sitTSK(t, E.sabana, E.sabana + .45)) : t < E.sabana + 1.05 ? .14 : .14 + .86 * sm(sitTSK(t, E.sabana + 1.05, E.reflejo - .35));
  return { x: Q.x, z: lerp(Q.z0, Q.z1, v), sabana: sab, reflejo: sm(sitTSK(t, E.reflejo, E.reflejo + 1.5)), rueda: u > 0 && u < 1 }; }
/* el aliento: con el acorde, los once del reflejo se encienden de arriba abajo y se apagan; una sola vez */
const sitAlientoSK = (t, v) => { const a = SKESP.acorde + .1 + v * .5, e = t - a; return e < 0 ? 0 : e < 1.1 ? sm(e / 1.1) : Math.max(0, 1 - sm((e - 1.1) / 1.5)); };
function sitAlientoPintaSK(t, Dsp) { if (!Dsp || !Dsp.figura || Dsp.expuesto < .02 || typeof venFiguraSK !== 'function') return; const F = venFiguraSK(), [x0, a0, x1, a1] = Dsp.luna, z = Dsp.z - .5, sab = Dsp.expuesto;
  const P = (u, v) => toPx(PJ(lerp(x0, x1, u), -lerp(a1, a0, v), z)), tri = [P(0, 0), P(1, 0), P(1, .36 * sab), P(0, .8 * sab)], s = PS(z) * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); tri.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  F.forEach((f, j) => { const k = sitAlientoSK(t, f.v); if (k < .01) return; const p = Dsp.figura[j], q = toPx(PJ(p[0], -(p[1] + 3), p[2])), col = typeof venColorSK === 'function' ? venColorSK(f.i, t) : [180, 150, 255], r = 9 * s;
    const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, `rgba(${col.join(',')},${.55 * k})`); g.addColorStop(.4, `rgba(${col.join(',')},${.18 * k})`); g.addColorStop(1, `rgba(${col.join(',')},0)`); ctx.fillStyle = g; ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); });
  ctx.restore(); T0(); }
let SIT_ESP_K_SK = null;
function sitEspPlanosSK() { const E = SKESP; return SIT_ESP_K_SK || (SIT_ESP_K_SK = [[E.A, 'pasillo', 1.02], [E.empuja, 'empuja', 1.02], [E.deja, 'general', 1.02], [E.sabana, 'espejo', 1.03], [E.reflejo, 'reflejo', 1], [E.negro, 'negro', 1]]); }
const SIT_ESP_CAM_SK = { pasillo: 'general', empuja: 'empuja', general: 'general', espejo: 'espejo' };
function sceneEspejoSK(t) { const E = SKESP, P = sitPlanoSK(t, sitEspPlanosSK()), n = P.n; SHX = 0; SHY = 0; POS.recolectora = POS.grimr = POS.ski = H * .3;
  if (n === 'negro' || typeof venFondoSK !== 'function') { fill('#000'); return; }
  const V = typeof VEN_ENC_SK !== 'undefined' ? VEN_ENC_SK.fondo : null; let c;
  if (n === 'reflejo') c = venCamSK(V.espejo, V.reflejo, sm(sitTSK(t, E.reflejo - .2, E.negro + .6)) * .85);
  else { c = venCamSK(V[SIT_ESP_CAM_SK[n]]); const k = lerp(1, P.k, sm(P.u)); c = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
  camSet(c);
  const M = sitEspejoSK(t), R = SIT_SK.rec, con = n !== 'pasillo'; let Dsp = null;
  venFondoSK(put, t, { espejo: con ? { x: M.x, z: M.z, sabana: M.sabana, reflejo: M.reflejo } : false, items: (p_, tt, D) => { Dsp = D.espejo || null;
    /* la Recolectora: empuja (detrás del espejo, a su izquierda); lo deja; se va hacia la balda de la izquierda; se aplana y se escurre debajo */
    if (!con || typeof rec8SK !== 'function') return; const ts = E.seva, ta = ts + .7, tf = ts + 2.4; if (tt >= tf) return;
    let x = M.x + R.dx, z = M.z + R.dz, q = { anim: 'reposo', dir: -1 };
    if (tt < E.deja) q = { anim: 'empuja', dir: -1, haciaM: [M.x + 22, 118, M.z - 4] };
    else if (tt < ts) q = { anim: 'reposo', dir: -1 };
    else { const u = sitTSK(tt, ts, ta); x = lerp(x, R.sale[0], sm(u)); z = lerp(z, R.sale[1], sm(u)); q = tt < ta ? { anim: 'desliza', dir: -1 } : { anim: 'aplana', dir: -1, u: sitTSK(tt, ta, tf), hacia: [26, 2] }; }
    rec8SK(p_, tt, x, z, { ...sitOpcSK(D, x, z), y: 0, k: R.k, chistera: true, ...q }); } });
  /* el aliento del reflejo (después del cierre del cuadro: se suma a la luz ya hecha) */
  if (n === 'reflejo') sitAlientoPintaSK(t, Dsp);
  fadeTo('#000', 1 - sitTSK(t, E.A, E.A + .9)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO (65_musica.js los lee con sitTiemposSK())
   SKSIT: anda [ini, fin] (los pasos por la balda) · descuelga · moja · escribe [ini, fin] (el dedo en el papel) · cuelga · pelusa {coge, protesta [ini, fin],
          devuelve} · sienta [anda, se sienta] · clac · sonrie
   SKSAL: baja [ini, fin] (bajaBalda) · anda [ini, fin] · lameton · lomo (la pelusa se sube a Brusca) · contratos [ini, fin] · desenvaina [ini, fin] ·
          nota (Ganga) · brilla [ini, abre] · abre · cae [ini, fin]
   SKFIN: losa · eter · seanota · temporada (se talla) · creditos
   SKESP: entra (fundido desde negro) · rueda [ini, fin] (las ruedas del espejo) · deja (se para) · seva · aplana [ini, fin] · sabana [primer tirón, segundo
          tirón ini, fin] · reflejo [ini, fin] · aliento [ini, máximo, fin] · negro (corte en seco)
   ===================================================================== */
function sitTiemposSK() { const C = SKSIT, Z = SKSAL, F = SKFIN, E = SKESP, r = v => +(+v).toFixed(2), Pz = sitPelusaSK(), tb = sitBajaSK(), ts = E.seva;
  return {
    SKSIT: { anda: [r(C.A + .1), r(C.para - .2)], descuelga: r(C.descuelga), moja: r(C.moja), escribe: [r(C.escribe), r(C.escribe + 2.4)], cuelga: r(C.cuelga),
      pelusa: { coge: r(Pz.coge + .4), protesta: [r(Pz.protesta), r(Pz.protesta + 1.2)], devuelve: r(Pz.suelta - .05) }, sienta: [r(C.sienta), r(C.sienta + .8)], clac: r(C.clac), sonrie: r(C.sonrie) },
    SKSAL: { baja: [r(tb), r(tb + 1.5)], anda: [r(tb + 1.6), r(tb + 2.8)], lameton: r(Z.brusca), lomo: r(Z.brusca + 1.05), contratos: [r(Z.contratos), r(Z.contratos + 1.44)],
      desenvaina: [r(Z.desenvaina), r(Z.desenvaina + 1.2)], nota: r(Z.nota), brilla: [r(Z.brilla), r(Z.abre)], abre: r(Z.abre), cae: [r(Z.cae), r(Z.END)] },
    SKFIN: { losa: r(F.piedra), eter: r(F.eter19), seanota: r(F.seanota), temporada: r(F.temporada), creditos: r(F.creditos) },
    SKESP: { entra: r(E.A), rueda: [r(E.empuja), r(E.deja)], deja: r(E.deja), seva: r(ts), aplana: [r(ts + .7), r(ts + 2.4)], sabana: [r(E.sabana), r(E.sabana + 1.05), r(E.reflejo - .35)],
      reflejo: [r(E.reflejo), r(E.reflejo + 1.5)], aliento: [r(E.acorde + .1), r(E.acorde + 1.45), r(E.acorde + 3.1)], negro: r(E.negro) } }; }

LOAD_SK.push(['El décimo sitio…', () => { SIT_SIT_K_SK = SIT_SAL_K_SK = SIT_ESP_K_SK = null; try { sitLosaPintaSK(); } catch (e) { }
  const P0 = POS; for (const t of [SKSIT.vivo + 1, SKSAL.brilla + 1, SKFIN.piedra + .3, SKESP.reflejo + 1]) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
