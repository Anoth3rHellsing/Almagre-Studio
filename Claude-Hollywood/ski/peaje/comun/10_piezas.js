/* PEAJE · piezas dibujadas a mano con el pincel de píxeles (2,6 cm por píxel, como los sprites). Iguales en los dos cortos */
const unaVez = f => { let q; return () => q || (q = f()); };
/* la garita del peajero: tablas, tejadillo a rayas y una ventanilla con luz */
const garita = unaVez(() => { const p = new Px(60, 96), t = rampa([156, 104, 66], 5, .7), o = rampa([112, 72, 52], 5, .7), r = rampa([188, 70, 58], 5, .6), b = rampa([236, 222, 194], 5, .5);
  p.rect(7, 26, 46, 68, t, (x, y) => (x % 8 === 7 ? .12 : .66 - x / 46 * .28 + N2(x * .4, y * .06) * .3)); p.rect(5, 90, 50, 5, o, .4); p.rect(7, 26, 46, 4, [70, 44, 40]);
  for (let i = 0; i < 7; i++) for (let y = 0; y < 18; y++) { const k = 1 + y * .12; p.rect(2 + i * 8, 8 + y, 8, 1, i % 2 ? b : r, .8 - y / 18 * .5); } p.rect(1, 25, 58, 2, o, .3); p.rect(4, 6, 52, 3, o, .75);
  for (let i = 0; i < 7; i++) p.bola(6 + i * 8, 27, 4, 3, i % 2 ? b : r, { y1: 30 });
  p.rect(15, 38, 30, 25, o, .85); p.luce(18, 41, 24, 19, [255, 206, 118]); p.rect(29, 41, 2, 19, [112, 72, 52]); p.rect(18, 50, 24, 2, [112, 72, 52]); p.rect(12, 62, 36, 5, o, y => .8);
  p.rect(20, 55, 8, 5, [92, 60, 60]); p.rect(33, 53, 6, 7, [70, 88, 96]); p.contorno(); return p.acaba(2.6, [30, 95]); });
/* poste de la barrera y su brazo a rayas. El brazo gira por la columna 6 */
const posteB = unaVez(() => { const p = new Px(16, 46), m = rampa([110, 114, 128], 5, .8); p.rect(5, 6, 6, 38, m, x => .85 - x * .12); p.rect(2, 41, 12, 4, m, .5); p.bola(8, 6, 5, 5, rampa([206, 160, 74], 5)); p.contorno(); return p.acaba(2.6, [8, 45]); });
const brazoB = unaVez(() => { const p = new Px(92, 9), r = rampa([204, 66, 56], 4, .6), b = rampa([240, 230, 206], 4, .5); for (let x = 0; x < 84; x++) p.rect(x + 6, 2, 1, 5, Math.floor((x + 2) / 9) % 2 ? b : r, (a, y) => .92 - y * .16); p.rect(1, 1, 9, 7, rampa([96, 98, 112], 4), .6); p.contorno(); return p.acaba(2.6, [6, 4.5]); });
/* la regla: 100 cm, cinco palmos de 20. mordida: lo que queda después de Brusca */
const reglaDe = mordida => unaVez(() => { const p = new Px(mordida ? 25 : 41, 9), m = rampa([232, 190, 104], 5, .6), n = [92, 58, 40], fin = x => mordida ? 23 - [0, 2, 1, 3, 2, 4, 2][Math.max(0, x)] : 39; for (let y = 0; y < 7; y++) p.rect(1, y + 1, fin(y) - 1, 1, m, x => .85 - y * .09 + N2(x * .3, y) * .16);
  for (let k = 0; k <= 5; k++) { const x = 1 + Math.round(k * 7.6); if (x < (mordida ? 19 : 40)) p.rect(Math.min(38, x), 1, 1, 5, n); for (const q of [2, 4, 6]) if (k < 5 && x + q < (mordida ? 19 : 39)) p.rect(x + q, 1, 1, q === 4 ? 3 : 2, n); } p.contorno(); return p.acaba(2.6, mordida ? [22, 4] : [20.5, 4.5]); });
