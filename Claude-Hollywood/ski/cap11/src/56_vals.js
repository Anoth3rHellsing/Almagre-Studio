/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · EL VALS Y EL BALCÓN (agente D33) · prefijo val / VAL_
   sceneValsSK (SKVLS: uno, dos, tres) · sceneBalconSK (SKBLC: entretenidas) · valTiemposSK (para la música)
   Prueba: SK_TAG=d33 node pruebas/val.js → pruebas/out/hoja_val-*.png

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     El vals: tres pisotones de perfil, a ras de suelo y con el golpe en su tiempo; entonces manda el pie de éter, y desde ahí la pareja gira de verdad. Los planos se abren cuando baila bien.
     La Condesa mira siempre al mismo sitio: tres retratos, uno por compás. Las dos respuestas las da con la misma cara. La que habla es la mano.
     El balcón: el mismo encuadre lo abre y lo cierra. Al principio son dos; al final él, y ella abajo, cruzando sola entre las parejas.
     Cuando SKI lo entiende deja de moverse, y la gota se le queda colgando de la manga: cae justo después de la mentira (el PLOC de plocsSK).
     Gasa se va hacia la cámara: le vemos la cara nosotros, él no.
   LA REJILLA: todo el baile sale de valsesSK()[0]. valPSK(n) es el segundo del pulso n (tres por compás). Los cortes del vals caen en un pulso, salvo los que esperan a una frase.
   LOS SITIOS: salón, la pareja alrededor de (0, 1500). Retratos, alrededor de (0, 760). Balcón por fuera: la puerta queda a la IZQUIERDA; SKI en VAL_SKI_X_SK y Gasa en VAL_GASA_X_SK. Por dentro, todo al revés (x cambia de signo).
   Las gotas: las de plocsSK(), una a una (valGotasSK); se quitan las que ski11SK deja caer a su aire, para que lo que se ve sea lo que se oye.
   ===================================================================== */
const VAL_SKI_X_SK = -176, VAL_GASA_X_SK = 62, VAL_MACETA_X_SK = -226;
const valUSK = (t, a, b) => b11Tr(t, a, b);
/* el segundo del pulso n (0, el primer tiempo del vals), y al revés: los pulsos que han pasado, con el pie viajando y parado en cada golpe */
const valPSK = n => { const v = valsesSK()[0]; return v.t0 + n * v.compas / 3; };
const valPasosSK = t => { const v = valsesSK()[0], q = Math.max(0, (t - v.t0) / v.compas * 3), n = Math.floor(q + 1e-6); return n + b11Su(b11Cl((q - n) * 1.5)); };
/* el vaivén: bailar sin dar la vuelta, media brazada a cada lado en dos compases (para hablar) */
const valVaivenSK = (t, base, k = .3) => base + k * Math.sin(valPasosSK(t) / 6 * TAU);
/* claves en pulsos: [[pulso, valor], …] */
const valKSK = (t, K) => b11Keys(K.map(([n, v]) => [valPSK(n), v]), t);
const valDiceSK = (q, t) => DLG.some(d => d.who === q && t >= d.t && t < (d.end ?? d.t + 1));
function valPlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, q] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 4; return { n, q, a, b, i, e: t - a, u: b11Cl((t - a) / Math.max(.01, b - a)) }; }

/* =====================================================================
   0 · LAS GOTAS, LOS GOLPES Y EL ÁMBAR
   ===================================================================== */
