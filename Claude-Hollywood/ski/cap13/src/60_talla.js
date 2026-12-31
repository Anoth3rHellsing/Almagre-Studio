/* =====================================================================
   SKI · CAPÍTULO 13 · ESCENA 9 · «TALLA NOVENTA Y UNO» (SKTAL, 613,77 → 750,12) · director D49 · prefijo tal / TAL_
   Tres tonos en este orden: la quietud rara del fondo, la pena de una chistera y la fiesta de tirar de la cadena.
   LA IDEA. SKI ya no respira y nadie lo dice: en el fondo TODO se mueve (el agua, las antenas, los frascos) y él no. Por eso los planos aguantan y la cámara no se mueve nunca: solo se corta.
     Cuando habla, habla de un tirón, y al pararse la mano se le va al pecho: ahí, antes, respiraba. Desde que mira por encima de los ojos de ella hasta el CLOP no hace nada: espera.
     De «He probado con todo» a «insoportable» no se repite encuadre seguido: los restos, ella de cerca, el agujero desde arriba, la chistera sola, los dos lejos (el único general), y SKI visto desde detrás de la chistera (talContraSK). De SKI, ninguna cara de cerca.
     El CLOP va en general, sin corte antes ni después: dos segundos y medio de agua que se para. La nieve sube en el plano siguiente.
     El brazo sube y el cuerpo se pliega en el mismo plano ('brazo'), con las dos cuentas de estiraSK: lo que gana arriba es lo que pierde abajo.
     En la orilla, el cartel está en medio de los dos que discuten; Brusca ha dejado a Ganga clavada en el barro detrás, y nadie ha tenido que decidir nada.
   Los tiempos cuelgan de SKTAL, clopSK(), clinesSK(), tironesSK() y blupSK(). La lista de planos, en TAL_PLANOS_SK; los instantes para la música, en talTiemposSK().
   ===================================================================== */
const talClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, talSuSK = u => { u = talClSK(u); return u * u * (3 - 2 * u); }, talMzSK = (a, b, u) => a + (b - a) * u, talTrSK = (t, a, b) => talSuSK((t - a) / Math.max(1e-6, b - a));
/* una tabla [[t, v], …], a rectas */
const talTabSK = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return talMzSK(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };

/* ---------- 1 · LOS PLANOS: [desde, nombre] ---------- */
const TAL_PLANOS_SK = (() => { const L = SKTAL, C = clopSK(), B = blupSK(); return [
  /* la quietud */ [L.A, 'quieto'], [L.pulmones - .15, 'pulmones'], [L.quehecho - .3, 'quehecho'], [L.noherida - .2, 'noherida'], [L.antenas - .15, 'antenas'], [L.tiron - .2, 'tiron'], [L.tiron2 - .02, 'tiron2'], [L.silencio, 'silencio'],
  [L.probado - .15, 'restos'], [L.probadoE - 1.5, 'quepo'], [L.ancho - .1, 'ancho'], [L.mirasube, 'mirasube'], [L.chistera - .2, 'chistera'], [L.noventaE + .4, 'pausa'], [L.esono - .15, 'esono'],
  /* la pena */ [L.antesque - .15, 'antesque'], [L.dieron - .2, 'dieron'], [L.sixten - .15, 'sixten'], [L.vestida - .25, 'vestida'], [L.paraquien - .2, 'paraquien'], [L.necesitara - .2, 'necesitara'], [L.miraag + .1, 'miraag'], [L.insoportable - .2, 'insoportable'],
  [L.quita - .05, 'quita'], [L.quita + 1.45, 'peina'], [C - 1.75, 'clop'], [L.nieve + .15, 'nieve'],
  /* subir */ [L.hastahoy - .2, 'hastahoy'], [L.nonado - .2, 'nonado'], [L.comosubir - .2, 'comosubir'], [L.otrolado - .1, 'otrolado'], [L.ya - .15, 'ya'], [L.yaE + .35, 'aro'], [L.coge + 1.2, 'coge'], [L.puedes - .2, 'puedes'],
  [L.brazo - .1, 'brazo'], [L.sinti - .2, 'sinti'], [L.quelouse - .2, 'quelouse'], [L.anilla - .08, 'anilla'],
  /* la fiesta */ [L.cadena - .1, 'cadena'], [L.cadena + 1.15, 'miran'], [L.tirar - .15, 'tirar'], [L.come - .15, 'come'], [L.come + 1.2, 'mastica'], [L.yanopone - .15, 'yanopone'],
  [L.tiran - .1, 'tiran1'], [tironesSK()[1] - .3, 'tiran2'], [tironesSK()[2] - .3, 'tiran3'], [tironesSK()[3] - .35, 'tiran4'], [B - .4, 'blup'], [B + .45, 'barro']]; })();
function talPlanoSK(t) { let i = 0; while (i < TAL_PLANOS_SK.length - 1 && t >= TAL_PLANOS_SK[i + 1][0]) i++; const a = TAL_PLANOS_SK[i][0], b = i + 1 < TAL_PLANOS_SK.length ? TAL_PLANOS_SK[i + 1][0] : SKTAL.END; return { n: TAL_PLANOS_SK[i][1], i, a, b, e: t - a, u: talClSK((t - a) / (b - a)) }; }

