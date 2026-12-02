/* =====================================================================
   ALTA VOZ · LAS PROMOS DEL ESTRENO · LO COMÚN (sufijo PRM). Ver COMO.md.
   Una promo es un montaje vertical (9:16) de SEGMENTOS, uno detrás de otro en la línea de tiempo de la promo:
     · un plano de la película: { s0, s1, film: [a, b] (segundos de película), fn: sceneXxxAV, plan: ft => encuadre | null, son, lineas }
       se dibuja a la hora de la película (ft = t − s0 + a), reencuadrado en vertical; con su sonido y sus diálogos movidos a la hora de la promo;
     · un dibujo propio: { s0, s1, draw: (u, t) => … }  (u = segundos desde s0).
   PROMOS[N] = { DUR, segs, CHAPTERS?, son(E), lechos(t), encima(t), vol }  y src/99_film.js lo convierte en FILM.
   Todo es función del tiempo; nunca ctx.filter por cuadro.
   ===================================================================== */
const PROMOS = {};
const kPRM = () => W / 562;
/* ---------- las escenas miraban el guion de la película (DLG): aquí DLG es el de la promo, así que las bocas leen DLG_PELI ---------- */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
hablaPico = function (who, t) { for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
habla = function (who, t) { for (const d of DLG_PELI) if (d.who === who && d.end != null && t >= d.t && t < d.end) return true; return false; };
juntaTurnoCB = function (t, S) { const L = DLG_PELI.filter(d => d.who === 'junta' && d.t >= S.A && d.t < S.END); for (let i = 0; i < L.length; i++) if (t >= L[i].t - .1 && t < L[i].end + .2) return JUNTA_TURNO_CB[i] ?? i % 3; return -1; };
/* ---------- los planos de cada escena, por su nombre (para decidir el encuadre de cada plano) ---------- */
const planoCiePRM = ft => ciePlanoAV(ciePlanosCieAV(cieTiemposAV()), ft, AVCIE.END).n;
const planoCupPRM = ft => cupPlanoAV(ft, cupTiemposAV()).n;
const planoBarPRM = ft => dyuCorteAV(ft, dyuTiemposAV().K, AVBAR.END).n;
/* =====================================================================
   EL REENCUADRE VERTICAL (el del short): la cámara de la película se corre CAMDX (cm), se acerca o se aleja (CAMZK) y sube o baja (CAMTY).
   Cada personaje anota dónde está al dibujarse (pxDraw, posMark, el abrazo, la punta del fuego); el plano se dibuja dos veces: una para saber y
   otra encuadrada. ENCUADRES (plan): null = el de la película · número = dx en cm · { s: id, ox, zk, yPant, alto, otro } = centrado en él ·
   { m: [ids], margen, max, yPant } = que quepan todos · { x, z } = centrado en ese punto del mundo · { dx, zk, ty } = a mano
   ===================================================================== */
const psPRM = z => CAMZM_PRM * FOC / Math.max(1, z - CAMZ_PRM);
let CAMDX_PRM = 0, CAMZK_PRM = 1, CAMTY_PRM = 0, CAMX_PRM = 0, CAMY_PRM = -150, CAMZ_PRM = 0, CAMZM_PRM = 1, CAMTX_PRM = 0, CAMTY0_PRM = 0, POSX_PRM = {}, POSZ_PRM = {}, POSY_PRM = {};
{ const camSet0 = camSet; camSet = function (o) { CAMX_PRM = o.x ?? 0; CAMY_PRM = o.y ?? -150; CAMZ_PRM = o.z ?? 0; CAMZM_PRM = o.zoom ?? 1; CAMTX_PRM = o.tx ?? 0; CAMTY0_PRM = o.ty ?? 0;
  camSet0(CAMDX_PRM || CAMZK_PRM !== 1 || CAMTY_PRM ? { ...o, x: (o.x ?? 0) + CAMDX_PRM, zoom: (o.zoom ?? 1) * CAMZK_PRM, ty: (o.ty ?? 0) * CAMZK_PRM + CAMTY_PRM, tx: (o.tx ?? 0) * CAMZK_PRM } : o); }; }
const relPRM = (x, z) => x - CAMX_PRM + CAMTX_PRM / Math.max(.05, psPRM(z));
const basePRM = id => { const m = /^([a-z]+?)(?:[A-Z].*|\d+)$/.exec(id || ''); return m ? m[1] : id; };
/* anota a alguien (el primero que se dibuja con ese nombre) si sale en el plano horizontal de la película. Las promos pueden llamarla
   desde sus propios envoltorios para seguir otra cosa (una bocina, un objeto) */
function anotaPRM(id, x, z, y = 0) { if (!(z - CAMZ_PRM > 15) || !isFinite(x) || !isFinite(z)) return; if (Math.abs(relPRM(x, z)) > 889 / Math.max(.05, psPRM(z))) return;
  for (const k of new Set([id, basePRM(id)])) if (POSX_PRM[k] == null) { POSX_PRM[k] = x; POSZ_PRM[k] = z; POSY_PRM[k] = isFinite(y) ? y : 0; } }
const pantYPRM = (id, alto = 25) => (-(POSY_PRM[id] + alto) - CAMY_PRM) * psPRM(POSZ_PRM[id]) + CAMTY0_PRM;
{ const pd0 = pxDraw; pxDraw = function (id, f, x, y, z, o = {}) { anotaPRM(id, x, z, y); return pd0(id, f, x, y, z, o); };
  const pm0 = posMark; posMark = function (who, x, y, z, h) { anotaPRM(who, x, z, y); return pm0(who, x, y, z, h); };
  const ab0 = mnaAbrazoAV; mnaAbrazoAV = function (put_, t, x, z, u, o = {}) { anotaPRM('rosa', x, z); anotaPRM('ramiro', x + MNA_AV.ABR + (o.dx ?? 0), z - 3); return ab0(put_, t, x, z, u, o); };
  const cu0 = cupulaAV; cupulaAV = function (t, o = {}) { const R = cu0(t, o); if (R && R.frente) anotaPRM('llama', R.frente[0], R.frente[2]); return R; }; }
function encuadrePRM(pl) { if (pl.dx != null) return [pl.dx, pl.zk ?? 1, pl.ty ?? 0]; if (pl.x != null) return [relPRM(pl.x, pl.z ?? 500), pl.zk ?? 1, pl.ty ?? 0];
  let p = pl; if (p.s != null && POSX_PRM[p.s] == null) p = p.otro || {};
  const rel = id => relPRM(POSX_PRM[id], POSZ_PRM[id]), vy = (ids, k) => p.yPant == null ? (p.ty ?? 0) : p.yPant - k * ids.reduce((s, id) => s + pantYPRM(id, p.alto ?? 25), 0) / ids.length;
  if (p.s != null) { const k = p.zk ?? 1; return [rel(p.s) + (p.ox ?? 0), k, vy([p.s], k)]; }
  const A = (p.m || []).filter(id => POSX_PRM[id] != null);
  if (A.length === 1) { const k = p.zk ?? 1; return [rel(A[0]) + (p.ox ?? 0), k, vy(A, k)]; }
  if (A.length >= 2) { const xs = A.map(rel), a = Math.min(...xs), b = Math.max(...xs), zm = A.reduce((s, id) => s + POSZ_PRM[id], 0) / A.length, cabe = 562 / Math.max(.1, psPRM(zm)), k = Math.min(p.max ?? 1, cabe / (b - a + (p.margen ?? 84)));
    return [(a + b) / 2 + (p.ox ?? 0), k, p.yPant != null ? vy(A, k) : k < .999 ? (p.ty ?? -64) * (1 - k) / .4 : 0]; }
  return [0, 1, 0]; }
/* PLANO DE LA PELÍCULA: dibuja fn (una escena, sceneXxxAV) a la hora de película ft, con el encuadre pl (o null: el de la película) */
function planoPRM(fn, ft, pl = null) { if (typeof window !== 'undefined' && window.DXP !== undefined) pl = window.DXP;
  CAMDX_PRM = 0; CAMZK_PRM = 1; CAMTY_PRM = 0; POSX_PRM = {}; POSZ_PRM = {}; POSY_PRM = {};
  if (pl !== null && typeof pl !== 'number') fn(ft);
  if (window.__notas) window.__notas.push({ ft, cam: [CAMX_PRM, CAMZ_PRM, CAMZM_PRM, CAMTX_PRM], pos: Object.keys(POSX_PRM).map(k => [k, Math.round(relPRM(POSX_PRM[k], POSZ_PRM[k])), Math.round(POSZ_PRM[k])]) });
  const [dx, zk, ty] = pl === null ? [0, 1, 0] : typeof pl === 'number' ? [pl, 1, 0] : encuadrePRM(pl);
  CAMDX_PRM = dx; CAMZK_PRM = zk; CAMTY_PRM = ty ?? 0; POSX_PRM = {}; POSZ_PRM = {}; POSY_PRM = {}; T_TP = ft;
  try { fn(ft); } finally { CAMDX_PRM = 0; CAMZK_PRM = 1; CAMTY_PRM = 0; } }
/* =====================================================================
   RÓTULOS, VELAS, HALOS, LED, TELETIPO (en pantalla; los tamaños, por el ancho: kPRM() = W / 562)
   ===================================================================== */
/* un rótulo de Bebas con borde oscuro que entra de golpe (u: 0…1). o: x, a, borde, trazo, brillo, peso, fuente, sombra */
function rotuloPRM(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kPRM(), sc = 1 + (1 - u) * .22; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(u * 1.6) * (o.a ?? 1); ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc);
  ctx.font = `${o.peso ?? ''} ${px * k}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.sombra !== false) { ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillText(txt, px * k * .05, px * k * .06); }
  ctx.lineWidth = (o.borde ?? 11) * k; ctx.strokeStyle = o.trazo ?? 'rgb(8,9,16)'; ctx.strokeText(txt, 0, 0);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * k * .4; } ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
const haloPRM = (x, y, r, col, a) => { if (a <= .001) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* una vela vertical: de c0 (en y0) a c1 (en y1), a todo el ancho */
function velaPRM(c0, c1, y0 = 0, y1 = H) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); ctx.restore(); T0(); }
/* EL LETRERO DE LED de los títulos (las letras de TIT_AV, de cinco por siete; solo hay A L T V O Z): una línea centrada en (cx, cy), paso en px.
   o.u (0…1: letras encendidas, de izquierda a derecha) · o.golpe (0…1: destello) · o.rejilla (los LED apagados) · o.a · o.r (radio, del paso) */
function ledPRM(txt, cx, cy, pitch, o = {}) { const G = TIT_AV.GLIFOS, L = TIT_AV.LED, letras = [...txt], n = letras.filter(c => c !== ' ').length, cols = letras.reduce((s, c) => s + (c === ' ' ? 3 : 6), 0) - 1;
  const x0 = cx - (cols - 1) * pitch / 2, y0 = cy - 3 * pitch, rd = pitch * (o.r ?? .42), golpe = clamp(o.golpe ?? 0), a0 = o.a ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (o.rejilla) { ctx.fillStyle = `rgba(60,84,72,${.3 * a0})`; for (let c = -1; c <= cols; c++) for (let r = -1; r <= 7; r++) { ctx.beginPath(); ctx.arc(x0 + c * pitch, y0 + r * pitch, rd * .62, 0, TAU); ctx.fill(); } }
  ctx.globalCompositeOperation = 'lighter'; let col = 0, k = 0;
  for (const ch of letras) { if (ch === ' ') { col += 3; continue; } const on = clamp((o.u ?? 1) * n - k), g = G[ch];
    if (g && on > 0) { const a = a0 * on * (1 + .8 * golpe), rr = rd * (1 + .2 * golpe);
      g.forEach((row, r) => [...row].forEach((c, cc) => { if (c !== '#') return; const x = x0 + (col + cc) * pitch, y = y0 + r * pitch;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, rr * 3.4); gr.addColorStop(0, `rgba(${L[0]},${L[1]},${L[2]},${.34 * Math.min(1, a)})`); gr.addColorStop(1, `rgba(${L[0]},${L[1]},${L[2]},0)`); ctx.fillStyle = gr; ctx.fillRect(x - rr * 3.4, y - rr * 3.4, rr * 6.8, rr * 6.8);
        ctx.fillStyle = `rgba(${L[0]},${L[1]},${L[2]},${Math.min(1, a)})`; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); })); }
    col += 6; k++; }
  ctx.restore(); T0(); }
/* EL TELETIPO: líneas que se escriben letra a letra en blanco y monoespaciado sobre una banda oscura.
   L = [[t0, 'texto'], …] (t0 en segundos de la promo) · y (centro de la banda, px) · o.cps (letras por segundo: 24) · o.lineas (cuántas se ven: 2) ·
   o.px (tamaño: 23, en unidades de W/562) · o.fin (t: la banda se va) · o.col · o.banda (color) */
function teletipoPRM(t, L, y, o = {}) { const k = kPRM(), cps = o.cps ?? 24, px = (o.px ?? 23) * k, lh = px * 1.45, nl = o.lineas ?? 2, A = L.filter(([t0]) => t >= t0 - .05);
  if (!A.length || (o.fin != null && t > o.fin + .3)) return; const sal = o.fin != null ? clamp((o.fin + .3 - t) / .3) : 1, ent = clamp((t - A[0][0] + .15) / .2), vis = A.slice(-nl);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.min(ent, sal);
  const hb = nl * lh + px * .9; ctx.fillStyle = o.banda ?? 'rgba(6,8,12,.84)'; ctx.fillRect(0, y - hb / 2, W, hb); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, y - hb / 2, W, Math.max(1, 2 * k)); ctx.fillRect(0, y + hb / 2 - Math.max(1, 2 * k), W, Math.max(1, 2 * k));
  ctx.font = `700 ${px}px "Space Mono", ui-monospace, monospace`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  vis.forEach(([t0, s], i) => { const n = Math.min(s.length, Math.floor((t - t0) * cps)), txt = s.slice(0, Math.max(0, n)), w = ctx.measureText(s).width, x = Math.round((W - w) / 2), yy = y - hb / 2 + px * .45 + lh * (i + .5) + (nl - vis.length) * lh * .5;
    ctx.globalAlpha = Math.min(ent, sal) * (i < vis.length - 1 ? .6 : 1); ctx.fillStyle = o.col ?? '#f4f2ec'; ctx.fillText(txt, x, yy);
    if (i === vis.length - 1 && Math.floor(t * 2.6) % 2 === 0) { const cx = x + ctx.measureText(txt).width + px * .1; ctx.fillRect(cx, yy - px * .45, px * .55, px * .9); } });
  ctx.restore(); T0(); }
/* el sonido del teletipo: un tecleo por letra (sin espacios), con el mismo ritmo que teletipoPRM, y un timbre al acabar cada línea */
function sonTeletipoPRM(E, L, o = {}) { const cps = o.cps ?? 24, v = o.v ?? 1;
  for (const [t0, s] of L) { [...s].forEach((ch, i) => { if (ch === ' ') return; const t = t0 + (i + 1) / cps, h = hsh(i, t0 * 7);
      E.push([t, a => { noiseHit(a, .012, { type: 'bandpass', f: 2600 + 1400 * h, q: 2.5, vol: .05 * v }); tone(1100 + 500 * h, a, .018, .012 * v, 'square'); }]); });
    E.push([t0 + s.length / cps + .08, a => { tone(1760, a, .14, .022 * v, 'sine'); tone(2637, a + .005, .1, .01 * v, 'sine'); }]); } }
/* un escenario mínimo para dibujar en el mundo sobre un fondo propio: una lista de profundidad propia */
function tablaPRM(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }); T0(); }
/* LA BOCINA SOBRE REJILLA, de noche y bajo la lluvia (la Torre Sinergia encendida detrás): el plano de ambiente que no destripa nada.
   u (segundos) · o.suena (0…1, o una función de u) · o.k (escala de la bocina: 1) · o.x (cm: −12) · o.ps (zoom: 6 → 6,5 en o.dur s) */
function bocinaRejillaPRM(u, o = {}) { const d = o.dur ?? 3, e = clamp(u / d);
  fill('#0c0e16'); if (typeof torreCaeAV === 'function') torreCaeAV(u, { t0: 1e9, cae: 1e9, plantas: [], k: lerp(.84, .9, e), tx: .5, lluvia: 1 });
  velaPRM('rgba(6,8,14,0)', 'rgba(6,8,14,.78)', H * .55, H);
  const s = typeof o.suena === 'function' ? o.suena(u) : (o.suena ?? 0);
  camSet(cEnc(0, 300, lerp(o.ps ?? 6.0, (o.ps ?? 6.0) + .5, e), -300, o.sy ?? 40, 0, -200)); if (typeof vozBocinaAV === 'function') vozBocinaAV(u, o.x ?? -12, 300, 300, { suena: s, k: o.k ?? 1, marca: false }); }
/* =====================================================================
   EL CARTEL COMÚN: ALMAGRE STUDIOS · ALTA VOZ en LED · «La película final de Ramiro Lagos» · LA FECHA (enorme) · «Estreno en el canal».
   Noche con estrellas sobre Almagre; Ramiro, de pie y quieto, con el farol APAGADO a sus pies.
   u (segundos desde que empieza) · o.fecha ('VIERNES · 20:00'; p. ej. 'HOY · 20:00') · o.pxFecha (94: el ancho cabe hasta unas 15 letras) · o.estreno ('Estreno en el canal') · o.golpe (s del golpe: .35) · o.dur (para el fundido final)
   Su sonido: sonCartelPRM(E, s0, o) (el golpe de «Lo que no se apaga»: el coro y la batería que entran a la vez)
   ===================================================================== */
const GOLPE_PRM = () => { const X = typeof SON_AV !== 'undefined' && SON_AV.AVFIN; return X && Array.isArray(X.golpes) && isFinite(X.golpes[0]) ? X.golpes[0] : 1782; };
function cartelPRM(u, o = {}) { const k = kPRM(), cx = W / 2, gt = o.golpe ?? .35, g = u >= gt ? Math.exp(-(u - gt) * 3) : 0, t = u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(6,8,22)'); gr.addColorStop(.5, 'rgb(20,22,52)'); gr.addColorStop(.66, 'rgb(40,34,70)'); gr.addColorStop(.665, 'rgb(22,18,30)'); gr.addColorStop(1, 'rgb(10,8,14)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) { const x = hsh(i, 11) * W, y = hsh(i, 12) * H * .6, tw = .5 + .5 * Math.sin(t * (1.5 + hsh(i, 13) * 2) + i); ctx.fillStyle = `rgba(255,248,230,${(.2 + .6 * hsh(i, 14)) * tw})`; const s = Math.max(1, Math.round((1 + 2 * hsh(i, 15)) * k)); ctx.fillRect(Math.round(x), Math.round(y), s, s); }
  ctx.restore(); T0();
  /* Ramiro, quieto, y el farol apagado */
  camSet(cEnc(0, 500, 5.0, 0, 172, 0, -40));
  tablaPRM(put_ => { const t2 = T_TP; T_TP = -100;
    if (typeof vecTP === 'function') vecTP(put_, t, 'ramiro', { spy: true, feet: true, blink: blinkAt(t, 1) }, 8, 500, { flip: true, shadow: false, noMark: true });
    put_(496, () => { if (typeof farolCV === 'function') farolCV(-14, 0, 496, { t, llama: 0, ojos: false, calor: 0, luz: 0, marca: false, k: 1 }); });
    T_TP = t2; });
  /* los rótulos */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = clamp((u - .05) / .4); ctx.fillStyle = 'rgb(210,214,226)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`;
  ctx.fillText('ALMAGRE STUDIOS', cx, H * .05); ctx.restore(); T0();
  const pitch = W * .7 / 23; ledPRM('ALTA', cx, H * .14, pitch, { u: clamp((u - .02) / .34), golpe: g, rejilla: true }); ledPRM('VOZ', cx, H * .14 + 8.6 * pitch, pitch, { u: clamp((u - .2) / .2), golpe: g, rejilla: true });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = clamp((u - .6) / .5); ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `italic ${30 * k}px "Playfair Display", serif`; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 8 * k;
  ctx.fillText('La película final de Ramiro Lagos', cx, H * .14 + 13 * pitch); ctx.restore(); T0();
  rotuloPRM(o.fecha ?? 'VIERNES · 20:00', H * .765, o.pxFecha ?? 94, '255,214,96', clamp((u - .9) / .25), { borde: 13, brillo: 'rgba(255,190,60,.45)' });
  rotuloPRM(o.estreno ?? 'ESTRENO EN EL CANAL', H * .86, 52, '245,242,236', clamp((u - 1.3) / .3), { borde: 9 });
  fadeTo('#fff', .3 * g); fadeTo('#000', 1 - seg(u, 0, .3)); if (o.dur) fadeTo('#000', seg(u, o.dur - .5, o.dur)); }
