/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · SEGUNDA VUELTA · 11_salto8.js · sufijo 8SK
   1 · ANIMACIONES NUEVAS DE SKI (en SKI.ANIM.tres4; U = de una vez, F = por fase o.u), para el salto final y la huelga:
       alzaGanga 14 UF (de la guardia: se recoge y la sube por encima de la cabeza) · enAlto 8×.1 (Ganga arriba, las piernas abiertas y la capa
       que el viento de abajo le levanta) · alViento 8×.11 (Ganga baja, a un lado, el mismo viento; para las frases) · tomaImpulso 8 UF (de
       alViento, se agacha, el brazo atrás) · saltaPie 12 UF (del impulso al vuelo: una rodilla delante, la otra pierna atrás, Ganga arriba) ·
       vuela 6×.09 (en el aire, a lo grande) · caeAbierto 8×.09 (cae con los brazos y las piernas abiertos y la capa arriba, como un paracaídas) ·
       caePicado 6×.08 (cae de punta, Ganga por delante) ·
       golpeaSuelo 8×.09 (huelga: sentado, golpea el suelo con el puño, y le duele) · huelgaTic / No / Pie / Pulgar / Abajo / Hombros / Mascara 8 (la
       huelga, un gesto por queja: el pie que da golpecitos, que no con la cabeza, enseña la bota, el pulgar hacia casa, el dedo al suelo, los hombros,
       se señala la máscara) · dedoUno 6 · cobra 6 (de pie: el precio)
   2 · LA LUZ: aire8SK(put_, t, z, x, alto, r, col, a) · un resplandor redondo pintado a la profundidad z, DETRÁS de quien habla: lo separa del fondo
       (SKI va de negro: sin algo claro detrás no se ve) · rayos8SK · rayos de luz que salen de un punto, en 2D · tinte8SK (velo de color, 'screen').
   Todo es función de t.
   ===================================================================== */
