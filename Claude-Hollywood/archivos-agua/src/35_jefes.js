/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS JEFES (cinco, uno por expediente; ninguno es del lore de la serie: son del primer año)
     · EL LEÓN DEL CAÑO (la plaza)      el caño de latón de la fuente, con tres días de arandela atravesada
     · OLGA LA OLA (la playa)            una ola socorrista que no deja bañarse a nadie (ni al patito)
     · VAPORETTA (Molienda)              la cafetera exprés de Valeria, italiana y con carácter
     · DON HIDRANTE (la calle, de noche) treinta años en una esquina sin un solo incendio
     · EL REY GOTÓN (la Ribera)          lo trae la crecida; su corona es una chapa
   Son gotas para el combate (g.v = 'jefe', g.j = cuál): los golpes, las migas y las gotas lanzadas les llegan igual.
   Casi siempre están acorazados (el golpe entra al 12 %, con su «¡CLONK!»); cada uno tiene un momento de flojera
   que se aprende (se atraganta, se queda en la arena, pierde la presión, se destapa, pierde la corona) y ahí entra todo.
   A media vida pasan a la fase 2 (más deprisa y con algún truco más). Todo lo que hace daño se avisa antes:
   G.peligros (rectángulos y círculos en el suelo, y «salta») se pintan en rojo y los lee el bot. Las embestidas (Don Hidrante,
   Vaporetta) se esquivan cambiando de carril o saltando por encima en el último momento.
   ===================================================================== */
const JEFES = {};
GVAR.jefe = { hp: 1, sp: 1, dmg: 1, pts: 1 };
function jefeNew(id, x, z) {
  const D = JEFES[id], g = gotaNew(x, z, D.k, { v: 'jefe' });
  Object.assign(g, { j: id, st: 'entra', stT: 0, hp: D.hp, hpMax: D.hp, fase: 1, cool: 1.3, ciclo: 0, face: -1, y: 0 });
  G.jefe = g; if (D.nace) D.nace(g); return g;
}
const jefeVul = g => JEFES[g.j].vul(g);
function jefeRecibe(g, a, dir, R) {
  if (g.st === 'muere' || g.st === 'entra') return;
  const D = JEFES[g.j], vul = D.vul(g), dmg = a.dmg * (vul ? 1.4 : .12);
  g.hp = Math.max(0, g.hp - dmg); g.flash = G.t; g.hits++;
  if (!vul) { fxOno(D.clonk, g.x - dir * 20, g.y + D.h * .75, g.z, '#d8d0c0', .5); sfxClonk(D.clonkF || 1); }
  if (g.hp <= 0) { gotaSet(g, 'muere'); G.slowT = G.t; sacude(16); sfxBoom(); fxOno('¡K.O.!', g.x, g.y + D.h + 20, g.z, '#ffd84a', 1.6); G.proj = []; G.arcos = []; return; }
  if (g.fase === 1 && g.hp < g.hpMax * .5) { g.fase = 2; fxNota(D.fase2, 2.2); sfxRugido(); if (D.alFase2) D.alFase2(g); }
}
function jefeUpdate(g, dt, R) {
  const D = JEFES[g.j];
  if (g.st === 'entra') { g.y = 0; if (g.stT > .9) gotaSet(g, 'idle', { cool: 1 }); return; }
  if (g.st === 'muere') { if (G.rng() < dt * 14) fxSalpica(g.x + (G.rng() - .5) * D.w * 2, D.h * G.rng(), g.z, 1.2); g.y = Math.max(0, g.y - 200 * dt); if (g.stT > 1.8) { gotaSet(g, 'dead'); puntos(5000); } return; }
  D.update(g, dt, R, Math.sign(R.x - g.x) || 1, ZN());
}
/* ---------- peligros: lo que va a hacer daño, avisado en el suelo (y para el bot) ---------- */
const peligro = o => G.peligros.push(o);
function peligrosSuelo() {
  const on = .25 + .2 * (Math.floor(G.rt * 8) % 2);
  for (const P of G.peligros || []) {
    if (P.t === 'circ') { const pts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; pts.push(PJ(P.x + Math.cos(a) * P.r, 0, P.z + Math.sin(a) * P.r / 2.4)); }
      ctx.fillStyle = `rgba(230,40,30,${on})`; ctx.fill(pPolys([pts])); ctx.strokeStyle = 'rgba(255,90,70,.9)'; ctx.lineWidth = 2; ctx.stroke(pPolys([pts])); }
    else if (P.t === 'rect' || P.t === 'salta') { const q = [PJ(P.x0, 0, P.z0), PJ(P.x1, 0, P.z0), PJ(P.x1, 0, P.z1), PJ(P.x0, 0, P.z1)];
      ctx.fillStyle = P.t === 'salta' ? `rgba(255,200,40,${on})` : `rgba(230,40,30,${on})`; ctx.fill(pPolys([q])); }
  }
}
/* ---------- bolas en arco (el León escupe, Vaporetta tira tazas): avisan dónde caen ---------- */
function arcoLanza(o) { (G.arcos || (G.arcos = [])).push({ t0: G.t, ...o }); }
function arcosTick() {
  const R = G.R; G.arcos = (G.arcos || []).filter(A => { const u = (G.t - A.t0) / A.dur;
    peligro({ t: 'circ', x: A.x1, z: A.z1, r: A.r });
    if (u < 1) return true;
    fxSalpica(A.x1, 4, A.z1, 1.1, false, A.tipo === 'taza' ? 'cafe' : false); if (A.tipo === 'taza') { fxOno('¡CRASH!', A.x1, 40, A.z1, '#f0e0c0', .6); fxCharco(A.x1, A.z1, 1.2, 'cafe'); sfxHielo(.5); } else sfxPloc(1);
    if (R.alive && Math.hypot(R.x - A.x1, (R.z - A.z1) * 2.4) < A.r + 14 && R.y < 40) ramRecibe(R, A.dmg, Math.sign(R.x - A.x1) || 1);
    return false; });
}
function arcosActores() { return (G.arcos || []).map(A => { const u = clamp((G.t - A.t0) / A.dur), x = lerp(A.x0, A.x1, u), z = lerp(A.z0, A.z1, u), y = lerp(A.y0, 0, u) + A.h * 4 * u * (1 - u);
  return { z, draw: () => { if (A.tipo === 'calcetin') return calcetinDraw(x, y, z, u * 9); if (A.tipo === 'grapa') return grapaDraw(x, y, z, u * 12); const s = Math.max(2, cellAt(z)), p = devAt(x, y, z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (A.tipo === 'taza') { ctx.translate(p[0], p[1]); ctx.rotate(u * 9); ctx.fillStyle = '#1e1a1a'; ctx.fillRect(-4 * s, -3 * s, 8 * s, 7 * s); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(-3 * s, -2 * s, 6 * s, 5 * s); ctx.fillStyle = '#6a3c20'; ctx.fillRect(-3 * s, -2 * s, 6 * s, 2 * s); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(3 * s, -1 * s, 2 * s, 2 * s); }
    else { ctx.fillStyle = '#1a2a40'; ctx.fillRect(Math.round(p[0] - 4 * s), Math.round(p[1] - 4 * s), 8 * s, 8 * s); ctx.fillStyle = 'rgb(120,190,236)'; ctx.fillRect(Math.round(p[0] - 3 * s), Math.round(p[1] - 3 * s), 6 * s, 6 * s); ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(p[0] - 3 * s), Math.round(p[1] - 3 * s), 2 * s, 2 * s); }
    ctx.restore(); T0(); } }; }); }
