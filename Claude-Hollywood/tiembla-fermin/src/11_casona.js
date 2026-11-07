/* =====================================================================
   ¡TIEMBLA, FERMÍN! · LA CASONA: materiales y utilería de la Mansión Ulloa (se pintan una vez)
   Lo que se ve es lo que la casa ES y lo que le pasó: papel de damasco con su motivo pieza a pieza, desteñido
   por franjas, manchas de agua con su cerco, moho, tiras despegadas que enseñan el yeso, el rectángulo más
   oscuro donde colgó un cuadro; boiserie de nogal con paneles en relieve; techos artesonados con rosetones;
   piedra del sótano con verdín y la línea del agua; alfombras persas gastadas; telarañas en las esquinas.
   ===================================================================== */
const CAS = {};   // texturas y sprites de la casa (se llenan en casonaPaint)
/* ---------- motivo de damasco (simétrico, ~ s cm de alto) ---------- */
function damaskMotif(g, cx, cy, s, col, a) {
  g.save(); g.translate(cx, cy); g.fillStyle = cssc(col, a);
  for (const sx of [1, -1]) { g.save(); g.scale(sx, 1);
    g.beginPath(); g.moveTo(0, -s * .5); g.bezierCurveTo(s * .12, -s * .38, s * .05, -s * .26, s * .16, -s * .2); g.bezierCurveTo(s * .3, -s * .14, s * .32, -s * .02, s * .2, s * .04); g.bezierCurveTo(s * .3, s * .1, s * .28, s * .26, s * .12, s * .3); g.bezierCurveTo(s * .08, s * .38, s * .04, s * .44, 0, s * .5); g.closePath(); g.fill();
    /* hojas de acanto que salen hacia fuera */
    g.beginPath(); g.moveTo(s * .14, -s * .08); g.quadraticCurveTo(s * .42, -s * .2, s * .38, s * .02); g.quadraticCurveTo(s * .3, -s * .04, s * .14, -s * .02); g.fill();
    g.beginPath(); g.moveTo(s * .12, s * .2); g.quadraticCurveTo(s * .36, s * .26, s * .3, s * .42); g.quadraticCurveTo(s * .22, s * .3, s * .1, s * .26); g.fill();
    g.restore(); }
  /* el centro vaciado (se ve el fondo) y un botón */
  g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(0, -s * .04, s * .06, s * .16, 0, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
  g.beginPath(); g.arc(0, -s * .04, s * .03, 0, TAU); g.fill();
  g.restore();
}
/* ---------- telaraña de esquina (radios + espiral) ---------- */
function cobweb(g, x, y, r, a0, a1, a = .5, seed = 1) {
  const rr = mulberry32(seed), n = 7, rad = [];
  g.save(); g.strokeStyle = `rgba(236,236,240,${a})`; g.lineWidth = .35; g.lineCap = 'round';
  for (let i = 0; i <= n; i++) { const an = lerp(a0, a1, i / n) + (rr() - .5) * .06, L = r * (.75 + rr() * .3); rad.push([an, L]); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * L, y + Math.sin(an) * L); g.stroke(); }
  for (let k = 1; k < 9; k++) { const f = k / 9; g.beginPath(); for (let i = 0; i <= n; i++) { const [an, L] = rad[i], d = L * f, px = x + Math.cos(an) * d, py = y + Math.sin(an) * d; if (i === 0) g.moveTo(px, py); else { const [ap] = rad[i - 1], mid = (an + ap) / 2, dm = d * .9; g.quadraticCurveTo(x + Math.cos(mid) * dm, y + Math.sin(mid) * dm, px, py); } } g.stroke(); }
  /* hilos rotos que cuelgan */
  for (let k = 0; k < 3; k++) { const [an, L] = rad[(rr() * n) | 0], px = x + Math.cos(an) * L * .7, py = y + Math.sin(an) * L * .7; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 2, py + 8, px + (rr() - .5) * 6, py + 10 + rr() * 16); g.stroke(); }
  g.restore();
}
/* ---------- pared de la casona: papel arriba, boiserie abajo, molduras ---------- */
/* o = {seed, paper: [c1, c2], motif: 'damask'|'stripe'|'floral'|'plain', wains: altura de la boiserie (0 = sin), wood, rail, crown,
        frames: [[x, y, w, h]] (marcas de cuadros), peel, water, mold, webs, holes: [[x0, x1, yTop, yBot]] (huecos: puertas, se pintan su jamba)} */
