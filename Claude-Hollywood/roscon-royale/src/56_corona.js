/* =====================================================================
   ROSCÓN ROYALE · LA CORONA (agente G): sceneCoronaRR (RRCOR, el clímax y la pelea de jefe) y hudRR (el reloj de las campanadas)
   La plaza a las 23:59 de un día que dura tres. Pipa, en pijama: «¿Ya es mañana?». Severino encuentra la letra de la ley y Pipa le
   da cuerda: doce ¡TING! mientras Ramiro para a la cuarta silla. Todo es función de t y la coreografía son datos:
     CT_RR      los instantes de la pelea, contra las marcas de RRCOR (y contra los golpes que ya suenan en 65_musica.js);
     IMP_RR     cada golpe (onomatopeya, chispa, empujón de cámara, parada de cuadro); RAL_RR, la cámara lenta del ¡KAPOW!;
     corSillaRR(tf) / corRamRR(tf) / corReyRR(tf)   dónde está y qué hace cada uno en el tiempo de la acción tf.
   Convención: alturas positivas hacia arriba (como luchador, ono, chispaGolpe y sillaRR); PJ recibe −y.
   Lo que escriben otros módulos (sillaRR, sillaPolvoRR, relojHudRR, tingRR, insertoCoronaRR, coronaCabezaRR, cojinesRR, artMantaRR)
   se llama con guarda y tiene un sustituto sencillo o se omite.
   ===================================================================== */
const COR_RR = { PIPA: [-420, 600], SEV: [-330, 600], PROS: [-600, 420], SIT: [-62, 50, 799], LINA: [-120, 730], LOLA: [-1150, 700], CONDE: [380, 930], CANO: [296, 106, 1000],
  CAP: [1000, 820], BARON: [1130, 60, 840], FERMIN: [680, 850], FLAN: [450, 648], ZS: 650, ZR: 640, FIN: [215, 720], REYY: 74,
  /* Tito y Bruno, sentados en el pretil con Ramiro (y de pie en él durante la pelea) */
  NINOS: [['tito', 50, 799], ['bruno', 124, 826]],
  GENTE: [['teo', 790, 890], ['clemencia', 900, 900], ['tarifa', 1270, 900]],
  /* quién asoma de su cajón (por la letra) */
  DENTRO: { A: 'anselmo', D: 'duplex', H: 'hortensia', I: 'ines', M: 'mateo', O: 'botones', R: 'rosaura' },
  /* la megafonía de Radio Medialuna: [x, altura, z, lado] en las dos farolas de delante y en un poste junto a Lola */
  ALTAVOCES: [[-1000, 300, 596, 1], [1000, 300, 596, -1], [-1062, 150, 698, 1]],
  COJINES: [[153, 700], [273, 744], [195, 676]] };
/* los instantes de la pelea. Los golpes caen donde 65_musica.js ya tiene su foley: cascos en cN − 2,3 y golpe en cN − 1,45 (N = 1, 2, 4, 8, 9),
   el chorro en subeE + ,2, el salto del Rey en salto + ,3 (y la porcelana en salto + 1,2), el crujido de la silla en sesienta + ,9 */
const CT_RR = (() => { const S = RRCOR, tA = S.c4 + 1.87; return { sale: S.silla + .9, paf: S.c1 - 1.45, cloc: S.c2 - 1.45, paf2: S.c2 + 1.25, zas2: S.c2 + 1.65, crac: S.c2 + 2.5,
  coz: S.c4 - 1.45, gancho: S.c4 - .75, baja: S.c4 + .5, carga: tA, ole: tA + .8 * 145 / 260, chorro: S.subeE + .2, ral0: S.subeE + 1.7, kapow: S.subeE + 1.85,
  gira: S.c8 - 2.25, zas3: S.c8 - 1.45, hops: [-.9, -.35, .2, .75, 1.3, 1.85].map(d => S.c8 + d), boing: S.c9 - 1.45, plof: S.c9 - .8, agarra: S.c9 + 2.3, para: S.c9 + 3.5,
  salto: S.salto + .3, cuelga: S.salto + 1.2, sienta: S.sesienta + .9, dobla: S.quieta + .1, cae: S.suelta + .05, suelo: S.suelta + .3 }; })();
/* la cámara lenta del picado: de ral0 a ral0 + ,6 la acción va a un cuarto; el golpe se queda clavado ,12 s y después se pone al día */
const RAL_RR = [CT_RR.ral0, CT_RR.ral0 + .6, CT_RR.ral0 + .72, CT_RR.ral0 + 1.1];
const corRalRR = t => { const [a, b, c, d] = RAL_RR; if (t < a || t >= d) return t; if (t < b) return a + (t - a) * .25; if (t < c) return CT_RR.kapow; return lerp(CT_RR.kapow, d, (t - c) / (d - c)); };
/* los golpes: [t, x, y, z, fuerza, quién pega ('r' Ramiro a la silla · 's' la silla · 'x' el mundo), onomatopeya, color] */
const IMP_RR = (() => { const K = CT_RR, L = [], add = (t, x, y, z, pw, by, ono = '', col = '#ffd84a') => L.push({ t, x, y, z, pw, by, ono, col });
  add(K.paf, 232, 105, 644, 2.5, 'r', '¡PAF!'); add(K.cloc, 250, 4, 640, 2.5, 's', '¡CLOC!', '#e8e0d0');
  add(K.paf2, 262, 62, 644, 1.5, 'r', '¡PAF!'); add(K.zas2, 266, 86, 644, 1.5, 'r', '¡ZAS!'); add(K.crac, 252, 8, 640, 1.2, 'x', '¡CRAC!', '#e8e0d0');
  add(K.coz, 318, 44, 644, 2.5, 's', '¡COZ!', '#ff9a6a'); { const H = corGanchoRR(K.gancho); add(K.gancho, H.x, H.y, H.z, 1.2, 'x', '¡ÑAC!', '#ff9ac0'); }
  add(K.chorro + .3, 200, 8, 660, 1.2, 'x', '¡PSSSH!', '#9fe4ff'); add(K.kapow, -2, 152, 648, 3, 'r', '');
  add(K.zas3, 56, 30, 644, 1.5, 's', '¡ZAS!', '#ff9a6a'); add(K.boing, 450, 58, 648, 2, 'x', '¡BOING!', '#ffffff'); add(K.plof, 600, 8, 640, 1.2, 'x', '¡PLOF!', '#ffffff');
  add(K.agarra, 350, 14, 652, 1.2, 'r', '¡HOP!', '#ffffff'); add(K.cuelga, -326, 86, 596, 1, 'x', '¡TIN!', '#ffe9a0'); add(K.sienta, 215, 70, 716, 1, 'x', '¡ÑEC!', '#e0c8a0'); add(K.suelo, -268, 4, 588, .8, 'x', '¡TIN!', '#ffe9a0');
  return L.sort((a, b) => a.t - b.t); })();
const HOLDS_RR = IMP_RR.filter(I => I.pw >= 2 && I.pw < 3).map(I => [I.t, .035 + .03 * I.pw]);
const corStopRR = t => { for (const [h, d] of HOLDS_RR) if (t >= h && t < h + d) return h; return t; };
/* un encuadre con la cámara fuera del eje (en cx): para ver el trono, que desde delante queda detrás de la fuente */
const corEncXRR = (xs, z, ps, yc, sy, cx, cz, cy) => ({ x: cx, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps, tx: -(xs - cx) * ps });
const corLinRR = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, xa] = K[i], [b, xb] = K[i + 1]; if (t < b) return lerp(xa, xb, (t - a) / (b - a)); } return K[K.length - 1][1]; };
function corCamGolpeRR(c, t) { let z = 0, s = 0; for (const I of IMP_RR) { const a = t - I.t; if (a < 0 || a > 1) continue; z += .03 * I.pw * Math.exp(-a * 9); s += .13 * I.pw * Math.exp(-a * 7); } if (z < .001 && s < .01) return c; const k = 1 + Math.min(z, .2); return shake({ ...c, zoom: c.zoom * k, tx: (c.tx ?? 0) * k, ty: (c.ty ?? 0) * k }, t, Math.min(s, 1.3)); }
function corCuadroRR(t, suave = 1) { for (const I of IMP_RR) { if (I.pw < 2.5) continue; const a = t - I.t; if (a < 0 || a > .3) continue; const c = toPx(PJ(I.x, -I.y, I.z)); if (a < .07) tint('255,255,255', .4 * suave, 'screen'); if (typeof lineasFocoCB === 'function') lineasFocoCB(c[0], c[1], (a < .07 ? 1 : 1 - (a - .07) / .23) * suave * .8); } }
/* la coronilla de Severino (lo alto del arete de su corona), en cm: su sprite mide más que su ALTO de diálogo */
const COR_SEV = { y: 0 };
const corSevYRR = () => COR_SEV.y || (COR_SEV.y = (() => { const c = elencoCanvas('severino', {}); return (c.height - cajaTP(c).top) * ELENCO.severino.cell; })());
/* cuántas campanadas han sonado ya, y la cuerda: el giro acumulado de la corona y cuánto la tienen cogida los deditos de Pipa */
const corCuentaRR = t => { let n = 0; for (let i = 1; i <= 12; i++) if (t >= RRCOR['c' + i]) n = i; return n; };
function corVueltaRR(t) { const S = RRCOR; let giro = 0, mano = clamp(Math.min((t - (S.deleE - .7)) / .25, (S.silla + .15 - t) / .2)), u = 0, n = 0;
  for (let i = 1; i <= 12; i++) { const c = S['c' + i], a = c - (i === 12 ? 1.5 : 1.05), b = c - (i === 12 ? .2 : .15), v = sm(seg(t, a, b)); giro += v * (i === 12 ? 3.4 : 2.4); if (t >= a - .35 && t < c + .2) { n = i; u = v; mano = Math.max(mano, clamp(Math.min((t - (a - .3)) / .2, (c + .12 - t) / .15))); } }
  return { giro, mano, n, u }; }
/* ---------- la silla en t: dónde está y qué hace (las opciones de sillaRR) ---------- */
const COR_GIRO = (() => { const K = CT_RR, wm = TAU * 1.3, acc = 1, t1 = K.boing + .2, dec = 1.35, raw = t => { const a = t - K.gira; if (a <= 0) return 0; let g = a < acc ? .5 * wm * a * a / acc : wm * (a - acc / 2); if (t > t1) { const q = Math.min(t - t1, dec); g = wm * (t1 - K.gira - acc / 2) + wm * (q - q * q / (2 * dec)); } return g; },
  tot = raw(t1 + dec), fin = Math.round(tot / TAU) * TAU; return { fin: t1 + dec, ang: t => raw(t) * fin / tot }; })();
