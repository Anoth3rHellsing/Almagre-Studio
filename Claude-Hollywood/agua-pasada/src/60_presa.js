/* =====================================================================
   AGUA PASADA v4 · ACTO VI · LA PRESA (00:00) · el beat 'em up
   840  el Grifo gira la llave hacia ABRIR; los desagües echan agua al valle.
   FASE 1 · LAS GOTAS (846–902) · «ROUND 1». Saltan el pretil por oleadas, rodean a Ramiro y le atacan (amago con «!» y embestida).
        Ramiro: puñetazo con carrerilla, combo de tres con gancho que la lanza al aire, coz hacia atrás, salto que hace chocar a dos
        (se funden en un Gotón que lo tumba), patada voladora que revienta el Gotón, giro de gabardina contra el corro, agarre y
        lanzamiento en bolera (¡STRIKE!). Dúplex fotocopia a Ramiro y las Copias pelean a su lado; la tercera oleada lo derriba y el
        Barón barre con aire caliente (¡PFFF!); Témpano congela las últimas (¡CRIC!) y Ramiro patea un cubito al vacío.
   FASE 2 · EL GRAN GRIFO (902–934) · «¡CUIDADO! JEFE» (v4). El Grifo avanza a saltitos. El chorro barre: Ramiro lo salta, se desliza
        por debajo y a la tercera le pilla; sube a la manivela y el Grifo la gira como una hélice hasta lanzarlo (¡ZUUUM!); combo de tres,
        patada y puñetazos en el aire y gancho a cámara lenta (¡KAPOW!) que le deja abolladuras y vapor; el pisotón con cascotes y dos
        ondas; la bala devuelta (¡TOMA!); la parada del latigazo del caño con chispas (¡CLANG!) y el empuje contra el chorro a tope,
        que lo saca por el pretil. Sin barras de vida.
   Desde 934, como en v2: colgado del pretil, la compuerta, CONTINUE?, INSERT COIN, todos, la rueda.
   Cada golpe fuerte congela la acción un instante (hit-stop), empuja la cámara y deja su onomatopeya; los más fuertes, un cuadro de
   impacto con líneas de foco. Todo se calcula con el tiempo: las tablas de abajo son la coreografía.
   Escenario: drawCorona (24_presa.js). El paseo va de x −2450 a 2450, los luchadores en z 420…620.
   ===================================================================== */
const PZ2 = { Z: 520 };
const lerpK = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, xa] = K[i], [b, xb] = K[i + 1]; if (t < b) return lerp(xa, xb, sm((t - a) / (b - a))); } return K[K.length - 1][1]; };
/* ---------- Ramiro: el recorrido (los empujones de los golpes ya van dentro) ---------- */
const RAM_K = [[846, -2300], [849.5, -1900], [851.25, -1900], [851.6, -1650], [854.45, -1650], [854.75, -1560], [858.45, -1560], [858.8, -1760], [860.3, -1760], [860.9, -1500],
  [865.6, -1500], [865.9, -1640], [867.4, -1640], [868.3, -1450], [871.4, -1450], [873.6, -1150], [877.65, -1150], [878.0, -900], [883.0, -900], [883.25, -990], [884.2, -990],
  [884.45, -900], [884.6, -900], [884.85, -960], [888.8, -960], [892, -500], [895.4, -420], [895.9, -380], [902, -300],
  /* fase 2 (v4): desliza bajo el chorro, sube a la manivela (lo lleva el Grifo, ver ramPos), combo aéreo, el pisotón, las balas, la parada y el empuje */
  [902.01, -520], [910.9, -520], [911.35, -380], [912.6, -380], [912.95, -620], [913.6, -620], [914.1, -560], [915.2, -560], [915.7, -300], [917.8, -300], [918.3, -420], [918.45, -420],
  [919.0, -20], [920.15, -20], [920.6, 10], [921.5, 30], [922.0, 0], [922.6, -60], [923.6, -300], [925.0, -300], [925.15, -380], [928.9, -380], [929.3, -330], [929.6, -420], [932.6, -470]];
/* la altura de Ramiro en el combo aéreo (patada en salto, dos golpes en el aire y el gancho que lo sube aún más) */
const RAM_YK = [[920.0, 0], [920.3, 150], [920.6, 175], [920.9, 185], [921.4, 180], [921.75, 300], [922.05, 280], [922.35, 0]];
const RAM_X = t => lerpK(RAM_K, t);
/* sus movimientos: [cuándo golpea, qué, hacia dónde, duración] */
const MOV = [[850.2, 'ready', 1, 1.2], [851.6, 'dash', 1], [852.6, 'jab', 1], [852.9, 'jab', 1], [853.3, 'upper', 1], [854.45, 'hurt', 1], [855.0, 'back', -1],
  [856.45, 'jump', 1], [858.45, 'down', -1, 1.45], [860.9, 'fly', 1], [863.9, 'spin', 1], [865.6, 'hurt', -1], [868.6, 'grab', 1, 1], [869.6, 'throw', 1],
  [874.0, 'jab', 1], [874.3, 'jab', 1], [874.7, 'upper', 1], [878.0, 'dash', 1], [883.0, 'hurt', -1], [884.2, 'hurt', 1], [884.6, 'down', -1, 3.9], [895.9, 'kick', 1], [896.6, 'win', 1, 3],
  /* fase 2 (v4) */ [907.8, 'ready', 1, 1.0], [909.8, 'jump', 1], [911.1, 'slide', 1], [912.6, 'hurt', -1], [913.85, 'roll', 1], [914.6, 'jump', 1], [915.45, 'dash', 1],
  [916.15, 'jump', 1], [917.8, 'thrown', -1], [916.4, 'ride', 1, 1.4], [918.45, 'roll', -1], [918.8, 'dash', 1], [919.05, 'jab', 1], [919.4, 'jab', 1], [919.75, 'kick', 1],
  [920.2, 'airkick', 1], [920.6, 'airjab', 1], [920.9, 'airjab', 1], [921.5, 'upper', 1], [922.2, 'land', 1],
  [924.65, 'jump', 1], [925.1, 'hurt', -1], [925.5, 'flip', -1], [926.6, 'roll', 1], [927.6, 'jump', 1], [928.6, 'jab', 1], [929.3, 'block', 1], [929.9, 'push', 1, 2.6]];
const MOV_W = { ready: [0, 1], dash: [.35, .2], jab: [.1, .14], upper: [.12, .35], back: [.12, .3], jump: [.4, .4], hurt: [0, .55], down: [0, 0], fly: [.5, .3], spin: [.35, .35], grab: [0, 0], throw: [.1, .3], kick: [.15, .3], roll: [.25, .25], win: [0, 0], slide: [.2, .45], thrown: [0, .55], ride: [0, 0], airkick: [.12, .25], airjab: [.06, .2], land: [0, .3], flip: [0, .55], block: [.1, .4], push: [0, 0] };
function ramMov(t) { let m = null; for (const M of MOV) { const [h, ty, , d] = M, [pre, post] = MOV_W[ty], a = h - pre, b = h + (ty === 'down' ? d + .5 : ty === 'grab' || ty === 'win' || ty === 'ready' || ty === 'ride' || ty === 'push' ? d : post); if (t >= a && t < b) m = M; } return m; }
/* la pose de Ramiro en t: cara, altura, giro, volteo, escala, transparencia (parpadea al recibir) */
function ramPose(t) { const P = { f: {}, y: 0, rot: 0, flip: false, sx: 1, sy: 1, a: 1 }, m = ramMov(t); if (!m) return P; const [h, ty, dir, d] = m, u = t - h;
  if (ty === 'ready') { P.f = { angry: true, quack: u > .5 && u < .8 }; P.y = Math.abs(Math.sin(u * 9)) * 10 * (1 - u); }
  else if (ty === 'dash') { P.f = { chop: u > -.12, angry: true }; P.sx = 1.15; P.sy = .9; P.rot = dir * .12; }
  else if (ty === 'jab') P.f = { chop: true, angry: true };
  else if (ty === 'upper') { P.f = { kick: true, angry: true }; P.y = 80 * Math.sin(clamp((u + .12) / .47) * PI); P.rot = -dir * .35; }
  else if (ty === 'back' || ty === 'kick') { P.f = { kick: true, angry: true }; P.flip = dir < 0; P.rot = -dir * .15; }
  else if (ty === 'jump') { P.f = { wide: true, angry: true }; P.y = 160 * Math.sin(clamp((u + .4) / .8) * PI); }
  else if (ty === 'hurt') { P.f = { wide: true, quack: u < .3 }; P.rot = dir * .45 * Math.exp(-u * 5); P.a = Math.floor(t * 22) % 2 ? .35 : 1; P.y = 40 * Math.sin(clamp(u / .3) * PI); }
  else if (ty === 'down') { const lie = clamp(u / .15), up = clamp((u - d) / .5); P.f = { wide: u < d * .5, blink: u > .3 && u < d, quack: u < .25 }; P.rot = dir * PI / 2 * lie * (1 - sm(up)); P.y = 30 * Math.sin(clamp(u / .3) * PI) + 50 * Math.sin(up * PI); P.a = u < .5 && Math.floor(t * 22) % 2 ? .35 : 1; }
  else if (ty === 'fly') { P.f = { kick: true, angry: true }; P.y = 180 * Math.sin(clamp((u + .5) / .7) * PI); P.rot = -dir * .3; P.sx = 1.1; }
  else if (ty === 'spin') { P.f = { chop: true, angry: true }; P.rot = dir * clamp((u + .35) / .7) * TAU; P.y = 30 * Math.sin(clamp((u + .35) / .7) * PI); }
  else if (ty === 'grab') { P.f = { wide: true, angry: true }; P.sy = 1 - .08 * Math.sin(Math.min(1, u * 4) * PI / 2); }
  else if (ty === 'throw') { P.f = { chop: true, angry: true }; P.rot = dir * .25 * Math.exp(-Math.max(0, u) * 6); }
  else if (ty === 'roll') { P.f = { blink: true }; P.rot = dir * clamp((u + .25) / .5) * TAU; P.sy = .8; }
  else if (ty === 'slide') { P.f = { angry: true, chop: u > -.1 }; P.sy = .66; P.sx = 1.25; P.rot = dir * .2; }
  else if (ty === 'thrown') { P.f = { wide: true, quack: u < .3 }; P.rot = -dir * u * 14; }
  else if (ty === 'ride') { P.f = { wide: Math.floor(u * 4) % 2 === 0, quack: Math.floor(u * 6) % 3 === 0 }; P.rot = u * 13; }
  else if (ty === 'airkick') { P.f = { kick: true, angry: true }; P.rot = -dir * .35; P.sx = 1.12; }
  else if (ty === 'airjab') { P.f = { chop: true, angry: true }; P.rot = -dir * .12; }
  else if (ty === 'land') { P.f = { angry: true }; P.sy = 1 - .3 * Math.exp(-u * 10); P.sx = 1 + .2 * Math.exp(-u * 10); }
  else if (ty === 'flip') { P.f = { wide: true }; P.rot = dir * clamp(u / .5) * TAU; P.y = 110 * Math.sin(clamp(u / .5) * PI); }
  else if (ty === 'block') { P.f = { chop: true, angry: true, wide: u > 0 && u < .2 }; P.sx = .9; P.rot = -dir * .1 * Math.exp(-Math.max(0, u) * 6); }
  else if (ty === 'push') { P.f = { angry: true, ...waddle(t * 2.2) }; P.rot = dir * .22 + Math.sin(t * 30) * .03; P.sx = 1.05; }
  else if (ty === 'win') { P.f = { quack: Math.floor(u * 3) % 2 === 0 }; P.y = Math.abs(Math.sin(u * 5)) * 30 * (1 - clamp(u / d)); }
  return P; }
