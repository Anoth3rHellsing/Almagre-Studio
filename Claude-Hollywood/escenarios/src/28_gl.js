/* =====================================================================
   ESCENARIOS · GPU: entornos con WebGL2 nativo (sin librerías) pintados dentro del lienzo 2D de siempre
   Para lo que el Canvas 2D no alcanza: mar abierto con oleaje de verdad y bosque denso con miles de árboles, hierba y niebla.
   La escena se dibuja en un lienzo WebGL2 aparte (GLX.c) y se pega en ctx con drawImage; encima sigue funcionando todo
   el motor (personajes pixel, diálogos, luces, postFx). Todo es función de t: sin estado entre cuadros.
     glMar(t, o)     · mar: cielo con sol y nubes, olas con dispersión real, espuma en las crestas, luz que atraviesa la ola,
                       destellos del sol, islas al horizonte y bruma. o = {preset:'tarde'|'tormenta'|'noche', cam, k, olas, islas}
     glBosque(t, o)  · bosque: terreno con sendero, pinos con pisos de ramas que se mecen, rocas con musgo, hierba al viento,
                       niebla de altura, rayos de luz entre los troncos y luciérnagas. o = {preset:'oscuro'|'dia', cam, k, seed, claros}
   Las dos aceptan o.extra(C, U): se llama con la escena ya pintada y el búfer de profundidad vivo, para meter geometría propia
   (personajes 3D, utilería) que se ordena con el entorno. glMar con o.playa = {z0, pend, curva} añade la orilla de arena.
   Cámara propia en METROS con y hacia ARRIBA (no es el contrato en cm de 10_mundo.js): o.cam = {p:[x,y,z], at:[x,y,z], fov, roll}.
   glOk() dice si hay WebGL2; si no, las dos funciones pintan un degradado y avisan una vez por consola.
   ===================================================================== */
const GLX = { c: null, g: null, ok: false, tried: false, P: {}, M: {}, fb: null, k: 1, w: 0, h: 0, warned: false };
function glOk() {
  if (GLX.tried) return GLX.ok; GLX.tried = true;
  GLX.c = mk(2, 2);
  try { GLX.g = GLX.c.getContext('webgl2', { antialias: false, alpha: false, depth: true, preserveDrawingBuffer: true, premultipliedAlpha: false }); } catch (e) { GLX.g = null; }
  GLX.ok = !!GLX.g; return GLX.ok;
}
function glSize(k) {
  const w = Math.max(16, Math.round(W * k)), h = Math.max(16, Math.round(H * k));
  if (w !== GLX.w || h !== GLX.h) { GLX.c.width = GLX.w = w; GLX.c.height = GLX.h = h; if (GLX.fb) glFboFree(); }
  GLX.g.viewport(0, 0, w, h);
}
function glNone(t, top, bot) {
  if (!GLX.warned) { GLX.warned = true; console.warn('28_gl: este navegador no tiene WebGL2; se pinta un degradado en su lugar'); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
}
/* pega el lienzo GPU en el 2D (a pantalla completa) */
function glPaste() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(GLX.c, 0, 0, W, H); ctx.restore(); T0(); }

/* ---------- programas, uniformes y mallas ---------- */
function glProg(key, vs, fs) {
  if (GLX.P[key]) return GLX.P[key];
  const g = GLX.g, sh = (ty, src) => { const s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) { const L = g.getShaderInfoLog(s); console.error('28_gl ' + key + ':\n' + L); throw new Error('28_gl: no compila ' + key); } return s; };
  const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, vs)); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p)); throw new Error('28_gl: no enlaza ' + key); }
  return GLX.P[key] = { p, loc: {} };
}
function glUse(P, U) {
  const g = GLX.g; g.useProgram(P.p); let unit = 0;
  for (const k in U) {
    let l = P.loc[k]; if (l === undefined) l = P.loc[k] = g.getUniformLocation(P.p, k); if (l === null) continue;
    const v = U[k];
    if (typeof v === 'number') g.uniform1f(l, v);
    else if (v && v.tex) { g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, v.tex); g.uniform1i(l, unit++); }
    else if (v.length === 16) g.uniformMatrix4fv(l, false, v);
    else if (v.length === 2) g.uniform2fv(l, v); else if (v.length === 3) g.uniform3fv(l, v); else if (v.length === 4) g.uniform4fv(l, v);
  }
}
/* malla: attrs = {nombre: [Float32Array, tamaño, divisor]} · idx = índices (Uint32Array) · n = instancias */
function glMesh(key, P, attrs, idx, n = 1) {
  if (GLX.M[key]) return GLX.M[key];
  const g = GLX.g, vao = g.createVertexArray(); g.bindVertexArray(vao); let cnt = 0;
  for (const name in attrs) {
    const [data, size, div] = attrs[name], loc = g.getAttribLocation(P.p, name); if (loc < 0) continue;
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW);
    g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, size, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(loc, div || 0); if (!div) cnt = data.length / size;
  }
  let ni = 0; if (idx) { const b = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, b); g.bufferData(g.ELEMENT_ARRAY_BUFFER, idx, g.STATIC_DRAW); ni = idx.length; }
  g.bindVertexArray(null);
  return GLX.M[key] = { vao, cnt, ni, n };
}
function glDraw(M) { const g = GLX.g; g.bindVertexArray(M.vao); if (M.ni) g.drawElementsInstanced(g.TRIANGLES, M.ni, g.UNSIGNED_INT, 0, M.n); else g.drawArraysInstanced(g.TRIANGLES, 0, M.cnt, M.n); g.bindVertexArray(null); }
const GL_TRI = new Float32Array([-1, -1, 3, -1, -1, 3]);   // un triángulo que cubre la pantalla
const GL_VQ = `#version 300 es
in vec2 aQ; out vec2 vUv; void main(){ vUv=aQ*.5+.5; gl_Position=vec4(aQ,0.,1.); }`;

