/* =====================================================================
   FRECUENCIA MEDIALUNA · LA CIUDAD DE VERDAD (fachadas con volumen e interiores del motor, 22/23)
   - la calle Almagre: dos tramos de fachadas a los lados del Hotel Medialuna (con escaparates y habitaciones);
   - el hotel: su fachada pintada con las ventanas troqueladas y una habitación de verdad detrás de cada una;
   - desde la azotea: dos filas de edificios vistas a 15 m de altura (tejados, depósitos, ventanas encendidas);
   - Ciudad Rejilla: bloques de oficinas grises con la retícula de ventanas y becarios trabajando a medianoche.
   ===================================================================== */
const AVE = { L: [], R: [], hotelW: [], roofA: [], roofB: [], rj: [] };
const AZ_H = 1560;   // altura del tejado del hotel sobre la calle (cm)
Object.assign(FAC_STYLES, {
  corpo: { floors: [3, 4], FL: 330, mat: 'stucco', walls: [[124, 128, 138], [110, 114, 124], [134, 136, 142]], win: [150, 210], cols: 210, cornice: null, escape: 0, shop: 0, piers: true },
  corpo2: { floors: [3, 4], FL: 300, mat: 'stucco', walls: [[100, 106, 118], [118, 120, 126]], win: [170, 190], cols: 200, pair: false, cornice: { d: 20, h: 24, brackets: false }, escape: 0, shop: 0, pilasters: true },
});
/* oscurecer una textura de fachada una vez (filas que solo se ven de noche), sin rellenar los huecos */
function nightTex(T, col) {
  const c = T.c, k = mk(c.width, c.height), g = k.getContext('2d'); g.drawImage(c, 0, 0);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${col})`; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0);
  const x = c.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'copy'; x.drawImage(k, 0, 0); x.restore();
}
/* un tramo de calle que no se mete en el hueco del hotel: el último edificio se recorta (o se quita si queda estrecho) */
function streetSpan(seed, x0, x1, o = {}) {
  const L = facadeStreet(seed, x0, x1, o).filter(B => B.x < x1 - 380); const B = L[L.length - 1]; if (B && B.x + B.w > x1) B.w = x1 - B.x; return L;
}
/* Rejilla: bloques de oficinas, todos iguales salvo el gris (sin tiendas, sin hierros, sin retranqueo) */
function rejillaRow(seed, x0, x1, z) {
  const r = mulberry32(seed), out = []; let x = x0, k = 0;
  while (x < x1) { const st = k % 2 ? 'corpo2' : 'corpo', S = FAC_STYLES[st], nf = S.floors[0] + ((r() * (S.floors[1] - S.floors[0] + 1)) | 0), w = Math.round(900 + r() * 300);
    out.push({ i: k, seed: seed * 31 + k * 7, style: st, S, x, w, z, nf, GH: FAC.GH, h: FAC.GH + nf * S.FL + 40, wall: S.walls[(r() * S.walls.length) | 0], shop: null, escape: false, tower: false, awn: false }); x += w; k++; }
  return out;
}
function ciudadPaint() {
  AVE.L = streetSpan(41, HX - 4600, HX - 450, { z: CA.ZF }).map(facadePaint);
  AVE.R = streetSpan(43, HX + 450, HX + 4600, { z: CA.ZF }).map(facadePaint);
  AVE.hotelW = interiorsOf(HLX.front, HX, CA.ZF - 5, { seed: 7, tipo: 'dormitorio', inset: 0 });
  AVE.roofA = facadeStreet(51, -6400, 6400, { z: 2600 }).map(facadePaint); AVE.roofB = facadeStreet(53, -9600, 9600, { z: 4600, styles: ['loft', 'deco', 'tenement', 'tenement'] }).map(facadePaint);
  for (const B of AVE.roofA.concat(AVE.roofB)) nightTex(B.T, [78, 86, 140]);
  AVE.rj = rejillaRow(61, -4200, 4400, RJ.ZF).map(facadePaint);
}
/* ---------- la calle Almagre ---------- */
/* la acera sigue hasta las fachadas retranqueadas */
function aveAcera() { for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) hplane(CAX.walk, k * 1200, k * 1200 + 1200, CA.ZF - 2, CA.ZF + 90, 0); }
/* la fachada del hotel con sus habitaciones detrás (y los cantos de ladrillo que deja ver el retranqueo de los vecinos) */
function hotelFacade(t, o = {}) {
  put(CA.ZF - 4, () => {
    const st = interiorWindows(AVE.hotelW, { night: o.night ?? 0, t, lit: o.lit, litP: o.litP, wall: [140, 70, 60], curtains: true }); if (o.litRects) o.litRects.push(...st.lit);
    for (const [x, vis] of [[HX - 450, CAM.x < HX - 450], [HX + 450, CAM.x > HX + 450]]) if (vis) { const P = poly3([[x, -1500, CA.ZF - 5], [x, -1500, CA.ZF + 80], [x, 0, CA.ZF + 80], [x, 0, CA.ZF - 5]]); if (P) { ctx.fillStyle = (o.night ?? 0) > .5 ? 'rgb(40,20,22)' : 'rgb(96,46,40)'; ctx.fill(P); } }
    bill(HLX.front, HX, 0, CA.ZF - 5);
  });
  put(CA.ZF - 6, () => hotelNeon(t, o.neon ?? true, o.radioK ?? 0, o.lights));
}
/* todo junto, para drawCalle: o.facades y o.floorFx */
function avenida(t, o = {}) {
  const night = o.night ?? 0, q = { night, lod: 'auto', litRects: o.litRects, frontZ: CA.ZF - 46 };
  return {
    facades: () => { facadesDraw(AVE.L, t, q); facadesDraw(AVE.R, t, q); hotelFacade(t, { night, lit: o.hotelLit, litP: o.hotelLitP, litRects: o.litRects, neon: o.neon, radioK: o.radioK, lights: o.lights }); },
    facadesMirror: () => { facadesMirror(AVE.L); facadesMirror(AVE.R); },
    floorFx: () => { aveAcera(); if (o.floorFx) o.floorFx(t); },
  };
}
/* ---------- desde la azotea: la ciudad a 15 m (se dibuja con la cámara subida a la altura del tejado) ---------- */
function roofCity(t, o = {}) {
  const y0 = CAM.y, lr = []; CAM.y = y0 - AZ_H;
  const q = { night: 1, lod: 'auto', litRects: lr, litP: o.litP ?? .42 };
  roofCityLayer(t, () => { facadesDraw(AVE.roofB, t, q); facadesDraw(AVE.roofA, t, q); flush(); }, q.litP);
  /* luces rojas de balizamiento en algún tejado alto */
  for (const B of AVE.roofA.concat(AVE.roofB)) if (B.nf >= 5 && hsh(B.seed, 9) < .5) { const p = PJ(B.x + B.w * .5, -B.h - 120, B.z), on = (t + hsh(B.seed, 3) * 2) % 2 < 1; ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = 1; const b = PJ(B.x + B.w * .5, -B.h, B.z); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); if (on) { ctx.fillStyle = 'rgb(255,70,60)'; ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); LGF(p[0], p[1], 40 * PS(B.z), '255,60,50', .7); } }
  CAM.y = y0; return lr;
}
/* la ciudad desde el tejado cuesta 40–80 ms sin GPU: con la cámara quieta se reutiliza la del cuadro anterior
   (la imagen y su brillo en la capa LGF); solo se repinta si se mueve la cámara o cambia el tamaño */
const ROOFC = { key: '' };
function roofCityLayer(t, paint, extra = 0) {
  const key = [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty, W, H, extra].map(v => v.toFixed(2)).join();
  if (!ROOFC.c || ROOFC.c.width !== cv.width || ROOFC.c.height !== cv.height) { ROOFC.c = mk(cv.width, cv.height); ROOFC.bg = mk(cv.width, cv.height); ROOFC.key = ''; }
  if (!ROOFC.l || ROOFC.l.width !== LCB.width || ROOFC.l.height !== LCB.height) { ROOFC.l = mk(LCB.width, LCB.height); ROOFC.key = ''; }
  const id = (g, f) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); f(g); g.restore(); };
  if (key !== ROOFC.key) {
    const b = ROOFC.bg.getContext('2d'); b.globalCompositeOperation = 'copy'; b.drawImage(cv, 0, 0);
    const l0 = ROOFC.l.getContext('2d'); l0.globalCompositeOperation = 'copy'; l0.drawImage(LCB, 0, 0);   // lo que ya hubiera en LGF
    id(ctx, g => g.clearRect(0, 0, cv.width, cv.height)); id(lcb, g => g.clearRect(0, 0, LCB.width, LCB.height));
    paint();
    const c = ROOFC.c.getContext('2d'); c.globalCompositeOperation = 'copy'; c.drawImage(cv, 0, 0);
    const tmp = mk(LCB.width, LCB.height), tg = tmp.getContext('2d'); tg.drawImage(LCB, 0, 0);   // el brillo de la ciudad
    id(lcb, g => { g.globalCompositeOperation = 'copy'; g.drawImage(ROOFC.l, 0, 0); });
    l0.globalCompositeOperation = 'copy'; l0.drawImage(tmp, 0, 0);
    id(ctx, g => { g.globalCompositeOperation = 'copy'; g.drawImage(ROOFC.bg, 0, 0); });
    ROOFC.key = key;
  }
  id(ctx, g => g.drawImage(ROOFC.c, 0, 0));
  id(lcb, g => g.drawImage(ROOFC.l, 0, 0)); LUSE[1] = LDIRTY[1] = 1;
}
/* ---------- Ciudad Rejilla: oficinas con luz fría ---------- */
const RJ_OFFICE = { tipo: 'oficina', litP: .58, litCol: [214, 228, 255], glow: '200,222,255', npc: ['becario'] };
function rejillaFacades(t) { facadesDraw(AVE.rj, t, { night: 1, lod: 'auto', ...RJ_OFFICE }); }
/* coches grises con faros (blancos delante, rojos detrás) y su reflejo en el asfalto mojado */
const RJ_CARS = Array.from({ length: 9 }, (_, i) => ({ lane: i % 2, x0: hsh(i, 1) * 9000, v: 520 + hsh(i, 2) * 260, k: i % 3 }));
/* un sedán gris de perfil (mira a la derecha), pintado una vez */
function paintCarRJ(c) {
  const S = spr([-230, -160, 230, 2], 1.2), g = S.g, d = c.map(v => v * .72 | 0);
  g.fillStyle = cssc(c); g.beginPath(); g.moveTo(-222, -36); g.lineTo(-222, -84); g.quadraticCurveTo(-216, -100, -190, -104); g.lineTo(-120, -108); g.lineTo(-80, -150); g.lineTo(70, -150); g.lineTo(120, -108); g.lineTo(196, -102); g.quadraticCurveTo(222, -96, 224, -70); g.lineTo(224, -36); g.closePath(); g.fill();
  g.fillStyle = cssc(d); g.fillRect(-222, -56, 446, 20);
  g.fillStyle = 'rgb(46,54,70)'; g.beginPath(); g.moveTo(-108, -110); g.lineTo(-74, -142); g.lineTo(-10, -142); g.lineTo(-10, -110); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0, -110); g.lineTo(0, -142); g.lineTo(64, -142); g.lineTo(104, -110); g.closePath(); g.fill();
  g.fillStyle = 'rgba(200,214,240,.18)'; g.beginPath(); g.moveTo(-60, -142); g.lineTo(-40, -142); g.lineTo(-70, -112); g.lineTo(-90, -112); g.closePath(); g.fill();
  g.strokeStyle = cssc(d); g.lineWidth = 3; g.beginPath(); g.moveTo(-5, -108); g.lineTo(-5, -40); g.moveTo(-120, -100); g.lineTo(-120, -40); g.stroke();
  for (const x of [-140, 140]) { g.fillStyle = 'rgb(16,16,20)'; g.beginPath(); g.arc(x, -30, 32, 0, TAU); g.fill(); g.fillStyle = 'rgb(110,114,120)'; g.beginPath(); g.arc(x, -30, 14, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(236,242,255)'; g.fillRect(212, -86, 12, 12); g.fillStyle = 'rgb(220,50,50)'; g.fillRect(-224, -88, 8, 16);
  return S;
}
function rjCar(C, t) {
  if (!AVE.cars) AVE.cars = [[78, 82, 92], [104, 108, 116], [58, 62, 70]].map(paintCarRJ);
  const dir = C.lane ? -1 : 1, z = C.lane ? 1010 : 850, span = 9000, x = ((C.x0 + dir * C.v * t) % span + span) % span - 4500;
  if (Math.abs(x - CAM.x) > 2600) return;
  bill(AVE.cars[C.k], x, 0, z, { sx: dir });
  const s = PS(z), h = PJ(x + dir * 218, -80, z), r = PJ(x - dir * 220, -80, z), g0 = PJ(x, 0, z)[1];
  LGT(h[0], h[1], 160 * s, '220,232,255', .6); LGT(h[0] + dir * 260 * s, g0, 260 * s, '200,214,240', .35); LGT(r[0], r[1], 90 * s, '255,60,60', .5);
  /* reflejos en el asfalto mojado: estelas verticales bajo cada luz */
  for (const [p, col] of [[h, '230,238,255'], [r, '255,80,80']]) { const gr = ctx.createLinearGradient(0, g0, 0, g0 + 90 * s); gr.addColorStop(0, `rgba(${col},.4)`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(p[0] - 5 * s, g0, 10 * s, 90 * s); }
}
/* el letrero de cotizaciones: una banda de LED ámbar que corre en lo alto de un bloque */
function rjTicker(t, x0, x1, y, z) {
  const a = PJ(x0, y - 60, z), b = PJ(x1, y, z), s = PS(z); ctx.fillStyle = 'rgb(14,12,10)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.fillStyle = 'rgb(255,176,60)'; ctx.font = `700 ${Math.max(4, 40 * s)}px "Space Mono", monospace`; ctx.textBaseline = 'middle';
  const txt = 'MERCADOS 24 H  ▲ 0,02 %   ·   SINERGIA S.A.  ▼ 0,01 %   ·   LA PRODUCTIVIDAD ES FELICIDAD   ·   SONREÍR NO COTIZA   ·   ', w = ctx.measureText(txt).width, off = (t * 160 * s) % w;
  for (let k = -1; k < 3; k++) ctx.fillText(txt, a[0] - off + k * w, (a[1] + b[1]) / 2); ctx.restore();
  LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]) * .55, '255,170,60', .28);
}
/* el paso de cebra y el semáforo de la esquina */
function rjCrossing(t, x) {
  for (let i = 0; i < 7; i++) { const P = poly3([[x - 160, -1, RJ.ZR0 + 20 + i * 46], [x + 160, -1, RJ.ZR0 + 20 + i * 46], [x + 160, -1, RJ.ZR0 + 44 + i * 46], [x - 160, -1, RJ.ZR0 + 44 + i * 46]]); if (P) { ctx.fillStyle = 'rgba(206,210,216,.55)'; ctx.fill(P); } }
}
function rjSemaforo(t, x, z) {
  const b = PJ(x, 0, z), p = PJ(x, -360, z), s = PS(z); ctx.strokeStyle = 'rgb(54,58,64)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(30,32,36)'; ctx.fillRect(p[0] - 14 * s, p[1] - 10 * s, 28 * s, 78 * s);
  const ph = t % 12, col = ph < 6 ? 2 : ph < 7.5 ? 1 : 0, cols = ['255,60,50', '255,180,40', '80,255,140'];
  for (let i = 0; i < 3; i++) { const c = PJ(x, -360 + 6 + i * 24, z); ctx.fillStyle = i === col ? `rgb(${cols[i]})` : 'rgb(50,50,54)'; ctx.beginPath(); ctx.arc(c[0], c[1], 8 * s, 0, TAU); ctx.fill(); if (i === col) { LGT(c[0], c[1], 90 * s, cols[i], .55); LGT(c[0], b[1] + 40 * s, 140 * s, cols[i], .18); } }
}
/* el cono de luz de una farola bajo la lluvia */
function rjCone(x, z) { const top = PJ(x + 60, -416, z), a = PJ(x - 60, 0, z), b = PJ(x + 180, 0, z); const gr = ctx.createLinearGradient(0, top[1], 0, a[1]); gr.addColorStop(0, 'rgba(200,216,255,.16)'); gr.addColorStop(1, 'rgba(200,216,255,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(top[0] - 4, top[1]); ctx.lineTo(top[0] + 4, top[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(a[0], a[1]); ctx.closePath(); ctx.fill(); }
