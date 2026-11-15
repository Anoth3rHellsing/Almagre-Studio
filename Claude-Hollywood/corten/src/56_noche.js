/* =====================================================================
   ¡CORTEN! · LA NOCHE EN LA CASITA: Tito proyecta las tomas en una sábana con la caja y el farol, y se ríe; llega Pipa;
   «Todo lo que salió mal… ¡es la película!»; el montaje con tijeras y celo hasta el amanecer
   ===================================================================== */
const NO = { A: 240.0, IN: [240.4, 242.6], SET: [243.0, 244.2], ON: 244.6, KNOCK: 250.4, PIPA: [251.0, 253.0], MONT: [272.6, 278.6], DAWN: 278.6, END: 282.0 };
const NO_CLIPS = [[244.6, 0], [248.6, 1], [256.6, 2], [260.6, 3], [264.6, 0], [268.6, 1]];
const SHEET = { x0: -112, x1: 112, y0: 70, y1: 240, z: 697 };
function noClip(t) { let c = null; for (const [a, n] of NO_CLIPS) if (t >= a) c = [a, n]; return c; }
function camNO(t) { const wide = ctEnc(20, 470, 1.55, -130, 70, 0, -60), two = ctEnc(40, 400, 2.9, -55, 50, 0, 80), wall = ctEnc(0, SHEET.z, 2.4, -155, 40, 0, 250), tito = ctEnc(-60, 380, 3.4, -50, 50, 0, 100);
  if (t < 244.4) return wide; if (t < 246.0) return wall; if (t < 250.0) return tito; if (t < 255.4) return camKeys(t, [[250.0, wide], [255.4, push(wide, 1.04)]]); if (t < 258.2) return wall; return camKeys(t, [[258.2, two], [NO.MONT[0], push(two, 1.06)]]); }
