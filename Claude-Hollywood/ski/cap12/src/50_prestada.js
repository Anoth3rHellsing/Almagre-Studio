/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · PRESTADA (SKPRE) y OTRA VEZ (SKOTR) · director D37
   SKPRE: un robo pequeño, contado como una travesura. SKI cae sentado delante de una caja que no es suya; le suenan las tripas; levanta la tapa; coge la cuchara
     con la IZQUIERDA (la suya), le echa vaho, la frota y se la guarda mirando a los lados. La tapa se cierra sola, y el suelo se abre: debajo de los dos culpables, primero;
     debajo de Brusca, un rato después. En la caída, Grímr da un aviso y dice que no hay peligro. SKI tarda tres segundos en entender que eso es lo peor.
   SKOTR: el primer aterrizaje de la serie sin batacazo. Se quedan esperando el golpe, y no llega. La concha; el letrero; Don Sosiego, que empieza una palabra que era «Cuidado con el escalón»;
     el escalón; y, desde el suelo, un delantal y una señora que suelta un peso.
   Todo es función de t. Decorados: plaCajaSitioSK (17), psdFueraSK y psdZaguanSK (20); insertos de 16; primeros planos de 12 y 14. Copiado con prefijo de ../cap11/src: preOnoSK, preSaltaSK, preSacudeSK.
   ===================================================================== */
const preU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), preS = (t, a, b) => { const u = preU(t, a, b); return u * u * (3 - 2 * u); }, preEn = (t, a, b) => t >= a && t < b;
const preLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
const preHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .3))) return true; return false; };
function preGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, preU(t, d.t - .1, d.t + .1) * (1 - preU(t, z, z + .35))); } return h; }
/* la lista de planos: [desde, nombre, encuadre (null: a pantalla), { lado: 'arriba' | 'abajo' del bocadillo, … }] */
function prePlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, A, i, e: t - a, u: preU(t, a, b), ...(o || {}) }; }
/* al final de cada escena: los muñecos escriben su POS al pintarse */
const preLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'brusca', 'calma', 'sosiego']) POS[w] = y; };
/* SKI con la cara de su línea y los ojos encendidos cuando habla Grímr */
function preSkiSK(put_, t, x, z, D, o = {}) { const q = { ...skiEstadoSK(t), ...(D ? D.opcSK(x, z) : {}), ...o }; if (q.expr === undefined) { const d = preLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski12SK(put_, t, x, z, q), g = preGrimrSK(t); if (!R || !R.cara || o.vista === 'espalda' || z - CAM.z < 15 || o.cara === false) return R; luzCaraSK(R, t, { k: o.kCara ?? .4 });
  if (g > .01) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(260, 34 * s)), '255,170,70', .4 * pul); LGF(p[0], p[1], Math.max(6, Math.min(100, 11 * s)), '255,236,170', .4 * pul); }); } return R; }
/* una onomatopeya en letra de píxel, en un punto del mundo */
function preOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur || z - CAM.z < 15) return; if (LUZ_SK.on && !o.ya) return void luzBrillaSK(() => preOnoSK(s, t, t0, x, h, z, { ...o, ya: 1 })); const p = toPx(PJ(x, -(h + a * (o.sube ?? 14)), z)), px = Math.max(1, Math.round(H / 180 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 14)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 || o.tiembla ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px; if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#2a1210'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#ffe9bc'); }
  ctx.restore(); T0(); }
/* motas de píxel que saltan de un golpe */
function preSaltaSK(put_, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur) return; put_(z, () => { const e = (o.cm ?? 2.6) * PS(z) * U, y0 = o.suelo ?? -1e9; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < (o.n ?? 8); i++) { const an = (hsh(i, 41 + (o.sem || 0)) - .5) * (o.abre ?? 2.6), v = (o.v ?? 120) * (.5 + hsh(i, 43)), X = x + Math.sin(an) * v * a, Y = Math.max(y0, h + Math.cos(an) * v * a - (o.g ?? 300) * a * a), p = toPx(PJ(X, -Y, z)); ctx.globalAlpha = clamp((dur - a) / .2) * (o.a ?? 1); ctx.fillStyle = o.col[i % o.col.length]; const s = Math.max(1, Math.round(e * (hsh(i, 47) > .6 ? 1.6 : 1))); ctx.fillRect(Math.round(p[0] - s / 2), Math.round(p[1] - s / 2), s, s); } ctx.restore(); T0(); }); }
/* la sacudida mueve el cuadro ya pintado, no la cámara: el decorado quieto sigue guardado */
const preGolpeSK = (t, t0, k) => { const a = t - t0; return a >= 0 && a < .4 ? Math.sin(a * 62) * 14 * k * Math.pow(1 - a / .4, 2) : 0; };
function preSacudeSK(sac) { const d = Math.round(sac * U); if (!d) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(ctx.canvas, 0, d); ctx.restore(); T0(); }

/* =====================================================================
   1 · PRESTADA (SKPRE)
   ===================================================================== */