/* LA CAPA AL VIENTO: ski34CapaAgua con sube ≥ 2 es una capa larga que vuela entera: 2 = cuelga, 2,5 = horizontal hacia atrás, 3 = hacia arriba.
   Una cinta ancha que sale de los hombros, ondea (ag, 0…1) y acaba en jirones */
{ const c0 = ski34CapaAgua;
  ski34CapaAgua = function (ph = 0, ag = 0, sube = 0, corta = 0) { if (sube < 1.5) return c0(ph, ag, sube, corta);
    const g = skiBlank(), k0 = sube - 2, LG = 41, w2 = ag * 2 * Math.PI, dientes = [0, 3, 6, 1, 4, 0, 5, 2, 7, 1, 0, 4, 6, 1]; let cx = 20, cy = 23;
    for (let s = 0; s <= LG; s += .4) { const k = s / LG, base = lerp(.06, 3.0, k0), th = base * Math.min(1, .35 + k * 1.1) + (.2 + .32 * k) * Math.sin(w2 - s * .19);   /* el ángulo desde abajo: π/2 = hacia atrás, π = arriba */
      cx += -Math.sin(th) * .4; cy += Math.cos(th) * .4; const an = lerp(17, 25, Math.pow(k, .8)) * (1 - .18 * Math.sin(Math.min(1, k * 1.3) * Math.PI) * Math.min(1, k0 * 2)), nx = Math.cos(th), ny = Math.sin(th);
      for (let u = -an / 2; u <= an / 2; u += .4) { const kk = u + an / 2, di = dientes[Math.floor(kk * .55 + ag * 2) % dientes.length]; if (s > LG - di) continue;
        const x = Math.round(cx + nx * u), y = Math.round(cy + ny * u), fx = ((Math.floor(kk + 1.8 * Math.sin(s * .2 - w2)) % 5) + 5) % 5;
        let c = fx === 0 ? 'h' : fx === 1 ? 'j' : 'H'; if (kk < .9) c = 'J'; else if (kk > an - .9) c = 'h'; else if (s > LG - di - 1.4) c = 'h'; else if (k0 > .7 && kk > an * .3 && kk < an * .7 && s < 26) c = 'o';
        skiSet(g, x, y, c); } }
    return g; }; }
{ const r = Math.round, PI2 = Math.PI * 2, s_ = Math.sin, c_ = Math.cos;
  const ABRE = { cerca: [[17, 48], [13, 57], 'plano'], lejos: [[29, 47], [32, 56], 'plano'] };
  const GUA = { vaina: true, hx: 1, brazoDelante: true, bC: { el: [5, 4], ha: [10, 4], esp: 40 } };
  const AGA = { vaina: true, ...ABRE, dy: 4, hy: 2, hombros: 1, ojos: 'sarcasmo', brazoDelante: true, bC: { el: [-1, 6], ha: [4, 9], esp: -20 }, bL: { el: [2, 5], ha: [6, 6] } };
  const ALTO = { vaina: true, ...ABRE, dy: -1, hx: 1, hy: -2, hombros: -1, ojos: 'brillo', brazoDelante: true, bC: { el: [-5, -5], ha: [-4, -14], esp: 98 }, bL: { el: [3, 6], ha: [6, 10] } };
  const capas = (L, k0, k1) => L.map((f, i) => { const u = L.length > 1 ? i / (L.length - 1) : 0, k = k0 + (k1 - k0) * u; return k > .02 ? { ...f, capaSube: 2 + k, agua: (i % 8) / 8 } : f; });
  const viento = (n, k, f) => Array.from({ length: n }, (_, i) => { const a = i / n * PI2, q = f(a, i); return skiPunta4({ vaina: true, ...ABRE, capaSube: 2 + k + .06 * s_(a), agua: i / n, capa: i / n, ...q }); });
  const IMP = { vaina: true, dy: 9, hx: 3, hy: 2, hombros: 1, ojos: 'sarcasmo', brazoDelante: true, cerca: [[25, 51], [17, 58], 'plano'], lejos: [[33, 50], [28, 58], 'plano'], bC: { el: [-5, 4], ha: [-9, 8], esp: 200 }, bL: { el: [5, 4], ha: [10, 2] } };
  const EST = { vaina: true, dy: -6, hx: 2, hy: -1, hombros: -1, ojos: 'risa', brazoDelante: true, cerca: [[19, 45], [15, 54], 'punta'], lejos: [[31, 37], [33, 46], 'aire'], bC: { el: [-6, -3], ha: [-6, -12], esp: 110 }, bL: { el: [-4, 4], ha: [-8, 6] } };
  const VUE = { vaina: true, dy: -8, hx: 2, hy: -2, hombros: -1, ojos: 'risa', brazoDelante: true, cerca: [[14, 42], [5, 46], 'atras'], lejos: [[33, 34], [35, 43], 'aire'], bC: { el: [-6, -5], ha: [-5, -14], esp: 104 }, bL: { el: [-5, 2], ha: [-11, 2] } };
  const L = {
    alzaGanga: capas(skiInter4([[0, GUA], [.35, AGA], [.5, { ...AGA, ojos: 'brillo' }], [.85, ALTO], [1, ALTO]], 14), 0, .5),
    enAlto: viento(8, .5, a => ({ ...ALTO, hy: -2 + (s_(a) > .7 ? 1 : 0), bC: { el: [-5, -5], ha: [-4, -14], esp: 98 + 3 * s_(a) } })),
    alViento: viento(8, .4, (a, i) => ({ hx: 1, ojos: i === 6 ? 'parpadeo' : 'neutro', bC: { el: [-3, 5], ha: [-3, 11], esp: -118 + 3 * s_(a) }, bL: { el: [2, 6], ha: [4, 11] } })),
    tomaImpulso: capas(skiInter4([[0, { ...IMP, dy: 0, hy: 0, hx: 1, ...ABRE, bC: { el: [-3, 5], ha: [-3, 11], esp: 242 } }], [1, IMP]], 8), .4, .3),
    saltaPie: capas(skiInter4([[0, IMP], [.4, EST], [.75, VUE], [1, VUE]], 12), .3, .62),
    vuela: Array.from({ length: 6 }, (_, i) => { const a = i / 6 * PI2; return skiPunta4({ ...VUE, capa: i / 6, agua: i / 6, capaSube: 2.62 + .07 * s_(a), bajoSuelo: true, bL: { el: [-5, 2 + r(s_(a))], ha: [-11, 2 + r(2 * s_(a))] } }); }),
    caeAbierto: Array.from({ length: 8 }, (_, i) => { const a = i / 8 * PI2, s = s_(a), c = c_(a); return skiPunta4({ vaina: true, capa: i / 8, agua: i / 8, capaSube: 2.95 + .05 * s, bajoSuelo: true, dy: -4, hy: -1, ojos: 'risa', brazoDelante: true,
      cerca: [[13, 44 + r(s)], [7, 52 - r(1.5 * c)], 'aire'], lejos: [[32, 43 - r(s)], [38, 50 + r(1.5 * c)], 'aire'], bC: { el: [-6, -1 + r(c)], ha: [-12, -5 + r(2 * c)], esp: 150 + 8 * s }, bL: { el: [6, -2 - r(c)], ha: [12, -7 - r(2 * s)] } }); }),
    caePicado: Array.from({ length: 6 }, (_, i) => { const a = i / 6 * PI2, s = s_(a); return skiPunta4({ vaina: true, capa: i / 6, agua: i / 6, capaSube: 2.8 + .06 * s, bajoSuelo: true, dy: -4, hx: 2, hy: 1, ojos: 'brillo', brazoDelante: true,
      cerca: [[14, 43 + r(s)], [6, 47], 'atras'], lejos: [[24, 44], [17, 50 + r(s)], 'aire'], bC: { el: [6, 3], ha: [12, 6], esp: -38 + 3 * s }, bL: { el: [-4, -3], ha: [-9, -6 + r(s)] } }); }),
    golpeaSuelo: [[0, 0], [-5, 0], [-9, 0], [-9, 0], [4, 1], [6, 2], [5, 1], [1, 0]].map(([h, k], i) => ({ manosLibres: true, dy: 21, capa: 0, brazoDelante: true, hx: k ? 1 : -1, hy: k ? 1 : -1, hombros: k ? 1 : 0, ojos: k ? 'dolor' : 'sarcasmo',
      cerca: [[29, 53], [39, 56], 'aire'], lejos: [[34, 57], [43, 58], 'punta'], bC: { el: [k ? 5 : 4, k ? 6 : 1], ha: [k ? 16 : 15, k ? 11 + h / 2 : h - 1].map(Math.round) }, bL: { el: [-2, 6], ha: [-9, 3] }, ...(i === 5 ? { fx: ['polvo'], polvo: [[36, 58], [29, 59]] } : {}) })) };
  /* LA HUELGA, SENTADO: cada queja con su gesto (la misma postura de 'huelga', para que case al cortar) */
  const HG = (o = {}) => ({ manosLibres: true, dy: 21, capa: 0, brazoDelante: true, hx: -1, hy: -1, ojos: 'sarcasmo', cerca: [[29, 53], [39, 56], 'aire'], lejos: [[34, 57], [43, 58], 'punta'], bC: { el: [1, 6], ha: [10, 3] }, bL: { el: [-2, 6], ha: [-9, 3] }, ...o });
  Object.assign(L, {
    huelgaTic: [0, 0, -2, -3, -2, 0, 0, 0].map((v, i) => HG({ cerca: [[29, 53], [39, 56 + v], 'aire'], ojos: i > 5 ? 'parpadeo' : 'sarcasmo', hy: v ? -2 : -1 })),
    huelgaNo: [-1, -3, -4, -2, 1, 2, 0, -1].map((h, i) => HG({ hx: h, hombros: i % 4 === 2 ? -1 : 0, ojos: i % 4 === 2 ? 'parpadeo' : 'sarcasmo' })),
    huelgaPie: [[0, 0], [3, 6], [6, 13], [7, 16], [7, 15], [6, 17], [7, 15], [6, 16]].map(([a, b], i) => HG({ hx: i > 1 ? 1 : -1, ojos: i > 1 ? 'alarma' : 'sarcasmo', cerca: [[29 + r(a * .3), 53 - r(b * .45)], [39 + r(a * .4), 56 - b], 'aire'], bC: { el: i > 1 ? [5, 4] : [2, 6], ha: i > 1 ? [12, 1 + (i % 2)] : [10, 3] } })),
    huelgaPulgar: [0, .5, 1, 1, .8, 1, .8, 1].map((k, i) => HG({ hx: k > .5 ? 1 : -1, hy: -1, hombros: k > .5 ? -1 : 0, bC: { el: [r(lerp(1, -5, k)), r(lerp(6, 1, k))], ha: [r(lerp(10, -10, k)), r(lerp(3, -5, k))] } })),
    huelgaAbajo: [[8, 3], [11, -3], [13, -6], [15, 3], [17, 10], [17, 9], [16, 4], [17, 10]].map(([x, y], i) => HG({ hx: i > 2 ? 2 : 0, hy: i > 2 ? 1 : -1, ojos: i > 2 ? 'alarma' : 'sarcasmo', bC: { el: [5, i > 2 ? 5 : 1], ha: [x, y] } })),
    huelgaHombros: [0, .6, 1, 1, 1, 1, 1, .6].map((k, i) => HG({ hombros: k > .5 ? -2 : 0, hx: i > 3 ? -2 : 0, hy: k > .5 ? 0 : -1, ojos: i === 5 ? 'parpadeo' : 'sarcasmo', bC: { el: [r(lerp(1, 5, k)), r(lerp(6, 4, k))], ha: [r(lerp(10, 15, k)), r(lerp(3, -3, k))] }, bL: { el: [r(lerp(-2, -7, k)), r(lerp(6, 4, k))], ha: [r(lerp(-9, -15, k)), r(lerp(3, -3, k))] } })),
    huelgaMascara: [0, .5, 1, 1, .8, 1, .8, 1].map((k, i) => HG({ hx: k > .5 ? 0 : -1, hy: k > .5 ? 0 : -1, ojos: 'alarma', bC: { el: [r(lerp(1, 6, k)), r(lerp(6, 2, k))], ha: [r(lerp(10, 14, k)), r(lerp(3, -8, k))] } })),
    /* de pie, el que pone precio: el dedo en alto y los dedos que piden dinero */
    dedoUno: [0, .6, 1, 1, .9, 1].map((k, i) => ({ manosLibres: true, brazoDelante: true, hx: 1, hy: k > .5 ? -1 : 0, ojos: 'sarcasmo', bC: { el: [r(lerp(3, 6, k)), r(lerp(6, 0, k))], ha: [r(lerp(5, 14, k)), r(lerp(11, -10, k)) + (i === 4 ? 1 : 0)] } })),
    cobra: [0, .6, 1, 1, 1, 1].map((k, i) => ({ manosLibres: true, brazoDelante: true, hx: 2, hy: 0, hombros: i % 2 ? -1 : 0, ojos: 'sarcasmo', bC: { el: [r(lerp(3, 6, k)), r(lerp(6, 3, k))], ha: [r(lerp(5, 14, k)) - (i > 2 && i % 2 ? 1 : 0), r(lerp(11, -4, k)) + (i > 2 && i % 2 ? 1 : 0)] }, bL: { el: [-4, 5], ha: [-1, 10] } })) });
  sk8PonSK(SKI_ANIM_34, L, 'SKI');
  Object.assign(SKI_ANIM_T_34, { alzaGanga: .1, enAlto: .1, alViento: .11, tomaImpulso: .08, saltaPie: .07, vuela: .09, caeAbierto: .09, caePicado: .08, golpeaSuelo: .09, huelgaTic: .13, huelgaNo: .1, huelgaPie: .11, huelgaPulgar: .12, huelgaAbajo: .1, huelgaHombros: .12, huelgaMascara: .12, dedoUno: .1, cobra: .12 });
  SKI.UNA.push('alzaGanga', 'tomaImpulso', 'saltaPie'); SKI.FASE.push('alzaGanga', 'tomaImpulso', 'saltaPie'); SKI.SENTADO.push('golpeaSuelo', 'huelgaTic', 'huelgaNo', 'huelgaPie', 'huelgaPulgar', 'huelgaAbajo', 'huelgaHombros', 'huelgaMascara'); }

