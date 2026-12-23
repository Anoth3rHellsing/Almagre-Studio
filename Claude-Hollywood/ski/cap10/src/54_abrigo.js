/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» · ESCENAS 6 y 7 · «EL ABRIGO» (SKAGB) y «LOS TEJADOS» (SKTJD) · agente D26 · prefijo abr / ABR_
   EL ABRIGO es una película de detectives rodada completamente en serio: contraluz, planos cortos, silencios. El sospechoso es un espejo.
     La broma está siempre DETRÁS o AL LADO de SKI, nunca la señala la cámara: Borrego asomando por el canto del espejo, las morsas con tablones en el ojo de buey, la etiqueta.
     GEOGRAFÍA: la luz (el farol en el cajón) a la izquierda; SKI a la izquierda, mirando a la derecha; el espejo a la derecha; Borrego, detrás del espejo. No se cruza el eje.
   LOS TEJADOS es la tierna: planos largos, quietos, los dos sentados en lo que queda del pueblo. Boya se tapa la boca ella sola a mitad de «golpe». La montaña no se enseña.
   abrTiemposSK() → los instantes de los sonidos, para 65_musica.js. Prueba: SK_TAG=d26 node pruebas/abr.js
   ===================================================================== */
if (typeof SK10_BUF_SK !== 'undefined') SK10_BUF_SK.abrLana = ['φ', 'φ'];   /* la manga del abrigo, para comeBufanda */
const ABR_SK = { seco: false, tiempos: null };
const abrU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), abrS = u => { u = clamp(u); return u * u * (3 - 2 * u); }, abrT = (t, a, b) => abrS(abrU(t, a, b));
/* de una lista [[nombre, desde]…] saca { n, a, b, e } del instante t */
function abrPlanoSK(L, t, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][1]) i++; const a = L[i][1], b = i < L.length - 1 ? L[i + 1][1] : fin; return { n: L[i][0], a, b, e: t - a, u: abrU(t, a, b) }; }
/* el instante en que empieza a decirse un trozo de una línea */
function abrFraseSK(S, k, trozo) { const d = DLG.find(q => Math.abs(q.t - S[k]) < .01), x = d ? d.txt || d.es || '' : '', i = x.indexOf(trozo); return i < 0 ? S[k] : S[k] + (d.rev && d.rev[i] !== undefined ? d.rev[i] : (S[k + 'E'] - S[k]) * i / x.length); }

/* ---------- los planos ---------- */
/* dentro de cada plano el zoom no cambia (los sprites saltarían de tamaño: pxCell): la cámara solo se desliza */
const ABR_PL_SK = (A => [['fuera', A.A], ['entra', A.dentro - .18], ['pase', A.pase - .3], ['saca', A.saca - .2], ['etiqueta', A.conocido - .1], ['lagrima', A.conocido + 1.25], ['espejo', A.espejo - .16],
  ['montaA', A.monta - .18], ['montaB', A.monta + 1.12], ['montaC', A.monta + 2.1], ['nadie', A.nadie - .18], ['solo', A.nadieE + .2], ['niega', A.niega + 1.25], ['oculta', A.ocultando - .18],
  ['debajo', A.debajo - .18], ['debajo2', A.debajo2 - .17], ['debajo3', A.debajo3 - .17], ['cerca', A.cerca - .18], ['cercaPp', A.debajo4 - .18], ['esperan', A.debajo4E + .3], ['peces', A.peces - .18],
  ['grita', A.pecesS - .15], ['golpe', A.golpe - .16], ['lequeda', A.lequeda - .17], ['elque', A.elque - .17], ['prueba', A.prueba - .1], ['esto', A.prueba + .42], ['nofrio', A.nofrio - .17],
  ['manga', A.manga - .16], ['manga2', A.manga + 1.45], ['tablones', A.tablones - .16], ['maleta', A.maleta - .16]])(SKAGB);
const ABR_TJ_PL_SK = (J => [['general', J.A], ['banco', J.casas - 2.1], ['sale', J.claraboya - .16], ['resto', J.debajo - .17], ['nieva', J.nieva - .17], ['golpe', J.degolpe - .17], ['barco', J.barco - .17], ['padre', J.padre - .17], ['escucha', J.padre + 2.5],
  ['cuanto', J.cuanto - .17], ['inv', J.inv - .17], ['ventanas', J.ventanas - .17], ['cortina', J.cortina - .1], ['prometido', J.prometido - .17], ['quefrio', J.quefrio - .17], ['ojos', J.ojos - .13], ['nina', J.nina - .18], ['no', J.no - .17]])(SKTJD);

