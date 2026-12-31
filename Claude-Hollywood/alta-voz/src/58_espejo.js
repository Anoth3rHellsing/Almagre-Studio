/* =====================================================================
   ALTA VOZ · EL ESPEJO (la plaza, 12:00) · agente E2
   sceneEspejoAV (AVESP): la Plaza Mayor a mediodía (plazaMQ a las doce: sol alto, sombras cortas). Por detrás de la esquina del Ayuntamiento
     siguen llegando RAMIROS GRISES DE ATAQUE (ramiroGrisAV), uno a uno, a saltos, y forman en filas a la derecha, mirando al pueblo; por el
     cielo, lejos, pasa el barrido.
     · LA TETERA levanta su espejo de bolsillo, el de «Desde Rejilla»: «Todas se atascan si se ven en un espejo, cielo.»
     · SALEN: la puerta de Don Caudal se abre y TODO ALMAGRE sale de la bóveda, por orden alfabético (Beige los cuenta con su lista), cada uno
       con un espejo, y forma en fila. La marcha de A.L.M.A. empieza con la caja.
     · LOS CINCO ESPEJOS, uno por golpe de la marcha (SON_AV.AVESP.espejos): Tequila tira del mantel y destapa EL DEL BAR (Fermín sujeta la
       otra punta) · Don Próspero alza EL DE LA BARBERÍA · Paz abre SU POLVERA (Artabán se asoma) · Valeria abre en abanico SUS CUCHARAS · Titular
       y Portada levantan EL RETROVISOR de su camión. Y los de todos: polveras, cucharas, la tapa de cobre de Teo, la bandeja de Rosa.
     · APUNTAN (el coro góspel): plano bajo de la fila contra el cielo; EL BARRIDO cruza el cielo y todos inclinan su espejo hacia él y hacia los
       grises: cinco destellos (brillos) y los rayos que suben → los rayos bailan sobre los grises → las caras (Pipa, Rosa, Teo, la Tetera).
     · LA COPIA se planta delante del espejo del bar (cree que los grises son suyos): «Yo me atasco.» Y se atasca (atascoDN: el pasillo de
       copias, ATASCO DE PAPEL · BANDEJA 2; cuec, cuec, cuec, en cada cuec de C) → todos esperan, conteniendo el aliento.
     · LOS GRISES SIGUEN: el plano de la fila que no se detiene; en SON_AV.AVESP.marcha.corte, CORTE SECO a un gris de cerca que pasa de largo
       con el ojo fijo, la luz le resbala, sin música → los espejos bajan uno a uno → la Copia, sola, atascada para nada → «...¿Por qué no funciona?»
     · DÚPLEX SE DA LA VUELTA (duplexAtrasAV) hasta BANDEJA 2. SU ESCENA: plano corto y contraplano con Ramiro; una nube tapa el sol; el pueblo
       escucha; «La hice yo» (por su bandeja sale despacio el folio con la copia de pato) · los grises en formación, quietos («No tiene a quién
       parecerse») · «...Lo siento.» (una lágrima de tóner; el vals se queda en un acorde).
     · LA COPIA VUELVE EN SÍ (el pasillo se recoge, la esquina le tiembla) y Dúplex rueda hasta ponerse a su lado · «Y el Escáner no ve, querida.
       Obedece.» · «Entonces se rompe.» (la nube se va) · la Tetera: la tinta arde ·
       Teo: «Calor. Algo que quemar. Y aire.» (el triángulo del fuego se dibuja en el aire, un lado por palabra) · Rosa: «En Rejilla llueve
       siempre.» (el cielo hacia Rejilla, negro; un relámpago lejos) · Teo y Rosa se miran y miran hacia el paseo de la Bruma: el plano general
       de la plaza, el ejército gris a un lado, y a lo lejos, por encima de los tejados, el humo del horno. Negro.
   USA (con guarda y respaldo): de K (10_kit.js) espejosAV, duplexAtrasAV, ramiroGrisAV, kitSaltoAV, baronLanzaAV; de C (65_musica.js)
     SON_AV.AVESP (tetera, marcha { a0, compas, corte }, espejos, haz, brillos, atasco, cuecs, pasos, vals, vuelve, serompe, triangulo, trueno,
     horno; ver espTiemposAV); de «Dr. No Consta» atascoDN; de antes plazaMQ, tonoPlazaMQ, vecTP, ramTP, copiaMT, tequilaMQ, espejo (el
     de bolsillo de «Desde Rejilla»), ELENCO.rey (Artabán), ELENCO.hermanaAV (de E1).
   PUBLICA: ESP_AV (los sitios) y espTiemposAV() (los instantes que usa la imagen), por si otra escena vuelve a esta plaza.
   Los bocadillos: POS[who] = la y en pantalla de la cabeza de quien habla. Todo es función de t; sin ctx.filter; lo que se pinta una vez, en ESPX_AV.
   Ayudas: empiezan por «esp» y acaban en AV.
   ===================================================================== */

/* ---------- ayudas ---------- */
/* un instante (o una lista) de SON_AV.AVESP[k], o el de reserva (SON_AV se declara después: solo se lee al dibujar) */
const espSonAV = (k, def) => { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVESP : null; } catch (e) { Z = null; }
  const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const espR2AV = v => Math.round(v * 100) / 100;
