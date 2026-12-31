/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · 6 · APROXIMADAMENTE (D47) · sceneAproxSK (SKAPR) · apxTiemposSK() · prefijo apx / APX_
   Tres partes. EL CUENTO: Pliego lee un contrato y los va durmiendo, siempre con el mismo plano, el mismo corte y el mismo retraso; la cuarta vez, dos ojos abiertos.
   EL BRAZO: Merma dormida en la palma izquierda lo deja clavado, y de ahí sale todo lo demás. EL TARRO: a oscuras, su espalda, la mano con Merma y la etiqueta; ninguna cara de SKI de cerca.
   SKI está en el suelo (170, 640), de cara a la balda; el tarro de Tara, a cuatro metros. El tarro lo mueve el decorado (tarroTaraSK); el brazo sale de aquí (apxBrazoSK).
   ===================================================================== */
const APX_SK = { pl: null };
const apxClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, apxSuSK = u => { u = apxClSK(u); return u * u * (3 - 2 * u); }, apxTrSK = (t, a, b) => apxSuSK((t - a) / Math.max(1e-6, b - a)), apxLiSK = (t, a, b) => apxClSK((t - a) / Math.max(1e-6, b - a));
const apxMzSK = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);

/* =====================================================================
   1 · LOS PLANOS: [desde, nombre]
   ===================================================================== */
function apxPlanosSK() { if (APX_SK.pl) return APX_SK.pl; const A = SKAPR; return APX_SK.pl = [
  /* el cuento */ [A.A, 'general'], [A.alcoba + 2.35, 'escuchan'], [A.etiquetas, 'etiquetas'], [A.clausula - .1, 'lee'], [A.taradu, 'cae1'], [A.considerando - .1, 'lee2'], [A.dosdu, 'cae2'], [A.acaba - .15, 'acaba'], [A.merma, 'despierta'],
  /* la palma */ [A.merma + 1.55, 'sienta'], [A.palma + .1, 'palma'], [A.nota + .1, 'nota'], [A.gramos - .1, 'gramos'], [A.quieto - .1, 'quieto'],
  /* el tarro de Tara */ [A.tarro - .05, 'borde'], [A.mira, 'mira'], [A.puedes - .15, 'puedes'],
  /* el brazo */ [A.cae + .06, 'brazo'], [A.coloca - .05, 'coloca'], [A.apaga - .45, 'vela'], [A.apaga + 1.12, 'vuelve'],
  /* lo que ha costado */ [A.visto - .05, 'visto'], [A.mandado - .12, 'mandado'], [A.pedido - .1, 'pedido'], [A.piernas - .05, 'piernas'], [A.quita - .1, 'dormido'], [A.vuelvenp, 'crecen'],
  /* el tarro grande */ [A.grande, 'oscuras'], [A.grande + 2.1, 'grande'], [A.etiqueta, 'etiqueta'], [A.senor - .15, 'senor'], [A.quesenor - .1, 'quesenor'], [A.cuandoacabe - .12, 'cuando'], [A.esusted - .12, 'esusted'], [A.tarda, 'tarda'], [A.aprox - .1, 'aprox'],
  /* los nueve */ [A.nueve, 'nueve'], [A.jueves - .12, 'jueves'], [A.cuentan, 'cuentan'], [A.piedra - .1, 'piedra'], [A.suenio - .14, 'suenio'], [A.suenio + .98, 'redondo'], [A.levanta - .1, 'levanta']]; }
function apxPlanoSK(t) { const L = apxPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : SKAPR.END; return { n: L[i][1], i, a, b, e: t - a, u: (t - a) / (b - a) }; }

/* =====================================================================
   2 · LOS TIEMPOS FINOS (los lee la música: 65_musica.js)
   ===================================================================== */
function apxTiemposSK() { const A = SKAPR, br = apxBrazoRitmoSK(); return { SKAPR: {
  duermen: [A.taradu + .42, A.dosdu + .42, A.dosdu + .5],      /* caen Tara; Neto y Bruto, a la vez */
  sienta: A.merma + 2.2,                                        /* SKI toca el suelo */
  palma: A.palma + .3,                                          /* Merma sube a la palma */
  da: A.palma + 1.5,                                            /* da la vuelta */
  posa: A.palma + 3.45,                                         /* se enrosca y se queda quieta */
  tiembla: [A.palma + 3.75, A.nota + 1.5],                      /* tiembla… y ya no */
  roza: [A.tarro + 1.2, A.tarro + 2.6, A.mira - .6, A.puedesE - .4],   /* el tarro de Tara: un dedo, otro, medio tarro, un poco más */
  miradas: [A.mira + .05, A.mira + .9, A.mira + 1.7],           /* el tarro, Merma, la mano negra */
  cae: A.cae + .1,                                              /* el tarro vuelca y cae */
  sale: br.sale, lanza: br.lanza,                               /* el brazo arranca… y se lanza */
  coge: A.cruza + .35,                                          /* lo coge, a un palmo del suelo */
  sube: [A.cruza + .8, A.coloca + 1],                           /* lo sube, sin prisa */
  coloca: A.coloca + 1,                                         /* lo deja en la balda */
  taza: br.taza,                                                /* le endereza la taza a Bruto */
  sopla: A.apaga + .6,                                          /* pellizca la mecha: la alcoba se queda azul */
  vuelve: [A.apaga + 1.15, A.apaga + 2.5],                      /* el brazo, de vuelta */
  encoge: [A.cae + .3, A.cruza + .5],                           /* mientras, las piernas menguan (sin que se diga) */
  cruzan: [A.piernas + .25, A.piernas + .74, A.piernas + 1.2],  /* quiere cruzarlas y no llegan: tres intentos */
  caen: [A.piernas + .69, A.piernas + 1.16, A.piernas + 1.74],   /* y el talón, al suelo, tres veces */
  vuelven: [A.vuelvenp, A.vuelvenp + 2.4],                      /* las piernas vuelven */
  ojos: [A.vuelvenp, A.grande + 1],                             /* los ojos se hacen a lo oscuro */
  grande: A.grande + 2.1,                                       /* el tarro grande, entero */
  nombre: A.etiqueta, pesos: A.etiqueta + 2.7,                  /* la etiqueta: el nombre · los pesos tachados */
  tarros: Array.from({ length: 9 }, (_, i) => A.nueve + .35 + i * .33),   /* los nueve, uno por uno: un brillo cada uno */
  cuenta: Array.from({ length: 9 }, (_, i) => A.cuentan + .3 + i * .3),   /* SKI los cuenta */
  gota: A.jueves + 5.44,                                        /* el trapo de los jueves: una gota, al suelo, ya callado Bruto */
  runas: A.suenio - .02,                                        /* todas las runas: el golpe de luz */
  cabeza: A.suenio + 1.55,                                      /* Bruto cae redondo */
  mascara: [A.levanta + .3, A.levanta + 1],                     /* SKI levanta la cabeza hacia la máscara, en dos tiempos */
  apagan: [1.36, 1.52, 1.68, 1.84, 2, 2.52].map(d => A.levanta + d) } }; }   /* las seis runas, una a una (la última se hace la remolona). Luego, nada */