/* ---------- la gente: cada uno con la luz del decorado y su farol ---------- */
function abrSkiSK(put_, t, x, z, D, o = {}) { const { luzFarol, ...q } = o, R = ski10SK(put_, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), ...q }); if (R && R.farol && q.farol !== null) utdFarolSK(put_, t, ...R.farol, { rot: (R.farolG || 0) * Math.PI / 180, zs: (q.zs ?? z) - .5, ...luzFarol }); return R; }
const abrPliSK = (put_, t, x, z, D, o = {}) => pliego10SK(put_, t, x, z, { ...D.opcSK(x, z), ...o });
const abrBruSK = (put_, t, x, z, D, o = {}) => brusca10SK(put_, t, x, z, { ...D.opcSK(x, z), ...o });
const abrBorSK = (put_, t, x, z, D, o = {}) => vecBorregoSK(put_, t, x, z, { ...D.opcSK(x, z), ...o });
const abrPosSK = (lado, ...q) => { for (const w of q.length ? q : ['ski', 'grimr', 'borrego', 'boya']) POS[w] = lado === 'arriba' ? H : 0; };   /* 'arriba': el bocadillo va arriba */
function abrDecoSK(fn, t, o) { if (!ABR_SK.seco) return fn(put, t, o); const nada = () => {}, D = fn(nada, t, { ...o, items: null }); if (o.items) o.items(nada, t, D); return D; }
/* LO QUE DEVUELVE EL ESPEJO: SKI de frente. baja: cm que está sentado */
function abrReflejoSK(x, z, o = {}) { return (P, t, M) => { const q = M.en(x, z), p = POS.ski, g = POS.grimr; ski10SK(P, t, q.x, q.z, { ...skiEstadoSK(t), farol: null, vista: 'frente', anim: 'reposo', y: -(o.baja ?? 0), dir: q.dir, sombra: false, luz: [.8, { col: [150, 84, 36], a: .1 }], borde: [{ col: [255, 206, 128], a: .7, lado: 'izq', grosor: 1, fuera: true }], ...o.ski }); POS.ski = p; POS.grimr = g; }; }
/* sentado delante: el sitio está movido para que la cámara lo vea en el cristal */
const ABR_SENT_SK = abrReflejoSK(46, 672, { baja: 34 });
/* las estibadoras que pasan por el ojo de buey, con tablones: de derecha a izquierda. A mitad, miran hacia arriba y aprietan el paso */
function abrPasanSK(t0, o = {}) { return t => { const L = [], P = (z, f) => L.push([z, f]), ox = FAR_TIE_SK.ojo.x; (o.quien || [[2, 0], [5, 1.25]]).forEach(([q, d], i) => { const e = t - t0 - d, arr = o.mira ? e > o.mira[0] && e < o.mira[1] : false, v = 104, pa = o.mira ? clamp(e - o.mira[0], 0, o.mira[1] - o.mira[0]) : 0, cor = o.mira && e > o.mira[1] ? (e - o.mira[1]) * 70 : 0, d1 = v * (e - pa) + cor, X = ox + (o.x0 ?? 150) - d1; if (X < ox - 230 || X > ox + 230) return;
      morPoneSK(P, t, q, X, 1250 + i * 14, { anim: 'tablones', dir: -1, y: o.y ?? 98, paso: Math.max(0, d1), arriba: arr, sombra: false, noche: .35, borde: [{ col: [255, 196, 120], a: .5, lado: 'abajo', grosor: 1, fuera: true }] }); }); L.sort((a, b) => b[0] - a[0]); for (const [, f] of L) { T0(); f(); } }; }
/* la tienda con quien haga falta. o.gente(put_, t, D) */
function abrTiendaSK(t, cam, o, gente) { camSet(Array.isArray(cam) ? casCamSK(cam) : cam); return abrDecoSK(farTiendaSK, t, { sillaB: false, morsas: false, ...o, items: gente }); }
const ABR_S_SK = FAR_SITT_SK, ABR_SE_SK = FAR_TIE_SK.sillaS;
/* todos en su sitio durante el interrogatorio. bo: cuánto asoma Borrego (0…1) */
function abrCareoSK(put_, t, D, o = {}) { const R = {}; if (o.ski !== false) R.ski = abrSkiSK(put_, t, ABR_S_SK.ski.x + (o.dx || 0), ABR_S_SK.ski.z, D, { anim: 'interroga', dir: 1, ...o.ski });
  if (o.sombra !== 0) { D.sombra(put_, ABR_S_SK.ski.x, ABR_S_SK.ski.z, {}); }
  if (o.bo !== undefined) R.bo = abrBorSK(put_, t, ABR_S_SK.asoma.x, ABR_S_SK.asoma.z, D, { anim: 'asoma', u: o.bo, dir: 1, ...o.borrego });
  if (o.pli !== false) R.pli = abrPliSK(put_, t, 42, 660, D, { anim: 'reposo', dir: -1, ...o.pli }); if (o.bru !== false) R.bru = abrBruSK(put_, t, 206, 690, D, { anim: 'come', dir: 1, ...o.bru }); return R; }
/* un balanceo del cuadro tras un golpe */
function abrTiemblaSK(t, t0, f = 7, dur = .35) { const e = t - t0; if (e < 0 || e > dur) return; const q = f * Math.pow(1 - e / dur, 2) * H / 720; SHX += Math.sin(e * 88) * q; SHY += Math.cos(e * 71) * q * .8; }

/* =====================================================================
   SKAGB
   ===================================================================== */
