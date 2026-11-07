/* =====================================================================
   AGUA PASADA v4 · EL «CALABOZO» DE A.L.M.A.: la jaula de objetos perdidos del almacén
   No es una sala aparte: es la esquina del fondo a la izquierda del mismo almacén (23_alma.js), con la jaula de malla de alambre,
   marco de angular y puerta con candado (jaula3D, con volumen: quien está dentro queda detrás de la malla de delante). A la mañana
   siguiente el sol entra por las ventanas altas por encima de la jaula, con el polvo brillando en los haces.
   Las escenas ponen a Rosa en (−260, 800) y a Ramiro en (90, 440) con sus cámaras; para no tocarlas, drawCalabozo dibuja el almacén
   desplazado: lo que la escena llama (x, z) es el punto (x − CB_OFF.x, z − CB_OFF.z) del almacén. Rosa cae dentro de la jaula
   (−600, 1080), en el mismo sitio donde se la ve en los planos generales del epílogo, y Ramiro fuera, delante (−250, 720).
   El almacén se dibuja con la cámara llevada a sus coordenadas; cada cosa que mete la escena (o.items) se dibuja con la cámara de
   la escena y su clave de profundidad pasada al almacén.
   drawCalabozo(t, { mode: 'dia'|'noche', items, fx, door (0…1 la puerta de la jaula abierta) })
   ===================================================================== */
const CB_OFF = { x: 340, z: -280 };
function calabozoPaint() { juntaAPPaint(); }
function drawCalabozo(t, o = {}) {
  const C = { x: CAM.x, z: CAM.z }, scene = f => () => { const sx = CAM.x, sz = CAM.z; CAM.x = C.x; CAM.z = C.z; T0(); try { f(); } finally { CAM.x = sx; CAM.z = sz; T0(); } };
  CAM.x -= CB_OFF.x; CAM.z -= CB_OFF.z;
  try {
    drawAlma(t, { mode: o.mode === 'noche' ? 'noche' : 'dia', lamps: o.mode === 'noche' ? 1 : 0, board: 1, hour: 9.1, cellOpen: o.door ?? 0, shaft: .15,
      items: o.items ? (put_, tt) => o.items((k, f) => put_(k - CB_OFF.z, scene(f)), tt) : null, fx: o.fx ? tt => scene(() => o.fx(tt))() : null });
  } finally { CAM.x = C.x; CAM.z = C.z; T0(); }
}
/* =====================================================================
   LA SALA DE LA JUNTA (versión de «Agua pasada»): una sala en sombra con una sola luz con cuerpo
   La Junta de Sinergia son tres archivadores en sombra: están de pie sobre la mesa larga del tribunal (y 52), bajo una lámpara de
   pantalla esmaltada que cuelga sobre ellos; el cono de luz se ve en el aire con el polvo brillando dentro y todo lo demás queda a
   oscuras (las paredes de madera, las cortinas cerradas, el escudo de latón).
   Planta (cm): sala x −560…560, z −200…900, techo a y −380; la mesa x −260…260, z 280…680, tablero a y −52 (la Junta en z 600, el
   teléfono que pone la escena en (0, 380)); la lámpara en (0, −290, 560).
   drawJuntaAP(t, o): o.items(put, t), o.fx(t), o.lamp (0…1, por defecto 1). Mismas opciones que drawJunta de «Desde Rejilla con amor».
   ===================================================================== */