function sceneNoche(t) {
  if (t >= NO.MONT[0] && t < NO.MONT[1]) return insertoMontaje(t, NO.MONT[0]);
  const dawn = t >= NO.DAWN, talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, laughT = win(t, 247.4, 250.0) || win(t, 259.6, 265.0), laughP = win(t, 259.6, 265.0);
  SOL.on = 0; camSet(dawn ? camKeys(t, [[NO.DAWN, ctEnc(0, 440, 2.2, -90, 60, 0, 0)], [NO.END, ctEnc(0, 440, 2.5, -90, 60, 0, 0)]]) : camNO(t)); fill('#1a1410');
  const on = !dawn && t > NO.ON, tu = seg(t, ...NO.IN), pu = seg(t, ...NO.PIPA), clip = noClip(t);
  if (on && clip) miniClip(clip[1], ((t - clip[0]) % 4) / 4, t);
  drawCasita(t, { hour: dawn ? 6.6 : 23.2, night: dawn ? .3 : 1, lamp: dawn ? 0 : on ? .25 : .7, gifts: 6,
    items: put_ => {
      /* la sábana colgada sobre la ventana: la pantalla */
      put_(SHEET.z, () => { const a = PJ(SHEET.x0, -SHEET.y1, SHEET.z), b = PJ(SHEET.x1, -SHEET.y0, SHEET.z), s = PS(SHEET.z); ctx.fillStyle = dawn ? 'rgb(236,232,222)' : on ? 'rgb(120,116,110)' : 'rgb(170,166,156)'; ctx.fillRect(a[0] - 6 * s, a[1] - 6 * s, b[0] - a[0] + 12 * s, b[1] - a[1] + 12 * s);
        ctx.strokeStyle = 'rgb(110,84,60)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0] - 14 * s, a[1] - 6 * s); ctx.lineTo(b[0] + 14 * s, a[1] - 6 * s); ctx.stroke(); });
      /* Tito: entra empapado con la caja, la pone en la mesa y da a la manivela */
      const tx = lerp(-40, -150, sm(tu)), tz = lerp(120, 420, sm(tu));
      actor(put_, 'tito', { ...titoWalk(t, tu > 0 && tu < 1), wet: t < 252, sad: t < 246, happy: laughT || t > 253, wide: win(t, NO.KNOCK, NO.KNOCK + 1.2), talk: talk(246.0, 246.8) || laughT || talk(255.6, 257.0) || talk(268.2, 270.4), sleep: dawn, blink: dawn || blinkAt(t, 1) }, tx, 0, tz, { flip: false });
      if (t < NO.SET[0]) put_(tz - 2, () => ctCamara(t, tx + 46, 30, tz - 2, { noTripod: true, wet: true }));
      else put_(470, () => ctCamara(t, 0, 72, 470, { noTripod: true, back: true, roll: on }));
      /* Pipa: llama, entra empapada y se queda a mirar */
      if (t > NO.PIPA[0]) actor(put_, 'pipa', { ...(pu < 1 ? walk(t, .22) : {}), sad: t < 258, happy: laughP || t > 264, tears: laughP, wide: win(t, 268.2, 270.6), talk: talk(253.4, 255.0) || talk(258.4, 259.2) || laughP || talk(265.0, 267.8) || talk(270.6, 272.4), sleep: dawn, blink: dawn || blinkAt(t, 9) }, lerp(220, 150, sm(pu)), 0, lerp(80, 410, sm(pu)), { flip: true });
      if (dawn) put_(380, () => { const p = PJ(40, -74, 440), s = PS(440); ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 14 * s, 16 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,50,60)'; ctx.fillRect(p[0] - 18 * s, p[1] - 16 * s, 36 * s, 4 * s); ctx.fillStyle = 'rgb(250,246,232)'; ctx.font = `700 ${Math.max(4, 8 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('¡CORTEN!', p[0], p[1] + 8 * s); });
    },
    fx: () => { if (!on) return;
      /* el haz de la caja a la sábana, y lo proyectado */
      const L = PJ(0, -92, 492), A = PJ(SHEET.x0, -SHEET.y1, SHEET.z), B = PJ(SHEET.x1, -SHEET.y0, SHEET.z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(L[0], L[1], (A[0] + B[0]) / 2, (A[1] + B[1]) / 2); g.addColorStop(0, 'rgba(255,240,210,.28)'); g.addColorStop(1, 'rgba(255,240,210,.06)'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(L[0], L[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(B[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(A[0], B[1]); ctx.closePath(); ctx.fill(); ctx.restore();
      miniPared(SHEET.x0, -SHEET.y1, SHEET.x1, -SHEET.y0, SHEET.z - 1, 1); LGT((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (B[0] - A[0]) * .9, '230,226,210', .25); } });
  postFx(t, { tone: dawn ? [255, 236, 214] : [236, 226, 255], vig: .6 });
  if (win(t, NO.KNOCK, NO.KNOCK + .6)) bigWord('¡TOC, TOC!', t, NO.KNOCK, NO.KNOCK + .8, '#f3ead6', { y: .3, size: 60 });
}
/* el montaje: la tira de película sobre la mesa, las tijeras que cortan y el celo que pega; la ventana se aclara */
function insertoMontaje(t, t0) {
  const k = insK(), u = t - t0, dur = NO.MONT[1] - NO.MONT[0];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const wood = ctx.createLinearGradient(0, 0, 0, H); wood.addColorStop(0, 'rgb(110,74,48)'); wood.addColorStop(1, 'rgb(80,52,34)'); ctx.fillStyle = wood; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(60,36,22,.25)'; ctx.fillRect(0, i * H / 12, W, 2 * k); }
  /* la tira, que corre de derecha a izquierda */
  const fh = 200 * k, fw = 260 * k, y0 = H * .42 - fh / 2, off = (u * 140 * k) % (fw + 20 * k);
  ctx.fillStyle = 'rgb(28,26,24)'; ctx.fillRect(0, y0 - 30 * k, W, fh + 60 * k);
  for (let x = -fw - off; x < W + fw; x += fw + 20 * k) { const i = Math.round((x + off) / (fw + 20 * k)), n = ((i % 4) + 4) % 4; miniClip(n, ((u * .3 + i * .27) % 1), t); ctx.imageSmoothingEnabled = false; ctx.drawImage(MINI.c, x, y0, fw, fh);
    if (i % 2 === 0) { ctx.fillStyle = 'rgba(240,236,200,.75)'; ctx.fillRect(x + fw + 2 * k, y0 - 26 * k, 16 * k, fh + 52 * k); } }
  for (let x = (-off) % (24 * k); x < W; x += 24 * k) { ctx.fillStyle = 'rgb(200,196,186)'; ctx.fillRect(x, y0 - 22 * k, 10 * k, 12 * k); ctx.fillRect(x, y0 + fh + 10 * k, 10 * k, 12 * k); }
  /* las tijeras que cortan cada dos segundos */
  const cut = (u % 2) / 2, open = cut < .5 ? cut * 2 : 1 - (cut - .5) * 2, sx = W * .62, sy = y0 - 60 * k;
  ctx.translate(sx, sy); ctx.rotate(PI / 2 + .1); for (const sg of [-1, 1]) { ctx.save(); ctx.rotate(sg * (.08 + .32 * open)); ctx.fillStyle = 'rgb(214,220,230)'; ctx.beginPath(); ctx.moveTo(0, -5 * k); ctx.lineTo(170 * k, -2 * k); ctx.lineTo(0, 6 * k); ctx.fill(); ctx.strokeStyle = 'rgb(220,60,60)'; ctx.lineWidth = 10 * k; ctx.beginPath(); ctx.ellipse(-50 * k, 0, 30 * k, 18 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  /* el reloj de la pared: pasa la noche */
  const cx = W * .86, cy = H * .16, R = 60 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(250,246,236)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = 5 * k; ctx.stroke(); const hh = 23.2 + u / dur * 7.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(hh / 12 * TAU) * R * .5, cy - Math.cos(hh / 12 * TAU) * R * .5); ctx.stroke(); ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(hh * TAU) * R * .8, cy - Math.cos(hh * TAU) * R * .8); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,214,160,${.25 * u / dur})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  fadeTo('#000', 1 - seg(t, t0, t0 + .4)); fadeTo('#000', seg(t, NO.MONT[1] - .5, NO.MONT[1]));
}
