/* =====================================================================
   ¿PARA LLEVAR? · LAS MAÑANAS EN MOLIENDA (prólogo, lunes a jueves y el sábado)
   Cada día es una visita de Teo con la misma coreografía: entra corriendo, derrapa, espera, salta al mostrador,
   coge el vaso y se va. Lo que cambia es el intento de Valeria, la luz, la lluvia e Iván en la cola.
   Planta: Valeria de pie sobre el mostrador (340, 105, 712) · Teo espera en (300, 0, 585) · Iván hace cola en (560, 0, 600)
   ===================================================================== */
const TEO0 = { clogs: true };
const VAL = { x: 340, y: 105, z: 712 };
const IVAN = { x: 560, z: 600 };
const win = (t, a, b) => t >= a && t < b;
/* plano con la cámara en z = 0: el punto (x, yc, z) del mundo queda en la altura sy de la pantalla */
const fr = (x, z, zoom, yc, sy = 30, dx = 0) => ({ x: x + dx, y: -150, z: 0, zoom, ty: sy - (yc + 150) * FOC * zoom / z });
const SH = {
  door: { x: -260, y: -150, zoom: .9, ty: 40 }, wide: { x: -60, y: -150, zoom: .95, ty: 40 },
  two: { x: 320, y: -118, zoom: 1.95, ty: -30 }, counter: { x: 380, y: -130, zoom: 2.0, ty: 66 },
  val: fr(VAL.x, VAL.z, 3, -130, -60, -40), valW: fr(VAL.x, VAL.z, 2.2, -130, -60, -10),
  ivan: fr(IVAN.x, IVAN.z, 2.6, -34, 20, -10), ivVal: fr(450, 650, 1.6, -80, 40),
};
/* sigue a Teo cuando sale corriendo hacia la puerta */
const camOut = B => ({ x: Math.max(-330, (B.hide ? -700 : B.x) - 120), y: -140, zoom: 1.15, ty: 50 });
/* dónde está la cabeza de cada personaje en pantalla (para que la caja de diálogo no lo tape) */
let POS = {};
function posMark(who, x, y, z, h) { POS[who] = pxFoot(x, (y || 0) + h * .5, z)[1]; }
/* ---------- la visita de Teo ---------- */
/* d = la campanilla; o.jump = cuándo salta al mostrador; o.stay = cuánto se queda arriba; o.wet = empapado (derrapa más);
   o.noStop = no se para (el jueves); o.walk = entra caminando (el sábado, no se va) */