/* ---------- 2 · EL FONDO ---------- */
const TAL_X_SK = -165, TAL_ELLA_SK = [260, 0], TAL_CERCA_SK = [6, 60];   /* SKI, un pelo a la izquierda de su sitio: la chistera, al quitársela, cabe entre los dos · ella, fuera · ella, cuando se ha acercado como quien no quiere */
/* encuadres propios, a partir de los de E22 [cuál, lo que se corre] (la piedra de cada uno se prepara en la carga): la quietud, donde SKI se lee hasta en pequeño · el brazo que sale y el cuerpo que se pliega, lo más cerca que caben los dos · «sin ti», con el cuerpo por encima del bocadillo · la chistera · ella, ya fuera, de medio cuerpo · el brazo entero, con sitio abajo para el bocadillo */
const TAL_FICHA_SK = { sombrero: ['ella', { dx: 14, da: 10, D: -96, pica: 2 }], ellaFuera: ['dos', { dx: 230, da: 140, D: -90, pica: 4 }], brazoB: ['brazo', { da: -84, D: 60 }], brazoA: ['brazo', { dx: -36, da: -16, D: -104 }], sinTi: ['ski', { dx: 6, da: -34, D: 10 }], restos: ['ras', { dx: 332, da: 16, dz: 120, D: 55, pica: -14 }], cenital: ['alto', { dx: 30, da: 0, dz: -34, D: -290, pica: -20 }], quieta: ['general', { dx: -34, da: -40, D: -190, pica: 2 }] };
/* las piedras preparadas se guardan aparte (como en la escena 8): la caja de E22 solo guarda 26 y las iría tirando */
const TAL_PIEDRA_SK = new Map();
function talPiedraSK(plano, t, o) { const M = HON_SK.G; honPreparaSK('fondo.' + plano, t, o); const k = [...M.keys()].pop(); if (k !== undefined) { TAL_PIEDRA_SK.set(k, M.get(k)); if (o) M.delete(k); } }
function talFondoSK(t, plano, items, o = {}) { for (const [k, G] of TAL_PIEDRA_SK) if (!HON_SK.G.has(k)) HON_SK.G.set(k, G); const F = TAL_FICHA_SK[plano] || [plano, {}]; honFondoSK(put, t, { plano: 'fondo.' + F[0], ...F[1], ...o, ...(items ? { items } : {}) }); flush(); }
/* SKI en el fondo, con una bruma detrás (el fondo viene ya con su luz: la bruma del ambiente está a cero y hay que pedirla) */
function talSkiSK(P, t, D, q = {}) { const x = q.x ?? TAL_X_SK; return D.en([x, 0, 0], (p, X, Z, y) => { if (q.halo !== 0) { const b = LUZ_SK.bruma; LUZ_SK.bruma = 1; luzHaloSK(p, X, Z, t, { y, alto: 92, r: 130, aspecto: .95, k: q.halo ?? .5, col: [70, 92, 150], zs: Z + 2 }); LUZ_SK.bruma = b; } return ski13SK(p, t, X, Z, { ...skiEstadoSK(t), ...D.opcSK(x, 90, 0), anim: 'quieto', dir: 1, y, ...q }); }); }
function talEllaSK(P, t, D, q = {}, x = 0, z = 0) { const y0 = q.y || 0; return D.en([x, y0, z], (p, X, Z, y) => reco13SK(p, t, X, Z, { ...D.opcSK(x, 60 + y0, z, { ski: false }), dir: -1, ...q, y })); }
/* los dos, antes del clop */
const talDosSK = (ella, ski) => (P, t, D) => { talEllaSK(P, t, D, ella); if (ski) talSkiSK(P, t, D, ski); };
/* lo que ella tarda en ponerla de tapón: sale con la chistera ya en la mano, la gira y la baja; el clop, en u ,9 */
const talTaponUSK = t => { const C = clopSK(); return talTabSK([[C - 1.75, .2], [C - .85, .6], [C - .42, .74], [C, .9], [C + .5, 1]], t); };
/* cuadros a mano para hablar: SKI, mientras dice algo; callado, quieto del todo */
const talHablaSK = (t, a, b) => t > a - .05 && t < b - .05;

/* el piano, que tampoco cupo: a la deriva, a la derecha. Se ve en el plano de los restos y, apagado, en el general de la pausa; los demás encuadres no llegan hasta ahí */
const TAL_PIANO_SK = [362, 198, 90];
const talPianoSK = (B, t) => honPonMallaSK(B, honPianoMSK(), TAL_PIANO_SK[0] + 6 * Math.sin(t * .5), TAL_PIANO_SK[1] + 8 * Math.sin(t * .7), TAL_PIANO_SK[2], honGiroSK(-.52 + .07 * Math.sin(t * .43), -.42, -.24 + .05 * Math.sin(t * .6)), .86, { m: 22, luz: t < SKTAL.ancho ? 1.6 : .95, br: .04 });
/* DOS DIBUJOS CON EL SOMBRERO, en la rejilla de los primeros planos (320 × 180) y con el pintor de K29: la chistera sola, llenando el cuadro, con los ojos asomando a los lados · y la misma, de espaldas, en primer término, para mirar a SKI desde detrás de ella */
const talPpLzSK = (key, S, AX, AY, e) => rc13CacheSK('!tal' + key, () => { const R = rc13RenderSK({ frascos: [], anc: {}, suelo: null, q: 0, desp: 0, altoMedio: 50, bis: 20, alfa: 236, ...S }, 320, 180, AX, AY, e), c = mk(320, 180), g = c.getContext('2d'), im = g.createImageData(320, 180); im.data.set(R.d); g.putImageData(im, 0, 0); return c; });
function talPegaPpSK(c, dx = 0, dy = 0) { const e = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, Math.round(W / 2 - 160 * e) + Math.round(dx) * e, Math.round(H / 2 - 90 * e) + Math.round(dy) * e, 320 * e, 180 * e); ctx.restore(); T0(); }
/* v: 0 los ojos en SKI, 1 arriba, en ella (en cuatro pasos) · par: parpadeo */
function talSombreroLzSK(v, par) { return talPpLzSK(['sombrero', v, par].join(), { tinte: { mul: RC13_LUZPP_SK.hondo.mul, rim: RC13_LUZPP_SK.hondo.rim }, brilla: .5, blobs: [[0, -30, 62, 17, 0], [-53, -13, 6, 13, .1], [54, -11, 6, 13, -.1], [-51, 4, 11.4, 11.4, 0], [52, 7, 11.4, 11.4, 0]],
    frente: [{ q: 'chistera', x: 0, y: -1, a: .03, pelo: .18, k: 2.15 }, ...[[-51, 4, 1], [52, 7, -1]].map(([x, y, d], i) => ({ q: 'ojo', i, x, y, r: 10.6, mx: talMzSK(-.6, .62 * d, v), my: talMzSK(-.1, .62, v), lid: par ? 1 : talMzSK(.12, .02, v), lid2: 0, ce: 0, refl: v > .5 ? RC13_REFL_SK.sombrero : null }))] }, 160, 124, 2.3); }
function talSombreroPpSK(t) { const L = SKTAL, e = t - L.chistera, v = Math.round(talTrSK(e, .15, .5) * 4 * (1 - talTrSK(t, L.noventa - .1, L.noventa + .15))) / 4 + 0, par = e > .16 && e < .28 || t > L.noventaE - .1 && t < L.noventaE + .06 ? 1 : 0; talPegaPpSK(rc13FondoPpSK('hondo'));
  /* las motas, camino del agujero */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const E = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)); for (let i = 0; i < 16; i++) { const f = (hsh(i, 5) + t * (.07 + .05 * hsh(i, 6))) % 1; ctx.globalAlpha = .7 * Math.sin(f * PI); ctx.fillStyle = i % 3 ? 'rgb(126,232,214)' : 'rgb(186,166,255)'; ctx.fillRect(Math.round(hsh(i, 7) * 320 + 26 * Math.sin(f * 3 + i)) * E, Math.round(f * 190 - 6) * E, E, E * (i % 4 ? 1 : 2)); } ctx.restore(); T0();
  talPegaPpSK(talSombreroLzSK(v, par), 0, Math.sin(t * 1.1) * .8); POS.recolectora = POS.ski = 0; }
