/* =====================================================================
   SKI · CAPÍTULO 6 «PAGA DOBLE» · 54_seccion.js (prefijo sec, sufijo SK): LA CASA EN CORTE
   El plano maestro del enredo: la casa de muñecas abierta por la mitad. Arriba, la Corte (rosa, con velas); abajo, el Regimiento (azul, con la puerta
   del cuartel encendida); a la izquierda, el hueco del montaplatos con la cesta. SKI se ve SIEMPRE: baja con el gorro, corre a su sitio, posa, vuelve
   corriendo, sube con el tapete… Es el mismo cuadro fijo y lo que cambia es la velocidad.
   · secCasaSK(t, k)    pinta el plano. k: el zum (1: las dos salas llenan el cuadro; .72: la casa entera, con su tejado)
   · secEstSK(t)        dónde está SKI: { donde: 'cesta' | 'arriba' | 'abajo', p (0…1 de la visita), v }
   Las dos salas van horneadas (SEC_FONDO_SK, en la carga) con su gente quieta; vivos: SKI, la Marquesa, el Coronel y los de la cesta.
   ===================================================================== */
const ENR_FR_SK = .5;                                       /* la fracción de cada viaje de la ráfaga que dura el trayecto (el resto, la visita) */
const SEC_SK = { X0: -640, HUECO: [-628, -338], SALA: [-322, 640], SUBE: [-306, -14], BAJA: [16, 334],
  camU: [-1120, 900, 1.24, -10, 150, -500, -160], camD: [3580, 2080, 1.34, -10, 126, 1000, -180] };
const secCxSK = r => [(r[0] + r[1]) / 2, (r[1] - r[0])];
let SEC_FONDO_SK = null;
/* hornea las dos salas al tamaño del lienzo (con sus luces y su postFx, sin SKI) */
function secFondosSK() { if (SEC_FONDO_SK && SEC_FONDO_SK.w === cv.width && SEC_FONDO_SK.h === cv.height) return SEC_FONDO_SK;
  const pos = POS, t = SKENR.rafaga, sx = SHX, sy = SHY, R = { w: cv.width, h: cv.height }; POS = {}; SHX = SHY = 0;
  const cam = [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty], lista = DLIST; DLIST = [];
  const hornea = f => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); try { f(); } finally { ctx.restore(); T0(); } const c = document.createElement('canvas'); c.width = R.w; c.height = R.h; c.getContext('2d').drawImage(cv, 0, 0); return c; };
  R.sube = hornea(() => { camSet(casCamSK(SEC_SK.camU)); enrSalonBaseSK(t, (put_, D) => { jugCorteSK(put_, t, D.sillas, { ...D.opcSK(0, 1130), vista: 'frente', anim: 'sentada', asiento: D.asiento, cada: () => ({ mira: -1 }) }); }); });
  R.baja = hornea(() => { camSet(casCamSK(SEC_SK.camD)); enrCampBaseSK(t, (put_, D) => { const F = D.fila; jugTropaSK(put_, t, F[0][0], F[0][1], F.length, { ...D.opcSK(3600, 2080), dx: F[1][0] - F[0][0], anim: 'firme', dir: 1, pos: false, cada: i => i === 6 ? null : {} }); }); });
  DLIST = lista; POS = pos; SHX = sx; SHY = sy; [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty] = cam; return (SEC_FONDO_SK = R); }
LOAD_SK.push(['La casa de muñecas…', secFondosSK]);
function secEstSK(t) { const v = enrViajeSK(t); if (!v) return { donde: 'cesta', p: 0, v: null }; const fr = enrRafagaSK(v) ? ENR_FR_SK : 1, f = (t - v.t) / v.dur; if (f < fr) return { donde: 'cesta', p: f / fr, v };
  return { donde: v.dir > 0 ? 'arriba' : 'abajo', p: enrRafagaSK(v) ? (f - fr) / (1 - fr) : clamp((t - v.t - v.dur) / 1.4) * .5, v }; }
