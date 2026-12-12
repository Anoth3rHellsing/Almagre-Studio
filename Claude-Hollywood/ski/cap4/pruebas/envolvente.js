/* SKI · capítulo 4 · la envolvente de un tramo (para comprobar sin oír: que el vals se para en seco, que el almacén calla, que el ¡POP! abre el oído…):
   renderiza [t0, t1) sin conexión (__renderSong) y, cada `paso` segundos, escribe el nivel (dB RMS) y el «brillo» (la frecuencia media, en Hz: la raíz del
   cociente entre la energía de la derivada y la de la señal). Por defecto, todo menos la voz (window.__soloSK = 'resto': lineal y sin compresor).
   uso: SK_TAG=c node pruebas/envolvente.js 340 350 [0.25]      · TODO=1: la mezcla entera (con voz, compresor y techo) · SOLO=voz: solo la voz
   Antes de abrir el navegador, mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const t0 = +process.argv[2], t1 = +process.argv[3], paso = +(process.argv[4] || .5), sr = 22050; if (!(t1 > t0)) { console.log('uso: node pruebas/envolvente.js t0 t1 [paso]'); return; }
  let b; try { b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--autoplay-policy=no-user-gesture-required'] }); }
  try { const p = await b.newPage({ viewport: { width: 960, height: 540 } }), tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..'));
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    const solo = process.env.TODO ? null : (process.env.SOLO || 'resto'); await p.evaluate(s => { window.__soloSK = s; }, solo);
    const n = await p.evaluate(([a, d, sr]) => window.__renderSong(a, d, sr), [t0, t1 - t0, sr]), chans = [];
    for (let c = 0; c < 2; c++) { const parts = []; for (let i = 0; i < n; i += 400000) parts.push(Buffer.from(await p.evaluate(([c, i, k]) => window.__songChunk(c, i, k), [c, i, Math.min(400000, n - i)]), 'base64'));
      const all = Buffer.concat(parts); chans.push(new Int16Array(all.buffer, all.byteOffset, all.length / 2)); }
    console.log(`${solo || 'todo'} · ${t0}–${t1} s · cada ${paso} s · pico ${(await p.evaluate(() => window.__songPeak)).toFixed(3)}`);
    const w = Math.round(paso * sr); for (let i = 0; i + w <= n; i += w) { let e = 0, d = 0, x0 = (chans[0][i] + chans[1][i]) / 65536; for (let k = i + 1; k < i + w; k++) { const x = (chans[0][k] + chans[1][k]) / 65536; e += x * x; d += (x - x0) * (x - x0); x0 = x; }
      const db = 10 * Math.log10(e / w + 1e-12), hz = e > 1e-9 ? sr / (2 * Math.PI) * Math.sqrt(d / e) : 0;
      console.log(`${(t0 + i / sr).toFixed(2).padStart(7)}  ${db.toFixed(1).padStart(6)} dB  ${String(Math.round(hz)).padStart(5)} Hz  ${'#'.repeat(Math.max(0, Math.round((db + 70) / 2)))}`); }
  } finally { await b.close(); } })();
