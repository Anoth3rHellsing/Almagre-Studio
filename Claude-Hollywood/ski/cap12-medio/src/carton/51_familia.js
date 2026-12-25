/* =====================================================================
   CARTÓN · SKFAM y SKPAL · LA FAMILIA y DE PALABRA (página 1). Todo con prefijo fam.
   SKFAM: Pliego en (0, 170); la tía le cae por la derecha, el abuelo llega por la izquierda. SKI, Doblez y los que estaban con ellos, a la derecha, al fondo.
   SKPAL: SKI (40, 140) · Doblez (−110, 130) · Pliego (180, 140) · Brusca (−260, 220) · los vecinos, en semicírculo detrás (z 255–350).
   Al plegarse el pueblo ella va casa por casa y se queda en FAM_LLANO; ahí acaba la escena.
   ===================================================================== */
const famF = SKFAM, famP = SKPAL, FAM_TIA = famF.cae - .5, FAM_LLANO = [-110, 480], FAM_GOTA = famP.gota + .8, FAM_C = [0, 170];
Object.assign(TMK, {
  fam: { giros: [famF.lee + .1, famF.lee + 1, famF.arribaE + .1], cae: [famF.cae, famF.delpapel + .3], tapa: [famF.abretapa + .4, famF.abretapa + 1.5], rodean: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => famF.rodean + .02 + k * .2), fsss: famF.fsss, tose: famF.silencio + 1.12, tiembla: [famF.tiembla + .3, famF.END - .25] },
  pal: { trueno: famP.trueno + .5, mano: famP.mano + .3, redacta: [famP.redacta + .35, famP.redacta + 1.9], firma: [famP.firma + .3, famP.firma + 1.2] },
});
/* lo que sale por primera vez, para que el montaje lo pinte en la carga */
const FAM_ESTRENO = [famF.lee + .5, famF.arriba + .4, FAM_TIA + 1, famF.delpapel + 1.6, famF.abretapa + 1, famF.rodean + 1.4, famF.igualito + 1, famF.mique + 1.4, famF.silencio + 1.1, famF.aguanta + 1, famP.trueno + .8, famP.nube + 1.5, famP.deagua + .6, famP.dia + .5, famP.dia + .95, famP.pegados + 1, famP.dificil + 1, famP.mano + .8, famP.siempre + 1, famP.noconsta + 1, famP.redacta + 1.4, famP.firma + .9, famP.firma + 1.9, FAM_GOTA + .1, famP.doblarse + .4, famP.doblan + 1.5, famP.llano + .5, famP.yadoblada + .6, famP.nosevolver + 1];

/* ---------- ayudas ---------- */
/* el que esté en la lista: [[t, valor]…] → el último ya empezado */
const famDe = (t, L) => { let v = L[0][1]; for (const [a, b] of L) if (t >= a) v = b; else break; return v; };
/* papelillos: los que echa un confeti al toser */
const famBits = unaVez(() => VEC_CONF.map(c => { const P = new Px(3, 2); P.rect(0, 0, 3, 2, c); return P.acaba(1.1, [1.5, 1]); }));
function famPapelillos(t, D, [x, y, z], t0, n = 14) { const s = t - t0; if (s < 0) return; for (let k = 0; k < n; k++) { const a = hsh(k, 41), b = hsh(k, 42), v = 60 + a * 70, u = Math.min(s, 1.2 + b), f = 1 - Math.exp(-u * 2.6), yy = Math.max(.7, y + (30 + b * 46) * f - 62 * u * u * (.5 + a * .4)), pa = yy <= .7; D.pon(lamina(famBits()[k % 6], { grosor: 0, sombra: false }), { en: [x + v * f * .4 * (k % 5 ? 1 : -.5), yy, z - 8 - hsh(k, 43) * 20 * f], giro: pa ? 0 : t * 500 * (a - .5) + k * 40, inclina: pa ? 88 : Math.sin(t * 9 + k) * 50, alabeo: k * 57 }); } }
/* alguien que se dobla por la cintura y se tumba hacia atrás: doblado enseña el revés, blanco, y tumbado ya es hoja. u 0…1 */
function famDobla(D, id, q, o, u) { if (u <= 0) return D.persona(id, q, o); if (u >= 1) return null; const h = q.caja[3], a = sm(clamp(u * 1.8)), b = sm(clamp(u * 2.2 - 1.2)), s = (o.giro || 0) > 0 ? -1 : 1; return D.plegado(id, a < .5 ? q : reverso(q), { ...o, cortes: [Math.round(h * .44)], angs: [88 * b * s, -174 * a * s] }); }
/* la pestaña: lo que tiene pegados a la hoja a todos los del pueblo */
const famPestana = unaVez(() => { const w = 34, h = 16, P = new Px(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = Math.min(1, y * .9); if (x < (h - 1 - y) * .45 || x > w - 1 - (h - 1 - y) * .45) continue; P.pon(x, y, [252 - s * 4, 246 - s * 5, 230 - s * 6]); } for (let x = 7; x < w - 7; x += 4) { P.pon(x, h - 2, [150, 124, 112]); P.pon(x + 1, h - 2, [150, 124, 112]); } for (const [x, y] of [[10, 6], [16, 9], [23, 5], [27, 10]]) { P.pon(x, y, [226, 208, 178]); P.pon(x + 1, y, [226, 208, 178]); P.pon(x, y + 1, [226, 208, 178]); } P.contorno([176, 156, 140]); return P.acaba(1.3, [w / 2, h]); });

/* =====================================================================
   SKFAM
   ===================================================================== */
