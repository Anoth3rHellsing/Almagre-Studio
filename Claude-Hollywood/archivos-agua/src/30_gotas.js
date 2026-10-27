/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LAS GOTAS Y SUS PARIENTES (del arcade de «Agua pasada», con familia nueva)
   Reglas del mundo que se juegan aquí:
     · una gota golpeada se parte en dos: si la rematas con un golpe flojo (ala), salen dos gotitas;
       con uno fuerte (gancho, carrerilla, patada, coz, giro, lanzamiento) revienta del todo (¡PLOC!);
     · dos gotas que embisten a la vez desde los lados y fallan (Ramiro salta) chocan y se funden en un Gotón (¡SPLASH!);
   Cómo pelean (como en la presa): se reparten a los lados de Ramiro, como mucho dos atacan a la vez; el ataque se avisa
   (se encogen con un "!" rojo) y luego embisten estiradas. El Gotón no se inmuta con los golpes flojos y ataca con un
   pisotón avisado que manda una onda por el suelo: se salta.
   La familia (g.v, la variante):
     · agua     la gota de siempre (y el Gotón)
     · barro    marrón, más dura y más lenta; al reventar deja un charco de barro que frena a Ramiro
     · granizo  un cubito pequeño que llega en granizada y embiste rodando muy deprisa; se rompe de un golpe
     · chorro   se queda lejos y dispara bolas de agua: se saltan, o se devuelven de un golpe (y la devuelta les da a ellas)
     · nube     un nubarrón que flota y llueve encima de Ramiro: patada en el aire (o migas) para bajarlo y, abajo, a golpes
     · y el charco: una gota que espera tumbada en el suelo, mirando, hasta que Ramiro pasa cerca
   ===================================================================== */
const GOTA = { HP: { s: 6, n: 16, g: 52 }, SPEED: 150, GRAV: 1500 };
/* tamaños (las gotas al 80 % de Ramiro, como en la presa): gotita, gota y Gotón */
const GK = { s: .52, n: .8, g: 1.4 };
/* cada variante: vida, velocidad y daño (multiplican a los de su tamaño) y los puntos */
const GVAR = { agua: { hp: 1, sp: 1, dmg: 1, pts: 1 }, barro: { hp: 1.6, sp: .78, dmg: 1.25, pts: 1.5 }, granizo: { hp: .7, sp: 1.7, dmg: .7, pts: .8 },
  chorro: { hp: .8, sp: .95, dmg: .7, pts: 1.6 }, nube: { hp: 1.4, sp: 1, dmg: .7, pts: 2 },
  becario: { hp: 1.4, sp: .85, dmg: 1, pts: 1.6 } };   // los becarios de Sinergia (episodios): cajas de cartón con corbata; ni se parten ni se funden
