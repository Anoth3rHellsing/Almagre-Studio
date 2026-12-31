/* SKI · capítulo 11 · La Rendija, de E15 (../src/24_rendija.js): la puerta, la escalera de cajones, la barra, la subida por el gabán y lo de fuera, y lo que cuesta cada cosa.
   uso: SK_TAG=e15 timeout 110 node pruebas/rendija.js [filtro]   → pruebas/out/hoja_rendija[-filtro].png y la tabla de ms por cuadro
        DESDE=0 HASTA=9: por trozos · FULL=1 guarda además cada cuadro (pruebas/out/ren_<n>.png) · PERF=0 no mide · COLS=3 · TW=640 (TW=320: ¿se lee en pequeño?) · ALTO=1080: a 1920×1080
        ERR=1: barrido de errores por SKRDJ, SKQEM y SKBRR con todos los encuadres, y mismo t → mismo cuadro; sin hoja (PASO=6.1 s entre instantes; con filtro, un solo sitio: barra, hacia, cajones, trepa, fuera, puerta)
   Cada prueba: [rótulo, sitio, encuadre, t, opciones, ¿con personajes?]. ms: cámara quieta / cámara en marcha, con el rasterizado forzado y sin GPU. SKI es el de verdad (ski11SK si está); Gasa, la de K19 si está y, si no, una de cartón. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const PRUEBAS = [
  ['BARRA · ref · LOS DOS GIRANDO', 'barra', 'perfil.ref', 'SKBRR.vueltas + 3.2', {}, 1],
  ['barra · velo · se abre', 'barra', 'perfil.velo', 'SKBRR.velo + 2.4', { lejos: true }],
  ['barra · velo · ámbar', 'barra', 'perfil.velo', 'SKBRR.bombilla + 1', { lejos: true }],
  ['barra · gran · enorme', 'barra', 'perfil.gran', 'SKBRR.quema + 4', { lejos: true }],
  ['barra · ref · con velo', 'barra', 'perfil.ref', 'SKBRR.hilo + 6', { veloLejos: true }, 1],
  ['barra · medio · se quema', 'barra', 'perfil.medio', 'SKBRR.borde - 4', {}, 1],
  ['barra · borde · sin velo', 'barra', 'perfil.borde', 'SKBRR.borde + 3', {}, 1],
  ['barra · borde · con velo', 'barra', 'perfil.borde', 'SKBRR.hilo + 3', {}, 1],
  ['barra · bajo · contra la luz', 'barra', 'perfil.bajo', 'SKBRR.vueltas + 6', {}, 1],
  ['barra · inicio · el pie en el aire', 'barra', 'perfil.inicio', 'SKBRR.pieaire + 2', {}, 1],
  ['barra · muchachas · sentadas', 'barra', 'perfil.muchachas', 'SKBRR.vals + 2', {}, 2],
  ['barra · vuelta', 'barra', 'perfil.vuelta', 'SKBRR.vuelven + 2', {}, 1],
  ['barra · clonc (a oscuras)', 'barra', 'perfil.ref', 'SKBRR.clonc + .8', {}, 1],
  ['barra · caída', 'barra', 'perfil.caida', 'SKBRR.cae + .5', { pareja: null }],
  ['hacia la luz · general', 'hacia', 'hacia.general', 'SKBRR.vueltas + 5', { lejos: true }],
  ['hacia la luz · medio', 'hacia', 'hacia.medio', 'SKBRR.vueltas + 9', {}, 1],
  ['hacia la luz · borde, con velo', 'hacia', 'hacia.borde', 'SKBRR.bombilla + 1', { veloLejos: true }, 1],
  ['hacia la luz · bajo', 'hacia', 'hacia.bajo', 'SKBRR.vueltas + 12', {}, 1],
  ['cajones · general', 'cajones', 'cajones.general', 'SKRDJ.suben + 5', {}, 3],
  ['cajones · medio', 'cajones', 'cajones.medio', 'SKRDJ.suben + 9', {}, 3],
  ['cajones · pie', 'cajones', 'cajones.pie', 'SKRDJ.suben + 2', {}, 3],
  ['cajones · arriba', 'cajones', 'cajones.arriba', 'SKRDJ.primera', {}, 3],
  ['trepa · general', 'trepa', 'trepa.general', 'SKBRR.corre + 1', { u: .1 }, 4],
  ['trepa · manga', 'trepa', 'trepa.manga', 'SKBRR.corre + 2', { u: .25 }, 4],
  ['trepa · hombro', 'trepa', 'trepa.hombro', 'SKBRR.corre + 3', { u: .74 }, 4],
  ['trepa · solapa', 'trepa', 'trepa.solapa', 'SKBRR.corre + 4', { u: .8 }, 4],
  ['trepa · cuello', 'trepa', 'trepa.cuello', 'SKBRR.barra', { u: .99 }, 4],
  ['fuera · borde · sin velo', 'fuera', 'fuera.borde', 'SKBRR.borde + 3', {}],
  ['fuera · borde · se abre', 'fuera', 'fuera.borde', 'SKBRR.velo + 3', {}],
  ['fuera · la pareja, de espaldas', 'fuera', 'fuera.pareja', 'SKBRR.hilo + 1', { hueco: 75 }, 5],
  ['fuera · general · la bombilla', 'fuera', 'fuera.general', 'SKBRR.bombilla + 1', {}],
  ['fuera · bombilla', 'fuera', 'fuera.bombilla', 'SKBRR.bombilla + 2', {}],
  ['fuera · el hilo', 'fuera', 'fuera.hilo', 'SKBRR.hilo - 1', {}],
  ['puerta · cerrada, velas', 'puerta', 'lejos', 'SKRDJ.crujido - 1', {}],
  ['puerta · se abre', 'puerta', 'lejos', 'SKRDJ.abre + 1', {}],
  ['puerta · abierta', 'puerta', 'cerca', 'SKRDJ.suben', {}],
  ['en el salón de E14 · velas', 'salon', 'salon.puerta', 'SKRDJ.crujido - 1', {}],
  ['en el salón de E14 · abierta', 'salon', 'salon.puerta', 'SKRDJ.suben', {}],
  ['en el salón de E14 · general', 'salon', 'salon.general', 'SKRDJ.suben', {}],
];
function escenaRen(sitio, plano, t, o, quien) {
  const enc = plano.split('.').reduce((e, k) => e && e[k], REN_ENC_SK), SK = typeof ski11SK === 'function' ? ski11SK : ski9SK;
  const gasa = (x, z, q) => { const S = window.__gas = window.__gas || {}; if (!S.c) { const w = 34, h = 46, G = Array.from({ length: h }, () => Array(w).fill('.')), el = (cx, cy, rx, ry, c) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) G[y][x] = c; }; el(17, 27, 7, 14, 'b'); el(17, 41, 10, 5, 'b'); el(17, 17, 7, 3, 'p'); el(17, 11, 6, 6, 'c'); for (let i = 0; i < 7; i++) { G[5 - (i >> 1)][20 + i] = 'c'; G[5 - (i >> 1)][14 - i] = 'c'; }
      const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), P = { b: [240, 238, 244], p: [250, 244, 232], c: [226, 206, 186] }; G.forEach((r, y) => r.forEach((k, x) => { if (k !== '.') { g.fillStyle = `rgb(${P[k].join()})`; g.fillRect(x, y, 1, 1); } })); c.grid = G; c.foot = 17; S.c = c; }
    put(z, () => { const c = S.c, p = toPx(PJ(x, -(q.y || 0), z)), cell = Math.max(1, Math.round(3 * PS(z) * U)), tc = q.trasCol || [255, 255, 255], T = q.trasluz || 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0], p[1] - 28 * cell); ctx.lineTo(p[0] + s * 20 * cell, p[1] - 36 * cell); ctx.lineTo(p[0] + s * 24 * cell, p[1] - 26 * cell); ctx.lineTo(p[0] + s * 15 * cell, p[1] - 4 * cell); ctx.closePath(); ctx.fillStyle = `rgba(${tc.join()},${.18 + .4 * T})`; ctx.fill(); } ctx.translate(Math.round(p[0] - 17.5 * cell), Math.round(p[1] - 46 * cell)); ctx.drawImage(c, 0, 0, 34 * cell, 46 * cell); ctx.restore(); T0(); repLucesSK(c, p[0], p[1], cell, false, q); }); };
  if (sitio === 'salon') { camSet(salCamSK(plano)); lightsBegin(); T0(); salSalonSK(put, t, { items: () => {} }); lightsComp(1); T0(); return; }
  if (sitio === 'puerta') { camSet(plano === 'lejos' ? { x: 0, y: -900, z: -200 } : { x: 0, y: -300, z: 2300 }); lightsBegin(); T0(); if (typeof luzAmbSK === 'function') luzAmbSK('velas'); put(1e6, () => { fill('#7a4632'); const a = PJ(0, 0, 4000)[1]; ctx.fillStyle = '#c08850'; ctx.fillRect(-SW / 2, a, SW, 2000); }); renPuertaSK(put, t, { tiembla: o.tiembla }); flush(); lightsComp(1); T0(); return; }
  camSet(o.mueve ? { ...enc, x: enc.x + (t % 1) * 30 } : enc); lightsBegin(); T0();
  const fn = { barra: renBarraSK, hacia: renHaciaSK, cajones: renCajonesSK, trepa: renTrepaSK, fuera: renFueraSK }[sitio];
  fn(put, t, { ...o, items: (p_, tt, D) => { const S = D.sitios, G = (q, e = {}) => gasa(q[0], q[1], { y: q[2], ...D.opcSK(q[0], q[1]), ...e }), K = (q, e = {}) => SK(put, t, q[0], q[1], { ...skiEstadoSK(t), ...D.opcSK(q[0], q[1]), y: q[2], dir: 1, ...e });
    const dama = typeof damParejaSK === 'function' && typeof ski11SK === 'function'; if (quien === 5) { if (dama) { damGasaSK(put, t, S.gasa[0], S.gasa[1], { anim: 'dePie', vista: 'espalda', ala: .5, ...D.opcSK(0, 0) }); K(S.ski, { anim: 'valsQuieto', ang: Math.PI / 2 }); } else { G(S.gasa); K(S.ski); } }
    if (quien === 1 || quien === 2) { let R = null; if (dama) { const b = barraSK(t); R = D.pareja(b.borde > .5 ? { anim: 'maravilla' } : {}); const v = veloSK(t); if (v > .01 && !o.veloLejos && typeof sk11VeloSK === 'function' && R && R.ski && R.ski.pieI) sk11VeloSK(put, t, R.ski.pieI[0], R.ski.pieI[2], { y: R.ski.pieI[1] }); } else { G(S.gasa); K(S.ski, { dir: S.ski[0] > S.gasa[0] ? -1 : 1 }); } }
    if (quien === 2) S.muchachas.forEach((q, i) => dama ? damChicaSK(put, t, i, q[0], q[1], { y: 0, anim: 'sentadaBalcon', palida: true, ...D.opcSK(q[0], q[1]) }) : G([q[0], q[1], -30]));
    if (quien === 3) for (let i = 0; i < 5; i++) { const q = renCaminoSK(renClSK((t - SKRDJ.suben) / 26 - i * .035)); if (typeof damPoneSK === 'function') damPoneSK(put, t, i < 4 ? i : 'gasa', q[0], 1000, { y: q[1], anim: 'sube', dir: 1, ...D.opcSK(q[0], 1000) }); else G([q[0], 1000, q[1]]); } if (quien === 4) { const q = D.camino(o.u); K([q.x, 986, q.alto], { dir: q.dir, ...(typeof ski11SK === 'function' && o.u < .95 ? { anim: 'trepa11', vista: 'espalda', recorrido: o.u * 900 } : {}) }); } } });
  lightsComp(1); T0(); }
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 3), tw = +(process.env.TW || 640), th = Math.round(tw * 9 / 16), AL = +(process.env.ALTO || 720);
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro).slice(+(process.env.DESDE || 0), +(process.env.HASTA || 999));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: AL * 16 / 9, height: AL }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap11${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); await p.addScriptTag({ content: 'window.escenaRen0 = ' + escenaRen.toString() + ';window.escenaRen = (s, p, t, o, q) => { const L = typeof luzEmpiezaSK === "function"; if (L) luzEmpiezaSK(t); escenaRen0(s, p, t, o, q); if (L) luzCierraSK(t); }' });
    console.log('lo mío en la carga (ms):', JSON.stringify(await p.evaluate(() => { REN_SK.T = {}; return LOAD_SK.filter(q => /abrigos|vestidos|armario|gabán/.test(q[0])).map(q => { const a = performance.now(); q[1](); return Math.round(performance.now() - a); }); })));
    if (process.env.ERR) { const r = await p.evaluate(({ paso, filtro }) => { const E = {}, dist = []; let n = 0; const hu = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 36; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(document.getElementById('cv'), 0, 0, 64, 36); return g.getImageData(0, 0, 64, 36).data.join(); };
        for (const [s, M, gr, q] of [['barra', SKBRR, 'perfil', 1], ['barra', SKQEM, 'perfil', 2], ['hacia', SKBRR, 'hacia', 1], ['cajones', SKRDJ, 'cajones', 3], ['trepa', SKBRR, 'trepa', 4], ['fuera', SKBRR, 'fuera', 5], ['puerta', SKRDJ, 'puerta', 0]].filter(q => !filtro || q[0] === filtro)) { const P = gr === 'puerta' ? ['lejos', 'cerca'] : Object.keys(REN_ENC_SK[gr]).map(k => gr + '.' + k); let i = 0; for (let t = M.A + .01; t < M.END; t += paso) { const pl = P[i++ % P.length], op = { lejos: i % 3 === 0, u: (t % 9) / 9 }; window.__prueba = tt => escenaRen(s, pl, tt, op, op.lejos ? 0 : q); try { window.__seek(t, 0); } catch (e) { E[s + ' ' + pl + ': ' + e.message] = t; } n++; if (n % 11 === 0) { const h = hu(); window.__seek(t + 2.2, 0); window.__seek(t, 0); if (hu() !== h) dist.push(s + ' ' + pl + ' ' + t.toFixed(2)); } } } return { n, E, dist }; }, { paso: +(process.env.PASO || 6.1), filtro });
      console.log('barrido:', r.n, 'instantes · errores:', JSON.stringify(r.E), errs.length, [...new Set(errs)].slice(0, 5)); console.log('mismo t, otro cuadro:', JSON.stringify(r.dist)); return; }
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, plano, ts, o, q] = lista[i];
      const r = await p.evaluate(({ sitio, plano, ts, o, q, i, cols, tw, th, rot, perf }) => { const t = eval(ts); let pf = null; const mide = op => { window.__prueba = tt => escenaRen(sitio, plano, tt, op, q); const a = []; for (let k = 0; k < 10; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 2) a.push(performance.now() - t0); } a.sort((x, y) => x - y); return a[a.length >> 1]; };
        if (perf) pf = [mide(o), mide({ ...o, mueve: 1 })]; window.__prueba = tt => escenaRen(sitio, plano, tt, o, q); window.__seek(t, 0);
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = (tw < 400 ? 11 : 13) + 'px sans-serif'; g.fillText(rot + (pf ? ` · ${pf[0].toFixed(0)} / ${pf[1].toFixed(0)} ms` : ''), x + 5, y + 15); return { pf, full: document.getElementById('cv').toDataURL('image/png') }; }, { sitio, plano, ts, o, q: q || 0, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `ren_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64')); ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 11 · La Rendija (agente E15) · ms por cuadro: cámara quieta / en marcha (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_rendija${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}${tw < 400 ? '-320' : ''}${process.env.DESDE || process.env.HASTA ? '-' + (process.env.DESDE || 0) : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64')); console.log('hoja:', nom);
    for (const [rot, pf] of ms) console.log(`  ${pf ? pf.map(v => v.toFixed(1).padStart(5)).join(' / ') + ' ms' : ''}  ${rot}`); console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
