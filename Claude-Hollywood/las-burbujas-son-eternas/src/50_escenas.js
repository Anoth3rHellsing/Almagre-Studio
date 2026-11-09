/* =====================================================================
   LAS BURBUJAS SON ETERNAS · LAS ESCENAS DEL PRÓLOGO Y DE LOS ACTOS I Y II (agente D)
   El Club de la planta 100, los títulos, la plaza en fiesta (Aguas de Almagre), el agua con gas, la tarde con gas (la Ribera y el
   estanque), el expediente en A.L.M.A. y los preparativos al anochecer. Todo con sufijo CB; las cosas nuevas (burbujas, chorro, fuente
   nueva, vaso, barquito, glup, enjambre, paño) son del agente A (20_cosas.js) y el Club del agente B (22_club.js), según el contrato.
   ===================================================================== */
LOAD_MO.push(['Encendiendo A.L.M.A.…', () => almaPaint()], ['Bajando a la Ribera…', () => oriPaint()], ['Abriendo el parque del estanque…', () => parquePaint()]);
const CBD = {};
const corteCB = (t, c, d = .25) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
const fadesCB = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* un salto en arco de A a B (u 0…1): devuelve [x, y altura, z] */
const arcoCB = (A, B, u, h) => [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(clamp(u) * PI) * h, lerp(A[2], B[2], u)];
/* una tela (toalla, chubasquero…) en la mano de un sprite: un rectángulo doblado con un pliegue, medido con la caja real del sprite */
function telaManoCB(id, f, x, y, z, col, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * (o.dx ?? .5), hy = C.y + C.h * c * (o.dy ?? .55), w = (o.w ?? 5) * c, h = (o.h ?? 4) * c;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(hx - w / 2, hy - h / 2, w, h); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(hx - w / 2, hy - h / 2 + h * .45, w, c * .8); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(hx - w / 2, hy - h / 2, w, c * .6); ctx.restore(); T0(); return [hx, hy, c]; }
/* una taza de café pequeña en la mano (la de Fermín para Lina) */
function tazaManoCB(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .55, hy = C.y + C.h * c * .5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(246,242,232)'; ctx.fillRect(hx - 1.5 * c, hy - 1.5 * c, 3 * c, 3 * c); ctx.fillStyle = 'rgb(110,70,40)'; ctx.fillRect(hx - 1.2 * c, hy - 1.3 * c, 2.4 * c, .8 * c); ctx.strokeStyle = 'rgb(246,242,232)'; ctx.lineWidth = Math.max(1, c * .5); ctx.beginPath(); ctx.arc(hx + side * 1.7 * c, hy, c * .9, -1.2, 1.2); ctx.stroke();
  for (let i = 0; i < 2; i++) { const a = (T_TP * .6 + i / 2) % 1; ctx.fillStyle = `rgba(255,255,255,${.35 * (1 - a)})`; ctx.fillRect(hx + (i - .5) * c, hy - 2 * c - a * 3 * c, c * .6, c * .6); } ctx.restore(); T0(); }
/* un charco azulado en el suelo (bajo Ramiro, que gotea) */
function charcoCB(x, z, rx, rz, a = .55) { const p = PJ(x, -.4, z), s = PS(z); ctx.fillStyle = `rgba(120,160,210,${a})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * s, rz * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(230,244,255,${a * .5})`; ctx.beginPath(); ctx.ellipse(p[0] - rx * .3 * s, p[1] - rz * .2 * s, rx * .3 * s, rz * .25 * s, 0, 0, TAU); ctx.fill(); }
/* un sprite medio hundido: se recorta en pantalla por la línea del agua (yAgua = altura de la superficie), con los pies en y */
function clipAguaCB(id, f, x, y, z, yAgua, o = {}) { if (z - CAM.z < 15) return; const ly = pxFoot(x, yAgua, z)[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(-10, -10, W + 20, Math.max(0, ly + 10)); ctx.clip(); pxDraw(id, f, x, y, z, o); ctx.restore(); T0(); }
/* brillitos en los ojos (Pipa: «¡Qué bonita!») */
function brilloOjosCB(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 2; i++) { const k = .6 + .4 * Math.sin(t * 7 + i * 2), ex = C.x + (i - .5) * C.w * c * .5, ey = C.y + C.h * c * .25 - k * c; ctx.fillStyle = `rgba(255,255,230,${.9 * k})`; ctx.fillRect(ex - c * .6, ey - c * 1.4 * k, c * 1.2, c * 2.8 * k); ctx.fillRect(ex - c * 1.4 * k, ey - c * .6, c * 2.8 * k, c * 1.2); } ctx.restore(); T0(); }
/* ---------- EL CLUB (prólogo): un bar donde nadie bebe ---------- */
/* el prólogo es la bóveda de Don Caudal (la galería de «El Pato de Oro»), donde la Junta duerme presa en catres desde «Las goteras son eternas»;
   el Conde está en el rincón de lo custodiado, bajo su paño, con la etiqueta CUSTODIA · CLUB PLANTA 100 */
const CLB_D = { BAR: { x0: -650, x1: 200, z0: 1250, z1: 1330, top: 110 }, CONDE: { x: -560, z: 1180 }, MESA: { x: 380, z: 760 }, SOMBRAS: [[250, 610], [250, 910], [510, 910]], SILLA4: [520, 640], TABURETE: [-430, 1070],
  /* dónde queda cada cosa del sifón (cm desde los pies, aproximado: la cabeza cromada y el pitorro); se ajusta al sprite de A */
  CABEZA: 128, PITORRO: [30, 126] };
LOAD_MO.push(['Cerrando la bóveda de Don Caudal…', () => { if (typeof bovedaPaint === 'function') bovedaPaint(); }]);
/* un catre de campaña (bastidor de hierro, lona, almohada y una manta del color de cada uno) con la cabecera en z */
function catreBovCB(x, z, i) { const col = [[110, 40, 44], [70, 74, 92], [60, 84, 60]][i % 3]; box3({ x0: x - 70, x1: x + 70, y0: -36, y1: -28, z0: z - 22, z1: z + 70 }, { front: [86, 86, 92], top: [180, 172, 150], left: [70, 70, 76], right: [70, 70, 76] });
  for (const dx of [-66, 66]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: -28, y1: 0, z0: z - 20, z1: z - 14 }, { front: [60, 60, 66], left: [50, 50, 56], right: [50, 50, 56] });
  box3({ x0: x - 70, x1: x + 70, y0: -40, y1: -36, z0: z + 10, z1: z + 70 }, { front: col, top: col.map(c => Math.min(255, c + 24)), left: col, right: col }); box3({ x0: x - 40, x1: x + 40, y0: -46, y1: -36, z0: z + 54, z1: z + 70 }, { front: [226, 222, 210], top: [240, 236, 226] }); }
