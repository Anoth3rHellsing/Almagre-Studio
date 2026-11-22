/* =====================================================================
   PANORAMA PARA MORDISQUEAR · DEMASIADO PELO, LOS TÍTULOS y LAS DIEZ (agente D)
   scenePrologoMQ (MQPRO): Ciudad Rejilla, martes 16, las seis y media: llueve. La parada del siete (paradaMT, en gris). Blas le da a Alba la
     fuente vacía y el avión; «Pregunta cuatrocientas cuarenta y tres»… y ve, en la marquesina, un conejo de melena con una maleta, empapado y EN
     COLOR (lo único vivo de la ciudad). La megafonía da el parte (exceso de pelo; la funda no cierra) y sale la ficha (fichaPantMQ). El narrador,
     sobre él de cerca: «Llovía. En Rejilla siempre llueve…». «¿Adónde va?» «Adonde salen los casos.» Alba sube al siete y él detrás, con la
     maleta. «...Almagre. Va a Almagre.» El siete se va; Blas, bajo la lluvia.
   sceneTitulosMQ (MQTTL, 10 s): negro, lluvia fina en un cristal y, detrás, un neón rojo de letras de mano que se enciende letra a letra:
     PANORAMA PARA / MORDISQUEAR; encima, pequeño, «Ramiro Lagos en». Cada letra, con SON_MQ.MQTTL.neon; el golpe, con .golpe.
   sceneDiezMQ (MQDIEZ): Almagre, martes a las diez: sol y color (el final de «Sin tiempo para marchitarse»): Ramiro sentado en el banco de la
     parada con la maceta del esqueje entero a su lado y la regadera en el suelo. Del siete baja el último el conejo, con su maleta; mira el local
     vacío («SE TRASPASA»); se sienta en la otra punta del banco; mira la planta («Tierna.»); y mientras Ramiro mira el reloj de la torre, en el
     mismo plano y detrás de él, el primer mordisco (crunch): una hoja menos. «...»
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MQ, de 65_musica.js, leídos al dibujar) y, si no está, las mismas
   cuentas desde las marcas. Lo de otros módulos (tequilaMQ, ramiroMQ, plazaMQ, localMQ, macetaMQ, maletaMQ, fichaPantMQ) se llama con guarda y
   tiene aquí una reserva sencilla. Las ayudas comunes empiezan por «pro»; las de los títulos, por «tit»; las de las diez, por «diez».
   EL COLOR EN REJILLA: paradaMT pinta los items, aplica el gris y repinta en color lo que le da la escena en `color(put_)` (pinta en el acto, por
   delante de todo lo gris). Tequila y su maleta se pintan ahí, recortando las cajas de quien, gris, le queda delante (proSinMQ).
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de la tabla de la música, SON_MQ[escena][clave], o el de reserva */
const proSonMQ = (esc, k, def) => { const Z = typeof SON_MQ !== 'undefined' && SON_MQ ? SON_MQ : null, E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const proR2MQ = v => Math.round(v * 100) / 100;
const proListaMQ = v => Array.isArray(v) ? v : [v];
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i }; y su cámara, con un empuje lento hasta el corte siguiente */
function proCorteMQ(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
function proCamMQ(t, P, C) { const c = C[P.n], k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir } (suave entre cada dos puntos) */
function proRutaMQ(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2], (b[3] ?? 0) - (a[3] ?? 0));
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0 }; }
/* repinta f() recortando las cajas (en el mundo: [x0, x1, y0, y1, z], y = altura) de quien, gris, le queda delante a la profundidad z */
function proSinMQ(cajas, z, f) { const L = (cajas || []).filter(c => c && c[4] < z - .5 && c[4] - CAM.z >= 15);
  ctx.save(); if (L.length) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, H);
    for (const [x0, x1, y0, y1, zz] of L) { const a = toPx(PJ(x0, -y1, zz)), b = toPx(PJ(x1, -y0, zz)); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    ctx.clip('evenodd'); T0(); }
  try { f(); } finally { ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
/* algo en el mundo dibujado en centímetros (g ya escalado; +y hacia abajo): el origen en (x, altura y, z) */
function proEnMQ(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }

/* =====================================================================
   TEQUILA, RAMIRO, LA MALETA, LA MACETA y LA FICHA (lo suyo, de A y H, o la reserva)
   ===================================================================== */
/* TEQUILA: tequilaMQ (10_tequila.js) o, de reserva, una bola de pelo crema y canela con melena y las orejas cortas, grises. Sin flip mira a la
   izquierda. o: y, flip, anda (salta: 0…1 del salto en curso, o 1 = saltando), sentado, mordisquea 0…1, mastica, orejas −1…1, mojado 0…1, a, zs */
function proTequilaMQ(put_, t, f, x, z, o = {}) { if (typeof tequilaMQ === 'function') return tequilaMQ(put_, t, f, x, z, o);
  const y = o.y ?? 0, dir = o.flip ? 1 : -1, salto = o.anda ? Math.abs(Math.sin(t * 9.5 + x * .02)) : 0, yy = y + salto * 7, F = f || {};
  const R = { x, y, boca: [x + dir * 19, y + 19, z], pata: [x + dir * 8, y + 1, z], cabeza: [x + dir * 10, y + 23, z], oreja: [x + dir * 9, y + 33, z], maleta: null };
  /* la maleta: arrastrada (en el suelo, delante de la cara) o en la boca */
  if (o.maleta === 'arrastra') R.maleta = [x + dir * 34, y, z - .5]; else if (o.maleta) R.maleta = [x + dir * 20, yy + 2, z - .5];
  if (R.maleta) put_(R.maleta[2], () => proMaletaMQ(R.maleta[0], R.maleta[1], R.maleta[2], { ...(o.maletaO || {}), k: o.maleta === 'arrastra' ? 1 : .55, rot: o.maleta === 'arrastra' ? .12 * dir : 0, a: o.a }));
  put_(o.zs ?? z, () => proConejoMQ(t, F, x, yy, z, { ...o, estira: o.anda ? Math.sin(t * 9.5 + x * .02) : 0, sombraY: y }));
  return R; }
/* dónde quedan las cosas de Tequila (la boca, la maleta…) sin pintar nada ni marcar su sitio para las cajas de diálogo */
function proDondeTeqMQ(t, x, z, o = {}) { const R = proTequilaMQ(() => {}, t, {}, x, z, { ...o, noMark: true }) || {}; if (!R.maleta && o.maleta === 'arrastra') R.maleta = [x + (o.flip ? 34 : -34), o.y ?? 0, z - .5]; return R; }
const PRO_COL_MQ = { crema: [240, 224, 192], canela: [198, 148, 94], melena: [250, 243, 226], humo: [92, 86, 86], ojo: [26, 20, 20] };
function proConejoMQ(t, f, x, y, z, o) { const C = PRO_COL_MQ, mo = clamp(o.mojado ?? 0), oscuro = 1 - .22 * mo, c = (q, d = 0) => `rgb(${Math.round(q[0] * oscuro + d)},${Math.round(q[1] * oscuro + d)},${Math.round(q[2] * oscuro + d)})`;
  const habla = F => F.talk ?? (typeof hablaTP === 'function' ? hablaTP('tequila', t) : false), mu = clamp(o.mordisquea ?? 0), ore = clamp(o.orejas ?? 0, -1, 1), est = o.estira ?? 0;
  /* la sombra, en el suelo (aunque salte) */
  proEnMQ(x, o.sombraY ?? y, z, { k: o.k, a: (o.a ?? 1) * .9 }, g => { g.fillStyle = 'rgba(20,16,14,.3)'; g.beginPath(); g.ellipse(2, 0, 21, 3.6, 0, 0, TAU); g.fill(); });
  proEnMQ(x, y, z, { k: o.k, a: o.a, flip: o.flip }, g => {
    g.scale(1 + .1 * est, 1 - .08 * est);
    /* la cola: un pompón */ g.fillStyle = c(C.melena); g.beginPath(); g.arc(19, -9, 4.6, 0, TAU); g.fill();
    /* el cuerpo: una hogaza, canela por arriba y crema por abajo */
    const gc = g.createLinearGradient(0, -26, 0, 0); gc.addColorStop(0, c(C.canela)); gc.addColorStop(.55, c(C.crema, -6)); gc.addColorStop(1, c(C.crema, -18)); g.fillStyle = gc;
    g.beginPath(); g.ellipse(4, -12.5, 18, 12.5, 0, 0, TAU); g.fill();
    /* el pelo largo del lomo: mechones */ g.strokeStyle = c(C.canela, 22); g.lineWidth = 1.1;
    for (let i = 0; i < 9; i++) { const a0 = -2.6 + i * .28, px = 4 + Math.cos(a0) * 17, py = -12.5 + Math.sin(a0) * 12; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 2.5, py + 3 + mo * 2, px + 1.5 + hsh(i, 3) * 2, py + 6 + mo * 4); g.stroke(); }
    /* las patas delanteras, casi tapadas */ g.fillStyle = c(C.crema, -10); g.beginPath(); g.ellipse(-9, -1.6, 3.4, 2, 0, 0, TAU); g.ellipse(-3, -1.3, 3.2, 1.9, 0, 0, TAU); g.fill();
    /* la melena: una corona de mechones alrededor de la cara (mojada: aplastada y colgando) */
    const hx = -10, hy = -22, R0 = 12.5 - 3 * mo;
    for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, r = R0 + hsh(i, 5) * 2.4, cae = mo * (Math.sin(a) > -.2 ? 4 : 1.5), px = hx + Math.cos(a) * r, py = hy + Math.sin(a) * r * .95 + cae;
      g.fillStyle = i % 3 ? c(C.melena) : c(C.crema, 4); g.beginPath(); g.ellipse(px, py, 4.6 - mo * 1.2 + hsh(i, 6), 4.2 + mo * 1.5, a, 0, TAU); g.fill(); }
    if (mo > .05) { g.strokeStyle = c(C.melena, -14); g.lineWidth = .9; for (let i = 0; i < 10; i++) { const px = hx - 11 + i * 2.4; g.beginPath(); g.moveTo(px, hy + 4); g.lineTo(px + (hsh(i, 8) - .5) * 2, hy + 9 + mo * 6 + hsh(i, 9) * 3); g.stroke(); } }
    /* las orejas: cortas, ahumadas, pegadas a la cabeza */
    for (const [ox, rr] of [[-14, -.35], [-7, .2]]) { g.save(); g.translate(ox, hy - 9 + (ore < 0 ? -ore * 2 : 0)); g.rotate(rr + (ore < 0 ? ore * .9 * Math.sign(rr || 1) : -ore * .15)); g.fillStyle = c(C.humo); g.beginPath(); g.ellipse(0, -3, 2.6, 5 + ore * .8, 0, 0, TAU); g.fill(); g.fillStyle = c([132, 112, 108]); g.beginPath(); g.ellipse(.3, -2.6, 1.2, 3.2, 0, 0, TAU); g.fill(); g.restore(); }
    /* la cara */ g.fillStyle = c(C.crema, 6); g.beginPath(); g.ellipse(hx - 1.5, hy + .5, 7.2, 6.8, 0, 0, TAU); g.fill();
    /* el hocico ahumado; las mejillas (mordisquea: se hinchan y tiemblan) */
    const tiem = mu > 0 ? Math.sin(t * 46) * .5 * mu : 0, hin = mu * 1.2 + (o.mastica ? .8 * Math.abs(Math.sin(t * 9)) : 0);
    g.fillStyle = c(C.crema, 10); g.beginPath(); g.ellipse(hx - 4.5, hy + 4.2, 3.4 + hin, 2.6 + hin * .6, 0, 0, TAU); g.fill();
    g.fillStyle = c(C.humo, 18); g.beginPath(); g.ellipse(hx - 8 + tiem, hy + 2.4, 3.6, 3, 0, 0, TAU); g.fill();
    g.fillStyle = c([60, 44, 46]); g.beginPath(); g.ellipse(hx - 11 + tiem, hy + 1.4, 1.1, .8, 0, 0, TAU); g.fill();
    const boca = habla(f) && Math.floor(t * 8) % 2 === 0 ? 1.1 : mu > 0 ? .5 + .5 * Math.abs(Math.sin(t * 23)) : 0;
    if (boca > 0) { g.fillStyle = 'rgb(60,30,34)'; g.beginPath(); g.ellipse(hx - 9.6 + tiem, hy + 5.2, 1.2, .5 + boca * .7, 0, 0, TAU); g.fill(); }
    /* el ojo: oscuro, medio tapado por el flequillo */
    const ojo = f.wide ? 1.9 : 1.55, blink = f.blink ?? (typeof blinkAt === 'function' ? blinkAt(t, 9) : false);
    if (blink) { g.strokeStyle = c(C.ojo); g.lineWidth = .8; g.beginPath(); g.moveTo(hx - 6.4, hy - 1.6); g.lineTo(hx - 3, hy - 1.6); g.stroke(); }
    else { g.fillStyle = c(C.ojo); g.beginPath(); g.arc(hx - 4.8, hy - 1.6, ojo, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(hx - 5.4, hy - 2.3, .5, 0, TAU); g.fill(); }
    if (f.blush) { g.fillStyle = 'rgba(236,120,128,.55)'; g.beginPath(); g.ellipse(hx - 3, hy + 3, 2.4, 1.3, 0, 0, TAU); g.fill(); }
    /* el flequillo, por encima del ojo (triste: más bajo) */
    const fl = f.sad ? 1.2 : f.wide ? -.8 : 0; g.fillStyle = c(C.melena); g.beginPath(); g.ellipse(hx - 3, hy - 5.4 + fl + mo * 1.2, 6, 3.2 + mo, -.15, 0, TAU); g.fill();
    g.strokeStyle = c(C.melena, -18); g.lineWidth = .6; g.beginPath(); for (let i = 0; i < 5; i++) { g.moveTo(hx - 7 + i * 2, hy - 5 + fl); g.lineTo(hx - 7.4 + i * 2, hy - 2.4 + fl + mo * 1.6); } g.stroke(); });
  /* mojado: gotas que le caen del pelo al suelo */
  if (mo > .05) { const s = PS(z) * U * (o.k ?? 1); if (s * 40 > 6) for (let i = 0; i < 6; i++) { const per = .7 + hsh(i, 41) * .6, u = ((t / per + hsh(i, 42)) % 1); if (hsh(i, 43) > mo) continue;
    const gx = x + (o.flip ? 1 : -1) * (-14 + i * 6), gy = (y + 4 + hsh(i, 44) * 6) * (1 - u * u), p = toPx(PJ(gx, -gy, z - .5));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(206,224,248,${.85 * (1 - u * .4)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], Math.max(1, .45 * s), Math.max(1.4, .9 * s), 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); } } }
