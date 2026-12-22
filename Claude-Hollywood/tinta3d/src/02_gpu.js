/* =====================================================================
   TINTA 3D · 02 · la GPU (WebGL2 del navegador, sin librerías)
   Programas con atributos en sitio fijo (layout(location)), mallas en VAO, texturas de destino y búferes de cuadro.
   Atributos: 0 posición · 1 normal · 2 color · 3 extra (partículas) · 4–7 matriz por instancia · 8 huesos · 9 pesos (piel con esqueleto).
   ===================================================================== */
(function (T) {
  const G = T.G = { c: null, g: null, ok: false, tried: false, P: {}, w: 0, h: 0, stats: { draws: 0, tris: 0 } };
  T.gpuOk = function () {
    if (G.tried) return G.ok; G.tried = true;
    G.c = document.createElement('canvas'); G.c.width = G.c.height = 2;
    try { G.g = G.c.getContext('webgl2', { antialias: false, alpha: false, depth: true, preserveDrawingBuffer: true, premultipliedAlpha: false }); } catch (e) { G.g = null; }
    G.ok = !!G.g; return G.ok;
  };
  /* compila con el número de línea del error a la vista */
  T.prog = function (key, vs, fs) {
    if (G.P[key]) return G.P[key];
    const g = G.g;
    const sh = (ty, src) => {
      const s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) {
        const log = g.getShaderInfoLog(s) || '', L = src.split('\n');
        console.error('Tinta3D · ' + key + ':\n' + log + '\n' + L.map((l, i) => (i + 1) + ': ' + l).join('\n'));
        throw new Error('Tinta3D: no compila ' + key);
      }
      return s;
    };
    const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, vs)); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p)); throw new Error('Tinta3D: no enlaza ' + key); }
    return G.P[key] = { p, loc: {}, key };
  };
  /* uniformes por nombre; números → float, {tex, u} → textura en la unidad u, arrays por largo; {i: n} → entero */
  T.use = function (P, U) {
    const g = G.g; if (G.cur !== P) { g.useProgram(P.p); G.cur = P; }
    for (const k in U) T.uni(P, k, U[k]);
  };
  T.uni = function (P, k, v) {
    const g = G.g; let l = P.loc[k]; if (l === undefined) l = P.loc[k] = g.getUniformLocation(P.p, k); if (l === null || v === undefined) return;
    if (typeof v === 'number') g.uniform1f(l, v);
    else if (v.tex !== undefined) { g.activeTexture(g.TEXTURE0 + v.u); g.bindTexture(g.TEXTURE_2D, v.tex); g.uniform1i(l, v.u); }
    else if (v.i !== undefined) g.uniform1i(l, v.i);
    else if (v.v4) g.uniform4fv(l, v.v4);
    else if (v.f) g.uniform1fv(l, v.f);                                                // listas de float (radios de luz)                                              // listas de vec4 (estilos)
    else if (v.m4) g.uniformMatrix4fv(l, false, v.m4);                               // listas de mat4 (huesos)
    else if (v.length === 16) g.uniformMatrix4fv(l, false, v);
    else if (v.length === 2) g.uniform2fv(l, v); else if (v.length === 3) g.uniform3fv(l, v); else if (v.length === 4) g.uniform4fv(l, v);
    else g.uniform3fv(l, v instanceof Float32Array ? v : new Float32Array(v));   // listas de vec3 (luces)
  };
  /* malla de listo() → VAO. inst: Float32Array de matrices (16 por instancia) */
  T.subir = function (geo, inst) {
    const g = G.g, vao = g.createVertexArray(); g.bindVertexArray(vao);
    const at = (loc, data, size) => { const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW);
      g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, size, g.FLOAT, false, 0, 0); return b; };
    at(0, geo.p, 3); at(1, geo.n, 3); at(2, geo.c, 3); if (geo.x) at(3, geo.x, geo.xs || 4);
    if (geo.j) { at(8, geo.j, 4); at(9, geo.w, 4); }                                 // piel: 4 huesos y 4 pesos por vértice
    let n = 1;
    if (inst) {
      const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, inst, g.STATIC_DRAW);
      for (let k = 0; k < 4; k++) { g.enableVertexAttribArray(4 + k); g.vertexAttribPointer(4 + k, 4, g.FLOAT, false, 64, k * 16); g.vertexAttribDivisor(4 + k, 1); }
      n = inst.length / 16;
    }
    const ib = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, geo.i, g.STATIC_DRAW);
    g.bindVertexArray(null);
    return { vao, ni: geo.i.length, it: geo.i instanceof Uint32Array ? g.UNSIGNED_INT : g.UNSIGNED_SHORT, n, inst: !!inst, geo };
  };
  T.dibuja = function (M, n) {
    const g = G.g; g.bindVertexArray(M.vao); const k = n ?? M.n;
    if (M.inst || k > 1) g.drawElementsInstanced(g.TRIANGLES, M.ni, M.it, 0, k); else g.drawElements(g.TRIANGLES, M.ni, M.it, 0);
    g.bindVertexArray(null); G.stats.draws++; G.stats.tris += M.ni / 3 * k;
  };
  /* triángulo de pantalla completa (sin atributos: gl_VertexID) */
  T.pantalla = function () { const g = G.g; if (!G.vEmpty) G.vEmpty = g.createVertexArray(); g.bindVertexArray(G.vEmpty); g.drawArrays(g.TRIANGLES, 0, 3); g.bindVertexArray(null); };
  /* textura de destino: 'rgba' (8 bits) o 'depth' (24 bits, se lee con NEAREST) */
  T.tex = function (w, h, kind = 'rgba', filt) {
    const g = G.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t);
    if (kind === 'depth') g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT24, w, h, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, null);
    else g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
    const f = kind === 'depth' ? g.NEAREST : (filt || g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, f); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, f);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    return t;
  };
  /* búfer de cuadro con colores (lista de texturas) y profundidad */
  T.fbo = function (w, h, nColor, depth = true) {
    const g = G.g, f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f);
    const col = [], att = [];
    for (let i = 0; i < nColor; i++) { const t = T.tex(w, h); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, t, 0); col.push(t); att.push(g.COLOR_ATTACHMENT0 + i); }
    let dep = null; if (depth) { dep = T.tex(w, h, 'depth'); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, dep, 0); }
    g.drawBuffers(att.length ? att : [g.NONE]);
    const st = g.checkFramebufferStatus(g.FRAMEBUFFER); if (st !== g.FRAMEBUFFER_COMPLETE) console.warn('Tinta3D: búfer incompleto', st);
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    return { f, col, dep, w, h, att };
  };
  T.fboLibera = function (F) { if (!F) return; const g = G.g; g.deleteFramebuffer(F.f); for (const t of F.col) g.deleteTexture(t); if (F.dep) g.deleteTexture(F.dep); };
  T.destino = function (F) { const g = G.g; if (F) { g.bindFramebuffer(g.FRAMEBUFFER, F.f); g.viewport(0, 0, F.w, F.h); } else { g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, G.w, G.h); } };
})(T3D);
