/* =====================================================================
   ALTA VOZ · PILOTO (acto II, 18:00) · agente E3
   scenePilotoAV (AVPIL, 792,0–854,9 s): la cocina de Brasa y Bruma A OSCURAS. La única luz es la llamita azul de Piloto en la ventanita de
   latón del horno; Teo, Rosa y Ramiro, de pie a los lados, con esa luz en la cara. Es la escena más íntima de la película: planos cortos,
   silencios, caras que se miran. Los cortes caen en los compases de «Fósforo» (SON_AV.AVPIL.fosforo: compás 0 = a0, cada `compas` s).
     ancho (negro → la cocina a oscuras: la ventanita, tres siluetas, la puerta entornada con su frío; rótulo 18:00)
     → c0 piloto0: Piloto solo, adormilado; abre los ojos → c1 teo1: «Piloto. Te necesitamos para quemar algo.» (en «quemar» se encoge)
     → c2–c3 piloto1: «...Yo no quemo.» (mira al suelo) «Yo enciendo.» (se alza) → c4 rosa1: «Ya lo sé.»
     → c5 piloto2: «Me hicieron para quemar una vez.» y, en `mira`, los ojos se le van a Ramiro → c6 dos: Piloto y Ramiro: «Para él.»
     → c7 ramiro1: «Hoy no es para mí. Es conmigo.» → c8 piloto3: «...¿Y si no paro?» (tiembla)
     → c9 caras: «Si no paro de quemar... no me apago.»: la llama se vuelve naranja y crece, las caras se encienden en rojo y, en «no me
       apago», dos fogonazos del Incendio (el árbol de la plaza hecho gigante: el recuerdo)
     → c10 teoBaja: silencio; la llama, encogida y con los ojos cerrados; Teo se acerca al cristal → c11 cristal: «Una llama no se gasta por
       encender otra.» (la cara de Teo pegada al cristal, toda la luz en ella) → c12 piloto4: «...¿Me traéis de vuelta?»
     → c13 rosa2: «Te traigo yo. Tu horno es este.» (sonríe) → c14 salto: Teo acerca el farol de latón, la ventanita se abre y Piloto salta
       al farol (en SON_AV.salta: la luz de la cocina viaja con él, del horno al suelo)
     → caja 1 tetera: Teo se aparta y mira el farol; la Tetera sale de lo oscuro → (tercer tiempo) tapa: inserto del farol: la tapa de cristal
       de horno baja y encaja (¡CLIC! en SON_AV.tapa) → caja 2 teteraCU: «Ni la lluvia de Rejilla, cielo.»
     → frio teoMira: Teo se vuelve hacia la puerta → puerta: por encima del hombro de Rosa, LA COPIA en la puerta, a contraluz (detrás, el
       comedor cerrado al anochecer: las sillas patas arriba contra los ventanales); Teo, fuera de cuadro: «Calor, Lagos. El plástico no lo
       aguanta.» → ramiro2: «Ella no sube.» → copia: silencio; «...Yo voy.» (su primera frase propia: da un tac hacia dentro)
     → nadie: nadie dice nada (Rosa mira a Ramiro; Teo, al farol) → farolFin: la escena se apaga sobre la luz del farol.
   LA LUZ (sin ctx.filter): el decorado y los personajes se pintan a su color; luego, un mapa de luz a media resolución (ambiente casi negro
   + la llamita + el frío de la puerta + el farol) se multiplica encima; después, cada personaje recibe en sus píxeles la luz de la llama por
   el lado que la mira (pilLuzPjAV) y la llama se lleva su halo. Cuando se vuelven hacia la puerta, el frío del comedor les da en la cara.
   La Copia, a contraluz, es papel con luz detrás: la cartulina brilla fría y el tóner se queda negro. Todo es función de t.
   Para revisar el encuadre sin la luz: window.__pilCrudo = true.
   LO QUE USO DE OTROS (con guarda y respaldo): pilotoFarolAV (K, 10_kit.js) · SON_AV.AVPIL (C: fosforo, salta, caja, tapa, frio,
     silencio) · de películas anteriores: la cocina de «Entre el Vapor y el Bit» (KI, KIX, cocinaPaint), carMesaCV (la mesa de Rosa), copiaMT
     (la Copia plastificada), incendioOC (el Incendio, para el recuerdo), farolCV (a través del kit), elencoCanvas/pxDraw (teo, rosa, ramiro,
     tetera), hablaTP, ramTP.
   LO QUE PUBLICO: IMG_AV.AVPIL (los instantes de la imagen) · PIL_AV (los sitios de la cocina a oscuras).
   Ayudas: empiezan por «pil» y acaban en AV.
   ===================================================================== */

/* ---------- LOS SITIOS (cm; la cámara mira hacia +z; y es la altura) ----------
   VENT: el centro de la ventanita de Piloto (la cuarta puerta del fogón, x 210…360; el frente del fogón está en z 700) · TEO, ROSA, RAM:
   donde están de pie (pegados al fogón, a los lados de la ventanita, para que la luz les dé en la cara) · FAROL0 → FAROL: el farol de latón,
   en el suelo, antes y después de que Teo lo acerque · TET0 → TET: la Tetera, que entra desde la izquierda · COPIA: en la puerta del comedor
   (KI.DOOR: x 560…670 en la pared del fondo, z 900) · MESA: la mesa baja de Rosa (a la izquierda del fogón: a la derecha taparía la puerta) · CAB: la altura
   de los ojos de cada uno (para su bocadillo y para la luz) */
const PIL_AV = { VENT: [260, 40, 699.5], TEO: [182, 688], TEOC: [222, 690], TEOF: [262, 690], ROSA: [382, 690], RAM: [316, 670], FAROL0: [150, 655], FAROL: [222, 662],
  TET0: [-70, 638], TET: [150, 638], COPIA: [612, 884], PUERTA: 1.3, MESA: { x0: -190, x1: -60, z0: 660, z1: 712, alto: 34 },
  CAB: { teo: 33, rosa: 27, ramiro: 31, tetera: 40, copia: 42, octavo: 40 },
  /* la luz de cine: cuánto le llega a cada uno (Rosa está más lejos de la ventanita y necesita su parte) */
  LUZ: { teo: 1.1, rosa: 3.2, ramiro: 1.7, tetera: 1.3 },
  AMB: [5, 6, 11], AZUL: [150, 182, 255], NARANJA: [255, 120, 40], FRIO: [120, 142, 190], LLAVE: [196, 212, 255], LLAVEN: [255, 178, 120] };

/* ---------- LOS TIEMPOS ---------- */
/* un instante de la tabla de la música (SON_AV.AVPIL[k]) o el de reserva. SON_AV se declara después: solo se lee al dibujar */
function pilSonAV(k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVPIL : null; } catch (e) { Z = null; } return Z && Z[k] != null ? Z[k] : def; }
/* el instante en que empieza una palabra de la línea que empieza en la marca k (con los tiempos de letra de bocPrep: d.rev) */
function pilPalabraAV(k, w) { const t0 = AVPIL[k]; if (typeof DLG === 'undefined') return t0; const d = DLG.find(q => Math.abs(q.t - t0) < .03); if (!d) return t0; const i = d.txt.indexOf(w); if (i < 0) return t0;
  return d.rev && d.rev[i] != null ? t0 + d.rev[i] : t0 + i / 16; }