/* RAMIRO: ramiroMQ (10_tequila.js) o ramiroCV; `banco`: sentado en el banco (y 34) */
function proRamiroMQ(put_, t, x, z, o = {}) { if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, o);
  const { banco, duerme, guardia, escondido, taburete, come, vaso, ...r } = o; if (typeof ramiroCV !== 'function') return null;
  return ramiroCV(put_, t, x, z, banco ? { sentado: 1, y: 34, ...r } : r); }
/* LA MALETA de Tequila: maletaMQ (25_cosas.js) o, de reserva, una maleta pequeña de cuero gastado con correas. (x, y, z): el centro de la base */
function proMaletaMQ(x, y, z, o = {}) { if (typeof maletaMQ === 'function') return maletaMQ(x, y, z, o);
  const mo = clamp(o.mojado ?? 0);
  proEnMQ(x, y, z, { k: o.k, a: o.a, flip: o.flip }, g => {
    g.fillStyle = 'rgba(20,16,14,.3)'; g.beginPath(); g.ellipse(0, 0, 17, 2.8, 0, 0, TAU); g.fill();
    if (o.rot) { g.translate(-14, 0); g.rotate(o.rot); g.translate(14, 0); }
    g.fillStyle = `rgb(${120 - mo * 20},${76 - mo * 14},${44 - mo * 8})`; g.beginPath(); g.roundRect(-14, -21, 28, 21, 2.4); g.fill();
    g.strokeStyle = 'rgb(70,42,24)'; g.lineWidth = .8; g.stroke();
    g.fillStyle = 'rgb(150,104,62)'; g.fillRect(-8.5, -21, 2.6, 21); g.fillRect(6, -21, 2.6, 21);
    g.fillStyle = 'rgb(196,166,96)'; for (const [cx, cy] of [[-14, -21], [11.6, -21], [-14, -2.4], [11.6, -2.4]]) g.fillRect(cx, cy, 2.4, 2.4); g.fillRect(-8.2, -12, 2, 2); g.fillRect(6.3, -12, 2, 2);
    g.strokeStyle = 'rgb(66,40,24)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-4.5, -21); g.quadraticCurveTo(0, -27, 4.5, -21); g.stroke();
    g.fillStyle = 'rgb(232,226,206)'; g.fillRect(-4, -16, 8, 5); g.fillStyle = 'rgb(150,140,128)'; g.fillRect(-3, -14.8, 6, .7); g.fillRect(-3, -13.2, 4, .7);
    if (mo > .05) { g.strokeStyle = `rgba(230,240,255,${.5 * mo})`; g.lineWidth = .7; g.beginPath(); g.moveTo(-12, -19); g.lineTo(-12, -4); g.stroke(); } }); }
