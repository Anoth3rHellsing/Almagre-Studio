/* SKI · capítulo 12 · El salar, de E18 (../src/24_salar.js): el salar, las huellas, la mitad exacta, la Blanca, la costra que cruje y la orilla del perejil, y lo que cuesta cada cosa.
   uso: SK_TAG=e18 timeout 110 node pruebas/salar.js [filtro]   → pruebas/out/hoja_salar[-filtro].png y la tabla de ms por cuadro
        DESDE=0 HASTA=9: por trozos · FULL=1 guarda además cada cuadro (pruebas/out/slr_<n>.png) · PERF=0 no mide; PERF=min, el mejor cuadro en vez de la mediana (con la máquina ocupada) · COLS=3 · TW=640 (TW=320: ¿se lee en pequeño?) · ALTO=1080
        RAPIDA=1: solo carga lo del salar (los personajes se pintan al primer uso) · TIRA='sitio|plano|t0|paso|n|{opciones}|quien': una tira de n cuadros seguidos
        DESGLOSE=1: lo que cuesta cada capa sola, a 60 cuadros por segundo (mejor / mediana / percentil 90)
        ERR=1: barrido de errores por SKPAS, SKPER y SKBLA con todos los encuadres, y mismo t → mismo cuadro (PASO=1.7)
   Cada prueba: [rótulo, sitio, encuadre, t, opciones, quién]. ms: el plano quieto (el reloj corre) / la cámara en marcha, con el rasterizado forzado y sin GPU */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const PRUEBAS = [
  ['LA MITAD EXACTA', 'mitad', '', 'SKPAS.orillas + 2', {}],
  ['perfil · largo', 'salar', 'perfil.largo', 'SKPAS.n290', {}, 'lejos'],
  ['perfil · general · salta', 'salar', 'perfil.general', 'SKPAS.saltos + 2.4', {}, 'anda'],
  ['perfil · sigue · salta', 'salar', 'perfil.sigue', 'SKPAS.zancadas + 1.3', {}, 'anda'],
  ['perfil · anda', 'salar', 'perfil.anda', 'SKPAS.anda + 3', {}, 'anda'],
  ['perfil · medio', 'salar', 'perfil.medio', 'SKPAS.detodo', {}, 'anda'],
  ['perfil · pies', 'salar', 'perfil.pies', 'SKPAS.anda + 1', {}, 'anda'],
  ['perfil · losa', 'salar', 'perfil.losa', 'SKPAS.huellas + 1', { s: 3 }],
  ['perfil · ras · contra el cielo', 'salar', 'perfil.ras', 'SKPAS.n300', {}, 'anda'],
  ['perfil · la bota sola', 'salar', 'perfil.bota', 'SKPAS.botasola + 2', { s: 312.45 }, 'bota'],
  ['perfil · la bota, a ras', 'salar', 'perfil.botaRas', 'SKPAS.viento + 1', { s: 312.45 }, 'bota'],
  ['perfil · la sal limpia', 'salar', 'perfil.limpia', 'SKPAS.limpia + 1', { s: 312 }, 'quieto'],
  ['crac · aguanta', 'cruje', 'perfil.anda', 'SKPAS.crac + 1.7', { s: 312.6, modo: 'aguanta', en: 313, hace: .4 }, 'anda'],
  ['prueba · cruje y hierve', 'cruje', 'perfil.pies', 'SKPAS.prueba + 1.6', { s: 2, modo: 'hierve', en: 2.5, hace: 1.2, dz: -62 }],
  ['fondo · desde la puerta', 'salar', 'fondo.puerta', 'SKPAS.salar + 2', { s: 4 }],
  ['fondo · alta', 'salar', 'fondo.alta', 'SKPAS.huellas + 2', { s: 8 }],
  ['fondo · fila', 'salar', 'fondo.fila', 'SKPAS.huellas + 3', { s: 3 }],
  ['fondo · espalda', 'salar', 'fondo.espalda', 'SKPAS.trece + 2', {}, 'espalda'],
  ['posada · atrás', 'salar', 'posada.atras', 'SKPAS.saltos + 3', {}, 'frente'],
  ['posada · lejos', 'salar', 'posada.lejos', 'SKPAS.anda + 3', {}, 'frente'],
  ['orilla · general', 'orilla', 'orilla.general', 'SKPER.orilla + 2', {}],
  ['orilla · dos', 'orilla', 'orilla.dos', 'SKPER.cesto + 2', {}, 'orilla'],
  ['orilla · prisa', 'orilla', 'orilla.prisa', 'SKPER.lasal', {}, 'orilla'],
  ['orilla · arco', 'orilla', 'orilla.arco', 'SKPER.lasal', {}, 'orilla'],
  ['orilla · mesa', 'orilla', 'orilla.mesa', 'SKPER.lasal', {}],
  ['orilla · caracol', 'orilla', 'orilla.caracol', 'SKPER.lasal', {}],
  ['mar · el horizonte ya no está', 'orilla', 'mar.horizonte', 'SKPER.horizonte + 1', {}, 'mar'],
  ['mar · y al final', 'orilla', 'mar.horizonte', 'SKPER.END - .3', {}, 'mar'],
  ['Blanca · llega', 'salar', 'fondo.vueltaLejos', 'SKBLA.llega + .5', {}, 'vuelta'],
  ['Blanca · encima', 'salar', 'fondo.vuelta', 'SKBLA.quele', {}, 'vuelta'],
  ['Blanca · la manga', 'salar', 'fondo.vueltaCerca', 'SKBLA.manga + 3', {}, 'vuelta'],
  ['Blanca · nada', 'salar', 'fondo.nada', 'SKBLA.nove + 1', {}, 'vuelta'],
  ['Blanca · las piernas solas', 'salar', 'fondo.piernas', 'SKBLA.piernas + 3', {}, 'vuelta'],
  ['Blanca · la sombra', 'salar', 'fondo.piernas', 'SKBLA.sombra + 1', {}, 'vuelta'],
  ['Blanca · toc (la sal, colgada)', 'salar', 'fondo.vuelta', 'SKBLA.toc + 1.6', {}, 'vuelta'],
  ['huellas sueltas sobre otro suelo', 'sueltas', 'perfil.losa', 'SKPAS.huellas', {}],
  ['la tormenta, sola', 'tormenta', 'perfil.medio', 'SKBLA.rendija', {}],
];
function escenaSlr(sitio, plano, t, o, quien) {
  const SK = typeof ski12SK === 'function' ? ski12SK : ski9SK, a = andaSK(t), s = o.s ?? (a ? a.s : 312), mv = o.mueve ? (t % 1) * 1.4 : 0; lightsBegin(); T0();
  if (sitio === 'mitad') { slrMitadSK(put, t, { ...o, dist: (o.dist || 1500) + mv * 100 }); flush(); lightsComp(1); T0(); return; }
  if (sitio === 'tormenta') { camSet(slrCamSK(plano, 1)); slrBlancaSK(put, t, { lejos: true }); flush(); lightsComp(1); T0(); return; }
  if (sitio === 'sueltas') { slrSalarSK(put, t, { plano, s: 3, huellas: false }); slrHuellasSK(put, t, { n0: 1, n1: 5 }); flush(); lightsComp(1); T0(); return; }
  const opc = { ...o }; delete opc.mueve; const est = skiEstadoSK(t), b = blancaSK(t), items = (p, tt, D) => {
    const an = (x, z, q) => SK(p, tt, x, z, { ...est, ...D.opcSK(x, z), ...q });
    if (quien === 'lejos') { const [x, z] = D.sitio(s); slrSkiLejosSK(p, tt, x, z, { q: 'anda' }); }
    if (quien === 'anda') { const [x, z] = D.sitio(s); an(x, z, { anim: a && a.alto ? 'salto' : a && !a.quieto ? 'andar' : 'reposo', vista: 'lado', recorrido: s * 98, y: a ? a.alto * 34 : 0 }); if (sitio === 'salar' && plano !== 'perfil.pies') { const [bx, bz] = D.sitio(s - 2.6); brusca9SK(p, tt, bx, bz, { anim: 'andar', recorrido: s * 98, ...D.opcSK(bx, bz) }); } }
    if (quien === 'quieto') { const [x, z] = D.sitio(312); an(x, z, { anim: 'reposo', vista: 'lado' }); }
    if (quien === 'bota' || quien === 'quieto') slrBotaSK(p, tt, ...D.bota);
    if (quien === 'espalda' || quien === 'frente') { const [x, z] = D.sitio(s); an(x, z, { anim: 'andar', vista: quien === 'frente' ? 'frente' : 'espalda', y: a ? a.alto * 34 : 0 }); }
    if (quien === 'vuelta') { const [x, z] = D.sitio(s), R = an(x, z, { anim: 'andar', vista: 'frente' }); if (tt > SKBLA.gira + 2 && tt < SKBLA.nove) slrJironesSK(p, tt, [x + 32, 96, z], .5 + .5 * brazoSK(tt)); void R; slrBlancaSK(p, tt, { cuida: [x, 92, z] }); }
    if (quien === 'orilla' || quien === 'mar') for (const [q, d, f] of [['ski', 1, typeof SK], ['prisa', -1], ['brusca', 1]]) { const [x, z] = D.sitios[q]; if (q === 'ski') an(x, z, { anim: 'reposo', vista: quien === 'mar' ? 'espalda' : 'tres4', dir: d }); else if (q === 'brusca') brusca9SK(p, tt, x, z, { dir: d, ...D.opcSK(x, z) }); else if (typeof prisaSK === 'function') prisaSK(p, tt, x, z, { dir: d, anim: 'cesto', vista: quien === 'mar' ? 'espalda' : undefined, ...D.opcSK(x, z) }); }
    if (sitio === 'cruje') { const [x, z] = slrHuellaSK(Math.floor(o.en)); slrCrujeSK(p, tt, x + (o.en % 1) * 98, z + (o.dz || 0), { t0: t - o.hace, modo: o.modo }); } };
  if (sitio === 'orilla') slrOrillaSK(put, t, { ...opc, plano, dx: mv * 40, items }); else slrSalarSK(put, t, { ...opc, plano, s: s + mv, items }); void b;
  lightsComp(1); T0(); }
