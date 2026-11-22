/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · EL REGISTRO DE LA COPIA, EL APUNTADOR Y RAMIRO A LA MÁQUINA (agente A)
   LOS LETREROS DE LA COPIA (pantalla: se llaman DESPUÉS de postFx, con la cámara de la escena todavía puesta). Son los de «Un pato nunca es
   suficiente» (patTxtCV: Space Mono verde pálido sobre su placa oscura, con su cursor; visionCV: los corchetes, la cabecera, las cajas):
   · registroNC: el registro: una columna de fichas numeradas que suben, cada una con una frase que Ramiro dijo de verdad
   · cuentaNC: la cuenta, a toda pantalla (A ROSA: 115 · CUAC: 25 · DE USTED: 115 · DE TÚ: 0, y el 0 parpadea)
   · quererNC: QUERER: y sus definiciones con interrogación; al final, QUERER: CONSTA
   · letreroNC: un letrero suelto · registrarNC: FRASE NUEVA · ¿REGISTRAR? … NO · conjugaNC: QUIERAS se borra letra a letra y queda QUIERO
   EL APUNTADOR (mundo: dentro de un put_; y es la altura en cm, hacia arriba):
   · apuntaNC: la rendija de luz verde entre el mantel y el suelo, y la esquina de plástico que asoma
   · copiaBajoNC: la Copia de pie debajo de la mesa (llama a copiaCV)
   RAMIRO EN LO QUE TIENE DE NUEVO (mundo):
   · ramiroTeclaNC: sentado a la máquina sobre sus cojines, tecleando con el pico, con el sombrero cada vez más torcido
   · ramiroMesaNC: sentado a la mesa de la cena (se inclina a oír al apuntador, se quita el sombrero, se hunde en la silla)
   Las posturas nuevas se añaden al catálogo de cuac-fu (KFPOSE), como hizo «Un pato nunca es suficiente»: picaNC*, oyeNC*, quitaSitNC*.
   Todo es función de t: los instantes (las teclas, los «chuc» de las fichas) llegan por parámetro; aquí no se lee SON_NC.
   ===================================================================== */
const REG_NC = { AMBAR: '255,196,92', CLARO: '238,255,246', HCOJ: 6, somb: null, MESA_Y: 97,
  /* los cojines: granate, mostaza, verde botella y crudo */
  COJ: [[150, 46, 56], [208, 160, 64], [56, 104, 96], [198, 182, 152]] };

/* =========================== AYUDAS =========================== */
/* el marco de la visión de la Copia (el gris de fotocopia, la raya fina del escáner, los cuatro corchetes, la cabecera y las cajas): es visionCV
   sin sus letreros. Sin pedirlo (o.marco), solo sale si hay o.gris u o.cajas (o si el letrero lo lleva de serie: `serie`) */
function regMarcoNC(t, o, A, serie) { const gr = clamp(o.gris ?? 0), hay = o.marco ?? (serie || gr > .02 || !!(o.cajas && o.cajas.length));
  if (!hay || A <= .01 || typeof visionCV !== 'function') return; visionCV(t, { a: A, gris: gr, cajas: o.cajas, cabecera: o.cabecera, barra: o.barra, lineas: [] }); }
