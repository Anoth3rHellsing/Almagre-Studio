/* SKI · capítulo 5 · el dominó, el montón, el salto y la cara de porcelana (agente E2: ski/src/27_domino.js) en una hoja de contacto, y lo que cuesta.
   uso: SK_TAG=e2 node pruebas/domino.js [filtro]   → pruebas/out/hoja_domino[-filtro].png (1280×720 reducidas) y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/dom_<n>.png) · PERF=0 no mide · COLS=4 · CARGA=1 mide cada paso de la carga
   Cada prueba: [rótulo, caso, opciones (plano, dom: las opciones de la función…), t]. Usa domPruebaSK como window.__prueba.
   Los ms: mediana de 14 cuadros seguidos con el rasterizado forzado (getImageData). Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const PORC = 769.92, CAE = 768.12;
const PRUEBAS = [
  ['ida · SKI apoyado (cruje)', 'ida', { plano: 'general', dom: { apoya: 67.23 } }, 67.4],
  ['ida · se vence (antes del clac)', 'ida', { plano: 'apoyo' }, 71.95],
  ['ida · CLAC: la primera contra la segunda', 'ida', { plano: 'general' }, 72.12],
  ['ida · la ola (tres caídas)', 'ida', { plano: 'domino' }, 73.3],
  ['ida · hacia la niebla', 'ida', { plano: 'domino' }, 75.4],
  ['ida · todas caídas (las etiquetas en el suelo)', 'ida', { plano: 'general' }, 84],
  ['ida · desde arriba', 'ida', { plano: 'alto' }, 74.2],
  ['ida · de canto, sin sala (hacia [1, 0])', 'ida', { plano: 'canto', sala: false, dom: { hacia: [1, 0], x: -300, z: 1000, n: 9 } }, 73.9],
  ['ida · el respaldo (sin el kit de E1)', 'ida', { plano: 'domino', dom: { respaldo: true } }, 73.3],
  ['ida · sin sala y sin kit', 'ida', { plano: 'general', sala: false, dom: { respaldo: true } }, 73.3],
  ['vuelta · llegan de la niebla', 'vuelta', { plano: 'domLlegan' }, 494.3],
  ['vuelta · cada una más grande', 'vuelta', { plano: 'domLlegan' }, 496.9],
  ['vuelta · la penúltima se le viene encima', 'vuelta', { plano: 'domContra' }, 498.5],
  ['vuelta · CLAC1', 'vuelta', { plano: 'domLlegan' }, 498.8],
  ['vuelta · desde arriba, la ola que llega', 'vuelta', { plano: 'domAlto' }, 497.9],
  ['montón · aguanta (10°)', 'vuelta', { plano: 'sujeta', ejes: true }, 500.6],
  ['montón · tras el boing (18°)', 'vuelta', { plano: 'sujeta' }, 504.4],
  ['montón · la otra, volando', 'vuelta', { plano: 'domLlegan' }, 511.2],
  ['montón · la otra, encima (26°)', 'vuelta', { plano: 'domFrente' }, 512.5],
  ['montón · van encajando los puntales', 'vuelta', { plano: 'fila10' }, 524.6],
  ['montón · diez en fila', 'vuelta', { plano: 'fila10' }, 536.5],
  ['montón · CLAC2 (la última)', 'vuelta', { plano: 'fila10' }, 539.1],
  ['montón · los anclajes (listones)', 'vuelta', { plano: 'fila10', listones: true, ejes: true }, 541],
  ['montón · contrapicado', 'vuelta', { plano: 'domContra' }, 541],
  ['montón · desde arriba', 'vuelta', { plano: 'domAlto' }, 541],
  ['montón · de canto, sin sala (desde [−1, 0])', 'vuelta', { plano: 'canto', sala: false, dom: { desde: [-1, 0], x: 300, z: 1000, ski: 9, ancho: 600 } }, 541],
  ['montón · el respaldo (sin el kit)', 'vuelta', { plano: 'domLlegan', dom: { respaldo: true } }, 541],
  ['la nave sola (vara de medir: sin dominó)', 'vuelta', { plano: 'domLlegan', sinDomino: true }, 541],
  ['vara de medir · la nave sola, plano sujeta', 'vuelta', { plano: 'sujeta', sinDomino: true }, 504.4],
  ['vara de medir · tras el boing SIN tiras (el dibujo del kit), plano sujeta', 'vuelta', { plano: 'sujeta', tiras: false }, 504.4],
  ['vara de medir · tras el boing CON tiras, plano sujeta', 'vuelta', { plano: 'sujeta' }, 504.4],
  ['vara de medir · la ola SIN tiras, plano dominó', 'ida', { plano: 'domino', tiras: false }, 73.3],
  ['vara de medir · tras el boing con el respaldo, plano sujeta', 'vuelta', { plano: 'sujeta', dom: { respaldo: true } }, 504.4],
  ['vara de medir · la nave sola, plano fila10', 'vuelta', { plano: 'fila10', sinDomino: true }, 536.5],
  ['vara de medir · diez en fila sin la gente, plano fila10', 'vuelta', { plano: 'fila10', sitios: false }, 536.5],
  ['las baldas vacías solas (vara de medir)', 'ida', { plano: 'domino', sinDomino: true }, 73.3],
  ['levanta · se llevan las de encima', 'levanta', { plano: 'domLlegan' }, 594.4],
  ['levanta · la primera cuadrilla', 'levanta', { plano: 'domLlegan' }, 598.6],
  ['levanta · van por la cuarta', 'levanta', { plano: 'domContra' }, 608.9],
  ['levanta · desde arriba (las de debajo)', 'levanta', { plano: 'domAlto' }, 605.6],
  ['levanta · la última (respaldo de pelusas)', 'levanta', { plano: 'domLlegan', dom: { respaldo: true } }, 625.4],
  ['brilla · empieza', 'brilla', { plano: 'mesa' }, 736.2],
  ['brilla · late y crece', 'brilla', { plano: 'mesa' }, 752],
  ['brilla · se abre (0,6 s)', 'brilla', { plano: 'mesa', islas: true }, 760.1],
  ['brilla · abierto, con dos islas', 'brilla', { plano: 'mesa', islas: true }, 762.4],
  ['brilla · caen', 'brilla', { plano: 'mesa', islas: true }, 768.5],
  ['caída · el túnel', 'caida', { t0: CAE }, CAE + .5],
  ['caída · las florecitas', 'caida', { t0: CAE }, CAE + 1.35],
  ['porcelana · sale del blanco', 'porcelana', { t0: PORC }, PORC + .25],
  ['porcelana · la luna', 'porcelana', { t0: PORC }, PORC + 1.1],
  ['porcelana · tiembla', 'porcelana', { t0: PORC }, PORC + 1.66],
  ['porcelana · CLIC', 'porcelana', { t0: PORC }, PORC + 1.76],
  ['porcelana · los mira', 'porcelana', { t0: PORC }, PORC + 2.6],
  ['porcelana · el final', 'porcelana', { t0: PORC }, PORC + 3.55],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = 480, th = 270;
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('carga ')) console.log('  ' + m.text()); });
    if (process.env.CARGA) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.map(([txt, fn]) => [txt, () => { const t0 = performance.now(), r = fn(); const d = performance.now() - t0; if (d > 60) console.log('carga ' + (d / 1000).toFixed(2) + ' s · ' + txt); return r; }]); } catch (e) { } }); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap5${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, caso, o, t] = lista[i];
      const r = await p.evaluate(({ caso, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = tt => domPruebaSK(caso, tt, o);
        window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 18; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[a.length >> 1], max: a[a.length - 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { caso, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `dom_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 5 · el dominó, el montón, el salto y la cara de porcelana (agente E2) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_domino${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (máx ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