function teoRush(t, d, o = {}) {
  const J = o.jump, C = o.stay ?? 2.4, f = x => ({ ...TEO0, ...x }), xs = o.wet ? 340 : 300;
  if (t < d + .2) return { hide: true };
  if (o.walk) { const u = seg(t, d + .2, d + 5.4); if (u < 1) return { x: lerp(-640, 300, u), y: 0, z: lerp(670, 585, u), f: f({ ...walk(t, .36), ...(o.face ? o.face(t) : {}) }), walk: true, tray: true }; return { x: 300, y: 0, z: 585, f: f({ blink: (t * .45) % 1 < .05, ...(o.face ? o.face(t) : {}) }), idle: true, tray: !o.trayOff || t < o.trayOff }; }
  if (o.noStop) {
    if (t < J) { const u = seg(t, d + .2, J); return { x: lerp(-640, 330, u), y: 0, z: lerp(670, 600, u), f: f({ happy: true, ...legs(t, .09) }), run: true }; }
    if (t < J + .5) { const u = seg(t, J, J + .5); return { x: lerp(330, 430, u), y: lerp(0, 105, u) + hop(u, 50), z: lerp(600, 702, u), f: f({ legL: 2, legR: 2, happy: true }) }; }
  } else {
    if (t < d + 1.8) { const u = seg(t, d + .2, d + 1.8); return { x: lerp(-640, 150, u), y: 0, z: lerp(670, 585, u), f: f({ wide: true, ...legs(t) }), run: true }; }
    const sk = o.wet ? 1.5 : 1.0;
    if (t < d + 1.8 + sk) { const a = (t - d - 1.8) / sk; return { x: 150 + (xs - 150) * (1 - Math.pow(1 - a, 2.2)), y: 0, z: 585, f: f({ wide: true, legL: 1 }), skid: t - d - 1.8, rot: o.wet ? -.32 * Math.sin(a * 10) * (1 - a) : -.12 * (1 - a) }; }
    if (t < J) return { x: xs, y: 0, z: 585, f: f({ blink: (t * .45) % 1 < .05, ...(o.face ? o.face(t) : {}) }), idle: true };
    if (t < J + .5) { const u = seg(t, J, J + .5); return { x: lerp(xs, 430, u), y: lerp(0, 105, u) + hop(u, 40), z: lerp(585, 702, u), f: f({ legL: 2, legR: 2 }) }; }
  }
  const c0 = J + .5, cup = t > c0 + .35;
  if (t < c0 + C) return { x: 430, y: 105, z: 702, f: f({ cup, blink: (t * .5) % 1 < .05, ...(o.cface ? o.cface(t) : { happy: t > c0 + .6 }) }), counter: true };
  if (t < c0 + C + .5) { const u = seg(t, c0 + C, c0 + C + .5); return { x: lerp(430, 470, u), y: lerp(105, 0, u) + hop(u, 30), z: lerp(702, 590, u), f: f({ cup, legL: 2, legR: 2 }) }; }
  const r0 = c0 + C + .5; if (t < r0 + 2.3) { const u = seg(t, r0, r0 + 2.3); return { x: lerp(470, -700, u), y: 0, z: lerp(590, 670, u), f: f({ cup, ...legs(t, .09) }), run: true, flip: true }; }
  return { hide: true };
}
const rushOut = o => o.jump + .5 + (o.stay ?? 2.4) + .5 + 1.6;   // cuándo vuelve a sonar la campanilla (sale)
/* ---------- Valeria y el resto ---------- */
function valeriaState(t, o = {}) {
  const f = { blink: (t * .37 + .3) % 1 < .05, ...(o.face ? o.face(t) : {}) };
  return { x: o.x ? o.x(t) : VAL.x, y: VAL.y, z: VAL.z, f, flip: o.flip ? o.flip(t) : false, rot: o.rot ? o.rot(t) : 0 };
}
/* la puerta se abre con cada campanilla (la del original, con su rebote) */
function doorFn(opens) { return t => { let a = 0; for (const t0 of opens) { const d = t - t0; if (d < 0 || d > 2.2) continue; a = Math.max(a, d < .3 ? 1.35 * eio(d / .3) : d < 1.2 ? 1.35 : 1.35 * (1 - eio((d - 1.2) / .6)) + (d > 1.8 ? .06 * Math.sin((d - 1.8) * 30) * Math.exp(-(d - 1.8) * 8) : 0)); } return Math.max(0, a); }; }
/* el vaso que Valeria deja en el mármol (o.lid: con tapa; o.cookie: la galleta encima) */
function counterCup(t, x, z, o = {}) {
  const s = PS(z), p = PJ(x, MO.CT.top, z);
  ctx.fillStyle = 'rgb(246,242,234)'; ctx.beginPath(); ctx.moveTo(p[0] - 7 * s, p[1]); ctx.lineTo(p[0] + 7 * s, p[1]); ctx.lineTo(p[0] + 9 * s, p[1] - 22 * s); ctx.lineTo(p[0] - 9 * s, p[1] - 22 * s); ctx.fill();
  ctx.fillStyle = 'rgb(186,142,96)'; ctx.fillRect(p[0] - 8 * s, p[1] - 15 * s, 16 * s, 6 * s);
  if (o.mark) { ctx.fillStyle = 'rgb(214,58,90)'; heartPath(ctx, p[0] + 2 * s, p[1] - 4.5 * s, 2.2 * s); ctx.fill(); }
  if (o.lid !== false) { ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(p[0] - 10 * s, p[1] - 25 * s, 20 * s, 3.4 * s); ctx.fillRect(p[0] - 6.5 * s, p[1] - 27 * s, 13 * s, 2.4 * s); }
  else { ctx.fillStyle = 'rgb(252,252,250)'; ctx.fillRect(p[0] - 9 * s, p[1] - 23 * s, 18 * s, 2 * s); ctx.fillStyle = 'rgb(226,200,160)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 22 * s, 8 * s, 1.6 * s, 0, 0, TAU); ctx.fill(); }
  if (o.cookie) { ctx.fillStyle = 'rgb(206,150,84)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 29 * s, 10 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,92,124)'; ctx.fillRect(p[0] - 5 * s, p[1] - 30 * s, 10 * s, 1.2 * s); }
  steamCols(t, { x: x + 3, y: MO.CT.top - 26, z }, { n: 2, h: 40, w: .8, a: .35, sway: 4, spread: 1 });
}
/* la bandeja con campana que trae Teo el sábado (en la mano: delante de él, a la altura del pecho) */
function trayCloche(x, y, z, k = 1) {
  const s = PS(z), p = PJ(x, -y, z), w = 22 * s * k;
  ctx.fillStyle = 'rgba(40,30,30,.25)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1] + 3 * s, w * 1.1, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(214,176,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * 1.12, 3.2 * s, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(p[0] - w, 0, p[0] + w, 0); g.addColorStop(0, 'rgb(150,156,166)'); g.addColorStop(.35, 'rgb(244,246,250)'); g.addColorStop(1, 'rgb(118,124,134)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 1 * s, w, 17 * s * k, 0, PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(206,210,218)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 18.5 * s * k, 3 * s, 2 * s, 0, 0, TAU); ctx.fill();
}
/* gotitas que caen de Teo cuando entra empapado */
function drips(B, t) { const [fx, fy] = pxFoot(B.x, B.y, B.z), c = pxCell('teo', B.z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(170,200,236)';
  for (let i = 0; i < 7; i++) { const ph = (t * 1.6 + i / 7) % 1, x = fx + (hsh(i, 4) - .5) * 22 * c, y = fy - (26 - ph * 26) * c; ctx.globalAlpha = .8 * (1 - ph); ctx.fillRect(Math.round(x / c) * c, Math.round(y / c) * c, c, c * 2); } ctx.restore(); T0(); }
/* ---------- la cafetería de un día ---------- */
function drawCafeDay(t, D) {
  const B = D.teo ? D.teo(t) : { hide: true }, V = valeriaState(t, D.val || {});
  if (D.valFlipToTeo && !B.hide && !B.counter && B.x < V.x - 10) V.flip = true;
  const I = D.ivan === false ? null : { x: IVAN.x, y: 0, z: IVAN.z, f: { blink: (t * .29 + .6) % 1 < .05, ...(D.ivanFace ? D.ivanFace(t) : {}) }, flip: true };
  if (I && D.ivanHop) I.y = D.ivanHop(t);
  if (I) posMark('ivan', I.x, I.y, I.z, 63);
  if (D.valHide !== true) posMark('valeria', V.x, V.y, V.z, 80);
  if (!B.hide) posMark('teo', B.x, B.y, B.z, 96);
  drawCafe(t, {
    viewTint: D.view, rain: D.rain, bulbs: D.bulbs, custo: D.custo, wand: D.wand, startle: D.startle,
    doorAng: doorFn(D.opens || []), opens: D.opens || [], ivan: I, outside: D.outside,
    refl: (X, Y, Wd, Ht, s) => { const c = Math.max(1, Math.round(s * U * 1.1)); if (D.valHide !== true) pxBlit(elencoCanvas('valeria', V.f), X + Wd * (.88 - (V.x - 22) / 318 * .5), Y + Ht * .98, c, { flip: !V.flip, a: .55 }); if (B.counter) pxBlit(elencoCanvas('teo', B.f), X + Wd * .2, Y + Ht * .98, c, { flip: true, a: .5 }); },
    items: put_ => {
      if (D.valHide !== true) put_(V.z - .5, () => { pxShadow('valeria', V.x, V.z, 0, { a: .2 }); pxDraw('valeria', V.f, V.x, V.y, V.z, { flip: V.flip, rot: V.rot }); });
      if (D.cup && win(t, D.cup[0], D.cup[1])) put_(704 - .4, () => counterCup(t, D.cupX ?? 400, 704, D.cupO || {}));
      if (!B.hide) put_(B.z - .5, () => {
        pxShadow('teo', B.x, B.z, B.counter ? 0 : B.y); pxDraw('teo', B.f, B.x, B.y, B.z, { flip: B.flip, rot: B.rot });
        const [fx, fy] = pxFoot(B.x, B.y, B.z), c = pxCell('teo', B.z);
        if (B.f.cup) steamPixT(fx + (B.flip ? -9 : 9) * c, fy - 24 * c, c, t);
        if (B.skid !== undefined) pxBurst(fx - 8 * c, fy, c, B.skid % .5, 8, Math.floor(B.skid * 2), D.rain ? [[170, 200, 236], [220, 236, 250]] : [[240, 230, 210], [200, 150, 100]], 9, 7, .5);
        if (D.wet && (B.run || B.idle || B.skid !== undefined)) drips(B, t);
        if (B.tray) { const fw = B.walk ? Math.abs(Math.sin(t * 8.7)) * 1.5 : 0; trayCloche(B.x + 30, 44 + fw, B.z - 3); }
      });
      if (D.items) D.items(put_, t, B, V);
    },
    fx: t2 => { if (D.fx) D.fx(t2, B, V); },
  });
}
/* luz del día: un multiply suave encima de todo (y un toque cálido o frío en screen) */
function grade(mul, scr) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (mul) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mul); ctx.fillRect(0, 0, W, H); }
  if (scr) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = cssc(scr); ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
}
function sceneCafe(t, D, cam) {
  SOL.on = 0; camSet(cam);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1c1210'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  drawCafeDay(t, D); grade(D.mul, D.scr); postFx(t, { tone: [255, 232, 206], vig: .62 });
}
/* temblor de cámara (molinillo, golpes): desplazamiento en unidades de pantalla */
function shake(c, t, a) { if (a <= 0) return c; const k = Math.floor(t * 40); return { ...c, tx: (hsh(k, 1) - .5) * 14 * a, ty: (c.ty ?? 0) + (hsh(k, 2) - .5) * 10 * a }; }
/* los clientes de siempre (los de la película original) */
const CUSTO = [[-470, 470, 0, true, 'mateo'], [600, 830, 1, false, 'ines'], [-200, 380, 1, false, 'anselmo']];   // sin la mesa de delante: taparía a Iván