function corSillaRR(t) { const S = RRCOR, K = CT_RR, Z = COR_RR.ZS, [FX, FZ] = COR_RR.FIN;
  const C = { x: 0, y: 0, z: 1480, dir: 0, paso: 0, marcha: 0, galope: 0, encabrita: 0, coz: 0, pisoton: 0, giro: 0, abre: 0, planta: 0, rot: 0, sx: 1, sy: 1, sentada: 0, tiembla: 0, cojines: 3, rey: true, quien: null };
  /* 0 · en el trono, delante de la escalinata: el Rey se va enfadando y la silla con él */
  if (t < K.sale) { C.encabrita = .7 * sm(seg(t, S.silla + .4, K.sale)); C.tiembla = t >= S.parados ? .12 + .2 * seg(t, S.parados, S.faltacorona) : 0; return C; }
  /* 1 · «¡¡SILLA!!»: salta la fuente por encima de todos, cae en la arena y carga a por el reloj… y la patada voladora la para en seco */
  if (t < K.sale + 1) { const u = seg(t, K.sale, K.sale + 1); C.x = lerp(0, 520, u); C.z = lerp(1480, 662, u); C.y = Math.sin(u * PI) * 350; C.rot = lerp(.3, -.25, u); C.salta = true; return C; }
  if (t < K.paf) { const a = t - K.sale - 1, u = seg(t, K.sale + 1.12, K.paf); C.x = lerp(520, 262, u); C.z = lerp(662, Z, u); C.dir = -sm(seg(a, 0, .3)); C.galope = u > 0 ? 1 : 0; C.marcha = u > 0 ? 1 : 0; C.paso = u * 1.75; C.sy = 1 - .2 * Math.exp(-a * 9); C.sx = 1 + .12 * Math.exp(-a * 9); return C; }
  if (t < S.c1 + .65) { const a = t - K.paf, u = seg(t, K.paf, K.paf + .7); C.x = lerp(262, 430, 1 - (1 - u) * (1 - u)); C.z = Z; C.dir = -1; C.rot = .34 * Math.sin(clamp(a / .85) * PI); C.sx = 1 - .14 * Math.exp(-a * 9); C.sy = 1 + .1 * Math.exp(-a * 9);
    C.planta = Math.sin(clamp(a / 1.0) * PI); C.tiembla = a > .7 ? .55 * (1 - seg(a, .7, 1.7)) : 0; C.golpe = a < .9; return C; }
  /* 2 · avanza, se encabrita encima de Ramiro y el pisotón se clava en el adoquín; tira y tira (y Ramiro aprovecha) */
  if (t < K.crac) { C.z = Z; C.dir = -1; const w = seg(t, S.c1 + .7, S.c1 + 1.5); C.x = lerp(430, 300, sm(w)); C.marcha = w > 0 && w < 1 ? 1 : 0; C.paso = w * 2.4;
    C.encabrita = sm(seg(t, S.c1 + 1.6, S.c1 + 2.3)) * (1 - seg(t, K.cloc - .3, K.cloc - .04)); C.pisoton = Math.min(.9, seg(t, K.cloc - .48, K.cloc + .12));
    if (t >= K.cloc) { const a = t - K.cloc, tug = a > .5 ? Math.max(0, Math.sin((a - .5) * 4.6)) : 0; C.clavada = true; C.tiembla = .2 + .5 * tug; C.sy = 1 + .06 * tug - .1 * Math.exp(-a * 10); C.sx = 1 + .08 * Math.exp(-a * 10); C.rot = .05 * tug;
      for (const h of [K.paf2, K.zas2]) { const b = t - h; if (b >= 0 && b < .35) { C.sx *= 1 - .12 * Math.sin(b / .35 * PI); C.rot += .16 * Math.sin(b / .35 * PI); C.golpe = true; } } }
    return C; }
  /* 3 · ¡CRAC!: se suelta de un tirón; después de Lola, trota hasta Ramiro y le suelta una coz */
  if (t < K.carga - .65) { C.z = Z; C.dir = -1; const h = seg(t, K.crac, K.crac + .45); C.pisoton = lerp(.9, 1, h); C.x = lerp(300, 390, sm(h)); C.y = Math.sin(h * PI) * 32; C.tiembla = .45 * (1 - seg(t, K.crac + .5, K.crac + 1.4));
    const w = seg(t, K.coz - .85, K.coz - .3); C.x -= 45 * sm(w); C.marcha = w > 0 && w < 1 ? 1 : 0; C.paso = w * 1.2;
    C.coz = t < K.coz + .35 ? seg(t, K.coz - .5, K.coz + .088) : 1 - seg(t, K.coz + .35, K.coz + .7); C.rot = -.1 * Math.sin(seg(t, K.coz, K.coz + .35) * PI); return C; }
  /* 4 · piafa, carga… y Ramiro la torea: pasa de largo y derrapa hasta quedar a un paso del reloj */
  if (t < K.carga) { C.x = 345; C.z = Z; C.dir = -1; C.pisoton = ((t - (K.carga - .65)) / .32) % 1; C.tiembla = .25; return C; }
  if (t < S.c5) { C.z = Z; C.dir = -1; const u = seg(t, K.carga, K.carga + .8), d = seg(t, K.carga + .8, K.carga + 1.3); C.x = lerp(345, 85, u) - 25 * (1 - (1 - d) * (1 - d)); C.galope = u < 1 ? 1 : 0; C.marcha = u < 1 ? 1 : 0; C.paso = u * 2.2;
    C.planta = u >= 1 ? 1 - sm(seg(d, .7, 1)) : 0; C.sx = 1 + (u >= 1 ? .1 * (1 - d) : 0); C.derrapa = u >= 1 && d < 1; C.tiembla = d >= 1 ? .15 : 0; return C; }
  /* 5 · el Rey ya no tiene a nadie delante: al paso hacia Severino… y Ramiro le cae del cielo en el copete (¡KAPOW!) */
  if (t < S.lineasE) { C.z = Z; C.dir = -1; const w = seg(t, S.c5 + 1.4, K.kapow); C.x = lerp(60, -20, w); C.marcha = t < K.kapow && w > 0 ? .8 : 0; C.paso = w * 1.5;
    if (t >= K.kapow) { const a = t - K.kapow; C.x = lerp(-20, -40, 1 - Math.exp(-a * 6)); C.sy = 1 - .4 * Math.exp(-a * 4) * Math.cos(a * 13); C.sx = 1 + .26 * Math.exp(-a * 4) * Math.cos(a * 13); C.sentada = .85 * seg(a, 0, .12); C.golpe = a < 2.4; C.tiembla = .25 * seg(a, .5, 1.2); }
    return C; }
  /* 6 · se levanta, se sacude y se vuelve hacia Ramiro piafando */
  if (t < K.gira) { C.x = -40; C.z = Z; const a = t - S.lineasE; C.sentada = .85 * (1 - sm(seg(a, 0, .5))); C.tiembla = .6 * (1 - seg(a, .5, 1.2)) + .12; C.dir = lerp(-1, 1, sm(seg(a, .5, 1.05)));
    C.pisoton = win(a, 1.15, 1.95) ? ((a - 1.15) / .4) % 1 : 0; return C; }
  /* 7 · EL GIRO: como una peonza con las patas abiertas, avanzando hacia Ramiro; después del ¡BOING! se va parando, mareada */
  if (t < S.c9 + 1.85) { C.z = Z; C.dir = 1; C.giro = COR_GIRO.ang(t); C.abre = sm(seg(t, K.gira, K.gira + .5)) * (1 - sm(seg(t, COR_GIRO.fin - .5, COR_GIRO.fin + .2))); C.x = corLinRR([[K.gira + .3, -40], [K.boing, 320]], t); C.gira = t < COR_GIRO.fin;
    if (t >= COR_GIRO.fin) { const b = t - COR_GIRO.fin; C.rot = .16 * Math.sin(b * 7) * Math.exp(-b * 1.1); C.x += Math.sin(b * 3.4) * 12 * Math.exp(-b); C.mareo = true; C.tiembla = .15; }
    return C; }
  /* 8 · se vuelve hacia el reloj y arranca: Ramiro se tira en plancha, le agarra una pata de atrás y la frena */
  C.giro = COR_GIRO.ang(COR_GIRO.fin); C.dir = lerp(1, -1, sm(seg(t, S.c9 + 1.85, S.c9 + 2.3)));
  if (t < K.para) { C.x = corLinRR([[S.c9 + 2.0, 320], [K.agarra, 290], [K.para, FX]], t); C.z = corLinRR([[K.agarra, Z], [K.para, FZ]], t); C.galope = seg(t, S.c9 + 2.1, K.agarra) * (1 - .4 * seg(t, K.agarra, K.para)); C.marcha = t > S.c9 + 2.0 ? 1 : 0; C.paso = (t - S.c9 - 2) * 1.6; C.arrastra = t >= K.agarra; return C; }
  C.x = FX; C.z = FZ; C.dir = -1;
  if (t < K.salto) { C.x += Math.sin(t * 31) * 2; C.galope = .55; C.marcha = 1; C.paso = (K.para - S.c9 - 2) * 1.6 + (t - K.para) * 2.6; C.tiembla = .3; C.rot = -.05; C.frenada = true; return C; }
  /* 9 · sin jinete (los cojines salen volando con el salto), cada vez más quieta; llega Doña Paz y se sienta: dobla las patas */
  C.rey = false; C.cojines = 0; const cal = seg(t, K.salto, S.llega + .4); C.marcha = .7 * (1 - cal); C.galope = .4 * (1 - cal); C.paso = (K.para - S.c9 - 2) * 1.6 + (K.salto - K.para) * 2.6 + (t - K.salto) * 1.4; C.tiembla = .3 * (1 - cal); C.frenada = t < S.llega + .5;
  if (t >= K.sienta) { const a = t - K.sienta; C.quien = 'paz'; C.sy = 1 - .07 * Math.exp(-a * 7) * Math.cos(a * 16); C.sentada = sm(seg(t, K.dobla, K.dobla + .85)); C.marcha = 0; C.tiembla = 0; }
  return C; }
/* ---------- Ramiro en t: posición, pose de cuac-fu (siempre empapado), giro, aplastamiento ---------- */
function corGanchoRR(t) { const K = CT_RR, [LX] = COR_RR.LINA, up = sm(seg(t, K.gancho - .45, K.gancho - .05)) * (1 - sm(seg(t, K.baja, K.baja + .45))), rot = .24 * up, gx = LX + 24 - 12 * up, gy = 6 + 40 * up;
  return { gx, gy, rot, up, x: gx + 10 * Math.cos(rot) + 76 * Math.sin(rot), y: gy - 10 * Math.sin(rot) + 76 * Math.cos(rot), z: COR_RR.LINA[1] - 2 }; }
