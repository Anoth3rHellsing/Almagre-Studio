/* =====================================================================
   ¿CON QUIÉN LE PONGO? · el short de «El pato que me amó», compuesto en vertical (9:16)
   El gancho (un teléfono negro que suena en la oscuridad: ¿con quién le pongo?), la cabina de la plaza (Lina contesta y la llamada no
   era para ella), la centralita en su carretilla («Yo no hablo por las líneas. Yo pongo») y el cartel del episodio.
   ===================================================================== */
const kV = () => W / 562;
const CAB_SG = { x: 760, z: 820 };
/* el teléfono negro en pantalla, sonando */
function telefonoPantallaSG(t, a) { const k = kV(), cx = W / 2, cy = H * .6, s = 2.2 * k, ring = Math.floor(a * 2) % 2 === 0, sh = ring ? Math.sin(a * 60) * 3 * k : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300 * k); g.addColorStop(0, 'rgba(255,226,170,.22)'); g.addColorStop(1, 'rgba(255,226,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(cx + sh, cy); ctx.fillStyle = 'rgb(22,22,26)'; ctx.beginPath(); ctx.moveTo(-60 * s, 0); ctx.lineTo(60 * s, 0); ctx.lineTo(46 * s, -44 * s); ctx.lineTo(-46 * s, -44 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(214,214,220)'; ctx.beginPath(); ctx.arc(0, -22 * s, 20 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,30,36)'; for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + .3 + a * 4; ctx.beginPath(); ctx.arc(Math.cos(an) * 14 * s, -22 * s + Math.sin(an) * 14 * s, 3 * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(-36 * s, -58 * s, 10 * s, 16 * s); ctx.fillRect(26 * s, -58 * s, 10 * s, 16 * s); ctx.fillStyle = 'rgb(16,16,20)'; ctx.beginPath(); ctx.roundRect(-64 * s, -70 * s, 128 * s, 18 * s, 9 * s); ctx.fill(); ctx.fillRect(-64 * s, -78 * s, 26 * s, 28 * s); ctx.fillRect(38 * s, -78 * s, 26 * s, 28 * s);
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (ring) for (let r = 0; r < 3; r++) { const u = ((a * 1.6) + r / 3) % 1; ctx.strokeStyle = `rgba(255,226,170,${(1 - u) * .7})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.arc(cx, cy - 40 * s, (70 + u * 220) * k, 0, TAU); ctx.stroke(); }
  ctx.restore(); T0(); }
function sceneSG(t) { T_TP = t; SOL.on = 0; const C = CAB_SG;
  if (t < SG2.A) { fill('#0b0a10'); const a = t - SG1.A, k = kV(); telefonoPantallaSG(t, a); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${74 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 8 * k; ctx.strokeStyle = 'rgb(20,16,16)';
    const sc = 1 + Math.max(0, .3 - a) * 1.5; ctx.translate(W / 2, H * .3); ctx.scale(sc, sc); ctx.strokeText('¿CON QUIÉN', 0, -40 * k); ctx.strokeText('LE PONGO?', 0, 40 * k); ctx.fillStyle = 'rgb(255,226,120)'; ctx.fillText('¿CON QUIÉN', 0, -40 * k); ctx.fillText('LE PONGO?', 0, 40 * k); ctx.restore(); T0();
    onomaGO(t, SG1.A + .6 + Math.floor((a - .6) / 1.2) * 1.2, '¡RIIING!', .5, .78, '255,226,120'); fadeTo('#000', 1 - seg(t, 0, .2)); return; }
  if (t >= SG4.A) { cartelSG(t); return; }
  if (t >= SG3.A) { /* la centralita en su carretilla, en la plaza */ camSet(planoTP(t, [[SG3.A, cuTP('clavija', -240, 700, .95, { y: 20, d: 300 })], [SG3.cruza, cuTP('clavija', -240, 700, 1.15, { y: 20, d: 260 })]])); fill('#000');
    plazaSinHorizonteTP(t, { ren: 1, hour: 13, items: put_ => { put_(700, () => box3({ x0: -340, x1: -140, y0: -20, y1: 0, z0: 660, z1: 740 }, { front: [110, 80, 50], top: [140, 104, 64], left: [90, 64, 40], right: [90, 64, 40] }));
      vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), happy: t > SG3.pongo, cruza: t > SG3.cruza, blink: win(t, SG3.cruza + .3, SG3.cruza + .55) }, -240, 700, { y: 20 }); } });
    postFx(t, { tone: [255, 238, 218], vig: .45 }); fadeTo('#000', 1 - seg(t, SG3.A, SG3.A + .4)); if (t > SG3.END - .5) fadeTo('#000', seg(t, SG3.END - .5, SG3.END)); return; }
  /* la cabina: Lina llega, suena, contesta */ const S = SG2, pasa = sm(seg(t, S.A, S.ring + 1.4)), lx = lerp(-400, C.x, pasa), lz = lerp(620, C.z, pasa), dentro = pasa >= 1, ring = win(t, S.ring, S.diga - .2), desc = t > S.diga - .3 && t < S.cuelga + .6;
  camSet(planoTP(t, [[S.A, cEnc(C.x - 200, C.z, 1.3, -110, 120, C.z - 520, -150)], [S.ring, cEnc(C.x, C.z, 1.7, -110, 110, C.z - 440, -140)], [S.diga, cuTP('lina', C.x, C.z, 1.0, { d: 210, sy: 110 })], [S.pato, cEnc(C.x, C.z, 1.7, -110, 110, C.z - 440, -140)], [S.cuelga, t2 => camKeys(t2, [[S.cuelga, cuTP('lina', C.x, C.z, 1.0, { d: 210, sy: 110 })], [S.END, cuTP('lina', C.x, C.z, 1.25, { d: 190, sy: 110 })]])]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 13, items: put_ => {
    put_(C.z, () => cabinaPQ(t, C.x, C.z, { descolgado: desc, ring, manoX: -14, manoY: 44, manoZ: -6 }));
    const f = { wide: win(t, S.el, S.pato) || win(t, S.ring, S.diga), blush: t > S.yo - .4, happy: win(t, S.mesa, S.el), ...(pasa > 0 && pasa < 1 ? andarTP(t) : {}) };
    vecTP(put_, t, 'lina', f, lx, lz, { flip: dentro, after: () => { if (desc) auricularManoPQ('lina', f, lx, 0, lz, { flip: true }); else { const p = PJ(lx - 18, -20, lz - 2), s = PS(lz); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } } });
    if (t > S.yo) put_(C.z - 2, () => corazonesTP(t, C.x, -120, C.z - 2, S.yo, .5)); } });
  if (ring) onomaGO(t, S.ring + Math.floor((t - S.ring) / 1.2) * 1.2, '¡RIIING!', .5, .22, '255,226,120');
  postFx(t, { tone: [255, 238, 218], vig: .45 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
function cartelSG(t) { const a = t - SG4.A, k = kV(); fill('#0b0a10'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a / .6); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.fillText('EL PATO', W / 2, H * .16); ctx.fillText('QUE ME AMÓ', W / 2, H * .26);
  ctx.fillStyle = 'rgb(236,140,176)'; ctx.font = `600 ${34 * k}px "Caveat", cursive`; ctx.fillText('una de Ramiro Lagos', W / 2, H * .34);
  pxPantallaMO('lina', { happy: true }, W * .2, H * .7, H * .12); pxPantallaMO('ramiro', { spy: true, feet: true, nohat: true }, W * .38, H * .7, H * .13); pxPantallaMO('rosa', { happy: true }, W * .56, H * .7, H * .2); pxPantallaMO('clavija', { happy: true }, W * .8, H * .7, H * .24);
  ctx.fillStyle = 'rgb(240,240,250)'; ctx.font = `${34 * k}px "Bebas Neue", sans-serif`; ctx.fillText('EL NUEVO EPISODIO DE ALMAGRE', W / 2, H * .82); ctx.font = `700 ${20 * k}px "Space Mono", monospace`; ctx.fillText('YA EN EL CANAL', W / 2, H * .87); ctx.restore(); T0(); }
