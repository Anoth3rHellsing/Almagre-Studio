/* =====================================================================
   LIENZO · REPRODUCTOR. La película es un objeto FILM (el mismo contrato que Almagre 3D):
     { titulo, DUR, vertical: true (si nace en 9:16),
       tomas: [{t0, escena, nombre, estilo (si no, el de la escena), camara: (t, u, s) => cámara, entra: 'corte'|'disolver'|'negro'|'papel'|'tinta'|'pagina'|'mosaico', dur, aparece: seg (la escena se pinta sola), post}],
       dialogos, rotulos (ver LETRA), encima(t): dibujo final, events(): [[t, at => sonido]…], beds(t, now), audioInit(ac), fade(t), post: {marco, vineta, papel, tono} }
   Modo prueba: ?t=SEG (&calidad=baja|media|alta). window.__seek, __perf, __audioTest, __renderSong, __inspecciona, __planta, __hoja, __huella.
   ===================================================================== */
const btn = document.getElementById('play'), bar = document.getElementById('bar'), chap = document.getElementById('chap'), STAGE = document.getElementById('stage'), QS = new URLSearchParams(location.search);
resize = function () { const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); let w = Math.max(160, Math.round(r.width * dpr)), h = Math.max(90, Math.round(r.height * dpr)); const k = h > w ? Math.min(1, 1080 / w, 1920 / h) : Math.min(1, 1920 / w, 1080 / h); w = Math.round(w * k); h = Math.round(h * k); if (w === W && h === H) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; return true; };
let T = 0, PLAY = false, TT = 0, LASTF = performance.now(), FROZ = null, READY = false, HPINT = 0; const TEST = QS.has('t');
const tomaEn = t => { let k = 0; FILM.tomas.forEach((q, i) => { if (t >= q.t0) k = i; }); return k; };
const finToma = i => FILM.tomas[i].t1 ?? (FILM.tomas[i + 1] ? FILM.tomas[i + 1].t0 : FILM.DUR);
function camaraDe(i, t) { const q = FILM.tomas[i], f = finToma(i), c = typeof q.camara === 'function' ? q.camara(t, clamp((t - q.t0) / Math.max(.01, f - q.t0)), t - q.t0) : q.camara || PLANA; if (!c || !['x', 'y', 'zoom'].every(k => c[k] === undefined || isFinite(c[k]))) throw new Error(`toma ${i} «${q.nombre || q.escena}»: la cámara no es {x, y, zoom}: ${JSON.stringify(c)}`);
  /* en vertical una película horizontal mira a quien habla (o al primero que sale) */
  if (portrait() && !FILM.vertical && !c.fija) { const E = ESCENAS[q.escena], A = recoge(E, t).actores.filter(a => !a.cosa && a.prof > .6), d = (FILM.dialogos || []).find(k => t >= k.t - .3 && t < (k.end ?? k.t + 2)), a = A.find(k => d && k.quien === d.who) || A[0]; if (a) return { ...c, x: a.x }; } return c; }