(async () => {
  const E = process.env, tag = E.SK_TAG ? '-' + E.SK_TAG : '', filtro = process.argv[2] || '', cols = +(E.COLS || 3), tw = +(E.TW || 640), th = Math.round(tw * 9 / 16), AL = +(E.ALTO || 720); let lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro).slice(+(E.DESDE || 0), +(E.HASTA || 999));
  if (E.TIRA) { const [s, p, t0, paso, n, o, q] = E.TIRA.split('|'); lista = Array.from({ length: +n }, (_, i) => [`${p || s} · ${t0} + ${(i * paso).toFixed(2)}`, s, p, `${t0} + ${i * paso}`, eval('(' + (o || '{}') + ')'), q]); }
  const src = path.resolve(__dirname, `../dist/ski-cap12${tag}.html`); let html = src; if (E.RAPIDA) { html = src.replace('.html', '-rap.html'); fs.writeFileSync(html, fs.readFileSync(src, 'utf8').replace("typeof LOAD_SERIE_SK !== 'undefined' ? LOAD_SERIE_SK : [], LOAD_SK,", '[], LOAD_SK.filter(q => /lago|Levantando la Blanca|Alejando la posada|perejil \\(/.test(q[0])),')); }
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: AL * 16 / 9, height: AL }, deviceScaleFactor: 1 }); const errs = []; p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 4).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + html + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); await p.addScriptTag({ content: 'window.escenaSlr0 = ' + escenaSlr.toString() + ';window.escenaSlr = (s, p, t, o, q) => { const L = typeof luzEmpiezaSK === "function"; if (L) luzEmpiezaSK(t); escenaSlr0(s, p, t, o, q); if (L) luzCierraSK(t); }' });
    console.log('lo mío en la carga (ms):', JSON.stringify(await p.evaluate(() => { SLR_SK.T = {}; return LOAD_SK.filter(q => /lago|Levantando la Blanca|Alejando la posada|perejil \(/.test(q[0])).map(q => { const a = performance.now(); q[1](); return Math.round(performance.now() - a); }); })));
    if (E.DESGLOSE) { console.log(await p.evaluate(() => { const t0 = SKBLA.quele, R = {}, s = andaSK(t0).s, tc = SKPAS.anda, mide = (n, f) => { const a = []; for (let i = 0; i < 60; i++) { const q = performance.now(); f(t0 + i / 60); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - q); } a.sort((x, y) => x - y); R[n] = [a[0], a[30], a[54]].map(v => +v.toFixed(1)); };
      mide('nada', () => {}); mide('Blanca: el salar, cámara quieta', t => slrSalarSK(null, t, { plano: 'fondo.vuelta', s })); mide('Blanca: el salar, siguiéndolo', t => slrSalarSK(null, t, { plano: 'fondo.vuelta', s: andaSK(t).s })); mide('Blanca: el velo', t => slrBlancaSK(null, t, { cuida: [0, 92, s * 98] })); mide('calma: el salar, siguiéndolo', t => slrSalarSK(null, t - t0 + tc, { plano: 'perfil.anda', s: andaSK(t - t0 + tc).s })); return Object.keys(R).map(k => k.padEnd(36) + R[k].join(' / ')).join('\n'); })); return; }
    if (E.ERR) { const r = await p.evaluate(paso => { const E = {}, dist = []; let n = 0; const hu = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 36; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(document.getElementById('cv'), 0, 0, 64, 36); return g.getImageData(0, 0, 64, 36).data.join(); };
        const PL = g => Object.keys(SLR_ENC_SK[g]).map(k => g + '.' + k); for (const [s, M, P, q] of [['salar', SKPAS, PL('perfil'), 'anda'], ['salar', SKPAS, PL('fondo').concat(PL('posada')), 'espalda'], ['orilla', SKPER, PL('orilla').concat(PL('mar')), 'orilla'], ['salar', SKBLA, PL('fondo'), 'vuelta'], ['mitad', SKPAS, [''], '']]) { let i = 0; for (let t = M.A + .01; t < M.END; t += paso * (s === 'mitad' ? 9 : 1)) { const pl = P[i++ % P.length]; window.__prueba = tt => escenaSlr(s, pl, tt, {}, q); try { window.__seek(t, 0); } catch (e) { E[s + ' ' + pl + ': ' + e.message] = t; } n++; if (n % 11 === 0) { const h = hu(); window.__seek(t + 2.2, 0); window.__seek(t, 0); if (hu() !== h) dist.push(s + ' ' + pl + ' ' + t.toFixed(2)); } } } return { n, E, dist }; }, +(E.PASO || 1.7));
      console.log('barrido:', r.n, 'instantes · errores:', JSON.stringify(r.E), errs.length, [...new Set(errs)].slice(0, 5)); console.log('mismo t, otro cuadro:', JSON.stringify(r.dist)); return; }
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, plano, ts, o, q] = lista[i];
      const r = await p.evaluate(({ sitio, plano, ts, o, q, i, cols, tw, th, rot, perf }) => { const t = eval(ts); let pf = null; const mide = op => { window.__prueba = tt => escenaSlr(sitio, plano, tt, op, q); const a = []; for (let k = 0; k < 14; k++) { const t0 = performance.now(); window.__seek(t + k / 30, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); return a[perf === 2 ? 0 : a.length >> 1]; };
        if (perf) pf = [mide({ ...o, s: o.s ?? (andaSK(t) || { s: 312 }).s }), mide({ ...o, mueve: 1 })]; window.__prueba = tt => escenaSlr(sitio, plano, tt, o, q); window.__seek(t, 0);
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = (tw < 400 ? 11 : 13) + 'px sans-serif'; g.fillText(rot + (pf ? ` · ${pf[0].toFixed(0)} / ${pf[1].toFixed(0)} ms` : ''), x + 5, y + 15); return { pf, full: document.getElementById('cv').toDataURL('image/png') }; }, { sitio, plano, ts, o, q: q || '', i, cols, tw, th, rot, perf: E.PERF === '0' ? 0 : E.PERF === 'min' ? 2 : 1 });
      if (E.FULL) fs.writeFileSync(path.join(out, `slr_${String(E.TIRA ? i : PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64')); ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 12 · El salar (E18) · ms por cuadro: plano quieto / cámara en marcha (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_salar${E.TIRA ? '-tira' : ''}${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}${tw < 400 ? '-320' : ''}${E.DESDE || E.HASTA ? '-' + (E.DESDE || 0) : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64')); console.log('hoja:', nom);
    for (const [rot, pf] of ms) console.log(`  ${pf ? pf.map(v => v.toFixed(1).padStart(5)).join(' / ') + ' ms' : ''}  ${rot}`); console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); if (E.RAPIDA) fs.rmSync(html, { force: true }); }
})();
