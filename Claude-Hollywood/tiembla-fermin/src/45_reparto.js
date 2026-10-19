/* =====================================================================
   ¡TIEMBLA, FERMÍN! · EL REPARTO EN ESCENA: rutas, temblor, linterna, fantasmas y el plano de una sala
   Todo es función del tiempo: una ruta es una lista de puntos [t, x, z, y?] y se interpola entre ellos.
   ===================================================================== */
const seg = (t, a, b) => clamp((t - a) / (b - a));
const hop = (u, h) => Math.sin(clamp(u) * PI) * h;
/* cámara por tramos: [t, {x, y, z, zoom, ty}] con interpolación suave; {cut: true} salta sin transición */
function camKeys(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { if (B.cut) return A; const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } }
  return K[K.length - 1][1];
}
/* encuadre: cámara a distancia d delante del sujeto (x, z), a la altura cy, con el punto (x, ys, z) a la altura sy de la pantalla
   (sy en unidades: 0 = centro, +500 = borde de abajo). Así el personaje nunca se sale por abajo al acercar la cámara. */
function encuadre(x, z, d, o = {}) { const zoom = o.zoom ?? 1, cy = o.cy ?? -150, ys = o.ys ?? -55, sy = o.sy ?? 100, s = FOC * zoom / d; return { x: x + (o.dx ?? 0), y: cy, z: z - d, zoom, ty: sy - (ys - cy) * s, ...(o.cut ? { cut: true } : {}) }; }
/* ruta: [[t, x, z, y], …] → posición, si se mueve y hacia dónde */
function route(t, P) {
  if (t <= P[0][0]) return { x: P[0][1], z: P[0][2], y: P[0][3] ?? 0, moving: false, dir: 1 };
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]), mv = Math.hypot(b[1] - a[1], b[2] - a[2]) > 1; return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), moving: mv, dir: b[1] - a[1] < -1 ? -1 : b[1] - a[1] > 1 ? 1 : 0, u, i }; } }
  const L = P[P.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, moving: false, dir: 0 };
}
const legs = (t, k = 1) => { const st = Math.floor(t * 8 * k); return { legL: st % 2 ? 2 : 0, legR: st % 2 ? 0 : 2 }; };
/* el temblor de Fermín (cm): más fuerte cuanto más miedo */
const trem = (t, k) => k ? (Math.sin(t * 61) * 1.4 + Math.sin(t * 37.3) * .8) * k : 0;
/* la bolsa de la aspiradora con Pituca dentro: brilla rosa y se retuerce */
function bagDraw(t, x, y, z, k = 1) {
  if (z - CAM.z < 15) return; const p = PJ(x, y, z), s = PS(z), w = Math.sin(t * 7) * .12, R = 15 * s;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(w); ctx.fillStyle = 'rgb(206,168,190)'; ctx.beginPath(); ctx.ellipse(0, 0, R * (1 + .08 * Math.sin(t * 9)), R * 1.2, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(90,80,60,.6)'; ctx.lineWidth = Math.max(.6, 1.2 * s); for (let k2 = -2; k2 <= 2; k2++) { ctx.beginPath(); ctx.moveTo(k2 * 6 * s, -R); ctx.lineTo(k2 * 5 * s, R); ctx.stroke(); }
  ctx.fillStyle = 'rgb(80,70,60)'; ctx.fillRect(-6 * s, -R * 1.3, 12 * s, 6 * s);
  ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 2.4); gr.addColorStop(0, `rgba(255,140,200,${.3 * k})`); gr.addColorStop(1, 'rgba(255,140,200,0)'); ctx.fillStyle = gr; ctx.fillRect(-R * 2.4, -R * 2.4, R * 4.8, R * 4.8); ctx.restore();
  noxCircle(p[0], p[1], 60 * s, .3 * k, .2); LGF(p[0], p[1], 80 * s, '255,140,200', .12 * k);
}
/* Fermín en el mundo. B = {x, z, y (altura sobre el suelo), f (cuadro), flip, crop, rot, sq, a, hide, fear (temblor), bag} */
function ferPut(t, B, o = {}) {
  if (!B || B.hide) return;
  put(B.z + (o.dz ?? 0), () => { const x = B.x + trem(t, B.fear ?? 0); if (!B.noShadow && !B.swim) pxShadow('fermin', x, B.z, B.y || 0);
    pxDraw('fermin', B.f || {}, x, B.y || 0, B.z, { flip: B.flip, crop: B.crop, rot: B.rot, sq: B.sq, a: B.a });
    if (B.bag) bagDraw(t, x + (B.flip ? 46 : -46), -(B.y || 0) - 34, B.z - 2, B.bag); });
}
/* la linterna de Fermín: sale de la mano (derecha, o izquierda si mira a la izquierda) en la dirección (yaw, pitch) */
function ferTorch(B, aim, recv) {
  if (!B || B.hide || !aim) return null; const s = B.flip ? -1 : 1, o = [B.x + s * 56, -(B.y || 0) - 37, B.z], yaw = aim[0], pitch = aim[1];
  return torchCast({ o, d: [Math.sin(yaw), pitch, Math.cos(yaw)], ang: .19, k: aim[2] ?? 1, recv });
}
/* un fantasma: G = {x, z, y (altura del pie sobre el suelo), f, a, flip, sx (estirado)} */
function ghostPut(t, id, G, o = {}) {
  if (!G || G.hide) return; const ph = Math.floor(t * 6 + (G.seed || 0)) % 4, bob = Math.sin(t * 2.2 + (G.seed || 0)) * 6, y = (G.y ?? 20) + bob;
  put(G.z + (o.dz ?? 0), () => { if ((G.a ?? 1) < .02) return; pxDraw(id, { ph, ...(G.f || {}) }, G.x, y, G.z, { flip: G.flip, a: (G.a ?? 1) * .92, sq: G.sq }); });
  ghostGlow(G.x, -y - 60, G.z, (G.a ?? 1) * (G.glow ?? 1), 140);
}
/* plano de una sala de la mansión con la noche, la luna, la linterna y los relámpagos.
   o = {room: opciones de la sala, cast(t), torch: [B, aim], flash, night, moon, tone} */