function falta(q, i) { throw new Error(`la toma ${i} pide la escena «${q.escena}» y no existe (hay: ${Object.keys(ESCENAS).join(', ')})`); }
function pintaToma(i, t) { const q = FILM.tomas[i], E = ESCENAS[q.escena]; if (!E) falta(q, i); return pintaEscena(E, t, camaraDe(i, t), { estilo: q.estilo, cerca: deCerca(i), post: { ...FILM.post, ...q.post }, aparece: q.aparece ? clamp((t - q.t0) / q.aparece) : 1 }); }
function transita(q, i, t, u) {
  const A = () => pintaToma(i - 1, t), B = () => pintaToma(i, t); if (q.entra === 'mosaico') return pxWipe(A, B, u); A(); const e = ULT; if (q.entra === 'disolver') return conAlfa(B, sm(u)); if (q.entra === 'tinta') return mancha(B, u, i + 11);
  if (q.entra === 'pagina') { const V = copia(2); B(); const x = -W * 1.06 * eio(u); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.shadowColor = 'rgba(20,10,24,.55)'; ctx.shadowBlur = 40 * U; ctx.shadowOffsetX = 14 * U; ctx.translate(x, 0); ctx.rotate(-.02 * Math.sin(u * PI)); ctx.drawImage(V, 0, 0); ctx.restore(); return; } B();
}
function drawFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; SHX = SHY = 0; T = t;
  if (FILM.draw) FILM.draw(t); else { const i = tomaEn(t), q = FILM.tomas[i], d = q.dur ?? .8, s = t - q.t0, n = FILM.tomas[i + 1], fun = k => k === 'negro' ? '#000' : k === 'papel' ? 'rgb(247,241,228)' : null; if (i && s < d && ['mosaico', 'disolver', 'tinta', 'pagina'].includes(q.entra)) transita(q, i, t, s / d); else pintaToma(i, t); if (fun(q.entra) && s < d) fadeTo(fun(q.entra), 1 - sm(s / d)); if (n && fun(n.entra) && n.t0 - t < (n.dur ?? .8)) fadeTo(fun(n.entra), sm(1 - (n.t0 - t) / (n.dur ?? .8))); }
  if (FILM.encima) FILM.encima(t); if (FILM.dialogos) letraDraw(FILM.dialogos, t); for (const L_ of FILM.rotulos || []) rotuloDraw(L_, t); if (CLIP) clipDraw(t);
}
function fadeTo(col, a) { if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
async function pintaTodo(step) { for (const E of Object.values(ESCENAS)) { E.versiones = {}; E.piezas = null; } LZ.px = 0; HPINT = H; ACA.k = ''; CERCA.clear(); TIRAS.clear(); const V = new Set((FILM.tomas || []).map((q, i) => q.escena + '|' + (q.estilo || '') + '|' + (preparaPisos(ESCENAS[q.escena] || falta(q, i)), deCerca(i) ? 1 : ''))); for (const k of V) { const [id, est, ce] = k.split('|'); await step(`Pintando ${ESCENAS[id].nombre || id}…`, () => { preparaPisos(ESCENAS[id]); montaEscena(ESCENAS[id], est || undefined, !!ce); }); } }
async function load() {
  const step = async (txt, f) => { btn.textContent = txt; await new Promise(r => setTimeout(r, 0)); await f(); };
  try {
    resize(); CAL = CALQ[QS.get('calidad')] ? QS.get('calidad') : 'alta'; await step('Mezclando los pigmentos…', pigmentos); const fu = FILM.fonts || []; if (fu.length && document.fonts) await Promise.race([Promise.all(fu.map(f => document.fonts.load(f).catch(() => 0))), new Promise(r => setTimeout(r, 2500))]);
    for (const [txt, f] of FILM.load || []) await step(txt, f);
    if (!FILM.bleeps) { FILM.bleeps = (FILM.dialogos ? dlgPrep(FILM.dialogos.filter(d => d.who)) : []).concat(...(FILM.rotulos || []).filter(q => q.letra === 'pixel').map(labelBleeps)); if (FILM.dialogos) dlgPrep(FILM.dialogos.filter(d => !d.who)); const ev = FILM.events || (() => []); FILM.events = () => ev().concat(FILM.bleeps.map(b => [b.t, at => bleep(at, b)])); }
    await pintaTodo(step); if (FILM.tomas) FILM.tomas.forEach((q, i) => pintaToma(i, q.t0 + .01)); READY = true; btn.textContent = FILM.playLabel || '▶ Comenzar (con sonido)'; btn.disabled = false; window.__ready = true;
  } catch (e) { console.error(e); btn.textContent = e.message.slice(0, 160); window.__fallo = String(e.stack || e); window.__ready = true; }
}
/* si la ventana crece mucho (pantalla completa) o cambia de proporción, se repinta a la nueva resolución */
let REP = 0; function repinta() { clearTimeout(REP); REP = setTimeout(async () => { if (!READY || (H < HPINT * 1.3 && Math.abs(SW - (repinta.sw || SW)) < 200)) return; const p = PLAY; if (p) pause(); READY = false; btn.disabled = true; await pintaTodo(async (x, f) => { btn.textContent = x; await new Promise(r => setTimeout(r, 0)); f(); }); repinta.sw = SW; READY = true; btn.disabled = false; btn.textContent = '▶ Seguir'; frame.t = -1; if (p) start(); }, 350); }
function frame(now) {
  const dt = Math.min(.1, (now - LASTF) / 1000); LASTF = now; const cambio = resize(); if (cambio && READY && !TEST) repinta();
  if (PLAY) { TT += dt; if (TT >= FILM.DUR) { TT = FILM.DUR; PLAY = false; btn.hidden = false; btn.textContent = '↺ Ver otra vez'; STAGE.classList.remove('playing'); } }
  if (READY && !window.__fallo && (PLAY || cambio || frame.t !== (FROZ ?? TT))) { frame.t = FROZ ?? TT; try { drawFrame(frame.t); } catch (e) { window.__fallo = String(e.stack || e); console.error(e); } }
  bar.style.width = (100 * TT / FILM.DUR) + '%'; if (typeof auUpdate === 'function') auUpdate(TT, PLAY); requestAnimationFrame(frame);
}
function seekTo(t) { TT = clamp(t, 0, FILM.DUR); auSeek(TT); }
function start() { if (!READY || window.__fallo) return; if (!AU.ac) try { auInit(); } catch (e) { console.warn(e); } if (AU.ac && AU.ac.state === 'suspended') AU.ac.resume(); if (TT >= FILM.DUR) seekTo(0); FROZ = null; PLAY = true; btn.hidden = true; STAGE.classList.add('playing'); auSeek(TT); }
function pause() { PLAY = false; btn.hidden = false; btn.textContent = '▶ Seguir'; STAGE.classList.remove('playing'); auSeek(TT); }
btn.onclick = start; btn.disabled = true; cv.addEventListener('click', () => { if (btn.hidden) pause(); });
addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); PLAY ? pause() : start(); } if (e.key === 'r' || e.key === 'R') seekTo(0); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') seekTo(TT + (e.key === 'ArrowRight' ? 5 : -5)); });
document.querySelector('.prog').addEventListener('pointerdown', e => { const r = e.currentTarget.getBoundingClientRect(); seekTo(clamp((e.clientX - r.left) / r.width) * FILM.DUR); });
/* la película llama a bootFilm() al final de su último módulo */
function bootFilm() { if (chap && FILM.tomas) chap.innerHTML = FILM.tomas.map(q => `<span style="left:${100 * q.t0 / FILM.DUR}%"></span>`).join(''); requestAnimationFrame(frame); load(); }
window.__seek = t => { FROZ = TT = frame.t = t; drawFrame(t); };
window.__perf = (t, n = 12) => { const a = []; for (let i = 0; i < n; i++) { const t0 = performance.now(); drawFrame(t + i / 60); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return { med: a[n >> 1], max: a[n - 1] }; };
