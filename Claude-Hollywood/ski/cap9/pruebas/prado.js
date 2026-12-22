/* SKI · capítulo 9 · el prado, la casita y la puerta de fieltro (agente E9) en una hoja de contacto, con SKI y los suyos en su sitio, y los ms por cuadro.
   uso: SK_TAG=e9 node pruebas/prado.js [filtro]   → pruebas/out/hoja_prado[-filtro].png
        FULL=<carpeta> guarda además cada cuadro a 1280×720 · PERF=0 no mide · RAPIDO=1 salta las cargas largas que no son mías (para iterar) · CARGA=1 cuánto tarda cada paso de la carga · COLS=4 · TW=480 (ancho de cada viñeta)
   Cada prueba: [rótulo, sitio, opciones, t]; las dibuja praPruebaSK (src/22_prado.js) como window.__prueba.
   Los ms, con el rasterizado forzado (getImageData) y el mínimo de 26 cuadros (lo más parecido a la máquina libre cuando hay otros procesos; la mediana, en la consola). Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const SKI = [-150, 640, { vista: 'tres4', dir: 1 }], BRU = [20, 646, { dir: -1 }], PLI = [-262, 632, { dir: 1 }], TRES = { ski: SKI, brusca: BRU, pliego: PLI };
const CEN = { ski: [0, 620, { y: -2, centro: true, vista: 'frente', anim: 'tumbadoHierba', pecho: 1, espada: 'ninguna' }], brusca: [-132, 620, { y: -60, dir: 1, anim: 'tumbadaHierba' }], pliego: [108, 620, { y: -34, dir: -1 }], nidos: [[0, 0], [-132, 14, .8], [108, 14, .5]] };
const DEN = { ski: [-44, 652, { anim: 'dobladoCome', espada: 'ninguna' }], pliego: [-132, 616, { dir: 1 }], brusca: [194, 634, { dir: -1 }], otros: [[114, 652, { id: 'lirona', alto: 60 }]] };
const ZAG = { ski: [-40, 690, {}], brusca: [90, 700, { dir: 1 }], pliego: [-118, 672, {}] };
const PRUEBAS = [
  ['prado · ancho', 'prado', { plano: 'ancho' }, 4],
  ['prado · ancho, puerta abierta', 'prado', { plano: 'ancho', abre: 1, ...TRES }, 7],
  ['prado · cielo', 'prado', { plano: 'cielo' }, 9],
  ['prado · aterriza (plof)', 'prado', { plano: 'aterriza', plof: [[4.8, -150, 640, 1.2]], ...TRES }, 5],
  ['prado · charla', 'prado', { plano: 'charla', ...TRES }, 6],
  ['prado · SKI', 'prado', { plano: 'ski', ...TRES }, 6],
  ['prado · Brusca', 'prado', { plano: 'brusca', ...TRES }, 6],
  ['prado · Pliego', 'prado', { plano: 'pliego', ...TRES }, 6],
  ['prado · casa', 'prado', { plano: 'casa' }, 6],
  ['prado · puerta cerrada', 'prado', { plano: 'puerta' }, 6],
  ['prado · puerta a medias', 'prado', { plano: 'puerta', abre: .45 }, 6],
  ['prado · final', 'prado', { plano: 'final', abre: 1, ski: [74, 792, { y: 62, anim: 'monticulo' }], brusca: [-52, 740, { dir: 1 }], pliego: [176, 760, { dir: -1 }], otros: [[372, 770, { id: 'lirona', alto: 60 }]] }, 8],
  ['prado · asiento', 'prado', { plano: 'asiento', abre: 1, ski: [74, 792, { y: 62, anim: 'monticulo' }], brusca: [-52, 740, { dir: 1 }], pliego: [176, 760, { dir: -1 }] }, 8],
  ['prado · asiento, cerca', 'prado', { plano: 'asientoCerca', abre: 1, ski: [74, 792, { y: 62, anim: 'monticulo', espada: 'ninguna' }] }, 8],
  ['prado · umbral', 'prado', { plano: 'umbral', abre: 1, otros: [[372, 770, { id: 'lirona', alto: 60 }], [300, 774, { id: 2, alto: 45 }]] }, 8],
  ['cenital · SKI', 'cenital', { plano: 'ski', ...CEN }, 8],
  ['cenital · medio', 'cenital', { plano: 'medio', ...CEN }, 9],
  ['cenital · final', 'cenital', { plano: 'final', ...CEN }, 9],
  ['cenital · cerca', 'cenital', { plano: 'cerca', ...CEN }, 9],
  ['cenital · la mano', 'cenital', { plano: 'pecho', ...CEN }, 9],
  ['cenital · alto', 'cenital', { plano: 'alto', ...CEN }, 10],
  ['caída · túnel', 'caida', { t0: 0, dur: 3 }, 1],
  ['caída · la boca', 'caida', { t0: 0, dur: 3 }, 2.62],
  ['caída · la boca, encima', 'caida', { t0: 0, dur: 3 }, 2.9],
  ['caída · el golpe', 'caida', { t0: 0, dur: 3 }, 3.14],
  ['casita · ancho', 'casita', { plano: 'ancho', ...DEN }, 5],
  ['casita · la mesa', 'casita', { plano: 'mesa', sobreMesa: 'platos', ...DEN }, 6],
  ['casita · SKI', 'casita', { plano: 'ski', ...DEN }, 6],
  ['casita · doña Lirona', 'casita', { plano: 'lirona', ...DEN }, 6],
  ['casita · los cuatro', 'casita', { plano: 'cuatro', sobreMesa: 'paquete', ...DEN }, 6],
  ['casita · la ventana', 'casita', { plano: 'ventana' }, 6],
  ['casita · el paquete', 'casita', { plano: 'paquete', sobreMesa: 'paquete' }, 6],
  ['casita · el hogar', 'casita', { plano: 'hogar' }, 6],
  ['puerta · calza (fuera)', 'puerta', { plano: 'calza', ski: [236, 726, {}], pliego: [130, 716, { dir: 1 }], otros: [[372, 770, { id: 'lirona', alto: 60 }]] }, 5],
  ['puerta · el perchero', 'puerta', { plano: 'perchero' }, 5],
  ['puerta · se cierra (fuera)', 'puerta', { plano: 'cierra', abre: .3 }, 5],
  ['zaguán · ancho', 'calle', { plano: 'ancho', abre: 1, ...ZAG }, 5],
  ['zaguán · puerta entornada', 'calle', { plano: 'puerta', abre: .55, ski: [-60, 700, { dir: -1 }] }, 5],
  ['zaguán · se cierra', 'calle', { plano: 'cierra', abre: 0 }, 5],
  ['zaguán · la calle', 'calle', { plano: 'calle', ...ZAG }, 5],
  ['zaguán · la cámara sube', 'calle', { plano: 'sube' }, 5],
  ['zaguán · SKI', 'calle', { plano: 'ski', ...ZAG }, 5],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16), lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('carga ')) console.log('  ' + m.text()); });
    if (process.env.RAPIDO) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.filter(([txt]) => !/Compañía Gris|Hvítmark|loma/.test(txt)); } catch (e) { } }); });
    if (process.env.CARGA) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.map(([txt, fn]) => [txt, () => { const q = performance.now(), r = fn(), d = performance.now() - q; if (d > 60) console.log('carga ' + (d / 1000).toFixed(2) + ' s · ' + txt); return r; }]); } catch (e) { } }); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap9${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 600000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'), rows = Math.ceil(lista.length / cols); fs.mkdirSync(out, { recursive: true });
    await p.evaluate(({ W, H }) => { const S = window.__hoja = document.createElement('canvas'); S.width = W; S.height = H; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 9 · el prado, la casita y la puerta (E9) · ms por cuadro a 1280×720 (CPU)', 10, 24); }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf, full }) => { window.__prueba = tt => praPruebaSK(sitio, tt, o); window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 30; k++) { const q = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - q); } a.sort((x, y) => x - y); pf = [a[0], a[a.length >> 1]]; window.__seek(t, 0); }
        const g = window.__hoja.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf[0].toFixed(1)} ms` : ''), x + 5, y + 15); return { pf, full: full ? document.getElementById('cv').toDataURL('image/png') : '' };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0', full: !!process.env.FULL });
      if (process.env.FULL) { fs.mkdirSync(process.env.FULL, { recursive: true }); fs.writeFileSync(path.join(process.env.FULL, `pra_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64')); }
      console.log(`${r.pf ? r.pf[0].toFixed(1).padStart(6) + ' ms (mediana ' + r.pf[1].toFixed(1) + ')' : ''}  ${rot}`); }
    /* barrido: todos los encuadres, sus mezclas y las opciones, por si algo falla (sin foto) */
    if (!filtro) { const n = await p.evaluate(() => { let n = 0; const va = (sitio, o) => { for (const t of [0, .7, 13.3]) { window.__prueba = tt => praPruebaSK(sitio, tt, o); window.__seek(t, 0); n++; } }; for (const s in PRA_ENC_SK) { const K = Object.keys(PRA_ENC_SK[s]); K.forEach((k, i) => { va(s, { plano: k, abre: 0 }); va(s, { plano: k, plano2: K[(i + 1) % K.length], u: .4, abre: .97 }); }); } for (const o of [{ luna: false }, { nubes: 0, humo: 0, ventana: 0 }, { monte: false }, { casa: false }, { puerta: false }, { perchero: false }, { perchero: 'pra' }, { luciernagas: 0, viento: 0, niebla: 0 }, { cache: false }]) va('prado', { plano: 'ancho', ...o }); for (const o of [{ fuego: 0 }, { vela: false }, { mesa: false }, { corte: false }]) va('casita', { plano: 'ancho', ...o }); for (const o of [{ t0: 0, dur: .5 }, { t0: 0, dur: 2, boca: .5, rayas: 0 }, { t0: 0, dur: .5, camara: false }]) va('caida', o); return n; }); console.log('barrido:', n, 'cuadros'); }
    const url = await p.evaluate(() => window.__hoja.toDataURL('image/png')), nom = path.join(out, `hoja_prado${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom, '· errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
