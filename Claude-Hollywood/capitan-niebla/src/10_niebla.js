/* =====================================================================
   CAPITÁN NIEBLA · LA NIEBLA
   · nieblaTexCN(): una textura de niebla pintada una vez (bancos blandos de vapor, más densos abajo), que se repite en x
   · nieblaCapasCN(put_, t, o): niebla con profundidad. Varios velos a distintas z dentro de la lista de profundidad: lo que está
     más lejos queda detrás de más velos y se borra más (un farol a 30 m casi no se ve; un personaje a 6 m, sí). Cada velo lleva
     su trozo de textura que se desplaza con el viento y con paralaje.
     o.k (0…1 densidad), o.col ('r,g,b'), o.z (lista de profundidades), o.drift (cm/s), o.hole (x, z, r: un claro, la estela del
     sombrero o el aire caliente del Barón), o.low (0…1: la niebla pegada al suelo)
   · nieblaPantallaCN(t, k, col): un velo encima de todo (la niebla que pasa por delante de la cámara)
   ===================================================================== */
const NBX = {};
function nieblaTexCN() { if (NBX.tex) return NBX.tex; const w = 1024, h = 256, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(77);
  /* bancos blandos: muchas manchas radiales, más abajo que arriba; se repiten en x (se pintan también desplazadas un ancho) */
  for (let i = 0; i < 260; i++) { const x = r() * w, y = h * (.25 + Math.pow(r(), .7) * .75), R = 30 + r() * 110, a = .05 + r() * .08;
    for (const dx of [-w, 0, w]) { const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, R); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.save(); g.translate(x + dx, y); g.scale(1.8, .7); g.translate(-(x + dx), -y); g.fillRect(x + dx - R, y - R, R * 2, R * 2); g.restore(); } }
  /* que se funda arriba y abajo sin línea */
  g.globalCompositeOperation = 'destination-in'; const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(.3, 'rgba(0,0,0,.8)'); f.addColorStop(.8, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = f; g.fillRect(0, 0, w, h);
  NBX.tex = c; return c; }
/* un velo a la profundidad z: una banda de la textura de niebla (del suelo hacia arriba) y un tono plano debajo */
function tintCN(col) { const T = nieblaTexCN(); return NBX['t' + col] || (NBX['t' + col] = (() => { const c = mk(T.width, T.height), q = c.getContext('2d'); q.drawImage(T, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = `rgb(${col})`; q.fillRect(0, 0, c.width, c.height); return c; })()); }
function veloCN(t, z, k, col, o = {}) { if (k <= .01 || z - CAM.z < 30) return; const holes = (o.holes || []).filter(h => h && h[3] > .01);
  /* con claros: tres pasadas a un tercio, cada una recortada fuera de óvalos de radio creciente (borde blando sin búferes) */
  if (holes.length) { for (let j = 0; j < 3; j++) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, H);
      for (const [hx, hy, hz, a, hr] of holes) { const zz = Math.max(hz, CAM.z + 40), p = toPx(PJ(hx, -hy, zz)), R = (hr ?? 160) * PS(zz) * U * (.55 + .3 * j) * Math.min(1, a * 1.5); if (R < 1) continue; ctx.moveTo(p[0] + R * 1.6, p[1]); ctx.ellipse(p[0], p[1], R * 1.6, R, 0, 0, TAU); }
      ctx.clip('evenodd'); T0(); veloBandaCN(t, z, k / 3, col, o); ctx.restore(); T0(); } return; }
  veloBandaCN(t, z, k, col, o); }
function veloBandaCN(t, z, k, col, o = {}) { const T = nieblaTexCN(), s = PS(z), y0 = PJ(0, 0, z)[1], yTop = PJ(0, -(o.alto ?? 900), z)[1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const top = toPx([0, yTop])[1], bot = toPx([0, y0])[1], hh = Math.max(40, bot - top) * 1.35, tw = T.width * hh / T.height, off = ((t * (o.drift ?? 30) * s * U + z * .37 - CAM.x * s * U) % tw + tw) % tw;
  const g = ctx.createLinearGradient(0, top - hh * .4, 0, bot + hh * .2); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.55, `rgba(${col},${k * .55})`); g.addColorStop(1, `rgba(${col},${k * .75})`);
  ctx.fillStyle = g; ctx.fillRect(0, top - hh * .4, W, H - (top - hh * .4));
  ctx.globalAlpha = Math.min(1, k * 1.4); const tint = tintCN(col); for (let x = -off; x < W; x += tw) ctx.drawImage(tint, x, bot - hh * .85, tw, hh);
  ctx.restore(); T0(); }
/* niebla con profundidad: los velos entran en la lista de profundidad, así lo de detrás queda más borrado */
function nieblaCapasCN(put_, t, o = {}) { const k = o.k ?? 1, col = o.col || '200,206,214', Z = o.z || [520, 900, 1500, 2600, 4400, 8000, 16000];
  Z.forEach((z, i) => { const kz = k * (o.capa ? o.capa(z, i) : 1) * (i === 0 ? .32 : .4); if (z - CAM.z < 60 || kz < .01) return; put_(z + .5, () => veloCN(t, z, kz, col, { drift: (o.drift ?? 30) * (1 + i * .15), alto: o.alto, holes: o.holes })); }); }
/* el velo que pasa por delante de la cámara (bancos que cruzan) */
function nieblaPantallaCN(t, k = .3, col = '200,206,214', o = {}) { if (k <= .01) return; const T = nieblaTexCN(), tint = tintCN(col);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const hh = H * 1.3, tw = T.width * hh / T.height, off = ((t * (o.drift ?? 60) * U + 40) % tw + tw) % tw;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(${col},${k * .25})`); g.addColorStop(1, `rgba(${col},${k * .5})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (tint) { ctx.globalAlpha = Math.min(1, k * 1.2); for (let x = -off; x < W; x += tw) ctx.drawImage(tint, x, H - hh * .9, tw, hh); }
  ctx.restore(); T0(); }
/* el velo de noche (azul) para los decorados que no tienen noche propia (la playa) */
function nocheCN(k = 1, col = [70, 84, 130]) { if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], col, k)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
