/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» · CANDIL Y LA BAHÍA (agente D25) · prefijo can / CAN_
   sceneCandilSK (SKCAN: el Faro Viejo) · sceneHieloSK (SKHIE: la travesía de la bahía helada) · canTiemposSK (para la música)
   Prueba: SK_TAG=d25 node pruebas/can.js → pruebas/out/hoja_can-*.png

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     La lumbre come charla: baja cuando Candil se duerme, sube palabra a palabra con el chiste del cofre.
     La que más le gusta es la de Grímr: con cada frase suya se estira hacia la máscara (canMimoSK), más que con toda la charla de SKI. En «Hace frío», el salto es el de 05_base.js.
     La mano izquierda se queda en el farol porque está caliente. El hombro, lo mismo, al final.
   LOS SITIOS
     Faro Viejo: SKI en CAN_XS_SK, a la izquierda de la lumbre; Candil a la derecha; Pliego y Brusca detrás de SKI, hacia la puerta.
     La bahía: SKI anda hacia la derecha por z 600, de CAN x0 a 1270 (debajo de la vela). canXSK(t) es su x; el paso y el avance van juntos (canPasoSK): no patina.
   La cámara está quieta en todos los planos: los personajes la cruzan. El fondo es una copia y los píxeles no cambian de tamaño.
   ===================================================================== */
const CAN_XS_SK = -74;                       /* SKI, de pie junto al farol (la lumbre, en x −10) */
const canUSK = (t, a, b) => b10Tr(t, a, b);
/* cuánto está hablando Grímr (0…1): sube al empezar y baja despacio al acabar */
function canGrimrSK(t, cola = .3) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .05 && t < z + cola) h = Math.max(h, canUSK(t, d.t - .05, d.t + .15) * (1 - canUSK(t, z, z + cola))); } return h; }
/* EL MIMO: lo que la lumbre se estira cuando habla él. En los «Hace frío» de la bahía no hace falta: ya salta ella (lumbreGolpeSK) */
function canMimoSK(t) { for (const a of [SKHIE.frio3, SKHIE.frio4]) if (t > a - .3 && t < a + 1.75) return 0; const h = canGrimrSK(t, .7); return h * (.86 + .14 * Math.sin(t * 9)); }
/* la lumbre que se ve: la de 05_base.js, más el chiste (palabra a palabra) y el mimo */
function canNivelSK(t) { const C = SKCAN, joke = t >= C.hola && t < C.sube + .35 ? .2 * canUSK(t, C.hola + .1, C.sube - .1) : 0; return b10Cl(lumbreSK(t) + joke + canMimoSK(t) * (t < C.END ? .3 : .2)); }
/* el plano que toca. L: [[desde, nombre, encuadre], …] */
function canPlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, q] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 4; return { n, q, a, b, i, e: t - a, u: b10Cl((t - a) / Math.max(.01, b - a)) }; }
/* el ámbar en los ojos de la máscara cuando habla él */
function canBrilloSK(R, t, k = 1) { const g = canGrimrSK(t) * k; if (g > .02 && R && R.cara && R.cara[2] - CAM.z > 20) { const p = PJ(R.cara[0], -R.cara[1], R.cara[2]), s = PS(R.cara[2]); LGF(p[0], p[1], 34 * s, '255,170,70', .34 * g); } }
/* LA LENGUA: la llama que se sale por la chimenea del farol y se estira hacia la máscara. (x, alto, z): la chimenea; k 0…1; lado: −1 a la izquierda */
function canLenguaSK(put_, t, x, alto, z, k, lado = -1, tam = 1.7, L = .5) { if (k < .04) return; utdLumbreSK(put_, t, x, alto, z, { L, k: tam * (.25 + .75 * k), inclina: lado * k, humor: 'encantada', brasa: false, humo: false, luz: false }); const p = PJ(x, -(alto + 12 * tam * k), z), s = PS(z); LGF(p[0], p[1], 46 * tam * s, '255,170,80', .3 * k); }
/* lo que la boca de SKI está haciendo */
const canDiceSK = (q, t) => DLG.some(d => d.who === q && t >= d.t && t < (d.end ?? d.t + 1));

/* =====================================================================
   1 · EL FARO VIEJO
   ===================================================================== */
