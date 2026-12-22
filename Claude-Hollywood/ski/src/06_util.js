/* =====================================================================
   SKI · UTILIDADES DE LA SERIE (las que las películas de Almagre traían de otros módulos que aquí no se cargan)
   fill(col): pinta la pantalla entera · cEnc(x, z, ps, yc, sy, cz, cy): encuadre con la cámara a la altura de los personajes
   (igual que en sin-sustos/src/10_cosas.js; ps = escala en pantalla del sujeto en z, yc = altura del centro del encuadre).
   ===================================================================== */
function fill(col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
const cEnc = (x, z, ps, yc, sy = 40, cz = 0, cy = -80) => ({ x, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps });
