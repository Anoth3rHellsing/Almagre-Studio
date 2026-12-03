/* SKI · capítulo 3 · hoja de diseño del reparto del desierto (agente K1, ../src/12_reparto3.js).
   uso: SK_TAG=k1 node pruebas/reparto3.js [partes]      partes: hoja, fichas, mundo, bocadillos (por defecto: hoja, mundo, bocadillos)
        FILTRO=tenazas,patrona …  solo esos ids · ESC=3 la escala de las fichas
   Salida en pruebas/out/:
     hoja_reparto3.png         TODOS: cada personaje en cada animación, cuadro a cuadro (sobre arena), con su retrato de bocadillo
     reparto3_<id>.png         (parte «fichas») cada personaje en grande, sobre claro y sobre oscuro
     reparto3_mundo.png        en el mundo, con SKI al lado para la escala: mediodía, noche, de lejos, la utilería, las bolas, los puntos de enganche
     reparto3_bocadillos.png   los bocadillos (etiqueta de precio, albarán, pellejo) con su retrato
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'hoja,mundo,bocadillos').split(','), esc = +(process.env.ESC || 3);
  const filtro = (process.env.FILTRO || '').split(',').filter(Boolean);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 480000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const IDS = ['tenazas', 'patrona', 'escarabajo1', 'escarabajo2', 'escarabajo3', 'escarabajo4', 'aguijon', 'lagarto1', 'lagarto2', 'lagarto3', 'lagarto4', 'camaleon', 'tortuga']
    .filter(id => !filtro.length || filtro.includes(id));
  /* las variantes que cambian el dibujo (una fila por cada una) */
  const VAR = { tenazas: [['saca', { espada: 'partecielos' }], ['saca', { espada: 'lamento' }], ['saca', { espada: 'sinnombre' }], ['saca', { espada: 'ganga' }], ['muestra', { espada: 'ganga', faltan: 'partecielos,lamento,sinnombre' }], ['da', { lleva: 'papelito' }], ['da', { lleva: 'ganga' }]],
    aguijon: [['cuenta', { n: 2 }]], camaleon: [['reposo', { color: 0 }], ['reposo', { color: 3 }], ['reposo', { color: 5 }]] };
  const filas = id => { const A = window.REP_ANIM_SK[id] || {}, L = Object.keys(A).map(a => [a, {}]); for (const v of (window.__VAR[id] || [])) L.push(v); return L; };
  await p.evaluate(V => { window.__VAR = V; window.REP_ANIM_SK = REP_ANIM_SK; }, VAR);

  /* ---------- 0 · la hoja de todos (sobre arena, escala 2) ---------- */
  if (partes.includes('hoja') || partes.includes('fichas')) {
    const hojaDe = async (ids, escala, oscuro, nombre) => {
      const url = await p.evaluate(({ ids, escala, oscuro }) => {
        const bloques = [];
        for (const id of ids) { if (!ELENCO[id]) continue; const A = REP_ANIM_SK[id], rows = Object.keys(A).map(a => [a, {}]).concat(window.__VAR[id] || []), C = [];
          let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
          for (const [a, ex] of rows) { const L = A[a].map((_, i) => elencoCanvas(id, { anim: a, i, ...ex })); C.push([a, ex, L]); for (const c of L) { const G = c.grid; for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (G[y][x] !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } } }
          bloques.push({ id, C, x0: Math.max(0, x0 - 1), y0: Math.max(0, y0 - 1), x1, y1 }); }
        const lab = 150, gap = 6, anchoMax = Math.max(...bloques.map(B => Math.max(...B.C.map(r => r[2].length)) * ((B.x1 - B.x0 + 3) * escala + gap)));
        const alto = bloques.reduce((s, B) => s + 34 + B.C.length * ((B.y1 - B.y0 + 3) * escala + gap), 0);
        const S = document.createElement('canvas'); S.width = Math.min(16000, lab + anchoMax + 120); S.height = Math.min(16000, alto + 10); const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
        g.fillStyle = '#26262c'; g.fillRect(0, 0, S.width, S.height); let Y = 4;
        for (const B of bloques) { const cw = (B.x1 - B.x0 + 3) * escala, ch = (B.y1 - B.y0 + 3) * escala, E = ELENCO[B.id];
          g.fillStyle = '#fff'; g.font = 'bold 18px monospace'; g.fillText(B.id + ' · ' + (E.nombre || ''), 8, Y + 20);
          /* el retrato del bocadillo, arriba a la derecha del título */
          try { const f = elencoFace(B.id, {}); g.fillStyle = '#4a4a52'; g.fillRect(S.width - 110, Y + 2, 100, 30 + 0); g.drawImage(f, S.width - 108, Y + 4, Math.min(96, f.width * 2), Math.min(26 * 3, f.height * 2)); } catch (e) { }
          Y += 30;
          for (const [a, ex, L] of B.C) { g.fillStyle = '#ddd'; g.font = '13px monospace'; g.fillText(a, 6, Y + 16); const xs = Object.entries(ex).map(([k, v]) => k + ':' + v).join(' '); if (xs) { g.font = '10px monospace'; g.fillText(xs.slice(0, 22), 6, Y + 30); g.fillText(xs.slice(22, 44), 6, Y + 42); }
            g.font = '11px monospace'; g.fillText((REP_ANIM_T_SK[B.id][a] || 0) + ' s' + ((REP_UNA_SK[B.id] || []).includes(a) ? ' · una' : ''), 6, Y + 56);
            L.forEach((c, i) => { const x = lab + i * (cw + gap); g.fillStyle = oscuro ? '#161a28' : '#e8c48c'; g.fillRect(x, Y, cw, ch);
              g.fillStyle = oscuro ? 'rgba(255,255,255,.12)' : 'rgba(120,60,20,.25)'; g.fillRect(x, Y + (E.suelo - B.y0 + 1) * escala, cw, escala);
              g.drawImage(c, B.x0, B.y0, B.x1 - B.x0 + 3, B.y1 - B.y0 + 3, x, Y, cw, ch); g.fillStyle = '#7a5a3a'; g.font = '10px monospace'; g.fillText(i, x + 3, Y + 11); });
            Y += ch + gap; }
          Y += 4; }
        return S.toDataURL('image/png'); }, { ids, escala, oscuro });
      guarda(nombre, url); };
    if (partes.includes('hoja')) await hojaDe(IDS, 2, false, 'hoja_reparto3.png');
    if (partes.includes('fichas')) for (const id of IDS) { await hojaDe([id], esc, false, `reparto3_${id}.png`); }
  }

  /* ---------- zoom: ZOOM='id:anim:i:{"opcion":1};…' → reparto3_zoom.png (cuadros sueltos en grande, para mirar el píxel) ---------- */
  if (partes.includes('zoom')) {
    const Z = (process.env.ZOOM || '').split(';').filter(Boolean).map(s => { const [id, anim, i, ...r] = s.split(':'); return [id, anim, +i || 0, r.length ? JSON.parse(r.join(':')) : {}]; });
    const url = await p.evaluate(({ Z, e }) => { const C = Z.map(([id, anim, i, ex]) => elencoCanvas(id, { anim, i, ...ex })), w = Math.max(...C.map(c => c.width)), h = Math.max(...C.map(c => c.height));
      const S = document.createElement('canvas'); S.width = C.length * w * e; S.height = h * e; const g = S.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#e8c48c'; g.fillRect(0, 0, S.width, S.height);
      C.forEach((c, k) => { g.fillStyle = k % 2 ? '#d9b27a' : '#e8c48c'; g.fillRect(k * w * e, 0, w * e, h * e); g.drawImage(c, k * w * e, (h - c.height) * e, c.width * e, c.height * e); }); return S.toDataURL('image/png'); }, { Z, e: +(process.env.ESC || 5) });
    guarda('reparto3_zoom.png', url);
  }

  /* ---------- 1 · en el mundo ---------- */
  if (partes.includes('mundo')) {
    const ESCENAS = [
      ['todos a mediodía, con SKI (escala)', 'linea', { hora: 'dia' }, 2], ['todos de noche (hoguera)', 'linea', { hora: 'noche' }, 2.3],
      ['de lejos (k .5): la caravana en la cresta', 'lejos', {}, 1], ['Tenazas en su puesto: saca Partecielos y la enseña', 'tenazas', {}, 0],
      ['Tenazas: rebusca y saca a Ganga; da el papelito', 'tenazas2', {}, 0], ['la Patrona: ábaco, sella, da gotas, empuja', 'patrona', {}, 0],
      ['la caravana rueda (dist = x)', 'caravana', {}, .5], ['desbandada', 'desbandada', {}, .4], ['las bolas: giro, rota, la compra', 'bolas', {}, 0],
      ['Aguijón: toque a SKI, cuenta 1 y 2, asiente, grita', 'aguijon', {}, 0], ['el mercado: lagartos, camaleón, la compra', 'mercado', {}, .6],
      ['la utilería: espadas sueltas, papelito, gotas, ábaco, sello', 'util', {}, 0], ['los puntos de enganche (cruces)', 'puntos', {}, 0]];
    const cols = 3, tw = 640, th = 360;
    const url = await p.evaluate(({ ESCENAS, cols, tw, th }) => {
      const rows = Math.ceil(ESCENAS.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const suelo = (noche, z0 = 300, z1 = 4000) => { fill(noche ? '#141a30' : '#fbe9c8'); put(z1 + 1, () => { const a = toPx(PJ(-4000, 0, z1)), b = toPx(PJ(4000, 0, z1)), c = toPx(PJ(4000, 0, z0)), d = toPx(PJ(-4000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = noche ? '#2a2c44' : '#e2a868'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      const luz = n => n ? { luz: [.55, { col: [255, 140, 60], a: .25, modo: 'screen' }], borde: { col: [255, 170, 90], a: .6, lado: 'der' } } : { borde: { col: [255, 250, 230], a: .35, lado: 'arriba' } };
      const marca = (P, col = '#0f0') => { if (!P) return; put(P[2] - 5, () => { const [fx, fy] = pxFoot(P[0], P[1], P[2]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(fx - 6, fy, 13, 1); ctx.fillRect(fx, fy - 6, 1, 13); ctx.restore(); }); };
      const scene = (tipo, o) => t => {
        const n = o.hora === 'noche' ? 1 : 0; POS = {};
        if (tipo === 'linea') { camSet(cEnc(0, 1000, 1.51, -70, 40)); suelo(n); const L = luz(n);
          skiSK(put, t, -580, 1000, { ...L }); rep3SerSK(put, t, 'tenazas', -470, 1000, { anim: 'hablar', ...L }); rep3SerSK(put, t, 'patrona', -330, 1000, { anim: 'reposo', ...L });
          rep3SerSK(put, t, 'aguijon', -200, 1000, { anim: 'reposo', ...L });
          ['escarabajo1', 'escarabajo2', 'escarabajo3', 'escarabajo4'].forEach((id, i) => rep3SerSK(put, t, id, -70 + i * 45, 1000, { anim: 'reposo', ...L }));
          ['lagarto1', 'lagarto2', 'lagarto3', 'lagarto4'].forEach((id, i) => rep3SerSK(put, t, id, 140 + i * 60, 1000, { anim: 'reposo', dir: -1, ...L }));
          rep3SerSK(put, t, 'camaleon', 400, 1000, { anim: 'regatea', dir: -1, ...L }); rep3SerSK(put, t, 'tortuga', 500, 1000, { anim: 'reposo', dir: -1, ...L }); }
        else if (tipo === 'lejos') { camSet(cEnc(0, 2400, 1, -60, 40)); suelo(0); for (let i = 0; i < 5; i++) rep3CaravanaSK(put, t, 'escarabajo' + (1 + i % 4), -700 + i * 260 + t * 80, 2400, { anim: 'rueda', semilla: i });
          rep3CaravanaSK(put, t, 'patrona', 700 + t * 80, 2400, { anim: 'empuja' }); skiSK(put, t, -900, 2400, { anim: 'andar' }); rep3SerSK(put, t, 'aguijon', -1050, 2400, { anim: 'andar' }); }
        else if (tipo === 'tenazas') { camSet(cEnc(0, 500, 3.2, -40, 40)); suelo(0); rep3SerSK(put, 0, 'tenazas', -230, 500, { anim: 'saca', espada: 'partecielos', i: 2 }); rep3SerSK(put, 0, 'tenazas', 0, 500, { anim: 'saca', espada: 'partecielos', i: 4 });
          rep3SerSK(put, 0, 'tenazas', 230, 500, { anim: 'muestra', espada: 'lamento', faltan: ['partecielos'] }); }
        else if (tipo === 'tenazas2') { camSet(cEnc(0, 500, 3.2, -40, 40)); suelo(0); rep3SerSK(put, 0, 'tenazas', -230, 500, { anim: 'rebusca', i: 5 }); rep3SerSK(put, 0, 'tenazas', 0, 500, { anim: 'saca', espada: 'ganga', i: 6 });
          rep3SerSK(put, 0, 'tenazas', 220, 500, { anim: 'da', i: 2, lleva: 'papelito' }); }
        else if (tipo === 'patrona') { camSet(cEnc(0, 500, 3.2, -40, 40)); suelo(0); [['abaco', 2], ['sella', 2], ['da', 1]].forEach(([a, i], k) => rep3SerSK(put, 0, 'patrona', -250 + k * 170, 500, { anim: a, i }));
          rep3CaravanaSK(put, t, 'patrona', 230, 500, { anim: 'empuja' }); }
        else if (tipo === 'caravana') { camSet(cEnc(0, 900, 1.8, -60, 40)); suelo(0); for (let i = 0; i < 4; i++) rep3CaravanaSK(put, t, 'escarabajo' + (i + 1), -520 + i * 260 + t * 60, 900, { anim: 'rueda', semilla: i }); }
        else if (tipo === 'desbandada') { camSet(cEnc(0, 900, 1.8, -60, 40)); suelo(0); for (let i = 0; i < 4; i++) rep3CaravanaSK(put, t, 'escarabajo' + (i + 1), -420 + i * 260, 900 + (i % 2) * 60, { anim: 'desbandada', dir: i % 2 ? -1 : 1, semilla: i }); }
        else if (tipo === 'bolas') { camSet(cEnc(0, 700, 2.2, -50, 40)); suelo(0); for (let i = 0; i < 3; i++) rep3BolaSK(put, t, -330 + i * 140, 0, 700, { giro: i * .7, semilla: i });
          rep3BolaSK(put, t, 120, 0, 700, { rota: true }); rep3BolaSK(put, t, 300, 0, 700, { compra: true, giro: .4 }); }
        else if (tipo === 'aguijon') { camSet(cEnc(0, 600, 2.7, -40, 40)); suelo(0); skiSK(put, t, -190, 600, { dir: 1 }); rep3SerSK(put, 0, 'aguijon', -60, 600, { anim: 'toque', i: 2, dir: -1 });
          rep3SerSK(put, 0, 'aguijon', 60, 600, { anim: 'cuenta', n: 1, i: 2 }); rep3SerSK(put, 0, 'aguijon', 170, 600, { anim: 'cuenta', n: 2, i: 2 }); rep3SerSK(put, 0, 'aguijon', 280, 600, { anim: 'grita', i: 1, dir: -1 }); }
        else if (tipo === 'mercado') { camSet(cEnc(0, 700, 2.2, -50, 40)); suelo(0); ['lagarto1', 'lagarto2', 'lagarto3'].forEach((id, i) => rep3SerSK(put, t + i, id, -330 + i * 120, 700, { anim: i === 1 ? 'regatea' : 'andar', lleva: i === 2 ? 'cantaro' : undefined }));
          rep3SerSK(put, t, 'camaleon', 50, 700, { anim: 'regatea' }); rep3CaravanaSK(put, t, 'escarabajo2', 200, 720, { anim: 'rueda', compra: true }); rep3SerSK(put, t, 'tortuga', 330, 700, { anim: 'abanico', dir: -1 }); }
        else if (tipo === 'util') { camSet(cEnc(0, 500, 3.2, -30, 40)); suelo(0); ['partecielos', 'lamento', 'sinnombre', 'ganga'].forEach((tp, i) => rep3EspadaSK(put, t, -250 + i * 70, 80, 500, { tipo: tp, ang: -Math.PI / 2 }));
          rep3EspadaSK(put, t, 60, 0, 500, { tipo: 'ganga', clavada: true }); rep3PapelitoSK(put, t, 120, 20, 500, {}); rep3GotasSK(put, t, 180, 0, 500, { n: 3 }); rep3GotasSK(put, t, 240, 0, 500, { n: 40 }); rep3AbacoSK(put, t, 300, 30, 500, {}); }
        else if (tipo === 'puntos') { camSet(cEnc(0, 600, 2.7, -40, 40)); suelo(0); const A = rep3SerSK(put, 0, 'tenazas', -230, 600, { anim: 'da', i: 2, lleva: 'gotas' }); const B = rep3SerSK(put, 0, 'patrona', -40, 600, { anim: 'sella', i: 2 });
          const Cc = rep3SerSK(put, 0, 'aguijon', 140, 600, { anim: 'toque', i: 2 }); const D = rep3SerSK(put, 0, 'lagarto1', 300, 600, { anim: 'regatea' });
          for (const R of [A, B, Cc, D]) if (R) for (const k of ['pinza', 'pinzaF', 'boca', 'mano', 'manoF', 'sello', 'aguijon', 'cabeza']) marca(R[k], k === 'boca' ? '#f0f' : k === 'cabeza' ? '#0ff' : '#0f0'); }
        flush(); };
      ESCENAS.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESCENAS, cols, tw, th });
    guarda('reparto3_mundo.png', url);
  }

  /* ---------- 2 · los bocadillos, con su retrato ---------- */
  if (partes.includes('bocadillos')) {
    const LINEAS = [['tenazas', '¡Pase, pase, caballero sin espada! ¡Se le nota en la cadera!', 'feriante'], ['patrona', 'Escolta hasta el Oasis de la Gota. Tres días. Cuarenta gotas.', 'seco'],
      ['aguijon', 'Lección uno. No la sueltes.', 'aguijon'], ['aguijon', '¡NO LA SUELTES!', 'grito'], ['tenazas', 'Tenía.', 'feriante'], ['patrona', 'Diecisiete. Le descuento las tres del adelanto.', 'seco']];
    const url = await p.evaluate(({ LINEAS }) => {
      const S = document.createElement('canvas'), cw = 640, chh = 360, cols = 2; S.width = cols * cw; S.height = Math.ceil(LINEAS.length / cols) * (chh + 4); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height);
      LINEAS.forEach(([who, txt, mood], i) => { const D = [{ who, t: .2, txt, mood: MOODS[mood] ? mood : 'normal', face: {} }]; bocPrep(D);
        window.__prueba = t => { camSet(cEnc(0, 1000, 1.51, -70, 40)); fill(i % 2 ? '#3a2a30' : '#e8c48c'); bocDraw(D, t, { anchor: () => 0 }); };
        window.__seek(D[0].t + D[0].tw + .3, 2); g.drawImage(document.getElementById('cv'), (i % cols) * cw, Math.floor(i / cols) * (chh + 4), cw, chh); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { LINEAS });
    guarda('reparto3_bocadillos.png', url);
  }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 14).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
