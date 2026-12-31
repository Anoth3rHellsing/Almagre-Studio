/* SKI · capítulo · prueba de audio (la del capítulo 1, con el veredicto del contrato al final de cada fila):
   (1) dispara todos los eventos de la partitura (__audioTest) y recoge las excepciones;
   (2) renderiza cada escena sin conexión (__renderSong), la guarda en WAV y mide su volumen con ffmpeg (ebur128: LUFS integrados), su pico y
       cuántas muestras pasan de 0,7 (donde empieza el techo suave del máster: si son muchas, el techo está trabajando de limitador);
   (3) con VOZ=1, además: la voz contra el resto. Renderiza la escena dos veces más, solo voz y todo menos la voz (window.__soloSK, lineal y sin
       compresor) y, en cada línea de diálogo, compara la energía (paso alto a 200 Hz) de las dos: dB de voz sobre el resto (mín. y mediana).
   (4) el veredicto de cada escena contra el contrato: −14 LUFS ±1, pico < 0,85 y (con VOZ=1) la voz ≥ 9 dB sobre el resto en la mediana; con
       VOZ=1 también se listan las tres líneas peor servidas (para saber a quién agachar).
   uso: node pruebas/audio.js              (escenas = capítulos de la película; las de más de 120 s, en tramos iguales)
        node pruebas/audio.js 100 160      (un tramo)
        SK_TAG=c (dist/ski-cap8-c.html) · VOZ=1 · Antes de abrir el navegador, mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
function wav(chans, sr) { const n = chans[0].length, buf = Buffer.alloc(44 + n * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { buf.writeInt16LE(chans[0][i], 44 + i * 4); buf.writeInt16LE(chans[1][i], 46 + i * 4); } return buf; }
async function render(p, a, dur, sr, solo) { await p.evaluate(s => { window.__soloSK = s; }, solo || null);
  const n = await p.evaluate(([a, d, sr]) => window.__renderSong(a, d, sr), [a, dur, sr]); const peak = await p.evaluate(() => window.__songPeak), se = await p.evaluate(() => window.__songErr);
  const chans = []; for (let c = 0; c < 2; c++) { const parts = []; for (let i = 0; i < n; i += 400000) { const b64 = await p.evaluate(([c, i, k]) => window.__songChunk(c, i, k), [c, i, Math.min(400000, n - i)]); parts.push(Buffer.from(b64, 'base64')); }
    const all = Buffer.concat(parts); chans.push(new Int16Array(all.buffer, all.byteOffset, all.length / 2)); }
  await p.evaluate(() => { window.__soloSK = null; }); return { chans, peak, se }; }
/* energía (paso alto de un polo a 200 Hz, mezcla de los dos canales) entre las muestras i0 e i1 */
function energia(ch, i0, i1, sr) { const k = Math.exp(-2 * Math.PI * 200 / sr); let y = 0, x0 = 0, s = 0, n = 0; for (let i = Math.max(0, i0 - 2000); i < Math.min(ch[0].length, i1); i++) { const x = (ch[0][i] + ch[1][i]) / 65536; y = k * (y + x - x0); x0 = x; if (i >= i0) { s += y * y; n++; } } return n ? s / n : 0; }
(async () => { let b; try { b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--autoplay-policy=no-user-gesture-required'] }); }
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = []; p.on('pageerror', e => errs.push('ERR ' + e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..'));
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  const test = await p.evaluate(() => window.__audioTest()); console.log('eventos', test.n, 'errores', test.errs.length, JSON.stringify(test.errs.slice(0, 6)));
  let secs; if (process.argv[2]) secs = [[+process.argv[2], +process.argv[3], 'tramo']]; else { const C = await p.evaluate(() => [FILM.CHAPTERS.map(c => c), FILM.DUR]); secs = C[0].map((c, i) => [c[0], (C[0][i + 1] || [C[1]])[0], c[1]]); if (process.env.ESC) { const k = process.env.ESC.split(',').map(Number); secs = secs.filter((_, i) => k.includes(i)); } }   /* ESC=0,3,5: solo esas escenas */
  /* las escenas de más de 120 s, por tramos iguales (el render sin conexión no pasa de 120 s): así se mide todo, también el final de Cotejar */
  secs = secs.flatMap(([a, z, n]) => { const k = Math.ceil((z - a) / 120 - 1e-9); if (k <= 1 || n === 'tramo') return [[a, z, n]]; return Array.from({ length: k }, (_, i) => [a + (z - a) * i / k, a + (z - a) * (i + 1) / k, `${n} ${i + 1}/${k}`]); });
  const DLG = await p.evaluate(() => DLG.filter(d => /[a-záéíóúüñ]/i.test(d.txt)).map(d => [d.t, d.tw ?? 1, d.who]));   /* las líneas sin letras («...») no tienen bleeps */
  for (const [a, bb, nombre] of secs) { const dur = Math.min(bb - a, 120); if (dur < 3) continue; const sr = 22050;
    const R = await render(p, a, dur, sr); let alto = 0; for (const ch of R.chans) for (let i = 0; i < ch.length; i++) if (Math.abs(ch[i]) > 22937) alto++;
    const f = path.join(out, 'sec' + tag + '.wav'); fs.writeFileSync(f, wav(R.chans, sr));
    let lufs = '?'; try { const r = execSync(`ffmpeg -nostats -i "${f}" -af ebur128 -f null - 2>&1`).toString(); const m = r.match(/I:\s+(-?[\d.]+) LUFS/g); if (m) lufs = m[m.length - 1].replace(/I:\s+/, '').replace(' LUFS', ''); } catch (e) { lufs = 'ffmpeg?'; }
    let voz = '', vozMed = null, peores = ''; if (process.env.VOZ) { const L = DLG.filter(([t]) => t >= a && t < a + dur - .5); if (L.length) { const V = await render(p, a, dur, sr, 'voz'), Z = await render(p, a, dur, sr, 'resto');
      const db = L.map(([t, tw, who]) => { const i0 = Math.round((t - a) * sr), i1 = Math.round((t - a + Math.max(.3, tw)) * sr), ev = energia(V.chans, i0, i1, sr), er = energia(Z.chans, i0, i1, sr); return [10 * Math.log10((ev + 1e-12) / (er + 1e-12)), t, who]; }).sort((x, y) => x[0] - y[0]);
      voz = `  voz/resto mín ${db[0][0].toFixed(1)} dB (${db[0][2]} ${db[0][1].toFixed(1)}) · mediana ${db[db.length >> 1][0].toFixed(1)} dB`; vozMed = db[db.length >> 1][0];
      peores = db.slice(0, 3).map(([x, t, w]) => `${w} ${t.toFixed(1)}: ${x.toFixed(1)}`).join(' · '); } }
    const L = parseFloat(lufs), ok = Math.abs(L + 14) <= 1 && R.peak < .85 && (vozMed == null || vozMed >= 9);
    console.log(`${ok ? 'ok ' : 'NO '} ${nombre.padEnd(20)} ${a.toFixed(1).padStart(6)}–${bb.toFixed(1).padEnd(6)} ${lufs.padStart(7)} LUFS  pico ${R.peak.toFixed(3)}  >0,7: ${alto}${R.se.length ? '  ERR ' + R.se.join(' | ') : ''}${voz}`);
    if (peores) console.log(`      las peores: ${peores}`); }
  if (errs.length) console.log('errores de página', [...new Set(errs)].slice(0, 8)); await b.close(); })();