const regla = reglaDe(false), reglaRota = reglaDe(true);
/* la vara del ogro, de pie: un palmo cada 20 cm hasta 2 m */
const vara = unaVez(() => { const p = new Px(12, 84), m = rampa([232, 190, 104], 5, .6); p.rect(2, 1, 8, 81, m, (x, y) => .85 - x * .07 + N2(x, y * .2) * .14); for (let k = 0; k <= 10; k++) { const y = Math.round(81 - k * 7.7); if (y > 0) p.rect(2, y, 5, 1, [92, 58, 40]); if (k < 10) p.rect(2, y - 4, 3, 1, [92, 58, 40]); } p.contorno(); return p.acaba(2.6, [6, 83]); });
/* una moneda grande, para que se vea volar (tres cuadros: cara, media, canto) */
const monedas = unaVez(() => [6, 4, 1.4].map(a => { const p = new Px(15, 15), m = rampa([240, 184, 70], 5, .8); p.bola(7, 7, a, 6, m); if (a > 3) p.rect(7, 4, 1, 7, m[1]); p.contorno([96, 58, 34]); return p.acaba(1.6, [7.5, 7.5]); }));
/* postes y cuerda del puente visto de lado: un vano de 200 cm */
const cuerda = unaVez(() => { const w = 78, p = new Px(w, 40), c = rampa([196, 158, 108], 4, .6), o = rampa([120, 80, 56], 5, .8); for (const [y, h] of [[7, 5], [20, 4]]) for (let x = 0; x < w; x++) { const u = x / (w - 1) * 2 - 1, yy = y + (1 - u * u) * h; p.rect(x, Math.round(yy), 1, 2, [c[(x >> 1) % 2 ? 3 : 2], c[1]][0]); p.pon(x, Math.round(yy) + 2, c[0]); }
  p.rect(0, 0, 5, 39, o, x => .85 - x * .13); p.rect(0, 0, 5, 2, o, .95); p.contorno(); return p.acaba(2.6, [2.5, 39]); });
/* caballete que sostiene el puente por debajo */
const caballete = unaVez(() => { const p = new Px(64, 110), o = rampa([112, 76, 56], 5, .8); for (const s of [-1, 1]) p.linea(32 + s * 12 - 2, 0, 32 + s * 26 - 2, 109, o[2], 5); for (const y of [22, 58, 92]) { const a = 12 + y / 109 * 14; p.rect(32 - a, y, a * 2, 4, o, .7); } p.linea(18, 26, 46, 58, o[1], 3); p.linea(46, 62, 14, 92, o[1], 3); p.contorno(); return p.acaba(2.6, [32, 0]); });
/* roca del barranco: bloques grandes, vetas y musgo arriba */
const rocaMat = unaVez(() => M.pinta(520, 270, (g, w, h) => { const c = [128, 104, 96]; g.fillStyle = cssc(c); g.fillRect(0, 0, w, h); for (let i = 0; i < 230; i++) { const y = hsh(i, 1) * h, x = hsh(i, 2) * w, a = 24 + hsh(i, 3) * 90, b = 8 + hsh(i, 4) * 26; g.fillStyle = cssc(shc(c, (hsh(i, 5) - .55) * .55)); g.beginPath(); g.moveTo(x, y); g.lineTo(x + a, y + (hsh(i, 6) - .5) * 9); g.lineTo(x + a * .9, y + b); g.lineTo(x + a * .1, y + b * .9); g.fill(); }
  for (let i = 0; i < 26; i++) { g.fillStyle = cssc([52, 40, 50], .5); g.fillRect(hsh(i, 7) * w, hsh(i, 8) * h, 3, 30 + hsh(i, 9) * 60); } for (let x = 0; x < w; x += 7) { g.fillStyle = cssc(shc([98, 124, 66], (hsh(x, 11) - .5) * .4)); g.fillRect(x, 0, 8, 7 + hsh(x, 12) * 20); } }, { repite: true }));
const CESPED = [128, 142, 72], CAMINO = [206, 166, 112];
