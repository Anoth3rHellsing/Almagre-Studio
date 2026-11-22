/* =====================================================================
   DR. NO CONSTA · EL TEJADO y YA ESTÁ (agente F) · el clímax de la saga de Rejilla
   sceneTejadoDN (DNREJ, 239,84–312,8 s), en cuatro sitios que cortan donde corta el sonido (lugarDN):
     siete    EL SIETE POR DENTRO (sieteDN): Ramiro en la ventanilla, la Copia en el pasillo, de cara a él, con el vaso del clavel en las rodillas
              (en color: lo único). Lluvia en el cristal; el interior se va quedando gris según se acercan a Rejilla. «¿Por qué me ayudas?» ·
              «...¿Por qué?» · «Carmen me dio un clavel.» · «A todos nos da uno.» · «Se riega cuando llueve.» · «En Rejilla llueve siempre.»:
              en esa línea ella se inclina hasta el vaso (tac) y se lleva el clavel bajo el celo de su esquina. El vaso se queda en el asiento.
     arco     EL VESTÍBULO (arcoDN): pasan el arco escáner, que pita dos veces (EXPULSADO, EXPULSADA); se abre el ascensor y dentro está Blas:
              «Cuatrocientas cuarenta y siete. ¿Vienen a quedarse?» «A atascarnos.»
     tejado   EL TEJADO (tejadoDN): plano de escala (la caseta, el Gran Escáner, el haz hacia Almagre); la Reserva delante de la consola: COPIANDO
              ALMAGRE 64 % (y sube un paso con cada barra del escáner, a la vez que suena). «Apaga eso.» «Apaga eso.» (la barra le imprime la
              guardia de Ramiro). PATADA: Ramiro, patada voladora a la consola: ¡CLONC!, rebota · la barra le imprime la patada a la Reserva ·
              la misma patada: Ramiro vuela y cae de espaldas. «Hace todo lo que yo hago.» «Lo que hacía yo.» FRENTE: la Copia va, tac, tac,
              tac, hasta ponerse delante de la Reserva: las dos barras a la vez (cada una imprime la guardia de la otra) y se quedan quietas.
              88 %. «¿Lista?» «...No.» «Yo tampoco.» ESPEJO: Ramiro saca el espejo de bolsillo (destello), se planta delante de la Copia y se lo
              pone delante. MIRA: la barra le imprime lo que ve (a ella misma) y se atasca: el pasillo de copias, ATASCO DE PAPEL · BANDEJA 2;
              Ramiro deja el espejo en el suelo, apoyado, delante de ella; la Reserva se queda en blanco; el escáner, en el 99 %, se para:
              ¡PFFFT!, humo de tóner, folios. La Reserva, en blanco, cae de bruces como una cartulina.
     folios   ALMAGRE (plazaMQ, en color): las copias grises se quedan en blanco una tras otra y caen como folios; llueven folios en blanco; las
              cajas de ARCHIVO se abren y salen los de verdad (Carmen, Teo, Anselmo). Narra Tequila.
   sceneYaDN (DNYA, 312,8–327,91 s): el tejado, después (sin humo, lluvia fina, el escáner parado y rojo, la Reserva tumbada y en blanco, folios por
     el suelo). La Copia sigue atascada («cuec, cuec»). Ramiro se quita la fedora: «Ya está.» La pone boca abajo sobre el espejo (sombreroEspejoDN):
     el pasillo de copias se recoge dentro de ella (atascoDN u de 1 a 0). Quieta: «...Ya está.» La barra le pasa una vez más y le deja impreso el
     pato de pie de siempre. Plano corto, el clavel en color: «...Cuac.» Ramiro, sin sombrero, contento: «Casi.» En el «Cuac» Rejilla recupera un
     poco de color (el gris baja de .9 a .72) y la lluvia afloja.
   CÓMO QUEDA TODO AL ACABAR (para el epílogo): el tejado con el Gran Escáner parado en ATASCO (rojo), la Reserva tumbada boca abajo en blanco en
     TEJ_DN.RS, la Copia de pie en TEJ_DN.CF mirando a la derecha con el clavel bajo el celo, Ramiro sin sombrero en TEJ_DN.RH mirando a la izquierda,
     la fedora boca abajo sobre el espejo en TEJ_DN.MIR. El vaso del clavel se quedó en el asiento del siete.
   Los instantes son los de SON_DN (65_musica.js, leídos al dibujar, con guarda); si falta, tejTiemposDN hace las mismas cuentas desde las marcas.
   Todo es función de t. Ayudas: tej…DN (las dos escenas) y ya…DN (solo DNYA). Lo de otros módulos se llama con guarda.
   ===================================================================== */
/* LOS SITIOS (cm). En el tejado: RS la Reserva, delante de la consola (TJ.CON: −380, 640); RA Ramiro al llegar; CA la Copia al llegar; CF la Copia
   frente a la Reserva; RSU donde cae Ramiro; MR donde se planta con el espejo; MIR el espejo en el suelo; RF Ramiro después; RH Ramiro en DNYA.
   GOLPE (la x de Ramiro cuando la patada da en la consola), REB (adonde rebota), ALC (el alcance de la patada devuelta).
   En el siete: el vaso, delante de la Copia (dx). En el vestíbulo: los caminos (t relativo a DNREJ.arco) y dónde esperan junto al ascensor.
   En Almagre: las copias grises (id, índice de DNV.PLAZA.grises) y las cajas (quién, x, z, hacia dónde sale). */
const TEJ_DN = { RS: [-355, 606], RA: [-600, 596], CA: [-680, 612], CF: [-530, 606], RSU: [-622, 584], MR: [-446, 584], MIR: [-482, 594], RF: [-424, 578], RH: [-420, 580],
  PUERTA: [-910, 652], GOLPE: -480, REB: -515, ALC: 100,
  VASO_DX: 24, CLAVEL: { nivel: .8, mustio: .25, lado: 1, petalos: 3, tallo: .8 },
  V_RAM: [[0, -30, 466], [.5, -26, 520], [.85, -6, 600], [2.4, 262, 818]], V_COP: { A: [32, 336], B: [32, 520], C: [432, 810] }, V_BLAS: [352, 884],
  GRISES: [['teo', 0], ['rosa', 1], ['prospero', 2], ['anselmo', 3], ['mateo', 4], ['lucia', 5]], ORDEN_BLANCO: [3, 0, 1, 2, 4, 5],
  CAJAS: [['carmen', -610, 700, 1], ['teo', -330, 770, -1], ['anselmo', -120, 712, 1]] };
let TEJ_T_DN = null;

