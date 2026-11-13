/* =====================================================================
   OPERACIÓN TÓNER · LO PLASTIFICADO Y LA UTILERÍA DEL EPISODIO (sufijo TN; las ayudas propias de este archivo empiezan por «pl»)
   En el mundo (cm; la altura y hacia arriba; se llaman dentro de un put_):
   · fundaTN (la funda de plastificar genérica: el mismo material que la de la Copia, copiaFundaSV), tarjetaPlastTN (la tarjeta en la mano),
     plastiTarjetasTN (la plastificadora de tarjetas, junto al reloj de fichar);
   · fotoPlantaTN, relojCincoTN, avionPlastTN, ventanaPlastTN (la ventana de la planta 30 tapada con plástico), florTN y florPlastTN,
     estanteConservaTN, enchufeTN, cajaArchivoTN, listaTN, arcoDuplicadoTN, bocadilloTN y preguntasTN, charcoCalleTN, paraguasTN,
     radiadorTN, ordenTonerTN, fotosCorchoTN.
   En pantalla (px de dispositivo; k = insK() = H / 1000; los insertos aceptan o.a, o.x, o.y (centro, 0…1), o.w (ancho en px/k) y o.rot):
   · fundaPantTN, tarjetaPlastPantTN, conformePantTN, avionPlastPantTN, ordenTonerPantTN, consolaCopiaPantTN, y la lluvia: lluviaTN.
   Todo lo que no cambia (papeles, fotos, la orden, el estante, lo de fuera de la ventana y su cinta) se pinta una vez en la carga y vive en PLX_TN.
   Nada guarda estado entre cuadros: lo que se mueve solo (el brillo de las fundas, el viento, las gotas) es función de t (o de T_TP, el reloj de la
   escena, si la firma no lleva t). Sin ctx.filter. Lo que cuesta (1280 × 720, sin GPU): la ventana en primer plano, 6–9 ms; un inserto, 5–6 ms;
   todo lo demás, por debajo de 1,5 ms.
   DÓNDE SE ORDENA CADA COSA (put_): la ventana, en 999.6 (encima del ventanal); el «17:00», en 998.5; las fotos de planta, en el o.mesa de
   oficinaMN; la plastificadora de tarjetas, por delante del reloj (MNV.RELOJ.z − 31); el estante, en z − 19; el enchufe, en z − 1; la caja, en
   z − 26; el arco, en VE.ARCO.z − 1; el charco, antes que quien lo pisa (z grande); los bocadillos y las preguntas, lo último (z pequeña o fx);
   la lluvia, en fx; lo que alguien lleva en la mano (tarjeta, flor, avión, lista, paraguas), en el `after` de ese personaje.
   Reutiliza las ayudas de la utilería de «Solo para tus votos» (urPapelSV, urCeloSV, urBoliSV, urInsSV…) y de «El mañana nunca muere».
   ===================================================================== */
const PLX_TN = {};
/* =========================== EL PLÁSTICO =========================== */
/* LA FUNDA DE PLASTIFICAR en el contexto g, centrada en (0, 0), de w × h (en las unidades del contexto: px): de atrás adelante, el plástico
   lechoso, lo que lleva dentro (o.dentro(g, w, h, cel)), el tinte frío, la línea del sellado, lo que la escena pinte encima (o.encima), dos
   reflejos fijos y la banda de brillo que la recorre en diagonal, y el canto: un filo oscuro y el canto blanco. Es el material de copiaFundaSV.
   o.cel (el «grano»: de él salen el radio de las esquinas y los grosores; por defecto, el lado corto / 21, como la Copia), o.r (radio),
   o.brillo (sin dar: la banda pasa sola cada o.cada = 4,4 s, con o.t y o.fase; un número 0…1: su posición; false: sin banda), o.a,
   o.sombra (alfa de la sombra que deja debajo), o.leche (.16: lo opaco que es el plástico), o.esquina (0…1: la de arriba a la derecha, levantada) */
function plFundaTN(g, w, h, o = {}) { const c = o.cel ?? Math.min(w, h) / 21, r = Math.min(o.r ?? 2.3 * c, w / 2, h / 2), A = o.a ?? 1, esq = clamp(o.esquina ?? 0) * Math.min(4.2 * c, w * .45, h * .45);
  const camino = (d = 0) => { const x0 = -w / 2 + d, x1 = w / 2 - d, y0 = -h / 2 + d, y1 = h / 2 - d, rr = Math.max(.5, r - d); g.beginPath(); g.moveTo(x0 + rr, y0);
    if (esq > 1) { g.lineTo(x1 - esq, y0); g.lineTo(x1, y0 + esq); } else { g.lineTo(x1 - rr, y0); g.arcTo(x1, y0, x1, y0 + rr, rr); }
    g.lineTo(x1, y1 - rr); g.arcTo(x1, y1, x1 - rr, y1, rr); g.lineTo(x0 + rr, y1); g.arcTo(x0, y1, x0, y1 - rr, rr); g.lineTo(x0, y0 + rr); g.arcTo(x0, y0, x0 + rr, y0, rr); g.closePath(); };
  g.save(); g.globalAlpha = A; g.lineJoin = 'round'; g.lineCap = 'round';
  if (o.sombra) { g.save(); g.translate(.55 * c, .75 * c); camino(); g.fillStyle = `rgba(18,20,36,${o.sombra === true ? .28 : o.sombra})`; g.fill(); g.restore(); }
  camino(); g.fillStyle = `rgba(214,230,248,${o.leche ?? .16})`; g.fill();
  if (o.dentro) { g.save(); o.dentro(g, w, h, c); g.restore(); g.globalAlpha = A; }
  g.save(); camino(); g.clip(); g.fillStyle = 'rgba(186,218,246,.1)'; g.fillRect(-w / 2, -h / 2, w, h);
  /* la línea del sellado: un filete claro a media celda del canto, con su sombra por dentro */
  if (o.sellado !== false) { const lw = Math.max(1, .13 * c), d = .62 * c; camino(d + lw); g.strokeStyle = 'rgba(30,50,84,.2)'; g.lineWidth = lw; g.stroke(); camino(d); g.strokeStyle = 'rgba(255,255,255,.62)'; g.lineWidth = lw; g.stroke(); }
  if (o.encima) { g.save(); o.encima(g, w, h, c); g.restore(); g.globalAlpha = A; }
  /* el brillo: dos reflejos fijos, muy suaves (siempre parece plástico) y la banda que la recorre de esquina a esquina */
  { const G = (p, an, al, p2, an2, al2) => { const gr = g.createLinearGradient(-w, -h, w, h), q = v => clamp((v + .5) / 2, 0, 1); gr.addColorStop(q(p - an), 'rgba(255,255,255,0)'); gr.addColorStop(q(p), `rgba(255,255,255,${al})`); gr.addColorStop(q(p + an), 'rgba(255,255,255,0)');
      if (p2 !== undefined) { gr.addColorStop(q(p2 - an2), 'rgba(255,255,255,0)'); gr.addColorStop(q(p2), `rgba(255,255,255,${al2})`); gr.addColorStop(q(p2 + an2), 'rgba(255,255,255,0)'); } return gr; };
    g.fillStyle = G(.17, .06, .2, .29, .025, .14); g.fillRect(-w / 2, -h / 2, w, h);
    let p = null; if (typeof o.brillo === 'number') p = lerp(-.3, 1.3, o.brillo); else if (o.brillo !== false) { const u = ((((o.t ?? 0) / (o.cada ?? 4.4) + .15 + (o.fase ?? 0)) % 1) + 1) % 1; if (u < .24) p = lerp(-.3, 1.3, u / .24); }
    if (p !== null && p > -.3 && p < 1.3) { g.fillStyle = G(p, .065, .56, p - .13, .025, .3); g.fillRect(-w / 2, -h / 2, w, h); } }
  g.restore();
  /* el canto: un filo oscuro por fuera (para que se recorte sobre una pared clara) y el canto blanco; el destello de la esquina */
  { const lo = Math.max(1, .1 * c), lb = Math.max(1, .2 * c); camino(); g.strokeStyle = 'rgba(30,46,74,.6)'; g.lineWidth = lo; g.stroke(); camino(lo * .5 + lb * .5); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = lb; g.stroke();
    if (r > lb * 2.4) { g.strokeStyle = 'rgba(24,36,60,.3)'; g.lineWidth = lo; g.beginPath(); g.arc(w / 2 - r, h / 2 - r, r - lb * 1.6, .1, PI / 2 - .1); g.stroke();
      if (c >= 3) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = lb * .8; g.beginPath(); g.arc(-w / 2 + r, -h / 2 + r, Math.max(.5, r - lb * 2.1), PI + .25, PI * 1.5 - .25); g.stroke(); } }
    if (esq > 1) { const x1 = w / 2, y0 = -h / 2; g.fillStyle = 'rgba(20,30,50,.25)'; g.beginPath(); g.moveTo(x1 - esq, y0); g.lineTo(x1, y0 + esq); g.lineTo(x1 - esq * .86, y0 + esq * 1.12); g.closePath(); g.fill();
      g.fillStyle = 'rgba(236,244,252,.9)'; g.strokeStyle = 'rgba(30,46,74,.6)'; g.lineWidth = lo; g.beginPath(); g.moveTo(x1 - esq, y0); g.lineTo(x1, y0 + esq); g.lineTo(x1 - esq * .92, y0 + esq * .92); g.closePath(); g.fill(); g.stroke(); } }
  g.restore(); return { w, h, cel: c }; }
/* la fase del brillo de cada cosa: que no brillen todas a la vez */
const plFaseTN = (x, z) => hsh(x * .0137 + 1.7, z * .0071);
/* UNA FUNDA DE PLASTIFICAR EN EL MUNDO, de cara a cámara: el centro en (x, altura y, z), w × h cm. Lo que plastifica se pinta antes (o dentro:
   o.dentro(g, wpx, hpx, cel), en px, con el origen en el centro). o.brillo (sin dar: pasa sola; 0…1: posición; false), o.rot, o.a, o.sombra,
   o.leche, o.esquina, o.cel (cm), o.fase. Devuelve { X, Y, u } (el centro en px y los px por cm) */
function fundaTN(x, y, z, w, h, o = {}) { const Q = cosaPxRR(x, y, z, o.k ?? 1); if (!Q || z - CAM.z < 20) return null; const u = Q.u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); if (o.rot) ctx.rotate(o.rot); ctx.imageSmoothingEnabled = true;
  plFundaTN(ctx, w * u, h * u, { t: T_TP, fase: plFaseTN(x, z), ...o, cel: o.cel != null ? o.cel * u : undefined }); ctx.restore(); T0(); return { X: Q.X, Y: Q.Y, u }; }
/* lo mismo en pantalla: el centro en (cx, cy) px, w × h px */
function fundaPantTN(cx, cy, w, h, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, cy); if (o.rot) ctx.rotate(o.rot); ctx.imageSmoothingEnabled = true; plFundaTN(ctx, w, h, { t: T_TP, ...o }); ctx.restore(); T0(); }
/* un lienzo plano plastificado, de cara a cámara: el centro en (x, altura y, z); la hoja mide w × h cm y la funda le saca o.margen por cada lado */
function plHojaTN(c, x, y, z, w, h, o = {}) { const Q = cosaPxRR(x, y, z); if (!Q || z - CAM.z < 20) return null; const u = Q.u, m = o.margen ?? Math.min(w, h) * .07, a = o.a ?? 1; if (a <= .01) return null;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); if (o.rot) ctx.rotate(o.rot); ctx.imageSmoothingEnabled = true;
  plFundaTN(ctx, (w + 2 * m) * u, (h + 2 * m) * u, { t: T_TP, fase: plFaseTN(x, z), a, sombra: o.sombra ?? .28, brillo: o.brillo, esquina: o.esquina, leche: o.leche, cel: o.cel != null ? o.cel * u : undefined,
    dentro: g => { if (o.papel !== false) { g.fillStyle = 'rgba(30,40,64,.2)'; g.fillRect(-w / 2 * u + .2 * u, -h / 2 * u + .3 * u, w * u, h * u); } g.drawImage(c, -w / 2 * u, -h / 2 * u, w * u, h * u); } });
  if (o.celo) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) urCeloSV(ctx, sx * (w / 2 + m - 1.2) * u, sy * (h / 2 + m - 1.2) * u, o.celo * 3 * u, o.celo * u, sx * sy * -.78);
  ctx.restore(); T0(); return { X: Q.X, Y: Q.Y, u }; }
/* algo tumbado sobre una mesa o en el suelo: un rectángulo de w (a lo ancho) × d (hacia el fondo) cm, con el centro en (x, altura y, z) y girado
   rot sobre la vertical. fn(wpx, dpx, S) pinta en px con el origen en la esquina de atrás a la izquierda (S = px por cm) */
function plTumbadoTN(x, y, z, w, d, rot, fn) { if (z - d - CAM.z < 20) return false; const cr = Math.cos(rot), sr = Math.sin(rot), P = (lx, lz) => toPx(PJ(x + lx * cr - lz * sr, -y, z + lx * sr + lz * cr));
  const O = P(-w / 2, d / 2), Pu = P(w / 2, d / 2), Pv = P(-w / 2, -d / 2), S = PS(z) * U, wp = w * S, dp = d * S;
  ctx.save(); ctx.setTransform((Pu[0] - O[0]) / wp, (Pu[1] - O[1]) / wp, (Pv[0] - O[0]) / dp, (Pv[1] - O[1]) / dp, O[0], O[1]); ctx.imageSmoothingEnabled = true; fn(wp, dp, S); ctx.restore(); T0(); return true; }
/* un inserto de pantalla: la hoja C bajo su funda. Devuelve la caja R de urInsSV, con R.u = px por px del lienzo */
function plInsHojaTN(t, C, o, w0, rot0, extra) { const R = urInsSV(o, w0, C.height / C.width, rot0); R.u = R.w / C.width; if (R.a <= .01) return R; const m = R.w * (o.margen ?? .05);
  urAbreSV(R); plFundaTN(ctx, R.w + 2 * m, R.h + 2 * m, { t, a: R.a, sombra: .4, cel: R.w / 30, brillo: o.brillo, cada: 5.2, esquina: o.esquina,
    dentro: g => { g.fillStyle = 'rgba(20,28,50,.25)'; g.fillRect(-R.w / 2 + R.w * .008, -R.h / 2 + R.w * .012, R.w, R.h); g.drawImage(C, -R.w / 2, -R.h / 2, R.w, R.h); if (extra) extra(g, R); } });
  urCierraSV(); return R; }
/* una tira de cinta de embalar (el «celo ancho»): de (x0, y0) a (x1, y1), wd de ancho, con los cabos cortados a mordiscos */
function plCintaTN(g, x0, y0, x1, y1, wd, seed = 1, al = .84) { const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); g.save(); g.translate(x0, y0); g.rotate(an);
  g.beginPath(); g.moveTo(0, -wd / 2); g.lineTo(L, -wd / 2); for (let i = 1; i <= 5; i++) g.lineTo(L + (i % 2 ? wd * .16 * (.5 + hsh(i, seed)) : 0), -wd / 2 + wd * i / 5); g.lineTo(0, wd / 2); for (let i = 4; i >= 1; i--) g.lineTo(-(i % 2 ? wd * .16 * (.5 + hsh(i, seed + 3)) : 0), -wd / 2 + wd * i / 5); g.closePath();
  g.fillStyle = `rgba(200,172,116,${al})`; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,246,214,.42)'; g.fillRect(-wd, -wd / 2, L + 2 * wd, wd * .26); g.fillStyle = 'rgba(110,84,40,.3)'; g.fillRect(-wd, wd / 2 - wd * .15, L + 2 * wd, wd * .15);
  for (let i = 0, n = Math.ceil(L / wd / 1.3); i < n; i++) { g.fillStyle = `rgba(255,250,226,${.1 + .22 * hsh(i, seed + 9)})`; g.fillRect((i + hsh(i, seed + 7)) * wd * 1.3, -wd / 2, wd * (.05 + .1 * hsh(i, seed + 5)), wd); } g.restore(); g.restore(); }

/* =========================== LA TARJETA DE FICHAR, PLASTIFICADA =========================== */
/* la tarjeta de «El mañana nunca muere» con su sello «MAÑANA · 8:00» ya puesto (un lienzo pequeño, para verla en la mano y en la máquina) */
function plTarjetaTN() { if (PLX_TN.tarjeta) return PLX_TN.tarjeta; const C = tarjetaPaintMN(48), T = tamponMN('MAÑANA · 8:00', TINTA_MN.morada, 560, { alto: .3 }), c = mk(220, 450), g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.drawImage(C, 0, 0, 220, 450);
  const tw = 220 * .8, th = tw * T.height / T.width; g.translate(C.sello[0] / 2, C.sello[1] / 2); g.rotate(-.075); g.drawImage(T, -tw / 2, -th / 2, tw, th); return PLX_TN.tarjeta = c; }
/* LA TARJETA PLASTIFICADA en el mundo (9 × 19 cm × k, más el margen de la funda), con el centro en (x, altura y, z): para llevarla en la mano.
   o.rot, o.a, o.brillo */
function tarjetaPlastTN(x, y, z, k = 1, o = {}) { return plHojaTN(plTarjetaTN(), x, y, z, 9 * k, 19 * k, { rot: o.rot, a: o.a, brillo: o.brillo, margen: 1.2 * k, sombra: o.sombra ?? .22, papel: false }); }
/* la máquina y su pedestal: se pintan una vez */
function plPlastiPaintTN() { if (PLX_TN.plasti) return; const r = mulberry32(3310);
  { const T = tex(46, 20, 10), g = T.g, gr = g.createLinearGradient(0, 0, 0, 16.6); g.scale(46 / 38, 46 / 38); gr.addColorStop(0, 'rgb(208,214,224)'); gr.addColorStop(1, 'rgb(158,166,182)'); g.fillStyle = gr; g.fillRect(0, 0, 38, 16.6);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < .5 ? '240,244,250' : '40,46,60'},${.03 + r() * .05})`; g.fillRect(r() * 38, r() * 14, .1 + r() * .3, .1); }
    g.fillStyle = 'rgb(54,60,78)'; g.fillRect(0, 0, 38, 4); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 0, 38, .25); g.fillStyle = 'rgb(236,240,248)'; g.font = '2.7px "Bebas Neue", sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('PLASTIFICADORA DE TARJETAS', 1.4, 2.15, 28);
    /* la rejilla por la que se ven los rodillos, las flechas del paso y el hueco del piloto */
    g.fillStyle = 'rgb(22,24,32)'; g.fillRect(4, 5.6, 22, 5.6); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgb(176,182,196)'; g.fillRect(4, 6.2 + i * .78, 22, .26); }
    g.fillStyle = 'rgb(54,60,78)'; g.font = '700 1.5px "Space Mono", monospace'; g.fillText('ENTRA ▶', 1.2, 12.7); g.textAlign = 'right'; g.fillText('▶ SALE', 36.8, 12.7); g.textAlign = 'center'; g.fillText('LISTA', 32, 5.6);
    g.fillStyle = 'rgb(30,32,40)'; g.beginPath(); g.arc(32, 8.4, 1.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 15.9, 38, .7); PLX_TN.plasti = T; }
  { const T = tex(34, 36, 8), g = T.g, gr = g.createLinearGradient(0, 0, 30, 0); g.scale(34 / 30, 34 / 30); gr.addColorStop(0, 'rgb(212,214,218)'); gr.addColorStop(1, 'rgb(186,188,196)'); g.fillStyle = gr; g.fillRect(0, 0, 30, 32);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '60,62,76'},${.03 + r() * .05})`; g.fillRect(r() * 30, r() * 32, .1 + r() * .4, .1); }
    g.fillStyle = 'rgba(40,44,60,.3)'; g.fillRect(0, 0, 30, .5); g.fillStyle = 'rgb(96,100,112)'; g.fillRect(0, 28, 30, 4);
    /* el aviso, pegado con celo */
    g.save(); g.translate(15, 14); g.rotate(-.025); g.fillStyle = 'rgba(20,22,36,.25)'; g.fillRect(-11.6, -11.4, 24, 23.6); g.fillStyle = 'rgb(250,248,240)'; g.fillRect(-12, -11.8, 24, 23.6);
    g.fillStyle = 'rgb(40,42,56)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '5.6px "Bebas Neue", sans-serif'; g.fillText('PLASTIFIQUE', 0, -6.8, 21); g.fillText('SU TARJETA', 0, -1.5, 21);
    g.fillRect(-9, 1.9, 18, .45); g.font = '700 1.6px "Space Mono", monospace'; g.fillText('AL FICHAR · CADA DÍA', 0, 4.2); g.fillStyle = 'rgb(196,44,50)'; g.font = '3.6px "Bebas Neue", sans-serif'; g.fillText('OBLIGATORIO', 0, 8.3);
    urCeloSV(g, -9, -11.4, 6, 2.2, -.5); urCeloSV(g, 9.4, -11.2, 6, 2.2, .45); g.restore(); PLX_TN.plastiP = T; } }
