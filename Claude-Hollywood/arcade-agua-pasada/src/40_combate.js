/* =====================================================================
   AGUA PASADA · EL ARCADE · EL COMBATE
   Cada golpe que entra: congela la acción un instante (hit-stop), sacude la cámara, deja su onomatopeya,
   su destello y su salpicadura, suma al combo, a los puntos y al medidor de A.L.M.A.
   Las ayudas de A.L.M.A. (las herramientas del mal usadas para el bien):
     · el Profesor Témpano (media barra): entra por la izquierda y congela las gotas que tiene delante; los cubitos se patean;
     · el Barón Secamanos (la barra entera): cruza la sala soplando aire caliente y evapora todo lo que pilla.
   Las oleadas caen del techo del invernadero como goteras. Si Ramiro cae: "CONTINUE?" y Don Tarifa paga la moneda.
   ===================================================================== */
const G = { t: 0, rt: 0, rng: mulberry32(7), ents: [], fx: [], R: null, hs: 0, shake: 0, camK: 0, camX: 0, score: 0, hi: 0, combo: { n: 0, t: -9, max: 0 }, meter: 0,
  wave: -1, waveT: 0, spawnQ: [], phase: 'title', phaseT: 0, banner: null, nota: null, ayudas: [], deadT: -9, contT: 0, coinT: -9, creditos: 0, slow: 1, slowT: -9, meterNo: -9 };