/* la etiqueta de cartón atada al sifón: CUSTODIA · CLUB PLANTA 100 */
function etiquetaCustodiaCB(x, z) { const p = PJ(x, -26, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.12); ctx.fillStyle = 'rgb(214,200,160)'; ctx.fillRect(-26 * s, -9 * s, 52 * s, 18 * s); ctx.strokeStyle = 'rgba(80,60,40,.8)'; ctx.lineWidth = Math.max(1, s); ctx.strokeRect(-26 * s, -9 * s, 52 * s, 18 * s);
  ctx.fillStyle = 'rgb(120,30,30)'; ctx.font = `700 ${6.5 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CUSTODIA', 0, -3.5 * s); ctx.fillStyle = 'rgb(50,40,30)'; ctx.font = `${4.6 * s}px "Space Mono", monospace`; ctx.fillText('CLUB · PLANTA 100', 0, 4 * s); ctx.restore(); }
/* qué sombra habla: la primera es la que se levanta y va a la barra */
const JUNTA_TURNO_CB = [0, 1, 0, 2, 0, 0, 1, 2, 1, 2, 1];
function juntaTurnoCB(t, S) { if (typeof DLG === 'undefined') return -1; const L = DLG.filter(d => d.who === 'junta' && d.t >= S.A && d.t < S.END); for (let i = 0; i < L.length; i++) if (t >= L[i].t - .1 && t < L[i].end + .2) return JUNTA_TURNO_CB[i] ?? i % 3; return -1; }
function sceneClubCB(t) { T_TP = t; SOL.on = 0; const S = CBCLB, C = CLB_D, va = sm(seg(t, S.club + .4, S.barra + 1.5)), A0 = C.SOMBRAS[0], sx = lerp(A0[0], C.TABURETE[0], va), sz = lerp(A0[1], C.TABURETE[1], va), anda = va > 0 && va < 1,
    tapado = 1 - seg(t, S.pano + .2, S.pano + 1.0), lever = Math.sin(clamp((t - S.palanca - .1) / .7) * PI), turno = juntaTurnoCB(t, S), hablaJ = hablaTP('junta', t);
  const wide = cEnc(-60, 900, .9, -150, 50, 100, -170), mesa = cEnc(380, 780, 1.5, -100, 60, 260, -130), mesa2 = cEnc(380, 800, 1.9, -90, 60, 360, -120), silla = cEnc(CLB_D.CONDE.x, CLB_D.CONDE.z, 2.2, -70, 60, CLB_D.CONDE.z - 520, -100), barra = cEnc(-300, 1290, 1.3, -120, 60, 700, -140),
    condeM = cuTP('conde', C.CONDE.x, C.CONDE.z, 1.2, { d: 420, cy: -10 }), condeCU = cuTP('conde', C.CONDE.x, C.CONDE.z, 2.0, { d: 340, cy: -30 }), monoculo = cuTP('conde', C.CONDE.x, C.CONDE.z, 3.0, { d: 320, cy: -45, dx: -10 }), palanca = cuTP('conde', C.CONDE.x, C.CONDE.z, 2.2, { d: 340, cy: -24, dx: 24 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.aguas, wide]])], [S.aguas, mesa], [S.nada, mesa2], [S.luz, mesa], [S.agua, mesa2], [S.club, mesa], [S.club + .9, silla], [S.barra, barra], [S.pano, condeM], [S.lleno, monoculo], [S.sesenta, condeM], [S.copa, t2 => camKeys(t2, [[S.copa, condeM], [S.nobebe, push(condeM, 1.08)]])],
    [S.nobebe, mesa2], [S.lose, condeM], [S.singas, mesa], [S.vulgar, condeCU], [S.entero, mesa2], [S.burbuja, mesa], [S.despues, condeM], [S.serviremos, mesa2], [S.palanca, palanca], [S.gusto, condeCU], [S.cajon, wide]]));
  fill('#000');
  drawGaleria(t, { statue: false, clock: '23:00', items: put_ => {
    /* los catres de la Junta, con su manta */ C.SOMBRAS.forEach(([x, z], i) => put_(z + 40, () => catreBovCB(x, z, i)));
    /* la etiqueta de la custodia, en el suelo junto al sifón */ put_(C.CONDE.z - 30, () => etiquetaCustodiaCB(C.CONDE.x + 70, C.CONDE.z - 30));
    /* las tres sombras: la primera se levanta y va a la barra */
    C.SOMBRAS.forEach(([x, z], i) => { const xx = i ? x : sx, zz = i ? z : sz, sen = i ? 40 : lerp(40, 0, clamp(va * 4)); actor(put_, 'junta', { talk: hablaJ && turno === i }, xx, sen + (anda ? Math.abs(Math.sin(t * 9)) * 3 : 0), zz, { shadow: false, flip: i === 0 && va > 0 && va < 1 ? true : i === 2, noMark: turno !== i, zs: zz - 6 }); });
    /* el Conde detrás de la barra, con el paño encima hasta que la sombra lo levanta */
    vecTP(put_, t, 'conde', { tapado, bares: 60, fizz: t > S.vulgar - .3 && t < S.vulgarE ? 2 : 1, ph: Math.floor(t * 6) % 4, lever, angry: win(t, S.vulgar - .2, S.vulgarE), sad: win(t, S.copa, S.copaE), happy: t > S.gusto - .2, talk: hablaTP('conde', t) }, C.CONDE.x, C.CONDE.z, { shadow: false, after: () => { if (t > S.palanca + .15) enjambreCB(t, S.palanca + .15, C.CONDE.x + C.PITORRO[0], C.PITORRO[1], C.CONDE.z - 4, { n: 4, dur: 1.3, seed: 3, vel: .6 }); } });
  } });
  postFx(t, { tone: [150, 150, 176], vig: .85 }); fadesCB(t, S, 1.2, .8); }
/* ---------- TÍTULOS: un vaso en la oscuridad y una columna de burbujas que escribe el título ---------- */
const TITULO_CB = 'LAS BURBUJAS SON ETERNAS';
/* una burbuja en pantalla (px): aro fino iridiscente, dos brillos, velo leve */
function burbujaPantCB(x, y, r, a = 1, ph = 0) { if (a <= .01 || r < 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(x, y, r * .6, x, y, r); g.addColorStop(0, 'rgba(200,230,255,0)'); g.addColorStop(.85, 'rgba(200,230,255,.08)'); g.addColorStop(1, 'rgba(255,255,255,.2)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.lineWidth = Math.max(1, r * .08); for (let k = 0; k < 6; k++) { ctx.strokeStyle = `hsla(${(k * 60 + ph * 57) % 360},85%,78%,.75)`; ctx.beginPath(); ctx.arc(x, y, r * .96, ph + k * TAU / 6, ph + (k + 1.05) * TAU / 6); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, r * .1); ctx.beginPath(); ctx.arc(x, y, r * .72, PI * 1.1, PI * 1.45); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r * .7, PI * .15, PI * .3); ctx.stroke(); ctx.restore(); T0(); }
function sceneTitulosCB(t) { T_TP = t; const S = CBTTL, a = t - S.A, k = insK(); fill('#07090f');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2, cy = H * .8, s = 2.2 * k;
  /* el charco de luz y el vaso */ { const g = ctx.createRadialGradient(cx, cy - 20 * k, 0, cx, cy - 20 * k, 340 * k); g.addColorStop(0, 'rgba(190,220,255,.22)'); g.addColorStop(1, 'rgba(190,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = 'rgba(150,200,240,.16)'; ctx.beginPath(); ctx.moveTo(-34 * s, -78 * s); ctx.lineTo(34 * s, -78 * s); ctx.lineTo(28 * s, 0); ctx.lineTo(-28 * s, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(120,180,230,.3)'; ctx.beginPath(); ctx.moveTo(-32 * s, -46 * s); ctx.lineTo(32 * s, -46 * s); ctx.lineTo(28 * s, 0); ctx.lineTo(-28 * s, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(230,245,255,.85)'; ctx.lineWidth = 2.2 * k; ctx.beginPath(); ctx.moveTo(-34 * s, -78 * s); ctx.lineTo(-28 * s, 0); ctx.lineTo(28 * s, 0); ctx.lineTo(34 * s, -78 * s); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -78 * s, 34 * s, 5 * s, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -46 * s, 32 * s, 4 * s, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(-24 * s, -66 * s); ctx.lineTo(-20 * s, -12 * s); ctx.stroke(); ctx.restore();
  /* el título: cada letra se revela cuando llegan sus burbujas */
  const font = `${150 * k}px "Bebas Neue", sans-serif`; ctx.font = font; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const tw = ctx.measureText(TITULO_CB).width, x0 = cx - tw / 2, ty = H * .3, L = [];
  { let x = x0; for (const ch of TITULO_CB) { const w = ctx.measureText(ch).width; L.push([ch, x + w / 2, w]); x += w; } }
  const letras = L.map((_, i) => i).filter(i => L[i][0] !== ' '), N = 60, rev = new Array(L.length).fill(0);
  for (let i = 0; i < N; i++) { const t0 = .9 + i * .068, u = (a - t0) / 1.7; if (u < 0) continue; const j = letras[Math.floor(hsh(i, 11) * letras.length)], [, lx] = L[j], jit = (hsh(i, 12) - .5) * 60 * k, ux = sm(clamp(u)), bx = lerp(cx + Math.sin(a * 5 + i) * 10 * k, lx + jit, ux), by = lerp(cy - 60 * s, ty + (hsh(i, 13) - .5) * 70 * k, clamp(u)), r = (7 + hsh(i, 14) * 9) * k;
    if (u < 1) burbujaPantCB(bx, by, r, 1, a * 1.5 + i); else { const v = clamp((u - 1) / .6); rev[j] = Math.max(rev[j], v); burbujaPantCB(bx, by - v * 10 * k, r * (1 + v * .4), 1 - v, a * 1.5 + i); } }
  /* burbujaPantCB deja la transformación movida: sin esto las letras salían desplazadas mientras se escribían */ ctx.setTransform(1, 0, 0, 1, 0, 0);
  const todo = clamp((a - 6.6) / .8); ctx.font = font; ctx.textAlign = 'center';
  L.forEach(([ch, lx], j) => { if (ch === ' ') return; const al = Math.max(rev[j], todo); if (al <= 0) return; ctx.globalAlpha = al; ctx.fillStyle = 'rgb(214,236,255)'; ctx.fillText(ch, lx, ty); ctx.globalAlpha = al * .5; ctx.fillStyle = 'rgb(255,255,255)'; ctx.fillText(ch, lx, ty - 2 * k); }); ctx.globalAlpha = 1;
  /* la burbuja grande que sube del vaso y revienta: «una de Ramiro Lagos» */
  const ub = clamp((a - 7.0) / 1.5), pop = clamp((a - 8.6) / .4), gx = cx + Math.sin(a * 2) * 14 * k, gy = lerp(cy - 60 * s, H * .44, sm(ub)), gr = (20 + 44 * ub) * k;
  if (ub > 0 && pop < 1) burbujaPantCB(gx, gy, gr, 1 - pop, a);
  if (pop > 0 && pop < 1) { ctx.fillStyle = `rgba(214,236,255,${1 - pop})`; for (let i = 0; i < 10; i++) { const an = i / 10 * TAU, d = gr * (1 + pop * 1.6); ctx.beginPath(); ctx.arc(gx + Math.cos(an) * d, gy + Math.sin(an) * d + pop * pop * 60 * k, (3 - pop * 2) * k, 0, TAU); ctx.fill(); } }
  if (pop >= 1 || a > 8.9) { ctx.globalAlpha = clamp((a - 8.8) / .6); ctx.font = `600 ${46 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(236,140,176)'; ctx.textAlign = 'center'; ctx.fillText('una de Ramiro Lagos', cx, H * .44); ctx.globalAlpha = 1; }
  ctx.globalAlpha = clamp(a / .6) * (1 - clamp((a - 4.0) / .5)); ctx.fillStyle = 'rgb(200,200,210)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('ALMAGRE STUDIOS PRESENTA', cx, H * .1);
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- LA PLAZA: Aguas de Almagre (la fiesta) y Con gas ---------- */
/* una cámara descentrada: la cámara en (cx, cy, cz) y el sujeto (xs, z) centrado con tx (para mirar al Conde sin la columna de la fuente delante) */
const cEncXCB = (xs, z, ps, yc, sy, cx, cz, cy) => ({ x: cx, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps, tx: -(xs - cx) * ps });
const PLZ_CB = { prospero: [0, 760], llave: [-380, 920], rueda: [-300, 1000], pipa: [-170, 740], barquito: [-100, 830], ramiro: [-260, 620], rosa: [-380, 640], lina: [380, 620], fermin: [470, 640],
  tarifa: [-620, 720], severino: [-900, 700], hortensia: [760, 780], tetera: [-520, 960], lola: [-1500, 1250], conde: [0, 1500], AGUA: 48 };
const GENTE_CB = [['teo', -1200, 560], ['valeria', -1080, 600], ['bruno', -1250, 760], ['beige', -1100, 880], ['tempano', -1350, 900], ['tito', 1400, 620], ['anselmo', 1150, 580], ['clemencia', 1000, 620], ['botones', 1250, 700], ['secamanos', 1000, 860], ['duplex', 1200, 900], ['caudal', 1400, 880]];
/* Lola en el quiosco con la radio (se dibuja dentro del quiosco, antes de sus columnas) */
function lolaKioscoCB(t, f = {}) { const [x, z] = PLZ_CB.lola; pxDraw('lola', { phones: true, blink: blinkAt(t, 5), ...f }, x, 70, z, { flip: false }); radioTP(t, x + 70, 70, z - 10, 1.1, 1); posMark('lola', x, 70, z, ALTO.lola ?? 84); }
/* la altura de la escalinata del Ayuntamiento en z (tres peldaños de 18) */
const escalonCB = z => z > 1754 ? 54 : z > 1708 ? 36 : z > 1662 ? 18 : 0;
/* la bandeja de vasos de Don Tarifa (delante de él, a la altura de la ranura) */
function bandejaTarifaCB(t, x, z, n = 3) { const y = 96, p = PJ(x, -y, z - 24), s = PS(z - 24); ctx.fillStyle = 'rgb(176,176,184)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 26 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(130,130,140)'; ctx.fillRect(p[0] - 26 * s, p[1], 52 * s, 2 * s);
  for (let i = 0; i < n; i++) vasoCB(x + (i - (n - 1) / 2) * 16, y + 1, z - 26, .9, { lleno: 0 }); }
function sceneFiestaCB(t) { T_TP = t; SOL.on = 0; const S = CBFIE, P = PLZ_CB, vit = win(t, S.aplauso, S.aplauso + 2.2) || t > S.vitores, water = seg(t, S.chorro, S.chorro + 1.6),
    compra = sm(seg(t, S.vasos + .2, S.vasos + 1.9)), vuelve = sm(seg(t, S.vaso + 1.2, S.vaso + 2.4)), rx = lerp(lerp(P.ramiro[0], -500, compra), P.ramiro[0], vuelve), rz = lerp(lerp(P.ramiro[1], 690, compra), P.ramiro[1], vuelve), anda = (compra > 0 && compra < 1) || (vuelve > 0 && vuelve < 1),
    moneda = clamp((t - S.vaso - .1) / .5), vasoMano = t > S.vaso + .5 && t < S.vaso + 1.9, sombrero = win(t, S.congas - .6, S.sombrero + .5), rosaPaso = sm(seg(t, S.sombrero - .3, S.sombrero + .2)) * (1 - sm(seg(t, S.sombrero + .8, S.sombrero + 1.2))),
    vaLlave = sm(seg(t, S.barco + .3, S.llave - .1)), px = lerp(P.prospero[0], P.llave[0], vaLlave), pz = lerp(P.prospero[1], P.llave[1], vaLlave), py = lerp(50, 0, clamp(vaLlave * 4)), llave = seg(t, S.llave + .3, S.chorro + .6), echa = seg(t, S.barquito + .3, S.barquito + .9);
  const wide = cEnc(0, 760, .8, -160, 40, -200, -180), pros = cuTP('prospero', ...P.prospero, .8, { y: 50, d: 340 }), tet = cuTP('tetera', ...P.tetera, 1.0, { d: 300, dx: 60 }), hor = cuTP('hortensia', ...P.hortensia, .9, { d: 300 }), sev = cuTP('severino', ...P.severino, .9, { d: 300 }), tar = cuTP('tarifa', ...P.tarifa, .7, { d: 340 }),
    compraCam = cEnc(-560, 700, 1.5, -80, 60, 300, -120), dos = cEnc(-320, 630, 1.9, -70, 60, 320, -110), ram = cuTP('ramiro', ...P.ramiro, 1.0, { d: 230 }), dosLF = cEnc(425, 630, 1.9, -70, 60, 320, -110), lin = cuTP('lina', ...P.lina, 1.0, { d: 240 }), pip = cEnc(-120, 790, 2.1, -50, 60, 470, -90),
    pipa = cuTP('pipa', ...P.pipa, 1.1, { d: 240, dx: 60 }), rueda = cuTP('prospero', ...P.llave, .9, { d: 300, dx: 80 }), fuente = cEnc(0, 1000, 1.1, -160, 20, 360, -160);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.luz, wide]])], [S.luz, pros], [S.propia, push(pros, 1.08)], [S.aplauso, wide], [S.manantial, tet], [S.gota, push(tet, 1.1)], [S.carpas, hor], [S.fe, sev], [S.vasos, tar], [S.vaso, compraCam], [S.congas, dos], [S.estanque, ram], [S.sombrero, dos], [S.azucar, dosLF], [S.gracias, lin], [S.barquito, pip], [S.barco, pipa], [S.llave, rueda], [S.chorro, fuente], [S.vitores, t2 => camKeys(t2, [[S.vitores, wide], [S.END, push(wide, 1.04)]])]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 12, fiesta: true, water, kiosco: () => lolaKioscoCB(t, { happy: true }), items: put_ => {
    fuenteNuevaCB(t, put_, { llave, gas: 0 });
    const salto = vit ? x => Math.max(0, Math.sin(t * 9 + x * .01)) * 10 : () => 0;
    vecTP(put_, t, 'prospero', { sash: true, happy: t < S.manantial || t > S.barco, ...(vaLlave > 0 && vaLlave < 1 ? andarTP(t) : {}) }, px, pz, { y: py, flip: vaLlave > 0 && vaLlave < 1 ? true : vaLlave >= 1 ? false : false });
    vecTP(put_, t, 'tetera', { happy: win(t, S.gota, S.carpas) || t > S.chorro }, ...P.tetera, { flip: true });
    vecTP(put_, t, 'hortensia', { happy: true }, ...P.hortensia, { flip: true });
    vecTP(put_, t, 'severino', { card: true }, ...P.severino, {});
    vecTP(put_, t, 'tarifa', { happy: true }, ...P.tarifa, { after: () => bandejaTarifaCB(t, ...P.tarifa, vasoMano || t > S.vaso + .5 ? 2 : 3) });
    /* Ramiro compra un vaso: la moneda vuela, el vaso en la mano y a la gabardina */
    const rf = ramTP(t, anda ? waddle(t) : {}); vecTP(put_, t, 'ramiro', rf, rx, rz, { flip: compra > 0 && vuelve < 1 ? false : true, y: 0, after: () => { placaTP(rx + 4, 20, rz - 1, 1); if (vasoMano) vasoManoCB('ramiro', rf, rx, 0, rz, { flip: false });
      if (moneda > 0 && moneda < 1) { const q = PJ(lerp(rx + 10, P.tarifa[0] + 10, moneda), -(30 + Math.sin(moneda * PI) * 40), rz - 2), s = PS(rz); ctx.fillStyle = 'rgb(250,210,80)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 3 * s, 3 * s * Math.abs(Math.cos(moneda * 12)) + .5, 0, 0, TAU); ctx.fill(); }
      if (sombrero && rosaPaso < .5) { /* el sombrero torcido: el ala corrida una celda */ const c = elencoCanvas('ramiro', rf), cell = pxCell('ramiro', rz), [fx, fy] = pxFoot(rx, 0, rz), cx = (c.foot ?? c.width / 2) + .5; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx + cx * cell), Math.round(fy - c.height * cell)); ctx.scale(-1, 1); ctx.drawImage(c, 0, 0, c.width, 4, -cell, cell, c.width * cell, 4 * cell); ctx.restore(); T0(); } } });
    const rox = P.rosa[0] + rosaPaso * 70; vecTP(put_, t, 'rosa', { happy: t > S.congas - .5, ...(rosaPaso > 0 && rosaPaso < 1 ? andarTP(t) : {}) }, rox, P.rosa[1], { flip: false });
    /* Lina y Fermín, y la taza de café que pasa de mano */
    const lf = { blush: t > S.azucar, happy: t > S.gracias }; vecTP(put_, t, 'lina', lf, ...P.lina, { flip: true, after: () => { if (t > S.azucar + 1.0) tazaManoCB('lina', lf, ...[P.lina[0], 0, P.lina[1]], { flip: true }); else { const p = PJ(P.lina[0] - 18, -20, P.lina[1] - 2), s = PS(P.lina[1]); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } } });
    const ff = { blush: t > S.azucar - 1, happy: t > S.gracias, worry: win(t, S.azucar - 2, S.azucar) }; vecTP(put_, t, 'fermin', ff, ...P.fermin, { flip: false, after: () => { if (t < S.azucar + 1.0) tazaManoCB('fermin', ff, P.fermin[0], 0, P.fermin[1], { flip: false }); } });
    /* Pipa con su barquito, que echa al pilón */
    const pf = { happy: true, wide: win(t, S.barco, S.barcoE) }; vecTP(put_, t, 'pipa', pf, ...P.pipa, { flip: false, after: () => { if (echa <= 0) { const C = coronaTP('pipa', pf, P.pipa[0], 0, P.pipa[1]); const q = [P.pipa[0] + 16, (C.h * C.cell * .5) / (PS(P.pipa[1]) * U), P.pipa[1] - 6]; barquitoCB(t, q[0], q[1], q[2], { flota: false, k: .9 }); } } });
    if (echa > 0) { const B = echa < 1 ? arcoCB([P.pipa[0] + 16, 40, P.pipa[1] - 6], [P.barquito[0], 50, P.barquito[1]], echa, 40) : [P.barquito[0], 50 - 2 * water, P.barquito[1]]; put_(P.barquito[1] - 1, () => barquitoCB(t, B[0], B[1], B[2], { flota: water > .5 ? 1 : 0, hundido: 0 })); }
    for (const [id, x, z, f] of GENTE_CB) vecTP(put_, t, id, { happy: vit || t > S.chorro, ...(f || {}) }, x, z, { flip: x > 0, y: salto(x) });
  } });
  postFx(t, { tone: [255, 238, 216], vig: .45 }); fadesCB(t, S); }
