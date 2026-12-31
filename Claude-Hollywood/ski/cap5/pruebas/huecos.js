/* SKI · capítulo 5 · hoja de diseño de los Huecos, las pelusas, la utilería y los insertos (agente K1, ../src/16_huecos.js).
   uso: SK_TAG=k1 node pruebas/huecos.js [partes]      partes: huecos, util, manos (por defecto, las tres)
        SOLO=nueve,puntal …  solo esas escenas (→ hoja_<parte>_<escenas>.png) · GRANDE=1  cada escena a 1280 × 720 (para mirarla de cerca)
        COSTE=1  mide el coste por cuadro de la estampida y de los insertos (ms) · INFO=1  imprime las medidas y los anclajes de los nueve
   Salida en pruebas/out/:
     hoja_huecos.png      los nueve (con SKI al lado para la escala), sus variantes (lote, nido, baba), las posiciones (a cuestas, volcándose,
                          de puntal, la silueta en el polvo) y las pelusas (sueltas, la que huele la huella, la familia, la estampida, la cuadrilla)
     hoja_utileria5.png   la utilería suelta, la mesa puesta y plegada, la caja, y todos los papeles de cerca
     hoja_manos.png       el inserto de las dos manos (hueManosSK) y el del pecho con la familia (hueNidoSK), en sus fases
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'huecos,util,manos').split(','), solo = (process.env.SOLO || '').split(',').filter(Boolean), grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text()); });
  const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap5${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const HOJAS = {
    huecos: [['los nueve, con SKI (escala) · lote', 'nueve', {}, 1], ['los nueve, en la nave fría (luz y borde), sin lote', 'nueve', { noche: 1 }, 2.4],
      ['de cerca: reposo · guardia · tajo', 'cerca1', {}, .5], ['de cerca: golpe · casco · capucha', 'cerca2', {}, 1.5], ['de cerca: bajo · estocada · pequeño', 'cerca3', {}, 2.5],
      ['nido (parpadea) · baba 0,5 · baba 1 · el pequeño con baba', 'variantes', {}, 3.1], ['a cuestas: espalda · hombroD + hombroI', 'carga', {}, 0],
      ['vuelco 0 · .33 · .66 · 1 (rígido, sobre la puntera)', 'vuelco', {}, 0], ['de puntal: guardia, tajo, golpe, reposo (cruz: tope)', 'puntal', {}, 0],
      ['de puntal: los demás y el pequeño; caída u = .3 / .6', 'puntal2', {}, 0], ['la silueta limpia en el polvo del nicho', 'silueta', {}, 0], ['los anclajes (cruces)', 'anclas', {}, 0],
      ['pelusas: tamaños 0…4 · asoma u · susto', 'pelusas', {}, 1.3], ['huele la huella: va · huele · la lee', 'huele', {}, 0], ['huele la huella: la rodea · sigue', 'huele2', {}, 0], ['la familia · aterriza en la cabeza', 'familia', {}, 2.2],
      ['estampida (300) entre las patas de la mesa', 'estampida', {}, 2.2], ['estampida, de cerca', 'estampida2', {}, 2.6], ['cuadrilla levantando una estantería', 'cuadrilla', {}, 1.1]],
    util: [['la mesa puesta (vapor, taza que tiembla)', 'mesa', {}, 1.2], ['las tazas saltan · sin tapa · plegada', 'mesa2', {}, .2], ['la utilería suelta', 'util', {}, .4], ['la caja con runas: cerrada · abierta · sin etiqueta', 'caja', {}, 0],
      ['insertos: skuggi · reverso u = .3 / .62 / 1', 'ins1', {}, 0], ['insertos: LOTE 1…9', 'ins2', {}, 0], ['insertos: contrato (firma 0 / .5 / 1)', 'ins3', {}, 0], ['insertos: el libro de Pliego · PEDIDOS · CERRADO', 'ins4', {}, 0],
      ['insertos: la caja por dentro · etiqueta en blanco · runas', 'ins5', {}, 0], ['skuggi a tamaño de plano (esc 4)', 'ins6', {}, 0], ['reverso a tamaño de plano (esc 4)', 'ins7', {}, 0], ['el libro a tamaño de plano', 'ins8', {}, 0]],
    manos: [['manos: solo la del Hueco (u = 0)', 'manos0', {}, 0], ['manos: llegando (u = .5)', 'manos1', {}, .7], ['manos: juntas (u = 1)', 'manos2', {}, 1.4], ['manos: SKI mueve los dedos (flex = .6)', 'manos3', {}, 2.1],
      ['manos: flex = 1 · brillo', 'manos4', {}, 2.8], ['manos: sin etiqueta', 'manos5', {}, 3.3], ['el pecho: a oscuras (asoman 0)', 'nido0', {}, 0], ['el pecho: los ojos (asoman .4)', 'nido1', {}, .6], ['el pecho: la familia (asoman 1)', 'nido2', {}, 1.7]],
  };
  for (const parte of partes) { if (!HOJAS[parte]) continue;
    const ESC = HOJAS[parte].filter(e => !solo.length || solo.includes(e[1])); if (!ESC.length) continue; const cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360;
    const url = await p.evaluate(({ ESC, cols, tw, th }) => {
      const rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const suelo = (noche, z0 = 300, z1 = 4000) => { fill(noche ? '#141c30' : '#59606e'); put(z1 + 1, () => { const a = toPx(PJ(-4000, 0, z1)), b = toPx(PJ(4000, 0, z1)), c = toPx(PJ(4000, 0, z0)), d = toPx(PJ(-4000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = noche ? '#232c42' : '#8a8478'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      const caja = (x0, y0, x1, y1, z, col, zs) => put(zs ?? z, () => { const a = toPx(PJ(x0, -y1, z)), b = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(Math.round(a[0]), Math.round(a[1]), Math.round(b[0] - a[0]), Math.round(b[1] - a[1])); ctx.restore(); });
      const linea = (A, B, z, col, zs) => put(zs ?? z, () => { const a = toPx(PJ(A[0], -A[1], z)), b = toPx(PJ(B[0], -B[1], z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); ctx.restore(); });
      const fria = { luz: [.82, { col: [90, 130, 220], a: .14, modo: 'screen' }], borde: { col: [150, 200, 255], a: .55, lado: 'arribaIzq' } };
      const marca = (P, col = '#0f0') => { if (!P) return; put(P[2] - 5, () => { const [fx, fy] = pxFoot(P[0], P[1], P[2]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(fx - 6, fy, 13, 1); ctx.fillRect(fx, fy - 6, 1, 13); ctx.restore(); }); };
      const SKI0 = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI'] };
      const scene = (tipo, o) => t => {
        const n = o.noche ? 1 : 0; POS = {};
        if (tipo === 'nueve') { camSet(cEnc(0, 1000, 1.3, -80, 40)); suelo(n); skiSK(put, t, -560, 1000, { ...SKI0, ...(n ? fria : {}) });
          for (let i = 0; i < 9; i++) huecoSK(put, t, i, -430 + i * 118, 1000, { lote: !n, ...(n ? fria : {}) }); }
        else if (/^cerca/.test(tipo)) { camSet(cEnc(0, 420, 3, -84, 40)); suelo(0); const k0 = (+tipo.slice(5) - 1) * 3; for (let j = 0; j < 3; j++) huecoSK(put, t, k0 + j, -150 + j * 150, 420, { lote: j !== 1 }); }
        else if (tipo === 'variantes') { camSet(cEnc(0, 420, 2.6, -84, 40)); suelo(0); huecoSK(put, t, 0, -210, 420, { nido: true }); huecoSK(put, t, 0, -70, 420, { baba: .5 }); huecoSK(put, t, 3, 70, 420, { baba: 1 }); huecoSK(put, t, 8, 200, 420, { baba: 1, lote: true }); }
        else if (tipo === 'carga') { camSet(cEnc(0, 600, 2.6, -100, 40)); suelo(0); const A = skiSK(put, t, -220, 600, { ...SKI0 }); hueCargaSK(put, t, 0, -220, 0, 600, 'espalda', { nido: true });
          const B = skiSK(put, t, 160, 600, { ...SKI0, sinEspada: true }); hueCargaSK(put, t, 3, 160, 0, 600, 'hombroD', {}); hueCargaSK(put, t, 4, 160, 0, 600, 'hombroI', {}); }
        else if (tipo === 'vuelco') { camSet(cEnc(0, 700, 1.75, -90, 40)); suelo(0); [0, .33, .66, 1].forEach((v, j) => huecoSK(put, t, j === 3 ? 0 : 1, -400 + j * 215, 700, { vuelco: v, lote: j > 1 })); }
        else if (tipo === 'puntal' || tipo === 'puntal2') { camSet(cEnc(-40, 760, 1.6, -100, 40)); suelo(0); const L = tipo === 'puntal' ? [1, 2, 3, 0] : [4, 5, 6, 7, 8];
          /* la estantería volcada: una tabla inclinada que les cae encima desde la izquierda */
          L.forEach((i, j) => { const x = -420 + j * (tipo === 'puntal' ? 250 : 200), yT = i === 8 ? 78 : 118, xT = x; linea([xT - 150, yT + 150 * .62], [xT + 60, yT - 60 * .62], 760, '#b89a66', 762);
            const R = huePuntalSK(put, t, i, xT, yT, 760, { lado: -1, dir: -1, u: tipo === 'puntal2' && j === 1 ? .3 : tipo === 'puntal2' && j === 2 ? .6 : 1, desde: [xT + 60, 200] }); marca(R.tope, '#ff0'); marca(R.pie, '#0ff'); }); }
        else if (tipo === 'silueta') { camSet(cEnc(20, 600, 2.1, -150, 40)); fill('#59606e'); caja(-500, 60, 500, 260, 640, '#b7b0a6'); caja(-500, 50, 500, 62, 600, '#7d6a52', 599);
          hueSiluetaSK(put, t, 2, -260, 62, 638, {}); huecoSK(put, t, 0, -60, 600, { y: 62, lote: true }); hueSiluetaSK(put, t, 0, -60, 62, 638, {}); hueSiluetaSK(put, t, 8, 130, 62, 638, {}); huecoSK(put, t, 5, 300, 600, { y: 62 }); }
        else if (tipo === 'anclas') { camSet(cEnc(0, 420, 3, -84, 40)); suelo(0); [0, 1, 7].forEach((i, j) => { const R = huecoSK(put, t, i, -160 + j * 160, 420, { rot: j === 2 ? .3 : 0 });
          for (const k of ['manoC', 'manoL', 'hombroC', 'hombroL', 'punta', 'talon']) marca(R[k], '#0f0'); marca(R.cabeza, '#0ff'); marca(R.frente, '#f0f'); marca(R.pecho, '#ff0'); marca(R.cintura, '#f80'); marca(R.muneca, '#fff'); marca(R.tope, '#f00'); }); }
        else if (tipo === 'pelusas') { camSet(cEnc(0, 300, 4, -38, 40)); suelo(0, 150); caja(-196, 0, -76, 70, 330, '#0c0a14');
          [.15, .4, .7, 1].forEach((u, j) => huePelusaSK(put, t, -182 + j * 30, 329, { anim: 'asoma', u, sem: 7 + j, tam: 2, sale: 26 }));
          huePelusaSK(put, t, -56, 300, { anim: 'anda', dir: -1, tam: 1, sem: 6 }); [-30, -5, 23, 55, 93].forEach((x, k) => huePelusaSK(put, t, x, 300, { tam: k, sem: k, mira: k % 3 - 1 }));
          huePelusaSK(put, t, 128, 300, { anim: 'susto', t0: t - .12, tam: 2, sem: 3 }); huePelusaSK(put, t, 155, 300, { anim: 'susto', t0: t - .9, tam: 3, sem: 4 }); huePelusaSK(put, t, 184, 300, { anim: 'huele', dir: 1, tam: 2, sem: 5 }); }
        else if (tipo === 'huele' || tipo === 'huele2') { camSet(cEnc(0, 300, 2.8, -45, 40)); suelo(0, 150); (tipo === 'huele' ? [.7, 2.0, 2.75] : [3.6, 4.4, 5.9]).forEach((dt, j) => { const x = -190 + j * 190;
          put(300.5, () => { const a = toPx(PJ(x, 0, 300)), w = 13 * PS(300) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1c1430'; ctx.beginPath(); ctx.ellipse(a[0], a[1], w, w * .3, 0, 0, 7); ctx.fill(); ctx.restore(); });
          huePelHueleSK(put, t, t - dt, [x - 60, 300], [x, 300], [x + 70, 300], { tam: 2, sem: 2 }); }); }
        else if (tipo === 'familia') { camSet(cEnc(0, 420, 2.3, -125, 40)); suelo(0); caja(-290, 96, -110, 104, 440, '#7d6a52'); huePelFamiliaSK(put, t, -200, 104, 439, { mira: 1 });
          [[.35, 30], [.78, 170], [2.2, 310]].forEach(([dt, x]) => { skiSK(put, t, x - 60, 420, { ...SKI0, sinEspada: true }); huePelAterrizaSK(put, t, t - dt, x - 60 - 2, 152, 419.5, { tam: 2, sem: 5 }); }); }
        else if (tipo === 'estampida' || tipo === 'estampida2') { const cer = tipo === 'estampida2'; camSet(cEnc(0, cer ? 330 : 620, cer ? 4.5 : 2.2, cer ? -34 : -60, 40)); suelo(0);
          const M = hueMesaSK(put, t, 0, cer ? 330 : 620, { servida: true, tiembla: 1 }); const e = huePelEstampidaSK(put, t, t - (cer ? .95 : 1.5), { x0: cer ? -260 : -480, x1: cer ? 260 : 480, z0: cer ? 270 : 500, z1: cer ? 400 : 760, patas: M.patas }); window.__est = e; }
        else if (tipo === 'cuadrilla') { camSet(cEnc(0, 600, 2.3, -90, 40)); suelo(0); linea([-260, 34], [240, 150], 610, '#b89a66', 612); const c = huePelCuadrillaSK(put, t, -180, 600, 52, { hasta: [200, 600, 140], pilas: 3 }); marca(c && c.cima, '#ff0'); }
        else if (tipo === 'mesa' || tipo === 'mesa2') { camSet(cEnc(0, 330, tipo === 'mesa' ? 4.5 : 2.8, -60, 40)); suelo(0);
          if (tipo === 'mesa') { const M = hueMesaSK(put, t, 0, 330, { servida: true, tiembla: 1 }); if (o.marcas) for (const k of ['tetera', 'pico', 'tapa', 'taza1', 'taza2', 'romana']) marca(M[k], '#0f0'); }
          else { hueMesaSK(put, t, -190, 330, { salto: [t - .14], tapa: false }); hueMesaSK(put, t, 0, 330, { salto: t - .3, romana: false, vapor: .5 }); hueMesaSK(put, t, 190, 330, { plegada: true }); } }
        else if (tipo === 'util') { camSet(cEnc(0, 260, 3, -52, 40)); suelo(0);
          [['tetera', {}], ['tetera', { tapa: false }], ['tapa', {}], ['taza', {}], ['taza', { llena: true }], ['romana', {}], ['romana', { colgada: true }], ['bota', {}], ['cuchara', {}], ['contrato', {}], ['contrato', { abierto: true }], ['blanca', {}], ['blanca', { rota: true }], ['lote', { n: 4 }], ['lote', { n: 9 }], ['runa', {}], ['runa', { vuelta: true }], ['runa', { clavo: false }]]
            .forEach(([q, oo], j) => hueUtilSK(put, t, q, -208 + (j % 9) * 52, j < 9 ? 0 : 62, 260, oo)); caja(-250, 56, 250, 62, 262, '#7d6a52'); }
        else if (tipo === 'caja') { camSet(cEnc(0, 300, 3.2, -45, 40)); suelo(0); hueUtilSK(put, t, 'caja', -190, 0, 300, {}); hueUtilSK(put, t, 'caja', -65, 0, 300, { abre: .5 }); hueUtilSK(put, t, 'caja', 65, 0, 300, { abre: 1 }); hueUtilSK(put, t, 'caja', 190, 0, 300, { abre: 1, etiqueta: false, bota: false }); }
        else if (/^ins/.test(tipo)) { fill('#2a3040'); const P = (q, x, y, esc, oq, extra) => hueInsertoPintaSK(q, { x, y, esc, que: oq || {}, ...(extra || {}) });
          if (tipo === 'ins1') { P('skuggi', .27, .27, 2.4, { lee: 1 }); P('reverso', .73, .27, 2.4, { u: .3 }); P('reverso', .27, .74, 2.4, { u: .62 }); P('reverso', .73, .74, 2.4, { u: 1 }); }
          else if (tipo === 'ins2') for (let n = 1; n <= 9; n++) P('lote', .18 + ((n - 1) % 3) * .32, .2 + Math.floor((n - 1) / 3) * .3, 2.2, { n });
          else if (tipo === 'ins3') { P('contrato', .26, .3, 1.9, { firma: 0 }); P('contrato', .74, .3, 1.9, { firma: .5 }); P('contrato', .5, .74, 1.9, { firma: 1 }); }
          else if (tipo === 'ins4') { P('libro', .3, .5, 2.2, { u: 1 }); P('pedidos', .77, .25, 2.2, {}); P('libro', .77, .68, 1.5, { u: .5 }); }
          else if (tipo === 'ins5') { P('caja', .3, .5, 2.6, {}); P('blanca', .75, .2, 3, {}); P('runas', .75, .5, 3, {}); P('skuggi', .75, .8, 1.6, { lee: 0, sem: 4 }); }
          else if (tipo === 'ins6') P('skuggi', .5, .5, 4, { lee: .5 }, { rot: -.03 });
          else if (tipo === 'ins7') P('reverso', .5, .5, 4, { u: .8 }, { rot: .03 });
          else if (tipo === 'ins8') P('libro', .5, .5, 3.4, { u: 1 }); }
        else if (/^manos/.test(tipo)) { fill('#000'); const n = +tipo.slice(5); hueManosSK(t, [{ u: 0 }, { u: .5 }, { u: 1 }, { u: 1, flex: .6 }, { u: 1, flex: 1, brillo: .5 }, { u: 1, etiqueta: false }][n]); return; }
        else if (/^nido/.test(tipo)) { fill('#000'); const n = +tipo.slice(4); hueNidoSK(t, { asoman: [0, .4, 1][n], mira: n === 2 ? 1 : 0 }); return; }
        flush(); };
      ESC.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.imageSmoothingEnabled = tw !== 1280; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESC, cols, tw, th });
    guarda(solo.length ? `hoja_${parte}_${solo.join('_')}.png` : parte === 'util' ? 'hoja_utileria5.png' : `hoja_${parte}.png`, url);
  }
  if (process.env.INFO) console.log('MEDIDAS:', JSON.stringify(await p.evaluate(() => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const m = hueMedidasSK(i), r = v => +v.toFixed(1), an = {}; for (const k in m.an) an[k] = m.an[k].map(r); return { i, id: m.id, alto: r(m.alto), ancho: r(m.ancho), an, largoTope: { punta: r(m.largoTope.punta), talon: r(m.largoTope.talon) } }; }))));
  if (process.env.COSTE) { const r = await p.evaluate(() => { const med = (fn, n = 40) => { fn(0); const t0 = performance.now(); for (let i = 0; i < n; i++) fn(1 + i * .05); return +((performance.now() - t0) / n).toFixed(2); };
      const base = t => { camSet(cEnc(0, 620, 1.5, -70, 40)); fill('#59606e'); flush(); };
      return { vacio: med(base), estampida300: med(t => { camSet(cEnc(0, 620, 1.5, -70, 40)); fill('#59606e'); huePelEstampidaSK(put, t, t - 1.4, { x0: -700, x1: 700, z0: 460, z1: 800 }); flush(); }),
        estampida600: med(t => { camSet(cEnc(0, 620, 1.5, -70, 40)); fill('#59606e'); huePelEstampidaSK(put, t, t - 1.4, { n: 600, x0: -700, x1: 700, z0: 460, z1: 800 }); flush(); }),
        nueveHuecos: med(t => { camSet(cEnc(0, 1000, 1.3, -80, 40)); fill('#59606e'); for (let i = 0; i < 9; i++) huecoSK(put, t, i, -430 + i * 118, 1000, { lote: true }); flush(); }),
        manos: med(t => { fill('#000'); hueManosSK(t, { u: 1, flex: .5, brillo: .5 }); }), nido: med(t => { fill('#000'); hueNidoSK(t, { asoman: 1 }); }),
        reverso: med(t => { fill('#000'); hueInsertoPintaSK('reverso', { esc: 4, que: { u: (t * .13) % 1 } }); }), cuadrilla: med(t => { camSet(cEnc(0, 600, 1.5, -90, 40)); fill('#59606e'); huePelCuadrillaSK(put, t, -180, 600, 52, { hasta: [200, 600, 140], pilas: 3 }); flush(); }) }; });
    console.log('COSTE (ms por cuadro):', JSON.stringify(r)); }
  if (errs.length) { console.log('ERRORES:'); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e)); } else console.log('sin errores');
  } finally { await b.close(); }
})();
