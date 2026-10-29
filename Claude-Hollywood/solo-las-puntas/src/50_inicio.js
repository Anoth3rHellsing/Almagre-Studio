/* =====================================================================
   SOLO LAS PUNTAS · EL PRÓLOGO (la peluquería de noche), LOS TÍTULOS, EL CUARTEL DE A.G.U.A. Y EL VIAJE
   ===================================================================== */
const NKP = { A: 0, SPIN: [3.4, 4.4], L1: 5.0, L2: 8.6, RULO: [10.6, 11.6], AIRE: 11.8, OPEN: [12.4, 13.0], FOG: 13.0, FRIZZ: 14.0, CIERRA: 14.4, CLOSE: [16.2, 16.8], PEINA: 17.2, EJEM: 17.6,
  MACH: 19.0, ON: [20.0, 21.0], ALASKA: 22.6, RISA: 25.6, END: 30.0 };
const NKT = { A: 30.0, B: 33.0, C: 36.0, D: 39.0, END: 42.0 };
const NKC = { A: 42.0, PROB: 43.4, FICHA: 46.8, EXCTO: 47.4, PELU: 50.4, VEZ: 52.6, MARTES: 54.0, MAPA: 56.6, MUCHO: 62.0, VUELE: 64.4, PELO: 67.2, PATO: 70.0, END: 74.0 };
const NKV = { A: 74.0, END: 84.0 };
const RAM = { spy: true, feet: true };
/* ¿está hablando? (mientras se escribe su frase): para mover la boca */
function npHabla(who, t) { if (typeof DLG === 'undefined') return false; if (typeof NK_TNOW === 'number') t = NK_TNOW; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
/* Don Nack sentado en su silla, de cara o de espaldas (spin: 0 de cara · π de espaldas) */
function nackSilla(put_, t, f, spin, o = {}) { const { x, z } = NPL.CHAIR, back = Math.cos(spin) < 0;
  put_(z, () => { if (back) { pxDraw('nack', f, x, 40, z + 4); npSilla(t, x, z, { spin }); } else npSilla(t, x, z, { spin, strap: o.strap, after: () => { pxDraw('nack', f, x, 40, z - 4); posMark('nack', x, 40, z, 110); } }); }); }
/* =========================== EL PRÓLOGO =========================== */
function scenePrologoN(t) {
  const spin = PI * (1 - sm(seg(t, ...NKP.SPIN))), open = sm(seg(t, ...NKP.OPEN)) * (1 - sm(seg(t, ...NKP.CLOSE))), frizz = t > NKP.FRIZZ && t < NKP.PEINA ? 1 : 0, on = sm(seg(t, ...NKP.ON));
  const nf = { blink: blinkAt(t, 5), talk: npHabla('nack', t), angry: win(t, NKP.FRIZZ, NKP.PEINA), wide: win(t, NKP.FRIZZ - .2, NKP.CIERRA), happy: win(t, NKP.RISA, NKP.END), laugh: t > NKP.RISA && Math.floor(t * 6) % 2 === 0, frizz, arms: win(t, NKP.MACH, NKP.ALASKA + 2) ? 'up' : win(t, NKP.FRIZZ, NKP.CLOSE[0]) ? 'point' : undefined, open: t > NKP.RISA ? .3 + .6 * Math.abs(Math.sin(t * 9)) : .25 };
  /* el Rulo azul va a la ventana, la abre y la cierra; el rosa, junto a la máquina */
  const ru = seg(t, ...NKP.RULO), rx = lerp(-200, -300, ru), rz = lerp(760, 940, ru);
  const wide = cEnc(-140, 760, 1.25, -190, 50, 0, -160), close = cEnc(-120, 640, 3.4, -100, 70, 0, -110), win_ = cEnc(-330, 940, 1.9, -190, 60, 0, -170), mach = cEnc(440, 560, 1.4, -250, 40, 0, -210);
  camSet(t < NKP.L1 - .2 ? camKeys(t, [[0, push(wide, .92)], [NKP.L1 - .2, wide]]) : t < NKP.RULO[0] ? close : t < NKP.FOG + .6 ? win_ : t < NKP.CLOSE[0] ? close : t < NKP.MACH ? win_ : t < NKP.ALASKA ? mach : t < NKP.RISA ? cEnc(340, 900, 1.8, -250, 30, 0, -220) : wide);
  drawPelu(t, { luz: 'noche', open, niebla: seg(t, NKP.FOG - .6, NKP.FOG + 1) * (1 - seg(t, ...NKP.CLOSE)),
    screen: (g, w, h, tt) => npMapa(g, 0, 0, w, h, tt, { prog: t > NKP.ALASKA ? .12 * sm(seg(t, NKP.ALASKA, NKP.ALASKA + 2)) : 0, style: 'nack', pulse: t > NKP.ALASKA }),
    items: put_ => {
      nackSilla(put_, t, nf, spin);
      put_(NPL.MACH.z, () => npPermanente(t, NPL.MACH.x, NPL.MACH.z, { on, lever: on }));
      actor(put_, 'rulo', { tint: 'azul', blink: blinkAt(t, 2), wide: win(t, NKP.FRIZZ, NKP.CLOSE[1]), talk: npHabla('rulo', t), happy: t > NKP.RISA, ...(ru > 0 && ru < 1 ? walk(t, .2) : {}) }, rx, 0, rz, { flip: true });
      actor(put_, 'rulo', { blink: blinkAt(t, 8), happy: t > NKP.RISA, wide: win(t, NKP.FRIZZ, NKP.CLOSE[1]) }, 150, 0, 760, { flip: true, noMark: true });
    },
    fx: t2 => { if (t2 > NKP.RISA) for (const a of [NKP.RISA + .2, NKP.RISA + 1.4]) npPelos(t2, a, NPL.CHAIR.x + 20, 120, NPL.CHAIR.z - 10, 8); } });
  npNiebla(t, seg(t, NKP.FOG, NKP.FOG + 1.2) * (1 - seg(t, NKP.CLOSE[0], NKP.CLOSE[1] + 1.4)) * .7, { dir: 1, a: .55 });
  postFx(t, { tone: [214, 220, 255], vig: .6 });
  bigWord('¡BOING!', t, NKP.FRIZZ, NKP.FRIZZ + .8, '#ffffff', { y: .36, size: 52 });
  bigWord('¡SNIP, SNIP!', t, NKP.RISA + .4, NKP.RISA + 1.8, '#ffb0c8', { y: .34, size: 56 });
  fadeTo('#000', 1 - seg(t, 0, 1.6)); if (t > NKP.END - 1.4) fadeTo('#000', seg(t, NKP.END - 1.4, NKP.END));
}
/* =========================== LOS TÍTULOS =========================== */
function sceneTitulosN(t) {
  const k = insK(), ph = t < NKT.B ? 0 : t < NKT.C ? 1 : t < NKT.D ? 2 : 3, a = t - [NKT.A, NKT.B, NKT.C, NKT.D][ph], cell = Math.round(H / 34);
  fill(['#e85a78', '#2f6fb0', '#f2b84b', '#140f18'][ph]);
  /* rizos que caen en todas las fases */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineWidth = 5 * k; ctx.lineCap = 'round'; for (let i = 0; i < 30; i++) { const sp = .12 + hsh(i, 1) * .1, p = ((t - NKT.A) * sp + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin(t * 1.4 + i) * 30 * k, y = H * (p * 1.3 - .15), r = (14 + hsh(i, 4) * 26) * k, an = t * (1 + hsh(i, 5)) + i;
    ctx.strokeStyle = ph === 3 ? 'rgba(255,140,180,.35)' : 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(x, y, r, an, an + 3.6); ctx.stroke(); } ctx.restore(); T0();
  if (ph === 0) { const x = lerp(-W * .2, W * .3, eio(clamp(a / 1.2))); blitPx(silCanvas('ramiro', RAM), x, H * .86, cell); titleText('A.G.U.A. PRESENTA', W * .66, H * .5, 80 * k, '#1a1214', { a: clamp((a - .5) / .5), spacing: 6 * k }); }
  if (ph === 1) { const o = .2 + .7 * Math.abs(Math.sin(a * 5)); blitPx(silCanvas('nack', { open: o, arms: 'snip' }), W * .82, H * .9, cell * .42, { a: clamp(a / .5) }); titleText('RAMIRO LAGOS', W * .4, H * .5, 150 * k, '#f6ead6', { a: clamp(a / .5), spacing: 10 * k }); }
  if (ph === 2) { blitPx(silCanvas('ramiro', { ...RAM, chop: true, kick: true }), W * .28, H * .9, cell, { rot: -.1 + Math.sin(a * 3) * .05 });
    for (const [i, dx] of [-1, 1].entries()) blitPx(silCanvas('rulo', {}), W * (.66 + dx * .1), H * .8 + Math.sin(a * 6 + i) * 20 * k, cell * .9, { rot: a * 4 * dx }); titleText('EN', W * .7, H * .25, 90 * k, '#1a1214', { a: clamp(a / .4), spacing: 8 * k }); }
  if (ph === 3) { for (let i = 0; i < 4; i++) { const r = ((a * .5 + i / 4) % 1) * H * .9; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(255,140,180,${.4 * (1 - r / (H * .9))})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(W / 2, H * .5, r * 1.6, r * .5, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    const s = 1 + .08 * Math.exp(-a * 3); titleText('SOLO LAS PUNTAS', W / 2, H * .44, 150 * k * s, '#ff8cb4', { a: clamp(a / .5), spacing: 12 * k });
    titleText('episodio especial · fuera de serie', W / 2, H * .6, 52 * k, '#f6ead6', { a: clamp((a - .8) / .6), font: '"Caveat", cursive', weight: 600 }); T0(); }
}
/* =========================== EL CUARTEL =========================== */
const RAM_CU = { x: -330, z: 660 }, NROSA = { x: -150, z: 760 }, NTET = { x: 470, z: 744 };
function fichaNack(g, w, h, t) { const c = elencoCanvas('nack', { angry: true, arms: 'snip' }), s = h * .9 / c.height; g.imageSmoothingEnabled = false; g.drawImage(c, 30, h * .05, c.width * s, c.height * s);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 26px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSO: DON NACK', 150, 30);
  g.fillStyle = 'rgb(170,230,220)'; g.font = '700 13px "Space Mono", monospace'; ['Tijeras de peluquero', 'Ex CTO de Sinergia S.A.', 'Base: ' + NK_DIR.calle + ' ' + NK_DIR.num + ', ' + NK_DIR.comuna, 'Le pierde: su tupé', 'Peligrosidad: SOLO LAS PUNTAS'].forEach((s_, i) => { if (t > NKC.FICHA + .3 + i * .35) g.fillText(s_, 150, 62 + i * 22); }); }
function sceneCuartelN(t) {
  const map = t >= NKC.MAPA && t < NKC.MUCHO, ins = win(t, NKC.MAPA + .6, NKC.MUCHO - .2);
  if (ins) { fill('#061418'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const m = H * .04; npMapa(ctx, W * .2, m, W * .6, H - 2 * m, t, { prog: sm(seg(t, NKC.MAPA + 1.2, NKC.MUCHO - 1)), style: 'agua', km: true, ciudad: true }); ctx.restore(); T0(); postFx(t, { tone: [220, 246, 240], vig: .5 }); return; }
  const two = fr(-240, 700, 2.0, -60, 30), rosa = fr(NROSA.x, NROSA.z, 2.6, -48, 30, -40), duck = fr(RAM_CU.x, RAM_CU.z, 3.0, -22, 20, 10), scr = fr(-20, CU.ZB, 1.5, -200, -10);
  camSet(t < NKC.PROB + 2.6 ? camKeys(t, [[NKC.A, push(two, .9)], [NKC.PROB + 2.6, two]]) : t < NKC.PELU + 2 ? scr : t < NKC.MARTES ? duck : t < NKC.MAPA ? rosa : t < NKC.VUELE ? duck : t < NKC.PATO ? rosa : duck);
  drawCuartel(t, { screen: () => t < NKC.FICHA ? 'logo' : fichaNack,
    items: put_ => {
      put_(NROSA.z, () => { pxShadow('rosa', NROSA.x, NROSA.z, 0); pxDraw('rosa', { blink: blinkAt(t, 4), happy: win(t, NKC.MARTES, NKC.MARTES + 2) }, NROSA.x, 0, NROSA.z, { flip: true }); posMark('rosa', NROSA.x, 0, NROSA.z, 96); });
      put_(NTET.z, () => { pxShadow('tetera', NTET.x, NTET.z, 0); pxDraw('tetera', { blink: blinkAt(t, 6) }, NTET.x, 0, NTET.z, { flip: true }); posMark('tetera', NTET.x, 0, NTET.z, 67); });
      actor(put_, 'ramiro', { ...RAM, shades: t > NKC.PATO - .4, blink: blinkAt(t, 1), quack: npHabla('ramiro', t), wide: win(t, NKC.MUCHO, NKC.MUCHO + 1.4) }, RAM_CU.x, 0, RAM_CU.z, {});
    } });
  grade([214, 236, 236]); postFx(t, { tone: [224, 246, 240], vig: .66 });
  fadeTo('#000', 1 - seg(t, NKC.A, NKC.A + .8)); if (t > NKC.END - 1) fadeTo('#000', seg(t, NKC.END - 1, NKC.END));
}
/* =========================== EL VIAJE =========================== */
function sceneViajeN(t) {
  fill('#0c0a10'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const m = H * .03; npMapa(ctx, W * .18, m, W * .64, H - 2 * m, t, { prog: 0, style: 'papel', plane: eio(seg(t, NKV.A + .6, NKV.END - 2)), ciudad: t > NKV.END - 2.4 }); ctx.restore(); T0();
  postFx(t, { tone: [255, 240, 220], vig: .55 });
  fadeTo('#000', 1 - seg(t, NKV.A, NKV.A + .6)); if (t > NKV.END - .6) fadeTo('#000', seg(t, NKV.END - .6, NKV.END));
}
