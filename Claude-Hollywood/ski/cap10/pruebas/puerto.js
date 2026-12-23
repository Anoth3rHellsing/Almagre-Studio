/* SKI · capítulo 10 · El puerto, de E10 (src/20_puerto.js): los agujeros, el muelle, la bahía, la bahía barrida y el rompeolas, con la noche de L1 puesta, y lo que cuesta cada uno.
   uso: SK_TAG=e10 timeout 110 node pruebas/puerto.js [filtro]   → pruebas/out/hoja_puerto[-filtro].png y la tabla de ms por cuadro
        filtro: un sitio ('bahia') o parte del rótulo · FULL=1 guarda además cada cuadro (pruebas/out/pue_<n>.png) · PERF=0 no mide · COLS=4 · TW=480 · DE=0 HASTA=99 (por trozos)
        BARRIDO=1: nada de hojas; pasa todos los encuadres y opciones por muchos instantes y cuenta errores · TAM=1920x1080
   Los ms: con el rasterizado forzado (getImageData), sin GPU. Con `anda` la cámara se mueve (cm/s) y nada se guarda. Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const S = (x, z, o = {}) => [x, z, o], F = (x, z, dir = 1, o = {}) => [x, z, { dir, farol: 'I', ...o }];
const PRUEBAS = [
  ['agujeros · cenital', 'agujeros', { plano: 'cenital' }, 29],
  ['agujeros · plof (SKI .45 s)', 'agujeros', { plano: 'cenital', cae: { ski: 26.8, brusca: 27.05, pliego: 27.3, pelusa: 27.9 } }, 27.25],
  ['agujeros · a ras, SKI fuera', 'agujeros', { plano: 'ras', nieva: .8, ski: [S(-190, 640)] }, 36],
  ['agujeros · la llanura', 'agujeros', { plano: 'llanura', nieva: 1, ski: ['fuera'] }, 45],
  ['muelle · general', 'muelle', { plano: 'general', nieva: 1, ski: ['ski'], morsas: 1 }, 70],
  ['muelle · paseo (se mueve)', 'muelle', { plano: 'paseo', nieva: 1, anda: 60, t0: 72, ski: [S(0, 540)] }, 72],
  ['muelle · frontal, doce sitios', 'muelle', { plano: 'frontal', nieva: 1, morsas: 1 }, 112],
  ['muelle · caja de Amarra', 'muelle', { plano: 'caja', nieva: 1, ski: [S(-430, 580, { dir: -1 })] }, 86],
  ['bahía · GENERAL', 'bahia', { plano: 'general', nieva: 1, lumbre: [47, 66, 600], mini: { fila: true, bola: 60 } }, 220],
  ['bahía · largo', 'bahia', { plano: 'largo', nieva: 1, lumbre: [18, 60, 600], ski: [F(0, 600)] }, 222],
  ['bahía · paseo (se mueve)', 'bahia', { plano: 'paseo', nieva: 1, anda: 80, t0: 226, lumbre: [18, 60, 600], ski: [F(0, 600)] }, 226],
  ['bahía · medio, lumbre a .05', 'bahia', { plano: 'medio', nieva: 1, nivel: .05, lumbre: [18, 60, 600], ski: [F(0, 600)] }, 248],
  ['bahía · la vela .2', 'bahia', { plano: 'vela', vela: .2, nieva: 1, lumbre: [1288, 60, 600], ski: [F(1270, 600)] }, 264.6],
  ['bahía · la vela .6', 'bahia', { plano: 'vela', vela: .6, nieva: 1, lumbre: [1288, 60, 600], ski: [F(1270, 600)] }, 265.2],
  ['bahía · la vela .97', 'bahia', { plano: 'vela', vela: .97, nieva: 1, lumbre: [1288, 60, 600], ski: [F(1270, 600)] }, 266.2],
  ['bahía · el palo torcido', 'bahia', { plano: 'lejos', viene: .4, nieva: .6 }, 290],
  ['barre · sin rayo', 'barre', { ang: 0, on: 0, luces: 0 }, 220],
  ['barre · ang −.55', 'barre', { ang: -.55, on: 1 }, 520],
  ['barre · ang .1', 'barre', { ang: .1, on: 1 }, 520],
  ['barre · el rayo de verdad (SKFAR.barre + 3)', 'barre', {}, 430.6],
  ['barre · ang .7', 'barre', { ang: .7, on: 1 }, 520],
  ['barre · el palo torcido, viene .5', 'barre', { plano: 'negro', ang: 2.5, on: 1, luces: 1, viene: .5 }, 560],
  ['rompeolas · general', 'rompeolas', { plano: 'general', mini: { q: 'sienta', fila: true } }, 840],
  ['rompeolas · perfil', 'rompeolas', { plano: 'perfil', ski: [S(46, 500, { anim: 'sentadoRompeolas' })] }, 850],
  ['rompeolas · medio', 'rompeolas', { plano: 'medioSentado', ski: [S(46, 500, { anim: 'sentadoRompeolas' })] }, 860],
  ['rompeolas · primer', 'rompeolas', { plano: 'primerSentado', ski: [S(46, 500, { anim: 'sentadoRompeolas' })] }, 865],
  ['rompeolas · mano', 'rompeolas', { plano: 'mano', ski: [S(46, 500, { anim: 'sentadoRompeolas' })] }, 868],
  ['rompeolas · faro', 'rompeolas', { plano: 'faro', ski: [S(46, 500, { anim: 'sentadoRompeolas' })] }, 870],
  ['mar · espaldas', 'rompeolasMar', { plano: 'espaldas', ski: [S(0, 700, { anim: 'sentadoRompeolas', vista: 'espalda' })] }, 875],
  ['mar · espaldas lejos', 'rompeolasMar', { plano: 'espaldasLejos', ski: [S(0, 700, { anim: 'sentadoRompeolas', vista: 'espalda' })] }, 877],
  ['mar · barcos', 'rompeolasMar', { plano: 'barcos' }, 880],
  ['mar · estrellas', 'rompeolasMar', { plano: 'estrellas' }, 885],
  ['contra · contra', 'rompeolasContra', { plano: 'contra', ski: [S(0, 608, { anim: 'sentadoRompeolas' })] }, 890],
  ['contra · primer', 'rompeolasContra', { plano: 'contraPrimerSentado', ski: [S(0, 608, { anim: 'sentadoRompeolas' })] }, 895],
  ['contra · lejos', 'rompeolasContra', { plano: 'lejos', mini: { q: 'frente' } }, 897],
  ['contra · final', 'rompeolasContra', { plano: 'final', mini: { q: 'frente' } }, 900],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), [VW, VH] = (process.env.TAM || '1280x720').split('x').map(Number), tw = +(process.env.TW || 480), th = Math.round(tw * VH / VW);
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro).slice(+(process.env.DE || 0), +(process.env.HASTA || 99));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap10${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 100000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    await p.evaluate(() => { window.__pon = (sitio, o) => { window.__prueba = tt => { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(tt); puePruebaSK(sitio, tt, o); if (typeof luzCierraSK === 'function') luzCierraSK(tt); }; }; });
    if (process.env.BARRIDO) { const n = await p.evaluate(lista => { let n = 0; for (const [, sitio, o, t] of lista) { const E = Object.keys(PUE_ENC_SK[sitio]); for (let i = 0; i < 12; i++) { __pon(sitio, { ...o, plano: E[i % E.length], plano2: E[(i + 1) % E.length], u: i / 11, vela: i / 11, viene: i / 11 }); __seek(t + i * 1.37, 0); n++; } } for (let t = 5; t < SKFIN.END; t += 23) for (const s of Object.keys(PUE_ENC_SK)) { __pon(s, {}); __seek(t, 0); n++; } return n; }, lista); console.log('barrido:', n, 'cuadros · errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e)); return; }
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf, full }) => { __pon(sitio, o); window.__seek(t, 1); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 14; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 2) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { min: a[0], med: a[a.length >> 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.min.toFixed(0)} ms` : ''), x + 5, y + 15); return { pf, full: full ? document.getElementById('cv').toDataURL('image/png') : null }; }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0', full: !!process.env.FULL });
      if (r.full) fs.writeFileSync(path.join(out, `pue_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64')); ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 10 · El puerto · ms por cuadro (CPU, rasterizado forzado)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_puerto${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.min.toFixed(1).padStart(5) + ' ms (mediana ' + pf.med.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