const ABR_FN_SK = {
  /* 1 · fuera: el barco volcado, la ventisca y el cartel. Entran andando desde la izquierda */
  fuera(t, P) { const v = 62, x = Math.min(-196, -196 - v * (2.55 - P.e)), an = P.e < 2.5; camSet(casCamSK([-134, 785, 2.95, -124, 30, 0, -118], [-112, 785, 2.95, -122, 30, 0, -118], abrS(P.u))); const z = 690;
    abrDecoSK(farFueraSK, t, { farol: [x + 22, 62, z - 6], items: (put_, t, D) => { const R = abrSkiSK(put_, t, x, z, D, an ? { anim: 'andaFarol', recorrido: x + 700, dir: 1 } : { anim: 'reposo', dir: 1 }); luzCaraSK(R, t);
      abrPliSK(put_, t, x - 74, 672, D, { anim: 'andar', dir: 1, recorrido: x + 700 }); abrBruSK(put_, t, x - 150, 700, D, { anim: 'contraViento', dir: 1, recorrido: x + 700 }); bolaSK(put_, t, x - 214, 690, { d: 26, recorrido: x + 700, dir: 1, ...D.opcSK(x - 214, 690) }); } }); },
  /* 2 · dentro: cientos de abrigos blancos y, en medio, uno que no tiene */
  entra(t, P) { abrTiendaSK(t, casCamSK([-6, 700, 2.9, -126, 20, 0, -119], [8, 700, 2.9, -126, 20, 0, -119], abrS(P.u)), {}, (put_, t, D) => { const u = abrT(t, P.a - .3, P.a + 1.5), z = lerp(400, 560, u);
      abrSkiSK(put_, t, -72, z, D, u < 1 ? { anim: 'andaFarol', vista: 'espalda', recorrido: z } : { anim: 'reposo', vista: 'espalda' }); abrBorSK(put_, t, 44, 770, D, { anim: 'reposo', dir: -1 });
      if (P.e > .5) { abrPliSK(put_, t, -150, 560 + 0, D, { anim: 'reposo', dir: 1 }); } }); },
  /* 3 · Borrego, esquilado, temblando entre abrigos */
  pase(t, P) { abrTiendaSK(t, casCamSK([46, 760, 6.7, -87, 30, 0, -100], [58, 760, 6.7, -87, 30, 0, -100], P.u), {}, (put_, t, D) => { abrBorSK(put_, t, 52, 770, D, { anim: P.u > .96 ? 'habla' : 'recibe', dir: -1, mira: [-.6, -.3] }); }); },
  /* 4 · los dos: la pregunta */
  saca(t, P) { abrTiendaSK(t, [-4, 730, 5.3, -98, 30, 0, -104], {}, (put_, t, D) => { abrSkiSK(put_, t, -58, 715, D, { anim: 'charla10', dir: 1 }); abrBorSK(put_, t, 56, 770, D, { anim: 'reposo', dir: -1, mira: [-.8, -.4] }); }); },
  /* 5 · la etiqueta: la ve el público; SKI, no */
  etiqueta(t, P) { const X = 40, zz = 640; abrTiendaSK(t, casCamSK([X + 6, zz, 9.6, -112, 30, 0, -112], [X + 8, zz, 10.6, -106, 30, 0, -108], abrS(P.u)), { espejo: false, muebles: false }, (put_, t, D) => { for (const [i, x] of [-56, 0, 56].entries()) vecAbrigoSK(put_, t, X + x, zz + (i === 1 ? 0 : 26), { ...D.opcSK(X + x, zz), y: 168, sem: 3 + i, tag: i === 1, mece: 1 }); }); POS.borrego = 0; },
  lagrima(t, P) { vecBorregoPpSK(t, { u: lerp(.3, 1, abrT(t, P.a + .1, P.b - .25)) }); POS.borrego = 0; },
  /* 6 · el espejo: se encuentra con alguien */
  espejo(t, P) { const x = 26, z = 660, idea = t > P.a + 1.35; abrTiendaSK(t, casCamSK([62, 705, 5.3, -100, 30, 0, -107], [86, 705, 5.3, -104, 30, 0, -107], abrS(P.u)), { reflejo: abrReflejoSK(x + 26, z + 12, { ski: { vista: 'frente', anim: 'reposo' } }) }, (put_, t, D) => { abrSkiSK(put_, t, x, z, D, { anim: 'reposo', dir: 1, ojos: idea ? 'sarcasmo' : 'punto', hy: idea ? 1 : 0 }); }); },
  /* 7 · monta: el farol en el cajón, la silla, y se sienta */
  montaA(t, P) { const u = abrU(t, SKAGB.monta + .1, SKAGB.monta + .85), hay = t < SKAGB.monta + .84; abrTiendaSK(t, casCamSK([-86, 690, 6.6, -66, 30, 0, -76], [-98, 690, 6.6, -62, 30, 0, -76], P.u), { cajon: true, sillaS: false }, (put_, t, D) => { abrSkiSK(put_, t, -60, 690, D, { anim: 'coge10', u: t < SKAGB.monta + .86 ? lerp(1, .46, u) : lerp(.3, 0, abrU(t, SKAGB.monta + .95, SKAGB.monta + 1.2)), farol: hay ? 'D' : null, dir: -1 }); }); },
  montaB(t, P) { const s = 1 - (1 - abrU(t, P.a + .04, P.a + .62)) ** 2, dx = lerp(-150, 0, s) + (P.e > .62 ? 2.5 * Math.sin((P.e - .62) * 50) * Math.exp(-(P.e - .62) * 12) : 0); abrTiendaSK(t, [-46, 720, 4.8, -62, 52, 0, -60], { sillaS: false, reflejo: () => {} }, (put_, t, D) => { const S = D.piezas.sillaS; put_(S.zs, () => farPonSK(S, [['base', 1], ['mano', D.pesos.mano], ['farol', D.pesos.farol]], { dx }));
      abrBorSK(put_, t, 60, 800, D, { anim: 'reposo', dir: -1, mira: [-1, .4] }); }); if (P.e > .6) abrTiemblaSK(t, P.a + .62, 5, .2); },
  montaC(t, P) { abrTiendaSK(t, casCamSK([-4, 720, 4.8, -112, 30, 0, -44], [6, 720, 4.8, -112, 30, 0, -44], P.u), { reflejo: ABR_SENT_SK }, (put_, t, D) => { const u = abrT(t, P.a, P.a + .3); abrCareoSK(put_, t, D, { ski: { anim: 'interrogaCalla', y: 10 * (1 - u) }, pli: false, bru: false }); }); },
  /* 8 · «Aquí nadie se va…»: parece que tiene a alguien delante */
  nadie(t, P) { utdInterrogaPintaSK(t, { cerca: false }); abrPosSK('abajo'); },
  /* 9 · …y no hay nadie: él, un farol y un espejo. Los demás, mirando */
  solo(t, P) { abrTiendaSK(t, [12, 720, 3.7, -100, 30, 0, -112], { reflejo: ABR_SENT_SK }, (put_, t, D) => { abrCareoSK(put_, t, D, { ski: { anim: 'interrogaCalla' }, pli: { x: 0 }, bru: { anim: 'masticar' } }); abrBorSK(put_, t, 82, 806, D, { anim: 'mira', u: abrT(t, P.a + .35, P.a + .95), dir: -1 }); }); },
  niega(t, P) { abrTiendaSK(t, [10, 640, 8.6, -44, 20, 0, -62], { reflejo: () => {} }, (put_, t, D) => { abrPliSK(put_, t, 6, 640, D, { anim: 'niegaTapa', u: abrU(t, P.a + .12, P.b - .05), dir: -1 }); }); },
  /* 10 · las preguntas: cada vuelta, más cerca */
  oculta(t, P) { abrTiendaSK(t, casCamSK([14, 722, 4.8, -94, 30, 0, -100], [28, 722, 4.8, -94, 30, 0, -100], P.u), { reflejo: ABR_SENT_SK }, (put_, t, D) => { abrCareoSK(put_, t, D, { bru: false }); }); },
  debajo(t, P) { utdInterrogaPintaSK(t, { cerca: false }); abrPosSK('abajo'); },
  debajo2(t, P) { const u = .42 * abrT(t, P.a + .35, P.a + .9); abrTiendaSK(t, casCamSK([90, 722, 6.3, -110, 30, 0, -108], [102, 722, 6.3, -110, 30, 0, -108], P.u), { reflejo: ABR_SENT_SK }, (put_, t, D) => { abrCareoSK(put_, t, D, { ski: { anim: 'interroga' }, bo: u, pli: false, bru: false }); }); },
  debajo3(t, P) { abrTiendaSK(t, [10, 730, 3.9, -128, 30, 0, -96], { reflejo: ABR_SENT_SK, pasa: abrPasanSK(P.a - .5) }, (put_, t, D) => { abrCareoSK(put_, t, D, { bo: .42, bru: { anim: 'masticar' } }); });  abrPosSK('abajo'); /* el bocadillo, abajo: arriba taparía el ojo de buey */ },
  cerca(t, P) { const u = abrU(t, P.a + .15, P.b - .2); abrTiendaSK(t, casCamSK([34, 715, 6.8, -94, 30, 0, -99], [76, 715, 6.8, -95, 30, 0, -99], abrS(P.u)), { reflejo: abrReflejoSK(58, 690, { baja: 34 }), sillaS: false }, (put_, t, D) => { const S = D.piezas.sillaS, dx = 70; put_(S.zs, () => farPonSK(S, [['base', 1], ['farol', D.pesos.farol]], { dx })); abrCareoSK(put_, t, D, { dx, ski: { anim: 'interrogaCerca', u }, pli: false, bru: false, bo: .42 }); }); },
  cercaPp(t, P) { utdInterrogaPintaSK(t, { cerca: true }); abrPosSK('abajo'); },
  esperan(t, P) { abrTiendaSK(t, [66, 730, 5.4, -62, 30, 0, -82], { espejo: false, reflejo: () => {} }, (put_, t, D) => { abrBorSK(put_, t, 58, 760, D, { anim: 'reposo', dir: -1, mira: [-1, -.2] }); abrPliSK(put_, t, -14, 700, D, { anim: 'reposo', i: 0, dir: -1 }); abrBruSK(put_, t, 142, 712, D, { anim: 'quieta', i: 1, dir: -1 }); }); },
  peces(t, P) { utdInterrogaPintaSK(t, { cerca: true }); abrPosSK('abajo'); },
  /* 11 · «¡Peces!» y el golpe en la mesa: el farol salta y lo caza al vuelo con la izquierda */
  grita(t, P) { abrTiendaSK(t, casCamSK([-68, 712, 7, -98, 40, 0, -104], [-56, 712, 7, -98, 40, 0, -104], abrS(P.u)), {}, (put_, t, D) => { abrCareoSK(put_, t, D, { ski: { anim: 'interroga', ojos: 'alarma', i: 2 + Math.floor(P.e * 7) % 3 }, pli: false, bru: false }); }); },
  golpe(t, P) { const G = SKAGB.golpe, e = t - G, caza = e >= .7; abrTiendaSK(t, casCamSK([-36, 712, 4.7, -86, 30, 0, -96], [-40, 712, 4.7, -86, 30, 0, -96], abrS(P.u)), { lampara: false, cajon: true, farol: caza ? 1 - .5 * abrT(t, G + .7, G + 1.1) : 1 - .35 * abrT(t, G + .1, G + .4) }, (put_, t, D) => { const en = e < .3; const R = abrCareoSK(put_, t, D, { ski: en ? { anim: 'golpeMesa', u: clamp(.3 + (e + .16) / .46 * .5), farol: null } : { anim: 'cogeVuelo', u: clamp((e - .3) / .75), farol: null }, pli: { anim: e > 0 && e < 1 ? 'asustado' : 'reposo' }, bru: false }).ski;
      const S = FAR_TIE_SK.farol, F = utdFarolVueloSK(t, [S.x, S.a, S.z], R.manoI || R.mano || [-50, 80, 700]); utdFarolSK(put_, t, F.x, F.y, F.z, { rot: F.rot, ancla: F.ancla, zs: Math.min(F.z, ABR_S_SK.ski.z) - 1 }); }); abrTiemblaSK(t, G, 11, .4); },
  /* 12 · el abrigo */
  lequeda(t, P) { abrTiendaSK(t, casCamSK([88, 724, 6.2, -104, 30, 0, -106], [100, 724, 6.2, -104, 30, 0, -106], P.u), { farol: 1, lampara: false, cajon: true, reflejo: abrReflejoSK(-20, 700, { baja: 0 }) }, (put_, t, D) => { abrSkiSK(put_, t, 20, 706, D, { anim: 'reposo', dir: 1 }); abrBorSK(put_, t, 176, 756, D, { anim: 'asoma', u: .42 + .58 * abrT(t, P.a + .1, P.a + .9), dir: 1 }); }); },
  elque(t, P) { abrTiendaSK(t, [22, 716, 6.4, -104, 30, 0, -106], { farol: 1, lampara: false, cajon: true, espejo: false }, (put_, t, D) => { abrSkiSK(put_, t, -16, 706, D, { anim: 'reposo', dir: 1 }); abrBorSK(put_, t, 76, 742, D, { anim: 'ofrece', u: 0, dir: -1 }); }); },
  prueba(t, P) { abrTiendaSK(t, [22, 716, 6.4, -104, 30, 0, -106], { farol: 1, lampara: false, cajon: true, espejo: false }, (put_, t, D) => { abrSkiSK(put_, t, -16, 706, D, { anim: 'reposo', dir: 1 }); abrBorSK(put_, t, lerp(76, 44, abrT(t, P.a, P.b)), 700, D, { anim: 'ofrece', u: abrU(t, P.a, P.b - .04), dir: -1 }); }); },
  esto(t, P) { utdAbrigoEspejoPintaSK(t); abrPosSK('abajo'); },
  nofrio(t, P) { const r = abrT(t, SKAGB.nofrio + .5, SKAGB.nofrio + 1.3); abrTiendaSK(t, casCamSK([18, 716, 5.9, -99, 30, 0, -104], [26, 716, 5.9, -99, 30, 0, -104], P.u), { farol: 1, lampara: false, cajon: true, espejo: false }, (put_, t, D) => { abrSkiSK(put_, t, -28, 706, D, { anim: 'charla10', dir: 1 }); abrBorSK(put_, t, lerp(48, 80, r), 730, D, r < .6 ? { anim: 'ofrece', u: 1 - r, dir: -1 } : { anim: 'abraza', dir: -1 }); }); },
  /* 13 · la manga */
  manga(t, P) { abrTiendaSK(t, [-10, 640, 7.8, -46, 20, 0, -66], { espejo: false, muebles: false, farol: 0 }, (put_, t, D) => { const e = P.e; abrPliSK(put_, t, -8, 640, D, { anim: 'niegaTapa', i: 1, dir: 1, tapa: Math.round(6 + 60 * abrT(e, .3, .5) * (1 - abrT(e, .95, 1.03))), expr0: e > 1.05 ? 'triste' : e > .3 && e < .95 ? 'arriba10' : 'neutro' }); }); },
  manga2(t, P) { abrTiendaSK(t, casCamSK([92, 690, 6.6, -61, 30, 0, -77], [100, 690, 6.6, -61, 30, 0, -77], P.u), { espejo: false, muebles: false, farol: 0 }, (put_, t, D) => { vecAbrigoSK(put_, t, 128, 700, { ...D.opcSK(128, 700), y: 118, sem: 6, tag: false }); abrBruSK(put_, t, 66, 692, D, { anim: 'comeBufanda', color: 'abrLana', u: clamp(P.e / 1.3), dir: 1 }); }); },
  /* 14 · lo que no ve */
  tablones(t, P) { abrTiendaSK(t, [-4, 905, 5.6, -190, 20, 0, -112], { espejo: false, muebles: false, farol: 0, pasa: abrPasanSK(P.a - .75, { mira: [1.35, 1.95], y: 96 }) }, (put_, t, D) => { abrSkiSK(put_, t, -62, 700, D, { anim: 'charla10', dir: 1 }); }); },
  /* 15 · en la puerta: dos conversaciones a la vez, y solo una importa */
  maleta(t, P) { const M = SKAGB.maleta, va = Math.max(0, t - M - 2.2), x = -120 - va * 52; camSet(casCamSK([-150, 720, 4.65, -106, 30, 0, -110], [-190, 720, 4.65, -106, 30, 0, -110], abrT(t, P.a + 1.5, P.b))); const z = 700;
    abrDecoSK(farFueraSK, t, { farol: [x - 16, 62, z - 6], items: (put_, t, D) => { const R = abrSkiSK(put_, t, x, z, D, va > 0 ? { anim: 'andaCharla', recorrido: va * 52, dir: -1 } : { anim: 'charla10', dir: -1 }); luzCaraSK(R, t, { k: .6 }); for (const [n, d, zz] of [['pli', -118, 676], ['bru', -196, 704]]) { const X = x + d - Math.min(va, 1.1) * 30, q = { dir: -1, ...(va > 0 ? { anim: n === 'pli' ? 'andar' : 'contraViento', recorrido: va * 52 + 30 * Math.min(va, 1.1) } : n === 'pli' ? { anim: 'mira10', i: 0 } : { anim: 'masticar' }) }; (n === 'pli' ? abrPliSK : abrBruSK)(put_, t, X, zz, D, q); } abrBorSK(put_, t, -92, 762, D, { anim: 'abraza', dir: -1 }); } }); },
};
function sceneAbrigoSK(t) { const P = abrPlanoSK(ABR_PL_SK, t, SKAGB.END); (ABR_FN_SK[P.n] || ABR_FN_SK.solo)(t, P); }

