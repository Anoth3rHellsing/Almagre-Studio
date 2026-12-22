/* =====================================================================
   SKI · capítulo 5 «Los Huecos» · 57_climax.js (prefijo cli) · sceneVueltaSK(t), SKVUE: la vuelta
   La ola llega de canto por la derecha (56_ola.js), SKI corre a ponerle la espalda, Ganga se pone recta, Brusca embiste, Pliego calza, y los nueve
   Huecos caen de la balda, uno a uno, de puntal. El estado de cada uno sale de 58_vuelta.js (vueSkiBSK…, vista B); aquí se gira y se filma.
   Un plano = [t0, 'nombre', empuje]; CLI_PLANOS_SK[nombre](t, P) lo pinta entero y devuelve R (R.ski, R.M…).
   ===================================================================== */
let CLI_K_SK = null, CLI_T_SK = null;
const cliEncSK = () => CLI_T_SK || (CLI_T_SK = vueEncajesSK());
/* la cámara mirando a un sitio de la vista B girado phi: (bx, bz) el punto, ps la escala, yc / sy la altura, d la distancia, cy la altura de la cámara */
function cliCamSK(t, P, phi, bx, bz, ps, yc, sy, d, cy, o = {}) { const g = olaGiroSK(phi).p(bx, bz), k = lerp(1, P.k, sm(P.u)), c = almCamSK([g[0] + (o.dx || 0), g[1], ps, yc, sy, g[1] - d, cy, o.tx || 0]), sh = o.tiembla || 0;
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.5; q.ty += Math.cos(t * 57) * sh; } return q; }
const cliGolpeSK = (t, a, k, d = 5) => t >= a && t < a + 1.2 ? k * Math.exp(-(t - a) * d) : 0;
function cliTiembleSK(t) { const U = SKVUE, I = domMontonTiemposSK({ fila: VUE_FILA_SK }), E = cliEncSK(); let s = domTiembleSK(t) * 9 + cliGolpeSK(t, U.clac1, 16, 4) + cliGolpeSK(t, U.boing, 6) + cliGolpeSK(t, I.tope, 9) + cliGolpeSK(t, I.otra, 14, 4) + cliGolpeSK(t, U.clac2, 14, 4) + cliGolpeSK(t, U.crac, 5, 7); for (const e of E) s += cliGolpeSK(t, e, 7, 8); return s; }
const CLI_TONO_SK = 'pino', CLI_PF_SK = PI / 2;
/* la x (girada, de canto) por donde va la ola: la cima de la que está cayendo */
function cliOlaXSK(t) { const C = clacsSK().filter(c => c.t >= SKVUE.llegan + .3 && c.t <= SKVUE.clac1 + .01), n = C.length, K = C.map((c, i) => [c.t, 350 + 220 * (n - 1 - i)]); return vueKfSK(t, K, false); }
/* el montón de canto con SKI pequeño o cerca */
function cliCantoSK(t, cam, o = {}) { return olaMontonSK(t, cam, { phi: CLI_PF_SK, ancho: 600, tono: CLI_TONO_SK, huecos: false, ...o, fondo: { sol: [.62, .44, .7], ...(o.fondo || {}) } }); }
function cliEscorzoSK(t, cam, phi, o = {}) { return olaMontonSK(t, cam, { phi, ancho: 1060, sep: 104, tono: CLI_TONO_SK, ...o, fondo: { sol: [.5, .42, .8], ...(o.fondo || {}) } }); }
/* SKI de carrera hacia la estantería, y la vuelta para ponerle la espalda (de canto) */
function cliSkiCorreSK(t, M) { const U = SKVUE, p = M.ski.pie, t0 = U.planta - 1.5, tv = U.planta - .22, x0 = p[0] - 620;
  if (t < tv) return { x: lerp(x0, p[0] - 26, vueTSK(t, t0, tv)), dir: 1, anim: 'correr', expr: 'alarma', recta: undefined };
  const u = vueTSK(t, tv, U.planta); return { x: lerp(p[0] - 26, p[0], u), dir: u < .5 ? 1 : -1, anim: u < .5 ? 'miraAtras' : 'aguanta', expr: 'alarma', y: 14 * Math.sin(u * PI) }; }