const JAP = { X0: -560, X1: 560, ZF: -200, ZB: 900, Y0: -380, T: { x0: -260, x1: 260, z0: 280, z1: 680, top: -52 }, LAMP: { x: 0, y: -290, z: 560 } };
const JAPX = {};
function juntaAPPaint() { const W_ = JAP.X1 - JAP.X0, D_ = JAP.ZB - JAP.ZF, H_ = -JAP.Y0;
  JAPX.back = matWood(W_, H_, { seed: 950, c: [70, 46, 34], plank: 60, d: 1 }); { const g = JAPX.back.g, X = x => x - JAP.X0, Y = y => y - JAP.Y0;
    for (let x = 40; x < W_; x += 140) { g.fillStyle = 'rgba(20,12,8,.45)'; g.fillRect(x, 20, 3, H_ - 40); g.fillStyle = 'rgba(255,220,180,.08)'; g.fillRect(x + 3, 20, 1.5, H_ - 40); }
    g.fillStyle = 'rgba(20,12,8,.5)'; g.fillRect(0, Y(-110), W_, 6); g.fillStyle = 'rgba(255,220,180,.1)'; g.fillRect(0, Y(-104), W_, 2);
    /* el escudo de latón de la Junta, sin brillo */ g.strokeStyle = 'rgb(150,120,60)'; g.lineWidth = 5; g.beginPath(); g.arc(X(0), Y(-250), 46, 0, TAU); g.stroke(); g.fillStyle = 'rgb(130,104,52)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('J · S', X(0), Y(-250)); g.font = '13px "Bebas Neue", sans-serif'; g.fillText('JUNTA DE SINERGIA', X(0), Y(-188));
    /* las cortinas cerradas de los dos ventanales */ for (const xc of [-360, 360]) { const gr = g.createLinearGradient(X(xc - 110), 0, X(xc + 110), 0); for (let i = 0; i <= 10; i++) gr.addColorStop(i / 10, i % 2 ? 'rgb(70,24,30)' : 'rgb(100,36,42)'); g.fillStyle = gr; g.fillRect(X(xc - 110), Y(-340), 220, 250); g.fillStyle = 'rgba(255,200,170,.12)'; g.fillRect(X(xc - 2), Y(-340), 4, 250); } }
  JAPX.side = matWood(D_, H_, { seed: 951, c: [60, 40, 30], plank: 60, d: .8 }); JAPX.floor = matWood(W_, D_, { seed: 952, c: [74, 30, 32], plank: 26, d: .7 }); JAPX.ceil = matWash(W_, D_, [34, 30, 32], { seed: 953 });
  JAPX.top = matWood(520, 400, { seed: 954, c: [64, 40, 30], plank: 400, d: 1 });
  /* v5 · la madera gastada: la mugre del zócalo, los roces de los respaldos, el polvo en lo alto y las esquinas en sombra; en el suelo, el camino de la puerta a la mesa */
  for (const [T, sd] of [[JAPX.back, 955], [JAPX.side, 956]]) texDesgaste(T, { seed: sd, ao: [40, 30, 60, 60], aoA: .5, mugre: 60, mugreA: .45, rozaduras: { y: H_ - 150, h: 14, n: T.w / 12 }, polvo: 60, polvoA: .12 });
  { const g = JAPX.floor.g; for (let i = 0; i < 30; i++) { const u = i / 30, x = W_ / 2 + Math.sin(u * 3) * 40, y = D_ * (.55 + u * .45); g.fillStyle = 'rgba(236,200,180,.035)'; g.beginPath(); g.ellipse(x, y, 70, 34, 0, 0, TAU); g.fill(); } texDesgaste(JAPX.floor, { seed: 957, ao: [60, 0, 60, 60], aoA: .5, manchas: 8 }); }
  for (const [T, k] of [[JAPX.back, .3], [JAPX.side, .45], [JAPX.floor, .35], [JAPX.top, .2]]) texShade(T, [40, 34, 60], k); }
/* v5 · lo que hay sobre la mesa del tribunal, en los extremos (el centro es de la Junta y del teléfono): la pila de expedientes con el sello
   de la gota y la jarra de agua con su vaso */
