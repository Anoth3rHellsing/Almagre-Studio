/* =====================================================================
   ¿TRUCO O PATO? · EL PRÓLOGO (la Ribera, la noche antes) Y LOS TÍTULOS (la calabaza que se enciende)
   ===================================================================== */
DLG.push(
  { t: 16.2, who: 'pituca', mood: 'fantasma', txt: '¡Buu!', face: { laugh: true }, hold: .4 },
  { t: 19.6, who: 'ramiro', mood: 'tecnico', txt: 'Hola, Pituca.', face: { spy: true }, hold: .4 },
  { t: 23.0, who: 'pituca', mood: 'fantasma', txt: 'Antes te asustabas.', face: {}, hold: .4 },
  { t: 27.4, who: 'pituca', mood: 'fantasma', txt: 'Mañana es Noche de Ánimas.', face: {}, hold: .1 },
  { t: 30.4, who: 'pituca', mood: 'fantasma', txt: 'Nuestra noche.', face: { laugh: true }, hold: .3 },
  { t: 33.4, who: 'pituca', mood: 'fantasma', txt: 'Mañana te asusto. Prometido.', face: { laugh: true }, hold: .3 },
  { t: 37.6, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true }, hold: .6 });
LABELS.push({ t0: 2.0, t1: 6.6, big: '23:40', small: 'LA RIBERA · 30 OCT', col: '#b8c8ff' });
const RAM0_TP = { x: -160, z: 1060 }, PIT0_TP = { x: -400, z: 1000 };
function sceneProlog(t) { T_TP = t; SOL.on = 0;
  const wide = frh(-60, 1700, .62, -300, 30, -480, -260), back = frh(-160, 1250, 1.7, -60, 40, -160, 420), two = cEnc(-280, 1030, 2.3, -50, 50, 620, -100),
    ram = cEnc(-160, 1060, 3.4, -40, 40, 760, -90), pit = cEnc(-400, 1000, 3.0, -60, 40, 700, -100);
  camSet(planoTP(t, [[0, t2 => camKeys(t2, [[0, push(wide, .92)], [12.6, wide]])], [12.6, two], [18.8, ram], [22.4, pit], [26.8, two], [35.8, ram], [39.6, t2 => camKeys(t2, [[39.6, two], [PRO.END, push(wide, .96)]])]]));
  fill('#0c1020');
  const pa = pulsoTP(t, ...PRO.PITUCA, .5, 3.4), pd = seg(t, 38.0, 41.4), px = PIT0_TP.x + pd * 520, py = 30 + pd * 140;
  drawRibera(t, { hour: 23.6, mist: .65, fireflies: 1, smoke: .25, lit: .25, plums: .2, scarves: 0, birdhouses: 0, hung: 2, lanterns: { n: 6, k: .35, garland: false },
    items: put_ => {
      vecTP(put_, t, 'ramiro', ramTP(t, { blink: blinkAt(t, 1) || win(t, 8, 9.4) }), RAM0_TP.x, RAM0_TP.z, { after: () => placaTP(RAM0_TP.x + 4, 20, RAM0_TP.z - 1, 1) });
      if (pa > .01) actor(put_, 'pituca', { laugh: win(t, 15.6, 18.4) || win(t, 30, 37), wide: win(t, 22, 23.2), talk: hablaTP('pituca', t), ph: Math.floor(t * 6) % 4 }, px, py + Math.sin(t * 2.2) * 8, PIT0_TP.z, { a: .8 * pa, shadow: false, flip: pd > 0 });
    } });
  nieblaTP(t, .7, '140,150,200', .66);
  postFx(t, { tone: [222, 228, 255], vig: .6 });
  fadeTo('#000', 1 - seg(t, 0, 2.6)); if (t > PRO.END - 1.4) fadeTo('#000', seg(t, PRO.END - 1.4, PRO.END));
}
/* ---------- los títulos: en negro, una calabaza enorme se enciende y su boca tallada escribe el título ---------- */
function sceneTitulos(t) { T_TP = t; const k = insK(), a = t - TTL.A; fill('#07060a');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cx = W / 2, cy = H * .5, R = H * .34, on = clamp((a - 1.6) / 1.2) * (.86 + .14 * Math.sin(a * 13) * Math.sin(a * 4.1));
  /* la luz de dentro, alrededor */ if (on > 0) { const g = ctx.createRadialGradient(cx, cy, R * .2, cx, cy, R * 2.2); g.addColorStop(0, `rgba(255,140,40,${.3 * on})`); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  /* los gajos */ for (const [dx, w, c] of [[-.62, .5, [120, 50, 10]], [.62, .5, [120, 50, 10]], [-.3, .55, [170, 76, 16]], [.3, .55, [170, 76, 16]], [0, .5, [200, 96, 24]]]) { const lc = mixc(c, mixc(c, [255, 170, 60], .45), on); ctx.fillStyle = cssc(lc); ctx.beginPath(); ctx.ellipse(cx + dx * R, cy, R * w * 1.1, R * .82, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(50,70,24)'; ctx.fillRect(cx - R * .05, cy - R * .98, R * .1, R * .2);
  /* los ojos y la boca tallados (brillan por dentro) */ const glow = `rgba(255,${200 + 40 * on | 0},${100 + 60 * on | 0},${.15 + .85 * on})`; ctx.fillStyle = on > .02 ? glow : 'rgb(30,10,4)';
  ctx.beginPath(); for (const s of [-1, 1]) { ctx.moveTo(cx + s * R * .42, cy - R * .42); ctx.lineTo(cx + s * R * .14, cy - R * .1); ctx.lineTo(cx + s * R * .62, cy - R * .1); } ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx - R * .78, cy + R * .12); for (let i = 0; i <= 10; i++) ctx.lineTo(cx - R * .78 + i * R * .156, cy + R * (i % 2 ? .3 : .14)); ctx.lineTo(cx + R * .6, cy + R * .6); ctx.lineTo(cx - R * .6, cy + R * .6); ctx.closePath(); ctx.fill();
  /* el título, tallado en la boca */ if (a > 3.4) { const u = clamp((a - 3.4) / 1.4); ctx.save(); ctx.beginPath(); ctx.rect(cx - R, cy + R * .1, R * 2 * u, R * .6); ctx.clip(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${R * .3}px "Creepster", "Bebas Neue", cursive`;
    ctx.fillStyle = 'rgb(60,16,4)'; ctx.fillText('¿TRUCO O PATO?', cx + 4 * k, cy + R * .38 + 4 * k); ctx.fillStyle = 'rgb(255,236,170)'; ctx.fillText('¿TRUCO O PATO?', cx, cy + R * .38); ctx.restore(); }
  /* murciélagos de papel que cruzan */ for (let i = 0; i < 7; i++) { const u = (a * .11 + hsh(i, 1)) % 1, x = lerp(-W * .1, W * 1.1, u), y = H * (.12 + hsh(i, 2) * .25) + Math.sin(a * 3 + i) * 12 * k, fl = Math.sin(a * 14 + i * 2), s = (10 + hsh(i, 3) * 8) * k;
    ctx.fillStyle = 'rgb(16,12,20)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * 1.6, y - s * fl * .8); ctx.lineTo(x - s * .9, y + s * .3); ctx.lineTo(x, y + s * .5); ctx.lineTo(x + s * .9, y + s * .3); ctx.lineTo(x + s * 1.6, y - s * fl * .8); ctx.fill(); }
  ctx.restore(); T0();
  titleText('ALMAGRE STUDIOS PRESENTA', W / 2, H * .08, 40 * k, '#f4e6d0', { a: clamp(a / .6) * (1 - clamp((a - 4.4) / .6)), spacing: 6 * k });
  titleText('un especial de la Noche de Ánimas', W / 2, H * .94, 44 * k, '#ffb070', { a: clamp((a - 6.4) / .8), font: '"Caveat", cursive', weight: 700 });
  fadeTo('#000', 1 - seg(t, TTL.A, TTL.A + .5)); if (t > TTL.END - .8) fadeTo('#000', seg(t, TTL.END - .8, TTL.END));
}
