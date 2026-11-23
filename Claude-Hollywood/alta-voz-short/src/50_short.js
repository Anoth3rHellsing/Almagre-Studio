/* =====================================================================
   ALTA VOZ · EL SHORT (9:16), compuesto con las escenas de la película
   El gancho (la bocina sobre Rejilla bajo la lluvia, con su ding-dong: «LA VOZ QUE LO CONTROLABA TODO…»; corte seco a la máquina de cinta de
   1962 detrás del espejo de botellas, con el acorde de órgano y el gong de la película: «…ERA UNA MÁQUINA») y seis tramos de la película,
   redibujados en vertical con su sonido y sus diálogos exactos:
     · «Buenos días, Almagre», por los altavoces de feria de la plaza vacía, y la bóveda que se queda quieta;
     · la planta 100: «Lagos. Ramiro Lagos.» «Consta.» «¿Por qué?» «Para que nada cambie.» «Todo cambia.» «No consta.»;
     · el tejado: «...¿Enciendo?» «...Hoy sí.», el farol que se abre, Piloto que salta a la tinta y el fuego que corre;
     · «...¿Ya?» «Ya.», el farol contra el pecho, el segundo de silencio y la cúpula que estalla;
     · el abrazo al amanecer: «...Has bajado.» «Todos los días.»;
     · el bar: «No se controla.» «...No.» «Se cuida.»
   Y el cartel: ALTA VOZ en LED, «la película final de Ramiro Lagos», Ramiro y Rosa con el farol de Piloto al amanecer, «Todo lo bueno tiene su
   final.» y PELÍCULA COMPLETA EN EL CANAL, sobre el golpe de «Lo que no se apaga» (el coro y la batería que entran a la vez).
   Cada tramo es [inicio en la película, fin en la película, escena, nombre, encuadre]; van uno detrás de otro y cada uno corta en un plano.
   Lo propio del short lleva el sufijo SAV.
   ===================================================================== */
const kSAV = () => W / 562;
const GANCHO_SAV = 4.2, CORTE_SAV = 2.0, CARTEL_SAV = 6.8;
/* los planos de cada escena, por su nombre (para decidir el encuadre vertical de cada uno) */
const planoCieSAV = ft => ciePlanoAV(ciePlanosCieAV(cieTiemposAV()), ft, AVCIE.END).n;
const planoCupSAV = ft => cupPlanoAV(ft, cupTiemposAV()).n;
const planoBarSAV = ft => dyuCorteAV(ft, dyuTiemposAV().K, AVBAR.END).n;
const CUPULA_SAV = () => typeof KT_CUP_AV !== 'undefined' && KT_CUP_AV.C ? KT_CUP_AV.C : [0, 900];
/* EL ENCUADRE DE CADA TRAMO (en vertical cabe un tercio del plano ancho): null = el de la película · { s: id } = centrado en él (ox: corrido en cm) ·
   { m: [ids] } = que quepan todos (se aleja lo justo) · { x, z } = centrado en ese punto del mundo */
