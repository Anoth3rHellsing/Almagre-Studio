/* =====================================================================
   FRECUENCIA MEDIALUNA · LA CABINA DE RADIO CHICLE (arriba del todo de una torre de Ciudad Rejilla)
   Planta (cm): pared del fondo z = 760 con el ventanal a la ciudad (x −280…280, y −230…−90) · paredes de espuma x ±380 ·
     puerta en la pared izquierda (z 300…430) · mesa x −220…220 (z 520…600, sobre y −70) · Lola en un taburete detrás (y 30, z 630)
     · el letrero AL AIRE sobre el ventanal · el contador de oyentes en la pared derecha · el panel de líneas sobre la mesa
   En el epílogo es la misma cabina, gris: «COTIZACIONES 24 H» y el becario en el taburete.
   ===================================================================== */
const CB = { ZB: 760, X0: -380, X1: 380, Y0: -260, ZF: 150, DESK: { x0: -200, x1: 200, z0: 520, z1: 590, top: -58 }, WIN: { x0: -280, x1: 280, y0: -230, y1: -90 }, DOOR: { z0: 300, z1: 430, h: 210 }, SEAT: { x: 20, z: 620, y: 46 } };
const CBX = {};
/* la espuma acústica: losetas de 50 cm con cinco cuñas cada una, alternando el sentido (como en los estudios de verdad), la junta oscura,
   alguna loseta que se cayó y deja ver el contrachapado con los pegotes de cola, y el polvo que se le pega arriba */
