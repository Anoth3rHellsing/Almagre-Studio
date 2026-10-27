/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LAS HERRAMIENTAS DE LA TETERA (I: usar · Q: cambiar)
     · MIGAS EXPLOSIVAS (002)  pan con pólvora de repostería: ¡PUM! en corro (cinco; la Tetera las rellena)
     · FEDORA BUMERÁN (003)    Ramiro lanza el sombrero: sale, da la vuelta y vuelve a su cabeza; pega a la ida y a la vuelta
     · PARAGUAS (004)          mantener I: no le entra nada (ni gotas, ni golpes) mientras le dure el aguante; anda despacio
     · SILBATO DE OLGA (005)   ¡PRRRIT!: las gotas de alrededor se marean un rato; a un jefe le corta lo que estaba preparando
   En cada expediente solo vale el equipo que da la Tetera esa mañana (DIAS[id].equipo), como en la serie; en el tiempo libre
   y después del primer año (modo libre), todas las que tenga. PRG.f.herr: las que tiene; PRG.f.herrSel: la elegida.
   ===================================================================== */
const HERR = {
  migas: { nombre: 'MIGAS EXPLOSIVAS', corto: 'MIGAS', col: '#f0c890' },
  fedora: { nombre: 'FEDORA BUMERÁN', corto: 'FEDORA', col: '#e8d9b0', cd: 1.2 },
  paraguas: { nombre: 'EL PARAGUAS DE LA TETERA', corto: 'PARAGUAS', col: '#ff9a8a' },
  silbato: { nombre: 'EL SILBATO DE OLGA', corto: 'SILBATO', col: '#ffd84a', cd: 7 },
};
const HERR_ORDEN = ['migas', 'fedora', 'paraguas', 'silbato'];
const PARAGUAS = { max: 3, gasto: .55, golpe: .6, carga: .45 };
function darHerramienta(h) { const F = PRG.f; F.herr = F.herr || {}; F.herr[h] = true; if (h === 'migas') { F.migasOK = true; F.migas = Math.max(F.migas || 0, 5); } }
function herrDisponibles() {
  const F = PRG.f, tiene = HERR_ORDEN.filter(h => F.herr && F.herr[h]), hoy = casoHoy();
  return hoy && DIAS[hoy] && !F.final ? tiene.filter(h => DIAS[hoy].equipo.includes(h)) : tiene;
}
function herrActual() { const L = herrDisponibles(); if (!L.length) return null; if (!L.includes(PRG.f.herrSel)) PRG.f.herrSel = L[0]; return PRG.f.herrSel; }
function herrCambia() { const L = herrDisponibles(); if (L.length < 2) { sfxNo(); return; } PRG.f.herrSel = L[(L.indexOf(herrActual()) + 1) % L.length]; sfxTic(2); fxNota(HERR[PRG.f.herrSel].nombre, 1.2); }
const HT = { cd: {}, aguante: PARAGUAS.max };
/* lo de cada paso: el paraguas (mantenido), la fedora en el aire y lo que se pulsa */
function herrTick(R, dt, hit, held) {
  const h = herrActual();
  R.paraguas = h === 'paraguas' && held.miga && HT.aguante > 0 && R.alive && (R.st === 'idle' || R.st === 'walk') && !hit.atk && !hit.jump;
  if (R.paraguas && !R.paraguasYa) sfxParaguas(); R.paraguasYa = R.paraguas;
  HT.aguante = R.paraguas ? Math.max(0, HT.aguante - PARAGUAS.gasto * dt) : Math.min(PARAGUAS.max, HT.aguante + PARAGUAS.carga * dt);
  if (hit.herr) herrCambia();
  if (hit.miga && h && h !== 'paraguas' && R.alive && R.st !== 'down') { if (h === 'migas') lanzaMiga(); else if (G.t >= (HT.cd[h] || 0)) { HT.cd[h] = G.t + HERR[h].cd; h === 'fedora' ? lanzaFedora(R) : pitaSilbato(R); } else sfxNo(); }
  fedoraTick(R, dt);
}
/* ---------- la fedora: sale 430 cm, vuelve a Ramiro (le sigue si se mueve) ---------- */
function lanzaFedora(R) { G.sombrero = { t0: G.t, dir: R.face, z: R.z, x: R.x, y: 46, ida: new Set(), vuelta: new Set() }; sfxFedora(); sfxSwing(1); }
function fedoraTick(R) {
  const S = G.sombrero; if (!S) return; const u = (G.t - S.t0) / 1.0;
  if (u >= 1) { G.sombrero = null; sfxCoge(); return; }
  S.x = R.x + S.dir * 430 * Math.sin(u * PI); S.z = lerp(S.z, R.z, .08); S.rot = G.t * 24;
  const hechos = u < .5 ? S.ida : S.vuelta;
  for (const g of gotaVivas()) { if (hechos.has(g) || !gotaPeleable(g) || Math.abs(g.x - S.x) > gotaW(g) + 30 || Math.abs(g.z - S.z) > 40 || g.y > 100) continue;
    hechos.add(g); fxOno('¡ZUM!', g.x, 70, g.z, '#e8d9b0', .5); impacto(g.x, 40, g.z, 1); gotaRecibe(g, { dmg: 9, kb: 140, pw: 1 }, Math.sign(g.x - R.x) || S.dir, R); }
}
function fedoraActor() { const S = G.sombrero; if (!S) return []; return [{ z: S.z, draw: () => { sombraPx(S.x, S.z, 0, 10, .8); spritePose(fedoraCanvas(), S.x, S.y + Math.sin(S.rot * .2) * 6, S.z, { k: 1.7, foot: 7, rot: Math.sin(S.rot) * .25, sx: Math.cos(S.rot * .5) }); } }]; }
/* ---------- el silbato: marea a las gotas de alrededor; al jefe le corta lo que preparaba ---------- */
function pitaSilbato(R) {
  sfxSilbato(); fxOno('¡PRRRIT!', R.x, 90, R.z, '#ffd84a', 1); sacude(3); G.silbato = { x: R.x, z: R.z, t0: G.t };
  for (const g of gotaVivas()) { if (Math.abs(g.x - R.x) > 420 || Math.abs(g.z - R.z) > 220) continue;
    if (g.v === 'jefe') { if (g.st.endsWith('_av')) { gotaSet(g, 'idle', { cool: 1.4 }); fxOno('¡EH!', g.x, JEFES[g.j].h + 20, g.z, '#ffffff', 1); } continue; }
    if (gotaPeleable(g) && g.st !== 'grabbed') gotaSet(g, 'mareo', { thaw: G.t + 2.6, vx: 0 }); }
}
function silbatoOnda() { const S = G.silbato; if (!S) return; const u = (G.t - S.t0) / .5; if (u >= 1) { G.silbato = null; return; }
  const pts = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU; pts.push(PJ(S.x + Math.cos(a) * 420 * u, -2, S.z + Math.sin(a) * 160 * u)); }
  ctx.strokeStyle = `rgba(255,216,74,${.8 * (1 - u)})`; ctx.lineWidth = Math.max(2, 6 * PS(S.z)); ctx.stroke(pLine(pts)); }
