/* =====================================================================
   LAS BURBUJAS SON ETERNAS · EL FINAL: la bajada (la playa al amanecer), la cuarta silla, el epílogo (la fuente con dos caños),
   la Junta sin paño y el cartel (sufijo CB; nombres buscados antes de declararlos; los fundidos de corte llevan «Fin» porque
   corteCB/fadesCB ya están en 50_escenas.js)
   · la playa al amanecer: drawPlaya con `sunset` (el mapa solo tiene atardecer) enfriado con un velo malva (albaCB) y un tono rosado;
     el sol baja de `sunset` a lo largo de las dos escenas, así se ve salir;
   · las burbujas con gente bajan despacio sobre la arena mojada, rebotan en ella (no se pegan a lo mojado) y Lina, que planeó la
     primera con el paraguas abierto, las pincha con la punta de izquierda a derecha; cada uno cae medio metro y se aplasta (¡PLOP!);
   · el Conde resbala de la bandeja del Gran Sifón varado y flota boca arriba (el sprite tumbado, recortado por la línea del agua);
   · la cuarta silla: los dos sentados en la arena (sprites achaparrados con un montoncito de arena delante), el mar y el sol detrás;
   · el epílogo: la plaza en fiesta, el Conde sirviendo en el segundo caño, la cola de vasos, los patitos, el barquito, la burbuja de
     Fermín, la de Bruno que sube hacia el sol (la cámara la sigue en contrapicado) y revienta, y el Conde que la mira y sonríe;
   · la Junta: el Club sin paño (un cerco limpio en el polvo de la barra), el foco sobre la cuarta silla, el becario que la limpia,
     el cajón que se cierra (temblor) y negro;
   · el cartel: el título, la regla, burbujas iridiscentes que suben por detrás y una que revienta sobre ETERNAS cuando aparece la regla.
   ===================================================================== */
