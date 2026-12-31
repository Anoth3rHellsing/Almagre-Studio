/* =====================================================================
   LA ÚLTIMA TARDE · UTILERÍA 3D
   La tela de cuadros (doblada en la boca, extendida en el suelo o anudada en saco), las bayas, el arbusto, las setas y el tronco.
   La tela es una malla de 15 × 15 que se recalcula cada cuadro desde dos formas: extendida sobre el suelo y colgando como saco
   de un nudo. Todo lo que está sobre la tela se coloca en sus coordenadas (u, v), así se mueve con ella.
   ===================================================================== */
/* ---------- búferes que cambian cada cuadro ---------- */
function glDyn(key, P, est, idx, din, nmax) {
  if (GLX.M[key]) return GLX.M[key];
  const g = GLX.g, vao = g.createVertexArray(), B = {}; g.bindVertexArray(vao); let cnt = 0;
  const bind = (name, data, size, div, usage) => { const loc = g.getAttribLocation(P.p, name); if (loc < 0) return null; const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, data, usage); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, size, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(loc, div || 0); return b; };
  for (const n in est) { const [d, sz, dv] = est[n]; bind(n, d, sz, dv, g.STATIC_DRAW); if (!dv) cnt = d.length / sz; }
  for (const n in din) { const [sz, dv] = din[n]; B[n] = bind(n, new Float32Array(sz * nmax), sz, dv, g.DYNAMIC_DRAW); }
  let ni = 0; if (idx) { const b = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, b); g.bufferData(g.ELEMENT_ARRAY_BUFFER, idx, g.STATIC_DRAW); ni = idx.length; }
  g.bindVertexArray(null);
  const M = { vao, cnt, ni, n: 1, set(name, data) { if (!B[name]) return; g.bindBuffer(g.ARRAY_BUFFER, B[name]); g.bufferSubData(g.ARRAY_BUFFER, 0, data); } };
  return GLX.M[key] = M;
}
/* ---------- piezas sencillas ---------- */
function utEsfera(nu = 10, nv = 7) { const P = [], N = [], G = []; for (let a = 0; a < nv; a++) for (let b = 0; b < nu; b++) { const q = (u, v) => { const th = u / nv * PI, ph = v / nu * TAU; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; };
    for (const [u, v] of [[a, b], [a + 1, b], [a + 1, b + 1], [a, b], [a + 1, b + 1], [a, b + 1]]) { const d = q(u, v); P.push(...d); N.push(...d); G.push(0, d[1], 0); } } return { P: new Float32Array(P), N: new Float32Array(N), G: new Float32Array(G) }; }
/* seta: pie (parte 0) y sombrero con láminas (parte 1, 2 debajo) */
function utSeta() { const P = [], N = [], G = [], s = 12, tri = (a, b, c, na, nb, nc, g) => { P.push(...a, ...b, ...c); N.push(...na, ...nb, ...nc); G.push(...g, ...g, ...g); };
  for (let i = 0; i < s; i++) { const a0 = i / s * TAU, a1 = (i + 1) / s * TAU, r0 = .022, r1 = .017, p = (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r], n = a => [Math.cos(a), 0, Math.sin(a)];
    tri(p(a0, r0, 0), p(a1, r0, 0), p(a1, r1, .075), n(a0), n(a1), n(a1), [0, 0, 0]); tri(p(a0, r0, 0), p(a1, r1, .075), p(a0, r1, .075), n(a0), n(a1), n(a0), [0, 0, 0]);
    for (let j = 0; j < 5; j++) { const t0 = j / 5 * PI / 2, t1 = (j + 1) / 5 * PI / 2, cp = (a, t) => [Math.cos(a) * Math.sin(t) * .062, .07 + Math.cos(t) * .042, Math.sin(a) * Math.sin(t) * .062], cn = (a, t) => n3([Math.cos(a) * Math.sin(t), Math.cos(t) * 1.4, Math.sin(a) * Math.sin(t)]);
      tri(cp(a0, t0), cp(a0, t1), cp(a1, t1), cn(a0, t0), cn(a0, t1), cn(a1, t1), [1, 0, 0]); tri(cp(a0, t0), cp(a1, t1), cp(a1, t0), cn(a0, t0), cn(a1, t1), cn(a1, t0), [1, 0, 0]); }
    tri([0, .065, 0], [Math.cos(a1) * .062, .07, Math.sin(a1) * .062], [Math.cos(a0) * .062, .07, Math.sin(a0) * .062], [0, -1, 0], [0, -1, 0], [0, -1, 0], [2, 0, 0]); }
  return { P: new Float32Array(P), N: new Float32Array(N), G: new Float32Array(G) }; }
