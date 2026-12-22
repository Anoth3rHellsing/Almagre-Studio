/* =====================================================================
   SKI · CAPÍTULO 6 «PAGA DOBLE» · director D6 · 55_enredo.js (prefijo enr, sufijo SK)
   · sceneEnredoSK(t)   SKENR 287,7–381,1  el enredo: el montaplatos sube y baja, la revista abajo y la merienda arriba, la ráfaga, la cabra con
                        el gorro, el parte que se come Brusca, los dos errores (gorro en el té, tapete en la revista), el clavo, el cojín, «la misma llave»
   · sceneRodapieSK(t)  SKROD 381,1–406,3  el rodapié: Brusca sigue el rastro de botones por el pasillo hasta el agujero; Grímr; entran
   · enrTiemposSK()     los instantes finos para la música ({ SKENR: {…}, SKBUL… no: SKENR y SKROD })
   · ENR_K_SK           los sitios de continuidad (dónde acaba el enredo y dónde empieza y acaba el rodapié)
   Todo es de NOCHE (la lámpara se apagó en SKCOR.clic): dia 0 y el velo de D.fin() tiñe a todos (no se pasa o.noche a los juguetes).
   Cada escena tiene el ESTADO del mundo en t (quién está en cada sitio y qué hace: enr*EstSK) y la LISTA DE PLANOS ([t0, 'plano', empuje]):
   el plano solo elige el sitio y la cámara. En el enredo el chiste es el ritmo: el mismo encuadre repetido cada vez más corto (la ráfaga son
   los viajes 6–22 de viajesSK(): el 55 % de cada viaje, la cesta cruzando el plano fijo «pasa»; el 45 %, un fogonazo de la revista o de la merienda).
   ===================================================================== */
const enrTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const enrEnSK = (t, a, b) => t >= a && t < b;
function enrPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara de un encuadre de E3 ([x, z, ps, yc, sy, cz, cy (, tx)]) con el empuje lento del plano */
function enrCamSK(e, P) { const c = casCamSK(e), k = lerp(1, P.k, sm(P.u)); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
function enrHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
const enrTopSK = () => CAS_ESC_SK.N * CAS_ESC_SK.H;
/* =====================================================================
   EL MONTAPLATOS: los viajes 2…28 (los de este capítulo después del primero), la altura de la cesta y lo que hace cada uno dentro
   ===================================================================== */
let ENR_V_SK = null;
function enrViajesSK() { return ENR_V_SK || (ENR_V_SK = viajesSK().filter(v => v.n >= 2)); }
function enrViajeSK(t) { let q = null; for (const v of enrViajesSK()) { if (t >= v.t) q = v; else break; } return q; }
const enrRafagaSK = v => v && v.n >= 6 && v.n <= 22;
/* la fracción del viaje (en la ráfaga la cesta hace el viaje en el 55 % del tiempo: el resto es el fogonazo de destino) */
function enrFracSK(t, v) { const f = clamp((t - v.t) / v.dur); return enrRafagaSK(v) ? clamp(f / ENR_FR_SK) : f; }
function enrMueveSK(t) { const v = enrViajeSK(t); return !!v && t < v.t + v.dur * (enrRafagaSK(v) ? ENR_FR_SK : 1); }
/* 0 abajo · 1 arriba (al empezar la escena está arriba: el viaje 1 subió en SKCOR) */
/* los viajes que se ven en el plano fijo «pasa» (4 a 22): la cesta cruza el encuadre de punta a punta (de .2 a .78 de la altura) y al acabar está ya
   en su sitio; así cada cruce se ve entero por corto que sea */
function enrCestaSK(t) { const v = enrViajeSK(t); if (!v) return 1; const f = enrFracSK(t, v), s = sm(f); return v.dir > 0 ? s : 1 - s; }
/* el fin de la ráfaga (el último viaje, el 22) */
function enrFinRafagaSK() { const v = enrViajesSK().find(q => q.n === 22); return v.t + v.dur; }
/* SKI en la cesta: se cambia en el viaje (cambia: gorro → tapete al subir; de:'tapete' al bajar), con los errores de 23 a 28 */
function enrSkiCestaSK(t) { const v = enrViajeSK(t), q = { anim: 'reposo' };
  if (!v || t >= v.t + v.dur) return q; const f = enrFracSK(t, v), n = v.n;
  if (n <= 22) { q.anim = 'cambia'; q.u = f; if (v.dir < 0) q.de = 'tapete'; }
  else if (n === 23) { q.anim = 'cambia'; q.u = lerp(.55, 1, f); }                       /* no llevaba nada (el gorro lo tiene Brusca): se pone el tapete */
  else if (n === 24 || n === 28) { q.anim = 'cambia'; q.de = 'tapete'; q.u = lerp(0, .45, f); }   /* se lo quita y no se pone nada */
  else if (n === 26) { q.anim = 'cambia'; q.u = f; }                                     /* el error: se pone el tapete para bajar a la revista */
  return q; }                                                                           /* 25 y 27: no se cambia */
/* Serrín: tira mientras la cesta se mueve, cobra en los dos «Un botón.», cansado después de la ráfaga */
function enrSerrinSK(t) { const S = SKENR;
  if (enrMueveSK(t)) return { anim: 'tira' };
  for (const a of [S.unboton, S.unboton2]) if (enrEnSK(t, a, a + 1.6)) return { anim: 'cobra', t0: a };
  if (enrEnSK(t, enrFinRafagaSK(), S.cabra)) return { anim: 'cansado' };
  return { anim: 'espera' }; }
/* cuánto serrín pierde ya (crece con cada viaje) */
function enrSerrinCantSK(t) { let n = 0; for (const v of enrViajesSK()) if (t >= v.t) n++; return clamp(.15 + .85 * n / 27); }
const enrBruscaCestaSK = t => t < SKENR.cabra || t >= SKENR.recoge + 1.2;
const enrPliegoCestaSK = t => t < SKENR.silla || t >= SKENR.baja5;
/* =====================================================================
   LOS SITIOS: cada uno pone la cámara, pinta su decorado y a quien esté allí en t
   ===================================================================== */
const ENR_PLI_CESTA_SK = { x: -2585, dz: -205, alto: 110 };    /* Pliego, sentado en el borde de delante de la cesta (dentro lo tapa el mimbre) */
function enrEscaleraSK(t, cam) { const u = enrCestaSK(t), v = enrViajeSK(t), top = enrTopSK();
  camSet(cam);
  casEscaleraSK(put, t, { grado: .34, dia: 0, u, dir: v ? v.dir : 1, serrin: false, items: (put_, tt, D) => { const C = D.cesta, B = C.alto, c = mixc([122, 142, 236], [255, 180, 198], u);
    enrTinteSK(put_, 5359.5, cssc(c), .85); if (-CAM.y > top - 900) enrTinteSK(put_, CAS_ESC_SK.ZW + 4, 'rgb(255,180,198)', .8); enrHaloSK(put_, C.ski[0], B + 78, C.ski[1] + 5, u > .5);
    jugSerrinSK(put_, t, C.serrin[0], C.serrin[1], { ...D.opcSK(C.serrin[0], C.serrin[1]), dir: C.serrinDir, serrin: enrSerrinCantSK(t), ...enrSerrinSK(t) });
    skiSK(put_, t, C.ski[0], C.ski[1], { ...skiEstadoSK(t), ...D.opcSK(C.ski[0], C.ski[1]), dir: 1, bolsa: botonesSK(t), ...enrSkiCestaSK(t) });
    if (enrBruscaCestaSK(t)) monstruoSK(put_, t, 'brusca', C.brusca[0], C.brusca[1], { ...D.opcSK(C.brusca[0], C.brusca[1]), dir: 1, anim: 'masticar' });
    if (enrPliegoCestaSK(t)) { const P = ENR_PLI_CESTA_SK, x = P.x, z = C.z + P.dz;
      monstruoSK(put_, t, 'pliego', x, z, { ...D.opcSK(C.x, C.z), y: B + P.alto, sombraA: 0, dir: 1, anim: enrHablaSK('pliego', t) ? 'hablar' : 'reposo' }); }
    if (-CAM.y > top - 900) jugTentetiesoSK(put_, t, D.tentetieso[0], D.tentetieso[1], { ...D.opcSK(D.tentetieso[0], D.tentetieso[1]) });
  } });
  POS.grimr = POS.ski; }

/* EL CAMPAMENTO: la fila de la revista (doce sitios; el 6, el de SKI), el Coronel, y SKI o Brusca en el sitio 6 */
const ENR_COR_SK = { x: 3740, z: 1960, clavo: [3290, 1965] };
function enrCoronelSK(t) { const S = SKENR, X = ENR_COR_SK.x, Z = ENR_COR_SK.z;
  /* llega pasando revista (sin patinar: jugCaminoSK) y se para delante del sitio 6 en ta; luego repasa al de la fila de arriba abajo */
  const llega = ta => t < ta ? { x: X + jugCaminoSK('pasaRevista', t, ta), z: Z, o: { anim: 'pasaRevista', dir: -1 } } : t < ta + 1.4 ? { x: X, z: Z, o: { anim: 'repasa', t0: ta, dir: -1 } } : { x: X, z: Z, o: { anim: 'firme', dir: -1 } };
  if (t < S.unboton2) return llega(S.revista1 + 1.0);
  if (t < S.sube2) return llega(S.revista2 + .35);
  if (t < S.gastados) { const v = enrViajeSK(t); const f = v && v.dir < 0 && enrRafagaSK(v) ? clamp(((t - v.t) / v.dur - ENR_FR_SK) / (1 - ENR_FR_SK)) : 1; return { x: X, z: Z, o: { anim: 'repasa', u: f, dir: -1 } }; }
  if (t < S.silla) { const q = llega(S.revistacabra + .9);
    if (t >= S.revistacabra + 2.3) { q.o = { anim: enrHablaSK('coronel', t) ? 'habla' : 'firme', dir: -1 };
      if (enrEnSK(t, S.parte - .45, S.parte + .5)) q.o = { anim: 'senala', ang: 1.45, t0: S.parte - .45, dir: -1 };
      if (t >= S.cuadra) q.o = { anim: 'cuadra', t0: S.cuadra, dir: -1 }; }
    q.parte = enrEnSK(t, S.parte - .3, S.parte + .28); return q; }
  if (t < S.clavo) { const q = { x: X, z: Z, o: { anim: enrHablaSK('coronel', t) ? 'habla' : 'firme', dir: -1 } };
    if (enrEnSK(t, S.yeso, S.yeso + 1.1)) q.o = { anim: 'senala', ang: 1.1, t0: S.yeso, dir: -1 }; return q; }
  const [cx, cz] = ENR_COR_SK.clavo;
  return { x: cx, z: cz, o: t < S.ellas ? { anim: 'senala', ang: 2.55, t0: S.clavo + .1, dir: -1 } : { anim: enrHablaSK('coronel', t) ? 'habla' : 'firme', dir: -1 } }; }
function enrBruscaCampSK(t) { const S = SKENR, x6 = 3645, z6 = 2080;
  if (!enrEnSK(t, S.cabra, S.sube4)) return null;
  if (t < S.recoge) return { x: x6, z: z6, o: enrEnSK(t, S.parte, S.parte + 1.45) ? { anim: 'comeParte', t0: S.parte, gorro: 1, expr: 'mala', dir: 1 } : { anim: 'gorro', gorro: 1, expr: 'mala', dir: 1 } };
  const s = t - S.recoge - .7; return s < 0 ? { x: x6, z: z6, o: { anim: 'reposo', dir: 1 } } : { x: x6 - s * 300, z: z6 - 10, o: { anim: 'andar', dir: -1 } }; }
function enrSkiCampSK(t) { const S = SKENR, x6 = 3645, z6 = 2080, xa = 3555;
  if (t < S.cabra) return { x: x6, z: z6, o: { anim: 'firme', dir: 1 } };                                  /* la revista: firme en su sitio, con el gorro */
  if (t < S.sube3) { const s = t - S.cabra - .9; return s < 0 ? { x: xa, z: z6 - 5, o: { anim: 'senala', t0: S.cabra, dir: 1 } } : { x: xa - s * 450, z: z6 - 5, o: { anim: 'correr', dir: -1 } }; }
  if (t < S.recoge) return null;
  if (t < S.sube4) { const s = t - S.recoge - .7; return s < 0 ? { x: xa, z: z6 - 5, o: { anim: 'cambia', de: 'tapete', u: lerp(.55, 1, enrTSK(t, S.recoge, S.recoge + .6)), dir: 1 } } : { x: xa - s * 450, z: z6 - 5, o: { anim: 'correr', dir: -1 } }; }
  if (t < S.clavo) { const ta = S.error2 + .9; return t < ta ? { x: x6 - (ta - t) * 450, z: z6, o: { anim: 'correr', dir: 1 } } : { x: x6, z: z6, o: { anim: t < S.ingenioso ? 'firme' : 'reposo', dir: 1 } }; }
  return { x: 3420, z: 1965, o: { anim: 'miraArriba', dir: -1 } }; }
/* LA LUZ DE CADA SITIO, para saber dónde estamos sin leer nada: ABAJO, azul de noche con la puerta del cuartel encendida; ARRIBA, rosa de velas con la
   puerta azul de luna. Se tiñe solo el fondo: la gente conserva su color. */
function enrTinteSK(put_, z, col, k = 1) { put_(z, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = k; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }); }
function enrPuertaCuartelSK(put_) { put_(3199, () => { const z = 2299, c = PJ(3600, -190, z), s = PS(z), b = PJ(3600, -6, z)[1], r = 80 * s; if (z - CAM.z < 30) return; ctx.save(); const g = ctx.createLinearGradient(0, c[1] - r, 0, b); g.addColorStop(0, '#f45a24'); g.addColorStop(.6, '#ff8440'); g.addColorStop(1, '#ffb87c'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c[0], c[1], r, PI, TAU); ctx.lineTo(c[0] + r, b); ctx.lineTo(c[0] - r, b); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(150,72,20,.5)'; for (const dx of [-46, 0, 46]) ctx.fillRect(c[0] + (dx - 3) * s, c[1] - 74 * s, 6 * s, 90 * s);
    for (const vx of [2920, 4250]) { const a = PJ(vx - 49, -439, z), q = PJ(vx + 49, -341, z); ctx.fillStyle = '#ff8440'; ctx.fillRect(a[0], a[1], q[0] - a[0], q[1] - a[1]); ctx.fillStyle = '#7a4318'; ctx.fillRect((a[0] + q[0]) / 2 - 3 * s, a[1], 6 * s, q[1] - a[1]); }
    ctx.restore(); casBrilloSK(3600, -150, z - 1, 420, [255, 176, 84], .5); }); }