/* =====================================================================
   SKTJD
   ===================================================================== */
const ABR_CH_SK = [-70, 0, 440], ABR_BY_SK = [110, -16, 455];
/* los tejados con los dos. o: { cam, ski (opciones, o false), boya (opciones, o false), deco } */
/* lo mismo que put_, pero solo se ve dentro del rectángulo (px): la ventana de Amarra, el borde de la claraboya */
/* las manoplas de Boya, tapándose la boca: por delante del hocico (en `seCalla` quedan por detrás de los bigotes y no se leen). u 0…1 */
function abrManoplasSK(put_, R, u, o = {}) { if (u <= 0 || !R || !R.boca) return; const c = ABR_SK.manopla || (ABR_SK.manopla = decPixSK(15, 13, (x, y) => { const d = Math.hypot((x - 7.5) / 6.8, (y - 5.2) / 5.4), p = Math.hypot((x - 2.6) / 2.6, (y - 7) / 3), q = Math.min(d, p); if (y > 9) return x > 3 && x < 12 ? (x === 4 || x === 11 || y === 12 ? [24, 22, 34] : (x & 1) ? [255, 246, 224] : [214, 200, 184]) : null; if (q > 1) return null; if (q > .8) return [24, 22, 34]; return shc([242, 198, 74], (y < 3.4 && x < 9 ? .3 : 0) - (y > 7 || x > 11 ? .24 : 0) - (Math.abs(x - 9) < .6 && y < 5 ? .2 : 0)); }));
  const [x, y, z] = R.boca, k = 1 - (1 - u) ** 3; for (const s of [-1, 1]) put_((o.zs ?? z) - 1.5 - (s > 0 ? .1 : 0), () => { ctx.save(); farSuelSK(c, x + s * lerp(19, 5.4, k), y - 9 - 17 * (1 - k) + (s > 0 ? 1.5 : 0) + (o.tiembla || 0), z, 1.35, {}); ctx.restore(); }); }
