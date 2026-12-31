/* SKI · capítulo 3 · los decorados de E2 (Varadero, la calavera y la barriga de la Vieja) en una hoja de contacto, y lo que cuesta cada uno.
   uso: SK_TAG=e2 node pruebas/varadero.js [filtro]    → pruebas/out/hoja_varadero[-filtro].png (1280×720 reducidas) y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/var_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones (plano, ski…), t]. Usa varPruebaSK (ski/src/23_varadero.js) como window.__prueba.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const SKI = (x, z, o = {}) => [x, z, o];
const PRUEBAS = [
  ['varadero · general (desde lo alto)', 'varadero', { plano: 'general' }, 100],
  ['varadero · de frente (desde la duna)', 'varadero', { plano: 'frente', ski: [SKI(-150, -3300)] }, 100],
  ['varadero · de lado', 'varadero', { plano: 'lado' }, 100],
  ['varadero · la duna', 'varadero', { plano: 'duna', ski: [SKI(-200, -2900)], brusca: [[-60, -2860]] }, 100],
  ['varadero · el cartel', 'varadero', { plano: 'cartel', ski: [SKI(-1620, -430)] }, 100],
  ['varadero · la calavera', 'varadero', { plano: 'calavera', ski: [SKI(-200, -500)] }, 100],
  ['varadero · la calle del mercado', 'varadero', { plano: 'calle', ski: [SKI(-60, 2500)] }, 100],
  ['varadero · el mercado (ancho)', 'varadero', { plano: 'mercado' }, 100],
  ['varadero · los puestos', 'varadero', { plano: 'puestos', ski: [SKI(200, 2560)] }, 100],
  ['varadero · el puesto de Tenazas', 'varadero', { plano: 'tenazas', ski: [SKI(-40, 3300)] }, 100],
  ['varadero · de frente al puesto', 'varadero', { plano: 'puesto' }, 100],
  ['varadero · picado sobre los toldos', 'varadero', { plano: 'alto' }, 100],
  ['varadero · contrapicado de los arcos', 'varadero', { plano: 'contra' }, 100],
  ['varadero · la calle (tarde)', 'varadero', { plano: 'calle', hora: 'tarde', ski: [SKI(-60, 2500)] }, 100],
  ['calavera · la oficina', 'calavera', { plano: 'general', ski: [SKI(-120, 760)] }, 160],
  ['calavera · el mostrador', 'calavera', { plano: 'mostrador', ski: [SKI(-120, 760)] }, 160],
  ['calavera · el tablón', 'calavera', { plano: 'tablon' }, 160],
  ['calavera · el mapa', 'calavera', { plano: 'mapa' }, 160],
  ['calavera · la pizarra', 'calavera', { plano: 'pizarra' }, 160],
  ['calavera · las ventanas', 'calavera', { plano: 'ventanas' }, 160],
  ['barriga · oscuro (se encienden las algas)', 'barriga', { plano: 'general', algas: 388.6 }, 389.3],
  ['barriga · general', 'barriga', { plano: 'general', ski: [SKI(-160, 1250)] }, 395],
  ['barriga · lo tragado', 'barriga', { plano: 'cosas', cosas: true }, 395],
  ['barriga · el charco de jugo', 'barriga', { plano: 'charco', ski: [SKI(-160, 1250)] }, 409],
  ['barriga · traga (el suelo corre)', 'barriga', { plano: 'general', traga: 423, ski: [SKI(-160, 1250)] }, 424],
  ['barriga · la campanilla', 'barriga', { plano: 'campanilla' }, 428],
  ['barriga · contrae', 'barriga', { plano: 'fondo', contrae: 430.9 }, 431.3],
  ['barriga · el estornudo', 'barriga', { plano: 'general', contrae: 430.9 }, 435.1],
  ['barriga · la empuñadura', 'barriga', { plano: 'empunadura', cosas: true }, 398],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = 480, th = 270;
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = tt => varPruebaSK(sitio, tt, o);
        window.__seek(t, 2); let pf = null; if (perf) { window.__perf(t, 6); pf = window.__perf(t, 20); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `var_${String(i).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 3 · Varadero, la calavera y la barriga (agente E2) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_varadero${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (máx ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
