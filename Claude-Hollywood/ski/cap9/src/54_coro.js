/* =====================================================================
   SKI · CAPÍTULO 9 «El mundo callado» · 5 EL CORO (SKCRO) y 8 UN MINUTO (SKMIN) · director de escenas D21 · prefijo cro / CRO_
   5 · EL CORO · la idea: LO MÁS PEQUEÑO DE LA CIUDAD ES LO QUE MÁS SE OYE. Doce bocas abiertas y nada; un libro que encaja; una multa. Y a Fa, que va siguiendo la
       línea con el dedo, se le escapa la nota: la cara de Fa, y luego la sala entera con el anillo subiendo hasta el techo. Cuando todos la miran, el techo, que llevaba
       toda la escena respirando encima de ellos, se queda quieto; y en el último plano el público ve antes que nadie que el techo es una cara. Abajo no lo sabe nadie.
   8 · UN MINUTO · la idea: LA MULTA MÁS TONTA DEL MUNDO, PAGADA. SKI estrena voz sentado en unos almohadones y cuarenta carteles le mandan callar a la vez. Pliego se
       pone delante, del lado del papel. El regalo de Fa y la mano llena de tiza cierran la escena sin que nadie diga nada.
   Cómo está hecho: cada escena tiene su lista de planos (croPlanosSK / croMinPlanosSK: [desde, nombre, encuadre, encuadre al que llega, opciones]); lo que hace cada uno es función de t.
   Los planos que terminan en «Ins» son insertos de K13, K11 o K12 a pantalla completa. Los instantes finos, para la música: croTiemposSK() (al final).
   La cámara está quieta en casi todos los planos: así sorCoroSK guarda la sala en una capa y el cuadro cuesta la mitad. Solo se mueve donde cuenta algo (la llegada, Fa muda, la nota, el corro, el regalo).
   Lo de otros: E8 sorCoroSK · K10 ski9SK, brusca9SK, pliego9SK · K11 topPoneSK, topCorroSK y sus primeros planos · K12 dirTechoSK · K13 los insertos, ondaSK, ondaNotaSK.
   ===================================================================== */
const croU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), croEn = (t, a, b) => t >= a && t < b, croS = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const croLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
const croHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .5))) return true; return false; };
/* cuánto brillan los ojos de Grímr (0…1) */
function croGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, croU(t, d.t - .1, d.t + .1) * (1 - croU(t, z, z + .35))); } return h; }
/* el plano que toca, su cámara (de A a B, con arranque y frenada suaves) y el lado del bocadillo */
function croPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, A, B, i, u: croU(t, a, b), e: t - a, ...(o || {}) }; }
function croCamSK(P) { const u = P.u, c = sorCamSK(P.A, P.B || null, u * u * (3 - 2 * u) * .6 + u * .4); camSet(c); return c; }
const croLadoSK = P => { const y = P.lado === 'abajo' ? 0 : H; for (const w of ['ski', 'grimr', 'pliego', 'brusca']) POS[w] = y; };
/* SKI, con la cara de su línea y los ojos de Grímr encendidos cuando habla */
function croSkiSK(put_, t, x, z, D, o = {}) { const q = D.opcSK(x, z, { ...skiEstadoSK(t), ...o }); if (q.expr === undefined) { const d = croLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski9SK(put_, t, x, z, q), g = croGrimrSK(t); if (g > .01 && R && R.cara && o.vista !== 'espalda' && z - CAM.z > 15) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(300, 36 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(110, 12 * s)), '255,236,170', .4 * pul); }); } return R; }
const croBruSK = (put_, t, x, z, D, o = {}) => brusca9SK(put_, t, x, z, D.opcSK(x, z, o)), croPliSK = (put_, t, x, z, D, o = {}) => pliego9SK(put_, t, x, z, D.opcSK(x, z, o));
/* un topillo, con el suelo que pisa */
const croTopSK = (put_, t, q, x, z, D, o = {}) => { if (D.soloSK) return null; const y = o.y ?? D.altoSK(x, z); return topPoneSK(put_, t, q, x, z, { y, suelo: y, noche: D.noche, ...o }); };
/* los doce del coro en su sitio. En la vista de frente al público, de espaldas. fa: lo que hace Fa si no hace lo de todos */
const CRO_VOZ_SK = ['c4', 'c1', 'fa', 'c0', 'c2', 'c6', 'c5', 'c3', 'c7', 'c8', 'c9', 'c10'];
function croDoceSK(put_, t, D, sitios, o = {}) { if (D.soloSK) return; const { fa, contra, ...r } = o; return sitios.map(([x, z, y], i) => { const q = CRO_VOZ_SK[i], e = q === 'fa' && fa ? fa : {}; return topPoneSK(put_, t, q, x, z, { y, suelo: y, noche: D.noche, sem: i, dir: (x > D.sitios.atril[0]) !== !!contra ? -1 : 1, ...(contra ? { da: 150 } : {}), ...r, ...e }); }); }
/* quién mira qué: la nota y las caras que se vuelven hacia Fa */
const croHaciaSK = (x, X) => (X >= x ? 1 : -1);

/* =====================================================================
   LOS SITIOS (cm, en la planta de sorCoroSK; en 'contra' pasan por D.m)
   ===================================================================== */
const CRO_SITIOS_SK = { ski: [-120, 636], pliego: [-215, 640], brusca: [-20, 600], fa: [40, 790], jefa: [-90, 800], director: [90, 840], almohadon: [-560, 980, 62] };

/* =====================================================================
   5 · EL CORO
   ===================================================================== */
