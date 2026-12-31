/* =====================================================================
   SKI · CAPÍTULO 4 «PRECIO POR KILO» · ESCENAS 1 Y 2: EL ATERRIZAJE Y BAJAMAR (director D1) · prefijo ate, sufijo SK
   sceneMarSK (SKMAR)      El túnel (casa con el iris de la cabecera: antes de SKMAR.tunel está quieto); el fogonazo se funde con la espuma del
     ¡CHOF! visto desde abajo; se hunden los tres (la luz se queda arriba; Pliego, que es de madera, flota hasta que se llena de agua y baja a
     plomo por delante de los dos mirones); SKI con los mofletes hinchados, Brusca masticando; «¡Blub!»; la máscara en lo oscuro. SKI se sale
     del cuadro por abajo y, POR CORTE, entran por arriba en el fondo: Pliego ya está posado, el burbujero espera con la burbuja en alto
     (lo ha hecho mil veces): POP. El quiosco, las diecisiete gotas en el mostrador, las tres miradas (el frasco, el mar, SKI), «Me ofrece
     agua.», el cangrejito, y la burbuja, que ya encoge (un aro fantasma dice cuánto).
   sceneBajamarSK (SKBAJ)  La revelación: la cámara sale de entre las algas y sube por encima de los tres, de espaldas, hasta ver la avenida;
     las colas (calle abajo, en diagonal, sobre un tubo y EN VERTICAL: la cámara sube por ella); el cartel en contrapicado; el dispensador y
     el 8.412 (inserto); el 8.412 frente al marcador en el 17; el marcador pasa al 18; suspira el del alga y luego TODA la cola a la vez;
     el tablón y el impreso B-12; Pliego llorando agua de mar; la ciudad que lo anota todo; camino de la aduana.
   Lo de otros: K1 (../../src/14_reparto4.js: rep4SerSK, rep4ColaSK, insertos) · K2 (skiSK, Brusca, Pliego) · E1 (../../src/24_bajamar.js:
   marAbiertoSK, fondoSK, bajamarSK, bajColaSK) · continuidad de SKI: skiEstadoSK (05_base.js). Todo es función de t; sin ctx.filter.
   Los instantes para el sonido: ateTiemposSK() (al final del archivo).
   ===================================================================== */
const ateTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function atePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = argumentos de cEnc, una función (t, P) que los da o una cámara; con un empuje lento hasta el corte */
function ateCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
const ateMezclaSK = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: a.zoom * Math.pow(b.zoom / a.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* la línea de DLG que se está diciendo (con su cola), si se está escribiendo (boca) y cuánto brilla Grímr (0…1) */
function ateLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function ateHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function ateGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, ateTSK(t, d.t - .1, d.t + .1) * (1 - ateTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
/* la y en pantalla (px) de un punto del mundo, para POS */
const ateYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];
/* un velo a pantalla completa */
function ateVeloSK(a, col = '4,14,30') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una onomatopeya en letra pixel, en un punto del mundo (x, alto, z): sube un poco y se va */
function ateOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 22)), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 180 * (o.k ?? 1))), Math.min(Math.round(H / 46 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#06223a'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#eaffff'); }
  ctx.restore(); T0(); }
/* SKI, siempre con la continuidad del capítulo (skiEstadoSK): la cara de su línea y los ojos de Grímr encendidos cuando habla la máscara */
function ateSkiSK(put_, t, x, z, o = {}) { const q = skiEstadoSK(t, o); if (q.expr === undefined) { const d = ateLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = skiSK(put_, t, x, z, q), g = o.sinGrimr ? 0 : ateGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && (q.vista || 'tres4') !== 'espalda') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .5 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .5 * pul); }
  return R; }
/* un monstruo de la serie con las opciones del sitio */
function ateMonSK(put_, t, id, x, z, o = {}) { const f = /^(pez\d|miron\d|burbujero|funcionario\d?)$/.test(id) ? rep4SerSK : (typeof seresSK === 'function' && id === 'pliego' ? seresSK : monstruoSK); return f(put_, t, id, x, z, o) || { cabeza: [x, 60, z], pies: [x, 0, z] }; }
/* sondas (sin pintar): dónde queda la burbuja que el burbujero tiene en la mano y dónde el centro de la escafandra de SKI, desde sus pies */
const ATE_SONDA_SK = {};
function ateSondaSK() { if (ATE_SONDA_SK.ok) return ATE_SONDA_SK; const nada = () => { };
  try { const Rb = rep4SerSK(nada, 0, 'burbujero', 0, 1e4, { anim: 'encaja', i: 3, dir: -1, pos: false }), Rs = skiSK(nada, 0, 0, 1e4, { casco: false, espada: 'ganga', burbuja: 1, anim: 'sinAire', i: 0, pos: false });
    ATE_SONDA_SK.burb = Rb && Rb.burbuja ? [Rb.burbuja[0], Rb.burbuja[1]] : [-40, 112]; ATE_SONDA_SK.ski = Rs && Rs.burbuja ? [Rs.burbuja.centro[0], Rs.burbuja.centro[1]] : [8, 112]; } catch (e) { ATE_SONDA_SK.burb = [-40, 112]; ATE_SONDA_SK.ski = [8, 112]; }
  ATE_SONDA_SK.ok = true; return ATE_SONDA_SK; }

/* =====================================================================
   1 · EL ATERRIZAJE (SKMAR)
   LA CAÍDA (marAbiertoSK: la superficie es y 0 y la profundidad es la y). ateMarProfSK(t) da la profundidad (cm) de los pies de cada uno:
   SKI y Brusca entran con el ¡chof! y bajan a 145 cm/s; Pliego flota bajo la superficie, llenándose, hasta ATE_MAR_SK.cae; entonces baja a plomo.
   ===================================================================== */
const ATE_MAR_SK = { SKI: [0, 1500], BRUSCA: [-300, 1650], PLIEGO: [330, 1560], MIR: [[640, 1640, -70], [735, 1700, 40]], dB: .35, dP: .7, nariz: [.4, .9, 1.4],
  get glub() { return SKMAR.pliego + .28; }, get cae() { return SKMAR.pliego + .42; } };
function ateMarProfSK(t) { const S = SKMAR, M = ATE_MAR_SK, a = t - S.chof, b = a - M.dB, c = a - M.dP, p1 = c => 120 * (1 - Math.exp(-4 * c)) + 14 * Math.sin(2.2 * c) * (1 - Math.exp(-c)) + 11 * c, ta = t - M.cae;
  return { ski: a < 0 ? -400 : 380 * (1 - Math.exp(-3 * a)) + 145 * a, brusca: b < 0 ? -400 : 410 * (1 - Math.exp(-3 * b)) + 145 * b,
    pliego: c < 0 ? -400 : ta < 0 ? p1(c) : p1(M.cae - S.chof - M.dP) + 1400 * (ta - (1 - Math.exp(-2.5 * ta)) / 2.5) }; }
