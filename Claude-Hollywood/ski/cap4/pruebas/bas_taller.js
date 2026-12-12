/* SKI · capítulo 4 · el taller de D2 (52_bascula.js): un navegador abierto que recarga el archivo de las escenas sin volver a cargar la película.
   uso: SK_TAG=d2base node pruebas/bas_taller.js <carpeta de trabajos>   (dist/ski-cap4-d2base.html = el capítulo SIN 52_bascula.js)
   Cada trabajo es un JSON en la carpeta (nombre.json → nombre.out): { recarga, fotos: [t…], recorte: [x,y,w,h], hoja: {nombre, ts | t0,t1,paso, cols, tw}, perf: [t…],
   barrido: [t0, t1, paso], eval: 'código', salir }. Las fotos van a pruebas/out/bas_<t>.png. Un solo navegador; ciérralo con {salir: true}. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', dir = process.argv[2], src = path.resolve(__dirname, '../src/52_bascula.js'), out = path.resolve(__dirname, 'out');
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    fs.writeFileSync(path.join(dir, 'listo'), 'carga ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s'); fs.mkdirSync(out, { recursive: true });
    const recarga = async () => { const code = fs.readFileSync(src, 'utf8').replace(/^(const|let) /gm, 'var ');
      return await p.evaluate(code => { try { (0, eval)(code); } catch (e) { return 'ERROR al cargar: ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' '); }
        window.__E = []; window.__prueba = t => { try { (t < SKREC.A ? sceneBasculaSK : sceneRecolectoraSK)(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); }
          catch (e) { DLIST = []; if (window.__E.length < 40) window.__E.push(t.toFixed(2) + ' ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' ')); } }; return 'ok'; }, code); };
    for (;;) { const js = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort(); if (!js.length) { await new Promise(r => setTimeout(r, 250)); continue; }
      const f = js[0], J = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), R = {}; fs.unlinkSync(path.join(dir, f));
      try {
        if (J.recarga) R.recarga = await recarga();
        await p.evaluate(() => { window.__E = []; });
        if (J.eval) R.eval = await p.evaluate(c => { try { return JSON.stringify((0, eval)(c)); } catch (e) { return 'ERROR ' + e.message; } }, J.eval);
        for (const t of J.fotos || []) { const url = await p.evaluate(({ t, rc, zm }) => { window.__seek(t, 2); const cv = document.getElementById('cv'); if (!rc) return cv.toDataURL('image/png');
            const S = document.createElement('canvas'); S.width = rc[2] * zm; S.height = rc[3] * zm; const g = S.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(cv, rc[0], rc[1], rc[2], rc[3], 0, 0, S.width, S.height); return S.toDataURL('image/png'); }, { t, rc: J.recorte || null, zm: J.zoom || 2 });
          fs.writeFileSync(path.join(out, `bas_${t.toFixed(2).padStart(7, '0')}${J.sufijo || ''}.png`), Buffer.from(url.split(',')[1], 'base64')); }
        if (J.hoja) { const h = J.hoja, ts = h.ts || []; if (!h.ts) for (let t = h.t0; t <= h.t1 + 1e-6; t += h.paso || .5) ts.push(+t.toFixed(2)); const cols = h.cols || 6, tw = h.tw || 320, th = Math.round(tw * 9 / 16);
          const url = await p.evaluate(({ ts, cols, tw, th }) => { const rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16); const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
            ts.forEach((t, i) => { window.__seek(t, 1); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2), x + 4, y + 12); }); return S.toDataURL('image/png'); }, { ts, cols, tw, th });
          fs.writeFileSync(path.join(out, `hoja_${h.nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); R.hoja = ts.length; }
        if (J.perf) R.perf = await p.evaluate(ts => ts.map(t => { window.__seek(t, 2); const a = []; for (let k = 0; k < 18; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); return t.toFixed(1) + ': ' + a[a.length >> 1].toFixed(1) + ' (máx ' + a[a.length - 1].toFixed(1) + ')'; }), J.perf);
        if (J.barrido) R.barrido = await p.evaluate(([a, b_, s]) => { let n = 0; for (let t = a; t <= b_; t += s) { window.__seek(t, 0); n++; } return n; }, J.barrido);
        R.errores = (await p.evaluate(() => window.__E)).concat(errs.splice(0));
      } catch (e) { R.fallo = String(e).slice(0, 600); }
      fs.writeFileSync(path.join(dir, f.replace('.json', '.out')), JSON.stringify(R, null, 1));
      if (J.salir) break; }
  } finally { await b.close(); }
})();