const croTcSK = () => { const C = SKCRO; return { sube: C.mudos - 1.15, sienta: C.sienta - .1, muestra: C.cantan + 1.55, tizas: [[C.cantan + .2, C.cantan + 1.45], [C.ya + .3, C.ya + .95]], trapos: [C.trapos + .3, C.trapos + 1.5, C.trapos + 2.7], cae: C.batuta + .3, coge: C.batuta + .9, encaja: C.encaja + 1.35, gracias: C.gracias + .15, gira: C.multa + .1, infla: C.lengua, lengua: C.lengua + .95, pagina: C.pagina + 1.35, nota: C.escapa, tapa: C.miran + 1.25, callada: C.parado, cara: C.parado + 1.05 }; };
/* en los planos del escenario, quién de los tres asoma en primer término (s, p, b) */
const CRO_TRES_SK = { gracias: 's', rodean: 's', sube: 'sp', quietos: 'sp', relee: 's', lengua: 'sp' };
let CRO_PL_SK = null;
function croPlanosSK() { if (CRO_PL_SK) return CRO_PL_SK; const C = SKCRO, T = croTcSK(), c = 'contra'; return CRO_PL_SK = [
  [C.A, 'sala', { x: 40, y: -300, z: -380, zoom: .9, ty: 400 }, { x: 40, y: -330, z: -330, zoom: 1.12, ty: -50 }],
  [C.mudos - .1, 'frontal', [14, 1080, 2.9, -84, 40, 420, -170], [14, 1080, 3.3, -84, 40, 420, -170]],
  [C.mudos + 2.3, 'mudosIns', null, null, { u0: .85 }],
  [C.mudos + 3.95, 'faMuda', [62, 1046, 8.2, -62, 60, 640, -90], [58, 1046, 9.4, -62, 60, 640, -90]],
  [C.sienta - .1, 'butacas', [118, 1405, 2.68, -222, 40, 560, -240], null, { c }],
  [C.quehacen - .18, 'mascara', [118, 1405, 7.76, -244, 150, 760, -240], null, { c, lado: 'arriba' }],
  [C.cantan - .08, 'cantanIns', null, null],
  [T.muestra, 'ensena', [93.6, 1405, 4.78, -226, 60, 700, -240], null, { c }],
  [C.noseoye - .2, 'hombro', [20, 1060, 1.85, -60, 200, -110, -262], null, { lado: 'arriba' }],
  [C.ya - .1, 'yaIns', null, null],
  [C.ya + 1.75, 'jefaVe', [-90, 800, 7.6, -52, 60, 420, -90], [-90, 800, 8.4, -52, 60, 420, -90]],
  [C.tiende - .1, 'tiende', [86.4, 1395, 6.76, -189.2, 20, 845, -186], null, { c }],
  [C.trapos - .1, 'traposIns', null, null],
  [C.trapos + 1.25, 'desenvuelve', [89.6, 860, 4.24, -84, 60, 330, -120], null, { c }],
  [C.trapos + 2.45, 'nanasIns', null, null],
  [C.nanas + 1.75, 'leen', [34, 1060, 4.14, -92, 60, 480, -110], null],
  [C.batuta - .1, 'batuta', [81.6, 840, 9.56, -41.6, 60, 380, -70], null],
  [C.encaja - .15, 'atrilIns', null, null],
  [C.encaja + 1.95, 'asiente', [202.4, 860, 5.64, -46, 60, 400, -80], null, { c }],
  [C.gracias - .1, 'gracias', [-31.6, 800, 6.3, -62, 40, 340, -110], null],
  [C.multa - .1, 'multaIns', null, null],
  [C.multa + 2.55, 'relee', [120, 864, 9.08, -116, 40, 300, -110], null, { c }],
  [C.lengua - .1, 'lengua', [156, 864, 4.54, -86.4, 60, 300, -120], null, { c }],
  [C.pagina - .05, 'rodean', [0, 850, 3.34, -78, 60, 330, -170], null],
  [C.pagina + 1.15, 'paginaIns', null, null],
  [C.pagina + 2.6, 'notas', [58, 890, 7.7, -62, 60, 470, -80], null],
  [C.dedo - .1, 'faAtril', [-10, 836, 9.4, -52, 60, 480, -76], [-8, 836, 10.6, -52, 60, 480, -76]],
  [C.dedo + 1.35, 'dedoIns', null, null],
  [C.escapa - .75, 'faIns', null, null],
  [C.escapa + 1.45, 'sube', { x: 150, y: -140, z: 210, zoom: .98, ty: 90 }, { x: 150, y: -140, z: 180, zoom: .84, ty: 350 }],
  [C.miran - .05, 'miran', [36.4, 800, 6.12, -56.8, 60, 420, -120], null],
  [T.tapa - .1, 'tapaIns', null, null],
  [C.miran + 2.25, 'quietos', { x: 70, y: -120, z: 150, zoom: .84, ty: 300 }, { x: 70, y: -120, z: 150, zoom: .84, ty: 300 }],
  [T.cara - .1, 'techoIns', null, null]]; }