let PIL_T_AV = null;
function pilTiemposAV() { if (PIL_T_AV) return PIL_T_AV; const S = AVPIL, r2 = v => Math.round(v * 100) / 100, F = pilSonAV('fosforo', null) || {};
  const a0 = F.a0 ?? r2(S.cocina + 2.5), cp = F.compas ?? 2.5, b = n => r2(a0 + n * cp), salta = pilSonAV('salta', r2(S.farol + .6)), caja = pilSonAV('caja', [salta, r2(S.copia - .2)]);
  const cajaQ = (F.q ?? .625) / .72, c1 = r2(caja[0] + 2.6), c2 = r2(c1 + 4 * cajaQ);
  const T = { a0, cp, b, salta, saltaFin: r2(salta + .55), caja, cajaB: [c1, c2], tapa: pilSonAV('tapa', r2(S.tapa + .5)), frio: pilSonAV('frio', [r2(S.copia - .2), r2(S.yovoy - .5)]),
    silencio: pilSonAV('silencio', [r2(S.yovoy - .5), S.END]), quemar: pilPalabraAV('necesitamos', 'quemar'), apago: pilPalabraAV('noapago', 'no me'), conmigo: pilPalabraAV('conmigo', 'conmigo'),
    horno: pilPalabraAV('traigo', 'Tu horno'), lluvia: pilPalabraAV('ni', 'lluvia') };
  /* EL MONTAJE: [t0, plano]. Los cortes, en los compases de «Fósforo»; tras el salto, en los de la caja de música y en el frío */
  T.K = [[S.A, 'ancho'], [b(0), 'piloto0'], [b(1), 'teo1'], [b(2), 'piloto1'], [b(4), 'rosa1'], [b(5), 'piloto2'], [b(6), 'dos'], [b(7), 'ramiro1'], [b(8), 'piloto3'],
    [b(9), 'caras'], [b(10), 'teoBaja'], [b(11), 'cristal'], [b(12), 'piloto4'], [b(13), 'rosa2'], [b(14), 'salto'], [c1, 'tetera'], [r2(c1 + 2 * cajaQ), 'tapa'], [c2, 'teteraCU'], [T.frio[0], 'teoMira'], [r2(S.plastico - .55), 'puerta'],
    [r2(S.nosube - .32), 'ramiro2'], [r2(S.nosubeE + .3), 'copia'], [r2(S.yovoyE + .45), 'nadie'], [r2(S.END - 1.6), 'farolFin']];
  /* el recuerdo del Incendio: dos fogonazos en «no me apago» */
  T.flash = [[r2(T.apago + .02), r2(T.apago + .24)], [r2(T.apago + .42), r2(T.apago + .56)]];
  if (typeof IMG_AV !== 'undefined') IMG_AV.AVPIL = { cortes: T.K.map(k => k[0]), salta, tapa: T.tapa, flash: T.flash, abre: r2(S.farol + .05), tet: [r2(c1 - .4), r2(c1 + 1.2)], tac: r2(S.yovoy + .15) };
  return PIL_T_AV = T; }
/* el plano que toca: { n, a, b, i } */
function pilCorteAV(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : AVPIL.END, i }; }
/* ¿habla who en t? */
function pilHablaAV(who, t) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + 1.5)) return true; return false; }
const pilPasoAV = (t, a, b) => sm(seg(t, a, b));

/* ---------- PILOTO: cómo está en cada instante ----------
   k (cuánto arde), col (0 azul … 1 el naranja del Octavo), ojos, mira [dx, dy] (−1…1: derecha / abajo), tiembla (0…1). En la ventanita hasta el salto */
function pilPilotoAV(t, T) { const S = AVPIL, P = (a, b) => pilPasoAV(t, a, b);
  let k = .78, col = 0, ojos = 'medio', mira = [0, .35], tb = 0;
  if (t >= S.cocina + 3.6) { ojos = 'abiertos'; mira = [Math.sin(t * 1.3) * .5, .2]; k = .86; }                             // los oye: abre los ojos y mira
  if (t >= S.necesitamos - .3) { mira = [-.75, .25]; k = .9; }
  if (t >= T.quemar - .05) { k = lerp(.9, .62, P(T.quemar - .05, T.quemar + .3)); ojos = 'miedo'; tb = .35; }                // «quemar»: se encoge
  if (t >= S.noquemo - .1) { ojos = 'triste'; mira = [-.15, .85]; k = .64; tb = .15; }                                       // «...Yo no quemo.»
  if (t >= S.enciendo - .05) { ojos = 'abiertos'; mira = [-.6, .05]; k = lerp(.64, 1.05, P(S.enciendo, S.enciendo + .45)); tb = 0; }   // «Yo enciendo.»: se alza
  if (t >= S.yalose - .2) { mira = [.8, .25]; k = lerp(1.05, .95, P(S.yalose, S.yalose + .6)); }                             // Rosa
  if (t >= S.unavez) { ojos = 'triste'; mira = [0, .8]; k = .86; }                                                            // «Me hicieron para quemar una vez.»
  if (t >= S.mira) { ojos = 'abiertos'; mira = [lerp(0, .8, P(S.mira, S.mira + .35)), lerp(.8, .55, P(S.mira, S.mira + .35))]; }   // mira a Ramiro
  if (t >= T.conmigo) { ojos = t < T.conmigo + .7 ? 'miedo' : 'abiertos'; k = lerp(.86, 1.0, P(T.conmigo, T.conmigo + .8)); }   // «conmigo»: no se lo esperaba
  if (t >= S.sinoparo - .1) { ojos = 'triste'; mira = [.1, .6]; k = .9; tb = .3; }                                           // «...¿Y si no paro?»
  if (t >= S.noapago) { const u = P(S.noapago + .2, T.apago); col = u; k = lerp(.95, 1.5, u); ojos = 'miedo'; mira = [0, -.2]; tb = .5 + .5 * u; }   // se le va: naranja
  if (t >= T.apago) { col = 1; k = 1.55 + .12 * Math.sin(t * 31); tb = 1; }
  if (t >= S.noapagoE - .35) { const u = P(S.noapagoE - .35, S.noapagoE + .5); col = 1 - u; k = lerp(1.55, .5, u); tb = lerp(1, .45, u); ojos = u > .5 ? 'cerrados' : 'miedo'; mira = [0, .5]; }   // se encoge
  if (t >= S.noapagoE + .5) { tb = lerp(.45, .12, P(S.noapagoE + .5, S.otra)); }
  if (t >= S.otra - .5) { ojos = 'medio'; mira = [-.7, .1]; }
  if (t >= S.otra + .5) { ojos = 'abiertos'; mira = [-.85, -.05]; k = lerp(.5, .95, P(S.otra + .5, S.otraE)); tb = lerp(.12, 0, P(S.otra, S.otra + 1.5)); }   // Teo, pegado al cristal
  if (t >= S.vuelta - .1) { mira = [-.6, -.15]; k = .92; }                                                                    // «...¿Me traéis de vuelta?»
  if (t >= S.vueltaE - .2) mira = [.75, 0];
  if (t >= T.horno) { ojos = 'feliz'; k = lerp(.92, 1.08, P(T.horno, T.horno + .5)); }                                       // «Tu horno es este.»
  if (t >= S.traigoE + .3) { ojos = 'abiertos'; mira = [-.55, .75]; }                                                         // mira el farol
  if (t >= T.salta - .4) { k = 1.08 - .2 * Math.sin(P(T.salta - .4, T.salta) * PI); mira = [-.7, .8]; }                       // coge aire
  return { k, col, ojos, mira, tiembla: tb }; }

/* ---------- LA LLAMITA (en px de dispositivo): la base en (px, py), alto h px. o.k, o.col, o.ojos, o.mira, o.tiembla, o.inclina, o.seed ---------- */
function pilLlamaAV(t, px, py, h, o = {}) { const k = o.k ?? 1, ti = clamp(o.tiembla ?? 0), sd = o.seed ?? 3, c = clamp(o.col ?? 0);
  const fl = .88 + .08 * Math.sin(t * 13 + sd * 7) + .04 * Math.sin(t * 29 + sd) + ti * (.1 * Math.sin(t * 41) + .07 * Math.sin(t * 67 + 1)), hh = h * fl * k, w = h * .46 * (.86 + .14 * Math.min(k, 1.3));
  const sw = Math.sin(t * 5 + sd * 3) * w * (.14 + .22 * ti) + (o.inclina ?? 0) * w * .5, jx = ti * Math.sin(t * 53) * w * .07;
  const forma = q => { ctx.beginPath(); ctx.moveTo(px + jx - w * q / 2, py - hh * .18); ctx.quadraticCurveTo(px + jx - w * q * .62, py - hh * .62, px + jx + sw, py - hh * (q > .9 ? 1 : .55 + .45 * q));
    ctx.quadraticCurveTo(px + jx + w * q * .62, py - hh * .62, px + jx + w * q / 2, py - hh * .18); ctx.arc(px + jx, py - hh * .18, w * q / 2, 0, PI); ctx.closePath(); };
  const C1 = mixc([60, 100, 246], [214, 60, 20], c), C2 = mixc([136, 186, 255], [255, 150, 44], c), C3 = mixc([228, 242, 255], [255, 238, 180], c);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  forma(1); ctx.fillStyle = cssc(C1, .92); ctx.fill(); forma(.72); ctx.fillStyle = cssc(C2, .96); ctx.fill(); forma(.42); ctx.fillStyle = cssc(C3); ctx.fill();
  if (c > .02) { ctx.fillStyle = `rgba(110,140,255,${.45 * c})`; ctx.beginPath(); ctx.ellipse(px + jx, py - hh * .12, w * .2, hh * .05, 0, 0, TAU); ctx.fill(); }   // el pie azul del fuego de verdad
  /* los ojos: dos cuadritos blancos de calor (sin boca). La mirada los corre; el miedo los abre; la pena les baja el párpado por dentro */
  const oj = o.ojos ?? 'abiertos', e = Math.max(2, Math.round(h * .12 * Math.min(1.2, .8 + .2 * k))), gap = Math.max(1, Math.round(h * .07)), M = o.mira || [0, 0], so = Math.max(1, Math.round(e * .2));
  const ey0 = Math.round(py - hh * .5 + M[1] * e * .3), sombra = cssc(mixc([22, 34, 110], [120, 26, 10], c));
  /* cada ojo: la cuenca oscura (se corre poco con la mirada) y el cuadro blanco de calor dentro (se corre más: así se ve adónde mira) */
  for (const sdx of [-1, 1]) { const cx0 = px + jx + sw * .5 + sdx * (gap + e / 2), bx = Math.round(cx0 - e / 2 + M[0] * e * .3), wx = Math.round(cx0 - e / 2 + M[0] * e * .62), wy = Math.round(ey0 + M[1] * e * .3);
    const big = oj === 'miedo' ? 1.3 : 1, cw = e * big + 2 * so, ch = e * (oj === 'miedo' ? 1.55 : 1) + 2 * so; ctx.fillStyle = sombra; ctx.fillRect(bx - so - (big - 1) * e / 2, ey0 - so - (oj === 'miedo' ? e * .3 : 0), cw, ch);
    ctx.fillStyle = '#fff';
    if (oj === 'cerrados') { ctx.fillRect(wx, wy + e * .55, e, Math.max(1, Math.round(e * .28))); continue; }
    if (oj === 'medio') { ctx.fillRect(wx, wy + e * .45, e, Math.max(1, Math.round(e * .55))); continue; }
    if (oj === 'feliz') { const q = Math.max(1, Math.round(e / 3)); ctx.fillRect(wx, wy + q, q, q * 2); ctx.fillRect(wx + q, wy, q, q); ctx.fillRect(wx + 2 * q, wy + q, q, q * 2); continue; }
    if (oj === 'miedo') { const ww = Math.round(e * 1.15), hh2 = Math.round(e * 1.45); ctx.fillRect(wx - (ww - e) / 2, wy - e * .3, ww, hh2); continue; }
    if (oj === 'triste') { const xi = sdx < 0 ? wx + e : wx, xo = sdx < 0 ? wx : wx + e; ctx.beginPath(); ctx.moveTo(xi, wy); ctx.lineTo(xo, wy + e * .5); ctx.lineTo(xo, wy + e); ctx.lineTo(xi, wy + e); ctx.closePath(); ctx.fill(); continue; }
    ctx.fillRect(wx, wy, e, e); }
  ctx.restore(); T0(); return { x: px + jx + sw * .4, y: py - hh * .5, hh, w }; }