function enrCampBaseSK(t, gente) { casCampamentoSK(put, t, { grado: .4, dia: 0, items: (put_, tt, D) => { enrTinteSK(put_, 3199.5, 'rgb(104,128,240)', .95); enrPuertaCuartelSK(put_); gente(put_, D); } }); }
function enrSalonBaseSK(t, gente) { casSalonSK(put, t, { grado: .3, dia: 0, velas: 1, tazaSki: false, items: (put_, tt, D) => { if (typeof corTechoSK === 'function') corTechoSK(put_); enrTinteSK(put_, 1519, 'rgb(255,176,196)', .75);
    put_(1510.5, () => { const Q = CAS_SAL_SK, z = Q.ZW - 1, a = PJ(Q.PUERTA.x0, -Q.PUERTA.alto, z), b = PJ(Q.PUERTA.x1, 0, z); if (z - CAM.z < 20) return; const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, '#5a78d8'); g.addColorStop(1, '#b4ccff'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); });
    gente(put_, D); } }); }
function enrHaloSK(put_, x, y, z, arriba) { relHaloSK(put_, x, y, z, arriba ? 1 : .9); }
function enrCampSK(t, cam) { camSet(cam);
  enrCampBaseSK(t, (put_, D) => { const F = D.fila, L = D.opcSK(3600, 2080);
    jugTropaSK(put_, t, F[0][0], F[0][1], F.length, { ...L, dx: F[1][0] - F[0][0], anim: 'firme', dir: 1, pos: false, cada: i => i === 6 ? null : {} });
    const co = enrCoronelSK(t), Rc = jugCoronelSK(put_, t, co.x, co.z, { ...D.opcSK(co.x, co.z), ...co.o });
    if (co.parte && Rc.mano) jugUtilSK(put_, 'parte', Rc.mano[0], Rc.mano[2] - 2, { ...D.opcSK(co.x, co.z), y: Rc.mano[1] - 30, dir: -1, sombra: false });
    const br = enrBruscaCampSK(t); if (br) monstruoSK(put_, t, 'brusca', br.x, br.z, { ...D.opcSK(br.x, br.z), ...br.o });
    const sk = t >= SKENR.cabra || !enrEnSK(t, SKENR.gastados, SKENR.cabra) ? enrSkiCampSK(t) : null;
    if (sk) { enrHaloSK(put_, sk.x, 78, sk.z + 5); skiSK(put_, t, sk.x, sk.z, { ...skiEstadoSK(t), ...D.opcSK(sk.x, sk.z), borde: { col: [255, 222, 160], a: .5, lado: 'arriba' }, bolsa: botonesSK(t), ...sk.o }); }
  });
  POS.grimr = POS.ski; }