/* la respiración del techo: la de todos y, cuando se para, suelta el aire que tenía dentro (sin ruido) y ya no coge más */
function croTechoSK(t) { const a = SKCRO.parado; if (t < a || t >= SKCRO.END) return ronquidoSK(t); const e = t - a; return (.5 - .5 * Math.cos((a % 7) / 7 * 2 * Math.PI)) * (1 - croS((e - .15) / .75)); }
function sceneCoroSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKCRO.A); const P = croPlanoSK(t, croPlanosSK(), SKCRO.END); croLadoSK(P); if (/Ins$/.test(P.n)) croInsSK(t, P); else croSalaSK(t, P); }
/* los insertos y los primeros planos a pantalla completa */
function croInsSK(t, P) { const C = SKCRO, T = croTcSK(), e = P.e, z = 1 + .03 * P.u;
  if (P.n === 'mudosIns') topCoroAirePpSK(t, { u: 1, canta: true, junta: 1, noche: 0, sube: 0 });
  else if (P.n === 'cantanIns' || P.n === 'yaIns') { utiFondoSK({}); utiPizarraPintaSK(t, { esc: 6, y: .5, rot: -.03 }); }
  else if (P.n === 'traposIns' || P.n === 'nanasIns') { utiFondoSK({}); const [a, b, c] = T.trapos, q = croS((t - a) / .75) + croS((t - b) / .75) + croS((t - c) / .75); utiPaquetePintaSK(t, { quita: q }); }
  else if (P.n === 'atrilIns') utiAtrilPintaSK(t, { encaja: croU(t, P.a + .3, T.encaja + .25) });
  else if (P.n === 'multaIns') { utiFondoSK({}); const g = croS((t - T.gira) / .5); utiCartelPintaSK('gracias', { esc: 4, y: .48, otra: 'multa', giro: g }); }
  else if (P.n === 'paginaIns') { utiFondoSK({}); utiAbiertoPintaSK(t, { pagina: croU(t, T.pagina - .2, T.pagina + .7) }); }
  else if (P.n === 'dedoIns') { utiFondoSK({}); utiAbiertoPintaSK(t, { pagina: 1, dedo: croU(t, P.a - .3, C.escapa) }); }
  else if (P.n === 'faIns') topFaEscapaPpSK(t, { noche: 0, u: t < T.nota ? .1 * croU(t, P.a, T.nota) : t < T.nota + .25 ? .16 + .08 * croU(t, T.nota, T.nota + .25) : .24 + .28 * croU(t, T.nota + .25, P.b) });
  else if (P.n === 'tapaIns') topFaTapaPpSK(t, { noche: 0, lunas: 0, fi: 0, destapa: 1 - croU(t, T.tapa - .1, T.tapa + .25) });
  else if (P.n === 'techoIns') { const r = croU(t, T.cara, C.END - .5); dirTechoSK(null, t, { vista: 'cenital', luz: 'ambar', resp: 0, revela: r * r * (3 - 2 * r), zoom: 1 + .1 * P.u }); } }
function croSalaSK(t, P) { const C = SKCRO, T = croTcSK(), S = CRO_SITIOS_SK, n = P.n, contra = P.c === 'contra'; croCamSK(P);
  const libro = t >= T.encaja ? (t < T.pagina ? 'dentro' : 'abierto') : 'hueco';
  sorCoroSK(put, t, { vista: contra ? 'contra' : 'escena', atril: { libro, pagina: t >= T.pagina + .7 ? 1 : 0 }, directora: { resp: croTechoSK(t) }, items: (put_, tt, D) => croSalaItemsSK(put_, t, D, P) }); }
