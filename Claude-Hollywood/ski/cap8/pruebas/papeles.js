/* SKI · capítulo 8 · hoja de la utilería y los papeles (agente K8, ../src/14_papeles.js).
   uso: SK_TAG=k8 node pruebas/papeles.js [partes]      partes: mundo, insertos (por defecto, las dos)
        SOLO=timbre,rueda …  solo esas escenas · GRANDE=1  cada escena a 1280 × 720 (para leer los papeles de cerca)
        COSTE=1  mide el coste por cuadro (ms) de cada pieza
   Salida en pruebas/out/:
     hoja_papeles.png    lo del mundo: el timbre y su ¡ding!, el cartel, lápiz y manguitos, la factura rodando, cayendo, perdiéndose y de alfombra,
                         la hoja en alto girando, las etiquetas en el frasco, las monedas (caen, el montón, las pilas), el ábaco, el frasco de la oreja
                         en sus fases y la grieta del bocadillo de Grímr (0 → 1 → 2)
     hoja_papeles2.png   los insertos: la factura leyéndose, la lengua, el total con PAGADO, el reverso, las etiquetas (esquina, pulgar, dedo),
                         el cartel, las monedas, los dos contratos con su runa, el pedido, el acta, el décimo sitio y el frasco de cerca
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'mundo,insertos').split(','), solo = (process.env.SOLO || '').split(',').filter(Boolean), grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text()); });
  const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap8${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const M = await p.evaluate(() => { const g = DLG.filter(d => d.who === 'grimr'); const en = t => (g.find(d => d.t <= t && t < d.end) || g.find(d => d.t >= t) || {}).t;
    return { crac: SKHUE.crac, g1: en(SKHUE.crac + 6), g2: en(SKPRE.pierdan + 1.4), g0: en(SKHUE.crac - .2), suelta: SKMOS.suelta, cae: SKMOS.cae, sigue: SKMOS.sigue, pierde: SKMOS.pierde,
      porpim: SKCOT.porpim, antebrazo: SKCOT.antebrazoizq, repasa: SKCOT.repasa, vuelta: SKCOT.vuelta, dedo: SKCOT.dedo, despega: SKCOT.despega, sello: SKABO.sello, vuelca: SKABO.vuelca, muerde: SKABO.muerde, tres: SKABO.tresmonedas, abaco: SKABO.abaco, gira: SKABO.gira }; });
  console.log('marcas:', JSON.stringify(M));
  const HOJAS = {
    mundo: [['timbre: con polvo · toque 1 (ding y polvo) · toque 2', 'timbre', {}, 1], ['cartel «Vuelvo…» en el cristal · lápiz · manguitos', 'mostrador', {}, 1], ['el rollo: quieto · de cara · de lado', 'rollo', {}, 1],
      ['la factura rueda por el mostrador (suelta+1,2)', 'rueda', {}, M.suelta + 1.2], ['cae por el canto (cae+0,8)', 'rueda2', {}, M.cae + .8], ['se pierde por el pasillo (pierde+2)', 'rueda3', {}, M.pierde + 2],
      ['alfombra: la línea 3 se lee (1 y 2 marcadas)', 'alfombra', {}, M.antebrazo + .5], ['alfombra, de cerca', 'alfombra2', {}, M.antebrazo + .5], ['la hoja en alto: frente · girando · reverso (PAGADO)', 'hoja', {}, M.sello + 1],
      ['etiquetas en el frasco: frente 1…4 · dorso · girando', 'etiq', {}, 1], ['monedas: caen (vuelca+0,5)', 'mon1', {}, M.vuelca + .5], ['monedas: el montón (la mordida falta)', 'mon2', {}, M.muerde + .4],
      ['monedas: las tres pilas y las tres que quedan', 'mon3', {}, M.tres + .3], ['ábaco: f 0 · 9 · 18', 'abaco', {}, 1], ['frasco: vacío · rosa .5 · rosa 1 + tapa .5', 'frasco1', {}, 1],
      ['frasco: etiqueta .5 · etiquetado con luz · media vuelta', 'frasco2', {}, 1], ['E7 · mostrador: timbre, cartel, monedas, frasco, lápiz, ábaco y manguitos (dentro)', 'vent1', {}, M.tres + .3], ['E7 · general: la factura rodando y cayendo (sigue+0,6)', 'vent2', {}, M.sigue + .6], ['E7 · picado: la hoja (dentro) y el pedido tumbado', 'vent3', {}, M.sello + 1],
      ['E7 · pasillo: la alfombra (línea 3) y tres etiquetas (la 3, girada)', 'pas1', {}, M.antebrazo + .5], ['E7 · general: la factura perdiéndose (pierde+3)', 'vent4', {}, M.pierde + 3], ['grieta: SKHUE.crac + 0,4 (polvo)', 'grieta0', {}, M.crac + .4], ['grieta 1 (bocadillo de Grímr)', 'grieta1', {}, M.g1 + 1.2], ['grieta 2 (desde SKPRE.pierdan)', 'grieta2', {}, M.g2 + 1.2]],
    insertos: [['factura: lee la línea 3', 'fac1', {}, M.porpim - .6], ['factura: la lengua repasa (y los puntitos)', 'fac2', {}, M.repasa + 1.4], ['factura: el final, PAGADO', 'fac3', {}, M.sello + 1],
      ['el reverso de la factura (PAGADO)', 'dorso', {}, 1], ['etiqueta 4 por delante: esquina y pulgar', 'et1', {}, M.despega + .5], ['etiqueta por detrás: el pulgar tapa la mitad', 'et2', {}, M.vuelta + 1],
      ['etiqueta por detrás: el dedo pasa', 'et3', {}, M.dedo + 1.2], ['cartel «Vuelvo en un momento.»', 'vuelvo', {}, 1], ['moneda · moneda mordida', 'coin', {}, 1],
      ['contrato: firma .5 · completo (runa)', 'con1', {}, 1], ['contrato nuevo (runa)', 'con2', {}, 1], ['pedido: en blanco · «Un espejo.» a medias', 'ped1', {}, 1],
      ['pedido: completo y sellado', 'ped2', {}, 1], ['acta de Pliego (completa)', 'acta', {}, 1], ['décimo sitio: NI GANAS a medias · completo', 'decimo', {}, 1],
      ['frasco de cerca: rosa .5', 'fr1', {}, 1], ['frasco de cerca: tapa a medias', 'fr2', {}, 1], ['frasco de cerca: «Oreja izq.» a medias', 'fr3', {}, 1], ['frasco de cerca: media vuelta (el reverso)', 'fr4', {}, 1]],
  };
  for (const parte of partes) { if (!HOJAS[parte]) continue;
    const ESC = HOJAS[parte].filter(e => !solo.length || solo.includes(e[1])); if (!ESC.length) continue; const cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360;
    const url = await p.evaluate(({ ESC, cols, tw, th }) => {
      const rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const fondo = (c1 = '#3a3446', c2 = '#1e1a26') => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); };
      const quad = (A, B, C, D, col, zs) => put(zs, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.beginPath(); for (const [i, P] of [A, B, C, D].entries()) { const q = toPx(PJ(P[0], -P[1], P[2])); i ? ctx.lineTo(...q) : ctx.moveTo(...q); } ctx.fill(); ctx.restore(); });
      const suelo = (x0, x1, z0, z1, col = '#5a4a3c') => quad([x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], col, z1 + 5);
      const mostrador = (x0, x1, z0, z1, al = 96) => { quad([x0, al, z1], [x1, al, z1], [x1, al, z0], [x0, al, z0], '#6a4630', z1 + 4); quad([x0, al, z0], [x1, al, z0], [x1, 0, z0], [x0, 0, z0], '#3a2418', z0 + .1); };
      const pared = (x0, x1, z, al = 260, col = '#2a2436') => quad([x0, al, z], [x1, al, z], [x1, 0, z], [x0, 0, z], col, z + 3);
      const scene = (tipo) => t => { fondo(); POS = {};
        if (tipo === 'timbre') { camSet(cEnc(0, 300, 9, -100, 40, 0, -165)); mostrador(-80, 80, 290, 360); papTimbreSK(put, t, -30, 96, 310, { toques: [t + 10] }); papTimbreSK(put, t, 0, 96, 310, { toques: [t - .04] }); papTimbreSK(put, t, 30, 96, 310, { toques: [t - 2, t - .1] }); }
        else if (tipo === 'mostrador') { camSet(cEnc(0, 300, 5, -110, 40, 0, -165)); pared(-200, 200, 380); mostrador(-120, 120, 290, 360); papInsertoMundoSK(put, 'vuelvo', -40, 150, 370, { cm: .2 }); papLapizSK(put, t, 40, 96, 310, {}); papManguitosSK(put, t, -20, 96, 320, {}); }
        else if (tipo === 'rollo') { camSet(cEnc(0, 300, 7, -60, 40)); mostrador(-80, 80, 290, 360, 40); papRolloSK(put, t, -40, 40, 310, {}); papRolloSK(put, t, 0, 40, 310, { vista: 'cara' }); papSprPonSK(put, papRolloDibSK('lado', 3), 40, 40, 310, {}); }
        else if (/^rueda/.test(tipo)) { const k = tipo === 'rueda' ? cEnc(1000, 1615, 2.2, -90, 40, 900, -190) : tipo === 'rueda2' ? cEnc(930, 1560, 1.6, -50, 40, 900) : cEnc(700, 700, .9, -20, 40, -1400, -170);
          camSet(k); pared(700, 1200, 1660); suelo(300, 1300, -900, 1700); mostrador(900, 1100, 1615, 1660); papFacturaRuedaSK(put, t, {}); }
        else if (/^alfombra/.test(tipo)) { camSet(tipo === 'alfombra' ? cEnc(0, 1200, 1.1, -20, 40, -300, -230) : cEnc(0, 700, 2.2, -10, 40, 100, -120)); suelo(-300, 300, 200, 3400); const R = papFacturaAlfombraSK(put, t, {}); }
        else if (tipo === 'hoja') { camSet(cEnc(0, 300, 6, -150, 40)); pared(-200, 200, 380); papFacturaHojaSK(put, t, -50, 150, 310, { giro: 0 }); papFacturaHojaSK(put, t, 0, 150, 310, { giro: .4 }); papFacturaHojaSK(put, t, 50, 150, 310, { giro: 1 }); }
        else if (tipo === 'etiq') { camSet(cEnc(0, 200, 14, -30, 40)); pared(-60, 60, 230, 80, '#3a3040'); [1, 2, 3, 4].forEach((n, j) => papEtiquetaMundoSK(put, t, -30 + j * 12, 36, 210, { n, cm: .05 })); papEtiquetaMundoSK(put, t, 24, 36, 210, { n: 5, cara: 'dorso', cm: .05 }); papEtiquetaMundoSK(put, t, 0, 24, 210, { n: 6, giro: .35, cm: .05 }); papEtiquetaMundoSK(put, t, 14, 24, 210, { n: 7, giro: 1, pulgar: true, cm: .05 }); }
        else if (/^mon/.test(tipo)) { camSet(cEnc(0, 300, 9, -96, 40, 0, -170)); mostrador(-90, 90, 280, 360); papMonedasSK(put, t, 6, 96, 312, {}); }
        else if (tipo === 'abaco') { camSet(cEnc(0, 300, 6, -105, 40, 0, -165)); mostrador(-120, 120, 290, 360); [0, 9, 18].forEach((f, j) => papAbacoSK(put, t, -50 + j * 50, 96, 312, { f })); }
        else if (/^frasco/.test(tipo)) { camSet(cEnc(0, 300, 8, -102, 40, 0, -150)); pared(-200, 200, 380); mostrador(-100, 100, 290, 360);
          const L = tipo === 'frasco1' ? [{ rosa: 0, tapa: 0, etiqueta: 0, luz: 0, vuelta: 0 }, { rosa: .5, tapa: 0, etiqueta: 0, luz: 0, vuelta: 0 }, { rosa: 1, tapa: .5, etiqueta: 0, luz: 0, vuelta: 0 }] : [{ rosa: 1, tapa: 1, etiqueta: .5, luz: .5, vuelta: 0 }, { rosa: 1, tapa: 1, etiqueta: 1, luz: 1, vuelta: 0 }, { rosa: 1, tapa: 1, etiqueta: 1, luz: 1, vuelta: 1 }];
          L.forEach((o, j) => papFrascoOrejaSK(put, t, -24 + j * 24, 96, 312, o)); }
        else if (/^vent/.test(tipo)) { const pl = { vent1: 'mostrador', vent2: 'general', vent3: 'picado', vent4: 'general' }[tipo]; camSet(venCamSK(VEN_ENC_SK.ventanilla[pl]));
          venVentanillaSK(put, t, { timbre: false, papel: false, items: (p_, tt, D) => { const S = papSitiosSK(D), pd = D.putDentro(p_);
            if (tipo === 'vent1') { papTimbreSK(p_, tt, ...S.timbre, { toques: [tt - .05] }); papInsertoMundoSK(p_, 'vuelvo', S.papel[0], S.papel[1], S.papel[2], { cm: S.papelCm }); papMonedasSK(p_, tt, ...S.monedas, {});
              papFrascoOrejaSK(p_, tt, ...S.frasco, { rosa: 1, tapa: 1, etiqueta: 1, luz: 1, vuelta: 0 }); papLapizSK(p_, tt, ...S.lapiz, {}); papAbacoSK(pd, tt, ...S.abaco, { f: 9 }); papManguitosSK(pd, tt, ...S.manguitos, {}); }
            else if (tipo === 'vent3') { papFacturaHojaSK(pd, tt, ...S.hoja, { giro: 0 }); papInsertoPlanoSK(p_, 'pedido', ...S.pedido, { cm: .1, que: { u: 1, sello: 1 } }); papTimbreSK(p_, tt, ...S.timbre, {}); }
            else papFacturaRuedaSK(p_, tt, { putDentro: pd }); } }); return; }
        else if (tipo === 'pas1') { camSet(venCamSK(VEN_ENC_SK.pasillo.general)); venPasilloSK(put, t, { sinEtiqueta: [0, 1, 2], items: (p_, tt, D) => { papFacturaAlfombraSK(p_, tt, {}); for (let i = 0; i < 3; i++) papEtiquetaMundoSK(p_, tt, ...D.etiquetas[i], { n: i + 1, giro: i === 2 ? 1 : 0 }); } }); return; }
        else if (/^grieta/.test(tipo)) { fondo('#4a5060', '#20242e'); flush(); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); return; }
        else if (/^fac/.test(tipo)) { fondo('#2a2030', '#120e18'); papFacturaPintaSK(t, {}); }
        else if (tipo === 'dorso') { fondo(); papInsertoPintaSK('facturaDorso', { que: { pagado: 1 }, esc: 2.2 }); }
        else if (/^et/.test(tipo)) { fondo('#2a2030', '#120e18'); papEtiquetaPintaSK(t, { n: 4 }); }
        else if (tipo === 'vuelvo') { fondo('#202c3a', '#0e1218'); papInsertoPintaSK('vuelvo', { esc: 4.5 }); }
        else if (tipo === 'coin') { fondo('#3a2a20', '#1a120c'); papInsertoPintaSK('moneda', { x: .3, esc: 4 }); papInsertoPintaSK('moneda', { x: .7, esc: 4, que: { mordida: 1 } }); }
        else if (tipo === 'con1') { fondo(); papInsertoPintaSK('contrato8', { x: .27, esc: 1.9, que: { cual: 1, firma: .5, runa: 0 } }); papInsertoPintaSK('contrato8', { x: .74, esc: 1.9, que: { cual: 1, firma: 1, runa: 1 } }); }
        else if (tipo === 'con2') { fondo(); papInsertoPintaSK('contrato8', { esc: 3.2, que: { cual: 2, firma: 1, runa: 1 } }); }
        else if (tipo === 'ped1') { fondo(); papInsertoPintaSK('pedido', { x: .27, esc: 2.4, que: { blanco: true } }); papInsertoPintaSK('pedido', { x: .74, esc: 2.4, que: { u: .3 } }); }
        else if (tipo === 'ped2') { fondo(); papInsertoPintaSK('pedido', { esc: 3.6, que: { u: 1, sello: 1 } }); }
        else if (tipo === 'acta') { fondo(); papInsertoPintaSK('acta8', { esc: 3.6, que: { n: 7 } }); }
        else if (tipo === 'decimo') { fondo('#1c2a40', '#0c121c'); papInsertoPintaSK('decimo', { x: .27, esc: 2.6, que: { u: .5 } }); papInsertoPintaSK('decimo', { x: .74, esc: 2.6, que: { u: 1 } }); }
        else if (/^fr\d/.test(tipo)) { const o = [{ rosa: .5, tapa: 0, etiqueta: 0, luz: 0, vuelta: 0 }, { rosa: 1, tapa: .5, etiqueta: 0, luz: 0, vuelta: 0 }, { rosa: 1, tapa: 1, etiqueta: .6, luz: .6, vuelta: 0 }, { rosa: 1, tapa: 1, etiqueta: 1, luz: 1, vuelta: 1 }][+tipo[2] - 1]; papFrascoPintaSK(t, o); }
        flush(); };
      ESC.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.imageSmoothingEnabled = tw !== 1280; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot + '  t=' + t.toFixed(2), x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESC, cols, tw, th });
    guarda(`hoja_papeles${parte === 'mundo' ? '' : '2'}${solo.length ? '_' + solo.join('_') : ''}${grande ? '_g' : ''}.png`, url); }
  if (process.env.COSTE) { const r = await p.evaluate((M) => { const med = (fn, n = 30) => { fn(0); const t0 = performance.now(); for (let i = 0; i < n; i++) fn(i * .033); return +((performance.now() - t0) / n).toFixed(2); };
      const R = {}; const cam = () => camSet(cEnc(1000, 1615, 2.2, -90, 40, 900));
      R.rueda = med(d => { cam(); papFacturaRuedaSK(put, M.pierde + d, {}); flush(); }); R.alfombra = med(d => { camSet(cEnc(0, 1200, 1.1, -20, 40, -300, -230)); papFacturaAlfombraSK(put, M.antebrazo + d, {}); flush(); });
      R.facturaInserto = med(d => papFacturaPintaSK(M.repasa + d, {})); R.etiqueta = med(d => papEtiquetaPintaSK(M.dedo + d, { n: 4 })); R.monedas = med(d => { camSet(cEnc(0, 300, 9, -96, 40)); papMonedasSK(put, M.tres - 3 + d * 3, 6, 96, 312, {}); flush(); });
      R.frasco = med(d => papFrascoPintaSK(SKVER.rosa + d * 3, {})); R.abaco = med(d => { camSet(cEnc(0, 300, 6, -105, 40)); papAbacoSK(put, M.abaco + d * 2, 0, 96, 312, {}); flush(); });
      R.bocadilloGrimr = med(d => bocDraw(DLG, M.g2 + 1 + d, { anchor: () => 0 })); R.timbre = med(d => { camSet(cEnc(0, 300, 9, -100, 40)); papTimbreSK(put, SKMOS.timbre1 + d, 0, 96, 310, {}); flush(); });
      return R; }, M); console.log('COSTE (ms por cuadro):', JSON.stringify(r)); }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
