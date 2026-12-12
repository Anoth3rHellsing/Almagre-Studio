/* SKI · capítulo 4 · hoja de diseño del reparto de Bajamar (agente K1, ../src/14_reparto4.js).
   uso: SK_TAG=k1 node pruebas/reparto4.js [partes]      partes: hoja, fichas, zoom, mundo, bocadillos (por defecto: hoja, mundo, bocadillos)
        FILTRO=estoque,globo …  solo esos ids · ESC=3 la escala de las fichas · MUNDO=duelo,cola … solo esas escenas del mundo
   Salida en pruebas/out/:
     hoja_reparto4.png         TODOS: cada personaje en cada animación (hasta 12 cuadros por fila), sobre el azul de Bajamar, con su retrato
     reparto4_<id>.png         (parte «fichas») cada personaje en grande, con todos sus cuadros
     reparto4_zoom.png         (parte «zoom») ZOOM='id:anim:i:{"opcion":1};…' cuadros sueltos en grande
     reparto4_mundo.png        en el mundo, con SKI al lado para la escala: la fila de todos, el duelo (fases u, la punta, el muro), el pez globo
                               en su ventanilla, doña Octavia (mostrador, palanca), las colas, la grada, la utilería, los insertos, los enganches
     reparto4_bocadillos.png   los bocadillos (impreso, bando) con su retrato
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'hoja,mundo,bocadillos').split(','), esc = +(process.env.ESC || 3);
  const filtro = (process.env.FILTRO || '').split(',').filter(Boolean), soloMundo = (process.env.MUNDO || '').split(',').filter(Boolean);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text()); });
  const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const IDS = ['lenguado', 'estoque', 'globo', 'octavia', 'burbujero', 'funcionario', 'funcionario2', 'funcionario3', 'pez1', 'pez2', 'pez3', 'pez4', 'pez5', 'pez6', 'pez7', 'pez8', 'miron1', 'miron2']
    .filter(id => !filtro.length || filtro.includes(id));
  /* las variantes que cambian el dibujo (una fila por cada una) y, en la hoja de todos, qué animaciones enseña cada extra */
  const VAR = { globo: [['reposo', { hinchado: .5 }], ['reposo', { hinchado: 1 }], ['hablar', { hinchado: 1.5 }], ['reposo', { hinchado: 2 }], ['arbitro', { hinchado: 1 }], ['deshincha', { desde: 2 }]],
    octavia: [['ojo', { mira: 1 }], ['ojo', { mira: 2 }], ['sella8', { mesa: 26 }]], burbujero: [['mira', { mira: 1 }], ['mira', { mira: 2 }]], pez1: [['cola', { alga: 1 }], ['cola', { n: '12' }]],
    lenguado: [['gira', { hoja: 'acta', hojaSello: 'denegado' }], ['reojo', { hoja: 'acta', hojaSello: 'aprobado' }]], estoque: [['guardia', { u: .33 }], ['clavado', { muro: 30 }]] };
  const SOLO = { pez2: ['cola', 'suspira'], pez3: ['cola', 'gira'], pez4: ['cola', 'aparta'], pez5: ['cola', 'sienta'], pez6: ['cola', 'levanta'], pez7: ['cola', 'andar'], pez8: ['cola', 'seva'], miron1: ['emocion', 'atiende'], miron2: ['emocion', 'atiende'], funcionario2: ['reposo', 'hablar'], funcionario3: ['reposo', 'sella'] };
  await p.evaluate(({ V, S }) => { window.__VAR = V; window.__SOLO = S; }, { V: VAR, S: SOLO });

  /* ---------- 0 · la hoja de todos (sobre el azul de Bajamar, escala 2) ---------- */
  if (partes.includes('hoja') || partes.includes('fichas')) {
    const hojaDe = async (ids, escala, oscuro, nombre, maxC, todo) => {
      const url = await p.evaluate(({ ids, escala, oscuro, maxC, todo }) => {
        const bloques = [];
        for (const id of ids) { if (!ELENCO[id]) continue; const A = REP_ANIM_SK[id], solo = !todo && window.__SOLO[id], rows = Object.keys(A).filter(a => !solo || solo.includes(a)).map(a => [a, {}]).concat(todo || !solo ? (window.__VAR[id] || []) : []), C = [];
          let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
          for (const [a, ex] of rows) { const n = A[a].length, idx = n <= maxC ? A[a].map((_, i) => i) : Array.from({ length: maxC }, (_, k) => Math.round(k * (n - 1) / (maxC - 1)));
            const L = idx.map(i => [i, elencoCanvas(id, { anim: a, i, ...ex })]); C.push([a, ex, L, n]); for (const [, c] of L) { const G = c.grid; for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (G[y][x] !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } } }
          bloques.push({ id, C, x0: Math.max(0, x0 - 1), y0: Math.max(0, y0 - 1), x1, y1 }); }
        const lab = 150, gap = 6, anchoMax = Math.max(...bloques.map(B => Math.max(...B.C.map(r => r[2].length)) * ((B.x1 - B.x0 + 3) * escala + gap)));
        const alto = bloques.reduce((s, B) => s + 34 + B.C.length * ((B.y1 - B.y0 + 3) * escala + gap), 0);
        const S = document.createElement('canvas'); S.width = Math.min(16000, lab + anchoMax + 120); S.height = Math.min(16000, alto + 10); const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
        g.fillStyle = '#26262c'; g.fillRect(0, 0, S.width, S.height); let Y = 4;
        for (const B of bloques) { const cw = (B.x1 - B.x0 + 3) * escala, ch = (B.y1 - B.y0 + 3) * escala, E = ELENCO[B.id];
          g.fillStyle = '#fff'; g.font = 'bold 18px monospace'; g.fillText(B.id + ' · ' + (E.nombre || '') + ' · ' + (B.id === 'globo' ? 'bola de 22 px (57 cm) a 62 px (161 cm) hinchado del todo; flota: el origen es su centro; SKI: 50 px' : E.cab + ' px (' + Math.round(E.cab * 2.6) + ' cm; SKI: 50 px)'), 8, Y + 20);
          try { const f = elencoFace(B.id, {}); g.fillStyle = '#4a4a52'; g.fillRect(S.width - 110, Y + 2, 100, 30); g.drawImage(f, S.width - 108, Y + 4, Math.min(96, f.width * 2), Math.min(78, f.height * 2)); } catch (e) { }
          Y += 30;
          for (const [a, ex, L, n] of B.C) { g.fillStyle = '#ddd'; g.font = '13px monospace'; g.fillText(a, 6, Y + 16); const xs = Object.entries(ex).map(([k, v]) => k + ':' + v).join(' '); if (xs) { g.font = '10px monospace'; g.fillText(xs.slice(0, 22), 6, Y + 30); g.fillText(xs.slice(22, 44), 6, Y + 42); }
            g.font = '11px monospace'; g.fillText((REP_ANIM_T_SK[B.id][a] || 0) + ' s × ' + n + ((REP_UNA_SK[B.id] || []).includes(a) ? ' · una' : ''), 6, Y + 56);
            L.forEach(([i, c], k) => { const x = lab + k * (cw + gap); g.fillStyle = oscuro ? '#0e1626' : (k % 2 ? '#1c4660' : '#20506c'); g.fillRect(x, Y, cw, ch);
              g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x, Y + (E.suelo - B.y0 + 1) * escala, cw, escala);
              g.drawImage(c, B.x0, B.y0, B.x1 - B.x0 + 3, B.y1 - B.y0 + 3, x, Y, cw, ch); g.fillStyle = '#9cc'; g.font = '10px monospace'; g.fillText(i, x + 3, Y + 11); });
            Y += ch + gap; }
          Y += 4; }
        return S.toDataURL('image/png'); }, { ids, escala, oscuro, maxC, todo });
      guarda(nombre, url); };
    if (partes.includes('hoja')) await hojaDe(IDS, 2, false, 'hoja_reparto4.png', 12, false);
    if (partes.includes('fichas')) for (const id of IDS) { await hojaDe([id], esc, false, `reparto4_${id}.png`, 99, true); }
  }

  /* ---------- zoom: ZOOM='id:anim:i:{"opcion":1};…' → reparto4_zoom.png ---------- */
  if (partes.includes('zoom')) {
    const Z = (process.env.ZOOM || '').split(';').filter(Boolean).map(s => { const [id, anim, i, ...r] = s.split(':'); return [id, anim, +i || 0, r.length ? JSON.parse(r.join(':')) : {}]; });
    const url = await p.evaluate(({ Z, e }) => { const C = Z.map(([id, anim, i, ex]) => elencoCanvas(id, { anim, i, ...ex })), w = Math.max(...C.map(c => c.width)), h = Math.max(...C.map(c => c.height));
      const S = document.createElement('canvas'); S.width = C.length * w * e; S.height = h * e; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
      C.forEach((c, k) => { g.fillStyle = k % 2 ? '#1c4660' : '#20506c'; g.fillRect(k * w * e, 0, w * e, h * e); g.drawImage(c, k * w * e, (h - c.height) * e, c.width * e, c.height * e); }); return S.toDataURL('image/png'); }, { Z, e: +(process.env.ESC || 5) });
    guarda('reparto4_zoom.png', url);
  }

  /* ---------- 1 · en el mundo ---------- */
  if (partes.includes('mundo')) {
    const ESCENAS = [
      ['todos, con SKI (escala)', 'linea', {}, 2], ['todos, en penumbra (luz y borde)', 'linea', { noche: 1 }, 2.3],
      ['el duelo: guardia · estocada u = .3 / .56 · la punta (cruz)', 'duelo', {}, 0], ['el duelo: para (reloj) · giro · ceja · saluda', 'duelo2', {}, 0],
      ['clavado en la columna (muro) · tocado · desclava u = .44 · y ya suelto (u = 1, aparte)', 'clavado', {}, 0], ['don Estoque: se va · ¿un café?', 'cafe', {}, .4],
      ['el pez globo en su ventanilla: 0 · 1 · 2', 'globo', {}, .3], ['el pez globo: árbitro y se deshincha', 'globo2', {}, 0],
      ['doña Octavia: sella8 en el mostrador', 'octavia', {}, 0], ['doña Octavia: dormida en la palanca · abre un ojo', 'octavia2', {}, 1],
      ['don Lenguado: pesa · escribe · gira la tasación', 'lenguado', {}, 0], ['don Lenguado: cuelga la etiqueta · sella · martillo', 'lenguado2', {}, 0],
      ['el burbujero: encaja (POP) · mira 0 / 1 / 2', 'burbujero', {}, 0], ['la cola (y una en vertical) · el del alga', 'cola', {}, 1.2],
      ['suspiran todos a la vez · se giran', 'cola2', {}, 0], ['la grada, los mirones y la ventanilla', 'grada', {}, .6],
      ['la utilería suelta', 'util', {}, .3], ['los insertos 1', 'ins1', {}, 0], ['los insertos 2', 'ins2', {}, 0], ['los puntos de enganche (cruces)', 'puntos', {}, 0]]
      .filter(e => !soloMundo.length || soloMundo.includes(e[1]));
    const cols = 3, tw = 640, th = 360;
    const url = await p.evaluate(({ ESCENAS, cols, tw, th }) => {
      const rows = Math.ceil(ESCENAS.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const suelo = (noche, z0 = 300, z1 = 4000) => { fill(noche ? '#0c1c30' : '#2a6a86'); put(z1 + 1, () => { const a = toPx(PJ(-4000, 0, z1)), b = toPx(PJ(4000, 0, z1)), c = toPx(PJ(4000, 0, z0)), d = toPx(PJ(-4000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = noche ? '#16283c' : '#3c8a8c'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      /* una caja del mundo (una columna, un mostrador, un marco): de (x0, y0) a (x1, y1) en cm, a z */
      const caja = (x0, y0, x1, y1, z, col, zs) => put(zs ?? z, () => { const a = toPx(PJ(x0, -y1, z)), b = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(Math.round(a[0]), Math.round(a[1]), Math.round(b[0] - a[0]), Math.round(b[1] - a[1])); ctx.restore(); });
      const luz = n => n ? { luz: [.6, { col: [90, 200, 220], a: .22, modo: 'screen' }], borde: { col: [170, 240, 255], a: .6, lado: 'arriba' } } : {};
      const marca = (P, col = '#0f0') => { if (!P) return; put(P[2] - 5, () => { const [fx, fy] = pxFoot(P[0], P[1], P[2]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(fx - 6, fy, 13, 1); ctx.fillRect(fx, fy - 6, 1, 13); ctx.restore(); }); };
      const CM = 2.6;
      const scene = (tipo, o) => t => {
        const n = o.noche ? 1 : 0; POS = {};
        if (tipo === 'linea') { camSet(cEnc(40, 1000, 1.22, -80, 40)); suelo(n); const L = luz(n);
          skiSK(put, t, -560, 1000, { ...L }); rep4SerSK(put, t, 'estoque', -440, 1000, { anim: 'reposo', ...L }); rep4SerSK(put, t, 'lenguado', -290, 1000, { anim: 'hablar', ...L });
          rep4SerSK(put, t, 'octavia', -130, 1000, { anim: 'reposo', ...L }); rep4SerSK(put, t, 'burbujero', 10, 1000, { anim: 'reposo', ...L }); rep4SerSK(put, t, 'globo', 110, 1000, { anim: 'reposo', y: 70, ...L });
          rep4SerSK(put, t, 'funcionario', 200, 1000, { anim: 'reposo', dir: -1, ...L }); ['pez1', 'pez2', 'pez3', 'pez4', 'pez5', 'pez6'].forEach((id, i) => rep4SerSK(put, t + i, id, 280 + i * 62, 1000, { anim: 'cola', dir: -1, ...L })); }
        else if (tipo === 'duelo') { camSet(cEnc(0, 600, 1.55, -70, 40)); suelo(0); skiSK(put, t, 330, 600, { dir: -1 });
          const A = rep4SerSK(put, 0, 'estoque', -380, 600, { anim: 'guardia' }), B = rep4SerSK(put, 0, 'estoque', -180, 600, { anim: 'estocada', u: .3 }), Cc = rep4SerSK(put, 0, 'estoque', 30, 600, { anim: 'estocada', u: .56 });
          for (const R of [A, B, Cc]) { marca(R.punta, '#ff0'); marca(R.fajin, '#f0f'); } const P = rep4EstPuntaSK('estocada', .56); marca([30 + P[0], P[1], 600], '#0ff'); }
        else if (tipo === 'duelo2') { camSet(cEnc(0, 600, 1.55, -70, 40)); suelo(0); rep4SerSK(put, 0, 'estoque', -380, 600, { anim: 'para', u: .5 }); rep4SerSK(put, 0, 'estoque', -180, 600, { anim: 'giro', u: .42 });
          rep4SerSK(put, 0, 'estoque', 20, 600, { anim: 'ceja', u: 1 }); rep4SerSK(put, 0, 'estoque', 200, 600, { anim: 'saluda', u: .4 }); rep4SerSK(put, 0, 'estoque', 340, 600, { anim: 'saluda', u: .7 }); }
        else if (tipo === 'clavado') { camSet(cEnc(0, 600, 1.55, -70, 40)); suelo(0);
          [[-400, 'clavado', 0], [-150, 'tocado', 1], [100, 'desclava', .44]].forEach(([x, a, u]) => { const R = rep4SerSK(put, t, 'estoque', x, 600, { anim: a, u }); caja(R.muro[0], 0, R.muro[0] + 70, 190, 600, '#c8b890', 601); caja(R.muro[0], 0, R.muro[0] + 3, 190, 600, '#8a7a58', 600.5); marca(R.fajin, '#f0f'); });
          rep4SerSK(put, 0, 'estoque', 470, 600, { anim: 'desclava', u: 1 }); }
        else if (tipo === 'cafe') { camSet(cEnc(0, 600, 1.8, -70, 40)); suelo(0); rep4SerSK(put, t, 'estoque', -250, 600, { anim: 'seva', dir: -1 }); caja(120, 0, 330, 230, 590, '#24405a'); rep4SerSK(put, t, 'estoque', 20, 600, { anim: 'cafe', zs: 595 }); caja(-40, 0, 20, 230, 596, '#2e5270'); skiSK(put, t, 250, 600, { dir: -1 }); }
        else if (tipo === 'globo') { camSet(cEnc(0, 600, 1.7, -80, 40)); suelo(0); [0, 1, 2].forEach((h, i) => { const x = -300 + i * 300; caja(x - 60, 60, x + 60, 190, 610, '#1c3a50'); caja(x - 70, 50, x + 70, 60, 599, '#c8b890'); rep4SerSK(put, t, 'globo', x, 600, { y: 120, hinchado: h, anim: i ? 'hablar' : 'reposo', habla: !!i }); }); skiSK(put, t, -150, 590, {}); }
        else if (tipo === 'globo2') { camSet(cEnc(0, 600, 1.7, -80, 40)); suelo(0); rep4SerSK(put, 0, 'globo', -330, 600, { y: 130, anim: 'arbitro', hinchado: 1 }); [1, 3, 5, 8].forEach((i, k) => rep4SerSK(put, 0, 'globo', -140 + k * 150, 600, { y: 130, anim: 'deshincha', i, desde: 1.5 })); }
        else if (tipo === 'octavia') { camSet(cEnc(0, 600, 1.7, -60, 40)); suelo(0); [0, 2, 4].forEach((i, k) => { const x = -280 + k * 250, R = rep4SerSK(put, 0, 'octavia', x, 600, { anim: 'sella8', i, mesa: 20 }); caja(x + 10, 0, x + 110, 20 * CM, 600, '#b89a66', 598); marca(R.mesa, '#ff0'); }); skiSK(put, t, 420, 600, { dir: -1 }); }
        else if (tipo === 'octavia2') { camSet(cEnc(0, 600, 1.7, -70, 40)); suelo(0); [['duerme', 0], ['ojo', 0], ['ojo', 1], ['ojo', 2]].forEach(([a, m], k) => { const x = -330 + k * 200, R = rep4OctaviaDuermeSK(put, t, x, 600, { anim: a, mira: m }); caja(R.palanca[0] - 5, 0, R.palanca[0] + 5, 210, 600, '#8a8f9c'); caja(R.palanca[0] - 9, 205, R.palanca[0] + 9, 225, 600, '#c03038'); }); }
        else if (tipo === 'lenguado') { camSet(cEnc(0, 600, 1.7, -60, 40)); suelo(0); rep4SerSK(put, 0, 'lenguado', -330, 600, { anim: 'pesa', i: 2 }); rep4SerSK(put, 0, 'lenguado', -170, 600, { anim: 'escribe', i: 3 }); rep4SerSK(put, 0, 'lenguado', 0, 600, { anim: 'gira', i: 5 }); skiSK(put, t, 150, 600, { dir: -1 }); rep4SerSK(put, 0, 'lenguado', 300, 600, { anim: 'reojo', i: 3, dir: -1 }); }
        else if (tipo === 'lenguado2') { camSet(cEnc(0, 600, 1.7, -60, 40)); suelo(0); const R = rep4SerSK(put, 0, 'lenguado', -330, 600, { anim: 'cuelga', i: 4 }); marca(R.etiqueta, '#ff0'); skiSK(put, t, -230, 600, { dir: -1 });
          const R2 = rep4SerSK(put, 0, 'lenguado', -60, 600, { anim: 'sella', i: 3 }); marca(R2.sello, '#ff0'); rep4SerSK(put, 0, 'lenguado', 120, 600, { anim: 'martillo', i: 4 }); rep4SerSK(put, 0, 'lenguado', 300, 600, { anim: 'martillazo', i: 2 }); }
        else if (tipo === 'burbujero') { camSet(cEnc(0, 600, 1.6, -60, 40)); suelo(0); const R = rep4SerSK(put, 0, 'burbujero', -360, 600, { anim: 'encaja', i: 2 }); marca(R.burbuja, '#ff0'); rep4SerSK(put, 0, 'burbujero', -240, 600, { anim: 'encaja', i: 4 }); skiSK(put, t, -150, 600, { dir: -1 });
          [0, 1, 2].forEach(m => rep4SerSK(put, t, 'burbujero', 20 + m * 130, 600, { anim: 'mira', mira: m })); }
        else if (tipo === 'cola') { camSet(cEnc(0, 900, 1.7, -90, 40)); suelo(0); rep4ColaSK(put, t, -560, 900, 300, 900, 13, { dir: 1, alga: 4, n0: 8397 }); rep4ColaSK(put, t, 430, 940, 470, 940, 7, { y0: 0, y1: 300, dir: -1, semilla: 20, baile: 2, sombra: false }); skiSK(put, t, 370, 900, { dir: -1 }); }
        else if (tipo === 'cola2') { camSet(cEnc(0, 800, 1.6, -60, 40)); suelo(0); rep4ColaSK(put, 1.0, -480, 800, -40, 800, 7, { anim: 'suspira', t0: 0, n0: 8397 }); rep4ColaSK(put, .6, 60, 800, 480, 800, 6, { anim: 'gira', t0: 0, semilla: 9 }); }
        else if (tipo === 'grada') { camSet(cEnc(-40, 800, 1.5, -90, 40)); suelo(0); for (let f = 0; f < 3; f++) { caja(-520, f * 40, 60, f * 40 + 40, 840 + f * 40, f % 2 ? '#2c5a70' : '#25506a'); for (let k = 0; k < 8; k++) rep4SerSK(put, t + k * .3 + f, 'pez' + (1 + (k + f * 3) % 8), -480 + k * 70 + f * 18, 840 + f * 40 - 12, { anim: 'sienta', y: f * 40 + 40, sombra: false, n: 10 + k + f * 8 }); }
          rep4SerSK(put, t, 'miron1', 130, 780, { anim: 'emocion' }); rep4SerSK(put, t, 'miron2', 200, 790, { anim: 'atiende', dir: 1 });
          ['funcionario', 'funcionario2', 'funcionario3'].forEach((id, k) => { const x = 300 + k * 95; caja(x - 40, 0, x + 40, 60, 800, '#b89a66', 795); rep4SerSK(put, t, id, x, 810, { anim: ['hablar', 'sella', 'impreso'][k], dir: -1, habla: k === 0 }); caja(x - 40, 60, x + 40, 160, 800, 'rgba(180,230,255,.16)', 794); }); }
        else if (tipo === 'util') { camSet(cEnc(0, 400, 3.2, -40, 40)); suelo(0); ['impreso', 'tasacion', 'acta', 'fedevida', 'poliza', 'numero', 'etiqueta'].forEach((q, i) => rep4UtilSK(put, t, q, -135 + i * 30, 30, 400, { sello: q === 'acta' ? 'denegado' : undefined, copias: q === 'impreso' ? 3 : 1 }));
          ['timbres', 'martillo', 'taza', 'sello', 'reloj', 'marcador'].forEach((q, i) => rep4UtilSK(put, t, q, -120 + i * 44, 0, 400, {})); rep4UtilSK(put, t, 'acta', 90, 40, 400, { sello: 'aprobado', giro: t }); skiSK(put, t, -165, 400, {}); }
        else if (tipo === 'ins1') { fill('#173a52'); [['numero', {}, .12, .2], ['numero', { n: '9.760' }, .12, .5], ['marcador', {}, .1, .85], ['marcador', { turno: '18' }, .25, .85], ['impreso', {}, .36, .4], ['impreso', { copia: 3, sellos: 7 }, .61, .4], ['poliza', {}, .42, .87], ['timbres', {}, .68, .9], ['tasacion', {}, .87, .4]].forEach(([q, oo, x, y]) => rep4InsertoPintaSK(q, { que: oo, x, y, esc: 2 })); }
        else if (tipo === 'ins2') { fill('#173a52'); [['etiqueta', {}, .15, .2, 0], ['fedevida', {}, .13, .75, 0], ['fedevida', { anterior: '· · ·', persona: 1, sello: 1 }, .37, .75, 0], ['acta', { sello: 'denegado' }, .62, .76, 0], ['acta', { sello: 'aprobado' }, .84, .76, 0], ['acta', {}, .68, .25, 0], ['etiqueta', { lote: '32' }, .43, .2, -.06]].forEach(([q, oo, x, y, r]) => rep4InsertoPintaSK(q, { que: oo, x, y, esc: 2, rot: r })); }
        else if (tipo === 'puntos') { camSet(cEnc(0, 600, 1.55, -70, 40)); suelo(0); const A = rep4SerSK(put, 0, 'lenguado', -360, 600, { anim: 'gira', i: 5 }), B = rep4SerSK(put, 0, 'estoque', -200, 600, { anim: 'para', u: .5 }), Cc = rep4SerSK(put, 0, 'globo', 0, 600, { y: 110, hinchado: 1, anim: 'arbitro' }),
          D = rep4SerSK(put, 0, 'octavia', 170, 600, { anim: 'reposo' }), Ee = rep4SerSK(put, 0, 'burbujero', 330, 600, { anim: 'encaja', i: 1 }), Ff = rep4SerSK(put, 0, 'pez3', 420, 600, { anim: 'cola' });
          for (const R of [A, B, Cc, D, Ee, Ff]) if (R) { for (const k of ['mano', 'manoF', 'papel', 'punta', 'fajin', 'reloj', 'centro', 'bandera', 'corbata', 'burbuja', 'palanca']) marca(R[k], '#0f0'); marca(R.boca, '#f0f'); marca(R.ojo, '#ff0'); marca(R.cabeza, '#0ff'); marca(R.cabeza3, '#f80'); if (R.sellos) R.sellos.forEach(s => marca(s, '#fff')); } }
        flush(); };
      ESCENAS.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESCENAS, cols, tw, th });
    guarda(soloMundo.length ? 'reparto4_mundo_' + soloMundo.join('_') + '.png' : 'reparto4_mundo.png', url);
  }

  /* ---------- 2 · los bocadillos, con su retrato ---------- */
  if (partes.includes('bocadillos')) {
    const LINEAS = [['lenguado', 'Éter. Cuatro kilos novecientos.', 'impreso'], ['estoque', 'A un toque. Con arreglo a reglamento. En guardia, lote treinta y uno.', 'estoque'],
      ['globo', 'Vuelva. Usted. Mañana.', 'impreso'], ['octavia', 'Los márgenes están bien.', 'impreso'], ['funcionario', 'Le falta la póliza.', 'impreso'], ['burbujero', 'Burbuja de cortesía. Quince minutos. Luego, tarifa.', 'impreso'],
      ['estoque', '¿Le traigo un café?', 'estoque'], ['lenguado', 'Eso no lo decide usted.', 'impreso']];
    const url = await p.evaluate(({ LINEAS }) => {
      const S = document.createElement('canvas'), cw = 640, chh = 360, cols = 2; S.width = cols * cw; S.height = Math.ceil(LINEAS.length / cols) * (chh + 4); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height);
      LINEAS.forEach(([who, txt, mood], i) => { const D = [{ who, t: .2, txt, mood: MOODS[mood] ? mood : 'normal', face: {} }]; bocPrep(D);
        window.__prueba = t => { camSet(cEnc(0, 1000, 1.51, -70, 40)); fill(i % 3 === 0 ? '#0e2438' : i % 3 === 1 ? '#2a6a86' : '#bfe0e0'); bocDraw(D, t, { anchor: () => 0 }); };
        window.__seek(D[0].t + D[0].tw + .3, 2); g.drawImage(document.getElementById('cv'), (i % cols) * cw, Math.floor(i / cols) * (chh + 4), cw, chh); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { LINEAS });
    guarda('reparto4_bocadillos.png', url);
  }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 14).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