/* ---------- cámara en metros (y arriba) ---------- */
function glCam(o, asp) {
  const p = o.p, at = o.at, f = n3([at[0] - p[0], at[1] - p[1], at[2] - p[2]]), r0 = o.roll || 0;
  let up = [Math.sin(r0), Math.cos(r0), 0];
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const r = n3(cr(f, up)); up = cr(r, f);
  const fy = (o.fov || 50) * Math.PI / 180, ty = Math.tan(fy / 2), tx = ty * asp, n = .1, fa = 3000;
  const V = new Float32Array([r[0], up[0], -f[0], 0, r[1], up[1], -f[1], 0, r[2], up[2], -f[2], 0,
    -(r[0] * p[0] + r[1] * p[1] + r[2] * p[2]), -(up[0] * p[0] + up[1] * p[1] + up[2] * p[2]), f[0] * p[0] + f[1] * p[1] + f[2] * p[2], 1]);
  const Pm = new Float32Array(16); Pm[0] = 1 / tx; Pm[5] = 1 / ty; Pm[10] = (fa + n) / (n - fa); Pm[11] = -1; Pm[14] = 2 * fa * n / (n - fa);
  const VP = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += Pm[k * 4 + j] * V[i * 4 + k]; VP[i * 4 + j] = s; }
  /* dónde cae en pantalla (0–1) una dirección del mundo (el sol) */
  const scr = d => { const z = d[0] * f[0] + d[1] * f[1] + d[2] * f[2]; if (z <= .01) return [-9, -9]; return [.5 + .5 * (d[0] * r[0] + d[1] * r[1] + d[2] * r[2]) / z / tx, .5 + .5 * (d[0] * up[0] + d[1] * up[1] + d[2] * up[2]) / z / ty]; };
  return { p, f, r, u: up, tan: [tx, ty], VP, scr };
}

/* ---------- GLSL compartido: ruido, cielo, nubes, tono ---------- */
const GL_COMUN = `
precision highp float;
uniform float uT; uniform vec3 uSun,uSkyA,uSkyB,uSunC,uFogC; uniform float uNube,uSunK;
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+1.),f.x),f.y); }
const mat2 RM=mat2(1.6,1.2,-1.2,1.6);
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=RM*p; a*=.5; } return s/.97; }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
vec3 srgb(vec3 c){ return pow(c,vec3(1./2.2)); }
vec3 cielo(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uSkyB,uSkyA,pow(h,.5)); float s=max(dot(d,uSun),0.);
  c+=uSunC*(pow(s,8.)*.09+pow(s,60.)*.45)*uSunK; c+=uSunC*smoothstep(.99955,.99975,s)*10.*uSunK; return c; }
vec3 nubes(vec3 d,vec3 c){ if(d.y<=0.||uNube<=0.) return c; vec2 p=d.xz/(d.y+.08)*2.2+vec2(uT*.035,uT*.012);
  float n=fbm(p*.55+fbm(p*.3)*1.2); float cv=smoothstep(.62-.35*uNube,.92,n)*smoothstep(0.,.18,d.y); float s=max(dot(d,uSun),0.);
  vec3 lit=mix(uSkyA*1.15+.08,uSunC*.9+.15,pow(s,3.)*.7)*(.65+.5*fbm(p*1.7+3.)); lit=mix(lit,uSkyB*.6,smoothstep(.75,1.,n)*.45);
  return mix(c,lit,cv*.9); }
`;

/* =====================================================================
   EL MAR
   ===================================================================== */
