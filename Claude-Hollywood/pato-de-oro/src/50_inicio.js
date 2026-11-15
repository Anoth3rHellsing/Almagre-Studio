/* =====================================================================
   EL PATO DE ORO · LOS TIEMPOS, EL PRÓLOGO (la Junta y el sótano) Y LOS TÍTULOS
   ===================================================================== */
const PRO = { A: 0, IN: [1.0, 3.0], NUBE: 9.6, OUT: [21.6, 23.6], CUT: 24.0, LIFT: [24.2, 27.4], GATE: [27.4, 28.4], STEP: [28.6, 30.4], FIND: 31.0, INS: [32.0, 37.8], ORO: 38.6, CLAC: 43.4, END: 45.0 };
const TITE = { A: 45.0, END: 57.0 };
const INA = { A: 57.0, DISC: 61.4, MONEDA: [69.6, 73.2], TREM: [80.4, 85.8], CLAC: 85.8, CINTA: 90.6, WALKF: [91.6, 93.4], CORTE: 93.8, VEIL: [94.4, 96.2], MIC: [100.4, 101.8], APL: 103.6, FLASH: 116.6, NOCHE: [120.6, 124.0], END: 124.0 };
const ROB = { A: 124.0, TRUCK: [126.6, 131.0], BEC: 132.0, CAUDAL: [133.4, 135.4], GRUA: [140.6, 147.0], PAPEL: 148.0, GO: [150.4, 156.4], PIO: 157.0, END: 160.0 };
const CTL = { A: 160.0, TUBE: [160.2, 162.6], RECIBO: [164.6, 170.0], FICHA: [170.2, 192.0], POSTAL: [198.2, 202.0], LAB: [204.6, 206.0], SPRAY: 212.8, END: 220.0 };
const EQU = { A: 220.0, LINA: [220.0, 232.0], BEIGE: [232.0, 244.0], FERMIN: [244.0, 258.0], PLAN: [258.0, 290.0], RADIO: [275.4, 284.0], END: 290.0 };
const CEB = { A: 290.0, MOSCA: [293.4, 296.0], TRUCK: [300.6, 305.0], LUPA: [306.0, 318.0], TOC: [310.4, 311.4], GRUA: [323.4, 331.0], GO: [331.6, 335.0], END: 340.0 };
const CAM_ = { A: 340.0, DENTRO: [347.6, 354.0], TANDEM: [354.0, 365.0], END: 365.0 };
const BOV = { A: 365.0, BEC: [365.0, 369.0], TURN: [[394.0, 397.0], [400.0, 403.4], [406.0, 410.2]], OFFICE: [412.6, 415.4], BAJA: [416.6, 418.6], COGE: [419.6, 421.4], END: 430.0 };
const LAS = { A: 430.0, IN: [430.0, 440.0], REB: 440.6, PIPS: [445.8, 448.4, 451.0, 453.6], VENT: [455.6, 457.4], FUERA: [462.0, 476.0], RUN: [476.0, 482.0], MOSCA: 481.0, END: 490.0 };
const FOS = { A: 490.0, ACHIS: 490.6, CAUDAL: [491.0, 493.0], SALTA: 506.6, BAJO: [507.6, 518.0], SUBE: 518.0, CSALTA: 521.0, CBAJO: [521.8, 527.0], GANCHO: [527.0, 531.0], TIRAN: [531.0, 536.0], FERMIN: [536.6, 545.6], CLAC: 541.6, ABRE: 546.0, SALEN: [559.6, 565.0], END: 565.0 };
const EPI = { A: 565.0, END: 597.0 };
const CAR = { A: 597.0, END: 612.0 };
/* boca: ¿está hablando ahora este personaje? (según los diálogos) */
function epHabla(who, t) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
const andar = (t, per = .3) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 1, legR: st % 2 ? 1 : 0 }; };
/* ---------- el prólogo: la pantalla de la Junta con «la nube» ---------- */
function scrNube(t) { return (g, w, h) => { g.fillStyle = 'rgb(14,18,28)'; g.fillRect(0, 0, w, h); const u = clamp((t - PRO.NUBE) / .8);
  if (u <= 0) { g.fillStyle = 'rgb(206,166,70)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('TESORERÍA · CAJA FUERTE Nº 1', w / 2, h / 2 - 10); g.fillStyle = 'rgb(170,200,255)'; g.font = '700 11px "Space Mono", monospace'; g.fillText('EN SERVICIO DESDE 1962', w / 2, h / 2 + 12); return; }
  const cx = w / 2, cy = h * .46 - Math.sin(t * 2) * 4, R = 40 * (.6 + .4 * u); g.fillStyle = 'rgb(236,244,255)'; for (const [dx, dy, r] of [[-40, 8, .8], [0, -8, 1.1], [42, 6, .85], [-70, 22, .6], [72, 22, .6]]) { g.beginPath(); g.arc(cx + dx * u, cy + dy * u, R * r, 0, TAU); g.fill(); } g.fillRect(cx - 80 * u, cy + 10, 160 * u, 26 * u);
  g.fillStyle = 'rgb(40,50,70)'; g.fillRect(cx - 16, cy - 2, 5, 7); g.fillRect(cx + 11, cy - 2, 5, 7); g.strokeStyle = 'rgb(40,50,70)'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy + 8, 12, .2, PI - .2); g.stroke();
  g.fillStyle = 'rgb(120,200,255)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('SINERGIA · AHORA EN LA NUBE', cx, h - 22);
  for (let i = 0; i < 8; i++) { const x = (hsh(i, 1) * w + t * 30) % w, y = h * .1 + hsh(i, 2) * h * .2; g.fillStyle = 'rgba(255,214,90,.8)'; g.font = '700 12px "Space Mono", monospace'; g.fillText('€', x, y + Math.sin(t * 3 + i) * 4); } }; }
