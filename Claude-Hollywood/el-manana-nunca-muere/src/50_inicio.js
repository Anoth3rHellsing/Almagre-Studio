/* =====================================================================
   EL MAÑANA NUNCA MUERE · EL PRÓLOGO, LOS TÍTULOS, EL HOTEL Y EL AUTOBÚS (agente D)
   scenePrologoMN (MNPRO) Ciudad Rejilla al alba: la Torre con la planta 100 a oscuras; la cola del reloj de fichar; la megafonía; ¡CLAC!
   sceneTitulosMN (MNTTL) el título: la tarjeta de fichar muy de cerca; baja el tampón y el sello que deja es EL MAÑANA NUNCA MUERE
   sceneHotelMN   (MNHOT) el Hotel Medialuna antes de amanecer: la 48 baja de puntillas; Doña Paz, Artabán en el timbre, la campanilla
   sceneBusMN     (MNBUS) la línea 7: la 48, Lina y Fermín; la tarjeta («MAÑANA · 8:00»); la caja a la que se le ve el pico
   Lo que escriben otros módulos (drawTorreMN y torreCamMN, drawBusMN, busCamMN y BUS_MN, relojFicharMN, bocinaMN, tarjetaPantMN,
   avionPantMN, el sprite b48) se llama siempre con guarda y tiene aquí un sustituto sencillo. Lo que suena (los ¡CLAC!, el sello del
   título, la campanilla, el teléfono, el sello de la tarjeta, el cuac) cae en los instantes de SON_MN (65_musica.js) si ya existen
   (iniSonMN). Todo lo de este archivo lleva un prefijo de escena (ini, pro, ttl, hot, l7).
   ===================================================================== */
LOAD_MO.push(['Sellando la tarjeta de mañana…', () => ttlPaintMN()]);
const INI_MN = {};
const iniFadesMN = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* una cámara que no está delante del sujeto: la cámara en (cx, cy, cz) y el sujeto (xs, yc, z) en la pantalla en (sx, sy) */
const iniCamMN = (xs, z, ps, yc, sy, cx, cz, cy, sx = 0) => ({ x: cx, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps, tx: sx - (xs - cx) * ps });
/* como camKeys, pero interpola también tx */
function iniKeysMN(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
const iniPushMN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: c.ty * k, tx: (c.tx ?? 0) * k });
/* los instantes exactos del sonido (SON_MN, de 65_musica.js), si ya existen: lo que suena (¡CLAC!, campanilla, sello) cae donde lo pone la partitura */
const iniSonMN = (k, def) => (typeof SON_MN !== 'undefined' && typeof SON_MN[k] === 'number') ? SON_MN[k] : def;

/* =====================================================================
   LO DE AYER · viernes 8 de enero, 7:55, Ciudad Rejilla
   La cola avanza un puesto con cada ¡CLAC! (S.clac y S.clac2): el primero de la fila va hasta el reloj, ficha y se marcha al ascensor,
   y todos los demás dan un saltito a la vez. La fila es la de vestibuloMN (colaMN); aquí se llevan las cuentas de quién es quién
   (la identidad j de cada becario no cambia cuando la fila da la vuelta) para poder dibujar aparte al que ficha y a los dos que hablan.
   ===================================================================== */
const PRO_MN = { PASO: 78, ASK: 8, ANS: 7 };
const proIdMN = j => j === PRO_MN.ANS || (j > 13 && (j * 5 + 2) % 7 === 0) ? 'becarioA' : 'becario';
/* el punto de la fila que está a d cm del reloj */
function proPuntoMN(d) { const P = MNV.COLA; let L = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= L + l || i === P.length - 1) { const u = (d - L) / l; return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)]; } L += l; } return P[0]; }
/* la Torre por fuera si aún no está la de verdad (drawTorreMN): una silueta en pantalla, con todas las ventanas iguales y la última planta a oscuras */
function proTorreMN(t, a) { const k = insK(), yo = lerp(70, -30, sm(a)) * k, cx = W / 2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(48,58,82)'); g.addColorStop(.55, 'rgb(112,122,146)'); g.addColorStop(.86, 'rgb(196,190,192)'); g.addColorStop(1, 'rgb(150,150,160)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  /* las otras torres, todas iguales */
  for (let i = 0; i < 12; i++) { const x = W * (-.02 + i * .094) + (i % 2) * 14 * k, w = 96 * k, y0 = H * (.34 + (i % 3) * .05) + yo * .6; if (Math.abs(x + w / 2 - cx) < 190 * k) continue; ctx.fillStyle = i % 2 ? 'rgb(92,100,120)' : 'rgb(102,110,130)'; ctx.fillRect(x, y0, w, H - y0);
    for (let r = 0; r < 26; r++) for (let c = 0; c < 4; c++) { const lit = hsh(i * 31 + c, r) < .16; ctx.fillStyle = lit ? 'rgba(244,222,168,.75)' : 'rgba(60,68,90,.55)'; ctx.fillRect(x + (10 + c * 21) * k, y0 + (12 + r * 21) * k, 13 * k, 10 * k); } }
  /* la Torre Sinergia */
  { const w = 300 * k, x0 = cx - w / 2, y0 = H * .09 + yo, g = ctx.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, 'rgb(70,78,98)'); g.addColorStop(.7, 'rgb(58,66,84)'); g.addColorStop(1, 'rgb(44,50,66)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, H - y0 + 80 * k);
    ctx.fillStyle = 'rgb(36,40,54)'; ctx.fillRect(x0 - 8 * k, y0 - 10 * k, w + 16 * k, 12 * k); ctx.fillRect(cx - 3 * k, y0 - 90 * k, 6 * k, 82 * k);
    for (let r = 0; r < 46; r++) for (let c = 0; c < 11; c++) { const lit = r > 0 && hsh(c + 3, r + 11) < .42, flick = lit && hsh(c, r) < .04 && Math.sin(t * 9 + c) > .6; ctx.fillStyle = r === 0 ? 'rgb(18,20,28)' : lit && !flick ? 'rgb(240,220,170)' : 'rgb(84,94,118)'; ctx.fillRect(x0 + (14 + c * 25.2) * k, y0 + (16 + r * 20) * k, 17 * k, 11 * k); }
    ctx.fillStyle = 'rgb(206,210,222)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A.', cx, y0 - 30 * k); }
  { const g = ctx.createLinearGradient(0, H * .8, 0, H); g.addColorStop(0, 'rgba(170,172,184,0)'); g.addColorStop(1, 'rgba(170,172,184,.55)'); ctx.fillStyle = g; ctx.fillRect(0, H * .8, W, H * .2); }
  ctx.restore(); T0(); }