const gotaTipo = g => g.k >= 1.15 ? 'g' : g.k >= .7 ? 'n' : 's';
let GOTA_ID = 1;
function gotaNew(x, z, k = GK.n, o = {}) {
  const v = o.v || 'agua', g = { kind: 'gota', v, id: GOTA_ID++, k, x, y: o.drop ? 420 + G.rng() * 160 : 0, z, vx: 0, vy: 0, vz: 0, face: -1, st: o.drop ? 'fall' : 'idle', stT: 0,
    side: x < (G.R ? G.R.x : 0) ? -1 : 1, dist: (95 + G.rng() * 70) * Math.max(1, k), dz: (G.rng() - .5) * 90, cool: .5 + G.rng() * 1.3, flash: -9, hits: 0, hitN: 0, ph: G.rng() * 9, born: G.t };
  if (v === 'chorro') { g.dist = 220 + G.rng() * 70; g.dz = (G.rng() - .5) * 16; }
  if (v === 'nube') { g.y = o.drop ? 300 : 120; g.st = 'idle'; g.dist = 0; }
  g.hp = g.hpMax = Math.round(GOTA.HP[gotaTipo(g)] * GVAR[v].hp);
  G.ents.push(g); return g;
}
const gotaVivas = () => G.ents.filter(e => e.kind === 'gota' && e.st !== 'dead');
const gotaW = g => g.v === 'jefe' ? JEFES[g.j].w : (g.v === 'nube' ? 30 : 21) * g.k;   // medio ancho
const gotaH = g => g.v === 'jefe' ? JEFES[g.j].h : (g.v === 'nube' ? 40 : 58) * g.k;   // alto
const gotaPeleable = g => !['dead', 'grabbed', 'evap', 'born', 'thrown', 'kicked', 'puddle', 'rise', 'entra', 'muere'].includes(g.st) && !(g.st === 'fall' && g.y > 90);
const gotaAtaca = g => ['warn', 'lunge', 'slam', 'dispara', 'llueve'].includes(g.st);
function gotaSet(g, st, extra = {}) { g.st = st; g.stT = 0; Object.assign(g, extra); }
/* ---------- la que está detrás (para la coz) y la que se puede agarrar ---------- */
function gotaDetras(R) { return gotaVivas().some(g => gotaPeleable(g) && g.y < 60 && (g.x - R.x) * R.face < 0 && Math.abs(g.x - R.x) < 90 + gotaW(g) && Math.abs(g.z - R.z) < 30); }
function gotaAgarrable(R, dx) {
  for (const g of gotaVivas()) { if (gotaTipo(g) === 'g' || g.v === 'nube' || !['idle', 'recover', 'stun', 'warn'].includes(g.st) || g.y > 10) continue;
    const ax = (g.x - R.x) * dx; if (ax > 0 && ax < 30 + gotaW(g) && Math.abs(g.z - R.z) < 16) return g; }
  return null;
}
function gotaAgarra(g, R) { gotaSet(g, 'grabbed', { holder: R }); }
function gotaSuelta(g) { if (g.st !== 'grabbed') return; gotaSet(g, 'stun', { vx: -g.holder.face * 160, y: 0 }); sfxPloc(.5); }
function gotaLanza(g, dir) { gotaSet(g, 'thrown', { vx: dir * 980, vy: 120, face: dir, tumba: 0, x0: g.x }); }
/* ---------- una gota recibe un golpe de Ramiro (a = el golpe) ---------- */
function gotaRecibe(g, a, dir, R) {
  if (g.v === 'jefe') return jefeRecibe(g, a, dir, R);
  const tipo = gotaTipo(g);
  if (g.st === 'frozen') { gotaSet(g, 'kicked', { vx: dir * 900, x0: g.x, tumba: 0 }); fxOno('¡GOOOL!', g.x, 60, g.z, '#9fe3ff'); sfxHielo(); return; }
  g.hp -= a.dmg; g.flash = G.t; g.face = -dir; g.hits++;
  /* el nubarrón: cada golpe lo baja al suelo un rato (ahí se le puede pegar de pie); sin vida, se deshace */
  if (g.v === 'nube') { if (g.hp <= 0) return gotaMuere(g, 'evap', dir); gotaSet(g, 'baja', { vx: dir * 120 }); return; }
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
  const tipo = gotaTipo(g), P = GVAR[g.v].pts;
  if (g.v === 'granizo' && como !== 'evap') como = 'shatter';
  if (g.v === 'becario') { gotaSet(g, 'dead'); fxOno('¡RAS!', g.x, 60, g.z, '#e8c890'); fxSalpica(g.x, 25, g.z, 1, false, true); sfxGolpe(2); puntos(350, g); return; }
  if (como === 'split' && tipo === 'n') {
    gotaSet(g, 'dead'); fxOno('¡PLOC!', g.x, 50, g.z, g.v === 'barro' ? '#e0c09a' : '#bfe8ff'); fxSalpica(g.x, 25, g.z, 1, false, g.v === 'barro'); sfxPloc(1);
    for (const s of [-1, 1]) { const h = gotaNew(g.x + s * 12, clamp(g.z + s * 14, ZN().z0, ZN().z1), GK.s, { v: g.v === 'barro' ? 'barro' : 'agua' }); gotaSet(h, 'air', { vy: 360, vx: (s + dir * .6) * 210, launched: false, cool: 1.2 }); }
    puntos(150 * P, g); return;
  }
  gotaSet(g, 'dead');
  if (como === 'evap') { if (g.v === 'nube') { fxOno('¡PFFF!', g.x, g.y + 40, g.z, '#e8eef8'); sfxPfff(); fxSalpica(g.x, g.y, g.z, 1.6, true); puntos(400 * P, g); return; }
    fxSalpica(g.x, 25 * g.k, g.z, g.k, true); puntos(100, g); return; }
  if (como === 'shatter') { fxHielo(g.x, 20, g.z); sfxHielo(g.v === 'granizo' ? .6 : 1); puntos(g.v === 'granizo' ? 80 : 200, g); return; }
  const big = tipo === 'g', barro = g.v === 'barro';
  fxOno(big ? '¡SPLASH!' : barro ? '¡CHOF!' : '¡PLOC!', g.x, 50 * g.k, g.z, big ? '#ffffff' : barro ? '#e0c09a' : '#bfe8ff'); fxSalpica(g.x, 25 * g.k, g.z, g.k * 1.3, false, barro); fxCharco(g.x, g.z, g.k * (barro ? 1.4 : 1), barro); sfxPloc(big ? 2 : 1.2);
  puntos((big ? 1500 : tipo === 'n' ? 300 : 120) * P, g);
  if (big) for (const s of [-1, 1]) { const h = gotaNew(g.x + s * 20, clamp(g.z + s * 18, ZN().z0, ZN().z1), GK.s, { v: g.v }); gotaSet(h, 'air', { vy: 420, vx: s * 260, launched: false, cool: 1.5 }); }
}
/* ---------- la inteligencia, paso a paso ---------- */
function gotaUpdate(g, dt, R) {
  g.stT += dt; const tipo = gotaTipo(g), V = GVAR[g.v], slow = (tipo === 'g' ? .55 : tipo === 's' ? 1.35 : 1) * V.sp;
  const toR = Math.sign(R.x - g.x) || 1;
  if (g.v === 'jefe') return jefeUpdate(g, dt, R);
  if (g.v === 'nube') return nubeUpdate(g, dt, R, toR);
  switch (g.st) {
    case 'fall': g.vy -= GOTA.GRAV * dt; g.y += g.vy * dt; if (g.y <= 0) { g.y = 0; g.vy = 0; gotaSet(g, 'land'); fxSalpica(g.x, 4, g.z, .7 * g.k); sfxPloc(.4); } return;
    case 'land': if (g.stT > .28) gotaSet(g, 'idle'); return;
    /* el charco que mira: se levanta cuando Ramiro pasa cerca (o al rato, si no viene) */
    case 'puddle': if (Math.abs(R.x - g.x) < 120 && Math.abs(R.z - g.z) < 70 || g.stT > 6) { gotaSet(g, 'rise'); sfxPloc(.7); fxSalpica(g.x, 4, g.z, .8); } return;
    case 'rise': if (g.stT > .45) gotaSet(g, 'idle', { cool: .5 }); return;
    case 'born': g.k = lerp(GK.n, GK.g, sm(g.stT / .5)); if (g.stT > .5) { gotaSet(g, 'idle', { cool: 1.4 }); g.hp = g.hpMax = Math.round(GOTA.HP.g * V.hp); } return;
    case 'grabbed': { const H = g.holder; g.x = H.x + H.face * 30; g.z = H.z - 1; g.y = 34 + Math.sin(G.t * 21) * 3; g.face = -H.face; return; }
    case 'mareo': g.x += Math.sin(G.t * 9 + g.ph) * 20 * dt; if (G.t > g.thaw) gotaSet(g, 'idle', { cool: .6 }); return;
    case 'frozen': if (G.t > g.thaw) { gotaSet(g, 'stun', { vx: 0 }); fxOno('¡CRAC!', g.x, 40, g.z, '#9fe3ff'); sfxHielo(.5); } return;
    case 'evap': g.k *= Math.pow(.02, dt); g.y += 60 * dt; if (g.stT > .5) gotaMuere(g, 'evap'); return;
    case 'thrown': case 'kicked': {
      g.x += g.vx * dt; if (g.st === 'thrown') { g.vy -= 500 * dt; g.y = Math.max(8, g.y + g.vy * dt); }
      for (const o of gotaVivas()) { if (o === g || !gotaPeleable(o) || o.hitBy === g.id || o.y > 60) continue;
        if (Math.abs(o.x - g.x) < gotaW(o) + 18 && Math.abs(o.z - g.z) < 26) { o.hitBy = g.id; g.tumba++; impacto(o.x, 30, o.z, 2); gotaRecibe(o, { dmg: 30, kb: 300, pw: 2, fly: true }, Math.sign(g.vx), R); } }
      const fin = g.x < ZN().x0 - 40 || g.x > ZN().x1 + 40 || Math.abs(g.x - g.x0) > 760;
      if (fin) { if (g.tumba >= 3) { fxOno('¡STRIKE!', g.x - Math.sign(g.vx) * 120, 90, g.z, '#ffd84a', 1.2); puntos(1000, g); sfxStrike(); } else if (g.tumba === 2) fxOno('¡DOBLE!', g.x - Math.sign(g.vx) * 120, 80, g.z, '#ffd84a');
        gotaMuere(g, g.st === 'kicked' ? 'shatter' : 'burst', Math.sign(g.vx)); }
      return; }
    case 'air': g.vy -= GOTA.GRAV * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= Math.pow(.4, dt);
      if (g.launched && g.vy < 0 && g.hp <= 0) { gotaMuere(g, 'burst', g.face); return; }
      if (g.y <= 0) { g.y = 0; if (g.hp <= 0) { gotaMuere(g, 'burst', -g.face); return; } gotaSet(g, 'down', { vx: g.vx * .3 }); sfxPloc(.35); }
      g.x = clamp(g.x, ZN().x0, ZN().x1); return;
    case 'down': g.vx *= Math.pow(.01, dt); g.x += g.vx * dt; if (g.stT > .7) gotaSet(g, 'idle', { cool: .4 + G.rng() }); return;
    case 'stun': g.vx *= Math.pow(.003, dt); g.x += g.vx * dt; g.x = clamp(g.x, ZN().x0, ZN().x1); if (g.stT > .32) gotaSet(g, 'idle', { cool: Math.max(g.cool, .35) }); return;
    case 'warn': if (g.stT > (tipo === 'g' ? .62 : g.v === 'chorro' ? .5 : .42)) {
        if (g.v === 'chorro') { gotaSet(g, 'dispara', { dir: toR }); chorroDispara(g, toR); return; }
        if (tipo === 'g') gotaSet(g, 'slam', { sx0: g.x, sz0: g.z, gx: R.x, gz: R.z });
        else if (g.v === 'granizo') gotaSet(g, 'lunge', { sx0: g.x, sz0: g.z, gx: R.x + toR * 150, gz: R.z, hitR: false, dir: toR, dur: .36 });
        else gotaSet(g, 'lunge', { sx0: g.x, sz0: g.z, gx: R.x + toR * 55, gz: R.z, hitR: false, dir: toR, dur: .2 });
        sfxEmbiste(g.v === 'granizo' ? 's' : tipo); } return;
    case 'dispara': if (g.stT > .3) gotaSet(g, 'recover', { cool: (1.4 + G.rng() * 1.2) / DIF.k }); return;
    case 'lunge': { const u = clamp(g.stT / g.dur); g.x = lerp(g.sx0, g.gx, sm(u)); g.z = lerp(g.sz0, g.gz, u); g.y = g.v === 'granizo' ? 0 : 26 * Math.sin(u * PI);
      g.x = clamp(g.x, ZN().x0, ZN().x1);
      if (!g.hitR && R.alive && Math.abs(R.x - g.x) < gotaW(g) + 14 && Math.abs(R.z - g.z) < 20 && R.y < 34) { if (ramRecibe(R, Math.round((tipo === 's' ? 5 : 9) * V.dmg), g.dir)) { g.hitR = true; impacto(R.x, 30, R.z, 1, true); fxOno(g.v === 'granizo' ? '¡TOC!' : '¡CHOF!', R.x, 60, R.z, '#bfe8ff'); } }
      /* dos que embisten a la vez desde lados contrarios y se cruzan: se funden en un Gotón (de su misma agua) */
      if (tipo === 'n' && g.v !== 'becario') for (const o of gotaVivas()) { if (o === g || o.st !== 'lunge' || gotaTipo(o) !== 'n' || o.dir === g.dir || o.v !== g.v) continue;
        if (Math.abs(o.x - g.x) < 30 && Math.abs(o.z - g.z) < 24) { gotaFunde(g, o, R); return; } }
      if (u >= 1) gotaSet(g, 'recover', { cool: (.7 + G.rng() * 1.1) / DIF.k });
      return; }
    case 'slam': { const u = clamp(g.stT / .62); g.x = lerp(g.sx0, g.gx, u); g.z = lerp(g.sz0, g.gz, u); g.y = 170 * Math.sin(u * PI);
      if (u >= 1) { g.y = 0; fxOnda(g.x, g.z); fxOno('¡BRUM!', g.x, 90, g.z, '#ffffff'); sacude(10); sfxBrum(); gotaSet(g, 'recover', { cool: (2 + G.rng() * 1.2) / DIF.k }); if (g.v === 'barro') fxCharco(g.x, g.z, 1.6, true); }
      return; }
    case 'recover': g.cool -= dt; if (g.stT > .45) gotaSet(g, 'idle'); break;
  }
  /* idle: a su sitio a un lado de Ramiro, sin amontonarse; si toca, ataca */
  g.cool -= dt * DIF.k;
  if (Math.abs(R.x - g.x) > 30) g.face = toR;
  if (G.rng() < dt * .25) g.dz = (G.rng() - .5) * (g.v === 'chorro' ? 16 : 90);
  /* su lado es donde está (no cruza por delante de Ramiro); si él se le acerca, no recula: se queda y pelea (el chorro sí recula: dispara de lejos) */
  const dxr = g.x - R.x; if (Math.abs(dxr) > 50) g.side = Math.sign(dxr);
  const cerca = g.v !== 'chorro' && Math.abs(dxr) < g.dist && Math.sign(dxr) === g.side;
  const tx = clamp(cerca ? (Math.abs(dxr) < 30 + gotaW(g) ? R.x + g.side * (32 + gotaW(g)) : g.x) : R.x + g.side * g.dist, ZN().x0, ZN().x1), tz = clamp(R.z + g.dz, ZN().z0, ZN().z1), ex = tx - g.x, ez = tz - g.z, d = Math.hypot(ex, ez * 1.6);
  let mx = 0, mz = 0; if (d > 12) { mx = ex / d; mz = ez / d * .8; }
  for (const o of gotaVivas()) { if (o === g || o.st === 'dead' || o.v === 'nube') continue; const ox = g.x - o.x, oz = (g.z - o.z) * 1.8, od = Math.hypot(ox, oz), min = (gotaW(g) + gotaW(o)) * 1.4; if (od < min && od > .01) { mx += ox / od * (1 - od / min) * 1.6; mz += oz / od * (1 - od / min) * .9; } }
  const sp = GOTA.SPEED * slow * (R.alive ? 1 : .4);
  g.x = clamp(g.x + mx * sp * dt, ZN().x0, ZN().x1); g.z = clamp(g.z + mz * sp * .7 * dt, ZN().z0, ZN().z1); g.walk = Math.hypot(mx, mz) > .2;
  const ataca = gotaVivas().filter(gotaAtaca).length;
  const alcance = g.v === 'chorro' ? Math.abs(R.x - g.x) < 560 && Math.abs(R.z - g.z) < 30 : Math.abs(R.x - g.x) < (tipo === 'g' ? 260 : g.v === 'granizo' ? 300 : 175) && Math.abs(R.z - g.z) < (tipo === 'g' ? 80 : 34);
  if (g.cool <= 0 && ataca < DIF.atk && R.alive && R.st !== 'down' && R.st !== 'getup' && alcance && !DEBUG.calma) gotaSet(g, 'warn', { face: toR });
}
function gotaFunde(a, b, R) {
  const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2; gotaSet(a, 'dead'); gotaSet(b, 'dead');
  const n = gotaNew(x, z, GK.n, { v: a.v }); gotaSet(n, 'born', { cool: 1.5 });
  fxOno('¡SPLASH!', x, 80, z, '#ffffff'); fxSalpica(x, 30, z, 1.6, false, a.v === 'barro'); sacude(8); sfxPloc(2);
  if (R.alive && Math.abs(R.x - x) < 70 && Math.abs(R.z - z) < 30 && R.y < 60) ramRecibe(R, 12, Math.sign(R.x - x) || 1, { down: true });
  fxNota(a.v === 'barro' ? '¡SE FUNDEN EN UN GOTÓN DE BARRO!' : '¡SE FUNDEN EN UN GOTÓN!', 1.4);
}
/* ---------- el nubarrón: flota a la altura de un salto, se pone encima de Ramiro y le llueve ----------
   idle (le sigue) → warn (se oscurece) → llueve (1,3 s: si Ramiro está debajo, le moja una vez) → recover.
   Un golpe lo baja (baja): se queda a ras de suelo 1,6 s, donde cualquier golpe le llega, y vuelve a subir. */
