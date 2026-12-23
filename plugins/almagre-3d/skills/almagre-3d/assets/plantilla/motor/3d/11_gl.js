/* =====================================================================
   3D · WebGL2 mínimo: contexto, programas, uniformes por nombre, texturas desde lienzos y búferes de dibujo. Las texturas se suben siempre por la unidad 15, para no pisar las que ya están puestas.
   El 3D se pinta en GLC (lienzo aparte) y se copia al lienzo 2D de la película (cv): diálogos, rótulos,
   transiciones y herramientas/video.py siguen funcionando igual.
   ===================================================================== */
const GLC = document.createElement('canvas');
/* GLK cambia si el navegador pierde y recupera la gráfica: lo subido con una clave vieja se vuelve a subir */
let GLK = null, gl = null, GLX = {}, GLINFO = '', GLSOFT = false, VAO0 = null;
/* niveles de calidad: solo cambian el acabado, nunca lo que pasa. msaa, tamaño de sombra, pasos del haz, muestras de AO, escala interna */
const CALIDADES = {
  alta: { msaa: 4, sombra: 2048, haz: 28, ao: 12, esc: 1, dof: 28 },
  media: { msaa: 4, sombra: 1536, haz: 16, ao: 8, esc: .85, dof: 18 },
  baja: { msaa: 0, sombra: 1024, haz: 8, ao: 5, esc: .66, dof: 10 },
};
let CAL = { ...CALIDADES.alta, nombre: 'alta' };
function calidad(n) { CAL = { ...CALIDADES[n], nombre: n }; if (gl) CAL.msaa = Math.min(CAL.msaa, gl.getParameter(gl.MAX_SAMPLES)); RT.w = 0; }
function glInit() {
  gl = GLC.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('Esta película necesita WebGL2 (un navegador de 2021 o posterior con la aceleración activada).');
  for (const e of ['EXT_color_buffer_float', 'EXT_color_buffer_half_float', 'OES_texture_float_linear', 'EXT_texture_filter_anisotropic']) GLX[e] = gl.getExtension(e);
  if (!GLX.EXT_color_buffer_float && !GLX.EXT_color_buffer_half_float) throw new Error('Falta EXT_color_buffer_float: esta gráfica no puede dibujar en coma flotante.');
  const d = gl.getExtension('WEBGL_debug_renderer_info'); GLINFO = String(gl.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); GLSOFT = /swiftshader|llvmpipe|software/i.test(GLINFO);
  GLK = {}; VAO0 = gl.createVertexArray(); PROGS.clear(); TEXS = new WeakMap(); TEX1 = null; RT = { w: 0 }; calidad(CAL.nombre);
}
/* ---------- programas ---------- */
const PROGS = new Map(), GLSL = { cab: '#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler3D;\nprecision highp sampler2DArrayShadow;\n' };
function programa(nom, vs, fs, defs = '') {
  const key = nom + '|' + defs; let P = PROGS.get(key); if (P) return P;
  const D = defs.split(' ').filter(Boolean).map(d => '#define ' + d.replace('=', ' ') + '\n').join('');
  const sh = (tipo, src) => { const s = gl.createShader(tipo), code = GLSL.cab + D + src; gl.shaderSource(s, code); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) { const log = gl.getShaderInfoLog(s) || '', n = +(/0:(\d+)/.exec(log) || [])[1] || 1; throw new Error(`shader ${nom} [${defs}]: ${log}\n` + code.split('\n').slice(Math.max(0, n - 3), n + 2).map((l, i) => `${Math.max(0, n - 3) + i + 1}: ${l}`).join('\n')); }
    return s; };
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, '#define FRAG\n' + fs));
  ['aPos', 'aNor', 'aUV', 'aCol', 'iM0', 'iM1', 'iM2', 'iCol'].forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`enlace ${nom}: ` + gl.getProgramInfoLog(p));
  P = { p, u: {}, nom }; let unidad = 0; gl.useProgram(p);
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i), nm = a.name.replace(/\[0\]$/, ''), l = gl.getUniformLocation(p, a.name), u = { l, t: a.type, n: a.size };
    if ([gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_2D_ARRAY_SHADOW, gl.SAMPLER_2D_ARRAY].includes(a.type)) { u.s = unidad; u.dim = a.type === gl.SAMPLER_2D ? gl.TEXTURE_2D : a.type === gl.SAMPLER_3D ? gl.TEXTURE_3D : gl.TEXTURE_2D_ARRAY; gl.uniform1i(l, unidad++); }
    P.u[nm] = u; }
  PROGS.set(key, P); return P;
}
/* pone uniformes por nombre; los que el programa no usa se ignoran */
function uni(P, o) {
  for (const k in o) { const u = P.u[k], v = o[k]; if (!u || v === undefined || v === null) continue;
    if (u.s !== undefined) { gl.activeTexture(gl.TEXTURE0 + u.s); gl.bindTexture(u.dim, v); continue; }
    switch (u.t) {
      case gl.FLOAT: u.n > 1 ? gl.uniform1fv(u.l, v) : gl.uniform1f(u.l, v); break;
      case gl.FLOAT_VEC2: gl.uniform2fv(u.l, v); break; case gl.FLOAT_VEC3: gl.uniform3fv(u.l, v); break; case gl.FLOAT_VEC4: gl.uniform4fv(u.l, v); break;
      case gl.FLOAT_MAT4: gl.uniformMatrix4fv(u.l, false, v); break; case gl.INT: case gl.BOOL: u.n > 1 ? gl.uniform1iv(u.l, v) : gl.uniform1i(u.l, v); break;
    } }
}
/* ---------- texturas ---------- */
let TEXS = new WeakMap(), TEX1 = null, TEXMEM = 0;
function tex1() { if (!TEX1) { TEX1 = gl.createTexture(); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, TEX1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); } return TEX1; }
/* lienzo → textura sRGB con mipmaps y filtro anisótropo (nada de dientes ni muaré en los suelos rasantes). o.pixel: sin suavizar.
   o.vivo: se vuelve a subir en cada cuadro (un lienzo que se repinta) */
