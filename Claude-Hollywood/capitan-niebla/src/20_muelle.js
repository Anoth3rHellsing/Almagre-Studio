/* =====================================================================
   CAPITÁN NIEBLA · EL MUELLE VIEJO DEL PUERTO (sobre la playa, zona compartida)
   La cámara de Almagre no gira (mira siempre hacia +z) y los personajes son sprites de lado: un muelle que entra en el mar hacia +z
   solo se puede recorrer «hacia el fondo». Por eso el muelle viejo del puerto corre **a lo largo de la orilla** (en x), mar adentro,
   y se une a la playa por una pasarela: así el farolero, Ramiro y el Capitán lo recorren de lado, como en toda la serie.
   El muelle de la playa (`pyPier`, de una pieza) se apaga con un parche de build (PYX.sinMuelle) y aquí todo va tramo a tramo en
   la lista de profundidad, para que la niebla quede delante o detrás de cada cosa según su z.
   Planta (cm, la cámara mira al mar, hacia +z):
     · el tablero: x −3300…1400, z 2400…2640 (240 de fondo), a y −120 (1,2 m sobre el agua); tramos de 200 cm con cuatro tablas
       cada uno, pilotes en las dos caras, barandilla de postes y pasamanos (la de delante, en z 2404, va DESPUÉS de los personajes)
     · la pasarela a la orilla: x −3300…−3100, de z 1500 a 2400
     · los cuatro faroles del farolero, en el borde de detrás (z 2622) en x −2400, −1400, −400 y 600, de 260 de alto
     · la punta: x 1400…1900, z 2340…2700, con dos bolardos y rollos de cabo; la caseta del puerto (x 1560…1840, z 2470…2680, 230 de
       alto, tejado de chapa a un agua y la puerta hacia la cámara); la peana de piedra de la sirena en (1480, 2470)
     · los personajes, de pie en el tablero: y 120, z 2460…2580
   muelleCN(put_, t, o): o.ren (0 viejo … 1 arreglado), o.lamps ([0…1] por farol), o.night (reflejos de los faroles en el agua),
     o.peana (false: sin la peana), o.caseta ('cerrada' | 'abierta' | 'tesoro'), o.dentro (lo que hay dentro de la caseta: fn)
   ===================================================================== */
const MU = { x0: -3300, x1: 1400, z0: 2400, z1: 2640, y: -120, SEG: 200, LZ: 2622, LAMPS: [-2400, -1400, -400, 600], LH: 260, PY: 120,
  PAS: { x0: -3300, x1: -3100, z0: 1500 }, PUNTA: { x0: 1400, x1: 1900, z0: 2340, z1: 2700 }, CAS: { x0: 1560, x1: 1840, z0: 2470, z1: 2680, h: 230 }, PEANA: { x: 1480, z: 2470 } };
/* un cilindro vertical (pilote, poste) con su cara en sombra */
function postCN(x, y0, y1, z, r, col, o = {}) { if (z - CAM.z < 20) return; const a = PJ(x, y0, z), b = PJ(x, y1, z), s = PS(z), w = Math.max(1, r * 2 * s), top = Math.min(a[1], b[1]), hh = Math.abs(b[1] - a[1]);
  ctx.fillStyle = cssc(col); ctx.fillRect(a[0] - w / 2, top, w, hh); ctx.fillStyle = cssc(shc(col, -.3)); ctx.fillRect(a[0] + w * .1, top, w * .4, hh);
  if (o.wet !== undefined) { const c = PJ(x, o.wet, z); ctx.fillStyle = 'rgba(20,26,30,.5)'; ctx.fillRect(a[0] - w / 2, c[1], w, Math.max(0, Math.max(a[1], b[1]) - c[1])); } }