function canPlanosFaroSK() { const C = SKCAN; return [
  [C.A, 'corte', 'viejo.corte'],
  [C.faro + 2.3, 'entra', [-60, 706, 5.2, -98, 20, 0, -112]],
  [C.principal, 'candil', [26, 690, 6.6, -74, 60, 0, -92]],
  [C.duerme1 - .5, 'pp1', null],
  [C.duerme1 + 1.15, 'mengua', [16, 706, 7.0, -84, 40, 0, -100]],
  [C.oiga, 'oiga', [-34, 700, 4.7, -106, 0, 0, -112]],
  [C.aburra - .18, 'pp2', null],
  [C.aburra + 1.05, 'candil', [26, 690, 6.6, -74, 60, 0, -92]],
  [C.quecome, 'oiga', [-34, 700, 4.7, -106, 0, 0, -112]],
  [C.conversacion, 'candil', [26, 690, 6.6, -74, 60, 0, -92]],
  [C.mirada, 'mirada', [-86, 690, 4.9, -96, 40, 0, -112]],
  [C.pagan, 'ski', [-66, 690, 5.6, -113, 0, 0, -112]],
  [C.pasar - .1, 'pliego', [-102, 640, 6.4, -58, 60, 0, -84]],
  [C.diecinueve - .05, 'candil2', [16, 700, 5.6, -84, 60, 0, -92]],
  [C.duerme2 - 1.5, 'mengua2', [-10, 706, 5.5, -106, 0, 0, -112]],
  [C.duerme2 + .2, 'agacha', [-36, 700, 5.8, -84, 0, 0, -100]],
  [C.legusta - .1, 'gusta', [-50, 700, 4.2, -112, 0, 0, -112]],
  [C.facil, 'candil', [26, 690, 6.6, -74, 60, 0, -92]],
  [C.facil + 2.4, 'oye', [-34, 690, 4.9, -106, 0, 0, -112]],
  [C.todos, 'todos', [-30, 706, 3.5, -104, 40, 0, -112]],
  [C.si - .05, 'cara', [-40, 700, 6.6, -118, 0, 0, -118]],
  [C.elque - .1, 'ski', [-66, 690, 5.6, -113, 0, 0, -112]],
  [C.una - .05, 'cara', [-40, 700, 6.6, -118, 0, 0, -118]],
  [C.yosigo - .05, 'sigo', [-44, 690, 5.2, -108, 0, 0, -112]],
  [C.tiempo - .05, 'candil', [26, 690, 6.6, -74, 60, 0, -92]],
  [C.tiempo + 3.1, 'oye', [-34, 690, 4.9, -106, 0, 0, -112]],
  [C.seanota - .05, 'cara', [-40, 700, 6.6, -118, 0, 0, -118]],
  [C.coge, 'coge', [-44, 690, 5.6, -92, 40, 0, -108]],
  [C.cambia + .5, 'mano', null],
  [C.cambia + 2.35, 'quieta', [-52, 690, 7.4, -100, 20, 0, -108]],
  [C.otracosa, 'candil', [4, 690, 5.6, -100, 0, 0, -104]],
  [C.otracosa + 3.0, 'casi', [34, 690, 6.4, -80, 0, 0, -94]],
  [C.duerme3 + .5, 'pp3', null],
  [C.alaque, 'alaque', [-24, 690, 5.0, -104, 0, 0, -108]],
  [C.ronca, 'pp4', null],
  [C.sirena - .1, 'sale', [-30, 706, 3.4, -108, 40, 0, -112]]]; }
