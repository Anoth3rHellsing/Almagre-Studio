/* =====================================================================
   3D · SOMBREADORES. Todo se calcula en luz lineal de alto rango; la curva de tono es recta hasta 0,6: lo pintado a la luz justa
   sale con su color de acuarela, y solo los brillos se doblan suave hacia el blanco.
   ===================================================================== */
GLSL.comun = `
#define PI 3.14159265
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.; a *= .5; } return s; }
`;
/* luz del mundo: compartida por superficies, haces y partículas */
GLSL.luz = `
#define NF 8
uniform vec3 uOjo, uSolDir, uSolCol, uCielo, uHoriz, uSuelo, uNieblaCol; uniform float uT, uNiebla, uNieblaAlto;
uniform int uNF; uniform vec4 uFpos[NF], uFdir[NF]; uniform vec3 uFcol[NF]; uniform float uFint[NF]; uniform float uFsom[NF];
uniform sampler2DArrayShadow uSom; uniform mat4 uSM0, uSM1, uSM2, uSM3; uniform float uSolSom, uSomPx;
mat4 somM(int k){ return k == 0 ? uSM0 : k == 1 ? uSM1 : k == 2 ? uSM2 : uSM3; }
float somTap(int k, vec3 q){ return texture(uSom, vec4(q.xy, float(k), q.z)); }
/* una muestra (haces, polvo) */
float som1(int k, vec3 p){ vec4 c = somM(k) * vec4(p, 1.); vec3 q = c.xyz / c.w * .5 + .5; if (c.w <= 0. || any(lessThan(q, vec3(0.))) || any(greaterThan(q, vec3(1.)))) return k == 0 ? 1. : 0.; return somTap(k, q); }
/* penumbra: 9 muestras en espiral girada por píxel. uSolSom = cm que se despega el punto según la normal (un texel de la sombra) */
#ifdef FRAG
float som(int k, vec3 p, vec3 n, float r){ vec4 c = somM(k) * vec4(p + n * (k == 0 ? uSolSom : .9), 1.); vec3 q = c.xyz / c.w * .5 + .5; if (c.w <= 0. || any(lessThan(q, vec3(0.))) || any(greaterThan(q, vec3(1.)))) return k == 0 ? 1. : 0.;
  q.z -= .0004; float a = ign(gl_FragCoord.xy) * 6.2832, s = 0.; for (int i = 0; i < 9; i++) { float t = (float(i) + .5) / 9., th = a + float(i) * 2.399963; s += somTap(k, vec3(q.xy + vec2(cos(th), sin(th)) * sqrt(t) * r * uSomPx, q.z)); } return s / 9.; }
#endif
/* foco: caída física (cm) con radio de corte y cono */
float focoK(int i, vec3 p, out vec3 l){ vec3 d = uFpos[i].xyz - p; float D2 = dot(d, d), D = sqrt(D2), R = uFpos[i].w; l = d / max(D, .01); float w = clamp(1. - pow(D / R, 4.), 0., 1.); float k = w * w * 10000. / (D2 + 400.);
  if (uFdir[i].w > -1.) { float c = dot(-l, uFdir[i].xyz); k *= smoothstep(uFdir[i].w, mix(uFdir[i].w, 1., .35), c); } return k; }
vec3 cieloDir(vec3 d){ float h = clamp(d.y, -1., 1.); return h > 0. ? mix(uHoriz, uCielo, pow(h, .5)) : mix(uHoriz, uSuelo, pow(-h, .35)); }
/* luz rebotada: rejilla de sondas horneada (SH de orden 1) en una textura 3D; fuera de ella, el cielo */
uniform sampler3D uVol; uniform vec3 uVol0, uVolT, uVolN; uniform float uVolOn, uAmbK, uRebote;
vec4 volCanal(vec3 q, float c){ vec3 g = clamp(q * uVolN, vec3(.5), uVolN - .5); return texture(uVol, vec3(g.xy / uVolN.xy, (g.z + c * uVolN.z) / (uVolN.z * 3.))); }
vec3 ambiente(vec3 p, vec3 n){
  vec3 h = (n.y > 0. ? mix(uHoriz, uCielo, n.y) : mix(uHoriz, uSuelo, -n.y)) * uAmbK; if (uVolOn < .5) return h;
  vec3 q0 = (p - uVol0) / uVolT, q = q0 + n / uVolN * .35, o = max(-q0, q0 - 1.); float f = clamp(1. - max(o.x, max(o.y, o.z)) * 6., 0., 1.); if (f <= 0.) return h;
  vec4 r = volCanal(q, 0.), g = volCanal(q, 1.), b = volCanal(q, 2.); vec3 m = n * .5;
  return mix(h, max(vec3(0.), vec3(r.w + dot(r.xyz, m), g.w + dot(g.xyz, m), b.w + dot(b.xyz, m))) * uRebote, f); }
vec3 conNiebla(vec3 c, vec3 p){ if (uNiebla <= 0.) return c; vec3 d = p - uOjo; float L = length(d), k = uNiebla * .001 * exp(-max(0., min(p.y, uOjo.y)) / uNieblaAlto); return mix(uNieblaCol, c, exp(-L * k)); }
`;
GLSL.mundoV = `
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec2 aUV; layout(location=3) in vec4 aCol;
#ifdef INST
layout(location=4) in vec4 iM0; layout(location=5) in vec4 iM1; layout(location=6) in vec4 iM2; layout(location=7) in vec4 iCol;
#endif
uniform mat4 uVP, uM; uniform vec2 uUV; uniform float uT, uViento, uRacha; uniform vec4 uCorta;
out vec3 vP, vN; out vec2 vUV, vCM; out vec4 vC; out float vCorta;
void main(){ vec3 p = aPos, n = aNor; vec4 c = aCol; float alto = aPos.y;
#ifdef INST
  vec4 q = vec4(p, 1.); p = vec3(dot(iM0, q), dot(iM1, q), dot(iM2, q)); n = vec3(dot(iM0.xyz, n), dot(iM1.xyz, n), dot(iM2.xyz, n)); c *= vec4(iCol.rgb, 1.);
#endif
  p = (uM * vec4(p, 1.)).xyz; n = normalize(mat3(uM) * n);
  if (uViento > 0.) { float h = max(0., alto) * .01, r = .35 + uRacha * (.5 + .5 * sin(uT * .6 - p.x * .0012)), f = sin(uT * 1.7 + p.x * .013 + p.z * .017) + .5 * sin(uT * 3.9 + p.x * .05 + p.y * .03); p.x += uViento * r * h * (1. + .5 * f); p.z += uViento * r * h * .3 * f; }
  vP = p; vN = n; vUV = aUV * uUV; vCM = aUV; vC = c; vCorta = dot(uCorta.xyz, p) + uCorta.w; gl_Position = uVP * vec4(p, 1.); }
`;
GLSL.mundoF = `
in vec3 vP, vN; in vec2 vUV, vCM; in vec4 vC; in float vCorta; layout(location=0) out vec4 o;
uniform sampler2D uMapa, uRel, uEspejoT, uZ; uniform vec3 uCol, uEmite, uClaro; uniform float uRelieve, uRug, uBrillo, uSuave, uOp, uEspejo, uSuelta, uHondo, uOla, uCorre, uAlfaC, uVoxel, uMezcla; uniform vec2 uPant, uZnf; uniform vec4 uGrupo; uniform float uSonda, uCanto;
float zLin(float d){ float z = d * 2. - 1.; return 2. * uZnf.x * uZnf.y / (uZnf.y + uZnf.x - z * (uZnf.y - uZnf.x)); }
float D_(float a, float nh){ float d = nh * nh * (a * a - 1.) + 1.; return a * a / (PI * d * d); }
vec3 ola(vec2 p, float t){ vec2 g = vec2(0.); float a = 1.; mat2 R = mat2(.8, .6, -.6, .8); vec2 q = p * .018; for (int i = 0; i < 5; i++) { float f = dot(q, vec2(1., .35)) + t * (.7 + .23 * float(i)) + vnoise(q * .7 + float(i) * 7.) * 3.; g += transpose(R) * vec2(1., .35) * cos(f) * a * .05; q = R * q * 1.9; a *= .62; } return normalize(vec3(-g.x, 1., -g.y)); }
void main(){
  if (vCorta < 0.) discard;
  vec4 tx = texture(uMapa, vUV); vec3 cv = vC.rgb; cv = mix(cv / 12.92, pow((cv + .055) / 1.055, vec3(2.4)), step(.04045, cv));
  vec3 alb = tx.rgb * uCol * cv; float al = tx.a * uOp;
#ifdef CORTE
  if (al < uAlfaC) discard; al = 1.;
#endif
  vec3 N = normalize(vN), V = normalize(uOjo - vP);
#ifdef DOBLE
  if (dot(N, V) < 0.) N = -N;
#endif
  vec3 Ng = N; float rug = uRug;
#ifndef AGUA
  if (uRelieve != 0. && uSonda < .5) { vec2 h = (texture(uRel, vUV).rg * 2. - 1.) * uRelieve; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vCM), uy = dFdy(vCM); vec3 a = cross(dy, N), b = cross(N, dx); float det = dot(dx, a); if (abs(det) > 1e-9) N = normalize(N - ((a * ux.x + b * uy.x) * h.x + (a * ux.y + b * uy.y) * h.y) / det); }
#endif
#ifdef AGUA
  N = ola(vP.xz, uT * uCorre); N = normalize(mix(vec3(0., 1., 0.), N, clamp(uOla * 500. / (length(uOjo - vP) + 200.), 0., 1.) )); rug = .12;
#endif
  /* luz directa: sol + focos, con envolvente para los personajes (suave) */
  vec3 dif = vec3(0.), esp = vec3(0.); float a2 = max(.03, rug * rug), nv = max(dot(N, V), .001), f0 = .04 * uBrillo;
  float sk = uSolSom > 0. && dot(uSolCol, vec3(1.)) > 0. ? som(0, vP, Ng, 2.2) : 1.;
  { float nl = dot(N, uSolDir), w = max(0., (nl + uSuave) / (1. + uSuave)) * smoothstep(-.02 - uSuave, .08, dot(Ng, uSolDir)); vec3 L = uSolCol * sk * w; dif += L; vec3 H = normalize(uSolDir + V); esp += L * D_(a2, max(dot(N, H), 0.)) * .25 * f0 / max(.1, nv); }
  for (int i = 0; i < NF; i++) { if (i >= uNF) break; vec3 l; float k = focoK(i, vP, l); if (k < .0005) continue; float w = max(0., (dot(N, l) + uSuave) / (1. + uSuave)); if (w <= 0.) continue; int s = int(uFsom[i]); if (s > 0) k *= som(s, vP, Ng, 3.); vec3 L = uFcol[i] * k * w; dif += L; vec3 H = normalize(l + V); esp += L * D_(a2, max(dot(N, H), 0.)) * .25 * f0 / max(.1, nv); }
  vec3 amb = ambiente(vP, N);
  vec3 c = alb * (dif * uGrupo.x + amb * uGrupo.y) + uEmite * tx.rgb * uGrupo.z;
  if (uSonda > .5) { o = gl_FrontFacing ? vec4(min(c, vec3(40.)), 1.) : vec4(0., 0., 0., .0); return; }
  float fr = f0 + (1. - f0) * pow(1. - nv, 5.) * (1. - rug); vec3 Rf = reflect(-V, N), env = ambiente(vP, Rf);
#ifdef AGUA
  float zf = zLin(texelFetch(uZ, ivec2(gl_FragCoord.xy), 0).r), hd = max(0., zf - zLin(gl_FragCoord.z)) * max(.15, V.y) , ab = 1. - exp(-hd / uHondo * 2.5);
  vec2 sp = gl_FragCoord.xy / uPant + N.xz * .06 * vec2(1., .6); vec3 rf = uEspejo > 0. ? texture(uEspejoT, clamp(sp, .002, .998)).rgb : cieloDir(Rf);
  fr = .03 + .97 * pow(1. - max(dot(N, V), 0.), 5.); vec3 ag = mix(uClaro, uCol, ab) * (amb + dif * .5); float esq = smoothstep(14., 2., hd + 5. * vnoise(vP.xz * .06 + uT * .3) + 2. * sin(uT * 1.1 + vP.x * .01));
  c = mix(ag, rf, clamp(fr * uEspejo, 0., 1.)) + esp * 6.; c = mix(c, (amb + dif) * .85, esq * .55); al = clamp(max(ab, max(fr, esq * .5)) + .12, 0., 1.);
#else
  if (uEspejo > 0.) { vec2 sp = gl_FragCoord.xy / uPant + (N.xz - Ng.xz) * .05; vec3 rf = textureLod(uEspejoT, clamp(sp, .002, .998), rug * 4.).rgb; c = mix(c, rf, uEspejo * (.25 + .75 * pow(1. - nv, 3.))); }
  else c += env * fr * (1. - .7 * rug);
  c += esp;
#endif
#ifdef MEZCLA
  if (uMezcla > .5) { al = clamp(al + fr + dot(esp, vec3(.3)), 0., 1.); }
#endif
  c = conNiebla(c, vP); o = vec4(c, al); }
`;
GLSL.sombraF = `in vec2 vUV; in vec4 vC; uniform sampler2D uMapa; uniform float uAlfaC; layout(location=0) out vec4 o; void main(){
#ifdef CORTE
  if (texture(uMapa, vUV).a < uAlfaC) discard;
#endif
  o = vec4(1.); }`;
