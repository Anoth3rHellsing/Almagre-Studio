/* =====================================================================
   LIENZO · 2D DE VERDAD: una escena se describe UNA vez, por capas con profundidad, y se pinta en el material que pidas:
     'acuarela' (papel reservado, veladuras, borde húmedo) · 'tinta' (sumi-e: grises, y solo conserva el color de acento)
     'papel' (recortes con sombra y fibras) · 'gouache' (plano, con sombra de grano)
   Unidades: la pantalla mide 1000 de alto · x derecha · y ARRIBA, suelo en 0 · cámara de partida {x: 0, y: 330, zoom: 1}.
   Profundidad (prof): 0 = infinito (no se mueve) · 1 = donde actúan los personajes · más de 1 = primer término.
     escena('valle', { estilo: 'acuarela', aire: { color: [214, 224, 226], k: .7 }, viento: 1,
       capas: [[0, p => p.cielo(['#8fb6cf', '#f3dcb4'])], [.3, p => p.monte({ y: 120, alto: 260, color: '#6f8f94' })], [1, p => p.suelo({ y: 0, color: '#7f9a4f' })]],
       vivo(t, D) { D.figura('ana', { x: ruta(t, …) }); } })
   Lo de `capas` se pinta una vez al cargar, solo hasta donde llegan las cámaras de la película y a la resolución de su zoom más cercano.
   ===================================================================== */