/* LA PLASTIFICADORA DE TARJETAS en (x, z) (TNV.PLASTI): una máquina pequeña de sobremesa (46 × 20 × 26 cm) sobre un pedestal de 36 cm (56 en
   total: a la altura de un becario, y por debajo de los tarjeteros del reloj). Las tarjetas entran de canto por la izquierda (vienen del reloj) y salen plastificadas por la derecha.
   o.pasa (0…1: una tarjeta cruza: 0 = entera fuera, a la izquierda; 1 = entera fuera, a la derecha, ya con su funda), o.piloto ('verde' | 'rojo';
   sin dar: verde, y rojo parpadeando mientras pasa una tarjeta). OJO AL ORDEN: el reloj de fichar se pinta entero (con sus tarjeteros y su enchufe,
   que están en la pared) en MNV.RELOJ.z − 30 = 830: la plastificadora va por delante: put_(MNV.RELOJ.z − 31, …). Y el enchufe del reloj cae justo
   detrás del pedestal: mejor vestibuloSV(t, { reloj: { enchufe: false } }).
   Devuelve { entrada, salida }: [x, altura y, z] de las dos bocas (donde se deja y se recoge la tarjeta) */
function plastiTarjetasTN(t, x, z, o = {}) { const R = { entrada: [x - 36, 46, z - 2], salida: [x + 36, 46, z - 2] }; if (z - 15 - CAM.z < 20) return R; plPlastiPaintTN();
  const pasa = o.pasa == null ? null : clamp(o.pasa), dentro = pasa !== null && pasa > .12 && pasa < .88, vb = dentro ? Math.sin(t * 71) * .22 : 0, pil = o.piloto ?? (dentro ? 'rojo' : 'verde'), zf = z - 13, s = PS(zf);
  sombraContacto(x - 17, x + 17, z - 15, z + 15, { r: 10, a: .42 });
  box3({ x0: x - 17, x1: x + 17, y0: -36, y1: 0, z0: z - 15, z1: z + 15 }, { front: PLX_TN.plastiP, top: [226, 228, 232], left: [168, 170, 178], right: [158, 160, 170] });
  /* las dos repisas de alambre, a los lados, y la tarjeta que pasa (por detrás del cuerpo de la máquina) */
  for (const sg of [-1, 1]) { const a = PJ(x + sg * 23, -40.6, zf + 11), b = PJ(x + sg * 38, -40.6, zf + 11); ctx.strokeStyle = 'rgb(120,126,140)'; ctx.lineWidth = Math.max(1 / U, .7 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0], b[1] - 2.4 * s); ctx.stroke(); }
  if (pasa !== null) { const cxw = lerp(x - 36, x + 36, pasa), C = plTarjetaTN(), Q = cosaPxRR(cxw, 46, z - 2); if (Q) { const u = Q.u, mid = toPx(PJ(x, 0, z - 2))[0];
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
      /* la mitad que aún no ha entrado: cartulina mate */
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, mid, H); ctx.clip(); ctx.translate(Q.X, Q.Y); ctx.rotate(-PI / 2); ctx.fillStyle = 'rgba(20,20,34,.25)'; ctx.fillRect(-4.5 * u + .4 * u, -9.5 * u + .4 * u, 9 * u, 19 * u); ctx.drawImage(C, -4.5 * u, -9.5 * u, 9 * u, 19 * u); ctx.restore();
      /* la que ya ha salido: con su funda, rígida y brillante */
      ctx.save(); ctx.beginPath(); ctx.rect(mid, 0, W - mid, H); ctx.clip(); ctx.translate(Q.X, Q.Y); ctx.rotate(-PI / 2);
      plFundaTN(ctx, 11.4 * u, 21.4 * u, { t, brillo: pasa > .5 ? clamp((pasa - .5) / .45) : false, sombra: .25, dentro: g => g.drawImage(C, -4.5 * u, -9.5 * u, 9 * u, 19 * u) }); ctx.restore();
      ctx.restore(); T0(); } }
  box3({ x0: x - 23 + vb, x1: x + 23 + vb, y0: -56, y1: -36, z0: zf, z1: z + 13 }, { front: PLX_TN.plasti, top: [222, 226, 234], left: [140, 146, 160], right: [132, 138, 152] });
  /* el piloto y, mientras plastifica, el zumbido */
  { const p = PJ(x - 23 + 38.74 + vb, -(56 - 10.17), zf - .1), on = pil === 'rojo' ? Math.floor(t * 9) % 2 === 0 : true, col = pil === 'rojo' ? (on ? 'rgb(255,84,64)' : 'rgb(110,34,32)') : 'rgb(96,236,120)';
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0], p[1], 1.3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(p[0] - .4 * s, p[1] - .4 * s, .42 * s, 0, TAU); ctx.fill(); if (on) LGT(p[0], p[1], 14 * s, pil === 'rojo' ? '255,70,50' : '110,255,140', .35);
    if (dentro) { ctx.strokeStyle = 'rgba(40,44,60,.7)'; ctx.lineWidth = Math.max(1 / U, .6 * s); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 3; i++) { const e = ((t * 3.1 + i / 3) % 1), q = PJ(x - 14 + i * 14, -(57.5 + e * 6), zf), dx = (i - 1) * 2.4 * s * e; ctx.moveTo(q[0] + dx - 1.3 * s, q[1]); ctx.lineTo(q[0] + dx, q[1] - 1.6 * s); ctx.lineTo(q[0] + dx + 1.3 * s, q[1]); } ctx.stroke(); } }
  return R; }
/* EL INSERTO DE LA TARJETA PLASTIFICADA (pantalla): la tarjeta de tarjetaPantMN con su sello «MAÑANA · 8:00», bajo plástico, y un bolígrafo que
   intenta tachar el «8:00»: o.boli 0…1 = llega (0–.1) · primera raya: la punta resbala y se va de largo (.12–.34) · vuelve (.36–.46) · segunda,
   con rabia, en zigzag (.48–.72) · dos golpecitos con la punta (.74–.84) · se va (.86–1). El rastro de tinta se encoge en gotitas y se borra
   solo: no queda nada. o.a, o.x, o.y, o.w (400), o.rot, o.n (el número de la becaria), o.brillo. Devuelve la caja de tarjetaPantMN más
   { hx, hy } (el centro del «8:00», en px) y { nic } (0…1: cuánto resbala la punta ahora, para el sonido) */
function tarjetaPlastPantTN(t, o = {}) { const C = tarjetaPaintMN(o.n ?? 48), a = o.a ?? 1, rot = o.rot ?? -.06, bo = clamp(o.boli ?? 0), R = tarjetaPantMN(t, { n: o.n, a, x: o.x, y: o.y, w: o.w, rot, sello: 1 }); R.nic = 0; if (a <= .01) return R;
  const w = R.w, h = R.h, u = w / C.width, T = tamponMN('MAÑANA · 8:00', TINTA_MN.morada, 560, { alto: .3 }), tw = w * .8, th = tw * T.height / T.width, lx = (C.sello[0] - C.width / 2) * u, ly = (C.sello[1] - C.height / 2) * u, x0 = (T.hora[0] - .5) * tw, x1 = (T.hora[1] - .5) * tw, m = w * .075;
  { const mx = (x0 + x1) / 2, c1 = Math.cos(rot), s1 = Math.sin(rot), px = lx + mx * Math.cos(-.075), py = ly + mx * Math.sin(-.075); R.hx = R.x + px * c1 - py * s1; R.hy = R.y + px * s1 + py * c1; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(R.x, R.y); ctx.rotate(rot); ctx.imageSmoothingEnabled = true;
  plFundaTN(ctx, w + 2 * m, h + 2 * m, { t, a, cel: w / 17, brillo: o.brillo ?? (bo > .86 ? (bo - .86) / .14 : undefined), cada: 5.5, leche: .1 });
  /* las dos pasadas: cada una, una lista de puntos (en el sello) que la punta recorre con el tiempo */
  ctx.translate(lx, ly); ctx.rotate(-.075); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const dx = x1 - x0, P1 = [[x0 - dx * .14, th * .12], [x0 + dx * .3, th * .05], [x0 + dx * .66, -th * .03], [x1 + dx * .04, -th * .09], [x1 + dx * .5, th * .12], [x1 + dx * .86, th * .62]],
    P2 = [[x0 - dx * .1, -th * .14], [x1 - dx * .04, th * .13], [x0 + dx * .12, th * .04], [x1 + dx * .06, -th * .15], [x0 + dx * .3, -th * .02], [x1 + dx * .3, th * .2], [x1 + dx * .9, -th * .5], [x1 + dx * 1.2, -th * 1.1]];
  const en = (P, q) => { q = clamp(q) * (P.length - 1); const i = Math.min(P.length - 2, Math.floor(q)), f = q - i, p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)], f2 = f * f, f3 = f2 * f, c = d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * f + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * f2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * f3); return [c(0), c(1)]; };
  /* la punta acelera cuando pierde el agarre (el último tercio de cada pasada) */
  const QS = .64, curva = (q, ps) => q < QS ? q / QS * ps : ps + (1 - ps) * Math.pow((q - QS) / (1 - QS), .6), HOLD = .1, FADE = .09;
  const rastro = (P, b0, b1, ps) => { if (bo <= b0 || bo > b1 + HOLD + FADE) return; const qn = clamp((bo - b0) / (b1 - b0)), N = 70; for (let i = 0; i <= N * curva(qn, ps); i++) { const qi = i / N; let lo = 0, hi = 1; for (let k = 0; k < 12; k++) { const md = (lo + hi) / 2; if (curva(md, ps) < qi) lo = md; else hi = md; }
      const edad = (bo - (b0 + lo * (b1 - b0)) - HOLD) / FADE, al = clamp(1 - edad); if (al <= 0) continue; if (al < .7 && i % 3) continue; const p = en(P, qi), rr = Math.max(1, w * .0085 * (al < .7 ? .55 + al : 1));
      ctx.fillStyle = cssc([24, 30, 84], .95 * Math.min(1, al * 1.6)); ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, TAU); ctx.fill(); if (al < .7) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(p[0] - rr * .3, p[1] - rr * .35, rr * .3, 0, TAU); ctx.fill(); } } };
  rastro(P1, .12, .34, .6); rastro(P2, .48, .72, .714);
  /* dónde está la punta y cuánto va levantada */
  let tip, alto = 0, nic = 0; const fuera = [x1 + w * .75, th * 2.6], A1 = P1[0], A2 = P2[0], sobre = [(x0 + x1) / 2 + dx * .1, -th * .02];
  if (bo < .1) { const e = sm(bo / .1); tip = [lerp(fuera[0], A1[0], e), lerp(fuera[1], A1[1], e)]; alto = lerp(60, 14, e); }
  else if (bo < .12) { tip = A1; alto = lerp(14, 0, (bo - .1) / .02); }
  else if (bo < .34) { const q = (bo - .12) / .22; tip = en(P1, curva(q, .6)); nic = q > QS ? 1 : .25; }
  else if (bo < .46) { const e = sm((bo - .34) / .12), z0 = P1[P1.length - 1]; tip = [lerp(z0[0], A2[0], e), lerp(z0[1], A2[1], e)]; alto = Math.sin(e * PI) * 46 + (e > .9 ? 0 : 4); }
  else if (bo < .48) { tip = A2; alto = 0; }
  else if (bo < .72) { const q = (bo - .48) / .24; tip = en(P2, curva(q, .714)); nic = q > QS ? 1 : .5; }
  else if (bo < .86) { const e = (bo - .72) / .14, z0 = P2[P2.length - 1], k = sm(clamp(e / .3)); tip = [lerp(z0[0], sobre[0], k), lerp(z0[1], sobre[1], k)]; const g1 = seg(e, .42, .6), g2 = seg(e, .68, .86); alto = e < .3 ? Math.sin(k * PI) * 40 + 16 * k : 16 * (1 - Math.sin(g1 * PI)) * (1 - Math.sin(g2 * PI)); if (alto < 2.5 && e > .3) nic = .5; }
  else { const e = sm((bo - .86) / .14); tip = [lerp(sobre[0], fuera[0], e), lerp(sobre[1], fuera[1], e)]; alto = lerp(16, 70, e); }
  R.nic = bo > 0 && bo < 1 ? nic : 0;
  if (bo > 0 && bo < 1) { const sc = w / 330;
    /* las rayitas del chirrido, junto a la punta */
    if (nic >= 1) { ctx.strokeStyle = 'rgba(40,44,70,.75)'; ctx.lineWidth = Math.max(1, w * .006); ctx.beginPath(); for (let i = 0; i < 3; i++) { const an = -2.3 + i * .5 + Math.sin(t * 40) * .1, r0 = w * (.035 + .012 * i), r1 = r0 + w * .03; ctx.moveTo(tip[0] + Math.cos(an) * r0, tip[1] + Math.sin(an) * r0); ctx.lineTo(tip[0] + Math.cos(an) * r1, tip[1] + Math.sin(an) * r1); } ctx.stroke(); }
    urBoliSV(ctx, tip[0] + (nic >= 1 ? Math.sin(t * 90) * w * .003 : 0), tip[1], .78, sc, { alto: alto * w / 400, L: 470 }); }
  ctx.restore(); T0(); return R; }