/* ---------- las Gotas: [nace, x en el pretil, lado (−1 a la izquierda de Ramiro · 1 a la derecha), distancia, z, tamaño] ---------- */
const GT = [[846.6, -1500, 1, 150, 520, 1], [847.2, -1300, 1, 240, 470, 1], [847.8, -2100, -1, 190, 560, 1], [848.4, -1900, -1, 280, 600, 1],
  [849.0, -1200, 1, 300, 450, 1], [849.6, -1000, 1, 360, 590, 1], [850.2, -2000, -1, 330, 460, 1], [850.8, -1400, 1, 460, 540, 1],
  [861.0, -1800, -1, 220, 600, 1], [861.3, -1300, 1, 250, 440, 1], [861.6, -1700, -1, 150, 480, 1],
  /* oleada 2 */ [864.4, -1300, 1, 210, 500, 1], [864.8, -1900, -1, 230, 560, 1], [865.2, -1200, 1, 170, 520, 1], [865.6, -1000, 1, 300, 520, 1],
  [866.0, -900, 1, 420, 520, 1], [866.4, -800, 1, 540, 520, 1], [866.8, -1700, -1, 270, 600, 1], [867.2, -600, 1, 420, 460, 1],
  [872.0, -900, 1, 260, 520, 1], [872.4, -1500, -1, 240, 470, 1], [872.8, -700, 1, 380, 600, 1], [875.0, -600, 1, 300, 520, 1],
  /* oleada 3 */ [879.4, -700, 1, 200, 520, 1], [879.8, -1200, -1, 220, 500, 1], [880.2, -600, 1, 160, 540, 1], [880.6, -1300, -1, 300, 590, 1],
  [881.0, -500, 1, 330, 460, 1], [881.4, -1400, -1, 420, 450, 1], [881.8, -700, 1, 450, 600, 1], [882.2, -1100, -1, 160, 600, 1], [882.6, -800, 1, 260, 440, 1],
  /* las que congela Témpano */ [890.8, -200, 1, 170, 520, .95], [891.2, -100, 1, 330, 470, .9], [891.6, 0, 1, 430, 580, .95], [892.0, 100, 1, 520, 500, .9]]
  .map(([ts, sx, side, gap, z, k], i) => ({ i, ts, sx, side, gap, z, k, hits: [], atk: [], eng: [] }));
/* el Gotón: nace cuando chocan la 3 y la 4 */
const GG = { i: 99, ts: 856.45, sx: 0, side: 1, gap: 230, z: 520, k: 1.8, hits: [], atk: [], eng: [], big: true };
/* lo que le pasa a cada una: golpes que no la matan, ataques suyos y cómo acaba */
{ const G = GT, die = (i, t, kind, dir, o = {}) => Object.assign(G[i], { die: t, kind, dir, ...o });
  G[1].hits = [852.6, 852.9]; G[19].hits = [874.0, 874.3];
  G[2].atk = [[854.45, 'hurt']]; G[3].atk = [[856.45, 'merge']]; G[4].atk = [[856.45, 'merge']]; G[11].atk = [[865.6, 'hurt']]; G[23].atk = [[883.0, 'hurt']]; G[24].atk = [[884.2, 'hurt']]; G[25].atk = [[884.6, 'down']];
  GG.atk = [[858.45, 'down']];
  die(0, 851.6, 'fly', 1, { pw: 2, ono: '¡POW!' }); die(1, 853.3, 'launch', 1, { pw: 2, ono: '¡ZAS!' }); die(2, 855.0, 'fly', -1, { pw: 2, ono: '¡PUM!' }); die(3, 856.45, 'merge', 1); die(4, 856.45, 'merge', -1);
  for (const i of [5, 6, 7, 8, 9, 10]) die(i, 863.9, 'fly', G[i].side, { pw: 1.5, eg: 125 });
  die(11, 869.5, 'fly', 1, { by: 'c' }); die(12, 868.0, 'fly', -1, { by: 'c' }); die(13, 869.6, 'thrown', 1);
  [[14, 300], [15, 420], [16, 540]].forEach(([i, g]) => die(i, 869.6 + (g - 60) / 1500, 'fly', 1, { pw: 2, eg: g, ono: i === 16 ? '¡STRIKE!' : '' }));
  die(17, 871.0, 'fly', -1, { by: 'c' }); die(18, 872.5, 'fly', 1, { by: 'c' }); die(19, 874.7, 'launch', 1, { pw: 2, ono: '¡ZAS!' }); die(20, 876.0, 'fly', -1, { by: 'c' }); die(21, 876.6, 'fly', 1, { by: 'c' });
  die(22, 878.0, 'fly', 1, { pw: 2, ono: '¡POW!' }); die(27, 882.0, 'fly', 1, { by: 'c' });
  for (const i of [32, 33, 34, 35]) die(i, 893.4 + (i - 32) * .5, 'freeze', 1); G[32].kick = 895.9;
  GG.die = 860.9; GG.kind = 'burst'; GG.dir = 1; GG.pw = 3; GG.ono = '¡SPLASH!'; GG.eg = 130;
  /* dónde se planta cada una para cada golpe de Ramiro o embestida suya (las de las Copias no se acercan a él) */
  for (const g of G.concat([GG])) { const melee = []; for (const h of g.hits) melee.push(h); for (const [ta] of g.atk) melee.push(ta); if (g.die && g.by !== 'c' && ['fly', 'launch', 'burst', 'thrown'].includes(g.kind)) melee.push(g.die);
    g.eng = melee.map(h => ({ t: h, P: RAM_X(h) + g.side * (g.eg ?? (g.atk.some(a => a[0] === h) ? 120 : 72)) })); } }
const BARON_X = t => lerp(-2400, 1200, seg(t, 886, 892));
function gotaForm(g, t) { let x = RAM_X(t - .5) + g.side * g.gap + Math.sin(t * 1.3 + g.i) * 22, w = 0;
  for (const e of g.eng) { const k = sm(clamp((t - (e.t - 1.0)) / .65)) * (1 - sm(clamp((t - (e.t + .35)) / .6))); if (k > 0) { x = lerp(x, e.P, k); w = Math.max(w, k); } }
  return { x, z: lerp(g.z, PZ2.Z + g.side * 14, w) }; }