/* el silencio: ni parpadean */
const famCalla = t => t >= famF.silencio - .14 && t < famF.porescrito - .2, FAM_TOSE = famF.silencio + 1.12;
function famPliegoF(t, D) {
  const F = famF, L = F.lee, T = FAM_TIA, o = { en: [0, 170] };
  const gi = claves(t, [[L + .1, 0], [L + .42, 48], [L + 1, 48], [L + 1.38, -62], [T + 1.1, -62], [T + 1.7, 8], [F.madera - .1, 8], [F.madera + .2, 0], [F.igualito - .3, 0], [F.igualito + .1, 34], [F.fsss + .5, 34], [F.mique - .1, 0], [F.dedicas, 0], [F.dedicas + .35, -26], [F.contratos - .15, -26], [F.contratos + .15, 0]]);
  /* bota en cada giro */
  let y = 0; for (const a of [L + .1, L + 1]) y += Math.sin(lin01(t, a, a + .36) * PI) * 7;
  /* la flecha señala al suelo: pues habrá que ponerse así */
  const vuelca = claves(t, [[F.arribaE - .25, 0], [F.arribaE + .2, 14], [T + .5, 34], [T + .95, 40], [T + 1.35, 0]]) - (t > F.arriba - .5 && t < F.arribaE - .2 ? 5 * en01(t, F.arriba - .5, F.arriba - .1) * (1 - en01(t, F.arribaE - .45, F.arribaE - .25)) : 0);
  /* los apretones: cuando se cierra la vuelta, cuando le coge la cara, el «¿que mi QUÉ?» */
  let ap = 0; for (const [a, k] of [[T + 1.45, .9], [T + 2.1, .7], [F.quees + .2, .35], [F.aguanta + .5, .5]]) { const s = t - a; if (s > 0 && s < 1.2) ap += k * Math.exp(-s * 5) * Math.cos(s * 19); }
  const M2 = F.mique + .84; { const s = t - M2; if (s > -.16 && s < 0) ap = .8; if (s > 0 && s < .4) { y += Math.sin(s / .4 * PI) * 17; ap = -.6; } if (s >= .4 && s < 1) ap += .8 * Math.exp(-(s - .4) * 7); }
  o.giro = gi; o.alabeo = vuelca; o.y = y + 37 * Math.abs(Math.sin(vuelca * RAD)); o.aplasta = clamp(ap, -1, 1);
  o.ojos = famDe(t, [[0, 'neutro'], [F.solo + .5, 'der'], [F.solo + 1.15, 'izq'], [F.solo + 1.6, 'abajo'], [L + .3, 'der'], [L + 1.2, 'izq'], [F.arriba + .5, 'abajo'], [F.arriba + 1.05, 'arriba'], [F.arribaE + .1, 'cierra'], [T + .8, 'arriba'], [T + 1.35, 'susto'], [T + 2.7, 'der'], [F.madera - .1, 'pedante'], [F.quees - .1, 'der'], [F.queesE - .3, 'susto'], [F.abretapa + .35, 'arriba'], [F.abretapa + 1.1, 'izq'], [F.abretapa + 1.5, 'abajo'], [F.rodean, 'izq'], [F.rodean + .5, 'der'], [F.rodean + 1, 'izq'], [F.rodean + 1.4, 'susto'], [F.igualito - .1, 'izq'], [F.fsss, 'susto'], [F.dedicas, 'der'], [F.contratos - .1, 'feliz'], [F.contratosE, 'pedante'], [FAM_TOSE + .1, 'izq'], [FAM_TOSE + .95, 'arriba'], [F.porescrito + .1, 'der'], [F.naturalmente - .1, 'pedante'], [F.aguanta, 'der'], [F.aguanta + 1.4, 'arriba'], [F.aguantaE - .5, 'abajo'], [F.tiembla + .2, 'triste'], [F.tiembla + 1.35, 'cierra']]);
  if (t >= F.abretapa && t < F.rodean + .2) { const a = claves(t, [[F.abretapa + .4, .03], [F.abretapa + .72, .82], [F.abretapa + 1.42, .72], [F.abretapa + 1.5, 0]]); if (a < .015) o.cierra = true; else o.tapa = a; }
  if (t >= M2 - .02 && t < F.miqueE + .1) { o.tapa = .8 * (1 - en01(t, F.miqueE - .2, F.miqueE + .1)); }
  if (famCalla(t)) o.tapa = .05;
  if (t >= F.tiembla - .3) { const u = en01(t, F.tiembla + .3, F.tiembla + .9); o.tiembla = u * (.75 + .25 * Math.sin(t * 5.1)); o.tapa = .03 + .05 * u * (1 + Math.sin(t * 31)); }
  return D.viaPliego(o);
}
function famTiaF(t, D) {
  const F = famF, s = t - FAM_TIA; if (s < 0) return; const c = { brazos: 'coge', mira: [1, .8] };
  if (s < 2.05) return D.vecAbrazo({ t0: FAM_TIA, centro: [0, 170], lado: 1 });
  if (entre(t, F.delpapel + 1, F.delpapel + 2.2)) c.mira = [-.6, .1];   // a los demás: ¡miradle!
  else if (entre(t, F.quees, F.abretapa + 2)) c.cejas = .5;
  else if (entre(t, F.rodean, F.igualito)) c.mira = [-.8, 0];
  else if (entre(t, F.contratosE, F.porescrito - .3)) { c.mira = [.6, .2]; c.cejas = .6; }
  else if (entre(t, F.porescrito - .3, F.naturalmenteE + .1)) { c.cejas = .5; c.mira = [1, .8]; }
  if (t >= F.aguanta) { c.cejas = .6; if (t > F.aguanta + .9) c.lagrima = true; if (entre(t, F.aguanta + 1.7, F.aguantaE) || t > F.tiembla + .8) c.ojos = 'c'; }
  return D.vecAbrazo({ t0: FAM_TIA, centro: [0, 170], lado: 1, cabeza: c });
}
/* los que estaban mirando a SKI y se van con el nuevo: [quién, de dónde, adónde, cuándo sale, cuánto tarda, tono] */
const FAM_GENTE = [['vecina', [246, 300], [84, 262], .1, 1.35, 'mejilla'], ['nina', [272, 236], [138, 226], .28, 1.1, 'aplaude'], ['panadero', [410, 316], [168, 300], .35, 1.7, 'aplaude'], ['sombrilla', [196, 350], [-8, 292], .2, 1.5, 'asiente'], ['florista', [-330, 330], [-84, 280], .15, 1.6, 'senala'], ['nino', [-300, 260], [-62, 236], .5, 1.3, 'aplaude']];
const FAM_CONF = [[-118, 64, -430, 40], [-86, 88, -440, 90], [-140, 104, -450, 120], [-64, 14, -380, -10], [64, 84, 420, 60], [98, 66, 430, 40], [134, 88, 440, 90], [30, 20, 400, 6]];
function famVecinosF(t, D) {
  const F = famF, R = F.rodean - .3, ca = famCalla(t), Z = { quieto: ca };
  FAM_GENTE.forEach(([id, a, b, de, du, fin], k) => {
    const r = t < R + de + du + 1.2 ? ruta(t, [[R + de, ...a], [R + de + du, ...b]], { mira: t < R + de ? [330, 285] : FAM_C, corre: false }) : { en: b, giro: b[0] > 0 ? 90 : -90 };
    let p; if (t < FAM_TIA + .5) p = ['asiente', 'mira', 'reposo', 'aplaude', 'reposo', 'mira'][k]; else if (t < R + de) p = ['susto', 'senala', 'mira', 'senala', 'mira', 'aplaude'][k]; else if (t < R + de + du) p = undefined;
    else if (ca) p = ['reposo', 'reposo', 'mira', 'reposo', 'mira', 'reposo'][k]; else if (t < F.fsss) p = fin; else if (t < F.fsss + .7) p = k % 2 ? 'susto' : 'mira'; else if (t < F.dedicas) p = k % 3 ? 'reposo' : 'senala'; else if (t < F.silencio) p = 'reposo'; else if (t < F.naturalmenteE) p = k % 2 ? 'mira' : 'reposo'; else p = k % 3 === 2 ? 'asiente' : k % 3 ? 'pena' : 'mejilla';
    const an = id === 'nina' || id === 'nino'; D.vecino(id, { ...r, postura: p, ...Z, ...(ca ? { i: 0 } : {}), inclina: !r.anda && t > F.dedicas - .1 && t < F.contratos ? -7 * en01(t, F.dedicas, F.dedicas + .4) : 0, ...(an && r.anda ? { postura: 'anda' } : {}) });
  });
  /* el abuelo: en rollo por el camino, y se abre al llegar */
  const a0 = R + .3, a1 = F.igualito - .55, C = [-188, 214];
  if (t >= a0 && t < a1) { const x = lerp(-560, C[0], lin01(t, a0, a1)), rec = (x + 560); D.vecino('viejo', { en: [x - 47, 219], giro: -90, anda: true, rec }); D.vecino('cartero', { en: [x + 47, 220], giro: -90, anda: true, rec: rec + 20 }); D.vecPergamino({ en: [x, C[1]], abre: 0, con: false, alabeo: Math.sin(rec * .1) * 5 }); }
  else if (t >= a1) D.vecPergamino({ en: C, abre: en01(t, a1 + .05, a1 + .5), con: t < F.mique + .5 ? ['viejo', 'cartero'] : false, fsss: F.fsss });
  if (t >= F.mique + .5) [['viejo', C[0] - 74, 219], ['cartero', C[0] + 74, 220]].forEach(([id, x, z], k) => D.vecino(id, { en: [x, z], giro: k ? (t < F.dedicas ? 90 : -90) : -90, postura: ca ? 'reposo' : t < F.dedicas ? 'mira' : t < F.silencio ? 'reposo' : t < F.aguanta ? 'mira' : k ? 'pena' : 'asiente', ...Z, ...(ca ? { i: 0 } : {}) }));
  /* los confetis llegan corriendo, y botan */
  FAM_CONF.forEach(([x, z, x0, z0], k) => {
    const de = R + .05 + k * .11, du = 1.25 + (k % 3) * .12; if (t < de) return; const r = ruta(t, [[de, x0, z0], [de + du, x, z]], { mira: FAM_C, corre: true }), o = { ...r, col: k % 6, id: 'famc' + k, fase: k, fino: z < 30 };
    if (r.anda) o.postura = 'corre'; else if (ca) { o.postura = 'reposo'; o.i = 0; o.quieto = true; } else if (t < F.igualito) { o.postura = 'salta'; o.i = Math.floor(t * 3.2 + k * .4) % 2; } else if (t < F.fsss) o.postura = 'mira'; else if (t < F.fsss + .8) { o.postura = 'salta'; o.i = t < F.fsss + .3 ? 1 : 0; } else if (t < F.contratos) o.postura = k % 2 ? 'mira' : 'reposo'; else if (t > F.aguanta) o.postura = k % 3 ? 'reposo' : 'mira'; else o.postura = 'reposo';
    if (k === 3 && t >= FAM_TOSE - .22 && t < F.porescrito) { const s = t - FAM_TOSE; if (s < 0) { o.postura = 'mira'; o.inclina = -6; } else if (s < .62) { o.postura = 'tose'; o.i = Math.floor(s / .13) % 2; o.quieto = true; } else { o.postura = 'reposo'; o.giro = s < 1 ? 90 : -90; o.i = 1; } }
    D.vecConfeti(o);
  });
  if (t > FAM_TOSE) { famPapelillos(t, D, [-56, 16, 10], FAM_TOSE + .02, 18); famPapelillos(t, D, [-56, 16, 10], FAM_TOSE + .28, 10); }
  /* el primo, dando vueltas por encima. En el silencio se queda colgado en el aire */
  const w = q => q < F.silencio ? q : q < F.porescrito - .2 ? F.silencio : q - (F.porescrito - .2 - F.silencio); if (t > R + .3) D.vecAvion({ ruta: q => { const s = w(q) - R - .3; return [s < 2.3 ? (s - 2.3) * 256 : Math.sin((s - 2.3) * .8) * 320, 226 + Math.sin(s * 1.7) * 22, 330 - Math.sin(s * .8) * 30]; }, desde: R + .3, ...(ca ? { alabeo: 0 } : {}) });
}
function famViajerosF(t, D) {
  const F = famF, T = FAM_TIA; const p = famDe(t, [[0, 'rie'], [T + .7, 'alarma'], [F.delpapel + 1.4, 'mira'], [F.madera, 'quieto'], [F.rodean + 1, 'mira'], [F.fsss, 'alarma'], [F.mique + .4, 'mira'], [F.contratosE, 'quieto'], [F.aguanta, 'mira']]);
  viaSki(t, D, p, { en: [330, 285], giro: 90, ...(p === 'quieto' ? { vista: 'tres4' } : {}), ...(famCalla(t) ? { i: 0 } : {}) });
  D.doblez({ en: [408, 236], giro: 90, quieta: famCalla(t), guion: [[0, 'reposo'], [T + .7, 'asombro', .2], [F.madera, 'reposo'], [F.fsss + .1, 'alza', .2], [F.mique + 1, 'reposo']] });
  const bp = famDe(t, [[0, 'huele'], [T + 1, 'quieta'], [F.madera, 'huele'], [F.quees, 'mastica'], [F.fsss, 'quieta'], [F.dedicas, 'mastica'], [F.contratosE + .1, 'quieta'], [F.porescrito, 'mastica']]);
  D.viaBrusca({ pos: bp, en: [-372, 96], giro: -90, ...(famCalla(t) ? { i: 0 } : {}) }); D.viaPelusa({ en: [-300, 74], mira: 1, ...(t > F.fsss ? { pos: 'susto', t0: F.fsss } : {}), ...(famCalla(t) ? { sq: 0, ojos: 'a' } : {}) });
}
/* hasta que le cae la tía, el plano es suyo: ni SKI, ni la grulla, ni los vecinos (así no se nota que han cambiado de lado de la fuente) */
actua(famF.A, famF.END, (t, D) => { famPliegoF(t, D); famTiaF(t, D); if (t < famF.cae - .2) return; famViajerosF(t, D); famVecinosF(t, D); });