const abrRecortaSK = (put_, x0, y0, x1, y1) => (z, f) => put_(z, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); T0(); f(); ctx.restore(); T0(); });
function abrTejadoSK(t, cam, o = {}) { camSet(Array.isArray(cam) ? casCamSK(cam) : cam); lightsBegin(); T0(); luzNocheSK('ventisca'); const [cx, , cz] = ABR_CH_SK, sx = o.andando ? o.andando[0] : cx, sz = o.andando ? o.andando[1] : cz; luzLumbreSK(sx + 26, o.andando ? 60 : 78, sz - 8, t, { radio: o.radio ?? .62, k: .9 });
  return abrDecoSK(senTejadosSK, t, { ...o.deco, items: (put_, t, D) => { luzVentiscaSK(put_, t, o.viento || { k: .75 }); if (o.ski !== false) { const R = abrSkiSK(put_, t, sx, sz, D, { anim: 'sientaChimenea', dir: 1, y: o.andando ? D.alto(sx, sz) : 0, sombra: !!o.andando, ...o.ski }); luzCaraSK(R, t); }
      if (o.boya) { const { asoma, ...q } = o.boya; const dentro = /^(claraboya|asomada)/.test(q.anim); const pb = dentro ? put_ : abrRecortaSK(put_, 0, 0, W, toPx(PJ(ABR_BY_SK[0], -10, 430))[1]), RB = morPoneSK(pb, t, 'boya', ABR_BY_SK[0], ABR_BY_SK[2], { y: dentro ? 0 : ABR_BY_SK[1], asoma: 66, dir: -1, sombra: false, ...D.opcSK(ABR_BY_SK[0], ABR_BY_SK[2]), ...q }); if (q.manoplas) abrManoplasSK(pb, RB, q.manoplas, { tiembla: .5 * Math.sin(t * 31) }); POS.boya = H; } if (o.mas) o.mas(put_, t, D); } }); }