/* cuándo pasa Pliego a la altura de SKI (para los mirones y para el sonido) */
function ateMarPasaSK() { if (ATE_MAR_SK._pasa) return ATE_MAR_SK._pasa; let t = ATE_MAR_SK.cae; for (; t < SKMAR.blub + 2; t += .02) { const p = ateMarProfSK(t); if (p.pliego >= p.ski - 60) break; } return (ATE_MAR_SK._pasa = +t.toFixed(2)); }
function ateTunelSK(t) { const S = SKMAR; if (typeof tunelMundosSK === 'function') tunelMundosSK(t, S.tunel, { dur: S.chof - S.tunel + .05, vel: 1.1 }); else fill('#fff');
  const a = Math.max(0, t - S.tunel), u = H / 720, cS = Math.max(2, Math.round(u * (2.6 + a * .5))), cB = Math.max(2, Math.round(u * (2.2 + a * .45)));
  try { const cb = elencoCanvas('brusca', { anim: 'reposo', i: Math.floor(a * 6) % 4 }); pxBlit(cb, W * (.66 + .05 * Math.sin(a * 1.7)), H * (.34 + .04 * Math.cos(a * 2.1)) + cb.height * cB * .5, cB, { rot: -a * 2.4 }); } catch (e) { }
  try { const cp = elencoCanvas('pliego', { anim: 'asustado', i: Math.floor(a * 8) % 2 }); pxBlit(cp, W * (.3 + .04 * Math.cos(a * 1.5)), H * (.33 + .05 * Math.sin(a * 1.8)) + cp.height * cB * .5, cB, { rot: a * 1.9 + 1 }); } catch (e) { }
  try { const cs = elencoCanvas('ski4', { vista: 'tres4', anim: 'esquiva', i: 2, parches: 'pecho,brazo', hombro: 1, manoD: 1, indiceD: 1, espada: 'ganga', lazo: Math.floor(a * 7) % 6 / 6, expr: 'alarma' }), E = ELENCO.ski4;
    pxBlit(cs, W * (.47 + .04 * Math.sin(a * 1.3)) + ((cs.foot ?? cs.width / 2) - cs.width / 2) * cS, H * (.56 + .03 * Math.cos(a * 1.9)) + (cs.height - 60) * cS, cS, { rot: a * 3.1 }); } catch (e) { }
  /* el fogonazo del final ya es del color de la espuma */
  const fl = ateTSK(t, S.chof - .32, S.chof); if (fl > 0) fadeTo('#eefffb', fl);
  POS.ski = H * .5; }
function ateCaidaSK(t) { const S = SKMAR, M = ATE_MAR_SK, Pf = ateMarProfSK(t), pS = Pf.ski, pB = Pf.brusca, pP = Pf.pliego, [xs, zs] = M.SKI, [xb, zb] = M.BRUSCA, [xl, zl] = M.PLIEGO, tPasa = ateMarPasaSK();
  const tSal = S.observacionE - .1, pSal = ateMarProfSK(tSal).ski;                                   /* desde aquí la cámara deja de bajar y SKI se sale por abajo */
  const C = {
    chof: [0, 1500, .8, 150, -150, 125, 420],
    hunde: tt => cEnc(...bajMarEncSK(lerp(640, 1120, ateTSK(tt, S.hunde, S.mofletes)), 1.02, -150, 0)),
    mofletes: tt => cEnc(...bajMarEncSK(ateMarProfSK(tt).ski, 2.7, 12, 60)),
    brusca: tt => { const q = ateMarProfSK(tt).brusca; return cEnc(xb + 200, zb, 1.7, q - 55, 30, zb - 1100 / 1.7, q - 30); },
    plArriba: tt => { const q = ateMarProfSK(tt).pliego; return cEnc(xl - 30, zl, 1.7, Math.min(q, 250) - 70, 40, zl - 650, Math.min(q, 250) + 40); },
    plPasa: tt => cEnc(...bajMarEncSK(ateMarProfSK(tt).ski, 1.08, 330, 40)),
    blub: tt => cEnc(...bajMarEncSK(ateMarProfSK(tt).ski, 2.2, 10, 50)),
    mascara: tt => { const q = ateMarProfSK(Math.min(tt, tSal)).ski; return cEnc(xs + 10, zs, 4.6, q - 100, 45, zs - 240, q - 100); },
    inmenso: tt => { const q = ateMarProfSK(tt).ski; return cEnc(xs + 120, zs, .56, q - 250, 0, zs - 1960, q - 90); },
    blub2: tt => cEnc(...bajMarEncSK(ateMarProfSK(tt).ski, 2.4, -6, 50)),
  };
  const P = atePlanoSK(t, [[S.chof, 'chof', 1], [S.hunde, 'hunde', 1.03], [S.mofletes, 'mofletes', 1.06], [S.brusca, 'brusca', 1.04], [S.pliego, 'plArriba', 1.04], [S.pliego + .95, 'plPasa', 1.02], [S.blub - .12, 'blub', 1.04],
    [S.ahogarse - .15, 'mascara', 1.05], [S.ahogarse + 2.55, 'inmenso', 1.04], [S.blub2 - .15, 'blub2', 1.04], [S.observacion - .15, 'mascara', 1.07]]);
  camSet(ateCamSK(t, P, C)); fill('#06223a');
  const cerca = P.n === 'mofletes' || P.n === 'blub' || P.n === 'blub2' || P.n === 'mascara', kProf = clamp(ateMarProfSK(t).ski / 3900) * .86;
  const chofs = [{ t: S.chof, x: xs, z: zs, k: 1 }, { t: S.chof + M.dB, x: xb, z: zb, k: 1.1 }, { t: S.chof + M.dP, x: xl, z: zl, k: .7 }];
  marAbiertoSK(put, t, { chof: chofs, prof: Math.round(kProf * 40) / 40, bancos: 1, burbujas: cerca ? .6 : 1,
    items: (put_, tt, D) => {
      /* SKI: bracea aguantando el aire (los mofletes); los «blub» son burbujas de verdad */
      if (pS > -50) { const R = ateSkiSK(put_, t, xs, zs, D.opcSK(xs, zs, pS, { anim: 'hundirse', t0: S.chof, mofletes: 1, dir: 1, sinGrimr: P.n !== 'mascara' && P.n !== 'inmenso' })); POS.grimr = POS.ski;
        if (R && R.cara) for (const tb of [S.blub + .05, S.blub + .55, S.blub2 + .1]) bajBurbujasSK(put_, t, R.cara[0] + 6, -R.cara[1] + 4, zs - 2, { t0: tb, dur: .3, n: 12, r: 6, alto: 330, ancho: 16, dir: [40, -60], sem: tb }); }
      /* Brusca: de pie, masticando, tan tranquila */
      if (pB > -50 && P.n !== 'mofletes' && P.n !== 'blub' && P.n !== 'blub2' && P.n !== 'mascara' && P.n !== 'plArriba') { const Rb = ateMonSK(put_, t, 'brusca', xb, zb, D.opcSK(xb, zb, pB, { anim: 'hundirse', t0: S.chof, dir: 1 })), nb = Rb && (Rb.boca || Rb.cabeza);
        if (nb) for (const d of M.nariz) bajBurbujasSK(put_, t, nb[0] + 10, -nb[1], zb - 2, { t0: S.brusca + d, dur: .16, n: 6, r: 6, alto: 280, ancho: 14, sem: 30 + d * 10 }); }
      /* Pliego: flota llenándose (glu, glu) y luego a plomo, con su estela */
      if (pP > -50 && (P.n === 'chof' || P.n === 'hunde' || P.n === 'plArriba' || P.n === 'plPasa')) { const cae = t >= M.cae, lleno = ateTSK(t, S.chof + M.dP, M.glub);
        ateMonSK(put_, t, 'pliego', xl, zl, D.opcSK(xl, zl, pP, { anim: cae ? 'plomo' : t < M.glub - .5 ? 'cerrado' : 'abrir', t0: cae ? M.cae : t < M.glub - .5 ? S.chof : M.glub - .5, dir: -1, burb: cae ? 1 : .6, rot: cae ? 0 : Math.sin(t * 2.2) * .12 * (1 - lleno * .5) }));
        bajBurbujasSK(put_, t, xl, pP - 50, zl - 1, cae ? { camino: [0, .25, .5, .75, 1, 1.25, 1.5, 1.75, 2, 2.3].map(d => [M.cae + d, xl, ateMarProfSK(M.cae + d).pliego - 40, zl - 1]), n: 46, r: 7, alto: 420, ancho: 44, sem: 9 } : { n: 5, per: 1.1, alto: 160, r: 4, ancho: 20, sem: 4 });
        bajBurbujasSK(put_, t, xl, pP - 60, zl - 1, { t0: M.glub, dur: .12, n: 9, r: 11, alto: 300, ancho: 30, sem: 12 }); }
      /* los dos mirones: nadan a la altura de SKI y ven pasar un cofre (¡un cofre!) */
      if (P.n === 'plPasa' || P.n === 'inmenso') M.MIR.forEach(([mx, mz, dy], i) => { const em = t > tPasa - .7 && t < tPasa + 1.7, mp = pS - 60 + dy + Math.sin(t * 1.3 + i * 2) * 10 + (em ? 0 : 0);
        ateMonSK(put_, t, 'miron' + (i + 1), mx + Math.sin(t * .7 + i) * 8, mz, D.opcSK(mx, mz, mp, { anim: em ? 'emocion' : 'reposo', t0: i * .4, dir: -1, pos: false })); });
    },
    despues: () => {
      if (t >= S.chof && t < S.chof + 1) ateOnoSK('¡CHOF!', t, S.chof + .04, xs + 190, 20, zs - 20, { k: 1.5, max: 1.5, dur: 1, rot: -.06 });
      if (P.n === 'plArriba') ateOnoSK('glub.', t, M.glub, xl + 90, -pP + 110, zl - 10, { k: .7, dur: .6, rot: .05 });
    } });
  if (P.n === 'mascara' || P.n === 'inmenso') POS.grimr = POS.ski = H * .7;
  fadeTo('#eefffb', (1 - ateTSK(t, S.chof, S.chof + .4)) * .85);
}
/* =====================================================================
   EL FONDO Y EL QUIOSCO (fondoSK). Los sitios: SKI se posa delante del mostrador; el burbujero le espera FUERA, a su derecha, con la burbuja
   en alto; después de «Luego, tarifa.» vuelve detrás del mostrador (se le ve irse) y allí hace las cuentas.
   ===================================================================== */