/* ---------- LA VENTANITA DE LATÓN DEL HORNO, con Piloto dentro ----------
   (x, altura y, z): su centro. o.p (el estado de Piloto; null: vacía) · o.abre (0…1: el cristal se abre sobre su bisagra, a la izquierda).
   Devuelve { X, Y (px del centro), R (px del radio), llama: { x, y } (px) } */
function pilVentanaAV(t, x, y, z, o = {}) { if (z - CAM.z < 15) return null; const p = toPx(PJ(x, -y, z)), sc = PS(z) * U, R = 9 * sc, ab = clamp(o.abre ?? 0);
  const R0 = { X: p[0], Y: p[1], R, llama: null };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el aro: latón con remaches */ ctx.fillStyle = 'rgb(110,80,36)'; ctx.beginPath(); ctx.arc(p[0], p[1], R * 1.34, 0, TAU); ctx.fill();
  const gr = ctx.createLinearGradient(p[0] - R, p[1] - R, p[0] + R, p[1] + R); gr.addColorStop(0, 'rgb(244,210,124)'); gr.addColorStop(.5, 'rgb(192,148,64)'); gr.addColorStop(1, 'rgb(104,74,34)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p[0], p[1], R * 1.22, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(20,18,26)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill();
  for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + .2; ctx.fillStyle = 'rgb(86,60,28)'; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * R * 1.12, p[1] + Math.sin(a) * R * 1.12, Math.max(.8, R * .065), 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,236,180,.5)'; ctx.fillRect(p[0] + Math.cos(a) * R * 1.12 - R * .03, p[1] + Math.sin(a) * R * 1.12 - R * .04, Math.max(1, R * .03), Math.max(1, R * .03)); }
  /* dentro: el quemador y su azul de fondo; la llama recortada al círculo */
  ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R * .97, 0, TAU); ctx.clip();
  const fondo = ctx.createRadialGradient(p[0], p[1] + R * .5, 0, p[0], p[1] + R * .5, R * 1.3), c = o.p ? clamp(o.p.col) : 0, kk = o.p ? o.p.k : 0;
  fondo.addColorStop(0, cssc(mixc([50, 70, 150], [150, 60, 20], c), .5 + .3 * Math.min(1, kk))); fondo.addColorStop(1, 'rgba(14,14,24,0)'); ctx.fillStyle = fondo; ctx.fillRect(p[0] - R, p[1] - R, R * 2, R * 2);
  ctx.fillStyle = 'rgb(46,46,56)'; ctx.fillRect(p[0] - R * .55, p[1] + R * .55, R * 1.1, R * .14); ctx.fillStyle = 'rgba(120,150,255,.5)'; for (let i = 0; i < 6; i++) ctx.fillRect(p[0] - R * .48 + i * R * .19, p[1] + R * .53, R * .08, R * .04);
  if (o.p) R0.llama = pilLlamaAV(t, p[0], p[1] + R * .62, R * (1.5 + .5 * clamp(o.p.col)), { ...o.p, seed: 3 });
  ctx.restore();
  /* el cristal ahumado, con su bisagra a la izquierda: al abrirse se ve de canto y se aparta */
  const an = ab * PI * .62, cx = p[0] - R + Math.cos(an) * R, rx = Math.max(.6, R * Math.abs(Math.cos(an)));
  ctx.fillStyle = `rgba(150,146,150,${.14 + .1 * ab})`; ctx.beginPath(); ctx.ellipse(cx, p[1], rx, R, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, R * .09); ctx.beginPath(); ctx.ellipse(cx, p[1], rx * .72, R * .72, 0, PI * 1.1, PI * 1.45); ctx.stroke();
  if (ab > .02) { ctx.strokeStyle = 'rgb(150,112,50)'; ctx.lineWidth = Math.max(1, R * .1); ctx.beginPath(); ctx.ellipse(cx, p[1], rx, R, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgb(90,64,30)'; ctx.fillRect(p[0] - R * 1.08, p[1] - R * .2, R * .16, R * .4); }
  /* el vaho: Teo pegado al cristal, hablando (o.vaho 0…1: una mancha blanca que late con su voz, en el lado de Teo) */
  if (o.vaho > .01) { const v = o.vaho, vx = p[0] - R * .45, g2 = ctx.createRadialGradient(vx, p[1] + R * .15, 0, vx, p[1] + R * .15, R * .9); g2.addColorStop(0, `rgba(226,234,248,${.55 * v})`); g2.addColorStop(.55, `rgba(226,234,248,${.3 * v})`); g2.addColorStop(1, 'rgba(220,230,245,0)');
    ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R * .97, 0, TAU); ctx.clip(); ctx.fillStyle = g2; ctx.fillRect(p[0] - R, p[1] - R, R * 2, R * 2); ctx.restore(); }
  /* las chispas (o.chispas 0…1: «Yo enciendo.»: suben por dentro del cristal) */
  if (o.chispas > .01 && R0.llama) { ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R * .97, 0, TAU); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const ph = clamp(o.chispas * 1.4 - hsh(i, 8) * .4), x = R0.llama.x + (hsh(i, 9) - .5) * R * .8 + Math.sin(ph * 9 + i) * R * .08, y = R0.llama.y - ph * R * 1.1;
      if (ph <= 0 || ph >= 1) continue; ctx.fillStyle = `rgba(170,210,255,${(1 - ph) * .95})`; ctx.fillRect(x, y, Math.max(1, R * .07), Math.max(1, R * .07)); } ctx.restore(); }
  ctx.restore(); T0(); return R0; }

/* ---------- EL COMEDOR AL ANOCHECER, visto por la puerta (lo que hay detrás de la Copia): 110 × 210 cm, pintado una vez ----------
   El restaurante, cerrado: las sillas patas arriba sobre las mesas, contra los ventanales del paseo de la Bruma con el último azul de la tarde
   (una raya de naranja abajo) y una farola del paseo encendida. Se pinta a su brillo final: en el mapa de luz el hueco va a 1 */