function lineaCN(A, B, w, col) { if (A[2] - CAM.z < 20 || B[2] - CAM.z < 20) return; const p = PJ(...A), q = PJ(...B); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, w * PS((A[2] + B[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
const MADERA_CN = (ren, k = 0) => mixc(mixc([116, 96, 76], [176, 140, 98], ren), [70, 56, 44], k);
/* un tramo del tablero (x0…x1): las tablas (en z, de delante atrás), la cara de delante, los pilotes y la barandilla del fondo */
function tramoCN(t, i, x0, x1, o) { const ren = o.ren ?? 0, y = MU.y, Z0 = MU.z0, Z1 = MU.z1;
  /* pilotes (debajo, hasta el agua y más) */
  for (const z of [Z0 + 10, Z1 - 10]) postCN(x0 + 14, y, 90, z, 10, MADERA_CN(ren, .45), { wet: -10 });
  /* las tablas: corren de delante atrás, una cada 50 cm; en el muelle viejo falta alguna y otra está más oscura */
  for (let k = 0; k < 4; k++) { const xa = lerp(x0, x1, k / 4) + 1.5, xb = lerp(x0, x1, (k + 1) / 4) - 1.5, j = i * 4 + k; if (ren < .5 && hsh(j, 41) < .07) continue;
    const Q = poly3([[xa, y, Z1], [xb, y, Z1], [xb, y, Z0], [xa, y, Z0]]); if (!Q) continue; ctx.fillStyle = cssc(shc(MADERA_CN(ren), (hsh(j, 42) - .5) * .22)); ctx.fill(Q);
    ctx.strokeStyle = 'rgba(56,40,28,.3)'; ctx.lineWidth = Math.max(1, PS(Z0)); for (let v = 0; v < 2; v++) { const z = lerp(Z0, Z1, hsh(j * 3 + v, 43)), p = PJ(xa + 4, y, z), q = PJ(xb - 4, y, z + 20); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
  /* la cara de delante del tablero (el larguero) */
  const F = poly3([[x0, y, Z0], [x1, y, Z0], [x1, y + 20, Z0], [x0, y + 20, Z0]]); if (F) { ctx.fillStyle = cssc(MADERA_CN(ren, .3)); ctx.fill(F); }
  /* la barandilla del fondo */ barandaCN(t, i, x0, x1, Z1 - 4, ren); }
function barandaCN(t, i, x0, x1, z, ren, near) { const y = MU.y, roto = ren < .5 && hsh(i, near ? 46 : 44) < .14; postCN(x0 + 4, y, y - 96, z, 4.5, MADERA_CN(ren, .12));
  if (!roto) { lineaCN([x0, y - 94, z], [x1, y - 94, z], 6, cssc(MADERA_CN(ren, .05))); lineaCN([x0, y - 50, z], [x1, y - 50, z], 4, cssc(MADERA_CN(ren, .2))); }
  else { lineaCN([x0, y - 94, z], [lerp(x0, x1, .45), y - 70, z], 6, cssc(MADERA_CN(ren, .05))); } }
/* la pasarela a la orilla (corre hacia +z, tramo a tramo) */
function pasarelaCN(put_, t, o) { const P = MU.PAS, ren = o.ren ?? 0, y = MU.y;
  for (let z = P.z0; z < MU.z0; z += 150) { const z0 = z, z1 = Math.min(z + 150, MU.z0); put_(z1, () => { for (const x of [P.x0 + 12, P.x1 - 12]) postCN(x, y, 90, z0, 9, MADERA_CN(ren, .45), { wet: -10 });
    const Q = poly3([[P.x0, y, z1], [P.x1, y, z1], [P.x1, y, z0], [P.x0, y, z0]]); if (Q) { ctx.fillStyle = cssc(MADERA_CN(ren, .05)); ctx.fill(Q); }
    for (const x of [P.x0 + 4, P.x1 - 4]) { postCN(x, y, y - 96, z0, 4, MADERA_CN(ren, .12)); lineaCN([x, y - 94, z0], [x, y - 94, z1], 5, cssc(MADERA_CN(ren, .05))); } }); } }
/* un farol del muelle: poste de hierro con brazo y linterna; lit 0…1 (la llama, el cristal, el halo en la niebla, la mancha en las tablas) */
function farolMuelleCN(t, x, lit, o = {}) { const z = MU.LZ, y = MU.y, top = y - MU.LH; if (z - CAM.z < 30) return;
  lineaCN([x, y, z], [x, top + 30, z], 7, 'rgb(36,36,42)'); lineaCN([x, top + 30, z], [x - 34, top + 16, z - 6], 4, 'rgb(36,36,42)');
  const c = PJ(x - 34, top + 34, z - 6), s = PS(z), fl = lit * (.88 + .12 * Math.sin(t * 11 + x) * Math.sin(t * 4.3 + x * .1));
  ctx.fillStyle = 'rgb(30,30,36)'; ctx.beginPath(); ctx.moveTo(c[0] - 14 * s, c[1] - 14 * s); ctx.lineTo(c[0], c[1] - 23 * s); ctx.lineTo(c[0] + 14 * s, c[1] - 14 * s); ctx.fill();
  ctx.fillStyle = cssc(mixc([58, 64, 78], [255, 222, 140], fl)); ctx.fillRect(c[0] - 10 * s, c[1] - 14 * s, 20 * s, 23 * s);
  ctx.strokeStyle = 'rgb(28,28,34)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeRect(c[0] - 10 * s, c[1] - 14 * s, 20 * s, 23 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1] - 14 * s); ctx.lineTo(c[0], c[1] + 9 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(30,30,36)'; ctx.fillRect(c[0] - 7 * s, c[1] + 9 * s, 14 * s, 4 * s);
  if (fl > .02) { ctx.fillStyle = `rgba(255,250,220,${fl})`; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 2 * s, 3 * s, 5 * s, 0, 0, TAU); ctx.fill();
    LGT(c[0], c[1] - 3 * s, 330 * s, '255,196,120', .5 * fl); LGT(c[0], c[1] - 3 * s, 80 * s, '255,236,180', .75 * fl);
    const g = PJ(x - 34, y, MU.z0 + 120); LGT(g[0], g[1], 170 * s, '255,190,110', .3 * fl); } }
/* la caseta del puerto: tablas verticales, tejado de chapa, puerta, ventanuco y el letrero */
function casetaCN(t, o = {}) { const C = MU.CAS, y = MU.y, h = C.h, ren = o.ren ?? 0, wood = mixc([92, 84, 80], [150, 120, 90], ren), open = o.caseta === 'abierta' || o.caseta === 'tesoro';
  box3({ x0: C.x0, x1: C.x1, y0: y - h, y1: y, z0: C.z0, z1: C.z1 }, { front: wood, left: shc(wood, -.25), right: shc(wood, -.15) });
  const F = C.z0 - .5; ctx.strokeStyle = 'rgba(40,30,24,.45)'; ctx.lineWidth = Math.max(1, 1.5 * PS(F)); for (let x = C.x0 + 22; x < C.x1; x += 22) { const a = PJ(x, y, F), b = PJ(x, y - h, F); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const T = poly3([[C.x0 - 22, y - h - 34, C.z0 - 28], [C.x1 + 22, y - h - 34, C.z0 - 28], [C.x1 + 22, y - h + 6, C.z1 + 12], [C.x0 - 22, y - h + 6, C.z1 + 12]]);
  if (T) { ctx.fillStyle = cssc(mixc([92, 96, 108], [150, 160, 170], ren)); ctx.fill(T); for (let x = C.x0 - 10; x < C.x1 + 20; x += 18) lineaCN([x, y - h - 34, C.z0 - 28], [x, y - h + 6, C.z1 + 12], 2, 'rgba(30,30,40,.3)'); }
  if (ren < .5) for (const x of [C.x0 + 40, C.x1 - 70]) { const p = PJ(x, y - h - 30, C.z0 - 24), s = PS(C.z0); ctx.fillStyle = 'rgba(150,76,44,.7)'; ctx.fillRect(p[0], p[1], 28 * s, 8 * s); }
  /* la puerta y lo de dentro */ const dx0 = C.x0 + 30, dx1 = C.x0 + 120, D = poly3([[dx0, y - 180, F - .4], [dx1, y - 180, F - .4], [dx1, y, F - .4], [dx0, y, F - .4]]);
  if (D) { ctx.fillStyle = open ? 'rgb(30,24,22)' : cssc(shc(wood, -.2)); ctx.fill(D); }
  if (open && o.dentro) { ctx.save(); if (D) ctx.clip(D); o.dentro(dx0, dx1, F); ctx.restore(); T0(); }
  if (open) { const H2 = poly3([[dx0, y - 180, F - .6], [dx0 - 70, y - 180, F - 40], [dx0 - 70, y, F - 40], [dx0, y, F - .6]]); if (H2) { ctx.fillStyle = cssc(shc(wood, -.1)); ctx.fill(H2); } }
  else { const p = PJ(dx1 - 14, y - 92, F - 1), s = PS(F); ctx.fillStyle = 'rgb(70,70,76)'; ctx.fillRect(p[0] - 3 * s, p[1] - 3 * s, 6 * s, 6 * s); }
  const V = poly3([[C.x1 - 90, y - 170, F - .4], [C.x1 - 30, y - 170, F - .4], [C.x1 - 30, y - 118, F - .4], [C.x1 - 90, y - 118, F - .4]]); if (V) { ctx.fillStyle = o.night ? 'rgb(34,38,54)' : 'rgb(120,140,150)'; ctx.fill(V); ctx.strokeStyle = cssc(shc(wood, -.3)); ctx.lineWidth = Math.max(1, 3 * PS(F)); ctx.stroke(V); }
  const L = PJ((C.x0 + C.x1) / 2, y - h + 30, F - 1), s = PS(F); ctx.fillStyle = cssc(mixc([196, 186, 156], [236, 228, 200], ren)); ctx.fillRect(L[0] - 66 * s, L[1] - 12 * s, 132 * s, 24 * s);
  ctx.fillStyle = 'rgb(40,50,80)'; ctx.font = `${Math.max(6, Math.round(18 * s))}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PUERTO DE ALMAGRE', L[0], L[1] + s); }
/* la punta del muelle: tablero ancho con su cara y sus pilotes */
function puntaCN(t, o) { const P = MU.PUNTA, y = MU.y, ren = o.ren ?? 0;
  for (const x of [P.x0 + 14, P.x1 - 14]) for (const z of [P.z0 + 10, P.z1 - 10]) postCN(x, y, 90, z, 12, MADERA_CN(ren, .45), { wet: -10 });
  const Q = poly3([[P.x0, y, P.z1], [P.x1, y, P.z1], [P.x1, y, P.z0], [P.x0, y, P.z0]]); if (Q) { ctx.fillStyle = cssc(MADERA_CN(ren, .05)); ctx.fill(Q); for (let x = P.x0 + 50; x < P.x1; x += 50) lineaCN([x, y, P.z0], [x, y, P.z1], 1.4, 'rgba(50,36,26,.35)'); }
  const F = poly3([[P.x0, y, P.z0], [P.x1, y, P.z0], [P.x1, y + 22, P.z0], [P.x0, y + 22, P.z0]]); if (F) { ctx.fillStyle = cssc(MADERA_CN(ren, .3)); ctx.fill(F); }
  const R = poly3([[P.x1, y, P.z0], [P.x1, y, P.z1], [P.x1, y + 22, P.z1], [P.x1, y + 22, P.z0]]); if (R && CAM.x > P.x1) { ctx.fillStyle = cssc(MADERA_CN(ren, .4)); ctx.fill(R); } }
function bolardoCN(x, z) { if (z - CAM.z < 20) return; const y = MU.y, a = PJ(x, y - 40, z), s = PS(z); ctx.fillStyle = 'rgb(44,46,54)'; ctx.fillRect(a[0] - 10 * s, a[1], 20 * s, 40 * s); ctx.beginPath(); ctx.ellipse(a[0], a[1], 15 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(72,76,86)'; ctx.fillRect(a[0] - 8 * s, a[1] + 4 * s, 4 * s, 34 * s); }
function rolloCN(x, z, k = 1) { if (z - CAM.z < 20) return; const c = PJ(x, MU.y - 8 * k, z), s = PS(z) * k; for (let i = 0; i < 4; i++) { ctx.strokeStyle = i % 2 ? 'rgb(170,146,100)' : 'rgb(196,170,120)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1] - i * 3 * s, (26 - i * 4) * s, (9 - i) * s, 0, 0, TAU); ctx.stroke(); } }
function peanaCN() { const { x, z } = MU.PEANA, y = MU.y; box3({ x0: x - 34, x1: x + 34, y0: y - 30, y1: y, z0: z - 30, z1: z + 30 }, { front: [128, 126, 122], top: [168, 166, 158], left: [100, 98, 96], right: [100, 98, 96] }); }
/* reflejo de los faroles encendidos en el agua de delante (columnas que tiemblan) */
function reflejosCN(t, lamps) { MU.LAMPS.forEach((x, i) => { const l = lamps[i] ?? 0; if (l < .05) return; const z = MU.z0 - 30, s = PS(z);
  for (let k = 0; k < 10; k++) { const yy = 20 + k * 18, w = (14 + Math.sin(t * 3 + k + i) * 6) * s * (1 - k * .05), p = PJ(x - 34 + Math.sin(t * 2 + k * 1.3) * 8, yy, z); ctx.fillStyle = `rgba(255,200,120,${.2 * l * (1 - k / 10)})`; ctx.fillRect(p[0] - w, p[1], w * 2, 3 * s); } }); }
/* todo el muelle a la lista de profundidad */
function muelleCN(put_, t, o = {}) { const L = o.lamps || [0, 0, 0, 0];
  for (let i = 0, x = MU.x0; x < MU.x1; i++, x += MU.SEG) { const x0 = x, x1 = Math.min(x + MU.SEG, MU.x1); if (x1 < CAM.x - 6000 || x0 > CAM.x + 6000) continue; put_(MU.z1, () => tramoCN(t, i, x0, x1, o));
    /* la barandilla de delante, después de quien esté en el tablero */ if (CAM.z < MU.z0 - 60 && o.delante !== false) put_(MU.z0 + 3, () => barandaCN(t, i, x0, x1, MU.z0 + 4, o.ren ?? 0, true)); }
  pasarelaCN(put_, t, o);
  put_(MU.PUNTA.z1, () => puntaCN(t, o)); put_(MU.CAS.z1, () => casetaCN(t, o));
  if (o.peana !== false) put_(MU.PEANA.z + 30, peanaCN);
  if (o.bolardos !== false) for (const [x, z] of [[1440, 2380], [1860, 2380]]) put_(z, () => bolardoCN(x, z));
  for (const [x, z, k] of [[1880, 2660, 1], [1430, 2660, .8]]) put_(z, () => rolloCN(x, z, k));
  MU.LAMPS.forEach((x, i) => put_(MU.LZ, () => farolMuelleCN(t, x, L[i] ?? 0, o)));
  if (o.night) put_(MU.z0 - 20, () => reflejosCN(t, L)); }
/* la noche con niebla: velo azul claro (multiply) y niebla casi blanca en la lista. Así la niebla queda luminosa (blanco × azul =
   azul claro) y lo de cerca, a la luz de la luna. Con un velo muy oscuro la niebla no se puede aclarar: necesitaría un color > 255. */
const NOCHE_CN = [84, 96, 146], NIEBLA_NOCHE_CN = '214,220,232';
/* la bruma de noche, después del velo azul: solo en el cielo, sobre el horizonte */
function brumaNocheCN(t, k = 1, col = '110,124,168') { if (k <= .01) return; const hz = toPx(PJ(CAM.x, 0, 1e6))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* solo por encima del horizonte (el cielo): lo de abajo ya lo empañan los velos de la lista */
  const hy = clamp(hz, 0, H), g = ctx.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, `rgba(${col},${.15 * k})`); g.addColorStop(1, `rgba(${col},${.45 * k})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hy);
  ctx.restore(); T0(); }
