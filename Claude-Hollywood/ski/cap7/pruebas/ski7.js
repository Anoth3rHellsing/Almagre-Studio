/* SKI · capítulo 7 · hojas de lo nuevo de SKI, Brusca, Pliego y la Recolectora (agente K7: src/10_ski7.js).
   uso: SK_TAG=k7 node pruebas/ski7.js [parte]   → pruebas/out/hoja_ski7.png (SKI: tiras ×2 con anclajes y planos)
                                                  y pruebas/out/hoja_reparto7.png (con Brann, Pim, el ogro, Rescoldo, Brusca, Pliego y la Recolectora)
        parte: 'ski' | 'reparto' · 'tiras' | 'planos' (solo esa mitad) · PLANO=0,3 (solo esos planos) · GRANDE=1 (planos a 1280×720)
   Cruces: amarillo R.mano / manoI · rojo R.punta · verde sitio / anclajes sk7 · cian R.hombroD · magenta lo del otro (mano de Brann, de Pim, cintura del ogro). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', parte = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap7${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const hojas = await p.evaluate(({ parte, grande, cuales }) => {
    const S7 = { espada: 'ganga', parches: 'pecho,brazo,sk7b2,sk7tpl', hombro: 1, manoD: 1, indiceD: 1, pieI: 1, hombroD: 1, antebrazoD: 1, piernaD: 1 };
    const tira = (anim, o = {}, paso = 1) => { const L = SKI.ANIM.tres4[anim].map((_, i) => ({ vista: 'tres4', anim, i, ...S7, ...o })); return paso > 1 ? L.filter((_, i) => i % paso === 0 || i === L.length - 1) : L; };
    const T = a => `${a} (${SKI.ANIM.tres4[a].length}×${SKI.ANIM_T.tres4[a]}${SKI.UNA.includes(a) ? ', una' : ''})`;
    const fila = (as, o = {}, paso = 1) => [as.map(T).join(' · '), 'ski4', as.flatMap(a => tira(a, o, paso))], ancha = (as, paso = 1) => [...fila(as, {}, paso), 1];
    const F = [fila(['desenvaina', 'discurso']), fila(['bolsaMano', 'pesa', 'levantado']), fila(['sentadoRueda', 'miraManoRueda', 'sentadoYunque', 'hombro', 'brazoLeido']), fila(['bajaYunques', 'daEspada']),
      fila(['tiembla', 'tiemblaSentado', 'sube']), fila(['planta', 'corre', 'frenaSeco']), fila(['calaOlla', 'senalaPliego']), fila(['empujaFila', 'tentetieso'], {}, 1), fila(['gangaCruzada', 'blanco', 'borde']),
      fila(['alzaGanga', 'suelta']), ancha(['agarra']), ancha(['resbalaBorde']), ancha(['apoyaPierna', 'crac'], 2), ancha(['palanca']), fila(['caeEspalda']), fila(['tumbado', 'firmaRecibo', 'rie']), fila(['bolsasHombro', 'pieTarro']),
      fila(['manoEscurre']), fila(['cae', 'caeDeEspaldas', 'aterriza'])];
    const rep = (id, lista) => lista.map(g => [(id === 'brusca' ? 'Brusca · ' : 'Pliego · ') + g.map(a => `${a} (${REP_ANIM_SK[id][a].length}×${REP_ANIM_T_SK[id][a]})`).join(' · '), id, g.flatMap(a => REP_ANIM_SK[id][a].map((_, i) => ({ anim: a, i })))]);
    const B = [...rep('brusca', [['comeMandil'], ['enTarro'], ['saltaTarro']]), ...rep('pliego', [['numero', 'salta'], ['leeContrato', 'huele']])];
    /* ---- los planos ---- */
    const capas = f => t => { const L = []; f(t, (z, fn) => L.push([z, fn])); L.sort((a, b_) => b_[0] - a[0]); for (const q of L) q[1](); };
    const rect = (x0, y0, x1, y1, z, col) => { const a = toPx(PJ(x0, -y1, z)), b_ = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.restore(); T0(); };
    const sala = (enc, f, o = {}) => t => { camSet(cEnc(...enc)); const hz = toPx(PJ(0, 0, 2600))[1];
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = o.fondo || 'rgb(64,40,40)'; ctx.fillRect(0, 0, W, hz); ctx.fillStyle = o.suelo || 'rgb(82,70,66)'; ctx.fillRect(0, hz, W, H - hz); ctx.restore(); T0();
      capas(f)(t); };
    const cruz = (put, P, col = '#ff3') => { if (!P) return; put(-9999, () => { const [x, y] = toPx(PJ(P[0], -P[1], P[2] ?? 1000)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x - 5, y, 11, 1); ctx.fillRect(x, y - 5, 1, 11); ctx.restore(); T0(); }); };
    const cruces = (put, R) => { cruz(put, R.mano); cruz(put, R.manoI); cruz(put, R.punta, '#f33'); cruz(put, R.hombroD, '#3ff'); if (R.sitio) for (const q in R.sitio) cruz(put, R.sitio[q], '#3f3'); };
    const Z = 1000, sk = (put, t, x, o = {}, z = Z) => ski7SK(put, t, x, z, { estado: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD'], ...o });
    const E = [0, Z, 2.6, -85, 30, -160, -110], E2 = [0, Z, 2.2, -95, 30, -200, -120], EC = [-40, Z, 2.4, 0, 30, -220, -110], EA = [0, Z, 1.5, -40, 40, -300, -100];
    const PS = [
      ['templada (destello cada 1,8 s) · desenvaina i=9 · discurso · bolsaMano (bolsas 1) · pesa (bolsas 2) · bolsas al cinto (2) y al hombro', 1.0, sala(E, (t, put) => {
        cruces(put, sk(put, 1.62, -300, { anim: 'desenvaina', i: 9, templada: true })); cruces(put, sk(put, t, -170, { anim: 'discurso', templada: true })); cruces(put, sk(put, t, -40, { anim: 'bolsaMano', bolsas: 1 }));
        cruces(put, sk(put, t, 90, { anim: 'pesa', i: 2, bolsas: 2 })); sk(put, t, 200, { bolsas: 2 }); sk(put, t, 300, { bolsas: 2, bolsasHombro: true, dir: -1 }); })],
      ['humea (1 · .5) con piernaD · tentetieso i = 0 · 4 · 6 · 10 · blanco i=4 · frenaSeco i=2', 1.3, sala(E2, (t, put) => {
        sk(put, t, -380, { parches: ['pecho', 'brazo', 'hombroD', 'manoD', 'piernaD'], humea: 1 }); sk(put, t, -280, { parches: ['pecho', 'brazo', 'piernaD'], piernaU: .5, humea: .5, anim: 'planta' });
        [0, 4, 6, 10].forEach((i, n) => cruces(put, sk(put, t, -160 + n * 110, { anim: 'tentetieso', i }))); sk(put, t, 290, { anim: 'blanco', i: 4 }); sk(put, t, 380, { anim: 'frenaSeco', i: 2, dir: -1 }); })],
      ['suelta i=0 · 4 · 7 (R.ganga: el puño, verde) y Ganga suelta con sk7GangaSK (ang 0 · 30 · 200; templada) · alzaGanga i=6 · calaOlla i=6 (R.punta)', 1.0, sala(E2, (t, put) => {
        [0, 4, 7].forEach((i, n) => { const R = sk(put, t, -380 + n * 120, { anim: 'suelta', i, templada: true }); if (R.ganga) cruz(put, R.ganga.puno, '#3f3'); });
        sk7GangaSK(put, t, -20, 4, Z, { ang: 0 }); sk7GangaSK(put, t, 60, 10, Z, { ang: 30, templada: true }); sk7GangaSK(put, t, 150, 90, Z, { ang: 200 });
        cruces(put, sk(put, t, 250, { anim: 'alzaGanga', i: 6 })); cruces(put, sk(put, t, 360, { anim: 'calaOlla', i: 6 })); })],
      ['el borde (x 0; el hueco a la izquierda): Brann cuelga (magenta: su mano del borde y la muñeca) · SKI agarra i=6 con sk7BordeSK · el marco (x de sk7BordeSK.pie)', 1.0, sala(EC, (t, put) => {
        const B = sk7BordeSK(0, -1); put(Z - 2, () => rect(0, -40, 700, 0, Z - 2, '#4c4a52')); put(Z + 5, () => rect(B.pie[0] + 4, 0, B.pie[0] + 60, 120, Z + 5, '#c8502a'));
        const Rb = ciaSK(put, t, 'brann', -40, Z + 2, { anim: 'cuelga', dir: -1, y: -285 }); cruz(put, [0, 0, Z], '#f3f'); cruz(put, [3, -24, Z], '#f3f');
        const R = sk(put, t, B.x, { anim: 'agarra', i: 6, dir: -1, parches: ['pecho', 'brazo', 'manoD', 'hombroD'] }); cruces(put, R); for (const q in R.sk7) cruz(put, R.sk7[q], '#3f3'); })],
      ['resbalaBorde i=7 · apoyaPierna i=7 (la bota contra el marco: R.sk7.pie) · crac i=1 · palanca i=9 (humea)', 1.0, sala(EC, (t, put) => {
        const B = sk7BordeSK(0, -1); put(Z - 2, () => rect(0, -40, 700, 0, Z - 2, '#4c4a52')); put(Z + 5, () => rect(B.pie[0] + 4, 0, B.pie[0] + 60, 120, Z + 5, '#c8502a'));
        const an = [['resbalaBorde', 7], ['apoyaPierna', 7], ['crac', 1], ['palanca', 9]][Math.floor(t * 4) % 4];
        const R = sk(put, t, B.x, { anim: an[0], i: an[1], dir: -1, parches: ['pecho', 'brazo', 'manoD', 'hombroD', 'piernaD'], piernaU: .6, humea: 1 }); cruces(put, R); for (const q in R.sk7) cruz(put, R.sk7[q], '#3f3'); })],
      ['apoyaPierna · crac · palanca · caeEspalda · tumbado · cae · caeDeEspaldas (de un vistazo, sin el borde)', 1.0, sala(E2, (t, put) => {
        [['apoyaPierna', 7], ['crac', 2], ['palanca', 9], ['caeEspalda', 4], ['tumbado', 0], ['cae', 0], ['caeDeEspaldas', 0]].forEach(([anim, i], n) => sk(put, t, -380 + n * 125, { anim, i, parches: ['pecho', 'brazo', 'manoD', 'piernaD'], y: anim.startsWith('cae') && anim !== 'caeEspalda' ? 60 : 0 })); })],
      ['manoEscurre i = 0 · 5 · 7 · 9 · 11 · pieTarro (R.sk7.pieI) · aterriza i=1 · bolsasHombro i=5 (bolsas 2)', 1.0, sala(E2, (t, put) => {
        [0, 5, 7, 9, 11].forEach((i, n) => { const R = sk(put, t, -380 + n * 105, { anim: 'manoEscurre', i, y: 80 }); cruz(put, R.mano); });
        const R = sk(put, t, 170, { anim: 'pieTarro' }); cruz(put, R.sk7.pieI, '#3f3'); sk(put, t, 280, { anim: 'aterriza', i: 1 }); sk(put, t, 380, { anim: 'bolsasHombro', i: 5, bolsas: 2 }); })],
    ];
    const PR = [
      ['el ogro levanta a SKI (alzado; cintura en 18, 224) y lo aprieta (aprieta; pecho en 52, 109; SKI gangaCruzada); Pim abraza la pierna (19, 32)', 1.0, sala(EA, (t, put) => {
        ciaSK(put, t, 'ogro', -300, Z + 3, { anim: 'alzado' }); const L = sk7PonSK('levantado', 0, 'cintura', [-300 + 18, 224], 1); cruz(put, [-282, 224, Z], '#f3f'); cruces(put, sk(put, t, L.x, { anim: 'levantado', y: L.y }, Z - 2));
        ciaSK(put, t, 'ogro', -10, Z + 3, { anim: 'aprieta' }); const A = sk7PonSK('gangaCruzada', 0, 'pecho', [-10 + 52, 109], -1); cruz(put, [42, 109, Z], '#f3f'); sk(put, t, A.x, { anim: 'gangaCruzada', y: A.y, dir: -1 }, Z - 2);
        const R = sk(put, t, 300, {}); const pi = R.sk7.rodilla && R.sk7.tobillo ? [(R.sk7.rodilla[0] + R.sk7.tobillo[0]) / 2, 32] : [300, 32]; ciaSK(put, t, 'pim', pi[0] - 19, Z - 8, { anim: 'abraza', i: 0 }); cruz(put, [pi[0], 32, Z], '#f3f'); })],
      ['Rescoldo pone la mano en el hombro (SKI hombro, sentado en un yunque de 26 cm; cian: R.hombroD) · brazoLeido (verde: hombro, codo, muñeca) · Pim agarra la mano de manoEscurre i=3 (19, 71)', 1.0, sala(E, (t, put) => {
        put(Z + 4, () => rect(-230, 0, -170, 26, Z + 4, '#3a3a40')); const S = sk(put, t, -200, { anim: 'hombro' }); cruces(put, S);
        if (typeof tiznesSK === 'function') tiznesSK(put, t, 'rescoldo', -228, Z - 10, { anim: 'hombro', i: 4, brazo: tizBrazoSkiSK(S) });
        put(Z + 4, () => rect(10, 0, 70, 26, Z + 4, '#3a3a40')); const S2 = sk(put, t, 40, { anim: 'brazoLeido' }); cruces(put, S2); for (const q of ['codo', 'muneca']) cruz(put, S2.sk7[q], '#3f3');
        const S3 = sk(put, t, 260, { anim: 'manoEscurre', i: 3, y: 0 }); ciaSK(put, t, 'pim', S3.mano[0] + 19, Z - 8, { anim: 'agarra', dir: -1, y: S3.mano[1] - 71 }); cruz(put, S3.mano); })],
      ['Brusca comeMandil i=3 (R.boca) · enTarro dentro de un tarro (ciaTarroSK contenido) · saltaTarro i=2 · Pliego numero i=3 (el número en R.lengua) · salta i=3 · leeContrato', 1.0, sala(E2, (t, put) => {
        const R = monstruoSK(put, t, 'brusca', -380, Z, { anim: 'comeMandil', i: 3 }); cruz(put, R.boca, '#f33');
        ciaTarroSK(put, t, -200, Z, { tapa: 'abierta', etiqueta: 'media', contenido: (RT, zz) => monstruoSK(put, t, 'brusca', RT.base[0], Z, { anim: 'enTarro', i: 5, y: RT.base[1] + 4, zs: zz, sombra: false }) });
        monstruoSK(put, t, 'brusca', -40, Z, { anim: 'saltaTarro', i: 2, y: 30 }); const P = sk7PliegoSK(put, 1.0 + 3 * .12, 80, Z, { anim: 'numero', t0: 1.0 }); cruz(put, P.lengua, '#f3f');
        sk7PliegoSK(put, t, 220, Z, { anim: 'salta', i: 3, y: 20 }); sk7PliegoSK(put, t, 340, Z, { anim: 'leeContrato' }); })],
      ['la Recolectora llega con la caravana (la soga a ciaCaravanaSK.enganche) · asoma u=1 · el tarro 7,1 → 9,4 kg', 1.0, sala([0, Z, 1.2, -60, 30, -500, -100], (t, put) => {
        const C = ciaCaravanaSK(put, t, -700, Z + 40, { n: 3, paso: 160, dir: 1 }); sk7RecolectoraSK(put, t, -120, Z, { anim: 'desliza', u: .5, caravana: C, tarro: 1, tacha: 1, escribe: 1 });
        sk7RecolectoraSK(put, t, 520, Z, { anim: 'asoma', u: 1 }); })],
      ['la Recolectora gira (u = .3 · .6 · 1), hacia Brann (a la izquierda)', 1.0, sala([0, Z, 1.2, -60, 30, -500, -100], (t, put) => {
        [.3, .6, 1].forEach((u, n) => sk7RecolectoraSK(put, t, -500 + n * 520, Z, { anim: 'gira', u })); ciaSK(put, t, 'brann', -900, Z, {}); })],
    ];
    const hoja = (filas, planos, medio) => { const hacerF = medio !== 'planos', hacerP = medio !== 'tiras', ff = hacerF ? filas : [], pp = hacerP ? planos.filter((_, i) => !cuales || cuales.includes(i)) : [];
      const alto = id => (id === 'ski4' ? 230 : 190), cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360; let y = 0; const Y = ff.map(([, id]) => { const y0 = y; y += alto(id) + 18; return y0; }), yP = y, rowsP = Math.ceil(pp.length / cols);
      const S = document.createElement('canvas'); S.width = grande && !ff.length ? 1280 : 1920; S.height = yP + rowsP * (th + 20) + 4; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
      g.fillStyle = '#39414a'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      ff.forEach(([rot, id, L, an], j) => { const y0 = Y[j]; g.fillStyle = '#20262c'; g.fillRect(0, y0, S.width, 18); g.fillStyle = '#ddd'; g.fillText(rot, 4, y0 + 13);
        const esS = id === 'ski4', k = esS ? 2 : 3, paso = an ? Math.min(230, Math.floor(1800 / L.length)) : Math.min(esS ? 150 : id === 'brusca' ? 190 : 235, Math.floor(1880 / L.length)), yb = y0 + 18 + (esS ? 180 : 172);
        L.forEach((f, i) => { const c = elencoCanvas(id, f), E_ = ELENCO[id], x = 14 + i * paso + (an ? 110 : esS ? 50 : id === 'brusca' ? 92 : 96);
          g.fillStyle = '#566270'; g.fillRect(x - 50, yb, 110, 1); const ox = Math.round(x - (c.foot + .5) * k), oy = Math.round(yb - (E_.suelo + 1) * k); g.drawImage(c, ox, oy, c.width * k, c.height * k);
          if (esS && c.grid) { const G = c.grid, pt = (q, col) => { if (!q) return; g.fillStyle = col; g.fillRect(ox + (q[0] + 50 + .5) * k - 2, oy + (q[1] + 34 + .5) * k, 5, 1); g.fillRect(ox + (q[0] + 50 + .5) * k, oy + (q[1] + 34 + .5) * k - 2, 1, 5); };
            pt(G.mano, '#ff3'); pt(G.manoI, '#fa3'); pt(G.hombroC, '#3ff'); if (G.sk7A) { pt(G.sk7A.pie, '#3f3'); pt(G.sk7A.cintura, '#3f3'); pt(G.sk7A.manos, '#f3f'); } } }); });
      pp.forEach(([rot, t, f], i) => { window.__prueba = f; window.__seek(t, 2); const x = (i % cols) * tw, y1 = yP + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y1 + 20, tw, th); g.fillStyle = '#20262c'; g.fillRect(x, y1, tw, 20); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y1 + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); };
    const coste = () => { const m = (f, n = 1) => { const a = performance.now(); for (let k = 0; k < n; k++) f(); return (performance.now() - a) / n; };
      const r = {}; for (const [a, i] of [['desenvaina', 5], ['tentetieso', 4], ['agarra', 6], ['palanca', 5], ['blanco', 3], ['suelta', 4], ['bolsasHombro', 7]]) { const f = { vista: 'tres4', anim: a, i, ...S7 };
        r[a + ' (horneado)'] = +m(() => elencoCanvas('ski4', { ...f, _k: Math.random() })).toFixed(2); r[a + ' (en caché)'] = +m(() => elencoCanvas('ski4', f), 200).toFixed(3); }
      const nada = () => {}; const o = { ...skiEstadoSK(470), anim: 'palanca', i: 5, humea: 1 }; ski7SK(nada, 470, 0, 1000, o); r['ski7SK palanca + humea (sin pintar)'] = +m(() => ski7SK(nada, 470, 0, 1000, o), 200).toFixed(3);
      r['skiSK lo mismo'] = +m(() => skiSK(nada, 470, 0, 1000, o), 200).toFixed(3);
      return r; };
    const medio = parte === 'tiras' ? 'tiras' : parte === 'planos' ? 'planos' : ''; const res = {};
    if (parte !== 'reparto') res.ski = hoja(F, PS, medio);
    if (parte !== 'ski') res.reparto = hoja(B, PR, medio);
    res.coste = JSON.stringify(coste()); return res; }, { parte, grande: !!process.env.GRANDE, cuales: process.env.PLANO ? process.env.PLANO.split(',').map(Number) : null });
  const suf = ['tiras', 'planos'].includes(parte) ? '_' + parte : process.env.GRANDE || process.env.PLANO ? '_prueba' : '';
  for (const [q, url] of Object.entries(hojas)) { if (q === 'coste') { console.log('coste (ms):', url); continue; } const nombre = suf ? `ski7_${q}${suf}.png` : q === 'ski' ? 'hoja_ski7.png' : 'hoja_reparto7.png'; fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log(nombre); }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