/* SKI con el brazo mojado y las perlas, pero sin las gotas sueltas de ski11SK (salvo a chorro): las que caen las pone valGotasSK en su segundo */
function valSkiSK(put_, t, x, z, o) { const n = o.gotea || 0; if (n <= .05 || n > .9 || put_.nada) return ski11SK(put_, t, x, z, o); const L = [], R = ski11SK((a, f) => { L.push([a, f]); }, t, x, z, o); if (L.length > 1) L.pop(); for (const [a, f] of L) put_(a, f); return R; }
/* las gotas de plocsSK() que caen cerca de t. mano(tt) → [x, alto, z]: dónde estaba la manga al soltarse */
function valGotasSK(put_, t, mano, o = {}) { const y = o.y ?? 0; for (const [a, f] of plocsSK()) { if (a < (o.desde ?? 0) || a >= (o.hasta ?? 1e9) || t < a - .8 || t > a + 1.5) continue; const m = mano(a - .42); sk11PlocSK(put_, t, m[0], o.z ?? m[2], { t0: a, y, y0: m[1] - 6, f, cuelga: .12, zs: (o.z ?? m[2]) - 1 }); } }
/* EL PISOTÓN: ocho rayas de tiza que salen del pie, en celdas del tamaño de las de SKI */
function valGolpeSK(put_, t, x, y, z, t0, k = 1) { const e = t - t0; if (e < 0 || e > .34) return; put_(z - 30, () => { const p = toPx(PJ(x, -y, z)), c = Math.max(1, Math.round(SKI.cell * PS(z) * U)), u = e / .34; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.06 + .88 * i / 6), r0 = (3 + 7 * Math.sqrt(u)) * k, r1 = r0 + 4.5 * k * (1 - u); for (let r = r0; r < r1; r++) { ctx.fillStyle = i % 2 ? 'rgb(255,214,120)' : 'rgb(255,250,232)'; ctx.fillRect(Math.round(p[0] / c + Math.cos(a) * r) * c, Math.round(p[1] / c + Math.sin(a) * r * .8) * c, c, c); } } ctx.restore(); }); }
/* las runas parpadean UNA vez, en vez de contestar */
const valRunaSK = t => { const e = t - valParpaSK(); return e < 0 || e > .9 ? 0 : valUSK(e, 0, .18) * (1 - valUSK(e, .42, .9)); };
const valParpaSK = () => valPSK(44);   /* en un tiempo fuerte del compás, dentro del silencio (SKVLS.parpadea) */
function valBrilloSK(put_, R, k) { if (k < .02 || !R || !R.cara) return; const [x, y, z] = R.cara; put_(z - 40, () => { const p = toPx(PJ(x, -y, z)), c = Math.max(1, Math.round(SKI.cell * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.min(1, k * 1.2);
  /* tres trazos en la frente, en las celdas de la máscara (no con la opción runas de SKI: esa trae rayos de luz para una batalla) */ ctx.fillStyle = 'rgb(255,120,24)'; for (const [i, j] of [[-2, -5], [-2, -4], [-2, -3], [0, -5], [0, -4], [1, -3], [3, -5], [3, -4], [2, -3], [-2, 3], [3, 3]]) ctx.fillRect(Math.round(p[0] / c + i) * c, Math.round(p[1] / c + j) * c, c, c);
  ctx.restore(); const q = PJ(x, -y, z); LGF(q[0], q[1], 26 * PS(z), '255,150,50', .32 * k); }); }

/* =====================================================================
   1 · UNO, DOS, TRES
   ===================================================================== */
/* los tres pisotones (pulsos): a la Condesa, al duque y a sí mismo. Los mismos huecos que deja la orquesta (65_musica.js) */
const VAL_PISA_SK = [5, 11, 14];
function valPlanosValsSK() { const V = SKVLS, P = valPSK; return [
  [V.A, 'mano', [0, 1500, 3.0, -98, 40, 400, -134]],
  [V.nose - .1, 'nose', [16, 1500, 3.9, -114, 40, 500, -128]],
  [V.yaseve - .08, 'yaseve', null],
  [V.yaseveE + .08, 'vals', 'salon.pista'],
  [P(3), 'pisa1', [-6, 1500, 3.1, -88, 40, 420, -120]],
  [P(9), 'pisa2', [-60, 1500, 2.5, -96, 40, 350, -130]],
  [P(13), 'pisa3', [-34, 1500, 3.7, -82, 40, 500, -110]],
  [P(18), 'pie', null],
  [P(24), 'perfecto', [0, 1500, 2.9, -104, 40, 380, -140]],
  [P(30), 'ensenado', [0, 1500, 3.3, -100, 40, 420, -126]],
  [P(37), 'aprendido', [600, 1440, 2.5, -112, 40, 350, -140]],
  [P(42), 'parpadea', [-10, 1500, 3.9, -112, 20, 500, -126]],
  [P(48), 'cuenta', [0, 1500, 5.4, -42, 130, 560, -40]],
  [P(57), 'todos', [0, 1560, 1.05, -60, 60, -100, -760]],
  [P(66), 'bien', [0, 1500, 1.7, -120, 60, 220, -150]],
  [P(72), 'pared', null],
  [P(78), 'ret1', [-733, 1400, 6.4, -558, 0, 300, -558]],
  [P(81), 'ret2', [375, 1400, 6.4, -558, 0, 300, -558]],
  [P(84), 'ret3', [210, 1400, 6.4, -356, 0, 300, -356]],
  [P(87), 'quienes', [120, 760, 2.3, -150, 20, -300, -170]],
  [V.presentado - .16, 'presentado', null],
  [V.dondeestan - .08, 'donde', [-60, 760, 2.7, -130, 30, -200, -150]],
  [V.alto - .08, 'alto', null],
  [P(108), 'aprieta', null],
  [P(115), 'clavo', null]]; }
/* hacia dónde mira SKI (0, a la derecha), el centro de la pareja y las opciones de cada uno, según el plano */
function valBaileSK(t, n) { const P = valPSK, V = SKVLS, av = valPasosSK(t), [p1, p2, p3] = VAL_PISA_SK.map(P), salto = (a, h, d = .4) => { const e = (t - a) / d; return e > 0 && e < 1 ? h * Math.sin(e * PI) : 0; };
  const B = { ang: giroSK(t), cx: 0, cz: 1500, ski: { anim: t < P(18) ? 'valsCojo' : 'vals11' }, ella: {} };
  if (n === 'vals') { B.ang = t < P(0) ? 0 : valKSK(t, [[0, 0], [3, .3]]); if (t < P(0)) { B.ski.anim = 'valsQuieto'; B.ella.anim = 'agarrada'; } }
  else if (n === 'pisa1') { B.ang = valKSK(t, [[3, .3], [4.6, 0], [9, 0]]); B.cx = valKSK(t, [[3, -14], [5, 4], [9, 4]]); if (t > p1 - .1 && t < p1 + 1.2) B.ella = { ojos: t < p1 + .5 ? 'cierra' : 'dura', ant: t < p1 + .9 ? 1 : 0, y: salto(p1, 9, .34) }; if (t > p1 + .3) B.ski.expr = 'dolor'; }
  else if (n === 'pisa2') { B.ang = 0; B.cx = valKSK(t, [[9, 22], [10, 8], [11, -14], [13, -10]]); if (t > p2 + .1) B.ski.expr = 'alarma'; }
  else if (n === 'pisa3') { B.ang = 0; B.cx = valKSK(t, [[13, -10], [14, -4], [18, 0]]); B.ski.y = salto(p3, 16, .36) + salto(p3 + .4, 7, .3); if (t > p3 && t < p3 + 1.1) B.ski.expr = 'dolor'; if (t > p3 + .3) B.ella = { ojos: 'arriba' }; }
  else if (n === 'ensenado') { B.ang = valVaivenSK(t, 0, .22); B.ski.expr = t < V.no + .2 ? 'abajo' : 'arriba'; }
  else if (n === 'aprendido') { /* han llegado bailando hasta la orquesta */ B.cx = 560; B.cz = 1400; B.ang = valVaivenSK(t, 0, .22); B.ski.expr = 'arriba'; }
  else if (n === 'parpadea') { B.ang = valVaivenSK(t, 0, .22); B.ski.expr = 'arriba'; }
  else if (n === 'bien') B.cx = -70 + 24 * (av - 66); else if (n === 'cuenta') { B.ang = valVaivenSK(t, 0, .3); B.ski.expr = 'abajo'; }
  else if (n === 'quienes') { B.cz = 760; B.cx = 90; B.ang = valVaivenSK(t, PI, .22); B.ella = { mira: [1, 1] }; }
  else if (n === 'donde') { B.cz = 760; B.cx = -40; B.ang = valVaivenSK(t, 0, .22); B.ella = { mira: [1, 1] }; }
  return B; }
/* la pareja en el mundo, con su luz */
function valParejaSK(put_, t, B, o = {}) { const cz = B.cz, pos = tt => { const g = o.angEn ? o.angEn(tt) : B.ang; return [B.cx - Math.cos(g) * 27 + 14, 60, cz - 14]; };
  const R = damParejaSK(put_, t, 'condesa', B.cx, cz, { ang: B.ang, y: 0, ella: { ...B.ella }, luzElla: luzActorSK(B.cx + 30, cz, t),
    pintaSKI: (p_, S) => { const q = { ...skiEstadoSK(t), anim: 'vals11', y: 0, ang: S.ang, ...(S.abraza !== undefined ? { abraza: S.abraza } : {}), ...luzSkiSK(S.x, S.z, t), pos: false, ...B.ski, suelo: 0 }; return valSkiSK(p_, t, S.x, S.z, q); } });
  if (!put_.nada) valGotasSK(put_, t, pos, {}); return R; }
/* quién mira: los que están detrás de la pista. Miran a SKI y apartan la vista */
function valPublicoSK(put_, t, de, a, o = {}) { const L = nobReparteSK(SAL_NOBLES_SK).slice(de, a).map((g, i) => ({ ...g, ...(i % 3 === 0 ? { anim: 'miraAparta' } : {}), ...o })); return nobGenteSK(put_, t, L, { actor: (x, z) => luzActorSK(x, z, t), hacia: [0, 1500] }); }
const valGrillosSK = (put_, t) => nobOrquestaSK(put_, t, SAL_SITIOS_SK.salon.grillos, { actor: (x, z) => luzActorSK(x, z, t) });
/* EL DUQUE: el pie en mal sitio. Da saltitos y sonríe, que es lo educado */
const VAL_DUQUE_SK = 0;

function sceneValsSK(t) { T_TP = t; SHX = 0; SHY = 0; t = b11Cl(t, SKVLS.A, SKVLS.END); const V = SKVLS, P = valPlanoSK(t, valPlanosValsSK()), n = P.n, p = VAL_PISA_SK.map(valPSK);
  POS.ski = H; POS.grimr = H; POS.condesa = H;
  /* los que van a pantalla completa */
  if (n === 'yaseve') { damEstePpSK(t, { fondo: 'salon', baja: valUSK(t, V.yaseve, V.yaseve + .32) * (1 - valUSK(t, V.yaseve + .72, V.yaseve + 1.05)) }); POS.condesa = 0; return; }
  if (n === 'pie') { utePiePintaSK(t); return; }
  if (n === 'presentado') { damEstePpSK(t, { fondo: 'salon', baja: 0 }); POS.condesa = 0; return; }
  if (n === 'alto') { damDecirloPpSK(t, { fondo: 'salon', k: 0 }); POS.condesa = 0; return; }
  if (n === 'aprieta') { damAprietaPpSK(t, { t0: valTiemposSK().SKVLS.aprieta, fondo: 'salon' }); return; }
  if (n === 'clavo') { uteRetratoPintaSK(t); return; }
  /* la pared de los retratos */
  if (n === 'pared') { const g = valPasosSK(t) - 72, x = -720 + 1000 * (g / 6) * (1.35 - .35 * g / 6); camSet(salCamSK([x + 120, 760, 1.5, -165, 30, -500, -170])); salRetratosSK(put, t, { items: (put_, tt, D) => { valParejaSK(put_, t, { ...valBaileSK(t, n), cz: 760, cx: x }, { angEn: giroSK });
      [[-560, 1010, 1], [40, 1060, 3], [560, 980, 5]].forEach(([q, z, i]) => nobParejaSK(put_, t, i, q + 14 * g, z, { des: i, ...luzActorSK(q, z, t) })); } }); return; }
  /* el golpe se nota en el suelo: un bote de cámara, y ya */ for (const a of p) if (t >= a && t < a + .22) SHY = 9 * U * Math.cos((t - a) * 60) * (1 - (t - a) / .22);
  camSet(salCamSK(P.q));
  if (n === 'ret1' || n === 'ret2' || n === 'ret3') { salRetratosSK(put, t, { items: () => {} }); return; }
  if (n === 'quienes' || n === 'donde') { salRetratosSK(put, t, { items: (put_, tt, D) => { valParejaSK(put_, t, valBaileSK(t, n)); const w = 9 * (valPasosSK(t) - 87); nobParejaSK(put_, t, n === 'donde' ? 4 : 2, (n === 'donde' ? 420 : -330) + w, 1120, { ...luzActorSK(0, 1120, t) }); } }); return; }
  /* el salón */
  salSalonSK(put, t, { items: (put_, tt, D) => {
    if (n === 'mano' || n === 'nose') { /* ella le tiende la mano; él mira la mano, y esconde la suya */
      /* como los dejó la escena anterior: ella a la izquierda, él a la derecha */ const x = 74, xc = -66, c = D.opcSK(xc, 1500, { dir: 1, anim: 'tiendeMano', t0: V.mano + .25 });
      const s = t < V.mano + 1.5 ? { anim: 'reposo' } : t < V.nose - .1 ? { anim: 'disimula' } : { anim: 'deLado' };
      const R = valSkiSK(put_, t, x, 1500, { ...skiEstadoSK(t), ...s, dir: -1, ...luzSkiSK(x, 1500, t), pos: false, suelo: 0 }); damCondesaSK(put_, t, xc, 1500, c); valGotasSK(put_, t, () => [x + 8, 62, 1484]); valPublicoSK(put_, t, 16, 40); return; }
    const B = valBaileSK(t, n), bien = n === 'todos' || n === 'bien' || n === 'vals' || n === 'perfecto';
    const R = valParejaSK(put_, t, B, { angEn: bien ? giroSK : null });
    if (n === 'pisa1') valGolpeSK(put_, t, B.cx + 6, 6, 1494, p[0], 1.7);
    if (n === 'pisa2' || n === 'pisa3') { const xd = -118, golpe = p[1]; nobPoneSK(put_, t, VAL_DUQUE_SK, xd, 1512, { dir: 1, anim: 'pisado', t0: golpe, antes: 'reposo', hacia: [0, 1500], ...luzActorSK(xd, 1512, t) }); valGolpeSK(put_, t, B.cx - 44, 6, 1494, golpe, 1.7); }
    if (n === 'pisa3') valGolpeSK(put_, t, B.cx - 22, 6, 1494, p[2], 1.9);
    if (n === 'parpadea') valBrilloSK(put_, R.ski, valRunaSK(t));
    /* los demás: bailan por fuera de la pista; el resto mira */
    if (n === 'todos') { nobBaileSK(put_, t, { cx: 0, cz: 1500, rx: 430, rz: 420, n: 8, actor: (x, z) => luzActorSK(x, z, t) }); valPublicoSK(put_, t, 0, 40); valGrillosSK(put_, t); }
    else if (n === 'vals') { nobBaileSK(put_, t, { cx: 0, cz: 1560, rx: 470, rz: 420, n: 6, actor: (x, z) => luzActorSK(x, z, t) }); valPublicoSK(put_, t, 16, 40); valGrillosSK(put_, t); }
    else if (n === 'bien') { nobBaileSK(put_, t, { cx: 0, cz: 2010, rx: 560, rz: 260, n: 6, fase: 1.1, actor: (x, z) => luzActorSK(x, z, t) }); valPublicoSK(put_, t, 16, 40); }
    else if (n === 'aprendido') { valGrillosSK(put_, t); nobParejaSK(put_, t, 3, 330 + 10 * (valPasosSK(t) - 37), 1640, { des: 2, ...luzActorSK(330, 1640, t) }); }
    else valPublicoSK(put_, t, 16, 40);
  } }); }

/* =====================================================================
   2 · ENTRETENIDAS
   ===================================================================== */
function valPlanosBalconSK() { const B = SKBLC; return [
  [B.A, 'lejos', [0, 640, .66, 220, 0, -900, 60]],
  [B.balcon + 2.2, 'escurre', [-120, 640, 3.1, -66, 20, -300, -100]],
  [B.fuera - .1, 'duo', [-50, 640, 2.5, -66, 20, -400, -90]],
  [B.laluz - .1, 'dentro', 'balcon.dentro'],
  [B.comoes - .1, 'como', null],
  [B.depende - .1, 'duo', [-50, 640, 2.5, -66, 20, -400, -90]],
  [B.paraverla - .1, 'para', null],
  [B.paraverlaE + .35, 'nada', 'balcon.fuera'],
  [B.madre - .1, 'madre', [40, 640, 3.5, -40, 20, -300, -80]],
  [B.madre + 2.75, 'alli', 'balcon.dentroLejos'],
  [B.ninguna - .1, 'ninguna', null],
  [B.entiende + .2, 'retratos', [460, 1400, 1.75, -436, 0, -100, -330]],
  [B.entiende + 2.3, 'puerta', 'salon.puerta'],
  [B.entiende + 3.5, 'quieto', [-100, 640, 3.9, -62, 20, -200, -90]],
  [B.contrato - .02, 'pliego', [-930, 1320, 3.4, -74, 20, 600, -110]],
  [B.contrato + .95, 'raro', null],
  [B.entretenidas - .1, 'miente', [-56, 640, 3.0, -62, 20, -300, -90]],
  [B.entretenidasE - .22, 'ploc', [-150, 640, 7.5, -26, 60, 200, -50]],
  [B.chorro + 1.15, 'cortina', [-60, 640, .8, 250, 0, -700, 130]],
  [B.chorro + 3.35, 'aprieta', [-70, 640, 3.0, -56, 20, -300, -120]],
  [B.charco - .02, 'educado', null],
  [B.seva + .15, 'seva', [10, 420, 2.3, 0, 60, -260, -230]],
  [B.catorce - .1, 'solo', [-50, 640, 2.5, -66, 20, -400, -90]],
  [B.mentiras - .1, 'nadie', [40, 640, 3.3, -66, 20, -300, -90]],
  [B.mentiras + 3.4, 'solo2', [-120, 640, 3.3, -78, 20, -300, -100]],
  [B.quince - .1, 'final', [0, 640, .66, 220, 0, -900, 60]]]; }
/* qué hace SKI en el balcón */
function valSkiBalconSK(t, n) { const B = SKBLC; if (n === 'lejos' || n === 'escurre') return { anim: 'escurre', dir: -1 };
  if (n === 'duo' || n === 'nada') { if (t < B.fuera + .5) return { anim: 'escurre', dir: -1 }; if (t < B.bastante) return { anim: 'disimula' }; if (n === 'nada' || t > B.dependeE) return { anim: 'reposo', expr: t < B.nada + 1.2 ? 'neutro' : 'abajo' }; return { anim: 'hablar' }; }
  if (n === 'quieto' || n === 'miente') return { anim: 'inmovil', dir: -1, t0: B.entiende };
  if (n === 'ploc') return { anim: 'inmovil', dir: -1, t0: B.entiende };
  if (n === 'cortina') return { anim: 'aprietaBrazo' }; if (n === 'aprieta') return { anim: 'agarraBrazo' };
  if (n === 'solo') return t < B.catorceque - .1 ? { anim: 'inmovil', t0: B.seva } : { anim: 'deLado' }; if (n === 'solo2') return { anim: 'inmovil', t0: B.seva };
  return { anim: 'inmovil', t0: B.seva }; }
/* la gota que no cae: se va llenando en la manga con el filo claro, que si no es negro sobre negro */
function valCuelgaSK(put_, t, m) { const e = SKBLC.entretenidasE - .42 - t; if (e < 0) return; const k = valUSK(t, SKBLC.entiende + .8, SKBLC.entretenidasE - .6), l = 4 + Math.round(k * 3); put_(m[2] - 3, () => { const p = toPx(PJ(m[0], -m[1] + 3, m[2])), c = Math.max(1, Math.round(SKI.cell * PS(m[2]) * U)), q = (i, j, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(p[0] / c + i) * c, Math.round(p[1] / c + j) * c, w * c, h * c); }; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  q(-1, 0, 3, l - 2, 'rgb(196,178,255)'); q(-2, l - 2, 5, 3, 'rgb(196,178,255)'); q(-1, l + 1, 3, 1, 'rgb(196,178,255)'); q(0, 0, 1, l - 1, 'rgb(26,17,48)'); q(-1, l - 2, 3, 3, 'rgb(26,17,48)'); q(-1, l - 2, 1, 2, 'rgb(250,248,255)'); ctx.restore(); }); }
/* cuánto charco hay (0…1), y la cortina que cae por el canto */
const valCharcoSK = t => { const B = SKBLC; return t < B.entretenidasE ? 0 : b11Keys([[B.entretenidasE, .02], [B.chorro + 1, .3], [B.charco, 1], [B.catorce, 1], [B.END, .8]], t); };
/* las parejas de abajo, vistas desde fuera (el suelo del salón, 7 m por debajo) */
function valAbajoSK(put_, t, o = {}) { const L = o.n ?? 7; nobBaileSK(put_, t, { cx: o.cx ?? 0, cz: 260, rx: o.rx ?? 860, rz: 300, n: L, fase: .5, y: -700, actor: (x, z) => luzActorSK(x, z, t, { alto: -610 }) }); }
/* el balcón por fuera: SKI, Gasa, la maceta y lo que cae */
function valFueraSK(put_, t, n, gasa) { const B = SKBLC, x = VAL_SKI_X_SK, s = valSkiBalconSK(t, n), quieto = s.anim === 'inmovil', mudo = t > B.entiende + .8 && t < B.chorro + .1, g = mudo ? 0 : skiEstadoSK(t).gotea;
  uteMacetaSK(put_, t, VAL_MACETA_X_SK, 630, { k: .62 });
  const pinta = s.anim === 'escurre' ? ski11SK : valSkiSK, R = pinta(put_, t, x, 640, { ...skiEstadoSK(t), gotea: s.anim === 'escurre' ? .8 : g, dir: 1, ...s, y: 0, ...luzSkiSK(x, 640, t), pos: false, suelo: s.anim === 'escurre' ? 40 : 0 }), m = R && R.manoD || [x, 60, 640];
  /* la gota que se queda colgando mientras lo entiende; cae con la mentira */
  if (mudo) { sk11PlocSK(put_, t, m[0], 640, { t0: B.entretenidasE, y: 0, y0: m[1] - 4, f: 1, cuelga: 12, zs: 638 }); valCuelgaSK(put_, t, m); } else if (s.anim !== 'escurre' && (g <= .9 || t < B.chorro)) valGotasSK(put_, t, () => m, { hasta: B.entiende + .8 });
  const ch = valCharcoSK(t); if (ch > .01) sk11CharcoSK(put_, t, x + 34, 641, { r: 96, u: ch, fondo: .07, zs: 641 });
  if (gasa) damGasaSK(put_, t, VAL_GASA_X_SK, 640, { y: 0, anim: 'sentadaBalcon', ...luzActorSK(VAL_GASA_X_SK, 640, t), ...gasa }); return R; }
/* qué hace Gasa: mira la puerta (a la izquierda), lo mira a él, espera */
function valGasaSK(t, n) { const B = SKBLC; if (n === 'lejos' || n === 'escurre') return { vista: 'perfil', dir: -1, ant: .4 }; if (n === 'duo' || n === 'nada') return { vista: 'tres', dir: -1, ant: t > B.paraverla ? .2 : .6, habla: valDiceSK('gasa', t) };
  if (n === 'madre') return { vista: 'tres', dir: -1, ant: 1, habla: valDiceSK('gasa', t), gesto: 'sonrie' }; if (n === 'quieto') return { vista: 'tres', dir: -1, ant: .1 }; if (n === 'miente') return { vista: 'tres', dir: -1, ant: b11Keys([[B.entretenidas + .5, .1], [B.entretenidasE, -.6]], t), gesto: 'recta' };
  return { vista: 'tres', dir: -1, ant: -.8, ojos: 'bajo', gesto: 'triste' }; }

function sceneBalconSK(t) { T_TP = t; SHX = 0; SHY = 0; t = b11Cl(t, SKBLC.A, SKBLC.END); const B = SKBLC, P = valPlanoSK(t, valPlanosBalconSK()), n = P.n;
  POS.ski = H; POS.grimr = H; POS.gasa = H;
  if (n === 'como' || n === 'para') { damNingunaPpSK(t, { animo: 'cuenta', dir: -1 }); POS.gasa = 0; return; }
  if (n === 'ninguna') { damNingunaPpSK(t, { animo: t < B.ningunaE - .3 ? 'pregunta' : 'espera', dir: -1 }); POS.gasa = 0; return; }
  if (n === 'educado') { damEducadoPpSK(t, { t0: valTiemposSK().SKBLC.mira - 1.1, dir: -1 }); POS.gasa = 0; return; }
  if (n === 'raro') { uteRaroPintaSK(t - .9); return; }
  camSet(salCamSK(P.q));
  if (n === 'pliego') { salRetratosSK(put, t, { items: (put_, tt, D) => { const [x, z] = D.sitios.pliego; pliego11SK(put_, t, x, z, { jarron: 1, anim: 'asomaContrato', dir: 1, ...luzActorSK(x, z, t), pos: false }); const w = 22 * (valPasosSK(t) - valPasosSK(P.a)); nobParejaSK(put_, t, 3, x + 230 + w, z - 90, { ...luzActorSK(x + 230, z - 90, t) }); } }); return; }
  /* lo que mira cuando lo entiende: la pared, y la puerta que nadie ha cerrado bien */
  if (n === 'retratos') { salRetratosSK(put, t, { items: () => {} }); return; }
  if (n === 'puerta') { salSalonSK(put, t, { items: put_ => { valPublicoSK(put_, t, 0, 40); } }); return; }
  if (n === 'alli') POS.gasa = 0; /* sigue la frase del plano anterior: el bocadillo no cambia de sitio */
  if (n === 'dentro' || n === 'alli' || n === 'seva') { salBalconSK(put, t, { vista: 'dentro', items: (put_, tt, D) => {
      const xs = -VAL_SKI_X_SK, xg = -VAL_GASA_X_SK; ski11SK(put_, t, xs, 660, { ...skiEstadoSK(t), gotea: n === 'seva' ? 1 : .05, anim: 'reposo', vista: 'espalda', ...(n === 'seva' ? { i: 0, lazo: .33 } : {}), y: 0, ...luzSkiSK(xs, 660, t), pos: false, suelo: 0 });
      if (n === 'seva') { const e = Math.max(0, t - P.a - .15), v = damVelSK('anda', 'gasa'), av = v * e, z = 600 - av * .92, x = xg - 20 + av * .42; damGasaSK(put_, t, x, z, { y: -90, anim: 'anda', vista: 'frente', dir: 1, da: 14, ant: -.9, ojos: 'triste', gesto: 'triste', ...luzActorSK(x, z, t) }); }
      else damGasaSK(put_, t, xg, 652, { y: 0, anim: 'sentadaBalcon', vista: 'espaldaTres', dir: 1, ant: n === 'alli' ? 1 : .6, ...luzActorSK(xg, 652, t), pos: n === 'alli' ? false : undefined });
    } }); return; }
  /* por fuera */
  salBalconSK(put, t, { vista: 'fuera', items: (put_, tt, D) => { const sola = n === 'solo' || n === 'nadie' || n === 'solo2' || n === 'final'; valFueraSK(put_, t, n, sola ? null : valGasaSK(t, n));
      if (n === 'lejos' || n === 'final' || n === 'cortina') valAbajoSK(put_, t);
      if (n === 'final') { const v = damVelSK('anda', 'gasa'), x = 230 - v * (t - P.a); damGasaSK(put_, t, x, 340, { y: -700, anim: 'anda', vista: 'perfil', dir: -1, ant: -.7, ...luzActorSK(x, 340, t, { alto: -610 }) }); }
      if (n === 'cortina' || n === 'final') sk11CortinaSK(put_, t, -110, 600, { y1: 0, y0: -700, ancho: n === 'final' ? 40 : 130, u: n === 'final' ? 1 : b11Cl((t - B.chorro - .3) / 2.4) });
    } }); }

/* =====================================================================
   3 · LOS INSTANTES, EL NOMBRE DEL PLANO Y LA CARGA
   ===================================================================== */
/* lo que la música lee (m11TiemposSK) */
function valTiemposSK() { const V = SKVLS, B = SKBLC, P = valPSK; return {
  SKVLS: { pisoton: VAL_PISA_SK.map(P),               /* a la Condesa, al duque, a sí mismo */
    retratos: [P(78), P(81), P(84)],                  /* tres cortes, un retrato por compás */
    parpadeo: valParpaSK(),                           /* las runas, una vez */
    aprieta: P(110),                                  /* la mano se cierra en la tela (,5 s) */
    clavo: V.clavo + 3.1 },                           /* la panorámica llega al clavo vacío, y brilla */
  SKBLC: { balcon: B.A + .2, contrato: B.contrato + 1,  /* la lengua asoma con la cláusula */
    ploc: B.entretenidasE,                            /* la gota que llevaba diez segundos colgando */
    chorro: B.chorro, charco: [B.charco, B.charco + 2.2],
    mira: B.educado - .2,                             /* Gasa levanta los ojos del charco */
    seva: B.seva + .15 } }; }
function valNombrePlanoSK(t) { return t < SKBLC.A ? 'V·' + valPlanoSK(t, valPlanosValsSK()).n : 'B·' + valPlanoSK(t, valPlanosBalconSK()).n; }

/* LA CARGA: los planos del mundo, en seco (sin pintar el cuadro) y con las luces de su decorado, para que las posturas estén hechas antes del corte. Los de pantalla completa los hornean sus piezas */
const VAL_PP_SK = { yaseve: 1, pie: 1, presentado: 1, alto: 1, aprieta: 1, clavo: 1, ret1: 1, ret2: 1, ret3: 1, como: 1, para: 1, ninguna: 1, retratos: 1, puerta: 1, raro: 1, educado: 1 };
function valEnsayaSK(L, fn, fin, a, b, paso) { const f0 = flush, l0 = lightsComp, pos = POS, cam = { ...CAM }, d0 = DLIST; POS = {}; flush = () => { DLIST = []; }; lightsComp = () => {}; ctx.save();
  try { L.forEach(([c, n], i) => { if (VAL_PP_SK[n] || c < a || c >= b) return; const d = i + 1 < L.length ? L[i + 1][0] : fin; for (let t = c + .01; t < d; t += paso) { DLIST = []; luzEmpiezaSK(t); fn(t); } }); }
  finally { ctx.restore(); flush = f0; lightsComp = l0; DLIST = d0; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
{ const V = (a, b) => () => valEnsayaSK(valPlanosValsSK(), sceneValsSK, SKVLS.END, a(), b(), .034), B = (a, b) => () => valEnsayaSK(valPlanosBalconSK(), sceneBalconSK, SKBLC.END, a, b, .1);
  LOAD_SK.push(['Uno…', V(() => SKVLS.A, () => valPSK(24))], ['Uno, dos…', V(() => valPSK(24), () => valPSK(57))], ['Uno, dos, tres…', V(() => valPSK(57), () => SKVLS.END)], ['Regando la maceta…', B(SKBLC.A, SKBLC.contrato)], ['Contando mentiras…', B(SKBLC.contrato, SKBLC.END)]); }