/* =====================================================================
   PRÓLOGO · 06:58, Molienda antes de abrir
   ===================================================================== */
const PRO = { TITLE: 17.0, END: 24.4 };
const DAYP = {
  view: [34, 54, 120, .62], bulbs: .45, custo: [], ivan: false, mul: [150, 152, 196], scr: [10, 10, 30],
  val: { face: t => ({ happy: win(t, 7.8, 10.6) || win(t, 14.6, 16.6), blush: win(t, 7.8, 12.6), wide: win(t, 12.5, 13.6), tilt: win(t, 13.6, 14.6) }), flip: t => win(t, 12.0, 16.8) },
  wand: t => .08 + .7 * clamp(1 - Math.abs(t - 12.85) / .45),
};
function camPro(t) {
  if (t < 7.2) return camKeys(t, [[0, { x: -120, y: -150, zoom: .9, ty: 40 }], [7.2, { x: 120, y: -140, zoom: 1.2, ty: 50 }]]);
  if (t < PRO.TITLE) return camKeys(t, [[7.2, SH.valW], [PRO.TITLE, { ...SH.valW, zoom: SH.valW.zoom * 1.08, ty: SH.valW.ty * 1.08 }]]);
  return camKeys(t, [[PRO.TITLE, { x: 60, y: -150, zoom: 1.0, ty: 40 }], [PRO.END, { x: 100, y: -150, zoom: 1.05, ty: 40 }]]);
}
/* el título: ¿PARA LLEVAR? con un corazón de espuma */
function titleCard(t, t0, t1) {
  const a = sm(clamp((t - t0) / 1.2)) * (1 - sm(clamp((t - (t1 - .9)) / .9))); if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .55 * a; ctx.fillStyle = '#120a0a'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = a;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#f6ead6'; ctx.font = `700 ${Math.round(H * .13)}px "Playfair Display", serif`; ctx.fillText('¿Para llevar?', W / 2, H * .5);
  const hk = sm(clamp((t - t0 - .9) / .6)); ctx.fillStyle = `rgba(236,92,124,${hk})`; heartPath(ctx, W / 2, H * .62, H * .03 * (1 + .06 * Math.sin(t * 7))); ctx.fill();
  ctx.globalAlpha = a * sm(clamp((t - t0 - 1.6) / .8)); ctx.fillStyle = '#d9c3a8'; ctx.font = `600 ${Math.round(H * .045)}px "Caveat", cursive`; ctx.fillText('una semana en Molienda Reserva', W / 2, H * .72);
  ctx.restore(); T0();
}
function scenePro(t) { sceneCafe(t, DAYP, camPro(t)); if (t >= PRO.TITLE) titleCard(t, PRO.TITLE, PRO.END + 1); }

