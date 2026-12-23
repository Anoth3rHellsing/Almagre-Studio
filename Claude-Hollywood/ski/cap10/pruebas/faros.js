/* SKI · capítulo 10 · los dos faros y la tienda (agente E11) en una hoja de contacto, con los personajes en su sitio, y los ms por cuadro.
   uso: SK_TAG=e11 node pruebas/faros.js [filtro]   → pruebas/out/hoja_faros[-filtro].png
        FULL=<carpeta> guarda además cada cuadro a 1280×720 · PERF=0 no mide · RAPIDO=1 solo la carga de los faros (para iterar) · CARGA=1 cuánto tarda cada paso · COLS=4 · TW=480
        BARRIDO=1 recorre encuadres, mezclas y opciones buscando errores (sin hoja)
   Cada prueba: [rótulo, sitio, opciones, t]; las dibuja farPruebaSK (src/22_faros.js) como window.__prueba. t puede ser una marca: 'SKCAN.faro+1'.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const VS = { ski: [-86, 690, { dir: 1 }], pliego: [-168, 640, { dir: 1 }], brusca: [128, 610, { dir: -1 }], otros: [['candil', 38, 690, { dir: -1 }]] };
const TS = { ski: [-78, 712, { dir: 1, y: 0 }], otros: [['borrego', 84, 730, { dir: -1 }]], sombras: true };
const LS = { ski: [-132, 690, { dir: 1 }], brusca: [176, 650, { dir: -1 }], otros: [['boya', -78, 650, {}]] };
const PRUEBAS = [
  ['viejo · corte', 'viejo', { plano: 'corte', ...VS }, 'SKCAN.faro+1'],
  ['viejo · ancho', 'viejo', { plano: 'ancho', ...VS }, 'SKCAN.faro+2'],
  ['viejo · la lumbre baja', 'viejo', { plano: 'ancho', ...VS }, 'SKCAN.duerme2+1.5'],
  ['viejo · sube', 'viejo', { plano: 'ancho', ...VS }, 'SKCAN.sube+.5'],
  ['viejo · charla', 'viejo', { plano: 'charla', ...VS }, 'SKCAN.quecome'],
  ['viejo · la lumbre', 'viejo', { plano: 'lumbre' }, 'SKCAN.mirada'],
  ['viejo · Candil', 'viejo', { plano: 'candil', ...VS }, 'SKCAN.principal'],
  ['viejo · SKI', 'viejo', { plano: 'ski', ...VS }, 'SKCAN.pagan'],
  ['viejo · bajo', 'viejo', { plano: 'bajo', ...VS }, 'SKCAN.todos'],
  ['viejo · la ventana', 'viejo', { plano: 'ventana' }, 'SKCAN.faro+1'],
  ['viejo · la cama', 'viejo', { plano: 'cama' }, 'SKCAN.faro+1'],
  ['deshielo · la puerta', 'viejo', { plano: 'puerta', abre: 1, ski: [-172, 1000, { vista: 'frente' }] }, 'SKDSH.tabla+1'],
  ['deshielo · la tabla', 'viejo', { plano: 'tabla', ski: [66, 985, { vista: 'frente' }] }, 'SKDSH.gotea+1'],
  ['deshielo · ancho', 'viejo', { plano: 'ancho', ski: [66, 985, { vista: 'frente' }], otros: [['amarra', -122, 800], ['boya', 44, 790], ['padre', -204, 700], ['candil', 104, 786, { y: 32 }]] }, 'SKDSH.entra+4'],
  ['tienda · entra', 'tienda', { plano: 'ancho', ski: [-20, 600, { vista: 'espaldas' }], otros: [['borrego', 70, 780, { dir: -1 }]] }, 'SKAGB.dentro+1'],
  ['tienda · el interrogatorio', 'tienda', { plano: 'interroga', ...TS }, 'SKAGB.nadie+1'],
  ['tienda · ancho', 'tienda', { plano: 'ancho', ...TS }, 'SKAGB.ocultando'],
  ['tienda · bajo', 'tienda', { plano: 'bajo', ...TS }, 'SKAGB.hielo'],
  ['tienda · cerca', 'tienda', { plano: 'cerca', ...TS }, 'SKAGB.cerca+1'],
  ['tienda · el espejo', 'tienda', { plano: 'espejo', refleja: true, ski: [50, 640, { vista: 'espaldas' }] }, 'SKAGB.espejo+1'],
  ['tienda · la ventanilla', 'tienda', { plano: 'ventanilla' }, 'SKAGB.tablones+1'],
  ['tienda · los abrigos', 'tienda', { plano: 'abrigos', ski: [-40, 600, {}] }, 'SKAGB.manga'],
  ['tienda · por fuera', 'fuera', { plano: 'ancho', ski: [-192, 690, {}], pliego: [-268, 660, {}] }, 'SKAGB.tienda+1'],
  ['tienda · la puerta', 'fuera', { plano: 'puerta', ski: [-192, 690, {}] }, 'SKAGB.tienda+1.5'],
  ['linterna · apagada', 'linterna', { plano: 'ancho', ...LS }, 'SKFAR.linterna+2'],
  ['linterna · la lente apagada', 'linterna', { plano: 'lente' }, 'SKFAR.punto+1'],
  ['linterna · SKI, sin nada que contar', 'linterna', { plano: 'ski', ...LS }, 'SKFAR.nada'],
  ['linterna · la portezuela', 'linterna', { plano: 'mecha' }, 'SKFAR.salto+.5'],
  ['linterna · se enciende', 'linterna', { plano: 'lente' }, 'SKFAR.luz+.35'],
  ['linterna · encendida', 'linterna', { plano: 'ancho', ...LS }, 'SKFAR.barre+3'],
  ['linterna · desde abajo', 'linterna', { plano: 'bajo', ...LS }, 'SKFAR.barre+5'],
  ['linterna · el ventanal', 'linterna', { plano: 'ventanal' }, 'SKFAR.barre+2'],
  ['linterna · la Señora', 'linterna', { plano: 'ancho', ...LS }, 'SKFAR.senora+1.5'],
  ['linterna · SKI y la Señora', 'linterna', { plano: 'grupo', ...LS }, 'SKFAR.senora+3'],
  ['deshielo · la estufa', 'viejo', { plano: 'estufa', otros: [['boya', 44, 790]] }, 'SKDSH.duerme+1'],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16), lista = PRUEBAS.filter(p => !filtro || filtro.split(',').some(f => p[0].includes(f) || p[1] === f));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('carga ')) console.log('  ' + m.text()); });
    if (process.env.RAPIDO) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.filter(([txt]) => /Faro|abrigos|barco|linterna|bocadillos/i.test(txt)); } catch (e) { } }); });
    if (process.env.CARGA) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.map(([txt, fn]) => [txt, () => { const q = performance.now(), r = fn(), d = performance.now() - q; if (d > 60) console.log('carga ' + (d / 1000).toFixed(2) + ' s · ' + txt); return r; }]); } catch (e) { } }); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap10${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 100000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    if (process.env.BARRIDO) { const r = await p.evaluate(sit => { let n = 0; const malos = []; for (const s in FAR_ENC_SK) { if (sit && s !== sit) continue; const K = Object.keys(FAR_ENC_SK[s]), T = { viejo: [SKCAN.A + .1, SKCAN.sube + .3, SKCAN.ronca, SKDSH.tabla, SKDSH.duerme], tienda: [SKAGB.dentro, SKAGB.nadie, SKAGB.golpe + .3, SKAGB.tablones], fuera: [SKAGB.tienda, SKAGB.maleta], linterna: [SKFAR.linterna, SKFAR.luz + .2, SKFAR.barre + 4, SKFAR.senora + 2, SKFAR.viene, SKLOM.habla] }[s];
      K.forEach((k, i) => T.forEach((t, j) => { for (const o of [{ plano: k }, { plano: k, plano2: K[(i + 1) % K.length], u: .4, abre: .5, corte: j % 2 ? false : undefined, cache: false }]) { try { window.__prueba = tt => farPruebaSK(s, tt, o); window.__seek(t, 0); window.__seek(t, 0); } catch (e) { malos.push(s + '.' + k + ' ' + e.message); } n++; } })); } return { n, malos }; }, filtro || null); console.log('barrido:', r.n, 'cuadros · fallos:', r.malos.length, r.malos.slice(0, 6), '· errores de página:', errs.length, errs.slice(0, 4)); return; }
    const rows = Math.ceil(lista.length / cols);
    await p.evaluate(({ W, H }) => { const S = window.__hoja = document.createElement('canvas'); S.width = W; S.height = H; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 10 · los dos faros y la tienda (E11) · ms por cuadro a 1280×720 (CPU)', 10, 24); }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf, full }) => { if (typeof t === 'string') t = (0, eval)(t); window.__prueba = tt => { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(tt); farPruebaSK(sitio, tt, o); if (typeof luzCierraSK === 'function') luzCierraSK(tt); }; window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 22; k++) { const q = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - q); } a.sort((x, y) => x - y); pf = [a[0], a[a.length >> 1]]; window.__seek(t, 0); }
        const g = window.__hoja.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf[0].toFixed(1)} ms` : ''), x + 5, y + 15); return { pf, full: full ? document.getElementById('cv').toDataURL('image/png') : '' };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0', full: !!process.env.FULL });
      if (process.env.FULL) { fs.mkdirSync(process.env.FULL, { recursive: true }); fs.writeFileSync(path.join(process.env.FULL, `far_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64')); }
      if (r.pf) console.log(`${r.pf[0].toFixed(1).padStart(6)} ms (mediana ${r.pf[1].toFixed(1)})  ${rot}`); }
    const url = await p.evaluate(() => window.__hoja.toDataURL('image/png')), nom = path.join(out, `hoja_faros${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom, '· errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