let PIL_COM_AV = null;
function pilComedorAV() { if (PIL_COM_AV) return PIL_COM_AV; const T = tex(110, 210, 3), g = T.g, r = mulberry32(860);
  g.fillStyle = 'rgb(30,36,56)'; g.fillRect(0, 0, 110, 210);
  /* los ventanales: el cielo de las seis, la barandilla del paseo, el mar oscuro y una farola */
  for (const [x0, x1] of [[6, 50], [58, 104]]) { const sk = g.createLinearGradient(0, 24, 0, 150); sk.addColorStop(0, 'rgb(70,92,150)'); sk.addColorStop(.62, 'rgb(150,170,214)'); sk.addColorStop(.86, 'rgb(214,182,170)'); sk.addColorStop(1, 'rgb(236,160,110)'); g.fillStyle = sk; g.fillRect(x0, 24, x1 - x0, 126);
    g.fillStyle = 'rgb(44,56,86)'; g.fillRect(x0, 128, x1 - x0, 22); g.fillStyle = 'rgba(200,210,240,.35)'; for (let i = 0; i < 6; i++) g.fillRect(x0 + r() * (x1 - x0 - 8), 131 + r() * 16, 4 + r() * 8, .6);
    g.strokeStyle = 'rgb(26,30,44)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, 124); g.lineTo(x1, 124); for (let x = x0 + 4; x < x1; x += 6) { g.moveTo(x, 124); g.lineTo(x, 133); } g.moveTo(x0, 133); g.lineTo(x1, 133); g.stroke();
    g.strokeStyle = 'rgb(22,26,40)'; g.lineWidth = 2.4; g.strokeRect(x0, 24, x1 - x0, 126); g.lineWidth = 1.4; g.beginPath(); g.moveTo((x0 + x1) / 2, 24); g.lineTo((x0 + x1) / 2, 150); g.moveTo(x0, 70); g.lineTo(x1, 70); g.stroke(); }
  { const fx = 82, fy = 92; g.strokeStyle = 'rgb(30,34,48)'; g.lineWidth = 1; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, 134); g.stroke(); const fg = g.createRadialGradient(fx, fy, 0, fx, fy, 16); fg.addColorStop(0, 'rgba(255,214,150,.9)'); fg.addColorStop(.25, 'rgba(255,190,120,.35)'); fg.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = fg; g.fillRect(fx - 16, fy - 16, 32, 32); g.fillStyle = 'rgb(255,236,196)'; g.fillRect(fx - 1.2, fy - 1.5, 2.4, 3); }
  /* el suelo, con el reflejo de los ventanales */ { const fl = g.createLinearGradient(0, 150, 0, 210); fl.addColorStop(0, 'rgb(40,46,66)'); fl.addColorStop(1, 'rgb(22,26,40)'); g.fillStyle = fl; g.fillRect(0, 150, 110, 60); g.fillStyle = 'rgba(160,176,214,.22)'; g.fillRect(10, 152, 36, 40); g.fillRect(62, 152, 36, 40); }
  /* las mesas con las sillas patas arriba (a contraluz) */
  for (const [cx, w, y] of [[24, 34, 162], [86, 30, 158], [56, 40, 176]]) { g.fillStyle = 'rgb(16,18,28)'; g.fillRect(cx - w / 2, y, w, 3); g.fillRect(cx - w / 2 + 2, y + 3, 2, 30); g.fillRect(cx + w / 2 - 4, y + 3, 2, 30); g.fillStyle = 'rgba(190,200,226,.5)'; g.fillRect(cx - w / 2, y - .6, w, 1);
    for (const sd of [-1, 1]) { const sx = cx + sd * w * .22; g.fillStyle = 'rgb(16,18,28)'; g.fillRect(sx - 6, y - 2, 12, 2); g.fillRect(sx - 6, y - 16, 1.6, 14); g.fillRect(sx + 4.4, y - 16, 1.6, 14); g.fillRect(sx - 6, y - 18, 12, 2.4); g.fillRect(sx - 5, y - 32, 1.4, 14); g.fillRect(sx + 3.6, y - 32, 1.4, 14); } }
  return PIL_COM_AV = T; }
LOAD_AV.push(['Cerrando el comedor de Brasa y Bruma…', () => { pilComedorAV(); }]);

/* ---------- LA COCINA A OSCURAS (la de «Entre el Vapor y el Bit», KI/KIX, sin el pase: la cámara se pone donde estaba) ----------
   o.items(put_, t) · o.puerta (0…: cuánto está abierta la puerta del comedor, rad) · o.hora (las manecillas) */
function pilCocinaAV(t, o = {}) { if (typeof KIX === 'undefined' || typeof KI === 'undefined') { fill('#05060a'); return; } if (!KIX.floor && typeof cocinaPaint === 'function') cocinaPaint(); if (!KIX.floor) { fill('#05060a'); return; }
  const ZB = KI.ZB, HD = KI.HOOD, Rg = KI.RANGE, Dr = KI.DOOR, da = o.puerta ?? PIL_AV.PUERTA;
  hplane(KIX.floor, KI.X0, KI.X1, 20, ZB, 0); hplane(KIX.floor, KI.X0, KI.X1, -900, 20, 0);
  vplane(KIX.plaster, [KI.X0, ZB], [KI.X1, ZB], KI.Y0, -260); vplane(KIX.tile, [KI.X0, ZB], [KI.X1, ZB], -260, 0);
  /* la puerta del comedor: el comedor detrás (en el mapa de luz va su frío), el marco y la hoja batiente abierta hacia la cocina */
  vplane(pilComedorAV(), [Dr.x0, ZB - .3], [Dr.x1, ZB - .3], -210, 0);
  { const fr = poly3([[Dr.x0 - 6, -216, ZB - .4], [Dr.x1 + 6, -216, ZB - .4], [Dr.x1 + 6, 0, ZB - .4], [Dr.x1, 0, ZB - .4], [Dr.x1, -210, ZB - .4], [Dr.x0, -210, ZB - .4], [Dr.x0, 0, ZB - .4], [Dr.x0 - 6, 0, ZB - .4]]); if (fr) { ctx.fillStyle = 'rgb(150,154,162)'; ctx.fill(fr); } }
  /* el reloj de pared: las seis y pico */ if (KIX.clock) { bill(KIX.clock, KI.CLK[0], KI.CLK[1], ZB - 3); const c = PJ(KI.CLK[0], KI.CLK[1], ZB - 4), s = PS(ZB), mi = (t - AVPIL.A) / 60 + 1, hm = [6 + mi / 60, mi];
    ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineCap = 'round'; for (const [a, L, w] of [[hm[0] / 12 * TAU, 15, 2.6], [hm[1] / 60 * TAU, 24, 1.6]]) { ctx.lineWidth = Math.max(1, w * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(a) * L * s, c[1] - Math.cos(a) * L * s); ctx.stroke(); } }
  /* el cobre colgado y los cuchillos (de noche solo se les ven los brillos) */
  if (KIX.pans) { for (const [x0, x1] of [[-680, -440], [690, 790]]) { const a = PJ(x0, -262, ZB - 6), b = PJ(x1, -262, ZB - 6); ctx.strokeStyle = 'rgb(60,62,68)'; ctx.lineWidth = Math.max(1, 3 * PS(ZB)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    [[-660, 0], [-610, 1], [-555, 2], [-500, 3], [-458, 4], [712, 5], [764, 6]].forEach(([x, k]) => bill(KIX.pans[k], x, -262, ZB - 8)); }
  if (KIX.knives) bill(KIX.knives, -6, -204, ZB - 4);
  const L = [];
  L.push([ZB - 2, () => { const de = [Dr.x1 - Math.cos(da) * 110, ZB - 1 - Math.sin(da) * 110]; vplane(KIX.door, de, [Dr.x1, ZB - 1], -210, 0, { n: da > .02 ? 12 : 1 }); }]);
  /* el fogón (su frente lleva las cuatro puertas de horno; la cuarta es la de Piloto), la campana encima */
  L.push([Rg.z0 + 1, () => { if (typeof rinconSombra === 'function') rinconSombra([Rg.x0, Rg.z0], [Rg.x1, Rg.z0], { h: 0, d: 30, a: .4 });
    box3({ x0: Rg.x0, x1: Rg.x1, y0: Rg.top, y1: 0, z0: Rg.z0, z1: Rg.z1 }, { front: KIX.rangeF, top: KIX.rangeTop, left: KIX.side });
    /* el cristal de la puerta del horno de Piloto: oscuro, con el resplandor azul del quemador por dentro */
    const z = Rg.z0 - .6, a = PJ(215, -53, z), b = PJ(355, -7, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(16,18,30)'); g.addColorStop(1, 'rgb(34,40,72)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], .1), a[1]); ctx.lineTo(lerp(a[0], b[0], .3), a[1]); ctx.lineTo(lerp(a[0], b[0], .18), b[1]); ctx.lineTo(a[0], b[1]); ctx.closePath(); ctx.fill(); }]);
  L.push([HD.z0 - 1, () => box3({ x0: HD.x0, x1: HD.x1, y0: HD.y0, y1: HD.y1, z0: HD.z0, z1: ZB }, { front: KIX.hoodF, bottom: KIX.hoodB, left: KIX.side })]);
  /* la mesa baja de Rosa, con la masa madre tapada con un paño */
  { const M = PIL_AV.MESA; L.push([M.z0 - .5, () => { if (typeof carMesaCV === 'function' && typeof CAR_COCINA_CV !== 'undefined') { const m0 = CAR_COCINA_CV.mesa; CAR_COCINA_CV.mesa = M; try { carMesaCV(); } finally { CAR_COCINA_CV.mesa = m0; } }
    const c = PJ((M.x0 + M.x1) / 2 + 20, -M.alto, (M.z0 + M.z1) / 2), s = PS((M.z0 + M.z1) / 2); ctx.fillStyle = 'rgb(200,196,186)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 9 * s, 17 * s, 11 * s, 0, PI, TAU); ctx.lineTo(c[0] + 19 * s, c[1]); ctx.lineTo(c[0] - 19 * s, c[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(226,222,210)'; ctx.fillRect(c[0] - 21 * s, c[1] - 9 * s, 42 * s, 3 * s); ctx.fillStyle = 'rgba(180,60,60,.6)'; ctx.fillRect(c[0] - 21 * s, c[1] - 7.5 * s, 42 * s, 1.2 * s); }]); }
  for (const [z, f] of L) put(z, f);
  if (o.items) o.items(put, t);
  flush(); }