const GL_MAR_PRE = {
  atardecer: { sun: [-.12, .045, -1], sunC: [3.2, 1.55, .62], skyA: [.06, .12, .30], skyB: [.92, .46, .24], fog: [.46, .34, .32], deep: [.004, .035, .08], sss: [.01, .12, .13], amp: .7, chop: .6, nube: .45, foam: .9, sunK: 1, amb: [.26, .22, .28], gnd: [.10, .07, .05], fogK: .004 },
  tarde: { sun: [.05, .07, -1], sunC: [3.0, 1.75, .9], skyA: [.07, .17, .40], skyB: [.80, .48, .30], fog: [.42, .38, .40], deep: [.004, .042, .10], sss: [.01, .14, .16], amp: 1.25, chop: .7, nube: .38, foam: .9, sunK: 1 },
  tormenta: { sun: [.3, .25, -1], sunC: [1.1, 1.15, 1.2], skyA: [.17, .20, .24], skyB: [.42, .46, .50], fog: [.40, .44, .48], deep: [.006, .03, .04], sss: [.03, .14, .13], amp: 1.9, chop: .85, nube: 1, foam: 1, sunK: .15 },
  noche: { sun: [-.25, .16, -1], sunC: [.75, .85, 1.1], skyA: [.012, .022, .055], skyB: [.05, .07, .13], fog: [.05, .07, .12], deep: [.002, .008, .02], sss: [.005, .03, .05], amp: .6, chop: .5, nube: .35, foam: .35, sunK: .7 },
};
const GL_MAR_FS = `#version 300 es
${GL_COMUN}
uniform vec3 uCP,uCF,uCR,uCU; uniform vec2 uTan; uniform float uAmp,uChop,uFoam,uIslas; uniform vec3 uDeep,uSss; uniform mat4 uVP; uniform vec4 uPlaya;
in vec2 vUv; out vec4 o;
/* la orilla: alto de la arena (igual que glArena en JS, sin las dunas) y lo que se apaga el oleaje al llegar */
float arena(vec2 p){ return (p.y-uPlaya.y-uPlaya.w*sin(p.x*.045+1.))*uPlaya.z; }
float orilla(vec2 p){ return uPlaya.x>.5?smoothstep(.0,3.5,-arena(p)):1.; }
/* oleaje: ondas direccionales con la dispersión del agua profunda (w = sqrt(g k)), crestas afiladas y un leve arrastre de ruido */
float olas(vec2 p,int n){ vec2 w=p+vec2(vn(p*.031),vn(p*.031+5.2))*9.; float h=0.,a=1.,k=.09,tot=0.; vec2 dir=normalize(vec2(.55,-.84));
  for(int i=0;i<10;i++){ if(i>=n) break; float ph=dot(w,dir)*k-uT*sqrt(9.81*k)+float(i)*1.7; float s=sin(ph)*.5+.5; s=pow(s,1.+uChop*2.2);
    h+=a*s; tot+=a; dir=mat2(.80,-.60,.60,.80)*dir*(i%2==0?1.:-1.); dir=normalize(dir+vec2(.13,.07)); k*=1.86; a*=.46; }
  return (h/tot-.5)*2.*uAmp; }
float mapa(vec3 p,int n){ return p.y-olas(p.xz,n)*orilla(p.xz); }
float olasO(vec2 p,int n){ return olas(p,n)*orilla(p); }
vec3 normal(vec3 p,float e,int n){ float h=olasO(p.xz,n); return normalize(vec3(h-olasO(p.xz+vec2(e,0.),n),e,h-olasO(p.xz+vec2(0.,e),n))); }
/* islas al horizonte: siluetas por ángulo, con nieve en las cumbres */
vec4 islas(vec3 d){ float a=atan(d.x,-d.z); float m=0.; m=max(m,(.045+.030*fbm(vec2(a*9.,1.)))*smoothstep(.30,.10,abs(a+.55)));
  m=max(m,(.026+.018*fbm(vec2(a*14.,4.)))*smoothstep(.20,.06,abs(a-.42))); m=max(m,(.012+.010*fbm(vec2(a*20.,7.)))*smoothstep(.5,.2,abs(a-1.1)));
  m*=uIslas; float cov=smoothstep(m,m-.0015,d.y); float snow=smoothstep(m*.72,m*.9,d.y)*step(.03,m); return vec4(mix(vec3(.10,.12,.14),vec3(.85,.88,.92),snow*.6),cov); }
void main(){ vec2 q=vUv*2.-1.; vec3 rd=normalize(uCF+q.x*uTan.x*uCR+q.y*uTan.y*uCU); vec3 ro=uCP; vec3 col;
  vec3 hz=normalize(vec3(rd.x,.0,rd.z)); vec3 hor=mix(cielo(vec3(hz.x,.015,hz.z)),uFogC,.35);
  float top=uAmp*1.05;
  float t0=rd.y<0.?max(0.,(ro.y-top)/-rd.y):1e9;
  float zd=1.;
  if(rd.y>=0.||t0>2600.){ col=nubes(rd,cielo(rd)); vec4 il=islas(rd); il.rgb=mix(il.rgb,uFogC,.55); col=mix(col,il.rgb*(.35+.65*uSunC.r*.25),il.a); }
  else { float t1=min(2600.,(ro.y+top)/-rd.y); float a=t0,b=t1,pa=mapa(ro+rd*a,4); bool hit=false;
    float s0=max(t0,.4); a=s0; pa=mapa(ro+rd*a,4); for(int i=1;i<=56;i++){ float tt=s0*pow(t1/s0,float(i)/56.); float pv=mapa(ro+rd*tt,4); if(pv<0.){ b=tt; hit=true; break; } a=tt; pa=pv; }
    for(int i=0;i<6;i++){ float m=.5*(a+b); if(mapa(ro+rd*m,4)<0.) b=m; else a=m; }
    float t=.5*(a+b); vec3 p=ro+rd*t;
    float fd=clamp(t/600.,0.,1.); int nn=int(mix(9.,4.,fd)); vec3 n=normal(p,max(.03,t*.0016),nn); n=normalize(mix(n,vec3(0,1,0),smoothstep(.2,1.,fd)*.6));
    float hh=clamp((p.y+uAmp)/(2.*uAmp),0.,1.);
    float fr=.02+.98*pow(1.-max(dot(n,-rd),0.),5.); fr=min(fr,.65);
    vec2 rp=p.xz*2.3+vec2(uT*.4,-uT*.25); vec2 rg=vec2(vn(rp+vec2(.05,0.))-vn(rp-vec2(.05,0.)),vn(rp+vec2(0.,.05))-vn(rp-vec2(0.,.05)))*3.; n=normalize(n+vec3(rg.x,0.,rg.y)*.35*(1.-fd));
    vec3 rf=reflect(rd,n); rf.y=abs(rf.y); vec3 sk=nubes(rf,cielo(rf))*mix(.55,1.,smoothstep(.0,.35,rf.y));
    float dif=max(dot(n,uSun),0.)*.5+.5; vec3 body=uDeep*(.6+.6*dif)*(1.+uSunC*.12);
    float sssK=pow(max(dot(rd,vec3(uSun.x,0.,uSun.z)),0.)*.5+.5,3.)*hh*hh; body+=uSss*sssK*(1.2+.6*uSunK)*(1.-.75*max(dot(n,-rd),0.));
    col=mix(body,sk,fr);
    vec3 H=normalize(uSun-rd); float sp=pow(max(dot(n,H),0.),700.)*24.+pow(max(dot(n,H),0.),90.)*.55; col+=uSunC*sp*uSunK*(1.-fd*.5);
    /* espuma: en las crestas, rota en encaje por el ruido; y las estelas que dejan al romper */
    float fz=vn(p.xz*.9+uT*.15)*.6+vn(p.xz*3.1-uT*.2)*.4; float lace=smoothstep(.35,.75,vn(p.xz*1.7+vec2(uT*.3,0.))+vn(p.xz*6.+3.)*.5-.25);
    float pat=smoothstep(.42,.72,vn(p.xz*2.2+vec2(uT*.2,0.))*.6+vn(p.xz*7.3)*.4); float foam=smoothstep(.80,.97,hh+(fz-.5)*.2)*pat*uFoam; foam=max(foam,smoothstep(.70,.88,hh)*lace*pat*.35*uFoam); foam*=1.-fd*.85;
    vec3 fc=vec3(.80,.85,.87)*(.45+.55*max(dot(n,uSun),0.))*(.55+.45*uSunC.g*.35)+uSkyA*.25; col=mix(col,fc,clamp(foam,0.,.95));
    if(uPlaya.x>.5){ float wd=-arena(p.xz); vec3 sand=vec3(.62,.52,.38)*(.55+.45*dif); float sh=exp(-max(wd,0.)*1.6); col=mix(col,mix(sand*(.45+.3*uSunC.r*.3),uSss*2.2+sand*.3,.35),sh*.75);
      float band=sin(wd*7.-uT*1.4+vn(p.xz*.3)*4.)*.5+.5; float sw=smoothstep(.75,.95,band)*smoothstep(1.4,.15,wd)*(.4+.6*vn(p.xz*2.+uT*.2)); sw=max(sw,smoothstep(.22,.0,wd)*(.6+.4*vn(p.xz*5.)));
      col=mix(col,vec3(.86,.88,.88)*(.5+.5*dif)+uSunC*.06,clamp(sw,0.,1.)*.85); }
    float fog=1.-exp(-t*.0007); col=mix(col,hor,fog); vec4 cc=uVP*vec4(p,1.); zd=clamp(cc.z/cc.w*.5+.5,0.,.999999); }
  gl_FragDepth=zd;
  col=aces(col*.78); col=srgb(col); col+=(h12(gl_FragCoord.xy+uT)-.5)/255.; o=vec4(col,1.); }`;