/* ---------- los instantes ---------- */
/* SON_DN[escena][clave] o el de reserva */
const tejSonDN = (esc, k, def) => { const Z = typeof SON_DN !== 'undefined' && SON_DN ? SON_DN[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
function tejTiemposDN() { if (TEJ_T_DN) return TEJ_T_DN; const S = DNREJ, Y = DNYA, r2 = v => Math.round(v * 100) / 100, G = (k, d) => tejSonDN('DNREJ', k, d), GY = (k, d) => tejSonDN('DNYA', k, d);
  const valsR = r2(S.tejado + .4), bDef = []; for (let k = 0; ; k++) { const b = valsR + k * 3; if (b >= S.mira - .01) break; bDef.push(r2(b)); }
  const atasco = G('atasco', r2(S.pct99 + 1.45)), mira = G('mira', S.mira), cuac = GY('cuac', r2(Y.cuac + .25)), folios = G('folios', S.folios);
  const T = { pita: G('arco', [r2(S.arco + .5), r2(S.arco + 1.2)]), abre: G('abre', r2(S.arco + 1.8)), puerta: G('puertaTejado', S.tejado), barras: G('barras', bDef),
    patada: G('patada', r2(S.patada + .4)), scan: G('scan', [r2(S.patada + .75), r2(S.patada + 1.45)]), devuelta: G('devuelta', r2(S.patada + 1.55)), cae: G('cae', r2(S.patada + 2)),
    frente: G('frente', [r2(S.frente + .4), r2(S.frente + 1.2)]), quietas: G('quietas', r2(S.frente + 1.3)), espejo: G('espejo', r2(S.espejo + .4)), mira,
    scanMira: G('scanMira', [r2(mira + .2), r2(mira + .8)]), atascoCopia: G('atascoCopia', r2(mira + 1)), blanco: G('blanco', r2(mira + 2.9)), atasco, pfft: G('pfft', r2(atasco + 1)),
    folios, blancos: G('blancos', [.15, .4, .7, .95, 1.25, 1.6].map(d => r2(folios + d))), cajas: G('cajas', [2.3, 2.8, 3.4].map(d => r2(folios + d))),
    tapa: GY('tapa', r2(Y.tapa + .3)), vuelve: GY('vuelve', r2(Y.vuelve + .2)), cuac, resuelve: GY('resuelve', r2(cuac + .9)) };
  /* la Reserva devuelve «Apaga eso» con la barra (imprime la guardia de Ramiro) */
  T.eco3 = [r2(S.eco3 + .05), r2(S.eco3 + .75)];
  /* la barra del escáner: una pasada (ida y vuelta) cada dos compases del vals, a la vez que suena; el periodo se ajusta para que empiece en la primera */
  const B = T.barras, d = B.length > 1 ? B[1] - B[0] : 3; T.ritmo = B.length ? B[0] / Math.max(1, Math.round(B[0] / d)) : 3;
  /* la Copia llega a la Reserva con tres tacs justo antes de las barras del frente */
  T.tacsFrente = [r2(T.frente[0] - 1.75), r2(T.frente[0] - 1.2), r2(T.frente[0] - .65), r2(T.frente[0] - .1)];
  return TEJ_T_DN = T; }
/* el porcentaje: 64 al llegar; sube un paso cada vez que una barra acaba su ida (88 justo cuando la megafonía lo dice); desde que la Copia se mira,
   va solo hasta el 99 (tejadoDN pone el 99 en el atasco) */
function tejPctDN(t, T) { const B = T.barras, st = [68, 72, 76, 80, 84, 88, 92, 95, 97]; let p = 64; for (let k = 1; k < B.length && k <= st.length; k++) if (t >= B[k] + 1.5) p = st[k - 1];
  if (t > T.mira) p = Math.max(p, lerp(p, 98.9, seg(t, T.mira, T.atasco))); return p; }

/* ---------- ayudas de cámara ---------- */
/* encuadra el punto (x, altura h, z) en la y de pantalla sy (unidades, + abajo) con ps unidades por cm; o.d (distancia), o.alt (altura de la cámara), o.dx */
const tejCamDN = (x, z, ps, h, sy, o = {}) => cEncXCB(x, z, ps, -h, sy, x + (o.dx ?? 0), z - (o.d ?? 420), -(o.alt ?? 70));
const tejEmpujaDN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
/* el plano que toca: L = [[t0, 'nombre', empuje]…] → la cámara de C, con un empuje lento hasta el corte siguiente */
function tejPlanoDN(t, L, C) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, k = 1.03] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 5; return { n, a, b, i, cam: tejEmpujaDN(C[n], lerp(1, k, sm(seg(t, a, b)))) }; }
/* el temblor de los golpes: L = [[instante, fuerza]…] */
function tejTiemblaDN(c, t, L) { let a = 0; for (const [h, f] of L) { const d = t - h; if (d >= 0 && d < .6) a += f * Math.exp(-d * 7); } if (a < .01) return c; const k = Math.floor(t * 40); return { ...c, tx: (c.tx ?? 0) + (hsh(k, 1) - .5) * 18 * a, ty: (c.ty ?? 0) + (hsh(k, 2) - .5) * 13 * a }; }
/* las cámaras probadas de B (SITIOS_DN.cam), con su reserva */
const tejSitioDN = (n, d) => typeof SITIOS_DN !== 'undefined' && SITIOS_DN.cam[n] ? cEnc(...SITIOS_DN.cam[n]) : d;

/* ---------- ayudas de movimiento ---------- */
/* un camino recto por tramos K = [[t, x, z]…] */
function tejRutaDN(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], anda: 0 }; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), anda: 1 }; } } const e = K[K.length - 1]; return { x: e[1], z: e[2], anda: 0 }; }
/* LA COPIA A TACS: de A a B ([x, z]) desde t0, n tacs de q segundos → { x, z, anda, fase } */
function tejTacsDN(t, t0, A, B, n, q = .55) { const f = clamp((t - t0) / q, 0, n), av = typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f, u = clamp(av / n);
  return { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), anda: f > 0 && f < n ? 1 : 0, fase: f }; }
const tejPasosDN = (t, hz = 12) => Math.floor(t * hz) % 2 ? 'walk1' : 'walk0';