const NUBE = { ALTO: 118, BAJO: 26 };
function nubeUpdate(g, dt, R, toR) {
  const alto = g.st === 'baja' ? NUBE.BAJO : NUBE.ALTO + Math.sin(G.t * 2 + g.ph) * 6;
  g.y += (alto - g.y) * (1 - Math.exp(-dt * (g.st === 'baja' ? 9 : 2.5)));
  if (g.st === 'baja') { g.vx *= Math.pow(.02, dt); g.x = clamp(g.x + g.vx * dt, ZN().x0, ZN().x1); if (g.stT > 1.6) gotaSet(g, 'recover', { cool: 1 }); return; }
  if (g.st === 'warn') { if (g.stT > .7) { gotaSet(g, 'llueve', { hitR: false }); sfxLluvia(); } }
  else if (g.st === 'llueve') {
    if (!g.hitR && R.alive && Math.abs(R.x - g.x) < gotaW(g) + 10 && Math.abs(R.z - g.z) < 30 && R.y < 60 && ramRecibe(R, Math.round(8 * GVAR.nube.dmg), toR)) { g.hitR = true; fxOno('¡CHOF!', R.x, 60, R.z, '#bfe8ff'); }
    if (g.stT > 1.3) gotaSet(g, 'recover', { cool: (1.8 + G.rng() * 1.4) / DIF.k });
  }
  else if (g.st === 'recover') { g.cool -= dt; if (g.stT > .5) gotaSet(g, 'idle'); }
  /* se acerca hasta quedar encima (sin apelotonarse con otra nube) y, si toca, avisa */
  const sp = (g.st === 'llueve' ? 40 : 110) * (R.alive ? 1 : .3), ex = R.x - g.x, ez = R.z + 4 - g.z;
  g.x = clamp(g.x + clamp(ex, -1, 1) * Math.min(Math.abs(ex), sp * dt), ZN().x0, ZN().x1); g.z = clamp(g.z + clamp(ez, -1, 1) * Math.min(Math.abs(ez), sp * .6 * dt), ZN().z0, ZN().z1);
  for (const o of gotaVivas()) if (o !== g && o.v === 'nube' && Math.abs(o.x - g.x) < 70) g.x += Math.sign(g.x - o.x || 1) * 60 * dt;
  if (Math.abs(ex) > 20) g.face = toR;
  if (g.st === 'idle') { g.cool -= dt * DIF.k; const ataca = gotaVivas().filter(gotaAtaca).length;
    if (g.cool <= 0 && ataca < DIF.atk && R.alive && R.st !== 'down' && Math.abs(ex) < 60 && Math.abs(ez) < 40 && !DEBUG.calma) gotaSet(g, 'warn'); }
}
/* ---------- las bolas de agua del chorro ---------- */
function chorroDispara(g, dir) { G.proj = G.proj || []; G.proj.push({ x: g.x + dir * 24 * g.k, y: 32 * g.k, z: g.z, vx: dir * 430, t0: G.t, de: g.id }); sfxChorro(); fxSalpica(g.x + dir * 20, 36, g.z, .4); }
function proyectilesTick(dt) {
  const R = G.R, P = G.proj || []; if (!P.length) return;
  for (const b of P) { if (b.t0 > G.t) continue; b.x += b.vx * dt; b.z += (b.vz || 0) * dt;
    if (b.tipo === 'pelota') { b.y = 18 + Math.abs(Math.sin((G.t - b.t0) * 6)) * 46;
      /* la pelota devuelta va derecha a Olga y la marea */
      if (b.devuelta) { const J = G.jefe; if (J && J.st !== 'dead' && J.st !== 'muere') { const dx = J.x - b.x, dz = J.z - b.z, d = Math.hypot(dx, dz) || 1; b.vx = dx / d * 620; b.vz = dz / d * 620; if (d < 50) { b.fin = true; if (J.j === 'olga') JEFES.olga.pelotazo(J); } } else b.fin = true; continue; } }
    /* devolverla de un golpe: cualquier golpe que la pille en su ventana */
    if (!b.devuelta && ramPega(R) && Math.abs(b.z - R.z) < 26 && b.y > R.y + R.atk.ry[0] - 10 && b.y < R.y + R.atk.ry[1] + 10) { const rel = (b.x - R.x) * R.face;
      if (rel > -24 && rel < R.atk.rx[1] + 24) { b.devuelta = true; b.vx = R.face * 620; b.vz = 0; b.t0 = G.t; fxOno('¡PLAF!', b.x, b.y + 30, b.z, '#9fe3ff'); impacto(b.x, b.y, b.z, 1); sfxGolpe(1); puntos(50); continue; } }
    if (b.devuelta) { for (const o of gotaVivas()) if (gotaPeleable(o) && o.y < 60 && Math.abs(o.x - b.x) < gotaW(o) + 10 && Math.abs(o.z - b.z) < 26) { b.fin = true; impacto(o.x, 30, o.z, 2); gotaRecibe(o, { dmg: 12, kb: 240, pw: 2, fly: true }, Math.sign(b.vx), R); fxSalpica(b.x, b.y, b.z, .7); break; } }
    else if (R.alive && Math.abs(b.x - R.x) < (b.tipo === 'pelota' ? 28 : 22) && Math.abs(b.z - R.z) < 20 && R.y < (b.tipo === 'pelota' ? 60 : 46)) { if (ramRecibe(R, b.tipo === 'pelota' ? 7 : Math.round(9 * GVAR.chorro.dmg), Math.sign(b.vx) || 1)) fxOno(b.tipo === 'pelota' ? '¡BOING!' : '¡CHOF!', R.x, 60, R.z, '#bfe8ff'); b.fin = true; if (b.tipo !== 'pelota') fxSalpica(b.x, b.y, b.z, .6); }
    if (G.t - b.t0 > (b.vida || 1.5) || b.z < ZN().z0 - 80 || b.z > ZN().z1 + 80 || b.x < ZN().x0 - 60 || b.x > ZN().x1 + 60) { b.fin = true; fxSalpica(b.x, Math.max(4, b.y - 20), b.z, .4); }
  }
  G.proj = P.filter(b => !b.fin);
}
function proyectilesActores() { return (G.proj || []).filter(b => b.t0 <= G.t).map(b => ({ z: b.z, draw: () => {
  const s = Math.max(2, cellAt(b.z)), p = devAt(b.x, b.y, b.z), d = Math.sign(b.vx); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (b.tipo === 'pelota') { sombraPx(b.x, b.z, b.y, 8); const r = 6 * s; ctx.translate(p[0], p[1]); ctx.rotate(G.t * 8 * d); ctx.fillStyle = '#1e1a1e'; ctx.fillRect(-r - s, -r - s, 2 * r + 2 * s, 2 * r + 2 * s);
    ['#f4f2ee', '#e23c3c', '#f4f2ee', '#3c7ce2'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-r + i * r / 2, -r, r / 2, 2 * r); }); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-r + s, -r + s, 2 * s, 2 * s); ctx.restore(); T0(); return; }
  for (let i = 1; i <= 3; i++) { const q = devAt(b.x - d * i * 14, b.y, b.z); ctx.fillStyle = `rgba(150,206,244,${.5 - i * .13})`; ctx.fillRect(Math.round(q[0] - s * (2 - i * .4)), Math.round(q[1] - s * (2 - i * .4)), Math.round(s * (4 - i * .8)), Math.round(s * (4 - i * .8))); }
  ctx.fillStyle = '#1a2a40'; ctx.fillRect(Math.round(p[0] - 3 * s), Math.round(p[1] - 3 * s), 6 * s, 6 * s); ctx.fillStyle = b.devuelta ? 'rgb(255,236,150)' : 'rgb(120,190,236)'; ctx.fillRect(Math.round(p[0] - 2 * s), Math.round(p[1] - 2 * s), 4 * s, 4 * s);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(p[0] - 2 * s), Math.round(p[1] - 2 * s), s, s); ctx.restore(); T0(); } })); }
