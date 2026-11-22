/* =====================================================================
   DR. NO CONSTA · LA FUENTE y EL CLUB (agente E)
   sceneFuenteDN (DNFUENTE): Almagre, la plaza, las ocho y pico, con sol: la plaza llena de copias grises (un alcalde gris con la banda, una
     Rosa gris, un Teo gris, una Carmen gris…) y tres cajas de ARCHIVO que tiemblan con los de verdad dentro (el alcalde, Teo, Anselmo). Rosa,
     junto a la rueda de la fuente nueva: «La fuente nueva…» «Ábrela.» Gira la llave (la rueda gira, el chorro sube, el abanico moja la plaza
     entera: fuenteTopeDN) y las copias se deshacen una detrás de otra, ¡CHOF!, de la más cercana a la más lejana; las cajas se abren y salen
     los de verdad; «¡Se han ido!». EL BAJÓN: la luz del Gran Escáner pasa otra vez (hazCieloDN) y, de izquierda a derecha, a su paso, caen
     folios secos y se levantan ocho copias nuevas: más que antes. «Imprime más deprisa que la fuente.» … «Pues busca a otro expulsado.»
   sceneBarDN (DNBAR): el Bar Tequila por dentro (barMQ, «el club»), en blanco y negro con un solo color (el neón del revés, el clavel, los
     vasos). Tequila seca un vaso detrás de la barra; el alcalde y Ramiro en sus taburetes. Tequila narra. Se abre la puerta (la de la pared
     derecha): entra la luz de la mañana y la Copia, chorreando, con el vaso del clavel; tres tacs. «Lagos.» «...Lagos.» (plano y contraplano).
     El inserto de su ficha (fichaPantDN). Salta al taburete de la derecha y deja el clavel en la barra. «¡Bienvenida!» «Somos lo peor de esa
     ciudad.» «Me han copiado.» … EL VASO: Tequila salta a su sitio de servir y lo desliza por toda la barra (por detrás de Ramiro); la Copia lo
     para con la esquina, ¡toc!, y lo devuelve igual, deslizándolo, hasta Tequila: «...Ya.». Entran Rosa y la Tetera. La Tetera pone en la
     barra la copiadora de juguete frente al espejo de bolsillo: se atasca (copiadoraJuguete con jam): salen folios, humo y la luz roja (el
     único color nuevo, pequeño). Todos miran a la Copia. «...Yo soy su original.» … «Yo me atasco.» (plano corto, con su clavel al lado).
   Los instantes de lo que suena son los de SON_DN (65_musica.js, leídos al dibujar, con guarda; si no está, las mismas cuentas desde las
   marcas). Lo de otros módulos (grisDN, cajaArchivoDN, fuenteTopeDN, hazCieloDN, fichaPantDN; barMQ, tequilaMQ, ramiroMQ, alcaldeMQ, copiaMT,
   vasoMT, vasoBarMQ, copiadoraJuguete, espejo) se llama con guarda. Ayudas: las comunes y las de la fuente empiezan por «fue»; las del bar, por
   «club». Todo es función de t; sin ctx.filter; sin luces de capa.
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de SON_DN[escena][clave], o el de reserva. SON_DN se declara después (65_musica.js): solo se lee al dibujar */
const fueSonDN = (esc, k, def) => { let Z = null; try { Z = typeof SON_DN !== 'undefined' ? SON_DN : null; } catch (e) { Z = null; } const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const fueR2DN = v => Math.round(v * 100) / 100;
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara (C[n]: argumentos de cEnc, o un objeto de cámara), con un
   empuje lento hasta el corte siguiente */
function fueCorteDN(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function fueCamDN(t, P, C) { const c0 = C[P.n], c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir, salta } (suave entre cada dos puntos; un salto si cambia la altura) */
function fueRutaDN(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0, salta: false };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]), dy = Math.abs((b[3] ?? 0) - (a[3] ?? 0)) > 5;
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u) + (dy ? Math.sin(u * PI) * 16 : 0), mueve: d > 1, dir: Math.sign(b[1] - a[1]), salta: dy }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0, salta: false }; }
/* LA COPIA ANDANDO A TACS: de A a B ([x, z]) con un paso por cada instante de L (los tacs de la música) → { x, z, anda, fase } */
function fueTacsDN(t, L, A, B) { const q = .55, n = L.length; let f = 0; for (let i = 0; i < n; i++) { if (t >= L[i]) f = i + 1; else { f = i + clamp(1 - (L[i] - t) / q); break; } }
  const u = (typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f) / Math.max(1, n);
  return { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), anda: f > 0 && f < n ? 1 : 0, fase: f }; }