function glMar(t, o = {}) {
  if (!glOk()) return glNone(t, '#6c8fb4', '#0b2a3a');
  const g = GLX.g, S = typeof o.preset === 'object' ? o.preset : GL_MAR_PRE[o.preset || 'tarde'], k = o.k ?? 1, PL = o.playa;
  glSize(k);
  const bob = Math.sin(t * .9) * .35 + Math.sin(t * 1.7 + 1) * .12;
  const C = glCam(o.cam || { p: [0, 2.6 + bob, -t * 2.2], at: [0, 2.0 + bob * .5, -t * 2.2 - 40], fov: 52, roll: Math.sin(t * .7) * .03 }, GLX.w / GLX.h);
  const full = !!(o.extra || PL), F = full ? glFbo() : null;
  g.bindFramebuffer(g.FRAMEBUFFER, full ? F.ms : null); g.viewport(0, 0, GLX.w, GLX.h); g.disable(g.BLEND);
  if (full) { g.enable(g.DEPTH_TEST); g.depthFunc(g.ALWAYS); g.depthMask(true); } else g.disable(g.DEPTH_TEST);
  const P = glProg('mar', GL_VQ, GL_MAR_FS), M = glMesh('tri-mar', P, { aQ: [GL_TRI, 2] });
  const sun = n3(S.sun), U = { uT: t, uSun: sun, uSunC: S.sunC, uSkyA: S.skyA, uSkyB: S.skyB, uFogC: S.fog, uNube: o.nubes ?? S.nube, uSunK: S.sunK, uCP: C.p, uCF: C.f, uCR: C.r, uCU: C.u, uTan: C.tan,
    uAmp: o.olas ?? S.amp, uChop: S.chop, uFoam: o.espuma ?? S.foam, uIslas: o.islas ?? 1, uDeep: S.deep, uSss: S.sss, uVP: C.VP, uPlaya: PL ? [1, PL.z0, PL.pend, PL.curva ?? 0] : [0, 0, 0, 0],
    uAmb: S.amb || [.3, .3, .35], uGnd: S.gnd || [.08, .07, .06], uFogK: S.fogK ?? .004, uWind: o.viento ?? 1 };
  glUse(P, U); glDraw(M);
  if (!full) return glPaste();
  g.depthFunc(g.LESS);
  if (PL) { const A = glPlayaPrep(PL), Pa = glProg('playa', GL_VS_TER, GL_FS_ARENA); glUse(Pa, U); glDraw(glMesh('playa-' + A.key, Pa, { aP: [A.P, 3], aN: [A.N, 3], aA: [A.A, 4] }, A.I)); }
  if (o.extra) o.extra(C, U);
  glResolve(C, sun, S, t, o.rayos ?? 0);
}
/* resolver el MSAA y la pasada final (rayos hacia el sol si r > 0, viñeta y grano), y pegar en el 2D */
function glResolve(C, sun, S, t, r) {
  const g = GLX.g, F = GLX.fb; g.disable(g.BLEND); g.depthMask(true); g.colorMask(true, true, true, true);
  g.bindFramebuffer(g.READ_FRAMEBUFFER, F.ms); g.bindFramebuffer(g.DRAW_FRAMEBUFFER, F.rs); g.blitFramebuffer(0, 0, GLX.w, GLX.h, 0, 0, GLX.w, GLX.h, g.COLOR_BUFFER_BIT, g.NEAREST);
  g.bindFramebuffer(g.FRAMEBUFFER, null); g.disable(g.DEPTH_TEST);
  const Pq = glProg('bq-post', GL_VQ, GL_FS_POST); glUse(Pq, { tA: { tex: F.t }, uSol: C.scr(sun), uSunC: S.sunC, uRays: r, uT: t }); glDraw(glMesh('tri-post', Pq, { aQ: [GL_TRI, 2] }));
  glPaste();
}
/* la arena: el mismo plano inclinado que ve el agua (arena() del shader) más dunas donde ya está seco */
function glArena(x, z, P) { const b = (z - P.z0 - (P.curva ?? 0) * Math.sin(x * .045 + 1)) * P.pend; return b + sm((b - .3) / 1.2) * (FBM(x * .07 + 3, z * .07, 3) * .9 + FBM(x * .3, z * .3 + 5, 2) * .12); }
const GL_PLAYAS = {};
function glPlayaPrep(P) {
  const key = [P.z0, P.pend, P.curva ?? 0, P.x0 ?? -90, P.x1 ?? 90, P.z1 ?? 60].join('_'); if (GL_PLAYAS[key]) return GL_PLAYAS[key];
  const X0 = P.x0 ?? -90, X1 = P.x1 ?? 90, Z0 = P.z0 - 14, Z1 = P.z0 + (P.z1 ?? 60), NX = 200, NZ = 150, Pp = [], N = [], A = [], I = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    const x = lerp(X0, X1, i / NX), z = Z0 + (Z1 - Z0) * Math.pow(j / NZ, 1.6), y = glArena(x, z, P), e = .4; Pp.push(x, y, z);
    N.push(...n3([(glArena(x - e, z, P) - glArena(x + e, z, P)) / (2 * e), 1, (glArena(x, z - e, P) - glArena(x, z + e, P)) / (2 * e)])); A.push(0, 0, FBM(x * .2, z * .2 + 9, 3), 1);
  }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; I.push(a, c, b, b, c, d); }
  return GL_PLAYAS[key] = { key, P: new Float32Array(Pp), N: new Float32Array(N), A: new Float32Array(A), I: new Uint32Array(I) };
}

/* =====================================================================
   EL BOSQUE
   ===================================================================== */