/* de espaldas a nosotros, casi a contraluz. b (0…1): lo que se le bajan las antenas */
function talNucaLzSK(b) { return talPpLzSK('nuca' + b, { tinte: { mul: [.5, .58, .78], rim: [[-.8, .5, [176, 156, 255], .85, 3.4], [.1, 1, [150, 226, 226], .4, 2.6]] }, brilla: .12, blobs: (() => { const L = [[0, -22, 50, 21, 0], [-26, -20, 26, 14, 0], [30, -24, 34, 16, 0]], an = (x0, y0, x1, y1) => { for (let i = 0; i <= 9; i++) { const u = i / 9; L.push([talMzSK(x0, x1, u) + 3 * Math.sin(u * 3.1), talMzSK(y0, y1, u), 3.6, 3.6, 0]); } L.push([x1, y1, 9.6, 9.6, 0]); }; an(-14, -8, -23 - 4 * b, 27 - 13 * b); an(-26, -14, -40 - 3 * b, 8 - 11 * b); return L; })(),
    frente: [{ q: 'chistera', x: 10, y: -3, a: -.07, pelo: .18, k: 1.9 }] }, 226, 142, 2.3); }
/* EL CONTRAPLANO: desde detrás de la chistera, SKI, de frente, quieto, escuchando. No se le mueve nada; lo que se mueve es ella */
function talContraSK(t, ski) { const L = SKTAL, b = Math.round(4 * Math.max(talTrSK(t, L.sixten + 2.2, L.sixten + 3) * (1 - talTrSK(t, L.vestida - .1, L.vestida)), talTrSK(t, L.paraquien + .8, L.paraquien + 1.4))) / 4; talFondoSK(t, 'ski', (P, tt, D) => { talSkiSK(P, tt, D, { x: -252, vista: 'frente', halo: .7, ...ski }); }, { labio: false, restos: false }); talPegaPpSK(talNucaLzSK(b), Math.sin(t * .9) * 1.2, Math.sin(t * 1.3) * 1.2); }

const TAL_ESC_SK = {
  quieto: t => talFondoSK(t, 'quieta', talDosSK({ anim: 'encajada' }, {})),
  pulmones: t => talFondoSK(t, 'ski', talDosSK({ anim: 'encajada' }, {})),
  quehecho: t => { rc13CaraSK(t, 'encajada', { t0: SKTAL.quehecho - .4 }); },
  noherida: t => talFondoSK(t, 'dos', talDosSK({ anim: 'encajada' }, {})),
  antenas: (t, p) => talFondoSK(t, 'ella', talDosSK({ anim: 'cierraAntenas', t0: SKTAL.antenas + .1, dur: 1.4 }, null)),
  tiron: t => talFondoSK(t, 'dos', talDosSK({ anim: 'encajada' }, { anim: 'habla13' })),
  tiron2: t => { const L = SKTAL, para = t > L.tiron2E - .12; talFondoSK(t, 'ski', talDosSK({ anim: 'encajada' }, para ? { anim: 'separa', t0: L.tiron2E - .12, dur: 1.9 } : { anim: 'habla13' })); },
  silencio: t => talFondoSK(t, 'ella', talDosSK({ anim: 'encajada' }, null)),
  /* la prueba de lo que dice: un corcho, la cera y un piano que flota ahí arriba · y luego, ella */
  restos: t => talFondoSK(t, 'restos', null, { pinta: talPianoSK }),
  quepo: t => { rc13CaraSK(t, 'encajada', { u: .3 }); },
  /* desde arriba: el agujero y ella, de bulto. SKI no está en el cuadro: es lo que él mira */
  ancho: t => talFondoSK(t, 'cenital', null, { bulto: true, mira: [-.5, .05] }),
  mirasube: t => talFondoSK(t, 'ras', talDosSK({ anim: 'encajada' }, t < SKTAL.mirasube + .75 ? { anim: 'miraAgujero', i: 0 } : t < SKTAL.mirasube + .95 ? {} : { anim: 'miraAlto', i: 0 })),
  chistera: t => { talSombreroPpSK(t); },
  pausa: t => talFondoSK(t, 'general', talDosSK({ anim: 'miraSombrero', t0: SKTAL.pausa + .7, dur: 2 }, { anim: 'miraAlto', i: 0, halo: .8 }), { pinta: talPianoSK }),
  esono: t => { const e = t - SKTAL.esono; rc13CaraSK(t, 'encajada', { u: talTabSK([[-.2, .2], [.6, .3], [1.3, .62]], e), pan: e > 0 && e < .9 ? 11 * Math.sin(e * 14) * (1 - e / .9) : 0 }); },
  antesque: t => talFondoSK(t, 'ski', talDosSK({ anim: 'encajada' }, {})),
  dieron: t => { rc13CaraSK(t, 'dieron', { t0: SKTAL.dieron - .2 }); },
  sixten: t => talContraSK(t, {}),
  vestida: t => talFondoSK(t, 'sombrero', talDosSK({ anim: 'cuentaSixten', t0: SKTAL.vestida - .3, dur: 4 }, null)),
  paraquien: t => talContraSK(t, {}),
  necesitara: (t, p) => { rc13CaraSK(t, 'dieron', { u: talTabSK([[p.a, .55], [SKTAL.necesitaraE, .84], [p.b, .97]], t) }); },
  miraag: t => talFondoSK(t, 'agujero', talDosSK(t < SKTAL.miraag + 2.5 ? { anim: 'encajada' } : { anim: 'miraSombrero', t0: SKTAL.miraag + 2.5, dur: 1.8 }, { anim: 'miraAgujero', i: 0 })),
  insoportable: t => talFondoSK(t, 'ella', talDosSK({ anim: 'insoportable', t0: SKTAL.insoportable - .1, dur: 2.4 }, null)),
  quita: (t, p) => talFondoSK(t, 'dos', talDosSK({ anim: 'quita', u: talTabSK([[SKTAL.quita + .2, .1], [SKTAL.quita + 1.45, .46]], t) }, {})),
  peina: (t, p) => { rc13CaraSK(t, 'quita', { u: talTabSK([[p.a, .47], [p.b, .97]], t) }); },
  clop: t => talFondoSK(t, 'general', (P, tt, D) => { const u = talTaponUSK(tt); if (u < 1) talEllaSK(P, tt, D, { anim: 'tapona', u }); else talEllaSK(P, tt, D, { anim: 'fuera' }, ...TAL_ELLA_SK); talSkiSK(P, tt, D, { x: TAL_X_SK - 26 }); }),
  nieve: t => talFondoSK(t, 'nieve', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'fuera' }, ...TAL_ELLA_SK); talSkiSK(P, tt, D, { anim: 'miraAlto', i: 0 }); }),
  hastahoy: t => talFondoSK(t, 'dos', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'fuera' }, ...TAL_ELLA_SK); talSkiSK(P, tt, D); }),
  nonado: t => talFondoSK(t, 'ellaFuera', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'fuera', habla: talHablaSK(tt, SKTAL.nonado, SKTAL.nonadoE) }, ...TAL_ELLA_SK); }),
  comosubir: t => talFondoSK(t, 'dos', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'fuera' }, ...TAL_ELLA_SK); talSkiSK(P, tt, D); }),
  otrolado: t => talFondoSK(t, 'ellaFuera', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'miraOtro', t0: SKTAL.otrolado, dur: 1.6 }, ...TAL_ELLA_SK); }),
  ya: t => talFondoSK(t, 'ski', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'miraOtro', u: 1 }, ...TAL_ELLA_SK); talSkiSK(P, tt, D); }),
  aro: t => talFondoSK(t, 'aro', (P, tt, D) => { talSkiSK(P, tt, D, { anim: 'miraAlto', i: 0 }); }),
  coge: (t, p) => talFondoSK(t, 'dos', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'fuera' }, ...TAL_CERCA_SK); talSkiSK(P, tt, D, { anim: 'agarra', t0: p.a + .2, dur: 2 }); }),
  puedes: t => talFondoSK(t, 'ski', (P, tt, D) => { talEllaSK(P, tt, D, { anim: 'fuera' }, ...TAL_CERCA_SK); talSkiSK(P, tt, D, { anim: 'agarra', i: 9 }); }),
  brazo: t => talFondoSK(t, 'brazoA', talSubeSK), sinti: t => talFondoSK(t, 'sinTi', talSubeSK), quelouse: t => { talFondoSK(t, 'brazoB', talSubeSK); POS.ski = 0; },
  anilla: t => { utiAnillaPintaSK(t); },
};
/* el brazo sube al aro y el cuerpo se pliega: la misma cuenta, estiraSK(t). Ella, cogida por el costado. Parpadea una sola vez, cuando Grímr se lo dice */
function talSubeSK(P, t, D) { const E = estiraSK(t); talEllaSK(P, t, D, { anim: 'agarrada', y: 40 }, -40, 60);
  const R = talSkiSK(P, t, D, { anim: 'encogido', i: t > SKTAL.sinti + 1.7 && t < SKTAL.sinti + 1.88 ? 9 : 0, encoge: E.encoge, sinD: true }); if (R) { const M = estBrazoSK(P, t, R, [D.aro[0], D.aro[1] - 6, R.hombroD ? R.hombroD[2] : 0], { u: E.brazo, curva: 'arriba', mano: 'abierta', filo: .95, tiembla: E.brazo > .05 && E.brazo < 1 ? .8 : 0 }); luzManoSK(P, t, M, { k: .7 }); } }

