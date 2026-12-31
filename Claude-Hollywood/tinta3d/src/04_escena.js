/* =====================================================================
   TINTA 3D · 04 · escena y render
   Un árbol de nodos (posición, giro en cuaternión, escala, hijos), cada uno con su malla y su material.
   Todo es función del tiempo: un nodo puede traer anima(t, nodo) y la escena entera se recoloca en cada cuadro,
   así que saltar a cualquier segundo (?t=, __seek, video.py) da siempre la misma imagen.

     const esc = T3D.escena({ ambiente: t => ({...}), sombra: { centro, radio } });
     const n = T3D.nodo({ geo, mat: T3D.mat({ color, tinta, emis }), p, q, s, inst, anima, luz });
     esc.raiz.hijos.push(n);
     const lienzo = T3D.render(esc, cam, t, { w, h, estilo: 'tinta' });   // → el canvas WebGL, para pegarlo en el 2D

   Un nodo con luz = { c, r } es un farol: su posición en el mundo ilumina la escena (hasta 6).
   Un nodo con huesos (Float32Array de 16 × n, hasta 32) es una malla con piel: se dibuja con los programas PIEL.
   ===================================================================== */
(function (T) {
  const { M4, Q, G } = T;
  T.mat = o => Object.assign({ color: [1, 1, 1], tinta: 1, emis: 0, brillo: 0, doble: 1, mece: 0, agua: 0, sombra: 1 }, o || {});
  T.nodo = o => Object.assign({ nombre: '', p: [0, 0, 0], q: [0, 0, 0, 1], s: [1, 1, 1], hijos: [], vis: true, mat: null, geo: null, inst: null, M: null }, o || {});
  T.escena = o => Object.assign({ raiz: T.nodo({ nombre: 'raíz' }), particulas: [], sombra: { centro: [0, 0, 0], radio: 40 } }, o || {});

  /* ---------- partículas: un cuadro por partícula, con su semilla en el atributo 3 ---------- */
  T.particulas = function (n, o) {
    const p = new Float32Array(n * 12), x = new Float32Array(n * 16), z = new Float32Array(n * 12), idx = new Uint16Array(n * 6), r = T.rng(o.semilla || 7);
    const E = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < n; i++) { const s = [r(), r(), r(), r() * 100];
      for (let k = 0; k < 4; k++) { p.set([E[k][0], E[k][1], 0], i * 12 + k * 3); x.set(s, i * 16 + k * 4); }
      idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6); }
    return Object.assign({ geo: { p, n: z, c: z, x, xs: 4, i: idx, tris: n * 2 }, M: null, cae: 1, tam: .05, viento: 0, col: [1, 1, 1], col2: [1, 1, 1], caja: [20, 10, 20], cen: [0, 5, 0] }, o);
  };

  /* ---------- estilos a uniformes (con uSplit cada cuadrante usa el suyo) ---------- */
  function estilos(nombres) {
    const pack = k => { const a = new Float32Array(16); nombres.forEach((n, i) => a.set((T.ESTILOS[n] || T.ESTILOS.tinta)[k], i * 4)); return { v4: a }; };
    return { uEA: pack('A'), uEB: pack('B'), uEC: pack('C'), uED: pack('D') };
  }

  /* ---------- recorrer el árbol: anima, matrices del mundo, lista de dibujo y faroles ---------- */
  function recorre(esc, t) {
    const L = [], luces = [];
    (function go(n, padre) {
      if (n.anima) n.anima(t, n);
      if (!n.vis) return;
      n.W = M4.mul(padre, M4.trs(n.p, n.q, n.s));
      if (n.geo && n.mat) L.push(n);
      if (n.luz) luces.push({ p: M4.pos(n.W), c: n.luz.c, r: n.luz.r || 3 });
      for (const h of n.hijos) go(h, n.W);
    })(esc.raiz, M4.ident());
    return { L, luces };
  }

  const R = { k: '' };     // destinos de render, se rehacen si cambia el tamaño
  function destinos(w, h, ss, conRefl) {
    const k = w + 'x' + h + 's' + ss;
    if (R.k === k) return;
    T.fboLibera(R.g); T.fboLibera(R.r); T.fboLibera(R.s);
    R.g = T.fbo(w, h, 2); R.r = conRefl ? T.fbo(Math.max(2, w >> 1), Math.max(2, h >> 1), 2) : null; R.s = T.fbo(ss, ss, 0);
    if (!R.nada) R.nada = T.tex(1, 1);
    R.k = k;
  }

  const progs = () => ({
    esc: T.prog('esc', T.SH.VS(''), T.SH.FS('')), escI: T.prog('escI', T.SH.VS('#define INST'), T.SH.FS('#define INST')),
    som: T.prog('som', T.SH.VS(''), T.SH.FS_SOMBRA), somI: T.prog('somI', T.SH.VS('#define INST'), T.SH.FS_SOMBRA),
    cielo: T.prog('cielo', T.SH.VS_PANT, T.SH.FS_CIELO), part: T.prog('part', T.SH.VS_PART, T.SH.FS_PART),
    tinta: T.prog('tinta', T.SH.VS_PANT, T.SH.FS_TINTA),
    escP: T.prog('escP', T.SH.VS('#define PIEL'), T.SH.FS('#define PIEL')), somP: T.prog('somP', T.SH.VS('#define PIEL'), T.SH.FS_SOMBRA),
  });
  /* qué programa toca a cada nodo: con instancias, con piel (huesos) o normal; los huesos van como lista de mat4 */
  const progDe = (P, n, sombra) => n.huesos ? (sombra ? P.somP : P.escP) : n.inst ? (sombra ? P.somI : P.escI) : (sombra ? P.som : P.esc);
  const huesosU = n => n.huesos ? { uHueso: { m4: n.huesos } } : {};
  const malla = n => n.M || (n.M = T.subir(n.geo, n.inst));
  const matU = m => ({ uColor: m.color, uTinta: m.tinta, uEmis: m.emis, uBrillo: m.brillo, uDoble: m.doble, uMece: m.mece, uAgua: m.agua });

  /* cámara: { eye, at, fov, roll, near, far } → matrices */
  T.camara = function (c, asp) {
    const f = T.norm(T.sub(c.at, c.eye));
    let up = [0, 1, 0];
    if (c.roll) { const r = T.norm(T.cross(f, up)), u = T.cross(r, f), a = c.roll; up = T.add(T.scl(u, Math.cos(a)), T.scl(r, Math.sin(a))); }
    const V = M4.look(c.eye, c.at, up), P = M4.persp(c.fov || 45, asp, c.near || .1, c.far || 400);
    return { V, P, VP: M4.mul(P, V), eye: c.eye, near: c.near || .1, far: c.far || 400, right: [V[0], V[4], V[8]], up: [V[1], V[5], V[9]] };
  };

  /* ---------- el cuadro ---------- */
  T.render = function (esc, cam, t, o = {}) {
    if (!T.gpuOk()) return null;
    const g = G.g, w = Math.max(2, Math.round(o.w || 960)), h = Math.max(2, Math.round(o.h || 540));
    if (G.c.width !== w || G.c.height !== h) { G.c.width = w; G.c.height = h; }
    G.w = w; G.h = h; G.stats.draws = 0; G.stats.tris = 0;
    const P = progs(), amb = typeof esc.ambiente === 'function' ? esc.ambiente(t) : esc.ambiente;
    const { L, luces } = recorre(esc, t);
    const aguas = L.filter(n => n.mat.agua), solidos = L.filter(n => !n.mat.agua);
    const conRefl = o.reflejo !== false && aguas.length > 0;
    const SS = o.sombraTam || 2048;
    destinos(w, h, SS, conRefl);
    const C = T.camara(cam, w / h);
    const nom = Array.isArray(o.estilo) ? o.estilo : [o.estilo || 'tinta', o.estilo || 'tinta', o.estilo || 'tinta', o.estilo || 'tinta'];
    const E = Object.assign(estilos(nom), { uSplit: o.split ? 1 : 0 });

    /* faroles: los más cercanos a la cámara */
    luces.sort((a, b) => T.len(T.sub(a.p, C.eye)) - T.len(T.sub(b.p, C.eye)));
    const LP = new Float32Array(18), LC = new Float32Array(18), LR = new Float32Array(6), nl = Math.min(6, luces.length);
    for (let i = 0; i < nl; i++) { LP.set(luces[i].p, i * 3); LC.set(luces[i].c, i * 3); LR[i] = luces[i].r; }

    /* 1 · SOMBRA: ortográfica desde el sol, ajustada a la esfera que importa */
    const sun = T.norm(amb.sol), sc = esc.sombra, rad = sc.radio;
    const conSol = amb.solInt === undefined ? 1 : amb.solInt;
    const LV = M4.look(T.add(sc.centro, T.scl(sun, rad * 2)), sc.centro, Math.abs(sun[1]) > .98 ? [0, 0, 1] : [0, 1, 0]);
    const shM = M4.mul(M4.ortho(-rad, rad, -rad, rad, .1, rad * 4), LV);
    T.destino(R.s); g.enable(g.DEPTH_TEST); g.depthMask(true); g.disable(g.CULL_FACE); g.clear(g.DEPTH_BUFFER_BIT);
    if (conSol > 0) {
      g.enable(g.POLYGON_OFFSET_FILL); g.polygonOffset(2, 4);
      for (const n of solidos) { if (!n.mat.sombra) continue; const pr = progDe(P, n, true);
        T.use(pr, Object.assign({ uVP: shM, uM: n.W, uT: t, uMece: n.mat.mece }, huesosU(n))); T.dibuja(malla(n)); }
      g.disable(g.POLYGON_OFFSET_FILL);
    }

    const base = Object.assign({
      uCam: C.eye, uSun: sun, uSunC: T.scl(amb.solC, conSol), uSky: amb.cielo, uGnd: amb.suelo, uTintaAz: amb.tintaAz || [.55, .6, .75],
      uFogC: amb.niebla.c, uFogK: amb.niebla.k, uFogA: amb.niebla.a || 0, uFogH: amb.niebla.h, uT: t, uSol: conSol > 0 ? 1 : 0,
      uShM: shM, uShT: { tex: R.s.dep, u: 3 }, uShTx: 1 / SS, uLP: LP, uLC: LC, uLR: { f: LR }, uNL: nl,
    }, E);
    const cieloU = (VP, eye, res) => Object.assign({ uIVP: M4.inv(VP), uCam: eye, uSun: sun, uSunC: T.scl(amb.solC, conSol), uSky: amb.cielo, uHor: amb.hor,
      uFogC: amb.niebla.c, uDisco: amb.disco || [.7, .18, .12], uT: t, uNubes: amb.nubes ?? 1, uSol: amb.discoVis ?? (conSol > 0 ? 1 : 0), uRes: res }, E);
    const pinta = (lista, VP, V, eye, res, clip, refl) => {
      for (const n of lista) { const pr = progDe(P, n, false);
        T.use(pr, Object.assign({}, base, matU(n.mat), huesosU(n), { uVP: VP, uV: V, uCam: eye, uM: n.W, uRes: res, uClip: clip, uRefl: refl, uConRefl: refl.tex === R.nada ? 0 : 1 }));
        T.dibuja(malla(n)); }
    };
    const sinClip = [0, 0, 0, 1], nada = { tex: R.nada, u: 4 };

    /* 2a · REFLEJO del agua: la cámara espejada por el plano, recortando lo que queda bajo el agua */
    let refl = nada;
    if (conRefl) {
      const hy = aguas[0].W[13], Mr = M4.ident(); Mr[5] = -1; Mr[13] = 2 * hy;
      const VPr = M4.mul(C.VP, Mr), eyeR = [C.eye[0], 2 * hy - C.eye[1], C.eye[2]], res = [R.r.w, R.r.h];
      T.destino(R.r); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.disable(g.DEPTH_TEST); g.depthMask(false); T.use(P.cielo, cieloU(VPr, eyeR, res)); T.pantalla();
      g.enable(g.DEPTH_TEST); g.depthMask(true);
      pinta(solidos, VPr, C.V, eyeR, res, [0, 1, 0, -hy + .02], nada);
      refl = { tex: R.r.col[0], u: 4 };
    }

    /* 2b · ESCENA al G-búfer: cielo, sólidos, agua, partículas */
    const res = [w, h];
    T.destino(R.g); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.disable(g.DEPTH_TEST); g.depthMask(false); T.use(P.cielo, cieloU(C.VP, C.eye, res)); T.pantalla();
    g.enable(g.DEPTH_TEST); g.depthMask(true);
    pinta(solidos, C.VP, C.V, C.eye, res, sinClip, nada);
    pinta(aguas, C.VP, C.V, C.eye, res, sinClip, refl);
    if (esc.particulas.length) {
      g.depthMask(false);
      for (const pa of esc.particulas) { if (pa.vis === false) continue; const cen = typeof pa.cen === 'function' ? pa.cen(t) : pa.cen;
        T.use(P.part, { uVP: C.VP, uCen: cen, uCaja: pa.caja, uCamR: C.right, uCamU: C.up, uT: t, uCae: pa.cae, uTam: pa.tam, uViento: pa.viento,
          uCol: pa.col, uCol2: pa.col2, uCam: C.eye, uFogC: amb.niebla.c, uFogK: amb.niebla.k * .6 });
        if (!pa.M) pa.M = T.subir(pa.geo); T.dibuja(pa.M); }
      g.depthMask(true);
    }

    /* 3 · TINTA al lienzo */
    T.destino(null); g.disable(g.DEPTH_TEST);
    T.use(P.tinta, Object.assign({
      uC: { tex: R.g.col[0], u: 0 }, uN: { tex: R.g.col[1], u: 1 }, uD: { tex: R.g.dep, u: 2 }, uNear: C.near, uFar: C.far, uT: t,
      uFoco: o.foco || 10, uApert: o.apert || 0, uFade: o.fade || 0, uFadeC: o.fadeC || [0, 0, 0], uVig: o.vig ?? .5,
      uTintaC: amb.tintaC || [.07, .07, .09], uPapelC: amb.papel || [.96, .93, .86], uRes: res,
    }, E));
    T.pantalla();
    // devolver unidades de textura a la nada: ninguna queda atada a un búfer que se vaya a escribir en el próximo cuadro
    for (let u = 0; u < 5; u++) { g.activeTexture(g.TEXTURE0 + u); g.bindTexture(g.TEXTURE_2D, null); }
    G.cur = null;
    return G.c;
  };

  /* pega el cuadro en el lienzo 2D del reproductor (igual que glPaste de 28_gl.js) */
  T.pegar = function (ctx, W, H) { if (G.ok && G.c) ctx.drawImage(G.c, 0, 0, W, H); };
})(T3D);