/* EL SALÓN DE TÉ: la Corte (doce), la Marquesa en la cabecera, SKI (sentado o de pie) y Pliego en su silla desde SKENR.silla */
function enrMunecaSK(t, i) { const S = SKENR, q = {}; let mira = 0;
  const v = enrViajeSK(t), flash = enrRafagaSK(v) && v.dir > 0;
  if (enrEnSK(t, S.merienda1, S.baja2) || enrEnSK(t, S.merienda2, S.rafaga) || flash) mira = -1;   /* lo miran (él está a la izquierda) */
  if (enrEnSK(t, S.error1, S.baja4)) mira = t < S.error1 + .75 ? 0 : -1;                                /* los doce pares de ojos: clic */
  if (enrEnSK(t, S.cojin, S.roido)) mira = 1;                                                           /* hacia la vitrina */
  if (mira) q.mira = mira;
  if (i === 3 && t >= S.desmayo) { q.anim = 'desmayo'; q.t0 = S.desmayo; }
  if ((i === 7 || i === 8) && enrEnSK(t, S.terrones, S.terrones + 2.4)) { q.anim = 'echaTerron'; q.t0 = S.terrones + (i - 7) * .4; }
  return q; }
function enrSkiSalSK(t) { const S = SKENR, sit = { x: -830, z: 650, dir: -1, sentado: true };
  if (t < S.baja2) return { ...sit, o: t < S.merienda1 + 1.28 ? { anim: "taza" } : { anim: "bebe", t0: S.merienda1 + 1.28 } };
  if (t < S.rafaga) return { ...sit, o: { anim: 'bebe', t0: S.merienda2 + .3 } };
  if (t < S.gastados) return { ...sit, o: { anim: 'taza' } };
  if (t < S.baja3) { const s = t - S.silla - 1.0, x = s < 0 ? 200 : 200 - s * 450; if (x < -1700) return null; return { x, z: 600, dir: s < 0 ? 1 : -1, o: { anim: s < 0 ? 'reposo' : 'correr' } }; }
  if (t < S.error2) { const u = enrTSK(t, S.error1, S.error1 + .9); return { x: lerp(-1530, -1430, u), z: lerp(1450, 1250, u), dir: 1, o: { anim: u < 1 ? 'andar' : 'reposo' } }; }
  if (t < S.ninguno) return t < S.cojin + 1.0 ? { x: -1430, z: 1250, dir: 1, o: { anim: 'reposo' } } : { x: 1250, z: 1220, dir: 1, o: { anim: 'girado' } };
  return { x: 200, z: 600, dir: 1, o: { anim: 'reposo' } }; }
function enrPliegoSalSK(t, D) { const S = SKENR; if (!enrEnSK(t, S.silla, S.baja5)) return null; const [px, pz] = D.pliego, h = enrTSK(t, S.silla + .3, S.silla + .7);
  const o = { anim: h < 1 ? 'saltitos' : 'silla', y: D.asiento * sm(h), dir: -1 };
  if (h >= 1 && enrHablaSK('pliego', t)) o.anim = 'hablar';
  if (t >= S.precioso) { o.anim = 'encantado'; o.t0 = S.precioso; }
  return { x: lerp(px - 110, px, h), z: pz, o }; }
