/* =====================================================================
   EL JURAMENTO ROTO · LA CELDA DE LA TORRE DE LOS APAGADORES
   Una celda de piedra: ventanuco con barrotes al fondo (por donde entra la luna y dibuja los barrotes en el suelo), un poyo de piedra
   a la izquierda, la reja de la puerta en la pared derecha y, fuera, el pasillo con un farol.
   Planta (cm; la cámara mira hacia +z; el suelo está en y 0):
     · paredes: el fondo en z 900, las laterales en x ±420; techo en y −360;
     · el ventanuco: x −70…70, y −290…−190 (cuatro barrotes); la luna detrás;
     · el poyo: x −420…−200, z 380…860, a 45 de alto;
     · la reja: en la pared derecha (x 420), z 260…520, alta 230; o.door (0 cerrada … 1 abierta) la gira hacia fuera; el pasillo detrás, con un farol.
   drawCelda(t, o): o.moon (0…1 la luz de luna), o.door, o.lamp (farol del pasillo 0…1), o.items(put, t), o.fx(t).
   Personajes: en el suelo y 0 (z 300…800); sentado en el poyo, y 45 (x −320, z 600).
   ===================================================================== */
const CE = { ZB: 900, X: 420, CEIL: -360, WIN: { x0: -70, x1: 70, y0: -290, y1: -190 }, BENCH: { x0: -420, x1: -200, z0: 380, z1: 860, y: -45 }, DOOR: { z0: 260, z1: 520, h: 230 } };
const CEX = {};
function celdaPaint() { CEX.wall = ptAshlar(900, 400, 7601, [120, 112, 104]); texShade(CEX.wall, [30, 26, 40], .5); CEX.side = ptAshlar(1000, 400, 7602, [110, 104, 98]); texShade(CEX.side, [30, 26, 40], .55); CEX.floor = PTX.flags || ptFlags(); CEX.straw = matGravel(400, 300, { seed: 7603, c: [170, 140, 80], edges: false, leaves: 1e6, dens: 4 }); }
function drawCelda(t, o = {}) {
  lightsBegin(); T0(); EMIT = []; const put = putz;
  const mk = clamp(o.moon ?? 1), X = CE.X, ZB = CE.ZB, dk = clamp(o.door ?? 0), lamp = clamp(o.lamp ?? .7);
  GLOWK = 1;
  hplane(CEX.floor, -X, X, -100, ZB, 0); hplane(CEX.wall, -X, X, -100, ZB, CE.CEIL);
  vplane(CEX.side, [-X, -100], [-X, ZB], CE.CEIL, 0); vplane(CEX.side, [X, ZB], [X, -100], CE.CEIL, 0);
  /* el fondo con el ventanuco: el cielo nocturno y la luna detrás de los barrotes */
  { const Wn = CE.WIN, a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); vplane(CEX.wall, [-X, ZB], [X, ZB], CE.CEIL, 0);
    const sky = () => { ctx.fillStyle = 'rgb(20,26,56)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = `rgba(244,242,226,${mk})`; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * .62, a[1] + (b[1] - a[1]) * .42, (b[1] - a[1]) * .3, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(40,36,40)'; for (let k = 1; k < 5; k++) ctx.fillRect(a[0] + (b[0] - a[0]) * k / 5 - 2 * PS(ZB), a[1], 4 * PS(ZB), b[1] - a[1]); };
    sky(); EMIT.push(sky); LGF(a[0] + (b[0] - a[0]) / 2, a[1] + (b[1] - a[1]) / 2, 160 * PS(ZB), '200,214,255', .35 * mk); }
  /* el haz de luna con los barrotes, en el suelo */
  if (mk > .02) { const P = poly3([[-120, 0, 420], [140, 0, 420], [100, 0, 720], [-70, 0, 720]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(150,170,230,${.22 * mk})`; ctx.fill(P); ctx.restore(); ctx.save(); ctx.clip(P); ctx.fillStyle = 'rgba(0,0,0,.4)'; for (let k = 1; k < 5; k++) { const q = poly3([[-120 + k * 52 - 6, -.5, 420], [-120 + k * 52 + 6, -.5, 420], [-70 + k * 34 + 5, -.5, 720], [-70 + k * 34 - 5, -.5, 720]]); if (q) ctx.fill(q); } ctx.restore(); }
    const A = PJ(0, -240, ZB), B = PJ(30, 0, 520); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(A[0], A[1], B[0], B[1]); g.addColorStop(0, `rgba(170,190,240,${.18 * mk})`); g.addColorStop(1, 'rgba(170,190,240,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(A[0] - 30 * PS(ZB), A[1]); ctx.lineTo(B[0] - 120 * PS(520), B[1]); ctx.lineTo(B[0] + 130 * PS(520), B[1]); ctx.lineTo(A[0] + 30 * PS(ZB), A[1]); ctx.fill(); ctx.restore(); }
  /* la paja, el poyo */
  put(700, () => hplane(CEX.straw, -400, -150, 560, 880, -.5));
  put(CE.BENCH.z1, () => box3({ x0: CE.BENCH.x0, x1: CE.BENCH.x1, y0: CE.BENCH.y, y1: 0, z0: CE.BENCH.z0, z1: CE.BENCH.z1 }, { front: [96, 90, 86], top: [130, 122, 114], right: [86, 80, 76] }));
  /* la reja de la puerta (pared derecha), el pasillo de detrás con su farol */
  put(CE.DOOR.z1 + 2, () => { const D = CE.DOOR, hole = poly3([[X, -D.h, D.z0], [X, -D.h, D.z1], [X, 0, D.z1], [X, 0, D.z0]]); if (hole) { ctx.fillStyle = cssc(mixc([30, 24, 30], [150, 110, 60], lamp * .6)); ctx.fill(hole); }
    const lp = PJ(X + 120, -200, (D.z0 + D.z1) / 2), s = PS(390); if (lamp > .02) { LGT(lp[0], lp[1], 260 * s, '255,190,110', .5 * lamp); EMIT.push(() => { ctx.fillStyle = `rgba(255,214,140,${lamp})`; ctx.fillRect(lp[0] - 6 * s, lp[1] - 10 * s, 12 * s, 18 * s); }); }
    const ang = dk * 1.4; ctx.strokeStyle = 'rgb(46,44,50)'; ctx.lineWidth = Math.max(1, 5 * PS(390));
    for (let k = 0; k <= 6; k++) { const u = k / 6, zz = D.z0 + Math.cos(ang) * (D.z1 - D.z0) * u, xx = X - Math.sin(ang) * (D.z1 - D.z0) * u, a = PJ(xx, -D.h, zz), b = PJ(xx, 0, zz); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (const y of [-D.h, -D.h * .5, -6]) { const a = PJ(X, y, D.z0), b = PJ(X - Math.sin(ang) * (D.z1 - D.z0), y, D.z0 + Math.cos(ang) * (D.z1 - D.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
  if (o.items) o.items(put, t);
  flush();
  velo([120, 116, 150], 1);
  /* el polvo que flota en el haz de luna (el haz y los barrotes del suelo ya están pintados: aquí solo un velo tenue y las motas) */
  if (mk > .02) { const Wn = CE.WIN; luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [.02, .67, -1], a: .04 * mk, dust: 40, col: [176, 194, 245] }); }
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
