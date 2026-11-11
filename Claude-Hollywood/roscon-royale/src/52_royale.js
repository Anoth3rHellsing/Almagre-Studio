/* =====================================================================
   ROSCÓN ROYALE · EL CORTE DEL ROSCÓN Y EL DÍA QUE NO SE ACABA (agente E)
   sceneRoyaleRR (RRROY): el corte montado como una partida de casino (Don Tarifa de crupier, las porciones que resbalan por el mantel,
     las caras de póquer), el haba de Ramiro, la figurita de Pipa que abre los ojos, «Yo he salido en el roscón», la silla al galope
     que salta la fuente, y los dos primeros decretos (se paran los relojes: 17:05).
   sceneBisRR (RRBIS): 6 de enero (bis) y (ter): el mismo regalo, el roscón duro, los becarios desenvolviendo, las cajoneras, la cuadrícula
     y «Ramiro... ¿cuándo es mañana?».
   Todo es función de t. Lo de otros módulos (rosconRR, porcionRR, sillaRR, decretoPantRR, cajoneraRR…) se llama con guarda.
   Ojo con la mesa del roscón: rosconRR no se dibuja si la cámara pasa de z 450, y se ordena en z 469 (lo que va encima, en 468 o menos;
   quien esté delante de la mesa, con z < 469): por eso las cámaras de la mesa se quedan en z ≤ 446 y Pipa está en z 455.
   ===================================================================== */
const ROY_RR = { tarifa: [-620, 860], rosa: [-415, 465], ramiro: [-330, 600], teo: [-200, 620], prospero: [-90, 540], pipa: [-760, 455], tito: [-880, 455],
  lina: [-880, 660], fermin: [-1000, 560], beige: [-1140, 520], secamanos: [-1270, 570], severino: [398, 716], conde: [380, 930],
  /* el Rey: en la mano de Pipa (desplazamiento desde sus pies), en el azúcar del roscón (el lado de atrás a la izquierda, que no se corta) y en sus cojines */
  MANO: [27, 34, -4], REY: [-716, 112, 675], REYY: 78, ZCAM: 446 };
/* los que miran sin frase, donde los dejó la escena del bando: [id, x, z, cuánto se apartan en z cuando pasa la silla] (Lola está en el quiosco) */
const ROY_GENTE_RR = [['bruno', 1300, 560, 180], ['clemencia', 968, 640, 60], ['valeria', 800, 860, 0], ['hortensia', 920, 830, 0], ['anselmo', 1440, 540, -170], ['tetera', 1460, 810, 0], ['botones', 1640, 610, 170]];
/* el reparto: a quién va cada porción (por orden) y en qué ángulo del borde de la mesa se para (grados desde el frente, + a la derecha) */
const ROY_PLATOS_RR = [['pipa', -30], ['rosa', 55], ['tito', -50], ['ramiro', 72], ['fermin', -72], ['teo', 89], ['lina', -90], ['prospero', 106], ['beige', -106], ['secamanos', -122]];
const royPlatoT0RR = (S, i) => S.reparte + .3 + (i < 8 ? i : i - 2) * .34, royPlatoCogeRR = (S, i) => S.novamas + .55 + i * .06;
/* dónde está el plato i en t: sale de su gajo (los gajos se cortan del frente hacia los lados, uno a la derecha y uno a la izquierda) y resbala hasta su vecino */
function royPlatoRR(t, S, i) { const M = PZRR.MESA, t0 = royPlatoT0RR(S, i), u = clamp((t - t0) / .6), e = 1 - Math.pow(1 - u, 3), a0 = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 15, a = lerp(a0, ROY_PLATOS_RR[i][1], sm(clamp((u - .1) / .9))) * PI / 180, r = lerp(104, 153, clamp(e * 1.7));
  return { u, x: M.x + Math.sin(a) * r, z: M.z - Math.cos(a) * r, rot: (1 - e) * (i % 2 ? 5 : -5) + a * .5, vel: 1 - e }; }
/* ---------- ayudas ---------- */
/* camKeys no interpola tx: para las cámaras descentradas (cEncXCB) hace falta esta */
function royCamKeysRR(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
/* Ramiro: de gala (el sprite ramiroGala habla como 'ramiro') o con su gabardina */
function royRamiroRR(put_, t, f, x, z, o = {}) { const gala = o.gala !== false, id = gala ? 'ramiroGala' : 'ramiro', ff = gala ? { feet: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1), ...f } : ramTP(t, f), y = o.y ?? 0;
  vecTP(put_, t, id, ff, x, z, { ...o, who: 'ramiro', after: () => { posMark('ramiro', x, y, z, ALTO.ramiro ?? 46); if (z - CAM.z < 16) return; if (!gala) placaTP(x + 4, y + 20, z - 1, 1); if (o.after) o.after(id, ff); } }); }
/* cosas en la mano o en la cabeza de un sprite: nada si el sprite queda pegado a la cámara (no se dibuja) */
function royPorcionManoRR(id, f, x, y, z, o = {}) { if (z - CAM.z < 16 || (o.mordida ?? 0) >= 1) return; if (typeof porcionManoRR === 'function') { porcionManoRR(id, f, x, y, z, o); return; }
  const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .58, hy = C.y + C.h * c * .6, w = 5 * c * (1 - (o.mordida ?? 0) * .6);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(222,160,70)'; ctx.fillRect(hx - 2.5 * c, hy - 1.5 * c, w, 3 * c); ctx.fillStyle = 'rgb(250,244,230)'; ctx.fillRect(hx - 2.5 * c, hy - 1.5 * c, w, c * .8); ctx.restore(); T0(); }
function royCoronaRR(id, f, x, y, z, o = {}) { if (z - CAM.z < 16) return; if (typeof coronaCabezaRR === 'function') { coronaCabezaRR(id, f, x, y, z, o); return; }
  const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = C.w * c * .7, x0 = C.x - w / 2, y0 = C.y + c; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(240,200,70)'; ctx.beginPath(); ctx.moveTo(x0, y0);
  for (let i = 0; i <= 4; i++) { ctx.lineTo(x0 + w * i / 4, y0 - 3 * c); if (i < 4) ctx.lineTo(x0 + w * (i + .5) / 4, y0 - 1.5 * c); } ctx.lineTo(x0 + w, y0); ctx.fill(); ctx.restore(); T0(); }
function royCoronaMundoRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 16) return; if (typeof coronaPapelRR === 'function') { coronaPapelRR(x, y, z, k, o); return; }
  const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(240,200,70)'; ctx.fillRect(p[0] - 9 * s, p[1] - 9 * s, 18 * s, 9 * s); }
function royHabaRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 16) return; if (typeof habaRR === 'function') { habaRR(x, y, z, k, o); return; } const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(196,150,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - s, 1.6 * s, 1.1 * s, .3, 0, TAU); ctx.fill(); }
/* la silla (de B) o, mientras no exista, una de cajas con sus cojines y el Rey encima */
function roySillaRR(t, put_, x, y, z, o = {}) { if (typeof sillaRR === 'function') return sillaRR(t, put_, x, y, z, o);
  const nC = o.cojines ?? 0, yR = y + 46 + 8 * nC;
  put_(z - 22, () => { if (z - CAM.z < 60) return; const wood = [46, 26, 22], woodD = [32, 18, 16], cuero = [96, 28, 32];
    for (const [dx, dz] of [[-20, 18], [20, 18], [-20, -18], [20, -18]]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: -(y + 40), y1: -y, z0: z + dz - 3, z1: z + dz + 3 }, { front: woodD, left: woodD, right: woodD });
    box3({ x0: x - 24, x1: x + 24, y0: -(y + 152), y1: -(y + 44), z0: z + 16, z1: z + 22 }, { front: cuero, top: wood, left: woodD, right: woodD });
    box3({ x0: x - 24, x1: x + 24, y0: -(y + 46), y1: -(y + 38), z0: z - 22, z1: z + 22 }, { front: wood, top: cuero, left: woodD, right: woodD });
    for (let i = 0; i < nC; i++) box3({ x0: x - 11, x1: x + 11, y0: -(y + 54 + i * 8), y1: -(y + 46 + i * 8), z0: z - 10, z1: z + 10 }, { front: [150, 30, 40], top: [176, 40, 50], left: [120, 24, 32], right: [120, 24, 32] });
    if (o.rey) { pxDraw(ELENCO.rey ? 'rey' : 'teo', o.rey, x, yR, z - 2); posMark('rey', x, yR, z, ALTO.rey ?? 15); } });
  return { asiento: [x, y + 46, z], rey: [x, yR, z], copete: [x, y + 152, z] }; }
