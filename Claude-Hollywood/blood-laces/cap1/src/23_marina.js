/* =====================================================================
   MAPA 4 · MARINA, DE NOCHE, HACE DOCE AÑOS (el recuerdo)
   Verano eterno, todo en frutiger aero: torres de vidrio turquesa con brillos blancos, burbujas, palmeras,
   cromados. De noche: cielo azul profundo, las ventanas encendidas reflejadas en el vidrio, una farola de sodio
   sobre el bordillo y la cafetería de 24 horas a la derecha, con su letrero.
   Planta (cm): bordillo z 520 · acera z 520…700 · fachadas z 760 · torres al fondo (telón) z 6000
   ===================================================================== */
const MR = { CURB: 520, WALK1: 720, FAC: 760 };
const MRX = {};
function marBackdrop() {
  const T = tex(2600, 1100, .6), g = T.g, r = mulberry32(8);
  const sk = g.createLinearGradient(0, 0, 0, 1100); sk.addColorStop(0, 'rgb(10,18,52)'); sk.addColorStop(.6, 'rgb(26,64,110)'); sk.addColorStop(1, 'rgb(60,140,170)'); g.fillStyle = sk; g.fillRect(0, 0, 2600, 1100);
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${.3 + r() * .6})`; g.fillRect(r() * 2600, r() * 500, 2, 2); }
  /* torres de vidrio: cuerpos redondeados, degradado turquesa, reflejo blanco en curva y ventanas encendidas */
  let x = -60; while (x < 2600) { const w = 140 + r() * 180, h = 380 + r() * 560, y = 1100 - h, rad = 30 + r() * 40;
    const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, 'rgb(20,90,120)'); gr.addColorStop(.35, 'rgb(60,170,190)'); gr.addColorStop(.6, 'rgb(30,120,150)'); gr.addColorStop(1, 'rgb(14,60,90)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(x, 1100); g.lineTo(x, y + rad); g.quadraticCurveTo(x, y, x + rad, y); g.lineTo(x + w - rad, y); g.quadraticCurveTo(x + w, y, x + w, y + rad); g.lineTo(x + w, 1100); g.fill();
    g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(x + w * .3, y + h * .3, w * .12, h * .28, 0, 0, TAU); g.fill();
    for (let yy = y + 30; yy < 1080; yy += 26) for (let xx = x + 14; xx < x + w - 14; xx += 18) if (r() < .45) { g.fillStyle = r() < .7 ? 'rgba(255,236,170,.85)' : 'rgba(170,240,255,.8)'; g.fillRect(xx, yy, 9, 12); }
    x += w + 16 + r() * 40; }
  /* burbujas del frutiger aero flotando en el aire de la ciudad */
  for (let i = 0; i < 50; i++) { const bx = r() * 2600, by = 300 + r() * 700, br = 8 + r() * 30; const bg = g.createRadialGradient(bx - br * .3, by - br * .3, 1, bx, by, br); bg.addColorStop(0, 'rgba(255,255,255,.55)'); bg.addColorStop(.6, 'rgba(160,240,255,.12)'); bg.addColorStop(1, 'rgba(160,240,255,.35)'); g.fillStyle = bg; g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fill(); }
  return T;
}
function marPalm(seed) {
  const S = spr([-160, -620, 160, 4], .9), g = S.g, r = mulberry32(seed);
  g.strokeStyle = 'rgb(54,40,40)'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -300, 10, -560); g.stroke();
  for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * .38, L = 130 + r() * 40; g.strokeStyle = cssc(mixc([30, 110, 70], [70, 160, 90], r())); g.lineWidth = 10; g.beginPath(); g.moveTo(10, -560); g.quadraticCurveTo(10 + Math.cos(a) * L * .6, -560 + Math.sin(a) * L * .4 - 30, 10 + Math.cos(a) * L, -560 + Math.sin(a) * L * .3 + 50); g.stroke(); }
  return S;
}
function marLamp() { const S = spr([-60, -460, 40, 2], 1.4), g = S.g; g.fillStyle = 'rgb(200,210,220)'; g.fillRect(-4, -440, 8, 442); g.beginPath(); g.moveTo(0, -440); g.quadraticCurveTo(0, -460, -40, -456); g.lineTo(-40, -448); g.quadraticCurveTo(-4, -452, 4, -440); g.fill(); g.fillStyle = 'rgb(255,190,110)'; g.beginPath(); g.ellipse(-44, -446, 16, 6, 0, 0, TAU); g.fill(); return S; }
function marDiner() {
  const T = tex(900, 420, 1), g = T.g;
  const gr = g.createLinearGradient(0, 0, 0, 420); gr.addColorStop(0, 'rgb(220,240,246)'); gr.addColorStop(1, 'rgb(150,196,210)'); g.fillStyle = gr; g.fillRect(0, 0, 900, 420);
  g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 0, 900, 30); g.fillStyle = 'rgb(255,214,150)'; g.fillRect(60, 120, 600, 220); g.fillStyle = 'rgba(255,250,236,.6)'; for (let k = 0; k < 5; k++) g.fillRect(80 + k * 120, 130, 70, 8);
  g.fillStyle = 'rgba(80,60,60,.5)'; for (let k = 0; k < 6; k++) { g.fillRect(90 + k * 95, 250, 50, 90); g.beginPath(); g.arc(115 + k * 95, 240, 18, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(200,220,230)'; g.fillRect(700, 110, 140, 310); g.fillStyle = 'rgb(255,226,170)'; g.fillRect(712, 130, 116, 230);
  g.fillStyle = 'rgba(255,255,255,.4)'; for (let k = 0; k < 900; k += 60) g.fillRect(k, 0, 2, 420);
  return T;
}
function marPaint() { MRX.back = marBackdrop(); MRX.palms = [1, 2, 3].map(marPalm); MRX.lamp = marLamp(); MRX.diner = marDiner(); MRX.walk = matConcrete(2400, 240, { seed: 9, c: [150, 164, 176] }); MRX.road = matAsphalt(2400, 400, { seed: 4 }); texShade(MRX.walk, [60, 80, 140], .55); texShade(MRX.road, [60, 80, 140], .6); texShade(MRX.diner, [70, 90, 150], .25); }
/* letrero de neón de la cafetería (parpadea una letra) */
function marSign(t, x, y, z) {
  const p = PJ(x, y, z), s = PS(z) * U, fs = Math.round(34 * s); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const q = toPx(PJ(x, y, z));
  ctx.font = `700 ${fs}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const txt = 'CAFETERÍA 24 H', flick = Math.sin(t * 23) > .92;
  ctx.shadowColor = 'rgba(255,120,200,.9)'; ctx.shadowBlur = fs * .6; ctx.fillStyle = flick ? 'rgba(255,170,220,.5)' : 'rgb(255,190,230)'; ctx.fillText(txt, q[0], q[1]); ctx.restore(); T0();
  LGT(p[0], p[1], 260 * PS(z), '255,140,210', .25);
}
function drawMarina(t, o = {}) {
  lightsBegin(); T0();
  vplane(MRX.back, [CAM.x - 5200, 6000], [CAM.x + 5200, 6000], -4400, 200);
  for (let k = -3; k <= 3; k++) put(MR.FAC + 300, () => bill(MRX.palms[(k + 9) % 3], k * 520 - 140, 0, MR.FAC + 300));
  put(MR.FAC, () => { vplane(MRX.diner, [140, MR.FAC], [1040, MR.FAC], -420, 0); marSign(t, 590, -400, MR.FAC - 2); const L = PJ(500, -150, MR.FAC); LGT(L[0], L[1], 480 * PS(MR.FAC), '255,210,150', .45); });
  hplane(MRX.walk, CAM.x - 2400, CAM.x + 2400, MR.CURB, MR.FAC, 0);
  hplane(MRX.road, CAM.x - 2400, CAM.x + 2400, 160, MR.CURB, 14);
  { const P = poly3([[CAM.x - 3000, 0, MR.CURB], [CAM.x + 3000, 0, MR.CURB], [CAM.x + 3000, 14, MR.CURB], [CAM.x - 3000, 14, MR.CURB]]); if (P) { ctx.fillStyle = 'rgb(120,132,150)'; ctx.fill(P); } }
  put(MR.CURB + 40, () => { bill(MRX.lamp, -150, 0, MR.CURB + 40); const L = PJ(-194, -446, MR.CURB + 40); LGT(L[0], L[1], 380 * PS(MR.CURB), '255,180,100', .55); });
  /* el cono de luz de sodio sobre el bordillo */
  { const P = poly3([[-420, 0, MR.CURB + 120], [40, 0, MR.CURB + 120], [80, 0, MR.CURB - 60], [-460, 0, MR.CURB - 60]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,170,90,.22)'; ctx.fill(P); ctx.restore(); } }
  if (o.items) o.items(put, t);
  flush(); lightsComp(0);
}
FILM_LOAD.push(['Encendiendo Marina en verano…', () => marPaint()]);
