/* =====================================================================
   CUAC-FU · RAMIRO Y SUS PATITOS, CON EL SPRITE DE SIEMPRE
   Las poses de cuac-fu se arman sobre el cuadro original de Ramiro (personajes/src/elenco.js: 18 píxeles de ancho,
   2,6 cm por píxel, contorno negro, colores planos) y se editan píxel a píxel, como ya hacían `chop`, `kick` y las alas
   de «Planta 99». Los patitos son el mismo cuadro con `chick` a escala 0,55, como en «Entre el Vapor y el Bit».
   Pose = { p: nombre } + opciones del cuadro original (spy, nohat, fedora, shades, quack, blink, angry, chick) y las de aquí:
     band (cinta roja con dos colas que ondean, ph = fase 0–3), wide (ojo de sorpresa), wet (empapado), nod (cabeza un píxel abajo).
   Piezas: la cabeza se puede bajar y adelantar (reverencia, agacharse), cada ala es una cápsula de píxeles desde el hombro
   (la lejana solo ocupa huecos vacíos: queda detrás), y las patas tienen posturas propias (abiertas, a la pata coja, patada alta).
   ===================================================================== */
const KFS = { PAD: 6, FOOT: ELENCO.ramiro.foot + 6, CELL: ELENCO.ramiro.cell, KID: .55 };
/* posturas (todo en píxeles de la cuadrícula ya ensanchada; y hacia abajo):
   head [dx, dy] · wn / wf ala cercana / lejana [ángulo, largo] (0 = al frente, −π/2 = arriba) · legs: stand | step | kick | wide | crane | high | tuck | none */