/* la escena del gas: la fuente sisea, el barquito se hunde, Ramiro se hunde, y el Conde baja la escalinata */
function sceneGasCB(t) { T_TP = t; SOL.on = 0; const S = CBGAS, P = PLZ_CB, A = P.AGUA, gas = seg(t, S.sisea, S.sisea + 1.6), hund = sm(seg(t, S.sisea + .8, S.sisea + 2.6)),
    /* Ramiro: salta al pilón, se hunde, lo sacan, salta hacia el Conde, el chorro lo devuelve, se hunde otra vez */
    salta = seg(t, S.salta, S.salta + 1.1), glup = sm(seg(t, S.glup, S.glup + 1.1)), sube = sm(seg(t, S.sacan + .3, S.sacan + .9)), fuera = seg(t, S.sacan + .9, S.sacan + 1.8), salta2 = seg(t, S.salta2, S.splash + .05), vuelo = seg(t, S.splash + .05, S.splash + 1.1), glup2 = sm(seg(t, S.glup2, S.glup2 + 1.0)), sube2 = sm(seg(t, S.glup2 + 2.2, S.glup2 + 3.0));
  let R, enAgua = false, rot = 0, mojado = t > S.glup;
  if (t < S.salta) R = [...P.ramiro, 0]; else if (salta < 1) { const q = arcoCB([P.ramiro[0], 0, P.ramiro[1]], [-20, 40, 830], salta, 110); R = [q[0], q[2], q[1]]; }
  else if (t < S.sacan + .9) { enAgua = true; R = [-20, 830, lerp(lerp(40, -34, glup), 40, sube)]; }
  else if (t < S.salta2) { const q = arcoCB([-20, 40, 830], [-20, 0, 720], fuera, 50); R = [q[0], q[2], q[1]]; }
  else if (salta2 < 1) { const q = arcoCB([-20, 0, 720], [-10, 220, 1150], salta2, 60); R = [q[0], q[2], q[1]]; rot = -.2 * salta2; }
  else if (vuelo < 1) { const q = arcoCB([-10, 220, 1150], [-60, 40, 920], vuelo, 120); R = [q[0], q[2], q[1]]; rot = vuelo * TAU * 1.5; }
  else { enAgua = true; R = [-60, 920, lerp(lerp(40, -34, glup2), 40, sube2)]; }
  const condeZ = t < S.conde ? 1830 : t < S.singas ? lerp(1830, 1750, sm(seg(t, S.conde, S.conde + 1.2))) : lerp(1750, P.conde[1], sm(seg(t, S.singas, S.plantas + 2.8))), condeY = escalonCB(condeZ), condeHay = t > S.conde - .1 && t < S.seva + 1.2,
    lever = Math.max(Math.sin(clamp((t - S.palanca - .1) / .7) * PI), Math.sin(clamp((t - S.splash + .15) / .6) * PI)), fizz = t > S.eternas - .3 && t < S.eternasE ? 3 : t > S.palanca ? 2 : 1,
    linaVa = sm(seg(t, S.salta, S.sacan + .6)), lx = lerp(P.lina[0], 140, linaVa), lz = lerp(P.lina[1], 720, linaVa), rosaVa = sm(seg(t, S.sacan - .2, S.sacan + .9)), rox = lerp(P.rosa[0], -300, rosaVa), roz = lerp(P.rosa[1], 700, rosaVa),
    /* las burbujas: la que rebota en Ramiro, la de Fermín (sube, flota, se va al chorro y revienta) y la del Conde */
    plopU = clamp((t - S.plop) / 1.0), rebote = clamp((t - S.plop - 1.0) / 1.4), fb = clamp((t - S.plop - 1.1) / 1.6), deriva = sm(seg(t, S.seva + .4, S.plof)), pop = clamp((t - S.plof) / .4), cae = seg(t, S.plof + .1, S.plof + .8), seva = sm(seg(t, S.seva, S.seva + 3.2));
  const F = { x: lerp(P.fermin[0], 0, deriva), z: lerp(P.fermin[1], 1000, deriva), y: lerp(lerp(0, 200, sm(fb)) + Math.sin(t * 1.6) * 10 * fb, 250, deriva) };
  const ferminSuelo = cae > 0 ? arcoCB([F.x, F.y, F.z], [260, 0, 700], cae, 30) : null;
  const wide = cEnc(0, 760, .8, -160, 40, -200, -180), fuente = cEnc(0, 1000, 1.1, -160, 20, 360, -160), barq = cEnc(-100, 830, 2.0, -40, 50, 480, -110), pipa = cuTP('pipa', ...P.pipa, 1.1, { d: 240, dx: 60 }), lin0 = cuTP('lina', ...P.lina, 1.0, { d: 240 }), lin = cuTP('lina', 140, 720, 1.0, { d: 240, dx: 30 }),
    saltoCam = cEnc(-140, 740, 1.2, -100, 60, 260, -140), glupCam = cEnc(-20, 830, 2.0, -50, 40, 480, -120), ros0 = cuTP('rosa', ...P.rosa, .9, { d: 300 }), sacanCam = cEnc(-60, 760, 1.4, -90, 60, 300, -140), tet = cuTP('tetera', ...P.tetera, 1.0, { d: 300, dx: 60 }), ram = cuTP('ramiro', -20, 720, 1.1, { d: 230 }),
    escal = cEnc(0, 1700, 1.3, -90, 60, 1250, -50), condeBack = t2 => cuTP('conde', 0, (t2 < S.conde ? 1830 : t2 < S.singas ? lerp(1830, 1750, sm(seg(t2, S.conde, S.conde + 1.2))) : lerp(1750, P.conde[1], sm(seg(t2, S.singas, S.plantas + 2.8)))), 1.6, { d: 300, cy: -20, y: 0 }),
    pros = cuTP('prospero', ...P.llave, .9, { d: 300, dx: 80 }), condeF = cEncXCB(0, 1500, 2.2, -75, 70, 330, 1090, -93), condeFizz = cEncXCB(0, 1500, 4.0, -100, 40, 300, 1180, -110), monoc = cEncXCB(0, 1500, 6.5, -CLB_D.CABEZA, 0, 250, 1210, -CLB_D.CABEZA),
    lado = cEnc(400, 1250, .9, -130, 40, -100, -170), plopCam = cEnc(-20, 720, 1.3, -120, 60, 300, -150), ferB = cuTP('fermin', ...P.fermin, .9, { y: 160, d: 300 }), subeA = cEnc(200, 1500, .7, -400, 0, 0, -220), plofCam = cEnc(0, 1000, 1.2, -200, 20, 300, -160), ferCU = cuTP('fermin', 260, 700, 1.0, { d: 260 });
  camSet(planoTP(t, [[S.A, fuente], [S.sisea + .4, barq], [S.mibarco, pipa], [S.gas, lin0], [S.salta, saltoCam], [S.glup, glupCam], [S.lagos, ros0], [S.sacan, sacanCam], [S.regla, tet], [S.cuac, ram], [S.conde, escal], [S.plantas, condeBack], [S.quien, pros], [S.conde2, condeF], [S['1962'], monoc], [S.animar, condeF], [S.palanca, lado], [S.plop, plopCam], [S.nohesido, ferB], [S.bonita, pipa], [S.mojado, lin],
    [S.nunca, condeF], [S.eternas, condeFizz], [S.detenido, ram], [S.salta2, lado], [S.noche, condeF], [S.seva, t2 => camKeys(t2, [[S.seva, subeA], [S.plof, { ...subeA, ty: subeA.ty + 600 }]])], [S.plof, plofCam], [S.gustaba, ferCU]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 12.2, fiesta: true, water: 1, kiosco: () => lolaKioscoCB(t, { wide: t > S.sisea + 1 }), items: put_ => {
    fuenteNuevaCB(t, put_, { llave: 1, gas });
    put_(P.barquito[1] - 1, () => barquitoCB(t, P.barquito[0], A - 2 - hund * 30, P.barquito[1], { flota: 1 - hund, hundido: hund }));
    /* el Conde: sale por la puerta del Ayuntamiento, baja la escalinata y se queda al pie; se va en burbuja */
    if (condeHay && seva <= 0) vecTP(put_, t, 'conde', { bares: 60, fizz, ph: Math.floor(t * 6) % 4, lever, happy: win(t, S.animar, S.animarE) || win(t, S.eternas, S.eternasE), angry: win(t, S.detenido, S.detenidoE), wide: win(t, S.salta2, S.splash), talk: hablaTP('conde', t) }, 0, condeZ, { y: condeY, flip: false, after: () => {
      const a = [CLB_D.PITORRO[0], CLB_D.PITORRO[1] + condeY, condeZ - 6]; if (t > S.palanca + .1) chorroCB(t, S.palanca + .1, a, [0, A, 1000], { fin: 1.6 }); if (t > S.enjambre) enjambreCB(t, S.enjambre, a[0], a[1], a[2], { n: 34, dur: 3.2, seed: 7 }); if (t > S.splash) chorroCB(t, S.splash, a, [-10, 200, 1150], { fin: .9 }); } });
    if (seva > 0 && seva < 1) { const y = seva * 1500, z = lerp(P.conde[1], 2400, seva); put_(z, () => burbujaCB(t, 0, y + 150, z, 170, { who: 'conde', f: { happy: true, fizz: 2, bares: 60 }, rot: Math.sin(t * 1.2) * .08 })); }
    /* Ramiro: en el agua se recorta por la superficie; empapado desde el primer glup */
    const rf = ramTP(t, { angry: win(t, S.detenido - .2, S.splash), kick: win(t, S.salta2 + .3, S.splash) }), ry = R[2];
    if (enAgua) put_(R[1] - .3, () => { clipAguaCB('ramiro', rf, R[0], ry, R[1], A, { flip: false }); posMark('ramiro', R[0], ry, R[1], ALTO.ramiro ?? 46); if (ry > A - 30 && mojado) empapadoPQ('ramiro', rf, R[0], ry, R[1], t); });
    else if (rot) luchador(put_, 'ramiro', rf, R[0], ry, R[1], { rot, flip: false, after: () => empapadoPQ('ramiro', rf, R[0], ry, R[1], t) });
    else vecTP(put_, t, 'ramiro', rf, R[0], R[1], { y: ry, flip: t > S.cuac ? false : false, after: () => { placaTP(R[0] + 4, ry + 20, R[1] - 1, 1); if (mojado) empapadoPQ('ramiro', rf, R[0], ry, R[1], t); } });
    if (t > S.glup) put_(831, () => glupCB(t, S.glup, -20, A, 830)); if (t > S.glup2) put_(921, () => glupCB(t, S.glup2, -60, A, 920));
    /* la burbuja que rebota en Ramiro mojado (¡PLOP!) */
    if (plopU > 0 && rebote < 1) { const by = rebote <= 0 ? lerp(320, 70, sm(plopU)) : 70 + rebote * 320 + Math.sin(rebote * PI) * 60, bx = R[0] + rebote * 260, bz = R[1] - 40 - rebote * 100; put_(bz, () => burbujaCB(t, bx, by + (rebote > 0 ? 0 : Math.abs(Math.sin(plopU * 30)) * 4 * (1 - plopU)), bz, 70, { a: 1 - rebote * .5 })); }
    /* Rosa, Lina, Pipa */
    vecTP(put_, t, 'rosa', { wide: win(t, S.sisea + .8, S.sacan + 2), happy: win(t, S.sacan + 1.6, S.regla), ...(rosaVa > 0 && rosaVa < 1 ? andarTP(t) : {}) }, rox, roz, { flip: false });
    vecTP(put_, t, 'lina', { wide: win(t, S.gas, S.sacan + 2) || win(t, S.plop, S.mojado), happy: win(t, S.mojado, S.mojadoE), ...(linaVa > 0 && linaVa < 1 ? andarTP(t) : {}) }, lx, lz, { flip: true, after: () => { const p = PJ(lx - 18, -20, lz - 2), s = PS(lz); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
    const pf = { wide: win(t, S.sisea + .6, S.sacan), sad: win(t, S.sacan, S.plop), happy: t > S.plop + 1.2 }; vecTP(put_, t, 'pipa', pf, ...P.pipa, { flip: false, after: () => { if (win(t, S.bonita - .2, S.bonitaE + .4)) brilloOjosCB('pipa', pf, P.pipa[0], 0, P.pipa[1], t); } });
    /* Fermín: en su burbuja, dos metros arriba; cae al reventar */
    const ff = { worry: true, wide: t < S.plof + 1.4, sad: t > S.gustaba - .3, blush: win(t, S.nohesido, S.nohesidoE) };
    if (ferminSuelo) { const q = ferminSuelo; vecTP(put_, t, 'fermin', ff, q[0], q[2], { y: q[1], flip: true }); }
    else if (fb > 0) put_(F.z - 1, () => { burbujaCB(t, F.x, F.y + 40, F.z, 95, { who: 'fermin', f: ff, rot: Math.sin(t * 2) * .12, pop }); posMark('fermin', F.x, F.y, F.z, ALTO.fermin ?? 60); });
    else vecTP(put_, t, 'fermin', { ...ff, wide: t > S.sisea + 1 }, ...P.fermin, { flip: false });
    vecTP(put_, t, 'prospero', { sash: true, wide: t > S.conde + .5 && t < S.quienE + 1 }, ...P.llave, { flip: false });
    vecTP(put_, t, 'tetera', { wide: win(t, S.sisea + 1, S.sacan) }, ...P.tetera, { flip: true });
    vecTP(put_, t, 'hortensia', { wide: t > S.sisea + 1 }, ...P.hortensia, { flip: true }); vecTP(put_, t, 'severino', { card: true, wide: t > S.conde + 1 }, ...P.severino, {}); vecTP(put_, t, 'tarifa', {}, ...P.tarifa, { after: () => bandejaTarifaCB(t, ...P.tarifa, 2) });
    const wideG = win(t, S.sisea + .5, S.sacan + 1) || t > S.palanca; for (const [id, x, z] of GENTE_CB) vecTP(put_, t, id, { wide: wideG }, x, z, { flip: x > 0 });
  } });
  if (t > S.glup + .3) onomaGO(t, S.glup + .3, '¡GLUP!', .5, .42, '150,220,255'); if (t > S.plop + 1.0) onomaGO(t, S.plop + 1.0, '¡PLOP!', .5, .3, '255,230,120');
  if (t > S.splash + 1.0) onomaGO(t, S.splash + 1.0, '¡SPLASH!', .5, .34, '150,220,255'); if (t > S.glup2 + .4) onomaGO(t, S.glup2 + .4, '¡GLUP!', .5, .42, '150,220,255'); if (t > S.plof + .7) onomaGO(t, S.plof + .7, '¡PLOF!', .56, .4, '255,230,120');
  postFx(t, { tone: [255, 238, 216], vig: .45 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .4)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- LA TARDE CON GAS: la Ribera (Tito y sus barquitas) y el estanque (los patitos que ya no flotan) ---------- */
/* un recorrido [[t, x, z, y]…] interpolado con suavizado entre claves */
function rutaCB(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false }; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / (b[0] - a[0])); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), mueve: Math.hypot(b[1] - a[1], b[2] - a[2]) > 1, dir: Math.sign(b[1] - a[1]) }; } } const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false }; }
const TAR_CB = { tito: [-160, 1240], radio: [-320, 1170], barcas: [[120, 1420], [300, 1470]], AGUA_RIO: -35, AGUA_EST: -6, ram: [3380, 880], patos: [[3500, 900], [3580, 850], [3460, 820]], orilla: [[3330, 740], [3430, 740], [3530, 740]], ramFuera: [3230, 750], rosa: [3600, 730], lina: [3710, 710] };
function sceneTardeCB(t) { T_TP = t; SOL.on = 0; const S = CBTAR, Q = TAR_CB, enEstanque = t >= S.estanque - .2;
  if (!enEstanque) { /* la Ribera: el río con gas, Tito en la orilla, la radio en la hierba */
    const h1 = sm(seg(t, S.A + 1.6, S.barquitas + 1.4)), h2 = sm(seg(t, S.atencion + 1.2, S.barquitas + 2.2));
    const wideR = cEnc(0, 1500, .8, -120, 30, 300, -170), radioCam = cEnc(-320, 1170, 2.6, -20, 60, 900, -70), tito = cuTP('tito', ...Q.tito, 1.0, { d: 300 }), barcas = cEnc(200, 1450, 2.0, 30, 40, 1000, -60);
    camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wideR, .95)], [S.rio, wideR]])], [S.atencion, radioCam], [S.nosemetan, tito], [S.barquitas, barcas]])); fill('#000');
    drawRibera(t, { hour: 13.5, items: put_ => {
      put_(2000, () => aguaConGasCB(t, -2800, 2800, 1370, 2310, Q.AGUA_RIO, .8));
      Q.barcas.forEach(([x, z], i) => put_(z, () => barquitoCB(t, x, Q.AGUA_RIO - (i ? h2 : h1) * 26, z, { flota: 1, hundido: i ? h2 : h1 })));
      vecTP(put_, t, 'tito', { wide: t > S.atencion, sad: t > S.barquitas + .6 }, ...Q.tito, { flip: false });
      put_(Q.radio[1], () => { radioTP(t, Q.radio[0], 0, Q.radio[1], 1.3, 1); posMark('lola', Q.radio[0], 0, Q.radio[1], 40); });
    } });
    postFx(t, { tone: [255, 232, 200], vig: .45 }); fadeTo('#000', Math.max(1 - seg(t, S.A, S.A + .8), corteCB(t, S.estanque - .2))); return; }
  /* el estanque del parque: los patitos se hunden uno a uno, Ramiro los saca */
  const hundeK = k => sm(seg(t, S.patitos + .3 + k * .75, S.patitos + 1.2 + k * .75)), sacaK = k => seg(t, S.saca + k * .6, S.saca + .5 + k * .6), yAgua = Q.AGUA_EST;
  const ramR = rutaCB(t, [[S.saca - .4, ...Q.ram, -14], [S.saca + .1, Q.patos[0][0] - 60, Q.patos[0][1], -14], [S.saca + .7, Q.patos[1][0] - 60, Q.patos[1][1], -14], [S.saca + 1.3, Q.patos[2][0] - 60, Q.patos[2][1], -14], [S.saca + 1.9, Q.patos[2][0] - 60, Q.patos[2][1], -14], [S.mira - .1, ...Q.ramFuera, 0]]);
  const ramDentro = ramR.y < 0 && t < S.mira - .1, estW = cEnc(3480, 880, 1.4, -20, 60, 540, -80), patCam = cEnc(3520, 880, 2.2, 0, 60, 600, -60), pio = cuTP('patitoKF', ...Q.patos[0], 1.3, { y: -24, d: 220 }), ramA = cuTP('ramiro', ...Q.ram, 1.1, { y: -14, d: 230 }), sacaCam = cEnc(3440, 840, 1.6, -20, 60, 480, -90),
    pio2 = cuTP('patitoKF', ...Q.orilla[1], 1.3, { d: 200 }), mira = cuTP('ramiro', ...Q.ramFuera, 1.3, { d: 220 }), dosRL = cEnc(3655, 720, 1.9, -70, 60, 400, -110), lin = cuTP('lina', ...Q.lina, 1.0, { d: 240, dx: 40 }), ros = cuTP('rosa', ...Q.rosa, .9, { d: 300 });
  camSet(planoTP(t, [[S.estanque - .2, estW], [S.patitos, patCam], [S.pio, pio], [S.fuera, ramA], [S.saca, sacaCam], [S.pio2, pio2], [S.mira, mira], [S.enfadado, dosRL], [S.comolosabe, lin], [S.conozco, t2 => camKeys(t2, [[S.conozco, ros], [S.END, push(ros, 1.08)]])]])); fill('#000');
  const lejos = () => ({ x: 1e6, z: 880, f: {}, k: 1, flip: false, bob: 0 });
  drawParque(t, { teo: () => ({ hide: true }), duck: lejos, rings: () => [[Math.floor(t / .9) * .9, ramR.x, ramR.z, .45]].concat(Q.patos.map(([x, z], k) => [Math.floor(t / 1.1) * 1.1 + k * .3, x, z, .3])) });
  aguaConGasCB(t, 2600, 4500, 800, 1500, yAgua, .7);
  /* lo que va dentro del agua se recorta por la superficie; lo de la orilla, entero. Se dibuja encima del parque (su lista no tiene gancho). */
  const rf = ramTP(t, { angry: t > S.mira, ...(ramR.mueve && !ramDentro ? waddle(t) : {}) });
  if (ramDentro) { clipAguaCB('ramiro', rf, ramR.x, ramR.y, ramR.z, yAgua, { flip: false }); posMark('ramiro', ramR.x, ramR.y, ramR.z, ALTO.ramiro ?? 46); }
  else { pxShadow('ramiro', ramR.x, ramR.z, 0); pxDraw('ramiro', rf, ramR.x, ramR.y, ramR.z, { flip: false }); posMark('ramiro', ramR.x, ramR.y, ramR.z, ALTO.ramiro ?? 46); empapadoPQ('ramiro', rf, ramR.x, ramR.y, ramR.z, t); }
  Q.patos.forEach(([x, z], k) => { const h = hundeK(k), s = sacaK(k), pf = { p: 'stand', eye: t > S.pio2 - .3 && k === 1 ? 's' : h > .2 && s <= 0 ? 'w' : blinkAt(t, k + 3) ? 's' : 'o', beak: hablaTP('patitoKF', t) && k === (t < S.pio2 - .3 ? 0 : 1), wet: s > 0, nod: t > S.pio2 - .3 && k === 1 };
    if (s <= 0) { const y = -8 - h * 34 + Math.sin(t * 3 + k) * 1.5 * (1 - h); clipAguaCB('patitoKF', pf, x, y, z, yAgua, { flip: k === 1 }); if (k === 0) posMark('patitoKF', x, y, z, 26); if (h > 0 && h < 1) glupCB(t, S.patitos + .3 + k * .75, x, yAgua, z); }
    else { const O = Q.orilla[k], q = s < 1 ? arcoCB([x, -20, z], [O[0], 0, O[1]], s, 60) : [O[0], 0, O[1]]; pxShadow('patitoKF', q[0], q[2], q[1]); pxDraw('patitoKF', pf, q[0], q[1], q[2], { flip: true }); if (k === 1) posMark('patitoKF', q[0], q[1], q[2], 26); if (s < 1) salpica(t, S.saca + k * .6, x, yAgua, z, .5); if (s >= 1) empapadoPQ('patitoKF', pf, q[0], q[1], q[2], t + k); } });
  if (t > S.enfadado - 1.5) { const rof = { happy: t > S.conozco - .2, blink: blinkAt(t, 9) }, lif = { wide: win(t, S.comolosabe - .2, S.comolosabeE), blink: blinkAt(t, 4) };
    pxShadow('rosa', ...Q.rosa, 0); pxDraw('rosa', { ...rof, talk: hablaTP('rosa', t) }, Q.rosa[0], 0, Q.rosa[1], { flip: false }); posMark('rosa', Q.rosa[0], 0, Q.rosa[1], ALTO.rosa ?? 96);
    pxShadow('lina', ...Q.lina, 0); pxDraw('lina', { ...lif, talk: hablaTP('lina', t) }, Q.lina[0], 0, Q.lina[1], { flip: false }); posMark('lina', Q.lina[0], 0, Q.lina[1], ALTO.lina ?? 56); { const p = PJ(Q.lina[0] + 18, -20, Q.lina[1] - 2), s = PS(Q.lina[1]); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } }
  for (let k = 0; k < 3; k++) { const a = S.patitos + .6 + k * .75; if (t > a && t < a + .7) ono('GLUP', t, a, Q.patos[k][0], 30, Q.patos[k][1], '#bfe6ff', .7); }
  postFx(t, { tone: [255, 232, 200], vig: .45 }); fadeTo('#000', corteCB(t, S.estanque - .2)); if (t > S.END - .7) fadeTo('#000', seg(t, S.END - .7, S.END)); }
