/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · D30 · «Percha» (SKPCH) y «Este» (SKANT) · prefijo per / PER_
     scenePerchaSK(t)   16,8–52,13    el túnel, los tres CLAC, colgados entre abrigos, «Hace bueno.», y las perchas que se rompen
     sceneEsteSK(t)     52,13–115,83  la cola, el cartel, el número veintitrés, los desmayos, «Este.», el contrato y la gota que se arrepiente
     perTiemposSK()     los instantes finos para la música (claves de 65_musica.js y algunas más, comentadas)
     perNombrePlanoSK(t)   el nombre del plano (para las hojas de pruebas/per.js)
   Cada plano es una línea de su lista: [desde, nombre, encuadre, encuadre final | null, dónde va el bocadillo].
   Encuadre (el de antCamSK): [x, z, ps (unidades por cm; el cuadro mide 1000 de alto), y que se centra (−alto), a qué altura, z y y de la cámara]. null: un inserto o un primer plano, a pantalla completa.
   ===================================================================== */
const perU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), perS = (t, a, b) => { const u = perU(t, a, b); return u * u * (3 - 2 * u); };
const perHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .5))) return true; return false; };
const perCaraSK = t => { for (const d of DLG) if (d.who === 'ski' && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .25) return d.face && d.face.expr; };
function perPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, lado] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, A, B, lado: lado || 'abajo', i, u: perU(t, a, b), e: t - a }; }
function perCamSK(P) { camSet(antCamSK(P.A, P.B || undefined, P.B ? P.u * P.u * (3 - 2 * P.u) : 0)); }
/* la sacudida mueve el cuadro ya pintado, no la cámara: así el decorado quieto sigue guardado y el golpe no cuesta un tirón */
function perSacudeSK(sac) { const d = Math.round(sac * U); if (!d || typeof ctx.getImageData !== 'function') return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(ctx.canvas, 0, d); ctx.restore(); T0(); }
/* el bocadillo: arriba si lo que importa está en la mitad de abajo, y al revés */
function perLadoSK(P) { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'brusca', 'condesa', 'gasa', 'dobladillo', 'baron', 'popelin', 'popelin2', 'salon']) POS[w] = y; }
/* la sacudida de un golpe en t0 */
const perGolpeSK = (t, t0, k) => { const a = t - t0; return a >= 0 && a < .4 ? Math.sin(a * 62) * 14 * k * Math.pow(1 - a / .4, 2) : 0; };
/* los actores, con la luz del decorado D */
function perSkiSK(D, t, x, z, o = {}) { const q = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...o }; if (q.expr === undefined) q.expr = perCaraSK(t); if (!q.expr) delete q.expr; const R = ski11SK(put, t, x, z, q); if (o.cara !== false) luzCaraSK(R, t, { k: o.caraK ?? .45 }); return R; }
const perBruSK = (D, t, x, z, o = {}) => brusca11SK(put, t, x, z, { ...D.opcSK(x, z), ...o }), perPliSK = (D, t, x, z, o = {}) => pliego11SK(put, t, x, z, { ...D.opcSK(x, z), ...o });
const perNobSK = (D, t, q, x, z, o = {}) => nobPoneSK(put, t, q, x, z, { ...D.opcSK(x, z), ...o }), perDamSK = (D, t, q, x, z, o = {}) => damPoneSK(put, t, q, x, z, { ...D.opcSK(x, z), ...o });
/* una onomatopeya en letra de píxel, en un punto del mundo */
function perOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur || z - CAM.z < 15) return; if (LUZ_SK.on && !o.ya) return void luzBrillaSK(() => perOnoSK(s, t, t0, x, h, z, { ...o, ya: 1 })); const p = toPx(PJ(x, -(h + a * (o.sube ?? 14)), z)), px = Math.max(1, Math.round(H / 180 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 14)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px; if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#2a1210'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#ffe9bc'); }
  ctx.restore(); T0(); }
/* motas de píxel que saltan de un golpe: astillas, polvo. n, col [colores], v (cm/s) */
function perSaltaSK(t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur) return; put(z, () => { const e = (o.cm ?? 2.6) * PS(z) * U, y0 = o.suelo ?? -1e9; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < (o.n ?? 8); i++) { const an = (hsh(i, 41 + (o.sem || 0)) - .5) * (o.abre ?? 2.6), v = (o.v ?? 120) * (.5 + hsh(i, 43)), X = x + Math.sin(an) * v * a, Y = Math.max(y0, h + Math.cos(an) * v * a - (o.g ?? 300) * a * a), p = toPx(PJ(X, -Y, z)); ctx.globalAlpha = clamp((dur - a) / .2) * (o.a ?? 1); ctx.fillStyle = o.col[i % o.col.length]; const s = Math.max(1, Math.round(e * (hsh(i, 47) > .6 ? 1.6 : 1))); ctx.fillRect(Math.round(p[0] - s / 2), Math.round(p[1] - s / 2), s, s); } ctx.restore(); T0(); }); }

/* =====================================================================
   1 · «PERCHA» (SKPCH)
   ===================================================================== */
