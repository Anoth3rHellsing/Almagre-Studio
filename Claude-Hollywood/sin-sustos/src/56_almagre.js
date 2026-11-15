/* =====================================================================
   FERMÍN, SIN SUSTOS · MIENTRAS TANTO, EN ALMAGRE (sábado, 21:00)
   La fiesta sorpresa en la plaza: guirnaldas, la tarta y la pancarta. Todos escondidos detrás de la fuente. Llega alguien… es Severino.
   Dos horas después llega Tito con el folleto que había en la puerta del 4.º B: «Se ha ido… por nuestros sustos». «¡Pues vamos a buscarlo!».
   ===================================================================== */
const AL = { A: 274.0, HIDE: 277.8, SEV: [278.8, 281.4], POP: 281.6, TITO: [290.2, 292.0], FOLL: [296.6, 300.4], END: 312.0 };
/* los escondidos detrás de la fuente: [id, x, z, opciones] (asoman la cabeza por encima del pilón) */
const ESCONDIDOS = [['pipa', -120, 880], ['ramiro', 0, 870], ['lola', 130, 885], ['hortensia', -240, 890], ['beige', 260, 895], ['valeria', -360, 900], ['teo', 380, 905]];
/* la mesa larga con mantel hasta el suelo: detrás se esconden todos */
function mesaLarga(t, z) { box3({ x0: -440, x1: 440, y0: -36, y1: 0, z0: z - 24, z1: z + 24 }, { front: [236, 228, 214], top: [250, 244, 232], left: [210, 200, 186], right: [210, 200, 186] }); const s = PS(z), a = PJ(-440, -36, z - 24), b = PJ(440, -36, z - 24); ctx.fillStyle = 'rgb(214,56,60)'; for (let i = 0; i < 22; i++) { const x = a[0] + (b[0] - a[0]) * (i + .5) / 22; ctx.beginPath(); ctx.moveTo(x - 9 * s, a[1]); ctx.lineTo(x + 9 * s, a[1]); ctx.lineTo(x, a[1] + 12 * s); ctx.closePath(); ctx.fill(); } }
/* la mesa con la tarta (o.lit velas encendidas) */
function mesaTarta(t, x, z, o = {}) { if (!o.noTable) box3({ x0: x - 80, x1: x + 80, y0: -62, y1: -58, z0: z - 40, z1: z + 40 }, { front: [236, 226, 206], top: [250, 244, 230] }); if (!o.noTable) for (const dx of [-74, 74]) { const a = PJ(x + dx, -58, z - 36), b = PJ(x + dx, 0, z - 36); ctx.strokeStyle = 'rgb(120,80,50)'; ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const s = PS(z), c = PJ(x, o.noTable ? -36 : -62, z); ctx.fillStyle = 'rgb(240,200,150)'; ctx.fillRect(c[0] - 30 * s, c[1] - 26 * s, 60 * s, 26 * s); ctx.fillStyle = 'rgb(250,240,236)'; ctx.fillRect(c[0] - 30 * s, c[1] - 30 * s, 60 * s, 6 * s); ctx.fillStyle = 'rgb(236,90,120)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(c[0] - 25 * s + i * 10 * s, c[1] - 24 * s, 2.4 * s, 0, PI); ctx.fill(); }
  ctx.fillStyle = 'rgb(200,60,70)'; ctx.font = `700 ${Math.max(3, 6 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Fermín', c[0], c[1] - 12 * s);
  for (let i = 0; i < 5; i++) { const cx = c[0] - 20 * s + i * 10 * s, cy = c[1] - 30 * s; ctx.fillStyle = 'rgb(120,180,240)'; ctx.fillRect(cx - 1 * s, cy - 9 * s, 2 * s, 9 * s); if (o.lit) { const fl = 1 + Math.sin(t * 21 + i) * .15; ctx.fillStyle = 'rgb(255,200,90)'; ctx.beginPath(); ctx.ellipse(cx, cy - 12 * s, 1.8 * s, 3.4 * s * fl, 0, 0, TAU); ctx.fill(); LGT(cx, cy - 12 * s, 60 * s, '255,190,110', .45); } } }
function sceneAlmagre(t) {
  if (t >= AL.FOLL[0] && t < AL.FOLL[1]) return ssFolleto(t, ...AL.FOLL);
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, hide = t > AL.HIDE && t < AL.POP, popped = t > AL.POP, pu = seg(t, AL.POP, AL.POP + .35), su = seg(t, ...AL.SEV), tu = seg(t, ...AL.TITO), out = t > 299.0;
  const wide = ctEnc(0, 860, 1.8, -100, 40, 0, 100), group = ctEnc(0, 880, 3.0, -70, 40, 0, 350), pipa = ctEnc(-120, 880, 3.6, -50, 40, 0, 300), sev = ctEnc(-380, 760, 3.2, -60, 40, 0, 330);
  SOL.on = 0; camSet(t < AL.SEV[0] ? camKeys(t, [[AL.A, push(wide, .96)], [AL.HIDE, wide]]) : t < 285.8 ? camKeys(t, [[AL.SEV[0], wide], [AL.POP, group]]) : t < 288.8 ? sev : t < AL.TITO[0] ? group : t < AL.FOLL[0] ? camKeys(t, [[AL.TITO[0], wide], [AL.TITO[1], ctEnc(-120, 820, 2.4, -80, 40, 0, 300)]]) : t < 304.4 ? pipa : t < 306.8 ? group : t < 308.8 ? ctEnc(0, 870, 4.2, -40, 40, 0, 400) : camKeys(t, [[308.8, pipa], [AL.END, push(pipa, 1.08)]]));
  fill('#1c2034');
  drawPlaza(t, { ren: 1, water: 1, hour: 20.6, night: .8, lit: 1, fiesta: true, flag: true, balcony: () => pancarta(t, '¡FELIZ CUMPLE, FERMÍN!', 'de parte de todo Almagre'),
    items: put_ => {
      put_(824, () => { mesaLarga(t, 824); mesaTarta(t, 0, 830, { lit: false, noTable: true }); });
      for (const [id, x, z] of ESCONDIDOS) { if (hide) continue; const dy = popped ? hop(pu, 30) : 0, f = { blink: blinkAt(t, x * .01), happy: !out && (popped ? t < 283.0 : true), wide: popped && t < 283.6, sad: out || win(t, 283.6, 289.0) };
        if (id === 'pipa') Object.assign(f, { talk: talk(278.0, 279.4) || talk(281.8, 282.6) || talk(300.8, 302.6) || talk(302.8, 304.4) || talk(309.0, 311.0), tears: win(t, 302.8, 308.6), happy: t > 309 || f.happy, sad: f.sad && t < 309 });
        if (id === 'ramiro') Object.assign(f, { quack: win(t, 307.4, 308.2), happy: false });
        actor(put_, id, f, x, dy, z, { flip: x > 0, noMark: !['pipa', 'ramiro'].includes(id) });
      }
      ulloas(put_, t, 0, hide ? 40 : 130, 1000, { a: .85, sad: out, boo: false, laugh: false });
      /* Severino: llega con su farol; luego mira su esfera */
      if (t > AL.SEV[0]) actor(put_, 'severino', { ...(su > 0 && su < 1 ? walk(t, .2) : {}), lantern: true, wide: win(t, AL.POP, 283.0), happy: win(t, 283.0, 284.6), talk: talk(283.0, 284.2) || talk(286.4, 288.2), blink: blinkAt(t, 6) }, lerp(-1300, -380, sm(su)), 0, 760, { flip: false });
      /* Tito llega corriendo con el folleto */
      if (t > AL.TITO[0]) actor(put_, 'tito', { ...(tu < 1 ? walk(t, .12) : {}), wide: true, sad: t > 299, talk: talk(292.2, 294.6) || talk(295.0, 296.4), blink: blinkAt(t, 1) }, lerp(-1400, -320, sm(tu)), 0, 720, { flip: false, after: () => { if (t < AL.FOLL[0]) { const p = PJ(lerp(-1400, -320, sm(tu)) + 26, -40, 719), s = PS(719); ctx.fillStyle = 'rgb(214,210,200)'; ctx.fillRect(p[0] - 7 * s, p[1] - 10 * s, 14 * s, 18 * s); ctx.fillStyle = 'rgb(110,114,122)'; ctx.fillRect(p[0] - 5 * s, p[1] - 8 * s, 10 * s, 6 * s); } } });
    } });
  postFx(t, { tone: [236, 236, 255], vig: .45 });
  if (t > AL.END - 1.4) fadeTo('#000', seg(t, AL.END - 1.4, AL.END));
}