/* hoja: un rombo con nervio (parte 0) */
function utHoja() { const P = [0, 0, 0, .5, .32, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, -.5, .32, 0], G = [0, .5, 0, 0, 1, .32, 0, .5, 1, 0, .5, 0, 0, .5, 1, 0, 0, .32]; return { P: new Float32Array(P), N: new Float32Array(18).map((_, i) => i % 3 === 2 ? 1 : 0), G: new Float32Array(G) }; }
/* tronco caído: cilindro con corteza */
function utTronco() { const P = [], N = [], G = [], s = 14, L = 2.6, r = .2; for (let i = 0; i < s; i++) for (let j = 0; j < 8; j++) { const a0 = i / s * TAU, a1 = (i + 1) / s * TAU, x0 = j / 8 * L - L / 2, x1 = (j + 1) / 8 * L - L / 2, rr = x => r * (1 - .1 * Math.abs(x) / L),
    p = (a, x) => [x, Math.sin(a) * rr(x), Math.cos(a) * rr(x)], n = a => [0, Math.sin(a), Math.cos(a)];
    for (const [a, x] of [[a0, x0], [a1, x0], [a1, x1], [a0, x0], [a1, x1], [a0, x1]]) { P.push(...p(a, x)); N.push(...n(a)); G.push(3, a / TAU, x); } }
  for (const sx of [-1, 1]) for (let i = 0; i < s; i++) { const a0 = i / s * TAU, a1 = (i + 1) / s * TAU, x = sx * L / 2, R = r * .9; for (const [a, rr] of [[0, 0], [a0, R], [a1, R]]) { P.push(x, Math.sin(a) * rr, Math.cos(a) * rr); N.push(sx, 0, 0); G.push(4, rr / R, 0); } }
  return { P: new Float32Array(P), N: new Float32Array(N), G: new Float32Array(G) }; }
/* ---------- shader común de la utilería: iA = (x, y, z, escala) · iB = (giro, clase, tono, inclina) ---------- */
const UT_VS = `#version 300 es
precision highp float; in vec3 aP,aN,aG; in vec4 iA,iB; uniform mat4 uVP; uniform float uT,uWind; out vec3 vW,vN,vG; out vec2 vK;
void main(){ float c=cos(iB.x),s=sin(iB.x); vec3 p=aP*iA.w; vec3 n=aN; if(iB.y>.5&&iB.y<1.5){ float ca=cos(iB.w),sa=sin(iB.w); p=vec3(p.x,p.y*ca-p.z*sa,p.y*sa+p.z*ca); n=vec3(n.x,n.y*ca-n.z*sa,n.y*sa+n.z*ca); p+=vec3(0.,0.,1.)*sin(uT*2.+iA.x*9.+iA.z*7.)*.012*uWind*aG.z; }
  p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; vW=iA.xyz+p; vN=n; vG=aG; vK=iB.yz; gl_Position=uVP*vec4(vW,1.); }`;