const corteFinCB = (t, c, d = .25) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
const fadesFinCB = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
const hayFinCB = n => typeof globalThis[n] === 'function';
/* dónde está cada cosa en las escenas del final (cm) */
const CBF = {
  NAVE: [-2600, 2400],                                                   // el Gran Sifón varado en la orilla, a la izquierda
  /* las burbujas con gente, en el orden en que las pincha Lina (de izquierda a derecha, sobre la arena mojada): [quién, x, z, radio] */
  BUR: [['fermin', -1000, 1600, 52], ['pipa', -780, 1680, 52], ['tito', -560, 1580, 56], ['severino', -340, 1660, 56], ['prospero', -120, 1570, 84], ['botones', 100, 1690, 86], ['beige', 320, 1560, 84]],
  DWELL: [0, 1.6, .7, .5, 1.8, .6, .7],                                   // cuánto rebota cada burbuja en la arena antes de que Lina llegue
  CONDE: [700, 1800], RAM: [830, 1780], ROSA: [420, 1660],               // en el agua (el Conde tumbado con la cabeza a la izquierda) y Rosa en la orilla
  RESB: { a: [-2400, 430, 2380], b: [-2080, 120, 2240], c: [-1960, 0, 2200] },   // el resbalón por la bandeja y el chapuzón
  SILLA: [[400, 1300], [560, 1320]],                                     // Ramiro y el Conde sentados en la arena
  PLAZA: { conde: [430, 960], pipa: [250, 790], bruno: [380, 720], tito: [510, 690], clemencia: [640, 660], lina: [800, 600], fermin: [920, 620], teo: [1080, 660], valeria: [1200, 640], botones: [1360, 740],
    prospero: [-330, 760], ramiro: [-260, 620], rosa: [-380, 640], severino: [-520, 560], tarifa: [-900, 700], baron: [-720, 880], beige: [-1050, 820], hortensia: [-1250, 650], lola: [-1500, 1250],
    patitos: [[-150, 560], [-80, 600], [-160, 660]], barquito: [-100, 48, 870] },
  CLUB: { mesa: [380, 760], silla4: [520, 640], conde: [-330, 1290], barTop: 110 },
};
const popsFinCB = S => [S.pincha1, S.pincha2, S.pincha3, S.pincha3 + 1.0, S.pincha4, S.pincha4 + .75, S.pincha4 + 1.5];
/* ---------- ayudas ---------- */
/* el alba: un velo malva y frío sobre el atardecer del mapa (como el muelle de «Capitán Niebla»), k 0…1 */
function albaCB(k = 1) { if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(222,206,232,${.9 * k})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* el paraguas rosa de Lina abierto, cogido del mango: (x, y = altura de la mano, z); la copa queda por encima */
function paraguasLinaCB(x, y, z, k = 1) { const s = PS(z) * k, p = PJ(x, -(y + 62 * k), z); ctx.fillStyle = 'rgb(232,110,150)'; ctx.beginPath(); ctx.moveTo(p[0] - 56 * s, p[1] + 20 * s); ctx.quadraticCurveTo(p[0], p[1] - 36 * s, p[0] + 56 * s, p[1] + 20 * s); for (let i = 4; i >= 0; i--) { const xx = p[0] - 56 * s + i * 28 * s; ctx.quadraticCurveTo(xx + 14 * s, p[1] + 12 * s, xx, p[1] + 20 * s); } ctx.fill();
  ctx.fillStyle = 'rgb(246,150,180)'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 34 * s); ctx.lineTo(p[0] - 30 * s, p[1] + 16 * s); ctx.lineTo(p[0] - 12 * s, p[1] + 18 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgb(60,40,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 10 * s); ctx.lineTo(p[0], p[1] + 62 * s); ctx.quadraticCurveTo(p[0], p[1] + 70 * s, p[0] + 8 * s, p[1] + 68 * s); ctx.stroke(); }
/* el paraguas cerrado en la mano de Lina, como una aguja: ang = ángulo en pantalla (0 a la derecha, −π/2 arriba) */
function agujaLinaCB(id, f, x, y, z, ang, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .5, hy = C.y + C.h * c * .56, L = 66 * PS(z) * U, ex = hx + Math.cos(ang) * L, ey = hy + Math.sin(ang) * L; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(232,110,150)'; ctx.lineWidth = Math.max(1.5, c * 1.1); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(lerp(hx, ex, .86), lerp(hy, ey, .86)); ctx.stroke();
  ctx.strokeStyle = 'rgb(60,40,40)'; ctx.lineWidth = Math.max(1, c * .6); ctx.beginPath(); ctx.moveTo(lerp(hx, ex, .84), lerp(hy, ey, .84)); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore(); T0(); }
/* el chubasquero rosa de Lina, doblado al brazo */
function chubasqueroCB(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .55, hy = C.y + C.h * c * .58; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(236,120,160)'; ctx.beginPath(); ctx.roundRect(hx - 2.5 * c, hy - 1.5 * c, 5 * c, 4 * c, c); ctx.fill(); ctx.fillStyle = 'rgb(250,170,196)'; ctx.fillRect(hx - 1.5 * c, hy - .4 * c, 3 * c, c); ctx.restore(); T0(); }
/* el paño blanco en la mano del becario, frotando en círculos */
function panoManoCB(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, hx = C.x + side * C.w * c * .6 + Math.cos(t * 7) * c * 1.2, hy = C.y + C.h * c * .6 + Math.sin(t * 7) * c * .8; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(240,240,236)'; ctx.beginPath(); ctx.roundRect(hx - 2.5 * c, hy - 1.5 * c, 5 * c, 3.5 * c, c * .8); ctx.fill(); ctx.fillStyle = 'rgb(210,210,206)'; ctx.fillRect(hx - 1.5 * c, hy + .2 * c, 3 * c, .8 * c); ctx.restore(); T0(); }
/* las ondas en el agua alrededor de quien flota */
function ondasCB(t, x, z, rx = 40, k = 1) { if (z - CAM.z < 15) return; const p = PJ(x, 0, z), s = PS(z); ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${.55 * k})`; ctx.lineWidth = Math.max(.8, 1.2 * s); for (let i = 0; i < 2; i++) { const u = ((t * .5 + i * .5 + x * .001) % 1); ctx.globalAlpha = (1 - u) * .8 * k; ctx.beginPath(); ctx.ellipse(p[0], p[1], (rx + u * 70) * s, (rx + u * 70) * .3 * s, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
/* alguien que flota en el agua del mundo: el sprite (girado si hace falta) se recorta por la línea del agua (y 0) y lleva sus ondas;
   o.rot, o.flip, o.cx (x del centro de las ondas), o.w (ancho de las ondas), o.h (altura para la marca del diálogo), o.after */
function flotandoCB(put_, id, f, x, y, z, o = {}) { put_(o.zs ?? z - .3, () => { const wy = toPx(PJ(x, 0, z))[1]; ondasCB(T_TP, o.cx ?? x, z, (o.w ?? 60) * .6, 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, Math.round(wy)); ctx.clip(); flanAplasta(id, f, x, y, z, o.sx ?? 1, o.sy ?? 1, { flip: o.flip, rot: o.rot, k: o.k }); ctx.restore(); T0();
  posMark(id, o.cx ?? x, Math.max(0, y), z, o.h ?? 40); if (o.after) o.after(); }); }
/* alguien sentado en la arena: el sprite achaparrado y un montoncito de arena que le tapa los pies */
function sentadoCB(put_, id, f, x, z, o = {}) { luchador(put_, id, f, x, 0, z, { sx: o.sx ?? 1.1, sy: o.sy ?? .8, flip: o.flip, rot: o.rot, h: (ALTO[id] ?? 70) * .8, after: () => { const [fx, fy] = pxFoot(x, 0, z), s = PS(z) * U, w = (o.w ?? 40) * s; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(236,212,164)'; ctx.beginPath(); ctx.ellipse(fx, fy - 2 * s, w, 7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(170,140,100,.35)'; ctx.beginPath(); ctx.ellipse(fx, fy + 1 * s, w * 1.05, 4 * s, 0, 0, PI); ctx.fill(); ctx.restore(); T0(); if (o.after) o.after(); } }); }
/* el cerco limpio en el polvo de la barra, donde estaba el Conde (x, y altura del tablero, z) */
function cercoCB(x, y, z, r = 44) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.fillStyle = 'rgba(28,16,12,.6)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * s, r * .36 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(200,196,180,.32)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(); ctx.fillStyle = 'rgba(255,240,210,.08)'; ctx.beginPath(); ctx.ellipse(p[0] - r * .3 * s, p[1] - r * .08 * s, r * .3 * s, r * .08 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* un cartelito blanco escrito a mano sobre un palito (x, y altura de la base del palito, z) */
function cartelitoFinCB(txt, x, y, z, k = 1) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.05); ctx.strokeStyle = 'rgb(120,100,80)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -14 * s); ctx.stroke(); ctx.fillStyle = 'rgb(250,246,232)'; ctx.fillRect(-18 * s, -30 * s, 36 * s, 17 * s); ctx.fillStyle = 'rgb(50,46,60)'; ctx.font = `700 ${Math.max(3, 8.5 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, -21.5 * s); ctx.restore(); }
/* la bandeja de vasos de Tarifa (la de 50_escenas.js) con su cartelito («1 almadólar») */
function bandejaTarifaFinCB(t, x, z) { if (hayFinCB('bandejaVasosCB')) bandejaVasosCB(t, x, z, 6); else bandejaTP(x, 96, z - 24, 1, 0, t); cartelitoFinCB('1 almadólar', x + 30, 100, z - 26, .9); }
/* el sol del mediodía sobre la plaza (solo asoma cuando la cámara mira hacia arriba) */
function solPlazaCB() { const q = toPx(PJ(900, -3200, 5000)); if (q[1] < -H * .5 || q[1] > H * 1.3 || q[0] < -W * .4 || q[0] > W * 1.4) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], H * .42); g.addColorStop(0, 'rgba(255,240,200,.75)'); g.addColorStop(.25, 'rgba(255,230,180,.35)'); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - H * .42, q[1] - H * .42, H * .84, H * .84); ctx.fillStyle = 'rgba(255,252,236,.95)'; ctx.beginPath(); ctx.arc(q[0], q[1], H * .045, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
const vasoEnManoCB = (id, f, x, y, z, o) => { if (hayFinCB('vasoManoCB')) vasoManoCB(id, f, x, y, z, o); };
const burbFinCB = (...a) => { if (hayFinCB('burbujaCB')) burbujaCB(...a); };
/* provisionales mientras no existe 24_cielo.js (agente B): una ballena de vidrio sin detalle, para encuadrar */
function provNaveCB(t, x, y, z) { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -y - 420, z); ctx.save(); ctx.fillStyle = 'rgba(40,110,80,.75)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 2900 * s, 560 * s, -.03, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(210,216,224,.9)'; ctx.beginPath(); ctx.arc(p[0] + 2700 * s, p[1] + 60 * s, 420 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(190,200,210,.35)'; ctx.lineWidth = Math.max(1, 6 * s); for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(p[0] + i * 600 * s, p[1] - 560 * s); ctx.lineTo(p[0] + (i + 1) * 600 * s, p[1] + 560 * s); ctx.stroke(); } ctx.restore(); }
/* ---------- LA BAJADA · la playa al amanecer ---------- */
const caraBajadaCB = (who, t, S, i) => ({ talk: hablaTP(who, t), blink: blinkAt(t, i + 11), ...(who === 'fermin' ? { wide: t < S.yalose - .1, happy: t > S.yalose - .1 } : who === 'severino' ? { card: t > S.pincha3 + .8, happy: t > S.bajadoE } : who === 'botones' ? { happy: true, disp: 'OK' } : { happy: true }) });
/* dónde está Lina en cada momento: delante y a la izquierda de la burbuja que toca pinchar, andando entre una y otra */
function linaBajadaCB(t, pops) { const P = CBF.BUR.map(([, x, z]) => [x - 128, z - 50]); let x = P[0][0], z = P[0][1], anda = false;
  for (let i = 1; i < P.length; i++) { const a = pops[i - 1] + .35, b = pops[i] - .15; if (t <= a) break; const u = sm(seg(t, a, b)); x = lerp(P[i - 1][0], P[i][0], u); z = lerp(P[i - 1][1], P[i][1], u); anda = u > 0 && u < 1; }
  return { x, z, anda }; }
function sceneBajadaCB(t) { T_TP = t; SOL.on = 0; const S = CBBAJ, B = CBF.BUR, pops = popsFinCB(S), [CX, CZ] = CBF.CONDE, [RX, RZ] = CBF.RAM, su = lerp(.82, .62, seg(t, S.A, S.END));
  const L = linaBajadaCB(t, pops), pl = seg(t, S.planea, S.pincha1 - .25), enAire = t < S.pincha1 - .25, x0 = lerp(-1900, -1500, seg(t, S.A, S.planea)), lx = enAire ? lerp(x0, L.x, sm(pl)) : L.x, lz = enAire ? lerp(1380, L.z, sm(pl)) : L.z, lalt = enAire ? (pl > 0 ? 420 * Math.pow(1 - pl, 1.3) : 420 + (S.planea - t) * 55) : 0;
  const ro = sm(seg(t, S.rosa, S.rosa + 2.0)), rox = lerp(-600, CBF.ROSA[0], ro), roz = lerp(1250, CBF.ROSA[1], ro), R_ = CBF.RESB, chof = S.resbala + 2.15;
  const wideC = cEnc(-900, 1650, .5, -300, 80, 450, -230), planeaC = cEnc(lx + 40, lz, 1.25, -(lalt + 30), 60, lz - 760, -200), pinchaC = i => cEnc(B[i][1] - 70, B[i][2], 1.45, -70, 80, B[i][2] - 680, -120),
    pinchaW = cEnc(-460, 1620, .95, -110, 80, 820, -160), pinchaW2 = cEnc(100, 1620, .9, -120, 80, 760, -170), naveC = cEnc(-2200, 2300, .8, -230, 90, 800, -200),
    flotaC = cEnc(640, 1800, 1.0, -50, 60, 420, -45), condeF = cEnc(CX - 70, CZ, 2.0, -40, 50, CZ - 600, -40), ramF = cEnc(RX, RZ, 2.6, -20, 50, RZ - 520, -30),
    rosaC = cEnc(-100, 1500, .8, -120, 70, 500, -170), dosC = cEnc(620, 1720, 1.15, -60, 70, 420, -70), finC = cEnc(-100, 1650, .6, -140, 60, 520, -160),
    linaCU = () => cuTP('lina', L.x, L.z, 1.0, { d: 280 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wideC, .94)], [S.planea, wideC]])], [S.planea, planeaC], [S.pincha1 - .2, pinchaC(0)], [S.nohesido, cuTP('fermin', B[0][1], B[0][2], 1.0, { d: 300 })], [S.yalose, linaCU()], [S.pincha2 - .4, pinchaC(1)], [S.pincha3 - .4, pinchaW], [S.bajado, cuTP('severino', B[3][1], B[3][2], .9, { d: 300 })], [S.pincha4 - .5, pinchaW2], [S.escudo, linaCU()],
    [S.resbala, naveC], [S.flota, flotaC], [S.floto, condeF], [S.mejor, ramF], [S.sostenia, condeF], [S.rosa, rosaC], [S.habajado, dosC], [S.hebajado, ramF], [S.nuncavio, ramF], [S.ninguna, condeF], [S.preciosas, condeF], [S.sesirve, t2 => camKeys(t2, [[S.sesirve, finC], [S.END, push(finC, .92)]])]]));
  fill('#000');
  drawPlaya(t, { ren: 1, sunset: su, umbrellas: false, items: put_ => {
    /* el Gran Sifón varado, como una ballena de vidrio */ put_(CBF.NAVE[1], () => { if (hayFinCB('granSifonCB')) granSifonCB(t, CBF.NAVE[0], 0, CBF.NAVE[1], { varado: true, gas: 0, k: 1, red: 0 }); else provNaveCB(t, CBF.NAVE[0], 0, CBF.NAVE[1]); });
    /* las burbujas con gente: bajan despacio, rebotan en la arena mojada (no se pegan) y esperan la aguja de Lina */
    B.forEach(([who, bx, bz, r], i) => { const Tp = pops[i], Tg = Tp - CBF.DWELL[i], f = caraBajadaCB(who, t, S, i);
      if (t < Tp) { const alt = t < Tg ? r + (Tg - t) * 70 : r + 16 * Math.abs(Math.sin((t - Tg) / .7 * PI)), x = bx + (t < Tg ? Math.sin(t * .7 + i) * 14 : 0);
        put_(bz, () => { burbFinCB(t, x, alt, bz, r, { who, f, rot: Math.sin(t * 1.3 + i) * .1, k: 1 }); posMark(who, x, alt - r * .5, bz, ALTO[who] ?? 70); }); }
      else { const a = t - Tp, caida = seg(a, 0, .22), y = r * .55 * (1 - caida * caida), sq = Math.sin(seg(a, .2, .42) * PI);
        if (a < .35) put_(bz, () => burbFinCB(t, bx, r, bz, r, { pop: a / .35 }));
        luchador(put_, who, f, bx, y, bz, { sx: 1 + .3 * sq, sy: 1 - .32 * sq, flip: true });
        put_(bz - 2, () => ono('¡PLOP!', t, Tp, bx, r + 50, bz, '#ffe6b0', .7)); } });
    /* Lina: planea con el paraguas abierto, aterriza y pincha cada burbuja con la punta del paraguas cerrado */
    { const lf = { happy: t > S.yalose - .2 || t < S.pincha1 - .3, wide: win(t, S.nohesido - .2, S.yalose - .2), talk: hablaTP('lina', t), blink: blinkAt(t, 2), ...(L.anda ? andarTP(t) : {}) }, pin = pops.findIndex(p => Math.abs(t - p) < .34);
      if (enAire) put_(lz + 1, () => paraguasLinaCB(lx + 4, lalt + 40, lz + 1, 1));
      actor(put_, 'lina', lf, lx, lalt, lz, { flip: false, shadow: !enAire || lalt < 200, after: () => { if (enAire) return; let ang = PI / 2 + .3; if (pin >= 0) { const [, bx, , r] = B[pin]; ang = Math.atan2(-(r * .45 - 26), (bx - r * .6) - (lx + 14)); } agujaLinaCB('lina', lf, lx, lalt, lz, ang, {}); } }); }
    /* el Conde: resbala por la bandeja de la nave varada, cae al agua (una parábola corta) y flota boca arriba */
    if (t > S.resbala && t < chof) { const sl = sm(seg(t, S.resbala + .2, S.resbala + 1.6)), ca = seg(t, S.resbala + 1.6, chof), x = ca > 0 ? lerp(R_.b[0], R_.c[0], ca) : lerp(R_.a[0], R_.b[0], sl), y = ca > 0 ? lerp(R_.b[1], 0, ca) + 70 * Math.sin(ca * PI) : lerp(R_.a[1], R_.b[1], sl), z = ca > 0 ? lerp(R_.b[2], R_.c[2], ca) : lerp(R_.a[2], R_.b[2], sl);
      luchador(put_, 'conde', { flat: true, wide: true, monoculo: false, bares: 0 }, x, y, z, { rot: lerp(.3, 1.2, sl) + ca * .8, shadow: false, h: 60 }); }
    put_(R_.c[2] - 1, () => salpica(t, chof, R_.c[0], 0, R_.c[2], 2.4));
    if (t > S.flota - .1) { const bob = Math.sin(t * 1.1) * 4, cf = { flat: true, bares: 0, monoculo: false, wide: win(t, S.flota, S.mejor), sad: win(t, S.sostenia, S.preciosas - .2), happy: t > S.preciosas - .2, talk: hablaTP('conde', t), blink: blinkAt(t, 5) };
      flotandoCB(put_, 'conde', cf, CX, 14 + bob, CZ, { rot: -PI / 2 + Math.sin(t * .9) * .05, h: 70, w: 150, cx: CX - 75 });
      const rb = Math.sin(t * 1.4 + 1) * 3, rf = ramTP(t, { feet: false }); flotandoCB(put_, 'ramiro', rf, RX, -8 + rb, RZ, { flip: true, h: 36, w: 46, after: () => empapadoPQ('ramiro', rf, RX, -8 + rb, RZ, t, { flip: true }) });
      /* la burbujita que nace del pitorro del Conde, sube y revienta al sol */ if (t > S.preciosas + .3) { const a = t - S.preciosas - .3, Tb = 2.2, alt = 36 + a * 52, bx = CX - 134 + Math.sin(a * 2) * 8; if (a < Tb + .35) put_(CZ - 3, () => burbFinCB(t, bx, alt, CZ - 3, 13, { pop: seg(a, Tb, Tb + .35) })); } }
    /* Rosa llega por la arena con el paraguas verde hasta la orilla */
    if (t > S.rosa - .1) { const rf = { happy: t > S.hebajado, talk: hablaTP('rosa', t), blink: blinkAt(t, 4), ...(ro > 0 && ro < 1 ? andarTP(t) : {}) }; vecTP(put_, t, 'rosa', rf, rox, roz, { flip: false }); put_(roz - 2, () => paraguasVerdePQ(t, rox - 20, roz - 2, 1.1)); }
  }, fx: () => { albaCB(.9 - seg(t, S.A, S.END) * .3); bandada(t, S.A + 2.5, 11, { y: .18, n: 5, col: [70, 56, 80], dir: -1, size: .011 }); bandada(t, S.rosa + .5, 10, { y: .14, n: 4, col: [70, 56, 80], dir: 1, size: .009 }); } });
  postFx(t, { tone: [255, 234, 236], vig: .5 }); fadesFinCB(t, S, 1.2, .6); }