const SALAS = {
  ves: { draw: drawVestibulo, recv: () => vesRecv(), moon: () => { const M = []; for (const W_ of VES_WIN) M.push(...moonPanes(W_, VES_MOON, vesMoonRecv())); return M; } },
  bib: { draw: drawBiblioteca, recv: () => bibRecv(), moon: () => bibMoon() },
  com: { draw: drawComedor, recv: () => comRecv(), moon: () => comMoon() },
  mus: { draw: drawMusica, recv: () => musRecv(), moon: () => musMoon() },
  gal: { draw: drawGaleria, recv: () => galRecv(), moon: () => galMoon() },
  alc: { draw: drawAlcoba, recv: () => alcRecv(), moon: () => alcMoon() },
  sot: { draw: drawSotano, recv: () => sotRecv(), moon: () => [] },
  casa: { draw: drawCasa, recv: () => roomRecv(CASA), moon: () => [] },
};
function salaShot(t, id, cam, o = {}) {
  const S = SALAS[id], fl = o.flash ?? 0; camSet(cam); black(); lightsBegin(); noxBegin();
  S.draw(t, o.room || {});
  if (o.cast) o.cast(t);
  const C = o.torch ? ferTorch(o.torch[0], o.torch[1], S.recv()) : null; torchLight(C);
  const M = o.moon === false ? [] : S.moon(); moonHoles(M, (o.moonK ?? .7) * (1 + fl));
  flush(); noxApply((o.night ?? .9) * (1 - .85 * fl)); lightsComp(0); moonGlow(M, (o.moonG ?? .14) * (1 + 2 * fl)); torchBeam(C); lightsComp(1);
  if (o.after) o.after(t);
  postFx(t, { tone: o.tone || [214, 216, 240], vig: .74 });
  if (fl > 0) fadeTo('rgba(230,236,255,1)', fl * .3);
}
function black() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* letrero gigante en pantalla (¡PUM!, ¡CHOMP!, ¡BUUU!) con temblor */
function bigWord(s, t, t0, t1, col = '#fff', o = {}) {
  if (t < t0 || t > t1) return; const a = clamp((t - t0) / .08) * clamp((t1 - t) / .25), k = 1 + .25 * Math.exp(-(t - t0) * 9), p = Math.max(4, Math.round(H / (o.size ?? 60) * k));
  const w = s.length * 6 * p; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const x = Math.round(W / 2 - w / 2 + (o.dx ?? 0) * W), y = Math.round(H * (o.y ?? .42) - 5.5 * p);
  pxText(ctx, s, x + p, y + p, p, '#000'); pxText(ctx, s, x, y, p, col, { shake: Math.floor(t * 18) }); ctx.restore(); T0();
}