const UT_FS = `#version 300 es
${GL_COMUN}${GL_LUZ}
in vec3 vW,vN,vG; in vec2 vK; out vec4 o;
void main(){ vec3 n=normalize(vN); vec3 v=normalize(uCP-vW); if(!gl_FrontFacing) n=-n; float k=vK.x, tono=vK.y; vec3 alb; float sp=0.; float tr=0.;
  if(k<.5){ alb=mix(vec3(.42,.02,.04),vec3(.16,.02,.10),tono); alb*=.8+.3*vn(vW.xz*300.); sp=1.; }                                       /* baya */
  else if(k<1.5){ vec2 u=vG.yz; if(abs(u.x-.5)*2.>sin(u.y*3.1416)*1.02) discard; alb=mix(vec3(.02,.05,.02),vec3(.06,.10,.035),tono)*(1.-.4*smoothstep(.03,.0,abs(u.x-.5))); tr=1.; } /* hoja */
  else if(k<2.5){ float part=vG.x; alb=part<.5?vec3(.78,.72,.60)*(.85+.2*vn(vW.xy*90.)):part<1.5?mix(vec3(.38,.20,.09),vec3(.62,.34,.12),tono)*(.8+.35*vn(vW.xz*60.)):vec3(.62,.55,.44)*(.7+.3*sin(atan(vW.z,vW.x)*60.)); } /* seta */
  else { if(vG.x<3.5){ float b=vn(vec2(vG.y*30.,vG.z*6.))*.6+vn(vec2(vG.y*90.,vG.z*20.))*.4; alb=mix(vec3(.10,.07,.05),vec3(.22,.17,.12),b); alb=mix(alb,vec3(.06,.10,.03),smoothstep(.2,.8,n.y+b*.4-.3)*.8); } else { float r=vG.y; alb=mix(vec3(.45,.33,.22),vec3(.30,.20,.12),step(.5,fract(r*7.)))*(.8+.3*vn(vW.yz*40.)); } } /* tronco */
  vec3 c=luz(alb,n,1.,1.); if(sp>0.) c+=uSunC*pow(max(dot(reflect(-v,n),uSun),0.),60.)*.5+cielo(reflect(-v,n))*.05; if(tr>0.) c+=alb*uSunC*pow(max(dot(-v,uSun),0.),3.)*.9;
  o=fin(niebla(c,vW)); }`;
function utProg() { return glProg('utileria', UT_VS, UT_FS); }
/* un grupo de instancias que cambia cada cuadro: lista de [x, y, z, escala, giro, clase, tono, inclina] */
function utDraw(key, geo, items, U) {
  if (!items.length) return; const P = utProg(), nmax = 512, M = glDyn('ut-' + key, P, { aP: [geo.P, 3], aN: [geo.N, 3], aG: [geo.G, 3] }, null, { iA: [4, 1], iB: [4, 1] }, nmax);
  const n = Math.min(nmax, items.length), A = new Float32Array(n * 4), B = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const q = items[i]; A.set(q.slice(0, 4), i * 4); B.set(q.slice(4, 8), i * 4); }
  M.set('iA', A); M.set('iB', B); M.n = n; glUse(P, U); glDraw(M);
}
const UT_GEO = {}; function utGeo(n) { return UT_GEO[n] || (UT_GEO[n] = n === 'baya' ? utEsfera() : n === 'seta' ? utSeta() : n === 'hoja' ? utHoja() : utTronco()); }