/* un texto en píxeles del lienzo, centrado en (x, y) de pantalla */
function secTxtSK(s, x, y, p, col) { const q = toPx([x, y]), k = Math.max(1, Math.round(p * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); pxText(ctx, s, Math.round(q[0] - (s.length * 6 - 1) * k / 2), Math.round(q[1] - 5 * k), k, col); ctx.restore(); T0(); }
function secCajaSK(x0, y0, x1, y1, col) { ctx.fillStyle = col; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
/* el mimbre de la cesta (baldosa de 16 × 12) */
let SEC_MIMBRE_SK = null;
function secMimbreSK() { if (SEC_MIMBRE_SK) return SEC_MIMBRE_SK; const c = mk(16, 12), g = c.getContext('2d'); for (let y = 0; y < 12; y++) for (let x = 0; x < 16; x++) { const f = (y / 3) | 0, on = (((x >> 2) + f) & 1), b = y % 3; g.fillStyle = on ? ['#e0b468', '#c89848', '#8a5f28'][b] : ['#a87834', '#8a5f28', '#5f3f1a'][b]; g.fillRect(x, y, 1, 1); } return (SEC_MIMBRE_SK = c); }
function secCasaSK(t, zum = 1) { T_TP = t; const k = zum * SW / 1280, Q = SEC_SK, F = secFondosSK(), E = secEstSK(t), X = x => x * k, Y = y => y * k, viajes = enrViajeSK(t), n = viajes ? viajes.n : 1, prisa = clamp((n - 6) / 16);
  lightsBegin(); T0();
  /* la noche y el tejado */
  { const g = ctx.createLinearGradient(0, -SW * .28, 0, SW * .28); g.addColorStop(0, '#1b2766'); g.addColorStop(1, '#3a4c9e'); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 8, -SW, SW + 16, SW * 2); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(226,234,255,${.35 + .5 * hsh(i, 5)})`; const q = hsh(i, 9) > .8 ? 3 : 2; ctx.fillRect((hsh(i, 1) - .5) * SW, (hsh(i, 2) - .5) * SW * .56, q, q); } }
  if (zum < .999) { ctx.fillStyle = '#4a2a24'; ctx.beginPath(); ctx.moveTo(X(-690), Y(-318)); ctx.lineTo(X(-420), Y(-520)); ctx.lineTo(X(420), Y(-520)); ctx.lineTo(X(700), Y(-318)); ctx.closePath(); ctx.fill();
    for (let f = 0; f < 6; f++) { const y0 = -520 + f * 34, a = f / 6; for (let i = 0; i < 30; i++) { const x = lerp(-420, -680, a) + i * 48 + (f & 1) * 24; if (x > lerp(420, 690, a) - 40) break; secCajaSK(X(x), Y(y0), X(x + 44), Y(y0 + 30), (i + f) % 3 ? '#a8413c' : '#8e322f'); } } }
  secCajaSK(X(-664), Y(-322), X(690), Y(360), '#6d4428');
  /* las salas */
  const sala = (img, r, camE, gente) => { const [cx, w] = secCxSK(Q.SALA), [cy, h] = secCxSK(r), f = w / SW * k; const a = toPx([X(Q.SALA[0]), Y(r[0])]), b = toPx([X(Q.SALA[1]), Y(r[1])]);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); T0();
    const alto = SW * cv.height / cv.width * f; ctx.imageSmoothingEnabled = true; ctx.drawImage(img, X(cx) - w * k / 2, Y(cy) - alto / 2, w * k, alto);
    const c = casCamSK(camE); camSet({ ...c, zoom: c.zoom * f, tx: X(cx) + (c.tx || 0) * f, ty: Y(cy) + (c.ty || 0) * f }); const L = []; gente((z, fn) => L.push([z, fn])); L.sort((p, q) => q[0] - p[0]); for (const [, fn] of L) { ctx.save(); fn(); ctx.restore(); T0(); }
    ctx.restore(); };
  const skiEn = (put_, x0, x1, z, q, pose) => { const p = E.p, corre = 26, ent = clamp(p / .24), sal = clamp((p - .76) / .24), dentro = p >= .24 && p < .76, x = dentro ? x1 : p < .24 ? lerp(x0, x1, sm(ent)) : lerp(x1, x0, sal * sal), o = { ...skiEstadoSK(t), bolsa: botonesSK(t), luz: 1, borde: { col: [255, 226, 170], a: .5, lado: 'arriba' }, ...(dentro ? pose : { anim: 'correr', dir: (p < .24) === (x1 > x0) ? 1 : -1 }) };
    if (!dentro) for (let i = 2; i > 0; i--) skiSK(put_, t - i * .03, x - Math.sign(x1 - x0) * (p < .24 ? 1 : -1) * i * corre * (1.2 + prisa * 2), z + i, { ...o, a: .34 / i, sombra: false, pos: false });
    (relGloOrigSK || tabGloSK) && put_(z + 6, () => (relGloOrigSK || tabGloSK)(x, -70, z + 6, 96, q, .4, 1.05)); skiSK(put_, t, x, z, o); };
  const lio = n >= 17;                                                       /* a esta velocidad ya no sabe dónde está: abajo bebe té, arriba saluda */
  sala(F.sube, Q.SUBE, Q.camU, put_ => { jugMarquesaSK(put_, t, -1150, 900, { luz: 1, dir: 1, anim: 'sentada', borde: { col: [255, 200, 140], a: .3, lado: 'arriba' } });
    if (E.donde === 'arriba') skiEn(put_, -1700, -830, 640, [255, 214, 150], lio ? { anim: 'firme', dir: -1 } : { anim: 'taza', dir: -1, y: 41.6 }); });
  sala(F.baja, Q.BAJA, Q.camD, put_ => { const co = enrCoronelSK(t); jugCoronelSK(put_, t, 3752, 1960, { luz: 1, dir: -1, anim: E.donde === 'abajo' && E.p > .2 && E.p < .8 ? 'repasa' : 'firme', u: E.donde === 'abajo' ? clamp((E.p - .2) / .6) : undefined, borde: { col: [170, 196, 255], a: .35, lado: 'arriba' } });
    if (E.donde === 'abajo') skiEn(put_, 3000, 3636, 1990, [255, 206, 130], lio ? { anim: 'bebe', u: .5, dir: 1 } : { anim: 'firme', dir: 1 }); });
  /* el hueco del montaplatos */
  { const [h0, h1] = Q.HUECO; secCajaSK(X(h0), Y(-322), X(h1), Y(340), '#2a2140'); for (let i = 0; i < 9; i++) secCajaSK(X(h0 + 4 + i * 32), Y(-322), X(h0 + 6 + i * 32), Y(340), '#352a52'); for (let y = -300; y < 330; y += 46) secCajaSK(X(h0 + 118 + ((y / 46) & 1) * 40), Y(y), X(h0 + 126 + ((y / 46) & 1) * 40), Y(y + 6), '#4a3b68');
    const u = enrCestaSK(t), us = u, cy = lerp(318, -30, us), cx = (h0 + h1) / 2, ps = .8, aire = enrMueveSK(t) ? Math.sin(t * 19) * 3 : 0;
    ctx.fillStyle = '#c9a45c'; ctx.fillRect(X(cx - 2), Y(-330), 4 * k, Y(cy - 150) - Y(-330)); ctx.strokeStyle = '#c9a45c'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(X(cx - 128 + aire), Y(cy - 60)); ctx.lineTo(X(cx), Y(cy - 152)); ctx.lineTo(X(cx + 128 + aire), Y(cy - 60)); ctx.stroke();
    secCajaSK(X(cx - 132 + aire), Y(cy - 66), X(cx + 132 + aire), Y(cy), '#5f3f1a');
    { const c = casCamSK([0, 1000, ps * k, 0, 0, 0, 0]); camSet({ ...c, y: 0, tx: X(cx + aire), ty: Y(cy - 6) }); const L = [], put_ = (z, fn) => L.push([z, fn]), base = { luz: 1, borde: { col: [180, 200, 255], a: .4, lado: 'arriba' }, sombraA: 0, sombra: false };
      jugSerrinSK(put_, t, 118, 1010, { ...base, dir: -1, serrin: enrSerrinCantSK(t), ...enrSerrinSK(t) });
      if (enrBruscaCestaSK(t)) monstruoSK(put_, t, 'brusca', 22, 1020, { ...base, dir: 1, anim: 'masticar' });
      if (E.donde === 'cesta') { put_(1006, () => (relGloOrigSK || tabGloSK)(-62, -74, 1006, 90, [170, 194, 255], .42, 1.05)); skiSK(put_, t, -62, 1000, { ...skiEstadoSK(t), ...base, dir: 1, bolsa: botonesSK(t), ...enrSkiCestaSK(t) }); }
      if (enrPliegoCestaSK(t)) monstruoSK(put_, t, 'pliego', -132, 990, { ...base, y: 66, dir: 1, anim: 'reposo' });
      L.sort((p, q) => q[0] - p[0]); for (const [, fn] of L) { ctx.save(); fn(); ctx.restore(); T0(); } }
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(X(cx - 136 + aire), Y(cy - 46)); const m = 3 * k; ctx.scale(m, m); ctx.fillStyle = ctx.createPattern(secMimbreSK(), 'repeat'); ctx.fillRect(0, 0, 272 / 3, 17); ctx.restore(); secCajaSK(X(cx - 142 + aire), Y(cy - 52), X(cx + 142 + aire), Y(cy - 42), '#e6bd72'); secCajaSK(X(cx - 142 + aire), Y(cy - 43), X(cx + 142 + aire), Y(cy - 40), '#7a5220');
    /* el botón que paga: de SKI a la zarpa, en cada salida */
    if (viajes) { const a = (t - viajes.t) / Math.max(.12, Math.min(.4, viajes.dur * .5)); if (a >= 0 && a < 1) { const bx = lerp(cx - 40, cx + 78, a), by = cy - 90 - Math.sin(a * PI) * 44, r = 9 * k; ctx.fillStyle = '#5a1f18'; ctx.beginPath(); ctx.arc(X(bx), Y(by), r + 2, 0, TAU); ctx.fill(); ctx.fillStyle = '#f0b63c'; ctx.beginPath(); ctx.arc(X(bx), Y(by), r, 0, TAU); ctx.fill(); ctx.fillStyle = '#6a4210'; for (const [dx, dy] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) ctx.fillRect(X(bx) + dx * k - 1, Y(by) + dy * k - 1, 2, 2); } } }
  /* la obra: los forjados, los tabiques y el tejado de dentro (madera cortada) */
  const viga = (x0, y0, x1, y1) => { secCajaSK(X(x0), Y(y0), X(x1), Y(y1), '#8a5a34'); if (x1 - x0 > y1 - y0) { secCajaSK(X(x0), Y(y0), X(x1), Y(y0) + 4 * k, '#d9a066'); secCajaSK(X(x0), Y(y1) - 5 * k, X(x1), Y(y1), '#4d2f1c'); } else { secCajaSK(X(x0), Y(y0), X(x0) + 4 * k, Y(y1), '#d9a066'); secCajaSK(X(x1) - 4 * k, Y(y0), X(x1), Y(y1), '#4d2f1c'); } };
  viga(-664, -340, 690, -306); viga(-322, -16, 690, 16); viga(-338, -306, -322, -200); viga(-338, 16, -322, 120); viga(-664, -306, -628, 340); viga(-664, 336, 690, 372); if (zum < .999) viga(640, -306, 690, 336);
  /* los rótulos y la cuenta */
  const placa = (x, y, s, col, borde) => { const w = s.length * 18 + 22; secCajaSK(X(x - w / 2 - 3), Y(y - 18), X(x + w / 2 + 3), Y(y + 18), borde); secCajaSK(X(x - w / 2), Y(y - 15), X(x + w / 2), Y(y + 15), col); secTxtSK(s, X(x), Y(y), 3 * k, '#fff4dc'); };
  placa(520, -266, 'LA CORTE', '#b4507e', '#f6d9a0'); placa(494, 54, 'REGIMIENTO', '#a8282c', '#f6d9a0');
  { const b = botonesSK(t), v = viajes ? t - viajes.t : 9, s = 1 + .3 * Math.exp(-v * 9) * (v >= 0 ? 1 : 0), x = -483, y = -270, w = 74; secCajaSK(X(x - w), Y(y - 24), X(x + w), Y(y + 24), '#f6d9a0'); secCajaSK(X(x - w + 4), Y(y - 20), X(x + w - 4), Y(y + 20), '#2c2440'); ctx.fillStyle = '#f0b63c'; ctx.beginPath(); ctx.arc(X(x - 42), Y(y), 13 * k * s, 0, TAU); ctx.fill(); ctx.fillStyle = '#6a4210'; for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) ctx.fillRect(X(x - 42) + dx * k - 1.5, Y(y) + dy * k - 1.5, 3, 3); secTxtSK(String(b), X(x + 20), Y(y), 5 * k * s, b < 20 ? '#ff8a6a' : '#fff4dc'); }
  casCierreSK({}, { dia: 1, noche: 0, col: [255, 230, 190] }, { vig: .55 })();
  POS.ski = POS.grimr = POS.pliego = H * .8; }