/* las estrellitas de una gota mareada */
function estrellasMareo(x, y, z) { const s = Math.max(2, cellAt(z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const a = G.t * 5 + i * TAU / 3, p = devAt(x + Math.cos(a) * 22, y + Math.sin(a) * 6, z);
  ctx.fillStyle = '#ffe070'; ctx.fillRect(Math.round(p[0] - s), Math.round(p[1] - 2 * s), 2 * s, 4 * s); ctx.fillRect(Math.round(p[0] - 2 * s), Math.round(p[1] - s), 4 * s, 2 * s); } ctx.restore(); T0(); }
/* ---------- el paraguas: rojo con rayas blancas, abierto sobre Ramiro ---------- */
function paraguasDraw(R) { if (!R.paraguas) return; const c = devAt(R.x + R.face * 6, R.y + 80, R.z), r = 46 * PS(R.z) * U, s = Math.max(1, PS(R.z) * U);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(c[0], c[1], r + 2 * s, r * .62 + 2 * s, 0, PI, 0); ctx.fill();
  for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#f4f0e6' : '#d8342c'; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.ellipse(c[0], c[1], r, r * .62, 0, PI + k * PI / 6, PI + (k + 1) * PI / 6); ctx.fill(); }
  ctx.fillStyle = '#3a2a18'; ctx.fillRect(c[0] - s, c[1], 2 * s, r * .9); ctx.fillRect(c[0] - s, c[1] - r * .7, 2 * s, r * .1); ctx.restore(); T0(); }
/* un icono de herramienta en el mundo (para la cinemática de la mañana y el HUD) */
function herrIcono(h, x, y, z, k = 1) {
  if (h === 'fedora') return spritePose(fedoraCanvas(), x, y, z, { k: 1.4 * k, foot: 7, rot: Math.sin(G.rt * 3) * .2 });
  const p = devAt(x, y, z), s = Math.max(2, cellAt(z) * k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (h === 'migas') { ctx.fillStyle = '#d6aa64'; ctx.fillRect(p[0] - 4 * s, p[1] - 3 * s, 8 * s, 6 * s); ctx.fillStyle = '#fae2aa'; ctx.fillRect(p[0] - 4 * s, p[1] - 3 * s, 4 * s, 3 * s); ctx.fillStyle = '#222'; ctx.fillRect(p[0] + 3 * s, p[1] - 6 * s, s, 3 * s); ctx.fillStyle = '#ff9a3a'; ctx.fillRect(p[0] + 3 * s, p[1] - 7 * s, s, s); }
  if (h === 'paraguas') { ctx.fillStyle = '#d8342c'; ctx.beginPath(); ctx.arc(p[0], p[1], 7 * s, PI, 0); ctx.fill(); ctx.fillStyle = '#f4f0e6'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.arc(p[0], p[1], 7 * s, PI * 1.33, PI * 1.66); ctx.fill(); ctx.fillStyle = '#3a2a18'; ctx.fillRect(p[0] - s / 2, p[1], s, 8 * s); }
  if (h === 'silbato') { ctx.fillStyle = '#d8342c'; ctx.fillRect(p[0] - 5 * s, p[1] - 3 * s, 8 * s, 6 * s); ctx.fillRect(p[0] + 3 * s, p[1] - 3 * s, 4 * s, 3 * s); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - 3 * s, p[1] - 2 * s, 2 * s, 2 * s); ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = s; ctx.beginPath(); ctx.arc(p[0] - 5 * s, p[1] + 4 * s, 4 * s, 0, PI); ctx.stroke(); }
  ctx.restore(); T0();
}
/* ---------- en el HUD: la herramienta elegida, lo que le queda (migas, aguante, espera) y «Q» si hay más ---------- */
function hudHerramienta(x, y, p) {
  const h = herrActual(); if (!h) return 0; const L = herrDisponibles(), H_ = HERR[h];
  let s = `${TOUCH ? '' : 'I '}${H_.corto}`; if (h === 'migas') s += ` ${PRG.f.migas}`;
  let w = txt(s, x, y, p, H_.col);
  if (h === 'paraguas' || (H_.cd && G.t < (HT.cd[h] || 0))) { const k = h === 'paraguas' ? HT.aguante / PARAGUAS.max : 1 - ((HT.cd[h] - G.t) / H_.cd); ctx.fillStyle = '#000'; ctx.fillRect(x + w + 3 * p, y + p, 22 * p, 4 * p); ctx.fillStyle = H_.col; ctx.fillRect(x + w + 3 * p, y + p, Math.round(22 * p * clamp(k)), 4 * p); w += 26 * p; }
  if (L.length > 1) w += txt(TOUCH ? ' ⇄' : ' Q', x + w, y, p, 'rgba(255,255,255,.55)');
  return w;
}