/* LA MACETA del esqueje: macetaMQ (25_cosas.js; hojas 0…1, mordisco: t0) o macetaMT con una hoja de más que se va de un mordisco */
function proMacetaMQ(x, y, z, o = {}) { if (typeof macetaMQ === 'function') return macetaMQ(x, y, z, o);
  const R = typeof macetaMT === 'function' ? macetaMT(x, y, z, { brote: .3 }) : null, top = R && R.brote ? R.brote : [x, y + 22, z], t = o.t ?? T_TP, t0 = o.mordisco;
  const sigue = t0 != null ? t < t0 : (o.hojas ?? 1) >= .95;
  proEnMQ(top[0], top[1] - 4, z - .3, { k: o.k }, g => { if (sigue) { g.fillStyle = 'rgb(92,164,84)'; g.beginPath(); g.ellipse(3.2, -1.4, 3.6, 1.6, -.5, 0, TAU); g.fill(); g.strokeStyle = 'rgb(60,120,60)'; g.lineWidth = .4; g.beginPath(); g.moveTo(0, 0); g.lineTo(5.8, -2.8); g.stroke(); }
    else if (t0 != null && t >= t0 && t < t0 + 1.2) { const e = (t - t0) / 1.2; g.fillStyle = `rgba(92,164,84,${1 - e})`; for (let i = 0; i < 6; i++) { const ux = 3 + (hsh(i, 51) - .5) * 6 + e * (hsh(i, 52) - .5) * 6, uy = -1 + e * e * 26 * (.6 + hsh(i, 53) * .4); g.fillRect(ux, uy, .9, .9); } } });
  return R; }