/* SKI se parte en rompe (y tarda un pelo en caer); Brusca y Pliego, después. pelusa: cuándo toca el visón. cruje: los quejidos de la percha. ensaya: Grímr va a hablar y se lo piensa, dos veces */
const PER_T_SK = { get rompe() { const r = SKPCH.rompe; return [r + .92, r, r + .66]; }, cuelga: .16, get pelusa() { return SKPCH.cuelgan + 3.15; }, get cruje() { const p = SKPCH.porfavor; return [p + .25, p + 1.15, p + 2.05]; }, get ensaya() { return [SKPCH.bueno - 1.8, SKPCH.bueno - .95]; } };
function perPchPlanosSK() { const P = SKPCH; return [
  [P.A, 'caen', [-10, 620, 1.95, -66, 20, 0, -60], [-10, 620, 1.95, -66, -10, 0, -60]],
  [P.aviso - .14, 'aviso', [-120, 620, 3.1, -86, -30, 0, -60], [-120, 620, 3.25, -86, -30, 0, -60]],
  [P.suelo - .15, 'suelo', [0, 620, 1.95, -66, -50, 0, -60]],
  [P.agua - .15, 'agua', [0, 620, 2.25, -70, -50, 0, -60]],
  [P.percha - .1, 'percha', [0, 620, 1.75, -66, 30, 0, -60]],
  [P.clac1, 'clac1', [0, 700, 4.1, -190, 0, 0, -165]],
  [P.clac2, 'clac2', [-138, 700, 5, -206, 0, 0, -175]],
  [P.clac3, 'clac3', [150, 700, 4.4, -200, 0, 0, -170]],
  [P.cuelgan, 'cuelgan', [0, 700, 2.05, -165, 0, 0, -150]],
  [P.cuelgan + 2.2, 'vison', [205, 640, 4.7, -214, 0, 0, -190]],
  [P.prenda - .14, 'prenda', [-118, 700, 4.9, -186, 0, 0, -175]],
  [P.planchado - .14, 'planchado', [-62, 700, 3.9, -172, 0, 0, -165]],
  [P.balancea, 'mecen', [10, 700, 3, -172, 0, 0, -80]],
  [P.bueno - 2.1, 'ensaya', [66, 700, 5.1, -188, 0, 0, -170]],
  [P.bueno - .14, 'bueno', [72, 700, 3.8, -172, 0, 0, -165]],
  [P.bien - .14, 'bien', [0, 700, 1.75, -100, 20, 0, -300]],
  [P.gracias - .14, 'gracias', [-70, 700, 4.3, -178, 0, 0, -170]],
  [P.peligro - .14, 'peligro', [0, 700, 4.4, -178, 0, 0, -165]],
  [P.porfavor - .12, 'cruje', [0, 700, 7.5, -267, 34, 0, -232], null, 'arriba'],
  [P.ojos - .1, 'ojos', [0, 700, 4.7, -196, 0, 0, -170]],
  [P.asi - .12, 'asi', [0, 700, 3.15, -170, 0, 0, -160]]]; }
/* --- el túnel: cada uno a lo suyo (SKI cuenta botones, Brusca mastica, Pliego hace cuentas). A cada pregunta, los tres se preparan --- */
function perTunelSK(t, P) { const N = SKPCH, e = t - N.A, n = P.n; const c = antCamSK(P.A, P.B || undefined, P.u); camSet(c); lightsBegin(); T0();
  tunelMundosSK(t, N.A - .6, { dur: 20, vel: .9, cy: .46 }); T0();
  if (n === 'percha') perGanchoSK(t, 0);
  ctx.save(); for (let i = 0; i < 30; i++) { const x = (hsh(i, 31) - .5) * SW, l = 90 + hsh(i, 32) * 200, y = 560 - ((t * (1500 + hsh(i, 33) * 1500) + hsh(i, 34) * 1500) % 1500); ctx.fillStyle = `rgba(255,255,255,${.25 + hsh(i, 35) * .35})`; ctx.fillRect(x, y, 2 + hsh(i, 36) * 3, l); } ctx.restore();
  const z = 620, y = k => 18 + Math.sin(e * 1.9 + k * 1.1) * 8, B = { sombra: false, borde: [{ col: [255, 252, 240], a: .8, lado: 'arriba', fuera: true }, { col: [240, 240, 255], a: .5, lado: 'der', fuera: true }] };
  /* las tres posturas: el suelo (rodillas dobladas) y el agua (se aguanta la respiración). Con cada «No.» se enderezan */
  const suelo = n === 'suelo' && t > N.suelo + .32 && t < N.no + .3, agua = n === 'agua' && t > N.agua + .28, que = n === 'percha' && t > N.percha + .5;
  const S = n === 'caen' ? { anim: 'cuentaBotones' } : n === 'aviso' ? (t < N.aviso + .3 ? { anim: 'cuentaBotones', i: 2 } : { anim: 'miraArriba' }) : suelo ? { anim: 'agachado', i: 0 } : agua ? { anim: 'sinAire' } : que ? { anim: 'mirarCapa', i: 3 } : { anim: 'caeFila', expr: 'neutro' };
  ski11SK(put, t, -205, z, { ...skiEstadoSK(t), ...B, y: y(0), dir: 1, ...S });
  brusca11SK(put, t, -10, z, { ...B, y: y(1), dir: 1, anim: suelo ? 'agachada' : agua ? 'cierraOjos' : que ? 'mirar' : n === 'aviso' && t > N.aviso + .3 ? 'quieta' : 'masticar' });
  pliego11SK(put, t, 190, z, { ...B, y: y(2), dir: que ? -1 : 1, anim: suelo ? 'asustado' : agua ? 'cerrado' : n === 'caen' ? 'cuentas' : 'reposo' });
  pelusa11SK(put, t, 78, z - 30, { anim: 'flota', y: 150 + Math.sin(e * 1.3) * 12 });
  flush(); if (n === 'percha') perGanchoSK(t, 1); lightsComp(1); }