/* ---------- EL EXPEDIENTE: A.L.M.A. a las tres de la tarde ---------- */
const ALM_CB = { clv: { x: 600, z: 900 }, ench: { x: 700, y: 150, z: AL.ZB - 2 }, ramiro: [-160, 420], tetera: [-20, 440], rosa: [-300, 700], lina: [-580, 760], beige: [-440, 890], baron: [-100, 880], botones: [80, 860], duplex: [-660, 900], caudal: [260, 1000], tempano: [-20, 1080], rosaV: [-640, 440], ramV: [-500, 430] };
/* A.L.M.A. de día con la centralita enchufada en su rincón, la jaula abierta y vacía */
function almaCB(t, o, items) { const f = o.clavija || {}, C = ALM_CB.clv, E = ALM_CB.ench;
  drawAlma(t, { mode: 'dia', shaft: o.shaft ?? .15, board: 1, hour: o.hour ?? 15, lamps: 0, cellOpen: 1, tables: true, items: put_ => {
    jaulaCosasPR(put_, t, { radio: .2 });
    vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), ...f }, C.x, C.z, { flip: true });
    put_(AL.ZB - 3, () => enchufePQ(E.x, E.y, E.z, 'A.L.M.A.', 'rgb(96,246,128)', 1)); put_(C.z + 1, () => cordonPQ([C.x - 10, -110, C.z + 30], [E.x, -E.y, E.z], 60, 'rgb(200,50,60)'));
    if (items) items(put_); } }); }