function enrSalonSK(t, cam) { camSet(cam); const S = SKENR;
  enrSalonBaseSK(t, (put_, D) => { const L = D.opcSK(0, 1130);
    jugCorteSK(put_, t, D.sillas, { ...L, vista: 'frente', anim: 'sentada', asiento: D.asiento, cada: i => enrMunecaSK(t, i) });
    const [mx, mz, md] = D.marquesa; jugMarquesaSK(put_, t, mx, mz, { ...D.opcSK(mx, mz), dir: md, ...(enrEnSK(t, S.cojin, S.ellos) ? { anim: 'senala', ang: 1.5, t0: S.cojin + .1 } : { anim: 'sentada' }) });
    const sk = enrSkiSalSK(t); if (sk) enrHaloSK(put_, sk.x, (sk.sentado ? D.asiento : 0) + 78, sk.z + 5, 1); if (sk) skiSK(put_, t, sk.x, sk.z, { ...skiEstadoSK(t), ...D.opcSK(sk.x, sk.z), bolsa: botonesSK(t), dir: sk.dir, ...(sk.sentado ? { y: D.asiento } : {}), ...sk.o });
    const pl = enrPliegoSalSK(t, D); if (pl) monstruoSK(put_, t, 'pliego', pl.x, pl.z, { ...D.opcSK(pl.x, pl.z), ...pl.o });
  });
  POS.grimr = POS.ski; }