/* las de la tercera oleada se evaporan cuando las alcanza el aire del Barón */
for (const g of GT) if (!g.die) { for (let t = 886; t < 892.2; t += .02) if (t > g.ts + .6 && BARON_X(t) >= gotaForm(g, t).x) { g.die = t; g.kind = 'evap'; g.dir = 1; break; } }
/* la Gota en t: null si no está; si no, dónde está, qué cara pone y cómo se deforma */
function gotaEn(g, t) { if (t < g.ts) return null; const S = { x: 0, y: 0, z: g.z, sx: 1, sy: 1, rot: 0, f: { angry: true, ph: Math.floor(t * 6 + g.i) % 2 }, k: g.k, warn: false };
  if (g.die !== undefined && t >= g.die && g.kind !== 'freeze') { const a = t - g.die, p = gotaEn({ ...g, die: undefined, kind: undefined }, g.die - .001); if (!p) return null; S.z = p.z; S.f = { hit: true };
    if (g.kind === 'fly') { const u = a / .9; if (u >= 1) return null; S.x = p.x + g.dir * 1100 * u; S.y = p.y + 280 * Math.sin(u * PI) - 200 * u * u; S.z = lerp(p.z, PR.CZ + 420, u); S.rot = g.dir * u * 12; return S; }
    if (g.kind === 'launch') { const u = a / .5; if (u >= 1) return null; S.x = p.x + g.dir * 60 * u; S.y = 380 * Math.sin(u * PI / 2); S.rot = g.dir * u * 6; S.sx = 1.2; S.sy = .85; return S; }
    if (g.kind === 'thrown') { const hold = MOV.find(m => m[1] === 'grab'), tg = hold[0]; S.f = { hit: true, wide: true };
      if (t < g.die) return null; const u = t - g.die; if (u > 1) return null; S.x = RAM_X(g.die) + 60 + u * 1500; S.y = 70 - 30 * u; S.z = PZ2.Z; S.rot = u * 20; return S; }
    return null; }
  if (g.kind === 'thrown') { const hold = MOV.find(m => m[1] === 'grab'), tg = hold[0]; if (t >= tg) { const u = clamp((t - tg) / .25); S.x = RAM_X(t) + lerp(72, 6, u); S.y = 120 * sm(u) + Math.sin(t * 20) * 4; S.z = PZ2.Z - 2; S.f = { hit: true, wide: true }; S.sx = 1 + .1 * Math.sin(t * 17); return S; } }
  const born = g.big ? clamp((t - g.ts) / .8) : 1;
  if (t < g.ts + .6 && !g.big) { const u = (t - g.ts) / .6, L = gotaForm(g, g.ts + .6); S.x = lerp(g.sx, L.x, u); S.z = lerp(PR.CZ + 20, L.z, u); S.y = Math.sin(u * PI) * 150 + (1 - u) * 110; return S; }
  const F = gotaForm(g, t); S.x = F.x; S.z = F.z; S.y = Math.abs(Math.sin(t * 5 + g.i)) * 8;
  if (g.big) { S.k = lerp(1.0, g.k, sm(born)); S.y += (1 - sm(clamp((t - g.ts) / .4))) * 140; }
  /* congelada: cubito; pateada: vuela por encima del pretil */
  if (g.kind === 'freeze' && t >= g.die) { S.ice = true; if (g.kick && t >= g.kick) { const u = clamp((t - g.kick) / 1.2); if (u >= 1) return null; const p = gotaForm(g, g.die); S.x = p.x + u * 300; S.z = lerp(p.z, PR.CZ + 300, u); S.y = Math.sin(u * PI) * 260 - u * u * 600; S.rot = u * 8; } else { const p = gotaForm(g, g.die); S.x = p.x; S.z = p.z; S.y = 0; } return S; }
  /* golpes que encaja sin romperse */ for (const h of g.hits) if (t >= h && t < h + .3) { const u = (t - h) / .3; S.x += g.side * 40 * Math.sin(u * PI); S.sx = 1.3; S.sy = .7; S.f = { hit: true }; }
  /* sus embestidas: amago (se encoge, «!»), carga estirada y vuelta a su sitio */
  for (const [ta, ty] of g.atk) { const P = gotaForm(g, ta - .5).x, R = RAM_X(ta) + (ty === 'merge' ? 0 : g.side * 30);
    if (t >= ta - .5 && t < ta - .18) { const u = (t - (ta - .5)) / .32; S.x = P + g.side * 35 * sm(u); S.sx = 1.15; S.sy = .75; S.warn = true; S.f = { angry: true, wide: true }; }
    else if (t >= ta - .18 && t < ta) { const u = (t - (ta - .18)) / .18; S.x = lerp(P + g.side * 35, R, sm(u)); S.sx = 1.45; S.sy = .82; S.y = 30 * Math.sin(u * PI); S.f = { angry: true, talk: true }; }
    else if (t >= ta && t < ta + .5 && ty !== 'merge') { const u = (t - ta) / .5; S.x = lerp(R, gotaForm(g, ta + .5).x, sm(u)); S.f = { angry: true, talk: true }; } }
  return S; }
const GOTAS_ALL = GT.concat([GG]);
/* ---------- las Copias de Dúplex: [entran, [[golpe, gota]…]]; corren a donde estará su gota ---------- */
const COP = [[866.6, [[868.0, 12], [876.0, 20]]], [867.0, [[869.5, 11], [876.6, 21]]], [867.4, [[871.0, 17]]], [867.8, [[872.5, 18]]], [868.2, [[882.0, 27]]]].map(([ts, hits], i) => {
  const K = [[ts, -2100, PZ2.Z + 60 - i * 26]]; for (const [h, gi] of hits) { const g = GT[gi], p = gotaForm(g, h); K.push([h - .45, p.x - g.side * 70, p.z + 4], [h + .35, p.x - g.side * 70, p.z + 4]); } return { i, ts, hits, K }; });
const copiaEn = (c, t) => { if (t < c.ts) return null; const K = c.K; let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; if (i >= K.length - 1) return { x: K[i][1], z: K[i][2] }; const u = sm((t - K[i][0]) / (K[i + 1][0] - K[i][0])); return { x: lerp(K[i][1], K[i + 1][1], u), z: lerp(K[i][2], K[i + 1][2], u), run: true }; };
/* ---------- el Grifo ---------- */
const GRIFO_K = [[840, 200], [902, 300], [904.0, 300], [904.6, 250], [905.4, 200], [906.2, 160], [915.8, 160], [916.4, 40], [917.2, -40], [917.8, 40], [918.6, 120], [921.5, 120], [921.85, 250],
  [922.6, 260], [923.4, 260], [924.4, 60], [928.78, 60], [928.95, 110], [929.0, 110], [929.3, -10], [929.6, 20], [931, -40], [970.6, -40], [972.4, 620], [1010, 620]];
/* v4 · lo que hace el cuerpo del Grifo: avanza a saltitos, se hincha, gira la manivela como una hélice, retrocede al encajar, latigazo con el caño */
const GPOSE = [[904.0, 906.2, 'hop'], [907.6, 909.0, 'puff'], [916.0, 918.6, 'spin'], [921.5, 922.6, 'recoil'], [928.78, 929.0, 'recoil'], [929.0, 929.6, 'whip']];
function grifoPose(t) { const P = { rot: 0, sx: 1, sy: 1, y: 0, turn: null, spin: false }; for (const [a, b, ty] of GPOSE) { if (t < a || t >= b) continue; const u = t - a;
    if (ty === 'hop') { const ph = (u / .73) % 1; P.y = 40 * Math.sin(ph * PI); P.sy = 1 - .14 * Math.max(0, 1 - ph * 5); P.sx = 1 + .1 * Math.max(0, 1 - ph * 5); }
    else if (ty === 'puff') { P.sx = 1 + .08 * Math.sin(clamp(u / (b - a)) * PI); P.sy = 1 - .04 * Math.sin(clamp(u / (b - a)) * PI); }
    else if (ty === 'spin') { P.rot = Math.sin(u * 18) * .28; P.turn = Math.floor(t * 18) % 4; P.spin = true; P.y = 16 * Math.abs(Math.sin(u * 9)); }
    else if (ty === 'recoil') { const k = Math.sin(clamp(u / Math.min(.6, b - a)) * PI); P.rot = .34 * k; P.sx = 1 + .1 * k; P.sy = 1 - .1 * k; }
    else if (ty === 'whip') { const k = Math.sin(clamp(u / (b - a)) * PI); P.rot = -.5 * k; P.sx = 1 + .08 * k; } }
  return P; }
/* las abolladuras que le van quedando: [cuándo, x (desde su eje, hacia la espalda +), altura, tamaño] */
const ABOLL = [[921.5, -22, 172, 1], [928.78, 20, 140, .85], [956.0, -4, 212, .7], [962.0, 32, 118, .75]];
/* ralentí: el gancho se ve a cámara lenta y el corte devuelve el tiempo real */
const RALENTI = [921.5, 922.5, .3];
const ralenti = t => t >= RALENTI[0] && t < RALENTI[1] ? RALENTI[0] + (t - RALENTI[0]) * RALENTI[2] : t;
const GRIFO_X = t => lerpK(GRIFO_K, t);
/* el pisotón: amago 922.4–923.4, salto, cae en 924.4 y suelta dos ondas por el suelo */
const PISO = { amago: 922.6, salto: 923.4, cae: 924.4, ondas: [924.4, 924.75], v: 900 };
const grifoY = t => win(t, PISO.salto, PISO.cae) ? 320 * Math.sin((t - PISO.salto) / (PISO.cae - PISO.salto) * PI) : 0;
/* las balas de agua: [sale, qué hace Ramiro] · la tercera vuelve al Grifo de un puñetazo */
const BALAS = [[926.2, 'rueda'], [927.2, 'salta'], [928.2, 'devuelve']], BALA_V = 700, BALA_VUELTA = 928.6, BALA_TOCA = 928.78;
function balaEn(b, t) { const [t0, ty] = b, x0 = GRIFO_X(t0) - 160; if (t < t0) return null; const a = t - t0;
  if (ty === 'devuelve' && t >= BALA_VUELTA) { if (t >= BALA_TOCA) return null; const xr = x0 - (BALA_VUELTA - t0) * BALA_V; return { x: lerp(xr, x0, (t - BALA_VUELTA) / (BALA_TOCA - BALA_VUELTA)), y: 48 + 20 * Math.sin((t - BALA_VUELTA) * 20), back: true }; }
  const x = x0 - a * BALA_V; if (x < -1400) return null; return { x, y: 48 + 10 * Math.sin(a * 9) - (ty === 'rueda' ? 18 : 0) }; }
