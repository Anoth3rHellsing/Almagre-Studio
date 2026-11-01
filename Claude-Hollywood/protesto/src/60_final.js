/* =====================================================================
   ¡PROTESTO! · EL EPÍLOGO (A.L.M.A., la jaula abierta y el catre; el secreto de Teo en la puerta, bajo la lluvia), LA JUNTA Y EL CARTEL
   ===================================================================== */
const EPI_PR = { CATRE: { x: 150, z: 930 }, RAM: { x: 150, z: 932 }, TEO: { x: -300, z: 860 }, VAL: { x: -190, z: 840 }, LINA: { x: 280, z: 870 } };
/* la puerta de A.L.M.A. por fuera, abierta: la luz de dentro y, al fondo, Rosa en su umbral y Ramiro en el catre (pequeños) */
function puertaAbiertaPR(t, k = 1) { const z = ALF.Z - 1, a = PJ(ALF.DOOR[0] + 10, ALF.DOOR[2] + 10, z), b = PJ(ALF.DOOR[1] - 10, 0, z); ctx.save(); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(150,110,70)'); g.addColorStop(1, 'rgb(230,180,110)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.restore(); T0(); LGT(PJ(0, -150, z)[0], PJ(0, -150, z)[1], 260 * PS(z), '255,200,130', .4 * k); }
/* (después de la lista: los dos, pequeños y al fondo, por encima de las cabezas de Teo y Valeria) */
function puertaFondoPR(t) { const z = ALF.Z - 1, a = PJ(ALF.DOOR[0] + 10, ALF.DOOR[2] + 10, z), b = PJ(ALF.DOOR[1] - 10, 0, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); const base = b[1] - (b[1] - a[1]) * .4, w = b[0] - a[0];
  /* (dibujados a escala de «muy al fondo»: medio tamaño) */ spriteEnPantallaPR('rosa', { happy: true }, toPx([a[0] + w * .3, base])[0], toPx([0, base])[1], Math.max(2, Math.round(pxCell('rosa', z) * .7)));
  spriteEnPantallaPR('ramiro', { spy: true, feet: true }, toPx([a[0] + w * .72, base])[0], toPx([0, base])[1], Math.max(2, Math.round(pxCell('ramiro', z) * .7)));
  ctx.restore(); T0(); }
