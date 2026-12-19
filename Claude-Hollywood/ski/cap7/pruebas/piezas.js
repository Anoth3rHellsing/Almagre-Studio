/* SKI · capítulo · ¿qué cuesta en este plano? (REGLAS 31: mide por pieza). En el instante T, la mediana de 9 cuadros rasterizados (lee un píxel)
   con la película tal cual y con cada función global de la lista cambiada por una que no pinta nada (devuelve null); alterna base y pieza tres veces
   y se queda con el mínimo de cada una, para que la carga de la máquina pese menos.
   uso: SK_TAG=x node pruebas/piezas.js T fn1 fn2 …   (p. ej. 310 tizCoroSK guaSkiSK+guaTizSK LGT; con + se quitan juntas)   · free -m (más de 3000 libres) antes. */
const { chromium } = require('playwright'); const path = require('path');
(async () => { let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..'));
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    const T = +process.argv[2], fns = process.argv.slice(3);
    const mide = (fn) => p.evaluate(([T, fn]) => { const cx = document.getElementById('cv').getContext('2d'); const L = fn ? fn.split('+') : [], orig = L.map(f => window[f]); L.forEach(f => { window[f] = function () { return null; }; });
      try { window.__seek(T, 2); const v = []; for (let k = 0; k < 9; k++) { const a = performance.now(); window.__seek(T + k / 60, 0); cx.getImageData(0, 0, 1, 1); v.push(performance.now() - a); } v.sort((x, y) => x - y); return v[4]; } catch (e) { return NaN; }
      finally { L.forEach((f, i) => { window[f] = orig[i]; }); } }, [T, fn]);
    for (let k = 0; k < 2; k++) await mide(null);
    const base = []; for (let k = 0; k < 3; k++) base.push(await mide(null)); const b0 = Math.min(...base);
    console.log(`T ${T}: base ${b0.toFixed(1)} ms`);
    for (const fn of fns) { const v = [], w = []; for (let k = 0; k < 3; k++) { w.push(await mide(null)); v.push(await mide(fn)); } const m = Math.min(...v), bb = Math.min(...w);
      console.log(`  sin ${fn.padEnd(18)} ${m.toFixed(1)} ms  (base al lado ${bb.toFixed(1)} · ahorra ${(bb - m).toFixed(1)})`); }
    if (errs.length) console.log('errores (esperables al quitar piezas):', [...new Set(errs)].slice(0, 4).join(' | '));
  } finally { await b.close(); } })();