/* la cámara, quieta: es una escena tranquila, y además el terreno de senTejadosSK se vuelve a trazar entero en cuanto se mueve (de 30 a 70 ms el cuadro) */
const ABR_TJ_FN_SK = {
  general(t, P) { const x = lerp(-40, -4, P.u); abrTejadoSK(t, cEnc(60, 470, 1.4, -146, 40, -260, -175), { andando: [x, 560], ski: { anim: 'andaFarol', recorrido: P.u * 70 } }); },
  banco(t, P) { abrTejadoSK(t, cEnc(-46, 450, 3.5, -88, 20, 0, -110), { ski: { anim: t < SKTJD.casas - .3 ? 'chimeneaCalla' : 'sientaChimenea' } }); },
  sale(t, P) { const c = SKTJD.claraboya; abrTejadoSK(t, cEnc(20, 450, 3.7, -74, 62, 20, -100), { boya: t < c + 1 ? { anim: 'claraboya', t0: c + .05 } : { anim: 'claraboyaHabla', mira: [-.8, -.4] }, ski: { anim: t < c + .5 ? 'chimeneaCalla' : 'sientaChimenea' } }); },
  resto(t, P) { abrTejadoSK(t, cEnc(116, 450, 5.8, -56, 10, 130, -84), { boya: { anim: 'claraboyaHabla', mira: [-.8, -.4] } }); },
  nieva(t, P) { abrTejadoSK(t, cEnc(-46, 450, 5.4, -94, 20, 0, -106), {}); },
  golpe(t, P) { const J = SKTJD, c = abrFraseSK(J, 'degolpe', 'lpe'), h = J.golpe + .5; abrTejadoSK(t, cEnc(116, 450, 6.2, -56, 10, 130, -84), { ski: false, boya: t < c ? { anim: 'claraboyaHabla', mira: [-.6, -.2] } : t < h ? { anim: 'seCalla', u: abrU(t, c, c + .2), manoplas: abrU(t, c, c + .2) } : { anim: 'seTapa', u: clamp(.04 + (t - h) / 1.5), manoplas: 1 - abrU(t, h + .3, h + .62) } }); },
  barco(t, P) { camSet({ x: -60, y: -230, z: 1500, zoom: lerp(2.8, 3.9, abrS(P.u)), tx: 0, ty: 20 }); lightsBegin(); T0(); luzNocheSK('ventisca'); abrDecoSK(senTejadosSK, t, { items: (put_, t) => luzVentiscaSK(put_, t, { k: .6 }) }); },
  padre(t, P) { abrTejadoSK(t, cEnc(100, 450, 5.2, -60, 10, 110, -86), { ski: false, boya: { anim: 'senala', t0: P.a } }); },
  escucha(t, P) { abrTejadoSK(t, cEnc(20, 450, 3.7, -76, 72, 20, -100), { boya: { anim: 'claraboyaHabla', mira: [.6, -.4] }, ski: { anim: 'chimeneaCalla' } }); },
  cuanto(t, P) { abrTejadoSK(t, cEnc(-46, 450, 5.8, -94, 20, 0, -106), {}); },
  inv(t, P) { abrTejadoSK(t, cEnc(116, 450, 5.8, -56, 10, 130, -84), { ski: false, boya: { anim: 'claraboyaHabla', mira: [0, .4] } }); },
  ventanas(t, P) { abrTejadoSK(t, cEnc(-120, 900, 1.5, -112, 30, -120, -190), { boya: { anim: 'claraboyaHabla', mira: [-.9, -.2] }, ski: { anim: 'sientaChimenea' } }); },
  cortina(t, P) { camSet(cEnc(545, 640, 4.4, -72, 20, 180, -92)); lightsBegin(); T0(); luzNocheSK('ventisca'); abrDecoSK(senTejadosSK, t, { items: (put_, t, D) => { const [x, y, z] = D.sitios.amarra; const a = toPx(PJ(x - 54, -(y + 92), 640)), b = toPx(PJ(x + 54, -(y + 6), 640));
      morPoneSK(abrRecortaSK(put_, a[0], a[1], b[0], b[1]), t, 'amarra', x, z, { anim: 'cortina', t0: SKTJD.cortina, y: y - 150, dir: -1, sombra: false, ...D.opcSK(x, z) }); luzVentiscaSK(put_, t, { k: .5 }); } }); },
  prometido(t, P) { abrTejadoSK(t, cEnc(20, 450, 3.9, -74, 78, 20, -100), { boya: { anim: 'claraboyaHabla', mira: [t < SKTJD.prometidoE ? 0 : -.8, .2] }, ski: { anim: 'sientaChimenea' } }); },
  quefrio(t, P) { abrTejadoSK(t, cEnc(114, 450, 6.6, -56, 10, 130, -84), { ski: false, boya: { anim: 'claraboyaHabla', mira: [-.7, .1] } }); },
  ojos(t, P) { abrTejadoSK(t, cEnc(-46, 450, 6.3, -96, 20, 0, -106), { ski: { anim: 'levantaOjos', u: abrU(t, P.a + .3, P.a + 2) } }); },
  nina(t, P) { abrTejadoSK(t, cEnc(20, 450, 3.7, -78, 20, 20, -100), { boya: { anim: 'claraboyaHabla', mira: [-.8, -.4] }, ski: { anim: 'levantaOjos', u: 1 } }); },
  no(t, P) { utdMascaraPintaSK(t, { n: 'no', runas: 0, tac: false }); abrPosSK('abajo'); },
};
function sceneTejadosSK(t) { const P = abrPlanoSK(ABR_TJ_PL_SK, t, SKTJD.END); ABR_TJ_FN_SK[P.n](t, P); }

