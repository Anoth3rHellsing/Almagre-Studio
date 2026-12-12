/* SKI · capítulo 4 · el banco del director D3 (54_duelo.js: sceneVentanillasSK y sceneDueloSK). Una sola carga y varias órdenes seguidas:
   uso: SK_TAG=d3 node pruebas/due_banco.js orden [orden…]
     f:T               foto a tamaño real del instante T            → pruebas/out/due_f_<T>.png
     z:T:cx:cy:w       recorte ampliado ×2 centrado en (cx, cy) (fracciones del cuadro) de ancho w (fracción) → pruebas/out/due_z_<T>.png
     h:nombre:t0:t1:paso[:cols[:tw]]   hoja de contacto            → pruebas/out/hoja_due_<nombre>.png
     l:nombre:t1,t2,…[:cols[:tw]]      hoja de contacto de una lista de instantes
     b:t0:t1:paso      barrido de errores de página
     p:T[:T2:paso]     ms de JS por cuadro (12 cuadros seguidos, cuatro pasadas: el mínimo de cada cuadro y de ahí la mediana; con rasterizado forzado) y MB de lienzos distintos dibujados
     d:1 | d:0         cruces de las puntas (depuración del duelo)
     e:archivo.js      evalúa ese archivo en la página y escribe lo que devuelva (JSON)
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const guarda = (nombre, url) => fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64'));
    for (const a of process.argv.slice(2)) { const q = a.split(':'), e0 = errs.length;
      if (q[0] === 'f') { const t = +q[1]; await p.evaluate(t => window.__seek(t, 2), t); await p.screenshot({ path: path.join(out, `due_f_${t.toFixed(2)}.png`) }); }
      else if (q[0] === 'z') { const t = +q[1], cx = +q[2], cy = +q[3], w = +q[4];
        guarda(`due_z_${t.toFixed(2)}.png`, await p.evaluate(({ t, cx, cy, w }) => { window.__seek(t, 2); const cv = document.getElementById('cv'), sw = cv.width * w, sh = sw * 9 / 16, S = document.createElement('canvas'); S.width = 1280; S.height = 720; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
          g.drawImage(cv, Math.max(0, Math.min(cv.width - sw, cv.width * cx - sw / 2)), Math.max(0, Math.min(cv.height - sh, cv.height * cy - sh / 2)), sw, sh, 0, 0, 1280, 720); return S.toDataURL('image/png'); }, { t, cx, cy, w })); }
      else if (q[0] === 'h' || q[0] === 'l') { const nombre = q[1], lista = q[0] === 'l', ta = +q[2], tb = +q[3], paso = +(q[4] || .5), cols = +((lista ? q[3] : q[5]) || 6), tw = +((lista ? q[4] : q[6]) || 320), th = Math.round(tw * 9 / 16), ts = lista ? q[2].split(',').map(Number) : []; if (!lista) for (let t = ta; t <= tb + 1e-6; t += paso) ts.push(+t.toFixed(2));
        guarda(`hoja_due_${nombre}.png`, await p.evaluate(({ ts, cols, tw, th }) => { const rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16); const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
          ts.forEach((t, i) => { window.__seek(t, 1); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2), x + 4, y + 12); }); return S.toDataURL('image/png'); }, { ts, cols, tw, th })); console.log('hoja', nombre, ts.length, 'cuadros'); }
      else if (q[0] === 'b') { const ta = +q[1], tb = +q[2], paso = +(q[3] || .5); let n = 0; const malos = [];
        for (let t = ta; t <= tb + 1e-6; t += paso) { const e1 = errs.length; await p.evaluate(t => window.__seek(t, 0), t); n++; if (errs.length > e1) malos.push(t.toFixed(2)); }
        console.log(`barrido ${ta}–${tb} cada ${paso}: ${n} instantes · con errores: ${malos.length}`, malos.slice(0, 20).join(' ')); }
      else if (q[0] === 'p') { const ts = []; if (q[2]) for (let t = +q[1]; t <= +q[2] + 1e-6; t += +(q[3] || 1)) ts.push(+t.toFixed(2)); else ts.push(+q[1]);
        const r = await p.evaluate(ts => ts.map(t => { window.__seek(t, 2); const P = CanvasRenderingContext2D.prototype, old = P.drawImage, vistos = new Set(); P.drawImage = function (img) { if (img && img.width) vistos.add(img); return old.apply(this, arguments); }; window.__seek(t, 0); P.drawImage = old; let mb = 0; for (const c of vistos) mb += c.width * c.height * 4 / 1048576;
          const N = 12, a = new Array(N).fill(1e9); for (let r = 0; r < 4; r++) for (let k = 0; k < N; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); a[k] = Math.min(a[k], performance.now() - t0); } a.sort((x, y) => x - y); return [t, a[N >> 1], a[N - 1], mb]; }), ts);
        for (const [t, med, max, mb] of r) console.log(`  ${t.toFixed(2).padStart(7)}  ${med.toFixed(1).padStart(5)} ms (máx ${max.toFixed(0)})  ${mb.toFixed(1).padStart(5)} MB${med > 16 ? '  <<<' : ''}`);
        const m = r.map(x => x[1]).sort((x, y) => x - y); console.log(`  mediana ${m[m.length >> 1].toFixed(1)} ms · peor ${m[m.length - 1].toFixed(1)} ms · MB peor ${Math.max(...r.map(x => x[3])).toFixed(1)}`); }
      else if (q[0] === 'd') await p.evaluate(v => { window.__dueDbg = v; }, +q[1]);
      else if (q[0] === 'e') { const src = fs.readFileSync(q.slice(1).join(':'), 'utf8'); console.log(JSON.stringify(await p.evaluate(src), null, 1)); }
      if (errs.length > e0) console.log('  errores en', a, ':', [...new Set(errs.slice(e0))].slice(0, 5).join('\n    '));
    }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