/* ---------- dibujo ---------- */
function gotaActor(g) {
  if (g.st === 'dead') return null;
  if (g.v === 'jefe') return JEFES[g.j].actor(g);
  if (g.v === 'nube') return nubeActor(g);
  if (g.st === 'puddle') return { z: g.z, draw: () => charcoQueMira(g) };
  const t = G.t, tipo = gotaTipo(g), f = { angry: true, ph: Math.floor(t * 6 + g.ph) % 2 };
  const o = { k: g.k, foot: 9, flip: g.face > 0, rot: 0, sx: 1, sy: 1, a: 1, white: G.t - g.flash < .08 ? .7 * (1 - (G.t - g.flash) / .08) : 0 };
  let hielo = g.v === 'granizo', aviso = false;
  switch (g.st) {
    case 'fall': o.sy = 1.25; o.sx = .85; break;
    case 'land': { const u = g.stT / .28; o.sy = 1 - .35 * Math.sin(u * PI); o.sx = 1 + .3 * Math.sin(u * PI); break; }
    case 'rise': f.wide = true; o.sy = .15 + .85 * sm(g.stT / .45); o.sx = 1.6 - .6 * sm(g.stT / .45); break;
    case 'born': f.wide = true; break;
    case 'grabbed': f.hit = true; f.wide = true; o.sx = 1 + .08 * Math.sin(t * 17); break;
    case 'frozen': case 'kicked': hielo = true; if (g.st === 'kicked') o.rot = (g.x - g.x0) * .02; break;
    case 'evap': f.hit = true; o.a = 1 - g.stT / .5; o.sy = 1 + g.stT; break;
    case 'thrown': f.hit = true; o.rot = (g.x - g.x0) * .02; break;
    case 'air': f.hit = true; o.rot = g.launched ? g.face * g.stT * 7 : -g.face * .5; o.sx = 1.15; o.sy = .9; break;
    case 'down': f.hit = g.stT < .3; o.sy = .7 + .3 * clamp(g.stT / .7); o.sx = 1.3 - .3 * clamp(g.stT / .7); break;
    case 'mareo': f.hit = true; o.rot = Math.sin(t * 7 + g.ph) * .25; break;
    case 'stun': f.hit = true; { const u = g.stT / .32; o.sx = 1 + .3 * Math.sin(u * PI); o.sy = 1 - .3 * Math.sin(u * PI); } break;
    case 'warn': aviso = true; f.wide = true; o.sx = 1.15; o.sy = .76; break;
    case 'dispara': f.talk = true; o.sx = .85; o.sy = 1.2; break;
    case 'lunge': f.talk = true; if (g.v === 'granizo') o.rot = (g.x - g.sx0) * .05; else { o.sx = 1.45; o.sy = .82; } break;
    case 'slam': f.talk = true; o.sy = g.vy < 0 ? .9 : 1.1; break;
    case 'recover': f.talk = true; break;
    default: if (g.walk) { o.sy = 1 + .06 * Math.sin(t * 14 + g.ph); o.sx = 1 - .04 * Math.sin(t * 14 + g.ph); }
  }
  if (g.v === 'granizo' && g.walk && g.st === 'idle') o.rot = Math.sin(t * 9 + g.ph) * .25;
  const c = gotaCanvas(f, hielo, g.v), y = g.y + (g.st === 'idle' || g.st === 'recover' ? Math.abs(Math.sin(t * 5 + g.ph)) * 5 : 0);
  if (g.v === 'becario') return { z: g.z, draw: () => { pxShadow('becario', g.x, g.z, g.y);
    pxDraw('becario', { wide: f.wide || f.hit, angry: aviso || g.st === 'lunge', blink: (t * .4 + g.ph) % 1 < .05 }, g.x, y, g.z, { flip: g.face > 0, rot: o.rot, a: o.a, k: g.k * 1.15 });
    if (g.st === 'mareo') estrellasMareo(g.x, y + 60, g.z); if (aviso) avisoPx(g.x, y + 74, g.z); if (g.st === 'lunge') lineasVel(g.x - Math.sign(g.vx || 1) * 20, y + 24, g.z, Math.sign(g.vx || 1), .8); } };
  return { z: g.z, draw: () => { sombraPx(g.x, g.z, g.y, 14, g.k); spritePose(c, g.x, y, g.z, o);
      if (g.v === 'chorro') chorroSurtidor(g, y);
      if (g.st === 'mareo') estrellasMareo(g.x, y + 34 * g.k, g.z);
      if (aviso) avisoPx(g.x, y + gotaH(g) * .9 + 14, g.z);
      if (g.st === 'lunge' || g.st === 'thrown' || g.st === 'kicked') lineasVel(g.x - Math.sign(g.vx || g.gx - g.sx0) * 20, y + 20 * g.k, g.z, Math.sign(g.vx || g.gx - g.sx0), .8);
      if (DEBUG.cajas) cajaDebug(g.x - gotaW(g), g.x + gotaW(g), g.y, g.y + gotaH(g), g.z, 'rgba(80,180,255,.8)'); },
    refl: tt => reflejoSpr(c, g.x, y, g.z, o, tt) };
}
/* el chorro lleva un surtidor en la coronilla: un hilo de agua que sube y cae (más alto cuando va a disparar) */
function chorroSurtidor(g, y) { const h = (g.st === 'warn' ? 40 + g.stT * 60 : 18) * g.k, s = Math.max(2, cellAt(g.z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { const u = (G.t * 2.2 + i / 6) % 1, q = devAt(g.x + Math.sin(i * 2.1) * 10 * u * g.k, y + gotaH(g) - 4 + h * Math.sin(u * PI), g.z); ctx.fillStyle = i % 2 ? 'rgba(214,240,255,.9)' : 'rgba(120,200,230,.9)'; ctx.fillRect(Math.round(q[0] - s), Math.round(q[1] - s), 2 * s, 2 * s); }
  ctx.restore(); T0(); }
/* el charco que mira: un charco con dos ojos que siguen a Ramiro */
function charcoQueMira(g) {
  const pts = []; for (let i = 0; i < 18; i++) { const an = i / 18 * TAU, w = 1 + .15 * Math.sin(an * 3 + g.ph); pts.push(PJ(g.x + Math.cos(an) * 40 * w, 0, g.z + Math.sin(an) * 13 * w)); }
  ctx.fillStyle = 'rgba(100,160,206,.75)'; ctx.fill(pPolys([pts])); ctx.strokeStyle = 'rgba(230,244,255,.8)'; ctx.lineWidth = 1.5; ctx.stroke(pPolys([pts]));
  if ((G.t + g.ph) % 3.2 < .14) return;   // parpadea
  const s = Math.max(2, cellAt(g.z)), mira = clamp((G.R.x - g.x) / 200, -1, 1); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const dx of [-9, 9]) { const q = devAt(g.x + dx, 1, g.z - 2); ctx.fillStyle = '#f4faff'; ctx.fillRect(Math.round(q[0] - 2 * s), Math.round(q[1] - 2 * s), 4 * s, 3 * s); ctx.fillStyle = '#14203a'; ctx.fillRect(Math.round(q[0] - s + mira * s), Math.round(q[1] - s), 2 * s, 2 * s); }
  ctx.restore(); T0();
}
/* el nubarrón: su propio dibujo (sprite de nube con cara), la lluvia que suelta y su sombra */
function nubeActor(g) {
  const t = G.t, osc = g.st === 'warn' || g.st === 'llueve', f = { angry: true, hit: g.st === 'baja' || G.t - g.flash < .15, wide: g.st === 'warn', talk: g.st === 'llueve', ph: Math.floor(t * 4 + g.ph) % 2, osc };
  const c = nubeCanvas(f), o = { k: g.k, foot: 15, flip: g.face > 0, sx: 1 + .04 * Math.sin(t * 3 + g.ph), sy: 1 - .04 * Math.sin(t * 3 + g.ph), white: G.t - g.flash < .08 ? .7 : 0, rot: g.st === 'baja' ? Math.sin(t * 20) * .06 : 0 };
  return { z: g.z, draw: () => { sombraPx(g.x, g.z, Math.min(g.y, 100), 22, g.k);
    if (g.st === 'llueve') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(170,210,240,.8)'; ctx.lineWidth = Math.max(1, cellAt(g.z) * .8);
      for (let i = 0; i < 14; i++) { const xx = g.x - gotaW(g) + hsh(i, 3) * gotaW(g) * 2, u = (t * 3.2 + hsh(i, 5)) % 1, y0 = g.y * (1 - u), a = devAt(xx, y0, g.z), b = devAt(xx - 3, Math.max(0, y0 - 18), g.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.restore(); T0(); }
    spritePose(c, g.x, g.y, g.z, o);
    if (g.st === 'warn') avisoPx(g.x, g.y + gotaH(g) + 14, g.z);
    if (DEBUG.cajas) cajaDebug(g.x - gotaW(g), g.x + gotaW(g), g.y, g.y + gotaH(g), g.z, 'rgba(80,180,255,.8)'); } };
}
