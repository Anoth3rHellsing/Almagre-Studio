/* =====================================================================
   SKI · CAPÍTULO 12 ½ «PAPEL MOJADO» · LA CABECERA (SKINT): la de siempre, en cartón (la escena 'mesa' de src/carton/60_mesa.js).
   EL FINAL casa con el almacén como en los demás capítulos, por un agujero redondo; aquí, taladrado en la tapa: el papelillo que sale es un confeti.
   Por el agujero se ve sceneMitadSK clavada en su primer cuadro. Si todavía no existe, se ve negro.
   ===================================================================== */
const INT_LZ_SK = {};   /* lo que se ve por el agujero: { c } */
/* pinta una vez el primer cuadro de SKMIT y lo guarda (se hace en la carga, desde 62_tarjeta.js; aquí solo si cambia el tamaño). El cuadro que hubiera en pantalla se deja como estaba */
function intPreparaSK() { const L = INT_LZ_SK; if (L.c && L.c.width === W && L.c.height === H) return L; const copia = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(ctx.canvas, 0, 0); return c; }, antes = copia(), T1 = T_TP, P1 = POS;
  ctx.save(); if (typeof sceneMitadSK === 'function') { T_TP = SKMIT.A; try { sceneMitadSK(SKMIT.A + .001); } catch (e) { console.warn('intro · el agujero: ' + e.message); fill('#000'); } } else fill('#000'); ctx.restore(); T_TP = T1; POS = P1; L.c = copia();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(antes, 0, 0); ctx.restore(); return L; }
function intAgujeroSK(t) { const a = SKINT.cierra + .44, u = Math.max(0, Math.min(1, (t - a) / (SKINT.END - .03 - a))); if (u <= 0) return; const e = u * u * (3 - 2 * u), R0 = H * .036, r = u < .16 ? R0 * (u / .16) : R0 + (Math.hypot(W, H) * .56 - R0) * Math.pow((e - .069) / .931, 1.5), cx = W / 2, cy = H / 2, p = Math.max(2, Math.round(H / 270));
  /* el redondel, en píxeles gordos y con el borde rasgado */
  const borde = (k, col) => { ctx.fillStyle = col; const n = Math.ceil((r + k * p + p) / p); for (let j = -n; j <= n; j++) { const y = j * p, d = (r + k * p) ** 2 - y * y; if (d <= 0) continue; const w = Math.round((Math.sqrt(d) + (hsh(j + 900, 7 + Math.floor(t * 12)) - .5) * p * 1.6) / p) * p; if (w > 0) ctx.fillRect(cx - w, Math.round(cy + y), 2 * w, p); } };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); borde(3.2, 'rgba(74,34,54,.5)'); borde(1.8, 'rgb(250,240,216)');
  const L = intPreparaSK();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); const n = Math.ceil(r / p); for (let j = -n; j <= n; j++) { const y = j * p, d = r * r - y * y; if (d <= 0) continue; const w = Math.round(Math.sqrt(d) / p) * p; if (w > 0) ctx.rect(cx - w, Math.round(cy + y), 2 * w, p); } ctx.clip(); ctx.drawImage(L.c, 0, 0); ctx.restore();
  /* el papelillo que salta */
  if (u > .1 && u < .75) { const q = (u - .1) / .65, x = cx + W * .3 * q, y = cy - H * .9 * q + H * 1.25 * q * q, s = R0 * (1 + q * 1.6), k = Math.cos(q * 17); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = k > 0 ? 'rgb(168,62,70)' : 'rgb(250,240,216)'; const m = Math.ceil(s / p); for (let j = -m; j <= m; j++) { const d = s * s - (j * p) ** 2; if (d <= 0) continue; const w = Math.max(p, Math.round(Math.sqrt(d) * Math.max(.12, Math.abs(k)) / p) * p); ctx.fillRect(Math.round(x - w), Math.round(y + j * p), 2 * w, p); } ctx.restore(); }
  T0(); }
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; CARTON.pinta(t); T0(); intAgujeroSK(t); }
