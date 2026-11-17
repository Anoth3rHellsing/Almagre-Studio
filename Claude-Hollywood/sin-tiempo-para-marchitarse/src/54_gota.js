/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · GOTA A GOTA (agente F)
   sceneGotaMT (MTGOT): la planta 30, las dos y media de la noche. La oficina a oscuras, la cafetera con su piloto rojo y, al fondo, la ventana
     plastificada con su agujerito de boli. Blas, subido a las dos cajas, sujeta el vaso del clavel bajo el agujerito: una gota se forma (tarda),
     cae: ¡plic! Otra. AGUA: 10 % · A ESTE RITMO: JUEVES. «La plastificadora está encendida»: la Copia se vuelve hacia el ascensor y se aleja,
     tac, tac… Blas se corta a media pregunta, baja de un salto, deja el vaso en el suelo y AFIRMA (un plano de los dos, quieto). La megafonía
     se atasca. QUERER: ¿CONSERVAR? parpadea y debajo se escribe ¿REGAR?. Blas mira la cafetera, su café, la ventana: «El calor levanta las
     esquinas». Llena el café y se sube a las cajas con él en alto, bajo la esquina de la ventana. ¡TIC!: la esquina se levanta y se dobla, y
     ENTRA LA LLUVIA: un hilo azul que cae al suelo, lejos del vaso. «¡El vaso! ¡No llego!». La Copia, tac, tac, tac, se mete debajo, se inclina
     y hace de canalón: el agua le corre por el canto y cae, de su esquina, en el vaso (EL PLANO DEL EPISODIO). «Yo me mojo.» AGUA: 100 %.
     Blas se duerme de pie con el café en alto; ella no se mueve. Fundido lento a negro.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MT.MTGOT, de 65_musica.js) y, si no está, las mismas cuentas
   desde las marcas. Lo de otros módulos (blasMT, copiaMT, aguaMT, quererMT de A; treintaMT de B; vasoMT de H) se llama con guarda y tiene aquí
   un dibujo de reserva sencillo. Las ayudas de este archivo empiezan por «got».
   SITIOS (MTV.TREINTA, leídos al dibujar): las cajas, el agujerito, la esquina, la cafetera, `copiaBajo` (−654, 968) y `vaso` (−601,5, 963).
   Movidos aquí (GOT_MT): la Copia mira desde (−575, 935) (MTV.TREINTA.copia es (−560, 930): 15 cm más cerca del vaso para que llegue al chorro
   en tres tacs) y se aleja hacia el ascensor seis tacs de 14 cm (hasta ≈ (−504, 890)); Blas, en las cajas, se corre lo justo para que el vaso
   quede bajo el agujerito; en el suelo, a la izquierda del vaso; en la cafetera, en (−775, 862).
   ===================================================================== */
/* BLAS0: dónde se sube Blas (respecto de las cajas, se corrige para que el vaso quede bajo el agujerito) · ALZA: cuánto alza el vaso (la boca,
   unos cm bajo el agujerito) · SUELO: Blas en la moqueta, a la izquierda del vaso (se corrige para que la mano caiga en el vaso) · CAF: Blas en
   la cafetera · COP0: la Copia mirando · GIRA: hacia dónde se va (el ascensor) y cuánto por tac · RUTA: los tres tacs hasta el chorro (por
   detrás del charco: delante de él no puede pasar nadie gris) · DEFS: la lista QUERER de ayer */
const GOT_MT = { ALZA: .48, SUELO: [-627, 965], CAF: [-775, 862], COP0: [-575, 935], GIRA: [.84, -.54], PASO: 14, MUSTIO: .55, MUSTIO1: .3,
  DEFS: ['¿ACORDARSE?', '¿DIBUJAR?', '¿AGACHAR?', 'ENDEREZAR'], CONSERVAR: '¿CONSERVAR?', REGAR: '¿REGAR?', RITMO: 'A ESTE RITMO: JUEVES' };
