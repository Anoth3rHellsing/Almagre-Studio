/* =====================================================================
   ALTA VOZ · LAS MINIATURAS (un solo cuadro, sin diálogo)
   ?mini=peli → la de la película (16:9, 1280×720): Ramiro con el farol de Piloto, de cerca y en contrapicado, ante la máquina de 1962 en rojo
     (el Club de la planta 100, con la cámara de la película cambiada por una propia); arriba, ALTA VOZ en el letrero de LED de los títulos;
     abajo, LA PELÍCULA FINAL DE RAMIRO LAGOS.
   ?mini=short → la portada del short (9:16, 1080×1920): ALTA / VOZ en LED arriba, la máquina con su ojo rojo en medio y Ramiro con el farol
     delante; abajo, el gancho del short: LA VOZ ERA UNA MÁQUINA.
   Lo propio lleva el sufijo MAV. window.CFG_MAV (pruebas) cambia la hora, la cámara y las posiciones sin reconstruir.
   ===================================================================== */
const MINI_MAV = new URLSearchParams(location.search).get('mini') === 'short' ? 'short' : 'peli';
/* lo que no se carga (los decorados de otras películas que no salen aquí): la misma lista que el short, comprobada píxel a píxel */
const OMITE_MAV = /imprenta letra a letra|Calle de Molde|playa para los turistas|Presa del Norte|brillo a la Junta|Radio Medialuna|prensa del lote|furgoneta de Headline|Soplando las burbujas|Bajando a la Ribera|parque del estanque|Horneando el roscón|Apagando la Torre Sinergia|formulario 7-B|^Fichando|foto de la fiesta|tampón de FALTA|papeletas|Plastificándolo todo|Mojando una tarjeta|confeti y un clavel|confeti de la plaza|registro de la Copia|Arrugando hojas|chistera del alcalde|mesa del fondo|flor de Blas|planta 30 a oscuras|que volverá|Eco de Almagre|Compulsando a la Reserva|camión de Sinergia|calle Almagre que corre|refugio de A\.L\.M\.A|ventanas del vestíbulo|Estarciendo cajas|nivel −50|Recortando El Eco|carretera de Rejilla|freno de mano|fotos del expediente|espejos de Almagre|comedor de Brasa|tres mil becarios|rótulos de los bajos|Almagre desde arriba|posturas del duelo|fedoras de cartón/;
/* la cámara propia: la de la escena se sustituye mientras CAM_MAV no sea null */
let CAM_MAV = null;
{ const camSet0 = camSet; camSet = function (o) { camSet0(CAM_MAV || o); }; }
const cfgMAV = (k, d) => (window.CFG_MAV && window.CFG_MAV[k] !== undefined) ? window.CFG_MAV[k] : d;
/* ---------- utilería de pantalla ---------- */
const haloMAV = (x, y, r, col, a) => { if (a <= .001) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
function velaMAV(x0, y0, x1, y1, c0, c1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* texto grande con contorno grueso y sombra dura (se lee a 160 px de ancho) */
function rotuloMAV(txt, x, y, px, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${o.peso ?? ''} ${px}px ${o.fuente ?? '"Bebas Neue", sans-serif'}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.esp) ctx.letterSpacing = `${o.esp}px`;
  ctx.fillStyle = o.sombra ?? 'rgba(0,0,0,.85)'; ctx.fillText(txt, x + px * .05, y + px * .06);
  ctx.lineWidth = px * (o.grosor ?? .16); ctx.strokeStyle = o.trazo ?? '#120608'; ctx.strokeText(txt, x, y);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; }
  const g = ctx.createLinearGradient(0, y - px * .45, 0, y + px * .45); g.addColorStop(0, o.col0 ?? '#ffffff'); g.addColorStop(1, o.col1 ?? o.col0 ?? '#ffffff'); ctx.fillStyle = g; ctx.fillText(txt, x, y); ctx.restore(); T0(); }
/* EL LETRERO DE LED de los títulos de la película (TIT_AV: letras de cinco por siete): una línea centrada en (cx, cy) con su paso en px.
   Para que se lea en pequeño: los LED gordos (r ≈ .46 del paso), una placa oscura detrás y el resplandor por encima */
