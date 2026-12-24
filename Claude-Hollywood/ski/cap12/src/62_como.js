/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · 10 · CÓMO ERA (SKCOM) y 11 · EL CUARTO DE LA FILA (SKFIN) · director de escenas D43 · prefijo com / COM_
   sceneComoSK(t) · sceneFinSK(t) · comTiemposSK() (para la música) · prueba: SK_TAG=d43 node pruebas/com.js

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     EL HUECO DEL ESCALÓN. SKI y Doña Calma se sientan dejando un sitio libre entre los dos. Nadie lo comenta. Cuando ella «sigue», ahí se sienta el hombre de plata: tres espaldas mirando la sal, y la de en medio se ríe.
     LA CABEZA hacia un lado se queda así, sin cortar, desde «¿Cómo era?» hasta que ella contesta; y vuelve recta cuando él se levanta.
     LA MANO: la cuchara, el apretón y los dos toques son de la IZQUIERDA, la suya. SKI, siempre a la derecha de Doña Calma.
     EL PUÑO. SKI mira los nudillos del cuarto, luego los suyos, y deja su puño a la misma altura: los dos llaman. Entonces lo dice.
     EL ALMACÉN no se mueve nunca. El perejil es el único color, y el plano se queda con él cuando SKI ya no está.
   ===================================================================== */
const comCl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, comU = (t, a, b) => comCl((t - a) / Math.max(1e-3, b - a)), comS = (t, a, b) => { const u = comU(t, a, b); return u * u * (3 - 2 * u); }, comMz = (a, b, u) => a + (b - a) * u;
/* los ojos de Grímr, encendidos mientras habla */
function comGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, comU(t, d.t - .1, d.t + .1) * (1 - comU(t, z, z + .35))); }
  return Math.max(h, .45 * comS(t, SKCOM.comoeraE, SKCOM.comoeraE + .4) * (1 - comS(t, SKCOM.cantaba - .6, SKCOM.cantaba))); }   /* tras la pregunta se quedan encendidos: también él espera */
