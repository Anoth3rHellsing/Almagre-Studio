/* Mide el volumen: graba 32 s de música con una ráfaga de golpes (mezcla.wav) y solo la música (musica.wav); luego:
   ffmpeg -i mezcla.wav -af ebur128 -f null -   →  objetivo ≈ −15 LUFS integrados, pico ≤ 0,95 */
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + require('path').resolve(__dirname, '../dist/agua-pasada-arcade.html')); await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
  console.log('audioTest', JSON.stringify(await p.evaluate(() => window.__audioTest())));
  for (const [n, fx] of [['mezcla', true], ['musica', false]]) { const r = await p.evaluate(([fx]) => window.__renderAudio(32, fx), [fx]); fs.writeFileSync(n + '.wav', Buffer.from(r.wav, 'base64')); console.log(n, 'pico', r.peak.toFixed(3)); }
  await b.close(); })();