function mansionWall(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.15), g = T.g, r = mulberry32(o.seed ?? 3), [c1, c2] = o.paper || [[120, 40, 46], [168, 82, 76]], wh = o.wains ?? 110, wood = o.wood || [86, 52, 34];
  const yP = o.crown ?? 22, yW = h - wh;
  /* papel */
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, cssc(shc(c1, -.08))); bg.addColorStop(.5, cssc(c1)); bg.addColorStop(1, cssc(shc(c1, -.05))); g.fillStyle = bg; g.fillRect(0, yP, w, yW - yP);
  g.save(); g.beginPath(); g.rect(0, yP, w, yW - yP); g.clip();
  const motif = o.motif || 'damask';
  if (motif === 'damask') { const pw = o.pw ?? 40, ph = pw * 1.45; for (let x = -pw, i = 0; x < w + pw; x += pw, i++) for (let y = yP - ph + (i % 2) * ph / 2; y < yW + ph; y += ph) { const cx = x + pw / 2, cy = y + ph / 2;
      damaskMotif(g, cx, cy, ph * .7, c2, .42 + r() * .08); damaskMotif(g, cx + .5, cy - .5, ph * .7, shc(c2, .3), .1);
      g.strokeStyle = cssc(shc(c2, .35), .35); g.lineWidth = .35; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy - ph * .3); g.quadraticCurveTo(cx + sx * ph * .14, cy - ph * .1, cx + sx * ph * .08, cy + ph * .16); g.stroke(); }
      const fx = cx + pw / 2, fy = cy + ph / 2; g.fillStyle = cssc(c2, .35); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + PI / 4; g.beginPath(); g.ellipse(fx + Math.cos(a) * 2.6, fy + Math.sin(a) * 2.6, 2.6, 1.1, a, 0, TAU); g.fill(); } } }
  else if (motif === 'stripe') { const sw = o.pw ?? 18; for (let x = 0; x < w; x += sw * 2) { g.fillStyle = cssc(c2, .5); g.fillRect(x, yP, sw, yW); g.fillStyle = cssc(shc(c2, .3), .25); g.fillRect(x + sw * .4, yP, 1.2, yW); for (let y = yP + 20; y < yW; y += 40) { g.fillStyle = cssc(shc(c2, .2), .45); g.beginPath(); g.arc(x + sw * 1.5, y + (x / sw % 4) * 5, 2.4, 0, TAU); g.fill(); } } }
  else if (motif === 'floral') { for (let i = 0; i < w * (yW - yP) / 260; i++) { const x = r() * w, y = yP + r() * (yW - yP), s = 4 + r() * 5; g.strokeStyle = cssc(shc(c2, -.2), .4); g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s, y + s * 2, x - s * .4, y + s * 3.4); g.stroke();
      for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; g.fillStyle = cssc(c2, .55); g.beginPath(); g.ellipse(x + Math.cos(a) * s * .5, y + Math.sin(a) * s * .5, s * .45, s * .25, a, 0, TAU); g.fill(); } g.fillStyle = cssc(shc(c2, .5), .7); g.beginPath(); g.arc(x, y, s * .22, 0, TAU); g.fill(); } }
  /* costuras del papel cada 54 cm, con un leve desajuste */
  for (let x = r() * 54; x < w; x += 54) { g.fillStyle = 'rgba(40,20,20,.25)'; g.fillRect(x, yP, .6, yW); g.fillStyle = 'rgba(255,240,220,.12)'; g.fillRect(x + .6, yP, .6, yW); }
  /* envejecido: desteñido por franjas (la luz de las ventanas), manchas grandes */
  for (let i = 0; i < 4; i++) { const x = r() * w, ww = 60 + r() * 160, gr = g.createLinearGradient(x, 0, x + ww, 0); gr.addColorStop(0, 'rgba(236,214,180,0)'); gr.addColorStop(.5, `rgba(236,214,180,${.08 + r() * .1})`); gr.addColorStop(1, 'rgba(236,214,180,0)'); g.fillStyle = gr; g.fillRect(x, yP, ww, yW); }
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 26; i++) { const x = r() * w, y = yP + r() * (yW - yP), rr = 20 + r() * 80, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${r() < .6 ? '150,120,80' : '90,80,70'},${.1 + r() * .18})`); rg.addColorStop(1, 'rgba(150,120,80,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over';
  /* marcas de cuadros que ya no están: el papel se conservó más oscuro y queda la línea de polvo */
  for (const [x, y, fw, fh] of o.frames || []) { g.fillStyle = cssc(shc(c1, -.1), .5); g.fillRect(x, y, fw, fh); g.fillStyle = 'rgba(70,56,40,.35)'; g.fillRect(x, y, fw, 1.2); g.strokeStyle = 'rgba(40,20,16,.4)'; g.lineWidth = .8; g.beginPath(); g.moveTo(x + fw / 2, y); g.lineTo(x + fw * .2, yP + 8); g.lineTo(x + fw * .8, yP + 8); g.closePath(); g.stroke(); g.fillStyle = 'rgba(60,50,40,.8)'; g.beginPath(); g.arc(x + fw / 2, yP + 8, 1.4, 0, TAU); g.fill(); }
  /* manchas de agua desde arriba con su cerco */
  for (let i = 0; i < (o.water ?? 3); i++) { const x = r() * w, ww = 30 + r() * 90, L = 60 + r() * 160; const P = [[x - ww / 2, yP]]; for (let k = 0; k <= 10; k++) { const u = k / 10; P.push([x - ww / 2 + u * ww + (r() - .5) * 10, yP + L * (.6 + .4 * Math.sin(u * PI)) + (r() - .5) * 18]); } P.push([x + ww / 2, yP]);
    wcWash(g, P, [150, 120, 80], .35, { reserve: false, amt: 3, seed: i * 9 + 1, edgeA: .55, edgeW: 1.4, step: 8 }); wcWash(g, P.map(p => [x + (p[0] - x) * .7, yP + (p[1] - yP) * .75]), [130, 100, 70], .2, { reserve: false, amt: 3, seed: i * 9 + 2, edgeA: .4, step: 8 }); }
  /* moho: motas verdes oscuras en racimos */
  for (let i = 0; i < (o.mold ?? 5); i++) { const x = r() * w, y = yW - r() * 120; for (let k = 0; k < 60; k++) { const a = r() * TAU, d = Math.pow(r(), 1.6) * 26; g.fillStyle = `rgba(${40 + r() * 30},${56 + r() * 30},${36 + r() * 20},${.2 + r() * .4})`; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .7, .4 + r() * 1.4, 0, TAU); g.fill(); } }
  /* tiras despegadas: el yeso debajo, la solapa enrollada y su sombra */
  for (let i = 0; i < (o.peel ?? 3); i++) { const x = r() * (w - 60) + 10, y = yP + 30 + r() * (yW - yP - 160), pw2 = 12 + r() * 22, ph2 = 26 + r() * 60;
    const P = [[x, y], [x + pw2, y + r() * 8], [x + pw2 - r() * 6, y + ph2], [x + pw2 * .3, y + ph2 + 8], [x - 2, y + ph2 * .6]]; g.fillStyle = cssc(mixc(c1, [170, 156, 132], .55)); g.fill(pPolys([P])); g.strokeStyle = 'rgba(70,50,40,.5)'; g.lineWidth = .7; g.stroke(pPolys([P]));
    for (let k = 0; k < 20; k++) { g.fillStyle = `rgba(150,130,100,${r() * .3})`; g.fillRect(x + r() * pw2, y + r() * ph2, 1.2, .8); }
    const fx = x + pw2 * .5, fy = y + ph2 + 6; g.fillStyle = 'rgba(30,14,14,.35)'; g.beginPath(); g.ellipse(fx + 3, fy + 4, pw2 * .45, 7, -.2, 0, TAU); g.fill();
    g.fillStyle = cssc(mixc(c1, [190, 176, 150], .35)); g.beginPath(); g.moveTo(x + pw2 * .1, y + ph2 * .9); g.quadraticCurveTo(fx + pw2 * .6, fy - 2, fx + pw2 * .2, fy + 10); g.quadraticCurveTo(fx - pw2 * .3, fy + 6, x + pw2 * .1, y + ph2 * .9); g.fill(); }
  g.restore();
  /* moldura de techo (cornisa con dentículos) y friso */
  const cr = g.createLinearGradient(0, 0, 0, yP); cr.addColorStop(0, 'rgb(200,190,170)'); cr.addColorStop(.45, 'rgb(236,226,206)'); cr.addColorStop(.55, 'rgb(170,158,138)'); cr.addColorStop(1, 'rgb(214,204,184)'); g.fillStyle = cr; g.fillRect(0, 0, w, yP);
  for (let x = 2; x < w; x += 7) { g.fillStyle = 'rgba(90,76,60,.45)'; g.fillRect(x + 4, yP * .55, 3, yP * .25); }
  g.fillStyle = 'rgba(60,46,36,.5)'; g.fillRect(0, yP - 1, w, 1.5);
  /* riel de cuadros */
  if (o.rail !== false) { const yr = yP + 24; g.fillStyle = 'rgb(96,64,42)'; g.fillRect(0, yr, w, 3.5); g.fillStyle = 'rgba(255,220,180,.25)'; g.fillRect(0, yr, w, .8); }
  /* boiserie: largueros y paneles con relieve (luz arriba a la izquierda) */
  if (wh > 0) {
    woodGrain(g, 0, yW, w, wh, wood, r, { gap: 2, knots: false });
    const pwd = o.panel ?? 70; for (let x = 10; x + pwd - 10 < w; x += pwd) { const px = x + 6, py = yW + 18, pw3 = pwd - 12, phh = wh - 36;
      g.fillStyle = cssc(shc(wood, -.18)); g.fillRect(px, py, pw3, phh); woodGrain(g, px + 4, py + 4, pw3 - 8, phh - 8, shc(wood, .06), r, { gap: 1.6, knots: true });
      g.fillStyle = 'rgba(255,226,190,.28)'; g.fillRect(px, py, pw3, 1.4); g.fillRect(px, py, 1.4, phh); g.fillStyle = 'rgba(20,10,6,.5)'; g.fillRect(px, py + phh - 1.6, pw3, 1.6); g.fillRect(px + pw3 - 1.6, py, 1.6, phh);
      g.fillStyle = 'rgba(255,226,190,.16)'; g.fillRect(px + 4, py + phh - 5, pw3 - 8, 1); g.fillStyle = 'rgba(20,10,6,.35)'; g.fillRect(px + 4, py + 4, pw3 - 8, 1); }
    g.fillStyle = cssc(shc(wood, -.3)); g.fillRect(0, yW - 5, w, 6); g.fillStyle = 'rgba(255,226,190,.3)'; g.fillRect(0, yW - 5, w, 1);   // tapajuntas (chair rail)
    g.fillStyle = cssc(shc(wood, -.42)); g.fillRect(0, h - 14, w, 14); g.fillStyle = 'rgba(255,226,190,.2)'; g.fillRect(0, h - 14, w, 1);   // zócalo
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(230,200,160,${.08 + r() * .15})`; g.lineWidth = .4; const x = r() * w, y = yW + r() * wh; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3 + r() * 10, y + (r() - .5) * 3); g.stroke(); }   // arañazos
  }
  /* telarañas en las esquinas de arriba */
  if (o.webs !== false) { cobweb(g, 0, yP, 46 + r() * 30, 0, PI / 2, .45, 3); cobweb(g, w, yP, 46 + r() * 30, PI / 2, PI, .45, 4); }
  wcTex(g, T.c.width, T.c.height, .3, .25);
  return T;
}
/* ---------- techo artesonado visto desde abajo (u = x, v del fondo al frente) ---------- */
function matCoffer(w, h, o = {}) {
  const T = tex(w, h, o.d ?? .8), g = T.g, r = mulberry32(o.seed ?? 5), S = o.cell ?? 120, base = o.c || [214, 204, 186];
  g.fillStyle = cssc(base); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) {
    const m = 14, ix = x + m, iy = y + m, iw = S - m * 2;
    const gr = g.createLinearGradient(ix, iy, ix + iw, iy + iw); gr.addColorStop(0, cssc(shc(base, -.25))); gr.addColorStop(1, cssc(shc(base, -.08))); g.fillStyle = gr; g.fillRect(ix, iy, iw, iw);
    g.fillStyle = 'rgba(255,250,236,.35)'; g.fillRect(ix + iw - 3, iy, 3, iw); g.fillRect(ix, iy + iw - 3, iw, 3); g.fillStyle = 'rgba(40,30,24,.3)'; g.fillRect(ix, iy, iw, 3); g.fillRect(ix, iy, 3, iw);
    const cx = x + S / 2, cy = y + S / 2; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.fillStyle = cssc(shc(base, -.05)); g.beginPath(); g.ellipse(cx + Math.cos(a) * 9, cy + Math.sin(a) * 9, 8, 3.4, a, 0, TAU); g.fill(); } g.fillStyle = cssc(shc(base, -.3)); g.beginPath(); g.arc(cx, cy, 4, 0, TAU); g.fill();
    if (r() < .35) cobweb(g, ix, iy, 18 + r() * 14, 0, PI / 2, .4, x + y);
  }
  if (o.medallion) { const [mx, my, mr] = o.medallion; for (let k = 4; k > 0; k--) { g.fillStyle = cssc(shc(base, k % 2 ? .1 : -.15)); g.beginPath(); g.arc(mx, my, mr * k / 4, 0, TAU); g.fill(); } for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; g.fillStyle = cssc(shc(base, -.08)); g.beginPath(); g.ellipse(mx + Math.cos(a) * mr * .7, my + Math.sin(a) * mr * .7, mr * .2, mr * .08, a, 0, TAU); g.fill(); } }
  /* humedad y una grieta larga */
  for (let i = 0; i < 4; i++) wcWash(g, ellP(r() * w, r() * h, 40 + r() * 90, 30 + r() * 60, 20), [150, 126, 90], .3, { reserve: false, amt: 6, seed: i + 30, edgeA: .5, step: 10 });
  { let x = r() * w, y = 0; const P = [[x, y]]; while (y < h) { x += (r() - .5) * 26; y += 10 + r() * 14; P.push([x, y]); } wcInk(g, P, .9, .6, 2, .15, [70, 60, 50]); }
  wcTex(g, T.c.width, T.c.height, .25, .25);
  return T;
}
/* ---------- piedra del sótano: sillares con mortero, verdín, la línea del agua y lo mojado ---------- */
function matStone(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1), g = T.g, r = mulberry32(o.seed ?? 7), base = o.c || [120, 116, 108], CH = o.course ?? 38, wl = o.water;   // wl = altura de la línea del agua (y de la textura)
  g.fillStyle = 'rgb(60,58,54)'; g.fillRect(0, 0, w, h);
  for (let y = 0, row = 0; y < h; y += CH, row++) for (let x = -r() * 60; x < w;) { const bw = 50 + r() * 70, c = shc(base, (r() - .5) * .22);
    wcWash(g, rectP(x + 1.5, y + 1.5, bw - 3, CH - 3), c, .97, { reserve: false, mode: 'source-over', amt: 1.2, seed: x + y * 3, edge: false, step: 14, bloom: r() < .4 ? shc(c, -.15) : null });
    for (let k = 0; k < 18; k++) { g.strokeStyle = `rgba(${r() < .5 ? '40,38,36' : '200,196,186'},${.1 + r() * .15})`; g.lineWidth = .5; const px = x + r() * bw, py = y + r() * CH; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 2 + r() * 4, py + (r() - .5) * 2); g.stroke(); }   // marcas de cincel
    g.fillStyle = 'rgba(255,250,236,.12)'; g.fillRect(x + 2, y + 2, bw - 4, 1.2); g.fillStyle = 'rgba(20,18,16,.3)'; g.fillRect(x + 2, y + CH - 3, bw - 4, 1.4);
    x += bw; }
  /* verdín abajo y la marca del agua con algas; por encima, lo mojado que sube */
  if (wl !== undefined) { const gw = g.createLinearGradient(0, wl - 90, 0, wl); gw.addColorStop(0, 'rgba(30,40,36,0)'); gw.addColorStop(1, 'rgba(30,40,36,.5)'); g.fillStyle = gw; g.fillRect(0, wl - 90, w, 90);
    g.fillStyle = 'rgba(70,96,60,.8)'; for (let x = 0; x < w; x += 2) g.fillRect(x, wl - 3 - r() * 5, 2, 6 + r() * 6); g.fillStyle = 'rgba(30,44,36,.75)'; g.fillRect(0, wl, w, h - wl); }
  for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 60, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${r() < .5 ? '60,90,50' : '40,40,44'},.3)`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 10; i++) { const x = r() * w, L = 40 + r() * 140; const gr = g.createLinearGradient(0, 0, 0, L); gr.addColorStop(0, 'rgba(240,240,230,.28)'); gr.addColorStop(1, 'rgba(240,240,230,0)'); g.fillStyle = gr; g.fillRect(x, 0, 3 + r() * 6, L); }   // salitre que chorrea
  wcTex(g, T.c.width, T.c.height, .3, .35);
  return T;
}
/* ---------- alfombra persa vista desde arriba ---------- */
function matRug(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.1), g = T.g, r = mulberry32(o.seed ?? 9), P = o.pal || [[128, 30, 36], [30, 40, 78], [206, 160, 84], [236, 220, 190], [70, 20, 26]];
  g.fillStyle = cssc(P[0]); g.fillRect(0, 0, w, h);
  const B = Math.min(w, h) * .12;
  /* cenefas */
  for (const [m, c] of [[0, P[1]], [B * .18, P[2]], [B * .3, P[1]], [B * .82, P[2]]]) { g.strokeStyle = cssc(c); g.lineWidth = B * .1; g.strokeRect(m + B * .05, m + B * .05, w - 2 * m - B * .1, h - 2 * m - B * .1); }
  for (let x = B * .5; x < w - B * .4; x += B * .5) for (const y of [B * .56, h - B * .56]) { g.fillStyle = cssc(P[3], .9); g.beginPath(); g.moveTo(x, y - B * .16); g.lineTo(x + B * .14, y); g.lineTo(x, y + B * .16); g.lineTo(x - B * .14, y); g.fill(); g.fillStyle = cssc(P[0]); g.beginPath(); g.arc(x, y, B * .05, 0, TAU); g.fill(); }
  for (let y = B * .5; y < h - B * .4; y += B * .5) for (const x of [B * .56, w - B * .56]) { g.fillStyle = cssc(P[3], .9); g.beginPath(); g.moveTo(x, y - B * .16); g.lineTo(x + B * .14, y); g.lineTo(x, y + B * .16); g.lineTo(x - B * .14, y); g.fill(); }
  /* medallón y motivos del campo */
  const cx = w / 2, cy = h / 2, mr = Math.min(w, h) * .26;
  for (const [k, c] of [[1, P[1]], [.78, P[2]], [.6, P[0]], [.44, P[3]], [.28, P[1]], [.12, P[2]]]) { g.fillStyle = cssc(c); g.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU, rr = mr * k * (i % 2 ? .82 : 1); g.lineTo(cx + Math.cos(a) * rr * (w > h ? 1.4 : 1), cy + Math.sin(a) * rr * (w > h ? 1 : 1.4)); } g.fill(); }
  for (let i = 0; i < 40; i++) { const x = B + r() * (w - 2 * B), y = B + r() * (h - 2 * B); if (Math.hypot((x - cx) / 1.4, y - cy) < mr * 1.05) continue; g.fillStyle = cssc(pick3(r, [P[2], P[3], P[1]]), .8); g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); } g.fill(); }
  /* nudos: trama fina */
  for (let y = 0; y < h; y += 1.2) { g.fillStyle = `rgba(${r() < .5 ? '20,10,10' : '255,230,200'},${.03 + r() * .04})`; g.fillRect(0, y, w, .5); }
  /* desgaste por donde se pisa y polvo */
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 60, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(120,100,80,.35)'); rg.addColorStop(1, 'rgba(120,100,80,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(200,190,170,.18)'; g.fillRect(0, 0, w, h);
  wcTex(g, T.c.width, T.c.height, .25, .25);
  return T;
}
/* ---------- marco dorado (en un sprite) ---------- */
function giltFrame(g, x, y, w, h, b = 9, seed = 1) {
  const r = mulberry32(seed), gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, 'rgb(236,196,104)'); gr.addColorStop(.4, 'rgb(170,120,44)'); gr.addColorStop(.7, 'rgb(214,170,80)'); gr.addColorStop(1, 'rgb(120,82,30)');
  g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(60,36,10,.55)'; g.fillRect(x + b * .45, y + b * .45, w - b * .9, 1.2); g.fillRect(x + b * .45, y + b * .45, 1.2, h - b * .9);
  for (let k = 0; k < (w + h) * 2 / 6; k++) { const s = k * 6, px = s < w ? x + s : s < w + h ? x + w : s < 2 * w + h ? x + w - (s - w - h) : x, py = s < w ? y : s < w + h ? y + (s - w) : s < 2 * w + h ? y + h : y + h - (s - 2 * w - h); g.fillStyle = `rgba(255,236,170,${.3 + r() * .3})`; g.beginPath(); g.arc(px + (px <= x ? b * .3 : px >= x + w ? -b * .3 : 0), py + (py <= y ? b * .3 : py >= y + h ? -b * .3 : 0), 1.2, 0, TAU); g.fill(); }
  for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { g.fillStyle = 'rgb(226,184,90)'; g.beginPath(); g.arc(cx + (cx > x ? -b * .5 : b * .5), cy + (cy > y ? -b * .5 : b * .5), b * .55, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,60,20,.5)'; g.beginPath(); g.arc(cx + (cx > x ? -b * .5 : b * .5), cy + (cy > y ? -b * .5 : b * .5), b * .2, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(40,30,24)'; g.fillRect(x + b, y + b, w - 2 * b, h - 2 * b);
}
/* ---------- retrato al óleo (la familia ya era de sábana: retratos de fantasmas con ropa de gala) ----------
   devuelve un sprite (base en y = 0, centro x = 0) con S.eyes = [[x, y, r]] para los ojos que siguen */
function sprPortrait(who, w, h, seed = 1) {
  const S = spr([-w / 2, -h, w / 2, 0], 1.3), g = S.g, r = mulberry32(seed), b = Math.max(7, w * .08), x0 = -w / 2, y0 = -h;
  giltFrame(g, x0, y0, w, h, b, seed);
  const ix = x0 + b, iy = y0 + b, iw = w - 2 * b, ih = h - 2 * b, cx = ix + iw / 2;
  g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip();
  const bgc = pick3(r, [[46, 52, 40], [60, 40, 34], [36, 40, 54], [54, 46, 36]]), bg = g.createRadialGradient(cx - iw * .2, iy + ih * .3, 4, cx, iy + ih * .5, ih); bg.addColorStop(0, cssc(shc(bgc, .35))); bg.addColorStop(1, cssc(shc(bgc, -.35))); g.fillStyle = bg; g.fillRect(ix, iy, iw, ih);
  S.eyes = [];
  const ghost = (hx, hy, hw, hh, tint) => {   /* figura de sábana pintada: cabeza redonda, cuerpo que cae, sombras de óleo */
    const P = [[hx - hw * .5, hy + hh], [hx - hw * .48, hy + hh * .4], [hx - hw * .36, hy + hh * .12]]; for (let k = 0; k <= 10; k++) { const a = PI + k / 10 * PI; P.push([hx + Math.cos(a) * hw * .36, hy + hh * .12 + Math.sin(a) * hw * .36]); } P.push([hx + hw * .48, hy + hh * .4], [hx + hw * .5, hy + hh]);
    wcWash(g, P, tint || [222, 226, 236], .97, { reserve: false, mode: 'source-over', amt: 1, seed: seed + 3, edgeA: .4, step: 6 });
    const sh = g.createLinearGradient(hx - hw * .5, 0, hx + hw * .5, 0); sh.addColorStop(0, 'rgba(255,255,255,.15)'); sh.addColorStop(.6, 'rgba(40,40,70,0)'); sh.addColorStop(1, 'rgba(40,40,70,.35)'); g.fillStyle = sh; g.fill(pPolys([P]));
    const ey = hy + hh * .1, er = hw * .07; for (const ex of [hx - hw * .13, hx + hw * .13]) { g.fillStyle = 'rgb(246,242,230)'; g.beginPath(); g.ellipse(ex, ey, er * 1.3, er, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(30,20,20,.7)'; g.lineWidth = .6; g.stroke(); S.eyes.push([ex, ey, er]); }
    return { ey, er };
  };
  if (who === 'evaristo') { const f = ghost(cx, iy + ih * .32, iw * .62, ih * .7); g.fillStyle = 'rgb(28,26,32)'; g.fillRect(cx - iw * .14, iy + ih * .02, iw * .28, ih * .2); g.fillRect(cx - iw * .22, iy + ih * .2, iw * .44, ih * .03); g.fillStyle = 'rgb(130,30,40)'; g.fillRect(cx - iw * .14, iy + ih * .17, iw * .28, ih * .025);
    g.strokeStyle = 'rgb(40,30,30)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx - iw * .14, f.ey + f.er * 3); g.quadraticCurveTo(cx - iw * .02, f.ey + f.er * 1.6, cx, f.ey + f.er * 2.6); g.quadraticCurveTo(cx + iw * .02, f.ey + f.er * 1.6, cx + iw * .14, f.ey + f.er * 3); g.stroke();
    g.fillStyle = 'rgb(30,30,40)'; g.fillRect(cx - iw * .3, iy + ih * .78, iw * .6, ih * .3); g.fillStyle = 'rgb(236,232,220)'; g.beginPath(); g.moveTo(cx - iw * .08, iy + ih * .78); g.lineTo(cx, iy + ih * .95); g.lineTo(cx + iw * .08, iy + ih * .78); g.fill(); }
  else if (who === 'rosaura') { const f = ghost(cx, iy + ih * .3, iw * .6, ih * .72, [230, 226, 240]); g.fillStyle = 'rgba(180,150,220,.85)'; g.beginPath(); g.ellipse(cx, iy + ih * .1, iw * .2, ih * .06, 0, 0, TAU); g.fill();
    for (let k = -4; k <= 4; k++) { g.fillStyle = 'rgb(252,248,236)'; g.beginPath(); g.arc(cx + k * iw * .045, f.ey + f.er * 5 + Math.abs(k) * -.8, 1.6, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(110,40,70,.9)'; g.fillRect(cx - iw * .32, iy + ih * .8, iw * .64, ih * .3); }
  else if (who === 'pituca') { const f = ghost(cx, iy + ih * .38, iw * .5, ih * .6); g.fillStyle = 'rgb(236,110,160)'; g.beginPath(); g.moveTo(cx, iy + ih * .2); g.lineTo(cx - iw * .14, iy + ih * .12); g.lineTo(cx - iw * .14, iy + ih * .26); g.closePath(); g.fill(); g.beginPath(); g.moveTo(cx, iy + ih * .2); g.lineTo(cx + iw * .14, iy + ih * .12); g.lineTo(cx + iw * .14, iy + ih * .26); g.closePath(); g.fill(); }
  else if (who === 'abuela') { const f = ghost(cx, iy + ih * .32, iw * .6, ih * .7, [214, 214, 220]); g.fillStyle = 'rgb(250,248,240)'; g.beginPath(); g.ellipse(cx, iy + ih * .18, iw * .26, ih * .07, 0, PI, TAU); g.fill(); for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(cx - iw * .24 + k * iw * .06, iy + ih * .18, 2.2, 0, PI); g.fill(); }
    g.strokeStyle = 'rgba(40,30,30,.8)'; g.lineWidth = 1; for (const ex of [cx - iw * .08, cx + iw * .08]) { g.beginPath(); g.arc(ex, f.ey, f.er * 1.9, 0, TAU); g.stroke(); } }
  else if (who === 'caballo') { const P = [[ix + iw * .2, iy + ih * .9], [ix + iw * .24, iy + ih * .55], [ix + iw * .3, iy + ih * .45], [ix + iw * .62, iy + ih * .45], [ix + iw * .7, iy + ih * .3], [ix + iw * .82, iy + ih * .22], [ix + iw * .86, iy + ih * .3], [ix + iw * .76, iy + ih * .4], [ix + iw * .74, iy + ih * .6], [ix + iw * .7, iy + ih * .9], [ix + iw * .66, iy + ih * .62], [ix + iw * .32, iy + ih * .62], [ix + iw * .28, iy + ih * .9]]; wcWash(g, P, [92, 60, 40], .97, { reserve: false, mode: 'source-over', amt: 1, seed, step: 6 }); S.eyes.push([ix + iw * .8, iy + ih * .27, 1.8]); }
  else { /* paisaje de tormenta en el mar */ const sky = g.createLinearGradient(0, iy, 0, iy + ih); sky.addColorStop(0, 'rgb(60,64,74)'); sky.addColorStop(.6, 'rgb(140,130,110)'); sky.addColorStop(1, 'rgb(40,50,56)'); g.fillStyle = sky; g.fillRect(ix, iy, iw, ih);
    for (let k = 0; k < 6; k++) wcWash(g, ellP(ix + r() * iw, iy + ih * (.15 + r() * .3), iw * .3, ih * .06, 16), [50, 54, 64], .7, { reserve: false, mode: 'source-over', amt: 3, seed: k, edge: false });
    for (let k = 0; k < 5; k++) { const y = iy + ih * (.62 + k * .08); g.strokeStyle = `rgba(220,230,230,${.25 + k * .05})`; g.lineWidth = 1.2; g.beginPath(); for (let x = ix; x < ix + iw; x += 4) g.lineTo(x, y + Math.sin(x * .2 + k) * 2.4); g.stroke(); }
    g.fillStyle = 'rgb(40,30,24)'; g.beginPath(); g.moveTo(ix + iw * .55, iy + ih * .64); g.lineTo(ix + iw * .75, iy + ih * .64); g.lineTo(ix + iw * .7, iy + ih * .7); g.lineTo(ix + iw * .58, iy + ih * .7); g.fill(); g.fillRect(ix + iw * .64, iy + ih * .42, 1.4, ih * .22); g.fillStyle = 'rgba(230,226,210,.9)'; g.beginPath(); g.moveTo(ix + iw * .65, iy + ih * .44); g.lineTo(ix + iw * .73, iy + ih * .58); g.lineTo(ix + iw * .65, iy + ih * .6); g.fill(); }
  /* barniz amarillo, craquelado, polvo en el canto de abajo */
  g.fillStyle = 'rgba(200,160,60,.16)'; g.fillRect(ix, iy, iw, ih);
  for (let k = 0; k < iw * ih / 90; k++) { const x = ix + r() * iw, y = iy + r() * ih; g.strokeStyle = 'rgba(20,14,10,.18)'; g.lineWidth = .3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 6, y + (r() - .5) * 6); g.stroke(); }
  g.restore();
  g.fillStyle = 'rgba(210,206,196,.6)'; g.fillRect(x0 + b * .5, -b * .55, w - b, 1.6);
  wcTex(g, S.c.width, S.c.height, .2, .2);
  S.who = who;
  return S;
}
/* pupilas que siguen a alguien (tx en el mundo) */
function portraitEyes(S, x, y, z, tx, ty, k = 1) {
  if (!S.eyes || !S.eyes.length || z - CAM.z < 12) return; const s = PS(z) * k, p = PJ(x, y, z);
  const dx = clamp((tx - x) / 500, -1, 1), dy = clamp((ty - (y - 100)) / 400, -1, 1);
  ctx.fillStyle = 'rgb(24,18,16)'; for (const [ex, ey, er] of S.eyes) { ctx.beginPath(); ctx.arc(p[0] + (ex + dx * er * .55) * s, p[1] + (ey + dy * er * .35) * s, er * .55 * s, 0, TAU); ctx.fill(); }
}
/* ---------- muebles tapados con sábanas (siluetas de lo que hay debajo) ---------- */
function sprSheet(kind, seed = 1) {
  const dims = { sillon: [110, 105], sofa: [220, 100], mesa: [140, 80], alto: [90, 190], silla: [56, 100], piano: [260, 110], bajo: [120, 60], estatua: [70, 170] }[kind] || [100, 100];
  const [w, h] = dims, S = spr([-w / 2 - 6, -h - 8, w / 2 + 6, 2], 1.25), g = S.g, r = mulberry32(seed);
  const P = [];
  /* contorno según lo que tapa */
  const top = x => { const u = (x + w / 2) / w; if (kind === 'sillon') return -h * (.62 + .38 * Math.sin(clamp((u - .2) / .6) * PI)) + (u < .18 || u > .82 ? h * .18 : 0); if (kind === 'sofa') return -h * (.58 + .42 * Math.sin(clamp((u - .1) / .8) * PI) * .9) + (u < .08 || u > .92 ? h * .2 : 0);
    if (kind === 'alto' || kind === 'estatua') return -h * (kind === 'estatua' ? (u > .3 && u < .7 ? 1 - Math.abs(u - .5) * .8 : .62) : .98 - Math.abs(u - .5) * .1); if (kind === 'silla') return -h * (u < .55 ? 1 : .55); if (kind === 'piano') return -h * (.62 + .38 * (1 - u) * (1 - u)); return -h; };
  for (let k = 0; k <= 30; k++) { const x = -w / 2 + k / 30 * w; P.push([x, top(x) + Math.sin(k * 1.3) * 1.5]); }
  for (let k = 30; k >= 0; k--) { const x = -w / 2 - 4 + k / 30 * (w + 8); P.push([x, Math.sin(k * 1.9 + seed) * 2.5 - 1]); }
  const c = [214, 212, 204], gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, cssc(shc(c, .08))); gr.addColorStop(.7, cssc(shc(c, -.05))); gr.addColorStop(1, cssc(shc(c, -.25)));
  g.fillStyle = gr; g.fill(pPolys([P]));
  g.save(); g.clip(pPolys([P]));
  /* pliegues que caen desde los apoyos */
  for (let k = 0; k < Math.round(w / 14); k++) { const x = -w / 2 + r() * w, y0 = top(x) + 6, sh = r() < .5; g.strokeStyle = sh ? 'rgba(90,86,96,.28)' : 'rgba(255,255,255,.4)'; g.lineWidth = 1.4 + r() * 3; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + (r() - .5) * 10, y0 + h * .4, x + (r() - .5) * 16, 2); g.stroke(); }
  const dust = g.createLinearGradient(0, -h, 0, -h * .4); dust.addColorStop(0, 'rgba(150,140,120,.35)'); dust.addColorStop(1, 'rgba(150,140,120,0)'); g.fillStyle = dust; g.fillRect(-w, -h - 10, w * 2, h);
  g.fillStyle = 'rgba(60,56,70,.25)'; g.fillRect(-w, -8, w * 2, 10);
  g.restore();
  g.strokeStyle = 'rgba(80,76,86,.5)'; g.lineWidth = .8; g.stroke(pPolys([P]));
  wcTex(g, S.c.width, S.c.height, .2, .2);
  S.kind = kind; return S;
}
/* ---------- candelabro de bronce (brazos y velas); S.flames = puntas de los pabilos ---------- */
function sprCandelabra(arms = 3, seed = 1, o = {}) {
  const S = spr([-46, -96, 46, 2], 2.2), g = S.g, r = mulberry32(seed), br = 'rgb(176,128,58)', brD = 'rgb(110,74,30)';
  g.fillStyle = brD; g.beginPath(); g.ellipse(0, -2, 16, 4, 0, 0, TAU); g.fill(); g.fillStyle = br; g.beginPath(); g.ellipse(0, -4, 14, 3.4, 0, 0, TAU); g.fill();
  for (const [y, rr] of [[-10, 5], [-22, 3.4], [-34, 5.5], [-44, 2.4]]) { g.fillStyle = br; g.beginPath(); g.ellipse(0, y, rr, rr * .8, 0, 0, TAU); g.fill(); }
  g.fillStyle = br; g.fillRect(-1.6, -50, 3.2, 46);
  S.flames = [];
  const cups = arms === 1 ? [[0, -52]] : arms === 3 ? [[-30, -60], [0, -66], [30, -60]] : [[-36, -56], [-18, -62], [0, -66], [18, -62], [36, -56]];
  g.strokeStyle = br; g.lineWidth = 2.6; g.lineCap = 'round';
  for (const [x, y] of cups) { if (x !== 0) { g.beginPath(); g.moveTo(0, -44); g.bezierCurveTo(x * .3, -36, x, -40, x, y + 4); g.stroke(); }
    g.fillStyle = br; g.beginPath(); g.ellipse(x, y + 4, 5, 1.8, 0, 0, TAU); g.fill();
    const ch = (o.burnt ? 6 : 12) + r() * 12, cc = 'rgb(240,234,214)'; g.fillStyle = cc; g.fillRect(x - 2.4, y + 3 - ch, 4.8, ch);
    g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - 2.2, y + 3 - ch, 1.2, ch);
    for (let k = 0; k < 2; k++) { const dx = (r() - .5) * 4; g.fillStyle = cc; g.beginPath(); g.ellipse(x + dx, y + 3 - ch + 4 + r() * 6, 1, 3 + r() * 4, 0, 0, TAU); g.fill(); }   // goterones de cera
    g.strokeStyle = 'rgb(30,24,20)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y + 3 - ch); g.lineTo(x + .5, y + 3 - ch - 2.6); g.stroke(); g.strokeStyle = br; g.lineWidth = 2.6;
    S.flames.push([x + .5, y + 3 - ch - 2.4]); }
  /* telaraña entre los brazos */
  if (arms > 1) cobweb(g, cups[0][0], cups[0][1], 22, -.2, 1.2, .5, seed);
  return S;
}
/* ---------- araña de cristal (lámpara de techo) ---------- */
function sprChandelier(seed = 1, w = 150) {
  const S = spr([-w / 2 - 10, -40, w / 2 + 10, 150], 1.6), g = S.g, r = mulberry32(seed), br = 'rgb(186,140,64)';
  S.flames = [];
  /* aro de bronce, brazos y gotas de cristal en guirnaldas */
  g.strokeStyle = br; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 70, w * .42, 10, 0, 0, TAU); g.stroke();
  g.fillStyle = br; g.fillRect(-2.4, -40, 4.8, 110); for (const [y, rr] of [[0, 7], [24, 5], [50, 9], [92, 6], [112, 4]]) { g.beginPath(); g.ellipse(0, y, rr, rr * .7, 0, 0, TAU); g.fill(); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, x = Math.cos(a) * w * .42, y = 70 + Math.sin(a) * 10; g.beginPath(); g.moveTo(0, 50); g.quadraticCurveTo(x * .5, 40, x, y - 6); g.stroke(); g.fillStyle = br; g.beginPath(); g.ellipse(x, y - 6, 5, 2, 0, 0, TAU); g.fill();
    if (Math.sin(a) < .2) { const ch = 8 + r() * 6; g.fillStyle = 'rgb(236,230,212)'; g.fillRect(x - 2, y - 6 - ch, 4, ch); S.flames.push([x, y - 8 - ch, Math.sin(a)]); } }
  for (let k = 0; k < 18; k++) { const a = k / 18 * TAU, x0 = Math.cos(a) * w * .42, y0 = 70 + Math.sin(a) * 10, x1 = Math.cos(a + TAU / 18) * w * .42, y1 = 70 + Math.sin(a + TAU / 18) * 10;
    g.strokeStyle = 'rgba(220,236,250,.75)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 14, x1, y1); g.stroke();
    for (let q = 1; q < 4; q++) { const u = q / 4, px = lerp(x0, x1, u), py = lerp(y0, y1, u) + Math.sin(u * PI) * 14; g.fillStyle = 'rgba(230,244,255,.85)'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 1.6, py + 3); g.lineTo(px, py + 7); g.lineTo(px - 1.6, py + 3); g.fill(); } }
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, x = Math.cos(a) * w * .3, y = 92 + Math.sin(a) * 6; g.strokeStyle = 'rgba(220,236,250,.7)'; g.beginPath(); g.moveTo(0, 92); g.lineTo(x, y); g.stroke(); g.fillStyle = 'rgba(230,244,255,.9)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2.2, y + 6); g.lineTo(x, y + 16); g.lineTo(x - 2.2, y + 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x - .5, y + 3, 1, 3); }
  g.fillStyle = 'rgba(230,244,255,.9)'; g.beginPath(); g.moveTo(0, 116); g.lineTo(5, 128); g.lineTo(0, 146); g.lineTo(-5, 128); g.fill();
  cobweb(g, -w * .3, 64, 30, .2, 1.6, .55, seed + 2); cobweb(g, w * .2, 66, 24, 1.3, 2.9, .5, seed + 3);
  return S;
}
/* ---------- tablas de suelo que corren hacia el fondo (u = x, v = z): se leen como profundidad, sin muaré ---------- */
function matBoards(w, h, o = {}) {
  const T = tex(w, h, o.d ?? .9), g = T.g, r = mulberry32(o.seed ?? 13), c = o.c || [120, 76, 46], bw = o.bw ?? 16;
  for (let x = 0; x < w; x += bw) { let y = -r() * 200; while (y < h) { const L = 120 + r() * 220, cc = shc(c, (r() - .5) * .18);
      g.save(); g.translate(x + bw, y); g.rotate(PI / 2); woodGrain(g, 0, 0, L, bw, cc, r, { gap: 1.6, knots: r() < .5 }); g.restore();
      g.fillStyle = 'rgba(30,16,10,.6)'; g.fillRect(x, y, bw, .8); y += L; }
    g.fillStyle = 'rgba(30,16,10,.55)'; g.fillRect(x, 0, .8, h); }
  /* barniz gastado, manchas de agua, polvo */
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 18; i++) { const x = r() * w, y = r() * h, rr = 40 + r() * 140, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(150,120,90,${.15 + r() * .2})`); rg.addColorStop(1, 'rgba(150,120,90,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, a = r() * TAU, l = 3 + r() * 14; g.strokeStyle = `rgba(250,232,200,${.06 + r() * .1})`; g.lineWidth = .35; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.fillStyle = 'rgba(190,180,160,.12)'; g.fillRect(0, 0, w, h);
  wcTex(g, T.c.width, T.c.height, .25, .22);
  return T;
}
/* ---------- un mueble sencillo como caja con textura de madera (frente, lado y tapa) ---------- */
function woodBox(B, T, c, o = {}) { box3(B, { front: T, right: o.side || c && shc(c, -.3), left: o.side || c && shc(c, -.3), top: o.top || (c && shc(c, .12)) }); }
/* =====================================================================
   PASADA DE CALIDAD (noviembre de 2026): lo que pega la utilería al mundo y le da volumen
   ===================================================================== */
