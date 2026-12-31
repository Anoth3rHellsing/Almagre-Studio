/* SKI · capítulo 4 · hoja de lo nuevo de SKI, Brusca y Pliego (agente K2: ../src/ski.js, 10_reparto.js, 11_reparto2.js).
   uso: SK_TAG=k2 node pruebas/ski4.js [parte]   → pruebas/out/hoja_ski4.png
        parte: 'cuadros' (las tiras de animación, ×2), 'mundo' (planos en el agua de prueba) o 'reparto' (Brusca y Pliego): pruebas/out/ski4_<parte>.png
   Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', parte = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const url = await p.evaluate(parte => {
    const ya = (z, f) => f(), S4 = { espada: 'ganga', manoD: 1, hombro: 1, parches: 'pecho,brazo' };
    /* ---- las tiras: cada fila, [rótulo, id, lista de opciones de cuadro, recorte] ---- */
    const tira = (anim, o = {}, paso = 1, vista = 'tres4') => SKI.ANIM[vista][anim].map((_, i) => ({ vista, anim, i, ...S4, ...o })).filter((_, i) => i % paso === 0);
    const F = [
      ['hundirse (agua, mofletes, la capa hacia arriba)', 'ski4', tira('hundirse', { agua: .25, onda: .5 })],
      ['andarAgua · 3/4 (agua)', 'ski4', tira('andarAgua', { agua: .5, onda: .25, pieI: 1 })],
      ['andarAgua · lado', 'ski4', tira('andarAgua', { agua: .5, pieI: 1 }, 1, 'lado')],
      ['flotarAtras (6) · miraPie (2, pieI) · reposo: pieI liso, con relieve 1, de frente, de lado, envainada, con etiqueta', 'ski4', [...tira('flotarAtras', { agua: .25 }), ...tira('miraPie', { pieI: 1, relieve: 1 }),
        { vista: 'tres4', anim: 'reposo', i: 0, ...S4, pieI: 1 }, { vista: 'tres4', anim: 'reposo', i: 0, ...S4, pieI: 1, relieve: 1 }, { vista: 'frente', anim: 'reposo', i: 0, ...S4, pieI: 1 }, { vista: 'lado', anim: 'reposo', i: 0, ...S4, pieI: 1 },
        { vista: 'tres4', anim: 'reposo', i: 0, ...S4, espada: 'envainada', pieI: 1 }, { vista: 'tres4', anim: 'reposo', i: 1, ...S4, etiqueta: 1 }]],
      ['guardiaLenta (u: 0 → 1, uno de cada dos)', 'ski4', tira('guardiaLenta', { agua: 0 }, 2).concat(tira('guardiaLenta', { agua: 0 }).slice(-1))],
      ['tajoLento', 'ski4', tira('tajoLento', { agua: .125 }, 2).concat(tira('tajoLento', { agua: 0 }).slice(-1))],
      ['paradaRampa (doblez .6: la hoja hace de rampa)', 'ski4', tira('paradaRampa', { agua: .25, doblez: .6 }, 2).concat(tira('paradaRampa', { agua: 0, doblez: .6 }).slice(-1))],
      ['estocadaLenta', 'ski4', tira('estocadaLenta', { agua: .375 }, 2).concat(tira('estocadaLenta', { agua: 0 }).slice(-1))],
      ['noSuelta (le giran la muñeca; la mano de éter no suelta)', 'ski4', tira('noSuelta', {}, 2).concat(tira('noSuelta').slice(-1))],
      ['sentadoBalda (con etiqueta) · sentadoBorde (con el papel)', 'ski4', [...tira('sentadoBalda', { etiqueta: 1 }), ...tira('sentadoBorde', { pieI: 1 })]],
      ['pisado (6) · respira (6)', 'ski4', [...tira('pisado'), ...tira('respira', { pieI: 1 })]],
      ['giraRueda (Ganga envainada sola) · sinAire (3 de 6)', 'ski4', [...tira('giraRueda', { pieI: 1 }), ...tira('sinAire', { pieI: 1, agua: .5 }, 2)]],
    ];
    const B = typeof REP_ANIM_SK !== 'undefined' ? [
      ...['hundirse', 'comeNumero', 'traga', 'muerdeSoga', 'tiraSoga', 'ofendida', 'pasta'].filter(a => REP_ANIM_SK.brusca[a]).map(a => ['Brusca · ' + a, 'brusca', REP_ANIM_SK.brusca[a].map((_, i) => ({ anim: a, i }))]),
      ...['plomo', 'cangrejito', 'emocionado', 'cuadra', 'planta', 'cuentas', 'golpe'].filter(a => REP_ANIM_SK.pliego && REP_ANIM_SK.pliego[a]).map(a => ['Pliego · ' + a, 'pliego', REP_ANIM_SK.pliego[a].map((_, i) => ({ anim: a, i }))]),
    ] : [];
    /* ---- los planos en el mundo ---- */
    const agua = (enc, f) => t => { camSet(cEnc(...enc)); const hz = toPx(PJ(0, 0, 2600))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2c6c8c'); gr.addColorStop(1, '#123a56'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#c8b88c'; ctx.fillRect(0, hz, W, H - hz); ctx.fillStyle = 'rgba(20,60,90,.45)'; ctx.fillRect(0, hz, W, H - hz); for (let k = 0; k < 12; k++) { const [, y] = toPx(PJ(0, 0, 2600 - k * 190)); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(0, y, W, 2); } ctx.restore(); T0(); f(t); };
    const E = [0, 1000, 3.0, -75, 40, -120, -100], E2 = [0, 1000, 1.6, -150, 40, -400, -150];
    const sk = (t, x, o = {}) => skiSK(ya, t, x, 1000, { espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD'], agua: true, ...o });
    const cruz = (p, col = '#ff3') => { if (!p) return; const [x, y] = toPx(PJ(p[0], -p[1], p[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x - 5, y, 11, 1); ctx.fillRect(x, y - 5, 1, 11); ctx.restore(); T0(); };
    const P = [
      ['burbuja 1 · .64 · .36 (justa)', 2.3, agua(E, t => { sk(t, -150, { burbuja: 1 }); sk(t, 0, { burbuja: .64 }); sk(t, 150, { burbuja: .36 }); })],
      ['burbuja .24 · .1 (pompa en la nariz, sinAire) · 1,15', 2.3, agua(E, t => { sk(t, -150, { burbuja: .24 }); sk(t, 0, { burbuja: .1, anim: 'sinAire' }); sk(t, 150, { burbuja: 1.15, dir: -1 }); })],
      ['el POP (pop = t − .08, − .2, − .4)', 3.0, agua(E, t => { sk(t, -150, { burbuja: 1, pop: t - .08 }); sk(t, 0, { burbuja: 1, pop: t - .2 }); sk(t, 150, { burbuja: 1, pop: t - .4 }); })],
      ['hundirse (sin burbuja; burbujitas por la nariz) · onda 1', 4.1, agua(E, t => { sk(t, -120, { anim: 'hundirse', y: 60, sombra: false }); sk(t, 120, { anim: 'reposo', onda: 1, burbuja: .9 }); })],
      ['andarAgua · flotarAtras · anclas (mano amarilla, punta roja, pieI verde)', 5.2, agua(E, t => { const R = sk(t, -150, { anim: 'andarAgua', burbuja: .82 }); const R2 = sk(t, 60, { anim: 'flotarAtras', i: 3, burbuja: .74, parches: ['pecho', 'brazo', 'hombro', 'manoD', 'pieI'] }); for (const r of [R, R2]) { cruz(r.mano); cruz(r.punta, '#f33'); cruz(r.pieI, '#3f3'); } })],
      ['esgrima lenta: estocadaLenta u=.8 contra paradaRampa u=1 (anclas)', 1.0, agua(E, t => { const R = sk(t, -110, { anim: 'estocadaLenta', u: .8, burbuja: .52 }); const R2 = sk(t, 140, { anim: 'paradaRampa', u: 1, dir: -1, doblez: .6, burbuja: .52 }); cruz(R.punta, '#f33'); cruz(R2.punta, '#f33'); cruz(R2.mano); })],
      ['sentadoBalda con etiqueta (la balda la pone la escena)', 1.0, agua(E, t => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const a = toPx(PJ(-260, -62, 1005)), b_ = toPx(PJ(260, -54, 1005)); ctx.fillStyle = '#6a5038'; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.restore(); T0();
        sk(t, -120, { anim: 'sentadoBalda', y: 62, etiqueta: 1, agua: false }); sk(t, 100, { anim: 'sentadoBorde', y: 62, agua: false, parches: ['pecho', 'brazo', 'hombro', 'manoD', 'pieI'] }); })],
      ['pisado i=1 · miraPie (pieI, relieve 1) · giraRueda (R.rueda)', 1.0, agua(E, t => { sk(t, -170, { anim: 'pisado', i: 1, agua: false }); sk(t, -20, { anim: 'miraPie', agua: false, parches: ['pecho', 'brazo', 'hombro', 'manoD', 'pieI'], relieve: 1 }); const R = sk(t, 130, { anim: 'giraRueda', agua: false, burbuja: .1 }); cruz(R.rueda, '#3ff'); })],
      ['huellaSK en el polvo, cámara alta (largo 34, 60 y 90) + inserto (pantalla)', 1.0, agua([0, 1000, 2.2, -40, 60, -200, -700], t => { huellaSK(ya, t, -60, 900, { ang: 0 }); huellaSK(ya, t, 30, 960, { ang: -.5, largo: 60 }); huellaSK(ya, t, 190, 1000, { ang: .3, largo: 90 }); sk(t, -160, { agua: false }); huellaSK(null, t, 0, 0, { pantalla: [W * .78, H * .3, H * .5], ang: .2 }); })],
      ['Brusca hundirse · Pliego plomo (o.y, sin sombra)', 2.2, agua(E, t => { monstruoSK(ya, t, 'brusca', -130, 1000, { anim: 'hundirse', y: 50, sombra: false }); monstruoSK(ya, t, 'pliego', 110, 1000, { anim: 'plomo', y: 70, sombra: false }); })],
      ['Brusca muerdeSoga i=4 · tiraSoga i=5 (la soga la pinta la escena hasta R.boca)', 1.0, agua(E, t => { for (const [x, o] of [[-150, { anim: 'muerdeSoga', i: 4 }], [90, { anim: 'tiraSoga', i: 5 }]]) { const R = monstruoSK(ya, t, 'brusca', x, 1000, o), b_ = toPx(PJ(R.boca[0], -R.boca[1], R.boca[2])), a_ = toPx(PJ(x + 68, -330, 1000)), c_ = Math.max(1, Math.round(2.6 * PS(1000) * U));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.ceil(Math.hypot(a_[0] - b_[0], a_[1] - b_[1]) / c_); for (let i = 0; i <= n; i++) { const X = Math.round((b_[0] + (a_[0] - b_[0]) * i / n) / c_) * c_, Y = Math.round((b_[1] + (a_[1] - b_[1]) * i / n) / c_) * c_; ctx.fillStyle = i % 3 ? 'rgb(200,174,124)' : 'rgb(138,110,76)'; ctx.fillRect(X, Y, c_, c_); ctx.fillStyle = i % 3 === 1 ? 'rgb(138,110,76)' : 'rgb(200,174,124)'; ctx.fillRect(X + c_, Y, c_, c_); } ctx.restore(); T0(); cruz(R.boca, '#f33'); } })],
      ['Brusca ofendida (alga) · pasta · Pliego cuadra i=3 · planta i=4', 1.0, agua(E, t => { monstruoSK(ya, t, 'brusca', -230, 1000, { anim: 'ofendida', alga: 1 }); monstruoSK(ya, t, 'brusca', -90, 1000, { anim: 'pasta' }); monstruoSK(ya, t, 'pliego', 40, 1000, { anim: 'cuadra', i: 3 }); monstruoSK(ya, t, 'pliego', 170, 1000, { anim: 'planta', i: 4 }); })],
      ['suelaSK (inserto)', 1.0, t => { fill('#0c1018'); if (typeof suelaSK === 'function') suelaSK(null, t, { pantalla: [W * .5, H * .5, H * .86], rot: .12 }); }],
      ['pieEterSK (inserto): relieve 1', 1.0, t => { fill('#1a2430'); if (typeof pieEterSK === 'function') pieEterSK(null, t, { pantalla: [W * .5, H * .56, 7], relieve: 1 }); }],
      ['pieEterSK: éter a medio poner (.5) · relieve .3 (Grímr lo alisa)', 1.0, t => { fill('#1a2430'); if (typeof pieEterSK === 'function') { pieEterSK(null, t, { pantalla: [W * .27, H * .56, 4], relieve: 1, eter: .5 }); pieEterSK(null, t, { pantalla: [W * .75, H * .56, 4], relieve: .3 }); } }],
    ];
    const hacerF = parte === '' || parte === 'cuadros', hacerB = parte === '' || parte === 'reparto', hacerP = parte === '' || parte === 'mundo';
    const filas = [...(hacerF ? F : []), ...(hacerB ? B : [])], fh = 206, fw = 150, tw = 640, th = 360, rowsP = hacerP ? Math.ceil(P.length / 3) : 0;
    const S = document.createElement('canvas'); S.width = 1920; S.height = filas.length * (fh + 18) + rowsP * (th + 20) + 4; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
    g.fillStyle = '#39414a'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
    filas.forEach(([rot, id, L], j) => { const y0 = j * (fh + 18); g.fillStyle = '#20262c'; g.fillRect(0, y0, S.width, 18); g.fillStyle = '#ddd'; g.fillText(rot, 4, y0 + 13);
      L.forEach((f, i) => { const c = elencoCanvas(id, f), E_ = ELENCO[id], k = id === 'ski4' ? 2 : 3, x = 10 + i * (id === 'ski4' ? fw : 230) + (id === 'ski4' ? 60 : 100), yb = y0 + 18 + (id === 'ski4' ? 150 : 180);
        g.fillStyle = '#566270'; g.fillRect(x - 60, yb, 130, 1); g.drawImage(c, Math.round(x - (c.foot + .5) * k), Math.round(yb - (E_.suelo + 1) * k), c.width * k, c.height * k); }); });
    const yP = filas.length * (fh + 18);
    if (hacerP) P.forEach(([rot, t, f], i) => { window.__prueba = f; window.__seek(t, 2); const x = (i % 3) * tw, y = yP + Math.floor(i / 3) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#20262c'; g.fillRect(x, y, tw, 20); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
    window.__prueba = null;
    return S.toDataURL('image/png'); }, parte);
  const nombre = parte ? `ski4_${parte}.png` : 'hoja_ski4.png';
  fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64'));
  console.log(nombre, '· errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  await b.close();
})();
