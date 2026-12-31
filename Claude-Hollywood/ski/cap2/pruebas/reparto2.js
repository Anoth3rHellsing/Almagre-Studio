/* SKI · capítulo 2 · hoja de diseño del reparto de la aldea (agente K, src/11_reparto2.js).
   uso: SK_TAG=k node pruebas/reparto2.js [partes]      partes: fichas, mundo, bocadillos (por defecto, todas)
        FILTRO=pliego,mayor …  solo esos ids en las fichas · ESC=3 la escala de las fichas
   Salida en pruebas/out/:
     reparto2_<id>.png   cada personaje en cada animación, cuadro a cuadro; cada fila dos veces: sobre claro y sobre oscuro
     reparto2_mundo.png  en el mundo (con SKI al lado para la escala): de día y de noche, Pliego en brazos, la utilería, los pedidos del capítulo 1
     reparto2_bocadillos.png  los bocadillos (pergamino, ganchillo, corteza, seta) con su retrato
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'fichas,mundo,bocadillos').split(','), esc = +(process.env.ESC || 3);
  const filtro = (process.env.FILTRO || '').split(',').filter(Boolean);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap2${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };

  /* ---------- 1 · las fichas: cada id, cada animación, cada cuadro, sobre claro y sobre oscuro ---------- */
  if (partes.includes('fichas')) {
    const ids = ['pliego', 'mayor', 'niscalo', 'aldeano1', 'aldeano2', 'aldeano3', 'aldeano4', 'amanita1', 'amanita2', 'cocinero', 'hongo', 'brusca', 'trasgo1', 'brann', 'ogro', 'escarchero']
      .filter(id => !filtro.length || filtro.includes(id));
    /* las amanitas, una hoja por estado del arma (lanza, rota, ninguna) */
    const hojas = ids.flatMap(id => /^amanita/.test(id) ? ['lanza', 'rota', 'ninguna'].map(arma => [id, arma]) : [[id, null]]);
    for (const [id, arma] of hojas) {
      const url = await p.evaluate(({ id, esc, arma }) => {
        const A = REP_ANIM_SK[id], solo = { brusca: ['come'], trasgo1: ['correr'], brann: ['correr'], ogro: ['correr'], escarchero: ['embestida', 'retrocede', 'derrapa', 'puñetazo'] }[id];
        const anims = Object.keys(A).filter(a => !solo || solo.includes(a)), C = {};
        /* la caja común de todos los cuadros (para recortar el margen vacío) */
        let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
        for (const a of anims) { C[a] = A[a].map((_, i) => elencoCanvas(id, arma ? { anim: a, i, arma } : { anim: a, i })); for (const c of C[a]) { const G = c.grid; for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (G[y][x] !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } } }
        x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); const cw = (x1 - x0 + 3) * esc, ch = (y1 - y0 + 3) * esc, maxN = Math.max(...anims.map(a => C[a].length)), lab = 110, gap = 16;
        const S = document.createElement('canvas'); S.width = lab + 2 * maxN * cw + gap; S.height = 30 + anims.length * (ch + 18); const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
        g.fillStyle = '#2a2a30'; g.fillRect(0, 0, S.width, S.height); g.fillStyle = '#fff'; g.font = 'bold 16px monospace'; g.fillText(id + ' · ' + (ELENCO[id].nombre || '') + (arma ? ' · arma: ' + arma : ''), 8, 20);
        anims.forEach((a, r) => { const y = 30 + r * (ch + 18); g.fillStyle = '#ddd'; g.font = '13px monospace'; g.fillText(a, 6, y + 16); g.fillText((REP_ANIM_T_SK[id][a] || 0) + ' s', 6, y + 32);
          if ((REP_UNA_SK[id] || []).includes(a)) g.fillText('(una vez)', 6, y + 48);
          C[a].forEach((c, i) => { for (const [k, fondo] of [[0, '#e9e3d6'], [1, '#161a28']]) { const x = lab + k * (maxN * cw + gap) + i * cw; g.fillStyle = fondo; g.fillRect(x, y, cw - 2, ch);
            /* la línea del suelo y el ancla */ g.fillStyle = k ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.1)'; const sy = y + (ELENCO[id].suelo - y0 + 1) * esc; g.fillRect(x, sy, cw - 2, 1);
            g.drawImage(c, x0, y0, x1 - x0 + 3, y1 - y0 + 3, x, y, cw - 2, ch); g.fillStyle = k ? '#889' : '#887'; g.font = '10px monospace'; g.fillText(i, x + 3, y + 11); } }); });
        return S.toDataURL('image/png'); }, { id, esc, arma });
      guarda(arma ? `reparto2_${id}_${arma}.png` : `reparto2_${id}.png`, url);
    }
  }

  /* ---------- 2 · en el mundo ---------- */
  if (partes.includes('mundo')) {
    const ESCENAS = [
      ['todos de día, con SKI (escala)', 'linea', { noche: 0 }, 2],
      ['todos de noche (antorchas, luz de luna)', 'linea', { noche: 1 }, 2.3],
      ['Pliego en brazos, corriendo (t=0.0)', 'brazos', {}, 0], ['Pliego en brazos (t=0.25)', 'brazos', {}, .25], ['Pliego en brazos (t=0.5)', 'brazos', {}, .5],
      ['la utilería: contratos, té, guirnalda, bufanda', 'util', {}, 1.2],
      ['bufanda y guirnalda puestas (SKI corre)', 'puestas', {}, .4],
      ['cucharón bumerán + espada en vuelo (ida)', 'vuelo', {}, .45], ['cucharón bumerán (vuelta)', 'vuelo', {}, 1.05],
      ['red de micelio: vuela / enreda / cortada', 'red', {}, .5], ['red cortada (cayendo)', 'red', {}, 1.6],
      ['cinta métrica: el níscalo mide a SKI', 'cinta', {}, 1],
      ['Pliego encadenado, escribe, firma, sella, ofrece', 'pliego', {}, 0], ['Pliego: lengua, golpe, asustado, rota, andar', 'pliego2', {}, 0],
      ['Brusca se come el contrato', 'brusca', {}, 0],
      ['pedidos del cap. 1: correr (trasgos, ogro, Brann)', 'cap1', {}, .3], ['Escarchero: embestida, retrocede, derrapa, puñetazo', 'escar', {}, 0],
      ['el Hongo: aparta, desvía, barre, da la bufanda', 'hongo', {}, 0],
      ['antorchas de luciérnagas, de noche y de cerca', 'antorchas', {}, 1], ['la aldea: saluda, mide, ofrece, lanza la red, aplaude', 'aldea', {}, .3],
    ];
    const cols = 3, tw = 640, th = 360;
    const url = await p.evaluate(({ ESCENAS, cols, tw, th }) => {
      const rows = Math.ceil(ESCENAS.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const suelo = (noche, z0 = 300, z1 = 3000) => { fill(noche ? '#151a2c' : '#cfd8d4'); put(z1 + 1, () => { const a = toPx(PJ(-3000, 0, z1)), b = toPx(PJ(3000, 0, z1)), c = toPx(PJ(3000, 0, z0)), d = toPx(PJ(-3000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = noche ? '#232a40' : '#9cae8e'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      const luna = n => n ? { luz: .62, borde: { col: [170, 190, 255], a: .5, lado: 'arribaIzq' } } : {};
      const scene = (tipo, o) => t => {
        const n = o.noche || 0; POS = {};
        if (tipo === 'linea') { camSet(cEnc(0, 1000, 1.51, -70, 40)); suelo(n); const L = luna(n);
          skiSK(put, t, -560, 1000, { ...L, dir: 1 });
          seresSK(put, t, 'pliego', -470, 1000, { anim: 'hablar', ...L }); seresSK(put, t, 'mayor', -370, 1000, { anim: 'servir', ...L });
          seresSK(put, t, 'niscalo', -270, 1000, { anim: n ? 'reposo' : 'saluda', antorcha: !!n, ...L }); seresSK(put, t, 'aldeano1', -205, 1000, { anim: 'reposo', antorcha: !!n, ...L });
          seresSK(put, t, 'aldeano2', -140, 1000, { anim: 'aplaude', ...L }); seresSK(put, t, 'aldeano3', -70, 1000, { anim: 'reposo', ...L }); seresSK(put, t, 'aldeano4', 0, 1000, { anim: 'ofrece', antorcha: !!n, ...L });
          seresSK(put, t, 'amanita1', 90, 1000, { anim: 'reposo', dir: -1, ...L }); seresSK(put, t, 'amanita2', 190, 1000, { anim: 'corta', dir: -1, ...L });
          seresSK(put, t, 'cocinero', 290, 1000, { anim: 'remueve', dir: -1, ...L }); seresSK(put, t, 'hongo', 470, 1000, { anim: 'teje', dir: -1, ...L }); }
        else if (tipo === 'brazos') { camSet(cEnc(0, 700, 2.23, -60, 40)); suelo(0); llevaPliegoSK(put, t, -60, 700, { anim: 'correr' }); llevaPliegoSK(put, t, 160, 720, { anim: 'correr', dir: -1, pliego: { anim: 'hablar' } }); }
        else if (tipo === 'util') { camSet(cEnc(0, 600, 2.52, -30, 40)); suelo(0);
          ['pila', 'rollo', 'hoja', 'firmado', 'original', 'nuevo'].forEach((tp, i) => contratoSK(put, t, -230 + i * 50, 0, 600, { tipo: tp }));
          contratoSK(put, t, 100, 0, 600, { tipo: 'hoja', arruga: .7 }); contratoSK(put, t, 150, 30, 600, { tipo: 'hoja', giro: 1.2 });
          tazasTeSK(put, t, -120, 0, 640, {}); guirnaldaSK(put, t, 60, 0, 640, { modo: 'suelta' }); bufandaSK(put, t, 160, 0, 640, { modo: 'doblada' }); bufandaSK(put, t, 230, 90, 640, { modo: 'colgada' });
          seresSK(put, t, 'mayor', -200, 680, { anim: 'contrato', contrato: 1 }); }
        else if (tipo === 'puestas') { camSet(cEnc(0, 600, 2.7, -60, 40)); suelo(0);
          skiSK(put, t, -120, 600, { anim: 'correr' }); bufandaSK(put, t, -120, 0, 600, { modo: 'puesta', anim: 'correr' });
          skiSK(put, t, 40, 600, { anim: 'reposo' }); guirnaldaSK(put, t, 40, 0, 600, { modo: 'puesta', anim: 'reposo' });
          skiSK(put, t, 180, 600, { anim: 'reposo', dir: -1 }); bufandaSK(put, t, 180, 0, 600, { modo: 'puesta', anim: 'reposo', dir: -1 }); }
        else if (tipo === 'vuelo') { camSet(cEnc(0, 800, 1.98, -60, 40)); suelo(0);
          seresSK(put, t, 'cocinero', -300, 800, { anim: t < .1 ? 'lanza' : t > 1.3 ? 'recoge' : 'reposo', t0: 0, cucharon: t < .1 || t > 1.3 });
          cucharonVueloSK(put, t, .1, [-280, 60, 800], [250, 60, 800], { dur: 1.2 }); skiSK(put, t, 250, 800, { anim: 'reposo', dir: -1 });
          espadaVuelaSK(put, t, 0, 160, 800, {});
          lanzaVuelaSK(put, t, -90, 110, 800, { parte: 'entera' }); lanzaVuelaSK(put, t, 60, 200, 800, { parte: 'punta', giro: t * 14 }); lanzaVuelaSK(put, t, 120, 90, 800, { parte: 'asta', giro: -t * 8 }); }
        else if (tipo === 'red') { camSet(cEnc(0, 800, 1.98, -60, 40)); suelo(1);
          skiSK(put, t, -250, 800, {}); redMicelioSK(put, t, -250, 60, 790, { modo: 'vuela', t0: 0, desde: [-600, 120, 800] });
          skiSK(put, t, 0, 800, {}); redMicelioSK(put, t, 0, 0, 790, { modo: 'enreda' });
          skiSK(put, t, 250, 800, {}); redMicelioSK(put, t, 250, 60, 790, { modo: 'cortada', t0: .8 }); }
        else if (tipo === 'cinta') { camSet(cEnc(0, 600, 2.88, -60, 40)); suelo(0); skiSK(put, t, 60, 600, { dir: -1 });
          const R = seresSK(put, t, 'niscalo', -60, 600, { anim: 'mide' }); if (R && R.cinta) cintaMedirSK(put, t, R.cinta, [40, 150, 600], {}); }
        else if (tipo === 'pliego') { camSet(cEnc(0, 500, 3.42, -30, 40)); suelo(0);
          [['encadenado', { cadena: true }], ['escribir', {}], ['firmar', {}], ['sellar', {}], ['ofrecer', {}]].forEach(([a, x], i) => seresSK(put, t + 9, 'pliego', -220 + i * 110, 500, { anim: a, t0: 0, ...x })); }
        else if (tipo === 'pliego2') { camSet(cEnc(0, 500, 3.42, -30, 40)); suelo(0);
          [['lengua', 9], ['golpe', .15], ['asustado', .35], ['rota', 9], ['andar', .2]].forEach(([a, tt], i) => seresSK(put, tt, 'pliego', -220 + i * 110, 500, { anim: a, t0: 0 })); }
        else if (tipo === 'brusca') { camSet(cEnc(0, 500, 3.42, -40, 40)); suelo(0); [0, 3, 6, 8, 10].forEach((i, k) => monstruoSK(put, 0, 'brusca', -240 + k * 120, 500, { anim: 'come', i })); }
        else if (tipo === 'cap1') { camSet(cEnc(0, 900, 1.8, -80, 40)); suelo(0); monstruoSK(put, t, 'trasgo1', -330, 900, { anim: 'correr' }); monstruoSK(put, t, 'trasgo3', -230, 900, { anim: 'correr' });
          monstruoSK(put, t, 'ogro', -50, 900, { anim: 'correr' }); monstruoSK(put, t, 'brann', 230, 900, { anim: 'correr' }); }
        else if (tipo === 'escar') { camSet(cEnc(0, 700, 2.23, -50, 40)); suelo(0); [['embestida', 2], ['retrocede', 1], ['derrapa', 2], ['puñetazo', 2]].forEach(([a, i], k) => monstruoSK(put, 0, 'escarchero', -270 + k * 180, 700, { anim: a, i })); }
        else if (tipo === 'antorchas') { camSet(cEnc(0, 500, 3.4, -30, 40)); suelo(1); const L = luna(1); ['niscalo', 'aldeano1', 'aldeano4'].forEach((id, k) => seresSK(put, t, id, -150 + k * 150, 500, { anim: k === 1 ? 'correr' : 'reposo', antorcha: true, ...L })); }
        else if (tipo === 'aldea') { camSet(cEnc(0, 500, 3.4, -30, 40)); suelo(0); [['niscalo', 'saluda', 9], ['aldeano1', 'mide', 0], ['aldeano2', 'ofrece', 0], ['aldeano3', 'lanza', .2], ['aldeano4', 'aplaude', 0]].forEach(([id, a, t0], k) => seresSK(put, t + t0, id, -220 + k * 110, 500, { anim: a, t0: 0 })); }
        else if (tipo === 'hongo') { camSet(cEnc(0, 700, 2.23, -60, 40)); suelo(0); [['aparta', 2], ['desvia', 2], ['barre', 2], ['da', 3]].forEach(([a, i], k) => seresSK(put, 0, 'hongo', -330 + k * 220, 700 + k, { anim: a, i })); }
        flush(); };
      ESCENAS.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESCENAS, cols, tw, th });
    guarda('reparto2_mundo.png', url);
  }

  /* ---------- 3 · los bocadillos, con su retrato ---------- */
  if (partes.includes('bocadillos')) {
    const LINEAS = [['pliego', 'Firme aquí, aquí y aquí. Con tinta, no con babas, gracias.', 'pedante'], ['mayor', '¡Qué alegría, un invitado! ¿Una galletita, cielo?', 'abuela'],
      ['hongo', 'Toma. Abriga. Y no vuelvas por aquí.', 'viejo'], ['niscalo', '¡Bienvenido a la aldea! Por aquí, por aquí, que se enfría el té.', 'normal'],
      ['aldea', '¡Bienvenido! ¡Bienvenido! ¡Bienvenido!', 'coro'], ['amanita1', 'Alto. Nadie sale después de la cena.', 'grito'], ['cocinero', 'El cucharón siempre vuelve. Siempre.', 'normal']];
    const url = await p.evaluate(({ LINEAS }) => {
      const S = document.createElement('canvas'), cw = 640, chh = 360, cols = 2; S.width = cols * cw; S.height = Math.ceil(LINEAS.length / cols) * (chh + 4); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height);
      LINEAS.forEach(([who, txt, mood], i) => { const D = [{ who, t: .2, txt, mood: MOODS[mood] ? mood : 'normal' }]; bocPrep(D);
        window.__prueba = t => { camSet(cEnc(0, 1000, 1.51, -70, 40)); fill(i % 2 ? '#1b2033' : '#cfd8d4'); bocDraw(D, t, { anchor: () => 0 }); };
        window.__seek(D[0].t + D[0].tw + .3, 2); g.drawImage(document.getElementById('cv'), (i % cols) * cw, Math.floor(i / cols) * (chh + 4), cw, chh); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { LINEAS });
    guarda('reparto2_bocadillos.png', url);
  }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  await b.close();
})();