/* =====================================================================
   LOS INSTANTES (para el sonido): números sueltos o listas, en segundos de película. Salen de las mismas cuentas que la imagen.
   ===================================================================== */
function abrTiemposSK() { if (ABR_SK.tiempos) return ABR_SK.tiempos; const A = SKAGB, J = SKTJD, p = (L, n) => L.find(q => q[0] === n)[1], a = n => p(ABR_PL_SK, n), j = n => p(ABR_TJ_PL_SK, n), cada = (t0, t1, d) => Array.from({ length: Math.max(0, Math.floor((t1 - t0) / d + .001)) }, (_, i) => t0 + i * d);
  return (ABR_SK.tiempos = {
    /* la tienda */
    pasosNieve: cada(a('fuera') + .15, a('fuera') + 2.5, .5),      // SKI y los suyos llegan, en la nieve
    puertaTienda: a('entra') + .04,                                // se abre la puerta: la ventisca se queda fuera (campanilla, si la hay)
    pasosMadera: cada(a('entra') + .2, a('entra') + 1.5, .5),      // entra andando sobre las tablas
    dientes: [[a('entra') + .4, a('saca')], [a('esperan'), a('peces')], [a('lequeda'), a('esto')], [a('nofrio'), a('manga')]],   // tramos en que a Borrego se le oyen los dientes
    etiqueta: a('etiqueta') + .15,                                 // «100 % yo»: una nota triste, sola
    lagrimas: a('lagrima') + 1.6,                                  // se le llenan los ojos
    idea: a('espejo') + 1.35,                                      // SKI ve a alguien en el espejo y entorna los ojos
    farolCajon: A.monta + .84,                                     // el farol, sobre el cajón (golpe de cristal y madera; la luz cambia)
    sillaArrastra: [a('montaB') + .08, a('montaB') + .62],         // la silla chirría por el suelo (de, a)
    sillaTope: a('montaB') + .62,                                  // y se clava
    seSienta: a('montaC') + .25,                                   // cruje
    corteSolo: a('solo'),                                          // el corte que enseña que no hay nadie: silencio de golpe
    borregoMira: a('solo') + .35,                                  // Borrego mira a SKI y luego a Pliego
    pliegoNiega: [a('niega') + .12, a('oculta') - .05],            // la tapa, de lado a lado: no preguntes
    aprieta: ['oculta', 'debajo', 'debajo2', 'debajo3', 'cerca', 'cercaPp', 'peces'].map(a),   // cada vuelta del interrogatorio, un corte más cerca
    borregoAsoma: a('debajo2') + .35,                              // Borrego asoma por el canto del espejo
    morsasLejos: cada(a('debajo3') + .1, a('cerca'), .5),          // pasos y tablones en la nieve, al otro lado de la pared
    seAcerca: [a('cerca') + .15, a('cercaPp') - .2],               // la silla cruje hasta casi tocar el cristal
    todosEsperan: a('esperan'),                                    // Brusca deja de masticar: nadie respira
    golpeMesa: A.golpe,                                            // ¡PAM! en la mesa
    farolVuela: [A.golpe + .18, A.golpe + .7],                     // el farol sale volando
    farolCaza: A.golpe + .7,                                       // lo caza con la izquierda (tintineo del asa)
    abrigoSube: a('prueba') + .1,                                  // Borrego levanta el abrigo
    pliegoTapa: [a('manga') + .3, a('manga') + 1],                 // abre… y cierra
    mangaRasga: a('manga2') + .15,                                 // Brusca arranca la manga
    mangaMastica: cada(a('manga2') + .3, a('tablones'), .34),      // y mastica
    morsasTablones: cada(a('tablones'), a('maleta'), .42),         // pasos de carga por la ventanilla, amortiguados
    morsasParan: a('tablones') + .6, morsasCorren: a('tablones') + 1.2,   // miran hacia arriba; echan a correr
    puertaFuera: a('maleta') + .04,                                // otra vez la ventisca
    risa: abrFraseSK(A, 'maleta', 'es mi abogado'),                // SKI se ríe de lo suyo
    pasosSeVan: cada(A.maleta + 2.2, A.END, .48),
    /* los tejados */
    pasosTejado: cada(J.A + .1, j('banco'), .5),                   // nieve honda, muy lejos
    seSientaChimenea: j('banco') + .1,
    claraboya: J.claraboya, boyaSale: J.claraboya + .25,           // la trampilla (madera y nieve que cae); Boya
    callaBoca: abrFraseSK(J, 'degolpe', 'lpe'),                                   // Boya se tapa la boca a mitad de «golpe»
    gorro: J.golpe + 1.15,                                          // y los ojos, con el gorro (lana)
    barco: j('barco') + .2,                                        // el barco del palo torcido: su motivo
    contraventanas: Array.from({ length: 7 }, (_, i) => J.ventanas + (i + .5) / 7.6 * (J.prometido - J.ventanas)),   // se cierran una a una…
    clavos: Array.from({ length: 7 }, (_, i) => [.62, .74, .86].map(k => J.ventanas + (i + k) / 7.6 * (J.prometido - J.ventanas))),   // …y tres martillazos en cada una
    amarraAbre: J.cortina + .35, cortina: [J.cortina + 1.9, J.cortina + 2.7],   // doña Amarra va a decir algo. Corre la cortina
    ojosSuben: [j('ojos') + .3, j('ojos') + 2],                    // SKI levanta los ojos hacia la máscara
    mascara: j('no'),                                              // el corte a la máscara: «No.»
  }); }

