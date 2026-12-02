/* =====================================================================
   ALTA VOZ · PROMO 4 · «HOY» (sufijo P4). Viernes por la mañana. Sin destripes. Ver COMO.md.
     0:00  a oscuras, el panel de LED de los títulos (apagado) zumba; HOY se enciende letra a letra, con el relé y la nota de cada letra de
           los títulos, y el golpe de los títulos de la película;
     0:02,5 debajo, el reloj del mismo panel: 20:00 (los dos puntos laten) y «esta noche»; el panel se apaga con el zumbido que se muere;
     0:06,4 en lo oscuro, un farol quieto que brilla (la llama sin ojos: nadie enciende nada, ya está encendido) y «Tráete luz.»;
     0:13,4 el cartel común con HOY · 20:00, sobre el golpe de la canción final.
   ===================================================================== */
const P4 = { DUR: 20.5, LETRAS: [0, .36, .72], GOLPE: 1.15, DIG: [2.5, 2.74, 2.98, 3.22, 3.46], NOCHE: 4.0, APAGA: 5.8, FAROL: 6.3, LUZ: 8.9, CARTEL: 13.4 };
/* las letras que faltan en el letrero de los títulos (TIT_AV solo tiene A L T V O Z), en la misma rejilla de cinco por siete */
const GLIFOS_P4 = { H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  '2': ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'], '0': ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'], ':': ['.', '.', '#', '.', '#', '.', '.'] };
const glifoP4 = ch => GLIFOS_P4[ch] || TIT_AV.GLIFOS[ch];
/* un letrero de LED con las letras que hagan falta: on(k) da cuánto está encendido el glifo k (0…1) · golpe (destello) · rejilla (0…1: los apagados) · a */
function ledP4(txt, cx, cy, pitch, o = {}) { const L = TIT_AV.LED, letras = [...txt], ancho = ch => ch === ' ' ? 2 : glifoP4(ch)[0].length, cols = letras.reduce((s, c) => s + ancho(c) + 1, 0) - 1;
  const x0 = cx - (cols - 1) * pitch / 2, y0 = cy - 3 * pitch, rd = pitch * .4, golpe = clamp(o.golpe ?? 0), a0 = o.a ?? 1, rej = (o.rejilla ?? 0) * a0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (rej > .01) { ctx.fillStyle = `rgba(60,84,72,${.34 * rej})`; for (let c = -1; c <= cols; c++) for (let r = -1; r <= 7; r++) { ctx.beginPath(); ctx.arc(x0 + c * pitch, y0 + r * pitch, rd * .6, 0, TAU); ctx.fill(); } }
  ctx.globalCompositeOperation = 'lighter'; let col = 0, k = 0;
  for (const ch of letras) { if (ch === ' ') { col += 3; continue; } const g = glifoP4(ch), on = clamp(o.on ? o.on(k) : 1) * a0;
    if (on > .01) { const a = on * (1 + .7 * golpe), rr = rd * (1 + .18 * golpe);
      g.forEach((row, r) => [...row].forEach((c, cc) => { if (c !== '#') return; const x = x0 + (col + cc) * pitch, y = y0 + r * pitch;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, rr * 3.6); gr.addColorStop(0, `rgba(${L[0]},${L[1]},${L[2]},${.36 * Math.min(1, a)})`); gr.addColorStop(1, `rgba(${L[0]},${L[1]},${L[2]},0)`); ctx.fillStyle = gr; ctx.fillRect(x - rr * 3.6, y - rr * 3.6, rr * 7.2, rr * 7.2);
        ctx.fillStyle = `rgba(${L[0]},${L[1]},${L[2]},${Math.min(1, a)})`; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); })); }
    col += g[0].length + 1; k++; }
  ctx.restore(); T0(); }
