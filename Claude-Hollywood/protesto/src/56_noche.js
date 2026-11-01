/* =====================================================================
   ¡PROTESTO! · ACTO III · LA NOCHE: Ramiro estudia la Carta junto a la jaula, el café de Lina, la caja de Botones (las cuatro pruebas
   y los hilos rojos del corcho), bajo la lluvia con Lina, el fiscal en la jaula (la puerta abierta) y el amanecer
   ===================================================================== */
const NOC_PR = { RAM: { x: -400, z: 880 }, LINA0: { x: 700, z: 640 }, LINA: { x: 400, z: 700 }, CAFE: { x: 350, z: 690 }, CAUDAL: { x: -250, z: 830 } };
/* la Carta de Almagre en pequeño, en las alas de Ramiro */
function librilloPR(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(120,40,36)'; ctx.fillRect(p[0] - 9 * s, p[1] - 6 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgb(240,228,196)'; ctx.fillRect(p[0] - 8 * s, p[1] - 5 * s, 7.5 * s, 10 * s); ctx.fillRect(p[0] + .5 * s, p[1] - 5 * s, 7.5 * s, 10 * s); }
function cajonPR(x, z, w = 50, h = 30) { box3({ x0: x - w / 2, x1: x + w / 2, y0: -h, y1: 0, z0: z - 20, z1: z + 20 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] }); }
function sceneNochePR(t) { T_TP = t; SOL.on = 1; const S = QNOC, linaIn = seg(t, S.lina, S.lina + 1.4), linaOut = seg(t, S.lina + 3, S.lina + 4.4), lx = lerp(lerp(NOC_PR.LINA0.x, NOC_PR.LINA.x, linaIn), NOC_PR.LINA0.x, linaOut),
    lz = lerp(lerp(NOC_PR.LINA0.z, NOC_PR.LINA.z, linaIn), NOC_PR.LINA0.z, linaOut), cau = seg(t, S.lina + 4.4, S.caudal), cx = lerp(700, NOC_PR.CAUDAL.x, cau), cz = lerp(760, NOC_PR.CAUDAL.z, cau), hilos = seg(t, S.pruebas, S.cuac - .4);
  const wide = cEnc(-260, 940, 1.15, -120, 60, 220, -150), ram = cuTP('ramiro', NOC_PR.RAM.x, NOC_PR.RAM.z, 1.0, { y: 30, d: 230 }), rosa = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 }), dos = cEnc(-510, 960, 2.2, -70, 60, 600, -120),
    lina = cuTP('lina', NOC_PR.LINA.x, NOC_PR.LINA.z, .95, { d: 250 }), cauC = cuTP('caudal', NOC_PR.CAUDAL.x, NOC_PR.CAUDAL.z, .7, { d: 330 }), cor = cEnc(0, AL.ZB, 1.75, -230, 10, AL.ZB - 460, -230);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.porque, wide]])], [S.porque, rosa], [S.junto, ram], [S.junto + 2.2, rosa], [S.risa, dos], [S.lina, lina], [S.lina + 2.6, dos], [S.lina + 3.6, lina],
    [S.caudal, cauC], [S.abre, ram], [S.pruebas, t2 => camKeys(t2, [[S.pruebas, cor], [S.cuac, push(cor, 1.1)]])], [S.cuac, ram]]));
  fill('#000'); NOCHE_AZUL_TP = 0;
  drawAlma(t, { mode: 'noche', lamps: [0, .85, 0, 0, 0], board: 0, hour: 11, cellOpen: 0, rain: 1, items: put_ => {
    jaulaCosasPR(put_, t); put_(AL.ZB - 3, () => corchoPR(t, hilos));
    rosaPR(put_, t, { happy: win(t, S.junto + 2.2, S.lina + 1), blink: win(t, S.risa, S.risa + .3) });
    put_(NOC_PR.RAM.z + 14, () => cajonPR(NOC_PR.RAM.x, NOC_PR.RAM.z + 4));
    vecTP(put_, t, 'ramiro', ramTP(t, { happy: win(t, S.risa, S.lina) }), NOC_PR.RAM.x, NOC_PR.RAM.z, { y: 30, flip: true, after: () => { if (t < S.abre) librilloPR(NOC_PR.RAM.x - 6, 46, NOC_PR.RAM.z - 2, 1); else cajaBotonesPR(NOC_PR.RAM.x - 20, 38, NOC_PR.RAM.z - 3, .9, seg(t, S.abre, S.abre + .8)); placaTP(NOC_PR.RAM.x + 4, 50, NOC_PR.RAM.z - 1, 1); } });
    put_(NOC_PR.CAFE.z + 18, () => { cajonPR(NOC_PR.CAFE.x, NOC_PR.CAFE.z, 44, 40); if (t > S.lina + 2.2) cafePR(t, NOC_PR.CAFE.x, 40, NOC_PR.CAFE.z - 4); });
    if (win(t, S.lina, S.lina + 4.4)) vecTP(put_, t, 'lina', { sad: t > S.lina + 1.6, ...((linaIn > 0 && linaIn < 1) || (linaOut > 0 && linaOut < 1) ? andarTP(t) : {}) }, lx, lz, { flip: linaOut < .01, after: () => { if (t < S.lina + 2.2) { cafePR(t, lx - 14, 30, lz - 2, .9); cafePR(t, lx + 14, 30, lz - 2, .9); } else cafePR(t, lx + 14, 30, lz - 2, .9); } });
    if (t > S.lina + 4.4) vecTP(put_, t, 'caudal', { happy: true, open: t > S.caudal, spin: Math.floor(t) }, cx, cz, { flip: true, after: () => { if (t < S.abre - .4) cajaBotonesPR(cx + 30, 50, cz - 3, 1); } });
  } });
  /* las pruebas, una tras otra, mientras se tienden los hilos */ if (win(t, S.pruebas, S.cuac)) { const u = (t - S.pruebas) / ((S.cuac - S.pruebas) / 4), i = Math.min(3, Math.floor(u)), a = clamp(Math.min((u - i) / .15, (1 - (u - i)) / .15));
    pruebaPR(t, 'ABCD'[i], a, S.pruebas + i * (S.cuac - S.pruebas) / 4, { s: .62, x: .7, y: .52, etiqueta: false }); }
  postFx(t, { tone: [214, 210, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
/* ---------- bajo la lluvia: la acera de A.L.M.A. ---------- */
function sceneLluviaPR(t) { T_TP = t; SOL.on = 0; const S = QLLU, P = (u, out) => alfP(1, u, 0, out), L0 = P(260, 160), R0 = P(80, 150), rw = seg(t, S.A, S.cafe), rp = [lerp(-60, R0[0], rw), lerp(1150, R0[2], rw)];
  const two = cEnc((L0[0] + R0[0]) / 2, (L0[2] + R0[2]) / 2, 2.3, -70, 90, (L0[2] + R0[2]) / 2 - 360, -120), lina = cuTP('lina', L0[0], L0[2], 1.0, { d: 230 }), ram = cuTP('ramiro', R0[0], R0[2], 1.0, { d: 230 }), wide = cEnc(150, 1250, 1.0, -260, 0, 150, -220);
  camSet(planoTP(t, [[S.A, wide], [S.cafe, two], [S.cree, lina], [S.cree + 2.5, ram], [S.cree + 4.8, two], [S.miedo, lina], [S.mira, t2 => camKeys(t2, [[S.mira, two], [S.END, push(two, 1.12)]])]]));
  fill('#000');
  drawAlmaFuera(t, { neon: 1, lit: .7, rain: 1, items: put_ => {
    vecTP(put_, t, 'lina', { happy: win(t, S.cafe + 1.2, S.cree), sad: t > S.miedo, blush: t > S.mira }, L0[0], L0[2], { flip: true, after: () => { paraguasAbiertoPR(t, L0[0] - 16, L0[2] - 3, 1.35, { gotea: true }); if (t > S.cafe + .6) cafePR(t, L0[0] - 10, 26, L0[2] - 4, .9); } });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(rw > 0 && rw < 1 ? waddle(t) : {}) }), rp[0], rp[1], { flip: false, after: () => { if (t < S.cafe + .6) cafePR(t, rp[0] + 14, 22, rp[1] - 3, .9); placaTP(rp[0] - 4, 20, rp[1] - 1, 1); } });
  } });
  postFx(t, { tone: [200, 206, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
/* ---------- el fiscal en la jaula: la puerta que se queda abierta ---------- */
function sceneFiscalPR(t) { T_TP = t; SOL.on = 1; const S = QFIS, entra = seg(t, S.A, S.entra + .6), tx = lerp(600, -470, entra), tz = lerp(700, 900, entra), sale = seg(t, S.sale, S.sale + 2.4), sx = lerp(-470, 650, sale), sz = lerp(900, 700, sale),
    open = seg(t, S.clic, S.clic + .6) * .32, levanta = seg(t, S.sola + 2.5, S.sola + 6.5), sienta = seg(t, S.sola + 8, S.sola + 9);
  const cage = cEnc(-560, 980, 2.0, -80, 50, 560, -130), tri = cuTP('trizas', -470, 900, .82, { d: 300 }), rosa = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 }), cand = cEnc(-560, 945, 6.0, -70, 0, 830, -80),
    sola = cEnc(-600, 1000, 2.6, -70, 60, 690, -110);
  camSet(planoTP(t, [[S.A, cage], [S.entra + 1.2, tri], [S.entra + 2.3, rosa], [S.entra + 4.1, tri], [S.coche - .2, cage], [S.coche + 3.4, tri], [S.necesaria + 1.4, rosa], [S.clic, cand], [S.descuido, tri], [S.sale, cage],
    [S.sola, t2 => camKeys(t2, [[S.sola, cage], [S.sola + 7, sola], [S.END, push(sola, 1.1)]])]]));
  fill('#000'); NOCHE_AZUL_TP = 1;
  const ux = ALMA_PR.UMBRAL, rX = lerp(ALMA_PR.ROSA.x, ux.x, levanta), rZ = lerp(ALMA_PR.ROSA.z, ux.z, levanta), dePie = t > S.sola + 2.5;
  drawAlma(t, { mode: 'noche', lamps: .1, board: 0, hour: 11.9, cellOpen: open, rain: 1, items: put_ => {
    jaulaCosasPR(put_, t); put_(AL.ZB - 3, () => corchoPR(t, 1));
    const f = { sad: t > S.descuido, wide: win(t, S.coche, S.coche + 1.6) || win(t, S.clic, S.clic + 1.4), ...(levanta > 0 && levanta < 1 ? andarTP(t) : {}) };
    if (!dePie) rosaPR(put_, t, f); else { rosaPR(put_, t, f, { at: { x: rX, z: rZ }, y: -sienta * 12 });
      put_(ALMA_PR.ROSA.z + 12, () => box3({ x0: ALMA_PR.ROSA.x - 24, x1: ALMA_PR.ROSA.x + 24, y0: -30, y1: 0, z0: ALMA_PR.ROSA.z - 14, z1: ALMA_PR.ROSA.z + 22 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] })); }
    if (t > S.coche + 1) put_(944, () => notaCochePR(-600, 70, 944, 1));
    if (t < S.sale + 2.4) { const x = t < S.sale ? tx : sx, z = t < S.sale ? tz : sz; trizasDibPR(put_, t, { smug: win(t, S.descuido, S.sale) || win(t, S.necesaria, S.clic), talk: hablaTP('trizas', t), señala: win(t, S.coche, S.coche + 1.2), ...((entra > 0 && entra < 1) || (sale > 0 && sale < 1) ? andarTP(t) : {}) }, { x, z }); }
  } }); NOCHE_AZUL_TP = 0;
  if (win(t, S.coche + .4, S.coche + 3.2)) notaCocheInsertoPR(t, pulsoTP(t, S.coche + .4, S.coche + 3.2, .2, .3));
  postFx(t, { tone: [196, 206, 255], vig: .66 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - 1.2) fadeTo('#000', seg(t, S.END - 1.2, S.END));
}
/* ---------- el amanecer: la jaula abierta y Rosa dormida en el umbral, por dentro ---------- */
function sceneAmanecerPR(t) { T_TP = t; SOL.on = 1; const S = QAMA, w = seg(t, S.A + .6, S.manta + 1.8), rx = lerp(300, -470, w), rz = lerp(640, 905, w), cubre = t > S.manta + 2.6, U = ALMA_PR.UMBRAL;
  const wide = cEnc(-200, 900, .95, -130, 70, 140, -160), cage = cEnc(-540, 980, 2.1, -70, 50, 580, -120), rosa = cuTP('rosa', U.x, U.z, 1.0, { y: -12, d: 230 }), ram = cuTP('ramiro', -470, 905, .95, { d: 240 }), lina = cuTP('lina', 470, 720, .95, { d: 240 });
  camSet(planoTP(t, [[S.A, wide], [S.manta + 1.8, cage], [S.manta + 3.0, lina], [S.noido, rosa], [S.noido + 1.6, ram], [S.prisa, rosa], [S.papel, ram]]));
  fill('#000');
  drawAlma(t, { mode: 'dia', shaft: .17, board: 0, hour: 7, cellOpen: .32, items: put_ => {
    jaulaCosasPR(put_, t); put_(AL.ZB - 3, () => corchoPR(t, 1));
    put_(ALMA_PR.ROSA.z + 12, () => box3({ x0: ALMA_PR.ROSA.x - 24, x1: ALMA_PR.ROSA.x + 24, y0: -30, y1: 0, z0: ALMA_PR.ROSA.z - 14, z1: ALMA_PR.ROSA.z + 22 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] }));
    rosaPR(put_, t, { sleep: t < S.noido - .4, sad: t > S.prisa }, { at: U, y: -12, after: () => { if (cubre) mantaPR(U.x, 8, U.z - 2, 1); } });
    if (t < S.papel + .6) put_(944, () => notaCochePR(-600, 70, 944, 1));
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(w > 0 && w < 1 ? waddle(t) : {}) }), rx, rz, { flip: true, after: () => { placaTP(rx + 4, 20, rz - 1, 1); if (t > S.papel + .6) notaCochePR(rx - 16, 26, rz - 2, .9); } });
    if (win(t, S.manta + 2.4, S.noido + 4)) vecTP(put_, t, 'lina', { sad: true }, 470, 720, { flip: true, after: () => { const p = PJ(450, -20, 718), s = PS(718); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
  } });
  if (win(t, S.papel + .4, S.END - .2)) notaCocheInsertoPR(t, pulsoTP(t, S.papel + .4, S.END - .2, .2, .2) * .9);
  postFx(t, { tone: [255, 232, 214], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