/* =====================================================================
   LUNES · 07:41 · el corazón en la espuma y la tapa
   ===================================================================== */
const LUN = { A: 24.4, DOOR: 31.0, INS: [40.8, 49.8], POUR: [41.0, 46.3], LID: [48.0, 48.7], END: 64.4 };
const LUNT = { jump: 48.6, stay: 2.8, face: t => ({ wide: win(t, 34.0, 36.6), happy: t > 36.6 }), cface: t => ({ happy: true }) };
const DAYL = {
  view: [210, 226, 246, .18], custo: CUSTO, mul: [236, 240, 252], valFlipToTeo: true,
  opens: [LUN.DOOR, rushOut(LUNT)], teo: t => teoRush(t, LUN.DOOR, LUNT), cup: [44, 49.6],
  ivanFace: t => ({ happy: win(t, 26.6, 29) || win(t, 58.2, 60.4), tilt: false, wide: win(t, 31.2, 33.4) }),
  val: { face: t => ({ happy: win(t, 29, 30.8) || win(t, 49.8, 52.2), blush: win(t, 36.8, 40.8) || win(t, 49.8, 52.4), love: win(t, 50.4, 53.2), sad: win(t, 54.8, 60.2), wide: win(t, 31.4, 33.6) }),
    flip: t => win(t, 39.2, 40.8) },
  wand: t => .08 + .5 * clamp(1 - Math.abs(t - 40.2) / .6),
  startle: t => win(t, 31.0, 34.0) || win(t, 52.6, 54.8),
};
function camLun(t) {
  if (t < LUN.DOOR - .2) return camKeys(t, [[LUN.A, SH.ivVal], [LUN.DOOR - .2, { ...SH.ivVal, x: SH.ivVal.x - 20 }]]);
  if (t < 33.8) return camKeys(t, [[LUN.DOOR - .2, SH.door], [33.8, { ...SH.door, x: -60, zoom: .95 }]]);
  if (t < 36.8) return camKeys(t, [[33.8, SH.two], [36.8, { ...SH.two, x: 326, zoom: 2.02 }]]);
  if (t < 40.8) return camKeys(t, [[36.8, SH.val], [40.8, { ...SH.val, zoom: SH.val.zoom * 1.06, ty: SH.val.ty * 1.06 }]]);
  if (t < 52.4) return camKeys(t, [[49.8, SH.counter], [52.4, { ...SH.counter, x: 390, zoom: 2.05 }]]);
  if (t < 54.8) return camOut(teoRush(Math.min(t, 54.6), LUN.DOOR, LUNT));
  if (t < 58.0) return camKeys(t, [[54.8, SH.val], [58.0, { ...SH.val, zoom: SH.val.zoom * 1.05, ty: SH.val.ty * 1.05 }]]);
  if (t < 60.2) return camKeys(t, [[58.0, SH.ivan], [60.2, { ...SH.ivan, zoom: SH.ivan.zoom * 1.04, ty: SH.ivan.ty * 1.04 }]]);
  return camKeys(t, [[60.2, SH.ivVal], [LUN.END, { ...SH.ivVal, x: 420, zoom: 1.7 }]]);
}
function sceneLun(t) {
  if (win(t, LUN.INS[0], LUN.INS[1])) { latte(t, { u: seg(t, LUN.POUR[0], LUN.POUR[1]), pour: t < LUN.POUR[1], lid: seg(t, LUN.LID[0], LUN.LID[1]) }); bigWord('¡CLAC!', t, LUN.LID[0] + .62, LUN.LID[0] + 1.5, '#fff', { size: 40 }); postFx(t, { tone: [255, 244, 230], vig: .4 }); return; }
  sceneCafe(t, DAYL, camLun(t));
}