/* ---------- las tomas ---------- */
const famMez = (A, B, u) => { const k = sm(clamp(u)); return { ...A, ojo: v3.mez(A.ojo, B.ojo, k), mira: v3.mez(A.mira, B.mira, k), fov: lerp(A.fov, B.fov ?? A.fov, k) }; }, famT = (t0, nombre, A, B, o = {}) => toma(t0, 'libro', B ? (t, u) => famMez(A, B, u) : A, { nombre, ...o });
/* la que se mueve entre varios encuadres: [[t, [ojo, mira, fov]]…] */
const famV = (t0, nombre, K) => { const Q = K.map(([t, [ojo, mira, fov]]) => [t, { ojo, mira, fov }]); toma(t0, 'libro', t => travel(t, Q), { nombre }); };
famV(famF.A, 'fam: Pliego solo, y lee sus letreros', [[famF.A, [[44, 104, -200], [-30, 52, 170], 27.5]], [famF.lee - .4, [[45, 102, -192], [-30, 50, 170], 27.5]], [famF.lee + .95, [[50, 90, -160], [-20, 14, 170], 27.5]], [famF.cae - .2, [[50, 86, -146], [-20, 12, 170], 27.5]]]);
famV(famF.cae - .2, 'fam: le cae la tía', [[famF.cae, [[24, 126, -430], [40, 92, 170], 34]], [famF.delpapel - .1, [[28, 124, -415], [38, 48, 170], 34]], [famF.delpapel + .75, [[32, 120, -390], [38, 48, 170], 34]], [famF.delpapel + 1.75, [[46, 110, -180], [35, 60, 150], 34]], [famF.madera, [[42, 107, -150], [34, 62, 150], 34]]]);
famV(famF.madera - .14, 'fam: la madera', [[famF.maderaE - .3, [[-44, 130, -240], [24, 132, 165], 38]], [famF.quees + .25, [[96, 122, -140], [44, 68, 150], 35]], [famF.abretapa, [[102, 121, -130], [44, 68, 150], 35]]]);
famT(famF.abretapa - .15, 'fam: abre la tapa', { ojo: [-26, 96, -86], mira: [6, 62, 150], fov: 33 }, { ojo: [-20, 92, -72], mira: [6, 62, 150], fov: 33 });
famT(famF.rodean - .05, 'fam: le rodean', { ojo: [-70, 250, -560], mira: [-20, 66, 210], fov: 40 }, { ojo: [-50, 206, -470], mira: [-30, 66, 210], fov: 40 });
famT(famF.igualito - .12, 'fam: el abuelo', { ojo: [-196, 112, -140], mira: [-186, 72, 214], fov: 35 }, { ojo: [-192, 108, -118], mira: [-186, 72, 214], fov: 35 });
famT(famF.mique - .14, 'fam: que mi QUÉ', { ojo: [4, 92, -170], mira: [6, 40, 150], fov: 34 }, { ojo: [2, 80, -118], mira: [4, 44, 150], fov: 36 });
famV(famF.dedicas - .14, 'fam: a qué te dedicas', [[famF.dedicasE - .5, [[190, 131, -200], [16, 74, 186], 36]], [famF.contratos - .02, [[8, 88, -140], [6, 41, 152], 34]], [famF.contratosE, [[2, 84, -116], [4, 41, 150], 34]]]);
famT(famF.contratosE + .16, 'fam: el silencio', { ojo: [-4, 100, -330], mira: [-6, 74, 180], fov: 38 });
famT(FAM_TOSE - .3, 'fam: alguien tose confeti', { ojo: [-52, 34, -96], mira: [-56, 25, 14], fov: 38 });
famT(famF.porescrito - .14, 'fam: por escrito', { ojo: [66, 110, -200], mira: [32, 44, 150], fov: 36 }, { ojo: [56, 104, -150], mira: [30, 46, 150], fov: 36 });
famT(famF.aguanta - .12, 'fam: lo aguanta todo', { ojo: [30, 124, -240], mira: [34, 64, 160], fov: 34 }, { ojo: [38, 116, -170], mira: [36, 66, 160], fov: 35 });
famT(famF.tiembla - .1, 'fam: le tiembla la tapa', { ojo: [-14, 86, -84], mira: [2, 60, 142], fov: 30 }, { ojo: [-8, 82, -44], mira: [2, 61, 142], fov: 30 });

