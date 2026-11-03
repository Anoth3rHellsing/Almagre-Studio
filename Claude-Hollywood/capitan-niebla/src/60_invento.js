/* =====================================================================
   CAPITÁN NIEBLA · EL INVENTO (A.L.M.A., 22:00): la Cajita Atronadora de la Tetera, «No la abra aquí dentro», el estruendo, Rosa que
   se ríe, el Barón que ofrece su aire caliente y «Esta noche. En la plaza».
   ===================================================================== */
const IVT = { ABRE: 375.0, CIERRA: 378.6, CAJA: { x: 330, y: 82, z: 596 } };
DLG.push(
  { t: 362.0, who: 'tetera', mood: 'prisa', txt: '¡Jefe! ¡Lo tengo!', face: {}, hold: .1 },
  { t: 364.4, who: 'tetera', txt: 'La Cajita Atronadora.', face: {}, hold: .2 },
  { t: 367.6, who: 'tetera', txt: 'Suena más que todo Almagre junto.', face: {}, hold: .2 },
  { t: 371.0, who: 'tetera', mood: 'prisa', txt: 'No la abra aquí dentro, jefe.', face: {}, hold: .3 },
  { t: 373.6, who: 'lina', mood: 'bajito', txt: '¿Así?', face: {}, hold: .1 },
  { t: 379.2, who: 'lina', mood: 'bajito', txt: '...Perdón.', face: { wide: true }, hold: .3 },
  { t: 381.4, who: 'rosa', txt: '¡Ja, ja, ja!', face: { laugh: true }, hold: .3 },
  { t: 384.0, who: 'secamanos', txt: 'Y si hay niebla que despejar...', face: { happy: true }, hold: .1 },
  { t: 387.2, who: 'secamanos', txt: '...aquí estoy. Aire caliente.', face: { happy: true }, hold: .3 },
  { t: 390.6, who: 'ramiro', mood: 'tecnico', txt: 'Esta noche.', face: { spy: true }, hold: .1 },
  { t: 392.6, who: 'ramiro', mood: 'tecnico', txt: 'En la plaza.', face: { spy: true }, hold: .3 },
  { t: 395.0, who: 'lina', mood: 'prisa', txt: '¡Por fin un plan, jefe!', face: { happy: true }, hold: .3 },
  { t: 398.2, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true }, hold: .4 });
LABELS.push({ t0: INVT.A + .6, t1: INVT.A + 4.4, big: '22:00', small: 'A.L.M.A.', col: '#ffd8a0' });
/* la Cajita Atronadora: una caja de música de madera con su manivela y una bocina de latón enorme encima; o.open 0…1 (la tapa), o.play 0…1 */
function cajitaCN(t, x, y, z, o = {}) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), op = o.open ?? 0, pl = o.play ?? 0, sh = pl > .5 ? Math.sin(t * 60) * 1.5 * s : 0;
  ctx.save(); ctx.translate(p[0] + sh, p[1]);
  /* la caja */ ctx.fillStyle = 'rgb(150,90,50)'; ctx.fillRect(-16 * s, -14 * s, 32 * s, 14 * s); ctx.fillStyle = 'rgb(120,70,40)'; ctx.fillRect(-16 * s, -3 * s, 32 * s, 3 * s); ctx.fillStyle = 'rgb(230,196,90)'; ctx.fillRect(-3 * s, -10 * s, 6 * s, 4 * s);
  /* la tapa (gira hacia atrás) */ ctx.save(); ctx.translate(-16 * s, -14 * s); ctx.rotate(-op * 1.9); ctx.fillStyle = 'rgb(170,104,60)'; ctx.fillRect(0, -4 * s, 32 * s, 4 * s); ctx.restore();
  /* la manivela */ const a = t * (pl > 0 ? 9 : 0); ctx.strokeStyle = 'rgb(200,170,90)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(16 * s, -7 * s); ctx.lineTo(16 * s + Math.cos(a) * 7 * s, -7 * s + Math.sin(a) * 7 * s); ctx.stroke();
  /* la bocina */ ctx.fillStyle = 'rgb(214,168,70)'; ctx.beginPath(); ctx.moveTo(-4 * s, -14 * s); ctx.lineTo(-10 * s, -30 * s); ctx.quadraticCurveTo(-24 * s, -46 * s, -6 * s, -50 * s); ctx.quadraticCurveTo(14 * s, -48 * s, 6 * s, -32 * s); ctx.lineTo(4 * s, -14 * s); ctx.fill();
  ctx.fillStyle = 'rgb(90,60,30)'; ctx.beginPath(); ctx.ellipse(-4 * s, -46 * s, 10 * s, 4 * s, -.3, 0, TAU); ctx.fill(); ctx.restore(); T0();
  /* las notas que salen (y en el estruendo, ondas) */ if (pl > .01) { const big = o.atronadora ?? 0; for (let i = 0; i < (big ? 14 : 5); i++) { const u = ((t * (big ? 1.4 : .5)) + i / (big ? 14 : 5)) % 1, nx = p[0] - 4 * s + Math.sin(i * 2.3 + u * 6) * (10 + u * (big ? 160 : 40)) * s, ny = p[1] - 46 * s - u * (big ? 140 : 50) * s;
      ctx.fillStyle = `rgba(${big ? '255,90,90' : '255,240,200'},${pl * (1 - u)})`; ctx.font = `${Math.round((big ? 22 : 12) * s)}px serif`; ctx.fillText(i % 2 ? '♪' : '♫', nx, ny); }
    if (big) { ctx.strokeStyle = `rgba(255,240,200,${.6 * pl})`; for (let j = 0; j < 3; j++) { const r = ((t * 3 + j / 3) % 1) * 260 * s; ctx.lineWidth = Math.max(1, 4 * s * (1 - r / (260 * s))); ctx.beginPath(); ctx.arc(p[0] - 4 * s, p[1] - 46 * s, r, 0, TAU); ctx.stroke(); } } } }
