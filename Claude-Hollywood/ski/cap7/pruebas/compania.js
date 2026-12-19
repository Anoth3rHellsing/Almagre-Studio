/* SKI · capítulo 7 · hoja de diseño de la Compañía Gris (agente K5, src/12_compania.js): Brann, Pim, el ogro, los trasgos, la utilería y los papeles.
   uso: SK_TAG=k5 node pruebas/compania.js [partes]      partes: compania, cuadros, util, papeles (por defecto, todas)
        COSTE=1  mide el coste por cuadro (ms) · IDENT=1  compara píxel a píxel los cuadros del capítulo 1 con los de aquí
   Salida en pruebas/out/:
     hoja_compania.png          la Compañía en el mundo, con SKI al lado (escala), el capítulo 1 al lado del 7, los anclajes (cruces) y los grupos
     hoja_compania_cuadros.png  cada animación, cuadro a cuadro (a 2×, con sus anclajes)
     hoja_utileria7.png         tarros, caravana, cañón, la utilería suelta
     hoja_papeles7.png          los insertos a 1280 × 720 (lo que se lee en pantalla)
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'compania,cuadros,util,papeles').split(',');
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text()); });
  const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap7${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const HOJAS = {
    compania: [['cap. 1 (izq.) y cap. 7 (der.): Brann · Pim · ogro, con SKI', 'cap1', {}, 1], ['cap. 1 y cap. 7: los tres trasgos', 'cap1b', {}, 1], ['la Compañía entera a la luz de la fragua', 'todos', {}, 2],
      ['Brann da la bolsa a SKI (cruz: bolsa)', 'da', {}, 0], ['Brann cuelga del borde; SKI le agarra la muñeca', 'cuelga', {}, 0], ['Brann sinCasco: tira · gira · arriba · mano', 'casco', {}, 0],
      ['Pim abraza la pierna de SKI · agarra · toca', 'pim', {}, 0], ['el ogro levanta a SKI · aprieta (Ganga cruzada)', 'ogro', {}, 0], ['el ogro con la olla, a ciegas · zumban', 'ogro2', {}, 1.3],
      ['ojos en lo oscuro (u = .3 / 1)', 'ojos', {}, 1], ['el montón (u = .5 / 1)', 'monton', {}, 1], ['la fila: antes de empujar · cayendo · en el suelo', 'fila', {}, 0],
      ['relleno: 40 trasgos (celebra, persigue, remanga)', 'relleno', {}, 1.7], ['trasgos: mazazo · cañón (destapa, apunta, mecha) · cuerno', 'trasgos', {}, .4], ['trasgos en tarros (cuatro por tarro) · aparta', 'enTarros', {}, .9]],
    util: [['tarros: compañía · hvítmark · media · ninguna · abierto', 'tarros', {}, 0], ['tarros con trasgos dentro (cuatro) · con escoria', 'tarros2', {}, 1], ['la caravana (enganche: cruz)', 'caravana', {}, 0],
      ['el ogro en dos tarros', 'dos', {}, 0], ['el cañón: lona 1 / .5 / 0 · alza .3', 'canon', {}, 0], ['el cañón dispara: .03 · .2 · 1.2 s', 'canon2', {}, 0], ['la utilería suelta', 'util', {}, 0],
      ['papeles en el mundo (en la mano de Brann)', 'mundo', {}, 0]],
    papeles: [['pagina', 'pagina', {}, 0], ['copias (cual 3)', 'copias', { cual: 3 }, 0], ['copias (cual 1)', 'copias', { cual: 1 }, 0], ['disculpa', 'disculpa', {}, 0], ['recibo (firma .5)', 'recibo', { firma: .5 }, 0],
      ['recibo (firma 1, consta)', 'recibo', { firma: 1, consta: 1 }, 0], ['anotacion (escribe .6)', 'anotacion', { escribe: .6 }, 0], ['anotacion (escribe 1)', 'anotacion', { escribe: 1 }, 0], ['etiqueta', 'etiqueta', {}, 0], ['hvitmark', 'hvitmark', {}, 0],
      ['pagina entrando (u = .5)', 'pagina', { u: .5 }, 0]] };
  for (const parte of partes) {
    if (parte === 'cuadros') { const url = await p.evaluate(() => { const IDS = ['ciaBrann', 'ciaPim', 'ciaOgro', 'ciaT1', 'ciaR0', 'ciaR3'], ESC = 2, SW = 2400, grupos = [];
        /* cada animación: sus cuadros recortados a la caja común (con los anclajes), a 2×, uno detrás de otro; los grupos no se parten */
        for (const id of IDS) for (const anim of Object.keys(REP_ANIM_SK[id])) { if (/^ciaR/.test(id) && !['reposo', 'celebra', 'fila', 'tarro', 'persigue'].includes(anim)) continue;
          const n = REP_ANIM_SK[id][anim].length, E = ELENCO[id], cs = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = E.suelo + 1;
          for (let i = 0; i < n; i++) { const o = { anim, i }; if (id === 'ciaBrann' && anim !== 'sinCasco' && anim !== 'disculpa') o.casco = 1; const c = elencoCanvas(id, o), G = c.grid; cs.push(c);
            for (let y = 0; y < G.length; y++) for (let x = 0; x < G[y].length; x++) if (G[y][x] && G[y][x] !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
          x0 -= 2; x1 += 2; y0 -= 2; grupos.push({ id, anim, n, cs, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }); }
        let X = 0, Y = 0, rowH = 0; const pos = []; for (const q of grupos) { const gw = Math.max(q.n * q.w * ESC + (q.n - 1) * 2, (q.id.length + q.anim.length + 18) * 8), gh = q.h * ESC + 30; if (X + gw > SW) { X = 0; Y += rowH + 8; rowH = 0; } pos.push([X, Y]); X += gw + 16; rowH = Math.max(rowH, gh); }
        const S = document.createElement('canvas'); S.width = SW; S.height = Y + rowH + 8; const g = S.getContext('2d'); g.fillStyle = '#26272c'; g.fillRect(0, 0, S.width, S.height); g.imageSmoothingEnabled = false;
        const COL = { manoN: '#0f0', manoF: '#0c8', munecaN: '#ff0', munecaF: '#cc0', bolsa: '#f80', borde: '#f0f', cabeza: '#0ff', cuaderno: '#88f', copia: '#88f', abrazo: '#f44', agarre: '#f44', alzado: '#f44', dedo: '#fff', mazo: '#f80', boca: '#0ff', tapa: '#f80', numero: '#f80', mecha: '#f80', cuerno: '#f80', olla: '#f80' };
        grupos.forEach((q, k) => { const [gx, gy] = pos[k], E = ELENCO[q.id]; g.fillStyle = '#ddd'; g.font = '13px monospace';
          g.fillText(`${q.id.replace('cia', '')} · ${q.anim} · ${q.n} × ${REP_ANIM_T_SK[q.id][q.anim]} s${(REP_UNA_SK[q.id] || []).includes(q.anim) ? ' · una' : ''}`, gx + 2, gy + 14);
          q.cs.forEach((c, i) => { const x = gx + i * (q.w * ESC + 2), y = gy + 22; g.fillStyle = i % 2 ? '#3a3c44' : '#34363d'; g.fillRect(x, y, q.w * ESC, q.h * ESC);
            g.fillStyle = '#5a5d68'; g.fillRect(x, y + (E.suelo - q.y0 + 1) * ESC - 1, q.w * ESC, 1);
            g.drawImage(c, q.x0, q.y0, q.w, q.h, x, y, q.w * ESC, q.h * ESC);
            const an = (c.grid && c.grid.an) || {}; for (const key in an) { const ax = x + (E.foot + an[key][0] - q.x0) * ESC + 1, ay = y + (E.suelo + an[key][1] - q.y0) * ESC + 1; g.fillStyle = COL[key] || '#f0f'; g.fillRect(ax - 4, ay, 9, 1); g.fillRect(ax, ay - 4, 1, 9); }
            g.fillStyle = '#999'; g.font = '10px monospace'; g.fillText(i, x + 2, y + 10); }); });
        g.font = '12px monospace'; let lx = 4; for (const key in COL) { g.fillStyle = COL[key]; g.fillText(key, lx, S.height - 4); lx += key.length * 8 + 12; }
        return S.toDataURL('image/png'); }); guarda('hoja_compania_cuadros.png', url); continue; }
    if (!HOJAS[parte]) continue; const ESC = HOJAS[parte], gran = parte === 'papeles', cols = gran ? 2 : 3, tw = gran ? 1280 : 640, th = gran ? 720 : 360;
    const url = await p.evaluate(({ ESC, cols, tw, th, parte }) => {
      const rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const suelo = (col = '#3a2420', z0 = 200, z1 = 4000) => { fill('#1a0e0c'); put(z1 + 1, () => { const a = toPx(PJ(-4000, 0, z1)), b = toPx(PJ(4000, 0, z1)), c = toPx(PJ(4000, 0, z0)), d = toPx(PJ(-4000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      const caja = (x0, y0, x1, y1, z, col, zs) => put(zs ?? z, () => { const a = toPx(PJ(x0, -y1, z)), b = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(Math.round(a[0]), Math.round(a[1]), Math.round(b[0] - a[0]), Math.round(b[1] - a[1])); ctx.restore(); });
      const marca = (P, col = '#0f0') => { if (!P) return; put(P[2] - 5, () => { const [fx, fy] = pxFoot(P[0], P[1], P[2]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(fx - 7, fy, 15, 2); ctx.fillRect(fx, fy - 7, 2, 15); ctx.restore(); }); };
      const marcas = (R, col) => { if (R && R.an) for (const k in R.an) marca(R.an[k], col); };
      const SKI0 = {};
      const scene = (tipo, o) => t => { POS = {};
        if (parte === 'papeles') { fill('#000'); ciaInsertoSK(t, tipo, { ...o }); return; }
        if (parte !== 'compania') { }
        else if (tipo === 'cap1') { camSet(cEnc(0, 900, 1.25, -110, 40)); suelo(); skiSK(put, t, -470, 900, SKI0);
          monstruoSK(put, t, 'brann', -350, 900, {}); ciaSK(put, t, 'brann', -200, 900, { fuego: false, casco: 0 }); monstruoSK(put, t, 'pim', -70, 900, {}); ciaSK(put, t, 'pim', 0, 900, { fuego: false });
          monstruoSK(put, t, 'ogro', 170, 900, {}); ciaSK(put, t, 'ogro', 360, 900, { fuego: false }); }
        else if (tipo === 'cap1b') { camSet(cEnc(0, 500, 2.4, -40, 40)); suelo(); skiSK(put, t, -290, 500, SKI0); [1, 2, 3].forEach((n, j) => { monstruoSK(put, t, 'trasgo' + n, -170 + j * 170, 500, {}); ciaSK(put, t, 'trasgo' + n, -110 + j * 170, 500, { fuego: false }); }); }
        else if (tipo === 'todos') { camSet(cEnc(0, 1000, 1.1, -110, 40)); suelo(); skiSK(put, t, -520, 1000, SKI0); ciaSK(put, t, 'brann', -330, 1000, { anim: 'habla' }); ciaSK(put, t, 'ogro', 250, 1040, { dir: -1 }); ciaSK(put, t, 'pim', -170, 990, { anim: 'sonrie' });
          [1, 2, 3].forEach((n, j) => ciaSK(put, t, 'trasgo' + n, -60 + j * 80, 1000, { anim: 'celebra', t0: j * .2 })); for (let j = 0; j < 6; j++) ciaSK(put, t, 'trasgo', 330 + j * 55, 1100 + (j % 2) * 40, { sem: j, anim: j % 2 ? 'reposo' : 'celebra', dir: -1 }); }
        else if (tipo === 'da') { camSet(cEnc(0, 380, 3.2, -90, 40)); suelo(); skiSK(put, t, 40, 380, SKI0); [0, 1].forEach(i => { const R = ciaSK(put, t, 'brann', -120 + i * 0, 380 + i * 2, { anim: 'da', i: 1 }); if (i === 0) marcas(R, '#0f0'); }); }
        else if (tipo === 'cuelga') { camSet(cEnc(0, 420, 1.9, -20, 40)); fill('#1a0e0c'); caja(-500, -400, 40, 0, 425, '#3a2420', 430); const an = elencoCanvas('ciaBrann', { anim: 'cuelga', i: 0 }).grid.an.borde, yb = an[1] * CIA_CM_SK;
          const R = ciaSK(put, t, 'brann', 40 - an[0] * CIA_CM_SK + 6, 420, { anim: 'cuelga', y: yb }); marcas(R, '#0f0'); skiSK(put, t, 5, 418, SKI0); }
        else if (tipo === 'casco') { camSet(cEnc(0, 380, 2.6, -110, 40)); suelo(); [0, 2, 3, 4].forEach((i, j) => ciaSK(put, t, 'brann', -300 + j * 200, 380, { anim: 'sinCasco', i })); }
        else if (tipo === 'pim') { camSet(cEnc(0, 300, 3.4, -50, 40)); suelo(); skiSK(put, t, -160, 300, SKI0); marcas(ciaSK(put, t, 'pim', -150, 299, { anim: 'abraza', i: 0 }), '#0f0');
          skiSK(put, t, 40, 300, SKI0); marcas(ciaSK(put, t, 'pim', 90, 299, { anim: 'agarra', i: 1, y: 60 }), '#ff0'); marcas(ciaSK(put, t, 'pim', 200, 300, { anim: 'toca', i: 2 }), '#0ff'); }
        else if (tipo === 'ogro') { camSet(cEnc(0, 420, 2.4, -120, 40)); suelo(); const A = ciaSK(put, t, 'ogro', -180, 420, { anim: 'alzado', i: 0 }); marcas(A, '#0f0'); if (A && A.an.alzado) skiSK(put, t, A.an.alzado[0], 419, { y: A.an.alzado[1] - 70 });
          const B = ciaSK(put, t, 'ogro', 180, 420, { anim: 'aprieta', i: 0 }); marcas(B, '#ff0'); }
        else if (tipo === 'ogro2') { camSet(cEnc(0, 500, 2, -110, 40)); suelo(); ciaSK(put, t, 'ogro', -230, 500, { anim: 'olla', i: 2 }); ciaSK(put, t, 'ogro', 0, 500, { anim: 'ciegas', olla: 1 }); ciaSK(put, t, 'ogro', 230, 500, { anim: 'zumban', olla: 1, dir: -1 }); }
        else if (tipo === 'ojos') { camSet(cEnc(0, 600, 1.6, -60, 40)); fill('#050305'); ciaOjosSK(put, t, -220, 600, { u: .3, ancho: 300, n: 18 }); ciaOjosSK(put, t, 220, 600, { u: 1, ancho: 300, n: 18, mira: -1, sem: 3 }); flush(); return; }
        else if (tipo === 'monton') { camSet(cEnc(0, 400, 2.6, -60, 40)); suelo(); marca(ciaMontonSK(put, t, -130, 400, { u: .5 }).cima); marca(ciaMontonSK(put, t, 130, 400, { u: 1, n: 6 }).cima); }
        else if (tipo === 'fila') { camSet(cEnc(0, 1400, 1.05, -60, 40)); suelo(); const cl = filaClacsSK(); [SKRUE.empuja + .2, cl[2] + .05, cl[5] + .4].forEach((tt, j) => ciaFilaSK(put, tt, -760 + j * 560, 1400, {})); }
        else if (tipo === 'relleno') { camSet(cEnc(0, 900, 1.2, -60, 40)); suelo(); const L = []; for (let j = 0; j < 40; j++) L.push({ x: -600 + (j % 10) * 130 + (Math.floor(j / 10) % 2) * 60, z: 800 + Math.floor(j / 10) * 120, sem: j, anim: ['celebra', 'persigue', 'remanga', 'reposo'][j % 4], dir: j % 3 ? 1 : -1 }); ciaRellenoSK(put, t, L); }
        else if (tipo === 'trasgos') { camSet(cEnc(0, 400, 2.4, -60, 40)); suelo(); ciaSK(put, t, 'trasgo1', -280, 400, { anim: 'mazazo', i: 2 }); ciaCanonSK(put, t, -40, 410, { lona: .5 }); ciaSK(put, t, 'trasgo2', -110, 400, { anim: 'destapa', i: 2 });
          ciaSK(put, t, 'trasgo3', 60, 400, { anim: 'apunta' }); marcas(ciaSK(put, t, 'trasgo', 150, 400, { sem: 2, anim: 'mecha' }), '#ff0'); ciaSK(put, t, 'trasgo', 260, 400, { sem: 4, anim: 'cuerno', dir: -1 }); }
        else if (tipo === 'enTarros') { camSet(cEnc(0, 420, 2.4, -60, 40)); suelo(); ciaTarroSK(put, t, -200, 420, { dentro: ['trasgo1', { id: 'trasgo', sem: 1 }, 'trasgo2', { id: 'trasgo', sem: 3 }] });
          ciaTarroSK(put, t, 0, 420, { dentro: [{ id: 'trasgo', sem: 4 }, 'trasgo3', { id: 'trasgo', sem: 5 }, { id: 'trasgo', sem: 0 }], etiqueta: 'hvitmark' }); [0, 1, 2].forEach(i => ciaSK(put, t, 'trasgo', 150 + i * 70, 400, { sem: i, anim: 'aparta', i })); }
        if (parte === 'util' && tipo === 'tarros2') { camSet(cEnc(0, 400, 2.4, -60, 40)); suelo(); ciaTarroSK(put, t, -180, 400, { dentro: ['trasgo1', 'trasgo2', 'trasgo3', { id: 'pim' }] }); ciaTarroSK(put, t, 0, 400, { escoria: .5 }); ciaTarroSK(put, t, 180, 400, { escoria: 1, tapa: 'abierta' }); }
        if (parte === 'util') {
          if (tipo === 'tarros') { camSet(cEnc(0, 400, 2.4, -60, 40)); suelo(); ['compania', 'hvitmark', 'media', 'ninguna'].forEach((e, j) => ciaTarroSK(put, t, -300 + j * 150, 400, { etiqueta: e })); const R = ciaTarroSK(put, t, 300, 400, { tapa: 'abierta' }); marca(R.boca); marca(R.tapa, '#ff0'); }
          else if (tipo === 'caravana') { camSet(cEnc(0, 900, 1.1, -60, 40)); suelo(); const C = ciaCaravanaSK(put, t, 520, 900, { escoria: [1, .75, .5, .25, 0, 1], dentros: [null, ['trasgo1', 'trasgo2', 'trasgo3', { id: 'trasgo', sem: 2 }]] }); marca(C.enganche); C.tarros.forEach(R => { marca(R.enganche[0], '#ff0'); marca(R.enganche[1], '#0ff'); }); }
          else if (tipo === 'dos') { camSet(cEnc(0, 420, 2.2, -120, 40)); suelo(); const R = ciaDosTarrosSK(put, t, 0, 420, {}); marca(R.junta); marca(R.cabeza, '#ff0'); skiSK(put, t, -180, 420, SKI0); }
          else if (tipo === 'canon') { camSet(cEnc(0, 300, 3, -30, 40)); suelo(); [1, .5, 0].forEach((l, j) => { const R = ciaCanonSK(put, t, -220 + j * 150, 300, { lona: l }); marca(R.boca); marca(R.mecha, '#ff0'); }); ciaCanonSK(put, t, 230, 300, { alza: .3 }); }
          else if (tipo === 'canon2') { camSet(cEnc(0, 400, 2.2, -30, 40)); suelo(); [.03, .2, 1.2].forEach((d, j) => ciaCanonSK(put, t, -300 + j * 230, 400 + j, { fuego: t - d })); }
          else if (tipo === 'util') { camSet(cEnc(0, 300, 2.4, -60, 40)); suelo(); caja(-420, 92, 420, 100, 302, '#6d5440', 303); [['bolsa', {}], ['bolsa', { n: 2 }], ['cuaderno', {}], ['cuaderno', { abierto: 1 }], ['cuerno', {}], ['mazo', {}], ['tapa', {}], ['casco', {}], ['mecha', {}],
              ['lona', {}], ['escoria', {}], ['numero', { n: 1 }], ['numero', { n: 2 }], ['numero', { n: 3 }], ['numero', { n: 4 }], ['numero', { n: 5 }], ['numero', { n: 6 }]].forEach(([q, oo], j) => ciaUtilSK(put, t, q, j < 9 ? -360 + j * 90 : -330 + (j - 9) * (j < 11 ? 150 : 60) + (j >= 11 ? 120 : 0), j < 9 ? 0 : 100, 300, oo)); }
          else if (tipo === 'mundo') { camSet(cEnc(0, 300, 3, -90, 40)); suelo(); const R = ciaSK(put, t, 'brann', -150, 300, { anim: 'lee' }); if (R.an.cuaderno) ciaInsertoMundoSK(put, t, 'pagina', R.an.cuaderno[0], R.an.cuaderno[1], 299, { ancho: 30, rot: -.1 });
            ciaInsertoMundoSK(put, t, 'recibo', 60, 80, 300, { ancho: 40, firma: 1 }); ciaInsertoMundoSK(put, t, 'etiqueta', 200, 80, 300, { ancho: 40 }); }
        }
        flush(); };
      ESC.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.imageSmoothingEnabled = false; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESC, cols, tw, th, parte });
    guarda(parte === 'util' ? 'hoja_utileria7.png' : parte === 'papeles' ? 'hoja_papeles7.png' : `hoja_${parte}.png`, url);
  }
  if (process.env.IDENT) console.log('IDENTIDAD (píxeles distintos / con tinta, cap. 1 frente a cap. 7):', JSON.stringify(await p.evaluate(() => { const r = {};
    for (const [a, c] of [['brann', 'ciaBrann'], ['pim', 'ciaPim'], ['ogro', 'ciaOgro'], ['trasgo1', 'ciaT1'], ['trasgo2', 'ciaT2'], ['trasgo3', 'ciaT3']]) for (const anim of Object.keys(REP_ANIM_SK[a])) for (let i = 0; i < REP_ANIM_SK[a][anim].length; i++) {
      const A = elencoCanvas(a, { anim, i }), B = ciaLienzoSK(c, { anim, i, ...(c === 'ciaBrann' ? { casco: 0 } : {}) }, '0|0'), EA = ELENCO[a], EB = ELENCO[c], W2 = 200, H2 = 200, cv = n => { const k = document.createElement('canvas'); k.width = W2; k.height = H2; return k; };
      const ka = cv(), kb = cv(); ka.getContext('2d').drawImage(A, 100 - EA.foot, 180 - EA.suelo); kb.getContext('2d').drawImage(B, 100 - B.foot, 180 - EB.suelo);
      const da = ka.getContext('2d').getImageData(0, 0, W2, H2).data, db = kb.getContext('2d').getImageData(0, 0, W2, H2).data; let d = 0, n = 0;
      for (let j = 0; j < da.length; j += 4) { if (da[j + 3] || db[j + 3]) n++; if (Math.abs(da[j] - db[j]) + Math.abs(da[j + 1] - db[j + 1]) + Math.abs(da[j + 2] - db[j + 2]) + Math.abs(da[j + 3] - db[j + 3]) > 8) d++; }
      r[`${a}.${anim}.${i}`] = d + '/' + n; }
    return r; })));
  if (process.env.COSTE) { const r = await p.evaluate(() => { const med = (fn, n = 40) => { fn(0); const t0 = performance.now(); for (let i = 0; i < n; i++) fn(1 + i * .05); return +((performance.now() - t0) / n).toFixed(2); };
      const cam = () => { camSet(cEnc(0, 900, 1.2, -60, 40)); fill('#1a0e0c'); }, L40 = []; for (let j = 0; j < 40; j++) L40.push({ x: -600 + (j % 10) * 130, z: 800 + Math.floor(j / 10) * 120, sem: j, anim: ['celebra', 'persigue', 'remanga', 'reposo'][j % 4] });
      const tl = performance.now(); for (const id of Object.keys(ELENCO).filter(k => /^cia/.test(k))) for (const anim of Object.keys(REP_ANIM_SK[id] || {})) for (let i = 0; i < REP_ANIM_SK[id][anim].length; i++) elencoCanvas(id, { anim, i }); const yaHorneado = +(performance.now() - tl).toFixed(1);
      return { vacio: med(t => { cam(); flush(); }), compania: med(t => { cam(); ciaSK(put, t, 'brann', -300, 900, { anim: 'habla' }); ciaSK(put, t, 'pim', -150, 900, { anim: 'rie' }); ciaSK(put, t, 'ogro', 200, 900, { anim: 'ciegas' }); [1, 2, 3].forEach(n => ciaSK(put, t, 'trasgo' + n, n * 70, 900, { anim: 'celebra' })); flush(); }),
        relleno40: med(t => { cam(); ciaRellenoSK(put, t, L40); flush(); }), ojos24: med(t => { cam(); ciaOjosSK(put, t, 0, 900, {}); flush(); }), fila: med(t => { cam(); ciaFilaSK(put, SKRUE.domino + t * .02, -300, 900, {}); flush(); }),
        caravana6: med(t => { cam(); ciaCaravanaSK(put, t, 500, 900, { dist: t * 100, escoria: 1 }); flush(); }), tarros4x4: med(t => { cam(); for (let j = 0; j < 4; j++) ciaTarroSK(put, t, -300 + j * 150, 900, { dentro: ['trasgo1', 'trasgo2', 'trasgo3', 'pim'] }); flush(); }),
        canon: med(t => { cam(); ciaCanonSK(put, t, 0, 900, { fuego: 1 }); flush(); }), pagina: med(t => { ciaInsertoSK(t, 'pagina', {}); }), anotacion: med(t => { ciaInsertoSK(t, 'anotacion', { escribe: (t * .3) % 1 }); }),
        recibo: med(t => { ciaInsertoSK(t, 'recibo', { firma: (t * .3) % 1 }); }), segundoHorneadoMs: yaHorneado }; });
    console.log('COSTE (ms por cuadro):', JSON.stringify(r)); }
  if (errs.length) { console.log('ERRORES:'); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e)); } else console.log('sin errores');
  } finally { await b.close(); }
})();