let GOT_T_MT = null, GOT_C_MT = null;
/* un instante (o lista) de SON_MT.MTGOT, o el de reserva */
function gotSonMT(k, def) { const Z = typeof SON_MT !== 'undefined' && SON_MT ? SON_MT.MTGOT : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
/* los tiempos de la escena (de la música o, de reserva, desde las marcas) */
function gotTiemposMT() { if (GOT_T_MT) return GOT_T_MT; const S = MTGOT, r2 = v => Math.round(v * 100) / 100, mas = (t0, L) => L.map(d => r2(t0 + d)), tic = gotSonMT('tic', r2(S.tic + 1.15));
  const gotas0 = (() => { const L = []; for (let t = S.gota1 + 1.6, k = 0; t < tic - 1.8; t += 2.45 + .4 * (hsh(k++, 7) - .5)) L.push(r2(t)); return L; })();
  const T = { gotas: gotSonMT('gotas', gotas0), gotasVaso: gotSonMT('gotasVaso', 11), ritmo: gotSonMT('ritmo', mas(S.ritmo, [.2, 1.0])), ding: gotSonMT('ding', r2(S.sigue - 1.42)),
    tacsGira: gotSonMT('tacsGira', mas(S.gira, [.6, 1.2])), tacsVa: gotSonMT('tacsVa', mas(S.gira + 1.8, [0, .6, 1.2, 1.8, 2.4, 3.0])), baja: gotSonMT('baja', r2(S.para + .3)), posaVaso: gotSonMT('posaVaso', r2(S.para + .95)),
    duda: gotSonMT('duda', mas(S.duda, [.4, 2.1])), mira: gotSonMT('mira', mas(S.cafe, [.3, 1.1, 1.9])), cafetera: gotSonMT('cafetera', r2(S.sube + .3)), sube: gotSonMT('sube', r2(S.sube + 1.7)),
    cruje: gotSonMT('cruje', mas(tic, [-1.0, -.55, -.25])), tic, entra: gotSonMT('entra', S.chorro), tacs: gotSonMT('tacs', mas(S.tacs, [.3, .9, 1.5])), moja: gotSonMT('moja', r2(S.tacs + 1.95)),
    cae: gotSonMT('cae', r2(S.tacs + 2.65)), llena: gotSonMT('llena', mas(S.llena, [.2, 5.0])), ronca: gotSonMT('ronca', r2(S.duerme + 1.2)) };
  T.lleno = gotSonMT('lleno', T.llena[1]); return GOT_T_MT = T; }
/* el nivel del vaso (el que suena: sonNivelMT de 65_musica.js; de reserva, las mismas cuentas) */
function gotNivelMT(t, T) { if (typeof sonNivelMT === 'function') return sonNivelMT(t); let n = .09; for (let i = 0; i < T.gotasVaso; i++) if (T.gotas[i] <= t) n += .0025;
  if (t <= T.cae) return n; if (t <= T.llena[0]) return lerp(n, .3, seg(t, T.cae, T.llena[0])); return lerp(.3, 1, seg(t, T.llena[0], T.lleno)); }
/* LAS CÁMARAS (todas de la planta 30; las de B, probadas, y las nuevas de esta escena) */
function gotCamsMT() { if (GOT_C_MT) return GOT_C_MT; const C = GOT_MT.COP0, C1 = gotCopiaFinMT(), [vx, vz] = MTV.TREINTA.vaso, [hx, hy] = MTV.TREINTA.agujero;
  return GOT_C_MT = { general: cEncXCB(-560, 930, 1.75, -92, 40, -450, 150, -170), ventana: cEncXCB(-700, 1000, 3.1, -140, -40, -690, 560, -150),
    agujero: cEncXCB(hx + 2, 1000, 12, -(hy - 10), 0, hx, 760, -(hy - 8)), blasAlto: cEncXCB(-700, 960, 6.0, -98, 10, -700, 640, -120),
    copia: cEncXCB(C[0] + 34, C[1], 7.2, -30, 90, C[0] + 34, C[1] - 360, -52), gira: cEncXCB(-628, 945, 3.7, -64, 60, -615, 500, -118), dos: cEncXCB(-640, 960, 4.4, -62, 60, -640, 560, -120),
    afirma: cEncXCB((GOT_MT.SUELO[0] + C1[0]) / 2, 935, 6.0, -32, 70, (GOT_MT.SUELO[0] + C1[0]) / 2, 560, -70), copia2: cEncXCB(C1[0] + 4, C1[1], 6.2, -30, 110, C1[0] + 24, C1[1] - 360, -52), paseo: cEncXCB(-715, 900, 3.4, -72, 50, -705, 440, -125),
    cafetera: cEncXCB(-800, 870, 4.6, -92, 0, -790, 520, -112), taza: cEncXCB(-830, 865, 14, -66, 20, -830, 690, -76), esquina: cEncXCB(-676, 1000, 9.5, -122, 0, -676, 760, -128), esquinaTic: cEncXCB(-664, 1000, 9.5, -120, 30, -626, 760, -132),
    blasSuelo: cEncXCB(GOT_MT.SUELO[0] + 4, GOT_MT.SUELO[1], 7, -30, 40, GOT_MT.SUELO[0] + 10, 640, -52), abierto: cEncXCB(-640, 960, 3.4, -78, 40, -628, 460, -130),
    blas: cEncXCB(-684, 960, 5.6, -96, 70, -684, 640, -120), episodio: cEncXCB(-636, 968, 5.6, -62, 40, -640, 600, -110), vasoSuelo: cEncXCB(vx - 46, vz, 12, -20, 60, vx - 40, 720, -52), noche: cEncXCB(-690, 950, 2.6, -85, 50, -660, 330, -135),
    copiaCanal: cEncXCB(-574, 968, 8.4, -40, 40, -590, 640, -80) }; }
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k } */
function gotCorteMT(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1 }; }
function gotCamMT(t, P, C) { const c = C[P.n], k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return typeof torPushMN === 'function' ? torPushMN(c, k) : { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* dónde acaba la Copia después de alejarse hacia el ascensor (seis tacs) */
function gotCopiaFinMT() { const [x, z] = GOT_MT.COP0, [dx, dz] = GOT_MT.GIRA, n = 6 * GOT_MT.PASO; return [x + dx * n, z + dz * n]; }

/* ----- BLAS, LA COPIA Y EL VASO (con lo suyo, o con el de reserva) ----- */
function gotBlasMT(put_, t, f, x, z, o = {}) { const y = o.y ?? 0, dir = o.flip ? 1 : -1, R0 = { x, y, mano: [x + dir * 25, y + 21, z - 2], cabeza: [x, y + 56, z], flor: [x - dir * 13, y + 53, z], florEsquina: [x - dir * 18, y + 59, z] };
  if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o) || R0;
  if (o.capa === 'color') { if (o.lleva === 'vaso') gotVasoMT(R0.mano[0], R0.mano[1], R0.mano[2], o.llevaO || {}); return R0; }
  if (typeof blasNC === 'function') blasNC(put_, t, { ...(f || {}), ...(o.lleva === 'cafe' ? { vaso: true } : {}) }, x, z, { y, flip: o.flip, zs: o.zs, after: () => { if (o.lleva === 'vaso') gotVasoMT(R0.mano[0], R0.mano[1], R0.mano[2], o.llevaO || {}); } });
  return R0; }
/* lo que devolvería blasMT sin pintar nada (para colocarlo: dónde le queda la mano) */
function gotBlasSitioMT(t, x, z, o) { return gotBlasMT(() => {}, t, {}, x, z, { ...o, noMark: true }); }
function gotCopiaMT(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, o);
  const { canal, vaso, mojada, capa, ...r } = o; if (capa === 'color') return null; return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, { ...r, rot: (r.rot ?? 0) + (canal ? .44 * sm(clamp(canal / .6)) * ((o.flip ?? true) ? -1 : 1) : 0) }) : null; }
