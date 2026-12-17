/* =====================================================================
   DEMO · «La montaña de tinta» · el mundo
   Un lago entre pinos, montañas que se borran en la niebla, un puente de media luna (su arco y su reflejo hacen un círculo),
   un islote con un pabellón de columnas almagre y un farol rojo. Una figura sin rasgos cruza el puente al atardecer.
   Unidades: metros, y hacia arriba. El lago está centrado en (0, −24); el agua en y = 0.
   ===================================================================== */
const MT = (() => {
  const { M4, Q, malla, mat, nodo, mixc, rng, ss } = T3D;
  const fbm = (x, z, o = 4) => T3D.fbm2(x, z, o);
  /* ---------- el terreno: cuenca del lago, orillas, colinas e islote ---------- */
  const lagoD = (x, z) => Math.hypot(x / 46, (z + 24) / 29);
  const islD = (x, z) => Math.hypot(x - 12, z + 6) / 4.6;
  function alto(x, z) {
    const d = lagoD(x, z);
    let h = -2.2 + 3.1 * ss(.95, 1.08, d);                                   // fondo y orilla
    h += ss(1.08, 2.4, d) * (2 + 16 * Math.pow(fbm(x * .022 + 3, z * .022 - 1, 4), 1.6)) * (1 - .85 * ss(12, 30, z));   // colinas detrás de la orilla (bajas delante)
    h += (fbm(x * .3, z * .3, 3) - .5) * .35 * ss(.97, 1.2, d);               // grano del suelo
    const e = islD(x, z); h = Math.max(h, 1.25 * ss(1.05, .62, e) - 1.4 * ss(.9, 1.4, e) + (fbm(x * .8, z * .8, 2) - .5) * .25 * ss(.55, .9, e));
    return h;
  }
  /* ---------- el puente de media luna ---------- */
  const PZ0 = 6.4, PZ1 = -1.1, PZC = (PZ0 + PZ1) / 2, PR = 5.3, PCY = 2.05 - 5.3, PX = 12, PW = 1.25;
  const arco = z => PCY + Math.sqrt(Math.max(0, PR * PR - (z - PZC) * (z - PZC)));   // canto superior (extradós)
  const intra = z => { const r = 3.4, q = r * r - (z - PZC) * (z - PZC); return q > 0 ? Math.max(-.6, 1.5 - r + Math.sqrt(q)) : -.6; };   // el ojo del puente: con su reflejo, un círculo
  const cubierta = z => arco(z) + .14;
  function puente() {
    const B = malla(), piedra = (p) => mixc([.6, .58, .55], [.42, .41, .4], fbm(p[0] * 1.7 + p[1], p[2] * 1.7, 3));
    const N = 26, zs = []; for (let i = 0; i <= N; i++) zs.push(PZ0 + (PZ1 - PZ0) * i / N);
    for (const sx of [-1, 1]) {                                          // las dos caras laterales, del canto al intradós
      const x = PX + sx * PW;
      B.tira([zs.map(z => [x, arco(z), z]), zs.map(z => [x, intra(z), z])], { c: piedra });
    }
    B.tira([zs.map(z => [PX - PW, intra(z), z]), zs.map(z => [PX + PW, intra(z), z])], { c: piedra });   // bóveda
    for (let i = 0; i < N; i++) {                                         // losas de la cubierta, cada una inclinada
      const za = zs[i], zb = zs[i + 1], ya = cubierta(za), yb = cubierta(zb), zm = (za + zb) / 2, ym = (ya + yb) / 2;
      const ang = Math.atan2(yb - ya, zb - za), len = Math.hypot(yb - ya, zb - za);
      B.caja(PW * 2 + .14, .16, len * 1.02, { m: M4.trs([PX, ym - .08, zm], Q.euler(-ang, 0, 0), [1, 1, 1]), c: mixc([.66, .64, .6], [.5, .48, .46], (i % 3) / 3) });
    }
    for (const sx of [-1, 1]) {                                          // pretil: postes y pasamanos
      const x = PX + sx * (PW - .05);
      for (let i = 0; i <= N; i += 3) { const z = zs[i]; B.caja(.16, .62, .16, { m: M4.trs([x, cubierta(z) + .31, z], Q.id(), [1, 1, 1]), c: [.5, .48, .45] }); }
      B.tubo(zs.map(z => [x, cubierta(z) + .58, z]), .055, { seg: 5, c: [.48, .46, .44] });
    }
    return B.listo({ plano: true, semilla: 11, azar: .08 });
  }
  /* ---------- el pabellón: plataforma, columnas almagre, tejado de cuatro aguas con aleros alzados ---------- */
  const PAB = [12, 1.25, -6.3];
  function pabellon() {
    const B = malla(), [cx, cy, cz] = PAB, lac = [.62, .17, .11], tej = [.2, .2, .23], mad = [.36, .27, .2];
    B.caja(5.4, .32, 5.4, { base: true, m: M4.trs([cx, cy, cz], Q.id(), [1, 1, 1]), c: [.55, .53, .5] });
    B.caja(5.0, .1, 5.0, { base: true, m: M4.trs([cx, cy + .32, cz], Q.id(), [1, 1, 1]), c: mad });
    for (let s = 0; s < 3; s++) B.caja(2.0, .22, .55, { base: true, m: M4.trs([cx, cy - .2 * (s + 1) + .1, cz + 2.9 + s * .5], Q.id(), [1, 1, 1]), c: [.55, .53, .5] });
    const y0 = cy + .42, hC = 2.5;
    for (const [dx, dz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) B.cil(.13, .12, hC, { seg: 10, m: M4.trs([cx + dx, y0, cz + dz], Q.id(), [1, 1, 1]), c: lac });
    for (const dz of [-2, 2]) B.caja(4.4, .22, .22, { m: M4.trs([cx, y0 + hC - .15, cz + dz], Q.id(), [1, 1, 1]), c: lac });
    for (const dx of [-2, 2]) B.caja(.22, .22, 4.4, { m: M4.trs([cx + dx, y0 + hC - .15, cz], Q.id(), [1, 1, 1]), c: lac });
    for (const dx of [-2, 2]) B.caja(.1, .55, 4.0, { base: true, m: M4.trs([cx + dx, y0, cz], Q.id(), [1, 1, 1]), c: mad });   // barandas laterales
    /* tejado: torno cuadrado (esquina) con las puntas que se levantan (alza) */
    const sq = u => 1 / Math.max(Math.abs(Math.cos(u)), Math.abs(Math.sin(u)));
    const alza = (u, k) => Math.pow(1 - k, 2) * .4 * Math.pow(Math.abs(Math.sin(2 * u)), 4);
    const yr = y0 + hC;
    B.torno([[3.35, -.05], [2.75, .28], [1.6, .95], [.5, 1.55], [.05, 1.75], [0, 1.78]], { seg: 32, esquina: sq, alza, m: M4.trs([cx, yr, cz], Q.id(), [1, 1, 1]), c: (p) => mixc(tej, [.1, .1, .12], .5 * fbm(p[0] * 3, p[2] * 3, 2)) });
    B.torno([[0, -.02], [3.3, -.08]], { seg: 32, esquina: sq, alza, m: M4.trs([cx, yr, cz], Q.id(), [1, 1, 1]), c: [.3, .22, .17] });   // el cielo raso
    B.cil(.06, .05, .5, { m: M4.trs([cx, yr + 1.75, cz], Q.id(), [1, 1, 1]), c: [.25, .22, .2] });
    return B.listo({ plano: true, semilla: 21, azar: .05 });
  }
  /* ---------- pinos (instancias), rocas, juncos ---------- */
  function pino() {
    const B = malla(), tr = [.27, .21, .17];
    B.cil(.12, .07, 2.2, { seg: 6, c: tr });
    const capas = [[1.35, .8, 1.5], [1.1, 1.8, 1.4], [.85, 2.8, 1.25], [.55, 3.7, 1.05], [.3, 4.5, .8]];
    capas.forEach(([r, y, h], i) => B.torno([[0, y - .05], [r, y], [r * .55, y + h * .45], [0, y + h]], { seg: 7, ang0: i * .9,
      c: (p) => mixc([.2, .29, .24], [.11, .16, .14], ss(0, 1, (p[1] - y) / h * .3 + .5 * fbm(p[0] * 2 + i, p[2] * 2, 2))) }));
    return B.listo({ plano: true, semilla: 31, azar: .1 });
  }
  function piedra(s) { return malla().roca(1, s, { seg: 8, c: (p) => mixc([.58, .56, .52], [.38, .37, .36], fbm(p[0] * 2, p[2] * 2 + p[1], 3)) }).listo({ plano: true, semilla: s, azar: .1 }); }
  function junco() {
    const B = malla();
    for (let i = 0; i < 7; i++) { const a = i * 2.4, r = .08 + .05 * (i % 3), h = .7 + .35 * ((i * 7) % 5) / 5;
      B.tubo([[Math.cos(a) * r * .3, 0, Math.sin(a) * r * .3], [Math.cos(a) * r, h * .6, Math.sin(a) * r], [Math.cos(a) * r * 1.6, h, Math.sin(a) * r * 1.6]], [.025, .018, .006], { seg: 3, c: [.33, .38, .26] }); }
    return B.listo({ plano: true, semilla: 41 });
  }
  /* ---------- montañas: tres cordilleras que se van borrando ---------- */
  function cordillera(zc, ancho, fondo, alt, semilla, n) {
    const R = rng(semilla), ox = R() * 100, oz = R() * 100;
    const ridge = (x, z) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { const v = 1 - Math.abs(T3D.noise2(x * f + ox, z * f + oz) * 2 - 1); s += a * v * v; a *= .5; f *= 2.1; } return s; };
    const h = (x, z) => { const k = Math.exp(-Math.pow((z - zc) / (fondo * .32), 2)); return (alt * .25 + alt * ridge(x * .012, z * .018)) * k - 8; };
    return malla().terreno(ancho, fondo, n, h, { z: zc, c: (p, nn) => mixc([.42, .44, .47], [.24, .26, .3], ss(.4, .95, nn[1]) * .5 + ss(0, alt * .7, p[1]) * .5) }).listo({ plano: false });
  }

  function construir() {
    const esc = T3D.escena({ sombra: { centro: [6, 0, -6], radio: 34 } });
    const add = n => (esc.raiz.hijos.push(n), n);
    /* suelo: rejilla cerca (fina) y lejos (gruesa) */
    const colSuelo = (p, nn) => { const pasto = mixc([.44, .47, .36], [.3, .34, .27], fbm(p[0] * .15, p[2] * .15, 3)), roca = [.5, .49, .47], arena = [.62, .6, .54];
      let c = mixc(roca, pasto, ss(.6, .85, nn[1])); c = mixc(arena, c, ss(.05, .5, p[1])); return mixc(c, [.25, .25, .27], ss(-.2, -1.5, p[1])); };
    add(nodo({ nombre: 'suelo', geo: malla().terreno(130, 110, 150, alto, { z: -18, c: colSuelo }).listo(), mat: mat({ tinta: .9 }) }));
    add(nodo({ nombre: 'agua', geo: malla().terreno(700, 500, 1, () => 0, { z: -60, c: [.38, .42, .44] }).listo(), mat: mat({ agua: 1, tinta: .4, sombra: 0 }) }));
    add(nodo({ nombre: 'colinas', geo: malla().terreno(420, 220, 90, (x, z) => Math.abs(x) < 64 && z > -72 ? -3 : alto(x, z) + 2, { z: -80, c: colSuelo }).listo(), mat: mat({ tinta: .7, sombra: 0 }) }));
    add(nodo({ nombre: 'montes1', geo: cordillera(-135, 520, 90, 70, 3, 110), mat: mat({ tinta: .8, sombra: 0 }) }));
    add(nodo({ nombre: 'montes2', geo: cordillera(-215, 760, 120, 120, 7, 110), mat: mat({ tinta: .6, sombra: 0 }) }));
    add(nodo({ nombre: 'montes3', geo: cordillera(-330, 1100, 170, 190, 11, 100), mat: mat({ tinta: .45, sombra: 0 }) }));
    add(nodo({ nombre: 'puente', geo: puente(), mat: mat({ tinta: 1 }) }));
    add(nodo({ nombre: 'pabellón', geo: pabellon(), mat: mat({ tinta: 1, brillo: .2 }) }));
    /* el farol: cuelga del alero delantero, se mece un poco y se enciende con el atardecer */
    const farol = add(nodo({ nombre: 'farol', geo: malla().esfera([.2, .27, .2], { seg: 12, c: [.95, .3, .16] }).cil(.13, .13, .05, { m: M4.trs([0, .26, 0], Q.id(), [1, 1, 1]), c: [.15, .12, .1] })
      .cil(.13, .13, .05, { m: M4.trs([0, -.31, 0], Q.id(), [1, 1, 1]), c: [.15, .12, .1] }).cil(.008, .008, .55, { m: M4.trs([0, .3, 0], Q.id(), [1, 1, 1]), c: [.1, .1, .1] }).listo(),
      mat: mat({ tinta: .9, emis: .2, doble: 1 }), luz: { c: [1.6, .55, .25], r: 3.5 } }));
    farol.anima = (t, n) => { const L = luzDe(t); n.mat.emis = .15 + .85 * L.farol; n.luz.c = [2.4 * L.farol, .8 * L.farol, .32 * L.farol];
      n.p = [PAB[0] + .9, PAB[1] + .42 + 2.5 - .62, PAB[2] + 2.0]; n.q = Q.euler(.05 * Math.sin(t * 1.1), 0, .06 * Math.sin(t * .8 + 1)); };
    /* pinos: fuera del agua, lejos del camino y del pabellón */
    const R = rng(5), P = [], ROC = [], JUN = [];
    const cercaDe = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], k = T3D.cl(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - a[0] - dx * k, z - a[1] - dz * k); };
  const lejosDeRuta = (x, z) => RUTA.pts.every(p => Math.hypot(p[0] - x, p[2] - z) > 2.6);
    for (let k = 0; k < 2600 && P.length < 420; k++) {
      const x = (R() - .5) * 240, z = 34 - R() * 120, d = lagoD(x, z), e = islD(x, z);
      if (d < 1.1 && e > .85) continue; if (e < .85 && (e < .55 || R() < .7)) continue;
      if (!lejosDeRuta(x, z)) continue; if (Math.abs(x - 12) < 2.5 && z > -2 && z < 9) continue;
      if (z > 14 && Math.abs(x) < 22 && R() < .8) continue;                // que el primer plano respire
      if (cercaDe(x, z, [-36, 38], [-20, 24]) < 8) continue;                // el travelling del primer plano pasa por aquí
      const y = alto(x, z); if (y < .15) continue;
      const s = .75 + R() * .7 + (d > 1.6 ? .4 : 0);
      P.push(M4.trs([x, y - .1, z], Q.euler((R() - .5) * .08, R() * 6.28, (R() - .5) * .08), [s, s * (.9 + R() * .35), s]));
    }
    for (let k = 0; k < 400 && ROC.length < 70; k++) {
      const x = (R() - .5) * 120, z = 20 - R() * 70, d = lagoD(x, z); if (d < .98 || d > 1.25) continue; if (!lejosDeRuta(x, z)) continue;
      const s = .3 + R() * R() * 1.6; ROC.push(M4.trs([x, alto(x, z) - .15 * s, z], Q.euler(R() * .3, R() * 6.28, R() * .3), [s, s * (.6 + R() * .5), s]));
    }
    for (let k = 0; k < 900 && JUN.length < 160; k++) {
      const x = (R() - .5) * 100, z = 14 - R() * 60, d = lagoD(x, z); if (d < .955 || d > 1.03) continue;
      if (cercaDe(x, z, [6.6, 5.4], [7, 2.2]) < 2.5) continue;           // nada delante de la cámara del puente
      const s = .8 + R() * .6; JUN.push(M4.trs([x, Math.max(-.05, alto(x, z)), z], Q.euler(0, R() * 6.28, 0), [s, s, s]));
    }
    const pack = L => { const a = new Float32Array(L.length * 16); L.forEach((m, i) => a.set(m, i * 16)); return a; };
    add(nodo({ nombre: 'pinos', geo: pino(), inst: pack(P), mat: mat({ tinta: 1, mece: .35 }) }));
    add(nodo({ nombre: 'rocas', geo: piedra(3), inst: pack(ROC), mat: mat({ tinta: 1 }) }));
    add(nodo({ nombre: 'juncos', geo: junco(), inst: pack(JUN), mat: mat({ tinta: .5, mece: 1.2 }) }));
    const islR = rng(9), isl = [];
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + islR(), r = 3.6 + islR() * .8, x = 12 + Math.cos(a) * r, z = -6.3 + Math.sin(a) * r; if (z > -1.8 && Math.abs(x - 12) < 2) continue;
      const s = .5 + islR() * .8; isl.push(M4.trs([x, alto(x, z) - .2, z], Q.euler(islR() * .4, islR() * 6, islR() * .3), [s, s * .7, s])); }
    add(nodo({ nombre: 'rocas islote', geo: piedra(8), inst: pack(isl), mat: mat({ tinta: 1 }) }));
    /* la figura */
    const fig = T3D.figura({});
    add(fig.nodo); fig.bufanda.forEach(add);
    /* pétalos que cruzan el aire alrededor de la cámara */
    esc.particulas.push(T3D.particulas(520, { semilla: 3, caja: [26, 12, 26], cae: .55, tam: .055, viento: .9, col: [.93, .78, .8], col2: [.99, .95, .92], cen: t => { const c = CAM(t), f = T3D.norm(T3D.sub(c.at, c.eye)); return T3D.add(c.eye, T3D.scl(f, 8)); } }));
    esc.ambiente = t => ambiente(t);
    return { esc, fig };
  }

  /* ---------- la ruta del caminante (orilla → puente → islote) y su horario ---------- */
  const rp = [[-2.5, 0, 10.2], [3.5, 0, 9.9], [8.2, 0, 9.0], [11.2, 0, 7.8]].map(([x, , z]) => [x, alto(x, z), z]);
  for (let i = 0; i <= 10; i++) { const z = 6.6 + (PZ1 - .1 - 6.6) * i / 10; rp.push([PX, Math.max(cubierta(z), alto(PX, z)), z]); }
  rp.push([12, .78, -1.9], [12, 1.17, -2.9], [12, 1.67, -3.8], [12, 1.67, -4.9]);
  const RUTA = T3D.ruta(rp);
  const VMAX = 1.25, T_ANDA = .6, T_PARA = 19.4;
  const TAB = (() => { const a = [0]; let d = 0; for (let i = 1; i <= 24 * 120; i++) { const t = i / 120; d += velo(t) / 120; a.push(d); } return a; })();
  function velo(t) { return VMAX * ss(T_ANDA, T_ANDA + 1.2, t) * (1 - ss(T_PARA - 1.6, T_PARA, t)); }
  /* distancia recorrida: tabla integrada en la carga (la película sigue siendo función de t) y escalada para que acabe al final de la ruta */
  const ESC_D = () => (RUTA.largo - .05) / TAB[TAB.length - 1];
  const dist = t => { const f = T3D.cl(t, 0, 24) * 120, i = Math.floor(f), k = f - i; return (TAB[i] + (TAB[Math.min(TAB.length - 1, i + 1)] - TAB[i]) * k) * ESC_D(); };
  function caminante(t) {
    const d = dist(t), e = RUTA.en(d), v = velo(t) * ESC_D();
    return { p: e.p, dir: e.dir, rumbo: Math.atan2(e.dir[0], e.dir[2]), fase: d / 1.36 * Math.PI * 2, vel: v, d };
  }

  /* ---------- la luz: de la tarde al anochecer ---------- */
  function luzDe(t) { const k = ss(2, 23, t); return { k, farol: ss(9, 19, t) }; }
  function ambiente(t) {
    const { k, farol } = luzDe(t);
    const el = (21 - 17.5 * k) * Math.PI / 180, az = -.3 - .12 * k;
    const sol = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
    const m = (a, b) => mixc(a, b, k);
    return {
      sol, solC: m([1.45, 1.32, 1.12], [1.35, .66, .36]), cielo: m([.63, .69, .76], [.36, .39, .52]), hor: m([.95, .9, .8], [.98, .66, .46]),
      suelo: m([.5, .48, .42], [.3, .27, .3]), niebla: { c: m([.92, .9, .86], [.74, .62, .58]), k: .0045 + .003 * k, a: .0031 + .0008 * k, h: 1 },
      tintaAz: m([.6, .66, .8], [.5, .5, .75]), disco: [.76, .2, .12], nubes: 1, papel: [.965, .935, .87], tintaC: [.07, .07, .09], farol,
    };
  }
  /* ---------- los planos ---------- */
  const sigue = t => { const c = caminante(t); return { p: c.p, dir: c.dir }; };
  const PLANOS = [
    { t0: 0, t1: 5, tipo: 'dolly', de: { eye: [-34, 13, 36], at: [-2, 7, -60] }, a: { eye: [-22, 9.5, 26], at: [2, 6, -60] }, fov: 48, curva: 'lineal' },
    { t0: 5, t1: 10, tipo: 'sigue', obj: sigue, atras: -1.2, lado: 4.2, alto: 1.0, delante: .2, mira: [0, 1.0, 0], fov0: 42, fov1: 36, mano: .06 },
    { t0: 10, t1: 15, tipo: 'fijo', eye: t => T3D.mix3([6.6, .38, 5.6], [7.0, .42, 2.4], T3D.ease((t - 10) / 5)),
      at: t => T3D.mix3(T3D.add(caminante(t).p, [0, 1.0, 0]), [12, 1.2, 2.2], .45), fov: 50, mano: .03 },
    { t0: 15, t1: 20, tipo: 'orbita', centro: [12, 2.6, -5.2], radio: 7.5, alto: 1.6, ang0: .95, ang1: -.35, fov: 42, curva: 'suave' },
    { t0: 20, t1: 24, tipo: 'grua', centro: [12, 2.4, -5.5], radio: 11, radio1: 26, ang: -.2, alto0: 2.0, alto1: 9, mira: [0, 2.5, -14], fov: 46, curva: 'sale' },
  ];
  const CAM = T3D.director(PLANOS);
  return { construir, caminante, ambiente, CAM, PLANOS, RUTA, alto, luzDe };
})();
