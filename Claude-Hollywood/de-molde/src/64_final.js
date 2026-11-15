/* =====================================================================
   DE MOLDE · EL CIERRE: EL PRIMER EJEMPLAR, LO AGRIDULCE, LA JUNTA Y EL CARTEL
   ===================================================================== */
LOAD_MO.push(['Sacando brillo a la Junta…', () => juntaAPPaint()]);
/* el periódico abierto en manos de Anselmo (en el mundo: un pliego claro delante de él) */
function periodicoManosMO(id, f, x, z, o = {}) { const C = coronaTP(id, f, x, 0, z, o), c = C.cell, w = Math.min(C.w * c * 1.1, 34 * c), h = Math.min(C.h * c * .4, 22 * c), px = C.x - w / 2 + (o.flip ? -1 : 1) * C.w * c * .25, py = C.y + C.h * c * .45;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(px, py, w, h); ctx.fillStyle = 'rgb(40,36,34)'; ctx.fillRect(px + w * .1, py + h * .08, w * .8, c * 1.4); ctx.fillStyle = 'rgb(110,104,96)'; for (let y = py + h * .3; y < py + h * .9; y += c * 1.6) { ctx.fillRect(px + w * .08, y, w * .38, c * .6); ctx.fillRect(px + w * .54, y, w * .38, c * .6); }
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px + w / 2 - c * .3, py, c * .6, h); ctx.restore(); T0(); }
function sceneCierreMO(t) { T_TP = t; SOL.on = 0; const S = QCIE, IMPX = -40, llega = seg(t, S.A + .4, S.primero - .2);
  const wide = cEnc(-100, 1300, 1.1, -120, 60, 250, -130), dos = cEnc(80, 1290, 1.9, -90, 60, 760, -120), ans = cuTP('anselmo', 180, 1280, 1.0, { d: 300 }), cic = cuTP('cicero', IMPX, 1300, 1.0, { d: 320 }), pros = cuTP('prospero', 420, 1240, .85, { d: 360 });
  const monedas = win(t, S.junta - .2, S.bienvenido - .3);
  camSet(planoTP(t, [[S.A, wide], [S.primero, dos], [S.lee, ans], [S.leido + 2.2, cic], [S.bienvenido, pros], [S.bienvenido + 3.0, wide]]));
  fill('#000');
  drawCalleMO(t, { lugar: 'molde', items: put_ => {
    vecTP(put_, t, 'cicero', { happy: t < S.seis || t > S.seis + 1.2, mano: win(t, S.paga, S.junta) ? 'moneda' : null }, IMPX, 1300, {});
    const ax = lerp(1400, 180, sm(llega)), fA = { happy: true, ...(llega > 0 && llega < 1 ? andarTP(t) : {}) }; vecTP(put_, t, 'anselmo', fA, ax, 1280, { flip: true, after: t > S.paga + .6 ? () => periodicoManosMO('anselmo', fA, ax, 1280, { flip: true }) : null });
    const px = lerp(-1400, 420, seg(t, S.leido, S.bienvenido - .2)); vecTP(put_, t, 'prospero', { sash: true, happy: true }, px, 1240, { flip: px > IMPX });
    /* la cola del primer día: vecinos con su moneda */ for (const [id, x, i] of [['carmen', 700, 0], ['mateo', 860, 1], ['ines', 1000, 2], ['nora', 1140, 3]]) vecTP(put_, t, id, { happy: true }, x + 40 * (1 - seg(t, S.A + i * .4, S.A + 2 + i * .4)) * 10, 1270 + (i % 2) * 30, { flip: true });
    /* la pila del primer número en la mesita de la puerta */ put_(1340, () => { box3({ x0: IMPX - 320, x1: IMPX - 200, y0: -70, y1: 0, z0: 1330, z1: 1400 }, { front: [120, 82, 50], top: [150, 104, 64] }); for (let k = 0; k < 6; k++) box3({ x0: IMPX - 304, x1: IMPX - 216, y0: -78 - k * 3, y1: -70 - k * 3, z0: 1340, z1: 1390 }, { front: [236, 230, 214], top: [246, 240, 226] }); });
  } });
  postFx(t, { tone: [255, 236, 210], vig: .4 });
  monedasMO(t, pulsoTP(t, S.junta - .2, S.bienvenido - .3, .3, .3), 6, { cae: seg(t, S.junta + .2, S.junta + .7), rotulo: t > S.seis ? '5 + 1' : '' });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- lo agridulce: de noche, solo, compone una línea para sus hijos y la deshace letra a letra ---------- */
/* el móvil sobre el mármol, con la pantalla apagada (no suena) */
function movilMesaMO(t, a) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const g = ctx.createRadialGradient(W * .4, H * .2, 0, W * .5, H * .5, W * .8); g.addColorStop(0, 'rgb(170,160,150)'); g.addColorStop(1, 'rgb(40,36,40)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { ctx.strokeStyle = 'rgba(100,96,96,.35)'; ctx.lineWidth = 2 * k; ctx.beginPath(); const y = hsh(i, 4) * H; ctx.moveTo(0, y); ctx.bezierCurveTo(W * .3, y + 40 * k, W * .6, y - 50 * k, W, y + 20 * k); ctx.stroke(); }
  ctx.translate(W * .5, H * .52); ctx.rotate(.18); const w = 300 * k, h = 560 * k; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 34 * k); ctx.fill();
  ctx.fillStyle = 'rgb(12,12,16)'; ctx.fillRect(-w / 2 + 16 * k, -h / 2 + 46 * k, w - 32 * k, h - 100 * k); ctx.fillStyle = 'rgba(255,220,170,.12)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 16 * k, -h / 2 + 46 * k); ctx.lineTo(w * .1, -h / 2 + 46 * k); ctx.lineTo(-w / 2 + 16 * k, h * .1); ctx.fill();
  ctx.restore(); T0(); }