/* ---------- LOS PERSONAJES (pxDraw) y la luz en sus píxeles ----------
   pilPjAV registra cada sprite pintado en PIL_PJ_AV (la lista de este cuadro: se vacía al empezar cada uno) para la pasada de luz */
const PIL_PJ_AV = [];
function pilPjAV(put_, t, id, f, x, z, o = {}) { if (!ELENCO[id]) return; const y = o.y ?? 0;
  put_(o.zs ?? z - .3, () => { if (o.shadow !== false && typeof pxShadow === 'function') pxShadow(id, x, z, y, { a: .5 }); pxDraw(id, f, x, y, z, { flip: o.flip, rot: o.rot, k: o.k, a: o.a }); PIL_PJ_AV.push({ id, f, x, y, z, flip: !!o.flip, rot: o.rot || 0, k: o.k ?? 1, luz: o.luz ?? 1 }); }); }
/* LA LUZ DE UNA FUENTE EN LOS PÍXELES DE UN SPRITE (la llave de la escena): el sprite se vuelve a pintar a su color, teñido por la luz, solo por
   el lado que mira a la fuente (de 1 en el canto de cerca a casi nada en el de lejos) y con la intensidad que le llega (1 / (1 + (d/r0)²)).
   L: { w: [x, y, z] (la fuente en el mundo), p: [px, py], col, a, r0 }. P.luz: un retoque por personaje (la luz de cine) */
let PIL_TMP_AV = null;
function pilLuzPjAV(P, L) { if (P.z - CAM.z < 15) return; const c = elencoCanvas(P.id, P.f), cell = pxCell(P.id, P.z, P.k), [fx, fy] = pxFoot(P.x, P.y, P.z), sx = P.flip ? -1 : 1, cx = (c.foot ?? c.width / 2) + .5;
  const d = Math.hypot(P.x - L.w[0], (P.y + (PIL_AV.CAB[P.id] ?? 30)) - L.w[1], (P.z - L.w[2]) * .6), I = clamp(L.a * P.luz / (1 + (d / L.r0) ** 2)); if (I < .02) return;
  if (!PIL_TMP_AV) PIL_TMP_AV = mk(96, 96); const g = PIL_TMP_AV.getContext('2d'), w = c.width, h = c.height; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 96, 96); g.drawImage(c, 0, 0);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = cssc(L.col); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0);
  /* la fuente en las coordenadas del sprite (en celdas): el degradado va del canto de cerca al de lejos */
  const x0 = Math.round(fx - cx * cell * sx), y0 = Math.round(fy - h * cell), lx = P.flip ? (x0 - L.p[0]) / cell : (L.p[0] - x0) / cell, ly = (L.p[1] - y0) / cell;
  const dn = Math.hypot(Math.max(0, -lx, lx - w), Math.max(0, -ly, ly - h)), df = Math.max(dn + 2, Math.hypot(Math.max(Math.abs(lx), Math.abs(lx - w)), Math.max(Math.abs(ly), Math.abs(ly - h)))), q = v => clamp(v / df);
  const gr = g.createRadialGradient(lx, ly, 0, lx, ly, df); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(q(dn), 'rgba(0,0,0,1)'); gr.addColorStop(q(dn + (df - dn) * .4), 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,.1)');
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = gr; g.fillRect(0, 0, w, h);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = I;
  if (P.rot) { const ox = Math.round(fx), oy = Math.round(fy - h * cell * .45); ctx.translate(ox, oy); ctx.rotate(P.rot); ctx.translate(-ox, -oy); }
  ctx.translate(x0, y0); ctx.scale(sx, 1); ctx.drawImage(PIL_TMP_AV, 0, 0, w, h, 0, 0, w * cell, h * cell); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .28 * I * I; ctx.drawImage(PIL_TMP_AV, 0, 0, w, h, 0, 0, w * cell, h * cell); ctx.restore(); T0(); }

