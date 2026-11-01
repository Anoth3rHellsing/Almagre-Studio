/* =====================================================================
   MAPA DE ALMAGRE · EL DATAPAD (la pantalla, la cámara, la ficha y los botones)
   Tres niveles: ALMAGRE (todo el mapa) → una ZONA (la cámara se acerca y salen sus sitios numerados) → un SITIO
   (aún más cerca, con su foto). Las guaridas son una capa aparte (G), con candado.
   La cámara: cam.x, cam.y = centro en píxeles del mundo; cam.z = aumento (1 = el mapa entero).
   ===================================================================== */
const DP = { modo: 'vista', zona: null, lug: -1, guarida: null, sel: 5, hover: null, tub: false, gua: false, noche: false, nk: 0, sonido: true,
  cam: { x: MW / 2, y: MH / 2, z: 1 }, obj: { x: MW / 2, y: MH / 2, z: 1 }, t: 0, W: 1, H: 1, dpr: 1, quieto: matchMedia('(prefers-reduced-motion: reduce)').matches };
const $ = id => document.getElementById(id);
const CV = $('mapa'), CX = CV.getContext('2d'), [FC, FG] = lienzo(MW, MH);
const zonaPorId = id => ZONAS.find(z => z.id === id);
/* ---------- la cámara ---------- */
function vista(z) { const vw = MW / z, vh = vw * DP.H / DP.W; return [vw, vh]; }
function encuadra(c) { const [vw, vh] = vista(c.z); c.x = vw >= MW ? MW / 2 : clamp(c.x, vw / 2, MW - vw / 2); c.y = vh >= MH ? MH / 2 : clamp(c.y, vh / 2, MH - vh / 2); return c; }
function apunta(x, y, z) { DP.obj = encuadra({ x, y, z: clamp(z, 1, 9) }); if (DP.quieto) DP.cam = { ...DP.obj }; }
const aPantalla = (x, y) => { const [vw, vh] = vista(DP.cam.z), s = DP.W / vw; return [(x - (DP.cam.x - vw / 2)) * s, (y - (DP.cam.y - vh / 2)) * s]; };
const aMundo = (sx, sy) => { const [vw, vh] = vista(DP.cam.z), s = DP.W / vw; return [sx / s + DP.cam.x - vw / 2, sy / s + DP.cam.y - vh / 2]; };
function zoomZona(Z) { const [x, y, w, h] = Z.r; return clamp(Math.min(MW / (w * 1.12), MW * DP.H / DP.W / (h * 1.12)), 1.4, 5.5); }
/* ---------- el sonido (pitidos cuadrados de 8 bits; arranca con el primer toque) ---------- */
let AC = null;
function pita(f1, f2 = f1, dur = .06, tipo = 'square', vol = .05) { if (!DP.sonido) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
  const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime; o.type = tipo; o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0005, t0 + dur); o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + dur + .02); } catch (e) { /* sin audio */ } }
const sTic = () => pita(1320, 1320, .03), sAbre = () => { pita(660, 990, .07); setTimeout(() => pita(990, 1480, .07), 60); }, sVuelve = () => pita(880, 440, .09), sNo = () => pita(160, 120, .12, 'square', .04);
/* ---------- estados ---------- */
function abreVista() { DP.modo = 'vista'; DP.zona = null; DP.lug = -1; DP.guarida = null; apunta(MW / 2, MH / 2, 1); ficha(); hashPon(''); }
function abreZona(id, sin) { const Z = zonaPorId(id); if (!Z) return abreVista(); DP.modo = 'zona'; DP.zona = Z; DP.lug = -1; DP.guarida = null; DP.sel = ZONAS.indexOf(Z);
  apunta(Z.r[0] + Z.r[2] / 2, Z.r[1] + Z.r[3] / 2, zoomZona(Z)); if (!sin) sAbre(); ficha(); hashPon(Z.id); }
function abreLugar(i, sin) { const Z = DP.zona; if (!Z) return; i = (i + Z.lug.length) % Z.lug.length; const L0 = Z.lug[i]; DP.modo = 'lugar'; DP.lug = i;
  apunta(L0.x, L0.y, Math.max(zoomZona(Z) * 1.5, 5)); if (!sin) sAbre(); ficha(); hashPon(Z.id + '-' + L0.id); }