function paintFoam(w, h, c) {
  const T = tex(w, h, 1.2), g = T.g, r = mulberry32(w * 7 + h * 3 + c[0]), S = 50, n = 5, p = S / n;
  g.fillStyle = cssc(shc(c, -.6)); g.fillRect(0, 0, w, h);
  for (let j = 0, y = 0; y < h; y += S, j++) for (let i = 0, x = 0; x < w; x += S, i++) {
    if (r() < .035) { g.fillStyle = 'rgb(150,118,82)'; g.fillRect(x + .5, y + .5, S - 1, S - 1); for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(230,220,180,.6)'; g.beginPath(); g.ellipse(x + 8 + r() * (S - 16), y + 8 + r() * (S - 16), 3 + r() * 3, 2 + r() * 2, r() * 3, 0, TAU); g.fill(); } continue; }
    const cc = shc(c, (r() - .5) * .12), vert = (i + j) % 2 === 0, dy = r() < .1 ? r() * 2.5 : 0;
    for (let k = 0; k < n; k++) {
      const a0 = (vert ? x : y) + k * p + .35, gr = vert ? g.createLinearGradient(a0, 0, a0 + p, 0) : g.createLinearGradient(0, a0, 0, a0 + p);
      gr.addColorStop(0, cssc(shc(cc, -.42))); gr.addColorStop(.42, cssc(shc(cc, .3))); gr.addColorStop(.52, cssc(shc(cc, .08))); gr.addColorStop(1, cssc(shc(cc, -.5))); g.fillStyle = gr;
      if (vert) g.fillRect(a0, y + .6 + dy, p - .3, S - 1.2); else g.fillRect(x + .6, a0 + dy, S - 1.2, p - .3);
    }
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + .6, y + .6 + dy, S - 1.2, 1);   /* el canto de arriba de la loseta coge luz */
  }
  for (let i = 0; i < w * h / 40; i++) { g.fillStyle = `rgba(${r() < .5 ? '20,10,24' : '255,240,250'},${r() * .1})`; g.fillRect(r() * w, r() * h, .7, .7); }
  texDesgaste(T, { ao: [26, 20, 0, 0], aoA: .5, polvo: 30, polvoA: .1, mugre: 26, mugreA: .3, mugreCol: [40, 30, 44], seed: c[1] });
  return T;
}
function paintCabView() {   /* la ciudad por el ventanal: torres en cuadrícula hasta el horizonte */
  const T = tex(560, 140, 2), g = T.g, gr = g.createLinearGradient(0, 0, 0, 140); gr.addColorStop(0, 'rgb(22,26,38)'); gr.addColorStop(1, 'rgb(60,66,84)'); g.fillStyle = gr; g.fillRect(0, 0, 560, 140);
  const r = mulberry32(760); for (let L = 0; L < 3; L++) for (let x = -20; x < 580; x += 26 + L * 14) { const h = 40 + r() * 70 + L * 20, c = 50 + L * 18; g.fillStyle = `rgb(${c},${c + 4},${c + 14})`; g.fillRect(x, 140 - h, 20 + L * 12, h); for (let y = 140 - h + 4; y < 136; y += 6) for (let xx = x + 2; xx < x + 18 + L * 12; xx += 5) if (r() < .14) { g.fillStyle = 'rgba(220,232,240,.7)'; g.fillRect(xx, y, 2, 2); } }
  return T;
}
function paintPosterLola() { const T = tex(70, 100, 3), g = T.g; g.fillStyle = 'rgb(236,120,168)'; g.fillRect(0, 0, 70, 100); g.fillStyle = 'rgb(255,214,80)'; g.beginPath(); g.arc(35, 40, 24, 0, TAU); g.fill(); const c = elencoCanvas('lola', { happy: true, shades: true }); g.imageSmoothingEnabled = false; g.drawImage(c, 35 - c.width * .8, 16, c.width * 1.6, c.height * 1.6); g.fillStyle = '#fff'; g.font = '700 13px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('LOLA F.', 35, 80); g.font = '600 7px "Josefin Sans", sans-serif'; g.fillText('Radio Chicle · 101.1', 35, 92); return T; }
function cabinaPaint() {
  CBX.foam = paintFoam(760, 260, [70, 56, 84]); CBX.foamS = paintFoam(610, 260, [60, 48, 74]); CBX.foamG = paintFoam(760, 260, [76, 78, 84]); CBX.foamGS = paintFoam(610, 260, [66, 68, 74]);
  CBX.floor = matWood(760, 610, { seed: 761, c: [70, 54, 60], plank: 18 }); CBX.ceil = matPlaster(760, 610, { seed: 762, c: [60, 56, 66] });
  CBX.view = paintCabView(); CBX.poster = paintPosterLola();
}
/* el letrero luminoso sobre el ventanal */
function onAir(on, txt, col) {
  const p0 = PJ(-90, -256, CB.ZB - 2), p1 = PJ(90, -236, CB.ZB - 2); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
  ctx.fillStyle = on ? col : 'rgb(70,60,64)'; ctx.font = `700 ${Math.max(5, (p1[1] - p0[1]) * .8)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 1);
  if (on) LGT((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 200 * PS(CB.ZB), col === 'rgb(120,240,140)' ? '120,240,140' : '255,60,70', .5);
}
/* el contador de oyentes en la pared derecha */
function listenerCounter(n, t, o = {}) {
  const z0 = 560, z1 = 680, y0 = -200, y1 = -140, P = poly3([[CB.X1 - 2, y0, z0], [CB.X1 - 2, y0, z1], [CB.X1 - 2, y1, z1], [CB.X1 - 2, y1, z0]]); if (!P) return;
  ctx.fillStyle = 'rgb(14,10,14)'; ctx.fill(P); const c = PJ(CB.X1 - 2, (y0 + y1) / 2, (z0 + z1) / 2), s = PS(620);
  ctx.fillStyle = n === 0 ? (Math.floor(t * 1.5) % 2 ? 'rgb(255,70,90)' : 'rgb(150,30,50)') : 'rgb(255,120,170)'; ctx.font = `700 ${Math.max(5, 22 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), c[0], c[1] + 4 * s);
  ctx.font = `700 ${Math.max(3, 7 * s)}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(200,160,180)'; ctx.fillText(o.label ?? 'OYENTES', c[0], c[1] - 14 * s);
}
/* la mesa: mezclador, tocadiscos (gira), panel de líneas (todas apagadas), micrófono con brazo */
function cabDesk(t, o = {}) {
  const D = CB.DESK, s = PS(D.z0);
  box3({ x0: D.x0, x1: D.x1, y0: D.top, y1: 0, z0: D.z0, z1: D.z1 }, { front: o.grey ? [74, 76, 82] : [56, 40, 56], top: o.grey ? [100, 102, 108] : [80, 60, 80], left: [44, 34, 44] });
  /* el mezclador con sus faders */
  { const a = PJ(-60, D.top, D.z0 + 30), b = PJ(70, D.top, D.z0 + 30); ctx.fillStyle = 'rgb(30,28,34)'; ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 6 * s); for (let i = 0; i < 8; i++) { const x = lerp(a[0] + 6 * s, b[0] - 6 * s, i / 7), lv = o.music ? .5 + .5 * Math.sin(t * 9 + i * 1.3) : .1; ctx.fillStyle = 'rgb(70,70,80)'; ctx.fillRect(x - 1, a[1] - 14 * s, 2, 10 * s); ctx.fillStyle = i % 3 ? 'rgb(236,120,168)' : 'rgb(250,214,80)'; ctx.fillRect(x - 3 * s, a[1] - (6 + lv * 8) * s, 6 * s, 2.4 * s); } }
  /* el tocadiscos */
  if (!o.noDeck) { const c = PJ(-150, D.top - 2, D.z0 + 40); ctx.fillStyle = 'rgb(40,36,44)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 34 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(16,14,18)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 2 * s, 28 * s, 8 * s, 0, 0, TAU); ctx.fill();
    const a = o.spin ? t * 5 : 0; ctx.fillStyle = 'rgb(236,120,168)'; ctx.beginPath(); ctx.ellipse(c[0] + Math.cos(a) * 3 * s, c[1] - 2 * s + Math.sin(a) * 1 * s, 8 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
  /* el panel de líneas: seis botones, todos apagados */
  { const a = PJ(110, D.top, D.z0 + 30); for (let i = 0; i < 6; i++) { const lit = o.lines && o.lines(i, t); ctx.fillStyle = lit ? 'rgb(120,255,160)' : 'rgb(50,60,56)'; ctx.fillRect(a[0] + i * 8 * s, a[1] - 5 * s, 6 * s, 4 * s); } ctx.fillStyle = 'rgb(140,130,150)'; ctx.font = `700 ${Math.max(3, 4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText('LÍNEAS', a[0], a[1] - 8 * s); }
  /* la radio pequeñita del epílogo */
  if (o.tiny) { const c = PJ(160, D.top, D.z0 + 20); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(c[0] - 8 * s, c[1] - 12 * s, 16 * s, 12 * s); ctx.fillStyle = 'rgb(60,40,56)'; ctx.fillRect(c[0] - 6 * s, c[1] - 7 * s, 8 * s, 5 * s); ctx.strokeStyle = 'rgb(200,204,214)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(c[0] + 6 * s, c[1] - 12 * s); ctx.lineTo(c[0] + 2 * s, c[1] - 30 * s); ctx.stroke(); LGF(c[0], c[1] - 6 * s, 30 * s, '255,120,170', .5);
    for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; ctx.fillStyle = `rgba(255,180,210,${1 - ph})`; ctx.font = `${Math.max(4, 8 * s)}px serif`; ctx.fillText('♪', c[0] + (i - 1) * 10 * s, c[1] - 16 * s - ph * 24 * s); } }
}
function micArm(x, y, z, s0) { const s = PS(z), p = PJ(x, -y, z), b = PJ(CB.DESK.x1 - 30, CB.DESK.top, CB.DESK.z0 + 40); ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - 10 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 10 * s, p[1]); ctx.stroke(); ctx.fillStyle = 'rgb(30,30,36)'; ctx.beginPath(); ctx.roundRect(p[0] - 5 * s, p[1] - 9 * s, 10 * s, 16 * s, 4 * s); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(p[0] - 3 * s, p[1] - 7 * s, 2 * s, 10 * s); }
function stool(x, z, h) { box3({ x0: x - 4, x1: x + 4, y0: -h, y1: 0, z0: z - 4, z1: z + 4 }, { front: [40, 40, 46] }); box3({ x0: x - 22, x1: x + 22, y0: -h - 6, y1: -h, z0: z - 18, z1: z + 18 }, { front: [80, 40, 60], top: [110, 60, 84] }); }
function drawCabina(t, o = {}) {
  lightsBegin(); T0();
  const ZB = CB.ZB, Wn = CB.WIN, grey = !!o.grey;
  /* la ciudad y la lluvia en el vidrio */
  vplane(CBX.view, [Wn.x0 - 40, ZB + 60], [Wn.x1 + 40, ZB + 60], Wn.y0 - 10, Wn.y1 + 10);
  { ctx.save(); if (clip3([[Wn.x0, Wn.y0, ZB], [Wn.x1, Wn.y0, ZB], [Wn.x1, Wn.y1, ZB], [Wn.x0, Wn.y1, ZB]])) { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); ctx.strokeStyle = 'rgba(200,214,236,.35)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 60; i++) { const x = a[0] + hsh(i, 1) * (b[0] - a[0]), y = a[1] + ((hsh(i, 2) * (b[1] - a[1]) + t * (200 + hsh(i, 3) * 200)) % (b[1] - a[1])); ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 8); } ctx.stroke(); ctx.fillStyle = 'rgba(220,230,250,.4)'; for (let i = 0; i < 40; i++) { const x = a[0] + hsh(i, 5) * (b[0] - a[0]), y = a[1] + hsh(i, 6) * (b[1] - a[1]) + ((t * (6 + hsh(i, 7) * 20)) % 30); ctx.beginPath(); ctx.arc(x, y, 1.6, 0, TAU); ctx.fill(); } } ctx.restore(); }
  hplane(CBX.ceil, CB.X0, CB.X1, CB.ZF, ZB, CB.Y0); hplane(CBX.floor, CB.X0, CB.X1, CB.ZF, ZB, 0);
  const fw = grey ? CBX.foamG : CBX.foam, fs = grey ? CBX.foamGS : CBX.foamS, uw = x => (x - CB.X0) / (CB.X1 - CB.X0), vw = y => (y - CB.Y0) / -CB.Y0;
  vplane(fw, [CB.X0, ZB], [CB.X1, ZB], CB.Y0, Wn.y0, { v1: vw(Wn.y0) }); vplane(fw, [CB.X0, ZB], [CB.X1, ZB], Wn.y1, 0, { v0: vw(Wn.y1) });
  vplane(fw, [CB.X0, ZB], [Wn.x0, ZB], Wn.y0, Wn.y1, { u1: uw(Wn.x0), v0: vw(Wn.y0), v1: vw(Wn.y1) }); vplane(fw, [Wn.x1, ZB], [CB.X1, ZB], Wn.y0, Wn.y1, { u0: uw(Wn.x1), v0: vw(Wn.y0), v1: vw(Wn.y1) });
  for (const x of [-94, 94]) { const P = poly3([[x - 3, Wn.y0, ZB - 1], [x + 3, Wn.y0, ZB - 1], [x + 3, Wn.y1, ZB - 1], [x - 3, Wn.y1, ZB - 1]]); if (P) { ctx.fillStyle = 'rgb(30,28,34)'; ctx.fill(P); } }
  const D = CB.DOOR, ang = o.doorAng ? o.doorAng(t) : 0, uz = z => (z - CB.ZF) / (ZB - CB.ZF);
  vplane(fs, [CB.X0, CB.ZF], [CB.X0, D.z0], CB.Y0, 0, { u1: uz(D.z0) }); vplane(fs, [CB.X0, D.z1], [CB.X0, ZB], CB.Y0, 0, { u0: uz(D.z1) }); vplane(fs, [CB.X0, D.z0], [CB.X0, D.z1], CB.Y0, -D.h, { u0: uz(D.z0), u1: uz(D.z1), v1: vw(-D.h) });
  { const P = poly3([[CB.X0 - 1, -D.h, D.z0], [CB.X0 - 1, -D.h, D.z1], [CB.X0 - 1, 0, D.z1], [CB.X0 - 1, 0, D.z0]]); if (P) { ctx.fillStyle = 'rgb(200,204,196)'; ctx.fill(P); } }   // el pasillo con luz de oficina
  { const hx = CB.X0, hz = D.z0, ex = hx + Math.sin(ang) * (D.z1 - D.z0), ez = hz + Math.cos(ang) * (D.z1 - D.z0), P = poly3([[hx, -D.h, hz], [ex, -D.h, ez], [ex, 0, ez], [hx, 0, hz]]); if (P) put(D.z1 + 1, () => { ctx.fillStyle = 'rgb(84,86,94)'; ctx.fill(P); }); }
  vplane(fs, [CB.X1, ZB], [CB.X1, CB.ZF], CB.Y0, 0);
  if (!grey) vplane(CBX.poster, [CB.X0 + 1, 480], [CB.X0 + 1, 560], -200, -90);
  onAir(o.onAir ?? false, grey ? 'COTIZACIONES 24 H' : 'AL AIRE', grey ? 'rgb(120,240,140)' : 'rgb(255,60,70)');
  listenerCounter(o.listeners ?? 0, t, { label: grey ? 'OYENTES' : 'OYENTES' });
  /* la tira de LED rosa del techo (gris en el epílogo) */
  if (!grey) { const a = PJ(CB.X0, CB.Y0 + 4, ZB - 2), b = PJ(CB.X1, CB.Y0 + 4, ZB - 2); ctx.fillStyle = o.ledOff ? 'rgb(80,50,70)' : 'rgb(255,120,180)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 3); if (!o.ledOff) LGT((a[0] + b[0]) / 2, a[1] + 40, 500 * PS(ZB), '255,100,170', .22); }
  put(CB.DESK.z1, () => cabDesk(t, o.desk || {}));
  if (o.items) o.items(put, t);
  flush();
  /* la ciudad entra por el ventanal (de noche, fría y tenue; en el epílogo gris, la luz plana del día) con su polvo sobre la mesa */
  luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [-.15, .5, -1], a: grey ? .09 : .06, dust: 45, col: grey ? [222, 228, 238] : [170, 190, 255] });
  if (o.fx) o.fx(t);
  const lc = PJ(0, CB.Y0 + 20, 560); LGT(lc[0], lc[1] + 120, 380 * PS(560), grey ? '220,230,240' : '255,190,220', grey ? .4 : .3);
  lightsComp(0);
}