/* =========================== LOS DESEOS CONCEDIDOS =========================== */
/* la foto de una planta: un ficus en su maceta, a todo color, con su pie de foto (360 × 480: 18 × 24 cm) */
function plPlantaPaintTN() { if (PLX_TN.planta) return PLX_TN.planta; const Wc = 360, Hc = 480, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(1730), B = 15;
  g.fillStyle = 'rgb(250,250,246)'; g.fillRect(0, 0, Wc, Hc); g.save(); g.beginPath(); g.rect(B, B, Wc - 2 * B, Hc - 2 * B - 26); g.clip();
  { const gr = g.createLinearGradient(0, 0, Wc, Hc); gr.addColorStop(0, 'rgb(255,236,170)'); gr.addColorStop(1, 'rgb(250,198,132)'); g.fillStyle = gr; g.fillRect(0, 0, Wc, Hc);
    g.fillStyle = 'rgba(255,254,230,.6)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(170, 0); g.lineTo(110, 380); g.lineTo(-30, 380); g.fill();
    g.fillStyle = 'rgb(168,108,62)'; g.fillRect(0, 384, Wc, 110); g.fillStyle = 'rgb(202,142,86)'; g.fillRect(0, 384, Wc, 7); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(110,64,30,${.1 + r() * .16})`; g.fillRect(r() * Wc, 392 + r() * 50, 20 + r() * 80, 1.4); }
    g.fillStyle = 'rgba(70,36,20,.34)'; g.beginPath(); g.ellipse(206, 408, 82, 13, 0, 0, TAU); g.fill(); }
  /* la maceta de barro */
  g.fillStyle = 'rgb(204,100,58)'; g.beginPath(); g.moveTo(118, 300); g.lineTo(242, 300); g.lineTo(224, 408); g.lineTo(136, 408); g.closePath(); g.fill(); g.fillStyle = 'rgba(110,40,24,.34)'; g.beginPath(); g.moveTo(198, 300); g.lineTo(242, 300); g.lineTo(224, 408); g.lineTo(196, 408); g.fill();
  g.fillStyle = 'rgba(255,214,180,.4)'; g.beginPath(); g.moveTo(128, 300); g.lineTo(146, 300); g.lineTo(154, 408); g.lineTo(142, 408); g.fill(); g.fillStyle = 'rgb(224,122,72)'; g.fillRect(108, 284, 144, 24); g.fillStyle = 'rgba(110,40,24,.3)'; g.fillRect(204, 284, 48, 24); g.fillStyle = 'rgba(255,224,196,.5)'; g.fillRect(108, 284, 144, 4); g.fillStyle = 'rgb(70,46,34)'; g.fillRect(114, 280, 132, 6);
  /* el tronco y las hojas, de abajo arriba */
  g.lineCap = 'round'; g.strokeStyle = 'rgb(118,82,48)'; g.lineWidth = 9; g.beginPath(); g.moveTo(180, 284); g.bezierCurveTo(186, 230, 172, 170, 180, 96); g.stroke(); g.strokeStyle = 'rgba(214,170,120,.5)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(177, 280); g.bezierCurveTo(183, 230, 169, 170, 177, 100); g.stroke();
  const COL = [[38, 128, 62], [60, 160, 78], [28, 104, 54]], hoja = (nx, ny, an, L, wd, ci) => { g.save(); g.translate(nx, ny); g.rotate(an); g.fillStyle = 'rgba(20,60,30,.3)'; g.beginPath(); g.moveTo(0, 3); g.quadraticCurveTo(L * .5, -wd + 3, L, 3); g.quadraticCurveTo(L * .5, wd + 5, 0, 3); g.fill();
    g.fillStyle = cssc(COL[ci]); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .45, -wd * 1.25, L, 0); g.quadraticCurveTo(L * .5, wd * 1.25, 0, 0); g.fill(); g.fillStyle = cssc(shc(COL[ci], .2), .7); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .45, -wd * 1.25, L, 0); g.quadraticCurveTo(L * .5, -wd * .3, 0, 0); g.fill();
    g.strokeStyle = 'rgba(200,240,176,.75)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(2, 0); g.lineTo(L - 4, 0); g.stroke(); g.restore(); };
  for (let i = 0; i < 17; i++) { const side = i % 2 ? 1 : -1, ny = 272 - i * 12.5, nx = 180 + Math.sin(i * .7) * 5, up = .3 + (i / 17) * .75 + (r() - .5) * .3; hoja(nx, ny, side > 0 ? -up : PI + up, 70 + r() * 30 - i * 1.2, 17 + r() * 6, i % 3); }
  hoja(180, 100, -PI / 2 - .2, 58, 17, 1); hoja(180, 104, -PI / 2 + .3, 52, 16, 0);
  g.restore(); g.strokeStyle = 'rgba(60,62,76,.25)'; g.lineWidth = 1; g.strokeRect(B, B, Wc - 2 * B, Hc - 2 * B - 26);
  g.fillStyle = 'rgb(66,68,82)'; g.font = '700 13.5px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PLANTA · Mod. P-1 · NO REGAR', Wc / 2, Hc - 22);
  return PLX_TN.planta = c; }
/* LA FOTO PLASTIFICADA DE UNA PLANTA, de pie en su soporte de alambre: la base en (x, altura y, z) (sobre una mesa de la planta 30: y = 56);
   18 × 24 cm × k más la funda. Lo único verde de la planta. o.rot, o.tiembla (0…1: tiembla con el hilo de aire), o.brillo, o.a */
function fotoPlantaTN(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z); if (!Q || z - CAM.z < 24) return; const u = Q.u * k, C = plPlantaPaintTN(), pw = 18, ph = 24, m = 1.3, tb = clamp(o.tiembla ?? 0), t = T_TP, a = o.a ?? 1; if (a <= .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.beginPath(); ctx.ellipse(1.4 * u, .4 * u, (pw / 2 + 3) * u, 2 * u, 0, 0, TAU); ctx.fill();
  /* el soporte: un alambre doblado, con sus dos patas hacia delante y los ganchos que sujetan la funda */
  ctx.strokeStyle = 'rgb(120,126,140)'; ctx.lineWidth = Math.max(1, .5 * u); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (const sg of [-1, 1]) { ctx.moveTo(sg * 5.6 * u, -9 * u); ctx.lineTo(sg * 6.4 * u, -.4 * u); ctx.lineTo(sg * 9.6 * u, .9 * u); } ctx.stroke();
  ctx.translate(0, -2.2 * u); ctx.rotate((o.rot ?? 0) + tb * (Math.sin(t * 33) * .035 + Math.sin(t * 21 + 1) * .02)); ctx.translate(0, -(ph / 2 + m) * u);
  plFundaTN(ctx, (pw + 2 * m) * u, (ph + 2 * m) * u, { t, fase: plFaseTN(x, z), a, brillo: o.brillo, cel: 1.25 * u, dentro: g => g.drawImage(C, -pw / 2 * u, -ph / 2 * u, pw * u, ph * u) });
  ctx.strokeStyle = 'rgb(150,156,170)'; ctx.lineWidth = Math.max(1, .55 * u); ctx.beginPath(); for (const sg of [-1, 1]) { ctx.moveTo(sg * 6.2 * u, (ph / 2 + m + 1.6) * u); ctx.lineTo(sg * 6.2 * u, (ph / 2 + m - 1.6) * u); } ctx.stroke();
  ctx.restore(); T0(); }
/* la hoja del «17:00» (552 × 396: 46 × 33 cm) */
function plCincoPaintTN() { if (PLX_TN.cinco) return PLX_TN.cinco; const [c, g] = urPapelSV(552, 396, [250, 249, 244], 1700), tin = 'rgb(40,42,56)';
  g.fillStyle = tin; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 17px "Space Mono", monospace'; g.fillText('SINERGIA S.A. · DIRECCIÓN · HORA OFICIAL', 276, 40); g.fillRect(40, 60, 472, 4);
  g.font = '268px "Bebas Neue", sans-serif'; g.fillText('17:00', 276, 208); g.fillRect(40, 322, 472, 2); g.font = '700 20px "Space Mono", monospace'; g.fillText('CONCEDIDO. (No tocar el reloj.)', 276, 354);
  return PLX_TN.cinco = c; }
/* EL «17:00»: una hoja plastificada (46 × 33 cm × k) pegada con celo encima del reloj de pared; (x, altura y, z) = el centro del reloj
   (en la planta 30: OF.CLOCK → (300, 200, 999)). o.a, o.brillo, o.rot */
function relojCincoTN(x, y, z, k = 1, o = {}) { plHojaTN(plCincoPaintTN(), x, y, z, 46 * k, 33 * k, { rot: o.rot ?? -.025, a: o.a, brillo: o.brillo, margen: 2.4 * k, sombra: .3, celo: 4.4 * k, cel: 1.7 * k }); }
/* el formulario de la encuesta (900 × 1110) */
function plConformePaintTN() { if (PLX_TN.conforme) return PLX_TN.conforme; const [c, g] = urPapelSV(900, 1110, [249, 247, 240], 1701), tin = 'rgb(52,54,68)', gris = 'rgb(120,122,134)'; g.scale(1.5, 1.5);
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '46px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 44, 74); g.font = '700 12px "Space Mono", monospace'; g.fillText('RECURSOS · TODAS LAS PLANTAS', 46, 93);
  g.lineWidth = 3; g.strokeStyle = tin; g.strokeRect(438, 36, 118, 58); g.textAlign = 'center'; g.font = '700 17px "Space Mono", monospace'; g.fillText('Mod. C-0', 497, 72); g.fillRect(44, 110, 512, 4);
  g.font = '70px "Bebas Neue", sans-serif'; g.fillText('ENCUESTA DE CLIMA LABORAL', 300, 196, 512); g.font = '13px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('(anónima · obligatoria · una sola respuesta)', 300, 224);
  g.fillStyle = tin; g.font = '700 37px "Space Mono", monospace'; g.fillText('¿ESTÁ USTED CONFORME?', 300, 322, 512);
  /* la única casilla, con su X ya impresa (en la misma tinta que el formulario) */
  g.lineWidth = 6; g.strokeRect(128, 384, 120, 120); g.lineCap = 'butt'; g.lineWidth = 17; g.beginPath(); g.moveTo(146, 402); g.lineTo(230, 486); g.moveTo(230, 402); g.lineTo(146, 486); g.stroke();
  g.textAlign = 'left'; g.font = '176px "Bebas Neue", sans-serif'; g.fillText('SÍ', 292, 506); g.fillStyle = gris; g.font = '12px "Space Mono", monospace'; g.fillText('* La X viene impresa.', 46, 560); g.fillText('  No es necesario rellenar nada.', 46, 578);
  g.fillStyle = tin; g.fillRect(44, 612, 512, 2); g.textAlign = 'center'; g.font = '700 17px "Space Mono", monospace'; g.fillText('Gracias por su conformidad.', 300, 656); g.fillStyle = gris; g.font = '11px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('Dirección · Cúmplase · NO DOBLAR · NO TACHAR', 46, 712);
  return PLX_TN.conforme = c; }
/* EL INSERTO DE LA ENCUESTA (pantalla): «ENCUESTA DE CLIMA LABORAL · ¿ESTÁ USTED CONFORME?  [X] SÍ», plastificada, con la X ya impresa.
   o.a, o.x, o.y, o.w (640), o.rot (.02), o.brillo. Devuelve su caja { x, y, w, h, rot } */
function conformePantTN(t, o = {}) { return plInsHojaTN(t, plConformePaintTN(), o, 640, .02); }

/* =========================== EL AVIÓN QUE NO VUELA =========================== */
/* el avión de papel aplastado dentro de su funda, visto desde arriba (1500 × 1000, fondo transparente): el morro a la derecha, las dos alas
   abiertas, la quilla doblada hacia un lado. En el ala de arriba, a boli: «El jueves me plastifican.»; en la de abajo: «¿Por qué?  —Blas» */
function plAvionPaintTN() { if (PLX_TN.avion) return PLX_TN.avion; const c = mk(1500, 1000), g = c.getContext('2d'), N = [1392, 500], T1 = [120, 196], T2 = [120, 804], C1 = [214, 468], C2 = [214, 532];
  const tri = (P, col) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (col) { g.fillStyle = col; g.fill(); } };
  g.lineJoin = 'round'; g.lineCap = 'round'; g.save(); g.translate(14, 20); tri([N, T1, T2], 'rgba(20,24,44,.2)'); g.restore();
  { const gr = g.createLinearGradient(0, 196, 0, 468); gr.addColorStop(0, 'rgb(252,250,244)'); gr.addColorStop(1, 'rgb(242,240,232)'); tri([N, T1, C1], gr); }
  { const gr = g.createLinearGradient(0, 532, 0, 804); gr.addColorStop(0, 'rgb(232,230,224)'); gr.addColorStop(1, 'rgb(246,244,238)'); tri([N, C2, T2], gr); } tri([N, C1, C2], 'rgb(206,204,200)');
  /* lo que traía impreso el formulario: renglones grises y un trozo de sello */
  g.save(); tri([N, T1, C1]); g.clip(); g.fillStyle = 'rgba(150,152,164,.42)'; for (let i = 0; i < 5; i++) g.fillRect(150, 226 + i * 21, 120 - i * 10, 7);
  if (typeof selloTintaMN === 'function') { g.globalAlpha = .42; g.translate(330, 300); g.rotate(.4); g.drawImage(selloTintaMN('REGISTRADO', TINTA_MN.morada), -86, -86, 172, 172); } g.restore();
  g.save(); tri([N, C2, T2]); g.clip(); g.fillStyle = 'rgba(150,152,164,.4)'; for (let i = 0; i < 5; i++) g.fillRect(150, 760 - i * 22, 150 - i * 12, 7); g.restore();
  /* los dobleces y el canto del papel */
  g.strokeStyle = 'rgba(120,122,142,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(N[0], N[1]); g.lineTo(150, 300); g.moveTo(N[0], N[1]); g.lineTo(150, 700); g.stroke(); g.fillStyle = 'rgba(60,62,90,.1)'; tri([N, [150, 300], C1]); g.fill(); tri([N, C2, [150, 700]]); g.fill();
  g.strokeStyle = 'rgba(90,92,112,.6)'; g.lineWidth = 3.5; tri([N, T1, C1]); g.stroke(); tri([N, C2, T2]); g.stroke(); g.strokeStyle = 'rgba(60,62,82,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(N[0], N[1]); g.lineTo(C1[0], C1[1]); g.moveTo(N[0], N[1]); g.lineTo(C2[0], C2[1]); g.stroke();
  /* a mano */
  g.save(); g.translate(580, 398); g.rotate(.125); manoMN(g, 'El jueves me plastifican.', 82); g.restore();
  g.save(); g.translate(430, 634); g.rotate(-.13); manoMN(g, '¿Por qué?', 104); g.restore(); g.save(); g.translate(800, 584); g.rotate(-.13); manoMN(g, '—Blas', 74); g.restore();
  return PLX_TN.avion = c; }
/* pinta el avión aplastado (solo su trozo del lienzo: 1370 × 700) con el centro en (0, 0) y wd de ancho */
function plAvionTN(g, wd) { g.drawImage(plAvionPaintTN(), 70, 150, 1370, 700, -wd / 2, -wd * 700 / 1370 / 2, wd, wd * 700 / 1370); }
/* UN AVIÓN DE PAPEL PLASTIFICADO (su funda: 36 × 21 cm × k), rígido y brillante: el centro en (x, altura y, z). De cara a cámara (en la mano, en
   alto) o, con o.posado, tumbado sobre una mesa (y = la altura del tablero; o.rot gira entonces sobre la vertical). o.rot, o.a, o.brillo */
function avionPlastTN(x, y, z, k = 1, o = {}) { const w = 36 * k, h = 21 * k, a = o.a ?? 1; if (a <= .01 || z - CAM.z < 24) return;
  const funda = (wp, hp, cel) => plFundaTN(ctx, wp, hp, { t: T_TP, fase: plFaseTN(x, z), a, brillo: o.brillo, sombra: .3, leche: .2, cel, dentro: g => plAvionTN(g, wp * .9) });
  if (o.posado) { plTumbadoTN(x, (y || 0) + .3, z, w, h, o.rot ?? .3, (wp, hp, S) => { ctx.translate(wp / 2, hp / 2); funda(wp, hp, 1.1 * k * S); }); return; }
  const Q = cosaPxRR(x, y, z); if (!Q) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.rotate(o.rot ?? 0); ctx.imageSmoothingEnabled = true; funda(w * Q.u, h * Q.u, 1.1 * k * Q.u); ctx.restore(); T0(); }
/* EL INSERTO DEL AVIÓN (pantalla): el mismo, grande; bajo el plástico se lee, a mano: «El jueves me plastifican.» y «¿Por qué?  —Blas».
   o.a, o.x, o.y, o.w (1240), o.rot (−.04), o.brillo. Devuelve su caja */
function avionPlastPantTN(t, o = {}) { const R = urInsSV(o, 1240, .57, -.04); if (R.a <= .01) return R;
  urAbreSV(R); plFundaTN(ctx, R.w, R.h, { t, a: R.a, sombra: .4, leche: .3, cel: R.w / 40, brillo: o.brillo, cada: 5.2, dentro: g => plAvionTN(g, R.w * .9) }); urCierraSV(); return R; }

/* =========================== LA VENTANA, PLASTIFICADA =========================== */
/* lo que no se mueve de la ventana, pintado una vez (5 px por cm; una versión por cada o.night): el hueco con el cielo gris de Rejilla y las torres
   de enfrente (vistas desde el pasillo: el ojo en (−700, 180, 560)), la hoja abatida hacia fuera, el marco y, encima, el velo lechoso de la lámina */
function plVentanaPaintTN(V, ng) { const key = 'ventana|' + ng; if (PLX_TN[key]) return PLX_TN[key]; const D = 5, X0 = V.x0 - 2, Y1 = V.y1 + 6, wc = V.x1 + 2 - X0, hc = Y1 - (V.y0 + .6), c = mk(wc * D, hc * D), g = c.getContext('2d'); g.scale(D, D);
  const E = [-700, 180, 560], P = (x, y, zz) => { const k = (V.z - E[2]) / (zz - E[2]); return [E[0] + (x - E[0]) * k - X0, Y1 - (E[1] + (y - E[1]) * k)]; }, hx = V.x0 + 4 - X0, hy = Y1 - V.y1, hw = V.x1 - V.x0 - 8, hh = V.y1 - V.y0;
  g.save(); g.beginPath(); g.rect(hx, hy, hw, hh); g.clip();
  { const gr = g.createLinearGradient(0, hy, 0, hy + hh); gr.addColorStop(0, cssc(mixc([140, 150, 168], [14, 18, 38], ng))); gr.addColorStop(.6, cssc(mixc([180, 188, 202], [32, 38, 72], ng))); gr.addColorStop(1, cssc(mixc([206, 210, 218], [58, 60, 98], ng))); g.fillStyle = gr; g.fillRect(hx, hy, hw, hh); }
  for (let i = 0; i < 7; i++) { const zf = 5000 + (i % 3) * 1400, tx = -2700 + i * 470 + hsh(i, 71) * 150, tw = 300 + hsh(i, 73) * 110, top = 260 + hsh(i, 72) * 880, p = P(tx, top, zf), q = P(tx + tw, -900, zf), k = (V.z - E[2]) / (zf - E[2]);
    g.fillStyle = cssc(mixc([[132, 140, 158], [148, 156, 172], [164, 170, 184]][i % 3], [24, 28, 52], ng)); g.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); g.fillStyle = 'rgba(30,36,64,.16)'; g.fillRect(p[0] + (q[0] - p[0]) * .72, p[1], (q[0] - p[0]) * .28, q[1] - p[1]);
    const nc = 5, cw = (q[0] - p[0]) / nc, ch = 62 * k; for (let cc = 0; cc < nc; cc++) for (let r = 0; r < 30; r++) { const yy = p[1] + (r + .35) * ch; if (yy > hy + hh) break; const hv = hsh(i * 31 + cc, r * 7 + 3); if (hv < .4) continue; g.fillStyle = ng > .5 ? (hv > .9 ? 'rgb(255,214,140)' : hv > .75 ? 'rgba(214,228,255,.9)' : 'rgba(150,170,214,.25)') : 'rgba(200,206,216,.55)'; g.fillRect(p[0] + (cc + .22) * cw, yy, cw * .56, ch * .5); } }
  /* la hoja, abatida hacia fuera (la bisagra, a la izquierda) */
  { const th = 1.2, L = V.x1 - V.x0 - 12, x0 = V.x0 + 6, xb = x0 + L * Math.cos(th), zb = V.z + L * Math.sin(th), Q = [P(x0, V.y1 - 3, V.z), P(xb, V.y1 - 3, zb), P(xb, V.y0 + 3, zb), P(x0, V.y0 + 3, V.z)];
    g.beginPath(); Q.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = 'rgba(214,226,240,.3)'; g.fill(); g.strokeStyle = cssc(mixc([118, 122, 134], [70, 78, 104], ng)); g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); }
  g.restore(); g.strokeStyle = cssc(mixc([214, 206, 196], [110, 116, 140], ng)); g.lineWidth = 2.4; g.strokeRect(hx, hy, hw, hh);
  g.fillStyle = cssc(mixc([228, 236, 248], [120, 136, 184], ng), .4); g.fillRect(0, 0, wc, hc);
  return PLX_TN[key] = c; }
/* la cinta de la ventana, pintada una vez: cuatro tiras (arriba, con los dos refuerzos de las esquinas; abajo; izquierda; derecha), cada una en su
   lienzo a 5 px por cm. Cada lado, en dos trozos que no casan del todo. Devuelve [{ c, x, y, w, h }] en cm desde la esquina de arriba de la lámina */
function plCintasPaintTN(Ws, Hs) { const key = 'cintas|' + Ws + '|' + Hs; if (PLX_TN[key]) return PLX_TN[key]; const D = 5, wd = 7.6, e = wd * .32, L = [];
  const tira = (x, y, w, h, fn) => { const c = mk(w * D, h * D), g = c.getContext('2d'); g.scale(D, D); g.translate(-x, -y); fn(g); L.push({ c, x, y, w, h }); };
  const lado = (g, x0, y0, x1, y1, i) => { const f = .5 + (hsh(i, 61) - .5) * .2, nx = (y1 - y0) ? 1 : 0, ny = (x1 - x0) ? 1 : 0, d1 = (hsh(i, 62) - .5) * 1.6, d2 = (hsh(i, 63) - .5) * 1.6;
    plCintaTN(g, x0, y0, lerp(x0, x1, f + .05) + nx * d1, lerp(y0, y1, f + .05) + ny * d1, wd, i * 7 + 1); plCintaTN(g, lerp(x0, x1, f) + nx * d2 * .5, lerp(y0, y1, f) + ny * d2 * .5, x1 + nx * d2, y1 + ny * d2, wd * .96, i * 7 + 4); };
  tira(-16, -8, Ws + 32, 24, g => { lado(g, -e, wd * .34, Ws + e, wd * .34, 0); for (let q = 0; q < 2; q++) { const x0 = q ? Ws : 0, sx = q ? -1 : 1; plCintaTN(g, x0 - sx * wd * .5, wd * 1.6, x0 + sx * wd * 1.7, -wd * .4, wd * .8, 40 + q, .8); } });
  tira(-6, Hs - wd - 2, Ws + 12, wd + 5, g => lado(g, -e, Hs - wd * .42, Ws + e, Hs - wd * .42, 1));
  tira(-4, -6, wd + 8, Hs + 10, g => lado(g, wd * .3, -e, wd * .3, Hs + e * .2, 2)); tira(Ws - wd - 4, -6, wd + 8, Hs + 10, g => lado(g, Ws - wd * .3, -e, Ws - wd * .3, Hs + e * .2, 3));
  return PLX_TN[key] = L; }
/* LA VENTANA ABIERTA DE LA PLANTA 30 (TNV.VENTANA: el paño x −860…−660, y 110…250 de la pared del fondo), TAPADA CON UNA LÁMINA DE PLÁSTICO
   tensada con cinta ancha por los cuatro lados. Se dibuja completa: el hueco con el cielo gris de Rejilla y sus torres, la hoja abatida hacia
   fuera, el avión de papel pegado al plástico por fuera, y la lámina, que el viento hincha y deshincha (brilla, se arruga desde las esquinas,
   y cuando afloja tiembla). Se pinta encima del ventanal de drawOficina: put_(999.6, () => ventanaPlastTN(t, {…})).
   o.viento (0…1: cuánto sopla: .6), o.hincha (−1…1: fuerza cuánto está hinchada hacia la sala, en vez de la respiración sola), o.agujero (0…1: un
   agujerito de bordes blancos en (o.hx, o.hy): por defecto (−728, 150); desde .4 entra un hilo de aire: unas rayitas que se mueven),
   o.lluvia (0…1: gotas por fuera), o.night (0…1), o.avion (false: sin avión). Devuelve { x, y, z, hincha } (el agujero y cuánto está hinchada) */
function ventanaPlastTN(t, o = {}) { const V = (typeof TNV !== 'undefined' && TNV.VENTANA) || { x0: -860, x1: -660, y0: 110, y1: 250, z: 1000 }, z = V.z, ag = clamp(o.agujero ?? 0), vi = clamp(o.viento ?? .6, 0, 1.5), ll = clamp(o.lluvia ?? 0), ng = Math.round(clamp(o.night ?? 0) * 5) / 5;
  const hin = o.hincha ?? clamp((.2 + .64 * Math.sin(t * .9) + .3 * Math.sin(t * 2.3 + 1) * Math.sin(t * .37 + .5)) * (.45 + vi) * (1 - .35 * ag), -1, 1), R = { x: o.hx ?? V.x1 - 68, y: o.hy ?? V.y0 + 40, z: z - 1, hincha: hin }; if (z - CAM.z < 30) return R;
  const s = PS(z), a = PJ(V.x0 + 4, -V.y1, z), b = PJ(V.x1 - 4, -V.y0, z), w = b[0] - a[0], h = b[1] - a[1], cx = a[0] + w / 2, cy = a[1] + h / 2, ah = Math.abs(hin), tr = (Math.sin(t * 17) * .5 + Math.sin(t * 29 + 2) * .5) * vi, lw = v => Math.max(.8 / U, v * s);
  const A = PJ(V.x0 - 2, -(V.y1 + 6), z - .5), B = PJ(V.x1 + 2, -(V.y0 + .6), z - .5), W_ = B[0] - A[0], H_ = B[1] - A[1];
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.imageSmoothingEnabled = true;
  /* 1 · lo que no se mueve (el cielo, las torres, la hoja, el marco y el velo de la lámina), de una vez */
  ctx.drawImage(plVentanaPaintTN(V, ng), A[0], A[1], W_, H_);
  /* la lluvia por fuera y el avión que no pudo salir: de morro contra el plástico; el viento lo aprieta */
  const av = [cx + w * .1 + tr * .3 * s - hin * 1.5 * s, cy - h * .08 + hin * 2.4 * s];
  if (ll > .02 || o.avion !== false) { ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip();
    if (ll > .02) { ctx.strokeStyle = `rgba(236,240,250,${.5 * ll})`; ctx.lineWidth = lw(.5); ctx.beginPath(); for (let i = 0; i < 46; i++) { const u = ((t * (1.6 + hsh(i, 5) * .8) + hsh(i, 6)) % 1), xx = a[0] + hsh(i, 7) * w * 1.1 - u * w * .08, yy = a[1] + u * h * 1.2 - h * .1; ctx.moveTo(xx, yy); ctx.lineTo(xx - 1.2 * s, yy + 11 * s); } ctx.stroke(); }
    if (o.avion !== false && typeof avionPxMN === 'function') { const P = toPx(av); avionPxMN(P[0], P[1], 38 * s * U * (1 + .1 * hin), { rumbo: 2.5, cabeceo: -.2, alabeo: .9 + tr * .04, elev: .7, rot: -.5 + tr * .02, col: 0, a: .86, tinta: .9 }); }
    ctx.restore(); }
  /* 2 · la lámina: el bulto, las arrugas y los brillos */
  ctx.save(); ctx.beginPath(); ctx.rect(A[0], A[1], W_, H_); ctx.clip();
  /* el relieve del bulto: la luz viene de arriba a la izquierda; hinchada hacia la sala, el lomo de arriba brilla y el de abajo queda en sombra
     (y al revés cuando el viento la chupa hacia fuera) */
  if (ah > .04) { const sg = hin >= 0 ? 1 : -1, rad = Math.max(W_, H_) * .44; for (const [d, col, al] of [[-1, '255,255,255', .6], [1, '26,40,84', .36]]) { const gx = cx + d * sg * W_ * .2, gy = cy + d * sg * H_ * .22, g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad); g.addColorStop(0, `rgba(${col},${al * ah})`); g.addColorStop(.6, `rgba(${col},${al * ah * .3})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(Math.max(A[0], gx - rad), Math.max(A[1], gy - rad), Math.min(B[0], gx + rad) - Math.max(A[0], gx - rad), Math.min(B[1], gy + rad) - Math.max(A[1], gy - rad)); } }
  /* la banda de brillo va con el bulto: cruza la lámina cuando se hincha y vuelve cuando se deshincha (solo se rellena su franja) */
  { const p = .5 + .4 * hin, g = ctx.createLinearGradient(A[0], A[1], B[0], B[1]), q = v => clamp(v, 0, 1); g.addColorStop(q(p - .1), 'rgba(255,255,255,0)'); g.addColorStop(q(p), `rgba(255,255,255,${.3 + .26 * ah})`); g.addColorStop(q(p + .1), 'rgba(255,255,255,0)');
    g.addColorStop(q(p + .15), 'rgba(255,255,255,0)'); g.addColorStop(q(p + .19), `rgba(255,255,255,${.14 + .12 * ah})`); g.addColorStop(q(p + .23), 'rgba(255,255,255,0)'); ctx.fillStyle = g;
    const D2 = W_ * W_ + H_ * H_, px = -H_, py = W_, c0 = [A[0] + W_ * (p - .1), A[1] + H_ * (p - .1)], c1 = [A[0] + W_ * (p + .23), A[1] + H_ * (p + .23)], kk = Math.max(W_, H_) * 1.2 / Math.sqrt(D2);
    ctx.beginPath(); ctx.moveTo(c0[0] - px * kk, c0[1] - py * kk); ctx.lineTo(c0[0] + px * kk, c0[1] + py * kk); ctx.lineTo(c1[0] + px * kk, c1[1] + py * kk); ctx.lineTo(c1[0] - px * kk, c1[1] - py * kk); ctx.closePath(); ctx.fill(); }
  /* las arrugas de tensión, desde las cuatro esquinas hacia el centro (cada esquina, de un trazo: se apagan con la distancia) */
  for (let q = 0; q < 4; q++) { const x0 = A[0] + (q % 2) * W_, y0 = A[1] + (q >> 1) * H_, DG = Math.hypot(W_, H_), al = .3 + .5 * ah, camino = d => { ctx.beginPath(); for (let j = 0; j < 3; j++) { const an = Math.atan2(cy - y0, cx - x0) + (j - 1) * .36, L = DG * (.17 + .1 * hsh(q, j) + .16 * ah), x1 = x0 + Math.cos(an) * L, y1 = y0 + Math.sin(an) * L, nx = -Math.sin(an), ny = Math.cos(an), bo = (hin * 5 + tr * (1 - ah)) * s * (j === 1 ? .6 : j - 1) + d * s;
        ctx.moveTo(x0 + nx * d * s, y0 + ny * d * s); ctx.quadraticCurveTo((x0 + x1) / 2 + nx * bo, (y0 + y1) / 2 + ny * bo, x1 + nx * d * s, y1 + ny * d * s); } };
    for (const [d, col, k2, wd] of [[1.1, '34,48,90', .35, 1.3], [0, '255,255,255', 1, 1]]) { const g = ctx.createRadialGradient(x0, y0, 0, x0, y0, DG * (.24 + .16 * ah)); g.addColorStop(0, `rgba(${col},${al * k2})`); g.addColorStop(1, `rgba(${col},0)`); ctx.strokeStyle = g; ctx.lineWidth = lw(wd); camino(d); ctx.stroke(); } }
  /* floja, hace ondas que tiemblan */
  { const fl = clamp((1 - ah * 1.3) * (.3 + vi)); if (fl > .05) for (let j = 0; j < 4; j++) { const yy = A[1] + H_ * (.2 + j * .2) + tr * 1.3 * s * (j % 2 ? 1 : -1); ctx.beginPath(); for (let i = 0; i <= 14; i++) { const xx = A[0] + W_ * (.07 + .86 * i / 14), y2 = yy + Math.sin(i * 1.1 + t * 7 + j * 2) * 1.7 * s * fl + Math.sin(i / 14 * PI) * 4.5 * s * fl; i ? ctx.lineTo(xx, y2) : ctx.moveTo(xx, y2); }
      ctx.strokeStyle = `rgba(255,255,255,${.42 * fl})`; ctx.lineWidth = lw(1.1); ctx.stroke(); ctx.translate(0, 1.4 * s); ctx.strokeStyle = `rgba(34,48,90,${.14 * fl})`; ctx.stroke(); ctx.translate(0, -1.4 * s); } }
  /* los reflejos del fluorescente: tres trazos finos que se curvan y se corren con el bulto */
  { const k1 = hin * .16, tr0 = (x0, y0, xc, yc, x1, y1, wd, al) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.3, `rgba(255,255,255,${al})`); g.addColorStop(.75, `rgba(255,255,255,${al})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.strokeStyle = g; ctx.lineWidth = lw(wd); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(xc, yc, x1, y1); ctx.stroke(); }, X = v => A[0] + W_ * v, Y = v => A[1] + H_ * v;
    tr0(X(.1 + k1 * .5), Y(.6), X(.1 + k1), Y(.13 - k1 * .4), X(.48 + k1 * .5), Y(.1 + k1 * .2), 1.7, .75 + .2 * ah); tr0(X(.16 + k1 * .5), Y(.52), X(.16 + k1), Y(.2 - k1 * .4), X(.42 + k1 * .5), Y(.165 + k1 * .2), .8, .6);
    tr0(X(.92 - k1 * .5), Y(.55), X(.92 - k1), Y(.86 + k1 * .4), X(.64 - k1 * .5), Y(.91 - k1 * .2), 1.1, .6 + .2 * ah); }
  /* donde aprieta el morro del avión, el plástico hace una estrella */
  if (o.avion !== false) { const nx0 = av[0] - 13.5 * s, ny0 = av[1] + 9 * s; ctx.strokeStyle = `rgba(255,255,255,${.5 + .3 * Math.max(0, hin)})`; ctx.lineWidth = lw(.7); ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = 1.9 + i * .58, r0 = 2 * s, r1 = (5 + 4 * hsh(i, 12)) * s; ctx.moveTo(nx0 + Math.cos(an) * r0, ny0 + Math.sin(an) * r0); ctx.lineTo(nx0 + Math.cos(an) * r1, ny0 + Math.sin(an) * r1); } ctx.stroke(); }
  /* gotas que corren por fuera */
  if (ll > .02) for (let i = 0; i < 16; i++) { const v = .05 + hsh(i, 21) * .12, u = ((t * v + hsh(i, 22)) % 1), xx = A[0] + W_ * (.06 + .88 * hsh(i, 23)) + Math.sin(u * 14 + i) * 1.2 * s, yy = A[1] + H_ * u, rr = (.9 + hsh(i, 24)) * s; ctx.globalAlpha = ll * clamp((1 - u) * 8) * clamp(u * 10); ctx.fillStyle = 'rgba(40,60,100,.3)'; ctx.beginPath(); ctx.ellipse(xx + rr * .15, yy + rr * .2, rr, rr * 1.5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(236,244,255,.85)'; ctx.beginPath(); ctx.ellipse(xx, yy, rr * .8, rr * 1.3, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  /* el agujerito: el plástico blanquea alrededor (estirado), y por él se ve el cielo de verdad */
  const hp = PJ(R.x, -R.y, z - .5), rr = 2.5 * s * Math.sqrt(ag);
  if (ag > .01) { const g = ctx.createRadialGradient(hp[0], hp[1], rr * .7, hp[0], hp[1], rr * 3.8); g.addColorStop(0, `rgba(255,255,255,${.9 * ag})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hp[0], hp[1], rr * 3.8, 0, TAU); ctx.fill();
    ctx.beginPath(); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, q = rr * (.8 + .34 * hsh(i, 33)); i ? ctx.lineTo(hp[0] + Math.cos(an) * q, hp[1] + Math.sin(an) * q) : ctx.moveTo(hp[0] + q, hp[1]); } ctx.closePath(); ctx.fillStyle = cssc(mixc([92, 108, 140], [16, 20, 44], ng)); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = lw(.6); ctx.stroke();
    ctx.lineWidth = lw(.45); ctx.beginPath(); for (let i = 0; i < 5; i++) { const an = .4 + i * 1.31, q = rr * (1.9 + 1.2 * hsh(i, 5)); ctx.moveTo(hp[0] + Math.cos(an) * rr, hp[1] + Math.sin(an) * rr); ctx.lineTo(hp[0] + Math.cos(an) * q, hp[1] + Math.sin(an) * q); } ctx.stroke(); }
  ctx.restore();
  /* 4 · la cinta (pintada una vez: cuatro tiras) */
  for (const Q of plCintasPaintTN(V.x1 - V.x0 + 4, V.y1 - V.y0 + 5.4)) ctx.drawImage(Q.c, A[0] + Q.x * s, A[1] + Q.y * s, Q.w * s, Q.h * s);
  /* 5 · el hilo de aire que entra por el agujero */
  if (ag > .4) { const af = clamp((ag - .4) / .4); for (let i = 0; i < 9; i++) { const u = ((t * 1.5 + i / 9) % 1), an = 2.55 + (hsh(i, 9) - .5) * .8, d0 = (3 + 46 * u) * s, len = (6 + 9 * hsh(i, 4)) * s * (1 - u * .4), wob = Math.sin(u * 8 + i * 2) * 1.6 * s, ca = Math.cos(an), sa = Math.sin(an), x0 = hp[0] + ca * d0 - sa * wob, y0 = hp[1] + sa * d0 + ca * wob, x1 = x0 + ca * len, y1 = y0 + sa * len, al = af * Math.sin(u * PI);
      for (const [dy, col, lwd] of [[.6, `rgba(40,56,100,${.6 * al})`, 1.1], [0, `rgba(255,255,255,${.95 * al})`, .8]]) { ctx.strokeStyle = col; ctx.lineWidth = lw(lwd); ctx.beginPath(); ctx.moveTo(x0, y0 + dy * s); ctx.quadraticCurveTo((x0 + x1) / 2 - sa * wob * .6, (y0 + y1) / 2 + ca * wob * .6 + dy * s, x1, y1 + dy * s); ctx.stroke(); } } }
  ctx.restore(); return R; }

