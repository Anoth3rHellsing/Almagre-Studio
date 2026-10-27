/* =====================================================================
   ARCHIVOS DE A.G.U.A. · EL COMBATE (del arcade de «Agua pasada»)
   Cada golpe que entra: congela la acción un instante (hit-stop), sacude la cámara, deja su onomatopeya,
   su destello y su salpicadura, y suma al combo y a los puntos del expediente.
   ===================================================================== */
const G = { t: 0, rt: 0, rng: mulberry32(7), ents: [], fx: [], R: null, hs: 0, shake: 0, camK: 0, camX: 0, score: 0, combo: { n: 0, t: -9, max: 0 },
  phase: 'title', zona: 'parque', nota: null, banner: null, deadT: -9, slow: 1, slowT: -9, lastHit: null, enc: null };
const DIF = { k: 1, atk: 2 };
const DEBUG = { cajas: false, god: false, calma: false };
/* la ayuda al apuntar: con las gotas repartidas un poco más al fondo y un poco más delante, el golpe de Ramiro alcanza también
   a las de los carriles de al lado (46 cm más de profundidad) sin tener que cambiar de carril; la que recibe así el golpe
   se acerca medio carril, para que el combo siga entrando. Se quita en la pausa o en la portada; se guarda aparte. */
const AYUDA = { apunta: true, extra: 46 };
const AYUDAKEY = 'archivos-agua-ayuda';
try { const v = JSON.parse(localStorage.getItem(AYUDAKEY) || 'null'); if (v && typeof v.apunta === 'boolean') AYUDA.apunta = v.apunta; } catch (e) { }
function ayudaCambia() { AYUDA.apunta = !AYUDA.apunta; try { localStorage.setItem(AYUDAKEY, JSON.stringify({ apunta: AYUDA.apunta })); } catch (e) { } sfxTic(2); }
/* ---------- golpes de Ramiro a las gotas ---------- */
function combateTick(dt) {
  const R = G.R;
  if (ramPega(R)) for (const g of gotaVivas()) {
    if ((!gotaPeleable(g) && g.st !== 'frozen') || R.hitIds.has(g.id)) continue;
    const a = R.atk, rel = (g.x - R.x) * R.face, w = gotaW(g);
    const okx = a.name === 'spin' ? Math.abs(g.x - R.x) < a.rx[1] + w : rel > a.rx[0] - w && rel < a.rx[1] + w;
    const dz = Math.abs(g.z - R.z), base = 24 + 6 * g.k, okz = dz < base + (AYUDA.apunta ? AYUDA.extra : 0), oky = g.y < R.y + a.ry[1] && g.y + gotaH(g) > R.y + a.ry[0];
    if (okx && okz && oky) { R.hitIds.add(g.id); if (dz >= base && g.v !== 'jefe') { g.z += (R.z - g.z) * .5; zonaLimita(g); }
      golpeA(R, g, a, a.name === 'spin' ? Math.sign(g.x - R.x) || R.face : a.behind ? -R.face : R.face); }
  }
  /* la onda del pisotón del Gotón corre por el suelo: hay que saltarla */
  for (const f of G.fx) { if (f.ty !== 'onda' || f.hitR) continue; const a = G.t - f.t0, r = a * 430; if (a > .9) continue;
    const d = Math.hypot(R.x - f.x, (R.z - f.z) * 2.4); if (d > r && d - r < 120 && G.peligros) G.peligros.push({ t: 'salta', x0: R.x - 2, x1: R.x + 2, z0: R.z - 2, z1: R.z + 2 });   // la onda que llega (para el bot)
    if (R.y < 14 && Math.abs(d - r) < 28 && R.alive) { if (ramRecibe(R, 13, Math.sign(R.x - f.x) || 1, { down: true })) { f.hitR = true; fxOno('¡CHOF!', R.x, 60, R.z, '#bfe8ff'); } } }
  if (G.t - G.combo.t > 1.4) G.combo.n = 0;
}
function golpeA(R, g, a, dir) {
  const helada = g.st === 'frozen'; G.lastHit = { g, t: G.t };
  G.hs = a.pw >= 2 ? 6 : 3; sacude(a.pw * 3.5); G.camK = Math.max(G.camK, .018 * a.pw);
  impacto(g.x, g.y + gotaH(g) * .55, g.z, a.pw);
  if (!helada) fxOno(a.ono, g.x, g.y + gotaH(g) + 8, g.z, a.pw >= 2 ? '#ffd84a' : '#ffffff');
  G.combo.n = G.t - G.combo.t < 1.4 ? G.combo.n + 1 : 1; G.combo.t = G.t; G.combo.max = Math.max(G.combo.max, G.combo.n);
  puntos(50 * a.pw);
  if (a.cost && !R.spinPaid) { R.hp = Math.max(1, R.hp - a.cost); R.spinPaid = true; }
  sfxGolpe(a.pw);
  gotaRecibe(g, a, dir, R);
}
function puntos(p) { G.score += p * (1 + Math.min(4, Math.floor(G.combo.n / 4)) * .25); G.score = Math.round(G.score / 10) * 10; }
function sacude(a) { G.shake = Math.max(G.shake, a); }
/* ---------- efectos (cada uno es función de su edad: G.t − t0) ---------- */
function fxPush(o) { G.fx.push({ t0: G.t, ...o }); }
const fxOno = (s, x, y, z, col = '#ffffff', dur = .75) => fxPush({ ty: 'ono', s, x, y, z, col, dur });
const impacto = (x, y, z, pw, rojo) => fxPush({ ty: 'chispa', x, y, z, pw, rojo, dur: .3 });
const fxSalpica = (x, y, z, k = 1, vapor = false, barro = false) => fxPush({ ty: 'salpica', x, y, z, k, vapor, barro, dur: vapor ? 1.1 : .8, sd: G.rng() * 99 });
const fxCharco = (x, z, k, barro = false) => fxPush({ ty: 'charco', x, z, k, barro, dur: barro ? 7 : 5, sd: G.rng() * 99 });
/* ¿está Ramiro dentro de un charco de barro? (anda más despacio) */
const enLodo = R => R.y < 4 && G.fx.some(f => f.ty === 'charco' && f.barro && G.t - f.t0 < f.dur - .6 && Math.abs(R.x - f.x) < 46 * f.k && Math.abs(R.z - f.z) < 15 * f.k);
const fxHielo = (x, y, z) => fxPush({ ty: 'hielo', x, y, z, dur: .9, sd: G.rng() * 99 });
const fxOnda = (x, z) => fxPush({ ty: 'onda', x, z, dur: .9 });
const fxNota = (s, dur = 1.6) => { G.nota = { s, t0: G.t, dur }; };
function fxTick() { G.fx = G.fx.filter(f => G.t - f.t0 < f.dur); }
function pasoCharco(x, z) { }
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
        else { const r = Math.max(1.5, (3 + hsh(i, 5) * 4) * s * f.k); ctx.fillStyle = f.barro === 'cafe' ? `rgba(110,64,36,${al})` : f.barro ? `rgba(150,108,66,${al})` : `rgba(150,206,244,${al})`; ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); ctx.fillStyle = `rgba(255,255,255,${al * .8})`; ctx.fillRect(q[0] - r, q[1] - r, r, r); } } }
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
      ctx.fillStyle = f.barro === 'cafe' ? `rgba(86,50,28,${Math.min(.85, al * 1.6)})` : f.barro ? `rgba(118,84,52,${Math.min(.85, al * 1.6)})` : `rgba(110,160,200,${al})`; ctx.fill(pPolys([pts])); ctx.strokeStyle = f.barro ? `rgba(196,160,120,${al})` : `rgba(230,244,255,${al})`; ctx.lineWidth = 1.5; ctx.stroke(pPolys([pts])); }
    else if (f.ty === 'onda') { const r = a * 430, al = 1 - a / f.dur, pts = []; for (let i = 0; i <= 40; i++) { const an = i / 40 * TAU; pts.push(PJ(f.x + Math.cos(an) * r, -2, f.z + Math.sin(an) * r / 2.4)); }
      ctx.save(); ctx.strokeStyle = `rgba(160,214,250,${al})`; ctx.lineWidth = Math.max(2, 14 * PS(f.z) * al); ctx.stroke(pLine(pts)); ctx.strokeStyle = `rgba(255,255,255,${al})`; ctx.lineWidth = Math.max(1, 4 * PS(f.z)); ctx.stroke(pLine(pts)); ctx.restore(); }
  }
}
/* las onomatopeyas, en píxeles de dispositivo: saltan, crecen y se van */
function fxTextos() {
  const puestos = [];
  for (const f of G.fx) { if (f.ty !== 'ono') continue; const a = G.t - f.t0, p = devAt(f.x, f.y, f.z), k = 1 + .5 * Math.exp(-a * 10), px = Math.max(2, Math.round(H / 175 * k)), w = f.s.length * 6 * px, h = 12 * px;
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