function croSalaItemsSK(put_, t, D, P) { const C = SKCRO, T = croTcSK(), S = CRO_SITIOS_SK, n = P.n, contra = P.c === 'contra';
      const W = (x, z) => D.m(x, z), ex = x => contra ? -x : x, L = SKCRO.lengua;
      /* —— ARRIBA, EN LA ÚLTIMA FILA —— */
      if (t < C.trapos) { const [sx, sz, sy] = D.sitios.ski, [px, pz, py] = D.sitios.pliego, [bx, bz, by] = D.sitios.brusca;
        if (n === 'sala') { const e = t - C.A, X = 96 - sk9PuntillasX(e), xs = Math.max(-104, X), qu = X <= -104; croSkiSK(put_, t, xs, 62, D, { y: 146, vista: 'espalda', anim: qu ? 'reposo' : 'puntillas', ...(qu ? {} : { t0: C.A }) });
          croPliSK(put_, t, Math.max(-215, 12 - e * 58), 66, D, { y: 146, anim: 12 - e * 58 > -215 ? 'andar' : 'reposo', dir: -1 }); const xb = Math.max(150, 330 - e * 46); croBruSK(put_, t, xb, 30, D, { y: 146, anim: xb > 150 ? 'sigilo' : 'quieta', dir: -1 }); }
        else if (n === 'hombro') croSkiSK(put_, t, -46, 58, D, { y: 146, vista: 'espalda', anim: 'reposo' });
        else if (contra) { const escr = n === 'ensena', tie = n === 'tiende', a = n === 'butacas' ? (t < T.sienta + .25 ? 'reposo' : 'butaca') : 'butaca';
          croSkiSK(put_, t, sx, sz, D, { y: a === 'reposo' ? 146 : sy, anim: escr ? 'butacaEscribe' : a, dir: n === 'mascara' || n === 'tiende' ? -1 : 1, expr: n === 'butacas' ? (t < T.sienta + 1.6 ? 'neutro' : t % 2.6 < .12 ? 'parpadeo' : 'neutro') : n === 'mascara' ? (t > C.quehacen + .75 ? 'lado' : 'neutro') : n === 'ensena' ? (t < P.a + .6 ? 'abajo' : 'neutro') : tie ? (t < C.tiende + .75 ? 'neutro' : t < C.tiende + 1.5 ? 'abajo' : 'triste') : undefined, ...(n === 'ensena' ? { pizarra9: { que: 'CANTAN.', n: 1 } } : {}) });
          croPliSK(put_, t, px, pz, D, { y: py, anim: n === 'ensena' ? 'asiente' : 'reposo', t0: P.a + .5, dir: -1 }); croBruSK(put_, t, bx, bz, D, { y: by, anim: t > C.sienta + 1.2 && n === 'butacas' ? 'asiente' : 'quieta', dir: 1 });
          if (tie) croTopSK(put_, t, 'jefa', 58, 1392, D, { y: 146, anim: 'tiende', dir: 1 }); } }
      /* —— EL ESCENARIO, LEJOS O CERCA —— */
      const sitJ = W(...S.jefa), sitD = W(...S.director), esp = contra ? { da: 150 } : {};
      const acerca = t >= C.pagina - .05, mirando = t >= T.nota + .25;
      if (contra && n !== 'desenvuelve') { /* de frente al público: el escenario queda detrás de la cámara */ }
      else if (!acerca) { const canta = croEn(t, C.mudos, C.noseoyeE + .4), lee = t >= C.trapos - .1; const an = canta ? 'mudo' : t >= T.sube && t < C.mudos ? 'aire' : lee ? 'atento' : 'manos';
        if (!contra) croDoceSK(put_, t, D, D.coro, { contra, anim: an, ...(an === 'aire' ? { t0: T.sube } : an === 'mudo' ? { sinc: true, t0: C.mudos } : {}), ...(lee && !contra ? { dir: -1 } : {}) });
        if (n !== 'batuta') croTopSK(put_, t, 'director', sitD[0], sitD[1], D, { anim: canta ? 'dirige' : t >= T.sube && t < C.mudos ? 'levantaBrazos' : lee ? 'atento' : 'reposo', t0: T.sube, dir: contra ? 1 : lee ? -1 : -1, ...(contra || t < C.trapos ? { da: 150 } : {}) });
        else croTopSK(put_, t, 'director', sitD[0], sitD[1], D, { anim: 'sueltaBatuta', t0: C.batuta, dir: -1 });
        if (n !== 'tiende') { if (n === 'jefaVe') croTopSK(put_, t, 'jefa', S.jefa[0], S.jefa[1], D, { anim: t < P.a + .7 ? 'reposo' : 'atento', dir: t < P.a + .7 ? 1 : -1 });
          else if (n === 'gracias') croTopSK(put_, t, 'jefa', S.jefa[0], S.jefa[1], D, { anim: 'muestra', txt: 'GRACIAS', est: 'nuevo', dir: 1 });
          else if (n !== 'hombro' || 1) croTopSK(put_, t, 'jefa', sitJ[0] - (n === 'desenvuelve' ? 74 : 0), sitJ[1], D, { anim: n === 'desenvuelve' || n === 'leen' || n === 'batuta' ? 'atento' : 'reposo', dir: contra ? 1 : 1, ...esp }); } }
      else { const F = S.fa, faU = croU(t, C.dedo, T.nota), tapada = t >= T.tapa; D.rodea.forEach(([x, z, y], i) => { const q = CRO_VOZ_SK[i]; if (q === 'fa') return; const m = mirando && t > C.miran - .3 + topHashSK(i, 3) * .5; croTopSK(put_, t, q, x, z, D, { y, anim: m ? 'mira' : 'lee', sem: i, dir: m ? croHaciaSK(x, F[0]) : croHaciaSK(x, 0), ...(m ? { mira: [.5, .4], cara: 'sorpresa' } : { cara: 'abajo', sinLibro: true, sin: true }) }); });
        const [fx, fz] = contra ? W(...F) : F; croTopSK(put_, t, 'fa', n === 'faAtril' ? -24 : fx, n === 'faAtril' ? 834 : fz, D, { dir: n === 'faAtril' ? 1 : -1, ...(t < C.dedo - .1 ? { anim: 'atento' } : t < T.nota ? { anim: 'dedo', u: faU } : t < C.miran + .5 ? { anim: 'feliz' } : tapada ? { anim: 'tapa', t0: T.tapa } : { anim: 'reposo', cara: 'miedo' }) });
        croTopSK(put_, t, 'director', sitD[0] + ex(20), sitD[1], D, { anim: mirando ? 'mira' : 'lee', sin: true, dir: contra ? 1 : -1, ...esp }); croTopSK(put_, t, 'jefa', sitJ[0], sitJ[1], D, { anim: mirando ? 'mira' : 'atento', dir: 1 });
        /* LA NOTA: sale de Fa y sube hasta el techo */
        if (n === 'sube') { /* la sala se recoge en sombra para que lo único que brille sea la nota */ const k = .5 * croS((t - P.a + .35) / .5) * (1 - .5 * croU(t, P.b - .35, P.b)); put_(fz + 74, () => { ctx.fillStyle = `rgba(34,12,26,${k})`; ctx.fillRect(-SW / 2 - 4, -504, SW + 8, 1008); });
          ondaNotaSK(put_, t, P.a - .2, fx, 58, fz, { dur: 1.75, alto: 860, k: 3.4 }); ondaNotaSK(put_, t, P.a + .12, fx, 58, fz, { dur: 1.75, alto: 860, k: 2 }); } }
      /* —— SKI ABAJO, AL PIE DEL ESCENARIO —— */
      if (t >= C.trapos - .1 && (contra || CRO_TRES_SK[n])) { const que = CRO_TRES_SK[n] || 'spb', con = q => que.includes(q);
        const [sx, sz] = W(...S.ski), [px, pz] = W(...S.pliego), [bx, bz] = W(...S.brusca);
        const o = !contra ? { vista: 'espalda', anim: 'reposo' } : n === 'desenvuelve' ? { anim: 'desenvuelve', u: croU(t, T.trapos[0] - .3, T.trapos[2] + .8), dir: -1 } : n === 'lengua' ? { anim: 'airon', u: Math.min(.82, croU(t, T.infla, T.infla + 1.2)), dir: 1 } : n === 'relee' ? { anim: 'reposo', dir: -1, expr: t < P.a + .55 ? 'neutro' : t < P.a + .7 ? 'parpadeo' : 'alarma' } : { anim: 'reposo', dir: -1 };
        const xs = n === 'desenvuelve' ? [118, 864] : [sx, sz], R = croSkiSK(put_, t, xs[0], xs[1], D, { y: 0, ...o });
        if (!con('p')) { /* fuera de cuadro */ } else if (n === 'lengua') croPliSK(put_, t, xs[0] + 96, xs[1] - 6, D, { y: 0, dir: -1, ...(t >= T.lengua - .2 ? { B: R.boca, t0: T.lengua - .2, zs: xs[1] - 20 } : { anim: 'asustado' }) });
        else croPliSK(put_, t, px, pz, D, { y: 0, anim: n === 'asiente' ? 'asiente' : 'reposo', t0: P.a + .2, dir: contra ? -1 : 1 });
        if (con('b')) croBruSK(put_, t, bx - (n === 'desenvuelve' ? 44 : 0), bz, D, { y: 0, anim: 'quieta', dir: 1 }); } }