function scenePrologoMN(t) { T_TP = t; SOL.on = 0; const S = MNPRO, Q = PRO_MN;
  /* 1 · la Torre desde la calle de enfrente, con la planta 100 a oscuras */
  if (t < S.cola) { const a = seg(t, S.A, S.cola); fill('#000');
    if (typeof drawTorreMN === 'function') { camSet(typeof torreCamMN === 'function' ? torreCamMN('alba', seg(t, S.A + .4, S.cola - .5)) : { x: 0, y: -150, z: 0, zoom: 1, ty: 0 }); drawTorreMN(t, { hora: 'alba', planta100: 0, luces: .4, abiertas: 0, aviones: 0, cola: 1 }); } else proTorreMN(t, a);
    postFx(t, { tone: [222, 228, 240], vig: .55 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.1)); return; }
  /* 2 · el vestíbulo. La cuenta de la fila: n = cuántos han fichado ya, av = lo que lleva andado el paso que se está dando */
  const C = [iniSonMN('proClac', S.clac + .5), iniSonMN('proClac2', S.clac2 + .6), 1e9]; let n = 0, av = 0; for (const c of C) { const u = sm(seg(t, c + .3, c + 1.0)); if (u >= 1) n++; else if (u > 0) av = u * Q.PASO; }
  const pos = j => proPuntoMN((j - n + 1) * Q.PASO - av), [ax, az] = pos(Q.ASK), [bx, bz] = pos(Q.ANS), salto = av > 0 ? Math.sin(av / Q.PASO * PI) * 5 : 0;
  const suena = t > S.buenos - .75 && t < S.buenosE - .3 ? .65 + .35 * Math.sin(t * 19) : 0, cc = C.find(c => t < c + 1.2), clacU = t < cc + .3 ? seg(t, cc - .3, cc + .3) : 0;
  const lift = Math.max(...C.map(c => clamp(seg(t, c + 1.5, c + 1.9) - seg(t, c + 2.8, c + 3.15))));
  /* los planos */
  const wide = cEnc(-60, 540, 1.5, -110, 40, -200, -110), boc = cEnc(MNV.BOCINA.x + 12, MNV.BOCINA.z, 6.4, -MNV.BOCINA.y + 4, -20, 600, -262), oyen = x => cEnc(x, 120, 2.9, -30, 70, -260, -50),
    rel = iniCamMN(MNV.RELOJ.x, MNV.RELOJ.z, 3.0, -85, 20, -270, 600, -46, 150), duo = cEnc(-265, 330, 4.2, -34, 60, 150, -44), cuA = cEnc(-304, 330, 7.6, -30, 40, 150, -38), cuB = cEnc(-226, 330, 7.6, -30, 40, 150, -38), alto = cEnc(-40, 520, 1.34, -110, 60, -200, -150);
  camSet(planoTP(t, [[S.cola, t2 => camKeys(t2, [[S.cola, push(wide, .95)], [S.buenos, wide]])], [S.buenos, t2 => camKeys(t2, [[S.buenos, boc], [S.buenos + 2.5, push(boc, 1.08)]])], [S.buenos + 2.5, t2 => camKeys(t2, [[S.buenos + 2.5, oyen(-250)], [S.buenosE + .1, oyen(-150)]])],
    [S.buenosE + .1, t2 => iniKeysMN(t2, [[S.buenosE + .1, rel], [S.quien - .2, iniPushMN(rel, 1.05)]])], [S.quien - .2, duo], [S.hacemos - .15, cuA], [S.ayer - .15, cuB], [S.ayerE + .12, t2 => camKeys(t2, [[S.ayerE + .12, alto], [S.END, push(alto, 1.05)]])]]));
  fill('#000');
  vestibuloMN(t, { cola: 50, avance: av, colaId: i => proIdMN(i + n), colaF: () => ({ talk: false }), reloj: { hour: 7.92 + t / 3600, encendido: 1, clac: clacU, lleno: .9 }, bocina: suena, set: { lift, floor: '0' },
    hueco: (x, z) => (Math.abs(x + 150) < 2 && z > (av > 0 ? 721 + av : 715)) || (Math.abs(x - ax) < 3 && Math.abs(z - az) < 3) || (Math.abs(x - bx) < 3 && Math.abs(z - bz) < 3),
    items: put_ => {
      /* el que ficha (identidad k): espera en el primer puesto, va al reloj, ¡CLAC!, y se va al ascensor */
      C.forEach((c, k) => { if (k > n || t > c + 2.8) return; const R = route(t, [[c - 1.0, -150, 722], [c - .45, -150, 806], [c + .32, -150, 806], [c + 1.72, 250, 850], [c + 2.6, 352, 886]]);
        vecTP(put_, t, proIdMN(k), { talk: false, ...(R.moving ? andarTP(t, .13) : {}) }, R.x, R.z, { noMark: true, a: 1 - seg(t, c + 2.55, c + 2.8), y: R.moving ? Math.abs(Math.sin(t * 24)) * 2 : 0, flip: R.dir < 0 }); });
      /* los dos que hablan */
      vecTP(put_, t, 'becario', { wide: t >= S.hacemos - .1 && t < S.ayer }, ax, az, { y: salto, flip: !(t >= S.quien - .2 && t < S.ayerE) });
      vecTP(put_, t, 'becarioA', {}, bx, bz, { y: salto, flip: true });
    } });
  for (const c of C) ono('¡CLAC!', t, c, MNV.RELOJ.x + 70, 150, MNV.RELOJ.z - 30, '#e8ecf4', .8);
  postFx(t, { tone: [224, 230, 240], vig: .5 }); if (t > S.END - .3) fadeTo('#000', seg(t, S.END - .3, S.END)); }

/* =====================================================================
   TÍTULOS · EL MAÑANA NUNCA MUERE (11 s). La tarjeta de fichar de la 48, muy de cerca: cae en su sitio (¡CLAC!: SON_MN.ttlClac), la
   cámara recorre en diagonal dos semanas de sellos iguales (08:00, 18:00, SIN NOVEDAD) hasta la fila de hoy, vacía; se aleja, baja el
   tampón del reloj (SON_MN.ttlSello) y lo que deja en tinta morada no es «MAÑANA · 8:00» sino el título. «Almagre Studios presenta» y
   «una de Ramiro Lagos», a boli; un avión de papel rosa cruza. Todo en pantalla; la cartulina y el sello se pintan una vez en la carga.
   ===================================================================== */