/* la y en pantalla (px) de un punto (x, altura h, z): para los bocadillos */
const espCabAV = (x, h, z) => z - CAM.z < 15 ? H : pxFoot(x, h, z)[1];
/* un golpe de luz: sube en `sube` s y se apaga con constante `baja` */
const espPulsoAV = (t, t0, sube = .05, baja = .4) => t < t0 ? 0 : t < t0 + sube ? (t - t0) / sube : Math.exp(-(t - t0 - sube) / baja);
/* una trayectoria por claves [t, x, z] (suave entre una y otra) → [x, z] */
function espRutaAV(K, t) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const a = K[i - 1], b = K[i], u = sm(seg(t, a[0], b[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
  const L = K[K.length - 1]; return [L[1], L[2]]; }
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k } y la cámara con su empuje lento */
function espCorteAV(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 5, k: K[i][2] ?? 1.03, i }; }
function espCamAV(t, P, C) { const c0 = C[P.n] || C.abre, c = typeof c0 === 'function' ? c0(t, P) : cEnc(...c0), k = lerp(1, P.k, sm(seg(t, P.a, P.b)));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* lo que queda muy cerca de la cámara no se pinta (en los planos cortos taparía al que habla) */
const espCercaAV = z => z - CAM.z < 150;

/* =====================================================================
   LOS SITIOS (cm; la cámara mira hacia +z; la fuente en (0, 1000), su pretil delante a z 787 y 50 de alto; el poste del Barón en (470, 610))
   El equipo de A.L.M.A., delante de la fuente; Dúplex detrás, en el centro. BAR: el espejo del bar (centro x, altura, z), con Tequila y Fermín
   a sus lados; COPESP: donde se planta la Copia, a su derecha, mirándolo. CAUDAL y PUERTA: la esquina de la izquierda, por donde sale Almagre.
   ENTRA: por donde llegan los grises (detrás de la esquina del Ayuntamiento); FORM: sus filas, a la derecha.
   GENTE: los que salen de Caudal: [id, x, z, espejo, cara]; su espejo: tipo, k, dx (a qué lado lo sostiene), y (a qué altura, levantado),
   n (las cucharas: cuántas), clave (0…4: uno de los cinco espejos de la marcha), apunta ('cielo' | 'grises')
   ===================================================================== */
const ESP_AV = { TETERA: [-95, 622], RAMIRO: [40, 640], PIPA: [-195, 588], ROSA: [-305, 680], TEO: [-425, 690], LINA: [-560, 660], DUPLEX: [170, 735], COPIA: [238, 642],
  DUPLEX2: [612, 592], SEV: [-130, 792, 50], BAR: [330, 46, 560], TEQ: [262, 570], FER: [408, 606], COPESP: [470, 516], POSTE: [470, 610],
  CAUDAL: [-1660, 930], PUERTA: [-1560, 905], BEIGE: [-1810, 890],
  ENTRA: [3700, 880], FORM: { x0: 860, dx: 150, z0: 800, dz: 105, cols: 6, filas: 4 },
  GENTE: [
    ['prospero', -880, 870, { tipo: 'barberia', k: .85, dx: 50, y: 98, clave: 1, apunta: 'cielo' }, { sash: true }],
    ['clemencia', -990, 918, { tipo: 'polvera', k: 1.1, dx: 30, y: 86, apunta: 'cielo' }],
    ['paz', -1110, 942, { tipo: 'polvera', k: 1.5, dx: 30, y: 64, clave: 2, apunta: 'cielo', rey: true }],
    ['valeria', -770, 784, { tipo: 'cuchara', k: 1.5, dx: 30, y: 72, n: 3, clave: 3, apunta: 'grises' }],
    ['titular', -1300, 825, { tipo: 'retrovisor', k: 1.15, dx: 42, y: 104, clave: 4, apunta: 'cielo' }],
    ['portada', -1222, 838, null],
    ['hortensia', -1390, 962, { tipo: 'barberia', k: .42, dx: 32, y: 88, apunta: 'cielo' }],
    ['tito', -1010, 1022, { tipo: 'cuchara', k: 1.2, dx: 22, y: 70, apunta: 'grises' }],
    ['carmen', -868, 1034, { tipo: 'polvera', k: 1.1, dx: 24, y: 70, apunta: 'cielo' }],
    ['anselmo', -1200, 1032, { tipo: 'espejo', k: .8, dx: 26, y: 70, apunta: 'grises' }],
    ['lola', -700, 970, { tipo: 'barberia', k: .45, dx: 32, y: 84, apunta: 'cielo' }],
    ['ines', -1500, 882, { tipo: 'espejo', k: .8, dx: 24, y: 68, apunta: 'cielo' }],
    ['mateo', -640, 1054, { tipo: 'cuchara', k: 1.1, dx: 22, y: 66, apunta: 'grises' }],
    ['nora', -1330, 1075, { tipo: 'polvera', k: 1, dx: 24, y: 66, apunta: 'cielo' }],
    ['ivan', -940, 1095, { tipo: 'espejo', k: .8, dx: 24, y: 66, apunta: 'grises' }],
    ['lucia', -1110, 1105, { tipo: 'cuchara', k: 1, dx: 20, y: 60, apunta: 'cielo' }],
    ['hermanaAV', -790, 1115, { tipo: 'polvera', k: 1, dx: 22, y: 44, apunta: 'cielo' }]] };

/* ---------- LOS INSTANTES (SON_AV.AVESP con guarda; si no, las cuentas) ----------
   tetera (su motivo) · m0 / cp / corte (la marcha: el compás 0, lo que dura un compás, el corte seco) · coro (la capa grande: el coro góspel)
   · plato (el platillo del compás 8) · esp [5] (los cinco espejos) · haz [de, a] (el barrido cruza el cielo) · apuntan · brillos [5] · atasco ·
   cuecs [7] · pasos [de, a] · vals0 / valsFin · vuelve · serompe · tri [3] (Calor · quemar · aire) · trueno · horno · alza (la Tetera levanta su
   espejo) · copiaVa (la Copia echa a andar hacia el espejo del bar) */
let ESP_T_AV = null;
function espTiemposAV() { if (ESP_T_AV) return ESP_T_AV; const S = AVESP, r2 = espR2AV, G = espSonAV;
  const M = G('marcha', null) || {}, m0 = M.a0 ?? S.salen, cp = M.compas ?? 2, corte = M.corte ?? r2(S.siguen + .8), V = G('vals', null) || {};
  const T = { tetera: G('tetera', r2(S.todasE + .05)), m0, cp, corte, coro: r2(m0 + 6 * cp), plato: r2(m0 + 8 * cp),
    esp: G('espejos', [0, 1.5, 3.0, 4.6, 6.2].map(d => r2(S.espejos + d))), haz: G('haz', [r2(S.apuntan - .4), r2(S.apuntan + 4.2)]), apuntan: S.apuntan,
    brillos: G('brillos', [.6, 1.0, 1.5, 2.1, 2.6].map(d => r2(S.apuntan + d))), atasco: G('atasco', S.atasco),
    cuecs: G('cuecs', [.1, .55, 1.0, 1.4, 1.75, 2.1, 2.45].map(d => r2(S.atasco + d))), pasos: G('pasos', [r2(S.A + .5), S.vuelta]),
    vals0: V.a0 ?? r2(S.vuelta + .3), valsFin: V.fin ?? r2(S.losiento + .4), vuelve: G('vuelve', r2(S.vuelve + .3)),
    serompe: G('serompe', r2(S.serompeE + .05)), tri: G('triangulo', [r2(S.triangulo + .05), r2(S.triangulo + .75), r2(S.triangulo + 1.7)]),
    trueno: G('trueno', r2(S.llueveE + .2)), horno: G('horno', S.miran) };
  T.alza = r2(S.todas + 1.3); T.copiaVa = r2(S.meatasco - 1.55); T.copiaLlega = r2(S.meatasco - .15);
  /* la vuelta de Dúplex: de cara a BANDEJA 2 en 1,9 s; el folio sale con «La hice yo»; la lágrima, con «...Lo siento.» */
  T.gira = [r2(S.vuelta + .1), r2(S.vuelta + 2.0)]; T.folio = r2(S.lahice + .35); T.llora = r2(S.losiento + .25);
  /* los espejos bajan uno a uno después del corte; la nube tapa el sol mientras confiesa */
  T.bajan = r2(corte + 2.1); T.nube = [r2(S.porque - 1.2), r2(S.vuelta + 1.5)];
  return ESP_T_AV = T; }

/* =====================================================================
   LO QUE SE PINTA UNA VEZ (ESPX_AV): la banda del barrido, el mantel del bar
   ===================================================================== */
const ESPX_AV = {};
/* LA BANDA DEL BARRIDO en el cielo: blanca con el filo verdoso de fotocopiadora; de arriba (entera) hacia el horizonte (se desvanece) */
function espBandaTexAV() { if (ESPX_AV.banda) return ESPX_AV.banda; const w = 128, h = 256, c = mk(w, h), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(120,255,170,0)'); gr.addColorStop(.08, 'rgba(140,255,186,.55)'); gr.addColorStop(.2, 'rgba(214,255,230,.7)');
  gr.addColorStop(.5, 'rgba(255,255,250,.95)'); gr.addColorStop(.8, 'rgba(214,255,230,.7)'); gr.addColorStop(.92, 'rgba(140,255,186,.55)'); gr.addColorStop(1, 'rgba(120,255,170,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-in'; const gv = g.createLinearGradient(0, 0, 0, h); gv.addColorStop(0, 'rgba(0,0,0,1)'); gv.addColorStop(.55, 'rgba(0,0,0,.7)'); gv.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gv; g.fillRect(0, 0, w, h); return ESPX_AV.banda = c; }
LOAD_AV.push(['Puliendo los espejos de Almagre…', () => { espBandaTexAV(); }]);

/* =====================================================================
   EL BARRIDO EN EL CIELO: una banda de luz de fotocopiadora que cruza el cielo de derecha a izquierda (viene de Rejilla), lejos, por encima de
   los tejados (por debajo del alero del Ayuntamiento se desvanece). u 0…1 (la travesía) · o.a. Devuelve [x, altura, z] de mundo: un punto de
   la banda en el cielo, para los rayos de los espejos.
   ===================================================================== */
const ESP_ZB_AV = 14000;
/* la geometría de la banda en pantalla (unidades): su centro abajo (cx), arriba y abajo (yTop, yBot) y lo que se inclina (arriba, a la derecha) */
function espBandaGeoAV(u, o = {}) { const zR = ESP_ZB_AV, X = lerp(o.x0 ?? 11000, o.x1 ?? -11000, clamp(u)), sR = PS(zR), cx = (X - CAM.x) * sR + CAM.tx, w = (o.ancho ?? 5200) * sR, yTop = -540, yRoof = PJ(0, -1250, 1800)[1], yBot = Math.min(540, yRoof + 40);
  return { cx, w, yTop, yBot, lean: (o.inclina ?? .3) * Math.max(0, yBot - yTop), xEn(y) { return this.cx + this.lean * (this.yBot - y) / Math.max(1, this.yBot - this.yTop); } }; }
/* un punto de mundo que cae en la banda, arriba en el cielo (para que los rayos de los espejos vayan a ella): a z 4000, bajo (x de la banda, y) */
function espBandaPuntoAV(u, o = {}) { const G = espBandaGeoAV(u, o), y = Math.max(G.yTop + 60, Math.min(-300, G.yBot - 120)), x = G.xEn(y), z = 4000, s = PS(z); return [(x - CAM.tx) / s + CAM.x, -((y - CAM.ty) / s + CAM.y), z]; }
function espBarridoAV(t, u, o = {}) { const A = clamp(o.a ?? 1); if (A < .01) return; const G = espBandaGeoAV(u, o), { cx, w, yTop, yBot, lean } = G, D = yBot - yTop;
  if (D < 40 || Math.max(cx, cx + lean) + w * 2 < -SW / 2 || Math.min(cx, cx + lean) - w * 2 > SW / 2) return;
  const fl = (.9 + .1 * hsh(Math.floor(t * 40), 3)) * (.95 + .05 * Math.sin(t * 97)), tex_ = espBandaTexAV();
  ctx.save(); ctx.transform(1, 0, -lean / D, 1, lean * yBot / D, 0);
  /* el halo ancho (en pantalla), el cuerpo y el núcleo (sumados: sobre el cielo claro, blanco) */
  ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = A * fl * .55; ctx.drawImage(tex_, cx - w * 1.8, yTop, w * 3.6, D);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = A * fl * .75; ctx.drawImage(tex_, cx - w / 2, yTop, w, D); ctx.globalAlpha = A * fl * .85; ctx.drawImage(tex_, cx - w * .14, yTop, w * .28, D);
  /* las rayas del zumbido, que bajan deprisa por la banda */
  ctx.globalAlpha = A * .45; ctx.fillStyle = 'rgba(230,255,240,.6)'; for (let i = 0; i < 9; i++) { const y = yTop + ((i * .137 + t * (1.1 + hsh(i, 4) * .8)) % 1) * D * .85; ctx.fillRect(cx - w * .5, y, w, Math.max(1 / U, 1.6)); }
  ctx.restore(); T0(); }

/* =====================================================================
   LOS ESPEJOS EN LA MANO
   espEstadoAV(e, t, T, X): r (0…1 levantado), y, ang, br (el brillo: el sol al alzarlo, el barrido, su destello propio), hacia (adónde va el rayo)
   e: { tipo, k, dx, y, alza, baja, clave, apunta, ph }. X: lo de este cuadro (hz: cuánto pasa el barrido; banda: su punto en el cielo).
   ===================================================================== */
function espEstadoAV(e, t, T, X) { const ph = e.ph ?? 0, r = sm(seg(t, e.alza - .32, e.alza + .06)) * (1 - sm(seg(t, e.baja, e.baja + .8)));
  const ap = sm(seg(t, T.apuntan - .15, T.apuntan + .5)) * r, dir = e.dx < 0 ? -1 : 1;
  const y = lerp(e.yb ?? Math.max(18, e.y * .45), e.y, r) + Math.sin(t * 2.1 + ph) * 1.1 * r;
  const ang = lerp((e.angB ?? 1.15) * dir, e.ang ?? 0, r) + ap * (e.apunta === 'grises' ? -.12 : -.28) * dir + Math.sin(t * 1.7 + ph) * .04 * r;
  let br = r > .6 ? .8 * espPulsoAV(t, e.alza, .04, .32) : 0;
  br = Math.max(br, ap * X.hz * (.3 + .14 * Math.sin(t * 9 + ph * 3)));
  if (e.clave >= 0 && T.brillos[e.clave] != null) br = Math.max(br, r * (espPulsoAV(t, T.brillos[e.clave], .05, .7) + .25 * X.hz));
  if (e.apunta === 'grises') br = Math.max(br, ap * .3 * clamp((t - T.haz[0]) / 1.2) * (.85 + .15 * Math.sin(t * 7 + ph)));
  const hacia = e.apunta === 'grises' ? [1250 + 320 * Math.sin(t * .63 + ph * 2), 40 + 18 * Math.sin(t * 1.3 + ph), 950 + 90 * Math.sin(t * .41 + ph)] : X.banda;
  return { r, y, ang, br: clamp(br), hacia }; }
/* un rayo de luz reflejada de c a hz (px de pantalla), ancho w, brillo br: el mismo dibujo que el de espejosAV, para las tapas y los de bolsillo */
function espRayoAV(c, hz, w, br) { if (br < .01) return; const L = Math.hypot(hz[0] - c[0], hz[1] - c[1]), an = Math.atan2(hz[1] - c[1], hz[0] - c[0]);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c[0], c[1]); ctx.rotate(an); const g = ctx.createLinearGradient(0, 0, L, 0);
  g.addColorStop(0, `rgba(210,255,226,${.5 * br})`); g.addColorStop(1, 'rgba(210,255,226,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -w * .5); ctx.lineTo(L, -w * 1.4); ctx.lineTo(L, w * 1.4); ctx.lineTo(0, w * .5); ctx.closePath(); ctx.fill();
  ctx.rotate(-an); const rr = w * 1.3, g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, rr); g2.addColorStop(0, `rgba(255,255,255,${.9 * br})`); g2.addColorStop(.35, `rgba(220,255,234,${.5 * br})`); g2.addColorStop(1, 'rgba(220,255,234,0)');
  ctx.fillStyle = g2; ctx.fillRect(-rr, -rr, 2 * rr, 2 * rr); ctx.restore(); T0(); }
/* la tapa de cobre de Teo y la bandeja de Rosa (de la cocina de Brasa y Bruma), pulidas como espejos */
function espUtensilioAV(tipo, x, y, z, k, ang, br, hacia) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang);
  if (tipo === 'tapa') { const r = 13 * s, g = ctx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r); g.addColorStop(0, 'rgb(255,226,190)'); g.addColorStop(.45, 'rgb(226,140,86)'); g.addColorStop(1, 'rgb(150,74,40)');
    ctx.fillStyle = 'rgb(110,54,30)'; ctx.beginPath(); ctx.arc(0, 0, r + 1.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(70,44,30)'; ctx.fillRect(-3 * s, -1.4 * s, 6 * s, 2.8 * s); ctx.fillStyle = 'rgba(255,250,236,.6)'; ctx.beginPath(); ctx.ellipse(-r * .38, -r * .35, r * .3, r * .12, -.6, 0, TAU); ctx.fill(); }
  else { const w = 30 * s, h = 20 * s; ctx.fillStyle = 'rgb(120,124,134)'; ctx.beginPath(); ctx.roundRect(-w / 2 - 1.4 * s, -h / 2 - 1.4 * s, w + 2.8 * s, h + 2.8 * s, 3 * s); ctx.fill();
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, 'rgb(240,244,250)'); g.addColorStop(.5, 'rgb(176,184,198)'); g.addColorStop(1, 'rgb(226,232,240)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 2.4 * s); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.moveTo(-w * .4, -h * .4); ctx.lineTo(-w * .2, -h * .4); ctx.lineTo(-w * .45, h * .3); ctx.lineTo(-w * .6, h * .3); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (br > .01) { const c = toPx(p), hz = toPx(PJ(hacia[0], -hacia[1], hacia[2])); espRayoAV(c, hz, Math.max(4, 14 * s * U), br); } T0(); }
/* un espejo en la mano de alguien en (x, z): el de su tipo (espejosAV de K; el de bolsillo, espejo de «Desde Rejilla»; la tapa, la bandeja) */
function espSostieneAV(put_, t, x, z, e, St) { if (St.r < .01 && e.oculto) return; const X = x + e.dx, Z = z - 2.2;
  if (e.tipo === 'espejo' || e.tipo === 'tapa' || e.tipo === 'bandeja') { put_(Z - .6, () => { if (e.tipo === 'espejo') { if (typeof espejo === 'function') espejo(t, X, St.y, Z, e.k, St.br * .6); const c = toPx(PJ(X, -St.y, Z)), hz = toPx(PJ(St.hacia[0], -St.hacia[1], St.hacia[2])); espRayoAV(c, hz, Math.max(4, 9 * e.k * PS(Z) * U), St.br); }
    else espUtensilioAV(e.tipo, X, St.y, Z, e.k, St.ang, St.br, St.hacia); }); return; }
  if (typeof espejosAV !== 'function') return; const n = e.n || 1;
  for (let i = 0; i < n; i++) { const d = i - (n - 1) / 2; espejosAV(put_, t, X + d * 6.5 * e.k, Z - .05 * i, { tipo: e.tipo, k: e.k, y: St.y + Math.abs(d) * -2.5 * e.k, ang: St.ang + d * .38 * St.r, brilla: d === 0 ? St.br : St.br * .55, hacia: St.br > .01 ? St.hacia : undefined }); } }

/* =====================================================================
   LA GENTE QUE SALE DE CAUDAL (por orden alfabético: Beige los cuenta), cada uno a su sitio, con su espejo
   ===================================================================== */
let ESP_GENTE_AV = null;
function espGentePlanAV(T) { if (ESP_GENTE_AV) return ESP_GENTE_AV; const Q = ESP_AV, [px, pz] = Q.PUERTA, S = AVESP;
  /* por orden alfabético (Beige: «¡Aes, primero!»); los cinco de la marcha, los primeros de su letra */
  const L = Q.GENTE.map(([id, x, z, e, f], i) => ({ id, x, z, e: e ? { ...e } : null, f: f || {}, i })); const orden = L.slice().sort((a, b) => (b.e && b.e.clave != null ? 1 : 0) - (a.e && a.e.clave != null ? 1 : 0) || a.id.localeCompare(b.id));
  orden.forEach((g, k) => { g.sale = espR2AV(T.m0 + .2 + k * .21); const d = Math.hypot(g.x - px, g.z - pz), v = g.id === 'paz' || g.id === 'hermanaAV' ? 190 : 250; g.llega = espR2AV(g.sale + d / v); });
  const portada = L.find(g => g.id === 'portada'), titular = L.find(g => g.id === 'titular'); if (portada && titular) { portada.sale = espR2AV(titular.sale + .12); portada.llega = espR2AV(titular.llega + .12); }
  L.forEach((g, k) => { if (!g.e) return; const e = g.e; e.ph = k * 1.37;
    e.alza = e.clave != null ? T.esp[e.clave] : espR2AV(Math.max(g.llega + .35, T.esp[0] + .5 + hsh(k, 8.1) * 5.6));
    /* bajan después del corte, uno a uno (de la punta de la fila hacia atrás) */
    e.baja = espR2AV(T.bajan + .12 * k + hsh(k, 9.3) * .25); });
  return ESP_GENTE_AV = L; }
function espGenteAV(put_, t, T, X, cab) { const Q = ESP_AV, [px, pz] = Q.PUERTA, S = AVESP, L = espGentePlanAV(T);
  const animo = espAnimoAV(t, T);
  const [cx, cz] = Q.CAUDAL, D = [cx + 36, cz - 14];
  for (const g of L) { if (t < g.sale || !ELENCO[g.id]) continue; const u = clamp((t - g.sale) / (g.llega - g.sale)), x = lerp(D[0], g.x, u), z = lerp(D[1], g.z, u); if (espCercaAV(z)) continue;
    /* salen de dentro de él: por su puerta, pequeños, y crecen al pisar la plaza */
    const anda = u < 1, kk = lerp(.3, 1, sm(clamp((t - g.sale) / .42))), ap = clamp((t - g.sale) / .12), f = { ...g.f, ...animo.cara, ...(anda ? andarTP(t + g.i * .13, .17) : {}) };
    if (typeof vecTP === 'function') vecTP(put_, t, g.id, f, x, z, { flip: anda ? false : animo.mira < 0, noMark: true, a: ap, k: kk, zs: kk < 1 ? cz - 30 : z - .3 });
    if (g.id === 'paz' && ELENCO.rey) { const rx = x + 16, ry = 30 + (anda ? Math.abs(Math.sin(t * 9)) * 2 : 0), zz = z - 3, mira = t >= T.esp[2] - .2 && t < T.esp[2] + 2.5; put_(zz, () => pxDraw('rey', { bufanda: true, blink: blinkAt(t, 61), wide: mira }, rx, ry, zz, { flip: true })); }
    if (g.e) { const St = espEstadoAV(g.e, t, T, X); espSostieneAV(put_, t, x, z, g.e, anda && t < g.e.alza - .4 ? { ...St, r: 0, br: 0, y: g.e.y * .4 } : St); }
    if (g.id === 'portada') { /* el retrovisor lo sujetan los dos: Portada, del brazo */ }
    cab[g.id] = [x, (ALTO[g.id] ?? 70) * .82, z]; } }
/* el ánimo de todos: la cara y hacia dónde miran (+1: a los grises; −1: a Dúplex, que está a su derecha… o detrás) */
function espAnimoAV(t, T) { const S = AVESP;
  if (t < T.coro) return { cara: { blink: blinkAt(t, 5) }, mira: 1 };
  if (t < T.corte) return { cara: { happy: true }, mira: 1 };
  if (t < S.vuelta) return { cara: { wide: t < T.corte + 2.4, sad: t >= T.corte + 2.4 }, mira: 1 };
  if (t < S.serompe) return { cara: { sad: true, blink: blinkAt(t, 17) }, mira: 1 };
  return { cara: { blink: blinkAt(t, 23) }, mira: 1 }; }

/* =====================================================================
   EL EQUIPO (la Tetera, Ramiro, Pipa, Rosa, Teo, Lina, Severino en el pretil), DÚPLEX y LA COPIA
   ===================================================================== */
function espEquipoAV(put_, t, T, X, cab, P) { const Q = ESP_AV, S = AVESP, A = espAnimoAV(t, T), habla = w => hablaTP(w, t);
  const e = (tipo, k, dx, y, alza, apunta, clave, ph, o = {}) => ({ tipo, k, dx, y, alza, baja: espR2AV(T.bajan + ph * .1), apunta, clave: clave ?? -1, ph, ...o });
  /* LA TETERA, con su espejo de bolsillo (el de «Desde Rejilla»): lo levanta con «espejo» */
  { const [x, z] = Q.TETERA; if (!espCercaAV(z)) { const f = { ...A.cara, wide: t > T.corte && t < S.vuelta, happy: (t > T.coro && t < T.corte) || (t >= T.alza && t < T.alza + 1.4) };
      vecTP(put_, t, 'tetera', f, x, z, { noMark: true }); const E = e('espejo', 1.15, 34, 62, T.alza, 'cielo', -1, .4, { yb: 30 }); espSostieneAV(put_, t, x, z, E, espEstadoAV(E, t, T, X)); }
    cab.tetera = [x, 60, z]; }
  /* PIPA, con un espejito de bolsillo; de puntillas mientras esperan */
  { const [x, z] = Q.PIPA, pun = t > S.atasco + 2.3 && t < T.corte ? Math.abs(Math.sin(t * 7)) * 3 : 0; if (!espCercaAV(z)) { const f = { ...A.cara, sad: t >= S.porque - .4 && t < S.serompe, happy: t > T.coro && t < T.corte };
      vecTP(put_, t, 'pipa', f, x, z, { y: pun, noMark: true }); const E = e('espejo', .75, 26, 52, T.esp[1] + .6, 'cielo', -1, 1.1, { yb: 26 }); espSostieneAV(put_, t, x, z, E, espEstadoAV(E, t, T, X)); }
    cab.pipa = [x, 54 + pun, z]; }
  /* ROSA, con una bandeja de la cocina; TEO, con la tapa de cobre */
  { const [x, z] = Q.ROSA, mira = t >= S.miran ? (t < S.miran + 1.6 ? -1 : -1) : 1; if (!espCercaAV(z)) { const f = { ...A.cara, sad: (t >= T.corte + 2.4 && t < S.serompe) || (t >= S.llueve && t < S.miran), happy: t > T.coro && t < T.corte };
      vecTP(put_, t, 'rosa', f, x, z, { flip: t >= S.miran + 1.3, noMark: true }); const E = e('bandeja', 1, 40, 82, T.esp[3] + .5, 'cielo', -1, 2.3, { yb: 40 }); espSostieneAV(put_, t, x, z, E, espEstadoAV(E, t, T, X)); }
    cab.rosa = [x, 78, z]; }
  { const [x, z] = Q.TEO; if (!espCercaAV(z)) { const f = { ...A.cara, happy: t > T.coro && t < T.corte, sad: t >= T.corte + 2.4 && t < S.serompe };
      vecTP(put_, t, 'teo', f, x, z, { flip: t >= S.miran && t < S.miran + 1.3 ? false : t >= S.miran + 1.3, noMark: true }); const E = e('tapa', 1, 42, 80, T.esp[2] + .7, 'grises', -1, 3.1, { yb: 40 }); espSostieneAV(put_, t, x, z, E, espEstadoAV(E, t, T, X)); }
    cab.teo = [x, 78, z]; }
  /* LINA, con su espejo de bolsillo; SEVERINO, en el pretil, también */
  { const [x, z] = Q.LINA; if (!espCercaAV(z)) { vecTP(put_, t, 'linaI', { ...A.cara }, x, z, { noMark: true }); const E = e('espejo', .8, 26, 56, T.esp[0] + 1.1, 'cielo', -1, 4.4, { yb: 28 }); espSostieneAV(put_, t, x, z, E, espEstadoAV(E, t, T, X)); } }
  { const [x, z, y] = Q.SEV; if (!espCercaAV(z)) { vecTP(put_, t, 'severino', { ...A.cara }, x, z, { y, noMark: true }); const E = e('espejo', .8, 28, y + 52, T.esp[4] + .4, 'cielo', -1, 5.2, { yb: y + 26 }); espSostieneAV(put_, t, x, z, E, espEstadoAV(E, t, T, X)); } }
  /* RAMIRO: de pie, mirando a los grises; con «Entonces se rompe», ceño */
  { const [x, z] = Q.RAMIRO; if (!espCercaAV(z)) { const f = ramTP(t, { angry: t >= S.serompe - .2, blink: blinkAt(t, 1) && !(t >= S.serompe - .2) });
      vecTP(put_, t, 'ramiro', f, x, z, { flip: t >= S.vuelta + .6 && t < S.serompe - .2, noMark: true }); }
    cab.ramiro = [x, 36, z]; }
  /* DÚPLEX: de cara (contenta con la marcha; con el corte, muy abierta) hasta que se da la vuelta: BANDEJA 2 */
  { const [x, z] = espRutaAV([[S.vuelve + .2, ...Q.DUPLEX], [S.vuelve + 2.6, ...Q.DUPLEX2]], t), g = sm(seg(t, T.gira[0], T.gira[1])); if (!espCercaAV(z)) {
      if (t < T.gira[0] || typeof duplexAtrasAV !== 'function') vecTP(put_, t, 'duplex', { happy: t > T.coro && t < T.corte, wide: t >= T.corte && t < T.gira[0], blink: blinkAt(t, 37) }, x, z, { noMark: true });
      else duplexAtrasAV(put_, t, x, z, { gira: g, folio: T.folio, llora: T.llora, f: { wide: true } }); }
    cab.duplex = [x, 66, z]; }
  /* LA COPIA (aparte: espCopiaAV) */
  espCopiaAV(put_, t, T, cab); }

/* LA COPIA: con el equipo; echa a andar hacia el espejo del bar (tac, tac); se planta delante, mirándolo; se atasca (atascoDN) hasta que vuelve
   en sí (la esquina le tiembla) */
function espCopiaAV(put_, t, T, cab) { const Q = ESP_AV, S = AVESP, [x0, z0] = Q.COPIA, [x1, z1] = Q.COPESP;
  const u = sm(seg(t, T.copiaVa, T.copiaLlega)), x = lerp(x0, x1, u), z = lerp(z0, z1, u), anda = u > 0 && u < 1, flip = t >= T.copiaVa ? (t < T.copiaLlega ? false : true) : false;
  cab.copia = [x, 50, z]; if (espCercaAV(z)) return;
  /* el atasco: de lleno a .4 (se queda atascada, temblando, mientras confiesan) y a nada cuando vuelve en sí */
  const at = t < T.atasco ? 0 : t < T.corte + 1.5 ? 1 : t < T.vuelve ? lerp(1, .42, sm(seg(t, T.corte + 1.5, T.corte + 4.5))) : .42 * (1 - sm(seg(t, T.vuelve, T.vuelve + 1.6)));
  const vuelta = t >= T.vuelve ? clamp(1 - (t - T.vuelve) / 6) : 0, esq = vuelta > 0 ? (.25 + .3 * Math.abs(Math.sin(t * 11))) * vuelta + .1 : 0;
  const o = { flip, clavel: 1, boli: true, ...(anda ? { anda: 1, fase: (t - T.copiaVa) / .2 } : {}), ...(esq > 0 ? { esquina: esq, vibra: .4 * vuelta } : {}) };
  if (at > .01 && typeof atascoDN === 'function') atascoDN(put_, t, x, z, { ...o, u: at, t0: T.atasco, letrero: at > .3 });
  else if (typeof copiaMT === 'function') copiaMT(put_, t, x, z, o); }

/* EL ESPEJO DEL BAR: tapado con un mantel hasta su golpe (Tequila tira del mantel y Fermín sujeta la otra punta); la Copia, reflejada en él */
function espBarAV(put_, t, T, X, cab) { const Q = ESP_AV, [bx, by, bz] = Q.BAR, S = AVESP, t0 = T.esp[0], A = espAnimoAV(t, T);
  const e = { tipo: 'bar', k: 1, dx: 0, y: by, yb: by - 6, angB: .0, ang: -.05, alza: t0, baja: espR2AV(T.bajan + 1.4), clave: 0, apunta: 'grises', ph: 7.1 };
  const St = espEstadoAV(e, t, T, X); St.y = by + (t >= t0 ? 6 * sm(seg(t, t0, t0 + .25)) : 0) - 7 * sm(seg(t, e.baja, e.baja + .8)); St.ang = -.05 + (t > e.baja ? .08 * sm(seg(t, e.baja, e.baja + .8)) : 0);
  if (!espCercaAV(bz)) {
    /* TEQUILA (de pie, sujeta el canto de la izquierda; antes, la punta del mantel) y FERMÍN (la de la derecha; tiembla un poco) */
    const [tx, tz] = Q.TEQ, [fx, fz] = Q.FER, tira = sm(seg(t, t0 - .12, t0 + .3));
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, { ...(t > T.coro && t < T.corte ? { happy: true } : {}) }, tx - 18 * tira, tz, { flip: true, erguido: true, noMark: true }); else vecTP(put_, t, 'teo', {}, tx, tz, { noMark: true });
    vecTP(put_, t, 'fermin', { ...A.cara, wide: t < t0 + .6 && t > t0 - .3 }, fx + (Math.sin(t * 61) * .8 + Math.sin(t * 37) * .5), fz, { noMark: true });
    if (typeof espejosAV === 'function') espejosAV(put_, t, bx, bz, { tipo: 'bar', k: 1, y: St.y, ang: St.ang, brilla: St.br, hacia: St.br > .01 ? St.hacia : undefined });
    /* LA COPIA, reflejada (desde que se le pone delante): una copia de ella dentro de la luna, mirando hacia fuera, un poco más pequeña */
    if (t >= T.copiaLlega - .6 && typeof copiaMT === 'function') put_(bz - .62, () => { const a = sm(seg(t, T.copiaLlega - .6, T.copiaLlega)), w = 110, h = 64, p0 = toPx(PJ(bx - w / 2 + 3, -(St.y + h / 2 - 3), bz)), p1 = toPx(PJ(bx + w / 2 - 3, -(St.y - h / 2 + 3), bz));
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]); ctx.clip(); T0();
      const L = []; const vib = t >= T.atasco && t < T.vuelve + 1 ? Math.sin(t * 47) * 1.2 : 0; copiaMT((zz, f) => L.push([zz, f]), t, bx + 30 + vib, bz + 60, { flip: false, clavel: 1, boli: true, a: .78 * a, y: St.y - by + 10, shadow: false }); L.sort((q, r) => r[0] - q[0]).forEach(([, f]) => { f(); T0(); });
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(120,150,190,.22)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]); ctx.restore(); T0(); });
    /* EL MANTEL: blanco, de cuadros finos; hasta t0 tapa el espejo; Tequila tira y sale volando hacia la izquierda y cae arrugado */
    put_(bz - .7, () => { const v = clamp((t - t0 + .1) / .55), w = 122, h = 74;
      if (v <= 0) { const p0 = PJ(bx - w / 2, -(St.y + h / 2), bz), s = PS(bz); ctx.save(); ctx.fillStyle = 'rgb(240,236,226)'; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p0[0] + w * s, p0[1]); ctx.lineTo(p0[0] + w * s + 2 * s, p0[1] + (h + 10) * s); ctx.quadraticCurveTo(p0[0] + w * s * .5, p0[1] + (h + 4) * s, p0[0] - 3 * s, p0[1] + (h + 12) * s); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(160,60,60,.35)'; ctx.lineWidth = Math.max(1, .8 * s); for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(p0[0] + i * w / 8 * s, p0[1]); ctx.lineTo(p0[0] + i * w / 8 * s + (i - 4) * .4 * s, p0[1] + (h + 8) * s); ctx.stroke(); }
        ctx.fillStyle = 'rgba(120,110,100,.22)'; for (let i = 0; i < 4; i++) ctx.fillRect(p0[0] + (14 + i * 28) * s, p0[1], 3 * s, (h + 6) * s); ctx.restore(); return; }
      if (v < 1) { const cx = bx - 30 - 148 * v, cy = Math.max(6, St.y + 26 * Math.sin(v * PI) * (1 - v) - (St.y - 6) * v * v), rot = -1.1 * v, sc = 1 - .5 * v, p = PJ(cx, -cy, bz - 1), s = PS(bz) * sc;
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.scale(1, 1 - .6 * v); ctx.fillStyle = 'rgb(240,236,226)'; ctx.beginPath(); ctx.moveTo(-w / 2 * s, -h / 2 * s * (1 - v * .6)); ctx.quadraticCurveTo(0, -h * s * .2, w / 2 * s, -h / 2 * s * (1 - v * .7)); ctx.lineTo(w / 2.4 * s, h / 2 * s); ctx.quadraticCurveTo(0, h * s * (.2 + .3 * v), -w / 2.2 * s, h / 2 * s); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(160,60,60,.3)'; ctx.lineWidth = Math.max(1, .8 * s); for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * w / 8 * s, -h / 2 * s * .8); ctx.quadraticCurveTo(i * w / 9 * s + 6 * s * v, 0, i * w / 8 * s * .9, h / 2 * s); ctx.stroke(); } ctx.restore(); return; }
      /* en el suelo: un montón arrugado, bajo, con sus pliegues */
      const P0 = poly3(Array.from({ length: 14 }, (_, i) => { const an = i / 14 * TAU, rr = 1 + .18 * Math.sin(an * 3 + 1) + .1 * Math.sin(an * 5); return [bx - 178 + Math.cos(an) * 26 * rr, -.4, bz + 44 + Math.sin(an) * 9 * rr]; }));
      if (P0) { ctx.fillStyle = 'rgba(40,30,30,.18)'; ctx.fill(P0); } const c = PJ(bx - 178, -4, bz + 44), s = PS(bz + 44) * .75; ctx.save(); ctx.translate(c[0], c[1]); ctx.fillStyle = 'rgb(236,232,222)';
      ctx.beginPath(); ctx.moveTo(-30 * s, 4 * s); ctx.quadraticCurveTo(-26 * s, -7 * s, -12 * s, -6 * s); ctx.quadraticCurveTo(-4 * s, -12 * s, 6 * s, -7 * s); ctx.quadraticCurveTo(20 * s, -9 * s, 28 * s, 3 * s); ctx.quadraticCurveTo(0, 8 * s, -30 * s, 4 * s); ctx.fill();
      ctx.strokeStyle = 'rgba(160,60,60,.35)'; ctx.lineWidth = Math.max(1, .7 * s); for (const [x0, x1] of [[-20, -10], [-6, 4], [10, 20]]) { ctx.beginPath(); ctx.moveTo(x0 * s, 3 * s); ctx.quadraticCurveTo((x0 + x1) / 2 * s, -6 * s, x1 * s, 2 * s); ctx.stroke(); } ctx.restore(); }); }
  cab.tequila = [Q.TEQ[0], 36, Q.TEQ[1]]; cab.fermin = [Q.FER[0], 50, Q.FER[1]]; }