/* el sello de un decreto (de A) o, mientras no exista, una tarjeta crema con el ordinal en rojo de tampón */
function royDecretoRR(t, t0, n, txt) { if (typeof decretoPantRR === 'function') { decretoPantRR(t, t0, n, txt); return; }
  const a = t - t0; if (a < 0 || a > 1.85) return; const k = insK(), sc = lerp(1.4, 1, clamp(a / .12)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - clamp((a - 1.6) / .25); ctx.translate(W / 2, H * .4); ctx.rotate(-.05); ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-320 * k, -108 * k, 660 * k, 240 * k); ctx.fillStyle = 'rgb(240,230,204)'; ctx.fillRect(-330 * k, -120 * k, 660 * k, 240 * k); ctx.strokeStyle = 'rgb(170,30,36)'; ctx.lineWidth = 6 * k; ctx.strokeRect(-314 * k, -104 * k, 628 * k, 208 * k);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(170,30,36)'; ctx.font = `${84 * k}px "Bebas Neue", sans-serif`; ctx.fillText('DECRETO ' + ['PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO'][n - 1], 0, -36 * k);
  ctx.fillStyle = 'rgb(30,26,26)'; ctx.font = `700 ${38 * k}px "Josefin Sans", sans-serif`; ctx.fillText(txt, 0, 50 * k); ctx.restore(); T0(); }
/* el inserto del haba: un panel con la miga del roscón muy de cerca y el haba dentro */
function royHabaInsRR(t, a) { if (a < .01) return; const k = insK(), w = 540 * k, h = 400 * k, cx = W * .735 + (1 - a) * 90 * k, cy = H * .45; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a * 1.5); ctx.translate(cx, cy); ctx.rotate(.035);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 6 * k, -h / 2 + 14 * k, w + 20 * k, h + 20 * k); ctx.fillStyle = 'rgb(18,14,18)'; ctx.fillRect(-w / 2 - 12 * k, -h / 2 - 12 * k, w + 24 * k, h + 24 * k);
  const g = ctx.createRadialGradient(0, 0, 30 * k, 0, 0, w * .62); g.addColorStop(0, 'rgb(252,232,170)'); g.addColorStop(1, 'rgb(216,160,82)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
  for (let i = 0; i < 34; i++) { const x = (hsh(i, 1) - .5) * w, y = (hsh(i, 2) - .5) * h; if (Math.hypot(x, y * 1.3) < 150 * k) continue; ctx.fillStyle = `rgba(186,124,54,${.22 + .22 * hsh(i, 3)})`; ctx.beginPath(); ctx.ellipse(x, y, (9 + hsh(i, 4) * 20) * k, (6 + hsh(i, 5) * 10) * k, hsh(i, 6) * 3, 0, TAU); ctx.fill(); }
  /* la corteza dorada con azúcar arriba y el hueco del mordisco alrededor del haba */
  ctx.fillStyle = 'rgb(196,120,40)'; ctx.fillRect(-w / 2, -h / 2, w, 46 * k); ctx.fillStyle = 'rgb(232,160,60)'; ctx.fillRect(-w / 2, -h / 2 + 40 * k, w, 8 * k); for (let i = 0; i < 26; i++) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect((hsh(i, 7) - .5) * w, -h / 2 + hsh(i, 8) * 36 * k, 7 * k, 6 * k); }
  ctx.fillStyle = 'rgba(150,92,36,.5)'; ctx.beginPath(); ctx.ellipse(6 * k, 22 * k, 168 * k, 104 * k, -.3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(120,70,28,.45)'; ctx.beginPath(); ctx.ellipse(10 * k, 28 * k, 150 * k, 88 * k, -.3, 0, TAU); ctx.fill();
  ctx.restore(); T0();
  const rot = -.3 + Math.sin(t * 2.2) * .03, r = 128 * k;
  if (typeof habaPantRR === 'function') habaPantRR(cx, cy + 14 * k, r, rot, clamp(a * 1.5)); else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a * 1.5); ctx.translate(cx, cy + 14 * k); ctx.rotate(rot); ctx.fillStyle = 'rgb(198,152,98)'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * .62, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(120,84,50)'; ctx.fillRect(-r * .3, -r * .62, r * .6, r * .1); ctx.restore(); T0(); }
  /* cuatro destellos */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 4; i++) { const u = (t * .9 + i / 4) % 1, an = i * 1.7 + .4, x = cx + Math.cos(an) * 190 * k, y = cy + 14 * k + Math.sin(an) * 120 * k, s = Math.sin(u * PI) * 16 * k; ctx.fillStyle = `rgba(255,250,220,${.9 * a * Math.sin(u * PI)})`; ctx.fillRect(x - s, y - 1.5 * k, s * 2, 3 * k); ctx.fillRect(x - 1.5 * k, y - s, 3 * k, s * 2); } ctx.restore(); T0(); }
/* las bandas negras del montaje de miradas */
function royBandasRR(a) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; const h = H * .115 * sm(a); ctx.fillRect(0, 0, W, h); ctx.fillRect(0, H - h, W, h); ctx.restore(); T0(); }
/* el segundero de Severino (su esfera lleva las agujas de bigote): una aguja roja fina que va a saltos y, cuando se paran los relojes, tiembla y se queda */
function roySegunderoRR(f, x, y, z, ang, o = {}) { if (z - CAM.z < 16) return; const C = coronaTP('severino', f, x, y, z, o), c = C.cell, cx = C.x + (o.flip ? -.5 : .5) * c, cy = C.y + 14.5 * c, L = 6.4 * c;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(200,40,46)'; ctx.lineWidth = Math.max(1, c * .5); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - Math.sin(ang) * c * 1.4, cy + Math.cos(ang) * c * 1.4); ctx.lineTo(cx + Math.sin(ang) * L, cy - Math.cos(ang) * L); ctx.stroke();
  ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(cx - c * .5, cy - c * .5, c, c); ctx.restore(); T0(); }
/* motas de azúcar que saltan (el Rey al caer en el roscón) y la estela dorada de sus saltos */
function royDestelloRR(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > .45 || z - CAM.z < 16) return; const p = PJ(x, -y, z), s = PS(z) * k * Math.sin(a / .45 * PI); ctx.fillStyle = `rgba(255,244,190,${1 - a / .45})`; ctx.fillRect(p[0] - 5 * s, p[1] - .8 * s, 10 * s, 1.6 * s); ctx.fillRect(p[0] - .8 * s, p[1] - 5 * s, 1.6 * s, 10 * s); }
function royAzucarRR(t, t0, x, y, z, n = 14) { const a = t - t0; if (a < 0 || a > .7 || z - CAM.z < 16) return; const s = PS(z); for (let i = 0; i < n; i++) { const an = hsh(i, 3) * TAU, v = 14 + hsh(i, 4) * 26, p = PJ(x + Math.cos(an) * v * a * 1.6, -(y + (30 + hsh(i, 5) * 40) * a - 110 * a * a), z - 1); ctx.fillStyle = `rgba(255,255,255,${1 - a / .7})`; ctx.fillRect(p[0] - .5 * s, p[1] - .5 * s, 1.1 * s, 1.1 * s); } }
function royEstelaRR(t, pos, n = 9, dt = .035, k = 1) { for (let i = 1; i <= n; i++) { const q = pos(t - i * dt); if (!q || q[2] - CAM.z < 16) continue; const p = PJ(q[0], -(q[1] + 8), q[2]), s = PS(q[2]) * k * (1 - i / (n + 1)); ctx.fillStyle = `rgba(255,224,130,${.7 * (1 - i / (n + 1))})`; ctx.fillRect(p[0] - 2.4 * s, p[1] - 2.4 * s, 4.8 * s, 4.8 * s); } }
/* la visera verde de crupier de Don Tarifa */
function royViseraRR(f, x, y, z) { if (z - CAM.z < 16) return; const C = coronaTP('tarifa', f, x, y, z), c = C.cell, w = C.w * c * .86, x0 = C.x - w / 2, y0 = C.y + c * 2.5; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(24,60,40)'; ctx.fillRect(x0, y0 - c * 1.6, w, c * 1.6); ctx.fillStyle = 'rgba(40,150,90,.92)'; ctx.beginPath(); ctx.moveTo(x0 - c * 1.5, y0 + c * 2.2); ctx.lineTo(x0 + w + c * 1.5, y0 + c * 2.2); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0, y0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(190,255,210,.5)'; ctx.fillRect(x0 + c, y0 + c * .4, w * .3, c * .5); ctx.restore(); T0(); }
/* dónde está el Rey en la escena del roscón: [x, altura, z] y en qué anda */
function royReyPosRR(t, S) { const P = ROY_RR, T = PZRR.TRONO, mano = [P.pipa[0] + P.MANO[0], P.MANO[1], P.pipa[1] + P.MANO[2]];
  if (t < S.figurita - .5) return null;
  if (t < S.figurita - .1) { const u = sm(seg(t, S.figurita - .5, S.figurita - .1)); return { p: [mano[0], lerp(16, mano[1], u), mano[2]], en: 'mano' }; }
  if (t < S.salta + .25) return { p: mano, en: 'mano' };
  if (t < S.salta + .8) return { p: arcoCB(mano, P.REY, seg(t, S.salta + .25, S.salta + .8), 62), en: 'aire' };
  if (t < S.monta + .45) return { p: P.REY, en: 'roscon' };
  if (t < S.monta + 1.6) return { p: arcoCB(P.REY, [T.x, P.REYY, T.z], seg(t, S.monta + .45, S.monta + 1.6), 300), en: 'aire2' };
  return { p: [T.x, P.REYY, T.z], en: 'silla' }; }