const TTL_MN = { W: 1920, H: 1080, SW: 1500, SH: 640, TINTA: [92, 50, 148] };
function ttlPaintMN() { if (INI_MN.carta) return; const Q = TTL_MN, rnd = mulberry32(3108);
  /* la cartulina crema con su tabla impresa y los sellos de entrada y salida, todos iguales */
  { const c = mk(Q.W, Q.H), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, Q.W, Q.H); gr.addColorStop(0, 'rgb(244,235,210)'); gr.addColorStop(1, 'rgb(233,221,192)'); g.fillStyle = gr; g.fillRect(0, 0, Q.W, Q.H);
    for (let i = 0; i < 46; i++) { const x = rnd() * Q.W, y = rnd() * Q.H, r = 60 + rnd() * 200, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rnd() < .5 ? 'rgba(170,140,90,.07)' : 'rgba(255,250,236,.1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (let i = 0; i < 5200; i++) { g.save(); g.translate(rnd() * Q.W, rnd() * Q.H); g.rotate(rnd() * PI); g.fillStyle = rnd() < .5 ? `rgba(140,112,66,${.03 + rnd() * .07})` : `rgba(255,252,240,${.06 + rnd() * .12})`; g.fillRect(0, 0, 6 + rnd() * 24, 1.2); g.restore(); }
    const ink = a => `rgba(64,80,80,${a})`, y0 = 204, rh = 62, N = 10, X = [110, 470, 870, 1270, 1810];
    g.fillStyle = ink(.86); g.textBaseline = 'middle'; g.font = '700 34px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('SINERGIA S.A. · CONTROL DE PRESENCIA', 110, 108); g.textAlign = 'right'; g.fillText('BECARIA N.º 48', 1810, 108);
    g.fillRect(110, 136, 1700, 5); g.fillRect(110, 146, 1700, 1.5); g.font = '700 21px "Space Mono", monospace'; g.textAlign = 'left'; ['DÍA', 'ENTRADA', 'SALIDA', 'OBSERVACIONES'].forEach((s, i) => g.fillText(s, X[i] + 18, 178));
    g.fillStyle = ink(.5); for (let r = 0; r <= N; r++) g.fillRect(110, y0 + r * rh, 1700, 1.6); for (const x of X) g.fillRect(x, 158, 1.6, y0 + N * rh - 158);
    const DIAS = ['LUN 28 DIC', 'MAR 29 DIC', 'MIÉ 30 DIC', 'JUE 31 DIC', 'VIE 01 ENE', 'LUN 04 ENE', 'MAR 05 ENE', 'MIÉ 06 ENE', 'JUE 07 ENE', 'VIE 08 ENE'];
    const sello = (x, y, s, a, w = 190) => { g.save(); g.translate(x + (rnd() - .5) * 10, y + (rnd() - .5) * 5); g.rotate((rnd() - .5) * .06); g.strokeStyle = g.fillStyle = `rgba(118,84,160,${a})`; g.lineWidth = 3; g.beginPath(); g.roundRect(-w / 2, -22, w, 44, 6); g.stroke(); g.font = '700 30px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText(s, 0, 2);
      for (let q = 0; q < 26; q++) { g.fillStyle = `rgba(240,230,204,${.4 + rnd() * .5})`; g.beginPath(); g.arc((rnd() - .5) * w, (rnd() - .5) * 44, .8 + rnd() * 2.6, 0, TAU); g.fill(); } g.restore(); };
    DIAS.forEach((d, r) => { const y = y0 + (r + .5) * rh; g.fillStyle = ink(.82); g.font = '700 30px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText(d, X[0] + 18, y + 1); if (r < N - 1) { sello(X[1] + 200, y, '08:00', .5); sello(X[2] + 200, y, '18:00', .5); if (r) sello(X[3] + 270, y, 'SIN NOVEDAD', .3, 300); } });
    g.fillStyle = ink(.7); g.font = '700 19px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('MOD. 12-C · LA PUNTUALIDAD ES PRODUCTIVIDAD · NO DOBLAR · NO MOJAR · NO SOÑAR', 110, y0 + N * rh + 26);
    INI_MN.carta = c; }
  /* el sello del título: marco doble y dos líneas a lo ancho, con la tinta desigual de un tampón gastado */
  { const c = mk(Q.SW, Q.SH), g = c.getContext('2d'), col = cssc(Q.TINTA), wt = Q.SW - 200; g.strokeStyle = g.fillStyle = col; g.lineJoin = 'round';
    g.lineWidth = 16; g.beginPath(); g.roundRect(16, 16, Q.SW - 32, Q.SH - 32, 34); g.stroke(); g.lineWidth = 5; g.beginPath(); g.roundRect(42, 42, Q.SW - 84, Q.SH - 84, 20); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const fit = s => { g.font = '300px "Bebas Neue", sans-serif'; return 300 * wt / Math.max(1, g.measureText(s).width); };
    let p1 = Math.min(330, fit('EL MAÑANA')), p2 = Math.min(280, fit('NUNCA MUERE')); const tot = (p1 + p2) * .72 + 80, kf = Math.min(1, (Q.SH - 150) / tot); p1 *= kf; p2 *= kf;
    const yb1 = 92 + p1 * .08 + p1 * .72 + (Q.SH - 150 - tot * kf) / 2, yb2 = yb1 + 34 + p2 * .72;
    for (const [s, px, yb] of [['EL MAÑANA', p1, yb1], ['NUNCA MUERE', p2, yb2]]) { g.font = `${px}px "Bebas Neue", sans-serif`; const w = g.measureText(s).width; g.save(); g.translate(Q.SW / 2, yb); g.scale(Math.min(1.25, wt / w), 1); g.fillText(s, 0, 0); g.restore(); }
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${.25 + rnd() * .7})`; g.beginPath(); g.arc(rnd() * Q.SW, rnd() * Q.SH, .7 + rnd() * rnd() * 4.5, 0, TAU); g.fill(); }
    for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(0,0,0,${.2 + rnd() * .45})`; g.lineWidth = .8 + rnd() * 2.4; const x = rnd() * Q.SW, y = rnd() * Q.SH, l = 60 + rnd() * 380; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (rnd() - .5) * 14); g.stroke(); }
    for (let i = 0; i < 16; i++) { const x = rnd() * Q.SW, y = rnd() * Q.SH, r = 40 + rnd() * 110, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(0,0,0,${.25 + rnd() * .3})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    { const q = g.createLinearGradient(0, 0, Q.SW, Q.SH); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.6, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.24)'); g.fillStyle = q; g.fillRect(0, 0, Q.SW, Q.SH); }
    g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(60,24,116,${.05 + rnd() * .12})`; g.beginPath(); g.arc(rnd() * Q.SW, rnd() * Q.SH, 5 + rnd() * 16, 0, TAU); g.fill(); }
    INI_MN.sello = c; } }
/* un avión de papel rosa en pantalla, en px (el de utilería si ya existe; si no, tres triángulos) */
function ttlAvionMN(cx, cy, s, rot, al) { if (typeof avionPantMN === 'function') { avionPantMN(cx, cy, s, rot, { col: 2, alabeo: al, rumbo: .34, elev: .62, tinta: 1 }); return; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = 'rgb(250,178,204)'; ctx.beginPath(); ctx.moveTo(s * .56, 0); ctx.lineTo(-s * .44, -s * .3); ctx.lineTo(-s * .26, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(226,138,172)'; ctx.beginPath(); ctx.moveTo(s * .56, 0); ctx.lineTo(-s * .44, s * .2); ctx.lineTo(-s * .26, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(200,112,150)'; ctx.beginPath(); ctx.moveTo(s * .56, 0); ctx.lineTo(-s * .26, 0); ctx.lineTo(-s * .3, s * .12); ctx.closePath(); ctx.fill(); ctx.restore(); T0(); }
function sceneTitulosMN(t) { T_TP = t; const S = MNTTL, Q = TTL_MN, a = t - S.A, k = insK(), cx = W / 2, cy = H / 2, cl = iniSonMN('ttlClac', S.A + .2) - S.A, hit = iniSonMN('ttlSello', S.A + 5.8) - S.A; if (!INI_MN.carta) ttlPaintMN();
  fill('rgb(22,24,30)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  const golpe = (c, d) => a > c && a < c + d ? 1 - (a - c) / d : 0, tr = golpe(hit, .32) + .7 * golpe(cl, .24), base = Math.max(W / Q.W, H / Q.H), lejos = sm(seg(a, hit - 1.6, hit - .6)), baja = sm(seg(a, cl + .25, hit - 1.4)), cae = Math.pow(seg(a, cl - .22, cl), 2);
  const sc = base * lerp(1.66, 1.1 + .06 * sm(seg(a, hit, 11)), lejos), fx = lerp(lerp(1190, 716, baja), Q.W / 2, lejos), fy = lerp(lerp(372, 724, baja), Q.H / 2, lejos), rot = -.032 + .004 * Math.sin(a * .5), SX = 965, SY = 562, SK = .8, SR = -.058;
  /* la cartulina: cae en su sitio (¡CLAC!), se recorre de cerca y luego se ve entera, un poco girada; tiembla con cada golpe */
  ctx.translate(cx + tr * Math.sin(a * 90) * 10 * k, cy + tr * Math.cos(a * 71) * 8 * k - (1 - cae) * H * 1.15); ctx.rotate(rot); ctx.scale(sc, sc); ctx.translate(-fx, -fy);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(14, 18, Q.W, Q.H); ctx.drawImage(INI_MN.carta, 0, 0);
  /* «Almagre Studios presenta», a boli, en la casilla de observaciones del primer día */
  { const u = seg(a, cl + .35, cl + 1.3); if (u > 0) { ctx.save(); ctx.translate(1296, 236); ctx.rotate(-.03); ctx.font = '600 54px "Caveat", cursive'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText('Almagre Studios presenta').width; ctx.beginPath(); ctx.rect(-10, -44, (w + 20) * u, 88); ctx.clip(); ctx.fillStyle = 'rgb(44,62,150)'; ctx.fillText('Almagre Studios presenta', 0, 0); ctx.restore(); } }
  /* el sello del título, recién puesto (la tinta se va secando) y su doble impresión */
  if (a >= hit) { const seca = seg(a, hit, hit + 3); ctx.save(); ctx.translate(SX, SY); ctx.rotate(SR); ctx.globalAlpha = .12; ctx.drawImage(INI_MN.sello, -Q.SW / 2 * SK + 9, -Q.SH / 2 * SK - 6, Q.SW * SK, Q.SH * SK); ctx.globalAlpha = lerp(1, .9, seca); ctx.drawImage(INI_MN.sello, -Q.SW / 2 * SK, -Q.SH / 2 * SK, Q.SW * SK, Q.SH * SK);
    /* las gotitas que saltan */ const v = seg(a, hit, hit + .55); if (v < 1) { ctx.fillStyle = cssc(Q.TINTA, 1 - v); for (let i = 0; i < 22; i++) { const an = hsh(i, 51) * TAU, d = 1 + v * (.25 + hsh(i, 52) * .5); ctx.beginPath(); ctx.arc(Math.cos(an) * Q.SW * SK * .5 * d, Math.sin(an) * Q.SH * SK * .52 * d, (3 + hsh(i, 53) * 6) * (1 - v * .5), 0, TAU); ctx.fill(); } } ctx.restore(); }
  /* «una de Ramiro Lagos», a boli, abajo a la derecha, con su rúbrica */
  { const u = seg(a, hit + 1.3, hit + 2.5); if (u > 0) { ctx.save(); ctx.translate(1050, 944); ctx.rotate(-.045); ctx.font = '600 86px "Caveat", cursive'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText('una de Ramiro Lagos').width; ctx.save(); ctx.beginPath(); ctx.rect(-10, -70, (w + 20) * u, 140); ctx.clip(); ctx.fillStyle = 'rgb(40,58,150)'; ctx.fillText('una de Ramiro Lagos', 0, 0); ctx.restore();
      const r = seg(a, hit + 2.5, hit + 2.9); if (r > 0) { ctx.strokeStyle = 'rgb(40,58,150)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w * .3, 52); ctx.quadraticCurveTo(w * (.3 + .35 * r), 52 + 18 * r, w * (.3 + .7 * r), 46); ctx.stroke(); } ctx.restore(); } }
  /* el tampón: baja desde la cámara (grande y casi transparente), tapa el hueco un instante y se levanta */
  { const bj = seg(a, hit - .5, hit), sube = seg(a, hit + .1, hit + .5); if (a > hit - .5 && a < hit + .5) { const e = bj * bj, s = (a < hit + .1 ? 1 + 1.5 * (1 - e) : 1 + 1.7 * sube * sube) * SK * 1.04, al = a < hit + .1 ? Math.min(1, .15 + e) : 1 - sube, w = Q.SW * s, h = Q.SH * s, dy = (a < hit + .1 ? -(1 - e) * 240 : -sube * sube * 420);
      ctx.save(); ctx.translate(SX, SY); ctx.rotate(SR); ctx.globalAlpha = al * .4; ctx.fillStyle = 'rgb(20,14,30)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 30 * (s - .8), -h / 2 + 46 * (s - .8), w, h, 40 * s); ctx.fill();
      ctx.globalAlpha = al; const g = ctx.createLinearGradient(0, dy - h / 2, 0, dy + h / 2); g.addColorStop(0, 'rgb(70,74,86)'); g.addColorStop(.5, 'rgb(46,48,58)'); g.addColorStop(1, 'rgb(28,28,36)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, dy - h / 2, w, h, 40 * s); ctx.fill();
      ctx.fillStyle = 'rgb(88,92,104)'; ctx.fillRect(-w * .07, dy - h / 2 - 900, w * .14, 900 + h * .5); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-w * .07, dy - h / 2 - 900, w * .03, 900 + h * .5); ctx.restore(); } }
  ctx.restore(); T0();
  /* el avión de papel rosa cruza de abajo a la izquierda a arriba a la derecha, con su sombra en la cartulina */
  { const u = seg(a, hit + 1.5, hit + 4.5); if (u > 0 && u < 1) { const e = sm(u) * .4 + u * .6, px = lerp(-240, Q.W + 240, e), py = lerp(1010, 330, e) + Math.sin(u * 8) * 42, sl = (-680 + Math.cos(u * 8) * 42 * 8 / (.4 * 6 * u * (1 - u) + .6)) / (Q.W + 480), r = Math.atan(sl) + rot, cr = Math.cos(rot), sr = Math.sin(rot),
      aPx = (x, y) => [cx + ((x - fx) * cr - (y - fy) * sr) * sc, cy + ((x - fx) * sr + (y - fy) * cr) * sc], A = aPx(px, py), Sh = aPx(px + 44, py + 86), L = 300 * sc;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .17; ctx.translate(Sh[0], Sh[1]); ctx.rotate(r); ctx.fillStyle = 'rgb(70,46,30)'; ctx.beginPath(); ctx.moveTo(L * .5, 0); ctx.lineTo(-L * .46, -L * .2); ctx.lineTo(-L * .34, 0); ctx.lineTo(-L * .46, L * .14); ctx.closePath(); ctx.fill(); ctx.restore(); T0();
      ttlAvionMN(A[0], A[1], L, r, Math.sin(u * 8 + 1) * .22); } }
  /* el fogonazo del golpe */ if (a > hit - .02 && a < hit + .12) fadeTo('rgb(255,250,240)', .5 * (1 - seg(a, hit, hit + .12)));
  postFx(t, { tone: [255, 250, 240], vig: .5 }); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }

/* =====================================================================
   EL SIETE · el Hotel Medialuna, 6:40. En penumbra: la lámpara de banquero del mostrador y poco más. Doña Paz hace punto; en el timbre,
   Artabán con su bufanda. La 48 entra por la derecha (de la escalera de las habitaciones), cruza de puntillas por delante del mostrador
   y, cuando ya casi está en la puerta (pared izquierda), Paz le habla sin levantar la vista. La puerta se abre en S.puerta (campanilla).
   ===================================================================== */
const HOT_MN = { IN: [384, 478], STOP: [-270, 436], DOOR: [-432, 398], OUT: [-540, 398], TEL: [92, 592], REY: [30, 580, 89.5] };
/* la labor de Doña Paz: dos agujas que se cruzan y un trozo de punto rosa */
function hotLaborMN(px, py, pz, t, teje) { if (pz - CAM.z < 15) return; const s = PS(pz), p = PJ(px + 22, -py - 30, pz - 4), wob = teje ? Math.sin(t * 9) * 2 * s : 0; ctx.strokeStyle = 'rgb(214,170,100)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] + wob); ctx.lineTo(p[0] + 10 * s, p[1] - 6 * s - wob); ctx.moveTo(p[0] - 8 * s, p[1] - 6 * s - wob); ctx.lineTo(p[0] + 10 * s, p[1] + wob); ctx.stroke();
  ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(p[0] - 6 * s, p[1] - 3 * s, 12 * s, 9 * s); ctx.fillStyle = 'rgb(206,92,140)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 6 * s, p[1] + (-1 + i * 2.6) * s, 12 * s, .8 * s); }
/* el teléfono negro del mostrador (de disco); mano = [x, y, z] si Paz tiene el auricular descolgado */
function hotTelefonoMN(t, x, y, z, mano) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z), K = 'rgb(28,26,34)'; ctx.save(); ctx.fillStyle = K; ctx.beginPath(); ctx.moveTo(p[0] - 13 * s, p[1]); ctx.lineTo(p[0] + 13 * s, p[1]); ctx.lineTo(p[0] + 9 * s, p[1] - 11 * s); ctx.lineTo(p[0] - 9 * s, p[1] - 11 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(226,216,190)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 5 * s, 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = K; ctx.beginPath(); ctx.arc(p[0], p[1] - 5 * s, 1.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(p[0] - 8 * s, p[1] - 10.4 * s, 12 * s, 1 * s);
  ctx.fillStyle = K; for (const d of [-1, 1]) ctx.fillRect(p[0] + d * 8 * s - 1.5 * s, p[1] - 14.5 * s, 3 * s, 4 * s);
  const h = mano ? PJ(mano[0], -mano[1], mano[2]) : [p[0], p[1] - 15.5 * s], hs = mano ? PS(mano[2]) : s, ang = mano ? -1.25 : 0;
  /* el cable rizado */ if (mano) { ctx.strokeStyle = K; ctx.lineWidth = Math.max(1, 1.1 * s); ctx.beginPath(); const a0 = [p[0] - 11 * s, p[1] - 3 * s], a1 = [h[0] + 3 * hs, h[1] + 12 * hs]; for (let i = 0; i <= 24; i++) { const u = i / 24, qx = lerp(a0[0], a1[0], u) + Math.sin(u * 44) * 1.6 * s, qy = lerp(a0[1], a1[1], u) + Math.sin(u * PI) * 16 * s + Math.cos(u * 44) * 1.2 * s; i ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy); } ctx.stroke(); }
  ctx.translate(h[0], h[1]); ctx.rotate(ang); ctx.fillStyle = K; ctx.fillRect(-11 * hs, -2 * hs, 22 * hs, 4 * hs); for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 10.5 * hs, .6 * hs, 4 * hs, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-8 * hs, -1.8 * hs, 16 * hs, .9 * hs); ctx.restore(); }
/* la campanilla de la puerta: un muelle en lo alto del marco y una campanita de latón que se queda temblando después de cada toque */
function hotCampanillaMN(t, toques) { const D = HL.DOOR, x = HL.X0 + 3, z = D.z1 - 14, y = D.h + 6; if (z - CAM.z < 15) return 0; let sw = 0, viva = 0; for (const c of toques) { const d = t - c; if (d > 0 && d < 1.6) { sw += Math.sin(d * 38) * Math.exp(-d * 3.2); viva = Math.max(viva, 1 - d / 1.6); } }
  const a = PJ(x, -y - 12, z), s = PS(z), bx = a[0] + (14 + sw * 3) * s, by = a[1] + (13 + Math.abs(sw) * 1.5) * s; ctx.save(); ctx.strokeStyle = 'rgb(120,96,56)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + 14 * s, a[1] - 4 * s, bx, by - 6 * s); ctx.stroke();
  ctx.translate(bx, by); ctx.rotate(sw * .5); ctx.fillStyle = 'rgb(226,186,96)'; ctx.beginPath(); ctx.moveTo(-6.5 * s, 5 * s); ctx.quadraticCurveTo(-5 * s, -7 * s, 0, -7 * s); ctx.quadraticCurveTo(5 * s, -7 * s, 6.5 * s, 5 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,244,200,.8)'; ctx.fillRect(-3.4 * s, -4 * s, 1.6 * s, 6 * s); ctx.fillStyle = 'rgb(150,116,56)'; ctx.beginPath(); ctx.arc(sw * 3 * s, 6.5 * s, 1.8 * s, 0, TAU); ctx.fill(); ctx.restore();
  if (viva > 0) LGT(bx, by, 26 * s, '255,226,150', .3 * viva); return viva; }
function sceneHotelMN(t) { T_TP = t; SOL.on = 0; const S = MNHOT, Q = HOT_MN, HP = HL.PAZ, C = HL.CTR, D = HL.DOOR, id48 = ELENCO.b48 ? 'b48' : 'teo';   /* mientras falte el sprite de la 48, Teo en su lugar */
  /* la 48: entra, cruza de puntillas, se queda clavada cuando Paz habla, contesta, y sale deprisa */
  const tIn = S.vestibulo + .5, tCruje = S.baja + 1.3, tStop = S.temprano + .12, tGo = S.siempreE + .1, tDoor = iniSonMN('campanilla', S.puerta + 1.2), xCruje = lerp(Q.IN[0], Q.STOP[0], (tCruje - tIn) / (tStop - tIn - .4)), cruje = t >= tCruje && t < tCruje + .4, puntillas = t > tIn && t < tStop && !cruje, corre = t > tGo && t < tDoor + .4;
  const RUTA = [[tIn, ...Q.IN], [tCruje, xCruje, 474], [tCruje + .4, xCruje, 474], [tStop, ...Q.STOP], [tGo, ...Q.STOP], [tDoor - .12, ...Q.DOOR], [tDoor + .4, ...Q.OUT]], R = route(t, RUTA), fuera = t > tDoor + .4;
  const susto = t > tStop && t < tStop + .45 ? Math.sin((t - tStop) / .45 * PI) * 7 : 0, y48 = puntillas ? 2.5 + Math.abs(Math.sin(t * PI / .17)) * 2.5 : corre ? Math.abs(Math.sin(t * 26)) * 2 : susto;
  const mira48 = t > S.ocho - .3 && t < S.siempre - .1, f48 = { tarjeta: true, wide: cruje || (t > tStop && t < S.ocho + .5), sad: t > S.siempre - .15, ...(puntillas ? andarTP(t, .17) : corre ? andarTP(t, .1) : {}) };
  /* la puerta: se abre del todo (hacia la pared) en S.puerta y se cierra sola; la campanilla suena al abrir y al cerrar */
  const TOQ = [tDoor, tDoor + .97], ang = 2.5 * (sm(seg(t, tDoor - .38, tDoor + .06)) - sm(seg(t, tDoor + .58, tDoor + .95))), tPorc = S.puerta + .4;
  /* Paz y el Rey */
  const tTel = iniSonMN('descuelga', S.telefono + .4), alTel = seg(t, tTel, tTel + .45), teje = t < S.donde - .2,
    pf = { sad: t > S.siempre + .4 && t < S.clavija - .2, wide: t > tDoor - .1 && t < tDoor + .9, blink: blinkAt(t, 5) || (t < S.temprano + 1.1 && !hablaTP('paz', t) && Math.floor(t * 1.2) % 3 === 0), talk: hablaTP('paz', t) };
  /* el Rey lo sigue todo como un partido de tenis: a la 48 cuando cruza, a quien habla, y a la puerta (clic de porcelana en tPorc) */
  const reyFlip = t < tIn + 2.6 ? false : t < S.temprano ? true : t < S.ocho - .2 ? false : t < S.donde - .15 ? true : t < S.siempre - .2 ? false : t < S.siempreE ? true : t < tPorc ? false : t < S.semanas + .6 ? true : t < S.elsiete - .2 ? false : true,
    reyF = { bufanda: true, wide: t > tDoor - .05 && t < tDoor + 1.0, sad: t > S.semanas + 2 && t < S.telefono + 1, blink: blinkAt(t, 13) }, reySalto = [tPorc, ...TOQ].reduce((h, c) => Math.max(h, t > c && t < c + .3 ? Math.sin((t - c) / .3 * PI) * 2.2 : 0), 0);
  /* los planos */
  const wide = fr(-20, 560, 1.15, -100, 0), duo = cEnc(74, Q.REY[1], 7.4, -104, 10, 330, -112), sigue = x => cEnc(x - 46, 470, 3.3, -52, 70, 90, -80), paz = cuTP('paz', HP.x, HP.z, .9, { y: HP.y, d: 300, sy: -20 }), pazC = cuTP('paz', HP.x, HP.z, 1.12, { y: HP.y, d: 280, sy: 0 }),
    c48 = cuTP('b48', Q.STOP[0], Q.STOP[1], 1.0, { d: 250 }), puerta = iniCamMN(-440, 395, 2.4, -100, 10, -130, 90, -100, -430), pazTel = cuTP('paz', HP.x - 16, HP.z, 1.02, { y: HP.y, d: 290, sy: -6 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.baja - .2, wide]])], [S.baja - .2, t2 => camKeys(t2, [[S.baja - .2, duo], [S.baja + 1.3, push(duo, 1.05)]])], [tCruje, t2 => sigue(route(t2, RUTA).x)],
    [S.temprano - .1, t2 => camKeys(t2, [[S.temprano - .1, paz], [S.tempranoE, push(paz, 1.05)]])], [S.ocho - .25, c48], [S.donde - .15, pazC], [S.siempre - .2, t2 => camKeys(t2, [[S.siempre - .2, c48], [S.siempreE, push(c48, 1.12)]])],
    [tGo - .08, t2 => iniKeysMN(t2, [[tGo - .08, puerta], [S.semanas - .2, iniPushMN(puerta, 1.06)]])], [S.semanas - .2, t2 => camKeys(t2, [[S.semanas - .2, duo], [S.semanasE, push(duo, 1.07)]])], [S.telefono - .1, t2 => camKeys(t2, [[S.telefono - .1, pazTel], [S.elsiete - .2, push(pazTel, 1.08)]])],
    [S.elsiete - .2, t2 => camKeys(t2, [[S.elsiete - .2, push(wide, 1.04)], [S.END, push(wide, .92)]])]]));
  fill('#1a1014');
  const hueco = () => poly3([[HL.X0 - 1, -D.h, D.z0], [HL.X0 - 1, -D.h, D.z1], [HL.X0 - 1, 0, D.z1], [HL.X0 - 1, 0, D.z0]]);
  drawHotel(t, { outside: [34, 40, 84], full: false, radioOn: false, hour: 6.67, lampOff: true, doorAng: () => ang, items: put_ => {
    /* la calle, por la puerta abierta: el azul de antes del alba, la acera y una farola lejos */
    if (ang > .02) put_(2000, () => { const P = hueco(); if (!P) return; const a = PJ(HL.X0, -D.h, D.z1), b = PJ(HL.X0, 0, D.z1), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(30,36,84)'); g.addColorStop(.55, 'rgb(74,78,132)'); g.addColorStop(.7, 'rgb(118,104,140)'); g.addColorStop(.72, 'rgb(36,36,58)'); g.addColorStop(1, 'rgb(22,22,38)'); ctx.fillStyle = g; ctx.fill(P);
      const f = PJ(HL.X0 - 1, -150, (D.z0 + D.z1) / 2 + 20), s = PS(D.z1); ctx.save(); ctx.clip(P); ctx.fillStyle = 'rgba(255,214,150,.85)'; ctx.beginPath(); ctx.arc(f[0], f[1], 3.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,214,150,.16)'; ctx.beginPath(); ctx.arc(f[0], f[1], 14 * s, 0, TAU); ctx.fill(); ctx.restore(); });
    put_(D.z1 + 1, () => hotCampanillaMN(t, TOQ));
    /* Doña Paz, su labor y el teléfono */
    put_(HP.z, () => { pxDraw('paz', pf, HP.x, HP.y, HP.z, { flip: true }); posMark('paz', HP.x, HP.y, HP.z, 87); if (alTel <= 0) hotLaborMN(HP.x, HP.y - (t > S.telefono ? 8 * seg(t, S.telefono, tTel) : 0), HP.z, t, teje); });
    put_(C.z0 - 1, () => hotTelefonoMN(t, Q.TEL[0], -C.top, Q.TEL[1], alTel > 0 ? [lerp(Q.TEL[0], HP.x - 31, sm(alTel)), lerp(-C.top + 15, HP.y + 50, sm(alTel)), lerp(Q.TEL[1], HP.z - 8, sm(alTel))] : null));
    /* Artabán, sentado en el timbre con su bufanda: no dice nada, lo mira todo */
    vecTP(put_, t, 'rey', reyF, Q.REY[0], Q.REY[1], { y: Q.REY[2] + reySalto, shadow: false, zs: C.z0 - 1.5, flip: reyFlip, noMark: true });
    /* la 48 (cuando ya ha cruzado la puerta solo se la ve por el hueco) */
    if (t > tIn - .1 && !fuera) { if (R.x > HL.X0 + 4) vecTP(put_, t, 'b48', f48, R.x, R.z, { y: y48, flip: !mira48, after: () => { if (t > tStop && t < tStop + .9) signoTP(id48, f48, R.x, y48, R.z, '!', pulsoTP(t, tStop, tStop + .9, .06, .3), '255,240,150', { flip: true }); } });
      else put_(R.z, () => { const P = hueco(); if (!P) return; ctx.save(); ctx.clip(P); pxDraw(id48, f48, R.x, y48, R.z, { flip: true }); ctx.restore(); }); }
  }, fx: () => { /* la penumbra: un velo malva y, encima, lo que da luz (la lámpara de banquero, la labor de Paz y, con la puerta abierta, el azul de la calle) */
    tint('150,128,156', .62, 'multiply'); { const l = PJ(-50, C.top - 22, C.z0 + 30), s = PS(C.z0), p = PJ(HP.x, -HP.y - 40, HP.z); LGT(l[0], l[1], Math.min(520, 200 * s), '255,206,140', .4 / Math.max(1, s / 3)); LGT(p[0], p[1], Math.min(520, 170 * s), '255,196,150', .26 / Math.max(1, s / 3)); }
    if (ang > .02) { const k = clamp(ang / 2), P = poly3([[HL.X0, -.6, D.z0 + 6], [HL.X0, -.6, D.z1 - 4], [HL.X0 + 250, -.6, D.z1 + 70], [HL.X0 + 210, -.6, D.z0 + 24]]); if (P) { ctx.fillStyle = `rgba(120,140,230,${.2 * k})`; ctx.fill(P); } const d = PJ(HL.X0, -110, (D.z0 + D.z1) / 2), s = PS(D.z1); LGT(d[0], d[1], Math.min(520, 190 * s), '120,140,255', .34 * k); } } });
  for (const [c, v] of [[TOQ[0], 1], [TOQ[1], .6]]) if (v === 1 || true) ono(v === 1 ? '¡TILÍN!' : 'tilín', t, c, HL.X0 + 70, D.h + 30, D.z1, '#ffe9a8', .9);
  postFx(t, { tone: [255, 224, 208], vig: .62 }); iniFadesMN(t, S, .9, .7); }

/* =====================================================================
   LÍNEA 7 · el autobús de Almagre a Rejilla (drawBusMN; las posiciones, de BUS_MN: la 48 en la ventanilla de la fila 2, Lina a su lado,
   Fermín en la fila de delante vuelto hacia atrás y, dos filas más atrás, la caja). Fuera amanece y las colinas se vuelven cuadrícula.
   Lina y Fermín llegan por el pasillo (z = PASILLO); mientras hay alguien de pie en el pasillo no se usan los primeros planos de Fermín
   ni de Lina (la cámara está al otro lado del pasillo). El inserto de la tarjeta entra en S.tarjeta − .35 y el sello cae en S.tarjeta.
   ===================================================================== */
const L7_MN = (() => { const B = typeof BUS_MN !== 'undefined' ? BUS_MN : null; return B ? { B48: B.B48, LINA: B.LINA, FERMIN: B.FERMIN, CAJA: B.CAJA, Y: B.Y, PAS: B.PASILLO, ZW: B.ZW } : { B48: [-54, 460], LINA: [-158, 384], FERMIN: [92, 384], CAJA: [-658, 384], Y: 38, PAS: 270, ZW: 500 }; })();
/* el autobús si aún no está el de verdad: una pared con ventanillas y unos asientos de cajas */
function l7BusMN(t, o = {}) { lightsBegin(); T0(); const L = clamp(o.amanece ?? 1), G = clamp(o.gris ?? 0), sky = mixc(mixc([18, 22, 44], [168, 188, 214], L), [150, 154, 164], G * L), fl = (x0, x1, y0, y1, z, c) => { const P = poly3([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  { const P = poly3([[-1400, 0, 500], [900, 0, 500], [900, 0, 60], [-1400, 0, 60]]); if (P) { ctx.fillStyle = 'rgb(60,64,76)'; ctx.fill(P); } } fl(-1400, 900, -200, 0, 500, [150, 152, 150]);
  for (let k = -5; k <= 3; k++) { fl(k * 250 - 100, k * 250 + 100, -160, -70, 499.5, sky); const u = ((t * 1.1 + k * .37) % 1), xx = k * 250 + 100 - u * 200; fl(xx - 6, xx + 6, -150 + 40 * G, -70, 499.4, mixc(shc(sky, -.25), [120, 124, 134], G)); }
  for (const [x, z] of [[-52, 455], [-155, 365], [198, 455], [95, 365], [-302, 455], [-405, 365], [-552, 455], [-655, 365]]) { put(z + 1, () => { box3({ x0: x - 44, x1: x - 36, y0: -100, y1: -38, z0: z - 38, z1: z + 38 }, { front: [200, 104, 40], right: [226, 122, 46], top: [236, 140, 60] }); }); put(z + .5, () => box3({ x0: x - 40, x1: x + 36, y0: -38, y1: -28, z0: z - 38, z1: z + 38 }, { front: [196, 100, 38], top: [226, 122, 46], right: [180, 92, 34], left: [180, 92, 34] })); }
  if (o.items) o.items(put, t); flush(); if (o.fx) o.fx(t); lightsComp(0); }
/* las cámaras: las del decorado (busCamMN) y dos propias: 'dos' (Lina y la 48, sin Fermín) y 'b48' (la 48 sola: la cámara metida en el
   pasillo, para que la perspectiva saque de cuadro a los dos de al lado) */
const l7CamMN = (n, k = 1) => { const Q = L7_MN, c = (x, z, ps, yc, sy, cz, cy) => cEnc(x, z, ps * k, yc, sy, cz, cy), [bx, bz] = Q.B48, [lx, lz] = Q.LINA, [fx, fz] = Q.FERMIN;
  if (n === 'dos') return c(lx + 42, 420, 5, -74, 30, -60, -125); if (n === 'b48') return c(bx + 18, bz, 7.6, -70, 30, 130, -95); if (n === 'fermin') return c(fx - 16, fz, 5.6, -72, 30, -100, -105); if (n === 'ferminS') return c(fx + 18, fz, 8.6, -72, 30, 130, -95); if (n === 'fin') return c((Q.CAJA[0] + fx) / 2, 420, 1.9, -95, 10, -100, -120); if (n === 'ven2') return c(bx + 20, Q.ZW, 4.0, -99, 0, -100, -110); if (typeof busCamMN === 'function') return busCamMN(n, k);
  return n === 'todo' ? c(-235, 420, 1.62, -86, 20, -100, -140) : n === 'trio' ? c(-30, 420, 3.5, -80, 30, -60, -140) : n === 'lina' ? c(lx + 4, lz, 6.2, -70, 30, -100, -105) : n === 'fermin' ? c(fx - 4, fz, 5.6, -72, 30, -100, -105) : n === 'caja' ? c(Q.CAJA[0] + 16, 400, 4.2, -74, 20, -60, -125) : n === 'ventana' ? c(bx + 30, Q.ZW, 4.4, -112, 0, -100, -110) : c(10, 420, 2.5, -86, 30, -60, -140); };
/* el paraguas rosa de Lina, cerrado: lo lleva cogido por el mango, con la punta hacia abajo (lado = −1 a su izquierda, 1 a su derecha) */
function l7ParaguasMN(x, y, z, lado = 1) { if (z - CAM.z < 15) return; const p = PJ(x + lado * 27, -y, z), s = PS(z), d = lado; ctx.save(); ctx.translate(p[0], p[1] - 4 * s); ctx.rotate(d * .1); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(84,60,70)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(0, 2 * s); ctx.lineTo(0, -40 * s); ctx.arc(d * 3.2 * s, -40 * s, 3.2 * s, d > 0 ? PI : 0, d > 0 ? TAU : PI, d < 0); ctx.stroke();
  ctx.fillStyle = 'rgb(240,124,170)'; ctx.beginPath(); ctx.moveTo(-.8 * s, 0); ctx.lineTo(.8 * s, 0); ctx.lineTo(3.6 * s, -30 * s); ctx.lineTo(0, -34 * s); ctx.lineTo(-3.6 * s, -30 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(206,88,138)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(.8 * s, 0); ctx.lineTo(3.6 * s, -30 * s); ctx.lineTo(1 * s, -32 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(255,214,230)'; ctx.fillRect(-3 * s, -22 * s, 6 * s, 1.6 * s); ctx.restore(); }
/* un vaso de café de máquina (7 cm), con su vaho */
function l7VasoMN(t, x, y, z, vaho = 1) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(244,240,228)'; ctx.beginPath(); ctx.moveTo(p[0] - 3.2 * s, p[1] - 8 * s); ctx.lineTo(p[0] + 3.2 * s, p[1] - 8 * s); ctx.lineTo(p[0] + 2.4 * s, p[1]); ctx.lineTo(p[0] - 2.4 * s, p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(150,104,70)'; ctx.fillRect(p[0] - 3 * s, p[1] - 5.6 * s, 6 * s, 2.8 * s); ctx.fillStyle = 'rgb(70,46,34)'; ctx.fillRect(p[0] - 3.2 * s, p[1] - 8.6 * s, 6.4 * s, 1.1 * s);
  if (vaho > 0) for (let i = 0; i < 3; i++) { const u = (t * .5 + i / 3) % 1; ctx.fillStyle = `rgba(255,252,244,${.42 * vaho * Math.sin(u * PI)})`; ctx.beginPath(); ctx.arc(p[0] + Math.sin(t * 2 + i * 2.1 + u * 4) * 1.6 * s, p[1] - (10 + u * 12) * s, (1.1 + u * 1.6) * s, 0, TAU); ctx.fill(); } }
/* el pico que le asoma a la caja por un lado (u 0…1 lo que ha salido): pixel art sobre el sprite de la caja */
const L7_PICO_MN = ['.OOOO.', 'OOOOYY', 'oOOOOY', '.oooo.'], L7_PAL_MN = { O: [244, 160, 44], Y: [255, 206, 96], o: [196, 110, 30] };
function l7PicoMN(x, y, z, u, flip) { if (u <= .02 || z - CAM.z < 15) return; const C = coronaTP('becario', { blink: true }, x, y, z, { flip }), c = C.cell, d = flip ? -1 : 1; pxArtTP(L7_PICO_MN, L7_PAL_MN, C.x + d * (C.w * .5 - 3 + 4.4 * u) * c, C.y + C.h * c * .56, c, { flip }); }
/* el inserto de la tarjeta si aún no está el de utilería: la cartulina de los títulos, entera, con el sello de mañana */
function l7TarjetaMN(t, a, sello) { if (a <= .01) return; if (typeof tarjetaPantMN === 'function') { tarjetaPantMN(t, { n: 48, sello, a }); return; } if (!INI_MN.carta) ttlPaintMN(); const Q = TTL_MN, k = insK(), w = 1180 * k, h = w * Q.H / Q.W;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H * .47); ctx.rotate(-.04); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.drawImage(INI_MN.carta, -w / 2, -h / 2, w, h);
  if (sello > 0) { const e = clamp(sello * 4), sc = 1 + (1 - e) * 1.2; ctx.translate(w * .16, h * .29); ctx.rotate(-.05); ctx.scale(sc, sc); ctx.globalAlpha = a * e; ctx.strokeStyle = ctx.fillStyle = cssc(Q.TINTA); ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.roundRect(-200 * k, -34 * k, 400 * k, 68 * k, 8 * k); ctx.stroke(); ctx.font = `700 ${46 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MAÑANA · 8:00', 0, 3 * k); }
  ctx.restore(); T0(); }
function sceneBusMN(t) { T_TP = t; SOL.on = 0; const S = MNBUS, Q = L7_MN, Y = Q.Y, bo = typeof busBoteMN === 'function' ? busBoteMN(t) : Math.sin(t * 11.3) * .4, hayBus = typeof drawBusMN === 'function';
  const amanece = lerp(.1, 1, sm(seg(t, S.A + 2, S.gris + .5))), gris = sm(seg(t, S.porque, S.caja + 1));
  /* Lina: llega por el pasillo, pregunta de pie y se sienta; Fermín, detrás, con los dos cafés, se sienta delante vuelto hacia atrás */
  const gen = l7CamMN('general'), enPasillo = ([x, z]) => gen.x + (x - gen.x) * (Q.PAS - gen.z) / (z - gen.z), tSientaL = S['47'] + 1.5, tSientaF = S.eraE - .22, LX = enPasillo(Q.LINA), FX = enPasillo(Q.FERMIN);   /* de pie en el pasillo, cada uno delante de su asiento (tal como se ve en el plano general) */
  const RL = route(t, [[S.suben, LX + 420, Q.PAS, 0], [S.libre - .25, LX, Q.PAS, 0], [tSientaL, LX, Q.PAS, 0], [tSientaL + .45, Q.LINA[0], Q.LINA[1], Y]]), saltoL = hop(seg(t, tSientaL, tSientaL + .45), 16), linaSent = t >= tSientaL + .45;
  const RF = route(t, [[S.suben + 2.0, FX + 330, Q.PAS, 0], [S['47'] - .1, FX, Q.PAS, 0], [tSientaF, FX, Q.PAS, 0], [tSientaF + .42, Q.FERMIN[0], Q.FERMIN[1], Y]]), saltoF = hop(seg(t, tSientaF, tSientaF + .42), 16), ferSent = t >= tSientaF + .42;
  /* los cafés: uno para la 48 y otro para Lina */
  const tC1 = S.cafe + 1.05, tC2 = S.cafe + 1.6, u1 = seg(t, tC1, tC1 + .5), u2 = seg(t, tC2, tC2 + .5), tiene48 = u1 >= 1, tieneL = u2 >= 1;
  /* la caja: se mueve en S.caja y le asoma el pico; lo esconde cuando Lina se lo dice; «...Cuac» */
  const tEsc = S.pico + 1.5, tRoce = S.caja + .5, tCuac = iniSonMN('cuacBus', S.cuac + .3), tSello = iniSonMN('tarjeta', S.tarjeta + 1.1), pico = Math.max(.22 * seg(t, S.A, S.A + .1), sm(seg(t, tRoce + .4, tRoce + .9))) * (1 - sm(seg(t, tEsc, tEsc + .14))),
    cajaMueve = t > tRoce && t < tRoce + .9 ? Math.sin((t - tRoce) * 24) * 2.6 * (1 - (t - tRoce) / .9) : 0, cajaSusto = hop(seg(t, tEsc, tEsc + .3), 5) + hop(seg(t, tRoce + .38, tRoce + .62), 4), cuac = t > tCuac && t < tCuac + .38;
  /* las caras */
  const f48 = { tarjeta: true, vaso: tiene48, wide: t > S.libre - .1 && t < S.era, sad: t > S.noido - .2 && t < S.sellador, blush: t > S.cafe + 1.5 && t < S.porque + 1 },
    fL = { happy: (t > S.libre - .3 && t < S.cafeE) || (t > S.pico - .3 && t < S.cuacE), ...(RL.moving && !linaSent && t < tSientaL ? andarTP(t, .16) : {}) },
    fF = { blush: t > S.cafe - .2 && t < S.porque, happy: t > S.cafe && t < S.porque, worry: t > S.sellador - .3 && t < S.caja, wide: t > S.corriendo - .1 && t < S.caja + .5, sweat: t > S.corriendo - .1 && t < S.caja + 1, ...(RF.moving && !ferSent && t < tSientaF ? andarTP(t, .15) : {}) };
  const linaMiraAtras = t > S.pico - .35 && t < S.cuacE + .3, tiemblaF = Math.sin(t * 43) * (t > S.sellador && t < S.caja ? .9 : .35);
  /* los planos */
  const trio = l7CamMN('trio'), dos = l7CamMN('dos'), c48 = l7CamMN('b48'), cL = l7CamMN('lina'), cF = l7CamMN('fermin'), cC = l7CamMN('caja'), ven = l7CamMN('ventana'), fin = l7CamMN('fin'), cFS = l7CamMN('ferminS'), ven2 = l7CamMN('ven2');
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, ven], [S.bus + 1.6, push(ven, 1.06)]])], [S.bus + 1.6, t2 => camKeys(t2, [[S.bus + 1.6, push(gen, .96)], [S['47'] - .2, gen]])], [S['47'] - .2, t2 => camKeys(t2, [[S['47'] - .2, c48], [S['47E'], push(c48, 1.06)]])], [S.era - .2, dos], [S.eraE + .1, trio],
    [S.porque - .15, t2 => camKeys(t2, [[S.porque - .15, cL], [S.porqueE, push(cL, 1.06)]])], [S.yalose - .2, c48], [S.sella - .15, dos], [S.manana - .15, t2 => camKeys(t2, [[S.manana - .15, push(c48, 1.08)], [S.mananaE, push(c48, 1.16)]])], [S.sino - .15, cL],
    [S.noido - .15, t2 => camKeys(t2, [[S.noido - .15, c48], [S.noidoE, push(c48, 1.1)]])], [S.sellador - .15, cF], [S.saliste - .12, trio], [S.corriendo - .12, t2 => camKeys(t2, [[S.corriendo - .12, cFS], [S.caja, push(cFS, 1.06)]])], [S.caja - .1, t2 => camKeys(t2, [[S.caja - .1, cC], [S.pico - .2, push(cC, 1.06)]])],
    [S.pico - .2, cL], [S.cuac - .2, push(cC, 1.1)], [S.gris - .1, t2 => camKeys(t2, [[S.gris - .1, ven2], [S.gris + 1.5, push(ven2, 1.05)]])], [S.gris + 1.5, t2 => camKeys(t2, [[S.gris + 1.5, fin], [S.END, push(fin, .95)]])]]));
  fill('#0c0d14');
  (hayBus ? drawBusMN : l7BusMN)(t, { gris, amanece, vel: 1, items: put_ => {
    /* la 48, en su ventanilla, con la tarjeta en la mano */
    vecTP(put_, t, 'b48', f48, Q.B48[0], Q.B48[1], { y: Y + bo, flip: false });
    /* Lina (el paraguas rosa cerrado, en la mano) */
    if (t > S.suben - .1) { const ly = (linaSent ? Y + bo : RL.y + saltoL + (RL.moving ? Math.abs(Math.sin(t * 20)) * 1.5 : bo * .4)), lf = linaSent ? linaMiraAtras : !(t > S.libre - .4);
      vecTP(put_, t, 'lina', fL, RL.x, RL.z, { y: ly, flip: lf, after: () => { l7ParaguasMN(RL.x, ly, RL.z, -1); if (tieneL) l7VasoMN(t, RL.x + 21, ly + 20, RL.z - 1); } }); }
    /* Fermín y sus dos cafés */
    if (t > S.suben + 1.9) { const fy = (ferSent ? Y + bo : RF.y + saltoF + (RF.moving ? Math.abs(Math.sin(t * 21)) * 1.5 : bo * .4)), fx = RF.x + tiemblaF;
      vecTP(put_, t, 'fermin', fF, fx, RF.z, { y: fy, flip: true, after: () => { if (u1 <= 0) l7VasoMN(t, fx - 21, fy + 22, RF.z - 1); if (u2 <= 0) l7VasoMN(t, fx + 21, fy + 22, RF.z - 1); } });
      /* los vasos, de mano en mano */
      if (u1 > 0 && u1 < 1) put_(lerp(RF.z, Q.B48[1], u1) - 2, () => l7VasoMN(t, lerp(fx - 21, Q.B48[0] - 20, sm(u1)), lerp(fy + 22, Y + 24, u1) + hop(u1, 16), lerp(RF.z, Q.B48[1], u1)));
      if (u2 > 0 && u2 < 1) put_(Q.LINA[1] - 2, () => l7VasoMN(t, lerp(fx - 21, Q.LINA[0] + 21, sm(u2)), lerp(fy + 22, Y + bo + 20, u2) + hop(u2, 12), Q.LINA[1])); }
    /* la caja, dos filas más atrás */
    { const cx = Q.CAJA[0] + cajaMueve + (cuac ? Math.sin(t * 50) * .8 : 0), cy = Y + bo + cajaSusto; ramiroCaja(put_, t, cx, cy, Q.CAJA[1], { peek: 0, quack: cuac }); put_(Q.CAJA[1] - .6, () => l7PicoMN(cx, cy, Q.CAJA[1], pico, false)); }
  } });
  /* el inserto de la tarjeta: «MAÑANA · 8:00» */
  { const a = pulsoTP(t, S.tarjeta - .35, S.sella - .15, .22, .22); if (a > 0) { fadeTo('rgb(8,8,16)', .62 * a); l7TarjetaMN(t, a, seg(t, tSello - .06, tSello + .2)); } }
  postFx(t, { tone: [246, 240, 240], vig: .5 }); iniFadesMN(t, S, .8, .6); }