const GL_BOSQUE_PRE = {
  oscuro: { sun: [.18, .09, -1], sunC: [2.4, 1.35, .65], skyA: [.04, .08, .11], skyB: [.34, .27, .22], fog: [.055, .08, .085], amb: [.07, .11, .12], gnd: [.02, .025, .02], fogK: .034, rays: .85, moscas: 1, nube: .3, sunK: 1 },
  dia: { sun: [.45, .55, -.7], sunC: [3.2, 2.9, 2.4], skyA: [.30, .52, .82], skyB: [.75, .82, .88], fog: [.55, .64, .70], amb: [.38, .46, .52], gnd: [.08, .08, .06], fogK: .012, rays: .5, moscas: 0, nube: .6, sunK: 1 },
};
/* el terreno: valle suave con un sendero que serpentea (x = SENDA(z)) y lomas a los lados */
const GL_SENDA = z => 3.2 * Math.sin(z * .045) + 1.4 * Math.sin(z * .11 + 1);
function glAltura(x, z) { const d = Math.abs(x - GL_SENDA(z)); return FBM(x * .018 + 11, z * .018, 4) * 9 + FBM(x * .09, z * .09 + 3, 3) * 1.1 + Math.min(1, d / 16) ** 2 * 3.5 - 1.2 * Math.exp(-d * d / 6); }
/* un pino de altura 1: tronco y pisos de ramas con el borde dentado; aG = (altura 0–1, oclusión, 0 tronco · 1 agujas) */
function glPino(R2) {
  const P = [], N = [], G = [], I = [], vtx = (p, n, g) => { P.push(...p); N.push(...n); G.push(...g); return P.length / 3 - 1; };
  const sides = 7; for (let i = 0; i < sides; i++) for (let j = 0; j < 2; j++) { const a = i / sides * TAU, y = j * .9, r = lerp(.016, .006, y); vtx([Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(a), 0, Math.sin(a)], [y, .55, 0]); }
  for (let i = 0; i < sides; i++) { const a = i * 2, b = ((i + 1) % sides) * 2; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const pisos = 8;
  for (let k = 0; k < pisos; k++) {
    const f = k / (pisos - 1), yb = lerp(.2, .86, f), yt = yb + lerp(.2, .17, f) + (k === pisos - 1 ? .1 : 0), r = lerp(.27, .07, Math.pow(f, .85)) * (.9 + .2 * R2()), seg = 15, tip = vtx([0, yt, 0], [0, 1, 0], [yt, 1, 1]), base = P.length / 3;
    for (let i = 0; i < seg; i++) { const a = (i + R2() * .4) / seg * TAU, o = i % 2 ? 1.14 : .82, rr = r * o, y = yb - (i % 2 ? .035 : .0) - R2() * .02, sl = (yt - yb) / r;
      vtx([Math.cos(a) * rr, y, Math.sin(a) * rr], n3([Math.cos(a), 1 / sl * .9 + .35, Math.sin(a)]), [y, i % 2 ? .95 : .7, 1]); }
    const inner = vtx([0, yb + .05, 0], [0, -1, 0], [yb, .12, 1]);
    for (let i = 0; i < seg; i++) { const a = base + i, b = base + (i + 1) % seg; I.push(tip, b, a); I.push(inner, a, b); }
  }
  return { P: new Float32Array(P), N: new Float32Array(N), G: new Float32Array(G), I: new Uint32Array(I) };
}
/* una roca: icosaedro subdividido y abollado */
function glRoca(R2) {
  const t = (1 + Math.sqrt(5)) / 2; let V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(n3);
  let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < 2; s++) { const mid = {}, NF = []; const m = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (mid[k] === undefined) { mid[k] = V.length; V.push(n3([(V[a][0] + V[b][0]) / 2, (V[a][1] + V[b][1]) / 2, (V[a][2] + V[b][2]) / 2])); } return mid[k]; };
    for (const [a, b, c] of F) { const ab = m(a, b), bc = m(b, c), ca = m(c, a); NF.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); } F = NF; }
  V = V.map(v => { const k = 1 + .22 * FBM(v[0] * 2 + 7, v[1] * 2 + v[2] * 1.3, 3) + R2() * .04; return [v[0] * k, v[1] * k * .62, v[2] * k]; });
  const P = [], N = [], G = [];
  for (const [a, b, c] of F) { const A = V[a], B = V[b], C = V[c], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], n = n3([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]);
    for (const X of [A, B, C]) { P.push(...X); N.push(...n); G.push(X[1], 1, 2); } }
  return { P: new Float32Array(P), N: new Float32Array(N), G: new Float32Array(G) };
}
let GL_BQ = null;
function glBosqueArma(seed = 7, claros = []) {
  const libre = (x, z, m = 0) => !claros.some(([cx, cz, r]) => (x - cx) ** 2 + (z - cz) ** 2 < (r + m) ** 2);
  const R2 = mulberry32(seed), B = { trees: [], rocks: [] }, GRD = new Map(), cel = (x, z) => Math.floor(x / 8) + ',' + Math.floor(z / 8), near = (x, z, f) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const q of GRD.get((Math.floor(x / 8) + a) + ',' + (Math.floor(z / 8) + b)) || []) f(q); };
  /* terreno: rejilla de 200 × 220 m alrededor del sendero */
  const X0 = -100, X1 = 100, Z0 = -200, Z1 = 20, NX = 180, NZG = 200, P = [], A = [], I = [];
  /* árboles: lejos del sendero, con claros; se apuntan antes para oscurecer el suelo bajo las copas */
  for (let i = 0; i < 9000 && B.trees.length < 1700; i++) {
    const x = lerp(X0 + 4, X1 - 4, R2()), z = lerp(Z0 + 4, Z1 - 2, R2()), d = Math.abs(x - GL_SENDA(z));
    if (d < 4.6 + R2() * 3 || !libre(x, z, 2.5)) continue; if (FBM(x * .03 + 40, z * .03, 2) > .22 && R2() < .7) continue;
    let lleno = false; near(x, z, q => { if ((q[0] - x) ** 2 + (q[2] - z) ** 2 < 2.4) lleno = true; }); if (lleno) continue;
    const h = lerp(11, 27, Math.pow(R2(), .7)) * (d < 8 ? .8 : 1); const q = [x, glAltura(x, z) - .3, z, h, R2() * TAU, R2(), (R2() - .5) * .5, R2() * 50]; B.trees.push(q); const ck = cel(x, z); if (!GRD.has(ck)) GRD.set(ck, []); GRD.get(ck).push(q);
  }
  for (let i = 0; i < 90; i++) { const z = lerp(Z0 + 10, Z1 - 4, R2()), side = R2() < .5 ? -1 : 1, x = GL_SENDA(z) + side * lerp(2.6, 20, Math.pow(R2(), 1.5)), s = lerp(.35, 2.2, Math.pow(R2(), 2)); if (!libre(x, z, s)) continue; B.rocks.push([x, glAltura(x, z) - s * .25, z, s, R2() * TAU, R2(), 0, 0]); }
  for (let j = 0; j <= NZG; j++) for (let i = 0; i <= NX; i++) {
    const x = lerp(X0, X1, i / NX), z = lerp(Z0, Z1, j / NZG), y = glAltura(x, z); P.push(x, y, z);
    let occ = 0; near(x, z, q => { const dd = (q[0] - x) ** 2 + (q[2] - z) ** 2; if (dd < 40) occ += Math.exp(-dd / 9) * q[3] / 20; });
    A.push(Math.abs(x - GL_SENDA(z)), clamp(occ), FBM(x * .2, z * .2 + 9, 3), 0);
  }
  for (let j = 0; j < NZG; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; I.push(a, c, b, b, c, d); }
  B.ter = { P: new Float32Array(P), A: new Float32Array(A), I: new Uint32Array(I) };
  const N = [], e = .6; for (let j = 0; j <= NZG; j++) for (let i = 0; i <= NX; i++) { const x = lerp(X0, X1, i / NX), z = lerp(Z0, Z1, j / NZG); N.push(...n3([(glAltura(x - e, z) - glAltura(x + e, z)) / (2 * e), 1, (glAltura(x, z - e) - glAltura(x, z + e)) / (2 * e)])); }
  B.ter.N = new Float32Array(N);
  /* hierba: matas cerca del sendero y de la cámara */
  const GP = [], GA = []; for (let i = 0; i < 26000; i++) { const z = lerp(-70, 16, Math.pow(R2(), .8)), side = R2() < .5 ? -1 : 1, d = Math.pow(R2(), 1.7) * 22, x = GL_SENDA(z) + side * (1.1 + d);
    if ((d < 1.2 && R2() < .6) || !libre(x, z)) continue; GP.push(x, glAltura(x, z), z, lerp(.25, .75, R2()) * (d < 2 ? .6 : 1)); GA.push(R2() * TAU, R2(), R2(), 0); }
  B.grass = { P: new Float32Array(GP), A: new Float32Array(GA) };
  /* luciérnagas */
  const FP = []; for (let i = 0; i < 260; i++) { const z = lerp(-60, 12, R2()), x = GL_SENDA(z) + (R2() - .5) * 26; FP.push(x, glAltura(x, z) + lerp(.3, 2.6, R2()), z, R2() * 50); } B.flies = new Float32Array(FP);
  B.pino = glPino(R2); B.roca = glRoca(R2);
  return B;
}
const GL_LUZ = `
uniform vec3 uAmb,uGnd,uCP; uniform float uFogK;
vec3 niebla(vec3 c,vec3 w){ vec3 v=w-uCP; float d=length(v); v/=d; float hk=exp(-max(w.y+1.,0.)*.11); float f=1.-exp(-d*uFogK*(.35+.65*hk));
  vec3 fc=uFogC+uSunC*pow(max(dot(v,uSun),0.),10.)*.13*uSunK; fc=mix(fc,cielo(normalize(vec3(v.x,.03,v.z))),smoothstep(60.,180.,d)*.6); return mix(c,fc,f); }
vec3 luz(vec3 alb,vec3 n,float ao,float sh){ float nl=dot(n,uSun); vec3 amb=mix(uGnd,uAmb,n.y*.5+.5); return alb*(uSunC*max(nl,0.)*.55*sh+amb*ao*1.6); }
vec4 fin(vec3 c){ return vec4(srgb(aces(c)),0.); }
`;
const GL_VS_PINO = `#version 300 es
precision highp float;
in vec3 aP,aN,aG; in vec4 iA,iB; uniform mat4 uVP; uniform float uT,uWind; out vec3 vW,vN,vG; out vec2 vI;
void main(){ float c=cos(iB.x),s=sin(iB.x); vec3 p=aP*iA.w; p.xz=mat2(c,-s,s,c)*p.xz; vec3 n=aN; n.xz=mat2(c,-s,s,c)*n.xz;
  float h=aG.x; float g=sin(uT*.55+iA.x*.05+iA.z*.03)*.5+.5; float sw=(sin(uT*.9+iB.w)*.55+sin(uT*2.3+iB.w*1.7)*.18+g*.6)*uWind*h*h*.012*iA.w;
  p.x+=sw+iB.z*h*h*iA.w*.06; p.z+=sw*.35; if(aG.z>.5&&aG.z<1.5) p+=n*.02*sin(uT*3.+dot(aP,vec3(40.)))*uWind*iA.w*.03;
  vW=iA.xyz+p; vN=n; vG=aG; vI=iB.yz; gl_Position=uVP*vec4(vW,1.); }`;
