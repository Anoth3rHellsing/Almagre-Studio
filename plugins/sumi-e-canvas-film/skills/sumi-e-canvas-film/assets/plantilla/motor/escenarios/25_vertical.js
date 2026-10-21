/* =====================================================================
   ESCENARIOS · VERTICAL (9:16) Y CLIPS PARA MÓVIL
   Si el lienzo es más alto que ancho (Reels, Shorts, TikTok), la película se dibuja igual, en 3D y a resolución
   completa, pero cada plano se reencuadra: la ventana vertical se desliza dentro del encuadre 16:9 original
   (nunca sale de él, así no aparece decorado sin construir) y sigue a quien habla. Si dos personajes caben juntos,
   centra la pareja; si no, corta de uno a otro como plano y contraplano.
     · pxDraw anota dónde se dibuja cada personaje (pies, en el mundo);
     · camSet desplaza la imagen (CAM.tx) hacia el foco, con las posiciones del pase anterior;
     · en un corte de plano (otros personajes u otra cámara) el fotograma se dibuja dos veces para no
       encuadrar con las posiciones de la escena anterior;
     · quién habla sale de la lista de diálogos que la película pasa a dlgDraw.
   CLIP = {t0, t1, title, film} (lo pone herramientas/video.py): rótulo de gancho al principio y tarjeta final.
   ===================================================================== */
const VERT = { reg: {}, prev: {}, cam0: null, camPrev: null, last: null, speaker: null, D: null };
const vertOn = () => W < H * .9;
let CLIP = null;
const pxDrawH = pxDraw;
pxDraw = function (id, f, x, y, z, o = {}) { if (vertOn() && !o.noVert) VERT.reg[id] = [x, y, z]; return pxDrawH(id, f, x, y, z, o); };
const camSetH = camSet;
camSet = function (o) {
  camSetH(o); if (!vertOn()) return;
  if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom];
  vertReframe();
};
/* desplaza la imagen hacia el foco; HW = medio ancho del encuadre 16:9 original en unidades de pantalla */
function vertReframe() {
  const hw = SW / 2, HW = 1000 * 16 / 9 / 2, lim = Math.max(0, HW - hw), vis = [];
  for (const id in VERT.prev) { const [x, , z] = VERT.prev[id]; if (z - CAM.z < 15) continue; const sx = (x - CAM.x) * PS(z) + CAM.tx; if (Math.abs(sx) <= HW + 40) vis.push({ id, sx }); }
  if (!vis.length) return;
  let f = vis.find(v => v.id === VERT.speaker) || vis.find(v => v.id === VERT.last);
  if (!f) f = vis.reduce((a, b) => Math.abs(b.sx) < Math.abs(a.sx) ? b : a);
  VERT.last = f.id;
  let cx = f.sx;
  const near = vis.filter(v => v !== f).sort((a, b) => Math.abs(a.sx - f.sx) - Math.abs(b.sx - f.sx))[0];
  if (near && Math.abs(near.sx - f.sx) < hw * 1.3) cx = (near.sx + f.sx) / 2;
  CAM.tx -= clamp(cx, -lim, lim);
}
/* ¿hubo corte? otra cámara u otros personajes respecto al fotograma anterior */
function vertCut() {
  const a = VERT.cam0, b = VERT.camPrev; if (!a || !b) return true;
  if (Math.abs(a[0] - b[0]) > 220 || Math.abs(a[1] - b[1]) > 220 || Math.abs(Math.log(a[2] / b[2])) > .15) return true;
  const ka = Object.keys(VERT.reg), kb = Object.keys(VERT.prev); if (ka.length !== kb.length) return true;
  for (const k of ka) { const p = VERT.reg[k], q = VERT.prev[k]; if (!q || Math.abs(p[0] - q[0]) + Math.abs(p[2] - q[2]) > 160) return true; }
  return false;
}
function vertSpeaker(t) { const D = VERT.D; if (!D) return null; const d = D.find(q => t >= q.t - .3 && t < q.end); return d ? d.who : null; }
/* ---------- planos que no se reencuadran (títulos): el 16:9 entero, centrado, sobre su propia imagen difuminada ----------
   Se encajan los capítulos llamados «Títulos» y los tramos de FILM.vertFit = [[t0, t1], …]. El difuminado sale de reducir
   la imagen y volver a ampliarla (sin ctx.filter, que no se usa en cada fotograma). */
