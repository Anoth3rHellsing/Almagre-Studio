/* =====================================================================
   TINTA 3D · 07 · humano con esqueleto (piel de una sola pieza)
   La figura de 05 es de piezas rígidas: se ven las juntas al doblar. Aquí el cuerpo es UNA malla continua que sale de
   formas suaves fundidas (campo de distancias: elipsoides y conos redondeados unidos con min suave), se convierte en
   triángulos con «surface nets» y cada vértice se pega a hasta 4 huesos según lo cerca que está de cada forma.
   En la GPU, el sombreador PIEL mezcla las matrices de esos huesos: codos, rodillas y hombros se doblan sin grietas.

     const H = T3D.humano({ colores });          // construye malla y esqueleto (≈ 1 s en la carga)
     esc.raiz.hijos.push(H.nodo, H.nodoBufanda);
     H.pose({ raiz: { p, rumbo }, L: { pecho: q, … }, ik: { piernaI: { meta, polo, pie }, brazoD: { meta, polo, mano } } });

   Huesos (modelo de pie, metros, mirando a +z, la izquierda del personaje es +x):
     pelvis · columna · pecho · cuello · cabeza · clavI/D · brazoI/D · antebrazoI/D · manoI/D · musloI/D · piernaI/D · pieI/D
     + 8 huesos de la bufanda (bufanda0…7), que no siguen la cinemática: los coloca la propia bufanda con viento.
   T3D.andar(…) da la pose de caminar sobre una ruta con los pies clavados al suelo (IK de dos huesos).
   ===================================================================== */
