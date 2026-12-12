/* SKI · capítulo 4 · D4 · de dónde sale el coste: mide un instante quitando cosas (parchea funciones globales en la página; no toca ningún archivo).
   uso: SK_TAG=d4 node pruebas/sel_perf.js t1 t2 … */
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    for (const a of process.argv.slice(2)) { const r = await p.evaluate(t => { const ctx = document.getElementById('cv').getContext('2d');
        const G = window, o = { rep4SerSK: G.rep4SerSK, subastasSK: G.subastasSK, selloSK: G.selloSK, skiSK: G.skiSK, monstruoSK: G.monstruoSK, bocDraw: G.bocDraw };
        const uno = k => { const a = performance.now(); window.__seek(t + (k % 6) / 60, 0); ctx.getImageData(0, 0, 1, 1); return performance.now() - a; };
        const pon = { base: () => { }, sinCaus: () => capa({ causticas: 0 }), sinAgua: () => capa({ agua: 0 }), sinRayos: () => capa({ rayos: 0 }), sin3: () => capa({ causticas: 0, agua: 0, rayos: 0 }), soloDec: () => capa({ items: () => { } }), soloDecSin3: () => capa({ causticas: 0, agua: 0, rayos: 0, items: () => { } }),
          sinPeces: () => { G.rep4SerSK = (pu, tt, id, ...r) => /^pez/.test(id) ? null : o.rep4SerSK(pu, tt, id, ...r); }, sinLuzBorde: () => { G.skiSK = sinLuz(o.skiSK); G.monstruoSK = sinLuz(o.monstruoSK); }, sinBoc: () => { G.bocDraw = () => { }; } };
        const capa = q2 => { G.subastasSK = (pu, tt, q) => o.subastasSK(pu, tt, { ...q, ...q2 }); G.selloSK = (pu, tt, q) => o.selloSK(pu, tt, { ...q, ...q2 }); };
        const sinLuz = f => (pu, tt, ...r) => { const q = r[r.length - 1]; if (q && typeof q === 'object') { r[r.length - 1] = { ...q, luz: undefined, borde: undefined }; } return f(pu, tt, ...r); };
        const quita = () => { for (const k in o) G[k] = o[k]; };
        window.__seek(t, 2); const v = {}; for (const k in pon) v[k] = [];
        for (let r = 0; r < 14; r++) for (const k in pon) { pon[k](); uno(r); v[k].push(uno(r + 1), uno(r + 2)); quita(); }
        const out = {}; for (const k in v) { v[k].sort((x, y) => x - y); out[k] = +v[k][2].toFixed(1) + '/' + v[k][14].toFixed(1); } return out; }, +a); console.log(a, JSON.stringify(r)); }
  } finally { await b.close(); }
})();