/* el periódico de Almagre (inserto a pantalla completa) */
function insPeriodico(t, a = 1) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.025 + Math.sin(t * .6) * .006);
  const w = 900 * k, h = 640 * k; ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.fillStyle = 'rgb(236,230,214)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(40,36,32)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${56 * k}px "Playfair Display", serif`; ctx.fillText('El Eco de Almagre', 0, -h / 2 + 60 * k);
  ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 100 * k, w - 60 * k, 3 * k); ctx.font = `700 ${12 * k}px "Space Mono", monospace`; ctx.fillText('SÁBADO · EDICIÓN ESPECIAL · 1 MONEDA', 0, -h / 2 + 116 * k); ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 128 * k, w - 60 * k, 1.5 * k);
  ctx.font = `${66 * k}px "Bebas Neue", sans-serif`; ctx.fillText('¡EL PUEBLO INAUGURA EL PATO DE ORO!', 0, -h / 2 + 182 * k);
  /* la foto: la estatua con banderines */ const fx = -w / 2 + 40 * k, fy = -h / 2 + 228 * k, fw = 420 * k, fh = 330 * k; ctx.fillStyle = 'rgb(190,182,166)'; ctx.fillRect(fx, fy, fw, fh); ctx.fillStyle = 'rgb(160,150,134)'; ctx.fillRect(fx, fy + fh * .7, fw, fh * .3);
  ctx.fillStyle = 'rgb(220,214,200)'; ctx.fillRect(fx + fw * .38, fy + fh * .5, fw * .24, fh * .3); const c = elencoCanvas('estatua', { spy: true, feet: true, chop: true }), cs = Math.max(1, Math.round(fh * .3 / c.height)); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, fx + fw / 2 - c.width * cs / 2, fy + fh * .5 - c.height * cs, c.width * cs, c.height * cs);
  ctx.strokeStyle = 'rgb(120,110,100)'; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.moveTo(fx, fy + 30 * k); ctx.quadraticCurveTo(fx + fw / 2, fy + 80 * k, fx + fw, fy + 30 * k); ctx.stroke();
  ctx.fillStyle = 'rgb(60,56,50)'; ctx.font = `italic 600 ${14 * k}px "Playfair Display", serif`; ctx.fillText('La estatua, de oro macizo, en la Plaza Mayor.', fx + fw / 2, fy + fh + 22 * k);
  ctx.textAlign = 'left'; ctx.font = `${15 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(50,46,40)';
  ['Almagre rinde homenaje a Ramiro Lagos,', 'el pato del estanque, por salvar el pueblo', 'cuatro veces (cinco, con lo del ascensor).', '', 'La estatua es de oro macizo y pesa', 'lo que pesa el cariño de un pueblo.', '', 'Inauguración: sábado, 18:00.', 'Habrá banda, helados y discurso', 'del alcalde, Don Próspero Copete.'].forEach((s, i) => ctx.fillText(s, 60 * k, -h / 2 + (250 + i * 30) * k));
  ctx.restore(); T0(); }
function sceneProlog(t) {
  if (t < PRO.CUT) {
    const iu = sm(seg(t, ...PRO.IN)), out = seg(t, ...PRO.OUT), cx = lerp(-620, -270, iu) + lerp(0, -560, out), wide = cEnc(0, 560, 1.4, -110, 40, -150, -120), scr = cEnc(0, JU.ZB - 40, 2.6, -185, 40, 300, -150), cau = cEnc(-250, 380, 3.6, -60, 50, 100, -80), junta = cEnc(-90, 600, 2.4, -100, 40, 100, -110);
    SOL.on = 0; camSet(t < PRO.IN[1] ? wide : t < 8.8 ? junta : t < 12.4 ? push(scr, 1 + seg(t, 8.8, 12.4) * .08) : t < 15.0 ? cau : t < 18.4 ? junta : t < PRO.OUT[0] ? push(cau, 1.12) : wide); fill('#000');
    drawJunta(t, { screen: scrNube(t),
      items: put_ => {
        for (const [x, z, e] of [[-150, 600, 0], [0, 700, 1], [150, 600, 2]]) put_(z, () => juntaSil(x, 0, z, 1, .7 + .3 * Math.sin(t * 2 + e)));
        actor(put_, 'caudal', { open: t < 8.6, talk: epHabla('caudal', t), sad: t > 18.4, wide: win(t, 10.2, 12.6), spin: Math.floor(t * 1.4), ...(iu > 0 && iu < 1 || out > 0 ? andar(t) : {}), blink: blinkAt(t, 9) }, cx, 0, 380, { flip: out > 0 });
        for (const [i, x0] of [[0, 260], [1, 330]]) if (out > 0) actor(put_, 'becario', { blink: blinkAt(t, 3 + i), ...andar(t + i * .1, .25) }, x0 + lerp(0, -900, out), 0, 300 + i * 40, { flip: true });
      } });
    postFx(t, { tone: [214, 220, 255], vig: .6 });
    fadeTo('#000', 1 - seg(t, 0, 1.6)); if (t > PRO.CUT - .5) fadeTo('#000', seg(t, PRO.CUT - .5, PRO.CUT)); return; }
  /* el sótano */
  if (win(t, ...PRO.INS)) { fill('#141414'); insPeriodico(t, clamp((t - PRO.INS[0]) / .4) * (1 - seg(t, PRO.INS[1] - .3, PRO.INS[1]))); return; }
  const L = sm(seg(t, ...PRO.LIFT)), step = seg(t, ...PRO.STEP), cz = lerp(1040, 760, sm(step)), wide = cEnc(0, 900, 2.0, -140, 40, 150, -110), close = cEnc(0, 760, 3.8, -60, 60, 200, -80);
  SOL.on = 0; camSet(t < PRO.INS[0] ? wide : t < PRO.CLAC ? push(close, 1 + seg(t, PRO.INS[1], PRO.CLAC) * .12) : shake(push(close, 1.14), t, win(t, PRO.CLAC, PRO.CLAC + .3) ? .4 : 0));
  drawSotano(t, { lift: L, gate: 1 - seg(t, ...PRO.GATE),
    items: put_ => {
      const yy = t < PRO.LIFT[1] ? 330 * (1 - L) : 0;
      actor(put_, 'caudal', { sad: t < PRO.ORO, wide: win(t, PRO.INS[1], PRO.ORO + .6), happy: t > PRO.CLAC + .4, talk: epHabla('caudal', t), shine: t > PRO.CLAC, spin: t > PRO.CLAC - 1 ? Math.floor(t * 6) : 0, ...(step > 0 && step < 1 ? andar(t) : {}), blink: blinkAt(t, 9) }, 0, yy, cz, { shadow: yy < 4 });
      /* el periódico en la caja de la derecha */ if (t < PRO.FIND) put_(840, () => { const p = PJ(110, -2, 840), s = PS(840); ctx.fillStyle = 'rgb(230,224,206)'; ctx.fillRect(p[0] - 20 * s, p[1] - 6 * s, 40 * s, 6 * s); });
      if (t > PRO.INS[1]) put_(cz - 2, () => { const p = PJ(40, -60, cz - 3), s = PS(cz); ctx.fillStyle = 'rgb(230,224,206)'; ctx.fillRect(p[0] - 18 * s, p[1] - 12 * s, 36 * s, 24 * s); ctx.fillStyle = 'rgb(60,56,50)'; ctx.fillRect(p[0] - 14 * s, p[1] - 9 * s, 28 * s, 3 * s); ctx.fillStyle = ORO.G; ctx.fillRect(p[0] - 6 * s, p[1] - 3 * s, 10 * s, 12 * s); });
    },
    fx: () => { if (t > PRO.CLAC) { const p = toPx(PJ(-16, -82, cz - 5)); estrellita(p[0], p[1], 16 * U * PS(cz) * (1 - seg(t, PRO.CLAC, PRO.CLAC + 1)), 1 - seg(t, PRO.CLAC + .6, PRO.CLAC + 1.2)); } } });
  postFx(t, { tone: [230, 220, 200], vig: .7 });
  fadeTo('#000', 1 - seg(t, PRO.CUT, PRO.CUT + .6)); if (t > PRO.END - 1) fadeTo('#000', seg(t, PRO.END - 1, PRO.END));
}
/* ---------- los títulos: un dial que gira (clic, clic, clic) y la puerta que se abre ---------- */
function dialTit(cx, cy, R, ang, col = ORO.G) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(244,236,214)'; ctx.beginPath(); ctx.arc(cx, cy, R * .82, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(40,30,20)'; for (let i = 0; i < 60; i++) { const a = ang + i * TAU / 60, r0 = R * (i % 5 ? .74 : .64); ctx.save(); ctx.translate(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.rotate(a); ctx.fillRect(0, -R * .006, R * .08, R * .012); ctx.restore(); }
  ctx.font = `700 ${R * .1}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 6; i++) { const a = ang + i * TAU / 6 - PI / 2; ctx.fillText(String(i * 10), cx + Math.cos(a) * R * .5, cy + Math.sin(a) * R * .5); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, cy, R * .18, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.02); ctx.lineTo(cx - R * .06, cy - R * 1.16); ctx.lineTo(cx + R * .06, cy - R * 1.16); ctx.fill(); }