/* =====================================================================
   3 · LOS PEQUEÑOS, EN SUS TARROS
   ===================================================================== */
const apxCaenSK = () => ({ tara: SKAPR.taradu + .3, neto: SKAPR.dosdu + .3, bruto: SKAPR.dosdu + .38 });
/* lo torcido de la taza de Bruto (grados): se le va al dormirse; la endereza la mano, con un toquecito */
function apxTazaSK(t) { const A = SKAPR, a = apxCaenSK().bruto, br = apxBrazoRitmoSK(); return 30 * apxTrSK(t, a + .5, a + .75) * (1 - apxTrSK(t, br.taza, br.taza + .45)); }
/* el tarro de Tara. En el plano del canto, un poco más de vuelo: que se vea medio tarro fuera */
function apxTaraSK(t) { const q = tarroTaraSK(t); return t < SKAPR.mira ? { ...q, fuera: q.fuera * 1.36 } : q; }
/* lo que se inclina (como el decorado) */
function apxRotTaraSK(t) { const q = apxTaraSK(t); if (q.cae > 0 && q.sube < 1) return .5 * Math.sin(q.cae * Math.PI) * (1 - q.sube) + .22 * q.cae * (1 - q.sube); return q.sube >= 1 ? 0 : q.fuera > .55 ? (q.fuera - .55) * .3 : 0; }
function apxNinoSK(t, id) { const A = SKAPR, c = apxCaenSK()[id], P = [262, 90, 700];
  if (id === 'merma') return t < A.merma + 1.55 ? { anim: 'asomada', vista: 'frente', mira: t > A.merma + .75 ? [150, 130, 640] : t > A.merma ? [-330, 180, 926] : P, sube: 0 } : null;
  if (t < c) return { anim: 'reposo', vista: 'tres4', dir: 1, mira: P };
  if (t < A.acaba) return { anim: 'caeRedondo', t0: c, vista: 'tres4', dir: 1 };
  if (id === 'tara') { const v = A.tarro + .35; if (t > v && t < v + 1.8) return { anim: 'daVuelta', t0: v, vista: 'tres4', dir: 1 }; const w = A.mira - 1.5; if (t > w && t < w + 1.8) return { anim: 'daVuelta', t0: w, vista: 'tres4', dir: 1 }; }
  if (id === 'neto' && t > A.quita - .2 && t < A.quitaE + .2) return { anim: 'duerme', habla: true, vista: 'tres4', dir: 1 };
  if (id === 'bruto' && t > A.senor - .4) { if (t >= A.piedraE) return { anim: 'caeRedondo', t0: A.suenio + .5, vista: 'tres4', dir: 1, antes: 'reposo' }; return { anim: 'reposo', vista: 'tres4', dir: 1, ojos: { ab: .42 + .16 * Math.sin(t * .9), pena: .5 }, mira: [170, 90, 640] }; }
  return { anim: 'duerme', vista: 'tres4', dir: 1 }; }
function apxDentroSK(t, D) { const f = {}; for (const id of ['bruto', 'neto', 'tara', 'merma']) { const q = apxNinoSK(t, id); if (!q) continue; const lz = typeof luzActorSK === 'function';
  f[id] = (P, R) => { const [x, a, z] = R.fondo, rot = id === 'tara' ? apxRotTaraSK(t) : 0, L = lz ? luzActorSK(x, z, t, { y: a, alto: 14 }) : {}, sube = id === 'merma' ? 27 : id === 'bruto' ? 2 : 6, dado = id === 'bruto' ? apxTazaSK(t) : 0;
    const r = peqSK(P, t, id, x, z, { y: a + (q.anim === 'duerme' || q.anim === 'daVuelta' ? 0 : sube), ...L, ...q, rot: rot || undefined, sombra: false, ...(dado > .5 ? { sombrero: false } : {}) });
    if (dado > .5) peqSombreroSK(P, t, 'taza', r.sombrero[0] + dado * .2, r.sombrero[1] - dado * .06, z, { lad: (r.sombreroLad || 0) + dado, ...L, zs: z - .5 }); }; } return f; }

