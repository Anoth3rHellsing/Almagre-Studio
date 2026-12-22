/* =====================================================================
   3D · REPRODUCTOR. La película es un objeto FILM declarativo:
     { DUR, tomas: [{t0, t1, escena, nombre, camara: (t, u, s) => cámara, acabado, post, entra: 'corte'|'disolver'|'negro'|'mosaico', dur}],
       dialogos: [{t, who, txt, mood, face, hold}], rotulos: [{t0, t1, big, small}], encima(t): dibujo 2D final,
       events(): [[t, at => sonido]…], beds(t, now), audioInit(ac), fade(t) }
   Modo prueba: ?t=SEG (o &calidad=baja|media|alta, &ver=profundidad|sombra|haz). window.__seek, __perf, __audioTest, __renderSong, __inspecciona, __planta, __hoja.
   ===================================================================== */
/* quién dibuja los diálogos (una variante puede poner otros) */
const HABLA = { prep: dlgPrep, dibuja: dlgDraw };
const btn = document.getElementById('play'), bar = document.getElementById('bar'), chap = document.getElementById('chap'), STAGE = document.getElementById('stage'), QS = new URLSearchParams(location.search);
resize = function () {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); let w = Math.max(160, Math.round(r.width * dpr)), h = Math.max(90, Math.round(r.height * dpr)); const k = h > w ? Math.min(1, 1080 / w, 1920 / h) : Math.min(1, 1920 / w, 1080 / h); w = Math.round(w * k); h = Math.round(h * k);
  if (w === W && h === H) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; return true;
};
let T = 0, PLAY = false, TT = 0, LASTF = performance.now(), FROZ = null, READY = false, LENTO = 0; const TEST = QS.has('t');
const tomaEn = t => { let k = 0; FILM.tomas.forEach((q, i) => { if (t >= q.t0) k = i; }); return k; };
const finToma = i => FILM.tomas[i].t1 ?? (FILM.tomas[i + 1] ? FILM.tomas[i + 1].t0 : FILM.DUR);
function pintaToma(i, t, a) { const q = FILM.tomas[i], E = ESCENAS[q.escena]; if (!E) throw new Error(`la toma ${i} pide la escena «${q.escena}» y no existe (hay: ${Object.keys(ESCENAS).join(', ')})`); const f = finToma(i), c = typeof q.camara === 'function' ? q.camara(t, clamp((t - q.t0) / Math.max(.01, f - q.t0)), t - q.t0) : q.camara; return pinta3D(E, t, c, { acabado: q.acabado || FILM.acabado, post: { ...FILM.post, ...q.post }, a }); }
function drawFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; SHX = SHY = 0; T = t; if (gl.isContextLost()) return;
  if (FILM.draw) FILM.draw(t); else {
    const i = tomaEn(t), q = FILM.tomas[i], d = q.dur ?? .8, s = t - q.t0;
    if (q.entra === 'mosaico' && i && s < d) pxWipe(() => pintaToma(i - 1, t), () => pintaToma(i, t), s / d);
    else { if (q.entra === 'disolver' && i && s < d) { pintaToma(i - 1, t); pintaToma(i, t, sm(s / d)); } else pintaToma(i, t); if (q.entra === 'negro' && s < d) fadeTo('#000', 1 - sm(s / d)); const n = FILM.tomas[i + 1]; if (n && n.entra === 'negro' && n.t0 - t < (n.dur ?? .8)) fadeTo('#000', sm(1 - (n.t0 - t) / (n.dur ?? .8))); }
  }
  if (FILM.encima) FILM.encima(t);
  if (FILM.dialogos) HABLA.dibuja(FILM.dialogos, t, { anchor: d => { const a = ULT && ULT.R.actores.find(q => q.quien === d.who || q.id === d.who); return a ? aPantalla(v3.mez(a.B.slice(0, 3), a.B.slice(3), .5))[1] : 0; } });
  for (const L of FILM.rotulos || []) labelDraw(L, t);
  if (CLIP) clipDraw(t);
}
function fadeTo(col, a) { if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
async function load() {
  const step = async (txt, f) => { btn.textContent = txt; await new Promise(r => setTimeout(r, 0)); await f(); };
  try {
    resize(); await step('Mezclando los pigmentos…', () => { pigmentos(); glInit(); calidad(CALIDADES[QS.get('calidad')] ? QS.get('calidad') : 'alta'); VER = { profundidad: 1, sombra: 2, haz: 3 }[QS.get('ver')] || 0; });
    if (document.fonts && FILM.fonts) await Promise.race([Promise.all(FILM.fonts.map(f => document.fonts.load(f).catch(() => 0))), new Promise(r => setTimeout(r, 2500))]);
    for (const [txt, f] of FILM.load || []) await step(txt, f);
    for (const id of new Set((FILM.tomas || []).map(q => q.escena))) if (ESCENAS[id]) await step(`Levantando ${ESCENAS[id].nombre || id}…`, () => montaEscena(ESCENAS[id]));
    await step('Afinando los bleeps…', () => { if (!FILM.bleeps) { FILM.bleeps = (FILM.dialogos ? HABLA.prep(FILM.dialogos) : []).concat(...(FILM.rotulos || []).map(labelBleeps)); const ev = FILM.events || (() => []); FILM.events = () => ev().concat(FILM.bleeps.map(b => [b.t, at => bleep(at, b)])); } if (FILM.tomas) for (let i = 0; i < FILM.tomas.length; i++) pintaToma(i, FILM.tomas[i].t0 + .01); });
    READY = true; btn.textContent = FILM.playLabel || '▶ Comenzar (con sonido)'; btn.disabled = false; window.__ready = true;
  } catch (e) { console.error(e); btn.textContent = e.message.slice(0, 160); window.__fallo = String(e.stack || e); window.__ready = true; }
}
GLC.addEventListener('webglcontextlost', e => { e.preventDefault(); READY = false; }); GLC.addEventListener('webglcontextrestored', () => { for (const E of Object.values(ESCENAS)) E.lista = false; SOMT = null; load(); });
/* en directo, si la gráfica no llega (mediana > 24 ms durante 2 s), baja un nivel de calidad; en modo prueba y en vídeo, nunca */
let DTS = [];
function vigila(dt) { if (TEST || QS.has('calidad')) return; DTS.push(dt); if (DTS.length < 90) return; const m = DTS.sort((a, b) => a - b)[45]; DTS = []; if (m > .024 && ++LENTO > 1 && CAL.nombre !== 'baja') { calidad(CAL.nombre === 'alta' ? 'media' : 'baja'); LENTO = 0; } else if (m <= .024) LENTO = 0; }
function frame(now) {
  const dt = Math.min(.1, (now - LASTF) / 1000); LASTF = now; const cambio = resize();
  if (PLAY) { TT += dt; vigila(dt); if (TT >= FILM.DUR) { TT = FILM.DUR; PLAY = false; btn.hidden = false; btn.textContent = '↺ Ver otra vez'; STAGE.classList.remove('playing'); } }
  /* parado no se redibuja: el lienzo guarda el último cuadro (la gráfica descansa) */
  if (READY && !window.__fallo && (PLAY || cambio || frame.t !== (FROZ ?? TT))) { frame.t = FROZ ?? TT; try { drawFrame(frame.t); } catch (e) { window.__fallo = String(e.stack || e); console.error(e); } }
  bar.style.width = (100 * TT / FILM.DUR) + '%'; if (typeof auUpdate === 'function') auUpdate(TT, PLAY); requestAnimationFrame(frame);
}
function seekTo(t) { TT = clamp(t, 0, FILM.DUR); auSeek(TT); }
function start() { if (!READY || window.__fallo) return; if (!AU.ac) try { auInit(); } catch (e) { console.warn(e); } if (AU.ac && AU.ac.state === 'suspended') AU.ac.resume(); if (TT >= FILM.DUR) seekTo(0); FROZ = null; DTS = []; PLAY = true; btn.hidden = true; STAGE.classList.add('playing'); auSeek(TT); }
function pause() { PLAY = false; btn.hidden = false; btn.textContent = '▶ Seguir'; STAGE.classList.remove('playing'); auSeek(TT); }
btn.onclick = start; btn.disabled = true; cv.addEventListener('click', () => { if (btn.hidden) pause(); });
addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); PLAY ? pause() : start(); } if (e.key === 'r' || e.key === 'R') seekTo(0); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') seekTo(TT + (e.key === 'ArrowRight' ? 5 : -5)); });
document.querySelector('.prog').addEventListener('pointerdown', e => { const r = e.currentTarget.getBoundingClientRect(); seekTo(clamp((e.clientX - r.left) / r.width) * FILM.DUR); });
/* la película llama a bootFilm() al final de su último módulo */
function bootFilm() { if (chap && FILM.tomas) chap.innerHTML = FILM.tomas.map(q => `<span style="left:${100 * q.t0 / FILM.DUR}%"></span>`).join(''); requestAnimationFrame(frame); load(); }
window.__seek = t => { FROZ = TT = frame.t = t; drawFrame(t); };
window.__perf = (t, n = 6) => { const a = [], px = new Uint8Array(4); for (let i = 0; i < n; i++) { const t0 = performance.now(); drawFrame(t + i / 60); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return { med: a[n >> 1], max: a[n - 1] }; };