function periodicoPR(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(226,224,214)'; ctx.beginPath(); ctx.moveTo(p[0] - 24 * s, p[1] + 6 * s); ctx.lineTo(p[0], p[1] - 8 * s); ctx.lineTo(p[0] + 24 * s, p[1] + 6 * s); ctx.fill(); ctx.fillStyle = 'rgba(60,60,70,.6)'; ctx.fillRect(p[0] - 14 * s, p[1] - 1 * s, 12 * s, 1.4 * s); ctx.fillRect(p[0] + 3 * s, p[1] + 1 * s, 10 * s, 1.4 * s); }
function sceneEpilogoPR(t) { T_TP = t; SOL.on = 1; const S = QEPI, fuera = win(t, S.fervor, S.arrep), U = ALMA_PR.UMBRAL, catre = seg(t, S.A + .8, S.catre + 3), lIn = seg(t, S.paraguas - 1.6, S.paraguas), lOut = seg(t, S.sale, S.sale + 3);
  if (fuera) { /* la puerta, bajo la lluvia */ const Pl = alfP(1, 420, 0, 170), lw = seg(t, S.fervor - .2, S.mira), lx = lerp(alfP(1, 120, 0, 160)[0], Pl[0], lw), lz = lerp(alfP(1, 120, 0, 160)[2], Pl[2], lw), van = seg(t, S.van, S.arrep);
    const two = cEnc(0, 1200, 2.1, -80, 80, 760, -120), val = cuTP('valeria', 40, 1200, 1.0, { d: 260 }), todo = cEnc(220, 1180, 1.25, -150, 40, 380, -170), teo = cuTP('teo', -40, 1196, .9, { d: 280 });
    camSet(planoTP(t, [[S.fervor, two], [S.susurro, t2 => camKeys(t2, [[S.susurro, two], [S.que, push(two, 1.08)]])], [S.que, val], [S.que + 1, teo], [S.mira, t2 => camKeys(t2, [[S.mira, todo], [S.ohhh, push(todo, 1.04)]])], [S.ohhh, val], [S.asiente, teo], [S.mejor, val], [S.van, todo]]));
    fill('#000');
    drawAlmaFuera(t, { neon: 1, lit: .9, rain: 1, items: put_ => {
      put_(ALF.Z - 40, () => puertaAbiertaPR(t));
      const sus = win(t, S.susurro, S.que), tx = -40 + van * -260, vx = 40 + van * -260;
      vecTP(put_, t, 'teo', { happy: win(t, S.fervor, S.susurro), wide: win(t, S.que, S.mira), ...(van > 0 && van < 1 ? andarTP(t) : {}) }, tx + (sus ? 18 : 0), 1196, { flip: !sus && !(van > 0), after: () => { if (sus) { const p = PJ(tx + 34, -70, 1194), s = PS(1194); ctx.fillStyle = 'rgb(250,248,242)'; ctx.fillRect(p[0] - 5 * s, p[1] - 5 * s, 10 * s, 12 * s); } } });
      vecTP(put_, t, 'valeria', { happy: win(t, S.fervor, S.susurro) || t > S.mejor, wide: win(t, S.que, S.mejor), laugh: t > S.van, ...(van > 0 && van < 1 ? andarTP(t) : {}) }, vx, 1198, { flip: win(t, S.mira, S.ohhh) || van > 0 });
      vecTP(put_, t, 'lina', { sad: true, ...(lw > 0 && lw < 1 ? andarTP(t) : {}) }, lx, lz, { flip: lw >= 1, after: () => periodicoPR(lx, 62, lz - 2, 1.1) });
      if (win(t, S.mira + 1, S.ohhh + 1)) { signoTP('valeria', {}, vx, 0, 1198, '!', 1, '255,240,120'); }
    }, fx: () => { if (t < S.van + .5) puertaFondoPR(t); } });
    if (win(t, S.susurro, S.que)) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const u = ((t - S.susurro) * .8 + i / 3) % 1; ctx.globalAlpha = .6 * Math.sin(u * PI); ctx.fillStyle = '#fff'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('psss', W * .5 + i * 30 * k, H * (.35 - u * .1)); } ctx.restore(); T0(); }
    postFx(t, { tone: [206, 210, 255], vig: .6 }); if (t > S.arrep - .6) fadeTo('#000', seg(t, S.arrep - .6, S.arrep)); return; }
  /* dentro de A.L.M.A. */ const wide = cEnc(-160, 900, 1.0, -120, 60, 200, -150), rosa = cuTP('rosa', U.x, U.z, 1.0, { d: 240 }), ram = cuTP('ramiro', EPI_PR.RAM.x, EPI_PR.RAM.z, 1.0, { y: 42, d: 230 }), teo = cuTP('teo', EPI_PR.TEO.x, EPI_PR.TEO.z, .85, { d: 300 }),
    lina = cEnc(215, 900, 1.9, -60, 70, 520, -110), fin = cEnc(-200, 960, 1.35, -110, 50, 380, -150);
  camSet(planoTP(t, [[S.A, wide], [S.cocina, teo], [S.cocina + 2.1, rosa], [S.paraguas - 1.6, wide], [S.paraguas, lina], [S.paraguas + 2.4, ram], [S.sale, t2 => camKeys(t2, [[S.sale, wide], [S.fervor, push(wide, 1.05)]])],
    [S.arrep, rosa], [S.arrep + 2.75, ram], [S.ahora - .5, rosa], [S.final, t2 => camKeys(t2, [[S.final, fin], [S.END, push(fin, .95)]])]]));
  fill('#000'); NOCHE_AZUL_TP = 0;
  const apaga = t > S.final + 2.4 ? 0 : 1, conLina = t < S.sale + 3, paraguas = t > S.paraguas + .8;
  drawAlma(t, { mode: 'noche', lamps: [0, .8 * apaga, 0, 0, .5 * apaga], board: 0, hour: 10, cellOpen: 1, rain: 1, items: put_ => {
    jaulaCosasPR(put_, t, { radio: .6 }); put_(AL.ZB - 3, () => corchoPR(t, 1));
    rosaPR(put_, t, { happy: win(t, S.cocina + 2.1, S.paraguas) || t > S.ahora, sad: win(t, S.arrep, S.ahora) }, { at: U });
    put_(EPI_PR.CATRE.z + 30, () => { if (catre > .02) { const k = catre; box3({ x0: EPI_PR.CATRE.x - 90 * k, x1: EPI_PR.CATRE.x + 90 * k, y0: -42, y1: -34, z0: EPI_PR.CATRE.z - 34, z1: EPI_PR.CATRE.z + 34 }, { front: [70, 96, 70], top: [96, 128, 92] }); if (k > .98) catrePR(t, EPI_PR.CATRE.x, EPI_PR.CATRE.z); } });
    if (paraguas) put_(EPI_PR.CATRE.z + 40, () => paraguasAbiertoPR(t, EPI_PR.CATRE.x + 120, EPI_PR.CATRE.z + 30, 1.3, { gotea: true }));
    ramiroSalaPR(put_, t, { ...(catre > 0 && catre < 1 ? waddle(t) : {}), blink: win(t, S.final + 3, S.END) }, catre < 1 ? lerp(-100, EPI_PR.RAM.x, catre) : EPI_PR.RAM.x, EPI_PR.RAM.z, { y: catre >= 1 ? 42 : 0, flip: true });
    if (t < S.fervor) { vecTP(put_, t, 'teo', { happy: t > S.cocina + 2.1 }, EPI_PR.TEO.x, EPI_PR.TEO.z, { flip: true }); vecTP(put_, t, 'valeria', { happy: true }, EPI_PR.VAL.x, EPI_PR.VAL.z, { flip: true }); }
    if (conLina && t > S.paraguas - 1.6) { const lx = lerp(lerp(700, EPI_PR.LINA.x, lIn), 760, lOut); vecTP(put_, t, 'lina', { happy: win(t, S.paraguas, S.sale), sad: t > S.sale, ...((lIn > 0 && lIn < 1) || (lOut > 0 && lOut < 1) ? andarTP(t) : {}) }, lx, EPI_PR.LINA.z, { flip: lOut <= 0,
      after: () => { if (!paraguas) { const p = PJ(lx - 18, -20, EPI_PR.LINA.z - 2), s = PS(EPI_PR.LINA.z); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } } }); }
  } });
  postFx(t, { tone: [220, 214, 255], vig: .62 }); if (t < S.A + 1) fadeTo('#000', 1 - seg(t, S.A, S.A + 1)); if (win(t, S.arrep, S.arrep + .6)) fadeTo('#000', 1 - seg(t, S.arrep, S.arrep + .6)); if (t > S.END - 1.4) fadeTo('#000', seg(t, S.END - 1.4, S.END));
}
/* ---------- la Junta ---------- */
function sceneJuntaFinPR(t) { T_TP = t; SOL.on = 0; const S = QJUN;
  camSet(camKeys(t, [[S.A, cEnc(0, 600, 1.5, -150, 40, -60, -170)], [S.END, cEnc(0, 600, 1.85, -150, 40, 70, -170)]])); fill('#000');
  drawJuntaAP(t, { items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); } });
  if (t > S.gota) { const k = insK(), g = seg(t, S.gota, S.gota + 1.2); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(60,110,170,.95)'; ctx.beginPath(); ctx.ellipse(W / 2, H * (.28 + g * .52), 6 * k, 9 * k, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END));
}
/* ---------- el cartel: la sala de plenos al sol, vacía; el bocadillo ---------- */
function sceneCartelPR(t) { T_TP = t; SOL.on = 1; const S = QCAR, k = insK(), a = t - S.A;
  camSet(camKeys(t, [[S.A, cEnc(0, 1240, 1.0, -230, -60, -560, -230)], [S.END, cEnc(0, 1240, 1.12, -230, -60, -480, -230)]])); fill('#000');
  drawSalaPR(t, { hour: 18, sol: 1, lamps: .3, });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, H * .45, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.82)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (a > 1.6) bocadilloPR(t, { t0: S.A + 1.6, t1: S.END, txt: '¡PROTESTO!', tam: 'xl', x: .5, y: .66 });
  titleText('RAMIRO LAGOS VOLVERÁ…', W / 2, H * .93, 30 * k, '#ffe0a0', { a: clamp((a - 6) / 1), spacing: 6 * k });
  postFx(t, { tone: [255, 236, 214], vig: .55 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.4));
}