/* del punto de fuga sale un gancho (que es también un signo de interrogación), y se los traga a los tres. capa 0: por detrás; 1: ya por delante, y todo negro */
function perGanchoSK(t, capa) { const N = SKPCH, a = N.percha + .1, b = N.clac1 - .12, u = perU(t, a, b); if (u <= 0) return; const del = u > .8; if (del !== !!capa) return; const e = t - N.A + .6, r = 7 * Math.pow(95, Math.pow(u, 1.45)), cx = W / 2 + Math.sin(e * 1.3) * W * .03, cy = H * .46 + Math.cos(e * 1.1) * H * .03, px = Math.max(1, Math.round(H / 240 * Math.min(4, .8 + r / 90)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, cy + r * .1); ctx.rotate(.25 * Math.sin(u * 5) * (1 - u)); const s = r * H / 720, F = (x, y, w, h) => ctx.fillRect(Math.round(x / px) * px, Math.round(y / px) * px, Math.max(px, Math.round(w / px) * px), Math.max(px, Math.round(h / px) * px));
  for (const [col, g] of [['rgba(255,240,206,.9)', 1.5], ['rgb(38,20,24)', 1]]) { ctx.fillStyle = col; const w = s * .2 * g; /* el gancho: tres cuartos de arco, el cuello, y los hombros */ for (let k = 0; k <= 40; k++) { const an = -Math.PI * 1.02 + k / 40 * Math.PI * 1.52; F(Math.cos(an) * s * .5 - w / 2, -s * .95 + Math.sin(an) * s * .5 - w / 2, w, w); } F(-w / 2, -s * .5, w, s * .5); for (let k = 0; k <= 60; k++) { const q = k / 60 * 2 - 1; F(q * s * 1.7 - w / 2, s * (.02 + q * q * .62) - w / 2, w * 1.1, w * 1.25); } }
  ctx.restore(); T0(); const ne = perU(t, b - .14, b); if (ne > 0) fadeTo('rgb(14,8,12)', ne); }
/* --- colgados --- */
/* el balanceo de cada uno (0 Pliego, 1 SKI, 2 Brusca): mucho al caer en la percha, y luego poco. Los ángulos de la percha casan con el cuerpo */
function perColgadosSK(t, D0) { const N = SKPCH, c = [N.clac2, N.clac1, N.clac3], gr = Math.PI / 180, bal = i => .38 + 1.25 * Math.exp(-Math.max(0, t - c[i]) * 1.1) + .32 * perS(t, N.balancea - .2, N.balancea + 1) * (1 - perS(t, N.ojos - .6, N.ojos)); const b = [0, 1, 2].map(bal);
  const e = c.map(q => t - q), s = [b[0] * 6 * Math.sin(e[0] * 6.283 / 2 + 2), 0, b[2] * 7 * Math.sin(e[2] * 6.283 / 2.3 + .8)]; let as = Math.min(9.6, b[1] * 7) * Math.sin(e[1] * 6.283 / 2.6 + 1.2); if (t > N.ojos) as *= 1 - .8 * perS(t, N.ojos, N.ojos + .5);
  return { bal: b, t0: c, as, ang: [-s[0] / 55, as * gr, -s[2] / 55] }; }
/* la grieta de la percha de SKI: n 0…3 dientes, y se abre */
function perGrietaSK(t, D, g) { const T = PER_T_SK, n = T.cruje.filter(q => t >= q).length; if (!n || t >= T.rompe[1]) return; put(698.4, () => { const [x, a] = g, e = Math.max(1, Math.round(2 * PS(700) * U)), p = toPx(PJ(x - 2, -(a + 7), 700)), L = [[-1, -3], [0, -2], [-1, -1], [0, 0], [1, 1], [0, 2], [1, 3]]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [k, [i, j]] of L.slice(0, 1 + n * 2).entries()) { ctx.fillStyle = 'rgb(52,24,18)'; ctx.fillRect(Math.round(p[0]) + i * e, Math.round(p[1]) + j * e, e, e); if (n > 1 && k % 2) { ctx.fillStyle = 'rgb(255,226,164)'; ctx.fillRect(Math.round(p[0]) + (i + 1) * e, Math.round(p[1]) + j * e, e, e); } } ctx.restore(); T0(); }); }
function scenePerchaSK(t) { perAdelantaSK(t); perPchPintaSK(t); }
function perPchPintaSK(t) { const N = SKPCH, P = perPlanoSK(t, perPchPlanosSK(), N.END), n = P.n, T = PER_T_SK; perLadoSK(P); if (P.i < 5) { perTunelSK(t, P); perLadoSK(P); return; }
  let sac = 0; if (n === 'clac1') sac = perGolpeSK(t, N.clac1, 2.2); if (n === 'clac2') sac = perGolpeSK(t, N.clac2, 1.5); if (n === 'clac3') sac = perGolpeSK(t, N.clac3, 1.8); if (n === 'asi') for (const [i, k] of [[1, 1.4], [2, 1], [0, .8]]) sac += perGolpeSK(t, T.rompe[i], k); if (n === 'cruje') for (const q of T.cruje) sac += perGolpeSK(t, q, .5); perCamSK(P);
  const C = perColgadosSK(t), rota = T.rompe.map(r => t >= r ? t - r : -1), osc = t < N.cuelgan, vk = osc ? (t < N.clac2 ? .16 : t < N.clac3 ? .26 : .4) * (.35 + .65 * perS(P.e, 0, .22)) : undefined;
  antPerchaSK(put, t, { ang: C.ang, rota, ...(vk !== undefined ? { velaK: vk } : {}), items: (Q, tt, D) => { const g = i => D.gancho(i, C.ang[i]), z = D.sitios.ski.z;
    /* a oscuras, un contraluz tenue: si no, no se sabe quién es */ if (osc) luzFocoSK([-150, 0, 152][n === 'clac2' ? 0 : n === 'clac1' ? 1 : 2], 190, z - 30, 90, { col: [255, 206, 150], k: .34 * perS(P.e, 0, .12), aire: 0 });
    const cae = i => t - T.rompe[i] - (i === 1 ? T.cuelga : .1), hay = i => t >= C.t0[i];
    /* SKI */ if (hay(1)) { const [x, a] = g(1), f = cae(1); if (rota[1] < 0) perSkiSK(D, t, x, z, { anim: n === 'ojos' || n === 'asi' ? 'colgadoOjos' : 'colgado', y: a, ang: C.as, dir: n === 'planchado' || n === 'gracias' ? -1 : 1, expr: n.startsWith('clac') ? 'alarma' : n === 'cruje' || n === 'ensaya' ? 'neutro' : perCaraSK(t) }); else if (f < .75) perSkiSK(D, t, x, z, { anim: 'caePercha', i: f < -.06 ? 0 : f < .02 ? 1 : 2 + Math.floor(f / .07) % 4, y: a - 164 - (f > 0 ? 620 * f * f : 0), sombra: false, expr: 'alarma' }); }
    /* Pliego */ if (hay(0)) { const [x, a] = g(0), f = cae(0); if (rota[0] < 0) perPliSK(D, t, x, z, { anim: 'cuelga', y: a, t0: C.t0[0], bal: C.bal[0], dir: 1 }); else perPliSK(D, t, x, z, { anim: 'asustado', y: a - 60 - (f > 0 ? 620 * f * f : 0), sombra: false, dir: 1 }); }
    /* Brusca */ if (hay(2)) { const [x, a] = g(2), f = cae(2); if (rota[2] < 0) perBruSK(D, t, x, z, { anim: 'cuelga', y: a, t0: C.t0[2], bal: C.bal[2], dir: n === 'asi' || n === 'gracias' || n === 'bueno' ? -1 : 1 }); else perBruSK(D, t, x, z, { anim: 'quieta', y: a - 117 - (f > 0 ? 620 * f * f : 0), sombra: false, dir: -1 }); }
    /* la pelusa: baja sin prisa y se posa en el visón */ if (t >= N.cuelgan) { const [x, a, zz] = D.vison; if (t < T.pelusa) pelusa11SK(put, t, x, zz - 8, { anim: 'posa', t0: T.pelusa - 3.6, dur: 3.6, desde: 105, y: a }); else pelusa11SK(put, t, x, zz - 8, { anim: t < T.pelusa + .3 ? 'posa' : 'trono', t0: T.pelusa - 3.6, dur: 3.6, y: a }); }
    perGrietaSK(t, D, g(1)); for (const q of T.cruje) perSaltaSK(t, q, 0, 243, 697, { n: 5, col: ['#f0c884', '#c08a4c'], v: 50, g: 260, dur: .8, cm: 1.6, sem: Math.round(q * 7) % 9 });
    T.rompe.forEach((r, i) => perSaltaSK(t, r, D.perchas[i], 240, 697, { n: 10, col: ['#f0c884', '#c08a4c', '#fff0c8'], v: 130, dur: .7, sem: i }));
    /* Grímr ensaya: las runas se encienden, y se apagan sin decir nada. Dos veces */ if (n === 'ensaya' || n === 'mecen') for (const q of T.ensaya) { const k = perS(t, q, q + .16) * (1 - perS(t, q + .34, q + .5)); if (k > .02) { const [x, a] = g(1); luzFocoSK(x + 4, a - 50, z - 4, 34, { col: [255, 196, 110], k: 1.3 * k, aire: .5 * k, colAire: LUZ_COL_SK.ambar, color: .8, actor: 0 }); } } } });
  perSacudeSK(sac);
  /* los tres CLAC */ if (osc) { const i = n === 'clac1' ? 1 : n === 'clac2' ? 0 : 2; perOnoSK('¡CLAC!', t, P.a, [-150, 0, 152][i], [288, 268, 280][i], 690, { k: [2, 2.6, 2][i], rot: [.07, -.08, -.05][i], dur: .62 }); }
  /* lo que se ve de los dos amagos: unos puntos suspensivos ámbar, y nada */ if (n === 'ensaya') T.ensaya.forEach((q, i) => perOnoSK('...', t, q + .04, 60, 212 + i * 4, 690, { k: 3, rot: 0, dur: .62, sube: 8, col: '#ffc46a' }));
  if (n === 'asi') { perOnoSK('¡CRAC!', t, T.rompe[1], 0, 272, 690, { k: 2, dur: .55 }); perOnoSK('¡CRAC!', t, T.rompe[2], 152, 272, 690, { k: 1.6, rot: .07, dur: .5 }); perOnoSK('crac', t, T.rompe[0], -150, 272, 690, { k: 1.2, rot: -.05, dur: .4 }); }
  perLadoSK(P); }