/* ---------- lo que se pinta ---------- */
/* EL CLAVEL EN COLOR bajo el celo de la Copia, para la pasada de color (encima del gris): el mismo dibujo y el mismo balanceo que copiaCV */
function tejClavelDN(t, x, z, o = {}) { if (z - CAM.z < 15 || typeof patClavelCV !== 'function' || typeof copiaCajaSV !== 'function') return; const cl = clamp(o.clavel ?? 1); if (cl <= 0) return;
  const B = copiaCajaSV(), ce = pxCell('ramiro', z, o.k ?? 1), w = B.wc * ce, h = B.hc * ce, [fx, fy] = pxFoot(x + (o.dx ?? 0), o.y ?? 0, z), rot = o.rot ?? 0, A = o.a ?? 1, g = ctx;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(Math.round(fx), Math.round(fy));
  { const anda = clamp(o.anda ?? 0); if (anda > 0) { const fase = o.fase ?? t / COPIA_SV.TAC, n = Math.floor(fase), u = fase - n, s = (((n % 2) + 2) % 2) ? -1 : 1, ang = s * .15 * anda * (1 - (2 * u - 1) * (2 * u - 1)); g.translate(s * w / 2, 0); g.rotate(ang); g.translate(-s * w / 2, 0); } }
  if (rot) { const s = rot >= 0 ? 1 : -1; g.translate(s * w / 2, 0); g.rotate(rot); g.translate(-s * w / 2, 0); }
  patClavelCV(g, w, h, ce, cl, A);
  if (typeof PAT_CV !== 'undefined' && PAT_CV.boli && typeof patCeloCV === 'function') { g.globalAlpha = A; const xb = -w / 2 + 1.2 * ce; patCeloCV(g, xb + .9 * ce, -h + 4.1 * ce, 4.4 * ce, 1.3 * ce, -.1); patCeloCV(g, xb + .7 * ce, -h + 6.9 * ce, 4.2 * ce, 1.3 * ce, .08); }
  g.restore(); T0(); }
/* EL ESPEJO DE BOLSILLO en la mano o apoyado: un disco de latón y cristal azulado con el centro en (x, altura y, z). o.cara (1: de cara a la cámara;
   hacia .2: de canto, mirando a un lado) · o.rot · o.brillo (0…1: el destello) · o.k */
function tejEspejoDN(t, x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z), r = 8.5 * s * (o.k ?? 1), cf = clamp(o.cara ?? 1, .16, 1);
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.scale(cf, 1);
  ctx.fillStyle = 'rgb(150,120,58)'; ctx.beginPath(); ctx.ellipse(r * .12 / cf, r * .1, r, r, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(208,176,94)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  const gr = ctx.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, 'rgb(230,244,255)'); gr.addColorStop(.5, 'rgb(146,178,210)'); gr.addColorStop(1, 'rgb(216,234,252)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = Math.max(.6 / U, r * .1); ctx.beginPath(); ctx.moveTo(-r * .45, -r * .05); ctx.lineTo(-r * .1, -r * .5); ctx.stroke();
  ctx.restore();
  const b = clamp(o.brillo ?? 0); if (b > .02) { const q = toPx(p), rr = Math.max(8, r * U * 2.4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    const g2 = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], rr * 1.6); g2.addColorStop(0, `rgba(240,250,255,${.7 * b})`); g2.addColorStop(1, 'rgba(240,250,255,0)'); ctx.fillStyle = g2; ctx.fillRect(q[0] - rr * 1.6, q[1] - rr * 1.6, rr * 3.2, rr * 3.2);
    ctx.globalCompositeOperation = 'source-over'; if (typeof cosDestelloDN === 'function') cosDestelloDN(ctx, q[0] - r * U * .2, q[1] - r * U * .3, rr, b); ctx.restore(); T0(); } }