/* ---------- EL MAPA DE LUZ (a media resolución): ambiente + fuentes; se multiplica encima del cuadro ---------- */
let PIL_LM_AV = null;
function pilMapaAV(amb, luces, sombras) { const w = Math.ceil(W / 2), h = Math.ceil(H / 2); if (!PIL_LM_AV || PIL_LM_AV.width !== w || PIL_LM_AV.height !== h) PIL_LM_AV = mk(w, h);
  const g = PIL_LM_AV.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = cssc(amb); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  for (const L of luces) { if (L.poly) { const q = L.poly; if (!q) continue; g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p[0] / 2, p[1] / 2) : g.moveTo(p[0] / 2, p[1] / 2)); g.closePath();
      if (L.grad) { const [a, b] = L.grad, gr = g.createLinearGradient(a[0] / 2, a[1] / 2, b[0] / 2, b[1] / 2); gr.addColorStop(0, cssc(L.col.map(v => v * L.a))); gr.addColorStop(1, 'rgb(0,0,0)'); g.fillStyle = gr; } else g.fillStyle = cssc(L.col.map(v => v * L.a)); g.fill(); continue; }
    const x = L.p[0] / 2, y = L.p[1] / 2, r = Math.max(2, L.r / 2), gr = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [u, v] of L.st || [[0, 1], [.05, .85], [.14, .5], [.3, .2], [.5, .065], [.75, .015], [1, 0]]) gr.addColorStop(u, cssc(L.col.map(c => Math.min(255, c * v * L.a))));
    g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* lo que tapa una luz que viene de detrás (la Copia a contraluz): se vuelve a oscurecer */
  g.globalCompositeOperation = 'source-over'; for (const S of sombras || []) { if (!S.poly) continue; g.fillStyle = cssc(S.col || amb); g.beginPath(); S.poly.forEach((p, i) => i ? g.lineTo(p[0] / 2, p[1] / 2) : g.moveTo(p[0] / 2, p[1] / 2)); g.closePath(); g.fill(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = true; ctx.drawImage(PIL_LM_AV, 0, 0, W, H); ctx.restore(); T0(); }
/* un halo que se suma (bloom) en px */
function pilHaloAV(x, y, r, col, a, hueco = 0) { if (a <= .005 || r < 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, cssc(col, clamp(a) * (1 - hueco))); g.addColorStop(.12 + .18 * hueco, cssc(col, clamp(a) * (.5 + .2 * hueco))); g.addColorStop(.45, cssc(col, clamp(a) * .2)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); }
const pilPxAV = (x, y, z) => toPx(PJ(x, -y, z));
const pilQuadAV = pts => { for (const p of pts) if (p[2] - CAM.z < 12) return null; return pts.map(p => pilPxAV(p[0], p[1], p[2])); };

/* ---------- EL RECUERDO: el Incendio (el árbol de la plaza hecho gigante, la Nochebuena del ep. 28), en un fogonazo ----------
   La silueta es la de incendioOC (INC_OC, «Vive y deja arder»), pintada aquí sin su humo (humoGE es de «Las goteras son eternas», que no carga):
   el gigante de fuego en la noche, con sus lenguas, sus dos ojos blancos de calor y las chispas. a (0…1): dónde va el fogonazo (empieza quemado) */
function pilIncendioAV(t, a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, 'rgb(14,4,6)'); bg.addColorStop(.6, 'rgb(70,14,8)'); bg.addColorStop(1, 'rgb(190,70,16)'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  /* los tejados de la plaza, negros contra el fuego */ ctx.fillStyle = 'rgb(10,4,6)'; ctx.beginPath(); ctx.moveTo(0, H); for (let i = 0; i <= 12; i++) { const x = i / 12 * W, y = H * (.74 + .08 * hsh(i, 3)); ctx.lineTo(x, y); ctx.lineTo(x + W / 12 * .7, y); } ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  const R = typeof INC_OC !== 'undefined' ? INC_OC.R : [[.15, 0], [0, .2], [-.15, 0], [-.2, .56], [-.1, .81], [0, .91], [.1, .81], [.2, .56]], hs = H * .95, bx = W * .5, by = H * 1.04;
  const at = (fx, fy, i = 0) => [bx + (fx + (fy > .02 ? N2(t * 1.7 + i * .7, i) * .012 : 0)) * hs, by - (fy + (fy > .02 ? Math.abs(N2(t * 2.1 + i, 3 + i)) * .012 : 0)) * hs];
  const Q = R.map((p, i) => at(p[0], p[1], i)), n = Q.length, m = i => [(Q[i % n][0] + Q[(i + 1) % n][0]) / 2, (Q[i % n][1] + Q[(i + 1) % n][1]) / 2];
  ctx.beginPath(); const s0 = m(0); ctx.moveTo(s0[0], s0[1]); for (let i = 1; i <= n; i++) { const c = Q[i % n], e = m(i); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]); } ctx.closePath();
  const gb = ctx.createLinearGradient(0, by, 0, by - hs); gb.addColorStop(0, 'rgb(150,26,10)'); gb.addColorStop(.35, 'rgb(236,96,24)'); gb.addColorStop(.75, 'rgb(255,170,60)'); gb.addColorStop(1, 'rgb(255,226,140)'); ctx.fillStyle = gb; ctx.fill();
  /* las lenguas: por el borde y por dentro, que suben */ ctx.globalCompositeOperation = 'lighter';
  const lengua = (x, y, h, w, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x - w * .8, y - h * .6, x + Math.sin(t * 9 + x) * w * .4, y - h); ctx.quadraticCurveTo(x + w * .8, y - h * .6, x + w, y); ctx.closePath(); ctx.fill(); };
  if (typeof INC_OC !== 'undefined') { for (const [i, u, sz, r] of INC_OC.edge) { const A0 = R[i], B0 = R[(i + 1) % R.length], p = at(lerp(A0[0], B0[0], u), lerp(A0[1], B0[1], u), i), fl = .7 + .3 * Math.sin(t * (8 + r * 9) + r * 40); lengua(p[0], p[1], sz * hs * .09 * fl, sz * hs * .018, `rgba(255,${120 + 80 * r | 0},40,.55)`); }
    for (const [fx, fy, sz, r] of INC_OC.inner) { const p = at(fx, fy), fl = .6 + .4 * Math.sin(t * (7 + r * 8) + r * 30); lengua(p[0], p[1], sz * hs * .07 * fl, sz * hs * .015, `rgba(255,${190 + 50 * r | 0},90,.4)`); } }
  { const c = at(0, .6), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], hs * .5); g.addColorStop(0, 'rgba(255,236,170,.55)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - hs * .5, c[1] - hs * .5, hs, hs); }
  /* los ojos: blancos de calor */ ctx.globalCompositeOperation = 'source-over'; for (const sd of [-1, 1]) { const e = at(sd * .028, .845); ctx.fillStyle = 'rgb(120,20,8)'; ctx.fillRect(e[0] - hs * .016, e[1] - hs * .014, hs * .034, hs * .03); ctx.fillStyle = '#fff'; ctx.fillRect(e[0] - hs * .011, e[1] - hs * .01, hs * .022, hs * .02); }
  /* chispas */ ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const ph = (t * (.5 + hsh(i, 2) * .6) + hsh(i, 3)) % 1; ctx.fillStyle = `rgba(255,${150 + 80 * hsh(i, 4) | 0},60,${(1 - ph) * .9})`; ctx.fillRect(hsh(i, 5) * W, H * (1 - ph * 1.1), 3 * H / 720, 3 * H / 720); }
  /* el blanco quemado del fogonazo */ ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(255,240,214,${.55 * (1 - clamp(a * 3))})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* ---------- LAS CÁMARAS: cEncXCB(xs, z, ps, yc, sy, cx, cz, cy) ----------
   xs: la x del mundo que va al centro de la pantalla a la profundidad z · ps: unidades de pantalla (alto = 1000) por cm a esa profundidad ·
   yc → sy: la altura (y del motor, negativa hacia arriba) que cae en sy · (cx, cz, cy): dónde está la cámara. Cada plano empuja despacio (emp) */
function pilCamAV(t, P, T) { const V = PIL_AV.VENT, u = sm(seg(t, P.a, P.b)), C = (xs, z, ps, yc, sy, cx, cz, cy) => cEncXCB(xs, z, ps, yc, sy, cx, cz, cy), mez = (A, B, v) => { const e = sm(v); return { x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), z: lerp(A.z, B.z, e), zoom: lerp(A.zoom, B.zoom, e), tx: lerp(A.tx ?? 0, B.tx ?? 0, e), ty: lerp(A.ty ?? 0, B.ty ?? 0, e) }; };
  const ven = (ps, xs = V[0], sy = -70, cx = V[0] - 6, dz = 190) => C(xs, V[2], ps, -V[1], sy, cx, V[2] - dz, -V[1] - 2);
  switch (P.n) {
    case 'ancho': return mez(C(282, 690, 3.3, -60, 60, 296, 60, -46), C(278, 690, 3.9, -56, 50, 290, 150, -44), seg(t, P.a, P.b + 1));
    case 'piloto0': return mez(ven(10.5), ven(12.2), u);
    case 'teo1': return mez(C(178, 688, 8.2, -40, -170, 170, 430, -36), C(180, 688, 8.8, -40, -175, 172, 440, -36), u);
    case 'piloto1': return mez(ven(11, 250, -60, 240), ven(12.6, 252, -64, 244), u);
    case 'rosa1': return mez(C(386, 690, 9.4, -32, -150, 392, 430, -32), C(384, 690, 10, -32, -150, 390, 440, -32), u);
    case 'piloto2': return mez(ven(15), ven(17.5, V[0] + 4), u);
    case 'dos': return mez(C(290, 690, 8.6, -36, -90, 280, 430, -34), C(290, 690, 9.2, -36, -94, 282, 440, -34), u);
    case 'ramiro1': return mez(C(302, 670, 12, -34, -110, 296, 460, -32), C(301, 670, 13, -34, -110, 296, 466, -32), u);
    case 'piloto3': return mez(ven(12.5), ven(14), u);
    case 'caras': return mez(C(280, 690, 4.4, -40, -10, 282, 300, -38), C(280, 690, 4.9, -40, -10, 282, 320, -38), u);
    case 'teoBaja': return mez(C(222, 690, 7.2, -36, -60, 214, 420, -34), C(228, 690, 8.2, -38, -70, 220, 440, -36), u);
    case 'cristal': return mez(C(238, 690, 15.5, -38, -40, 236, 520, -38), C(240, 690, 16.5, -38, -40, 238, 526, -38), u);
    case 'piloto4': return mez(ven(17, V[0] - 4, -70, V[0] - 20), ven(19, V[0] - 3, -74, V[0] - 18), u);
    case 'rosa2': return mez(C(386, 690, 11.5, -30, -170, 392, 470, -30), C(386, 690, 12.4, -30, -170, 392, 476, -30), u);
    case 'salto': return mez(C(238, 680, 7.6, -26, -30, 236, 420, -24), C(238, 680, 8.1, -26, -30, 236, 430, -24), u);
    case 'tetera': return mez(C(204, 668, 6.4, -34, -60, 196, 400, -32), C(208, 668, 6.9, -34, -60, 200, 410, -32), u);
    case 'tapa': return mez(C(208, 662, 19, -14, -30, 204, 520, -15), C(209, 662, 21, -14, -34, 205, 526, -15), u);
    case 'teteraCU': return mez(C(180, 650, 9.4, -30, -130, 168, 430, -30), C(182, 650, 10.1, -30, -130, 170, 438, -30), u);
    case 'teoMira': return mez(C(258, 690, 8.4, -32, -110, 250, 440, -30), C(260, 690, 9, -32, -110, 252, 448, -30), u);
    case 'puerta': return mez(C(560, 884, 3.2, -40, 40, 420, 470, -35), C(566, 884, 3.6, -40, 30, 428, 490, -36), u);
    case 'ramiro2': return mez(C(316, 670, 12.5, -30, -70, 300, 470, -28), C(316, 670, 13.4, -30, -74, 300, 476, -28), u);
    case 'copia': return mez(C(610, 884, 5.6, -40, -60, 590, 560, -36), C(610, 884, 6.6, -40, -64, 592, 580, -36), u);
    case 'nadie': return mez(C(318, 690, 6.6, -34, -60, 300, 380, -32), C(318, 690, 7.1, -34, -60, 300, 390, -32), u);
    case 'farolFin': return mez(C(222, 662, 14, -14, -30, 222, 500, -9), C(222, 662, 16, -14, -30, 222, 510, -9), u);
  }
  return C(V[0], V[2], 4, -40, 0, V[0], 300, -40); }