function vertFitNow(t) {
  for (const [a, b] of FILM.vertFit || []) if (t >= a && t < b) return true;
  const C = FILM.CHAPTERS || [];
  for (let i = 0; i < C.length; i++) if (/^t[ií]tulos$/i.test(C[i][1]) && t >= C[i][0] && t < (C[i + 1] ? C[i + 1][0] : FILM.DUR)) return true;
  return false;
}
let VFIT = null;
function vertFitDraw(t, ticks) {
  const H0 = H, U0 = U, SW0 = SW, h = Math.round(W * 9 / 16);
  H = h; U = H / 1000; SW = W / U;
  try { drawFrameH(t, ticks); } finally { H = H0; U = U0; SW = SW0; }
  if (!VFIT || VFIT.width !== W || VFIT.height !== h) { VFIT = mk(W, h); VFIT.small = mk(Math.ceil(W / 28), Math.ceil(h / 28)); }
  const g = VFIT.getContext('2d'); g.clearRect(0, 0, W, h); g.drawImage(cv, 0, 0, W, h, 0, 0, W, h);
  VFIT.small.getContext('2d').drawImage(VFIT, 0, 0, VFIT.small.width, VFIT.small.height);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  const bw = H0 * 16 / 9; ctx.drawImage(VFIT.small, (W - bw) / 2, 0, bw, H0); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(0, 0, W, H0);
  ctx.drawImage(VFIT, 0, Math.round((H0 - h) / 2)); ctx.restore(); T0();
}
const drawFrameH = drawFrame;
drawFrame = function (t, ticks) {
  if (vertOn() && vertFitNow(t)) { vertFitDraw(t, ticks); VERT.camPrev = null; VERT.prev = {}; }
  else if (vertOn()) {
    VERT.speaker = vertSpeaker(t); VERT.reg = {}; VERT.cam0 = null;
    drawFrameH(t, ticks);
    if (vertCut()) { VERT.prev = VERT.reg; VERT.reg = {}; VERT.cam0 = null; drawFrameH(t, 0); }
    VERT.prev = VERT.reg; VERT.camPrev = VERT.cam0;
  } else drawFrameH(t, ticks);
  if (CLIP) clipDraw(t);
};
/* ---------- rótulos de un clip ---------- */
/* una caja de pixel art centrada: las nb primeras líneas en grande (el título), el resto en pequeño (la película) */
function clipBox(lines, nb, y, p, cols, a) {
  const sz = i => i < nb ? 2 : 1, w = Math.max(...lines.map((s, i) => s.length * 6 * p * sz(i))) + 16 * p, h = lines.reduce((s, _, i) => s + (i < nb ? 20 : 13) * p, 0) + 12 * p, x = Math.round((W - w) / 2);
  const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a;
  g.fillStyle = 'rgba(0,0,0,.92)'; g.fillRect(x, y, w, h); g.fillStyle = '#fff'; const bd = p * 2; g.fillRect(x, y, w, bd); g.fillRect(x, y + h - bd, w, bd); g.fillRect(x, y, bd, h); g.fillRect(x + w - bd, y, bd, h);
  let yy = y + 7 * p; lines.forEach((s, i) => { pxText(g, s, x + 8 * p, yy, p * sz(i), cols[i] || '#fff'); yy += (i < nb ? 20 : 13) * p; });
  g.restore(); T0();
}
function clipDraw(t) {
  const C = CLIP, v = vertOn(), p = Math.max(2, Math.round(Math.min(H / 260, W / (v ? 170 : 300)))), maxc = Math.floor((W * .92 - 16 * p) / (12 * p)), film = C.film ? [C.film] : [], y = Math.round(H * (v ? .1 : .08));
  if (C.title && t < C.t0 + 3.2) { const L = dlgWrap(C.title.toUpperCase(), maxc); clipBox(L.concat(film), L.length, y, p, L.map(() => '#ffd84a'), clamp((C.t0 + 3.2 - t) / .4)); }
  if (C.t1 && t > C.t1 - 2.4) {
    const L = dlgWrap('EPISODIO COMPLETO', maxc); clipBox(L.concat(film), L.length, y, p, L.map(() => '#7af0d0'), clamp((t - (C.t1 - 2.4)) / .3));
    if (t > C.t1 - .45) fadeTo('#000', (t - (C.t1 - .45)) / .45);
  }
}
