/* =====================================================================
   CAPITÁN NIEBLA · LA PELEA EN EL MUELLE (de PEL.MUELLE a PEL.END): la niebla cerrada y los faroles apagados, «Aquí no me
   encontrarás», «¿Despejo, jefe?», el aire caliente del Barón abre un pasillo y al fondo aparece la sirena de verdad, «¡Mi niebla!»,
   la carrera por el pasillo y ¡CUAC-FU!; la cajita vuela y Lina la caza con el paraguas; la niebla cae como un telón y sale la luna.
   ===================================================================== */
const MLP = { LLEGA: [500.0, 503.0], VOZ: 505.0, LINA: [509.0, 511.4], BARON: [509.6, 512.2], AIRE: [516.8, 520.2], VE: 520.2, CORRE: [523.2, 526.2], SALTO: [526.2, 526.6], PATADA: 526.6, STOP: .4,
  VUELA: [527.0, 529.4], LINA2: [523.6, 528.8], CAE: [530.6, 533.6], CAP: { x: 1480, z: 2470 }, Z: 2520 };
DLG.push(
  { t: MLP.VOZ, who: 'capitan', mood: 'niebla', txt: 'Aquí no me encontrarás, patito.', face: false, hold: .3 },
  { t: 512.6, who: 'secamanos', txt: '¿Despejo, jefe?', face: { happy: true }, hold: .1 },
  { t: 514.6, who: 'ramiro', mood: 'tecnico', txt: 'Despeje.', face: { spy: true }, hold: .2 },
  { t: 516.0, who: 'secamanos', mood: 'grito', txt: '¡AIRE CALIENTE!', face: { wide: true }, hold: .1 },
  { t: 521.2, who: 'capitan', mood: 'prisa', txt: '¡No! ¡Mi niebla!', face: { wide: true, talk: true }, hold: .2 },
  { t: 522.8, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true, angry: true }, hold: .1 },
  { t: 529.6, who: 'lina', mood: 'prisa', txt: '¡La tengo!', face: { happy: true }, hold: .3 },
  { t: 534.2, who: 'capitan', mood: 'lento', txt: 'Mi... niebla...', face: { sad: true, dent: true }, hold: .2 },
  { t: 537.6, who: 'ramiro', mood: 'tecnico', txt: 'Se acabó, Capitán.', face: { spy: true }, hold: .2 },
  { t: 540.2, who: 'capitan', mood: 'lento', txt: '...Hace años que se acabó.', face: { sad: true, dent: true }, hold: .6 });
/* el tiempo con el golpe congelado (hit-stop) */
const tfMLP = t => t < MLP.PATADA ? t : t < MLP.PATADA + MLP.STOP ? MLP.PATADA : t - MLP.STOP;
function ramMuelleCN(t) { const tf = tfMLP(t);
  if (tf < MLP.LLEGA[1]) return { x: lerp(-3000, -1700, seg(tf, ...MLP.LLEGA)), y: 0, f: { angry: true, ...waddle(tf, .1) }, run: true };
  if (tf < MLP.CORRE[0]) return { x: -1700, y: 0, f: { angry: tf > 514, wide: win(tf, MLP.VE, MLP.VE + 1.6) }, flip: win(tf, 503.4, 504.2) || win(tf, 506.4, 507.2) };
  if (tf < MLP.SALTO[0]) return { x: lerp(-1700, 1250, sm(seg(tf, ...MLP.CORRE))), y: 0, f: { angry: true, ...waddle(tf, .08) }, run: true };
  if (tf < MLP.PATADA) { const u = seg(tf, ...MLP.SALTO); return { x: lerp(1250, 1400, u), y: Math.sin(u * PI * .5) * 70, f: { angry: true, kick: true }, rot: -.2 }; }
  const u = seg(tf, MLP.PATADA, MLP.PATADA + .8); return { x: lerp(1400, 1360, u), y: 70 * (1 - sm(u)), f: { angry: u < .9, kick: u < .6 }, rot: -.3 * (1 - u) }; }
function capMuelleCN(t) { const tf = tfMLP(t), C = MLP.CAP; if (tf < MLP.PATADA) return { x: C.x, y: MU.PY + 30, rot: 0, f: { wide: tf > MLP.VE, talk: hablaTP('capitan', t), angry: win(tf, 521, 526) } };
  const u = seg(tf, MLP.PATADA, MLP.PATADA + .9); return { x: lerp(C.x, 1590, sm(u)), y: MU.PY + 30 * (1 - u) - 14 * sm(u) + Math.sin(u * PI) * 50, rot: -PI / 2 * sm(u) * .9, f: { wide: u < 1, dent: true, sad: tf > 530, blink: win(tf, 536, 536.2) } }; }
