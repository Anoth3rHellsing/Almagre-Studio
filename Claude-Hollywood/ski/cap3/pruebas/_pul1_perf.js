/* pulido 1: lo que cuesta el suelo de las dunas en cada instante. uso: SK_TAG=pul1 node pruebas/_pul1_perf.js 30 55 … */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); const t0 = Date.now();
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga', ((Date.now() - t0) / 1000).toFixed(1), 's');
  for (const a of process.argv.slice(2)) { const r = await p.evaluate(T => { const tm = (f, n = 25) => { const a = []; for (let i = 0; i < n; i++) { const t0 = performance.now(); f(); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return +a[n >> 1].toFixed(2); };
    if (typeof dunSueloSK !== 'function') { window.__seek(T); return { frame: __perf(T, 20).med }; }
    const orig = window.__dunOrig || (window.__dunOrig = dunSueloSK); let args = null; dunSueloSK = function (p_, sk, hora) { args = [sk, hora, { ...CAM }]; return orig(p_, sk, hora); }; window.__seek(T); dunSueloSK = orig; const r = { t: T }; r.frame = +__perf(T, 20).med.toFixed(1);
    if (!args) return r; window.__seek(T); camSet(args[2]); const L = []; r.sitio = args[0] + '/' + args[1]; r.suelo = tm(() => { L.length = 0; DUN_REN_SK.cam[0] = NaN; orig((z, f) => L.push(f), args[0], args[1]); }); r.capas = L.length; r.tcapas = tm(() => { for (const f of L) f(); });
    const o = DUN_REN_SK; r.put = tm(() => o.g.putImageData(o.im, 0, 0)); r.blit = tm(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(o.c, -12, -12, o.rw * 2, o.rh * 2); ctx.restore(); }); return r; }, +a); console.log(JSON.stringify(r)); }
  if (process.env.EVAL) console.log(JSON.stringify(await p.evaluate(process.env.EVAL)));
  console.log('errores:', errs.length, [...new Set(errs)].slice(0, 5).join(' | ')); await b.close(); })();
