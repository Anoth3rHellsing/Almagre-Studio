/* =====================================================================
   ¡PROTESTO! · ACTO III · LA NOCHE: Ramiro estudia la Carta junto a la jaula, el café de Lina, la caja de Botones (poca cosa: no hizo
   copias), el resto en el cajón de Rosa del cuartel de A.G.U.A., inundado: la laguna (Lina no puede mojarse) y el buceo; el fiscal en la
   jaula (la puerta abierta) y el amanecer (Ramiro vuelve empapado con el sobre plastificado)
   ===================================================================== */
const NOC_PR = { RAM: { x: -400, z: 880 }, LINA0: { x: 700, z: 640 }, LINA: { x: 400, z: 700 }, CAFE: { x: 350, z: 690 }, CAUDAL: { x: -250, z: 830 } };
/* la Carta de Almagre en pequeño, en las alas de Ramiro */
function librilloPR(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(120,40,36)'; ctx.fillRect(p[0] - 9 * s, p[1] - 6 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgb(240,228,196)'; ctx.fillRect(p[0] - 8 * s, p[1] - 5 * s, 7.5 * s, 10 * s); ctx.fillRect(p[0] + .5 * s, p[1] - 5 * s, 7.5 * s, 10 * s); }
function cajonPR(x, z, w = 50, h = 30) { box3({ x0: x - w / 2, x1: x + w / 2, y0: -h, y1: 0, z0: z - 20, z1: z + 20 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] }); }
function sceneNochePR(t) { T_TP = t; SOL.on = 1; const S = QNOC, linaIn = seg(t, S.lina, S.lina + 1.4), linaOut = seg(t, S.lina + 3, S.lina + 4.4), lx = lerp(lerp(NOC_PR.LINA0.x, NOC_PR.LINA.x, linaIn), NOC_PR.LINA0.x, linaOut),
    lz = lerp(lerp(NOC_PR.LINA0.z, NOC_PR.LINA.z, linaIn), NOC_PR.LINA0.z, linaOut), cau = seg(t, S.lina + 4.4, S.caudal), cx = lerp(700, NOC_PR.CAUDAL.x, cau), cz = lerp(760, NOC_PR.CAUDAL.z, cau),
    sale = seg(t, S.sale - .2, S.END), rX = lerp(NOC_PR.RAM.x, 700, sale), rZ = lerp(NOC_PR.RAM.z, 700, sale), dePie = t > S.cuac + .6;
  const wide = cEnc(-260, 940, 1.15, -120, 60, 220, -150), ram = cuTP('ramiro', NOC_PR.RAM.x, NOC_PR.RAM.z, 1.0, { y: 30, d: 230 }), rosa = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 }), dos = cEnc(-510, 960, 2.2, -70, 60, 600, -120),
    lina = cuTP('lina', NOC_PR.LINA.x, NOC_PR.LINA.z, .95, { d: 250 }), cauC = cuTP('caudal', NOC_PR.CAUDAL.x, NOC_PR.CAUDAL.z, .7, { d: 330 }), cor = cEnc(0, AL.ZB, 1.75, -230, 10, AL.ZB - 460, -230);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.porque, wide]])], [S.porque, rosa], [S.junto, ram], [S.junto + 2.2, rosa], [S.risa, dos], [S.lina, lina], [S.lina + 2.6, dos], [S.lina + 3.6, lina],
    [S.caudal, cauC], [S.abre, ram], [S.poco + 1.4, cauC], [S.cajon, rosa], [S.agua, ram], [S.plast, rosa], [S.mira, t2 => camKeys(t2, [[S.mira, cor], [S.cuac, push(cor, 1.08)]])], [S.cuac, ram], [S.sale, wide]]));
  fill('#000'); NOCHE_AZUL_TP = 0;
  drawAlma(t, { mode: 'noche', lamps: [0, .85, 0, 0, 0], board: 0, hour: 11, cellOpen: 0, rain: 1, items: put_ => {
    jaulaCosasPR(put_, t); put_(AL.ZB - 3, () => corchoPR(t, 0));
    rosaPR(put_, t, { happy: win(t, S.junto + 2.2, S.lina + 1), blink: win(t, S.risa, S.risa + .3), sad: win(t, S.cajon, S.mira) });
    put_(NOC_PR.RAM.z + 14, () => cajonPR(NOC_PR.RAM.x, NOC_PR.RAM.z + 4));
    vecTP(put_, t, 'ramiro', ramTP(t, { happy: win(t, S.risa, S.lina), ...(sale > 0 && sale < 1 ? waddle(t) : {}) }), dePie ? rX : NOC_PR.RAM.x, dePie ? rZ : NOC_PR.RAM.z, { y: dePie ? 0 : 30, flip: !dePie, after: () => {
      const yy = dePie ? 0 : 30; if (t < S.abre) librilloPR(NOC_PR.RAM.x - 6, 46, NOC_PR.RAM.z - 2, 1); else if (!dePie) cajaBotonesPR(NOC_PR.RAM.x - 20, 38, NOC_PR.RAM.z - 3, .9, seg(t, S.abre, S.abre + .8)); placaTP((dePie ? rX : NOC_PR.RAM.x) + 4, 20 + yy, (dePie ? rZ : NOC_PR.RAM.z) - 1, 1); } });
    put_(NOC_PR.CAFE.z + 18, () => { cajonPR(NOC_PR.CAFE.x, NOC_PR.CAFE.z, 44, 40); if (t > S.lina + 2.2) cafePR(t, NOC_PR.CAFE.x, 40, NOC_PR.CAFE.z - 4); });
    if (win(t, S.lina, S.lina + 4.4)) vecTP(put_, t, 'lina', { sad: t > S.lina + 1.6, ...((linaIn > 0 && linaIn < 1) || (linaOut > 0 && linaOut < 1) ? andarTP(t) : {}) }, lx, lz, { flip: linaOut < .01, after: () => { if (t < S.lina + 2.2) { cafePR(t, lx - 14, 30, lz - 2, .9); cafePR(t, lx + 14, 30, lz - 2, .9); } else cafePR(t, lx + 14, 30, lz - 2, .9); } });
    if (t > S.lina + 4.4) vecTP(put_, t, 'caudal', { happy: t < S.poco, sad: win(t, S.poco, S.cajon), open: t > S.caudal, spin: Math.floor(t) }, cx, cz, { flip: true, after: () => { if (t < S.abre - .4) cajaBotonesPR(cx + 30, 50, cz - 3, 1); } });
  } });
  /* lo que había en la caja: la nota de Botones (poca cosa) */ if (win(t, S.nota - .2, S.poco + 1.4)) notaBotonesPR(t, pulsoTP(t, S.nota - .2, S.poco + 1.4, .25, .3));
  postFx(t, { tone: [214, 210, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
/* ---------- la laguna: la orilla, de noche y con lluvia; Lina no puede mojarse (hasta aquí llega) y Ramiro se tira ---------- */
const LAG_PR = { LINA: { x: -70, z: 300 }, RAM: { x: 60, z: 296 }, AGUA: { x: 90, z: 560 } };
/* la orilla en primer plano: barro y hierba, un poco por encima del agua */
function orillaPR(put_, t) { put_(345, () => { const P = poly3([[-900, -5, 340], [900, -5, 340], [900, -5, 60], [-900, -5, 60]]); if (P) { const a = PJ(0, -5, 340), b = PJ(0, -5, 60), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(46,52,40)'); g.addColorStop(1, 'rgb(22,26,22)'); ctx.fillStyle = g; ctx.fill(P); }
    const E = poly3([[-900, -5, 340], [900, -5, 340], [900, 4, 344], [-900, 4, 344]]); if (E) { ctx.fillStyle = 'rgb(30,30,26)'; ctx.fill(E); }
    for (let i = 0; i < 70; i++) { const x = -880 + i * 25 + hsh(i, 1) * 12, z = 330 - hsh(i, 2) * 40, h = 14 + hsh(i, 3) * 26, b = PJ(x, -5, z), q = PJ(x + Math.sin(t * 1.6 + i) * 3, -5 - h, z); ctx.strokeStyle = 'rgb(60,82,52)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }); }
function lluviaPantallaPR(t, k = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(200,214,240,${.28 * k})`; ctx.lineWidth = Math.max(1, H / 900); for (let i = 0; i < 90; i++) { const x = ((hsh(i, 1) * W + t * 40) % W), y = ((hsh(i, 2) * H + t * 900 * (.8 + hsh(i, 3) * .4)) % H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 18 * H / 1000); ctx.stroke(); } ctx.restore(); T0(); }
function sceneLagunaPR(t) { T_TP = t; SOL.on = 0; const S = QLAG, salta = seg(t, S.salta, S.salta + 1.1), L0 = LAG_PR.LINA, R0 = LAG_PR.RAM, A = LAG_PR.AGUA;
  const wide = cEnc(0, 420, 1.15, -60, 140, -160, -160), two = cEnc(-5, 298, 2.6, -40, 80, 30, -90), lina = cuTP('lina', L0.x, L0.z, 1.0, { d: 210 }), ram = cuTP('ramiro', R0.x, R0.z, 1.0, { d: 210 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.seguido, wide]])], [S.seguido, two], [S.cree, lina], [S.cree + 2.5, ram], [S.cree + 4.6, two], [S.miedo, lina], [S.mira, t2 => camKeys(t2, [[S.mira, two], [S.cuac, push(two, 1.1)]])], [S.cuac, ram], [S.salta, wide]]));
  fill('#000');
  const rx = lerp(R0.x, A.x, salta), rz = lerp(R0.z, A.z, salta), ry = Math.sin(salta * PI) * 70 - (salta >= 1 ? 40 : 0);
  drawLaguna(t, { items: put_ => { orillaPR(put_, t);
    vecTP(put_, t, 'lina', { sad: win(t, S.miedo, S.cuac), blush: win(t, S.mira, S.cuac + 1), wide: t > S.salta }, L0.x, L0.z, { flip: false, after: () => paraguasAbiertoPR(t, L0.x + 4, L0.z - 3, 1.35, { gotea: true }) });
    if (salta < 1) vecTP(put_, t, 'ramiro', ramTP(t, { feet: salta <= 0, wide: win(t, S.cuac, S.salta) }), rx, rz, { y: ry, flip: true, shadow: salta <= 0, after: () => placaTP(rx - 4, 20 + ry, rz - 1, 1) });
    if (t > S.salta + 1) put_(A.z, () => { const p = PJ(A.x, 0, A.z), s = PS(A.z), u = clamp((t - S.salta - 1) / 1.6); for (let k = 0; k < 3; k++) { const r = (u + k * .3) % 1; ctx.strokeStyle = `rgba(210,232,246,${.7 * (1 - r)})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (20 + r * 120) * s, (6 + r * 30) * s, 0, 0, TAU); ctx.stroke(); }
      if (u < .5) for (let i = 0; i < 14; i++) { const an = i / 14 * PI, h = Math.sin(u * 2 * PI) * 60; const q = PJ(A.x + Math.cos(an) * 40 * (u * 2), -h * (.6 + hsh(i, 1) * .6), A.z); ctx.fillStyle = 'rgba(220,236,250,.8)'; ctx.fillRect(q[0], q[1], 2.5 * s, 4 * s); } });
  } });
  lluviaPantallaPR(t, .8); postFx(t, { tone: [196, 206, 255], vig: .64 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END));
}
/* ---------- el buceo: el cuartel de A.G.U.A., inundado hasta el techo; el cajón central de la mesa de Rosa ---------- */
/* el sobre plastificado de Rejilla (las cartas dentro, la gota en el sello y el brillo del plástico); en el mundo, a la altura y */
function paquetePR(t, x, y, z, k = 1, mojado = 0) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.08 + Math.sin(t * 1.3) * .04);
  ctx.fillStyle = 'rgba(214,232,240,.55)'; ctx.fillRect(-15 * s, -11 * s, 30 * s, 22 * s); ctx.fillStyle = 'rgb(240,232,210)'; ctx.fillRect(-12 * s, -8 * s, 24 * s, 16 * s); ctx.fillStyle = 'rgba(70,60,50,.6)'; for (let i = 0; i < 4; i++) ctx.fillRect(-9 * s, -5 * s + i * 3 * s, 14 * s, 1 * s);
  ctx.fillStyle = 'rgb(60,120,190)'; ctx.beginPath(); ctx.arc(8 * s, 4 * s, 3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-14 * s, -10 * s, 4 * s, 20 * s);
  if (mojado) { ctx.fillStyle = 'rgba(170,210,255,.8)'; ctx.fillRect(-2 * s, 11 * s + ((t * 2) % 1) * 8 * s, 1.6 * s, 3 * s); } ctx.restore(); }
