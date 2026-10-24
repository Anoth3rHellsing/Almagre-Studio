/* =====================================================================
   AGUA PASADA v2 · LA PELEA: ayudas para el beat 'em up (aplastar y estirar sprites, golpes, onomatopeyas, la barra de vida)
   ===================================================================== */
/* un sprite aplastado o estirado desde los pies (sx, sy), con giro (o.rot) y volteo (o.flip) */
function flanAplasta(id, f, x, y, z, sx, sy, o = {}) { if (z - CAM.z < 15) return; const c = elencoCanvas(id, f), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), cx = (c.foot ?? c.width / 2) + .5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); ctx.scale(sx * (o.flip ? -1 : 1), sy); ctx.drawImage(c, -cx * cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