/* el expediente de Beige, en pantalla: SIFÓN · CLUB · 1962 · 60 BARES, con el dibujo esquemático del Conde */
function expedienteInsertoCB(t, a, pag = 1) { if (a < .01) return; const k = insK(), w = 820 * k, h = 540 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(28,30,44)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2); ctx.rotate(.025);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(246,242,232)'; ctx.fillRect(-w / 2 + 16 * k, -h / 2 + 16 * k, w - 32 * k, h - 32 * k);
  ctx.fillStyle = 'rgb(60,60,70)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillText('SINERGIA S.A. · EXPEDIENTE Nº 62-0001 · CONFIDENCIAL', -w / 2 + 40 * k, -h / 2 + 44 * k);
  ctx.font = `${58 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(40,40,50)'; ctx.fillText('SIFÓN · CLUB · 1962', -w / 2 + 40 * k, -h / 2 + 110 * k);
  ctx.font = `${34 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = pag === 2 ? 'rgb(170,40,40)' : 'rgb(90,80,80)'; ctx.fillText(pag === 2 ? 'PRESIÓN: 60 BARES' : 'COPAS SERVIDAS: 0', -w / 2 + 40 * k, -h / 2 + 170 * k);
  ctx.font = `italic ${22 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(80,70,70)'; const L = pag === 2 ? ['Un sifón se vacía sirviendo.', 'Nadie le ha servido nunca.', 'Sin gas no sopla; lo que no se sopla, baja.'] : ['Sifón de seltz, 150 cm, vidrio verde.', 'Monóculo: manómetro (0–60 bares).', 'Destino: el Club, planta 100. Nadie bebe.'];
  L.forEach((s, i) => ctx.fillText(s, -w / 2 + 40 * k, -h / 2 + (225 + i * 36) * k));
  /* el dibujo esquemático: botella con malla, cabeza cromada, pitorro, palanca, monóculo con aguja */
  ctx.save(); ctx.translate(w / 2 - 170 * k, 30 * k); ctx.strokeStyle = 'rgb(70,70,90)'; ctx.lineWidth = 3 * k; ctx.fillStyle = 'rgba(120,170,120,.25)'; ctx.beginPath(); ctx.roundRect(-55 * k, -60 * k, 110 * k, 190 * k, 30 * k); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 1.2 * k; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(-55 * k + (i + 4) * 13 * k, -60 * k); ctx.lineTo(-55 * k + (i + 4) * 13 * k + 40 * k, 130 * k); ctx.stroke(); ctx.beginPath(); ctx.moveTo(55 * k - (i + 4) * 13 * k, -60 * k); ctx.lineTo(55 * k - (i + 4) * 13 * k - 40 * k, 130 * k); ctx.stroke(); }
  ctx.lineWidth = 3 * k; ctx.fillStyle = 'rgba(200,200,210,.6)'; ctx.beginPath(); ctx.roundRect(-40 * k, -120 * k, 80 * k, 62 * k, 14 * k); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(40 * k, -100 * k); ctx.quadraticCurveTo(90 * k, -100 * k, 90 * k, -60 * k); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10 * k, -120 * k); ctx.lineTo(-70 * k, -150 * k); ctx.stroke();
  ctx.beginPath(); ctx.arc(14 * k, -92 * k, 14 * k, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(14 * k, -92 * k); ctx.lineTo(14 * k + Math.cos(-.5) * 11 * k, -92 * k + Math.sin(-.5) * 11 * k); ctx.stroke();
  ctx.fillStyle = 'rgb(170,40,40)'; ctx.font = `${14 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('60', 14 * k, -72 * k); ctx.fillText('fig. 1', 0, 150 * k); ctx.restore();
  ctx.strokeStyle = 'rgb(150,120,60)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(w / 2 - 330 * k, h / 2 - 80 * k, 40 * k, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgb(130,104,52)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('J · S', w / 2 - 330 * k, h / 2 - 80 * k);
  ctx.fillStyle = 'rgba(170,40,40,.8)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.save(); ctx.translate(-w / 2 + 200 * k, h / 2 - 70 * k); ctx.rotate(-.18); ctx.strokeStyle = 'rgba(170,40,40,.8)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-90 * k, -22 * k, 180 * k, 44 * k); ctx.fillText('ARCHIVADO', 0, 0); ctx.restore(); ctx.restore(); T0(); }
