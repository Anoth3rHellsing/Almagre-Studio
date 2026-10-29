/* =====================================================================
   CUAC-FU · EFECTOS Y UTILERÍA VIVA (todo función del tiempo, sin estado)
   La gota que se parte, las salpicaduras, los destellos, el arcoíris de la cascada, la libélula, la mosca, las tazas de té,
   los palillos, la caña de bambú del patito, las líneas de velocidad, las estrellitas del mareo y las onomatopeyas.
   ===================================================================== */
const kfSeg = (t, a, b) => clamp((t - a) / (b - a));
const kfWin = (t, a, b) => t >= a && t < b;
/* una gota (lágrima con brillo) en el mundo; half: −1 / 1 = media gota (la parte izquierda o la derecha), k = tamaño */
function kfDrop(x, y, z, k = 1, half = 0, rot = 0) { const p = PJ(x, y, z), s = PS(z) * k, r = 2.4 * s; if (r < .3) return;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  if (half) { ctx.beginPath(); ctx.rect(half < 0 ? -r * 2 : 0, -r * 4, r * 2, r * 6); ctx.clip(); }
  const gr = ctx.createRadialGradient(-r * .3, -r * .2, 0, 0, 0, r * 1.3); gr.addColorStop(0, 'rgba(255,255,255,.98)'); gr.addColorStop(.5, 'rgba(190,226,246,.9)'); gr.addColorStop(1, 'rgba(110,170,210,.85)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, -r * 2.4); ctx.quadraticCurveTo(r * 1.1, -r * .6, r, r * .2); ctx.arc(0, r * .2, r, 0, PI); ctx.quadraticCurveTo(-r * 1.1, -r * .6, 0, -r * 2.4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.ellipse(-r * .38, -r * .2, r * .2, r * .38, -.4, 0, TAU); ctx.fill();
  if (half) { ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(.6, .35 * s); ctx.beginPath(); ctx.moveTo(0, -r * 2.4); ctx.lineTo(0, r * 1.2); ctx.stroke(); }
  ctx.restore(); }
/* salpicadura: gotitas balísticas desde (x, y, z) a partir de t0; spd en cm/s, up = cuánto suben */
function kfSpray(t, t0, x, y, z, n = 24, spd = 160, up = 1, seed = 1, life = 1.1) { const a = t - t0; if (a < 0 || a > life) return;
  for (let i = 0; i < n; i++) { const an = (hsh(i, seed) - .5) * PI * 1.6 - PI / 2, v = spd * (.4 + hsh(i, seed + 1) * .8), vx = Math.cos(an) * v, vy = Math.sin(an) * v * up, vz = (hsh(i, seed + 2) - .5) * v * .6;
    const px = x + vx * a, py = y + vy * a + 490 * a * a, pz = z + vz * a; if (py > 4 && y <= 0) continue; const p = PJ(px, py, pz), r = Math.max(.6, (1 + hsh(i, seed + 3) * 1.6) * PS(pz));
    ctx.fillStyle = `rgba(226,244,255,${.9 * (1 - a / life)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } }
/* destello de cuatro puntas (en pantalla, en px del mundo proyectado) */
function kfStar(x, y, z, k, a = 1, col = '255,255,255') { if (a < .02) return; const p = PJ(x, y, z), s = PS(z) * k; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(${col},${a})`;
  for (const [w, h] of [[s * .6, s * 5], [s * 5, s * .6]]) { ctx.beginPath(); ctx.moveTo(p[0], p[1] - h); ctx.quadraticCurveTo(p[0], p[1], p[0] + w, p[1]); ctx.quadraticCurveTo(p[0], p[1], p[0], p[1] + h); ctx.quadraticCurveTo(p[0], p[1], p[0] - w, p[1]); ctx.quadraticCurveTo(p[0], p[1], p[0], p[1] - h); ctx.fill(); }
  const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], s * 2.4); g.addColorStop(0, `rgba(${col},${a * .8})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(p[0] - s * 2.4, p[1] - s * 2.4, s * 4.8, s * 4.8); ctx.restore(); }
/* el arcoíris en la bruma de la cascada */
function kfRainbow(x, y, z, R, a) { if (a < .02) return; const p = PJ(x, y, z), s = PS(z); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineWidth = 7 * s;
  const C = [[255, 80, 80], [255, 160, 60], [255, 236, 90], [110, 220, 110], [90, 160, 255], [150, 100, 230]];
  C.forEach((c, i) => { ctx.strokeStyle = cssc(c, a * .32); ctx.beginPath(); ctx.arc(p[0], p[1], (R - i * 7) * s, PI * 1.08, PI * 1.92); ctx.stroke(); }); ctx.restore(); }
/* la libélula: cuerpo azul turquesa, cuatro alas que vibran (función de t) */
function kfDragonfly(x, y, z, t, flip = false) { const p = PJ(x, y, z), s = PS(z), f = flip ? -1 : 1; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(f, 1);
  const fl = Math.sin(t * 90) * .5 + .5; ctx.fillStyle = 'rgba(220,240,255,.55)'; for (const [dx, a] of [[1, -.4], [-1.2, -.25]]) for (const sg of [-1, 1]) { ctx.beginPath(); ctx.ellipse(dx * s, sg * (1 + fl) * s * .6, 5.5 * s, 1.1 * s, a * sg + sg * fl * .3, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(40,150,170)'; ctx.fillRect(-9 * s, -.5 * s, 9 * s, 1.1 * s); ctx.fillStyle = 'rgb(30,110,140)'; ctx.beginPath(); ctx.ellipse(1.2 * s, 0, 1.8 * s, 1.2 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(20,60,80)'; ctx.beginPath(); ctx.arc(3.2 * s, -.2 * s, 1.1 * s, 0, TAU); ctx.fill(); ctx.restore(); }
/* la mosca: punto negro con alitas; dizzy = vuela mareada (espiral y estrellitas) */
function kfFly(x, y, z, t, k = 1) { const p = PJ(x, y, z), s = PS(z) * k, fl = Math.sin(t * 120) > 0; ctx.fillStyle = 'rgba(220,230,240,.7)'; ctx.beginPath(); ctx.ellipse(p[0] - .6 * s, p[1] - (fl ? 1.4 : .6) * s, 1.4 * s, .7 * s, -.5, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(28,26,30)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 1.5 * s, 1 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,30,30)'; ctx.fillRect(p[0] + .8 * s, p[1] - .6 * s, .7 * s, .7 * s); }
/* estrellitas que giran (mareo) alrededor de (x, y, z) */
function kfDizzy(x, y, z, t, a = 1, R = 8) { if (a < .02) return; for (let i = 0; i < 3; i++) { const an = t * 5 + i * TAU / 3, p = PJ(x + Math.cos(an) * R, y + Math.sin(an) * R * .35, z), s = PS(z); ctx.fillStyle = `rgba(255,224,90,${a})`;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(t * 3); ctx.beginPath(); for (let k = 0; k < 10; k++) { const rr = (k % 2 ? 1 : 2.4) * s, aa = k * PI / 5; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); } }
/* una taza de té (en la punta del ala o encima de la cabeza): cuenco con el té, vapor */
function kfCup(t, x, y, z, steam = 1, bowl = false) { const p = PJ(x, y, z), s = PS(z), w = (bowl ? 9 : 5) * s, h = (bowl ? 3.5 : 4.5) * s;
  ctx.fillStyle = bowl ? 'rgb(70,60,90)' : 'rgb(232,226,210)'; ctx.beginPath(); ctx.moveTo(p[0] - w, p[1] - h); ctx.quadraticCurveTo(p[0] - w, p[1] + h * .5, p[0], p[1] + h * .4); ctx.quadraticCurveTo(p[0] + w, p[1] + h * .5, p[0] + w, p[1] - h); ctx.closePath(); ctx.fill();
  if (!bowl) { ctx.fillStyle = 'rgb(80,120,150)'; ctx.fillRect(p[0] - w, p[1] - h * .3, w * 2, h * .25); }
  ctx.fillStyle = bowl ? 'rgb(140,190,210)' : 'rgb(150,170,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - h, w * .92, Math.max(.6, w * .22), 0, 0, TAU); ctx.fill();
  if (steam > .02) steamCols(t, { x, y: y - (bowl ? 4 : 5), z }, { n: 2, h: 26, w: .7, a: .35 * steam, sway: 3, spread: 2 }); }
/* los palillos en la punta del ala: ang = hacia dónde apuntan, gap = separación de las puntas (0 = cerrados) */
function kfSticks(x, y, z, ang, gap, L = 22) { const s = PS(z); ctx.strokeStyle = 'rgb(70,36,26)'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(.8, 1.2 * s);
  for (const sg of [-1, 1]) { const a = ang + sg * gap * .5, p = PJ(x, y + sg * .8, z), q = PJ(x + Math.cos(a) * L, y + sg * .8 + Math.sin(a) * L, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
/* la caña de bambú de práctica del patito: se dobla (bend −1…1) y vuelve como un muelle */
function kfBamboo(x, z, bend, y0 = DJ.DY) { const s = PS(z), L = 34, pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push(PJ(x + Math.sin(bend * u * 1.2) * L * u * .9, y0 - L * u * Math.cos(bend * u * .8), z)); }
  const st = PJ(x, y0 - 4, z); ctx.fillStyle = 'rgb(110,108,104)'; ctx.beginPath(); ctx.ellipse(st[0], st[1], 7 * s, 4 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(126,150,70)'; ctx.lineCap = 'round'; ctx.lineWidth = 3 * s; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  ctx.fillStyle = 'rgb(90,110,50)'; for (const i of [2, 4, 6]) ctx.fillRect(pts[i][0] - 2 * s, pts[i][1] - .6 * s, 4 * s, 1.2 * s);
  const tp = pts[8]; ctx.fillStyle = 'rgb(110,160,70)'; for (const a of [-.6, .3]) { ctx.save(); ctx.translate(tp[0], tp[1]); ctx.rotate(a + bend); ctx.beginPath(); ctx.ellipse(5 * s, 0, 6 * s, 1.6 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
/* astillas de madera que saltan de un golpe (cuadraditos) */
function kfChips(t, t0, x, y, z, dir = 1, n = 8, seed = 3) { const a = t - t0; if (a < 0 || a > .8) return; for (let i = 0; i < n; i++) { const vx = dir * (60 + hsh(i, seed) * 140), vy = -(60 + hsh(i, seed + 1) * 120), p = PJ(x + vx * a, y + vy * a + 400 * a * a, z + (hsh(i, seed + 2) - .5) * 30), r = Math.max(.8, 1.4 * PS(z));
    ctx.fillStyle = hsh(i, seed + 3) < .5 ? 'rgb(190,140,90)' : 'rgb(120,80,50)'; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } }
/* líneas de velocidad horizontales (a la altura de la acción, en pantalla) */
function kfSpeed(t, k, yc = 0, h = 300) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cy = H / 2 + yc * U;
  for (let i = 0; i < 22; i++) { const y = cy + (hsh(i, 1) - .5) * h * U, L = (60 + hsh(i, 2) * 200) * U, x = ((t * (1800 + hsh(i, 3) * 1400) * U + hsh(i, 4) * W * 2) % (W * 2)) - L; ctx.fillStyle = `rgba(255,255,255,${(.18 + .3 * hsh(i, 5)) * k})`; ctx.fillRect(x, y, L, Math.max(1, 2 * U)); }
  ctx.restore(); T0(); }
/* el letrero grande (¡ÑEC!, ¡CUAAAC!) medido por el ancho, como en Planta 99 */
function kfWord(s, t, t0, t1, col = '#fff', o = {}) { if (t < t0 || t > t1) return; const a = clamp((t - t0) / .08) * clamp((t1 - t) / .25), k = 1 + .25 * Math.exp(-(t - t0) * 9);
  const p = Math.max(3, Math.round(Math.min(H / (o.size ?? 60), W * (o.w ?? .86) / (s.length * 6)) * k)), w = s.length * 6 * p; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const x = Math.round(W / 2 - w / 2 + (o.dx ?? 0) * W), y = Math.round(H * (o.y ?? .42) - 5.5 * p); pxText(ctx, s, x + p, y + p, p, '#000'); pxText(ctx, s, x, y, p, col, { shake: o.still ? 0 : Math.floor(t * 18) }); ctx.restore(); T0(); }
/* destello blanco a pantalla completa */
const kfFlash = (t, t0, d = .25, a = .8) => { const u = t - t0; if (u >= 0 && u < d) fadeTo('#fff', (1 - u / d) * a); };