/* =====================================================================
   4 · LA ALCOBA Y SKI
   ===================================================================== */
const apxAlcobaSK = (t, enc, items, o = {}) => { camSet(typeof enc === 'string' ? frsCamSK('alcoba.' + enc) : typeof enc[0] !== 'number' ? frsCamSK(enc[0], enc[1], enc[2]) : frsCamSK(enc));
  return frsAlcobaSK(put, t, { dentro: apxDentroSK(t), tara: apxTaraSK(t), ...(t > SKAPR.grande ? { amb: { amb: 'alcoba', k: 1 - .24 * apxTrSK(t, SKAPR.grande, SKAPR.grande + 1.6) } } : {}), ...o, items: (P, tt, D) => { for (const id of ['bruto', 'neto', 'tara']) { const s = D.sitios[id]; if (s) luzPequeSK(s[0], s[2] + 16, s[1], t, id, { duerme: t > apxCaenSK()[id] + .6 }); } if (items) items(D, D.sitios); } }); };
/* SKI en su sitio. o: anim, mira, vista, x, z, merma: false, sinD (el brazo, fuera) */
function apxSkiSK(D, t, o = {}) { const [x0, z0] = D.sitios.ski, { x = x0, z = z0, merma, vaho, halo, cara, ...q } = o; if (halo !== false) luzHaloSK(put, x, z, t, { k: halo ?? 1 });
  const R = ski13SK(put, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), ...luzSkiSK(x, z, t), dir: -1, anim: 'suelo13', ...q }); if (!R) return R;
  if (cara !== 0) luzCaraSK(R, t, { k: cara }); if (vaho !== false) sk13VahoSK(put, t, R, { a: .5 }); if (merma !== false && t > SKAPR.palma + 1) apxMermaSK(t, R, z); return R; }
/* Merma, dormida en la palma izquierda */
function apxMermaSK(t, R, z, o = {}) { const p = R.palma || R.manoI; if (!p) return null; const te = Math.max(apxTiemblaSK(t), 1.3 * apxTrSK(t, SKAPR.quieto + .75, SKAPR.quieto + .85) * (1 - apxTrSK(t, SKAPR.quieto + 1.3, SKAPR.quieto + 1.8))), L = luzActorSK(p[0], z, t, { y: p[1], alto: 10 }); luzPequeSK(p[0], p[1] + 8, z, t, 'merma', { duerme: true }); return peqSK(put, t, 'merma', p[0] - 1, z, { y: p[1] - 1.5, anim: 'duerme', vista: 'tres4', dir: -1, ...L, sombra: false, zs: (R.zs ?? z) - 1.4, rot: te ? te * .03 * (Math.floor(t * 26) & 1 ? 1 : -1) : undefined, ...o }); }
const apxTiemblaSK = t => { const A = SKAPR; return apxTrSK(t, A.palma + 3.7, A.palma + 4.1) * (1 - apxTrSK(t, A.nota + 1, A.nota + 1.6)); };

/* LAS PIERNAS QUE LE QUEDAN: dos palmos menos. El pliegue de 18_estira se las come casi enteras y no hay nada que cruzar: aquí asoman dos botas al final de casi nada.
   (hx, hy): la cadera, en cm · a: grados que la levanta · L: el largo, en píxeles suyos (2,6 cm) */
const APX_P_SK = { K: [12, 10, 24], filo: [122, 106, 232], osc: [40, 32, 78], cl: [78, 64, 150], bota: [70, 58, 104], brillo: [168, 152, 246], suela: [176, 140, 116] };
function apxPataSK(x, y, z, a, L) { put(z, () => { const cm = 2.6, p = toPx(PJ(x, -y, z)), s = cm * PS(z) * U, r = a * Math.PI / 180, dx = -Math.cos(r), dy = Math.sin(r), P = APX_P_SK, den = (i, j) => { const X = i + .5, Y = j + .5, u = X * dx + Y * dy, v = X * dy - Y * dx; if (u > L - 1 && u <= L + 2.4 && v > -2 && v <= 4.4 - (u < L ? 2.2 : 0)) return u > L + 1.4 ? 3 : 2; return u >= -1 && u <= L && Math.abs(v) <= 1.25 ? 1 : 0; };
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const n = Math.ceil(L) + 7; for (let j = -5; j < n; j++) for (let i = -n; i < 6; i++) { const q = den(i, j); let c = null; if (q) c = q === 3 ? P.suela : q === 2 ? (den(i, j + 1) ? P.bota : P.brillo) : den(i, j + 1) ? P.osc : P.cl; else if (den(i, j - 1)) c = P.filo; else if (den(i + 1, j) || den(i - 1, j) || den(i, j + 1)) c = P.K; if (!c) continue; ctx.fillStyle = `rgb(${c})`; const X0 = Math.round(p[0] + i * s), Y0 = Math.round(p[1] - (j + 1) * s); ctx.fillRect(X0, Y0, Math.round(p[0] + (i + 1) * s) - X0, Math.round(p[1] - j * s) - Y0); } T0(); }); }
/* lo que hace la de cerca: tres intentos. Sube, tantea por encima de la otra, no llega, y cae */
function apxIntentoSK(t) { const e = t - SKAPR.piernas, T = [[.25, .32, 42], [.74, .3, 48], [1.2, .42, 64]]; let a = 0, est = 0; for (const [d, du, g] of T) { const u = e - d; if (u < 0 || u > du + .16) continue; const su = apxSuSK(u / (du * .45)), ba = apxClSK((u - du) / .12); a = g * su * (1 - ba * ba) + (u > du * .45 && u < du ? 3 * Math.sin(u * 60) : 0); est = 1.4 * su * (1 - ba); } return { a, est }; }
function apxPiernasSK(D, t, o = {}) { const [x, z] = D.sitios.ski, L = 4.6 * (o.k ?? 1), q = o.quieto ? { a: 0, est: 0 } : apxIntentoSK(t), X = x - 20 + (1 - (o.k ?? 1)) * 24; if ((o.k ?? 1) < .08) return; apxPataSK(X + 13, 10, z - 3, 4, L); apxPataSK(X, 5, z - 6, q.a, L + q.est); }

