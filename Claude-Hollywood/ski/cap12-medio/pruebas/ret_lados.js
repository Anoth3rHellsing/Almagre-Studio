/* SKRET · bocadillos que saltan de lado mientras se ven (como bocadillos.js, en pequeño y solo este tramo). uso: SK_TAG=ret node pruebas/ret_lados.js */
const lanza = require('./_lanza.js');
(async () => {
  const { b, p, errs } = await lanza({ w: 320, h: 180 });
  const r = await p.evaluate(() => { CARTON.calidad('baja'); const out = []; for (let i = 0; i < DLG.length; i++) { const d = DLG[i]; if (d.t < SKRET.A || d.t > SKRET.END) continue; const z = d._bn ? DLG[i + 1].t - .12 : d.end + .14, v = [];
    for (let t = d.t - .1; t <= z; t += .06) { __seek(t, 0); const l = (POS[d.who] ?? 0) > H * .5 ? 'arriba' : 'abajo'; if (!v.length || v[v.length - 1][1] !== l) v.push([+t.toFixed(2), l]); } out.push([d.t, d.who, d.txt, v.map(q => q.join(':')).join(' → ')]); } return out; });
  for (const l of r) console.log(l[3].includes('→') ? 'SALTA' : 'ok   ', l.join(' · ')); console.log('errores', errs.length); await b.close();
})();
