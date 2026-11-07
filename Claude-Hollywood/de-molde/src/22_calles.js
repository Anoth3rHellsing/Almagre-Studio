/* =====================================================================
   DE MOLDE · DOS CALLES NUEVAS (fachadas con volumen del motor, 23_fachadas.js)
   LA CALLE DE MOLDE (o.lugar 'molde'): la calle nueva de Almagre, que sale de la plaza. Fachadas bajas (piedra parda y ladrillo)
     en z 1500; la Imprenta (Calle de Molde, 1) en x −420…420 con su escaparate, su rótulo y el toldo verde; la placa de la calle
     en la esquina. Acera de z 1050 a 1500, bordillo y calzada de z 250 a 1050.
     o.obra (0…1): la calzada a medio hacer (tierra, adoquines apilados, vallas, conos, la hormigonera y el andamio en la fachada);
     o.night (0…1), o.apagon (0…1: ni farolas ni ventanas; o.vela: luz de velas en el escaparate de la imprenta), o.placa (0…1).
   VILLAPLIEGO (o.lugar 'villa'): un pueblo lejano y viejo: adoquín, fachadas de piedra, la Imprenta Plomo de 1931 con su rótulo
     de letras doradas, la parada del autobús; tono sepia (lo pone la escena).
   Personajes: en la acera, y 0, z 1150…1400; en la calzada, z 500…950.
   ===================================================================== */
const CM = { ZF: 1500, ZA: 1050, ZR: 250, X0: -4200, X1: 4200, IMP: { x: -420, w: 840 } };
const CMX = {};
function calleMOPaint(lugar) { const R = { };
  const L = facadeStreet(lugar === 'villa' ? 911 : 901, CM.X0, CM.X1, { z: CM.ZF, styles: ['brownstone', 'tenement', 'brownstone'] });
  /* la imprenta, en el centro: un edificio a medida (dos plantas, tienda con escaparate y rótulo) */
  const i = L.findIndex(B => B.x + B.w > CM.IMP.x), B0 = L[i];
  const imp = { ...B0, x: CM.IMP.x, w: CM.IMP.w, style: 'brownstone', S: { ...FAC_STYLES.brownstone, stoop: false, pediment: false }, nf: 2, seed: lugar === 'villa' ? 931 : 921,
    shop: { tipo: 'libreria', sign: lugar === 'villa' ? 'Imprenta Plomo · 1931' : 'Imprenta · El Eco de Almagre', col: lugar === 'villa' ? [70, 40, 30] : [36, 70, 52], awning: lugar === 'villa' ? [[120, 40, 34], [236, 220, 180]] : [[50, 110, 76], [236, 232, 214]], props: 'pizarra' },
    awn: true, escape: false, tower: false };
  imp.wall = lugar === 'villa' ? [150, 110, 84] : [176, 120, 92];
  /* quitar lo que pisa a la imprenta y meterla */
  const out = L.filter(B => B.x + B.w <= CM.IMP.x - 10 || B.x >= CM.IMP.x + CM.IMP.w + 10); out.push(imp); out.sort((a, b) => a.x - b.x);
  /* que no queden huecos: estira el vecino de cada lado hasta la imprenta */
  const li = out.indexOf(imp); if (out[li - 1]) out[li - 1].w = CM.IMP.x - out[li - 1].x; if (out[li + 1]) { const d = out[li + 1].x - (CM.IMP.x + CM.IMP.w); out[li + 1].x -= d; out[li + 1].w += d; }
  for (const B of out) { if (B.S && B.S.floors) B.nf = clamp(B.nf, B.S.floors[0], Math.min(B.S.floors[1], 3)); B.h = (B.GH ?? FAC.GH) + B.nf * B.S.FL + 40; }
  R.fac = out.map(facadePaint); R.imp = R.fac.find(B => B.seed === imp.seed);
  return R; }
/* la calzada de la Calle de Molde (v = 0 en el bordillo, z 1050; la textura se estira sobre 1400 cm): asfalto nuevo con la cuneta húmeda
   y sus hojas junto al bordillo, el sumidero, las rodadas de los dos carriles, alguna mancha de aceite y la línea central ya algo gastada */