/* los instantes finos: sienta (el batacazo) · pli, bru (caen los otros) · mano (el inserto de la caja) · vaho · clac (la tapa) · suelo (se abre) · suelo2 (se abre el de Brusca) · tunel */
const PRE_T_SK = { get sienta() { return SKPRE.sentado + 1.3; }, get pli() { return SKPRE.sentado + 1.95; }, get bru() { return SKPRE.sentado + 2.3; }, get tapa() { return SKPRE.abre + 1; }, get vaho() { return SKPRE.coge + 1.4; }, get clac() { return SKPRE.guarda + 1.4; }, get suelo() { return SKPRE.suelo + .25; }, get suelo2() { return SKPRE.suelo + 1.5; }, get tunel() { return SKPRE.suelo + 2.15; } };
Object.assign(PLA_ENC_SK, { preLlega: [-352, 603, 2.3, -76, 70, 60, -200], preTripas: [-352, 603, 3.9, -70, 60, 250, -70], preDedos: [-334, 603, 5.6, -56, 34, 340, -78], preAlguien: [-296, 603, 5.2, -50, 40, 330, -78], preSuelo: [-352, 603, 2.7, -64, 70, 110, -190] });
function prePrePlanosSK() { const F = SKPRE, T = PRE_T_SK; return [
  [F.A, 'llega', 'preLlega'], [F.tripas - .1, 'tripas', 'preTripas'], [F.dedos - .1, 'dedos', 'preDedos'], [F.abre - .1, 'abre', 'preTripas'], [T.tapa, 'dentro', null], [T.vaho, 'vaho', null],
  [F.dealguien - .1, 'alguien', 'preAlguien'], [F.menos - .1, 'menos', 'preDedos'], [F.guarda - .1, 'guarda', 'preTripas'], [F.suelo - .1, 'suelo', 'preSuelo'],
  [T.tunel, 'cae', [-10, 620, 1.95, -66, 20, 0, -60], { lado: 'abajo' }], [F.peligro - .12, 'peligro', [-40, 620, 3.3, -92, 0, 0, -60]], [F.no - .06, 'no', [-10, 620, 1.95, -66, 20, 0, -60]], [F.noE - .1, 'tarda', [-24, 620, 4.4, -106, 10, 0, -60]], [F.comoquenoE + .3, 'traga', [-10, 620, 1.6, -66, 20, 0, -60]]]; }
/* EL BOQUETE: un óvalo que se abre en las tablas, con la luz de otro mundo debajo. (x, z) en el suelo, r en cm */
function preBoqueteSK(put_, t, a, b, x, z, r) { const v = preS(t, a, a + .16) * (1 - preS(t, b, b + .22)); if (v <= .01) return null; const c = PJ(x, 0, z), rx = r * PS(z) * v, ry = Math.max(2, Math.abs(PJ(x, 0, z - r * .62)[1] - PJ(x, 0, z + r * .62)[1]) / 2 * v), s = Math.max(2, 2.6 * PS(z));
  put_(z + 58, () => { const fila = (k, col, al) => { ctx.globalAlpha = al ?? 1; ctx.fillStyle = col; for (let y = -ry * k; y < ry * k; y += s) { const w = Math.round(rx * k * Math.sqrt(Math.max(0, 1 - ((y + s / 2) / (ry * k)) ** 2)) / s) * s; if (w > 0) ctx.fillRect(Math.round(c[0] / s) * s - w, Math.round((c[1] + y) / s) * s, 2 * w, s + .5); } };
    ctx.save(); fila(1.08, '#1c0d08'); fila(1, '#6b3f9e'); fila(.9, '#a55fc8'); fila(.76, '#e28fb4'); fila(.6, '#ffc983'); fila(.42, '#fff0c4');
    /* las astillas del borde */ for (let i = 0; i < 18; i++) { const an = i / 18 * TAU + hsh(i, 3), d = .92 + .14 * hsh(i, 5); ctx.fillStyle = i % 2 ? '#2a140a' : '#8a5428'; ctx.fillRect(c[0] + Math.cos(an) * rx * d - s, c[1] + Math.sin(an) * ry * d - s, s * (1 + Math.round(hsh(i, 6) * 2)), s); }
    /* la luz que sube */ ctx.globalCompositeOperation = 'screen'; const al = 330 * PS(z) * v, g = ctx.createLinearGradient(0, c[1], 0, c[1] - al); g.addColorStop(0, 'rgba(255,206,140,.62)'); g.addColorStop(.4, 'rgba(210,130,190,.26)'); g.addColorStop(1, 'rgba(120,80,190,0)'); ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(c[0] - rx * .94, c[1]); ctx.lineTo(c[0] - rx * 1.25, c[1] - al); ctx.lineTo(c[0] + rx * 1.25, c[1] - al); ctx.lineTo(c[0] + rx * .94, c[1]); ctx.ellipse(c[0], c[1], rx * .94, ry * .94, 0, 0, PI); ctx.fill(); ctx.restore(); LGF(c[0], c[1], rx * 1.7, '255,190,120', .4 * v); });
  return { c, rx, ry }; }
