/* =====================================================================
   TINTA 3D · pruebas · grabar.js
   Corre el motor y la demo en Node con un WebGL2 de mentira que GRABA cada llamada (con sus datos) en un JSON.
   fotogramas.py lo reproduce después en un OpenGL real sin pantalla (Mesa llvmpipe por EGL) y guarda PNG.
   Así se pueden ver fotogramas de verdad sin navegador (en la nube no hay Chromium).
   uso: node grabar.js constantes.json salida.json "0,4.5,8,12" [ancho alto] [estilo|cuadros] [peli]
     tiempos: "0,4.5,8" o un tramo "ini:fin:fps" (todos los cuadros de un vídeo) · salida "-": una línea JSON por llamada a stdout
     peli: demo (por defecto) o la carpeta de otra película de tinta3d (p. ej. corto), cuyo escena.js define
           PELI = { construir(), cuadroGL(t, { w, h, estilo, split }) }
   ===================================================================== */
const fs = require('fs'), path = require('path');
const [, , fConst, fOut, tiempos, ancho = '960', alto = '540', estilo = 'tinta', peli = 'demo'] = process.argv;
const K = JSON.parse(fs.readFileSync(fConst, 'utf8'));
const HW = path.resolve(__dirname, '..');
const flujo = fOut === '-';
let log = []; let nid = 0;
const vacia = () => { if (!flujo || !log.length) return; process.stdout.write(log.map(e => JSON.stringify(e)).join('\n') + '\n'); log = []; };
const ser = a => {
  if (a === null || a === undefined) return null;
  if (ArrayBuffer.isView(a)) return { ta: a.constructor.name, b64: Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64') };
  if (Array.isArray(a)) return { arr: a.map(ser) };
  if (typeof a === 'object') { if (a.__id) return { id: a.__id }; if (a.__loc) return { loc: a.__loc }; return null; }
  return a;
};
const progU = new Map();
const gl = new Proxy(Object.assign({}, K), {
  get(o, k) {
    if (k in o) return o[k];
    if (typeof k !== 'string') return undefined;
    return (...args) => {
      if (/^create/.test(k)) { const id = ++nid; log.push([k, args.map(ser), id]); return { __id: id }; }
      if (k === 'getUniformLocation') { const id = ++nid; log.push([k, args.map(ser), id]); return { __loc: id }; }
      if (k === 'getShaderParameter' || k === 'getProgramParameter') return true;
      if (k === 'checkFramebufferStatus') return K.FRAMEBUFFER_COMPLETE;
      if (k === 'getShaderInfoLog' || k === 'getProgramInfoLog') return '';
      if (k === 'getExtension') return null;
      log.push([k, args.map(ser)]);
      return undefined;
    };
  },
});
const lienzo = { _w: 2, _h: 2, get width() { return this._w; }, set width(v) { this._w = v; log.push(['__lienzo', [this._w, this._h]]); },
  get height() { return this._h; }, set height(v) { this._h = v; log.push(['__lienzo', [this._w, this._h]]); }, getContext: k => k === 'webgl2' ? gl : null };
globalThis.document = { createElement: () => lienzo };
globalThis.location = { search: '' };
const src = fs.readdirSync(path.join(HW, 'src')).filter(f => /^\d\d_.*\.js$/.test(f)).sort().map(f => fs.readFileSync(path.join(HW, 'src', f), 'utf8')).join('\n')
  + '\n' + fs.readFileSync(path.join(HW, peli, 'escena.js'), 'utf8') + '\n;globalThis.T3D = T3D;'
  + (peli === 'demo' ? 'globalThis.MT = MT;' : 'globalThis.PELI = PELI;');
(0, eval)(src);
/* la demo de la montaña no trae PELI: se le pone aquí el mismo contrato */
if (peli === 'demo') globalThis.PELI = (() => { let E; return {
  construir() { E = MT.construir(); },
  cuadroGL(t, o) { const cam = MT.CAM(t), w = MT.caminante(t);
    E.fig.pon({ p: w.p, rumbo: w.rumbo, fase: w.fase, vel: w.vel, t, mira: t > 19.5 ? .12 * T3D.ss(19.5, 21, t) : 0 });
    const fade = Math.max(1 - T3D.ss(0, .9, t), T3D.ss(22.6, 24, t));
    T3D.render(E.esc, cam, t, { w: o.w, h: o.h, estilo: o.estilo, split: o.split, fade, fadeC: [.965, .935, .87], vig: .55,
      foco: T3D.len(T3D.sub(w.p, cam.eye)), apert: cam.plano === 2 || cam.plano === 3 ? .9 : 0 });
    return `plano ${cam.plano + 1} · caminante en ${w.p.map(v => v.toFixed(1))}`; } }; })();
const t0 = Date.now(); PELI.construir();
console.error('escena construida en', Date.now() - t0, 'ms');
const W = +ancho, H = +alto, split = estilo === 'cuadros';
const lista = tiempos.includes(':') ? (() => { const [a, b, f] = tiempos.split(':').map(Number), r = []; for (let i = 0; a + i / f < b - 1e-9; i++) r.push(+(a + i / f).toFixed(5)); return r; })()
  : tiempos.split(',').map(Number);
for (const t of lista) {
  const nota = PELI.cuadroGL(t, { w: W, h: H, estilo: split ? ['tinta', 'acuarela', 'lowpoly', 'natural'] : estilo, split });
  log.push(['__cuadro', [String(t), W, H]]);
  console.error(`t=${t} · ${T3D.G.stats.draws} llamadas · ${Math.round(T3D.G.stats.tris / 1000)} k triángulos` + (nota ? ' · ' + nota : ''));
  vacia();
}
if (flujo) vacia(); else fs.writeFileSync(fOut, JSON.stringify(log));
console.error('grabado →', flujo ? 'stdout' : fOut);
