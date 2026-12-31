/* SKI · capítulo 7 · la Fragua Honda de E5 (../src/22_fragua.js): la cornisa (abismo y contraplano), la Fragua desde arriba y a ras de suelo,
   todos los encuadres con SKI de vara de medir, el alba 0 · .5 · 1, y lo que cuesta cada vista.
   uso: SK_TAG=e5 timeout 900 node pruebas/fragua.js [filtro]   → pruebas/out/hoja_fragua[-filtro].png y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/fra_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones de fraPruebaSK (plano, ski, brann…, alba, marcas…), t]. Los ms: el mínimo de 20 cuadros (la máquina compartida infla la mediana; también se imprime) con el
   rasterizado forzado (getImageData). Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const S = (x, z, o = {}) => [x, z, o];
const PRUEBAS = [
  ['cornisa · general (alba 0) · marcas', 'cornisa', { plano: 'general', ski: [S(-250, 150)], brann: [S(120, 380)], brusca: [S(-520, 40)], pliego: [S(-420, -120)], marcas: 1 }, 20],
  ['cornisa · silueta (Brann contra el fuego)', 'cornisa', { plano: 'silueta', brann: [S(0, 430, { dir: 1 })], ski: [S(-300, 200)] }, 20.3],
  ['cornisa · grupo', 'cornisa', { plano: 'grupo', ski: [S(-250, 150)], brann: [S(120, 380)], brusca: [S(-520, 40)], pliego: [S(-420, -120)] }, 21],
  ['cornisa · borde (los del borde y la Fragua)', 'cornisa', { plano: 'borde', ski: [S(240, 440)], brann: [S(-150, 410)] }, 22],
  ['cornisa · asoma (SKI al borde)', 'cornisa', { plano: 'asoma', ski: [S(240, 440)] }, 22.5],
  ['cornisa · caravana (la senda) · marcas', 'cornisa', { plano: 'caravana', ski: [S(-250, 150)], marcas: 1 }, 23],
  ['cornisaB · general · marcas', 'cornisaB', { plano: 'general', ski: [S(250, 60)], brusca: [S(620, 0)], pliego: [S(-40, -200)], marcas: 1, ojos: .6 }, 24],
  ['cornisaB · ojos (o.ojos 1)', 'cornisaB', { plano: 'ojos', ojos: 1, ski: [S(-250, 300)] }, 24.4],
  ['cornisaB · tarros · marcas', 'cornisaB', { plano: 'tarros', ski: [S(-1300, 400)], marcas: 1 }, 25],
  ['cornisaB · túnel', 'cornisaB', { plano: 'tunel', ski: [S(1100, 500)] }, 25.5],
  ['cornisaB · grupo (de cara)', 'cornisaB', { plano: 'grupo', ski: [S(250, 60)], brann: [S(-120, -80)], brusca: [S(620, 0)], pliego: [S(-40, -200)] }, 26],
  ['honda · general (alba 0) · marcas', 'honda', { plano: 'general', marcas: 1, lava: 1 }, 30],
  ['honda · general (alba .5)', 'honda', { plano: 'general', alba: .5, lava: 3 }, 30.3],
  ['honda · general (alba 1: el rayo)', 'honda', { plano: 'general', alba: 1, lava: 5 }, 30.6],
  ['honda · picado', 'honda', { plano: 'picado', ski: [S(240, 440)] }, 31],
  ['honda · ciudad', 'honda', { plano: 'ciudad' }, 31.4],
  ['honda · compuerta', 'honda', { plano: 'compuerta', lava: 2 }, 32],
  ['honda · pasarela (alba .5) · marcas', 'honda', { plano: 'pasarela', alba: .5, lava: 3, giro: .2, marcas: 1 }, 32.4],
  ['honda · boca (alba 0)', 'honda', { plano: 'boca' }, 33],
  ['honda · boca (alba 1)', 'honda', { plano: 'boca', alba: 1 }, 33.3],
  ['suelo · general · marcas', 'suelo', { plano: 'general', ski: [S(-1600, 420)], marcas: 1 }, 40],
  ['suelo · baja A', 'suelo', { plano: 'bajaA', ski: [S(-2300, 420, { dir: 1, anim: 'anda' })] }, 40.4],
  ['suelo · baja B', 'suelo', { plano: 'bajaB', ski: [S(-500, 450, { dir: 1, anim: 'anda' })] }, 41],
  ['suelo · baja A→B u .5', 'suelo', { plano: 'bajaA', plano2: 'bajaB', u: .5, ski: [S(-1400, 430, { dir: 1, anim: 'anda' })] }, 41.3],
  ['suelo · puesto (fuelle, vapor)', 'suelo', { plano: 'puesto', ski: [S(140, 640, { dir: -1 })], soplando: true, vapor: 41.2 }, 42],
  ['suelo · puesto2 (de cerca)', 'suelo', { plano: 'puesto2', ski: [S(140, 640, { dir: -1 })] }, 42.4],
  ['suelo · asiento (SKI en el yunque libre)', 'suelo', { plano: 'asiento', ski: [S(330, 700, { dir: -1, anim: 'sentado' })] }, 43],
  ['suelo · pozo (blup)', 'suelo', { plano: 'pozo', ski: [S(-600, 560, { dir: 1 })], blup: 43.3 }, 43.5],
  ['suelo · contra', 'suelo', { plano: 'contra', ski: [S(-1100, 420)] }, 44],
  ['suelo · campana (suena)', 'suelo', { plano: 'campana', campana: 44.2, ski: [S(760, 1300)] }, 45],
  ['suelo · picado (alba .5)', 'suelo', { plano: 'picado', alba: .5, ski: [S(-200, 470)] }, 45.5],
  ['suelo · general (alba 1)', 'suelo', { plano: 'general', alba: 1, ski: [S(-1600, 420)] }, 46],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16);
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap7${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = tt => fraPruebaSK(sitio, tt, o);
        window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 24; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[0], max: a[a.length >> 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `fra_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 7 · la Fragua Honda (agente E5) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_fragua${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (mediana ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
