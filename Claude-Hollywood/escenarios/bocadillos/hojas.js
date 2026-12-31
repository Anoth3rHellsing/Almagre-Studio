/* Hojas de contacto del catálogo de bocadillos (Playwright + Chromium; un solo navegador).
   uso:  python build.py && node hojas.js [--solo=ramiro,copia] [--sin-anim]
   → dist/hojas/h-es-N.png (horizontal 1280×720, línea en castellano), h-en-N.png, v-en-N.png (vertical 720×1280),
     anim-h-N.png y anim-v-N.png (seis momentos por personaje: entra, primera letra, a medias, entera, reposo, sale),
     dist/hojas/medidas.json (ms por cuadro de bocDraw, contraste de cada tinta y errores del barrido). */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const here = __dirname, out = path.join(here, 'dist', 'hojas');
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(out)) if (/\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  await page.goto('file://' + path.join(here, 'dist', 'bocadillos.html'));
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  const ids = arg('solo') ? arg('solo').split(',') : undefined;
  const guarda = async (nombre, o) => { const L = await page.evaluate(o => window.__hoja(o), o); L.forEach((u, i) => fs.writeFileSync(path.join(out, `${nombre}-${i + 1}.png`), Buffer.from(u.split(',')[1], 'base64'))); return L.length; };
  const n = { 'h-es': await guarda('h-es', { modo: 'h', lang: 'es', ids }), 'h-en': await guarda('h-en', { modo: 'h', lang: 'en', ids }), 'v-en': await guarda('v-en', { modo: 'v', lang: 'en', ids }) };
  n['rec-h'] = await guarda('rec-h', { modo: 'h', fase: 'recorte', ids }); n['rec-v'] = await guarda('rec-v', { modo: 'v', fase: 'recorte', ids, lang: 'en', filas: 4 });
  if (!process.argv.includes('--sin-anim')) { n['anim-h'] = await guarda('anim-h', { modo: 'h', fase: 'anim', ids, filas: 10, k: .42 }); n['anim-v'] = await guarda('anim-v', { modo: 'v', fase: 'anim', ids, filas: 8, k: .34, lang: 'en' }); }
  /* barrido: toda la línea de tiempo cada 0,2 s, en los dos formatos */
  const barrido = await page.evaluate(() => { const E = []; for (const [w, h] of [[1280, 720], [720, 1280]]) { bcatTam(w, h); for (let t = 0; t < FILM.DUR; t += .2) { try { FILM.draw(t); } catch (e) { if (E.length < 20) E.push(w + 'x' + h + ' t=' + t.toFixed(1) + ' ' + e); } } } return E; });
  const perfH = await page.evaluate(() => window.__perfBoc({ modo: 'h' })), perfV = await page.evaluate(() => window.__perfBoc({ modo: 'v' })), contraste = await page.evaluate(() => window.__contraste()); const frio = await page.evaluate(() => window.__frioBoc());
  const audio = await page.evaluate(() => { try { auInit(); const E = []; const n0 = AU.ac.currentTime; for (const [te, fn] of AU.EV) { try { fn(n0 + 1); } catch (e) { if (E.length < 10) E.push(te + ' ' + e); } } return { n: AU.EV.length, conTimbre: FILM.bleeps.filter(b => b.timbre).length, errs: E }; } catch (e) { return { err: String(e) }; } });
  const resumen = L => { const m = L.map(r => r.med).sort((a, b) => a - b), x = L.map(r => r.max).sort((a, b) => a - b); return { mediana: m[m.length >> 1], peorMediana: m[m.length - 1], peorMax: x[x.length - 1], peor: L.slice().sort((a, b) => b.med - a.med).slice(0, 5) }; };
  const med = { hojas: n, errores: errs.slice(0, 30), barrido, audio, perf: { horizontal: resumen(perfH), vertical: resumen(perfV), porEstilo: perfH, frio: { mediana: frio[frio.length >> 1].ms, peores: frio.slice(0, 6) } }, contraste: contraste.sort((a, b) => a.ratio - b.ratio) };
  fs.writeFileSync(path.join(out, 'medidas.json'), JSON.stringify(med, null, 1));
  console.log(JSON.stringify({ hojas: n, errores: errs.length, barrido: barrido.length, audio, perfH: resumen(perfH), perfV: resumen(perfV), frio: frio.slice(0, 4), peorContraste: med.contraste.slice(0, 6) }, null, 1));
  await browser.close();
})();
