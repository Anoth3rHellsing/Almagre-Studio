/* =====================================================================
   ¿CÓMO SABER SI UN PERIÓDICO ES FALSO? · el short de «Gotea otro día», compuesto en vertical (9:16)
   El gancho (dos Ecos iguales, uno encima del otro: ¿cuál es el falso?), Pipa pregunta, Cícero le enseña a mirar las letras,
   la lupa encuentra la g con el rabito roto, la regla, y el cartel del episodio.
   ===================================================================== */
const kV = () => W / 562;
/* los dos Ecos, uno encima del otro (arriba el de verdad, abajo el falso), y la lupa (u: 0 fuera … 1 sobre la g del falso) */
function dosEcosSG(t, a, u = 0, o = {}) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(120,82,50)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const k = insK(), w = W * .8 / k, h = H * .4 / k;
  ecoGO(t, a, { x: .5, y: .28, rot: -.02, w, h, fondo: false, titular: 'ALMAGRE SE ENCIENDE|SOLA', sub: 'Compuesto a mano.', texto: ['La luz llegó a las siete.', 'Los vecinos aplaudieron', 'en la plaza. Gracias a todos.'] });
  ecoGO(t, a, { x: .5, y: .72, rot: .02, w, h, fondo: false, falso: true, texto: ['Los ingenieros dicen que gotea', 'y que el agua sigue llegando.', 'No se fíen de la radio.'] });
  if (o.etiquetas) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * o.etiquetas; ctx.font = `${44 * kV()}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; for (const [y, txt, col] of [[.075, 'EL DE VERDAD', 'rgb(110,220,140)'], [.52, 'EL FALSO', 'rgb(255,110,110)']]) { ctx.lineWidth = 6 * kV(); ctx.strokeStyle = 'rgb(30,20,20)'; ctx.strokeText(txt, W / 2, H * y); ctx.fillStyle = col; ctx.fillText(txt, W / 2, H * y); } ctx.restore(); T0(); }
  if (u > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const R = W * .24, lx = lerp(W * .9, W * .58, sm(u)), ly = lerp(H * 1.05, H * .8, sm(u));
    ctx.fillStyle = 'rgb(252,252,250)'; ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.fill(); if (u > .6) gGrandeGO(lx, ly - R * .1, R * 1.3, { mellada: true, papel: 'rgb(252,252,250)', col: 'rgb(84,86,94)' });
    if (u > .85) { ctx.strokeStyle = 'rgb(220,40,40)'; ctx.lineWidth = 6 * kV(); ctx.beginPath(); ctx.arc(lx + R * .15, ly + R * .32, R * .22, 0, TAU); ctx.stroke(); }
    ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = 16 * kV(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.stroke(); ctx.lineWidth = 28 * kV(); ctx.beginPath(); ctx.moveTo(lx + R * .72, ly + R * .72); ctx.lineTo(lx + R * 1.4, ly + R * 1.4); ctx.stroke(); ctx.restore(); T0(); } }
/* las dos g, una encima de la otra */
function dosGSG(t, a) { if (a < .01) return; const k = kV(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(214,206,190)'; ctx.fillRect(0, 0, W, H);
  for (const [cy, mel, lab, col] of [[.27, false, 'NUESTRA g', 'rgb(40,120,70)'], [.66, true, 'LA g DE SINERGIA', 'rgb(190,40,40)']]) { gGrandeGO(W / 2, H * cy, W * .46, { mellada: mel, papel: 'rgb(214,206,190)' }); ctx.fillStyle = col; ctx.font = `${46 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText(lab, W / 2, H * (cy + .2));
    if (mel) { ctx.strokeStyle = 'rgb(210,40,40)'; ctx.lineWidth = 7 * k; ctx.beginPath(); ctx.arc(W / 2 + W * .06, H * cy + W * .1, W * .09, 0, TAU); ctx.stroke(); } }
  ctx.restore(); T0(); }
const SG_POS = { cicero: [-40, 760], pipa: [140, 720] };
function sceneSG(t) { T_TP = t; SOL.on = 0;
  if (t < SG2.A) { dosEcosSG(t, 1, 0); const a = t - SG1.A, k = kV(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, H * .42, W, H * .16); ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 8 * k; ctx.strokeStyle = 'rgb(20,16,16)';
    const sc = 1 + Math.max(0, .3 - a) * 1.5; ctx.translate(W / 2, H * .5); ctx.scale(sc, sc); ctx.strokeText('¿CUÁL ES EL FALSO?', 0, 0); ctx.fillStyle = 'rgb(255,226,120)'; ctx.fillText('¿CUÁL ES EL FALSO?', 0, 0); ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, 0, .2)); return; }
  if (win(t, SG3.A, SG4.A)) { dosEcosSG(t, 1, seg(t, SG3.lupa + .2, SG3.lupa + 2.2), { etiquetas: seg(t, SG3.aqui, SG3.aqui + .4) }); return; }
  if (win(t, SG4.si - .2, SG4.todas)) { dosGSG(t, 1); return; }
  if (t > SG5.A) { cartelSG(t); return; }
  camSet(planoTP(t, [[SG2.A, () => cEnc(60, 740, 1.7, -110, 180, 430, -140)], [SG2.letras, () => cuIM('cicero', SG_POS.cicero[0], SG_POS.cicero[1], .9, { d: 330 })], [SG4.todas, () => cuIM('pipa', SG_POS.pipa[0], SG_POS.pipa[1], 1.05, { d: 280 })]]));
  fill('#000');
  drawImprentaMO(t, { luz: 'dia', lamp: .6, forma: 1, pliegos: 9, chib: 1, items: put_ => { vecIM(put_, t, 'cicero', { happy: t > SG2.huella, mano: 'comp' }, ...SG_POS.cicero, {});
    vecIM(put_, t, 'pipa', { happy: true, wide: t < SG2.letras }, ...SG_POS.pipa, { flip: true, y: t > SG4.todas ? Math.abs(Math.sin(t * 8)) * 20 : 0 }); } });
  postFx(t, { tone: [255, 238, 214], vig: .45 }); }
function cartelSG(t) { const a = t - SG5.cartel, k = kV(); fill('#0c0e14'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a / .6); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgb(200,230,255)'; ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.fillText('GOTEA', W / 2, H * .18); ctx.fillText('OTRO DÍA', W / 2, H * .28);
  ctx.fillStyle = 'rgb(255,220,150)'; ctx.font = `600 ${34 * k}px "Caveat", cursive`; ctx.fillText('una de Ramiro Lagos', W / 2, H * .36);
  pxPantallaMO('ramiro', { spy: true, feet: true, happy: true }, W * .36, H * .72, H * .2); pxPantallaMO('cicero', { happy: true, mano: 'comp' }, W * .66, H * .72, H * .24); pxPantallaMO('gota', { wide: true }, W * .5, H * .54, H * .08);
  ctx.fillStyle = 'rgb(240,240,250)'; ctx.font = `${34 * k}px "Bebas Neue", sans-serif`; ctx.fillText('EL NUEVO EPISODIO DE ALMAGRE', W / 2, H * .82); ctx.font = `700 ${20 * k}px "Space Mono", monospace`; ctx.fillText('YA EN EL CANAL', W / 2, H * .87); ctx.restore(); T0(); }