/* quien se cuela por el boquete deja de verse por debajo del borde de delante */
const preCuelaSK = (put_, B) => (z, f) => put_(z, () => { ctx.save(); ctx.beginPath(); ctx.rect(B.c[0] - 4000, B.c[1] - 4000, 8000, 4000); ctx.ellipse(B.c[0], B.c[1], B.rx, B.ry, 0, 0, PI); ctx.clip(); f(); ctx.restore(); });
const PRE_SITIO_SK = { ski: [-314, 598], pliego: [-238, 590], brusca: [-486, 598] };
/* los fondos quietos del almacén: 17_plata.js solo guarda los tres últimos, así que aquí se retienen los cinco de esta escena y se le devuelven cuando los ha soltado (el corte no cuesta nada).
   Detrás del iris de la cabecera hay un recorte puesto: si ahí no está hecho, se pinta entero cada cuadro y no se guarda, que se guardaría a medias */
const PRE_FIJO_SK = new Map();
function preFijoSK(plano) { const k = 'caja|' + plano + '|' + W + 'x' + H, M = PLA_FIJO_SK, F = PRE_FIJO_SK.get(k); if (!F) return false; if (!M.has(k)) { if (M.size >= 3) M.delete(M.keys().next().value); M.set(k, F); } return true; }
function preRetenSK(plano) { const k = 'caja|' + plano + '|' + W + 'x' + H, F = PLA_FIJO_SK.get(k); if (F && !PRE_FIJO_SK.has(k)) { for (const q of [...PRE_FIJO_SK.keys()]) if (!q.endsWith('|' + W + 'x' + H)) PRE_FIJO_SK.delete(q); PRE_FIJO_SK.set(k, F); } }
/* el almacén: SKI, Brusca y Pliego alrededor de una caja que no es de ninguno */
function preAlmacenSK(t, P) { const F = SKPRE, T = PRE_T_SK, n = P.n, [sx, sz] = PRE_SITIO_SK.ski, [px, pz] = PRE_SITIO_SK.pliego, [bx, bz] = PRE_SITIO_SK.brusca;
  const abre = t < F.abre + .5 ? 0 : t < F.abre + .75 ? .5 : t < T.clac - .06 ? 1 : t < T.clac ? .5 : 0;
  const fijo = preFijoSK(P.A);
  plaCajaSitioSK(put, t, { plano: t <= F.A && !fijo ? PLA_ENC_SK[P.A] : P.A, abre, bota: n === 'abre', items: (p_, tt, D) => {
    const B1 = preBoqueteSK(p_, t, T.suelo, T.suelo + .95, -278, 594, 84), B2 = preBoqueteSK(p_, t, T.suelo2, T.suelo2 + 9, bx + 8, bz, 78);
    /* SKI */ { let o, y = 0, pp = p_, e = t - T.sienta;
      if (t < T.sienta) { y = 330 * Math.pow(clamp(-e / .5), 1.4); o = -e > .5 ? null : { anim: 'caeSentado', i: Math.floor(t * 14) % 2, sombra: false }; }
      else if (t < T.sienta + .75) o = { anim: 'caeSentado', i: Math.min(7, 2 + Math.floor(e / .1)) };
      else if (n === 'llega') o = t < T.pli ? { anim: 'caeSentado', i: 7 } : { anim: 'enElSuelo', expr: t < T.bru ? 'lado' : undefined };
      else if (n === 'tripas') o = { anim: 'tripas', t0: F.tripas - .15 };
      else if (n === 'dedos') o = { anim: 'enElSuelo', i: t > F.dedos + 1 ? 2 : 7, boca: preHablaSK('ski', t) };
      else if (n === 'abre') o = t < F.abre ? { anim: 'caeSentado', i: 7 } : { anim: 'abreCaja', t0: F.abre };
      else if (n === 'alguien') o = { anim: 'cogeCuchara', i: t < F.dealguien + .9 ? 10 + Math.floor(t / .12) % 6 : 16 };
      else if (n === 'menos') o = { anim: 'cogeCuchara', i: t < F.menos + 1.35 ? 16 : 17, expr: t < F.menos + .3 ? 'lado' : t < F.menos + 1.35 ? 'sarcasmo' : 'risa' };
      else if (n === 'guarda') { /* mira a un lado, mira al otro, y adentro */ const g = F.guarda + .45; o = t < g ? { anim: 'guardaCinto', i: 0, expr: 'lado' } : t < T.clac ? { anim: 'guardaCinto', t0: g } : { anim: 'guardaCinto', i: 9, expr: 'alarma' }; }
      else if (t < T.suelo + .1) o = { anim: 'caeSentado', i: 7, expr: t < T.suelo ? 'lado' : 'alarma' };
      else { const a = t - T.suelo - .1; if (!B1 || a > .8) o = null; else { y = -60 * a - 620 * a * a; o = { anim: 'caeSentado', i: Math.floor(t * 14) % 2, sombra: false, expr: 'alarma' }; pp = preCuelaSK(p_, B1); } }
      if (o) preSkiSK(pp, t, sx, sz, D, { dir: -1, y, cara: n !== 'suelo', ...o }); }
    /* Pliego */ { let o = { anim: 'reposo' }, y = 0, pp = p_; const e = t - T.pli;
      if (e < -.45) o = null; else if (e < 0) { y = 300 * Math.pow(-e / .45, 1.4); o = { anim: 'asustado', sombra: false }; } else if (e < .5) { y = 16 * Math.abs(Math.sin(e / .25 * PI)) * (1 - e / .5); o = { anim: 'asustado' }; }
      else if (n === 'alguien') o = { anim: preHablaSK('pliego', t) ? 'hablar' : 'reposo' }; else if (n === 'tripas' || n === 'dedos') o = { anim: 'reposo', expr: preEn(t, F.tripas + .3, F.tripas + 1.3) ? 'sorpresa' : undefined }; else if (n === 'guarda' && t > T.clac) o = { anim: 'asustado' };
      else if (n === 'suelo') { const a = t - T.suelo - .22; if (t < T.suelo) o = { anim: 'asustado' }; else if (!B1 || a > .7) o = null; else { y = a < 0 ? 10 : 10 - 40 * a - 620 * a * a; o = { anim: 'asustado', sombra: false }; pp = preCuelaSK(p_, B1); } }
      if (o) { if (!o.expr) delete o.expr; pliego12SK(pp, t, px, pz, { ...D.opcSK(px, pz), dir: -1, ...o, y }); } }
    /* Brusca: lo mira todo sin dejar de masticar */ { let o, y, pp = p_; const pel = { anim: 'monta' };
      if (t < T.bru + 1.1) o = { anim: 'caeUltima', t0: T.bru - .4 }; else if (n === 'tripas' || n === 'dedos' || n === 'menos') o = { anim: 'masticar' }; else o = { anim: 'mirarCaja' };
      if (n === 'suelo' && t > T.suelo2 + .12) { const a = t - T.suelo2 - .12; if (a > .7 || !B2) o = null; else { y = -30 * a - 600 * a * a; o = { anim: 'mirarCaja', y, sombra: false }; pp = preCuelaSK(p_, B2); } }
      if (o) brusca12SK(pp, t, bx, bz, { ...D.opcSK(bx, bz), dir: 1, pelusa: t < T.bru ? false : pel, ...o }); }
    const pol = ['#c89a68', '#8a6440', '#e8c890']; preSaltaSK(p_, t, T.sienta, sx, 4, 585, { n: 22, v: 190, abre: 3, col: pol, suelo: 0 }); preSaltaSK(p_, t, T.pli, px, 3, 580, { n: 9, v: 110, col: pol, suelo: 0, sem: 3 }); preSaltaSK(p_, t, T.bru, bx, 3, 580, { n: 12, v: 130, col: pol, suelo: 0, sem: 5 }); preSaltaSK(p_, t, T.clac, -388, 46, 584, { n: 14, v: 110, col: pol, suelo: 0, sem: 7 });
    for (const [a, x] of [[T.suelo, -278], [T.suelo2, bx]]) preSaltaSK(p_, t, a, x, 6, 560, { n: 20, v: 260, dur: .9, abre: 2.4, col: ['#8a5428', '#5a3418', '#c88a4c'], sem: 9, cm: 4, suelo: -60 }); } });
  if (t > F.A) preRetenSK(P.A);
  preOnoSK('¡PLOF!', t, T.sienta, sx + 10, 122, 590, { k: 1.1 }); for (const [a, k] of [[F.tripas + .25, 1], [F.tripas + 1.2, .8]]) preOnoSK('GRRR', t, a, sx - 6, 104, 590, { k: .8 * k + .1, dur: .75, sube: 8, col: '#ffcf7a', rot: .05, tiembla: 1 }); preOnoSK('¡CLAC!', t, T.clac, -400, 92, 590, { k: 1 }); if (n === 'suelo') preOnoSK('¡CRAC!', t, T.suelo, -250, 150, 590, { k: 1, dur: .6 }); if (n === 'suelo') preOnoSK('CRAC', t, T.suelo2, bx, 130, 590, { k: .7, dur: .5 });
  preSacudeSK(preGolpeSK(t, T.sienta, 1) + preGolpeSK(t, T.pli, .25) + preGolpeSK(t, T.bru, .4) + preGolpeSK(t, T.clac, .4) + preGolpeSK(t, T.suelo, 1) + preGolpeSK(t, T.suelo2, .5)); }
