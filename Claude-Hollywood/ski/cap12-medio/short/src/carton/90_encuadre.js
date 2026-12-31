/* =====================================================================
   SKI · 12 ½ · SHORT · dentro del cartón: los encuadres en vertical, mirar desde otro sitio (CARTON.mira) y la carga de lo que sale
   En vertical, el motor abre el ángulo (hasta 1,9×) y deja ver el 60 % del ancho del plano 16:9. Donde eso no basta, VERT_SKS cambia la cámara de esa toma: nombre → (t, cámara de la toma) → lo que cambia.
   ===================================================================== */
let MIRA_SKS = null;
CARTON_FUERA.mira = c => { MIRA_SKS = c; };
/* correr la cámara sin girarla (dx a la derecha, dy hacia arriba: lo que se ve baja) y acercarla (z) */
const encSKS = (dx, dy, z = 1) => (t, c) => { const f = v3.uni(v3.menos(c.mira, c.ojo)), r = v3.uni(v3.cruz([0, 1, 0], f)), q = p => [p[0] + r[0] * dx, p[1] + dy, p[2] + r[2] * dx]; return { ojo: q(c.ojo), mira: q(c.mira), fov: 2 * Math.atan(Math.tan(c.fov * Math.PI / 360) / z) * 180 / Math.PI }; };
const VERT_SKS = {
  'pise flojito': encSKS(27, 4, .9),                 // que quepa la cabeza de quien habla
  'todo es de papel': encSKS(-6, 6, 1.2),            // menos mesa y menos techo
  'de canto': encSKS(8, 0, 1.04),
  'la fuente de papel de plata': encSKS(-46, 6, 1.08),   // SKI entero, camino de la fuente
  'el reflejo': encSKS(0, 38, 1),                    // que el bocadillo de Grímr no tape la careta
  'suben por detrás': encSKS(8, 0, 1),
  'fam: Pliego solo, y lee sus letreros': encSKS(0, 44, 1.12),
  'fam: le cae la tía': encSKS(0, 14, 1.12),
  'fam: el abuelo': encSKS(0, 38, 1.05),             // la valla del primer plano, más abajo
  'fam: que mi QUÉ': encSKS(0, 26, 1),
  'clac de la mandíbula, y se la palpa': encSKS(0, 16, 1),
};
for (const q of FILM.tomas) { const de = q.camara; q.camara = (t, u, dt) => { const c = typeof de === 'function' ? de(t, u, dt) : de; if (MIRA_SKS) return { ...c, ...MIRA_SKS(t, c) }; const v = W < H * .9 && VERT_SKS[q.nombre]; return v ? { ...c, ...v(t, c) } : c; }; }
/* recortar por adelantado solo lo que sale (las horas las pone 50_short.js, que se carga después: se piden al cargar) */
{ const L = CARTON_FUERA.carga; for (let i = L.length - 1; i >= 0; i--) if (/^Recortando/.test(L[i][0])) L.splice(i, 1);
  if (!/[?&](t|mini)=/.test(location.search)) L.push(['Recortando figuras…', () => { for (const T of TRAMOS_SKS) recorta(T.a, T.b); }]); }