function japqMesa(t, top) { const y = top; for (let i = 0; i < 5; i++) { const c = [[196, 170, 110], [170, 120, 90], [120, 140, 170], [214, 200, 160], [150, 100, 80]][i], dx = (hsh(i, 3) - .5) * 6; box3({ x0: -222 + dx, x1: -178 + dx, y0: y - 3 * (i + 1), y1: y - 3 * i, z0: 330, z1: 362 }, { top: shc(c, .15), front: c, left: shc(c, -.3), right: shc(c, -.25) }); }
  { const p = PJ(-200, y - 15.2, 346), s = PS(346); ctx.fillStyle = 'rgb(150,40,40)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 5 * s, 1.6 * s, 0, 0, TAU); ctx.fill(); }
  cil3([200, y, 350], [200, y - 26, 350], 7, [180, 206, 214], { a: .45, shine: 1.4 }); cil3([200, y - 2, 350], [200, y - 16, 350], 6.4, [120, 170, 190], { a: .35 }); cil3([222, y, 360], [222, y - 10, 360], 3.2, [190, 214, 220], { a: .5, shine: 1.3 }); }
/* la lámpara de pantalla esmaltada colgada sobre la Junta (on 0…1) */
function juntaLampara(on) { const L = JAP.LAMP, top = PJ(L.x, JAP.Y0, L.z), c = PJ(L.x, L.y, L.z), s = PS(L.z); ctx.strokeStyle = 'rgb(16,14,14)'; ctx.lineWidth = Math.max(.8 / U, 1.4 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 20 * s); ctx.stroke();
  const g = ctx.createLinearGradient(c[0] - 34 * s, 0, c[0] + 34 * s, 0); g.addColorStop(0, 'rgb(20,44,34)'); g.addColorStop(.35, 'rgb(56,104,80)'); g.addColorStop(1, 'rgb(14,30,24)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(c[0] - 34 * s, c[1]); ctx.quadraticCurveTo(c[0] - 30 * s, c[1] - 16 * s, c[0] - 8 * s, c[1] - 20 * s); ctx.lineTo(c[0] + 8 * s, c[1] - 20 * s); ctx.quadraticCurveTo(c[0] + 30 * s, c[1] - 16 * s, c[0] + 34 * s, c[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = on > .05 ? `rgba(255,240,200,${.5 + .5 * on})` : 'rgb(50,50,46)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 32 * s, 5.5 * s, 0, 0, TAU); ctx.fill(); }
function drawJuntaAP(t, o = {}) {
  lightsBegin(); T0(); SOL.on = 0; SOL.win = { x: -1e5, z0: 0, z1: 0, y0: 0, y1: 0 }; SOL.d = null;
  const on = o.lamp ?? 1, T = JAP.T, L = { x: JAP.LAMP.x, y: JAP.LAMP.y + 4, z: JAP.LAMP.z, yf: T.top - .5, r0: 30, rf: 250, col: [255, 226, 170], k: on, vol: .5, glow: 200 };
  hplane(JAPX.ceil, JAP.X0, JAP.X1, JAP.ZF, JAP.ZB, JAP.Y0); hplane(JAPX.floor, JAP.X0, JAP.X1, JAP.ZF, JAP.ZB, 0);
  vplane(JAPX.back, [JAP.X0, JAP.ZB], [JAP.X1, JAP.ZB], JAP.Y0, 0); vplane(JAPX.side, [JAP.X0, JAP.ZF], [JAP.X0, JAP.ZB], JAP.Y0, 0); vplane(JAPX.side, [JAP.X1, JAP.ZB], [JAP.X1, JAP.ZF], JAP.Y0, 0);
  conoLuz(L);
  /* la mesa del tribunal: tablero con brillo y faldón de madera hasta el suelo */
  put(T.z1, () => { box3({ x0: T.x0, x1: T.x1, y0: T.top, y1: T.top + 6, z0: T.z0, z1: T.z1 }, { front: [46, 28, 22], left: [36, 22, 18], right: [36, 22, 18] }); if (CAM.y < T.top) hplane(JAPX.top, T.x0, T.x1, T.z0, T.z1, T.top);
    box3({ x0: T.x0 + 14, x1: T.x1 - 14, y0: T.top + 6, y1: 0, z0: T.z0 + 14, z1: T.z1 - 14 }, { front: [34, 20, 16], left: [26, 16, 12], right: [26, 16, 12] });
    const P = poly3([[T.x0 + 20, T.top - .3, T.z0 + 20], [T.x1 - 20, T.top - .3, T.z0 + 20], [T.x1 - 20, T.top - .3, T.z1 - 20], [T.x0 + 20, T.top - .3, T.z1 - 20]]); if (P) { const c = PJ(L.x, T.top, L.z), s = PS(L.z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 240 * s); g.addColorStop(0, `rgba(255,230,180,${.35 * on})`); g.addColorStop(1, 'rgba(255,230,180,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } });
  /* v5 · las sombras de contacto de la mesa y de las sillas y el rincón de las paredes */
  sombraContacto(T.x0, T.x1, T.z0, T.z1, { r: 30, a: .55 }); for (const [x, z] of [[-340, 420], [340, 420], [-340, 600], [340, 600]]) sombraContacto(x - 24, x + 24, z - 22, z + 22, { r: 12, a: .45 });
  rinconSombra([JAP.X0, JAP.ZB], [JAP.X1, JAP.ZB], { h: 34, d: 50, a: .4 }); rinconSombra([JAP.X0, JAP.ZF], [JAP.X0, JAP.ZB], { h: 34, d: 40, a: .35 }); rinconSombra([JAP.X1, JAP.ZF], [JAP.X1, JAP.ZB], { h: 34, d: 40, a: .35 });
  put(330, () => japqMesa(t, T.top));
  /* sillas vacías de respaldo alto a los lados, en sombra */ for (const [x, z] of [[-340, 420], [340, 420], [-340, 600], [340, 600]]) put(z, () => { box3({ x0: x - 24, x1: x + 24, y0: -44, y1: -38, z0: z - 22, z1: z + 22 }, { front: [40, 24, 20], top: [56, 34, 28] }); box3({ x0: x + (x < 0 ? -24 : 18), x1: x + (x < 0 ? -18 : 24), y0: -150, y1: -38, z0: z - 22, z1: z + 22 }, { front: [44, 26, 22], left: [34, 20, 16], right: [34, 20, 16] }); });
  put(JAP.LAMP.z - 1, () => juntaLampara(on));
  if (o.items) o.items(put, t);
  /* el polvo: casi invisible en la sombra, brilla dentro del cono */
  dustPut(dustAmbient(t, { x0: -340, x1: 340, y0: -300, y1: -56, z0: 300, z1: 820 }, 700, 31), { bands: [[0, 560], [560, 2000]], dim: .02, bright: 1, size: 1.2, dcol: [170, 160, 170] });
  flush();
  tint('34,34,60', .46);
  conoVol(L);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