/* LA FICHA de Rejilla (fichaPantMQ, 25_cosas.js) o, de reserva, una ficha plastificada con el pelo saliéndose por los cuatro lados */
function proFichaMQ(t, o) { if (typeof fichaPantMQ === 'function') return fichaPantMQ(t, o);
  if (o.velo && typeof cosVeloMT === 'function') cosVeloMT(o.velo * clamp(o.a ?? 1));
  if (typeof proPapelMT !== 'function') return;
  proPapelMT({ x: o.x ?? .5, y: o.y ?? .5, w: 780 * (o.k ?? 1), h: 520 * (o.k ?? 1), rot: -.025, a: o.a, color: 'rgb(226,227,230)' }, (g, w, h, k) => {
    /* el pelo, saliéndose por los cuatro lados (lo único con color) */
    g.strokeStyle = 'rgb(244,232,206)'; g.lineWidth = 3 * k; g.lineCap = 'round';
    for (let i = 0; i < 44; i++) { const lado = i % 4, u = hsh(i, 61), L = (18 + hsh(i, 62) * 34) * k, cu = (hsh(i, 63) - .5) * 30 * k; let x0, y0, dx, dy;
      if (lado === 0) { x0 = u * w; y0 = 0; dx = 0; dy = -1; } else if (lado === 1) { x0 = w; y0 = u * h; dx = 1; dy = 0; } else if (lado === 2) { x0 = u * w; y0 = h; dx = 0; dy = 1; } else { x0 = 0; y0 = u * h; dx = -1; dy = 0; }
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + dx * L * .5 + dy * cu, y0 + dy * L * .5 + dx * cu, x0 + dx * L + dy * cu * .4, y0 + dy * L + dx * cu * .4); g.stroke(); }
    g.fillStyle = 'rgb(60,62,70)'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `${26 * k}px "Space Mono", monospace`; g.fillText('CIUDAD REJILLA · REGISTRO', 44 * k, 64 * k);
    g.fillStyle = 'rgb(150,40,46)'; g.font = `${88 * k}px "Bebas Neue", sans-serif`; g.fillText('EXPULSIÓN', 44 * k, 170 * k);
    g.fillStyle = 'rgb(60,62,70)'; g.font = `${30 * k}px "Space Mono", monospace`; g.fillText('Motivo: exceso de pelo', 44 * k, 260 * k); g.fillText('Observaciones: la funda', 44 * k, 330 * k); g.fillText('no cierra', 44 * k, 372 * k);
    g.save(); g.translate(w - 170 * k, h - 110 * k); g.rotate(-.18); g.strokeStyle = 'rgba(150,40,46,.85)'; g.lineWidth = 6 * k; g.strokeRect(-120 * k, -40 * k, 240 * k, 80 * k); g.fillStyle = 'rgba(150,40,46,.85)'; g.font = `${52 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText('NO CIERRA', 0, 18 * k); g.restore(); }); }

/* =====================================================================
   DEMASIADO PELO · la parada de Rejilla, martes a las seis y media, lloviendo
   Planos: la parada (el siete con la puerta abierta; Blas y Alba en la puerta; en la marquesina, una mancha de color) · Blas y Alba: la fuente
   y el avión; «Pregunta 443» · EL CONEJO, en la marquesina, empapado, con su maleta · Blas y él: «¿Eso qué es?» · el conejo (Blas se le acerca)
   con la megafonía; LA FICHA · el conejo DE CERCA: el narrador · Blas y el conejo: «¿Adónde va?» «Adonde salen los casos.» · la puerta: Alba
   sube y él detrás, con la maleta · ALBA en la puerta: «...Almagre. Va a Almagre.» · la calle: el siete se va; Blas, bajo la lluvia.
   ===================================================================== */
/* Sitios (la parada: MTV.PARADA y REJ_MT.BUS: el siete con la puerta en x 1680, z 820; el escalón a 44). TEQ: el conejo, bajo la marquesina
   (delante del banco del cristal, que es un dibujo plano en z 620), mirando a la derecha; su maleta, a su izquierda, donde la deja tequilaMQ al
   arrastrarla; BLAS y ALBA: en la puerta (Blas a su izquierda, mirando a la derecha; Alba a la derecha, mirando a la izquierda; Blas, a la derecha
   del poste de la marquesina, que si no le tapa); BLAS2: adonde va Blas con el parte (junto al conejo, un poco más lejos que él); ALBA_ESC /
   TEQ_ESC: dónde suben al escalón (dx respecto a la puerta: Alba a la derecha; el conejo, a la izquierda, mirando atrás); FICHA: el inserto */
const PRO_MQ = { TEQ: [1420, 596], BLAS: [1642, 752], ALBA: [1736, 748], BLAS2: [1522, 616], ALBA_ESC: 22, TEQ_ESC: -24, MOJADO: 1, FICHA: { x: .5, y: .48, k: .82, velo: .55 } };
let PRO_T_MQ = null;
function proTiemposMQ() { if (PRO_T_MQ) return PRO_T_MQ; const S = MQPRO, r2 = proR2MQ, G = (k, d) => proSonMQ('MQPRO', k, d), sube = G('sube', r2(S.sube + 1.75)), busSale = G('busSale', r2(S.sale + .9));
  const arr = proListaMQ(G('arrastra', [r2(S.casosE + .2), r2(sube - .5)])), funda = G('funda', r2(S.funda + .2));
  return PRO_T_MQ = { avion: r2(S.algomas + 1.55), gira: r2(S.conejo + .1), funda, fundaIn: r2(Math.min(S.funda - .05, funda - .3)), sello: G('sello', r2(S.funda + 1.4)), anda0: r2(S.parte + .25), anda1: r2(S.parte + 3.1),
    arr0: arr[0], arr1: arr[1] ?? r2(sube - .5), sube, alba0: r2(S.sube + .05), busPuerta: G('busPuerta', r2(busSale - .5)), busSale }; }
function scenePrologoMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQPRO, T = proTiemposMQ(), Q = PRO_MQ, B = typeof REJ_MT !== 'undefined' ? REJ_MT.BUS : { z: 820, puerta: 1680 };
  const px = B.puerta, bz = B.z, [tx0, tz0] = Q.TEQ, [bx0, bz0] = Q.BLAS, [ax0, az0] = Q.ALBA;
  /* ----- el siete: parado con la puerta abierta; la cierra y se va ----- */
  const cierra = sm(seg(t, T.busPuerta - .05, T.busPuerta + .4)), sale = seg(t, T.busSale, T.busSale + 3.6), puerta = 1 - cierra;
  /* ----- Blas: en la puerta con Alba; se vuelve al ver al conejo; con el parte, va hacia él; lo ve irse ----- */
  const RB = proRutaMQ(t, [[T.anda0, bx0, bz0], [T.anda1, Q.BLAS2[0], Q.BLAS2[1]]]), conAvion = t < T.avion;
  const flipB = t < T.gira ? true : t >= T.arr0 + .3 ? true : false;
  const fB = { wide: (t >= S.conejo && t < S.esoE + .3) || (t >= S.almagre && t < S.END), sad: t >= S.sale + 1.2 };
  /* ----- Alba: con la fuente; el avión desde que se lo da; sube al escalón y se queda en la puerta hasta su frase; entra antes de que cierre ----- */
  const RA = t < T.alba0 ? { x: ax0, z: az0, y: 0, mueve: false } : proRutaMQ(t, [[T.alba0, ax0, az0, 0], [T.alba0 + .45, px + Q.ALBA_ESC + 6, bz - 40, 0], [T.alba0 + .85, px + Q.ALBA_ESC, bz - 3, 44]]);
  const aA = 1 - seg(t, T.busPuerta - .55, T.busPuerta - .2), fA = { wide: (t >= S.conejo && t < S.esoE + .5) || (t >= S.almagre - .1 && t < S.almagreE), happy: t < S.algomasE };
  /* ----- el conejo: bajo la marquesina, mirando a Blas; se da la vuelta y arrastra la maleta hasta la puerta, andando hacia atrás; sube al
     escalón con la maleta en la boca (los dos golpes de la maleta) y entra ----- */
  const ruta = [[T.arr0, tx0, tz0, 0], [T.arr1, px + Q.TEQ_ESC - 6, bz - 60, 0], [T.sube - .35, px + Q.TEQ_ESC - 6, bz - 60, 0], [T.sube, px + Q.TEQ_ESC, bz - 4, 44]];
  const RT = proRutaMQ(t, ruta), aT = 1 - seg(t, T.sube + .3, T.sube + .6), sube = t >= T.sube - .35, arrastra = t >= T.arr0 - .25 && !sube, flipT = !(arrastra || sube);
  const zT = RT.y > 1 ? bz - 4 : RT.z, mal = sube ? { maleta: 'boca' } : arrastra ? { maleta: 'arrastra' } : {};
  const fT = { sad: (t >= S.demasiado && t < S.demasiadoE + .3), ...((t >= S.llovia - .1 && t < S.demasiadoE + .1) ? { talk: false } : {}) };   /* el narrador no mueve la boca */
  const orejas = t >= S.parte && t < S.motivoE + .4 ? -.6 : t >= S.demasiado && t < S.demasiadoE ? -.4 : 0;
  /* la maleta quieta, a su izquierda, justo donde la coge al arrastrarla */
  const M0 = proDondeTeqMQ(T.arr0, tx0, tz0, { flip: false, maleta: 'arrastra', sentado: true });
  /* ----- los planos ----- */
  const C = { gen: cEnc(1520, 700, 1.25, -150, 10, 60, -150), puerta: cEncXCB(1688, 750, 5.2, -36, 70, 1688, 330, -70),
    conejo: cEncXCB(tx0 - 14, tz0, 7.0, -24, 90, tx0 - 14, 260, -50), eso: cEncXCB(1560, 690, 2.9, -46, 70, 1600, 200, -100),
    tq: cEncXCB(1460, tz0, 5.6, -30, 60, 1460, 240, -64), tqC: cEncXCB(tx0 - 12, tz0, 13.5, -22, 130, tx0 - 12, 360, -32),
    dos: cEncXCB(1468, 606, 6.2, -34, 70, 1468, 260, -62), sube: cEncXCB(1570, 740, 3.3, -50, 70, 1570, 300, -90),
    almagre: cEncXCB(px + 4, bz - 3, 6.2, -84, 40, px + 4, 420, -96), sale: cEnc(1580, 700, 1.45, -120, 30, 90, -140) };
  const P = proCorteMQ(t, [[S.A, 'gen', 1.04], [S.algomas - .3, 'puerta', 1.03], [S.conejo + .3, 'conejo', 1.05], [S.eso - .12, 'eso', 1.03], [S.parte - .1, 'tq', 1.05],
    [S.llovia - .12, 'tqC', 1.07], [S.p444 - .14, 'dos', 1.04], [T.arr0 - .2, 'sube', 1.02], [S.almagre + .25, 'almagre', 1.03], [S.sale - .1, 'sale', 1.0]]);
  camSet(proCamMQ(t, P, C)); fill('#000');
  /* ----- lo que se pinta ----- */
  const blas = put_ => { const o = { flip: flipB, anda: RB.mueve ? 1 : 0, ...(conAvion ? { lleva: 'avion', llevaO: { escrito: true } } : {}) };
    if (typeof fueBlasMT === 'function') fueBlasMT(put_, t, fB, RB.x, RB.z, o); else if (typeof blasMT === 'function') blasMT(put_, t, fB, RB.x, RB.z, o); };
  const alba = put_ => { if (aA <= .01) return; const y = RA.y ?? 0, zs = RA.y > 1 ? bz - 3 : RA.z;
    albaMQ(put_, t, { ...fA, ...(RA.mueve && typeof andarTP === 'function' ? andarTP(t, .24) : {}) }, RA.x, RA.z, { flip: true, y, zs, a: aA });
    put_(zs - .2, () => { const y0 = y + 22; if (typeof fuenteMT === 'function') fuenteMT(RA.x - 18, y0, RA.z - 5, { n: 0, pano: 0, k: .7, t, a: aA });
      if (!conAvion && typeof avionMT === 'function') avionMT(RA.x - 30, y0 + 3, RA.z - 5.4, { k: .55, rot: -.1, escrito: true, a: aA }); }); };
  const cajas = [typeof fueCajaBlasMT === 'function' ? fueCajaBlasMT(RB.x, 0, RB.z) : [RB.x - 23, RB.x + 23, 1, 61, RB.z], aA > .5 ? [RA.x - 20, RA.x + 20, RA.y, RA.y + 58, RA.y > 1 ? bz - 3 : RA.z] : null];
  /* el conejo y su maleta. capa: sin ella, en gris con el decorado (su sombra y su sitio en el orden); 'color', repintado encima del gris
     recortando a quien le quede delante (Tequila es lo único vivo de la ciudad) */
  const oT = { flip: flipT, y: RT.y, anda: RT.mueve ? 1 : 0, sentado: !RT.mueve, mojado: Q.MOJADO, orejas, a: aT, ...mal, maletaO: { mojada: Q.MOJADO }, ...(RT.y > 1 ? { zs: bz - 4 } : {}) };
  const conejo = (put_, capa) => { if (t < T.arr0 - .25 && M0.maleta) put_(M0.maleta[2], () => proMaletaMQ(M0.maleta[0], 0, M0.maleta[2], { mojada: Q.MOJADO, mojado: Q.MOJADO, k: .8, capa }));
    if (aT > .01) proTequilaMQ(put_, t, fT, RT.x, zT, capa ? { ...oT, capa } : oT); };
  const conejoColor = () => proSinMQ(cajas, zT, () => conejo((z, f) => f(), 'color'));
  if (typeof paradaMT === 'function') {
    /* (con t < 0, al saltar al principio, los anillos de la lluvia de paradaMT salen con radio negativo: se le da t ≥ 0) */
    paradaMT(Math.max(0, t), { bus: { puerta, sale, luces: 1, dentro: .62, ...(sale > 0 ? { v: 480 } : {}) }, letrero: '7  ALMAGRE', lluvia: 1, items: put_ => { blas(put_); alba(put_); conejo(put_); }, color: () => conejoColor() });
    /* de cerca, la lluvia también cae por delante del conejo (lo de color se pinta encima de la del decorado) */
    if (P.n === 'tqC' || P.n === 'conejo' || P.n === 'dos' || P.n === 'tq') { if (typeof lluviaTN === 'function') lluviaTN(t, .55, { viento: .18, a: .55 }); }
    postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.parada ? TONO_MT.parada : { tone: [214, 220, 244], vig: .55 }); }
  else { if (typeof drawRJ === 'function') drawRJ(t, { night: 1, power: .6, cars: false, walkers: false, wet: .7, rain: 1, bill2: 'no', items: put_ => { blas(put_); alba(put_); conejo(put_); } });
    if (typeof grisMT === 'function') grisMT(.88); conejoColor(); postFx(t, { tone: [214, 220, 244], vig: .55 }); }
  /* ----- la ficha: entra; alguien aprieta la funda (fwip-plaf: el pelo se sale más); el sello ----- */
  { const a = pulsoTP(t, T.fundaIn, S.llovia - .1, .2, .3); if (a > 0) proFichaMQ(t, { t0: T.fundaIn, a, intenta: [T.funda], sello: T.sello, ...Q.FICHA }); }
  /* las cajas de diálogo: la megafonía, arriba; la última frase de Alba, también (desde lejos, en la puerta, saldría abajo y saltaría al cortar) */
  POS.megafonia = H; if (t >= S.almagre - .3) POS.b48 = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .9)); fadeTo('#000', seg(t, S.END - 1.0, S.END - .06)); }

/* =====================================================================
   LOS TÍTULOS · un neón rojo detrás de un cristal con lluvia
   El neón (letras de mano, Caveat) se pinta una vez por letra (el tubo encendido con su halo desenfocado en la carga, y el tubo apagado);
   cada letra se enciende en su instante (SON_MQ.MQTTL.neon) con un parpadeo; la Q tartamudea una vez más; con el golpe, todo el letrero
   sube un punto. Delante, el cristal: gotas quietas (pintadas una vez) que se tiñen de rojo según lo encendido, y regueros que bajan.
   ===================================================================== */
const TIT_MQ = { CAB: 'Ramiro Lagos en', LIN: ['PANORAMA PARA', 'MORDISQUEAR'], PX: 150, PXC: 62, ROJO: [255, 70, 84], BLANCO: [255, 232, 214], Y: [-.02, .17], YC: -.21, TARTAMUDA: 'Q' };
const TIT_C_MQ = {};
/* una letra de neón, en un lienzo: { on, off, w, h, ax, ay } (a 1000 de alto; ax, ay: dónde cae el punto de la letra) */
function titLetraMQ(ch, font, col, M = 46) { const m = mk(8, 8).getContext('2d'); m.font = font; const w = Math.ceil(m.measureText(ch).width) + 2 * M, px = parseFloat(/(\d+)px/.exec(font)[1]), h = Math.ceil(px * 1.35) + 2 * M, ax = M, ay = M + px;
  const pinta = (g, estilo) => { g.font = font; g.textBaseline = 'alphabetic'; g.fillStyle = estilo; g.fillText(ch, ax, ay); };
  const on = mk(w, h), g = on.getContext('2d'), halo = mk(w, h), gh = halo.getContext('2d');
  pinta(gh, `rgb(${col.join(',')})`); g.filter = `blur(${Math.round(px * .13)}px)`; g.globalAlpha = .9; g.drawImage(halo, 0, 0); g.filter = `blur(${Math.round(px * .05)}px)`; g.globalAlpha = 1; g.drawImage(halo, 0, 0); g.filter = 'none';
  pinta(g, `rgb(${col.map(c => Math.min(255, c + 30)).join(',')})`);
  /* el alma del tubo: más blanca por el centro */
  g.globalCompositeOperation = 'source-atop'; const gr = g.createLinearGradient(0, ay - px * .75, 0, ay + px * .1); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.45, 'rgba(255,240,236,.55)'); gr.addColorStop(.6, 'rgba(255,240,236,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
  const off = mk(w, h), go = off.getContext('2d'); pinta(go, `rgba(${Math.round(col[0] * .3)},${Math.round(col[1] * .22)},${Math.round(col[2] * .24)},.9)`);
  go.globalCompositeOperation = 'source-atop'; go.fillStyle = 'rgba(255,255,255,.08)'; go.fillRect(0, ay - px * .5, w, px * .12); go.globalCompositeOperation = 'source-over';
  return { on, off, w, h, ax, ay }; }
/* las letras de los títulos, colocadas (en px de un lienzo de 1000 de alto, respecto al centro de la pantalla) */
function titPintaMQ() { if (TIT_C_MQ.L) return TIT_C_MQ; const Q = TIT_MQ, m = mk(8, 8).getContext('2d'), L = [];
  const linea = (txt, font, px, y, col, cab) => { m.font = font; const tw = m.measureText(txt).width; let x = -tw / 2;
    for (let i = 0; i < txt.length; i++) { const ch = txt[i], w = m.measureText(ch).width; if (ch !== ' ') L.push({ ch, x, y, cab, ...titLetraMQ(ch, font, col) }); x += m.measureText(txt.slice(0, i + 1)).width - m.measureText(txt.slice(0, i)).width; } };
  linea(Q.CAB, `600 ${Q.PXC}px "Caveat", cursive`, Q.PXC, Q.YC * 1000, Q.BLANCO, true);
  Q.LIN.forEach((s, j) => linea(s, `700 ${Q.PX}px "Caveat", cursive`, Q.PX, Q.Y[j] * 1000, Q.ROJO, false));
  /* las gotas quietas del cristal (1800 × 1000) */
  const D = mk(1800, 1000), g = D.getContext('2d'), r = typeof mulberry32 === 'function' ? mulberry32(377) : Math.random;
  for (let i = 0; i < 520; i++) { const x = r() * 1800, y = r() * 1000, rr = .8 + Math.pow(r(), 3) * 5.5; g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x + rr * .2, y + rr * .3, rr, rr * 1.1, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(x, y, rr * .85, rr * .95, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(x + rr * .15, y + rr * .2, rr * .55, rr * .6, 0, 0, TAU); g.fill(); }
  /* las mismas, con el rojo del neón (más claro donde da: el centro de la pantalla) */
  const R = mk(1800, 1000), gr = R.getContext('2d'); gr.drawImage(D, 0, 0); gr.globalCompositeOperation = 'source-atop'; const rg = gr.createRadialGradient(900, 520, 0, 900, 520, 900);
  rg.addColorStop(0, 'rgb(255,150,150)'); rg.addColorStop(.5, 'rgb(220,70,80)'); rg.addColorStop(1, 'rgb(110,30,40)'); gr.fillStyle = rg; gr.fillRect(0, 0, 1800, 1000);
  TIT_C_MQ.L = L; TIT_C_MQ.gotas = D; TIT_C_MQ.gotasR = R; return TIT_C_MQ; }
let TIT_T_MQ = null;
function titTiemposMQ() { if (TIT_T_MQ) return TIT_T_MQ; const S = MQTTL, r2 = proR2MQ, G = (k, d) => proSonMQ('MQTTL', k, d), n = TIT_MQ.LIN.join('').replace(/ /g, '').length;
  const def = Array.from({ length: n }, (_, i) => r2(S.A + 2.1 + i * .2)), son = proListaMQ(G('neon', def)), neon = def.map((d, i) => son[i] ?? (son.length ? r2(son[son.length - 1] + (i - son.length + 1) * .2) : d));
  const golpe = G('golpe', r2(neon[n - 1] + .7));
  return TIT_T_MQ = { zumbido: G('zumbido', r2(S.A + .7)), cab: r2(S.A + 1.0), neon, golpe, tartamudea: G('tartamudea', r2(golpe - .5)) }; }
/* lo encendida que está una letra que se enciende en t0 (parpadea al nacer; la Q, otra vez, antes del golpe) */
function titLuzMQ(t, t0, i, tartamuda, tt) { if (t < t0) return 0; const e = t - t0; let v = e < .24 ? (hsh(Math.floor(e * 34), i + 7) > .42 ? 1 : .12) : 1;
  if (tartamuda && t >= tt - .05 && t < tt + .45) v = hsh(Math.floor(t * 26), 91) > .5 ? 1 : .08; return v; }
function sceneTitulosMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQTTL, Q = TIT_MQ, T = titTiemposMQ(), C = titPintaMQ(), k = H / 1000, cx = W / 2, cy = H / 2;
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(6,5,8)'; ctx.fillRect(0, 0, W, H);
  /* lo encendido: la cabecera, de una vez; las letras, cada una en su instante */
  let n = 0, enc = 0; const vals = C.L.map(L => { if (L.cab) return titLuzMQ(t, T.cab, 3, false, 0) * .9; const v = titLuzMQ(t, T.neon[n], n, L.ch === Q.TARTAMUDA, T.tartamudea); n++; enc += v; return v; });
  const frac = enc / Math.max(1, n), golpe = t >= T.golpe ? 1 + .18 * Math.exp(-(t - T.golpe) * 3) : 1, zum = .96 + .04 * Math.sin(t * 120) * Math.sin(t * 7.3);
  /* la pared, detrás: un resplandor rojo que crece con las letras */
  if (frac > .01) { const r = H * .75, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(120,18,28,${.42 * frac * golpe})`); g.addColorStop(.6, `rgba(60,8,14,${.2 * frac * golpe})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  /* los tubos apagados y, encima, los encendidos */
  ctx.imageSmoothingEnabled = true;
  for (const L of C.L) { const x = cx + (L.x - L.ax) * k, y = cy + (L.y - L.ay) * k; ctx.globalAlpha = 1; ctx.drawImage(L.off, x, y, L.w * k, L.h * k); }
  ctx.globalCompositeOperation = 'lighter';
  C.L.forEach((L, i) => { const v = vals[i] * golpe * zum; if (v <= .01) return; const x = cx + (L.x - L.ax) * k, y = cy + (L.y - L.ay) * k; ctx.globalAlpha = clamp(v); ctx.drawImage(L.on, x, y, L.w * k, L.h * k); if (v > 1) { ctx.globalAlpha = clamp(v - 1); ctx.drawImage(L.on, x, y, L.w * k, L.h * k); } });
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  /* EL CRISTAL: las gotas quietas (teñidas de rojo por lo encendido) y los regueros que bajan */
  { const s = Math.max(W / 1800, H / 1000), gx = (W - 1800 * s) / 2, gy = (H - 1000 * s) / 2; ctx.globalAlpha = .12 * (1 - frac) + .04; ctx.drawImage(C.gotas, gx, gy, 1800 * s, 1000 * s);
    if (frac > .01) { ctx.globalAlpha = .34 * frac * Math.min(golpe, 1.1); ctx.drawImage(C.gotasR, gx, gy, 1800 * s, 1000 * s); } ctx.globalAlpha = 1; }
  { const rojo = `rgba(${Math.round(150 + 90 * frac)},${Math.round(150 - 80 * frac)},${Math.round(160 - 80 * frac)},`;
    for (let i = 0; i < 16; i++) { const per = 2.6 + hsh(i, 21) * 3.4, u = ((t - S.A) / per + hsh(i, 22)) % 1, x = (hsh(i, 23) * 1.1 - .05) * W, y = (u * 1.3 - .15) * H, r = (2.2 + hsh(i, 24) * 2.4) * k, larg = (40 + hsh(i, 25) * 120) * k;
      const g = ctx.createLinearGradient(x, y - larg, x, y); g.addColorStop(0, rojo + '0)'); g.addColorStop(1, rojo + (.16 + .14 * frac) + ')'); ctx.fillStyle = g; ctx.fillRect(x - r * .45, y - larg, r * .9, larg);
      ctx.fillStyle = rojo + (.5 + .3 * frac) + ')'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(x + r * .2, y + r * .3, r * .55, r * .65, 0, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0();
  /* la lluvia de fuera, muy fina, por detrás del cristal (apenas) */
  if (typeof lluviaTN === 'function') lluviaTN(t, .35, { viento: .12, a: .25 + .2 * frac, col: '200,150,160' });
  postFx(t, { tone: [255, 246, 246], vig: .75 });
  POS.megafonia = H; fadeTo('#000', 1 - seg(t, S.A, S.A + .45)); fadeTo('#000', seg(t, S.END - .7, S.END - .05)); }
LOAD_MO.push(['Encendiendo el neón…', () => { titPintaMQ(); }]);

/* =====================================================================
   LAS DIEZ · la Plaza Mayor de Almagre, martes 16, las diez y cinco: sol
   Planos: la parada: Ramiro en el banco con la maceta; el siete, parado; bajan dos vecinos · la puerta: baja el último, el conejo, con la maleta
   en la boca; el siete cierra y se va a cocheras · EL LOCAL: al irse el siete, detrás, el local vacío (SE TRASPASA), y el conejo mirándolo: el
   narrador · el banco: se sube a la otra punta · los tres (Ramiro, la maceta, el conejo): el narrador · Ramiro · el conejo · Ramiro · el conejo ·
   LOS OJOS DEL CONEJO Y LA PLANTA: «Tierna.» · los tres: Ramiro mira el reloj de la torre y, detrás de él, el primer mordisco · «...».
   ===================================================================== */
/* Sitios (de MQV.PARADA): Ramiro y la maceta en el banco; el conejo, en la otra punta. MALETA: la deja en el suelo, junto a su punta; REGADERA:
   la de Ramiro, en el suelo, a su izquierda; el siete, de cara a la izquierda (su puerta, delante: x − L/2 + 86); MIRA: dónde se para a mirar el
   local (más cerca que el carril del siete y a la derecha del banco); SUELO: de dónde salta al banco; VECINOS: los que bajan antes que él (id, adónde
   van: dx, dz respecto a la puerta, y cuándo bajan); INCLINA: lo que se acerca a la planta para el mordisco (dx); HORA: las diez y cinco */
const DIEZ_MQ = { REGADERA: [1212, 556], MIRA: [1424, 606], SUELO: [1376, 546], VECINOS: [['valeria', -420, -60, .3], ['teo', -560, -130, 1.2]], INCLINA: -11, MOJADO: .55,
  HOJAS: .7, HORA: 10 + 5 / 60 };
let DIEZ_T_MQ = null;
function diezTiemposMQ() { if (DIEZ_T_MQ) return DIEZ_T_MQ; const S = MQDIEZ, r2 = proR2MQ, G = (k, d) => proSonMQ('MQDIEZ', k, d), baja = G('baja', r2(S.baja + .55)), crunch = G('crunch1', r2(S.nibble1 + 1.1));
  const mal = proListaMQ(G('maleta', [r2(baja - .05), r2(baja + .4), r2(baja + .95)])), arr = proListaMQ(G('arrastra', [r2(baja + 1.1), r2(S.local + 1.5)])), mas = proListaMQ(G('mastica', [r2(crunch + .25), r2(crunch + 1.25)]));
  return DIEZ_T_MQ = { baja, suelo: mal[mal.length - 1], arr0: arr[0], arr1: arr[1] ?? r2(S.local + 1.5), busSale: G('busSale', r2(S.local + .2)), sienta: G('sienta', r2(S.sienta + 1.5)), crunch,
    mastica: [mas[0], mas[mas.length - 1]], mira: G('minutero', r2(S.nibble1 + .25)), vuelve: r2(S.nibble1 + 2.4) }; }
function sceneDiezMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQDIEZ, T = diezTiemposMQ(), Q = DIEZ_MQ, V = MQV.PARADA;
  const L = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, [BX, BZ] = V.bus, puertaX = BX - L / 2 + 86, [rx, rz] = V.ramiro, [mx, mz] = V.maceta, [qx, qz] = V.tequila;
  const LC = typeof BAR_MQ !== 'undefined' && BAR_MQ.casa ? BAR_MQ.casa : { x: 1590, z: 840 }, mira = Q.MIRA, bajaZ = BZ - 34;
  /* ----- el siete: parado con la puerta abierta; cuando baja el conejo, cierra y se va (a cocheras: sale a las diez de la noche) ----- */
  const sale = seg(t, T.busSale, T.busSale + 3.6), busX = BX - 2700 * sale * sale * (.4 + .6 * sale), puerta = sm(seg(t, S.A - .6, S.A)) * (1 - sm(seg(t, T.busSale - .55, T.busSale - .1)));
  const bus = sale >= 1 ? null : { x: busX, z: BZ, puerta, luces: 0, dentro: .5, v: sale > 0 ? 480 : 0, dir: -1 };
  /* ----- el conejo: baja del siete el último, mira el local, vuelve al banco y se sube a su punta; el mordisco ----- */
  /* baja con la maleta en la boca (escalón, escalón), la suelta en el suelo, se da la vuelta y la arrastra andando hacia atrás hasta el sitio
     desde donde mira el local; ahí la deja; luego se sube al banco */
  const ruta = [[T.baja - .5, puertaX + 4, BZ - 3, 44], [T.baja, puertaX - 8, bajaZ, 0], [T.arr0, puertaX - 8, bajaZ, 0], [T.arr1, mira[0], mira[1], 0], [S.sienta + .1, mira[0], mira[1], 0],
    [T.sienta - .55, Q.SUELO[0], Q.SUELO[1], 0], [T.sienta, qx, qz, 34]];
  const RT = proRutaMQ(t, ruta), hayT = t >= T.baja - .5, enBanco = t >= T.sienta - .02, arrastra = t >= T.suelo && t < T.arr1 + .1, enBoca = t < T.suelo;
  const MD = proDondeTeqMQ(T.arr1 + .1, mira[0], mira[1], { flip: false, maleta: 'arrastra', sentado: true }), maletaQ = MD.maleta || [mira[0] - 34, 0, mira[1] - .5];
  const inc = Q.INCLINA * (sm(seg(t, T.crunch - .5, T.crunch - .1)) - sm(seg(t, T.crunch + .5, T.crunch + 1.0)));
  const mordisquea = enBanco ? pulsoTP(t, T.crunch - .25, T.crunch + .35, .15, .2) : 0, mastica = enBanco && t >= T.mastica[0] - .1 && t < T.mastica[1] + .3 ? 1 : 0;
  const mirando = t >= T.arr1 + .2 && t < S.sienta + .1, flipT = !enBanco && !arrastra && (mirando || RT.dir > 0 || t < T.baja + .1);
  const narra = (t >= S.llegue - .1 && t < S.reconociE + .1) || (t >= S.tierna - .1 && t < S.tiernaE + .1);
  const fT = { ...(narra ? { talk: false } : {}), wide: t >= S.reconoci && t < S.reconociE + .2 };
  /* ----- Ramiro: sentado; mira el reloj de la torre (a la izquierda: flip) y vuelve; «...» ----- */
  const miraTorre = t >= T.mira && t < T.vuelve;
  /* ----- los planos ----- */
  const PZ = typeof PLAZA_MT !== 'undefined' ? PLAZA_MT.cam : null, ce = (n, d) => PZ && PZ[n] ? cEnc(...PZ[n]) : d;
  const C = { parada: ce('parada', cEnc(1250, 640, 1.6, -80, 60, 100, -140)), puerta: cEncXCB(puertaX + 120, BZ - 40, 2.5, -60, 60, puertaX + 120, 200, -90),
    local: cEncXCB(LC.x - 20, LC.z, 1.5, -150, 40, LC.x - 260, 1150, -120), banco: ce('banco', cEnc(1290, 566, 3.2, -44, 80, 150, -110)),
    tres: cEncXCB((rx + qx) / 2, rz, 7.2, -50, 70, (rx + qx) / 2, 240, -70), ram: cEncXCB(rx + 18, rz, 10, -56, 110, rx + 18, 300, -66),
    teq: cEncXCB(qx - 22, qz, 10, -54, 120, qx - 22, 320, -62), ojos: cEncXCB(qx - 2, qz, 24, -56, 40, qx - 2, 430, -58) };
  const P = proCorteMQ(t, [[S.A, 'parada', 1.03], [S.baja - .1, 'puerta', 1.03], [S.local - .1, 'local', 1.04], [S.sienta - .1, 'banco', 1.04], [S.reconoci - .12, 'tres', 1.03],
    [S.buenos - .12, 'ram', 1.02], [S.buenosT - .12, 'teq', 1.02], [S.sale - .12, 'ram', 1.02], [S.lose - .12, 'teq', 1.02], [S.mira - .1, 'ojos', 1.06], [S.nibble1 - .1, 'tres', 1.02]]);
  camSet(proCamMQ(t, P, C)); fill('#000');
  /* ----- lo que se pinta ----- */
  const items = put_ => {
    /* Ramiro, la maceta y la regadera */
    proRamiroMQ(put_, t, rx, rz, { banco: true, flip: miraTorre });
    put_(mz - 1.5, () => proMacetaMQ(mx, 34, mz - 1.5, { hojas: Q.HOJAS, mordisco: T.crunch, lado: 1, t }));
    put_(Q.REGADERA[1], () => { if (typeof regaderaMQ === 'function') regaderaMQ(t, Q.REGADERA[0], 0, Q.REGADERA[1], {}); else if (typeof regadera === 'function') regadera(Q.REGADERA[0], 0, Q.REGADERA[1], .8); });
    /* los vecinos que bajan antes */
    Q.VECINOS.forEach(([id, dx, dz, d0]) => { const t0 = S.A + d0, R = proRutaMQ(t, [[t0, puertaX + 4, BZ - 3, 44], [t0 + .4, puertaX - 8, BZ - 34, 0], [t0 + 3.4, puertaX + dx, BZ - 34 + dz, 0]]);
      if (t >= t0 && typeof vecTP === 'function') vecTP(put_, t, id, { happy: true, ...(R.mueve && typeof andarTP === 'function' ? andarTP(t, .26) : {}) }, R.x, R.z, { flip: true, y: R.y, ...(R.y > 1 ? { zs: BZ - 3 } : {}) }); });
    /* el conejo (la maleta en la boca hasta que la deja junto al banco) */
    if (hayT) { if (t >= T.arr1 + .1) put_(maletaQ[2], () => proMaletaMQ(maletaQ[0], 0, maletaQ[2], { mojada: Q.MOJADO * .6, mojado: Q.MOJADO * .6, k: .8 }));
      proTequilaMQ(put_, t, fT, RT.x + inc, RT.y > 1 && !enBanco ? BZ - 3 : RT.z + (enBanco ? .5 : 0), { flip: flipT, y: RT.y, anda: RT.mueve ? 1 : 0, sentado: !RT.mueve, mojado: Q.MOJADO, mordisquea, mastica,
        ...(enBoca ? { maleta: 'boca' } : arrastra ? { maleta: 'arrastra' } : {}), maletaO: { mojada: Q.MOJADO * .6 }, ...(RT.y > 1 && !enBanco ? { zs: BZ - 3 } : {}) }); }
  };
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: Q.HORA, local: { estado: 'vacio' }, bus, items });
  else if (typeof plazaMT === 'function') plazaMT(t, { dia: 'martes', bus, items });
  else if (typeof plazaNC === 'function') plazaNC(t, { hora: 'manana', hour: 10, buzon: false, corazones: false, altavoces: false, velador: false, parada: true, bus, items });
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : typeof tonoPlazaMT === 'function' ? tonoPlazaMT() : { tone: [255, 251, 240], vig: .4 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, S.END - 1.0, S.END - .06)); }