/* =========================== LA FLOR DE BLAS =========================== */
/* la flor amarilla de la diadema de Blas, suelta, con su tallo: en celdas (como su sprite), con su contorno */
const FLOR_TN = ['.YY.YY.', 'YYYYYYY', 'YYOOOYy', 'YYOOOyy', 'YYYyyyy', '.Yy.yy.', '...G...', '...G.g.', '...Ggg.', '.gGG...', '.ggG...', '...G...', '...G...'];
function plFlorTN(seca) { const key = seca ? 'florS' : 'flor'; if (PLX_TN[key]) return PLX_TN[key]; const w = 7, h = FLOR_TN.length, c = mk(w + 2, h + 2), g = c.getContext('2d'), pal = { Y: [253, 216, 64], y: [228, 172, 40], O: [238, 138, 36], G: [98, 164, 86], g: [64, 128, 70] }, lleno = (i, j) => j >= 0 && j < h && i >= 0 && i < w && FLOR_TN[j][i] !== '.';
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) { if (lleno(i, j)) g.fillStyle = cssc(pal[FLOR_TN[j][i]]); else if (lleno(i - 1, j) || lleno(i + 1, j) || lleno(i, j - 1) || lleno(i, j + 1)) g.fillStyle = cssc(PXK); else continue; g.fillRect(i + 1, j + 1, 1, 1); }
  return PLX_TN[key] = c; }