/* ---------- 3 · LA ORILLA ----------
   De izquierda a derecha: la vara (0), el tarro grande (190), Bruto, Merma, el poste (420), Tara, el cartel (508), Neto y Brusca. Luego, todos en fila a la izquierda del poste, tirando del cabo que sale de la argolla. */
const TAL_ENC_SK = { poste: [430, 150, 4.27, 60, 300, -6], todos: [345, 100, 2.67, 74, 300, 12], cartel: [450, 100, 4.27, 70, 368, 6], palo: [500, 100, 5.35, 60, 150, -6], fila: [210, 105, 2.14, 84, 300, 14], filaB: [330, 105, 3.2, 70, 300, 0], filaP: [8, 100, 5.35, 30, 250, 0], filaT: [230, 105, 1.6, 110, 320, 40], blup: [250, 150, 1.07, 110, 290, 20], barro: [80, 100, 1.87, 80, 330, 0] };
function talOriSK(t, plano, items, o = {}) { camSet(oriCamSK(TAL_ENC_SK[plano])); oriOrillaSK(put, t, { ...o, items }); flush(); }
const talPeqSK = (P, t, id, x, z, q) => peqSK(P, t, id, x, z, { ...luzActorSK(x, z, t), ...q });
const TAL_SITIO_SK = { bruto: [338, 92], neto: [566, 84], tara: [466, 72], merma: [386, 66], pliego: [262, 214], brusca: [630, 190] };
/* LA CAPA, echada sobre la boca del tarro grande: con sus dos bocados y más larga por un lado */
const talCapaLzSK = () => utiCacheSK('talCapa', () => { const w = 44, h = 30, [c, g] = utiLzSK(w, h), C = [[27, 25, 33], [42, 40, 50], [60, 58, 72], [84, 80, 104], [130, 112, 190]];
  utiPixSK(g, 0, 0, w, h, (x, y) => { const X = (x - 21.5) / 18.5; if (Math.abs(X) > 1) return null; const top = 2 + 2.2 * X * X * X * X * 3 + .8 * Math.sin(x * .7), pl = Math.sin(x * .92 + .6 * Math.sin(x * .31)), pie = 13 + 9 * Math.max(0, -X) ** .7 - 3 * Math.max(0, X) + 2.4 * pl + (Math.abs(X) > .86 ? 2 : 0); if (y < top || y > pie) return null;
    if (Math.hypot(x - 33.5, (y - pie) * 1.1) < 3.6 || Math.hypot(x - 11.5, (y - pie) * 1.1) < 3) return null; const l = y < top + 1.3 ? 3.4 : y < top + 2.4 ? 2.4 : 1.2 + 1.1 * pl - (X > .5 ? .5 : 0) + (y > pie - 1.4 ? .5 : 0); return C[talClSK(Math.round(l), 0, 3)]; });
  utiContornoSK(c, [18, 12, 30]); c.cm = 2.6; c.pie = [22, 6]; return c; });
