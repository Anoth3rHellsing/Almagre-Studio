/* SKI · capítulo 4 · los decorados de E2 (la aduana, el depósito, las ventanillas, la sala de subastas, la Sala del Sello y el almacén del
   final) en una hoja de contacto, y lo que cuesta cada uno.
   uso: SK_TAG=e2 node pruebas/negociados.js [filtro]   → pruebas/out/hoja_negociados[-filtro].png (1280×720 reducidas) y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/neg_<n>.png) · PERF=0 no mide · COLS=4 · CARGA=1 mide cada paso de la carga
   Cada prueba: [rótulo, sitio, opciones (plano, ski, sitios…), t]. Usa negPruebaSK (ski/src/25_negociados.js) como window.__prueba.
   Los ms se miden con el rasterizado forzado (getImageData en cada cuadro): mediana de 14 cuadros seguidos (con otros procesos en la máquina baila ±5 ms: «almacén · el de siempre» sirve de vara de medir).
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const S = (x, z, o = {}) => [x, z, o];
const PRUEBAS = [
  ['aduana · general', 'aduana', { plano: 'general', ski: [S(-330, 520)], brusca: [[-460, 490]], pliego: [[-580, 540]], sitios: true }, 100],
  ['aduana · el plato (SKI se pesa)', 'aduana', { plano: 'plato', ski: [S(0, 1150)], aguja: .34, peso: 1 }, 100],
  ['aduana · la aguja salta y la alarma', 'aduana', { plano: 'aguja', aguja: .95, alarma: 99.2 }, 100],
  ['aduana · la alarma (general)', 'aduana', { plano: 'general', ski: [S(0, 1150)], aguja: .93, alarma: 99.2, sitios: true }, 100.11],
  ['aduana · el pupitre', 'aduana', { plano: 'pupitre', ski: [S(440, 800, { dir: 1 })] }, 100],
  ['aduana · la cola', 'aduana', { plano: 'cola', sitios: ['cola'] }, 100],
  ['aduana · las galerías', 'aduana', { plano: 'galeria', sitios: ['galeria'] }, 100],
  ['aduana · contrapicado', 'aduana', { plano: 'contra', ski: [S(0, 1150)], aguja: .2 }, 100],
  ['depósito · general', 'deposito', { plano: 'general', ski: [S(0, 1040, { balda: true })] }, 220],
  ['depósito · la balda de SKI', 'deposito', { plano: 'balda', ski: [S(0, 1040, { balda: true })] }, 220],
  ['depósito · la sombra en la puerta', 'deposito', { plano: 'puerta', sombra: .8 }, 226],
  ['depósito · la puerta, sin sombra', 'deposito', { plano: 'puerta', sombra: 0 }, 226],
  ['depósito · los lotes', 'deposito', { plano: 'lotes' }, 220],
  ['depósito · por detrás de la estantería', 'deposito', { plano: 'vuelta', ski: [S(0, 1040, { balda: true })] }, 250],
  ['ventanillas · general', 'ventanillas', { plano: 'general', turno: 17, sitios: true, pliego: [[-1000, 640]], brusca: [[-880, 600]] }, 310],
  ['ventanillas · la 3', 'ventanillas', { plano: 'v3', turno: 17, pliego: [[-1000, 780]] }, 310],
  ['ventanillas · la 9', 'ventanillas', { plano: 'v9', turno: 17, pliego: [[-500, 780]] }, 314],
  ['ventanillas · el Negociado 14', 'ventanillas', { plano: 'v14', turno: 18, pliego: [[0, 780]], sitios: ['funcionarios'] }, 321],
  ['ventanillas · doña Octavia (la 8)', 'ventanillas', { plano: 'v8', turno: 18 }, 331],
  ['ventanillas · el marcador cambia', 'ventanillas', { plano: 'marcador', turno: 18, turnoT: 318.13 }, 318.4],
  ['ventanillas · la puerta se abre', 'ventanillas', { plano: 'puerta', puerta: 366, turno: 18, pliego: [[1180, 640, { dir: 1 }]] }, 367.2],
  ['ventanillas · el dispensador', 'ventanillas', { plano: 'dispensador', turno: 18, brusca: [[-1400, 700]] }, 336],
  ['subastas · general (llena)', 'subastas', { plano: 'general', hora: 11.75, sitios: true, ski: [S(-170, 1000, { dir: 1 })] }, 376],
  ['subastas · la pista del duelo', 'subastas', { plano: 'pista', hora: 11.8, sitios: true, ski: [S(-170, 1000, { dir: 1 })] }, 392],
  ['subastas · la columna (se clava)', 'subastas', { plano: 'columna', hora: 11.85, clava: 411.4 }, 411.9],
  ['subastas · el estrado y el reloj', 'subastas', { plano: 'estrado', hora: 12, lote: 31 }, 530],
  ['subastas · la primera fila', 'subastas', { plano: 'butacas', hora: 11.8, sitios: ['butacas', 'gradas'] }, 400],
  ['subastas · la sirena', 'subastas', { plano: 'general', hora: 11.9, sirena: 435.7, sitios: true }, 436.6],
  ['subastas · vacía', 'subastas', { plano: 'vacia', hora: 11.92, ski: [S(-170, 1000, { dir: 1 })] }, 454],
  ['subastas · el mostrador de cerca', 'subastas', { plano: 'mostrador', hora: 12, lote: 31 }, 540],
  ['sello · la catedral', 'sello', { plano: 'catedral', cara: 0 }, 462],
  ['sello · el Sello Mayor', 'sello', { plano: 'sello', cara: 0, ski: [S(-318, 2262)], brusca: [[-640, 2120, { dir: 1 }]], pliego: [[300, 2000]] }, 470],
  ['sello · cae (bajando) sobre el pie', 'sello', { plano: 'pisoton', cara: 0, cae: 483.02, ski: [S(-318, 2262)] }, 483.4],
  ['sello · ¡PLOM!', 'sello', { plano: 'sello', cara: 0, cae: 483.02 }, 483.62],
  ['sello · se levanta: DENEGADO', 'sello', { plano: 'acta', cara: 0, cae: 483.02 }, 487.6],
  ['sello · la rueda gira (a medias)', 'sello', { plano: 'sello', cara: .42, ski: [S(352, 2170, { dir: 1 })] }, 510],
  ['sello · APROBADO', 'sello', { plano: 'acta', cara: 1, cae: 515.63 }, 519],
  ['sello · la palanca y la soga', 'sello', { plano: 'palanca', cara: 0 }, 466],
  ['sello · contrapicado', 'sello', { plano: 'contra', cara: 1 }, 512],
  ['sello · las vidrieras', 'sello', { plano: 'vidrieras', cara: 0 }, 462],
  ['almacén · el frasco «Pie izq.» (la caída)', 'almacen', { burbuja: 0, plano: 'pie', pieIzq: 650, frascos: ['Pierna izq. (parcial)', { txt: 'Hombro izq.' }, { txt: 'Mano dcha.' }] }, 653.4],
  ['almacén · de pie en el pasillo', 'almacen', { burbuja: 0, plano: 'dePie', dePie: true, polvo: 1, ski: [S(-30, 760)], brusca: [[80, 700]], pliego: [[-110, 690]] }, 658],
  ['almacén · el polvo y la huella', 'almacen', { burbuja: 0, plano: 'huella', dePie: true, polvo: 1, huella: true, rastro: true, ski: [S(-30, 760)] }, 667],
  ['almacén · el Hueco al fondo', 'almacen', { burbuja: 0, plano: 'hueco', dePie: true, polvo: 1, hueco: true, rastro: true, ski: [S(-30, 760)] }, 672],
  ['almacén · el Hueco (de cerca)', 'almacen', { burbuja: 0, plano: 'huecoCerca', dePie: true, polvo: 1, hueco: true }, 673],
  ['almacén · el de siempre (sin opciones)', 'almacen', { burbuja: 0, plano: 'pasillo', frasco: true, ski: [S(-10, 640)] }, 100],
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
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = tt => negPruebaSK(sitio, tt, o);
        window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 18; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[a.length >> 1], max: a[a.length - 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `neg_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 4 · los negociados de Bajamar y el almacén del final (agente E2) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_negociados${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (máx ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