/* qué hace SKI en el faro */
function canSkiFaroSK(t, n) { const C = SKCAN; if (t < C.faro + .7) return { anim: 'reposo' };
  if (t < C.oiga) return { anim: 'reposo' }; if (t < C.aburra - .1) return { anim: 'hablar' }; if (t < C.quecome) return { anim: 'reposo' }; if (t < C.conversacion - .2) return { anim: 'hablar' };
  if (t < C.mirada + .75) return { anim: 'reposo', expr: 'abajo' }; if (t < C.pagan) return { anim: 'reposo', dir: -1 }; if (t < C.pasar - .4) return { anim: 'charla10', t0: C.pagan }; if (t < C.pasar + 1.3) return { anim: 'reposo', dir: -1 };
  if (t < C.duerme2 + .2) return { anim: 'reposo' }; if (t < C.sube - .02) return { anim: 'agachaLumbre', t0: C.hola - .3, ...(t < C.hola - .1 ? { i: 0 } : {}) }; if (t < C.legusta + 1.0) return { anim: 'chamusca', u: b10Cl((t - C.sube) / 1.5) * .999 };
  if (t < C.facil + 2.4) return { anim: 'humea', t0: C.legusta + 1 }; if (t < C.todos) return { anim: 'reposo' }; if (t < C.elque - .3) return { anim: 'reposo', expr: t < C.si + .35 ? 'neutro' : 'arriba' };
  if (t < C.una - .1) return { anim: 'hablar' }; if (t < C.yosigo) return { anim: 'reposo', expr: 'arriba' }; if (t < C.tiempo - .3) return { anim: t < C.yosigo + 2.7 ? 'charla10' : 'hablar', t0: C.yosigo };
  if (t < C.coge) return { anim: 'reposo', ...(t > C.seanota ? { expr: 'arriba' } : {}) }; if (t < C.cambia) return { anim: 'coge10', u: b10Cl((t - C.coge) / 2.45) * .999 }; if (t < C.cambia + 2.35) return { anim: 'cambiaMano', u: b10Cl((t - C.cambia) / 1.4) * .999 };
  if (t < C.otracosa + 3) return { anim: 'miraFarol', t0: C.cambia + 2.3 }; if (t < C.alaque - .5) return { anim: 'reposo' }; if (t < C.sirena + 1.25) return { anim: 'charla10', t0: C.alaque }; return { anim: 'andaFarol', dir: -1, recorrido: 60 * (t - C.sirena - 1.25) }; }
function sceneCandilSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKCAN.A); const C = SKCAN, P = canPlanoSK(t, canPlanosFaroSK()), n = P.n;
  POS.ski = H; POS.grimr = H; POS.pliego = H; POS.candil = H;
  /* los primeros planos de Candil: se apaga como una vela, y vuelve de golpe */
  if (n === 'pp1') { vecCandilPpSK(t, { u: b10Cl((t - C.duerme1 + 1.1) / 2.3) }); POS.candil = 0; return; }
  if (n === 'pp2') { vecCandilPpSK(t, { despierta: b10Cl((t - C.aburra + .06) / .7) }); POS.candil = 0; return; }
  if (n === 'pp3') { vecCandilPpSK(t, { u: b10Cl((t - C.duerme3 + 1) / 2.3) }); POS.candil = 0; return; }
  if (n === 'pp4') { vecCandilPpSK(t, { u: 1 }); POS.ski = 0; return; }
  if (n === 'mano') { utdManoFarolPintaSK(t); return; }
  camSet(farCamSK(P.q)); const L = canNivelSK(t), hay = t < C.coge + .95, V = FAR_VIE_SK;
  farViejoSK(put, t, { corte: n === 'corte' || n === 'todos' || n === 'sale' || n === 'bajo', farol: false, silla: n !== 'candil' && n !== 'candil2', lumbre: (.05 + .95 * Math.pow(L, .85)) * farTiemSK(t), items: (put_, tt, D) => {
    /* la lumbre: hacia quien le habla; hacia la máscara, si habla él */
    const G = canGrimrSK(t, .6), xs = t > C.sirena + 1.25 ? CAN_XS_SK - 60 * (t - C.sirena - 1.25) : CAN_XS_SK, s = canSkiFaroSK(t, n), habla = canDiceSK('ski', t), can = canDiceSK('candil', t);
    if (hay) utdFarolSK(put_, t, V.pie.x, V.pie.alto, V.pie.z - .5, { ancla: 'pie', nivel: L, ...(G > .05 ? { inclina: -.95 * G, humor: 'encantada' } : habla ? { hacia: xs } : can ? { hacia: 38 } : {}) });
    if (hay) { const f = t - C.sube; canLenguaSK(put_, t, V.pie.x - 2, V.pie.alto + 31, V.pie.z - 1, G, -1, 1.25); if (f > .02 && f < 1.1) canLenguaSK(put_, t, V.pie.x - 4, V.pie.alto + 26, 688, canUSK(f, .02, .14) * (1 - canUSK(f, .5, 1.05)), -1, 2.7, 1); }
    /* SKI */
    if (n !== 'candil' && n !== 'pliego' || !hay) { const e = { ...skiEstadoSK(t), ...s, pos: false }, R = ski10SK(put_, t, xs, 690, D.opcSK(xs, 690, e));
      if (R && R.farol) utdFarolSK(put_, t, ...R.farol, { rot: (R.farolG || 0) * Math.PI / 180, zs: 689.4, nivel: L, anda: s.anim === 'andaFarol', ...(G > .05 ? { inclina: -.8 * G, humor: 'encantada' } : {}) }); canBrilloSK(R, t); if (typeof luzCaraSK === 'function') luzCaraSK(R, t, { k: .35 }); }
    /* Candil */
    if (n !== 'ski' && n !== 'pliego') { const a = vecCandilAutoSK(t); if ((n === 'todos' || n === 'oye') && !can) a.anim = 'mira'; vecCandilSK(put_, t, 40, 690, D.opcSK(40, 690, { ...a, dir: -1, pos: false, ...(n === 'todos' ? { mira: [CAN_XS_SK, 130] } : {}) })); }
    /* detrás, Pliego y Brusca */
    if (n !== 'candil' && n !== 'candil2') { const m = n === 'mirada' && P.e > .6, h = canDiceSK('pliego', t); pliego10SK(put_, t, -166, 664, D.opcSK(-166, 664, { dir: 1, anim: h ? 'hablar' : 'reposo', pos: false }));
      brusca10SK(put_, t, -196, 812, D.opcSK(-196, 812, { dir: 1, anim: G > .3 || n === 'todos' ? 'mirar' : 'quieta', pos: false })); }
  } }); }

