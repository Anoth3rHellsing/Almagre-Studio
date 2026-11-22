/* =====================================================================
   DR. NO CONSTA · LAS COPIAS (agente A)
   EN EL MUNDO (dentro de los `items` de un decorado; y es la altura en cm, hacia arriba; mirando a la izquierda por defecto):
   · reservaDN(put_, t, x, z, o): DIRECCIÓN DE RESERVA, la copia de la Copia. Es copiaMT tal cual (todas sus opciones: anda/fase, rot, dx, y,
     pose/poseDe, empuja, tumba, atras, endereza…) pero impresa MÁS DURA: negros de tóner casi negros, claros casi de papel, rayas de tóner más
     marcadas y un gris frío (sin ningún tono cálido: su boli y su celo también son grises). En el pecho, el sello recién puesto, violeta vivo,
     sin desgaste y en dos renglones: «COMPULSADA» / «RESERVA · 9 FEB». Nunca lleva clavel. Opciones nuevas:
       devuelve (0…1): la barra del escáner le recorre la cartulina y le imprime la postura que copia (= scan de copiaCV, con pose / poseDe)
       sello: t0: le pone un sello a alguien: un golpe de canto hacia delante (0,9 s; pega en t0 + .45), con un chasquido de tinta violeta en la
         esquina; selloAlc: a cuántos cm de su canto pega (34)
       blanco (0…1): se queda en blanco: hasta .3 la imagen se rompe a franjas y tiembla, en .3 se borra de golpe (destello), y de .38 en adelante
         es una cartulina blanca con las esquinas redondeadas; el temblor se apaga en .7. Con blanco: 1 y tumba: 1, la cartulina en la bandeja
       firma (0…1): firma con el boli pegado con celo a su esquina de delante: se vence hacia delante (.25), garabatea (.25–.8) y vuelve
     Registra posMark('reserva'). Devuelve lo de copiaMT más { boli: [x, y, z] (la punta del boli), selloEn (el instante del golpe, o null) }.
   · grisDN(put_, t, id, f, x, z, o): LA COPIA GRIS DE UN VECINO (cualquiera de vecTP: carmen, rosa, teo, anselmo, prospero —con { sash: true }:
     la chistera ya va en su sprite—…, y 'ramiro', que lleva la gabardina y la fedora). El mismo fotograma de su sprite, pasado a gris de
     fotocopia una vez por (id, cara, fotograma) y guardado: contraste de más, rayas de tóner, motas de papel y un borde granulado (tóner que se
     sale y bordes comidos). No parpadea (o.parpadea: true para que sí). f: las opciones de cara y de patas del sprite (andarTP(t), wide…).
     Opciones: las de vecTP (flip, y, a, k, zs, shadow, dx, after) y además
       who: de quién es la boca y la marca de diálogo (sin darlo, no habla ni marca: así no le quita la caja a la Carmen de verdad; para la que
         habla, who: 'gris')
       nace: t0: cae un folio planeando (.55 s) y de él se levanta la copia (.8 s) con un barrido de luz de escáner; antes de t0 no está
       moja: t0: el agua la empapa: la tinta le chorrea hacia abajo, se escurre y en 1 s queda un folio arrugado y mojado con su mancha
       blanco: t0: se queda en blanco (.35 s), se dobla en un folio (.2 s) que cae planeando (1,7 s) y se queda en el suelo
       lleva: 'caja' (una caja de ARCHIVO de cartón, a su medida, delante y a la altura de las manos; cajaO: { tiembla: 0…1 }: alguien dentro) · plastifica (0…1): adelanta una funda de
         plastificar, la baja sobre lo que tiene delante (plastAlto: a qué altura, en cm) y la sella con una raya de luz
     Devuelve { x, y, cabeza, mano, folio, estado } (cabeza, mano y folio en [x, y, z] de mundo; folio, dónde queda el folio o null; estado:
     'antes' | 'nace' | 'de pie' | 'moja' | 'blanco' | 'folio').
   · atascoDN(put_, t, x, z, o): LA COPIA ATASCADA frente al espejo (se llama en lugar de copiaMT, con sus mismas opciones). Delante, ella,
     temblando, con la barra del escáner que sube y baja sin acabar nunca; detrás, su imagen repetida hacia atrás en copias cada vez más
     pequeñas, torcidas y lavadas (la copia de la copia de la copia), como en un pasillo de espejos; a sus pies, folios arrugados; encima, el
     letrero «ATASCO DE PAPEL · BANDEJA 2» que parpadea. o.u (0…1, 1): de lleno a nada (cuando se tapa el espejo, las copias se recogen dentro
     de ella); o.t0 (el pasillo crece al empezar) y o.dur (y se recoge al acabar); o.n (copias: 7); o.letrero (false: sin él); o.arrugados
     (false: sin folios); o.hacia: [dx, dy] (por dónde se va el pasillo, en anchos y altos de cartulina: [.4 hacia atrás, −.17]).
     capa: 'color' → solo el clavel (si lo lleva), para repintarlo encima del gris de Rejilla. Devuelve lo de copiaMT más { copias }.
   EL RETRATO Y LA VOZ: ELENCO.reserva (el de la Copia, más duro, frío, con rayas de tóner y la banda violeta del sello en el pecho) y su voz: la de la
     Copia (el ánimo 'copia', plano) medio tono más grave y con onda de pulso estrecha: más nasal, más de máquina, sin ningún vaivén.
   Todo es función de t. Lo que se pinta una vez vive en RES_DN, GRIS_DN y ATAS_DN (en caché perezosa); nada de ctx.filter.
   ===================================================================== */
const RES_DN = { on: 0, modo: 'n', semilla: 0, duro: new WeakMap(), glitch: new WeakMap(), vacio: new WeakMap(), selloG: null, selloP: null,
  PAPEL: .95, PAPEL_B: .98, SELLO: .9, TINTA: [96, 38, 220], VOZ: { base: 156, wave: 'pulse', dur: .072, vol: .03 } };

/* =========================== LA RESERVA: LO IMPRESO =========================== */
/* lo impreso de la Copia (copiaTonerSV / peleaTonerTN: gris con los claros bajados) pasado a la Reserva: negros casi negros, claros casi de
   papel, las rayas de tóner otra vez encima y un gris frío. Lo que ya es papel (el cerco claro de .lim) se queda como está. En caché */
function resDuroDN(m) { let r = RES_DN.duro.get(m); if (r) return r; const w = m.width, h = m.height; r = mk(w, h); const g = r.getContext('2d'); g.drawImage(m, 0, 0);
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = (y * w + x) * 4; if (!d[q + 3]) continue; let v = d[q];
    if (v < 215) { v = v < 58 ? v * .4 : Math.min(218, 23 + (v - 58) * 1.66); if (y % 4 === 2) v *= .64; if ((x * 5 + y * 11) % 17 === 0) v = Math.min(232, v + 22); }
    d[q] = v * .94; d[q + 1] = v * .98; d[q + 2] = Math.min(255, v * 1.05 + 7); }
  g.putImageData(im, 0, 0); r.foot = m.foot; if (m.lim) r.lim = resDuroDN(m.lim); RES_DN.duro.set(m, r); return r; }
