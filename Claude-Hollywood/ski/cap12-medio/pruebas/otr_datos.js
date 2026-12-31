/* SKMAR y SKCAS: las tomas, lo que publican TMK.mar y TMK.cas, y lo que cuesta un cuadro. uso: SK_TAG=otr node pruebas/otr_datos.js */
const lanza = require('./_lanza.js');
(async () => { const { b, p, errs } = await lanza({ w: 1280, h: 720 });
  try { console.log(await p.evaluate(() => { const r = q => Array.isArray(q) ? q.map(r) : typeof q === 'number' ? +q.toFixed(2) : q, sale = o => { const s = {}; for (const k in o) s[k] = r(o[k]); return JSON.stringify(s); };
    const T = CARTON.tomas.filter(q => q.t0 >= SKMAR.A - .1 && q.t0 < SKCAS.END).map((q, i, a) => [r(q.t0), q.nombre, r((a[i + 1] ? a[i + 1].t0 : SKCAS.END) - q.t0)]);
    CARTON.calidad('media'); const C = [SKMAR.A + 1, SKMAR.tira + 1, SKMAR.separa + .4, SKMAR.pasa + .8, SKCAS.dragon + 2, SKCAS.sacude + 1.3, SKCAS.cerco + 1.4, SKCAS.pasa + .8].map(t => { const q = CARTON.perf(t, 3); return r(t) + ': ' + Math.round(q.js) + ' ms js, ' + q.llamadas + ' llamadas, ' + q.tris + ' tri'; }); return 'tomas ' + T.length + '\n' + T.map(x => x.join(' · ')).join('\n') + '\nmar ' + sale(TMK.mar) + '\ncas ' + sale(TMK.cas) + '\n' + C.join('\n'); }));
    console.log('errores:', errs.length, errs.slice(0, 3)); } finally { await b.close(); } })();