/* =====================================================================
   SKPAL
   ===================================================================== */
/* los del semicírculo: [quién, x, z, tono]. Se pliegan en este orden */
const FAM_SEMI = [['alcalde', 304, 318], ['vieja', -238, 326], ['sombrilla', 226, 300], ['vecina', -166, 292], ['viejo', 148, 340], ['panadero', -88, 326], ['nina', 82, 288], ['cartero', 2, 342], ['nino', -30, 274]];
const FAM_SEMIC = [[-196, 96, 0], [-126, 240, 1], [104, 238, 2], [252, 84, 3], [30, 236, 5]];
const famDia = t => pueDia(t), famPlDia = u => clamp(sm(lin01(u, .06, .2)) - sm(lin01(u, .56, .7))), famCae = (k, d = 0) => famP.doblan + .1 + k * .2 + d;
function famVecinosP(t, D) {
  const P = famP, q = famDia(t);
  const uno = (id, k, en, pose, quien) => {
    const gi = en[0] > 30 ? 90 : -90, u = q ? famPlDia(q.u - (k % 4) * .02) : t >= P.doblan ? lin01(t, famCae(k), famCae(k) + .55) : 0;
    if (u > 0) { const pz = id === 'factura' ? vecQ('factura', 'reposo', 0, gi > 0 ? { rev: true } : {}) : vecQ(id, 'reposo', 0); return famDobla(D, id, pz, { en, giro: gi, quien: quien || id }, u); }
    const o = { en, giro: gi, postura: pose, ...(pose === 'mira' ? {} : {}) }; return id === 'factura' ? D.vecTia(o) : D.vecino(id, o);
  };
  const T = P.trueno + .5, pose = k => {
    if (t < T + .06 + (k % 5) * .07) return ['asiente', 'reposo', 'saluda', 'aplaude', 'reposo', 'asiente', 'aplaude', 'reposo', 'senala', 'reposo'][k];
    if (t < P.dequees) return 'mira';
    if (t < P.deagua) return k % 2 ? 'reposo' : 'mira';
    if (t < P.dia) return k % 3 === 1 ? 'asiente' : 'reposo';                     // lo de todos los días
    if (t < P.soloeso) return k % 3 ? 'reposo' : 'asiente';
    if (t < P.firma + 1.55 + (k % 4) * .13) return ['reposo', 'mira', 'reposo'][k % 3] && (entre(t, P.dificil, P.sepaga) && k % 4 === 1 ? 'pena' : 'reposo');
    if (t < FAM_GOTA + .1) return 'pena';
    if (t < FAM_GOTA + .9) return 'susto'; return 'mira'; };
  FAM_SEMI.forEach(([id, x, z], k) => {
    if (id === 'nino' && entre(t, P.pegados - .15, P.pegados + 1.95)) { /* tira de un pie, tira del otro, y nada: la pestaña no le suelta */ const s = t - P.pegados - .15, f = s < 0 || s > 1.62 ? 0 : (s % .54) / .54, n = Math.floor(s / .54), e = f < .62 ? sm(f / .62) : 1 - sm((f - .62) / .2); return D.vecino(id, { en: [x, z], y: e * 7, giro: n % 2 ? 90 : -90, alabeo: (n % 2 ? 1 : -1) * e * 9, postura: s < 0 || s > 1.62 ? 'reposo' : 'anda', i: n % 2 ? 1 : 3 }); }
    uno(id, k, [x, z], pose(k)); });
  uno('factura', 9, [292, 226], t < T + .2 ? 'habla' : t < P.dequees ? 'mira' : t < P.firma + 1.5 ? 'reposo' : t < FAM_GOTA ? 'emociona' : 'mira');
  FAM_SEMIC.forEach(([x, z, col], k) => { const o = { en: [x, z], col, id: 'famd' + k, fase: k, giro: x > 30 ? 90 : -90 }; let s = q ? 1 - famPlDia(q.u) : t >= P.doblan ? 1 - en01(t, famCae(k * 2), famCae(k * 2) + .25) : 1; if (s < .03) return; o.postura = t < T ? 'salta' : t < P.dequees || (t > FAM_GOTA && t < P.doblan) ? 'mira' : t > P.firma + 1.6 && t < FAM_GOTA ? 'reposo' : k % 2 ? 'mira' : 'reposo'; if (o.postura === 'salta') o.i = Math.floor(t * 3 + k) % 2; if (s < 1) o.inclina = -86 * (1 - s); D.vecConfeti(o); });
}
function famSkiP(t, D) {
  const P = famP, q = famDia(t), o = { en: [40, 140], giro: 90 }; let p = 'quieto';
  if (t < P.trueno + .62) p = 'rie'; else if (t < P.nube) { p = 'miraArriba'; } else if (t < P.dequees - .1) { p = 'quieto'; o.vista = 'espalda'; o.giro = 180; } else if (t < P.dequees + .75) p = 'miraArriba'; else if (t < P.dia) { p = t < P.llueve ? 'mira' : 'quieto'; }
  else if (q) { const llu = q.u > .2 && q.u < .6; if (q.n < 2) { p = llu ? 'tapado' : 'miraArriba'; if (q.n) o.giro = -90; } else p = llu ? 'espera' : 'mira'; }
  else if (t < P.nosevan + .2) p = 'mira'; else if (t < P.pegados) p = 'nosabe'; else if (t < P.soloeso - .1) p = 'mira'; else if (t < P.dificil) { p = 'mira'; o.giro = -90; } else if (t < P.mano) p = 'mira';
  else if (t < P.nada1 + .45) { o.giro = -90; if (t < P.mano + .28) p = 'mira'; else { p = 'estira'; o.t0 = P.mano + .3; } } else if (t < P.cuesta - .14) p = 'mira'; else if (t < P.nada2) p = 'palpa'; else if (t < P.siempre - .14) p = 'mira';
  else if (t < P.noconsta - .3) { p = 'miraMano'; o.t0 = P.siempre + .1; o.giro = -90; } else if (t < P.redacta) { o.giro = -90; p = 'miraBrazo'; o.t0 = P.noconsta - .25; o.runas = viaRunas(t, P.noconsta - .15, P.noconstaE - .3); }
  else if (t < P.firma + .05) { o.giro = -90; p = 'mira'; } else if (t < P.firma + 1.2) { o.giro = -90; p = 'firma'; o.i = Math.min(12, 1 + Math.floor((t - P.firma - .05) * 11)); } else if (t < FAM_GOTA + .06) { o.giro = -90; if (t < P.gota) { p = 'rie'; o.i = 0; } else p = 'espera'; }
  else if (t < P.doblarse) { o.giro = -90; p = t < FAM_GOTA + .9 ? 'alarma' : 'miraArriba'; } else if (t < P.doblan + .3) p = 'mira'; else if (t < P.llano) p = t < P.doblan + 1.6 ? 'alarma' : 'mira'; else if (t < P.yadoblada - .1) { p = 'quieto'; o.vista = 'espalda'; o.giro = 180; } else p = 'quieto', o.vista = 'tres4';
  return viaSki(t, D, p, o);
}
function famPliegoP(t, D, ski) {
  const P = famP, q = famDia(t), R = P.redacta, o = { en: [180, 140], giro: 20 };
  o.ojos = famDe(t, [[0, 'feliz'], [P.trueno + .55, 'arriba'], [P.dequees, 'izq'], [P.deagua + .5, 'susto'], [P.llueve, 'izq'], [P.dia, 'arriba'], [P.nosevan, 'izq'], [P.dificil, 'neutro'], [P.mano + .4, 'izq'], [P.nada1, 'susto'], [P.nada1 + 1, 'izq'], [P.siempre, 'pedante'], [P.noconsta, 'izq'], [P.otravez + .3, 'triste'], [R + .1, 'pedante'], [R + .4, 'abajo'], [P.firma - .1, 'izq'], [P.firma + 1.3, 'feliz'], [P.gota, 'neutro'], [P.gota + .3, 'arriba'], [FAM_GOTA, 'susto'], [P.doblan + .4, 'izq'], [P.doblan + 1.1, 'der'], [P.doblan + 1.8, 'susto'], [P.llano + .5, 'neutro']]);
  if (q) { const l = q.u > .18 && q.u < .6; if (l) o.cierra = true, o.ojos = 'cierra'; }
  if (t > P.mano + .35 && t < P.nada1 + .5) { o.giro = lerp(20, 48, en01(t, P.mano + .35, P.mano + .7)); o.tapa = .32 * en01(t, P.mano + .5, P.mano + .8) * (1 - en01(t, P.nada1 + .3, P.nada1 + .5)); }
  if (t > R - .1 && t < P.gota) {
    o.giro = claves(t, [[R, 20], [R + .3, 6], [P.firma - .3, 6], [P.firma, 50], [P.gota - .3, 50], [P.gota, 20]]); const S = P.firma + .96;
    if (t < P.firma - .1) { o.lengua = .3 * en01(t, R + .25, R + .7); if (t > R + .3 && t < R + 1.95) { const u = lin01(t, R + .45, R + 1.8), f = (u * 5) % 1, en = en01(t, R + .3, R + .5) * (1 - en01(t, R + 1.75, R + 1.95)); o.pluma = { en: [lerp(24, -8 + f * 17, en), lerp(72, 40 - Math.floor(u * 5) * 4.4, en), lerp(-6, -37, en)], alabeo: lerp(-12, -24 + Math.sin(t * 38) * 7, en) }; } }
    else if (t < S + .32) { const m = ski.punto('manoI'); o.hacia = [m[0] + 1, m[1] + 3, m[2] - 4]; o.lengua = en01(t, P.firma - .1, P.firma + .25) * (1 - en01(t, S, S + .32)); }
  }
  const g = t - FAM_GOTA; if (g > 0 && g < 1) { o.aplasta = .7 * Math.exp(-g * 5) * Math.cos(g * 20); o.y = g < .3 ? Math.sin(g / .3 * PI) * 9 : 0; }
  return D.viaPliego(o);
}
function famDoblezP(t, D) {
  const P = famP, C = [-110, 130], cara = (gesto, x = {}) => D.dobCara({ en: C, gesto, mojada: 0, ...x });
  if (entre(t, P.deagua - .14, P.llueve - .14)) return cara(dobGesto('lado', 'neutra', en01(t, P.deagua + .2, P.deagua + .6)));
  if (entre(t, P.dificil - .14, P.mano - .14)) return cara(dobGesto('neutra', 'lado', en01(t, P.dificil + 1.1, P.dificil + 1.6)));
  if (entre(t, P.nada2 - .14, P.siempre - .14)) return cara(dobGesto('dulce', 'sonrisa', en01(t, P.nada2 + .55, P.nada2 + .85)));
  const w = P.doblan;
  if (t < w) return D.doblez({ en: C, giro: -90, mojada: 0, guion: [[P.A, 'reposo'], [P.trueno + .55, 'mira', .25], [P.nube + 2.2, 'disimula', .4], [P.llueve - .05, 'habla', .3], [P.llueve + 1.7, 'mira', .5], [P.dia, 'tapa', .3], [P.dia + 1, 'reposo', .2], [P.dia + 1.45, 'tapa', .2], [P.dia + 2.2, 'mira', .2], [P.dia + 2.7, 'tapa', .2], [P.nosevan - .3, 'reposo', .3], [P.pegados + .2, 'habla', .3], [P.pegados + 2, 'ala', .4], [P.dificil - .3, 'reposo', .4], [P.redacta + .6, 'lado', .5], [P.firma + .4, 'reposo', .5], [FAM_GOTA - .5, 'mira', .2], [FAM_GOTA + .05, 'asombro', .12], [P.doblarse - .42, 'gacha', .16], [P.doblarse - .2, 'alza', .1]] });
  /* va casa por casa, comprobando que nadie se queda sin doblar */
  const r = ruta(t, [[w + .15, ...C], [w + .9, 96, 330], [w + 1.15, 96, 330], [w + 1.85, -170, 340], [w + 2.1, -170, 340], [w + 2.75, ...FAM_LLANO]], { giro: -90, gira: .22 });
  return D.doblez({ ...r, mojada: 0, guion: [[w, 'alza'], [w + .1, 'reposo', .1], [w + .88, 'tiende', .14], [w + 1.12, 'reposo', .1], [w + 1.84, 'tiende', .14], [w + 2.08, 'reposo', .1], [w + 2.8, 'mira', .4], [P.llano + .7, 'reposo', .6], [P.nosedobla + .5, 'lado', .35], [P.yadoblada - .15, 'reposo', .3], [P.yadoblada + 1.25, 'gacha', .5], [P.tumbese - .1, 'reposo', .4], [P.nosevolver - .25, 'reposo', .3], [P.nosevolver + 1.5, 'plegada', 1.7]] });
}
actua(famP.A, famP.END, (t, D) => {
  const P = famP, solo = t >= P.nosevolver - .2, ll = t > P.doblan; famDoblezP(t, D); if (solo) return;   // el último plano: el llano y ella
  const s = famSkiP(t, D); if (!entre(t, P.firma + 1.3, P.gota + .36)) famPliegoP(t, D, s); famVecinosP(t, D);   // en «qué pena», fuera: solo asomaba una esquina
  const q = famDia(t), bp = q ? (q.u > .15 && q.u < .62 ? 'tumbada' : 'mastica') : famDe(t, [[0, 'mastica'], [P.trueno + .5, 'quieta'], [P.llueve, 'mastica'], [P.pegados, 'huele'], [P.soloeso, 'quieta'], [P.mano, 'mastica'], [P.otravez, 'ofendida'], [P.redacta + .5, 'quieta'], [FAM_GOTA, 'quieta'], [P.llano, 'quieta']]);
  D.viaBrusca({ pos: bp, en: [-260, 220], giro: -90 }); D.viaPelusa({ en: [-206, 176], mira: 1, ...(t > FAM_GOTA ? { pos: 'susto', t0: FAM_GOTA + .1 } : t > P.trueno + .5 ? { pos: 'susto', t0: P.trueno + .52 } : {}) });
  /* pegados: la pestaña, y la vecina que lo intenta */
  if (entre(t, P.pegados - .2, P.dificil)) for (const [x, z] of [[-30, 274], [-88, 326], [2, 342], [82, 288]]) D.pon(lamina(famPestana(), { grosor: .5 }), { en: [x, .7, z - 21], inclina: 88 });
});

