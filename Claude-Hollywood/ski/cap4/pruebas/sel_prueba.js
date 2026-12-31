/* SKI · capítulo 4 · banco del director D4 (escenas del Sello y Persona): una sola carga para hojas, fotos, barrido y coste.
   uso: SK_TAG=d4 node pruebas/sel_prueba.js orden…   con órdenes
        hoja:NOMBRE:t0:t1:paso[:cols[:ancho]]  → pruebas/out/hoja_sel_NOMBRE.png
        foto:t                                 → pruebas/out/sel_f_<t>.png (1280×720)
        barrido:t0:t1:paso                     → cuenta los instantes con error
        ms:t0:t1:paso                          → mediana de ms de JS por cuadro (18 cuadros seguidos) en cada instante
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const seek = async t => { const e = await p.evaluate(t => { try { window.__seek(t, 2); return null; } catch (e) { return e.message + ' | ' + (e.stack || '').split('\n').slice(1, 4).join(' '); } }, t); if (e) errs.push(`t=${t}: ${e}`); return e; };
    for (const orden of process.argv.slice(2)) { const a = orden.split(':');
      if (a[0] === 'hoja') { const [, nombre, t0, t1, paso, cols = 6, tw = 320] = a, ts = []; for (let t = +t0; t <= +t1 + 1e-6; t += +paso) ts.push(+t.toFixed(2));
        const r = await p.evaluate(({ ts, cols, tw }) => { const th = Math.round(tw * 9 / 16), rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16); const errs = [];
          const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
          ts.forEach((t, i) => { try { window.__seek(t, 2); } catch (e) { errs.push(`t=${t}: ${e.message} | ${(e.stack || '').split('\n').slice(1, 4).join(' ')}`); } const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2), x + 4, y + 12); });
          return { url: S.toDataURL('image/png'), errs }; }, { ts, cols: +cols, tw: +tw });
        errs.push(...r.errs); fs.writeFileSync(path.join(out, `hoja_sel_${nombre}.png`), Buffer.from(r.url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length, 'cuadros'); }
      else if (a[0] === 'foto') { const t = +a[1]; await seek(t); await p.screenshot({ path: path.join(out, `sel_f_${t.toFixed(2).padStart(7, '0')}.png`) }); console.log('foto', t); }
      else if (a[0] === 'barrido') { let n = 0; const malos = []; for (let t = +a[1]; t <= +a[2] + 1e-6; t += +a[3]) { n++; if (await seek(+t.toFixed(3))) malos.push(t.toFixed(2)); } console.log(`barrido: ${n} instantes · con errores: ${malos.length}`, malos.slice(0, 16).join(' ')); }
      else if (a[0] === 'ms') { const r = await p.evaluate(({ t0, t1, paso }) => { const out = [], ctx = document.getElementById('cv').getContext('2d'); for (let t = t0; t <= t1 + 1e-6; t += paso) { try { window.__seek(t, 2); const v = []; for (let k = 0; k < 18; k++) { const a = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); v.push(performance.now() - a); } v.sort((x, y) => x - y); out.push([+t.toFixed(2), +v[9].toFixed(1), +v[17].toFixed(1)]); } catch (e) { out.push([+t.toFixed(2), -1, -1]); } } return out; }, { t0: +a[1], t1: +a[2], paso: +a[3] });
        const peor = r.slice().sort((x, y) => y[1] - x[1]); console.log('ms (mediana) por instante:', r.map(x => `${x[0]}:${x[1]}`).join(' ')); console.log('peores:', peor.slice(0, 10).map(x => `${x[0]} s → ${x[1]} ms (máx ${x[2]})`).join(' · '), '· media', (r.reduce((s, x) => s + x[1], 0) / r.length).toFixed(1)); }
    }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