function corRamRR(t) { const S = RRCOR, K = CT_RR, Z = COR_RR.ZR, [SX, SY, SZ] = COR_RR.SIT, [FLX, FLZ] = COR_RR.FLAN;
  const R = { x: SX, y: SY, z: SZ, p: 'sit', rot: 0, sx: 1, sy: 1, flip: false, eye: 'o', beak: false, lineas: 0, rem: 0 };
  const A = (a, b, u, h) => arcoXYZCB({ x: a[0], y: a[1], z: a[2] }, { x: b[0], y: b[1], z: b[2] }, u, h), anda = Math.floor(t / .13) % 2 ? 'walk1' : 'walk0';
  /* sentado en el pretil, empapado y vencido */
  if (t < S.silla + .55) return { ...R, eye: t < S.reloj + 1 ? 's' : t < S.venia + 2 ? 'o' : 'w', sentado: true };
  if (t < S.silla + .95) { const u = seg(t, S.silla + .55, S.silla + .95); return { ...R, ...A([SX, SY, SZ], [-20, 0, 740], u, 28), p: 'tuck', eye: 'f' }; }
  if (t < K.paf - .5) { const u = seg(t, S.silla + .95, S.cuidado + .1); return { ...R, x: lerp(-20, 120, u), y: 0, z: lerp(740, Z, u), p: u < 1 ? anda : 'guard', eye: 'f' }; }
  /* 1 · la patada voladora */
  if (t < K.paf - .27) return { ...R, x: 120, y: 0, z: Z, p: 'crouch', eye: 'f', sy: .85, sx: 1.1 };
  if (t < K.paf) { const u = seg(t, K.paf - .27, K.paf); return { ...R, ...A([120, 0, Z], [200, 88, Z], u, 30), p: 'kick', eye: 'f', lineas: 1 }; }
  if (t < K.paf + .5) { const u = seg(t, K.paf, K.paf + .5), v = (u - .16) / .84; return u < .16 ? { ...R, x: 200, y: 88, z: Z, p: 'kick', eye: 'f' } : { ...R, ...A([200, 88, Z], [120, 0, Z], v, 50), p: 'tuck', rot: -v * TAU, eye: 'f' }; }
  if (t < S.c1 + .7) return { ...R, x: 120, y: 0, z: Z, p: t < K.paf + 1.4 ? 'crane' : 'guard', eye: 'f' };
  /* 2 · amaga, la silla se le encabrita encima, y rueda cuando cae el pisotón */
  if (t < K.cloc - .28) { const u = seg(t, S.c1 + .7, S.c1 + 1.3); return { ...R, x: lerp(120, 212, u), y: 0, z: Z, p: u < 1 ? anda : t < S.c1 + 1.6 ? 'punchN' : 'block', eye: t < S.c1 + 1.6 ? 'f' : 'w' }; }
  if (t < K.cloc + .2) { const u = seg(t, K.cloc - .28, K.cloc + .2); return { ...R, x: lerp(212, 60, u), y: 12 + 16 * Math.sin(u * PI), z: Z, p: 'tuck', rot: -u * TAU * 1.5, eye: 'f', lineas: .7 }; }
  if (t < K.paf2 - .45) { const a = t - K.cloc - .2; return { ...R, x: 60, y: 0, z: Z, p: a < .3 ? 'crouch' : 'guard', eye: 'f' }; }
  /* la silla está clavada: dos golpes */
  if (t < K.paf2 - .08) { const u = seg(t, K.paf2 - .45, K.paf2 - .08); return { ...R, x: lerp(60, 232, u), y: 0, z: Z, p: anda, eye: 'f', lineas: .6 }; }
  if (t < K.zas2 - .12) return { ...R, x: 232, y: 0, z: Z, p: 'punchN', eye: 'f' };
  if (t < K.crac - .05) { const u = seg(t, K.zas2 - .12, K.zas2 + .2); return { ...R, x: 234, y: 14 * Math.sin(u * PI), z: Z, p: u < 1 ? 'spinK' : 'guard', rot: u < 1 ? u * TAU : 0, eye: 'f' }; }
  if (t < K.crac + .4) { const u = seg(t, K.crac - .05, K.crac + .4); return { ...R, ...A([234, 0, Z], [190, 0, Z], u, 30), p: 'crane', eye: 'w' }; }
  /* 3 · va a por ella… y se lleva la coz: sale volando hasta el mango del paraguas de Lina */
  if (t < K.coz - .2) { const u = seg(t, K.coz - .85, K.coz - .2); return { ...R, x: lerp(190, 288, u), y: 0, z: Z, p: u > 0 && u < 1 ? anda : 'guard', eye: 'f' }; }
  if (t < K.coz) return { ...R, x: 288, y: 0, z: Z, p: 'punchN', eye: 'f' };
  if (t < K.gancho) { const u = seg(t, K.coz, K.gancho), H = corGanchoRR(K.gancho); return { ...R, ...A([288, 14, Z], [H.x, H.y - 40, H.z], Math.pow(u, .85), 150), p: 'float', eye: 'w', beak: true, rot: -u * TAU * 2, lineas: 1, vuela: true }; }
  if (t < K.baja) { const a = t - K.gancho, H = corGanchoRR(t); return { ...R, x: H.x + Math.sin(a * 6) * 9 * Math.exp(-a * 1.5), y: H.y - 40, z: H.z, p: 'float', eye: a < .7 ? 'w' : 'o', rot: Math.sin(a * 6) * .32 * Math.exp(-a * 1.5), colgado: true }; }
  if (t < K.baja + .35) { const u = seg(t, K.baja, K.baja + .35), H = corGanchoRR(K.baja); return { ...R, ...A([H.x, H.y - 40, H.z], [-150, 0, 672], u, 8), p: 'tuck', eye: 'f' }; }
  if (t < K.baja + .55) return { ...R, x: -150, y: 0, z: 672, p: 'crouch', eye: 'f', sy: .85, sx: 1.1 };
  /* 4 · vuelve corriendo y la torea: un giro de gabardina y la silla pasa de largo */
  if (t < K.ole - .3) { const u = seg(t, K.baja + .55, K.ole - .42); return { ...R, x: lerp(-150, 200, u), y: 0, z: lerp(672, Z, u), p: u < 1 ? anda : 'guard', eye: 'f', lineas: u < 1 ? .5 : 0 }; }
  if (t < K.ole + .35) { const u = seg(t, K.ole - .3, K.ole + .35); return { ...R, x: 200, y: 22 * Math.sin(u * PI), z: Z - 16, p: 'spinK', rot: u * TAU, eye: 'f', rem: Math.sin(u * PI) }; }
  /* 5 · la silla se va a por el reloj y él está lejos: el chorro del Conde lo sube como un cohete; arriba se da la vuelta y cae en picado */
  if (t < K.chorro + .3) return { ...R, x: 200, y: 0, z: Z, p: t < S.c5 + 1.4 ? 'guard' : t < K.chorro - .2 ? 'reach' : 'block', flip: true, eye: t > S.c5 + 1.2 ? 'w' : 'f', beak: win(t, S.c5 + 1.5, S.c5 + 1.9) };
  const AP = [150, 520, 652], DV = [30, 173, 650];
  if (t < K.chorro + 1.25) { const u = seg(t, K.chorro + .3, K.chorro + 1.25), e = 1 - (1 - u) * (1 - u); return { ...R, x: lerp(200, AP[0], e), y: AP[1] * e, z: lerp(Z, AP[2], e), p: 'float', flip: true, eye: 'w', beak: u < .45, rot: Math.sin(t * 9) * .12, cohete: true }; }
  if (t < K.ral0) { const u = seg(t, K.chorro + 1.25, K.ral0); return { ...R, x: AP[0], y: AP[1] + 14 * Math.sin(u * PI), z: AP[2], p: 'tuck', flip: true, eye: 'f', rot: -u * TAU }; }
  if (t < K.kapow) { const u = seg(t, K.ral0, K.kapow); return { ...R, x: lerp(AP[0], DV[0], u), y: lerp(AP[1], DV[1], u * u * .6 + u * .4), z: DV[2], p: 'kick', flip: true, eye: 'f', rot: -1.0, picado: true }; }
  if (t < K.kapow + .6) { const u = seg(t, K.kapow, K.kapow + .6), v = (u - .1) / .9; return u < .1 ? { ...R, x: DV[0], y: DV[1], z: DV[2], p: 'kick', flip: true, eye: 'f', rot: -1.0 } : { ...R, ...A(DV, [90, 0, Z], v, 60), p: 'tuck', flip: true, rot: v * TAU, eye: 'f' }; }
  if (t < K.gira + .3) return { ...R, x: 90, y: 0, z: Z, p: t < K.kapow + 1.5 ? 'crane' : 'guard', flip: true, eye: 'f' };
  /* 7 · el giro: la primera pata lo barre (¡ZAS!); las demás las salta como a la comba, reculando… hasta que pisa a Fermín (¡BOING!) */
  if (t < K.zas3) { const u = seg(t, K.gira + .3, K.zas3 - .12); return { ...R, x: lerp(90, 64, u), y: 0, z: Z, p: u < 1 ? 'guard' : 'punchN', flip: true, eye: 'w' }; }
  if (t < K.zas3 + .45) { const u = seg(t, K.zas3, K.zas3 + .45); return { ...R, ...A([64, 0, Z], [160, 0, Z], u, 60), p: 'float', flip: true, eye: 'w', beak: true, rot: u * TAU }; }
  if (t < K.boing - .45) { const cx = corSillaRR(t).x, x = Math.max(160, cx + 104); let y = 0, p = 'crouch'; for (const h of K.hops) { const u = (t - h) / .42; if (u >= 0 && u < 1) { y = 58 * Math.sin(u * PI); p = 'tuck'; } } return { ...R, x, y, z: Z, p, flip: true, eye: 'f', sy: y ? 1 : .9 }; }
  if (t < K.boing) { const u = seg(t, K.boing - .45, K.boing), x0 = Math.max(160, corSillaRR(K.boing - .45).x + 104); return { ...R, ...A([x0, 0, Z], [FLX, 54, FLZ - 2], u, 60), p: 'tuck', flip: true, eye: 'w' }; }
  if (t < K.plof) { const u = seg(t, K.boing, K.plof); return { ...R, ...A([FLX, 54, FLZ - 2], [600, 14, Z], u, 200), p: 'float', flip: true, eye: 'w', beak: true, rot: u * (TAU + PI / 2) }; }
  if (t < S.c9 + .9) return { ...R, x: 600, y: 14, z: Z, p: 'float', flip: true, rot: PI / 2, eye: 's', mareo: true };
  if (t < S.c9 + 1.3) return { ...R, x: 600, y: 0, z: Z, p: 'crouch', flip: true, eye: 'w' };
  /* 8 · corre, se tira en plancha y agarra una pata de atrás; la silla lo arrastra hasta que se clava */
  if (t < K.agarra - .12) { const u = seg(t, S.c9 + 1.3, K.agarra - .12); return { ...R, x: lerp(600, 402, u), y: 0, z: Z, p: anda, flip: true, eye: 'f', lineas: .6 }; }
  if (t < S.llega + .5) { const C = corSillaRR(t), u = seg(t, K.agarra - .12, K.agarra); return { ...R, x: lerp(402, C.x + 62, u), y: 12 * u, z: C.z - 6, p: 'reach', rot: -1.3 * u, flip: true, eye: t < K.para ? 's' : 'f', agarra: u >= 1, arrastra: t >= K.agarra && t < K.para }; }
  /* la suelta cuando llega Doña Paz */
  const tS = S.llega + .5, [FX, FZ] = COR_RR.FIN; if (t < tS + .3) return { ...R, x: FX + 62, y: 0, z: FZ - 6, p: 'crouch', flip: true, eye: 'w' };
  if (t < tS + 1.3) { const u = seg(t, tS + .3, tS + 1.3); return { ...R, x: lerp(FX + 62, 95, u), y: 0, z: lerp(FZ - 6, 745, Math.min(1, u * 3)), p: anda, flip: true, eye: 'o' }; }
  return { ...R, x: 95, y: 0, z: 745, p: 'stand', flip: false, eye: win(t, S.c12, S.c12 + 3) || win(t, S.relojes, S.relojes + 2) ? 'w' : 'o' }; }