/* ---------- los golpes que encaja el Grifo (cara de golpe y aplastamiento; v4: ya sin barras de vida) ---------- */
const JEFE_HITS = [[919.05], [919.4], [919.75], [920.2], [920.6], [920.9], [921.5], [BALA_TOCA], [956.0], [959.0], [962.0], [965.0], [968.0]];
/* ---------- todos los golpes: [t, x, y, z, fuerza, quién, onomatopeya, color] ---------- */
const IMP = (() => { const L = [], add = (t, x, y, z, pw, by, ono = '', col = '#ffd84a') => L.push({ t, x, y, z, pw, by, ono, col });
  for (const g of GOTAS_ALL) { for (const h of g.hits) { const p = gotaEn(g, h - .001); add(h, p.x, 40, p.z, 1, 'r', '¡PAF!'); }
    for (const [ta, ty] of g.atk) { if (ty === 'merge') continue; add(ta, RAM_X(ta), 50, PZ2.Z, ty === 'down' ? 3 : 2, 'g', ty === 'down' ? '¡SPLASH!' : '¡CHOF!', '#9fe4ff'); }
    if (g.die && ['fly', 'launch', 'burst'].includes(g.kind)) { const p = gotaEn({ ...g, die: undefined, kind: undefined }, g.die - .001); add(g.die, p.x, 40, p.z, g.by === 'c' ? 1.5 : g.pw ?? 1.5, g.by === 'c' ? 'c' : 'r', g.by === 'c' ? '¡CUEC!' : g.ono ?? '', g.by === 'c' ? '#e0e0e0' : g.kind === 'burst' ? '#9fe4ff' : '#ffd84a'); }
    if (g.kick) { const p = gotaForm(g, g.die); add(g.kick, p.x, 40, p.z, 2, 'r', '¡GOOOL!', '#ffffff'); } }
  add(856.45, RAM_X(856.45), 40, PZ2.Z, 1.5, 'x', '¡CHOF!', '#9fe4ff');
  add(863.9, RAM_X(863.9), 80, PZ2.Z, 2, 'r', '¡ZAS!', '#ffffff');
  /* fase 2 (v4) */ add(912.6, RAM_X(912.6), 60, PZ2.Z, 2, 'j', '¡SPLASH!', '#9fe4ff'); add(917.8, GRIFO_X(917.8) - 10, 290, 558, 1.5, 'j', '¡ZUUUM!', '#ffffff');
  for (const [h, o] of [[919.05, '¡POW!'], [919.4, '¡PAF!'], [919.75, '¡PUM!']]) add(h, GRIFO_X(h) - 70, 120, 560, 1.5, 'rj', o);
  add(920.2, GRIFO_X(920.2) - 60, 190, 560, 2, 'rj', '¡ZAS!'); for (const h of [920.6, 920.9]) add(h, GRIFO_X(h) - 50, 210, 560, 1.5, 'rj', '¡PAF!');
  add(921.5, GRIFO_X(921.5) - 40, 240, 560, 3, 'rj', '¡KAPOW!');
  add(PISO.cae, GRIFO_X(PISO.cae), 0, 560, 3, 'j', '¡BRUM!', '#ff8070'); add(925.1, RAM_X(925.1), 40, PZ2.Z, 2.5, 'j', '¡CHOF!', '#9fe4ff');
  add(929.3, RAM_X(929.3) + 30, 70, PZ2.Z, 2, 'b', '¡CLANG!', '#e0e0e0');
  add(BALA_VUELTA, RAM_X(BALA_VUELTA) + 40, 50, PZ2.Z, 1.5, 'r', '¡PAF!'); add(BALA_TOCA, GRIFO_X(BALA_TOCA) - 120, 120, 560, 2.5, 'rj', '¡TOMA!', '#7dff9a');
  /* fase 3: los golpes del equipo */ for (const h of [962.0, 965.0, 968.0]) add(h, GRIFO_X(h) - 80, 150, 560, 1.5, 'e');
  return L.sort((a, b) => a.t - b.t); })();