function abreGuarida(id, sin) { const G0 = GUARIDAS.find(g => g.id === id); if (!G0) return; DP.modo = 'guarida'; DP.guarida = G0; DP.zona = null; DP.lug = -1; if (!DP.gua) capa('gua', true);
  apunta(G0.x, G0.y, 3); if (!sin) sAbre(); ficha(); hashPon('guarida-' + G0.id); }
function vuelve() { if (DP.modo === 'lugar') { sVuelve(); abreZona(DP.zona.id, true); } else if (DP.modo === 'zona' || DP.modo === 'guarida') { sVuelve(); abreVista(); } else sNo(); }
function capa(k, v) { DP[k] = v ?? !DP[k]; const b = { tub: 'bTubos', gua: 'bGuaridas', noche: 'bNoche', sonido: 'bSonido' }[k]; $(b).setAttribute('aria-pressed', String(DP[k])); sTic(); if (k === 'gua' && DP.modo === 'vista') ficha(); }
/* la dirección (#calle, #calle-molienda, #guarida-pico) para poder mandar un sitio */
function hashPon(h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { /* sin historial */ } }
function hashLee() { const h = decodeURIComponent(location.hash.slice(1)); if (!h) return abreVista();
  if (h.startsWith('guarida-')) return abreGuarida(h.slice(8), true);
  const [zid, lid] = h.split('-'); const Z = zonaPorId(zid); if (!Z) return abreVista(); abreZona(zid, true);
  if (lid) { const i = Z.lug.findIndex(l => l.id === lid); if (i >= 0) abreLugar(i, true); } }
/* ---------- la ficha (panel de la derecha) ---------- */
function sprite(id, o = {}, k = 2) { const src = elencoCanvas(id, o), c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.getContext('2d').drawImage(src, 0, 0);
  c.style.width = src.width * k + 'px'; c.style.height = src.height * k + 'px'; return c; }