/* =====================================================================
   LOS RAMIROS GRISES DE ATAQUE: salen de detrás de la esquina del Ayuntamiento uno a uno, a saltos (como un vídeo al que le faltan cuadros),
   y forman en filas a la derecha, de cara al pueblo. Los primeros ya están; los últimos llegan después del corte (los pasos de C acaban en la
   vuelta de Dúplex). Cada uno: { sx, sz (su sitio), sale, llega }
   ===================================================================== */
let ESP_G_AV = null;
function espGrisesPlanAV() { if (ESP_G_AV) return ESP_G_AV; const Q = ESP_AV, F = Q.FORM, [ex, ez] = Q.ENTRA, L = [];
  for (let r = 0; r < F.filas; r++) for (let c = 0; c < F.cols; c++) L.push({ sx: F.x0 + c * F.dx + (r % 2) * F.dx * .5 + (hsh(r * 7 + c, 2.2) - .5) * 14, sz: F.z0 + r * F.dz + (hsh(r * 5 + c, 3.3) - .5) * 10 });
  /* los más lejos de la entrada llegan primero */
  L.sort((a, b) => Math.hypot(b.sx - ex, b.sz - ez) - Math.hypot(a.sx - ex, a.sz - ez));
  const v = 90; L.forEach((g, i) => { g.sale = i < 9 ? -1e9 : espR2AV(AVESP.A - 9.95 + (i - 9) * 1.6); g.llega = i < 9 ? -1e9 : espR2AV(g.sale + Math.hypot(g.sx - ex, g.sz - ez) / v); g.i = i; });
  return ESP_G_AV = L; }