function sceneTitulos(t) {
  const k = insK(), A = TITE.A, D = (TITE.END - A) / 4, ph = Math.min(3, Math.floor((t - A) / D)), a = t - A - ph * D, cell = Math.round(H / 42);
  fill(['#2a5a44', '#c8463c', '#e0a83a', '#14100e'][ph]);
  /* monedas que caen en todas las fases */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 22; i++) { const sp = .08 + hsh(i, 1) * .08, p = ((t - A) * sp + hsh(i, 2)) % 1, x = hsh(i, 3) * W, y = H * (p * 1.3 - .15), r = (10 + hsh(i, 4) * 22) * k, sq = Math.abs(Math.cos((t - A) * (2 + hsh(i, 5) * 3) + i));
    ctx.fillStyle = ph === 2 ? 'rgba(255,250,230,.45)' : 'rgba(255,214,90,.55)'; ctx.beginPath(); ctx.ellipse(x, y, r * sq + 1, r, 0, 0, TAU); ctx.fill(); } ctx.restore(); T0();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (ph === 0) { const ang = Math.floor(a * 6) * TAU / 60; dialTit(W * .3, H * .5, H * .3, ang); titleText('ALMAGRE STUDIOS PRESENTA', W * .66, H * .48, 60 * k, '#f6ead6', { a: clamp((a - .4) / .5), spacing: 6 * k }); }
  if (ph === 1) { const x = lerp(-W * .15, W * .26, eio(clamp(a / 1.1))); blitPx(silCanvas('ramiro', { spy: true, feet: true, chop: true }, '#3a0d10'), x, H * .86, cell, { rot: -.1 });
    titleText('RAMIRO LAGOS', W * .62, H * .5, 150 * k, '#f6ead6', { a: clamp(a / .5), spacing: 10 * k }); }
  if (ph === 2) { const items = [['lina', { happy: true }], ['beige', { happy: true }], ['fermin', { wide: true }]]; items.forEach(([id, f], i) => blitPx(silCanvas(id, f, '#5a3a08'), W * (.18 + i * .13), H * .9, cell * (id === 'beige' ? .3 : .42), { a: clamp((a - i * .25) / .3), rot: Math.sin(a * 3 + i) * .05 }));
    titleText('CON LINA, EL DOCTOR BEIGE', W * .68, H * .36, 52 * k, '#2a1a08', { a: clamp(a / .4), spacing: 4 * k }); titleText('Y FERMÍN', W * .68, H * .48, 52 * k, '#2a1a08', { a: clamp((a - .3) / .4), spacing: 4 * k });
    blitPx(silCanvas('caudal', { angry: true }, '#5a3a08'), W * .88, H * .96, cell * .42, { a: clamp((a - 1) / .5) }); titleText('CONTRA DON CAUDAL', W * .62, H * .64, 44 * k, '#2a1a08', { a: clamp((a - 1) / .4), spacing: 4 * k }); }
  if (ph === 3) { const op = sm(clamp((a - .5) / 1.2)), R = H * .36, cx = W / 2, cy = H * .5;
    const gl = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6); gl.addColorStop(0, `rgba(255,220,130,${.8 * op})`); gl.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    ctx.shadowColor = 'rgba(255,214,120,.9)'; ctx.shadowBlur = 24 * k; titleText('EL PATO', cx, H * .38, 130 * k, '#ffe08a', { a: op, spacing: 12 * k }); titleText('DE ORO', cx, H * .56, 170 * k, '#ffd24a', { a: op, spacing: 14 * k }); ctx.shadowBlur = 0;
    titleText('una misión de A.G.U.A.', cx, H * .72, 52 * k, '#f6ead6', { a: clamp((a - 1.6) / .6), font: '"Caveat", cursive', weight: 600 });
    /* la puerta acorazada que se aparta */ if (op < 1) { const sq = Math.cos(op * 1.5), dx = -R * (1 - sq) * 1.3; ctx.save(); ctx.translate(cx + dx, cy); ctx.scale(Math.max(.05, sq), 1); const g2 = ctx.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R); g2.addColorStop(0, 'rgb(196,200,208)'); g2.addColorStop(1, 'rgb(100,104,112)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); dialTit(0, 0, R * .3, a * 3); ctx.restore(); } }
  ctx.restore(); T0();
  if (a < .16 && ph > 0) fadeTo('#fff', (1 - a / .16) * .5);
  fadeTo('#000', 1 - seg(t, A, A + .4)); if (t > TITE.END - .5) fadeTo('#000', seg(t, TITE.END - .5, TITE.END));
}