/* la caída: el túnel entre mundos. Brusca, a la izquierda; SKI, en medio, tan tranquilo; Pliego, a la derecha */
function preTunelSK(t, P) { const F = SKPRE, T = PRE_T_SK, n = P.n, e = t - T.tunel, al = t >= F.comoqueno - .12; camSet(casCamSK(P.A)); lightsBegin(); T0(); tunelMundosSK(t, T.tunel - .6, { dur: 20, vel: .9, cy: .46 }); T0();
  ctx.save(); for (let i = 0; i < 30; i++) { const x = (hsh(i, 31) - .5) * SW, l = 90 + hsh(i, 32) * 200, y = 560 - ((t * (1500 + hsh(i, 33) * 1500) + hsh(i, 34) * 1500) % 1500); ctx.fillStyle = `rgba(255,255,255,${.22 + hsh(i, 35) * .3})`; ctx.fillRect(x, y, 2 + hsh(i, 36) * 3, l); } ctx.restore();
  const z = 620, lle = 1 - preS(t, T.tunel, T.tunel + .7), y = k => 22 + Math.sin(e * 1.9 + k * 1.3) * 9 + lle * (190 + 90 * k), B = { sombra: false, borde: [{ col: [255, 252, 240], a: .8, lado: 'arriba', fuera: true }, { col: [240, 240, 255], a: .5, lado: 'der', fuera: true }] };
  brusca12SK(put, t, -238, z, { ...B, y: y(2) - 4, dir: 1, anim: 'masticar' });
  /* «¿Peligro?» no le quita el sueño. Con el «No.», asiente. Y entonces se le para la cara */
  const S = al ? { anim: 'caeAlarma' } : n === 'tarda' ? { anim: 'cae12', i: t < F.noE + .16 ? 4 : t < F.noE + .24 ? 5 : 0, expr: t < F.noE + .24 ? undefined : 'punto' } : { anim: 'cae12', expr: preEn(t, F.aviso, F.avisoE) ? 'arriba' : undefined };
  preSkiSK(put, t, -24, z, null, { ...B, y: y(0) + (al ? 5 * Math.sin(t * 40) * Math.exp(-(t - F.comoqueno) * 3) : 0), dir: 1, ...S });
  pliego12SK(put, t, 176, z, { ...B, y: y(1), dir: -1, anim: al ? 'asustado' : 'reposo' });
  huePelusaSK(put, t, -130, z - 30, { anim: 'flota', y: 168 + Math.sin(e * 1.3) * 12 });
  flush(); lightsComp(1); /* la tarde, que sube desde el fondo */ const u = preS(t, F.END - 1.0, F.END); if (u > 0) { const p = [0, -29]; ctx.save(); ctx.globalCompositeOperation = 'screen'; const r = 60 + 1500 * u * u, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, 'rgba(255,244,206,1)'); g.addColorStop(.5, 'rgba(255,214,130,.85)'); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(-SW, -SW, 2 * SW, 2 * SW); ctx.restore(); fadeTo('#fff0c8', preS(t, F.END - .4, F.END)); } }