function talTarroSK(P, t) { const [x, z] = ORI_SITIOS_SK.tarro; const R = utiTarroSK(P, t, 'ski', x, 0, z, { brillo: false }); if (typeof cadCapaTarroSK === 'function') cadCapaTarroSK(P, t, x, 0, z, { zs: z - .8 }); else utiEnMundoSK(P, talCapaLzSK(), x, R.boca[1], z, { zs: z - .4 }); return R; }
/* EL CABO de la cadena: lo que cuelga de la argolla por este lado, eslabón a eslabón. K: por dónde pasa [[x, alto], …]; comba: lo que cae entre punto y punto */
function talCaboSK(P, t, K, z, o = {}) { P(o.zs ?? z, () => { const e = PS(z) * U, c = Math.max(1, Math.round(1.3 * e)), Q = [], S = []; for (let i = 0; i < K.length - 1; i++) { const [a, b] = [K[i], K[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.ceil(d / 3)), co = (b[2] ?? o.comba ?? 6); for (let j = i ? 1 : 0; j <= n; j++) { const u = j / n; Q.push([talMzSK(a[0], b[0], u), Math.max(1.5, talMzSK(a[1], b[1], u) - co * 4 * u * (1 - u) + (o.tira || 0) * 3.4 * Math.sin(u * 3.14) * Math.sin(t * 47 + i * 2 + u * 9))]); } }
    let L = 0, q = 0; for (let i = 1; i < Q.length; i++) { const d = Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); while (q <= L + d) { const u = (q - L) / d; S.push([talMzSK(Q[i - 1][0], Q[i][0], u), talMzSK(Q[i - 1][1], Q[i][1], u), Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0])]); q += 7.6; } L += d; }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const paso of [0, 1]) S.forEach(([x, y, a], i) => { const p = toPx(PJ(x, -y, z)), ca = Math.cos(a), sa = Math.sin(a), can = i & 1; for (let k = 0; k < (can ? 5 : 12); k++) { const A = k / 12 * TAU, X = can ? (k - 2) * 2.1 : Math.cos(A) * 5.4, Y = can ? 0 : Math.sin(A) * 3.6, px = p[0] + (X * ca - Y * sa) * e, py = p[1] - (X * sa + Y * ca) * e, m = paso ? 0 : c; ctx.fillStyle = paso ? (can ? 'rgb(150,156,190)' : Y > 1 ? 'rgb(186,194,222)' : Y < -1 ? 'rgb(84,86,120)' : 'rgb(124,128,162)') : 'rgb(18,14,32)'; ctx.fillRect(Math.round((px - c / 2) / c) * c - m, Math.round((py - c / 2) / c) * c - m, c + 2 * m, c + 2 * m); } }); ctx.restore(); T0(); }); }
/* el cabo suelto, antes de que nadie tire: cuelga de la argolla, hace un montoncito y baila con cada tirón de abajo */
const talCaboSueltoSK = (P, t) => { const v = oriTiraSK(t), s = v * 5 * Math.sin(t * 33); talCaboSK(P, t, [[418, 54], [404, 30 + s, 2], [396, 4 + Math.max(0, s), 2], [372, 3, 0], [352, 5 + v * 4, 1], [366, 8 + v * 3, 0]], 140, { tira: v }); };
/* EL CHOF: barro que salta donde cae alguien. k: cuánto */
function talChofSK(P, x, z, t0, t, k = 1) { const d = t - t0; if (d < 0 || d > .9) return; P(z - 3, () => { const e = PS(z) * U, c = Math.max(1, Math.round(2.6 * e)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.round(14 + 38 * k); for (let i = 0; i < n; i++) { const h = j => hsh(i * 1.7 + x, j + t0), lado = h(1) * 2 - 1, vx = lado * (50 + 150 * h(2)) * (.5 + .5 * k), vy = (120 + 230 * h(3)) * (.55 + .45 * k), al = vy * d - 620 * d * d; if (al < 0) continue; const p = toPx(PJ(x + lado * 26 * k + vx * d, -al, z)), g = c * (h(4) < .12 * k ? 3 : h(4) < .4 * k ? 2 : 1), alto = g + (h(5) < .4 ? c : 0); ctx.fillStyle = 'rgb(18,14,32)'; ctx.fillRect(Math.round(p[0]) - 1, Math.round(p[1]) - 1, g + 2, alto + 2); ctx.fillStyle = i % 5 === 0 ? 'rgb(170,214,220)' : i % 3 ? 'rgb(112,98,136)' : 'rgb(78,68,104)'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), g, alto); }
    /* el corro de polvo a ras */ const u = d / .55, N = Math.round(10 + 14 * k); if (u < 1) for (let i = 0; i < N; i++) { const a = (i + .5 * hsh(i, 3 + t0)) / N * TAU, r = (22 + 90 * k * (1 - (1 - u) * (1 - u)) * (.7 + .5 * hsh(i, 7 + t0))), p = toPx(PJ(x + Math.cos(a) * r, -3 - 22 * k * hsh(i, t0) * Math.sin(u * 2.6), z + Math.sin(a) * r * .2)), g = Math.round((7 * Math.min(1.3, .5 + k) * (1 - u) * (.6 + .8 * hsh(i, 9 + t0)) + 2) * e / c) * c; ctx.globalAlpha = .42 * (1 - u); ctx.fillStyle = i & 1 ? 'rgb(150,140,178)' : 'rgb(118,106,150)'; ctx.fillRect(Math.round(p[0] - g / 2), Math.round(p[1] - g / 2), g, g); } ctx.restore(); T0(); }); }
/* el temblor del cuadro con cada golpe [[t, cuánto], …] */
function talTiemblaSK(t, L) { let a = 0; for (const [t0, k] of L) { const d = t - t0; if (d >= 0 && d < .6) a += k * Math.exp(-d * 9) * Math.cos(d * 62); } SHY += a * H / 720 * 18; SHX += a * H / 720 * 5; }

