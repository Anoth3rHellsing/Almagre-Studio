/* =====================================================================
   DESDE REJILLA CON AMOR · EPÍLOGO (Lina se muda a Almagre; el avión de los becarios) Y CRÉDITOS
   ===================================================================== */
const EP = { A: 410.0, LINA: [410.6, 414.0], AV: [419.0, 422.2], NOTA: [423.0, 428.4], ROSA: [428.4, 429.6], CARD: 432.6, END: 438.0 };
const CRD = { A: 438.0, END: 452.0 };
/* la nota de los becarios (inserto): «Desde Rejilla, con amor» con caritas */
function notaBecarios(t, t0, t1) {
  insFondo([60, 80, 90]); const k = insK(), u = t - t0, w = 820 * k, h = 560 * k, rot = -.025;
  insPapel(W / 2 - w / 2, H / 2 - h / 2, w, h, rot, [250, 250, 246]);
  insLetra([['Desde Rejilla,', -330, -170, 56], ['con amor.', -230, -100, 56]], clamp(u / 1.4), rot, W / 2, H / 2, 'rgb(60,60,70)', '700 %px "Caveat", cursive');
  insLetra([['Los becarios (todos)', -100, 150, 40]], clamp((u - 1.6) / 1), rot, W / 2, H / 2, 'rgb(200,70,120)', '700 %px "Caveat", cursive');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.lineWidth = 3.5 * k; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { if (u < 2.4 + i * .18) continue; const x = (-330 + (i % 6) * 120) * k, y = (20 + Math.floor(i / 6) * 70 + (i % 2) * 8) * k, r = 22 * k; ctx.strokeStyle = cssc(FOLIO_COL[1 + i % 6]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle; ctx.fillRect(x - 9 * k, y - 7 * k, 4 * k, 4 * k); ctx.fillRect(x + 5 * k, y - 7 * k, 4 * k, 4 * k); ctx.beginPath(); ctx.arc(x, y + 2 * k, 11 * k, .2, PI - .2); ctx.stroke(); }
  ctx.restore(); T0();
  fadeTo('#000', 1 - seg(t, t0, t0 + .25)); if (t > t1 - .3) fadeTo('#000', seg(t, t1 - .3, t1));
}
function sceneEpilogo(t) {
  if (t >= EP.NOTA[0] && t < EP.NOTA[1]) return notaBecarios(t, ...EP.NOTA);
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, lu = seg(t, ...EP.LINA), au = seg(t, ...EP.AV), ru = seg(t, ...EP.ROSA);
  const wide = ctEnc(-80, 900, 1.8, -90, 40, 0, 250), duo = ctEnc(-100, 900, 3.2, -60, 40, 0, 450), duck = ctEnc(0, 1000, 5.0, -40, 40, 0, 650);
  SOL.on = 1; camSet(t < EP.LINA[1] ? camKeys(t, [[EP.A, push(wide, .96)], [EP.LINA[1], wide]]) : t < EP.AV[0] ? duo : t < EP.NOTA[0] ? duck : t < EP.CARD ? duo : camKeys(t, [[EP.CARD, duo], [EP.END, push(wide, .95)]]));
  drawPlaza(t, { ren: 1, water: 1, hour: 9.6, flag: true,
    items: put_ => {
      actor(put_, 'ramiro', { ...(t > EP.ROSA[1] + 1.4 ? { spy: true, shades: true } : {}), blink: t < 414.4, quack: win(t, 418.0, 418.6) || win(t, 431.0, 431.6), happy: win(t, 418.0, 421.0), wide: win(t, 422.0, 423.0) }, 0, FUENTE_Y + Math.sin(t * 2) * 2, 1000, { shadow: false });
      actor(put_, 'lina', { ...(lu > 0 && lu < 1 ? walk(t, .25) : {}), happy: true, talk: talk(414.6, 417.6), blink: blinkAt(t, 47) }, lerp(-900, -230, lu), 0, 760, { flip: false, after: () => ssMaleta(lerp(-900, -230, lu) - 26, 2, 759) });
      if (t > EP.ROSA[0]) actor(put_, 'rosa', { happy: true, talk: talk(429.0, 430.8), blink: blinkAt(t, 7) }, lerp(-1200, -380, sm(ru)), 0, 820, { flip: false });
      if (au > 0 && au < 1) put_(900, () => { const [x, y, z, r] = avionVuelo(au, [900, 300, 640], [0, FUENTE_Y + 38, 990]); avionPapel(x, y, z, r, [248, 248, 244]); });
      if (t > EP.AV[1] && t < EP.NOTA[0]) put_(999, () => avionPapel(4, FUENTE_Y + 38, 999, -.3, [248, 248, 244]));
    } });
  postFx(t, { tone: [255, 250, 240], vig: .4 });
  if (t > EP.CARD) { const k = insK(), a = clamp((t - EP.CARD) / .8); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,14,18,${.6 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    insText('RAMIRO LAGOS VOLVERÁ EN', W / 2, H * .42, 40 * k, '"Bebas Neue", sans-serif', 'rgb(232,226,200)', { a });
    insText('«AL SERVICIO SECRETO DEL ESTANQUE»', W / 2, H * .53, 64 * k, '"Bebas Neue", sans-serif', 'rgb(250,214,128)', { a: clamp((t - EP.CARD - .6) / .8) }); }
  fadeTo('#000', 1 - seg(t, EP.A, EP.A + .6));
}
const CREDITOS = [['DESDE REJILLA CON AMOR', ''], ['Ramiro Lagos', 'agente de A.G.U.A.'], ['Madame Dúplex', 'a doble cara'], ['Lina', 'becaria 47, con amor'], ['Ramiro Copia', '«Cuec»'], ['Rosa Mijares', 'la jefa'], ['La Tetera', 'los artilugios'],
  ['La Junta de Sinergia', '(en sombra)'], ['Los becarios', 'ahora sonríen'], ['', 'Ninguna fotocopiadora fue atascada para siempre'], ['', 'Hecho solo con código: Canvas 2D y WebAudio'], ['Claude Hollywood', 'Almagre']];
function sceneCreditos(t) {
  const u = t - CRD.A, k = insK();
  fill('#0c0e12'); folios(t, CRD.A - 6, { n: 60, col: true, dur: 30, spread: 20, a: .5 });
  const sp = 170 * k, y0 = Math.max(H + 20 * k - u * sp, H * .42 - (CREDITOS.length - 1) * 104 * k);
  CREDITOS.forEach(([a, b], i) => { const y = y0 + i * 104 * k; if (y < -100 * k || y > H + 100 * k) return; if (i === 0) insText(a, W / 2, y, 80 * k, '"Bebas Neue", sans-serif', 'rgb(246,120,170)', { glow: 'rgba(0,0,0,.8)' }); else { insText(a, W / 2, y, 40 * k, '"Josefin Sans", sans-serif', 'rgb(250,246,236)', { w: 700, glow: 'rgba(0,0,0,.8)' }); if (b) insText(b, W / 2, y + 40 * k, 30 * k, '"Caveat", cursive', 'rgb(250,214,160)', { w: 700, glow: 'rgba(0,0,0,.8)' }); } });
  fadeTo('#000', 1 - seg(t, CRD.A, CRD.A + .6));
}