/* la silla en la escena del roscón: entra al galope por la derecha, frena delante de la fuente, la salta de espaldas a la cámara, cae delante de la
   escalinata, da dos pasos y se vuelve hacia la plaza */
const ROY_SILLA_RR = { G: 1.65, F: 1.9, S: 2.9, W: 3.25, P: 3.8, X0: 2600, XF: 40, ZF: 590, ZC: 1400 };
function roySillaEstRR(t, S) { const K = ROY_SILLA_RR, g = t - S.galope, T = PZRR.TRONO; if (g < 0) return null;
  if (g < K.G) { const u = g / K.G, x = lerp(K.X0, K.XF, u), z = x > 1700 ? lerp(540, 700, (x - 1700) / 900) : x > 500 ? lerp(530, 540, (x - 500) / 1200) : lerp(K.ZF, 530, (x - K.XF) / 460); return { x, y: 0, z, o: { dir: -1, galope: 1, paso: (K.X0 - x) / 150 } }; }
  if (g < K.F) { const u = (g - K.G) / (K.F - K.G); return { x: K.XF, y: 0, z: K.ZF, o: { dir: -1, giro: -sm(u) * (PI - 1.35), abre: 0, encabrita: Math.sin(u * PI) * .75, planta: 1 - u } }; }
  if (g < K.S) { const u = (g - K.F) / (K.S - K.F); return { x: lerp(K.XF, T.x, u), y: Math.sin(u * PI) * 335, z: lerp(K.ZF, K.ZC, u), o: { dir: 0, giro: PI, abre: 0, galope: 1, paso: .2 + u * .5, rot: lerp(.32, -.3, u) }, aire: true }; }
  if (g < K.P) { const u = sm((g - K.W) / (K.P - K.W)), cae = clamp((g - K.S) / .3); return { x: T.x, y: 0, z: lerp(K.ZC, T.z, u), o: { dir: 0, giro: PI * (1 - u), sy: 1 - Math.sin(cae * PI) * .2, sentada: Math.sin(cae * PI) * .5, paso: u * 1.4, marcha: Math.sin(u * PI) } }; }
  return { x: T.x, y: 0, z: T.z, o: { dir: 0 }, parada: true }; }