/* LOS INSERTOS: el clavo vacío y el cojín roído (los mismos dientes), sobre un fondo de noche; al final, los dos juntos */
function enrInsertoSK(t, que) { const S = SKENR, luz = (x, col) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * x, H * .5, 0, W * x, H * .5, H * .62); g.addColorStop(0, `rgba(${col},.55)`); g.addColorStop(1, `rgba(${col},0)`); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
  /* cada inserto, sobre su sitio de verdad: el clavo en el cuartel azul; el cojín en la vitrina rosa */
  const mitad = (x, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(W * x, 0, W / 2, H); ctx.clip(); ctx.translate(W * (x - .25), 0); f(); ctx.restore(); T0(); };
  if (que === 'dos') { const F = secFondosSK(), pinta = (img, dx, col) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(dx, 0, W / 2, H); ctx.clip(); ctx.drawImage(img, dx - W * .6, -H * .55, W * 1.9, H * 1.9); ctx.fillStyle = col; ctx.fillRect(dx, 0, W / 2, H); ctx.restore(); T0(); };
    pinta(F.baja, 0, 'rgba(20,28,92,.62)'); pinta(F.sube, W / 2, 'rgba(92,24,58,.6)'); luz(.25, '90,120,255'); luz(.75, '255,130,150'); const u = sm(clamp((t - (S.ninguno - .9)) / .35)), d = lerp(.16, 0, u);
    jugInsertoPintaSK('clavo', { x: .25 - d, y: .5, esc: 3 }); jugInsertoPintaSK('cojin', { x: .75 + d, y: .5, esc: 3 }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#f6d9a0'; ctx.fillRect(W / 2 - H * .006, 0, H * .012, H); ctx.restore(); T0(); }
  else { const F = secFondosSK(), a = que === 'clavo'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(a ? F.baja : F.sube, -W * .7, -H * .7, W * 2.4, H * 2.4); ctx.fillStyle = a ? 'rgba(20,28,92,.6)' : 'rgba(92,24,58,.56)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); luz(.5, a ? '90,120,255' : '255,130,150'); const t0 = a ? S.roido : S.roido2, u = clamp((t - t0) / 2); jugInsertoPintaSK(que, { x: .5, y: .5, esc: lerp(4.2, 4.9, sm(u)) }); }
  POS.ski = POS.grimr = H * .3; }

/* =====================================================================
   ESCENA 4 · EL ENREDO (SKENR)
   ===================================================================== */
/* mis encuadres de la escalera: los de E3 son para el decorado (la cesta mide 680: con ellos no se ve a nadie dentro) */
const ENR_ENC_SK = { pie: [-2300, 5080, 2.35, -120, 40, 4000, -330], cesta: [-2290, 5080, 2.8, -92, 40, 3700, -440], cambio: [-2440, 5070, 4.7, -92, 40, 3900, -440], cambioD: [-2440, 5070, 4.7, -92, -20, 3900, -440], zarpa: [-2165, 5150, 4.2, -96, 0, 4400, -240] };
const enrSubeCestaSK = (e, t) => casSubeSK(e, enrTopSK() * enrCestaSK(t));
const ENR_CAM_SK = {
  casa: ['casa', (t, P) => 1], casaZ: ['casa', (t, P) => lerp(.7, 1, sm(clamp((t - P.a - .25) / .9)))],
  arriba: ['esc', t => enrSubeCestaSK(ENR_ENC_SK.pie, t)],
  sigue: ['esc', t => enrSubeCestaSK(ENR_ENC_SK.cesta, t)],
  cambio: ['esc', t => enrSubeCestaSK(ENR_ENC_SK.cambio, t)],
  cambioD: ['esc', t => enrSubeCestaSK(ENR_ENC_SK.cambioD, t)],
  zarpa: ['esc', t => enrSubeCestaSK(ENR_ENC_SK.zarpa, t)],
  revista: ['camp', () => [3630, 2060, 1.75, -100, 70, 800, -118]],
  coronel: ['camp', () => [3696, 2020, 3.0, -112, 10, 1150, -118]],
  parte: ['camp', () => [3705, 2010, 3.9, -104, 10, 1350, -114]],
  cabra: ['camp', () => [3615, 2070, 2.7, -92, 40, 1000, -108]],
  cabraC: ['camp', () => [3655, 2080, 4.6, -78, 0, 1400, -92]],
  skiC: ['camp', () => [3660, 2080, 5.0, -112, -20, 1450, -110]],
  corC: ['camp', () => [3728, 1960, 4.6, -140, -20, 1350, -134]],
  clavoDos: ['camp', () => [3330, 1990, 2.3, -150, 60, 1000, -170]],
  clavo: ['camp', () => [3180, 2299, 3.2, -290, 0, 1500, -290]],
  corClavo: ['camp', () => [3330, 1965, 3.5, -124, -10, 1250, -122]],
  dos: ['sal', () => [-985, 780, 2.6, -108, 20, -100, -108]],
  skiSal: ['sal', () => [-845, 650, 4.6, -122, -10, 0, -118]],
  pliego: ['sal', () => [318, 650, 3.4, -84, 20, -100, -92]],
  terrones: ['sal', () => [320, 900, 2.9, -80, 20, 0, -92]],
  puerta: ['sal', () => [-1360, 1250, 2.1, -112, 60, 0, -114]],
  ojos: ['sal', (t, P) => [lerp(-560, 60, sm(P.u)), 1130, 2.5, -112, 0, 0, -112]],
  desmayo: ['sal', () => [-400, 1130, 4.0, -104, 0, 300, -105]],
  marquesa: ['sal', () => [-1070, 880, 5.0, -122, -20, 200, -118]],
  skiPie: ['sal', () => [-1440, 1250, 4.6, -122, -20, 400, -114]],
  vitrina: ['sal', () => [1300, 1300, 2.7, -140, 20, 400, -140]],
  dosPli: ['sal', () => [262, 625, 3.0, -84, 20, -200, -92]],
  skiSalC: ['sal', () => [205, 600, 4.8, -110, -20, -100, -110]],
  insClavo: ['ins', 'clavo'], insCojin: ['ins', 'cojin'], insDos: ['ins', 'dos'] };
let ENR_K_PLANOS_SK = null;
function enrPlanosSK() { if (ENR_K_PLANOS_SK) return ENR_K_PLANOS_SK; const S = SKENR, K = []; K.push(
  [S.A, 'arriba', 1.03], [S.baja, 'cambioD', 1.02], [S.unboton, 'zarpa', 1.03], [S.baja1, 'casaZ', 1], [S.revista1, 'revista', 1.04], [S.revista1 + 1.3, 'coronel', 1.05],
  [S.unboton2, 'zarpa', 1.03], [S.sube1, 'cambio', 1], [S.merienda1, 'dos', 1.04], [S.merienda1 + 1.4, 'skiSal', 1.03], [S.baja2, 'cambio', 1], [S.revista2, 'coronel', 1.03], [S.sube2, 'cambio', 1], [S.merienda2, 'skiSal', 1.03],
  [S.rafaga, 'casa', 1], [S.gastados, 'arriba', 1.02], [S.inversion, 'cambioD', 1.03], [S.cabra, 'cabra', 1.03], [S.sube3, 'cambio', 1], [S.revistacabra, 'cabra', 1.03], [S.malacara - .1, 'cabraC', 1.05],
    [S.parte - .5, 'parte', 1.04], [S.cuadra, 'coronel', 1.03], [S.silla, 'dosPli', 1.03], [S.terrones, 'terrones', 1.03], [S.baja3, 'cambio', 1], [S.recoge, 'cabra', 1.03], [S.sube4, 'casa', 1],
    [S.error1, 'puerta', 1.03], [S.error1 + .75, 'ojos', 1], [S.desmayo, 'desmayo', 1.03], [S.cabeza - .1, 'marquesa', 1.03], [S.servilleta - .4, 'skiPie', 1.04], [S.baja4, 'casa', 1],
    [S.error2, 'cabra', 1.02], [S.yeso - .1, 'corC', 1.02], [S.camuflaje - .1, 'skiC', 1.03], [S.deque - .1, 'corC', 1.03], [S.demesa - .1, 'skiC', 1.03], [S.ingenioso - .1, 'corC', 1.05],
    [S.clavo, 'clavoDos', 1.03], [S.clavo + 1.0, 'clavo', 1.06], [S.ellas, 'corClavo', 1.03], [S.sube5, 'casa', 1], [S.cojin, 'marquesa', 1.03], [S.cojin + .9, 'vitrina', 1.04],
    [S.ellos, 'marquesa', 1.03], [S.roido, 'insClavo', 1], [S.roido2, 'insCojin', 1], [S.ninguno - .9, 'insDos', 1], [S.ninguno, 'dosPli', 1.02], [S.imposibles, 'pliego', 1.03],
    [S.misma, 'skiSalC', 1.03], [S.precioso, 'pliego', 1.06], [S.baja5, 'sigue', 1]);
  return (ENR_K_PLANOS_SK = K); }
function sceneEnredoSK(t) { const S = SKENR, P = enrPlanoSK(t, enrPlanosSK()), [lugar, c] = ENR_CAM_SK[P.n];
  if (lugar === 'casa') secCasaSK(t, c(t, P));
  else if (lugar === 'ins') enrInsertoSK(t, c);
  else { const cam = enrCamSK(c(t, P), P); if (lugar === 'esc') enrEscaleraSK(t, cam); else if (lugar === 'camp') enrCampSK(t, cam); else enrSalonSK(t, cam); }
  fadeTo('#000', 1 - enrTSK(t, S.A, S.A + .3)); fadeTo('#000', enrTSK(t, S.END - .3, S.END)); }

/* =====================================================================
   ESCENA 5 · EL RODAPIÉ (SKROD): el pasillo de la casa grande, el rastro de botones y el agujero
   ===================================================================== */
/* el instante de «La pared, sí.» dentro de la línea de Grímr (para el corte al contrapicado) */
let ENR_PARED_SK = null;
function enrParedSK() { if (ENR_PARED_SK) return ENR_PARED_SK; const R = SKROD; for (const d of DLG) if (d.who === 'grimr' && Math.abs(d.t - R.pared) < .2) { const i = d.txt.indexOf('La pared');
    if (d.rev && i >= 0) return (ENR_PARED_SK = d.t + d.rev[i]); return d.t + 3.4; } return R.pared + 3.4; }
const ENR_ROD_SK = { ini: { ski: [120, 1200], brusca: [-260, 1320], pliego: [420, 1150] }, antes: { ski: [-160, 23000], brusca: [200, 23150], pliego: [380, 22900] }, boca: 22480 };
/* dónde está cada uno: Brusca va delante con el hocico pegado al suelo; SKI y Pliego detrás */
function enrRodEstSK(t, D) { const R = SKROD, I = ENR_ROD_SK.ini, A = ENR_ROD_SK.antes, st = {}, dl = { brusca: 0, ski: .012, pliego: .02 };
  for (const id of ['brusca', 'ski', 'pliego']) { let x, z, anda = true;
    if (t < R.pasillo) { const u = enrTSK(t, R.A, R.pasillo) * .035 - dl[id] * .4, c = D.camino(Math.max(0, u)); x = lerp(I[id][0], c[0], enrTSK(t, R.A, R.pasillo) * .6); z = lerp(I[id][1], c[1], enrTSK(t, R.A, R.pasillo) * .6); }
    else if (t < R.agujero) { const c = D.camino(lerp(.035, .16, enrTSK(t, R.pasillo, R.agujero)) - dl[id]); x = c[0]; z = c[1]; }
    else if (t < R.entran) { const u = enrTSK(t, R.agujero - .6 + dl[id] * 25, R.agujero + 1.6 + dl[id] * 25); x = lerp(A[id][0] * .4, A[id][0], u); z = lerp(ENR_ROD_SK.boca, A[id][1], u); anda = u < 1; }
    else { const u = enrTSK(t, R.entran + dl[id] * 25, R.END - .2); x = lerp(A[id][0], A[id][0] * .25, u); z = lerp(A[id][1], D.agujero.z - 15, u); anda = u > 0 && u < 1; }
    st[id] = { x, z, anda, a: t >= R.entran ? 1 - enrTSK(z, D.agujero.z - 400, D.agujero.z - 30) : 1 }; }   /* en el plano de la boca aún no han llegado */
  return st; }
function enrPasilloSK(t, cam) { const R = SKROD; camSet(cam);
  casPasilloSK(put, t, { grado: .38, dia: 0, items: (put_, tt, D) => { enrTinteSK(put_, D.fondo + 9, 'rgb(132,150,255)', .7); put_(D.fondo + 8.5, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(26,34,84)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); });
    /* el agujero: dentro no hay noche, hay un resplandor viejo de latón (lo que se guarda ahí) */
    put_(D.fondo + 8, () => { const z = D.fondo - 2, c = PJ(0, -260, z), s = PS(z), w = 548 * s; if (z - CAM.z < 40) return; ctx.save(); ctx.beginPath(); ctx.arc(c[0], PJ(0, -700, z)[1], w, PI, TAU); ctx.lineTo(c[0] + w, PJ(0, -62, z)[1]); ctx.lineTo(c[0] - w, PJ(0, -62, z)[1]); ctx.closePath(); const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 900 * s), k = .86 + .14 * Math.sin(t * 1.3); g.addColorStop(0, cssc([236 * k, 158 * k, 62 * k])); g.addColorStop(.5, cssc([132 * k, 68 * k, 34 * k])); g.addColorStop(1, 'rgb(26,14,30)'); ctx.fillStyle = g; ctx.fill(); ctx.restore(); });
    const st = enrRodEstSK(t, D), pared = enrParedSK();
    const b = st.brusca, s = st.ski, p = st.pliego, olf = Math.floor(t * 6) % 4;
    monstruoSK(put_, t, 'brusca', b.x, b.z, { ...D.opcSK(b.x, b.z), dir: t < R.agujero ? 1 : -1, anim: b.anda ? (t < R.agujero ? 'olfatea' : 'andar') : 'reposo', olfato: t < R.dentro ? olf : undefined, a: b.a });
    const so = { anim: s.anda ? 'andar' : 'reposo', dir: 1 };
    if (!s.anda && t < R.entran) { so.dir = -1; if (enrEnSK(t, R.dentro, R.dijiste)) so.anim = 'escucha'; if (enrEnSK(t, R.dijiste, R.dijisteE + .3)) so.expr = 'alarma'; if (enrEnSK(t, pared, R.trampa)) { so.anim = 'miraArriba'; so.dir = 1; } }
    if (s.a > .3) relHaloSK(put_, s.x, 78, s.z + 5, 0);
    skiSK(put_, t, s.x, s.z, { ...skiEstadoSK(t), ...D.opcSK(s.x, s.z), borde: { col: t < R.agujero ? [176, 204, 255] : [255, 206, 130], a: .55, lado: 'arriba' }, bolsa: botonesSK(t), a: s.a, ...so });
    monstruoSK(put_, t, 'pliego', p.x, p.z, { ...D.opcSK(p.x, p.z), dir: p.anda ? 1 : -1, anim: p.anda ? 'saltitos' : (t < R.dentro ? 'huele' : 'reposo'), a: p.a });
  } });
  POS.grimr = POS.ski; }