/* =====================================================================
   2 · LA BAHÍA HELADA
   ===================================================================== */
/* los tramos que anda: [desde, hasta, segundos por pisada] y la x. Un cuadro de andar son 8,45 cm; una pisada, cuatro cuadros */
const CAN_CM_SK = 33.8;
let CAN_PASOS_SK = null;
const canPasosSK = () => CAN_PASOS_SK || (CAN_PASOS_SK = [[SKHIE.A, SKHIE.frio3 + .2, .56], [SKHIE.ofendido + .2, SKHIE.lalumbre, .5], [SKHIE.pasillo - .1, SKHIE.vela + .55, .5]]);
const canPasoSK = t => canPasosSK().reduce((s, [a, b, r]) => s + b10Cl(t - a, 0, b - a) / r * CAN_CM_SK, 0);
const canXSK = t => 1270 - canPasoSK(1e4) + canPasoSK(t), canAndaSK = t => canPasosSK().some(([a, b]) => t >= a && t < b);
/* la fila: Brusca pegada a SKI hasta que él se ofende; entonces ella se queda atrás y Pliego adelanta (tiene algo que decir) */
function canFilaSK(t) { const H_ = SKHIE, u = canUSK(t, H_.ofendido + .4, H_.ofendido + 4), v = canUSK(t, H_.pasillo, H_.vela + 1), x = canXSK(t); return { x, brusca: x - lerp(lerp(118, 262, u), 128, v), pliego: x - lerp(lerp(226, 96, u), 236, v), bola: x - 330 - 30 * u }; }
/* la vela, clavada: la punta del carámbano llega al hombro (.94) en el CLINC */
function canVelaSK(t) { const c = SKHIE.carambano + .55; return t < SKHIE.vela ? 0 : t < SKHIE.vela + .75 ? .3 * (t - SKHIE.vela) / .75 : t < c ? .3 + .64 * Math.pow((t - SKHIE.vela - .75) / (c - SKHIE.vela - .75), .8) : Math.min(1, .94 + .06 * (t - c) / .6); }
function canPlanosHieloSK() { const S = SKHIE, X = canXSK, x1 = X(S.setaE), x2 = X(S.frio3 + 1), x3 = X(S.anadie), a = [x2 - 14, 600, 4.7, -119, 0, 100, -132], b = [1256, 600, 4.7, -119, 0, 0, -132]; return [
  [S.A, 'general', [X(S.A) + 1500, 600, .23, -560, 95, -3900, -720]],
  [S.seta - .1, 'seta', [x1 - 200, 600, 1.75, -96, 90, 100, -170]],
  [S.frio3 - .05, 'frio3', a],
  [S.salta + .25, 'nota', [x2 - 40, 610, 6.2, -96, 0, 100, -118]],
  [S.yaestamos - .05, 'que', [x2 - 30, 600, 3.2, -108, 10, 100, -150]],
  [S.frio - .05, 'frio', [x2 + 16, 600, 5.8, -118, 0, 100, -128]],
  [S.general - .05, 'engeneral', [x2 + 700, 600, .27, -420, 60, -3300, -1300]],
  [S.nohablo - .05, 'que', [x2 - 30, 600, 3.2, -108, 10, 100, -150]],
  [S.ofendido, 'ofende', [x2 + 60, 600, 1.5, -110, 100, 100, -170]],
  [S.apaga, 'apaga', [X(S.apaga + 2) - 40, 600, 2.1, -92, 80, -260, -190]],
  [S.lalumbre - .05, 'lalumbre', [x3 - 46, 600, 3.4, -90, 20, -120, -140]],
  [S.calla, 'calla', [x3 + 10, 600, 5.2, -108, 10, -60, -126]],
  [S.bronca - .05, 'bronca', [x3 - 10, 600, 2.8, -98, 20, -160, -160]],
  [S.bronca + 2.15, 'nueve', [x3 + 30, 600, 1.2, -150, 120, -560, -250]],
  [S.feliz - .1, 'feliz', [x3 - 20, 600, 4.4, -88, 10, -60, -128]],
  [S.pasillo - .1, 'pasillo', [x3 + 90, 600, 1.75, -96, 90, -300, -200]],
  [S.vela, 'vela', [1290, 600, 1.02, -250, 60, -560, -230]],
  [S.carambano + .47, 'hombro', null],
  [S.nudillos + .05, 'nudillos', null],
  [S.nudillos + 1.55, 'suena', [1262, 600, 3.7, -110, 10, -100, -140]],
  [S.endurece - .05, 'endurece', [1284, 600, 5.8, -118, 0, -40, -126]],
  [S.podias - .05, 'podias', [1240, 600, 2.5, -100, 40, -200, -170]],
  [S.tres - .05, 'tres', [1284, 600, 5.8, -118, 0, -40, -126]],
  [S.cuando - .05, 'frio3', b],
  [S.cuatro - .05, 'cuatro', [1276, 600, 6.6, -122, 0, -40, -126]],
  [S.arrima, 'arrima', [1262, 600, 6.4, -108, 0, -40, -128]]]; }