/* ---------- ROSCÓN ROYALE ---------- */
function sceneRoyaleRR(t) { T_TP = t; SOL.on = 0; const S = RRROY, P = ROY_RR, M = PZRR.MESA, T = PZRR.TRONO, ZC = P.ZCAM;
  /* cuando se paran los relojes (en el último tic de la música: PARA_RR), el mundo entero se queda quieto un segundo y luego sigue donde estaba */
  const tPara = typeof PARA_RR !== 'undefined' ? PARA_RR : S.paran + .6, quieto = t > tPara + 1.9 && t < tPara + 2.85, tw = t - clamp(t - (tPara + 1.9), 0, .95);
  /* el reparto: las porciones salen del roscón, resbalan hasta el borde y cada vecino coge la suya */
  const nRep = ROY_PLATOS_RR.filter((_, i) => t >= royPlatoT0RR(S, i)).length, enMano = {}, mord = {};
  ROY_PLATOS_RR.forEach(([who], i) => { enMano[who] = t >= royPlatoCogeRR(S, i); mord[who] = clamp((Math.min(t, S.abre) - S.paga - i * .9) / 9); });
  mord.fermin = 0; mord.ramiro = t < S.muerde + 1.3 ? 0 : lerp(.34, 1, sm(seg(t, S.guarda + 1.2, S.figurita + 2))); mord.pipa = t < S.figurita - .8 ? clamp((t - S.paga) / 5) * .5 : .5;
  /* el mordisco de Ramiro (el ¡CRAC! suena en muerde + 1,3) */
  const muerde = S.muerde + 1.3;
  /* el Rey y la silla */
  const R = royReyPosRR(t, S), SI = roySillaEstRR(t, S), reyViva = t > S.abre + 1.05, parpadea = win(t, S.abre + .9, S.abre + 1.05), montado = R && R.en === 'silla',
    reyF = !reyViva ? (parpadea ? { blink: true } : { inerte: true }) : { azucar: t < S.detenido, wide: win(t, S.abre + 1.05, S.suelteme) || win(t, S.silla, S.detenido), angry: win(t, S.suelteme - .1, S.habla) || win(t, S.misilla - .2, S.galope) || win(t, S.nopide, S.nopideE + .3),
      happy: win(t, S.lea, S.leaE) || win(t, S.hesalido - .2, S.quieredecir) || win(t, S.galope + .3, S.vacia) || t > S.tambien - .2, cetro: win(t, S.artaban, S.artabanE) || win(t, S.quien, S.quienE) || win(t, S.misilla, S.galope + 1) || win(t, S.decreto1, S.parenseE + .3) || win(t, S.decreto2, S.decreto2E) };
  /* el corro: sustos, alegrías y penas */
  const vit = win(t, S.viva, S.capa), asombro = win(t, S.abre + 1.4, S.quieredecir) || win(t, S.misilla, S.vacia) || quieto, pena = t > S.dice && !asombro,
    cara = id => asombro ? { wide: true } : pena ? { sad: true } : t < S.novamas || vit ? { happy: true } : {}, salto = x => vit ? Math.max(0, Math.sin(t * 9 + x * .013)) * 9 : 0,
    conCorona = t > S.corona + .85 && t < S.erayo + 1.0, coronaVuela = seg(t, S.corona + .25, S.corona + .85), quita = sm(seg(t, S.erayo + 1.0, S.erayo + 1.7)),
    seApartan = (x, dz) => { const K = ROY_SILLA_RR, tp = S.galope + (K.X0 - x) / (K.X0 - K.XF) * K.G; return dz * (sm(seg(t, tp - .55, tp - .22)) - sm(seg(t, tp + 1.6, tp + 2.6))); };
  /* la escena sigue la del bando sin fundido: Ramiro y Rosa acaban el paseo que traían, Don Próspero viene del atril y Pipa y Tito llegan corriendo de las sillitas */
  const BR = typeof BAN_RR !== 'undefined' && BAN_RR.ram && BAN_RR.rosa ? BAN_RR : { ram: [190, 760], rosa: [50, 752] }, tB = RRBAN.cuacE + .25,
    RA = rutaCB(t, [[tB, ...BR.ram], [RRBAN.END + 2.2, BR.ram[0] - 420, BR.ram[1] - 90], [S.juego + .5, ...P.ramiro]]), RO = rutaCB(t, [[tB, ...BR.rosa], [RRBAN.END + 2.2, BR.rosa[0] - 420, BR.rosa[1] - 90], [S.juego + .7, ...P.rosa]]),
    PRO = rutaCB(t, [[S.A - .6, 606, 722], [S.juego + .2, ...P.prospero]]), PIP = rutaCB(t, [[S.A - .5, 330, 520], [S.A + 2.5, ...P.pipa]]), TIT = rutaCB(t, [[S.A - .2, 480, 470], [S.A + 2.9, ...P.tito]]), LLEGA = { rosa: RO, prospero: PRO, tito: TIT };
  /* ----- las cámaras ----- */
  const todos = cEnc(-470, 700, .95, -150, 60, -330, -230), mesaG = cEnc(-620, 700, 1.05, -90, 50, -200, -160),
    tarM = cEnc(P.tarifa[0], P.tarifa[1], 2.3, -130, 30, ZC, -300), tarCU = cEnc(P.tarifa[0], P.tarifa[1], 3.3, -140, 30, ZC, -310), repCam = cEnc(-620, 640, 2.3, -100, 30, 250, -300),
    ferCU = cuTP('fermin', ...P.fermin, 1.7, { d: 200 }), linCU = cuTP('lina', ...P.lina, 1.6, { d: P.lina[1] - ZC, dx: 10 }), beiCU = cuTP('beige', ...P.beige, 1.7, { d: 110 }), barCU = cuTP('secamanos', ...P.secamanos, 1.7, { d: 160 }), ramX = cuTP('ramiro', ...P.ramiro, 1.9, { d: 200, dx: -6 }),
    dosFL = cEnc(-948, 585, 3.1, -34, 50, ZC, -60), linM = cuTP('lina', ...P.lina, 1.2, { d: P.lina[1] - ZC, dx: 20 }), ramCU = cuTP('ramiro', ...P.ramiro, 1.5, { d: 200, dx: -6 }), ramIns = cuTP('ramiro', ...P.ramiro, 1.5, { d: 200, dx: 6 }),
    pipM = cuTP('pipa', P.pipa[0] + 40, P.pipa[1], 1.5, { d: 215 }), pipCU = cuTP('pipa', P.pipa[0] + 45, P.pipa[1], 1.6, { d: 200 }), proCU = cEnc(P.prospero[0], P.prospero[1], 3.4, -80, 110, P.prospero[1] - 200, -100),
    pipTit = cEnc(-815, 455, 4.2, -42, 50, 150, -72), reyMano = cuTP('rey', P.pipa[0] + P.MANO[0], P.pipa[1] + P.MANO[2], 1.5, { y: P.MANO[1], d: 70, sy: 110 }), reyOjos = cuTP('rey', P.pipa[0] + P.MANO[0], P.pipa[1] + P.MANO[2], 2.3, { y: P.MANO[1] + 2, d: 70 }),
    saltaCam = cEnc(-735, 560, 3.6, -75, 80, 150, -120), reyRos = cuTP('rey', P.REY[0], P.REY[2], 1.25, { y: P.REY[1], d: P.REY[2] - ZC }), reyRosX = cuTP('rey', P.REY[0], P.REY[2], 1.9, { y: P.REY[1] + 1, d: P.REY[2] - ZC }),
    reyMesa = cEnc(-680, 675, 2.6, -112, 80, ZC - 220, -190), rosCU = cuTP('rosa', ...P.rosa, 1.7, { d: 230 }), sevCU = cuTP('severino', ...P.severino, 1.15, { d: 250 }), sevX = cuTP('severino', ...P.severino, 1.7, { d: 250 }),
    corre = t2 => { const s = roySillaEstRR(t2, S) || { x: 2600 }; return cEnc(s.x - 200, 560, 1.6, -90, 50, -60, -150); }, saltoCam = cEncXCB(0, 1000, 1.0, -215, 30, 480, -120, -260),
    tronoG = cEncXCB(T.x, T.z, 2.0, -85, 70, 330, 1090, -110), tronoM = cEncXCB(T.x, T.z, 4.4, -105, 50, 300, 1160, -125), tronoM2 = cEncXCB(T.x, T.z, 5.2, -105, 50, 300, 1160, -125), leapCam = cEnc(-330, 1000, .78, -190, 30, -250, -210),
    reySil = cEncXCB(T.x, T.z, 24, -(P.REYY + 7.5), 60, 200, 1300, -(P.REYY + 10)), reySilX = cEncXCB(T.x, T.z, 38, -(P.REYY + 8.5), 50, 200, 1300, -(P.REYY + 10)), conCU = cuTP('conde', ...P.conde, 1.25, { d: 160 }),
    torre = cEnc(0, 1798, 1.05, -1650, 0, 600, -200);
  const M0 = S.miradas, dm = .72;
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(mesaG, .9)], [S.juego, mesaG]])], [S.juego, tarM], [S.reparte, t2 => camKeys(t2, [[S.reparte, repCam], [S.novamas, push(repCam, 1.06)]])], [S.novamas, tarCU],
    [M0, ferCU], [M0 + dm, linCU], [M0 + dm * 2, beiCU], [M0 + dm * 3, barCU], [M0 + dm * 4, t2 => camKeys(t2, [[M0 + dm * 4, ramCU], [S.paso, ramX]])], [S.paso, dosFL], [S.bizcocho, linM],
    [S.muerde - .25, t2 => camKeys(t2, [[S.muerde - .25, ramCU], [muerde, push(ramCU, 1.1)]])], [muerde + .28, ramIns], [S.haba + .05, push(ramCU, 1.15)], [S.paga, tarM], [S.adelantado, tarCU], [S.guarda, ramCU], [S.figurita, pipM], [S.viva, proCU], [S.corona, pipTit], [S.capa, pipM],
    [S.abre, t2 => camKeys(t2, [[S.abre, reyMano], [S.abre + .9, reyOjos]])], [S.suelteme, reyMano], [S.habla, pipCU], [S.salta, saltaCam], [S.salta + .95, reyRos], [S.fundador, reyMesa], [S.fundador + 2.2, reyRosX],
    [S.silla, linM], [S.detenido, ramCU], [S.lea, reyRos], [S.quien, t2 => camKeys(t2, [[S.quien, reyRos], [S.quienE, push(reyRos, 1.2)]])], [S.hesalido, reyRosX],
    [S.silencio, t2 => camKeys(t2, [[S.silencio, todos], [S.quieredecir, push(todos, 1.05)]])], [S.quieredecir, proCU], [S.dice, sevCU], [S.fe, sevX], [S.erayo, pipCU], [S.misilla, reyRos],
    [S.galope, corre], [S.galope + 1.25, saltoCam], [S.galope + ROY_SILLA_RR.S + .02, tronoG], [S.monta + .3, leapCam], [S.monta + 1.6, tronoM], [S.vacia, conCU], [S.congas, tronoM], [S.porfavor, conCU], [S.nopide, reySil], [S.nosirve, conCU],
    [S.decreto1, t2 => royCamKeysRR(t2, [[S.decreto1, tronoM], [S.decreto1E, tronoM2]])], [S.parense, reySil], [Math.max(S.parenseE + .03, tPara - .35), torre], [tPara + .9, sevX], [tPara + 1.9, todos], [S.meparo, sevCU], [S.sino, linM], [S.nunca, rosCU],
    [S.decreto2, tronoM], [S.tambien, t2 => royCamKeysRR(t2, [[S.tambien, reySil], [S.tambienE, reySilX]])]]));
  /* la hora de la torre: va a saltos de minuto y da las 17:05 justo en tPara (con un rebote de la aguja); desde ahí, clavada */
  const minuto = t >= tPara ? 5 + .22 * Math.exp(-(t - tPara) * 9) * Math.cos((t - tPara) * 40) : 5 - Math.ceil((tPara - t) / 60);
  fill('#000');
  plazaRR(tw, { dia: 'gala', parado: false, hour: 17 + minuto / 60 - tw / 3600, cortes: nRep / 24, decretos: t > S.decreto2 + 1.7 ? 2 : t > S.decreto1 + 1.7 ? 1 : 0, kiosco: typeof lolaKioscoCB === 'function' ? () => lolaKioscoCB(tw, asombro ? { wide: true } : { happy: t < S.abre }) : undefined, items: put_ => {
    /* lo que hay encima de la mesa: los platos que resbalan (y sus rayas de velocidad) y el Rey en el azúcar */
    put_(468.6, () => { if (M.z - M.r - CAM.z < 20) return; ROY_PLATOS_RR.forEach(([who], i) => { if (t < royPlatoT0RR(S, i) || enMano[who]) return; const q = royPlatoRR(t, S, i);
      if (q.vel > .05) { const a = PJ(q.x, -M.h, q.z), b0 = royPlatoRR(t - .07, S, i), b = PJ(b0.x, -M.h, b0.z); ctx.strokeStyle = `rgba(255,255,255,${.8 * q.vel})`; ctx.lineWidth = Math.max(1, 5 * PS(q.z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      if (typeof porcionRR === 'function') porcionRR(q.x, M.h, q.z, 1, { plato: true, rot: q.rot, fruta: i }); else { const p = PJ(q.x, -M.h, q.z), s = PS(q.z); ctx.fillStyle = 'rgb(226,164,74)'; ctx.fillRect(p[0] - 13 * s, p[1] - 12 * s, 26 * s, 12 * s); } }); });
    /* Don Tarifa, el crupier */
    { const [x, z] = P.tarifa, f = { happy: t < S.reparte || win(t, S.paga, S.pagaE) }; vecTP(put_, tw, 'tarifa', f, x, z, { after: () => royViseraRR(f, x, 0, z) }); }
    /* los del corro con su porción */
    for (const [id, fl, extra] of [['rosa', true, { blush: t < S.miradas }], ['teo', true, {}], ['prospero', true, { sash: true, happy: vit || win(t, S.viva - .3, S.capa) }], ['tito', false, {}], ['lina', false, { happy: win(t, S.bizcocho, S.muerde) }], ['beige', false, {}], ['secamanos', false, {}]]) {
      const L = LLEGA[id], anda = L && L.mueve, [x, z] = L ? [L.x, L.z] : P[id], f = { ...cara(id), ...extra, ...(anda ? andarTP(t, id === 'tito' ? .11 : .2) : {}) }, y = salto(x) + (id !== 'tito' ? 0 : anda ? Math.abs(Math.sin(t * 14)) * 3 : coronaVuela > 0 && coronaVuela < 1 ? 4 : 0);
      vecTP(put_, tw, id, f, x, z, { flip: anda ? true : fl, y, after: () => { if (enMano[id]) royPorcionManoRR(id, f, x, y, z, { flip: fl, mordida: mord[id], fruta: ROY_PLATOS_RR.findIndex(q => q[0] === id) });
        /* Tito trae la corona de papel y se la pone a Pipa */
        if (id === 'tito' && t > S.viva + .3 && coronaVuela < 1) { const q = coronaVuela <= 0 ? [x + 2, 75 + y, z - 3] : arcoCB([x + 2, 75, z - 3], [P.pipa[0], 60, P.pipa[1] - 3], coronaVuela, 40); royCoronaMundoRR(q[0], q[1], q[2], 1.25, { rot: Math.sin(t * 7) * .08 }); } } }); }
    /* Fermín, que tiembla */
    { const [x, z] = P.fermin, tb = win(t, S.reparte, S.bizcochoE) ? Math.sin(t * 43) * 1.6 : 0, f = { ...cara('fermin'), worry: t < S.muerde || asombro, wide: win(t, S.novamas, S.pasoE) || asombro };
      vecTP(put_, tw, 'fermin', f, x + tb, z, { flip: false, after: () => { if (enMano.fermin) royPorcionManoRR('fermin', f, x + tb, 0, z, { flip: false, mordida: 0, fruta: 6 }); } }); }
    /* Ramiro de gala: muerde, ¡CRAC!, el haba en el pico, y a la pechera */
    { const x = RA.x, z = RA.z, saca = seg(t, muerde + .3, muerde + .7), guarda = seg(t, S.guarda + .5, S.guarda + 1.2), f = { angry: win(t, S.detenido - .2, S.detenidoE), blink: blinkAt(t, 1) || win(t, muerde + .05, muerde + .3), quack: hablaTP('ramiro', t) || win(t, muerde - .3, muerde), ...(RA.mueve ? waddle(t) : {}) };
      royRamiroRR(put_, tw, f, x, z, { flip: true, y: win(t, muerde, muerde + .12) ? 2 : 0, after: (id, ff) => { if (enMano.ramiro) royPorcionManoRR(id, ff, x, 0, z, { flip: true, mordida: mord.ramiro, fruta: 3 });
        if (saca > 0 && guarda < 1) { const A = [x - 22, 25, z - 3], B = [x - 3, 16, z - 3], q = guarda > 0 ? arcoCB(A, B, guarda, 9) : [A[0], A[1] + (1 - saca) * -4, A[2]]; royHabaRR(q[0], q[1], q[2], 1.5, { rot: t * 3 * (guarda > 0 ? 1 : 0), brillo: win(t, S.haba, S.habaE) ? .6 + .4 * Math.sin(t * 9) : 0 }); }
        royDestelloRR(t, S.guarda + 1.2, x - 3, 16, z - 4, 1.2); } }); }
    /* Pipa: la figurita en la mano, la corona puesta, la corona en la mano */
    { const x = PIP.x, z = PIP.z, f = { noHat: t > S.corona + .85, happy: (win(t, S.figurita - .4, S.abre + 1.0) || t < S.novamas) && !asombro, wide: win(t, S.abre + 1.05, S.fundador), sad: t > S.fe, tears: t > S.erayo + .3 && t < S.galope, ...(PIP.mueve ? andarTP(t, .11) : {}) }, y = PIP.mueve ? Math.abs(Math.sin(t * 14 + 1)) * 3 : salto(x) * (t > S.figurita - .4 ? 1 : .6);
      vecTP(put_, tw, 'pipa', f, x, z, { flip: PIP.mueve, y, after: () => { if (enMano.pipa && t < S.figurita - .5) royPorcionManoRR('pipa', f, x, y, z, { flip: false, mordida: mord.pipa, fruta: 2 });
        if (conCorona) royCoronaRR('pipa', f, x, y, z, { ladeada: t < S.capa ? .5 : 0 });
        if (t >= S.erayo + 1.0) { const q = quita < 1 ? arcoCB([x, 56, z - 3], [x - 26, 22, z - 4], quita, 8) : [x - 26, 22, z - 4]; royCoronaMundoRR(q[0], q[1], q[2], 1.1, { rot: -.5 * quita }); }
        if (z - CAM.z > 16 && win(t, S.capa - .2, S.capaE)) brilloOjosCB('pipa', f, x, y, z, t); } }); }
    /* el Rey: en la mano de Pipa, por el aire, en el azúcar, por el aire hasta sus cojines */
    if (R && !montado) { const [x, y, z] = R.p, zs = R.en === 'mano' || R.en === 'aire' ? P.pipa[1] - 1.2 : 468.4, bote = R.en === 'roscon' ? Math.max(0, Math.sin(clamp((t - S.salta - .8) / .3) * PI)) * 2 : 0;
      vecTP(put_, tw, 'rey', reyF, x, z, { y: y + bote + (R.en === 'mano' ? salto(P.pipa[0]) : 0), zs, shadow: false, flip: R.en === 'aire2' });
      if (R.en === 'aire' || R.en === 'aire2') put_(zs + .1, () => royEstelaRR(t, t2 => { const q = royReyPosRR(t2, S); return q && q.en === R.en ? q.p : null; }, R.en === 'aire2' ? 14 : 9, .035, R.en === 'aire2' ? 2.6 : 1));
      put_(468.3, () => royAzucarRR(t, S.salta + .8, P.REY[0], P.REY[1], P.REY[2])); }
    /* Severino junto al atril, con su segundero; el Conde en su caño */
    { const [x, z] = P.severino, f = { ...cara('severino'), sad: t > S.dice - .3, wide: quieto || win(t, tPara + 1.2, S.meparo), card: win(t, S.fe + 1.2, S.erayo) || win(t, S.meparo + 2.2, S.sino) }, a = t - tPara,
        aB = t - S.paran, ang = a < 0 ? Math.floor(aB) * TAU / 60 + .05 * Math.exp(-((aB % 1 + 1) % 1) * 14) : a < 1.6 ? Math.sin(a * 46) * .07 * (1 - a / 1.6) : 0;
      vecTP(put_, tw, 'severino', f, x, z, { flip: true, after: () => roySegunderoRR(f, x, 0, z, ang, { flip: true }) }); }
    { const [x, z] = P.conde, da = win(t, S.nosirve + .9, S.sino); vecTP(put_, tw, 'conde', { bares: 60, fizz: 1, ph: Math.floor(tw * 6) % 4, wide: win(t, S.galope, S.congas), angry: win(t, S.porfavor - .2, S.nosirveE), happy: t < S.abre }, x, z, { flip: da ? false : true }); }
    /* los demás: los de la derecha se apartan cuando pasa la silla */
    for (const [id, x, z, dz] of ROY_GENTE_RR) { const d = dz ? seApartan(x, dz) : 0; vecTP(put_, tw, id, { ...cara(id), ...(d > .02 * Math.abs(dz) && d < .98 * Math.abs(dz) ? andarTP(t, .12) : {}) }, x, z + d, { flip: x > M.x, y: salto(x) }); }
    /* la silla: al galope, el salto, y aparcada con el Rey en sus tres cojines */
    if (SI) { const K = ROY_SILLA_RR, o = { cojines: 3, ...SI.o };
      if (SI.parada) { const cae = clamp((t - S.monta - 1.6) / .5), piso = d => { const a = (t - d) / .5; return a > 0 && a < 1 ? a : 0; }, ahueca = Math.max(...[.4, .75, 1.1].map(d => Math.sin(clamp((t - S.monta - d) / .26) * PI)));
        /* ahueca los cojines (tres botes), el Rey cae encima, y un pisotón por decreto */
        o.sentada = Math.max(Math.sin(cae * PI) * .4, ahueca * .3); o.pisoton = piso(S.decreto1 - .35) || piso(S.decreto2 - .35) || piso(S.nopide + .9);
        if (montado) o.rey = { ...reyF, azucar: false, talk: hablaTP('rey', t), blink: blinkAt(tw, 9) }; }
      roySillaRR(tw, put_, SI.x, SI.y, SI.z, o);
      if (typeof sillaPolvoRR === 'function') { for (let n = 0; n < 11; n++) { const t0 = S.galope + .1 + n * .17, s0 = roySillaEstRR(t0, S); if (t > t0 && t < t0 + 1 && s0) put_(s0.z - 30, () => sillaPolvoRR(t, t0, s0.x + 20, s0.z, 1)); }
        for (const [t0, x, z, k] of [[S.galope + K.F, K.XF, K.ZF, 1.3], [S.galope + K.S, T.x - 16, K.ZC, 1.6], [S.galope + K.S, T.x + 16, K.ZC, 1.6]]) if (t > t0 && t < t0 + 1.2) put_(z - 30, () => sillaPolvoRR(t, t0, x, z, k)); } }
    /* el Rey cae en los cojines: un ¡tin! */
    put_(T.z - 40, () => royDestelloRR(t, S.monta + 1.6, T.x, P.REYY + 8, T.z - 10, 3));
  } });
  if (quieto) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(150,160,180,.16)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, { tone: [255, 238, 216], vig: .45 });
  /* el montaje de miradas, en cinemascope */
  royBandasRR(pulsoTP(t, S.miradas - .1, S.paso, .15, .15));
  /* el inserto del haba, las onomatopeyas y los sellos */
  royHabaInsRR(t, pulsoTP(t, muerde + .3, S.haba + .05, .15, .15));
  if (t > muerde) onomaGO(t, muerde + .02, '¡CRAC!', .5, .24, '255,236,150');
  if (t > S.galope + ROY_SILLA_RR.S) onomaGO(t, S.galope + ROY_SILLA_RR.S, '¡CATACLOC!', .5, .24, '255,236,150');
  royDecretoRR(t, S.decreto1 + .05, 1, 'PÁRENSE LOS RELOJES'); royDecretoRR(t, S.decreto2 + .05, 2, 'HOY ES 6 DE ENERO');
  if (t > tPara && t < tPara + .9) onomaGO(t, tPara + .22, 'CLOC.', .72, .5, '236,226,204');
  /* entra por corte (la escena del bando sigue aquí sin fundir) y sale a negro: el día siguiente es el mismo día */
  if (t > S.END - .9) fadeTo('#000', seg(t, S.END - .9, S.END - .05)); }
/* ---------- 6 DE ENERO (BIS) Y (TER) ---------- */
const BIS_RR = { bruno: [-150, 470], regalo: [-88, 466], clemencia: [-20, 545], teo: [-415, 565], rosa: [-290, 620], ramiro: [150, 620], lina: [275, 650], severino: [340, 765], conde: [380, 930], pipa: [-760, 455], tito: [-880, 455], fermin: [-1000, 560],
  beige: [-1320, 700], tarifa: [-620, 860], prospero: [1310, 720], valeria: [1080, 620], hortensia: [1000, 800], becarios: [[620, 520], [760, 560], [900, 520]], avisa: [-1125, 550],
  /* (ter): la fila por orden alfabético (los que acaban en un cajón; su sitio y el de Beige salen de PZRR.CAJONERAS) y la corte del Rey detrás de la fuente */
  FILA: ['anselmo', 'bruno', 'clemencia', 'fermin', 'hortensia', 'lina', 'severino', 'tito'], FDX: 115, FZ: 630, prosperoT: [-300, 1440], pipaT: [90, 1420], ramiroT: [210, 1440] };
const BIS_DENTRO_RR = { A: 'anselmo', B: 'bruno', C: 'clemencia', F: 'fermin', H: 'hortensia', L: 'lina', S: 'severino', T: 'tito' };
/* cuándo llega cada cajonera a su sitio: entran resbalando desde la izquierda, la de más a la derecha primero, las dos filas a la vez */
const bisLlegaRR = (S, i) => S.cajones + .3 + (8 - i % 9) * .28 + (i < 9 ? 0 : .12);
function bisCajoneraRR(x, z, o = {}) { if (typeof cajoneraRR === 'function') { cajoneraRR(x, z, o); return; } if (z - 30 - CAM.z < 20) return; box3({ x0: x - 22, x1: x + 22, y0: -132, y1: 0, z0: z - 30, z1: z + 30 }, { front: [150, 154, 160], top: [176, 180, 186], left: [120, 124, 130], right: [120, 124, 130] }); }
/* una nubecilla de polvo (una cajonera que frena, un vecino archivado) */
function bisPuffRR(t, t0, x, y, z, k = 1) { const a = (t - t0) / .45; if (a < 0 || a > 1 || z - CAM.z < 30) return; const s = PS(z) * k; for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + .4, p = PJ(x + Math.cos(an) * 26 * a * k, -(y + Math.sin(an) * 12 * a * k + 10 * a * k), z); ctx.fillStyle = `rgba(236,232,224,${.7 * (1 - a)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (5 + 7 * a) * s, 0, TAU); ctx.fill(); } }
/* un regalo envuelto: la caja, la cinta, la tapa con su lazo (o.abre 0…1: la tapa salta a un lado) y, con o.rotulo, la etiqueta que dice lo que hay dentro (o.et 0…1) */
function bisRegaloRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 30) return; const w = 15 * k, h = 20 * k, d = 12 * k, col = o.col || [200, 52, 60], dk = col.map(c => c * .7), lt = col.map(c => Math.min(255, c + 34)), cin = o.cinta || [250, 216, 96], ab = clamp(o.abre ?? 0), s = PS(z - d);
  const cinta = (x0, ya, yb, zz, hw) => { const P = poly3([[x0 - hw, -yb, zz], [x0 + hw, -yb, zz], [x0 + hw, -ya, zz], [x0 - hw, -ya, zz]]); if (P) { ctx.fillStyle = cssc(cin); ctx.fill(P); } };
  box3({ x0: x - w, x1: x + w, y0: -(y + h), y1: -y, z0: z - d, z1: z + d }, { front: col, top: [64, 36, 40], left: dk, right: dk }); cinta(x, y, y + h, z - d - .2, 2.6 * k);
  const L = ab <= 0 ? [x, y + h, z] : arcoCB([x, y + h, z], [x + 40 * k, y, z + 2], ab, 28 * k), lw = w + 1.5 * k, ld = d + 1.5 * k;
  box3({ x0: L[0] - lw, x1: L[0] + lw, y0: -(L[1] + 6 * k), y1: -L[1], z0: L[2] - ld, z1: L[2] + ld }, { front: lt, top: lt, left: col, right: col }); cinta(L[0], L[1], L[1] + 6 * k, L[2] - ld - .2, 2.6 * k);
  { const p = PJ(L[0], -(L[1] + 6 * k), L[2] - d * .4); ctx.fillStyle = cssc(cin); for (const sg of [-1, 1]) { ctx.beginPath(); ctx.ellipse(p[0] + sg * 5 * k * s, p[1] - 3.2 * k * s, 5 * k * s, 3.2 * k * s, sg * -.5, 0, TAU); ctx.fill(); } ctx.fillStyle = cssc(cin.map(c => c * .8)); ctx.fillRect(p[0] - 1.7 * k * s, p[1] - 3.4 * k * s, 3.4 * k * s, 3.4 * k * s); }
  if (o.rotulo && (o.et ?? 1) > 0) { const p = PJ(x, -(y + h * .5), z - d - .4), a = clamp(o.et ?? 1), e = lerp(1.6, 1, a); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.06); ctx.scale(e, e); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-19 * k * s, -7.5 * k * s, 38 * k * s, 15 * k * s);
    ctx.strokeStyle = 'rgb(60,60,70)'; ctx.lineWidth = Math.max(.6, .6 * s); ctx.strokeRect(-19 * k * s, -7.5 * k * s, 38 * k * s, 15 * k * s); ctx.fillStyle = 'rgb(40,40,50)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 ${5 * k * s}px "Space Mono", monospace`; ctx.fillText(o.rotulo, 0, -1.8 * k * s); ctx.font = `${2.9 * k * s}px "Space Mono", monospace`; ctx.fillText('SIN SORPRESA', 0, 3.8 * k * s); ctx.restore(); } }