/* un vecino (vecTP) o su reserva (nada) */
const fueVecDN = (put_, t, id, f, x, z, o) => { if (typeof vecTP === 'function') vecTP(put_, t, id, f, x, z, o); };
const fueRamDN = (put_, t, x, z, o) => typeof ramiroMQ === 'function' ? ramiroMQ(put_, t, x, z, o) : typeof ramiroCV === 'function' ? ramiroCV(put_, t, x, z, o) : null;
/* una copia gris: grisDN (10_copias.js) o, de reserva, el vecino tal cual con un velo gris (sin nacer ni mojarse bien: solo aparece y se va) */
function fueGrisDN(put_, t, id, f, x, z, o = {}) { if (typeof grisDN === 'function') return grisDN(put_, t, id, f, x, z, o);
  if (o.nace != null && t < o.nace + .5) return null; if (o.moja != null && t > o.moja + .6) return null;
  fueVecDN(put_, t, id, { ...(f || {}), talk: false }, x, z, { flip: o.flip, noMark: true }); return null; }
/* una caja de ARCHIVO con alguien dentro: cajaArchivoDN (25_cosas.js) o cajaArchivo de «Desde Rejilla» */
function fueCajaDN(t, x, y, z, o = {}) { if (typeof cajaArchivoDN === 'function') return cajaArchivoDN(t, x, y, z, o);
  const ab = o.abre == null ? 0 : clamp((t - o.abre) / .35); if (ab < 1 && typeof cajaArchivo === 'function') cajaArchivo(t, x, y, z, { shake: o.dentro && Math.sin(t * 31) > .55 ? .6 : 0 }); return { boca: [x, y + 52, z] }; }

/* =====================================================================
   LA FUENTE · la plaza llena de copias grises
   Planos: la plaza (las copias, las cajas que tiemblan) · el grupo (Rosa junto a la rueda, Ramiro, Carmen): «La fuente nueva…» · la llave:
   «Ábrela.», Rosa gira la rueda · la fuente: el chorro sube y las primeras copias, ¡CHOF! · más cerca: las demás · las cajas: salen los de
   verdad, «¡Se han ido!» · la plaza entera: LA LUZ OTRA VEZ y las copias nuevas · el grupo: «Imprime más deprisa…» · Ramiro · Rosa.
   ===================================================================== */
/* Los sitios: ROSA, en la rueda de la llave (DNV.PLAZA.llave); RAM y CARMEN a su izquierda (atrás, para que no las tape nada de la plaza).
   GRISES: [id, x, z, f] las que se mojan (se ordenan por la distancia a la fuente: así se deshacen de la más cercana a la más lejana; la
   primera, la del alcalde, al pie de la taza). CAJAS: [id, x, z, x de salida, z de salida, etiqueta]. NUEVAS: [id, x, z] las que nacen con la
   luz, de izquierda a derecha (como pasa la banda) */
const FUE_DN = { HORA: 10, ROSA: [-360, 950], RAM: [-242, 926], CARMEN: [200, 610],
  GRISES: [['prospero', -150, 1200, { sash: true }], ['rosa', 170, 820], ['teo', 380, 800], ['anselmo', -560, 620], ['carmen', 650, 900], ['teo', -900, 800]],
  CAJAS: [['prospero', 40, 700, -10, 680, 'D. PRÓSPERO (ORIGINAL)'], ['teo', 300, 690, 350, 670, 'TEO (ORIGINAL)'], ['anselmo', 480, 630, 420, 600, 'ANSELMO (ORIGINAL)']],
  NUEVAS: [['carmen', -1000, 780], ['teo', -760, 1060], ['prospero', -560, 1110], ['rosa', -150, 1260], ['anselmo', 270, 1150], ['teo', 440, 760], ['carmen', 650, 980], ['rosa', 880, 820]] };
let FUE_T_DN = null;
/* los instantes (SON_DN.DNFUENTE): llave (la rueda empieza a girar: = fuenteTopeDN abre, para que el chorro asome en SON.abre), chof [6] (cada copia:
   = grisDN moja), cajas [3], haz/hazFin, nacen [8] */
function fueTiemposDN() { if (FUE_T_DN) return FUE_T_DN; const S = DNFUENTE, r2 = fueR2DN, G = (k, d) => fueSonDN('DNFUENTE', k, d), HZ = typeof HAZ_DN !== 'undefined' ? HAZ_DN : 3.2;
  const abre = G('abre', r2(S.abre + .5)), llave = G('llave', r2(abre - .4)), chof = G('chof', [0, .53, .98, 1.53, 2.08, 2.68].map(d => r2(S.chof + d))), cajas = G('cajas', [.1, .48, .93].map(d => r2(S.aplauso + d)));
  const haz = G('haz', r2(S.haz + .1)), otra = G('otra', r2(S.otra + .1)), nacen = G('nacen', Array.from({ length: 8 }, (_, i) => r2(otra + i * .32)));
  return FUE_T_DN = { abre, llave, chof, cajas, aplauso: G('aplauso', r2(S.aplauso + .35)), haz, hazFin: G('hazFin', r2(haz + HZ)), nacen }; }
function sceneFuenteDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNFUENTE, T = fueTiemposDN(), Q = FUE_DN;
  const [rsx, rsz] = Q.ROSA, [rmx, rmz] = Q.RAM, [kx, kz] = Q.CARMEN, FU = typeof PZ !== 'undefined' && PZ.FU ? PZ.FU : { x: 0, z: 1000 };
  /* ----- las cámaras ----- */
  const SC = typeof SITIOS_DN !== 'undefined' ? SITIOS_DN.cam : {}, sc = (n, d) => SC[n] || d;
  const C = { plaza: sc('plaza', [0, 1000, .62, -420, 40, -900, -260]), fuente: sc('fuente', [0, 1000, .95, -250, 60, -500, -220]), llave: sc('llave', [-330, 960, 3.2, -70, 60, 200, -120]),
    grupo: [-300, 940, 2.6, -60, 90, 150, -110], medio: [-40, 800, 1.55, -130, 70, -250, -150], cajas: [255, 660, 2.1, -60, 100, 0, -110],
    dos: [-300, 940, 3.6, -55, 110, 400, -100], ram: [-242, 926, 5.6, -34, 130, 520, -85], rosa: [-360, 950, 4.4, -62, 130, 470, -100] };
  const P = fueCorteDN(t, [[S.A, 'medio', 1.05], [S.fuente - .1, 'grupo', 1.03], [S.abrela - .25, 'llave', 1.04], [T.abre + .35, 'fuente', 1.04], [T.chof[2] - .2, 'medio', 1.04],
    [S.aplauso - .1, 'cajas', 1.03], [S.haz - .1, 'fuente', 1.05], [S.deprisa - .12, 'dos', 1.03], [S.expulsado - .12, 'ram', 1.03], [S.otro - .12, 'rosa', 1.05]]);
  camSet(fueCamDN(t, P, C)); fill('#000');
  /* ----- las copias que se mojan: de la más cercana a la fuente a la más lejana, una por cada ¡CHOF! ----- */
  const dist = (x, z) => Math.hypot(x - FU.x, (z - FU.z) / .85), orden = Q.GRISES.map((g, i) => [i, dist(g[1], g[2])]).sort((a, b) => a[1] - b[1]).map(a => a[0]), mojaDe = [];
  orden.forEach((gi, j) => { mojaDe[gi] = T.chof[Math.min(j, T.chof.length - 1)]; });
  /* Rosa: mira la rueda (a su derecha) mientras la gira; luego, a Ramiro. Ramiro, a Rosa. Carmen, contenta al ver salir a los de las cajas */
  const gira = t >= T.llave - .4 && t < T.llave + 1.4, salto = gira ? Math.abs(Math.sin((t - T.llave) * 9)) * 3 : 0;
  const fR = { wide: win(t, T.abre, T.abre + 1.5) || win(t, T.haz, T.haz + 1.6), sad: win(t, S.otro - .3, S.END), happy: win(t, T.aplauso, S.haz) };
  const fRam = { wide: win(t, T.abre + .2, T.abre + 1.8), tired: win(t, S.deprisa - .2, S.deprisaE + .4), sad: win(t, S.expulsado, S.expulsadoE + .4) };
  const fC = { happy: win(t, T.cajas[0], S.haz + .4), wide: win(t, T.haz + .6, T.hazFin + 1) };
  const items = put_ => {
    /* LA FUENTE A TOPE (la rueda la gira ella sola desde `llave`) */
    if (typeof fuenteTopeDN === 'function') fuenteTopeDN(t, put_, { abre: T.llave });
    /* los de verdad */
    fueVecDN(put_, t, 'rosa', fR, rsx, rsz, { flip: gira || win(t, T.llave, T.llave + 2.6), y: salto });
    fueRamDN(put_, t, rmx, rmz, { flip: true, f: fRam });
    fueVecDN(put_, t, 'carmen', fC, kx, kz, { flip: false, y: fC.happy ? Math.abs(Math.sin((t - T.cajas[0]) * 7)) * 6 * (1 - seg(t, S.ido + 1, S.ido + 2)) : 0 });
    /* las cajas de ARCHIVO con los de verdad dentro: tiemblan; en `cajas` se abren y sale cada uno de un salto */
    Q.CAJAS.forEach(([id, x, z, x2, z2, et], i) => { const ab = T.cajas[i] ?? T.cajas[T.cajas.length - 1], k = 1.25, cz = z - 26 * k;
      let R = null; put_(cz, () => { R = fueCajaDN(t, x, 0, z, { dentro: t < ab, abre: ab, k, etiqueta: et, quien: id }); });
      if (t >= ab + .1) { const u = seg(t, ab + .1, ab + .7), xx = lerp(x, x2, sm(u)), zz = lerp(z + 1, z2, sm(u)), yy = 34 * (1 - u) + Math.sin(u * PI) * 24, f = id === 'prospero' ? { sash: true, happy: t > ab + .7 } : { happy: t > ab + .7 };
        fueVecDN(put_, t, id, f, xx, zz, { y: yy, flip: x2 < x }); } });
    /* LAS COPIAS GRISES: quietas, de guardia, hasta que les llega el agua (¡CHOF!) y se quedan en un folio mojado */
    Q.GRISES.forEach(([id, x, z, f], i) => fueGrisDN(put_, t, id, f || {}, x, z, { flip: x < FU.x, moja: mojaDe[i] }));
    /* LAS NUEVAS: caen folios secos a su paso y se levantan (más que antes) */
    if (t >= T.nacen[0] - 1) Q.NUEVAS.forEach(([id, x, z], i) => fueGrisDN(put_, t, id, id === 'prospero' ? { sash: true } : {}, x, z, { flip: x < FU.x, nace: T.nacen[i] ?? T.nacen[T.nacen.length - 1] }));
    /* ¡CHOF! sobre cada una */
    put_(-300, () => { if (typeof ono !== 'function') return; Q.GRISES.forEach(([, x, z], i) => { const m = mojaDe[i]; if (t >= m && t < m + .6) ono('¡CHOF!', t, m, x, 95, z - 4, '#cfe8ff', .6); }); });
  };
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: Q.HORA, local: { estado: 'vacio' }, puesto: true, items });
  else if (typeof plazaMT === 'function') plazaMT(t, { dia: 'martes', items });
  /* LA LUZ DEL ESCÁNER, otra vez */
  if (t >= T.haz && t < T.hazFin + .2 && typeof hazCieloDN === 'function') hazCieloDN(t, seg(t, T.haz, T.hazFin), {});
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.plaza : { tone: [255, 250, 240], vig: .38 });
  POS.rosa = H; POS.ramiro = H; POS.carmen = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); fadeTo('#000', seg(t, S.END - .9, S.END - .06)); }