/* ---------- pintar sprites a mano (cuadrícula con contorno), para los jefes ---------- */
function pinta(W_, H_, fn) {
  const g = gridBlank(W_, H_), set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
  const elip = (cx, cy, rx, ry, c) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) set(x, y, typeof c === 'function' ? c(x, y) : c); };
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, typeof c === 'function' ? c(x, y) : c); };
  const ojo = (x, y, f, r = 1) => { if (f.x) { set(x - 1, y - 1, 'k'); set(x + 1, y - 1, 'k'); set(x, y, 'k'); set(x - 1, y + 1, 'k'); set(x + 1, y + 1, 'k'); return; }
    rect(x - r, y - r, x + r, y + r, 'W'); if (!f.wide) { set(x, y, 'k'); set(x, y + r, 'k'); } else set(x, y, 'k'); };
  fn({ set, elip, rect, ojo, get: (x, y) => g[y] && g[y][x] }); return gridOutline(g);
}
/* el actor de un jefe: su lienzo, su escala y, encima, el aviso «!» cuando prepara algo */
function jefePose(g, c, o = {}) {
  const D = JEFES[g.j], white = G.t - g.flash < .08 ? .7 : 0, muere = g.st === 'muere', a = muere ? 1 - clamp((g.stT - 1.2) / .6) : 1;
  return { z: g.z, draw: () => { sombraPx(g.x, g.z, g.y, D.sombra || 26, g.k * .9); if (o.antes) o.antes();
    spritePose(c, g.x + (muere ? Math.sin(G.t * 40) * 4 : 0), g.y + (o.dy || 0), g.z, { k: g.k, foot: c.width / 2, flip: g.face > 0 && !D.simetrico, rot: o.rot || 0, sx: o.sx || 1, sy: o.sy || 1, white, a });
    if (g.st.endsWith('_av')) avisoPx(g.x, g.y + D.h + 16, g.z); if (o.despues) o.despues();
    if (DEBUG.cajas) cajaDebug(g.x - gotaW(g), g.x + gotaW(g), g.y, g.y + gotaH(g), g.z, 'rgba(255,120,80,.8)'); } };
}
/* ======================================================================
   1 · EL LEÓN DEL CAÑO: escupe un chorro a ras de suelo (cambia de carril o salta), bolas en arco y, en la fase 2,
   llama a sus gotas. Tras el chorro se atraganta: ¡COF! ¡COF!, y ahí se le pega.
   ====================================================================== */
const LEON_PAL = { K: PXK, Y: [214, 170, 70], y: [170, 128, 48], L: [246, 214, 130], M: [150, 104, 40], m: [112, 74, 30], P: [206, 200, 188], p: [156, 150, 140], k: [34, 26, 22], W: [252, 250, 240], B: [130, 200, 240] };
const leonCanvas = f => gridCanvas('leon' + JSON.stringify(f), () => pinta(36, 41, ({ set, elip, rect, ojo }) => {
  rect(8, 31, 27, 32, 'P'); rect(10, 33, 25, 40, (x, y) => x > 22 || y > 38 ? 'p' : 'P');
  elip(9, 5, 3.5, 3.5, 'M'); elip(27, 5, 3.5, 3.5, 'M');
  for (let k = 0; k < 22; k++) { const a = k / 22 * TAU; for (let r = 14; r < 18; r++) set(18 + Math.cos(a) * r, 16 + Math.sin(a) * r * .95, 'M'); }
  elip(18, 16, 15, 14, 'M'); elip(18, 16.5, 12.5, 12, 'm');
  const rf = f.carrillos ? 11.5 : 10; elip(18, 17, rf, rf, (x, y) => x > 24 ? 'y' : 'Y'); elip(14.5, 13, 3.5, 2.5, 'L');
  ojo(14, 14, { x: f.x, wide: f.wide }, 1); ojo(22, 14, { x: f.x, wide: f.wide }, 1);
  if (!f.x && !f.wide) { set(12, 11, 'k'); set(13, 11, 'k'); set(14, 12, 'k'); set(24, 11, 'k'); set(23, 11, 'k'); set(22, 12, 'k'); }
  rect(16, 18, 20, 19, 'k'); set(18, 20, 'k');
  for (const [a, b] of [[[12, 21], [8, 20]], [[12, 23], [8, 24]], [[24, 21], [28, 20]], [[24, 23], [28, 24]]]) for (let i = 0; i <= 4; i++) set(lerp(a[0], b[0], i / 4), lerp(a[1], b[1], i / 4), 'k');
  const rb = f.boca ? 4 : 3; elip(18, 24.5, rb, rb, 'y'); elip(18, 24.5, rb - 1, rb - 1, 'k'); if (f.boca) elip(18, 24.5, 2, 2, 'B');
}), LEON_PAL);
JEFES.leon = { voz: { base: 110, onda: 'sawtooth' }, cara: f => leonCanvas({ boca: f.quack || f.talk, wide: f.wide, x: f.x }), spawn: () => [0, 740], nombre: 'EL LEÓN DEL CAÑO', lema: 'ESCUPE MÁS QUE HABLA', hp: 150, k: 1.7, w: 54, h: 118, sombra: 30, simetrico: true, clonk: '¡CLONK!', fase2: '¡EL LEÓN SE ENFADA: AHORA ESCUPE EL DOBLE!',
  vul: g => g.st === 'tose',
  update(g, dt, R, toR, Z) {
    const f2 = g.fase === 2; g.hop = 0;
    switch (g.st) {
      case 'idle': { const tx = clamp(R.x - toR * 260, -1200, 1200), tz = clamp(R.z, Z.z0 + 20, Z.z1 - 20), ex = tx - g.x;
        g.x += Math.sign(ex) * Math.min(Math.abs(ex), 180 * dt); g.z += Math.sign(tz - g.z) * Math.min(Math.abs(tz - g.z), 90 * dt); g.hop = Math.abs(ex) > 8 ? Math.abs(Math.sin(G.t * 9)) * 14 : 0;
        g.face = toR; g.cool -= dt;
        if (g.cool <= 0) { const ops = f2 ? ['chorro', 'arco', 'gargara', 'chorro', 'arco'] : ['chorro', 'arco', 'chorro', 'arco', 'arco']; let a = ops[g.ciclo++ % ops.length];
          if (a === 'gargara' && gotaVivas().length > 3) a = 'arco';
          gotaSet(g, a + '_av', { lz: g.z, dir: toR }); if (a === 'chorro') sfxRugido(); }
        break; }
      case 'chorro_av': g.face = g.dir; peligro({ t: 'rect', x0: Math.min(g.x, g.x + g.dir * 720), x1: Math.max(g.x, g.x + g.dir * 720), z0: g.lz - 32, z1: g.lz + 32 });
        if (g.stT > (f2 ? .7 : .95)) { gotaSet(g, 'chorro', { hitR: false }); sfxChorro(); sfxVapor(1); } break;
      case 'chorro': { const L = 720 * clamp(g.stT / .16); peligro({ t: 'rect', x0: Math.min(g.x, g.x + g.dir * L), x1: Math.max(g.x, g.x + g.dir * L), z0: g.lz - 32, z1: g.lz + 32 });
        if (!g.hitR && R.alive && (R.x - g.x) * g.dir > 0 && Math.abs(R.x - g.x) < L && Math.abs(R.z - g.lz) < 30 && R.y < 50 && ramRecibe(R, 12, g.dir, { down: true })) { g.hitR = true; fxOno('¡CHOF!', R.x, 60, R.z, '#bfe8ff'); }
        if (g.stT > 1.0) { gotaSet(g, 'tose'); sfxNo(); } break; }
      case 'tose': if (Math.floor(g.stT * 3) !== Math.floor((g.stT - dt) * 3)) fxOno('¡COF!', g.x + (G.rng() - .5) * 40, 125, g.z, '#ffffff', .6); if (g.stT > (f2 ? 2.0 : 2.5)) gotaSet(g, 'idle', { cool: f2 ? .8 : 1.2 }); break;
      case 'arco_av': if (g.stT > .55) { const n = f2 ? 5 : 3; for (let i = 0; i < n; i++) arcoLanza({ x0: g.x, y0: 70, z0: g.z, x1: clamp(R.x + (i - (n - 1) / 2) * 120 + (G.rng() - .5) * 40, Z.x0, Z.x1), z1: clamp(R.z + (G.rng() - .5) * 110, Z.z0, Z.z1), dur: 1.05 + i * .1, h: 230, r: 52, dmg: 8, tipo: 'agua' });
          sfxPtui(); gotaSet(g, 'arco'); } break;
      case 'arco': if (g.stT > 1.0) gotaSet(g, 'idle', { cool: f2 ? .9 : 1.3 }); break;
      case 'gargara_av': if (g.stT > .8) { sfxRugido(); enemigoDe('n', 'fuente'); enemigoDe('chorro', 'fuente'); gotaSet(g, 'idle', { cool: 1.8 }); } break;
    }
  },
  actor(g) { const st = g.st, f = { x: st === 'tose' || st === 'muere', wide: st.endsWith('_av') && st !== 'chorro_av', carrillos: st === 'chorro_av', boca: st === 'chorro' || st === 'arco' || st === 'gargara_av' || st === 'muere' };
    const c = leonCanvas(f), D = this;
    return jefePose(g, c, { dy: g.hop || 0, sx: st === 'chorro_av' ? 1.06 : 1, sy: st === 'chorro_av' ? .95 : 1, rot: st === 'tose' ? Math.sin(G.t * 18) * .05 : 0,
      despues: () => { if (st === 'chorro') chorroLeon(g, D); else if (st !== 'muere' && st !== 'tose') goteoLeon(g); } }); },
};
/* el chorro del León: un tubo de agua que sale de la boca, con espuma, hasta donde llega */
function chorroLeon(g, D) { const L = 720 * clamp(g.stT / .16), y = 46 * g.k / 1.7, a = devAt(g.x + g.dir * 20, y, g.z), b = devAt(g.x + g.dir * L, y * .4, g.z), s = PS(g.z) * U, w = 18 * s;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(90,160,220,.9)'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,236,255,.95)'; ctx.lineWidth = w * .4; ctx.beginPath(); ctx.moveTo(a[0], a[1] - w * .15); ctx.lineTo(b[0], b[1] - w * .15); ctx.stroke();
  for (let i = 0; i < 12; i++) { const u = (G.t * 4 + i / 12) % 1, q = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(i * 3 + G.t * 20) * w * .5]; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(q[0] - 2, q[1] - 2, 4, 4); }
  ctx.restore(); T0(); }