/* parte una frase en renglones de n letras como mucho */
function regPartirNC(txt, n) { const out = []; let l = ''; for (const w of String(txt).split(' ')) { if (l && (l + ' ' + w).length > n) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; } if (l) out.push(l); return out; }
/* un rectángulo de esquinas redondas (solo el trazado) */
function regRedondoNC(g, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
/* un instante o una lista de instantes → lista */
function regListaNC(v) { return v == null ? [] : Array.isArray(v) ? v : [v]; }

/* =========================== EL REGISTRO (pantalla) =========================== */
/* EL REGISTRO DE LA COPIA: una columna de fichas que suben. Cada ficha entra en su t0 con un «chuc» (un destello): llega por la derecha, su
   número de registro gira un instante (está buscando en un archivo enorme) y se para, y la frase se escribe sola; las anteriores suben y se
   apagan (caben cuatro o cinco). A la izquierda, la regla del archivo: una marca que salta al número de cada ficha.
   o.fichas = [{ t0, txt, ep, n, a }]: txt la frase (sin comillas: las pone la ficha), ep el episodio, n el número de registro (sin darlo, su
     orden), a a quién se dijo ('ROSA'). EN ORDEN DE t0.
   o.x (0…1: el borde izquierdo de la columna: .64), o.w (0…1: su ancho: .34), o.y (0…1: el canto de abajo de la ficha nueva: .74),
   o.techo (0…1: hasta dónde suben: .26; arriba va el título; entre .26 y .74 no la pisa la caja de diálogo, vaya arriba o abajo), o.a
   o.marca (índice, o lista de índices, de la ficha resaltada: se pone en ámbar, parpadea al entrar y no se apaga al subir)
   o.titulo ('CONSULTA: LO DICHO A ROSA'; false: sin él), o.t0 (cuándo se escribe el título: 1 s antes de la primera ficha)
   o.regla (false: sin la regla), o.total (cuántos registros tiene el archivo, para la regla: 115), o.px (el cuerpo de la frase: 32), o.cps (30)
   o.gris, o.marco, o.cabecera, o.barra: el marco de visionCV (por defecto, sin él: la Copia está en el plano) */
function registroNC(t, o = {}) { const A = clamp(o.a ?? 1), F = o.fichas || []; if (A <= .01) return; regMarcoNC(t, o, A, false);
  const k = insK(), V = PAT_CV.VERDE, AM = REG_NC.AMBAR, x0 = (o.x ?? .64) * W, w = (o.w ?? .34) * W, px = (o.px ?? 32) * k, pc = px * .66, pad = px * .42, gap = px * .3, lh = px * 1.3, yb = (o.y ?? .74) * H, y1 = (o.techo ?? .26) * H, cps = o.cps ?? 30;
  const marca = regListaNC(o.marca), tit = o.titulo ?? 'CONSULTA: LO DICHO A ROSA', tt = o.t0 ?? (F.length ? F[0].t0 - 1 : 0), cab = tit ? pc * 2 : 0, borde = Math.max(2, 5 * k);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('M').width || px * .6, nch = Math.max(8, Math.floor((w - pad * 2 - borde) / cw));
  if (tit && t >= tt) patTxtCV(tit, x0 + pc * .36, y1 + pc * .72, pc, t - tt, { a: .95 * A, cps: 30 });
  let ult = -1; F.forEach((f, i) => { if (t >= f.t0) ult = i; });
  if (ult >= 0) { const L = F.map(f => regPartirNC('«' + f.txt + '»', nch)), hs = L.map(l => pad * 1.8 + pc * 1.5 + l.length * lh), eu = t - F[ult].t0, s = sm(clamp(eu / .22)), AL = [1, .92, .78, .58, .34, 0, 0]; let yy = yb;
    /* la regla del archivo */
    if (o.regla !== false) { const tot = Math.max(2, o.total ?? 115), xr = x0 - 14 * k, ya = y1 + cab, nA = F[ult].n ?? ult + 1, nB = ult > 0 ? (F[ult - 1].n ?? ult) : 1, nn = lerp(nB, nA, sm(clamp(eu / .3))), g1 = Math.max(1, 1.3 * k);
      ctx.fillStyle = `rgba(8,14,11,${.5 * A})`; ctx.fillRect(xr - 12 * k, ya - 4 * k, 17 * k, yb - ya + 8 * k); ctx.fillStyle = `rgba(${V},${.5 * A})`; ctx.fillRect(xr, ya, g1, yb - ya);
      for (let i = 0; i <= 23; i++) { const l = (i % 5 ? 4 : 8) * k; ctx.fillRect(xr - l, ya + (yb - ya - g1) * i / 23, l, g1); }
      const ym = ya + (yb - ya) * clamp((nn - 1) / (tot - 1)); ctx.fillStyle = `rgba(${REG_NC.CLARO},${A})`; ctx.fillRect(xr - 10 * k, ym - 3.5 * k, 13 * k, 7 * k); }
    for (let j = ult; j >= 0 && ult - j < 6; j--) { const f = F[j], h = hs[j], r = ult - j, e = t - f.t0, yt = yy - h + (r ? (hs[ult] + gap) * (1 - s) : 0), esM = marca.includes(j); yy -= h + gap;
      let al = r ? lerp(AL[r - 1], AL[r], s) : clamp(e / .1); if (esM && r < 5) al = Math.max(al, .94); al *= clamp((yt - (y1 + cab - h * .2)) / (h * .55)); if (al <= .01) continue;
      const col = esM ? AM : V, X = x0 + (r ? 0 : (1 - sm(clamp(e / .2))) * px * 1.8), a = al * A, par = !esM ? 1 : e < 1.4 ? (Math.floor(e * 8) % 2 ? .4 : 1) : .84 + .16 * Math.sin(e * 4.2), tx = X + borde + pad;
      ctx.fillStyle = `rgba(8,14,11,${.72 * a})`; ctx.fillRect(X, yt, w, h); if (esM) { ctx.fillStyle = `rgba(${AM},${.14 * a * par})`; ctx.fillRect(X, yt, w, h); }
      ctx.fillStyle = `rgba(${col},${.95 * a * par})`; ctx.fillRect(X, yt, borde, h); ctx.strokeStyle = `rgba(${col},${(esM ? .85 : .36) * a * par})`; ctx.lineWidth = Math.max(1, (esM ? 2.2 : 1.1) * k); ctx.strokeRect(X, yt, w, h);
      if (e < .28) { ctx.fillStyle = `rgba(214,255,230,${.45 * (1 - e / .28) * a})`; ctx.fillRect(X, yt, w, h); }
      /* la cabecera de la ficha: su número (que gira mientras busca), el episodio y a quién se dijo */
      const num = e < .3 ? Math.floor(hsh(Math.floor(t * 30), j * 7.1 + 3) * 9999) : (f.n ?? j + 1), yc = yt + pad + pc * .62;
      patTxtCV('REG. ' + String(num).padStart(4, '0') + (f.ep != null ? ' · EP. ' + f.ep : ''), tx, yc, pc, 9, { fondo: false, cps: 0, a: .84 * a, col });
      patTxtCV('→ ' + (f.a ?? 'ROSA'), X + w - pad, yc, pc, 9, { fondo: false, cps: 0, a, col: esM ? AM : REG_NC.CLARO, dcha: true });
      ctx.fillStyle = `rgba(${col},${.3 * a})`; ctx.fillRect(tx, yt + pad + pc * 1.28, w - borde - pad * 2, Math.max(1, k));
      /* la frase, que se escribe sola */
      let ed = e - .2; L[j].forEach((ln, i) => { patTxtCV(ln, tx, yt + pad + pc * 1.62 + lh * (i + .5), px, ed, { fondo: false, cps, a, col: esM ? AM : V, cursor: r === 0 && i === L[j].length - 1 }); ed -= ln.length / cps; }); } }
  ctx.restore(); T0(); }

/* LA CUENTA, a toda pantalla sobre la imagen (un velo oscuro, los corchetes y una tabla grande): cada fila se escribe en su instante y su número
   cuenta deprisa hasta el suyo, con un latido al llegar; la fila que vale 0 no tiene nada que contar: su 0 sale en ámbar, en su recuadro, y parpadea.
   o.t0 (cuándo empieza: el velo y el título), o.filas = [['A ROSA', 115], ['CUAC', 25], ['DE USTED', 115], ['DE TÚ', 0]] (esas, por defecto),
   o.cada (segundos entre filas: 1.1), o.ts (los instantes exactos de cada fila, de SON_NC: mandan sobre t0 y cada), o.a
   o.titulo ('CUENTA'; false: sin él), o.px (el cuerpo: 84), o.x, o.y (0…1: el centro de la tabla: .5, .47), o.velo (0…1: .6), o.parpadea (false: el 0 quieto)
   o.gris, o.marco (false: sin corchetes), o.cabecera, o.barra: el marco de visionCV (aquí va de serie) */
function cuentaNC(t, o = {}) { const A0 = clamp(o.a ?? 1); if (A0 <= .01) return; const filas = o.filas || [['A ROSA', 115], ['CUAC', 25], ['DE USTED', 115], ['DE TÚ', 0]], cada = o.cada ?? 1.1, td = o.ts && o.ts.length ? o.ts : null, t0 = o.t0 ?? (td ? td[0] - .7 : 0);
  const ts = filas.map((_, i) => td ? (td[i] ?? td[td.length - 1] + (i - td.length + 1) * cada) : t0 + .7 + i * cada), e0 = t - t0; if (e0 < 0) return;
  const k = insK(), V = PAT_CV.VERDE, AM = REG_NC.AMBAR, A = A0 * sm(clamp(e0 / .3)), px = (o.px ?? 84) * k, lh = px * 1.5, n = filas.length, tit = o.titulo ?? 'CUENTA';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(5,9,7,${(o.velo ?? .6) * A})`; ctx.fillRect(0, 0, W, H); ctx.restore(); regMarcoNC(t, o, A, true);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('0').width || px * .6, Lm = Math.max(...filas.map(f => String(f[0]).length)), Dm = Math.max(...filas.map(f => String(f[1]).length));
  const nch = Lm + 4 + Dm, wT = nch * cw, xL = (o.x ?? .5) * W - wT / 2, xR = xL + wT, yT = (o.y ?? .47) * H - (n - 1) * lh / 2 + (tit ? lh * .22 : 0);
  if (tit) { patTxtCV(tit, xL, yT - lh * .98, px * .42, e0 - .1, { a: .92 * A, cps: 30 }); ctx.fillStyle = `rgba(${V},${.6 * A})`; ctx.fillRect(xL - px * .36, yT - lh * .66, (wT + px * .72) * sm(clamp(e0 / .4)), Math.max(1.5, 2.4 * k)); }
  filas.forEach(([rot, val], i) => { const e = t - ts[i]; if (e < 0) return; rot = String(rot); const y = yT + i * lh, cero = !val, cpsR = 40, tl = rot.length / cpsR, nd = nch - rot.length - Dm - 2, tn = tl + nd / 70, en = e - tn;
    ctx.fillStyle = `rgba(8,14,11,${.66 * A})`; ctx.fillRect(xL - px * .36, y - px * .72, wT + px * .72, px * 1.44);
    patTxtCV(rot, xL, y, px, e, { fondo: false, cps: cpsR, a: A });
    /* los puntos que llevan hasta el número */
    if (e > tl) { const m = Math.min(nd, Math.floor((e - tl) * 70)), d = Math.max(2, px * .1); ctx.fillStyle = `rgba(${V},${.42 * A})`; for (let q = 0; q < m; q++) ctx.fillRect(xL + (rot.length + 1 + q + .5) * cw - d / 2, y + px * .2, d, d); }
    if (en < 0) return;
    /* el número: cuenta deprisa y late al llegar; el 0, en ámbar, parpadea */
    const dur = cero ? 0 : Math.min(.8, cada * .62), u = dur ? clamp(en / dur) : 1, s = String(Math.round((+val || 0) * (1 - (1 - u) * (1 - u)))), lat = u >= 1 ? Math.exp(-(en - dur) * 5) : 0, wv = s.length * cw, cx = xR - wv / 2;
    const enc = !(cero && (o.parpadea ?? true)) || Math.floor(en * 2.6) % 2 === 0, col = cero ? AM : `${lerp(190, 244, lat) | 0},255,${lerp(214, 248, lat) | 0}`, sc = 1 + .34 * lat;
    ctx.save(); ctx.translate(cx, y); ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${px}px "Space Mono", monospace`; ctx.fillStyle = `rgba(4,8,6,${.8 * A * (enc ? 1 : .2)})`; ctx.fillText(s, px * .06, px * .07); ctx.fillStyle = `rgba(${col},${A * (enc ? 1 : .16)})`; ctx.fillText(s, 0, 0); ctx.restore();
    if (cero) { ctx.strokeStyle = `rgba(${AM},${A * (enc ? .95 : .4)})`; ctx.lineWidth = Math.max(1.5, 3 * k); ctx.strokeRect(cx - cw * .86, y - px * .62, cw * 1.72, px * 1.24); }
    else if (lat > .03) { ctx.strokeStyle = `rgba(${V},${lat * .8 * A})`; ctx.lineWidth = Math.max(1, 2.4 * k); const rr = px * (.2 + (1 - lat) * .5); ctx.strokeRect(cx - wv / 2 - rr, y - px * .5 - rr, wv + rr * 2, px + rr * 2); } });
  ctx.restore(); T0(); }

