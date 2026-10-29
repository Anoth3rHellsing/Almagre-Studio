/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS MANDOS Y RAMIRO (los verbos del arcade de «Agua pasada»)
   La simulación va a pasos fijos de 1/60 s (nada depende de los Hz de la pantalla). Las pulsaciones se guardan
   hasta el siguiente paso, así un toque corto entre dos pasos no se pierde.
   Verbos de Ramiro (los de la pelea de la presa, ahora a mano):
     · combo de tres: ala, ala y gancho que lanza la gota al aire (¡PAF! ¡PAF! ¡ZAS!)
     · carrerilla (dos toques hacia un lado) + golpe: puñetazo con líneas de velocidad (¡POW!)
     · salto + golpe: patada voladora (¡PUM!)
     · atrás + golpe: coz sin darse la vuelta (¡PUM!)
     · giro de gabardina contra el corro (¡ZAS!): no le pueden tocar, pero si acierta le cuesta un poco de vida
     · andar contra una gota: agarrarla; golpe: lanzarla en bolera (¡STRIKE! si tumba a tres)
   ===================================================================== */
const DT = 1 / 60;
/* ---------- entrada ---------- */
const KEYMAP = { ArrowLeft: 'L', KeyA: 'L', ArrowRight: 'R', KeyD: 'R', ArrowUp: 'U', KeyW: 'U', ArrowDown: 'D', KeyS: 'D',
  KeyJ: 'atk', KeyZ: 'atk', KeyK: 'jump', KeyX: 'jump', Space: 'jump', KeyL: 'spc', KeyC: 'spc', KeyE: 'act', Enter: 'act', KeyI: 'miga', KeyV: 'miga', KeyQ: 'herr', KeyM: 'mapa',
  KeyP: 'pause', Escape: 'pause' };
const IN = { held: {}, press: {}, pad: {}, touch: {} };
function inDown(a) { if (!IN.held[a]) IN.press[a] = true; IN.held[a] = true; }
function inUp(a) { IN.held[a] = false; }
addEventListener('keydown', e => { const a = KEYMAP[e.code]; if (!a) return; e.preventDefault(); if (!e.repeat) inDown(a); });
addEventListener('keyup', e => { const a = KEYMAP[e.code]; if (a) inUp(a); });
addEventListener('blur', () => { for (const k in IN.held) IN.held[k] = false; });
/* mando (mapa estándar): A salto · X golpe · B giro · Y hablar o entrar · RB migas · LB mapa · Start pausa · Select archivo */
function padPoll() {
  const ps = navigator.getGamepads ? navigator.getGamepads() : []; let p = null; for (const q of ps) if (q && q.connected) { p = q; break; } if (!p) return;
  const b = i => !!(p.buttons[i] && p.buttons[i].pressed), ax = p.axes[0] || 0, ay = p.axes[1] || 0;
  const st = { L: b(14) || ax < -.4, R: b(15) || ax > .4, U: b(12) || ay < -.4, D: b(13) || ay > .4, jump: b(0), atk: b(2), spc: b(1), act: b(3), miga: b(5) || b(7), herr: b(6), mapa: b(4), pause: b(9), archivo: b(8) };
  for (const a in st) { if (st[a] && !IN.pad[a]) inDown(a); if (!st[a] && IN.pad[a]) inUp(a); IN.pad[a] = st[a]; }
}
/* lo que el paso actual ve: held = mantenido; hit = pulsado desde el paso anterior */
let INP = { held: {}, hit: {} };
function inTick() { padPoll(); INP = { held: { ...IN.held }, hit: { ...IN.press } }; IN.press = {}; }
/* ---------- Ramiro ---------- */
const RAM = { W: 20, H: 50, WALK: 215, WALKZ: 135, RUN: 430, JUMP: 600, GRAV: 1750, HP: 100 };
/* golpes: pose, duración, ventana activa [desde, hasta], alcance x [desde, hasta] (hacia donde mira), alto [desde, hasta],
   daño, empujón, fuerza (pw: 1 flojo · 2 fuerte, revienta), onomatopeya y qué le pasa a la gota */