function sceneExpedienteCB(t) { T_TP = t; SOL.on = 1; const S = CBEXP, M = ALM_CB, apa = sm(seg(t, S.aparte, S.aparte + 2.3)), rox = lerp(M.rosa[0], M.rosaV[0], apa), roz = lerp(M.rosa[1], M.rosaV[1], apa), rx = lerp(M.ramiro[0], M.ramV[0], apa), rz = lerp(M.ramiro[1], M.ramV[1], apa), andan = apa > 0 && apa < 1, vaso = t > S.vaso + .5 && t < S.aparte + .8;
  const wide = cEnc(-60, 860, .9, -140, 70, 120, -160), clv = cuTP('clavija', M.clv.x, M.clv.z, .85, { d: 330 }), bei = cuTP('beige', ...M.beige, .9, { d: 330, dx: -60 }), bar = cuTP('secamanos', ...M.baron, 1.0, { d: 300, dx: 160 }), ros = cuTP('rosa', ...M.rosa, .9, { d: 300 }), lin = cuTP('lina', ...M.lina, 1.0, { d: 240 }),
    ram = cuTP('ramiro', ...M.ramiro, 1.0, { d: 230 }), ram2 = cuTP('ramiro', ...M.ramiro, 1.3, { d: 200 }), tet = cuTP('tetera', ...M.tetera, 1.0, { d: 260 }), gotea = cEnc(-100, 430, 1.8, -60, 60, 160, -100), aparte = cEnc(-570, 435, 2.2, -60, 60, 180, -100), rosA = cuTP('rosa', ...M.rosaV, .9, { d: 280 }), ramA = cuTP('ramiro', ...M.ramV, 1.1, { d: 230 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.gotea, wide]])], [S.gotea, gotea], [S.lineas, clv], [S.entero, wide], [S.expediente, bei], [S.nobebe, bar], [S.paraque, ros], [S.empleados, clv], [S.cadauno, lin], [S.moje, ram], [S.fuente, ros], [S.presion, tet], [S.lina, lin], [S.lose, ram], [S.subir, lin], [S.suboyo, ram], [S.siempre, lin], [S.paraeso, bar], [S.tampoco, ram], [S.vuelta, bar],
    [S.beige, bei], [S.llevado, ros], [S.baja, bei], [S.quita, ros], [S.vaso, ram], [S.sirviendo, ram2], [S.aparte, aparte], [S.baje, rosA], [S.pato, ramA], [S.novuela, rosA], [S.bajo, t2 => camKeys(t2, [[S.bajo, ramA], [S.END, push(ramA, 1.1)]])]]));
  fill('#000');
  almaCB(t, { hour: 15 + (t - S.A) / 3600, clavija: { wide: win(t, S.entero, S.enteroE), sad: win(t, S.empleados, S.empleadosE), happy: t > S.sirviendo } }, put_ => {
    /* Ramiro gotea en el centro, con su charco; la Tetera con la toalla */
    const rf = ramTP(t, andan ? waddle(t) : {}); put_(rz + 2, () => charcoCB(rx, rz + 6, 34 + Math.min(16, (t - S.A) * .6), 12));
    vecTP(put_, t, 'ramiro', rf, rx, rz, { flip: apa > 0 ? true : false, after: () => { placaTP(rx + 4, 20, rz - 1, 1); empapadoPQ('ramiro', rf, rx, 0, rz, t); if (vaso) vasoManoCB('ramiro', rf, rx, 0, rz, { flip: apa > 0 }); } });
    const tf = { happy: win(t, S.presion, S.presionE) }; vecTP(put_, t, 'tetera', tf, ...M.tetera, { flip: true, after: () => telaManoCB('tetera', tf, M.tetera[0], 0, M.tetera[1], 'rgb(240,236,220)', { flip: true, w: 6, h: 5, dy: .6 }) });
    vecTP(put_, t, 'rosa', { tired: t < S.moje, wide: win(t, S.paraque, S.paraqueE), happy: win(t, S.fuente, S.presion), sad: t > S.baje - .4, ...(andan ? andarTP(t) : {}) }, rox, roz, { flip: apa > 0 ? false : false });
    const lf = { sad: win(t, S.nopuedo - .3, S.lose) || win(t, S.siempre, S.siempreE), wide: win(t, S.cadauno, S.nosepega) }; vecTP(put_, t, 'lina', lf, ...M.lina, { flip: false, after: () => { const p = PJ(M.lina[0] + 18, -20, M.lina[1] - 2), s = PS(M.lina[1]); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s); } });
    /* Beige con el expediente abierto sobre la mesa plegable T2 */
    vecTP(put_, t, 'beige', { happy: win(t, S.baja, S.bajaE) }, ...M.beige, { flip: false });
    put_(AL.T2.z - 31, () => { const T2 = AL.T2, p = PJ(T2.x, -51, T2.z - 10), s = PS(T2.z - 10); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(p[0] - 30 * s, p[1] - 18 * s, 60 * s, 18 * s); ctx.fillStyle = 'rgb(246,242,232)'; ctx.fillRect(p[0] - 28 * s, p[1] - 17 * s, 27 * s, 16 * s); ctx.fillRect(p[0] + 1 * s, p[1] - 17 * s, 27 * s, 16 * s); ctx.fillStyle = 'rgba(60,60,80,.6)'; for (let i = 0; i < 4; i++) ctx.fillRect(p[0] - 24 * s, p[1] - 14 * s + i * 3.2 * s, 18 * s, 1 * s); ctx.strokeStyle = 'rgba(70,70,90,.8)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.roundRect(p[0] + 8 * s, p[1] - 15 * s, 10 * s, 13 * s, 3 * s); ctx.stroke(); });
    vecTP(put_, t, 'secamanos', { happy: win(t, S.paraeso, S.paraesoE) || win(t, S.vuelta, S.vueltaE) }, ...M.baron, { flip: false });
    vecTP(put_, t, 'botones', { disp: 'PB' }, ...M.botones, { flip: true }); vecTP(put_, t, 'duplex', {}, ...M.duplex, { flip: false }); vecTP(put_, t, 'caudal', {}, ...M.caudal, { flip: true }); vecTP(put_, t, 'tempano', {}, ...M.tempano, { flip: false });
  });
  postFx(t, { tone: [255, 236, 214], vig: .5 });
  expedienteInsertoCB(t, pulsoTP(t, S.expediente + .5, S.copaE - .2, .3, .3), 1); expedienteInsertoCB(t, pulsoTP(t, S.bares + .3, S.nuncaservidoE - .2, .3, .3), 2);
  fadesCB(t, S, .8, .8); }