/* =====================================================================
   5 · EL BRAZO
   ===================================================================== */
/* arranca (tantea el suelo), se lanza, frena a un palmo del suelo. Luego, sin prisa: sube el tarro, endereza la taza, pellizca la mecha y vuelve */
const apxBrazoRitmoSK = () => { const A = SKAPR; return { sale: A.cae + .08, lanza: A.cae + .42, coge: A.cruza + .35, suelta: A.coloca + 1.2, taza: A.coloca + 2.15, deja: A.coloca + 2.75, mecha: A.apaga + .5, vela: A.apaga + 1.15, casa: A.apaga + 2.5 }; };
function apxBrazoSK(t, D) { const A = SKAPR, B = apxBrazoRitmoSK(); if (t < B.sale || t > B.casa + .05) return null; const T_ = D.sitios.tara, V = D.sitios.vela, H0 = [T_[0] + 21, T_[2] + 13, T_[1] - 5], cup = [-430 + 23, 150 + 52, 914], me = [V[0] + 3, V[2] + 1, V[1] - 4];
  let u = 1, M = H0, mano = 'coge', curva = 'suelo';
  if (t < B.coge) { const a = apxLiSK(t, B.sale, B.lanza), b = apxLiSK(t, B.lanza, B.coge); u = .13 * a * a + .87 * (1 - Math.pow(1 - b, 2.6)) * (b > 0 ? 1 : 0); if (b > 0) u = .13 + .87 * (b < .5 ? 2.2 * b * b * (1.5 - b * .55) : 1 - Math.pow(1 - b, 2.4) * 1.05 * (1 - .0)); u = apxClSK(u); M = [-230 + 21 + 6, 33, 845]; mano = ['abierta', 'coge', apxTrSK(t, B.coge - .18, B.coge)]; }
  else if (t < B.suelta) mano = 'coge';
  else if (t < B.deja) { const v = apxTrSK(t, B.suelta, B.taza - .1); M = [H0[0] + (cup[0] - H0[0]) * v, H0[1] + (cup[1] - H0[1]) * v + 34 * Math.sin(v * Math.PI), H0[2] + (cup[2] - H0[2]) * v]; mano = v < .5 ? ['coge', 'abierta', v * 2] : ['abierta', 'taza', v * 2 - 1]; const p = t - B.taza; if (p > 0 && p < .5) M = [M[0] - 4 * Math.sin(p / .5 * Math.PI), M[1], M[2]]; }
  else if (t < B.vela) { const v = apxTrSK(t, B.deja, B.mecha); M = apxMzSK(cup, me, v); M[1] -= 60 * Math.sin(v * Math.PI) * (1 - v); mano = v < .6 ? ['taza', 'abierta', v / .6] : ['abierta', 'mecha', (v - .6) / .4]; }
  else { const v = apxTrSK(t, B.vela, B.casa); u = 1 - v; M = me; mano = ['mecha', 'abierta', v * 2]; }
  return { u, M, mano, curva }; }
/* lo pinta, con su resplandor. R: SKI, con sinD */
function apxPonBrazoSK(t, D, R, o = {}) { const q = apxBrazoSK(t, D); if (!q || !R) return null; const h = R.hombroD, M = q.M, pu = estCaminoSK(t, h, M, q.curva, q.u), n = 7, P = []; for (let i = 0; i <= n; i++) P.push(estEnSK(pu, Math.min(pu.L, 46) + (pu.L - Math.min(pu.L, 46)) * q.u * i / n).slice(0, 3)); const L = luzManoSK(put, t, P, { k: (o.k ?? 1) * apxClSK(q.u * 3.2), zs: o.zsLuz }); return estBrazoSK(put, t, R, M, { u: q.u, curva: q.curva, mano: q.mano, filo: .9, grueso: o.grueso ?? 1.4, ...L, ...(o.zs !== undefined ? { zs: o.zs } : {}) }); }

/* los nueve: un brillo limpio en cada uno, en su instante, y el cristal que se queda un poco encendido */
function apxBrillosSK(t, L, k = 1) { const Q = FRS_ALC_SK; for (let i = 0; i < 9; i++) { const x = Q.x9(i), e = t - L[i]; if (e < 0) continue; luzFocoSK(x, 58, Q.z9 - 4, 46, { col: [206, 226, 255], k: Math.min(1, (.5 + .5 * Math.exp(-e * 2.2)) * k * .85), aspecto: 1.25, aire: .05, actor: 0 }); luzDestelloSK(x - 19, 84, Q.z9 - 34, t, { desde: L[i], k, r: 26, dura: .55 }); } }
/* HACE SUEÑO: el golpe de luz. Todo de golpe, y se va apagando */
const apxGolpeSK = t => { const e = t - SKAPR.suenio + .04; return e < 0 ? 0 : e < .05 ? e / .05 : e < 1.7 ? 1 - .12 * Math.sin(e * 23) * Math.exp(-e * 2) - .1 * e / 1.7 : .9 * Math.exp(-(e - 1.7) * 1.25); };