/* =====================================================================
   EL CLUB · el Bar Tequila por dentro, donde siempre son las diez de la noche
   Planos: el bar (Tequila seca un vaso; el alcalde y Ramiro en sus taburetes) · la barra (Tequila narra) · Tequila («Y entró la última…») ·
   LA PUERTA: se abre, la luz de la mañana, la Copia chorreando con el clavel (tres tacs) · la Copia («Lagos.») · Ramiro («...Lagos.») · el
   inserto de la ficha (debajo, ella salta al taburete y deja el clavel en la barra) · el alcalde («¡Bienvenida!») · Tequila («Somos lo
   peor…») · la Copia · Ramiro · los dos · LA BARRA: Tequila desliza el vaso; ella lo para y lo devuelve · Tequila («...Ya.») · la puerta: Rosa
   y la Tetera · ellas dos · Tetera · Ramiro · EL JUGUETE: la copiadora frente al espejo, en la barra: se atasca · la Tetera · todos miran a la
   Copia · la Copia · Ramiro · la Copia · la Tetera · la Copia, con su clavel: «Yo me atasco.»
   ===================================================================== */
/* Los sitios (de DNV.BAR y BAR_MQ.dentro, movidos para la cámara):
   · TEQ: Tequila detrás de la barra (y = tarima + 12, como en «Panorama»); TEQV: adonde salta para servir (entre el alcalde y Ramiro: por
     detrás del alcalde no se le vería). VASO: el de agua con gas, en la barra (z), de dónde sale y dónde lo para la Copia.
   · RAM, ALC: los taburetes de en medio y de la izquierda. COPIA: el de la derecha (sentada, se asoma por encima de la barra; de pie no
     llega). PUERTA: la de la calle, en la pared derecha (x 560, z 300…420, 236 de alto). La Copia entra por ella (COP0) y da tres tacs hasta
     COP1 («Lagos.»); luego va al taburete (COP2 → COPIA, de un salto). CLAVEL: donde deja el vaso del clavel (en la barra, a su derecha).
   · ROSA y TETERA: entran por la puerta y se quedan a la derecha (ROSA0/TET0 → ROSA, TET1); para el juguete, la Tetera se acerca al final de la
     barra (TET2). JUGUETE y ESPEJO: en la barra, al final, a la derecha del clavel (DNV.BAR los tenía en medio, detrás de la Copia: ahí no se
     verían) */
const CLUB_DN = { TEQ: [40, 790], TEQV: -85, ALZA: 12, VASO: { z: 690, y: 100, de: -70, para: 94 }, RAM: [-20, 640], ALC: [-170, 640], COPIA: [130, 640], ASIENTO: 62,
  PUERTA: { x: 560, z0: 600, z1: 720, alto: 236 }, COP0: [566, 662], COP1: [400, 590], COP2: [176, 604], CLAVEL: [178, 100, 692],
  ROSA0: [530, 672], ROSA: [400, 526], TET0: [536, 650], TET1: [462, 556], TET2: [244, 600], TET3: [462, 560], JUGUETE: [208, 100, 696], ESPEJO: [246, 110, 696],
  CLAVEL_O: { nivel: .8, mustio: .36, lado: 1, petalos: 3, tallo: .8 } };