/* los mismos calcetines de ayer, colgando de (x, y, z) */
function bisCalcetinesRR(x, y, z, k = 1, rot = 0) { if (z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  for (const dx of [-5, 4]) { ctx.fillStyle = 'rgb(30,26,34)'; ctx.fillRect((dx - 3.2) * s, -.7 * s, 6.4 * s, 17.4 * s); ctx.fillRect((dx - 3.2) * s, 10.3 * s, 10.9 * s, 6.4 * s); ctx.fillStyle = 'rgb(74,134,196)'; ctx.fillRect((dx - 2.5) * s, 0, 5 * s, 16 * s); ctx.fillRect((dx - 2.5) * s, 11 * s, 9.5 * s, 5 * s);
    ctx.fillStyle = 'rgb(240,240,236)'; ctx.fillRect((dx - 2.5) * s, 0, 5 * s, 2.2 * s); ctx.fillStyle = 'rgb(214,70,70)'; ctx.fillRect((dx - 2.5) * s, 4.4 * s, 5 * s, 1.4 * s); ctx.fillRect((dx - 2.5) * s, 7.4 * s, 5 * s, 1.4 * s); }
  ctx.restore(); }
/* el rodillo de pintar la cuadrícula, en la mano de un becario que corre hacia la derecha */
function bisRodilloRR(x, z) { if (z - CAM.z < 30) return; const a = PJ(x + 14, -30, z - 2), b = PJ(x + 42, -3, z - 2), s = PS(z); ctx.strokeStyle = 'rgb(120,90,60)'; ctx.lineWidth = Math.max(1, 1.8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(248,248,242)'; ctx.fillRect(b[0] - 2 * s, b[1] - 3 * s, 13 * s, 6 * s); ctx.fillStyle = 'rgb(196,196,192)'; ctx.fillRect(b[0] - 2 * s, b[1] + 1.4 * s, 13 * s, 1.6 * s); }
function sceneBisRR(t) { T_TP = t; SOL.on = 0; const S = RRBIS, B = BIS_RR, T = PZRR.TRONO, RY = ROY_RR.REYY, ter = t >= S.ter + .7;
  /* las cajoneras, donde diga la plaza: la primera columna, el paso entre columnas, la última; la fila de vecinos entre las dos filas y Beige a la derecha de la última */
  const CJ = PZRR.CAJONERAS, C0 = CJ[0].x, CDX = CJ[1].x - C0, CN = CJ[8].x, FX0 = C0 + 380, beigeT = [CN + 120, 445];
  /* el Rey en su silla: cada decreto, un pisotón */
  const piso = d => { const a = (t - d) / .5; return a > 0 && a < 1 ? a : 0; }, pisoton = piso(S.decreto3 - .35) || piso(S.decreto4 - .35) || piso(S.decreto5 - .35),
    reyF = { talk: hablaTP('rey', t), blink: blinkAt(t, 9), cetro: win(t, S.decreto3, S.decreto3E) || win(t, S.decreto4, S.decreto4E) || win(t, S.decreto5, S.decreto5E), happy: win(t, S.sorpresas, S.bu) || win(t, S.rejilla, S.cumple) };
  /* (bis) el regalo de Bruno, el roscón que suena a madera, el becario que avisa */
  const abre = seg(t, S.abre + .3, S.abre + .8), saca = sm(seg(t, S.abre + .9, S.abre + 1.6)), toc = [S.toc + .2, S.toc + .52, S.toc + .84], llega = sm(seg(t, S.sorpresas + .9, S.bu - .25)), bx = lerp(-1620, B.avisa[0], llega), bu = t > S.buE - .5 && t < S.buE + .1;
  /* (ter) los bandos, las cajoneras y la cuadrícula */
  const decretos = !ter ? (t > S.decreto3 + 1.7 ? 3 : 2) : t > S.decreto5 + 1.7 ? 5 : t > S.decreto4 + 1.7 ? 4 : 3, llegadas = PZRR.CAJONERAS.map((_, i) => bisLlegaRR(S, i)), todas = t >= S.cajones + 2.7, rej = seg(t, S.rectas + .1, S.rectas + 2.7), xRej = lerp(-2400, 2400, rej);
  const wide = cEnc(-300, 760, .8, -160, 40, -200, -180), bruCU = cuTP('bruno', B.bruno[0] + 30, B.bruno[1], 1.25, { d: 220 }), teoM = cuTP('teo', B.teo[0] - 30, B.teo[1], 1.2, { d: 200 }),
    tronoM = cEncXCB(T.x, T.z, 4.4, -105, 50, 300, 1160, -125), tronoM2 = cEncXCB(T.x, T.z, 5.2, -105, 50, 300, 1160, -125), reySil = cEncXCB(T.x, T.z, 24, -(RY + 7.5), 60, 200, 1300, -(RY + 10)), reySilX = cEncXCB(T.x, T.z, 34, -(RY + 8.5), 50, 200, 1300, -(RY + 10)),
    becCam = cEnc(825, 540, 3.3, -40, 40, 180, -85), buCam = cEnc(-1092, 555, 3.3, -36, 50, 300, -66), ferCU = cuTP('fermin', ...B.fermin, 1.5, { d: 200 }),
    terWide = cEnc(-750, 760, .62, -160, 50, -300, -230), cajCam = cEnc(C0 + 620, 630, 1.1, -100, 40, -260, -210), beiCaj = cEnc(CN - 10, 470, 2.5, -70, 50, 60, -110), beiCU = cuTP('beige', ...beigeT, 1.3, { d: 250, dx: -20 }),
    rejCam = cEnc(-100, 900, .85, -150, 70, -380, -300), corte = cEncXCB(-48, 1445, 3.1, -80, 90, 240, 1250, -125), pipRey = cEncXCB(105, 1450, 4.0, -70, 60, 240, 1260, -110), pipRam = cEncXCB(150, 1430, 5.4, -40, 60, 240, 1270, -75),
    tronoL = cEncXCB(T.x, T.z, 3.6, -70, 70, -300, 1160, -125), ramUp = cuTP('ramiro', ...B.ramiroT, 1.6, { d: 160 }), torre = cEnc(0, 1798, 1.05, -1650, 0, 600, -200);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.otravez, wide]])], [S.otravez, bruCU], [S.duro, teoM], [S.decreto3, t2 => royCamKeysRR(t2, [[S.decreto3, tronoM], [S.decreto3E, tronoM2]])], [S.sorpresas, becCam], [S.bu - .5, buCam], [S.avisar, ferCU],
    [S.ter + .7, t2 => camKeys(t2, [[S.plaza2 - .5, push(terWide, .95)], [S.decreto4, terWide]])], [S.decreto4, tronoL], [S.cajones, cajCam], [S.alfabetico, beiCaj], [S.mal, beiCU], [S.decreto5, reySil], [S.rectas, rejCam], [S.parece, corte], [S.rejilla, reySil],
    [S.cumple, pipRey], [S.previsto, reySilX], [S.cuando, pipRam], [S.mira, ramUp], [S.mira + 1.3, t2 => camKeys(t2, [[S.mira + 1.3, torre], [S.END, push(torre, 1.12)]])]]));
  fill('#000');
  plazaRR(t, { dia: ter ? 'ter' : 'bis', decretos, cajones: ter && todas ? 1 : 0, rejilla: ter ? rej : 0, silla: null, kiosco: typeof lolaKioscoCB === 'function' ? () => lolaKioscoCB(t, {}) : undefined,
    cajon: (C, i) => { const quien = BIS_DENTRO_RR[C.letra], t0 = S.cajones + 2.72 + (i % 9) * .04; return quien ? { abierto: sm(seg(t, t0, t0 + .4)), dentro: quien } : {}; },
    items: put_ => {
      roySillaRR(t, put_, T.x, 0, T.z, { dir: 0, cojines: 3, rey: reyF, pisoton });
      vecTP(put_, t, 'tarifa', {}, ...B.tarifa); vecTP(put_, t, 'conde', { bares: 60, fizz: 1, ph: Math.floor(t * 6) % 4, sad: true }, ...B.conde, { flip: true });
      { const k = ter ? 0 : Math.max(...toc.map(t0 => Math.sin(clamp((t - t0) / .22) * PI))); vecTP(put_, t, 'teo', { sad: true }, B.teo[0] - k * 10, B.teo[1], { flip: true }); vecTP(put_, t, 'rosa', { sad: true }, ...B.rosa, { flip: true }); }
      if (!ter) {
        /* Bruno abre el mismo regalo: los mismos calcetines */
        { const [x, z] = B.bruno, f = { happy: t < S.abre + 1.2, wide: win(t, S.abre + .8, S.abre + 1.6), sad: t > S.abre + 1.6 }, y = win(t, S.otravez, S.otravezE + .3) ? Math.max(0, Math.sin(t * 10)) * 8 : 0;
          vecTP(put_, t, 'bruno', f, x, z, { flip: false, y, after: () => { if (saca >= 1) bisCalcetinesRR(x + 31, 60, z - 3, 1, Math.sin(t * 2.2) * .08); } });
          put_(B.regalo[1] - 14, () => { bisRegaloRR(B.regalo[0], 0, B.regalo[1], 1, { abre }); if (saca > 0 && saca < 1) { const q = arcoCB([B.regalo[0], 18, B.regalo[1] - 2], [x + 31, 60, z - 3], saca, 14); bisCalcetinesRR(q[0], q[1], q[2], 1, (1 - saca) * .7); } }); }
        vecTP(put_, t, 'clemencia', { sad: t > S.calcetines }, ...B.clemencia, { flip: true });
        royRamiroRR(put_, t, {}, ...B.ramiro, { gala: false, flip: true }); vecTP(put_, t, 'lina', { sad: t > S.calcetines }, ...B.lina, { flip: true });
        { const [x, z] = B.severino, f = { sad: true }; vecTP(put_, t, 'severino', f, x, z, { flip: true, after: () => roySegunderoRR(f, x, 0, z, 0, { flip: true }) }); }
        vecTP(put_, t, 'pipa', { sad: true }, ...B.pipa, { flip: false }); vecTP(put_, t, 'tito', { sad: t > S.calcetines }, ...B.tito, { flip: false });
        for (const id of ['beige', 'prospero', 'valeria', 'hortensia']) vecTP(put_, t, id, id === 'prospero' ? { sash: true, sad: true } : {}, ...B[id], { flip: B[id][0] > 0 });
        /* Fermín y el becario que avisa antes de asustar */
        vecTP(put_, t, 'fermin', { worry: true, wide: win(t, S.bu + 1.2, S.buE), sad: t > S.buE }, ...B.fermin, { flip: llega > .5 });
        if (llega > 0) vecTP(put_, t, 'becarioA', llega < 1 ? andarTP(t, .16) : {}, bx, B.avisa[1], { flip: false, y: bu ? Math.abs(Math.sin((t - S.buE + .5) * 11)) * 8 : 0 });
        /* los becarios desenvuelven todos los regalos y les ponen la etiqueta de lo que llevan dentro */
        B.becarios.forEach(([x, z], i) => { const t0 = S.sorpresas + .35 + i * .6, ab = seg(t, t0, t0 + .45), et = seg(t, t0 + .55, t0 + .8); vecTP(put_, t, 'becario', {}, x, z, { flip: false, y: ab > 0 && ab < 1 ? Math.sin(ab * PI) * 6 : 0 });
          put_(z - 16, () => bisRegaloRR(x + 58, 0, z - 2, 1, { abre: ab, col: [[60, 120, 190], [70, 150, 96], [200, 52, 60]][i], rotulo: ['CALCETINES', 'CALCETINES', 'CARBÓN'][i], et })); });
      } else {
        /* la fila, por orden alfabético: cada vecino desaparece cuando llega la cajonera de su columna (y luego asoma por su cajón) */
        B.FILA.forEach((id, i) => { const x = FX0 + i * B.FDX, col = clamp(Math.round((x - C0) / CDX), 0, 8), t0 = llegadas[9 + col]; if (t < t0) { const f = { sad: true }; vecTP(put_, t, id, f, x, B.FZ, { flip: false, after: id === 'severino' ? () => roySegunderoRR(f, x, 0, B.FZ, 0) : undefined }); } else put_(B.FZ - 1, () => bisPuffRR(t, t0, x, 40, B.FZ, 1.4)); });
        if (!todas) PZRR.CAJONERAS.forEach((C, i) => { const t0 = llegadas[i], u = clamp((t - (t0 - .55)) / .55); if (u <= 0) return; const x = C.x - Math.pow(1 - u, 3) * 1200; put_(C.z - 30, () => bisCajoneraRR(x, C.z, { letra: C.letra })); if (u >= 1) put_(C.z - 31, () => bisPuffRR(t, t0, C.x - 28, 2, C.z - 30, .7)); });
        vecTP(put_, t, 'beige', { sad: t > S.alfabetico - .3 }, ...beigeT, { flip: true });
        vecTP(put_, t, 'prospero', { sash: true, sad: true }, ...B.prosperoT, { flip: false });
        { const [x, z] = B.pipaT, f = { sad: t > S.previsto + .8, tears: t > S.cuando + 1.2 }; vecTP(put_, t, 'pipa', f, x, z, { flip: t < S.cuando - .2 }); }
        royRamiroRR(put_, t, {}, ...B.ramiroT, { gala: false, flip: true });
        /* los becarios pintan la cuadrícula a la carrera */
        if (rej > 0 && rej < 1) for (const z of [400, 1380]) { const x = xRej + 16; vecTP(put_, t, 'becario', andarTP(t, .09), x, z, { flip: false, after: () => bisRodilloRR(x, z) }); }
      } } });
  postFx(t, ter ? { tone: [224, 226, 234], vig: .5 } : { tone: [246, 236, 222], vig: .5 });
  for (const [i, t0] of toc.entries()) if (t > t0) onomaGO(t, t0, '¡TOC!', .27 + i * .09, .34 - i * .06, '222,180,120');
  royDecretoRR(t, S.decreto3 + .05, 3, 'QUEDAN ABOLIDAS LAS SORPRESAS'); royDecretoRR(t, S.decreto4 + .05, 4, 'CADA COSA, A SU CAJÓN'); royDecretoRR(t, S.decreto5 + .05, 5, 'LAS CALLES, RECTAS');
  /* de (bis) a (ter): un fundido a negro entre un día y el mismo día */
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', Math.min(seg(t, S.ter + .15, S.ter + .65), 1 - seg(t, S.plaza2 - .45, S.plaza2 + .25))); if (t > S.END - 1.1) fadeTo('#000', seg(t, S.END - 1.1, S.END - .1)); }