/* qué hace SKI en la bahía */
function canSkiHieloSK(t, n) { const S = SKHIE, an = canAndaSK(t), rec = canPasoSK(t);
  if (t < S.frio3 + .2) return { anim: t < S.setaE ? 'andaCharla' : 'andaFarol', recorrido: rec };
  if (t < S.yaestamos) return { anim: 'reposo', expr: t > S.frio3 + .9 ? 'sarcasmo' : 'arriba' };   /* él mira hacia su máscara, no al farol: no lo ve */
  if (t < S.frio) return { anim: 'charla10', t0: S.yaestamos }; if (t < S.donde) return { anim: 'reposo', expr: 'arriba' }; if (t < S.general) return { anim: 'hablar' }; if (t < S.nohablo) return { anim: 'reposo', expr: t > S.generalE - .5 ? 'parpadeo' : 'neutro' };
  if (t < S.ofendido + .2) return { anim: 'charla10', t0: S.nohablo - .4, expr: 'sarcasmo' }; if (t < S.lalumbre) return { anim: 'ofendido10', recorrido: rec };
  if (t < S.anadie) return { anim: 'reposo', expr: 'sarcasmo' }; if (t < S.elcontrato) return { anim: 'hablar', expr: 'sarcasmo' }; if (t < S.calla) return { anim: 'reposo', expr: 'lado' }; if (t < S.bronca - .05) return { anim: 'aprieta', u: b10Cl((t - S.calla) / 2.3) * .999 };
  if (t < S.feliz) return { anim: 'bronca', t0: S.bronca }; if (t < S.pasillo - .1) return { anim: 'miraFarol', t0: S.feliz }; if (an) return { anim: t < S.pasilloE ? 'andaCharla' : 'andaFarol', recorrido: rec };
  if (t < S.nudillos) return t < S.carambano + .5 ? { anim: 'reposo' } : { anim: 'clinc', u: b10Cl((t - S.carambano - .55) / 1.3) * .999 }; if (t < S.suena) return { anim: 'nudillos10', i: Math.min(7, 6 + Math.floor((t - S.nudillos - 1.5) / .5)) }; if (t < S.endurece) return { anim: 'hablar' };
  if (t < S.podias) return { anim: 'reposo', expr: t > S.endurece + 2.5 ? 'punto' : 'arriba' }; if (t < S.tres) return { anim: 'bronca', t0: S.podias }; if (t < S.cuando) return { anim: 'reposo', expr: t > S.tresE - .7 ? 'punto' : 'arriba' }; if (t < S.frio4) return { anim: 'hablar' };
  if (t < S.cuatro - .35) return { anim: 'reposo', expr: t > S.frio4 + 1.1 ? 'punto' : 'neutro' }; if (t < S.arrima) return { anim: 'hablar', expr: t > S.cuatro + .7 ? 'lado' : 'punto' };
  /* el hombro: se arrima, se ablanda; se aparta y se da con los nudillos: tink. Otra vez, porque hace gracia */
  const e = t - S.arrima; for (const g of CAN_TINK_SK) if (e > g - .22 && e < g + (g > 4 ? .8 : .3)) return { anim: 'nudillos10', i: e < g - .1 ? 0 : e < g ? 1 : e < g + .12 ? 2 : e < g + .24 ? 3 : 4 };
  return { anim: 'arrimaHombro', u: Math.min(.999, b10Keys([[0, 0], [.45, 0], [1, 1], [2.05, 1], [2.36, 0], [2.95, 0], [3.4, 1], [3.8, 1], [4.06, 0]], e)) }; }
