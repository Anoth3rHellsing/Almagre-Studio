/* =====================================================================
   TINTA 3D · 03 · sombreadores (GLSL ES 3.00)
   La imagen sale en tres tiempos:
     1. SOMBRA: la escena vista desde el sol, solo profundidad (mapa de sombras de verdad, con PCF suave).
     2. ESCENA: cielo + geometría a dos salidas (MRT): color ya iluminado y estilizado, y normal + peso de tinta.
        La luz es la de un pintor: bandas suaves (o continuas), lado de sombra teñido hacia el azul de la tinta,
        granulado de pigmento en el mundo, luz de borde, faroles con su caída, niebla atmosférica que borra la tinta lejos.
     3. TINTA: contornos por profundidad y normal con trazo que tiembla a 12 cuadros, cortes de pincel, borde oscuro
        de acuarela, halo de lo que brilla, desenfoque de foco, papel, monocromo con acento almagre, viñeta y fundido.
   Un mismo G-búfer sirve para todos los estilos: el estilo son números (T3D.ESTILOS).
   ===================================================================== */
(function (T) {
  const RUIDO = `
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+1.),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+1.),f.x),f.y),f.z); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s/.97; }
float fbm3(vec3 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn3(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s/.94; }
`;
  /* estilo por cuadrante: con uSplit = 1 cada cuarto de pantalla usa su estilo (comparar de un vistazo) */
  const ESTILO = `
uniform vec4 uEA[4], uEB[4], uEC[4], uED[4]; uniform float uSplit; uniform vec2 uRes;
int qd(){ if(uSplit<.5) return 0; vec2 q=gl_FragCoord.xy/uRes; return (q.x>.5?1:0)+(q.y<.5?2:0); }
`;
  /* ---------- vértice de la escena (también sirve a la sombra y al reflejo) ---------- */
  const VS = defs => `#version 300 es
${defs}
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aC;
#ifdef INST
layout(location=4) in mat4 aI;
#endif
#ifdef PIEL
layout(location=8) in vec4 aJ; layout(location=9) in vec4 aW;
uniform mat4 uHueso[32];
#endif
uniform mat4 uM, uVP; uniform float uT, uMece;
out vec3 vW; out vec3 vN; out vec3 vC; out vec3 vL;
void main(){
  mat4 M=uM;
#ifdef INST
  M=uM*aI;
#endif
#ifdef PIEL
  /* piel: cada vértice sigue a sus cuatro huesos, mezclados por peso (la malla es una sola pieza, sin juntas) */
  M=M*(uHueso[int(aJ.x)]*aW.x+uHueso[int(aJ.y)]*aW.y+uHueso[int(aJ.z)]*aW.z+uHueso[int(aJ.w)]*aW.w);
#endif
  vec4 w=M*vec4(aP,1.);
  /* viento: lo alto de la pieza se mece (copas, hierba, farolillos); la base queda quieta */
  if(uMece>0.){ float h=max(aP.y,0.); vec2 b=vec2(sin(uT*1.25+w.x*.21+w.z*.13)+.45*sin(uT*2.7+w.z*.5),cos(uT*1.05+w.z*.19)*.6);
    w.xz+=b*uMece*h*h*.06; }
  vW=w.xyz; vN=normalize(mat3(M)*aN); vC=aC; vL=aP;
  gl_Position=uVP*w;
}`;
  const FS_SOMBRA = `#version 300 es
precision highp float; out vec4 o; void main(){ o=vec4(1.); }`;
  /* ---------- fragmento de la escena ---------- */
  const FS = defs => `#version 300 es
precision highp float;
${defs}
${RUIDO}
${ESTILO}
in vec3 vW; in vec3 vN; in vec3 vC; in vec3 vL;
layout(location=0) out vec4 oC; layout(location=1) out vec4 oN;
uniform vec3 uCam, uSun, uSunC, uSky, uGnd, uTintaAz, uFogC, uColor; uniform float uT;
uniform float uTinta, uEmis, uBrillo, uDoble, uFogK, uFogA, uFogH, uAgua, uSol;
uniform mat4 uShM; uniform sampler2D uShT; uniform float uShTx;
uniform vec3 uLP[6]; uniform vec3 uLC[6]; uniform float uLR[6]; uniform float uNL;
uniform vec4 uClip; uniform sampler2D uRefl; uniform float uConRefl; uniform mat4 uV;
float sombra(vec3 w, vec3 n){
  vec4 s=uShM*vec4(w+n*.06,1.); vec3 p=s.xyz/s.w*.5+.5; if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.) return 1.;
  float b=.0012+.002*(1.-abs(dot(n,uSun))), r=0., a=h12(gl_FragCoord.xy)*6.283;
  mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  for(int i=0;i<12;i++){ float fi=float(i); vec2 o=R*vec2(cos(fi*2.4),sin(fi*2.4))*sqrt((fi+.5)/12.)*2.2*uShTx;
    r+=step(p.z-b,texture(uShT,p.xy+o).r); }
  return r/12.;
}
float nieblaF(vec3 w, float d){
  float hf=exp(-max(w.y-uFogH,0.)*.06);                  // la bruma vive abajo: los picos asoman
  return clamp(1.-exp(-d*(uFogA+uFogK*hf)),0.,1.);       // + la distancia aclara todo (perspectiva aérea)
}
vec3 niebla(vec3 c, vec3 w, vec3 rd, float d){
  float f=nieblaF(w,d);
  vec3 fc=uFogC+uSunC*.18*pow(max(dot(rd,uSun),0.),6.)*uSol;  // se enciende hacia el sol
  return mix(c,fc,f);
}
void main(){
  if(dot(vec4(vW,1.),uClip)<0.) discard;
  int e=qd(); vec4 A=uEA[e], B=uEB[e];       // A: bandas, plano, lavado, sombraTinta · B: borde de luz, brillo, saturación, (libre)
  vec3 V=uCam-vW; float dist=length(V); V/=dist; vec3 rd=-V;
  vec3 n=normalize(vN);
  if(A.y>.5){ n=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(n,vN)<0.) n=-n; }   // low poly: la normal de la cara
  if(uDoble>.5 && dot(n,V)<0.) n=-n;
  vec3 alb=pow(uColor*vC,vec3(2.2));
  /* pigmento: granulado y charcos en coordenadas del mundo (no tiemblan con la cámara) */
  float gr=fbm3(vW*2.3), gr2=vn3(vW*11.);
  alb*=1.-A.z*(.32*(gr-.5)+.12*(gr2-.5));
  float ndl=dot(n,uSun), sh=uSol>0.?sombra(vW,n):1.;
  float d=clamp(ndl,0.,1.)*sh;
  if(A.x>.5){ float q=d*A.x; d=(floor(q)+smoothstep(.35,.65,fract(q)))/A.x; }    // bandas de pintor, con el borde suave
  float up=n.y*.5+.5; vec3 amb=mix(uGnd,uSky,up);
  /* el lado de sombra se tiñe hacia el azul de la tinta (no solo se oscurece) */
  vec3 shade=mix(vec3(1.),uTintaAz,A.w*(1.-d));
  vec3 col=alb*(amb*shade+uSunC*d);
  vec3 H=normalize(uSun+V); col+=uSunC*pow(max(dot(n,H),0.),40.+uBrillo*200.)*uBrillo*sh*B.y;
  col+=uSky*pow(1.-max(dot(n,V),0.),3.)*B.x*(.4+.6*up);       // luz de borde
  /* faroles: caída suave y un poco de luz que envuelve */
  for(int i=0;i<6;i++){ if(float(i)>=uNL) break; vec3 l=uLP[i]-vW; float dl=length(l); l/=dl;
    float at=1./(1.+dl*dl/(uLR[i]*uLR[i])); col+=alb*uLC[i]*at*(max(dot(n,l),0.)*.85+.15); }
  col+=alb*uEmis*3.;
  /* agua: reflejo planar con ondas, Fresnel y el camino del sol */
  if(uAgua>.5){
    vec2 rp=vW.xz*.8+vec2(uT*.11,uT*.07); vec2 rg=vec2(fbm(rp)-fbm(rp+vec2(3.1,1.7)),fbm(rp*1.7+5.)-fbm(rp*1.7+9.))*.6;
    vec3 wn=normalize(vec3(rg.x,1.,rg.y)*vec3(.35,1.,.35));
    vec2 su=gl_FragCoord.xy/uRes+wn.xz*.035*(1./(1.+dist*.02));
    vec3 rf=uConRefl>.5?pow(texture(uRefl,su).rgb,vec3(2.2)):uSky;
    float fr=.03+.97*pow(1.-max(dot(wn,V),0.),5.); fr=mix(.25,1.,fr);
    vec3 deep=alb*.25*amb;
    col=mix(deep,rf,fr*.92);
    col+=uSunC*pow(max(dot(reflect(rd,wn),uSun),0.),300.)*2.5*sh*uSol;
    n=wn;
  }
  col=niebla(col,vW,rd,dist);
  float f=nieblaF(vW,dist);
  float lum=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(lum),col,B.z);
  oC=vec4(pow(max(col,0.),vec3(1./2.2)),clamp(uEmis,0.,1.));
  vec3 vn=normalize(mat3(uV)*n);
  oN=vec4(vn*.5+.5,uTinta*(1.-clamp(f*1.3,0.,1.)));
}`;
  /* ---------- cielo: papel que se calienta hacia el sol, sol de tinta roja, nubes de pincel ---------- */
  const FS_CIELO = `#version 300 es
precision highp float;
${RUIDO}
${ESTILO}
in vec2 vUv; layout(location=0) out vec4 oC; layout(location=1) out vec4 oN;
uniform mat4 uIVP; uniform vec3 uCam, uSun, uSunC, uSky, uHor, uFogC, uDisco; uniform float uT, uNubes, uSol;
void main(){
  vec4 a=uIVP*vec4(vUv*2.-1.,1.,1.); vec3 rd=normalize(a.xyz/a.w-uCam);
  float h=clamp(rd.y,0.,1.);
  vec3 c=mix(uHor,uSky,pow(h,.55));
  float s=max(dot(rd,uSun),0.);
  c+=uSunC*(pow(s,6.)*.18+pow(s,40.)*.25)*uSol;
  /* el disco del sol: tinta roja plana con borde que respira (como un sello) */
  float disc=smoothstep(.9988,.9993,s); c=mix(c,uDisco,disc*uSol);
  /* nubes como pinceladas horizontales */
  vec2 p=vec2(atan(rd.x,-rd.z)*2.2+uT*.006,rd.y*9.);
  float nb=fbm(vec2(p.x*1.3,p.y*.9)+fbm(p*.7)*1.3);
  float m=smoothstep(.58,.82,nb)*smoothstep(.0,.08,rd.y)*smoothstep(.55,.15,rd.y)*uNubes;
  c=mix(c,mix(uFogC,uSunC*.5+uHor*.6,pow(s,2.)*.6),m*.55);
  c=mix(c,uFogC,smoothstep(.08,-.02,rd.y));          // abajo del horizonte, la niebla
  int e=qd(); float L=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(L),c,uEB[e].z);
  oC=vec4(pow(c,vec3(1./2.2)),disc*.6*uSol); oN=vec4(.5,.5,1.,0.);
}`;
  const VS_PANT = `#version 300 es
out vec2 vUv; void main(){ vec2 q=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); vUv=q; gl_Position=vec4(q*2.-1.,0.,1.); }`;
  /* ---------- partículas sin estado: pétalos, nieve, motas de tinta ---------- */
  const VS_PART = `#version 300 es
layout(location=0) in vec3 aP; layout(location=3) in vec4 aX;   // aP: esquina del cuadro (xy) · aX: semilla
uniform mat4 uVP; uniform vec3 uCen, uCaja, uCamR, uCamU; uniform float uT, uCae, uTam, uViento;
out vec2 vQ; out vec3 vW; out float vS;
void main(){
  vec3 s=aX.xyz; float id=aX.w;
  vec3 p=uCen+(s-.5)*uCaja;
  float y=fract(s.y-uT*uCae/uCaja.y);                 // cae y vuelve a empezar arriba
  p.y=uCen.y+(y-.5)*uCaja.y;
  p.x+=sin(uT*.7+id)*.6+uT*uViento*.3*(1.-y); p.z+=cos(uT*.5+id*1.3)*.5;
  p.x=uCen.x+mod(p.x-uCen.x+uCaja.x*.5,uCaja.x)-uCaja.x*.5;
  float a=uT*2.+id*7.; vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*aP.xy*vec2(1.,.55+.45*sin(uT*3.+id));
  vec3 w=p+(uCamR*q.x+uCamU*q.y)*uTam*(.6+.8*s.z);
  vQ=aP.xy; vW=w; vS=s.z; gl_Position=uVP*vec4(w,1.);
}`;
  const FS_PART = `#version 300 es
precision highp float;
in vec2 vQ; in vec3 vW; in float vS; layout(location=0) out vec4 oC; layout(location=1) out vec4 oN;
uniform vec3 uCol, uCol2, uCam, uFogC; uniform float uFogK;
void main(){ float r=length(vQ); if(r>1.) discard; float d=length(uCam-vW);
  vec3 c=mix(uCol,uCol2,vS)*(1.-.25*r); c=mix(c,uFogC,1.-exp(-d*uFogK));
  oC=vec4(c,0.); oN=vec4(.5,.5,1.,0.); }`;
  /* ---------- la pasada de tinta (pantalla) ---------- */
  const FS_TINTA = `#version 300 es
precision highp float;
${RUIDO}
${ESTILO}
in vec2 vUv; out vec4 o;
uniform sampler2D uC, uN, uD; uniform float uNear, uFar, uT, uFoco, uApert, uFade, uVig; uniform vec3 uTintaC, uPapelC, uFadeC;
float lin(float d){ float z=d*2.-1.; return 2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear)); }
float L(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
void main(){
  int e=qd(); vec4 A=uED[e], B=uEB[e], C=uEC[e];
  /* C: línea, ancho (px), temblor, cortes · B.w: borde de acuarela · A: papel(x), mono(y), halo(z), (w) granulado de papel */
  vec2 px=1./uRes; float tq=floor(uT*12.)/12.;          // la tinta hierve a 12 cuadros por segundo
  vec2 jit=(vec2(vn(vUv*vec2(37.,21.)+tq*3.1),vn(vUv*vec2(23.,41.)-tq*2.3))-.5)*C.z*2.5*px;
  vec2 uv=vUv+jit;
  vec3 col=texture(uC,vUv).rgb;
  /* foco: desenfoque en disco según la distancia al plano de foco */
  float dC=lin(texture(uD,vUv).r);
  if(uApert>0.){ float coc=clamp(abs(dC-uFoco)/max(dC,.1)*uApert,0.,1.)*7.;
    if(coc>.4){ vec3 acc=col; float wsum=1.;
      for(int i=0;i<16;i++){ float fi=float(i); vec2 o=vec2(cos(fi*2.4),sin(fi*2.4))*sqrt((fi+.5)/16.)*coc*px*1.6;
        float dS=lin(texture(uD,vUv+o).r); float w=dS<dC-.5?clamp(abs(dS-uFoco)/max(dS,.1)*uApert*7./coc,0.,1.):1.;
        acc+=texture(uC,vUv+o).rgb*w; wsum+=w; }
      col=acc/wsum; } }
  /* contornos: profundidad relativa y normal, con el peso de tinta de la pieza */
  float r=C.y*(.75+.5*vn(vUv*vec2(90.,60.)+tq));        // el trazo engorda y adelgaza
  vec2 o1=vec2(r,0.)*px, o2=vec2(0.,r)*px;
  float d0=lin(texture(uD,uv).r);
  float dl=lin(texture(uD,uv-o1).r), dr=lin(texture(uD,uv+o1).r), dd=lin(texture(uD,uv-o2).r), du=lin(texture(uD,uv+o2).r);
  vec4 n0=texture(uN,uv), nl=texture(uN,uv-o1), nr=texture(uN,uv+o1), nd=texture(uN,uv-o2), nu=texture(uN,uv+o2);
  float ed=(abs(dl+dr-2.*d0)+abs(dd+du-2.*d0))/max(d0,.1);
  float edge=smoothstep(.03,.09,ed);
  vec3 N0=n0.xyz*2.-1.;
  float en=max(max(1.-dot(N0,nl.xyz*2.-1.),1.-dot(N0,nr.xyz*2.-1.)),max(1.-dot(N0,nd.xyz*2.-1.),1.-dot(N0,nu.xyz*2.-1.)));
  edge=max(edge,smoothstep(.25,.6,en));
  float ink=max(max(n0.a,max(nl.a,nr.a)),max(nd.a,nu.a));
  edge*=ink;
  edge*=mix(1.,smoothstep(.25,.62,vn(vUv*vec2(55.,38.)+vec2(tq*1.7,0.))),C.w);   // el pincel se levanta: bordes perdidos
  /* acuarela: el pigmento se acumula en los bordes de cada mancha */
  vec3 bl=(texture(uC,vUv+px*vec2(3.,0.)).rgb+texture(uC,vUv-px*vec2(3.,0.)).rgb+texture(uC,vUv+px*vec2(0.,3.)).rgb+texture(uC,vUv-px*vec2(0.,3.)).rgb)*.25;
  col*=1.-B.w*clamp((L(bl)-L(col))*2.5,-.15,.35);
  /* halo de lo que brilla (faroles, el sol): alfa del color = emisión */
  if(A.z>0.){ vec3 g=vec3(0.); for(int i=0;i<12;i++){ float fi=float(i); vec2 o=vec2(cos(fi*2.4),sin(fi*2.4))*sqrt((fi+.5)/12.)*px*38.;
      vec4 s=texture(uC,vUv+o); g+=s.rgb*s.a; } col+=g/12.*A.z*1.6; }
  /* monocromo con acento: todo pasa a tinta salvo el rojo almagre */
  float mx=max(col.r,max(col.g,col.b)), mn=min(col.r,min(col.g,col.b)), sat=(mx-mn)/max(mx,1e-3);
  float acc=smoothstep(.42,.62,sat)*smoothstep(.1,.22,col.r-max(col.g,col.b));
  vec3 mono=vec3(L(col))*vec3(1.,.985,.95);
  col=mix(col,mono,A.y*(1.-acc));
  col=mix(col,sqrt(max(col,0.)),.28*A.y);                 // la tinta aguada deja respirar el papel: medios más claros
  col=mix(col,uTintaC,clamp(edge*C.x,0.,1.)*.92);
  /* papel: fibras, grano y la textura que el agua levanta */
  float fib=fbm(vUv*uRes/vec2(180.,40.))*.6+fbm(vUv*uRes/9.)*.4, grn=h12(floor(vUv*uRes));
  vec3 pap=uPapelC*(1.-.10*fib-.05*grn);
  col*=mix(vec3(1.),pap,A.x);
  col*=1.-A.w*.18*(vn(vUv*uRes/3.)-.5);
  /* viñeta y fundido */
  vec2 q=vUv-.5; col*=1.-uVig*dot(q,q)*1.6;
  col=mix(col,uFadeC,uFade);
  o=vec4(col,1.);
}`;
  const FS_COPIA = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uC; void main(){ o=texture(uC,vUv); }`;
  T.SH = { VS, FS, FS_SOMBRA, FS_CIELO, VS_PANT, VS_PART, FS_PART, FS_TINTA, FS_COPIA, RUIDO };

  /* ---------- estilos: números para el mismo G-búfer ---------- */
  /* A = [bandas, plano, lavado, sombraTinta] · B = [bordeLuz, brillo, saturación, bordeAcuarela]
     C = [línea, anchoPx, temblor, cortes] · D = [papel, mono, halo, granoPapel] */
  T.ESTILOS = {
    tinta:    { nombre: 'Tinta (sumi-e)', A: [3, 0, .85, .75], B: [.35, .2, .9, .55], C: [1, 1.7, .9, .5], D: [.95, .88, .9, 1] },
    acuarela: { nombre: 'Acuarela',      A: [0, 0, 1, .55],   B: [.3, .15, .85, 1], C: [.42, 1.2, 1.2, .72], D: [.85, 0, .8, 1] },
    lowpoly:  { nombre: 'Low poly',      A: [0, 1, 0, .3],    B: [.2, .1, 1.05, 0], C: [.22, .9, 0, 0], D: [.12, 0, .6, .1] },
    natural:  { nombre: 'Natural',       A: [0, 0, .12, .35], B: [.25, .5, 1, 0], C: [0, 1, 0, 0], D: [.04, 0, .7, 0] },
  };
})(T3D);