/* ---------- la tela ---------- */
const TELA_N = 15, TELA_S = .78;
/* forma: {g (0 extendida … 1 saco), centro [x,z], yaw, alt (fn suelo), nudo [x,y,z], hondo, ancho, vaiv (balanceo, rad), dir (yaw del vaivén)} */
function telaForma(f, t) {
  const n = TELA_N, out = new Float32Array(n * n * 3), cy = Math.cos(f.yaw || 0), sy = Math.sin(f.yaw || 0);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = i / (n - 1), v = j / (n - 1), lx = (u - .5) * TELA_S, lz = (v - .5) * TELA_S;
    /* extendida: sobre el suelo, con arrugas */
    const x = f.centro[0] + lx * cy + lz * sy, z = f.centro[1] - lx * sy + lz * cy, A = [x, (f.alt ? f.alt(x, z) : 0) + .012 + .012 * N2(u * 5 + 3, v * 5) * Math.min(1, (1 - f.g) * 3), z];
    /* saco: el borde se junta en el nudo, el centro cuelga */
    const r = Math.max(Math.abs(u - .5), Math.abs(v - .5)) * 2, s = 1 - r, a = Math.atan2(v - .5, u - .5) + (f.yaw || 0), w = (f.ancho ?? .16) * Math.pow(Math.sin(PI * Math.min(1, s * 1.08)), .75) * (1 + .12 * N2(a * 2, 7));
    let off = [Math.cos(a) * w, -(f.hondo ?? .22) * (1 - Math.pow(1 - s, 2)), -Math.sin(a) * w];
    if (r > .9) off[1] += (r - .9) * .5;                                       /* las puntas del nudo, hacia arriba */
    const va = f.vaiv || 0, dy = f.dir || 0; if (va) { const ax = [Math.sin(dy), 0, Math.cos(dy)]; off = v3rot(off, [0, 0, 0], ax, va); }
    const K = f.nudo || A, Bp = v3.add(K, off);
    /* al juntarse, el borde llega antes que el centro */
    const e = sm(clamp((f.g * 1.35) - s * .35));
    const p = v3.lerp(A, Bp, e); out.set(p, (j * n + i) * 3);
  }
  return out;
}
function telaNormales(P) { const n = TELA_N, N = new Float32Array(P.length), at = (i, j) => { i = clamp(i, 0, n - 1); j = clamp(j, 0, n - 1); const k = (j * n + i) * 3; return [P[k], P[k + 1], P[k + 2]]; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) N.set(n3(v3.cross(v3.sub(at(i, j + 1), at(i, j - 1)), v3.sub(at(i + 1, j), at(i - 1, j)))), (j * n + i) * 3); return N; }
const TELA_FS = `#version 300 es
${GL_COMUN}${GL_LUZ}
in vec3 vW,vN; in vec2 vU; out vec4 o;
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec2 u=vU*7.; float a=smoothstep(.42,.5,abs(fract(u.x)-.5)), b=smoothstep(.42,.5,abs(fract(u.y)-.5)); float th=smoothstep(.06,.0,abs(fract(u.x*2.+.25)-.5)-.17)*.5+smoothstep(.06,.0,abs(fract(u.y*2.+.25)-.5)-.17)*.5;
  vec3 alb=vec3(.42,.10,.07); alb=mix(alb,vec3(.10,.16,.10),max(a,b)*.7); alb=mix(alb,vec3(.60,.52,.36),th*.35); alb*=.7+.45*vn(vU*180.)*vn(vU*40.+3.); alb=mix(alb,vec3(.30,.25,.20),smoothstep(.45,.5,max(abs(vU.x-.5),abs(vU.y-.5)))*.6);
  vec3 c=luz(alb,n,1.,1.); vec3 v=normalize(uCP-vW); c+=alb*uSunC*pow(max(dot(-v,uSun),0.),3.)*.35; o=fin(niebla(c,vW)); }`;
const TELA_VS = `#version 300 es
precision highp float; in vec3 aP,aN; in vec2 aU; uniform mat4 uVP; out vec3 vW,vN; out vec2 vU; void main(){ vW=aP; vN=aN; vU=aU; gl_Position=uVP*vec4(aP,1.); }`;
function telaDraw(f, t, U) {
  const n = TELA_N, P = glProg('tela', TELA_VS, TELA_FS);
  if (!telaDraw.I) { const I = [], UV = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) UV.push(i / (n - 1), j / (n - 1)); for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); } telaDraw.I = new Uint32Array(I); telaDraw.UV = new Float32Array(UV); }
  const M = glDyn('tela', P, { aU: [telaDraw.UV, 2] }, telaDraw.I, { aP: [3, 0], aN: [3, 0] }, n * n);
  const pos = telaForma(f, t); M.set('aP', pos); M.set('aN', telaNormales(pos)); M.cnt = n * n; glUse(P, U); glDraw(M);
  return pos;
}
/* un punto de la tela (u, v) en el mundo, con la forma actual */
function telaEn(pos, u, v) { const n = TELA_N, i = clamp(Math.round(u * (n - 1)), 0, n - 1), j = clamp(Math.round(v * (n - 1)), 0, n - 1), k = (j * n + i) * 3; return [pos[k], pos[k + 1], pos[k + 2]]; }