/* hit-stop: un golpe fuerte deja la acción quieta un instante */
const HOLDS = IMP.filter(I => I.pw >= 2).map(I => [I.t, .035 + .03 * I.pw]);
const hitStop = t => { for (const [h, d] of HOLDS) if (t >= h && t < h + d) return h; return t; };
/* el empujón de cámara y el temblor que deja cada golpe */
function camGolpe(c, t) { let z = 0, s = 0; for (const I of IMP) { const a = t - I.t; if (a < 0 || a > 1) continue; z += .035 * I.pw * Math.exp(-a * 9); s += .14 * I.pw * Math.exp(-a * 7); } if (z < .001 && s < .01) return c; const k = 1 + Math.min(z, .22); /* el empujón es un zoom alrededor del centro de la pantalla: escala también el desplazamiento */ return shake({ ...c, zoom: c.zoom * k, tx: (c.tx ?? 0) * k, ty: (c.ty ?? 0) * k }, t, Math.min(s, 1.4)); }
/* contador de combo y puntos de recreativa */
function comboEn(t) { let n = 0, last = -9; for (const I of IMP) { if (I.t > t) break; if (I.by !== 'r' && I.by !== 'rj') continue; n = I.t - last < 1.7 ? n + 1 : 1; last = I.t; } return t - last < 1.3 ? n : 0; }
function puntosEn(t) { let p = 0; for (const I of IMP) { if (I.t > t) break; if (I.by === 'r' || I.by === 'rj') p += 150 * I.pw; else if (I.by === 'c') p += 100; } for (const g of GT) if (g.kind === 'evap' && t >= g.die) p += 50; return Math.round(p / 10) * 10; }
/* ---------- efectos de pantalla ---------- */
/* líneas de foco del cuadro de impacto, hacia (cx, cy) en px */
function lineasFoco(cx, cy, a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,10,16,${.55 * a})`; const R = Math.hypot(W, H), r0 = H * .16;
  for (let i = 0; i < 46; i++) { const an = i / 46 * TAU + hsh(i, 3) * .1, w = .012 + hsh(i, 5) * .018, r1 = r0 * (1 + hsh(i, 7) * .9); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineTo(cx + Math.cos(an - w) * R, cy + Math.sin(an - w) * R); ctx.lineTo(cx + Math.cos(an + w) * R, cy + Math.sin(an + w) * R); ctx.closePath(); ctx.fill(); }
  ctx.restore(); T0(); }
function cuadroImpacto(t, suave = 1) { for (const I of IMP) { if (I.pw < 2.5) continue; const a = t - I.t; if (a < 0 || a > .3) continue; const c = toPx(PJ(I.x, -I.y, I.z));
  if (a < .07) tint('255,255,255', .45 * suave, 'screen'); lineasFoco(c[0], c[1], (a < .07 ? 1 : 1 - (a - .07) / .23) * suave); } }
/* líneas de velocidad detrás de quien embiste (dir = hacia dónde va) */
function lineasVel(t, x, y, z, dir, k = 1) { if (k <= .02) return; const s = PS(z); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const yy = -y - 10 - hsh(i, 1) * 80, len = (160 + hsh(i, 2) * 260) * k, ph = (t * 7 + hsh(i, 3)) % 1, a = PJ(x - dir * (40 + ph * 60), yy, z), b = PJ(x - dir * (40 + ph * 60 + len), yy, z);
    ctx.strokeStyle = `rgba(240,248,255,${.7 * k * (1 - ph * .6)})`; ctx.lineWidth = Math.max(1, (2 + hsh(i, 4) * 4) * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
/* el remolino de la gabardina al girar */
function remolinoGab(t, x, z, k) { if (k <= .02) return; const s = PS(z), c = PJ(x, -60, z); ctx.save(); ctx.lineCap = 'round'; for (let j = 0; j < 3; j++) { const a0 = t * 22 + j * 2.1; ctx.strokeStyle = j % 2 ? `rgba(196,92,70,${.7 * k})` : `rgba(255,255,255,${.75 * k})`; ctx.lineWidth = Math.max(1, (10 - j * 3) * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (110 + j * 18) * s, (34 + j * 6) * s, 0, a0, a0 + 2.2); ctx.stroke(); } ctx.restore(); }
/* la onda del pisotón: un anillo de agua que crece por el suelo desde el Grifo */
function ondaSuelo(t, t0, x0, z0) { const a = t - t0; if (a < 0 || a > 2.2) return; const R = a * PISO.v, al = 1 - a / 2.2, pts = []; for (let i = 0; i <= 40; i++) { const an = i / 40 * TAU; pts.push([x0 + Math.cos(an) * R, -2, z0 + Math.sin(an) * R * .35]); }
  const P = poly3(pts); if (!P) return; ctx.save(); ctx.strokeStyle = `rgba(200,236,255,${.85 * al})`; ctx.lineWidth = Math.max(2, 26 * PS(z0) * al); ctx.stroke(P); ctx.strokeStyle = `rgba(255,255,255,${.9 * al})`; ctx.lineWidth = Math.max(1, 8 * PS(z0) * al); ctx.stroke(P); ctx.restore();
  for (let i = 0; i < 16; i++) { const an = i / 16 * TAU, p = PJ(x0 + Math.cos(an) * R, -30 - 40 * hsh(i, t0) * al, z0 + Math.sin(an) * R * .35), s = PS(z0); ctx.fillStyle = `rgba(220,240,255,${.6 * al})`; ctx.beginPath(); ctx.arc(p[0], p[1], 9 * s, 0, TAU); ctx.fill(); } }
/* una bala de agua */
function balaDraw(t, b) { const s = PS(560), p = PJ(b.x, -b.y, 560); ctx.save(); ctx.fillStyle = 'rgba(150,210,245,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 34 * s, 26 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(p[0] - 10 * s, p[1] - 8 * s, 10 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); lineasVel(t, b.x, b.y - 20, 560, b.back ? 1 : -1, .6); }
/* un «!» rojo encima de quien va a atacar */
function avisoDraw(t, x, y, z) { const p = toPx(PJ(x, -y, z)), px = Math.max(3, Math.round(H / 140)); if (Math.floor(t * 10) % 2) return; pxText(ctx, '!', p[0] - 3 * px + px, p[1] + px, px * 1.4, '#000'); pxText(ctx, '!', p[0] - 3 * px, p[1], px * 1.4, '#ff4a3a'); }
/* textos grandes de recreativa: «ROUND 1 · ¡PELEA!», «¡CUIDADO! JEFE», «¡OLEADA SUPERADA!» */
function letreroArcade(t, t0, t1, s1, s2, col = '#ffd84a') { if (t < t0 || t > t1) return; const a = t - t0, k = Math.min(1, a / .15), px = Math.round(H / 70 * (1 + .4 * Math.exp(-a * 8))), w = s1.length * 6 * px; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k * clamp((t1 - t) / .25);
  pxText(ctx, s1, W / 2 - w / 2 + px, H * .36 + px, px, '#000'); pxText(ctx, s1, W / 2 - w / 2, H * .36, px, col, { shake: Math.floor(t * 14) });
  if (s2) { const p2 = Math.round(H / 130), w2 = s2.length * 6 * p2; pxText(ctx, s2, W / 2 - w2 / 2 + p2, H * .36 + 15 * px + p2, p2, '#000'); pxText(ctx, s2, W / 2 - w2 / 2, H * .36 + 15 * px, p2, '#ffffff'); } ctx.restore(); T0(); }
function bandasAviso(t, t0, t1) { if (t < t0 || t > t1) return; const a = clamp(Math.min(t - t0, t1 - t) / .2), on = Math.floor(t * 4) % 2 === 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const h = H * .1;
  for (const y of [H * .16, H * .74]) { ctx.fillStyle = `rgba(200,20,20,${.75 * a})`; ctx.fillRect(0, y, W, h); const px = Math.round(H / 160), s = '¡CUIDADO!  JEFE  ', w = s.length * 6 * px, off = ((t * 300) % w); for (let x = -off; x < W; x += w) pxText(ctx, s, x, y + h / 2 - 5.5 * px, px, on ? '#ffffff' : '#ffd84a'); } ctx.restore(); T0(); }
function hudCombo(t) { const n = comboEn(t); if (n < 2) return; const px = Math.round(H / 90), s = `${n} GOLPES`, x = W * .95 - s.length * 6 * px, y = H * .3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); pxText(ctx, s, x + px, y + px, px, '#000'); pxText(ctx, s, x, y, px, n >= 4 ? '#ff8cc0' : '#ffd84a', { shake: Math.floor(t * 12) });
  if (n >= 4) { const p2 = Math.round(H / 140), x2 = W * .95 - 8 * 6 * p2; pxText(ctx, '¡GENIAL!', x2 + p2, y + 14 * px + p2, p2, '#000'); pxText(ctx, '¡GENIAL!', x2, y + 14 * px, p2, '#ffffff'); } ctx.restore(); T0(); }
function hudPuntos(t) { const px = Math.max(2, Math.round(H / 220)), s = '1UP ' + String(puntosEn(t)).padStart(7, '0'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const x = W * .95 - s.length * 6 * px, y = H * .9; pxText(ctx, s, x + px, y + px, px, '#000'); pxText(ctx, s, x, y, px, '#ffffff'); ctx.restore(); T0(); }
/* ---------- los sonidos de la pelea (los usa filmEventsV2) ---------- */
function peleaSonidos(at) {
  for (const I of IMP) { if (I.by === 'r' || I.by === 'rj') at(I.t, a => { golpeP(a, .8 + .25 * I.pw); if (I.by === 'r') plocP(a + .02, .7); if (I.pw >= 2.5) boom(a, .5); });
    else if (I.by === 'g' || I.by === 'j') at(I.t, a => { thump(a, .6 + .2 * I.pw, 70); splash(a, .5 + .2 * I.pw); quack(a + .05, .7, 160); if (I.pw >= 3) boom(a, .6); });
    else if (I.by === 'c') at(I.t, a => { golpeP(a, .7); quack(a, .5, 240); });
    else if (I.by === 'b') at(I.t, a => { clang(a, 1.3); golpeP(a, .8); });
    else at(I.t, a => { golpeP(a, .9); plocP(a, .8); }); }
  for (const g of GOTAS_ALL) { if (g.kind === 'launch') at(g.die + .5, a => plocP(a, 1.1)); if (g.kind === 'evap') at(g.die, a => pfffP(a, .7)); if (g.kind === 'freeze') at(g.die, a => hieloP(a, .8)); if (g.kick) at(g.kick + .1, a => whoosh(a, 1, .8, 900, 300));
    for (const [ta] of g.atk) at(ta - .5, a => tone(1200, a, .06, .025, 'square')); }
  for (const [h, ty] of MOV) { if (['dash', 'fly', 'spin', 'jump', 'roll', 'throw', 'slide', 'flip', 'airkick', 'thrown'].includes(ty)) at(h - (MOV_W[ty][0] || .1), a => whoosh(a, .45, .7, 500, 1800)); if (ty === 'ready') at(h, a => { tone(NT(72), a, .12, .05, 'square'); tone(NT(79), a + .14, .3, .05, 'square'); }); if (ty === 'win') at(h, a => [0, 4, 7, 12].forEach((n, k) => tone(NT(72 + n), a + k * .09, .14, .04, 'square'))); }
  at(902.0, a => { for (let k = 0; k < 4; k++) tone(880, a + k * .5, .25, .04, 'square', 660); });
  at(PISO.amago, a => { for (let k = 0; k < 5; k++) tone(1500, a + k * .2, .07, .03, 'square'); }); at(PISO.salto, a => whoosh(a, .8, .9, 300, 1200));
  for (const [t0] of BALAS) at(t0 - .35, a => { tone(300, a, .35, .04, 'sine', 700); }), at(t0, a => { plocP(a, 1); whoosh(a, .4, .6, 1500, 600); });
  at(929.6, a => { chirridoRueda(a, 3, .8); chorroP(a + .2, 3.2, 1.3); });
  /* v4: los saltitos del Grifo, la hélice, el ralentí del gancho, los cascotes del pisotón, el latigazo */
  for (let k = 0; k < 3; k++) at(904.0 + k * .73 + .36, a => { thump(a, .5, 60); clang(a, .25); }); at(907.6, a => tone(140, a, 1.2, .04, 'sine', 320));
  for (let k = 0; k < 26; k++) at(916.0 + k * .1, a => tone(k % 2 ? 220 : 330, a, .07, .025, 'square', 180)); at(916.0, a => whoosh(a, 2.6, 1, 400, 1600));
  at(921.5, a => { boom(a, .9); whoosh(a + .1, 1, .9, 1800, 200); tone(55, a, 1.1, .08, 'sine', 40); }); at(922.5, a => noiseHit(a, .2, { type: 'highpass', f: 2000, vol: .08 }));
  at(PISO.cae, a => { for (let k = 0; k < 6; k++) noiseHit(a + k * .07, .12, { type: 'bandpass', f: 600 + k * 300, q: 1, vol: .08 }); });
  at(929.0, a => whoosh(a, .6, 1.1, 2400, 400)); }
/* la gente del equipo en la rueda (orden de llegada) */
const RUEDA2 = [['beige', -250, 640, 979.6], ['secamanos', 260, 650, 981.0], ['tempano', -330, 600, 982.4], ['tarifa', 330, 600, 983.8], ['duplex', -420, 660, 985.2], ['botones', 420, 660, 986.6], ['caudal', -170, 560, 988.0], ['lina', 180, 560, 989.4]];
/* el chorro del Grifo: un haz grueso que tiembla, de (x, y) hacia dir, largo len, ángulo ang */
function chorroGrifo(t, x, y, z, dir, len, ang, k = 1) { if (k < .02) return; const n = 14, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([x + dir * len * u * Math.cos(ang), -y + len * u * Math.sin(ang) + u * u * 60, z]); }
  ctx.save(); ctx.lineCap = 'round'; for (const [w, col] of [[70, `rgba(150,200,236,${.45 * k})`], [38, `rgba(220,240,252,${.8 * k})`], [12, `rgba(255,255,255,${.9 * k})`]]) { ctx.strokeStyle = col; ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(q[0], q[1] + Math.sin(t * 30 + i) * 6, q[2]); ctx.lineWidth = Math.max(1, w * (1 + i / n * .8) * PS(z)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
  /* v4: gotas que se escapan a lo largo del chorro y bruma */ for (let j = 0; j < 46; j++) { const u = (t * 1.6 + hsh(j, 4)) % 1, q = pts[Math.min(n, Math.floor(u * n))], off = (hsh(j, 5) - .5) * 70 * (.3 + u), p = PJ(q[0] + (hsh(j, 6) - .5) * 40, q[1] + off + Math.sin(t * 20 + j) * 4, q[2]), r = (2 + hsh(j, 7) * 4) * PS(z) * (1 + u); ctx.fillStyle = `rgba(230,246,255,${.75 * k * (1 - u * .5)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.6, r, Math.atan2(Math.sin(ang), dir * Math.cos(ang)), 0, TAU); ctx.fill(); }
  const e = PJ(...pts[n]); for (let j = 0; j < 14; j++) { const ph = (t * 3 + j / 14) % 1, r = (20 + ph * 80) * PS(z); ctx.fillStyle = `rgba(230,244,252,${.5 * (1 - ph) * k})`; ctx.beginPath(); ctx.arc(e[0] + (hsh(j, 2) - .5) * 120 * PS(z) * ph, e[1] - ph * 60 * PS(z), r, 0, TAU); ctx.fill(); } ctx.restore(); }