const KFPOSE = {
  stand: { legs: 'stand' }, walk0: { legs: 'stand' }, walk1: { legs: 'step' },
  reach: { legs: 'stand', wn: [-1.25, 7] }, tie: { legs: 'stand', wn: [-2.3, 8], wf: [-2.6, 8] },
  bow: { legs: 'stand', head: [2, 3] }, bowDeep: { legs: 'stand', head: [3, 4] },
  guard: { legs: 'wide', wn: [-.75, 6], wf: [-.4, 5] },
  punchN: { legs: 'wide', wn: [0, 9], wf: [2.9, 4] }, punchF: { legs: 'wide', wn: [2.9, 4], wf: [-.05, 9] },
  chopUp: { legs: 'wide', wn: [-1.75, 11] }, chopDn: { legs: 'wide', wn: [.45, 8], head: [1, 1] },
  block: { legs: 'wide', wn: [-1.05, 6] },
  kick: { legs: 'high', head: [-1, 0], wn: [-2.4, 11], wf: [-2.8, 10] },
  crane: { legs: 'crane', wn: [-2.0, 11], wf: [-2.5, 10] },
  horse: { legs: 'wide', wn: [-.08, 8], wf: [3.1, 8] },
  seiza: { legs: 'none', wn: [.35, 7] }, sit: { legs: 'none' }, float: { legs: 'none' },
  crouch: { legs: 'wide', head: [2, 3], wn: [2.6, 6], wf: [2.8, 6] },
  tuck: { legs: 'tuck', wn: [-2.6, 10], wf: [-2.9, 10] },
  spinK: { legs: 'high', wn: [-2.9, 9], wf: [2.7, 7] },
  shake: { legs: 'stand', wn: [-.6, 7], wf: [-2.6, 10] }, shake2: { legs: 'stand', wn: [-1.3, 10], wf: [-2.1, 10] },
  chop: { legs: 'wide', wn: [.3, 6] }, flap: { legs: 'stand', wn: [-2.2, 10], wf: [-2.6, 10] }, flap2: { legs: 'stand', wn: [-.3, 6], wf: [-.6, 6] },
};
function kfBuild(o = {}) {
  const P = KFPOSE[o.p || 'stand'] || KFPOSE.stand, kid = !!o.chick;
  /* 1 · el cuadro original, sin patas y ensanchado seis columnas a cada lado */
  const base = ELENCO.ramiro.frame({ quack: o.quack, blink: o.blink, shades: o.shades, angry: o.angry, chick: kid, spy: o.spy, nohat: o.nohat, fedora: o.fedora, scarf: o.scarf });
  let G = base.map(r => [...Array(KFS.PAD).fill('.'), ...r, ...Array(KFS.PAD).fill('.')]);
  for (let i = 0; i < 2; i++) G.push(Array(G[0].length).fill('.'));
  const W_ = G[0].length, H_ = G.length, X = c => c + KFS.PAD;
  const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (y >= 0 && y < H_ && x >= 0 && x < W_) G[y][x] = c; };
  const get = (x, y) => (G[y] && G[y][x]) || '.';
  const an = { crown: [X(10), 6], beak: [X(17.5), 9.5], head: [X(10), 8.5], brim: [X(15), 4.5] };
  /* 2 · la cabeza (filas 2–11: sombrero, cabeza, pico y collar) se baja y se adelanta */
  const hd = P.head || [0, 0], hdy = hd[1] + (o.nod ? 1 : 0);
  if (hd[0] || hdy) { const cut = []; for (let y = 0; y <= 11; y++) for (let x = X(5); x < W_; x++) { const c = G[y][x]; if (c === '.') continue; cut.push([x, y, c]); G[y][x] = '.'; }
    for (const [x, y, c] of cut) { const nx = x + hd[0], ny = y + hdy; if (G[ny] && G[ny][nx] !== undefined && !(c === 'K' && get(nx, ny) !== '.' && get(nx, ny) !== 'K' && ny > 11)) G[ny][nx] = c; }
    for (const k in an) an[k] = [an[k][0] + hd[0], an[k][1] + hdy]; }
  /* ojos de sorpresa (wide) y cinta roja con su nudo y dos colas */
  const ex = X(9) + hd[0], ey = 8 + hdy;
  if (o.wide && !o.shades && !o.blink) { set(ex, ey - 1, 'T'); set(ex + 1, ey - 1, 'T'); set(ex, ey, 'T'); set(ex + 1, ey, 'K'); }
  if (o.band) { for (let x = X(8); x <= X(12); x++) if ('Gg'.includes(get(x + hd[0], 7 + hdy)) || (kid && 'Y'.includes(get(x + hd[0], 7 + hdy)))) set(x + hd[0], 7 + hdy, x % 2 ? 'R' : 'R');
    const kx = X(7) + hd[0], ky = 7 + hdy; set(kx, ky, 'r'); set(kx - 1, ky, 'R');
    for (let i = 0; i < 2; i++) for (let k = 1; k <= 4; k++) { const wv = Math.round(Math.sin((o.ph || 0) * 1.5708 + k * .9 + i * 1.3) * .45 * Math.min(k, 3) + (o.blow ?? 0) * k * .6); const x = kx - 1 - k, y = ky + i + Math.floor(k / 2) * (i ? 1 : 0) + wv; if (get(x, y) === '.') set(x, y, (k + i) % 2 ? 'R' : 'r'); } }
  /* 3 · las patas */
  const fx = KFS.FOOT, fy = 19, legs = P.legs;
  const foot = (x, y, toe = 1) => { set(x - 1, y, 'K'); set(x, y, 'Y'); set(x + 1, y, 'K'); set(x - 2, y + 1, 'K'); set(x - 1, y + 1, 'Y'); set(x, y + 1, 'Y'); if (toe > 1) set(x + 1, y + 1, 'Y'); set(x + toe, y + 1, 'K'); };
  if (legs === 'stand') { foot(fx - 1, fy); foot(fx + 4, fy); }
  else if (legs === 'step') { foot(fx - 2, fy); foot(fx + 5, fy); }
  else if (legs === 'wide') { foot(fx - 4, fy, 2); foot(fx + 7, fy, 2); }
  else if (legs === 'crane') { foot(fx + 1, fy); set(fx + 5, 18, 'K'); set(fx + 6, 18, 'Y'); set(fx + 7, 18, 'Y'); set(fx + 8, 18, 'K'); }
  else if (legs === 'tuck') { set(fx - 1, 18, 'K'); set(fx, 18, 'Y'); set(fx + 1, 18, 'Y'); set(fx + 2, 18, 'K'); set(fx + 4, 18, 'K'); set(fx + 5, 18, 'Y'); set(fx + 6, 18, 'Y'); set(fx + 7, 18, 'K'); }
  else if (legs === 'high') { foot(fx - 1, fy);   /* la patada alta: la pata sale de la barriga y sube por delante del pecho */
    const pts = [[fx + 5, 18], [fx + 7, 17], [fx + 9, 16], [fx + 10, 15], [fx + 11, 14]]; for (const [x, y] of pts) { for (const [dx, dy] of [[0, -1], [0, 1], [1, 0], [-1, 0]]) if (get(x + dx, y + dy) === '.') set(x + dx, y + dy, 'K'); }
    for (const [x, y] of pts) set(x, y, 'Y'); for (const [x, y, c] of [[fx + 12, 12, 'K'], [fx + 12, 13, 'Y'], [fx + 13, 13, 'Y'], [fx + 13, 12, 'K'], [fx + 14, 13, 'K'], [fx + 12, 14, 'Y'], [fx + 13, 14, 'K'], [fx + 11, 13, 'K']]) set(x, y, c);
    an.footN = [fx + 13, 13]; }
  /* 4 · las alas: cápsulas de píxeles desde el hombro, con las plumas de la punta oscuras; la lejana solo en huecos */
  const wing = (w, far) => { const behind = far || (Math.sin(w[0]) < -.55 && Math.cos(w[0]) < .3); const s = far ? [X(10), 13] : [X(12), 14], a = w[0], L = w[1] * (kid ? .8 : 1), tip = [s[0] + Math.cos(a) * L, s[1] + Math.sin(a) * L], c = kid ? ['Y', 'Y'] : far ? ['s', 's'] : ['S', 's'];
    const cells = new Map(), L2 = L * L || 1;
    for (let y = Math.floor(Math.min(s[1], tip[1]) - 3); y <= Math.ceil(Math.max(s[1], tip[1]) + 3); y++) for (let x = Math.floor(Math.min(s[0], tip[0]) - 3); x <= Math.ceil(Math.max(s[0], tip[0]) + 3); x++) {
      const t = clamp(((x - s[0]) * (tip[0] - s[0]) + (y - s[1]) * (tip[1] - s[1])) / L2), d = Math.hypot(x - s[0] - (tip[0] - s[0]) * t, y - s[1] - (tip[1] - s[1]) * t), r = lerp(1.45, .85, t);
      if (d <= r + .15) cells.set(x + ',' + y, t > .78 ? c[1] : (x + y) % 4 === 0 ? c[1] : c[0]); else if (d <= r + 1.15) cells.set(x + ',' + y, cells.get(x + ',' + y) || 'K'); }
    for (const [k, c2] of cells) { const [x, y] = k.split(',').map(Number); const cur = get(x, y); if (behind && cur !== '.') continue; if (c2 === 'K' && cur !== '.' && cur !== 'K') { set(x, y, 'K'); continue; } if (c2 !== 'K' || cur === '.') set(x, y, c2); }
    return [Math.round(tip[0]), Math.round(tip[1])]; };
  if (P.wf && !o.spy) an.tipF = wing(P.wf, true);
  if (P.wn) an.tipN = wing(P.wn, false); else an.tipN = [X(9), 15];
  if (!an.tipF) an.tipF = [X(5), 14];
  /* 5 · empapado: brillos de agua sobre el plumaje y dos gotas que caen */
  if (o.wet) { for (let y = 6; y < H_; y++) for (let x = 0; x < W_; x++) if (!'.KT'.includes(G[y][x]) && (x * 3 + y * 5) % 9 === 0) G[y][x] = 'w';
    set(X(4) + ((o.ph | 0) % 2), 20, 'w'); set(X(11), 20 - ((o.ph | 0) % 2), 'w'); }
  G = gridOutline(G);
  /* recortar filas vacías de abajo: los pies tocan el suelo en la última fila */
  let last = H_ - 1; while (last > 0 && G[last].every(c => c === '.')) last--; G = G.slice(0, last + 1);
  return { g: G, an, H: G.length };
}
const KF_PAL_X = { ...ELENCO.ramiro.pal, w: [196, 228, 250] };
ELENCO.ramiroKF = { nombre: 'Ramiro Lagos', rol: 'Ánade del estanque, maestro de cuac-fu (poses del especial «Cuac-fu»)', pelicula: 'Cuac-fu', voz: ELENCO.ramiro.voz, pal: KF_PAL_X, cell: KFS.CELL, foot: KFS.FOOT, faceRect: [KFS.PAD + 5, 5, KFS.PAD + 18, 13],
  frame(o = {}) { return kfBuild(kfOpt(o)).g; } };
