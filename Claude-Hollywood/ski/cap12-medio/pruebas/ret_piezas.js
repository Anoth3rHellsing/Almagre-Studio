/* SKRET · piezas: cuántas láminas distintas crea la escena en una pasada y si una segunda pasada crea alguna más (no debe). uso: SK_TAG=ret node pruebas/ret_piezas.js */
const lanza = require('./_lanza.js');
(async () => {
  const { b, p, errs } = await lanza({ w: 320, h: 180 });
  const r = await p.evaluate(() => { CARTON.calidad('baja'); let n = 0; const f = Document.prototype.createElement; Document.prototype.createElement = function (q, ...a) { if (String(q).toLowerCase() === 'canvas') n++; return f.call(this, q, ...a); };
    const O = self.OffscreenCanvas; if (O) self.OffscreenCanvas = class extends O { constructor(...a) { super(...a); n++; } };
    const pasa = d => { const a = n, m = []; for (let t = SKRET.A + d; t < SKRET.END; t += 1 / 8) { const c = n; __seek(t, 0); if (n > c) m.push([+t.toFixed(2), n - c]); } return { lienzos: n - a, donde: m.slice(0, 400) }; };
    const x = pasa(0), y = pasa(0); return { primera: x.lienzos, picos: x.donde.sort((a, b) => b[1] - a[1]).slice(0, 8), segunda: y.lienzos, d2: y.donde.slice(0, 12) }; });
  console.log(JSON.stringify(r)); console.log('errores', errs.length, errs.slice(0, 3)); await b.close();
})();
