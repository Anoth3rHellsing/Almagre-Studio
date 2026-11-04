/* =====================================================================
   ¿SABÍAS QUE LOS PERIÓDICOS SE ESCRIBÍAN AL REVÉS? · el short de «De molde», compuesto en vertical (9:16)
   El gancho (el titular en espejo que se da la vuelta), Cícero en su imprenta, Fermín que compone su nombre al derecho y le sale
   NIMREF, la regla («Todo se compone al revés para que salga al derecho») y Pipa, que compone el título del episodio.
   ===================================================================== */
const kW = () => W / 562;   // en vertical la medida es el ancho
/* el componedor a la medida del ancho de la pantalla */
function compSH(t, a, txt, o = {}) { const n = txt.length, tw = (W * .9 / (n + .9)) / insK(); componedorMO(t, a, txt, { tw, y: o.y ?? .36, ...o }); }
/* el gancho: el titular en espejo que se da la vuelta como una página */
function ganchoSH(t) { const S = SH1, a = t - S.A, k = kW(); fill('rgb(244,238,220)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 160; i++) { ctx.fillStyle = `rgba(150,130,100,${hsh(i, 2) * .12})`; ctx.fillRect(hsh(i, 3) * W, hsh(i, 4) * H, 2 * k, 2 * k); }
  ctx.fillStyle = 'rgb(30,26,26)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${44 * k}px "Playfair Display", serif`; ctx.fillText('El Eco de Almagre', W / 2, H * .1); ctx.fillRect(W * .08, H * .135, W * .84, 3 * k);
  ctx.font = `${56 * k}px "Bebas Neue", sans-serif`; ['¿SABÍAS QUE LOS', 'PERIÓDICOS SE', 'ESCRIBÍAN…'].forEach((l, i) => ctx.fillText(l, W / 2, H * (.24 + i * .065)));
  /* AL REVÉS: empieza en espejo y se da la vuelta */ const flip = -Math.cos(clamp((a - 1.2) / .7) * PI); ctx.save(); ctx.translate(W / 2, H * .5); ctx.scale(flip, 1); ctx.fillStyle = 'rgb(190,40,36)'; ctx.font = `${120 * k}px "Bebas Neue", sans-serif`; ctx.fillText('AL REVÉS?', 0, 0); ctx.restore();
  pxPantallaMO('cicero', { happy: a > 1.8, wide: a < 1.8, mano: 'comp' }, W / 2, H * .9, H * .28 * sm(clamp(a / .5)));
  ctx.restore(); T0(); }
function imprentaSH(t, items, o = {}) { drawImprentaMO(t, { luz: 'dia', lamp: .6, forma: 1, pliegos: 9, chib: 1, press: o.press ?? 0, items }); }
const SH_POS = { cicero: [-40, 760], fermin: [150, 720], pipa: [300, 700] };
const vSH = (put_, t, id, f, o = {}) => vecIM(put_, t, id, f, SH_POS[id][0], SH_POS[id][1], o);
/* el plano a dos en vertical: los dos de pie delante de la prensa */
const camDosSH = () => cEnc(60, 740, 1.7, -110, 180, 430, -140), camCicSH = () => cuIM('cicero', SH_POS.cicero[0], SH_POS.cicero[1], .9, { d: 330 }), camFerSH = () => cuIM('fermin', SH_POS.fermin[0], SH_POS.fermin[1], 1.0, { d: 300 }), camPipSH = () => cuIM('pipa', SH_POS.pipa[0], SH_POS.pipa[1], 1.05, { d: 280 });
function sceneSH(t) { T_TP = t; SOL.on = 0;
  if (t < SH2.A) { ganchoSH(t); fadeTo('#000', 1 - seg(t, 0, .25)); return; }
  /* el componedor y el papel, a pantalla completa */
  const ins = win(t, SH3.hecho - .2, SH3.nimref + .4) || win(t, SH4.reves + 1.6, SH4.derecho + 1.4) || win(t, SH5.compone - .2, SH5.cartel);
  if (ins) {
    if (t < SH4.A) compSH(t, 1, 'FERMIN', { derecho: true, n: 1 + (t - SH3.hecho) / .3, print: seg(t, SH3.sale, SH3.sale + .5), ink: t > SH3.imprime });
    else if (t < SH5.A) compSH(t, 1, 'FERMIN', { n: 1 + (t - SH4.compone) / .35, print: seg(t, SH4.imprime + .8, SH4.imprime + 1.3), ink: t > SH4.imprime });
    else compSH(t, 1, 'DE MOLDE', { n: 1 + (t - SH5.compone) / .38, print: seg(t, SH5.imprime + .8, SH5.imprime + 1.3), ink: t > SH5.imprime });
    if (win(t, SH3.imprime, SH3.imprime + .4) || win(t, SH4.imprime, SH4.imprime + .4) || win(t, SH5.imprime, SH5.imprime + .4)) fadeTo('#fff', .35);
    return; }
  if (t > SH5.cartel) { cartelSH(t); return; }
  const S = t < SH3.A ? SH2 : t < SH4.A ? SH3 : t < SH5.A ? SH4 : SH5;
  camSet(planoTP(t, [[SH2.A, camDosSH], [SH2.quien + 1.2, camFerSH], [SH2.yo + 1.2, camDosSH], [SH3.nimref, camFerSH], [SH4.A, camCicSH], [SH4.soyyo - .2, camFerSH], [SH5.A, camPipSH]]));
  fill('#000');
  imprentaSH(t, put_ => {
    vSH(put_, t, 'cicero', { happy: true, mano: t < SH4.A ? null : 'comp' }, { flip: false });
    const salta = win(t, SH2.yo, SH2.yo + 1.2) || win(t, SH4.soyyo, SH4.END) ? Math.abs(Math.sin(t * 9)) * 30 : 0;
    vSH(put_, t, 'fermin', { happy: !win(t, SH3.nimref, SH4.soyyo), wide: win(t, SH3.nimref, SH4.soyyo) }, { flip: true, y: salta });
    vSH(put_, t, 'pipa', { happy: true }, { flip: true, y: win(t, SH5.pipa, SH5.compone) ? Math.abs(Math.sin(t * 8)) * 20 : 0 });
  });
  postFx(t, { tone: [255, 238, 214], vig: .45 }); }
/* el cartel final: el pliego con el título y la cola */
function cartelSH(t) { const a = t - SH5.cartel, k = kW(); fill('#16120e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const w = W * .86, h = H * .8, x = (W - w) / 2, y = H * .08 + (1 - sm(clamp(a / .8))) * H * .3;
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(x + 10 * k, y + 14 * k, w, h); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgb(30,26,26)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillText('ALMAGRE STUDIOS PRESENTA', W / 2, y + h * .06); ctx.fillRect(x + w * .08, y + h * .09, w * .84, 2 * k);
  ctx.font = `700 ${78 * k}px "Playfair Display", serif`; ctx.fillText('De molde', W / 2, y + h * .2);
  ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(160,40,36)'; ctx.fillText('EL NUEVO EPISODIO DE ALMAGRE', W / 2, y + h * .29);
  pxPantallaMO('cicero', { happy: true, mano: 'comp' }, W / 2, y + h * .72, h * .36);
  ctx.fillStyle = 'rgb(60,54,50)'; ctx.font = `italic ${24 * k}px "Playfair Display", serif`; ctx.fillText('Todo se compone al revés', W / 2, y + h * .8); ctx.fillText('para que salga al derecho.', W / 2, y + h * .845);
  ctx.fillRect(x + w * .08, y + h * .89, w * .84, 2 * k); ctx.font = `700 ${18 * k}px "Space Mono", monospace`; ctx.fillText('YA EN EL CANAL', W / 2, y + h * .935); ctx.restore(); T0(); }