/* a ras de tabla: la casa vista desde un ratón */
const ENR_ROD_CAM_SK = {
  rastro: () => [-60, 1330, 2.6, -62, 90, 800, -58], hocico: t => [-60, 1650, 2.0, -70, 120, 900, -60], largo: t => { const u = enrTSK(t, SKROD.pasillo, SKROD.agujero), z = lerp(1500, 4000, u); return [lerp(140, 330, u), z, 1.7, -84, 200, z - 1000, -84]; },
  boca: () => [0, 24000, .42, -560, 40, 21400, -140], agujero: () => [40, 23000, .95, -90, 236, 21900, -120],
  tres: () => [90, 23050, 2.2, -92, 110, 22350, -112], skiP: () => [-160, 23000, 4.6, -108, -10, 22500, -112], pared: () => [40, 23000, .55, -90, 300, 21500, -90] };
function enrRodPlanosSK() { const R = SKROD, tp = enrParedSK();
  return [[R.A, 'rastro', 1.04], [R.pasillo, 'largo', 1.04], [R.agujero, 'agujero', 1.04], [R.dentro - .1, 'tres', 1.03], [R.dijiste - .1, 'skiP', 1.03], [R.pared - .1, 'agujero', 1.02],
    [tp, 'pared', 1.05], [R.trampa - .1, 'skiP', 1.03], [R.aprendiendo - .1, 'tres', 1.03], [R.entran, 'agujero', .9]]; }