/* ---------- la tormenta se cierra: desde que el pueblo se pliega hasta el último cuadro ---------- */
/* 0 cuando empieza a plegarse … 1 en el último plano. Acaba en la luz con la que abre SKTEC, sea la que sea: se lee de LUCES[1], que 53_techo.js envuelve después */
const famTorm = t => clamp(.34 * en01(t, famP.doblan + .6, famP.llano + .4) + .3 * en01(t, famP.nosedobla, famP.tumbese + .4) + .36 * en01(t, famP.tumbese + .4, famP.nosevolver + 1.8));
const famMezLuz = (a, b, u) => typeof a === 'number' && typeof b === 'number' ? lerp(a, b, u) : Array.isArray(a) && Array.isArray(b) && a.length === b.length ? a.map((v, i) => famMezLuz(v, b[i], u)) : a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b) ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(k => [k, k in a && k in b ? famMezLuz(a[k], b[k], u) : a[k] ?? b[k]])) : b ?? a;
const famLuz0 = LUCES[1], famLuzMia = LUCES[1] = t => { const u = t < famP.END ? famTorm(t) : 0; if (u <= 0) return famLuz0(t); const L = famLuz0(t), Q = LUCES[1] !== famLuzMia ? LUCES[1](SKTEC.A + .01) : { ...L, sol: { ...L.sol, k: L.sol.k * .38, col: [206, 214, 232] }, cielo: { ...L.cielo, arriba: [150, 158, 178], horizonte: [152, 156, 170], suelo: [104, 104, 116] }, ambiente: .4, niebla: { k: .05, col: [140, 146, 162] } }; return famMezLuz(L, Q, u); };
/* la lluvia de lejos: rayas finas pegadas a la página de detrás, sin corona */
function famLlueve(t, D) { const u = famTorm(t); if (u > .02) D.particulas({ tipo: 'lluvia', x: [-650, 650], y: [0, 700], z: [560, 748], n: Math.round(850 * u), tam: [.8, 1.35], a: .4 + .3 * u, cae: 620, col: [146, 190, 228], luz: false, brillo: .9 }); }
actua(famP.doblan, famP.END, famLlueve);