/* =====================================================================
   2 · «ESTE» (SKANT). Vista de lado: la cola va de x −1220 (el último) a 1090 (el primero), z 830; la Condesa, en x 1360
   ===================================================================== */
const PER_Q_SK = [4, 1, 0, 10, 7, 6, 16, 13, 12, 22, 19, 18];   /* los caballeros (los mismos de nobColaSK) */
/* cae: SKI, Pliego y Brusca tocan el suelo. pisa: el bastón. desmayo: cuándo empieza a desmayarse cada uno (da en el suelo NOB_CAE_SK después): [puesto en la cola, t]. mira: los ojos de la Condesa. eleva: cuándo miran todos arriba, por la gota */
const PER_A_SK = { get cae() { const c = SKANT.cae + .5; return { ski: c, pliego: c + .42, brusca: c + .7 }; }, get pisa() { return SKANT.veintitres - .78; },
  get desmayo() { const a = SKANT.desmayo1, b = SKANT.desmayo3; return [[15, a + .05], [13, b - .1], [16, b + .25], [14, b + .62]]; }, get techo() { return SKANT.techo + .7; }, get sello() { return SKANT.firma + 2.3; }, get eleva() { return SKANT.ploc + 1.2; } };
function perAntPlanosSK() { const N = SKANT, A = PER_A_SK; return [
  [N.A, 'fila', [-20, 700, 2.6, -190, 0, 0, -190]],
  [N.cola + 1.9, 'perfectos', [-560, 830, 2.5, -112, 40, 0, -125], [-330, 830, 2.5, -112, 40, 0, -125]],
  [N.cartel - .1, 'cartel', null],
  [N.cae - .15, 'cae', [-1235, 830, 2.9, -128, 50, 0, -125]],
  [N.cae + 1.62, 'sacude', [-1262, 810, 4, -96, 40, 0, -110]],
  [N.veintitres - .14, 'veintitres', [-1340, 830, 3.3, -120, 30, 0, -120]],
  [N.llega - .15, 'anda', [-330, 760, 3, -105, 40, 0, -118], [-195, 760, 3, -105, 40, 0, -118]],
  [N.llega + 1.85, 'llega', [1270, 960, 2.7, -140, 40, 0, -120]],
  [N.muerto - .12, 'muerto', [1225, 860, 3.4, -118, 30, 0, -115]],
  [N.monoculo - .08, 'aliento', [660, 830, 3, -112, 40, 0, -120]],
  [N.monoculo + .6, 'monoculo', null],
  [N.marido - .12, 'marido', [1385, 1010, 4.5, -122, 30, 0, -115]],
  [N.deque - .14, 'deque', [1010, 780, 3.2, -100, 20, 0, -115]],
  [N.disgusto - .13, 'disgusto', [645, 740, 4.4, -100, 0, 0, -115]],
  [N.quedisgusto - .13, 'quedisgusto', [985, 760, 3.7, -95, 10, 0, -112]],
  [N.bolitas - .13, 'bolitas', [850, 720, 4.7, -88, 0, 0, -105]],
  [N.desmayo1 - .04, 'desmayo1', [430, 830, 2.9, -108, 40, 0, -120]],
  [N.naft - .12, 'naft', [1085, 770, 4.2, -98, 10, 0, -112]],
  [N.desmayo3 - .02, 'desmayo3', [375, 830, 2.5, -108, 40, 0, -120]],
  [N.desmayo3 + 1.95, 'alinea', [385, 960, 3, -104, 40, 0, -118]],
  [N.mira - .04, 'mira', null],
  [N.mira + 1.5, 'repasa', [1132, 760, 9, -52, 0, 0, -70]],
  [N.este - 1.1, 'este', null],
  [N.segura - .14, 'segura', [1068, 740, 4.3, -88, 0, 0, -100]],
  [N.raro - .14, 'raro', [1410, 1010, 4, -122, 20, 0, -115], [1405, 1010, 4.5, -124, 20, 0, -115]],
  [N.techo - .16, 'ojosArriba', null],
  [N.techo + 1.42, 'techo', [890, 800, 2.35, -112, 30, 0, -118]],
  [N.contrato - .12, 'redacta', [1010, 690, 5, -62, -60, 0, -80]],
  [N.contrato + 1.1, 'contrato', null],
  [N.deoro - .13, 'deoro', [1120, 770, 4.5, -98, 10, 0, -112]],
  [N.nacar - .13, 'nacar', [1372, 1010, 6, -122, 0, 0, -115]],
  [N.cumplo - .13, 'cumplo', [1075, 740, 3.8, -88, 10, 0, -105]],
  [N.firma - .1, 'firma', null],
  [N.firma + 2.1, 'miran', [905, 800, 2.7, -106, 40, 0, -118]],
  [N.ploc + .28, 'gota', null],
  [N.ploc + 1.1, 'disimulan', [660, 790, 3.4, -112, 30, 0, -120]],
  [N.vuelve - .03, 'gota2', null]]; }
