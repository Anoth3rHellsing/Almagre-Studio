/* =====================================================================
   BASE · puente: lo poco que los módulos heredados (acuarela, materiales, diálogos) esperan del motor 2D y aquí no hace falta entero
   ===================================================================== */
const hsh = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/* textura en cm: el pincel g ya dibuja en unidades de mundo; d = px por cm */
function tex(w, h, d = 1.3) { const c = mk(w * d, h * d), g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { c, g, w, h, d }; }
const VERT = { D: null }, portrait = () => W < H * .9;
let CLIP = null;   // lo rellena scripts/video.py al sacar clips