/* ---------- la luz ---------- */
const LUZ8_SK = {};
function blob8SK(col) { const k = col.map(v => Math.round(v / 8) * 8).join(','); return LUZ8_SK[k] || (LUZ8_SK[k] = decLienzoSK(128, 128, g => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${k},1)`); gr.addColorStop(.35, `rgba(${k},.62)`); gr.addColorStop(.7, `rgba(${k},.18)`); gr.addColorStop(1, `rgba(${k},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); })); }
/* el resplandor detrás de alguien: en el mundo, a la profundidad z (centro x, alto; radio r en cm; ry: el radio vertical) */
function aire8SK(put_, z, x, alto, r, col, a, ry) { if (a < .01) return; put_(z, () => { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -alto, z), rx = r * s, r2 = (ry ?? r) * s; if (p[0] + rx < -SW / 2 || p[0] - rx > SW / 2) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(blob8SK(col), p[0] - rx, p[1] - r2, rx * 2, r2 * 2); ctx.restore(); }); }
/* rayos desde un punto de la pantalla (px reales): cuñas finas que giran despacio */
function rayos8SK(px, py, R, col, a, t, n = 14, gira = .12) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(px, py, 0, px, py, R), c = col.join(','); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(.5, `rgba(${c},${a * .4})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.beginPath();
  for (let i = 0; i < n; i++) { const an = (i + hsh(i, 71) * .7) / n * TAU + t * gira, w = (.035 + .06 * hsh(i, 72)) * (1 + .3 * Math.sin(t * 1.7 + i * 2)); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(an - w) * R, py + Math.sin(an - w) * R); ctx.lineTo(px + Math.cos(an + w) * R, py + Math.sin(an + w) * R); ctx.closePath(); }
  ctx.fill(); ctx.restore(); T0(); }
/* un degradado de color desde abajo (o desde arriba, sube: false), en 'screen' */
function tinte8SK(col, a, alto = .65, sube = true) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, sube ? H : 0, 0, sube ? H * (1 - alto) : H * alto), c = col.join(','); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* ---------- la ventanilla de este capítulo: la nave se ve (azul de hielo) y la gente se recorta en ella ----------
   venVentanillaSK deja la nave casi negra y a SKI a media luz (vale para el capítulo 7, que es de paso; aquí se vive media película). Se envuelve:
   la nave más encendida y más fría (la ventanilla es lo único cálido), un resplandor azul en la pared detrás de la gente y uno de oro alrededor
   del hueco, y los personajes a plena luz con el canto encendido (de oro cerca de la ventanilla, de hielo lejos). */
const VEN8_SERIE_SK = venVentanillaSK;
venVentanillaSK = function (put_, t, o = {}) {
  const vB = o.vista === 'dentro', it = o.items, ab = clamp(o.persiana ?? 1) * clamp(o.dentro ?? 1), q = { ...o, nave: o.nave8 ?? Math.max(o.nave ?? 0, vB ? .8 : .74), tono: o.tono || [234, 232, 244] };
  const mio = D => { const O = D.opcSK, V = VEN_V_SK; D.opcSK = (x, z, ex) => { const w = O(x, z), calido = w.borde && w.borde.col[0] > 220; w.luz = Math.max(.94, w.luz); w.borde = { col: calido ? [255, 206, 140] : [176, 206, 255], a: calido ? .4 : .6, lado: 'arriba' }; return { ...w, ...ex }; };
    /* la luz de pantalla de la bombilla se come el dibujo de dentro: a la mitad */
    if (!vB && lca) { lca.save(); lca.setTransform(1, 0, 0, 1, 0, 0); lca.globalCompositeOperation = 'destination-out'; lca.fillStyle = 'rgba(0,0,0,.6)'; lca.fillRect(0, 0, lca.canvas.width, lca.canvas.height); lca.restore(); }
    if (!vB) { const z = V.ZF + 1.93; aire8SK(put_, z, 1040, 195, 860, [70, 96, 168], .62, 330); if (ab > .02) aire8SK(put_, z, V.VENT ? V.VENT.x : 1010, 120, 250, [255, 176, 90], .3 * ab, 200);
      /* dentro del hueco, el oro de la bombilla: más contraste y más calor (overlay) sobre el despacho y la Recolectora */
      if (ab > .02 && D.recorte) put_(V.ZF + 1.12, () => { ctx.save(); D.recorte(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(150,140,150,${.42 * ab})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = `rgba(255,190,120,${.4 * ab})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }); } };
  if (it) q.items = (p2, tt, D) => { mio(D); it(p2, tt, D); };
  const D = VEN8_SERIE_SK(put_, t, q); if (!it) mio(D); return D; };