/* ---------- telaraña con volumen en un rincón: C el rincón (3D); eA, eB, eC las tres aristas que salen de él (vectores unitarios: el techo o el
   canto de un mueble y la que baja); r el tamaño (cm). La red va de un cubo separado del rincón a nueve anclas en los tres planos, con la
   espiral descolgada y hebras rotas que se mecen con el aire (función de t). Se pinta en la lista de profundidad; un brillo tenue va a la
   capa de luz (o.glint, 0 para no) para que se lea a oscuras ---------- */
function ulTelarana(t, C, eA, eB, eC, r, seed = 1, o = {}) {
  const rr = mulberry32(seed), nrm = v => { const L = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / L, v[1] / L, v[2] / L]; }, sw = Math.sin(t * .8 + seed) * r * .02, sw2 = Math.sin(t * .53 + seed * 2) * r * .015;
  const hub = [C[0] + (eA[0] + eB[0] + eC[0]) * r * .24 + sw, C[1] + (eA[1] + eB[1] + eC[1]) * r * .24 + r * .04, C[2] + (eA[2] + eB[2] + eC[2]) * r * .24 + sw2], anc = [];
  for (const [e1, e2] of [[eA, eB], [eB, eC], [eC, eA]]) for (let i = 0; i < 3; i++) { const u = i / 3 + (rr() - .5) * .08, v = nrm([lerp(e1[0], e2[0], u), lerp(e1[1], e2[1], u), lerp(e1[2], e2[2], u)]), L = r * (.72 + rr() * .4); anc.push([C[0] + v[0] * L, C[1] + v[1] * L, C[2] + v[2] * L]); }
  if (Math.min(hub[2], ...anc.map(q => q[2])) - CAM.z < 30) return;
  const P = new Path2D(), at = (q, f, sag) => [lerp(hub[0], q[0], f), lerp(hub[1], q[1], f) + sag, lerp(hub[2], q[2], f)], M = (q) => { const p = PJ(...q); P.moveTo(p[0], p[1]); }, Lt = q => { const p = PJ(...q); P.lineTo(p[0], p[1]); };
  for (const q of anc) { M(hub); Lt(q); }   // radios
  for (let f = .18; f < .97; f += .1) { const sag = r * .05 * f; for (let i = 0; i < anc.length; i++) { const a = at(anc[i], f, sag * .3), b = at(anc[(i + 1) % anc.length], f, sag * .3), m = [(a[0] + b[0]) / 2 + (hub[0] - (a[0] + b[0]) / 2) * .12, (a[1] + b[1]) / 2 + sag, (a[2] + b[2]) / 2 + (hub[2] - (a[2] + b[2]) / 2) * .12];
      if (rr() < .12) continue;   // tramos rotos
      const pa = PJ(...a), pm = PJ(...m), pb = PJ(...b); P.moveTo(pa[0], pa[1]); P.quadraticCurveTo(pm[0], pm[1], pb[0], pb[1]); } }
  for (let k = 0; k < 3; k++) { const q = at(anc[(k * 3 + 1) % anc.length], .5 + k * .15, 0), L = r * (.35 + rr() * .6), w = Math.sin(t * 1.3 + k * 2 + seed) * r * .06; M(q); const p1 = PJ(q[0] + w * .5, q[1] + L * .5, q[2]), p2 = PJ(q[0] + w, q[1] + L, q[2] + w * .3); P.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); }   // hebras que cuelgan
  const s = PS(hub[2]); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(226,228,236,${o.a ?? .5})`; ctx.lineWidth = Math.max(.45 / U, .22 * s); ctx.stroke(P); ctx.restore();
  const g = (o.glint ?? .07) > 0 && !o.ext ? ulCapa() : null; if (g) { g.strokeStyle = `rgba(190,200,230,${o.glint ?? .07})`; g.lineWidth = Math.max(.9 / U, .3 * s); g.stroke(P); }
}
/* ---------- aplique de pared de dos brazos: placa oval de latón, brazos en S, arandelas con la cera que gotea y velas a medio gastar;
   S.flames = las puntas de los pabilos (base del sprite: bajo la placa) ---------- */
function ulSprAplique(seed = 1) {
  const S = spr([-34, -66, 34, 16], 2.4), g = S.g, r = mulberry32(seed), br = 'rgb(170,124,56)', brD = 'rgb(100,68,30)', brL = 'rgb(232,194,118)';
  g.fillStyle = 'rgba(20,12,8,.3)'; g.beginPath(); g.ellipse(2.5, -7, 11, 22, 0, 0, TAU); g.fill();   // la sombra de la placa en la pared
  g.fillStyle = brD; g.beginPath(); g.ellipse(0, -10, 10, 20, 0, 0, TAU); g.fill(); g.fillStyle = br; g.beginPath(); g.ellipse(0, -10, 8, 18, 0, 0, TAU); g.fill();
  g.fillStyle = brD; g.beginPath(); g.ellipse(0, -10, 4.5, 11, 0, 0, TAU); g.fill(); g.fillStyle = brL; g.beginPath(); g.ellipse(-2.4, -15, 1.8, 7, 0, 0, TAU); g.fill();
  S.flames = [];
  for (const sx of [-1, 1]) { g.lineCap = 'round'; g.strokeStyle = brD; g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, -2); g.bezierCurveTo(sx * 10, 6, sx * 27, 4, sx * 24, -18); g.stroke(); g.strokeStyle = br; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = brL; g.lineWidth = .6; g.beginPath(); g.moveTo(sx * 4, 1); g.bezierCurveTo(sx * 11, 5, sx * 25, 2, sx * 23, -16); g.stroke();
    g.fillStyle = brD; g.beginPath(); g.ellipse(sx * 24, -18, 7.5, 2.4, 0, 0, TAU); g.fill(); g.fillStyle = br; g.beginPath(); g.ellipse(sx * 24, -19, 6.4, 1.7, 0, 0, TAU); g.fill();
    const ch = 9 + r() * 14, x = sx * 24, wax = 'rgb(234,226,204)'; g.fillStyle = wax; g.fillRect(x - 2.4, -19 - ch, 4.8, ch); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x - 2.2, -19 - ch, 1.1, ch); g.fillStyle = 'rgba(90,70,50,.25)'; g.fillRect(x + 1.2, -19 - ch, 1.2, ch);
    for (let k = 0; k < 2; k++) { g.fillStyle = wax; g.beginPath(); g.ellipse(x + (r() - .5) * 4, -19 - ch + 3 + r() * 5, 1, 2.5 + r() * 4, 0, 0, TAU); g.fill(); }   // goterones
    g.fillStyle = 'rgba(234,226,204,.92)'; g.beginPath(); g.ellipse(x + sx * 5.5, -15.5, 1.2, 3.5 + r() * 3, 0, 0, TAU); g.fill();   // la cera que rebosa de la arandela
    g.strokeStyle = 'rgb(30,24,20)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, -19 - ch); g.lineTo(x + .4, -21.6 - ch); g.stroke();
    S.flames.push([x + .4, -21.4 - ch]); }
  /* el colgante de cristal bajo la placa y una telaraña entre la placa y un brazo */
  g.strokeStyle = 'rgba(220,236,250,.7)'; g.lineWidth = .5; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, 13); g.stroke(); g.fillStyle = 'rgba(226,240,255,.85)'; g.beginPath(); g.moveTo(0, 12.5); g.lineTo(1.8, 14.5); g.lineTo(0, 16); g.lineTo(-1.8, 14.5); g.fill();
  cobweb(g, -6, -26, 14, PI * .55, PI * 1.05, .5, seed + 5);
  return S;
}
/* ---------- sombra de contacto bajo un pie que no es una caja (el contorno de un piano, una cama torcida): pts = [[x, z], …] a la altura o.y,
   en tres anillos que crecen desde el centro (mezcla normal, barata sin GPU) ---------- */
function ulSombraPoly(pts, o = {}) {
  const y = (o.y ?? 0) - .25, a = o.a ?? .45, n = 3, R = o.r ?? 14, c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
  if (Math.max(...pts.map(p => p[1])) - CAM.z < 20) return; ctx.save();
  for (let i = n; i >= 1; i--) { const e = R * i / n, P = poly3(pts.map(([x, z]) => { const dx = x - c[0], dz = z - c[1], L = Math.hypot(dx, dz) || 1; return [x + dx / L * e, y, z + dz / L * e * .6]; })); if (!P) continue; ctx.fillStyle = cssc(o.col || [30, 24, 34], a * .8 / n * (1.2 - .4 * i / n)); ctx.fill(P); }
  ctx.restore();
}
/* ---------- un aplique encendido en el mundo: el sprite y sus velas con una sola luz (ulLuzVelas). o como en ulLuzVelas ---------- */
function ulAplique(t, S, x, y, z, seed, k, o = {}) { bill(S, x, y, z); ulLuzVelas(t, S, x, y, z, seed, k, o); }