const GL_FS_PINO = `#version 300 es
${GL_COMUN}${GL_LUZ}
in vec3 vW,vN,vG; in vec2 vI; out vec4 o;
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 alb;
  if(vG.z<.5){ float b=vn(vec2(atan(n.x,n.z)*3.,vW.y*2.5))*.5+vn(vec2(atan(n.x,n.z)*9.,vW.y*9.))*.5; alb=mix(vec3(.05,.035,.025),vec3(.16,.12,.09),b); alb=mix(alb,vec3(.09,.12,.05),smoothstep(.55,.8,b)*.6); }
  else if(vG.z<1.5){ float k=vI.x; float nd=vn(vec2(atan(n.x,n.z)*14.,vW.y*22.))*.6+vn(vW.xz*9.+vW.y*13.)*.4; alb=mix(vec3(.010,.028,.016),vec3(.040,.066,.030),k)*(.45+.9*nd); alb=mix(alb,vec3(.07,.06,.03),smoothstep(.93,1.,k)*.7); }
  else { float m=smoothstep(.25,.75,n.y+(vn(vW.xz*2.)-.5)*.6); alb=mix(vec3(.12,.12,.11)*(.7+.5*vn(vW.xz*6.+vW.y*6.)),vec3(.04,.08,.025),m); }
  float ao=vG.y*mix(.55,1.,smoothstep(.0,.6,vG.x)); float sh=mix(.35,1.,smoothstep(.15,.9,vG.x))*vG.y;
  vec3 c=luz(alb,n,ao,sh); if(vG.z>.5&&vG.z<1.5){ vec3 v=normalize(uCP-vW); c+=alb*uSunC*pow(max(dot(-v,uSun),0.),4.)*.8*vG.y*uSunK; }
  o=fin(niebla(c,vW)); }`;
const GL_VS_TER = `#version 300 es
precision highp float; in vec3 aP,aN; in vec4 aA; uniform mat4 uVP; out vec3 vW,vN; out vec4 vA; void main(){ vW=aP; vN=aN; vA=aA; gl_Position=uVP*vec4(aP,1.); }`;
const GL_FS_TER = `#version 300 es
${GL_COMUN}${GL_LUZ}
in vec3 vW,vN; in vec4 vA; out vec4 o;
void main(){ vec3 n=normalize(vN); float d=vA.x; float a=vn(vW.xz*.7),b=vn(vW.xz*4.),cc=vn(vW.xz*17.);
  vec3 musgo=mix(vec3(.025,.05,.018),vec3(.07,.10,.03),a*.6+b*.4); vec3 pinaza=mix(vec3(.08,.05,.03),vec3(.15,.10,.06),b)*(.8+.4*cc); vec3 tierra=mix(vec3(.10,.08,.06),vec3(.20,.16,.11),b*.6+cc*.4);
  vec3 alb=mix(musgo,pinaza,smoothstep(.35,.7,vA.z+vA.y*.4)); float senda=smoothstep(1.8,.6,d+(a-.5)*1.2); alb=mix(alb,tierra,senda);
  float raiz=smoothstep(.5,.9,vn(vW.xz*1.3+7.))*smoothstep(.55,.95,cc)*vA.y; alb*=1.-.4*raiz;
  float ao=mix(1.,.35,vA.y); vec3 c=luz(alb,n,ao,mix(1.,.25,vA.y)); o=fin(niebla(c,vW)); }`;