/* ---------- LA CUARTA SILLA · los dos sentados en la arena, el sol saliendo detrás ---------- */
function sceneSillaCB(t) { T_TP = t; SOL.on = 0; const S = CBSIL, [[RX, RZ], [CX, CZ]] = CBF.SILLA, su = lerp(.62, .42, seg(t, S.A, S.END));
  const dosC = cEnc(480, 1310, 1.45, -70, 60, 610, -55), ram = cuTP('ramiro', RX, RZ, 1.0, { d: 300, cy: 6 }), con = cuTP('conde', CX, CZ, .85, { d: 470, cy: 6 }), marC = cEnc(480, 1310, .48, -420, 90, 520, -120);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(dosC, .96)], [S.sentados, dosC]])], [S.subar, ram], [S.tres, con], [S.y, ram], [S.silla, con], [S.paraquien, ram], [S.delante, con], [S.pedira, t2 => camKeys(t2, [[S.pedira, con], [S.mar - .1, push(con, 1.14)]])], [S.mar, t2 => camKeys(t2, [[S.mar, marC], [S.END, push(marC, .95)]])]]));
  fill('#000');
  drawPlaya(t, { ren: 1, sunset: su, umbrellas: false, items: put_ => {
    put_(CBF.NAVE[1], () => { if (hayFinCB('granSifonCB')) granSifonCB(t, CBF.NAVE[0], 0, CBF.NAVE[1], { varado: true, gas: 0, k: 1, red: 0 }); else provNaveCB(t, CBF.NAVE[0], 0, CBF.NAVE[1]); });
    const rf = ramTP(t), cf = { flat: true, bares: 0, monoculo: false, sad: win(t, S.tres, S.y) || win(t, S.limpian, S.paraquien), happy: t > S.pedira + 2.2, talk: hablaTP('conde', t), blink: blinkAt(t, 5) };
    sentadoCB(put_, 'ramiro', rf, RX, RZ, { flip: false, w: 34, after: () => { placaTP(RX + 4, 16, RZ - 1, 1); empapadoPQ('ramiro', rf, RX, 0, RZ, t); } });
    sentadoCB(put_, 'conde', cf, CX, CZ, { flip: true, rot: .06, sy: .86, sx: 1.06, w: 60 });
  }, fx: () => { albaCB(.55); bandada(t, S.A + 4, 12, { y: .16, n: 4, col: [70, 56, 80], dir: 1, size: .009 }); } });
  postFx(t, { tone: [255, 236, 236], vig: .5 }); fadesFinCB(t, S, .8, .8); }