const DIF = { k: 1, atk: 2 };
const DEBUG = { cajas: false, god: false, calma: false, auto: true, lento: false };
const OPC = { coat: 'alma' };
/* ---------- golpes de Ramiro a las gotas ---------- */
function combateTick(dt) {
  const R = G.R;
  if (ramPega(R)) for (const g of gotaVivas()) {
    if ((!gotaPeleable(g) && g.st !== 'frozen') || R.hitIds.has(g.id)) continue;
    const a = R.atk, rel = (g.x - R.x) * R.face, w = gotaW(g);
    const okx = a.name === 'spin' ? Math.abs(g.x - R.x) < a.rx[1] + w : rel > a.rx[0] - w && rel < a.rx[1] + w;
    const okz = Math.abs(g.z - R.z) < 24 + 6 * g.k, oky = g.y < R.y + a.ry[1] && g.y + gotaH(g) > R.y + a.ry[0];
    if (okx && okz && oky) { R.hitIds.add(g.id); golpe(R, g, a, a.name === 'spin' ? Math.sign(g.x - R.x) || R.face : a.behind ? -R.face : R.face); }
  }
  /* la onda del pisotón del Gotón corre por el suelo: hay que saltarla */
  for (const f of G.fx) { if (f.ty !== 'onda' || f.hitR) continue; const a = G.t - f.t0, r = a * 430; if (a > .9) continue;
    const d = Math.hypot(R.x - f.x, (R.z - f.z) * 2.4); if (R.y < 14 && Math.abs(d - r) < 28 && R.alive) { if (ramRecibe(R, 13, Math.sign(R.x - f.x) || 1, { down: true })) { f.hitR = true; fxOno('¡CHOF!', R.x, 60, R.z, '#bfe8ff'); } } }
  if (G.t - G.combo.t > 1.4) G.combo.n = 0;
}
function golpe(R, g, a, dir) {
  const helada = g.st === 'frozen'; G.lastHit = { g, t: G.t };
  G.hs = a.pw >= 2 ? 6 : 3; sacude(a.pw * 3.5); G.camK = Math.max(G.camK, .018 * a.pw);
  impacto(g.x, g.y + gotaH(g) * .55, g.z, a.pw);
  if (!helada) fxOno(a.ono, g.x, g.y + gotaH(g) + 8, g.z, a.pw >= 2 ? '#ffd84a' : '#ffffff');
  G.combo.n = G.t - G.combo.t < 1.4 ? G.combo.n + 1 : 1; G.combo.t = G.t; G.combo.max = Math.max(G.combo.max, G.combo.n);
  G.meter = Math.min(100, G.meter + 4); puntos(50 * a.pw);
  if (a.cost && !R.spinPaid) { R.hp = Math.max(1, R.hp - a.cost); R.spinPaid = true; }
  sfxGolpe(a.pw);
  gotaRecibe(g, a, dir, R);
}
function puntos(p, g) { G.score += p * (1 + Math.min(4, Math.floor(G.combo.n / 4)) * .25); G.score = Math.round(G.score / 10) * 10; if (g && g.st === 'dead') G.meter = Math.min(100, G.meter + 5); }
function sacude(a) { G.shake = Math.max(G.shake, a); }
/* ---------- efectos (cada uno es función de su edad: G.t − t0) ---------- */
function fxPush(o) { G.fx.push({ t0: G.t, ...o }); }
const fxOno = (s, x, y, z, col = '#ffffff', dur = .75) => fxPush({ ty: 'ono', s, x, y, z, col, dur });
const impacto = (x, y, z, pw, rojo) => fxPush({ ty: 'chispa', x, y, z, pw, rojo, dur: .3 });
const fxSalpica = (x, y, z, k = 1, vapor = false) => fxPush({ ty: 'salpica', x, y, z, k, vapor, dur: vapor ? 1.1 : .8, sd: G.rng() * 99 });
const fxCharco = (x, z, k) => fxPush({ ty: 'charco', x, z, k, dur: 5, sd: G.rng() * 99 });
const fxHielo = (x, y, z) => fxPush({ ty: 'hielo', x, y, z, dur: .9, sd: G.rng() * 99 });
const fxOnda = (x, z) => fxPush({ ty: 'onda', x, z, dur: .9 });
const fxNota = (s, dur = 1.6) => { G.nota = { s, t0: G.t, dur }; };
function fxTick() { G.fx = G.fx.filter(f => G.t - f.t0 < f.dur); }
function pasoCharco(x, z) { if (inPuddle(x, z)) { STEPS.push([salaT(G.t), x, z]); if (STEPS.length > 40) STEPS.shift(); sfxChapoteo(); } }
/* las salpicaduras, chispas, cubitos y ondas: en unidades de escena, con la cámara del juego */
function fxDibuja() {
  for (const f of G.fx) { const a = G.t - f.t0;
    if (f.ty === 'chispa') { const p = PJ(f.x, -f.y, f.z), s = PS(f.z), r = (26 + a * 260) * s * (.8 + .25 * f.pw), al = 1 - a / f.dur; ctx.save(); ctx.lineCap = 'round';
      ctx.strokeStyle = f.rojo ? `rgba(255,120,110,${al})` : `rgba(255,252,226,${al})`; ctx.lineWidth = Math.max(1, (f.pw >= 2 ? 5 : 3) * s);
      for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + f.t0 * 3; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r * .35, p[1] + Math.sin(an) * r * .35); ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); ctx.stroke(); }
      if (a < .06) { ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - a / .06)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r * .5, 0, TAU); ctx.fill(); } ctx.restore(); }
    else if (f.ty === 'salpica') { const s = PS(f.z), n = Math.round(10 + 6 * f.k), al = 1 - a / f.dur;
      for (let i = 0; i < n; i++) { const an = -PI * (.05 + .9 * hsh(i, f.sd)), v = (80 + hsh(i, f.sd + 1) * 140) * f.k, px = f.x + Math.cos(an) * v * a * 1.6 * (i % 2 ? 1 : -1),
          py = f.y - Math.sin(an) * v * a * 2.2 + (f.vapor ? -60 * a : 600 * a * a), q = PJ(px, -Math.max(0, py), f.z + (hsh(i, f.sd + 2) - .5) * 30);
        if (f.vapor) { const r = (10 + a * 50) * s * f.k; ctx.fillStyle = `rgba(236,236,242,${.45 * al})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); }
        else { const r = Math.max(1.5, (3 + hsh(i, 5) * 4) * s * f.k); ctx.fillStyle = `rgba(150,206,244,${al})`; ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); ctx.fillStyle = `rgba(255,255,255,${al * .8})`; ctx.fillRect(q[0] - r, q[1] - r, r, r); } } }
    else if (f.ty === 'hielo') { const s = PS(f.z), al = 1 - a / f.dur;
      for (let i = 0; i < 14; i++) { const an = -PI * hsh(i, f.sd), v = 120 + hsh(i, f.sd + 1) * 200, q = PJ(f.x + Math.cos(an) * v * a, -Math.max(0, f.y - Math.sin(an) * v * a + 700 * a * a), f.z), r = (4 + hsh(i, 3) * 6) * s;
        ctx.fillStyle = `rgba(214,240,255,${al})`; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(a * 9 + i); ctx.fillRect(-r, -r * .6, r * 2, r * 1.2); ctx.restore(); } }
  }
}
/* lo que va pegado al suelo: charcos que dejan las gotas al reventar y la onda del pisotón */
function fxSuelo() {
  for (const f of G.fx) { const a = G.t - f.t0;
    if (f.ty === 'charco') { const al = .5 * (1 - sm(a / f.dur)), rx = 46 * f.k * (1 + .2 * sm(a / .3)), rz = 14 * f.k * (1 + .2 * sm(a / .3)), pts = [];
      for (let i = 0; i < 20; i++) { const an = i / 20 * TAU, w = 1 + .18 * Math.sin(an * 3 + f.sd); pts.push(PJ(f.x + Math.cos(an) * rx * w, 0, f.z + Math.sin(an) * rz * w)); }
      ctx.fillStyle = `rgba(110,160,200,${al})`; ctx.fill(pPolys([pts])); ctx.strokeStyle = `rgba(230,244,255,${al})`; ctx.lineWidth = 1.5; ctx.stroke(pPolys([pts])); }
    else if (f.ty === 'onda') { const r = a * 430, al = 1 - a / f.dur, pts = []; for (let i = 0; i <= 40; i++) { const an = i / 40 * TAU; pts.push(PJ(f.x + Math.cos(an) * r, -2, f.z + Math.sin(an) * r / 2.4)); }
      ctx.save(); ctx.strokeStyle = `rgba(160,214,250,${al})`; ctx.lineWidth = Math.max(2, 14 * PS(f.z) * al); ctx.stroke(pLine(pts)); ctx.strokeStyle = `rgba(255,255,255,${al})`; ctx.lineWidth = Math.max(1, 4 * PS(f.z)); ctx.stroke(pLine(pts)); ctx.restore(); }
  }
}
/* las onomatopeyas, en píxeles de dispositivo: saltan, crecen y se van */
function fxTextos() {
  const puestos = [];
  for (const f of G.fx) { if (f.ty !== 'ono') continue; const a = G.t - f.t0, p = devAt(f.x, f.y, f.z), k = 1 + .5 * Math.exp(-a * 10), px = Math.max(2, Math.round(H / 120 * k)), w = f.s.length * 6 * px, h = 12 * px;
    /* dentro del cuadro y sin pisar a otra: si choca, sube */
    let xx = Math.round(clamp(p[0] - w / 2, 8, W - w - 8)), yy = Math.round(p[1] - 11 * px - a * 40 * H / 1000);
    for (let i = 0; i < 6; i++) { const c = puestos.find(q => xx < q[0] + q[2] && xx + w > q[0] && yy < q[1] + q[3] && yy + h > q[1]); if (!c) break; yy = c[1] - h - px; }
    puestos.push([xx, yy, w, h]);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((f.dur - a) / .2);
    pxText(ctx, f.s, xx + px, yy + px, px, '#000'); pxText(ctx, f.s, xx, yy, px, f.col, { shake: Math.floor(G.t * 18) }); ctx.restore(); }
}
function lineasVel(x, y, z, dir, k = 1) { if (k <= .02) return; const s = PS(z); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const yy = y - 18 + i * 9, l = (50 + hsh(i, Math.floor(G.t * 20)) * 60) * k, a = PJ(x - dir * 10, -yy, z), b = PJ(x - dir * (10 + l), -yy, z);
    ctx.strokeStyle = `rgba(255,255,255,${.75 * k})`; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); } ctx.restore(); }
function remolino(x, y, z, k) { if (k <= .02) return; const s = PS(z), c = PJ(x, -(y + 28), z); ctx.save(); ctx.lineCap = 'round';
  for (let j = 0; j < 3; j++) { const a0 = G.t * 22 + j * 2.1; ctx.strokeStyle = j % 2 ? `rgba(196,92,70,${.7 * k})` : `rgba(255,255,255,${.75 * k})`; ctx.lineWidth = Math.max(1, (9 - j * 3) * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (88 + j * 14) * s, (26 + j * 5) * s, 0, a0, a0 + 2.2); ctx.stroke(); } ctx.restore(); }
function avisoPx(x, y, z) { if (Math.floor(G.t * 10) % 2) return; const p = devAt(x, y, z), px = Math.max(2, Math.round(H / 130)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  pxText(ctx, '!', p[0] - 3 * px + px, p[1] - 11 * px + px, px * 1.3, '#000'); pxText(ctx, '!', p[0] - 3 * px, p[1] - 11 * px, px * 1.3, '#ff4a3a'); ctx.restore(); T0(); }
function cajaDebug(x0, x1, y0, y1, z, col) { const a = PJ(x0, -y1, z), b = PJ(x1, -y0, z); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2 / U; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
function ramCajas(R) { if (!DEBUG.cajas) return; cajaDebug(R.x - RAM.W, R.x + RAM.W, R.y, R.y + RAM.H, R.z, 'rgba(120,255,140,.9)');
  if (ramPega(R)) { const a = R.atk; if (a.name === 'spin') cajaDebug(R.x - a.rx[1], R.x + a.rx[1], R.y + a.ry[0], R.y + a.ry[1], R.z, 'rgba(255,80,80,.9)');
    else { const xa = R.x + R.face * a.rx[0], xb = R.x + R.face * a.rx[1]; cajaDebug(Math.min(xa, xb), Math.max(xa, xb), R.y + a.ry[0], R.y + a.ry[1], R.z, 'rgba(255,80,80,.9)'); } } }
/* ---------- oleadas: caen del techo como goteras ---------- */
const OLEADAS = [{ n: 3 }, { n: 5 }, { n: 4, gotones: 1 }, { n: 7 }, { n: 5, gotones: 2 }];
function oleadaEmpieza(i) {
  G.wave = i; G.waveT = G.t; const W_ = OLEADAS[i % OLEADAS.length], vuelta = Math.floor(i / OLEADAS.length);
  /* la dificultad sube con cada oleada: atacan antes y, desde la tercera, tres a la vez */
  DIF.k = Math.min(1.9, 1 + i * .07); DIF.atk = i < 2 ? 2 : i < 7 ? 3 : 4;
  const n = W_.n + vuelta * 2; G.spawnQ = [];
  for (let k = 0; k < n; k++) G.spawnQ.push({ t: G.t + 1.2 + k * .55, k: GK.n });
  for (let k = 0; k < (W_.gotones || 0); k++) G.spawnQ.push({ t: G.t + 2.4 + k * 1.6, k: GK.g });
  G.banner = { s1: `ROUND ${i + 1}`, s2: '¡PELEA!', t0: G.t, t1: G.t + 1.8 }; sfxRound();
}
function oleadaTick() {
  for (const q of G.spawnQ) if (!q.done && G.t >= q.t) { q.done = true; gotaCae(q.k); }
  G.spawnQ = G.spawnQ.filter(q => !q.done);
  if (!DEBUG.auto || G.wave < 0) return;
  if (!G.spawnQ.length && !gotaVivas().length && G.t - G.waveT > 2 && !G.waveFin) { G.waveFin = G.t; G.banner = { s1: '¡OLEADA', s2: 'SUPERADA!', t0: G.t, t1: G.t + 2.2 }; G.meter = Math.min(100, G.meter + 15); G.slow = .35; G.slowT = G.t; sfxOleada();
    if (G.R.alive && G.R.hp < RAM.HP) { G.R.hp = Math.min(RAM.HP, G.R.hp + 25); fxNota('LA TETERA: "UN CAFÉ, CIELO" +25', 2); } }
  if (G.waveFin && G.t - G.waveFin > 3) { G.waveFin = 0; oleadaEmpieza(G.wave + 1); }
}
/* una gota cae del techo cerca de Ramiro, dentro del cuadro */
function gotaCae(k = GK.n) { const R = G.R, side = G.rng() < .5 ? -1 : 1, x = clamp(R.x + side * (90 + G.rng() * 160), Math.max(SALA.X0, G.camX - 240), Math.min(SALA.X1, G.camX + 240));
  const g = gotaNew(x, SALA.Z0 + 20 + G.rng() * (SALA.Z1 - SALA.Z0 - 40), k, { drop: true }); g.side = Math.sign(x - R.x) || 1; return g; }
/* ---------- las ayudas de A.L.M.A. ---------- */
function ayudaPide(tipo) {
  const coste = tipo === 'tempano' ? 50 : 100;
  if (G.ayudas.length || G.meter < coste) { G.meterNo = G.t; sfxNo(); return; }
  G.meter -= coste; G.ayudas.push({ tipo, t0: G.t, x0: G.camX - 330, hechas: new Set() }); sfxAyuda(tipo);
  fxNota(tipo === 'tempano' ? 'TÉMPANO: "¡A CONGELAR!"' : 'EL BARÓN: "SOLO SE ENCIENDE CUANDO TE VAS"', 1.8);
}
function ayudaTick() {
  for (const A of G.ayudas) { const a = G.t - A.t0;
    if (A.tipo === 'tempano') { A.x = A.x0 + 150 * sm(a / .5) - 200 * sm((a - 1.9) / .5); A.z = SALA.Z0 + 40;
      if (a > .55 && a < 1.7) for (const g of gotaVivas()) { if (A.hechas.has(g.id) || !gotaPeleable(g) || g.x < A.x || g.x > A.x + 640 * clamp((a - .55) / .7)) continue;
        A.hechas.add(g.id); gotaSet(g, 'frozen', { thaw: G.t + (gotaTipo(g) === 'g' ? 3 : 5.5), y: 0 }); fxOno('¡CRIC!', g.x, 50 * g.k, g.z, '#9fe3ff'); sfxHielo(.6); }
      if (a > 2.5) A.fin = true; }
    else { A.x = lerp(G.camX - 360, G.camX + 360, clamp((a - .3) / 1.8)); A.z = (SALA.Z0 + SALA.Z1) / 2; A.y = 70 + 8 * Math.sin(a * 6);
      if (a > .3 && a < 2.1) for (const g of gotaVivas()) { if (A.hechas.has(g.id) || !gotaPeleable(g) && g.st !== 'frozen' || Math.abs(g.x - A.x) > 50) continue; A.hechas.add(g.id);
        if (gotaTipo(g) === 'g') { g.hp = Math.min(g.hp, 18); g.k = 1.15; gotaSet(g, 'stun', { vx: 0 }); fxOno('¡PFFF!', g.x, 80, g.z, '#ffffff'); fxSalpica(g.x, 40, g.z, 1.2, true); }
        else { gotaSet(g, 'evap'); fxOno('¡PFFF!', g.x, 50, g.z, '#ffffff'); } sfxPfff(); }
      if (a > 2.4) A.fin = true; } }
  G.ayudas = G.ayudas.filter(A => !A.fin);
}
function ayudaActores() {
  return G.ayudas.map(A => { const a = G.t - A.t0;
    if (A.tipo === 'tempano') return { z: A.z, draw: () => { sombraPx(A.x, A.z, 0, 26, 1.3); elencoAt('tempano', { blow: a > .5 && a < 1.8, talk: a > .5 && a < 1.8, happy: a > 1.8 }, A.x, 0, A.z);
        if (a > .5 && a < 1.8) escarcha(A.x + 40, 60, A.z, a - .5); } };
    return { z: A.z, draw: () => { sombraPx(A.x, A.z, A.y, 26, 1.3); elencoAt('secamanos', { blow: true, laugh: a > 1.2 }, A.x, A.y, A.z); aireCaliente(A.x, A.y, A.z, a); } };
  });
}
function escarcha(x, y, z, a) { const s = PS(z); for (let i = 0; i < 40; i++) { const u = ((a * 1.6 + hsh(i, 1)) % 1), q = PJ(x + u * 620, -(y + (hsh(i, 2) - .5) * 70 * u - 20 * u), z + (hsh(i, 3) - .5) * 80 * u), r = (4 + u * 16) * s;
  ctx.fillStyle = `rgba(214,240,255,${.7 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); } }
function aireCaliente(x, y, z, a) { const s = PS(z); for (let i = 0; i < 26; i++) { const u = ((a * 2.2 + hsh(i, 4)) % 1), q = PJ(x + (hsh(i, 5) - .5) * 70 * u, -(y - u * y), z + (hsh(i, 6) - .5) * 120 * u), r = (6 + u * 26) * s;
  ctx.fillStyle = `rgba(255,${210 - u * 60},${150 - u * 80},${.35 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); } }