/* EL REFLEJO: la luz del espejo que le da en la cara a la Copia (una cuña pálida, en pantalla), a = 0…1 */
function tejReflejoDN(a, de, a_) { if (a <= .02 || de[2] - CAM.z < 15 || a_[2] - CAM.z < 15) return; const p = toPx(PJ(de[0], -de[1], de[2])), q = toPx(PJ(a_[0], -a_[1], a_[2])), hw = Math.abs(q[0] - p[0]) * .22;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createLinearGradient(p[0], 0, q[0], 0); gr.addColorStop(0, `rgba(220,240,255,${.34 * a})`); gr.addColorStop(1, 'rgba(220,240,255,0)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 2); ctx.lineTo(q[0], q[1] - hw); ctx.lineTo(q[0], q[1] + hw); ctx.lineTo(p[0], p[1] + 2); ctx.closePath(); ctx.fill(); ctx.restore(); T0(); }
/* una onomatopeya (la de la pelea de «Operación Tóner», o la de «Agua pasada») */
function tejOnoDN(s, t, t0, x, y, z, o = {}) { if (typeof peleaOnoTN === 'function') peleaOnoTN(s, t, t0, x, y, z, o); else if (typeof ono === 'function') ono(s, t, t0, x, y, z, o.col || '#fff', o.dur ?? .7); }

/* =========================== EL SIETE =========================== */
function tejSieteDN(t, T) { const S = DNREJ, Q = TEJ_DN, BM = typeof BUS_MN !== 'undefined' ? BUS_MN : null;
  const Va = BM ? BM.asiento(2, 'v') : [-54, 460], Pa = BM ? BM.asiento(2, 'p') : [-158, 384], bote = typeof busBoteMN === 'function' ? busBoteMN(t) : 0, Y0 = BM ? BM.Y : 38;
  const rx = Va[0], rz = Va[1], cx = Pa[0], cz = Pa[1], vx = cx + Q.VASO_DX, vz = cz - 4;
  /* el clavel: del vaso al celo, en la última línea (se inclina hasta el vaso: tac en .5) */
  const eA = S.siempre + .55, eB = eA + 1.3, eu = seg(t, eA, eB), pasa = eA + .65, enCelo = t >= pasa, cl = sm(seg(t, pasa, pasa + .3));
  /* Ramiro mira a la Copia cuando le habla; en «En Rejilla llueve siempre» mira por la ventanilla */
  const ramMira = win(t, S.porque - .5, S.eco5E) || win(t, S.atodos - .4, S.riegaE + .2);
  const C = { siete: tejSitioDN('siete', tejCamDN(15, 420, 2.9, 86, -10, { d: 480, alt: 140 })), dos: tejSitioDN('sieteDos', tejCamDN(-106, 420, 5, 74, 30, { d: 480, alt: 125 })),
    ram: tejSitioDN('sieteRamiro', tejCamDN(-2, 460, 6.4, 70, 30, { d: 560, alt: 105 })), cop: tejSitioDN('sieteCopia', tejCamDN(-154, 384, 6.2, 70, 30, { d: 484, alt: 105 })) };
  const P = tejPlanoDN(t, [[S.A, 'siete', 1.07], [S.porque - .2, 'ram', 1.03], [S.eco5 - .25, 'cop', 1.03], [S.clavel - .3, 'dos', 1.05], [S.atodos - .25, 'ram', 1.03], [S.riega - .25, 'cop', 1.03], [S.siempre - .3, 'dos', 1.04]], C);
  camSet(P.cam); fill('#000');
  const gris = lerp(.3, .78, sm(seg(t, S.A, S.arco)));
  const vaso = (clavel) => { if (typeof vasoMT === 'function') vasoMT(vx, Y0 + bote, vz, { ...Q.CLAVEL, t, ...(clavel ? {} : { clavel: false }) }); };
  const cOpts = { y: Y0 + bote, flip: false, clavel: enCelo ? cl : 0, ...(eu > 0 && eu < 1 ? { endereza: eu, hasta: [vx + 2, Y0 + bote + 24, cz] } : {}) };
  if (typeof sieteDN === 'function') sieteDN(t, { gris,
    items: put_ => {
      if (typeof ramiroMQ === 'function') ramiroMQ(put_, t, rx, rz, { sentado: 1, y: Y0 + bote, flip: ramMira });
      if (typeof copiaMT === 'function') copiaMT(put_, t, cx, cz, cOpts);
      put_(vz, () => vaso(!enCelo));
    },
    color: put_ => { put_(() => { vaso(!enCelo); if (enCelo && !(eu > 0 && eu < 1)) tejClavelDN(t, cx, cz, { y: Y0 + bote, clavel: cl }); }); } });
  else fill('#2a2e38');
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.siete : { tone: [232, 234, 240], vig: .6 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); fadeTo('#000', seg(t, S.arco - .3, S.arco - .02)); }

/* =========================== EL VESTÍBULO: EL ARCO =========================== */
function tejArcoDN(t, T) { const S = DNREJ, Q = TEJ_DN, a0 = S.arco, [p1, p2] = T.pita, [bx, bz] = Q.V_BLAS;
  /* Ramiro: pasa el arco en el primer pitido y va hasta el ascensor; al final, entra */
  const K = Q.V_RAM.map(([d, x, z]) => [a0 + d, x, z]); K[1][0] = p1; K.push([S.atascarnosE + .05, K[3][1], K[3][2]], [S.atascarnosE + .5, 318, 876]);
  const R = tejRutaDN(t, K);
  /* la Copia: tac, tac hasta el arco (pasa en el segundo pitido) y a tacs rápidos hasta el ascensor */
  const n1 = 3, q1 = (p2 - a0) / (n1 + .1), C1 = tejTacsDN(t, a0, Q.V_COP.A, Q.V_COP.B, n1, q1), C2 = tejTacsDN(t, a0 + n1 * q1 + .05, Q.V_COP.B, Q.V_COP.C, 8, .36), Cp = t < a0 + n1 * q1 + .05 ? C1 : C2;
  const C3 = tejTacsDN(t, S.atascarnosE + .1, Q.V_COP.C, [392, 878], 1, .4), Cc = t >= S.atascarnosE + .1 ? C3 : Cp, cFlip = t >= S.atascarnosE + .1 || (C2.fase >= 8);
  const asc = sm(seg(t, T.abre, T.abre + .7)), hayBlas = t >= T.abre + .1;
  const C = { arco: tejSitioDN('arco', tejCamDN(0, 520, 2.4, 110, 40, { d: 470, alt: 120 })), asc: tejCamDN(352, 840, 3.3, 34, 80, { d: 520, alt: 60 }), ram: tejCamDN(300, 830, 5.2, 30, 70, { d: 420, alt: 45 }) };
  const P = tejPlanoDN(t, [[a0, 'arco', 1.05], [p2 + .75, 'asc', 1.04], [S.atascarnos - .25, 'ram', 1.03]], C);
  camSet(P.cam); fill('#000');
  const ram = put_ => { if (typeof ramDueloTN === 'function') ramDueloTN(put_, t, R.x, R.anda ? Math.abs(Math.sin(t * 26)) * 1.6 : 0, R.z, { p: R.anda ? tejPasosDN(t, 11) : 'stand', eye: win(t, S.p447, S.p447E + .3) ? 'w' : 'o', flip: false });
    else if (typeof ramiroMQ === 'function') ramiroMQ(put_, t, R.x, R.z, { anda: R.anda }); };
  if (typeof arcoDN === 'function') arcoDN(t, { pita: T.pita, ascensor: asc,
    items: put_ => { ram(put_);
      if (typeof copiaMT === 'function') copiaMT(put_, t, Cc.x, Cc.z, { flip: cFlip, anda: Cc.anda, fase: Cc.fase, clavel: 1 });
      if (hayBlas && typeof blasMT === 'function') blasMT(put_, t, { wide: win(t, S.atascarnos, S.atascarnosE + .6) }, bx, bz, { flip: false, a: sm(seg(t, T.abre + .1, T.abre + .4)) }); },
    color: put_ => { put_(() => tejClavelDN(t, Cc.x, Cc.z, { flip: cFlip, anda: Cc.anda, fase: Cc.fase })); } });
  else fill('#3a3c44');
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.arco : { tone: [222, 224, 232], vig: .55 });
  POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, a0, a0 + .3)); }