function scenePrestadaSK(t) { const P = prePlanoSK(t, prePrePlanosSK(), SKPRE.END); if (P.n === 'dentro') utlCajaPintaSK(t); else if (P.n === 'vaho') utlVahoPintaSK(t, { t0: PRE_T_SK.vaho - .02 }); else if (typeof P.A === 'string') preAlmacenSK(t, P); else preTunelSK(t, P); preLadoSK(P); }

/* =====================================================================
   2 · OTRA VEZ (SKOTR)
   ===================================================================== */
/* bocaA: cuándo empieza Don Sosiego a abrir la boca · paso, borde: SKI echa a andar y llega al filo · plaf: la cara en el suelo · alza: se levanta, detrás del olor */
const PRE_O_SK = { get bocaA() { return SKOTR.entra + 1.9; }, get paso() { return SKOTR.espera + 3.1; }, get plaf() { return SKOTR.cae + .3; }, get alza() { return SKOTR.huele + 1.9; }, xEspera: -150, xBorde: -82 };
/* lo que dura una pisada de SKI: la música las clava, y el dibujo empieza el paso en el mismo instante */
const prePieSK = () => (SKI.ANIM.tres4.andar || []).length / 2 * (SKI.ANIM_T.tres4.andar || .11);
const preVelSK = () => pasoSK('ski', 'andar', 1) || 100, preVelBSK = () => pasoSK('brusca', 'andar', 1) || 90, preVelPSK = () => pasoSK('pliego', 'andar', 1) || 60;
function preOtrPlanosSK() { const O = SKOTR, T = PRE_O_SK; return [
  [O.A, 'concha', [30, 2600, .37, -968, 34, -420, -330]], [O.depie - 2.1, 'depie', 'fuera.depie'], [O.depie + 2.05, 'incomodos', [40, 1000, 4.5, -92, 50, 200, -110]], [O.letrero - .1, 'lee', 'fuera.puerta'], [O.letrero + 1.1, 'letrero', null], [O.relajado - .15, 'relajado', 'fuera.puertaMedio'],
  [O.entra - .05, 'entra', 'zaguan.entra'], [O.cui - .1, 'cui', null], [O.espera - .1, 'espera', [-240, 720, 3, -118, 40, 0, -130]], [T.paso - .1, 'escalon', [-40, 720, 3.3, -78, 50, 0, -120]],
  [O.delantal - .1, 'delantal', [188, 760, 8.6, -58, 0, 60, -40]], [O.reconoce - .05, 'reconoce', null, { lado: 'arriba' }], [O.otraS - .12, 'otra', [2, 720, 4.6, -58, 40, 0, -100]], [O.masalto - .12, 'masalto', [84, 730, 3.1, -112, 60, 0, -90], { lado: 'arriba' }],
  [O.huele - .1, 'huele', [2, 720, 4.6, -58, 40, 0, -100]], [T.alza - .05, 'alza', [150, 740, 2.1, -150, 60, 0, -130]], [O.cena - .1, 'cena', [112, 750, 4.2, -134, 0, 0, -130]], [O.humedad - .12, 'humedad', [44, 740, 2.9, -90, 80, 0, -110], { lado: 'arriba' }],
  [O.nodoyfe - .12, 'fe', [-110, 720, 4.6, -74, 40, 0, -110]], [O.conversacion - .12, 'conversa', [-44, 720, 4.1, -92, 40, 0, -120]], [O.conversacionE + .1, 'pasan', 'zaguan.general']]; }