let CLUB_T_DN = null;
/* los instantes (SON_DN.DNBAR): entra (la puerta), tacs [3], gotas [5], papel, papelSello, vaso, para, devuelve, vuelve, rosa, juguete, atasco, mira */
function clubTiemposDN() { if (CLUB_T_DN) return CLUB_T_DN; const S = DNBAR, r2 = fueR2DN, G = (k, d) => fueSonDN('DNBAR', k, d);
  const entra = G('entra', r2(S.entra + .3)), tacs = G('tacs', [0, .6, 1.2].map(d => r2(entra + .2 + d))), vaso = G('vaso', r2(S.vaso + .4)), devuelve = G('devuelve', r2(S.devuelve + .3)), juguete = G('juguete', r2(S.juguete + .3));
  return CLUB_T_DN = { entra, tacs, gotas: G('gotas', [.9, 1.5, 2.3, 3.4, 4.6].map(d => r2(S.entra + d))), papel: G('papel', S.papel), papelSello: G('papelSello', r2(S.papel + .7)),
    vaso, para: G('para', r2(vaso + 1.4)), devuelve, vuelve: G('vuelve', r2(devuelve + 1.2)), rosa: G('rosa', r2(S.rosa + .2)), juguete, atasco: G('atasco', r2(juguete + .6)), mira: G('mira', r2(S.mira + .1)) }; }
/* el vaso del clavel (vasoMT, el de las películas anteriores, dos días después) */
function clubClavelDN(x, y, z, o = {}) { if (typeof vasoMT === 'function') return vasoMT(x, y, z, { ...CLUB_DN.CLAVEL_O, t: T_TP, ...o }); return null; }
/* LA PUERTA DE LA CALLE abierta (ab 0…1): por el hueco entra la mañana (blanca: el bar es en blanco y negro) y se tiende en el suelo. En el
   gris (dentro de los items, detrás de quien entra) */
function clubPuertaDN(ab) { if (ab <= .01) return; const D = CLUB_DN.PUERTA, x = D.x - 1, h = D.alto, z0 = D.z0, z1 = D.z1;
  if (z1 - CAM.z < 20) return; const q = (px, py, pz) => PJ(px, -py, pz);
  ctx.save();
  /* el hueco: la calle, muy clara */
  const a = q(x, 0, z0), b = q(x, 0, z1), c = q(x, h, z1), d = q(x, h, z0); ctx.fillStyle = `rgba(236,238,240,${.92 * ab})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill();
  /* la hoja de la puerta, abierta hacia dentro sobre su bisagra del fondo (así no tapa el hueco desde la sala) */
  const e = q(x - 110 * ab, 0, z1 + 30 * ab), f = q(x - 110 * ab, h, z1 + 30 * ab); ctx.fillStyle = 'rgb(26,22,20)'; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.fill();
  /* la luz en el suelo: un trapecio que se abre hacia la sala y se apaga */
  const L = [[x, 0, z0], [x, 0, z1], [x - 260, 0, z1 - 60], [x - 300, 0, z0 - 120]].map(p => q(...p)), g = ctx.createLinearGradient(L[0][0], 0, L[2][0], 0);
  g.addColorStop(0, `rgba(236,238,240,${.36 * ab})`); g.addColorStop(1, 'rgba(236,238,240,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]); for (const p of L.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
  ctx.restore(); }
/* LAS GOTAS que le caen a la Copia (chorrea): en cada instante de L, una gota que cae de su canto de abajo al suelo; y el rastro mojado */
function clubGotasDN(t, L, x, y, z) { if (z - CAM.z < 20) return; const s = PS(z);
  for (const t0 of L) { const u = (t - t0) / .32; if (u < 0 || u > 1.5) continue; const dx = (hsh(t0 * 10, 3) - .5) * 40;
    if (u <= 1) { const p = PJ(x + dx, -(y + 2) * (1 - u * u), z - 1); ctx.fillStyle = 'rgba(214,226,240,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], Math.max(1 / U, 1.2 * s), Math.max(1.6 / U, 2.2 * s), 0, 0, TAU); ctx.fill(); }
    else { const p = PJ(x + dx, 0, z - 1), r = (u - 1) * 2; ctx.strokeStyle = `rgba(224,232,244,${.7 * (1 - r)})`; ctx.lineWidth = Math.max(.8 / U, .5 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (2 + r * 9) * s, (.7 + r * 3) * s, 0, 0, TAU); ctx.stroke(); } } }
/* EL CHARCO que va dejando (desde que entra): manchas claras en el suelo, por donde ha pasado */
function clubCharcosDN(t, t0, pts) { if (t < t0) return; ctx.save(); pts.forEach(([x, z, d], i) => { if (t < t0 + d || z - CAM.z < 20) return; const s = PS(z), p = PJ(x, 0, z), g = clamp((t - t0 - d) / .5);
  ctx.fillStyle = `rgba(200,208,220,${.16 * g})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (12 + 6 * hsh(i, 5)) * s * g, (3.4 + 1.5 * hsh(i, 6)) * s * g, 0, 0, TAU); ctx.fill(); }); ctx.restore(); }