/* =========================== EL TEJADO: QUIÉN ESTÁ DÓNDE =========================== */
/* RAMIRO en el tejado (DNREJ desde `tejado` y DNYA): { x, y, z, p, flip, eye, hat, rot, tumbado, can, tiembla, vuela, mano, espejo, sombrero } */
function tejRamDN(t, T) { const S = DNREJ, Y = DNYA, Q = TEJ_DN, [ax, az] = Q.RA, bote = (hz = 26, h = 2) => Math.abs(Math.sin(t * hz)) * h;
  /* --- sale de la caseta y va hasta su sitio --- */
  if (t < S.tejado + .25) return null;
  const tL = S.tejado + 3.0;
  if (t < tL) { const r = tejRutaDN(t, [[S.tejado + .25, Q.PUERTA[0] + 4, Q.PUERTA[1]], [S.tejado + .7, Q.PUERTA[0] + 8, 624], [tL, ax, az]]); return { x: r.x, y: bote(24, 1.6), z: r.z, p: tejPasosDN(t, 11), eye: 'o' }; }
  /* --- «Apaga eso.» y la patada voladora a la consola; rebota; la misma patada: vuela y cae de espaldas --- */
  const P = T.patada, tC = P - .4, tR = P - .3, tS = P - .16;
  if (t < tC) return { x: ax, y: 0, z: az, p: t > S.apaga - .2 ? 'guard' : 'stand', eye: t > S.apaga - .2 ? 'f' : 'o' };
  if (t < tR) return { x: ax, y: 0, z: az, p: 'crouch', eye: 'f', sy: 1 - .08 * Math.sin(seg(t, tC, tR) * PI) };
  if (t < tS) { const u = seg(t, tR, tS); return { x: lerp(ax, -545, u), y: bote(34, 2.5), z: az, p: tejPasosDN(t, 18), eye: 'f', lineas: .5 }; }
  if (t < P) { const u = seg(t, tS, P); return { x: lerp(-545, Q.GOLPE, u), y: 24 * Math.sin(u * PI * .62), z: az, p: 'kick', eye: 'f', zs: az - 1, lineas: .8 }; }
  if (t < P + .32) { const u = seg(t, P, P + .32); return { x: lerp(Q.GOLPE, Q.REB, 1 - (1 - u) * (1 - u)), y: 20 * (1 - u) + 10 * Math.sin(u * PI), z: az, p: 'tuck', rot: -1.0 * Math.sin(u * PI), eye: 'w', zs: az - 1 }; }
  const D = T.devuelta, [fx, fz] = Q.RSU;
  if (t < D) { const d = t - P - .32; return { x: Q.REB, y: 0, z: az, p: d < .3 ? 'crouch' : t < D - .2 ? 'guard' : 'block', eye: t > T.scan[0] ? 'w' : 'f', tiembla: Math.exp(-d * 3) }; }
  const a = [Q.REB, 8, az], b = [fx, 0, fz], vo = { dur: Math.max(.25, T.cae - D), h: 30 }, V = typeof peleaVueloTN === 'function' ? peleaVueloTN(t, D, a, b, vo) : { x: lerp(a[0], b[0], seg(t, D, T.cae)), y: 20, z: lerp(a[2], b[2], seg(t, D, T.cae)), rot: -1.2, u: seg(t, D, T.cae) };
  if (t < T.cae) return { x: V.x, y: V.y, z: V.z, p: 'tuck', rot: V.rot, eye: 'w', vuela: [D, a, b, vo], lineas: 1 };
  /* --- en el suelo: «Hace todo lo que yo hago.»; se levanta para el frente --- */
  const tSe = S.todo - .35, tUp = T.frente[0] + .15;
  if (t < tSe) return { x: fx, y: 0, z: fz, p: 'sit', tumbado: .8, eye: 's', can: .5, vuela: t < T.cae + .4 ? [D, a, b, vo] : null };
  if (t < tUp) return { x: fx, y: 0, z: fz, p: 'sit', tumbado: .8 * (1 - sm(seg(t, tSe, tSe + .35))), eye: t < S.todoE + .3 ? 'o' : 'o', can: .55, flip: false };
  if (t < tUp + .35) return { x: fx, y: 0, z: fz, p: 'crouch', eye: 'o', can: .4 };
  /* --- de pie, detrás de la Copia: «¿Lista?» … --- */
  const tE = S.espejo, tE1 = tE + 1.0, [mx, mz] = Q.MR, giro = tE1 + .1;
  if (t < tE) return { x: fx, y: 0, z: fz, p: 'stand', eye: t > T.quietas && t < S.lista - .3 ? 'w' : 'o', can: .3 };
  /* --- el espejo: lo saca (destello) y se planta delante de ella, de cara a ella, con el espejo en alto --- */
  if (t < tE1) { const u = seg(t, tE + .15, tE1), sale = t < tE + .15; return { x: lerp(fx, mx, sm(u)), y: sale ? 0 : bote(26, 2), z: lerp(fz, mz, sm(u)), p: sale ? 'reach' : tejPasosDN(t, 14), eye: 'f', espejo: { cara: 1 } }; }
  const tD = T.atascoCopia + .7, tD1 = tD + .55, [rfx, rfz] = Q.RF;
  if (t < tD) return { x: mx, y: 0, z: mz, p: 'reach', flip: t >= giro, eye: t > T.atascoCopia ? 'w' : 'f', espejo: { cara: lerp(1, .2, sm(seg(t, giro, giro + .25))) } };
  /* --- deja el espejo en el suelo, apoyado, y se aparta --- */
  if (t < tD1) return { x: mx, y: 0, z: mz, p: 'crouch', flip: true, eye: 'w', espejo: { suelo: seg(t, tD, tD1 - .15) } };
  if (t < tD1 + .45) { const u = seg(t, tD1, tD1 + .45); return { x: lerp(mx, rfx, u), y: bote(20, 1.2), z: lerp(mz, rfz, u), p: tejPasosDN(t, 10), flip: true, eye: 'w' }; }
  /* --- ¡PFFFT!: se agacha y se tapa --- */
  if (t < Y.A) { const pf = T.pfft, ag = t >= pf - .05 && t < pf + 1.2; return { x: rfx, y: 0, z: rfz, p: ag ? 'crouch' : 'stand', flip: true, eye: ag ? 's' : 'w', sy: ag ? .96 : 1 }; }
  /* =========== YA ESTÁ =========== */
  const tH = Y.yaesta - .5, tH1 = tH + .35, [hx, hz] = Q.RH, tP0 = T.tapa - .75, tP1 = T.tapa - .45, tP2 = T.tapa + .35;
  if (t < tH) return { x: rfx, y: 0, z: rfz, p: 'stand', flip: true, eye: 'o', can: .25 };
  /* se quita la fedora («Ya está.») y la lleva en el ala */
  if (t < tH1) { const u = seg(t, tH, tH1); return { x: rfx, y: 0, z: rfz, p: 'chopUp', flip: true, eye: 'o', hat: u < .5 ? 1 : 0, sombrero: u >= .5 ? 'mano' : null }; }
  if (t < tP0) return { x: rfx, y: 0, z: rfz, p: 'stand', flip: true, eye: t > S.A && t < Y.yaestaE ? 'o' : 'o', hat: 0, sombrero: 'mano' };
  if (t < tP1) { const u = seg(t, tP0, tP1); return { x: lerp(rfx, hx, u), y: bote(20, 1), z: lerp(rfz, hz, u), p: tejPasosDN(t, 10), flip: true, eye: 'o', hat: 0, sombrero: 'mano' }; }
  /* se agacha y la pone boca abajo sobre el espejo */
  if (t < tP2) return { x: hx, y: 0, z: hz, p: 'crouch', flip: true, eye: t > T.tapa ? 's' : 'o', hat: 0, sombrero: 'baja' };
  /* de pie, sin sombrero; «Casi.»: un saltito, contento */
  const salta = Y.casi + .05, sh = t > salta && t < salta + .42 ? Math.sin(seg(t, salta, salta + .42) * PI) * 7 : 0;
  return { x: hx, y: sh, z: hz, p: 'stand', flip: true, eye: t > T.vuelve - .1 && t < Y.casi - .2 ? 'w' : 'o', hat: 0 }; }
/* dónde lleva la fedora en el ala (para sombreroEspejoDN o.de) */
const tejManoDN = (R, agachado) => [R.x + (R.flip ? -1 : 1) * (agachado ? 16 : 19), agachado ? 10 : 15, R.z - 2];