function gotCanalMT(x, z, o) { if (typeof copiaCanalMT === 'function') return copiaCanalMT(x, z, o); const cn = clamp(o.canal ?? 1), th = .44 * sm(clamp(cn / .6)); return { entra: [x + 2, 57 + 18 * th / .44, z], gotea: [x + 51.5, 52, z], caudal: clamp((cn - .6) / .4) }; }
function gotVasoMT(x, y, z, o = {}) { if (typeof vasoMT === 'function') return vasoMT(x, y, z, o); if (typeof valVasoNC === 'function') return valVasoNC(x, y, z, { mustio: o.mustio ?? .55, nivel: o.nivel ?? .1, t: o.t, lado: o.lado }); return null; }

/* EL ESTADO DE BLAS en t: dónde está y qué hace (los mismos datos para la pasada en gris y la de color) */
function gotBlasEstadoMT(t, T, S) { const Q = MTV.TREINTA, hC = Q.altoCajas ?? 62, [cjx, cjz] = Q.cajas, [hx, hy] = Q.agujero, [vx, vz] = Q.vaso, nivel = gotNivelMT(t, T);
  const clavel = { nivel, mustio: GOT_MT.MUSTIO, petalos: 2, tallo: .8 }, f = {};
  /* 1 · en las cajas, con el vaso alzado bajo el agujerito (mirando a la ventana: el vaso, en la mano de la izquierda) */
  if (t < S.para) { const o = { y: hC, flip: false, lleva: 'vaso', alza: GOT_MT.ALZA, llevaO: { ...clavel, lado: -1, gota: T.gotas.slice(0, T.gotasVaso), gotaDe: 0 } }, R = gotBlasSitioMT(t, cjx, cjz, o);
    if (win(t, T.gotas[0] - .25, T.gotas[0] + .9) || win(t, T.ritmo[1], T.ritmo[1] + 1.6)) f.wide = true;
    return { x: cjx + (hx - R.mano[0]), z: cjz, o, f }; }
  /* 2 · baja de un salto (se vuelve hacia ella) y deja el vaso en la moqueta, junto a sus pies */
  const oS = { flip: true, lleva: 'vaso', llevaO: { ...clavel, lado: 1 } }, RS = gotBlasSitioMT(t, GOT_MT.SUELO[0], GOT_MT.SUELO[1], oS), sx = GOT_MT.SUELO[0] + (vx - RS.mano[0]), sz = GOT_MT.SUELO[1];
  if (t < T.baja) { const u = seg(t, S.para, T.baja); return { x: lerp(cjx, sx, sm(u)), z: lerp(cjz, sz, u), o: { ...oS, y: hC * (1 - u * u), salta: u, saltaAlto: 9, alza: GOT_MT.ALZA * (1 - u) }, f: { wide: true } }; }
  if (t < T.posaVaso) { const b = sm(seg(t, T.posaVaso - .3, T.posaVaso)); return { x: sx, z: sz, o: { ...oS, rot: .2 * b, ...(b > 0 ? { lleva: null } : {}) }, f, posa: b }; }
  /* 3 · la afirmación (en la moqueta, mirando a la Copia); desde `cafe`, mira hacia la ventana y la cafetera */
  const walk0 = S.p439b + .1, walk1 = S.p439b + 3.1, [cx, cz] = GOT_MT.CAF;
  if (t < walk0) { const toca = typeof pulsoTP === 'function' ? pulsoTP(t, S.nihuele + .1, S.nihuele + 1.8, .35, .5) : (win(t, S.nihuele + .1, S.nihuele + 1.8) ? 1 : 0);
    if (win(t, S.nihuele, S.nihueleE)) f.sad = true; if (win(t, T.mira[0] - .1, S.elcalorE)) f.wide = true;
    return { x: sx, z: sz, o: { flip: t < S.cafe, tocaFlor: toca }, f }; }
  /* 4 · va a la cafetera (habla andando) */
  if (t < walk1) { const u = seg(t, walk0, walk1); return { x: lerp(sx, cx, u), z: lerp(sz, cz, u), o: { flip: false, anda: 1 - sm(seg(t, walk1 - .25, walk1)) }, f }; }
  /* 5 · en la cafetera: la mira; el café cae; ya lo tiene */
  const conCafe = t >= T.cafetera + 1.12;
  if (t < S.sube + 1.5) return { x: cx, z: cz, o: { flip: false, ...(conCafe ? { lleva: 'cafe', vapor: 1, lado: 1 } : {}) }, f };
  /* 6 · se sube a las cajas con el café en alto, bajo la esquina de la ventana; ¡tic!; y ahí se queda (se duerme) */
  const s1 = T.sube, s2 = T.sube + .42, y = hC * .5 * (sm(seg(t, s1 - .22, s1)) + sm(seg(t, s2 - .22, s2))), salta = t < s1 ? seg(t, s1 - .22, s1) : t < s2 ? seg(t, s2 - .22, s2) : 0;
  const due = sm(seg(t, S.duerme + .2, S.duerme + 1.3)), vapor = 1 - sm(seg(t, T.lleno, S.duerme + .6));
  if (win(t, T.cruje[0] - .1, S.elvasoE + .4)) f.wide = true;
  return { x: cjx, z: cjz, o: { y, salta: salta > 0 && salta < 1 ? salta : 0, saltaAlto: 6, flip: true, lleva: 'cafe', alza: sm(seg(t, s2, s2 + .55)), alzaDx: 4, vapor, vaporA: [Q.esquina[0] - 3, Q.esquina[1] + 2, 999], duerme: due, zzz: t >= T.ronca - .3 }, f }; }