/* GANGA: Brusca la suelta en cuanto Neto dice que no (tiene algo mejor que morder). Se clava de punta en el barro y se queda temblando */
const TAL_SUELTA_SK = SKTAL.ponequeno + .1, TAL_GX_SK = 541, TAL_GZ_SK = 186;
function talGangaSK(P, t) { const d = t - TAL_SUELTA_SK; if (d < 0) return; const c = talClSK(d / .24), al = talMzSK(60, 47, c * c), gx = talMzSK(TAL_GX_SK + 26, TAL_GX_SK, talSuSK(c)), an = PI - (PI / 2) * talSuSK(c), v = d > .24 ? .16 * Math.exp(-(d - .24) * 3.4) * Math.sin((d - .24) * 44) : 0; sk13GangaSK(P, t, gx, al, TAL_GZ_SK, { dir: 1, ang: c < 1 ? an : PI / 2 + v }); talChofSK(P, TAL_GX_SK, TAL_GZ_SK - 2, TAL_SUELTA_SK + .24, t, .22); }
const talBruscaVaSK = t => 630 - 34 * talClSK((t - TAL_SUELTA_SK - .3));
/* quién mira a dónde: primero, la cadena; luego, uno detrás de otro, el cartel */
const TAL_GIRAN_SK = SKTAL.cadena + 1.62;
const talMiraSK = (id, i, t) => { const x = TAL_SITIO_SK[id][0], g = t > TAL_GIRAN_SK + i * .1; return { anim: 'quieto', mira: g ? [508, 118, 158] : [420, 30, 170], dir: (g ? 508 : 420) > x ? 1 : -1 }; };
const TAL_PEQ_SK = ['bruto', 'neto', 'tara', 'merma'];
Object.assign(TAL_ESC_SK, {
  cadena: t => talOriSK(t, 'poste', (P, tt, D) => { talCaboSueltoSK(P, tt); for (const id of ['bruto', 'tara', 'merma']) talPeqSK(P, tt, id, ...TAL_SITIO_SK[id], talMiraSK(id, 9, tt)); }),
  miran: t => talOriSK(t, 'todos', (P, tt, D) => { const S = TAL_SITIO_SK; talTarroSK(P, tt); talCaboSueltoSK(P, tt); pliego13SK(P, tt, ...S.pliego, { anim: 'quieto', dir: 1, ...luzActorSK(...S.pliego, tt) }); brusca13SK(P, tt, ...S.brusca, { anim: 'sujetaGanga', dir: -1, ...luzActorSK(...S.brusca, tt) }); TAL_PEQ_SK.forEach((id, i) => talPeqSK(P, tt, id, ...S[id], talMiraSK(id, i, tt))); }),
  tirar: t => { const L = SKTAL, S = TAL_SITIO_SK, no = t > L.ponequeno - .12, su = t > TAL_SUELTA_SK, bx = talBruscaVaSK(t); talOriSK(t, 'cartel', (P, tt, D) => { talCaboSueltoSK(P, tt); talGangaSK(P, tt); brusca13SK(P, tt, bx, S.brusca[1], { ...(su ? bx < 629 && bx > 597 ? { anim: 'andar', i: Math.floor((630 - bx) / 3.9) } : { anim: 'reposo' } : { anim: 'sujetaGanga' }), dir: -1, ...luzActorSK(bx, S.brusca[1], tt) });
    talPeqSK(P, tt, 'bruto', ...S.bruto, { anim: no ? 'quieto' : 'habla', dir: 1, mira: no ? [566, 30, 84] : [420, 40, 170] }); talPeqSK(P, tt, 'neto', ...S.neto, { anim: no ? 'corrige' : 'quieto', dir: -1, mira: [508, 118, 158] }); talPeqSK(P, tt, 'tara', ...S.tara, { anim: 'quieto', dir: no ? 1 : -1, mira: no ? [566, 30, 84] : [338, 30, 92] }); talPeqSK(P, tt, 'merma', ...S.merma, { anim: 'quieto', dir: 1, mira: [420, 0, 900] }); }); },
  come: t => { utiCartelPintaSK(t); },
  mastica: t => talComidoSK(t, 'cartel'), yanopone: t => talComidoSK(t, 'palo'),
  tiran1: t => talFilaSK(t, 'fila'), tiran2: t => talFilaSK(t, 'filaB'), tiran3: t => talFilaSK(t, 'filaP'), tiran4: t => talFilaSK(t, 'filaT'),
  blup: t => talOriSK(t, 'blup', (P, tt, D) => { talTarroSK(P, tt); if (tt < blupSK() + .06) { talGangaSK(P, tt); talFilaItemsSK(P, tt, D); } else talVuelanSK(P, tt, D); }),
  barro: t => { talTiemblaSK(t, Object.values(TAL_CAEN_SK).map(q => [q[2], q[4]])); talOriSK(t, 'barro', (P, tt, D) => { talTarroSK(P, tt); talCaenSK(P, tt, D); }); },
});
function talComidoSK(t, plano) { const S = TAL_SITIO_SK, L = SKTAL; talOriSK(t, plano, (P, tt, D) => { talCaboSueltoSK(P, tt); talGangaSK(P, tt); brusca13SK(P, tt, 612, 176, { anim: 'comeCartel', u: talClSK(.42 + (tt - L.come - 1.2) * .2), dir: -1, ...luzActorSK(612, 176, tt) });
  const ha = tt > L.yanopone - .1; for (const id of TAL_PEQ_SK) talPeqSK(P, tt, id, ...S[id], id === 'neto' ? { anim: ha ? 'corrige' : 'pasmo', dir: -1, mira: ha && tt > L.yanopone + .5 ? [470, 24, 72] : [508, 96, 158] } : { anim: 'pasmo', dir: S[id][0] < 530 ? 1 : -1, mira: ha && id !== 'merma' ? [566, 30, 84] : [560, 74, 176] }); }); }