const ENC_SAV = {
  voz: () => null,
  cien: ft => { const n = planoCieSAV(ft); return n === 'lagos' ? { s: 'ramiro', ox: -16 } : n === 'porque' || n === 'todocambia' ? { s: 'ramiro', ox: -6 } : null; },
  enciendo: ft => { const n = planoCupSAV(ft); return n === 'pov_lluvia' ? { m: ['ramiro', 'octavo'], margen: 44 } : n === 'hoysi' ? { s: 'ramiro' } : n === 'salta_piloto' ? { s: 'llama', otro: { s: 'octavo' } } : null; },
  cupula: ft => { const n = planoCupSAV(ft), C = CUPULA_SAV(); return n === 'cometa' ? { s: 'ramiro', zk: 2.1, yPant: 150, alto: 20 } : n === 'ya2' || n === 'abrazo' ? { s: 'ramiro' } : n === 'silencio' || n === 'estalla' ? { x: C[0], z: C[1] } : null; },
  abrazo: () => ({ m: ['rosa', 'ramiro'], margen: 40, max: .86, yPant: 70, alto: 28 }),
  bar: ft => { const n = planoBarSAV(ft); return n === 'ram3' ? { s: 'ramiro' } : n === 'dosC' ? { m: ['ramiro', 'rey'], margen: 34, ty: -30 } : null; },
};
const TRAMOS_SAV = (() => { const V = AVVOZ, C = AVCIE, P = AVPOR, B = AVBAR, CP = cupPlanosAV(cupTiemposAV()), cp = n => (CP.find(q => q.n === n) || {}).a;
  const sig = n => { const i = CP.findIndex(q => q.n === n); return i >= 0 && CP[i + 1] ? CP[i + 1].a : null; };
  const L = [[bovTiemposVozAV().ding - .05, V.quietos - .03, sceneVozAV, 'Buenos días, Almagre', ENC_SAV.voz],
    [C.lagos - .06, C.copia3 - .1, sceneCienAV, 'Para que nada cambie', ENC_SAV.cien],
    [cp('enciendo') ?? AVCUP.enciendo - .1, (cp('red') ?? AVCUP.llama + 2.2) + 1.25, sceneCupulaAV, 'Hoy sí', ENC_SAV.enciendo],
    [cp('ya') ?? AVCUP.ya - .1, (sig('ciudad') ?? AVCUP.explosion + 3.7) - .05, sceneCupulaAV, 'La cúpula', ENC_SAV.cupula],
    [P.hasbajado - 4, P.horno - .05, scenePorLaMananaAV, 'Has bajado', ENC_SAV.abrazo],
    [B.nosecontrola - .22, B.secuidaE + .2, sceneBarAV, 'Se cuida', ENC_SAV.bar]];
  let s = GANCHO_SAV; return L.map(([a, b, fn, nombre, plan]) => { a = Math.round(a * 100) / 100; b = Math.round(b * 100) / 100; const T = { a, b, fn, nombre, plan, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SAV = TRAMOS_SAV[TRAMOS_SAV.length - 1].s1 + CARTEL_SAV;
const tramoSAV = t => TRAMOS_SAV.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_SAV.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100, finSAV: T.s1 })))));
const LABELS = [];
/* los que miraban el guion (DLG) desde los módulos prestados: aquí, el de la película (las escenas van a la hora de la película) */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
hablaPico = function (who, t) { for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
habla = function (who, t) { for (const d of DLG_PELI) if (d.who === who && d.end != null && t >= d.t && t < d.end) return true; return false; };
juntaTurnoCB = function (t, S) { const L = DLG_PELI.filter(d => d.who === 'junta' && d.t >= S.A && d.t < S.END); for (let i = 0; i < L.length; i++) if (t >= L[i].t - .1 && t < L[i].end + .2) return JUNTA_TURNO_CB[i] ?? i % 3; return -1; };
/* EN VERTICAL EL ENCUADRE ES ESTRECHO: la cámara se corre CAMDX_SAV (cm) y, si hace falta que quepan dos, se aleja (CAMZK_SAV < 1).
   Para saber adónde: cada personaje anota dónde está (POSX_SAV, POSZ_SAV) y la cámara de la película, hacia dónde miraba */
const psSAV = z => CAMZM_SAV * FOC / Math.max(1, z - CAMZ_SAV);
let CAMDX_SAV = 0, CAMZK_SAV = 1, CAMTY_SAV = 0, CAMX_SAV = 0, CAMY_SAV = -150, CAMZ_SAV = 0, CAMZM_SAV = 1, CAMTX_SAV = 0, CAMTY0_SAV = 0, POSX_SAV = {}, POSZ_SAV = {}, POSY_SAV = {};
{ const camSet0 = camSet; camSet = function (o) { CAMX_SAV = o.x ?? 0; CAMY_SAV = o.y ?? -150; CAMZ_SAV = o.z ?? 0; CAMZM_SAV = o.zoom ?? 1; CAMTX_SAV = o.tx ?? 0; CAMTY0_SAV = o.ty ?? 0;
  camSet0(CAMDX_SAV || CAMZK_SAV !== 1 || CAMTY_SAV ? { ...o, x: (o.x ?? 0) + CAMDX_SAV, zoom: (o.zoom ?? 1) * CAMZK_SAV, ty: (o.ty ?? 0) * CAMZK_SAV + CAMTY_SAV, tx: (o.tx ?? 0) * CAMZK_SAV } : o); }; }
/* dónde cae x (a la profundidad z) respecto del centro del plano, en cm de esa profundidad (los planos con tx no están centrados) */
const relSAV = (x, z) => x - CAMX_SAV + CAMTX_SAV / Math.max(.05, psSAV(z));
const baseSAV = id => { const m = /^([a-z]+?)(?:[A-Z].*|\d+)$/.exec(id || ''); return m ? m[1] : id; };
/* cada personaje anota dónde está (el primero que se dibuja con ese nombre), si sale en el plano horizontal de la película */
function anotaSAV(id, x, z, y = 0) { if (!(z - CAMZ_SAV > 15) || !isFinite(x) || !isFinite(z)) return; if (Math.abs(relSAV(x, z)) > 889 / Math.max(.05, psSAV(z))) return;
  for (const k of new Set([id, baseSAV(id)])) if (POSX_SAV[k] == null) { POSX_SAV[k] = x; POSZ_SAV[k] = z; POSY_SAV[k] = isFinite(y) ? y : 0; } }
/* a qué altura de la pantalla (unidades: el alto mide 1000, 0 en el centro) cae el medio de alguien (alto: cm por encima de los pies) */
const pantYSAV = (id, alto = 25) => (-(POSY_SAV[id] + alto) - CAMY_SAV) * psSAV(POSZ_SAV[id]) + CAMTY0_SAV;
{ const pd0 = pxDraw; pxDraw = function (id, f, x, y, z, o = {}) { anotaSAV(id, x, z, y); return pd0(id, f, x, y, z, o); };
  const pm0 = posMark; posMark = function (who, x, y, z, h) { anotaSAV(who, x, z, y); return pm0(who, x, y, z, h); };
  /* el abrazo se pinta con su propio lienzo (no pasa por pxDraw): Rosa en x, Ramiro a su lado */
  const ab0 = mnaAbrazoAV; mnaAbrazoAV = function (put_, t, x, z, u, o = {}) { anotaSAV('rosa', x, z); anotaSAV('ramiro', x + MNA_AV.ABR + (o.dx ?? 0), z - 3); return ab0(put_, t, x, z, u, o); };
  /* la punta del fuego que corre por las líneas de tinta, para seguirla */
  const cu0 = cupulaAV; cupulaAV = function (t, o = {}) { const R = cu0(t, o); if (R && R.frente) anotaSAV('llama', R.frente[0], R.frente[2]); if (R && R.inicio) anotaSAV('tinta', R.inicio[0], R.inicio[2]); return R; }; }
/* el encuadre: [dx (cm), zk (zoom: < 1 se aleja), ty (unidades de pantalla)]. Con yPant, el medio del personaje (o del grupo) queda a esa altura */
function encuadreSAV(pl) { if (pl.x != null) return [relSAV(pl.x, pl.z ?? 500), pl.zk ?? 1, pl.ty ?? 0]; let p = pl; if (p.s != null && POSX_SAV[p.s] == null) p = p.otro || {};
  const rel = id => relSAV(POSX_SAV[id], POSZ_SAV[id]), alto = id => (p.alto ?? 25), vy = (ids, k) => p.yPant == null ? (p.ty ?? 0) : p.yPant - k * ids.reduce((s, id) => s + pantYSAV(id, alto(id)), 0) / ids.length;
  if (p.s != null) { const k = p.zk ?? 1; return [rel(p.s) + (p.ox ?? 0), k, vy([p.s], k)]; }
  const A = (p.m || []).filter(id => POSX_SAV[id] != null);
  if (A.length === 1) { const k = p.zk ?? 1; return [rel(A[0]) + (p.ox ?? 0), k, vy(A, k)]; }
  if (A.length >= 2) { const xs = A.map(rel), a = Math.min(...xs), b = Math.max(...xs), zm = A.reduce((s, id) => s + POSZ_SAV[id], 0) / A.length, cabe = 562 / Math.max(.1, psSAV(zm)), k = Math.min(p.max ?? 1, cabe / (b - a + (p.margen ?? 84)));
    return [(a + b) / 2 + (p.ox ?? 0), k, p.yPant != null ? vy(A, k) : k < .999 ? (p.ty ?? -64) * (1 - k) / .4 : 0]; }
  return [0, 1, 0]; }
/* un tramo: se dibuja una vez para saber dónde está cada uno (todo es función del tiempo: no deja rastro) y otra, ya encuadrada */
function tramoDrawSAV(T, ft) { const pl = window.DXP ?? (T.plan ? T.plan(ft) : null);
  CAMDX_SAV = 0; CAMZK_SAV = 1; CAMTY_SAV = 0; POSX_SAV = {}; POSZ_SAV = {}; POSY_SAV = {};
  if (pl !== null && typeof pl !== 'number') T.fn(ft);
  if (window.__notas) window.__notas.push({ ft, cam: [CAMX_SAV, CAMZ_SAV, CAMZM_SAV, CAMTX_SAV], pos: Object.keys(POSX_SAV).map(k => [k, Math.round(relSAV(POSX_SAV[k], POSZ_SAV[k])), Math.round(POSZ_SAV[k])]) });
  const [dx, zk, ty] = pl === null ? [0, 1, 0] : typeof pl === 'number' ? [pl, 1, 0] : encuadreSAV(pl);
  CAMDX_SAV = dx; CAMZK_SAV = zk; CAMTY_SAV = ty ?? 0; POSX_SAV = {}; POSZ_SAV = {}; POSY_SAV = {}; T_TP = ft; T.fn(ft); CAMDX_SAV = 0; CAMZK_SAV = 1; CAMTY_SAV = 0; }
/* ---------- rótulos ---------- */
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSAV(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSAV(), sc = 1 + (1 - u) * .22; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(u * 1.6) * (o.a ?? 1); ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc);
  ctx.font = `${o.peso ?? ''} ${px * k}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.sombra !== false) { ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillText(txt, px * k * .05, px * k * .06); }
  ctx.lineWidth = (o.borde ?? 11) * k; ctx.strokeStyle = o.trazo ?? 'rgb(8,9,16)'; ctx.strokeText(txt, 0, 0);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * k * .4; } ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
const haloSAV = (x, y, r, col, a) => { if (a <= .001) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
function velaSAV(c0, c1, y0 = 0, y1 = H) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); ctx.restore(); T0(); }
/* EL LETRERO DE LED de los títulos de la película (las letras de TIT_AV, de cinco por siete): una línea centrada en (cx, cy), con su paso en px.
   o.u (0…1: cuántas letras están encendidas, de izquierda a derecha) · o.golpe (0…1: el destello del golpe) · o.rejilla (los LED apagados detrás) */
function ledSAV(txt, cx, cy, pitch, o = {}) { const G = TIT_AV.GLIFOS, L = TIT_AV.LED, letras = [...txt], n = letras.filter(c => c !== ' ').length, cols = letras.reduce((s, c) => s + (c === ' ' ? 3 : 6), 0) - 1;
  const x0 = cx - (cols - 1) * pitch / 2, y0 = cy - 3 * pitch, rd = pitch * (o.r ?? .4), golpe = clamp(o.golpe ?? 0), a0 = o.a ?? 1;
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
/* un escenario mínimo para dibujar en el mundo sobre un fondo propio: una lista de profundidad propia */
function tablaSAV(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }); T0(); }
/* ---------- el gancho ---------- */
const MAQ_SAV = () => (typeof SON_AV !== 'undefined' && SON_AV.AVCIE && isFinite(SON_AV.AVCIE.maquina)) ? SON_AV.AVCIE.maquina : AVCIE.maquina;
/* la bocina sobre Rejilla, de noche y bajo la lluvia (la torre Sinergia encendida detrás); corte a la máquina */
function ganchoSAV(t) { const k = kSAV();
  if (t < CORTE_SAV) { fill('#0c0e16'); const u = t / CORTE_SAV;
    if (typeof torreCaeAV === 'function') torreCaeAV(t, { t0: 1e9, cae: 1e9, plantas: [], k: lerp(.84, .9, u), tx: .5, lluvia: 1 });
    velaSAV('rgba(6,8,14,0)', 'rgba(6,8,14,.78)', H * .55, H);
    const suena = t > .35 && t < 1.7 ? .55 + .45 * Math.abs(Math.sin((t - .35) * 9)) : t > 1.7 ? .2 : 0;
    camSet(cEnc(0, 300, lerp(6.0, 6.5, u), -300, 40, 0, -200)); if (typeof vozBocinaAV === 'function') vozBocinaAV(t, -12, 300, 300, { suena, k: 1, marca: false });
    /* el primer cuadro ya engancha (es el que se ve al pasar el dedo): sin fundido de entrada y con el rótulo puesto */
    rotuloSAV('LA VOZ QUE', H * .085, 74, '255,250,240', 1);
    rotuloSAV('LO CONTROLABA TODO…', H * .155, 64, '200,255,224', clamp((t - .3) / .25), { brillo: 'rgba(120,255,180,.55)' }); }
  else { const u = t - CORTE_SAV, m = MAQ_SAV();
    T_TP = m + .5 + u * .9; sceneCienAV(m + .5 + u * .9); T0();
    velaSAV('rgba(6,4,6,.72)', 'rgba(6,4,6,0)', 0, H * .26); velaSAV('rgba(10,2,4,0)', 'rgba(10,2,4,.8)', H * .66, H);
    rotuloSAV('LA VOZ QUE', H * .085, 74, '255,250,240', 1, { a: .9 }); rotuloSAV('LO CONTROLABA TODO…', H * .155, 64, '200,255,224', 1, { a: .9 });
    rotuloSAV('…ERA UNA', H * .79, 82, '255,246,236', clamp((u - .12) / .25));
    rotuloSAV('MÁQUINA', H * .885, 132, '255,72,60', clamp((u - .5) / .22), { brillo: 'rgba(255,40,30,.7)', borde: 13 });
    fadeTo('#fff', .55 * Math.exp(-u * 9)); }
  if (t > GANCHO_SAV - .18) fadeTo('#000', seg(t, GANCHO_SAV - .18, GANCHO_SAV)); }
/* ---------- el cartel ---------- */
/* el golpe de la canción final (el coro góspel y la batería grande entran a la vez: la farola de Piloto) */
const GOLPE_SAV = () => { const X = typeof SON_AV !== 'undefined' && SON_AV.AVFIN; const g = X && Array.isArray(X.golpes) && isFinite(X.golpes[0]) ? X.golpes[0] : 1782; return g; };
const GOLPE_CARTEL_SAV = .35;   /* segundos del cartel en que cae el golpe */
function cartelSAV(t) { const a = t - (DUR_SAV - CARTEL_SAV), k = kSAV(), cx = W / 2, g = Math.exp(-Math.max(0, a - GOLPE_CARTEL_SAV) * 3) * (a >= GOLPE_CARTEL_SAV ? 1 : 0);
  /* el amanecer: noche arriba (con estrellas), oro en el horizonte */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(8,10,26)'); gr.addColorStop(.38, 'rgb(28,26,58)'); gr.addColorStop(.6, 'rgb(122,70,92)'); gr.addColorStop(.7, 'rgb(236,150,96)'); gr.addColorStop(.74, 'rgb(255,206,140)'); gr.addColorStop(.745, 'rgb(46,30,40)'); gr.addColorStop(1, 'rgb(20,14,22)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = hsh(i, 11) * W, y = hsh(i, 12) * H * .42, tw = .5 + .5 * Math.sin(t * (1.5 + hsh(i, 13) * 2) + i); ctx.fillStyle = `rgba(255,248,230,${(.25 + .55 * hsh(i, 14)) * tw * (1 - y / (H * .5))})`; const s = Math.max(1, Math.round((1 + 2 * hsh(i, 15)) * k)); ctx.fillRect(Math.round(x), Math.round(y), s, s); }
  /* el sol que asoma por el horizonte */ ctx.restore(); haloSAV(cx, H * .74, W * .9, '255,190,120', .45); haloSAV(cx, H * .74, W * .3, '255,236,190', .5);
  /* Rosa y Ramiro, con el farol de Piloto encendido entre los dos */
  camSet(cEnc(0, 500, 4.7, 0, 262, 0, -40));
  tablaSAV(put_ => { const t2 = T_TP; T_TP = -100;
    if (typeof vecTP === 'function') { vecTP(put_, t, 'rosa', { happy: a > 1.2, blink: blinkAt(t, 3) }, -25, 500, { flip: false, shadow: false, noMark: true });
      vecTP(put_, t, 'ramiro', { spy: true, feet: true, happy: a > 1.6, blink: blinkAt(t, 1) }, 27, 500, { flip: true, shadow: false, noMark: true }); }
    put_(495, () => { if (typeof farolCV === 'function') farolCV(1, 0, 495, { t, happy: true, ojos: true, calor: .25, luz: 0, marca: false, k: 1.1 }); });
    T_TP = t2; });
  /* la luz del farol */ { const p = toPx(PJ(1, -14, 495)); haloSAV(p[0], p[1], W * .32, '255,190,110', .3 + .05 * Math.sin(t * 9)); }
  velaSAV('rgba(8,10,26,0)', 'rgba(8,8,16,.85)', H * .8, H);
  /* el título: el letrero de LED, que se enciende letra a letra y destella en el golpe */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = clamp((a - .05) / .4); ctx.fillStyle = 'rgb(210,214,226)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`;
  ctx.fillText('ALMAGRE STUDIOS', cx, H * .055); ctx.restore(); T0();
  const pitch = W * .78 / 23;
  ledSAV('ALTA', cx, H * .155, pitch, { u: clamp((a - .02) / .34), golpe: g, rejilla: true, a: 1 });
  ledSAV('VOZ', cx, H * .155 + 8.6 * pitch, pitch, { u: clamp((a - .2) / .2), golpe: g, rejilla: true, a: 1 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp((a - .9) / .6); ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `italic ${30 * k}px "Playfair Display", serif`; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 8 * k;
  ctx.fillText('la película final de Ramiro Lagos', cx, H * .155 + 13.6 * pitch); ctx.restore(); T0();
  rotuloSAV('PELÍCULA COMPLETA', H * .855, 66, '255,250,236', clamp((a - 2.0) / .3), { borde: 9 });
  rotuloSAV('EN EL CANAL', H * .915, 66, '255,214,120', clamp((a - 2.25) / .3), { borde: 9 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = clamp((a - 3.1) / .8); ctx.fillStyle = 'rgb(255,236,214)';
  ctx.font = `italic ${25 * k}px "Playfair Display", serif`; ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 8 * k; ctx.fillText('Todo lo bueno tiene su final.', cx, H * .79); ctx.restore(); T0();
  fadeTo('#fff', .35 * g); fadeTo('#000', Math.max(1 - seg(a, 0, .35), seg(a, CARTEL_SAV - .6, CARTEL_SAV))); }
/* ---------- el short ---------- */
function drawSAV(t) { if (t < GANCHO_SAV) return ganchoSAV(t); const T = tramoSAV(t); if (!T) return cartelSAV(t);
  const ft = t - T.s0 + T.a; tramoDrawSAV(T, ft);
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .22), seg(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short. Las voces se preparan a la hora de la película
   (BL_PELI) para que la música las retoque como en la película, y luego se mueven */
let BL_PELI = [];
function eventsSAV() { const E = [], B0 = FILM.bleeps; FILM.bleeps = BL_PELI; const P = filmEventsAV(); FILM.bleeps = B0;
  const mueve = (a, b, s0) => { for (const [ft, fn] of P) if (ft >= a && ft < b) E.push([Math.round((ft - a + s0) * 1000) / 1000, fn]); };
  for (const T of TRAMOS_SAV) { mueve(T.a - .05, T.b, T.s0 - .05);
    for (const b of BL_PELI) if (!b.mute && b.t >= T.a && b.t < T.b - .3) E.push([b.t - T.a + T.s0, a => bleep(a, b)]);
    /* en cada corte, el clic del cabezal de la máquina (tapa las notas que empezaron antes del corte) */
    if (T.s0 > GANCHO_SAV + .1) E.push([T.s0 - .02, a => { if (typeof clicCabezalAV === 'function') clicCabezalAV(a, .35); }]); }
  /* el gancho: el clic del micrófono y el ding-dong de Rejilla; en el corte, la máquina de la película (el cabezal, el órgano, el timbal y el gong) */
  E.push([.12, a => { if (typeof micClicAV === 'function') micClicAV(a, 1); }]); E.push([.32, a => { if (typeof dingMN === 'function') dingMN(a, .8); }]);
  E.push([CORTE_SAV - .04, a => thump(a, .5, 60)]);
  { const m = MAQ_SAV(); mueve(m - .25, m + (GANCHO_SAV - CORTE_SAV) - .1, CORTE_SAV - .25); }
  /* el cartel: el golpe de «Lo que no se apaga» y lo que sigue */
  { const g = GOLPE_SAV(), c0 = DUR_SAV - CARTEL_SAV; mueve(g - .12, g + CARTEL_SAV - GOLPE_CARTEL_SAV - .3, c0 + GOLPE_CARTEL_SAV - .12); }
  return E; }
DLG.sort((a, b) => a.t - b.t);
/* LO QUE EL SHORT NO CARGA: los decorados de otras películas que no salen en sus tramos (un navegador con la película entera ocupa ~3,2 GB, y el
   short se prueba en la misma máquina que renderiza la película). Comprobado píxel a píxel contra la carga entera (pruebas/compara.js) */
const OMITE_SAV = /imprenta letra a letra|Calle de Molde|playa para los turistas|Presa del Norte|brillo a la Junta|Radio Medialuna|prensa del lote|furgoneta de Headline|Soplando las burbujas|Bajando a la Ribera|parque del estanque|Horneando el roscón|Apagando la Torre Sinergia|formulario 7-B|^Fichando|foto de la fiesta|tampón de FALTA|papeletas|Plastificándolo todo|Mojando una tarjeta|confeti y un clavel|confeti de la plaza|registro de la Copia|Arrugando hojas|chistera del alcalde|mesa del fondo|flor de Blas|planta 30 a oscuras|que volverá|Eco de Almagre|Compulsando a la Reserva|camión de Sinergia|calle Almagre que corre|refugio de A\.L\.M\.A|ventanas del vestíbulo|Estarciendo cajas|nivel −50|Recortando El Eco|carretera de Rejilla|freno de mano|fotos del expediente|espejos de Almagre|comedor de Brasa|tres mil becarios|rótulos de los bajos|Almagre desde arriba|posturas del duelo|fedoras de cartón/;
const FILM = {
  DUR: DUR_SAV, vertical: true,
  CHAPTERS: [[0, 'La voz'], ...TRAMOS_SAV.map(T => [T.s0, T.nombre]), [DUR_SAV - CARTEL_SAV, 'Alta voz']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n))
    .concat(LOAD_AV).filter(([n]) => !(window.CARGA_ENTERA_SAV) && OMITE_SAV.test(n) ? false : true)
    .concat([['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length; i++) DLG[i].end = Math.min(DLG[i].end, i < DLG.length - 1 ? DLG[i + 1].t - .25 : 1e9, DLG[i].finSAV - .15);
      BL_PELI = bocPrep(DLG_PELI); for (let i = 0; i < DLG_PELI.length - 1; i++) DLG_PELI[i].end = Math.min(DLG_PELI[i].end, DLG_PELI[i + 1].t - .25); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => eventsSAV(),
  /* los lechos van por lugar: en el gancho, el negro con siseo de cinta del prólogo y luego la planta 100; en el cartel, la canción */
  /* la película va a 3,8; el short, un pelo más bajo (la cúpula llegaba a 0,83 de pico y el gancho y el cartel son densos) */
  audioInit: () => { filmAudioInitAV(); AU.vol *= .9; },
  beds: (t, n) => { const T = tramoSAV(t), c0 = DUR_SAV - CARTEL_SAV;
    filmBedsAV(T ? t - T.s0 + T.a : t < CORTE_SAV ? AVPRO.negro + .5 + t * .5 : t < GANCHO_SAV ? MAQ_SAV() + (t - CORTE_SAV) : GOLPE_SAV() + (t - c0 - GOLPE_CARTEL_SAV), n); },
  fade: t => 1 - sm((t - (DUR_SAV - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas: un dibujo de prueba en lugar del short */
    drawSAV(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();
