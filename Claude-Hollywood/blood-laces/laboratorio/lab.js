/* laboratorio del elenco: dibuja sprites y retratos en lienzos a escala entera */
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function blit(cv, src, x, y, s) { const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(src, Math.round(x), Math.round(y), src.width * s, src.height * s); }
function fig(src, s, label, parent) { const f = document.createElement('figure'), c = document.createElement('canvas'); c.width = src.width * s; c.height = src.height * s; blit(c, src, 0, 0, s); f.appendChild(c); const l = document.createElement('figcaption'); l.textContent = label; f.appendChild(l); parent.appendChild(f); return c; }
const CAST = ['dot', 'lisa', 'nora', 'karl', 'hank', 'dotnina', 'repartidor'];
/* fila a escala */
function lineup() {
  const cv = document.getElementById('lineup'), s = window.innerWidth < 600 ? 3 : 4, gap = 6 * s;
  const fr = CAST.map(id => elencoCanvas(id, { eyes: 'open' })), w = fr.reduce((a, c) => a + c.width * s - 8 * s, 0) + gap * 2, h = Math.max(...fr.map(c => c.height)) * s + 34;
  cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.fillStyle = css('--floor'); g.fillRect(0, h - 34, w, 34);
  let x = gap; g.font = '11px ' + css('--mono'); g.fillStyle = css('--dim'); g.textAlign = 'center';
  fr.forEach((c, i) => { blit(cv, c, x - 4 * s, h - 34 - c.height * s + 2 * s, s); g.fillText(ELENCO[CAST[i]].nombre.split(' ')[0].replace('«Dot»', '') || 'Dot', x + c.width * s / 2 - 4 * s, h - 14); x += c.width * s - 8 * s; });
}
/* fichas: expresiones del sprite y retratos */
const EXPR = { dot: [['neutra', {}], ['sonrisa forzada', { mouth: 'small', brows: 'sad' }], ['triste', { eyes: 'down', mouth: 'sad', brows: 'sad' }], ['llorando', { eyes: 'closed', mouth: 'open', brows: 'sad', tears: 2 }], ['decidida', { eyes: 'cold', mouth: 'flat' }], ['mascarilla', { mask: true, eyes: 'sad', brows: 'sad' }]],
  lisa: [['distraída', { mouth: 'smile', look: 1 }], ['feliz', { eyes: 'happy', mouth: 'smile' }], ['culpa', { eyes: 'down', mouth: 'sad', brows: 'sad' }]],
  nora: [['anfitriona', { mouth: 'smile' }], ['fría', { eyes: 'cold', mouth: 'flat' }], ['«tsk»', { eyes: 'cold', mouth: 'small', brows: 'angry', look: -1 }]],
  karl: [['frío', { eyes: 'cold', mouth: 'flat' }], ['con Lisa', { mouth: 'small' }], ['al teléfono', { arms: 'down', armR: 'ear', look: 1, mouth: 'open' }]],
  hank: [['cálido', { mouth: 'smile', glasses: true }], ['preocupado', { glasses: true, brows: 'sad', mouth: 'flat' }]],
  dotnina: [['llorando', { eyes: 'closed', mouth: 'open', brows: 'sad', tears: 2 }], ['sorpresa', { eyes: 'wide', mouth: 'o' }], ['sonrisa', { eyes: 'happy', mouth: 'smile' }]],
  repartidor: [['amable', { mouth: 'small' }]] };