GLSL.idF = `in vec2 vUV; in float vCorta; uniform sampler2D uMapa; uniform float uAlfaC; uniform vec4 uId; layout(location=0) out vec4 o; void main(){
#ifdef CORTE
  if (texture(uMapa, vUV).a < uAlfaC) discard;
#endif
  o = uId; }`;
/* cielo: degradado, sol con halo, luna, estrellas y nubes de acuarela (función de t) */
GLSL.cieloF = `in vec2 vUV; layout(location=0) out vec4 o; uniform mat4 uInvVP; uniform float uEstrellas, uNubes, uSolR, uGrupoC; uniform vec3 uNubeCol, uDiscoCol, uDiscoDir;
void main(){ vec4 q = uInvVP * vec4(vUV * 2. - 1., 1., 1.); vec3 d = normalize(q.xyz / q.w - uOjo), c = cieloDir(d); float s = max(dot(d, uDiscoDir), 0.);
  c += uDiscoCol * (smoothstep(cos(uSolR * 1.15), cos(uSolR), s) * 2.2 + .22 * pow(s, 60.) + .1 * pow(s, 8.));
  if (d.y > 0.) { if (uEstrellas > 0.) { vec2 g = vec2(atan(d.x, d.z) * 60., d.y * 70.), i = floor(g); float h = hash(i); if (h > .93) { vec2 f = fract(g) - .5 - (vec2(hash(i + 3.), hash(i + 7.)) - .5) * .7; c += vec3(.9, .95, 1.) * uEstrellas * smoothstep(.1, 0., length(f)) * (.6 + .4 * sin(uT * (1. + h * 3.) + h * 90.)) * smoothstep(0., .15, d.y); } }
    if (uNubes > 0.) { vec2 p = d.xz / (d.y + .18) * 1.3 + vec2(uT * .012, 0.); float n = fbm(p + fbm(p * 1.7) * .6), m = fbm(p * 2.3 + 4.); float k = smoothstep(.62 - uNubes * .3, .8, n) * smoothstep(0., .14, d.y); vec3 nb = mix(uNubeCol * .72, uNubeCol, smoothstep(.3, .8, m)); c = mix(c, nb + uDiscoCol * .12 * pow(s, 6.), k * .85); } }
  o = vec4(c * uGrupoC, 1.); }`;
