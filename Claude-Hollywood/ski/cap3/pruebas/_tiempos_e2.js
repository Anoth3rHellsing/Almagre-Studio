const { chromium } = require('playwright'); const path = require('path');
(async () => { let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    const t0 = Date.now(); await p.goto('file://' + path.resolve('dist/ski-cap3-e2.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 500000 }); console.log('carga', (Date.now() - t0) / 1000);
    const r = await p.evaluate(() => { const T = {}, m = (k, f) => { const a = performance.now(); f(); T[k] = Math.round(performance.now() - a); };
      m('ref N2 1e6', () => { let s = 0; for (let i = 0; i < 1e6; i++) s += N2(i * .01, i * .02); return s; });
      for (const k of Object.keys(VAR_SK)) delete VAR_SK[k]; for (const k of ['PUESTOS', 'EXTRAS', 'FAROLES', 'VELAS', 'TOLDOS', 'CORTINAS']) VARADERO_SK[k].length = 0;
      m('cielo+telon', () => { varCieloPintaSK(); varTelonPintaSK(); }); m('suelo (+calavera, arcos)', varSueloPintaSK); m('piezas', varPiezasPintaSK); m('sala', varCalaveraSalaPintaSK); m('barriga', varBarrigaPintaSK); return T; });
    console.log(r, errs.length ? errs : 'sin errores'); } finally { await b.close(); } })();