/* =====================================================================
   MARTES · 07:39 · lluvia: el vaso escrito con rotulador
   ===================================================================== */
const MAR = { A: 64.4, INS: [67.0, 73.6], WRITE: [67.4, 72.8], DOOR: 75.2, END: 89.6, C2: 104.4, END2: 112.6 };
const MART = { jump: 81.4, stay: 2.0, wet: true, face: t => ({ wide: win(t, 78.4, 79.2), happy: t > 79.2 }) };
const DAYM = {
  view: [60, 80, 112, .5], rain: 1, custo: CUSTO, mul: [196, 206, 226], valFlipToTeo: true, wet: true,
  opens: [MAR.DOOR, rushOut(MART)], teo: t => teoRush(t, MAR.DOOR, MART), cup: [73.6, 82.2], cupO: { mark: true },
  ivanFace: t => ({ happy: win(t, 79, 81), wide: win(t, 75.4, 77.8) }),
  val: { face: t => ({ blush: win(t, 64.4, 67) || win(t, 73.6, 89.6), love: win(t, 73.6, 75.2), happy: win(t, 82, 84.6), tilt: win(t, 86.8, 89.6) }) },
  startle: t => win(t, 75.2, 78.4),
};
const DAYM2 = { ...DAYM, teo: null, opens: [], cup: null,
  ivanFace: t => ({ tilt: false, blink: win(t, 105.6, 105.8) }),
  val: { face: t => ({ sad: win(t, 104.4, 107.6), happy: t > 108.4 }) } };