/* el golpe del cartel: los eventos de «Lo que no se apaga» desde su golpe, movidos a s0 + o.golpe; dur: cuánto (s) */
function sonCartelPRM(E, s0, dur, o = {}) { const g = GOLPE_PRM(), gt = o.golpe ?? .35; muevePRM(E, g - .12, g + dur - gt - .2, s0 + gt - .12); }
/* =====================================================================
   EL SONIDO DE LA PELÍCULA MOVIDO A LA HORA DE LA PROMO. Los bleeps se preparan a la hora de la película (BL_PELI) para que la música los retoque
   (la voz por la bocina, etc.) y después se mueven.
   ===================================================================== */
let BL_PELI = [], EVP_PRM = null;
function eventosPeliPRM() { if (EVP_PRM) return EVP_PRM; const B0 = FILM.bleeps; FILM.bleeps = BL_PELI; try { EVP_PRM = filmEventsAV(); } finally { FILM.bleeps = B0; } return EVP_PRM; }
/* mueve a E los eventos de la película entre a y b (segundos de película) para que a caiga en s0 (segundos de la promo); con o.voces, también los bleeps */
function muevePRM(E, a, b, s0, o = {}) { for (const [ft, fn] of eventosPeliPRM()) if (ft >= a && ft < b) E.push([Math.round((ft - a + s0) * 1000) / 1000, fn]);
  if (o.voces) for (const bl of BL_PELI) if (!bl.mute && bl.t >= a && bl.t < b - .3) E.push([bl.t - a + s0, x => bleep(x, bl)]); }