/* lo mismo roto a franjas (al quedarse en blanco): s = 1…4, cada vez más franjas que faltan o se corren un píxel */
function resGlitchDN(m, s) { let L = RES_DN.glitch.get(m); if (!L) RES_DN.glitch.set(m, L = []); if (L[s]) return L[s];
  const D = resDuroDN(m), w = m.width, h = m.height, c = mk(w, h), g = c.getContext('2d');
  for (let y = 0; y < h; y += 2) { const r = hsh(y * 7 + s * 31, 4.4); if (r < .21 * s) continue; const dx = r > .84 ? (hsh(y, s) < .5 ? -1 : 1) * (s > 2 ? 2 : 1) : 0; g.drawImage(D, 0, y, w, 2, dx, y, w, 2); }
  c.foot = m.foot; if (m.lim) c.lim = resGlitchDN(m.lim, s); L[s] = c; return c; }
/* en blanco: nada impreso */
function resVacioDN(m) { let r = RES_DN.vacio.get(m); if (r) return r; r = mk(m.width, m.height); r.foot = m.foot; r.lim = r; RES_DN.vacio.set(m, r); return r; }
function resCuadroDN(m) { if (!RES_DN.on || !m) return m; return RES_DN.modo === 'b' ? resVacioDN(m) : RES_DN.modo === 'g' ? resGlitchDN(m, RES_DN.semilla) : resDuroDN(m); }
/* EL SELLO FRESCO: violeta vivo, sin desgaste, en dos renglones; con el mismo cerco claro que el de la Copia (el plástico brilla debajo de la
   tinta) para que se lea sobre el gris. Dos lienzos: el de cerca, de trazo fino, y el de plano medio y general, más gordo */