(function (T) {
  const { M4, Q, add, sub, scl, dot, cross, len, norm, mix3, cl, ss } = T;
  const qRot = (q, v) => { const [x, y, z, w] = q, ix = w * v[0] + y * v[2] - z * v[1], iy = w * v[1] + z * v[0] - x * v[2], iz = w * v[2] + x * v[1] - y * v[0], iw = -x * v[0] - y * v[1] - z * v[2];
    return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x]; };
  const qInv = q => [-q[0], -q[1], -q[2], q[3]];
  /* cuaternión de una base ortonormal (columnas x, y, z) */
  function qBase(x, y, z) {
    const tr = x[0] + y[1] + z[2]; let q;
    if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [(y[2] - z[1]) / s, (z[0] - x[2]) / s, (x[1] - y[0]) / s, .25 * s]; }
    else if (x[0] > y[1] && x[0] > z[2]) { const s = Math.sqrt(1 + x[0] - y[1] - z[2]) * 2; q = [.25 * s, (y[0] + x[1]) / s, (z[0] + x[2]) / s, (y[2] - z[1]) / s]; }
    else if (y[1] > z[2]) { const s = Math.sqrt(1 + y[1] - x[0] - z[2]) * 2; q = [(y[0] + x[1]) / s, .25 * s, (z[1] + y[2]) / s, (z[0] - x[2]) / s]; }
    else { const s = Math.sqrt(1 + z[2] - x[0] - y[1]) * 2; q = [(z[0] + x[2]) / s, (z[1] + y[2]) / s, .25 * s, (x[1] - y[0]) / s]; }
    const l = Math.hypot(...q); return q.map(v => v / l);
  }
  /* base con un eje «a» exacto y otro «h» lo más parecido posible */
  const baseDe = (a, h) => { a = norm(a); h = norm(sub(h, scl(a, dot(h, a)))); return qBase(h, a, cross(h, a)); };
  Object.assign(Q, { rot: qRot, inv: qInv, base: qBase });

  /* ---------- el esqueleto en reposo (pose en A) ---------- */
  const S = [.18, 1.40, 0], dA = [Math.sin(.70), -Math.cos(.70), 0];          // hombro izquierdo y dirección del brazo (40°)
  const E = add(S, scl(dA, .28)), Wr = add(add(E, scl(dA, .25)), [0, 0, .015]), Tp = add(Wr, scl(dA, .17));
  const sx = (p, s) => [p[0] * s, p[1], p[2]];
  const HUESOS = [
    ['pelvis', -1, [0, .95, 0]], ['columna', 0, [0, 1.05, 0]], ['pecho', 1, [0, 1.22, 0]], ['cuello', 2, [0, 1.43, -.005]], ['cabeza', 3, [0, 1.535, 0]],
    ['clavI', 2, [.03, 1.40, 0]], ['brazoI', 5, S], ['antebrazoI', 6, E], ['manoI', 7, Wr],
    ['clavD', 2, [-.03, 1.40, 0]], ['brazoD', 9, sx(S, -1)], ['antebrazoD', 10, sx(E, -1)], ['manoD', 11, sx(Wr, -1)],
    ['musloI', 0, [.09, .90, 0]], ['piernaI', 13, [.09, .48, .015]], ['pieI', 14, [.09, .08, -.01]],
    ['musloD', 0, [-.09, .90, 0]], ['piernaD', 16, [-.09, .48, .015]], ['pieD', 17, [-.09, .08, -.01]],
  ];
  const NB = HUESOS.length, NBUF = 8;
  const IDX = {}; HUESOS.forEach((h, i) => IDX[h[0]] = i);
  const PUNTA = { manoI: Tp, manoD: sx(Tp, -1), pieI: [.09, .02, .15], pieD: [-.09, .02, .15], cabeza: [0, 1.72, 0] };
  const finDe = i => { const n = HUESOS[i][0]; if (PUNTA[n]) return PUNTA[n]; const h = HUESOS.findIndex(x => x[1] === i); return h >= 0 ? HUESOS[h][2] : add(HUESOS[i][2], [0, .1, 0]); };
  const parentesco = (() => {      // 0 mismo · 1 padre/hijo · 2 abuelo/nieto · 9 lejos (un muslo no arrastra al otro)
    const P = HUESOS.map(h => h[1]), R = [];
    for (let a = 0; a < NB; a++) { R.push([]); for (let b = 0; b < NB; b++) {
      let r = 9; if (a === b) r = 0; else if (P[a] === b || P[b] === a) r = 1; else if ((P[a] >= 0 && P[P[a]] === b) || (P[b] >= 0 && P[P[b]] === a)) r = 2; R[a].push(r); } }
    return R; })();

  /* ---------- formas del cuerpo (campo de distancias) ---------- */
  const elip = (c, r) => p => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k0 = Math.hypot(x, y, z),
    k1 = Math.hypot(x / r[0], y / r[1], z / r[2]); return k1 > 1e-9 ? k0 * (k0 - 1) / k1 : -Math.min(...r); };
  const cono = (a, b, ra, rb) => { const ba = sub(b, a), bb = dot(ba, ba);
    return p => { const pa = sub(p, a), h = cl(dot(pa, ba) / bb); return len(sub(pa, scl(ba, h))) - (ra + (rb - ra) * h); }; };
  const esf = (c, r) => p => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
  /* caja redondeada en un marco propio (centro, ejes x y z, medias medidas) */
  const cajaR = (c, ex, ez, hm, r) => { ex = norm(ex); ez = norm(sub(ez, scl(ex, dot(ez, ex)))); const ey = cross(ez, ex);
    return p => { const d = sub(p, c), q = [Math.abs(dot(d, ex)) - hm[0] + r, Math.abs(dot(d, ey)) - hm[1] + r, Math.abs(dot(d, ez)) - hm[2] + r];
      return Math.hypot(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(q[0], q[1], q[2]), 0) - r; }; };
  /* elipsoide en un marco propio */
  const elipM = (c, ex, ez, r) => { ex = norm(ex); ez = norm(sub(ez, scl(ex, dot(ez, ex)))); const ey = cross(ez, ex), f = elip([0, 0, 0], r);
    return p => { const d = sub(p, c); return f([dot(d, ex), dot(d, ey), dot(d, ez)]); }; };
  const toro = (c, R, r, inc) => p => { const d = sub(p, c), cy = Math.cos(inc), sy = Math.sin(inc), y = d[1] * cy - d[2] * sy, z = d[1] * sy + d[2] * cy;
    return Math.hypot(Math.hypot(d[0], z) - R, y) - r; };

  function formas() {
    const F = [], f = (nombre, hueso, d, k, zona, caja) => F.push({ nombre, b: IDX[hueso], d, k, zona, caja });
    const ca = (c, r) => [sub(c, r), add(c, r)];
    const abc = (a, b, r) => [[Math.min(a[0], b[0]) - r, Math.min(a[1], b[1]) - r, Math.min(a[2], b[2]) - r], [Math.max(a[0], b[0]) + r, Math.max(a[1], b[1]) + r, Math.max(a[2], b[2]) + r]];
    /* tronco */
    f('cadera', 'pelvis', elip([0, .935, -.005], [.158, .115, .108]), .05, 'pantalon', ca([0, .935, -.005], [.16, .12, .11]));
    f('gluteos', 'pelvis', elip([0, .895, -.045], [.145, .085, .085]), .04, 'pantalon', ca([0, .895, -.045], [.15, .09, .09]));
    f('cintura', 'columna', elip([0, 1.085, 0], [.128, .13, .09]), .06, 'chaqueta', ca([0, 1.085, 0], [.13, .13, .09]));
    f('pecho', 'pecho', elip([0, 1.265, .005], [.155, .148, .102]), .06, 'chaqueta', ca([0, 1.265, .005], [.16, .15, .11]));
    f('espalda', 'pecho', cono([-.13, 1.36, -.02], [.13, 1.36, -.02], .058, .058), .05, 'chaqueta', abc([-.13, 1.36, -.02], [.13, 1.36, -.02], .06));
    for (const s of [1, -1]) {
      const L = s > 0 ? 'I' : 'D', sh = sx(S, s), el = sx(E, s), wr = sx(Wr, s), da = sx(dA, s);
      f('hombro' + L, 'clav' + L, esf(sx([.178, 1.39, 0], s), .056), .05, 'chaqueta', ca(sx([.178, 1.39, 0], s), [.06, .06, .06]));
      f('brazo' + L, 'brazo' + L, cono(sh, el, .05, .04), .035, 'chaqueta', abc(sh, el, .052));
      f('antebrazo' + L, 'antebrazo' + L, cono(el, sub(wr, scl(da, .035)), .039, .032), .03, 'chaqueta', abc(el, wr, .042));
      f('puno' + L, 'antebrazo' + L, cono(sub(wr, scl(da, .055)), sub(wr, scl(da, .012)), .036, .037), .012, 'puno', abc(wr, wr, .07));
      /* mano: palma de mitón (ancho hacia delante, plana hacia el cuerpo) y pulgar */
      const pal = add(wr, scl(da, .075));
      f('palma' + L, 'mano' + L, elipM(pal, [0, 0, 1], da, [.042, .016, .07]), .02, 'piel', ca(pal, [.08, .08, .08]));
      f('pulgar' + L, 'mano' + L, cono(add(wr, add(scl(da, .025), [0, 0, .028])), add(wr, add(scl(da, .075), [0, 0, .05])), .014, .011), .015, 'piel', abc(wr, add(wr, scl(da, .1)), .07));
      /* pierna */
      const hp = [.09 * s, .90, 0], kn = [.09 * s, .48, .015], an = [.09 * s, .08, -.01];
      f('muslo' + L, 'muslo' + L, cono(hp, kn, .08, .052), .04, 'pantalon', abc(hp, kn, .085));
      f('rodilla' + L, 'pierna' + L, esf(add(kn, [0, -.01, .012]), .048), .03, 'pantalon', ca(kn, [.06, .06, .06]));
      f('pierna' + L, 'pierna' + L, cono(kn, add(an, [0, .05, 0]), .049, .036), .03, 'pantalon', abc(kn, an, .055));
      f('gemelo' + L, 'pierna' + L, elip(add(kn, [0, -.13, -.022]), [.048, .1, .05]), .04, 'pantalon', ca(add(kn, [0, -.13, -.022]), [.05, .1, .05]));
      f('bajo' + L, 'pierna' + L, cono(add(an, [0, .12, 0]), add(an, [0, .02, -.005]), .041, .047), .02, 'pantalon', abc(an, add(an, [0, .12, 0]), .05));
      /* zapato: caja redondeada larga, puntera que se afina */
      f('zapato' + L, 'pie' + L, cajaR([.09 * s, .042, .045], [1, 0, 0], [0, 0, 1], [.043, .042, .108], .034), .015, 'zapato', ca([.09 * s, .042, .045], [.05, .05, .115]));
      f('puntera' + L, 'pie' + L, elip([.09 * s, .03, .125], [.038, .03, .05]), .02, 'zapato', ca([.09 * s, .03, .125], [.04, .035, .055]));
      f('oreja' + L, 'cabeza', elip(sx([.082, 1.605, -.008], s), [.013, .029, .019]), .008, 'piel', ca(sx([.082, 1.605, -.008], s), [.02, .03, .02]));
    }
    /* cuello, cabeza y rostro esculpido sin rasgos pintados (la decisión de la serie): nariz, ceja, mentón y orejas dan la línea */
    f('cuello', 'cuello', cono([0, 1.37, -.012], [0, 1.555, .004], .056, .047), .04, 'piel', abc([0, 1.37, -.012], [0, 1.555, .004], .06));
    f('craneo', 'cabeza', elip([0, 1.622, -.006], [.082, .1, .097]), .03, 'piel', ca([0, 1.622, -.006], [.085, .1, .1]));
    f('cara', 'cabeza', elip([0, 1.577, .03], [.064, .062, .07]), .04, 'piel', ca([0, 1.577, .03], [.07, .065, .075]));
    f('menton', 'cabeza', esf([0, 1.534, .062], .026), .03, 'piel', ca([0, 1.534, .062], [.03, .03, .03]));
    f('pomulos', 'cabeza', cono([-.045, 1.592, .06], [.045, 1.592, .06], .022, .022), .03, 'piel', abc([-.045, 1.592, .06], [.045, 1.592, .06], .025));
    f('nariz', 'cabeza', cono([0, 1.625, .088], [0, 1.594, .107], .011, .015), .012, 'piel', abc([0, 1.625, .088], [0, 1.594, .107], .02));
    f('ceja', 'cabeza', cono([-.038, 1.638, .082], [.038, 1.638, .082], .014, .014), .016, 'piel', abc([-.038, 1.638, .082], [.038, 1.638, .082], .02));
    /* pelo: casquete con raya de frente alta y nuca baja, moño atrás; unión dura para que la tinta marque el borde */
    const casq = elip([0, 1.633, -.012], [.09, .107, .106]);
    f('pelo', 'cabeza', p => Math.max(casq(p), 1.598 + .32 * Math.max(p[2], -.05) - p[1] + .18 * Math.abs(p[0]) * (p[2] > 0 ? 1 : 0)), .005, 'pelo', ca([0, 1.633, -.012], [.095, .11, .11]));
    f('flequillo', 'cabeza', elipM([.022, 1.672, .07], [1, -.35, 0], [0, .2, 1], [.06, .022, .04]), .006, 'pelo', ca([.022, 1.672, .07], [.065, .04, .05]));
    f('mono', 'cabeza', elip([0, 1.665, -.108], [.046, .042, .04]), .01, 'pelo', ca([0, 1.665, -.108], [.05, .045, .045]));
    /* la bufanda alrededor del cuello (la cola es otra malla con sus propios huesos) */
    f('bufanda', 'cuello', toro([0, 1.435, .0], .072, .028, -.3), .012, 'bufanda', ca([0, 1.435, 0], [.11, .06, .11]));
    f('nudo', 'cuello', elip([-.035, 1.4, -.06], [.04, .035, .03]), .012, 'bufanda', ca([-.035, 1.4, -.06], [.045, .04, .035]));
    return F;
  }
  const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
  function campo(F) {
    const n = F.length, dd = new Float64Array(n);
    /* d(p): unión suave; con «todas» deja la distancia de cada forma en dd (para pesos y color) */
    const d = (p, todas) => {
      let r = 1e9;
      for (let i = 0; i < n; i++) {
        const f = F[i], c = f.caja;
        if (!todas) {                                   // fuera de su caja por más de k: no cambia el resultado
          const ax = Math.max(c[0][0] - p[0], 0, p[0] - c[1][0]), ay = Math.max(c[0][1] - p[1], 0, p[1] - c[1][1]), az = Math.max(c[0][2] - p[2], 0, p[2] - c[1][2]);
          if (Math.hypot(ax, ay, az) - r > f.k) continue;
        }
        const v = f.d(p); if (todas) dd[i] = v; r = r > 1e8 ? v : smin(r, v, f.k);
      }
      return r;
    };
    return { d, dd };
  }

  /* ---------- surface nets: del campo a triángulos ---------- */
  function superficie(D, lo, hi, h) {
    const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
    const V = new Float32Array(nx * ny * nz), at = (i, j, k) => (k * ny + j) * nx + i;
    for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[at(i, j, k)] = D([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h]);
    const celda = new Int32Array(nx * ny * nz).fill(-1), P = [];
    const E12 = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    const C8 = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const v8 = new Float32Array(8);
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let m = 0; for (let c = 0; c < 8; c++) { v8[c] = V[at(i + C8[c][0], j + C8[c][1], k + C8[c][2])]; if (v8[c] < 0) m |= 1 << c; }
      if (m === 0 || m === 255) continue;
      let sx = 0, sy = 0, sz = 0, n = 0;
      for (const [a, b] of E12) { if ((v8[a] < 0) === (v8[b] < 0)) continue; const u = v8[a] / (v8[a] - v8[b]);
        sx += C8[a][0] + (C8[b][0] - C8[a][0]) * u; sy += C8[a][1] + (C8[b][1] - C8[a][1]) * u; sz += C8[a][2] + (C8[b][2] - C8[a][2]) * u; n++; }
      celda[at(i, j, k)] = P.length / 3; P.push(lo[0] + (i + sx / n) * h, lo[1] + (j + sy / n) * h, lo[2] + (k + sz / n) * h);
    }
    const I = [], quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const s0 = V[at(i, j, k)] < 0;
      if (s0 !== (V[at(i + 1, j, k)] < 0)) quad(celda[at(i, j - 1, k - 1)], celda[at(i, j, k - 1)], celda[at(i, j, k)], celda[at(i, j - 1, k)], s0);
      if (s0 !== (V[at(i, j + 1, k)] < 0)) quad(celda[at(i - 1, j, k - 1)], celda[at(i - 1, j, k)], celda[at(i, j, k)], celda[at(i, j, k - 1)], s0);
      if (s0 !== (V[at(i, j, k + 1)] < 0)) quad(celda[at(i - 1, j - 1, k)], celda[at(i, j - 1, k)], celda[at(i, j, k)], celda[at(i - 1, j, k)], s0);
    }
    return { P, I };
  }

  /* ---------- el humano ---------- */
  T.humano = function (o = {}) {
    const C = Object.assign({ piel: [.86, .71, .6], pelo: [.13, .1, .09], chaqueta: [.4, .5, .64], puno: [.28, .34, .44], pantalon: [.16, .16, .19],
      zapato: [.32, .23, .16], bufanda: [.72, .19, .12], cinto: [.36, .25, .16] }, o.colores || {});
    const F = formas(), K = campo(F), h = o.voxel || .0075;
    const t0 = Date.now();
    const SN = superficie(p => K.d(p, false), [-.72, -.02, -.19], [.72, 1.79, .22], h);
    const nv = SN.P.length / 3, P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), Cc = new Float32Array(nv * 3), J = new Float32Array(nv * 4), Wt = new Float32Array(nv * 4);
    const e = h * .35, gw = new Float64Array(NB);
    for (let v = 0; v < nv; v++) {
      let p = [SN.P[v * 3], SN.P[v * 3 + 1], SN.P[v * 3 + 2]], g;
      /* acercar el vértice a la superficie exacta (dos pasos de Newton) y la normal del gradiente: piel lisa */
      for (let it = 0; it < 3; it++) {
        const d0 = K.d(p, false);
        g = [K.d([p[0] + e, p[1], p[2]], false) - K.d([p[0] - e, p[1], p[2]], false), K.d([p[0], p[1] + e, p[2]], false) - K.d([p[0], p[1] - e, p[2]], false), K.d([p[0], p[1], p[2] + e], false) - K.d([p[0], p[1], p[2] - e], false)];
        const gl = Math.hypot(...g) / (2 * e) || 1; g = scl(g, 1 / (2 * e * gl));
        if (it < 2) p = sub(p, scl(g, d0 / gl));
      }
      P.set(p, v * 3); N.set(norm(g), v * 3);
      /* pesos: cada forma empuja a su hueso según lo cerca que está; solo huesos emparentados con el de la forma más cercana */
      K.d(p, true); let i0 = 0; for (let i = 1; i < F.length; i++) if (K.dd[i] < K.dd[i0]) i0 = i;
      const b0 = F[i0].b, d0 = K.dd[i0]; gw.fill(0);
      for (let i = 0; i < F.length; i++) { const r = parentesco[b0][F[i].b]; if (r > 2) continue; const x = (K.dd[i] - d0) / .022; if (x > 6) continue;
        gw[F[i].b] += (r === 2 ? .5 : 1) * Math.exp(-x * x * .5 - x); }
      const top = [...gw.keys()].sort((a, b) => gw[b] - gw[a]).slice(0, 4); let sw = 0; for (const b of top) sw += gw[b];
      top.forEach((b, k) => { J[v * 4 + k] = b; Wt[v * 4 + k] = gw[b] / sw; });
      /* color por zona, con reglas: cinto, cuello de la chaqueta, bajo de la camisa */
      let z = F[i0].zona;
      if ((z === 'pantalon' || z === 'chaqueta') && b0 <= 1) { if (p[1] > 1.0) z = 'chaqueta'; else if (p[1] > .965) z = 'cinto'; else z = 'pantalon'; }
      let c = C[z];
      if (z === 'pelo') c = T.mixc(c, [.3, .22, .17], .25 * T.noise2(Math.atan2(p[0], p[2]) * 14, p[1] * 40));
      if (z === 'chaqueta') c = T.mixc(c, [.24, .3, .4], .45 * ss(1.18, .98, p[1]) * (b0 <= 2 ? 1 : 0));
      Cc.set(c, v * 3);
    }
    const geo = { p: P, n: N, c: Cc, j: J, w: Wt, i: new Uint32Array(SN.I), lo: [-.7, 0, -.2], hi: [.7, 1.78, .22], tris: SN.I.length / 3 };
    T.humanoInfo = { vertices: nv, triangulos: geo.tris, ms: Date.now() - t0 };

    /* la cola de la bufanda: una cinta con grosor, en reposo colgando por la espalda, cosida a 8 huesos */
    const B0 = [-.03, 1.41, -.085], LS = .075, filas = 24, bp = [], bn = [], bc = [], bj = [], bw = [], bi = [];
    for (let r = 0; r <= filas; r++) {
      const u = r / filas * NBUF, k = Math.min(NBUF - 1, Math.floor(u)), f = u - k, y = B0[1] - u * LS, ancho = .065 * (1 - .25 * r / filas);
      const sec = [[-ancho, 0, -.007], [ancho, 0, -.007], [ancho, 0, .007], [-ancho, 0, .007]], nor = [[0, 0, -1], [0, 0, -1], [0, 0, 1], [0, 0, 1]];
      for (let q = 0; q < 4; q++) { bp.push(B0[0] + sec[q][0], y, B0[2] + sec[q][2]); bn.push(...nor[q]);
        const fr = r === filas ? .8 : 1; bc.push(...T.mixc(C.bufanda, [.45, .1, .07], (r % 6 === 5 ? .35 : 0) * fr));
        const k2 = Math.min(NBUF - 1, k + 1); bj.push(NB + k, NB + k2, 0, 0); bw.push(k2 === k ? 1 : 1 - f, k2 === k ? 0 : f, 0, 0); }
    }
    for (let r = 0; r < filas; r++) for (let q = 0; q < 4; q++) { const a = r * 4 + q, b = r * 4 + (q + 1) % 4, c = a + 4, d = b + 4; bi.push(a, b, d, a, d, c); }
    const geoB = { p: new Float32Array(bp), n: new Float32Array(bn), c: new Float32Array(bc), j: new Float32Array(bj), w: new Float32Array(bw), i: new Uint16Array(bi), lo: [0, 0, 0], hi: [1, 1, 1], tris: bi.length / 3 };
    const restBuf = []; for (let k = 0; k < NBUF; k++) restBuf.push([B0[0], B0[1] - k * LS, B0[2]]);

    const huesos = new Float32Array((NB + NBUF) * 16);
    for (let i = 0; i < NB + NBUF; i++) huesos.set(M4.ident(), i * 16);
    const nodo = T.nodo({ nombre: 'humano', geo, huesos, mat: T.mat({ tinta: 1, brillo: .05 }) });
    const nodoBufanda = T.nodo({ nombre: 'bufanda', geo: geoB, huesos, mat: T.mat({ tinta: .85, doble: 1 }) });
    const REST = HUESOS.map(h => h[2]), largo = i => len(sub(finDe(i), REST[i]));

    /* ---------- pose: cinemática directa con IK de dos huesos donde se pida ---------- */
    const Wp = new Array(NB), Wq = new Array(NB);
    function ik2(a, b, c, meta, polo) {        // a: hueso de arriba, b: el de en medio, c: el extremo; devuelve rotaciones de mundo de a y b
      const H = Wp[a], L1 = len(sub(REST[b], REST[a])), L2 = len(sub(REST[c], REST[b]));
      let d = sub(meta, H); const dl = cl(len(d), 1e-4, (L1 + L2) * .9995); d = norm(d);
      const x = (L1 * L1 - L2 * L2 + dl * dl) / (2 * dl), y = Math.sqrt(Math.max(0, L1 * L1 - x * x));
      let pp = sub(polo, scl(d, dot(polo, d))); pp = len(pp) < 1e-6 ? [0, 0, 1] : norm(pp);
      const K = add(H, add(scl(d, x), scl(pp, y))), A = add(H, scl(d, dl));
      let hinge = cross(sub(K, H), sub(A, K)); hinge = len(hinge) < 1e-7 ? norm(cross(pp, d)) : norm(hinge);
      const qa = Q.mul(baseDe(sub(K, H), hinge), qInv(baseDe(sub(REST[b], REST[a]), REPOSO_BISAGRA[a]))),
        qb = Q.mul(baseDe(sub(A, K), hinge), qInv(baseDe(sub(REST[c], REST[b]), REPOSO_BISAGRA[a])));
      return [qa, qb];
    }
    /* eje de bisagra en reposo (rodilla: +x; codo: el que lleva el antebrazo hacia delante) */
    const REPOSO_BISAGRA = {}; REPOSO_BISAGRA[IDX.musloI] = REPOSO_BISAGRA[IDX.musloD] = [1, 0, 0];
    REPOSO_BISAGRA[IDX.brazoI] = norm(cross(dA, [0, 0, 1])); REPOSO_BISAGRA[IDX.brazoD] = norm(cross(sx(dA, -1), [0, 0, 1]));
    const CADENAS = { piernaI: ['musloI', 'piernaI', 'pieI'], piernaD: ['musloD', 'piernaD', 'pieD'], brazoI: ['brazoI', 'antebrazoI', 'manoI'], brazoD: ['brazoD', 'antebrazoD', 'manoD'] };

    function pose(e) {
      const raizP = e.raiz.p, raizQ = Q.euler(0, e.raiz.rumbo || 0, 0), L = e.L || {}, ik = e.ik || {}, forz = {};
      const local = n => L[n] || [0, 0, 0, 1];
      for (let i = 0; i < NB; i++) {
        const [nm, pa] = HUESOS[i];
        if (pa < 0) { Wp[i] = add(raizP, qRot(raizQ, add(REST[0], e.pelvisDP || [0, 0, 0]))); Wq[i] = Q.mul(raizQ, local(nm)); }
        else { Wp[i] = add(Wp[pa], qRot(Wq[pa], sub(REST[i], REST[pa]))); Wq[i] = forz[i] || Q.mul(Wq[pa], local(nm)); }
        /* ¿empieza aquí una cadena con IK? */
        for (const k in CADENAS) { const ch = CADENAS[k]; if (ch[0] !== nm || !ik[k]) continue;
          const a = IDX[ch[0]], b = IDX[ch[1]], c = IDX[ch[2]], r = ik[k];
          const [qa, qb] = ik2(a, b, c, r.meta, r.polo); Wq[a] = qa; forz[b] = qb;
          if (r.fin) forz[c] = r.fin; }
      }
      for (let i = 0; i < NB; i++) {          // matriz de piel = mundo del hueso · inversa de su reposo (relativo a la raíz del nodo)
        const m = M4.mul(M4.trs(Wp[i], Wq[i], [1, 1, 1]), M4.trs(scl(REST[i], -1), [0, 0, 0, 1], [1, 1, 1])); huesos.set(m, i * 16);
      }
      /* la cola de la bufanda: cadena que sale de la nuca, cae, se va hacia atrás con la marcha y ondea con el viento */
      const t = e.t || 0, A = e.marcha || 0, yaw = e.raiz.rumbo || 0, fw = [Math.sin(yaw), 0, Math.cos(yaw)], rt = [Math.cos(yaw), 0, -Math.sin(yaw)];
      const viento = e.viento || [0, 0, 0], ancla = add(Wp[IDX.cuello], qRot(Wq[IDX.cuello], sub(B0, REST[IDX.cuello])));
      let prev = ancla, prevQ = null;
      for (let k = 0; k < NBUF; k++) {
        const u = k / NBUF, vl = len(viento), fl = Math.sin(t * 5.1 - k * .9) * (.07 + .22 * A + .35 * vl) * u, fl2 = Math.cos(t * 3.7 - k * .7) * (.06 + .12 * A) * u;
        let d = add(add(scl(fw, -(.2 + .42 * A) * (.55 + .45 * u) + fl2), [0, -1, 0]), add(scl(rt, fl), scl(viento, .5 + u)));
        if (k === 0) d = add(d, scl(fw, -.45));                                   // el primer tramo se despega de la espalda
        d = norm(d); const nx = add(prev, scl(d, LS));
        /* la tela se tuerce un poco a lo largo y con el aire: así no se ve siempre de canto */
        const tw = (.35 + .4 * A) * u + .35 * Math.sin(t * 2.9 - k * .6) * u * (.3 + A + vl);
        const q = baseDe(scl(d, -1), qRot(Q.axis(d, tw), rt));
        const m = M4.mul(M4.trs(prev, q, [1, 1, 1]), M4.trs(scl(restBuf[k], -1), [0, 0, 0, 1], [1, 1, 1]));
        huesos.set(m, (NB + k) * 16); prev = nx; prevQ = q;
      }
    }
    /* posición y giro de un hueso tras pose() (para cámaras, manos que agarran, etc.) */
    const hueso = n => ({ p: Wp[IDX[n]], q: Wq[IDX[n]] });
    pose({ raiz: { p: [0, 0, 0] } });
    /* giro de mundo de la mano derecha en reposo (eje: muñeca → dedos; pista: normal de la palma), para orientar gestos */
    const manoReposoD = baseDe(sx(dA, -1), cross(sx(dA, -1), [0, 0, 1])), manoReposoI = baseDe(dA, cross(dA, [0, 0, 1]));
    return { nodo, nodoBufanda, pose, hueso, geo, IDX, REST, largo: n => largo(IDX[n]), PUNTA, manoReposoD, manoReposoI };
  };

  /* ---------- andar: la pose de caminar sobre una ruta, con los pies clavados donde pisan ----------
     ruta: T3D.ruta(...) · d: metros recorridos · alto(x, z): suelo · vel: m/s (marca cuánto «anda», 0 = de pie)
     Devuelve { raiz, L, ik, pelvisDP, marcha } listo para H.pose (se le puede retocar antes: cabeza, brazos, gestos). */
  T.andar = function (o) {
    const { ruta, d, t } = o, alto = o.alto || (() => 0), S = o.zancada || 1.12, DUTY = .62, A = cl((o.vel || 0) / 1.1, 0, 1), Ae = A * A * (3 - 2 * A);
    const enR = (dd, lado) => { const e = ruta.en(dd), r = norm(cross(e.dir, [0, 1, 0])), p = add(e.p, scl(r, lado)); return { p: [p[0], alto(p[0], p[2]), p[2]], dir: e.dir, r }; };
    const aqui = ruta.en(d), dir = aqui.dir, rumbo = Math.atan2(dir[0], dir[2]), rt = norm(cross(dir, [0, 1, 0]));
    const ANK = .08, TALON = [0, -.08, -.06], PUNTA = [0, -.08, .16];
    const pies = {}, ik = {};
    for (const [nm, lado, off] of [['I', .095, 0], ['D', -.095, .5]]) {
      /* lado: + es la izquierda del personaje (rt apunta a su derecha, así que va al revés) */
      const c = d / S + off, n = Math.floor(c), f = c - n;
      const plantaD = k => (k - off + DUTY / 2) * S;
      let p, pitch = 0, lift = 0;
      if (f < DUTY) {                                  // apoyo: el pie no se mueve; talón al entrar, punta al salir
        const g = enR(plantaD(n), -lado); p = g.p;
        if (f < .1) pitch = .3 * (1 - f / .1) ** 2; else if (f > .42) pitch = -.75 * ss(.42, DUTY, f);
      } else {                                         // vuelo: de una pisada a la siguiente, levantando el pie
        const u = (f - DUTY) / (1 - DUTY), k = u * u * (3 - 2 * u), a = enR(plantaD(n), -lado), b = enR(plantaD(n + 1), -lado);
        p = mix3(a.p, b.p, k); lift = .075 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + .02 * Math.sin(Math.PI * u);
        pitch = T.lerp(-.75, .3, ss(.0, .9, u)) * (u < .3 ? 1 - .5 * u : 1);
      }
      /* de pie: los pies vuelven bajo las caderas, un poco abiertos */
      const quieto = enR(d + (nm === 'I' ? .04 : -.04), -lado * 1.1);
      p = mix3(quieto.p, p, Ae); lift *= Ae; pitch *= Ae;
      /* el tobillo según gire el pie sobre el talón o sobre la punta */
      const qf = Q.mul(Q.euler(0, rumbo + (nm === 'I' ? .08 : -.08), 0), Q.euler(-pitch, 0, 0));   // pitch > 0: punta arriba
      const piv = pitch > 0 ? TALON : PUNTA, base = add(p, [0, ANK + lift, 0]);
      const ank = add(add(base, qRot(Q.euler(0, rumbo, 0), piv)), qRot(qf, scl(piv, -1)));
      pies[nm] = { ank, qf };
    }
    /* la pelvis: baja lo justo para que ambas piernas lleguen; se mece hacia el pie que apoya */
    const fase = d / S * Math.PI * 2;
    const sway = .018 * Ae * Math.sin(fase), bob = .012 * Ae * Math.cos(2 * fase);
    let py = alto(aqui.p[0], aqui.p[2]) + .95 + bob - .004 * Ae;
    const Lp = .814;                                    // muslo + pierna (0,82) menos un poco: rodilla nunca del todo recta (0,80 ya la dobla 27°)
    for (const nm of ['I', 'D']) { const hip = add([aqui.p[0], 0, aqui.p[2]], add(scl(rt, nm === 'I' ? -.09 : .09), scl(rt, -sway)));
      const a = pies[nm].ank, hz = Math.hypot(a[0] - hip[0], a[2] - hip[2]), need = a[1] + Math.sqrt(Math.max(0, Lp * Lp - hz * hz)) + .05;
      py = Math.min(py, need); }
    const raiz = { p: [aqui.p[0] - rt[0] * sway, py - .95, aqui.p[2] - rt[2] * sway], rumbo };
    const fw = dir;
    for (const nm of ['I', 'D']) ik['pierna' + nm] = { meta: pies[nm].ank, polo: add(fw, scl(rt, nm === 'I' ? -.15 : .15)), fin: pies[nm].qf };
    /* tronco y brazos: contrapeso del paso */
    const sw = Math.sin(fase);
    const L = {
      pelvis: Q.euler(.04 * Ae, .07 * Ae * sw, -.035 * Ae * Math.sin(fase)),
      columna: Q.euler(.03 * Ae, -.04 * Ae * sw, .02 * Ae * Math.sin(fase)),
      pecho: Q.euler(.02 * Ae + .012 * Math.sin(t * 1.6), -.07 * Ae * sw, .015 * Ae * Math.sin(fase)),
      cuello: Q.euler(-.03 * Ae, .04 * Ae * sw, 0),
      cabeza: Q.euler(-.04 * Ae, .05 * Ae * sw, 0),
      brazoI: Q.mul(Q.axis([1, 0, 0], -.38 * Ae * sw + .04), Q.axis([0, 0, 1], -.56)),
      brazoD: Q.mul(Q.axis([1, 0, 0], .38 * Ae * sw + .04), Q.axis([0, 0, 1], .56)),
      antebrazoI: Q.axis(REPOSO_BIS_I, .22 + .3 * Ae * Math.max(0, -sw)),
      antebrazoD: Q.axis(REPOSO_BIS_D, .22 + .3 * Ae * Math.max(0, sw)),
      manoI: Q.euler(0, 0, .1), manoD: Q.euler(0, 0, -.1),
    };
    return { raiz, L, ik, marcha: Ae, t, rumbo, dir, rt };
  };
  const REPOSO_BIS_I = norm(cross(dA, [0, 0, 1])), REPOSO_BIS_D = norm(cross(sx(dA, -1), [0, 0, 1]));
})(T3D);