/* los diálogos: las líneas de la película que empiezan dentro de [a, b − .5), movidas a s0; su bocadillo se cierra antes de fin */
function lineasPRM(a, b, s0, fin) { DLG.push(...DLG_PELI.filter(d => d.t >= a && d.t < b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - a + s0) * 100) / 100, finPRM: fin ?? s0 + (b - a) }))); }
/* LO QUE NO SE CARGA: los decorados de otras películas que no salen en los primeros minutos ni en los planos de ambiente (comprobado píxel a píxel
   en el short; si una promo usa un plano de otra parte de la película, comprobar que no falta nada) */
const OMITE_PRM = /imprenta letra a letra|Calle de Molde|playa para los turistas|Presa del Norte|brillo a la Junta|Radio Medialuna|prensa del lote|furgoneta de Headline|Soplando las burbujas|Bajando a la Ribera|parque del estanque|Horneando el roscón|Apagando la Torre Sinergia|formulario 7-B|^Fichando|foto de la fiesta|tampón de FALTA|papeletas|Plastificándolo todo|Mojando una tarjeta|confeti y un clavel|confeti de la plaza|registro de la Copia|Arrugando hojas|chistera del alcalde|mesa del fondo|flor de Blas|planta 30 a oscuras|que volverá|Eco de Almagre|Compulsando a la Reserva|camión de Sinergia|calle Almagre que corre|refugio de A\.L\.M\.A|ventanas del vestíbulo|Estarciendo cajas|nivel −50|Recortando El Eco|carretera de Rejilla|freno de mano|fotos del expediente|espejos de Almagre|comedor de Brasa|tres mil becarios|rótulos de los bajos|Almagre desde arriba|posturas del duelo|fedoras de cartón/;
