/* =====================================================================
   FRECUENCIA MEDIALUNA · ACTOS II Y III: ALMAGRE
   El amanecer y el contenedor · el vestíbulo · la semana en el tejado · la primera emisión · Almagre escucha · la noche del 88.8
   · el epílogo en Ciudad Rejilla
   ===================================================================== */
const SF = { A: 142.0, BUSGO: [142.0, 146.0], WALK: [152.8, 156.6], PEEK: 156.8, KIT: [158.4, 163.4], GO: [166.4, 168.0], END: 168.0 };
const SG = { A: 168.0, IN: [168.4, 171.0], KEY: 191.0, HUG: [204.0, 207.0], END: 210.0 };
const SH = { A: 210.0, PUF: 215.6, PAZ_IN: [219.0, 222.0], MAST: [226.0, 232.0], LIGHTS: 232.0, PAZ_OUT: [236.0, 238.0], END: 238.0 };
const SI = { A: 238.0, CNT: [247.8, 251.4], ONE: 251.6, RING: [251.8, 253.0], SONG: 262.6, END: 270.0 };
const SJ = { CAFE: 270.0, PARK: 282.0, CALLE: 292.0, HOTEL: 304.0, FULL: 309.0, END: 318.0 };
const SK = { A: 318.0, NEON: [318.6, 320.8], ROOF: 328.0, CNT: [330.8, 333.6], FIRE: 350.4, END: 360.0 };
const FIRE_N = 6, FIRE_DT = 1.5;
const SL = { A: 360.0, END: 374.0 };
const FIN = { A: 374.0, END: 388.0 };
/* la radio pequeña rosa (como Lola, en miniatura) que suena en todas partes; notas que suben */
function miniRadio(x, y, z, t, o = {}) {
  const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(p[0] - 9 * s, p[1] - 13 * s, 18 * s, 13 * s); ctx.fillStyle = 'rgb(252,236,214)'; ctx.fillRect(p[0] - 7 * s, p[1] - 11 * s, 9 * s, 5 * s); ctx.fillStyle = 'rgb(60,40,56)'; ctx.fillRect(p[0] - 7 * s, p[1] - 5 * s, 14 * s, 4 * s);
  ctx.strokeStyle = 'rgb(200,204,214)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(p[0] + 7 * s, p[1] - 13 * s); ctx.lineTo(p[0] + 2 * s, p[1] - 32 * s); ctx.stroke(); LGF(p[0], p[1] - 6 * s, 30 * s, '255,120,170', .5);
  if (o.notes !== false) for (let i = 0; i < 3; i++) { const ph = (t * 1.1 + i / 3) % 1; ctx.fillStyle = `rgba(255,170,210,${1 - ph})`; ctx.font = `${Math.max(5, 10 * s)}px serif`; ctx.textAlign = 'center'; ctx.fillText('♪', p[0] + (i - 1) * 12 * s + Math.sin(t * 3 + i) * 3 * s, p[1] - 16 * s - ph * 30 * s); }
}
/* el teléfono viejo del tejado (con su cable que baja por la escalera) */
function oldPhone(x, y, z, t, ring) { const s = PS(z), sh = ring ? Math.sin(t * 60) * 1.5 * s : 0, p = PJ(x, -y, z); ctx.fillStyle = 'rgb(160,40,50)'; ctx.beginPath(); ctx.roundRect(p[0] - 11 * s + sh, p[1] - 9 * s, 22 * s, 9 * s, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(130,30,40)'; ctx.fillRect(p[0] - 13 * s + sh, p[1] - 14 * s - (ring ? 2 * s : 0), 26 * s, 5 * s); ctx.fillStyle = 'rgb(240,230,210)'; ctx.beginPath(); ctx.arc(p[0] + sh, p[1] - 5 * s, 3 * s, 0, TAU); ctx.fill(); }
/* ---------- F · el amanecer en la calle Almagre ---------- */
const LX0 = HX - 1100, DX = HX - 650;
function lolaAlba(t) {
  if (t < SF.WALK[0]) return { x: LX0, z: 560, f: { blink: (t * .4) % 1 < .07, wide: win(t, 146, 150), happy: win(t, 150.6, 153) }, flip: win(t, 146.4, 148.6), box: true };
  if (t < SF.WALK[1]) { const u = seg(t, SF.WALK[0], SF.WALK[1]); return { x: lerp(LX0, DX - 40, u), z: lerp(560, 600, u), f: walk(t, .3), box: true }; }
  if (t < SF.GO[0]) return { x: DX - 40, z: 600, y: win(t, SF.PEEK, SF.PEEK + .8) ? hop(seg(t, SF.PEEK, SF.PEEK + .8), 26) : 0, f: { wide: win(t, SF.PEEK, SF.KIT[0]), happy: t > SF.KIT[1], blink: (t * .4) % 1 < .05 }, kit: t > SF.KIT[1], box: t < SF.KIT[1] };
  const u = seg(t, SF.GO[0], SF.GO[1] + 1.2); return { x: lerp(DX - 40, HX, u), z: lerp(600, 1300, u), f: walk(t, .3), kit: true };
}
function camAlba(t) {
  const wide = { x: LX0 + 500, y: -150, zoom: 1.0, ty: 110 }, close = fr(LX0, 560, 2.6, -46, 30), dump = fr(DX, 600, 2.2, -60, 30);
  if (t < 146.4) return camKeys(t, [[SF.A, { ...wide, x: LX0 + 200 }], [146.4, wide]]);
  if (t < SF.WALK[0]) return close;
  if (t < SF.GO[0]) return dump;
  return camKeys(t, [[SF.GO[0], dump], [SF.END + 1, { ...wide, x: HX - 200 }]]);
}
function sceneAlba(t) {
  if (win(t, SF.KIT[0], SF.KIT[1])) { kitInserto(t, seg(t, SF.KIT[0], SF.KIT[1])); return; }
  SOL.on = 0; camSet(camAlba(t)); fill('#f0c8b4');
  const L = lolaAlba(t), bx = t < SF.BUSGO[1] ? lerp(LX0 + 200, LX0 + 3000, sm(seg(t, SF.BUSGO[0], SF.BUSGO[1]))) : null;
  drawCalle(t, { teoX: () => -1e5, ...avenida(t, { night: .3, hotelLitP: .3, neon: Math.floor(t * 2.3) % 7 !== 0 }),
    items: put_ => {
      if (bx !== null) put_(900, () => { if (!PROPX.busN) PROPX.busN = paintBusN(); bill(PROPX.busN, bx, 0, 900); });
      put_(640, () => dumpster(DX, 640, t > SF.PEEK));
      put_(L.z, () => { pxShadow('lola', L.x, L.z, L.y || 0); pxDraw('lola', L.f, L.x, L.y || 0, L.z, { flip: L.flip }); posMark('lola', L.x, L.y || 0, L.z, 90); if (L.box) recordBox(L.x + 34, 36, L.z - 4, t); if (L.kit) kitBox(L.x + 30, 50, L.z - 4, t, { ant: .3 }); });
    } });
  grade(null, [70, 30, 30]); grade([255, 226, 214]); postFx(t, { tone: [255, 236, 226], vig: .55 });
}
/* ---------- G · el vestíbulo del Hotel Medialuna ---------- */
function lolaHotel(t) {
  const P = [[SG.IN[0], -470, 400], [SG.IN[1], 0, 500]]; if (t < SG.HUG[0]) { const R = route(t, P); return { x: R.x, z: R.z, f: { ...(R.moving ? walk(t, .3) : {}), sad: win(t, 173.4, 182.6), wide: win(t, 182.6, 185), happy: t > 190, tears: t > 196.6, blink: (t * .4) % 1 < .05 }, kit: true }; }
  return { x: 30, z: 520, f: { happy: true, tears: t < 207, blink: (t * .4) % 1 < .05 }, kit: true };
}
const PAZ_RUTA = [[201.6, HL.PAZ.x, HL.PAZ.z], [202.2, 190, 672], [203.4, 352, 672], [204.4, 352, 545], [206.0, 100, 520]];
function pazHotel(t) {
  if (t < 201.6) return { x: HL.PAZ.x, y: HL.PAZ.y, z: HL.PAZ.z, f: { blink: (t * .35) % 1 < .05, happy: win(t, 170, 173.4) || t > 185.4, wide: win(t, 182.6, 185.4), tears: win(t, 197, 204) } };
  /* rodea el mostrador por su extremo derecho (no lo atraviesa) */
  const R = route(t, PAZ_RUTA), y = t < 202.2 ? lerp(HL.PAZ.y, 0, seg(t, 201.6, 202.2)) + Math.sin(seg(t, 201.6, 202.2) * PI) * 16 : 0;
  return { x: R.x, y, z: R.z, f: { happy: true, blink: blinkAt(t, 5), ...(R.moving ? walk(t, .3) : {}) } };
}
const hotelDoor = (t0) => t => { const d = t - t0; return d < 0 || d > 3 ? 0 : d < .4 ? 1.1 * eio(d / .4) : d < 2.2 ? 1.1 : 1.1 * (1 - eio((d - 2.2) / .8)); };
function camHotel(t) {
  const wide = fr(-20, 560, 1.15, -100, 0), duo = fr(80, 580, 2.0, -70, 20), paz = fr(HL.PAZ.x, HL.PAZ.z, 2.8, -96, 10, 10), lola = fr(0, 500, 2.8, -46, 20, -20);
  if (t < 173.4) return camKeys(t, [[SG.A, push(wide, .95)], [173.4, wide]]);
  if (t < 182.6) return lola;
  if (t < 190.2) return paz;
  if (t < 197.0) return duo;
  if (t < 200.4) return lola;
  if (t < 201.6) return paz;
  if (t < 204.6) { const go = fr(150, 580, 1.45, -80, 0); return camKeys(t, [[201.6, go], [204.6, push(go, 1.08)]]); }
  return camKeys(t, [[204.6, duo], [SG.END + 1, push(duo, 1.15)]]);
}
function sceneHotel(t) {
  SOL.on = 0; camSet(camHotel(t)); fill('#2a1a1c');
  const L = lolaHotel(t), P = pazHotel(t);
  drawHotel(t, { outside: [255, 210, 180], doorAng: hotelDoor(SG.A), radioOn: true,
    items: put_ => {
      put_(P.z, () => { pxDraw('paz', P.f, P.x, P.y, P.z, { flip: t < 201.6 || t > 204.4 }); posMark('paz', P.x, P.y, P.z, 87);
        if (t < 201.6) { const s = PS(P.z), p = PJ(P.x + 22, -P.y - 30, P.z - 4), wob = Math.sin(t * 9) * 2 * s; ctx.strokeStyle = 'rgb(214,170,100)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] + wob); ctx.lineTo(p[0] + 10 * s, p[1] - 6 * s - wob); ctx.moveTo(p[0] - 8 * s, p[1] - 6 * s - wob); ctx.lineTo(p[0] + 10 * s, p[1] + wob); ctx.stroke(); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(p[0] - 6 * s, p[1] - 3 * s, 12 * s, 6 * s); } });
      put_(L.z, () => { pxShadow('lola', L.x, L.z, 0); pxDraw('lola', L.f, L.x, 0, L.z); posMark('lola', L.x, 0, L.z, 90); kitBox(L.x + 30, 48, L.z - 4, t, { ant: .3 }); });
      if (t > SG.KEY && t < SG.HUG[0]) put_(HL.CTR.z0 - 1, () => { const p = PJ(40, HL.CTR.top - 2, HL.CTR.z0 + 6), s = PS(HL.CTR.z0); ctx.fillStyle = 'rgb(214,176,96)'; ctx.fillRect(p[0] - 2 * s, p[1] - 10 * s, 4 * s, 10 * s); ctx.fillStyle = 'rgb(160,40,60)'; ctx.fillRect(p[0] - 5 * s, p[1] - 2 * s, 10 * s, 6 * s); ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.max(3, 4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('7', p[0], p[1] + 3 * s); });
    } });
  postFx(t, { tone: [255, 232, 214], vig: .62 });
}
/* ---------- H · una semana en el tejado ---------- */
function lolaTejado(t, o = {}) { return { x: AZ.CRATE.x + 86, y: 0, z: AZ.CRATE.z, flip: true, f: { phones: o.phones, blink: (t * .45) % 1 < .05, ...(o.f ? o.f(t) : {}) } }; }
function pazTejado(t, P) { if (!P) return null; const R = route(t, P); return { x: R.x, y: R.y, z: R.z, f: { blink: (t * .35) % 1 < .05, happy: true, ...(R.moving ? walk(t, .3) : {}) }, moving: R.moving }; }
const DAYS_LBL = [{ t0: 210.4, t1: 214.8, big: 'LUNES', small: 'EL TEJADO DEL HOTEL MEDIALUNA', col: '#ec78a8' }, { t0: 218.4, t1: 222.6, big: 'MIÉRCOLES', small: '', col: '#ec78a8' }, { t0: 228.4, t1: 232.6, big: 'VIERNES', small: '', col: '#ec78a8' }];
function sceneTejado(t) {
  SOL.on = 0; const wide = fr(-60, 620, 1.6, -80, 20), close = fr(40, 580, 2.4, -60, 20);
  camSet(t < SH.PAZ_IN[0] ? (t < 213 ? wide : close) : t < SH.MAST[0] ? wide : t < SH.LIGHTS + 1.6 ? { x: 120, y: -260, zoom: 1.0, ty: 60 } : close); fill('#0a0c1a');
  const L = lolaTejado(t, { f: t => ({ wide: win(t, SH.PUF, SH.PUF + 1.6), happy: win(t, 222, 226) || win(t, SH.LIGHTS, 236), blink: win(t, 210, 215) && (t * 2) % 1 < .5 }) });
  const P = pazTejado(t, [[SH.PAZ_IN[0], -700, 520], [SH.PAZ_IN[1], AZ.CHAIR.x, AZ.CHAIR.z + 10, 0], [SH.PAZ_OUT[0], AZ.CHAIR.x, AZ.CHAIR.z + 10], [SH.PAZ_OUT[1], -700, 520]]);
  const soot = t > SH.PUF && t < 219;
  drawAzotea(t, { night: true, cityLit: .35, mast: lerp(0, 520, eio(seg(t, SH.MAST[0], SH.MAST[1]))), lights: t > SH.LIGHTS, kit: { on: t > 226, ant: .5 },
    items: put_ => {
      put_(L.z, () => { if (soot) { const c = pxCell('lola', L.z), [fx, fy] = pxFoot(L.x, 0, L.z); pxBlit(sootLola(L.f), fx, fy, c); } else pxDraw('lola', L.f, L.x, 0, L.z, { flip: true }); posMark('lola', L.x, 0, L.z, 90); });
      if (P && t > SH.PAZ_IN[0] && t < SH.PAZ_OUT[1]) put_(P.z + 1, () => { pxDraw('paz', P.f, P.x, P.moving ? 0 : 30, P.z, { flip: P.x > AZ.CHAIR.x + 10 ? false : false }); posMark('paz', P.x, 0, P.z, 87);
        const s = PS(P.z), q = PJ(P.x + 24, -60, P.z - 4); ctx.fillStyle = 'rgb(250,248,244)'; ctx.fillRect(q[0] - 5 * s, q[1] - 7 * s, 10 * s, 8 * s); for (let i = 0; i < 2; i++) { const ph = (t * .6 + i / 2) % 1; ctx.fillStyle = `rgba(255,255,255,${.5 * (1 - ph)})`; ctx.fillRect(q[0] - 1 * s + Math.sin(t * 3 + i) * 2 * s, q[1] - 9 * s - ph * 14 * s, 2 * s, 2 * s); } });
    },
    fx: t2 => {
      /* chispas del soldador (lunes) */
      if (t2 < SH.PUF) { const p = toPx(PJ(AZ.CRATE.x + 10, -64, AZ.CRATE.z)), c = Math.max(1, Math.round(2 * PS(AZ.CRATE.z) * U)); pxBurst(p[0], p[1], c, (t2 * 2.3) % .6, 10, Math.floor(t2 * 2.3), [[255, 240, 180], [255, 180, 80], [180, 220, 255]], 8, 8, .6); LGF(...PJ(AZ.CRATE.x + 10, -64, AZ.CRATE.z), 40 * PS(AZ.CRATE.z), '200,220,255', .6 * (Math.sin(t2 * 40) > 0 ? 1 : .3)); }
      /* el ¡PUF! */
      if (win(t2, SH.PUF, SH.PUF + 2)) { const a = t2 - SH.PUF, s = PS(AZ.CRATE.z); for (let i = 0; i < 8; i++) { const p = PJ(AZ.CRATE.x + 10 + Math.cos(i) * 20 * a, -70 - a * 40 - i * 4, AZ.CRATE.z); ctx.fillStyle = `rgba(70,66,70,${.7 * (1 - a / 2)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (10 + i * 2) * s * (1 + a), 0, TAU); ctx.fill(); } }
    } });
  postFx(t, { tone: [220, 214, 255], vig: .66 });
  bigWord('¡PUF!', t, SH.PUF, SH.PUF + 1, '#ffd84a', { y: .28, size: 60 });
  for (const L2 of DAYS_LBL) labelDraw(L2, t);
}
const SOOTL = new Map();
function sootLola(f) { const key = JSON.stringify(f); let s = SOOTL.get(key); if (s) return s; const c = elencoCanvas('lola', f); s = mk(c.width, c.height); const g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(40,34,36,.7)'; g.fillRect(0, 0, s.width, s.height); s.foot = c.foot; SOOTL.set(key, s); return s; }
/* ---------- I · la primera emisión ---------- */
function sceneEmision(t) {
  SOL.on = 0; const close = fr(40, 580, 2.4, -60, 20), kitC = fr(AZ.CRATE.x + 10, AZ.CRATE.z, 4.2, -62, 0), wideN = { x: 0, y: -300, zoom: .9, ty: 120 };
  camSet(t < SI.CNT[0] ? close : t < SI.RING[1] ? kitC : t < SI.SONG ? push(close, 1.05) : camKeys(t, [[SI.SONG, close], [SI.END, wideN]])); fill('#0a0c1a');
  const listeners = t > SI.ONE ? 1 : 0, ring = win(t, SI.RING[0], SI.RING[1]) && Math.floor(t * 4) % 2 === 0;
  const L = lolaTejado(t, { phones: true, f: t => ({ sad: win(t, 247.8, SI.ONE), wide: win(t, SI.ONE, 253.4), tears: t > 254.6 && t < 262, happy: t > 253.4, sing: t > SI.SONG && Math.floor(t * 2.2) % 2 === 0 }) });
  drawAzotea(t, { night: true, cityLit: .45, mast: 520, signal: true, lights: true, kit: { on: true, counter: listeners, ant: .6 },
    items: put_ => {
      put_(L.z + 1, () => { pxDraw('lola', L.f, L.x, 0, L.z, { flip: true, rot: t > SI.SONG ? Math.sin(t * 4.4) * .06 : 0 }); posMark('lola', L.x, 0, L.z, 90); });
      put_(AZ.CRATE.z - 1, () => { if (t < SI.RING[1]) oldPhone(AZ.CRATE.x - 34, 50, AZ.CRATE.z - 4, t, ring); const m = PJ(AZ.CRATE.x + 52, -76, AZ.CRATE.z - 6), s = PS(AZ.CRATE.z); ctx.fillStyle = 'rgb(30,30,36)'; ctx.beginPath(); ctx.roundRect(m[0] - 4 * s, m[1] - 8 * s, 8 * s, 14 * s, 3 * s); ctx.fill(); });
    } });
  postFx(t, { tone: [220, 214, 255], vig: .66 });
}
/* ---------- J · Almagre escucha ---------- */
const VALC = { x: 340, y: 105, z: 712 };
function sceneMontaje(t) {
  const beat = Math.floor(t * 132 / 60) % 2;
  if (t < SJ.PARK) {   /* Molienda: Valeria baila; Teo entra corriendo y se para a bailar; Iván lo dice */
    SOL.on = 0; camSet(t < 274 ? fr(320, 680, 2.0, -130, 0) : { x: 200, y: -130, zoom: 1.35, ty: 50 }); fill('#1c1210');
    const teoIn = seg(t, 274.0, 275.6), tx = lerp(-640, 220, teoIn);
    drawCafe(t, { viewTint: [255, 226, 170, .2], custo: [[-470, 470, 0, true, 'mateo'], [600, 830, 1, false, 'ines'], [-200, 380, 1, false, 'anselmo']], opens: [274.0], doorAng: hotelDoor(274.0),
      ivan: { x: 560, z: 600, f: { happy: true, legL: beat }, flip: true }, startle: () => false,
      items: put_ => {
        /* Valeria baja del mostrador de un salto y baila con Teo, frente a frente (ya son pareja) */
        const hop = seg(t, 277.0, 277.8), vx = lerp(VALC.x, 285, hop), vy = lerp(VALC.y, 0, hop) + Math.sin(hop * PI) * 60, vz = lerp(VALC.z, 590, hop), duo = t > 277.8, love = duo && Math.floor(t * 132 / 60 / 4) % 2 === 1;
        put_(vz - .5, () => { pxDraw('valeria', duo ? { happy: !love, love, blink: !love && blinkAt(t, 2), legL: beat } : { happy: beat === 0, blink: beat === 1 }, vx, vy + (duo ? (1 - beat) * 4 : hop > 0 ? 0 : beat * 3), vz, { flip: duo ? true : beat === 1, rot: duo ? (beat ? .06 : -.06) : 0 }); posMark('valeria', vx, vy, vz, 80); });
        if (duo) for (let k = 0; k < 4; k++) { const a = ((t - 278.2 - k * .9) % 3.6) / 1.4; if (t > 278.2 + k * .9) put_(589, () => pxHeart(252 + (hsh(k, 3) - .5) * 30, 90, 589, a)); }
        put_(704, () => miniRadio(250, 105, 704, t));
        if (t > 274.0) put_(585, () => { const run = teoIn < 1; pxDraw('teo', { clogs: true, happy: !run && !love, love, wide: run, blink: !run && !love && blinkAt(t, 1), ...(run ? legs(t) : { legL: beat * 2 }) }, tx, run ? 0 : (duo ? (1 - beat) : beat) * 4, 585, { rot: duo ? (beat ? .06 : -.06) : 0 }); posMark('teo', tx, 0, 585, 96); });
      } });
    if (POS.teo !== undefined) POS.ivan = POS.teo;   // la caja de Iván arriba: abajo están bailando
    postFx(t, { tone: [255, 232, 206], vig: .62 }); listenersHUD(37, t); return;
  }
  if (t < SJ.CALLE) {   /* el estanque: Ramiro se mece */
    SOL.on = 0; camSet(fr(3460, 860, 2.4, -20, 20, -30)); fill('#cfe0d8');
    put(700, () => miniRadio(3330, 40, 700, t));
    drawParque(t, { teo: () => ({ hide: true }), duck: (tt, i) => i ? { x: -1e5, z: 860, f: {}, k: 1, bob: 0 } : { x: 3460 + Math.sin(tt * 1.4) * 20, z: 860, f: { quack: beat === 1 && Math.floor(tt) % 3 === 0, blink: false }, k: 1, flip: beat === 1, bob: Math.sin(tt * PI * 132 / 60) * 3 },
      rings: tt => { const o = []; for (let k = 0; k < 5; k++) o.push([Math.floor(tt / (60 / 132)) * (60 / 132) - k * .45, 3460, 860, .5]); return o; } });
    postFx(t, { tone: [246, 252, 236], vig: .55 }); listenersHUD(412, t); return;
  }
  if (t < SJ.HOTEL) {   /* la calle: vecinos con radios que van bailando */
    SOL.on = 0; camSet({ x: CA.END - 300 + (t - SJ.CALLE) * 30, y: -150, zoom: 1.1, ty: 110 }); fill('#c8d2d8');
    drawCalle(t, { teoX: () => -1e5, ...avenida(t, { night: 0 }), items: put_ => { ['mateo', 'ines', 'anselmo', 'carmen', 'nora', 'lucia'].forEach((id, i) => { const x = CA.END - 900 + i * 260 + Math.sin(t * .5 + i) * 40, z = 560 + (i % 2) * 40; put_(z, () => { pxDraw(id, { happy: i % 3 !== 1, blink: blinkAt(t, i), legL: (beat + i) % 2 }, x, ((beat + i) % 2) * 4, z, { flip: i % 2 === 1 }); if (i % 2 === 0) miniRadio(x + 24, 40, z - 2, t, { notes: i === 0 }); }); }); } });
    postFx(t, { tone: [255, 246, 228], vig: .5 }); listenersHUD(1287, t); return;
  }
  /* el hotel se llena */
  SOL.on = 0; camSet(fr(20, 560, 1.4, -90, 0)); fill('#2a1a1c');
  drawHotel(t, { outside: [255, 236, 200], full: t > SJ.FULL, radioOn: true, items: put_ => {
    put_(HL.PAZ.z, () => { pxDraw('paz', { happy: true, legL: beat }, HL.PAZ.x, HL.PAZ.y + beat * 3, HL.PAZ.z, { flip: true }); posMark('paz', HL.PAZ.x, HL.PAZ.y, HL.PAZ.z, 87); });
    ['mateo', 'ines', 'anselmo', 'nora'].forEach((id, i) => put_(480 - i * 40, () => pxDraw(id, { happy: true, blink: (t * .4 + i * .2) % 1 < .05, legL: (beat + i) % 2 }, -60 - i * 90, 0, 480 - i * 40)));
  } });
  postFx(t, { tone: [255, 232, 214], vig: .62 }); listenersHUD(2048, t);
}
/* ---------- K · la noche del 88.8 ---------- */
const CROWD = [['teo', -170, 340], ['valeria', -80, 340], ['ivan', 50, 320], ['mateo', 150, 370], ['ines', 260, 330], ['anselmo', -280, 380], ['nora', 370, 380], ['carmen', -390, 330], ['lucia', 470, 350], ['rosa', 560, 370]];
function sceneNoche(t) {
  if (win(t, SK.CNT[0], SK.CNT[1])) { contadorBig(t, 4096); return; }
  const beat = Math.floor(t * 132 / 60) % 2;
  if (t < SK.ROOF) {
    SOL.on = 0; const sign = { x: HX, y: -1450, zoom: 1.0, ty: 160 }, crowd = fr(HX + 40, 350, .86, -110, 40); camSet(camKeys(t, [[SK.A, sign], [321.8, sign], [325.2, crowd], [SK.ROOF, push(crowd, 1.06)]])); fill('#0a0c1a');
    const neonK = clamp((t - SK.NEON[0]) / (SK.NEON[1] - SK.NEON[0])), flick = neonK < 1 ? (hsh(Math.floor(t * 14), 2) > .4 ? 1 : 0) : 1;
    const lit = [], radioK = neonK > 0 ? flick : 0;
    drawCalle(t, { teoX: () => -1e5, ...avenida(t, { night: 1, hotelLit: true, litRects: lit, radioK, lights: LGF }),
      items: put_ => { put_(CA.ZF - 45, nightLayerSplit); const love = Math.floor(t * 132 / 60 / 4) % 2 === 1;
        for (const [id, dx, z] of CROWD) put_(z, () => { const pair = id === 'teo' || id === 'valeria', f = id === 'teo' ? { clogs: true, happy: !love, love, legL: beat * 2 } : pair ? { happy: !love, love, legL: beat } : { happy: true, legL: beat, blink: blinkAt(t, dx) }; pxDraw(id, f, HX + dx, (pair ? 1 - beat : (beat + dx / 60 | 0) % 2) * 6, z, { flip: pair ? id === 'valeria' : (dx / 60 | 0) % 2 === 0, rot: pair ? (beat ? .07 : -.07) : 0 }); });
        for (let k = 0; k < 3; k++) if (t > SK.A + 4 + k * 1.1) put_(339, () => pxHeart(HX - 125 + (hsh(k, 4) - .5) * 30, 100, 339, ((t - SK.A - 4 - k * 1.1) % 3.3) / 1.5)); },
    });
    nightLayerCompose([34, 40, 92], .72, lit);
    hotelNeon(t, true, radioK, () => {});   // el neón, nítido por encima del velo
    /* la fiesta: luces de colores que bañan a los vecinos (encima del velo) */
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [, dx, z] of CROWD) { const p = PJ(HX + dx, -60, z), r = 130 * PS(z), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(${['255,120,180', '120,220,255', '255,214,120'][Math.abs(dx) % 3]},.35)`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } ctx.restore();
    postFx(t, { tone: [230, 220, 255], vig: .6 }); return;
  }
  /* el tejado: Lola al micro, Doña Paz a su lado; luego la cámara sube sobre Almagre y fuegos */
  SOL.on = 0; const duo = fr(-70, 580, 1.9, -60, 20), up = { x: 0, y: -1100, zoom: .7, ty: 340 };
  camSet(t < 341 ? (t < 334.2 ? fr(40, 580, 2.4, -60, 20) : duo) : t < 343.4 ? fr(AZ.CHAIR.x, AZ.CHAIR.z, 2.8, -60, 20) : camKeys(t, [[343.4, duo], [348.4, duo], [351.6, up], [SK.END, push(up, 1.04)]])); fill('#0a0c1a');
  drawAzotea(t, { night: true, cityLit: .9, mast: 520, signal: true, lights: true, kit: { on: true, counter: 4096, ant: .6 },
    items: put_ => {
      put_(AZ.CRATE.z + 1, () => { pxDraw('lola', { phones: true, happy: t < 341 || t > 343.4, sing: t > 347.6 && beat === 1, tears: win(t, 334.2, 343.4), blink: (t * .45) % 1 < .05 }, AZ.CRATE.x + 86, 0, AZ.CRATE.z, { flip: true, rot: t > 347.6 ? Math.sin(t * 4.4) * .06 : 0 }); posMark('lola', AZ.CRATE.x + 86, 0, AZ.CRATE.z, 90); });
      put_(AZ.CHAIR.z + 11, () => { pxDraw('paz', { happy: true, tears: t > 340.4, legL: t > 347.6 ? beat : 0 }, AZ.CHAIR.x, 30, AZ.CHAIR.z + 10); posMark('paz', AZ.CHAIR.x, 30, AZ.CHAIR.z + 10, 87); });
    },
    fx: t2 => { if (t2 < SK.FIRE - .5) return; for (let b = 0; b < FIRE_N; b++) { const t0 = SK.FIRE + b * FIRE_DT, a = t2 - t0; if (a < -.5 || a > 2.4) continue; const cx = (hsh(b, 1) - .5) * 2400, cy = -2300 - hsh(b, 2) * 900, col = ['255,120,180', '120,220,255', '255,214,120'][b % 3];
      if (a < 0) { const r = PJ(cx, cy + (-a / .5) * 1400, 3000); ctx.fillStyle = `rgba(${col},.9)`; ctx.fillRect(r[0] - 2, r[1] - 2, 4, 9); continue; }
      const c = PJ(cx, cy, 3000), s3 = PS(3000);
      for (let i = 0; i < 36; i++) { const ang = i / 36 * TAU + b, sp = 1 - (i % 3) * .14, r = (1 - Math.exp(-a * 2.6)) * 560 * s3 * sp, p = [c[0] + Math.cos(ang) * r, c[1] + Math.sin(ang) * r + a * a * 60 * s3], q = [c[0] + Math.cos(ang) * r * .82, c[1] + Math.sin(ang) * r * .82 + a * a * 50 * s3], al = clamp(1 - a / 2.4) * (a > 1.4 ? (hsh(i, Math.floor(t2 * 12)) > .3 ? 1 : .2) : 1);
        ctx.strokeStyle = `rgba(${col},${al * .5})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = `rgba(255,250,240,${al})`; ctx.fillRect(p[0] - 2.5, p[1] - 2.5, 5, 5); }
      LGT(c[0], c[1], 900 * s3, col, .9 * clamp(1 - a / 1.2)); } } });
  postFx(t, { tone: [230, 220, 255], vig: .62 });
}
/* ---------- L · epílogo en Ciudad Rejilla ---------- */
function sceneEpilogo(t) {
  SOL.on = 0; camSet(camKeys(t, [[SL.A, fr(0, 600, 1.2, -120, -10)], [364, fr(20, 630, 2.4, -90, 10, -20)], [SL.END, push(fr(20, 630, 2.4, -90, 10, -20), 1.08)]])); fill('#14161e');
  const beat = Math.floor(t * 132 / 60) % 2, look = win(t, 368.4, 370.4);
  drawCabina(t, { grey: true, onAir: true, listeners: 0, desk: { tiny: true, noDeck: true, lines: () => false },
    items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 30)); put_(CB.SEAT.z, () => { pxDraw('becario', { happy: !look, wide: look, legL: look ? 0 : beat, blink: false }, CB.SEAT.x, 30 + (look ? 0 : beat * 2), CB.SEAT.z, { flip: look && Math.floor(t * 2) % 2 === 0 }); posMark('becario', CB.SEAT.x, 30, CB.SEAT.z, 63); }); } });
  grade([170, 176, 196]); postFx(t, { tone: [214, 222, 240], vig: .7 });
}