/* =====================================================================
   8 · UN MINUTO
   ===================================================================== */
const CRO_MIN_SK = { ski: [-560, 980, 62], jefa: [-384, 890], pliego: [-492, 884], fa: [-500, 896, 26], brusca: [-742, 960], director: [-664, 880] };
const CRO_MULTA_SK = 'MULTA: 40 AÑOS. SE PAGA EN SILENCIO.';
const croTmSK = () => { const M = SKMIN; return { sienta: M.corro + 1.7, boca: M.boca + .55, shhh: M.shhhs + .08, delante: M.jefa + 1.25, tacha: [M.tacha + .5, M.tacha + 1.5], escribe: [M.tacha + 1.9, M.sello - .9], sella: M.sello, pluma: [M.voces + 4.6, M.voces + 5.6], columna: M.columna + .1, cierra: M.regalo - .5, da: M.regalo + 1.2, coge: M.dedos - .2, frota: [M.dedos + 1, M.dedos + 3.4] }; };
/* sentado en los almohadones, la mano del guante a la garganta de éter: levanta la barbilla, la mano sube (0–3), se queda al lado y dos dedos la buscan (4–6). La garganta, siempre a la vista */
if (typeof SKI_ANIM_34 !== 'undefined') { const AL = (q = {}) => ({ manosLibres: true, dy: 21, brazoDelante: true, capa: 0, hx: 0, hy: 1, cerca: [[31, 44], [35, 56], 'aire'], lejos: [[36, 45], [42, 56], 'aire'], bC: { el: [-3, 7], ha: [-5, 12] }, bL: { el: [4, 7], ha: [7, 12] }, ojos: 'neutro', ...q, k9: { usaI: 1, piz: 'no', delI: 1, rodLibre: 1, mueve: [0, 2], ...(q.k9 || {}) } });
  SKI_ANIM_34.croGarganta = [AL({}), AL({ hy: 0, ojos: 'abajo', bL: { el: [7, 5], ha: [6, 3] } }), AL({ hy: -2, bL: { el: [7, 6], ha: [0, 1] } }), AL({ hy: -4, ojos: 'punto', bL: { el: [7, 6], ha: [-6, 0] } }), AL({ hy: -5, ojos: 'punto', bL: { el: [7, 6], ha: [-7, 0] } }), AL({ hy: -5, ojos: 'abajo', bL: { el: [7, 6], ha: [-8, 1] } }), AL({ hy: -5, ojos: 'triste', bL: { el: [7, 6], ha: [-7, 0] } }), AL({ hy: -5, ojos: 'parpadeo', bL: { el: [7, 6], ha: [-7, 0] } })];
  SKI_ANIM_T_34.croGarganta = .12; SKI.SENTADO.push('croGarganta'); }
/* el guante es negro sobre una capa negra: aquí se pinta aparte, en la misma rejilla que SKI, con sus brillos, sobre la garganta encendida (se pasa como o.despues) */
const CRO_GUANTE_SK = ['.........KKK....', '........KJDBK...', '..KKKKK.KJDBK...', '.KJgDDDKKJDBK...', 'KJgDDdddDDDdBK..', 'KBBBBBBKDDddBK..', '.KJgDDDDDddBBK..', 'KJgDDdddBddBBKK.', 'KBBBBBBKdBBBKWSK', '.KJgDDDDBBBKWSSK', '.KBBBBBKBBKSWSsK', '..KKKKKKKKKKSSsK'],
  CRO_CUELLO_SK = ['KVqqVveK', 'KVqUqVveK', 'KVqUqVveK', 'KVqUUqVeK', 'KVqUUqVeK', 'KVqUUqVeK', 'KeVqUqVeK', 'KeVqqVveK', '.KeVqVeK', '..KeVeK', '...KKK'], CRO_MANO_XY_SK = [null, [9, 6], [5, 4], [1, 1], [0, 0], [-1, 1], [0, 0], [0, 0]];