function texDe(c, o = {}) {
  let T = TEXS.get(c); if (T && (!o.vivo || T.cuadro === EST.cuadro)) return T.t;
  if (!T) { T = { t: gl.createTexture() }; TEXS.set(c, T); TEXMEM += c.width * c.height * 4 * (o.pixel ? 1 : 1.33); }
  T.cuadro = EST.cuadro; gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, T.t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, c);
  const w = o.repite === false ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
  if (o.pixel) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
  else { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const A = GLX.EXT_texture_filter_anisotropic; if (A) gl.texParameterf(gl.TEXTURE_2D, A.TEXTURE_MAX_ANISOTROPY_EXT, GLSOFT ? 4 : 8); }
  return T.t;
}
/* ---------- búferes ---------- */
let RT = { w: 0 };
function texRT(w, h, fi, fo, ti, fil) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, fi, w, h, 0, fo, ti, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, fil], [gl.TEXTURE_MAG_FILTER, fil], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
function fbo(w, h, o = {}) {
  const F = { w, h, f: gl.createFramebuffer(), rb: [] }; gl.bindFramebuffer(gl.FRAMEBUFFER, F.f);
  const fi = o.byte ? gl.RGBA8 : gl.RGBA16F, ti = o.byte ? gl.UNSIGNED_BYTE : gl.HALF_FLOAT;
  if (o.ms) { const c = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, o.ms, fi, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); F.rb.push(c); }
  else { F.c = texRT(w, h, fi, gl.RGBA, ti, o.byte ? gl.NEAREST : gl.LINEAR); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, F.c, 0); }
  if (o.z === 'tex') { F.z = texRT(w, h, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.NEAREST); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, F.z, 0); }
  else if (o.z) { const z = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, z); if (o.ms) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, o.ms, gl.DEPTH_COMPONENT24, w, h); else gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z); F.rb.push(z); }
  const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER); if (st !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) throw new Error('búfer incompleto 0x' + st.toString(16));
  return F;
}
function fboFuera(F) { if (!F) return; gl.deleteFramebuffer(F.f); if (F.c) gl.deleteTexture(F.c); if (F.z) gl.deleteTexture(F.z); F.rb.forEach(r => gl.deleteRenderbuffer(r)); }
function aFbo(F) { gl.bindFramebuffer(gl.FRAMEBUFFER, F ? F.f : null); gl.viewport(0, 0, F ? F.w : GLC.width, F ? F.h : GLC.height); }
/* pasada a pantalla completa con un triángulo (sin geometría) */
const VS_LLENA = 'out vec2 vUV; void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); vUV = p; gl_Position = vec4(p * 2. - 1., 0., 1.); }';
function pasada(P, F, u) { aFbo(F); gl.useProgram(P.p); uni(P, u); gl.bindVertexArray(VAO0); gl.drawArrays(gl.TRIANGLES, 0, 3); EST.llamadas++; }
/* contadores del cuadro (los lee el inspector) */
const EST = { llamadas: 0, tris: 0, cuadro: 0 };
