/* hoja de sprites: node _pul2_spr.js salida "id|json" …  → out/<salida>.png (cada cuadro a ×5) */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : ''; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  const L = process.argv.slice(3).map(a => { const [id, j] = a.split('|'); return [id, JSON.parse(j)]; });
  const url = await p.evaluate(L => { const C = L.map(([id, f]) => elencoCanvas(id, f)), e = 5, w = Math.max(...C.map(c => c.width)), h = Math.max(...C.map(c => c.height)), cols = Math.min(4, C.length), S = document.createElement('canvas'); S.width = cols * w * e; S.height = Math.ceil(C.length / cols) * h * e;
    const g = S.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#d8b078'; g.fillRect(0, 0, S.width, S.height); C.forEach((c, i) => g.drawImage(c, (i % cols) * w * e, Math.floor(i / cols) * h * e, c.width * e, c.height * e)); return S.toDataURL(); }, L);
  fs.writeFileSync(path.resolve(__dirname, 'out', process.argv[2] + '.png'), Buffer.from(url.split(',')[1], 'base64')); await b.close(); })();