function croGuanteSK(i, luz) { return (R, { fx, fy, cell }) => { const c = elencoCanvas(SK9_SK.ultId, SK9_SK.ultF), pon = (L, gx, gy, a) => { ctx.globalAlpha = a; L.forEach((r, j) => { for (let k = 0; k < r.length; k++) if (r[k] !== '.') { const q = SKI_PAL[r[k]]; ctx.fillStyle = `rgb(${q[0]},${q[1]},${q[2]})`; ctx.fillRect(Math.round(fx + (gx + k - c.width / 2) * cell), Math.round(fy + (gy + j - 95) * cell), cell, cell); } }); ctx.globalAlpha = 1; };
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i > 2) pon(CRO_CUELLO_SK, 62, 75, luz); const m = CRO_MANO_XY_SK[i]; if (m) pon(CRO_GUANTE_SK, 67 + m[0], 75 + m[1], 1); ctx.restore(); }; }
/* el velo: una luz crema entre las estanterías y el corro (horneada una vez, en pequeño), para que él y los topillos se recorten */
let CRO_VELO_SK = null;
function croVeloSK(k = 1) { if (!CRO_VELO_SK) { const c = CRO_VELO_SK = mk(160, 90), g = c.getContext('2d'), q = g.createRadialGradient(80, 36, 6, 80, 40, 104); q.addColorStop(0, 'rgba(255,238,204,.8)'); q.addColorStop(.45, 'rgba(255,226,180,.66)'); q.addColorStop(1, 'rgba(244,200,146,.46)'); g.fillStyle = q; g.fillRect(0, 0, 160, 90); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = k; ctx.imageSmoothingEnabled = true; ctx.drawImage(CRO_VELO_SK, 0, 0, W, H); ctx.restore(); }
let CRO_PM_SK = null;
function croMinPlanosSK() { if (CRO_PM_SK) return CRO_PM_SK; const M = SKMIN, T = croTmSK(), c = 'contra'; return CRO_PM_SK = [
  [M.A, 'corro', [-560, 1000, 2.2, -80, 130, 260, -170], [-560, 1000, 3.0, -86, 120, 260, -170]],
  [M.garganta - .2, 'garganta', [-546, 980, 8.6, -110, -40, 480, -114], [-546, 980, 9, -110.5, -40, 480, -114], { lado: 'abajo' }],
  [M.boca - .1, 'boca', [-566, 940, 3.94, -88.4, 60, 420, -50], null],
  [M.hola - .18, 'hola', [-552, 980, 9.3, -138, 110, 480, -140], null],
  [M.raro - .18, 'raro', [558.4, 520, 4.08, -111.2, 110, -60, -130], null, { c }],
  [M.shhhs - .15, 'shhh', [-560, 1000, 2.99, -66, 40, 260, -260], null],
  [M.shhhs + 1.75, 'calla', [-552, 980, 7.24, -132, 60, 480, -130], null],
  [M.jefa - .1, 'abre', [-440, 890, 6.18, -48, 80, 500, -56], null],
  [M.hablado - .18, 'susurra', [-459, 886, 7, -58, 150, 500, -64], null],
  [M.lado - .18, 'lado', [562, 520, 7.44, -136, 140, -20, -130], null, { c }],
  [M.papel - .18, 'papel', [-510, 930, 4.62, -72, 120, 420, -90], null],
  [M.reloj - .1, 'reloj', [-388, 890, 10.48, -46, 40, 520, -56], null],
  [M.reloj + 1.3, 'relojIns', null, null],
  [M.tacha - .1, 'tacha', [-380, 890, 8.04, -46, 50, 520, -76], null],
  [M.tacha + .55, 'multaIns', null, null],
  [M.tacha + 2.9, 'asoman', [-563.6, 940, 5.08, -84, 60, 420, -110], null],
  [M.sello - .85, 'multaIns', null, null],
  [M.cumplido - .18, 'cumplido', [-552, 980, 8.3, -138, 140, 480, -136], null],
  [M.voces - .18, 'libro', [0, 850, 6.96, -62, 130, 420, -120], null],
  [M.voces + 1.95, 'pagada', [-454, 890, 6.9, -60, 150, 500, -66], null],
  [M.voces + 4.3, 'duda', [-506, 930, 5.1, -74, 140, 420, -78], null],
  [M.vale - .18, 'vale', [562, 520, 8.12, -136, 140, -20, -130], null, { c }],
  [M.hoysi - .18, 'hoysi', [-520, 930, 5.08, -72, 130, 420, -70], null],
  [M.columna - .1, 'columnaIns', null, null],
  [M.regalo - .1, 'regalo', [-525.2, 930, 6.3, -84, 40, 480, -56], null],
  [M.regalo + 1.95, 'notaIns', null, null],
  [M.dedos - .3, 'coge', [-552, 980, 6.4, -122, 60, 480, -120], [-552, 980, 7, -122, 60, 480, -120]],
  [M.dedos + .95, 'dedosIns', null, null]]; }
function sceneMinutoSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKMIN.A); const P = croPlanoSK(t, croMinPlanosSK(), SKMIN.END); croLadoSK(P); if (/Ins$/.test(P.n)) croMinInsSK(t, P); else croMinSalaSK(t, P); }
function croMinInsSK(t, P) { if (P.n === 'relojIns') { utiFondoSK({}); utiRelojPintaSK(t, {}); }
  else if (P.n === 'multaIns') { utiFondoSK({}); const { cara, ...q } = utiCartelDeSK(t, 'jefa'); utiCartelPintaSK(cara, { esc: 4, y: .48, ...q }); }
  else if (P.n === 'columnaIns') { utiFondoSK({}); utiGargantaPintaSK({ t }); }
  else if (P.n === 'notaIns') { utiFondoSK({}); utiPizarraPintaSK(t, { esc: 6, que: '(una nota)', n: 1, rot: .03 }); }
  else if (P.n === 'dedosIns') utiDedosTizaPintaSK(t); }