/* partículas sin estado: cada una es función de su número y de t. tipo 0 polvo · 1 nieve · 2 lluvia · 3 hojas/pétalos · 4 chispas · 5 humo · 6 luciérnagas · 7 burbujas */
GLSL.partV = `uniform mat4 uVP; uniform vec3 uCA, uCT, uCR, uCU; uniform vec4 uTam; uniform int uTipo; uniform vec3 uPCol, uPCol2; uniform float uPA, uAltoPx, uPluz, uSem, uVida; uniform vec2 uZnf;
out vec2 vQ; out vec4 vK; out float vZ;
float h1(float n){ return fract(sin(n * 12.9898 + uSem * 3.7) * 43758.5453); }
void main(){ float n = float(gl_InstanceID), a = h1(n + .1), b = h1(n + 7.3), c = h1(n + 13.7), e = h1(n + 21.1); vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vQ = q; vec3 r = vec3(a, b, c), p; float s = mix(uTam.x, uTam.y, e), al = 1.; vec2 k = vec2(1.); float gi = 0.; vec3 col = mix(uPCol, uPCol2, h1(n + 31.));
  if (uTipo == 0) { p = fract(r + vec3(.006, -.004, .003) * uT * (.5 + e)) ; p += .02 * vec3(sin(uT * .5 + a * 40.), sin(uT * .37 + b * 40.), cos(uT * .43 + c * 40.)); al = .55 + .45 * sin(uT * (1. + e * 2.) + a * 60.); }
  else if (uTipo == 1) { p = fract(r + vec3(.02 * sin(uT * .3), -uTam.z / uCT.y * uT * (.6 + .8 * e), 0.)); p.x += .02 * sin(uT * 1.2 + a * 30.); }
  else if (uTipo == 2) { p = fract(r + vec3(0., -uTam.z / uCT.y * uT * (.8 + .4 * e), 0.)); k = vec2(.5, 14.); }
  else if (uTipo == 3) { p = fract(r + vec3(.03 * uT * uTam.w, -uTam.z / uCT.y * uT * (.6 + .8 * e), 0.)); p.x += .04 * sin(uT * 1.1 + a * 30.); gi = uT * (1. + 2. * b) + a * 6.; k = vec2(1., .35 + .65 * abs(cos(uT * (1.5 + c) + b * 9.))); }
  else if (uTipo == 4) { float u = fract(uT / uVida * (.7 + .6 * e) + a); vec2 d = vec2(cos(b * 6.283), sin(b * 6.283)) * (.2 + .8 * c); p = vec3(.5) + vec3(d.x * u, uTam.w * u - 1.2 * u * u, d.y * u) * .5; p.y -= .5; al = (1. - u); s *= 1. - .6 * u; }
  else if (uTipo == 5) { float u = fract(uT / uVida + a); p = vec3(.5 + (b - .5) * (.25 + u) + .12 * u * sin(uT * .9 + a * 20.), u, .5 + (c - .5) * (.25 + u)); s *= .35 + u * 1.3; al = smoothstep(0., .15, u) * (1. - u) * (1. - u); gi = a * 6. + u; }
  else if (uTipo == 6) { p = r + .06 * vec3(sin(uT * .6 + a * 40.), sin(uT * .8 + b * 40.), cos(uT * .5 + c * 40.)); al = pow(.5 + .5 * sin(uT * (.8 + e) + a * 60.), 3.); }
  else { float u = fract(uT / uVida * (.7 + .5 * e) + a); p = vec3(b + .02 * sin(uT * 3. + a * 30.), u, c); al = smoothstep(1., .92, u); }
  vec3 w = uCA + p * uCT; vec4 cl = uVP * vec4(w, 1.); float cs = cos(gi), sn = sin(gi); vec2 z = mat2(cs, sn, -sn, cs) * (q * k);
  /* nunca por debajo de un píxel: se compensa con transparencia (nada parpadea) */
  float px = s * uVP[1][1] * uAltoPx * .5 / max(cl.w, 1.), mn = max(1., .8 / max(px, .001)); s *= mn; al /= min(mn * mn, 30.);
  vec3 L = vec3(1.); if (uPluz > .5) { L = ambiente(w, vec3(0., 1., 0.)) * .5; if (uSolSom > 0.) L += uSolCol * som1(0, w) * (uTipo == 0 ? 1.6 : .5); else L += uSolCol * .5; for (int i = 0; i < NF; i++) { if (i >= uNF) break; vec3 l; float g = focoK(i, w, l); int sm = int(uFsom[i]); if (sm > 0 && g > .001) g *= som1(sm, w); L += uFcol[i] * g * .5; } }
  w += (uCR * z.x + uCU * z.y) * s; gl_Position = uVP * vec4(w, 1.); vZ = gl_Position.w; vK = vec4(col * L, clamp(al, 0., 1.) * uPA); if (al * uPA < .003) gl_Position = vec4(2., 2., 2., 1.); }`;
