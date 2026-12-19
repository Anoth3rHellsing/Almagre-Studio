/* SKI · capítulo 8 · hojas de lo nuevo de SKI, Brusca, Pliego, la Recolectora y las pelusas (agente K9: ../src/10_ski8.js).
   uso: SK_TAG=k9 node pruebas/ski8.js [parte]   → pruebas/out/hoja_ski8.png (SKI: tiras ×2 y planos)
                                                  y pruebas/out/hoja_reparto8.png (Brusca, Pliego: tiras ×3; la Recolectora y las pelusas en planos)
        parte: 'ski' | 'reparto' (solo esa hoja) · 'tiras' | 'planos' (solo esa mitad, en pruebas/out/ski8_<parte>.png)
        SK_HTML=ruta.html · GRANDE=1: los planos a 1280×720 · PLANO=3,4: solo esos planos (desde 0)
   En los planos, las cruces son los anclajes (amarillo: mano · rojo: boca / punta · verde: sitio · magenta: lo que lleva). Mide lo que cuesta. Mira free -m. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', parte = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push('console: ' + m.text()); });
  await p.goto('file://' + (process.env.SK_HTML ? path.resolve(process.env.SK_HTML) : path.resolve(__dirname, `../dist/ski-cap8${tag}.html`)) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const hojas = await p.evaluate(({ parte, grande, cuales }) => {
    const S8 = { espada: 'ganga', parches: 'pecho,brazo', hombro: 1, manoD: 1, indiceD: 1, pieI: 1, hombroD: 1, antebrazoD: 1, piernaD: 1 };
    const tira = (anim, o = {}, paso = 1) => { const L = SKI.ANIM.tres4[anim].map((_, i) => ({ vista: 'tres4', anim, i, ...S8, ...o })); return paso > 1 ? L.filter((_, i) => i % paso === 0 || i === L.length - 1) : L; };
    const uno = (anim, i, o = {}) => ({ vista: 'tres4', anim, i, ...S8, ...o });
    const n = a => `${a} (${SKI.ANIM.tres4[a].length})`;
    const F = [
      [`${n('huelga')} · ${n('casiRie')} · ${n('levanta')}`, 'ski4', [...tira('huelga'), ...tira('casiRie'), ...tira('levanta')]],
      [`${n('sacude')} · ${n('bocaAbierta')} · ${n('brazosMostrador')}`, 'ski4', [...tira('sacude'), ...tira('bocaAbierta'), ...tira('brazosMostrador')]],
      [`${n('timbre')}: toques en 2 y 13`, 'ski4', tira('timbre')],
      [`${n('miraFrasco')} · ${n('tarda')} · ${n('pulgar')}`, 'ski4', [...tira('miraFrasco'), ...tira('tarda'), ...tira('pulgar')]],
      [`${n('giraEtiqueta')} · ${n('dedoLetras')} · ${n('vuelca')} (con las dos bolsas)`, 'ski4', [...tira('giraEtiqueta'), ...tira('dedoLetras'), ...tira('vuelca', { sk8Bolsas: 2 })]],
      [`${n('leePapel')} · ${n('miraManos')} (1 de 2) · ${n('tocaCara')}`, 'ski4', [...tira('leePapel'), ...tira('miraManos', {}, 2), ...tira('tocaCara')]],
      [`${n('oreja')} · ${n('alarga')} · ${n('deja')} (1 de 2)`, 'ski4', [...tira('oreja'), ...tira('alarga'), ...tira('deja', {}, 2)]],
      [`${n('pasea')} (1 de 2: cuenta 1, 2, 3) · ${n('mudo')}`, 'ski4', [...tira('pasea', {}, 2), ...tira('mudo')]],
      [`${n('calla')} (1 de 2) · ${n('escribeLapiz')} · ${n('rie')} · ${n('quitaPelusa')} (1 de 2)`, 'ski4', [...tira('calla', {}, 2), ...tira('escribeLapiz'), ...tira('rie'), ...tira('quitaPelusa', {}, 2)]],
      [`${n('cuenta')} · ${n('listo')} · ${n('desenvaina')} (templada)`, 'ski4', [...tira('cuenta'), ...tira('listo'), ...tira('desenvaina', { sk8Templada: 1 })]],
      ['bolsas 2 · 1 · andar con 2 (y dir −1) · sentadoBalda con piernaD · reposo templada · guardia templada · reposo · oreja i=5 con orejaI', 'ski4', [uno('reposo', 0, { sk8Bolsas: 2, espada: 'envainada' }), uno('reposo', 0, { sk8Bolsas: 1, espada: 'envainada' }), uno('andar', 2, { sk8Bolsas: 2, espada: 'envainada' }), uno('andar', 5, { sk8Bolsas: 2, espada: 'envainada', dir: -1 }),
        uno('sentadoBalda', 0, { espada: 'envainada' }), uno('sentadoBalda', 1, { espada: 'envainada' }), uno('reposo', 0, { sk8Templada: 1 }), uno('guardia', 0, { sk8Templada: 1 }), uno('reposo', 0), uno('oreja', 5, { orejaI: 1 })]],
    ];
    const rep = (id, lista) => lista.map(g => [(id === 'brusca' ? 'Brusca · ' : 'Pliego · ') + g.map(a => `${a} (${REP_ANIM_SK[id][a].length})`).join(' · '), id, g.flatMap(a => REP_ANIM_SK[id][a].map((_, i) => ({ anim: a, i })))]);
    const B = [...rep('brusca', [['tumbada', 'pelusaLomo'], ['lametones']]), ...rep('pliego', [['tiembla', 'salgoTres'], ['leeSuelo'], ['apunta', 'lenguaCae'], ['cuentaColumna'], ['tapa'], ['acta'], ['guardaDos']])];
    /* ---- los planos ---- */
    const capas = f => t => { const L = []; f(t, (z, fn) => L.push([z, fn])); L.sort((a, b_) => b_[0] - a[0]); for (const q of L) q[1](); };
    const rect = (x0, y0, x1, y1, z, col) => { const a = toPx(PJ(x0, -y1, z)), b_ = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.restore(); T0(); };
    const sala = (enc, f) => t => { camSet(cEnc(...enc)); const hz = toPx(PJ(0, 0, 2600))[1];
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(176,150,132)'; ctx.fillRect(0, 0, W, hz); ctx.fillStyle = 'rgb(150,62,58)'; ctx.fillRect(0, hz, W, H - hz);
      for (let k = 0; k < 14; k++) { const [, y] = toPx(PJ(0, 0, 2600 - k * 170)); ctx.fillStyle = 'rgb(128,48,46)'; ctx.fillRect(0, y, W, 2); } ctx.restore(); T0();
      capas(f)(t); };
    const cruz = (put, p, col = '#ff3') => { if (!p) return; put(-9999, () => { const [x, y] = toPx(PJ(p[0], -p[1], p[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x - 5, y, 11, 1); ctx.fillRect(x, y - 5, 1, 11); ctx.restore(); T0(); }); };
    const est = t => typeof skiEstadoSK === 'function' ? skiEstadoSK(t) : { espada: 'ganga' };
    const sk = (put, t, x, o = {}, z = 1000) => ski8SK(put, t, x, z, { ...est(t), ...o });
    const ven = (plano, f, o = {}) => t => { camSet(venCamSK(VEN_ENC_SK.ventanilla[plano])); venVentanillaSK(put, t, { ...o, items: (put_, tt, D) => f(put_, tt, D) }); };
    const E = [0, 1000, 2.6, -85, 30, -160, -110], E2 = [0, 1000, 1.7, -95, 30, -200, -120];
    const PS8 = [
      ['ventanilla · huelga (E7): SKI huelga en D.sitios.huelga.ski, Brusca tumbada con la pelusa en el lomo, Pliego tiembla', SKHUE.tumba + 2.2, ven('huelga', (put_, t, D) => { const S = D.sitios.huelga;
        sk(put_, t, S.ski[0], { anim: 'huelga', ...D.opcSK(S.ski[0], S.ski[1]) }, S.ski[1]); const R = sk8BruscaSK(put_, t, S.brusca[0], S.brusca[1], { anim: 'tumbada', pelusa: true, dir: -1, ...D.opcSK(S.brusca[0], S.brusca[1]) }); cruz(put_, R.lomo, '#f0f');
        seresSK(put_, t, 'pliego', S.pliego[0], S.pliego[1], { anim: 'tiembla', ...D.opcSK(S.pliego[0], S.pliego[1]) }); })],
      ['ventanilla · dos (E7): la Recolectora detrás del mostrador (putDentro, x 1060, dir −1, k .6, sin chistera) saca el rollo · SKI acodado', SKMOS.rollo + 1.1, ven('dos', (put_, t, D) => { const S = D.sitios.mostrador;
        const R = rec8SK(D.putDentro(put_), t, 1060, 1760, { anim: 'rollo', t0: SKMOS.rollo, dir: -1, k: .6, chistera: false, ...D.opcSK(1060, 1760) }); cruz(put_, R.mano);
        const Rs = sk(put_, t, S.ski[0], { anim: 'brazosMostrador', ...D.opcSK(S.ski[0], S.ski[1]) }, S.ski[1]); cruz(put_, Rs.mano); })],
      ['ventanilla · mostrador (E7): SKI timbre en el segundo toque (i 13) · la Recolectora con manguitos muerde una moneda (u .6)', SKMOS.timbre2, ven('mostrador', (put_, t, D) => { const S = D.sitios.mostrador;
        const R = rec8SK(D.putDentro(put_), t, 1060, 1760, { anim: 'muerde', u: .6, dir: -1, k: .6, chistera: false, manguitos: true, ...D.opcSK(1060, 1760) }); cruz(put_, R.moneda, '#f0f');
        const Rs = sk(put_, t, S.ski[0], { anim: 'timbre', i: 13, ...D.opcSK(S.ski[0], S.ski[1]) }, S.ski[1]); cruz(put_, Rs.mano); cruz(put_, [D.timbre[0], D.timbre[1] + 10.5, D.timbre[2]], '#3f3'); })],
      ['oreja: el hilo a medio subir · el respingo · la oreja que se cierra · bolsas 2 (estado) · vuelca u .7 · templada (guardia) con el destello', SKVER.hilo + 1.4, sala(E, (t, put) => {
        sk(put, t, -300, { anim: 'oreja', t0: SKVER.gira }); sk(put, SKVER.oreja + .1, -170, { anim: 'oreja', t0: SKVER.gira, ...est(SKVER.oreja + .1) }); sk(put, SKVER.oreja + 1, -40, { anim: 'oreja', i: 4, ...est(SKVER.oreja + 1) });
        sk(put, 300, 80, { anim: 'reposo', ...est(300) }); sk(put, 300, 190, { anim: 'vuelca', u: .7, ...est(300) }); const R = sk(put, 705.3, 310, { anim: 'guardia', ...est(705.3) }); cruz(put, R.punta, '#f33'); })],
      ['tarda · miraManos u .4 · tocaCara u .5 · mudo u 1 · calla · listo · desenvaina u .3 · u 1 (templada)', 470, sala(E2, (t, put) => { [['tarda', { i: 7 }], ['miraManos', { u: .4 }], ['tocaCara', { u: .5 }], ['mudo', { u: 1 }], ['calla', {}], ['listo', { i: 1 }]].forEach(([a, o], i) => sk(put, t, -470 + i * 140, { anim: a, ...o }));
        sk(put, 702, 400, { anim: 'desenvaina', u: .3, ...est(702) }); sk(put, 702.4, 520, { anim: 'desenvaina', u: 1, ...est(702.4) }); })],
      ['quitaPelusa u .5 del hombro del Hueco pequeño (R.pelusa) · la pelusa del hombro protesta · SKI cuenta · pasea', SKSIT.pelusa + 1, sala(E, (t, put) => { huecoSK(put, t, 8, -120, 1006, { dir: -1 });
        const R = sk(put, t, -260, { anim: 'quitaPelusa', u: .5 }); if (R.pelusa) huePelusaSK(put, t, R.pelusa[0], 999, { tam: 1, sem: 8, y: R.pelusa[1], sombra: false, zs: 998 }); cruz(put, R.mano);
        const Hh = huecoSK(put, t, 8, 120, 1006, { dir: -1 }), hp = Hh.hombroC || Hh.hombroL || [120, 90, 1006]; sk8PelProtestaSK(put, t, hp[0], hp[1], hp[2] - 1, { t0: t - .3 });
        sk(put, t, 230, { anim: 'cuenta' }); sk(put, t, 350, { anim: 'pasea', i: 12 }); })],
    ];
    const PR8 = [
      ['Recolectora (k .6, dir −1, recorte a 96 cm): manguitos u .55 · sella u .5 · impreso u .8', SKMOS.manguitos + 1, sala(E2, (t, put) => { put(1003, () => rect(-700, 0, 700, 96, 1003, 'rgb(150,110,70)'));
        [['manguitos', { u: .55, manguitos: false }], ['sella', { u: .5 }], ['impreso', { u: .8 }]].forEach(([a, o], i) => { const R = rec8SK(put, t, -330 + i * 330, 1060, { anim: a, dir: -1, k: .6, chistera: false, recorte: 96, manguitos: true, ...o }); cruz(put, R.mano); }); })],
      ['Recolectora: hambre · apoyada · seria (sin chistera, k .6, recorte 96)', SKABO.hambre + .5, sala(E2, (t, put) => { put(1003, () => rect(-700, 0, 700, 96, 1003, 'rgb(150,110,70)'));
        [['hambre', {}], ['apoyada', {}], ['seria', {}]].forEach(([a, o], i) => rec8SK(put, t, -330 + i * 330, 1060, { anim: a, dir: -1, k: .6, chistera: false, recorte: 96, manguitos: true, hacia: [-90, 140], ...o })); })],
      ['Recolectora: cuenta u .4 · abaco · empuja (desliza; R.empuja) a k .6 sin recorte', SKABO.cuenta + 1, sala(E2, (t, put) => { put(1003, () => rect(-700, 0, 100, 96, 1003, 'rgb(150,110,70)'));
        rec8SK(put, t, -380, 1060, { anim: 'cuenta', u: .4, dir: -1, k: .6, chistera: false, recorte: 96, manguitos: true }); rec8SK(put, t, -60, 1060, { anim: 'abaco', dir: -1, k: .6, chistera: false, recorte: 96, manguitos: true });
        const R = rec8SK(put, t, 330, 1060, { anim: 'empuja', dir: -1, k: .6 }); cruz(put, R.empuja, '#f0f'); })],
      ['pelusas: en fila detrás de Brusca, barriendo · se esconden (ofendidas, t0 + .1) · no respiran', SKCOT.fila + 1, sala(E, (t, put) => { monstruoSK(put, t, 'brusca', -60, 1000, { anim: 'andar', dir: 1 });
        sk8PelFilaSK(put, t, { lider: [-110, 1000], dir: 1, n: 5 }); sk8PelOfendidasSK(put, t, [[150, 1000, 2, 1], [175, 1004, 1, 2], [200, 998, 2, 3]], { t0: t - .1 });
        sk8PelOfendidasSK(put, t, [[150, 980, 2, 4], [178, 984, 1, 5]], { t0: t + 1, mira: -1 }); sk8PelNoRespiranSK(put, t, [[280, 1000, 2, 6], [305, 1004, 1, 7], [330, 998, 3, 8]]); })],
      ['pelusas: reconoce (sale · reconoce a Brusca · avisa, y salen las demás) en cuatro instantes', SKHUE.pelusa, sala(E, (t, put) => { [.3, 1.0, 1.5, (SKHUE.avisa - SKHUE.pelusa) + .7].forEach((e, i) => { const x0 = -330 + i * 190;
          monstruoSK(put, t, 'brusca', x0 + 110, 1010, { anim: 'reposo', dir: -1 }); sk8PelReconoceSK(put, SKHUE.pelusa + e, { una: [x0, 1000], resto: [[x0 - 30, 1004], [x0 - 55, 998]], brusca: x0 + 110 }); }); })],
      ['Brusca: lametones i=2 (R.boca) · pelusaLomo (R.lomo) · tumbada · andando con o.pelusa', 300, sala(E, (t, put) => { const R = monstruoSK(put, t, 'brusca', -300, 1000, { anim: 'lametones', i: 2 }); cruz(put, R.boca, '#f33');
        const R2 = sk8BruscaSK(put, t, -100, 1000, { anim: 'pelusaLomo' }); cruz(put, R2.lomo, '#f0f'); sk8BruscaSK(put, t, 100, 1000, { anim: 'tumbada', pelusa: true }); sk8BruscaSK(put, t, 300, 1000, { anim: 'andar', pelusa: { tam: 2 } }); })],
    ];
    const hoja = (filas, planos, medio) => { const hacerF = medio !== 'planos', hacerP = medio !== 'tiras', ff = hacerF ? filas : [], pp = hacerP ? planos.filter((_, i) => !cuales || cuales.includes(i)) : [];
      const alto = id => (id === 'ski4' ? 216 : 190), cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360; let y = 0; const Y = ff.map(([, id]) => { const y0 = y; y += alto(id) + 18; return y0; }), yP = y, rowsP = Math.ceil(pp.length / cols);
      const S = document.createElement('canvas'); S.width = grande && !ff.length ? 1280 : 1920; S.height = Math.max(20, yP + rowsP * (th + 20) + 4); const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
      g.fillStyle = '#39414a'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      ff.forEach(([rot, id, L], j) => { const y0 = Y[j]; g.fillStyle = '#20262c'; g.fillRect(0, y0, S.width, 18); g.fillStyle = '#ddd'; g.fillText(rot, 4, y0 + 13);
        const esS = id === 'ski4', k = esS ? 2 : 3, paso = Math.min(esS ? 150 : id === 'brusca' ? 190 : 235, Math.floor(1900 / L.length)), yb = y0 + 18 + (esS ? 176 : 172);
        L.forEach((f, i) => { const c = elencoCanvas(id, f), E_ = ELENCO[id], x = 10 + i * paso + (esS ? 66 : id === 'brusca' ? 92 : 96);
          g.fillStyle = '#566270'; g.fillRect(x - 50, yb, 110, 1); g.drawImage(c, Math.round(x - (c.foot + .5) * k), Math.round(yb - (E_.suelo + 1) * k), c.width * k, c.height * k); }); });
      pp.forEach(([rot, t, f], i) => { window.__prueba = f; window.__seek(t, 2); const x = (i % cols) * tw, y1 = yP + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y1 + 20, tw, th); g.fillStyle = '#20262c'; g.fillRect(x, y1, tw, 20); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y1 + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); };
    const coste = () => { const m = (f, n = 1) => { const a = performance.now(); for (let k = 0; k < n; k++) f(); return (performance.now() - a) / n; }, r = {}, nada = () => {};
      for (const f of [uno('vuelca', 7, { sk8Bolsas: 2 }), uno('desenvaina', 7, { sk8Templada: 1 }), uno('huelga', 0)]) { r['ski4 ' + f.anim + ' (horneado)'] = +m(() => elencoCanvas('ski4', { ...f, _k: Math.random() })).toFixed(2); r['ski4 ' + f.anim + ' (en caché)'] = +m(() => elencoCanvas('ski4', f), 200).toFixed(3); }
      r['ski8SK oreja con hilo (sin pintar)'] = +m(() => ski8SK(nada, SKVER.hilo + 1, 0, 1000, { ...est(SKVER.hilo + 1), anim: 'oreja' }), 200).toFixed(3);
      let tt = 400; r['rec8SK rollo, estado nuevo (render)'] = +m(() => { tt += 1 / 12; recLienzoSK(recParamSK(tt, { anim: 'rollo', u: .5, k: .6, chistera: false })); }, 10).toFixed(2);
      tt = 400; r['recolectoraSK reposo, estado nuevo (render)'] = +m(() => { tt += 1 / 12; recLienzoSK(recParamSK(tt, { k: .6, chistera: false })); }, 10).toFixed(2);
      r['sk8PelFilaSK 5 (sin pintar)'] = +m(() => sk8PelFilaSK(nada, 300, { lider: [0, 1000] }), 200).toFixed(3);
      r.sitios = Object.fromEntries(['brazosMostrador', 'timbre', 'miraFrasco', 'pulgar', 'giraEtiqueta', 'dedoLetras', 'vuelca', 'alarga', 'deja', 'quitaPelusa', 'escribeLapiz'].map(a => [a, Object.fromEntries(Object.entries(SKI.SITIO[a] || {}).map(([q, v]) => [q, [...v, ...v.map(n => +(n * SKI.cell).toFixed(0))]]))]));
      return r; };
    const medio = parte === 'tiras' ? 'tiras' : parte === 'planos' ? 'planos' : '';
    const res = {};
    if (parte !== 'reparto') res.ski = hoja(F, PS8, medio);
    if (parte !== 'ski') res.reparto = hoja(B, PR8, medio);
    res.coste = JSON.stringify(coste());
    return res; }, { parte, grande: !!process.env.GRANDE, cuales: process.env.PLANO ? process.env.PLANO.split(',').map(Number) : null });
  const suf = ['tiras', 'planos'].includes(parte) ? '_' + parte : process.env.GRANDE || process.env.PLANO ? '_prueba' : '';
  for (const [q, url] of Object.entries(hojas)) { if (q === 'coste') { console.log('coste (ms):', url); continue; } const nombre = suf ? `ski8_${q}${suf}.png` : q === 'ski' ? 'hoja_ski8.png' : 'hoja_reparto8.png'; fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 14).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