/* el corro: los que rodean el montón. En 'contra' solo los de este lado, de espaldas */
function croCorroSK(put_, t, D, contra, o = {}) { const M = SKMIN, L = topCorroSK(o.n ?? 40, CRO_MIN_SK.ski[0], 1000, 235, 118, { abre: 1.5, filas: 3, sep: .26 }); for (const g of L) { if (g.x > -290 || t >= M.jefa - .15 && g.z < 950 && g.x > -470 || g.z - CAM.z < 60 && !contra) continue; const [x, z] = D.m(g.x, g.z); if (z - CAM.z < 90) continue; if (contra && z > 520) continue; croTopSK(put_, t, g.q, x, z, D, { y: 0, sem: g.sem, dir: contra ? -g.dir : g.dir, ...(contra ? { da: 150 } : {}), ...o.come, ...(o.cada ? o.cada(g) : {}) }); } }
function croMinSalaSK(t, P) { const M = SKMIN, T = croTmSK(), S = CRO_MIN_SK, n = P.n, contra = P.c === 'contra'; croCamSK(P);
  sorCoroSK(put, t, { vista: contra ? 'contra' : 'escena', atril: { libro: 'abierto', pagina: 1 }, almohadones: 0, items: (put_, tt, D) => { croMinItemsSK(put_, t, D, P); croMontonSK(put_, t, D, contra); } }); }