/* ---------- LA ESCENA ---------- */
function scenePilotoAV(t) { const S = AVPIL, T = pilTiemposAV(), A = PIL_AV, V = A.VENT, P = pilCorteAV(t, T.K), crudo = typeof window !== 'undefined' && window.__pilCrudo; T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0;
  PIL_PJ_AV.length = 0; SHX = SHY = 0;
  /* el recuerdo: dos fogonazos del Incendio, a pantalla completa */
  for (const [a, b] of T.flash) if (t >= a && t < b) { pilIncendioAV(t, (t - a) / (b - a)); postFx(t, { tone: [255, 220, 190], vig: .6 }); POS.octavo = H * .3; return; }
  /* temblor: en el fuego de «no me apago» */
  { const e = t >= S.noapago + .6 && t < S.noapagoE + .2 ? clamp((t - S.noapago - .6) / 1.2) * (1 - seg(t, S.noapagoE - .3, S.noapagoE + .2)) : 0; if (e > 0) { SHX = Math.sin(t * 61) * 3 * e * H / 720; SHY = Math.cos(t * 47) * 2.4 * e * H / 720; } }
  camSet(pilCamAV(t, P, T)); fill('#05060a'); lightsBegin(); T0();
  /* --- quién está dónde --- */
  const pil = t < T.salta || typeof pilotoFarolAV !== 'function' ? pilPilotoAV(t, T) : null, salta = clamp((t - T.salta) / (T.saltaFin - T.salta)), tapa = clamp((t - S.tapa) / ((T.tapa - S.tapa) / .85)), apartado = t >= S.copia;
  /* Teo: se pega al cristal en «Una llama…»; vuelve; acerca el farol (lo empuja con el cuerpo) y la ventanita se abre; tras el salto, se aparta */
  const tramos = [[S.noapagoE + .7, S.otra + .4, A.TEOC[0]], [S.traigoE - 1.4, S.traigoE - .4, A.TEO[0]], [S.farol - .7, S.farol + .1, A.TEO[0] + 16], [T.saltaFin + .4, T.cajaB[0] + .3, A.TEOF[0]]];
  let teoX = A.TEO[0], teoAnda = false; for (const [a, b, x] of tramos) { if (t >= a) teoX = lerp(teoX, x, pilPasoAV(t, a, b)); if (t > a && t < b) teoAnda = true; }
  const pega = pilPasoAV(t, S.otra - .1, S.otra + .4) * (1 - pilPasoAV(t, S.traigoE - 1.6, S.traigoE - 1.0)), teoRot = .16 * pega + .1 * pilPasoAV(t, S.farol + .05, S.farol + .35) * (1 - pilPasoAV(t, T.salta + .1, T.saltaFin + .3)), teoY = 4 * pega;
  const asusta = t > S.noapago + .6 && t < S.noapagoE + .3;
  const teoF = { mouthO: pilHablaAV('teo', t) && Math.floor(t * 8) % 2 === 0, blink: blinkAt(t, 3), ...(asusta ? { wide: true } : {}), ...((t >= T.horno && t < S.traigoE + .8) || (t >= T.saltaFin && t < T.saltaFin + 1.4) ? { happy: true } : {}) };
  const rosaX = A.ROSA[0] + 10 * pilPasoAV(t, S.noapago + .5, S.noapago + 1) * (1 - pilPasoAV(t, S.noapagoE + .4, S.noapagoE + 1.4)) - 8 * pilPasoAV(t, S.traigo - .3, S.traigo + .3) * (1 - pilPasoAV(t, T.saltaFin, T.saltaFin + 1));
  const rosaF = { blink: blinkAt(t, 5), ...(asusta ? { wide: true } : {}), ...(t >= T.horno && t < S.traigoE + 1.2 ? { happy: true } : {}) };
  const ramX = A.RAM[0] - 10 * pilPasoAV(t, T.conmigo - .4, T.conmigo + .2), ramF = ramTP(t, { ...(asusta ? { wide: true } : {}), ...(t >= S.nosube - .1 && t < S.nosubeE + .6 ? { angry: true } : {}) });
  const tetX = lerp(A.TET0[0], A.TET[0], pilPasoAV(t, T.cajaB[0] - .5, T.cajaB[0] + 1.3)), tetAnda = t > T.cajaB[0] - .5 && t < T.cajaB[0] + 1.3, tetEn = t >= T.cajaB[0] - .5;
  const farX = lerp(A.FAROL0[0], A.FAROL[0], pilPasoAV(t, S.farol - .6, S.farol + .1)), ab = pilPasoAV(t, S.farol + .05, S.farol + .45);
  /* la Copia: espera en la puerta; con «...Yo voy.» da un tac hacia dentro */
  const tac = pilPasoAV(t, S.yovoy + .15, S.yovoy + .5), copX = A.COPIA[0] - 10 * tac, copZ = A.COPIA[1] - 26 * tac;
  let COP = null, VEN = null, FAR = null;
  pilCocinaAV(t, { items: put_ => {
    put_(V[2], () => { VEN = pilVentanaAV(t, V[0], V[1], V[2], { p: pil, abre: ab, vaho: pega * (pilHablaAV('teo', t) ? .75 + .25 * Math.sin(t * 9) : .45) * (1 - pilPasoAV(t, S.vueltaE, S.traigoE)), chispas: t > S.enciendo ? seg(t, S.enciendo + .15, S.enciendo + 1.6) : 0 }); });
    pilPjAV(put_, t, 'teo', teoF, teoX, A.TEO[1], { flip: (t >= T.cajaB[0] + .5 && t < S.copia) || t >= S.yovoyE + 1.3, rot: teoRot, y: teoAnda ? Math.abs(Math.sin(t * 18)) * 2 + teoY : teoY, luz: A.LUZ.teo });
    pilPjAV(put_, t, 'rosa', rosaF, rosaX, A.ROSA[1], { flip: !apartado || t >= S.yovoyE + .85, rot: -.06 * pilPasoAV(t, S.yalose - .2, S.yalose + .2) * (1 - pilPasoAV(t, S.yaloseE + .3, S.yaloseE + .9)) - .05 * pilPasoAV(t, S.traigo - .3, S.traigo + .3) * (1 - pilPasoAV(t, S.traigoE + .2, S.traigoE + .8)), luz: A.LUZ.rosa });
    pilPjAV(put_, t, 'ramiro', ramF, ramX, A.RAM[1], { flip: !apartado, luz: A.LUZ.ramiro });
    if (tetEn) pilPjAV(put_, t, 'tetera', { blink: blinkAt(t, 7), ...(t >= T.tapa && t < S.niE + .5 ? { happy: true } : {}) }, tetX, A.TET[1], { y: tetAnda ? Math.abs(Math.sin(t * 16)) * 2.4 : 0, luz: A.LUZ.tetera });
    put_(A.FAROL[1] - .5, () => { FAR = typeof pilotoFarolAV === 'function' ? pilotoFarolAV(t, farX, 0, A.FAROL[1], { salta: t < T.salta ? 0 : salta, desde: [V[0], V[1], V[2] - 2], entra: T.saltaFin, tapa, happy: t > T.saltaFin + .2 && t < S.copia, k: 1 }) : null; });
    if (typeof copiaMT === 'function') COP = copiaMT(put_, t, copX, copZ, { flip: true, clavel: 1, noMark: true, ...(tac > 0 && tac < 1 ? { anda: S.yovoy + .15 } : {}), esquina: .25 * pilPasoAV(t, S.plastico + .6, S.plastico + 1.2) * (1 - pilPasoAV(t, S.nosube, S.nosube + .6)) });
  } });
  if (!crudo) {
  /* --- la luz --- */
  const luces = [], sombras = [], lucesPj = [];
  /* la llamita: azul; en el recuerdo, naranja y más grande; tras el salto, en el farol */
  if (pil && VEN && VEN.llama) { const c = pil.col, k = pil.k * (1 + .2 * c), fl = .92 + .08 * Math.sin(t * 13) * (1 + 2.5 * pil.tiembla) + .04 * Math.sin(t * 29), col = mixc(A.AZUL, A.NARANJA, c).map(v => v * (1 + .3 * c));
    const s = PS(V[2]) * U, r = (170 + 60 * c) * Math.min(1.15, pil.k) * fl * s; luces.push({ p: [VEN.llama.x, VEN.llama.y], r, col, a: 1.1 }, { p: [VEN.llama.x, VEN.llama.y], r: r * .2, col: [255, 255, 255], a: .8 });
    lucesPj.push({ w: [V[0], V[1], V[2]], p: [VEN.llama.x, VEN.llama.y], col: mixc(A.LLAVE, A.LLAVEN, c), a: (1 + .3 * c) * (.62 + .38 * Math.min(1.3, pil.k * fl)), r0: (70 + 20 * c) * (.72 + .28 * Math.min(1.3, pil.k)) }); }
  /* el farol, antes del salto: su latón recoge la llamita */
  if (FAR && t < T.salta && t > S.traigoE - 1.5) { const q = pilPxAV(farX, 14, A.FAROL[1]), s = PS(A.FAROL[1]) * U; luces.push({ p: q, r: 48 * s, col: A.AZUL, a: .9 }); }
  /* el salto: la luz viaja con él (R.piloto del kit) */
  if (FAR && t >= T.salta) { const pp = FAR.piloto, q = pilPxAV(pp[0], pp[1], pp[2]), s = PS(pp[2]) * U, ent = clamp((t - T.saltaFin) / .3), bri = (salta < 1 ? 1 : .85 + .2 * ent) * (.95 + .05 * Math.sin(t * 13)), fin = 1 - .35 * seg(t, S.END - 2.2, S.END - .3);
    luces.push({ p: q, r: 165 * s * bri * fin, col: A.AZUL, a: 1.1 }, { p: q, r: 34 * s * bri * fin, col: [255, 255, 255], a: .8 });
    lucesPj.push({ w: [pp[0], pp[1] + 8, pp[2]], p: q, col: A.LLAVE, a: 1.05 * bri * fin, r0: 60 * fin }); }
  /* la puerta del comedor: el frío de la tarde que entra (y, a contraluz, la Copia) */
  { const Dr = KI.DOOR, ZB = KI.ZB, aP = .45 + .55 * seg(t, T.frio[0] - .2, T.frio[0] + .6), q = pilQuadAV([[Dr.x0 + 2, 206, ZB], [Dr.x1 - 2, 206, ZB], [Dr.x1 - 2, 0, ZB], [Dr.x0 + 2, 0, ZB]]);
    if (q) luces.push({ poly: q, col: [255, 255, 255], a: aP });
    const f = pilQuadAV([[Dr.x0 + 10, 0, ZB - 2], [Dr.x1, 0, ZB - 2], [Dr.x1 + 40, 0, ZB - 230], [Dr.x0 - 60, 0, ZB - 230]]); if (f) luces.push({ poly: f, grad: [f[0], [(f[2][0] + f[3][0]) / 2, (f[2][1] + f[3][1]) / 2]], col: A.FRIO, a: .55 * aP });
    { const da = A.PUERTA, h = pilQuadAV([[Dr.x1, 212, ZB - 1], [Dr.x1 - Math.cos(da) * 110, 212, ZB - 1 - Math.sin(da) * 110], [Dr.x1 - Math.cos(da) * 110, 0, ZB - 1 - Math.sin(da) * 110], [Dr.x1, 0, ZB - 1]]); if (h) sombras.push({ poly: h, col: A.FRIO.map(v => v * .07) }); }
    if (COP && COP.w) { const m = 1, k = .3 + .2 * seg(t, T.frio[0], T.frio[0] + 1); sombras.push({ poly: [[COP.x + m, COP.y + m], [COP.x + COP.w - m, COP.y + m], [COP.x + COP.w - m, COP.y + COP.h], [COP.x + m, COP.y + COP.h]], col: A.FRIO.map(v => v * k) }); } }
  /* el frío de la puerta en las caras de los que se vuelven a mirarla (desde el frío) */
  if (t >= T.frio[0] - .2) { const pd = pilPxAV((KI.DOOR.x0 + KI.DOOR.x1) / 2, 90, KI.ZB); lucesPj.push({ w: [(KI.DOOR.x0 + KI.DOOR.x1) / 2, 90, KI.ZB], p: pd, col: A.FRIO, a: .5 * seg(t, T.frio[0] - .2, T.frio[0] + .8) * (1 - .6 * seg(t, S.END - 2.2, S.END - .5)), r0: 300 }); }
  /* el ambiente: casi negro; al final, se apaga también */
  const amb = A.AMB.map(v => v * (1 - .7 * seg(t, S.END - 2.2, S.END - .4)));
  pilMapaAV(amb, luces, sombras);
  /* la luz de la llama en los píxeles de cada uno, por el lado que la mira */
  for (const Pj of PIL_PJ_AV) for (const L of lucesPj) pilLuzPjAV(Pj, L);
  /* la Copia a contraluz: los cantos del plástico encendidos por el frío de detrás */
  if (COP && COP.w) { const aC = (.4 + .6 * seg(t, T.frio[0] - .2, T.frio[0] + .8)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
    const u = Math.max(.7, COP.w / 70); ctx.strokeStyle = `rgba(120,150,210,${.5 * aC})`; ctx.lineWidth = 2.4 * u; ctx.strokeRect(COP.x + u, COP.y + u, COP.w - 2 * u, COP.h - 2 * u);
    ctx.strokeStyle = `rgba(230,240,255,${.75 * aC})`; ctx.lineWidth = .8 * u; ctx.strokeRect(COP.x + .5 * u, COP.y + .5 * u, COP.w - u, COP.h - u);
    const sh = (t * .07) % 1; ctx.fillStyle = `rgba(210,226,255,${.1 * aC})`; ctx.beginPath(); ctx.moveTo(COP.x + COP.w * (.1 + sh * .5), COP.y); ctx.lineTo(COP.x + COP.w * (.22 + sh * .5), COP.y); ctx.lineTo(COP.x + COP.w * (.02 + sh * .5), COP.y + COP.h); ctx.lineTo(COP.x + COP.w * (-.1 + sh * .5), COP.y + COP.h); ctx.closePath(); ctx.fill(); ctx.restore(); T0(); }
  /* el halo de la llama (y el de su farol) */
  if (pil && VEN && VEN.llama) { const c = pil.col, col = mixc([120, 170, 255], [255, 140, 50], c); pilHaloAV(VEN.llama.x, VEN.llama.y, VEN.R * (3 + 1.6 * c) * pil.k, col, .45 + .2 * c, .85); }
  if (FAR && t >= T.salta) { const pp = FAR.piloto, q = pilPxAV(pp[0], pp[1], pp[2]), s = PS(pp[2]) * U; pilHaloAV(q[0], q[1], 30 * s, [120, 170, 255], .5); }
  lightsComp(0); lightsComp(1);
  /* el rojo del recuerdo */ if (pil && pil.col > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = .18 * pil.col; ctx.fillStyle = 'rgb(255,110,40)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  }
  postFx(t, { tone: [226, 230, 255], vig: .62 });
  /* --- los bocadillos: la y de la cabeza de quien habla --- */
  const cab = (id, x, y, z) => pilPxAV(x, y + (A.CAB[id] ?? 30), z)[1];
  POS.teo = cab('teo', teoX, teoY, A.TEO[1]); POS.rosa = cab('rosa', rosaX, 0, A.ROSA[1]); POS.ramiro = cab('ramiro', ramX, 0, A.RAM[1]); POS.tetera = cab('tetera', tetX, 0, A.TET[1]);
  POS.octavo = VEN ? VEN.Y : (FAR ? pilPxAV(FAR.piloto[0], FAR.piloto[1], FAR.piloto[2])[1] : H * .4); POS.copia = COP && COP.w ? COP.y : H * .3;
  if (P.n === 'cristal') POS.teo = H * .8;
  if (P.n === 'puerta') POS.teo = H * .3;   /* Teo habla fuera de cuadro: el bocadillo, abajo (arriba taparía la puerta) */   /* pegado al cristal: el bocadillo, arriba (le tapa el gorro, no la cara) */
  /* --- fundidos: de negro al empezar; al final, se apaga sobre la luz del farol --- */
  fadeTo('#000', 1 - pilPasoAV(t, S.A + .2, S.A + 2.2));
  if (t > S.END - 1.2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const q = FAR ? pilPxAV(FAR.piloto[0], FAR.piloto[1], FAR.piloto[2]) : [W / 2, H / 2], u = seg(t, S.END - 1.2, S.END - .15), g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], Math.max(4, H * .9 * (1 - u)));
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, `rgba(0,0,0,${.6 * u})`); g.addColorStop(1, `rgba(0,0,0,${Math.min(1, .5 + u)})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); fadeTo('#000', seg(t, S.END - .3, S.END - .02)); } }