/* EL TRAPO DE LOS JUEVES: doblado en el canto de la balda baja, junto al último tarro, con el pico colgando. Aún está húmedo: una gota cada dos segundos */
function apxTrapoTexSK() { return utiCacheSK('apxTrapo', () => { const w = 40, h = 26, [c, g] = utiLzSK(w, h), L = [[238, 232, 216], [212, 204, 192], [172, 164, 164], [128, 120, 134]], RO = [[206, 84, 78], [168, 60, 66], [120, 44, 62]], hem = x => 16 + Math.min(6, Math.floor((x - 4) / 3)) - (x > 25 ? 1 : 0), cua = (a, b) => a % 6 === 2 || b % 6 === 2;
    utiPixSK(g, 0, 0, w, h, (x, y) => { const flap = x >= 4 && x <= 26 && y >= 3 && y <= hem(x);
      if (flap) { const pl = x === 10 || x === 18 ? 1 : 0, mo = y > 13 + (x % 5 === 1 ? 1 : 0) - (x % 7 === 3 ? 1 : 0) ? 1 : 0, bo = y === hem(x) || x === 26 ? 1 : 0; if (mo && (x === 12 && y > 14 && y < 18 || x === 22 && (y === 16 || y === 19))) return [240, 250, 255]; return cua(x, y - 1) ? RO[Math.min(2, pl + mo + (cua(x, 1) && cua(3, y - 1) ? 1 : 0))] : L[Math.min(3, pl + mo + bo)]; }
      const f = y < 1 || y > 12 ? -1 : y < 5 ? 0 : y < 9 ? 1 : 2; if (f < 0) return null; const a = [3, 1, 2][f], b = [36, 38, 35][f], k = [1, 5, 9][f], q = y - k; if (x < a || x > b || (x === a || x === b) && (q === 0 || q === 3)) return null;
      return q === 3 ? L[3] : cua(x, 5) && q < 3 ? RO[q === 2 ? 1 : 0] : L[Math.min(3, (q === 0 ? 0 : q) + (x > b - 3 ? 1 : 0) + (f === 2 ? 1 : 0))]; });
    return utiEtqSK(utiContornoSK(c, [26, 18, 40]), 1, 18, 13); }); }
const APX_T_SK = { x: -647, z: 859, a: 12 };
function apxTrapoSK(t) { const T = APX_T_SK, P = 1.9, e = ((t - SKAPR.jueves - .35) % P + P) % P, cae = Math.max(0, e - 1.2), y = 3 - 490 * cae * cae, celda = (x, a, w, h, c, k) => { const p = toPx(PJ(x, -a, T.z)), s = PS(T.z) * U; ctx.globalAlpha = k; ctx.fillStyle = c; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s))); };
  put(T.z + .2, () => { ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [x, w, a, k] of [[-4, 16, 1, .5], [0, 13, 0, .7], [-5, 11, -1, .4]]) celda(T.x + x, a, w, 1, '#8fb4e8', k); const g = e - 1.29; if (g > 0 && g < .4) { const r = 2 + g * 16; celda(T.x + 5.5 - r, 0, 2, 1, '#e6f2ff', 1 - g / .4); celda(T.x + 5.5 + r - 2, 0, 2, 1, '#e6f2ff', 1 - g / .4); } ctx.globalAlpha = 1; T0(); });
  utiEnMundoSK(put, apxTrapoTexSK(), T.x, T.a, T.z, { zs: T.z });
  put(T.z - .2, () => { if (y < 0) return; ctx.setTransform(1, 0, 0, 1, 0, 0); const n = e < .5 ? 1 : 2; celda(T.x + 5.5, y, 1, n, '#d8ecff', 1); ctx.globalAlpha = 1; T0(); }); }

/* LA QUE LLEVA LA CUENTA: la negra, a su espalda, por su cuenta. Un dedo que sube con cada brillo (el noveno, arriba se queda); él mira los tarros y ni se entera */
EST_MANO_SK.apxCero = EST_MANO_SK.puno.map(d => d.slice()); EST_MANO_SK.apxUno = EST_MANO_SK.puno.map((d, i) => i === 1 ? [3.2, 1.2, 4, 3.2, 0, 3.4] : d.slice());
function apxCuentaSK(t, R, L) { if (!R || !R.hombroD) return; let k = 0; for (const c of L) { const e = t - c + .04; if (e >= 0) k = e < .06 ? e / .06 : c === L[8] ? 1 : Math.max(.12, 1 - apxTrSK(e, .16, .28)); } const h = R.hombroD, m = [h[0] + 40, h[1] - 6, h[2] - 2], lu = luzManoSK(put, t, [h, m], { k: .35 + .5 * k });
  estBrazoSK(put, t, R, m, { u: 1, curva: [[h[0] + 26, h[1] - 34, h[2] - 1]], mano: ['apxCero', 'apxUno', k], giro: 0, filo: .9, grueso: 1.3, ...lu }); }

