/* =====================================================================
   TINTA 3D · 05 · figura, rutas y caminar
   Un personaje sin rasgos (la decisión de la serie) hecho de piezas rígidas: túnica de torno, cabeza, sombrero de paja,
   brazos y piernas de dos tramos y una bufanda almagre que ondea. Ningún estado: la pose sale de (distancia, tiempo).
     const fig = T3D.figura({ ropa, piel, sombrero, bufanda });
     esc.raiz.hijos.push(fig.nodo, ...fig.bufanda);
     fig.pon({ p, rumbo, fase, vel, t });        // fase: ciclo del paso en radianes (2 pasos por vuelta)
   Rutas: T3D.ruta(puntos) → { largo, en(d) → { p, dir } } con Catmull-Rom y tabla de longitud de arco.
   ===================================================================== */
(function (T) {
  const { M4, Q } = T;
  /* ---------- rutas ---------- */
  T.ruta = function (pts, n = 400) {
    const cr = (a, b, c, d, u) => { const u2 = u * u, u3 = u2 * u;
      return [0, 1, 2].map(k => .5 * (2 * b[k] + (-a[k] + c[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u2 + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * u3)); };
    const S = [], m = pts.length - 1;
    for (let i = 0; i <= n; i++) { const f = i / n * m, j = Math.min(m - 1, Math.floor(f)), u = f - j;
      S.push(cr(pts[Math.max(0, j - 1)], pts[j], pts[j + 1], pts[Math.min(m, j + 2)], u)); }
    const D = [0]; for (let i = 1; i <= n; i++) D.push(D[i - 1] + T.len(T.sub(S[i], S[i - 1])));
    const largo = D[n];
    return { largo, pts: S, en(d) {
      d = T.cl(d, 0, largo); let lo = 0, hi = n; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (D[mid] <= d) lo = mid; else hi = mid; }
      const k = (d - D[lo]) / Math.max(1e-6, D[hi] - D[lo]);
      return { p: T.mix3(S[lo], S[hi], k), dir: T.norm(T.sub(S[hi], S[lo])) }; } };
  };

  /* ---------- la figura ---------- */
  T.figura = function (o = {}) {
    const ropa = o.ropa || [.24, .26, .31], piel = o.piel || [.86, .8, .7], paja = o.sombrero || [.8, .7, .46], roja = o.bufanda || [.72, .19, .12], calza = o.calza || [.17, .17, .19];
    const parte = (geo, color, extra) => T.nodo({ geo, mat: T.mat(Object.assign({ color: [1, 1, 1], tinta: 1 }, extra || {})), _c: color });
    const G1 = () => T.malla();
    /* túnica: un torno con bajo acampanado y hombros */
    const tunica = G1().torno([[0, -.47], [.28, -.47], [.25, -.25], [.2, .05], [.215, .36], [.16, .5], [.065, .57], [0, .58]],
      { seg: 14, c: (p) => p[1] < -.43 ? T.mixc(ropa, [0, 0, 0], .25) : ropa }).caja(.44, .05, .2, { m: M4.trs([0, -.05, 0], Q.id(), [1, 1, 1]), c: T.mixc(ropa, [.1, .08, .06], .5) }).listo({ semilla: 3, azar: .03 });
    const cabeza = G1().esfera([.11, .135, .115], { seg: 14, c: piel }).listo({ semilla: 4, azar: .02 });
    /* sombrero cónico de paja (kasa): cono por fuera y por dentro, con ala */
    const sombrero = G1().torno([[.43, 0], [.36, .03], [.0, .2]], { seg: 22, c: (p) => T.mixc(paja, [.4, .3, .15], .3 * T.noise2(Math.atan2(p[2], p[0]) * 9, p[1] * 30)) })
      .torno([[0, .17], [.42, -.005]], { seg: 22, c: T.mixc(paja, [0, 0, 0], .35) }).listo({ semilla: 5, azar: .04 });
    const brazo = G1().cil(.075, .065, .3, { seg: 8, c: ropa, m: M4.trs([0, -.3, 0], Q.id(), [1, 1, 1]) }).listo({ semilla: 6 });
    const antebrazo = G1().cil(.065, .085, .27, { seg: 8, c: ropa, m: M4.trs([0, -.27, 0], Q.id(), [1, 1, 1]) })
      .esfera(.045, { seg: 8, c: piel, m: M4.trs([0, -.31, 0], Q.id(), [1, 1, 1]) }).listo({ semilla: 7 });
    const muslo = G1().cil(.075, .065, .44, { seg: 8, c: calza, m: M4.trs([0, -.44, 0], Q.id(), [1, 1, 1]) }).listo({ semilla: 8 });
    const pierna = G1().cil(.06, .05, .42, { seg: 8, c: calza, m: M4.trs([0, -.42, 0], Q.id(), [1, 1, 1]) })
      .caja(.1, .07, .24, { m: M4.trs([0, -.45, .05], Q.id(), [1, 1, 1]), c: T.mixc(calza, [.35, .25, .15], .4) }).listo({ semilla: 9 });

    const N = (geo, p, extra) => T.nodo({ geo, p: p || [0, 0, 0], mat: T.mat(Object.assign({ tinta: 1 }, extra || {})) });
    const raiz = T.nodo({ nombre: 'figura' });
    const pelvis = T.nodo({ p: [0, .92, 0] });
    const torso = N(tunica, [0, .05, 0]);
    const cab = N(cabeza, [0, .7, 0]);
    const som = N(sombrero, [0, .07, 0]);
    const bI = N(brazo, [-.2, .43, 0]), bD = N(brazo, [.2, .43, 0]);
    const aI = N(antebrazo, [0, -.3, 0]), aD = N(antebrazo, [0, -.3, 0]);
    const mI = N(muslo, [-.1, 0, 0]), mD = N(muslo, [.1, 0, 0]);
    const pI = N(pierna, [0, -.44, 0]), pD = N(pierna, [0, -.44, 0]);
    raiz.hijos.push(pelvis); pelvis.hijos.push(torso, mI, mD); torso.hijos.push(cab, bI, bD); cab.hijos.push(som);
    bI.hijos.push(aI); bD.hijos.push(aD); mI.hijos.push(pI); mD.hijos.push(pD);

    /* bufanda: cinta de segmentos en coordenadas del mundo, cada uno mira al siguiente */
    const NS = o.segmentos || 9, LS = .1;
    const cinta = G1().caja(.1, .022, 1, { m: M4.trs([0, 0, -.5], Q.id(), [1, 1, 1]), c: roja }).listo({ plano: true });
    const bufanda = []; for (let i = 0; i < NS; i++) bufanda.push(T.nodo({ geo: cinta, mat: T.mat({ tinta: .8, doble: 1 }) }));
    const nudo = N(G1().torno([[.0, -.07], [.12, -.06], [.13, .0], [.09, .05], [0, .06]], { seg: 12, c: roja }).listo(), [0, .55, 0]);
    torso.hijos.push(nudo);

    function pon(e) {
      const ph = e.fase || 0, v = e.vel ?? 1, t = e.t || 0, A = T.cl(v / 1.2, 0, 1);       // A: cuánto camina (0 = quieto)
      raiz.p = e.p; raiz.q = Q.euler(0, e.rumbo || 0, 0);
      const resp = Math.sin(t * 1.7) * .006;
      pelvis.p = [0, .92 - .028 * A * (1 - Math.cos(2 * ph)) * .5 + resp, 0];
      pelvis.q = Q.euler(0, .06 * A * Math.sin(ph), .025 * A * Math.sin(ph));
      torso.q = Q.euler(.06 * A + (e.inclina || 0), -.1 * A * Math.sin(ph), 0);
      cab.q = Q.euler(-.04 + (e.mira || 0), (e.giraCabeza || 0) + .04 * Math.sin(t * .6), 0);
      const pie = s => { const sw = Math.sin(ph + s), cw = Math.cos(ph + s);
        return { muslo: Q.euler(-.42 * A * sw, 0, 0), pierna: Q.euler(A * (.15 + .8 * Math.max(0, cw) ** 1.4), 0, 0) }; };
      const L = pie(0), Rr = pie(Math.PI);
      mI.q = L.muslo; pI.q = L.pierna; mD.q = Rr.muslo; pD.q = Rr.pierna;
      bI.q = Q.euler(.32 * A * Math.sin(ph) + .05, 0, -.08); aI.q = Q.euler(-.25 - .2 * A * Math.max(0, Math.sin(ph)), 0, 0);
      bD.q = Q.euler(-.32 * A * Math.sin(ph) + .05, 0, .08); aD.q = Q.euler(-.25 - .2 * A * Math.max(0, -Math.sin(ph)), 0, 0);
      /* la bufanda sale del cuello hacia atrás; con viento y velocidad se levanta, quieta cuelga */
      const yaw = e.rumbo || 0, fw = [Math.sin(yaw), 0, Math.cos(yaw)], rt = [Math.cos(yaw), 0, -Math.sin(yaw)];
      const viento = e.viento || [0, 0, 0];
      let prev = T.add(e.p, T.add(T.scl(fw, -.1), [0, .92 + .05 + .55, 0]));
      for (let i = 0; i < NS; i++) {
        const k = i / NS, fl = Math.sin(t * 7.5 - i * .9) * (.25 + .6 * A) * k, fl2 = Math.cos(t * 5.3 - i * .7) * .3 * k;
        const d = T.norm(T.add(T.add(T.scl(fw, -(.35 + .6 * A) * (1 - .3 * k)), [0, -(1.2 - .55 * A) - .5 * k + .45 * fl2, 0]), T.add(T.scl(rt, fl + .12), viento)));
        const nx = T.add(prev, T.scl(d, LS));
        const s = bufanda[i]; s.p = nx; s.q = Q.lookDir(T.sub(nx, prev)); s.s = [1 - k * .25, 1, LS * 1.15];
        prev = nx;
      }
    }
    return { nodo: raiz, bufanda, pon, partes: { pelvis, torso, cab, som, bI, bD, aI, aD, mI, mD, pI, pD } };
  };
})(T3D);
