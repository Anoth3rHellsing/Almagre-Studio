/* =====================================================================
   CORTO DE PRUEBA · «El mirador» · el mundo y la puesta en escena
   Prueba de personaje humano del motor Tinta 3D: una persona con bufanda roja cruza un prado por un camino de lajas,
   se para a la orilla de un estanque, se hace sombra con la mano contra el sol bajo y mira las montañas.
   Personaje con huesos (T3D.humano): una sola malla, piel con cuatro pesos por vértice, pies clavados al suelo (T3D.andar).
   Unidades: metros, y hacia arriba. El estanque está en (1, −9); el agua en y = 0. El sol, bajo, sobre el estanque.
   ===================================================================== */
const CORTO = (() => {
  const { M4, Q, malla, mat, nodo, mixc, rng, ss } = T3D;
  const fbm = (x, z, o = 4) => T3D.fbm2(x, z, o);
  const DUR = 23;

  /* ---------- la ruta: del fondo del prado a la orilla ---------- */
  const RP = [[-11, 10.5], [-7.6, 7.4], [-4.6, 4.6], [-2.6, 1.6], [-1.6, -1.2], [-1.3, -2.9]];
  const rutaD = (x, z) => { let m = 1e9; for (let i = 0; i < RP.length - 1; i++) { const a = RP[i], b = RP[i + 1], dx = b[0] - a[0], dz = b[1] - a[1];
    const k = T3D.cl(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); m = Math.min(m, Math.hypot(x - a[0] - dx * k, z - a[1] - dz * k)); } return m; };

  /* ---------- el terreno: prado que baja suave a un estanque, lomas detrás ---------- */
  const lagoD = (x, z) => Math.hypot((x - 1) / 7.5, (z + 9) / 5);
  function alto(x, z) {
    const d = lagoD(x, z), cerca = ss(.6, 2.4, rutaD(x, z));
    let h = -1.0 + 1.32 * ss(.9, 1.1, d);                                              // fondo y orilla
    h += ((fbm(x * .07 + 2, z * .07, 3) - .5) * 1.1 + .02 * Math.max(0, z)) * ss(1.1, 1.7, d) * (.35 + .65 * cerca);   // ondas del prado (más mansas en el camino)
    h += ss(-14, -34, z) * (3 + 16 * Math.pow(fbm(x * .03 - 4, z * .03, 4), 1.5)) * ss(1.25, 2.2, d);                 // lomas al otro lado del agua
    h += (fbm(x * .45, z * .45, 2) - .5) * .12 * ss(1, 1.3, d);                        // grano
    return h;
  }

  /* ---------- piezas ---------- */
  function pino() {
    const B = malla(), tr = [.27, .21, .17];
    B.cil(.12, .07, 2.2, { seg: 6, c: tr });
    const capas = [[1.35, .8, 1.5], [1.1, 1.8, 1.4], [.85, 2.8, 1.25], [.55, 3.7, 1.05], [.3, 4.5, .8]];
    capas.forEach(([r, y, h], i) => B.torno([[0, y - .05], [r, y], [r * .55, y + h * .45], [0, y + h]], { seg: 7, ang0: i * .9,
      c: (p) => mixc([.2, .29, .24], [.11, .16, .14], ss(0, 1, (p[1] - y) / h * .3 + .5 * fbm(p[0] * 2 + i, p[2] * 2, 2))) }));
    return B.listo({ plano: true, semilla: 31, azar: .1 });
  }
  const piedra = (s, c0 = [.6, .58, .54], c1 = [.4, .39, .37]) => malla().roca(1, s, { seg: 8, c: (p) => mixc(c0, c1, fbm(p[0] * 2, p[2] * 2 + p[1], 3)) }).listo({ plano: true, semilla: s, azar: .1 });
  function mata(n, alto0, col) {                     // hierbas y juncos: un manojo de hojas finas
    const B = malla();
    for (let i = 0; i < n; i++) { const a = i * 2.4, r = .06 + .05 * (i % 3), h = alto0 * (.7 + .5 * ((i * 7) % 5) / 5);
      B.tubo([[Math.cos(a) * r * .3, 0, Math.sin(a) * r * .3], [Math.cos(a) * r, h * .6, Math.sin(a) * r], [Math.cos(a) * r * 1.7, h, Math.sin(a) * r * 1.7]], [.022, .016, .005], { seg: 3, c: col }); }
    return B.listo({ plano: true, semilla: 41 + n });
  }
  /* farol de piedra (tōrō): base, fuste, cámara de luz, tejadillo de cuatro aguas y remate */
  const FAROL = [1.25, 0, -3.35];
  function farol() {
    const B = malla(), pi = (p) => mixc([.62, .6, .56], [.44, .43, .41], fbm(p[0] * 5 + p[1] * 3, p[2] * 5, 3));
    B.caja(.62, .16, .62, { base: true, c: pi }); B.caja(.42, .12, .42, { base: true, m: M4.trs([0, .16, 0], Q.id(), [1, 1, 1]), c: pi });
    B.cil(.11, .09, .78, { seg: 8, m: M4.trs([0, .28, 0], Q.id(), [1, 1, 1]), c: pi });
    B.caja(.5, .08, .5, { base: true, m: M4.trs([0, 1.06, 0], Q.id(), [1, 1, 1]), c: pi });
    for (const [dx, dz] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) B.caja(.07, .32, .07, { base: true, m: M4.trs([dx, 1.14, dz], Q.id(), [1, 1, 1]), c: pi });
    B.caja(.22, .2, .22, { base: true, m: M4.trs([0, 1.18, 0], Q.id(), [1, 1, 1]), c: [.98, .78, .45] });                // el papel encendido
    const sq = u => 1 / Math.max(Math.abs(Math.cos(u)), Math.abs(Math.sin(u)));
    const alza = (u, k) => Math.pow(1 - k, 2) * .07 * Math.pow(Math.abs(Math.sin(2 * u)), 4);
    B.torno([[.5, -.02], [.44, .05], [.22, .2], [.05, .3], [0, .31]], { seg: 16, esquina: sq, alza, m: M4.trs([0, 1.46, 0], Q.id(), [1, 1, 1]), c: pi });
    B.esfera([.07, .09, .07], { seg: 8, m: M4.trs([0, 1.82, 0], Q.id(), [1, 1, 1]), c: pi });
    return B.listo({ plano: true, semilla: 51, azar: .04 });
  }
  function cordillera(zc, ancho, fondo, alt, semilla, n) {
    const R = rng(semilla), ox = R() * 100, oz = R() * 100;
    const ridge = (x, z) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { const v = 1 - Math.abs(T3D.noise2(x * f + ox, z * f + oz) * 2 - 1); s += a * v * v; a *= .5; f *= 2.1; } return s; };
    const h = (x, z) => { const k = Math.exp(-Math.pow((z - zc) / (fondo * .32), 2)); return (alt * .25 + alt * ridge(x * .012, z * .018)) * k - 8; };
    return malla().terreno(ancho, fondo, n, h, { z: zc, c: (p, nn) => mixc([.42, .44, .47], [.24, .26, .3], ss(.4, .95, nn[1]) * .5 + ss(0, alt * .7, p[1]) * .5) }).listo({ plano: false });
  }

  /* ---------- el horario: cuánto ha andado en cada instante ---------- */
  const RUTA = T3D.ruta(RP.map(([x, z]) => [x, alto(x, z), z]));
  const VMAX = 1.12, T_ANDA = .5, T_PARA = 13.9;
  const velo = t => VMAX * ss(T_ANDA, T_ANDA + 1.1, t) * (1 - ss(T_PARA - 1.7, T_PARA, t));
  const TAB = (() => { const a = [0]; let d = 0; for (let i = 1; i <= DUR * 120; i++) { d += velo(i / 120) / 120; a.push(d); } return a; })();
  const ESC = (RUTA.largo - .02) / TAB[TAB.length - 1];
  const dist = t => { const f = T3D.cl(t, 0, DUR) * 120, i = Math.floor(f), k = f - i; return (TAB[i] + (TAB[Math.min(TAB.length - 1, i + 1)] - TAB[i]) * k) * ESC; };
  /* la actuación después de pararse */
  const T_MANO = 14.5, T_BAJA = 19.4, T_GIRA = 17.6;

  /* ---------- la luz: sol bajo de la tarde, sobre el estanque ---------- */
  function ambiente(t) {
    const k = ss(0, DUR, t) * .6;
    const el = (11 - 3 * k) * Math.PI / 180, az = .3;
    const sol = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
    const m = (a, b) => mixc(a, b, k);
    return {
      sol, solC: m([1.5, 1.24, .92], [1.45, .95, .6]), cielo: m([.6, .67, .76], [.5, .55, .68]), hor: m([.99, .86, .66], [.99, .74, .52]),
      suelo: m([.52, .48, .4], [.42, .36, .32]), niebla: { c: m([.95, .88, .76], [.92, .78, .64]), k: .006, a: .0035, h: 1 },
      tintaAz: [.58, .62, .78], disco: [.9, .34, .14], nubes: .8, papel: [.965, .935, .87], tintaC: [.07, .07, .09],
    };
  }
  const SOL = () => T3D.norm(ambiente(16).sol);

  /* ---------- construir ---------- */
  let E = null;
  function construir() {
    const esc = T3D.escena({ sombra: { centro: [-3, 0, 1], radio: 13 } });
    const add = n => (esc.raiz.hijos.push(n), n);
    const colSuelo = (p, nn) => {
      const pasto = mixc([.5, .53, .34], [.33, .38, .25], fbm(p[0] * .2, p[2] * .2, 3)), seco = [.62, .58, .4];
      let c = mixc(pasto, seco, .45 * ss(.55, .8, fbm(p[0] * .06 + 7, p[2] * .06, 2)));
      c = mixc([.5, .48, .42], c, ss(.05, .3, p[1]));                                  // la orilla, de tierra húmeda
      c = mixc(c, [.55, .5, .4], .5 * (1 - ss(.35, .9, rutaD(p[0], p[2]))));          // el camino gastado
      return mixc(c, [.28, .28, .27], ss(-.1, -.9, p[1]));
    };
    add(nodo({ nombre: 'suelo', geo: malla().terreno(80, 80, 170, alto, { z: -2, c: colSuelo }).listo(), mat: mat({ tinta: .85 }) }));
    add(nodo({ nombre: 'suelo lejos', geo: malla().terreno(400, 260, 80, (x, z) => (Math.abs(x) < 39 && z > -41 && z < 37) ? -2 : alto(x, z) + .4, { z: -60, c: colSuelo }).listo(), mat: mat({ tinta: .7, sombra: 0 }) }));
    add(nodo({ nombre: 'agua', geo: malla().terreno(600, 500, 1, () => 0, { z: -80, c: [.42, .46, .47] }).listo(), mat: mat({ agua: 1, tinta: .4, sombra: 0 }) }));
    add(nodo({ nombre: 'montes1', geo: cordillera(-120, 520, 80, 60, 3, 110), mat: mat({ tinta: .8, sombra: 0 }) }));
    add(nodo({ nombre: 'montes2', geo: cordillera(-200, 760, 120, 110, 7, 110), mat: mat({ tinta: .6, sombra: 0 }) }));
    add(nodo({ nombre: 'montes3', geo: cordillera(-320, 1100, 170, 180, 11, 100), mat: mat({ tinta: .45, sombra: 0 }) }));
    const fy = alto(FAROL[0], FAROL[2]);
    add(nodo({ nombre: 'farol', geo: farol(), p: [FAROL[0], fy - .04, FAROL[2]], q: Q.euler(0, .5, 0), mat: mat({ tinta: 1, emis: .25 }), luz: { c: [1.4, .8, .35], r: 2.2 } }));
    /* instancias: pinos en grupos, lajas del camino, piedras de la orilla, hierbas, juncos */
    const R = rng(4), P = [], LAJ = [], ROC = [], HIE = [], JUN = [];
    const pack = L => { const a = new Float32Array(L.length * 16); L.forEach((m, i) => a.set(m, i * 16)); return a; };
    const grupos = [[-14, -6, 6, 26], [13, -14, 7, 22], [-26, 8, 9, 30], [20, 6, 8, 18], [12, -25, 7, 18], [-11, -21, 5, 12], [-17, 25, 7, 14]];
    for (const [gx, gz, gr, n] of grupos) for (let k = 0; k < n * 4 && P.filter(m => m.g === gx).length < n; k++) {
      const a = R() * 6.28, r = Math.sqrt(R()) * gr, x = gx + Math.cos(a) * r, z = gz + Math.sin(a) * r;
      if (lagoD(x, z) < 1.12 || rutaD(x, z) < 2.4) continue; if (Math.hypot(x - FAROL[0], z - FAROL[2]) < 2.5 || Math.hypot(x + 3.5, z - 16.5) < 6) continue;   // ni junto al farol ni delante de la cámara del plano 1
      const s = .7 + R() * .75; const m = M4.trs([x, alto(x, z) - .1, z], Q.euler((R() - .5) * .08, R() * 6.28, (R() - .5) * .08), [s, s * (.9 + R() * .35), s]); m.g = gx; P.push(m);
    }
    for (let d = .3; d < RUTA.largo + .4; d += .5 + R() * .12) {                        // lajas: dos por paso, alternadas
      const e = RUTA.en(d), r = T3D.norm(T3D.cross(e.dir, [0, 1, 0])), o = (Math.floor(d / .55) % 2 ? .16 : -.16) + (R() - .5) * .08;
      const x = e.p[0] + r[0] * o, z = e.p[2] + r[2] * o, s = .2 + R() * .07;
      LAJ.push(M4.trs([x, alto(x, z) - .055, z], Q.euler((R() - .5) * .05, R() * 6.28, (R() - .5) * .05), [s * 1.3, .07, s]));
    }
    for (let k = 0; k < 600 && ROC.length < 46; k++) { const x = (R() - .5) * 22 + 1, z = -9 + (R() - .5) * 14, d = lagoD(x, z); if (d < .95 || d > 1.12) continue;
      if (Math.hypot(x + 1.3, z + 3.4) < 1.6) continue;                                 // delante de donde se para, nada
      const s = .15 + R() * R() * .8; ROC.push(M4.trs([x, alto(x, z) - .1 * s, z], Q.euler(R() * .3, R() * 6.28, R() * .3), [s, s * (.5 + R() * .4), s])); }
    for (let k = 0; k < 9000 && HIE.length < 1500; k++) { const x = (R() - .5) * 46 - 3, z = 18 - R() * 30, d = lagoD(x, z); if (d < 1.12) continue;
      const rd = rutaD(x, z); if (rd < .55 || (rd < 1.2 && R() < .7)) continue;
      const s = .45 + R() * .7; HIE.push(M4.trs([x, alto(x, z) - .02, z], Q.euler((R() - .5) * .2, R() * 6.28, (R() - .5) * .2), [s, s * (.8 + R() * .5), s])); }
    for (let k = 0; k < 2500 && JUN.length < 140; k++) { const x = (R() - .5) * 20 + 1, z = -9 + (R() - .5) * 13, d = lagoD(x, z); if (d < .93 || d > 1.02) continue;
      if (Math.hypot(x + 1.3, z + 4.1) < 1.8) continue;
      const s = .8 + R() * .6; JUN.push(M4.trs([x, Math.max(-.05, alto(x, z)), z], Q.euler(0, R() * 6.28, 0), [s, s, s])); }
    add(nodo({ nombre: 'pinos', geo: pino(), inst: pack(P), mat: mat({ tinta: 1, mece: .3 }) }));
    add(nodo({ nombre: 'lajas', geo: piedra(5, [.66, .64, .6], [.5, .49, .47]), inst: pack(LAJ), mat: mat({ tinta: .9 }) }));
    add(nodo({ nombre: 'rocas', geo: piedra(3), inst: pack(ROC), mat: mat({ tinta: 1 }) }));
    add(nodo({ nombre: 'hierba', geo: mata(9, .32, [.46, .5, .3]), inst: pack(HIE), mat: mat({ tinta: .45, mece: 1.4, sombra: 0 }) }));
    add(nodo({ nombre: 'juncos', geo: mata(7, .85, [.33, .38, .26]), inst: pack(JUN), mat: mat({ tinta: .5, mece: 1.1 }) }));
    /* la persona */
    const H = T3D.humano({});
    add(H.nodo); add(H.nodoBufanda);
    /* vilanos que flotan con la luz detrás */
    esc.particulas.push(T3D.particulas(380, { semilla: 3, caja: [18, 7, 18], cae: -.06, tam: .03, viento: .5, col: [1, .95, .82], col2: [1, .88, .7],
      cen: t => { const c = CAM(t), f = T3D.norm(T3D.sub(c.at, c.eye)); return T3D.add(c.eye, T3D.scl(f, 6)); } }));
    esc.ambiente = ambiente;
    E = { esc, H };
    return E;
  }

  /* ---------- la actuación: andar, pararse, hacerse sombra, mirar ---------- */
  function actua(t) {
    const d = dist(t), v = velo(t) * ESC;
    const a = T3D.andar({ ruta: RUTA, d, t, vel: v, alto });
    const parado = ss(T_PARA - .4, T_PARA + .6, t);
    /* mirar: al pararse sube un poco la vista al horizonte; luego gira la cabeza hacia el farol y vuelve */
    const gira = ss(T_GIRA, T_GIRA + 1.2, t) * (1 - ss(T_GIRA + 2.1, T_GIRA + 3.2, t));
    a.L.cuello = Q.mul(a.L.cuello, Q.euler(-.05 * parado, -.28 * gira, 0));
    a.L.cabeza = Q.mul(a.L.cabeza, Q.euler(-.06 * parado + .03 * gira, -.32 * gira, .04 * gira));
    a.L.pecho = Q.mul(a.L.pecho, Q.euler(-.03 * parado, -.12 * gira, 0));
    a.viento = [.05 * Math.sin(t * .7), 0, .14 + .06 * Math.sin(t * 1.3)];        // la brisa viene del estanque: empuja la bufanda hacia atrás
    /* primera pasada sin la mano, para saber dónde está la cabeza y dónde caería la mano sola */
    E.H.pose(Object.assign({ t }, a));
    const mano = ss(T_MANO, T_MANO + .9, t) * (1 - ss(T_BAJA, T_BAJA + 1.0, t));
    if (mano > 0) {
      const cab = E.H.hueso('cabeza'), suelta = E.H.hueso('manoD');
      const meta = T3D.add(cab.p, Q.rot(cab.q, [-.07, .1, .165]));
      const k = mano * mano * (3 - 2 * mano), arco = [0, .1 * Math.sin(Math.PI * k), 0];     // sube en arco, no en línea recta
      const qMano = Q.mul(Q.base(...(() => { const ax = T3D.norm(Q.rot(cab.q, [1, .12, .3])), up = Q.rot(cab.q, [0, 1, 0]);
        const h = T3D.norm(T3D.sub(up, T3D.scl(ax, T3D.dot(up, ax)))); return [h, ax, T3D.cross(h, ax)]; })()), Q.inv(E.H.manoReposoD));
      a.ik = Object.assign({}, a.ik, { brazoD: { meta: T3D.add(T3D.mix3(suelta.p, meta, k), arco), polo: T3D.add(a.rt, [0, -.6, 0]), fin: Q.slerp(suelta.q, qMano, k) } });
      E.H.pose(Object.assign({ t }, a));
    }
    return { d, v, p: a.raiz.p, dir: a.dir, rt: a.rt };
  }

  /* ---------- los planos ---------- */
  const sigue = t => { const e = RUTA.en(dist(t)); return { p: [e.p[0], alto(e.p[0], e.p[2]), e.p[2]], dir: e.dir }; };
  const FIN = RUTA.en(RUTA.largo).p, FY = alto(FIN[0], FIN[2]);
  const PLANOS = [
    /* 1 · el prado, de lejos: entra la persona por el fondo (título) */
    { t0: 0, t1: 4.6, tipo: 'dolly', de: { eye: [-4.6, 2.5, 16.2], at: [-10.4, 1.15, 9.6] }, a: { eye: [-5.4, 1.9, 13.6], at: [-8.6, 1.0, 7.6] }, fov: 42, curva: 'lineal' },
    /* 2 · travelling de lado, cuerpo entero: se ve el paso, los pies que pisan las lajas */
    { t0: 4.6, t1: 8.8, tipo: 'sigue', obj: sigue, atras: -.4, lado: -3.6, alto: .75, delante: .35, mira: [0, .82, 0], fov0: 40, fov1: 36, mano: .04 },
    /* 3 · de frente, tres cuartos, de cintura arriba: la bufanda, los brazos, la cara sin rasgos */
    { t0: 8.8, t1: 12.6, tipo: 'sigue', obj: sigue, atras: -2.9, lado: .9, alto: 1.45, delante: 0, mira: [0, 1.22, 0], fov0: 34, fov1: 31, mano: .03 },
    /* 4 · se para en la orilla y se hace sombra con la mano: la cámara gira baja, a contraluz */
    { t0: 12.6, t1: 17.4, tipo: 'orbita', centro: [FIN[0], FY + 1.05, FIN[2]], radio: 3.4, alto: -.25, ang0: -1.35, ang1: -2.45, fov: 36, curva: 'suave' },
    /* 5 · primer plano: mira el horizonte, gira la cabeza al farol, baja la mano */
    { t0: 17.4, t1: 20.6, tipo: 'fijo', eye: t => T3D.mix3([FIN[0] + .75, FY + 1.6, FIN[2] - 1.55], [FIN[0] + 1.0, FY + 1.58, FIN[2] - 1.35], T3D.ease((t - 17.4) / 3.2)),
      at: [FIN[0] + .02, FY + 1.47, FIN[2] - .05], fov: 32, mano: .015 },
    /* 6 · grúa que sube por detrás: la figura, el estanque con el sol, las montañas */
    { t0: 20.6, t1: DUR, tipo: 'grua', centro: [FIN[0], FY + 1, FIN[2]], radio: 3.0, radio1: 6.8, ang: .1, alto0: .75, alto1: 2.5, mira: [0, 1.5, -10], fov: 50, curva: 'sale' },
  ];
  const CAM = T3D.director(PLANOS);

  /* un cuadro: actúa, encuadra y pinta (opciones de T3D.render aparte) */
  function cuadro(t, o) {
    const ac = actua(t), cam = CAM(t);
    const fade = Math.max(1 - ss(0, .8, t), ss(DUR - 1.3, DUR, t));
    const foco = T3D.len(T3D.sub(T3D.add(ac.p, [0, 1.2, 0]), cam.eye));
    const c = T3D.render(E.esc, cam, t, Object.assign({ fade, fadeC: [.965, .935, .87], vig: .5, foco, apert: cam.plano === 2 || cam.plano === 4 ? .8 : 0 }, o));
    return { c, cam, ac };
  }
  const CAPITULOS = [[0, 'El prado'], [4.6, 'El camino'], [8.8, 'De frente'], [12.6, 'La orilla'], [17.4, 'La mirada'], [20.6, 'El estanque']];
  return { DUR, construir, cuadro, CAM, PLANOS, RUTA, dist, velo, alto, CAPITULOS, SOL, T_PARA };
})();

/* contrato de pruebas/grabar.js (render sin navegador) */
const PELI = {
  construir() { CORTO.construir(); },
  cuadroGL(t, o) { const r = CORTO.cuadro(t, { w: o.w, h: o.h, estilo: o.estilo, split: o.split }); return `plano ${r.cam.plano + 1} · d=${r.ac.d.toFixed(2)} m`; },
};