const ATK = {
  jab1: { pose: 'punchN', dur: .25, act: [.04, .12], rx: [6, 66], ry: [8, 50], dmg: 6, kb: 22, pw: 1, ono: '¡PAF!', next: 'jab2' },
  jab2: { pose: 'chop', dur: .25, act: [.04, .12], rx: [6, 64], ry: [8, 50], dmg: 6, kb: 22, pw: 1, ono: '¡PAF!', next: 'upper' },
  upper: { pose: 'chopUp', dur: .46, act: [.06, .17], rx: [0, 72], ry: [0, 80], dmg: 11, kb: 60, pw: 2, ono: '¡ZAS!', launch: 640, hop: 70 },
  dash: { pose: 'punchN', dur: .42, act: [0, .24], rx: [0, 74], ry: [8, 54], dmg: 12, kb: 340, pw: 2, ono: '¡POW!', fly: true },
  air: { pose: 'kick', dur: 9, act: [.05, 9], rx: [-6, 66], ry: [-30, 50], dmg: 12, kb: 300, pw: 2, ono: '¡PUM!', fly: true },
  back: { pose: 'kick', dur: .36, act: [.07, .17], rx: [-70, -4], ry: [0, 50], dmg: 9, kb: 260, pw: 2, ono: '¡PUM!', fly: true, behind: true },
  spin: { pose: 'spinK', dur: .58, act: [.06, .46], rx: [-84, 84], ry: [0, 70], dmg: 8, kb: 280, pw: 2, ono: '¡ZAS!', fly: true, cost: 4 },
};
function ramNew(x = -150, z = 560) {
  return { kind: 'ramiro', id: 0, coat: 'beige', x, y: 0, z, vx: 0, vy: 0, vz: 0, face: 1, hp: RAM.HP, st: 'idle', stT: 0, atk: null, hitIds: new Set(), buf: -9,
    inv: 0, flash: 0, run: 0, tap: { d: 0, t: -9 }, grab: null, hurtN: 0, hurtT: -9, walkPh: 0, quackT: -9, alive: true, spinPaid: false };
}
const onGround = A => A.y <= 0 && A.vy <= 0;
function ramSet(R, st, extra = {}) { R.st = st; R.stT = 0; Object.assign(R, extra); }
function ramAtk(R, name) { const a = ATK[name]; R.atk = { name, ...a }; R.hitIds = new Set(); ramSet(R, 'atk'); R.spinPaid = false;
  if (name === 'dash') R.vx = R.face * 560; if (name === 'jab1' || name === 'jab2' || name === 'upper') R.vx = R.face * 150; /* cada golpe del combo avanza un paso */ if (name === 'upper') { R.vy = 260; } if (name === 'spin') R.inv = Math.max(R.inv, G.t + a.dur); sfxSwing(a.pw); }