/* cómo prende un LED: parpadea un cuarto de segundo (como un fluorescente) y se queda; t0 = cuándo empieza */
const prendeP4 = (t, t0, s = 0) => t < t0 ? 0 : t < t0 + .05 ? 1 : t < t0 + .26 ? (hsh(Math.floor(t * 38), s + 3) > .4 ? 1 : .18) : 1;
/* el panel: HOY y, debajo, 20:00 */
function panelP4(u) { const k = kPRM(), cx = W / 2, apaga = P4.APAGA, fin = u < apaga ? 1 : u < apaga + .5 ? (hsh(Math.floor(u * 30), 7) > .5 ? 1 - seg(u, apaga, apaga + .5) : .25 * (1 - seg(u, apaga, apaga + .5))) : 0;
  fill('#000');
  /* el viñeteado: un verde frío que respira con el zumbido */
  haloPRM(cx, H * .43, W * .95, '30,70,52', (.2 + .04 * Math.sin(u * 50)) * clamp(u / .4 + .3) * (u < apaga + .6 ? 1 : 0) * Math.max(fin, .2));
  const g = u >= P4.GOLPE ? Math.exp(-(u - P4.GOLPE) * 4) : 0, p1 = W * .8 / 17, p2 = W * .8 / 27, y1 = H * .36, y2 = H * .585;
  ledP4('HOY', cx, y1, p1, { on: i => prendeP4(u, P4.LETRAS[i], i) * fin, golpe: g, rejilla: clamp(.55 + u * 2) * (u < apaga ? 1 : 1 - seg(u, apaga, apaga + .6)) });
  /* el barrido del golpe: una raya de luz que cruza el panel */ if (g > .02) { const xr = lerp(-W * .1, W * 1.1, seg(u, P4.GOLPE, P4.GOLPE + .55)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createLinearGradient(xr - W * .12, 0, xr + W * .12, 0); gr.addColorStop(0, 'rgba(200,255,224,0)'); gr.addColorStop(.5, `rgba(200,255,224,${.28 * g})`); gr.addColorStop(1, 'rgba(200,255,224,0)'); ctx.fillStyle = gr; ctx.fillRect(0, y1 - 5 * p1, W, 10 * p1); ctx.restore(); T0(); }
  const dos = u > P4.DIG[2] + .24 ? (Math.floor((u - P4.DIG[2]) * 2) % 2 === 0 ? 1 : .22) : 1;
  ledP4('20:00', cx, y2, p2, { on: i => prendeP4(u, P4.DIG[i], i + 5) * fin * (i === 2 ? dos : 1), rejilla: seg(u, P4.DIG[0] - .5, P4.DIG[0]) * (u < apaga ? 1 : 1 - seg(u, apaga, apaga + .6)) });
  /* «esta noche», en cálido (lo único cálido del panel: Almagre) */
  const an = clamp((u - P4.NOCHE) / .5) * fin; if (an > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = an; ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `italic ${40 * k}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(255,190,90,.5)'; ctx.shadowBlur = 14 * k; ctx.fillText('esta noche', cx, y2 + 6.2 * p2); ctx.restore(); T0(); }
  fadeTo('#fff', .1 * g); }
/* EL FAROL, quieto en lo oscuro: ya brilla (la llama sin ojos); el halo respira, el polvo sube despacio por su luz; «Tráete luz.» */
function farolP4(u) { const k = kPRM(), d = P4.CARTEL - P4.FAROL, e = clamp(u / d), cx = W / 2, ent = sm(seg(u, 0, 1.4)), resp = .86 + .08 * Math.sin(u * 2.2) + .04 * Math.sin(u * 5.7 + 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(2,3,8)'); gr.addColorStop(.62, 'rgb(6,8,18)'); gr.addColorStop(.7, 'rgb(10,12,24)'); gr.addColorStop(1, 'rgb(3,3,8)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const ps = lerp(12, 13.4, sm(e)); camSet(cEnc(0, 300, ps, 13, 240, 0, -40));
  const [bx, by] = toPx(PJ(0, 0, 300)), [lx, ly] = toPx(PJ(0, -8.8, 300)), a = ent * resp;
  /* la luz en el suelo y en el aire (detrás del farol) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  { const g2 = ctx.createRadialGradient(bx, by, 0, bx, by, W * .55); g2.addColorStop(0, `rgba(90,140,255,${.34 * a})`); g2.addColorStop(1, 'rgba(90,140,255,0)'); ctx.fillStyle = g2; ctx.translate(bx, by); ctx.scale(1, .22); ctx.translate(-bx, -by); ctx.fillRect(bx - W * .55, by - W * .55, W * 1.1, W * 1.1); }
  ctx.restore(); T0();
  haloPRM(lx, ly, W * .9, '60,100,220', .2 * a); haloPRM(lx, ly, W * .42, '110,160,255', .3 * a);
  tablaPRM(put_ => put_(300, () => farolCV(0, 0, 300, { t: u, llama: 1, ojos: false, calor: 0, luz: 0, marca: false, k: 1 })));
  /* el resplandor por delante y el polvo que sube por la luz */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  { const g3 = ctx.createRadialGradient(lx, ly, 0, lx, ly, W * .16); g3.addColorStop(0, `rgba(170,210,255,${.32 * a})`); g3.addColorStop(1, 'rgba(170,210,255,0)'); ctx.fillStyle = g3; ctx.fillRect(lx - W * .16, ly - W * .16, W * .32, W * .32); }
  for (let i = 0; i < 26; i++) { const vy = 14 + 22 * hsh(i, 41), y = ly + W * .3 - ((u * vy + hsh(i, 42) * 400) % 420) * k, x = lx + (hsh(i, 43) - .5) * W * .6 + Math.sin(u * .7 + i) * 10 * k, dd = Math.hypot((x - lx) / (W * .34), (y - ly) / (W * .44));
    const al = clamp(1 - dd) * a * (.35 + .4 * hsh(i, 44)); if (al < .02) continue; ctx.fillStyle = `rgba(190,215,255,${al})`; ctx.beginPath(); ctx.arc(x, y, (1 + 1.6 * hsh(i, 45)) * k, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
  /* «Tráete luz.» */
  const ut = u - (P4.LUZ - P4.FAROL), at = clamp(ut / .7); if (at > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = at; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const px = 92 * k, y = H * .19 + (1 - sm(at)) * 16 * k;
    ctx.font = `italic 700 ${px}px "Playfair Display", serif`; ctx.shadowColor = 'rgba(110,160,255,.85)'; ctx.shadowBlur = 30 * k; ctx.fillStyle = 'rgb(236,242,255)'; ctx.fillText('Tráete luz.', cx, y); ctx.shadowBlur = 0; ctx.fillText('Tráete luz.', cx, y); ctx.restore(); T0(); }
  fadeTo('#000', 1 - ent); fadeTo('#000', seg(u, d - .45, d)); }
PROMOS[4] = {
  DUR: P4.DUR, vol: 1.04,
  segs: [{ s0: 0, s1: P4.FAROL, nombre: 'Hoy', draw: u => panelP4(u) },
    { s0: P4.FAROL, s1: P4.CARTEL, nombre: 'Tráete luz', draw: u => farolP4(u) },
    { s0: P4.CARTEL, s1: P4.DUR, nombre: 'Hoy · 20:00', draw: u => cartelPRM(u, { fecha: 'HOY · 20:00', dur: P4.DUR - P4.CARTEL }) }],
  son: E => { const X = SON_AV.AVTTL, put = (t, f) => E.push([Math.round(t * 1000) / 1000, f]);
    /* el zumbido de la red (50 y 100 Hz y su chisporroteo) hasta que el panel se apaga y el zumbido se muere */
    put(0, a => { const d = P4.APAGA + .55, s = planoSV(50, a, d, .016, 'sawtooth'); s.frequency.setValueAtTime(50, a); s.frequency.setValueAtTime(50, a + P4.APAGA); s.frequency.exponentialRampToValueAtTime(22, a + d);
      const s2 = planoSV(100, a, d, .006, 'sine'); s2.frequency.setValueAtTime(100, a + P4.APAGA); s2.frequency.exponentialRampToValueAtTime(40, a + d);
      ruidoMN(a, d, { type: 'bandpass', f: 3200, q: 1.2, vol: .006, atk: .2, rel: .5 }); });
    /* cada letra: el relé (el de Niebla al encenderse) y su nota del riff de Ramiro, como en los títulos */
    P4.LETRAS.forEach((t, i) => put(t, a => { enciendeNieblaAV(a, .4); const n = [64, 67, 69][i]; campanillaAV(n + 12, a, .75); mbox(n + 12, a, .5); noiseHit(a, .015, { type: 'highpass', f: 5000, vol: .03 }); }));
    /* el golpe de los títulos de la película (el plato al revés, el acorde de espías, la firma) */
    muevePRM(E, X.titulo - .4, X.titulo + 2.2, P4.GOLPE - .4); put(P4.GOLPE - .6, a => platoRevesAV(a, .6, .8));
    /* el reloj: un clic por dígito y un tic por latido de los dos puntos */
    P4.DIG.forEach((t, i) => put(t, a => { tacSV(a, .45, i); noiseHit(a, .012, { type: 'highpass', f: 4500, vol: .02 }); tone(1320 + 110 * i, a, .06, .008, 'square'); }));
    for (let j = 1; j <= 5; j++) put(P4.DIG[2] + j * .5, a => ticRelojAV4(a, .7, j));
    put(P4.NOCHE, a => { pianoAV(76, a, 2.4, .35, { vel: .35 }); pianoAV(83, a + .2, 2.2, .25, { vel: .3 }); });
    /* el apagón: el golpe del interruptor */ put(P4.APAGA, a => { thump(a, .35, 60); noiseHit(a, .05, { type: 'bandpass', f: 1200, q: 1.5, vol: .05 }); });
    /* el farol: un acorde tibio, el motivo de Piloto en la caja de música, el crepitar de la llama */
    put(P4.FAROL + .2, a => { pad([45, 52, 57, 61, 64], a, P4.CARTEL - P4.FAROL - .4, .55); cuerdasMN([33, 45], a, P4.CARTEL - P4.FAROL - .5, .5, { atk: 1.5, rel: 1.2, f: 800 }); });
    FOSFORO_AV.piloto.forEach(([d, n]) => put(P4.FAROL + 1.1 + d * 1.4, a => mbox(n, a, .6)));
    for (let j = 0; j < 40; j++) put(P4.FAROL + .6 + j * .16 + .1 * hsh(j, 61), a => noiseHit(a, .02 + .03 * hsh(j, 62), { type: 'lowpass', f: 900 + 900 * hsh(j, 63), vol: .03 + .03 * hsh(j, 64), brown: true }));
    put(P4.LUZ, a => { campanillaAV(81, a, 1.1); pianoAV(69, a, 3, .4, { vel: .4 }); pianoAV(76, a + .05, 3, .3, { vel: .35 }); });
    sonCartelPRM(E, P4.CARTEL, P4.DUR - P4.CARTEL); },
  lechos: (t, S) => t < P4.APAGA ? AVTTL.A + 4 : t >= P4.CARTEL ? GOLPE_PRM() + (t - P4.CARTEL - .35) : null,
};