function resSelloDN(grande) { const key = grande ? 'selloG' : 'selloP'; if (RES_DN[key]) return RES_DN[key]; const w = 600, h = 224, S = mk(w, h), g = S.getContext('2d'), COL = RES_DN.TINTA;
  /* arriba, COMPULSADA en tinta; abajo, una banda llena de tinta con RESERVA · 9 FEB en blanco (de lejos se lee la banda) */
  g.strokeStyle = g.fillStyle = cssc(COL); g.lineJoin = 'round'; g.lineWidth = grande ? 10 : 16; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 18); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${grande ? 104 : 118}px "Bebas Neue", sans-serif`; g.fillText('COMPULSADA', w / 2, h * .32, w - 70);
  if (!grande) { g.lineWidth = 3; g.strokeText('COMPULSADA', w / 2, h * .32, w - 70); }
  g.beginPath(); g.roundRect(26, h * .55, w - 52, h * .45 - 26, 8); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.font = `${grande ? 70 : 80}px "Bebas Neue", sans-serif`; g.fillText('RESERVA · 9 FEB', w / 2, h * .555 + (h * .45 - 26) / 2 + 3, w - 90); g.globalCompositeOperation = 'source-over';
  const pad = 12, c = mk(w + 2 * pad, h + 2 * pad), gc = c.getContext('2d'), B = mk(w, h), gb = B.getContext('2d');
  gb.drawImage(S, 0, 0); gb.globalCompositeOperation = 'source-in'; gb.fillStyle = 'rgb(250,250,255)'; gb.fillRect(0, 0, w, h);
  gc.globalAlpha = .6; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; gc.drawImage(B, pad + Math.cos(an) * 7, pad + Math.sin(an) * 7); } for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; gc.drawImage(B, pad + Math.cos(an) * 3.5, pad + Math.sin(an) * 3.5); }
  gc.globalAlpha = 1; gc.drawImage(S, pad, pad); gc.drawImage(S, pad, pad);
  /* la tinta todavía húmeda: un brillo fino por arriba de cada trazo */
  gc.globalCompositeOperation = 'source-atop'; gc.fillStyle = 'rgba(214,200,255,.22)'; for (let y = pad; y < h + pad; y += 9) gc.fillRect(0, y, c.width, 2);
  return RES_DN[key] = c; }
/* los envoltorios: SOLO mientras se pinta la Reserva (RES_DN.on, que pone el put_ de reservaDN alrededor de cada pintura) cambian lo impreso
   y el sello; para la Copia y para todo lo demás, pasan tal cual */
const resTonerBaseDN = copiaTonerSV; copiaTonerSV = function (f) { return resCuadroDN(resTonerBaseDN(f)); };
const resPeleaBaseDN = peleaTonerTN; peleaTonerTN = function (f) { return resCuadroDN(resPeleaBaseDN(f)); };
const resSelloBaseDN = copiaSelloSV; copiaSelloSV = function (grande) { return RES_DN.on ? resSelloDN(grande) : resSelloBaseDN(grande); };
/* EL BOLI DE LA RESERVA: el de la Copia (patBoliCV), en gris frío; el celo, transparente y gris */
function resBoliDN(g, w, h, ce, a = 1) { const x = -w / 2 + 1.2 * ce, y0 = -h + 1.25 * ce, y1 = -h + 8.7 * ce, an = Math.max(1.5, .86 * ce), L = y1 - y0;
  g.save(); g.globalAlpha = a; g.translate(x, y0); g.rotate(.04);
  g.fillStyle = 'rgba(14,18,30,.34)'; g.fillRect(-an / 2 + an * .3, an * .2, an, L - an * .4);
  g.fillStyle = 'rgb(232,236,242)'; g.fillRect(-an / 2, 1.9 * ce, an, L - 2.9 * ce); g.fillStyle = 'rgb(58,64,78)'; g.fillRect(-an * .16, 1.9 * ce, an * .32, L - 3.1 * ce);
  g.fillStyle = 'rgb(150,156,168)'; g.beginPath(); g.moveTo(-an / 2, L - 1 * ce); g.lineTo(an / 2, L - 1 * ce); g.lineTo(0, L); g.closePath(); g.fill();
  g.fillStyle = 'rgb(40,44,56)'; g.fillRect(-an * .58, 0, an * 1.16, 2.1 * ce); g.fillRect(an * .5, .3 * ce, an * .34, 3.1 * ce); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-an * .4, .2 * ce, an * .26, 1.6 * ce);
  g.restore();
  for (const [yy, ww, r] of [[4.1, 3.5, -.1], [6.9, 3.3, .08]]) { g.save(); g.globalAlpha = a; g.translate(x + .4 * ce, -h + yy * ce); g.rotate(r); g.fillStyle = 'rgba(206,214,226,.62)'; g.fillRect(-ww * ce / 2, -.65 * ce, ww * ce, 1.3 * ce);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-ww * ce / 2, -.65 * ce, ww * ce, .4 * ce); g.strokeStyle = 'rgba(70,80,100,.45)'; g.lineWidth = Math.max(.6, .1 * ce); g.strokeRect(-ww * ce / 2, -.65 * ce, ww * ce, 1.3 * ce); g.restore(); } }

/* =========================== LA RESERVA =========================== */
function reservaDN(put_, t, x, z, o = {}) { const { devuelve, sello, selloAlc, blanco, firma, firmaAng, encima, ...resto } = o;
  const flip = o.flip ?? true, dir = flip ? -1 : 1, A = o.a ?? 1, bl = clamp(blanco ?? 0), WC = PAT_CV.WC, HC = PAT_CV.HC;
  /* en blanco: el modo de lo impreso, la semilla de las franjas, el destello y el temblor */
  let modo = 'n', semilla = 0, flash = 0, vib = o.vibra ?? 0, dx = o.dx ?? 0, rot = o.rot ?? 0, conSello = 1;
  if (bl > 0) { if (bl < .3) { const p = Math.floor(t * 15), fl = hsh(p, 3.1); modo = fl < .25 ? 'n' : 'g'; semilla = 1 + Math.min(3, Math.floor(bl / .3 * 4)); if (fl > .7) semilla = Math.min(4, semilla + 1); conSello = hsh(p, 8.2) < .6 ? 1 : 0; vib = Math.max(vib, .9); }
    else { modo = 'b'; conSello = 0; if (bl < .38) flash = 1 - (bl - .3) / .08; vib = Math.max(vib, .9 * (1 - sm((bl - .3) / .4))); }
    dx += Math.sin(t * 61) * 1.4 * clamp(vib); }
  /* firma: se vence hacia delante sobre su esquina de abajo y garabatea con la punta del boli */
  let fi = 0; if (firma != null) { const u = clamp(firma); fi = sm(u / .25) * (1 - sm((u - .8) / .2)); const gar = u > .25 && u < .8 ? 1 : 0; rot += dir * ((firmaAng ?? .5) * fi + gar * .035 * Math.sin(t * 29)); dx += gar * dir * 2.2 * Math.sin(t * 19); }
  /* el sello que pone: un golpe de canto (copiaDueloTN) hacia delante */
  let golpe = o.golpe, selloEn = null, gs = null; if (sello != null) { selloEn = sello + RES_DN.SELLO / 2; const u = (t - sello) / RES_DN.SELLO; if (u > 0 && u < 1) { golpe = u; gs = u; } }
  /* el put_ de la Reserva: alrededor de cada pintura, lo impreso es el suyo y la cartulina, más blanca */
  const putR = (zz, fn) => put_(zz, () => { const on = RES_DN.on, mo = RES_DN.modo, se = RES_DN.semilla, pa = COPIA_SV.papel; RES_DN.on = 1; RES_DN.modo = modo; RES_DN.semilla = semilla; COPIA_SV.papel = modo === 'b' ? RES_DN.PAPEL_B : RES_DN.PAPEL;
    try { fn(); } finally { RES_DN.on = on; RES_DN.modo = mo; RES_DN.semilla = se; COPIA_SV.papel = pa; } });
  const enc = (g, w, h, ce) => { if (modo !== 'b') resBoliDN(g, w, h, ce, A); if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(-w / 2, -h, w, h); } if (encima) encima(g, w, h, ce); };
  const oo = { ...resto, who: o.who ?? 'reserva', flip, boli: false, clavel: 0, confeti: 0, sello: conSello, encima: enc, dx: dx || undefined, rot: rot || undefined, vibra: vib || undefined, golpe, modo: gs != null ? 'canto' : o.modo, alcance: gs != null ? (selloAlc ?? 34) : o.alcance };
  if (devuelve != null) { oo.scan = clamp(devuelve); if (oo.poseDe == null) oo.poseDe = oo.pose; }
  const R = (typeof copiaMT === 'function' ? copiaMT(putR, t, x, z, oo) : copiaCV(putR, t, x, z, oo)) || {};
  /* el chasquido de tinta violeta donde pega la esquina */
  if (gs != null && gs > .48 && gs < .72 && R.punta && o.capa !== 'color') { const q = (gs - .48) / .24, P = R.punta; put_((o.zs ?? z - .3) - .06, () => { if (z - CAM.z < 15) return; const c = toPx(PJ(P[0], -P[1], z - 2)), u = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
    ctx.strokeStyle = cssc(RES_DN.TINTA, .85 * (1 - q) * A); ctx.lineWidth = Math.max(1, 1.1 * u); ctx.beginPath(); for (let i = 0; i < 7; i++) { const an = i / 7 * TAU + .3, r0 = (2 + q * 5) * u, r1 = (5 + q * 11) * u; ctx.moveTo(c[0] + Math.cos(an) * r0, c[1] + Math.sin(an) * r0); ctx.lineTo(c[0] + Math.cos(an) * r1, c[1] + Math.sin(an) * r1); } ctx.stroke();
    ctx.fillStyle = cssc(RES_DN.TINTA, .7 * (1 - q) * A); for (let i = 0; i < 5; i++) { const an = hsh(i, 2.2) * TAU, r = (4 + q * 14 * hsh(i, 5.1)) * u; ctx.beginPath(); ctx.arc(c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r * .8, Math.max(1, (1.4 - q) * u), 0, TAU); ctx.fill(); } ctx.restore(); T0(); }); }
  /* la punta del boli, en el mundo: gira con la cartulina sobre su esquina de abajo de delante (con flip, la del boli) */
  const ccm = WC / (copiaCajaSV().wc), lx = -WC / 2 + 1.2 * ccm, ly = HC - 8.7 * ccm, s = rot >= 0 ? 1 : -1, px = s * WC / 2, ang = -rot, vx = lx - px, vy = ly;
  const boli = [x + dx + px + vx * Math.cos(ang) - vy * Math.sin(ang), (o.y ?? 0) + vx * Math.sin(ang) + vy * Math.cos(ang), z];
  return { ...R, boli, selloEn }; }

/* =========================== EL RETRATO Y LA VOZ =========================== */
/* el retrato: el sprite de la Copia con un gris más duro y frío, una raya de tóner cada tres filas y, abajo a la derecha, la esquina del sello */
ELENCO.reserva = { ...ELENCO.copia, nombre: 'Dirección de Reserva', rol: 'La copia de la Copia: impresa el 9 de febrero «por si acaso»; solo devuelve', pelicula: 'Dr. No Consta',
  voz: { base: RES_DN.VOZ.base, paso: 1.0, onda: 'square' },
  pal: (() => { const P = {}; for (const [k, c] of Object.entries(ELENCO.ramiro.pal)) { const l = c[0] * .3 + c[1] * .59 + c[2] * .11, v = l < 90 ? l * .38 : Math.min(250, 52 + (l - 90) * 1.45), fr = v => [v * .93, v * .97, Math.min(255, v * 1.06 + 8)];
    P[k] = fr(v); P[k + '_'] = fr(v * .64); } P.V = RES_DN.TINTA; P.v = [214, 200, 255]; return P; })(),
  frame(o = {}) { const G = ELENCO.ramiro.frame(o).map(r => Array.from(r)), h = G.length, w = G[0].length;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = G[y][x]; if (c !== '.' && c !== 'K' && y % 3 === 1) G[y][x] = c + '_'; }
    /* la banda del sello en el pecho de la gabardina: dos filas violetas (la de abajo, con letras claras), como la banda RESERVA · 9 FEB */
    let fb = -1; for (let y = h - 1; y >= 0 && fb < 0; y--) if (G[y].some(c => c !== '.')) fb = y;
    for (const [dy, alt] of [[4, 0], [3, 1]]) { const yy = fb - dy; if (!G[yy]) continue; for (let x = 5; x <= 11; x++) if (G[yy][x] && G[yy][x] !== '.' && G[yy][x] !== 'K') G[yy][x] = alt && x % 2 ? 'v' : 'V'; }
    return G; } };
/* la voz: la de la Copia (ánimo 'copia': un pitido por letra, todos a la misma altura), medio tono más grave y en pulso estrecho, de duración
   y volumen fijos (sin glide): más plana todavía. El resto de las voces, tal cual */
const resPrepBaseDN = dlgPrep;
dlgPrep = function (D) { const BL = []; for (const d of D) { const b = resPrepBaseDN([d]); if (d.who === 'reserva') for (const q of b) { q.wave = RES_DN.VOZ.wave; q.dur = RES_DN.VOZ.dur; q.vol = RES_DN.VOZ.vol; delete q.glide; } for (const q of b) BL.push(q); } return BL; };

/* =========================== LAS COPIAS GRISES =========================== */
const GRIS_DN = { lienzo: new Map(), moja: new WeakMap(), blanco: new WeakMap(), M: 2, CAE: .55, SUBE: .8, MOJA: 1, BLANCO: .35, DOBLA: .2, PLANEA: 1.7,
  FOLIO: [15, 21], PAPEL: [248, 248, 244], MANO: { prospero: 50 } };
/* un fotograma de vecino pasado a fotocopia: gris con el contraste de más, rayas de tóner, motas de papel y un borde granulado (lo comido del
   canto y las motas de tóner que se salen, en un margen de dos píxeles por los lados y por arriba: los pies siguen en la última fila). En caché */
function grisLienzoDN(id, fr) { const key = id + JSON.stringify(fr); let c = GRIS_DN.lienzo.get(key); if (c) return c; if (GRIS_DN.lienzo.size > 400) GRIS_DN.lienzo.clear();
  const src = elencoCanvas(id, fr), M = GRIS_DN.M, w0 = src.width, h0 = src.height, w = w0 + 2 * M, h = h0 + M; c = mk(w, h); const g = c.getContext('2d'); g.drawImage(src, M, M);
  const im = g.getImageData(0, 0, w, h), d = im.data, A = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3] > 10 ? 1 : 0;
  const en = (x, y) => x >= 0 && y >= 0 && x < w && y < h && A[y * w + x] === 1, sem = hsh(id.length * 7.7 + id.charCodeAt(0), 1.3) * 100;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, q = i * 4, hh = hsh(x * 13.1 + y * 7.3 + sem, 9.1);
    if (A[i]) { let l = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11; l = 128 + (l - 122) * 1.6 + (hsh(x * 31 + y * 17, 3.7 + sem) - .5) * 22; if (l < 80) l *= .48; l = clamp(l, 8, 244);
      if ((y - M) % 4 === 2) l *= .7; if ((x * 7 + y * 3) % 13 === 0) l = Math.min(250, l + 34);
      const borde = !en(x - 1, y) || !en(x + 1, y) || !en(x, y - 1) || (y < h - 1 && !en(x, y + 1));
      if (borde && hh < .17 && y < h - 2) { d[q + 3] = 0; continue; } if (borde && hh > .7) l = Math.min(l, 30);
      d[q] = d[q + 1] = d[q + 2] = l; d[q + 3] = 255; }
    else if (y < h - 1) { const n1 = en(x - 1, y) || en(x + 1, y) || en(x, y - 1) || en(x, y + 1), n2 = !n1 && (en(x - 2, y) || en(x + 2, y) || en(x, y - 2) || en(x - 1, y - 1) || en(x + 1, y + 1));
      if ((n1 && hh < .2) || (n2 && hh < .055)) { d[q] = d[q + 1] = d[q + 2] = 40 + hh * 120; d[q + 3] = 225; } } }
  g.putImageData(im, 0, 0); c.foot = (src.foot ?? w0 / 2) + M; c.src = src; GRIS_DN.lienzo.set(key, c); return c; }
/* mojándose (q = 1…8): cada columna se escurre hacia abajo lo suyo, lo que deja atrás es papel mojado (gris claro, a medias), por algunas
   columnas baja un reguero de tinta hasta los pies, y todo se lava hacia el gris del papel mojado */
function grisMojaLienzoDN(c, q) { let L = GRIS_DN.moja.get(c); if (!L) GRIS_DN.moja.set(c, L = []); if (L[q]) return L[q];
  const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, o = mk(w, h), g = o.getContext('2d'), im = g.createImageData(w, h), d = im.data, u = q / 8;
  for (let x = 0; x < w; x++) { const sh = Math.round((1.5 + hsh(x, 5.3) * 8) * u * u * 1.4 + u * 2), reg = hsh(x, 8.8) > .5; let tinta = -1;
    for (let y = 0; y < h; y++) { const p = (y * w + x) * 4, sy = y - sh, sp = (sy * w + x) * 4;
      if (sy >= 0 && s[sp + 3] > 10) { const v = lerp(s[sp], 196, u * .5); d[p] = v * .97; d[p + 1] = v; d[p + 2] = Math.min(255, v * 1.04); d[p + 3] = 255; if (tinta < 0 && s[sp] < 90) tinta = y; }
      else if (s[p + 3] > 10) { d[p] = 200; d[p + 1] = 206; d[p + 2] = 214; d[p + 3] = 255 * (.6 - u * .35); }
      else if (reg && tinta >= 0 && y > tinta && y < h) { d[p] = d[p + 1] = 70; d[p + 2] = 80; d[p + 3] = 200 * (1 - (y - tinta) / (h - tinta + 1) * .5); } } }
  g.putImageData(im, 0, 0); o.foot = c.foot; L[q] = o; return o; }
/* quedándose en blanco (q = 1…6): la imagen se aclara hacia el papel; al final solo quedan el canto y las rayas, muy pálidos */
function grisBlancoLienzoDN(c, q) { let L = GRIS_DN.blanco.get(c); if (!L) GRIS_DN.blanco.set(c, L = []); if (L[q]) return L[q];
  const w = c.width, h = c.height, o = mk(w, h), g = o.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, w, h), d = im.data, u = q / 6;
  for (let p = 0; p < d.length; p += 4) { if (!d[p + 3]) continue; const v = lerp(d[p], 247, Math.min(1, u * 1.08)); d[p] = d[p + 1] = v; d[p + 2] = Math.min(255, v + 2); }
  g.putImageData(im, 0, 0); o.foot = c.foot; L[q] = o; return o; }
/* un folio en el mundo, con su centro en (x, y, z): cabeceo ph (0 = plano en el suelo, PI/2 = de pie, de cara), alabeo th (de lado a lado) y
   giro ps (sobre la vertical). o.col, o.a, o.arruga (0…1: las esquinas fuera del plano y dos pliegues), o.moja (0…1: gris azulado y la mancha) */
function grisFolioDN(x, y, z, ph, th, ps, o = {}) { const [a, b] = GRIS_DN.FOLIO, k = o.k ?? 1, ar = clamp(o.arruga ?? 0), mo = clamp(o.moja ?? 0), A = o.a ?? 1; if (A <= .01) return;
  const cp = Math.cos(ph), sp = Math.sin(ph), ct = Math.cos(th), st = Math.sin(th), cs = Math.cos(ps), ss = Math.sin(ps);
  const pt = (sx, sz, e = 0) => { const X = sx * a * k, Z0 = sz * b * k, Y0 = e; const Y1 = Y0 * cp + Z0 * sp, Z1 = -Y0 * sp + Z0 * cp; const X2 = X * ct - Y1 * st, Y2 = X * st + Y1 * ct; return [x + X2 * cs + Z1 * ss, -(y + Y2), z - X2 * ss + Z1 * cs]; };
  const E = i => ar * (hsh(i, 3.3) - .3) * 7 * k, P = poly3([pt(-1, -1, E(1)), pt(0, -1.05, -E(2) * .5), pt(1, -1, E(3)), pt(1.04, 0, -E(4) * .4), pt(1, 1, E(5)), pt(0, 1, -E(6) * .6), pt(-1, 1, E(7)), pt(-1.03, 0, -E(8) * .4)]); if (!P) return;
  const ny = Math.abs(Math.cos(ph) * ct), luz = .8 + .2 * ny, base = o.col || GRIS_DN.PAPEL, col = mo > 0 ? mixc(base, [212, 220, 232], mo * .8) : base;
  ctx.save(); ctx.globalAlpha = A; ctx.fillStyle = cssc(col.map(v => v * luz)); ctx.fill(P); ctx.strokeStyle = `rgba(90,96,110,${.35 + .25 * ar})`; ctx.lineWidth = Math.max(1, .5 * PS(z) * U); ctx.stroke(P);
  if (ar > 0) { const L1 = poly3([pt(-.8, -.4), pt(.2, .1), pt(.9, -.2)]), L2 = poly3([pt(-.3, .9), pt(.1, -.2), pt(-.6, -.9)]); ctx.strokeStyle = `rgba(110,116,130,${.5 * ar})`; for (const L of [L1, L2]) if (L) ctx.stroke(L); }
  if (mo > 0) { ctx.clip(P); const c = toPx(PJ(...pt(-.1, .1))), r = 12 * k * PS(z) * U; ctx.fillStyle = `rgba(70,74,86,${.5 * mo})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .45, .2, 0, TAU); ctx.fill();
    ctx.fillStyle = `rgba(60,64,76,${.35 * mo})`; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(c[0] + (hsh(i, 1.7) - .5) * r * 2.4, c[1] + (hsh(i, 2.9) - .5) * r * .7, r * .3, r * .14, 0, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* el vuelo planeado de un folio: de altura y0 a 0 en dur segundos (u = 0…1); se mece de lado a lado y en los extremos casi se para.
   Devuelve { dx, y, ph, th, ps } */
function grisPlaneaDN(u, y0, vueltas = 2.5, sem = 0) { u = clamp(u); const w = u * PI * vueltas, sw = Math.sin(w), fr = 1 - u * .7;
  const cae = u + .06 * Math.sin(w * 2) * (1 - u); return { dx: 26 * sw * fr * (hsh(sem, 4) < .5 ? -1 : 1), y: Math.max(.7, y0 * (1 - clamp(cae)) + .7), ph: lerp(.5, 0, sm(u)) + .25 * Math.cos(w) * fr * (1 - u), th: .75 * Math.cos(w) * fr * (1 - u * .9), ps: sem * 2.6 + u * .8 }; }
/* el sprite gris con los pies en (fx, fy): sq (aplastado hacia el suelo), hasta (0…1: lo que asoma desde abajo) y un barrido de luz en el borde */
function grisBlitDN(c, fx, fy, cell, o = {}) { cell = Math.max(1, Math.round(cell)); const sx = o.flip ? -1 : 1, sq = o.sq ?? 1, cx = (c.foot ?? c.width / 2) + .5, rows = Math.max(1, Math.round(c.height * clamp(o.hasta ?? 1)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
  if (o.rot) { const py = Math.round(fy - c.height * cell * .45); ctx.translate(Math.round(fx), py); ctx.rotate(o.rot); ctx.translate(-Math.round(fx), -py); }
  ctx.translate(Math.round(fx - cx * cell * sx), Math.round(fy)); ctx.scale(sx, sq); ctx.drawImage(c, 0, c.height - rows, c.width, rows, 0, -rows * cell, c.width * cell, rows * cell);
  if (o.luz > 0) { const y = -(rows - (o.tope ?? 0)) * cell; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (o.a ?? 1) * o.luz; ctx.fillStyle = 'rgba(170,255,206,.4)'; ctx.fillRect(0, y - cell, c.width * cell, 3 * cell); ctx.fillStyle = 'rgba(236,255,244,.9)'; ctx.fillRect(0, y, c.width * cell, Math.max(2, cell)); }
  ctx.restore(); T0(); }
/* la caja de ARCHIVO que lleva una copia gris (de w × h cm, con el fondo de .8 w), con su base en (x, y, z): cartón, la tapa con su asa y el
   estarcido rojo. o.tiembla (0…1): alguien dentro */
function grisCajaDN(x, y, z, w, h, o = {}) { const d = w * .8, sh = (o.tiembla ?? 0) * Math.sin(T_TP * 40) * 1.2, s = PS(z) * U;
  box3({ x0: x - w / 2 + sh, x1: x + w / 2 + sh, y0: -y - h, y1: -y, z0: z - d / 2, z1: z + d / 2 }, { front: [196, 150, 96], top: [214, 172, 116], left: [160, 118, 72], right: [160, 118, 72] });
  const a = PJ(x - w / 2 + sh, -y - h + h * .16, z - d / 2 - .2), b = PJ(x + w / 2 + sh, -y - h + h * .16, z - d / 2 - .2); ctx.strokeStyle = 'rgba(120,84,46,.8)'; ctx.lineWidth = Math.max(1, .6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  const p = PJ(x + sh, -y - h * .52, z - d / 2 - .3); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.08); ctx.strokeStyle = ctx.fillStyle = 'rgb(200,40,46)'; ctx.lineWidth = Math.max(1, .7 * s); ctx.strokeRect(-w * .38 * s, -h * .16 * s, w * .76 * s, h * .32 * s);
  ctx.font = `${Math.max(4, h * .26 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ARCHIVO', 0, h * .02 * s, w * .7 * s); ctx.restore(); }
/* LA COPIA GRIS DE UN VECINO */
function grisDN(put_, t, id, f, x, z, o = {}) { const base = ELENCO[id] ? id : 'teo', E = ELENCO[base], k = o.k ?? 1, y = o.y ?? 0, flip = !!o.flip, dir = flip ? -1 : 1, A = o.a ?? 1, zs = o.zs ?? z - .3;
  const who = o.who, habla = who ? hablaTP(who, t) : false;
  let fr = { ...(base === 'ramiro' ? { spy: true, feet: true } : {}), blink: o.parpadea ? blinkAt(t, x * .013 + z * .007) : false, talk: habla, ...(base === 'ramiro' ? { quack: habla } : {}), ...(f || {}) };
  /* el estado: lo que empezó más tarde manda */
  let estado = 'de pie', u = 1, t0 = null; const ev = [['nace', o.nace], ['moja', o.moja], ['blanco', o.blanco]].filter(([, v]) => v != null && t >= v - (0)).sort((p, q) => q[1] - p[1]);
  if (o.nace != null && t < o.nace) estado = 'antes';
  else if (ev.length) { const [n, v] = ev[0]; t0 = v; const a = t - v;
    if (n === 'nace') { if (a < GRIS_DN.CAE + GRIS_DN.SUBE) { estado = 'nace'; u = a; } }
    else if (n === 'moja') { if (a < GRIS_DN.MOJA) { estado = 'moja'; u = a / GRIS_DN.MOJA; } else estado = 'folio'; fr = { ...fr, talk: false, quack: false, blink: false, legL: 0, legR: 0 }; }
    else { const T = GRIS_DN.BLANCO + GRIS_DN.DOBLA + GRIS_DN.PLANEA; if (a < T) { estado = 'blanco'; u = a; } else estado = 'folio'; fr = { ...fr, talk: false, quack: false }; } }
  const c = grisLienzoDN(base, fr), B = cajaTP(c.src), alto = (c.src.height - B.top) * E.cell * k, X = x + (o.dx ?? 0), mojado = t0 != null && t0 === o.moja;
  const ancho = (B.r - B.l + 1) * E.cell * k / 2, manoY = (GRIS_DN.MANO[base] ?? alto * .4) * (GRIS_DN.MANO[base] ? k : 1);
  const R = { x: X, y, cabeza: [X, y + alto, z], mano: [X + dir * (ancho + 4), y + manoY, z - 3], folio: null, estado };
  if (estado === 'folio') { const P = mojado ? [X, 0, z] : (() => { const g = grisPlaneaDN(1, y + alto * .55, 2.5, hsh(x, 4)); return [X + g.dx, 0, z]; })(); R.folio = P; }
  if (z - CAM.z < 15 || estado === 'antes') return R;
  const ple = clamp(o.plastifica ?? 0), lean = ple > 0 ? dir * .1 * Math.sin(PI * ple) : 0;
  put_(zs, () => { const cell = pxCell(base, z, k), [fx, fy] = pxFoot(X, y, z);
    if (estado === 'de pie') { if (o.shadow !== false) pxShadow(base, X, z, y); pxBlit(c, fx, fy, cell, { flip, a: A, rot: (o.rot ?? 0) + lean }); }
    else if (estado === 'nace') { const a = u;
      if (a < GRIS_DN.CAE) { const w = a / GRIS_DN.CAE, g = grisPlaneaDN(w, o.naceAlto ?? 150, 1.5, hsh(x, 4)); grisFolioDN(X + g.dx * .6 * (1 - w), g.y, z, g.ph, g.th, g.ps, { a: A }); }
      else { const v = (a - GRIS_DN.CAE) / GRIS_DN.SUBE, e = sm(clamp(v / .75)), sq = .05 + .95 * e + (v > .75 ? .05 * Math.sin((v - .75) / .25 * PI) : 0);
        grisFolioDN(X, .7, z, 0, 0, hsh(x, 4) * 2.6 + .8, { a: A * (1 - sm(clamp(v / .6))) });
        if (o.shadow !== false) { ctx.save(); ctx.globalAlpha = clamp(v * 1.5); pxShadow(base, X, z, y); ctx.restore(); }
        grisBlitDN(c, fx, fy, cell, { flip, a: A * clamp(v * 3), sq, tope: B.top + GRIS_DN.M, luz: 1 - sm(clamp((v - .7) / .3)) }); } }
    else if (estado === 'moja') { const q = Math.max(1, Math.min(8, Math.ceil(u * 8))), m = grisMojaLienzoDN(c, q), cw = Math.max(1, Math.round(cell)), hp = c.height * cw;
      /* el charco de tinta que crece */
      const P = poly3(Array.from({ length: 18 }, (_, i) => { const an = i / 18 * TAU, rr = 1 + .15 * Math.sin(an * 3 + x); return [X + Math.cos(an) * (10 + u * 24) * rr * k, -.6, z + Math.sin(an) * (5 + u * 10) * rr * k]; })); if (P) { ctx.fillStyle = `rgba(66,70,82,${.5 * clamp(u * 2)})`; ctx.fill(P); }
      if (u > .7) grisFolioDN(X, .8, z, 0, 0, hsh(x, 4) * 2.6, { a: A * sm((u - .7) / .3), arruga: .9, moja: 1 });
      const sq = 1 - .78 * sm(clamp((u - .15) / .85)); grisBlitDN(m, fx, fy, cell, { flip, a: A * (1 - sm(clamp((u - .8) / .2))), sq });
      /* las gotas de tinta que caen al charco */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 8; i++) { const ph = ((u * (2 + hsh(i, 7)) + hsh(i, 9)) % 1), dx = (hsh(i, 41) - .5) * c.width * .7 * cw, y0 = hp * sq * (.25 + hsh(i, 42) * .5), yy = fy - y0 * (1 - ph);
        ctx.fillStyle = `rgba(60,62,72,${.85 * clamp(u * 4) * (1 - u * .5) * A})`; ctx.fillRect(Math.round((fx + dx) / cw) * cw, Math.round(yy), cw, Math.round(cw * (1.5 + 2 * ph))); } ctx.restore(); T0(); }
    else if (estado === 'blanco') { const a = u, T1 = GRIS_DN.BLANCO, T2 = T1 + GRIS_DN.DOBLA, alto0 = y + alto * .55;
      if (a < T2) { const q = Math.max(1, Math.min(6, Math.ceil(a / T1 * 6))), m = grisBlancoLienzoDN(c, q), d = clamp((a - T1) / GRIS_DN.DOBLA), jx = a < T1 ? Math.round(Math.sin(t * 57) * .7) * cell : 0;
        if (o.shadow !== false) { ctx.save(); ctx.globalAlpha = 1 - d; pxShadow(base, X, z, y); ctx.restore(); }
        grisBlitDN(m, fx + jx, fy, cell, { flip, a: A * (1 - d), sq: 1 - .5 * d });
        if (d > 0) grisFolioDN(X, alto0, z, PI / 2 - .2 * d, 0, hsh(x, 4) * 2.6, { a: A * sm(d * 1.5) }); }
      else { const g = grisPlaneaDN((a - T2) / GRIS_DN.PLANEA, alto0, 2.5, hsh(x, 4)); grisFolioDN(X + g.dx, g.y, z, g.ph + (PI / 2 - .2 - .75) * Math.max(0, 1 - (a - T2) / .3), g.th, g.ps, { a: A }); } }
    else if (estado === 'folio') grisFolioDN(R.folio[0], mojado ? .8 : .7, z, 0, 0, hsh(x, 4) * 2.6 + (mojado ? 0 : .8), { arruga: mojado ? .9 : .1, moja: mojado ? 1 : 0, a: A });
    /* lo que lleva: la caja de ARCHIVO delante, a la altura de las manos */
    if (estado === 'de pie' && o.lleva === 'caja') { const bw = clamp(ancho * 1.25, 22, 40), bh = bw * .72; grisCajaDN(X + dir * ancho * .5, y + Math.max(2, manoY - bh * .55), z - bw * .45 - 6, bw, bh, o.cajaO || {}); }
    /* plastifica: la funda transparente baja sobre lo que tiene delante y una raya de luz la sella */
    if (estado === 'de pie' && ple > 0) { const ba = sm(clamp((ple - .2) / .4)), hy = y + lerp(manoY + 6, o.plastAlto ?? manoY * .5, ba), px = X + dir * (ancho + 4 + 12 * sm(clamp(ple / .3)) * (ple > .85 ? 1 - (ple - .85) / .15 : 1)), pz = z - 12, wq = 16 * k, hq = 12 * k;
      const Q = poly3([[px - wq, -(hy + hq), pz], [px + wq, -(hy + hq), pz], [px + wq, -(hy - hq), pz], [px - wq, -(hy - hq), pz]]);
      if (Q) { const al = clamp(ple * 6) * clamp((1 - ple) * 8 + .2) * A; ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = 'rgba(214,232,250,.32)'; ctx.fill(Q); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, .8 * PS(z) * U); ctx.stroke(Q);
        ctx.clip(Q); const zz = clamp((ple - .55) / .25), a0 = PJ(lerp(px - wq, px + wq, zz), -(hy + hq), pz), a1 = PJ(lerp(px - wq, px + wq, zz), -(hy - hq), pz);
        if (zz > 0 && zz < 1) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(220,255,236,.95)'; ctx.lineWidth = Math.max(2, 2 * PS(z) * U); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke(); }
        const g0 = PJ(px - wq * .6, -(hy + hq * .8), pz), g1 = PJ(px - wq * .1, -(hy - hq * .6), pz); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(1, 1.5 * PS(z) * U); ctx.beginPath(); ctx.moveTo(g0[0], g0[1]); ctx.lineTo(g1[0], g1[1]); ctx.stroke(); ctx.restore(); T0(); } }
    if (who && (estado === 'de pie' || estado === 'nace')) posMark(who, X, y, z, alto);
    if (o.after) o.after(); });
  return R; }

/* =========================== EL ATASCO =========================== */
const ATAS_DN = { c: null, c2: null, N: 7, HACIA: [.5, -.27] };
/* la cartulina de la Copia pintada aparte (en pantalla, con el origen en el centro del canto de abajo), y su copia lavada */
function atasCartulinaDN(t, cell, flip) { const B = copiaCajaSV(), w = B.wc * cell, h = B.hc * cell, pad = Math.ceil(2 * cell), cw = Math.ceil(w) + 2 * pad, ch = Math.ceil(h) + 2 * pad;
  for (const k of ['c', 'c2']) if (!ATAS_DN[k] || ATAS_DN[k].width < cw || ATAS_DN[k].height < ch) ATAS_DN[k] = mk(Math.max(cw, ATAS_DN[k] ? ATAS_DN[k].width : 0), Math.max(ch, ATAS_DN[k] ? ATAS_DN[k].height : 0));
  const C = ATAS_DN.c, g = C.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, C.width, C.height); g.translate(pad + w / 2, pad + h);
  const f = { spy: true, shades: true, quack: false, blink: false, step: false, kick: false };
  copiaFundaSV(g, t, copiaTonerSV(f), cell, { flip: !flip, sello: 1, brillo: false, encima: (gg, ww, hh, ce) => { if (PAT_CV.boli) patBoliCV(gg, ww, hh, ce, 1, true); } }); g.setTransform(1, 0, 0, 1, 0, 0);
  const D = ATAS_DN.c2, gd = D.getContext('2d'); gd.setTransform(1, 0, 0, 1, 0, 0); gd.globalCompositeOperation = 'source-over'; gd.clearRect(0, 0, D.width, D.height); gd.drawImage(C, 0, 0);
  gd.globalCompositeOperation = 'source-atop'; gd.fillStyle = 'rgba(232,234,238,.42)'; gd.fillRect(0, 0, cw, ch); gd.fillStyle = 'rgba(40,42,50,.22)'; for (let y = pad; y < ch - pad; y += Math.max(2, Math.round(cell * 1.6))) gd.fillRect(0, y, cw, Math.max(1, Math.round(cell * .4)));
  gd.globalCompositeOperation = 'source-over'; return { C, D, w, h, pad, cw, ch }; }
/* el letrero, en pantalla, encima de la cartulina (por el lado de delante), en rojo, y parpadea. Se pinta también con capa 'color' */
function atasLetreroDN(t, x, y, z, k, dir, kk, A) { if (z - CAM.z < 15) return; const B = copiaCajaSV(), cell = pxCell('ramiro', z, kk), w = B.wc * cell, h = B.hc * cell, [fx, fy] = pxFoot(x, y, z), px = Math.max(11, Math.round(w * .2)), on = Math.floor(t * 3) % 3 !== 2;
  const s1 = 'ATASCO DE PAPEL', s2 = 'BANDEJA 2'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${px}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const tw = ctx.measureText(s1 + ' · ' + s2).width, bw = tw + px * .9, bh = px * 1.35, cx = Math.round(fx + dir * w * .22), cy = Math.round(fy - h - px * 1.5) + Math.round(Math.sin(t * 50) * .6 * k);
  ctx.globalAlpha = A * clamp(k * 3); ctx.fillStyle = 'rgba(18,10,12,.82)'; ctx.beginPath(); ctx.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, px * .2); ctx.fill(); ctx.strokeStyle = 'rgba(255,90,80,.7)'; ctx.lineWidth = Math.max(1, px * .07); ctx.stroke();
  ctx.globalAlpha = A * clamp(k * 3) * (on ? 1 : .45); ctx.fillStyle = 'rgb(255,90,80)'; ctx.fillText(s1 + ' · ' + s2, cx, cy + px * .04); ctx.restore(); T0(); }
function atascoDN(put_, t, x, z, o = {}) { const { u: u0, t0, dur, letrero, n, arrugados, hacia, capa, ...resto } = o;
  let k = clamp(u0 ?? 1); if (t0 != null) { k *= sm(clamp((t - t0) / 1.1)); if (dur != null) k *= 1 - sm(clamp((t - (t0 + dur)) / .6)); }
  const flip = o.flip ?? true, dir = flip ? -1 : 1, A = o.a ?? 1, zs = o.zs ?? z - .3, y = o.y ?? 0, vib = k > .01 ? k * (.55 + .3 * Math.sin(t * 7.3)) : (o.vibra ?? 0), dx = (o.dx ?? 0) + Math.sin(t * 47) * .9 * k;
  /* la barra del escáner, atascada: sube y baja sin llegar nunca al final */
  const scan = k > .2 ? .85 * (.5 - .5 * Math.cos(t * 5.2)) : o.scan;
  const oo = { ...resto, flip, vibra: vib || undefined, dx: dx || undefined, ...(scan != null ? { scan } : {}) };
  if (capa === 'color') { const cl = clamp(o.clavel ?? 0); if (cl > 0 && z - CAM.z >= 15) put_(zs - .02, () => { const B = copiaCajaSV(), ce = pxCell('ramiro', z, o.k ?? 1), w = B.wc * ce, h = B.hc * ce, [fx, fy] = pxFoot(x + dx, y, z), g = ctx;
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(Math.round(fx), Math.round(fy)); if (vib > 0) g.transform(1, 0, .1 * vib * Math.sin(t * 44), 1, 0, 0); patClavelCV(g, w, h, ce, cl, A);
      if (PAT_CV.boli) { const xb = -w / 2 + 1.2 * ce; patCeloCV(g, xb + .9 * ce, -h + 4.1 * ce, 4.4 * ce, 1.3 * ce, -.1); patCeloCV(g, xb + .7 * ce, -h + 6.9 * ce, 4.2 * ce, 1.3 * ce, .08); } g.restore(); T0(); });
    if (letrero !== false && k > .05) put_(zs - .07, () => atasLetreroDN(t, x + dx, y, z, k, dir, o.k ?? 1, A)); return { copias: 0 }; }
  const N = Math.round((n ?? ATAS_DN.N) * clamp(k * 1.25)), H_ = hacia || ATAS_DN.HACIA;
  /* el pasillo de espejos: detrás de ella, de la más lejana a la más cercana */
  if (N > 0 && z - CAM.z >= 15) put_(zs + .05, () => { const cell = pxCell('ramiro', z, o.k ?? 1), S = atasCartulinaDN(t, cell, flip), [fx0, fy0] = pxFoot(x + dx, y, z), P = [];
    let px = 0, py = 0, s = 1; for (let i = 1; i <= N; i++) { px += -dir * H_[0] * S.w * s * k; py += H_[1] * S.h * s * k; s *= .8; P.push([px, py, s, i]); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
    for (let j = P.length - 1; j >= 0; j--) { const [qx, qy, sc, i] = P[j], tr = Math.sin(t * (23 + i * 3.1) + i * 1.7) * .035 * k, rt = (i % 2 ? 1 : -1) * (.06 + .035 * i) * k + tr, jx = Math.sin(t * 41 + i) * 1.2 * k;
      ctx.save(); ctx.globalAlpha = A * clamp(k * 1.4) * (.92 - i * .085); ctx.translate(Math.round(fx0 + qx + jx), Math.round(fy0 + qy)); ctx.rotate(rt); ctx.scale(sc, sc);
      /* el fondo del espejo: una lámina oscura un poco mayor, para que cada copia se lea dentro de otro espejo */
      { const m = 2.2 * cell / sc; ctx.fillStyle = `rgba(26,30,42,${.42 - i * .03})`; ctx.beginPath(); ctx.roundRect(-S.w / 2 - m, -S.h - m, S.w + 2 * m, S.h + 2 * m, 3 * cell / sc); ctx.fill(); }
      ctx.drawImage(i === 1 ? S.C : S.D, 0, 0, S.cw, S.ch, -S.pad - S.w / 2, -S.pad - S.h, S.cw, S.ch);
      /* el marco del espejo: un filo oscuro, para que cada copia se lea como otra lámina */
      ctx.strokeStyle = `rgba(20,24,34,${.35 - i * .03})`; ctx.lineWidth = Math.max(1, cell * .5 / sc); ctx.strokeRect(-S.w / 2 - cell / sc, -S.h - cell / sc, S.w + 2 * cell / sc, S.h + 2 * cell / sc); ctx.restore(); }
    ctx.restore(); T0(); });
  const R = (typeof copiaMT === 'function' ? copiaMT(put_, t, x, z, oo) : copiaCV(put_, t, x, z, oo)) || {};
  /* los folios arrugados a sus pies (los que va escupiendo el atasco) */
  if (arrugados !== false && z - CAM.z >= 15) { const na = t0 != null ? Math.min(6, Math.floor(Math.max(0, t - t0) * 2.2)) : Math.round(5 * k);
    for (let i = 0; i < na; i++) { const ax = x - dir * (18 + hsh(i, 2.1) * 46), az = z + (hsh(i, 3.7) - .5) * 30 - 8; put_(az - .3, () => grisFolioDN(ax, 1.2, az, 0, 0, hsh(i, 5.5) * 3, { arruga: 1, k: .55 + hsh(i, 6.6) * .25, a: A })); } }
  /* el letrero */
  if (letrero !== false && k > .05 && z - CAM.z >= 15) put_(zs - .07, () => atasLetreroDN(t, x + dx, y, z, k, dir, o.k ?? 1, A));
  return { ...R, copias: N }; }

/* lo que se pinta una vez: los dos sellos de la Reserva */
LOAD_MO.push(['Compulsando a la Reserva…', () => { resSelloDN(true); resSelloDN(false); }]);
