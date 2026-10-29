/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LA CAJA DE DIÁLOGO (estilo RPG, con la fuente pixel de los escenarios)
   decir([[quién, texto, cara], …], alTerminar): la acción se para mientras alguien habla.
   Las letras salen a 30 por segundo, con un bleep cada dos en la voz del personaje (ELENCO[id].voz).
   Golpe, salto o hablar: completan la línea o pasan a la siguiente. 'narr' es el narrador (sin retrato).
   ===================================================================== */
const DLG = { q: [], i: 0, t0: 0, n: 0, onEnd: null, cps: 30 };
/* la fuente pixel no tiene «», …, — ni comillas tipográficas */
const limpiaTxt = s => s.replace(/…/g, '...').replace(/[«»“”]/g, '"').replace(/[—–]/g, '-').replace(/[‘’]/g, "'");
function decir(lines, onEnd) {
  DLG.q = lines.map(l => Array.isArray(l) ? { who: l[0], txt: limpiaTxt(l[1]), face: l[2] || {} } : { ...l, txt: limpiaTxt(l.txt) });
  DLG.i = 0; DLG.t0 = G.rt; DLG.n = 0; DLG.onEnd = onEnd || null;
}
const enDialogo = () => DLG.q.length > 0;
function dialogoTick() {
  if (!enDialogo()) return;
  const L = DLG.q[DLG.i], n = Math.min(L.txt.length, Math.floor((G.rt - DLG.t0) * DLG.cps));
  for (let k = DLG.n; k < n; k++) if (k % 2 === 0 && L.txt[k] !== ' ' && L.who !== 'narr') sfxBleep(L.who, k);
  DLG.n = n;
  if (INP.hit.act || INP.hit.atk || INP.hit.jump) {
    if (n < L.txt.length) { DLG.t0 = G.rt - (L.txt.length + 1) / DLG.cps; DLG.n = L.txt.length; }
    else { DLG.i++; DLG.t0 = G.rt; DLG.n = 0; if (DLG.i >= DLG.q.length) { DLG.q = []; const f = DLG.onEnd; DLG.onEnd = null; if (f) f(); } }
  }
}
/* el retrato: la cara del elenco (Ramiro: sus filas de arriba, con la gabardina que lleve) */
function retrato(who, face) {
  if (who === 'ramiro') { const c = ramCanvas({ p: 'stand', coat: G.R ? G.R.coat : 'beige', ...face }), bb = gridBox(c); return { c, sx: bb.x0 - 1, sy: 0, sw: 20, sh: 15 }; }
  if (who === 'patito') { const c = patitoCanvas(face), bb = gridBox(c); return { c, sx: bb.x0 - 1, sy: Math.max(0, bb.y0 - 1), sw: bb.x1 - bb.x0 + 2, sh: bb.y1 - bb.y0 + 2 }; }
  if (JEFES[who]) { const c = JEFES[who].cara(face), bb = gridBox(c); return { c, sx: bb.x0, sy: bb.y0, sw: bb.x1 - bb.x0, sh: Math.min(bb.y1 - bb.y0, Math.round((bb.x1 - bb.x0) * .9)) }; }
  const c = elencoFace(who, face); return { c, sx: 0, sy: 0, sw: c.width, sh: c.height };
}
/* el nombre que sale en la caja (los jefes no son del elenco) */
const nombreDe = who => who === 'patito' ? 'PATITO' : who === 'ramiro' ? 'RAMIRO' : JEFES[who] ? JEFES[who].nombre : (ELENCO[who].nombre || who).toUpperCase();
function partirLineas(s, n) { const w = s.split(' '), L = []; let cur = ''; for (const x of w) { if ((cur + ' ' + x).trim().length > n) { L.push(cur.trim()); cur = x; } else cur += ' ' + x; } if (cur.trim()) L.push(cur.trim()); return L; }
function dialogoDraw() { if (enDialogo()) dialogoCaja(DLG.q[DLG.i], DLG.n, Math.floor(G.rt * 3) % 2); }
/* la caja: L = { who, txt, face }, n letras a la vista, flecha de «sigue» (también la usan los subtítulos de las cinemáticas) */
function dialogoCaja(L, n, flechaOn) {
  const p = hpx(1.3), bw = Math.round(W * .84), bh = 48 * p, x0 = Math.round((W - bw) / 2), y0 = Math.round(H - bh - H * .05);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(14,16,26,.92)'; ctx.fillRect(x0, y0, bw, bh); ctx.strokeStyle = L.who === 'narr' ? '#c8b07a' : '#e9e2cf'; ctx.lineWidth = p; ctx.strokeRect(x0 + p / 2, y0 + p / 2, bw - p, bh - p);
  let tx = x0 + 6 * p;
  if (L.who !== 'narr') {
    const R = retrato(L.who, L.face), ph = bh - 12 * p, k = Math.max(1, Math.floor(ph / R.sh)), pw = R.sw * k;
    ctx.fillStyle = 'rgba(60,70,90,.6)'; ctx.fillRect(x0 + 6 * p, y0 + 6 * p, pw, R.sh * k); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(R.c, R.sx, R.sy, R.sw, R.sh, x0 + 6 * p, y0 + 6 * p, pw, R.sh * k);
    tx = x0 + 12 * p + pw;
    const nom = nombreDe(L.who);
    txt(nom, tx, y0 + 5 * p, p, '#ffd84a');
  }
  const cols = Math.floor((x0 + bw - 6 * p - tx) / (6 * p)), vis = L.txt.slice(0, n), lines = partirLineas(L.txt, cols);
  let left = vis.length, yy = y0 + (L.who === 'narr' ? 8 : 17) * p;
  for (const ln of lines) { const s = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; txt(s, tx, yy, p, L.who === 'narr' ? '#e8d9b0' : '#ffffff', { sombra: false }); yy += 11 * p; if (left <= 0) break; }
  if (n >= L.txt.length && flechaOn) txt('▶', x0 + bw - 12 * p, y0 + bh - 14 * p, p, '#ffd84a', { sombra: false });
  ctx.restore(); T0();
}