/* LA COPIADORA DE JUGUETE (copiadoraJuguete de «Desde Rejilla»: sin su scan de luz de capa; la raya del escáner va pintada aquí) y su luz roja */
function clubJugueteDN(t, T, a) { const [x, y, z] = CLUB_DN.JUGUETE, u = sm(seg(t, T.juguete - .45, T.juguete - .05)), yy = y + 10 * (1 - u), al = a * clamp(u * 3);
  if (al <= .01 || z - CAM.z < 20) return; const jam = seg(t, T.juguete, T.atasco), s = PS(z);
  ctx.save(); ctx.globalAlpha = al;
  if (typeof copiadoraJuguete === 'function') copiadoraJuguete(t, x, yy, z, { jam });
  else { const p = PJ(x, -yy, z); ctx.fillStyle = 'rgb(220,220,216)'; ctx.fillRect(p[0] - 16 * s, p[1] - 14 * s, 32 * s, 14 * s); }
  /* la raya del escáner, de lado a lado, mientras copia */
  if (t >= T.juguete && t < T.atasco) { const p = PJ(x, -yy, z), w = ((t - T.juguete) * 3.3) % 1; ctx.fillStyle = 'rgba(240,250,255,.95)'; ctx.fillRect(p[0] - 16 * s + w * 30 * s, p[1] - 17 * s, 2 * s, 3.4 * s); }
  ctx.restore(); }
