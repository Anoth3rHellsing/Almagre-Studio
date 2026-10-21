/* =====================================================================
   FRECUENCIA MEDIALUNA · EL AUTOBÚS NOCTURNO (en pantalla), EL HOTEL MEDIALUNA (fachada y vestíbulo) Y EL TEJADO
   ===================================================================== */
/* ---------- el autobús: ventanilla con luces que pasan, lluvia en el vidrio, Lola en su asiento ---------- */
function busInterior(t, o = {}) {
  const k = H / 1000, dawn = o.dawn ?? 0;
  fill('#14161e');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const wy0 = H * .16, wy1 = H * .6, sky = ctx.createLinearGradient(0, wy0, 0, wy1); sky.addColorStop(0, `rgb(${lerp(14, 250, dawn) | 0},${lerp(16, 170, dawn) | 0},${lerp(30, 150, dawn) | 0})`); sky.addColorStop(1, `rgb(${lerp(30, 255, dawn) | 0},${lerp(30, 210, dawn) | 0},${lerp(46, 170, dawn) | 0})`); ctx.fillStyle = sky; ctx.fillRect(0, wy0, W, wy1 - wy0);
  /* lo que pasa fuera: farolas, ventanas lejanas y la carretera */
  for (let i = 0; i < 26; i++) { const sp = 300 + hsh(i, 1) * 900, x = W - ((t * sp * k + hsh(i, 2) * W * 3) % (W * 3)) + W, y = wy0 + (wy1 - wy0) * (.3 + hsh(i, 3) * .55); if (x < -40 || x > W + 40) continue; ctx.fillStyle = hsh(i, 4) < .3 ? `rgba(255,200,120,${.8 - dawn * .6})` : `rgba(220,230,255,${.6 - dawn * .5})`; ctx.fillRect(x, y, (6 + sp * .02) * k, 3 * k); }
  for (let i = 0; i < 8; i++) { const x = W - ((t * 1400 * k + i * W * .4) % (W * 3.2)) + W; if (x < -60 || x > W + 60) continue; ctx.fillStyle = 'rgba(30,32,40,.9)'; ctx.fillRect(x, wy0, 14 * k, wy1 - wy0); }   // postes
  if (o.rain) { ctx.strokeStyle = 'rgba(200,214,236,.4)'; ctx.lineWidth = 1.4 * k; ctx.beginPath(); for (let i = 0; i < 70; i++) { const x = W - ((hsh(i, 5) * W + t * (60 + hsh(i, 6) * 80) * k) % W), y = wy0 + ((hsh(i, 7) * (wy1 - wy0) + t * 40 * k) % (wy1 - wy0)); ctx.moveTo(x, y); ctx.lineTo(x + 14 * k, y + 4 * k); } ctx.stroke(); }
  /* el reflejo de Lola en el vidrio */
  const cell = Math.max(2, Math.round(H / 62)); ctx.globalAlpha = .12 * (1 - dawn); ctx.imageSmoothingEnabled = false; const lc = elencoCanvas('lola', o.face || {}); ctx.drawImage(lc, W * .62 - lc.width * cell * .35, wy0 + H * .02, lc.width * cell * .7, lc.height * cell * .7); ctx.globalAlpha = 1;
  /* la carrocería: marco de la ventanilla, pared, barra */
  ctx.fillStyle = 'rgb(40,44,58)'; ctx.fillRect(0, 0, W, wy0); ctx.fillRect(0, wy1, W, H - wy1); ctx.fillStyle = 'rgb(70,74,90)'; ctx.fillRect(0, wy0 - 8 * k, W, 8 * k); ctx.fillRect(0, wy1, W, 10 * k);
  ctx.fillStyle = 'rgb(160,164,176)'; ctx.fillRect(0, H * .07, W, 6 * k); ctx.fillRect(W * .86, 0, 10 * k, H);
  ctx.restore(); T0();
  /* Lola en el asiento: abraza la caja; el respaldo del asiento delante la tapa por abajo */
  blitPx(elencoCanvas('lola', o.face || {}), W * .44, H * 1.0, cell);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(176,126,80)'; ctx.fillRect(W * .44 - 13 * cell, H * .8, 26 * cell, 9 * cell);
  ctx.fillStyle = 'rgb(54,40,70)'; ctx.beginPath(); ctx.roundRect(W * .16, H * .86, W * .56, H * .3, 30 * k); ctx.fill(); ctx.fillStyle = 'rgb(70,54,90)'; ctx.fillRect(W * .16, H * .88, W * .56, 12 * k);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; const vg = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0();
  POS.lola = H * .7;
}
/* ---------- la fachada del Hotel Medialuna (para la calle Almagre): ladrillo, cinco pisos, neón de luna, toldo ---------- */
const HX = CA.END + 1500;
function paintHotelFront() {
  const S = spr([-450, -1560, 450, 0], .5), g = S.g, r = mulberry32(880);
  g.fillStyle = 'rgb(140,70,60)'; g.fillRect(-440, -1500, 880, 1500); for (let y = -1500; y < 0; y += 9) for (let x = -440 + (Math.floor(y / 9) % 2) * 12; x < 440; x += 24) { g.fillStyle = `rgba(${r() < .5 ? '90,40,34' : '180,100,80'},${.25 + r() * .2})`; g.fillRect(x, y, 22, 7); }
  g.fillStyle = 'rgb(200,180,150)'; g.fillRect(-450, -1520, 900, 30); g.fillRect(-450, -320, 900, 16);
  /* ventanas: marco pintado y vidrio troquelado (detrás va una habitación de verdad, 26_ciudad.js); macetas en algún alféizar */
  S.wins = []; for (let f = 0; f < 4; f++) for (let i = 0; i < 4; i++) { const x = -370 + i * 200, y = -1420 + f * 280; g.fillStyle = 'rgb(236,226,206)'; g.fillRect(x - 6, y - 6, 132, 182); g.fillStyle = 'rgb(200,180,150)'; g.fillRect(x - 12, y + 170, 144, 14); g.fillRect(x - 10, y - 18, 140, 14); S.wins.push([x + 6, y + 6, 108, 158]); }
  g.save(); g.globalCompositeOperation = 'destination-out'; for (const q of S.wins) g.fillRect(...q); g.restore();
  for (const q of S.wins) if (r() < .45) { const x = q[0] + 10 + r() * 40, y = q[1] + q[3] + 6; g.fillStyle = 'rgb(150,80,56)'; g.fillRect(x, y - 22, 48, 22); for (let k = 0; k < 7; k++) { g.fillStyle = ['rgb(70,120,70)', 'rgb(236,110,150)', 'rgb(250,214,90)', 'rgb(90,140,80)'][k % 4]; g.beginPath(); g.arc(x + 6 + k * 6, y - 26 - r() * 10, 6, 0, TAU); g.fill(); } }
  g.fillStyle = 'rgb(40,30,34)'; g.fillRect(-90, -300, 180, 300); g.fillStyle = 'rgba(255,214,150,.7)'; g.fillRect(-76, -286, 152, 160);
  g.fillStyle = 'rgb(120,40,70)'; g.beginPath(); g.moveTo(-160, -320); g.lineTo(160, -320); g.lineTo(190, -250); g.lineTo(-190, -250); g.closePath(); g.fill(); g.fillStyle = '#f6e6d6'; g.font = '700 46px "Playfair Display", serif'; g.textAlign = 'center'; g.fillText('HOTEL', 0, -268);
  return S;
}
/* el neón de la fachada (vivo: parpadea) y, al final, el letrero nuevo de la radio en la azotea */
function hotelNeon(t, on, radioK = 0, L = LGT) {
  const z = CA.ZF - 6, s = PS(z), c = PJ(HX + 240, -1168, z);
  ctx.save(); ctx.font = `${Math.round(70 * s)}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.shadowBlur = 20 * s; ctx.shadowColor = on ? 'rgba(80,255,255,1)' : 'rgba(0,0,0,0)'; ctx.fillStyle = on ? 'rgb(190,255,255)' : 'rgba(120,130,150,.6)'; ctx.fillText('Medialuna', c[0], c[1]);
  ctx.strokeStyle = on ? 'rgb(255,120,230)' : 'rgba(130,110,130,.6)'; ctx.shadowColor = 'rgba(255,80,220,1)'; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.arc(c[0] - 190 * s, c[1] - 26 * s, 34 * s, PI * .3, PI * 1.7); ctx.stroke(); ctx.restore();
  if (on) { L(c[0], c[1], 500 * s, '120,255,255', .45); L(c[0] - 190 * s, c[1] - 26 * s, 200 * s, '255,100,220', .4); }
  if (radioK > 0) { const p = PJ(HX, -1620, z); ctx.save(); ctx.globalAlpha = radioK; ctx.font = `${Math.round(78 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.shadowBlur = 24 * s; ctx.shadowColor = 'rgba(255,90,170,1)'; ctx.fillStyle = 'rgb(255,190,220)'; ctx.fillText('RADIO MEDIALUNA 88.8', p[0], p[1]); ctx.restore(); L(p[0], p[1], 700 * s, '255,100,180', .5 * radioK);
    ctx.strokeStyle = 'rgb(60,60,66)'; ctx.lineWidth = Math.max(1, 3 * s); const a = PJ(HX + 300, -1520, z), b = PJ(HX + 300, -2100, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
}
function dumpster(x, z, open) { box3({ x0: x - 70, x1: x + 70, y0: -90, y1: 0, z0: z - 40, z1: z + 40 }, { front: [52, 96, 70], top: [70, 120, 90], right: [40, 76, 56], left: [40, 76, 56] }); const s = PS(z), a = PJ(x - 72, -90, z - 40), b = PJ(x + 72, -90, z - 40); ctx.fillStyle = 'rgb(40,70,52)'; if (open) { ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(-.9); ctx.fillRect(0, -6 * s, (b[0] - a[0]), 6 * s); ctx.restore(); } else ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 6 * s); }
/* el kit de radioaficionado: caja con diales, antena telescópica y micrófono de mano */
function kitBox(x, y, z, t, o = {}) {
  const s = PS(z), p = PJ(x, -y, z), w = 40 * s, h = 22 * s; ctx.fillStyle = 'rgb(70,74,66)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, h); ctx.fillStyle = 'rgb(46,48,44)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, 3 * s);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgb(220,214,190)'; ctx.beginPath(); ctx.arc(p[0] - w / 2 + 8 * s + i * 9 * s, p[1] - h / 2, 3 * s, 0, TAU); ctx.fill(); }
  const d = PJ(x + 12, -y - 11, z); ctx.fillStyle = o.on ? 'rgb(255,200,120)' : 'rgb(90,80,60)'; ctx.fillRect(d[0] - 6 * s, d[1] - 4 * s, 12 * s, 7 * s); if (o.on) { LGF(d[0], d[1], 30 * s, '255,200,120', .6); ctx.fillStyle = 'rgb(255,80,60)'; ctx.fillRect(d[0] - 5 * s + ((t * 4) % 10) * s, d[1] - 4 * s, 1.2 * s, 7 * s); }
  if (o.counter !== undefined) { ctx.fillStyle = 'rgb(20,14,16)'; ctx.fillRect(p[0] - w / 2 + 2 * s, p[1] - h - 12 * s, 26 * s, 10 * s); ctx.fillStyle = o.counter ? 'rgb(255,120,170)' : (Math.floor(t * 1.5) % 2 ? 'rgb(255,70,90)' : 'rgb(140,30,50)'); ctx.font = `700 ${Math.max(4, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(o.counter), p[0] - w / 2 + 15 * s, p[1] - h - 7 * s); }
  ctx.strokeStyle = 'rgb(190,196,206)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + w / 2 - 4 * s, p[1] - h); ctx.lineTo(p[0] + w / 2 + 8 * s, p[1] - h - 40 * s * (o.ant ?? .4)); ctx.stroke();
}
/* ---------- el vestíbulo del hotel ---------- */
const HL = { ZB: 820, X0: -440, X1: 440, Y0: -290, ZF: 150, CTR: { x0: -80, x1: 300, z0: 560, z1: 620, top: -80 }, DOOR: { z0: 330, z1: 460, h: 220 }, WIN: { z0: 560, z1: 720 }, PAZ: { x: 120, z: 660, y: 62 } };
const HLX = {};
function paintWallpaper(w, h, c, seed) { const T = matPlaster(w, h, { seed, c, cracks: 0 }), g = T.g; for (let y = 10; y < h; y += 34) for (let x = (y / 34 % 2) * 17; x < w; x += 34) { g.fillStyle = 'rgba(255,240,220,.16)'; g.beginPath(); g.ellipse(x, y, 5, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x, y, 9, 4, 0, 0, TAU); g.fill(); } return T; }
function paintKeyBoard() { const T = tex(180, 110, 3), g = T.g; g.fillStyle = 'rgb(110,70,46)'; g.fillRect(0, 0, 180, 110); g.fillStyle = 'rgb(90,56,36)'; g.fillRect(6, 6, 168, 98); for (let i = 0; i < 12; i++) { const x = 20 + (i % 6) * 28, y = 22 + Math.floor(i / 6) * 46; g.fillStyle = 'rgb(214,176,96)'; g.fillRect(x - 1, y - 6, 2, 6); if (i !== 6) { g.fillRect(x - 2, y, 4, 14); g.fillStyle = 'rgb(160,40,60)'; g.fillRect(x - 5, y + 14, 10, 12); } g.fillStyle = 'rgb(250,236,200)'; g.font = '700 8px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText(String(i + 1), x, y - 9); } return T; }
function hotelPaint() {
  HLX.front = paintHotelFront();
  HLX.wall = paintWallpaper(880, 290, [150, 92, 96], 881); HLX.wallS = paintWallpaper(670, 290, [136, 82, 88], 882);
  HLX.wains = matWood(880, 90, { seed: 883, c: [90, 56, 40], plank: 90 }); HLX.floor = matParquet(880, 670, { seed: 884 }); HLX.ceil = matPlaster(880, 670, { seed: 885, c: [220, 200, 180] });
  HLX.keys = paintKeyBoard(); HLX.walnut = matWood(380, 80, { seed: 886, c: [110, 64, 40], plank: 80 });
  for (const T of [HLX.wall, HLX.wallS, HLX.floor]) texShade(T, [150, 100, 90], .2);
  vestibuloPaint();
}
/* la radio vieja de Doña Paz: mueble de madera con dial que brilla */
function oldRadio(x, y, z, t, on) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(120,74,44)'; ctx.beginPath(); ctx.roundRect(p[0] - 22 * s, p[1] - 30 * s, 44 * s, 30 * s, [14 * s, 14 * s, 2 * s, 2 * s]); ctx.fill(); ctx.fillStyle = 'rgb(200,170,120)'; ctx.fillRect(p[0] - 16 * s, p[1] - 24 * s, 32 * s, 10 * s); ctx.fillStyle = on ? 'rgb(255,200,120)' : 'rgb(150,120,80)'; ctx.fillRect(p[0] - 14 * s, p[1] - 10 * s, 28 * s, 5 * s); if (on) LGF(p[0], p[1] - 8 * s, 40 * s, '255,200,120', .6); for (const dx of [-10, 10]) { ctx.fillStyle = 'rgb(60,40,30)'; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] - 3 * s, 2.4 * s, 0, TAU); ctx.fill(); } }
function deskBell(x, y, z) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(214,176,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 7 * s, 6 * s, 0, PI, 0); ctx.fill(); ctx.fillRect(p[0] - 8 * s, p[1] - 4 * s, 16 * s, 3 * s); }
function roomSign(x, y, z, full) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = full ? 'rgb(150,40,60)' : 'rgb(50,90,70)'; ctx.fillRect(p[0] - 24 * s, p[1] - 12 * s, 48 * s, 12 * s); ctx.fillStyle = '#fff4e0'; ctx.font = `700 ${Math.max(4, 6.5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(full ? 'COMPLETO' : 'HAY HABITACIONES', p[0], p[1] - 6 * s); }
function drawHotel(t, o = {}) {
  lightsBegin(); T0();
  const ZB = HL.ZB, C = HL.CTR, D = HL.DOOR, Wn = HL.WIN, uz = z => (z - HL.ZF) / (ZB - HL.ZF), vw = y => (y - HL.Y0) / -HL.Y0;
  /* la calle por la ventana de la izquierda (luz del día que toque) */
  { const P = poly3([[HL.X0 - 2, -230, Wn.z0], [HL.X0 - 2, -230, Wn.z1], [HL.X0 - 2, -70, Wn.z1], [HL.X0 - 2, -70, Wn.z0]]); if (P) { ctx.fillStyle = cssc(o.outside ?? [250, 200, 170]); ctx.fill(P); } }
  hplane(HLX.ceil, HL.X0, HL.X1, HL.ZF, ZB, HL.Y0); hplane(HLX.floor, HL.X0, HL.X1, HL.ZF, ZB, 0);
  vplane(HLX.wall, [HL.X0, ZB], [HL.X1, ZB], HL.Y0, -90); vplane(HLX.wains, [HL.X0, ZB], [HL.X1, ZB], -90, 0);
  vplane(HLX.wallS, [HL.X0, HL.ZF], [HL.X0, D.z0], HL.Y0, 0, { u1: uz(D.z0) }); vplane(HLX.wallS, [HL.X0, D.z1], [HL.X0, Wn.z0], HL.Y0, 0, { u0: uz(D.z1), u1: uz(Wn.z0) }); vplane(HLX.wallS, [HL.X0, Wn.z1], [HL.X0, ZB], HL.Y0, 0, { u0: uz(Wn.z1) });
  vplane(HLX.wallS, [HL.X0, D.z0], [HL.X0, D.z1], HL.Y0, -D.h, { u0: uz(D.z0), u1: uz(D.z1), v1: vw(-D.h) }); vplane(HLX.wallS, [HL.X0, Wn.z0], [HL.X0, Wn.z1], HL.Y0, -230, { u0: uz(Wn.z0), u1: uz(Wn.z1), v1: vw(-230) }); vplane(HLX.wallS, [HL.X0, Wn.z0], [HL.X0, Wn.z1], -70, 0, { u0: uz(Wn.z0), u1: uz(Wn.z1), v0: vw(-70) });
  { const ang = o.doorAng ? o.doorAng(t) : 0, P0 = poly3([[HL.X0 - 1, -D.h, D.z0], [HL.X0 - 1, -D.h, D.z1], [HL.X0 - 1, 0, D.z1], [HL.X0 - 1, 0, D.z0]]); if (P0) { ctx.fillStyle = cssc(o.outside ?? [250, 200, 170]); ctx.fill(P0); }
    const ex = HL.X0 + Math.sin(ang) * (D.z1 - D.z0), ez = D.z0 + Math.cos(ang) * (D.z1 - D.z0), P = poly3([[HL.X0, -D.h, D.z0], [ex, -D.h, ez], [ex, 0, ez], [HL.X0, 0, D.z0]]); if (P) put(D.z1 + 2, () => { ctx.fillStyle = 'rgb(90,56,40)'; ctx.fill(P); ctx.fillStyle = 'rgba(255,220,180,.35)'; const q = poly3([[HL.X0 + Math.sin(ang) * 20, -D.h + 30, D.z0 + Math.cos(ang) * 20], [HL.X0 + Math.sin(ang) * 110, -D.h + 30, D.z0 + Math.cos(ang) * 110], [HL.X0 + Math.sin(ang) * 110, -110, D.z0 + Math.cos(ang) * 110], [HL.X0 + Math.sin(ang) * 20, -110, D.z0 + Math.cos(ang) * 20]]); if (q) ctx.fill(q); }); }
  vplane(HLX.wallS, [HL.X1, ZB], [HL.X1, HL.ZF], HL.Y0, 0);
  vplane(HLX.keys, [40, ZB - 2], [220, ZB - 2], -240, -130);
  /* lámpara de pie y sillón; la maceta */
  put(640, () => { box3({ x0: -380, x1: -250, y0: -44, y1: 0, z0: 600, z1: 680 }, { front: [150, 60, 70], top: [176, 80, 90], right: [120, 46, 56] }); box3({ x0: -380, x1: -250, y0: -100, y1: -44, z0: 660, z1: 680 }, { front: [150, 60, 70] }); });
  put(700, () => { const p = PJ(-200, -180, 700), s = PS(700); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], PJ(-200, 0, 700)[1]); ctx.stroke(); ctx.fillStyle = 'rgb(240,210,160)'; ctx.beginPath(); ctx.moveTo(p[0] - 18 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 18 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 10 * s, p[1] - 14 * s); ctx.lineTo(p[0] - 10 * s, p[1] - 14 * s); ctx.closePath(); ctx.fill(); LGT(p[0], p[1], 260 * s, '255,210,150', .55); });
  put(760, () => { const p = PJ(380, 0, 760), s = PS(760); ctx.fillStyle = 'rgb(150,90,60)'; ctx.fillRect(p[0] - 16 * s, p[1] - 30 * s, 32 * s, 30 * s); ctx.fillStyle = 'rgb(70,120,70)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 4) * 7 * s, p[1] - (40 + (4 - Math.abs(i - 4)) * 12) * s, 6 * s, 22 * s, (i - 4) * .25, 0, TAU); ctx.fill(); } });
  lobbyDecor(t, o);
  /* el mostrador con el timbre, la radio vieja y el letrero */
  put(C.z0, () => { box3({ x0: C.x0, x1: C.x1, y0: C.top, y1: 0, z0: C.z0, z1: C.z1 }, { front: HLX.walnut, top: [150, 100, 70], left: [90, 56, 38] }); deskBell(30, -C.top, C.z0 + 20); oldRadio(240, -C.top, C.z0 + 30, t, o.radioOn ?? true); roomSign(-30, -C.top, C.z0 + 10, o.full); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  const c = PJ(0, HL.Y0 + 10, 600); LGT(c[0], c[1] + 100, 420 * PS(600), '255,214,170', .35);
  lightsComp(0);
}
/* ---------- el tejado del hotel ---------- */
const AZ = { Z0: 300, ZE: 900, MAST: { x: 300, z: 780 }, TANK: { x: -380, z: 760 }, CRATE: { x: 0, z: 560 }, CHAIR: { x: -220, z: 560 } };
const AZX = {};
function azoteaPaint() { AZX.floor = matGravel(1600, 700, { seed: 890 }); texShade(AZX.floor, [80, 70, 100], .4); AZX.wall = matBrick(1600, 60, { seed: 891 }); }
function stringLights(t, on) { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([lerp(AZ.TANK.x, AZ.MAST.x, u), -220 + Math.sin(u * PI) * 50, lerp(AZ.TANK.z, AZ.MAST.z, u)]); } const P = pts.map(p => PJ(...p)); ctx.strokeStyle = 'rgb(40,36,40)'; ctx.lineWidth = 1; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); P.forEach((p, i) => { if (i % 2) return; const s = PS(pts[i][2]); ctx.fillStyle = on ? ['rgb(255,220,140)', 'rgb(255,140,190)', 'rgb(140,220,255)'][i % 3] : 'rgb(80,76,70)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 4 * s, 4 * s, 0, TAU); ctx.fill(); if (on) LGF(p[0], p[1] + 4 * s, 24 * s, '255,210,160', .5); }); }
function drawAzotea(t, o = {}) {
  lightsBegin(); T0();
  if (o.night) nightSky(t); else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(40,40,80)'); g.addColorStop(.6, 'rgb(200,120,140)'); g.addColorStop(1, 'rgb(255,190,140)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* la ciudad desde el tejado: horizonte lejano y dos filas de edificios de verdad, vistos a 15 m (26_ciudad.js) */
  { const y0 = CAM.y; CAM.y = y0 - AZ_H; bill(CAX.skyline, 0, 0, 9000, { a: .8 }); CAM.y = y0; }
  if (o.night) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(70,80,140)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  roofCity(t, { litP: lerp(.25, .6, o.cityLit ?? .4) });
  hplane(AZX.floor, -800, 800, AZ.Z0, AZ.ZE, 0);
  vplane(AZX.wall, [-800, AZ.ZE], [800, AZ.ZE], -60, 0);
  /* el depósito de agua, la antena, las guirnaldas */
  put(AZ.TANK.z, () => { box3({ x0: AZ.TANK.x - 70, x1: AZ.TANK.x + 70, y0: -260, y1: -60, z0: AZ.TANK.z - 70, z1: AZ.TANK.z + 70 }, { front: [110, 80, 60], top: [130, 96, 70], right: [90, 64, 48] }); for (const dx of [-60, 60]) box3({ x0: AZ.TANK.x + dx - 4, x1: AZ.TANK.x + dx + 4, y0: -60, y1: 0, z0: AZ.TANK.z - 60, z1: AZ.TANK.z - 52 }, { front: [50, 50, 54] }); });
  const mh = o.mast ?? 0; if (mh > 0) put(AZ.MAST.z, () => { const b = PJ(AZ.MAST.x, 0, AZ.MAST.z), top = PJ(AZ.MAST.x, -mh, AZ.MAST.z), s = PS(AZ.MAST.z); ctx.strokeStyle = 'rgb(170,174,184)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.stroke(); for (let y = 60; y < mh; y += 60) { const p = PJ(AZ.MAST.x, -y, AZ.MAST.z); ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1]); ctx.lineTo(p[0] + 14 * s, p[1]); ctx.stroke(); }
    if (o.signal) { for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3) % 1; ctx.strokeStyle = `rgba(255,140,200,${(1 - ph) * .8})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(top[0], top[1], (10 + ph * 120) * s, -PI * .85, -PI * .15); ctx.stroke(); } LGF(top[0], top[1], 30 * s, '255,90,90', .9); ctx.fillStyle = 'rgb(255,90,90)'; ctx.beginPath(); ctx.arc(top[0], top[1], 3 * s, 0, TAU); ctx.fill(); } });
  put(AZ.MAST.z - 1, () => stringLights(t, o.lights));
  /* la caja-banco de trabajo con el kit y la silla de Doña Paz */
  put(AZ.CRATE.z, () => { box3({ x0: AZ.CRATE.x - 50, x1: AZ.CRATE.x + 50, y0: -50, y1: 0, z0: AZ.CRATE.z - 30, z1: AZ.CRATE.z + 30 }, { front: [176, 130, 80], top: [196, 150, 100], left: [140, 100, 60] }); kitBox(AZ.CRATE.x + 10, 50, AZ.CRATE.z, t, o.kit || {}); });
  put(AZ.CHAIR.z + 20, () => { box3({ x0: AZ.CHAIR.x - 30, x1: AZ.CHAIR.x + 30, y0: -40, y1: -34, z0: AZ.CHAIR.z - 10, z1: AZ.CHAIR.z + 40 }, { front: [200, 180, 150], top: [220, 200, 170] }); box3({ x0: AZ.CHAIR.x - 30, x1: AZ.CHAIR.x + 30, y0: -100, y1: -40, z0: AZ.CHAIR.z + 36, z1: AZ.CHAIR.z + 40 }, { front: [200, 180, 150] }); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (o.lights) { const c = PJ(0, -200, 700); LGT(c[0], c[1], 700 * PS(700), '255,200,160', .3); }
  lightsComp(0); lightsComp(1);
}