/* ---------- LOS PREPARATIVOS: la plaza al anochecer, como si nada ---------- */
const PRE_CB = { rosa: [-400, 900], tetera: [-560, 940], prospero: [-220, 640], severino: [-80, 670], lina: [220, 760], fermin: [380, 690], beige: [600, 790], mesa: { x: 600, z: 700 }, cola: [['anselmo', 740, 650], ['bruno', 870, 660], ['clemencia', 1010, 690]],
  gente: [['teo', -900, 640], ['valeria', -800, 680], ['hortensia', -1100, 760], ['tarifa', 900, 840], ['botones', -700, 860], ['caudal', 1200, 880], ['duplex', -1300, 900], ['tempano', 1350, 920], ['pipa', -1000, 560], ['tito', 1150, 560]] };
/* la mesa de las toallas de Beige: una mesa plegable con la pila de colores */
function mesaToallasCB(x, z, n = 6) { box3({ x0: x - 70, x1: x + 70, y0: -50, y1: -44, z0: z - 30, z1: z + 30 }, { front: [120, 110, 100], top: [176, 166, 150], left: [100, 92, 84], right: [100, 92, 84] }); for (const dx of [-60, 60]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: -44, y1: 0, z0: z - 2, z1: z + 2 }, { front: [80, 80, 86], left: [60, 60, 66], right: [60, 60, 66] });
  const C = [[236, 120, 120], [120, 170, 236], [250, 220, 120], [140, 210, 160], [236, 236, 230], [200, 150, 220]]; for (let i = 0; i < n; i++) box3({ x0: x - 34, x1: x + 34, y0: -50 - (i + 1) * 7, y1: -50 - i * 7, z0: z - 24, z1: z + 24 }, { front: C[i % 6], top: C[i % 6].map(v => Math.min(255, v + 20)), left: C[i % 6].map(v => v * .8), right: C[i % 6].map(v => v * .8) }); }