/* =====================================================================
   LA CARGA: se rueda en seco (sin pintar el decorado) cada plano a pasos cortos, y así todas las posturas llegan horneadas; luego se pinta un cuadro de los planos caros.
   ===================================================================== */
function abrPrecargaSK(L, fn, fin, paso) { ABR_SK.seco = true; const pos = POS; POS = {}; try { for (let i = 0; i < L.length; i++) { const a = L[i][1], b = i < L.length - 1 ? L[i + 1][1] : fin; for (let t = a + .01; t < b; t += paso) { if (/^(nadie|debajo|cercaPp|peces|lagrima|esto|no)$/.test(L[i][0]) && t > a + .02) break; luzEmpiezaSK(t); fn(t); } } } finally { ABR_SK.seco = false; POS = pos; luzEmpiezaSK(0); } }
/* un cuadro de verdad, a mano: lo que solo se hace al pintar (texturas del terreno en cada encuadre, primeros planos) */
function abrPintaCargaSK(L, fn, nombres) { const pos = POS; POS = {}; for (const [n, a] of L) if (nombres.includes(n)) { luzEmpiezaSK(a + .05); fn(a + .05); luzCierraSK(a + .05); } POS = pos; }
const abrMideSK = f => { const a = performance.now(); f(); (ABR_SK.carga = ABR_SK.carga || []).push(Math.round(performance.now() - a)); };
LOAD_SK.push(['Bajando la luz para el interrogatorio…', () => abrMideSK(() => abrPrecargaSK(ABR_PL_SK, sceneAbrigoSK, SKAGB.END, .16))],
  ['Llamando al sospechoso…', () => abrMideSK(() => abrPintaCargaSK(ABR_PL_SK, sceneAbrigoSK, ['fuera', 'nadie', 'lagrima', 'cercaPp', 'esto', 'etiqueta', 'manga2']))],
  ['Quitando nieve de los tejados…', () => abrMideSK(() => abrPrecargaSK(ABR_TJ_PL_SK, sceneTejadosSK, SKTJD.END, .16))],
  ['Contando ventanas…', () => abrMideSK(() => abrPintaCargaSK(ABR_TJ_PL_SK, sceneTejadosSK, ['general', 'sale', 'golpe', 'barco', 'ventanas', 'cortina', 'no']))]);