/* LOS TIRONES: f, lo que se tira ahora (0…1, cada vez más); s, lo que se ha ganado (cm) */
function talTironSK(t) { let f = 0, s = 0; tironesSK().forEach((a, i) => { const d = t - a, k = [.55, .7, .85, 1][i]; if (d > -.16 && d < .8) f = Math.max(f, k * (d < 0 ? 1 + d / .16 : 1 - d / .8)); s += [7, 11, 16, 24][i] * talSuSK((d + .1) / .3); }); return { f: talClSK(f), s }; }
function talFilaItemsSK(P, t, D) { const { f, s } = talTironSK(t), X = { pelusa: 6 - s - f * 12, neto: 40 - s - f * 12, tara: 92 - s - f * 11, bruto: 154 - s - f * 9, pliego: 250 - s * .9 - f * 6, brusca: 338 - s * .8 - f * 5 }, te = 6 * (1 - f);
  const b = brusca13SK(P, t, X.brusca, 132, { anim: 'tira', dir: 1, fuerza: f, ...luzActorSK(X.brusca, 132, t) }), m = b && b.boca || [X.brusca + 60, 62], l = [X.pliego + 62, 34 + 3 * f];
  pliego13SK(P, t, X.pliego, 112, { anim: 'lenguaTira', dir: 1, B: [l[0], l[1], 111], fuerza: f, ...luzActorSK(X.pliego, 112, t) });
  talCaboSK(P, t, [[419, 54], [m[0], m[1], te * .4], [l[0], l[1], te], [X.bruto + 24, 17, te], [X.tara + 18, 13, te * .5], [X.neto + 14, 11, te * .4], [X.pelusa + 4, 7, 1], [X.pelusa - 14, 2, 1]], 104, { tira: f, zs: 104 });
  for (const id of ['bruto', 'tara', 'neto']) talPeqSK(P, t, id, X[id], 100, { anim: 'tira', fuerza: f, dir: 1 }); pelusa13SK(P, t, X.pelusa, 100, { anim: 'tira', fuerza: f, dir: -1 });
  talPeqSK(P, t, 'merma', 468, 96, { anim: 'quieto', pelusa: false, dir: 1, mira: [420, 0, 900] });
  /* el barro que se llevan los pies */ tironesSK().forEach((a, i) => { for (const [q, k] of [['brusca', .3], ['bruto', .24], ['tara', .14]]) talChofSK(P, X[q] + (q === 'brusca' ? 20 : 8), q === 'brusca' ? 130 : 98, a, t, k * (.6 + .3 * i)); }); }
function talFilaSK(t, plano) { talOriSK(t, plano, (P, tt, D) => { talTarroSK(P, tt); talGangaSK(P, tt); talFilaItemsSK(P, tt, D); }); }

/* TODOS POR LOS AIRES. Primero, de lejos (salen); luego, de cerca, van cayendo: [x, z, cuándo, vueltas por segundo, lo que tiembla el cuadro]. Los sitios son los de oriBlupVueloSK. Seis golpes a compás, un hueco y la gorda; a los 1,85 s del BLUP ya no se mueve nadie, y quedan ocho décimas así */
const TAL_CAEN_SK = (() => { const B = blupSK(); return { bruto: [330, 88, B + .6, 1.6, .3], tara: [140, 72, B + .75, -2.2, .16], neto: [-20, 66, B + .9, 2.4, .16], pliego: [476, 128, B + 1.04, -.9, .24], merma: [225, 60, B + 1.18, -2.8, .06], ski: [40, 128, B + 1.32, -1.5, .3], reco: [-190, 120, B + 1.57, .55, 1] }; })();
const TAL_PELUSA_SK = blupSK() + 1.82, TAL_AGARRA_SK = blupSK() + 1.7;   /* la pelusa vuelve a su sitio · Brusca, que no se ha movido, coge a Ganga al vuelo */
function talQuienSK(P, t, D, id, x, alto, z, rot, q = {}) { const e = { y: alto, rot, sombra: alto < 12 }; if (id === 'ski') return ski13SK(P, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), anim: 'chico', encoge: 1, dir: 1, ...e, ...q }); if (id === 'reco') return reco13SK(P, t, x, z, { ...luzActorSK(x, z, t), anim: 'mojada', dir: 1, chistera: false, ...e, ...q }); if (id === 'pliego') return pliego13SK(P, t, x, z, { ...luzActorSK(x, z, t), anim: 'quieto', dir: 1, ...e, ...q }); if (id === 'pelusa') return pelusa13SK(P, t, x, z, { anim: 'sombrero', ...e, ...q }); return talPeqSK(P, t, id, x, z, { anim: alto > 12 ? 'susto' : 'pasmo', ...(id === 'merma' ? { pelusa: false } : {}), ...e, ...q }); }
function talVuelanSK(P, t, D) { const B = blupSK(), d = t - B - .06; /* ella sale por la izquierda del chorro, entera contra lo oscuro; SKI, por encima */
  { const e = Math.max(0, t - B - .1); if (e > 0) { const u = talSuSK(e / .24), X = 350 - 250 * u, A = 90 + 860 * e - 420 * e * e, Z = talMzSK(1300, 420, u); /* dos veces: con una, el agua se le ve a través */ for (let i = 0; i < 2; i++) talQuienSK(P, t, D, 'reco', X, A, Z - i, -.5 + 1.5 * e, { k: 1.3, borde: [{ col: [216, 255, 240], a: 1, lado: 'arribaDer', grosor: 1 }] }); talQuienSK(P, t, D, 'ski', 420 + 90 * u, 240 + 1500 * e - 900 * e * e, talMzSK(1440, 900, u), -6 * e); } }
  [['bruto', 60, 520], ['tara', 10, 640], ['neto', -30, 700], ['pelusa', -60, 860], ['pliego', 150, 430], ['merma', 420, 760]].forEach(([id, x, v], i) => { const e = Math.max(0, d - i * .02); talQuienSK(P, t, D, id, x - 40 * e, v * e - 300 * e * e, 100, (i & 1 ? -7 : 7) * e); });
  brusca13SK(P, t, 290, 132, { anim: 'reposo', dir: 1, ...luzActorSK(290, 132, t) }); }
function talCaenSK(P, t, D) { const gr = TAL_CAEN_SK.reco[2], C = TAL_CAEN_SK, salto = id => { const e = (t - gr - .02) / .26; return e > 0 && e < 1 && id !== 'reco' ? (id === 'ski' || id === 'pliego' ? 12 : 22) * Math.sin(e * PI) : 0; };
  for (const id in C) { const [x, z, t1, g, k] = C[id], d = t1 - t; if (d > .5) continue; const b = -d / .2, al = d > 0 ? 620 * d + 700 * d * d : (id !== 'reco' && b < 1 ? 16 * Math.sin(b * PI) : 0) + salto(id), rot = d > 0 ? g * TAU * d : 0; talQuienSK(P, t, D, id, x + (420 - x) * .5 * Math.max(0, d), al, z, rot, id === 'merma' && t > TAL_PELUSA_SK ? { pelusa: undefined } : id === 'ski' && d < 0 ? { i: 0 } : {}); talChofSK(P, x, z, t1, t, id === 'reco' ? 1.7 : id === 'merma' ? .2 : .5); }
  { const [x, z] = C.merma, d = TAL_PELUSA_SK - t; if (d > 0 && d < .6) talQuienSK(P, t, D, 'pelusa', x + 26 * d, 24 + 260 * d, z - 1, 9 * d); }
  const ya = t > TAL_AGARRA_SK, b = brusca13SK(P, t, 290, 132, { anim: ya ? 'sujetaGanga' : 'reposo', dir: 1, ...luzActorSK(290, 132, t) }); if (!ya && b && b.boca) { const d = TAL_AGARRA_SK - t; if (d < .5) sk13GangaSK(P, t, b.boca[0] + 40 * d, b.boca[1] + 420 * d + 500 * d * d, 131, { dir: 1, ang: -TAU * 2 * d }); } }