/* una bandada de tres o cuatro, muy lejos: lo único que tiene algo de prisa en todo el prado */
function preAvesSK(put_, t, t0) { const e = t - t0; if (e < 0) return; put_(6000, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const s = Math.max(1, Math.round(H / 240)); ctx.fillStyle = '#5a3c4c'; for (let i = 0; i < 5; i++) { const x = W * (.03 + .062 * e) - i * W * .021 - (i === 4 ? W * .03 : 0), y = H * (.36 - .012 * e) + (i % 2 ? 1 : -1) * i * H * .011 + Math.sin(e * 1.3 + i) * H * .004, f = Math.floor(e * 5 + i * 1.7) % 4, al = [-2, -1, 1, -1][f]; for (let k = -3; k <= 3; k++) { const d = Math.abs(k), yy = Math.round(al * d / 2); ctx.fillRect(Math.round(x / s) * s + k * s, Math.round(y / s) * s + yy * s, s, d ? s : 2 * s); } } ctx.restore(); T0(); }); }
/* fuera: la primera caída de la serie que acaba de pie */
function preFueraSK(t, P) { const O = SKOTR, n = P.n; camSet(typeof P.A === 'string' ? psdCamSK(P.A) : casCamSK(P.A)); psdFueraSK(put, t, { abre: n === 'relajado' ? preU(t, O.relajadoE - .2, O.relajadoE + 1) : 0, cerca: false, humo: 1, items: (p_, tt, D) => { const S = D.sitios;
  if (n === 'concha') { preAvesSK(p_, t, O.A + .4); const z = 1500, c = D.camino ? D.camino(z) : 0, x0 = typeof c === 'number' ? c : 0; preSkiSK(p_, t, x0 - 10, z, D, { anim: 'reposo', vista: 'espalda', i: 0, cara: false }); brusca12SK(p_, t, x0 - 170, z + 30, { ...D.opcSK(x0 - 170, z + 30), dir: 1, anim: 'masticar', pelusa: { anim: 'monta' } }); pliego12SK(p_, t, x0 + 110, z + 10, { ...D.opcSK(x0 + 110, z + 10), dir: -1, anim: 'reposo' }); return; }
  if (n === 'depie' || n === 'incomodos') { /* los tres, encogidos, esperan el golpe */ const [x, z] = S.ski, ab = O.depie; let o = t < ab - 1 ? { anim: 'agachado', i: 0, expr: 'dolor' } : t < ab - .5 ? { anim: 'agachado', i: 0, expr: 'lado' } : t < ab ? { anim: 'reposo', i: 0, expr: 'neutro' } : t < ab + 2.05 ? { anim: 'palpa', t0: ab } : { /* se miran, y miran a otro lado: nadie va a decir nada */ anim: 'reposo', expr: t < ab + 2.75 ? 'lado' : 'neutro' }; if (o.expr === undefined) delete o.expr;
    preSkiSK(p_, t, x, z, D, { dir: 1, ...o }); const [bx, bz] = S.brusca; brusca12SK(p_, t, bx, bz, { ...D.opcSK(bx, bz), dir: 1, anim: t > ab + 1 && t < ab + 2.6 ? 'mirar' : 'masticar', pelusa: { anim: 'monta' } }); const [px, pz] = S.pliego; pliego12SK(p_, t, px, pz, { ...D.opcSK(px, pz), dir: -1, anim: t < ab - .3 ? 'cerrado' : t < ab + .5 ? 'asustado' : 'reposo', ...(t > ab + 2.75 ? { dir: 1 } : {}) }); return; }
  const [x, z] = S.ante, [bx, bz] = S.anteB, [px, pz] = S.anteP, o = n === 'lee' ? { anim: 'leeLetrero' } : t < O.relajado ? { anim: 'leeLetrero', i: 3 } : { anim: 'reposo' };
  preSkiSK(p_, t, x, z, D, { dir: 1, ...o }); brusca12SK(p_, t, bx, bz, { ...D.opcSK(bx, bz), dir: 1, anim: n === 'lee' ? 'mirar' : 'masticar', pelusa: { anim: 'monta' } }); pliego12SK(p_, t, px, pz, { ...D.opcSK(px, pz), dir: -1, anim: 'reposo' }); } });
  if (n === 'concha') fadeTo('#fff0c8', 1 - preS(t, O.A, O.A + .7)); }