/* la lucecita del atasco, en color (en el gris sale gris: aquí se repinta roja y parpadea) */
function clubJugueteLuzDN(t, T) { if (t < T.atasco) return; const [x, y, z] = CLUB_DN.JUGUETE; if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z), on = Math.floor((t - T.atasco) * 4) % 2 === 0 ? 1 : .45;
  ctx.save(); ctx.fillStyle = `rgba(232,44,52,${on})`; ctx.fillRect(p[0] + 9 * s, p[1] - 11 * s, 4 * s, 3 * s); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,60,60,${.18 * on})`; ctx.beginPath(); ctx.arc(p[0] + 11 * s, p[1] - 9.5 * s, 6 * s, 0, TAU); ctx.fill(); ctx.restore(); }
function sceneBarDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNBAR, T = clubTiemposDN(), Q = CLUB_DN, V = Q.VASO, AS = Q.ASIENTO;
  const ty = (typeof BAR_MQ !== 'undefined' ? BAR_MQ.dentro.tarima : 72) + Q.ALZA, [, tz] = Q.TEQ, [rx, rz] = Q.RAM, [ax, az] = Q.ALC, [cx, cz] = Q.COPIA;
  /* ----- LA COPIA: entra por la puerta con tres tacs; «Lagos.»; va al taburete y sube de un salto; deja el clavel en la barra; para el vaso
     con la esquina y lo devuelve ----- */
  const dentroC = t >= T.entra + .05, sube0 = T.papel + .25, sube1 = T.papel + 1.2, CT = fueTacsDN(t, T.tacs, Q.COP0, Q.COP1);
  const ruta = fueRutaDN(t, [[sube0, Q.COP1[0], Q.COP1[1], 0], [sube1 - .45, Q.COP2[0], Q.COP2[1], 0], [sube1, cx, cz, AS]]);
  const enTab = t >= sube1, cPos = t < sube0 ? { x: CT.x, z: CT.z, y: 0 } : ruta;
  const dejaClavel = T.papel + 1.35, clavelEnBarra = t >= dejaClavel;
  const para = seg(t, T.para - .55, T.para + .55), dev = seg(t, T.devuelve - .55, T.devuelve + .55), hasta = [V.para + 5, V.y + 7, cz];
  const mojada = 1 - .5 * seg(t, T.entra + 4, S.END);
  const cO = { y: cPos.y, mojada, ...(t < sube0 ? { anda: CT.anda, fase: CT.fase } : { anda: ruta.mueve && !ruta.salta ? 1 : 0, fase: (t - sube0) / .55 }),
    ...(para > 0 && para < 1 ? { endereza: para, hasta } : dev > 0 && dev < 1 ? { endereza: dev, hasta } : {}) };
  /* ----- TEQUILA: seca un vaso; salta a TEQV para servir, desliza el vaso, lo recibe de vuelta («...Ya.») y vuelve a su sitio ----- */
  const ida = [T.vaso - 2.0, T.vaso - 1.25], vuelta = [T.rosa + .3, T.rosa + 1.05], teqX = t < ida[1] ? lerp(Q.TEQ[0], Q.TEQV, sm(seg(t, ...ida))) : t < vuelta[0] ? Q.TEQV : lerp(Q.TEQV, Q.TEQ[0], sm(seg(t, ...vuelta)));
  const salta = win(t, ...ida) || win(t, ...vuelta), desl = sm(seg(t, T.vaso - .35, T.vaso)) * (1 - sm(seg(t, T.vaso + .3, T.vaso + .8))), recibe = sm(seg(t, T.vuelve - .3, T.vuelve)) * (1 - sm(seg(t, T.vuelve + .5, T.vuelve + 1.2)));
  const narra = win(t, S.narra1 - .1, S.narra1E + .1) || win(t, S.narra2 - .1, S.narra2E + .1), miraC = t >= T.mira - .2;
  const teqF = { ...(narra ? { talk: false } : {}), happy: win(t, S.peor - .1, S.peorE + .3), sad: win(t, S.ya - .1, S.yaE + .6), wide: win(t, T.entra, T.entra + 1.4) || win(t, T.para, T.para + .8) };
  const teqO = salta ? { y: ty, anda: 1, flip: t < ida[1] ? false : true, delantal: true }
    : desl > .01 || recibe > .01 ? { y: ty, desliza: Math.max(desl, recibe), delantal: true, flip: true }
    : t >= ida[1] && t < vuelta[0] ? { y: ty, erguido: true, delantal: true, flip: true } : { y: ty, seca: miraC ? 0 : 1, ...(miraC ? { erguido: true } : {}), delantal: true, flip: miraC };
  /* ----- EL VASO: sale de las manos de Tequila, se desliza por toda la barra (por detrás de Ramiro) y lo para la Copia; lo devuelve igual ----- */
  const hayVaso = t >= T.vaso - .35 && t < T.rosa, vasoO = t < T.devuelve ? { desliza: { t0: T.vaso, de: [V.de, V.y, V.z], a: [V.para, V.y, V.z], dur: Math.max(.6, T.para - T.vaso) } }
    : { desliza: { t0: T.devuelve, de: [V.para, V.y, V.z], a: [V.de + 4, V.y, V.z], dur: Math.max(.6, T.vuelve - T.devuelve) } };
  /* ----- ROSA y LA TETERA: entran por la puerta; la Tetera se acerca a la barra con la copiadora ----- */
  const hayRT = t >= T.rosa + .1, rR = fueRutaDN(t, [[T.rosa + .15, ...Q.ROSA0], [T.rosa + 1.6, ...Q.ROSA]]), tR = fueRutaDN(t, [[T.rosa + .45, ...Q.TET0], [T.rosa + 1.9, ...Q.TET1], [S.sucopia - .1, ...Q.TET1], [T.juguete - .5, ...Q.TET2], [T.mira + .2, ...Q.TET2], [T.mira + 1.5, ...Q.TET3]]);
  const anda = (R, per = .26) => R.mueve && typeof andarTP === 'function' ? andarTP(t, per) : {};
  /* ----- LOS PLANOS ----- */
  const BC = typeof BAR_MQ !== 'undefined' ? BAR_MQ.cam : {}, bc = (n, d) => BC[n] || d, SC = typeof SITIOS_DN !== 'undefined' ? SITIOS_DN.cam : {};
  const C = { general: bc('general', [-30, 900, 2.1, -140, 30, -100, -130]), barra: bc('barra', [0, 720, 3.4, -118, 110, 150, -125]), tequila: [60, 760, 3.8, -110, 60, 300, -122],
    ramiro: [rx, rz, 8.4, -84, 60, 400, -100], alcalde: [-160, 640, 3.6, -140, 40, 250, -150], copia: [cx + 18, cz, 5.8, -94, 60, 330, -106], dos: [75, 650, 4.4, -96, 70, 260, -110],
    vasoL: [-30, 700, 3.4, -116, 100, 150, -122], vasoC: [V.para + 4, V.z, 8, -104, 70, 470, -114], puerta: cEncXCB(470, 660, 2.6, -80, 60, 250, 0, -110), copiaP: cEncXCB(Q.COP1[0], Q.COP1[1], 5.0, -36, 110, Q.COP1[0] - 70, 230, -80),
    rosas: [150, 900, 1.6, -140, 20, -500, -140], ellas: cEncXCB(450, 545, 3.4, -60, 90, 400, 100, -105), juguete: [Q.JUGUETE[0] + 56, Q.JUGUETE[2], 8.5, -108, 40, 480, -112],
    tetjug: [215, 650, 4.2, -85, 0, 250, -100], mira: bc('lleno', [-20, 900, 1.6, -140, 20, -500, -140]), cierre: [cx + 26, cz, 7.2, -94, 70, 400, -104] };
  const tPap = T.papel - .05;
  const P = fueCorteDN(t, [[S.A, 'general', 1.06], [S.narra1 + 3.0, 'barra', 1.04], [S.narra2 - .1, 'tequila', 1.05], [T.entra - .4, 'puerta', 1.04], [S.lagos - .1, 'copiaP', 1.03], [S.lagos2 - .1, 'ramiro', 1.04],
    [tPap, 'general', 1.02], [S.bienvenida - .1, 'alcalde', 1.03], [S.peor - .1, 'tequila', 1.04], [S.copiado - .1, 'copia', 1.03], [S.sesiente - .1, 'ramiro', 1.03], [S.duele - .1, 'dos', 1.04],
    [T.vaso - .6, 'vasoL', 1.02], [T.para - .5, 'vasoC', 1.03], [T.para + 1.0, 'vasoL', 1.07], [S.rosa - .05, 'puerta', 1.03], [S.pueblo - .1, 'rosas', 1.03], [S.obedece - .1, 'ellas', 1.03], [S.sucopia - .1, 'ramiro', 1.03],
    [T.juguete - .6, 'juguete', 1.04], [S.regla1 - .1, 'tetjug', 1.06], [T.mira - .1, 'mira', 1.05], [S.original - .1, 'copia', 1.04], [S.atascarte - .1, 'ramiro', 1.03], [S.luego - .1, 'copia', 1.03],
    [S.nolose - .1, 'ellas', 1.03], [S.noloseE + .2, 'cierre', 1.07]]);
  camSet(fueCamDN(t, P, C)); fill('#000');
  /* las caras: Ramiro, al ver entrar a la Copia; el alcalde, contento; todos miran a la Copia desde `mira` */
  const ramF = { wide: win(t, T.entra + .3, S.lagos2) || win(t, T.atasco, T.atasco + 1.2) }, alcF = { happy: win(t, S.bienvenida - .2, S.peorE + .5), wide: win(t, T.atasco, T.atasco + 1.2) };
  const cajaRam = [rx - 15, rx + 15, AS - 2, AS + 50, rz], cajaCop = [cx - 28, cx + 28, AS - 1, AS + 58, cz];
  barMQ(t, { neon: 1,
    items: put_ => {
      /* la puerta abierta (detrás de quien entra), el charco de la Copia */
      const ab = sm(seg(t, T.entra - .1, T.entra + .35)) * (1 - sm(seg(t, T.tacs[2] + .6, T.tacs[2] + 1.2))) + sm(seg(t, T.rosa - .1, T.rosa + .35)) * (1 - sm(seg(t, T.rosa + 2.0, T.rosa + 2.6)));
      put_(Q.PUERTA.z1 + 20, () => clubPuertaDN(ab));
      put_(Q.PUERTA.z1 + 19, () => clubCharcosDN(t, T.entra, [[Q.COP0[0], Q.COP0[1], .3], [490, 640, 1.0], [446, 614, 1.6], [Q.COP1[0], Q.COP1[1], 2.1], [300, 600, 5.5], [210, 602, 5.9]]));
      /* Tequila detrás de la barra */
      if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, teqF, teqX, tz, teqO);
      /* Ramiro y el alcalde en sus taburetes */
      fueRamDN(put_, t, rx, rz, { taburete: true, flip: false, f: ramF });
      if (typeof alcaldeMQ === 'function') alcaldeMQ(put_, t, alcF, ax, az, { y: AS, flip: false }); else fueVecDN(put_, t, 'prospero', { sash: true, ...alcF }, ax, az, { y: AS });
      /* la Copia (y el clavel en la mano hasta que lo deja en la barra) */
      if (dentroC && typeof copiaMT === 'function') { copiaMT(put_, t, cPos.x, cPos.z, cO);
        if (!clavelEnBarra) put_(cPos.z - 3, () => clubClavelDN(cPos.x - 18, cPos.y + 14, cPos.z - 3, {}));
        if (!enTab) put_(cPos.z - 1, () => clubGotasDN(t, T.gotas, cPos.x, cPos.y, cPos.z)); }
      if (clavelEnBarra) put_(Q.CLAVEL[2], () => clubClavelDN(...Q.CLAVEL, {}));
      /* Rosa y la Tetera */
      if (hayRT) { fueVecDN(put_, t, 'rosa', { ...anda(rR), wide: win(t, T.atasco, T.atasco + 1.4) }, rR.x, rR.z, { flip: true });
        fueVecDN(put_, t, 'tetera', { ...anda(tR, .22), sad: win(t, S.nolose - .1, S.END) }, tR.x, tR.z, { flip: true }); }
      /* la copiadora de juguete y el espejo de bolsillo, en la barra */
      if (t >= T.juguete - .5) put_(Q.JUGUETE[2], () => { if (typeof espejo === 'function') espejo(t, ...Q.ESPEJO, 1, 0); clubJugueteDN(t, T, 1); });
    },
    /* EN COLOR: el vaso que va y viene (por detrás de Ramiro y de la Copia), el clavel, el vaso que seca Tequila y la lucecita del atasco */
    color: () => {
      if (hayVaso && typeof vasoBarMQ === 'function') { const clip = [cajaRam].concat(enTab ? [cajaCop] : []); const f = () => vasoBarMQ(0, V.y, V.z, { ...vasoO, gas: true, t });
        if (typeof bar6SinMQ === 'function') bar6SinMQ(clip, V.z, f); else f(); }
      if (dentroC) { if (clavelEnBarra) clubClavelDN(...Q.CLAVEL, {}); else clubClavelDN(cPos.x - 18, cPos.y + 14, cPos.z - 3, {}); }
      if (typeof tequilaMQ === 'function' && !salta && desl <= .01 && recibe <= .01) { const f = () => tequilaMQ((z, g) => g(), t, teqF, teqX, tz, { ...teqO, capa: 'color', enColor: ['vaso'], noMark: true });
        if (typeof bar6SinMQ === 'function') bar6SinMQ([cajaRam].concat(enTab ? [cajaCop] : []), tz, f); else f(); }
      if (t >= T.juguete - .5) clubJugueteLuzDN(t, T);
    } });
  postFx(t, typeof BAR_MQ !== 'undefined' ? BAR_MQ.tono : { tone: [232, 232, 232], vig: .8 });
  /* EL INSERTO: su ficha, DUPLICADO · EXPULSADA (y el sello que cae) */
  if (t >= T.papel && t < S.bienvenida - .05 && typeof fichaPantDN === 'function') fichaPantDN(t, { t0: T.papel, sello: T.papelSello, velo: .55, a: 1 - seg(t, S.bienvenida - .45, S.bienvenida - .08) });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); fadeTo('#000', seg(t, S.END - 1.1, S.END - .05)); }
