/* =====================================================================
   2D · EL PLANO. Una escena 2D con profundidad de verdad: cada superficie es un plano colocado en un mundo en cm y se proyecta en perspectiva;
   los personajes y las cosas son sprites. Mismas medidas y mismos nombres que Almagre 2.5D y 3D: x derecha · y ARRIBA (suelo 0) · z hacia el fondo.
     escena('plaza', { monta(p) {lo quieto}, luz: t => horaLuz(19, {focos}), vivo(t, D) {lo que se mueve} })
   En monta(p): p.cielo · p.fondo · p.suelo · p.muro · p.caja · p.casa · p.cosa · p.panel · p.en
   La cámara mira siempre de frente ({ojo, mira, fov}): si «mira» no está delante del ojo, el cuadro se desplaza (como una cámara de fuelle), nunca gira.
   ===================================================================== */
const ESCENAS = {}, escena = (id, o) => ESCENAS[id] = { id, luz: () => horaLuz(12), monta() { }, vivo() { }, ...o };
/* textura de M.* : {c lienzo, w, h cm, …opciones}. En píxel se guarda a un punto por píxel y se amplía sin suavizar */
function creaMat(T, o = {}) { return { ...o, c: T.px || T.c, w: T.w, h: T.h, fino: !T.px, brilloC: T.brillo || null, repite: o.repite !== false }; }
M.agua = (o = {}) => ({ agua: true, color: [44, 104, 128], claro: [150, 214, 214], espejo: .62, ola: 1, ...o });
/* repite un material hasta cubrir w × h cm (huecos: [{u, y}] recortados). En caché dentro de la escena */
function cubre(m, w, h, huecos) {
  const k = m.c.width / m.w, e = Math.min(1, 4096 / (Math.max(w, h) * k)), c = mk(Math.max(1, Math.round(w * k * e)), Math.max(1, Math.round(h * k * e))), g = c.getContext('2d'); g.imageSmoothingEnabled = m.fino; g.scale(e, e);
  if (!m.repite) g.drawImage(m.c, 0, 0, w * k, h * k); else { const tw = m.c.width, th = m.c.height; for (let j = 0; j * th < h * k; j++) for (let i = 0; i * tw < w * k; i++) { g.save(); g.translate(i * tw + (i & 1 ? tw : 0), j * th + (j & 1 ? th : 0)); g.scale(i & 1 ? -1 : 1, j & 1 ? -1 : 1); g.drawImage(m.c, 0, 0); g.restore(); } }
  for (const q of huecos || []) g.clearRect(q.u[0] * k, (h - q.y[1]) * k, (q.u[1] - q.u[0]) * k, (q.y[1] - q.y[0]) * k); return { c, w, h, fino: m.fino, k };
}
const plano3 = (T, k) => { if (!k) return T; const c = mk(T.c.width, T.c.height), g = c.getContext('2d'); g.drawImage(T.c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = k > 0 ? `rgba(255,240,206,${k})` : `rgba(24,20,50,${-k})`; g.fillRect(0, 0, c.width, c.height); return { ...T, c }; };
const en2 = (e, y = 0) => e.length === 2 ? [e[0], y, e[1]] : e;
class Plano {
  constructor(f) { this.L = []; this.suelos = []; this.objs = []; this.d = [0, 0, 0]; this.idn = null; this.mira = []; if (f) f(this); }
  /* capa: 0 fondo · 1 suelos · 2 por profundidad */
  mete(q) { if (this.idn && !q.id) q.id = this.idn; q.n = this.L.length; this.L.push(q); return this; }
  /* grupo desplazado: p.en({en:[x, y, z], id}, p => {…}) */
  en(o, f) { const d = this.d, i = this.idn, e = en2(o.en || [0, 0, 0]); this.d = [d[0] + e[0], d[1] + e[1], d[2] + e[2]]; if (o.id) this.idn = o.id; f(this); this.d = d; this.idn = i; return this; }
  /* el cielo sale solo de la hora de luz(t). Aquí se afina: {nubes: 5, estrellas, astro: false, cm: tamaño del píxel, arriba, abajo (colores fijos)} */
  cielo(o = {}) { this.cie = o; return this; }
  /* silueta de lejos: 'montes' | 'bosque' | 'ciudad'. {x: 0, z: 4000, y: 0, ancho, alto, color, cell, nieve, luces}. Se repite en espejo a los lados para que nunca se acabe (solo: true lo evita) */
  fondo(nm, o = {}) { const { x = 0, y = 0, z = 4000, ...r } = o, [a, b, c] = this.d; const q = cosaDe(nm, r), an = (q.c.width - 1) * q.cell; for (const k of o.solo ? [0] : [-1, 1, 0]) this.mete({ tipo: 'cosa', q, en: [x + a + k * an, y + b, z + c], espejo: k !== 0, capa: 0, z: z + c }); return this; }
  /* suelo, techo (abajo: true) o plataforma: {x:[a, b], z:[a, b], y: 0, mat}. mat: M.agua() refleja lo que tiene detrás */
  suelo(o) { const [a, b, c] = this.d, x = o.x.map(v => v + a), z = o.z.map(v => v + c), y = (o.y || 0) + b, m = o.mat || M.liso(); if (!o.abajo && !m.agua) this.suelos.push({ x, z, y }); return this.mete({ tipo: m.agua ? 'agua' : 'suelo', x, z, y, m, capa: 1, z0: z[1], abajo: o.abajo, tono: o.tono }); }
  /* pared vertical de (x, z) a (x, z): {de, a, alto, y: 0, mat, huecos: [{u:[desde, hasta], y:[abajo, arriba]}], tono: −1…1, id}. Se dibuja lo que haya detrás del hueco */
  muro(o) { const [a, b, c] = this.d; let p = [o.de[0] + a, o.de[1] + c], q = [o.a[0] + a, o.a[1] + c], H_ = o.huecos || [], L = Math.hypot(q[0] - p[0], q[1] - p[1]); const inv = Math.abs(p[1] - q[1]) < 1 ? q[0] < p[0] : false; if (inv) { [p, q] = [q, p]; H_ = H_.map(h => ({ ...h, u: [L - h.u[1], L - h.u[0]] })); }
    const lado = Math.abs(p[0] - q[0]) < Math.abs(p[1] - q[1]); return this.mete({ tipo: 'muro', a: p, b: q, y: (o.y || 0) + b, h: o.alto, L, m: o.mat || M.yeso(), huecos: H_, tono: o.tono ?? (lado ? -.16 : 0), capa: 2, z: o.prof ?? Math.max(p[1], q[1]) + .5, id: o.id, grosor: o.grosor ?? 14 }); }
  /* caja: {x, y, z: [a, b]} o {en:[x, yBase, z] centro, tam:[ancho, alto, fondo]}, mat, caras: {arriba, frente}: otro material para esas caras, id. Se puede pisar */
  caja(o) { const [a, b, c] = this.d, e = o.en && en2(o.en), t = o.tam, x = (o.x || [e[0] - t[0] / 2, e[0] + t[0] / 2]).map(v => v + a), y = (o.y || [e[1], e[1] + t[1]]).map(v => v + b), z = (o.z || [e[2] - t[2] / 2, e[2] + t[2] / 2]).map(v => v + c), q = { tipo: 'caja', x, y, z3: z, m: o.mat || M.madera(), techo: (o.caras || {}).arriba, frente: (o.caras || {}).frente, capa: 2, z: z[0], id: o.id }; this.suelos.push({ x, z, y: y[1], caja: q }); if (o.id || this.idn) this.objs.push({ id: o.id || this.idn, B: [x[0], y[0], z[0], x[1], y[1], z[1]] }); return this.mete(q); }
  /* pieza dibujada, quieta: nombre de COSAS o new Px(…)…acaba(). {en:[x, z] o [x, y, z], esc, espejo, mece: 0…1 (se mueve con el viento), id + opciones de la cosa} */
  cosa(nm, o = {}) { const e = en2(o.en || [0, 0], o.y || 0), [a, b, c] = this.d, q = typeof nm === 'string' ? cosaDe(nm, o) : nm; return this.mete({ tipo: 'cosa', q, en: [e[0] + a, e[1] + b, e[2] + c], esc: o.esc ?? 1, espejo: o.espejo, mece: o.mece, sombra: o.sombra ?? (nm === 'hierba' ? false : undefined), capa: 2, z: e[2] + c, id: o.id }); }
  /* cuadro, cartel o ventana pegados a un plano que mira a la cámara: p.panel({en:[x, yBase, z], tam:[w, h], mat}) */
  panel(o) { const e = en2(o.en), [a, b, c] = this.d, w = o.tam[0]; return this.mete({ tipo: 'muro', a: [e[0] + a - w / 2, e[2] + c], b: [e[0] + a + w / 2, e[2] + c], y: e[1] + b, h: o.tam[1], L: w, m: o.mat, huecos: [], tono: 0, capa: 2, z: e[2] + c - .5, id: o.id, grosor: 0, pegado: true }); }
  /* casa: {en:[x, z] (centro de la fachada, al pie), ancho, alto, fondo, pared, tejado:[r, g, b] o false, filas, cols, puerta, luz, toldo, ladrillo, id} */
  casa(o) { const { en, id, tejado = o.nieve ? [222, 230, 244] : [176, 84, 60], fondo = 260, ancho: w = 320, alto: h = 280, giro, ...r } = o, e = en2(en, o.y || 0), [a, b, c] = this.d, x = [e[0] + a - w / 2, e[0] + a + w / 2], z = [e[2] + c, e[2] + c + fondo], y = [e[1] + b, e[1] + b + h]; if (id) this.objs.push({ id, B: [x[0], y[0], z[0], x[1], y[1], z[1]] });
    return this.mete({ tipo: 'caja', x, y, z3: z, m: r.ladrillo ? M.ladrillo({ c: r.pared }) : M.yeso({ c: r.pared || [214, 178, 134] }), frente: M.fachada({ w, h, ...r }), tejado: tejado && M.teja({ c: tejado }), tejC: tejado, capa: 2, z: z[0], id }); }
  /* altura del suelo o del mueble más alto bajo (x, z) sin pasar de yMax; −1e9 si no hay */
  altura(x, z, yMax = 1e9) { let b = -1e9; for (const s of this.suelos) if (x >= s.x[0] && x <= s.x[1] && z >= s.z[0] && z <= s.z[1] && s.y <= yMax && s.y > b) b = s.y; return b; }
  /* orden de lo que está encima de una caja: después de ella y, entre lo que comparte caja, de lejos a cerca */
  encima_(c, z) { return c.z[0] - 3 + 2.8 * (z - c.z[0]) / Math.max(1, c.z[1] - c.z[0]); }
  caja_(x, z, y) { return this.suelos.find(s => s.caja && x >= s.x[0] && x <= s.x[1] && z >= s.z[0] && z <= s.z[1] && y >= s.y - 1); }
}
function montaEscena(E) { if (!E.q) { pigmentos(); E.q = new Plano(p => E.monta(p, E)); /* lo quieto que se apoya en una caja (una barandilla en su puente) se dibuja después de ella */ for (const q of E.q.L) if (q.tipo === 'cosa' && q.capa === 2 && q.en[1] > 4) { const c = E.q.suelos.find(s => s.caja && Math.abs(q.en[1] - s.y) < 8 && q.en[0] >= s.x[0] && q.en[0] <= s.x[1] && q.en[2] >= s.z[0] && q.en[2] <= s.z[1]); if (c) q.z = E.q.encima_(c, q.en[2]); } } return E; }
/* textura repetida de una cara, una vez */
function cara(q, k, m, w, h, H_, tono = 0, lado = false) { const C_ = q.T || (q.T = {}); if (C_[k]) return C_[k]; const T = plano3(cubre(m, w, h, H_), tono); if (lado && !T.fino) T.c = grande(T.c, T.c.width * T.c.height < 2e5 ? 4 : 2); return C_[k] = T; }