/* dónde está SKI en cada plano, para quien le mira */
function perAntSkiSK(t) { const N = SKANT; if (t < N.llega - .15) return { x: -1318, z: 790 }; const v = perVelSK(); if (t < N.llega + 1.85) return { x: -300 + v * (t - N.llega + .15), z: 700, anda: true }; const fin = N.llega + 1.85 + 1.15; return t < fin ? { x: 1130 - v * (fin - t), z: 760, anda: true } : { x: 1130, z: 760 }; }
const perVelSK = () => SKI.AVANCE.tres4.tieso11 * SKI.cell / .12;
/* la cola: 22 en sus puestos. f(i, x) → opciones de cada uno (null: no se pinta) */
function perColaSK(D, t, f = () => ({}), o = {}) { const S = D.sitios.cola, s = perAntSkiSK(t), ha = o.hacia || [s.x, s.z], G = []; for (let i = 0; i < 22; i++) { const { x, z } = S[i], an = SW / 2 / PS(z) + 90; if (!o.todos && Math.abs(x - CAM.x) > an) continue; const e = f(i, x); if (!e) continue; G.push({ q: PER_Q_SK[(21 - i) % 12], traje: i === 19 ? 0 : (i * 5 + (i / 6 | 0)) % 6, x, z, dir: 1, sem: i, anim: 'fila', ...e }); } return nobGenteSK(put, t, G, { actor: (x, z) => D.opcSK(x, z), hacia: ha }); }
/* quién se ha desmayado ya: opciones, o undefined */
function perCaidoSK(i, t) { const q = PER_A_SK.desmayo.find(d => d[0] === i); return q && t >= q[1] ? { anim: 'desmaya', t0: q[1], luego: 'desmayado', dir: 1, z: PER_ZD_SK } : undefined; }
/* los que se van a desmayar están un paso por delante de la fila: si no, el cuerpo cae detrás del vecino y no se ve */
const PER_ZD_SK = 770;
const perEnParedSK = (i, t) => t >= SKANT.desmayo3 + 1.95 && PER_A_SK.desmayo.some(d => d[0] === i);
/* el bastón del último, en dos trozos */
function perBastonSK(t, t0, x, z) { if (t < t0) return; const a = t - t0; put(z, () => { const cm = 2.6, e = Math.max(1, Math.round(cm * PS(z) * U)); ctx.save(); for (const [d, l, m] of [[-1, 11, 0], [1, 9, 1]]) { const u = Math.min(1, a / .32), h = 30 * Math.sin(u * Math.PI), p = toPx(PJ(x + d * (8 + 20 * u), -h, z)), r = d * (.05 + (1 - u) * 5); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1] - e); ctx.rotate(r); ctx.fillStyle = '#2a1618'; ctx.fillRect(-l * e / 2 - e, -e, (l + 2) * e, 3 * e); ctx.fillStyle = '#8a4c30'; ctx.fillRect(-l * e / 2, 0, l * e, e); ctx.fillStyle = m ? '#f0c060' : '#c07a4a'; ctx.fillRect(m ? l * e / 2 - 2 * e : -l * e / 2, -(m ? 1 : 0) * e, 3 * e, (m ? 3 : 1) * e); } ctx.restore(); T0(); }); }
function sceneEsteSK(t) { perAdelantaSK(t); perAntPintaSK(t); }
/* los insertos y los primeros planos */
function perInsertoSK(t, P) { const N = SKANT, n = P.n, A = PER_A_SK; camSet(cEnc(0, 640, 1, 0, 0, 0, 0)); T0();
  if (n === 'cartel') uteCartelPintaSK(t); else if (n === 'monoculo') nobMonoculoPpSK(t, { t0: N.monoculo + .1 });
  else if (n === 'mira') damEstePpSK(t, { baja: perS(t, N.mira + .55, N.mira + 1.35) }); else if (n === 'este') damEstePpSK(t, { baja: 1 - perS(t, N.este - .75, N.este - .3) });
  else if (n === 'ojosArriba') nobTechoPpSK(t, { t0: A.techo - .5 }); else if (n === 'contrato') { uteFondoSK({ cual: 'salon', t }); uteContratoPintaSK({ t }); } else if (n === 'firma') uteFirmaPintaSK(t); else if (n === 'gota' || n === 'gota2') uteGotaPintaSK(t); }