/* el montón: con la cámara quieta, los almohadones de detrás de SKI van en una capa guardada (como la ciudad); los pocos de delante se pintan siempre */
function croMontonSK(put_, t, D, contra) { const [ax, az] = D.m(-560, 1000), zs = D.m(...CRO_MIN_SK.ski)[1], L = [], p = (z, f) => { if (z > zs) L.push([z, f]); else put_(z, f); };
  utiAlmohadonesSK(p, t, ax, 0, az + 46, { n: 16, ancho: 230, k: 1.5, sem: 5 }); utiAlmohadonesSK(p, t, ax, 0, az, { n: 40, ancho: 260, k: 1.7 }); utiAlmohadonesSK(p, t, ax + 6, 34, az - 6, { n: 13, ancho: 130, k: 1.7, sem: 9 });
  if (L.length) put_(zs + 1, () => sorCapaSK('croMonton', sorClaveSK(0) + contra, () => { L.sort((a, b) => b[0] - a[0]); for (const [, f] of L) { f(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } })); }
function croMinItemsSK(put_, t, D, P) { const M = SKMIN, T = croTmSK(), S = CRO_MIN_SK, n = P.n, contra = P.c === 'contra'; const W = q => D.m(q[0], q[1]), f = contra ? -1 : 1, sh = croEn(t, T.shhh, M.jefa + .5), pag = t > M.sello;
      /* SKI, en lo alto del montón */
      { const [x, z] = W(S.ski), o = t < T.sienta + .6 ? { anim: 'almohadon', i: Math.min(9, Math.floor(croU(t, M.A, T.sienta + .6) * 10)) } : n === 'garganta' ? (i => ({ anim: 'croGarganta', i, despues: croGuanteSK(i, .72 + .28 * Math.exp(-Math.max(0, P.e - .95) * 1.6) + .12 * Math.sin(t * 5)) }))(P.e < .35 ? 0 : P.e < .95 ? 1 + Math.floor((P.e - .35) / .2) : P.e < 1.5 ? 4 : P.e < 2.1 ? 5 : P.e < 2.9 ? 6 : P.e < 3.02 ? 7 : 6) : n === 'boca' ? { anim: 'prueba', i: t < T.boca ? 1 : t < T.boca + .5 ? 4 : t < T.boca + .9 ? 6 : 0 } : n === 'hola' ? { anim: 'prueba', i: croHablaSK('ski', t) ? 4 + Math.floor((t - M.hola) / .3) % 2 : 0 } : n === 'raro' ? { anim: 'prueba', i: t > M.raro + 1.6 ? 2 : croHablaSK('ski', t) ? 4 + Math.floor((t - M.raro) / .22) % 4 : 0 } : n === 'shhh' ? { anim: 'prueba', i: t < T.shhh ? 0 : 8 } : n === 'calla' ? { anim: 'prueba', i: 8 + Math.floor(P.e / .3) % 2 } : n === 'coge' ? { anim: 'coge', u: croU(t, P.a, P.a + 1), ...(P.e > .55 ? { pizarra9: { que: '(una nota)', n: 1 } } : {}) } : { anim: 'prueba', i: 0 };
        const ex = { duda: P.e < 1.5 ? 'abajo' : P.e < 1.62 ? 'parpadeo' : 'sarcasmo', asoman: P.e < .9 ? 'abajo' : P.e < 1.05 ? 'parpadeo' : 'alarma', regalo: 'abajo', abre: 'neutro', papel: 'sarcasmo' }[n]; croSkiSK(put_, t, x, z, D, { y: S.ski[2], dir: n === 'garganta' || n === 'hola' || n === 'calla' ? 1 : f, sombra: false, ...(ex ? { expr: ex } : {}), ...o }); }
      put_(1300, () => croVeloSK(n === 'corro' ? lerp(.7, 1, P.u) : 1));
      if (n === 'libro') [['c0', -52, 866, 1], ['c4', 50, 872, -1], ['c1', -84, 890, 1]].forEach(([q, x, z, d], i) => croTopSK(put_, t, q, x, z, D, { anim: i === 1 ? 'mira' : 'lee', sin: true, sinLibro: true, dir: d, sem: i }));
      /* el corro y sus cuarenta carteles */
      croCorroSK(put_, t, D, contra, { come: sh ? { anim: t < T.shhh + .5 ? 'cartel' : 'muestra', t0: T.shhh, txt: 'SHHH' } : { anim: pag && t < M.cumplido + 1.4 ? 'aplaude' : t < M.garganta ? 'mira' : 'atento' }, cada: g => (sh ? {} : { mira: [.5, -.8] }) });
      const top = (q, s, o) => { const [x, z] = W(s); if (z - CAM.z < 70) return; croTopSK(put_, t, q, x, z, D, { y: 0, ...o, dir: (o.dir || 1) * f, ...(contra ? { da: 150 } : {}) }); };
      top('director', S.director, { anim: 'mira', dir: 1, mira: [.5, -.8] });
      /* la Jefa: se abre paso con la multa */
      if (t >= M.jefa - .15 && !['asoman', 'regalo', 'coge'].includes(n)) { const u = croU(t, M.jefa - .1, M.jefa + 1.5), x = lerp(-262, S.jefa[0], u), llega = u >= 1, q = utiCartelDeSK(t, 'jefa'); top('jefa', [x, S.jefa[1]], { dir: -1, ...(n === 'reloj' ? { anim: 'reloj', t0: P.a } : n === 'tacha' ? { anim: 'tacha' } : llega ? { anim: 'muestra', txt: t >= M.sello ? 'PAGADO' : CRO_MULTA_SK } : { anim: 'abrePaso', txt: CRO_MULTA_SK, paso: 160 * u }) }); }
      /* Pliego: se pone delante, del lado del papel */
      { const sal = t >= T.delante, s = sal ? S.pliego : [-420, 900], [x, z] = W(s), hab = croHablaSK('pliego', t); if (z - CAM.z > 60 && !(n === 'regalo' || n === 'coge' || n === 'boca' || n === 'corro')) croPliSK(put_, t, x, z, D, { y: 0, dir: f * (n === 'papel' || n === 'hoysi' || n === 'duda' || n === 'pagada' ? -1 : 1), anim: sal && t < M.hablado - .18 ? 'delante' : n === 'duda' && croEn(t, T.pluma[0], T.pluma[1] + .1) ? 'escribe' : n === 'susurra' && hab ? 'susurra' : hab ? 'hablar' : 'reposo', t0: T.delante }); }
      { const [x, z] = W(S.brusca); if (z - CAM.z > 120) croBruSK(put_, t, x, z, D, { y: 0, dir: f, anim: 'quieta' }); }
      /* Fa y su regalo */
      if (n === 'boca' || n === 'corro' || n === 'regalo' || n === 'coge') top('fa', S.fa, { y: S.fa[2], suelo: S.fa[2], ...(n === 'regalo' ? { anim: 'regala', t0: M.regalo + .1, dir: -1 } : { anim: 'mira', dir: -1, mira: [.6, -1] }) });
      /* la voz, que otra vez abre anillos */
      if (n === 'hola' || n === 'raro') { const [x, z] = W(S.ski); for (const [t0, k] of n === 'hola' ? [[M.hola + .45, .7]] : [[M.raro + .15, 1], [M.raro + .75, 1], [M.raro + 1.8, 1]]) ondaSK(put_, t, t0, x, 146, z - 6, { fuerza: 'voz', luz: n !== 'hola' }); } }

/* =====================================================================
   LA CARGA: lo que llega por corte, caliente
   ===================================================================== */
/* se pasa la escena entera sin pintarla (con un decorado vacío de verdad para los sitios): así SKI, Pliego y Brusca llegan ya horneados, y los topillos, al menos en cada corte (después cambian de uno en uno) */
function croHornoSK(S, L, fn, paso) { const nada = () => {}, D = {}, cam = { ...CAM }; for (const v of ['escena', 'contra']) { camSet({ x: 0, y: -170, z: 60, zoom: 1, tx: 0, ty: 0 }); D[v] = sorCoroSK(nada, S.A, { vista: v }); }
  for (let t = S.A + .02; t < S.END; t += paso) { const P = croPlanoSK(t, L, S.END), E_ = D[P.c || 'escena']; if (/Ins$/.test(P.n)) continue; croCamSK(P); E_.soloSK = P.e > .3; fn(nada, t, E_, P); } Object.assign(CAM, cam); }
LOAD_SK.push(['Colocando al coro…', () => { if (typeof SKLUN === 'undefined') return; croHornoSK(SKCRO, croPlanosSK(), croSalaItemsSK, .2); }],
  ['Repartiendo cuarenta carteles…', () => { if (typeof SKLUN === 'undefined') return; croHornoSK(SKMIN, croMinPlanosSK(), croMinItemsSK, .2); for (const [f, a] of [[topFaEscapaPpSK, [.05, .2, .4, .55]], [topFaTapaPpSK, []]]) for (const u of a) { ctx.save(); f(SKCRO.escapa, { u, noche: 0 }); ctx.restore(); } }]);
/* =====================================================================
   PARA LA MÚSICA
   ===================================================================== */
function croTiemposSK() { const C = SKCRO, M = SKMIN, T = croTcSK(), Q = croTmSK(); return {
  SKCRO: { aire: C.mudos - .5, mudos: C.mudos, sienta: T.sienta + .3, tizas: T.tizas, trapos: T.trapos, nanas: C.nanas, batuta: [T.cae, T.coge], encaja: T.encaja, carteles: [T.gracias, T.gira], lengua: T.lengua, pagina: T.pagina, escapa: C.escapa, tapa: T.tapa, parado: C.parado },
  SKMIN: { incorpora: Q.sienta, boca: Q.boca, shhhs: Q.shhh, jefa: M.jefa, carteles: [M.jefa + 1.2, M.tacha + .1], reloj: [M.reloj, M.reloj + 2.5], tacha: Q.tacha, escribe: Q.escribe, sello: Q.sella, pluma: Q.pluma, columna: Q.columna, cierra: Q.cierra, regalo: Q.da, dedos: Q.frota } }; }
