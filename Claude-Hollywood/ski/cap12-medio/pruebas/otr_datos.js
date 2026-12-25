/* SKMAR y SKCAS: las tomas, lo que publican TMK.mar y TMK.cas, y lo que cuesta un cuadro. uso: SK_TAG=otr node pruebas/otr_datos.js */
const lanza = require('./_lanza.js');
(async () => { const { b, p, errs } = await lanza({ w: 1280, h: 720 });
  try { console.log(await p.evaluate(() => { const r = q => Array.isArray(q) ? q.map(r) : typeof q === 'number' ? +q.toFixed(2) : q, sale = o => { const s = {}; for (const k in o) s[k] = r(o[k]); return JSON.stringify(s); };
    const T = CARTON.tomas.filter(q => q.t0 >= SKMAR.A - .1 && q.t0 < SKCAS.END).map((q, i, a) => [r(q.t0), q.nombre, r((a[i + 1] ? a[i + 1].t0 : SKCAS.END) - q.t0)]);
    CARTON.calidad('media'); const C = []; for (let t = SKMAR.A + .5; t < SKCAS.END; t += 3.1) { __seek(t, 2); const v = []; for (let k = 0; k < 4; k++) { const a = performance.now(); __seek(t + k / 60, 0); v.push(performance.now() - a); } v.sort((x, y) => x - y); C.push([r(t), Math.round(v[1])]); }
    return 'tomas ' + T.length + '\n' + T.map(x => x.join(' · ')).join('\n') + '\nmar ' + sale(TMK.mar) + '\ncas ' + sale(TMK.cas) + '\ncoste (dibujo por software) ' + C.map(x => x.join('=')).join(' '); }));
    console.log('errores:', errs.length, errs.slice(0, 3)); } finally { await b.close(); } })();
