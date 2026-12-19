/* SKI · capítulo 6 · hojas de lo nuevo de SKI, Brusca y Pliego (agente K4: ../src/ski.js, 10_reparto.js, 11_reparto2.js).
   uso: SK_TAG=k4 node pruebas/ski6.js [parte]   → pruebas/out/hoja_ski6.png (SKI: tiras ×2 y planos en una sala de prueba)
                                                  y pruebas/out/hoja_brusca_pliego6.png (Brusca y Pliego: tiras ×3 y planos)
        parte: 'ski' | 'reparto' (solo esa hoja) · 'tiras' | 'planos' (solo esa mitad, en pruebas/out/ski6_<parte>.png)
        SK_HTML=ruta.html: otro HTML que no sea ../dist/ski-cap6<tag>.html · GRANDE=1: los planos a 1280×720, en una columna · PLANO=3,4: solo esos planos (desde 0)
   En los planos, las cruces son los anclajes (amarillo: mano · rojo: boca / punta · verde: sitio · cian: R.llave.anilla, testa · magenta: R.papel, R.lengua).
   Mide además lo que cuesta un cuadro nuevo (horneado y en caché). Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', parte = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + (process.env.SK_HTML ? path.resolve(process.env.SK_HTML) : path.resolve(__dirname, `../dist/ski-cap6${tag}.html`)) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const hojas = await p.evaluate(({ parte, grande, cuales }) => {
    const S6 = { espada: 'ganga', parches: 'pecho,brazo', hombro: 1, manoD: 1, indiceD: 1, pieI: 1, hombroD: 1 };
    const tira = (anim, o = {}, paso = 1, vista = 'tres4') => { const L = SKI.ANIM[vista][anim].map((_, i) => ({ vista, anim, i, ...S6, ...o })); return paso > 1 ? L.filter((_, i) => i % paso === 0 || i === L.length - 1) : L; };
    const uno = (anim, i, o = {}, vista = 'tres4') => ({ vista, anim, i, ...S6, ...o });
    const V = ['tres4', 'lado', 'frente', 'espalda'];
    const F = [
      ['lana (8: hundido hasta la cintura, o.cintura corta el cuadro) · miraArriba (4)', 'ski4', [...tira('lana'), ...tira('miraArriba')]],
      ['susto (6, una; desplaza −8) · girado (4: de espaldas, asoma la máscara) · firme (4)', 'ski4', [...tira('susto'), ...tira('girado'), ...tira('firme')]],
      ['taza (4, sentado) · bebe (10, una; sentado)', 'ski4', [...tira('taza'), ...tira('bebe')]],
      ['sentadoMesa (4) · nudillos (8, una; toc en el cuadro 2) · miraManoSentado (4)', 'ski4', [...tira('sentadoMesa'), ...tira('nudillos'), ...tira('miraManoSentado')]],
      ['nudillosPie (8, una) · empuja (6, una)', 'ski4', [...tira('nudillosPie'), ...tira('empuja')]],
      ['cambia (12, o.u): de gorro a tapete · y con de: \'tapete\' (uno de cada dos)', 'ski4', [...tira('cambia'), ...tira('cambia', { de: 'tapete' }, 2)]],
      ['cabezazo (6, una; desplaza −6) · agachadoAnda (8, avanza 2)', 'ski4', [...tira('cabezazo'), ...tira('agachadoAnda')]],
      ['puntillas (8) · engancha (12, o.u; Ganga en la mano)', 'ski4', [...tira('puntillas'), ...tira('engancha')]],
      ['tira (4) · arrastra (8) · correLlave (6)', 'ski4', [...tira('tira'), ...tira('arrastra'), ...tira('correLlave')]],
      ['meteBrazo (12, o.u; con antebrazoD 0 desde el cuadro 7) · echa (12, o.u; bolsa 40 → 0)', 'ski4', [...tira('meteBrazo').map((f, i) => i >= 7 ? { ...f, parches: 'pecho,brazo', antebrazoD: 1, antebrazoU: (i - 7) / 8 } : f), ...tira('echa', {}, 2)]],
      ['ariete (8) · gira (8: una vuelta) · cuentaBotones (8) · llora (4)', 'ski4', [...tira('ariete'), ...tira('gira'), ...tira('cuentaBotones', {}, 2), ...tira('llora')]],
      ['antebrazoD: antebrazoU 0 · .25 · .5 · .75 · 1 (en 3/4 con el brazo delante) · en las cuatro vistas', 'ski4', [...[0, .25, .5, .75, 1].map(u => uno('meteBrazo', 11, { antebrazoD: 1, antebrazoU: u })), ...V.map(v => ({ vista: v, ...S6, antebrazoD: 1 }))]],
      ['piernaD (capítulo 7): piernaU 0 · .25 · .5 · .75 · 1 · andar · en las cuatro vistas', 'ski4', [...[0, .25, .5, .75, 1].map(u => uno('reposo', 0, { piernaD: 1, piernaU: u })), uno('andar', 2, { piernaD: 1 }), ...V.map(v => ({ vista: v, ...S6, piernaD: 1 }))]],
      ['orejaI (capítulo 8): orejaU 0 · .5 · 1 · en tres vistas (de lado no se ve) · todo a la vez (dir −1)', 'ski4', [...[0, .5, 1].map(u => uno('reposo', 0, { orejaI: 1, orejaU: u })), ...['frente', 'espalda'].map(v => ({ vista: v, ...S6, orejaI: 1 })), uno('andar', 2, { antebrazoD: 1, piernaD: 1, orejaI: 1, dir: -1 })]],
      ['gorro en las cuatro vistas · andar · correr · sentado (taza) · de espaldas (girado) · hundido (lana) · cambia u=.3 (en la mano)', 'ski4', [...V.map(v => ({ vista: v, ...S6, gorro: 1 })), uno('andar', 2, { gorro: 1 }), uno('correr', 1, { gorro: 1 }), uno('taza', 0, { gorro: 1 }), uno('girado', 0, { gorro: 1 }), uno('lana', 3, { gorro: 1 }), uno('cambia', 3)]],
      ['tapete en las cuatro vistas · andar · correr · sentadoMesa · girado · firme · cambia u=.7 (en la mano)', 'ski4', [...V.map(v => ({ vista: v, ...S6, tapete: 1 })), uno('andar', 2, { tapete: 1 }), uno('correr', 1, { tapete: 1 }), uno('sentadoMesa', 0, { tapete: 1 }), uno('girado', 0, { tapete: 1 }), uno('firme', 0, { tapete: 1 }), uno('cambia', 8)]],
    ];
    const rep = (id, lista) => lista.filter(g => g.every(a => REP_ANIM_SK[id] && REP_ANIM_SK[id][a])).map(g => [(id === 'brusca' ? 'Brusca · ' : 'Pliego · ') + g.map(a => `${a} (${REP_ANIM_SK[id][a].length})`).join(' · '), id, g.flatMap(a => REP_ANIM_SK[id][a].map((_, i) => ({ anim: a, i })))]);
    const B = [
      ...rep('brusca', [['pastaLana'], ['gorro', 'asiente'], ['comeParte'], ['comeServilleta'], ['agachada'], ['olfatea'], ['arrancaPapel'], ['andar6']]),
      ['Brusca · con o.gorro: reposo6 · comeEtiqueta i=3 · estira i=3 · digna', 'brusca', [...REP_ANIM_SK.brusca.reposo6.map((_, i) => ({ anim: 'reposo6', i, gorro: 1 })), { anim: 'comeEtiqueta', i: 3, gorro: 1 }, { anim: 'estira', i: 3, gorro: 1 }, { anim: 'digna', i: 0, gorro: 1 }]],
      ...rep('pliego', [['mideHilo'], ['huele', 'llora'], ['silla'], ['tesoro'], ['sueltaBotones'], ['pesado'], ['desmayo']]),
    ];
    /* ---- los planos en el mundo ---- */
    const capas = f => t => { const L = []; f(t, (z, fn) => L.push([z, fn])); L.sort((a, b_) => b_[0] - a[0]); for (const q of L) q[1](); };
    const rect = (x0, y0, x1, y1, z, col) => { const a = toPx(PJ(x0, -y1, z)), b_ = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.restore(); T0(); };
    const sala = (enc, f, o = {}) => t => { camSet(cEnc(...enc)); const hz = toPx(PJ(0, 0, 2600))[1];
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(176,150,132)'; ctx.fillRect(0, 0, W, hz); ctx.fillStyle = 'rgb(150,62,58)'; ctx.fillRect(0, hz, W, H - hz);
      for (let k = 0; k < 14; k++) { const [, y] = toPx(PJ(0, 0, 2600 - k * 170)); ctx.fillStyle = 'rgb(128,48,46)'; ctx.fillRect(0, y, W, 2); } ctx.restore(); T0();
      if (o.pared) rect(-2000, 0, 2000, 600, o.pared, 'rgb(210,190,160)');
      capas(f)(t); };
    const cruz = (put, p, col = '#ff3') => { if (!p) return; put(-9999, () => { const [x, y] = toPx(PJ(p[0], -p[1], p[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x - 5, y, 11, 1); ctx.fillRect(x, y - 5, 1, 11); ctx.restore(); T0(); }); };
    const mesa = (put, x0, x1, alto, z, col = '#e8dcc4') => put(z - 6, () => rect(x0, alto - 4, x1, alto, z - 6, col));
    const PAR = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD'];
    const sk = (put, t, x, o = {}, z = 1000) => skiSK(put, t, x, z, { espada: 'ganga', parches: PAR, ...o });
    const pl = (put, t, x, o = {}, z = 1000) => seresSK(put, t, 'pliego', x, z, o), br = (put, t, x, o = {}, z = 1000) => monstruoSK(put, t, 'brusca', x, z, o);
    const E = [0, 1000, 2.6, -85, 30, -160, -110], E2 = [0, 1000, 2.3, -95, 30, -200, -120], EC = [0, 1000, 4.4, -150, 0, -40, -150];
    const PS6 = [
      ['gorro y tapete puestos (o.gorro, o.tapete) · cambia u = .3 · .7 (de gorro a tapete) · antebrazoD con antebrazoU .5', 1.0, sala(E, (t, put) => { sk(put, t, -260, { gorro: 1 }); sk(put, t, -130, { tapete: 1, anim: 'andar' }); sk(put, t, 0, { anim: 'cambia', u: .3 }); sk(put, t, 130, { anim: 'cambia', u: .7 }); sk(put, t, 260, { parches: [...PAR, 'antebrazoD'], antebrazoU: .5, anim: 'meteBrazo', u: 1 }); })],
      ['lana: hundido en la alfombra (la lana la pone el decorado: aquí, una franja de 19 px · 49 cm, SKI.SITIO.lana.cintura) · miraArriba · susto', 1.0, sala(E, (t, put) => { sk(put, t, -220, { anim: 'lana', gorro: 1 }); put(990, () => rect(-400, 0, -40, SKI.SITIO.lana.cintura[1] * SKI.cell, 990, 'rgb(160,52,50)')); sk(put, t, 40, { anim: 'miraArriba' }); sk(put, t, 220, { anim: 'susto', i: 3 }); })],
      ['taza y bebe sentados (o.y = el asiento, 40 cm) a la mesa (R.sitio.mesa, verde) · nudillos i=2 (R.sitio.toc)', 1.0, sala(E, (t, put) => { [['taza', {}], ['bebe', { i: 4 }], ['nudillos', { i: 2 }]].forEach(([anim, o], n) => { const x = -230 + n * 190, R = sk(put, t, x, { anim, y: 40, sombra: false, ...o });
        put(1003, () => rect(x - 22, 0, x + 22, 40, 1003, '#7a5638')); if (R.sitio) { mesa(put, R.sitio.mesa ? R.sitio.mesa[0] - 10 : x, (R.sitio.mesa ? R.sitio.mesa[0] : x) + 120, R.sitio.mesa ? R.sitio.mesa[1] : 72, 1000); for (const q in R.sitio) cruz(put, R.sitio[q], '#3f3'); } cruz(put, R.mano); }); })],
      ['empuja i=2 (R.sitio.mano) · cabezazo i=0 (R.sitio.golpe) · girado · firme', 1.0, sala(E, (t, put) => { const R = sk(put, t, -260, { anim: 'empuja', i: 2 }); cruz(put, R.sitio.mano, '#3f3'); const R2 = sk(put, t, -60, { anim: 'cabezazo', i: 0 }); cruz(put, R2.sitio.golpe, '#3f3'); sk(put, t, 120, { anim: 'girado', tapete: 1 }); sk(put, t, 260, { anim: 'firme', gorro: 1 }); })],
      ['la Llave (o.llave: la de K3 si está, si no la de respaldo; cian: R.llave.anilla): arrastra · correLlave · ariete · engancha u=.8 · tira', 1.0, sala(E2, (t, put) => { [['arrastra', { i: 2 }], ['correLlave', { i: 1 }], ['ariete', { i: 3 }], ['engancha', { u: .8 }], ['tira', { i: 2 }]].forEach(([anim, o], n) => { const R = sk(put, t, -230 + n * 140, { anim, llave: 1, ...o }); if (R.llave) cruz(put, R.llave.anilla, '#3ff'); cruz(put, R.punta, '#f33'); }); })],
      ['gira (una vuelta: i = 0 · 2 · 4 · 6; la Llave metida en la pared, R.sitio.eje) · meteBrazo u = .55 (R.sitio.boca) · echa u = .7 (R.sitio.cae)', 1.0, sala(E2, (t, put) => { [0, 2, 4, 6].forEach((i, n) => { const R = sk(put, t, -340 + n * 120, { anim: 'gira', i, llave: 1 }); cruz(put, R.sitio.eje, '#3f3'); });
        const R = sk(put, t, 150, { anim: 'meteBrazo', u: .55 }); cruz(put, R.sitio.boca, '#3f3'); const R2 = sk(put, t, 300, { anim: 'echa', u: .7, bolsa: 40 }); cruz(put, R2.sitio.cae, '#3f3'); })],
      ['los parches de los capítulos 7 y 8: piernaD (piernaU .3 · 1) · orejaI (orejaU .5 · 1) · todo con gorro · cuentaBotones · llora', 1.0, sala(E2, (t, put) => { sk(put, t, -300, { parches: [...PAR, 'piernaD'], piernaU: .3 }); sk(put, t, -180, { parches: [...PAR, 'piernaD'] }); sk(put, t, -60, { parches: [...PAR, 'orejaI'], orejaU: .5 });
        sk(put, t, 60, { parches: [...PAR, 'orejaI', 'piernaD', 'antebrazoD'], gorro: 1 }); sk(put, t, 180, { anim: 'cuentaBotones', i: 4 }); sk(put, t, 300, { anim: 'llora' }); })],
    ];
    const PR6 = [
      ['Brusca pastaLana (también con anim: \'pasta\') · gorro (firme, mala cara) · asiente · con o.gorro andando (andar → andar6)', 1.0, sala(E2, (t, put) => { br(put, t, -330, { anim: 'pastaLana', i: 3 }); br(put, t, -170, { anim: 'pasta', i: 5 }); br(put, t, -10, { anim: 'gorro' }); br(put, t, 150, { anim: 'asiente', i: 1 }); br(put, t, 310, { anim: 'andar', gorro: 1 }); })],
      ['Brusca comeParte i=2 · comeServilleta i=2 de la mesa (R.boca, rojo) · agachada · olfatea un rastro de botones', 1.0, sala(E2, (t, put) => { const R = br(put, t, -330, { anim: 'comeParte', i: 2 }); cruz(put, R.boca, '#f33'); mesa(put, -110, -30, 58, 1003); const R2 = br(put, t, -150, { anim: 'comeServilleta', i: 2 }); cruz(put, R2.boca, '#f33');
        br(put, t, 60, { anim: 'agachada', i: 2 }); br(put, t, 260, { anim: 'olfatea', i: 2 }); })],
      ['Brusca arrancaPapel i = 2 · 5 · 7 · 9 (rojo: R.boca · magenta: R.papel, el cabo de la pared)', 1.0, sala(E2, (t, put) => { put(1006, () => rect(-500, 0, 500, 200, 1006, 'rgb(224,206,176)')); [2, 5, 7, 9].forEach((i, n) => { const R = br(put, t, -330 + n * 200, { anim: 'arrancaPapel', i }); cruz(put, R.boca, '#f33'); cruz(put, R.papel, '#f3f'); }); })],
      ['Pliego mideHilo i=5 · huele · silla (en una silla de muñeca, o.y = 30) · tesoro (en lo alto de un montón, o.y = 40)', 1.0, sala(E, (t, put) => { pl(put, t, -250, { anim: 'mideHilo', i: 5 }); pl(put, t, -110, { anim: 'huele' }); put(1003, () => rect(0, 0, 50, 30, 1003, '#a8784c')); pl(put, t, 25, { anim: 'silla', y: 30, sombra: false });
        put(1003, () => rect(150, 0, 260, 40, 1003, '#c8a050')); pl(put, t, 205, { anim: 'tesoro', y: 40, sombra: false }); })],
      ['Pliego sueltaBotones · pesado · desmayo i = 1 · 3 · 5 · llora (y SKI llora con él)', 1.0, sala(E, (t, put) => { pl(put, t, -300, { anim: 'sueltaBotones', i: 2 }); pl(put, t, -170, { anim: 'pesado', i: 1 }); [1, 3, 5].forEach((i, n) => pl(put, t, -40 + n * 90, { anim: 'desmayo', i })); pl(put, t, 200, { anim: 'llora' }); sk(put, t, 290, { anim: 'llora', dir: -1 }); })],
    ];
    /* ---- componer ---- */
    const hoja = (filas, planos, medio) => { const hacerF = medio !== 'planos', hacerP = medio !== 'tiras', ff = hacerF ? filas : [], pp = hacerP ? planos.filter((_, i) => !cuales || cuales.includes(i)) : [];
      const alto = id => (id === 'ski4' ? 216 : 190), cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360; let y = 0; const Y = ff.map(([, id]) => { const y0 = y; y += alto(id) + 18; return y0; }), yP = y, rowsP = Math.ceil(pp.length / cols);
      const S = document.createElement('canvas'); S.width = grande && !ff.length ? 1280 : 1920; S.height = yP + rowsP * (th + 20) + 4; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
      g.fillStyle = '#39414a'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      ff.forEach(([rot, id, L], j) => { const y0 = Y[j]; g.fillStyle = '#20262c'; g.fillRect(0, y0, S.width, 18); g.fillStyle = '#ddd'; g.fillText(rot, 4, y0 + 13);
        const esS = id === 'ski4', k = esS ? 2 : 3, paso = Math.min(esS ? 150 : id === 'brusca' ? 190 : 235, Math.floor(1900 / L.length)), yb = y0 + 18 + (esS ? 176 : 172);
        L.forEach((f, i) => { const c = elencoCanvas(id, f), E_ = ELENCO[id], x = 10 + i * paso + (esS ? 66 : id === 'brusca' ? 92 : 96);
          g.fillStyle = '#566270'; g.fillRect(x - 50, yb, 110, 1); g.drawImage(c, Math.round(x - (c.foot + .5) * k), Math.round(yb - (E_.suelo + 1) * k), c.width * k, c.height * k); }); });
      pp.forEach(([rot, t, f], i) => { window.__prueba = f; window.__seek(t, 2); const x = (i % cols) * tw, y1 = yP + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y1 + 20, tw, th); g.fillStyle = '#20262c'; g.fillRect(x, y1, tw, 20); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y1 + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); };
    /* ---- lo que cuesta: un cuadro nuevo horneado y el mismo ya en caché (ms) ---- */
    const coste = () => { const m = (f, n = 1) => { const a = performance.now(); for (let k = 0; k < n; k++) f(); return (performance.now() - a) / n; };
      const nuevos = [['ski4', { vista: 'tres4', anim: 'gira', i: 5, ...S6, gorro: 1, tapete: 1, antebrazoD: 1, piernaD: 1, orejaI: 1 }], ['ski4', { vista: 'tres4', anim: 'cambia', i: 7, ...S6 }], ['brusca', { anim: 'arrancaPapel', i: 6, gorro: 1 }], ['pliego', { anim: 'sueltaBotones', i: 3 }]];
      const r = {}; for (const [id, f] of nuevos) { r[id + ' ' + f.anim + ' (horneado)'] = +m(() => elencoCanvas(id, { ...f, _k: Math.random() })).toFixed(2); r[id + ' ' + f.anim + ' (en caché)'] = +m(() => elencoCanvas(id, f), 200).toFixed(3); }
      const nada = () => {}; skiSK(nada, 1, 0, 1000, { anim: 'arrastra', i: 2, llave: 1, espada: 'ganga', parches: PAR }); r['skiSK arrastra + llave (sin pintar)'] = +m(() => skiSK(nada, 1, 0, 1000, { anim: 'arrastra', i: 2, llave: 1, espada: 'ganga', parches: PAR }), 200).toFixed(3);
      return r; };
    const medio = parte === 'tiras' ? 'tiras' : parte === 'planos' ? 'planos' : '';
    const res = {};
    if (parte !== 'reparto') res.ski = hoja(F, PS6, medio);
    if (parte !== 'ski') res.reparto = hoja(B, PR6, medio);
    res.coste = JSON.stringify(coste());
    return res; }, { parte, grande: !!process.env.GRANDE, cuales: process.env.PLANO ? process.env.PLANO.split(',').map(Number) : null });
  const suf = ['tiras', 'planos'].includes(parte) ? '_' + parte : process.env.GRANDE || process.env.PLANO ? '_prueba' : '';
  for (const [q, url] of Object.entries(hojas)) { if (q === 'coste') { console.log('coste (ms):', url); continue; } const nombre = suf ? `ski6_${q}${suf}.png` : q === 'ski' ? 'hoja_ski6.png' : 'hoja_brusca_pliego6.png'; fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log(nombre); }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
