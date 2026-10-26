/* =====================================================================
   AGUA PASADA · EL ARCADE · EL BUCLE
   Simulación a pasos fijos de 1/60 s (acumulador); el dibujo va a lo que dé la pantalla.
   Fases: title → play ⇄ pausa · play → continue → coin → play · continue → over → title.
   Modo prueba: window.__game (estado), __step(n, teclas), __spawn(tipo), __perf(n), __audioTest(), __renderAudio(seg).
   ===================================================================== */
const STAGE = document.getElementById('stage');
const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
if (TOUCH) STAGE.classList.add('touch');
resize = function () {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  let w = Math.max(16, r.width * dpr), h = Math.max(9, r.height * dpr);
  /* entre 960×540 y 1280×720 internos: el pixel art no necesita más (la acuarela cuesta relleno) y, por debajo,
     el texto pixel (2 px como mínimo) ya no cabe: en ventanas pequeñas el navegador escala el lienzo */
  const k = Math.max(Math.min(1280 / w, 720 / h), Math.max(960 / w, 540 / h)); w = Math.round(w * k); h = Math.round(h * k);
  if (w === W && h === H) return false;
  W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
  PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); POSTPAT = null; VIG = null; return true;
};
let READY = false, AYUDA_ON = false, ACC = 0, LAST = performance.now(), MANUAL = false;   // MANUAL: el bot de pruebas lleva los pasos
function partidaNueva() {
  G.ents = []; G.fx = []; G.ayudas = []; G.spawnQ = []; G.score = 0; G.combo = { n: 0, t: -9, max: 0 }; G.meter = 0; G.creditos = 0; G.waveFin = 0; G.lastHit = null;
  DIF.k = 1; DIF.atk = 2; G.R = ramNew(-150, 575); G.camX = G.R.x; HPG = RAM.HP; G.phase = 'play'; G.phaseT = G.rt; oleadaEmpieza(0);
}
function portada() { G.phase = 'title'; G.ents = []; G.fx = []; G.ayudas = []; G.spawnQ = []; G.wave = -1; G.R = ramNew(-60, 600); G.camX = 0;
  const a = gotaNew(180, 520, GK.n), b = gotaNew(-260, 660, GK.s); a.face = -1; b.face = 1; }