GLSL.partF = `in vec2 vQ; in vec4 vK; in float vZ; layout(location=0) out vec4 o; uniform sampler2D uZ; uniform int uTipo; uniform vec2 uZnf;
void main(){ float z = texelFetch(uZ, ivec2(gl_FragCoord.xy), 0).r * 2. - 1., zf = 2. * uZnf.x * uZnf.y / (uZnf.y + uZnf.x - z * (uZnf.y - uZnf.x)), d = length(vQ), a; if (zf < vZ - .5) discard;
  if (uTipo == 2) a = 1. - abs(vQ.x); else if (uTipo == 3) a = step(abs(vQ.y), (1. - vQ.x * vQ.x) * .7); else if (uTipo == 5) a = pow(max(0., 1. - d), 1.4) * clamp((zf - vZ) / 40., 0., 1.); else if (uTipo == 7) a = smoothstep(1., .9, d) * (.15 + .85 * smoothstep(.6, .95, d)); else a = smoothstep(1., .2, d);
  a *= vK.a * smoothstep(8., 40., vZ); if (a < .003) discard; o = vec4(vK.rgb, a); }`;
/* relieve: gradiente de la luz de la pintura (una vez por textura) */
GLSL.relF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uMapa; uniform vec2 uPx, uCm; float l(vec2 d){ return dot(textureLod(uMapa, vUV + d * uPx, .7).rgb, vec3(.3, .59, .11)); } float g(vec2 d){ return sqrt(l(d)); }
void main(){ vec2 h = vec2(g(vec2(1, 0)) - g(vec2(-1, 0)) + .5 * (g(vec2(1, 1)) - g(vec2(-1, 1)) + g(vec2(1, -1)) - g(vec2(-1, -1))), g(vec2(0, 1)) - g(vec2(0, -1)) + .5 * (g(vec2(1, 1)) - g(vec2(1, -1)) + g(vec2(-1, 1)) - g(vec2(-1, -1)))) / (4. * uPx * uCm) * 1.6; o = vec4(clamp(h, -1., 1.) * .5 + .5, 0., 1.); }`;
/* ambiente de contacto (AO) + haces de luz, a media resolución: rgb = haz, a = oclusión */
GLSL.aireF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uZ; uniform mat4 uInvVP; uniform vec3 uEjeF; uniform vec2 uZnf, uPantA; uniform float uAOr, uHazSol, uFhaz[NF], uProjY, uHazL;
vec3 mundo(vec2 uv, float d){ vec4 q = uInvVP * vec4(vec3(uv, d) * 2. - 1., 1.); return q.xyz / q.w; }
void main(){ float d = texture(uZ, vUV).r; vec3 p = mundo(vUV, d), ro = uOjo; float zv = dot(p - ro, uEjeF), ao = 1., g = ign(gl_FragCoord.xy);
  if (d < 1. && uAOr > 0.) { vec2 e = 1. / uPantA; float dl = texture(uZ, vUV - vec2(e.x, 0.)).r, dr = texture(uZ, vUV + vec2(e.x, 0.)).r, db = texture(uZ, vUV - vec2(0., e.y)).r, dt = texture(uZ, vUV + vec2(0., e.y)).r;
    vec3 ax = abs(dl - d) < abs(dr - d) ? p - mundo(vUV - vec2(e.x, 0.), dl) : mundo(vUV + vec2(e.x, 0.), dr) - p, ay = abs(db - d) < abs(dt - d) ? p - mundo(vUV - vec2(0., e.y), db) : mundo(vUV + vec2(0., e.y), dt) - p; vec3 n = normalize(cross(ay, ax)); if (dot(n, ro - p) < 0.) n = -n;
    float R = uAOr * uProjY / zv * .5, s = 0.; R = min(R, .25); for (int i = 0; i < AO; i++) { float u = (float(i) + .5) / float(AO), a = g * 6.2832 + float(i) * 2.4; vec2 uv = vUV + vec2(cos(a) * uPantA.y / uPantA.x, sin(a)) * R * u; float ds = texture(uZ, uv).r; vec3 v = mundo(uv, ds) - p; float l2 = dot(v, v); s += max(0., dot(v, n) - .012 * zv * .1 - .4) / (sqrt(l2) + .5) * clamp(1.6 - l2 / (uAOr * uAOr), 0., 1.); }
    ao = clamp(1. - s / float(AO) * 2.1, 0., 1.); }
  vec3 L = vec3(0.); float hz = uHazSol; for (int i = 0; i < NF; i++) hz += uFhaz[i];
  if (hz > 0.) { vec3 rd = p - ro; float T = min(length(rd), uHazL); rd = normalize(rd); float dt = T / float(HAZ), t = dt * g; for (int i = 0; i < HAZ; i++) { vec3 q = ro + rd * t; if (uHazSol > 0.) { float c = dot(rd, uSolDir); float jt = fract(g * 7. + float(i) * .618) - .5; vec3 qj = q + vec3(jt, jt, -jt) * 9.; L += uSolCol * uHazSol * som1(0, qj) * (.6 + .9 * pow(max(c, 0.), 4.)) * dt * .001; }
      for (int j = 0; j < NF; j++) { if (j >= uNF) break; if (uFhaz[j] <= 0.) continue; vec3 l; float k = focoK(j, q, l); int s = int(uFsom[j]); if (s > 0 && k > .001) k *= som1(s, q); L += uFcol[j] * min(k, 6.) * uFhaz[j] * dt * .001; } t += dt; } }
  o = vec4(L, ao); }`;