function sceneRodapieSK(t) { const R = SKROD, P = enrPlanoSK(t, enrRodPlanosSK());
  enrPasilloSK(t, enrCamSK(ENR_ROD_CAM_SK[P.n](t), P));
  fadeTo('#000', 1 - enrTSK(t, R.A, R.A + .3)); fadeTo('#000', enrTSK(t, R.END - .3, R.END)); }

/* =====================================================================
   LOS TIEMPOS (para la música: 65_musica.js) Y LA CONTINUIDAD
   ===================================================================== */
function enrTiemposSK() { const S = SKENR, R = SKROD, V = enrViajesSK(), r = x => +x.toFixed(3);
  return { SKENR: { viajes: V.map(v => [v.n, r(v.t), r(v.t + v.dur * (enrRafagaSK(v) ? ENR_FR_SK : 1)), v.dir]), rafaga: [S.rafaga, r(enrFinRafagaSK())],
      fogonazos: V.filter(enrRafagaSK).map(v => [r(v.t + ENR_FR_SK * v.dur), v.dir < 0 ? 'revista' : 'merienda']), cortes: enrPlanosSK().map(q => r(q[0])),
      revistas: [r(S.revista1 + 1.0), r(S.revista2 + .35), r(S.revistacabra + .9)], gorroBrusca: S.cabra, parte: r(S.parte + .28), cuadra: S.cuadra, silla: r(S.silla + .5),
      terrones: [S.terrones, r(S.terrones + .4)], ojos: r(S.error1 + .75), desmayo: S.desmayo, recoge: S.recoge, clavo: r(S.clavo + .1), cojin: r(S.cojin + .1), roidos: [S.roido, S.roido2, r(S.ninguno - .9)] },
    SKROD: { olfateo: [R.A, R.agujero], llegan: r(R.agujero + 2.7), pared: r(enrParedSK()), entran: [R.entran, r(R.END - .2)], cortes: enrRodPlanosSK().map(q => r(q[0])) } }; }
/* los sitios: al acabar el enredo están en la cesta, abajo, en la escalera (SKI sin nada puesto, 12 botones); el rodapié empieza en el pasillo
   (D.suelo de casPasilloSK) y acaba con los tres metidos en el agujero, ya a oscuras (D7 sigue dentro de la pared) */
const ENR_K_SK = {
  enredoFin: { lugar: 'escalera', cesta: 0, ski: [-2470, 5070, 1], brusca: [-2320, 5170, 1], pliego: [-2585, 4895, 1, 'sentado en el borde de delante: y = alto de la cesta + 110'], serrin: [-2100, 5180, -1], atuendo: null, botones: 12 },
  rodapieIni: { lugar: 'pasillo', ski: [120, 1200], brusca: [-260, 1320], pliego: [420, 1150] },
  rodapieFin: { lugar: 'pasillo', agujero: [0, 24000], ski: [-40, 23985], brusca: [50, 23985], pliego: [95, 23985], nota: 'dentro del agujero, fundido a negro' } };