/* dónde está el gris g en t: { x, z, anda, paso, flip, a } o null (aún no ha salido) */
function espGrisEnAV(g, t) { const [ex, ez] = ESP_AV.ENTRA; if (t >= g.llega) return { x: g.sx, z: g.sz, anda: false, paso: 0, flip: true, a: 1 }; if (t < g.sale) return null;
  const s = typeof kitSaltoAV === 'function' ? kitSaltoAV(t, g.sale, 7) : { th: g.sale + Math.floor((t - g.sale) * 7) / 7, j: Math.floor((t - g.sale) * 7) };
  const u = clamp((s.th - g.sale) / (g.llega - g.sale)), x = lerp(ex, g.sx, u), z = lerp(ez, g.sz, u);
  return { x, z, anda: true, paso: s.j % 2, flip: g.sx < ex, a: clamp((t - g.sale) / .5) }; }
function espGrisesAV(put_, t, T, cab) { const L = espGrisesPlanAV(); let n = 0;
  for (const g of L) { const P = espGrisEnAV(g, t); if (!P || espCercaAV(P.z)) continue; n++;
    const hipo = !P.anda && (t + g.i * .53) % 3.7 < .1 ? 1 : 0;
    if (typeof ramiroGrisAV === 'function') ramiroGrisAV(put_, t, P.x, P.z, { p: P.anda ? (P.paso ? 'walk1' : 'walk0') : 'stand', flip: P.flip, a: P.a, eye: 'o', tiembla: hipo });
    else vecTP(put_, t, 'ramiro', { spy: true, feet: true }, P.x, P.z, { flip: P.flip, noMark: true, a: P.a * .6 }); }
  return n; }
