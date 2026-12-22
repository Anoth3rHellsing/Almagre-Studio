/* =====================================================================
   2D · REPRODUCTOR. La película es un objeto FILM (el mismo contrato que Almagre 3D y 2.5D):
     { titulo, DUR, pixel: 2.6 (cm por píxel del decorado; 0 = materiales pintados), vertical: true (si nace en 9:16), cajas: true (diálogos en la caja clásica de Almagre en vez de bocadillos),
       tomas: [{t0, escena, nombre, camara: (t, u, s) => cámara, entra: 'corte'|'disolver'|'negro'|'mosaico', dur, post}],
       dialogos: [{t, who, txt, mood, face, hold}], rotulos: [{t0, t1, big, small}], encima(t): dibujo final, events(): [[t, at => sonido]…], beds(t, now), audioInit(ac), fade(t), post: {vineta: .35, tono} }
   Modo prueba: ?t=SEG. window.__seek, __perf, __audioTest, __renderSong, __inspecciona, __planta, __hoja, __huella.
   ===================================================================== */
/* quién dibuja los diálogos */
const usaBoc = () => !FILM.cajas, HABLA = { prep: D => usaBoc() ? bocPrep(revisaDialogos(D)) : dlgPrep(revisaDialogos(D)), dibuja: (D, t, o) => usaBoc() ? bocDraw(D, t, o) : dlgDraw(D, t, o) };
const btn = document.getElementById('play'), bar = document.getElementById('bar'), chap = document.getElementById('chap'), STAGE = document.getElementById('stage'), QS = new URLSearchParams(location.search);
resize = function () { const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); let w = Math.max(160, Math.round(r.width * dpr)), h = Math.max(90, Math.round(r.height * dpr)); const k = h > w ? Math.min(1, 1080 / w, 1920 / h) : Math.min(1, 1920 / w, 1080 / h); w = Math.round(w * k); h = Math.round(h * k); if (w === W && h === H) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; return true; };
let T = 0, PLAY = false, TT = 0, LASTF = performance.now(), FROZ = null, READY = false; const TEST = QS.has('t');
const tomaEn = t => { let k = 0; FILM.tomas.forEach((q, i) => { if (t >= q.t0) k = i; }); return k; };
const finToma = i => FILM.tomas[i].t1 ?? (FILM.tomas[i + 1] ? FILM.tomas[i + 1].t0 : FILM.DUR);
function camaraDe(i, t) { const q = FILM.tomas[i], f = finToma(i), c = typeof q.camara === 'function' ? q.camara(t, clamp((t - q.t0) / Math.max(.01, f - q.t0)), t - q.t0) : q.camara; if (!c || !c.ojo || !c.mira || ![...c.ojo, ...c.mira].every(isFinite)) throw new Error(`toma ${i} «${q.nombre || q.escena}»: la cámara no es {ojo:[x, y, z], mira:[x, y, z], fov}: ${JSON.stringify(c)}`); return c; }
function falta(q, i) { throw new Error(`la toma ${i} pide la escena «${q.escena}» y no existe (hay: ${Object.keys(ESCENAS).join(', ')})`); }
function pintaToma(i, t) { const q = FILM.tomas[i], E = ESCENAS[q.escena]; if (!E) falta(q, i); return pintaEscena(E, t, camaraDe(i, t), { post: { ...FILM.post, ...q.post } }); }
function transita(q, i, t, u) { const A = () => pintaToma(i - 1, t), B = () => pintaToma(i, t); if (q.entra === 'mosaico') return pxWipe(A, B, u); A(); const V = lienzo('disuelve'); V.g.drawImage(cv, 0, 0); B(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - sm(u); ctx.drawImage(V, 0, 0); ctx.restore(); }
function drawFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; SHX = SHY = 0; T = t;
  if (FILM.draw) FILM.draw(t); else { const i = tomaEn(t), q = FILM.tomas[i], d = q.dur ?? .8, s = t - q.t0, n = FILM.tomas[i + 1], fun = k => k === 'negro' ? '#000' : null; if (i && s < d && ['mosaico', 'disolver'].includes(q.entra)) transita(q, i, t, s / d); else pintaToma(i, t); if (fun(q.entra) && s < d) fadeTo(fun(q.entra), 1 - sm(s / d)); if (n && fun(n.entra) && n.t0 - t < (n.dur ?? .8)) fadeTo(fun(n.entra), sm(1 - (n.t0 - t) / (n.dur ?? .8))); }
  if (FILM.encima) FILM.encima(t); if (FILM.dialogos) HABLA.dibuja(FILM.dialogos, t, { anchor: d => { const a = ULT && ULT.R.actores.find(q => q.quien === d.who || q.id === d.who); return a ? aPantalla([(a.B[0] + a.B[3]) / 2, (a.B[1] + a.B[4]) / 2, a.B[2]])[1] : 0; } }); for (const L_ of FILM.rotulos || []) labelDraw(L_, t); if (CLIP) clipDraw(t);
}
function fadeTo(col, a) { if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
async function pintaTodo(step) { for (const id of new Set((FILM.tomas || []).map((q, i) => ESCENAS[q.escena] ? q.escena : falta(q, i)))) await step(`Levantando ${ESCENAS[id].nombre || id}…`, () => montaEscena(ESCENAS[id])); }
async function load() {
  const step = async (txt, f) => { btn.textContent = txt; await new Promise(r => setTimeout(r, 0)); await f(); };
  try {
    resize(); await step('Mezclando los pigmentos…', pigmentos); const fu = FILM.fonts || []; if (fu.length && document.fonts) await Promise.race([Promise.all(fu.map(f => document.fonts.load(f).catch(() => 0))), new Promise(r => setTimeout(r, 2500))]);
    for (const [txt, f] of FILM.load || []) await step(txt, f);
    if (!FILM.bleeps) { FILM.bleeps = (FILM.dialogos ? HABLA.prep(FILM.dialogos) : []).concat(...(FILM.rotulos || []).map(labelBleeps)); const ev = FILM.events || (() => []); FILM.events = () => ev().concat(FILM.bleeps.map(b => [b.t, at => bleep(at, b)])); }
    await pintaTodo(step); if (FILM.tomas) FILM.tomas.forEach((q, i) => pintaToma(i, q.t0 + .01)); READY = true; btn.textContent = FILM.playLabel || '▶ Comenzar (con sonido)'; btn.disabled = false; window.__ready = true;
  } catch (e) { console.error(e); btn.textContent = e.message.slice(0, 160); window.__fallo = String(e.stack || e); window.__ready = true; }
}
function frame(now) {
  const dt = Math.min(.1, (now - LASTF) / 1000); LASTF = now; const cambio = resize();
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