function cmCalzadaPaint() { const T = matAsphalt(1200, 800, { seed: 952, lineY: 400 }), g = T.g, r = mulberry32(956), h = 800;
  g.save(); g.globalCompositeOperation = 'multiply'; for (const cy of [230, 560]) for (const dx of [-30, 30]) { const y = cy + dx, gr = g.createLinearGradient(0, y - 14, 0, y + 14); gr.addColorStop(0, 'rgba(40,40,46,0)'); gr.addColorStop(.5, 'rgba(40,40,46,.22)'); gr.addColorStop(1, 'rgba(40,40,46,0)'); g.fillStyle = gr; g.fillRect(0, y - 14, 1200, 28); }
  { const gr = g.createLinearGradient(0, 0, 0, 26); gr.addColorStop(0, 'rgba(40,38,42,.6)'); gr.addColorStop(1, 'rgba(40,38,42,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1200, 26); }
  for (let i = 0; i < 6; i++) { const x = r() * 1200, y = 60 + r() * (h - 120), rr = 16 + r() * 34, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,28,34,.5)'); gr.addColorStop(.75, 'rgba(60,50,80,.18)'); gr.addColorStop(1, 'rgba(60,50,80,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rr, rr * .6, r(), 0, TAU); g.fill(); } g.restore();
  for (let x = 0; x < 1200; x += 300) for (let k = 0; k < 10; k++) { g.fillStyle = `rgba(74,76,82,${.5 + r() * .5})`; g.beginPath(); g.ellipse(x + r() * 160, 400 + (r() - .5) * 8, 2 + r() * 5, 1 + r() * 2, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 160; i++) { const d = Math.pow(r(), 2) * 22, x = r() * 1200; if (r() < .6) { g.save(); g.translate(x, d); g.rotate(r() * TAU); const s = 2 + r() * 3; g.fillStyle = cssc(pick3(r, [[150, 100, 44], [120, 76, 36], [170, 126, 54]]), .85); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .55, s, 0); g.quadraticCurveTo(0, s * .55, -s, 0); g.fill(); g.restore(); } else { g.fillStyle = 'rgba(200,190,160,.7)'; g.fillRect(x, d, 1.5, 1.2); } }
  for (const x of [380, 980]) { g.fillStyle = 'rgb(28,28,30)'; g.fillRect(x, 1, 70, 14); g.fillStyle = 'rgb(66,66,70)'; for (let k = 0; k < 6; k++) g.fillRect(x + 6 + k * 11, 3, 4, 10); }
  texDesgaste(T, { manchas: 8, manchaR: 60, manchaCol: [60, 58, 64], grano: .2, seed: 957 }); texShade(T, [60, 60, 80], .15); return T; }
function callesMOPaint() {
  CMX.molde = calleMOPaint('molde'); CMX.villa = calleMOPaint('villa');
  /* la acera de losas (la de la calle Almagre: juntas, chicles, hierba, manchas, el bordillo de granito abajo y la mugre al pie de las fachadas arriba);
     en Villapliego, la misma piedra más vieja y tostada */
  CMX.acera = caleAceraPaint(1200, 450, { seed: 950, far: true }); texShade(CMX.acera, [214, 204, 186], .25);
  CMX.aceraV = caleAceraPaint(1200, 450, { seed: 951, far: true }); texShade(CMX.aceraV, [196, 168, 134], .4);
  CMX.asfalto = cmCalzadaPaint();
  CMX.cob = paintCobble(1200, 800, 953); texShade(CMX.cob, [120, 100, 90], .2);
  CMX.tierra = (() => { const T = tex(1200, 800, .8), g = T.g, r = mulberry32(954); g.fillStyle = 'rgb(150,120,90)'; g.fillRect(0, 0, 1200, 800); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '110,86,62' : '190,160,126'},${.2 + r() * .4})`; g.fillRect(r() * 1200, r() * 800, 2 + r() * 6, 2 + r() * 3); }
    for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(90,70,50,.4)'; g.lineWidth = 6; g.beginPath(); const y = r() * 800; g.moveTo(0, y); g.bezierCurveTo(400, y + 20, 800, y - 20, 1200, y + 10); g.stroke(); } return T; })();
  CMX.bordillo = caleBordilloPaint(1200, 14);
  /* la placa de la calle: esmalte azul con borde blanco */
  CMX.placa = (() => { const T = tex(160, 60, 2.4), g = T.g; g.fillStyle = 'rgb(246,244,236)'; g.fillRect(0, 0, 160, 60); g.fillStyle = 'rgb(30,70,140)'; g.fillRect(4, 4, 152, 52); g.strokeStyle = 'rgb(246,244,236)'; g.lineWidth = 1.5; g.strokeRect(8, 8, 144, 44);
    g.fillStyle = 'rgb(246,244,236)'; g.font = '700 10px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('CALLE', 80, 22); g.font = '700 19px "Playfair Display", serif'; g.fillText('de Molde', 80, 44); return T; })();
  CMX.parada = (() => { const S = spr([-40, -280, 40, 4], 1.4), g = S.g; g.fillStyle = 'rgb(60,60,66)'; g.fillRect(-3, -240, 6, 240); g.fillStyle = 'rgb(220,180,60)'; g.beginPath(); g.arc(0, -250, 30, 0, TAU); g.fill(); g.fillStyle = 'rgb(40,36,30)'; g.font = '700 26px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BUS', 0, -249); g.fillStyle = 'rgb(240,236,226)'; g.fillRect(-26, -210, 52, 40); g.fillStyle = 'rgb(40,36,30)'; g.font = '700 11px "Space Mono", monospace'; g.fillText('L12', 0, -198); g.fillText('ALMAGRE', 0, -182); return S; })();
}
LOAD_MO.push(['Amueblando las ventanas de Almagre…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Trazando la Calle de Molde…', () => callesMOPaint()]);
/* ---------- la vida de la calle: vecinos que pasean (función de t, sin estado), una terraza, palomas y un gato ---------- */
const PASEAN_MO = Array.from({ length: 14 }, (_, i) => ({ id: ['mateo', 'ines', 'lucia', 'anselmo', 'carmen', 'ivan', 'nora'][i % 7], x0: -3600 + i * 560 + hsh(i, 1) * 300, z: 1180 + hsh(i, 2) * 260, dir: hsh(i, 3) < .5 ? 1 : -1, v: 50 + hsh(i, 4) * 50 }));
function paseantesMO(put_, t, o = {}) { for (const [i, N] of PASEAN_MO.entries()) { if (o.n && i >= o.n) break; const span = 8400, x = ((N.x0 + 4200 + N.dir * N.v * t) % span + span) % span - 4200; if (Math.abs(x - CAM.x) > 3000) continue; if (o.evita && Math.abs(x - o.evita[0]) < 160 && Math.abs(N.z - o.evita[1]) < 120) continue;
    const f = { ...andarTP(t + i * .13, .34), blink: blinkAt(t, i) }; vecTP(put_, t, N.id, f, x, N.z, { flip: N.dir < 0, after: o.paja ? () => pajaMO(N.id, f, x, 0, N.z, { flip: N.dir < 0 }) : null }); } }
/* la terraza de un café: mesa redonda, dos sillas, dos vecinos con su taza */
function terrazaMO(put_, t, x, z, ids = ['nora', 'ivan']) { put_(z, () => { const s = PS(z), p = PJ(x, -72, z); cil3([x, -72, z], [x, 0, z], 3, [60, 60, 66]); ctx.fillStyle = 'rgb(236,232,222)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 46 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(p[0] - 6 * s, p[1] - 9 * s, 8 * s, 8 * s); ctx.fillRect(p[0] + 12 * s, p[1] - 8 * s, 8 * s, 7 * s);
    for (let i = 0; i < 2; i++) { const q = PJ(x - 30 + i * 60, -12, z - 2); ctx.fillStyle = `rgba(230,230,240,${.3 + .2 * Math.sin(t * 2 + i)})`; ctx.fillRect(q[0] - 1, PJ(x, -95 - ((t * 20 + i * 9) % 30), z)[1], 2 * s, 6 * s); } });
  ids.forEach((id, i) => vecTP(put_, t, id, { happy: Math.floor(t / 3 + i) % 2 === 0, talk: Math.floor(t * 4 + i * 2) % 6 < 2 }, x + (i ? 90 : -90), z + 10, { flip: i === 1 })); }
/* palomas que picotean (cada una salta cada tanto) */
function palomasMO(put_, t, x0, z0, n = 5) { for (let i = 0; i < n; i++) { const x = x0 + i * 46 + Math.sin(t * .4 + i) * 20, z = z0 + (i % 3) * 30, hop = Math.max(0, Math.sin(t * 3 + i * 1.7)) > .96 ? 6 : 0, pk = Math.floor(t * 2 + i) % 3 === 0;
    put_(z, () => { const p = PJ(x, -hop, z), s = PS(z); ctx.fillStyle = 'rgb(120,124,140)'; ctx.fillRect(p[0] - 7 * s, p[1] - 9 * s, 14 * s, 8 * s); ctx.fillStyle = 'rgb(90,96,116)'; ctx.fillRect(p[0] + (pk ? 4 : 5) * s, p[1] - (pk ? 6 : 13) * s, 5 * s, 5 * s); ctx.fillStyle = 'rgb(220,140,80)'; ctx.fillRect(p[0] + (pk ? 8 : 9) * s, p[1] - (pk ? 4 : 11) * s, 2 * s, 1.5 * s); ctx.fillStyle = 'rgb(200,100,90)'; ctx.fillRect(p[0] - 2 * s, p[1] - 1 * s, 1.5 * s, 2 * s); }); } }
/* un gato que duerme en un escalón y mueve la cola */
function gatoMO(put_, t, x, z, y = 0) { put_(z, () => { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(60,50,46)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 18 * s, 9 * s * (1 + Math.sin(t * 1.4) * .05), 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(p[0] + 16 * s, p[1] - 12 * s, 7 * s, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 12 * s, p[1] - 21 * s, 3 * s, 4 * s); ctx.fillRect(p[0] + 18 * s, p[1] - 21 * s, 3 * s, 4 * s);
    ctx.strokeStyle = 'rgb(60,50,46)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(p[0] - 16 * s, p[1] - 6 * s); ctx.quadraticCurveTo(p[0] - 30 * s, p[1] - 6 * s + Math.sin(t * 2) * 8 * s, p[0] - 26 * s, p[1] - 20 * s); ctx.stroke(); }); }
/* ---------- las cosas de la obra ---------- */
function vallaMO(x, z) { const s = PS(z), a = PJ(x - 90, -100, z), b = PJ(x + 90, -60, z); if (z - CAM.z < 14) return;
  /* los pies de hormigón (con su sombra) donde se clavan las patas */ for (const dx of [-80, 80]) { sombraContacto(x + dx - 14, x + dx + 14, z - 8, z + 8, { r: 8, a: .45 }); box3({ x0: x + dx - 12, x1: x + dx + 12, y0: -8, y1: 0, z0: z - 7, z1: z + 7 }, { front: [150, 146, 140], top: [176, 172, 166], left: [120, 116, 112], right: [120, 116, 112] }); }
  for (const dx of [-80, 80]) { const p = PJ(x + dx, -8, z); ctx.fillStyle = 'rgb(60,60,64)'; ctx.fillRect(p[0] - 3 * s, a[1], 6 * s, p[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(p[0] - 3 * s, a[1], 1.4 * s, p[1] - a[1]); }
  for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? 'rgb(240,236,226)' : 'rgb(220,60,40)'; ctx.fillRect(a[0] + (b[0] - a[0]) * k / 6, a[1], (b[0] - a[0]) / 6 + 1, b[1] - a[1]); }
  /* el canto de arriba con luz, el de abajo en sombra y el barro salpicado */ ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 1.5 * s); ctx.fillStyle = 'rgba(40,30,30,.35)'; ctx.fillRect(a[0], b[1] - 2 * s, b[0] - a[0], 2 * s);
  for (let i = 0; i < 10; i++) { ctx.fillStyle = `rgba(110,90,70,${.3 + hsh(i, x) * .3})`; ctx.fillRect(a[0] + (b[0] - a[0]) * hsh(i, x + 1), b[1] - (2 + hsh(i, x + 2) * 12) * s, (1 + hsh(i, 3) * 3) * s, (1 + hsh(i, 4) * 2) * s); } }
function conoMO(x, z) { if (z - CAM.z < 14) return; const s = PS(z), p = PJ(x, 0, z); sombraContacto(x - 18, x + 18, z - 18, z + 18, { round: true, r: 10, a: .45 });
  /* la base cuadrada de goma (con su cara de arriba), el cono con luz a la izquierda y sombra a la derecha, y la banda reflectante */
  { const P = poly3([[x - 18, -4, z - 18], [x + 18, -4, z - 18], [x + 18, -4, z + 18], [x - 18, -4, z + 18]]); if (P) { ctx.fillStyle = 'rgb(70,70,76)'; ctx.fill(P); } ctx.fillStyle = 'rgb(44,44,48)'; ctx.fillRect(p[0] - 18 * s, p[1] - 4 * s, 36 * s, 4 * s); }
  const q = PJ(x, -4, z); ctx.beginPath(); ctx.moveTo(q[0] - 13 * s, q[1]); ctx.lineTo(p[0] - 3 * s, p[1] - 56 * s); ctx.lineTo(p[0] + 3 * s, p[1] - 56 * s); ctx.lineTo(q[0] + 13 * s, q[1]); ctx.closePath();
  const g = ctx.createLinearGradient(q[0] - 13 * s, 0, q[0] + 13 * s, 0); g.addColorStop(0, 'rgb(250,150,70)'); g.addColorStop(.35, 'rgb(244,118,44)'); g.addColorStop(1, 'rgb(170,64,24)'); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = 'rgb(246,244,236)'; ctx.beginPath(); ctx.moveTo(p[0] - 8.6 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 8.6 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 7.4 * s, p[1] - 37 * s); ctx.lineTo(p[0] - 7.4 * s, p[1] - 37 * s); ctx.fill(); ctx.fillStyle = 'rgba(80,60,60,.3)'; ctx.fillRect(p[0] + 3 * s, p[1] - 37 * s, 5 * s, 7 * s); }
function adoquinesMO(x, z, n = 4) { sombraContacto(x - 70, x + 70, z, z + 80, { r: 14, a: .5 }); for (let k = 0; k < n; k++) box3({ x0: x - 70 + k * 6, x1: x + 70 - k * 6, y0: -(k + 1) * 18, y1: -k * 18, z0: z, z1: z + 80 - k * 6 }, { front: [130, 124, 118], top: [160, 152, 144], left: [110, 104, 98], right: [110, 104, 98] }); }
function hormigoneraMO(t, x, z) { const s = PS(z), p = PJ(x, -70, z), a = t * 2.2; if (z - CAM.z < 14) return; sombraContacto(x - 70, x + 70, z - 30, z + 30, { round: true, r: 16, a: .45 });
  /* la rueda de goma y el salpicado de cemento seco en el suelo */ { const w = PJ(x + 50, -16, z + 2); ctx.fillStyle = 'rgb(34,34,38)'; ctx.beginPath(); ctx.arc(w[0], w[1], 16 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(130,130,136)'; ctx.beginPath(); ctx.arc(w[0], w[1], 6 * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const P = poly3(Array.from({ length: 8 }, (_, k) => { const an = k / 8 * TAU, R = 6 + hsh(i, 5) * 14; return [x - 40 + hsh(i, 1) * 90 + Math.cos(an) * R, -.3, z - 30 + hsh(i, 2) * 50 + Math.sin(an) * R * .8]; })); if (P) { ctx.fillStyle = 'rgba(200,196,186,.55)'; ctx.fill(P); } } ctx.fillStyle = 'rgb(60,60,64)'; const q = PJ(x - 60, 0, z), q2 = PJ(x + 60, 0, z); ctx.fillRect(q[0], p[1], 4 * s, q[1] - p[1]); ctx.fillRect(q2[0], p[1], 4 * s, q2[1] - p[1]);
  ctx.save(); ctx.translate(p[0], p[1] - 30 * s); ctx.rotate(-.5); ctx.fillStyle = 'rgb(236,160,50)'; ctx.beginPath(); ctx.ellipse(0, 0, 60 * s, 46 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,120,30)'; for (let k = 0; k < 4; k++) { const u = ((a / TAU * 4 + k) % 4) / 4; ctx.fillRect(-60 * s + u * 120 * s, -40 * s, 4 * s, 80 * s); } ctx.fillStyle = 'rgb(60,56,52)'; ctx.beginPath(); ctx.ellipse(56 * s, 0, 12 * s, 26 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* el andamio delante de una fachada: tubos y tablones, con una lona */
function andamioMO(x0, x1, z, h) { const s = PS(z); if (z - CAM.z < 14) return; for (let x = x0; x <= x1; x += 200) { sombraContacto(x - 14, x + 14, z - 10, z + 10, { r: 8, a: .4 }); box3({ x0: x - 12, x1: x + 12, y0: -4, y1: 0, z0: z - 10, z1: z + 10 }, { front: [150, 120, 80], top: [176, 146, 100] }); } ctx.strokeStyle = 'rgb(150,154,160)'; ctx.lineWidth = Math.max(1, 5 * s);
  for (let x = x0; x <= x1; x += 200) { const a = PJ(x, 0, z), b = PJ(x, -h, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let y = 200; y <= h; y += 200) { const a = PJ(x0, -y, z), b = PJ(x1, -y, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(176,140,90)'; ctx.fillRect(a[0], a[1] - 3 * s, b[0] - a[0], 7 * s); }
  for (let x = x0; x < x1; x += 200) { const a = PJ(x, 0, z), b = PJ(x + 200, -200, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* ---------- la calle en t ---------- */
function drawCalleMO(t, o = {}) {
  lightsBegin(); T0(); const villa = o.lugar === 'villa', D = villa ? CMX.villa : CMX.molde, N = clamp(o.night ?? 0), ap = clamp(o.apagon ?? 0), ob = villa ? 0 : clamp(o.obra ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H * .7); sk.addColorStop(0, cssc(mixc(villa ? [170, 180, 196] : [120, 172, 222], [12, 16, 36], N))); sk.addColorStop(1, cssc(mixc(villa ? [236, 220, 196] : [238, 228, 210], [40, 40, 80], N))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (N > .3) for (let i = 0; i < 70; i++) { const p = PJ(CAM.x + (hsh(i, 1) - .5) * 30000, -3000 - hsh(i, 2) * 6000, 20000); ctx.fillStyle = `rgba(255,255,240,${(N - .3) * (.4 + .6 * hsh(i, 3)) * (1 + ap)})`; ctx.fillRect(p[0], p[1], 1.6, 1.6); }
  if (N < .7) nubesVivas(t, { y0: .02, y1: .2, n: 5, a: .45 * (1 - N), seed: villa ? 9 : 4 });
  /* suelo: acera, bordillo y calzada (asfalto nuevo, adoquín en Villapliego, tierra en obras) */
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { const a = k * 1200, b = a + 1200;
    hplane(villa ? CMX.aceraV : CMX.acera, a, b, CM.ZA, CM.ZF, 0); vplane(CMX.bordillo, [a, CM.ZA], [b, CM.ZA], 0, 14); hplane(villa ? CMX.cob : CMX.asfalto, a, b, CM.ZR - 600, CM.ZA, 14);
    if (ob > .01) { ctx.save(); ctx.globalAlpha = ob; hplane(CMX.tierra, a, b, CM.ZR - 600, CM.ZA, 13); ctx.restore(); }
    /* la sombra del bordillo en la calzada */ rinconSombra([a, CM.ZA], [b, CM.ZA], { y: 14, h: 0, d: 24, a: .22 }); }
  facadesDraw(D.fac, t, { night: N * (1 - ap), lod: 'auto', litP: .45 * (1 - ap) });
  /* el rincón donde las fachadas tocan la acera */ for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) rinconSombra([k * 1200, CM.ZF], [k * 1200 + 1200, CM.ZF], { h: 30, d: 46, a: .3 });
  /* la placa de la calle, en la esquina del edificio de la izquierda de la imprenta */
  if (!villa && (o.placa ?? 1) > .01) put(CM.ZF - 3, () => { ctx.save(); ctx.globalAlpha = o.placa ?? 1; { const P = poly3([[CM.IMP.x - 256, -356, CM.ZF - 2], [CM.IMP.x - 96, -356, CM.ZF - 2], [CM.IMP.x - 96, -294, CM.ZF - 2], [CM.IMP.x - 256, -294, CM.ZF - 2]]); if (P) { ctx.fillStyle = 'rgba(20,16,20,.3)'; ctx.fill(P); } } vplane(CMX.placa, [CM.IMP.x - 260, CM.ZF - 3], [CM.IMP.x - 100, CM.ZF - 3], -360, -300, { n: 1 }); ctx.restore(); });
  /* la luz de las velas en el escaparate de la imprenta (en el apagón) */
  if ((o.vela ?? 0) > .01) put(CM.ZF - 4, () => { const p = PJ(CM.IMP.x + CM.IMP.w / 2, -160, CM.ZF - 4), s = PS(CM.ZF); for (let i = 0; i < 3; i++) { const q = PJ(CM.IMP.x + 200 + i * 220, -120, CM.ZF - 4); LGT(q[0], q[1], 260 * s, '255,170,90', .45 * o.vela * (1 + Math.sin(t * 9 + i) * .08)); } LGT(p[0], PJ(0, 0, CM.ZA + 200)[1], 700 * s, '255,170,90', .25 * o.vela); });
  /* farolas nuevas en la acera */
  /* farolas de hierro con cuerpo (de noche, su luz, su charco en la acera y las polillas); en el apagón, apagadas */
  if (!villa) for (const x of [-2400, -1000, 1000, 2400]) put(CM.ZA + 60, () => { const z = CM.ZA + 60; sombraContacto(x - 9, x + 9, z - 9, z + 9, { round: true, r: 14, a: .45 }); farola3D(t, x, z, { h: 420, k: N > .05 && ap < .5 ? N * (1 - ap) : 0, col: [32, 32, 36], luz: [255, 214, 150], rf: 230, glow: 130, vol: .08 }); });
  if (villa) put(CM.ZA + 40, () => bill(CMX.parada, 900, 0, CM.ZA + 40));
  /* la obra */
  if (ob > .01) { ctx.globalAlpha = 1;
    put(CM.ZF - 30, () => andamioMO(CM.IMP.x + CM.IMP.w + 60, CM.IMP.x + CM.IMP.w + 860, CM.ZF - 30, 800 * ob));
    for (const [x, z] of [[-1500, 980], [-1100, 990], [1300, 990], [1700, 980]]) put(z, () => vallaMO(x, z));
    for (const [x, z] of [[-700, 900], [-300, 920], [500, 880], [900, 930]]) put(z, () => conoMO(x, z));
    put(700, () => adoquinesMO(-2000, 700)); put(640, () => adoquinesMO(1900, 640, 3)); put(820, () => hormigoneraMO(t, 2400, 820)); }
  if (o.vida !== false && N < .5) { paseantesMO(put, t, { n: villa ? 12 : ob > .3 ? 4 : 9, evita: o.evita }); if (villa) { terrazaMO(put, t, -1500, 1240); palomasMO(put, t, 300, 700); gatoMO(put, t, 1320, 1470, 10); } else palomasMO(put, t, -2600, 760, 4); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (N > .02) tint(ap > .5 ? '34,40,90' : '50,60,120', (ap > .5 ? .58 : .5) * N);
  lightsComp(0);
}