function camMar(t) {
  if (t < MAR.INS[0]) return camKeys(t, [[MAR.A, { x: -120, y: -150, zoom: .95, ty: 40 }], [MAR.INS[0], { x: 60, y: -150, zoom: 1.15, ty: 46 }]]);
  if (t < MAR.DOOR - .1) return camKeys(t, [[73.6, SH.val], [MAR.DOOR - .1, { ...SH.val, zoom: SH.val.zoom * 1.04, ty: SH.val.ty * 1.04 }]]);
  if (t < 78.4) return camKeys(t, [[MAR.DOOR - .1, SH.door], [78.4, { ...SH.door, x: -40, zoom: .97 }]]);
  if (t < 81.4) return camKeys(t, [[78.4, SH.two], [81.4, { ...SH.two, x: 330 }]]);
  if (t < 84.4) return camKeys(t, [[81.4, SH.counter], [84.4, { ...SH.counter, x: 390 }]]);
  if (t < 86.8) return camOut(teoRush(Math.min(t, 86.6), MAR.DOOR, MART));
  return camKeys(t, [[86.8, SH.val], [MAR.END, { ...SH.val, zoom: SH.val.zoom * 1.06, ty: SH.val.ty * 1.06 }]]);
}
function camMar2(t) {
  if (t < 107.6) return camKeys(t, [[MAR.C2, SH.ivan], [107.6, { ...SH.ivan, zoom: SH.ivan.zoom * 1.04, ty: SH.ivan.ty * 1.04 }]]);
  return camKeys(t, [[107.6, SH.val], [MAR.END2 + 1, { ...SH.val, zoom: SH.val.zoom * 1.1, ty: SH.val.ty * 1.1 }]]);
}
function sceneMar(t) {
  if (win(t, MAR.INS[0], MAR.INS[1])) { vasoEscrito(t, { u: seg(t, MAR.WRITE[0], MAR.WRITE[1]) }); postFx(t, { tone: [255, 244, 230], vig: .4 }); return; }
  sceneCafe(t, DAYM, camMar(t));
}
function sceneMar2(t) { sceneCafe(t, DAYM2, camMar2(t)); }

/* =====================================================================
   MIÉRCOLES · 07:40 · gris: la confesión que tapan el molinillo y el vapor
   ===================================================================== */
const MIE = { A: 112.6, DOOR: 121.0, NOISE: [129.2, 133.0], VRR: [129.2, 132.6], PSS: [130.0, 133.0], END: 154.0 };
const MIET = { jump: 139.4, stay: 1.2, face: t => ({ wide: win(t, 124, 126) || win(t, 129.4, 135.6), happy: t > 135.9 }) };
const DAYX = {
  view: [150, 156, 166, .4], custo: CUSTO, mul: [214, 214, 222], valFlipToTeo: true,
  opens: [MIE.DOOR, rushOut(MIET)], teo: t => teoRush(t, MIE.DOOR, MIET), cup: [126, 140.2],
  ivanFace: t => ({ happy: win(t, 117.6, 119.2) || win(t, 144.2, 146.6), wide: win(t, 129.4, 133) }),
  val: { face: t => ({ blush: win(t, 114, 121) || win(t, 126.4, 133.2), wide: win(t, 117.6, 119.6) || win(t, 133.2, 135.8), sad: win(t, 136, 150.4), tilt: win(t, 146.8, 150.4), happy: t > 150.4 }),
    flip: t => win(t, 112.6, 117.6) },
  wand: t => win(t, MIE.PSS[0], MIE.PSS[1]) ? .7 : .08,
  startle: t => win(t, MIE.VRR[0], MIE.PSS[1]),
};
function camMie(t) {
  if (t < 117.6) return camKeys(t, [[MIE.A, SH.valW], [117.6, { ...SH.valW, zoom: SH.valW.zoom * 1.1, ty: SH.valW.ty * 1.1 }]]);
  if (t < 119.6) return SH.ivan;
  if (t < MIE.DOOR - .1) return SH.val;
  if (t < 123.9) return camKeys(t, [[MIE.DOOR - .1, SH.door], [123.9, { ...SH.door, x: -60, zoom: .95 }]]);
  if (t < 126.4) return SH.two;
  if (t < MIE.NOISE[0]) return camKeys(t, [[126.4, SH.val], [MIE.NOISE[0], { ...SH.val, zoom: SH.val.zoom * 1.12, ty: SH.val.ty * 1.12 }]]);
  if (t < 133.2) return shake(camKeys(t, [[MIE.NOISE[0], SH.two], [133.2, { ...SH.two, zoom: 2.1, ty: -40 }]]), t, 1);
  if (t < 139.4) return camKeys(t, [[133.2, SH.two], [139.4, { ...SH.two, x: 330, zoom: 2.0 }]]);
  if (t < 141.4) return SH.counter;
  if (t < 144.0) return camOut(teoRush(Math.min(t, 143.8), MIE.DOOR, MIET));
  if (t < 146.8) return SH.ivan;
  return camKeys(t, [[146.8, SH.val], [MIE.END, { ...SH.val, zoom: SH.val.zoom * 1.08, ty: SH.val.ty * 1.08 }]]);
}
function sceneMie(t) {
  sceneCafe(t, DAYX, camMie(t));
  bigWord('VRRRRR', t, MIE.VRR[0], MIE.VRR[1], '#ffd84a', { y: .3, dx: -.18, size: 46 });
  bigWord('PSSSHHH', t, MIE.PSS[0], MIE.PSS[1], '#e8f4ff', { y: .52, dx: .16, size: 50 });
}

