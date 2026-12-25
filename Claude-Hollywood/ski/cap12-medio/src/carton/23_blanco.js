/* =====================================================================
   CARTÓN · PÁGINA 4: EN BLANCO. Papel y nada más: solo el grano, y la línea del lomo. Está seca y le da el sol
   ===================================================================== */
const papelB = (g, w, h, c) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${hsh(i, 1) < .5 ? '196,176,150' : '255,255,255'},.12)`; g.fillRect(hsh(i, 2) * w, hsh(i, 3) * h, 5 + hsh(i, 4) * 18, 3); } };
PAGS[4] = { suelo: unaVez(() => M.pinta(1320, 830, (g, w, h) => { papelB(g, w, h, '#f7f2e6'); g.fillStyle = 'rgba(180,160,136,.3)'; g.fillRect(0, 0, w, 10); })), fondo: unaVez(() => M.pinta(1320, 830, (g, w, h) => papelB(g, w, h, '#f4eee0'))) };
/* sol alto y blanco; al atardecer (tardeSK) baja y se pone naranja */
LUCES[4] = t => { const u = clamp(tardeSK(t)); return horaLuz(lerp(11, 18.1, u), { az: lerp(218, 236, u), el: lerp(48, 24, u), k: lerp(.86, .8, u), ambiente: lerp(.66, .6, u), nubes: 0, niebla: { k: .02, col: [226, 214, 200] } }); };
