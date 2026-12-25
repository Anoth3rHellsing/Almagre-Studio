/* SKI · capítulo 13 · «Hasta cuándo» y «La cadena» (SKHAS y SKCAD), de D48 (src/58_cadena.js).
   uso: SK_TAG=d48 timeout 115 node pruebas/cad.js orden [orden …]   (varias órdenes en una sola carga)
     hoja:nombre:t0:t1[:paso[:cols[:ancho]]]   → pruebas/out/hoja_<nombre>.png, un cuadro cada `paso` s (1,2), 5 columnas de 380
     tira:nombre:t0[:dur[:n[:cols]]]           → n cuadros (6) en dur s (1): los momentos clave
     mira:nombre:t[:t…]                        → esos instantes, a 640 px, de tres en tres
     planos:nombre[:frac[:cols[:ancho]]]       → un cuadro de cada plano, a esa fracción de su duración (.5)
     foto:t[:t…]                               → pruebas/out/cad_<t>.png a 1280 × 720
     coste[:t0:t1[:paso]]                      → ms por cuadro (el mejor de 4 seguidos y el primero tras un salto)
     seguida[:t0:t1[:paso]]                    → de corrido, cada cuadro por primera vez: los tirones (ponla la primera)
     barrido[:t0:t1[:paso]]                    → errores · igual:t[:t…] → el mismo segundo da el mismo cuadro después de saltar
     js:expresión                              → la evalúa en la página
     t puede ser una marca: SKCAD.parte+1.2
   RAPIDA=1: sin la carga (cada cosa se pinta al primer uso); vale para mirar, no para medir · GRIS=1: las hojas, en gris
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', out = path.resolve(__dirname, 'out'), VW = 1280, VH = 720; fs.mkdirSync(out, { recursive: true });
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 }), errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 4).join(' '))); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { if (!/willReadFrequently/.test(m.text())) errs.push('consola: ' + m.text().slice(0, 300)); } });
    const html = path.resolve(__dirname, `../dist/ski-cap13${tag}.html`);
    await p.route('**/*', async r => { if (!r.request().url().startsWith('file:') || !/ski-cap13/.test(r.request().url())) return r.continue(); let h = fs.readFileSync(html, 'utf8'); if (process.env.RAPIDA) h = h.replace(/\nbootFilm\(\);/, '\nFILM.load = FILM.load.slice(-1); bootFilm();'); else h = h.replace(/\nbootFilm\(\);/, '\nFILM.load = FILM.load.map(([a, f]) => [a, () => { const c = performance.now(); f(); (window.__cargas = window.__cargas || []).push([a, Math.round(performance.now() - c)]); }]); bootFilm();'); r.fulfill({ body: h, contentType: 'text/html' }); });
    const c0 = Date.now(); await p.goto('file://' + html + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: +(process.env.ESPERA || 110000) }); console.log('carga', ((Date.now() - c0) / 1000).toFixed(1), 's'); if (process.env.CARGAS) console.log(JSON.stringify(await p.evaluate(() => (window.__cargas || []).sort((a, b) => b[1] - a[1]).slice(0, 25))));
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); const [A, Z] = await p.evaluate(() => [SKHAS.A, SKCAD.END]);
    const hoja = async (nombre, ts, cols, tw) => { const th = Math.round(tw * VH / VW), url = await p.evaluate(({ ts, cols, tw, th, gris }) => { const S = document.createElement('canvas'); S.width = cols * tw; S.height = Math.ceil(ts.length / cols) * (th + 16); const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
        ts.forEach((t, i) => { window.__seek(t, 0); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.imageSmoothingQuality = 'high'; g.filter = gris ? 'grayscale(1)' : 'none'; g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.filter = 'none'; g.fillStyle = '#ddd'; g.fillText(t.toFixed(2) + '  ' + cadNombrePlanoSK(t), x + 4, y + 12); }); return S.toDataURL('image/png'); }, { ts, cols, tw, th, gris: !!process.env.GRIS });
      fs.writeFileSync(path.join(out, `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length, 'cuadros'); };
    for (const o of process.argv.slice(2)) { const [q, ...r] = o.startsWith('js:') ? ['js', o.slice(3)] : o.split(':'), c1 = Date.now(), n = q === 'js' ? [] : await p.evaluate(r => r.map(x => /^SK/.test(x) ? eval(x) : Number(x)), r);
      if (q === 'hoja') { const ts = [], paso = n[3] || 1.2; for (let t = n[1]; t < n[2] - 1e-6; t += paso) ts.push(+t.toFixed(3)); await hoja(r[0], ts, n[4] || 5, n[5] || 380); }
      else if (q === 'tira') { const d = n[2] || 1, k = n[3] || 6; await hoja(r[0], Array.from({ length: k }, (_, i) => +(n[1] + d * i / Math.max(1, k - 1)).toFixed(3)), n[4] || Math.min(k, 6), n[5] || 320); }
      else if (q === 'mira') await hoja(r[0], n.slice(1), Math.min(3, n.length - 1), 640);
      else if (q === 'planos') { const ts = await p.evaluate(f => cadPlanosSK('has').concat(cadPlanosSK('cad')).map(([a], i, L) => +(a + ((L[i + 1] ? L[i + 1][0] : SKCAD.END) - a) * f).toFixed(3)), n[1] || .5); await hoja(r[0], ts, n[2] || 6, n[3] || 320); }
      else if (q === 'foto') for (const t of n) { const url = await p.evaluate(t => { window.__seek(t, 0); return document.getElementById('cv').toDataURL('image/png'); }, t); fs.writeFileSync(path.join(out, `cad_${t.toFixed(2)}.png`), Buffer.from(url.split(',')[1], 'base64')); }
      else if (q === 'coste') { const res = await p.evaluate(([a, z, d]) => { const v = [], m = t => { const c = performance.now(); window.__seek(t, 0); ctx.getImageData(0, 0, 1, 1); return performance.now() - c; }; for (let t = a; t < z; t += d) { const f = m(t); v.push([t, f, Math.min(...[1, 2, 3, 4].map(k => m(t + k / 30)))]); } return v; }, [n[0] || A, n[1] || Z, n[2] || 1.5]); for (const [k, txt] of [[2, 'el mejor de 4 seguidos'], [1, 'el primero tras un salto']]) { const s = res.map(x => x[k]).sort((x, y) => x - y); console.log('coste,', txt + ': mediana', s[s.length >> 1].toFixed(1), '· p95', s[Math.floor(s.length * .95)].toFixed(1), '· peor', s[s.length - 1].toFixed(1), '· más de 30:', res.filter(x => x[k] > 30).map(x => x[0].toFixed(1) + '=' + x[k].toFixed(0)).join(' ')); } }
      else if (q === 'barrido') { const e0 = errs.length, d = n[2] || .25; let k = 0; for (let t = n[0] || A; t < (n[1] || Z); t += 5) k += await p.evaluate(([a, z, d]) => { let k = 0; for (let t = a; t < z; t += d) { window.__seek(t, 0); k++; } return k; }, [t, Math.min(t + 5, n[1] || Z), d]); console.log('barrido:', k, 'cuadros · errores', errs.length - e0); }
      else if (q === 'seguida') { const res = await p.evaluate(([a, z, d]) => { const v = []; for (let t = a; t < z; t += d) { const c = performance.now(); window.__seek(t, 0); ctx.getImageData(0, 0, 1, 1); v.push([t, performance.now() - c, cadNombrePlanoSK(t)]); } return v; }, [n[0] || A, n[1] || Z, n[2] || .1]), s = res.map(x => x[1]).sort((x, y) => x - y); console.log('seguida: mediana', s[s.length >> 1].toFixed(1), '· p95', s[Math.floor(s.length * .95)].toFixed(1), '· más de 60:', res.filter(x => x[1] > 60).map(x => x[0].toFixed(1) + ' ' + x[2] + '=' + x[1].toFixed(0)).join(' · ')); }
      else if (q === 'igual') { const v = await p.evaluate(ts => { const h = t => { window.__seek(t, 0); const d = ctx.getImageData(0, 0, W, H).data; let a = 7; for (let i = 0; i < d.length; i += 5) a = (a * 31 + d[i]) | 0; return a; }; const x = ts.map(h); window.__seek(300, 0); window.__seek(5, 0); return ts.slice().reverse().map(h).reverse().map((v, i) => [+ts[i].toFixed(2), v === x[i]]); }, n); console.log('el mismo cuadro:', v.every(x => x[1]) ? 'sí, los ' + v.length : JSON.stringify(v.filter(x => !x[1]))); }
      else if (q === 'js') console.log(JSON.stringify(await p.evaluate(r[0])));
      if (Date.now() - c1 > 4000) console.log('  ', q, r[0] || '', ((Date.now() - c1) / 1000).toFixed(1), 's'); }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