const GL_VS_HIERBA = `#version 300 es
precision highp float; in vec2 aQ; in vec4 iP,iA; uniform mat4 uVP; uniform float uT,uWind; out vec3 vW; out float vH,vK;
void main(){ float h=aQ.y; float a=iA.x; vec2 dir=vec2(cos(a),sin(a)); float g=sin(uT*.8+iP.x*.25+iP.z*.17)*.5+.5; float bend=(g*.55+.12*sin(uT*3.1+iA.y*30.))*uWind*h*h*iP.w;
  vec3 p=vec3(dir.x*aQ.x*.035*(1.-h*.9),h*iP.w,dir.y*aQ.x*.035*(1.-h*.9)); p.xz+=vec2(.9,.35)*bend+vec2(-dir.y,dir.x)*iA.z*.25*h*h*iP.w; p.y-=bend*bend*.4;
  vW=iP.xyz+p; vH=h; vK=iA.y; gl_Position=uVP*vec4(vW,1.); }`;
const GL_FS_HIERBA = `#version 300 es
${GL_COMUN}${GL_LUZ}
in vec3 vW; in float vH,vK; out vec4 o;
void main(){ vec3 alb=mix(vec3(.015,.03,.012),mix(vec3(.05,.09,.03),vec3(.10,.10,.04),vK),vH); vec3 v=normalize(uCP-vW);
  vec3 c=luz(alb,vec3(0.,1.,0.),mix(.4,1.,vH),mix(.3,1.,vH)); c+=alb*uSunC*pow(max(dot(-v,uSun),0.),8.)*.35*vH*uSunK; o=fin(niebla(c,vW)); }`;
const GL_FS_CIELO = `#version 300 es
${GL_COMUN}
uniform vec3 uCF,uCR,uCU; uniform vec2 uTan; in vec2 vUv; out vec4 o;
void main(){ vec2 q=vUv*2.-1.; vec3 d=normalize(uCF+q.x*uTan.x*uCR+q.y*uTan.y*uCU); vec3 c=nubes(d,cielo(d)); c=mix(c,uFogC,smoothstep(.25,-.05,d.y)*.7); o=vec4(srgb(aces(c)),1.); }`;
const GL_VS_MOSCA = `#version 300 es
precision highp float; in vec2 aQ; in vec4 iP; uniform mat4 uVP; uniform float uT; uniform vec3 uCR,uCU; out vec2 vQ; out float vK;
void main(){ float ph=iP.w; vec3 c=iP.xyz+vec3(sin(uT*.31+ph)*1.4+sin(uT*.9+ph*2.)*.3,sin(uT*.5+ph*1.3)*.5,cos(uT*.27+ph)*1.4);
  float k=pow(max(0.,sin(uT*(.8+fract(ph*.37))+ph*3.)),3.); vK=k; vQ=aQ; gl_Position=uVP*vec4(c+(uCR*aQ.x+uCU*aQ.y)*.09,1.); }`;
const GL_FS_MOSCA = `#version 300 es
precision highp float; in vec2 vQ; in float vK; out vec4 o; void main(){ float r=length(vQ); float a=exp(-r*r*7.)*vK; o=vec4(vec3(1.,.85,.35)*a*1.3,0.); }`;
const GL_FS_POST = `#version 300 es
precision highp float; uniform sampler2D tA; uniform vec2 uSol; uniform vec3 uSunC; uniform float uRays,uT; in vec2 vUv; out vec4 o;
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec4 b=texture(tA,vUv); vec3 c=b.rgb; if(uRays>0.){ vec2 d=(uSol-vUv); float j=h12(gl_FragCoord.xy+fract(uT)*91.); float s=0.; for(int i=0;i<48;i++){ float f=(float(i)+j)/48.; s+=texture(tA,vUv+d*f*.92).a*(1.-f); }
  s/=24.; float fall=exp(-length(d*vec2(1.6,1.))*1.6); c=1.-(1.-c)*(1.-clamp(uSunC*.16*s*s*fall*uRays,0.,1.)); }
  vec2 v=vUv-.5; c*=1.-.35*dot(v,v); c+=(h12(gl_FragCoord.xy+uT)-.5)/255.; o=vec4(c,1.); }`;
const GL_FS_ARENA = `#version 300 es
${GL_COMUN}${GL_LUZ}
uniform vec4 uPlaya; in vec3 vW,vN; in vec4 vA; out vec4 o;
void main(){ vec3 n=normalize(vN); float a=vn(vW.xz*.6),b=vn(vW.xz*3.7),c=vn(vW.xz*19.); float rip=sin(dot(vW.xz,vec2(.9,1.7))*3.1+b*3.)*.5+.5;
  vec3 alb=mix(vec3(.55,.45,.32),vec3(.72,.62,.46),a*.55+b*.3+c*.15); alb*=.92+.12*rip*smoothstep(.2,.8,vW.y);
  float swash=.06+.10*(sin(uT*.55)*.5+.5)+.05*sin(uT*1.3+vW.x*.2); float wet=smoothstep(swash+.35,swash,vW.y); alb=mix(alb,alb*.48,wet);
  float film=smoothstep(swash+.02,swash-.03,vW.y); vec3 v=normalize(uCP-vW); vec3 rf=reflect(-v,n); vec3 sk=cielo(normalize(vec3(rf.x,abs(rf.y),rf.z))); sk=min(sk,uSkyB*1.4+uSunC*.12);   /* la arena mojada es un espejo áspero: sin disco de sol nítido */
  vec3 col=luz(alb,n,1.,1.); col=mix(col,sk*.5,(wet*.35+film*.4)*pow(1.-max(dot(n,v),0.),2.)); col+=uSunC*pow(max(dot(rf,uSun),0.),40.)*(wet*.12+film*.25);
  col+=uSunC*.5*step(.985,h12(floor(vW.xz*140.)))*pow(max(dot(rf,uSun),0.),20.)*(1.-wet);
  o=fin(niebla(col,vW)); }`;