const ATE_FONDO_SK = { SKI: [168, 1432], BRUSCA: [-330, 1450], PLIEGO: [-90, 1330], DENTRO: [332, 1552], GOTAS: [246, 97, 1488], dCan: .4,
  get tB() { return SKMAR.fondo + 1.15; }, get tS() { return SKMAR.fondo + 2.1; }, get tVa() { return SKMAR.cortesiaE + .05; }, get tGotas() { return SKMAR.pago + 1.05; },
  get miras() { const S = SKMAR; return [S.mira, S.mira + 1.15, S.mira + 2.3]; } };
function ateFondoSK(t) { const S = SKMAR, F = ATE_FONDO_SK, [xs, zs] = F.SKI, [xb, zb] = F.BRUSCA, [xl, zl] = F.PLIEGO, [xd, zd] = F.DENTRO, Z = ateSondaSK(), xf = xs + Z.ski[0] - Z.burb[0], yf = Math.max(0, Z.ski[1] - Z.burb[1]);
  const hB = 300 * Math.pow(1 - ateTSK(t, S.fondo, F.tB), 1.4), hS = 520 * Math.pow(1 - ateTSK(t, S.fondo, F.tS), 1.4), [m0, m1, m2] = F.miras;
  const C = {
    llegan: [70, 1440, .95, -250, 30, 280, -150],
    pop: tt => cEnc(xs + 34, zs, lerp(2.3, 2.6, sm(ateTSK(tt, S.pop - .5, S.pop + .2))), -96, 20, zs - 460, -100),
    cortesia: [205, 1440, 1.32, -168, 30, 590, -130],
    respira: [xs + 6, zs, 3.3, -98, 10, zs - 330, -100],
    cabra: [xb + 14, zb, 3.3, -30, 20, zb - 330, -36],
    papel: [xl + 8, zl, 4.4, -30, 110, zl - 180, -45],
    pago: [232, 1470, 2.0, -122, 30, 920, -140],
    frasco: [268, 1490, 4.0, -112, 20, 1228, -170],
    elmar: tt => cEnc(lerp(120, 180, ateTSK(tt, m1, m2)), 1500, .3, -700, 185, -2100, -70),
    burb: [xd - 34, zd, 3.3, -150, 10, zd - 330, -150],
    pliego: [xl + 8, zl, 4.4, -30, 110, zl - 180, -45],
    tresdias: [34, 1385, 1.62, -84, 40, 700, -100],
    nolodigas: tt => cEnc(xs - 8, zs, lerp(2.9, 3.7, sm(ateTSK(tt, S.encoge - .3, S.encoge + .5))), lerp(-98, -108, sm(ateTSK(tt, S.encoge - .3, S.encoge + .5))), 10, zs - 360, -104),
  };
  const P = atePlanoSK(t, [[S.fondo, 'llegan', 1.03], [S.pop - .5, 'pop', 1], [S.cortesia - .12, 'cortesia', 1.03], [S.respira, 'respira', 1.05], [S.yellos - .12, 'pago', 1.02], [S.cabra - .1, 'cabra', 1.04], [S.papel - .1, 'papel', 1.04], [S.pago - .12, 'pago', 1.03], [m0, 'frasco', 1.04], [m1, 'elmar', 1], [m2, 'burb', 1.04],
    [S.agua - .12, 'pago', 1.03], [S.cangrejito, 'pliego', 1.04], [S.tresdias - .12, 'tresdias', 1.03], [S.nolodigas - .12, 'nolodigas', 1]]);
  camSet(ateCamSK(t, P, C)); fill('#06223a');
  const fuera = t < S.respira, vaU = ateTSK(t, F.tVa, F.tVa + 1.6), gotas = t >= F.tGotas && t < S.cangrejito, kSube = 1 - ateTSK(t, S.aguaE - .2, S.aguaE + .1);
  fondoSK(put, t, { polvo: [{ t: F.tB, x: xb, z: zb, r: 105 }, { t: F.tS, x: xs, z: zs, r: 80 }],
    items: (put_, tt, D) => {
      /* SKI */
      const posado = t >= F.tS, anim = !posado ? 'hundirse' : t < S.pop + .12 ? 'sinAire' : t < S.pop + 1.2 ? 'respira' : t >= S.respira && t < S.respira + 1.1 ? 'respira' : 'reposo';
      const corto = false, mp = t >= S.cangrejito ? -1 : 1, bEnc = t >= S.encoge ? burbujaSK(t) - .16 * ateTSK(t, S.encoge, S.encoge + .07) * Math.exp(-(t - S.encoge) * 2.6) : undefined;
      const R = corto ? null : ateSkiSK(put_, t, xs, zs, D.opcSK(xs, zs, { ...(bEnc !== undefined ? { burbuja: bEnc } : {}), y: hS, sombra: hS < 60, anim, t0: !posado ? S.chof : anim === 'sinAire' ? F.tS : anim === 'respira' ? (t < S.respira ? S.pop + .12 : S.respira) : 0, mofletes: t < S.pop ? 1 : undefined, dir: mp })); POS.grimr = POS.ski; ATE_FONDO_SK._b = bEnc;
      /* Brusca: se posa de pie sin dejar de masticar */
      if (!corto) ateMonSK(put_, t, 'brusca', xb, zb, D.opcSK(xb, zb, { y: hB, sombra: hB < 60, anim: hB > 1 ? 'hundirse' : 'masticar', t0: S.chof, dir: 1 }));
      if (t >= S.cabraE + .1 && t < S.cabraE + 2.4) bajBurbujasSK(put_, t, xb + 50, -96, zb - 2, { t0: S.cabraE + .1, dur: .18, n: 2, r: 6, alto: 240, ancho: 10, sem: 5 });   /* «respira cuando quiere»: ahora quiere, una vez */
      /* Pliego: llegó hace rato; el cangrejito y la cuenta */
      { const can = t >= S.cangrejito && t < S.cangrejito + .9, ha = ateHablaSK('pliego', t), tc = t - (S.cangrejito + .9), cx = Math.min(52, 34 + Math.max(0, tc) * 3.2);
        ateMonSK(put_, t, 'pliego', xl, zl, D.opcSK(xl, zl, { anim: can ? 'cangrejito' : ha ? 'hablar' : 'reposo', t0: can ? S.cangrejito : 0, dir: 1, cangrejo: !can && tc >= 0 ? [cx, 1, cx < 52 ? Math.floor(t * 7) : 0] : undefined, burb: .5 })); }
      /* el burbujero: fuera, con la burbuja en alto; POP; lo dice; se vuelve a su mostrador; mira el frasco, el mar, a SKI */
      if (fuera) { const pa = ateTSK(t, S.pop + .5, S.pop + 1.1), bx = xf + pa * 46 + vaU * 150, enc = t < S.pop + .5, va = (vaU > 0 && vaU < 1) || (pa > 0 && pa < 1);
        ateMonSK(put_, t, 'burbujero', bx, zs + 2, D.opcSK(bx, zs + 2, { y: yf, anim: enc ? 'encaja' : va ? 'andar' : ateHablaSK('burbujero', t) ? 'hablar' : 'reposo', ...(enc ? (t < S.pop - .4 ? { i: Math.floor(t * 2.5) % 2 } : { t0: S.pop - .4 }) : { t0: 0 }), dir: vaU > 0 && vaU < 1 ? 1 : -1 })); }
      else { const mi = t >= m0 && t < S.agua - .12; ateMonSK(put_, t, 'burbujero', xd, zd, D.opcSK(xd, zd, { y: 50 + Math.sin(t * 1.6) * 3, sombra: false, anim: mi ? 'mira' : ateHablaSK('burbujero', t) ? 'hablar' : 'reposo', mira: mi ? (t < m1 ? 0 : t < m2 ? 1 : 2) : undefined, i: mi ? (t < m1 ? 0 : t < m2 ? 1 : 2) : undefined, t0: 0, dir: -1 })); }
      /* las diecisiete gotas, en el mostrador */
      if (gotas && typeof rep3GotasSK === 'function') { const u = ateTSK(t, F.tGotas, F.tGotas + .22), [gx, gy, gz] = F.GOTAS; rep3GotasSK(put_, t, gx, gy + 26 * (1 - u) * (1 - u), gz, { n: 17, zs: 1469.6, sombra: false, a: kSube }); }
      /* gente que pasa: tres peces con cartera, camino de la ciudad */
      for (let i = 0; i < 3; i++) { const per = 34 + i * 7, u = (((t + i * 13) % per) + per) % per / per, x = 1700 - u * 3600, z = 2500 + i * 260; ateMonSK(put_, t, 'pez' + (2 + i * 2), x, z, D.opcSK(x, z, { y: 30 + i * 50 + Math.sin(t * 1.1 + i) * 8, anim: 'andar', t0: i, dir: -1, sombra: false, pos: false, habla: false, luz: undefined })); }
      /* la burbuja de un «pif»: la que se le escapa cuando encoge */
      if (t >= S.encoge && R && R.burbuja) { const c = R.burbuja.centro; bajBurbujasSK(put_, t, c[0] + 4, -c[1] - R.burbuja.r * .8, zs - 2, { t0: S.encoge, dur: .25, n: 7, r: 5, alto: 260, ancho: 14, sem: 21 }); }
      ATE_FONDO_SK._R = R;
    },
    despues: () => {
      if (t >= S.pop && t < S.pop + .9) ateOnoSK('¡POP!', t, S.pop, xs + 60, 196, zs - 10, { k: 1.2, max: 1.4, dur: .9, rot: -.08 });
      if (t >= S.encoge && t < S.encoge + .8) ateOnoSK('pif.', t, S.encoge + .05, xs + 62, 138, zs - 10, { k: .8, max: .9, dur: 1.1, rot: .06 });
      /* el aro fantasma: el tamaño que tenía la burbuja recién puesta */
      const R = ATE_FONDO_SK._R; if (t >= S.encoge && R && R.burbuja && typeof repBurbujaSK === 'function') { const B0 = repBurbujaSK(1, t), B1 = repBurbujaSK(ATE_FONDO_SK._b ?? burbujaSK(t), t), k = B0 && B1 ? B0.r / B1.r : 1.05, c = toPx(PJ(R.burbuja.centro[0], -R.burbuja.centro[1], zs)), r = R.burbuja.r * k * PS(zs) * U, a = (1 - ateTSK(t, S.encoge + 1.2, S.encoge + 2.1)) * ateTSK(t, S.encoge, S.encoge + .12);
        if (a > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(236,255,252,${.85 * a})`; ctx.lineWidth = Math.max(2, H / 300); ctx.setLineDash([H / 90, H / 110]); ctx.beginPath(); ctx.arc(c[0], c[1], r + H / 200, 0, TAU); ctx.stroke(); ctx.restore(); T0(); } }
    } });
  if (P.n === 'frasco' || P.n === 'elmar') POS.burbujero = H * .3;
  if (P.n === 'cabra' || P.n === 'papel') POS.burbujero = 0;   /* habla fuera de cuadro: el bocadillo, abajo */
}
function sceneMarSK(t) { const S = SKMAR;
  if (t < S.chof) return ateTunelSK(t);
  if (t < S.fondo) ateCaidaSK(t); else ateFondoSK(t);
  POS.grimr = POS.grimr ?? POS.ski;
}
/* =====================================================================
   2 · BAJAMAR (SKBAJ) · bajamarSK de E1, con los peces de K1 en los puestos de sus colas
   ATE_BAJ_SK.pasa18 (false): aquí el marcador se queda en el 17; el 18 es de la escena de las ventanillas (SKVEN.marcador).
   ATE_BAJ_SK.amaga (true): justo antes del suspiro el marcador AMAGA (medio giro, destello) y vuelve a salir el 17: por eso suspiran. Con amaga
   a false el marcador no se mueve.
   ===================================================================== */
const ATE_BAJ_SK = { pasa18: false, amaga: true, MIRAN: [[0, -850], [-175, -800], [150, -880]], DISP: [-185, 838], BRUSCA: [-70, 850], PLIEGO: [50, 800], TABLON: [290, 815], SKI2: [110, 800], ALGA: 2,
  get tVuela() { return SKBAJ.A + 3.3; }, get tSale() { return SKBAJ.numero + .3; }, get tCoge() { return SKBAJ.numero + 1.1; }, get tInserto() { return SKBAJ.numero + 1.32; }, get t18() { return SKBAJ.suspiro - .95; },
  get tAlga() { return SKBAJ.suspiro + .08; }, get tTodos() { return SKBAJ.suspiro + 1.66; }, get tCorre() { return SKBAJ.lee - .1; }, get tLlega() { return SKBAJ.lee + 1.0; }, get tPapel() { return SKBAJ.b12 + .9; } };
/* una cola de K1 en los puestos de E1: bajColaSK(nombre…) → rep4SerSK en cada puesto, con la luz del sitio. o.anim 'suspira' van todos a la vez desde o.t0 */
function ateColaSK(put_, t, D, nombre, n, o = {}) { const Q = bajColaSK(nombre, n, o.sep ?? 100, o.desde ?? 0), s0 = o.semilla ?? 0, juntos = o.anim && o.anim !== 'cola', out = [];
  for (const c of Q) { const d = c.z - CAM.z; if (d < 60 || (o.ver && !o.ver(c, d))) continue; const k = c.i, s = s0 + k, solo = o.solo && o.solo[k], flota = c.alto > 20, dir = o.dir ?? c.mira;
    const q = { y: c.alto + (flota ? Math.sin(t * 1.3 + s * 1.7) * 4 : 0), sombra: !flota, anim: solo ? solo.anim : o.anim || 'cola', t0: solo ? solo.t0 : juntos ? (o.t0 || 0) : -hsh(s * 3 + 1, 5) * 9, dir, pos: false, habla: false, n: dir > 0 ? String(((o.n0 ?? 18) + k) % 100).padStart(2, '0') : '' };
    if (o.alga === k) q.alga = 1;
    /* la luz del sitio (un tinte por sprite, ~1 ms cada uno) solo a los de muy cerca: con setenta peces no cabe en el cuadro */
    out.push(rep4SerSK(put_, t, 'pez' + (1 + ((s * 5 + (s >> 2) * 3) % 8)), c.x, c.z, d < (o.cerca ?? 0) ? D.opcSK(c.x, c.z, q) : { sombraCol: '8,28,50', sombraA: .34, ...q })); }
  return out; }
/* todas las colas (lo de muy lejos ya viene pintado por E1: o.lejanos). A = { anim, t0 } si suspiran a la vez; solo = { k: { anim, t0 } } en la del número */
function ateColasSK(put_, t, D, A = {}, solo, cerca, dMin = 0) { if (cerca) A = { ...A, cerca };
  ateColaSK(put_, t, D, 'numero', 11, { sep: 95, desde: 380, n0: 18, alga: ATE_BAJ_SK.ALGA, semilla: 0, ...A, solo });
  ateColaSK(put_, t, D, 'ventanilla', 5, { n0: 31, semilla: 20, ...A });
  ateColaSK(put_, t, D, 'vertical', 12, { n0: 40, semilla: 40, dir: 1, ...A });
  ateColaSK(put_, t, D, 'tubo', 9, { n0: 52, semilla: 60, ...A });
  ateColaSK(put_, t, D, 'diagonal', 11, { n0: 61, semilla: 80, ...A });
  ateColaSK(put_, t, D, 'calle', 22, { sep: 112, n0: 72, semilla: 100, ...A, ver: (c, d) => (c.z < 3740 || d < 1560) && d > dMin }); }
/* el telón de algas de la revelación: frondas desenfocadas de primerísimo término que se abren hacia los lados (u 0…1); en píxeles de pantalla */
function ateAlgasVeloSK(t, u) { if (u >= 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = ctx.lineCap = 'round';
  /* tres capas que se abren a distinta velocidad: la del fondo (clara, azulada por el agua), la de en medio y la de primerísimo término (oscura y grande: la que antes se aparta).
     Cada fronda: tallo con degradado, hojas a un lado y a otro, y la luz de canto de arriba a la izquierda. [n, velocidad, ancho, color abajo, color arriba, alfa, canto] */
  const CAPAS = [[7, .8, .03, [30, 108, 110], [78, 176, 166], .82, .6], [6, 1.05, .046, [12, 66, 68], [36, 118, 104], .94, .5], [5, 1.5, .075, [4, 26, 34], [12, 58, 60], .97, .32]];
  CAPAS.forEach(([N, vel, wk, c0, c1, al, rim], ci) => { const e = sm(clamp(u * vel)), esc = 1 + e * (.25 + ci * .3);
    for (let i = 0; i < N; i++) { const h1 = hsh(i + ci * 20, 31), h2 = hsh(i + ci * 20, 47), x0 = W * ((i + .5 + (ci % 2) * .5 - .25) / N + (h1 - .5) * .06), lado = x0 < W / 2 ? -1 : 1, cen = 1 - Math.abs(x0 - W / 2) / (W / 2);
      const x = x0 + lado * e * e * W * (.5 + .75 * cen + .25 * h2) * (1 + ci * .25), w = W * wk * (.8 + .5 * h2) * esc, am = W * .014 * (1 + h1) * esc, k = 4.5 + 3 * h2, f = t * (.9 + .4 * h1) + i * 1.9 + ci;
      if (x < -W * .3 || x > W * 1.3) continue;
      const sp = []; for (let j = 0; j <= 16; j++) { const v = j / 16; sp.push([x + Math.sin(v * k + f) * am * (.3 + v) + Math.sin(v * 2.1 + f * .6) * am, H * (1.06 - 1.14 * v), w * (.5 + .5 * Math.sin(v * PI * .9 + .3)) * (1 - .55 * v * v) * .5]); }
      const g = ctx.createLinearGradient(0, H, 0, 0); g.addColorStop(0, `rgba(${c0},${al})`); g.addColorStop(1, `rgba(${c1},${al})`); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(sp[0][0] - sp[0][2], sp[0][1]); for (const q of sp) ctx.lineTo(q[0] - q[2], q[1]); for (let j = 16; j >= 0; j--) ctx.lineTo(sp[j][0] + sp[j][2], sp[j][1]); ctx.closePath(); ctx.fill();
      for (let j = 2; j < 16; j++) { const q = sp[j], sd = j % 2 ? 1 : -1, L = w * (1.5 + .9 * hsh(i * 7 + j, ci + 3)) * (1 - .45 * j / 16), bal = Math.sin(f * 1.3 + j) * L * .12;
        ctx.beginPath(); ctx.moveTo(q[0], q[1] + L * .22); ctx.quadraticCurveTo(q[0] + sd * L * .55, q[1] - L * .1 + bal, q[0] + sd * L, q[1] - L * .55 + bal); ctx.quadraticCurveTo(q[0] + sd * L * .4, q[1] - L * .5, q[0], q[1] - L * .2); ctx.closePath(); ctx.fill();
        if (sd < 0) { ctx.strokeStyle = `rgba(176,244,228,${rim * .7})`; ctx.lineWidth = Math.max(1, H / 420 * esc); ctx.beginPath(); ctx.moveTo(q[0], q[1] - L * .2); ctx.quadraticCurveTo(q[0] + sd * L * .4, q[1] - L * .5, q[0] + sd * L, q[1] - L * .55 + bal); ctx.stroke(); } }
      ctx.strokeStyle = `rgba(176,244,228,${rim})`; ctx.lineWidth = Math.max(1.5, H / 300 * esc); ctx.beginPath(); for (let j = 3; j <= 16; j++) { const q = sp[j]; j === 3 ? ctx.moveTo(q[0] - q[2], q[1]) : ctx.lineTo(q[0] - q[2], q[1]); } ctx.stroke(); }
    /* el agua entre capa y capa */
    if (ci < 2) { ctx.fillStyle = `rgba(22,104,122,${.2 * (1 - e)})`; ctx.fillRect(0, 0, W, H); } });
  ctx.restore(); T0(); }
/* lo que anda cada uno en dt (cm), al paso de su animación */
function atePasoSK(id, anim, dt, vista, def) { const d = typeof pasoSK === 'function' ? pasoSK(id, anim, dt, vista ? { vista } : {}) : 0; return d > 0 ? d : def * dt; }
function sceneBajamarSK(t) { const T = SKBAJ, B = ATE_BAJ_SK, [xd, zd] = B.DISP, [xb, zb] = B.BRUSCA, [xp, zp] = B.PLIEGO, [xt, zt] = B.TABLON, [x2, z2] = B.SKI2, Q = BAJ_CIUDAD_SK;
  const AL = bajColaSK('numero', 11, 95, 380)[B.ALGA] || { x: -404, z: 1150 };
  const C = {
    revela: tt => { const c0 = cEnc(0, -850, .56, -110, 140, -2600, -120), c1 = cEnc(0, 1500, .36, -560, 40, -1470, -155), u = ateTSK(tt, T.A + .1, B.tVuela + .5); return ateMezclaSK(c0, c1, 1 - Math.pow(1 - u, 2.4)); },
    /* por corte, ya pasada la puerta (los tres y el cartel quedan detrás de la cámara): la grúa baja sobre la avenida */
    vuela: tt => { const v = ateTSK(tt, B.tVuela, T.colas - .05), e = 1 - Math.pow(1 - v, 1.8); return cEnc(0, 2600, .4, -380, 60, lerp(330, 640, e), lerp(-1060, -720, e)); },
    colas: tt => cEnc(lerp(-140, -40, ateTSK(tt, T.colas, T.colas + 1.4)), 2600, .45, -470, 40, 950, -230),
    vertical: tt => { const yc = lerp(-190, -1150, sm(ateTSK(tt, T.colas + 1.6, T.cartel - .35))); return cEnc(-600, 1940, 1.45, yc, 0, 1290, yc + 70); },
    cartel: tt => cEnc(0, 300, lerp(1.0, 1.08, ateTSK(tt, T.cartel, T.numero)), -593, -255, -1100, -260),
    disp: [-225, 850, 2.3, -105, 20, 330, -110],
    marc: [0, 1500, 1.8, -470, 0, 500, -330],
    alga: [AL.x - 16, AL.z, 5, -42, 40, 880, -55],
    todos: [-207, 1250, 2.368, -40, -52, 870, -340],
    aire: [xd + 26, zd, 2.5, -95, 20, zd - 420, -100],
    tablon: [335, 900, 1.7, -125, -75, 100, -100],
    papel: [290, 896, 3.4, -135, -160, 416, -135],
    tablon2: [350, zt, 2.9, 0, 180, zt - 420, -100],
    dos: [240, zt, 2.2, -75, 30, zt - 450, -95],
    pliegoC: [340, zt, 4.4, -40, 20, zt - 300, -52],
    ancho: tt => cEnc(lerp(90, 130, ateTSK(tt, T.todos, T.triplicado)), 2000, .44, -400, -110, 330, -330),
    pliegoC2: [345, zt, 3.2, 0, 195, zt - 400, -95],
    ciudad: tt => { const u = ateTSK(tt, T.anota - .12, T.megusta - .15); return cEnc(lerp(-150, 150, u), 2900, .4, -400, 60, lerp(500, 760, u), -760); },
    mascara: [x2 + 10, z2, 4.6, -100, -10, z2 - 240, -100],
    claro: [150, zt, 1.9, -80, 30, zt - 560, -95],
    aduana: tt => cEnc(60, 5200, .55, -440, 0, lerp(3640, 3710, sm(ateTSK(tt, T.aduana, T.END))), -130),
  };
  const P = atePlanoSK(t, [[T.A, 'revela', 1], [B.tVuela, 'vuela', 1], [T.colas, 'colas', 1.02], [T.colas + 1.4, 'vertical', 1], [T.cartel, 'cartel', 1], [T.numero, 'disp', 1.03], [T.marcador, 'marc', 1.03], [T.suspiro - .08, 'alga', 1.04], [T.suspiro + 1.45, 'todos', 1],
    [T.aire - .12, 'aire', 1.04], [T.lee - .15, 'tablon', 1.03], [B.tPapel, 'papel', 1.03], [T.b12 + 2.9, 'tablon2', 1.04], [T.llorando - .12, 'dos', 1.03], [T.aguademar - .12, 'pliegoC', 1.04], [T.todos - .12, 'ancho', 1],
    [T.triplicado - .12, 'pliegoC2', 1.05], [T.anota - .12, 'ciudad', 1], [T.megusta - .15, 'mascara', 1.06], [T.claro - .12, 'claro', 1.03], [T.aduana, 'aduana', 1]]);
  camSet(ateCamSK(t, P, C)); fill('#06223a');
  const n = P.n, a = t - P.a, susp = t >= B.tTodos && t < B.tTodos + 1.44, tk = t < B.tSale ? .15 : t < B.tCoge ? .15 + .85 * ateTSK(t, B.tSale, B.tSale + .55) : .15 * ateTSK(t, B.tCoge + 1.4, B.tCoge + 2);
  let RS = null;
  bajamarSK(put, t, { turno: B.pasa18 ? { n: 18, de: 17, t0: B.t18 } : B.amaga ? { n: 17, de: 17, t0: B.t18 } : 17, ticket: tk,
    items: (put_, tt, D) => {
      /* las colas: el del alga suspira solo; luego, todos a la vez */
      ateColasSK(put_, t, D, susp ? { anim: 'suspira', t0: B.tTodos } : {}, t >= B.tAlga && t < B.tAlga + 1.44 ? { [B.ALGA]: { anim: 'suspira', t0: B.tAlga } } : null, 0, n === 'aduana' ? 600 : 0);
      if (susp) for (const [nom, k] of [['numero', 1], ['ventanilla', 2], ['vertical', 2], ['tubo', 2], ['diagonal', 2], ['calle', 3]]) for (const c of (nom === 'numero' ? bajColaSK(nom, 11, 95, 380) : bajColaSK(nom, 14, 100 * k, 150))) if (c.z - CAM.z > 100) bajBurbujasSK(put_, t, c.x + c.mira * 20, -c.alto - 46, c.z - 1, { t0: B.tTodos + .5, dur: .35, n: 7, r: 7, alto: 300, ancho: 26, sem: c.z + c.alto });
      /* gente que cruza la avenida con sus papeles */
      for (let i = 0; i < 3; i++) { const per = 23 + i * 8, u = (((t + i * 9) % per) + per) % per / per, dir = i % 2 ? -1 : 1, x = dir * (-760 + u * 1520), z = [1760, 3080, 4660][i]; if (z - CAM.z > 80) rep4SerSK(put_, t, 'pez' + (3 + i * 2), x, z, { sombraCol: '8,28,50', sombraA: .34, anim: 'andar', t0: i, dir, pos: false, habla: false }); }
      /* LOS TRES */
      let s = null, b = null, p = null; const lag = t >= T.b12 + 2 && t < T.triplicadoE + .4 ? (t >= T.llorando ? 2 : 1) : undefined, plH = ateHablaSK('pliego', t);
      if (n === 'revela') { const M = B.MIRAN; s = { x: M[0][0], z: M[0][1], vista: 'espalda', anim: 'reposo' }; b = { x: M[1][0], z: M[1][1], anim: 'mirar', dir: 1 }; p = { x: M[2][0], z: M[2][1], anim: 'reposo', dir: -1 }; }
      else if (n === 'cartel') { const db = Math.min(210, atePasoSK('brusca', 'andar', a, 0, 60)), dp = Math.min(120, atePasoSK('pliego', 'andar', a, 0, 80));
        s = { x: 20, z: -40 + atePasoSK('ski', 'alejarse', a, 'espalda', 26), vista: 'espalda', anim: 'alejarse', t0: P.a }; b = { x: -340 + db, z: 40, anim: db < 210 ? 'andar' : 'mirar', dir: 1, t0: db < 210 ? P.a : 0 }; p = { x: 270 - dp, z: -60, anim: dp < 120 ? 'andar' : 'reposo', dir: -1, t0: dp < 120 ? P.a : 0 }; }
      else if (n === 'disp' || n === 'todos' || n === 'aire' || n === 'tablon') { s = { x: xd, z: zd, anim: 'reposo', dir: n === 'disp' ? -1 : 1 }; b = { x: xb, z: zb, anim: 'masticar', dir: -1 };
        const u = ateTSK(t, B.tCorre, B.tLlega), corre = u > 0 && u < 1; p = { x: lerp(xp, xt, sm(u)), z: lerp(zp, zt, u), anim: corre ? 'andar' : u >= 1 ? 'emocionado' : 'reposo', dir: u > 0 ? 1 : -1, t0: corre ? B.tCorre : 0, k: corre ? 1.6 : undefined };
        if (n === 'tablon') s = null; }
      else if (n === 'tablon2' || n === 'pliegoC' || n === 'pliegoC2') p = { x: xt, z: zt, anim: 'emocionado', dir: 1 };
      else if (n === 'dos' || n === 'ancho' || n === 'ciudad' || n === 'claro') { s = { x: x2, z: z2, anim: 'reposo', dir: 1 }; b = { x: xb, z: zb, anim: 'masticar', dir: 1 }; p = { x: xt, z: zt, anim: n === 'claro' ? (plH ? 'hablar' : 'reposo') : 'emocionado', dir: n === 'dos' || n === 'claro' ? -1 : 1 }; }
      else if (n === 'mascara') s = { x: x2, z: z2, anim: 'reposo', dir: 1 };
      else if (n === 'aduana') { const ds = atePasoSK('ski', 'andarAgua', a, 'tres4', 26), db = Math.min(110, atePasoSK('brusca', 'andar', a, 0, 60)), dp = Math.min(90, atePasoSK('pliego', 'andar', a, 0, 80));   /* Pliego y Brusca llegan antes y esperan al que vadea */
        s = { x: 330 - ds, z: 4100 + ds * .5, anim: 'andarAgua', dir: -1, t0: P.a }; b = { x: 250 - db, z: 4180 + db * .5, anim: db < 110 ? 'andar' : 'mirar', dir: db < 110 ? -1 : 1, t0: db < 110 ? P.a : 0 };
        p = { x: 110 - dp, z: 4270 + dp * .45, anim: dp < 90 ? 'andar' : 'emocionado', dir: dp < 90 ? -1 : 1, t0: dp < 90 ? P.a : 0 }; }
      if (b) ateMonSK(put_, t, 'brusca', b.x, b.z, D.opcSK(b.x, b.z, { anim: b.anim, t0: b.t0 ?? 0, dir: b.dir }));
      if (p) { const o = { anim: p.anim, t0: p.t0 ?? 0, dir: p.dir, burb: .5 }; if (lag) o.lagrima = lag; ateMonSK(put_, t, 'pliego', p.x, p.z, D.opcSK(p.x, p.z, o)); }
      if (s) { RS = ateSkiSK(put_, t, s.x, s.z, D.opcSK(s.x, s.z, { anim: s.anim, t0: s.t0 ?? 0, dir: s.dir ?? 1, ...(s.vista ? { vista: s.vista } : {}) })); POS.grimr = POS.ski;
        /* el número: de la boca del dispensador a la mano */
        if (t >= B.tCoge && (n === 'disp' || n === 'todos' || n === 'aire') && RS && RS.mano && typeof rep4UtilSK === 'function') { const u = sm(ateTSK(t, B.tCoge, B.tCoge + .22)), bo = Q.DISPENSADOR.boca, m = RS.mano;
          rep4UtilSK(put_, t, 'numero', lerp(bo[0] + 10, m[0], u), lerp(-bo[1], m[1] + 6, u), s.z - 1.5, { sombra: false }); } }
    } });
  /* los insertos: el 8.412 recién cogido; el 8.412 frente al marcador */
  if (n === 'disp' && t >= B.tInserto && typeof rep4InsertoPintaSK === 'function') { const u = ateTSK(t, B.tInserto, B.tInserto + .12); rep4InsertoPintaSK('numero', { que: { n: '8.412' }, x: .77, y: lerp(.4, .34, sm(u)), esc: u < .5 ? 4 : 5, a: u }); }
  if (n === 'marc' && typeof rep4InsertoPintaSK === 'function') rep4InsertoPintaSK('numero', { que: { n: '8.412' }, x: .21, y: .74, esc: 3 });
  if (n === 'alga') ateOnoSK('uf.', t, B.tAlga + .45, AL.x + 46, 62, AL.z - 5, { k: .45, max: .8, dur: .9, rot: .05, sube: 30 });
  if (n === 'todos') ateOnoSK('UFFF.', t, B.tTodos + .45, -300, 190, 1350, { k: 1.1, max: 2.2, dur: 1.25, rot: -.04, sube: 30 });
  if (n === 'revela') ateAlgasVeloSK(t, ateTSK(t, T.A + .25, T.A + 2.5));
  if (n === 'papel' || n === 'tablon' || n === 'tablon2' || n === 'pliegoC2') POS.pliego = H * .3;
  if (n === 'ciudad') POS.grimr = POS.ski = H * .7;
  POS.grimr = POS.grimr ?? POS.ski;
}
/* =====================================================================
   LOS INSTANTES PARA EL SONIDO (api_c.txt): { SKMAR: {…}, SKBAJ: {…} }, en segundos de película; solo lo que la imagen fija de verdad.
   SKMAR  chof: SKI toca el agua · chofs: [Brusca, Pliego] · mofletes: el primer plano de los mofletes · brusca: las tres burbujas de su nariz
          pliego: [empieza a caer a plomo, se sale del cuadro por abajo (no se le ve tocar fondo: cuando llegamos ya está posado)]
          fondo: [se posa Brusca, se posa SKI] · pop · respira · mira: los tres cortes (el frasco, el mar, SKI) · cangrejito: lo escupe · pif
          (sin clave en api_c, propuestas) glub: Pliego se llena y se abre · pasa: Pliego pasa a plomo por delante de SKI y de los mirones
          blubs: las burbujas de «¡Blub!», «blub» y «¡Blub!» · vuelve: [el burbujero echa a andar a su mostrador, llega] · gotas: las 17 gotas en el mostrador
   SKBAJ  numero: sale el papel del dispensador · marcador: el marcador gira (amaga y vuelve al 17; o pasa al 18 si ATE_BAJ_SK.pasa18) · suspiro: el de TODA la cola
          (propuestas) algas: [se abre el telón de algas, abierto] · coge: SKI coge el papel · alga: el suspiro del pez del alga, solo
          corre: [Pliego sale corriendo al tablón, llega]
   ===================================================================== */
function ateTiemposSK() { const S = SKMAR, T = SKBAJ, M = ATE_MAR_SK, F = ATE_FONDO_SK, B = ATE_BAJ_SK, r = v => +(+v).toFixed(2);
  let tf = M.cae; for (; tf < S.blub; tf += .02) { const p = ateMarProfSK(tf); if (p.pliego > p.ski + 400) break; }
  const baj = { numero: r(B.tSale), suspiro: r(B.tTodos), algas: [r(T.A + .25), r(T.A + 2.5)], coge: r(B.tCoge), alga: r(B.tAlga), corre: [r(B.tCorre), r(B.tLlega)] }; if (B.pasa18 || B.amaga) baj.marcador = r(B.t18);
  return { SKMAR: { chof: r(S.chof), chofs: [r(S.chof + M.dB), r(S.chof + M.dP)], mofletes: r(S.mofletes + .1), brusca: M.nariz.map(d => r(S.brusca + d)), pliego: [r(M.cae), r(tf)],
      fondo: [r(F.tB), r(F.tS)], pop: r(S.pop), respira: r(S.respira + .1), mira: F.miras.map(r), cangrejito: r(S.cangrejito + F.dCan), pif: [r(S.encoge + .05)],
      glub: r(M.glub), pasa: r(ateMarPasaSK()), blubs: [r(S.blub + .05), r(S.blub + .55), r(S.blub2 + .1)], vuelve: [r(F.tVa), r(F.tVa + 1.6)], gotas: r(F.tGotas) },
    SKBAJ: baj }; }
