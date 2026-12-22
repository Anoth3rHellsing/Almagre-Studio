/* SKI · capítulo 9 · hojas de la utilería, los insertos, los bocadillos y los primeros planos (agente K13, ../src/16_utileria9.js).
   uso: SK_TAG=k13 node pruebas/utileria9.js [hojas]    hojas: ondas, utileria, insertos, planos, bocadillos (por defecto, todas)
        SOLO=a,b  solo esas viñetas · GRANDE=1  a 1280 × 720 · COSTE=1  mide los ms por cuadro
   Salida en pruebas/out/: hoja_ondas9.png · hoja_utileria9.png · hoja_insertos9.png · hoja_planos9.png · hoja_bocadillos9.png
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'ondas,utileria,insertos,planos,bocadillos').split(','), solo = (process.env.SOLO || '').split(',').filter(Boolean), grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently|ERR_/.test(m.text())) errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap9${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    await p.addScriptTag({ path: path.resolve(__dirname, 'utileria9.escenas.js') });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    for (const parte of partes) { const r = await p.evaluate(({ parte, solo, grande }) => { const ESC = window.__ESC9[parte].filter(e => !solo.length || solo.includes(e[1])); if (!ESC.length) return null;
        const cols = grande ? 1 : ESC.length > 4 ? 3 : 2, tw = grande ? 1280 : 640, th = tw * 9 / 16, rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
        ESC.forEach(([rot, , fn, t], i) => { const T = typeof t === 'function' ? t() : t ?? 1; window.__prueba = fn; window.__seek(T, 1); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20); g.imageSmoothingEnabled = !grande; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot + '  t=' + T.toFixed(2), x + 4, y + 14); });
        window.__prueba = null; return S.toDataURL('image/png'); }, { parte, solo, grande });
      if (!r) continue; const n = `hoja_${parte}9${solo.length ? '_' + solo.slice(0, 2).join('_') : ''}${grande ? '_g' : ''}.png`; fs.writeFileSync(path.join(out, n), Buffer.from(r.split(',')[1], 'base64')); console.log('→', n); }
    if (process.env.COSTE) { const r = await p.evaluate(() => { const R = {}, mide = (fn, T) => { fn(T); fn(T + .01); const v = []; for (let i = 0; i < 15; i++) { const t0 = performance.now(); fn(T + i * .02); ctx.getImageData(0, 0, 1, 1); v.push(performance.now() - t0); } v.sort((a, b) => a - b); return +v[7].toFixed(1); };
        R['(cuadro vacío)'] = mide(() => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }, 1); for (const parte in window.__ESC9) for (const [, k, fn, t] of window.__ESC9[parte]) R[parte + '.' + k] = mide(fn, typeof t === 'function' ? t() : t ?? 1);
        R['carga.fijos'] = UTI_SK.fijo.size; R['sin precargar tras todo (debe ser 0)'] = (() => { const n = [...UTI_SK.ins.keys()].filter(k => /^(pecho|mano\|pecho)/.test(k)); return n.length; })(); UTI_SK.fijo.clear(); UTI_SK.ins.clear(); for (const q of ['papel', 'mano', 'cara', 'pecho']) { const t0 = performance.now(); utiPrecalientaSK(q); R['carga.' + q] = Math.round(performance.now() - t0); } { let b = 0; for (const c of UTI_SK.fijo.values()) if (c && c.width) b += c.width * c.height * 4; R['carga.MB'] = +(b / 1e6).toFixed(1); } return R; }); console.log('COSTE (mediana de 15, ms por cuadro con su fondo y su lectura; carga.* en ms, una vez):', JSON.stringify(r)); }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