/* ---------- teclas de la sala de pruebas ---------- */
addEventListener('keydown', e => {
  if (e.code === 'Tab') { e.preventDefault(); if (G.phase === 'play') { G.phase = 'pausa'; AYUDA_ON = true; } else if (G.phase === 'pausa') { G.phase = 'play'; AYUDA_ON = false; } else AYUDA_ON = !AYUDA_ON; return; }
  if (G.phase !== 'play' || e.repeat) return;
  const R = G.R, k = e.code;
  if (k === 'Digit1') gotaCae(GK.n);
  else if (k === 'Digit2') gotaCae(GK.g);
  else if (k === 'Digit3') for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; gotaNew(clamp(R.x + Math.cos(an) * 140, SALA.X0, SALA.X1), clamp(R.z + Math.sin(an) * 70, SALA.Z0, SALA.Z1), GK.n, { drop: true }); }
  else if (k === 'Digit4') { for (const s of [-1, 1]) { const g = gotaNew(R.x + s * 120, R.z, GK.n); g.side = s; g.face = -s; gotaSet(g, 'warn', { face: -s }); } fxNota('¡SALTA!', 1); }
  else if (k === 'Digit0') { for (const g of gotaVivas()) gotaSet(g, 'dead'); G.spawnQ = []; }
  else if (k === 'KeyN') { for (const g of gotaVivas()) gotaSet(g, 'dead'); G.waveFin = 0; oleadaEmpieza(G.wave + 1); }
  else if (k === 'KeyO') { DEBUG.auto = !DEBUG.auto; fxNota(DEBUG.auto ? 'OLEADAS SOLAS' : 'MODO LIBRE: SUELTA GOTAS CON 1-4', 1.6); }
  else if (k === 'KeyH') DEBUG.cajas = !DEBUG.cajas;
  else if (k === 'KeyG') DEBUG.god = !DEBUG.god;
  else if (k === 'KeyM') DEBUG.calma = !DEBUG.calma;
  else if (k === 'KeyT') DEBUG.lento = !DEBUG.lento;
  else if (k === 'KeyY') { OPC.coat = OPC.coat === 'alma' ? 'beige' : 'alma'; fxNota(OPC.coat === 'alma' ? 'GABARDINA DE A.L.M.A. (V3)' : 'GABARDINA BEIGE (V4)', 1.4); }
  else if (k === 'KeyE') G.meter = 100;
});
/* ---------- táctil: cruceta y cuatro botones ---------- */
if (TOUCH) {
  const dp = document.getElementById('dpad'), dirs = ['L', 'R', 'U', 'D'];
  const dpad = e => { const r = dp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, on = { L: x < -.15, R: x > .15, U: y < -.15, D: y > .15 };
    for (const d of dirs) { if (on[d]) inDown(d); else inUp(d); } };
  dp.addEventListener('pointerdown', e => { dp.setPointerCapture(e.pointerId); dpad(e); }); dp.addEventListener('pointermove', e => { if (e.buttons || e.pressure) dpad(e); });
  dp.addEventListener('pointerup', () => dirs.forEach(inUp)); dp.addEventListener('pointercancel', () => dirs.forEach(inUp));
  for (const [id, a] of [['bA', 'atk'], ['bB', 'jump'], ['bC', 'spc'], ['bD', 'ayuda'], ['bS', 'pause']]) { const b = document.getElementById(id);
    b.addEventListener('pointerdown', e => { e.preventDefault(); auInit2(); b.classList.add('on'); inDown(a === 'ayuda' ? (G.meter >= 100 ? 'ayuB' : 'ayuT') : a); });
    b.addEventListener('pointerup', () => { b.classList.remove('on'); for (const x of ['atk', 'jump', 'spc', 'ayuT', 'ayuB', 'pause']) if (a === 'ayuda' ? x.startsWith('ayu') : x === a) inUp(x); }); }
}
/* un clic o toque en el juego le da el teclado (dentro de un visor hace falta), enciende el sonido y, en la portada, empieza */
cv.addEventListener('pointerdown', () => { cv.focus(); auInit2(); if (G.phase === 'title' || G.phase === 'continue' || G.phase === 'over') { inDown('start'); setTimeout(() => inUp('start'), 50); } });
/* ---------- un paso de simulación ---------- */
function simTick() {
  if (G.phase === 'play' && G.hs > 0) { G.hs--; return; }   // hit-stop: todo se queda quieto un instante (las pulsaciones esperan)
  inTick(); const hit = INP.hit;
  if (hit.start || hit.atk || hit.jump) auInit2();
  G.shake *= Math.pow(.004, DT); G.camK *= Math.pow(.02, DT);
  if (G.phase === 'title') { G.t += DT; if (hit.start || hit.atk) partidaNueva(); return; }
  if (G.phase === 'pausa') { if (hit.pause || hit.start) { G.phase = 'play'; AYUDA_ON = false; } return; }
  if (G.phase === 'continue') { const a = G.rt - G.contT, n = 9 - Math.floor(a * .9); if (n !== G.lastN) { G.lastN = n; if (n >= 0) sfxTic(n); }
    if (hit.start || hit.atk) { G.phase = 'coin'; G.coinT = G.rt; sfxMoneda(); } else if (n < 0) { G.phase = 'over'; G.overT = G.rt; G.hi = Math.max(G.hi, G.score); sfxOver(); } return; }
  if (G.phase === 'coin') { if (G.rt - G.coinT > 3.1) { const R = G.R; G.creditos++; Object.assign(R, { hp: RAM.HP, alive: true }); ramSet(R, 'getup'); R.inv = G.t + 2.5; HPG = RAM.HP; G.phase = 'play';
      for (const g of gotaVivas()) if (gotaPeleable(g)) { const d = Math.sign(g.x - R.x) || 1; gotaSet(g, 'air', { vy: 300, vx: d * 380, launched: false }); } fxNota('¡A.L.M.A. NO SE RINDE!', 1.6); } return; }
  if (G.phase === 'over') { if (G.rt - G.overT > 4 || ((hit.start || hit.atk) && G.rt - G.overT > 1.2)) portada(); return; }
  /* play */
  if (hit.pause) { G.phase = 'pausa'; return; }
  const dt = DT * (DEBUG.lento ? .3 : 1) * (G.t - G.slowT < .9 ? .35 : 1), R = G.R;
  G.t += dt;
  ramUpdate(R, dt);
  if (hit.ayuT) ayudaPide('tempano'); if (hit.ayuB) ayudaPide('baron');
  for (const g of G.ents) if (g.kind === 'gota' && g.st !== 'dead') gotaUpdate(g, dt, R);
  combateTick(dt); ayudaTick(); oleadaTick(); fxTick();
  G.ents = G.ents.filter(e => e.st !== 'dead');
  const tx = clamp(R.x + R.face * 40, SALA.CX0, SALA.CX1); G.camX += (tx - G.camX) * (1 - Math.exp(-dt * 4));
  if (!R.alive && G.t - G.deadT > 1.6) { G.phase = 'continue'; G.contT = G.rt; G.lastN = 10; }
}
/* ---------- un cuadro ---------- */
function drawFrame() {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  const sh = G.shake; SHX = sh > .3 ? Math.sin(G.rt * 61) * sh * U : 0; SHY = sh > .3 ? Math.cos(G.rt * 47) * sh * U : 0;
  camJuego(G.camX, G.camK); T0();
  const R = G.R, act = [ramActor(R)]; for (const g of G.ents) if (g.kind === 'gota') { const A = gotaActor(g); if (A) act.push(A); } act.push(...ayudaActores());
  drawSala(G.t, act, fxSuelo, () => { fxDibuja(); ramCajas(R); });
  post(G.t);
  fxTextos();
  if (G.phase === 'title') hudTitulo(); else { hudJuego(); hudCartel(); hudContinue(); }
  if (AYUDA_ON || G.phase === 'pausa') hudAyuda(G.phase === 'pausa' ? 'PAUSA' : 'CONTROLES');
}
function frame(now) {
  const dt = Math.min(.1, (now - LAST) / 1000); LAST = now; resize();
  if (READY && !MANUAL) { G.rt += dt; ACC += dt; let n = 0; while (ACC >= DT && n < 5) { simTick(); ACC -= DT; n++; } if (n === 5) ACC = 0; drawFrame(); }
  musTick();
  requestAnimationFrame(frame);
}
/* ---------- carga por pasos (pinta el decorado una vez) ---------- */
function cargaMsg(s) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#121014'; ctx.fillRect(0, 0, W, H); const p = hpx(1.5); txt(s, W / 2, H * .48, p, '#bfe8ff', { align: 'c' }); txt('AGUA PASADA · EL ARCADE', W / 2, H * .4, hpx(2), '#ffd84a', { align: 'c' }); }
async function load() {
  const step = async (s, f) => { cargaMsg(s); await new Promise(r => setTimeout(r, 0)); f(); };
  resize(); salaDespeja();
  await step('MEZCLANDO LOS PIGMENTOS...', () => { GRAIN = makeGrain(); WASHTEX = makeWashTex(); BLOT = makeBlot(); });
  await step('PINTANDO EL CIELO DE OTOÑO...', () => { SKY = makeSky(); });
  await step('PINTANDO EL BOSQUE...', () => { FOREST = makeForest(); });
  await step('PINTANDO EL MURO DE CRISTAL...', () => { FWA = makeFarWall(false); FWB = makeFarWall(true); });
  await step('PINTANDO LAS LOSAS DEL SUELO...', () => { FTN = floorTex(FLN); FTF = floorTex(FLF); FTL = floorTex(FLL, 'light'); });
  await step('LLENANDO LAS GOTAS...', () => { TABLES = TABLE_AT.map(([, , sd, w], i) => makeTable(sd, w, 2)); JARS = jarSprites(); hojasInit(); });
  portada(); READY = true; window.__ready = true;
}
requestAnimationFrame(frame); load();
/* ---------- modo prueba (para el bot de Playwright) ---------- */
window.__game = () => ({ phase: G.phase, t: G.t, R: { x: G.R.x, y: G.R.y, z: G.R.z, st: G.R.st, hp: G.R.hp, face: G.R.face, atk: G.R.atk && G.R.atk.name }, gotas: gotaVivas().map(g => ({ id: g.id, k: g.k, st: g.st, x: Math.round(g.x), z: Math.round(g.z), y: Math.round(g.y), hp: g.hp })),
  score: G.score, combo: G.combo, meter: G.meter, wave: G.wave, fx: G.fx.filter(f => f.ty === 'ono').map(f => f.s) });