/* LA COPIA en el tejado: { x, z, o (opciones de copiaMT / atascoDN), atasco (opciones de atascoDN o null) } */
function tejCopDN(t, T) { const S = DNREJ, Y = DNYA, Q = TEJ_DN;
  if (t < S.tejado + .9) return null;
  const tc = T.tacsFrente;
  /* sale de la caseta: 4 tacs hasta CA; espera; tres tacs hasta delante de la Reserva */
  const W1 = tejTacsDN(t, S.tejado + .9, [Q.PUERTA[0] + 6, Q.PUERTA[1] - 4], Q.CA, 4, .55), W2 = tejTacsDN(t, tc[0], Q.CA, Q.CF, 3, (tc[3] - tc[0]) / 3), W = t < tc[0] ? W1 : W2;
  const o = { flip: false, anda: W.anda, fase: W.fase, clavel: 1 };
  /* lo impreso: las barras del frente (la guardia de la Reserva) y la de cuando se mira (a ella misma: la misma postura) */
  const [f0, f1] = T.frente, [m0, m1] = T.scanMira;
  if (t >= f0) { o.pose = 'guard'; o.poseDe = t < f1 ? 'stand' : 'guard'; if (t < f1) o.scan = seg(t, f0, f1); }
  if (t >= m0 && t < m1) { o.poseDe = 'guard'; o.scan = seg(t, m0, m1); }
  /* el destello de las barras le da un temblor; al quedarse quietas, nada */
  let at = null;
  if (t >= T.atascoCopia) { at = { t0: T.atascoCopia };
    if (t >= Y.A) { const u = 1 - sm(seg(t, T.tapa, T.tapa + 1.5)); at = { u };
      /* vuelve en sí: la barra le pasa una vez más y le deja el pato de pie de siempre */
      if (t >= T.vuelve) { o.pose = 'stand'; o.poseDe = 'guard'; if (t < T.vuelve + .75) o.scan = seg(t, T.vuelve, T.vuelve + .75); } } }
  return { x: W.x, z: W.z, o, atasco: at }; }

/* LA RESERVA: las opciones de reservaDN */
function tejResDN(t, T) { const o = { flip: true };
  const [e0, e1] = T.eco3, [s0, s1] = T.scan, [f0, f1] = T.frente;
  if (t >= e0) { o.pose = 'guard'; o.poseDe = 'stand'; if (t < e1) o.devuelve = seg(t, e0, e1); }
  if (t >= s0) { o.pose = 'kick'; o.poseDe = 'guard'; o.devuelve = t < s1 ? seg(t, s0, s1) : undefined; }
  if (t >= f0) { o.pose = 'guard'; o.poseDe = 'kick'; o.devuelve = t < f1 ? seg(t, f0, f1) : undefined; }
  if (o.devuelve === undefined) delete o.devuelve;
  /* la patada devuelta: pega justo en `devuelta` */
  const D = T.devuelta, G = .9; if (t > D - G / 2 && t < D + G / 2) { o.golpe = (t - (D - G / 2)) / G; o.alcance = TEJ_DN.ALC; }
  /* el rebote de la patada de Ramiro en la consola: un temblor */
  { const d = t - T.patada; if (d > 0 && d < 1) o.vibra = .5 * Math.exp(-d * 4); }
  /* en blanco; y con el ¡PFFFT!, de bruces */
  if (t >= T.blanco) { o.blanco = seg(t, T.blanco, T.blanco + 1.2); delete o.pose; delete o.poseDe; delete o.devuelve; }
  if (t >= T.pfft + .35) o.tumba = sm(seg(t, T.pfft + .35, T.pfft + .9));
  return o; }