/* Brusca de canto: carrerilla, topetazo y se queda mirando si ha servido */
function cliBruSK(put_, t, D, M) { const I = M.I, U = SKVUE, xe = M.G.pie[0] - 78 - 8, z = 150, f = vueTSK(t, I.tope - .55, I.tope); let q;
  if (t < U.topetazo + .5) q = { x: xe - 420, anim: 'carrerilla', t0: U.topetazo }; else if (t < I.tope) q = { x: lerp(xe - 420, xe, f * f), anim: 'embiste', t0: I.tope - .6 }; else q = { x: xe - 16 * Math.sin(clamp((t - I.tope) / .5) * PI), anim: t < I.tope + 1.1 ? 'topetazo' : 'digna', t0: I.tope };
  if (t >= U.topetazo + .5 && t < I.tope) for (let k = 0; k < 3; k++) olaPolvoSK(put_, t, U.topetazo + .55 + k * .17, lerp(xe - 420, xe, Math.pow((k * .17 + .05) / .55, 2)) - 40, z + 4, { r: 46, n: 4, dur: .7, sem: 20 + k });
  const { x, ...w } = q; return vueMonSK(put_, t, 'brusca', x, z, D, { ...olaOpcSK(), dir: 1, ...w, y: 0 }); }
/* Pliego de canto: a saltitos hasta el canto que se ha levantado, y se cuela debajo */
function cliPliSK(put_, t, D, M) { const U = SKVUE, G = M.G, p = G.P(0, -G.F2, 0), xc = p[0] + 6, z = 185, u = vueTSK(t, U.calzo, U.calzo + .6), h = Math.abs(Math.sin(u * PI * 3)) * 16 * (u < 1 ? 1 : 0);
  return vueMonSK(put_, t, 'pliego', lerp(xc + 210, xc + 14, u), z, D, { ...olaOpcSK(), dir: -1, y: h, anim: u < 1 ? 'saltitos' : vueHablaSK('pliego', t) ? 'hablar' : 'calzo', t0: U.calzo + .6 }); }
/* en la balda (vista A): el de guardia tiembla con cada golpe, se decide y se cae */
function cliGuardiaSK(t, st, te) { const U = SKVUE, a = t - U.guardia, i = 1; if (t < U.guardia - .1) return; st.nichos[i] = false; st.huecos = (st.huecos || []).filter(h => h.i !== i); if (t > te) return;
  const tc = te - .8, tem = a < 0 ? 0 : clamp(a / .5), v = t < tc ? .035 * Math.sin(t * 46) * tem + .05 * sm(clamp((t - tc + .35) / .3)) : .05 + 1.0 * Math.pow(vueTSK(t, tc, te - .1), 1.7), dt = Math.max(0, t - tc - .16);
  st.huecos.push({ i, x: vueNichoXSK(i), z: lerp(1622, 1560, sm(vueTSK(t, tc - .3, tc + .12))), y: 135 - 1300 * dt * dt, vuelco: Math.abs(v), hacia: v < 0 ? -1 : 1, sombra: false, lote: lotesSK(t)[i] ? i + 1 : 0 }); }
/* las grietas de la madera donde falta uno: rayas de luz que crecen con cada crujido (en la cara de la estantería) */
function cliGrietasSK(put_, t, M, i) { const U = SKVUE, s = M.sitios[i], u = Math.floor(vueTSK(t, U.falta - .1, U.falta + 1.3) * 5) / 5; if (u <= 0) return; put_(s.pie[2] + 4, () => { ctx.save(); ctx.lineCap = 'square';
    for (const [col, w] of [['rgb(18,12,14)', 5], ['rgb(214,190,150)', 1.6]]) { ctx.strokeStyle = col; for (let k = 0; k < 5; k++) { let q = [0, 0]; ctx.beginPath(); const an = -PI / 2 + (k - 2) * .72 + (hsh(k, 4) - .5) * .5, n = 5; for (let j = 0; j <= n * u; j++) { const c = M.G.P(s.l + q[0], M.G.F2, 150 + q[1]), p = PJ(c[0], c[1], c[2] - .5); if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); q = [q[0] + Math.cos(an) * 17 + (hsh(k, j) - .5) * 16, q[1] + Math.sin(-an) * 15 + (hsh(k, j + 9) - .5) * 12]; } ctx.lineWidth = Math.max(1 / U_SK(), w * PS(s.pie[2]) * .9); ctx.stroke(); } } ctx.restore(); }); }