/* pasos de simulación con teclas mantenidas (keys: 'L R U D atk jump spc ayuT ayuB start'); press = solo el primer paso */
window.__step = (n = 1, held = '', press = '') => { MANUAL = true; const H_ = held.split(' ').filter(Boolean), P_ = press.split(' ').filter(Boolean);
  for (let i = 0; i < n; i++) { for (const a of Object.keys(IN.held)) IN.held[a] = false; for (const a of H_) IN.held[a] = true; if (i === 0) for (const a of P_) { IN.press[a] = true; IN.held[a] = true; } simTick(); G.rt += DT; }
  for (const a of Object.keys(IN.held)) IN.held[a] = false; drawFrame(); return window.__game(); };
window.__spawn = (k = GK.n, dx = 120, dz = 0, st) => { const R = G.R, g = gotaNew(R.x + dx, clamp(R.z + dz, SALA.Z0, SALA.Z1), k); g.side = Math.sign(dx) || 1; g.face = -g.side; if (st) gotaSet(g, st); return g.id; };
window.__set = o => { Object.assign(DEBUG, o.debug || {}); if (o.R) Object.assign(G.R, o.R); if (o.meter !== undefined) G.meter = o.meter; if (o.phase) G.phase = o.phase; };
window.__perf = (n = 30) => { const a = []; for (let i = 0; i < n; i++) { const t0 = performance.now(); simTick(); drawFrame(); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return { med: a[n >> 1], max: a[n - 1] }; };
/* un paso sin dibujar, con teclas mantenidas y pulsadas (para que el bot juegue minutos enteros deprisa) */
window.__stepRaw = (held = [], press = []) => { MANUAL = true; for (const a of Object.keys(IN.held)) IN.held[a] = false; for (const a of held) IN.held[a] = true; for (const a of press) { IN.press[a] = true; IN.held[a] = true; } simTick(); G.rt += DT; };