function perAntPintaSK(t) { const N = SKANT, P = perPlanoSK(t, perAntPlanosSK(), N.END), n = P.n, A = PER_A_SK, F = A.cae; perLadoSK(P); if (!P.A) { perInsertoSK(t, P); perLadoSK(P); return; }
  let sac = 0; if (n === 'cae') sac = perGolpeSK(t, F.ski, 1.8) + perGolpeSK(t, F.pliego, .8) + perGolpeSK(t, F.brusca, 1); if (n === 'desmayo1' || n === 'desmayo3') for (const [, d] of A.desmayo) sac += perGolpeSK(t, d + NOB_CAE_SK, .7);
  if (n === 'repasa') { /* la mirada de la Condesa: la capa rota, las botas, el brazo negro. Del pecho para abajo */ const k = b11Keys([[0, 0], [.3, 0], [.85, 1], [1.05, 1], [1.5, 2]], P.e); P.A = P.A.slice(); P.A[3] = -(k < 1 ? lerp(43, 26, k) : lerp(26, 43, k - 1)); P.A[0] = k < 1 ? lerp(1108, 1130, k) : lerp(1130, 1138, k - 1); }
  perCamSK(P); const s = perAntSkiSK(t), ski = [s.x, s.z];
  antAntesalaSK(put, t, { ...(n === 'fila' ? { vista: 'fondo' } : {}), items: (Q, tt, D) => { const S = D.sitios, C = S.condesa, G = S.gasa;
    const condesa = (o = {}) => perDamSK(D, t, 'condesa', C.x, C.z, { y: C.y, dir: -1, sentada: true, ...o }), gasa = (o = {}) => perDamSK(D, t, 'gasa', G.x, G.z, { y: G.y, dir: -1, anim: 'dePie', ...o });
    const popes = (o = {}) => nobPopelinSK(put, t, (S.popelin.x + S.popelin2.x) / 2, S.popelin.z, { ...D.opcSK(S.popelin.x, S.popelin.z), sep: 104, ...o }), baron = (o = {}) => perNobSK(D, t, 'baron', S.baron.x, S.baron.z, { dir: 1, hacia: ski, ...o });
    const pliego = (o = {}) => perPliSK(D, t, S.pliego.x, S.pliego.z, { dir: 1, ...o }), brusca = (o = {}) => perBruSK(D, t, S.brusca.x + 20, S.brusca.z, { dir: 1, anim: 'masticar', ...o }), S0 = (o = {}) => perSkiSK(D, t, s.x, s.z, { dir: 1, anim: 'reposo', ...o });
    /* la cola en reposo, ya sin los desmayados */ const cola = (f = () => ({})) => perColaSK(D, t, (i, x) => perEnParedSK(i, t) ? null : perCaidoSK(i, t) || { ...f(i, x), ...(n.startsWith('desmayo') && A.desmayo.some(d => d[0] === i) ? { z: PER_ZD_SK } : {}) });
    if (n === 'fila') { nobGenteSK(put, t, S.cola.map((q, i) => ({ q: PER_Q_SK[(21 - i) % 12], traje: (i * 5 + (i / 6 | 0)) % 6, x: q.x, z: q.z, dir: 1, sem: i, anim: 'fila' })), { actor: (x, z) => D.opcSK(x, z) }); condesa({ dir: -1 }); gasa({ dir: -1 }); return; }
    if (n === 'perfectos') { /* perfectos: el guante, uno detrás de otro, como una ola */ cola((i, x) => { const w = P.a + .15 + (x + 900) / 640; return t > w && t < w + .72 ? { anim: 'guante', t0: w } : {}; }); return; }
    if (n === 'cae') { const e = t - F.ski, ult = S.ultimo; cola((i) => i === 0 ? (e < 0 ? { anim: e > -.35 ? 'sinRespirar' : 'fila', ...(e > -.35 ? { t0: F.ski - .35 } : {}) } : { anim: 'desmayado', x: ult.x + 60 }) : i < 5 && e > .1 ? { anim: 'miraAparta', t0: F.ski - .2 + i * .1, dir: -1 } : {});
      if (e > -.42) { const x = ult.x - 8, y = e < 0 ? 44 + 620 * e * e : 44; perSkiSK(D, t, x, ult.z - 14, { anim: 'caeEncima', i: e < 0 ? 1 + Math.floor((e + .42) / .07) % 2 : Math.min(8, 3 + Math.floor(e / .16)), y, dir: 1, sombra: false, expr: e < 0 ? 'alarma' : undefined }); }
      perSaltaSK(t, F.ski, ult.x, 20, ult.z - 20, { n: 14, col: ['#ffe9b8', '#e8bc78'], v: 150, g: 190, dur: .9, a: .9 });
      const ep = t - F.pliego; if (ep > -.4) perPliSK(D, t, -1395, 770, { anim: ep < 0 ? 'asustado' : ep < .9 ? 'golpe' : 'reposo', y: ep < 0 ? 620 * ep * ep : 0, dir: 1 }); const eb = t - F.brusca; if (eb > -.4) perBruSK(D, t, -1475, 800, { anim: eb < .2 ? 'quieta' : 'masticar', y: eb < 0 ? 620 * eb * eb : 0, dir: 1 }); return; }
    if (n === 'sacude' || n === 'veintitres') { const pis = t >= A.pisa; cola(i => i === 0 ? (n === 'sacude' ? { dir: -1, anim: pis ? 'pisado' : 'sinRespirar', t0: pis ? A.pisa : P.a - 1 } : { anim: 'fila', dir: 1 }) : i < 6 ? { anim: 'techoQ' } : {});
      if (n === 'sacude') { perSkiSK(D, t, s.x, s.z, pis ? { anim: 'miraPie11', dir: 1 } : { anim: 'sacudeA', dir: 1 }); } else perSkiSK(D, t, s.x + 6, s.z, { anim: 'reposo', dir: -1 });
      perBastonSK(t, A.pisa, -1268, 770); perSaltaSK(t, A.pisa, -1268, 6, 768, { n: 7, col: ['#c07a4a', '#ffe0a0'], v: 110, dur: .5 });
      if (n === 'veintitres') { perNobSK(D, t, 'dobladillo', -1425, 850, { dir: 1, anim: 'anuncia', t0: N.veintitres - .1, luego: 'espera', hacia: ski }); perPliSK(D, t, -1395, 750, { dir: 1, anim: 'reposo' }); perBruSK(D, t, -1530, 780, { dir: 1, anim: 'masticar' }); } else perPliSK(D, t, -1395, 770, { dir: 1, anim: 'reposo' }); return; }
    if (n === 'anda') { /* andando muy tieso por la alfombra: le miran hasta que pasa, y a cada uno se le va la vista al techo cuando ya no puede disimular */ cola((i, x) => ({ anim: 'miraAparta', t0: P.a - 1 + (x + 560) / 300 })); perSkiSK(D, t, s.x, s.z, { anim: 'tieso11', dir: 1, paso: s.x }); perPliSK(D, t, s.x - 150, 690, { anim: 'andar', dir: 1 }); return; }
    if (n === 'llega' || n === 'muerto') { cola(() => ({ anim: 'fila' })); condesa({ anim: 'sentada' }); gasa({ anim: n === 'llega' ? 'dePie' : 'mira', t0: P.a }); S0(s.anda ? { anim: 'tieso11', paso: s.x } : n === 'llega' ? {} : { anim: t < N.muertoE + .05 ? 'senala' : 'reposo', t0: P.a }); return; }
    if (n === 'aliento') { cola(() => ({ anim: 'sinRespirar', t0: P.a + .12 })); popes({ anim: 'baja', t0: P.a + .1 }); baron({ anim: 'hiloCuelga' }); return; }
    if (n === 'marido') { condesa({}); gasa({ mira: [-.8, .1] }); return; }
    if (n === 'deque' || n === 'quedisgusto') { cola(() => ({ anim: 'techoQ' })); popes({ anim: 'reposo' }); baron({ anim: 'reposo', dir: n === 'deque' ? 1 : -1 }); pliego(); S0(n === 'deque' ? { dir: 1, anim: 'reposo' } : { dir: -1, anim: 'escucha', expr: 'neutro' }); return; }
    if (n === 'disgusto') { cola(() => ({ anim: 'techoQ' })); popes({}); return; }
    if (n === 'bolitas') { cola(() => ({ anim: 'fila' })); popes({ anim: 'reposo' }); baron({}); return; }
    if (n === 'desmayo1' || n === 'desmayo3') { const A0 = n === 'desmayo1' ? A.desmayo[0][1] + NOB_CAE_SK + .1 : -1; cola((i) => n === 'desmayo1' ? (t < A0 ? { anim: 'sinRespirar', t0: P.a - .4 } : { anim: 'techo', t0: A0 - .5, antes: 'sinRespirar' }) : { anim: i > 11 && i < 18 && t < A.desmayo[2][1] ? 'sinRespirar' : 'techoQ' }); return; }
    if (n === 'naft') { cola(() => ({ anim: 'sinRespirar', t0: P.a - 1 })); baron({ anim: 'reposo', dir: 1 }); pliego(); S0({ dir: -1, anim: 'mano' }); return; }
    if (n === 'alinea') { cola(() => ({ anim: 'techoQ' })); const X = i => 235 + i * 98, zp = 1030, q = i => A.desmayo[i][0], no = (i, o) => { const k = q(i); perNobSK(D, t, PER_Q_SK[(21 - k) % 12], X(i), zp, { traje: (k * 5 + (k / 6 | 0)) % 6, sem: k, anim: 'apoyado', dir: 1, ...o }); }, en = P.a + .75, u = perS(t, en, en + .3); for (let i = 0; i < 3; i++) no(i, {});
      if (t < en) { const v = nobVelSK('arrastra', 'dobladillo'), dx = v * (en - t); perNobSK(D, t, 'dobladillo', X(3) - 40 + dx, zp - 60, { dir: -1, anim: 'arrastra' }); const k = q(3); perNobSK(D, t, PER_Q_SK[(21 - k) % 12], X(3) + 60 + dx, zp - 50, { traje: (k * 5 + (k / 6 | 0)) % 6, sem: k, anim: 'desmayado', dir: -1 }); }
      else { no(3, { rot: (1 - u) * 1.2 }); perNobSK(D, t, 'dobladillo', X(3) + 92, zp - 60, { dir: -1, anim: 'ordenaDesmayados' }); } return; }
    if (n === 'repasa') { S0({ cara: false }); return; }
    if (n === 'segura' || n === 'cumplo' || n === 'deoro') { cola(() => ({ anim: 'fila' })); baron({ anim: 'reposo' }); pliego(n === 'cumplo' ? { anim: 'ofrecer', t0: P.a } : {}); S0(n === 'segura' ? { dir: t < N.seguraE - .35 ? 1 : -1, expr: t < N.seguraE - .35 ? undefined : 'sarcasmo' } : { dir: n === 'cumplo' ? -1 : 1, anim: n === 'deoro' ? 'mano' : 'reposo' }); if (n === 'deoro') condesa({ anim: 'sentada' }); return; }
    if (n === 'raro') { condesa({}); gasa({ mira: t < N.raroE - .9 ? [-.9, .4] : [.2, -.9] }); return; }
    if (n === 'techo') { cola(() => ({ anim: 'techoQ' })); popes({ anim: 'techoQ' }); baron({ anim: 'techoQ' }); pliego({ anim: 'reposo' }); brusca({}); /* y SKI mira también, a ver qué hay */ S0({ anim: t > P.a + .3 ? 'miraArriba' : 'reposo', dir: -1 }); return; }
    if (n === 'redacta') { cola(() => ({ anim: 'fila' })); pliego({ anim: 'redacta' }); S0({}); return; }
    if (n === 'nacar') { const R = condesa({}); if (R && R.boton && t > N.nacar + .1) { const k = Math.sin(perU(t, N.nacar + .15, N.nacar + .75) * Math.PI); if (k > .02) put(R.boton[2] - 3, () => { const p = toPx(PJ(R.boton[0], -R.boton[1], R.boton[2])), e = Math.max(1, Math.round(1.3 * PS(1010) * U)), l = Math.round(5 * k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(p[0]) - l * e, Math.round(p[1]), (2 * l + 1) * e, e); ctx.fillRect(Math.round(p[0]), Math.round(p[1]) - l * e, e, (2 * l + 1) * e); ctx.restore(); T0(); }); } gasa({}); return; }
    if (n === 'miran') { cola(() => ({ anim: 'vuelto', t0: P.a - .2 })); popes({ anim: 'hablaBaja', habla: false }); baron({ anim: 'reposo' }); brusca({}); pliego({ anim: 'sella', t0: A.sello - .25 }); S0({ anim: 'disimula', dir: 1 }); return; }
    if (n === 'disimulan') { cola(() => ({ anim: 'techo', t0: A.eleva - .5, antes: 'vuelto' })); popes({ anim: t < A.eleva ? 'baja' : 'sube', t0: t < A.eleva ? A.eleva - 2 : A.eleva }); baron({ anim: 'reposo' }); return; } } });
  perSacudeSK(sac);
  if (n === 'cae') perOnoSK('¡PLOF!', t, F.ski, -1220, 150, 790, { k: 2.4, dur: .6 }); if (n === 'sacude') perOnoSK('¡CRAC!', t, A.pisa, -1262, 40, 760, { k: 1.7, rot: .06, dur: .55 }); if (n === 'desmayo1' || n === 'desmayo3') A.desmayo.forEach(([i, d], k) => perOnoSK('pof', t, d + NOB_CAE_SK, -1220 + 110 * i - 60, 60, 800, { k: 1.5, rot: k % 2 ? .06 : -.06, dur: .5 }));
  perLadoSK(P); }

