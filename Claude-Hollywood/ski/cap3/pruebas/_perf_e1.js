const { chromium } = require('playwright'); const path = require('path');
(async () => { let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
 const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => console.log('ERR', e.message));
 await p.goto('file:///home/user/Claude-Hollywood/Claude-Hollywood/ski/cap3/dist/ski-cap3-e1.html?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 500000 });
 const casos = JSON.parse(process.argv[2]);
 if (process.env.CARGA) console.log(await p.evaluate(() => { for (const k in DUN_SK) if (DUN_SK[k] && typeof DUN_SK[k] === 'object' && !(DUN_SK[k] instanceof HTMLCanvasElement)) { if (['suelo','rejilla','sombra','cielo','telon','lejos'].includes(k)) DUN_SK[k] = {}; else delete DUN_SK[k]; } for (const k of Object.keys(DUN_SITIOS_SK)) delete DUN_SITIOS_SK[k].malla; DUN_CARGA_SK.on = true; return LOAD_SERIE_SK.filter(s => /dunas|sol de la tarde|amanecer|hoguera|oasis|ciudad/.test(s[0])).map(([n, f]) => { const t0 = performance.now(); f(); return n + ' ' + Math.round(performance.now() - t0) + ' ms'; }).join('\n'); }));
 for (const [rot, sitio, o] of casos) { const r = await p.evaluate(({ sitio, o }) => { window.__prueba = tt => dunPruebaSK(sitio, tt, o); window.__seek(20, 2); window.__perf(20, 4); return window.__perf(20, 16).med; }, { sitio, o }); console.log(r.toFixed(1), rot); }
 await b.close(); })();