function sceneAgridulceMO(t) { T_TP = t; SOL.on = 0; const S = QAGR, toc = t > S.toc;
  const wide = cEnc(0, 900, .62, -170, 30, -300, -190), cic = cuIM('cicero', -270, 640, .9, { d: 330 }), fin = cEnc(0, 1100, .5, -200, 30, -500, -200);
  const L = 'PARA TITULAR Y PORTADA', comp = win(t, S.compone, S.mira) || win(t, S.distribuye, S.movil);
  camSet(planoTP(t, [[S.A, wide], [S.mira, cic], [S.toc, wide]]));
  fill('#000');
  drawImprentaMO(t, { luz: 'noche', lamp: 1, velas: 0, forma: 1, pliegos: 14, fx: () => { if (!toc) return; /* las sombras de los vecinos y su farol, detrás del cristal de la puerta */ const Z = IM.Z1 + 30, p = PJ(-60, -110, Z), s = PS(Z); LGT(p[0], p[1], 240 * s, '255,190,110', .7); for (const [dx, h] of [[-110, 150], [-40, 120], [30, 160]]) { const a = PJ(dx - 22, -h, Z), b = PJ(dx + 22, 0, Z); ctx.fillStyle = 'rgba(20,16,24,.75)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } }, items: put_ => vecIM(put_, t, 'cicero', { sad: t > S.mira - .4 && !toc, wide: toc, mano: !toc ? 'comp' : null, blink: win(t, S.mira + 2.0, S.mira + 2.3) }, -270, 640, { flip: false, after: () => { if (win(t, S.mira + 1.2, S.distribuye + 3)) lagrimaTP('cicero', { sad: true, mano: 'comp' }, -270, 0, 640, t, { side: -1, k: IMK, ex: .24, ey: .3 }); } }) });
  postFx(t, { tone: [220, 210, 240], vig: .65 });
  if (comp) { const n = t < S.mira ? 1 + (t - S.compone) / .18 : L.length - (t - S.distribuye) / .38; componedorMO(t, pulsoTP(t, t < S.mira ? S.compone : S.distribuye, t < S.mira ? S.mira : S.movil, .3, .3), L, { n: Math.max(0, n), tw: 80, velas: true }); }
  movilMesaMO(t, pulsoTP(t, S.movil, S.toc, .3, .3));
  fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); if (t > S.END - 1.2) fadeTo('#000', seg(t, S.END - 1.2, S.END)); }
/* ---------- la Junta: tienen la imprenta de Villapliego, tapada en un rincón ---------- */
function sceneJuntaMO(t) { T_TP = t; const S = QJUN; camSet(camKeys(t, [[S.A, cEnc(0, 600, 1.4, -150, 40, -80, -170)], [S.END, cEnc(0, 600, 1.75, -150, 40, 40, -170)]])); fill('#000');
  drawJuntaAP(t, { lamp: 1, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false });
    /* la prensa de Cícero, tapada con una lona gris, en el rincón */ put_(700, () => { box3({ x0: 420, x1: 640, y0: -170, y1: 0, z0: 660, z1: 760 }, { front: [120, 124, 132], top: [150, 154, 162], left: [96, 100, 108] }); const p = PJ(530, -100, 659), s = PS(660); ctx.fillStyle = 'rgb(236,230,214)'; ctx.fillRect(p[0] - 30 * s, p[1] - 10 * s, 60 * s, 20 * s); ctx.fillStyle = 'rgb(40,40,40)'; ctx.font = `700 ${Math.max(3, 9 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('LOTE 47', p[0], p[1] + 3 * s); }); } });
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- el cartel final: un pliego impreso ---------- */
function sceneCartelMO(t) { T_TP = t; const S = QCAR, a = t - S.A, k = insK(); fill('#16120e');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const w = H * .9 * .72, h = H * .9, x = W / 2 - w / 2, y = H * .05 + (1 - sm(clamp(a / 1.4))) * H * .4; ctx.globalAlpha = clamp(a / .8);
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(x + 14 * k, y + 18 * k, w, h); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgb(30,26,26)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${22 * k}px "Space Mono", monospace`; ctx.fillText('ALMAGRE STUDIOS PRESENTA', W / 2, y + h * .07); ctx.fillRect(x + w * .1, y + h * .1, w * .8, 2 * k);
  ctx.font = `700 ${h * .13}px "Playfair Display", Georgia, serif`; ctx.fillText('De molde', W / 2, y + h * .22);
  pxPantallaMO('cicero', { happy: true, mano: 'comp' }, W / 2, y + h * .72, h * .4);
  ctx.font = `italic ${h * .032}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(60,54,50)'; ctx.fillText('Todo se compone al revés', W / 2, y + h * .79); ctx.fillText('para que salga al derecho.', W / 2, y + h * .83);
  ctx.fillRect(x + w * .1, y + h * .88, w * .8, 2 * k); ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillText('EL ECO DE ALMAGRE SALE CADA MAÑANA', W / 2, y + h * .92); ctx.fillText('CALLE DE MOLDE, 1 · 1 MONEDA', W / 2, y + h * .955);
  ctx.restore(); T0(); if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