/* ---------- el Rey cuando no va en la silla: el salto, agarrado a la corona de Severino, en el suelo ---------- */
function corReyRR(t) { const S = RRCOR, K = CT_RR, [SX, SZ] = COR_RR.SEV, [FX, FZ] = COR_RR.FIN; if (t < K.salto) return null;
  const CR = [SX + 4, corSevYRR() - 13, SZ - 3], Y = { x: CR[0], y: CR[1], z: CR[2], rot: 0, flip: false, vuela: false, gira: 0 };
  if (t < K.cuelga) { const u = seg(t, K.salto, K.cuelga), b = arcoXYZCB({ x: FX, y: COR_RR.REYY, z: FZ }, { x: CR[0], y: CR[1], z: CR[2] }, u, 115); return { ...Y, ...b, rot: lerp(-.5, .45, u), flip: true, vuela: true, u }; }
  if (t < K.cae) { const a = t - K.cuelga, v = sm(seg(t, S.c11 - 1.05, S.c11 - .15)), an = v * TAU, tb = t - S.c11, tie = tb >= 0 && tb < .9 ? (1 - tb / .9) : 0;   /* Pipa da cuerda igual: la corona gira con él encima */
    return { ...Y, x: SX + 4 * Math.cos(an) + Math.sin(t * 70) * 1.6 * tie, y: CR[1] + 3 * Math.exp(-a * 5) * Math.cos(a * 20) + Math.sin(t * 83) * 1.2 * tie, z: SZ - 3 * Math.cos(an) + (Math.sin(an) > .2 ? 4 : 0), flip: (v > 0 && v < 1 ? Math.cos(an) < 0 : false) || t >= S.misilla - .25, rot: .12, gira: v > 0 && v < 1 ? 1 : 0, cuelga: true }; }
  if (t < K.suelo) { const u = seg(t, K.cae, K.suelo), b = arcoXYZCB({ x: CR[0], y: CR[1], z: CR[2] }, { x: -268, y: 0, z: 588 }, u * u, 0); return { ...Y, ...b, x: lerp(CR[0], -268, u), rot: u * 1.2, flip: true, cae: true }; }
  const a = t - K.suelo; return { ...Y, x: -268, y: 3 * Math.exp(-a * 8) * Math.abs(Math.cos(a * 18)), z: 588, flip: true, suelo: true }; }
/* la cara del Rey en t (vaya en la silla o no) */
function corReyFRR(t, tf, C, RY) { const S = RRCOR, K = CT_RR, golpe = !!C.golpe || !!C.mareo;
  const angry = !golpe && (win(t, S.parados - .2, S.parense) || win(t, S.faltacorona - .2, S.venia) || win(t, S.silla - .3, K.coz) || win(tf, K.carga - .6, S.c5 + 1.2) || win(t, S.lineasE, S.c9) || win(t, S.c9 + 1.9, K.cuelga + .5) || win(t, S.midiaE, S.sevilla));
  const wide = !golpe && (win(t, S.torre + 3, S.parados - .2) || win(t, S.cuerda + 2.6, S.faltacorona - .2) || win(t, S.venia + 2, S.silla - .3) || win(tf, K.chorro + .8, K.kapow) || (C.gira && !angry) || win(t, S.c9, S.c9 + 1.9) || (RY && RY.vuela) || win(t, S.perdio + .5, S.c12));
  return { talk: hablaTP('rey', t), blink: blinkAt(t, 13) && !wide, hit: golpe, angry, wide, happy: win(tf, K.coz + .1, K.carga - .6), sad: win(t, S.midia, S.midiaE) || t >= S.c12 + .4,
    cetro: win(t, S.parados, S.paradosE) || win(t, S.faltacorona, S.faltacoronaE) || win(t, S.silla, K.sale + .3) || win(tf, K.carga - .5, K.carga + .8) || win(t, S.c5 + .6, S.c5 + 2.6) || win(t, S.novalen, S.novalenE) || win(t, S.lineasE + 1.1, S.c7) || win(t, S.paralo, K.cuelga) }; }