GLSL.suavF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uA, uZ; uniform vec2 uD, uZnf; float zl(float d){ float z = d * 2. - 1.; return 2. * uZnf.x * uZnf.y / (uZnf.y + uZnf.x - z * (uZnf.y - uZnf.x)); }
void main(){ float z0 = zl(texture(uZ, vUV).r), W = 0.; vec4 s = vec4(0.); for (int i = -3; i <= 3; i++) { vec2 uv = vUV + uD * float(i); float z = zl(texture(uZ, uv).r), w = exp(-abs(z - z0) / (z0 * .02 + 1.)) * (1. - abs(float(i)) / 4.5) + 1e-4; s += texture(uA, uv) * w; W += w; } o = s / W; }`;
GLSL.bajaF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uA; uniform vec2 uE; uniform float uUmb; void main(){ vec3 c = (texture(uA, vUV + uE * vec2(-1, -1)).rgb + texture(uA, vUV + uE * vec2(1, -1)).rgb + texture(uA, vUV + uE * vec2(-1, 1)).rgb + texture(uA, vUV + uE).rgb) * .25; if (uUmb > 0.) { c = min(c, vec3(12.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uUmb, uUmb + .6, l); } o = vec4(c, 1.); }`;
GLSL.subeF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uA; uniform vec2 uE; void main(){ vec3 c = texture(uA, vUV).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1) * 2. - 1.; c += texture(uA, vUV + uE * d).rgb * 2. + texture(uA, vUV + uE * (i < 2 ? vec2(d.x, 0.) : vec2(0., i == 2 ? -1. : 1.)) * 1.4).rgb; } o = vec4(c / 16., 1.); }`;
/* desenfoque de lente: espiral de Vogel; cada muestra pesa por su propio círculo de confusión (lo enfocado no sangra) */
GLSL.dofF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uA, uZ; uniform vec2 uZnf, uPantA; uniform float uFoco, uAper; float zl(float d){ float z = d * 2. - 1.; return 2. * uZnf.x * uZnf.y / (uZnf.y + uZnf.x - z * (uZnf.y - uZnf.x)); }
float coc(vec2 uv, out float z){ z = zl(texture(uZ, uv).r); return clamp(abs(z - uFoco) / z * uAper, 0., .028); }
void main(){ float z0, c0 = coc(vUV, z0), W = 1., g = ign(gl_FragCoord.xy) * 6.2832; vec3 s = texture(uA, vUV).rgb; float R = max(c0, .010 * step(.0001, uAper)); for (int i = 0; i < DOF; i++) { float u = sqrt((float(i) + .5) / float(DOF)), a = g + float(i) * 2.399963; vec2 uv = vUV + vec2(cos(a) * uPantA.y / uPantA.x, sin(a)) * u * R; float z, c = coc(uv, z); if (z > z0) c = min(c, c0 * 1.5); float w = smoothstep(u * R - .0015, u * R + .0015, c); s += min(texture(uA, uv).rgb, vec3(4.)) * w; W += w; } o = vec4(s / W, 1.); }`;
GLSL.finalF = `in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uA, uAire, uFlor, uZ, uPapel; uniform vec2 uZnf, uPantA; uniform float uExpo, uFlorK, uAOk, uVin, uPapelK, uGrano, uSat, uCont, uTinta, uT, uFxaa; uniform vec3 uTono; uniform int uVer;
float zl(float d){ float z = d * 2. - 1.; return 2. * uZnf.x * uZnf.y / (uZnf.y + uZnf.x - z * (uZnf.y - uZnf.x)); }
vec3 curva(vec3 c){ const float a = .6; return mix(c, a + (1. - a) * (1. - exp(-(c - a) / (1. - a))), step(a, c)); }
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
vec3 lee(vec2 uv){ vec3 c = texture(uA, uv).rgb; vec4 a = texture(uAire, uv); float l = dot(c, vec3(.3, .59, .11)); return c * mix(1., a.a, uAOk * (1. - .6 * clamp(l, 0., 1.))) + a.rgb; }
void main(){ vec3 c = lee(vUV); vec2 e = 1. / uPantA;
  if (uFxaa > .5) { float m = dot(c, vec3(.3, .59, .11)), l = dot(lee(vUV - vec2(e.x, 0.)), vec3(.3, .59, .11)), r = dot(lee(vUV + vec2(e.x, 0.)), vec3(.3, .59, .11)), b = dot(lee(vUV - vec2(0., e.y)), vec3(.3, .59, .11)), t = dot(lee(vUV + vec2(0., e.y)), vec3(.3, .59, .11)); vec2 g = vec2(t - b, l - r); float k = length(g); if (k > .06) { g = g / k * e * .7; c = (c + lee(vUV + g) + lee(vUV - g)) / 3.; } }
  c += texture(uFlor, vUV).rgb * uFlorK; float zd = texture(uZ, vUV).r;
  if (uVer == 1) { o = vec4(vec3(exp(-zl(zd) * .0015)), 1.); return; } if (uVer == 2) { o = vec4(vec3(texture(uAire, vUV).a), 1.); return; } if (uVer == 3) { o = vec4(srgb(texture(uAire, vUV).rgb * 2.), 1.); return; }
  if (uTinta > 0.) { vec2 w = (vec2(vnoise(vUV * 90.), vnoise(vUV * 90. + 40.)) - .5) * 1.6 * e, k = e * (uPantA.y / 900.); float z0 = zl(texture(uZ, vUV + w).r), s = 0.; for (int i = 0; i < 4; i++) { vec2 d = i == 0 ? vec2(1, 0) : i == 1 ? vec2(0, 1) : i == 2 ? vec2(.7, .7) : vec2(.7, -.7); float a = zl(texture(uZ, vUV + w + d * k * 1.3).r), b = zl(texture(uZ, vUV + w - d * k * 1.3).r); s = max(s, abs(1. / a + 1. / b - 2. / z0) * z0); } float ln = smoothstep(.012, .04, s) * smoothstep(.25, .6, vnoise(vUV * 34.) + .35); c = mix(c, vec3(.012, .009, .011), ln * uTinta * smoothstep(9000., 2500., z0)); }
  c = curva(c * uExpo) * uTono; float l = dot(c, vec3(.2126, .7152, .0722)); c = max(vec3(0.), mix(vec3(l), c, uSat)); vec3 s = srgb(c); s = mix(s, s * s * (3. - 2. * s), uCont);
  vec2 q = (vUV - .5) * vec2(min(uPantA.x / uPantA.y, 1.78) * .75, 1.); s *= mix(vec3(1.), vec3(.62, .5, .56), uVin * smoothstep(.32, .95, length(q))); if (uPapelK > 0.) { vec2 u = vUV * uPantA / uPantA.y * 1.4; vec2 u2 = mat2(.8, .6, -.6, .8) * u * 1.31 + .37; vec3 pa = .5 * (texture(uPapel, u).rgb / max(textureLod(uPapel, u, 3.).rgb, vec3(.05)) + texture(uPapel, u2).rgb / max(textureLod(uPapel, u2, 3.).rgb, vec3(.05))); s *= mix(vec3(1.), clamp(pa, .8, 1.15), uPapelK); }
  s += (hash(gl_FragCoord.xy + floor(uT * 12.) * 17.) - .5) * (uGrano + .004); o = vec4(s, 1.); }`;
GLSL.copiaF = 'in vec2 vUV; layout(location=0) out vec4 o; uniform sampler2D uA; void main(){ o = texture(uA, vUV); }';
