/* =====================================================================
   2.5D · PAPEL. Lo dibujado en píxeles (personajes y cosas) es una lámina de cartón de verdad dentro del mundo 3D: tiene canto, da sombra,
   recibe la luz y se da la vuelta como un naipe. El suelo, las casas y el agua son geometría.
   En monta(p): p.cosa('arbol', {en:[x, z], …}) · p.casa({en:[x, z], ancho, alto, fondo, …}) · p.fondo('montes', {z, alto, ancho, color})
   En vivo(t, D): D.actor(id, {…ruta(…), f}) · D.cosa('farol', {en, giro, alabeo, esc, id})
   ===================================================================== */
/* acabado de la variante: limpio, sin grano de papel, con un poco de viñeta (los demás siguen: FILM.acabado = 'cine'…) */
ACABADOS.recorte = { expo: .94, flor: .35, ao: .95, vin: .3, papel: 0, grano: 0, sat: 1.1, cont: .1, tinta: 0, tono: [1, 1, 1] }; ACABADO0 = 'recorte';
const CANTO = { relleno: .045, grosor: 2.2, color: [238, 228, 206] };
/* lo que M.* (20_pixel.js) entrega al motor: un material 3D */
function creaMat(T, o = {}) { const { n, c, contraste, fuerza, cm, ...r } = o, m = material(T, { color: [226, 226, 226], ...r }); m.brilloC = T.brillo || null; return m; }
M.agua = (o = {}) => agua({ c: [30, 84, 104], claro: [104, 178, 176], ola: .7, ...o });
const matCanto = (() => { let m; return () => m || (m = liso([255, 255, 255], { rug: 1, brillo: .1, suave: .5, canto: true })); })();
const HOJAS = new WeakMap();
/* lámina de una pieza o cuadro medido {c, cell, pie, caja, brillo} → Pieza 3D (una vez). o.grosor cm · o.sombra */
function lamina(q, o = {}) {
  let P = HOJAS.get(q); if (P) return P; const g2 = (o.grosor ?? CANTO.grosor) / 2, w = q.c.width, h = q.c.height, k = q.cell, x0 = -q.pie[0] * k, y1 = q.pie[1] * k, x1 = x0 + w * k, y0 = y1 - h * k, T = c => { const n = w * h > 90000 ? 1 : w * h > 20000 ? 2 : 4; return { c: grande(c, n), w: w * k, h: h * k }; };
  const m = material(T(q.c), { alfa: 'corte', corte: .5, color: [226, 226, 226], rug: 1, brillo: .1, suave: .75, emite: [255, 255, 255], emiteK: CANTO.relleno, repite: false, sombra: o.sombra ?? true }), uv = [[0, 0], [w * k, 0], [w * k, h * k], [0, h * k]], Q = z => [[x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z]];
  P = pieza(p => { p.pinta({ mat: m }, g => { g.quad(Q(-g2), [0, 0, -1], uv); g.quad(Q(g2), [0, 0, 1], uv); });
    if (q.brillo) p.pinta({ mat: material(T(q.brillo), { alfa: 'corte', corte: .5, color: [0, 0, 0], emite: [255, 255, 255], emiteK: o.brilloK ?? 2.4, sombra: false, repite: false }) }, g => { g.quad(Q(-g2 - .25), [0, 0, -1], uv); g.quad(Q(g2 + .25), [0, 0, 1], uv); });
    if (g2 > .1 && w * h < 60000) { const d = q.c.getContext('2d').getImageData(0, 0, w, h).data, L = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 40, X = x => x0 + x * k, Y = y => y1 - y * k, U0 = [[0, 0], [0, 0], [0, 0], [0, 0]], c = o.canto || CANTO.color;
      p.pinta({ mat: matCanto() }, g => { for (const s of [0, 1]) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = X_ => L(X_, y) && !L(X_, y + (s ? 1 : -1)); if (!v(x) || v(x - 1)) continue; let e = x; while (v(e + 1)) e++; const yy = Y(y + s); g.quad([[X(x), yy, -g2], [X(e + 1), yy, -g2], [X(e + 1), yy, g2], [X(x), yy, g2]], [0, s ? -1 : 1, 0], U0, c); }
        for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const v = Y_ => L(x, Y_) && !L(x + (s ? 1 : -1), Y_); if (!v(y) || v(y - 1)) continue; let e = y; while (v(e + 1)) e++; const xx = X(x + s); g.quad([[xx, Y(y), -g2], [xx, Y(e + 1), -g2], [xx, Y(e + 1), g2], [xx, Y(y), g2]], [s ? 1 : -1, 0, 0], U0, c); } } }); } });
  P.alto = q.caja[3]; HOJAS.set(q, P); return P;
}
const en3 = (e, y = 0) => e.length === 2 ? [e[0], y, e[1]] : e, cosaODe = (q, o) => typeof q === 'string' ? cosaDe(q, o) : q;
Object.assign(Pieza.prototype, {
  /* solo para compartir escenas con Almagre 2D: aquí el cielo se ajusta en luz(t) */
  cielo() { return this; },
  /* recorte de cartón quieto: nombre de COSAS o tu pieza (new Px…acaba()). {en:[x, z] o [x, y, z], giro, esc, id, cruz: true (dos láminas en cruz: se ve desde cualquier lado) + las opciones de la cosa} */
  cosa(nm, o = {}) { const L = lamina(cosaODe(nm, o), { grosor: o.grosor, sombra: o.sombra }), e = en3(o.en || [0, 0, 0], o.y ?? 0), copia = g => this.en({ en: e, giro: (o.giro || 0) + g, esc: o.esc, id: o.id }, s => { for (const [mat, q] of L.G) s.pinta({ mat }, t => { for (const k of ['p', 'n', 't', 'c', 'i']) t[k] = q[k].slice(); }); }); copia(0); if (o.cruz) copia(90); return this; },
  /* silueta de lejos: 'montes' | 'bosque' | 'ciudad'. {x: 0, z, y: 0, ancho, alto, color, cell, nieve, luces} No da sombra. Se repite en espejo a los lados (solo: true lo evita) */
  fondo(nm, o = {}) { const { x = 0, y = 0, z = 4000, ...r } = o, q = cosaDe(nm, r), an = (q.c.width - 1) * q.cell; for (const k of o.solo ? [0] : [-1, 0, 1]) this.cosa(q, { en: [x + k * an, y, z + Math.abs(k)], giro: k * 180, grosor: 0, sombra: false }); return this; },
  /* casa: {en:[x, z] (centro de la FACHADA, al pie), ancho, alto, fondo, giro, pared, tejado:[r,g,b] (false: azotea), filas, cols, puerta: columna o false, luz, toldo, ladrillo, id} */
  casa(o) { const { en, giro, id, tejado = o.nieve ? [222, 230, 244] : [176, 84, 60], fondo = 260, ancho: w = 320, alto: h = 280, ...r } = o, F = M.fachada({ w, h, ...r }), lado = r.ladrillo ? M.ladrillo({ c: r.pared }) : M.yeso({ c: r.pared || [214, 178, 134] }), e = en3(en, o.y ?? 0);
    return this.en({ en: e, giro, id }, p => { p.caja({ x: [-w / 2, w / 2], y: [0, h], z: [0, fondo], mat: lado, bisel: 0, ajusta: false, caras: { frente: false, abajo: false } }); const Q = (z, m) => p.pinta({ mat: m }, g => g.quad([[-w / 2, h, z], [w / 2, h, z], [w / 2, 0, z], [-w / 2, 0, z]], [0, 0, -1], [[0, 0], [w, 0], [w, h], [0, h]])); Q(0, F);
      if (F.brilloC) { if (!F.mB) F.mB = material({ c: F.brilloC, w, h }, { alfa: 'corte', corte: .5, color: [0, 0, 0], emite: [255, 255, 255], emiteK: 1.6, sombra: false, repite: false }); Q(-.5, F.mB); }
      if (tejado) { const a = 22, hr = Math.min(fondo, w) * .42, zm = fondo / 2, t = M.teja({ c: tejado, doble: true }), l = Math.hypot(zm + a, hr); p.pinta({ mat: t }, g => { const N = v3.uni([0, zm, -hr]), M_ = v3.uni([0, zm, hr]), q = w / 2 + a, y = h - hr * a / zm, uv = [[0, 0], [q * 2, 0], [q * 2, l], [0, l]]; g.quad([[-q, h + hr, zm], [q, h + hr, zm], [q, y, -a], [-q, y, -a]], N, uv); g.quad([[-q, h + hr, zm], [q, h + hr, zm], [q, y, fondo + a], [-q, y, fondo + a]], M_, uv); });
        p.pinta({ mat: liso(shc(tejado, -.35), { doble: true }) }, g => { const q = w / 2 + a, y = h - hr * a / zm; for (const s of [-q, q]) { g.quad([[s, h + hr, zm], [s, y, -a], [s, y - 9, -a], [s, h + hr - 9, zm]], [s > 0 ? 1 : -1, 0, 0], uv0); g.quad([[s, h + hr, zm], [s, y, fondo + a], [s, y - 9, fondo + a], [s, h + hr - 9, zm]], [s > 0 ? 1 : -1, 0, 0], uv0); } g.quad([[-q, y, -a], [q, y, -a], [q, y - 9, -a], [-q, y - 9, -a]], [0, 0, -1], uv0); });
        p.pinta({ mat: lado }, g => { for (const s of [-1, 1]) { const x = s * w / 2, n = [s, 0, 0], k = [g.v([x, h, 0], n, [0, 0]), g.v([x, h, fondo], n, [fondo, 0]), g.v([x, h + hr, zm], n, [zm, -hr])]; g.tri(...k); } }); }
      else p.caja({ x: [-w / 2 - 4, w / 2 + 4], y: [h, h + 22], z: [-4, fondo], mat: lado, bisel: 0 }); }); },
});
/* la noche de cartón se ve: más luz de cielo y de luna que en Almagre 3D (o.ambiente la sigue multiplicando). La niebla, con la misma k que en Almagre 2D */
const horaLuz3D = horaLuz; horaLuz = (h, o = {}) => { const L = horaLuz3D(h, o), n = cieloHora(h).night; L.ambiente = (o.ambiente ?? .75) * (1 + 6.4 * n); L.sol.k *= 1 + 4 * n; if (L.niebla) L.niebla = { ...L.niebla, k: (L.niebla.k ?? .3) * .4 }; return L; };
const uv0 = [[0, 0], [1, 0], [1, 1], [0, 1]];
/* hacia dónde mira la lámina para verse de frente, sin pasar de ±o.abanico grados (38): se nota que es papel y su sombra no se descoloca */
function giroPapel(e, o) { const c = typeof CAMU !== 'undefined' && CAMU; if (!c || o.fijo) return 0; const a = Math.atan2(e[0] - c.ojo[0], e[2] - c.ojo[2]) / RAD, m = o.abanico ?? 38; return clamp(a, -m, m); }
EXTRA_D.push((E, t, R_, mete, D) => ({
  /* personaje: {en, giro, anda, rec, corre, vuelta (lo da ruta), f: postura, desde, esc, id, oculto, vuela, alabeo, inclina (90: tendido hacia el fondo), fijo: true (no se orienta a la cámara), abanico, grosor} */
  actor(id, o = {}) {
    if (o.oculto) return D; let e = o.en || [0, 0, 0]; const nom = o.id || id, esc = o.esc ?? 1; if (e.length === 2) e = [e[0], Math.max(0, E.q.altura(e[0], e[1], o.yMax ?? 200)), e[1]]; const f = boca(id, nom, t, postura(id, o, t)), q = cuadro(id, f), P = lamina(q, o), g0 = giroPapel(e, o), v = vuelta(o, 0), an = o.anda && !o.vuela, pa = (o.rec || 0) / (altoDe(id) * .42), y = e[1] - q.caja[1] * 0 + (an ? Math.abs(Math.sin(pa * PI)) * 1.6 : 0);
    mete(P, m4.pon({ en: [e[0], y, e[2]], giro: g0 + Math.acos(clamp(v, -1, 1)) / RAD, alabeo: (o.alabeo || 0) + (an ? Math.sin(pa * PI) * 1.6 : 0), inclina: o.inclina, esc }), nom); const b = q.caja, w = Math.max(Math.abs(b[0]), Math.abs(b[2])) * esc;
    R_.actores.push({ id: nom, quien: id, en: e, giro: o.giro || 0, alto: b[3] * esc, B: [e[0] - w, e[1] + Math.max(0, b[1]) * esc, e[2] - 3, e[0] + w, e[1] + b[3] * esc, e[2] + 3], vuela: !!o.vuela }); return D; },
  /* lámina que se mueve: D.cosa('nube', {en:[x, y, z], giro, alabeo, esc, id, …}) */
  cosa(nm, o = {}) { const e = en3(o.en || [0, 0, 0], o.y ?? 0); return D.pon(lamina(cosaODe(nm, o), o), { en: e, giro: o.giro, alabeo: o.alabeo, inclina: o.inclina, esc: o.esc, id: o.id }); },
}));
/* los diálogos, en el material de cada personaje (05_bocadillos.js). FILM.cajas: true → la caja clásica de Almagre */
const usaBoc = () => typeof FILM === 'undefined' || !FILM.cajas;
HABLA.prep = D => usaBoc() ? bocPrep(revisaDialogos(D)) : dlgPrep(revisaDialogos(D)); HABLA.dibuja = (D, t, o) => usaBoc() ? bocDraw(D, t, o) : dlgDraw(D, t, o);