const U_SK = () => U;
/* la Recolectora en la nave a contraluz (fuera del montón) */
function cliRecSK(put_, t, x, z, D, o) { return recolectoraSK(put_, t, x, z, { luz: 1, dentro: true, dir: 1, ...o }); }

const CLI_PLANOS_SK = {
  /* todos vuelven la cabeza hacia el ruido */
  reac: (t, P) => { const st = vueEstVueASK(t); st.ski.anim = 'miraAtras'; st.ski.t0 = P.a + .15; return vueNaveSK(t, vueCamSK(t, P, { reac: [330, 1000, 2.5, -95, 30, 420, -95] }, { tiembla: cliTiembleSK(t) * .4 }), st, { vista: 'balda' }); },
  /* la taza: un anillo por cada clac */
  taza: (t, P) => { const st = vueEstVueASK(t); st.ski = st.pliego = st.brusca = null; const C = clacsSK().filter(c => c.t > P.a - .4 && c.t < P.b + .2).map(c => c.t); st.mesa = { servida: true, tiembla: 1, salto: C }; return vueNaveSK(t, vueCamSK(t, P, { taza: [505, 1040, 6.6, -90, 20, 760, -92] }, { tiembla: cliTiembleSK(t) * .8 }), st, { vista: 'balda' }); },
  /* la ola, de canto: la cámara corre con ella */
  ola: (t, P) => { const x = cliOlaXSK(t); return cliCantoSK(t, cliCamSK(t, P, 0, 0, 0, 1.12, -118, 70, 1000, -90, { dx: x - 150 + 350 - 350, tiembla: cliTiembleSK(t) }), { sinSki: true, fondo: { sol: [.7, .42, .75] } }); },
  corre: (t, P) => cliCantoSK(t, almCamSK([...(() => { const u = vueTSK(t, P.a, SKVUE.planta); return [lerp(-250, 250, u), 240, lerp(2.0, 2.3, sm(u)), -100, 70, -640, -52, lerp(-300, -90, sm(u))]; })()]), { ski: cliSkiCorreSK }),
  planta: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 3.3, -100, 20, 760, -96, { dx: 40, tiembla: cliTiembleSK(t) }), { ski: () => t < P.a + .75 ? { anim: 'aguanta', expr: 'alarma', dir: -1 } : { anim: 'miraAtras', t0: P.a + .7, expr: 'alarma', dir: -1 } }),
  llega: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 1.35, -128, 80, 800, -40, { dx: 190, tiembla: cliTiembleSK(t) * 1.3 }), { ski: () => ({ anim: 'aguanta', expr: 'alarma', dir: -1 }) }),
  impacto: (t, P) => { const e = t - P.a; return cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 2.05 + .35 * Math.exp(-e * 9), -112, 50, 760, -70, { dx: 45, tiembla: cliTiembleSK(t) }), { ski: () => ({ expr: 'dolor' }), extra: (p_, tt, D, R) => { olaPolvoSK(p_, tt, P.a, R.skiP[0] + 20, R.skiP[1] + 30, { r: 90, n: 6, dur: 1.4 }); olaAstillasSK(p_, tt, P.a, R.M.G.cima[0], 230, R.skiP[1], { n: 26, dx: -120 }); olaSudorSK(p_, tt, R.skiP[0], 128, R.skiP[1]); } }); },
  ganga: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 3.0, -92, 30, 800, -86, { dx: 20, tiembla: cliTiembleSK(t) }), { extra: (p_, tt, D, R) => olaSudorSK(p_, tt, R.skiP[0], 122, R.skiP[1]) }),
  /* la hoja, de muy cerca: se endereza */
  recta: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, lerp(5.6, 4.6, sm(vueTSK(t, P.a, SKVUE.recta + .5))), -72, 95, 860, -72, { dx: 14, tiembla: cliTiembleSK(t) }), {}),
  boing: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 2.4, -105, 40, 760, -80, { dx: 30, tiembla: cliTiembleSK(t) }), { extra: (p_, tt, D, R) => { olaPolvoSK(p_, tt, SKVUE.boing + .1, R.skiP[0] - 34, R.skiP[1] - 4, { r: 70, n: 6, dur: 1.2 }); olaSudorSK(p_, tt, R.skiP[0], 122, R.skiP[1]); } }),
  bru: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 1.95, -98, 60, 760, -60, { dx: lerp(-190, -60, sm(vueTSK(t, P.a + .4, P.a + 1.2))), tiembla: cliTiembleSK(t) }), { extra: (p_, tt, D, R) => { cliBruSK(p_, tt, D, R.M); olaAstillasSK(p_, tt, R.M.I.tope, R.M.G.pie[0], 80, 150, { n: 16, dx: -160 }); } }),
  pliC: (t, P) => cliCantoSK(t, (() => { const c = cliCamSK(t, P, 0, 350, 185, 3.7, -58, 60, 760, -46, { dx: 98, tiembla: cliTiembleSK(t) }); return c; })(), { extra: (p_, tt, D, R) => { cliPliSK(p_, tt, D, R.M); olaPolvoSK(p_, tt, SKVUE.calzo + .6, 420, 180, { r: 40, n: 4, dur: .9 }); } }),
  /* otra: vuela por encima y cae */
  otra: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 1.12, -150, 90, 900, -30, { dx: 150, tiembla: cliTiembleSK(t) }), { extra: (p_, tt, D, R) => { cliPliSK(p_, tt, D, R.M); } }),
  aprieta: (t, P) => cliCantoSK(t, cliCamSK(t, P, CLI_PF_SK, 410, 205, 3.7, -100, 0, 800, -92, { dx: 12, tiembla: cliTiembleSK(t) + 1.2 }), { ski: () => ({ expr: 'dolor' }), extra: (p_, tt, D, R) => olaSudorSK(p_, tt, R.skiP[0], 118, R.skiP[1], { n: 7 }) }),
  /* el de guardia se decide */
  guardia: (t, P) => { const te = cliEncSK()[0], st = vueEstVueASK(t); cliGuardiaSK(t, st, te); const c = vueTSK(t, te - .5, te - .05); return vueNaveSK(t, vueCamSK(t, P, { guardia: [-745, 1610, 3.5, lerp(-222, -90, c * c), 10, 1020, -215] }, { tiembla: 1.5 + cliTiembleSK(t) * .3 }), st, { vista: 'balda', tiembla: 2 }); },
  encaja: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .5, 350, 205, 2.5, -100, 30, 760, -70, { dx: -4, tiembla: cliTiembleSK(t) }), .5),
  dosG: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 358, 205, 3.3, -98, 8, 820, -92, { tiembla: cliTiembleSK(t) }), .28),
  mira: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 405, 205, 7.4, -122, -30, 900, -112, { tiembla: cliTiembleSK(t) }), .28),
  /* los demás, en la balda, vistos desde donde está él */
  demas: (t, P) => { const st = vueEstVueASK(t); return vueNaveSK(t, vueCamSK(t, P, { demas: [lerp(-700, -420, P.u), 1622, 2.5, -205, 30, 1000, -60] }, { tiembla: 1.2 }), st, { vista: 'balda', tiembla: 1.5 }); },
  grita: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 395, 205, 4.1, -104, 20, 860, -100, { tiembla: cliTiembleSK(t) + 1 }), .28, { ski: () => ({ expr: 'alarma' }) }),
  bruE: (t, P) => { const st = vueEstVueASK(t); return vueNaveSK(t, vueCamSK(t, P, { bruE: [vueBruAXSK(t) + 95, 1605, 2.9, -205, 20, 1000, -190] }, { tiembla: 2 + cliTiembleSK(t) * .3 }), st, { vista: 'balda', tiembla: 2 }); },
  cae: (t, P) => { const s = P.sitio, bx = 890 - 120 * s; return cliEscorzoSK(t, cliCamSK(t, P, .42, bx - 20, 205, 3.3, -100, 20, 820, -80, { tiembla: cliTiembleSK(t) }), .42); },
  llueven: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .3, lerp(520, 400, P.u), 205, lerp(1.75, 1.45, P.u), -115, 60, 780, -60, { tiembla: cliTiembleSK(t) }), .3),
  hueco: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .3, -70, 190, 3.2, -110, 20, 800, -90, { tiembla: 1.5 + cliGolpeSK(t, P.a + .25, 5) + cliGolpeSK(t, P.a + .85, 6) }), .3, { extra: (p_, tt, D, R) => { cliGrietasSK(p_, tt, R.M, 8); olaAstillasSK(p_, tt, P.a + .25, R.M.sitios[8].apoyo[0], 150, R.M.sitios[8].pie[2] - 6, { n: 10, f: .6 }); olaAstillasSK(p_, tt, P.a + .85, R.M.sitios[8].apoyo[0], 150, R.M.sitios[8].pie[2] - 6, { n: 14, f: .7, sem: 3 }); } }),
  /* la Recolectora: la cara primero, luego lo que lleva dentro */
  recCara: (t, P) => olaEscenaSK(t, cliCamSK(t, P, 0, 0, 500, 3.7, -262, -95, 800, -225, { dx: 128 }), { sol: [.4, .4, .8], calido: .5, cerca: 1 }, (p_, tt, D) => ({ rec: cliRecSK(p_, tt, 0, 500, D, { anim: vueHablaSK('recolectora', tt) ? 'hablar' : 'reposo', haciaM: [420, 118, 480] }) })),
  recPanza: (t, P) => { const te = SKVUE.blup - .88; return olaEscenaSK(t, cliCamSK(t, P, 0, 0, 500, lerp(3.4, 5.2, sm(vueTSK(t, P.a, te + .3))), -120, 20, 800, -120, { dx: 20, tiembla: t > te ? 2 : 0 }), { sol: [.45, .45, .8], calido: .5, cerca: 1 }, (p_, tt, D) => ({ rec: cliRecSK(p_, tt, 0, 500, D, tt < te ? { anim: 'reposo', haciaM: [420, 118, 480] } : { anim: 'blup', u: vueTSK(tt, te, te + 1.6) }) })); },
  blup: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .3, lerp(-190, -90, vueTSK(t, P.a, P.a + .5)), 190, 2.3, -110, 40, 800, -80, { tiembla: cliTiembleSK(t) }), .3, { extra: (p_, tt, D, R) => { const s = R.M.sitios[8], te = SKVUE.blup - .88; cliRecSK(p_, tt, s.pie[0] - 430, s.pie[2] + 20, D, { anim: 'reposo', dentro: false, haciaM: [s.pie[0], 118, s.pie[2]] }); } }),
  /* LOS DIEZ: del primero, de muy cerca, a todos, con la luz detrás */
  diez: (t, P) => { const u = sm(vueTSK(t, P.a, P.a + 3.6)); return cliEscorzoSK(t, cliCamSK(t, P, .42, lerp(800, 352, u), lerp(215, 205, u), lerp(3.6, 1.44, u), lerp(-108, -118, u), lerp(10, 66, u), lerp(620, 800, u), lerp(-60, -28, u), { tiembla: cliTiembleSK(t) }), .42, { fondo: { sol: [.46, .4, lerp(.7, 1.05, u)], brillo: 1 + .5 * u, haces: 1 + .8 * u, cerca: 1 } }); },
  ultima: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .3, 360, 205, 1.4, -128, 80, 800, -40, { tiembla: cliTiembleSK(t) }), .3, { extra: (p_, tt, D, R) => { for (const s of R.M.sitios) olaPolvoSK(p_, tt, SKVUE.clac2 + .06 * (s.i % 3), s.apoyo[0], s.pie[2] - 5, { y: s.apoyo[1], r: 60, n: 4, dur: 1.4, sem: s.i + 40, a: .4 }); } }),
  tres: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 400, 205, 2.9, -102, -50, 820, -92, { tiembla: cliTiembleSK(t) }), .28, { extra: cliPelusaSK }),
  skiC: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 402, 205, 4.3, -112, 8, 860, -106, { tiembla: cliTiembleSK(t) }), .28, { extra: cliPelusaSK }),
  cara: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 406, 205, 6.4, -124, -10, 940, -118, { tiembla: cliTiembleSK(t) }), .28, { extra: cliPelusaSK }),
  /* el hombro: el crac y el éter subiendo por la tela */
  hombro: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .28, 414, 205, 7.6, -98, 0, 940, -98, { tiembla: cliTiembleSK(t) * 1.4 }), .28, { extra: (p_, tt, D, R) => { cliPelusaSK(p_, tt, D, R); cliEterSK(p_, tt, R); } }),
  fondo: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .72, 430, 205, 2.5, -104, 14, 820, -78, { dx: 20, tiembla: cliTiembleSK(t) }), .72, { extra: cliPelusaSK }),
  fila: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .3, 360, 205, 1.62, -115, 50, 800, -50, { tiembla: cliTiembleSK(t) }), .3, { extra: cliPelusaSK }),
  alto: (t, P) => cliEscorzoSK(t, cliCamSK(t, P, .36, lerp(380, 300, P.u), 205, lerp(1.2, .82, sm(P.u)), -120, lerp(80, 130, P.u), 900, lerp(-90, -300, sm(P.u))), .36, { extra: cliPelusaSK, fondo: { haces: 1.3 } }) };