/* las celdas de Blas (media celda de becario) en px, a la profundidad z */
const plCelBlasTN = (z, k = 1) => Math.max(1, Math.round(pxCell('becario', z) * k / 2));
/* LA FLOR DE BLAS, suelta: el cabo del tallo en (x, altura y, z) (en su mano); 12 × 21 cm × k, en píxeles enteros. o.flip, o.rot, o.a */
function florTN(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; const c = plFlorTN(), cell = plCelBlasTN(z, k), [fx, fy] = pxFoot(x, y, z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); if (o.flip) ctx.scale(-1, 1); ctx.drawImage(c, -Math.round(c.width / 2 * cell) + (cell >> 1), -(c.height - 1) * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* LA FLOR, PLASTIFICADA: plana, en su rectángulo de plástico (18 × 28 cm × k); el centro en (x, altura y, z). Ya no se marchita. Ni huele.
   o.rot, o.a, o.brillo, o.flip */
function florPlastTN(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; const c = plFlorTN(), cell = plCelBlasTN(z, k), [fx, fy] = pxFoot(x, y, z), wp = (c.width + 2) * cell, hp = (c.height + 2) * cell, a = o.a ?? 1; if (a <= .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot);
  plFundaTN(ctx, wp, hp, { t: T_TP, fase: plFaseTN(x, z), a, brillo: o.brillo, sombra: o.sombra ?? .25, leche: .3, cel: cell * .62, dentro: g => { g.imageSmoothingEnabled = false; if (o.flip) g.scale(-1, 1); g.drawImage(c, -c.width * cell / 2, -c.height * cell / 2, c.width * cell, c.height * cell); } });
  ctx.restore(); T0(); }

/* =========================== EL ESTANTE DE LO CONSERVADO =========================== */
/* EST_TN: el estante (w × h × d), las alturas de sus baldas (B) y lo que guarda: [qué, x del centro (desde la izquierda), balda, ancho, alto, etiqueta] */
const EST_TN = { w: 170, h: 196, d: 38, B: [6, 76, 128, 181],
  COSAS: [['bocadillo', 34, 0, 46, 25, 'BOCADILLO (MEDIO)'], ['hueco', 116, 0, 64, 63, 'RESERVADO · JUEVES 9:00'], ['planta', 34, 1, 31, 43, 'PLANTA (DE VERDAD)'], ['bufanda', 112, 1, 62, 24, 'BUFANDA (DE COLOR)'], ['avion', 40, 2, 44, 26, 'AVIÓN (NO VUELA)'], ['foto', 120, 2, 46, 35, 'FOTO (UNA FIESTA)']] };
/* lo que hay dentro de cada funda, centrado en (0, 0), en un hueco de w × h cm */
function plCosaTN(g, que, w, h, r) { g.lineCap = 'round'; g.lineJoin = 'round';
  if (que === 'bocadillo') { /* medio bocadillo, de lado: el pan de arriba con sus cortes, la lechuga, el jamón, el queso y el pan de abajo; y el mordisco */
    const D = 10, c2 = mk(w * D, h * D), q = c2.getContext('2d'), L = w * .45, hh = h * .36; q.scale(D, D); q.translate(w / 2, h / 2); q.rotate(-.04); q.lineJoin = 'round';
    q.fillStyle = 'rgb(214,158,84)'; q.beginPath(); q.roundRect(-L, hh * .42, L * 2, hh * .58, hh * .26); q.fill(); q.fillStyle = 'rgb(246,228,188)'; q.fillRect(-L + hh * .2, hh * .42, L * 2 - hh * .4, hh * .16);
    q.fillStyle = 'rgb(250,212,84)'; q.fillRect(-L * 1.02, hh * .24, L * 2.04, hh * .2); q.beginPath(); q.moveTo(-L * .5, hh * .44); q.lineTo(-L * .34, hh * .7); q.lineTo(-L * .2, hh * .44); q.fill();
    q.fillStyle = 'rgb(236,142,146)'; q.beginPath(); q.moveTo(-L * 1.04, hh * .04); for (let i = 0; i <= 12; i++) q.lineTo(-L * 1.04 + i * L * 2.08 / 12, hh * (i % 2 ? .3 : .22)); q.lineTo(L * 1.04, hh * .04); q.fill(); q.fillStyle = 'rgba(255,220,220,.6)'; q.fillRect(-L * 1.04, hh * .04, L * 2.08, hh * .06);
    q.fillStyle = 'rgb(92,172,84)'; q.beginPath(); q.moveTo(-L * 1.1, -hh * .16); for (let i = 0; i <= 18; i++) q.lineTo(-L * 1.1 + i * L * 2.2 / 18, hh * (i % 2 ? .14 : -.02)); q.lineTo(L * 1.1, -hh * .16); q.fill(); q.fillStyle = 'rgb(138,204,112)'; q.fillRect(-L * 1.08, -hh * .16, L * 2.16, hh * .08);
    { const gr = q.createLinearGradient(0, -hh, 0, -hh * .1); gr.addColorStop(0, 'rgb(232,180,100)'); gr.addColorStop(1, 'rgb(204,146,74)'); q.fillStyle = gr; q.beginPath(); q.moveTo(-L, -hh * .1); q.quadraticCurveTo(-L, -hh, -L + hh * .9, -hh); q.lineTo(L - hh * .9, -hh); q.quadraticCurveTo(L, -hh, L, -hh * .1); q.closePath(); q.fill(); }
    q.strokeStyle = 'rgb(250,226,170)'; q.lineWidth = hh * .1; q.lineCap = 'round'; for (let i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-L * .74 + i * L * .4, -hh * .82); q.lineTo(-L * .56 + i * L * .4, -hh * .34); q.stroke(); }
    q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(L * 1.02, -hh * .46, hh * .5, 0, TAU); q.arc(L * 1.06, hh * .12, hh * .44, 0, TAU); q.arc(L * 1.0, hh * .66, hh * .46, 0, TAU); q.fill(); q.globalCompositeOperation = 'source-over';
    q.fillStyle = 'rgb(214,170,110)'; for (let i = 0; i < 10; i++) q.fillRect(L * (.74 + r() * .3), (r() - .2) * hh, .4 + r() * .6, .3 + r() * .5);
    g.imageSmoothingEnabled = true; g.drawImage(c2, -w / 2, -h / 2, w, h); }
  else if (que === 'planta') { /* una planta de verdad, aplastada: los tallos en abanico, la tierra y los cachos de la maceta */
    const by = h * .34; g.fillStyle = 'rgb(84,58,40)'; for (let i = 0; i < 46; i++) { g.beginPath(); g.arc((r() - .5) * w * .8, by + (r() - .3) * h * .14, .25 + r() * .7, 0, TAU); g.fill(); } g.beginPath(); g.ellipse(0, by, w * .3, h * .045, 0, 0, TAU); g.fill();
    for (const [dx, dy, an] of [[-w * .26, .02, -.5], [w * .2, .05, .7], [w * .02, .08, .1]]) { g.save(); g.translate(dx, by + dy * h); g.rotate(an); g.fillStyle = 'rgb(204,100,58)'; g.beginPath(); g.moveTo(-3.4, -2); g.lineTo(2.6, -2.8); g.lineTo(3.6, 1.6); g.lineTo(-1, 2.6); g.closePath(); g.fill(); g.fillStyle = 'rgba(110,40,24,.35)'; g.fillRect(-1, .4, 4, 1.6); g.restore(); }
    const COL = ['rgb(58,126,62)', 'rgb(86,150,70)', 'rgb(44,100,56)', 'rgb(120,150,66)'];
    for (let i = 0; i < 7; i++) { const an = -PI / 2 + (i - 3) * .3 + (r() - .5) * .1, L = h * (.5 + r() * .2); g.strokeStyle = 'rgb(86,120,60)'; g.lineWidth = .7; g.beginPath(); g.moveTo(0, by); g.quadraticCurveTo(Math.cos(an) * L * .5 + (i - 3) * 1.2, by + Math.sin(an) * L * .5, Math.cos(an) * L, by + Math.sin(an) * L); g.stroke();
      for (let j = 1; j <= 3; j++) { const f = j / 3.2, px = Math.cos(an) * L * f + (i - 3) * 1.2 * (1 - f) * 2 * f, py = by + Math.sin(an) * L * f, la = an + (j % 2 ? 1 : -1) * (.9 + r() * .4), ll = 4 + r() * 3.4; g.save(); g.translate(px, py); g.rotate(la); g.fillStyle = COL[(i + j) % 4]; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(ll * .5, -ll * .42, ll, 0); g.quadraticCurveTo(ll * .5, ll * .42, 0, 0); g.fill(); g.strokeStyle = 'rgba(210,236,180,.6)'; g.lineWidth = .2; g.beginPath(); g.moveTo(.4, 0); g.lineTo(ll - .5, 0); g.stroke(); g.restore(); } } }
  else if (que === 'bufanda') { /* doblada en tres, con sus rayas y sus flecos */
    const C2 = ['rgb(232,96,84)', 'rgb(250,206,96)'], bw = w * .84, bh = h * .2; for (let k = 0; k < 3; k++) { const y0 = -h * .34 + k * bh * 1.12, dx = (k - 1) * w * .025; g.fillStyle = 'rgba(30,20,30,.25)'; g.fillRect(-bw / 2 + dx + .6, y0 + .8, bw, bh);
      for (let i = 0; i < 14; i++) { g.fillStyle = C2[(i + k) % 2]; g.fillRect(-bw / 2 + dx + i * bw / 14, y0, bw / 14 + .1, bh); } g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(-bw / 2 + dx, y0, bw, bh * .22); g.fillStyle = 'rgba(60,20,30,.2)'; g.fillRect(-bw / 2 + dx, y0 + bh * .8, bw, bh * .2);
      g.strokeStyle = 'rgba(120,40,40,.3)'; g.lineWidth = .15; g.beginPath(); for (let i = 1; i < 6; i++) { g.moveTo(-bw / 2 + dx, y0 + i * bh / 6); g.lineTo(bw / 2 + dx, y0 + i * bh / 6); } g.stroke(); }
    g.lineWidth = .5; for (let i = 0; i < 14; i++) { g.strokeStyle = C2[i % 2]; g.beginPath(); const x = -bw / 2 + w * .025 + (i + .5) * bw / 14, y = -h * .34 + 2 * bh * 1.12 + bh; g.moveTo(x, y); g.lineTo(x + (r() - .5) * 1.2, y + 2.6 + r()); g.stroke(); } }
  else if (que === 'avion') plAvionTN(g, w);
  else if (que === 'foto') { if (typeof MNX !== 'undefined' && typeof fotoPaintMN === 'function') { if (!MNX.foto) fotoPaintMN(); g.rotate(.02); g.fillStyle = 'rgba(20,20,34,.3)'; g.fillRect(-w / 2 + .5, -h / 2 + .6, w, h); g.drawImage(MNX.foto, -w / 2, -h / 2, w, h); }
    else { g.fillStyle = 'rgb(250,248,242)'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = 'rgb(56,40,96)'; g.fillRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 6); for (let i = 0; i < 40; i++) { g.fillStyle = ['rgb(255,96,110)', 'rgb(255,190,70)', 'rgb(110,220,150)', 'rgb(96,180,255)'][i % 4]; g.fillRect((r() - .5) * (w - 6), (r() - .5) * (h - 9), 1.2, 1.2); } } } }