function scenePreparativosCB(t) { T_TP = t; SOL.on = 0; const S = CBPRE, P = PRE_CB, N = lerp(.85, .95, sm(seg(t, S.anochece, S.anochece + 2.6))), punta = win(t, S.punta - .4, S.chubasquero + .6), tap = Math.floor(t * 2) % 2, cambia = t > S.damelo + .7;
  const llaveDos = cEnc(-420, 950, 1.8, -80, 60, 560, -120), pros = cuTP('prospero', ...P.prospero, .8, { d: 340 }), sev = cuTP('severino', ...P.severino, .9, { d: 300, dx: 80 }), bei = cuTP('beige', ...P.beige, .9, { d: 340 }), linP = cuTP('lina', ...P.lina, 1.1, { y: 50, d: 250 }), dosLF = cEnc(300, 730, 2.0, -70, 60, 420, -110),
    fer = cuTP('fermin', ...P.fermin, 1.0, { d: 260 }), tet = cuTP('tetera', ...P.tetera, 1.0, { d: 300, dx: 60 }), ros = cuTP('rosa', ...P.rosa, .9, { d: 300 }), wide = cEnc(0, 800, .75, -200, 30, -200, -200);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(llaveDos, .94)], [S.nosenote, llaveDos]])], [S.nosenote, pros], [S.nervioso, sev], [S.toallas, bei], [S.punta, linP], [S.chubasquero, dosLF], [S.nipuedo, linP], [S.rosa, fer], [S.damelo, push(linP, 1.15)], [S.tetera, llaveDos], [S.cuarenta, tet], [S.rueda, ros], [S.anochece, t2 => camKeys(t2, [[S.anochece, wide], [S.END, push(wide, .92)]])]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 20.5, night: N, lit: .6, fiesta: true, water: 1, kiosco: () => lolaKioscoCB(t, {}), items: put_ => {
    fuenteNuevaCB(t, put_, { llave: .2, gas: 0 });
    vecTP(put_, t, 'rosa', { happy: win(t, S.rueda, S.ruedaE + .5) }, ...P.rosa, { flip: false }); vecTP(put_, t, 'tetera', { happy: win(t, S.cuarenta, S.cuarentaE) }, ...P.tetera, { flip: false });
    vecTP(put_, t, 'prospero', { sash: true, sweat: true }, ...P.prospero, { flip: false }); vecTP(put_, t, 'severino', { card: true, sweat: true }, ...P.severino, { flip: true });
    put_(P.mesa.z, () => mesaToallasCB(P.mesa.x, P.mesa.z, Math.max(2, 6 - Math.floor(Math.max(0, t - S.toallas) / 1.2))));
    vecTP(put_, t, 'beige', { happy: win(t, S.toallas, S.toallasE) }, ...P.beige, { flip: false });
    P.cola.forEach(([id, x, z], i) => vecTP(put_, t, id, { happy: t > S.toallas + 1.2 * (i + 1) }, x, z, { flip: true, after: () => { if (t > S.toallas + 1.2 * (i + 1)) telaManoCB(id, {}, x, 0, z, ['rgb(236,120,120)', 'rgb(120,170,236)', 'rgb(250,220,120)'][i], { flip: true, w: 5, h: 4 }); } }));
    /* Lina en el pretil prueba la punta del paraguas; Fermín le trae el chubasquero rosa */
    const lf = { wide: win(t, S.punta, S.punta + .6), blush: t > S.damelo - .3, happy: t > S.damelo + .4, sad: win(t, S.nipuedo, S.nipuedoE) }; vecTP(put_, t, 'lina', lf, ...P.lina, { y: 50, flip: true, after: () => { const p = PJ(P.lina[0] - 10, -70, P.lina[1] - 2), s = PS(P.lina[1]); ctx.fillStyle = 'rgb(232,110,150)';
      if (punta) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-1.45); ctx.fillRect(-2 * s, -30 * s, 4 * s, 34 * s); ctx.restore(); if (tap) { ctx.fillStyle = 'rgba(255,255,230,.9)'; ctx.fillRect(p[0] - 34 * s, p[1] - 6 * s, 3 * s, 3 * s); } } else ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 34 * s);
      if (cambia) telaManoCB('lina', lf, P.lina[0], 50, P.lina[1], 'rgb(240,150,190)', { flip: true, w: 5, h: 4, dx: .45 }); } });
    const ff = { blush: t > S.chubasquero - .5, happy: t > S.damelo + .4, worry: win(t, S.nipuedo, S.rosa) }; vecTP(put_, t, 'fermin', ff, ...P.fermin, { flip: false, after: () => { if (!cambia && t > S.A) telaManoCB('fermin', ff, P.fermin[0], 0, P.fermin[1], 'rgb(240,150,190)', { flip: false, w: 5, h: 4 }); } });
    for (const [id, x, z] of P.gente) vecTP(put_, t, id, { happy: id === 'pipa' || id === 'tito' }, x, z, { flip: x > 0 });
  } });
  postFx(t, { tone: [236, 214, 236], vig: .5 }); fadesCB(t, S, .8, 1.0); }
