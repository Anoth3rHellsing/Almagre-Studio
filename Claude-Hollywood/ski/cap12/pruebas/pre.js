/* SKI · cap. 12 · D37 · «Prestada» y «Otra vez»: hojas de contacto, tiras, cuadros sueltos, coste y repetición.
   uso: SK_TAG=d37 node pruebas/pre.js hoja nombre t0 t1 [paso]     una hoja (out/hoja_pre_<nombre>.png)
        … pre.js tiras [nombre…]                                    seis cuadros por segundo en los momentos clave (TIRAS)
        … pre.js sueltos nombre t1 t2 …                             una hoja con esos instantes
        … pre.js cuadros t1 t2 …                                    a tamaño real, en out/pre_<t>.png (se borran luego)
        … pre.js barrido [paso]                                     las dos escenas enteras, en busca de errores
        … pre.js coste t0 t1 [paso]                                 ms por cuadro (mediana, p90, peor) y los que pasan de 60. REP=3: el mejor de tres pasadas (con la máquina ocupada)
        … pre.js planos                                             por plano: el primer cuadro, el mejor, la mediana y el peor
        … pre.js igual                                              el mismo t da el mismo cuadro, se llegue como se llegue
        … pre.js audio                                              preTiemposSK y lo que la música ha entendido
        … pre.js crudo t1 t2 … (con EXPR='…')                       evalúa EXPR en cada t
   Varias cosas con una sola carga: … pre.js hoja a 16 30 -- tiras -- igual
   De serie no espera a las cargas (cada cosa se hornea al pedirla). MIA=1: con la carga de este módulo. ENTERA=1: con todas (dos minutos).
   COLS (6) y TW (320) como en hojas.js. Mira free -m antes. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const TIRAS = [['sienta', 17.6], ['tapa', 35.7], ['suelo', 36.5], ['suelo2', 37.75], ['alarma', 43.3], ['tropiezo', 72.5], ['alza', 90.42]];
(async () => {
  const E = process.env, tag = E.SK_TAG ? '-' + E.SK_TAG : '', cols = +(E.COLS || 6), tw = +(E.TW || 320), th = Math.round(tw * 9 / 16), lote = process.argv.slice(2).join('\u0001').split('\u0001--\u0001').map(q => q.split('\u0001')), out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const html = path.resolve(__dirname, `../dist/ski-cap12${tag}.html`), tmp = html.replace(/\.html$/, `-pre${process.pid}.html`); let b;
  try {
    if (!E.ENTERA) { const s = fs.readFileSync(html, 'utf8'), c = "typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,"; if (!s.includes(c)) throw new Error('no encuentro la lista de cargas'); fs.writeFileSync(tmp, s.replace(c, E.MIA ? '[], LOAD_SK.filter(q => /prePintaCargaSK/.test(String(q[1]))),' : '[],')); }
    try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), errs = []; p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('consola: ' + m.text().slice(0, 200)); });
    const T0 = Date.now(); await p.goto('file://' + (E.ENTERA ? html : tmp) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga', ((Date.now() - T0) / 1000).toFixed(1), 's'); await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const hoja = async (nombre, ts, rot) => { const url = await p.evaluate(({ ts, cols, tw, th, rot }) => { const S = document.createElement('canvas'); S.width = cols * tw; S.height = Math.ceil(ts.length / cols) * (th + 16); const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
      ts.forEach((t, i) => { window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16), n = t >= SKPRE.A && t < SKOTR.END ? prePlanoSK(t, ...prePlanosSK(t)).n : ''; g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText((rot ? rot[i] : n) + ' ' + t.toFixed(2), x + 4, y + 12); }); return S.toDataURL('image/png'); }, { ts, cols, tw, th, rot }); fs.writeFileSync(path.join(out, `hoja_pre_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length); };
    const rango = (x, y, s) => { const L = []; for (let t = x; t <= y + 1e-6; t += s) L.push(+t.toFixed(3)); return L; };
    for (const [modo, ...a] of lote) {
      if (modo === 'hoja') await hoja(a[0], rango(+a[1], +a[2], +(a[3] || 1.25)));
      if (modo === 'sueltos') await hoja(a[0], a.slice(1).map(Number));
      if (modo === 'tiras') { const L = a.length ? TIRAS.filter(q => a.includes(q[0])) : TIRAS, ts = [], rot = []; for (const [n, t] of L) for (let i = 0; i < 6; i++) { ts.push(+(t + i / 6).toFixed(3)); rot.push(n); } await hoja('tiras', ts, rot); }
      if (modo === 'cuadros') for (const t of a) { await p.evaluate(t => window.__seek(+t, 2), t); fs.writeFileSync(path.join(out, `pre_${t}.png`), await p.screenshot()); }
      if (modo === 'crudo') for (const t of a) console.log(t, await p.evaluate(({ t, e }) => { window.__seek(+t, 2); return JSON.stringify(eval(e)); }, { t, e: E.EXPR }));
      if (modo === 'barrido') { const s = +(a[0] || .25), mal = await p.evaluate(s => { const M = []; let n = 0; for (let t = SKPRE.A; t < SKOTR.END; t += s, n++) { try { window.__seek(t, 0); } catch (e) { M.push(t.toFixed(2) + ' ' + e.message); } } return [n, M]; }, s); console.log('barrido:', mal[0], 'cuadros,', mal[1].length, 'con error', mal[1].slice(0, 5).join(' · ')); }
      if (modo === 'coste') { const r = await p.evaluate(({ ts, n }) => { const R = ts.map(t => [t, 1e9]); for (let k = 0; k < n; k++) R.forEach(q => { const a = performance.now(); window.__seek(q[0], 0); ctx.getImageData(0, 0, 1, 1); q[1] = Math.min(q[1], performance.now() - a); }); return R; }, { ts: rango(+a[0], +a[1], +(a[2] || .1)), n: +(E.REP || 1) }), v = r.map(q => q[1]).sort((x, y) => x - y); console.log('mediana', v[v.length >> 1].toFixed(1), 'p90', v[Math.floor(v.length * .9)].toFixed(1), 'peor', v[v.length - 1].toFixed(1)); console.log('más de 60:', r.filter(q => q[1] > 60).map(q => q[0].toFixed(2) + ':' + q[1].toFixed(0)).join(' ') || 'ninguno'); }
      if (modo === 'planos') console.log(await p.evaluate(() => { const S = []; for (const t0 of [SKPRE.A, SKOTR.A]) { const [L, fin] = prePlanosSK(t0); L.forEach((P, i) => { const a = P[0], b = i + 1 < L.length ? L[i + 1][0] : fin, v = []; for (let k = 0; k < 16; k++) { const t = a + .02 + (b - a - .04) * k / 16, c = performance.now(); window.__seek(t, 0); ctx.getImageData(0, 0, 1, 1); v.push(performance.now() - c); } const u = v.slice(1).sort((x, y) => x - y); S.push(P[1].padEnd(10) + a.toFixed(2) + '–' + b.toFixed(2) + '  primero ' + v[0].toFixed(0) + '  mejor ' + u[0].toFixed(0) + '  mediana ' + u[7].toFixed(0) + '  peor ' + u[14].toFixed(0)); }); } return S.join('\n'); }));
      if (modo === 'audio') console.log(await p.evaluate(() => JSON.stringify({ publico: preTiemposSK(), musica: (({ SKPRE, SKOTR }) => ({ SKPRE, SKOTR }))(m12TiemposSK()) })));
      if (modo === 'igual') { const L = [17.7, 18.3, 20.6, 23, 25, 27.9, 30.2, 31.5, 33.9, 36.9, 38.2, 40, 41.2, 44.2, 45.8, 47, 52.8, 57.5, 60, 63.5, 66, 70.2, 73.1, 75.8, 79.5, 84, 86.4, 90, 91.2, 93, 95.5, 97.5, 100, 102]; const H1 = t => p.evaluate(t => { window.__seek(t, 2); const c = document.getElementById('cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 7; for (let i = 0; i < d.length; i += 3) h = (h * 31 + d[i]) | 0; return h; }, t); const A = []; for (const t of L) A.push(await H1(t)); let mal = 0; for (let i = L.length - 1; i >= 0; i--) { const h = await H1(L[i]); if (h !== A[i]) { mal++; console.log('distinto en', L[i]); } } console.log('mismo t, mismo cuadro:', L.length - mal, 'de', L.length); }
    }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  } finally { if (b) await b.close(); try { fs.unlinkSync(tmp); } catch (e) {} }
})().catch(e => { console.error(e); process.exit(1); });