function burbujasPR(t, x, y, z, n = 6, k = 1) { const s = PS(z); for (let i = 0; i < n; i++) { const u = (t * (.7 + hsh(i, 1) * .5) + hsh(i, 2)) % 1, p = PJ(x + Math.sin(t * 3 + i) * 6, -(y + u * 90), z); ctx.strokeStyle = `rgba(220,250,250,${.7 * (1 - u)})`; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.arc(p[0], p[1], (1.5 + hsh(i, 3) * 2.5) * s * k, 0, TAU); ctx.stroke(); } }
function sceneBuceoPR(t) { T_TP = t; const S = QBUC, LV = 330;
  if (t < S.asoma) { SOL.on = 0;
    /* el camino: baja por el tubo del ascensor, cruza la sala hasta la mesa de Rosa, abre el cajón, coge el sobre y sube */
    const K = [[S.A, -480, 300, 660], [S.nada, -470, 150, 640], [S.cajon, -190, 70, 588], [S.sube, -190, 70, 588], [S.asoma, -480, 330, 640]], seg_ = () => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x0, y0, z0] = K[i], [b, x1, y1, z1] = K[i + 1], u = sm(clamp((t - a) / (b - a))); return [lerp(x0, x1, u), lerp(y0, y1, u), lerp(z0, z1, u)]; }, [x, y, z] = seg_();
    const wide = cEnc(-120, 640, .95, -150, 60, -80, -170), mesa = cEnc(-190, 610, 2.4, -60, 50, 360, -110), cu = cEnc(-190, 590, 4.2, -70, 20, 470, -80);
    camSet(planoTP(t, [[S.A, wide], [S.cajon - .4, mesa], [S.coge - .2, cu], [S.sube, t2 => camKeys(t2, [[S.sube, mesa], [S.asoma, push(wide, .95)]])]]));
    fill('#000'); const op = seg(t, S.cajon + .4, S.cajon + 1.6) * (1 - seg(t, S.sube + .4, S.sube + 1.2)), tiene = t > S.coge + .4;
    cuartelV2(t, { lv: LV, off: 1, placa: true, items: put_ => { mesaRosa(t, op, 0);
      put_(z - 1, () => { const sw = Math.sin(t * 6) * 3; pxDraw('ramiro', ramTP(t, { feet: false, step: Math.floor(t * 4) % 2 }), x + sw, y, z, { flip: x < -300 ? false : t > S.sube }); placaTP(x + sw + 4, y + 20, z - 1, 1);
        if (tiene) paquetePR(t, x + sw - 14, y + 14, z - 2, 1); burbujasPR(t, x + sw + 6, y + 40, z - 2, 5); });
      if (op > .5 && !tiene) put_(589, () => paquetePR(t, -190, 52, 590, 1)); } });
    aguaDentro(t, LV); postFx(t, { tone: [170, 220, 220], vig: .7 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.asoma - .6) fadeTo('#000', seg(t, S.asoma - .6, S.asoma)); return; }
  /* asoma en la laguna con el sobre en alto; Lina, en la orilla */ SOL.on = 0; const L0 = LAG_PR.LINA, A = LAG_PR.AGUA, up = seg(t, S.asoma, S.asoma + 1.2);
  const two = cEnc(10, 420, 1.9, -40, 90, -10, -100), ram = cEnc(A.x, A.z, 2.6, -30, 70, 300, -60), lina = cuTP('lina', L0.x, L0.z, 1.0, { d: 210 });
  camSet(planoTP(t, [[S.asoma, two], [S.ybien, lina], [S.prueba, ram], [S.vamos, lina], [S.vamos + 2.2, two]])); fill('#000');
  drawLaguna(t, { heads: [['ramiro', A.x, A.z, up, ramTP(t, { feet: false, wet: true })]], items: put_ => { orillaPR(put_, t);
    vecTP(put_, t, 'lina', { wide: t < S.prueba, happy: t > S.prueba }, L0.x, L0.z, { after: () => paraguasAbiertoPR(t, L0.x + 4, L0.z - 3, 1.35, { gotea: true }) });
    if (up > .6) put_(A.z - 2, () => paquetePR(t, A.x + 26, 46 * up, A.z - 2, 1.3, 1)); } });
  lluviaPantallaPR(t, .8); postFx(t, { tone: [196, 206, 255], vig: .64 }); fadeTo('#000', 1 - seg(t, S.asoma, S.asoma + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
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
    jaulaCosasPR(put_, t); put_(AL.ZB - 3, () => corchoPR(t, 0));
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
    vecTP(put_, t, 'ramiro', ramTP(t, { wet: true, ...(w > 0 && w < 1 ? waddle(t) : {}) }), rx, rz, { flip: true, after: () => { placaTP(rx + 4, 20, rz - 1, 1); if (t < S.papel + .6) paquetePR(t, rx - 18, win(t, S.ensena, S.prisa) ? 46 : 26, rz - 2, 1, 1); if (t > S.papel + .6) notaCochePR(rx - 16, 26, rz - 2, .9); } });
    if (win(t, S.manta + 2.4, S.noido + 4)) vecTP(put_, t, 'lina', { sad: true }, 470, 720, { flip: true, after: () => { const p = PJ(450, -20, 718), s = PS(718); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
  } });
  if (win(t, S.papel + .4, S.END - .2)) notaCocheInsertoPR(t, pulsoTP(t, S.papel + .4, S.END - .2, .2, .2) * .9);
  postFx(t, { tone: [255, 232, 214], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
