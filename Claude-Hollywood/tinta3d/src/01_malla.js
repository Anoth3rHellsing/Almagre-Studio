/* =====================================================================
   TINTA 3D · 01 · mallas procedurales
   Toda la geometría sale de código, en la carga: cajas, esferas, cilindros, tornos (perfiles que giran), tubos que siguen
   un camino, terreno por función de altura y rocas abolladas. Se juntan en una sola malla por objeto con color por vértice.
     const B = T3D.malla();
     B.caja(w, h, d, {m, c}); B.esfera(r, {seg, m, c}); B.cil(r0, r1, h, {seg, m, c}); B.torno(perfil, {seg, m, c});
     B.tubo(camino, radios, {seg, c}); B.terreno(w, d, n, alto(x, z), {c}); B.roca(r, semilla, {m, c});
     const geo = B.listo({ plano: true });     // plano: caras facetadas (low poly), si no, normales suaves
   c es un color [r, g, b] (0–1) o una función (p, n) → [r, g, b]. m es una matriz 4×4 que coloca la pieza.
   ===================================================================== */
(function (T) {
  const { M4, norm, cross, sub, add, scl, fbm2, noise2, rng } = T;
  function malla() {
    const P = [], N = [], C = [], I = [];
    const col = (c, p, n) => typeof c === 'function' ? c(p, n) : (c || [1, 1, 1]);
    /* añade vértices (en local) con su matriz; devuelve el índice base */
    function verts(ps, ns, o) {
      const base = P.length / 3, m = o.m;
      for (let i = 0; i < ps.length; i++) {
        let p = ps[i], n = ns[i];
        if (m) { p = M4.pt(m, p); n = norm(M4.dir(m, n)); }
        P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); const c = col(o.c, p, n); C.push(c[0], c[1], c[2]);
      }
      return base;
    }
    const api = {
      tri(a, b, c) { I.push(a, b, c); },
      caja(w, h, d, o = {}) {
        const x = w / 2, z = d / 2, y0 = o.base ? 0 : -h / 2, y1 = y0 + h;
        const F = [[[0, 0, 1], [[-x, y0, z], [x, y0, z], [x, y1, z], [-x, y1, z]]], [[0, 0, -1], [[x, y0, -z], [-x, y0, -z], [-x, y1, -z], [x, y1, -z]]],
          [[1, 0, 0], [[x, y0, z], [x, y0, -z], [x, y1, -z], [x, y1, z]]], [[-1, 0, 0], [[-x, y0, -z], [-x, y0, z], [-x, y1, z], [-x, y1, -z]]],
          [[0, 1, 0], [[-x, y1, z], [x, y1, z], [x, y1, -z], [-x, y1, -z]]], [[0, -1, 0], [[-x, y0, -z], [x, y0, -z], [x, y0, z], [-x, y0, z]]]];
        for (const [n, q] of F) { const b = verts(q, [n, n, n, n], o); I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
        return api;
      },
      esfera(r, o = {}) {
        const sg = o.seg || 16, rg = o.anillos || Math.max(4, sg >> 1), ps = [], ns = [], rr = Array.isArray(r) ? r : [r, r, r];
        for (let j = 0; j <= rg; j++) { const v = j / rg * Math.PI, sy = Math.cos(v), sr = Math.sin(v);
          for (let i = 0; i <= sg; i++) { const u = i / sg * Math.PI * 2, n = [Math.cos(u) * sr, sy, Math.sin(u) * sr];
            ps.push([n[0] * rr[0], n[1] * rr[1], n[2] * rr[2]]); ns.push(norm([n[0] / rr[0], n[1] / rr[1], n[2] / rr[2]])); } }
        const b = verts(ps, ns, o);
        for (let j = 0; j < rg; j++) for (let i = 0; i < sg; i++) { const a = b + j * (sg + 1) + i, c = a + sg + 1; I.push(a, a + 1, c, a + 1, c + 1, c); }
        return api;
      },
      /* torno: perfil [[radio, y], …] de abajo arriba, girado seg veces. o.esquina(ang) → factor del radio (tejados de 4 aguas) */
      torno(perfil, o = {}) {
        const sg = o.seg || 16, ps = [], ns = [], a0 = o.ang0 || 0, k = perfil.length;
        for (let j = 0; j < k; j++) {
          const [r, y] = perfil[j], pa = perfil[Math.max(0, j - 1)], pb = perfil[Math.min(k - 1, j + 1)];
          const dr = pb[0] - pa[0], dy = pb[1] - pa[1];
          for (let i = 0; i <= sg; i++) { const u = a0 + i / sg * Math.PI * 2, cu = Math.cos(u), su = Math.sin(u), ex = o.esquina ? o.esquina(u) : 1;
            const yy = y + (o.alza ? o.alza(u, j / (k - 1)) : 0);
            ps.push([cu * r * ex, yy, su * r * ex]); ns.push(norm([cu * dy, -dr, su * dy])); }
        }
        const b = verts(ps, ns, o);
        for (let j = 0; j < k - 1; j++) for (let i = 0; i < sg; i++) { const a = b + j * (sg + 1) + i, c = a + sg + 1; I.push(a, c, a + 1, a + 1, c, c + 1); }
        return api;
      },
      cil(r0, r1, h, o = {}) {
        const p = [[r0, 0], [r1, h]];
        if (o.tapas !== false) { p.unshift([0, 0]); p.push([0, h]); p.splice(1, 0, [r0, 0]); p.splice(p.length - 1, 0, [r1, h]); }
        return api.torno(p, o);
      },
      /* tubo que sigue un camino de puntos con radio por punto (ramas, barandillas, cuerdas, bufandas) */
      tubo(camino, radios, o = {}) {
        const sg = o.seg || 6, ps = [], ns = [], n = camino.length; let prevN = null;
        for (let j = 0; j < n; j++) {
          const a = camino[Math.max(0, j - 1)], c = camino[Math.min(n - 1, j + 1)], tg = norm(sub(c, a));
          let nn = prevN ? norm(sub(prevN, scl(tg, T.dot(prevN, tg)))) : norm(cross(tg, Math.abs(tg[1]) < .9 ? [0, 1, 0] : [1, 0, 0]));
          prevN = nn; const bn = cross(tg, nn), r = Array.isArray(radios) ? radios[j] : radios;
          for (let i = 0; i <= sg; i++) { const u = i / sg * Math.PI * 2, d = add(scl(nn, Math.cos(u)), scl(bn, Math.sin(u)));
            ps.push(add(camino[j], scl(d, r))); ns.push(d); }
        }
        const b = verts(ps, ns, o);
        for (let j = 0; j < n - 1; j++) for (let i = 0; i < sg; i++) { const a = b + j * (sg + 1) + i, c = a + sg + 1; I.push(a, a + 1, c, a + 1, c + 1, c); }
        return api;
      },
      /* terreno: rejilla n×n de w×d metros centrada en el origen, alto(x, z) en metros */
      terreno(w, d, n, alto, o = {}) {
        const ps = [], ns = [], e = Math.min(w, d) / n * .5;
        for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
          const x = (i / n - .5) * w + (o.x || 0), z = (j / n - .5) * d + (o.z || 0), y = alto(x, z);
          ps.push([x, y, z]); ns.push(norm([alto(x - e, z) - alto(x + e, z), 2 * e, alto(x, z - e) - alto(x, z + e)]));
        }
        const b = verts(ps, ns, o);
        for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = b + j * (n + 1) + i, c = a + n + 1; I.push(a, c, a + 1, a + 1, c, c + 1); }
        return api;
      },
      /* roca: esfera baja abollada con ruido (se ve bien facetada) */
      roca(r, semilla = 1, o = {}) {
        const sg = o.seg || 9, rg = 6, ps = [], ns = [], R = rng(semilla), ox = R() * 50, oz = R() * 50, sq = o.aplasta || .7;
        for (let j = 0; j <= rg; j++) { const v = j / rg * Math.PI;
          for (let i = 0; i <= sg; i++) { const u = (i % sg) / sg * Math.PI * 2, d = [Math.cos(u) * Math.sin(v), Math.cos(v), Math.sin(u) * Math.sin(v)];
            const k = .72 + .55 * fbm2(d[0] * 1.6 + ox + d[1], d[2] * 1.6 + oz - d[1], 3);
            ps.push([d[0] * r * k, Math.max(-.15 * r, d[1] * r * k * sq), d[2] * r * k]); ns.push(d); } }
        const b = verts(ps, ns, o);
        for (let j = 0; j < rg; j++) for (let i = 0; i < sg; i++) { const a = b + j * (sg + 1) + i, c = a + sg + 1; I.push(a, a + 1, c, a + 1, c + 1, c); }
        return api;
      },
      /* tira: superficie entre filas de puntos (cada fila una lista [x, y, z]); sirve para arcos, muros curvos y cintas */
      tira(filas, o = {}) {
        const nf = filas.length, nc = filas[0].length, ps = [], ns = [];
        for (let j = 0; j < nf; j++) for (let i = 0; i < nc; i++) {
          const du = sub(filas[j][Math.min(nc - 1, i + 1)], filas[j][Math.max(0, i - 1)]), dv = sub(filas[Math.min(nf - 1, j + 1)][i], filas[Math.max(0, j - 1)][i]);
          ps.push(filas[j][i]); ns.push(norm(cross(du, dv)));
        }
        const b = verts(ps, ns, o);
        for (let j = 0; j < nf - 1; j++) for (let i = 0; i < nc - 1; i++) { const a = b + j * nc + i, c = a + nc; I.push(a, a + 1, c, a + 1, c + 1, c); }
        return api;
      },
      /* otra malla ya hecha (de listo()) colocada con m */
      junta(g, o = {}) {
        const base = P.length / 3, m = o.m;
        for (let i = 0; i < g.p.length; i += 3) {
          let p = [g.p[i], g.p[i + 1], g.p[i + 2]], n = [g.n[i], g.n[i + 1], g.n[i + 2]];
          if (m) { p = M4.pt(m, p); n = norm(M4.dir(m, n)); }
          P.push(...p); N.push(...n); const c = o.c ? col(o.c, p, n) : [g.c[i], g.c[i + 1], g.c[i + 2]]; C.push(...c);
        }
        for (const k of g.i) I.push(base + k); return api;
      },
      listo(o = {}) {
        if (!o.plano) return finish(P, N, C, I);
        /* facetado: cada triángulo con sus propios vértices y la normal de la cara; el color de la cara con un leve azar */
        const p = [], n = [], c = [], R = rng(o.semilla || 3), j = o.azar ?? .06;
        for (let t = 0; t < I.length; t += 3) {
          const a = I[t] * 3, b = I[t + 1] * 3, d = I[t + 2] * 3;
          const A = [P[a], P[a + 1], P[a + 2]], Bv = [P[b], P[b + 1], P[b + 2]], D = [P[d], P[d + 1], P[d + 2]];
          let fn = norm(cross(sub(Bv, A), sub(D, A)));
          const sm = [N[a] + N[b] + N[d], N[a + 1] + N[b + 1] + N[d + 1], N[a + 2] + N[b + 2] + N[d + 2]];
          if (T.dot(fn, sm) < 0) fn = scl(fn, -1);
          const k = 1 + (R() - .5) * 2 * j;
          for (const v of [a, b, d]) { p.push(P[v], P[v + 1], P[v + 2]); n.push(...fn); c.push(C[v] * k, C[v + 1] * k, C[v + 2] * k); }
        }
        const idx = []; for (let i = 0; i < p.length / 3; i++) idx.push(i);
        return finish(p, n, c, idx);
      },
    };
    return api;
  }
  function finish(p, n, c, i) {
    const g = { p: new Float32Array(p), n: new Float32Array(n), c: new Float32Array(c), i: (p.length / 3 > 65535 ? new Uint32Array(i) : new Uint16Array(i)) };
    let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let k = 0; k < p.length; k += 3) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], p[k + a]); hi[a] = Math.max(hi[a], p[k + a]); }
    g.lo = lo; g.hi = hi; g.tris = i.length / 3; return g;
  }
  /* utilidades de color */
  const hex = h => { const v = parseInt(h.replace('#', ''), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
  const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  Object.assign(T, { malla, hex, mixc, noise2 });
})(T3D);
