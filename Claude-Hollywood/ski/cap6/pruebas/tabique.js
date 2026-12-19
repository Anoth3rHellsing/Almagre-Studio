/* SKI · capítulo 6 · detrás de la pared y lo que gira (agente E4, ski/src/29_tabique.js): el tabique por dentro (lado y nave, con el travelling), el
   tesoro del Ratón, el rellano que gira como una caja de música, el almacén de pasada y la forja con Brann, en una hoja de contacto, y lo que cuesta.
   uso: SK_TAG=e4 node pruebas/tabique.js [filtro]   → pruebas/out/hoja_tabique[-filtro].png y la tabla de ms por cuadro (mediana de 14)
        FULL=1 guarda cada cuadro (pruebas/out/tab_<n>.png) · PERF=0 no mide · COLS=4 · la prueba «ref» es el almacén del cap. 5 (vara de medir).
   Cada prueba: [rótulo, sitio, opciones de tabPruebaSK, t]. Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const PRUEBAS = require('./tabique.lista.js');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16);
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('carga ')) console.log('  ' + m.text()); });
    if (process.env.CARGA) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.map(([txt, fn]) => [txt, () => { const t0 = performance.now(), r = fn(); const d = performance.now() - t0; if (d > 60) console.log('carga ' + (d / 1000).toFixed(2) + ' s · ' + txt); return r; }]); } catch (e) { } }); });
    const cap = process.env.CAP || 'cap6';
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../../${cap}/dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    if (process.env.PROBE) console.log('probe:', JSON.stringify(await p.evaluate(process.env.PROBE)));
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = sitio === 'ref' ? (tt => almPruebaSK('frascos', tt, o)) : (tt => tabPruebaSK(sitio, tt, o));
        window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 18; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[a.length >> 1], max: a[a.length - 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `tab_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 6 · detrás de la pared y lo que gira (agente E4) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_tabique${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (máx ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