/* =====================================================================
   JUEVES · 07:42 · sol: la galleta con glasa
   ===================================================================== */
const JUE = { A: 155.0, INS: [156.6, 163.0], WRITE: [157.0, 162.2], DOOR: 163.8, END: 175.0, C2: 194.4, END2: 202.4 };
const JUET = { jump: 165.6, stay: 1.8, noStop: true, cface: t => ({ happy: true }) };
const DAYJ = {
  view: [255, 226, 160, .22], custo: CUSTO, mul: null, scr: [36, 22, 6], valFlipToTeo: true,
  opens: [JUE.DOOR, rushOut(JUET)], teo: t => teoRush(t, JUE.DOOR, JUET), cup: [163.0, 166.4], cupO: { cookie: true },
  ivanFace: t => ({ wide: win(t, 164, 168.6) }),
  val: { face: t => ({ blush: win(t, 155, 157) || win(t, 163, 175), happy: win(t, 166, 168.4), love: win(t, 171, 174) }) },
  startle: t => win(t, 164.0, 170.6),
};
const DAYJ2 = { ...DAYJ, teo: null, opens: [], cup: null,
  ivanFace: t => ({ tilt: false, happy: win(t, 198, 200.6) }),
  val: { x: t => 296, flip: t => true, rot: t => .22, face: t => ({ sad: true, blink: (t * .5) % 1 < .12 }) },
  wand: t => .08 + .6 * clamp(1 - Math.abs(t - 197.5) / .45) };
function camJue(t) {
  if (t < JUE.INS[0]) return SH.valW;
  if (t < JUE.DOOR - .1) return camKeys(t, [[JUE.INS[1], SH.val], [JUE.DOOR - .1, SH.val]]);
  if (t < 165.6) return camKeys(t, [[JUE.DOOR - .1, SH.door], [165.6, { ...SH.door, x: 40, zoom: 1.0 }]]);
  if (t < 168.4) return camKeys(t, [[165.6, SH.counter], [168.4, { ...SH.counter, x: 400 }]]);
  if (t < 170.8) return camOut(teoRush(Math.min(t, 170.6), JUE.DOOR, JUET));
  return camKeys(t, [[170.8, SH.val], [JUE.END, { ...SH.val, zoom: SH.val.zoom * 1.08, ty: SH.val.ty * 1.08 }]]);
}
const camJue2 = t => t < 197.9 ? camKeys(t, [[JUE.C2, fr(250, 712, 2.6, -150, 20, 0)], [197.9, fr(250, 712, 2.8, -150, 20, 0)]]) : t < 200.8 ? SH.ivan : camKeys(t, [[200.8, SH.ivVal], [JUE.END2 + 1, { ...SH.ivVal, zoom: 1.7 }]]);
function sceneJue(t) {
  if (win(t, JUE.INS[0], JUE.INS[1])) { galleta(t, { u: seg(t, JUE.WRITE[0], JUE.WRITE[1]) }); postFx(t, { tone: [255, 244, 230], vig: .4 }); return; }
  sceneCafe(t, DAYJ, camJue(t));
}
function sceneJue2(t) { sceneCafe(t, DAYJ2, camJue2(t)); bigWord('psst', t, 197.3, 198.4, '#e8f4ff', { y: .3, dx: -.2, size: 80, still: true }); }

/* =====================================================================
   SÁBADO · 07:02 · «para tomar aquí»
   ===================================================================== */