/* el olor de la olla: una cinta de vapor que viene del comedor haciendo eses y le busca la nariz. Un dibujo, no humo de verdad: dos tonos y el borde en escalones */
function preOlorSK(put_, t, a, x0, y0, x1, y1, z) { const u = preS(t, a, a + 1.7); if (u <= 0) return; put_(z, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const s = Math.max(2, Math.round(2.6 * PS(z) * U)), n = Math.min(260, Math.ceil(Math.abs(x1 - x0) / 2.6)); for (let h = 0; h < 2; h++) { ctx.fillStyle = h ? '#fffaf0' : '#ffe7b0'; for (let i = 0; i < n; i++) { const v = i / n; if (v > u) break; const am = 17 * (1 - v * .7), x = lerp(x0, x1, v), y = lerp(y0, y1, v) + Math.sin(v * 17 - t * 2.4) * am + Math.sin(v * 41 - t * 3.1) * am * .22, g = (h ? 2.4 : 7) * (.6 + .4 * Math.sin(v * 9 - t * 1.7)) * (1 - v * .6) + (h ? .2 : 1), p = toPx(PJ(x, -y, z)); ctx.globalAlpha = (h ? .72 : .5) * clamp(v * 7) * clamp((u - v) * 12 + .1) * (i % 23 === 7 && !h ? .4 : 1); const k = Math.max(1, Math.round(g)); ctx.fillRect(Math.round(p[0] / s) * s, Math.round(p[1] / s) * s - Math.round(k / 2) * s, s, k * s); } } ctx.restore(); T0(); }); }
/* dentro: quién está dónde, en cada momento */
function preDentroSK(t, P) { const O = SKOTR, T = PRE_O_SK, n = P.n;
  let A = P.A; if (n === 'delantal') { /* la mirada sube por el delantal */ const u = preS(t, P.a + 1.15, P.a + 2.55); A = [188 - 4 * u, 760, 8.6 - 3.5 * u, -58 - 74 * u, 0, 60, -40]; } camSet(typeof A === 'string' ? psdCamSK(A) : casCamSK(A));
  psdZaguanSK(put, t, { silla: false, items: (p_, tt, D) => {
    /* Don Sosiego, en su butaca: abre la boca, y sigue en ello */ hspSosiegoSK(p_, t, -236, 900, { ...D.opcSK(-236, 900), y: -24, ...(t < T.bocaA ? { anim: 'sentado' } : t < O.cae + 4 ? { anim: 'abreBoca', t0: T.bocaA } : { anim: 'sigueEnEllo' }) });
    /* SKI */ const z = 720; { let x = T.xEspera, o = { anim: 'reposo' }, v = preVelSK(); const xf = -12, xs = 8, llega = T.xEspera - v * (O.entra + 2.6 - t);
      if (n === 'entra') { if (llega < T.xEspera) { x = llega; o = { anim: 'andar', t0: O.entra + 2.6 - 20 * prePieSK() }; } else o = { anim: 'reposo', dir: t > T.bocaA + .6 ? -1 : 1 }; }
      else if (n === 'espera') o = { anim: 'esperaS', t0: P.a, dir: -1 };
      else if (n === 'escalon' && t < O.cae) { x = Math.min(T.xBorde, T.xEspera + v * Math.max(0, t - T.paso)); o = x < T.xBorde ? { anim: t < T.paso ? 'reposo' : 'andar', t0: T.paso } : { anim: 'reposo', dir: 1, expr: 'lado' }; }
      else if (n === 'escalon') { /* seis cuadros: el pie que no encuentra suelo, el aspaviento, y de cara: 42 cm más allá y 24 más abajo */ const i = Math.min(5, Math.floor((t - O.cae) / .075)), k = [0, 0, .3, .7, 1, 1][i]; x = T.xBorde + 42 * k; o = { anim: 'tropiezo', i, y: 24 * (1 - k) }; }
      else if (t < T.alza) { x = xf; o = n === 'huele' && t > O.huele + .75 ? { anim: 'huele', suelo12: 1, t0: O.huele + .75 } : n === 'huele' ? { anim: 'enElSuelo', i: 7, expr: 'neutro', k9: preEn(t, O.huele + .2, O.huele + .6) ? { boca: 1 } : {} } : n === 'masalto' && preEn(t, O.masaltoE - .75, O.masaltoE + .05) ? { anim: 'tripas', i: 8 * (t > O.masaltoE - .2) } : { anim: 'enElSuelo' }; }
      else if (n === 'alza') { /* se levanta con los ojos cerrados y anda hacia la olla */ const a = T.alza + .5, m = (xs - xf) / v; x = xf + v * clamp(t - a, 0, m); o = t < T.alza + .22 ? { anim: 'levantarse', i: 1, expr: 'parpadeo' } : t < a ? { anim: 'levantarse', i: 2, expr: 'parpadeo' } : t < a + m ? { anim: 'andar', expr: 'parpadeo' } : { anim: 'huele', t0: a + m }; }
      else if (n === 'cena') { x = xs; o = { anim: 'huele', t0: T.alza }; if (t > O.cena + 1.2) o = { anim: 'reposo' }; }
      else if (n === 'humedad') { x = xs; o = { anim: preEn(t, O.humedad + .25, O.humedadE) ? 'finge' : 'reposo', t0: O.humedad + .25 }; }
      else if (n === 'fe') { x = xs; o = { anim: 'reposo' }; }
      else if (n === 'conversa') { x = xs; o = { anim: 'reposo', dir: -1, expr: t > O.conversacion + 1.5 ? 'sarcasmo' : 'lado' }; }
      else if (n === 'pasan') { x = xs + v * Math.max(0, t - P.a - .75); o = { anim: x > xs ? 'andar' : 'reposo' }; }
      if (o.expr === undefined) delete o.expr; if (n !== 'delantal') preSkiSK(p_, t, x, z, D, { dir: 1, ...o }); }
    /* Brusca y Pliego se quedan arriba, que tienen ojos */ { const v = preVelBSK(), vp = preVelPSK(), en = n === 'entra', junto = en || n === 'cui' || n === 'espera' || n === 'escalon', bz = 780, pz = 700; let bx = -392, px = -318;
      if (en) { bx = Math.min(bx, bx - v * (O.entra + 2.7 - t)); px = Math.min(px, px - vp * (O.entra + 3.1 - t)); } else if (!junto) { bx = -330; px = -104; if (n === 'pasan') { bx += v * Math.max(0, t - P.a - 1.05); } }
      brusca12SK(p_, t, bx, bz, { ...D.opcSK(bx, bz), dir: 1, anim: (en && bx < -392) || bx > -330 ? 'andar' : n === 'espera' ? 'mirar' : 'masticar', pelusa: { anim: 'monta' } });
      pliego12SK(p_, t, px, pz, { ...D.opcSK(px, pz), dir: 1, anim: en && px < -318 ? 'andar' : preHablaSK('pliego', t) ? 'hablar' : 'reposo' }); }
    /* Doña Calma: llega sin prisa, resbalando; lo primero que se ve de ella es el delantal */ if (t > O.delantal - .12) { const vC = 24, l0 = O.delantal + 1.3, va = O.conversacion + 1.15, x = t < l0 ? 190 + vC * (l0 - t) : t < va ? 190 : 190 + vC * (t - va), zc = 760, mueve = t < l0 || t >= va; calmaSK(p_, t, x, zc, { ...D.opcSK(x, zc), dir: t >= va ? 1 : -1, anim: mueve ? 'desliza' : preHablaSK('calma', t) ? 'habla' : 'dePie' }); }
    if (n === 'huele' || n === 'alza' || n === 'cena') preOlorSK(p_, t, O.huele + .1, 560, 96, n === 'huele' ? 6 : n === 'cena' ? 44 : 40, n === 'huele' ? 66 : 112, 800);
    preSaltaSK(p_, t, T.plaf, 24, 3, 690, { n: 24, v: 200, abre: 3, col: ['#e8c8a0', '#c08a60', '#fff0d0'], suelo: 0 }); } });
  if (n === 'escalon') { preOnoSK('¡PLAF!', t, T.plaf, 34, 62, 690, { k: 1.2 }); preSacudeSK(preGolpeSK(t, T.plaf, 1)); } }