function ledMAV(txt, cx, cy, pitch, o = {}) { const G = TIT_AV.GLIFOS, L = o.col ?? TIT_AV.LED, letras = [...txt], cols = letras.reduce((s, c) => s + (c === ' ' ? 3 : 6), 0) - 1;
  const x0 = cx - (cols - 1) * pitch / 2, y0 = cy - 3 * pitch, rd = pitch * (o.r ?? .46);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (o.placa !== false) { const pad = pitch * 1.1; ctx.fillStyle = o.placa ?? 'rgba(6,10,10,.72)'; ctx.beginPath(); ctx.roundRect(x0 - pad, y0 - pad, (cols - 1) * pitch + 2 * pad, 6 * pitch + 2 * pad, pitch * .6); ctx.fill();
    ctx.fillStyle = 'rgba(70,96,84,.35)'; for (let c = 0; c < cols; c++) for (let r = 0; r < 7; r++) { ctx.beginPath(); ctx.arc(x0 + c * pitch, y0 + r * pitch, rd * .55, 0, TAU); ctx.fill(); } }
  const puntos = []; let col = 0; for (const ch of letras) { if (ch === ' ') { col += 3; continue; } const g = G[ch]; if (g) g.forEach((row, r) => [...row].forEach((c, cc) => { if (c === '#') puntos.push([x0 + (col + cc) * pitch, y0 + r * pitch]); })); col += 6; }
  /* el resplandor (una vez por punto, en suma) y los LED */
  ctx.globalCompositeOperation = 'lighter';
  for (const [x, y] of puntos) { const gr = ctx.createRadialGradient(x, y, 0, x, y, rd * 3.6); gr.addColorStop(0, `rgba(${L[0]},${L[1]},${L[2]},.3)`); gr.addColorStop(1, `rgba(${L[0]},${L[1]},${L[2]},0)`); ctx.fillStyle = gr; ctx.fillRect(x - rd * 3.6, y - rd * 3.6, rd * 7.2, rd * 7.2); }
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgb(${L[0]},${L[1]},${L[2]})`; for (const [x, y] of puntos) { ctx.beginPath(); ctx.arc(x, y, rd, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y] of puntos) { ctx.beginPath(); ctx.arc(x - rd * .25, y - rd * .25, rd * .38, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); return { x0: x0 - pitch * 1.1, y0: y0 - pitch * 1.1, w: (cols - 1) * pitch + 2.2 * pitch, h: 8.2 * pitch }; }
/* ---------- el fondo: el Club de la planta 100 a la hora de la película, con una cámara propia sobre la máquina y SIN Ramiro (va delante, aparte) ---------- */
/* cfg.t (hora: la voz habla y el ojo late) · cfg.maq: [ojo x, ojo alto, ojo z, alto al que mira, escala en la máquina, sx, sy] */
function fondoMAV(cfg) { const t = cfg.t, X = CIE_AV, mx = X.MAQ[0], mz = X.MAQ[1] + 30, [ex, eh, ez, h, ps, sx, sy] = cfg.maq;
  CAM_MAV = cieCamAV(mx + ex, eh, ez, mx, h, mz, ps, sx, sy); const r0 = cieRamAV; cieRamAV = () => {};
  try { T_TP = t; sceneCienAV(t); } finally { CAM_MAV = null; cieRamAV = r0; }
  /* el ojo rojo, más vivo (la cámara sigue siendo la del fondo): es la voz; y el nicho, que brilla en rojo */
  const o = toPx(PJ(mx, -231, mz - 1)), s0 = PS(mz) * U, n = toPx(PJ(mx, -140, mz)); haloMAV(n[0], n[1], 190 * s0, '255,40,30', .22); haloMAV(o[0], o[1], 90 * s0, '255,40,24', .35); haloMAV(o[0], o[1], 26 * s0, '255,120,90', .55); haloMAV(o[0], o[1], 9 * s0, '255,236,220', .8); }
/* dibuja en el mundo, con una cámara que pone el suelo bajo x = 0 en (fx, fy) de la pantalla (fracciones) a ps unidades por cm */
function mundoMAV(fx, fy, ps, fn) { camSet(cEnc(-(fx - .5) * 1000 * W / H / ps, 500, ps, 0, (fy - .5) * 1000, 120, -40)); const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }); T0(); }
/* RAMIRO CON EL FAROL DE PILOTO, delante y grande, mirando a la máquina (a la izquierda), con el filo rojo de la máquina y la luz del farol.
   cfg.ram: [fx, fy, ps] */
function ramiroMAV(cfg) { const [fx, fy, ps] = cfg.ram, t = cfg.t; let F = null;
  /* detrás de él, del lado de la máquina, el rojo que lo despega del fondo */ haloMAV(W * fx - ps * U * 22, H * fy - ps * U * 30, ps * U * 62, '255,36,24', .3);
  mundoMAV(fx, fy, ps, put_ => { const T2 = T_TP; T_TP = -100; try { const r = typeof ramiroCV === 'function' ? ramiroCV(put_, t, 0, 500, { flip: true, eye: cfgMAV('eye', 'f'), farol: true, farolLado: 'delante', piloto: { ojos: true, luz: 0, llama: 1, calor: .5, happy: false } }) : null; F = r && r.farol; } finally { T_TP = T2; } });
  /* la luz del farol: cálida y, en el centro, el azul de Piloto */
  if (F) { const q = toPx(PJ(F[0], -F[1], F[2])); haloMAV(q[0], q[1], ps * U * 70, '255,190,110', .32); haloMAV(q[0], q[1], ps * U * 22, '150,200,255', .35); } }
/* ---------- la de la película (16:9) ---------- */
function miniPeliMAV() { const k = H / 1080, cx = W / 2;
  const cfg = { t: cfgMAV('t', 1233.6), maq: cfgMAV('maq', [60, 30, 640, 150, 2.0, -400, 20]), ram: cfgMAV('ram', [.72, .97, 12]) };
  fondoMAV(cfg); velaMAV(W, 0, W * .45, 0, 'rgba(4,2,4,.75)', 'rgba(4,2,4,0)'); ramiroMAV(cfg);
  /* el título arriba, sobre una franja oscura; el rótulo de abajo */
  velaMAV(0, 0, 0, H * .38, 'rgba(4,2,4,.8)', 'rgba(4,2,4,0)'); velaMAV(0, H * .76, 0, H, 'rgba(6,2,2,0)', 'rgba(6,2,2,.85)');
  const pitch = cfgMAV('pitch', 31) * k; ledMAV('ALTA VOZ', cx, cfgMAV('yT', .16) * H, pitch, { placa: 'rgba(4,8,8,.6)' });
  rotuloMAV('LA PELÍCULA FINAL DE RAMIRO LAGOS', cfgMAV('xS', .31) * W, H * cfgMAV('yS', .92), cfgMAV('pxS', 74) * k, { col0: '#fff4dc', col1: '#ffc870', grosor: .14 }); }
/* ---------- la del short (9:16) ---------- */
function miniShortMAV() { const k = W / 1080, cx = W / 2;
  const cfg = { t: cfgMAV('t', 1233.6), maq: cfgMAV('maq', [30, 30, 640, 150, 2.0, -60, 60]), ram: cfgMAV('ram', [.68, .87, 8]) };
  fondoMAV(cfg); ramiroMAV(cfg);
  velaMAV(0, 0, 0, H * .4, 'rgba(4,2,4,.85)', 'rgba(4,2,4,0)'); velaMAV(0, H * .8, 0, H, 'rgba(6,2,2,0)', 'rgba(6,2,2,.92)');
  const pitch = cfgMAV('pitch', 37) * k, y1 = cfgMAV('yT', .1) * H; ledMAV('ALTA', cx, y1, pitch, { placa: 'rgba(4,8,8,.6)' }); ledMAV('VOZ', cx, y1 + 8.4 * pitch, pitch, { placa: 'rgba(4,8,8,.6)' });
  rotuloMAV('LA VOZ ERA', cx, H * cfgMAV('yS', .9), 100 * k, { col0: '#ffffff', col1: '#f0e6dc', grosor: .13 });
  rotuloMAV('UNA MÁQUINA', cx, H * cfgMAV('yS', .9) + 112 * k, 128 * k, { col0: '#ff8a70', col1: '#ff3020', grosor: .12, brillo: 'rgba(255,40,20,.6)' }); }
const FILM = {
  DUR: 1, vertical: MINI_MAV === 'short',
  CHAPTERS: [[0, 'Miniatura']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n))
    .concat(LOAD_AV).filter(([n]) => !OMITE_MAV.test(n))
    .concat([['Afinando los bocadillos…', () => { bocPrep(DLG_PELI); for (let i = 0; i < DLG_PELI.length - 1; i++) DLG_PELI[i].end = Math.min(DLG_PELI[i].end, DLG_PELI[i + 1].t - .25); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => [],
  audioInit: () => filmAudioInitAV(), beds: () => {},
  fade: () => 1,
  draw(t) { POS = {}; T_TP = t; if (MINI_MAV === 'short') miniShortMAV(); else miniPeliMAV(); },
};
bootFilm();