/* EL TEJADO EN UN INSTANTE: el decorado con todos (lo comparten las dos escenas). o.gris, o.lluvia, o.dawn */
function tejTejadoDN(t, T, o = {}) { const S = DNREJ, Q = TEJ_DN, R = tejRamDN(t, T), C = tejCopDN(t, T), Ro = tejResDN(t, T), [rsx, rsz] = Q.RS;
  const puerta = clamp(seg(t, S.tejado, S.tejado + .5) - seg(t, S.tejado + 3.2, S.tejado + 3.8));
  const espejoSuelo = R && R.espejo && R.espejo.suelo != null ? R.espejo.suelo : (t >= T.atascoCopia + .7 + .4 ? 1 : 0);
  const items = put_ => {
    /* la Reserva */
    if (typeof reservaDN === 'function') reservaDN(put_, t, rsx, rsz, Ro); else if (typeof copiaMT === 'function') copiaMT(put_, t, rsx, rsz, { flip: true, tumba: Ro.tumba });
    /* la Copia (atascada, con atascoDN) */
    if (C) { if (C.atasco && typeof atascoDN === 'function') atascoDN(put_, t, C.x, C.z, { ...C.o, ...C.atasco }); else if (typeof copiaMT === 'function') copiaMT(put_, t, C.x, C.z, C.o); }
    /* Ramiro */
    if (R) { if (typeof ramDueloTN === 'function') ramDueloTN(put_, t, R.x, R.y, R.z, { p: R.p, eye: R.eye, hat: R.hat ?? 1, flip: R.flip, rot: R.rot, sx: R.sx, sy: R.sy, cansado: R.can, tiembla: R.tiembla, tumbado: R.tumbado, zs: R.zs });
      if (R.vuela && typeof estelaTN === 'function') put_(R.z + .5, () => estelaTN(t, ...R.vuela));
      /* el espejo en el ala */
      if (R.espejo && R.espejo.suelo == null) { const dir = R.flip ? -1 : 1, br = Math.exp(-Math.max(0, t - T.espejo) * 3) * (t >= T.espejo - .05 ? 1 : 0) + .5 * Math.exp(-Math.max(0, t - T.mira) * 2.4) * (t >= T.mira ? 1 : 0);
        put_(R.z - 1.2, () => tejEspejoDN(t, R.x + dir * 13, 27 + (R.y || 0), R.z - 1.2, { cara: R.espejo.cara, brillo: br })); } }
    /* el espejo, apoyado en el suelo delante de ella (hasta que lo tapa la fedora) */
    if (espejoSuelo > 0 && t < T.tapa) { const [ex, ez] = Q.MIR, u = sm(espejoSuelo), sx_ = R ? R.x - 15 : ex;
      put_(ez - .5, () => { if (u < 1) tejEspejoDN(t, lerp(sx_, ex, u), lerp(12, 6.5, u), ez, { cara: .28, rot: lerp(0, -.5, u) });
        else { const p = PJ(ex, -.2, ez), s = PS(ez); ctx.fillStyle = 'rgba(30,30,40,.3)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1], 7 * s, 1.6 * s, 0, 0, TAU); ctx.fill(); tejEspejoDN(t, ex, 6.5, ez, { cara: .28, rot: -.5, brillo: t < Y_A_DN() ? .25 + .2 * Math.sin(t * 5) : .12 }); } }); }
    /* la fedora: en el ala, bajando sobre el espejo, y ya puesta */
    if (R && (R.sombrero || t >= T.tapa - .45)) { const ag = R.p === 'crouch', de = tejManoDN(R, ag);
      put_(Q.MIR[1] - 1, () => { if (typeof sombreroEspejoDN === 'function') sombreroEspejoDN(Q.MIR[0], 0, Q.MIR[1], { t, tapa: T.tapa, de: t < T.tapa + .1 ? de : undefined, espejo: false }); }); }
    /* el reflejo en la cara de la Copia, cuando se mira */
    if (C && R && R.espejo && t >= T.mira - .1 && t < T.atascoCopia + .4) { const a = Math.sin(seg(t, T.mira - .1, T.atascoCopia + .4) * PI), dir = R.flip ? -1 : 1;
      put_(C.z - 2, () => tejReflejoDN(a, [R.x + dir * 13, 27, R.z - 1.2], [C.x + 20, 34, C.z - 1])); }
    /* ¡CLONC! y ¡PAF! */
    put_(-300, () => { const P = T.patada, D = T.devuelta;
      if (t >= P && t < Math.min(P + .9, T.scan[0] - .1)) { if (typeof boingTN === 'function') boingTN(t, P, Q.GOLPE + 26, 30, Q.RA[1] + 20, .9); tejOnoDN('¡CLONC!', t, P, Q.GOLPE + 30, 70, Q.RA[1], { col: '#e6ecf6', dur: .8, k: 1.1 }); }
      if (t >= D && t < D + .7 && typeof impactoTN === 'function') impactoTN(t, D, Q.REB + 6, 26, Q.RA[1] - 2, 1, { txt: '¡PAF!' }); });
    /* los folios que escupe el atasco y se quedan en el tejado */
    if (t >= T.pfft && typeof folioDN === 'function') for (let i = 0; i < 9; i++) { const x = -700 + hsh(i, 4.1) * 520, z = 540 + hsh(i, 5.3) * 200; if (Math.abs(x - Q.CF[0]) < 40 && Math.abs(z - Q.CF[1]) < 30) continue; put_(z, () => folioDN(t, x, 0, z, { cae: T.pfft + .4 + i * .17, alto: 170, dur: 1.6, rot: hsh(i, 6.6) * 3, seed: 40 + i })); }
    if (o.items) o.items(put_);
  };
  const color = put_ => { put_(() => { if (!C) return;
    if (C.atasco && typeof atascoDN === 'function') atascoDN((z, f) => { ctx.save(); f(); ctx.restore(); T0(); }, t, C.x, C.z, { ...C.o, ...C.atasco, capa: 'color' });
    else tejClavelDN(t, C.x, C.z, C.o); }); };
  if (typeof tejadoDN === 'function') tejadoDN(t, { pct: tejPctDN(t, T), atasco: T.atasco, pfff: T.pfft - T.atasco, puerta, ritmo: T.ritmo, gris: o.gris, lluvia: o.lluvia, dawn: o.dawn, items, color });
  else fill('#5a5c64');
  return { R, C }; }
/* el principio de DNYA (para el brillo del espejo) */
const Y_A_DN = () => DNYA.A;

/* =========================== EL TEJADO: LOS PLANOS =========================== */
function tejTejadoPlanosDN(t, T) { const S = DNREJ, Q = TEJ_DN, [rsx] = Q.RS;
  const C = { llega: tejCamDN(-380, 760, .95, 120, -40, { d: 900, alt: 190 }), consola: tejCamDN(-468, 612, 2.9, 0, 200, { d: 440, alt: 80 }),
    dos: tejCamDN(-478, 604, 3.6, 0, 180, { d: 420, alt: 70 }), reserva: tejCamDN(rsx, 606, 5.6, 0, 170, { d: 360, alt: 60 }),
    patada: tejCamDN(-490, 602, 3.4, 0, 170, { d: 440, alt: 70 }), scan: tejCamDN(rsx + 14, 606, 6, 0, 180, { d: 340, alt: 55 }), cae: tejCamDN(-540, 600, 3.2, 0, 170, { d: 440, alt: 70 }),
    suelo: tejCamDN(-650, 590, 4.6, 0, 170, { d: 330, alt: 45 }), copia: tejCamDN(-670, 606, 5, 0, 170, { d: 340, alt: 50 }),
    frente: tejCamDN((Q.CF[0] + rsx) / 2 - 22, 604, 4.2, 0, 170, { d: 400, alt: 55 }), pantalla: tejCamDN(-400, 620, 4.4, 0, 450, { d: 400, alt: 90 }),
    lista: tejCamDN(-590, 596, 5, 0, 190, { d: 360, alt: 50 }), espejo: tejCamDN(-470, 596, 3.6, 0, 180, { d: 420, alt: 60 }),
    mira: tejCamDN(-565, 604, 5.2, 0, 200, { d: 360, alt: 50 }), blanco: tejCamDN(rsx + 25, 606, 5.6, 0, 170, { d: 360, alt: 60 }),
    escaner: tejSitioDN('escaner', tejCamDN(200, 900, 1.5, 280, 20, { d: 900, alt: 230 })), todos: tejCamDN(-440, 640, 2.3, 0, 200, { d: 520, alt: 110 }) };
  const L = [[S.tejado, 'llega', 1.05], [S.pct64 - .1, 'consola', 1.04], [S.apaga - .2, 'dos', 1.02], [S.eco3 - .15, 'reserva', 1.03], [S.patada - .2, 'patada', 1.0], [T.scan[0] - .08, 'scan', 1.04],
    [T.scan[1] + .03, 'cae', 1.0], [T.cae + .9, 'suelo', 1.04], [S.hacia - .2, 'copia', 1.02], [T.tacsFrente[0] + .6, 'frente', 1.1], [S.pct88 - .15, 'pantalla', 1.03], [S.lista - .25, 'lista', 1.06],
    [S.espejo - .1, 'espejo', 1.02], [S.mira - .05, 'mira', 1.08], [T.blanco - .25, 'blanco', 1.04], [T.atasco - .25, 'escaner', 1.02], [T.pfft + .75, 'todos', 1.03]];
  const P = tejPlanoDN(t, L, C);
  return { P, cam: tejTiemblaDN(P.cam, t, [[T.patada, .7], [T.devuelta, .8], [T.cae, .5], [T.atasco, .6], [T.pfft, 1.2]]) }; }

/* =========================== ALMAGRE: LLUEVEN FOLIOS =========================== */
function tejFoliosDN(t, T) { const S = DNREJ, Q = TEJ_DN, V = DNV.PLAZA, F = T.folios;
  const [carId, carX, carZ, carDx] = Q.CAJAS[0];
  const C = { gen: tejCamDN(270, 760, 2.3, 0, 170, { d: 900, alt: 150 }), grupo: tejCamDN(-370, 740, 1.9, 40, 90, { d: 760, alt: 120 }),
    carmen: tejCamDN(carX + carDx * 44, carZ - 26, 4.4, 40, 10, { d: 380, alt: 50 }) };
  const P = tejPlanoDN(t, [[F, 'gen', 1.04], [T.cajas[0] - .5, 'grupo', 1.04], [S.narra4 - .3, 'carmen', 1.05]], C);
  camSet(P.cam); fill('#000');
  const items = put_ => {
    /* las copias grises: se quedan en blanco, una tras otra, y caen como folios */
    Q.GRISES.forEach(([id, i], j) => { const p = V.grises[i]; if (!p) return; const tb = T.blancos[Q.ORDEN_BLANCO[j]] ?? T.blancos[T.blancos.length - 1];
      if (typeof grisDN === 'function') grisDN(put_, t, id, {}, p[0], p[1], { flip: p[0] > 0, blanco: tb }); });
    /* las cajas de ARCHIVO: se abren y sale de un salto quien estaba dentro */
    Q.CAJAS.forEach(([id, x, z, dx], j) => { const ab = T.cajas[j] ?? T.cajas[T.cajas.length - 1], u = seg(t, ab + .35, ab + .95), fuera = t >= ab + .35;
      put_(z - 26, () => { if (typeof cajaArchivoDN === 'function') cajaArchivoDN(t, x, 0, z, { dentro: t < ab, abre: ab, quien: id }); });
      if (fuera) { const yy = 46 * Math.sin(u * PI) + (u < .5 ? 18 * (1 - u * 2) : 0), xx = x + dx * 44 * sm(u), zz = lerp(z + 2, z - 26, sm(u)), ale = t > ab + 1.1;
        vecTP(put_, t, id, { wide: !ale || t > S.narra4 - .3, happy: ale && t < S.narra4 - .3 }, xx, zz, { y: yy, flip: dx < 0 }); } });
    /* la lluvia de folios */
    if (typeof foliosDN === 'function') foliosDN(t, F, { put_ });
  };
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: 10, local: { estado: 'vacio' }, puesto: true, items });
  else fill('#7a8a9a');
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.plaza : { tone: [255, 250, 240], vig: .38 });
  POS.tequila = 0;
  fadeTo('#fff', .85 * (1 - seg(t, F, F + .45))); fadeTo('#000', seg(t, S.END - .45, S.END - .02)); }

/* =========================== EL TEJADO (DNREJ) =========================== */
function sceneTejadoDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNREJ, T = tejTiemposDN();
  if (t < S.arco) { tejSieteDN(t, T); return; }
  if (t < S.tejado) { tejArcoDN(t, T); return; }
  if (t >= T.folios) { tejFoliosDN(t, T); return; }
  const PL = tejTejadoPlanosDN(t, T); camSet(PL.cam); fill('#000');
  tejTejadoDN(t, T, {});
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.tejado : { tone: [220, 224, 232], vig: .58 });
  if (typeof tejadoPostDN === 'function') tejadoPostDN(t, { atasco: T.atasco, pfff: T.pfft - T.atasco });
  POS.megafonia = H;
  fadeTo('#000', seg(t, T.folios - .3, T.folios - .02) * .6); }