ELENCO.patitoKF = { nombre: 'Patito', rol: 'Uno de los tres patitos de Ramiro', pelicula: 'Cuac-fu', voz: { base: 740, paso: 1.06, onda: 'square' }, pal: KF_PAL_X, cell: KFS.CELL * KFS.KID, foot: KFS.FOOT, faceRect: [KFS.PAD + 5, 5, KFS.PAD + 18, 13],
  frame(o = {}) { return kfBuild(kfOpt({ ...o, chick: true })).g; } };
/* las opciones de las escenas → las del cuadro: eye 'x' gafas · 's' cerrado · 'w' sorpresa · 'f' concentrado (ceño) · coat / hat */
function kfOpt(o) { const e = o.eye || 'o', r = { p: o.p || 'stand', chick: !!o.chick, band: !!o.band, ph: ((Math.floor(o.ph || 0) % 4) + 4) % 4, blow: o.blow ? 1 : 0, quack: !!o.beak, wet: !!o.wet, nod: !!o.nod };
  if (e === 'x' && !o.chick) r.shades = true; if (e === 's') r.blink = true; if (e === 'w') r.wide = true; if (e === 'f') r.angry = true;
  if (o.coat) { r.spy = true; if (!o.hat) r.nohat = true; } else if (o.hat) r.fedora = true;
  return r; }
/* mezcla de dos poses: el pixel art no interpola, cambia de cuadro a mitad del tramo */
function kfMix(a, b, u) { return clamp(u) < .5 ? { ...b, ...a } : { ...a, ...b }; }
/* el catálogo de poses para las escenas */
const KP = {}, KPK = {};
for (const k in KFPOSE) { KP[k] = { p: k }; KPK[k] = { p: k }; }
const kfP = (name, extra = {}) => ({ p: name, ...extra });
/* dónde caen las piezas de una pose (punta de cada ala, coronilla, pico, ala del sombrero) en la cuadrícula */
function kfJoints(o, kid = false) { const b = kfBuild(kfOpt({ ...o, chick: kid })), cell = KFS.CELL * (kid ? KFS.KID : 1), out = {}; for (const k in b.an) out[k] = [b.an[k][0], b.an[k][1], b.H, cell]; return out; }
/* de la cuadrícula al mundo: el personaje con los pies en (x, yw, z); flip = mira a la izquierda */
const kfW = (x, yw, g, flip = false) => [x + (g[0] - KFS.FOOT) * g[3] * (flip ? -1 : 1), yw - (g[2] - g[1] - .5) * g[3]];
