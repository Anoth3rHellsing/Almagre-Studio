/* COPIA parcial de Claude-Hollywood/escenarios/src/25_vertical.js (la hace sync.py; no se edita aquí) */
/* una caja de pixel art centrada: las nb primeras líneas en grande (el título), el resto en pequeño (la película) */
function clipBox(lines, nb, y, p, cols, a) {
  const sz = i => i < nb ? 2 : 1, w = Math.max(...lines.map((s, i) => s.length * 6 * p * sz(i))) + 16 * p, h = lines.reduce((s, _, i) => s + (i < nb ? 20 : 13) * p, 0) + 12 * p, x = Math.round((W - w) / 2);
  const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a;
  g.fillStyle = 'rgba(0,0,0,.92)'; g.fillRect(x, y, w, h); g.fillStyle = '#fff'; const bd = p * 2; g.fillRect(x, y, w, bd); g.fillRect(x, y + h - bd, w, bd); g.fillRect(x, y, bd, h); g.fillRect(x + w - bd, y, bd, h);
  let yy = y + 7 * p; lines.forEach((s, i) => { pxText(g, s, x + 8 * p, yy, p * sz(i), cols[i] || '#fff'); yy += (i < nb ? 20 : 13) * p; });
  g.restore(); T0();
}
function clipDraw(t) {
  const C = CLIP, v = portrait(), p = Math.max(2, Math.round(Math.min(H / 260, W / (v ? 170 : 300)))), maxc = Math.floor((W * .92 - 16 * p) / (12 * p)), film = C.film ? dlgWrap(C.film, maxc * 2) : [], y = Math.round(H * (v ? .1 : .08));
  if (C.title && t < C.t0 + 3.2) { const L = dlgWrap(C.title.toUpperCase(), maxc); clipBox(L.concat(film), L.length, y, p, L.map(() => '#ffd84a'), clamp((C.t0 + 3.2 - t) / .4)); }
  if (C.t1 && t > C.t1 - 2.4) {
    const L = dlgWrap('EPISODIO COMPLETO', maxc); clipBox(L.concat(film), L.length, y, p, L.map(() => '#7af0d0'), clamp((t - (C.t1 - 2.4)) / .3));
    if (t > C.t1 - .45) fadeTo('#000', (t - (C.t1 - .45)) / .45);
  }
}
