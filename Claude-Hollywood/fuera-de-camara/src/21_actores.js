/* =====================================================================
   FUERA DE CÁMARA · PERSONAJES CON LA LUZ DE LA SALA
   Los sprites son los de siempre (ELENCO), sin tocar ni una celda. Lo que cambia es que cada píxel recibe la luz horneada que hay donde está el
   personaje: seis direcciones (sitioFC.luzEn), una normal sacada de la silueta (el borde izquierdo mira a la izquierda…) y un hilo de contraluz
   en el contorno. Se guarda el resultado: solo se recalcula cuando cambia el cuadro o cambia la luz.

     actorFC(put_, S, t, id, f, x, z, { y, flip, k, pesos, amb, sombra, reflejo, zs, who, a, sq, rot, tinte })
       f: las opciones de cuadro de la ficha · who: a quién le mueve la boca el diálogo (de serie, el id) · f.talk / f.quack se ponen solos
       reflejo: 0…1 en suelos pulidos o hielo
     Guarda la x de pantalla en POS[who] para el bocadillo.
   ===================================================================== */
const NORM_FC = new WeakMap();
/* la normal de cada píxel, sacada de la silueta suavizada; y qué píxel es contorno */
function normFC(c) {
  let N = NORM_FC.get(c); if (N) return N; const w = c.width, h = c.height, d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data, A = new Float32Array((w + 8) * (h + 8)), w2 = w + 8;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) A[(y + 4) * w2 + x + 4] = d[(y * w + x) * 4 + 3] > 40 ? 1 : 0;
  /* altura: silueta desenfocada a varias escalas (abombada) */
  let B = A.slice(); const H_ = new Float32Array(A.length); for (let k = 0; k < 4; k++) { const C = new Float32Array(B.length); for (let y = 1; y < h + 7; y++) for (let x = 1; x < w + 7; x++) { const i = y * w2 + x; C[i] = (B[i] * 2 + B[i - 1] + B[i + 1] + B[i - w2] + B[i + w2]) / 6; } B = C; for (let i = 0; i < H_.length; i++) H_[i] += B[i]; }
  const n = new Float32Array(w * h * 3), e = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y + 4) * w2 + x + 4, k = (y * w + x) * 3; if (!A[i]) continue; const gx = (H_[i - 1] - H_[i + 1]) * 1.5, gy = (H_[i - w2] - H_[i + w2]) * 1.5, m = Math.hypot(gx, gy, 1); n[k] = gx / m; n[k + 1] = gy / m; n[k + 2] = 1 / m;
    e[y * w + x] = (!A[i - 1] ? 1 : 0) | (!A[i + 1] ? 2 : 0) | (!A[i - w2] ? 4 : 0) | (!A[i + w2] ? 8 : 0); }
  N = { n, e, d, w, h }; NORM_FC.set(c, N); return N;
}
const LIT_FC = new Map(); let LITN_FC = 0;
/* la luz de seis lados en niveles (escala de logaritmo): si no cambia de nivel, no se recalcula */
const nivelFC = v => v <= .004 ? 0 : Math.round(Math.log2(v / .004) * 3.2);
function litFC(c, C, o = {}) {
  const flip = !!o.flip; let key = (c._id ??= ++LITN_FC) + (flip ? 'f' : '') + (o.brillo ? 'b' + o.brillo : ''); const Q = new Float32Array(18); for (let i = 0; i < 18; i++) { const q = nivelFC(C[i]); key += ',' + q; Q[i] = q ? .004 * Math.pow(2, q / 3.2) : 0; }
  let r = LIT_FC.get(key); if (r) return r; const N = normFC(c), { w, h, n, e, d } = N, im = new ImageData(w, h), D = im.data;
  /* la paleta manda: la luz se comprime (nadie se queda en negro ni se quema) y conserva su color */
  let med = 0; for (let k = 0; k < 6; k++) med += (Q[k * 3] * .3 + Q[k * 3 + 1] * .55 + Q[k * 3 + 2] * .15) * [.8, .8, 1.1, .35, 2, .2][k] / 5.25; const G = Math.pow(Math.max(.02, med), -.42) * 1.12;
  const AM = [0, 1, 2].map(k => (Q[k] + Q[3 + k] + Q[6 + k] + Q[12 + k]) * .27); const xm = flip ? 1 : 0, xp = flip ? 0 : 1, L = [0, 0, 0];
  for (let i = 0; i < w * h; i++) { const a = d[i * 4 + 3]; if (!a) continue; const nx = n[i * 3], ny = n[i * 3 + 1], nz = n[i * 3 + 2], ex = e[i], x2 = nx * nx, y2 = ny * ny, z2 = nz * nz, sx = nx < 0 ? xm : xp, sy = ny < 0 ? 2 : 3, r0 = d[i * 4], g0 = d[i * 4 + 1], b0 = d[i * 4 + 2], osc = r0 + g0 + b0 < 130;
    for (let k = 0; k < 3; k++) L[k] = (Q[sx * 3 + k] * x2 + Q[sy * 3 + k] * y2 + Q[12 + k] * z2) * .72 + (Q[k] + Q[3 + k] + Q[6 + k] + Q[9 + k] + Q[12 + k]) * .056;
    let rim = [0, 0, 0]; if (ex) for (let k = 0; k < 3; k++) { let q = Math.max(0, Q[15 + k] - AM[k]) * .35; if (ex & 1) q += Math.max(0, Q[xm * 3 + k] - AM[k]) * .8; if (ex & 2) q += Math.max(0, Q[xp * 3 + k] - AM[k]) * .8; if (ex & 4) q += Math.max(0, Q[6 + k] - AM[k]) * .35; rim[k] = q * (osc ? .13 : .3); }
    const base = [LIN_FC[r0], LIN_FC[g0], LIN_FC[b0]];
    for (let k = 0; k < 3; k++) D[i * 4 + k] = tonoFC((base[k] * L[k] * 1.8 + (rim[k] * (.35 + base[k])) * (osc ? 1 : .8)) * G * (o.brillo ?? 1)); D[i * 4 + 3] = a; }
  r = mk(w, h); r.getContext('2d').putImageData(im, 0, 0); r.foot = c.foot; if (LIT_FC.size > 1600) { let k = 0; for (const q of LIT_FC.keys()) { LIT_FC.delete(q); if (++k > 500) break; } } LIT_FC.set(key, r); return r;
}
const GHOST_FC = new Set(['rosaura', 'evaristo', 'pituca']);
/* la sombra: una mancha blanda en el suelo, estirada hacia donde no viene la luz */
let SOM_FC = null;
function sombraFC(x, y, z, w, C, a = 1) {
  if (!SOM_FC) { SOM_FC = mk(64, 64); const g = SOM_FC.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(8,6,18,1)'); q.addColorStop(.45, 'rgba(8,6,18,.72)'); q.addColorStop(1, 'rgba(8,6,18,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }
  if (z - CAM.z < 20) return; const lu = i => C[i * 3] * .3 + C[i * 3 + 1] * .55 + C[i * 3 + 2] * .15, T = lu(0) + lu(1) + lu(2) + lu(4) + lu(5) + .001, dx = (lu(0) - lu(1)) / T, dz = (lu(4) - lu(5)) / T; const k = PS(z) * U;
  const D = [[0, 0, .55, .62], [dx * w * 1.1, dz * w * .8, .8, .34]]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [ox, oz, s, al] of D) { const p = toPx(PJ(x + ox, -y, z + oz)), dy = Math.abs(CAM.y + y) / Math.max(30, z - CAM.z), rx = w * s * k * (1 + Math.abs(ox) / w * .5), ry = Math.max(2, rx * clamp(dy, .1, .6)); ctx.globalAlpha = al * a; ctx.drawImage(SOM_FC, p[0] - rx, p[1] - ry, rx * 2, ry * 2); } ctx.restore(); T0();
}
/* el personaje, dibujado ya (sin lista de profundidad) */
function actorYaFC(c, C, x, y, z, o) {
  const cell = Math.max(1, Math.round((o.cell ?? 3) * PS(z) * U)), [fx, fy] = pxFoot(x, y, z), L = o.sinLuz ? c : litFC(c, C, { flip: o.flip, brillo: o.brillo });
  if (o.reflejo) { const [, fs] = pxFoot(x, o.suelo ?? 0, z), up = fs - fy; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const sx = o.flip ? -1 : 1, cx = (c.foot ?? c.width / 2) + .5, x0 = Math.round(fx - cx * cell * sx); for (let r = 0; r < c.height; r += 1) { const a = o.reflejo * Math.pow(1 - r / c.height, 1.4); if (a < .015) break; ctx.globalAlpha = a; ctx.save(); ctx.translate(x0, Math.round(fs + up + r * cell)); ctx.scale(sx, 1); ctx.drawImage(L, 0, c.height - 1 - r, c.width, 1, 0, 0, c.width * cell, cell); ctx.restore(); } ctx.restore(); T0(); }
  pxBlit(L, fx, fy, cell, o); return { fx, fy, cell, c: L };
}
function actorFC(put_, S, t, id, f = {}, x = 0, z = 400, o = {}) {
  const who = o.who ?? id, E = ELENCO[id]; let y = o.y ?? 0; const g = GHOST_FC.has(id), h = o.mudo ? false : hablaFC(who), F = { ...f }; if (F.blink === undefined && !F.sleep && !F.happy) { if (blinkFC(t, x * .013 + z * .007 + id.length)) F.blink = true; }
  if (h) { if (id === 'ramiro') F.quack = true; else if (id === 'ramiroKF') F.beak = 1; else F.talk = true; } if (id === 'ramiro' && F.spy === undefined && !F.chick) F.spy = true; if (id === 'ramiro') F.feet = F.feet ?? true;
  if (g) { F.ph = Math.floor(t * 6) % 4; y += 14 + Math.sin(t * 2.4 + x) * 4; }
  const c = elencoCanvas(id, F), cell = (E.cell ?? 3) * (o.k ?? 1); if (z - CAM.z > 15) { const p = PJ(x, -(y || 0), z); POS[who] = p[0]; }
  if (z - CAM.z < 15) return null; const C = Float32Array.from(o.luz || S.luzEn(x, -y - c.height * cell * .5, z - 6, o.pesos)); if (o.tinte) for (let i = 0; i < 18; i++) C[i] *= o.tinte[i % 3]; const w = c.width * cell * .42;
  if (o.sombra !== 0) put_(o.zsombra ?? 4.9e4, () => sombraFC(x, o.suelo ?? 0, z, w, C, (o.sombra ?? 1) * clamp(1 - (y - (o.suelo ?? 0)) / 140)));
  put_(o.zs ?? z, () => { if (o.antes) o.antes(); const r = actorYaFC(c, C, x, y, z, { ...o, cell }); if (o.luego) o.luego(r); });
  return { c, C, cell, alto: c.height * cell };
}
/* un personaje de SKI: vista, animación y tiempo del rig de siempre (ski/src/ski.js), con la luz de la sala */
function rigFC(put_, S, t, c, x, z, o = {}) { let y = o.y ?? 0; const cell = (o.cell ?? 2.6) * (o.k ?? 1); if (z - CAM.z < 15) return null; if (o.who) POS[o.who] = PJ(x, -y, z)[0]; const C = Float32Array.from(o.luz || S.luzEn(x, -y - c.height * cell * .5, z - 6, o.pesos)); if (o.sombra !== 0) put_(4.9e4, () => sombraFC(x, 0, z, (o.anchoSombra ?? 46), C, (o.sombra ?? 1) * clamp(1 - y / 140))); put_(o.zs ?? z, () => { const r = actorYaFC(c, C, x, y, z, { ...o, cell }); if (o.luego) o.luego(r); }); return { c, C, cell }; }