/* EL PASILLO DE LOS FRASCOS, para que se lea en un móvil: SKI (negro sobre negro) con más luz y un canto del color del frasco que tiene al lado, y una
   bruma azul muy floja al fondo del pasillo que recorta las siluetas. Todo lo demás, como lo hace la serie. */
const PAS8_SERIE_SK = venPasilloSK;
venPasilloSK = function (put_, t, o = {}) {
  const it = o.items, mio = D => { const O = D.opcSK; if (O) D.opcSK = (x, z, ex) => { const w = O(x, z), k = o.fondo ? .74 : .86; w.luz = Math.max(k, w.luz); if (w.borde) w.borde = { ...w.borde, a: Math.max(.5, Math.min(.75, w.borde.a * 1.5)) }; return { ...w, ...ex }; };
    if (o.fondo && o.espejo === false) aire8SK(put_, 2390, 0, 150, 190, [70, 84, 150], .5, 170);
    if (!o.fondo) aire8SK(put_, CAM.z + 1500, 0, 150, 420, [84, 92, 150], .34, 260); };
  const q = { ...o }; if (it) q.items = (p2, tt, D) => { mio(D); it(p2, tt, D); };
  const D = PAS8_SERIE_SK(put_, t, q); if (!it) mio(D); return D; };
/* EL ESPEJO DEL FINAL, para que se entienda a la primera. En dos tirones: la sábana resbala por la esquina (o.sabana 0…1, como en la serie) y en el
   trozo de luna salen luces sueltas; con el acorde CAE DEL TODO (SKESP.acorde) y los once frascos, en su sitio, son un cuerpo entero: la oreja, los
   hombros, los antebrazos, la mano, el índice, el costado, las piernas, el pie. Entre ellos se dibuja la sombra de un hombre. Delante del espejo no
   hay nadie. Y al final, por dentro del cristal, a la altura de la boca, SE EMPAÑA. La luna mide 64 × 176 cm. */