/* ---------- las tomas ---------- */
famT(famP.A, 'pal: un trueno pequeño', { ojo: [20, 150, -470], mira: [22, 100, 250], fov: 40 }, { ojo: [20, 144, -440], mira: [22, 112, 250], fov: 40 });
famT(famP.nube, 'pal: entra la nube', { ojo: [-40, 44, -150], mira: [90, 300, 420], fov: 56 }, { ojo: [-30, 44, -140], mira: [50, 320, 420], fov: 56 });
famT(famP.dequees - .1, 'pal: de qué es', { ojo: [-10, 126, -230], mira: [76, 86, 150], fov: 36 });
famT(famP.deagua - .14, 'pal: de agua', { ojo: [-104, 96, -84], mira: [-108, 64, 130], fov: 34 }, { ojo: [-106, 94, -64], mira: [-108, 66, 130], fov: 34 });
famT(famP.llueve - .14, 'pal: todos los días', { ojo: [-230, 124, -180], mira: [-46, 54, 190], fov: 38 }, { ojo: [-205, 120, -150], mira: [-50, 56, 190], fov: 38 });
famT(famP.dia - .03, 'pal: tres días', { ojo: [0, 262, -880], mira: [0, 182, 400], fov: 40 }, { ojo: [0, 222, -770], mira: [0, 168, 400], fov: 40 });
famT(famP.nosevan - .12, 'pal: por qué no se van', { ojo: [150, 122, -200], mira: [6, 88, 160], fov: 36 });
famV(famP.pegados - .14, 'pal: pegados', [[famP.pegados, [[-30, 90, 46], [-23, -11, 276], 34]], [famP.pegados + 1.4, [[-30, 86, 56], [-23, -10, 276], 34]], [famP.pegados + 2.6, [[-150, 116, -190], [-64, 46, 170], 36]], [famP.pegadosE, [[-160, 116, -205], [-62, 46, 170], 36]]]);
famT(famP.soloeso - .12, 'pal: la esquina de la hoja', { ojo: [800, 62, -380], mira: [250, 142, 130], fov: 42 }, { ojo: [782, 60, -366], mira: [250, 140, 130], fov: 42 });
famT(famP.dificil - .14, 'pal: es más difícil', { ojo: [-116, 94, -76], mira: [-108, 64, 130], fov: 34 }, { ojo: [-114, 92, -44], mira: [-108, 68, 130], fov: 34 });
famT(famP.mano - .14, 'pal: la mano', { ojo: [92, 112, -220], mira: [96, 66, 145], fov: 37 }, { ojo: [98, 106, -180], mira: [104, 62, 145], fov: 37 });
famT(famP.cuesta - .14, 'pal: cuánto me cuesta', { ojo: [-70, 122, -190], mira: [40, 86, 150], fov: 35 });
famT(famP.nada2 - .14, 'pal: nada (2)', { ojo: [-107, 92, -44], mira: [-108, 69, 130], fov: 33 });
famT(famP.siempre - .14, 'pal: siempre cuesta algo', { ojo: [120, 126, -170], mira: [52, 88, 145], fov: 36 }, { ojo: [110, 124, -150], mira: [52, 88, 145], fov: 36 });
famT(famP.noconsta - .1, 'pal: no consta', { ojo: [20, 116, -250], mira: [92, 78, 150], fov: 36 }, { ojo: [44, 112, -180], mira: [90, 80, 150], fov: 36 });
famV(famP.redacta - .14, 'pal: redacta y firma', [[famP.redacta, [[150, 92, -90], [178, 50, 140], 34]], [famP.firma - .45, [[154, 86, -72], [178, 50, 140], 34]], [famP.firma + .2, [[72, 124, -225], [104, 86, 190], 36]], [famP.firma + 1.7, [[78, 122, -190], [100, 88, 190], 36]]]);
famT(famP.firma + 1.3, 'pal: qué pena', { ojo: [326, 122, 74], mira: [196, 88, 296], fov: 34 }, { ojo: [320, 120, 90], mira: [196, 90, 296], fov: 34 });
famT(famP.gota + .36, 'pal: la primera gota', { ojo: [100, 40, -84], mira: [98, 20, 130], fov: 38 }, { ojo: [100, 78, -56], mira: [98, 6, 130], fov: 38 });
famT(famP.doblarse - .14, 'pal: a doblarse', { ojo: [-150, 74, -80], mira: [-104, 58, 130], fov: 40 });
famT(famP.doblan - .06, 'pal: se pliegan', { ojo: [0, 290, -900], mira: [0, 168, 400], fov: 40 });
famV(famP.llano, 'pal: el llano', [[famP.llano + .25, [[120, 520, -470], [0, 10, 320], 42]], [famP.nosedobla + .1, [[-16, 156, -232], [-6, 46, 460], 36]], [famP.nosedoblaE, [[-20, 150, -218], [-6, 44, 460], 36]]]);
famT(famP.yadoblada - .1, 'pal: ya estoy doblada', { ojo: [-50, 88, 246], mira: [-104, 48, 480], fov: 36 });
famT(famP.tumbese - .1, 'pal: túmbese', { ojo: [34, 142, -240], mira: [-78, 82, 140], fov: 36 });
famT(famP.nosevolver - .2, 'pal: no sé volver', { ojo: [-80, 126, -290], mira: [-66, 126, 480], fov: 36 }, { ojo: [-74, 142, -480], mira: [-60, 142, 480], fov: 36 });