function goteoLeon(g) { const s = Math.max(2, cellAt(g.z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const u = (G.t * 1.5 + i / 3) % 1, p = devAt(g.x, 34 * g.k / 1.7 - u * 30, g.z); ctx.fillStyle = `rgba(150,206,244,${1 - u})`; ctx.fillRect(Math.round(p[0] - s), Math.round(p[1]), 2 * s, 2 * s); } ctx.restore(); T0(); }
/* ======================================================================
   2 · OLGA LA OLA: vive al fondo de la playa. Pita (¡PRRRIT!) y manda una ola por la arena: se salta.
   Tira pelotas de playa: de un golpe vuelven a ella y la marean. Se alza y rompe encima de Ramiro: después se queda
   tendida en la arena, sin fuerzas, y ahí se le pega.
   ====================================================================== */
const OLGA_PAL = { K: PXK, A: [150, 212, 244], a: [96, 166, 222], d: [46, 106, 176], F: [252, 254, 255], f: [214, 238, 252], R: [222, 52, 52], r: [160, 30, 30], W: [255, 255, 255], k: [24, 30, 50], Y: [250, 214, 60] };
const olgaCanvas = f => gridCanvas('olga' + JSON.stringify(f), () => pinta(48, 42, ({ set, elip, rect, ojo, get }) => {
  for (let y = 6; y < 42; y++) for (let x = 0; x < 48; x++) { const u = (x - 23) / 22, v = (41 - y) / 34; if (u * u + v * v > 1) continue;
    set(x, y, (y % 7 === 3 && (x + y) % 5 < 2) ? 'f' : y < 15 ? 'A' : y < 28 ? 'a' : 'd'); }
  for (let x = 2; x < 45; x++) { let top = -1; for (let y = 0; y < 42; y++) if (get(x, y) && get(x, y) !== '.') { top = y; break; } if (top < 0) continue; set(x, top, 'F'); set(x, top + 1, x % 3 ? 'F' : 'f'); }
  elip(34, 10, 9, 7, 'F'); elip(35, 11, 5.5, 4, 'd'); elip(33, 12, 3, 2, 'a');
  rect(14, 4, 26, 8, 'R'); elip(20, 4, 6, 3, 'R'); rect(19, 3, 21, 7, 'W'); rect(17, 5, 23, 5, 'W'); rect(12, 8, 28, 9, 'r');
  ojo(16, 18, f, 1); ojo(26, 18, f, 1); if (!f.x) { set(14, 15, 'k'); set(15, 16, 'k'); set(28, 15, 'k'); set(27, 16, 'k'); }
  if (f.boca) { elip(21, 26, 3, 2, 'k'); set(21, 27, 'R'); } else { rect(18, 26, 24, 26, 'k'); set(17, 25, 'k'); set(25, 25, 'k'); }
  rect(27, 27, 29, 28, 'Y'); for (let i = 0; i < 4; i++) set(25 - i, 24 - i, 'k');
}), OLGA_PAL);
JEFES.olga = { voz: { base: 420, onda: 'triangle' }, cara: f => olgaCanvas({ boca: f.quack || f.talk, wide: f.wide, x: f.x }), spawn: (R, Z) => [clamp(R.x, Z.x0 + 300, Z.x1 - 300), Z.z1 - 30], nombre: 'OLGA LA OLA', lema: 'SOCORRISTA. NADIE SABE DE QUIÉN', hp: 220, k: 1.9, w: 82, h: 110, sombra: 40, simetrico: true, clonk: '¡CHAP!', fase2: '¡OLGA SE ENFADA: AHORA PITA MÁS DEPRISA!',
  vul: g => g.st === 'arena' || g.st === 'pelotazo',
  update(g, dt, R, toR, Z) {
    const f2 = g.fase === 2, home = Z.z1 - 30;
    switch (g.st) {
      case 'idle': { const ex = clamp(R.x, Z.x0 + 200, Z.x1 - 200) - g.x; g.x += Math.sign(ex) * Math.min(Math.abs(ex), 150 * dt); g.z += (home - g.z) * (1 - Math.exp(-dt * 3)); g.y = 0; g.cool -= dt;
        if (g.cool <= 0) { const ops = f2 ? ['barrida', 'rompe', 'pelotas', 'barrida', 'rompe'] : ['barrida', 'pelotas', 'rompe']; const a = ops[g.ciclo++ % ops.length]; gotaSet(g, a + '_av', { tx: R.x, tz: R.z }); if (a === 'barrida') sfxSilbato(); }
        break; }
      case 'barrida_av': if (g.stT > (f2 ? .7 : 1.0)) gotaSet(g, 'barrida', { hitR: false, x0b: g.x - 400, x1b: g.x + 400 }); break;
      case 'barrida': { const fz = lerp(home, Z.z0 - 30, g.stT / 1.5); g.fz = fz;
        peligro({ t: 'salta', x0: g.x0b, x1: g.x1b, z0: fz - 70, z1: fz + 8 });
        if (!g.hitR && R.alive && R.x > g.x0b && R.x < g.x1b && Math.abs(fz - R.z) < 24 && R.y < 30 && ramRecibe(R, 10, Math.sign(R.x - g.x) || 1, { down: true })) { g.hitR = true; fxOno('¡SPLASH!', R.x, 60, R.z, '#ffffff'); }
        if (g.stT > 1.5) gotaSet(g, 'idle', { cool: f2 ? .7 : 1.1 }); break; }
      case 'pelotas_av': if (g.stT > .6) { const n = f2 ? 3 : 2; for (let i = 0; i < n; i++) { const tz = clamp(R.z + (i - (n - 1) / 2) * 60, Z.z0, Z.z1), dx = R.x - g.x, dz = tz - g.z, d = Math.hypot(dx, dz) || 1;
          G.proj.push({ tipo: 'pelota', x: g.x + (i - 1) * 30, y: 30, z: g.z - 20, vx: dx / d * 330, vz: dz / d * 330, t0: G.t + i * .25, de: g.id, vida: 3.2 }); } sfxPtui(); gotaSet(g, 'idle', { cool: f2 ? 1.6 : 2.2 }); } break;
      case 'rompe_av': { const u = clamp(g.stT / (f2 ? 1.0 : 1.3)); if (u < .6) { g.tx = clamp(R.x, Z.x0, Z.x1); g.tz = clamp(R.z, Z.z0, Z.z1); } g.y = 170 * sm(u);
        peligro({ t: 'circ', x: g.tx, z: g.tz, r: 110 }); if (u >= 1) gotaSet(g, 'rompe', { sx0: g.x, sz0: g.z }); break; }
      case 'rompe': { const u = clamp(g.stT / .28); g.x = lerp(g.sx0, g.tx, u); g.z = lerp(g.sz0, g.tz, u); g.y = 170 * (1 - u); peligro({ t: 'circ', x: g.tx, z: g.tz, r: 110 });
        if (u >= 1) { sacude(12); sfxBrum(); fxSalpica(g.x, 10, g.z, 2.4); fxOno('¡CHAPLAF!', g.x, 90, g.z, '#ffffff', 1);
          if (R.alive && Math.hypot(R.x - g.x, (R.z - g.z) * 2.4) < 125 && R.y < 30) ramRecibe(R, 14, Math.sign(R.x - g.x) || 1, { down: true });
          gotaSet(g, 'arena'); } break; }
      case 'arena': if (g.stT > (f2 ? 2.0 : 2.4)) gotaSet(g, 'vuelve'); break;
      case 'vuelve': g.z += (home - g.z) * (1 - Math.exp(-dt * 3)); if (g.stT > 1.1) gotaSet(g, 'idle', { cool: 1 }); break;
      case 'pelotazo': if (g.stT > 1.8) gotaSet(g, 'vuelve'); break;
    }
  },
  actor(g) { const st = g.st, f = { x: st === 'arena' || st === 'pelotazo' || st === 'muere', wide: st.endsWith('_av'), boca: st === 'barrida_av' || st === 'rompe' || st === 'pelotas_av' };
    const c = olgaCanvas(f), sw = Math.sin(G.t * 2.4 + g.ph) * .04, plana = st === 'arena' ? 1 - .45 * sm(clamp(g.stT / .2)) : st === 'vuelve' ? .55 + .45 * sm(clamp(g.stT / .6)) : 1;
    return jefePose(g, c, { sx: (1 + sw) * (st === 'arena' ? 1.35 : 1), sy: (1 - sw) * plana, antes: () => { if (st === 'barrida') olaBarrida(g); } }); },
  /* la pelota devuelta le da: se marea */
  pelotazo(g) { if (g.st === 'muere') return; g.hp = Math.max(1, g.hp - 10); g.flash = G.t; fxOno('¡BOING!', g.x, 120, g.z, '#ffd84a', 1); sfxGolpe(2); gotaSet(g, 'pelotazo'); },
};
/* la ola que barre la arena: una línea de espuma que avanza desde el fondo, con agua detrás */
function olaBarrida(g) { const fz = g.fz ?? g.z, x0 = g.x0b, x1 = g.x1b, back = Math.min(fz + 160, g.z), q = [PJ(x0, -2, fz), PJ(x1, -2, fz), PJ(x1, -2, back), PJ(x0, -2, back)];
  ctx.fillStyle = 'rgba(110,180,230,.55)'; ctx.fill(pPolys([q])); const pts = []; for (let i = 0; i <= 30; i++) { const x = lerp(x0, x1, i / 30); pts.push(PJ(x, -14 - Math.abs(Math.sin(i * 1.3 + G.t * 9)) * 18, fz)); }
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = Math.max(3, 12 * PS(fz)); ctx.stroke(pLine(pts)); }
/* ======================================================================
   3 · VAPORETTA: la cafetera de Molienda. Silba y suelta un chorro de vapor por delante (ni saltando: hay que
   apartarse o ponerse detrás); luego se queda sin presión, y ahí. Tira tazas que dejan charcos de café (frenan).
   En la fase 2 embiste a lo largo del café hasta chocar con la pared, y se queda atontada.
   ====================================================================== */
const VAPOR_PAL = { K: PXK, C: [218, 224, 230], c: [170, 178, 190], g: [104, 112, 126], k: [30, 30, 36], W: [252, 250, 244], R: [222, 44, 40], Y: [214, 172, 80], O: [120, 70, 40] };
const VAPOR_CAL = { ...VAPOR_PAL, C: [240, 196, 186], c: [214, 150, 140], g: [150, 90, 86] };
const vaporCanvas = f => gridCanvas('vapor' + JSON.stringify(f), () => pinta(38, 42, ({ set, elip, rect }) => {
  rect(10, 34, 12, 39, 'k'); rect(25, 34, 27, 39, 'k'); rect(8, 39, 13, 40, 'k'); rect(24, 39, 29, 40, 'k');
  rect(5, 9, 32, 33, (x, y) => y > 30 ? 'g' : x > 28 ? 'c' : 'C'); rect(4, 7, 33, 9, 'g'); rect(6, 34, 31, 34, 'g');
  for (const x of [8, 14, 20, 26]) { rect(x, 3, x + 3, 6, 'W'); set(x, 3, 'k'); set(x + 3, 3, 'k'); }
  rect(17, 27, 20, 28, 'Y'); set(18, 29, 'R'); set(19, 29, 'R');
  for (const [cx, cy] of [[12, 16], [25, 16]]) { elip(cx, cy, 4.5, 4.5, 'k'); elip(cx, cy, 3.6, 3.6, 'W'); const a = lerp(-2.6, -.5, (f.p || 0) / 4), L = 3;
    for (let i = 0; i <= L; i++) set(cx + Math.cos(a) * i, cy + Math.sin(a) * i, f.x ? 'k' : 'R'); set(cx, cy, 'k'); }
  if (!f.x) { for (let i = 0; i < 4; i++) { set(9 + i, 10 + (i > 1 ? 1 : 0), 'k'); set(28 - i, 10 + (i > 1 ? 1 : 0), 'k'); } }
  rect(15, 22, 22, 25, 'g'); rect(16, 25, 21, 25, 'k'); if (f.boca) rect(16, 23, 21, 24, 'k');
  rect(22, 24, 30, 25, 'k'); rect(30, 23, 33, 26, 'k');
  rect(1, 13, 4, 14, 'c'); rect(1, 14, 2, 24, 'c'); rect(0, 24, 3, 26, 'g');
}), f.calor ? VAPOR_CAL : VAPOR_PAL);
JEFES.vapor = { voz: { base: 700, onda: 'square' }, cara: f => vaporCanvas({ p: f.p ?? 3, boca: f.quack || f.talk, x: f.x }), spawn: () => [340, 590], nombre: 'VAPORETTA', lema: 'CAFETERA EXPRÉS. MUY EXPRÉS', hp: 170, k: 1.6, w: 52, h: 104, sombra: 30, clonk: '¡CLANG!', clonkF: 1.3, fase2: '¡VAPORETTA SE CALIENTA: AHORA EMBISTE!',
  vul: g => g.st === 'sinpresion' || g.st === 'chocada',
  update(g, dt, R, toR, Z) {
    const f2 = g.fase === 2;
    switch (g.st) {
      case 'idle': { const tx = clamp(R.x - toR * 170, Z.x0 + 40, Z.x1 - 40), ex = tx - g.x; g.x += Math.sign(ex) * Math.min(Math.abs(ex), 130 * dt); g.z += Math.sign(R.z - g.z) * Math.min(Math.abs(R.z - g.z), 70 * dt); g.face = toR; g.anda = Math.abs(ex) > 6; g.cool -= dt;
        if (g.cool <= 0) { const ops = f2 ? ['vapor', 'carga', 'tazas', 'carga', 'vapor'] : ['vapor', 'tazas', 'vapor']; const a = ops[g.ciclo++ % ops.length]; gotaSet(g, a + '_av', { dir: toR, lz: R.z }); if (a === 'vapor') sfxSilbato(); }
        break; }
      case 'vapor_av': g.face = g.dir; peligro({ t: 'rect', x0: Math.min(g.x, g.x + g.dir * 270), x1: Math.max(g.x, g.x + g.dir * 270), z0: g.z - 46, z1: g.z + 46 });
        if (g.stT > (f2 ? .75 : 1.0)) { gotaSet(g, 'vapor', { hitR: false }); sfxVapor(1.1); } break;
      case 'vapor': peligro({ t: 'rect', x0: Math.min(g.x, g.x + g.dir * 270), x1: Math.max(g.x, g.x + g.dir * 270), z0: g.z - 46, z1: g.z + 46 });
        if (!g.hitR && R.alive && (R.x - g.x) * g.dir > -10 && Math.abs(R.x - g.x) < 270 && Math.abs(R.z - g.z) < 44 && ramRecibe(R, 10, g.dir)) { g.hitR = true; fxOno('¡QUEMA!', R.x, 70, R.z, '#ffb070'); }
        if (g.stT > 1.1) { gotaSet(g, 'sinpresion'); fxOno('¡PFFF...!', g.x, 120, g.z, '#ffffff', 1.2); sfxPfff(); } break;
      case 'sinpresion': if (g.stT > (f2 ? 2.1 : 2.6)) gotaSet(g, 'idle', { cool: .9 }); break;
      case 'tazas_av': if (g.stT > .5) { const n = f2 ? 4 : 3; for (let i = 0; i < n; i++) arcoLanza({ x0: g.x, y0: 90, z0: g.z, x1: clamp(R.x + (i - (n - 1) / 2) * 100, Z.x0, Z.x1), z1: clamp(R.z + (G.rng() - .5) * 60, Z.z0, Z.z1), dur: .95 + i * .12, h: 200, r: 48, dmg: 8, tipo: 'taza' });
          gotaSet(g, 'tazas'); } break;
      case 'tazas': if (g.stT > .9) gotaSet(g, 'idle', { cool: 1.1 }); break;
      case 'carga_av': g.face = g.dir; { const x1 = g.dir > 0 ? Z.x1 : Z.x0; peligro({ t: 'rect', x0: Math.min(g.x, x1), x1: Math.max(g.x, x1), z0: g.z - 34, z1: g.z + 34 }); }
        if (Math.floor(g.stT * 4) !== Math.floor((g.stT - dt) * 4)) { sacude(3); sfxAterriza(); } if (g.stT > .85) gotaSet(g, 'carga', { hitR: false }); break;
      case 'carga': { g.x += g.dir * 760 * dt; const x1 = g.dir > 0 ? Z.x1 : Z.x0; peligro({ t: 'rect', x0: Math.min(g.x, x1), x1: Math.max(g.x, x1), z0: g.z - 34, z1: g.z + 34, carga: { x: g.x, dir: g.dir } });
        if (!g.hitR && R.alive && Math.abs(R.x - g.x) < 46 && Math.abs(R.z - g.z) < 32 && R.y < 40 && ramRecibe(R, 12, g.dir, { down: true })) g.hitR = true;
        if (g.x <= Z.x0 + 30 || g.x >= Z.x1 - 30) { g.x = clamp(g.x, Z.x0 + 30, Z.x1 - 30); sacude(12); sfxBrum(); fxOno('¡CATACLONK!', g.x, 110, g.z, '#ffffff', 1.2); gotaSet(g, 'chocada'); } break; }
      case 'chocada': if (g.stT > 1.9) gotaSet(g, 'idle', { cool: .8 }); break;
    }
  },
  actor(g) { const st = g.st, p = st === 'vapor_av' ? Math.min(4, Math.floor(g.stT * 5)) : st === 'vapor' || st === 'carga' ? 4 : st === 'sinpresion' ? 0 : 2,
    f = { p, x: st === 'chocada' || st === 'muere', boca: st === 'vapor' || st === 'tazas_av', calor: g.fase === 2 && st !== 'sinpresion' };
    const c = vaporCanvas(f), bob = g.anda && st === 'idle' ? Math.abs(Math.sin(G.t * 12)) * 5 : 0;
    return jefePose(g, c, { dy: bob, rot: st === 'chocada' ? Math.sin(G.t * 16) * .06 : st === 'carga' ? g.dir * .12 : 0, despues: () => { if (st === 'vapor') vaporNube(g); else if (st === 'sinpresion' || st === 'vapor_av') humito(g); } }); },
};
function vaporNube(g) { const s = PS(g.z); ctx.save(); for (let i = 0; i < 16; i++) { const u = (G.t * 1.8 + i / 16) % 1, x = g.x + g.dir * (40 + u * 240), y = 60 + Math.sin(i * 2.1) * 20 + u * 40, p = PJ(x, -y, g.z + Math.sin(i * 3.3) * 30), r = (14 + u * 40) * s;
  ctx.fillStyle = `rgba(250,250,252,${.75 * (1 - u)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } ctx.restore(); }
function humito(g) { const s = PS(g.z); ctx.save(); for (let i = 0; i < 4; i++) { const u = (G.t * .9 + i / 4) % 1, p = PJ(g.x + (i - 1.5) * 14, -(g.y + 110 + u * 60), g.z), r = (6 + u * 14) * s; ctx.fillStyle = `rgba(240,240,244,${.6 * (1 - u)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } ctx.restore(); }
/* ======================================================================
   4 · DON HIDRANTE: pisa tres veces y embiste a lo largo de la calle (cambia de carril); al acabar la carrera
   se le salta la tapa y se queda destapado, soltando agua: ahí. Hace brotar géiseres bajo los pies de Ramiro.
   En la fase 2 gira con sus dos bocas abiertas (lejos de él) y acaba mareado.
   ====================================================================== */
const HIDR_PAL = { K: PXK, R: [214, 42, 38], L: [246, 110, 96], r: [150, 24, 24], g: [156, 156, 160], k: [26, 22, 22], W: [252, 250, 244], Y: [240, 200, 60], B: [130, 200, 240] };
const hidranteCanvas = f => gridCanvas('hidr' + JSON.stringify(f), () => pinta(34, 47, ({ set, elip, rect, ojo }) => {
  if (!f.sincap) { elip(17, 9, 8, 5, (x, y) => y > 9 ? '.' : x < 14 ? 'L' : 'R'); rect(15, 2, 19, 4, 'g'); } else { rect(11, 8, 23, 10, 'k'); rect(13, 8, 21, 9, 'B'); }
  rect(8, 10, 26, 12, 'r'); rect(10, 12, 24, 38, (x) => x < 12 ? 'L' : x > 21 ? 'r' : 'R');
  rect(3, 19, 9, 24, 'R'); rect(1, 18, 3, 25, 'g'); rect(25, 19, 31, 24, 'R'); rect(31, 18, 33, 25, 'g');
  rect(7, 38, 27, 41, 'r'); for (const x of [9, 17, 25]) set(x, 39, 'Y');
  rect(10, 42, 14, 45, 'k'); rect(20, 42, 24, 45, 'k');
  ojo(14, 16, f, 1); ojo(20, 16, f, 1); if (!f.x) { rect(12, 13, 15, 13, 'k'); rect(19, 13, 22, 13, 'k'); set(15, 14, 'k'); set(19, 14, 'k'); }
  rect(10, 21, 24, 22, 'k'); rect(12, 20, 22, 20, 'k'); set(9, 20, 'k'); set(8, 19, 'k'); set(25, 20, 'k'); set(26, 19, 'k'); if (f.triste) { set(9, 23, 'k'); set(25, 23, 'k'); set(8, 24, 'k'); set(26, 24, 'k'); }
  if (f.boca) rect(15, 24, 19, 26, 'k'); else rect(15, 24, 19, 24, 'k');
}), HIDR_PAL);
JEFES.hidrante = { voz: { base: 140, onda: 'square' }, cara: f => hidranteCanvas({ boca: f.quack || f.talk, wide: f.wide, triste: f.triste }), spawn: (R, Z) => [clamp(R.x + 420, Z.x0 + 100, Z.x1 - 100), R.z], nombre: 'DON HIDRANTE', lema: 'TREINTA AÑOS SIN UN INCENDIO', hp: 260, k: 1.8, w: 48, h: 124, sombra: 26, clonk: '¡BONK!', clonkF: .8, fase2: '¡DON HIDRANTE ABRE LAS DOS BOCAS!',
  vul: g => g.st === 'destapado',
  update(g, dt, R, toR, Z) {
    const f2 = g.fase === 2;
    switch (g.st) {
      case 'idle': { const tx = clamp(R.x - toR * 320, Z.x0 + 60, Z.x1 - 60), ex = tx - g.x; g.x += Math.sign(ex) * Math.min(Math.abs(ex), 160 * dt); g.z += Math.sign(R.z - g.z) * Math.min(Math.abs(R.z - g.z), 70 * dt); g.face = toR; g.anda = Math.abs(ex) > 6; g.cool -= dt;
        if (g.cool <= 0) { const ops = f2 ? ['embestida', 'geiseres', 'giro', 'embestida', 'giro'] : ['embestida', 'geiseres', 'embestida']; const a = ops[g.ciclo++ % ops.length]; gotaSet(g, a + '_av', { dir: toR, gs: null }); }
        break; }
      case 'embestida_av': { g.face = g.dir; if (g.stT < .3) g.z += Math.sign(R.z - g.z) * Math.min(Math.abs(R.z - g.z), 70 * dt); g.dist = clamp(Math.abs(R.x - g.x) + 260, 320, 900); const x1 = g.x + g.dir * g.dist;
        peligro({ t: 'rect', x0: Math.min(g.x, x1), x1: Math.max(g.x, x1), z0: g.z - 36, z1: g.z + 36 });
        if (Math.floor(g.stT * 3.3) !== Math.floor((g.stT - dt) * 3.3)) { sacude(4); sfxAterriza(); fxOno('¡PUM!', g.x, 30, g.z, '#ffffff', .4); }
        if (g.stT > (f2 ? .75 : 1.0)) { gotaSet(g, 'embestida', { hitR: false, x0e: g.x }); sfxEmbiste('g'); } break; }
      /* embiste hasta pasar a Ramiro de largo (y frena a la vista, para que se le pueda pegar destapado) */
      case 'embestida': { g.x += g.dir * 900 * dt; const x1 = g.x0e + g.dir * g.dist; peligro({ t: 'rect', x0: Math.min(g.x, x1), x1: Math.max(g.x, x1), z0: g.z - 36, z1: g.z + 36, carga: { x: g.x, dir: g.dir } });
        if (!g.hitR && R.alive && Math.abs(R.x - g.x) < 50 && Math.abs(R.z - g.z) < 34 && R.y < 50 && ramRecibe(R, 13, g.dir, { down: true })) { g.hitR = true; fxOno('¡PATAPLÁN!', R.x, 70, R.z, '#ffffff'); }
        if (Math.abs(g.x - g.x0e) > g.dist || g.x < Z.x0 + 30 || g.x > Z.x1 - 30) { g.x = clamp(g.x, Z.x0 + 30, Z.x1 - 30); sacude(10); sfxBrum(); fxOno('¡PLOP!', g.x, 140, g.z, '#bfe8ff', 1); gotaSet(g, 'destapado'); } break; }
      case 'destapado': if (G.rng() < dt * 10) fxSalpica(g.x, 125, g.z, .5); if (g.stT > (f2 ? 1.9 : 2.2)) gotaSet(g, 'idle', { cool: .9 }); break;
      case 'geiseres_av': { if (!g.gs) { g.gs = [[R.x, R.z]]; for (let i = 0; i < (f2 ? 5 : 3); i++) g.gs.push([clamp(R.x + (G.rng() - .5) * 520, Z.x0, Z.x1), clamp(R.z + (G.rng() - .5) * 160, Z.z0, Z.z1)]); }
        for (const [x, z] of g.gs) peligro({ t: 'circ', x, z, r: 62 }); if (g.stT > 1.0) { gotaSet(g, 'geiseres', { hitR: false }); sfxChorro(); sfxVapor(.6); } break; }
      case 'geiseres': for (const [x, z] of g.gs) { peligro({ t: 'circ', x, z, r: 62 }); if (!g.hitR && R.alive && Math.hypot(R.x - x, (R.z - z) * 2.4) < 70 && R.y < 70 && ramRecibe(R, 9, Math.sign(R.x - x) || 1, { down: true })) { g.hitR = true; R.vy = 520; } }
        if (g.stT > .7) gotaSet(g, 'idle', { cool: 1.1 }); break;
      case 'giro_av': if (g.stT > .7) gotaSet(g, 'giro', { hitT: -9 }); peligro({ t: 'circ', x: g.x, z: g.z, r: 150 }); break;
      case 'giro': { g.x += Math.sign(R.x - g.x) * 110 * dt; g.z += Math.sign(R.z - g.z) * 50 * dt; peligro({ t: 'circ', x: g.x, z: g.z, r: 150 });
        if (R.alive && Math.hypot(R.x - g.x, (R.z - g.z) * 2.4) < 160 && R.y < 40 && G.t - g.hitT > .7 && ramRecibe(R, 7, Math.sign(R.x - g.x) || 1)) g.hitT = G.t;
        if (g.stT > 2.2) { gotaSet(g, 'destapado'); fxOno('¡QUÉ MAREO!', g.x, 140, g.z, '#ffffff', 1); } break; }
    }
  },
  actor(g) { const st = g.st, f = { x: st === 'muere', wide: st === 'giro_av' || st === 'geiseres_av', boca: st === 'embestida' || st === 'giro', sincap: st === 'destapado' || st === 'muere', triste: st === 'destapado' };
    const c = hidranteCanvas(f), bob = g.anda && st === 'idle' ? Math.abs(Math.sin(G.t * 10)) * 6 : st === 'embestida_av' ? Math.abs(Math.sin(g.stT * 3.3 * PI)) * 10 : 0;
    return jefePose(g, c, { dy: bob, rot: st === 'embestida' ? g.dir * .2 : st === 'giro' ? Math.sin(G.t * 30) * .15 : 0, sx: st === 'giro' ? Math.cos(G.t * 22) : 1,
      despues: () => { if (st === 'geiseres') geiseres(g); if (st === 'giro') chorrosGiro(g); if (st === 'destapado') surtidorTapa(g); } }); },
};
function geiseres(g) { const s = PS(g.z); ctx.save(); for (const [x, z] of g.gs) { const h = 160 * Math.sin(clamp(g.stT / .7) * PI), a = PJ(x, 0, z), b = PJ(x, -h, z), w = 30 * s;
  ctx.fillStyle = 'rgba(100,170,226,.85)'; ctx.fillRect(a[0] - w / 2, b[1], w, a[1] - b[1]); ctx.fillStyle = 'rgba(230,246,255,.9)'; ctx.fillRect(a[0] - w / 6, b[1], w / 3, a[1] - b[1]);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b[0], b[1], w * .7, 0, TAU); ctx.fill(); } ctx.restore(); }
function chorrosGiro(g) { const s = PS(g.z); ctx.save(); ctx.strokeStyle = 'rgba(120,190,240,.85)'; ctx.lineWidth = Math.max(2, 10 * s); for (const k of [0, PI]) { const a = G.t * 22 + k, p = PJ(g.x, -60, g.z), q = PJ(g.x + Math.cos(a) * 160, -40, g.z + Math.sin(a) * 66); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore(); }
function surtidorTapa(g) { const s = Math.max(2, cellAt(g.z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 10; i++) { const u = (G.t * 2 + i / 10) % 1, p = devAt(g.x + Math.sin(i * 2.3) * 30 * u, g.y + 124 + Math.sin(u * PI) * 60, g.z); ctx.fillStyle = i % 2 ? 'rgba(214,240,255,.9)' : 'rgba(120,190,236,.9)'; ctx.fillRect(Math.round(p[0] - s), Math.round(p[1] - s), 2 * s, 2 * s); } ctx.restore(); T0(); }
/* ======================================================================
   5 · EL REY GOTÓN: un Gotón con corona (una chapa de refresco). Pisotón real con dos ondas (se saltan) y, al caer,
   se le cae la corona: ¡MI CORONA! (ahí). Remolino junto al río que arrastra a Ramiro y trae súbditos. Lanza la
   corona como un bumerán: se salta.
   ====================================================================== */
const CORONA_PAL = { K: PXK, Y: [236, 196, 70], y: [190, 150, 48], R: [214, 50, 50], W: [255, 250, 230] };
const coronaCanvas = () => gridCanvas('corona', () => pinta(18, 10, ({ set, rect }) => { rect(2, 4, 15, 8, (x, y) => y === 8 ? 'y' : 'Y'); for (let x = 2; x <= 15; x += 2) { set(x, 3, 'Y'); set(x, 2, 'Y'); } rect(6, 5, 11, 7, 'R'); set(7, 5, 'W'); }), CORONA_PAL);
JEFES.rey = { voz: { base: 180, onda: 'sawtooth' }, cara: f => gotaCanvas({ angry: !f.happy, wide: f.wide, talk: f.talk }), spawn: (R, Z) => [clamp(R.x + 300, Z.x0 + 100, Z.x1 - 100), Z.z1 - 60], nombre: 'EL REY GOTÓN', lema: 'SU CORONA ES UNA CHAPA', hp: 270, k: 2.3, w: 50, h: 132, sombra: 22, clonk: '¡BLOP!', clonkF: .7, fase2: '¡EL REY GOTÓN LLAMA A SUS SÚBDITOS DE BARRO!',
  vul: g => g.st === 'sincorona',
  update(g, dt, R, toR, Z) {
    const f2 = g.fase === 2;
    switch (g.st) {
      case 'idle': { const tx = clamp(R.x - toR * 210, Z.x0 + 60, Z.x1 - 60), ex = tx - g.x; g.x += Math.sign(ex) * Math.min(Math.abs(ex), 120 * dt); g.z += Math.sign(R.z - g.z) * Math.min(Math.abs(R.z - g.z), 60 * dt); g.face = toR; g.y = 0; g.cool -= dt;
        if (g.cool <= 0) { const ops = f2 ? ['pisoton', 'remolino', 'corona', 'pisoton', 'llamada'] : ['pisoton', 'corona', 'remolino']; let a = ops[g.ciclo++ % ops.length]; if (a === 'llamada' && gotaVivas().length > 3) a = 'pisoton';
          gotaSet(g, a + '_av', { dir: toR, tx: R.x, tz: R.z }); }
        break; }
      case 'pisoton_av': { if (g.stT < .45) { g.tx = clamp(R.x, Z.x0, Z.x1); g.tz = clamp(R.z, Z.z0, Z.z1); } peligro({ t: 'circ', x: g.tx, z: g.tz, r: 120 }); if (g.stT > (f2 ? .65 : .85)) gotaSet(g, 'pisoton', { sx0: g.x, sz0: g.z }); break; }
      case 'pisoton': { const u = clamp(g.stT / .6); g.x = lerp(g.sx0, g.tx, u); g.z = lerp(g.sz0, g.tz, u); g.y = 220 * Math.sin(u * PI); peligro({ t: 'circ', x: g.tx, z: g.tz, r: 120 });
        if (u >= 1) { g.y = 0; fxOnda(g.x, g.z); sacude(14); sfxBrum(); fxOno('¡BRRUM!', g.x, 120, g.z, '#ffffff', 1);
          if (R.alive && Math.hypot(R.x - g.x, (R.z - g.z) * 2.4) < 120 && R.y < 30) ramRecibe(R, 14, Math.sign(R.x - g.x) || 1, { down: true });
          gotaSet(g, 'aterriza', { onda2: false }); } break; }
      case 'aterriza': if (!g.onda2 && g.stT > .35) { g.onda2 = true; fxOnda(g.x, g.z); sfxBrum(); }
        peligro({ t: 'salta', x0: g.x - 600, x1: g.x + 600, z0: g.z - 260, z1: g.z + 260 });
        if (g.stT > .6) { if (!f2 || G.rng() < .6) { gotaSet(g, 'sincorona', { cx: g.x + g.face * -70, cz: g.z }); fxOno('¡MI CORONA!', g.x, 150, g.z, '#ffd84a', 1.4); sfxNo(); } else gotaSet(g, 'idle', { cool: .8 }); } break;
      case 'sincorona': if (g.stT > (f2 ? 2.0 : 2.4)) { gotaSet(g, 'idle', { cool: .9 }); sfxCoge(); } break;
      case 'remolino_av': if (g.stT > .6) { gotaSet(g, 'remolino', { wx: clamp(R.x, Z.x0 + 100, Z.x1 - 100), wz: Z.z1 - 40, hitT: -9 }); enemigoDe(f2 ? 'barro' : 'n', 'rio'); enemigoDe(f2 ? 'barro' : 's', 'rio'); sfxGlub(); } break;
      case 'remolino': { peligro({ t: 'circ', x: g.wx, z: g.wz, r: 80 }); peligro({ t: 'tira', x: g.wx, z: g.wz });
        if (R.alive && R.st !== 'down' && R.st !== 'getup') { const dx = g.wx - R.x, dz = g.wz - R.z, d = Math.hypot(dx, dz) || 1, k = 85 * dt; R.x += dx / d * k; R.z += dz / d * k * .7; zonaLimita(R); }
        if (R.alive && Math.hypot(R.x - g.wx, (R.z - g.wz) * 2.4) < 80 && R.y < 30 && G.t - g.hitT > 1.0 && ramRecibe(R, 5, Math.sign(R.x - g.wx) || 1)) g.hitT = G.t;
        if (g.stT > 3.2) gotaSet(g, 'idle', { cool: 1 }); break; }
      case 'corona_av': if (g.stT > .5) { gotaSet(g, 'corona', { cx0: g.x, cdir: g.dir, cz: g.z, hitR: false }); sfxSwing(2); } break;
      case 'corona': { const u = g.stT / 1.6, cx = g.cx0 + g.cdir * 560 * Math.sin(clamp(u) * PI); g.cx = cx; peligro({ t: 'salta', x0: cx - 70, x1: cx + 70, z0: g.cz - 30, z1: g.cz + 30 });
        if (!g.hitR && R.alive && Math.abs(R.x - cx) < 34 && Math.abs(R.z - g.cz) < 26 && R.y < 50 && ramRecibe(R, 8, g.cdir)) g.hitR = true;
        if (u >= 1) { gotaSet(g, 'idle', { cool: .8 }); sfxCoge(); } break; }
      case 'llamada_av': if (g.stT > .7) { enemigoDe('barro', 'rio'); enemigoDe('barro', 'rio'); fxOno('¡SÚBDITOS!', g.x, 160, g.z, '#e0c09a', 1.2); gotaSet(g, 'idle', { cool: 1.6 }); } break;
    }
  },
  actor(g) { const st = g.st, f = { angry: true, hit: st === 'sincorona' || st === 'muere', wide: st.endsWith('_av') || st === 'corona', talk: st === 'pisoton' || st === 'llamada_av', ph: Math.floor(G.t * 5 + g.ph) % 2 };
    const c = gotaCanvas(f, false, st === 'llamada_av' ? 'barro' : 'agua'), cor = coronaCanvas(), conCorona = st !== 'sincorona' && st !== 'corona' && st !== 'muere';
    const sq = st === 'pisoton_av' ? { sx: 1.15, sy: .85 } : st === 'aterriza' ? { sx: 1.25, sy: .78 } : { sx: 1 + .03 * Math.sin(G.t * 3), sy: 1 - .03 * Math.sin(G.t * 3) };
    return jefePose(g, c, { ...sq, antes: () => { if (st === 'remolino') remolinoRey(g); },
      despues: () => { const hy = g.y + 58 * g.k * sq.sy;
        if (conCorona) spritePose(cor, g.x, hy - 4, g.z + .1, { k: 1.4, foot: 9, rot: Math.sin(G.t * 3) * .1 });
        else if (st === 'sincorona') spritePose(cor, g.cx, 0, g.cz + 1, { k: 1.4, foot: 9, rot: 1.4 });
        else if (st === 'corona') spritePose(cor, g.cx, 40, g.cz, { k: 1.4, foot: 9, rot: G.t * 20 }); } }); },
};
function remolinoRey(g) { const s = PS(g.wz); ctx.save(); ctx.lineWidth = Math.max(1, 4 * s); for (let k = 0; k < 4; k++) { const a0 = -G.t * 5 + k * 1.6, c = PJ(g.wx, -2, g.wz); ctx.strokeStyle = k % 2 ? 'rgba(230,246,255,.8)' : 'rgba(80,140,200,.8)';
  ctx.beginPath(); ctx.ellipse(c[0], c[1], (40 + k * 30) * s, (16 + k * 12) * s, 0, a0, a0 + 2.6); ctx.stroke(); } ctx.restore(); }
/* la barra del jefe, abajo: su nombre, su lema y su vida (con la fase 2 marcada) */
function hudJefe() {
  const g = G.jefe; if (!g || g.st === 'dead' || g.st === 'entra' || G.cine) return; const D = JEFES[g.j], p = hpx(1), w = Math.round(W * .62), x = Math.round(W / 2 - w / 2), y = Math.round(H * .86);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); txt(D.nombre, x, y - 12 * p, hpx(1.2), '#ffd84a'); txt(D.lema, x + w, y - 10 * p, hpx(.85), 'rgba(255,255,255,.75)', { align: 'r' });
  barra(x, y, w, 5 * p, g.hp / g.hpMax, jefeVul(g) && Math.floor(G.rt * 8) % 2 ? 'rgb(255,250,180)' : 'rgb(240,90,70)', 'rgb(150,30,30)', { seg: 2, fondo: 'rgb(40,16,16)' });
  if (jefeVul(g)) txt('¡AHORA!', x + w / 2, y + 8 * p, hpx(1.1), '#ffffff', { align: 'c' });
  ctx.restore(); T0();
}