function sceneInvento(t) { T_TP = t; T_CN = t; SOL.on = 1; const C = IVT.CAJA;
  const wide = cEnc(-120, 800, .82, -140, 80, 100, -160), dos = cEnc(240, 640, 1.45, -80, 70, 260, -140), tet = cuTP('tetera', AL.LAB.x, AL.LAB.z + 10, .9, { y: 82 }), caja = cEnc(C.x, C.z, 5.0, -C.y - 25, 40, C.z - 160, -C.y - 60),
    rosa = cuTP('rosa', ALM_CN.ROSA.x + 30, ALM_CN.ROSA.z, .8, { y: 30, d: 78, sy: 60 }), bar = cuTP('secamanos', ALM_CN.SEC[0], ALM_CN.SEC[1], .8, { y: 60, d: 300 }), ram = cuTP('ramiro', 120, 640, .9, { d: 220 }), lina = cuTP('lina', 240, 620, .9, { d: 220 });
  const blast = win(t, IVT.ABRE, IVT.CIERRA);
  camSet(planoTP(t, [[INVT.A, t2 => camKeys(t2, [[INVT.A, push(wide, .95)], [361.8, wide]])], [361.8, tet], [366.0, caja], [369.8, tet], [373.4, lina], [374.6, caja], [IVT.ABRE + .4, t2 => ({ ...dos, x: dos.x + Math.sin(t2 * 70) * 6, y: dos.y + Math.cos(t2 * 63) * 5 })],
    [IVT.CIERRA, lina], [381.2, rosa], [383.8, bar], [390.4, ram], [394.8, lina], [397.8, ram], [400.2, t2 => camKeys(t2, [[400.2, dos], [INVT.END, push(wide, 1.05)]])]]));
  fill('#000');
  const op = seg(t, 374.4, 375.0) * (1 - seg(t, IVT.CIERRA - .2, IVT.CIERRA + .2)), oreja = { wide: blast, mouthO: blast };
  drawAlma(t, { mode: 'noche', lamps: 1, board: 1, hour: 22, cellOpen: 1, items: put_ => {
    villanosCN(put_, t, { beige: { ...oreja, party: blast }, tempano: oreja, duplex: oreja, caudal: { wide: blast }, botones: { wide: blast, disp: blast ? '!!' : '22' }, secamanos: { wide: blast, happy: !blast }, tetera: { wide: blast } });
    rosaCN(put_, t, { laugh: win(t, 381, 384.4), wide: blast }, {});
    put_(C.z - 1, () => cajitaCN(t, C.x, C.y, C.z, { open: op, play: op, atronadora: blast ? 1 : 0 }));
    vecTP(put_, t, 'lina', { wide: blast || win(t, 379, 380.6), happy: win(t, 395, 398) }, 240, 620, { flip: false });
    vecTP(put_, t, 'ramiro', ramTP(t, { wide: blast }), 120, 640, { after: () => placaTP(124, 20, 639, 1) }); } });
  if (blast) { const k = insK(), a = t - IVT.ABRE; titleText('¡¡PAAAM-PARA-PAAAM!!', W / 2 + Math.sin(t * 50) * 6 * k, H * .2, (64 + 8 * Math.sin(t * 20)) * k, '#ff6a6a', { a: Math.min(1, a * 4) }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,240,220,${.12 * (Math.sin(t * 30) > 0 ? 1 : 0)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, { tone: [255, 236, 214], vig: .55 }); fadeTo('#000', 1 - seg(t, INVT.A, INVT.A + .8)); if (t > INVT.END - .6) fadeTo('#000', seg(t, INVT.END - .6, INVT.END));
}
