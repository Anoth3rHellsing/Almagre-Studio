/* =====================================================================
   ¡TIEMBLA, FERMÍN! · LA OSCURIDAD Y LO QUE LA ROMPE
   La mansión está a oscuras. Las salas se pintan con su color de verdad y encima va un VELO DE NOCHE
   (multiply azul casi negro) con AGUJEROS donde llega la luz:
     - la linterna de Fermín: el rayo choca de verdad con el suelo, las paredes o un mueble (planos de la sala),
       y la mancha es el círculo del cono proyectado sobre ese plano (elipse en perspectiva);
     - la luna por las ventanas: cada vidrio entre los parteluces se proyecta sobre suelo y paredes;
     - velas, fuego frío y el resplandor de los fantasmas.
   Los relámpagos levantan el velo dos o tres cuadros. El velo es una sola imagen a media resolución.
   ===================================================================== */
const NOX = { c: null, g: null, holes: [], col: [18, 20, 44], post: [] };
function noxBegin() { NOX.holes = []; NOX.post = []; }
/* agujero circular (unidades de pantalla) o poligonal; k = cuánta luz (0–1) */
const noxCircle = (x, y, r, k, core = .25) => { if (k > .01 && r > .5) NOX.holes.push({ c: 1, x, y, r, k, core }); };
const noxPoly = (P, k, soft = 1) => { if (k > .01 && P && P.length > 2) NOX.holes.push({ P, k, soft }); };
/* círculo en el mundo (radio en cm) */
function noxAt(x, y, z, r, k, core) { if (z - CAM.z < 12) return; const p = PJ(x, y, z); noxCircle(p[0], p[1], r * PS(z), k, core); }
function noxApply(a, col = NOX.col) {
  if (a <= .005) return;
  const w = Math.ceil(W / 2), h = Math.ceil(H / 2);
  if (!NOX.c || NOX.c.width !== w || NOX.c.height !== h) { NOX.c = mk(w, h); NOX.g = NOX.c.getContext('2d'); }
  const g = NOX.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.globalAlpha = 1; g.fillStyle = cssc(col); g.fillRect(0, 0, w, h);
  g.setTransform(U / 2, 0, 0, U / 2, W / 4 + SHX / 2, H / 4 + SHY / 2); g.globalCompositeOperation = 'destination-out';
  for (const o of NOX.holes) {
    if (o.c) { const gr = g.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r); gr.addColorStop(0, `rgba(0,0,0,${clamp(o.k)})`); gr.addColorStop(o.core, `rgba(0,0,0,${clamp(o.k) * .85})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(o.x - o.r, o.y - o.r, o.r * 2, o.r * 2); }
    else { const P = pPolys([o.P]); g.fillStyle = '#000';
      if (o.soft) { const c = o.P.reduce((s, p) => [s[0] + p[0] / o.P.length, s[1] + p[1] / o.P.length], [0, 0]);   // borde suave: tres copias crecientes
        for (const [s, a2] of [[1.1, .3], [1.04, .4]]) { g.globalAlpha = clamp(o.k) * a2; g.fill(pPolys([o.P.map(p => [c[0] + (p[0] - c[0]) * s, c[1] + (p[1] - c[1]) * s])])); } }
      g.globalAlpha = clamp(o.k) * (o.soft ? .55 : 1); g.fill(P); }
  }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = clamp(a); ctx.drawImage(NOX.c, 0, 0, W, H); ctx.restore(); T0();
}

/* ---------- planos receptores de una sala (para la linterna y la luna) ---------- */
/* R = {x0, x1, zb, h, z0?} → suelo, techo, fondo y laterales; extra = cajas de muebles {x0,x1,y0,y1,z0,z1} */
function roomRecv(R, extra = []) {
  const z0 = R.z0 ?? 0, L = [{ t: 'h', y: 0, x0: R.x0, x1: R.x1, z0, z1: R.zb }, { t: 'h', y: -R.h, x0: R.x0, x1: R.x1, z0, z1: R.zb },
    { t: 'vz', z: R.zb, x0: R.x0, x1: R.x1, y0: -R.h, y1: 0 }, { t: 'vx', x: R.x0, z0, z1: R.zb, y0: -R.h, y1: 0 }, { t: 'vx', x: R.x1, z0, z1: R.zb, y0: -R.h, y1: 0 }];
  for (const B of extra) { L.push({ t: 'h', y: B.y0, x0: B.x0, x1: B.x1, z0: B.z0, z1: B.z1 }, { t: 'vz', z: B.z0, x0: B.x0, x1: B.x1, y0: B.y0, y1: B.y1 }); }
  return L;
}
/* corte de un rayo p + s·d con un receptor; devuelve s o Infinity */
function rayHit(p, d, R) {
  let s;
  if (R.t === 'h') { if (Math.abs(d[1]) < 1e-4) return Infinity; s = (R.y - p[1]) / d[1]; const x = p[0] + d[0] * s, z = p[2] + d[2] * s; if (s <= 1 || x < R.x0 || x > R.x1 || z < R.z0 || z > R.z1) return Infinity; }
  else if (R.t === 'vz') { if (Math.abs(d[2]) < 1e-4) return Infinity; s = (R.z - p[2]) / d[2]; const x = p[0] + d[0] * s, y = p[1] + d[1] * s; if (s <= 1 || x < R.x0 || x > R.x1 || y < R.y0 || y > R.y1) return Infinity; }
  else { if (Math.abs(d[0]) < 1e-4) return Infinity; s = (R.x - p[0]) / d[0]; const z = p[2] + d[2] * s, y = p[1] + d[1] * s; if (s <= 1 || z < R.z0 || z > R.z1 || y < R.y0 || y > R.y1) return Infinity; }
  return s;
}
/* base ortonormal del plano de un receptor */
const recvBasis = R => R.t === 'h' ? [[1, 0, 0], [0, 0, 1]] : R.t === 'vz' ? [[1, 0, 0], [0, 1, 0]] : [[0, 0, 1], [0, 1, 0]];

/* ---------- la linterna ---------- */
/* T = {o: [x,y,z] mano, d: dirección, ang: medio ángulo, k: intensidad, recv: lista} → mancha, haz y luz */
function torchCast(T) {
  const d = n3(T.d); let best = Infinity, R = null; for (const q of T.recv) { const s = rayHit(T.o, d, q); if (s < best) { best = s; R = q; } }
  if (!R) return null;
  const P = [T.o[0] + d[0] * best, T.o[1] + d[1] * best, T.o[2] + d[2] * best], [u, v] = recvBasis(R), n = R.t === 'h' ? [0, 1, 0] : R.t === 'vz' ? [0, 0, 1] : [1, 0, 0];
  /* el círculo del cono sobre el plano: se alarga cuanto más rasante llega el rayo */
  const r = best * Math.tan(T.ang ?? .2), cosI = Math.max(.22, Math.abs(d[0] * n[0] + d[1] * n[1] + d[2] * n[2])), pts3 = [];
  /* el eje largo de la elipse va en la dirección del rayo proyectada sobre el plano */
  const dp = [d[0] - n[0] * (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]), d[1] - n[1] * (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]), d[2] - n[2] * (d[0] * n[0] + d[1] * n[1] + d[2] * n[2])], L = Math.hypot(...dp);
  const A = L > 1e-3 ? dp.map(q => q / L) : u, B = [A[1] * n[2] - A[2] * n[1], A[2] * n[0] - A[0] * n[2], A[0] * n[1] - A[1] * n[0]];
  for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, ca = Math.cos(a) * r / cosI, sb = Math.sin(a) * r; pts3.push([P[0] + A[0] * ca + B[0] * sb, P[1] + A[1] * ca + B[1] * sb, P[2] + A[2] * ca + B[2] * sb]); }
  const cl = clipRecv(pts3, R), cn = clipNear(cl.length > 2 ? cl : pts3); if (cn.length < 3) return null;
  return { P, R, dist: best, r, spot: pj3(cn), pts3: cn, o: T.o, k: T.k ?? 1 };
}
/* agujeros y luz cálida de la linterna; el haz en el aire se pinta después del velo (torchBeam) */
function torchLight(C, o = {}) {
  if (!C) return; const k = C.k, s = PS(C.P[2]);
  noxPoly(C.spot, .97 * k); const c = PJ(...C.P); noxCircle(c[0], c[1], C.r * 2.6 * s, .45 * k, .2);
  noxAt(C.o[0], C.o[1], C.o[2], 60, .55 * k, .3);   // el propio Fermín, iluminado por el rebote
  LGT(c[0], c[1], C.r * 2.2 * s, o.col || '255,214,150', .4 * k);
}
function torchBeam(C, o = {}) {
  if (!C || C.o[2] - CAM.z < 15) return; const h = PJ(...C.o), hull = hull2([h].concat(C.spot)), k = C.k * (o.a ?? .16);
  const c = PJ(...C.P), gr = ctx.createLinearGradient(h[0], h[1], c[0], c[1]);
  gr.addColorStop(0, `rgba(255,236,190,${k})`); gr.addColorStop(.7, `rgba(255,226,170,${k * .45})`); gr.addColorStop(1, `rgba(255,226,170,${k * .2})`);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gr; ctx.fill(pPolys([hull])); ctx.restore();
  /* motas de polvo dentro del haz */
  if (o.dust !== false) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const L = C.dist, d = n3([C.P[0] - C.o[0], C.P[1] - C.o[1], C.P[2] - C.o[2]]), tt = T;
    for (let i = 0; i < 70; i++) { const u = hsh(i, 3), rr = C.r * u * Math.sqrt(hsh(i, 4)), a = hsh(i, 5) * TAU + tt * (.2 + hsh(i, 6) * .3), along = (u * L + tt * (6 + hsh(i, 7) * 8)) % L;
      const q = [C.o[0] + d[0] * along + Math.cos(a) * rr * (along / L), C.o[1] + d[1] * along + Math.sin(a) * rr * (along / L) + Math.sin(tt * .7 + i) * 4, C.o[2] + d[2] * along + Math.sin(a + 1) * rr * (along / L)];
      if (q[2] - CAM.z < 20) continue; const p = toPx(PJ(...q)), sz = Math.max(.7, PS(q[2]) * U * .9), al = (.25 + .45 * Math.sin(tt * 3 + i)) * C.k; if (al < .03) continue;
      ctx.fillStyle = `rgba(255,240,210,${al})`; ctx.fillRect(p[0] - sz / 2, p[1] - sz / 2, sz, sz); }
    ctx.restore(); T0(); }
}

/* ---------- la luna por las ventanas ---------- */
/* W_ = {x0, x1, y0, y1, z} (ventana en la fachada, z constante) o {x, z0, z1, y0, y1} (en una pared lateral), con
   parteluces cols × rows. d = dirección de la luz (hacia dentro). Devuelve los vidrios proyectados en pantalla. */
function moonPanes(W_, d, recv) {
  const out = [], cols = W_.cols ?? 2, rows = W_.rows ?? 3, m = W_.m ?? 5, side = W_.x !== undefined && W_.z === undefined;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u0 = i / cols, u1 = (i + 1) / cols, v0 = j / rows, v1 = (j + 1) / rows;
    const pane = side ? [[W_.x, lerp(W_.y0, W_.y1, v0) + m, lerp(W_.z0, W_.z1, u0) + m], [W_.x, lerp(W_.y0, W_.y1, v0) + m, lerp(W_.z0, W_.z1, u1) - m], [W_.x, lerp(W_.y0, W_.y1, v1) - m, lerp(W_.z0, W_.z1, u1) - m], [W_.x, lerp(W_.y0, W_.y1, v1) - m, lerp(W_.z0, W_.z1, u0) + m]]
      : [[lerp(W_.x0, W_.x1, u0) + m, lerp(W_.y0, W_.y1, v0) + m, W_.z], [lerp(W_.x0, W_.x1, u1) - m, lerp(W_.y0, W_.y1, v0) + m, W_.z], [lerp(W_.x0, W_.x1, u1) - m, lerp(W_.y0, W_.y1, v1) - m, W_.z], [lerp(W_.x0, W_.x1, u0) + m, lerp(W_.y0, W_.y1, v1) - m, W_.z]];
    for (const R of recv) {
      const q = pane.map(p => { const s = R.t === 'h' ? (R.y - p[1]) / d[1] : R.t === 'vz' ? (R.z - p[2]) / d[2] : (R.x - p[0]) / d[0]; return [p[0] + d[0] * s, p[1] + d[1] * s, p[2] + d[2] * s, s]; });
      if (q.some(p => !(p[3] > 0) || !isFinite(p[3]))) continue;
      const c = clipRecv(q.map(p => [p[0], p[1], p[2]]), R); if (c.length < 3) continue; const cn = clipNear(c); if (cn.length < 3) continue;
      out.push({ P: pj3(cn), R, s: q[0][3] });
    }
  }
  return out;
}
/* agujeros en el velo + luz azul fría encima (después del velo) */
function moonHoles(list, k) { for (const m of list) noxPoly(m.P, k * clamp(1.15 - m.s / 1400), 1); }
function moonGlow(list, k, col = '160,182,240') { ulPostRun(); if (k < .01) return; ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const m of list) { ctx.fillStyle = `rgba(${col},${k * clamp(1.1 - m.s / 1500)})`; ctx.fill(pPolys([m.P])); } ctx.restore(); }

/* ---------- relámpagos ---------- */
/* lista de tiempos → destello 0..1 (doble parpadeo y cola) */
function flashAt(t, list) { let v = 0; for (const t0 of list) { const a = t - t0; if (a < 0 || a > 1.2) continue; v = Math.max(v, a < .06 ? 1 : a < .12 ? .25 : a < .2 ? .85 : Math.exp(-(a - .2) * 6) * .6); } return v; }

/* ---------- velas y llamas vivas ---------- */
const flick = (t, s) => .82 + .1 * Math.sin(t * 13 + s * 7) + .08 * N2(t * 6 + s * 3, s);
/* una llama de vela en el mundo (x, y = punta del pabilo, z); col del halo; k intensidad */
function candleFlame(t, x, y, z, s, k = 1, o = {}) {
  if (z - CAM.z < 12) return; const f = flick(t, s), p = PJ(x, y, z), sc = PS(z) * (o.size ?? 1), h = 4.2 * sc * f, w = 1.5 * sc, sway = Math.sin(t * 5 + s) * .6 * sc;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(p[0], p[1] - h * .4, 0, p[0], p[1] - h * .4, h * 1.6); gr.addColorStop(0, `rgba(255,220,150,${.5 * k})`); gr.addColorStop(1, 'rgba(255,180,90,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - h * 2, p[1] - h * 2.2, h * 4, h * 4);
  ctx.fillStyle = `rgba(255,236,170,${.95 * k})`; ctx.beginPath(); ctx.moveTo(p[0] - w, p[1]); ctx.quadraticCurveTo(p[0] - w * .9, p[1] - h * .55, p[0] + sway, p[1] - h); ctx.quadraticCurveTo(p[0] + w * .9, p[1] - h * .55, p[0] + w, p[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(110,150,255,${.55 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - h * .08, w * .55, h * .15, 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (o.light !== false) { noxCircle(p[0], p[1] - h * .5, (o.r ?? 150) * PS(z) * f, .7 * k, .15); LGT(p[0], p[1] - h * .5, (o.r ?? 150) * PS(z) * .8, '255,190,110', .32 * k * f); }
}
/* resplandor de fantasma: luz fría que abre el velo y tiñe */
function ghostGlow(x, y, z, k = 1, r = 120) { if (z - CAM.z < 12 || k < .01) return; const p = PJ(x, y, z); noxCircle(p[0], p[1], r * PS(z), .55 * k, .2); LGF(p[0], p[1], r * 1.3 * PS(z), '170,200,255', .2 * k); }

/* =====================================================================
   LUZ CON CUERPO DESPUÉS DEL VELO (pasada de calidad, noviembre de 2026)
   Lo que tiene que verse aunque la sala esté a oscuras (el polvo que brilla en los haces, el brillo de las telarañas, el color de un charco de
   vela, los destellos y las cáusticas del agua) se apunta en NOX.post y se pinta DESPUÉS del velo: moonGlow (que salaShot y los adaptadores
   salaJuego y salaFilm llaman justo después de noxApply) lo vacía al empezar; noxBegin lo limpia en cada cuadro. Son trazos y rellenos
   pequeños en ctx con mezcla 'lighter'; los haces de luna, en cambio, son agujeros en el velo (media resolución, sin otra capa que componer:
   la capa LGT costaba ~4 ms de composición en las salas que no la usaban). Todo es función de t. Nada de esto se apunta desde la fachada
   (o.ext: la luz se saldría de las ventanas) ni dentro de un reflejo (MIR.on). Si quien dibuja la sala no llama a moonGlow, simplemente no sale.
   ===================================================================== */
function ulPost(f) { if (MIR.on || !NOX.post || NOX.post.length > 300) return; NOX.post.push(f); }
function ulPostRun() { const L = NOX.post; if (!L || !L.length) return; NOX.post = []; for (const f of L) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; try { f(ctx); } finally { ctx.restore(); T0(); } } }
/* el haz de luna de una ventana en el aire: el prisma del hueco hasta donde se para (el suelo, la pared del fondo o una lateral), abierto en
   el velo como un agujero suave. W_ como en moonPanes ({x0,x1,y0,y1,z} en la fachada o {x,z0,z1,y0,y1} en una pared lateral); d la dirección
   de la luz; L = {y (suelo), zb (pared del fondo), x0, x1}; k cuánto aclara */
function ulHaz(W_, d, L, k) {
  if (k < .005) return; const side = W_.x !== undefined && W_.z === undefined, m = 6, zn = CAM.z + 30;
  const P = side ? [[W_.x, W_.y0 + m, W_.z0 + m], [W_.x, W_.y0 + m, W_.z1 - m], [W_.x, W_.y1 - m, W_.z1 - m], [W_.x, W_.y1 - m, W_.z0 + m]]
    : [[W_.x0 + m, W_.y0 + m, W_.z], [W_.x1 - m, W_.y0 + m, W_.z], [W_.x1 - m, W_.y1 - m, W_.z], [W_.x0 + m, W_.y1 - m, W_.z]], A = [], B = [];
  for (const p of P) {
    let s1 = d[1] > 1e-3 ? ((L.y ?? 0) - p[1]) / d[1] : 1e5;
    if (L.zb !== undefined && d[2] > 1e-3) s1 = Math.min(s1, (L.zb - p[2]) / d[2]);
    if (L.x1 !== undefined && d[0] > 1e-3) s1 = Math.min(s1, (L.x1 - p[0]) / d[0]);
    if (L.x0 !== undefined && d[0] < -1e-3) s1 = Math.min(s1, (L.x0 - p[0]) / d[0]);
    let s0 = 0; if (p[2] < zn) { if (d[2] < 1e-3) return; s0 = (zn - p[2]) / d[2]; }
    if (!(s1 > s0 + 1)) return;
    A.push([p[0] + d[0] * s0, p[1] + d[1] * s0, p[2] + d[2] * s0]); B.push([p[0] + d[0] * s1, p[1] + d[1] * s1, p[2] + d[2] * s1]);
  }
  if (B.some(q => q[2] < zn)) return;
  noxPoly(hull2(A.concat(B).map(q => PJ(...q))), k, 1);
}
/* el polvo que brilla dentro de los haces: motas de la caja B (dustAmbient) que, vistas hacia atrás por el rayo, caen en un vidrio de alguna
   ventana (y no en un parteluz). Las demás no se ven a oscuras. wins = [[W_, d], …] */
function ulPolvoLuz(t, wins, B, o = {}) {
  const k = o.k ?? 1; if (k < .01) return; const D = [];
  const M = dustAmbient(t, B, o.n ?? 260, o.seed ?? 3), col = o.col || '214,226,255';
  for (const m of M) { if (m.z - CAM.z < 90) continue; let lit = false;
    for (const [W_, d] of wins) { const side = W_.x !== undefined && W_.z === undefined, s = side ? (m.x - W_.x) / d[0] : (m.z - W_.z) / d[2]; if (!(s > 0)) continue;
      const wy = m.y - d[1] * s, wu = side ? m.z - d[2] * s : m.x - d[0] * s, u0 = side ? W_.z0 : W_.x0, u1 = side ? W_.z1 : W_.x1;
      if (wy < W_.y0 || wy > W_.y1 || wu < u0 || wu > u1) continue;
      const fu = ((wu - u0) / (u1 - u0) * (W_.cols ?? 2)) % 1, fv = ((wy - W_.y0) / (W_.y1 - W_.y0) * (W_.rows ?? 3)) % 1; if (fu < .07 || fu > .93 || fv < .06 || fv > .94) continue;
      lit = true; break; }
    if (!lit) continue;
    const a = k * (.3 + .45 * Math.sin(t * 2.6 + m.tw * 40)); if (a < .03) continue;
    const p = PJ(m.x, m.y, m.z); D.push([p[0], p[1], clamp(m.r * PS(m.z) * .55, .7, 1.8), Math.min(1, a)]);
  }
  if (D.length) ulPost(g => { for (const [x, y, r, a] of D) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(x - r, y - r, r * 2, r * 2); } });
}
/* el rebote de la luna: la luz que los charcos del suelo devuelven a la sala. Un solo agujero ancho y suave en el velo (cada agujero grande
   cuesta un relleno de media pantalla), centrado entre donde caen todas las ventanas y un poco por encima del suelo, para que se lean los
   muebles de alrededor. wins = [[W_, d], …]; L = {y, zb, x0, x1} como en ulHaz */
function ulRebote(wins, k, L = {}, r = 420) {
  if (k < .01 || !wins.length) return; const y = L.y ?? 0; let sx = 0, sz = 0;
  for (const [W_, d] of wins) { const side = W_.x !== undefined && W_.z === undefined, c = side ? [W_.x, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2] : [(W_.x0 + W_.x1) / 2, (W_.y0 + W_.y1) / 2, W_.z], s = (y - c[1]) / d[1];
    let x = c[0] + d[0] * s, z = c[2] + d[2] * s; if (L.zb !== undefined) z = Math.min(z, L.zb - 60); if (L.x0 !== undefined) x = Math.max(x, L.x0 + 60); if (L.x1 !== undefined) x = Math.min(x, L.x1 - 60); sx += x; sz += z; }
  noxAt(sx / wins.length, y - 70, sz / wins.length, r, k, .1);
}
/* un charco de luz en una superficie horizontal (y): agujero suave en el velo y el brillo en la capa de luz, aplastado en perspectiva.
   R radio (cm), col color, k fuerza (ya con su parpadeo) */
function ulCharco(x, y, z, R, col, k, kh = .3) {
  if (k < .01 || z - CAM.z < 30) return; const pts = [];
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; pts.push([x + Math.cos(a) * R, y - .3, z + Math.sin(a) * R * .8]); }
  const cn = clipNear(pts, 20); if (cn.length > 2) noxPoly(pj3(cn), kh * k, 1);
  const c = PJ(x, y - .3, z), rx = R * PS(z), sy = clamp(Math.abs(y - CAM.y) / Math.max(60, z - CAM.z), .08, 1);
  ulPost(g => { g.translate(c[0], c[1]); g.scale(1, sy); const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(${col},${.12 * k})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(-rx, -rx, rx * 2, rx * 2); });
}
/* una vela con su charco: la llama (candleFlame), el parpadeo de vela y la luz que cae en lo que tiene debajo (o.suelo: la altura de esa
   superficie; o.rs su radio). k fuerza; o.ext (desde fuera): solo la llama */
function ulVela(t, x, y, z, seed, k = 1, o = {}) {
  if (k < .01) return; candleFlame(t, x, y, z, seed, k, { r: o.r ?? 160, size: o.size });
  if (o.ext || o.suelo === undefined) return; ulCharco(x, o.suelo, z, o.rs ?? 130, '255,190,110', parpadeo(t, seed, 'vela') * k);
}
/* las velas de un candelabro o un aplique (S.flames) con UNA sola luz para todas, que parpadea como una vela: las llamas (candleFlame sin
   luz propia), el agujero cálido en el velo y el LGT; o.suelo/o.rs: además el charco en la superficie de debajo. o.ext: solo las llamas */
function ulLuzVelas(t, S, x, y, z, seed, k, o = {}) {
  if (k < .01) return; const sc = o.sc ?? 1;
  for (const [i, [fx, fy]] of S.flames.entries()) candleFlame(t, x + fx * sc, y + fy * sc, z, seed * 5 + i, k, { light: false, size: o.size ?? .9 });
  if (o.ext || z - CAM.z < 30) return; const f = parpadeo(t, seed, 'vela') * k, p = PJ(x, y - (o.dy ?? 34), z), s = PS(z), R = (o.r ?? 140) * s;
  noxCircle(p[0], p[1], R * (.94 + .06 * f), (o.hk ?? .4) * f, .16); LGT(p[0], p[1], R * .75, '255,186,104', .24 * f);
  if (o.suelo !== undefined) ulCharco(x, o.suelo, z, o.rs ?? 120, '255,190,110', f);
}
