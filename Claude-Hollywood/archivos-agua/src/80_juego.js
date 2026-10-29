/* =====================================================================
   ARCHIVOS DE A.G.U.A. · EL BUCLE
   Simulación a pasos fijos de 1/60 s (acumulador); el dibujo va a lo que dé la pantalla.
   Dos relojes: G.t (la pelea: se para en el hit-stop y en los diálogos) y G.rt (el mundo: el agua, el viento, la interfaz).
   Fases: title → play ⇄ archivo · pausa. Al cambiar de zona, un fundido; al caer, Ramiro despierta en el cuartel.
   Se guarda en localStorage (si se puede) al cambiar de zona y al cerrar un expediente.
   Modo prueba: __game(), __step(n, teclas, pulsar), __stepRaw(held, press), __ir(zona, x, z), __prg(), __perf(n), __audioTest(), __renderAudio(seg).
   ===================================================================== */
const STAGE = document.getElementById('stage');
const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
if (TOUCH) STAGE.classList.add('touch');
resize = function () {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  let w = Math.max(16, r.width * dpr), h = Math.max(9, r.height * dpr);
  /* entre 960×540 y 1280×720 internos: el texto pixel cabe siempre y la acuarela no cuesta de más */
  const k = Math.max(Math.min(1280 / w, 720 / h), Math.max(960 / w, 540 / h)); w = Math.round(w * k); h = Math.round(h * k);
  if (w === W && h === H) return false;
  W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
  PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); POSTPAT2 = null; VIG2 = null; return true;
};
let READY = false, ACC = 0, LAST = performance.now(), MANUAL = false;
Object.assign(G, { hora: 7.6, zonaOpt: {}, spawnQ: [], siguen: 0, bocas: [], susto: {}, peligros: [], arcos: [], jefe: null, fade: null, llegada: null, sello: null, creditos: null, pantalla: 'logo', cerca: null, migasV: [] });
/* ---------- guardar y cargar (localStorage puede no estar: siempre con try) ---------- */
const SAVE = 'archivos-agua-v1';
function guarda() { try { localStorage.setItem(SAVE, JSON.stringify({ PRG, zona: G.zona, x: G.R.x, z: G.R.z, hora: G.hora, hp: G.R.hp, score: G.score })); } catch (e) { } }
function leeGuardado() { try { const s = localStorage.getItem(SAVE); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
/* ---------- la portada ---------- */
const MENU = { i: 0, ops: () => { const S = leeGuardado(), V = [['MÚSICA', null, 'mus'], ['EFECTOS', null, 'sfx'], ['AYUDA AL APUNTAR', null, 'ayuda']]; return (S ? [['CONTINUAR', () => partida(S)], ['NUEVA PARTIDA', () => partida(null)]] : [['NUEVA PARTIDA', () => partida(null)]]).concat(V); } };
/* la pausa: arriba, el volumen de la música y el de los efectos (arriba/abajo para elegir, izquierda/derecha para cambiarlo) */
const PAUSA = { i: 0 };
function volTecla(hit, k) { if (k === 'ayuda') { if (hit.L || hit.R) ayudaCambia(); return; } if (hit.L) volCambia(k, -1); if (hit.R) volCambia(k, 1); }
function portada() { G.phase = 'title'; G.zona = 'parque'; G.hora = 7.4; G.ents = []; G.fx = []; G.R = ramNew(2400, 560); G.R.coat = 'none'; G.camX = 2600; MENU.i = 0; }
function partida(S) {
  PRG = S ? S.PRG : PROGRESO0(); migraPartida(PRG); G.bocas = []; G.susto = {}; G.score = S ? S.score || 0 : 0; G.ents = []; G.fx = []; G.proj = []; G.arcos = []; G.peligros = []; G.jefe = null; G.cine = null; G.enc = null; G.spawnQ = []; G.zonaOpt = {}; DLG.q = [];
  G.R = ramNew(S ? S.x : 2500, S ? S.z : 560); G.R.coat = PRG.f.coat ? 'beige' : 'none'; G.R.hp = S ? S.hp || RAM.HP : RAM.HP; HPG = G.R.hp; G.hora = S ? S.hora : 7.6;
  G.siguen = PRG.casos['003'] === 'abierto' ? PRG.f.patitos.length : 0; trailReset();
  G.zona = S ? S.zona : 'parque'; G.camX = G.R.x; G.phase = 'play'; llega();
  if (!S) { G.llegada = null; cine(ESC.intro(), () => { G.hora = 7.6; decir([['narr', 'RAMIRO ES EL PATO DEL ESTANQUE. NADIE SABE QUE ESTÁ A PUNTO DE CAMBIAR DE TRABAJO.'], ['narr', 'FLECHAS: ANDAR · E: USAR · TAB: ARCHIVO']]); }); }
}
/* ---------- cambiar de zona: fundido a negro, se cambia en la mitad, nombre de la zona al llegar ---------- */
function cambiaZona(z, x, zz, revive = false) { if (G.fade) return; G.fade = { t0: G.rt, z, x, zz, hecho: false, revive }; }
function fadeTick() {
  const F = G.fade; if (!F) return; const a = G.rt - F.t0;
  if (!F.hecho && a >= .35 && porPintar(F.z)) { const k = porPintar(F.z); if (F.pintando) F.pinta = pintaPaso(k); F.pintando = PINTURAS[k][0]; F.t0 = G.rt - .35; if (porPintar(F.z)) return; }
  if (!F.hecho && a >= .35) { F.hecho = true; G.zona = F.z; const Z = ZN(); G.R.x = F.x; G.R.z = clamp(F.zz ?? G.R.z, Z.z0, Z.z1); G.R.vx = G.R.vz = 0; G.R.come = 0; ramSet(G.R, 'idle');
    G.ents = []; G.fx = []; G.proj = []; G.arcos = []; G.peligros = []; G.jefe = null; G.spawnQ = []; G.enc = null; G.bocas = []; G.sombrero = null; G.camX = clamp(G.R.x, camLim(Z)[0], camLim(Z)[1]); trailReset();
    /* si había caído: despierta en el cuartel (en tiempo de juego, no con un temporizador: el bot lleva los pasos) */
    if (F.revive) { Object.assign(G.R, { hp: RAM.HP, alive: true }); HPG = RAM.HP; ramSet(G.R, 'idle'); G.R.inv = G.t + 1.5; G.llegada = null;
      const pan = PRG.f.herr && PRG.f.herr.pan && (PRG.f.pan || 0) < PANES.max; if (pan) PRG.f.pan = PANES.max;
      if (G.zona === 'cuartel') decir([['tetera', 'Le hemos sacado del estanque, cielo. Un té con miel y como nuevo.'], ...(pan ? [['tetera', 'Y tres trozos de pan para el camino.', { happy: true }], ['rosa', '...', { tired: true }]] : []), ['ramiro', 'Cuac.']]); else alEntrar(G.zona); guarda(); }
    else { llega(); guarda(); if (F.viaje) { fxSalpica(G.R.x, 4, G.R.z, 1.2); fxOno('¡BLUP!', G.R.x, 60, G.R.z, '#bfe8ff'); sfxChapoteo(); } } }
  if (a >= .7) G.fade = null;
}
function llega() { const Z = ZN(); G.llegada = { s1: Z.nombre, s2: Z.sub, t0: G.rt + .2 }; (PRG.f.visitadas || (PRG.f.visitadas = {}))[G.zona] = true; alEntrar(G.zona); }
/* ---------- los patitos que le siguen: van por donde ha pasado Ramiro ---------- */
let TRAIL = [];
function trailReset() { TRAIL = []; for (let i = 0; i < 80; i++) TRAIL.push([G.R ? G.R.x - (G.R.face || 1) * i * 3 : 0, G.R ? G.R.z : 560]); }
function trailTick() { const R = G.R, L = TRAIL[0]; if (Math.hypot(R.x - L[0], R.z - L[1]) > 3) { TRAIL.unshift([R.x, R.z]); TRAIL.length = 80; } }
function patitosActores() {
  const A = []; for (let i = 0; i < G.siguen; i++) { const P = TRAIL[Math.min(TRAIL.length - 1, 14 + i * 12)], Q = TRAIL[Math.min(TRAIL.length - 1, 12 + i * 12)], mv = Math.hypot(P[0] - Q[0], P[1] - Q[1]) > .5;
    A.push({ z: P[1] + .2, draw: () => { const c = patitoCanvas({ p: mv && Math.floor(G.rt * 8 + i) % 2 ? 'walk1' : 'stand', blink: blinkAt(G.rt, i + 5) }); sombraPx(P[0], P[1], 0, 8, KFS.KID); spritePose(c, P[0], 0, P[1], { k: KFS.KID, foot: KFS.FOOT, flip: P[0] > Q[0] + .1 ? false : P[0] < Q[0] - .1 ? true : G.R.face < 0 }); } }); }
  return A;
}
/* ---------- las migas de pan explosivas de la Tetera (I) ---------- */
function lanzaMiga() { const R = G.R; if (!PRG.f.migasOK || PRG.f.migas <= 0 || R.st === 'down' || !R.alive) return; PRG.f.migas--; sfxMiga(); G.migasV.push({ x: R.x + R.face * 20, y: 40, z: R.z, vx: R.face * 340, vy: 330 }); }
function migasTick(dt) {
  for (const M of G.migasV) { M.vy -= 1300 * dt; M.x += M.vx * dt; M.y += M.vy * dt;
    if (M.y <= 0) { M.fin = true; sfxBoom(); sacude(9); fxOno('¡PUM!', M.x, 70, M.z, '#ffb070'); fxSalpica(M.x, 10, M.z, 1.4, true); impacto(M.x, 30, M.z, 2);
      for (const g of gotaVivas()) if (gotaPeleable(g) && Math.abs(g.x - M.x) < 110 && Math.abs(g.z - M.z) < 50) gotaRecibe(g, { dmg: 22, kb: 320, pw: 2, fly: true }, Math.sign(g.x - M.x) || 1, G.R); } }
  G.migasV = G.migasV.filter(M => !M.fin);
}
function migasActores() { return G.migasV.map(M => ({ z: M.z, draw: () => { const p = devAt(M.x, M.y, M.z), s = Math.max(2, Math.round(cellAt(M.z) * 1.2)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(214,170,100)'; ctx.fillRect(Math.round(p[0] - s), Math.round(p[1] - s), 2 * s, 2 * s); ctx.fillStyle = 'rgb(250,226,170)'; ctx.fillRect(Math.round(p[0] - s), Math.round(p[1] - s), s, s); ctx.restore(); T0(); } })); }
/* ---------- el periódico con dos agujeros (N): quieto detrás de él, las gotas no le ven ---------- */
function periodicoDraw(R) { if (!R.disfraz) return; const p = PJ(R.x + R.face * 6, -(R.y + 8), R.z), s = PS(R.z), w = 46 * s, h = 52 * s;
  ctx.save(); ctx.fillStyle = 'rgb(236,230,212)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, h); ctx.fillStyle = 'rgba(60,56,52,.55)'; for (let k = 0; k < 7; k++) ctx.fillRect(p[0] - w / 2 + 4 * s, p[1] - h + (8 + k * 6) * s, w * (k % 3 ? .8 : .5), 2 * s);
  ctx.fillStyle = 'rgb(30,26,26)'; for (const dx of [-7, 7]) { ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] - h + 12 * s, 3 * s, 0, TAU); ctx.fill(); } ctx.restore(); }
/* ---------- un paso de simulación ---------- */
function simTick() {
  if (G.phase === 'play' && G.hs > 0 && !enDialogo()) { G.hs--; return; }   // hit-stop (las pulsaciones esperan)
  inTick(); const hit = INP.hit;
  if (hit.act || hit.atk || hit.jump) auInit2();
  G.shake *= Math.pow(.004, DT); G.camK *= Math.pow(.02, DT);
  if (G.phase === 'title') { G.t += DT; const ops = MENU.ops(), n = ops.length, o = ops[MENU.i]; if (hit.U) MENU.i = (MENU.i + n - 1) % n; if (hit.D) MENU.i = (MENU.i + 1) % n;
    if (o[2]) volTecla(hit, o[2]); else if (hit.act || hit.atk) o[1](); return; }
  if (G.phase === 'pausa') { if (hit.pause || hit.act) G.phase = 'play'; if (hit.U) PAUSA.i = (PAUSA.i + 2) % 3; if (hit.D) PAUSA.i = (PAUSA.i + 1) % 3; volTecla(hit, ['mus', 'sfx', 'ayuda'][PAUSA.i]); return; }
  if (G.phase === 'archivo') { if (hit.archivo || hit.pause || hit.act) G.phase = 'play'; return; }
  if (G.phase === 'mapa') { mapaTick(hit); return; }
  fadeTick(); if (G.fade) return;
  if (G.cine) { cineTick(hit); return; }
  if (enDialogo()) { dialogoTick(); return; }
  if (hit.pause) { G.phase = 'pausa'; return; }
  if (hit.archivo) { G.phase = 'archivo'; return; }
  if (hit.mapa) { mapaAbre(); return; }
  const dt = DT * (G.t - G.slowT < .9 ? .35 : 1), R = G.R, Z = ZN();
  G.t += dt;
  /* usar lo que hay cerca (antes de moverse: E no es golpe) */
  const cs = cosasZona(); G.cosas = cs; G.cerca = null;
  if (R.alive && !G.enc) { let best = 1e9; for (const c of cs) { if (!c.accion) continue; const dx = Math.abs(c.x - R.x), dz = Math.abs(c.z - R.z); if (dx < (c.r ?? 80) && dz < (c.rz ?? 70) && dx + dz < best) { best = dx + dz; G.cerca = c; } } }
  sorpresaTick(cs);
  if (episodioTick(R, hit) || medialunaTick(dt)) return;
  if (hit.act && G.cerca && (R.st === 'idle' || R.st === 'walk')) { R.vx = R.vz = 0; ramSet(R, 'idle'); G.cerca.accion(); return; }
  herrTick(R, dt, hit, INP.held);
  if (R.disfraz && (hit.atk || hit.jump || hit.spc || R.st === 'hurt')) R.disfraz = false;
  const px = R.x, pz = R.z, gris = G.t < (R.gris || 0), lento = R.paraguas || gris || R.caja || R.come;
  if (R.paraguas || gris || R.caja || R.come) { INP.held.atk = INP.hit.atk = false; INP.hit.spc = INP.hit.jump = INP.held.jump = false; }   // con el paraguas, gris del rayo, dentro de la caja o masticando, no se pega
  ramUpdate(R, dt); if (lento) { const k = R.come ? 0 : R.caja ? .6 : .45; R.x = px + (R.x - px) * k; R.z = pz + (R.z - pz) * k; } regenTick(R, dt); trailTick(); ocioTick(R, dt);
  /* los bordes llevan a otra zona (durante una pelea no se puede huir) */
  const h = INP.held;
  if (!G.enc && R.alive && (R.st === 'walk' || R.st === 'idle')) {
    if (Z.izq && R.x <= Z.x0 + 1 && h.L) cambiaZona(Z.izq.a, Z.izq.x, Z.izq.z ?? R.z);
    else if (Z.der && R.x >= Z.x1 - 1 && h.R) cambiaZona(Z.der.a, Z.der.x, Z.der.z ?? R.z);
    else if (Z.abajo && R.z <= Z.z0 + 1 && h.D) cambiaZona(Z.abajo.a, Z.abajo.x, Z.abajo.z);
  }
  G.peligros = [];
  for (const g of G.ents) if (g.kind === 'gota' && g.st !== 'dead') { if (R.disfraz && R.st === 'idle') g.cool = Math.max(g.cool, .5); gotaUpdate(g, dt, R); }
  combateTick(dt); proyectilesTick(dt); arcosTick(); encuentroTick(); goterasSueltas(dt); migasTick(dt); fxTick();
  G.ents = G.ents.filter(e => e.st !== 'dead');
  const tx = clamp(R.x + R.face * 40, camLim(Z)[0], camLim(Z)[1]); G.camX += (tx - G.camX) * (1 - Math.exp(-dt * 4));
  /* pájaros en el parque y la ribera */
  if ((G.zona === 'parque' || G.zona === 'ribera') && G.rng() < dt * .25) sfxPajaro();
  /* si cae: despierta en el cuartel, con la Tetera */
  if (!R.alive && G.t - G.deadT > 1.6 && !G.fade) { G.enc = null; G.spawnQ = []; G.jefe = null; G.caidas = (G.caidas || 0) + 1;
    /* en la Isla Gris y en la guarida no hay alcantarilla al cuartel: se levanta allí mismo, al principio */
    if (G.zona === 'isla' || G.zona === 'guarida') cambiaZona(G.zona, G.zona === 'isla' ? -500 : -100, G.zona === 'isla' ? 760 : 400, true); else cambiaZona('cuartel', 300, 640, true); }
}
/* ---------- un cuadro ---------- */
function musModo() { if (!READY) return null; if (G.phase === 'title') return 'titulo'; if (G.cine) return cineMusica(); if (G.creditos) return 'creditos'; if (G.enc && G.enc.E.musica) return G.enc.E.musica; if (G.jefe && G.jefe.st !== 'dead') return 'jefe'; if (G.enc || gotaVivas().length) return 'pelea'; return ZN().musica; }
function drawFrame() {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  if (G.cine && G.phase !== 'title') { cineDraw(); if (G.phase === 'pausa') hudPausa(); dibujaFundido(); return; }
  const sh = G.shake; SHX = sh > .3 ? Math.sin(G.rt * 61) * sh * U : 0; SHY = sh > .3 ? Math.cos(G.rt * 47) * sh * U : 0;
  const R = G.R; camSet(camZona(G.camX, R.z, G.camK)); T0();
  const Z = ZN(), cs = G.phase === 'title' ? [] : (G.cosas || cosasZona());
  const items = put_ => {
    put_(Z.z1 + 60, () => { fxSuelo(); peligrosSuelo(); silbatoOnda(); });
    const A = ramActor(R); put_(A.z, () => { if (R.caja) return boxDisguise(G.rt, R.x, R.z, { walking: R.st === 'walk' });
      if (G.t < (R.gris || 0)) { sombraPx(R.x, R.z, R.y, 16); plasticDraw('ramiro', { spy: true }, R.x, R.y, R.z, { flip: R.face < 0 }); } else A.draw(); panEnPico(R); periodicoDraw(R); paraguasDraw(R); });
    for (const g of G.ents) if (g.kind === 'gota') { const a = gotaActor(g); if (a) put_(a.z, a.draw); }
    for (const c of cs) if (c.actor) put_(c.actor.z, c.actor.draw);
    for (const a of patitosActores().concat(migasActores(), proyectilesActores(), arcosActores(), fedoraActor())) put_(a.z, a.draw);
  };
  Z.draw(G.rt, items); if (Z.suelo) CAM.y += Z.suelo; nocheVelo(G.zona); climaVelo(G.zona);
  T0(); fxDibuja(); ramCajas(R);
  postFx(G.rt, { tone: Z.interior ? [255, 240, 222] : [246, 242, 232], vig: .5 });
  fxTextos();
  if (G.phase === 'title') { hudPortada(); return; }
  bocadillosDraw(); hudCerca(G.cerca); hudBordes(); hudJuego(); hudJefe(); hudCartel(); dialogoDraw(); hudFin();
  if (G.phase === 'archivo') hudArchivo();
  if (G.phase === 'mapa') hudMapa();
  if (G.phase === 'pausa') hudPausa();
  dibujaFundido();
}
function dibujaFundido() { if (G.fade) { const a = G.rt - G.fade.t0, k = a < .35 ? a / .35 : G.fade.hecho ? 1 - (a - .35) / .35 : 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(6,6,10,${clamp(k)})`; ctx.fillRect(0, 0, W, H);
  if (G.fade.pintando && !G.fade.hecho) { txt(G.fade.pintando + '...', W / 2, H * .5, hpx(1.3), '#e8d9b0', { align: 'c' }); ctx.fillStyle = '#ffd84a'; ctx.fillRect(W * .35, H * .56, W * .3 * (G.fade.pinta || 0), 4); } ctx.restore(); T0(); } }
function frame(now) {
  const dt = Math.min(.1, (now - LAST) / 1000); LAST = now; resize();
  if (READY && !MANUAL) { G.rt += dt; ACC += dt; let n = 0; while (ACC >= DT && n < 5) { simTick(); ACC -= DT; n++; } if (n === 5) ACC = 0; drawFrame(); }
  musTick(); if (READY && G.phase !== 'title') ambTick(ZN().amb);
  requestAnimationFrame(frame);
}
/* ---------- teclas que no son de mando: Tab (archivo) y N (periódico) ---------- */
addEventListener('keydown', e => {
  if (e.code === 'Tab') { e.preventDefault(); inDown('archivo'); setTimeout(() => inUp('archivo'), 30); }
  if (e.code === 'KeyN' && G.phase === 'play' && PRG.f.periodico && !enDialogo()) { G.R.disfraz = !G.R.disfraz; sfxAgarre(); }
  if (DEBUG.teclas && G.phase === 'play') { if (e.code === 'KeyH') DEBUG.cajas = !DEBUG.cajas; if (e.code === 'KeyG') DEBUG.god = !DEBUG.god; if (e.code === 'Digit1') enemigoDe('n', 'techo'); if (e.code === 'Digit2') enemigoDe('chorro', 'techo'); if (e.code === 'Digit3') enemigoDe('nube', 'techo'); if (e.code === 'Digit4') enemigoDe('granizo', 'techo'); if (e.code === 'Digit5') enemigoDe('barro', 'techo'); if (e.code === 'Digit6') enemigoDe('charco', 'techo'); }
});
/* táctil: cruceta y botones (GOLPE, SALTO, GIRO, USAR, II) */
if (TOUCH) {
  const dp = document.getElementById('dpad'), dirs = ['L', 'R', 'U', 'D'];
  const dpad = e => { const r = dp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, on = { L: x < -.15, R: x > .15, U: y < -.15, D: y > .15 }; for (const d of dirs) { if (on[d]) inDown(d); else inUp(d); } };
  dp.addEventListener('pointerdown', e => { dp.setPointerCapture(e.pointerId); dpad(e); }); dp.addEventListener('pointermove', e => { if (e.buttons || e.pressure) dpad(e); });
  dp.addEventListener('pointerup', () => dirs.forEach(inUp)); dp.addEventListener('pointercancel', () => dirs.forEach(inUp));
  for (const [id, a] of [['bA', 'atk'], ['bB', 'jump'], ['bC', 'spc'], ['bD', 'act'], ['bS', 'pause'], ['bF', 'archivo'], ['bM', 'miga'], ['bQ', 'herr'], ['bG', 'mapa']]) { const b = document.getElementById(id); if (!b) continue;
    b.addEventListener('pointerdown', e => { e.preventDefault(); auInit2(); b.classList.add('on'); inDown(a); }); b.addEventListener('pointerup', () => { b.classList.remove('on'); inUp(a); }); }
}
cv.addEventListener('pointerdown', () => { cv.focus(); auInit2(); if (G.phase === 'title') { inDown('act'); setTimeout(() => inUp('act'), 50); } });
/* ---------- carga por pasos: cada zona se pinta una vez ---------- */
function cargaMsg(s, k) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#121014'; ctx.fillRect(0, 0, W, H); txt('ARCHIVOS DE A.G.U.A.', W / 2, H * .4, hpx(2), '#bfe8ff', { align: 'c' }); txt(s, W / 2, H * .5, hpx(1.3), '#e8d9b0', { align: 'c' });
  ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(W * .3, H * .58, W * .4, 6); ctx.fillStyle = '#ffd84a'; ctx.fillRect(W * .3, H * .58, W * .4 * k, 6); }
async function load() {
  resize();
  const pasos = [['MEZCLANDO LOS PIGMENTOS', () => { GRAIN = makeGrain(); WASHTEX = makeWashTex(); BLOT = makeBlot(); }], ['PINTANDO LA CALLE ALMAGRE', callePaint], ['AMUEBLANDO LAS VENTANAS Y LOS ESCAPARATES', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['PINTANDO EL PARQUE Y EL ESTANQUE', parquePaint],
    ['PINTANDO LA PLAZA MAYOR', plazaPaint], ['LEVANTANDO LA CALLE ALMAGRE RENOVADA', fachadasJuegoPaint], ['PINTANDO LA RIBERA', oriPaint], ['PINTANDO LA PLAYA', playaPaint], ['PINTANDO EL INVERNADERO', reservaPaint], ['PINTANDO MOLIENDA', cafePaint], ['PINTANDO EL CUARTEL DE A.G.U.A.', cuartelPaint]];
  for (let i = 0; i < pasos.length; i++) { cargaMsg(pasos[i][0] + '...', i / pasos.length); await new Promise(r => setTimeout(r, 0)); pasos[i][1](); }
  portada(); READY = true; window.__ready = true;
}
requestAnimationFrame(frame); load();
/* ---------- modo prueba (para los bots de Playwright) ---------- */
window.__game = () => ({ phase: G.phase, zona: G.zona, hora: G.hora, t: G.t, R: { x: G.R.x, y: G.R.y, z: G.R.z, st: G.R.st, hp: Math.round(G.R.hp), coat: G.R.coat, alive: G.R.alive }, gotas: gotaVivas().map(g => ({ v: g.v, k: g.k, st: g.st, x: Math.round(g.x), y: Math.round(g.y), z: Math.round(g.z), hp: g.hp })),
  cerca: G.cerca && G.cerca.label, dlg: enDialogo() ? DLG.q[DLG.i].txt : null, cine: G.cine ? G.cine.i : null, enc: G.enc && G.enc.id, casos: { ...PRG.casos }, obj: objetivo(), score: G.score, fade: !!G.fade, caidas: G.caidas || 0 });
window.__step = (n = 1, held = '', press = '') => { MANUAL = true; const H_ = held.split(' ').filter(Boolean), P_ = press.split(' ').filter(Boolean);
  for (let i = 0; i < n; i++) { for (const a of Object.keys(IN.held)) IN.held[a] = false; for (const a of H_) IN.held[a] = true; if (i === 0) for (const a of P_) { IN.press[a] = true; IN.held[a] = true; } simTick(); G.rt += DT; }
  for (const a of Object.keys(IN.held)) IN.held[a] = false; drawFrame(); return window.__game(); };
window.__stepRaw = (held = [], press = []) => { MANUAL = true; for (const a of Object.keys(IN.held)) IN.held[a] = false; for (const a of held) IN.held[a] = true; for (const a of press) { IN.press[a] = true; IN.held[a] = true; } simTick(); G.rt += DT; };
window.__ir = (z, x, zz) => { asegura(z); G.zona = z; const Z = ZN(); G.R.x = x; G.R.z = clamp(zz ?? (Z.z0 + Z.z1) / 2, Z.z0, Z.z1); G.camX = clamp(x, camLim(Z)[0], camLim(Z)[1]); G.ents = []; G.fx = []; G.proj = []; G.arcos = []; G.jefe = null; G.enc = null; G.spawnQ = []; G.fade = null; llega(); };
window.__prg = () => PRG;
window.__perf = (n = 20) => { const a = []; for (let i = 0; i < n; i++) { const t0 = performance.now(); drawFrame(); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return { med: a[n >> 1], max: a[n - 1] }; };