/* EL ESTADO DE LA COPIA en t: mira a Blas; se vuelve (dos tacs) y se aleja hacia el ascensor (seis); se para; tac, tac, tac, hasta el chorro; canalón */
function gotCopiaEstadoMT(t, T, S) { const [x0, z0] = GOT_MT.COP0, [dx, dz] = GOT_MT.GIRA, [bx, bz] = MTV.TREINTA.copiaBajo, D = typeof COPIA_SV !== 'undefined' ? COPIA_SV.TAC : .55;
  const fase = (L) => typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : L.filter(q => q <= t).length, avance = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
  if (t < T.tacsGira[0] - D) return { x: x0, z: z0, o: { flip: true } };
  /* se vuelve: de canto en el primer tac, mirando al ascensor en el segundo */
  if (t < T.tacsGira[1]) { const a = t < T.tacsGira[0] ? sm(seg(t, T.tacsGira[0] - D, T.tacsGira[0])) : 1 - sm(seg(t, T.tacsGira[0], T.tacsGira[1])); return { x: x0, z: z0, o: { flip: t < T.tacsGira[0], peonza: .25 * a } }; }
  /* se aleja: seis tacs */
  const n = avance(fase(T.tacsVa)), x1 = x0 + dx * GOT_MT.PASO * n, z1 = z0 + dz * GOT_MT.PASO * n;
  if (t < T.tacs[0] - D) return { x: x1, z: z1, o: { flip: false, ...(t < T.tacsVa[T.tacsVa.length - 1] + .1 ? { anda: 1, fase: fase(T.tacsVa) } : {}) } };
  /* vuelve al chorro (de lado, sin dejar de mirar a la derecha), por detrás del charco */
  const R = [[x1, z1], [lerp(x1, bx, .3), bz], [lerp(x1, bx, .65), bz], [bx, bz]], fT = fase(T.tacs), m = avance(fT), i = Math.min(2, Math.floor(m)), u = m - i, P = [lerp(R[i][0], R[i + 1][0], u), lerp(R[i][1], R[i + 1][1], u)];
  const cn = t < T.tacs[2] ? 0 : t < T.moja ? .6 * sm(seg(t, T.tacs[2] + .02, T.moja - .03)) : .6 + .4 * seg(t, T.moja, T.cae + .12);
  const mojada = .5 * sm(seg(t, T.moja, T.cae + 1)) + .5 * sm(seg(t, T.llena[0], S.END));
  return { x: P[0], z: P[1], o: { flip: false, ...(t < T.tacs[2] + .05 ? { anda: 1, fase: fT } : {}), ...(cn > 0 ? { canal: cn, vaso: [MTV.TREINTA.vaso[0], 11.5, MTV.TREINTA.vaso[1]], mojada } : {}) }, canal: cn }; }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneGotaMT(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MTGOT, T = gotTiemposMT(), C = gotCamsMT(), Q = MTV.TREINTA, [hx, hy] = Q.agujero, [vx, vz] = Q.vaso, M = T.mira;
  /* ----- los planos ----- */
  const P = gotCorteMT(t, [[S.A, 'general', 1.06], [S.gota1 - .15, 'agujero', 1.03], [T.gotas[0] + .65, 'ventana', 1.04], [S.p438 - .15, 'blasAlto', 1.03], [S.eco2 - .1, 'copia', 1.03], [S.ritmo - .12, 'blasAlto', 1.04],
    [S.sigue - .07, 'ventana', 1.03], [S.encendida - .07, 'copia', 1.07], [S.gira - .05, 'gira', 1.02], [S.p439 - .15, 'blasAlto', 1.03], [S.para - .04, 'dos', 1.02], [S.noes - .14, 'afirma', 1],
    [S.afirmacion - .15, 'general', 1.1], [S.atasco - .12, 'afirma', 1.07], [S.duda - .1, 'copia2', 1.04], [M[0] - .15, 'cafetera', 1.03], [M[1] - .15, 'taza', 1.03], [M[2] - .15, 'esquina', 1.03], [S.elcalor - .15, 'blasSuelo', 1.03],
    [S.p439b - .15, 'paseo', 1.02], [S.todotiene - .15, 'esquina', 1.05], [S.nodebi - .12, 'cafetera', 1.03], [T.sube - .2, 'ventana', 1.02], [T.cruje[0] - .55, 'esquinaTic', 1.02], [S.chorro + 1.15, 'abierto', 1.03],
    [S.elvaso - .12, 'blas', 1.03], [S.nosemoja - .12, 'copia2', 1.04], [S.tacs - .1, 'abierto', 1.02], [T.moja - .25, 'episodio', 1.03], [S.yomemojo - .12, 'copiaCanal', 1.02], [S.original - .12, 'vasoSuelo', 1.04], [S.paraesosi - .12, 'copiaCanal', 1.05],
    [S.llena - .12, 'episodio', 1.06], [S.duerme - .1, 'noche', 1.02]]);
  camSet(gotCamMT(t, P, C)); fill('#000');
  /* ----- quién está dónde ----- */
  const B = gotBlasEstadoMT(t, T, S), K = gotCopiaEstadoMT(t, T, S), nivel = gotNivelMT(t, T), enSuelo = t >= T.posaVaso - (B.posa ? .3 : 0);
  const mustio = lerp(GOT_MT.MUSTIO, GOT_MT.MUSTIO1, sm(clamp((nivel - .14) / .8))), clavelSuelo = { nivel, mustio, petalos: 2, tallo: .8, lado: 1, llena: t >= T.cae - .05 ? clamp((t - T.cae + .05) * 4) : 0, t };
  const RB = gotBlasSitioMT(t, B.x, B.z, B.o), G = K.canal > 0 ? gotCanalMT(K.x, K.z, { flip: false, canal: K.canal }) : null;
  /* el vaso: en la mano (lo pinta Blas) o en la moqueta; mientras lo posa, baja de la mano al suelo */
  const vasoSuelo = () => { if (!enSuelo) return; if (B.posa && B.posa < 1) { const b = B.posa; gotVasoMT(lerp(RB.mano[0], vx, b), lerp(RB.mano[1], 0, b * b), lerp(RB.mano[2], vz, b), { ...clavelSuelo, nivel: .12 }); } else gotVasoMT(vx, 0, vz, clavelSuelo); };
  /* las gotas del agujerito: las de antes de `baja`, en la boca del vaso; las de después, sordas, en la tapa de las cajas (o en la cabeza de cartón de Blas) */
  const antes = t < T.baja, g1 = T.gotas[0], boca = [RB.mano[0], RB.mano[1] + 12, RB.mano[2]], tapa = t >= T.sube - .9 ? [hx, RB.cabeza[1] - .5, Q.cajas[1] - 1] : [hx, Q.altoCajas ?? 62, Q.cajas[1] - 4];
  /* la esquina de la ventana: crujidos, ¡TIC!, se dobla 1,4 s y se queda; el chorro, desde `entra` */
  let esq = 0; for (const c of T.cruje) esq = Math.max(esq, .05 * Math.exp(-Math.max(0, t - c) * 9) * (t >= c));
  if (t >= T.tic) { const e = t - T.tic; esq = .62 * sm(clamp(e / .16)) + .38 * sm(seg(e, .16, 1.4)) + .07 * Math.sin(e * 24) * Math.exp(-e * 5); }
  const cho = t >= T.entra ? 1 : 0, charco = .85 * Math.sqrt(seg(t, T.entra + .35, T.moja + .4)), hasta = G && t >= T.moja - .06 ? G.entra : null;
  const pinta = (put_, capa) => {
    gotCopiaMT(put_, t, K.x, K.z, { ...K.o, capa, brillo: win(t, S.encendida + .6, S.encendida + 1.8) ? seg(t, S.encendida + .6, S.encendida + 1.8) : undefined });
    gotBlasMT(put_, t, B.f, B.x, B.z, { ...B.o, capa });
    if (capa === 'color') put_(0, vasoSuelo); else put_(vz - .4, vasoSuelo); };
  const ventana = { lluvia: 1, agujero: 1, gotas: antes ? T.gotas.slice(1, T.gotasVaso) : T.gotas.slice(T.gotasVaso), plic: antes ? boca : tapa, esquina: esq, chorro: cho, desde: T.entra, ...(hasta ? { hasta } : {}) };
  const cafetera = { piloto: 1, sirve: win(t, T.cafetera, T.cafetera + 1.1) ? 1 : 0, vapor: .8 * (t >= T.cafetera) * (1 - sm(seg(t, T.cafetera + 1.6, T.cafetera + 3.2))) };
  const color = put_ => { pinta(put_, 'color');
    /* la primera gota se forma en la marca y tarda en caer: es el chiste */
    put_(0, () => { if (typeof gotaMT === 'function' && t > g1 - (g1 - S.gota1) - .05 && t < g1 + .5) gotaMT(t, g1, [hx, hy - 1.2, (Q.ventana.z ?? 1000) - 1.5], boca, { forma: g1 - S.gota1 });
      if (typeof ono === 'function') { if (P.n === 'agujero') ono('plic', t, g1, boca[0] - 16, boca[1] - 2, boca[2], '#cfe6ff', .55); if (P.n === 'esquinaTic') ono('¡TIC!', t, T.tic, Q.esquina[0] + 14, Q.esquina[1] + 4, 995, '#eef4ff', .8); } }); };
  if (typeof treintaMT === 'function') treintaMT(t, { ventana, cafetera, charco, items: put_ => pinta(put_), color });
  else { /* de reserva: la oficina de «Sin sustos» a oscuras */
    if (typeof drawOficina === 'function') drawOficina(t, { hour: 2.5, night: .84, power: 0, screens: 0, emp: 0, items: put_ => pinta(put_) }); grisMT(.9); const L = []; color((z, f) => L.push(f)); L.forEach(f => { ctx.save(); f(); ctx.restore(); T0(); }); }
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.treinta ? TONO_MT.treinta : { tone: [224, 228, 240], vig: .6 });
  /* ----- los letreros de la Copia (después de postFx) ----- */
  /* AGUA: 10 % · A ESTE RITMO: JUEVES (lo que ve: cada gota, un latido) */
  if (P.n === 'blasAlto' && t < S.sigue) { const a = typeof pulsoTP === 'function' ? pulsoTP(t, S.ritmo - .1, S.sigue - .1, .2, .25) : 1;
    if (typeof aguaMT === 'function') aguaMT(t, { t0: S.ritmo, nivel, x: .7, y: .16, a, ritmo: [T.ritmo[1], GOT_MT.RITMO], pulsos: T.gotas.slice(0, T.gotasVaso) }); }
  /* QUERER: … ¿CONSERVAR? parpadea, y debajo se escribe ¿REGAR? */
  if (P.n === 'copia2' && t < S.cafe) { const a = typeof pulsoTP === 'function' ? pulsoTP(t, S.duda - .05, S.cafe - .12, .2, .2) : 1, defs = [...GOT_MT.DEFS.map(d => [-99, d]), [-99, GOT_MT.CONSERVAR, { duda: [T.duda[0], 999] }], [T.duda[1], GOT_MT.REGAR]];
    if (typeof quererMT === 'function') quererMT(t, { defs, t0: -99, a, x: .6, y: .1 });
    else if (typeof quererNC === 'function') quererNC(t, { t0: -99, a, defs: [...GOT_MT.DEFS.map(d => [-99, d]), ...(t < T.duda[0] || Math.floor(t * 2.6) % 2 === 0 ? [[-99, GOT_MT.CONSERVAR]] : [[-99, ' ']]), ...(t >= T.duda[1] ? [[T.duda[1], GOT_MT.REGAR]] : [])] }); }
  /* AGUA: 30… 60… 100 % (en ámbar al llegar) */
  if (t >= S.llena - .05 && t < S.duerme + 1.6) { const a = typeof pulsoTP === 'function' ? pulsoTP(t, S.llena - .05, S.duerme + 1.6, .2, .6) : 1;
    if (typeof aguaMT === 'function') aguaMT(t, { t0: S.llena, nivel, lleno: T.lleno, x: .62, y: .16, a }); }
  /* la megafonía no tiene cuerpo: su caja, arriba (POS alto = la caja arriba) */
  POS.megafonia = H;
  /* entra desde negro; fundido lento a negro */
  fadeTo('#000', 1 - seg(t, S.A, S.A + .9)); fadeTo('#000', sm(seg(t, S.END - 2.9, S.END - .12))); }