/* ---------- EPÍLOGO · la plaza, el domingo siguiente: la fuente con dos caños ---------- */
function sceneEpilogoCB(t) { T_TP = t; SOL.on = 0; const S = CBEPI, P = CBF.PLAZA, beat = Math.max(0, Math.sin(t * PI * 2)) * 3, mira = win(t, S.sube + .8, S.revienta + .6), [cx_, cz_] = P.conde;
  const sirve = seg(t, S.sirve, S.sirve + .3) * (1 - seg(t, S.sirve + 1.3, S.sirve + 1.7)), bF = t - S.burbuja, bAlt = 90 + 95 * (t - S.sube), bX = P.bruno[0] + 10 + Math.sin((t - S.sube) * 1.5) * 20;
  const wideC = cEnc(0, 760, .55, -160, 50, -300, -200), colaC = cEnc(400, 820, 1.1, -110, 70, 100, -160), pipa = cuTP('pipa', ...P.pipa, .9, { d: 320 }), conde = cuTP('conde', ...P.conde, .78, { d: 520 }), sirveC = cEnc(330, 860, 1.5, -80, 70, 230, -130), condeCU = cuTP('conde', ...P.conde, 1.0, { d: 480, cy: -20 }),
    barqC = cEnc(P.barquito[0], P.barquito[2], 2.6, -(P.barquito[1] + 10), 40, P.barquito[2] - 480, -120), fer = cuTP('fermin', ...P.fermin, 1.0, { d: 300 }), ferW = cEnc(P.fermin[0] - 40, P.fermin[1], 1.8, -110, 70, P.fermin[1] - 480, -130), sev = cuTP('severino', ...P.severino, .9, { d: 300 }), rosa = cuTP('rosa', ...P.rosa, .9, { d: 320 }), ram = cuTP('ramiro', ...P.ramiro, 1.0, { d: 300 }),
    subeC = t2 => cEnc(bX, P.bruno[1], 1.3, -Math.max(100, 90 + 95 * (t2 - S.sube)), 0, P.bruno[1] - 520, -150), crowdC = cEnc(100, 700, .8, -140, 60, -200, -200);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wideC, .94)], [S.cola, wideC]])], [S.cola, colaC], [S.otro, pipa], [S.gusto, conde], [S.sirve, sirveC], [S.doce, condeCU], [S.barquito, barqC], [S.pruebo, fer], [S.burbuja, ferW], [S.perdon, fer], [S.fe, sev], [S.congas, rosa], [S.estanque, ram], [S.pesado, rosa], [S.sube, subeC], [S.revienta + .75, crowdC], [S.sonrie, t2 => camKeys(t2, [[S.sonrie, condeCU], [S.END, push(condeCU, 1.1)]])]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 12, fiesta: 1, items: put_ => {
    if (hayFinCB('fuenteNuevaCB')) fuenteNuevaCB(t, put_, { conGas: true, llave: .3 });
    /* el Conde, de pie junto al segundo caño, sirviendo: la palanca baja y el chorro va al vaso de Pipa */
    vecTP(put_, t, 'conde', { happy: true, bares: 12, fizz: 1, ph: Math.floor(t * 5) % 4, lever: sirve, wide: mira && t < S.revienta + .3 }, cx_, cz_, { flip: true });
    if (hayFinCB('chorroCB') && t > S.sirve && t < S.sirve + 2.2) put_(860, () => chorroCB(t, S.sirve + .1, [cx_ - 18, 124, cz_ - 4], [P.pipa[0] + 18, 34, P.pipa[1] - 2], { dur: .35, fin: 1.2, w: 9 }));
    /* la cola de los vasos (Pipa la primera) */
    for (const [id, f] of [['pipa', { wide: win(t, S.otro - .2, S.otro + .8) }], ['bruno', { mouthO: win(t, S.sube - .6, S.sube + .3) }], ['tito', {}], ['clemencia', {}]]) { const [x, z] = P[id], y = id === 'pipa' ? 0 : beat, ff = { happy: true, wide: mira, ...f };
      vecTP(put_, t, id, ff, x, z, { flip: x > cx_, y, after: () => vasoEnManoCB(id, ff, x, y, z, { flip: x > cx_, lleno: id === 'pipa' ? seg(t, S.sirve + .35, S.sirve + 1.3) : .8, espuma: id === 'pipa' ? seg(t, S.sirve + .7, S.sirve + 1.4) : .3 }) }); }
    /* los patitos, junto a Ramiro, con un vaso cada uno */ P.patitos.forEach(([x, z], i) => { const y = beat * (i % 2), pf = { eye: mira ? 'w' : 'o', beak: Math.floor(t * 3 + i) % 4 === 0 }; vecTP(put_, t, 'patitoKF', pf, x, z, { flip: i % 2 === 0, y, after: () => vasoEnManoCB('patitoKF', pf, x, y, z, { flip: i % 2 === 0, lleno: .7, k: .7, alto: .5 }) }); });
    vecTP(put_, t, 'ramiro', ramTP(t), ...P.ramiro, { flip: true, after: () => placaTP(P.ramiro[0] + 4, 20, P.ramiro[1] - 1, 1) });
    { const rf = { happy: true, wide: mira }; vecTP(put_, t, 'rosa', rf, ...P.rosa, { flip: false, y: beat * .5, after: () => vasoEnManoCB('rosa', rf, P.rosa[0], beat * .5, P.rosa[1], { lleno: .6 }) }); }
    /* Lina con el chubasquero rosa al brazo; Fermín prueba con gas y le sale una burbuja */
    { const lf = { happy: true, wide: mira, blush: win(t, S.burbuja + .3, S.perdon + 1) }; vecTP(put_, t, 'lina', lf, ...P.lina, { flip: false, y: beat, after: () => chubasqueroCB('lina', lf, P.lina[0], beat, P.lina[1], {}) });
      const ff = { happy: t > S.perdon + .4 || t < S.pruebo, blush: t > S.burbuja, wide: win(t, S.burbuja, S.burbuja + 1.0) || mira, worry: win(t, S.pruebo, S.burbuja) }; vecTP(put_, t, 'fermin', ff, ...P.fermin, { flip: true, after: () => vasoEnManoCB('fermin', ff, P.fermin[0], 0, P.fermin[1], { flip: true, lleno: .5, espuma: .5 }) });
      if (bF >= 0 && bF < 1.9) put_(P.fermin[1] - 3, () => burbFinCB(t, P.fermin[0] + Math.sin(bF * 3) * 6, 66 + bF * 60, P.fermin[1] - 3, 11, { pop: seg(bF, 1.55, 1.9) })); }
    vecTP(put_, t, 'severino', { card: win(t, S.fe - .3, S.fe + 1.6), happy: true, wide: mira }, ...P.severino, { flip: false, y: beat * .5 });
    vecTP(put_, t, 'prospero', { sash: true, happy: true, wide: mira }, ...P.prospero, { flip: true, y: beat });
    vecTP(put_, t, 'teo', { happy: true, wide: mira }, ...P.teo, { flip: false, y: beat }); vecTP(put_, t, 'valeria', { happy: true, wide: mira }, ...P.valeria, { flip: true, y: beat * .7 });
    vecTP(put_, t, 'botones', { happy: true, disp: 'OK' }, ...P.botones, { flip: true });
    vecTP(put_, t, 'beige', { happy: true, wide: mira }, ...P.beige, { flip: false, y: beat * .4 }); vecTP(put_, t, 'hortensia', { happy: true, wide: mira }, ...P.hortensia, { flip: false, y: beat * .6 });
    put_(P.baron[1], () => baronDraw(t, P.baron[0], 50, P.baron[1], { happy: true, blink: blinkAt(t, 31) }, {}));
    vecTP(put_, t, 'tarifa', { happy: true, wide: mira }, ...P.tarifa, { flip: false, after: () => bandejaTarifaFinCB(t, P.tarifa[0] + 50, P.tarifa[1]) });
    vecTP(put_, t, 'lola', { happy: true, phones: true }, ...P.lola, { y: 70, flip: false, after: () => radioTP(t, P.lola[0] + 60, 70, P.lola[1] - 2, 1.3, 1) });
    /* el barquito de Pipa, que flota otra vez en el pilón */ if (hayFinCB('barquitoCB')) put_(P.barquito[2], () => barquitoCB(t, P.barquito[0], P.barquito[1], P.barquito[2], { flota: true }));
    /* la burbuja de un niño (Bruno) que sube hacia el sol y revienta */ if (t > S.sube && t < S.revienta + .45) put_(P.bruno[1] - 4, () => burbFinCB(t, bX, bAlt, P.bruno[1] - 4, 30, { pop: seg(t, S.revienta, S.revienta + .4), gas: .3 }));
  }, fx: () => solPlazaCB() });
  if (win(t, S.revienta, S.revienta + .6)) onomaGO(t, S.revienta, '¡POP!', .52, .4, '255,236,150');
  postFx(t, { tone: [255, 240, 220], vig: .45 }); fadesFinCB(t, S, .8, .8); }