/* la cabeza, en dos tiempos: el recorrido de miraMascara, más largo. 0 a Merma · 1 sube · 2 al frente · 3 sube · 4 arriba · 5 arriba, parpadeo */
{ const m = SKI.ANIM.tres4.miraMascara; SKI.ANIM.tres4.apxLevanta = [{ ...m[0], hy: 5 }, { ...m[1], hy: 3 }, { ...m[3], hy: 1 }, { ...m[4], hy: -1 }, { ...m[5], hy: -3 }, { ...m[7], hy: -3 }]; SKI.ANIM_T.tres4.apxLevanta = .3; }
/* LAS RUNAS, DE UNA EN UNA: las mismas de la máscara (ski5Runas), pintadas aquí para poder apagarlas por separado, con su resplandor. k: cuánto le queda a cada una (0…1) */
function apxRunasKSK(t) { const L = apxTiemposSK().SKAPR.apagan; return L.map((a, i) => { const e = t - a; if (i === 5 && e < 0) return e > -.34 ? .55 + .45 * Math.min(1, -e / .34) : 1; return e < 0 ? 1 : e < .05 ? 1.25 : 1 - apxTrSK(e, .05, .2); }); }
function apxRunasSK(K, q) { const c = elencoCanvas(SK9_SK.ultId, SK9_SK.ultF), G = c && c.grid, E = ELENCO[SK9_SK.ultId]; if (!G) return; const M = c.apxMasc || (c.apxMasc = (() => { let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (let y = 0; y < G.length; y++) for (let x = 0; x < G[y].length; x++) if (G[y][x] === 'M' || G[y][x] === 'm') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, x1, y0, y1]; })()), [x0, x1, y0, y1] = M, w = x1 - x0 + 1, h = y1 - y0 + 1, ym = Math.round(h * .62), yb = Math.round(h * .82);
  const cx = (c.foot ?? c.width / 2) + .5, s = q.cell, X = Math.round(q.fx + cx * s), Y = Math.round(q.fy + (c.height - 1 - (E.suelo ?? c.height - 1)) * s - c.height * s);   /* mira a la izquierda: el sprite va volteado */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  [[.1, [[0, ym], [1, ym + 1]]], [.9, [[0, ym], [-1, ym + 1]]], [.5, [[0, yb], [-1, yb + 1], [1, yb + 1]]], [.28, [[0, 1], [0, 2], [1, 1]]], [.74, [[0, 1], [0, 2], [-1, 2]]], [.5, [[0, 0], [0, 1], [0, 2], [-1, 1]]]].forEach(([fx, P], i) => { const k = K[i]; if (k <= .01) return; const xr = x0 + Math.round(fx * (w - 1));
    ctx.globalAlpha = Math.min(1, k); ctx.fillStyle = k > 1 ? 'rgb(255,240,184)' : 'rgb(214,110,28)'; for (const [dx, dy] of P) { const x = xr + dx, y = y0 + dy, ch = (G[y] || [])[x]; if (ch === 'M' || ch === 'm') ctx.fillRect(X - (x + 1) * s, Y + y * s, s, s); }
    const gx = X - (xr + .5) * s, gy = Y + (y0 + P[0][1] + 1) * s, r = s * 6; ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, r); gr.addColorStop(0, 'rgba(255,176,70,.34)'); gr.addColorStop(1, 'rgba(255,130,30,0)'); ctx.fillStyle = gr; ctx.fillRect(gx - r, gy - r, r * 2, r * 2); ctx.globalCompositeOperation = 'source-over'; });
  ctx.restore(); T0(); }

/* =====================================================================
   6 · LA ESCENA
   ===================================================================== */