/* ---------- utilería propia ---------- */
/* un altavoz de bocina (megafonía de feria) mirando hacia `lado`; vib 0…1 cuando suena */
function corAltavozRR(x, y, z, lado = 1, vib = 0) { if (z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z) * (1 + .1 * vib); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(lado, 1);
  ctx.fillStyle = 'rgb(96,100,118)'; ctx.fillRect(-11 * s, -3.5 * s, 13 * s, 7 * s); ctx.fillStyle = 'rgb(176,182,198)'; ctx.beginPath(); ctx.moveTo(0, -4 * s); ctx.lineTo(22 * s, -15 * s); ctx.lineTo(22 * s, 15 * s); ctx.lineTo(0, 4 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(232,236,246)'; ctx.beginPath(); ctx.moveTo(0, -4 * s); ctx.lineTo(22 * s, -15 * s); ctx.lineTo(22 * s, -8 * s); ctx.lineTo(0, -1.5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(50,52,68)'; ctx.beginPath(); ctx.ellipse(22 * s, 0, 4.5 * s, 15 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,112,156)'; ctx.fillRect(-11 * s, -3.5 * s, 3 * s, 7 * s); ctx.restore(); }
/* el paraguas rosa de Lina, cerrado: (x, y) es por donde lo agarra; arriba, el mango curvo (el gancho) */
function corParaguasRR(x, y, z, rot = 0, k = 1) { if (z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgb(84,60,66)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); ctx.moveTo(0, 6 * s); ctx.lineTo(0, -72 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(240,116,160)'; ctx.beginPath(); ctx.moveTo(0, 5 * s); ctx.lineTo(-7.5 * s, -40 * s); ctx.lineTo(0, -54 * s); ctx.lineTo(7.5 * s, -40 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(252,168,196)'; ctx.beginPath(); ctx.moveTo(0, 5 * s); ctx.lineTo(-7.5 * s, -40 * s); ctx.lineTo(-2 * s, -47 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgb(160,104,66)'; ctx.lineWidth = Math.max(1.4, 3.6 * s); ctx.beginPath(); ctx.moveTo(0, -68 * s); ctx.lineTo(0, -79 * s); ctx.arc(7 * s, -79 * s, 7 * s, PI, 0); ctx.lineTo(14 * s, -73 * s); ctx.stroke(); ctx.restore(); }
/* las grietas del adoquín donde se clava el casco, y las tres estrellitas del mareo */
function corGrietasRR(x, z, a = 1) { if (z - CAM.z < 30 || a <= .01) return; ctx.save(); ctx.strokeStyle = `rgba(16,12,20,${.85 * a})`; ctx.lineWidth = Math.max(1, 1.8 * PS(z)); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const an = i / 7 * TAU + hsh(i, 5), L = 16 + hsh(i, 7) * 24, m = PJ(x + Math.cos(an) * L * .5 + (hsh(i, 9) - .5) * 8, 0, z + Math.sin(an) * L * .22), e = PJ(x + Math.cos(an) * L, 0, z + Math.sin(an) * L * .45), c = PJ(x, 0, z); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(m[0], m[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }
  ctx.restore(); }
function corEstrellasRR(t, x, y, z, n = 3, r = 20) { if (z - CAM.z < 30) return; const s = PS(z); for (let i = 0; i < n; i++) { const an = t * 5 + i / n * TAU, p = PJ(x + Math.cos(an) * r, -(y + Math.sin(an) * r * .3), z), d = (3.2 + Math.sin(an) * .8) * s; ctx.fillStyle = Math.sin(an) > 0 ? 'rgb(255,236,130)' : 'rgb(214,188,90)';
    ctx.beginPath(); ctx.moveTo(p[0], p[1] - d); ctx.lineTo(p[0] + d * .32, p[1] - d * .32); ctx.lineTo(p[0] + d, p[1]); ctx.lineTo(p[0] + d * .32, p[1] + d * .32); ctx.lineTo(p[0], p[1] + d); ctx.lineTo(p[0] - d * .32, p[1] + d * .32); ctx.lineTo(p[0] - d, p[1]); ctx.lineTo(p[0] - d * .32, p[1] - d * .32); ctx.closePath(); ctx.fill(); } }
/* la polvareda (la de la silla si existe) */
function corPolvoRR(t, t0, x, z, k = 1) { if (typeof sillaPolvoRR === 'function') { sillaPolvoRR(t, t0, x, z, k); return; } const a = t - t0; if (a < 0 || a > .7 || z - CAM.z < 30) return; const u = a / .7, s = PS(z);
  for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + hsh(i, t0), p = PJ(x + Math.cos(an) * 26 * u * k, -(3 + 8 * u), z + Math.sin(an) * 10 * u * k); ctx.fillStyle = `rgba(222,210,188,${.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (4 + 8 * u) * s * k, 0, TAU); ctx.fill(); } }
/* la mantita de Pipa (va en pijama): echada por los hombros como una capa, con su nudo delante; le deja la cara libre */
function corMantaRR(id, f, x, y, z) { const C = coronaTP(id, f, x, y, z, {}), c = C.cell, [fx, fy] = pxFoot(x, y, z), w = C.w * c, R = (a, b, ww, hh, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(fx + a * c), Math.round(fy - b * c), Math.ceil(ww * c), Math.ceil(hh * c)); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.round(C.w / 2), A = 'rgb(132,176,220)', B = 'rgb(96,138,190)', D = 'rgb(236,244,252)';
  for (const s of [-1, 1]) { for (let j = 0; j < 9; j++) { const x0 = n - 3 + Math.min(j, 4), ww = 3 + (j > 5 ? 1 : 0); R(s > 0 ? x0 : -x0 - ww, 10 - j, ww, 1, j === 8 ? B : A); } R(s > 0 ? n + 1 : -n - 2, 5, 1, 1, D); R(s > 0 ? n : -n - 1, 3, 1, 1, D); }
  R(-n + 1, 2, 2 * n - 2, 1, A); R(-n + 1, 1, 2 * n - 2, 1, B); R(-1, 3, 2, 2, D); R(-2, 2, 1, 1, D); R(1, 2, 1, 1, D); ctx.restore(); T0(); void w; }
/* el bracito de Pipa hasta la corona de Severino (cuando le da cuerda): tres trazos en la cuadrícula de su sprite */
function corBrazoRR(a, giro) { const [PX, PZ_] = COR_RR.PIPA, [SX, SZ] = COR_RR.SEV; if (a <= .02 || SZ - CAM.z < 30) return; const p0 = toPx(PJ(PX + 14 + 24 * a, -30, PZ_ - 1)), q = toPx(PJ(SX - 5, -(corSevYRR() - 11 + Math.sin(giro * 2) * 1.5), SZ - 2)), p1 = [lerp(p0[0], q[0], a), lerp(p0[1], q[1], a)], c = Math.max(1, Math.round(pxCell('pipa', PZ_)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.strokeStyle = cssc(PXK); ctx.lineWidth = c * 3; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(255,160,40)'; ctx.lineWidth = c * 1.4; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.restore(); T0(); }
/* la silla: la de verdad (sillaRR) o, mientras no exista, un cajón con cuatro patas, su respaldo, los cojines y quien vaya encima */
function corSillaDibRR(t, put_, C, reyF, quienF) { const o = { dir: C.dir, paso: C.marcha > 0 ? C.paso : undefined, marcha: C.marcha, galope: C.galope, encabrita: C.encabrita, coz: C.coz, pisoton: C.pisoton, giro: C.giro, abre: C.abre, planta: C.planta, rot: C.rot, sx: C.sx, sy: C.sy,
    sentada: C.sentada, tiembla: C.tiembla, cojines: C.cojines, rey: C.rey ? reyF : null, quien: C.quien, quienF, noche: true, sombra: true };
  if (typeof sillaRR === 'function') return sillaRR(t, put_, C.x, C.y, C.z, o);
  const k = 1 - .45 * C.sentada, bob = (C.galope ? Math.abs(Math.sin(C.paso * TAU)) * 8 : 0) + C.encabrita * 26, y0 = C.y + bob, ya = y0 + 50 * k * C.sy, coj = C.cojines * 8, x = C.x, z = C.z;
  if (z - CAM.z > 80) put_(z - 24, () => { const mad = [96, 62, 54], cue = [186, 60, 66];
    for (const [dx, dz] of [[-20, 18], [20, 18], [-20, -18], [20, -18]]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: -(y0 + 40 * k), y1: -C.y, z0: z + dz - 3, z1: z + dz + 3 }, { front: mad, top: mad, left: mad, right: mad });
    box3({ x0: x - 24, x1: x + 24, y0: -ya, y1: -(ya - 10), z0: z - 22, z1: z + 22 }, { front: mad, top: cue, left: mad, right: mad }); box3({ x0: x - 24, x1: x + 24, y0: -(ya + 102 * C.sy), y1: -ya, z0: z + 16, z1: z + 22 }, { front: cue, top: mad, left: mad, right: mad });
    if (coj) box3({ x0: x - 11, x1: x + 11, y0: -(ya + coj), y1: -ya, z0: z - 10, z1: z + 10 }, { front: [170, 30, 42], top: [200, 50, 60], left: [140, 24, 36], right: [140, 24, 36] });
    if (C.rey) { pxDraw(ELENCO.rey ? 'rey' : 'teo', reyF || {}, x, ya + coj, z - 4, ELENCO.rey ? {} : { k: .16 }); posMark('rey', x, ya + coj, z - 4, 15); }
    if (C.quien) { pxDraw(ELENCO[C.quien] ? C.quien : 'teo', quienF || {}, x, ya - 2, z - 4, {}); posMark(C.quien, x, ya - 2, z - 4, ALTO[C.quien] ?? 70); } });
  return { asiento: [x, ya, z], rey: [x, ya + coj, z], copete: [x, ya + 102 * C.sy, z], casco: [x - 20, 0, z - 18] }; }
/* el ¡TING! de tingRR o, si no existe todavía, tres anillos dorados */
function corTingRR(t, t0, x, y, z, k) { if (z - CAM.z < 30) return; if (typeof tingRR === 'function') { tingRR(t, t0, x, y, z, k); return; } const a = t - t0; if (a < 0 || a > 1.1) return; const p = PJ(x, -y, z), s = PS(z); ctx.save();
  for (let i = 0; i < 3; i++) { const u = (a - i * .13) / .82; if (u <= 0 || u >= 1) continue; ctx.strokeStyle = `rgba(255,214,110,${1 - u})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(p[0], p[1], 60 * k * s * u, 0, TAU); ctx.stroke(); } ctx.restore(); }
/* la campanada doce: el anillo dorado que ilumina toda la plaza (pantalla; el centro es la corona de Severino) */
function corDoceRR(t) { const a = t - RRCOR.c12; if (a < 0 || a > 4.2) return; const [SX, SZ] = COR_RR.SEV, vis = SZ - CAM.z > 30, c = vis ? toPx(PJ(SX, -(corSevYRR() - 5), SZ)) : [W * .2, H * .55], D = Math.hypot(W, H);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  const fl = Math.exp(-a * 1.1), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], D * (.25 + a * .5)); g.addColorStop(0, `rgba(255,232,150,${.75 * fl})`); g.addColorStop(.5, `rgba(255,200,96,${.35 * fl})`); g.addColorStop(1, 'rgba(255,190,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { const u = (a - i * .42) / 2.2; if (u <= 0 || u >= 1) continue; const R = D * 1.05 * (1 - (1 - u) * (1 - u)); ctx.strokeStyle = `rgba(255,${226 - i * 12},${130 - i * 14},${(1 - u) * (.9 - i * .15)})`; ctx.lineWidth = H * (.022 - i * .003) * (1 - u * .5); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke();
    ctx.strokeStyle = `rgba(255,250,220,${(1 - u) * .6})`; ctx.lineWidth = H * .004; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke(); }
  ctx.restore(); T0(); }
/* Doña Clavija, que no se mueve de A.L.M.A.: un recuadro arriba a la izquierda con su centralita; las clavijas se van encendiendo */
function corClavijaRR(t, a) { if (a < .01) return; const S = RRCOR, k = insK(), w = 400 * k, h = 330 * k, x0 = W * .035 - (1 - sm(a)) * (w + W * .06), y0 = H * .09, n = Math.floor(seg(t, S.lineas + .3, S.lineas + 2.6) * 24);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(x0 + 8 * k, y0 + 10 * k, w, h); ctx.fillStyle = '#0c0a10'; ctx.fillRect(x0 - 7 * k, y0 - 7 * k, w + 14 * k, h + 14 * k);
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, 'rgb(40,58,70)'); g.addColorStop(1, 'rgb(22,30,42)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  /* el panel de la centralita: 24 clavijas, de izquierda a derecha y de arriba abajo */
  ctx.fillStyle = 'rgb(70,52,40)'; ctx.fillRect(x0 + 14 * k, y0 + 44 * k, w - 28 * k, 150 * k); ctx.fillStyle = 'rgb(96,72,54)'; ctx.fillRect(x0 + 14 * k, y0 + 44 * k, w - 28 * k, 6 * k);
  for (let i = 0; i < 24; i++) { const cx = x0 + (38 + (i % 8) * 46) * k, cy = y0 + (74 + Math.floor(i / 8) * 44) * k, on = i < n; ctx.fillStyle = 'rgb(30,24,22)'; ctx.beginPath(); ctx.arc(cx, cy, 9 * k, 0, TAU); ctx.fill(); ctx.fillStyle = on ? (Math.floor(t * 6 + i) % 2 ? 'rgb(255,226,120)' : 'rgb(255,190,70)') : 'rgb(86,78,70)'; ctx.beginPath(); ctx.arc(cx, cy, 5.5 * k, 0, TAU); ctx.fill();
    if (on) { ctx.strokeStyle = ['rgb(214,60,70)', 'rgb(80,170,220)', 'rgb(240,196,80)'][i % 3]; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(cx, cy + 6 * k); ctx.quadraticCurveTo(cx + (i % 2 ? 14 : -14) * k, y0 + 250 * k, x0 + w * .5 + (i - 12) * 6 * k, y0 + h + 6 * k); ctx.stroke(); } }
  if (ELENCO.clavija && typeof pxPantallaMO === 'function') pxPantallaMO('clavija', { talk: hablaTP('clavija', t), blink: blinkAt(t, 23), happy: true, auricular: true }, x0 + w * .5, y0 + h + 2 * k, h * .62);
  { const px = Math.max(2, Math.round(H / 330)), s = 'CENTRALITA'; pxText(ctx, s, Math.round(x0 + 12 * k) + px, Math.round(y0 + 12 * k) + px, px, '#000'); pxText(ctx, s, Math.round(x0 + 12 * k), Math.round(y0 + 12 * k), px, '#bfe8ff'); }
  ctx.restore(); T0(); }
/* el rótulo del jefe entre las dos bandas rojas */
function corTituloRR(t, t0) { const a = t - t0; if (a < .25 || a > 2) return; const k = clamp(Math.min(a - .25, 2 - a) / .15), px = Math.max(4, Math.round(H / 74)), s = 'LA CUARTA SILLA', w = s.length * 6 * px, x = Math.round(W / 2 - w / 2), y = Math.round(H * .885);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; pxText(ctx, s, x + Math.round(px * .6), y + Math.round(px * .6), px, '#000'); pxText(ctx, s, x, y, px, Math.floor(t * 8) % 2 ? '#ffd84a' : '#ffffff'); ctx.restore(); T0(); }
/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneCoronaRR(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = RRCOR, K = CT_RR, Q = COR_RR, tf = corStopRR(corRalRR(t)), C = corSillaRR(tf), R = corRamRR(tf), RY = corReyRR(tf), V = corVueltaRR(t), n = corCuentaRR(t);
  const [PX, PZ_] = Q.PIPA, [SX, SZ] = Q.SEV, [FX, FZ] = Q.FIN, ZS = Q.ZS, INS = typeof insertoCoronaRR === 'function', reyF = corReyFRR(t, tf, C, RY);
  const GS = typeof sillaRR === 'function' ? sillaRR(t, () => {}, FX, 0, FZ, { sentada: 1, dir: -1 }) : null, pazY = GS ? GS.asiento[1] : 30;
  /* Doña Paz llega despacio del brazo de Rosa (desde la campanada diez), rodea la silla por delante y se sienta */
  const pazX = corLinRR([[S.c10, 1080], [S.sesienta - .1, 262], [S.sesienta + .35, 262], [K.sienta - .08, FX - 18]], t), pazZ = corLinRR([[S.c10, 690], [S.sesienta + .35, 690], [K.sienta - .08, 696]], t), pazAnda = (t > S.c10 && t < S.sesienta - .1) || win(t, S.sesienta + .35, K.sienta - .08), rosaX = Math.max(430, pazX + 112);
  const doce = t >= S.c12 ? Math.exp(-(t - S.c12) * .55) * sm(seg(t, S.c12, S.c12 + .25)) : 0;
  /* --- los planos --- */
  const lat = (x, ps = 2.2, sy = 85, yc = -72) => cEnc(x, 650, ps, yc, sy, 240, -112), bajo = (x, ps = 2.3, yc = -110, sy = 30) => cEnc(x, 650, ps, yc, sy, 350, -22);
  const PS2 = cEnc(-375, 600, 3.5, -42, 70, 270, -78), PSC = cEnc(-388, 600, 5.2, -50, 40, 300, -70), PSW = cEnc(-215, 625, 2.4, -75, 70, 215, -105), cuadro = cEnc(-150, 640, 2.0, -80, 85, 220, -112),
    sevCU = cuTP('severino', SX, SZ, 1.0), sevCU2 = cuTP('severino', SX, SZ, 1.3, { cy: 8 }), pipaCU = cuTP('pipa', PX, PZ_, 1.0), prosCU = cuTP('prospero', Q.PROS[0], Q.PROS[1], .8),
    wide0 = corEncXRR(0, 1100, .66, -200, 80, -500, -350, -380), ramSit = cEnc(-30, 799, 3.4, -78, 60, 440, -95), sevTorre = cEnc(-330, 600, 2.3, -35, 250, 370, -18),
    trono = corEncXRR(0, 1480, 3.6, -95, 40, -700, 500, -300), reyTr = corEncXRR(0, 1480, 21, -(Q.REYY + 8), 70, -700, 500, -300),
    reySilla = (x, z) => cEnc(x, z, 18, -(Q.REYY + 8), 40, z - 250, -(Q.REYY + 10)),
    arena = cEnc(300, 700, 1.4, -150, 60, 120, -170), lola = cEnc(-1105, 700, 3.8, -62, -15, 545, -95), conde = cuTP('conde', Q.CONDE[0], Q.CONDE[1], 1.0, { d: 215 }),
    gancho = cEnc(-215, 705, 2.4, -95, 60, 300, -120), latCoz = cEnc(120, 660, 2.3, -105, 70, 240, -120),  altas = cEnc(0, 1300, .5, -420, 0, -500, -330),
    cap = cEnc(1030, 826, 4.2, -60, 20, 640, -95), plazaW = cEnc(100, 900, .7, -200, 60, -350, -260), salta = cEnc(-90, 660, 2.1, -112, 70, 150, -140), coronaCU = cEnc(-345, 600, 6.2, -60, 20, 330, -72), coronaCU2 = cEnc(-327, 600, 14, -(corSevYRR() - 8), -30, 330, -(corSevYRR() - 6)),
    llegada = cEnc(330, 705, 1.75, -85, 40, 250, -120), pazDos = cEnc(FX + 30, 705, 3.4, -70, 10, 330, -105), sillaQ = cEnc(FX, FZ, 3.0, -72, 30, FZ - 320, -62), ninos = cEnc(160, 770, 3.2, -95, -90, 430, -105),
    pazCU = cEnc(FX + 30, FZ, 7, -(pazY + 44), -70, FZ - 300, -(pazY + 54)), reySuelo = cuTP('rey', -268, 588, 1.25, { d: 200 }), sevRey = cEnc(-300, 596, 4.6, -36, 50, 300, -60), doceW = cEnc(0, 1000, .55, -330, 30, -500, -330),
    torre = cEnc(0, 1798, 1.55, -1650, -20, 600, -1380), finB = cEnc(40, 770, 2.6, -60, 80, 330, -125), finC = cEnc(-1250, 640, 1.7, -90, 70, 60, -180);
  const cohete = () => cEnc(R.x + 20, 660, 2.4, -Math.max(60, R.y + 20), 40, 200, -70), picado = () => cEnc(R.x - 25, 650, 2.5, -Math.max(60, R.y - 40), 20, 300, -70), peonza = () => lat(Math.max(110, C.x + 90), 2.1);
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, wide0], [S.plaza + 1.6, push(wide0, 1.1)]])], [S.plaza + 1.5, ramSit], [S.yaes - .15, pipaCU], [S.todavia - .1, prosCU], [S.reloj - .15, PS2], [S.piensa, sevCU], [S.funcionario + 3.2, PS2], [S.torre - .15, sevCU], [S.torre + 3.0, sevTorre],
    [S.parados - .15, trono], [S.parense - .15, sevCU], [S.cuerda - .15, PS2], [S.faltacorona - .15, reyTr], [S.venia - .15, sevCU], [S.venia + 2.0, t2 => camKeys(t2, [[S.venia + 2.0, sevCU], [S.veniaE, sevCU2]])], [S.senala, PSC], [S.ledoy - .12, pipaCU], [S.dele - .12, PS2],
    /* ¡¡SILLA!! · el galope, la patada */ [S.silla - .12, trono], [K.sale + .12, arena], [K.paf - .2, lat(190, 2.3, 60)], [S.c1 - .77, PSC],
    /* 1 → 2 · el pisotón */ [S.c1 + .58, lat(250, 2.3)], [S.c1 + 1.53, bajo(255, 3.3, -95, 70)], [K.cloc - .27, lat(200, 2.8, 120, -45)], [K.cloc + .58, PSC],
    /* 2 → 3 · clavada */ [S.c2 + .48, lat(240, 2.9, 110, -55)], [S.c3 - 1.12, PSC],
    /* 3 → 4 · Lola, la coz, el paraguas */ [S.c3 - .02, lola], [S.radioE + .15, lat(320, 2.6, 100, -60)], [K.coz - .12, latCoz], [K.gancho + .12, gancho],
    /* 4 → 5 · el toreo */ [S.c4 + .97, lat(165, 2.3)], [S.c5 - 1.18, PSW],
    /* 5 → 6 · el Conde, el cohete, el picado */ [S.c5 - .02, conde], [S.subeE + .05, cohete], [RAL_RR[0] - .1, picado], [RAL_RR[3], PSW],
    /* 6 → 7 · Clavija */ [S.c6 - .02, altas], [S.lineasE + .12, cuadro],
    /* 7 → 8 · campanillas, doy fe, el giro */ [S.c7 - .02, reySilla(-40, ZS)], [S.sietefe - .2, sevCU], [K.gira + .12, peonza], [S.c8 - .06, PS2], [S.c8 + .45, peonza], [K.boing - .5, cEnc(440, 650, 2.4, -105, 70, 250, -112)], [K.boing + .12, cEnc(520, 650, 1.6, -150, 70, 200, -122)], [K.plof + .22, PSC],
    /* 9 → 10 · la sirena, el agarrón */ [S.c9 - .02, plazaW], [S.c9 + .95, cap], [S.c9 + 1.85, lat(340, 1.9)], [K.agarra + .05, () => cEnc(C.x + 30, C.z, 2.2, -72, 85, C.z - 400, -110)], [S.c10 - 1.0, cEnc(-140, 650, 1.9, -80, 80, 200, -118)],
    /* 10 → 11 · el salto del Rey */ [S.c10 - .02, reySilla(FX, FZ)], [S.paraloE + .1, salta], [K.cuelga - .16, coronaCU], [S.c11 - .02, coronaCU2],
    /* 11 · Doña Paz */ [S.midiaE + .18, llegada], [S.sesienta - .05, pazDos], [S.sesientaE + .05, sillaQ], [S.sevilla - .15, ninos], [S.misilla - .2, coronaCU2], [K.cae, t2 => camKeys(t2, [[K.cae, coronaCU2], [K.suelo + .12, cEnc(-300, 596, 5.4, -24, 60, 330, -34)]])],
    [S.artaban - .25, pazCU], [S.paz - .2, reySuelo], [S.c12 - .95, PSC],
    /* doce */ [S.c12 + .8, t2 => camKeys(t2, [[S.c12 + .8, doceW], [S.lasdoce, push(doceW, 1.08)]])], [S.lasdoce - .1, sevRey], [S.fe - .15, sevCU], [S.relojes - .12, torre], [S.relojes + 1.72, finB], [S.relojes + 3.0, t2 => camKeys(t2, [[S.relojes + 3.0, finC], [S.END, push(finC, 1.06)]])]]);
  if (win(t, K.sale, K.paf)) cam = shake(cam, t, .1); if (C.gira) cam = shake(cam, t, .06); if (win(t, S.c12, S.c12 + 1.2)) cam = shake(cam, t, .3 * (1 - seg(t, S.c12, S.c12 + 1.2)));
  camSet(corCamGolpeRR(cam, tf)); fill('#000');
  /* --- la plaza: de noche, el reloj clavado; en `relojes` las agujas vuelan hasta las doce, los bandos se caen, la cuadrícula se borra, los cajones se abren --- */
  /* (integración) la torre marca las doce desde que Ramiro empujó las agujas en «La torre» («las agujas pueden decir misa»): aquí sigue clavada en las 12:00 y echa a andar en `relojes` */
  const hora = 24 + Math.max(0, t - S.relojes - .2) / 3600 - t / 3600, lit = lerp(.42, 1, sm(seg(t, S.lineas + .4, S.lineas + 2.8)));
  let G = null;
  plazaRR(t, { dia: 'noche', mesa: false, night: .8 - .42 * doce, lit, parado: false, hour: hora, despega: sm(seg(t, S.relojes + 1.65, S.relojes + 3.0)), rejilla: 1 - sm(seg(t, S.relojes + 1.8, S.relojes + 3.5)), silla: null,
    cajon: (c, i) => { const t0 = S.relojes + 2.95 + (i % 9) * .07 + (i < 9 ? .2 : 0), ab = sm(seg(t, t0, t0 + .4)), d = Q.DENTRO[c.letra], q = d && ELENCO[d] ? d : undefined; return { abierto: Math.max(q ? .5 : 0, ab), dentro: q, dentroF: { happy: ab > .5, wide: ab > 0 && ab <= .5, sad: ab <= 0 } }; },
    items: put_ => {
      /* la luz cálida de los faroles sobre la arena (se apaga con el zoom, para no lavar los primeros planos) */
      { const zz = PS(650); if (zz < 3.2) { const a = clamp(3.2 - zz) * .13;   /* (integración) menos luz: a .3 los focos velaban de blanco los generales de la pelea */
        for (const [x, z, r] of [[150, 680, 420], [-370, 610, 300], [0, 1480, 300], [1000, 800, 280], [-1120, 700, 240]]) { const p = PJ(x, -50, z); LGT(p[0], p[1], r * PS(z), '255,204,150', a); } } }
      /* la mesa del roscón, apuntada en la lista por su centro y no por su borde de delante (si no, tapa a Pipa, que está a su lado, vista desde la derecha) */
      { const M = PZRR.MESA, put2 = (z, f) => put_(z + 190, f); if (typeof rosconRR === 'function') rosconRR(t, put2, M.x, M.z, { cortes: .6, duro: 1 }); else if (typeof mesaRosconProvRR === 'function') mesaRosconProvRR(put2, M.x, M.z, M.r, M.h); }
      /* la megafonía */
      const son = n >= 3 ? clamp(1 - (t - S['c' + n]) / .5) : 0;
      put_(Q.ALTAVOCES[2][2] + 2, () => { const [x, y, z] = Q.ALTAVOCES[2]; box3({ x0: x - 15, x1: x - 11, y0: -(y + 8), y1: 0, z0: z - 2, z1: z + 2 }, { front: [110, 112, 128], left: [90, 92, 106], right: [90, 92, 106], top: [130, 132, 148] }); });
      for (const [x, y, z, lado] of Q.ALTAVOCES) put_(z, () => corAltavozRR(x, y, z, lado, son));
      /* el pueblo, callado: el alcalde junto a la mesa, los de la derecha de la fuente, Lola, el Conde en su caño, la sirena del puerto y el Barón */
      const mira = win(tf, K.sale, S.c12), viva = t >= S.c12 + .3, bote = x => viva ? Math.max(0, Math.sin(t * 7 + x * .013)) * 6 * (1 - seg(t, S.lasdoce - .5, S.lasdoce)) + (t > S.relojes + 2 ? Math.max(0, Math.sin(t * 8 + x * .02)) * 7 : 0) : 0;
      vecTP(put_, t, 'prospero', { sash: true, sad: t < S.soy, wide: mira && !viva, happy: viva }, Q.PROS[0], Q.PROS[1], { flip: false, y: bote(Q.PROS[0]) });
      for (const [id, x, z] of Q.GENTE) vecTP(put_, t, id, { sad: t < S.venia, wide: mira && !viva, happy: viva || win(t, K.ole, K.ole + 1.2) }, x, z, { flip: true, y: bote(x) + (win(t, K.ole, K.ole + .5) ? Math.sin((t - K.ole) / .5 * PI) * 10 : 0) });
      vecTP(put_, t, 'lola', { phones: true, happy: t >= S.c3 - .1, sad: t < S.venia, sing: hablaTP('lola', t) }, Q.LOLA[0], Q.LOLA[1], { flip: false, y: bote(Q.LOLA[0]) });
      { const lever = seg(t, K.chorro - .28, K.chorro) * (1 - seg(t, K.chorro + 1.3, K.chorro + 1.6)); vecTP(put_, t, 'conde', { happy: win(t, S.sube, K.kapow + 2) || viva, wide: mira && !win(t, S.sube, K.kapow + 2) && !viva, lever, fizz: lever > .2 ? 2 : 1, ph: Math.floor(t * 6) % 4, bares: 30 }, Q.CONDE[0], Q.CONDE[1], { flip: true }); }
      vecTP(put_, t, 'capitan', { happy: t >= S.c9 - .1, wide: win(t, S.c9, S.c9 + 1.9), talk: win(t, S.c9, S.c9 + 1.9) && Math.floor(t * 10) % 2 === 0 }, Q.CAP[0], Q.CAP[1], { flip: true, y: (t >= S.c9 && t < S.c9 + 1.9 ? 4 + Math.sin(t * 40) * 1.5 : 0) + bote(Q.CAP[0]) });
      if (typeof baronDraw === 'function') put_(Q.BARON[2], () => baronDraw(t, Q.BARON[0], Q.BARON[1], Q.BARON[2], { blink: blinkAt(t, 31), wide: mira && !viva, happy: viva || win(t, S.c9, S.c9 + 2) }, { flip: true, jet: .3 }));
      /* Lina y su paraguas rosa, cerrado: lo levanta por la punta y engancha a Ramiro al vuelo con el mango */
      { const [x, z] = Q.LINA, H = corGanchoRR(tf); vecTP(put_, t, 'lina', { happy: win(tf, K.gancho, K.baja + 1) || viva, wide: (mira && !win(tf, K.gancho, K.baja + 1) && !viva) }, x, z, { flip: false, y: bote(x) }); put_(z - 1.5, () => corParaguasRR(H.gx, H.gy, z - 1.5, H.rot)); }
      /* Tito y Bruno, en el pretil de la fuente */
      Q.NINOS.forEach(([id, x, z], i) => { const canta = (id === 'tito' && win(t, S.sevilla, S.sevillaE)) || (id === 'bruno' && win(t, S.perdio, S.perdioE)), susto = win(tf, K.sale, K.sale + 1.2) ? Math.sin(seg(tf, K.sale + i * .1, K.sale + .5 + i * .1) * PI) * 12 : 0;
        vecTP(put_, t, id, { sad: t < S.venia, wide: mira && !canta && t < S.quieta, happy: canta || viva || win(t, S.quieta, S.misilla) }, x, z, { y: 50 + susto + (canta ? Math.abs(Math.sin(t * 13)) * 7 : 0) + bote(x), flip: false, shadow: false }); });
      /* Fermín: se arrima temblando… y Ramiro lo pisa */
      { const [x0, z0] = Q.FERMIN, [x1, z1] = Q.FLAN, u = sm(seg(t, S.c8 - 1.4, S.c8 + 2.3)) * (1 - sm(seg(t, K.boing + 1.7, K.boing + 4.2))), a = tf - K.boing, sq = a >= 0 && a < 1.2 ? Math.exp(-a * 4) * Math.cos(a * 17) : 0, tie = u > .02 && a < 0 ? Math.sin(t * 38) * 1.6 : 0;
        luchador(put_, 'fermin', { worry: a < 0 || a > 1.6, sweat: u > .02, wide: a < 0 && u > .5, flat: a >= 0 && a < .5, mouthO: a >= .5 && a < 1.6, blink: blinkAt(t, 41) }, lerp(x0, x1, u) + tie, 0, lerp(z0, z1, u), { sy: 1 - .5 * sq, sx: 1 + .35 * sq, h: 60 }); }
      /* Doña Paz y Rosa */
      if (t > S.c10 - .5 && t < K.sienta) { const pf = { blink: blinkAt(t, 9), sad: t < S.sesienta, ...(pazAnda ? andarTP(t, .42) : {}) }; vecTP(put_, t, 'paz', pf, pazX, pazZ, { flip: true, y: pazAnda ? Math.abs(Math.sin(t * 7.5)) * 2 : 0 }); }
      if (t > S.c10 - .5) vecTP(put_, t, 'rosa', { happy: t >= K.sienta + 1 || viva, wide: win(t, S.llega, K.sienta), ...(rosaX > 431 ? andarTP(t, .36) : {}) }, rosaX, 716, { flip: true });
      /* Pipa (pijama: la mantita; la corona de papel) y Severino */
      { const dando = V.mano > .5, pf = { noHat: true, happy: dando || win(t, S.ledoy - .2, S.silla) || t >= S.c12, wide: win(t, S.reloj + 2.2, S.soy + .5) || win(t, S.silla, S.silla + 1.4) || (RY && RY.cuelga && !dando && t < S.sevilla), sad: t < S.reloj };
        const px = PX + 24 * sm(V.mano); vecTP(put_, t, 'pipa', pf, px, PZ_, { flip: false, y: t >= S.c12 + .3 ? bote(PX) : 0, after: () => { const y = t >= S.c12 + .3 ? bote(PX) : 0; corMantaRR('pipa', pf, px, y, PZ_); if (typeof coronaCabezaRR === 'function') coronaCabezaRR('pipa', pf, px, y, PZ_, { ladeada: true }); corBrazoRR(V.mano, V.giro); } });
        const tg = n ? t - S['c' + n] : 9, sf = { card: win(t, S.sietefe - .1, S.sietefeE + .3) || win(t, S.fe - .1, S.relojes + .3), mouthO: tg >= 0 && tg < .3, wide: win(t, S.piensa + 1.1, S.soy + .3) || (RY && RY.cuelga && t < S.c11 + 1.2), happy: win(t, S.torre + 2.6, S.parados - .2) || win(t, S.cuerda, S.faltacorona - .2) || win(t, S.venia, S.silla) || t >= S.c12 };
        vecTP(put_, t, 'severino', sf, SX + (tg >= 0 && tg < .5 ? Math.sin(t * 60) * 1.2 * (1 - tg / .5) : 0), SZ, { flip: false, after: () => { if (win(t, S.piensa + .2, S.soy)) signoTP('severino', sf, SX, 0, SZ, t < S.piensa + 1.1 ? '?' : '!', .95); } }); }
      /* la silla (con el Rey encima mientras no salte, y con Doña Paz al final) */
      G = corSillaDibRR(t, put_, C, reyF, { talk: hablaTP('paz', t), blink: blinkAt(t, 9), happy: t >= S.sesienta + 1.9 });
      if (C.clavada && G && G.casco) put_(1789, () => corGrietasRR(G.casco[0], G.casco[2], 1)); else if (tf >= K.crac && tf < S.relojes) put_(1789, () => corGrietasRR(250, 632, .4));
      /* los tres cojines, que salen volando con el salto del Rey */
      if (tf >= K.salto) Q.COJINES.forEach(([x1, z1], i) => { const u = seg(tf, K.salto + i * .05, K.salto + .55 + i * .07), x = lerp(FX, x1, u), z = lerp(FZ, z1, u), y = lerp(52 + i * 8, 0, u * u) + Math.sin(u * PI) * (30 + i * 12); put_(z - 1, () => { if (typeof cojinesRR === 'function') cojinesRR(x, y, z, 1, 1); else { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(200,50,62)'; ctx.fillRect(p[0] - 11 * s, p[1] - 8 * s, 22 * s, 8 * s); } }); });
      /* el Rey fuera de la silla: el salto (con su estela), agarrado a la corona, en el suelo */
      if (RY) { const id = ELENCO.rey ? 'rey' : 'teo'; luchador(put_, id, reyF, RY.x, RY.y, RY.z, { rot: RY.rot, flip: RY.flip, k: ELENCO.rey ? 1 : .16, noMark: true, shadow: !!RY.suelo, after: () => { posMark('rey', RY.x, RY.y, RY.z, 15);
          if (RY.vuela) { const p = PJ(RY.x, -(RY.y + 8), RY.z), s = PS(RY.z); LGT(p[0], p[1], 46 * s, '255,220,140', .5); for (let i = 1; i < 9; i++) { const q = corReyRR(tf - i * .055); if (!q || !q.vuela) break; const d = PJ(q.x, -(q.y + 8), q.z); ctx.fillStyle = `rgba(255,226,150,${.8 - i * .09})`; ctx.fillRect(d[0] - 1.6 * s, d[1] - 1.6 * s, 3.2 * s, 3.2 * s); } } } }); }
      /* Ramiro, empapado */
      { const f = { p: R.p, coat: 1, hat: true, eye: R.eye, beak: R.beak || hablaTP('ramiro', t), wet: true, ph: Math.floor(t * 6) };
        luchador(put_, 'ramiroKF', f, R.x, R.y, R.z, { sx: R.sx, sy: R.sy, rot: R.rot, flip: R.flip, noMark: true, shadow: R.y < 220 && !R.sentado, after: () => { posMark('ramiro', R.x, R.y, R.z, 46); if (!R.rot) empapadoPQ('ramiroKF', f, R.x, R.y, R.z, t, { flip: R.flip });
          if (R.mareo) corEstrellasRR(t, R.x + 24, 30, R.z - 2, 3, 16); } }); }
      /* el chorro del Conde, del caño a los pies de Ramiro */
      if (typeof chorroCB === 'function' && win(t, K.chorro, K.chorro + 2.2)) put_(R.z + 2, () => chorroCB(t, K.chorro, Q.CANO, R.cohete ? [R.x - 4, Math.max(4, R.y - 2), R.z] : t < K.chorro + .3 ? [200, 4, Q.ZR] : [150, 516, 652], { dur: .3, fin: 1.22, w: 17, arc: 60 }));
    }, fx: () => {
      /* el polvo de los cascos: galopes, derrapes, pisotones, el arrastre */
      const estela = (a, b, paso, k = 1, dx = 0) => { for (let i = Math.max(0, Math.floor((tf - a - .7) / paso)); a + i * paso <= Math.min(tf, b); i++) { const t0 = a + i * paso, c = corSillaRR(t0); if (c.z - CAM.z > 60) corPolvoRR(tf, t0, c.x + dx + (hsh(i, 3) - .5) * 30, c.z - 10, k); } };
      estela(K.sale + 1.12, K.paf, .11, 1.1); estela(K.paf, K.paf + .6, .09, 1.2, -24); estela(K.carga, K.carga + 1.3, .09, 1.2); estela(K.gira + .5, COR_GIRO.fin, .16, .9); estela(K.agarra, K.para, .09, 1.2, 40); estela(K.para, K.salto, .22, .8, 20);
      for (const t0 of [K.sale + 1, K.sale + 1.04, K.cloc, K.crac, K.carga - .65 + .256, K.carga - .65 + .576, S.lineasE + 1.47, S.lineasE + 1.87, K.kapow, K.dobla + .1, K.dobla + .4]) { const c = corSillaRR(t0); corPolvoRR(tf, t0, c.x + c.dir * 30, c.z - 12, 1.5); }
      /* líneas de velocidad y el remolino de la gabardina */
      if (typeof lineasVelCB === 'function') { if (R.lineas) lineasVelCB(tf, R.x, R.y, R.z, R.flip ? 1 : -1, R.lineas * .8); if (win(tf, K.sale + .5, K.paf) || win(tf, K.carga, K.carga + .8)) lineasVelCB(tf, C.x, 40, C.z, C.dir < 0 ? 1 : -1, .7); }
      if (R.rem && typeof remolinoCB === 'function') remolinoCB(tf, R.x, R.y - 20, R.z, R.rem * .8);
      if (R.picado) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = PJ(R.x + 30 + i * 9 + hsh(i, 1) * 20, -(R.y + 50 + i * 14), R.z), b = PJ(R.x + 70 + i * 12 + hsh(i, 2) * 30, -(R.y + 150 + i * 26), R.z); ctx.strokeStyle = `rgba(240,248,255,${.6 - i * .06})`; ctx.lineWidth = Math.max(1, (3 + hsh(i, 4) * 3) * PS(R.z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
      /* la silla mareada */
      if (C.mareo && G && G.copete && tf < COR_GIRO.fin + 1.7) corEstrellasRR(t, G.copete[0], G.copete[1] + 16, G.copete[2] - 2, 4, 30);
    } });
  /* --- por encima del velo de la noche: lo que brilla --- */
  /* lo que deja cada golpe */
  for (const I of IMP_RR) { const a = tf - I.t; if (a < 0 || a > .8 || I.z - CAM.z < 40) continue; if (I.ono) ono(I.ono, tf, I.t, I.x, I.y + 60, I.z, I.col); chispaGolpe(tf, I.t, I.x, I.y, I.z, I.by === 's' ? '255,200,170' : '255,255,230'); if (I.ono === '¡PSSSH!' || I.ono === '¡BOING!') salpica(tf, I.t, I.x, I.y, I.z, .9); }
  if (ZS - CAM.z > 40) { ono('¡OLÉ!', tf, K.ole - .05, 200, 130, ZS, '#ffd84a', .9); K.hops.forEach((h, i) => ono(String(i + 1), tf, h + .06, Math.max(160, corSillaRR(h).x + 104), 52, ZS, '#ffffff', .42)); }
  /* los ¡TING!: en la corona de Severino; desde la tercera, también por la megafonía; desde la sexta, en las casas; desde la novena, la sirena */
  if (n && t - S['c' + n] < 1.2) { const c = S['c' + n], k = n === 12 ? 12 : Math.min(n, 9); corTingRR(t, c, SX, corSevYRR() - 5, SZ - 2, k);
    if (n >= 3 && n < 12) for (const [x, y, z, lado] of Q.ALTAVOCES) corTingRR(t, c + .04, x + lado * 22, y, z, Math.max(2, k - 3));
    if (n >= 6 && n < 12) for (const [x, y] of [[-600, 520], [600, 520], [0, 980], [-1500, 700], [1500, 700]]) corTingRR(t, c + .08, x, y, 1790, k - 2);
    if (n >= 9 && n < 12) corTingRR(t, c, Q.CAP[0] + 16, 50, Q.CAP[1] - 2, k); }
  if (win(t, S.c9 + .95, S.c9 + 2.1)) corTingRR(t, S.c9 + .97, Q.CAP[0] + 16, 50, Q.CAP[1] - 2, 9);
  /* los teléfonos de todas las casas (campanada seis) */
  if (win(t, S.lineas + .9, S.lineasE + .3)) [[-640, 560, 0], [1500, 760, .6], [-1700, 640, 1.2], [620, 900, 1.8]].forEach(([x, y, d]) => { if (1790 - CAM.z > 40) ono('¡RIIING!', t, S.lineas + .9 + d, x, y, 1790, '#ffe9a0', .8); });
  corDoceRR(t);
  /* --- insertos y pantalla --- */
  corCuadroRR(tf, win(t, RAL_RR[0], RAL_RR[2]) ? .4 : 1); if (typeof ralentiPantallaCB === 'function') ralentiPantallaCB(t, [RAL_RR[0], RAL_RR[2] + .1]);
  if (win(t, RAL_RR[2], RAL_RR[2] + 1.1)) bigWord('¡KAPOW!', t, RAL_RR[2], RAL_RR[2] + 1.1, '#ffd84a', { y: .24, size: 46, dx: -.08 });
  if (INS) { /* la corona de Severino: el destello de «la llevo puesta»; a pantalla completa en las vueltas 2, 3, 9 y 12; en un recuadro mientras sigue la pelea */
    const dest = pulsoTP(t, S.senala + .05, S.ledoy - .14, .18, .16); if (dest > 0) insertoCoronaRR(t, dest, { full: true, giro: 0, mano: 0 });
    for (const [i, a, b] of [[2, K.cloc + .58, S.c2 - .1], [3, S.c3 - 1.12, S.c3 - .04], [9, K.plof + .22, S.c9 - .04], [12, S.c12 - .95, S.c12 - .02]]) { const k = pulsoTP(t, a, b, .1, .08); if (k > 0) insertoCoronaRR(t, k, { full: true, giro: V.giro, mano: clamp((t - a) / .25) }); }
    for (const i of [8]) { const c = S['c' + i], k = pulsoTP(t, c - 1.25, c - .06, .25, .12); if (k > 0) insertoCoronaRR(t, k, { x: .81, y: .6, w: 400, giro: V.giro, mano: V.n === i ? V.mano : 0 }); } }
  corClavijaRR(t, pulsoTP(t, S.lineas - .05, S.lineasE + .2, .3, .25));
  postFx(t, { tone: [lerp(210, 255, doce), lerp(214, 236, doce), lerp(244, 200, doce)], vig: .6 - .25 * doce });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .9)); fadeTo('#000', seg(t, S.END - .5, S.END));
  /* durante la pelea el reloj de las campanadas va arriba a la derecha: la caja de diálogo, abajo */
  if (t >= S.cuidado - .4 && t < S.relojes + .7) for (const k in POS) if (POS[k] > H * .49) POS[k] = H * .49; }
/* =====================================================================
   EL HUD DE LA PELEA · las bandas ¡CUIDADO! JEFE · LA CUARTA SILLA y el reloj de las campanadas (solo dentro de RRCOR, de `cuidado` a `relojes`)
   ===================================================================== */
function hudRR(t) { const S = RRCOR; if (t < S.cuidado || t >= S.relojes + .6) return;
  if (t < S.cuidado + 2.1) { if (typeof cuidadoJefeCB === 'function') cuidadoJefeCB(t, S.cuidado); corTituloRR(t, S.cuidado); }
  const a = seg(t, S.cuidado + 1.7, S.cuidado + 2.2) * (1 - seg(t, S.relojes, S.relojes + .6)); if (a <= .01) return;
  const n = corCuentaRR(t), golpe = n ? clamp(1 - (t - S['c' + n]) / (n === 12 ? 1.4 : .7)) : 0, r = H * .07;
  if (typeof relojHudRR === 'function') { relojHudRR(t, n, { a, x: W, y: H * .19, r, golpe }); return; }
  /* provisional: doce marcas y la cuenta */
  const px = Math.max(2, Math.round(H / 260)), s = `CAMPANADAS ${n}/12`, w = s.length * 6 * px, x0 = Math.round(W - w - px * 8), y0 = Math.round(H * .06); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  pxText(ctx, s, x0 + px, y0 + px, px, '#000'); pxText(ctx, s, x0, y0, px, golpe > .4 ? '#fff3b0' : '#ffd84a'); for (let i = 0; i < 12; i++) { ctx.fillStyle = '#000'; ctx.fillRect(x0 + i * w / 12 - 1, y0 + 13 * px - 1, w / 12 - 2, 5 * px + 2); ctx.fillStyle = i < n ? 'rgb(255,206,80)' : 'rgb(90,84,76)'; ctx.fillRect(x0 + i * w / 12, y0 + 13 * px, w / 12 - 4, 5 * px); }
  ctx.restore(); T0(); }