function fotoEn(el, id) { const src = fotoLienzo(id), c = document.createElement('canvas'); c.width = FW; c.height = FH; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(src, 0, 0); el.prepend(c); }
const pelis = s => `<div class="pelis">${s.split(' · ').map(p => `<span class="peli">${p}</span>`).join('')}</div>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const gente = Q => `<div class="gente">${Q.map(([id, n], i) => `<figure data-spr="${i}"><figcaption>${esc(n)}</figcaption></figure>`).join('')}</div>`;
function ponGente(root, Q, k) { root.querySelectorAll('[data-spr]').forEach(f => { const [id, , o] = Q[+f.dataset.spr]; f.prepend(sprite(id, o || {}, k)); }); }
function ficha() {
  const I = $('info'); let html = '';
  if (DP.modo === 'vista') {
    html = `<p class="kicker">De oeste a este · del río al mar</p><h2>Almagre</h2>
      <p>El río con su presa, la Ribera, la Plaza Mayor, la calle Almagre, el Parque del Invernadero, el paseo de la Bruma y la playa. Toca un sitio del mapa para acercarte.</p>
      <h3>Zonas</h3><div class="lista">${ZONAS.map((Z, i) => `<button class="fila" type="button" data-zona="${Z.id}"><span data-foto="${Z.lug[0].id}"></span><span><b>${esc(Z.nom)}${Z.nuevo ? '<span class="nuevo">NUEVO</span>' : ''}</b><small>${esc(Z.sub)} · ${Z.lug.length} sitios</small></span></button>`).join('')}</div>
      <h3>Guaridas</h3><p>${DP.gua ? 'Las guaridas están en rojo en el mapa, con candado. Toca una para abrir su expediente.' : 'Cinco expedientes con candado: la presa, Pico Nevado, Ciudad Rejilla, el Monte Toalla y la Isla Gris. Enciende la capa GUARIDAS para verlos.'}</p>`;
  } else if (DP.modo === 'zona') {
    const Z = DP.zona, Q = []; for (const L0 of Z.lug) for (const q of L0.quien) if (!Q.some(x => x[1] === q[1].replace(/ \(.*\)/, '') || x[0] === q[0])) Q.push(q);
    html = `<p class="kicker">${esc(Z.sub)} · cuadrícula ${cuadricula(Z.r[0] + Z.r[2] / 2, Z.r[1] + Z.r[3] / 2)}</p><h2>${esc(Z.nom)}${Z.nuevo ? '<span class="nuevo">NUEVO</span>' : ''}</h2>
      ${Z.errata ? `<div class="errata"><b>Fe de erratas</b>${esc(Z.errata)}</div>` : ''}<p>${esc(Z.txt)}</p>
      ${Q.length ? `<h3>Quién anda por aquí</h3>${gente(Q)}` : ''}
      <h3>Sitios · ${Z.lug.length}</h3><div class="lugares">${Z.lug.map((L0, i) => `<button class="tarjeta" type="button" data-lug="${i}"><span><em>${i + 1}</em>${esc(L0.nom)}</span></button>`).join('')}</div>`;
    I.innerHTML = html; ponGente(I, Q, 2); I.querySelectorAll('[data-lug]').forEach(b => fotoEn(b, Z.lug[+b.dataset.lug].id));
  } else if (DP.modo === 'lugar') {
    const Z = DP.zona, L0 = Z.lug[DP.lug], A = Z.lug[(DP.lug - 1 + Z.lug.length) % Z.lug.length], B = Z.lug[(DP.lug + 1) % Z.lug.length];
    html = `<div class="foto" id="fotoG"></div><p class="kicker">${esc(Z.nom)} · ${DP.lug + 1} de ${Z.lug.length}</p><h2>${esc(L0.nom)}</h2><p>${esc(L0.txt)}</p>
      ${L0.quien.length ? `<h3>Quién está</h3>${gente(L0.quien)}` : ''}<h3>Sale en</h3>${pelis(L0.peli)}
      <div class="navlug"><button type="button" data-ir="-1">◀ ${esc(A.nom)}</button><button type="button" data-ir="1">${esc(B.nom)} ▶</button></div>`;
    I.innerHTML = html; fotoEn($('fotoG'), L0.id); ponGente(I, L0.quien, 3);
  } else if (DP.modo === 'guarida') {
    const G0 = DP.guarida;
    html = `<div class="foto" id="fotoG"><span class="sello">CLASIFICADO</span></div><p class="kicker">Guarida · con candado</p><h2>${esc(G0.nom)}</h2><p>${esc(G0.txt)}</p>
      <h3>Expediente</h3>${gente(G0.quien)}<h3>Sale en</h3>${pelis(G0.peli)}`;
    I.innerHTML = html; fotoEn($('fotoG'), G0.id); ponGente(I, G0.quien, 3);
  }
  if (DP.modo === 'vista') { I.innerHTML = html; I.querySelectorAll('[data-foto]').forEach(s => { const b = s.parentElement; s.remove(); fotoEn(b, s.dataset.foto); }); }
  I.querySelectorAll('[data-zona]').forEach(b => { b.onclick = () => abreZona(b.dataset.zona); b.onmouseenter = () => { DP.hover = { zona: zonaPorId(b.dataset.zona) }; }; b.onmouseleave = () => { DP.hover = null; }; });
  I.querySelectorAll('[data-lug]').forEach(b => { b.onclick = () => abreLugar(+b.dataset.lug); b.onmouseenter = () => { DP.hover = { lug: +b.dataset.lug }; }; b.onmouseleave = () => { DP.hover = null; }; });
  I.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => abreLugar(DP.lug + +b.dataset.ir); });
  I.scrollTop = 0; miga();
  $('ayuda').textContent = DP.modo === 'vista' ? 'Toca un sitio para acercarte' : DP.modo === 'zona' ? 'Toca un número para ver el sitio' : 'Arrastra para moverte · rueda o pellizco para el zoom';
}
function miga() { const M = $('miga'), partes = [['ALMAGRE', () => { sVuelve(); abreVista(); }]];
  if (DP.zona) partes.push([DP.zona.nom, () => { sVuelve(); abreZona(DP.zona.id, true); }]);
  if (DP.modo === 'lugar') partes.push([DP.zona.lug[DP.lug].nom, null]);
  if (DP.modo === 'guarida') partes.push(['GUARIDAS', () => { sVuelve(); abreVista(); }], [DP.guarida.nom, null]);
  M.innerHTML = ''; partes.forEach(([n, f], i) => { if (i) { const s = document.createElement('span'); s.className = 'sep'; s.textContent = '▸'; M.append(s); }
    const b = document.createElement('button'); b.type = 'button'; b.textContent = n; if (i === partes.length - 1) b.setAttribute('aria-current', 'location'); if (f) b.onclick = f; M.append(b); }); }
const cuadricula = (x, y) => 'ABCDEFGH'[clamp(Math.floor(x / 80), 0, 7)] + (clamp(Math.floor(y / 72), 0, 4) + 1);
/* ---------- tocar el mapa ---------- */
function queHay(sx, sy) {
  const [wx, wy] = aMundo(sx, sy), rr = 16 * DP.dpr;
  if (DP.gua) for (const G0 of GUARIDAS) { const [px, py] = aPantalla(G0.x, G0.y); if (Math.hypot(px - sx, py - sy) < rr) return { guarida: G0 }; }
  if (DP.zona) { let best = null, bd = rr; DP.zona.lug.forEach((L0, i) => { const [px, py] = aPantalla(L0.x, L0.y), d = Math.hypot(px - sx, py - sy); if (d < bd) { bd = d; best = i; } }); if (best !== null) return { lug: best }; }
  let Z0 = null, area = 1e9; for (const Z of ZONAS) { const [x, y, w, h] = Z.r; if (wx >= x && wx < x + w && wy >= y && wy < y + h && w * h < area) { area = w * h; Z0 = Z; } }
  return Z0 ? { zona: Z0 } : null;
}
function toca(sx, sy) { const h = queHay(sx, sy); if (!h) return sNo();
  if (h.guarida) return abreGuarida(h.guarida.id); if (h.lug !== undefined) return abreLugar(h.lug);
  if (h.zona) { if (DP.zona === h.zona) { if (DP.modo === 'lugar') abreZona(h.zona.id); else sTic(); return; } abreZona(h.zona.id); } }
const PUNTEROS = new Map(); let ARR = null;
CV.addEventListener('pointerdown', e => { CV.setPointerCapture(e.pointerId); PUNTEROS.set(e.pointerId, [e.offsetX, e.offsetY]);
  if (PUNTEROS.size === 1) ARR = { x: e.offsetX, y: e.offsetY, cx: DP.cam.x, cy: DP.cam.y, mov: 0 };
  else if (PUNTEROS.size === 2) { const [a, b] = [...PUNTEROS.values()]; ARR = { pinza: Math.hypot(a[0] - b[0], a[1] - b[1]), z: DP.cam.z, mov: 99 }; } });
CV.addEventListener('pointermove', e => {
  if (PUNTEROS.has(e.pointerId)) PUNTEROS.set(e.pointerId, [e.offsetX, e.offsetY]);
  if (ARR && PUNTEROS.size === 2 && ARR.pinza) { const [a, b] = [...PUNTEROS.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); const z = clamp(ARR.z * d / ARR.pinza, 1, 9); DP.cam.z = DP.obj.z = z; encuadra(DP.cam); DP.obj = { ...DP.cam }; return; }
  if (ARR && PUNTEROS.size === 1) { const dx = e.offsetX - ARR.x, dy = e.offsetY - ARR.y; ARR.mov = Math.max(ARR.mov, Math.hypot(dx, dy));
    if (ARR.mov > 5) { $('mapaCaja').classList.add('arrastra'); const [vw] = vista(DP.cam.z), k = vw / CV.clientWidth; DP.cam.x = ARR.cx - dx * k; DP.cam.y = ARR.cy - dy * k; encuadra(DP.cam); DP.obj = { ...DP.cam }; } return; }
  const h = queHay(e.offsetX * DP.dpr, e.offsetY * DP.dpr); DP.hover = h; CV.style.cursor = h ? 'pointer' : 'grab'; });
const suelta = e => { PUNTEROS.delete(e.pointerId); $('mapaCaja').classList.remove('arrastra');
  if (ARR && PUNTEROS.size === 0) { if (ARR.mov <= 5 && e.type === 'pointerup') toca(e.offsetX * DP.dpr, e.offsetY * DP.dpr); ARR = null; } };
CV.addEventListener('pointerup', suelta); CV.addEventListener('pointercancel', suelta);
CV.addEventListener('pointerleave', () => { if (!ARR) DP.hover = null; });
CV.addEventListener('wheel', e => { e.preventDefault(); const sx = e.offsetX * DP.dpr, sy = e.offsetY * DP.dpr, [wx, wy] = aMundo(sx, sy), z0 = DP.cam.z, z1 = clamp(z0 * Math.exp(-e.deltaY * .0016), 1, 9);
  DP.cam.z = z1; DP.cam.x = wx - (wx - DP.cam.x) * z0 / z1; DP.cam.y = wy - (wy - DP.cam.y) * z0 / z1; encuadra(DP.cam); DP.obj = { ...DP.cam }; }, { passive: false });
/* ---------- teclado ---------- */
function moverSel(dx, dy) { const [x0, y0] = ZONAS[DP.sel].a; let best = -1, bs = 1e9;
  ZONAS.forEach((Z, i) => { if (i === DP.sel) return; const ex = Z.a[0] - x0, ey = Z.a[1] - y0, d = Math.hypot(ex, ey), dot = (ex * dx + ey * dy) / (d || 1); if (dot < .3) return; const sc = d / dot; if (sc < bs) { bs = sc; best = i; } });
  if (best >= 0) { DP.sel = best; DP.hover = { zona: ZONAS[best] }; sTic(); } }
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return; const k = e.key, enBoton = document.activeElement && document.activeElement.tagName === 'BUTTON';
  if (k === 'Escape' || (k === 'Backspace' && !enBoton)) { e.preventDefault(); return vuelve(); }
  if (k === 't' || k === 'T') return capa('tub'); if (k === 'g' || k === 'G') return capa('gua'); if (k === 'n' || k === 'N') return capa('noche'); if (k === 's' || k === 'S') return capa('sonido');
  if (k === 'r' || k === 'R') return estasAqui();
  const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
  if (DP.modo === 'vista') { if (dir) { e.preventDefault(); moverSel(...dir); } else if (k === 'Enter' && !enBoton) { e.preventDefault(); abreZona(ZONAS[DP.sel].id); } }
  else if (DP.modo === 'zona') { if (dir) { e.preventDefault(); const n = DP.zona.lug.length, i = DP.hover && DP.hover.lug !== undefined ? DP.hover.lug : -1; DP.hover = { lug: (i + (dir[0] || dir[1]) + n) % n }; sTic(); }
    else if (k === 'Enter' && !enBoton) { e.preventDefault(); abreLugar(DP.hover && DP.hover.lug !== undefined ? DP.hover.lug : 0); } }
  else if (DP.modo === 'lugar' && dir && dir[0]) { e.preventDefault(); abreLugar(DP.lug + dir[0]); }
});
function estasAqui() { abreZona('parque', true); abreLugar(0); }
$('bVolver').onclick = vuelve; $('bRamiro').onclick = estasAqui; $('bTubos').onclick = () => capa('tub'); $('bGuaridas').onclick = () => capa('gua'); $('bNoche').onclick = () => capa('noche'); $('bSonido').onclick = () => capa('sonido');
/* ---------- dibujar ---------- */
function etiqueta(txt, x, y, o = {}) { const g = CX, fs = Math.round((o.tam || 12) * DP.dpr * clamp(DP.W / DP.dpr / 860, .78, 1)); g.font = `${o.peso || 600} ${fs}px "Pixelify Sans", "Courier New", monospace`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle';
  if ((o.al || 'center') === 'center') { const w = g.measureText(txt).width; x = clamp(x, w / 2 + 4 * DP.dpr, DP.W - w / 2 - 4 * DP.dpr); } g.lineJoin = 'round'; g.lineWidth = Math.max(2, fs * .28); g.strokeStyle = o.borde || 'rgba(16,20,26,.92)'; g.strokeText(txt, x, y); g.fillStyle = o.color || '#fff4dc'; g.fillText(txt, x, y); return g.measureText(txt).width; }
function corchetes(r, col, puls) { const [x, y, w, h] = r, [ax, ay] = aPantalla(x, y), [bx, by] = aPantalla(x + w, y + h), L0 = Math.min(18 * DP.dpr, (bx - ax) / 3), lw = Math.max(2, Math.round(2 * DP.dpr)), o = puls * 3 * DP.dpr;
  CX.fillStyle = col; for (const [cx, cy, sx, sy] of [[ax - o, ay - o, 1, 1], [bx + o, ay - o, -1, 1], [ax - o, by + o, 1, -1], [bx + o, by + o, -1, -1]]) { CX.fillRect(cx, cy, L0 * sx, lw * sy); CX.fillRect(cx, cy, lw * sx, L0 * sy); } }
function chincheta(x, y, txt, on, col = '#ffd166') { const r = Math.round(9 * DP.dpr), lw = Math.max(2, Math.round(2 * DP.dpr));
  CX.fillStyle = 'rgba(10,14,18,.9)'; CX.fillRect(x - r - lw, y - r - lw, (r + lw) * 2, (r + lw) * 2); CX.fillStyle = on ? col : '#fff4dc'; CX.fillRect(x - r, y - r, r * 2, r * 2);
  CX.fillStyle = '#10141a'; CX.font = `700 ${Math.round(12 * DP.dpr)}px "Pixelify Sans", monospace`; CX.textAlign = 'center'; CX.textBaseline = 'middle'; CX.fillText(txt, x, y + DP.dpr * .5); }
function dibuja() {
  const g = CX, t = DP.t; g.imageSmoothingEnabled = false;
  /* el mundo (día y noche mezclados) con lo que se mueve */
  FG.globalAlpha = 1; FG.drawImage(MUNDO.dia, 0, 0); if (DP.nk > .01) { FG.globalAlpha = DP.nk; FG.drawImage(MUNDO.noche, 0, 0); FG.globalAlpha = 1; } mundoAnima(FG, t, DP.nk > .5);
  const [vw, vh] = vista(DP.cam.z); g.fillStyle = '#0c161b'; g.fillRect(0, 0, DP.W, DP.H); g.drawImage(FC, DP.cam.x - vw / 2, DP.cam.y - vh / 2, vw, vh, 0, 0, DP.W, DP.H);
  const puls = (Math.sin(t * 5) + 1) / 2, s = DP.W / vw;
  /* las tuberías de A.G.U.A. */
  if (DP.tub) { g.save(); g.lineWidth = Math.max(2, 2.5 * DP.dpr); g.setLineDash([6 * DP.dpr, 5 * DP.dpr]); g.lineDashOffset = -t * 18 * DP.dpr; g.strokeStyle = 'rgba(108,196,240,.95)'; g.shadowColor = '#6cc4f0'; g.shadowBlur = 6 * DP.dpr;
    for (const [a, b] of TUBOS) { const [ax, ay] = aPantalla(...TAPAS[a]), [bx, by] = aPantalla(...TAPAS[b]); g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, ay); g.lineTo(bx, by); g.stroke(); }
    g.restore(); for (const k in TAPAS) { const [x, y] = aPantalla(...TAPAS[k]), r = 4 * DP.dpr; g.fillStyle = '#0c2430'; g.fillRect(x - r - 2, y - r - 2, r * 2 + 4, r * 2 + 4); g.fillStyle = '#6cc4f0'; g.fillRect(x - r, y - r, r * 2, r * 2); g.fillStyle = '#0c2430'; g.fillRect(x - 1 * DP.dpr, y - r + 2 * DP.dpr, 2 * DP.dpr, r * 2 - 4 * DP.dpr); } }
  /* lo que está señalado: el sitio bajo el dedo o el elegido con las flechas */
  const hz = DP.hover && DP.hover.zona;
  if (DP.modo === 'vista') { const Zs = hz || ZONAS[DP.sel]; corchetes(Zs.r, '#ffd166', puls); }
  else if (DP.zona) corchetes(DP.zona.r, 'rgba(255,209,102,.55)', 0);
  if (hz && DP.zona && hz !== DP.zona) corchetes(hz.r, '#ffd166', puls);
  /* los nombres de las zonas */
  for (const Z of ZONAS) { const [x, y] = aPantalla(...Z.a); if (x < -60 || x > DP.W + 60 || y < -20 || y > DP.H + 20) continue;
    const enfoque = DP.zona === Z, apagada = DP.zona && !enfoque, on = (DP.modo === 'vista' && (hz ? hz === Z : ZONAS[DP.sel] === Z)) || hz === Z;
    if (enfoque && DP.modo !== 'vista') continue;
    const w = etiqueta(Z.corto, x, y, { tam: apagada ? 10 : 12, color: on ? '#ffd166' : apagada ? 'rgba(255,244,220,.65)' : '#fff4dc' });
    if (Z.nuevo && !apagada) { const tx = x + w / 2 + 4 * DP.dpr; g.font = `700 ${Math.round(9 * DP.dpr)}px "Pixelify Sans", monospace`; const tw = g.measureText('NUEVO').width + 6 * DP.dpr; g.fillStyle = '#ff6b5e'; g.fillRect(tx, y - 6 * DP.dpr, tw, 12 * DP.dpr); g.fillStyle = '#1a0e0c'; g.textAlign = 'left'; g.fillText('NUEVO', tx + 3 * DP.dpr, y + .5 * DP.dpr); } }
  /* los sitios de la zona, numerados */
  if (DP.zona) DP.zona.lug.forEach((L0, i) => { const [x, y] = aPantalla(L0.x, L0.y), on = DP.lug === i || (DP.hover && DP.hover.lug === i);
    if (on) { const r = (13 + puls * 4) * DP.dpr; g.strokeStyle = '#ffd166'; g.lineWidth = 2 * DP.dpr; g.strokeRect(x - r, y - r, r * 2, r * 2); }
    chincheta(x, y, String(i + 1), on); if (on || (DP.cam.z > 3.2 && DP.W / DP.dpr > 620)) etiqueta(L0.nom, x, y - 20 * DP.dpr, { tam: 11, color: on ? '#ffd166' : '#fff4dc' }); });
  /* las guaridas, en rojo y con candado */
  if (DP.gua) for (const G0 of GUARIDAS) { let [x, y] = aPantalla(G0.x, G0.y); if (x < -20 * DP.dpr || x > DP.W + 20 * DP.dpr || y < -20 * DP.dpr || y > DP.H + 20 * DP.dpr) continue; x = clamp(x, 14 * DP.dpr, DP.W - 14 * DP.dpr); y = clamp(y, 14 * DP.dpr, DP.H - 14 * DP.dpr); const on = DP.guarida === G0 || (DP.hover && DP.hover.guarida === G0), r = 8 * DP.dpr;
    g.fillStyle = '#1a0e0c'; g.fillRect(x - r - 2 * DP.dpr, y - r - 2 * DP.dpr, (r + 2 * DP.dpr) * 2, (r + 2 * DP.dpr) * 2); g.fillStyle = on ? '#ffd166' : '#ff6b5e'; g.fillRect(x - r, y - r, r * 2, r * 2);
    g.fillStyle = '#1a0e0c'; g.fillRect(x - 4 * DP.dpr, y - 1 * DP.dpr, 8 * DP.dpr, 6 * DP.dpr); g.fillRect(x - 3 * DP.dpr, y - 5 * DP.dpr, 2 * DP.dpr, 4 * DP.dpr); g.fillRect(x + 1 * DP.dpr, y - 5 * DP.dpr, 2 * DP.dpr, 4 * DP.dpr); g.fillRect(x - 3 * DP.dpr, y - 6 * DP.dpr, 6 * DP.dpr, 2 * DP.dpr);
    const izq = x > DP.W * .8; etiqueta(G0.nom.toUpperCase(), izq ? x - 14 * DP.dpr : x + 14 * DP.dpr, y, { tam: 10, al: izq ? 'right' : 'left', color: on ? '#ffd166' : '#ffb0a8' }); }
  /* Ramiro: ESTÁS AQUÍ, sobre el estanque */
  { const [x, y] = aPantalla(448, 200), sp = elencoCanvas('ramiro', { spy: true, blink: Math.sin(t * 1.3) > .97 }), k = Math.max(2, Math.round(clamp(s * .55, 1.5 * DP.dpr, 4 * DP.dpr))), by = Math.round(Math.sin(t * 2.6) * 2 * DP.dpr);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - 7 * k, y + 2 * k, 14 * k, 2 * k); g.drawImage(sp, Math.round(x - sp.width * k / 2), Math.round(y - sp.height * k + by), sp.width * k, sp.height * k);
    if (Math.sin(t * 4) > -.4) etiqueta('ESTÁS AQUÍ', x, y + 9 * DP.dpr, { tam: 11, color: '#ffd166' }); }
  /* la brújula y la escala (1 píxel del mapa = 5 m) */
  { const x = 22 * DP.dpr, y = DP.H - 24 * DP.dpr, a = 9 * DP.dpr; g.fillStyle = 'rgba(10,14,18,.75)'; g.fillRect(x - a - 6 * DP.dpr, y - a - 14 * DP.dpr, a * 2 + 12 * DP.dpr, a * 2 + 20 * DP.dpr);
    g.fillStyle = '#ff6b5e'; g.beginPath(); g.moveTo(x, y - a); g.lineTo(x + a * .5, y); g.lineTo(x - a * .5, y); g.fill(); g.fillStyle = '#fff4dc'; g.beginPath(); g.moveTo(x, y + a); g.lineTo(x + a * .5, y); g.lineTo(x - a * .5, y); g.fill();
    etiqueta('N', x, y - a - 6 * DP.dpr, { tam: 9 });
    const pasos = [50, 100, 200, 500, 1000]; let m = 200; for (const p of pasos) if (p / 5 * s > 50 * DP.dpr) { m = p; break; } const L0 = m / 5 * s, bx = 46 * DP.dpr, byy = DP.H - 14 * DP.dpr;
    g.fillStyle = 'rgba(10,14,18,.75)'; g.fillRect(bx - 4 * DP.dpr, byy - 16 * DP.dpr, L0 + 8 * DP.dpr, 22 * DP.dpr); g.fillStyle = '#fff4dc'; g.fillRect(bx, byy, L0, 2 * DP.dpr); g.fillRect(bx, byy - 4 * DP.dpr, 2 * DP.dpr, 6 * DP.dpr); g.fillRect(bx + L0 - 2 * DP.dpr, byy - 4 * DP.dpr, 2 * DP.dpr, 6 * DP.dpr);
    etiqueta(m >= 1000 ? m / 1000 + ' KM' : m + ' M', bx + L0 / 2, byy - 8 * DP.dpr, { tam: 9 }); }
  /* río y mar, rotulados en los bordes como en el mapa de las tuberías */
  if (DP.cam.z < 1.6) { const [rx, ry] = aPantalla(52, 178); etiqueta('RÍO ALMAGRE', rx, ry, { tam: 10, color: '#bfe4ff' }); const [mx, my] = aPantalla(614, 270); etiqueta('MAR', mx, my, { tam: 10, color: '#bfe4ff' }); }
}
/* ---------- el bucle ---------- */
function mide() { const r = CV.getBoundingClientRect(); DP.dpr = Math.min(2, window.devicePixelRatio || 1); DP.W = Math.max(1, Math.round(r.width * DP.dpr)); DP.H = Math.max(1, Math.round(r.height * DP.dpr)); CV.width = DP.W; CV.height = DP.H; encuadra(DP.cam); encuadra(DP.obj); }
let T_ANT = performance.now();
function bucle(ahora) { const dt = Math.min(.1, (ahora - T_ANT) / 1000); T_ANT = ahora; DP.t += DP.quieto ? dt * .25 : dt;
  const k = DP.quieto ? 1 : 1 - Math.exp(-dt * 6.5); for (const c of ['x', 'y', 'z']) DP.cam[c] += (DP.obj[c] - DP.cam[c]) * k; encuadra(DP.cam);
  DP.nk += ((DP.noche ? 1 : 0) - DP.nk) * (DP.quieto ? 1 : 1 - Math.exp(-dt * 3));
  dibuja(); requestAnimationFrame(bucle); }
function reloj() { const d = new Date(), dias = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'], meses = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  $('fecha').textContent = `${dias[d.getDay()]} ${String(d.getDate()).padStart(2, '0')} ${meses[d.getMonth()]}`; $('hora').textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
function arranca() {
  mundoPinta(); const h = new Date().getHours(); DP.noche = h >= 20 || h < 7; DP.nk = DP.noche ? 1 : 0; $('bNoche').setAttribute('aria-pressed', String(DP.noche));
  mide(); new ResizeObserver(mide).observe(CV); reloj(); setInterval(reloj, 10000);
  hashLee(); DP.cam = { ...DP.obj }; addEventListener('hashchange', hashLee);
  requestAnimationFrame(bucle);
  window.__dp = DP; window.__abre = { vista: abreVista, zona: abreZona, lugar: abreLugar, guarida: abreGuarida, capa };
}
if (document.fonts && document.fonts.load) Promise.race([document.fonts.load('600 12px "Pixelify Sans"'), new Promise(r => setTimeout(r, 1500))]).finally(arranca); else arranca();