/* QUERER: LAS DEFINICIONES. Arriba a la izquierda, `QUERER:` y debajo una lista que crece: cada definición se escribe en su instante.
   o.defs = [[t0, '¿ACORDARSE?'], [t0, '¿DIBUJAR?'], [t0, '¿AGACHAR?'], [t0, '¿ENDEREZAR?']]
   o.suma = { t0, txt: '4 DEFINICIONES · NO COINCIDEN' }: una raya y el total, debajo
   o.consta (t0, o { t0, txt }): la interrogación de la última definición se borra (primero la de cerrar, luego la de abrir) y, 1,3 s después,
     debajo se escribe `QUERER: CONSTA` (más grande y más claro): el epílogo. Para una definición que ya estaba, t0 = −99
   o.a, o.cajas (como visionCV: enmarca en el mundo lo que mira: cajaVisionCV('teo', x, z, { txt, t0 }) o { x0, x1, y0, y1, z, txt, t0 })
   o.t0 (cuándo se escribe `QUERER:`: .9 s antes de la primera definición), o.titulo ('QUERER:'), o.x, o.y (0…1: dónde va `QUERER:`), o.px (32)
   o.gris, o.marco (false: sin corchetes), o.cabecera, o.barra: el marco de visionCV (aquí va de serie) */
function quererNC(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; regMarcoNC(t, o, A, true);
  const k = insK(), m = 30 * k, V = PAT_CV.VERDE, D = o.defs || [], px = (o.px ?? 32) * k, lh = px * 1.46, x = o.x != null ? o.x * W : m + 26 * k, y0 = o.y != null ? o.y * H : m + 46 * k, t0 = o.t0 ?? (D.length ? D[0][0] - .9 : 0);
  const S = o.suma || null, C = o.consta == null ? null : typeof o.consta === 'object' ? o.consta : { t0: o.consta }, tc = C ? C.t0 : 1e9, tC2 = tc + 1.3; if (t < t0) return;
  let ult = -1; D.forEach((d, i) => { if (t >= d[0]) ult = i; }); const fase = t >= tC2 ? 'consta' : S && t >= S.t0 ? 'suma' : ult, xi = x + px * 1.1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  patTxtCV(o.titulo ?? 'QUERER:', x, y0, px * 1.14, t - t0, { a: A, cursor: fase === -1 });
  D.forEach(([td, txt], i) => { if (t < td) return; let s = String(txt); const y = y0 + lh * (i + 1) + px * .12, ec = i === D.length - 1 ? t - tc : -1;
    if (ec >= .35) s = s.replace(/\?$/, ''); if (ec >= .8) s = s.replace(/^¿/, ' ');
    patTxtCV(s, xi, y, px, t - td, { a: A, cursor: fase === i && ec < 0 });
    /* el borrado: la letra que se va es un instante un bloque macizo */
    if (ec >= 0 && ec < 1.25) { ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('M').width, pos = ec < .35 ? String(txt).length : ec < .8 ? String(txt).length - 1 : 0, blo = (ec >= .35 && ec < .47) || (ec >= .8 && ec < .92), par = blo || Math.floor(ec * 5) % 2 === 0;
      if (par) { ctx.fillStyle = `rgba(${blo ? REG_NC.CLARO : V},${A})`; ctx.fillRect(xi + pos * cw + (blo ? 0 : px * .08), y - px * .46, blo ? cw : px * .5, px * .92); } } });
  let yy = y0 + lh * (D.length + 1) + px * .34;
  if (S) { if (t >= S.t0) { ctx.font = `700 ${px}px "Space Mono", monospace`; const wr = ctx.measureText(S.txt).width; ctx.fillStyle = `rgba(8,14,11,${.6 * A})`; ctx.fillRect(xi - px * .36, yy - lh * .62, (wr + px * .72) * sm(clamp((t - S.t0) / .3)), Math.max(3, 5 * k)); ctx.fillStyle = `rgba(${V},${.9 * A})`; ctx.fillRect(xi - px * .36, yy - lh * .6, (wr + px * .72) * sm(clamp((t - S.t0) / .3)), Math.max(1.5, 2.4 * k));
      patTxtCV(S.txt, xi, yy + px * .1, px, t - S.t0 - .25, { a: A, cursor: fase === 'suma' }); } yy += lh * 1.2; }
  if (C && t >= tC2) { const txt = C.txt ?? 'QUERER: CONSTA', pq = px * 1.3, e = t - tC2, fin = e - txt.length / 18, lat = fin > 0 ? Math.exp(-fin * 3.2) : 0; yy += px * .3;
    const wt = patTxtCV(txt, x, yy, pq, e, { a: A, cps: 18, col: REG_NC.CLARO, placa: .78, cursor: true });
    if (lat > .03) { ctx.strokeStyle = `rgba(${V},${lat * .85 * A})`; ctx.lineWidth = Math.max(1, 2.4 * k); const rr = pq * (.5 + (1 - lat) * .8); ctx.strokeRect(x - rr, yy - pq * .5 - rr, wt + rr * 2, pq + rr * 2); } }
  ctx.restore(); T0(); }

/* UN LETRERO SUELTO DE LA COPIA: unas líneas que se escriben solas, en columna (INVITACIÓN: «VUELVE CUANDO QUIERAS» · CONDICIÓN: QUERER ·
   QUERER: NO CONSTA; DE TÚ: NO CONSTA).
   o.lineas = [[t0, 'TEXTO'], …] (una tercera cosa en la línea, 'ambar' o 'claro', le cambia el color: [t0, 'DE TÚ: NO CONSTA', 'ambar'])
   o.x (0…1: el borde izquierdo; con o.centro, el centro), o.y (0…1: LA PRIMERA línea; sin darlo, la última queda en .7 del alto, como en visionCV),
   o.a, o.cursor (true: el cursor se queda parpadeando en la última línea escrita; false: se va al acabar de escribir)
   o.px (28; una línea que no cabe se encoge sola), o.cps (28), o.centro
   o.gris, o.marco, o.cabecera, o.barra, o.cajas: el marco de visionCV (por defecto, sin él) */
function letreroNC(t, o = {}) { const A = clamp(o.a ?? 1), Ls = o.lineas || []; if (A <= .01) return; regMarcoNC(t, o, A, false);
  const k = insK(), m = 30 * k, px0 = (o.px ?? 28) * k, lh = px0 * 1.43, x = o.x != null ? o.x * W : o.centro ? W / 2 : m + 26 * k, y = o.y != null ? o.y * H : H * .7 - (Ls.length - 1) * lh; let ult = -1; Ls.forEach((l, i) => { if (t >= l[0]) ult = i; });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  Ls.forEach(([t0, txt, tono], i) => { if (t < t0) return; let px = px0; ctx.font = `700 ${px}px "Space Mono", monospace`; const wt = ctx.measureText(txt).width, cabe = (o.centro ? Math.min(x, W - x) * 2 : W - x) - m - px; if (wt > cabe && cabe > 0) px *= cabe / wt;
    patTxtCV(txt, x, y + i * lh, px, t - t0, { cursor: (o.cursor ?? true) && i === ult, a: A, cps: o.cps, centro: o.centro, col: tono === 'ambar' ? REG_NC.AMBAR : tono === 'claro' ? REG_NC.CLARO : undefined }); });
  ctx.restore(); T0(); }