const SAB = { A: 265.6, DOOR: 272.6, TRAY: 286.4, INS: [286.8, 293.4], LIFT: [287.2, 289.0], INS2: [296.8, 302.4], POUR: [297.0, 300.6], TABLE: 305.0, OUT: 313.6 };
const SABT = { walk: true, trayOff: SAB.TRAY, face: t => ({ happy: t > 278.2, blush: win(t, 283.2, 286.8) || t > 293.4, love: t > 302.6 }) };
const DAYS = {
  view: [255, 196, 120, .3], custo: CUSTO, mul: null, scr: [44, 24, 4], valFlipToTeo: true,
  opens: [SAB.DOOR], teo: t => teoRush(t, SAB.DOOR, SABT), cup: [302.4, 305], cupX: 380, cupO: { lid: false },
  ivanFace: t => ({ wide: win(t, 272.8, 276) || win(t, 283.4, 286), happy: win(t, 266.6, 268.6) || win(t, 293.4, 305) }),
  val: { face: t => ({ sad: win(t, 265.6, 273), wide: win(t, 273, 278.4) || win(t, 283.4, 284.6), blush: t > 284.6, love: t > 293.4 }) },
  items: (put_, t) => { if (t >= SAB.TRAY) put_(690, () => trayCloche(420, 105, 690, .9)); },
  fx: (t, B, V) => { heartsUp(t, V.x, V.y + 60, V.z, 293.6, 2.6, 6, 1); },
};
/* la mesa del ventanal: Teo y Valeria sentados (los clientes miran) */
const DAYS2 = { ...DAYS, teo: null, opens: [], cup: null, valHide: true, items: null, fx: null,
  custo: CUSTO.slice(1), startle: t => win(t, SAB.TABLE + .8, SAB.TABLE + 1.6),
  ivanFace: t => ({ happy: true, blink: false }), ivanHop: t => win(t, 306, 307.6) ? Math.abs(Math.sin(t * 9)) * 6 : 0,
  outside: t => { const y = 66, k = Math.floor(t * 2) % 2; pxDraw('ramiro', { blink: (t * .4) % 1 < .08, quack: win(t, 308, 309.4) && k === 1 }, -700, y, 430); posMark('ramiro', -700, y, 430, 49); },
};
DAYS2.items = (put_, t) => {
  put_(470, () => { bill(MOX.table, -470, 0, 470); counterCupT(-492, 466); counterCupT(-448, 466, true); });
  put_(494, () => { pxDraw('teo', { clogs: true, happy: true, blush: true, love: win(t, 305, 306.4), blink: (t * .5) % 1 < .05 }, -506, 52, 494); pxDraw('valeria', { happy: true, blush: true, love: t > 309.6, blink: (t * .37) % 1 < .05 }, -434, 52, 494, { flip: true }); });
  posMark('teo', -506, 52, 494, 96); posMark('valeria', -434, 52, 494, 80);
};
/* taza en la mesa (con su corazón de espuma, sin tapa) */
function counterCupT(x, z, heart) { const s = PS(z), p = PJ(x, -80, z); ctx.fillStyle = 'rgb(250,248,244)'; ctx.fillRect(p[0] - 6 * s, p[1] - 9 * s, 12 * s, 9 * s); ctx.fillStyle = 'rgb(196,140,90)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 9 * s, 6 * s, 1.5 * s, 0, 0, TAU); ctx.fill(); if (heart) { ctx.fillStyle = 'rgb(250,244,230)'; heartPath(ctx, p[0], p[1] - 9.2 * s, 1.6 * s); ctx.fill(); } }
function camSab(t) {
  if (t < 268.8) return SH.ivan;
  if (t < SAB.DOOR - .1) return SH.val;
  if (t < 278.2) return camKeys(t, [[SAB.DOOR - .1, SH.door], [278.2, { ...SH.door, x: 20, zoom: 1.0 }]]);
  if (t < 283.2) return camKeys(t, [[278.2, SH.val], [283.2, { ...SH.val, zoom: SH.val.zoom * 1.05, ty: SH.val.ty * 1.05 }]]);
  if (t < SAB.INS[0]) return camKeys(t, [[283.2, SH.two], [SAB.INS[0], { ...SH.two, x: 340, zoom: 2.15, ty: -40 }]]);
  if (t < SAB.INS2[0]) return camKeys(t, [[SAB.INS[1], SH.valW], [SAB.INS2[0], { ...SH.valW, zoom: SH.valW.zoom * 1.06, ty: SH.valW.ty * 1.06 }]]);
  return camKeys(t, [[SAB.INS2[1], SH.two], [SAB.TABLE, { ...SH.two, zoom: 2.05 }]]);
}
const SHT = fr(-470, 480, 2.3, -105, 20, -40);
const camSab2 = t => t < 309.6 ? camKeys(t, [[SAB.TABLE, SHT], [309.6, { ...SHT, zoom: SHT.zoom * 1.06, ty: SHT.ty * 1.06 }]]) : camKeys(t, [[309.6, { ...SHT, zoom: SHT.zoom * 1.06, ty: SHT.ty * 1.06 }], [SAB.OUT + 1, { x: -360, y: -150, zoom: .82, ty: 30 }]]);
function sceneSab(t) {
  if (win(t, SAB.INS[0], SAB.INS[1])) { campana(t, { u: seg(t, SAB.LIFT[0], SAB.LIFT[1]) }); postFx(t, { tone: [255, 244, 230], vig: .4 }); return; }
  if (win(t, SAB.INS2[0], SAB.INS2[1])) { latte(t, { u: seg(t, SAB.POUR[0], SAB.POUR[1]), pour: t < SAB.POUR[1] }); postFx(t, { tone: [255, 244, 230], vig: .4 }); return; }
  sceneCafe(t, DAYS, camSab(t));
}
function sceneSab2(t) { sceneCafe(t, DAYS2, camSab2(t)); }