function ramUpdate(R, dt) {
  const h = INP.held, hit = INP.hit; R.stT += dt;
  if (hit.atk) R.buf = G.t;
  const dx = (h.R ? 1 : 0) - (h.L ? 1 : 0), dz = (h.U ? 1 : 0) - (h.D ? 1 : 0);
  /* dos toques hacia el mismo lado: carrerilla */
  for (const [k, d] of [['L', -1], ['R', 1]]) if (hit[k]) { if (R.tap.d === d && G.t - R.tap.t < .26) R.run = d; R.tap = { d, t: G.t }; }
  if (R.run && dx !== R.run) R.run = 0;
  const free = R.st === 'idle' || R.st === 'walk';
  if (R.st === 'down') { R.vx *= Math.pow(.02, dt); if (R.stT > (R.hp <= 0 ? 99 : 1.05)) { ramSet(R, 'getup'); } }
  else if (R.st === 'getup') { if (R.stT > .38) { ramSet(R, 'idle'); R.inv = G.t + 1.1; } }
  else if (R.st === 'hurt') { R.vx *= Math.pow(.004, dt); if (R.stT > .42) ramSet(R, 'idle'); }
  else if (R.st === 'grab') {
    const g = R.grab;
    if (!g || g.st !== 'grabbed') { R.grab = null; ramSet(R, 'idle'); }
    else if (G.t - R.buf < .15) { R.buf = -9; const back = (dx === -R.face); if (back) R.face = -R.face; gotaLanza(g, R.face); R.grab = null; ramSet(R, 'throw'); sfxSwing(2); }
    else if (R.stT > 1.6) { gotaSuelta(g); R.grab = null; ramSet(R, 'idle'); }
  }
  else if (R.st === 'throw') { if (R.stT > .32) ramSet(R, 'idle'); }
  else if (R.st === 'atk') {
    const a = R.atk;
    if (a.name === 'air') { if (onGround(R)) { ramSet(R, 'land'); R.atk = null; } }
    else {
      if (a.name === 'dash') R.vx *= Math.pow(.05, dt);
      if (a.name === 'back' || a.name === 'jab1' || a.name === 'jab2' || a.name === 'upper') R.vx *= Math.pow(.0005, dt);
      if (a.name === 'spin') { R.vx = dx * RAM.WALK * .55; R.vz = dz * RAM.WALKZ * .5; }
      /* encadenar el combo: el siguiente golpe se pide durante este y sale al terminar la ventana activa */
      if (a.next && G.t - R.buf < .3 && R.stT > a.act[1] ) { R.buf = -9; ramAtk(R, a.next); return ramPhys(R, dt); }
      if (R.stT >= a.dur) { R.chain = a.next && R.hitIds.size ? { next: a.next, hasta: G.t + .24 } : null; R.atk = null; ramSet(R, 'idle'); }
    }
  }
  else if (R.st === 'land') { R.vx *= Math.pow(.001, dt); if (R.stT > .12) ramSet(R, 'idle'); }
  else if (R.st === 'jump') {
    if (G.t - R.buf < .12) { R.buf = -9; ramAtk(R, 'air'); }
    if (onGround(R) && R.stT > .05) ramSet(R, 'land');
  }
  if (R.st === 'idle' || R.st === 'walk') {
    if (hit.spc) { ramAtk(R, 'spin'); }
    else if (hit.jump) { R.vy = RAM.JUMP; R.vx = dx * (R.run ? RAM.RUN * .8 : RAM.WALK); R.vz = dz * RAM.WALKZ * .6; ramSet(R, 'jump'); sfxSalto(); }
    else if (G.t - R.buf < .12) { R.buf = -9;
      if (R.run) { R.run = 0; ramAtk(R, 'dash'); }
      else if (dx && dx === -R.face && gotaDetras(R)) ramAtk(R, 'back');
      else if (R.chain && G.t < R.chain.hasta) { ramAtk(R, R.chain.next); R.chain = null; }   // el combo sigue aunque el golpe ya haya terminado
      else { if (dx) R.face = dx; ramAtk(R, 'jab1'); } }
    else {
      /* paseando (sin gotas a la vista) anda más ligero: las zonas son calles enteras */
      const paseo = (!G.enc && !G.ents.length ? 1.45 : 1) * (enLodo(R) ? .5 : 1), sp = (R.run ? RAM.RUN : RAM.WALK) * paseo;   // el barro frena
      R.vx = dx * sp; R.vz = dz * RAM.WALKZ * paseo; if (dx) R.face = dx;
      R.st = dx || dz ? 'walk' : 'idle';
      if (dx || dz) R.walkPh += dt * (R.run ? 9 : 6);
      /* andar contra una gota la agarra */
      if (dx && !R.run) { const g = gotaAgarrable(R, dx); if (g) { R.grab = g; gotaAgarra(g, R); ramSet(R, 'grab'); R.vx = R.vz = 0; sfxAgarre(); } }
    }
  }
  ramPhys(R, dt);
}
function ramPhys(R, dt) {
  if (R.st === 'jump' || (R.st === 'atk' && R.atk && R.atk.name === 'air') || R.y > 0 || R.vy > 0) { R.vy -= RAM.GRAV * dt; }
  R.x += R.vx * dt; R.z += R.vz * dt; R.y = Math.max(0, R.y + R.vy * dt); if (R.y <= 0 && R.vy < 0) { if (R.st === 'jump' || (R.atk && R.atk.name === 'air')) { sfxAterriza(); pasoCharco(R.x, R.z); } R.vy = 0; }
  if (R.st === 'idle' || R.st === 'walk' || R.st === 'grab') { if (R.st !== 'walk') { R.vx = 0; R.vz = 0; } }
  zonaLimita(R);
}
/* la ventana activa del golpe: ¿está pegando ahora? */
const ramPega = R => R.st === 'atk' && R.atk && R.stT >= R.atk.act[0] && R.stT <= R.atk.act[1];
/* recibir: empujón, parpadeo; dos golpes seguidos o uno fuerte lo tumban */
function ramRecibe(R, dmg, dir, o = {}) {
  if (G.t < R.inv || R.st === 'down' || R.st === 'getup' || !R.alive) return false;
  if (R.paraguas) { HT.aguante = Math.max(0, HT.aguante - PARAGUAS.golpe); sfxPlic(); fxOno('¡PLIC!', R.x, 110, R.z, '#ffffff', .5); R.inv = G.t + .25; return false; }   // el paraguas lo para todo mientras aguante
  if (DEBUG.god) dmg = 0;
  R.hp = Math.max(0, R.hp - dmg); R.flash = G.t; R.quackT = G.t; panSeCae(R);
  if (R.grab) { gotaSuelta(R.grab); R.grab = null; }
  R.atk = null; R.hurtN = G.t - R.hurtT < 1.3 ? R.hurtN + 1 : 1; R.hurtT = G.t;
  const tumba = o.down || R.hurtN >= 3 || R.hp <= 0;
  if (tumba) { ramSet(R, 'down'); R.vx = dir * 260; R.vy = 330; R.inv = G.t + 1.9; R.hurtN = 0; sfxCae(); }
  else { ramSet(R, 'hurt'); R.vx = dir * 240; R.inv = G.t + .55; }
  R.face = -dir; sfxCuac(); G.combo.n = 0;
  if (R.hp <= 0) { R.alive = false; G.deadT = G.t; }
  return true;
}
/* se cura solo: si pasan 5 s sin recibir un golpe, la vida sube poco a poco (5 por segundo) hasta el 50 % en plena
   pelea y hasta el 75 % fuera de ella; por encima de eso no baja ni sube (para más, el té de la Tetera o el café de Valeria) */