/* la pelusa que se le queda en la cabeza */
function cliPelusaSK(put_, t, D, R) { if (t < SKVUE.polvo + .3 || !R.skiP) return; const cb = R.ski && R.ski.cabeza; huePelAterrizaSK(put_, t, SKVUE.polvo + .5, cb ? cb[0] : R.skiP[0], cb ? cb[1] + 16 : 146, R.skiP[1] - .5, { sem: 5 }); }
/* chispas de éter negro y violeta que suben por el hombro derecho y se cierran */
function cliEterSK(put_, t, R) { const U = SKVUE, a = t - U.crac; if (a < 0 || !R.skiP) return; const h = R.ski && R.ski.hombroD, x = h ? h[0] : R.skiP[0] + 12, y = h ? h[1] : 96, z = R.skiP[1] - 2;
  put_(z - 2, () => { const u = PS(z) * U_SK(), e = Math.max(2, Math.round(u * 1.3)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const k = Math.exp(-a * 5), p0 = toPx(PJ(x, -y, z)), r = u * (30 + 60 * k); ctx.globalAlpha = .5 * k + .35 * (t > U.eter ? 1 - vueTSK(t, U.eter + 1.6, U.eter + 2.4) : 0); ctx.drawImage(almBlobSK([150, 96, 255]), p0[0] - r, p0[1] - r, r * 2, r * 2); ctx.globalCompositeOperation = 'source-over';
    if (t > U.eter) for (let i = 0; i < 26; i++) { const ph = ((t - U.eter) * (.7 + .5 * hsh(i, 2)) + hsh(i, 3)) % 1, an = hsh(i, 5) * TAU, rr = 34 * (1 - ph), q = toPx(PJ(x + Math.cos(an) * rr, -(y + Math.sin(an) * rr * .8), z)); ctx.globalAlpha = Math.sin(ph * PI) * (1 - vueTSK(t, U.eter + 1.9, U.eter + 2.4)); ctx.fillStyle = i % 3 ? 'rgb(28,16,52)' : 'rgb(190,160,255)'; ctx.fillRect(Math.round(q[0]), Math.round(q[1]), e * 2, e * 2); } ctx.restore(); T0(); }); }

function cliListaSK() { if (CLI_K_SK) return CLI_K_SK; const S = SKVUE, E = cliEncSK(), F = VUE_FILA_SK, I = domMontonTiemposSK({ fila: F });
  const K = [[S.A, 'reac', 1.04], [S.llegan + .85, 'taza', 1.03], [S.llegan + 1.6, 'ola', 1.02], [S.planta - 1.5, 'corre', 1], [S.planta, 'planta', 1.1], [S.clac1 - .42, 'llega', 1.05], [S.clac1, 'impacto', 1.02], [S.ganga, 'ganga', 1.04], [S.ganga + 1.0, 'recta', 1.02],
    [S.boing, 'boing', 1.02], [S.topetazo, 'bru', 1.02], [S.calzo, 'pliC', 1.04], [S.nobasta, 'otra', 1.02], [I.otra + .45, 'aprieta', 1.08], [S.guardia, 'guardia', 1.02], [E[0] - .3, 'encaja', 1.03], [S.lomira, 'dosG', 1.04],
    [S.entiende, 'mira', 1.04], [S.entiende + .5, 'demas', 1.02], [S.tiralos - .16, 'grita', 1.03], [S.caen, 'bruE', 1], [E[1] - .28, 'cae', 1.02, F[1]], [E[2] - .28, 'cae', 1.02, F[2]], [E[3] - .28, 'cae', 1.02, F[3]], [E[3] + .4, 'llueven', 1.02],
    [S.falta, 'hueco', 1.03], [S.permitame, 'recCara', 1.02], [S.permitame + 2.0, 'recPanza', 1.02], [S.blup, 'blup', 1.02], [S.diez, 'diez', 1.02], [S.clac2, 'ultima', 1.01], [S.polvo, 'tres', 1.04], [S.somos - .16, 'skiC', 1.05], [S.nada, 'cara', 1.02], [S.eso, 'skiC', 1.03],
    [S.crac, 'hombro', 1.04], [S.hombro - .16, 'skiC', 1.02], [S.mueve, 'tres', 1.1], [S.duele - .16, 'skiC', 1.03], [S.momento, 'fila', 1.02], [S.bueno, 'cara', 1.05], [S.simetrico, 'dosG', 1.03], [S.viaje, 'viaje', 1], [S.eco, 'fila', 1.02], [S.quehasido, 'skiC', 1.03],
    [S.frio6, 'cara', 1.05], [S.siempre, 'dosG', 1.04], [S.correcto, 'cara', 1.02], [S.quepasa, 'skiC', 1.03], [S.frio7, 'cara', 1.05], [S.calla, 'alto', 1]];
  return (CLI_K_SK = K); }
/* en qué lado va el bocadillo de cada plano: 1 arriba (abajo está lo que importa), 0 abajo */
const CLI_ARRIBA_SK = new Set(['recta', 'ganga', 'boing', 'pliC', 'dosG', 'grita', 'skiC', 'cara', 'fondo', 'fila', 'hombro']);
function sceneVueltaSK(t) { const S = SKVUE, K = cliListaSK(), P = vuePlanoSK(t, K), n = P.n; P.sitio = K[P.i][3]; SHX = 0; SHY = 0; let R = {};
  if (n === 'viaje') almViajeSK(put, t, { t0: S.viaje, dur: S.plop - S.viaje, llena: S.plop, escribe: S.escribe, items: () => { } });
  else { R = CLI_PLANOS_SK[n](t, P) || {}; const M = R.M, I = domMontonTiemposSK({ fila: VUE_FILA_SK });
    if (n === 'ola' || n === 'corre' || n === 'llega') { /* el clac de cada ficha, donde pega */ const C = clacsSK().filter(c => c.t >= S.llegan + .3 && c.t < S.clac1 - .01); C.forEach((c, j) => { if (t >= c.t && t < c.t + .5) vueOnoSK('¡CLAC!', t, c.t, cliOlaXSK(c.t) - 130, 262, 180, { k: 1.0, max: 1.3, dur: .5, rot: j % 2 ? .08 : -.1 }); }); }
    if (n === 'impacto') { olaRayasSK(t, S.clac1, .45, .56, .5); olaGolpeSK(t, S.clac1); if (R.skiP) vueOnoSK('¡CLAC!', t, S.clac1, R.skiP[0] - 190, 175, R.skiP[1], { k: 1.6, max: 2.1, dur: 1, rot: -.12 }); }
    if (n === 'recta' && M && t >= S.recta - .1) { const a = t - S.recta, p = toPx(PJ(M.ganga.pie[0] + (M.ganga.punta[0] - M.ganga.pie[0]) * clamp(a / .5), -40 - 60 * clamp(a / .5), R.skiP[1])); if (a > 0 && a < .7) { const r = H * .16 * Math.sin(clamp(a / .7) * PI); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(almBlobSK([255, 250, 226]), p[0] - r, p[1] - r, r * 2, r * 2); ctx.restore(); T0(); } }
    if (n === 'boing' && M) { vueOnoSK('¡BOING!', t, S.boing, R.skiP[0] + 60, 165, R.skiP[1], { k: 1.1, max: 1.7, rot: .12, dur: 1 }); }
    if (n === 'bru' && M) { olaGolpeSK(t, I.tope, .6); olaRayasSK(t, I.tope, .35, .5, .56, { a: .5 }); vueOnoSK('¡PUM!', t, I.tope, M.G.pie[0] - 120, 170, 150, { k: 1.6, max: 2 }); }
    if (n === 'otra' && M) { olaGolpeSK(t, I.otra, .8); vueOnoSK('¡CLAC!', t, I.otra, 330, 330, 240, { k: 2.2, max: 2, rot: .08 }); }
    if (n === 'encaja' && M) { olaGolpeSK(t, cliEncSK()[0], .8); const s = M.sitios[VUE_FILA_SK[0]]; olaRayasSK(t, cliEncSK()[0], .4, .42, .5, { a: .6 }); vueOnoSK('¡TOC!', t, cliEncSK()[0], s.apoyo[0] - 110, 205, s.pie[2], { k: 1.3, max: 1.9 }); }
    if ((n === 'cae' || n === 'llueven' || n === 'bruE') && M) cliEncSK().forEach((e, k) => { if (k && k < 8 && t >= e && t < e + .5) { const s = M.sitios[VUE_FILA_SK[k]]; olaGolpeSK(t, e, n === 'cae' ? .5 : .25); vueOnoSK('¡TOC!', t, e, s.apoyo[0] - 40, 205 + 14 * (k % 2), s.pie[2], { k: n === 'cae' ? 1.2 : 1.5, max: 1.5, dur: .5, rot: k % 2 ? .1 : -.1 }); } });
    if (n === 'hueco' && M) { const s = M.sitios[8]; vueOnoSK('¡CREC!', t, P.a + .25, s.apoyo[0] - 60, 170, s.pie[2] - 8, { k: .8, dur: .55 }); vueOnoSK('¡CRREC!', t, P.a + .85, s.apoyo[0] + 20, 185, s.pie[2] - 8, { k: 1, rot: .08 }); }
    if (n === 'blup' && M) { const s = M.sitios[8]; vueOnoSK('¡BLUP!', t, S.blup, s.pie[0] - 210, 235, s.pie[2] - 30, { k: 1.2, max: 1.8 }); vueOnoSK('¡TOC!', t, cliEncSK()[8], s.apoyo[0], 150, s.pie[2], { k: 1 }); }
    if (n === 'ultima' && M) { olaGolpeSK(t, S.clac2, .7); vueOnoSK('¡CLAC!', t, S.clac2, 330, 360, 260, { k: 2.4, max: 2.2 }); }
    if (n === 'hombro' && R.skiP) { olaGolpeSK(t, S.crac, .5); vueOnoSK('¡CRAC!', t, S.crac, R.skiP[0] - 34, 122, R.skiP[1] - 6, { k: .7, max: 1.9, rot: .08, dur: .9 }); }
    const ru = runasFrioSK(t); if (ru > .02 && R.ski) vueFrioLuzSK(t, ru, R.ski.cara); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (CLI_ARRIBA_SK.has(n) ? .7 : .3);
  fadeTo('#000', 1 - vueTSK(t, S.A, S.A + .3)); fadeTo('#000', vueTSK(t, S.END - .4, S.END)); }
LOAD_SK.push(['Empujando estanterías…', () => { CLI_K_SK = CLI_T_SK = null; const P0 = POS; for (const t of [SKVUE.planta - .5, SKVUE.diez + 2]) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