const ESCENAS = {}, LZ = { px: 0, dib: 0 };
function escena(id, o) { return ESCENAS[id] = { id, estilo: 'acuarela', capas: [], vivo() { }, viento: .6, ...o, versiones: {} }; }
const YB = 330, PLANA = { x: 0, y: YB, zoom: 1, giro: 0 };
/* color: [r,g,b], '#rrggbb' → [r,g,b] */
function rgb(c) { if (Array.isArray(c)) return c; if (/^#[0-9a-f]{3}$/i.test(c)) c = '#' + [...c.slice(1)].map(x => x + x).join(''); if (!/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`color «${c}»: se escribe '#rrggbb' o [r, g, b]`); const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
/* cómo ve la cámara una capa: escala y centro (en unidades de la capa, y hacia arriba) */
function vista(cam, p) { const s = Math.max(.08, 1 + (cam.zoom - 1) * p); return { s, x: cam.x * p, y: YB + (cam.y - YB) * p }; }
function ponVista(cam, p, g = ctx) { const v = vista(cam, p), k = U * v.s, a = (cam.giro || 0) * PI / 180 * Math.min(1, .3 + p), c = Math.cos(a) * k, s = Math.sin(a) * k; g.setTransform(c, s, -s, c, W / 2 + SHX - v.x * c - v.y * s, H / 2 + SHY - v.x * s + v.y * c); return v; }
/* punto del mundo → píxel del lienzo */
function aPantalla(x, y, p = 1, cam = ULT.cam) { const v = vista(cam, p), k = U * v.s, a = (cam.giro || 0) * PI / 180 * Math.min(1, .3 + p), X = (x - v.x) * k, Y = -(y - v.y) * k; return [W / 2 + X * Math.cos(a) - Y * Math.sin(a), H / 2 + X * Math.sin(a) + Y * Math.cos(a)]; }
/* hasta dónde hay que pintar cada capa: la unión de lo que ven las cámaras de las tomas */
function alcance(E, p, cerca) {
  const B = [1e9, 1e9, -1e9, -1e9]; let sm_ = .2; const ancho = portrait() ? SW : Math.max(SW, 1778);
  const ve = c => { const v = vista(c, p), r = Math.abs(c.giro || 0) * PI / 180, hw = (ancho / 2 + 500 * Math.sin(r)) / v.s + 14, hh = (500 + ancho / 2 * Math.sin(r)) / v.s + 14; B[0] = Math.min(B[0], v.x - hw); B[1] = Math.min(B[1], v.y - hh); B[2] = Math.max(B[2], v.x + hw); B[3] = Math.max(B[3], v.y + hh); if (!ve.lejos) sm_ = Math.max(sm_, v.s); };
  let n = 0; (typeof FILM !== 'undefined' && FILM.tomas || []).forEach((q, i) => { if (q.escena !== E.id || (cerca && !deCerca(i))) return; n++; ve.lejos = !cerca && deCerca(i); const f = finToma(i) + 1.2; for (let k = 0; k <= 10; k++) ve(camaraDe(i, lerp(q.t0, f, k / 10))); }); if (!n) ve(PLANA); return { B, s: sm_ };
}
/* una toma muy cercana (zoom ≥ 2) se pinta aparte, solo lo que ve y a su resolución: así un primer plano no sale borroso */
const CERCA = new Map(); function deCerca(i) { let c = CERCA.get(i); if (c === undefined) { const q = FILM.tomas[i], f = finToma(i); let m = 9; for (let k = 0; k <= 4; k++) m = Math.min(m, camaraDe(i, lerp(q.t0, f - .01, k / 4)).zoom ?? 1); CERCA.set(i, c = m >= 2); } return c; }
/* ---------- texturas de los materiales (una vez) ---------- */
let MATS = null;
function pigmentos() {
  if (MATS) return; GRAIN = makeGrain(); WASHTEX = makeWashTex(); BLOT = makeBlot();
  /* grano: puntitos opacos cuya densidad se recorta con un degradado (sombra de gouache) */
  const s = 512, mota = mk(s, s), a = mota.getContext('2d'), ia = a.createImageData(s, s), r = mulberry32(77); for (let i = 0; i < s * s; i++) { const v = r(); ia.data[i * 4 + 3] = v > .5 ? 255 * Math.pow((v - .5) * 2, .6) : 0; } a.putImageData(ia, 0, 0);
  /* fibras del papel recortado */
  const fib = mk(s, s), b = fib.getContext('2d'); b.lineWidth = .8; for (let i = 0; i < 1500; i++) { const x = r() * s, y = r() * s, q = r() * TAU, l = 3 + r() * 14; b.strokeStyle = r() < .5 ? `rgba(255,255,255,${.05 + r() * .13})` : `rgba(40,24,10,${.04 + r() * .09})`; for (const [dx, dy] of [[0, 0], [s, 0], [-s, 0], [0, s], [0, -s]]) { b.beginPath(); b.moveTo(x + dx, y + dy); b.quadraticCurveTo(x + dx + Math.cos(q + .5) * l * .5, y + dy + Math.sin(q + .5) * l * .5, x + dx + Math.cos(q) * l, y + dy + Math.sin(q) * l); b.stroke(); } }
  /* granulado de la acuarela: pigmento en los valles del papel y luz en las crestas; de media no oscurece */
  const gra = mk(s, s), h = gra.getContext('2d'), ih = h.createImageData(s, s), lazo = (x, y, f, o) => { const a = x / s, b = y / s, n = (i, j) => N2(i * f + o, j * f + o), u = sm(a), v = sm(b); return lerp(lerp(n(x, y), n(x - s, y), u), lerp(n(x, y - s), n(x - s, y - s), u), v); }; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const k = (j * s + i) * 4, d = lazo(i, j, .33, 3), m = lazo(i, j, .021, 40), v = d * .55 + m * .6 + (r() - .5) * .5, q = clamp(Math.abs(v)) * 80; ih.data[k] = v > 0 ? 255 : 52; ih.data[k + 1] = v > 0 ? 252 : 40; ih.data[k + 2] = v > 0 ? 240 : 58; ih.data[k + 3] = q * (v > 0 ? .95 : .62); } h.putImageData(ih, 0, 0);
  MATS = { mota, fib, gra };
}
const PAPEL_ = { acuarela: [247, 241, 228], tinta: [238, 229, 208], papel: [250, 246, 238], gouache: [244, 236, 220] };
const tono = c => (.3 * c[0] + .59 * c[1] + .11 * c[2]) / 255;
const matiz = c => { const M = Math.max(...c), m = Math.min(...c), d = M - m; if (d < 1) return [0, 0]; const h = M === c[0] ? (c[1] - c[2]) / d % 6 : M === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4; return [h * 60, d / M]; };
/* color de una pieza según el material, el aire y la hora: tinta → gris salvo lo que se parece al acento */
function colorDe(E, c, p, crudo) {
  c = rgb(c); if (E.estilo === 'tinta') { const [h, s] = matiz(c), [ha] = matiz(rgb(E.acento || [190, 40, 36])), d = Math.abs((h - ha + 540) % 360 - 180); if (!(s > .5 && d < 20)) c = mixc([30, 27, 30], [244, 237, 221], Math.pow(tono(c), 1.05)); }
  if (E.aire && !crudo) c = mixc(c, rgb(E.estilo === 'tinta' ? [228, 219, 199] : E.aire.color), clamp((E.aire.k ?? .6) * Math.pow(clamp(1 - p), 1.25)));
  if (E.tinte && !crudo) { const q = rgb(E.tinte.color), k = E.tinte.k ?? 1; c = c.map((v, i) => v * lerp(1, q[i] / 255, k)); } return c;
}
/* curva cerrada (o abierta) y suave por los puntos */
function curva(P, cerrada = true, seg = 6) { const n = P.length, o = [], q = i => cerrada ? P[(i + n) % n] : P[clamp(i, 0, n - 1)]; for (let i = 0; i < (cerrada ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); for (let k = 0; k < seg; k++) { const t = k / seg, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t2 + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t3))); } } if (!cerrada) o.push(P[n - 1]); return o; }
/* =====================================================================
   PINCEL (p): pinta una capa. Todo se construye con forma(), trazo() y velo(), así que cualquier pieza nueva sale en los cuatro materiales.
   p.x0, p.x1, p.y0 (abajo), p.y1 (arriba) = hasta dónde hay que cubrir · p.r() azar con semilla · p.g = contexto 2D crudo (ojo: ahí la y va hacia abajo)
   ===================================================================== */
