/* SKI · cap. 11 · D31 · «Se te nota» (el guardarropa) y «Si lo supieran todos» (las sombrereras): hojas de contacto, tiras, cuadros sueltos, coste y repetición.
   uso: SK_TAG=d31 node pruebas/not.js hoja nombre t0 t1 [paso]     una hoja
        … not.js tiras                                              seis cuadros por segundo en los momentos clave (TIRAS)
        … not.js cuadros t1 t2 …                                    a tamaño real, en out/not_<t>.png (se borran luego)
        … not.js sueltos nombre t1 t2 …                             una hoja con esos instantes
        … not.js coste t0 t1 [paso]                                 ms por cuadro (mediana, peor), y los que pasan de 60
        … not.js planos                                             por plano: el primer cuadro, el mejor, la mediana y el peor (con la máquina ocupada, vale el mejor)
        … not.js igual                                              el mismo t da el mismo cuadro, se llegue como se llegue
        … not.js crudo t1 t2 … (con EXPR='…')                       evalúa EXPR en cada t
   Varias cosas con una sola carga: … not.js hoja a 116 120 -- tiras -- igual
   COLS (6) y TW (320) como en hojas.js. Mira free -m antes. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const TIRAS = [['brazo', 123.1], ['boca', 126.2], ['estira', 138.55], ['paraguero', 138.95], ['rasga', 158], ['otra', 165.9], ['boton', 734.5], ['ojo', 750.65], ['asiente', 756.1]];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cols = +(process.env.COLS || 6), tw = +(process.env.TW || 320), th = Math.round(tw * 9 / 16), lote = process.argv.slice(2).join('\u0001').split('\u0001--\u0001').map(q => q.split('\u0001')), out = path.resolve(__dirname, 'out');
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), errs = []; p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  const T0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap11${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga', ((Date.now() - T0) / 1000).toFixed(1), 's'); await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const hoja = async (nombre, ts, rot) => { const url = await p.evaluate(({ ts, cols, tw, th, rot }) => { const S = document.createElement('canvas'); S.width = cols * tw; S.height = Math.ceil(ts.length / cols) * (th + 16); const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
      ts.forEach((t, i) => { window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText((rot ? rot[i] + ' ' : '') + t.toFixed(2), x + 4, y + 12); }); return S.toDataURL('image/png'); }, { ts, cols, tw, th, rot }); fs.writeFileSync(path.join(out, `hoja_not_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length); };
  const rango = (x, y, s) => { const L = []; for (let t = x; t <= y + 1e-6; t += s) L.push(+t.toFixed(3)); return L; };
  for (const [modo, ...a] of lote) {
  if (modo === 'hoja') await hoja(a[0], rango(+a[1], +a[2], +(a[3] || 1.25)));
  if (modo === 'sueltos') await hoja(a[0], a.slice(1).map(Number));
  if (modo === 'tiras') { const L = a.length ? TIRAS.filter(q => a.includes(q[0])) : TIRAS, ts = [], rot = []; for (const [n, t] of L) for (let i = 0; i < 6; i++) { ts.push(+(t + i / 6).toFixed(3)); rot.push(n); } await hoja('tiras', ts, rot); }
  if (modo === 'cuadros') for (const t of a) { await p.evaluate(t => window.__seek(+t, 2), t); fs.writeFileSync(path.join(out, `not_${t}.png`), await p.screenshot()); }
  if (modo === 'crudo') for (const t of a) console.log(t, await p.evaluate(({ t, e }) => { window.__seek(+t, 2); return JSON.stringify(eval(e)); }, { t, e: process.env.EXPR }));
  if (modo === 'coste') { const r = await p.evaluate(ts => ts.map(t => { const a = performance.now(); window.__seek(t, 1); ctx.getImageData(0, 0, 1, 1); return [t, performance.now() - a]; }), rango(+a[0], +a[1], +(a[2] || .1))), v = r.map(q => q[1]).sort((x, y) => x - y); console.log('mediana', v[v.length >> 1].toFixed(1), 'p90', v[Math.floor(v.length * .9)].toFixed(1), 'peor', v[v.length - 1].toFixed(1)); console.log('más de 60:', r.filter(q => q[1] > 60).map(q => q[0].toFixed(2) + ':' + q[1].toFixed(0)).join(' ') || 'ninguno'); }
  if (modo === 'planos') { const r = await p.evaluate(() => { const S = []; for (const [L, fin] of [[notPlanosSK(), SKGRD.END], [notTodosPlanosSK(), SKSPR.END]].filter(q => q[1])) L.forEach((P, i) => { const a = P[0], b = i + 1 < L.length ? L[i + 1][0] : fin, v = []; for (let k = 0; k < 16; k++) { const t = a + .02 + (b - a - .04) * k / 16, c = performance.now(); window.__seek(t, 0); ctx.getImageData(0, 0, 1, 1); v.push(performance.now() - c); } const u = v.slice(1).sort((x, y) => x - y); S.push(P[1].padEnd(12) + a.toFixed(2) + '  primero ' + v[0].toFixed(0) + '  mejor ' + u[0].toFixed(0) + '  mediana ' + u[7].toFixed(0) + '  peor ' + u[14].toFixed(0)); }); return S.join('\n'); }); console.log(r); }
  if (modo === 'igual') { const L = [117, 119.8, 123.2, 125, 126.3, 128, 131, 133.5, 139.2, 144, 150, 158, 159.9, 162, 165.9, 711, 714, 717, 724.5, 733, 736, 744, 750.8, 757.3, 764]; const H1 = t => p.evaluate(t => { window.__seek(t, 2); const c = document.getElementById('cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 7; for (let i = 0; i < d.length; i += 3) h = (h * 31 + d[i]) | 0; return h; }, t); const A = []; for (const t of L) A.push(await H1(t)); let mal = 0; for (let i = L.length - 1; i >= 0; i--) { const h = await H1(L[i]); if (h !== A[i]) { mal++; console.log('distinto en', L[i]); } } console.log('mismo t, mismo cuadro:', L.length - mal, 'de', L.length); }
  }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e)); await b.close();
})();