/* ---------- LA JUNTA · el Club sin paño en la barra ---------- */
function sceneJuntaClubCB(t) { T_TP = t; const S = CBJUN, C = CBF.CLUB, [MX, MZ] = C.mesa, [SX, SZ] = C.silla4, be = sm(seg(t, S.limpien + 1.0, S.viene - .1)), bx = lerp(700, 645, be), bz = lerp(610, 655, be), tiembla = t > S.cajon && t < S.cajon + .5 ? Math.sin((t - S.cajon) * 70) * 6 * (1 - (t - S.cajon) / .5) : 0;
  const wideC = cEnc(0, 900, .78, -160, 40, -250, -170), juntaC = cEnc(MX, MZ, 1.5, -110, 50, MZ - 720, -160), juntaL = cEnc(MX - 70, MZ, 2.4, -110, 50, MZ - 560, -150), juntaR = cEnc(MX + 70, MZ, 2.4, -110, 50, MZ - 560, -150), barC = cEnc(C.conde[0], C.conde[1], 1.5, -140, 20, C.conde[1] - 800, -160), sillaC = cEnc(SX, SZ, 2.2, -70, 70, SZ - 620, -120);
  const cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wideC, .93)], [S.queda, wideC]])], [S.queda, juntaC], [S.singas, barC], [S.sinbar, t2 => camKeys(t2, [[S.sinbar, juntaC], [S.pausa, push(juntaC, 1.08)]])], [S.pausa, wideC], [S.limpien, sillaC], [S.viene, juntaL], [S.viene2, juntaR], [S.cajon, wideC]]);
  camSet({ ...cam, ty: cam.ty + tiembla }); fill('#000');
  const items = put_ => { /* la Junta no está: está presa; en el Club solo queda alguien que limpia la cuarta silla */
    /* el sitio del Conde, vacío: un cerco limpio en el polvo de la barra (se registra delante de la barra para dibujarse encima) */ put_(C.conde[1] - 60, () => cercoCB(C.conde[0], C.barTop, C.conde[1], 44));
    if (t > S.limpien + 1.0) vecTP(put_, t, 'becario', { wide: t > S.viene, ...(be > 0 && be < 1 ? andarTP(t) : {}) }, bx, bz, { flip: true, after: () => { if (t > S.viene - .1) panoManoCB('becario', {}, bx, 0, bz, t, { flip: true }); } }); };
  if (hayFinCB('drawClubCB')) drawClubCB(t, { lamp: 1, barra: 0, silla: seg(t, S.limpien, S.limpien + 1.2), items }); else drawJuntaAP(t, { lamp: 1, items });
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); fadeTo('#000', seg(t, S.cajon + .3, S.cajon + .9)); }
/* LA JUNTA: las tres sombras, presas en sus catres de la bóveda («El Conde se queda en Almagre…»); en la pausa, corte al Club vacío,
   donde un becario limpia la cuarta silla mientras se oye la orden (sceneJuntaClubCB) */
