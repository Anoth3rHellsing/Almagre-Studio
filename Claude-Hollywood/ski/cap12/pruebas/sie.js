/* SKI · cap. 12 · D38 · «El de siempre» (SKSIE): hojas de contacto, tiras, cuadros sueltos, coste y repetición.
   uso: SK_TAG=d38 node pruebas/sie.js hoja nombre t0 t1 [paso]     una hoja
        … sie.js planos [nombre…]                                   un cuadro al principio, a la mitad y al final de cada plano
        … sie.js tiras [nombre…]                                    seis cuadros en 1 s en los momentos clave (TIRAS)
        … sie.js sueltos nombre t1 t2 …                             una hoja con esos instantes
        … sie.js cuadros t1 t2 …                                    a tamaño real, en out/sie_<t>.png (se borran luego)
        … sie.js coste [t0 t1 paso]                                 ms por cuadro (mediana, peor), y los que pasan de 60. REP=5: el mejor de cinco (con la máquina cargada)
        … sie.js cortes                                             el primer cuadro de cada plano, recién cargada la página (con MIA=1 o ENTERA=1)
        … sie.js igual                                              el mismo t da el mismo cuadro
   Varias cosas con una sola carga: … sie.js planos -- tiras -- igual
   De serie no espera a las cargas. MIA=1: con la de este módulo. ENTERA=1: con todas. COLS (6) y TW (320). Mira free -m antes. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), os = require('os');
const TIRAS = { puntas: ['puntillas', .8], abrigo: ['abrigo', .5], nadie: ['abrigo', 1.3], cama: ['cama', 1.2], runas: ['busca', 0], apaga: ['busca', 2], asoma: ['registro', .4], rie: ['rie', 0], cojea: ['ahiva', .1], otra: ['laotra', .85], canta: ['canta', .2], susto: ['canta', 2], nino: ['boton', .4], barba: ['boton', 1.2], martes: ['piensa', 1.7], no: ['nog', -.2] };
(async () => {
  const E = process.env, tag = E.SK_TAG ? '-' + E.SK_TAG : '', cols = +(E.COLS || 6), tw = +(E.TW || 320), th = Math.round(tw * 9 / 16), lote = process.argv.slice(2).join('\u0001').split('\u0001--\u0001').map(q => q.split('\u0001')), out = path.resolve(__dirname, 'out'), html = path.resolve(__dirname, `../dist/ski-cap12${tag}.html`), tmp = path.join(os.tmpdir(), `sie-${process.pid}.html`);
  if (!E.ENTERA) { const s = fs.readFileSync(html, 'utf8'), c = "typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,"; if (!s.includes(c)) throw new Error('no encuentro la lista de cargas'); fs.writeFileSync(tmp, s.replace(c, E.MIA ? '[], LOAD_SK.filter(q => /sieCargaSK/.test(String(q[1]))),' : '[],')); }
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), errs = []; p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 4).join(' ')));
  const T0 = Date.now(); await p.goto('file://' + (E.ENTERA ? html : tmp) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 110000 }); console.log('carga', ((Date.now() - T0) / 1000).toFixed(1), 's'); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); /* el lienzo de luces nace en el primer cuadro */ await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const S = await p.evaluate(() => SKSIE), PL = await p.evaluate(() => { const L = siePlanosSK(); return L.map((q, i) => [q[1], q[0], i < L.length - 1 ? L[i + 1][0] : SKSIE.END]); });
  const hoja = async (nombre, ts, rot) => { const url = await p.evaluate(({ ts, cols, tw, th, rot }) => { const C = document.createElement('canvas'); C.width = cols * tw; C.height = Math.ceil(ts.length / cols) * (th + 16); const g = C.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, C.width, C.height); g.font = '12px monospace';
      ts.forEach((t, i) => { try { window.__seek(t, 2); window.__seek(t, 2); } catch (e) { setTimeout(() => { throw e; }); } const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText((rot ? rot[i] + ' ' : '') + t.toFixed(2), x + 4, y + 12); }); return C.toDataURL('image/png'); }, { ts, cols, tw, th, rot }); fs.writeFileSync(path.join(out, `hoja_sie_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length); };
  const rango = (x, y, s) => { const L = []; for (let t = x; t <= y + 1e-6; t += s) L.push(+t.toFixed(3)); return L; };
  for (const [modo, ...a] of lote) {
    if (modo === 'hoja') await hoja(a[0], rango(+a[1], +a[2], +(a[3] || 1.25)));
    if (modo === 'sueltos') await hoja(a[0], a.slice(1).map(Number));
    if (modo === 'planos') { const ts = [], rot = []; for (const [n, x, y] of PL) if (!a.length || a.includes(n)) for (const u of [.05, .5, .95]) { ts.push(+(x + (y - x) * u).toFixed(3)); rot.push(n); } await hoja('planos', ts, rot); }
    if (modo === 'tiras') { const ts = [], rot = []; for (const n of a.length ? a : Object.keys(TIRAS)) { const [m, d] = TIRAS[n]; for (let i = 0; i < 6; i++) { ts.push(+(S[m] + d + i / 6).toFixed(3)); rot.push(n); } } await hoja('tiras', ts, rot); }
    if (modo === 'cuadros') for (const t of a) { await p.evaluate(t => { window.__seek(+t, 2); window.__seek(+t, 2); }, t); fs.writeFileSync(path.join(out, `sie_${t}.png`), await p.screenshot()); }
    if (modo === 'crudo') console.log(await p.evaluate(e => JSON.stringify(eval(e)), a.join(' ')));
    if (modo === 'coste') { const r = await p.evaluate(({ ts, rep }) => ts.map(t => { let m = 1e9; for (let i = 0; i < rep; i++) { const c = performance.now(); window.__seek(t, 0); ctx.getImageData(0, 0, 1, 1); m = Math.min(m, performance.now() - c); } return [t, m]; }), { ts: rango(+(a[0] || S.A), +(a[1] || S.END), +(a[2] || .1)), rep: +(E.REP || 1) }), v = r.map(q => q[1]).sort((x, y) => x - y); console.log('mediana', v[v.length >> 1].toFixed(1), 'p90', v[Math.floor(v.length * .9)].toFixed(1), 'peor', v[v.length - 1].toFixed(1), '· más de 60:', r.filter(q => q[1] > 60).map(q => q[0].toFixed(2) + ':' + q[1].toFixed(0)).join(' ') || 'ninguno'); }
    if (modo === 'cortes') console.log((await p.evaluate(PL => PL.map(([n, x]) => { const c = performance.now(); window.__seek(x + .01, 1); ctx.getImageData(0, 0, 1, 1); return n + ':' + (performance.now() - c).toFixed(0); }), PL)).join(' '));
    if (modo === 'igual') { const L = PL.map(q => +(q[1] + (q[2] - q[1]) * .6).toFixed(3)), H1 = t => p.evaluate(t => { window.__seek(t, 2); window.__seek(t, 2); const c = document.getElementById('cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 7; for (let i = 0; i < d.length; i += 3) h = (h * 31 + d[i]) | 0; return h; }, t); const A = []; for (const t of L) A.push(await H1(t)); let mal = 0; for (let i = L.length - 1; i >= 0; i--) if (await H1(L[i]) !== A[i]) { mal++; console.log('distinto en', L[i], PL[i][0]); } console.log('mismo t, mismo cuadro:', L.length - mal, 'de', L.length); }
  }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  } finally { await b.close(); if (fs.existsSync(tmp)) fs.unlinkSync(tmp); }
})();