function sceneOtraSK(t) { const P = prePlanoSK(t, preOtrPlanosSK(), SKOTR.END), n = P.n; if (n === 'letrero') utlLetreroPintaSK(t); else if (n === 'cui') { luzAmbSK('horneado'); hspSosiegoPpSK(t, { t0: PRE_O_SK.bocaA }); } else if (n === 'reconoce') calOtraVezPpSK(t, { t0: SKOTR.reconoce + .1, sube: 68 }); else if (P.i < 6) preFueraSK(t, P); else preDentroSK(t, P); preLadoSK(P); }

/* =====================================================================
   3 · LA CARGA Y LOS TIEMPOS
   ===================================================================== */
const prePlanosSK = t => t < SKOTR.A ? [prePrePlanosSK(), SKPRE.END] : [preOtrPlanosSK(), SKOTR.END];
/* dos cuadros de cada plano en la carga, para que el corte no se note */
function prePintaCargaSK(L, fn, fin) { const pos = POS, cam = { ...CAM }; POS = {}; try { L.forEach((P, i) => { const b = i + 1 < L.length ? L[i + 1][0] : fin; for (const t of [P[0] + .9 * (b - P[0]), P[0] + .02]) { luzEmpiezaSK(t); fn(t); luzCierraSK(t); } }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Buscando una cuchara…', () => { sk12HornoSK(SKPRE.A, ['caeSentado', 'tripas', 'enElSuelo', 'abreCaja', 'cogeCuchara', 'guardaCinto', 'cae12', 'caeAlarma'].map(anim => ({ anim }))); prePintaCargaSK(prePrePlanosSK(), scenePrestadaSK, SKPRE.END); }],
  ['Cayendo de pie…', () => { sk12HornoSK(SKOTR.A, ['palpa', 'leeLetrero', 'esperaS', 'tropiezo', 'huele', 'finge', 'andar', 'enElSuelo'].map(anim => ({ anim })).concat([{ anim: 'huele', suelo12: 1 }])); prePintaCargaSK(preOtrPlanosSK(), sceneOtraSK, SKOTR.END); }]);
/* para 65_musica.js: los instantes exactos de lo que se ve */
function preTiemposSK() { const F = SKPRE, O = SKOTR, T = PRE_T_SK, S = PRE_O_SK, pie = prePieSK(), pasos = []; for (let t = O.entra + 2.6; t > O.entra; t -= pie) pasos.unshift(+t.toFixed(3)); for (let t = S.paso + pie; t < O.cae - .05; t += pie) pasos.push(+t.toFixed(3));
  return { SKPRE: { sienta: T.sienta, tripas: F.tripas + .25, abre: F.abre + .5, coge: F.coge + .35, vaho: T.vaho + .05, frota: [T.vaho + .93, F.dealguien + .9], guarda: F.guarda + 1.2, cierra: T.clac, suelo: T.suelo }, SKOTR: { pasos, cae: S.plaf, huele: O.huele + .75, mira: O.reconoce + .1 } }; }