/* =====================================================================
   3 · LOS INSTANTES (para la música) y la carga
   ===================================================================== */
function perTiemposSK() { const N = SKANT, P = SKPCH, T = PER_T_SK, A = PER_A_SK, F = A.cae; const pasos = []; for (const [a, b] of [[N.llega - .15, N.llega + 1.85], [N.llega + 1.85, N.llega + 3]]) for (let t = a + .24; t < b; t += .48) pasos.push(t); return {
  SKPCH: { clac: [P.clac1, P.clac2, P.clac3], rompe: T.rompe[1], cae: T.rompe[2],     // CLAC de SKI, de Pliego y de Brusca · se parte la percha de SKI · y la de Brusca
    rompen: [T.rompe[1], T.rompe[2], T.rompe[0]], cruje: T.cruje,                     // las tres perchas, una a una · los quejidos de antes, con «Sí. Por favor.»
    ensaya: T.ensaya, pelusa: T.pelusa, posturas: [P.suelo + .32, P.agua + .28], gancho: [P.percha + .1, P.clac1 - .12] },   // Grímr va a hablar y no habla (dos veces) · la pelusa toca el visón · se preparan los tres · el gancho que crece
  SKANT: { pasos, clin: N.monoculo + .1 + NOB_PLOP_SK, desmayo: A.desmayo.map(d => d[1] + NOB_CAE_SK), techo: A.techo,   // los pasos tiesos de SKI · el monóculo en la copa · cada batacazo · todos arriba
    firma: [N.firma + .8, N.firma + 2.05], sello: A.sello, ploc: N.ploc + .5, vuelve: [N.vuelve + 1, N.vuelve + 2.15],      // la pluma · el sello de Pliego · la gota · corre y se mete en la bota
    caen: [F.ski, F.pliego, F.brusca], pisa: A.pisa, arriba: A.eleva, brillo: N.nacar + .15 } }; }                           // los tres golpes · el bastón que se parte · miran todos arriba, por la gota · el botón de nácar
