/* =====================================================================
   AGUA PASADA · EL ARCADE · LAS GOTAS (los secuaces del Gran Grifo)
   Reglas del mundo que se juegan aquí:
     · una gota golpeada se parte en dos: si la rematas con un golpe flojo (ala), salen dos gotitas;
       con uno fuerte (gancho, carrerilla, patada, coz, giro, lanzamiento) revienta del todo (¡PLOC!);
     · dos gotas que embisten a la vez desde los lados y fallan (Ramiro salta) chocan y se funden en un Gotón (¡SPLASH!);
     · congeladas (Témpano) son cubitos que se patean (¡GOOOL!); con el aire del Barón se evaporan (¡PFFF!).
   Cómo pelean (como en la presa): se reparten a los lados de Ramiro, como mucho dos atacan a la vez; el ataque se avisa
   (se encogen con un "!" rojo) y luego embisten estiradas. El Gotón no se inmuta con los golpes flojos y ataca con un
   pisotón avisado que manda una onda por el suelo: se salta.
   ===================================================================== */
const GOTA = { HP: { s: 6, n: 16, g: 52 }, SPEED: 150, GRAV: 1500 };
/* tamaños (las gotas al 80 % de Ramiro, como en la presa): gotita, gota y Gotón */
const GK = { s: .52, n: .8, g: 1.4 };
const gotaTipo = g => g.k >= 1.15 ? 'g' : g.k >= .7 ? 'n' : 's';
let GOTA_ID = 1;
function gotaNew(x, z, k = GK.n, o = {}) {
  const g = { kind: 'gota', id: GOTA_ID++, k, x, y: o.drop ? 420 + G.rng() * 160 : 0, z, vx: 0, vy: 0, vz: 0, face: -1, st: o.drop ? 'fall' : 'idle', stT: 0,
    side: x < (G.R ? G.R.x : 0) ? -1 : 1, dist: (95 + G.rng() * 70) * Math.max(1, k), dz: (G.rng() - .5) * 90, cool: .5 + G.rng() * 1.3, flash: -9, hits: 0, hitN: 0, ph: G.rng() * 9, born: G.t };
  g.hp = g.hpMax = GOTA.HP[gotaTipo(g)];
  G.ents.push(g); return g;
}
const gotaVivas = () => G.ents.filter(e => e.kind === 'gota' && e.st !== 'dead');
const gotaW = g => 21 * g.k;           // medio ancho
const gotaH = g => 58 * g.k;           // alto
const gotaPeleable = g => !['dead', 'grabbed', 'evap', 'born', 'thrown', 'kicked'].includes(g.st) && !(g.st === 'fall' && g.y > 90);
function gotaSet(g, st, extra = {}) { g.st = st; g.stT = 0; Object.assign(g, extra); }
/* ---------- la que está detrás (para la coz) y la que se puede agarrar ---------- */
function gotaDetras(R) { return gotaVivas().some(g => gotaPeleable(g) && (g.x - R.x) * R.face < 0 && Math.abs(g.x - R.x) < 90 + gotaW(g) && Math.abs(g.z - R.z) < 30); }
function gotaAgarrable(R, dx) {
  for (const g of gotaVivas()) { if (gotaTipo(g) === 'g' || !['idle', 'recover', 'stun', 'warn'].includes(g.st) || g.y > 10) continue;
    const ax = (g.x - R.x) * dx; if (ax > 0 && ax < 30 + gotaW(g) && Math.abs(g.z - R.z) < 16) return g; }
  return null;
}
function gotaAgarra(g, R) { gotaSet(g, 'grabbed', { holder: R }); }
function gotaSuelta(g) { if (g.st !== 'grabbed') return; gotaSet(g, 'stun', { vx: -g.holder.face * 160, y: 0 }); sfxPloc(.5); }
function gotaLanza(g, dir) { gotaSet(g, 'thrown', { vx: dir * 980, vy: 120, face: dir, tumba: 0, x0: g.x }); }
/* ---------- una gota recibe un golpe de Ramiro (a = el golpe) ---------- */
function gotaRecibe(g, a, dir, R) {
  const tipo = gotaTipo(g);
  if (g.st === 'frozen') { gotaSet(g, 'kicked', { vx: dir * 900, x0: g.x, tumba: 0 }); fxOno('¡GOOOL!', g.x, 60, g.z, '#9fe3ff'); sfxHielo(); return; }
  g.hp -= a.dmg; g.flash = G.t; g.face = -dir; g.hits++;
  const fuerte = a.pw >= 2;
  if (tipo === 'g' && !fuerte && g.hp > 0) { g.vx = dir * 40; return; }          // el Gotón aguanta los golpes flojos
  if (a.launch) { gotaSet(g, 'air', { vy: a.launch, vx: dir * 60, launched: true }); return; }
  /* en el aire se hace malabares: cada golpe la vuelve a subir (y si ya no le queda, revienta al caer) */
  if (g.y > 6 && g.st === 'air') { gotaSet(g, 'air', { vy: Math.max(g.vy, 260), vx: dir * (a.fly ? a.kb : 90), launched: g.hp <= 0 || g.launched }); return; }
  if (g.hp <= 0 && !a.fly) { gotaMuere(g, fuerte || tipo === 's' ? 'burst' : 'split', dir); return; }
  if (a.fly) { gotaSet(g, 'air', { vy: 260 + (fuerte ? 120 : 0), vx: dir * a.kb * 1.6, launched: false }); return; }
  gotaSet(g, 'stun', { vx: dir * a.kb * 2.2 }); if (g.st === 'warn' || g.st === 'lunge') g.cool = 1;
}
/* ---------- cómo acaba una gota: revienta, se parte en dos, se evapora o (el cubito) se hace añicos ---------- */
function gotaMuere(g, como, dir = 1) {
  const tipo = gotaTipo(g);
  if (como === 'split' && tipo === 'n') {
    gotaSet(g, 'dead'); fxOno('¡PLOC!', g.x, 50, g.z, '#bfe8ff'); fxSalpica(g.x, 25, g.z, 1); sfxPloc(1);
    for (const s of [-1, 1]) { const h = gotaNew(g.x + s * 12, clamp(g.z + s * 14, SALA.Z0, SALA.Z1), GK.s); gotaSet(h, 'air', { vy: 360, vx: (s + dir * .6) * 210, launched: false, cool: 1.2 }); }
    puntos(150, g); return;
  }
  gotaSet(g, 'dead');
  if (como === 'evap') { fxSalpica(g.x, 25 * g.k, g.z, g.k, true); puntos(100, g); return; }
  if (como === 'shatter') { fxHielo(g.x, 20, g.z); sfxHielo(); puntos(200, g); return; }
  const big = tipo === 'g';
  fxOno(big ? '¡SPLASH!' : '¡PLOC!', g.x, 50 * g.k, g.z, big ? '#ffffff' : '#bfe8ff'); fxSalpica(g.x, 25 * g.k, g.z, g.k * 1.3); fxCharco(g.x, g.z, g.k); sfxPloc(big ? 2 : 1.2);
  puntos(big ? 1500 : tipo === 'n' ? 300 : 120, g);
  if (big) for (const s of [-1, 1]) { const h = gotaNew(g.x + s * 20, clamp(g.z + s * 18, SALA.Z0, SALA.Z1), GK.s); gotaSet(h, 'air', { vy: 420, vx: s * 260, launched: false, cool: 1.5 }); }
}
/* ---------- la inteligencia, paso a paso ---------- */
function gotaUpdate(g, dt, R) {
  g.stT += dt; const tipo = gotaTipo(g), slow = tipo === 'g' ? .55 : tipo === 's' ? 1.35 : 1;
  const toR = Math.sign(R.x - g.x) || 1;
  switch (g.st) {
    case 'fall': g.vy -= GOTA.GRAV * dt; g.y += g.vy * dt; if (g.y <= 0) { g.y = 0; g.vy = 0; gotaSet(g, 'land'); fxSalpica(g.x, 4, g.z, .7 * g.k); sfxPloc(.4); pasoCharco(g.x, g.z); } return;
    case 'land': if (g.stT > .28) gotaSet(g, 'idle'); return;
    case 'born': g.k = lerp(GK.n, GK.g, sm(g.stT / .5)); if (g.stT > .5) { gotaSet(g, 'idle', { cool: 1.4 }); g.hp = g.hpMax = GOTA.HP.g; } return;
    case 'grabbed': { const H = g.holder; g.x = H.x + H.face * 30; g.z = H.z - 1; g.y = 34 + Math.sin(G.t * 21) * 3; g.face = -H.face; return; }
    case 'frozen': if (G.t > g.thaw) { gotaSet(g, 'stun', { vx: 0 }); fxOno('¡CRAC!', g.x, 40, g.z, '#9fe3ff'); sfxHielo(.5); } return;
    case 'evap': g.k *= Math.pow(.02, dt); g.y += 60 * dt; if (g.stT > .5) gotaMuere(g, 'evap'); return;
    case 'thrown': case 'kicked': {
      g.x += g.vx * dt; if (g.st === 'thrown') { g.vy -= 500 * dt; g.y = Math.max(8, g.y + g.vy * dt); }
      for (const o of gotaVivas()) { if (o === g || !gotaPeleable(o) || o.hitBy === g.id) continue;
        if (Math.abs(o.x - g.x) < gotaW(o) + 18 && Math.abs(o.z - g.z) < 26) { o.hitBy = g.id; g.tumba++; impacto(o.x, 30, o.z, 2); gotaRecibe(o, { dmg: 30, kb: 300, pw: 2, fly: true }, Math.sign(g.vx), R); } }
      const fin = g.x < SALA.X0 - 40 || g.x > SALA.X1 + 40 || Math.abs(g.x - g.x0) > 760;
      if (fin) { if (g.tumba >= 3) { fxOno('¡STRIKE!', g.x - Math.sign(g.vx) * 120, 90, g.z, '#ffd84a', 1.2); puntos(1000, g); sfxStrike(); } else if (g.tumba === 2) fxOno('¡DOBLE!', g.x - Math.sign(g.vx) * 120, 80, g.z, '#ffd84a');
        gotaMuere(g, g.st === 'kicked' ? 'shatter' : 'burst', Math.sign(g.vx)); }
      return; }
    case 'air': g.vy -= GOTA.GRAV * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= Math.pow(.4, dt);
      if (g.launched && g.vy < 0 && g.hp <= 0) { gotaMuere(g, 'burst', g.face); return; }
      if (g.y <= 0) { g.y = 0; if (g.hp <= 0) { gotaMuere(g, 'burst', -g.face); return; } gotaSet(g, 'down', { vx: g.vx * .3 }); sfxPloc(.35); }
      g.x = clamp(g.x, SALA.X0, SALA.X1); return;
    case 'down': g.vx *= Math.pow(.01, dt); g.x += g.vx * dt; if (g.stT > .7) gotaSet(g, 'idle', { cool: .4 + G.rng() }); return;
    case 'stun': g.vx *= Math.pow(.003, dt); g.x += g.vx * dt; g.x = clamp(g.x, SALA.X0, SALA.X1); if (g.stT > .32) gotaSet(g, 'idle', { cool: Math.max(g.cool, .35) }); return;
    case 'warn': if (g.stT > (tipo === 'g' ? .62 : .42)) {
        if (tipo === 'g') gotaSet(g, 'slam', { sx0: g.x, sz0: g.z, gx: R.x, gz: R.z });
        else gotaSet(g, 'lunge', { sx0: g.x, sz0: g.z, gx: R.x + toR * 55, gz: R.z, hitR: false, dir: toR });
        sfxEmbiste(tipo); } return;
    case 'lunge': { const u = clamp(g.stT / .2); g.x = lerp(g.sx0, g.gx, sm(u)); g.z = lerp(g.sz0, g.gz, u); g.y = 26 * Math.sin(u * PI);
      if (!g.hitR && R.alive && Math.abs(R.x - g.x) < gotaW(g) + 14 && Math.abs(R.z - g.z) < 20 && R.y < 34) { if (ramRecibe(R, tipo === 's' ? 5 : 9, g.dir)) { g.hitR = true; impacto(R.x, 30, R.z, 1, true); fxOno('¡CHOF!', R.x, 60, R.z, '#bfe8ff'); } }
      /* dos que embisten a la vez desde lados contrarios y se cruzan: se funden en un Gotón */
      if (tipo === 'n') for (const o of gotaVivas()) { if (o === g || o.st !== 'lunge' || gotaTipo(o) !== 'n' || o.dir === g.dir) continue;
        if (Math.abs(o.x - g.x) < 30 && Math.abs(o.z - g.z) < 24) { gotaFunde(g, o, R); return; } }
      if (u >= 1) gotaSet(g, 'recover', { cool: (.7 + G.rng() * 1.1) / DIF.k });
      return; }
    case 'slam': { const u = clamp(g.stT / .62); g.x = lerp(g.sx0, g.gx, u); g.z = lerp(g.sz0, g.gz, u); g.y = 170 * Math.sin(u * PI);
      if (u >= 1) { g.y = 0; fxOnda(g.x, g.z); fxOno('¡BRUM!', g.x, 90, g.z, '#ffffff'); sacude(10); sfxBrum(); gotaSet(g, 'recover', { cool: (2 + G.rng() * 1.2) / DIF.k }); }
      return; }
    case 'recover': g.cool -= dt; if (g.stT > .45) gotaSet(g, 'idle'); break;
  }
  /* idle: a su sitio a un lado de Ramiro, sin amontonarse; si toca, ataca */
  g.cool -= dt * DIF.k;
  if (Math.abs(R.x - g.x) > 30) g.face = toR;
  if (G.rng() < dt * .25) g.dz = (G.rng() - .5) * 90;
  /* su lado es donde está (no cruza por delante de Ramiro); si él se le acerca, no recula: se queda y pelea */
  const dxr = g.x - R.x; if (Math.abs(dxr) > 50) g.side = Math.sign(dxr);
  const cerca = Math.abs(dxr) < g.dist && Math.sign(dxr) === g.side;
  const tx = clamp(cerca ? (Math.abs(dxr) < 30 + gotaW(g) ? R.x + g.side * (32 + gotaW(g)) : g.x) : R.x + g.side * g.dist, SALA.X0, SALA.X1), tz = clamp(R.z + g.dz, SALA.Z0, SALA.Z1), ex = tx - g.x, ez = tz - g.z, d = Math.hypot(ex, ez * 1.6);
  let mx = 0, mz = 0; if (d > 12) { mx = ex / d; mz = ez / d * .8; }
  for (const o of gotaVivas()) { if (o === g || o.st === 'dead') continue; const ox = g.x - o.x, oz = (g.z - o.z) * 1.8, od = Math.hypot(ox, oz), min = (gotaW(g) + gotaW(o)) * 1.4; if (od < min && od > .01) { mx += ox / od * (1 - od / min) * 1.6; mz += oz / od * (1 - od / min) * .9; } }
  const sp = GOTA.SPEED * slow * (R.alive ? 1 : .4);
  g.x = clamp(g.x + mx * sp * dt, SALA.X0, SALA.X1); g.z = clamp(g.z + mz * sp * .7 * dt, SALA.Z0, SALA.Z1); g.walk = Math.hypot(mx, mz) > .2;
  const ataca = gotaVivas().filter(o => ['warn', 'lunge', 'slam'].includes(o.st)).length;
  if (g.cool <= 0 && ataca < DIF.atk && R.alive && R.st !== 'down' && R.st !== 'getup' && Math.abs(R.x - g.x) < (tipo === 'g' ? 260 : 175) && Math.abs(R.z - g.z) < (tipo === 'g' ? 80 : 34) && !DEBUG.calma)
    gotaSet(g, 'warn', { face: toR });
}
function gotaFunde(a, b, R) {
  const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2; gotaSet(a, 'dead'); gotaSet(b, 'dead');
  const n = gotaNew(x, z, GK.n); gotaSet(n, 'born', { cool: 1.5 });
  fxOno('¡SPLASH!', x, 80, z, '#ffffff'); fxSalpica(x, 30, z, 1.6); sacude(8); sfxPloc(2);
  if (R.alive && Math.abs(R.x - x) < 70 && Math.abs(R.z - z) < 30 && R.y < 60) ramRecibe(R, 12, Math.sign(R.x - x) || 1, { down: true });
  fxNota('¡SE FUNDEN EN UN GOTÓN!', 1.4);
}
/* ---------- dibujo ---------- */
function gotaActor(g) {
  if (g.st === 'dead') return null;
  const t = G.t, tipo = gotaTipo(g), f = { angry: true, ph: Math.floor(t * 6 + g.ph) % 2 };
  const o = { k: g.k, foot: 9, flip: g.face > 0, rot: 0, sx: 1, sy: 1, a: 1, white: G.t - g.flash < .08 ? .7 * (1 - (G.t - g.flash) / .08) : 0 };
  let hielo = false, aviso = false;
  switch (g.st) {
    case 'fall': o.sy = 1.25; o.sx = .85; break;
    case 'land': { const u = g.stT / .28; o.sy = 1 - .35 * Math.sin(u * PI); o.sx = 1 + .3 * Math.sin(u * PI); break; }
    case 'born': f.wide = true; break;
    case 'grabbed': f.hit = true; f.wide = true; o.sx = 1 + .08 * Math.sin(t * 17); break;
    case 'frozen': case 'kicked': hielo = true; if (g.st === 'kicked') o.rot = (g.x - g.x0) * .02; break;
    case 'evap': f.hit = true; o.a = 1 - g.stT / .5; o.sy = 1 + g.stT; break;
    case 'thrown': f.hit = true; o.rot = (g.x - g.x0) * .02; break;
    case 'air': f.hit = true; o.rot = g.launched ? g.face * g.stT * 7 : -g.face * .5; o.sx = 1.15; o.sy = .9; break;
    case 'down': f.hit = g.stT < .3; o.sy = .7 + .3 * clamp(g.stT / .7); o.sx = 1.3 - .3 * clamp(g.stT / .7); break;
    case 'stun': f.hit = true; { const u = g.stT / .32; o.sx = 1 + .3 * Math.sin(u * PI); o.sy = 1 - .3 * Math.sin(u * PI); } break;
    case 'warn': aviso = true; f.wide = true; o.sx = 1.15; o.sy = .76; break;
    case 'lunge': f.talk = true; o.sx = 1.45; o.sy = .82; break;
    case 'slam': f.talk = true; o.sy = g.vy < 0 ? .9 : 1.1; break;
    case 'recover': f.talk = true; break;
    default: if (g.walk) { o.sy = 1 + .06 * Math.sin(t * 14 + g.ph); o.sx = 1 - .04 * Math.sin(t * 14 + g.ph); }
  }
  const c = gotaCanvas(f, hielo), y = g.y + (g.st === 'idle' || g.st === 'recover' ? Math.abs(Math.sin(t * 5 + g.ph)) * 5 : 0);
  return { z: g.z, draw: () => { sombraPx(g.x, g.z, g.y, 14, g.k); spritePose(c, g.x, y, g.z, o);
      if (aviso) avisoPx(g.x, y + gotaH(g) * .9 + 14, g.z);
      if (g.st === 'lunge' || g.st === 'thrown' || g.st === 'kicked') lineasVel(g.x - Math.sign(g.vx || g.gx - g.sx0) * 20, y + 20 * g.k, g.z, Math.sign(g.vx || g.gx - g.sx0), .8);
      if (DEBUG.cajas) cajaDebug(g.x - gotaW(g), g.x + gotaW(g), g.y, g.y + gotaH(g), g.z, 'rgba(80,180,255,.8)'); },
    refl: tt => reflejoPx(c, g.x, y, g.z, o, tt) };
}