function cards() {
  const box = document.getElementById('cards');
  for (const id of CAST) {
    const E = ELENCO[id], c = document.createElement('div'); c.className = 'card';
    c.innerHTML = `<div><h3>${E.nombre}</h3><div class="rol">${E.rol}</div></div>`;
    const r1 = document.createElement('div'); r1.className = 'row'; c.appendChild(r1);
    const r2 = document.createElement('div'); r2.className = 'row'; c.appendChild(r2);
    for (const [lab, o] of EXPR[id]) { const oo = id === 'hank' ? { glasses: true, ...o } : o; fig(elencoCanvas(id, oo), 2, lab, r1); fig(elencoFace(id, oo), 2, lab, r2); }
    box.appendChild(c);
  }
}
const POSES = [['dormida (pijama)', { pajamas: true, eyes: 'closed' }], ['despierta', { pajamas: true, eyes: 'sad', brows: 'sad' }], ['teléfono: 0 mensajes', { arms: 'phone', item: 'phone', eyes: 'down', mouth: 'flat' }],
  ['se ata los cordones', { legs: 'crouch', arms: 'feet', eyes: 'down' }], ['de espaldas, bajando', { back: true }], ['camina', { legL: 2, swing: 1 }], ['camina', { legR: 2, swing: -1 }],
  ['carga sillas', { arms: 'carry', item: 'box', mouth: 'small' }], ['infla un globo', { arms: 'chin', mouth: 'o', blush: true }], ['«hoy también es mi…»', { arms: 'chest', mouth: 'open', brows: 'sad', look: 1 }],
  ['se enrosca el pelo', { armR: 'ear', arms: 'down', eyes: 'down', mouth: 'flat' }], ['el cupcake', { arms: 'chest', item: 'cupcake', eyes: 'wide', mouth: 'o' }], ['de rodillas', { legs: 'kneel', arms: 'chest', item: 'cupcake', eyes: 'closed', tears: 2, mouth: 'sad', brows: 'sad' }],
  ['llora (manos a la cara)', { legs: 'kneel', arms: 'face', tears: 2, mouth: 'open', sob: true }], ['sopla la vela', { arms: 'chin', item: 'cupcake', mouth: 'o', eyes: 'closed', tears: 1 }], ['mascarilla puesta', { mask: true, eyes: 'cold', brows: 'sad' }],
  ['el nudo de Hank', { legs: 'crouch', arms: 'feet', eyes: 'cold', mask: true }], ['al volante', { legs: 'sit', arms: 'wheel', mask: true, eyes: 'cold' }], ['lanza el teléfono', { armR: 'up', arms: 'down', item: 'phone', eyes: 'cold', mask: true }]];
const ZQ = +(new URLSearchParams(location.search).get('z') || 3);
function poses() { const box = document.getElementById('poses'); for (const [lab, o] of POSES) fig(elencoCanvas('dot', o), ZQ, lab, box); }
/* animación: Dot camina, Dot solloza de rodillas, Lisa y Nora juntas */
function anim() {
  const cv = document.getElementById('anim'), s = 3; cv.width = 560; cv.height = 64 * s; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  const t0 = performance.now(), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(now) {
    const t = reduce ? 0 : (now - t0) / 1000, st = Math.floor(t * 6) % 4, sob = Math.floor(t * 3) % 2;
    g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = css('--floor'); g.fillRect(0, cv.height - 20, cv.width, 20);
    const walk = [{ legL: 2, swing: 1 }, {}, { legR: 2, swing: -1 }, {}][st], x = 40 + ((t * 40) % 260);
    const a = elencoCanvas('dot', { ...walk, eyes: (t % 3) < .12 ? 'blink' : 'open' }); g.drawImage(a, Math.round(x), cv.height - 20 - a.height * s + 2 * s, a.width * s, a.height * s);
    const b = elencoCanvas('dot', { legs: 'kneel', arms: 'face', tears: 2, mouth: 'open', sob: !!sob }); g.drawImage(b, 340, cv.height - 20 - b.height * s + 2 * s, b.width * s, b.height * s);
    const c = elencoCanvas('lisa', { mouth: 'smile', eyes: (t % 2.4) < .12 ? 'blink' : 'open', look: -1 }); g.drawImage(c, 440, cv.height - 20 - c.height * s + 2 * s, c.width * s, c.height * s);
    if (!reduce) requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
/* maqueta de la caja de diálogo (en la película se dibuja con la fuente pixel del motor) */
function dlg() {
  const cv = document.getElementById('dlg'), W = Math.min(900, document.querySelector('.wrap').clientWidth - 32), p = W < 600 ? 2 : 3; cv.width = W; cv.height = 64 * p;
  const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, cv.height); g.fillStyle = '#fff'; const bd = 2 * p; g.fillRect(0, 0, W, bd); g.fillRect(0, cv.height - bd, W, bd); g.fillRect(0, 0, bd, cv.height); g.fillRect(W - bd, 0, bd, cv.height);
  const f = elencoFace('nora', { eyes: 'cold', mouth: 'small', brows: 'angry', look: -1 }), fs = Math.floor((cv.height - 10 * p) / f.height); g.imageSmoothingEnabled = false; g.drawImage(f, 7 * p, Math.round((cv.height - f.height * fs) / 2), f.width * fs, f.height * fs);
  g.fillStyle = '#fff'; g.font = `${7 * p}px ${css('--mono')}`; const tx = 7 * p + f.width * fs + 8 * p;
  const lines = ['* Ay, Dot. No sabía que seguías aquí.', '  Pensé que ya estarías arreglándote', '  para el día.']; lines.forEach((l, i) => g.fillText(l, tx, 18 * p + i * 13 * p));
}
lineup(); cards(); poses(); anim(); dlg();