function sceneTallaSK(t) { const p = talPlanoSK(t); lightsBegin(); T0(); TAL_ESC_SK[p.n](t, p); lightsComp(1); T0(); }

/* ---------- 4 · LOS INSTANTES FINOS, para la música y el sonido ----------
   (el clop, los dos clin, los tirones y el BLUP no van aquí: son clopSK(), clinesSK(), tironesSK() y blupSK(), de 05_base) */
function talTiemposSK() { const L = SKTAL, C = clopSK(), B = blupSK(), K = TAL_CAEN_SK, qu = u => talMzSK(L.quita + .2, L.quita + 1.45, (u - .1) / .36), pe = u => talMzSK(L.quita + 1.45, C - 1.75, (u - .47) / .5); return { SKTAL: {
  /* la quietud */
  quietud: [L.A, L.pulmones],                                /* cuatro segundos en los que todo se mueve menos él */
  antenas: L.antenas + .4,                                   /* a ella se le cierran los ojos: lo ha entendido */
  corta: L.tiron2E,                                          /* SKI se para a media frase: ahí, antes, respiraba */
  pecho: L.tiron2E + .5,                                     /* la mano se le separa del pecho; no hay nada que notar */
  calla: [L.yyaE, L.probado],                                /* el silencio después de «...Y ya.» */
  /* la pena */
  prueba: [L.probado + 1.2, L.probado + 2.2, L.probado + 3], /* corcho, cera, piano: uno por palabra */
  sube: L.mirasube + .95,                                    /* SKI levanta la vista por encima de los ojos de ella: la chistera */
  pausa: [L.noventaE, L.esono],                              /* «Noventa y uno.» y tres segundos y medio sin nadie */
  ala: [L.dieron + 2.4, L.dieron + 4.6],                     /* el dedo de ella recorre el ala */
  sixten: [L.sixten - .15, L.sextoE],                        /* desde detrás de la chistera: SKI, de frente, quieto, escuchando; «El sexto» cae ahí */
  espera: [L.necesitaraE, L.insoportable],                   /* SKI mira el agujero y no dice nada; ella ya sabe que ha perdido */
  quita: qu(.15), delante: qu(.32),                          /* la chistera se levanta de la cabeza · la tiene delante */
  peina: [pe(.5), pe(.96)],                                  /* la peina, a contrapelo y luego a favor */
  tiende: C - 1.6, gira: [C - 1.3, C - .7], encaja: [C - .37, C],   /* el brazo sale sobre el agujero · le da la vuelta · baja, copa abajo */
  aliviado: [C + .4, L.nieve + .15],                         /* el agua se para: dos segundos y pico en general y sin nada encima */
  nieve: [L.nieve + .15, L.hastahoy - .2],                   /* las luces suben, como nieve al revés */
  /* subir */
  disimula: L.otrolado + .35,                                /* ella mira a otro lado */
  aro: L.yaE + .35,                                          /* el aro, lejísimos */
  agarra: L.coge + 2.6, pide: L.coge + 3,                    /* la mano izquierda se hunde en ella · mira la otra, la derecha */
  brazo: [L.brazo + .3, L.anilla + .5],                      /* el brazo sale y sube hasta el aro */
  encoge: [[L.brazo + .4, L.sinti], [L.sinti, L.quelouse], [L.quelouse, L.anilla + .5]],   /* los tres tramos en que el cuerpo se pliega: medio, tres cuartos, del todo */
  /* la fiesta */
  mueve: [L.cadena + .3, L.cadena + 2.3], tiemblan: L.cadena + 1.2,   /* la cadena se mueve sola · y la miran */
  giran: [0, 1, 2, 3].map(i => TAL_GIRAN_SK + i * .1),       /* los cuatro, uno detrás de otro, al cartel */
  suelta: TAL_SUELTA_SK, clava: TAL_SUELTA_SK + .24,         /* Brusca suelta a Ganga · se clava en el barro y se queda vibrando */
  come: [L.come + .5, L.come + .9, L.come + 1.35, L.come + 1.7, L.come + 2.05],   /* dos mordiscos en primer plano y tres masticando */
  nada: [tironesSK()[3] + .6, B - .05],                      /* después del cuarto tirón, nada; y luego, el agua se hincha */
  salen: B + .06,                                            /* la fila entera por los aires */
  caen: Object.values(K).map(q => q[2]).sort((a, b) => a - b), gorda: K.reco[2],   /* cada cuerpo contra el barro · el de la Recolectora, que levanta a los demás */
  quietos: [B + 1.85, L.END],                                /* todos en el barro, y nadie se mueve */
  muerde: TAL_AGARRA_SK, pelusa: TAL_PELUSA_SK,              /* Brusca coge a Ganga al vuelo · la pelusa vuelve a la cabeza de Merma */
} }; }

/* LA CARGA: los encuadres movidos, los de antes del clop que E22 no prepara, el pliegue de SKI y la capa */
LOAD_SK.push(['Tomando medidas…', () => { for (const k in TAL_FICHA_SK) talPiedraSK(TAL_FICHA_SK[k][0], ['ellaFuera', 'brazoA', 'brazoB', 'sinTi'].includes(k) ? SKTAL.nieve : SKTAL.A, TAL_FICHA_SK[k][1]); for (const k of ['general', 'dos', 'ella', 'ski', 'agujero', 'ras']) talPiedraSK(k, SKTAL.A); for (const k of ['general', 'dos', 'ski', 'aro', 'nieve']) talPiedraSK(k, SKTAL.nieve); if (typeof cadCapaTarroSK !== 'function') talCapaLzSK(); }]);
LOAD_SK.push(['Llenando el cuadro de sombrero…', () => { for (let i = 0; i < 5; i++) { talSombreroLzSK(i / 4, 0); talNucaLzSK(i / 4); } talSombreroLzSK(0, 1); talSombreroLzSK(.25, 1); }]);
LOAD_SK.push(['Encogiéndose…', () => { sk13HornoSK(SKTAL.A + 6, [{ anim: 'encogido', solo: [0], filas: Array.from({ length: 38 }, (_, i) => i) }]); }]);