function sceneJuntaCB(t) { const S = CBJUN; if (t >= S.pausa) return sceneJuntaClubCB(t); T_TP = t; SOL.on = 0; const C = CLB_D, turno = juntaTurnoCB(t, S);
  const wide = cEnc(380, 760, 1.3, -100, 60, 120, -140), dos = cEnc(250, 760, 2.1, -80, 60, 300, -110), uno = cEnc(510, 910, 2.4, -70, 60, 470, -100);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.queda, wide]])], [S.singas, dos], [S.sinbar, t2 => camKeys(t2, [[S.sinbar, uno], [S.pausa, push(uno, 1.06)]])]])); fill('#000');
  drawGaleria(t, { statue: false, clock: '0:40', items: put_ => { C.SOMBRAS.forEach(([x, z], i) => { put_(z + 40, () => catreBovCB(x, z, i)); actor(put_, 'junta', { talk: hablaTP('junta', t) && turno === i }, x, 40, z, { shadow: false, flip: i === 2, noMark: turno !== i, zs: z - 6 }); }); } });
  postFx(t, { tone: [150, 150, 176], vig: .85 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); fadeTo('#000', seg(t, S.pausa - .5, S.pausa)); }
/* ---------- EL CARTEL ---------- */
function sceneCartelCB(t) { T_TP = t; SOL.on = 0; const S = CBCAR, a = t - S.A, k = insK(); fill('#0b0a10');
  /* las burbujas iridiscentes que suben despacio por detrás del título: un mundo plano con la cámara quieta */
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); const enMundo = (sx, sy, z) => [sx * z / FOC, 150 - sy * z / FOC];
  for (let i = 0; i < 16; i++) { const z = 380 + hsh(i, 1) * 420, r = 18 + hsh(i, 2) * 46, per = 16 + hsh(i, 3) * 10, u = ((a / per) + hsh(i, 4)) % 1, sx = (hsh(i, 5) - .5) * 1700 + Math.sin(a * .8 + i) * 30, [x, y] = enMundo(sx, 620 - u * 1240, z); burbFinCB(t, x, y, z, r, { a: .85 }); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .8); ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `${150 * k}px "Bebas Neue", sans-serif`; ctx.fillText('LAS BURBUJAS SON ETERNAS', W / 2, H * .3);
  const ru = clamp((a - 3.0) / .7); if (ru > 0) { ctx.globalAlpha = ru; ctx.font = `600 ${44 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(170,226,255)'; ctx.fillText('«Ninguna burbuja es eterna. Por eso hay que mojarse.»', W / 2, H * .42); }
  ctx.globalAlpha = clamp((a - 1.2) / .8); pxPantallaMO('lina', { happy: true }, W * .3, H * .88, H * .16); pxPantallaMO('ramiro', { spy: true, feet: true }, W * .41, H * .88, H * .15); pxPantallaMO('rosa', { happy: true }, W * .54, H * .88, H * .24); pxPantallaMO('conde', { happy: true, bares: 12, fizz: 1 }, W * .69, H * .88, H * .3);
  ctx.globalAlpha = clamp((a - 5.0) / .8); ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillText('RAMIRO LAGOS VOLVERÁ', W / 2, H * .94);
  ctx.globalAlpha = clamp((a - 7.0) / .8); ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(150,150,165)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .1);
  ctx.restore(); T0();
  /* la burbuja que sube hasta ETERNAS y revienta justo cuando aparece la regla */ { const Tp = 3.0, u = clamp(a / Tp), [x, y] = enMundo(540 + Math.sin(a * 2) * 12, lerp(600, -200, sm(u)), 400); if (a < Tp + .4) burbFinCB(t, x, y, 400, 34, { pop: seg(a, Tp, Tp + .4) }); }
  if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