function sceneMuelleCN(t) { T_TP = t; T_CN = t; SOL.on = 0; PYX.sinMuelle = true; const tf = tfMLP(t), R = ramMuelleCN(t), Z = MLP.Z, C = MLP.CAP;
  const trk = x => frh(x + 120, Z, 2.0, -150, 60, -200, 1950), bar = cuTP('secamanos', -2200, 2560, .8, { y: MU.PY + 60, d: 300 }), wide = frh(-150, Z, .5, -220, 80, -300, 1250),
    cap = frh(C.x - 40, C.z, 2.3, -170, 50, -200, 2060), cap2 = frh(1600, C.z, 2.1, -140, 50, -180, 2060), kick = frh(1380, Z, 1.8, -180, 60, -210, 1900), lina = cuTP('lina', 1150, Z + 20, .9, { y: MU.PY, d: 280 }), dos = frh(1350, Z, 1.4, -180, 70, -220, 1750);
  camSet(planoTP(t, [[PEL.MUELLE, t2 => trk(ramMuelleCN(t2).x)], [MLP.VOZ, t2 => camKeys(t2, [[MLP.VOZ, trk(-1700)], [508.8, push(trk(-1900), .85)]])], [508.8, t2 => trk(lerp(-1900, -2000, seg(t2, 508.8, 512)))], [512.4, bar], [514.4, trk(-1900)], [515.8, bar],
    [MLP.AIRE[0] + .4, t2 => camKeys(t2, [[MLP.AIRE[0] + .4, push(wide, .9)], [MLP.VE, wide]])], [MLP.VE, cap], [522.6, trk(-1650)], [MLP.CORRE[0] + .4, t2 => trk(ramMuelleCN(t2).x)], [MLP.SALTO[0], kick],
    [MLP.PATADA + MLP.STOP + .5, t2 => camKeys(t2, [[MLP.PATADA + .9, dos], [529.0, push(dos, .8)]])], [529.4, lina], [MLP.CAE[0], t2 => camKeys(t2, [[MLP.CAE[0], push(wide, 1.3)], [MLP.CAE[1], wide]])], [534.0, cap2], [537.4, dos], [540.0, cap2], [543.6, t2 => camKeys(t2, [[543.6, dos], [PEL.END, push(dos, .85)]])]]));
  fill('#0a0c18');
  const aire = seg(t, ...MLP.AIRE), cae = seg(t, ...MLP.CAE), fogK = (1 - cae) * lerp(.95, .3, sm(aire)), bx = lerp(-3200, -2200, sm(seg(t, ...MLP.BARON))), lxA = lerp(-3000, -2000, sm(seg(t, ...MLP.LINA))),
    lx = t < MLP.LINA2[0] ? lxA : lerp(-2000, 1150, sm(seg(t, ...MLP.LINA2))), vu = seg(tf, ...MLP.VUELA), K = capMuelleCN(t);
  /* el pasillo del aire caliente: claros en la niebla a lo largo del tablero (crecen de izquierda a derecha y se quedan) */
  const holes = null;
  drawPlaya(t, { ren: .25, sunset: 0, umbrellas: false, items: put_ => {
    muelleCN(put_, t, { ren: .1, lamps: [0, 0, 0, 0], night: 1, caseta: 'cerrada', delante: false, bolardos: false });
    /* la sirena de verdad en la peana, con la niebla saliendo de la bocina (hacia la izquierda: mira a Ramiro) */
    put_(C.z - 1, () => { pxDraw('capitan', { rust: 1, ...K.f }, K.x, K.y, C.z - 1, { flip: true, rot: K.rot }); posMark('capitan', K.x, K.y, C.z, ALTO.capitan); if (tf < MLP.PATADA) vaporBocinaCN(t, K.x - 40, K.y + 30, C.z, -1, 1 - cae, NIEBLA_NOCHE_CN); });
    /* la cajita: junto a la sirena; vuela con la patada; cae en el paraguas de Lina */
    put_(C.z - 2, () => { if (vu <= 0) cajitaCN(t, C.x - 70, MU.PY, C.z, { open: 1, play: 1, k: 1.2 }); else { const x = lerp(C.x - 70, 1150, vu), y = lerp(MU.PY, MU.PY + 110, vu) + Math.sin(vu * PI) * 260; cajitaCN(t, x, y, lerp(C.z, Z + 18, vu), { open: 1, play: 1, k: 1.2 }); } });
    if (t > MLP.LINA[0]) vecTP(put_, t, 'lina', { ...((t < MLP.LINA[1] || win(t, ...MLP.LINA2)) ? andarTP(t, .14) : {}), wide: win(t, MLP.VE, 529), happy: t > 529.4 && t < 533 }, lx, Z + 20, { y: MU.PY, after: () => paraguasCN(t, lx + 6, MU.PY + 26, Z + 18, t > MLP.LINA2[0] ? 1 : 0) });
    if (t > MLP.BARON[0]) put_(Z + 40, () => { const blow = aire > 0 && cae < 1; baronDraw(t, bx, MU.PY + 70, Z + 40, { wide: win(t, 516, 520), happy: !blow }, { jet: blow ? 0 : .2, flip: false });
      if (blow) hotJet(t, bx + 30, MU.PY + 60, Z + 40, .9 * (1 - cae), { ang: -PI / 2, len: 300 + aire * 2600, w: 70 }); });
    vecTP(put_, t, 'ramiro', ramTP(tf, R.f), R.x, Z, { y: MU.PY + R.y, flip: R.flip, after: () => { placaTP(R.x + 4, MU.PY + R.y + 20, Z - 1, 1); if (R.run) lineasVel(t, R.x, MU.PY, Z, 1, 1); } });
    /* el cielo, tapado por la niebla; y los bancos que el aire del Barón empuja hacia la punta */
    put_(29000, () => veloBandaCN(t, 29000, .7 * fogK, NIEBLA_NOCHE_CN, { alto: 5000 }));
    if (aire > 0 && cae < 1) put_(Z - 30, () => { for (let i = 0; i < 18; i++) { const u = ((t - MLP.AIRE[0]) * .45 + i / 18) % 1, x = lerp(bx, 2400, u), p = PJ(x, -(MU.PY + 40 + hsh(i, 2) * 200), Z + (hsh(i, 3) - .5) * 300), s = PS(Z); blobCN(p[0], p[1], (60 + u * 120) * s, NIEBLA_NOCHE_CN, .32 * Math.sin(u * PI) * (1 - cae)); } });
    nieblaCapasCN(put_, t, { k: fogK, col: NIEBLA_NOCHE_CN, z: [2380, 2700, 3000, 3500, 4400, 6000, 10000, 18000], capa: (z, i) => i === 0 ? .6 : 1, holes }); },
    fx: () => { nocheCN(1, NOCHE_CN); brumaNocheCN(t, .9 * (1 - cae));
      /* la luna, cuando cae la niebla */ if (cae > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const mx = W * .78, my = H * .16, r = H * .045; ctx.globalAlpha = cae; const g = ctx.createRadialGradient(mx, my, r * .8, mx, my, r * 5); g.addColorStop(0, 'rgba(230,236,255,.35)'); g.addColorStop(1, 'rgba(230,236,255,0)'); ctx.fillStyle = g; ctx.fillRect(mx - r * 5, my - r * 5, r * 10, r * 10); ctx.fillStyle = 'rgb(250,248,232)'; ctx.beginPath(); ctx.arc(mx, my, r, 0, TAU); ctx.fill(); ctx.restore(); T0(); } } });
  /* la patada: líneas de foco y el rótulo */ if (t > MLP.PATADA - .02 && t < MLP.PATADA + 1.2) { const p = toPx(PJ(1450, -(MU.PY + 60), Z)), a = 1 - seg(t, MLP.PATADA + .5, MLP.PATADA + 1.2); lineasFoco(p[0], p[1], a); chispaGolpe(t, MLP.PATADA, 1450, MU.PY + 60, Z - 5); }
  ono('¡CUAC-FU!', t, MLP.PATADA, 1450, MU.PY + 160, Z, '#ffd84a', 1.4); ono('¡PFFFF!', t, 517.0, bx + 200, MU.PY + 180, Z, '#ffc890', 1.2);
  postFx(t, { tone: [214, 222, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, PEL.MUELLE, PEL.MUELLE + .5)); if (t > PEL.END - .8) fadeTo('#000', seg(t, PEL.END - .8, PEL.END));
}