const perListaSK = t => t < SKANT.A ? [perPchPlanosSK(), SKPCH.END] : [perAntPlanosSK(), SKANT.END];
const perNombrePlanoSK = t => perPlanoSK(t, ...perListaSK(t)).n;
/* el ensayo: cada plano en seco (sin pintar el cuadro) para que sus posturas, con su luz, estén hechas antes del corte */
function perEnsayaSK(L, ahora) { const f0 = flush, l0 = lightsComp, pos = POS, cam = { ...CAM }, d0 = DLIST; POS = {}; DLIST = []; flush = () => { DLIST = []; }; lightsComp = () => {}; ctx.save();
  try { for (const t of L) { const P = perPlanoSK(t, ...perListaSK(t)); if (!P.A || (t < SKPCH.clac1)) continue; DLIST = []; luzEmpiezaSK(t); (t < SKANT.A ? perPchPintaSK : perAntPintaSK)(t); } } finally { ctx.restore(); flush = f0; lightsComp = l0; DLIST = d0; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(ahora ?? 0); } }
const PER_ADE_SK = { b: -1 };
function perAdelantaSK(t) { const [L, fin] = perListaSK(t), P = perPlanoSK(t, L, fin); if (P.b >= SKANT.END - .01 || t < P.b - .2 || PER_ADE_SK.b === P.b) return; PER_ADE_SK.b = P.b; perEnsayaSK([P.b + .04], t); }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Planchando a SKI…', () => { sk11HornoSK(SKPCH.A, ['cuentaBotones', 'miraArriba', 'caeFila'].map(anim => ({ anim }))); perEnsayaSK(perPchPlanosSK().map(q => q[0] + .04)); }],
  ['Pidiendo la vez en la cola…', () => perEnsayaSK(perAntPlanosSK().flatMap(q => [q[0] + .04, q[0] + .9]).filter(t => t < SKANT.END))]);