/* ---------- sombras de contacto: manchas oscuras pegadas al suelo bajo el cuerpo y bajo cada pie ----------
   Sin ellas el lobo flota. Cada mancha es [x, z, radio a lo largo, radio a lo ancho, giro, opacidad];
   alt(x, z) da la altura del suelo. Se mezcla solo el color: el alfa del FBO lo usan los rayos de luz. */
const SOM_N = 7, SOM_MAX = 24;
const SOM_VS = `#version 300 es
precision highp float; in vec3 aP; in vec3 aS; uniform mat4 uVP; out vec3 vS; void main(){ vS=aS; gl_Position=uVP*vec4(aP,1.); }`;
const SOM_FS = `#version 300 es
precision highp float; in vec3 vS; out vec4 o; void main(){ float r=length(vS.xy); float a=vS.z*(1.-smoothstep(.15,1.,r)); o=vec4(0.,0.,0.,a*a*(3.-2.*a)); }`;
function sombrasDraw(lista, alt, U) {
  const g = GLX.g, P = glProg('sombra', SOM_VS, SOM_FS), n = SOM_N, nv = n * n;
  if (!sombrasDraw.I) { const I = []; for (let b = 0; b < SOM_MAX; b++) for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = b * nv + j * n + i; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); } sombrasDraw.I = new Uint32Array(I); }
  const M = glDyn('sombras', P, {}, sombrasDraw.I, { aP: [3, 0], aS: [3, 0] }, nv * SOM_MAX);
  const L = lista.slice(0, SOM_MAX), Pp = new Float32Array(nv * SOM_MAX * 3), S = new Float32Array(nv * SOM_MAX * 3);
  L.forEach(([x, z, ra, rb, yaw, a], b) => { const c = Math.cos(yaw), s = Math.sin(yaw);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1, v = j / (n - 1) * 2 - 1, X = x + c * u * ra - s * v * rb, Z = z - s * u * ra - c * v * rb, k = b * nv + j * n + i;
      Pp.set([X, alt(X, Z) + .012, Z], k * 3); S.set([u, v, a], k * 3); } });
  M.set('aP', Pp); M.set('aS', S); M.ni = L.length * (n - 1) * (n - 1) * 6;
  g.enable(g.BLEND); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE); g.depthMask(false);
  glUse(P, U); glDraw(M);
  g.depthMask(true); g.disable(g.BLEND);
}
/* las manchas de un lobo: el cuerpo (más ancha si está echado o de costado) y los cuatro pies cuando pisan */
function loboSombras(L, alt, k = 1, tumbado = 0) {
  const c = loboPunto(L, 'S'), f = fwd(L), yaw = Math.atan2(-f[2], f[0]), out = [];
  const pecho = loboPunto(L, 'C'), cad = loboPunto(L, 'P'), m = v3.lerp(pecho, cad, .5), h = Math.max(0, m[1] - alt(m[0], m[2]));
  out.push([m[0], m[2], .62 + .15 * tumbado, .24 + .18 * tumbado, yaw, k * (.55 - Math.min(.3, h * .25))]);
  for (const p of ['PaL', 'PaR', 'HqL', 'HqR']) { const q = loboPunto(L, p), hp = Math.max(0, q[1] - alt(q[0], q[2])); if (hp < .2) out.push([q[0], q[2], .075, .06, yaw, k * .6 * (1 - hp / .2)]); }
  return out;
}