/* ¿REGISTRAR? … NO. El letrero del final de la escena seria: sobrio y despacio. Desde o.t0 se escriben, una debajo de otra, FRASE NUEVA ·
   ORIGEN: ORIGINAL · DESTINO: ROSA · ¿REGISTRAR?, y detrás queda un cursor que parpadea (la duda); en o.tNo el cursor escribe, letra a letra,
   NO; el cursor parpadea dos veces más y se va, y el letrero entero se apaga despacio, de arriba abajo (el NO, lo último).
   o.t0, o.duda (segundos de cursor antes del NO, si no se da o.tNo: 2.4), o.tNo (el instante de la N), o.a
   o.ts (los instantes de cada línea, de SON_NC.NCRAD.registra; sin darlos, una cada o.cada = .85 s), o.cadaNo (de la N a la O: .55 s),
   o.tApaga (cuándo empieza a apagarse: 1,4 s después de la O), o.apaga (lo que tarda: 2 s), o.cps (16), o.px (34),
   o.x, o.y (0…1: el borde izquierdo y la primera línea: .56, .32), o.lineas (otras cuatro), o.no ('NO')
   o.gris, o.marco, o.cabecera, o.barra: el marco de visionCV (por defecto, sin él)
   Devuelve { tNo, tFin (la O), tApaga, fin (cuando ya no queda nada) }. */
function registrarNC(t, o = {}) { const A = clamp(o.a ?? 1), t0 = o.t0 ?? 0, L = o.lineas || ['FRASE NUEVA', 'ORIGEN: ORIGINAL', 'DESTINO: ROSA', '¿REGISTRAR?'], n = L.length, cps = o.cps ?? 16, cada = o.cada ?? .85;
  const ts = L.map((_, i) => o.ts && o.ts[i] != null ? o.ts[i] : (o.ts && o.ts.length ? o.ts[o.ts.length - 1] + (i - o.ts.length + 1) * cada : t0 + i * cada)), tq = ts[n - 1] + L[n - 1].length / cps, NO = o.no ?? 'NO', dn = o.cadaNo ?? .55;
  const tNo = o.tNo ?? tq + (o.duda ?? 2.4), tFin = tNo + (NO.length - 1) * dn, tAp = o.tApaga ?? tFin + 1.4, dAp = o.apaga ?? 2, R = { tNo, tFin, tApaga: tAp, fin: tAp + n * .16 + .5 + dAp };
  if (A <= .01 || t < Math.min(t0, ts[0]) || t > R.fin) return R; regMarcoNC(t, o, A, false);
  const k = insK(), V = PAT_CV.VERDE, px = (o.px ?? 34) * k, lh = px * 1.46, x = (o.x ?? .56) * W, y = (o.y ?? .32) * H, ap = i => 1 - sm(clamp((t - tAp - i * .16) / dAp));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  L.forEach((txt, i) => { if (t < ts[i]) return; const fa = ap(i), a = A * fa, yy = y + i * lh; if (fa <= .01 && i < n - 1) return;
    if (i < n - 1) { patTxtCV(txt, x, yy, px, t - ts[i], { a, cps, cursor: t < ts[i + 1] }); return; }
    /* la última: la pregunta, el cursor que duda y la respuesta, que nadie le ha pedido */
    ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('M').width, e = t - ts[i], nq = Math.min(txt.length, Math.floor(e * cps)), nn = t < tNo ? 0 : Math.min(NO.length, 1 + Math.floor((t - tNo) / dn + 1e-6)), aN = A * ap(n + 3);
    const largo = nq < txt.length ? nq + 1.5 : txt.length + 1 + Math.max(nn, 1) + (nn < NO.length ? .2 : 0), aP = Math.max(fa, nn ? ap(n + 3) : 0) * A;
    ctx.fillStyle = `rgba(8,14,11,${.6 * aP})`; ctx.fillRect(x - px * .36, yy - px * .72, largo * cw + px * .72, px * 1.44);
    patTxtCV(txt, x, yy, px, e, { a, cps, fondo: false }); if (nq < txt.length) return;
    const xn = x + (txt.length + 1) * cw; if (nn) patTxtCV(NO.slice(0, nn), xn, yy, px, 9, { a: aN, cps: 0, fondo: false, col: REG_NC.CLARO });
    const cur = t < tNo ? Math.floor((t - tq) * 1.7) % 2 === 0 : nn < NO.length ? true : t < tFin + 1.05 && Math.floor((t - tFin) * 2.4) % 2 === 1;
    if (cur) { ctx.fillStyle = `rgba(${V},${A * Math.max(fa, ap(n + 3))})`; ctx.fillRect(xn + nn * cw + px * .1, yy - px * .46, px * .5, px * .92); } });
  ctx.restore(); T0(); return R; }

/* LA CONJUGACIÓN: el letrero VUELVE CUANDO QUIERAS (grande, centrado). La palabra QUIERAS queda subrayada; el cursor se pone detrás y borra,
   letra a letra, la S y la A (cada una es un instante un bloque macizo antes de irse); queda QUIER; y escribe una O, que late: QUIERO.
   o.t0 (cuándo se escribe el letrero), o.dur (lo que dura el número entero, si no se dan los instantes: 3 s: borra en .42 y .6 y escribe en .82),
   o.ts ([t de borrar la S, t de borrar la A, t de escribir la O], de SON_NC.NCPAR.conjuga), o.a
   o.x, o.y (0…1: el centro del letrero: .5, .3), o.px (46), o.frase ('VUELVE CUANDO '), o.de ('QUIERAS'), o.hasta ('QUIERO'): por si hiciera
   falta otra (se borra desde el final hasta lo que tienen en común y se escribe el resto: entonces o.ts lleva un instante por tecla),
   o.escrito (true: el letrero ya estaba: no se escribe)
   o.gris, o.marco, o.cabecera, o.barra: el marco de visionCV (por defecto, sin él)
   Devuelve { ts, palabra (lo que pone ahora), fin (true cuando ya pone QUIERO) }. */