const CAN_TINK_SK = [2.6, 4.3];
/* el hombro de éter: al calor le sale el ámbar por el canto; al golpearlo helado, una estrella dura */
function canHombroSK(put_, t, R, u) { if (!R || !R.hombro) return; const [x, y, z] = R.hombro, p = PJ(x, -y, z), s = PS(z); if (u > .3) LGF(p[0], p[1], 30 * s, '255,160,70', .5 * (u - .3) / .7);
  for (const g of CAN_TINK_SK) { const e = t - SKHIE.arrima - g; if (e < 0 || e > .4) continue; put_(z - 3, () => { const k = 1 - e / .4, w = Math.max(1, 1.3 * s); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6); for (let i = 0; i < 12 * k + 2; i++) { ctx.fillStyle = i < 5 ? '#ffffff' : '#c4dcff'; const q = i * w; for (const [a, b] of [[q, 0], [-q, 0], [0, q], [0, -q]]) ctx.fillRect(p[0] + a - w / 2, p[1] + b - w / 2, w, w); } ctx.restore(); }); } }
function sceneHieloSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKHIE.A); const S = SKHIE, P = canPlanoSK(t, canPlanosHieloSK()), n = P.n, F = canFilaSK(t), x = F.x;
  POS.ski = H; POS.grimr = H; POS.pliego = H;
  if (n === 'hombro') { utdHombroPintaSK(t); return; } if (n === 'nudillos') { utdNudillosPintaSK(t); return; }
  camSet(pueCamSK(P.q)); lightsBegin(); T0(); luzNocheSK('bahia'); const nada = () => {}, lejos = n === 'general' || n === 'engeneral', ps = P.q[2], L = canNivelSK(t), G = canGrimrSK(t, .6), salto = lumbreGolpeSK(t);
  if (lejos) { const f = pueSkiLejosSK(put, t, x, 600, { q: canAndaSK(t) ? 'anda' : 'quieto', dir: 1, fila: true, bola: 44 }); luzLumbreSK(...f, t, { nivel: L }); const p = PJ(f[0], -f[1], f[2]); LGF(p[0], p[1], 26, '255,190,100', .85); pueBahiaSK(put, t, {}); luzVentiscaSK(put, t, { dir: -1, cerca: .5 }); flush(); lightsComp(1); return; }
  /* primero el farol (su luz), y luego los demás, que la ven */
  const s = canSkiHieloSK(t, n), e = { ...skiEstadoSK(t), ...s, pos: false }, an = canAndaSK(t), R0 = ski10SK(nada, t, x, 600, e);
  if (R0 && R0.farol) utdFarolSK(put, t, ...R0.farol, { rot: (R0.farolG || 0) * Math.PI / 180, zs: s.anim === 'arrimaHombro' && s.u > .4 ? 598.8 : 599.4, foco: true, radio: ps > 2.4 && L > .3 ? .6 : 1, nivel: L, golpea: true, anda: an, ...(salto > .04 ? { inclina: -.9 * Math.min(1, salto * 1.6), humor: 'encantada' } : G > .05 ? { inclina: -.75 * G, humor: 'encantada' } : {}) });
  if (R0 && R0.farol) { const c = R0.farol; canLenguaSK(put, t, c[0] - 1, c[1] - 7, 598.6, Math.max(salto, .42 * G * +(canMimoSK(t) > .03)), -1, 1.9); }
  const D = pueBahiaSK(put, t, { vela: canVelaSK(t), palo: 1 }); luzVentiscaSK(put, t, { dir: -1, cerca: ps > 3 ? 0 : ps > 1.6 ? .3 : .6 });
  const q = D.opcSK(x, 600, e); if (q.luz) q.luz = q.luz.map(l => l && l.a ? { ...l, a: l.a * .5 } : l); const R = ski10SK(put, t, x, 600, q); canBrilloSK(R, t, ps > 1 ? 1 : 0); luzCaraSK(R, t); if (n === 'arrima') canHombroSK(put, t, R, s.anim === 'arrimaHombro' ? s.u : 0);
  /* Brusca lo ve: mira la lumbre, mira la máscara, vuelve a la lumbre y mastica más despacio */
  const nota = t > S.frio3 + .5 && t < S.yaestamos + 1.4, nota2 = t > S.frio4 + .5 && t < S.arrima, a = an ? { anim: 'contraViento', recorrido: canXSK(t) - canXSK(S.A) + (118 - (x - F.brusca)) + 200 } : nota ? { anim: 'notaLumbre', u: b10Cl((t - S.frio3 - .5) / 4) * .999 } : nota2 ? { anim: 'notaLumbre', u: b10Cl((t - S.frio4 - .5) / 3.1) * .999 } : t > S.lalumbre ? { anim: 'notaFarol' } : { anim: 'quieta' };
  brusca10SK(put, t, F.brusca, 632, D.opcSK(F.brusca, 632, { dir: 1, pos: false, ...a }));
  const hp = canDiceSK('pliego', t); pliego10SK(put, t, F.pliego, 574, D.opcSK(F.pliego, 574, { dir: 1, pos: false, ...(an ? { anim: 'saltitos', recorrido: F.pliego + 3000 } : { anim: hp ? 'hablar' : 'reposo' }) }));
  bolaSK(put, t, F.bola, 610, { d: 44, dir: 1, ...(an ? { recorrido: F.bola + 3000 } : {}), ...D.opcSK(F.bola, 610) });
  flush(); if (D.fin) D.fin(); lightsComp(1); }

