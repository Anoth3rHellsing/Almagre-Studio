/* =====================================================================
   EL PATO QUE ME AMÓ · LAS COSAS DE LA PELÍCULA (sufijo PQ)
   · la cabina de Teléfonos de Almagre en la plaza (marco de acero azul, cristales, el rótulo y el teléfono de pared dentro);
   · el teléfono de baquelita (sobre una mesa, con el auricular que se descuelga y el temblor del timbre);
   · el enchufe de la pared con su etiqueta (A.L.M.A. o REJILLA) y el cordón hasta la centralita;
   · la lluvia en pantalla; las gotas de un pato empapado; el paraguas verde de A.L.M.A.;
   · los insertos: la nota de Rejilla («un coche en el puente»), la etiqueta de jubilación y la tarjeta de Fermín;
   · el rótulo de las onomatopeyas del timbre (¡RIIING!) reutiliza onomaGO.
   ===================================================================== */
const PQX = {};
/* la cabina: 100 × 100 de planta, 250 de alto; la puerta mira a la cámara (−z). o.lit: la bombilla de dentro; o.ring: parpadea con el timbre */
function cabinaPQ(t, x, z, o = {}) { const w = 50, d = 50, h = 250, azul = [40, 70, 130], azulD = [28, 48, 96], s = PS(z - d), lit = o.lit ?? 0;
  /* el suelo de la cabina y la sombra */ box3({ x0: x - w, x1: x + w, y0: -6, y1: 0, z0: z - d, z1: z + d }, { front: [60, 62, 70], top: [84, 86, 94], left: [50, 52, 60], right: [50, 52, 60] });
  /* el cristal del fondo y de los lados (antes que los montantes) */
  for (const [a, b] of [[[x - w, z + d], [x + w, z + d]], [[x - w, z - d], [x - w, z + d]], [[x + w, z + d], [x + w, z - d]]]) { const P = poly3([[a[0], -h + 14, a[1]], [b[0], -h + 14, b[1]], [b[0], -6, b[1]], [a[0], -6, a[1]]]); if (P) { ctx.fillStyle = `rgba(190,215,240,${lit > .3 ? .22 : .16})`; ctx.fill(P); } }
  /* la luz de dentro (de noche): un charco cálido en el suelo y el halo de la bombilla */
  if (lit > .02) { const c = PJ(x, -h + 30, z), kz = clamp(.9 / s, .3, 1), fl = o.ring ? (Math.sin(t * 40) > 0 ? 1 : .6) : 1; LGT(c[0], c[1], 260 * s * kz, '255,226,170', .45 * lit * fl); const f = PJ(x, 0, z - d - 20); LGT(f[0], f[1], 220 * s * kz, '255,210,150', .22 * lit); }
  /* el teléfono de pared, dentro, en el fondo */ box3({ x0: x - 16, x1: x + 16, y0: -150, y1: -100, z0: z + d - 10, z1: z + d - 2 }, { front: [30, 30, 36], top: [50, 50, 56], left: [20, 20, 26], right: [20, 20, 26] });
  if (!o.descolgado) { const p = PJ(x, -152, z + d - 12), q = PS(z + d - 12); ctx.fillStyle = 'rgb(24,24,28)'; ctx.fillRect(p[0] - 18 * q, p[1] - 6 * q, 36 * q, 7 * q); ctx.fillRect(p[0] - 18 * q, p[1] - 10 * q, 7 * q, 10 * q); ctx.fillRect(p[0] + 11 * q, p[1] - 10 * q, 7 * q, 10 * q); }
  { const p = PJ(x, -124, z + d - 12), q = PS(z + d - 12); ctx.fillStyle = 'rgb(200,200,206)'; ctx.beginPath(); ctx.arc(p[0], p[1], 9 * q, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,30,36)'; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * 6 * q, p[1] + Math.sin(a) * 6 * q, 1.4 * q, 0, TAU); ctx.fill(); } }
  /* el cordón en espiral del auricular descolgado (cuelga hasta la mano de quien habla) */
  if (o.descolgado) { const a = PJ(x + 14, -108, z + d - 12), b = PJ(x + (o.manoX ?? 20), -(o.manoY ?? 40), z + (o.manoZ ?? 10)), q = PS(z); ctx.strokeStyle = 'rgb(30,30,36)'; ctx.lineWidth = Math.max(1, 2.4 * q); ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, px = lerp(a[0], b[0], u) + Math.sin(u * 40) * 3 * q, py = lerp(a[1], b[1], u) + Math.sin(u * PI) * 26 * q; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  /* los montantes de acero azul, el techo y el rótulo */
  for (const [dx, dz] of [[-w, -d], [w, -d], [-w, d], [w, d]]) box3({ x0: x + dx - 4, x1: x + dx + 4, y0: -h + 14, y1: 0, z0: z + dz - 4, z1: z + dz + 4 }, { front: azul, left: azulD, right: azulD, top: azul });
  for (const zz of [z - d, z + d]) box3({ x0: x - w - 4, x1: x + w + 4, y0: -h + 8, y1: -h + 14, z0: zz - 4, z1: zz + 4 }, { front: azul, top: azul, left: azulD, right: azulD });
  box3({ x0: x - w - 6, x1: x + w + 6, y0: -h, y1: -h + 8, z0: z - d - 6, z1: z + d + 6 }, { front: azulD, top: [60, 96, 160], left: azulD, right: azulD });
  box3({ x0: x - w - 2, x1: x + w + 2, y0: -h - 30, y1: -h, z0: z - d - 2, z1: z + d + 2 }, { front: [246, 240, 226], top: azul, left: [220, 214, 200], right: [220, 214, 200] });
  { const p = PJ(x, -h - 15, z - d - 3), q = PS(z - d); ctx.fillStyle = 'rgb(40,70,130)'; ctx.font = `700 ${Math.max(3, 11 * q)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TELÉFONOS DE ALMAGRE', p[0], p[1]); }
  /* la puerta: media hoja de cristal con su marco, abierta hacia fuera (a la derecha) */
  { const P = poly3([[x + w, -h + 14, z - d], [x + w + 44, -h + 14, z - d - 40], [x + w + 44, -6, z - d - 40], [x + w, -6, z - d]]); if (P) { ctx.fillStyle = 'rgba(190,215,240,.18)'; ctx.fill(P); ctx.strokeStyle = cssc(azul); ctx.lineWidth = Math.max(1, 4 * s); ctx.stroke(P); } } }
/* el teléfono de baquelita sobre una mesa: en el mundo, con la base a la altura y. o.descolgado: el auricular levantado (en la mano de alguien);
   o.ring: tiembla; k: tamaño */
function telefonoPQ(t, x, y, z, k = 1, o = {}) { const s = PS(z) * k, sh = o.ring ? Math.sin(t * 60) * 1.2 * s : 0, p = PJ(x, -y, z);
  ctx.save(); ctx.translate(p[0] + sh, p[1]);
  ctx.fillStyle = 'rgb(26,26,30)'; ctx.beginPath(); ctx.moveTo(-16 * s, 0); ctx.lineTo(16 * s, 0); ctx.lineTo(12 * s, -14 * s); ctx.lineTo(-12 * s, -14 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(214,214,220)'; ctx.beginPath(); ctx.arc(0, -7 * s, 6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,30,36)'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .3; ctx.beginPath(); ctx.arc(Math.cos(a) * 4 * s, -7 * s + Math.sin(a) * 4 * s, .9 * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(-10 * s, -18 * s, 3 * s, 5 * s); ctx.fillRect(7 * s, -18 * s, 3 * s, 5 * s);
  if (!o.descolgado) { ctx.fillStyle = 'rgb(20,20,24)'; ctx.beginPath(); ctx.roundRect(-17 * s, -22 * s, 34 * s, 6 * s, 3 * s); ctx.fill(); ctx.fillRect(-17 * s, -24 * s, 7 * s, 8 * s); ctx.fillRect(10 * s, -24 * s, 7 * s, 8 * s); }
  ctx.restore();
  /* el cordón hasta la mano de quien habla */ if (o.descolgado && o.mano) { const a = [p[0] + 14 * s, p[1] - 10 * s], b = PJ(o.mano[0], -o.mano[1], o.mano[2]); ctx.strokeStyle = 'rgb(30,30,36)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, px = lerp(a[0], b[0], u) + Math.sin(u * 30) * 2.4 * s, py = lerp(a[1], b[1], u) + Math.sin(u * PI) * 16 * s; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } }
/* el auricular en la mano de un personaje (sobre su sprite, a la altura de la cara) */
function auricularManoPQ(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .52, hy = C.y + C.h * c * .42; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(20,20,24)'; ctx.beginPath(); ctx.roundRect(hx - 1.1 * c, hy - 3.6 * c, 2.2 * c, 7.2 * c, 1.1 * c); ctx.fill(); ctx.fillRect(hx - 2 * c, hy - 4.4 * c, 4 * c, 2.2 * c); ctx.fillRect(hx - 2 * c, hy + 2.2 * c, 4 * c, 2.2 * c); ctx.restore(); T0(); return [hx, hy]; }
/* el enchufe de la pared con su etiqueta (txt) y el piloto (col) */
function enchufePQ(x, y, z, txt, col = 'rgb(96,246,128)', on = 1) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(236,232,220)'; ctx.fillRect(p[0] - 14 * s, p[1] - 10 * s, 28 * s, 20 * s); ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.arc(p[0] - 5 * s, p[1] - 1 * s, 2.2 * s, 0, TAU); ctx.arc(p[0] + 5 * s, p[1] - 1 * s, 2.2 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = on ? col : 'rgb(80,80,86)'; ctx.fillRect(p[0] - 3 * s, p[1] + 4 * s, 6 * s, 3 * s); if (on) LGT(p[0], p[1] + 5 * s, 40 * s, col.slice(4, -1), .35);
  ctx.fillStyle = 'rgb(30,30,36)'; ctx.font = `700 ${Math.max(3, 7 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1] - 14 * s); }
/* la lluvia en pantalla (copiada de la noche de «¡Protesto!», con su nombre propio) */
function lluviaPQ(t, k = 1) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(200,214,240,${.28 * k})`; ctx.lineWidth = Math.max(1, H / 900); for (let i = 0; i < 90; i++) { const x = ((hsh(i, 1) * W + t * 40) % W), y = ((hsh(i, 2) * H + t * 900 * (.8 + hsh(i, 3) * .4)) % H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 18 * H / 1000); ctx.stroke(); } ctx.restore(); T0(); }
/* las gotas que caen de un pato empapado (sobre el sprite) */
function empapadoPQ(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 4; i++) { const u = (t * (.9 + hsh(i, 1) * .5) + hsh(i, 2)) % 1, gx = C.x + (hsh(i, 3) - .5) * C.w * c * 1.1, gy = C.y + C.h * c * (.3 + u * .9); ctx.fillStyle = `rgba(170,210,255,${.9 * (1 - u)})`; ctx.fillRect(gx, gy, 1.4 * c, 2.6 * c); } ctx.restore(); T0(); }
/* el paraguas verde de A.L.M.A. (el que se secaba en el bidón), abierto, para Rosa */
function paraguasVerdePQ(t, x, z, k = 1, o = {}) { const s = PS(z) * k, p = PJ(x, -70 * k, z); ctx.fillStyle = 'rgb(44,96,70)'; ctx.beginPath(); ctx.moveTo(p[0] - 58 * s, p[1] + 20 * s); ctx.quadraticCurveTo(p[0], p[1] - 38 * s, p[0] + 58 * s, p[1] + 20 * s); for (let i = 4; i >= 0; i--) { const xx = p[0] - 58 * s + i * 29 * s; ctx.quadraticCurveTo(xx + 14 * s, p[1] + 12 * s, xx, p[1] + 20 * s); } ctx.fill();
  ctx.strokeStyle = 'rgb(60,40,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 10 * s); ctx.lineTo(p[0], p[1] + 70 * s); ctx.quadraticCurveTo(p[0], p[1] + 78 * s, p[0] + 8 * s, p[1] + 76 * s); ctx.stroke();
  if (o.gotea) for (let i = 0; i < 3; i++) { const u = (t * .8 + i / 3) % 1, q = PJ(x - 50 + i * 50, -70 * k + 20 + u * 50 * k, z); ctx.fillStyle = `rgba(170,210,255,${.8 * (1 - u)})`; ctx.fillRect(q[0], q[1], 1.6 * s, 3 * s); } }
/* la nota de Rejilla, en el mundo (una tarjeta blanca con el sello de la Junta) */
function notaPQ(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.06); ctx.fillStyle = 'rgb(246,244,238)'; ctx.fillRect(-14 * s, -9 * s, 28 * s, 18 * s); ctx.fillStyle = 'rgba(60,60,70,.7)'; for (let i = 0; i < 3; i++) ctx.fillRect(-10 * s, -5 * s + i * 4 * s, 16 * s, 1.2 * s); ctx.strokeStyle = 'rgb(150,120,60)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.arc(8 * s, 4 * s, 3.5 * s, 0, TAU); ctx.stroke(); ctx.restore(); }
/* el inserto de la nota: UN COCHE EN EL PUENTE · A LAS DOCE · VUELVE A SER NECESARIA · J·S */
function notaInsertoPQ(t, a) { if (a < .01) return; const k = insK(), w = 820 * k, h = 520 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(28,30,44)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2); ctx.rotate(-.03);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.fillStyle = 'rgb(246,244,238)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(40,40,50)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillText('SINERGIA S.A. · COMUNICACIÓN INTERNA', 0, -h / 2 + 40 * k);
  ctx.font = `${64 * k}px "Bebas Neue", sans-serif`; ctx.fillText('UN COCHE EN EL PUENTE', 0, -h / 2 + 140 * k); ctx.fillText('A LAS DOCE', 0, -h / 2 + 220 * k);
  ctx.font = `italic ${36 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(70,60,60)'; ctx.fillText('Vuelve a ser necesaria.', 0, -h / 2 + 320 * k);
  ctx.strokeStyle = 'rgb(150,120,60)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(w / 2 - 110 * k, h / 2 - 90 * k, 46 * k, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgb(130,104,52)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('J · S', w / 2 - 110 * k, h / 2 - 90 * k);
  ctx.restore(); T0(); }
/* el inserto de la etiqueta colgada de la centralita: JUBILADA · SUSTITUIDA POR LA NUBE */
function etiquetaInsertoPQ(t, a) { if (a < .01) return; const k = insK(), w = 620 * k, h = 360 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(22,22,30)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2 + 20 * k); ctx.rotate(.05);
  ctx.strokeStyle = 'rgb(180,180,190)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(-w / 2 + 40 * k, -h / 2); ctx.lineTo(-w / 2 - 60 * k, -h / 2 - 160 * k); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 14 * k, w, h); ctx.fillStyle = 'rgb(226,214,180)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(140,120,80)'; ctx.beginPath(); ctx.arc(-w / 2 + 40 * k, -h / 2 + 36 * k, 10 * k, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(40,36,34)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${22 * k}px "Space Mono", monospace`; ctx.fillText('SINERGIA S.A. · ACTIVO Nº 20-0001', 0, -h / 2 + 50 * k);
  ctx.font = `${74 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(170,40,40)'; ctx.fillText('JUBILADA', 0, -h / 2 + 140 * k); ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(40,36,34)'; ctx.fillText('SUSTITUIDA POR LA NUBE', 0, -h / 2 + 215 * k);
  ctx.font = `italic ${24 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(90,80,70)'; ctx.fillText('Cuarenta años de servicio. Sin llamadas recibidas.', 0, -h / 2 + 290 * k);
  ctx.restore(); T0(); }
/* la tarjeta de Fermín, en el mundo: HOLA LINA, escrita a mano y con el borde arrugado */
function tarjetaFerminPQ(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.1); ctx.fillStyle = 'rgb(250,246,232)'; ctx.fillRect(-18 * s, -12 * s, 36 * s, 24 * s); ctx.fillStyle = 'rgb(60,60,120)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HOLA LINA', 0, -3 * s); ctx.font = `${Math.max(2, 5 * s)}px "Caveat", cursive`; ctx.fillText('¿un café?', 0, 6 * s); ctx.restore(); }
/* un cordón rojo de centralita entre dos puntos del mundo (con su comba) */
function cordonPQ(a, b, sag = 40, col = 'rgb(200,50,60)', w = 3) { const N = 20, pts = []; for (let i = 0; i <= N; i++) { const u = i / N; pts.push(PJ(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * PI) * sag, lerp(a[2], b[2], u))); } ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, w * PS((a[2] + b[2]) / 2)); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= N; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
/* las caras de Teo y Valeria asomadas a los ojos de buey de la puerta de la cocina (en la sala de Brasa y Bruma) */
function ojoBueyPQ(id, f, xc, y, z, r = 14) { const c = PJ(xc, y, z), s = PS(z), face = elencoFace(id, f), cell = Math.max(1, Math.round(r * 2 * s / face.width)); ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], (r - 1) * s, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgb(236,226,214)'; ctx.fill(); ctx.imageSmoothingEnabled = false; ctx.drawImage(face, Math.round(c[0] - face.width * cell / 2), Math.round(c[1] - face.height * cell / 2), face.width * cell, face.height * cell); ctx.restore(); }