function glFboFree() { const g = GLX.g, F = GLX.fb; g.deleteFramebuffer(F.ms); g.deleteFramebuffer(F.rs); g.deleteRenderbuffer(F.c); g.deleteRenderbuffer(F.d); g.deleteTexture(F.t); GLX.fb = null; }
function glFbo() {
  if (GLX.fb) return GLX.fb; const g = GLX.g, w = GLX.w, h = GLX.h, F = {};
  const smp = Math.min(4, g.getParameter(g.MAX_SAMPLES) || 0);
  F.ms = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, F.ms);
  F.c = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, F.c); g.renderbufferStorageMultisample(g.RENDERBUFFER, smp, g.RGBA8, w, h); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.RENDERBUFFER, F.c);
  F.d = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, F.d); g.renderbufferStorageMultisample(g.RENDERBUFFER, smp, g.DEPTH_COMPONENT24, w, h); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, F.d);
  F.rs = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, F.rs); F.t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, F.t);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, F.t, 0);
  g.bindFramebuffer(g.FRAMEBUFFER, null); return GLX.fb = F;
}
/* se puede llamar en FILM.load para que el primer cuadro no se trabe armando el bosque */
function glBosquePrep(seed, claros) { if (!GL_BQ) GL_BQ = glBosqueArma(seed, claros); return GL_BQ; }
function glBosque(t, o = {}) {
  if (!glOk()) return glNone(t, '#1d2a30', '#050806');
  const g = GLX.g, S = typeof o.preset === 'object' ? o.preset : GL_BOSQUE_PRE[o.preset || 'oscuro'], B = glBosquePrep(o.seed, o.claros), k = o.k ?? 1;
  glSize(k); const F = glFbo();
  const z = 10 - t * 1.25, cx = GL_SENDA(z), cz = z, eye = [cx + Math.sin(t * .4) * .15, glAltura(cx, cz) + 1.75 + Math.sin(t * 2.6) * .025, cz], az = z - 14;
  const C = glCam(o.cam || { p: eye, at: [GL_SENDA(az) * .6, glAltura(GL_SENDA(az), az) + 2.4, az], fov: 58, roll: Math.sin(t * .5) * .008 }, GLX.w / GLX.h);
  const sun = n3(S.sun), U = { uT: t, uSun: sun, uSunC: S.sunC, uSkyA: S.skyA, uSkyB: S.skyB, uFogC: S.fog, uNube: S.nube, uSunK: S.sunK, uAmb: S.amb, uGnd: S.gnd, uFogK: S.fogK, uCP: C.p, uVP: C.VP, uWind: o.viento ?? 1 };
  g.bindFramebuffer(g.FRAMEBUFFER, F.ms); g.viewport(0, 0, GLX.w, GLX.h); g.disable(g.BLEND);
  /* el cielo primero (alfa 1 = se ve el cielo: de ahí salen los rayos) */
  g.disable(g.DEPTH_TEST); g.depthMask(false);
  const Pc = glProg('bq-cielo', GL_VQ, GL_FS_CIELO); glUse(Pc, { ...U, uCF: C.f, uCR: C.r, uCU: C.u, uTan: C.tan }); glDraw(glMesh('tri-cielo', Pc, { aQ: [GL_TRI, 2] }));
  g.enable(g.DEPTH_TEST); g.depthMask(true); g.clear(g.DEPTH_BUFFER_BIT);
  const Pt = glProg('bq-ter', GL_VS_TER, GL_FS_TER); glUse(Pt, U); glDraw(glMesh('bq-ter', Pt, { aP: [B.ter.P, 3], aN: [B.ter.N, 3], aA: [B.ter.A, 4] }, B.ter.I));
  const Pp = glProg('bq-pino', GL_VS_PINO, GL_FS_PINO); glUse(Pp, U);
  const inst = (arr, n) => { const A = new Float32Array(n * 4), Bb = new Float32Array(n * 4); arr.forEach((q, i) => { A.set(q.slice(0, 4), i * 4); Bb.set(q.slice(4, 8), i * 4); }); return [A, Bb]; };
  if (!B.iT) { B.iT = inst(B.trees, B.trees.length); B.iR = inst(B.rocks, B.rocks.length); }
  glDraw(glMesh('bq-pinos', Pp, { aP: [B.pino.P, 3], aN: [B.pino.N, 3], aG: [B.pino.G, 3], iA: [B.iT[0], 4, 1], iB: [B.iT[1], 4, 1] }, B.pino.I, B.trees.length));
  glDraw(glMesh('bq-rocas', Pp, { aP: [B.roca.P, 3], aN: [B.roca.N, 3], aG: [B.roca.G, 3], iA: [B.iR[0], 4, 1], iB: [B.iR[1], 4, 1] }, null, B.rocks.length));
  const Ph = glProg('bq-hierba', GL_VS_HIERBA, GL_FS_HIERBA); glUse(Ph, U);
  const BL = new Float32Array([-1, 0, 1, 0, -1, .34, 1, 0, 1, .34, -1, .34, -1, .34, 1, .34, -1, .68, 1, .34, 1, .68, -1, .68, -1, .68, 1, .68, 0, 1]);
  glDraw(glMesh('bq-hierba', Ph, { aQ: [BL, 2], iP: [B.grass.P, 4, 1], iA: [B.grass.A, 4, 1] }, null, B.grass.P.length / 4));
  if (S.moscas > 0) { g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.depthMask(false); g.colorMask(true, true, true, false);
    const Pm = glProg('bq-mosca', GL_VS_MOSCA, GL_FS_MOSCA); glUse(Pm, { ...U, uCR: C.r, uCU: C.u });
    glDraw(glMesh('bq-moscas', Pm, { aQ: [new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), 2], iP: [B.flies, 4, 1] }, null, B.flies.length / 4));
    g.colorMask(true, true, true, true); g.depthMask(true); g.disable(g.BLEND); }
  if (o.extra) o.extra(C, U);
  /* resolver el MSAA y la pasada final: rayos de luz entre los troncos (lo que deja ver el cielo), viñeta y grano */
  g.bindFramebuffer(g.READ_FRAMEBUFFER, F.ms); g.bindFramebuffer(g.DRAW_FRAMEBUFFER, F.rs); g.blitFramebuffer(0, 0, GLX.w, GLX.h, 0, 0, GLX.w, GLX.h, g.COLOR_BUFFER_BIT, g.NEAREST);
  g.bindFramebuffer(g.FRAMEBUFFER, null); g.disable(g.DEPTH_TEST);
  const Pq = glProg('bq-post', GL_VQ, GL_FS_POST); glUse(Pq, { tA: { tex: F.t }, uSol: C.scr(sun), uSunC: S.sunC, uRays: S.rays, uT: t }); glDraw(glMesh('tri-post', Pq, { aQ: [GL_TRI, 2] }));
  glPaste();
}
