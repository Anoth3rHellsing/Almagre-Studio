/* Herramienta de los Expedientes: abre una película del motor en vertical (9:16), vuelca sus diálogos con sus tiempos,
   hace un barrido de errores y saca capturas. Usa el Playwright de Node (viene instalado con Chromium).
   uso:
     node pruebas/vertical.js dist/pelicula.html --dlg                     # lista DLG (t, fin, quién, texto) y capítulos
     node pruebas/vertical.js dist/pelicula.html --cap salida/prefijo 12 40.5 88   # capturas 540×960 en esos segundos
     node pruebas/vertical.js dist/pelicula.html --barrido 0 60 0.5        # __seek cada 0,5 s entre 0 y 60 y cuenta errores
     node pruebas/vertical.js dist/pelicula.html --audio                   # __audioTest() si existe
   Opciones: --w 1080 --h 1920 (por defecto 540×960) · --q "&ap" (parámetros extra de la URL) */
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const a = process.argv.slice(2); const src = path.resolve(a.shift());
  const opt = (k, d) => { const i = a.indexOf(k); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
  const w = +opt('--w', 540), h = +opt('--h', 960), q = opt('--q', '');
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = [];
  pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await pg.goto('file://' + src + '?t=0' + q); await pg.waitForFunction('window.__ready === true', null, { timeout: 600000 });
  await pg.evaluate(() => { const e = document.getElementById('play'); if (e) e.style.display = 'none'; for (const q of document.querySelectorAll('.prog, .hint')) q.style.display = 'none'; });
  const mode = a.shift();
  if (mode === '--dlg') {
    const out = await pg.evaluate(() => { const D = (typeof DLG !== 'undefined' && DLG) || (typeof VERT !== 'undefined' && VERT.D) || []; return { dur: FILM.DUR, ch: FILM.CHAPTERS || [], dlg: D.map(d => [d.t, d.end, d.who, d.txt || d.text || '']) }; });
    console.log('DUR', out.dur.toFixed(1)); console.log('CAPÍTULOS'); for (const [t, n] of out.ch) console.log(' ', t.toFixed(1).padStart(7), n);
    console.log('DIÁLOGOS (inicio, fin, quién, texto)'); for (const [t, e, who, txt] of out.dlg) console.log(' ', (+t).toFixed(1).padStart(7), (e == null ? '?' : (+e).toFixed(1)).padStart(7), String(who).padEnd(10), txt);
  } else if (mode === '--cap') {
    const pre = a.shift(); fs.mkdirSync(path.dirname(path.resolve(pre)), { recursive: true });
    for (const s of a) { const t = +s; await pg.evaluate(t => window.__seek(t), t); await pg.screenshot({ path: `${pre}_${t.toFixed(1).padStart(6, '0')}.png` }); console.log('captura', t.toFixed(1)); }
  } else if (mode === '--barrido') {
    const [t0, t1, dt] = a.map(Number); let n = 0;
    for (let t = t0; t <= t1; t += dt || .5) { await pg.evaluate(t => window.__seek(t, 1), t); n++; }
    console.log('barrido:', n, 'fotogramas,', errs.length, 'errores');
  } else if (mode === '--audio') {
    const r = await pg.evaluate(async () => typeof window.__audioTest === 'function' ? await window.__audioTest() : 'sin __audioTest'); console.log('audio:', JSON.stringify(r).slice(0, 2000));
  }
  if (errs.length) { console.log('ERRORES (' + errs.length + '):'); for (const e of errs.slice(0, 12)) console.log(' ', e.slice(0, 300)); }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
