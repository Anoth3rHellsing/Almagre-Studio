/* SKI · capítulo 7 · hoja de diseño de los Tiznes (agente K6, ../src/14_tiznes.js).
   uso: SK_TAG=k6 timeout 900 node pruebas/tiznes.js [partes]     partes: tiznes, anims, coro, boc (por defecto, todas)
        SOLO=escala,cerca …  solo esas escenas (→ hoja_<parte>_<escenas>.png) · GRANDE=1  cada escena a 1280 × 720 · COSTE=1  ms por cuadro (el coro de 200, 400…)
        INFO=1  imprime los anclajes en cm (los de SKI y los de los Tiznes)
   Salida en pruebas/out/:
     hoja_tiznes.png        los tres con SKI al lado (escala), de cerca, las variantes del coro, SKI con la mano de Rescoldo en el hombro y leyéndole el brazo,
                            Ganga en la fragua (fría, al rojo, en el agua, templada), la utilería
     hoja_tiznes_anims.png  todas las animaciones de Rescoldo y de Chispa (cuatro momentos de cada una)
     hoja_tiznes_coro.png   el coro: 200 a plano general (y lo que cuesta), la ola de cerca, los que cargan a paladas
     hoja_tiznes_boc.png    los dos bocadillos
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'tiznes,anims,coro,boc').split(','), solo = (process.env.SOLO || '').split(',').filter(Boolean), grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text()); });
  const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap7${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const RA = ['reposo', 'trabaja', 'para', 'ladea', 'alarga', 'una', 'fuego', 'forja', 'agua', 'devuelve', 'tantea', 'hombro', 'leeBrazo', 'habla', 'subeBrazo', 'mano'];
  const CA = ['reposo', 'anda', 'fuelle', 'pelear', 'martillito', 'guia', 'ensena', 'mira'];
  const HOJAS = {
    tiznes: [['escala: SKI · Rescoldo · Chispa · el coro (6 variantes) · yunque', 'escala', {}, .3], ['de cerca: Rescoldo · Chispa · un Tizne (trabaja)', 'cerca', {}, .3], ['de cerca: el ojo 0 · 1 · 2 · 3 (Chispa) y Rescoldo, ciego', 'ojos', {}, .3],
      ['hombro: la mano de Rescoldo en el hombro de SKI (de pie / sentado)', 'hombro', {}, 2], ['leeBrazo u = 0 · .5 · 1 (anclado al brazo de SKI)', 'leebrazo', {}, 1], ['Ganga: fría · al rojo .35 / .7 / 1 · agua (vapor) · templada', 'ganga', {}, 1.3],
      ['utilería: yunques · martillo · tenazas · pala · mandil mordido · pasta · pila · fuelle', 'util', {}, .4], ['Rescoldo forja (chispas) y Chispa al fuelle, en su puesto', 'puesto', {}, .02], ['anclajes (cruces): mano, manoL, ojo, martillo, golpe, Ganga', 'anclas', {}, .02]],
    anims: [...RA.map(a => [`Rescoldo · ${a}`, 'r_' + a, {}, 0]), ...CA.map(a => [`Chispa · ${a}`, 'c_' + a, {}, 0]), ['coro · trabaja (8 cuadros) · cargan · reposo · anda', 'coroanims', {}, 0]],
    coro: [['el coro: 200 a plano general', 'coro200', {}, 1.1], ['la ola (filas desfasadas), de cerca', 'ola', {}, 1.15], ['SKI baja entre los yunques: nadie levanta el ojo', 'baja', {}, 1.3], ['cargan: a paladas, la escoria a la caravana', 'cargan', {}, .9]],
    boc: [['bocadillo de Rescoldo', 'bocR', {}, 1.2], ['bocadillo de Chispa', 'bocC', {}, 1.3], ['Rescoldo, al acabar la línea (borde en el golpe)', 'bocR2', {}, 3.4], ['Chispa, enlazado', 'bocC2', {}, .7]],
  };
  for (const parte of partes) { if (!HOJAS[parte]) continue;
    const ESC = HOJAS[parte].filter(e => !solo.length || solo.includes(e[1])); if (!ESC.length) continue; const cols = grande ? 1 : parte === 'anims' ? 4 : 3, tw = grande ? 1280 : parte === 'anims' ? 480 : 640, th = Math.round(tw * 9 / 16);
    const url = await p.evaluate(({ ESC, cols, tw, th, RA, CA }) => {
      const rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      /* la piedra negra con la luz roja que sube del suelo */
      const suelo = (z0 = 200, z1 = 5000) => { fill('#120a0a'); put(z1 + 1, () => { const a = toPx(PJ(-6000, 0, z1)), b = toPx(PJ(6000, 0, z1)), c = toPx(PJ(6000, 0, z0)), d = toPx(PJ(-6000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, a[1], 0, c[1]); gr.addColorStop(0, '#3a1a12'); gr.addColorStop(1, '#2a1612'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      const marca = (P, col = '#0f0') => { if (!P) return; put(P[2] - 5, () => { const [fx, fy] = pxFoot(P[0], P[1], P[2]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(fx - 6, fy, 13, 1); ctx.fillRect(fx, fy - 6, 1, 13); ctx.restore(); }); };
      const fuego = { luz: [{ col: [255, 90, 30], a: .12, modo: 'screen' }], borde: { col: [255, 140, 60], a: .6, lado: 'abajo' } };
      const SKIO = (extra) => ({ ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(SKGUA.A + 60) : {}), ...fuego, ...(extra || {}) });
      const scene = (tipo, o) => t => {
        POS = {};
        if (tipo === 'escala') { camSet(cEnc(0, 900, 1.6, -70, 40)); suelo(); skiSK(put, t, -420, 900, SKIO());
          tiznesSK(put, t, 'rescoldo', -250, 900, { anim: 'reposo' }); tiznesSK(put, t, 'chispa', -150, 900, { anim: 'reposo' });
          for (let v = 0; v < 6; v++) tiznesSK(put, t, 'tizne', -60 + v * 70, 900, { v, anim: 'reposo' }); tizUtilSK(put, t, 'yunque', 380, 0, 900, {}); tizUtilSK(put, t, 'yunqueGrande', 450, 0, 900, {}); }
        else if (tipo === 'cerca') { camSet(cEnc(0, 300, 5.2, -36, 40)); suelo(100); tiznesSK(put, t, 'rescoldo', -90, 300, { anim: 'habla', habla: true }); tiznesSK(put, t, 'chispa', -20, 300, { anim: 'martillito', t0: t - 1 });
          const R = tiznesSK(put, t, 'tizne', 40, 300, { v: 2, anim: 'trabaja', i: 5 }); tizUtilSK(put, t, 'yunque', 40 + 16 * 2.6, 0, 300, {}); }
        else if (tipo === 'ojos') { camSet(cEnc(0, 300, 6.5, -24, 40)); suelo(100); for (let l = 0; l < 4; l++) tiznesSK(put, t, 'chispa', -95 + l * 38, 300, { anim: 'reposo', ojo: l, i: 0 }); tiznesSK(put, t, 'rescoldo', 75, 300, { anim: 'ladea', i: 3 }); }
        else if (tipo === 'hombro') { camSet(cEnc(0, 500, 3, -70, 40)); suelo(); const A = skiSK(put, t, -150, 500, SKIO({ anim: 'reposo' })), [hA] = tizBrazoSkiSK(A); tiznesSK(put, t, 'rescoldo', -150 - 28, 490, { anim: 'hombro', t0: t - 2, hacia: hA, brazo: tizBrazoSkiSK(A) });
          const B = skiSK(put, t, 140, 500, SKIO({ anim: 'sentadoBalda', y: 34 })), [hB] = tizBrazoSkiSK(B, { sentado: 34 }); tizUtilSK(put, t, 'yunque', 140, 0, 501, { alto: 13 }); tiznesSK(put, t, 'rescoldo', 140 - 28, 490, { anim: 'hombro', t0: t - 2, hacia: hB, brazo: tizBrazoSkiSK(B, { sentado: 34 }) });
          marca(hA, '#ff0'); marca(hB, '#ff0'); }
        else if (tipo === 'leebrazo') { camSet(cEnc(0, 500, 2.6, -60, 40)); suelo(); [0, .5, 1].forEach((u, j) => { const x = -260 + j * 260, A = skiSK(put, t, x, 500, SKIO({ anim: 'sentadoBalda', y: 34 })), Br = tizBrazoSkiSK(A, { sentado: 34 }); tizUtilSK(put, t, 'yunque', x, 0, 501, { alto: 13 });
          tiznesSK(put, t, 'rescoldo', x - 30, 490, { anim: 'leeBrazo', u, brazo: Br }); marca(Br[0], '#ff0'); marca(Br[1], '#0ff'); }); }
        else if (tipo === 'ganga') { camSet(cEnc(0, 300, 3.6, -30, 40)); suelo(100); [['fria', 0], ['rojo', .35], ['rojo', .7], ['rojo', 1], ['agua', 0], ['templada', 0]].forEach(([e, c], j) => { const x = -200 + j * 72;
            tizGangaSK(put, t, x, 20, 300, { ang: -1.25, estado: e, calor: c }); if (e === 'agua') tizVaporSK(put, t, x + 4, 40, 299, t - .6, {}); });
          tizChispasSK(put, t, 190, 10, 299, t - .12, { n: 14, vel: 1.3 }); }
        else if (tipo === 'util') { camSet(cEnc(0, 300, 3.4, -24, 40)); suelo(100); [['yunque', {}], ['yunqueGrande', {}], ['martillo', {}], ['tenazas', {}], ['pala', {}], ['pala', { llena: 1 }], ['mandil', {}], ['mandil', { mordido: .6 }], ['pasta', { tam: 0 }], ['pasta', { tam: 2 }], ['pila', {}], ['fuelle', { u: 0 }], ['fuelle', { u: 1 }]]
            .forEach(([q, oo], j) => tizUtilSK(put, t, q, -170 + (j % 7) * 56, 0, j < 7 ? 300 : 260, oo)); }
        else if (tipo === 'puesto' || tipo === 'anclas') { camSet(cEnc(0, 400, 4, -36, 40)); suelo(100); const R = tiznesSK(put, t, 'rescoldo', -60, 400, { anim: 'forja' }); if (R.golpe) tizUtilSK(put, t, 'yunqueGrande', R.golpe[0], 0, 401, { alto: R.golpe[1] / 2.6 });
          const C = tiznesSK(put, t, 'chispa', 110, 400, { anim: 'fuelle', dir: -1 }); tizUtilSK(put, t, 'fuelle', 110 - 22, 0, 402, { dir: -1, u: (tizPulsoSK(t).fase) });
          if (tipo === 'anclas') { for (const [k, c] of [['mano', '#0f0'], ['manoL', '#0a0'], ['ojo', '#f0f'], ['martillo', '#ff0'], ['golpe', '#f00'], ['punta', '#0ff'], ['gangaMano', '#fff'], ['cabeza', '#08f'], ['hombro', '#f80']]) marca(R[k], c); marca(C.fuelle, '#ff0'); marca(C.mano, '#0f0'); } }
        else if (/^r_|^c_/.test(tipo)) { const id = tipo[0] === 'r' ? 'rescoldo' : 'chispa', an = tipo.slice(2), A = TIZ_ANIM_SK[id][an], cerca = id === 'chispa';
          camSet(cEnc(0, 300, cerca ? 6 : 3.3, cerca ? -16 : -36, 40)); suelo(100);
          const ks = A.n <= 4 ? [...Array(A.n).keys()] : [0, Math.round(A.n / 3), Math.round(A.n * 2 / 3), A.n - 1];
          ks.forEach((k, j) => { const x = (cerca ? -78 : -150) + j * (cerca ? 50 : 100), op = { anim: an, i: k };
            if (an === 'leeBrazo') { op.u = k / (A.n - 1); op.brazo = [[x + 30, 80], [x + 25, 50]]; delete op.i; }
            if (['alarga', 'hombro', 'devuelve', 'mano', 'ensena'].includes(an)) op.hacia = [x + (cerca ? 18 : 42), cerca ? 22 : 66];
            const R = tiznesSK(put, t, id, x, 300, op); if (R.golpe) tizUtilSK(put, t, id === 'rescoldo' ? 'yunqueGrande' : 'yunque', R.golpe[0], 0, 301, { alto: R.golpe[1] / 2.6 });
            if (an === 'agua' && k === 0) tizUtilSK(put, t, 'pila', x + 24, 0, 301, {}); if (an === 'agua') tizVaporSK(put, t, x + 20, 20, 299, t - .3 - k * .1, {}); }); }
        else if (tipo === 'coroanims') { camSet(cEnc(0, 300, 3.2, -26, 40)); suelo(100); for (let k = 0; k < 8; k++) { const x = -190 + k * 50; tiznesSK(put, t, 'tizne', x, 300, { anim: 'trabaja', i: k, v: k % 6 }); tizUtilSK(put, t, 'yunque', x + 16 * 2.6, 0, 300.5, {}); }
          [['cargan', 2], ['cargan', 4], ['reposo', 0], ['anda', 2]].forEach(([a, i], j) => tiznesSK(put, t, 'tizne', -170 + j * 110, 230, { anim: a, i, v: j })); }
        else if (tipo === 'coro200') { camSet(cEnc(0, 2400, .38, -60, 40)); suelo(400, 9000); const filas = []; for (let r = 0; r < 10; r++) filas.push({ x0: -1700 - r * 120, x1: 1700 + r * 120, z: 1600 + r * 260, n: 20 });
          window.__coro = tizCoroSK(put, t, { filas }); skiSK(put, t, 0, 1500, SKIO()); }
        else if (tipo === 'ola') { camSet(cEnc(0, 900, 1.3, -40, 40)); suelo(); const filas = []; for (let r = 0; r < 5; r++) filas.push({ x0: -600, x1: 600, z: 800 + r * 140, n: 9, dir: 1 }); tizCoroSK(put, t, { filas, ola: .09 }); }
        else if (tipo === 'baja') { camSet(cEnc(0, 700, 1.9, -60, 40)); suelo(); const filas = [{ x0: -500, x1: -120, z: 640, n: 4, dir: 1 }, { x0: 120, x1: 500, z: 640, n: 4, dir: -1 }, { x0: -560, x1: -140, z: 860, n: 5, dir: 1 }, { x0: 140, x1: 560, z: 860, n: 5, dir: -1 }];
          tizCoroSK(put, t, { filas }); skiSK(put, t, 0, 760, SKIO({ anim: 'andar', t0: 0 })); }
        else if (tipo === 'cargan') { camSet(cEnc(0, 700, 2.4, -35, 40)); suelo(); put(760, () => { const a = toPx(PJ(260, -120, 760)), b2 = toPx(PJ(520, 0, 760)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(160,200,220,.35)'; ctx.fillRect(a[0], a[1], b2[0] - a[0], b2[1] - a[1]); ctx.restore(); });
          tizCoroSK(put, t, { sitios: [[-300, 700, 1], [-200, 720, 1], [-100, 690, 1], [0, 710, 1], [100, 700, 1]], anim: 'cargan', hacia: [390, 110, 760] }); tizUtilSK(put, t, 'pasta', -360, 0, 640, { tam: 2 }); }
        else if (/^boc/.test(tipo)) { camSet(cEnc(0, 400, 4, -36, 40)); suelo(100); const R = tipo[3] === 'R'; tiznesSK(put, t, R ? 'rescoldo' : 'chispa', 0, 400, { anim: R ? 'habla' : 'pelear', t0: 0, habla: true, quien: R ? 'rescoldo' : 'chispa' }); flush();
          if (!window.__D) { window.__D = { R: [{ t: .2, who: 'rescoldo', txt: 'Eso que llevas colgado. Suena a mentira.', mood: 'fragua' }], C: [{ t: .2, who: 'chispa', txt: '¡Yo voy a pelear!', mood: 'tizne' }, { t: 1.6, who: 'chispa', txt: '¡Por la izquierda!', mood: 'tizne' }] }; bocPrep(window.__D.R); bocPrep(window.__D.C); }
          bocDraw(R ? window.__D.R : window.__D.C, t, { anchor: d => POS[d.who] ?? 0 }); return; }
        flush(); };
      ESC.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.imageSmoothingEnabled = tw !== 1280; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESC, cols, tw, th, RA, CA });
    guarda(solo.length ? `hoja_${parte}_${solo.join('_')}.png` : parte === 'tiznes' ? 'hoja_tiznes.png' : `hoja_tiznes_${parte}.png`, url);
  }
  if (process.env.INFO) console.log('INFO:', JSON.stringify(await p.evaluate(() => { const r = v => v && v.map(q => +q.toFixed(1)), rel = (P, x) => P && [+(P[0] - x).toFixed(1), +P[1].toFixed(1)];
    camSet(cEnc(0, 400, 3, -40, 40)); const L = []; const put2 = () => {}; const o = {};
    for (const [id, an, k] of [['rescoldo', 'reposo', 0], ['rescoldo', 'trabaja', 0], ['rescoldo', 'trabaja', 5], ['rescoldo', 'forja', 0], ['rescoldo', 'una', 3], ['rescoldo', 'fuego', 5], ['rescoldo', 'agua', 6], ['rescoldo', 'devuelve', 4], ['rescoldo', 'hombro', 4], ['rescoldo', 'mano', 5], ['rescoldo', 'subeBrazo', 0], ['chispa', 'reposo', 0], ['chispa', 'fuelle', 3], ['chispa', 'guia', 0], ['chispa', 'ensena', 3], ['tizne', 'trabaja', 0], ['tizne', 'cargan', 5]]) {
      const R = tiznesSK(put2, 0, id, 0, 400, { anim: an, i: k }); o[id + '.' + an + '.' + k] = { mano: rel(R.mano, 0), manoL: rel(R.manoL, 0), hombro: rel(R.hombro, 0), ojo: rel(R.ojo, 0), cabeza: rel(R.cabeza, 0), martillo: rel(R.martillo, 0), golpe: rel(R.golpe, 0), gangaMano: rel(R.gangaMano, 0), punta: rel(R.punta, 0), fuelle: rel(R.fuelle, 0), pala: rel(R.pala, 0) }; }
    const S = skiSK(put2, 0, 0, 400, { ...skiEstadoSK(SKGUA.A + 60) }), S2 = skiSK(put2, 0, 0, 400, { ...skiEstadoSK(SKGUA.A + 60), anim: 'sentadoBalda', y: 34 });
    o.ski = { cabeza: rel(S.cabeza, 0), brazo: tizBrazoSkiSK(S).map(q => rel(q, 0)) }; o.skiSentado34 = { cabeza: rel(S2.cabeza, 0), brazo: tizBrazoSkiSK(S2, { sentado: 34 }).map(q => rel(q, 0)) };
    o.golpes = { rescoldoTrabaja: tizGolpesSK('rescoldo', 'trabaja', 250, 253), una: tizGolpesSK('rescoldo', 'una', 234, 236, { t0: 234.6 }), chispaFuelle: tizGolpesSK('chispa', 'fuelle', 250, 253), coro: tizCoroGolpesSK(250, 251.3, { filas: [{ x0: 0, x1: 100, z: 900, n: 3 }, { x0: 0, x1: 100, z: 1000, n: 4 }] }) };
    return o; })));
  if (process.env.COSTE) { const r = await p.evaluate(() => { const med = (fn, n = 40) => { fn(0); const t0 = performance.now(); for (let i = 0; i < n; i++) fn(1 + i * .05); return +((performance.now() - t0) / n).toFixed(2); };
      const filas = n => { const F = []; for (let r = 0; r < 10; r++) F.push({ x0: -1700 - r * 120, x1: 1700 + r * 120, z: 1600 + r * 260, n: n / 10 }); return F; }, cam = () => { camSet(cEnc(0, 2400, .38, -60, 40)); fill('#120a0a'); };
      const c0 = performance.now(); TIZ_SK.med = {}; tizCoroSK(() => {}, 0, { filas: filas(200) }); const siembra = +(performance.now() - c0).toFixed(2);
      return { vacio: med(t => { cam(); flush(); }), coro200: med(t => { cam(); tizCoroSK(put, t, { filas: filas(200) }); flush(); }), coro400: med(t => { cam(); tizCoroSK(put, t, { filas: filas(400) }); flush(); }),
        coro200sinGlowNiChispas: med(t => { cam(); tizCoroSK(put, t, { filas: filas(200), glow: false, chispas: false }); flush(); }), sembrar200sinPintar: siembra,
        rescoldo: med(t => { camSet(cEnc(0, 400, 4, -36, 40)); fill('#120a0a'); tiznesSK(put, t, 'rescoldo', 0, 400, { anim: 'forja' }); flush(); }),
        tres: med(t => { camSet(cEnc(0, 400, 4, -36, 40)); fill('#120a0a'); tiznesSK(put, t, 'rescoldo', 0, 400, { anim: 'trabaja' }); tiznesSK(put, t, 'chispa', 60, 400, { anim: 'fuelle' }); tizGangaSK(put, t, 0, 30, 400, { estado: 'rojo', ang: .2 }); flush(); }) }; });
    console.log('COSTE (ms por cuadro):', JSON.stringify(r)); }
  if (errs.length) { console.log('ERRORES:'); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e)); } else console.log('sin errores');
  } finally { await b.close(); }
})();