function scenePresa(t) { T_ = t; SOL.on = 0; const fl = relampago(t, [842.0, 870.4, 906.2, 921.55, 936.6, 960.4]), tf = hitStop(ralenti(t)), gx = GRIFO_X(tf), op = t < 990 ? seg(t, 841, 845) : 1 - seg(t, 990, 995), lvl = .55 + seg(t, 936, 940) * .25 - seg(t, 988, 996) * .5;
  /* el plano general desde el valle (840–846) */
  if (t < 846) { camSet(camKeys(t, [[840, cEnc(0, 2600, .34, -900, 120, -1300, -1200)], [846, cEnc(0, 2600, .5, -1100, 100, -200, -1400)]])); fill('#000'); drawPresaFuera(t, { gates: seg(t, 841.4, 845), flash: fl, wheel: -seg(t, 840.6, 843) * 3 }); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .6 }); fadeTo('#000', 1 - seg(t, 840, 841)); return; }
  /* la regla del río sube (937–940) y el dique al final (1001–1010) */
  if (win(t, 937, 940.4)) { camSet(cEnc(DQ.GAUGE.x, DQ.GAUGE.z, 3.0, -120, 30, 60, -140)); fill('#000'); drawDique(t, { dique: .9, high: lerp(60, 128, sm(seg(t, 937, 939.6))), flash: fl, items: () => {} }); postFx(t, { tone: [190, 200, 236], vig: .62 }); tint('255,40,30', .08 * (1 + Math.sin(t * 8)), 'screen'); return; }
  if (t > 1000.6) { camSet(plano(t, [[1000.6, cEnc(-1400, 480, 2.4, -150, 50, 120, -200)], [1004.6, cEnc(-1700, 440, 1.3, -140, 70, -300, -260)]])); fill('#000');
    drawDique(t, { dique: 1, high: 128 - seg(t, 1004, 1009) * 30, items: put_ => { dqGente(put_, t, 'fin'); vecino(put_, t, 'fermin', { happy: t > 1003.6, wet: true }, -1400, DQ.Z - 30, { y: 6 * DQ.K * 13 }); vecino(put_, t, 'prospero', { happy: true, wet: true }, -1100, 300, {}); } });
    if (t > 1006) bigWord('¡BIEN!', t, 1006, 1008.6, '#ffd84a', { y: .3, size: 60 }); postFx(t, { tone: [200, 206, 236], vig: .6 }); fadeTo('#000', 1 - seg(t, 1000.6, 1001.2)); if (t > PR2.END - 1.2) fadeTo('#000', seg(t, PR2.END - 1.2, PR2.END)); return; }
  /* la cámara: lateral siguiendo la pelea, planos bajos en los derribos, el corro desde arriba, la bolera siguiendo la gota */
  const lat = x => cEnc(x, PZ2.Z, 2.0, -90, 60, 140, -150), latC = x => cEnc(x, PZ2.Z, 2.9, -70, 90, 280, -125), wide = cEnc(-400, 520, .6, -200, 80, -900, -300), hang = cEnc(600, PR.CZ, 4.6, -120, 30, 540, -126), rueda = cEnc(0, 600, 1.8, -170, 50, 160, -190), ruedaC = cEnc(0, 600, 4.2, -190, 30, 420, -190), caseta = cEnc(1950, 450, 2.2, -120, 50, 120, -160);
  const bajo = x => cEnc(x, PZ2.Z, 4.6, -30, 140, 420, -45), camF1 = t2 => latC(clamp(RAM_X(t2) + 110, -1950, 600)), camF2 = t2 => lat(clamp((RAM_X(t2) + GRIFO_X(t2)) / 2, -1200, 400)), bolera = t2 => latC(clamp(RAM_X(869.6) + 60 + Math.max(0, t2 - 869.6) * 1500 - 250, -1900, 600));
  let cam = plano(tf, [[846, wide], [847.4, camF1], [849.6, cEnc(-1900, 520, 3.0, -60, 70, 330, -90)], [851.2, camF1], [858.5, t2 => bajo(RAM_X(t2) - 60)], [859.9, camF1], [863.2, cEnc(-1500, 520, 3.2, -60, 60, 320, -300)], [864.6, camF1],
    [869.55, bolera], [870.7, camF1], [884.5, t2 => bajo(RAM_X(t2) + 40)], [886, t2 => lat(clamp(BARON_X(t2), -1900, 600))], [892, cEnc(-700, 540, 1.5, -100, 60, 40, -150)], [895.4, cEnc(-300, 520, 2.6, -60, 50, 260, -100)], [898, camF1],
    /* fase 2 (v4): el jefe en contrapicado, Ramiro de cerca, por encima del hombro, lateral en los barridos, a ras de suelo en los derribos, de arriba en la
       hélice y el pisotón, el gancho a cámara lenta y muy cerca */
    [902, cEnc(300, 560, 2.2, -170, 110, 260, -30)], [904.8, cEnc(-520, PZ2.Z, 6.0, -26, 40, 420, -50)], [907.0, cEnc(-250, 560, 1.6, -150, 40, 330, -70)], [909.0, camF2], [912.6, t2 => bajo(RAM_X(t2) + 40)], [914.2, camF2],
    [916.2, cEnc(40, 560, 2.0, -260, 70, 230, -330)], [917.8, camF2], [918.6, t2 => latC(clamp(RAM_X(t2) + 60, -1200, 400))], [920.1, cEnc(50, 560, 2.3, -210, 90, 260, -40)],
    [921.5, cEnc(60, 560, 3.4, -275, 10, 400, -240)], [922.4, camF2], [923.3, cEnc(170, 560, 1.1, -330, 50, 0, -430)], [924.5, t2 => bajo(RAM_X(t2) + 60)], [925.6, camF2],
    [928.45, cEnc(-60, 560, 3.2, -140, 40, 360, -140)], [929.0, camF2], [929.6, cEnc(-40, 560, 2.0, -200, 120, 240, -30)], [931.0, t2 => shake(camF2(t2), t2, .25)], [932, t2 => shake(camF2(t2), t2, .4)], [934, hang], [940.4, hang], [950, cEnc(1900, 480, 2.8, -90, 40, 220, -140)], [952.6, hang], [955, camF2],
    [956, cEnc(gx, 560, 1.4, -200, 50, 60, -200)], [962, caseta], [965, camF2], [968, caseta], [971, rueda], [975, rueda], [990, ruedaC], [992.6, rueda], [995.4, wide]]);
  if (t >= 902 && t < 934) cam = shake(cam, t, .06 + seg(t, 929.6, 932) * .3);
  camSet(camGolpe(cam, t)); fill('#000');
  /* Ramiro: dónde está y en qué pose */
  const ramPos = () => { if (t < 932.6) {
      if (win(tf, 915.9, 916.4)) { const u = seg(tf, 915.9, 916.4); return { x: lerp(-300, GRIFO_X(916.4) - 10, u), y: lerp(0, 290, u) + Math.sin(u * PI) * 120, z: lerp(PZ2.Z, 558, u) }; }
      if (win(tf, 916.4, 917.8)) return { x: GRIFO_X(tf) - 10, y: 290 + grifoPose(tf).y, z: 558 };
      if (win(tf, 917.8, 918.3)) { const u = seg(tf, 917.8, 918.3); return { x: lerp(GRIFO_X(917.8) - 10, -420, u), y: lerp(290, 0, u) + Math.sin(u * PI) * 140, z: lerp(558, PZ2.Z, u) }; }
      return { x: RAM_X(tf), y: win(tf, 920.0, 922.35) ? lerpK(RAM_YK, tf) : 0, z: PZ2.Z }; }
    if (t < 934) { const u = seg(t, 932.6, 934); return { x: lerp(RAM_X(932.6), 600, u), y: Math.sin(u * PI) * 220, z: lerp(PZ2.Z, PR.CZ + 30, u), fly: u }; }
    if (t < 953) return { x: 600, y: 94 + Math.sin(t * 3) * 3, z: PR.CZ + 30, hang: true };
    if (t < 955) { const u = seg(t, 953, 955); return { x: lerp(600, 300, u), y: lerp(94, 0, u) + Math.sin(u * PI) * 200, z: lerp(PR.CZ + 30, PZ2.Z, u) }; }
    if (t < 975) return { x: 300 - seg(t, 970, 975) * 380, y: 0, z: PZ2.Z + seg(t, 970, 975) * 60 };
    return { x: -80, y: 0, z: 600 }; };
  const R = ramPos(), RP = t < 932.6 ? ramPose(tf) : { f: {}, y: 0, rot: 0, flip: false, sx: 1, sy: 1, a: 1 }, mv = t < 932.6 ? ramMov(tf) : null, anda = !mv && Math.abs(RAM_X(tf + .05) - RAM_X(tf)) > 1 && t < 932.6;
  const amago = win(tf, PISO.amago, PISO.salto), puff = BALAS.some(([b]) => tf > b - .35 && tf < b + .1), gy = grifoY(tf), cae = tf >= PISO.cae && tf < PISO.cae + .3;
  drawCorona(t, { open: op, level: lvl, ice: t > 959 ? 1 : 0, wheel: t < 975 ? -op * 3 - seg(t, 929.6, 932.6) * 2 : seg(t, 988, 995.4) * TAU * 1.5 + (win(t, 976, 988) ? Math.sin(t * 40) * .02 : 0), wheelGlow: win(t, 975, 996) ? 1 : 0, flash: fl, rain: lluviaK(t), alarm: win(t, 936, 976), leds: t > 962 ? .3 + .7 * (Math.floor(t * 5) % 2) : 1,
    items: put_ => {
      /* las ondas del pisotón, pegadas al suelo */ if (win(tf, PISO.cae, PISO.cae + 3)) put_(PR.CZ - 5, () => { for (const o of PISO.ondas) ondaSuelo(tf, o, GRIFO_X(PISO.cae) - 60, 560); });
      /* las Gotas */ if (t < 902) { for (const g of GOTAS_ALL) { const S = gotaEn(g, tf); if (!S) continue; if (S.ice) { luchador(put_, 'gotaHielo', {}, S.x, S.y, S.z, { k: S.k * .8, rot: S.rot, noMark: true }); continue; }
          luchador(put_, 'gota', S.f, S.x, S.y, S.z, { k: S.k * .8, sx: S.sx, sy: S.sy, rot: S.rot, flip: S.x > RAM_X(tf), noMark: true }); }
        /* el Gotón revienta en siete gotitas */ if (win(tf, GG.die, GG.die + .8)) { const p = gotaEn({ ...GG, die: undefined, kind: undefined }, GG.die - .001), u = (tf - GG.die) / .8; for (let i = 0; i < 7; i++) { const an = i / 7 * TAU + .3; luchador(put_, 'gota', { hit: true }, p.x + Math.cos(an) * 700 * u, 40 + Math.abs(Math.sin(an)) * 300 * Math.sin(u * PI), p.z + Math.sin(an) * 160 * u, { k: .42, rot: u * 9 * (i % 2 ? 1 : -1), noMark: true, shadow: false }); } } }
      else if (t < 950) for (const g of GT) if (g.kind === 'freeze' && !g.kick) { const p = gotaForm(g, g.die); luchador(put_, 'gotaHielo', {}, p.x, 0, p.z, { k: g.k * .8, noMark: true }); }
      /* Ramiro */ if (R.hang) put_(PR.CZ + 6, () => { const s = PS(PR.CZ); pxDraw('ramiro', ramF(t, { wide: true }), R.x, R.y, R.z, {}); const u0 = (R.x - 160 + PR.WX) / (2 * PR.WX), u1 = (R.x + 160 + PR.WX) / (2 * PR.WX); vplane(PRX.wall, [R.x - 160, PR.CZ], [R.x + 160, PR.CZ], -110, 0, { u0, u1, n: 1 });
          for (const d of [-1, 1]) { const w = PJ(R.x + d * 26, -114, PR.CZ - 2); ctx.fillStyle = 'rgb(44,118,76)'; ctx.fillRect(w[0] - 7 * s, w[1] - 4 * s, 14 * s, 9 * s); } posMark('ramiro', R.x, R.y, R.z, 50); });
      else { const putA = (z, f) => put_(z, () => { ctx.globalAlpha = RP.a; f(); ctx.globalAlpha = 1; }), held = MOV.find(m => m[1] === 'grab'), holding = tf >= held[0] && tf < held[0] + held[3];
        luchador(putA, 'ramiro', ramF(t, { angry: t > 850.4, ...(anda || (t < 851 && !mv) ? waddle(t) : {}), ...RP.f, ...(holding ? { wide: true } : {}) }), R.x, R.y + RP.y, R.z, { rot: RP.rot + (R.fly ? R.fly * 6 : 0), flip: t < 902 ? RP.flip : R.x > gx, sx: RP.sx, sy: RP.sy }); }
      /* las Copias */ if (tf > 866.6 && tf < 902) for (const c of COP) { const p = copiaEn(c, tf); if (!p) continue; const h = c.hits.find(([hh]) => tf > hh - .35 && tf < hh + .15), nx = c.hits.find(([hh]) => hh > tf - .2), soft = seg(tf, 898 + c.i * .3, 901 + c.i * .3), born = seg(tf, c.ts, c.ts + .3); if (soft >= 1) continue;
        luchador(put_, 'copia', { spy: true, feet: true, chop: !!h, quack: !!h, angry: true, ...(p.run && !h ? waddle(t + c.i * .1) : {}) }, p.x, h ? 20 * Math.sin((tf - h[0] + .35) / .5 * PI) : 0, p.z, { sy: (1 - soft * .7) * (.3 + .7 * born), sx: 1 + soft * .3, flip: nx ? GT[nx[1]].side < 0 : false, noMark: true }); }
      if (t > 862 && t < 872) vecino(put_, t, 'duplex', { print: win(t, 866, 869) && Math.floor(t * 4) % 2 === 0 }, -2200, 600, {});
      /* el Barón */ if (win(t, 885, 893)) baronV(put_, t, BARON_X(t), 110, 460, { happy: true, blow: true }, {}); else if (win(t, 953, 976)) baronV(put_, t, t < 955 ? lerp(700, 360, seg(t, 953, 955)) : 360, t < 955 ? lerp(-200, 90, seg(t, 953, 955)) : 90, 470, { happy: true, blow: t < 955 }, { flip: true });
      /* Témpano */ if (t > 889 && t < 899) vecino(put_, t, 'tempano', { angry: true, blow: win(t, 893, 895.4) }, lerp(-2000, -900, seg(t, 889, 892)), 600, {}); else if (win(t, 955, 976)) vecino(put_, t, 'tempano', { blow: win(t, 958.6, 960) }, gx - 330, 620, {});
      /* el Grifo: amago (tiembla y se encoge), salto y pisotón, mofletes antes de cada bala; v4: saltitos, hélice con estela, retroceso, latigazo, abolladuras y vapor */
      if (t < 997) { const hitG = JEFE_HITS.find(([h]) => tf > h - .05 && tf < h + .35), id = t > 959 ? 'grifoHelado' : 'grifo', GP = grifoPose(tf);
          const fz = { angry: true, hit: !!hitG, talk: epHabla('grifo', t) || puff, turn: GP.turn ?? (win(tf, 929.6, 932.6) ? Math.floor(tf * 8) % 4 : 0), drip: Math.floor(tf * 3) % 4, look: -1 };
          const sx = (hitG ? 1.12 : amago ? 1.15 : cae ? 1.3 : puff ? 1.08 : 1) * GP.sx, sy = (hitG ? .88 : amago ? .85 : cae ? .72 : 1) * GP.sy, gxx = gx + (amago ? Math.sin(tf * 60) * 8 : 0), gyy = gy + GP.y;
          if (GP.spin) for (let k = 3; k >= 1; k--) { const tk = tf - k * .055, Pk = grifoPose(tk); put_(560.5 + k * .1, () => { ctx.globalAlpha = .14 * (4 - k) / 3; flanAplasta(id, { ...fz, turn: Pk.turn ?? 0 }, GRIFO_X(tk), Pk.y, 560, sx, sy, { flip: true, rot: Pk.rot }); ctx.globalAlpha = 1; }); }
          luchador(put_, id, fz, gxx, gyy, 560, { flip: true, sx, sy, rot: GP.rot, k: 1, after: () => abolladuras(tf, gxx, gyy, 560, GP.rot) }); }
      else put_(560, () => { const u = seg(t, 996, 999); ctx.globalAlpha = 1; flanAplasta('grifo', { drip: 0, look: -1 }, gx, 0, 560, 1, 1, { flip: true }); ctx.globalAlpha = u; flanAplasta('grifoOxido', { blink: true, look: -1 }, gx, 0, 560, 1, 1, { flip: true }); ctx.globalAlpha = 1; posMark('grifo', gx, 0, 560, 300); });
      /* el chorro del Grifo y las balas de agua */ const jk = t < 909 ? 0 : t < 916 ? 1 : win(t, 929.6, 934) ? .6 + seg(t, 929.6, 932.4) * .6 : win(t, 955.4, 958.6) ? 1 : 0;
      if (jk > 0) put_(559, () => chorroGrifo(t, gx - 160, 48, 560, -1, t < 916 ? 900 : t < 934 ? 700 + seg(t, 929.6, 932.4) * 500 : 400, t < 916 ? Math.sin(t * 2.6) * .22 : -.05, jk));
      if (win(tf, 925.6, 929.6)) put_(558, () => { for (const b of BALAS) { const B = balaEn(b, tf); if (B) balaDraw(tf, B); else if (tf > b[0] - .35 && tf < b[0]) { const p = PJ(GRIFO_X(tf) - 160, -48, 560), s = PS(560), r = 34 * clamp((tf - b[0] + .35) / .35) * s; ctx.fillStyle = 'rgba(150,210,245,.95)'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } } });
      /* Caudal de escudo, Tarifa, Botones (en la caseta), Lina y Rosa */
      if (win(t, 955, 976)) vecino(put_, t, 'caudal', { open: win(t, 955.6, 958.6) ? 1 : 0, happy: t > 958.6 }, gx - 520, 540, {});
      if (win(t, 950, 976)) vecino(put_, t, 'tarifa', { smirk: true, talk: epHabla('tarifa', t) }, t < 959 ? 1700 : lerp(1700, 1500, seg(t, 959, 960)), 470, { flip: true, after: () => { if (win(t, 959.4, 961.4)) for (let k = 0; k < 8; k++) { const u = clamp((t - 959.4 - k * .12) / .6); if (u <= 0 || u >= 1) continue; const p = PJ(lerp(1500, 1900, u), -120 - Math.sin(u * PI) * 120, 450), s = PS(450); ctx.fillStyle = 'rgb(236,200,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 7 * s * Math.abs(Math.cos(t * 12 + k)), 0, 0, TAU); ctx.fill(); } } });
      if (win(t, 961, 976)) vecino(put_, t, 'botones', { disp: Math.floor(t * 2) % 2 ? 'PA' : 'RA', wide: true }, 2000, 420, { y: 0 });
      if (t < 976) { const lev = win(t, 936, 968.6) ? 1 : 0; vecino(put_, t, 'rosa', { angry: win(t, 965, 968.6), wide: win(t, 968.6, 971) }, 1880, 380, { flip: true, after: () => { const p = PJ(1830, -100, 378), s = PS(378), a = lev ? -.6 : .5; ctx.strokeStyle = 'rgb(60,60,64)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] + 60 * s); ctx.lineTo(p[0] + Math.sin(a) * 70 * s, p[1] + 60 * s - Math.cos(a) * 70 * s); ctx.stroke(); ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(p[0] + Math.sin(a) * 70 * s, p[1] + 60 * s - Math.cos(a) * 70 * s, 8 * s, 0, TAU); ctx.fill(); } }); }
      if (win(t, 964, 976)) vecino(put_, t, 'lina', { angry: win(t, 966, 970) }, lerp(1500, 1760, seg(t, 964, 967)), 400, { flip: true, after: () => paraguas(lerp(1500, 1760, seg(t, 964, 967)) - 30, 0, 398) });
      /* la rueda: los diez empujan hacia CERRAR */
      if (t > 975) for (const [id, x, z, t0] of RUEDA2) { if (t < t0 - 1) continue; const u = seg(t, t0 - 1, t0), push_ = t > 988 ? Math.sin(t * 9 + x) * 4 : 0; if (id === 'secamanos') baronV(put_, t, lerp(x + 600, x, u), 60, z, { happy: t > 995 }, { flip: true }); else vecino(put_, t, id, { ...(u < 1 ? andar(t) : {}), happy: t > 995.4, ...(id === 'beige' ? { party: true } : {}) }, lerp(x + (x < 0 ? -600 : 600), x, u) + push_, z, { flip: x > 0, after: id === 'lina' ? () => paraguas(lerp(x + 600, x, u) - 26, 0, z - 2) : undefined }); }
      /* la última gota del caño */ if (win(t, 996.6, 998.6)) put_(559, () => { const u = clamp((t - 996.8) / .9), p = PJ(gx - 160, -48 + u * 48, 558), s = PS(558); ctx.fillStyle = 'rgba(190,230,250,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * s, 9 * s, 0, 0, TAU); ctx.fill(); if (u >= 1) salpica(t, 997.7, gx - 160, 0, 558, .4); });
    },
    fx: () => {
      /* líneas de velocidad, remolino de gabardina, avisos «!» */
      if (mv && ['dash', 'fly'].includes(mv[1])) lineasVel(tf, R.x, R.y + RP.y, R.z, mv[2], 1); if (mv && mv[1] === 'spin') remolinoGab(tf, R.x, R.z, 1 - Math.abs(tf - mv[0]) / .35);
      if (t < 902) for (const g of GOTAS_ALL) { const S = gotaEn(g, tf); if (!S) continue; if (S.warn) avisoDraw(t, S.x, S.y + 70 * S.k, S.z); if (S.sx > 1.4) lineasVel(tf, S.x, S.y, S.z, -g.side, .6); }
      if (amago) avisoDraw(t, gx - 40, 420, 560); for (const [b] of BALAS) if (tf > b - .35 && tf < b) avisoDraw(t, gx - 160, 140, 560); if (win(tf, 919.0, 919.45)) lineasVel(tf, R.x, 0, R.z, 1, 1);
      /* lo que deja cada golpe */ for (const I of IMP) { const a = tf - I.t; if (a < 0 || a > .8) continue; if (I.ono) ono(I.ono, tf, I.t, I.x, I.y + 70, I.z, I.col); chispaGolpe(tf, I.t, I.x, I.y + 20, I.z); if (I.by !== 'rj' && I.by !== 'e') salpica(tf, I.t, I.x, I.y, I.z, .5 + .3 * I.pw);
        if (I.by === 'rj' || I.by === 'b' || I.by === 'e') chispasLaton(tf, I.t, I.x, I.y + 20, I.z - 2, .7 + .25 * I.pw); }
      if (win(tf, PISO.cae, PISO.cae + 1.6)) cascotesPresa(tf, PISO.cae, GRIFO_X(PISO.cae), 556);
      if (mv && mv[1] === 'slide') { const a = tf - mv[0]; for (let i = 0; i < 10; i++) { const u = (tf * 3 + i / 10) % 1, p = PJ(R.x - 30 - u * 120, -20 - Math.sin(u * PI) * 50, R.z), s2 = PS(R.z); ctx.fillStyle = `rgba(200,236,255,${.6 * (1 - u)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (3 + u * 6) * s2, 0, TAU); ctx.fill(); } }
      if (t < 902) for (const g of GOTAS_ALL) { if (g.kind === 'launch' && win(tf, g.die + .5, g.die + 1.2)) { const p = gotaEn({ ...g, die: undefined, kind: undefined }, g.die - .001); salpica(tf, g.die + .5, p.x + g.dir * 60, 380, p.z, 1.3); ono('¡PLOC!', tf, g.die + .5, p.x + g.dir * 60, 430, p.z, '#9fe4ff'); }
        if (g.kind === 'evap' && win(tf, g.die, g.die + .8)) { const p = gotaForm(g, g.die); salpica(tf, g.die, p.x, 30, p.z, g.k, true); if (g.i % 3 === 0) ono('¡PFFF!', tf, g.die, p.x, 80, p.z, '#ffd2a0', .6); }
        if (g.kind === 'freeze' && win(tf, g.die, g.die + .7)) { const p = gotaForm(g, g.die); ono('¡CRIC!', tf, g.die, p.x, 90, p.z, '#d8f4ff'); } }
      if (win(tf, 866, 869)) ono('¡COPIA!', t, 866.6, -2100, 160, 600, '#ffffff', 1.2); if (win(t, 898, 902)) ono('CUEC...', t, 898.6, -900, 80, PZ2.Z + 40, '#a0a0a0', 1.4);
      if (win(t, 955.4, 958.6)) ono('¡CLANG!', t, 956.0, gx - 520, 160, 540, '#e0e0e0'); if (win(t, 959, 960.4)) ono('¡CRIC!', t, 959.0, gx - 160, 120, 560, '#d8f4ff'); if (win(t, 994.6, 996)) ono('¡CLAC!', t, 995.2, 0, 300, 600, '#ff8070');
      cuadroImpacto(tf, win(t, RALENTI[0], RALENTI[1]) ? .35 : 1); ralentiPantalla(t);
      /* HUD de recreativa */ letreroArcade(t, 850.2, 851.5, 'ROUND 1', '¡PELEA!'); letreroArcade(t, 896.6, 899.2, '¡OLEADA SUPERADA!', '', '#7dff9a'); bandasAviso(t, 902, 904.6);
      /* v4: sin barras de vida (lo pidió el usuario); quedan el combo y los puntos */
      if (win(t, 850.4, 997)) { hudPuntos(t); hudCombo(t); }
      if (win(t, 946, 950)) hudContinue(t, 946); hudMoneda(t, 950.0);
      if (t > 932.6 && t < 934) tint('255,255,255', .5 * (1 - seg(t, 932.6, 933.2)), 'screen'); if (win(t, 995.2, 996)) tint('255,250,230', .35 * (1 - seg(t, 995.2, 996)), 'screen'); } });
  lluvia3D(tf, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .6 }); }