function plEstantePaintTN() { if (PLX_TN.estante) return PLX_TN.estante; const E = EST_TN, T = tex(E.w, E.h, 5), g = T.g, r = mulberry32(5050), Y = v => E.h - v;
  /* el fondo de chapa perforada y la sombra de cada balda */
  { const gr = g.createLinearGradient(0, 0, E.w, 0); gr.addColorStop(0, 'rgb(78,84,98)'); gr.addColorStop(.5, 'rgb(92,98,112)'); gr.addColorStop(1, 'rgb(70,76,90)'); g.fillStyle = gr; g.fillRect(0, 0, E.w, E.h); }
  g.fillStyle = 'rgba(20,22,32,.42)'; for (let y = 16; y < E.h - 4; y += 5) for (let x = 8 + ((y / 5) % 2) * 2.5; x < E.w - 6; x += 5) g.fillRect(x, y, 1, 1);
  for (let i = 1; i < E.B.length; i++) { const y = Y(E.B[i]), gr = g.createLinearGradient(0, y, 0, y + 16); gr.addColorStop(0, 'rgba(8,10,20,.6)'); gr.addColorStop(1, 'rgba(8,10,20,0)'); g.fillStyle = gr; g.fillRect(0, y, E.w, 16); }
  /* lo conservado: cada cosa en su funda, apoyada en el fondo */
  E.COSAS.forEach(([que, cx, bi, w, h], i) => { const yb = Y(E.B[bi] + 3) - .3, rot = (hsh(i, 5) - .5) * .05; g.save(); g.translate(cx, yb - h / 2); g.rotate(rot);
    g.fillStyle = 'rgba(8,10,20,.4)'; g.beginPath(); g.roundRect(-w / 2 + 2, -h / 2 + 1.6, w, h, 3); g.fill();
    g.save(); g.scale(.2, .2); plFundaTN(g, w * 5, h * 5, { cel: 6.2, brillo: false, leche: que === 'hueco' ? .12 : .22, dentro: que === 'hueco' ? null : g2 => { g2.scale(5, 5); plCosaTN(g2, que, w - 5, h - 5, r); } }); g.restore();
    if (que === 'hueco') { g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = .5; g.setLineDash([2.4, 2]); g.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12); g.setLineDash([]); g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '700 3.2px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('(vacía)', 0, 0); }
    g.restore(); });
  /* las baldas, los montantes con sus agujeros y el frontis */
  for (const b of E.B) { const y = Y(b + 3), gr = g.createLinearGradient(0, y, 0, y + 3); gr.addColorStop(0, 'rgb(198,204,214)'); gr.addColorStop(.3, 'rgb(162,168,180)'); gr.addColorStop(1, 'rgb(112,118,132)'); g.fillStyle = gr; g.fillRect(0, y, E.w, 3); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, y, E.w, .3); }
  for (const x of [0, E.w - 5]) { const gr = g.createLinearGradient(x, 0, x + 5, 0); gr.addColorStop(0, 'rgb(170,176,188)'); gr.addColorStop(.5, 'rgb(204,210,220)'); gr.addColorStop(1, 'rgb(128,134,148)'); g.fillStyle = gr; g.fillRect(x, 0, 5, E.h); g.fillStyle = 'rgb(40,44,56)'; for (let y = 16; y < E.h - 3; y += 6) g.fillRect(x + 2, y, 1, 2.2); }
  g.fillStyle = 'rgb(48,54,72)'; g.fillRect(0, 0, E.w, 12); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 0, E.w, .4); g.fillStyle = 'rgb(232,236,244)'; g.font = '8.4px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CONSERVACIÓN · LO YA CONSERVADO', E.w / 2, 6.5, E.w - 14);
  /* las etiquetas, colgadas del canto de cada balda */
  g.font = '700 2.9px "Space Mono", monospace'; E.COSAS.forEach(([que, cx, bi, w, h, txt], i) => { const y = Y(E.B[bi]) + 2.7, tw = g.measureText(txt).width + 4; g.save(); g.translate(cx, y); g.rotate((hsh(i, 9) - .5) * .04); g.fillStyle = 'rgba(8,10,20,.35)'; g.fillRect(-tw / 2 + .4, -2.3, tw, 5.2);
    g.fillStyle = que === 'hueco' ? 'rgb(250,236,150)' : 'rgb(246,244,236)'; g.fillRect(-tw / 2, -2.7, tw, 5.2); g.fillStyle = 'rgb(40,42,56)'; g.fillText(txt, 0, .1); g.restore(); });
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(230,236,246,${.06 + r() * .1})`; g.lineWidth = .15; const x = r() * E.w, y = r() * E.h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 8, y + (r() - .5) * 3); g.stroke(); }
  return PLX_TN.estante = T; }
/* EL ESTANTE DE LO CONSERVADO en (x, z): una estantería metálica (170 × 196 × 38 cm) con lo que la Copia ya ha mandado plastificar, cada cosa con
   su etiqueta: medio bocadillo, una planta de verdad (aplastada), una bufanda de color, un avión de papel, la foto de una fiesta… y una funda
   vacía, grande: «RESERVADO · JUEVES 9:00». Las fundas brillan de vez en cuando. Ordénala por z − 19. o.brillo (false: sin brillos) */
function estanteConservaTN(t, x, z, o = {}) { const E = EST_TN, z0 = z - E.d / 2; if (z0 - CAM.z < 24) return; const T = plEstantePaintTN(), x0 = x - E.w / 2;
  sombraContacto(x0, x0 + E.w, z0, z + E.d / 2, { r: 18, a: .46 });
  box3({ x0, x1: x0 + E.w, y0: -E.h, y1: 0, z0, z1: z + E.d / 2 }, { front: T, top: [150, 156, 168], left: [112, 118, 132], right: [100, 106, 120] });
  if (o.brillo !== false) E.COSAS.forEach(([que, cx, bi, w, h], i) => { const u = (((t / 5.6 + i * .23) % 1) + 1) % 1; if (u > .2) return; const yb = E.B[bi] + 3.3, a = PJ(x0 + cx - w / 2, -(yb + h), z0 - .2), b = PJ(x0 + cx + w / 2, -yb, z0 - .2), ww = b[0] - a[0], hh = b[1] - a[1], p = lerp(-.4, 1.4, u / .2), bx = a[0] + ww * p;
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], ww, hh); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(bx, b[1]); ctx.lineTo(bx + hh * .5, a[1]); ctx.lineTo(bx + hh * .5 + ww * .16, a[1]); ctx.lineTo(bx + ww * .16, b[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(bx - ww * .14, b[1]); ctx.lineTo(bx - ww * .14 + hh * .5, a[1]); ctx.lineTo(bx - ww * .08 + hh * .5, a[1]); ctx.lineTo(bx - ww * .08, b[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }); }

/* =========================== EL ENCHUFE =========================== */
/* EL ENCHUFE DE LA PLASTIFICADORA: la base en la pared, en (x, altura y, z) (TNV.ENCHUFE), con su clavija negra y un cable gordo que baja al
   suelo y va hasta la máquina (o.hasta = [x, z]: por defecto, la trasera de TNV.PLA). o.fuera (0…1: arrancado de una patada: la clavija salta
   (hasta .45), cae al suelo y se queda con las patillas al aire; en la base, un chispazo y la marca del tirón). Ordénalo por z − 1.
   Devuelve { x, y, z } (dónde está la clavija) */
function enchufeTN(t, x, y, z, o = {}) { const fu = clamp(o.fuera ?? 0), k = sm(clamp(fu / .45)), H_ = o.hasta || [x + 120, z - 150], sg = H_[0] >= x ? 1 : -1, cl = { x: lerp(x, x + sg * 22, k), y: Math.max(2.4, lerp(y, 2.4, k * k) + Math.sin(k * PI) * 16), z: lerp(z - 4, z - 40, k) }; if (z - CAM.z < 30) return cl;
  const s = PS(z), e = PJ(x, -y, z), lw = v => Math.max(.8 / U, v * s);
  /* la base, atornillada a la pared */
  ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.fillRect(e[0] - 5.4 * s, e[1] - 5 * s, 12 * s, 12 * s); ctx.fillStyle = 'rgb(226,224,214)'; ctx.beginPath(); ctx.roundRect(e[0] - 6 * s, e[1] - 6 * s, 12 * s, 12 * s, 1.2 * s); ctx.fill(); ctx.strokeStyle = 'rgba(90,90,100,.6)'; ctx.lineWidth = lw(.3); ctx.stroke();
  ctx.fillStyle = 'rgb(184,182,174)'; ctx.beginPath(); ctx.arc(e[0], e[1], 4.1 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(28,28,34)'; ctx.beginPath(); ctx.arc(e[0] - 1.7 * s, e[1], .75 * s, 0, TAU); ctx.arc(e[0] + 1.7 * s, e[1], .75 * s, 0, TAU); ctx.fill();
  if (fu > .3) { const g = ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 7 * s); g.addColorStop(0, 'rgba(30,24,20,.5)'); g.addColorStop(1, 'rgba(30,24,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e[0], e[1] - 1 * s, 7 * s, 0, TAU); ctx.fill(); }
  /* el cable: de la clavija al suelo y, por el suelo, hasta la máquina (cada tramo, con el grosor de su profundidad) */
  { const P = [], f0 = [x + sg * (4 + 10 * k), 1.3, z - 16 - 16 * k], n = 22; for (let i = 0; i <= 6; i++) { const u = i / 6; P.push([lerp(cl.x, f0[0], u) - sg * Math.sin(u * PI) * 3 * (1 - k), lerp(cl.y - 3 * (1 - k), f0[1], u * u * (1 - k) + u * k) + (k > .01 ? Math.sin(u * PI) * 3 * k : 0), lerp(cl.z, f0[2], u)]); }
    for (let i = 1; i <= n; i++) { const u = i / n; P.push([lerp(f0[0], H_[0], u) + Math.sin(u * TAU) * 7 * (1 - u), 1.3, lerp(f0[2], H_[1], sm(u)) - Math.sin(u * PI) * 12]); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [col, wd, dy] of [['rgba(16,16,26,.3)', 3.2, -1], ['rgb(30,30,38)', 2.6, 0], ['rgba(140,144,160,.5)', .6, .7]]) for (let i = 1; i < P.length; i++) { const A = P[i - 1], B = P[i]; if (Math.min(A[2], B[2]) - CAM.z < 20) continue; const p = PJ(A[0], -(A[1] + (dy < 0 ? 0 : dy)), A[2]), q = PJ(B[0], -(B[1] + (dy < 0 ? 0 : dy)), B[2]), sp = PS((A[2] + B[2]) / 2), off = dy < 0 ? 1.2 * sp : 0;
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(.8 / U, wd * sp); ctx.beginPath(); ctx.moveTo(p[0] + off, p[1] + off * .6); ctx.lineTo(q[0] + off, q[1] + off * .6); ctx.stroke(); } }
  /* la clavija: en la base o, arrancada, dando una vuelta en el aire y tumbada en el suelo, con las patillas al aire */
  { const sp = PS(cl.z), p = PJ(cl.x, -cl.y, cl.z), rot = sg * k * 1.9; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
    if (k > .02) { ctx.fillStyle = 'rgb(200,202,210)'; ctx.fillRect(-2.2 * sp, -7.4 * sp, 1 * sp, 4 * sp); ctx.fillRect(1.2 * sp, -7.4 * sp, 1 * sp, 4 * sp); }
    ctx.fillStyle = 'rgb(30,30,38)'; ctx.beginPath(); ctx.roundRect(-3.6 * sp, -4 * sp, 7.2 * sp, 8 * sp, 1.6 * sp); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-2.6 * sp, -3 * sp, 1.3 * sp, 5 * sp); ctx.fillStyle = 'rgb(46,46,56)'; ctx.fillRect(-2 * sp, 3.4 * sp, 4 * sp, 2.4 * sp); ctx.restore();
    if (k >= 1) { const q = PJ(cl.x, -.3, cl.z); ctx.fillStyle = 'rgba(16,16,26,.3)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 6 * sp, 1.4 * sp, 0, 0, TAU); ctx.fill(); } }
  /* el chispazo */
  if (fu > .01 && fu < .6) { const e2 = fu / .6, al = 1 - e2; ctx.strokeStyle = `rgba(255,244,190,${al})`; ctx.lineWidth = lw(1.1); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + hsh(i, 3) * .5, r0 = (2 + 8 * e2) * s, r1 = r0 + (5 + 12 * hsh(i, 7)) * s * (1 - e2 * .5), mx = (r0 + r1) / 2; ctx.moveTo(e[0] + Math.cos(an) * r0, e[1] + Math.sin(an) * r0); ctx.lineTo(e[0] + Math.cos(an + .2) * mx, e[1] + Math.sin(an + .2) * mx); ctx.lineTo(e[0] + Math.cos(an) * r1, e[1] + Math.sin(an) * r1); } ctx.stroke();
    ctx.fillStyle = `rgba(255,250,220,${al})`; for (let i = 0; i < 8; i++) { const an = hsh(i, 11) * TAU, v = (16 + hsh(i, 13) * 40) * e2, px = e[0] + Math.cos(an) * v * s, py = e[1] + (Math.sin(an) * v * .8 + 30 * e2 * e2) * s; ctx.fillRect(px, py, 1.1 * s, 1.1 * s); }
    LGT(e[0], e[1], 90 * s, '255,236,160', .8 * al); LGF(e[0], e[1], 16 * s, '255,250,220', .9 * al); }
  return cl; }

/* =========================== LA CAJA DE ARCHIVO Y LA LISTA =========================== */
/* el frente de la caja (60 × 52 cm): cartón, el sello rojo ARCHIVO, la etiqueta con el nombre y la pegatina de la talla */
function plCajaPaintTN(etq) { const key = 'caja|' + etq; if (PLX_TN[key]) return PLX_TN[key]; const T = tex(60, 52, 8), g = T.g; urCartonSV(g, 0, 0, 60, 52, 460 + etq.length, [196, 150, 96]);
  g.fillStyle = 'rgba(92,62,30,.3)'; g.fillRect(0, 7.6, 60, .35); g.fillStyle = 'rgba(255,236,200,.25)'; g.fillRect(0, 8, 60, .3); g.fillStyle = 'rgba(226,210,160,.75)'; g.fillRect(26.5, 0, 7, 12); g.fillStyle = 'rgba(255,250,226,.3)'; g.fillRect(26.5, 0, 1.4, 12);
  g.save(); g.translate(30, 23); g.rotate(-.09); g.strokeStyle = 'rgb(200,40,46)'; g.lineWidth = 1.5; g.strokeRect(-23, -8.4, 46, 16.8); g.lineWidth = .45; g.strokeRect(-21.4, -6.8, 42.8, 13.6); g.fillStyle = 'rgb(200,40,46)'; g.font = '14px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO', 0, .8, 40);
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 70; i++) { g.globalAlpha = .5; g.beginPath(); g.arc((hsh(i, 3) - .5) * 48, (hsh(i, 7) - .5) * 18, .2 + hsh(i, 9) * .7, 0, TAU); g.fill(); } g.restore();
  /* se comió cartón con el sello: se repinta debajo lo que falte */
  g.globalCompositeOperation = 'destination-over'; g.fillStyle = 'rgb(196,150,96)'; g.fillRect(0, 0, 60, 52); g.globalCompositeOperation = 'source-over';
  g.save(); g.translate(27, 42.6); g.rotate(.015); g.fillStyle = 'rgba(60,40,20,.3)'; g.fillRect(-21.6, -4.7, 44, 10); g.fillStyle = 'rgb(248,246,238)'; g.fillRect(-22, -5, 44, 10); g.fillStyle = 'rgb(120,122,134)'; g.font = '700 1.7px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('CONTENIDO:', -20.6, -3);
  g.fillStyle = 'rgb(40,42,56)'; g.font = '700 3.6px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText(etq, 0, 1.3, 41); g.restore();
  g.save(); g.translate(51.5, 40.4); g.rotate(-.06); g.fillStyle = 'rgb(250,226,90)'; g.fillRect(-6, -4.4, 12, 8.8); g.fillStyle = 'rgb(40,42,56)'; g.font = '700 1.8px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TALLA', 0, -2.3); g.font = '5.4px "Bebas Neue", sans-serif'; g.fillText('46', 0, 1.6); g.restore();
  return PLX_TN[key] = T; }
/* LA CAJA DE ARCHIVO en (x, z): de cartón, 60 × 52 × 52 cm («de su talla»: Ramiro mide 46), con su sello rojo ARCHIVO y su etiqueta.
   o.abierta (0…1: las cuatro solapas, de cerradas a abiertas en pico; dentro, a oscuras), o.etiqueta (por defecto «R. LAGOS (ORIGINAL)»),
   o.y (la altura a la que está: en brazos), o.shake (tiembla). Ordénala por z − 26. Devuelve { x, y, z } (el centro de la boca) */
function cajaArchivoTN(t, x, z, o = {}) { const y = o.y ?? 0, ab = sm(clamp(o.abierta ?? 0)), sh = (o.shake ?? 0) * Math.sin(t * 40) * 2, xc = x + sh, hw = 30, hd = 26, hh = 52, z0 = z - hd, z1 = z + hd, R = { x: xc, y: y + hh, z }; if (z0 - CAM.z < 24) return R;
  const T = plCajaPaintTN(o.etiqueta ?? 'R. LAGOS (ORIGINAL)'), fi = ab * 2.2, cf = Math.cos(fi), sf = Math.sin(fi), Yt = -(y + hh), Q = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); ctx.strokeStyle = 'rgba(96,66,36,.55)'; ctx.lineWidth = Math.max(.6 / U, .3 * PS(z)); ctx.stroke(P); } };
  if (y < 1) sombraContacto(xc - hw, xc + hw, z0, z1, { r: 12, a: .42 });
  box3({ x0: xc - hw, x1: xc + hw, y0: Yt, y1: -y, z0, z1 }, { front: T, top: mixc([214, 172, 116], [54, 40, 30], ab), left: [160, 118, 72], right: [150, 110, 66], bottom: [120, 88, 54] });
  if (ab < .3 && CAM.y < Yt) { const P = poly3([[xc - 3.5, Yt - .05, z0], [xc + 3.5, Yt - .05, z0], [xc + 3.5, Yt - .05, z1], [xc - 3.5, Yt - .05, z1]]); if (P) { ctx.fillStyle = `rgba(230,214,170,${.9 * (1 - ab / .3)})`; ctx.fill(P); } }
  /* las solapas de atrás y de los lados (por encima de la boca) */
  if (ab > .02) { Q([[xc - hw, Yt, z1], [xc + hw, Yt, z1], [xc + hw - 2, Yt - hd * sf, z1 - hd * cf], [xc - hw + 2, Yt - hd * sf, z1 - hd * cf]], 'rgb(226,192,142)');
    for (const sg of [-1, 1]) Q([[xc + sg * hw, Yt, z0 + 1], [xc + sg * hw, Yt, z1 - 1], [xc + sg * (hw - hw * .52 * cf), Yt - hw * .52 * sf, z1 - 5], [xc + sg * (hw - hw * .52 * cf), Yt - hw * .52 * sf, z0 + 5]], sg < 0 ? 'rgb(190,150,98)' : 'rgb(172,132,84)'); }
  /* la solapa de delante: se abre hacia cámara */
  if (ab > .02) { Q([[xc - hw, Yt, z0], [xc + hw, Yt, z0], [xc + hw - 2, Yt - hd * sf, z0 + hd * cf], [xc - hw + 2, Yt - hd * sf, z0 + hd * cf]], cssc(mixc([214, 172, 116], [232, 198, 148], sf)));
    const p = PJ(xc - hw, Yt, z0 - .1), q = PJ(xc + hw, Yt, z0 - .1); ctx.strokeStyle = 'rgba(90,60,30,.7)'; ctx.lineWidth = Math.max(1 / U, .7 * PS(z0)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  return R; }
/* LA LISTA: un portapapeles (22 × 31 cm × k) con la plantilla de Sinergia en papel continuo: la hoja de arriba, llena de nombres, y el resto del
   listado, que cuelga hasta el suelo y se amontona. El centro del portapapeles en (x, altura y, z). o.hoja (pasa hojas: cada entero, una hoja
   nueva; con decimales, la hoja se levanta y pasa por encima de la pinza), o.largo (cm de papel que cuelga: hasta el suelo), o.rot, o.a */
function listaTN(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z, k); if (!Q || z - CAM.z < 24) return; const u = Q.u, a = o.a ?? 1, hj = o.hoja ?? 0, n = Math.floor(hj), f = hj - n, bw = 22 * u, bh = 31 * u, pw = 18.6 * u, largo = (o.largo ?? Math.max(0, y - 15.5 * k - 1) / k) * u; if (a <= .01) return;
  const hoja = (seed, x0, y0, hh) => { ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(x0, y0, pw, hh); ctx.fillStyle = 'rgba(132,190,160,.24)'; for (let yy = 1.2 * u; yy < hh - u; yy += 3 * u) ctx.fillRect(x0, y0 + yy, pw, 1.5 * u);
    for (let i = 0, m = Math.floor(hh / (1.5 * u)); i < m; i++) { const yy = y0 + (i + .45) * 1.5 * u; ctx.fillStyle = 'rgba(60,62,80,.85)'; ctx.fillRect(x0 + 1.9 * u, yy, .7 * u, .55 * u); ctx.fillRect(x0 + 3.4 * u, yy, (4 + hsh(i, seed) * 7) * u, .55 * u); ctx.fillStyle = 'rgba(60,62,80,.5)'; ctx.fillRect(x0 + 13.4 * u, yy, (1.4 + hsh(i, seed + 3) * 2.6) * u, .55 * u); }
    ctx.fillStyle = 'rgba(90,94,110,.45)'; for (let yy = .6 * u; yy < hh; yy += 1.25 * u) { ctx.fillRect(x0 + .45 * u, y0 + yy, .5 * u, .5 * u); ctx.fillRect(x0 + pw - .95 * u, y0 + yy, .5 * u, .5 * u); } };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.rotate(o.rot ?? 0); ctx.globalAlpha = a;
  /* lo que cuelga: el listado, en zigzag, hasta el suelo, y allí el montón */
  if (largo > u) { const x0 = -pw / 2 + .6 * u, y0 = bh / 2 - 3 * u, tr = 14 * u, m = Math.ceil(largo / tr); ctx.fillStyle = 'rgba(20,20,34,.2)'; ctx.fillRect(x0 + 1.2 * u, y0, pw, largo);
    for (let i = 0; i < m; i++) { const hh = Math.min(tr, largo - i * tr), dx = (i % 2 ? .7 : -.2) * u; hoja(n * 7 + i + 11, x0 + dx, y0 + i * tr, hh); ctx.fillStyle = i % 2 ? 'rgba(40,44,70,.12)' : 'rgba(255,255,255,.2)'; ctx.fillRect(x0 + dx, y0 + i * tr, pw, hh); ctx.fillStyle = 'rgba(90,94,110,.4)'; ctx.fillRect(x0 + dx, y0 + i * tr, pw, .2 * u); }
    for (let i = 0; i < 4; i++) { const yy = y0 + largo - (i + 1) * 1.1 * u, dx = ((i % 2) * 2 - 1) * 1.6 * u; ctx.fillStyle = i % 2 ? 'rgb(236,236,230)' : 'rgb(250,250,246)'; ctx.fillRect(x0 + dx - 1.4 * u, yy, pw + 2.8 * u, 1.1 * u); ctx.fillStyle = 'rgba(60,62,80,.3)'; ctx.fillRect(x0 + dx - 1.4 * u, yy + .9 * u, pw + 2.8 * u, .2 * u); } }
  /* la tabla, la hoja de arriba (y la que está pasando) y la pinza */
  ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.beginPath(); ctx.roundRect(-bw / 2 + .7 * u, -bh / 2 + .9 * u, bw, bh, 1.2 * u); ctx.fill(); ctx.fillStyle = 'rgb(150,104,62)'; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 1.2 * u); ctx.fill(); ctx.fillStyle = 'rgba(255,220,170,.2)'; ctx.fillRect(-bw / 2 + .6 * u, -bh / 2 + .6 * u, bw - 1.2 * u, .7 * u);
  hoja(n * 7 + 1, -pw / 2, -bh / 2 + 2.8 * u, bh - 4.2 * u); ctx.fillStyle = 'rgb(52,54,72)'; ctx.fillRect(-pw / 2, -bh / 2 + 2.8 * u, pw, 2.5 * u); ctx.fillStyle = 'rgb(240,242,248)'; ctx.font = `${2 * u}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (u > 1.6) ctx.fillText('PLANTILLA · HOJA ' + (n + 1), 0, -bh / 2 + 4.15 * u, pw - u);
  if (f > .02) { const top = -bh / 2 + 2.8 * u, lo = bh / 2 - 1.4 * u, e = sm(f), yb = lerp(lo, top - (lo - top) * .55, e), sk = Math.sin(e * PI) * 2.4 * u; ctx.fillStyle = 'rgba(20,20,34,.22)'; ctx.beginPath(); ctx.moveTo(-pw / 2, top); ctx.lineTo(pw / 2, top); ctx.lineTo(pw / 2 + sk + u, yb + u); ctx.lineTo(-pw / 2 + sk + u, yb + u); ctx.fill();
    ctx.fillStyle = yb < top ? 'rgb(226,226,220)' : 'rgb(244,244,238)'; ctx.beginPath(); ctx.moveTo(-pw / 2, top); ctx.lineTo(pw / 2, top); ctx.lineTo(pw / 2 + sk, yb); ctx.lineTo(-pw / 2 + sk, yb); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(90,94,110,.6)'; ctx.lineWidth = Math.max(1, .2 * u); ctx.stroke(); }
  { const g = ctx.createLinearGradient(0, -bh / 2 - 1.2 * u, 0, -bh / 2 + 3.2 * u); g.addColorStop(0, 'rgb(214,218,226)'); g.addColorStop(.5, 'rgb(150,156,168)'); g.addColorStop(1, 'rgb(108,114,128)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-5.2 * u, -bh / 2 - 1.2 * u, 10.4 * u, 4.2 * u, .8 * u); ctx.fill(); ctx.fillStyle = 'rgb(60,64,76)'; ctx.beginPath(); ctx.arc(0, -bh / 2 + .2 * u, .9 * u, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }

/* =========================== EL ARCO: DUPLICADO · EXPULSADO =========================== */
/* el arco del escáner del vestíbulo (VE.ARCO) pitando en rojo, como arcoRojoSV, pero el letrero del dintel alterna dos palabras:
   «DUPLICADO» y «EXPULSADO» (cada una, dos parpadeos: 0,87 s). k 0…1 (cuánto). o.txt (una palabra fija). Se dibuja encima del arco:
   put_(VE.ARCO.z − 1, () => arcoDuplicadoTN(t, k)) */
function arcoDuplicadoTN(t, k = 1, o = {}) { k = clamp(k === true ? 1 : +k || 0); if (k <= .01) return; const A = VE.ARCO, z = A.z, zf = z - 12.6; if (zf - CAM.z < 20) return; const s = PS(zf), on = Math.floor(t * 4.6) % 2 === 0, lum = k * (on ? 1 : .32), txt = o.txt ?? (Math.floor(t * 4.6 / 4) % 2 === 0 ? 'DUPLICADO' : 'EXPULSADO');
  ctx.save(); ctx.globalAlpha = clamp(k * 2.5);
  { const a = PJ(A.x - A.w / 2, -A.h, z), b = PJ(A.x + A.w / 2, 0, z); ctx.fillStyle = `rgba(255,44,34,${.08 * lum})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  for (const x of [A.x - A.w / 2 - 14, A.x + A.w / 2]) for (let i = 0; i < 5; i++) { const l = PJ(x + 7, -A.h + 30 + i * 30, zf), enc = (Math.floor(t * 9) + i) % 3 !== 0; ctx.fillStyle = 'rgb(34,18,20)'; ctx.fillRect(l[0] - 2.4 * s, l[1] - 2.4 * s, 4.8 * s, 4.8 * s); ctx.fillStyle = enc ? 'rgb(255,74,58)' : 'rgb(112,30,30)'; ctx.fillRect(l[0] - 1.7 * s, l[1] - 1.7 * s, 3.4 * s, 3.4 * s); if (enc) LGT(l[0], l[1], 18 * s, '255,50,40', .45 * k); }
  { const p = PJ(A.x - 66, -A.h - 24.5, zf), q = PJ(A.x + 66, -A.h - 1.5, zf), c = PJ(A.x, -A.h - 13, zf), w = q[0] - p[0], h = q[1] - p[1]; ctx.fillStyle = 'rgb(24,8,10)'; ctx.fillRect(p[0], p[1], w, h);
    ctx.strokeStyle = `rgba(255,74,58,${.35 + .65 * lum})`; ctx.lineWidth = Math.max(.6 / U, .9 * s); ctx.strokeRect(p[0] + 1.2 * s, p[1] + 1.2 * s, w - 2.4 * s, h - 2.4 * s);
    ctx.fillStyle = on ? 'rgb(255,92,70)' : 'rgb(124,34,32)'; ctx.font = `700 ${Math.max(3, 15 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, c[0], c[1] + .8 * s, w - 8 * s);
    ctx.fillStyle = 'rgba(24,8,10,.34)'; for (let y = 3; y < 21; y += 2.4) ctx.fillRect(p[0] + 2 * s, p[1] + y * s, w - 4 * s, .7 * s);
    LGT(c[0], c[1], 150 * s, '255,50,40', .34 * lum); LGT(c[0], c[1] + 110 * s, 170 * s, '255,50,40', .12 * lum); }
  ctx.restore(); }

/* =========================== LOS BOCADILLOS DE «?» =========================== */
/* los colores de los becarios (los de sus flores y bufandas) */
const PREG_TN = [[232, 96, 140], [62, 104, 196], [60, 150, 84], [232, 150, 40], [150, 110, 214], [214, 70, 60], [40, 160, 170]];
/* UN BOCADILLO DE CÓMIC pegado al mundo, con un «?»: la punta en (x, altura y, z); 34 × 30 cm × k (se ensancha si o.txt es más largo).
   o.col ([r, g, b] o un color CSS: el de la pregunta; por defecto, rosa), o.gris (fotocopiado: gris, con sus rayas de tóner: el de la Copia),
   o.txt ('?'), o.a (0…1: entra con un bote), o.lado (−1 | 0 | 1: hacia dónde cae la punta) */
function bocadilloTN(x, y, z, k = 1, o = {}) { const a = o.a ?? 1; if (a <= .01 || z - CAM.z < 30) return; const gris = !!o.gris, txt = o.txt ?? '?', lado = o.lado ?? 0, p = PJ(x, -y, z), s = PS(z) * k, h = 30 * s, e = clamp(a), sc = e < 1 ? lerp(.5, 1, sm(e)) + Math.sin(e * PI) * .12 : 1, K = 'rgb(34,32,42)';
  ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(sc, sc); ctx.globalAlpha = clamp(a * 3); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.font = `700 ${23 * s}px "Space Mono", monospace`; const w = Math.max(34 * s, ctx.measureText(txt).width + 15 * s), cx = -lado * w * .3;
  const forma = () => { ctx.beginPath(); ctx.roundRect(cx - w / 2, -h - 6 * s, w, h, 6 * s); ctx.moveTo(cx - 4 * s - lado * 3 * s, -6.4 * s); ctx.lineTo(0, 0); ctx.lineTo(cx + 4 * s - lado * 3 * s, -6.4 * s); ctx.closePath(); };
  forma(); ctx.fillStyle = gris ? 'rgb(214,214,216)' : 'rgb(253,251,244)'; ctx.strokeStyle = K; ctx.lineWidth = Math.max(1.6 / U, 2.6 * s); ctx.stroke(); ctx.fill();
  ctx.fillStyle = gris ? 'rgb(96,96,102)' : Array.isArray(o.col) ? cssc(o.col) : (o.col || 'rgb(232,96,140)'); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, cx, -6 * s - h / 2 + 1.2 * s);
  if (gris) { forma(); ctx.clip(); ctx.fillStyle = 'rgba(40,40,46,.2)'; for (let i = 0; i < 9; i++) ctx.fillRect(cx - w / 2, -h - 6 * s + (i + .3 + hsh(i, 2) * .3) * h / 8, w, h * .035); ctx.fillStyle = 'rgba(40,40,46,.14)'; ctx.fillRect(cx - w / 2, -6 * s - h * .5, w, h * .09); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(cx + w * .16, -h - 6 * s, w * .03, h); }
  ctx.restore(); }
/* UN CAMPO DE «?»: sobre cada punto de pts = [[x, altura y, z], …] (la coronilla de cada becario) sale un bocadillo de color, uno cada pocas
   centésimas desde t0 (desordenados), con un saltito; luego se quedan, meciéndose. o.cada (segundos entre uno y otro: .06), o.k (tamaño),
   o.gris, o.fin (el segundo en que se van), o.a, o.sube (cm sobre el punto: 4). Se llama en primer término (un put_ con z pequeña, o en fx):
   los pinta de lejos a cerca. Devuelve cuántos han salido ya */
function preguntasTN(t, t0, pts, o = {}) { const n = pts.length, cada = o.cada ?? .06, A = (o.a ?? 1) * (o.fin != null ? clamp((o.fin - t) / .3) : 1); if (A <= .01 || t < t0) return 0; let m = 0;
  const L = pts.map((p, i) => [p, i]).sort((a, b) => b[0][2] - a[0][2]);
  for (const [p, i] of L) { const e = t - t0 - hsh(i, 3.3) * n * cada; if (e < 0) continue; m++; const a = clamp(e / .2), hop = Math.sin(clamp(e / .36) * PI) * 9 + Math.sin(t * 2.1 + i * 1.7) * 1.1 * clamp(e - .36);
    bocadilloTN(p[0], p[1] + (o.sube ?? 4) + hop, p[2], (o.k ?? 1) * (.88 + .26 * hsh(i, 5.1)), { a: a * A, col: PREG_TN[i % PREG_TN.length], lado: (i % 3) - 1, gris: o.gris }); }
  return m; }

/* =========================== LA LLUVIA =========================== */
/* LA LLUVIA DE REJILLA (pantalla): rayas grises finas en diagonal, en dos capas (al fondo, muchas, cortas y flojas; cerca, pocas, largas y
   rápidas), y las salpicaduras en el suelo. k (0…1: cuánta; hasta 2), o.suelo (la y de pantalla donde empieza el suelo: en px, o de 0 a 1
   como fracción del alto; sin él no hay salpicaduras), o.viento (lo que se inclina: .2), o.col ('214,222,236'), o.a, o.clip = [x, y, w, h]
   en px (solo llueve ahí: una puerta, una ventana). Se llama después del decorado (en fx) */
function lluviaTN(t, k = 1, o = {}) { k = clamp(k, 0, 2); if (k < .01) return; const q = H / 720, vi = o.viento ?? .2, col = o.col ?? '214,222,236', A = o.a ?? 1, Hh = H * 1.2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (o.clip) { ctx.beginPath(); ctx.rect(o.clip[0], o.clip[1], o.clip[2], o.clip[3]); ctx.clip(); } ctx.lineCap = 'round';
  const capa = (n, sd, l0, l1, v0, al, lwd) => { ctx.strokeStyle = `rgba(${col},${al * A})`; ctx.lineWidth = Math.max(1, lwd * q); ctx.beginPath(); for (let i = 0; i < n; i++) { const d = (hsh(i, sd) * Hh + t * v0 * q * (.85 + .3 * hsh(i, sd + 1))) % Hh, len = (l0 + (l1 - l0) * hsh(i, sd + 2)) * q, y = d - H * .1, x = hsh(i, sd + 3) * (W + vi * Hh) - vi * d; ctx.moveTo(x, y); ctx.lineTo(x - vi * len, y + len); } ctx.stroke(); };
  capa(Math.round(170 * k), 11, 14, 24, 760, .24, 1); capa(Math.round(56 * k), 31, 38, 62, 1380, .36, 1.5);
  if (o.suelo != null) { const y0 = o.suelo <= 1.5 ? o.suelo * H : o.suelo, n = Math.round(54 * k); ctx.lineWidth = Math.max(1, 1.1 * q);
    for (let i = 0; i < n; i++) { const per = .42 + hsh(i, 71) * .5, ph = t / per + hsh(i, 72), u = ph % 1, cyc = Math.floor(ph); if (u > .62) continue; const e = u / .62, dp = Math.pow(hsh(i + cyc * 7.3, 74), 1.5), x = hsh(i + cyc * 13.1, 73) * W, y = y0 + dp * (H - y0), r = (3 + 10 * dp) * q;
      ctx.strokeStyle = `rgba(${col},${.6 * (1 - e) * A})`; ctx.beginPath(); ctx.ellipse(x, y, r * (.3 + e * 1.2), r * (.1 + e * .4), 0, 0, TAU); ctx.stroke();
      ctx.fillStyle = `rgba(${col},${.8 * (1 - e) * A})`; const up = Math.sin(e * PI) * r * 1.3, sz = Math.max(1, 1.5 * q * (.6 + dp)); ctx.fillRect(x - r * e * .9, y - up, sz, sz); ctx.fillRect(x + r * e * .7, y - up * .8, sz, sz); ctx.fillRect(x, y - up * 1.25, sz, sz); } }
  ctx.restore(); T0(); }
/* UN CHARCO EN LA ACERA, en (x, z): refleja el cielo gris y a quien se asome (o.refl: lista de reflDe(id, f, x, y, z, flip, a): quién se mira).
   o.rx, o.rz (los radios: 78 × 24 cm), o.ondas (0…1: los anillos de la lluvia), o.chof (el segundo del pisotón: tres ondas que se abren y una
   corona de gotas), o.night (.25), o.sky ([arriba, abajo]). Se llama dentro de un put_ con z grande (es suelo: va antes que los personajes) */
function charcoCalleTN(t, x, z, o = {}) { const rx = o.rx ?? 78, rz = o.rz ?? 24, ng = clamp(o.night ?? .25), ch = o.chof, rip = (o.rip || []).slice(); if (z + rz - CAM.z < 30) return; if (ch != null) rip.push(ch, ch + .17, ch + .36);
  const sky = o.sky || [mixc([128, 138, 158], [40, 46, 66], ng), mixc([200, 206, 216], [80, 86, 110], ng)];
  if (typeof charcoPx === 'function') charcoPx(t, [x, z, rx, rz], { sky, refl: o.refl, rip, rain: clamp(o.ondas ?? .6), glint: o.glint ?? .34, wet: .5 });
  else { const P = poly3(Array.from({ length: 20 }, (_, i) => [x + Math.cos(i / 20 * TAU) * rx, -.3, z + Math.sin(i / 20 * TAU) * rz])); if (P) { ctx.fillStyle = cssc(sky[1], .8); ctx.fill(P); } }
  /* la corona del pisotón: gotas que saltan y caen */
  if (ch != null) { const e = t - ch; if (e >= 0 && e < .75) for (let i = 0; i < 16; i++) { const an = i / 16 * TAU + hsh(i, 3), v = 46 + hsh(i, 5) * 60, vy = 90 + hsh(i, 7) * 110, yy = vy * e - 330 * e * e; if (yy < 0) continue; const zz = z + Math.sin(an) * v * .3 * e; if (zz - CAM.z < 20) continue; const p = PJ(x + Math.cos(an) * v * e, -yy, zz), r = (1.6 + hsh(i, 9) * 1.9) * PS(zz);
        ctx.fillStyle = 'rgba(214,230,250,.92)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .8, r * 1.25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(70,100,150,.4)'; ctx.beginPath(); ctx.ellipse(p[0] + r * .2, p[1] + r * .3, r * .5, r * .7, 0, 0, TAU); ctx.fill(); } } }
/* EL PARAGUAS NEGRO DE DON PRÓSPERO: el puño en (x, altura y, z); la vara mide 74 cm × k y la copa, abierta, 112 de lado a lado.
   o.abierto (0…1: de cerrado, liado en su vara, a abierto: 1), o.rot (inclinado: para tenderlo), o.gotas (false: sin las gotas que caen del
   borde), o.t (su reloj: por defecto, T_TP), o.a */
function paraguasTN(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z, k); if (!Q || z - CAM.z < 20) return; const u = Q.u, ab = sm(clamp(o.abierto ?? 1)), t = o.t ?? T_TP, L = 74 * u, Rr = lerp(4.6, 56, ab) * u, hc = lerp(50, 22, ab) * u, top = -L, rot = o.rot ?? 0, a = o.a ?? 1, yb = top + hc; if (a <= .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.rotate(rot); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  /* la vara y el puño curvo, de madera */
  ctx.strokeStyle = 'rgb(58,58,68)'; ctx.lineWidth = Math.max(1, 1.3 * u); ctx.beginPath(); ctx.moveTo(0, -4 * u); ctx.lineTo(0, top - 5 * u); ctx.stroke();
  ctx.strokeStyle = 'rgb(128,84,46)'; ctx.lineWidth = Math.max(1.5, 2.3 * u); ctx.beginPath(); ctx.moveTo(0, -7 * u); ctx.lineTo(0, 1.2 * u); ctx.arc(-3.6 * u, 1.2 * u, 3.6 * u, 0, PI * .95); ctx.stroke(); ctx.strokeStyle = 'rgba(255,214,160,.4)'; ctx.lineWidth = Math.max(1, .6 * u); ctx.beginPath(); ctx.moveTo(-.6 * u, -6.6 * u); ctx.lineTo(-.6 * u, 1 * u); ctx.stroke();
  /* la copa: ocho gajos; el borde, en ondas entre varilla y varilla */
  const N = 4, c1 = lerp(.62, .2, ab), c2 = lerp(.16, .5, ab), punta = i => lerp(-Rr, Rr, i / N), copa = () => { ctx.beginPath(); ctx.moveTo(-Rr, yb); ctx.bezierCurveTo(-Rr * .96, top + hc * c1, -Rr * c2, top, 0, top); ctx.bezierCurveTo(Rr * c2, top, Rr * .96, top + hc * c1, Rr, yb); for (let i = N; i > 0; i--) { const x1 = punta(i), x0 = punta(i - 1); ctx.quadraticCurveTo((x0 + x1) / 2, yb - hc * .2 * ab - 1.2 * u * (1 - ab), x0, yb + (i - 1 === 0 || i - 1 === N ? 0 : 1.2 * u * ab)); } ctx.closePath(); };
  copa(); ctx.fillStyle = 'rgb(28,28,36)'; ctx.fill(); ctx.save(); copa(); ctx.clip();
  { const g = ctx.createLinearGradient(-Rr, top, Rr, yb); g.addColorStop(0, 'rgba(150,156,180,.38)'); g.addColorStop(.45, 'rgba(150,156,180,.06)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); ctx.fillStyle = g; ctx.fillRect(-Rr, top, Rr * 2, hc + 2 * u); }
  ctx.strokeStyle = 'rgba(120,126,150,.6)'; ctx.lineWidth = Math.max(1, .45 * u); ctx.beginPath(); for (let i = 1; i < N; i++) { const xx = punta(i); ctx.moveTo(0, top); ctx.quadraticCurveTo(xx * .7, top + hc * .12, xx, yb + 1.2 * u); } ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.ellipse(-Rr * .42, top + hc * .36, Rr * .16, hc * .2, -.5, 0, TAU); ctx.fill(); ctx.restore();
  copa(); ctx.strokeStyle = 'rgb(12,12,18)'; ctx.lineWidth = Math.max(1, .5 * u); ctx.stroke();
  if (ab < .25) { ctx.strokeStyle = 'rgb(70,72,90)'; ctx.lineWidth = Math.max(1, 1.5 * u); ctx.beginPath(); ctx.moveTo(-Rr * .9, top + hc * .62); ctx.lineTo(Rr * .9, top + hc * .66); ctx.stroke(); }
  ctx.strokeStyle = 'rgb(58,58,68)'; ctx.lineWidth = Math.max(1, 1.2 * u); ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(0, top - 5 * u); ctx.stroke();
  /* la lluvia que le cae encima: unas chispitas en la copa */
  if (ab > .6 && o.gotas !== false) { ctx.strokeStyle = 'rgba(226,236,250,.75)'; ctx.lineWidth = Math.max(1, .5 * u); ctx.beginPath(); for (let i = 0; i < 6; i++) { const ph = t * (2.6 + hsh(i, 41)) + hsh(i, 42), e = ph % 1; if (e > .45) continue; const xx = (hsh(i + Math.floor(ph) * 3.7, 43) * 2 - 1) * Rr * .82, yy = top + hc * (.12 + .6 * (xx / Rr) * (xx / Rr)), r = (1 + e * 4.4) * u; ctx.moveTo(xx - r, yy - r * .5); ctx.lineTo(xx - r * .5, yy - r * .15); ctx.moveTo(xx + r, yy - r * .5); ctx.lineTo(xx + r * .5, yy - r * .15); ctx.moveTo(xx, yy - r * 1.1); ctx.lineTo(xx, yy - r * .5); } ctx.stroke(); }
  ctx.restore();
  /* las gotas que cuelgan de cada punta del borde y caen (siempre hacia abajo, aunque el paraguas esté inclinado) */
  if (ab > .6 && o.gotas !== false) { const cr = Math.cos(rot), sr = Math.sin(rot); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
    for (let i = 0; i <= N; i++) { const lx = punta(i), ly = yb + (i === 0 || i === N ? 0 : 1.2 * u), X = Q.X + lx * cr - ly * sr, Y = Q.Y + lx * sr + ly * cr, per = .62 + hsh(i, 51) * .5, e = ((t / per + hsh(i, 52)) % 1), cae = e < .3 ? 0 : (e - .3) / .7, yy = Y + 1.2 * u + cae * cae * 64 * u, rr = (e < .3 ? .5 + e / .3 * .7 : 1.1) * u;
      ctx.fillStyle = `rgba(200,224,250,${.95 * (1 - cae * cae)})`; ctx.beginPath(); ctx.ellipse(X, yy, rr * .75, rr * (1.1 + cae), 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - cae)})`; ctx.fillRect(X - rr * .4, yy - rr * .5, Math.max(1, rr * .35), Math.max(1, rr * .35)); }
    ctx.restore(); }
  T0(); }

/* =========================== EL RADIADOR =========================== */
/* UN RADIADOR DE HIERRO, de los de elementos, pintado de crema. Bajo el ventanal de la planta 100 (TNV.CIEN.radiador) va contra la pared de la
   derecha y corre hacia el fondo: (x, z) = el centro de su cara de la pared; o.dir ('z': contra una pared lateral, por defecto · 'x': contra una
   pared que mira a cámara, z = la pared), o.lado (hacia dónde sobresale con dir 'z': −1 si la pared es la de la derecha; por defecto, según x),
   o.w (largo: 120), o.h (alto: 58), o.calor (0…1: el aire tiembla encima: 1), o.luz (1; menos de 1 lo oscurece: en una sala a oscuras, .6). Ordénalo por su z más cercana */
function radiadorTN(t, x, z, o = {}) { const dz = (o.dir ?? 'z') === 'z', L = o.w ?? 120, hh = o.h ?? 58, n = Math.max(3, Math.round(L / 9)), paso = L / n, cal = clamp(o.calor ?? 1), lado = o.lado ?? (x > 0 ? -1 : 1), D = 13, zn = dz ? z - L / 2 : z - D; if (zn - CAM.z < 24) return;
  const lz = o.luz ?? 1, C = { front: shc([196, 192, 180], lz - 1), top: shc([216, 212, 200], lz - 1), left: shc([164, 160, 150], lz - 1), right: shc([152, 148, 138], lz - 1), bottom: [100, 96, 90] };
  if (dz) sombraContacto(Math.min(x, x + lado * D), Math.max(x, x + lado * D), z - L / 2, z + L / 2, { r: 10, a: .4 }); else sombraContacto(x - L / 2, x + L / 2, z - D, z, { r: 10, a: .4 });
  /* el hueco oscuro de detrás, las patas y los elementos, de lejos a cerca */
  for (let i = n - 1; i >= 0; i--) { const c = -L / 2 + (i + .5) * paso, B = dz ? { x0: Math.min(x + lado * 1.5, x + lado * D), x1: Math.max(x + lado * 1.5, x + lado * D), z0: z + c - paso * .39, z1: z + c + paso * .39 } : { x0: x + c - paso * .39, x1: x + c + paso * .39, z0: z - D, z1: z - 1.5 };
    if (i === 0 || i === n - 1) box3({ ...B, y0: -8, y1: 0 }, { front: [150, 146, 136], left: [130, 126, 118], right: [124, 120, 112] });
    box3({ ...B, y0: -hh, y1: -7 }, dz ? { ...C, front: C.left, left: C.front, right: C.front } : C);
    /* el nervio de cada elemento: una raya de sombra y otra de luz en la cara que se ve */
    { const xa = dz ? x + lado * (D + .05) : x + c, za = dz ? z + c : z - D - .05, p = PJ(xa, -hh + 3, za), q = PJ(xa, -9, za), sp = PS(za); if (za - CAM.z > 20) { ctx.strokeStyle = 'rgba(120,112,96,.5)'; ctx.lineWidth = Math.max(.6 / U, .5 * sp); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } }
  /* el tubo y la llave, en el extremo de delante */
  { const xa = dz ? x + lado * D * .5 : x - L / 2 - 4, za = dz ? z - L / 2 - 4 : z - D * .5; if (za - CAM.z > 20) { const p = PJ(xa, -16, za), q = PJ(xa, 0, za), sp = PS(za); ctx.strokeStyle = 'rgb(170,150,96)'; ctx.lineWidth = Math.max(1 / U, 2.2 * sp); ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = 'rgb(40,40,48)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 1.5 * sp, 3 * sp, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,196,130)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 1.5 * sp, 1.1 * sp, 0, TAU); ctx.fill(); } }
  /* el aire caliente: hilos que suben temblando (sin filtros) */
  if (cal > .02) { ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const u = ((t * (.28 + hsh(i, 61) * .16) + hsh(i, 62)) % 1), c = (hsh(i, 63) - .5) * L * .9, xa = dz ? x + lado * D * .5 : x + c, za = dz ? z + c : z - D * .5; if (za - CAM.z < 24) continue; const sp = PS(za), y0 = hh + 3 + u * 62, al = .2 * cal * Math.sin(u * PI);
      ctx.strokeStyle = `rgba(255,246,226,${al})`; ctx.lineWidth = Math.max(.8 / U, 1.1 * sp); ctx.beginPath(); for (let j = 0; j <= 9; j++) { const yy = y0 + j * 3.4, p = PJ(xa, -yy, za), wx = Math.sin(yy * .2 + t * 4.2 + i * 2) * 2.2 * sp * (.5 + u); j ? ctx.lineTo(p[0] + wx, p[1]) : ctx.moveTo(p[0] + wx, p[1]); } ctx.stroke(); } } }

/* =========================== LA ORDEN: OPERACIÓN TÓNER =========================== */
/* la hoja (900 × 1273: un A4): la orden de trabajo que Madame Dúplex dejó en cola hace mucho, con la línea de firma vacía. c.firma = [x0, x1, y]:
   la línea, en px del lienzo */
function plOrdenPaintTN() { if (PLX_TN.orden) return PLX_TN.orden; const [c, g] = urPapelSV(900, 1273, [249, 247, 240], 3301), tin = 'rgb(52,54,68)', gris = 'rgb(120,122,134)', r = mulberry32(3302); g.scale(1.5, 1.5);
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '54px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 44, 82); g.font = '700 13px "Space Mono", monospace'; g.fillText('TORRE CENTRAL · CIUDAD REJILLA', 46, 102);
  g.lineWidth = 3.5; g.strokeStyle = tin; g.strokeRect(392, 38, 164, 66); g.textAlign = 'center'; g.font = '700 19px "Space Mono", monospace'; g.fillText('ORDEN N.º 1', 474, 78); g.fillRect(44, 120, 512, 4);
  g.font = '700 22px "Space Mono", monospace'; g.fillText('D I R E C C I Ó N', 300, 166); g.font = '13px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('ORDEN DE TRABAJO', 300, 214);
  g.fillStyle = tin; g.font = '112px "Bebas Neue", sans-serif'; g.fillText('OPERACIÓN TÓNER', 300, 322, 512); g.fillRect(44, 344, 512, 6); g.fillRect(44, 355, 512, 1.6);
  g.textAlign = 'left'; g.font = '700 20px "Space Mono", monospace'; g.fillText('Trabajo en cola n.º 1:', 44, 420);
  /* a máquina: cada letra con su altura y su carga de tinta */
  { const s = 'COPIAR ALMAGRE', px = 50; g.font = `700 ${px}px "Space Mono", monospace`; const cw = g.measureText('M').width; let x = 300 - cw * s.length / 2; for (const ch of s) { g.fillStyle = `rgba(36,38,52,${.8 + r() * .2})`; g.fillText(ch, x + (r() - .5) * 1.4, 496 + (r() - .5) * 2.6); if (r() < .3) { g.fillStyle = 'rgba(36,38,52,.3)'; g.fillText(ch, x + .9, 496.6); } x += cw; } }
  g.fillStyle = tin; g.textAlign = 'center'; g.font = '19px "Space Mono", monospace'; g.fillText('(1 copia. Gris. Ordenada. Sin sonrisas.)', 300, 550, 512);
  g.fillStyle = gris; for (let x = 44; x < 556; x += 9) g.fillRect(x, 606, 5, 1.4); g.font = '700 12.5px "Space Mono", monospace'; g.fillText('SE LANZA CON LA FIRMA DE DIRECCIÓN. SIN FIRMA, ESPERA.', 300, 646, 512);
  g.textAlign = 'left'; g.fillStyle = tin; g.font = '700 19px "Space Mono", monospace'; g.fillText('Firma de Dirección:', 44, 762); g.fillRect(272, 765, 284, 2.6); g.font = '11px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('(firma y sello de quien manda)', 318, 783); g.fillText('Mod. O-1 · Ejemplar para Dirección · NO DOBLAR', 44, 818);
  c.firma = [272 * 1.5, 556 * 1.5, 765 * 1.5]; return PLX_TN.orden = c; }
/* LA ORDEN SOBRE LA MESA: plastificada, tumbada en (x, altura y del tablero, z) (un A4 × k), con un bolígrafo pegado con celo a su derecha.
   o.rot (girada sobre la mesa: .14), o.boli (false: sin bolígrafo), o.brillo, o.a */
function ordenTonerTN(x, y, z, k = 1, o = {}) { const C = plOrdenPaintTN(), w = 21 * k, d = 29.7 * k, m = 1.6 * k, a = o.a ?? 1; if (a <= .01) return;
  plTumbadoTN(x, (y || 0) + .3, z, w + 2 * m + 5 * k, d + 2 * m, o.rot ?? .14, (wp, dp, S) => { const fw = (w + 2 * m) * S; ctx.globalAlpha = a; ctx.save(); ctx.translate(fw / 2, dp / 2);
    plFundaTN(ctx, fw, dp, { t: T_TP, fase: plFaseTN(x, z), a, brillo: o.brillo, sombra: .3, cel: 1.2 * k * S, dentro: g => g.drawImage(C, -w / 2 * S, -d / 2 * S, w * S, d * S) }); ctx.restore();
    if (o.boli !== false) { const bx = fw + 1.6 * k * S, sc = 15.5 * k * S / 430; urBoliSV(ctx, bx, dp * .82, -PI / 2 + .03, sc); urCeloSV(ctx, bx - 1.4 * k * S, dp * .7, 6.4 * k * S, 2 * k * S, .1); urCeloSV(ctx, bx - 1.4 * k * S, dp * .45, 6.4 * k * S, 2 * k * S, -.08); } }); }
/* EL INSERTO DE LA ORDEN (pantalla): «SINERGIA S.A. · DIRECCIÓN» · «OPERACIÓN TÓNER» · «Trabajo en cola n.º 1: COPIAR ALMAGRE (1 copia. Gris.
   Ordenada. Sin sonrisas.)» · «Firma de Dirección: ________________», vacía. Bajo plástico, con el bolígrafo pegado con celo al lado.
   o.a, o.x, o.y, o.w (560), o.rot (−.03), o.boli (false: sin bolígrafo), o.mira (0…1: la línea de firma, señalada con un cerco de luz),
   o.brillo. Devuelve su caja más { fx, fy } (el centro de la línea de firma, en px) y { fw } (su largo en px) */
function ordenTonerPantTN(t, o = {}) { const C = plOrdenPaintTN(), R = plInsHojaTN(t, C, o, 560, -.03, (g, R2) => { const mi = clamp(o.mira ?? 0); if (mi > .01) { const u = R2.w / C.width, lx = ((C.firma[0] + C.firma[1]) / 2 - C.width / 2) * u, ly = (C.firma[2] - C.height / 2) * u - 14 * u, rx = (C.firma[1] - C.firma[0]) * u * .62;
      g.save(); g.translate(lx, ly); g.scale(1, .3); const gr = g.createRadialGradient(0, 0, rx * .2, 0, 0, rx); gr.addColorStop(0, `rgba(255,226,120,${.5 * mi})`); gr.addColorStop(1, 'rgba(255,226,120,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore(); } });
  { const u = R.u, lx = ((C.firma[0] + C.firma[1]) / 2 - C.width / 2) * u, ly = (C.firma[2] - C.height / 2) * u; [R.fx, R.fy] = urGiraSV(R, lx, ly); R.fw = (C.firma[1] - C.firma[0]) * u; }
  if (R.a > .01 && o.boli !== false) { const m = R.w * .05, bx = R.w / 2 + m + R.w * .045, sc = R.w / 520; urAbreSV(R); urBoliSV(ctx, bx, R.h * .4, -PI / 2 + .025, sc, { L: 430 }); urCeloSV(ctx, bx - R.w * .035, R.h * .22, R.w * .17, R.w * .055, .08); urCeloSV(ctx, bx - R.w * .035, -R.h * .12, R.w * .17, R.w * .055, -.06); urCierraSV(); }
  return R; }
/* la fotocopia vieja de la pantalla del Gran Escáner (1000 × 720): primero la pantalla limpia y luego se fotocopia (gris, quemada y con rayas) */
function plConsolaPaintTN() { if (PLX_TN.consola) return PLX_TN.consola; const Wc = 1000, Hc = 720, A = mk(Wc, Hc), ga = A.getContext('2d'); ga.fillStyle = '#fff'; ga.fillRect(0, 0, Wc, Hc);
  ga.fillStyle = 'rgb(150,150,150)'; ga.beginPath(); ga.roundRect(60, 46, 880, 610, 34); ga.fill(); ga.fillStyle = 'rgb(84,84,84)'; ga.beginPath(); ga.roundRect(84, 68, 832, 500, 24); ga.fill(); ga.fillStyle = 'rgb(14,14,14)'; ga.beginPath(); ga.roundRect(104, 88, 792, 460, 30); ga.fill();
  ga.fillStyle = 'rgb(240,240,240)'; ga.textAlign = 'left'; ga.textBaseline = 'middle'; ga.font = '700 44px "Space Mono", monospace'; ga.fillText('TRABAJO EN COLA: 1', 148, 160); ga.fillRect(148, 198, 704, 4);
  ga.font = '700 76px "Space Mono", monospace'; ga.fillText('OPERACIÓN TÓNER', 148, 276, 704); ga.font = '700 54px "Space Mono", monospace'; ga.fillText('> COPIAR ALMAGRE', 148, 372);
  ga.fillRect(148, 432, 590, 70); ga.fillStyle = 'rgb(14,14,14)'; ga.font = '700 44px "Space Mono", monospace'; ga.fillText('PENDIENTE DE FIRMA', 164, 469); ga.fillStyle = 'rgb(240,240,240)'; ga.fillRect(760, 436, 34, 62);
  ga.fillStyle = 'rgba(14,14,14,.3)'; for (let y = 92; y < 546; y += 6) ga.fillRect(104, y, 792, 2);
  /* el frente de la consola: la placa, los mandos y la rejilla */
  ga.fillStyle = 'rgb(40,40,40)'; ga.font = '700 22px "Space Mono", monospace'; ga.fillText('GRAN ESCÁNER · CONSOLA', 104, 614); for (let i = 0; i < 3; i++) { ga.beginPath(); ga.arc(760 + i * 60, 612, 19, 0, TAU); ga.fill(); } ga.fillStyle = 'rgb(210,210,210)'; for (let i = 0; i < 3; i++) ga.fillRect(757 + i * 60, 594, 6, 18);
  const c = mk(Wc, Hc), g = c.getContext('2d'); g.fillStyle = 'rgb(228,228,226)'; g.fillRect(0, 0, Wc, Hc);
  g.save(); g.translate(Wc / 2, Hc / 2); g.rotate(-.018); g.scale(.95, .95); g.globalAlpha = .3; g.drawImage(A, -Wc / 2 + 8, -Hc / 2 - 6); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(A, -Wc / 2, -Hc / 2); g.restore();
  const im = g.getImageData(0, 0, Wc, Hc), d = im.data, r = mulberry32(1501), banda = []; for (let y = 0; y < Hc; y++) banda.push(.84 + .16 * Math.sin(y * .024 + 2) * Math.sin(y * .0071) + (((y / 6) | 0) % 11 === 0 ? -.2 : 0));
  for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const k = (y * Wc + x) * 4; let l = d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11; l += (r() - .5) * 44; l = l < 150 ? l * .36 : Math.min(238, 96 + l * .62);
      if (l < 110) l = lerp(l, 156, (1 - banda[y]) * 1.7 + (r() < .05 ? .5 : 0));
      if (x > 640 && x < 646) l = Math.min(246, l + 110); if (x > 262 && x < 265) l *= .6; if (x > 868 && x < 870) l = Math.min(246, l + 70);
      l *= clamp(.5 + x / 50) * clamp(.5 + (Wc - x) / 34) * clamp(.6 + y / 36) * clamp(.7 + (Hc - y) / 40);
      if (r() < .0014) l = 26; d[k] = d[k + 1] = l; d[k + 2] = l + 3; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); g.fillStyle = 'rgb(22,22,24)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(26, 0); g.lineTo(8, Hc); g.lineTo(0, Hc); g.fill();
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(20,20,22,${.3 + r() * .5})`; g.beginPath(); g.arc(r() * Wc, r() * Hc, .8 + r() * r() * 5, 0, TAU); g.fill(); }
  /* doblada en cuatro durante años: las dos marcas */
  g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(Wc / 2 - 1, 0, 2.5, Hc); g.fillRect(0, Hc / 2 - 1, Wc, 2.5); g.fillStyle = 'rgba(20,20,30,.12)'; g.fillRect(Wc / 2 + 1.5, 0, 3, Hc); g.fillRect(0, Hc / 2 + 1.5, Wc, 3);
  return PLX_TN.consola = c; }
/* EL INSERTO DE LA CONSOLA (pantalla): una fotocopia vieja, gris y con rayas, de la pantalla del Gran Escáner: «TRABAJO EN COLA: 1» ·
   «OPERACIÓN TÓNER» · «COPIAR ALMAGRE» · «PENDIENTE DE FIRMA». Sin plastificar (es de antes): un papel doblado en cuatro.
   o.a, o.x, o.y, o.w (1040), o.rot (.025). Devuelve su caja */
function consolaCopiaPantTN(t, o = {}) { const C = plConsolaPaintTN(), R = urInsSV(o, 1040, C.height / C.width, .025); if (R.a <= .01) return R;
  urAbreSV(R); ctx.fillStyle = 'rgba(10,10,20,.4)'; ctx.fillRect(-R.w / 2 + R.w * .014, -R.h / 2 + R.w * .02, R.w, R.h); ctx.drawImage(C, -R.w / 2, -R.h / 2, R.w, R.h);
  { const g = ctx.createLinearGradient(-R.w / 2, 0, R.w / 2, 0); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(.5, 'rgba(20,20,40,.07)'); g.addColorStop(.52, 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(20,20,40,.1)'); ctx.fillStyle = g; ctx.fillRect(-R.w / 2, -R.h / 2, R.w, R.h); }
  urCierraSV(); return R; }

/* =========================== EL CORCHO DE A.L.M.A. =========================== */
/* dos polaroids, ORIGINAL y COPIA, unidas por un hilo rojo, y entre las dos, un papelito: «?» (880 × 368: 110 × 46 cm) */
function plCorchoPaintTN() { if (PLX_TN.corcho) return PLX_TN.corcho; const c = mk(880, 368), g = c.getContext('2d');
  const polaroid = (cx, cy, rot, spr, pie, fondo, tinta) => { g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = 'rgba(20,14,10,.4)'; g.fillRect(-116, -138, 240, 288); g.fillStyle = 'rgb(246,242,232)'; g.fillRect(-120, -144, 240, 288); g.fillStyle = fondo; g.fillRect(-104, -128, 208, 200);
    { const gr = g.createLinearGradient(0, -128, 0, 72); gr.addColorStop(0, 'rgba(255,255,255,.14)'); gr.addColorStop(1, 'rgba(0,0,0,.16)'); g.fillStyle = gr; g.fillRect(-104, -128, 208, 200); }
    const cel = Math.max(1, Math.floor(184 / spr.height)); g.imageSmoothingEnabled = false; g.save(); g.beginPath(); g.rect(-104, -128, 208, 200); g.clip(); g.drawImage(spr, Math.round(-spr.width * cel / 2), 72 - spr.height * cel, spr.width * cel, spr.height * cel); g.restore();
    g.fillStyle = tinta; g.font = '700 50px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(pie, 0, 108); g.restore(); };
  const R0 = elencoCanvas('ramiro', { spy: true }), R1 = typeof copiaCanvas === 'function' ? copiaCanvas({ spy: true, shades: true }) : R0;
  polaroid(150, 190, -.06, R0, 'ORIGINAL', 'rgb(86,128,160)', 'rgb(38,52,120)'); polaroid(730, 184, .05, R1, 'COPIA', 'rgb(226,226,222)', 'rgb(96,96,104)');
  /* el papelito del medio */
  g.save(); g.translate(440, 214); g.rotate(.07); g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(-52, -50, 112, 112); g.fillStyle = 'rgb(250,236,140)'; g.fillRect(-56, -56, 112, 112); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-56, -56, 112, 16); g.fillStyle = 'rgb(200,30,40)'; g.font = '700 124px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 2, 8); g.restore();
  /* el hilo rojo, de chincheta a chincheta, y las chinchetas */
  const pins = [[158, 56], [444, 164], [722, 48]]; g.strokeStyle = 'rgb(196,26,36)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(pins[0][0], pins[0][1]); g.quadraticCurveTo(300, 150, pins[1][0], pins[1][1]); g.quadraticCurveTo(590, 150, pins[2][0], pins[2][1]); g.stroke(); g.strokeStyle = 'rgba(255,160,150,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(pins[0][0], pins[0][1] - 1.5); g.quadraticCurveTo(300, 148.5, pins[1][0], pins[1][1] - 1.5); g.quadraticCurveTo(590, 148.5, pins[2][0], pins[2][1] - 1.5); g.stroke();
  for (const [x, y] of pins) { g.fillStyle = 'rgba(30,20,10,.4)'; g.beginPath(); g.arc(x + 4, y + 6, 10, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,30,40)'; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x - 3, y - 3, 3.4, 0, TAU); g.fill(); }
  return PLX_TN.corcho = c; }
/* LAS FOTOS DEL CORCHO, para el de A.L.M.A. (AL.BOARD: x −220…220, y 110…330, z ≈ 1198): el centro del grupo en (x, altura y, z); 110 × 46 cm × k.
   Dos polaroids («ORIGINAL» y «COPIA») unidas por un hilo rojo y, entre las dos, un papelito: «?». o.a */
function fotosCorchoTN(x, y, z, k = 1, o = {}) { if (z - CAM.z < 30) return; const R = urPlanoSV(plCorchoPaintTN(), x, y, z, 110 * k, 46 * k, { sombra: false, a: o.a ?? 1 }); return R; }

/* =========================== LA CARGA =========================== */
LOAD_MO.push(['Plastificándolo todo…', () => { plTarjetaTN(); plPlastiPaintTN(); plPlantaPaintTN(); plCincoPaintTN(); plConformePaintTN(); plAvionPaintTN(); plFlorTN(); plEstantePaintTN(); plCajaPaintTN('R. LAGOS (ORIGINAL)'); plOrdenPaintTN(); plConsolaPaintTN(); plCorchoPaintTN(); plVentanaPaintTN({ x0: -860, x1: -660, y0: 110, y1: 250, z: 1000 }, 0); plCintasPaintTN(204, 145.4); }]);