const REGEN = { espera: 5, ritmo: 5, pelea: .5, calma: .75 };
function regenTick(R, dt) {
  R.regen = false; if (!R.alive || G.t - R.hurtT < REGEN.espera) return;
  const tope = RAM.HP * (G.enc || gotaVivas().length ? REGEN.pelea : REGEN.calma); if (R.hp >= tope) return;
  R.hp = Math.min(tope, R.hp + REGEN.ritmo * dt); R.regen = true;
  if (G.rng() < dt * 3) fxOno('+', R.x + (G.rng() - .5) * 30, 50 + G.rng() * 20, R.z, '#8cff9a', .6);
}
/* la pose para dibujar: { f (cuadro), rot, sx, sy, a, white } */
/* ¿hay pelea? (con gotas cerca o un encuentro en marcha): solo entonces pone cara de pocos amigos */
const enPelea = R => R.coat !== 'none' && (!!G.enc || gotaVivas().some(g => Math.abs(g.x - R.x) < 500));
function ramPose(R) {
  const t = G.t, pelea = enPelea(R), f = { p: 'stand', coat: R.coat, angry: pelea, nohat: !!G.sombrero }, P = { f, rot: 0, sx: 1, sy: 1, a: 1, white: 0 };
  const blink = (t % 3.7) < .12 && R.st === 'idle';
  if (G.t - R.flash < .1) P.white = .7 * (1 - (G.t - R.flash) / .1);
  if (G.t < R.inv && R.st !== 'atk' && Math.floor(t * 20) % 2) P.a = .45;
  switch (R.st) {
    case 'idle': { const guard = pelea && gotaVivas().some(g => Math.abs(g.x - R.x) < 400); f.p = guard ? 'guard' : 'stand'; f.angry = guard && !blink; f.blink = blink; P.sy = 1 + .025 * Math.sin(t * (guard ? 5 : 2)); break; }
    case 'walk': f.p = Math.floor(R.walkPh) % 2 ? 'walk1' : 'walk0'; if (R.run) { P.rot = R.face * .12; P.sx = 1.06; P.sy = .95; } break;
    case 'jump': f.p = 'tuck'; P.rot = R.vy < 0 ? R.face * .15 : 0; break;
    case 'land': f.p = 'crouch'; P.sy = .9; P.sx = 1.08; break;
    case 'hurt': f.p = 'stand'; f.wide = true; f.angry = false; f.quack = R.stT < .25; P.rot = -R.face * .35 * Math.exp(-R.stT * 5); break;
    case 'down': f.p = 'stand'; f.blink = R.stT > .3; f.angry = false; f.quack = R.stT < .25; P.rot = -R.face * PI / 2 * clamp(R.stT / .18); break;
    case 'getup': f.p = 'crouch'; P.rot = -R.face * PI / 2 * (1 - sm(R.stT / .3)); break;
    case 'grab': f.p = 'reach'; f.quack = R.stT < .15; P.sy = 1 - .05 * Math.sin(Math.min(1, R.stT * 4) * PI / 2); break;
    case 'throw': f.p = 'punchN'; P.rot = R.face * .2 * Math.exp(-R.stT * 6); break;
    case 'atk': { const a = R.atk; f.p = a.pose; f.angry = R.coat !== 'none'; f.quack = R.stT < .1 && a.pw > 1;
      if (a.name === 'upper') { P.rot = -R.face * .3 * Math.sin(clamp(R.stT / .3) * PI); }
      if (a.name === 'dash') { P.rot = R.face * .14; P.sx = 1.12; P.sy = .92; }
      if (a.name === 'air') { P.rot = -R.face * .3; P.sx = 1.08; }
      if (a.name === 'back') { P.flipLook = true; P.rot = R.face * .15; }
      if (a.name === 'spin') { P.rot = R.face * clamp(R.stT / (a.act[1] + .04)) * TAU * 2; }
      if (a.name === 'jab1' || a.name === 'jab2') { P.sx = 1 + .08 * Math.exp(-R.stT * 12); }
      break; }
  }
  if (R.come) { f.p = 'stand'; f.angry = false; f.happy = true; f.quack = Math.floor(t * 9) % 2 === 0; P.sy = 1 + .04 * Math.sin(t * 18); }   // masticando pan
  return P;
}
/* el actor de Ramiro para la lista de profundidad */
function ramActor(R) {
  const P = ramPose(R), c = ramCanvas(P.f), flip = P.flipLook ? R.face > 0 : R.face < 0, o = { foot: KFS.FOOT, flip, rot: P.rot, sx: P.sx, sy: P.sy, a: P.a, white: P.white };
  return { z: R.z, draw: () => { sombraPx(R.x, R.z, R.y, 16); spritePose(c, R.x, R.y, R.z, o); if (R.st === 'atk' && (R.atk.name === 'dash' || R.atk.name === 'air')) lineasVel(R.x - R.face * 20, R.y + 26, R.z, R.face, 1 - R.stT / .4);
      if (R.st === 'atk' && R.atk.name === 'spin') remolino(R.x, R.y, R.z, 1 - clamp((R.stT - .4) / .18)); },
    refl: t => reflejoSpr(c, R.x, R.y, R.z, o, t) };
}
