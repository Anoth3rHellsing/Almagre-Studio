/* Saca cuadros del elenco pixel (personajes/src/elenco.js) sin navegador.
   Uso: node sprites.js pedidos.json > cuadros.json
   pedidos.json: { "clave": ["id", {opciones}], ... }
   Salida: { "clave": { "w", "h", "nombre", "foot" (x del pie), "rgba": base64 de w*h*4 bytes } }
   frame(o) devuelve la cuadrícula de letras y pal el color de cada letra, así que no hace falta canvas. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', '..', 'personajes', 'src', 'elenco.js'), 'utf8');
const ctx = { console, Math, JSON, Map, Set, Array, Object, Number, String };
vm.createContext(ctx);
/* en las películas el motor define clamp y lerp antes que el elenco */
const motor = 'const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;\nconst lerp = (a, b, t) => a + (b - a) * t;\n';
vm.runInContext(motor + src + '\n;globalThis.__ELENCO = ELENCO;', ctx);
const ELENCO = ctx.__ELENCO;

const pedidos = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = {};
for (const [clave, [id, o]] of Object.entries(pedidos)) {
  const E = ELENCO[id];
  if (!E) throw new Error(`no existe el personaje ${id}`);
  const g = E.frame(o || {}), h = g.length, w = g[0].length, buf = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const col = E.pal[g[y][x]]; if (!col) continue;
    const k = (y * w + x) * 4; buf[k] = col[0]; buf[k + 1] = col[1]; buf[k + 2] = col[2]; buf[k + 3] = col[3] ?? 255;
  }
  out[clave] = { w, h, nombre: E.nombre, foot: E.foot ?? w / 2, rgba: buf.toString('base64') };
}
process.stdout.write(JSON.stringify(out));