const comLineaSK = (who, t) => DLG.find(d => d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .2);
function comSkiSK(put_, t, x, z, D, o = {}) { const q = { ...skiEstadoSK(t), ...(D ? D.opcSK(x, z) : {}), ...o }, d = comLineaSK('ski', t); if (q.expr === undefined && d && d.face && d.face.expr) q.expr = d.face.expr; if (!q.expr) delete q.expr;
  const R = ski12SK(put_, t, x, z, q), g = comGrimrSK(t); if (!R || !R.cara || o.vista === 'espalda' || o.sinCara || z - CAM.z < 15) return R; luzCaraSK(R, t, { k: .35 });
  if (g > .01) { const s = PS(z), p = PJ(R.cara[0], -R.cara[1], z), pul = g * (.82 + .18 * Math.sin(t * 9)); put_(z - 1, () => { LGF(p[0], p[1], Math.max(16, Math.min(200, 34 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(80, 11 * s)), '255,236,170', .4 * pul); }); } return R; }

/* =====================================================================
   10 · CÓMO ERA
   ===================================================================== */
/* los sitios: sentados en la tarima (z ±134, alto 40), con un sitio libre en medio; de pie, él en la sal (alto 0), a la derecha */
const COM_SITIO_SK = { calma: [-92, 146, 20], vuelta: [-139, 146, 20], ski: [96, 134, 40], medio: [6, 130, 40], pie: [36, 236, 0] };
/* bajo: el hueco se abre · tunel · cuchara: toca la palma · plata: [empieza, acaba] el dibujo */
const COM_T_SK = { get inserto() { return SKCOM.nueva + 1.85; }, get plata() { return [SKCOM.sigue + .15, SKCOM.sigue + 4.1]; }, get abre() { return SKCOM.suelo + .3; }, get tunel() { return SKCOM.suelo + 1.95; } };
const comNocheSK = (t, E, items, o = {}) => { camSet(cmdCamSK(...(Array.isArray(E) ? [E] : [E.a, E.b, E.u]))); return cmdEscalonSK(put, t, { items, salar: { huellas: false }, ...o }); };   /* sin huellas: la Blanca se las llevó */
const comCalmaSK = (P, t, D, s, o = {}) => { const [x, z, y] = COM_SITIO_SK[o.dir === -1 ? 'vuelta' : 'calma'], Z = s * z; return calmaSK(P, t, x, Z, { ...D.opcSK(x, Z), y, dir: 1, anim: 'escalon', habla: false, sombra: false, ...o }); };
const comSentadoSK = (P, t, D, s, o = {}) => { const [x, z, y] = COM_SITIO_SK.ski; return comSkiSK(P, t, x, s * z, D, { y, dir: -1, anim: 'escalonS', ...o }); };
const comDePieSK = (P, t, D, o = {}) => { const [x, z, y] = COM_SITIO_SK.pie; return comSkiSK(P, t, o.x ?? x, -z, D, { y, dir: -1, ...o }); };
/* la cabeza hacia un lado: se va una vez y ahí se queda */
const comLadoSK = t => t < SKCOM.cabeza + .25 ? { anim: 'escalonS' } : { anim: 'cabezaLado', t0: SKCOM.cabeza + .25 };
/* un put que pinta en el acto (corta: solo lo que queda por encima del canto) */
const comYaSK = corta => { const ya = (z, f) => { f(); T0(); }; return corta ? comCantoSK(ya) : ya; };
/* el hombre de plata, en el sitio libre, con su propia luz */
const comPlataSK = (P, t, x, y, z, u, k = 1.02, corta = 0) => { if (u <= 0) return; luzFocoSK(x, y + 62, z, 120, { col: [214, 226, 255], k: .8 * comCl(u * 3), aire: .12 * comCl(u * 3), actor: 0 }); P(z, () => { const M = [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty]; luzBrillaSK(() => { const c = { ...CAM }; [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty] = M; plaRieSK(comYaSK(corta), t, { x, alto: y, z, k, u }); Object.assign(CAM, c); }); }); };
/* de espaldas, sentados en el canto: lo que cuelga por delante de la tarima no se ve */
const comCantoSK = put_ => (z, f) => put_(z, () => { const y = PJ(0, -41, 150)[1]; ctx.save(); ctx.beginPath(); ctx.rect(-6000, y - 6000, 12000, 6000); ctx.clip(); f(); ctx.restore(); });
const comTresSK = (t, plata) => (p_, t_, D) => { const P = comCantoSK(p_); comCalmaSK(P, t, D, 1, { vista: 'espalda', y: 14 }); comSkiSK(P, t, COM_SITIO_SK.ski[0], 134, D, { vista: 'espalda', anim: 'reposo', y: 0, sombra: false, dir: -1 }); if (plata) comPlataSK(P, t, COM_SITIO_SK.medio[0], -26, 138, 1, 1.26, 1); };
const comPlataUSK = t => comU(t, ...COM_T_SK.plata);
/* EL BOQUETE en la sal: placas que se hunden y la luz de otro mundo debajo */
function comBoqueteSK(put_, t, a, x, z, r) { const v = comS(t, a, a + .22) * (1 - comS(t, a + 1.25, a + 1.6)); if (v <= .01) return null; const c = PJ(x, 0, z), s = Math.max(2, 2.6 * PS(z)), rx = r * PS(z) * v, ry = Math.max(3, Math.abs(PJ(x, 0, z - r * .5)[1] - PJ(x, 0, z + r * .5)[1]) / 2 * v);
  put_(z + 40, () => { ctx.save(); const fila = (k, col) => { ctx.fillStyle = col; for (let y = -ry * k; y < ry * k; y += s) { const w = Math.round(rx * k * Math.sqrt(Math.max(0, 1 - ((y + s / 2) / (ry * k)) ** 2)) / s) * s; if (w > 0) ctx.fillRect(Math.round(c[0] / s) * s - w, Math.round((c[1] + y) / s) * s, 2 * w, s + .5); } };
    fila(1.1, '#26305e'); fila(1, '#5b479e'); fila(.88, '#a55fc8'); fila(.74, '#e28fb4'); fila(.58, '#ffc983'); fila(.4, '#fff0c4');
    for (let i = 0; i < 20; i++) { const an = i / 20 * TAU + hsh(i, 3), d = .95 + .16 * hsh(i, 5); ctx.fillStyle = i % 2 ? '#aebbe8' : '#6f7cc0'; ctx.fillRect(c[0] + Math.cos(an) * rx * d - s, c[1] + Math.sin(an) * ry * d - s, s * (1 + Math.round(hsh(i, 6) * 3)), s); }
    ctx.globalCompositeOperation = 'screen'; const al = 300 * PS(z) * v, g = ctx.createLinearGradient(0, c[1], 0, c[1] - al); g.addColorStop(0, 'rgba(255,206,140,.6)'); g.addColorStop(.4, 'rgba(210,130,190,.24)'); g.addColorStop(1, 'rgba(120,80,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(c[0] - rx * .94, c[1]); ctx.lineTo(c[0] - rx * 1.25, c[1] - al); ctx.lineTo(c[0] + rx * 1.25, c[1] - al); ctx.lineTo(c[0] + rx * .94, c[1]); ctx.ellipse(c[0], c[1], rx * .94, ry * .94, 0, 0, PI); ctx.fill(); ctx.restore(); LGF(c[0], c[1], rx * 1.7, '255,190,120', .4 * v); });
  return { c, rx, ry, v }; }
/* quien se cuela deja de verse por debajo del borde de delante */
const comCuelaSK = (put_, B) => (z, f) => put_(z, () => { ctx.save(); ctx.beginPath(); ctx.rect(B.c[0] - 4000, B.c[1] - 4000, 8000, 4000); ctx.ellipse(B.c[0], B.c[1], B.rx, B.ry, 0, 0, PI); ctx.clip(); f(); ctx.restore(); });
/* los primeros planos de Doña Calma, con la noche detrás (el de «Está abierto» trae la cocina de serie) */
function comDeNocheSK(f) { const g = calFondoPpSK; calFondoPpSK = () => g('noche'); try { f(); } finally { calFondoPpSK = g; } }

/* la caída */
function comTunelSK(t) { const e = t - COM_T_SK.tunel, z = 620; camSet(cmdCamSK([0, 0, 620, 620, 2.6, -80, 0, -80])); tunelMundosSK(t, COM_T_SK.tunel - .6, { dur: 20, vel: .9, cy: .46 }); T0();
  ctx.save(); for (let i = 0; i < 30; i++) { const x = (hsh(i, 31) - .5) * SW, l = 90 + hsh(i, 32) * 200, y = 560 - ((t * (1500 + hsh(i, 33) * 1500) + hsh(i, 34) * 1500) % 1500); ctx.fillStyle = `rgba(255,255,255,${.22 + hsh(i, 35) * .3})`; ctx.fillRect(x, y, 2 + hsh(i, 36) * 3, l); } ctx.restore();
  const cae = 1 - comS(t, COM_T_SK.tunel, COM_T_SK.tunel + .6); comSkiSK(put, t, 0, z, null, { y: 20 + 10 * Math.sin(e * 1.9) + cae * 170, dir: 1, sombra: false, sinCara: 1, anim: 'cae12', borde: [{ col: [255, 252, 240], a: .8, lado: 'arriba', fuera: true }, { col: [240, 240, 255], a: .5, lado: 'der', fuera: true }] }); flush(); }

let COM_PL_SK = null;
/* [desde, nombre, lo que se pinta (t, P), opciones]. arriba: 1 → el bocadillo, arriba */
function comPlanosSK() { if (COM_PL_SK) return COM_PL_SK; const C = SKCOM, T = COM_T_SK;
  const DOS = [0, 4, -160, 460, 2.9, -112, -20, -128], ATRAS = [0, 0, 134, 430, 2.9, -104, 40, -150], CALMA = [0, -70, -134, 380, 3.7, -112, 0, -118], SKI_ = [0, 92, -134, 380, 3.7, -112, 0, -118], PIE = [0, -20, -200, 460, 2.9, -108, -10, -122], PIESKI = [0, 62, -236, 380, 4.3, -112, 0, -118];
  return COM_PL_SK = [
  [C.A, 'noche', (t, P) => comNocheSK(t, { a: [0, 60, -150, 760, .92, -200, 40, -150], b: [0, 60, -150, 730, 1.0, -200, 40, -150], u: comS(t, P.a, P.b) }, (p_, t, D) => { comCalmaSK(p_, t, D, -1); comSentadoSK(p_, t, D, -1); })],
  [C.A + 3.0, 'espaldas', t => comNocheSK(t, ATRAS, comTresSK(t, 0), { vista: 'espalda' })],
  [C.gancho - .1, 'ventana', t => comNocheSK(t, [0, 236, 0, 440, 3.6, -192, 0, -180], () => { })],
  [C.gancho + 1.5, 'cuchara', t => utlGanchoPintaSK(t)],
  [C.senora - .2, 'senora', t => comNocheSK(t, SKI_, (p_, t, D) => { comSentadoSK(p_, t, D, -1); comCalmaSK(p_, t, D, -1); })],
  [C.mira - .15, 'mira', t => comNocheSK(t, CALMA, (p_, t, D) => { const u = comS(t, C.mira, C.mira + .5); comCalmaSK(p_, t, D, -1, { da: Math.round(u * 3) * 12, mira: [.6 * u, 0], ant: u * .8 }); comSentadoSK(p_, t, D, -1); })],
  [C.comoera - .15, 'comoera', t => comNocheSK(t, DOS, (p_, t, D) => { comCalmaSK(p_, t, D, -1, { da: 36, mira: [.6, 0], ant: .3 }); comSentadoSK(p_, t, D, -1, comLadoSK(t)); })],
  [C.cabeza - .1, 'cabeza', t => comNocheSK(t, [0, 58, -134, 380, 4.4, -128, 0, -118], (p_, t, D) => { comSentadoSK(p_, t, D, -1, comLadoSK(t)); comCalmaSK(p_, t, D, -1, { da: 36, mira: [.6, 0], ant: .3 }); })],
  [C.cantaba - .1, 'cantaba', t => comNocheSK(t, CALMA, (p_, t, D) => { comCalmaSK(p_, t, D, -1, { anim: 'cuenta', habla: undefined }); comSentadoSK(p_, t, D, -1, comLadoSK(t)); })],
  [C.cantaba + 3.6, 'polillas', t => comNocheSK(t, DOS, (p_, t, D) => { comCalmaSK(p_, t, D, -1, { anim: 'cuenta', habla: undefined }); comSentadoSK(p_, t, D, -1, comLadoSK(t)); })],
  [C.menos - .1, 'menos', (t, P) => calLaGentePpSK(t, { fondo: 'noche', ...CAL_LUZPP_SK.noche, k: t < P.a + 1.9 ? 2 : 1 })],
  [C.siga - .15, 'siga', t => comNocheSK(t, SKI_, (p_, t, D) => { comSentadoSK(p_, t, D, -1, comLadoSK(t)); comCalmaSK(p_, t, D, -1); })],
  [C.sigue - .1, 'sigue', t => comNocheSK(t, [0, 6, -150, 460, 2.6, -110, 0, -128], (p_, t, D) => { comCalmaSK(p_, t, D, -1, { anim: 'cuenta', habla: true }); comSentadoSK(p_, t, D, -1, comLadoSK(t)); const [x, z, y] = COM_SITIO_SK.medio; comPlataSK(p_, t, x, y, -z, comPlataUSK(t)); })],
  [C.sigue + 2.1, 'plata', t => plaRieSK(null, t, { lienzo: true, u: comPlataUSK(t) })],
  [C.sigue + 5.4, 'tres', t => comNocheSK(t, ATRAS, comTresSK(t, 1), { vista: 'espalda' })],
  [C.nueva - .1, 'levanta', t => comNocheSK(t, PIE, (p_, t, D) => { comCalmaSK(p_, t, D, -1, { anim: 'daCuchara', t0: C.nueva - .5 }); comDePieSK(p_, t, D, { anim: 'cogeNueva', i: t < C.nueva + 1 ? 0 : 1 }); })],
  [T.inserto, 'inserto', t => utlNuevaPintaSK(t - T.inserto + C.nueva + .05)],
  [C.selalleva - .15, 'selalleva', t => comNocheSK(t, PIE, (p_, t, D) => { comCalmaSK(p_, t, D, -1, { anim: 'cuenta', habla: undefined }); comDePieSK(p_, t, D, { anim: 'cogeNueva', i: 9 }); })],
  [C.nosesi - .15, 'nosesi', t => comNocheSK(t, PIESKI, (p_, t, D) => { comDePieSK(p_, t, D, { anim: 'cogeNueva', i: 7 }); comCalmaSK(p_, t, D, -1); })],
  [C.ya - .15, 'ya', t => comNocheSK(t, CALMA, (p_, t, D) => { comCalmaSK(p_, t, D, -1, { anim: 'escalon', habla: undefined, mira: [.5, .5] }); })],
  [C.noprometo - .15, 'noprometo', t => comNocheSK(t, [0, 60, -150, 700, 1.3, -170, 40, -150], (p_, t, D) => { comCalmaSK(p_, t, D, -1); comDePieSK(p_, t, D, { anim: 'cogeNueva', i: 7 }); }), { arriba: 1 }],
  [C.mejor - .25, 'mejor', (t, P) => calMejorPpSK(t, { t0: P.a, fondo: 'noche', ...CAL_LUZPP_SK.noche })],
  [C.aprieta - .1, 'aprieta', t => utlNuevaPintaSK(t)],
  [C.toc - 1.15, 'alza', t => comNocheSK(t, [0, -50, -200, 460, 2.9, -108, 40, -122], (p_, t, D) => { comCalmaSK(p_, t, D, -1, { dir: -1 }); comDePieSK(p_, t, D, t < C.toc - .55 ? { anim: 'reposo' } : { anim: 'tocaI', i: 0 }); })],
  [C.toc - .1, 'toc', t => utlNudillosPintaSK(t, { cual: 'suya' })],
  [C.toc + 2.6, 'abierto', t => comDeNocheSK(() => calAbiertoPpSK(t, { final: true, t0: C.toc + 1.9, ab: C.abierto, ...CAL_LUZPP_SK.noche }))],
  [C.suelo - .1, 'suelo', t => comNocheSK(t, [0, 6, -190, 560, 2.15, -110, 70, -150], (p_, t, D) => { const [x, z] = COM_SITIO_SK.pie, B = comBoqueteSK(p_, t, T.abre, x, -z, 58), a = t - T.abre - .14; if (B) luzFocoSK(x, 6, -z, 170, { col: [255, 214, 160], k: B.v, aire: .35 * B.v, actor: .4 }); comCalmaSK(p_, t, D, -1, { mira: a > 0 ? [.5, -.5] : [.5, .4] });
    if (a < 0) comDePieSK(p_, t, D, { anim: 'reposo' }); else if (B && a < .8) comDePieSK(comCuelaSK(p_, B), t, D, { anim: 'cae12', sombra: false, sinCara: 1, y: -40 * a - 560 * a * a }); })],
  [T.tunel, 'cae', t => comTunelSK(t)],
  ]; }
const comPlanoEnSK = (t, L, fin) => { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; return { i, a: L[i][0], b: i < L.length - 1 ? L[i + 1][0] : fin, n: L[i][1], f: L[i][2], ...(L[i][3] || {}) }; };
const comLadosSK = P => { const y = P.arriba ? H : 0; for (const w of ['ski', 'grimr', 'calma', 'sosiego']) POS[w] = y; };
function sceneComoSK(t) { const P = comPlanoEnSK(t, comPlanosSK(), SKCOM.END); lightsBegin(); T0(); P.f(t, P); lightsComp(1); T0(); if (t > SKCOM.END - .4) fadeTo('#000', comS(t, SKCOM.END - .35, SKCOM.END - .02)); comLadosSK(P); }

/* =====================================================================
   11 · EL CUARTO DE LA FILA, EL ESPEJO Y LA LOSA
   ===================================================================== */
const COM_FT_SK = { get llega() { return SKFIN.cuarto - .1; }, get suelta() { return SKFIN.bota + 1.4; }, get seva() { return SKFIN.seva - .1; } };
const COM_PASO_CM = 3.25 * 2.6, COM_VEL_SK = COM_PASO_CM / .13;   /* cm/s con el pie quieto */
/* mis encuadres de la nave: con nombre, para que plaBaldaSK los pinte una sola vez */
Object.assign(PLA_ENC_SK, { comFila: [-352, 1600, 2.05, -205, 60, 700, -205], comCuarto: [-446, 1610, 3.7, -236, -50, 1080, -228], comPunos: [-424, 1610, 4.7, -232, -70, 1140, -232], comSola: [-560, 1610, 4.1, -236, -30, 1080, -228] });
const COM_SALE_X = -285;   /* por ahí sale de cuadro en «sola» */
/* LA LUZ DE LA NAVE ES LA SUYA: fría y ya pintada (plaBaldaSK). Aquí ni un luzFocoSK ni luzCaraSK: con un solo foco y sin ambiente, luzCierraSK pone el del comedor y lo deja todo pardo y a oscuras.
   En tres capas: la balda · un baño azul que le quita el color (azul 0…1) · y encima lo que lo conserva: SKI, la bota mientras es suya y el perejil */
const COM_FILO_SK = [{ col: [206, 220, 255], a: .8, lado: 'arriba', fuera: true }, { col: [168, 186, 245], a: .6, lado: 'der', fuera: true }];
const comAzulSK = k => { if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'color'; ctx.globalAlpha = k; ctx.fillStyle = 'rgb(116,130,176)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
const comBaldaSK = (t, plano, ski, o = {}) => { let D = null; plaBaldaSK(put, t, { plano, post: false, ramita: false, ...(o.suya ? { bota: false } : {}), ...o, items: (p_, t_, D_) => { D = D_; } }); comAzulSK(o.azul ?? .36); if (!D || !D.cuarto) return; const q = ski && ski(t), M = D.cuarto.puno;
  if (M && t >= SKFIN.ramita + 2) plaRamitaSK(put, t, M[0] + 1, M[1] - 3, M[2] - 4, { zs: M[2] - 6, k: 1.95, brillo: o.brillo ?? 1.5 });
  if (o.suya && botaSK(t) === 'hueco') { const P = D.cuarto.pie; plaBotaSK((z, f) => put(D.cuarto.ski[1] - 2, f), t, P[0] + 24, D.cuarto.alto, D.nichos[3][2] - 20, {}); }
  if (q) { const { x = -420, ...e } = q; comSkiSK(put, t, x, D.cuarto.ski[1], D, { y: D.cuarto.alto, dir: -1, sinCara: 1, borde: COM_FILO_SK, ...e }); } flush(); postFx(t, { tone: [208, 226, 255], vig: .7, paper: .03 }); };
/* la bota, siempre con él: debajo del brazo o, cuando necesita la mano negra, en la otra */
{ const A = SKI.ANIM.tres4, T = SKI.ANIM_T.tres4 ; for (const [n, de] of [['comMira', 'miraNudillos'], ['comPuno', 'toca12']]) if (!A[n]) { A[n] = A[de].map(f => ({ ...f, bL: { ...f.bL, el: [0, 7], ha: [2, 14] }, k9: { ...(f.k9 || {}), obj: [...((f.k9 || {}).obj || []), ['bota12', 'I', -3, 0, 1]] } })); T[n] = T[de]; } }
let COM_FP_SK = null;
function comFinPlanosSK() { if (COM_FP_SK) return COM_FP_SK; const F = SKFIN, T = COM_FT_SK, X = -420;
  return COM_FP_SK = [
  [F.A, 'fila', t => comBaldaSK(t, 'comFila', () => { const e = Math.max(0, T.llega - t), rec = COM_VEL_SK * Math.max(0, t - F.A); return e > 0 ? { x: X + COM_VEL_SK * e, anim: 'andar', bota: 'mano', recorrido: rec } : { anim: 'reposo', bota: true }; })],
  [F.cuarto, 'cuarto', t => comBaldaSK(t, 'comCuarto', () => ({ anim: 'reposo', bota: true }))],
  [F.nudillos - .1, 'puno', t => plaPunoSK(t, { ramita: 0 })],
  [F.nudillos + 1.7, 'nudillos', (t, P) => comBaldaSK(t, 'comPunos', () => t < F.pegando - .55 ? { anim: 'comMira', i: Math.min(5, Math.floor((t - P.a) / .3)) } : { dir: 1, anim: 'comPuno', i: t < F.pegando - .42 ? 0 : 3 })],
  [F.bota - .1, 'bota', t => comBaldaSK(t, 'pies', () => ({ x: X - 20, anim: 'dejaBota', t0: T.suelta - .7 }), { suya: 1 })],
  [F.ramita - .1, 'ramita', t => plaPunoSK(t)],
  [F.tiza - .1, 'tiza', t => plaTizaSK(t)],
  [F.yahancenado - .2, 'cenado', t => comBaldaSK(t, 'comCuarto', () => ({ anim: 'reposo' }))],
  [F.seva - .15, 'sola', t => comBaldaSK(t, 'comSola', () => { const e = t - T.seva, x = X + COM_VEL_SK * Math.max(0, e); return x > COM_SALE_X ? null : e < 0 ? { anim: 'reposo' } : { x, dir: 1, anim: 'andar', recorrido: COM_VEL_SK * e }; }, { azul: 1, brillo: 2 })],
  [F.espejo, 'espejo', t => plaEspejoFrascosSK(t), { espejo: 1 }],
  [F.piedra, 'losa', t => { plaLosaSK(t); fadeTo('#000', 1 - comU(t, F.piedra, F.piedra + .5)); fadeTo('#000', comS(t, F.negro - .7, F.negro - .05)); }, { arriba: 1 }],
  [F.negro, 'negro', () => fill('#000')],
  [F.creditos, 'creditos', t => comCreditosSK(t)],
  ]; }
/* ---- LOS CRÉDITOS ---- */
const COM_REPARTO_SK = ['Doña Calma', 'Don Sosiego', 'Enseguida', 'Prisa', 'Los huéspedes de La Última', 'Eyvind'];
function comMascaraSK(cx, cy, cell, on, a = 1) { const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); } ctx.restore(); T0(); }
function comCreditosSK(t) { const c0 = SKFIN.creditos, a1 = comS(t, c0 + .25, c0 + .75), a2 = comS(t, c0 + .4, c0 + .9); fill('#000'); comMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .72 + .1 * Math.sin(t * 1.9), a1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
  ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('12  ·  El anterior', W / 2, H * .445);
  ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,170,214)'; ctx.globalAlpha = comS(t, c0 + .7, c0 + 1.1) * .9; ctx.fillText('con', W / 2, H * .55);
  ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(224,214,206)'; COM_REPARTO_SK.forEach((s, i) => { ctx.globalAlpha = comS(t, c0 + .8 + i * .1, c0 + 1.3 + i * .1); ctx.fillText(s, W * (.5 + (i % 3 - 1) * .3), H * (.62 + Math.floor(i / 3) * .065)); });
  ctx.globalAlpha = comS(t, c0 + 1.5, c0 + 2); ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83); ctx.restore(); T0(); }
function sceneFinSK(t) { const F = SKFIN, P = comPlanoEnSK(t, comFinPlanosSK(), F.END); lightsBegin(); T0(); P.f(t, P); lightsComp(1); T0(); if (t < F.A + .5) fadeTo('#000', 1 - comS(t, F.A, F.A + .4)); comLadosSK(P); }

/* para las pruebas: cómo se llama el plano de t */
const comNombreSK = t => t < SKFIN.A ? comPlanoEnSK(t, comPlanosSK(), SKCOM.END).n : comPlanoEnSK(t, comFinPlanosSK(), SKFIN.END).n;

/* LOS INSTANTES FINOS, para la música.
   SKCOM  mira: ella se vuelve hacia la máscara · cuchara: la nueva toca la palma · aprieta: se cierra la mano · suelo: se abre la sal
   SKFIN  pasos: los pies en la balda · bota: la suelta · ramita: entra en el puño · seva: los pasos que se van · corcho: se cierra el frasco del brazo */
function comTiemposSK() { const C = SKCOM, F = SKFIN, T = COM_FT_SK, paso = 4 * .13, pasos = [], seva = []; for (let t = F.A + .26; t < T.llega; t += paso) pasos.push(+t.toFixed(2)); for (let t = T.seva + .26; t < T.seva + 3.4; t += paso) seva.push(+t.toFixed(2));
  return { SKCOM: { mira: C.mira + .15, cuchara: COM_T_SK.inserto + 1.05, aprieta: C.aprieta + .45, suelo: COM_T_SK.abre }, SKFIN: { pasos, bota: T.suelta, ramita: F.ramita + 1.75, seva } }; }

/* ---- LA CARGA: cada plano, al empezar, en medio y al acabar; y un cuadro cada .22 s, sin pintar, para que las posturas queden horneadas ---- */
function comEnsayaSK(ts) { ctx.save(); for (const t of ts) { try { luzEmpiezaSK(t); (t >= SKFIN.A ? sceneFinSK : sceneComoSK)(t); } catch (e) { console.warn('com · carga ' + t.toFixed(2) + ': ' + e.message); } } ctx.restore(); T0(); POS = {}; }
const comCortesSK = (L, fin) => L.flatMap(([a], i) => { const b = i < L.length - 1 ? L[i + 1][0] : fin; return [a + .05, (a + b) / 2, b - .08]; });
function comHorneaSK(L, fin) { const f0 = flush, l0 = lightsComp, d0 = DLIST, cam = { ...CAM }, ts = []; L.forEach(([a, n], i) => { if (/^(cuchara|inserto|aprieta|toc|plata|puno|ramita|tiza|espejo|losa|negro|creditos)$/.test(n)) return; for (let t = a + .02, b = i + 1 < L.length ? L[i + 1][0] : fin; t < b; t += .22) ts.push(t); });
  flush = () => { DLIST = []; }; lightsComp = () => { }; try { comEnsayaSK(ts); } finally { flush = f0; lightsComp = l0; DLIST = d0; Object.assign(CAM, cam); } }
LOAD_SK.push(['Sentándose en el escalón…', () => { const L = comPlanosSK(); comHorneaSK(L, SKCOM.END); comEnsayaSK(comCortesSK(L, SKCOM.END)); }],
  ['Volviendo a la fila…', () => { const L = comFinPlanosSK(); comHorneaSK(L, SKFIN.END); comEnsayaSK(comCortesSK(L, SKFIN.END).filter(t => t < SKFIN.negro || t > SKFIN.creditos + 2)); }]);