function sceneAproxSK(t) { const A = SKAPR, Q = apxPlanoSK(t), n = Q.n, e = Q.e, u = Q.u;
  const alc = (enc, f, o) => apxAlcobaSK(t, enc, f, o), ski = (D, o) => apxSkiSK(D, t, o), cofre = (D, o = {}) => { const [x, z] = D.sitios.pliego; return pliego13SK(put, t, x, z, { dir: -1, ...D.opcSK(x, z), anim: 'leeCuento', ...o }); };
  const dePie = (D, o = {}) => ski(D, { x: 140, z: 712, anim: 'reposo13', merma: false, ...o }), arriba = w => { POS[w] = H * .9; }, abajo = w => { POS[w] = H * .1; };
  const T9 = apxTiemposSK().SKAPR, hayBrazo = !!apxBrazoSK(t, { sitios: { tara: [-230, 926, 150], vela: [40, 806, 80] } });

  /* ---------- el cuento ---------- */
  if (n === 'general') { alc([[-84, 780, 1.82, -170, 10, -120, -130], [-84, 780, 1.94, -164, 10, -120, -130], apxSuSK(u)], D => { dePie(D); cofre(D); }); return; }
  if (n === 'escuchan') { alc([-268, 926, 2.9, -176, 0, 240, -168], null); return; }
  if (n === 'etiquetas') { luzAmbSK('horneado'); utiEtiquetasPintaSK(t); return; }
  if (n === 'lee' || n === 'lee2') { alc([206, 700, 4.1, -56, 30, 40, -76], D => { dePie(D); cofre(D); }); abajo('pliego'); return; }
  if (n === 'cae1' || n === 'cae2' || n === 'despierta') { const x = n === 'cae1' ? -230 : n === 'cae2' ? -380 : -130; alc([x, 926, 5.2, -178, 0, 300, -166], null); return; }
  if (n === 'acaba') { alc([196, 700, 3.6, -96, 20, 0, -100], D => { dePie(D, { runas: 1 }); cofre(D, { anim: 'reposo' }); }); arriba('grimr'); return; }

  /* ---------- la palma ---------- */
  if (n === 'sienta') { alc([120, 660, 4, -76, 20, 40, -70], D => { ski(D, { anim: e < .45 ? 'agachado13' : 'suelo13', merma: false }); const v = apxLiSK(e, .35, 1.65), x = 26 + 92 * v, z = 626; luzPequeSK(x, 12, z, t, 'merma'); peqSK(put, t, 'merma', x, z, { anim: v < 1 ? 'desliza' : 'mira', vista: 'tres4', dir: 1, mira: [170, 100, 640], ...luzActorSK(x, z, t, { alto: 14 }) }); }); return; }
  if (n === 'palma') { luzAmbSK('horneado'); utiPalmaPintaSK(t); return; }
  if (n === 'nota') { alc([128, 640, 7.2, -56, 20, 60, -62], D => { ski(D, { anim: 'clavado', mira: 'merma' }); }); return; }
  if (n === 'gramos') { alc([96, 640, 4.4, -92, 20, 40, -80], D => { ski(D, { anim: 'suelo13', runas: 1 }); }); arriba('grimr'); return; }
  if (n === 'quieto') { const s = e < .75 ? 0 : e < 1.3 ? 1 : e < 2.3 ? 2 : 3; alc([148, 670, 3.5, -92, 20, 20, -84], D => { ski(D, { anim: s === 1 ? 'agachado13' : 'clavado', mira: s === 3 ? 'frente' : 'merma' }); cofre(D, { anim: 'quieto' }); }); return; }   /* va a levantarse; ella se mueve; se vuelve a sentar, y ya */

  /* ---------- el tarro de Tara ---------- */
  if (n === 'borde') { alc([-222, 884, 5.4, -158, 0, 500, -330], null); return; }   /* desde arriba: se ve la balda, y cómo el tarro se come el canto */
  if (n === 'mira') { alc([120, 640, 5.4, -58, 20, 60, -66], D => { ski(D, { anim: 'clavado', mira: e < .85 ? 'tarro' : e < 1.65 ? 'merma' : 'mano' }); }); return; }
  if (n === 'puedes') { alc([138, 640, 5.6, -80, 20, 60, -74], D => { ski(D, { anim: 'susurra', i: Math.min(7, Math.floor(e / .2)) }); }); arriba('ski'); return; }

  /* ---------- EL BRAZO ---------- */
  if (n === 'brazo') { arriba('ski'); alc('brazo', D => { const R = ski(D, { anim: 'clavado', mira: 'tarro', sinD: hayBrazo ? 1 : 0 }); apxPonBrazoSK(t, D, R); }); return; }
  if (n === 'coloca') { alc([-330, 926, 4.1, -178, 0, 240, -160], D => { apxPonBrazoSK(t, D, { hombroD: [150, 78, 632], pies: [170, 0, 640], cabeza: [150, 100, 640] }); }); return; }
  if (n === 'vela') { alc([84, 740, 3.9, -84, 10, 60, -76], D => { const R = ski(D, { anim: 'clavado', mira: 'mano', sinD: 1 }); apxPonBrazoSK(t, D, R); }); return; }
  if (n === 'vuelve') { arriba('ski'); alc([40, 720, 2.6, -112, 10, 60, -66], D => { const R = ski(D, { anim: 'clavado', mira: 'mano', sinD: hayBrazo ? 1 : 0 }); apxPonBrazoSK(t, D, R); }); return; }

  /* ---------- lo que ha costado ---------- */
  if (n === 'visto') { alc([116, 640, 4.4, -96, 20, 50, -82], D => { ski(D, { anim: 'clavado', mira: 'mano' }); apxPiernasSK(D, t, { quieto: 1 }); }); arriba('ski'); return; }
  if (n === 'mandado') { alc([110, 660, 3.4, -90, 20, 40, -76], D => { ski(D, { anim: 'clavado', mira: 'mano', runas: 1 }); apxPiernasSK(D, t, { quieto: 1 }); }); arriba('grimr'); return; }
  if (n === 'pedido') { alc([-22, 780, 2.6, -112, 10, 0, -84], D => { ski(D, { anim: 'clavado', mira: e < .6 ? 'frente' : 'mano' }); apxPiernasSK(D, t, { quieto: 1 }); }); abajo('ski'); return; }
  if (n === 'piernas') { alc([[136, 640, 10, -21, 40, 130, -46], [142, 640, 5.2, -84, 30, 70, -72], apxTrSK(t, A.masbajo - .5, A.masbajo - .04)], D => { ski(D, t > A.masbajo - .1 ? { anim: 'clavado', mira: 'frente' } : { anim: 'cruza', i: e < 1.8 ? 0 : 10 }); apxPiernasSK(D, t); }); arriba('ski'); return; }
  if (n === 'dormido') { alc([-330, 926, 6.4, -168, 0, 300, -160], null); return; }
  if (n === 'crecen') { alc([138, 640, 5.8, -50, 40, 90, -66], D => { ski(D, { anim: 'clavado', mira: e < 1.5 ? 'mano' : 'frente' }); apxPiernasSK(D, t, { quieto: 1, k: 1 - apxTrSK(e, .15, .85) }); }); return; }   /* recoge las botas, y van creciendo */

  /* ---------- el tarro grande ---------- */
  if (n === 'oscuras') { alc(['alcoba.oscuras', [-330, 860, 2.5, -186, 10, 0, -130], apxTrSK(e, .7, 2.4) * .8], D => { ski(D, { anim: 'suelo13', vista: 'espalda' }); }); return; }
  if (n === 'grande') { alc([[-520, 926, 4.4, -200, 0, 270, -184], 'alcoba.grande', apxSuSK(u)], null); return; }
  if (n === 'etiqueta') { luzAmbSK('horneado'); utiSkiAproxPintaSK(t); luzAmbSK({ amb: [196, 204, 238], cielo: .96, pie: 1, vin: .22, bruma: 0 }); return; }
  if (n === 'senor') { alc('bruto', null); return; }
  if (n === 'quesenor' || n === 'tarda') { alc([[-60, 700, 2.4, -120, 0, 0, -110], [-64, 700, 2.62, -114, 0, 0, -108], n === 'tarda' ? apxSuSK(u) : 0], D => { ski(D, { anim: 'suelo13', vista: 'espalda' }); }); return; }
  if (n === 'cuando') { alc([-440, 926, 5.2, -186, 0, 280, -172], null); return; }
  if (n === 'esusted') { peqCaraSK(t, 'esUsted'); return; }
  if (n === 'aprox') { utiPalmaPintaSK(t); luzAmbSK({ amb: [158, 166, 216], cielo: .94, pie: 1, vin: .3, bruma: 0 }); luzFocoPantSK(W * .5, H * .55, H * .4, { col: [214, 208, 255], k: .5, aire: .04, actor: 0 }); arriba('ski'); return; }

  /* ---------- los nueve ---------- */
  if (n === 'nueve') { const v = apxTrSK(e, .45, 3.35); alc([[-442, 908, 4.5, -72, 0, 230, -66], [-84, 908, 4.5, -72, 0, 230, -66], v], () => { apxTrapoSK(t); apxBrillosSK(t, T9.tarros, 1); }); return; }
  if (n === 'jueves') { alc([[-270, 908, 3.6, -68, 0, 250, -40], [-562, 908, 6, -38, 0, 250, -40], apxTrSK(e, .15, 4.6)], () => { apxTrapoSK(t); luzFocoSK(APX_T_SK.x, 14, APX_T_SK.z - 6, 44, { col: [196, 218, 255], k: .6 * apxTrSK(t, A.jueves + 3.1, A.jueves + 4.4), aire: .04, actor: 0 }); }); return; }   /* de Bruto, por encima de los nueve; y al final, junto al último, el trapo */
  if (n === 'cuentan') { const i = Math.max(0, Math.min(17, Math.floor((t - T9.cuenta[0]) / .15))); alc([-138, 780, 1.84, -108, 0, -40, -96], D => { apxTrapoSK(t); apxBrillosSK(t, T9.cuenta, 1.2); const R = ski(D, { anim: 'cuentaNueve', i, sinD: 1 }); apxCuentaSK(t, R, T9.cuenta); }); return; }
  if (n === 'piedra') { peqCaraSK(t, 'brutoCae', { s: Math.max(0, t - A.piedra) * .4, sube: -44 }); return; }
  if (n === 'suenio') { alc([60, 700, 2.6, -76, 10, 20, -90], D => { const k = apxGolpeSK(t), [x, z] = D.sitios.ski; luzFocoSK(x - 8, 80, z, 330, { col: [255, 190, 104], k: .95 * k, aire: 0, actor: .4 }); luzFocoSK(x - 40, 1, z + 40, 420, { col: [255, 176, 92], k: .7 * k, aspecto: .3, actor: 0 }); ski(D, { anim: 'clavado', mira: 'frente', runas: 3 }); luzCiegaSK(.36 * Math.max(0, 1 - e / .2), [255, 176, 92]); }); abajo('grimr'); return; }
  if (n === 'redondo') { peqCaraSK(t, 'brutoCae', { s: 1.9 + e * 1.35 }); const k = apxGolpeSK(t); luzAmbSK({ amb: [206, 190, 200], cielo: 1, pie: 1, vin: .2, bruma: 0 }); luzFocoPantSK(W * .9, H * .2, H * 1.2, { col: [255, 186, 96], k, aire: .5 * k, actor: 0 }); luzCiegaSK(.16 * k, [255, 170, 80]); abajo('grimr'); return; }
  /* levanta la cabeza en dos tiempos (abajo, a Merma · al frente · arriba, hacia lo que lleva puesto); arriba se apagan las runas, una a una, como quien disimula. Después, quietos. No pregunta */
  { const K = apxRunasKSK(t), q = K.reduce((a, v) => a + Math.min(1, v), 0) / 6, [m0, m1] = T9.mascara; alc([[152, 640, 6.8, -84, 0, 20, -76], [150, 640, 7.8, -88, 0, 20, -76], apxTrSK(e, 0, m1 - Q.a - .05)], D => { const [x, z] = D.sitios.ski, g = Math.max(.42, apxGolpeSK(t)) * q; if (g > .02) luzFocoSK(x - 8, 84, z, 210, { col: [255, 190, 104], k: .8 * g, aire: .14 * g, actor: .7 });
      const i = t < m0 ? 0 : t < m0 + .08 ? 1 : t < m1 ? 2 : t < m1 + .08 ? 3 : t > T9.apagan[5] + .24 && t < T9.apagan[5] + .36 ? 5 : 4; ski(D, { anim: 'apxLevanta', i, despues: (R, q_) => apxRunasSK(K, q_) }); }); } }

/* =====================================================================
   7 · EL HORNO: solo el pliegue de SKI que se ve cambiar cuadro a cuadro (menguar mientras el brazo cruza; crecer después)
   ===================================================================== */
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Midiendo a SKI dos veces…', () => { const A = SKAPR, fi = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  sk13HornoSK(A.cruza, [{ anim: 'clavado', solo: [4], sinD: 1, filas: fi(0, 14) }]);
  sk13HornoSK(A.vuelvenp + 1, [{ anim: 'clavado', solo: [6], filas: fi(4, 14) }, { anim: 'clavado', solo: [0], filas: fi(0, 5) }]); }]);