/* =====================================================================
   3 · LO QUE LEE LA MÚSICA, Y EL HORNO
   ===================================================================== */
function canTiemposSK() { const C = SKCAN, S = SKHIE; return { SKCAN: { duerme: [C.duerme1, C.duerme2, C.duerme3], despierta: [C.aburra, C.facil], sube: C.sube, coge: C.coge + 1.05, cambia: C.cambia + .55, ronca: C.ronca },
  SKHIE: { pasos: canPasosSK().map(p => p.slice()), vela: S.vela + .05, clinc: S.carambano + .55, nudillos: [S.nudillos + .7, S.nudillos + 1.1], arrima: [S.arrima + 1, S.arrima + 3.3] } }; }
/* se hornea lo que de verdad sale: SKI, recorriendo las dos escenas con lo que hace en cada momento (la escarcha del éter cambia con el tiempo y cada grado es otro dibujo) */
function canHornoSK(a, z, fn) { camSet(pueCamSK([0, 600, 3, -100, 0, 0, -120])); const nada = () => {}; for (let t = a; t < z; t += .1) ski10SK(nada, t, 0, 600, { ...skiEstadoSK(t), ...fn(t), pos: false }); }
LOAD_SK.push(['Dándole charla a la lumbre…', () => canHornoSK(SKCAN.A, SKCAN.END, canSkiFaroSK)], ['Pisando el hielo…', () => canHornoSK(SKHIE.A, SKHIE.ofendido, canSkiHieloSK)], ['Ofendiéndose…', () => canHornoSK(SKHIE.ofendido, SKHIE.END, canSkiHieloSK)]);