/* el gris que pasa de largo en el plano del corte: el que va por la mitad de su camino en el corte */
function espGrisCorteAV(T) { const L = espGrisesPlanAV(); let best = L[L.length - 1], bd = 9; for (const g of L) { if (g.sale > T.corte || g.llega < T.corte + 2) continue; const u = (T.corte + 1 - g.sale) / (g.llega - g.sale), d = Math.abs(u - .55); if (d < bd) { bd = d; best = g; } } return best; }
/* la luz de los espejos que baila sobre los grises (manchas de sol reflejado), desde el barrido hasta que bajan los espejos */
/* o: { x, z, ax, az, y, ay, r, n, a } (dónde bailan: los grises de serie; el equipo, cuando el sol rebota en las caras) */
function espManchasAV(t, T, o = {}) { const k = sm(seg(t, T.haz[0], T.haz[0] + 1.2)) * (1 - sm(seg(t, T.bajan, T.bajan + 1.8))) * (o.a ?? 1); if (k < .01) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < (o.n ?? 11); i++) { const x = (o.x ?? 1250) + (o.ax ?? 420) * Math.sin(t * (.5 + .07 * i) + i * 2.1), z = (o.z ?? 950) + (o.az ?? 150) * Math.sin(t * (.37 + .05 * i) + i), y = (o.y ?? 30) + (o.ay ?? 22) * Math.sin(t * 1.1 + i * 1.7); if (z - CAM.z < 40) continue;
    const p = PJ(x, -y, z), r = ((o.r ?? 58) + 16 * Math.sin(t * 3 + i)) * PS(z), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r), a = .72 * k * (.7 + .3 * Math.sin(t * 6 + i * 3));
    if (o.rayos && i % 2 === 0) { const q = PJ(x - 1500, -(150 + 60 * Math.sin(i * 2.3)), z - 380), gr = ctx.createLinearGradient(q[0], q[1], p[0], p[1]); gr.addColorStop(0, 'rgba(220,255,232,0)'); gr.addColorStop(1, `rgba(240,255,236,${.13 * a})`);
      ctx.fillStyle = gr; const dx = p[0] - q[0], dy = p[1] - q[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w0 = r * .08, w1 = r * .32; ctx.beginPath(); ctx.moveTo(q[0] + nx * w0, q[1] + ny * w0); ctx.lineTo(p[0] + nx * w1, p[1] + ny * w1); ctx.lineTo(p[0] - nx * w1, p[1] - ny * w1); ctx.lineTo(q[0] - nx * w0, q[1] - ny * w0); ctx.closePath(); ctx.fill(); }
    g.addColorStop(0, `rgba(255,255,236,${a})`); g.addColorStop(.4, `rgba(220,255,232,${a * .45})`); g.addColorStop(1, 'rgba(220,255,232,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }
  ctx.restore(); T0(); }

/* =====================================================================
   CAUDAL (su puerta en la esquina; se abre en «salen» y se queda abierta), BEIGE contándolos con su lista y EL BARÓN en su poste
   ===================================================================== */
function espCaudalAV(put_, t, T, cab) { const Q = ESP_AV, [cx, cz] = Q.CAUDAL, ab = t >= T.m0 - .1;
  if (!espCercaAV(cz)) vecTP(put_, t, 'caudal', { open: ab ? 1 : 0, happy: ab && t < T.corte, blink: blinkAt(t, 4) }, cx, cz, { flip: false, k: 1.6, noMark: true });
  const [bx, bz] = Q.BEIGE; if (!espCercaAV(bz)) { const cuenta = t > T.m0 && t < T.m0 + 4.6, f = { blink: blinkAt(t, 11), happy: t > T.coro && t < T.corte, wide: t > T.corte && t < AVESP.vuelta };
    vecTP(put_, t, 'beige', f, bx, bz, { flip: false, noMark: true, y: cuenta ? Math.abs(Math.sin(t * 4.6)) * 1.5 : 0 });
    /* su lista: una tablilla con su pinza; con cada uno que sale, un tic */
    put_(bz - 2, () => { const p = PJ(bx + 30, -64, bz - 2), s = PS(bz); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.12); ctx.fillStyle = 'rgb(150,110,70)'; ctx.fillRect(-9 * s, -12 * s, 18 * s, 24 * s); ctx.fillStyle = 'rgb(246,244,236)'; ctx.fillRect(-7.5 * s, -9 * s, 15 * s, 20 * s);
      ctx.fillStyle = 'rgb(120,124,132)'; ctx.fillRect(-4 * s, -13 * s, 8 * s, 3 * s); const n = t > T.m0 ? Math.min(9, Math.floor((t - T.m0) / .45)) : 0; ctx.strokeStyle = 'rgba(40,60,120,.85)'; ctx.lineWidth = Math.max(1, .7 * s);
      for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(80,80,90,.45)'; ctx.fillRect(-6 * s, (-7 + i * 2) * s, 8 * s, .6 * s); if (i < n) { ctx.beginPath(); ctx.moveTo(3 * s, (-7.4 + i * 2) * s); ctx.lineTo(4 * s, (-6.6 + i * 2) * s); ctx.lineTo(6 * s, (-8.4 + i * 2) * s); ctx.stroke(); } } ctx.restore(); }); }
  cab.beige = [bx, 100, bz]; }
function espBaronAV(put_, t) { const [x, z] = ESP_AV.POSTE; if (espCercaAV(z)) return; if (typeof baronLanzaAV === 'function') baronLanzaAV(put_, t, x, z, { f: { blink: blinkAt(t, 13) } }); }

/* =====================================================================
   EN PANTALLA: el «cuec» del atasco (la Copia, no la Copia 3: en verde de máquina, pequeño), el triángulo del fuego de Teo, la nube sobre el sol,
   el cielo de Rejilla (nubes negras, el relámpago) y el humo del horno
   ===================================================================== */
function espCuecsAV(t, T, x, y, z) { if (z - CAM.z < 15) return; T.cuecs.forEach((c, i) => { const a = t - c; if (a < 0 || a > .7) return; const p = toPx(PJ(x + (i % 2 ? 34 : -30) + i * 3, -(y + 18 + i * 3 + a * 22), z - 3)), s = PS(z) * U, fz = Math.max(11, 9 * s);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a / .05) * (1 - clamp((a - .45) / .25)); ctx.font = `700 ${fz | 0}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(8,24,14,.8)'; const w = ctx.measureText('cuec').width; ctx.fillRect(p[0] - w / 2 - fz * .3, p[1] - fz * .62, w + fz * .6, fz * 1.24); ctx.fillStyle = 'rgb(120,255,160)'; ctx.fillText('cuec', p[0], p[1] + Math.sin(a * 40) * 1.2); ctx.restore(); T0(); }); }
/* el triángulo del fuego: tres esquinas, un lado por palabra (Calor · Algo que quemar · Aire), dibujado en el aire junto a Teo, con trazo de
   tiza caliente que brilla; se apaga con «En Rejilla llueve siempre» */
function espTrianguloAV(t, T, x, y, z) { const S = AVESP, fin = 1 - sm(seg(t, S.llueve + .6, S.llueve + 1.8)); if (t < T.tri[0] - .05 || fin <= .01 || z - CAM.z < 15) return;
  const s = PS(z), c = PJ(x, -y, z), R = 34 * s, V = [[c[0], c[1] - R], [c[0] + R * .87, c[1] + R * .5], [c[0] - R * .87, c[1] + R * .5]], P = ['CALOR', 'ALGO QUE QUEMAR', 'AIRE'], lp = [[0, -1.32], [1.25, .95], [-1.25, .95]];
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { const u = sm(seg(t, T.tri[i], T.tri[i] + .4)); if (u <= 0) continue; const a = V[i], b = V[(i + 1) % 3], bx = lerp(a[0], b[0], u), by = lerp(a[1], b[1], u), fl = .85 + .15 * Math.sin(t * 23 + i);
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,150,60,${.35 * fin * fl})`; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bx, by); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = `rgba(255,224,170,${.95 * fin})`; ctx.lineWidth = 2.2 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bx, by); ctx.stroke();
    /* la esquina que se enciende, como una chispa, y su palabra */
    const q = espPulsoAV(t, T.tri[i], .04, .5); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(a[0], a[1], 0, a[0], a[1], 12 * s); g.addColorStop(0, `rgba(255,220,150,${(.5 + .5 * q) * fin})`); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(a[0] - 12 * s, a[1] - 12 * s, 24 * s, 24 * s);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = fin * sm(seg(t, T.tri[i], T.tri[i] + .25)); ctx.font = `700 ${Math.max(9, 5.2 * s) | 0}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(60,30,20,.55)'; ctx.fillText(P[i], a[0] + lp[i][0] * 14 * s + .8 * s, a[1] + lp[i][1] * 9 * s + .8 * s); ctx.fillStyle = 'rgb(255,226,170)'; ctx.fillText(P[i], a[0] + lp[i][0] * 14 * s, a[1] + lp[i][1] * 9 * s); ctx.globalAlpha = 1; }
  ctx.restore(); T0(); }
/* una nube tapa el sol mientras Dúplex confiesa: la plaza se enfría y se apaga un poco (un velo en multiplicar, frío) */
function espNubeSolAV(t, T) { const S = AVESP, k = sm(seg(t, T.nube[0], T.nube[1])) * (1 - .55 * sm(seg(t, S.serompe - .3, S.serompe + 1.2))); if (k < .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(176,186,214,${.42 * k})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* EL CIELO DE REJILLA, a la derecha: un frente de nubes negras sobre el horizonte, con la cortina de lluvia, y el relámpago (lejos, en el trueno) */
function espNubarronAV(t, T, a = 1) { if (a < .01) return; const yC = Math.min(PJ(0, -1250, 1800)[1], PJ(0, -1520, 2220)[1]); if (yC < -500) return; const zR = 5000, s = PS(zR), X = x => (x - CAM.x) * s + CAM.tx;
  ctx.save(); ctx.beginPath(); ctx.rect(-SW, -600, 2 * SW, yC + 600); ctx.clip();
  /* la cortina de lluvia, de las nubes a los tejados */
  ctx.fillStyle = `rgba(96,104,124,${.28 * a})`; for (let i = 0; i < 46; i++) { const x = X(1400 + i * 190 + hsh(i, 5) * 80) + ((t * 40) % 30) * s; ctx.fillRect(x, yC - 1400 * s, Math.max(1 / U, 26 * s), 1400 * s); }
  for (let i = 0; i < 16; i++) { const x = X(1300 + i * 560 + Math.sin(t * .15 + i) * 120), y = yC - (1100 + 900 * hsh(i, 2.7)) * s, r = (650 + 520 * hsh(i, 3.1)) * s;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(52,56,72,${.92 * a})`); g.addColorStop(.65, `rgba(70,76,96,${.6 * a})`); g.addColorStop(1, 'rgba(86,92,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const r = espPulsoAV(t, T.trueno - .12, .03, .2) + .7 * espPulsoAV(t, T.trueno + .06, .02, .14); if (r > .01) { const lx = X(5200), ly = yC - 1500 * s;
    ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 2600 * s); g.addColorStop(0, `rgba(230,236,255,${.85 * r * a})`); g.addColorStop(1, 'rgba(200,210,255,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 2600 * s, ly - 2600 * s, 5200 * s, 5200 * s);
    ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = `rgba(255,255,255,${r * a})`; ctx.lineWidth = Math.max(1.2 / U, 22 * s); ctx.beginPath(); let px = lx, py = ly; ctx.moveTo(px, py); for (let i = 0; i < 7; i++) { px += (hsh(i, 41) - .5) * 340 * s; py += 220 * s; ctx.lineTo(px, py); } ctx.stroke(); }
  ctx.restore(); T0(); }
/* EL HUMO DEL HORNO, por encima de los tejados de la izquierda (hacia el paseo de la Bruma): un hilo que sube del tejado y se dobla con el viento */
function espHumoAV(t, a) { if (a < .01) return; const zR = 4200, x0 = -4100, y0 = 1960; if (zR - CAM.z < 50) return; const s = PS(zR);
  ctx.save(); for (let i = 0; i < 26; i++) { const u = ((t * .16 + i / 26) % 1), x = x0 + 260 * u + 120 * Math.sin(u * 5 + t * .6) + 520 * u * u, y = y0 + 1400 * u, p = PJ(x, -y, zR), r = (40 + 220 * u) * s;
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r), al = a * .9 * (1 - u) * clamp(u * 8); g.addColorStop(0, `rgba(186,170,158,${al})`); g.addColorStop(.6, `rgba(176,164,156,${al * .55})`); g.addColorStop(1, 'rgba(170,160,152,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }
  ctx.restore(); T0(); }

/* =====================================================================
   LAS CÁMARAS (argumentos de cEnc: x, z del sujeto, escala en él, la altura (−) que va a sy, sy, z e y de la cámara; o funciones de t) Y EL MONTAJE
   ===================================================================== */
function espCamarasAV(T) { const Q = ESP_AV, S = AVESP, gC = espGrisCorteAV(T), [cx1, cz1] = Q.COPESP;
  return {
    /* la carretera: los grises llegan uno a uno, a saltos, y forman; detrás, el bar y el teatro */
    llegan: t => { const u = seg(t, S.A, S.A + 1.6); return cEnc(lerp(2930, 2800, u), 880, 4.6, -34, 40, 880 - 230, -26); },
    /* el equipo delante de la fuente */
    abre: t => { const u = sm(seg(t, S.A + 1.3, T.m0)); return cEnc(lerp(-10, 20, u), 650, lerp(2.0, 2.2, u), -50, 150, 650 - 460, -105); },
    caudal: [-1560, 890, 2.5, -70, 110, 890 - 420, -95],
    fila: t => { const u = sm(seg(t, T.m0 + 2.45, T.esp[0])); return cEnc(lerp(-1480, -1180, u), 930, 2.4, -60, 140, 625, -95); },
    bar: [338, 562, 4.0, -46, 40, 562 - 300, -60], barb: [-850, 870, 3.4, -84, 0, 625, -105], polv: [-1080, 942, 5.6, -60, -30, 942 - 280, -76],
    cuch: [-752, 784, 6.0, -66, -30, 624, -78], retro: [-1250, 834, 3.6, -84, 10, 624, -100],
    /* LA ESPERANZA: plano bajo de la fila, con el cielo encima; la cámara corre a lo largo de la fila (el barrido va al revés) */
    apuntan: t => { const u = sm(seg(t, T.coro, T.brillos[0])); return cEnc(lerp(-300, 220, u), 700, 2.4, 0, 405, 700 - 300, -12); },
    /* los cinco destellos, uno por brillo: cada espejo de cerca, con su rayo hacia el barrido */
    b0: [330, 560, 5.0, -46, 0, 560 - 260, -50], b1: [-830, 870, 5.0, -98, -40, 630, -95], b2: [-1080, 942, 7.5, -64, -40, 942 - 230, -64],
    b3: [-745, 784, 8.0, -72, -60, 624, -72], b4: [-1258, 834, 5.2, -100, -40, 624, -100],
    rayos: t => { const u = sm(seg(t, T.plato, T.plato + 1.1)); return cEnc(lerp(1180, 1120, u), 900, 3.2, -36, 70, 640, -50); },
    caras: [-170, 620, 4.0, -66, 20, 620 - 310, -85],
    meatasco: [400, 545, 3.9, -48, 50, 545 - 320, -70], atasco: [452, 520, 6.0, -36, 10, 520 - 250, -55], esperan: [40, 650, 2.5, -50, 130, 650 - 430, -85],
    siguen: t => { const u = sm(seg(t, S.siguen, T.corte)); return cEnc(lerp(1560, 1500, u), 900, 2.8, -40, 70, 640, -40); },
    corte: t => { const P = espGrisEnAV(gC, t) || { x: gC.sx, z: gC.sz }; return cEnc(P.x - 6, P.z, 7.4, -30, 10, P.z - 210, -24); },
    bajan: [-860, 860, 3.2, -80, 40, 625, -100], copiaSola: [cx1 - 30, cz1, 4.4, -36, 40, cz1 - 300, -60],
    pipa: [-195, 588, 7.0, -48, -70, 588 - 220, -56],
    vuelta: t => { const u = sm(seg(t, S.vuelta - .2, S.nosuyos)); return cEnc(lerp(140, 165, u), 735, lerp(3.2, 3.6, u), -50, 110, 735 - 430, -78); },
    dupCU: [168, 735, 5.8, -60, -70, 735 - 270, -70], dup2: [120, 700, 4.0, -50, 60, 700 - 330, -60], ramReac: [40, 640, 8.6, -34, -110, 640 - 215, -40], escuchan: [-150, 640, 3.3, -55, 40, 640 - 350, -80],
    dupCU2: [170, 735, 6.6, -60, -80, 735 - 245, -68], ramCU: [42, 640, 9.4, -34, -60, 640 - 205, -38], folio: [150, 735, 4.6, -48, 10, 735 - 320, -66],
    formacion: t => { const u = sm(seg(t, S.parecerse - .1, S.parecerse + 2.3)); return cEnc(lerp(1190, 1150, u), 950, lerp(1.9, 2.1, u), -40, 110, 620, -40); },
    dupCU3: [170, 735, 7.0, -60, -90, 735 - 235, -66], losiento: [166, 735, 9.0, -62, -110, 735 - 200, -64],
    vuelve: t => { const u = sm(seg(t, S.vuelve, S.obedece)); return cEnc(lerp(470, 520, u), 560, 3.6, -45, 10, 560 - 300, -60); }, obedece: [540, 560, 4.3, -55, -50, 560 - 290, -64], serompe: [40, 640, 9.6, -34, -60, 640 - 200, -38],
    tinta: [-95, 622, 6.0, -50, -40, 622 - 255, -60], triangulo: [-380, 690, 4.2, -60, 10, 690 - 310, -80], llueve: [-305, 680, 5.6, -70, -70, 680 - 275, -80],
    nubes: [2400, 2200, .55, -2000, -60, 2200 - 2600, -160],
    miran: t => { const u = sm(seg(t, S.miran, S.miran + 2.0)); return cEnc(lerp(-362, -380, u), 686, lerp(4.6, 4.2, u), -60, 10, 686 - 300, -74); },
    final: t => { const u = sm(seg(t, S.miran + 2.0, S.END)); return cEnc(lerp(-420, -300, u), 900, lerp(.66, .58, u), -420, lerp(-10, -40, u), 900 - 1500, lerp(-260, -300, u)); } }; }
function espMontajeAV(T) { const S = AVESP; return [
  [S.A, 'llegan', 1.03], [S.A + 1.5, 'abre', 1.03], [T.m0 - .08, 'caudal', 1.03], [T.m0 + 2.45, 'fila', 1], [T.esp[0] - .1, 'bar', 1.04], [T.esp[1] - .1, 'barb', 1.04], [T.esp[2] - .1, 'polv', 1.05], [T.esp[3] - .1, 'cuch', 1.05],
  [T.esp[4] - .1, 'retro', 1.04], [T.coro - .04, 'apuntan', 1.0], ...T.brillos.map((b, i) => [b - .12, 'b' + i, 1.06]), [T.plato - .04, 'rayos', 1.0], [T.plato + 1.0, 'caras', 1.03], [S.meatasco - .1, 'meatasco', 1.03], [S.atasco - .06, 'atasco', 1.05],
  [S.atasco + 2.3, 'esperan', 1.03], [S.siguen, 'siguen', 1.0], [T.corte, 'corte', 1.0], [T.corte + 2.2, 'bajan', 1.02], [T.corte + 4.0, 'copiaSola', 1.03], [S.porque - .12, 'pipa', 1.04],
  [S.vuelta - .16, 'vuelta', 1.0], [S.nosuyos - .12, 'dupCU', 1.03], [S.tres - .1, 'dup2', 1.04], [S.tercera - .1, 'ramReac', 1.03], [S.arrugada - .08, 'dupCU2', 1.04],
  [S.arrugada + 2.0, 'escuchan', 1.02], [S.latercera - .12, 'ramCU', 1.03], [S.lahice - .1, 'folio', 1.03], [S.parecerse - .08, 'formacion', 1.0], [S.parecerse + 2.3, 'dupCU3', 1.04], [S.losiento - .08, 'losiento', 1.05],
  [S.vuelve - .1, 'vuelve', 1.03], [S.obedece - .1, 'obedece', 1.03], [S.serompe - .12, 'serompe', 1.04], [S.tinta - .1, 'tinta', 1.03], [S.triangulo - .12, 'triangulo', 1.03],
  [S.llueve - .1, 'llueve', 1.04], [S.llueve + 1.7, 'nubes', 1.03], [S.miran - .06, 'miran', 1.0], [S.miran + 2.0, 'final', 1.0]]; }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneEspejoAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVESP, T = espTiemposAV(), Q = ESP_AV;
  const P = espCorteAV(t, espMontajeAV(T)), C = espCamarasAV(T); camSet(espCamAV(t, P, C)); fill('#000');
  /* el barrido: uno lejos al empezar (tenue, hacia el horizonte) y el grande, por encima, en SON_AV.AVESP.haz */
  const uH = seg(t, T.haz[0], T.haz[1]), hz = t >= T.haz[0] - .2 && t < T.haz[1] + .4 ? Math.sin(PI * clamp(uH)) * .5 + .5 * clamp(uH * 6) * clamp((1 - uH) * 6) : 0;
  const X = { hz, banda: espBandaPuntoAV(uH) }, cab = {};
  const items = put_ => { espBaronAV(put_, t); espCaudalAV(put_, t, T, cab); espGenteAV(put_, t, T, X, cab); espEquipoAV(put_, t, T, X, cab, P); espBarAV(put_, t, T, X, cab); espGrisesAV(put_, t, T, cab); };
  const hora = 12 + (t - S.A) / 3600;
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora, local: { estado: 'neon', neon: 0 }, puesto: false, gente: 0, items }); else { fill('#8aa4c0'); if (typeof drawPlaza === 'function') drawPlaza(t, { ren: 1, hour: 12, items }); }
  /* el cielo: el barrido lejano del principio y el grande; las nubes de Rejilla al final */
  if (t < T.m0 + 1) espBarridoAV(t, seg(t, S.A - 3, S.A + 7), { a: .45 * (1 - seg(t, T.m0 - .6, T.m0 + 1)), x0: 16000, x1: 4000, ancho: 1800 });
  if (t >= T.haz[0] - .2 && t < T.haz[1] + .4) espBarridoAV(t, uH, { a: clamp(uH * 8) * clamp((1 - uH) * 8) });
  if (t >= S.tinta) espNubarronAV(t, T, sm(seg(t, S.tinta, S.llueve + 1)));
  if (P.n === 'final') espHumoAV(t, sm(seg(t, S.miran + 2.05, S.miran + 2.9)));
  espManchasAV(t, T, { rayos: /^(rayos|siguen)$/.test(P.n) });
  /* el sol de los espejos rebota también en las caras del equipo (los primeros planos de la esperanza) */
  if (/^(caras|esperan|apuntan)$/.test(P.n)) espManchasAV(t, T, { x: -120, ax: 300, z: 640, az: 50, y: 50, ay: 20, r: 26, n: 9, a: .55 });
  /* el cuec del atasco, en verde de máquina, alrededor de la Copia */
  if (cab.copia && t >= T.atasco && t < T.cuecs[T.cuecs.length - 1] + .8) espCuecsAV(t, T, cab.copia[0], cab.copia[1], cab.copia[2]);
  /* el triángulo del fuego, junto a Teo */
  { const [x, z] = Q.TEO; espTrianguloAV(t, T, x + 78, 96, z - 6); }
  espNubeSolAV(t, T);
  postFx(t, t >= T.corte && t < S.serompe ? { tone: [236, 240, 252], vig: .5 } : tonoPlazaMQ(12));
  /* los bocadillos: la cabeza de quien habla, si se ve; si no, abajo (POS 0) */
  for (const w of ['tetera', 'copia', 'pipa', 'duplex', 'ramiro', 'teo', 'rosa']) if (cab[w]) { const [x, h, z] = cab[w], p = z - CAM.z < 15 ? null : pxFoot(x, h, z), dentro = p && p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H;
    POS[w] = dentro ? p[1] : H * .75; }
  /* la Dúplex que habla fuera de plano (en los contraplanos de Ramiro y de los grises): el bocadillo, abajo */
  if (/^(ramReac|ramCU|formacion|pipa|escuchan)$/.test(P.n)) POS.duplex = 0;
  if (P.n === 'nubes') POS.rosa = 0;
  if (/^(caudal|fila|bar|barb|polv|cuch|retro|apuntan)$/.test(P.n)) POS.tetera = 0;
  fadeTo('#000', 1 - sm(seg(t, S.A, S.A + .7))); fadeTo('#000', sm(seg(t, S.END - 1.0, S.END - .05))); }
