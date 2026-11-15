/* =====================================================================
   ¡CORTEN! · EL CINE DEL PRINCIPIO: acaba la trilogía y Próspero anuncia el Festival de Cortos; Pipa se sube a la butaca;
   un becario apunta a Sinergia. Y los títulos: la claqueta.
   ===================================================================== */
/* la platea vista desde el escenario, con el público de siempre; o.skip = ids que no se sientan (se dibujan aparte), o.cheer, o.col */
function plateaCT(t, cam, f, o = {}) {
  SOL.on = 0; camSet(cam); fill('#000'); const skip = o.skip || [];
  drawPlatea(t, { house: o.house ?? 1, stage: o.stage ?? .4, stageCol: o.col || [220, 230, 255], cheer: o.cheer ?? 0, audience: CI_PUB.filter(([id]) => !skip.includes(id)).map(([id, r, x]) => [id, r, x, { blink: blinkAt(t, x * .01 + r), ...(f(id) || {}) }]),
    items: put_ => { if (!o.noPop) put_(292, () => palomitas(206, 30, 288, 1)); if (o.items) o.items(put_); } });
}
/* dónde se sienta cada uno en la primera fila (para dibujarlo aparte): x de CI_PUB, z de la fila */
const seatOf = id => { const r = CI_PUB.find(a => a[0] === id); return r ? [r[2], TP.ROWS[r[1]] - 8] : [0, 300]; };
/* Próspero en el escenario (y 110, z 1560), entra por la derecha */
function prosperoStage(put_, t, t0, f = {}, x1 = 300) { const u = seg(t, t0, t0 + 1.6); actor(put_, 'prospero', { happy: true, sash: true, blink: blinkAt(t, 3), ...(u > 0 && u < 1 ? walk(t, .2) : {}), ...f }, lerp(1100, x1, sm(u)), 110, 1560, { flip: true, h: 120 }); }
/* =========================== EL CINE: EL ANUNCIO DEL FESTIVAL =========================== */
const CI = { A: 0, PLATEA: 11.4, BEC: 21.0, PIPA: 27.0, END: 32.0 };
function sceneCineCT(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 6) % 2 === 0;
  if (t >= CI.PLATEA && t < CI.BEC || t >= CI.PIPA) { const [px, pz] = seatOf('pipa'), up = seg(t, 11.6, 12.2), stand = t < CI.BEC ? up : 1, last = t >= CI.PIPA;
    const cam = last ? camKeys(t, [[CI.PIPA, ctEnc(px, pz, 3.0, -90, 50, 0, -120)], [CI.END, ctEnc(px, pz, 3.6, -90, 50, 0, -60)]]) : ctEnc(230, 560, 2.2, -60, 40, 0, -200);
    plateaCT(t, cam, id => ({ happy: id !== 'bruno', talk: (id === 'tito' && talk(14.4, 16.2)) || (id === 'bruno' && talk(18.6, 20.6)), wide: id === 'tito' && win(t, 12, 14.4), blink: id === 'bruno' ? true : undefined, quack: id === 'ramiro' && win(t, 12.2, 12.8) }), { skip: ['pipa'],
      items: put_ => actorX(put_, 'pipa', { happy: true, wide: win(t, 11.6, 12.4), talk: talk(12.4, 14.2) || talk(16.4, 18.2) || talk(27.4, 30.6), blink: blinkAt(t, 9) }, px, 42 + 40 * stand + hop(seg(t, 11.6, 12.0), 30), pz, { flip: true, shadow: false, h: 64 }) });
    return postFx(t, { tone: [255, 244, 232], vig: .5 }); }
  SOL.on = 0; const bec = t >= CI.BEC, cam = bec ? camKeys(t, [[CI.BEC, ctEnc(-200, 1560, 1.5, -220, 70, 0, 900)], [CI.PIPA, ctEnc(-150, 1560, 1.6, -220, 70, 0, 900)]]) : t < 4.2 ? camKeys(t, [[0, push(frz(0, 1700, .62, -500, 40), .96)], [4.2, frz(0, 1700, .62, -500, 40)]]) : camKeys(t, [[4.2, ctEnc(300, 1560, 2.4, -185, 60, 0, 1000)], [CI.PLATEA, ctEnc(300, 1560, 2.9, -180, 50, 0, 1100)]]);
  camSet(cam); fill('#000');
  drawTeatro(t, { curtain: 1, house: 1, wash: { col: [255, 236, 210], k: .7 }, screen: 'off', audience: true, applause: t < 2 ? 1.1 - t * .5 : 0,
    items: put_ => { cinePantalla(t, scrTexto([['Fin', .16], ['El Juramento Roto', .07]]), .5);
      prosperoStage(put_, t, -1.4, { talk: talk(4.6, 6.6) || talk(7.0, 9.4) || talk(9.8, 11.4) || talk(24.4, 26.4), wide: win(t, 23, 24.4) });
      if (bec) { const u = seg(t, CI.BEC, CI.BEC + 1.4); actor(put_, 'becario', { ...(u < 1 ? walk(t, .25) : {}), talk: talk(21.8, 23.8), blink: blinkAt(t, 2) }, lerp(-1300, -620, sm(u)), 110, 1600, { h: 90 });
        put_(1598, () => { const p = PJ(lerp(-1300, -620, sm(u)) + 26, -150, 1598), s = PS(1598); ctx.fillStyle = 'rgb(120,120,126)'; ctx.fillRect(p[0] - 8 * s, p[1] - 12 * s, 16 * s, 22 * s); ctx.fillStyle = 'rgb(240,240,236)'; ctx.fillRect(p[0] - 6 * s, p[1] - 9 * s, 12 * s, 17 * s); }); } } });
  postFx(t, { tone: [255, 244, 232], vig: .5 });
}
/* =========================== LOS TÍTULOS: LA CLAQUETA =========================== */
const TI = { A: 32.0, CLAP: 34.0, END: 40.0 };
function sceneTitulos(t) {
  const k = H / 1000, u = t - TI.A, inA = sm(clamp(u / .8)), clap = t < TI.CLAP - .5 ? 1 : t < TI.CLAP ? 1 - (t - (TI.CLAP - .5)) / .5 * 0 : 0, shake = Math.max(0, 1 - (t - TI.CLAP) * 6) * (t > TI.CLAP ? 1 : 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * .7); g.addColorStop(0, 'rgb(46,40,52)'); g.addColorStop(1, 'rgb(12,10,14)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  const w = 760 * k, cx = W / 2 + (Math.random() * 0) + shake * 8 * k * Math.sin(t * 90), cy = lerp(H * 1.3, H * .54, inA);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctClaquetaPx(cx, cy, w, t < TI.CLAP ? lerp(1, 0, seg(t, TI.CLAP - .14, TI.CLAP)) : 0, [], -.03 + .03 * inA);
  /* lo escrito con tiza en la pizarra */
  ctx.translate(cx, cy); ctx.rotate(-.03 + .03 * inA); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(246,244,236,.95)';
  ctx.font = `700 ${Math.round(150 * k)}px "Caveat", cursive`; ctx.fillText('¡Corten!', 0, -20 * k);
  ctx.font = `700 ${Math.round(40 * k)}px "Caveat", cursive`; ctx.fillText('ESCENA 1   ·   TOMA 1', 0, 120 * k); ctx.font = `600 ${Math.round(32 * k)}px "Caveat", cursive`; ctx.fillStyle = 'rgba(246,244,236,.75)'; ctx.fillText('dirección: Pipa Copete   ·   cámara: Tito Mimbre', 0, 172 * k);
  ctx.restore(); T0();
  if (t > TI.CLAP && t < TI.CLAP + .12) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  fadeTo('#000', 1 - seg(t, TI.A, TI.A + .4)); fadeTo('#000', seg(t, TI.END - .6, TI.END));
}