function conjugaNC(t, o = {}) { const A = clamp(o.a ?? 1), t0 = o.t0 ?? 0, dur = o.dur ?? 3, fr = o.frase ?? 'VUELVE CUANDO ', de = o.de ?? 'QUIERAS', al = o.hasta ?? 'QUIERO'; let com = 0; while (com < de.length && com < al.length && de[com] === al[com]) com++;
  const nb = de.length - com, ne = al.length - com, nt = nb + ne, ts = []; for (let i = 0; i < nt; i++) ts.push(o.ts && o.ts[i] != null ? o.ts[i] : nt === 3 ? t0 + dur * [.42, .6, .82][i] : t0 + dur * (.4 + .45 * i / Math.max(1, nt - 1)));
  let hechas = 0; for (const q of ts) if (t >= q) hechas++; const pal = hechas <= nb ? de.slice(0, de.length - hechas) : al.slice(0, com + hechas - nb), R = { ts, palabra: pal, fin: hechas >= nt };
  if (A <= .01 || t < t0) return R; regMarcoNC(t, o, A, false);
  const k = insK(), V = PAT_CV.VERDE, CL = REG_NC.CLARO, px = (o.px ?? 46) * k, e0 = o.escrito ? 99 : t - t0, cps = 30, entera = fr + de;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('M').width, wt = entera.length * cw, x = (o.x ?? .5) * W - wt / 2, y = (o.y ?? .3) * H, xw = x + fr.length * cw, nq = Math.min(entera.length, Math.floor(e0 * cps));
  ctx.fillStyle = `rgba(8,14,11,${.72 * A})`; ctx.fillRect(x - px * .36, y - px * .72, (nq < entera.length ? (nq + 1) * cw : wt + cw * .9) + px * .72, px * 1.5);
  if (nq < entera.length) { patTxtCV(entera, x, y, px, e0, { a: A, cps, fondo: false }); ctx.restore(); T0(); return R; }
  const tu = hechas ? ts[hechas - 1] : -99, eu = t - tu, lat = R.fin ? Math.exp(-eu * 3) : 0, colP = R.fin ? CL : V;
  patTxtCV(fr, x, y, px, 9, { a: A * (hechas ? .78 : 1), cps: 0, fondo: false });
  /* la palabra: lo que queda, y la O nueva con su latido */
  if (R.fin && lat > .03 && ne > 0) { patTxtCV(pal.slice(0, -1), xw, y, px, 9, { a: A, cps: 0, fondo: false, col: colP }); const xo = xw + (pal.length - .5) * cw, sc = 1 + .5 * lat; ctx.save(); ctx.translate(xo, y); ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${px}px "Space Mono", monospace`;
    ctx.fillStyle = `rgba(4,8,6,${.8 * A})`; ctx.fillText(pal.slice(-1), px * .06, px * .07); ctx.fillStyle = `rgba(255,255,255,${A})`; ctx.fillText(pal.slice(-1), 0, 0); ctx.restore(); }
  else patTxtCV(pal, xw, y, px, 9, { a: A, cps: 0, fondo: false, col: colP });
  /* la letra que se acaba de borrar: un bloque macizo un instante */
  if (hechas > 0 && hechas <= nb && eu < .12) { ctx.fillStyle = `rgba(${CL},${A})`; ctx.fillRect(xw + pal.length * cw, y - px * .5, cw, px); }
  /* el subrayado de la palabra (parpadea mientras la toca) y el cursor detrás */
  { const tocando = hechas > 0 && !R.fin, sub = R.fin || !tocando || Math.floor(t * 5) % 2 === 0, wl = Math.max(pal.length, R.fin ? al.length : 0) * cw; if (sub) { ctx.fillStyle = `rgba(${colP},${(R.fin ? 1 : .8) * A})`; ctx.fillRect(xw, y + px * .6, wl, Math.max(2, px * .07)); }
    const cur = R.fin ? eu < 1.6 && Math.floor(eu * 2.4) % 2 === 0 : hechas ? eu > .12 : Math.floor((e0 - entera.length / cps) * 2.4) % 2 === 0; if (cur) { ctx.fillStyle = `rgba(${V},${A})`; ctx.fillRect(xw + pal.length * cw + px * .1, y - px * .46, px * .5, px * .92); } }
  if (lat > .03) { ctx.strokeStyle = `rgba(${V},${lat * .85 * A})`; ctx.lineWidth = Math.max(1, 2.6 * k); const rr = px * (.3 + (1 - lat) * .7), wp = al.length * cw; ctx.strokeRect(xw - rr, y - px * .5 - rr, wp + rr * 2, px + rr * 2); }
  ctx.restore(); T0(); return R; }

/* =========================== EL APUNTADOR (mundo) =========================== */
/* LO QUE SE VE DEL APUNTADOR POR DEBAJO DEL MANTEL (dentro de un put_): una rendija de luz verde entre el faldón y el suelo
   (la barra del escáner de la Copia, encendida ahí debajo), la luz que se derrama por las tablas hacia la cámara y la que sube por la tela, un
   punto más vivo que va y viene (la barra, leyendo), y la esquina de plástico de la funda, que asoma por un lado.
   (x, y, z) = DONDE ESTÁ LA COPIA, debajo de la mesa (sus pies: NCV.TERRAZA.copia; y = la altura de lo que pisa: 30 en la tarima). La rendija
   va o.delante cm por delante (40: el dobladillo de la mesa del fondo, que mide 45 de radio y deja 2,2 cm hasta las tablas).
   o.habla (0…1: la Copia está apuntando una frase: la luz sube y se alarga; pásale una envolvente: late con cada frase),
   o.esquina (0…1: cuánto asoma la esquina de plástico: 1), o.a
   o.barra (0…1: la barra encendida: 1; a 0 no hay luz: queda la esquina), o.w (el ancho de la rendija, cm: 50), o.delante (40), o.r (el radio
   del dobladillo: la rendija sigue su curva: 45; 0 = recta), o.lado (por dónde asoma la esquina: −1 izquierda, 1 derecha), o.alto (el alto de la rendija, cm: 2.4),
   o.luz (0…1: cuánta luz echa a la capa de luces LGT, que es la que se ve de noche por encima del velo: 1; de día, 0: no hace falta y la capa cuesta)
   Pintado ANTES del mantel (en el `debajo` de mesaFondoNC) se ve la rendija por el hueco del dobladillo, la luz en las tablas y la de la capa
   de luces; la esquina y la luz que sube por la tela necesitan ir DESPUÉS del mantel (en su `encima`). LLÁMALO UNA SOLA VEZ por cuadro (su luz se suma). */
function apuntaNC(t, x, y, z, o = {}) { z -= o.delante ?? 40; if (z - CAM.z < 15) return; const A = clamp(o.a ?? 1); if (A <= .01) return; y = y || 0;
  const ba = clamp(o.barra ?? 1), ha = clamp(o.habla ?? 0), es = clamp(o.esquina ?? 1), w = o.w ?? 50, r = Math.max(0, o.r ?? 45), lado = o.lado ?? -1, alto = o.alto ?? 2.4, N = 10, up = PS(z) * U;
  const I = ba * (.55 + .45 * ha) * (.94 + .06 * Math.sin(t * 19)) * A, lz = clamp(o.luz ?? 1), zq = xx => { if (r <= 0) return z; const d = Math.min(r * .97, Math.abs(xx - x)); return z + r - Math.sqrt(r * r - d * d); };
  const P = (u, h = 0, dz = 0, ens = 1) => { const xx = x + u * w / 2 * ens; return pxFoot(xx, y + h, zq(xx) + dz); };
  const banda = (h0, h1, dz0, dz1, e0, e1) => { ctx.beginPath(); for (let i = 0; i <= N; i++) { const p = P(-1 + 2 * i / N, h0, dz0, e0); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } for (let i = N; i >= 0; i--) { const p = P(-1 + 2 * i / N, h1, dz1, e1); ctx.lineTo(p[0], p[1]); } ctx.closePath(); ctx.fill(); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (I > .01) { ctx.globalCompositeOperation = 'screen';
    /* la luz que se derrama por el suelo, hacia la cámara, y la que sube por el faldón */
    for (const [d, al] of [[30, .06], [19, .09], [10, .14], [4.5, .2]]) { ctx.fillStyle = `rgba(110,255,170,${al * I})`; banda(0, 0, .4, -d * (.7 + .3 * ha), 1, 1 + d * .013); }
    for (const [h, al] of [[12, .06], [7, .1], [3.8, .16]]) { ctx.fillStyle = `rgba(150,255,190,${al * I})`; banda(0, h * (.75 + .25 * ha), 0, 0, 1.03, .95); }
    ctx.globalCompositeOperation = 'source-over';
    /* la rendija: la raya verde y su centro casi blanco */
    ctx.fillStyle = `rgba(110,255,170,${Math.min(1, .25 + .8 * I)})`; banda(0, alto, 0, 0, 1, 1); ctx.fillStyle = `rgba(242,255,247,${Math.min(1, I * 1.3)})`; banda(alto * .22, alto * .74, 0, 0, .97, .97);
    /* la barra, que va y viene leyendo */
    { const us = Math.sin(t * 2.3) * .76, c = P(us, alto * .5), rr = Math.max(3, (6 + 5 * ha) * up), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rr); g.addColorStop(0, `rgba(236,255,244,${Math.min(1, .85 * I)})`); g.addColorStop(.4, `rgba(140,255,186,${.4 * I})`); g.addColorStop(1, 'rgba(120,255,176,0)');
      ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(c[0] - rr, c[1] - rr * .6, rr * 2, rr * 1.2); ctx.globalCompositeOperation = 'source-over';
      /* de noche, el velo del decorado apaga lo pintado: la luz de verdad va a la capa de luces (la terraza ya la tiene encendida) */
      if (lz > .02) { const s = PS(z), cz = Math.max(1, CAM.zoom * .5); for (const q of [-.62, 0, .62]) { const xx = x + q * w / 2, p = PJ(xx, -(y + 1.5), zq(xx)); LGT(p[0], p[1], (15 + 9 * ha) * s, '110,255,170', .58 * I * lz / cz); }
        const xs = x + us * w / 2, p = PJ(xs, -(y + 1.2), zq(xs)); LGT(p[0], p[1], (6 + 3 * ha) * s, '226,255,238', .7 * I * lz / cz); } } }
  /* la esquina de la funda: plástico con su canto de luz, y un pico del papel dentro */
  if (es > .02) { const xe = x + lado * (w / 2 + 1), c = pxFoot(xe, y, zq(xe) - .8), u = up, e = es * 8, Rr = 3.6, ht = 5.2 + 3.2 * es, q = (a, b) => [c[0] + lado * a * u, c[1] - b * u], ir = (a, b) => { const p = q(a, b); ctx.lineTo(p[0], p[1]); };
    const forma = () => { ctx.beginPath(); const p0 = q(-8, 0); ctx.moveTo(p0[0], p0[1]); ir(e - Rr, 0); const c1 = q(e, 0), c2 = q(e, Rr); ctx.quadraticCurveTo(c1[0], c1[1], c2[0], c2[1]); ir(e, ht); ir(-8, alto * .9); ctx.closePath(); };
    ctx.fillStyle = `rgba(16,14,26,${.32 * A})`; ctx.beginPath(); { const p = q(-8, 0); ctx.moveTo(p[0], p[1]); } ir(e + .6, 0); ir(e + .2, -1); ir(-8, -.7); ctx.closePath(); ctx.fill();
    forma(); ctx.fillStyle = `rgba(206,222,238,${.62 * A})`; ctx.fill();
    /* el papel: su esquina, dentro del plástico */
    if (e > 4.4) { ctx.save(); forma(); ctx.clip(); ctx.fillStyle = `rgba(236,236,230,${.95 * A})`; ctx.beginPath(); { const p = q(-8, 3.6); ctx.moveTo(p[0], p[1]); } ir(e - 3.6, 3.6); ir(e - 3.6, 12); ir(-8, 12); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (I > .01) { forma(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(110,255,170,${.34 * I})`; ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(40,48,70,${.5 * A})`; ctx.lineWidth = Math.max(1.6, .62 * u); ctx.beginPath(); { const p = q(-8, 0); ctx.moveTo(p[0], p[1]); } ir(e - Rr, 0); { const c1 = q(e, 0), c2 = q(e, Rr); ctx.quadraticCurveTo(c1[0], c1[1], c2[0], c2[1]); } ir(e, ht); ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${.92 * A})`; ctx.lineWidth = Math.max(1, .3 * u); ctx.stroke();
    /* la sombra del faldón, que le cae encima, y un brillo */
    ctx.strokeStyle = `rgba(30,26,44,${.4 * A})`; ctx.lineWidth = Math.max(1, .5 * u); ctx.beginPath(); { const p = q(e, ht); ctx.moveTo(p[0], p[1]); } ir(-8, alto * .9); ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${.75 * A})`; ctx.lineWidth = Math.max(1, .42 * u); ctx.beginPath(); { const p = q(e - 2.1, 1.1); ctx.moveTo(p[0], p[1]); } ir(e - 1.1, 2.6); ctx.stroke(); }
  ctx.restore(); T0(); }

/* LA COPIA DEBAJO DE LA MESA, de pie en (x, z) (cabe: mide 57 y la mesa del fondo deja 60), impávida, con la barra encendida. Llama a copiaCV.
   o.mantel (0…1: cuánto está levantado el mantel: 0 = no se la ve (solo la esquina y la rendija: apuntaNC); de 0 a .5 se la va viendo, de derecha
     a izquierda (por donde lo levanta Rosa), todavía a oscuras; de .5 a 1 le llega la luz; 1 = entera, con la sombra del tablero encima)
   o.barra (0…1: la luz: con más de 0, la barra del escáner le sube y le baja despacio por la cartulina, sin cambiarle nada), o.zs
   o.y (la altura de lo que pisa: 30, la tarima), o.flip (false: mira a la derecha, a quien levanta el mantel; true: a Ramiro), o.a,
   o.apunta (true: pinta ella la rendija y la esquina, con apuntaNC, POR ENCIMA de lo que haya en su mismo zs; se apagan solas cuando el
     mantel sube. POR DEFECTO NO: la rendija la pone la mesa o la escena, llamando a apuntaNC), o.habla, o.esquina, o.lado, o.w, o.r, o.delante: los de apuntaNC,
   o.periodo (lo que tarda la barra en bajar y subir: 2.6 s), o.f, o.esquinaArriba (la de copiaCV: la esquina de arriba, levantada) y lo demás de copiaCV
   Devuelve lo de copiaCV ({ x, y, w, h, cx, cy, cell… }) o null si no se la ve. */
function copiaBajoNC(put_, t, x, z, o = {}) { const y = o.y ?? 30, man = clamp(o.mantel ?? 0), ba = clamp(o.barra ?? 1), zs = o.zs ?? z - .3, A = clamp(o.a ?? 1), ha = clamp(o.habla ?? 0); let R = null;
  if (man > .02 && A > .01) { const ve = sm(clamp(man / .5)), luz = sm(seg(man, .45, 1)), per = o.periodo ?? 2.6, WC = PAT_CV.WC, HC = PAT_CV.HC;
    /* se la va viendo de derecha a izquierda: un recorte en pantalla alrededor de su cartulina */
    const pc = ve >= 1 ? put_ : (zq, fn) => put_(zq, () => { const a = pxFoot(x - WC / 2 - 6, y + HC + 12, z), b = pxFoot(x + WC / 2 + 6, y - 4, z), xi = lerp(b[0], a[0], ve); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(xi, a[1], b[0] - xi + 2, b[1] - a[1]); ctx.clip(); T0(); fn(); ctx.restore(); T0(); });
    const { mantel, barra, habla, apunta, delante, esquina, lado, w, r, periodo, esquinaArriba, encima, ...resto } = o;
    R = copiaCV(pc, t, x, z, { flip: false, ...resto, y, zs, a: A, esquina: esquinaArriba, scan: ba > .02 ? .08 + .72 * (.5 - .5 * Math.cos(t * TAU / per)) : undefined,
      /* a oscuras debajo del tablero: un velo que se aclara cuando el mantel sube, y la sombra del tablero, que se queda */
      encima: (g, wf, hf, ce) => { const os = lerp(.74, .1, luz); g.fillStyle = `rgba(14,12,28,${os})`; g.fillRect(-wf / 2, -hf, wf, hf); const gr = g.createLinearGradient(0, -hf, 0, -hf * .38); gr.addColorStop(0, 'rgba(14,12,28,.66)'); gr.addColorStop(1, 'rgba(14,12,28,0)'); g.fillStyle = gr; g.fillRect(-wf / 2, -hf, wf, hf * .64); if (encima) encima(g, wf, hf, ce); } }); }
  if (o.apunta) { const aa = A * (1 - sm(seg(man, .2, .75))); if (aa > .01) put_(zs - .04, () => apuntaNC(t, x, y, z, { barra: ba, habla: ha, esquina: o.esquina ?? 1, lado: o.lado, w: o.w, r: o.r, delante: o.delante, a: aa })); }
  return R; }

/* =========================== RAMIRO: A LA MÁQUINA Y A LA MESA (mundo) =========================== */
/* las posturas nuevas, en el catálogo de cuac-fu (head [dx, dy] · wn el ala de delante [ángulo, largo] · legs; sombCV, pinzaCV y limpiaCV son
   los de «Un pato nunca es suficiente»). picaNC: sentado, la cabeza a media bajada y con el pico en la tecla; oyeNC: sentado, el cuello estirado hacia el mantel; quitaSitNC: sentado, quitándose el sombrero */
Object.assign(KFPOSE, {
  picaNC1: { legs: 'none', head: [1, 2] }, picaNC2: { legs: 'none', head: [3, 4] },
  oyeNC1: { legs: 'none', head: [1, 1], limpiaCV: 1 }, oyeNC2: { legs: 'none', head: [2, 2], limpiaCV: 1 },
  quitaSitNC1: { legs: 'none', wn: [-1.25, 8], sombCV: [4, 0] }, quitaSitNC2: { legs: 'none', wn: [-.55, 7], sombCV: [8, 6] },
});
/* la fedora de Ramiro suelta (14 × 5 celdas, con su contorno; el lienzo, de 7 filas), para ponérsela torcida. cae = 0 (la de siempre) · 1 (se le
   cae el ala de delante: tres celdas, una fila) · 2 (más: la de delante dos filas, y la de detrás una). Una vez cada una */
function regSombNC(cae = 0) { if (!REG_NC.somb) REG_NC.somb = []; if (REG_NC.somb[cae]) return REG_NC.somb[cae]; const G = gridBlank(14, 7); patSombCV(G, 0, 0);
  const baja = (i, d) => { for (let j = 4; j >= 3; j--) { const q = G[j][i]; if (q === '.') continue; G[j][i] = '.'; G[j + d][i] = q; } };
  if (cae === 1) { for (const i of [11, 12, 13]) baja(i, 1); } else if (cae >= 2) { baja(10, 1); baja(11, 1); baja(12, 2); baja(13, 2); baja(0, 1); baja(1, 1); }
  const pal = ELENCO.ramiroKF.pal, c = mk(14, 7), g = c.getContext('2d'), im = g.createImageData(14, 7);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 14; i++) { const col = pal[G[j][i]]; if (!col) continue; const q = (j * 14 + i) * 4; im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = 255; }
  g.putImageData(im, 0, 0); return REG_NC.somb[cae] = c; }
/* una pila de n cojines con la base en (x, altura y, z): cada uno mide REG_NC.HCOJ cm de alto (6; o.h) y unos 30 de ancho. o.w, o.sem (qué color va primero) */
function regCojinesNC(x, y, z, n, o = {}) { if (n <= 0 || z - CAM.z < 15) return; const Q = cosaPxRR(x, y, z); if (!Q) return; const u = Q.u, hc = o.h ?? REG_NC.HCOJ, w0 = o.w ?? 30, A = o.a ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A;
  for (let i = 0; i < n; i++) { const w = (w0 - (i % 2) * 3) * u, x0 = Q.X + [0, 1.6, -1.2][i % 3] * u - w / 2, h = hc * u * 1.08, yt = Q.Y - (i + 1) * hc * u, c = REG_NC.COJ[(i + (o.sem ?? 0)) % REG_NC.COJ.length], rr = h * .46, osc = c.map(v => v * .58 | 0), cl = c.map(v => Math.min(255, v * 1.18 + 14) | 0);
    regRedondoNC(ctx, x0 - .5 * u, yt, w + u, h, rr); ctx.fillStyle = 'rgb(34,26,32)'; ctx.fill(); regRedondoNC(ctx, x0, yt + .3 * u, w, h - .6 * u, rr * .9); ctx.fillStyle = `rgb(${osc})`; ctx.fill();
    regRedondoNC(ctx, x0, yt + .3 * u, w, h * .62, rr * .9); ctx.fillStyle = `rgb(${c})`; ctx.fill(); ctx.fillStyle = `rgba(${cl},.9)`; ctx.fillRect(x0 + rr, yt + .9 * u, w - rr * 2, Math.max(1, .7 * u));
    ctx.fillStyle = 'rgba(244,226,180,.55)'; ctx.fillRect(x0 + rr * .6, yt + h * .56, w - rr * 1.2, Math.max(1, .45 * u)); }
  ctx.restore(); T0(); }
/* RAMIRO A LA MÁQUINA en (x, z): sentado sobre una pila de cojines (mide 46: sin ellos no llega al tablero), TECLEA CON EL PICO: en cada
   instante de o.teclas baja la cabeza de golpe (cierra el ojo), da en la tecla y vuelve; el sombrero, que va suelto, le salta detrás.
   o.y (la altura del asiento: 30, el de la silla de A.L.M.A.), o.teclas ([t…]: los instantes de cada tecla, de SON_NC), o.ding ([t…] o un
   instante: el retorno de carro: da un respingo, con los ojos como platos, y el sombrero le salta), o.harto (0…1: cuanto más harto, más
   torcido el sombrero —se le va hacia atrás—; desde o.caeAla = .55 se le cae el ala del sombrero y desde .85, más; desde .7, el ceño),
   o.flip (mira a la izquierda)
   o.teclado ([x, altura, z]: DÓNDE ESTÁN LAS TECLAS —almaNC lo devuelve en `teclado`—: Ramiro se corre de lado y sube o baja en sus cojines
     lo justo (±14 cm) para que el pico dé ahí VISTO DESDE LA CÁMARA DEL PLANO: la máquina está en la mesa, más cerca que él)
   o.cojines (cuántos lleva debajo: 3; cada uno, 6 cm: sin o.teclado, con tres el pico da a ~60 cm de altura),
   o.gabardina (true; false: el pato a secas), o.sombrero ('puesto' | 'no'), o.f (la cara: quack, blink, wide, angry, shades), o.eye (fuerza
   el ojo: 'o' 's' 'w' 'f' 'x'), o.dx, o.dz, o.a, o.zs, o.shadow (true: su sombra en el suelo), o.after
   Registra posMark('ramiro'). Devuelve { baja (0 arriba · 1 a medias · 2 en la tecla), pico: [x, altura, z] (la punta del pico AHORA),
   tecla: [x, altura, z] (donde da el pico al bajar), x, y (dónde ha quedado sentado), respingo (0…1) }. */
function ramiroTeclaNC(put_, t, x, z, o = {}) { x += o.dx ?? 0; z += o.dz ?? 0; const y0 = o.y ?? 30, nc = Math.max(0, o.cojines ?? 3), ha = clamp(o.harto ?? 0), dir = o.flip ? -1 : 1, zs = o.zs ?? z - .3, fo = o.f || {}, gab = o.gabardina ?? true, cm = KFS.CELL, A = o.a ?? 1;
  /* la tecla más cercana: baja un poco antes del instante, da en él y vuelve */
  let dk = 9; for (const q of regListaNC(o.teclas)) { const d = t - q; if (Math.abs(d) < Math.abs(dk)) dk = d; }
  let baja = dk >= -.035 && dk < .05 ? 2 : dk >= -.08 && dk < .11 ? 1 : 0;
  /* el respingo del ¡ding! */
  let ed = -1; for (const q of regListaNC(o.ding)) if (t >= q && t - q < .55) ed = t - q; const sal = ed >= 0 && ed < .3 ? Math.sin(ed / .3 * PI) : 0, susto = ed >= 0 && ed < .5; if (susto) baja = 0;
  const pose = baja ? 'picaNC' + baja : 'sit', eye = o.eye ?? (fo.shades ? 'x' : susto || fo.wide ? 'w' : baja === 2 ? 's' : fo.angry || ha > .7 ? 'f' : (fo.blink ?? blinkAt(t, 1)) ? 's' : 'o');
  const f = { p: pose, coat: gab ? 1 : 0, hat: 0, eye }; if (fo.quack ?? hablaTP('ramiro', t)) f.beak = 1;
  /* dónde cae la punta del pico (su canto de abajo) en cada postura, respecto a sus pies: [de lado, hacia arriba] (cm) */
  const J = q => { const b = patJuntasCV({ p: q, coat: 1, hat: 0 }).beak; return [dir * (b[0] - KFS.FOOT - 1) * cm, (b[2] - b[1] - 1.5) * cm]; }, jt = J('picaNC2'), jp = J(pose);
  let ys = y0 + nc * REG_NC.HCOJ - (nc ? 1.2 : 0);
  /* con o.teclado: el punto de su misma profundidad que la cámara ve encima de las teclas */
  if (o.teclado && z - CAM.z > 20) { const [xt, yt, zt] = o.teclado, kq = (z - CAM.z) / Math.max(20, zt - CAM.z), xb = CAM.x + (xt - CAM.x) * kq, yb = -(CAM.y + (-yt - CAM.y) * kq); x = xb - jt[0]; ys += clamp(yb - (ys + jt[1]), -14, 14); }
  const R = { baja, x, y: ys, respingo: sal, pico: [x + jp[0], ys + jp[1] + 5.5 * sal, z], tecla: [x + jt[0], ys + jt[1], z] }; if (z - CAM.z < 15) return R;
  put_(zs, () => { const c = elencoCanvas('ramiroKF', f), cell = pxCell('ramiroKF', z), cx = (c.foot ?? c.width / 2) + .5, hd = KFPOSE[pose].head || [0, 0];
    const yy = ys + 5.5 * sal, sy = 1 + .07 * sal - (baja === 2 ? .03 : 0), sx = 1 - .03 * sal + (baja === 2 ? .02 : 0);
    if (o.shadow) pxShadow('ramiroKF', x, z, Math.max(0, ys));
    if (nc) regCojinesNC(x - dir * 1.5, y0, z, nc, { a: A, h: clamp((ys + 1.2 - y0) / nc, 2.5, 11) });
    if (o.a != null) { ctx.save(); ctx.globalAlpha = A; } flanAplasta('ramiroKF', f, x, yy, z, sx, sy, { flip: o.flip }); if (o.a != null) ctx.restore();
    posMark('ramiro', x, ys, z, 46);
    /* el sombrero, suelto: torcido hacia atrás según lo harto que esté; salta con cada tecla y con el ding */
    if ((o.sombrero ?? 'puesto') !== 'no') { const ca = o.caeAla ?? .55, S = regSombNC(ha >= Math.max(.85, ca) ? 2 : ha >= ca ? 1 : 0), [fx, fy] = pxFoot(x, yy, z), e2 = dk > 0 && dk < .26 ? dk / .26 : 1;
      const bote = (baja === 2 ? .5 + .9 * ha : 0) + (e2 < 1 ? Math.sin(e2 * PI) * (.5 + 1.1 * ha) : 0) + (ed >= 0 && ed < .46 ? Math.sin(ed / .46 * PI) * 2.6 : 0);
      const ang = -(ha * .36 + (e2 < 1 ? Math.sin(e2 * PI) * .07 * (.4 + ha) : 0) + .16 * sal) + ha * .035 * Math.sin(t * 7.3), hx = (KFS.PAD + 10 + hd[0] - cx - 2.3 * ha) * cell, hy = -(c.height - 7 - hd[1]) * cell - Math.round(bote * cell) + Math.round(.9 * ha * cell);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = A; ctx.translate(Math.round(fx), Math.round(fy)); ctx.scale(sx * dir, sy); ctx.translate(Math.round(hx), hy); if (ang) ctx.rotate(ang); ctx.drawImage(S, -7 * cell, -5 * cell, 14 * cell, 7 * cell); ctx.restore(); T0(); }
    if (o.after) o.after(); });
  return R; }
/* RAMIRO EN LA CENA en (x, z): sentado en su silla con cojines (asoma medio pato por encima del mantel), mirando a la derecha, hacia Rosa.
   o.y (la altura a la que se sienta, ya con los cojines: 97 = la silla de la mesa del fondo, con sus tres cojines; el tablero queda a 106; la
   silla y sus cojines son de mesaFondoNC, que devuelve dónde va: `ramiro: [x, y, z]`), o.f (la cara: quack, blink, wide, angry, shades), o.sombrero ('puesto' | 'ala': se lo ha quitado
   y lo tiene contra el pecho | 'no'), o.quita (0…1, con sombrero 'ala': el gesto de quitárselo: lo levanta, lo baja por delante y lo deja en
   el pecho; al revés, se lo pone), o.eco (0…1: se inclina un poco hacia el mantel para oír al apuntador: estira el cuello), o.zs
   o.hunde (0…1: se hunde en la silla: baja 9 cm y se encoge), o.cojines (los pinta él, debajo: 0; o.y es entonces la altura del asiento),
   o.flip, o.eye, o.dx, o.dz, o.a, o.shadow (false), o.after
   Con el sombrero en el ala o inclinado cambia de cuadro (puede saltar 1 px). Registra posMark('ramiro'). Devuelve { p (la postura), y (a qué altura está) }. */
function ramiroMesaNC(put_, t, x, z, o = {}) { x += o.dx ?? 0; z += o.dz ?? 0; const nc = Math.max(0, o.cojines ?? 0), hu = sm(clamp(o.hunde ?? 0)), eco = clamp(o.eco ?? 0), somb = o.sombrero ?? 'puesto', q = clamp(o.quita ?? 1), fo = o.f || {}, dir = o.flip ? -1 : 1, zs = o.zs ?? z - .3;
  const y0 = o.y ?? REG_NC.MESA_Y, y = y0 + nc * REG_NC.HCOJ - (nc ? 1.2 : 0) - 9 * hu; let pose, hat = somb === 'puesto' ? 1 : 0;
  if (somb === 'ala') { if (q < .2) { pose = 'sit'; hat = 1; } else if (q < .5) pose = 'quitaSitNC1'; else if (q < .8) pose = 'quitaSitNC2'; else pose = 'saludoSit'; } else pose = eco > .66 ? 'oyeNC2' : eco > .25 ? 'oyeNC1' : 'sit';
  const eye = o.eye ?? (fo.shades ? 'x' : fo.angry ? 'f' : fo.wide ? 'w' : (fo.blink ?? blinkAt(t, 1)) ? 's' : 'o');
  if (nc) put_(zs + .01, () => regCojinesNC(x - dir * 1.5, y0, z, nc, { a: o.a ?? 1 }));
  ramDueloTN(put_, t, x, y, z, { p: pose, eye, hat, beak: fo.quack ?? hablaTP('ramiro', t), flip: o.flip, rot: dir * .05 * sm(eco), sy: 1 - .07 * hu, sx: 1 + .03 * hu, a: o.a, zs, shadow: o.shadow ?? false, after: o.after });
  return { p: pose, y }; }

LOAD_MO.push(['Ordenando el registro de la Copia…', () => { for (const q of [0, 1, 2]) regSombNC(q); for (const p of ['sit', 'picaNC1', 'picaNC2']) for (const eye of ['o', 's']) elencoCanvas('ramiroKF', { p, coat: 1, hat: 0, eye });
  for (const p of ['oyeNC1', 'oyeNC2']) elencoCanvas('ramiroKF', { p, coat: 1, hat: 1, eye: 'o' }); for (const p of ['quitaSitNC1', 'quitaSitNC2', 'saludoSit']) elencoCanvas('ramiroKF', { p, coat: 1, hat: 0, eye: 'o' }); }]);
