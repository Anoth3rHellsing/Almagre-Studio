/* SKI · capítulo 4 · los decorados de E1 (el mar de la caída, el fondo con el quiosco, Bajamar y el borde del abismo) en una hoja de
   contacto, con lo que cuesta cada encuadre: ms de JS por cuadro (window.__perf) y MB de lienzos DISTINTOS dibujados en el cuadro.
   OJO con los MB: a partir de ~30 MB de lienzos distintos por cuadro (ancho × alto × 4, sumando texturas, sprites, capas de luz…) el
   cuadro salta de ~8 a ~40 ms. La columna dice cuánto gasta el decorado solo; el resto, hasta ~28, es para el reparto de la escena.
   uso: SK_TAG=e1 node pruebas/bajamar.js [filtro]    → pruebas/out/hoja_bajamar[-filtro].png (1280×720 reducidas) y la tabla
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/baj_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones (plano, ski, puestos…), t]. Usa bajPruebaSK (ski/src/24_bajamar.js) como window.__prueba.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
const path = require('path'), fs = require('fs');
const SKI = (x, z, o = {}) => [x, z, o];
const PRUEBAS = [
  ['mar · ¡CHOF! (la superficie desde abajo)', 'mar', { plano: 'chof', chof: 99.55, ski: [SKI(0, 1500, { p: 230 })] }, 100],
  ['mar · bajo la superficie', 'mar', { plano: 'bajo', ski: [SKI(0, 1500, { p: 700 })], brusca: [[-300, 1650, { p: 640 }]], pliego: [[330, 1560, { p: 780 }]] }, 100],
  ['mar · a media agua', 'mar', { plano: 'medio', ski: [SKI(0, 1500, { p: 1900 })] }, 100],
  ['mar · lo hondo', 'mar', { plano: 'hondo', ski: [SKI(0, 1500, { p: 3700 })] }, 100],
  ['mar · la fila de peces', 'mar', { plano: 'fila' }, 100],
  ['fondo · general', 'fondo', { plano: 'general', ski: [SKI(150, 1385)], brusca: [[-330, 1450]], pliego: [[-90, 1330]] }, 100],
  ['fondo · llegan (se posan: polvo)', 'fondo', { plano: 'llegan', polvo: [{ t: 99.4, x: 150, z: 1385, r: 80 }, { t: 99.6, x: -330, z: 1450, r: 110 }], ski: [SKI(150, 1385)], brusca: [[-330, 1450]] }, 100],
  ['fondo · el quiosco', 'fondo', { plano: 'quiosco', ski: [SKI(150, 1385)] }, 100],
  ['fondo · el cartel del quiosco', 'fondo', { plano: 'cartel' }, 100],
  ['fondo · la ciudad entre las algas', 'fondo', { plano: 'ciudad' }, 100],
  ['fondo · a ras de arena', 'fondo', { plano: 'ras', ski: [SKI(150, 1385)] }, 100],
  ['bajamar · la revelación (entre las algas)', 'bajamar', { plano: 'revelacion' }, 100],
  ['bajamar · la puerta', 'bajamar', { plano: 'puerta', ski: [SKI(-100, 120)], brusca: [[60, 60]] }, 100],
  ['bajamar · la entrada', 'bajamar', { plano: 'entrada', puestos: true }, 100],
  ['bajamar · el cartel', 'bajamar', { plano: 'cartel' }, 100],
  ['bajamar · general (desde lo alto)', 'bajamar', { plano: 'general', puestos: true }, 100],
  ['bajamar · coger número (a pie de calle)', 'bajamar', { plano: 'numero', puestos: true, ski: [SKI(150, 900)] }, 100],
  ['bajamar · la calle de las colas', 'bajamar', { plano: 'calle', puestos: true }, 100],
  ['bajamar · colas en todas direcciones', 'bajamar', { plano: 'colas', puestos: true }, 100],
  ['bajamar · la cola vertical', 'bajamar', { plano: 'vertical', puestos: true }, 100],
  ['bajamar · el dispensador', 'bajamar', { plano: 'dispensador', ski: [SKI(-185, 838)] }, 100],
  ['bajamar · el marcador (17)', 'bajamar', { plano: 'marcador', turno: 17 }, 100],
  ['bajamar · el marcador cambia (18)', 'bajamar', { plano: 'marcador', turno: { n: 18, de: 17, t0: 99.6 } }, 100],
  ['bajamar · el tablón', 'bajamar', { plano: 'tablon', pliego: [[290, 815]] }, 100],
  ['bajamar · el impreso B-12', 'bajamar', { plano: 'papel' }, 100],
  ['bajamar · la ventanilla (la del vistazo)', 'bajamar', { plano: 'ventanilla', puestos: { ventanilla: 9 } }, 100],
  ['bajamar · el rape que ronca', 'bajamar', { plano: 'farola' }, 102.6],
  ['bajamar · la aduana, al fondo de la calle', 'bajamar', { plano: 'aduana', puestos: { calle: 14 } }, 100],
  ['borde · general', 'borde', { plano: 'general', sentado: true, brusca: [[-270, 1240]], pliego: [[-50, 1370]] }, 100],
  ['borde · SKI en la farola', 'borde', { plano: 'ski', sentado: true }, 102.5],
  ['borde · el abismo', 'borde', { plano: 'abismo', sentado: true }, 100],
  ['borde · la ciudad detrás', 'borde', { plano: 'ciudad', sentado: true }, 100],
  ['borde · Brusca pasta', 'borde', { plano: 'brusca', brusca: [[-270, 1240]], pliego: [[-50, 1370]] }, 100],
  ['borde · desde lo alto', 'borde', { plano: 'alto', sentado: true }, 100],
  ['borde · el fondo empieza a brillar', 'borde', { plano: 'general', brilla: 98.4, sentado: true, brusca: [[-270, 1240]], pliego: [[-50, 1370]] }, 100],
  ['borde · brilla del todo', 'borde', { plano: 'general', brilla: 94, sentado: true, brusca: [[-270, 1240]], pliego: [[-50, 1370]] }, 100],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = 480, th = 270;
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), tabla = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf, full }) => {
        window.__prueba = tt => bajPruebaSK(sitio, tt, o);
        window.__seek(t, 2);
        /* los MB de lienzos distintos que se dibujan en un cuadro */
        const P = CanvasRenderingContext2D.prototype, old = P.drawImage, vistos = new Set(); P.drawImage = function (img) { if (img && img.width) vistos.add(img); return old.apply(this, arguments); }; window.__seek(t, 0); P.drawImage = old; let mb = 0; for (const c of vistos) mb += c.width * c.height * 4 / 1048576;
        let pf = null; if (perf) { window.__perf(t, 6); pf = window.__perf(t, 20); } window.__seek(t, 0);
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : '') + `  · ${mb.toFixed(0)} MB`, x + 5, y + 15);
        return { pf, mb, full: full ? document.getElementById('cv').toDataURL('image/png') : null };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0', full: !!process.env.FULL });
      if (r.full) fs.writeFileSync(path.join(out, `baj_${String(i).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      tabla.push([rot, r.pf, r.mb]); console.log(String(i).padStart(2), rot.padEnd(46), r.pf ? `${r.pf.med.toFixed(1).padStart(5)} ms (máx ${r.pf.max.toFixed(0)})` : '', `${r.mb.toFixed(1).padStart(5)} MB`); }
    const png = await p.evaluate(({ n, tot }) => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#fff'; g.font = '15px sans-serif'; g.fillText(`SKI · capítulo 4 · los decorados de E1 (24_bajamar.js) · ${n} encuadres · ms de JS por cuadro y MB de lienzos por cuadro (tope ~30)`, 8, 22); return S.toDataURL('image/png'); }, { n: lista.length });
    const f = path.join(out, `hoja_bajamar${filtro ? '-' + filtro.replace(/[^a-z0-9]+/gi, '_') : ''}.png`); fs.writeFileSync(f, Buffer.from(png.split(',')[1], 'base64')); console.log('→', f);
    if (tabla.some(r => r[1])) { const m = tabla.filter(r => r[1]).map(r => r[1].med); console.log('ms: mediana', m.slice().sort((a, b) => a - b)[m.length >> 1].toFixed(1), '· peor', Math.max(...m).toFixed(1), '· MB peor', Math.max(...tabla.map(r => r[2])).toFixed(1)); }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