class Pincel {
  constructor(E, prof, B, px, semilla, caja = B) {
    Object.assign(this, { E, prof, px, x0: B[0], y0: B[1], x1: B[2], y1: B[3], r: mulberry32(semilla * 977 + 13), est: E.estilo, sueltas: [], bb: [1e9, 1e9, -1e9, -1e9] });
    this.S = spr([caja[0], -caja[3], caja[2], -caja[1]], px); this.g = this.S.g; this.L = null; LZ.px += this.S.c.width * this.S.c.height;
  }
  az(a, b) { return a + (b - a) * this.r(); }
  col(c, crudo) { return colorDe(this.E, c, this.prof, crudo); }
  toca(P, m = 6) { const b = bbx(P), B = this.bb; B[0] = Math.min(B[0], b[0] - m); B[1] = Math.min(B[1], b[1] - m); B[2] = Math.max(B[2], b[2] + m); B[3] = Math.max(B[3], b[3] + m); return b; }
  /* LA pieza básica: polígono relleno. o: curva (suaviza) · luz [−1…1, −1…1] de dónde viene · sombra 0…1 (cuánto oscurece el lado contrario) · funde 0…1 (parte de abajo que se pierde en la niebla)
     flor: color que florece dentro (acuarela) · borde 0…1 · tiembla (irregularidad del contorno) · huecos: [[pts]…] · a (opacidad) · alza (altura del papel: cuánta sombra echa) · crudo (sin aire ni hora) · plano (sin textura propia) */
  forma(pts, color, o = {}) {
    const g = this.g, c = this.col(color, o.crudo); let P = pts.map(q => [q[0], -q[1]]); if (P.length < 3) return this; if (o.curva) P = curva(P, true, o.seg ?? 5);
    const b = this.toca(P, this.est === 'papel' ? 26 : 8), w = b[2] - b[0], h = b[3] - b[1], ar = w * h, s = this.r() * 99, tam = Math.sqrt(ar), H_ = (o.huecos || []).map(k => k.map(q => [q[0], -q[1]])), a = o.a ?? 1, luz = o.luz || this.E.luz || [-.5, .8], som = o.sombra ?? .35;
    const tr = (o.tiembla ?? 1) * { acuarela: 1.5, tinta: 1.8, papel: .5, gouache: .7 }[this.est] * clamp(tam / 60, .25, 2), paso = clamp(tam / 14, 3, 22), wb = (Q, k = 1, e = 0) => wob(Q, tr * k, s + e, tam > 250 ? .012 : .045, true, paso), C = pPolys([wb(P), ...H_]), re = H_.length ? 'evenodd' : 'nonzero';
    const gl_ = (k0, k1, f = 1) => { const x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2, d = [luz[0] * w / 2, -luz[1] * h / 2], q = g.createLinearGradient(x + d[0], y + d[1], x - d[0], y - d[1]); q.addColorStop(0, cssc(shc(c, k0), f)); q.addColorStop(1, cssc(shc(c, k1), f)); return q; };
    const fun = o.funde && this.est !== 'papel' ? (k, f) => { const q = g.createLinearGradient(0, b[1], 0, b[3]); q.addColorStop(0, cssc(k, f)); q.addColorStop(clamp(1 - o.funde), cssc(k, f)); q.addColorStop(1, cssc(k, 0)); return q; } : null;
    g.save(); g.globalAlpha = a;
    if (this.est === 'acuarela' || this.est === 'tinta') {
      const ti = this.est === 'tinta', pap = [255, 253, 247], K = ti ? 1 : .92; g.fillStyle = fun ? fun(this.E.tinte ? this.col(pap) : mixc(pap, c, .25), 1) : cssc(this.E.tinte ? this.col(pap) : pap); g.fill(C, re); g.globalCompositeOperation = 'multiply';
      g.globalAlpha = a * K; if (fun) { g.fillStyle = fun(c, .85); g.fill(C, re); } else { g.fillStyle = gl_(.12 + som * .25, -som * .45); g.fill(C, re); }
      if (ar > 90 && !o.plano) { const dx = N2(s, 1) * tr * 4, dy = N2(s, 2) * tr * 3; g.save(); g.clip(C, re); g.globalAlpha = a * .22; g.fillStyle = fun ? fun(c, 1) : cssc(c); g.fill(pPolys([wb(P.map(q => [q[0] + dx, q[1] + dy]), 1.8, 4)]));
        /* florescencias: el agua empuja el pigmento y deja un cerco */
        const n = ar > 1200 ? Math.min(7, 1 + ar / 26000 | 0) : 0; for (let i = 0; i < n; i++) { const x = lerp(b[0], b[2], this.r()), y = lerp(b[1], b[3], this.r()), R_ = Math.min(tam * .5, 190) * (.35 + this.r() * .8), q = wob(ellP(x, y, R_, R_ * .62, 26), R_ * .5, s + i * 7, 2.2 / R_, true, R_ / 5), F = pPolys([q]), cc = o.flor && i % 2 === 0 ? this.col(o.flor) : shc(c, i % 3 ? -.12 : .1); const rd = g.createRadialGradient(x, y, 0, x, y, R_ * 1.2); rd.addColorStop(0, cssc(cc, 0)); rd.addColorStop(.7, cssc(cc, .16)); rd.addColorStop(1, cssc(cc, .3)); if (fun) g.globalAlpha = a * .5 * clamp((b[3] - y) / h * 2); else g.globalAlpha = a * .8; g.fillStyle = rd; g.fill(F); g.globalAlpha *= .09; g.strokeStyle = cssc(shc(cc, -.25)); g.lineWidth = 1; g.stroke(F); }
        g.restore(); }
      if ((o.borde ?? 1) > 0 && !fun) { g.save(); g.clip(C, re); const e = (o.borde ?? 1) * a, k = clamp(tam / 90, .35, 1.5); g.strokeStyle = cssc(shc(c, -.4)); for (const [q, f] of [[7, .07], [3.4, .13], [1.3, .3]]) { g.globalAlpha = f * e; g.lineWidth = q * k * 2; g.stroke(C); } g.restore(); }
    } else if (this.est === 'papel') {
      const z = (o.alza ?? clamp(.35 + tam / 420, .35, 1.6)) * this.px, sc = this.E.tinte ? 'rgba(4,6,22,' : 'rgba(44,30,40,'; g.shadowColor = sc + '.42)'; g.shadowBlur = 11 * z; g.shadowOffsetX = -luz[0] * 7 * z; g.shadowOffsetY = Math.abs(luz[1]) * 8 * z; g.fillStyle = cssc(c); g.fill(C, re); g.shadowColor = sc + '.3)'; g.shadowBlur = 2.5 * z; g.shadowOffsetX *= .25; g.shadowOffsetY *= .25; g.fill(C, re); g.shadowColor = 'rgba(0,0,0,0)';
      g.save(); g.clip(C, re); g.fillStyle = gl_(.07, -.07); g.fill(C, re); g.lineWidth = 2.2; g.save(); g.translate(luz[0] * -1.1, 1.1); g.strokeStyle = `rgba(255,255,255,${(this.E.tinte ? .14 : .4) * (.2 + .8 * tono(c))})`; g.stroke(C); g.restore(); g.save(); g.translate(luz[0] * 1.1, -1.1); g.strokeStyle = 'rgba(30,16,20,.16)'; g.stroke(C); g.restore(); g.restore();
    } else {
      g.fillStyle = fun ? fun(c, 1) : cssc(c); g.fill(C, re);
      if (!o.plano && som > 0) { g.save(); g.clip(C, re); const grano = (cc, f, k0, k1) => { const q = this.px, tw = Math.min(2600, Math.ceil(w * q)), th = Math.min(2600, Math.ceil(h * q)); if (tw < 3 || th < 3) return; const m = mk(tw, th), x = m.getContext('2d'); x.fillStyle = x.createPattern(MATS.mota, 'repeat'); x.save(); x.scale(1.5, 1.5); x.fillRect(0, 0, tw, th); x.restore(); x.globalCompositeOperation = 'source-in'; x.fillStyle = cssc(cc); x.fillRect(0, 0, tw, th); x.globalCompositeOperation = 'destination-in'; const X = tw / 2, Y = th / 2, d = [luz[0] * tw / 2, -luz[1] * th / 2], gr = x.createLinearGradient(X + d[0] * f, Y + d[1] * f, X - d[0] * f, Y - d[1] * f); gr.addColorStop(k0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${k1})`); x.fillStyle = gr; x.fillRect(0, 0, tw, th); g.drawImage(m, b[0], b[1], w, h); };
        if (!fun) { grano(mixc(shc(c, -.42), [46, 30, 84], .22), 1, .3, clamp(som * 1.7)); grano(mixc(shc(c, .4), [255, 226, 170], .3), -1, .55, clamp(som * 1.3)); } g.restore(); }
    }
    g.restore(); return this;
  }
  /* pincelada: w = grosor, [w0, w1] (se afila) o función de 0…1. o: seco 0…1 (se rompe al final) · a · crudo · recta (sin suavizar) */
  trazo(pts, w, color, o = {}) {
    let P = pts.map(q => [q[0], -q[1]]); if (!o.recta && P.length > 2) P = curva(P, false, 6); const c = this.col(color, o.crudo), g = this.g, s = this.r() * 99, wf = typeof w === 'function' ? w : Array.isArray(w) ? u => lerp(w[0], w[1], u) : () => w, wm = Math.max(wf(0), wf(.5), wf(1)), a = o.a ?? 1; this.toca(P, wm + 14); g.save();
    if (this.est === 'papel') { const L = stripP(dens(P, 9, false), wf), z = (o.alza ?? .3) * this.px; g.globalAlpha = a; g.shadowColor = 'rgba(30,20,34,.4)'; g.shadowBlur = 5 * z; g.shadowOffsetY = 4 * z; g.fillStyle = cssc(c); g.fill(pPolys([L])); }
    else if (wm < 2.6) wcInk(g, P, wm, a * (this.est === 'gouache' ? 1 : .85), s, this.est === 'gouache' ? -1 : (o.seco ?? .1), c);
    else { const D = dens(P, clamp(wm * .5, 2, 9), false), n = D.length - 1 || 1, W_ = u => wf(u) * (1 + N2(u * 9 + s, s) * .28), seco = this.est === 'gouache' ? .15 : o.seco ?? .35; g.globalAlpha = a * (this.est === 'acuarela' ? .88 : .94); g.fillStyle = cssc(c); g.fill(pPolys([stripP(D, W_)]));
      /* cerdas: vetas claras y oscuras a lo largo, que se abren al final */
      const nb = Math.min(14, 3 + wm / 3 | 0); g.lineCap = 'round'; for (let k = 0; k < nb; k++) { const f = (k + .5) / nb - .5; g.lineWidth = wm / nb * .8; g.strokeStyle = cssc(shc(c, k % 2 ? -.22 : .2), .4); g.beginPath(); let pen = false; for (let i = 0; i <= n; i++) { const u = i / n, q = D[i], d = nrm2(sub(D[Math.min(n, i + 1)], D[Math.max(0, i - 1)])), ww = W_(u) * f * .86, on = N2(i * .1 + k * 9, s + k) * .5 + .5 > .3 + seco * u * .5; if (on) { const X = q[0] - d[1] * ww, Y = q[1] + d[0] * ww; pen ? g.lineTo(X, Y) : g.moveTo(X, Y); pen = true; } else pen = false; } g.stroke(); } }
    g.restore(); return this;
  }
  /* banda de niebla o de luz que nace y muere en 0 (de y0 a y1, todo el ancho) */
  velo(y0, y1, color, a = .6) { const g = this.g, c = this.col(color); this.toca([[this.x0, -y1], [this.x1, -y0]]); g.save(); if (this.est === 'papel') { const P = []; for (let x = this.x0 - 40; x <= this.x1 + 40; x += 60) P.push([x, (y0 + y1) / 2 + N2(x * .004, y0) * (y1 - y0)]); this.forma([...P, [this.x1 + 40, y0 - 40], [this.x0 - 40, y0 - 40]], color, { a: a * .7, curva: false }); } else { const w = 220, k = 48, m = mk(w, k), x = m.getContext('2d'), I = x.createImageData(w, k), an = this.x1 - this.x0; for (let j = 0; j < k; j++) for (let i = 0; i < w; i++) { const X = this.x0 + an * i / w, v = clamp(j / (k - 1) + N2(X * .0035 + y0, 3) * .22), o = (j * w + i) * 4; I.data[o] = c[0]; I.data[o + 1] = c[1]; I.data[o + 2] = c[2]; I.data[o + 3] = 255 * a * Math.pow(Math.sin(v * PI), 1.5) * clamp(.8 + .5 * FBM(X * .004, j * .09 + y0, 3)); } x.putImageData(I, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(m, this.x0, -y1, an, y1 - y0); } g.restore(); return this; }
  /* algo que da luz (ventana, farol, brasa): no lo apaga la noche ni el aire. pts o {x, y, r}. halo = radio del resplandor */
  brilla(q, color = [255, 206, 120], o = {}) {
    if (!this.L) { this.L = spr(this.S.box, this.px * .5); } const g = this.L.g, c = rgb(color), pts = Array.isArray(q) ? q : ellP(q.x, q.y, q.r, q.r, 18), P = pts.map(k => [k[0], -k[1]]), b = this.toca(P, 10 + (o.halo ?? 40)), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2, h = o.halo ?? 40; g.save();
    if (h) { const R_ = Math.max(b[2] - b[0], b[3] - b[1]) / 2 + h, rd = g.createRadialGradient(x, y, 0, x, y, R_); rd.addColorStop(0, cssc(c, .5 * (o.k ?? 1))); rd.addColorStop(.35, cssc(c, .18 * (o.k ?? 1))); rd.addColorStop(1, cssc(c, 0)); g.fillStyle = rd; g.fillRect(x - R_, y - R_, R_ * 2, R_ * 2); }
    g.fillStyle = cssc(mixc(c, [255, 252, 236], .35)); g.fill(pPolys([wob(P, .6, x, .1, true, 5)])); g.restore(); return this;
  }
  /* pieza suelta que se mueve con el viento (o con mueve(t) → {dx, dy, giro, esc}): se pinta aparte, con su pie en (x, y).  caja = [izq, abajo, der, arriba] relativa al pie */
  suelta(x, y, caja, pinta, o = {}) { const q = new Pincel(this.E, this.prof, caja, this.px, Math.abs(x * 7 + y) + 3 | 0); pinta(q); q.acaba(); this.sueltas.push({ x, y, S: q.S, L: q.L, mece: o.mece ?? 1, mueve: o.mueve, fase: hsh(x, y) * 9 }); return this; }
  /* textura general de la capa, recorte de lo vacío y desenfoque */
  acaba(blur = 0) {
    const { S, g } = this, c = S.c; if (this.est === 'acuarela' || this.est === 'tinta') { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = this.E.tinte ? .6 : 1; g.fillStyle = g.createPattern(MATS.gra, 'repeat'); g.fillRect(0, 0, c.width, c.height); g.restore(); }
    else { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = this.est === 'papel' ? 1 : .4; g.fillStyle = g.createPattern(MATS.fib, 'repeat'); g.fillRect(0, 0, c.width, c.height); g.restore(); }
    for (const Z of [S, this.L]) { if (!Z) continue; const b = Z.box, B = this.bb, q = [Math.max(b[0], B[0] - blur * 2), Math.max(b[1], B[1] - blur * 2), Math.min(b[2], B[2] + blur * 2), Math.min(b[3], B[3] + blur * 2)]; if (q[2] <= q[0] || q[3] <= q[1]) { Z.vacio = true; continue; } if (blur || (q[2] - q[0]) * (q[3] - q[1]) < .8 * (b[2] - b[0]) * (b[3] - b[1])) { const n = spr(q, Z.d), x = n.g; x.setTransform(1, 0, 0, 1, 0, 0); if (blur) x.filter = `blur(${(blur * Z.d).toFixed(1)}px)`; x.drawImage(Z.c, (b[0] - q[0]) * Z.d, (b[1] - q[1]) * Z.d); Z.c.width = 1; Z.c = n.c; Z.box = q; } }
    return this;
  }
}
/* prepara una escena en un estilo (se llama solo al cargar) */
function montaEscena(E, est, cerca) {
  const id = est || E.estilo, kv = id + (cerca ? ' de cerca' : ''); if (E.versiones[kv]) return E.versiones[kv]; if (!PAPEL_[id]) throw new Error(`estilo «${id}» no existe: ${Object.keys(PAPEL_).join(', ')}`);
  const V = { ...E, estilo: id, ...(E.porEstilo && E.porEstilo[id]), estilo: id, base: E, lista: [], alturas: {} }; pigmentos();
  V.capas.forEach(([prof, pinta, o = {}], i) => { if (typeof pinta !== 'function') throw new Error(`escena ${E.id}, capa ${i}: se espera [profundidad, p => …]`); const { B } = alcance(E, prof), { B: C, s } = cerca ? alcance(E, prof, true) : alcance(E, prof), q = U * s * (CALQ[CAL] ?? 1), px = Math.min(q, Math.sqrt(9e6 / ((C[2] - C[0]) * (C[3] - C[1])))), P = new Pincel(V, prof, B, px, i * 31 + 7, C); try { pinta(P); } catch (e) { e.message = `escena «${E.id}», capa ${i} (prof ${prof}): ${e.message}`; throw e; } const f = V.foco, bl = o.blur ?? (f ? Math.abs(prof - (f.prof ?? 1)) * (f.k ?? 6) : 0); P.acaba(bl > .6 ? bl : 0); V.lista.push({ prof, S: P.S, L: P.L, sueltas: P.sueltas, i }); if (P.altura && V.alturas[prof] === undefined) V.alturas[prof] = P.altura; });
  V.lista.sort((a, b) => a.prof - b.prof || a.i - b.i); return E.versiones[kv] = V;
}
const CALQ = { alta: 1, media: .7, baja: .45 }; let CAL = 'alta';
/* viento en un punto: ráfagas que cruzan la pantalla, −0,3…1,3 */
const viento = (t, x = 0) => .45 + .4 * Math.sin(t * .9 - x * .004) + .25 * Math.sin(t * 2.3 - x * .009 + 1) + .12 * Math.sin(t * 5.1 - x * .02);