/* =========================== YA ESTÁ (DNYA) =========================== */
function sceneYaDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const Y = DNYA, T = tejTiemposDN(), Q = TEJ_DN, [cfx, cfz] = Q.CF, [hx, hz] = Q.RH, [ex, ez] = Q.MIR;
  const C = { despues: tejCamDN(-460, 600, 2.6, 0, 200, { d: 480, alt: 85 }), ya: tejCamDN(-480, 592, 5.4, 0, 190, { d: 340, alt: 50 }), tapa: tejCamDN(ex + 4, ez, 8, 0, 160, { d: 260, alt: 26 }),
    copia: tejCamDN(cfx, cfz, 5.6, 0, 180, { d: 340, alt: 50 }), dos: tejCamDN(-495, 596, 4.2, 0, 180, { d: 380, alt: 55 }), cuac: tejCamDN(cfx + 6, cfz, 9.5, 0, 240, { d: 300, alt: 40 }),
    casi: tejCamDN(hx - 22, hz, 7.0, 0, 200, { d: 300, alt: 40 }), fin: tejCamDN(-470, 620, 2.2, 0, 200, { d: 520, alt: 100 }) };
  const P = tejPlanoDN(t, [[Y.A, 'despues', 1.06], [Y.yaesta - .55, 'ya', 1.02], [T.tapa - .55, 'tapa', 1.03], [Y.eco4 - .1, 'copia', 1.04], [Y.vuelve - .05, 'dos', 1.03], [Y.cuac - .15, 'cuac', 1.05],
    [Y.casi - .2, 'casi', 1.03], [Y.casiE + .5, 'fin', .9]], C);
  camSet(P.cam); fill('#000');
  /* en el «Cuac» Rejilla recupera un poco de color y la lluvia afloja */
  const r = sm(seg(t, T.resuelve, T.resuelve + 2.6));
  tejTejadoDN(t, T, { gris: lerp(.9, .72, r), lluvia: lerp(.6, .35, r), dawn: lerp(.82, .9, r) });
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.tejado : { tone: [220, 224, 232], vig: .58 });
  POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, Y.A, Y.A + .45)); fadeTo('#000', seg(t, Y.END - .8, Y.END - .02)); }

/* lo que se pinta una vez: los sprites, las cartulinas y los decorados a las escalas de cada plano se guardan en caché la primera vez que se
   dibujan; sin esto, el primer cuadro de cada plano tarda de 200 a 400 ms. Se dibuja un cuadro de cada plano durante la carga */
LOAD_MO.push(['Subiendo al tejado de Rejilla…', () => { if (typeof DNREJ === 'undefined') return; const S = DNREJ, Y = DNYA, P0 = typeof POS !== 'undefined' ? POS : null;
  const L = [S.siete + .5, S.porque + .1, S.eco5 + .1, S.clavel + .1, S.arco + .3, S.p447 + .2, S.atascarnos + .1, S.tejado + .6, S.pct64 + .2, S.apaga + .1, S.eco3 + .1, S.patada + .3, S.patada + 1.0,
    S.patada + 2.6, S.todo + .2, S.hacia + .2, S.frente + 1.0, S.pct88 + .2, S.lista + .1, S.espejo + .3, S.mira + 1.5, S.mira + 3.2, S.pct99 + 1.7, S.pct99 + 3.8, S.folios + .3, S.folios + 3, S.narra4 + .3,
    Y.A + .5, Y.yaesta + .2, Y.tapa, Y.eco4 + .2, Y.vuelve + .2, Y.cuac + .2, Y.casi + .2, Y.casiE + 1];
  for (const t of L) { try { if (typeof POS !== 'undefined') POS = {}; (t < Y.A ? sceneTejadoDN : sceneYaDN)(t); } catch (e) { /* la escena se prueba en el barrido; aquí solo se calienta */ } }
  if (P0) POS = P0; }]);