const ESP8_FIG_SK = [[10, .055, .115], [3, .115, .27], [7, -.115, .27], [2, .165, .45], [0, -.045, .43], [8, -.165, .45], [5, -.175, .575], [4, -.125, .625], [1, .062, .76], [9, -.062, .76], [6, .07, .955]];   /* [frasco, du (× 176 cm), v del pie del frasco] */
venFiguraSK = function () { return ESP8_FIG_SK.map(([i, du, v]) => ({ i, u: .5 + du * 176 / 64 * .92, v, b: 0 })); };
let ESP8_HOM_SK = null;
function esp8HombreSK() { if (ESP8_HOM_SK) return ESP8_HOM_SK; const c = mk(64, 176), g = c.getContext('2d'), L = (x0, y0, x1, y1, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.ellipse(32, 17, 7.4, 9.6, 0, 0, TAU); g.fill(); L(32, 24, 32, 34, 7);
  g.beginPath(); g.moveTo(17, 37); g.quadraticCurveTo(32, 30, 47, 37); g.lineTo(43, 64); g.lineTo(42, 88); g.lineTo(22, 88); g.lineTo(21, 64); g.closePath(); g.fill();
  L(17, 40, 12, 64, 7.5); L(12, 64, 9, 88, 6); L(47, 40, 52, 64, 7.5); L(52, 64, 54, 88, 6); L(8.5, 90, 9, 96, 5); L(54.5, 90, 54, 96, 5);
  L(27, 88, 25.5, 124, 10); L(25.5, 124, 24.5, 160, 7.5); L(37, 88, 38.5, 124, 10); L(38.5, 124, 39.5, 160, 7.5); L(24, 165, 19.5, 167.5, 5); L(40, 165, 44.5, 167.5, 5);
  /* a píxel limpio, y el canto (lo de dentro, oscuro; el borde, claro) */
  const im = g.getImageData(0, 0, 64, 176), d = im.data, on = (x, y) => x >= 0 && y >= 0 && x < 64 && y < 176 && d[(y * 64 + x) * 4 + 3] > 127, dentro = mk(64, 176), canto = mk(64, 176), gd = dentro.getContext('2d'), gc = canto.getContext('2d');
  gd.fillStyle = 'rgb(58,60,96)'; gc.fillStyle = 'rgb(190,200,255)';
  for (let y = 0; y < 176; y++) for (let x = 0; x < 64; x++) if (on(x, y)) { gd.fillRect(x, y, 1, 1); if (!on(x - 1, y) || !on(x, y - 1) || !on(x + 1, y)) gc.fillRect(x, y, 1, 1); }
  return (ESP8_HOM_SK = { dentro, canto }); }
venEspejoSK = function (put_, t, x, z, o = {}) {
  const Mq = VEN_F_SK.MARCO, A = venFondoPintaSK(), X = SKESP, sab = clamp(o.sabana ?? 0), refl = clamp(o.reflejo ?? 0), cae = Math.pow(clamp((t - X.acorde + .1) / .75), 2);
  const [lx0, la0, lx1, la1] = Mq.luna, dl = .5 * sab + .9 * cae, dr = .2 * sab + 1.15 * cae, w2 = Mq.ancho / 2;
  /* detrás, un aire frío que recorta el marco */
  if (put_) aire8SK(put_, z + 9, x, 120, 230, [70, 84, 150], .5 + .2 * cae, 210);
  const f = () => { if (z - CAM.z < 20) return; const s = PS(z), Pp = (xx, a) => PJ(x + xx, -a, z), R = (a, b, col) => { ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); };
    ctx.save(); ctx.imageSmoothingEnabled = false;
    for (const sx of [-1, 1]) { const a = Pp(sx * (w2 - 6), Mq.pie + 2), b = Pp(sx * (w2 + 8), 0); ctx.fillStyle = 'rgb(64,42,28)'; ctx.beginPath(); ctx.moveTo(a[0] - 3 * s, a[1]); ctx.lineTo(a[0] + 3 * s, a[1]); ctx.lineTo(b[0] + 2 * s, b[1] - 3 * s); ctx.lineTo(b[0] - 2 * s, b[1] - 3 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(26,20,18)'; ctx.beginPath(); ctx.arc(b[0], b[1] - 2 * s, 2.4 * s, 0, TAU); ctx.fill(); }
    R(Pp(-w2, Mq.alto), Pp(w2, Mq.pie), 'rgb(104,68,42)'); R(Pp(-w2, Mq.alto), Pp(w2, Mq.alto - 1.8), 'rgb(176,124,74)'); R(Pp(-w2, Mq.alto), Pp(-w2 + 1.8, Mq.pie), 'rgb(150,102,62)'); R(Pp(w2 - 2, Mq.alto), Pp(w2, Mq.pie), 'rgb(58,36,24)'); R(Pp(lx0 - 1.4, la1 + 1.4), Pp(lx1 + 1.4, la0 - 1.4), 'rgb(40,26,18)');
    const q0 = Pp(lx0, la1), q1 = Pp(lx1, la0), lw = q1[0] - q0[0], lh = q1[1] - q0[1], L = (u, v) => [q0[0] + u * lw, q0[1] + v * lh];
    ctx.save(); ctx.beginPath(); ctx.rect(q0[0], q0[1], lw, lh); ctx.clip();
    const g0 = ctx.createLinearGradient(q0[0], q0[1], q1[0], q1[1]); g0.addColorStop(0, 'rgb(34,38,62)'); g0.addColorStop(.45, 'rgb(14,15,30)'); g0.addColorStop(1, 'rgb(24,26,46)'); ctx.fillStyle = g0; ctx.fillRect(q0[0], q0[1], lw, lh);
    /* las baldas del pasillo, muy tenues: es una estantería… */
    ctx.fillStyle = `rgba(176,130,96,${.2 * refl * (1 - .6 * cae)})`; for (const v of [.115, .27, .45, .625, .76, .955]) { const a = L(0, v); ctx.fillRect(a[0], a[1], lw, Math.max(1 / U, .8 * s)); }
    /* …y es alguien: con la sábana en el suelo, la sombra de un hombre; respira (sube y baja un centímetro) */
    const h = sm(clamp((t - X.acorde - .7) / 1.5)); if (h > .01) { const H8 = esp8HombreSK(), re = Math.sin((t - X.acorde) * 1.9) * .8 * s; ctx.globalAlpha = .85 * h; ctx.drawImage(H8.dentro, q0[0], q0[1], lw, lh); ctx.globalAlpha = .2 * h; ctx.drawImage(H8.canto, q0[0], q0[1] - Math.max(0, re) * .4, lw, lh); ctx.globalAlpha = 1; }
    for (const f2 of venFiguraSK()) { const ap = clamp((refl * 1.7 - f2.v * 1.1) * 4); if (ap <= .01) continue; const tipo = VEN_P_SK.TIPOS[f2.i], Fr = venFrascoPintaSK(tipo), p = L(f2.u, f2.v), e = tipo === 'caja' ? .2 : .27, ww = Fr.w * s * e, hh = Fr.h * s * e, col = venColorSK(f2.i, t);
      ctx.globalAlpha = ap; ctx.drawImage(Fr.S.c, p[0] - ww / 2, p[1] - hh, ww, hh); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = ap * .95; ctx.drawImage(venTinteSK(Fr.G, mixc(col, [255, 255, 255], .15), 'g' + tipo), p[0] - ww / 2, p[1] - hh, ww, hh);
      const c = L(f2.u, f2.v), r = 15 * s; ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = ap * .62; ctx.imageSmoothingEnabled = true; ctx.drawImage(blob8SK(col), c[0] - r, c[1] - hh / 2 - r, r * 2, r * 2); ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
    /* EL VAHO: dos alientos, a la altura de la boca, por dentro del cristal */
    for (const [a, k] of [[X.acorde + 2.35, .7], [X.acorde + 3.95, 1]]) { const u = t - a; if (u < 0) continue; const w = k * Math.min(1, sm(u / .55)) * (u < .9 ? 1 : Math.max(0, 1 - (u - .9) / 1.5)); if (w < .02) continue; const c = L(.5, .128), rx = (9 + 5 * sm(u / .8)) * s, ry = rx * .72;
      ctx.globalAlpha = Math.min(1, w); ctx.imageSmoothingEnabled = true; ctx.drawImage(blob8SK([214, 224, 246]), c[0] - rx * 1.5, c[1] - ry * 1.5, rx * 3, ry * 3); ctx.drawImage(blob8SK([214, 224, 246]), c[0] - rx, c[1] - ry, rx * 2, ry * 2); ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = false; }
    /* el brillo del cristal, en diagonal */
    ctx.fillStyle = 'rgba(190,206,255,.07)'; for (const [u, w] of [[.1, .16], [.34, .05]]) { ctx.beginPath(); const a = L(u + .7, 0), b = L(u + .7 + w, 0), c = L(u - .6 + w, 1), d = L(u - .6, 1); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); }
    ctx.restore();
    /* la sábana: hasta el suelo; al caer se amontona al pie */
    const top = 1 - Math.min(1, cae), Eb = Pp(-w2 - 10 - 12 * cae, 0), Ec = Pp(w2 + 12 + 14 * cae, 0), T1 = Pp(-w2 - 2, Mq.alto + 2), T2 = Pp(w2 + 2, Mq.alto + 2), lim = Pp(0, 13)[1], eL = L(0, dl), eR = L(1, dr); eL[1] = Math.min(eL[1], lim); eR[1] = Math.min(eR[1], lim + 1.5 * s);
    const aL = [Pp(-w2 - 2, 0)[0], eL[1]], aR = [Pp(w2 + 2, 0)[0], eR[1]], path = new Path2D(); if (sab > .005) { path.moveTo(...aL); path.lineTo(...eL); path.quadraticCurveTo((eL[0] + eR[0]) / 2, (eL[1] + eR[1]) / 2 + 5 * s, eR[0], eR[1]); path.lineTo(...aR); } else { path.moveTo(T1[0], T1[1] - 2 * s); path.quadraticCurveTo((T1[0] + T2[0]) / 2, T1[1] - 6 * s, T2[0], T2[1] - 2 * s); }
    path.lineTo(...Ec); for (let k = 8; k >= 0; k--) { const u = k / 8; path.lineTo(lerp(Eb[0], Ec[0], u), Eb[1] + Math.sin(u * 13) * 1.6 * s); } path.closePath();
    ctx.save(); ctx.clip(path); ctx.imageSmoothingEnabled = true; const yT = lerp(Math.min(aL[1], aR[1], sab > .005 ? 1e9 : T1[1]) - 8 * s, T1[1] - 8 * s, top); ctx.drawImage(A.tela, Eb[0], yT, Ec[0] - Eb[0], Eb[1] - yT); ctx.fillStyle = 'rgba(8,8,24,.3)'; ctx.fillRect(Eb[0] - 20, T1[1] - 20, Ec[0] - Eb[0] + 40, Eb[1] - T1[1] + 40); ctx.restore();
    if (sab > .005) { ctx.strokeStyle = 'rgba(236,232,224,.75)'; ctx.lineWidth = Math.max(.8 / U, 1.1 * s); ctx.beginPath(); ctx.moveTo(...aL); ctx.lineTo(...eL); ctx.quadraticCurveTo((eL[0] + eR[0]) / 2, (eL[1] + eR[1]) / 2 + 5 * s, eR[0], eR[1]); ctx.lineTo(...aR); ctx.stroke(); }
    ctx.restore(); };
  if (put_) put_(o.zPut ?? z - 1, f); else f();
  return { x, z, ancho: Mq.ancho, alto: Mq.alto, luna: [x + lx0, la0, x + lx1, la1], empuje: [x, z - 60], figura: venFiguraSK().map(f2 => [x + lerp(lx0, lx1, f2.u), lerp(la1, la0, f2.v), z - .5]), expuesto: sab, cae8: [dl, dr] }; };
