/* =====================================================================
   OPERACIÓN TÓNER · LA VENTANA, CONSERVACIÓN y AL ARCHIVO (agente E)
   sceneVentanaTN (TNVEN): la planta 30, jueves a las 8:40. Lina, Alba y una caja de cartón con sombrero cruzan por el pasillo del fondo.
     La ventana que Ramiro abrió de una patada sigue abierta… y tapada con plástico: se hincha como una vela y, por fuera, un avión que no
     pudo salir. «Así no entra frío.» «Ni sale nada.» (dos becarios que no dejan de sellar). La caja, quieta ante la ventana: «...Cuac.»
   sceneConservaTN (TNCOP): la copistería de la planta 50, a las 8:55. El estante de lo ya conservado (y una funda vacía: RESERVADO · JUEVES
     9:00). Blas, con su flor en la mano, junto a la bandeja; el operario de la visera, con su lista. «¿Duele?» «No lo sé. Usted es el
     primero.» Se enciende la máquina; Blas se tumba; una caja de cartón avanza pegada a la pared del fondo y se queda quieta cada vez que
     el operario mira. «Plastificando en tres. Dos.»: una pata sale de la caja, ¡PAF!, y arranca el enchufe. Por la otra bandeja sale, sola,
     la flor: plastificada. Blas, entero. «Para eso sí.» «Dirección baja.»: tac, tac, tac; la luz de la puerta y una sombra rectangular.
   sceneArchivoTN (TNARC, después del duelo: misma sala, mismo momento): dos becarios muy educados con una caja de ARCHIVO de la talla 46.
     Madame Dúplex da un paso al frente y lee bien el reglamento: para archivar a alguien tiene que constar. La lista, hoja a hoja. «No
     consta. Era observador.» «Lo que no consta...» «...se expulsa.» Lina le pone el sombrero. «Expulsado.» «Expulsado.» Tac, tac, tac.
   Todo es función de t. Los instantes son los de la música (SON_TN, leída al dibujar y con guarda); si falta, las mismas cuentas desde las
   marcas. La copistería de «Conservación» (conSalaTN) coloca las mismas piezas en los mismos sitios que dueSalaTN (54_duelo.js) y acaba como
   esta la espera; «Al archivo» usa dueSalaTN(t, dueRestosTN()) tal cual (con conSalaTN de reserva). Lo de otros módulos se llama con guarda.
   Las cámaras: la sala es muy ancha y los que miran (TNV.MIRAN) están en primer término, a la izquierda: los planos de quien está al fondo
   se ruedan desde más allá de ellos (a quien quede a menos de 60 cm del objetivo no se le dibuja: conVecTN).
   ===================================================================== */
/* ---------- ayudas de las tres escenas ---------- */
/* un instante de la tabla de la música, o el de reserva */
const conSonTN = (k, def) => (typeof SON_TN !== 'undefined' && SON_TN && SON_TN[k] != null) ? SON_TN[k] : def;
/* una cámara que encuadra el punto (x, z) del suelo: ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae el suelo en pantalla
   (unidades, + hacia abajo); o.d (a qué distancia está la cámara), o.alt (su altura en cm), o.dx (desplazada a un lado: escorzo) */
const conCamTN = (x, z, ps, pie = 330, o = {}) => cEncXCB(x, z, ps, 0, pie, x + (o.dx ?? 0), z - (o.d ?? 330), -(o.alt ?? 60));
/* hacia dónde mira cada uno: los patos se dibujan mirando a la derecha y los de cartón (y Dúplex) a la izquierda */
const conMiraTN = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
/* el respingo de quien se vuelve o se asusta en t0 */
const conBoteTN = (t, t0, h = 7, d = .22) => Math.sin(seg(t, t0, t0 + d) * PI) * h;
/* la megafonía mientras dice una línea (de a hasta b): cuánto vibra la bocina */
const conMegaTN = (t, a, b) => t > a - .1 && t < b - .3 ? .65 + .35 * Math.sin(t * 19) : 0;
/* un personaje del elenco, si no está pegado al objetivo (ni detrás de él) */
function conVecTN(put_, t, id, f, x, z, o = {}) { if (z - CAM.z < 60) return; vecTP(put_, t, id, f, x, z, o); }
/* Lina, con su paraguas rosa cerrado (o.paraguas: cuánto lo inclina) */
function conLinaTN(put_, t, f, x, z, o = {}) { if (z - CAM.z < 60) return; const fl = !!o.flip, y = o.y ?? 0;
  vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (typeof nocParaguasRR === 'function') nocParaguasRR(x + (fl ? 10 : -10), y, z, !fl, o.paraguas ?? (fl ? .12 : -.12)); if (o.after) o.after(); } }); }
/* Alba (la 48, con su lazo) */
function conAlbaTN(put_, t, f, x, z, o = {}) { conVecTN(put_, t, 'b48', { lazo: true, sinCorbata: true, ...f }, x, z, o); }
/* Blas, sin la flor en la diadema: o.flor = 'mano' (la lleva en la mano), 'plast' (plastificada, como en el duelo), o nada */
function conBlasTN(put_, t, f, x, z, o = {}) { if (z - CAM.z < 60) return; const fl = !!o.flip, y = o.y ?? 0, d = fl ? 1 : -1;
  blasTN(put_, t, { flor: false, ...f }, x, z, { ...o, after: () => {
    if (o.flor === 'mano') { if (typeof florTN === 'function') florTN(x + d * 22, y + 18 + (o.florY ?? 0), z - 2, 1, { flip: !fl }); }
    else if (o.flor === 'plast') { if (typeof florPlastTN === 'function') florPlastTN(x + d * 13 + (o.florX ?? 0), y + 19 + (o.florY ?? 0), z - 1, 1, { rot: d * .1 }); }
    if (o.after) o.after(); } }); }
/* la caja de diálogo: arriba (los que hablan están en la mitad de abajo) o abajo */
function conCajaTN(arriba) { for (const k of ['becarioA', 'becario', 'lina', 'ramiro', 'duplex', 'blas', 'copia', 'b48', 'megafonia']) POS[k] = arriba ? H : 0; }
/* algo dibujado solo a un lado de una x de pantalla (lo que entra en la máquina o sale de ella): lado −1, a la izquierda de xpx; 1, a la derecha */
function conClipTN(xpx, lado, fn) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); if (lado < 0) ctx.rect(0, 0, xpx, H); else ctx.rect(xpx, 0, W - xpx, H); ctx.clip(); T0(); fn(); ctx.restore(); T0(); }

/* =====================================================================
   LA VENTANA · la planta 30, jueves 21 de enero, 8:40
   Planos: la planta, sellando (en cada mesa, la foto de una planta; en el reloj, el «17:00»): tres cruzan por el fondo · la ventana, sola:
   el plástico se hincha, se tensa de golpe (¡FLAP!) y afloja · los tres, con la ventana detrás · dos mesas: «Así no entra frío.» «Ni sale
   nada.» · la caja, quieta bajo la ventana; el plástico se hincha hacia ella: «...Cuac.» Corte.
   ===================================================================== */
/* quién está dónde: la caja, Alba y Lina, en el pasillo del fondo (por detrás de la mesa vacía de la ventana); M1 y M2, las mesas de los dos
   que contestan; LIBRES, las mesas que no pone oficinaMN; X0, de cuánto más a la derecha vienen andando. Alba queda detrás de la mesa
   vacía y Lina, en el hueco entre dos mesas: las cámaras de esos planos van altas (230 cm), para verlas enteras por encima del tablero */
const VEN_TN = { CAJA: [-735, 955], ALBA: [-625, 955], LINA: [-450, 950], M1: [0, 840], M2: [300, 840], LIBRES: [[-600, 840], [0, 840], [300, 840]], X0: 430 };
/* un becario sellando en su mesa (como los de oficinaMN, pero con nombre: habla): ph = la fase de su sello; tipo = lo que lleva de color */
function venMesaTN(put_, t, id, f, x, z, ph, tipo) { const golpe = ph < .16, y = 32 - (golpe ? 3 : 0);
  conVecTN(put_, t, id, f, x, z + 40, { y, after: () => { if (tipo && typeof lunAdornoMN === 'function') lunAdornoMN(id, f, x, y, z + 40, tipo, 1); } });
  put_(z - 36, () => { if (typeof ssSello === 'function') { ssPapeles(x - 20, 56, z - 2, 5); ssSello(x + 30, 56, z - 2, golpe ? ph / .16 : 1); } if (typeof fotoPlantaTN === 'function') fotoPlantaTN(x + 52, 56, z - 6, 1); }); }
function sceneVentanaTN(t) { T_TP = t; SOL.on = 0; const S = TNVEN, Q = VEN_TN, A = S.A, HI = conSonTN('hinchas', [S.ventana + .3, S.caja + .4]), G0 = conSonTN('sellosG0', S.planta30), paso = conSonTN('paso', .625);
  /* ----- los tres: vienen andando por el pasillo del fondo y se paran ante la ventana ----- */
  const tPara = S.ventana - .3, u = seg(t, A - .5, tPara), dx = Q.X0 * Math.pow(1 - u, 1.5), anda = u < 1, paso2 = anda ? andarTP(t, .17) : {}, sube = anda ? Math.abs(Math.sin(t * 10)) * 1.6 : 0;
  const [cx, cz] = Q.CAJA, [ax, az] = Q.ALBA, [lx, lz] = Q.LINA, tMiraA = S.laventana - .5, tMiraL = S.laventana + .25;
  /* ----- el plástico: cada hinchazón dura 2,4 s; a los 1,3 se tensa de golpe, como una vela, y afloja ----- */
  const hin = h0 => { const v = (t - h0) / 2.4; return v < 0 || v > 1.3 ? null : v < .54 ? lerp(-.35, 1, Math.pow(v / .54, 1.7)) : lerp(1, -.3, sm((v - .54) / .7)); }, hincha = hin(HI[0]) ?? hin(HI[1]) ?? undefined;
  /* ----- las cámaras ----- */
  const gen = cEnc(-300, 900, 1.45, -105, 30, -160, -215), ven = cEncXCB(-760, 1000, 5.0, -192, 0, -700, 620, -175), tres = cEncXCB(-610, 955, 3.4, -60, 150, -610, 600, -230),
    mesa = x => cEncXCB(x + 16, 880, 6, 0, 480, x + 16, 670, -110), caja = cEncXCB(-700, 955, 2.6, -80, 0, -700, 560, -230);
  camSet(planoTP(t, [[A, torLentoMN(gen, A, S.ventana, 1.1)], [S.ventana, torLentoMN(ven, S.ventana, S.laventana, 1.05)], [S.laventana - .15, torLentoMN(tres, S.laventana, S.plastificadoE, 1.05)],
    [S.frio - .15, torLentoMN(mesa(Q.M1[0]), S.frio, S.frioE, 1.04)], [S.nisale - .15, torLentoMN(mesa(Q.M2[0]), S.nisale, S.nisaleE, 1.05)], [S.caja - .1, torLentoMN(caja, S.caja, S.END, 1.18)]]));
  fill('#000');
  const fase = k => ((((t - G0) / paso + k * .5 + .08) % 1) + 1) % 1;
  oficinaMN(t, { hour: 8.67 + (t - A) / 3600, sellan: 1, libres: Q.LIBRES, mesa: (x, z) => { if (typeof fotoPlantaTN === 'function') fotoPlantaTN(x + 52, 56, z - 6, 1); }, items: put_ => {
    put_(999.6, () => { if (typeof ventanaPlastTN === 'function') ventanaPlastTN(t, { hincha, viento: .6 }); });
    put_(998.5, () => { if (typeof relojCincoTN === 'function') relojCincoTN(OF.CLOCK.x, -OF.CLOCK.y, 999); });
    /* la mesa vacía de la ventana (nadie quiere ese sitio): su foto de planta sigue ahí */
    put_(Q.LIBRES[0][1] - 36, () => { if (typeof fotoPlantaTN === 'function') fotoPlantaTN(Q.LIBRES[0][0] + 52, 56, Q.LIBRES[0][1] - 6, 1); if (typeof ssPapeles === 'function') ssPapeles(Q.LIBRES[0][0] - 20, 56, Q.LIBRES[0][1] - 2, 2); });
    /* los dos que contestan sin dejar de sellar */
    venMesaTN(put_, t, 'becario', { blink: blinkAt(t, 7) }, ...Q.M1, fase(0), 'bufanda'); venMesaTN(put_, t, 'becarioA', { sad: t >= S.nisale - .2, blink: blinkAt(t, 8) }, ...Q.M2, fase(1), 'flor');
    /* la caja (Ramiro), Alba y Lina */
    ramiroCajaTN(put_, t, cx + dx, cz, { walk: anda, flip: true, y: sube });
    conAlbaTN(put_, t, { sad: t >= tMiraA, wide: win(t, tMiraA, tMiraA + .5), ...paso2 }, ax + dx, az, { y: sube + conBoteTN(t, tMiraA, 5) });
    conLinaTN(put_, t, { sad: t >= tMiraL, ...paso2 }, lx + dx, lz, { y: sube + conBoteTN(t, tMiraL, 4) });
    /* el plástico, cuando se tensa de golpe */
    put_(-900, () => { for (const h0 of HI) ono('¡FLAP!', t, h0 + 1.3, -760, 222, 996, '#e8f2ff', .6); });
  } });
  postFx(t, { tone: [226, 230, 240], vig: .45 });
  conCajaTN(t < S.caja - .1);
  fadeTo('#000', 1 - seg(t, A, A + .8)); }

/* =====================================================================
   CONSERVACIÓN · la copistería de la planta 50, jueves 21 de enero, 8:55
   Planos: la sala · el estante de lo conservado (y la funda vacía) · la bocina · Blas y el operario · «¿Duele?» · «Usted es el primero.» ·
   los dos · «Después no hace falta.» · la máquina: ¡CLIC!, rojo, ¡DING!, verde · Blas se sube a la bandeja y se tumba (¡PLAF!) · la pared
   del fondo: la caja corre, se para (el operario mira: «?»), corre y se queda tras un palé con el sombrero asomando · los tres, en la puerta
   · Blas, que la cinta se lleva · por debajo de la bandeja: la caja llega al enchufe, sale una pata, ¡PAF! · la máquina, apagada · la bandeja
   de salida: la flor, sola, plastificada (plic) · Blas se incorpora; detrás, por debajo de la bandeja, Ramiro tira la caja y sale andando ·
   Lina y Ramiro · «Para eso sí.» · Blas y Alba, con la flor · «Ni huele.» · la bocina · la sala: cada uno a su sitio · la puerta: tac, tac,
   tac; la luz en la moqueta y, con el último, ella (el mismo encuadre con que empieza el duelo: el corte no se ve).
   ===================================================================== */
/* quién está dónde (lo que no está en TNV): BOC, la bocina de la megafonía (en el dintel del ventanal: [x, altura, z]); O0, el operario junto a
   Blas; O1, en los mandos; O1B, el paso atrás del susto; O2, mirando el enchufe arrancado; OH, escondido detrás de la máquina; CX, las x de la
   caja (escondida tras el palé del fondo · en mitad de la pared · tras el otro palé · tras la máquina · junto al enchufe) y CZ, su z; PUERTA,
   los tres que asoman; RAM, LIN: «Esta vez sí era el enchufe»; BLA2, ALB: ante la bandeja de salida; HX, la cabeza de Blas tumbado (respecto
   a la máquina) y AV, lo que lo arrastra la cinta; SUBE, de pie en la bandeja: [x, altura, z] */
const CON_TN = { BOC: [-330, 238, 997], O0: [-55, 725], O1: [62, 738], O1B: [-15, 690], O2: [-285, 805], OH: [30, 890], CX: [715, 440, 305, 40, -150], CZ: 950,
  PUERTA: { lina: [690, 350], alba: [570, 345], duplex: [450, 350] }, RAM: [20, 650], LIN: [160, 640], BLA2: [165, 742], ALB: [285, 730], HX: -134, AV: 22, SUBE: [-176, 71, -20], TONO: [232, 236, 244], VIG: .42 };
/* los instantes: los de SON_TN (65_musica.js) si está; si no, las mismas cuentas desde las marcas */
let CON_T_TN = null;
function conTiemposTN() { if (CON_T_TN) return CON_T_TN; const S = TNCOP, q = conSonTN('tac', .6), patada = conSonTN('patada', S.patada + .35), florSale = conSonTN('florSale', S.flor + 1.0), sube = conSonTN('sube', S.tumba + .3);
  const tacs = conSonTN('tacsCop', Array.from({ length: 6 }, (_, k) => S.tac + .3 + k * q)), mueve = conSonTN('cajaMueve', [[S.caja + .2, S.caja + .9], [S.caja + 1.5, S.caja + 2.2], [S.tresdos + .3, S.tresdos + .9], [S.tresdosE - .9, S.tresdosE + .3]]);
  return CON_T_TN = { q, patada, florSale, sube, tacs, mueve, entra: conSonTN('tacsEntra', [tacs[tacs.length - 1] + q, tacs[tacs.length - 1] + 2 * q]), enciende: conSonTN('enciende', S.enciende + .2), piloto: conSonTN('piloto', S.enciende + 1.5), tumba: sube + .75, cinta: S.tresdos + .25,
    miraOp: [mueve[0][1] + .05, mueve[1][1] + .12], incorpora: florSale + .9, sale: S.decarton + .55, bajaB: S.decartonE + .1, llega: S.paraesosi - .3, coge: S.miflor - .28, huye: S.baja + 2.9, retira: S.baja + 2.85, puerta: tacs[2] + .1 }; }
/* LA COPISTERÍA DE «CONSERVACIÓN»: las mismas piezas y en los mismos sitios que dueSalaTN (54_duelo.js), para que el duelo empalme, pero con
   la máquina encendida. o.piloto ('rojo' | 'verde'), o.gira (los rodillos giran y sube vapor), o.calor (0…1: el aire tiembla en la boca de
   salida: como la deja el duelo, .45), o.enchufe (0…1: arrancado), o.maquina() (lo que va en las bandejas: se pinta justo después de la
   máquina), o.puerta (0…1: la luz de la puerta sobre la moqueta), o.sombra ([x, z]: de quién es la sombra larga), o.items(put_), o.fx.
   Y lo que deja el duelo (para «Al archivo», si no está dueSalaTN): o.garrafa (false), o.garrafaSuelo, o.pale, o.foliosT0, o.charco, o.sombrero */
function conSalaTN(t, o = {}) { const V = TNV, [PX, PZ] = V.PLA, D = V.DUE, E = V.ENCHUFE, EST = (typeof DUE_TN !== 'undefined' && DUE_TN.ESTANTE) || [-520, 952];
  drawCopisteria(t, { night: 0, fx: o.fx, items: put_ => {
    if ((o.puerta ?? 0) > .01 && typeof copCunaSV === 'function') put_(CP5.ZB - 30, () => copCunaSV(o.puerta, o.sombra ? o.sombra[0] : null, o.sombra ? o.sombra[1] : 0));
    put_(PZ + 32, () => { if (typeof plastificadoraSV === 'function') plastificadoraSV(t, PX, PZ, { piloto: o.piloto, calor: o.gira ? 1 : 0 }); if (o.maquina) o.maquina();
      const cal = o.calor ?? 0; if (cal > .02 && typeof calorTN === 'function') calorTN(t, PX + 126, 86, PZ - 30, .55 + .75 * cal); });
    put_(E.z - 1, () => { if (typeof enchufeTN === 'function') enchufeTN(t, E.x, E.y, E.z, { fuera: o.enchufe ?? 0 }); });
    put_(D.DIS[1], () => { if (typeof dispensadorDueloTN === 'function') dispensadorDueloTN(t, ...D.DIS, { garrafa: o.garrafa !== false }); else if (typeof dispensadorSV === 'function') dispensadorSV(t, ...D.DIS, {}); });
    if (typeof estanteConservaTN === 'function') put_(EST[1] - 19, () => estanteConservaTN(t, ...EST));
    if (typeof paleTN === 'function') paleTN(...D.PALE, { put_, roto: o.pale ?? 0 }); else if (typeof paleFolios === 'function') put_(D.PALE[1] + 20, () => paleFolios(...D.PALE, 4));
    if (o.foliosT0 != null && typeof foliosVuelanTN === 'function') foliosVuelanTN(t, o.foliosT0, ...D.PALE, 40, { put_, dir: -1 });
    if (o.charco && typeof charcoTN === 'function') put_(995, () => charcoTN(t, ...D.CHARCO, 1, o.charco === true ? {} : o.charco));
    if (o.garrafaSuelo && typeof garrafaTN === 'function') { const g = o.garrafaSuelo; put_(g[2] - 1, () => garrafaTN(g[0], g[1], g[2], 1, { rot: g[3] ?? PI / 2, lleno: 0 })); }
    if (o.sombrero && typeof sombreroTN === 'function') { const s = o.sombrero; put_(s[2] - 1, () => sombreroTN(s[0], s[1], s[2], s[3] ?? 0)); }
    if (o.items) o.items(put_);
  } }); }
/* la bocina de la megafonía de la copistería, en el dintel del ventanal (la megafonía no tiene cuerpo: cuando habla, se la enseña a ella) */
function conBocinaTN(put_, t, suena = 0) { const [x, y, z] = CON_TN.BOC; if (typeof bocinaMN === 'function' && z - CAM.z > 60) put_(z - 1, () => bocinaMN(t, x, y, z, { suena })); }
/* BLAS TUMBADO EN LA BANDEJA DE ENTRADA, boca arriba y de cabeza, como una hoja: su cuadro pegado al atril (de cartón es). hx = por dónde va
   su cabeza (x del mundo). Se llama dentro del put_ de la máquina, después de ella: lo que ya ha pasado de la boca no se ve */
function conBlasTumbadoTN(t, f, hx) { const [PX, PZ] = TNV.PLA, yL = 62, yH = 98, zL = PZ - 30, zH = PZ + 8; if (zL - CAM.z < 40) return;
  const id = ELENCO.blas ? 'blas' : 'becario', c = elencoCanvas(id, { nombre: true, sinFlor: true, ...f }), cm = ELENCO[id].cell, L = c.height * cm, wS = c.width * cm, s0 = .5 - wS / 104.6, s1 = .5 + wS / 104.6;
  const P = (x, s) => toPx(PJ(x, -(lerp(yL, yH, s) + 1.5), lerp(zL, zH, s))), O = P(hx, s1), Pu = P(hx, s0), Pv = P(hx - L, s1), w = c.width, h = c.height, cl = toPx(PJ(PX - 110, -yL, zL))[0];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, cl, H); ctx.clip();
  ctx.setTransform((Pu[0] - O[0]) / w, (Pu[1] - O[1]) / w, (Pv[0] - O[0]) / h, (Pv[1] - O[1]) / h, O[0], O[1]); ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = 'rgba(20,22,34,.2)'; ctx.fillRect(1.5, 1, w - 1, h - 1); ctx.drawImage(c, 0, 0); ctx.restore(); T0(); posMark('blas', hx - L / 2, 60, PZ - 11, 40); }
/* LA PATA que sale de la caja: de (x, altura y, z) hacia la izquierda, len cm; naranja, de pato, con su contorno */
function conPataTN(x, y, z, len) { if (z - CAM.z < 20 || len < 1) return; const c = pxCell('ramiro', z), [fx, fy] = pxFoot(x, y, z), n = Math.max(1, Math.round(len / ELENCO.ramiro.cell));
  const R = (i, j, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(fx - (i + w) * c), Math.round(fy - (j + h) * c), w * c, h * c); }; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  R(0, -1, n + 1, 3, 'rgb(30,26,32)'); R(n - 1, -2, 4, 5, 'rgb(30,26,32)'); R(0, 0, n, 1, 'rgb(244,150,40)'); R(n, -1, 2, 3, 'rgb(244,150,40)'); R(n, -1, 2, 1, 'rgb(206,112,26)'); ctx.restore(); T0(); }
function sceneConservaTN(t) { T_TP = t; SOL.on = 0; const S = TNCOP, Q = CON_TN, T = conTiemposTN(), A = S.A, V = TNV, [PX, PZ] = V.PLA, [bx0, bz0] = V.BLAS, M = V.MIRAN, E = V.ENCHUFE, en = (a, b) => t >= a && t < b;
  /* ----- la máquina ----- */
  const encendida = en(T.enciende, T.patada), piloto = !encendida ? undefined : t < T.piloto ? 'rojo' : 'verde', fuera = clamp((t - T.patada) / .9), calor = t < T.enciende ? 0 : t < T.patada ? .2 + .6 * seg(t, T.enciende, T.piloto + 2) : lerp(.8, .45, seg(t, T.patada, T.patada + 8));
  /* ----- el operario: junto a Blas; a los mandos; mira dos veces hacia la pared; el susto; va a mirar el enchufe; «Dirección baja»: se esconde detrás de la máquina ----- */
  const OP = rutaCB(t, [[T.enciende - .6, ...Q.O0], [T.enciende - .1, ...Q.O1], [T.patada + .12, ...Q.O1], [T.patada + .45, ...Q.O1B], [T.florSale - .35, ...Q.O1B], [T.florSale + 1.0, ...Q.O2], [T.huye, ...Q.O2], [T.huye + .8, -240, 885], [T.huye + 2.0, ...Q.OH]]);
  const opMira = T.miraOp.find(m => t >= m && t < m + .55), opSusto = conBoteTN(t, T.patada + .1, 12, .35), opHunde = seg(t, T.huye + 1.9, T.huye + 2.4), opVisto = t < T.huye + 2.4;
  const opFlip = opMira != null ? true : t < T.enciende - .6 ? false : t < T.patada ? (OP.mueve ? true : false) : t < T.florSale - .35 ? false : OP.mueve ? OP.dir > 0 : t < T.huye ? true : false;
  const opF = { blink: blinkAt(t, 3), wide: opMira != null || en(T.patada, T.patada + 2.2) || t >= T.huye - .2, sad: en(S.nohacefalta - .2, T.enciende - .6), ...(OP.mueve ? andarTP(t, .16) : {}) };
  /* ----- Blas: de pie con su flor; se sube a la bandeja; se tumba; la cinta se lo lleva; se incorpora, entero; baja; va a por su flor; se retira ----- */
  const [sx, sy, sdz] = Q.SUBE, sz = PZ + sdz, tS0 = T.sube - .38, av = t < T.cinta ? 0 : Q.AV * (t < T.patada ? seg(t, T.cinta, T.patada) : 1 + .04 * Math.exp(-(t - T.patada) * 9) * Math.cos((t - T.patada) * 40)), hx = PX + Q.HX + av;
  const bEst = t < tS0 ? 'pie' : t < T.sube ? 'salta' : t < T.sube + .28 ? 'arriba' : t < T.tumba ? 'cae' : t < T.incorpora ? 'tumbado' : t < T.incorpora + .4 ? 'alza' : t < T.bajaB ? 'arriba' : 'suelo';
  const BL = rutaCB(t, [[T.bajaB, sx, sz, sy], [T.bajaB + .38, -200, 742, 0], [T.bajaB + .6, -200, 742, 0], [T.llega, ...Q.BLA2], [T.retira, ...Q.BLA2], [T.retira + 3.6, ...M.blas]]);
  const florFuera = t >= T.florSale, florCogida = t >= T.coge;
  /* ----- la caja de Ramiro: solo se mueve en los cuatro tramos en que roza el suelo (SON_TN.cajaMueve) ----- */
  let kx = Q.CX[0], cajaAnda = false; T.mueve.forEach(([a, b], i) => { if (t >= a) { kx = lerp(Q.CX[i], Q.CX[i + 1], sm(seg(t, a, b))); cajaAnda = t < b; } });
  const pata = t < T.patada ? seg(t, T.patada - .1, T.patada) : 1 - seg(t, T.patada + .14, T.patada + .42), enCaja = t < T.sale;
  const RA = rutaCB(t, [[T.sale + .35, Q.CX[4], Q.CZ], [T.sale + 1.5, -112, 700], [T.sale + 2.05, ...Q.RAM], [T.retira + 2.6, ...Q.RAM], [T.retira + 4.4, ...V.DUE.R0]]);
  /* ----- los que venían con él: asoman por la puerta; con el ¡PAF! entran: Lina, corriendo; Alba, a ver a Blas; Dúplex, despacio, hasta su sitio ----- */
  const P0 = Q.PUERTA, tEntran = T.patada + .4, hayTres = t >= S.caja - .4;
  const LI = rutaCB(t, [[tEntran, ...P0.lina], [tEntran + 2.6, 330, 520], [S.enchufe - .15, ...Q.LIN], [T.retira + .5, ...Q.LIN], [T.retira + 4.2, ...M.lina]]);
  const AL = rutaCB(t, [[tEntran + .5, ...P0.alba], [S.enchufe - 1.0, 330, 630], [S.paraesosi - .35, 330, 630], [S.miflor + .5, ...Q.ALB], [T.retira + .25, ...Q.ALB], [T.retira + 3.9, ...M.alba]]);
  const DU = rutaCB(t, [[tEntran + 1.6, ...P0.duplex], [S.miflor, -200, 320], [S.marchita + 1.5, ...M.duplex]]);
  /* ----- Dirección baja: tac, tac, tac. La luz de la puerta sobre la moqueta, una sombra rectangular, y con el último, ella ----- */
  const NT = T.tacs.length, hayF = typeof copiaFaseSV === 'function', faseC = !hayF ? clamp((t - T.tacs[0]) / T.q + 1, 0, NT) : t < T.tacs[NT - 1] ? copiaFaseSV(t, T.tacs) : NT + copiaFaseSV(t, T.entra), avC = typeof copiaAvanceSV === 'function' ? copiaAvanceSV(faseC) : faseC;
  const PU = (typeof DUE_TN !== 'undefined' && DUE_TN.PUERTA) || [745, 344], copX = PU[0] + 27 * (NT - avC), cuna = sm(seg(t, T.tacs[0] - .25, T.tacs[1])), miranP = t >= T.tacs[0] - .1;
  /* ----- las cámaras (puertaC es, tal cual, la `puerta` con que abre sceneDueloTN: si allí cambia, aquí también) ----- */
  const cam = conCamTN, gen0 = cam(-130, 760, 1.9, 290, { d: 720, alt: 125 }), est = cEnc(-500, 952, 5.2, -62, 70, 560, -90), boc = cEnc(Q.BOC[0] - 8, Q.BOC[2], 6.0, -Q.BOC[1] + 6, 0, 420, -200),
    dos = cam(-126, 735, 5.3, 330, { d: 330, alt: 62 }), blasCU = cam(bx0 - 6, bz0, 8.5, 440, { d: 300, alt: 50 }), opCU = cam(Q.O0[0] + 14, Q.O0[1], 8.5, 440, { d: 300, alt: 50 }),
    maq = cam(-45, 790, 3.9, 300, { d: 420, alt: 100 }), tumbaC = cam(-152, 786, 5.4, 330, { d: 330, alt: 75 }), cajaC = cam(300, 915, 2.3, 250, { d: 700, alt: 130 }), asomaC = cEnc(520, 350, 3.0, -40, 110, -70, -78), puertaC = cEnc(620, 350, 4.6, -32, 130, -70, -66),
    bajoC = cEncXCB(-172, 960, 5.4, -30, 150, -150, 640, -45), maqOff = cam(0, 790, 4.4, 300, { d: 400, alt: 95 }), salidaC = cEncXCB(PX + 142, PZ - 11, 12, -82, 20, PX + 142, PZ - 300, -100),
    carton = cam(-160, 786, 4.0, 440, { d: 330, alt: 60 }), linaRam = cam(90, 645, 5.6, 330, { d: 330, alt: 55 }), ramCU = cam(Q.RAM[0] - 8, Q.RAM[1], 9.5, 380, { d: 300, alt: 40 }),
    miflorC = cam(215, 740, 5.6, 330, { d: 142, alt: 50 }), blasCU2 = cam(Q.BLA2[0] - 10, Q.BLA2[1], 9.5, 400, { d: 142, alt: 45 }), gen = cam(-190, 440, 2.0, 250, { d: 560, alt: 95 });
  const c = { est: S.copisteria + 1.5, dos: S.tumbese + 2.3, maq: T.enciende - .62, tumba: S.tumba - .05, caja: S.caja, ins: T.mueve[1][1] + .1, cinta: S.tresdos + .5, bajo: T.mueve[3][0] + .2, off: T.patada + .65, sal: S.flor + .5,
    inc: T.incorpora - .1, gen: S.baja + 2.1, puerta: T.puerta };
  camSet(planoTP(t, [[A, torLentoMN(gen0, A, c.est, 1.06)], [c.est, torLentoMN(est, c.est, S.tumbese, 1.08)], [S.tumbese - .1, torLentoMN(boc, S.tumbese, c.dos, 1.05)], [c.dos, torLentoMN(dos, c.dos, S.duele, 1.04)],
    [S.duele - .12, blasCU], [S.primero - .12, torLentoMN(opCU, S.primero, S.primeroE, 1.04)], [S.despues - .12, torLentoMN(dos, S.despues, S.despuesE, 1.05)], [S.nohacefalta - .12, torLentoMN(opCU, S.nohacefalta, S.enciende, 1.08)],
    [c.maq, torLentoMN(maq, c.maq, c.tumba, 1.04)], [c.tumba, torLentoMN(tumbaC, c.tumba, c.caja, 1.04)], [c.caja, cajaC], [c.ins, asomaC], [c.cinta, torLentoMN(tumbaC, c.cinta, c.bajo, 1.05)], [c.bajo, torLentoMN(bajoC, c.bajo, T.patada, 1.06)],
    [c.off, maqOff], [c.sal, torLentoMN(salidaC, c.sal, c.inc, 1.06)], [c.inc, torLentoMN(carton, c.inc, S.decartonE, 1.04)], [S.enchufe - .15, torLentoMN(linaRam, S.enchufe, S.enchufeE, 1.04)], [S.paraesosi - .12, torLentoMN(ramCU, S.paraesosi, S.paraesosiE, 1.05)],
    [S.miflor - .3, torLentoMN(miflorC, S.miflor, S.marchitaE, 1.04)], [S.nihuele - .12, torLentoMN(blasCU2, S.nihuele, S.nihueleE, 1.04)], [S.baja - .1, torLentoMN(boc, S.baja, c.gen, 1.05)], [c.gen, torLentoMN(gen, c.gen, c.puerta, 1.05)],
    [c.puerta, t2 => torPushMN(puertaC, lerp(.94, 1, seg(t2, c.puerta, S.END)))]]));
  const suena = Math.max(conMegaTN(t, S.tumbese, S.tumbeseE), conMegaTN(t, S.tresdos, S.tresdosE), conMegaTN(t, S.baja, S.bajaE));
  fill('#000');
  conSalaTN(t, { piloto, gira: encendida, calor, enchufe: fuera, puerta: cuna, sombra: cuna > .01 ? [copX, PU[1]] : null,
    maquina: () => { const zm = PZ - 11;
      /* Blas, tumbado, y su flor por delante, como un cirio: lo primero que entra */
      if (bEst === 'tumbado') { conBlasTumbadoTN(t, { wide: t >= T.cinta, blink: t < T.cinta ? blinkAt(t, 4.7) : false }, hx);
        if (t < T.patada + .5) conClipTN(toPx(PJ(PX - 110, -62, PZ - 30))[0], -1, () => { if (typeof florTN === 'function') florTN(hx + 1, 86, zm, 1, { rot: PI / 2 }); }); }
      /* la flor: sale sola por la otra bandeja, plastificada, y se queda en el atril */
      if (florFuera && !florCogida && typeof florPlastTN === 'function') { const e = seg(t, T.florSale, T.florSale + .42), cae = t - T.florSale - .42, bote = cae > 0 ? 3 * Math.abs(Math.cos(cae * 14)) * Math.exp(-cae * 7) : 0;
        conClipTN(toPx(PJ(PX + 110, -62, PZ - 30))[0], 1, () => florPlastTN(PX + lerp(100, 150, sm(e)), 84 + bote, zm, 1, { rot: PI / 2 + (cae > 0 ? .1 * Math.exp(-cae * 6) * Math.sin(cae * 20) : 0) })); } },
    items: put_ => { conBocinaTN(put_, t, suena);
      /* el operario, con su visera y su lista */
      if (opVisto) { const [ox, oz] = [OP.x, OP.z], oy = opSusto - 30 * opHunde;
        conVecTN(put_, t, 'becario', opF, ox, oz, { y: oy, flip: opFlip, shadow: opHunde < .3, after: () => { if (typeof viseraSV === 'function') viseraSV('becario', opF, ox, oy + 2 * ELENCO.becario.cell, oz, { flip: opFlip });
          if (typeof listaTN === 'function') listaTN(ox + (opFlip ? -24 : 24), oy + 34, oz - 3, 1, { rot: opFlip ? .06 : -.06 }); if (opMira != null) signoTP('becario', opF, ox, oy, oz, '?', clamp((t - opMira) / .1) * clamp((opMira + .55 - t) / .1), '255,240,120', { flip: opFlip }); } }); }
      /* Blas */
      if (bEst === 'pie') conBlasTN(put_, t, { wide: en(S.tumbese + 2.4, S.dueleE + .2) || en(S.nohacefaltaE - .4, tS0), sad: en(S.nohacefalta, S.nohacefaltaE) }, bx0, bz0, { flip: !en(S.tumbese - .2, S.tumbese + 2.3), flor: 'mano', y: conBoteTN(t, S.tumbese + 2.5, 5) });
      else if (bEst === 'salta') { const e = seg(t, tS0, T.sube); conBlasTN(put_, t, { wide: true }, lerp(bx0, sx, e), lerp(bz0, sz, e), { y: lerp(0, sy, e) + hop(e, 26), flip: true, flor: 'mano', zs: PZ - 33 }); }
      else if (bEst === 'arriba') conBlasTN(put_, t, t < T.tumba ? { wide: true } : { wide: en(S.decarton - .3, S.decartonE), happy: t >= S.decartonE }, sx, sz, { y: sy + (t >= T.incorpora ? conBoteTN(t, S.decarton + 1.25, 6) : 0), flip: t < T.tumba, flor: t < T.tumba ? 'mano' : undefined, zs: PZ - 33 });
      else if (bEst === 'cae' || bEst === 'alza') { const e = bEst === 'cae' ? sm(seg(t, T.sube + .28, T.tumba)) : 1 - sm(seg(t, T.incorpora, T.incorpora + .4));
        if (typeof luchador === 'function' && PZ - CAM.z > 60) luchador(put_, 'blas', { nombre: true, sinFlor: true, wide: true }, lerp(sx, PX + Q.HX - 60 + av, e), lerp(sy, 80, e), sz, { rot: e * PI / 2, shadow: false, after: () => { if (bEst === 'cae' && typeof florTN === 'function') florTN(lerp(sx + 22, PX + Q.HX + 1, e), lerp(sy + 18, 86, e), sz - 2, 1, { rot: e * PI / 2 }); } }); }
      else if (bEst === 'suelo') { const fl = BL.mueve ? BL.dir > 0 : t < T.llega ? true : t < T.retira ? en(S.marchita - .3, S.nihuele - .2) : true, by = BL.y + (t < T.bajaB + .38 ? hop(seg(t, T.bajaB, T.bajaB + .38), 14) : 0) + conBoteTN(t, T.coge - .1, 9, .3);
        conBlasTN(put_, t, { sad: en(S.miflor - .5, T.retira), wide: miranP || en(T.retira - 1, T.retira + .6), ...(BL.mueve && t > T.bajaB + .4 ? andarTP(t, .15) : {}) }, BL.x, BL.z, { y: by, flip: fl, flor: florCogida ? 'plast' : undefined, florY: en(S.nihuele - .1, S.nihueleE + .3) ? 17 : 0, florX: en(S.nihuele - .1, S.nihueleE + .3) ? -4 : 0 }); }
      /* la caja: Ramiro dentro; la pata; y Ramiro, ya fuera (la caja vacía cae detrás de la máquina) */
      if (enCaja) { ramiroCajaTN(put_, t, kx - 5 * pata, Q.CZ, { walk: cajaAnda, flip: true, y: cajaAnda ? Math.abs(Math.sin(t * 22)) * 1.4 : 0 }); if (pata > 0) put_(Q.CZ - .5, () => conPataTN(kx - 24, 21, Q.CZ + 1, 27 * pata)); }
      else { const e = seg(t, T.sale, T.sale + .55); if (e < 1 && typeof luchador === 'function' && Q.CZ - CAM.z > 60) luchador(put_, 'becario', { blink: true }, lerp(Q.CX[4], -58, e), hop(e, 46) + 30 * e, Q.CZ + 6, { rot: e * PI / 2, noMark: true, shadow: false });
        const quieto = !RA.mueve, hacia = t < S.miflor - .3 ? 200 : miranP ? 700 : t < T.retira ? (en(S.baja, T.retira) ? 430 : 140) : RA.x + (RA.dir || 1) * 50;
        conVecTN(put_, t, 'ramiro', ramTP(t, { wide: miranP, step: RA.mueve ? Math.floor(t * 9) % 2 : 0 }), RA.x, RA.z, { y: t < T.sale + .35 ? hop(seg(t, T.sale, T.sale + .35), 22) : RA.mueve ? Math.abs(Math.sin(t * 16)) * 1.5 : 0, flip: quieto ? conMiraTN('ramiro', RA.x, hacia) : RA.dir < 0 }); }
      /* Lina, Alba y Dúplex */
      if (hayTres) { const li = { wide: en(S.caja - .4, tEntran + 1) || miranP, happy: en(S.enchufe - .4, S.miflor), ...(LI.mueve ? andarTP(t, .13) : {}) }, lf = LI.mueve ? LI.dir > 0 : t < tEntran ? false : t < T.retira ? false : true;
        conLinaTN(put_, t, li, LI.x, LI.z, { y: (LI.mueve ? Math.abs(Math.sin(t * 13)) * 2 : 0) + conBoteTN(t, tEntran - .28, 10, .3) + conBoteTN(t, S.enchufe + .1, 6), flip: lf });
        const af = AL.mueve ? AL.dir > 0 : t < S.miflor ? false : t < T.retira ? false : true;
        conAlbaTN(put_, t, { wide: en(S.caja - .4, tEntran + 1.4) || miranP, sad: en(S.marchita - .2, T.retira), ...(AL.mueve ? andarTP(t, .16) : {}) }, AL.x, AL.z, { y: (AL.mueve ? Math.abs(Math.sin(t * 11)) * 1.6 : 0) + conBoteTN(t, tEntran - .2, 8, .3), flip: af });
        if (DU.z - CAM.z > 60) duplexTN(put_, t, DU.x, DU.z, { flip: DU.mueve ? DU.dir > 0 : t < tEntran + 1.6 ? false : true, back: false, y: conBoteTN(t, tEntran - .12, 5, .3) }); }
      /* Dirección, en la puerta, a contraluz */
      if (copX < PU[0] + 30 && PU[1] - CAM.z > 60) copiaTN(put_, t, copX, PU[1], { flip: true, anda: t < T.tacs[NT - 1] + .04 || t > T.entra[0] - .56 ? 1 : 0, fase: faseC, encima: (g, w, h) => { g.fillStyle = 'rgba(10,12,26,.5)'; g.fillRect(-w / 2, -h, w, h); } });
      /* los golpes, por delante de todo */
      put_(-900, () => { if (typeof impactoTN === 'function') impactoTN(t, T.patada, E.x + 6, E.y + 2, E.z - 6, .9, { txt: '¡PAF!' }); else ono('¡PAF!', t, T.patada, E.x, E.y + 20, E.z - 6, '#ffd84a', .6);
        ono('¡CLIC!', t, T.enciende, PX + 86, 98, PZ - 34, '#ffb0a0', .45); ono('¡DING!', t, T.piloto, PX + 94, 112, PZ - 34, '#90f0a8', .6); ono('¡PLAF!', t, T.tumba, PX - 150, 112, PZ - 12, '#e8ecf4', .5);
        T.mueve.forEach(([a], i) => { if (i < 2) ono('fss, fss', t, a + .05, lerp(Q.CX[i], Q.CX[i + 1], .5), 74, Q.CZ - 4, '#e8d8b0', .65); });
        ono('...', t, T.patada + 1.0, PX + 60, 118, PZ - 34, '#c8ccd8', .9); ono('plic', t, T.florSale + .42, PX + 150, 100, PZ - 14, '#e8f2ff', .6);
        T.tacs.forEach((h, k) => ono(k < 3 ? 'tac' : '¡TAC!', t, h, 690 - (5 - k) * 6, 40 + k * 4, 344, '#e8ecf4', Math.min(.42, S.END - h - .04))); });
    } });
  postFx(t, { tone: Q.TONO, vig: Q.VIG });
  /* la caja de diálogo: arriba, menos con la bocina y en el plano de la cinta */
  conCajaTN(!(t < c.dos || en(c.cinta, c.bajo) || en(S.baja - .1, c.gen)));
  fadeTo('#000', 1 - seg(t, A, A + .9)); }

/* =====================================================================
   AL ARCHIVO · la misma copistería, un instante después de «Ese no soy yo»
   Planos: Ramiro de rodillas y la Copia; por la derecha entran dos becarios con una caja (¡POM!) y una lista que no se acaba (la tira de
   papel se pierde por donde han venido) · la bocina · los dos Ramiros · «Vale el compulsado»: ella · «El original...»: él y su sombrero ·
   «...al archivo»: la caja (ARCHIVO · R. LAGOS (ORIGINAL) · TALLA 46) · los becarios · la caja y Ramiro, para comparar tallas · los que
   miran: «¡No es un papel!» · «En Rejilla todo es un papel.» · Dúplex cruza por delante de todos · Dúplex (delante), Blas, y detrás Ramiro
   y la Copia · «...¿Cómo?» · la lista, hoja a hoja; la Copia mira · todos esperan · «No consta.» · «Lo que no consta...» · «...se expulsa.»
   (¡PAM!; cierran la caja, vacía, y se la llevan) · todos: «Es lo mejor que sé hacer...»; detrás, Lina recoge la fedora · Ramiro: le cae
   el sombrero (plop), se levanta: «Expulsado.» · la Copia, mismo encuadre en espejo: «Expulsado.» · se da la vuelta y se va: tac, tac, tac.
   ===================================================================== */
/* quién está dónde (además de TNV.DUE.RF y CF, y de TNV.MIRAN): B1 (el de la lista) y B2 (el blanco), a los lados de la CAJA; DUP, el paso al
   frente de Madame Dúplex (por delante de los que miran, para que no la tapen: entre los becarios y Ramiro); LINA, desde donde le echa el sombrero */
const ARC_TN = { CAJA: [250, 470], B1: [160, 495], B2: [340, 495], DUP: [-60, 300], LINA: [-172, 600] };
let ARC_T_TN = null;
function arcTiemposTN() { if (ARC_T_TN) return ARC_T_TN; const R = TNARC, q = conSonTN('tac', .6), h0 = R.buscan + .2, G2 = conSonTN('golpe2', null);
  return ARC_T_TN = { q, pasos: conSonTN('pasosArc', R.llegan + .1), posa: conSonTN('cajaPosa', R.llegan + 1.9), abre: conSonTN('cajaAbre', R.talla + .2), hojas: conSonTN('hojas', [0, .45, .9, 1.35, 1.8, 2.25].map(d => h0 + d)),
    expulsa: conSonTN('expulsa', R.seexpulsa + 1.0), cierra: conSonTN('cajaCierra', R.seexpulsaE + .15), sombrero: conSonTN('sombreroArc', R.lomejorE + .12), tacs: conSonTN('tacsArc', [0, 1, 2].map(k => R.ecoexpE + .2 + k * q)),
    foliosT0: G2 ? G2.cae : TNDUE.golpe2 + 4.27 }; }
/* la sala, tal como la deja el duelo: dueSalaTN(t, dueRestosTN()) si está; si no, lo mismo con conSalaTN */
function arcSalaTN(t, o = {}) { if (typeof dueSalaTN === 'function' && typeof dueRestosTN === 'function') return dueSalaTN(t, { ...dueRestosTN(), miran: false, calor: .35, ...o });
  conSalaTN(t, { enchufe: 1, garrafa: false, garrafaSuelo: [345, 14, 700, PI / 2], pale: 1, foliosT0: arcTiemposTN().foliosT0, charco: { crece: 1, ondas: 0 }, sombrero: [-85, 0, 560, .12], calor: .35, ...o }); }
/* LA LISTA NO SE ACABA: la tira de papel continuo que cuelga del portapapeles sigue por la moqueta y se pierde por donde han venido.
   pts = [[x, z]…]: por dónde va; pliegues cada 28 cm, con sus bandas verdes */
function arcTiraTN(pts) { const w = 9.3; for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], L = Math.hypot(x1 - x0, z1 - z0) || 1, n = Math.max(1, Math.round(L / 28)), nx = -(z1 - z0) / L * w, nz = (x1 - x0) / L * w;
    for (let k = 0; k < n; k++) { const P_ = u => [lerp(x0, x1, (k + u) / n), lerp(z0, z1, (k + u) / n)], Qd = (u0, u1, y, col) => { const [ax, az] = P_(u0), [bx, bz] = P_(u1); if (Math.min(az, bz) - 12 - CAM.z < 30) return; const P = poly3([[ax - nx, y, az - nz], [bx - nx, y, bz - nz], [bx + nx, y, bz + nz], [ax + nx, y, az + nz]]); if (P) { ctx.fillStyle = col; ctx.fill(P); } };
      Qd(0, 1, -.7, (k + i) % 2 ? 'rgb(238,240,234)' : 'rgb(250,250,246)'); Qd(.12, .3, -.75, 'rgba(132,190,160,.34)'); Qd(.44, .62, -.75, 'rgba(132,190,160,.34)'); Qd(.76, .94, -.75, 'rgba(132,190,160,.34)'); Qd(.97, 1, -.75, 'rgba(60,62,80,.22)'); } } }
function sceneArchivoTN(t) { T_TP = t; SOL.on = 0; const S = TNARC, Q = ARC_TN, T = arcTiemposTN(), A = S.A, V = TNV, M = V.MIRAN, [rx, rz] = V.DUE.RF, [kx0, kz] = V.DUE.CF, en = (a, b) => t >= a && t < b;
  const SOMB = (typeof DUE_TN !== 'undefined' && DUE_TN.SOMB) || [-85, 0, 560, .12], TONO = (typeof DUE_TN !== 'undefined' && DUE_TN.TONO) || CON_TN.TONO;
  /* ----- los dos becarios: entran con la caja en vilo, la posan, la abren; buscan en la lista; sellan; la cierran, vacía, y se la llevan ----- */
  const tVan = S.lomejor + .5, dxIn = 500 * Math.pow(1 - seg(t, A - .1, T.posa - .15), 1.3), dxOut = 620 * Math.pow(seg(t, tVan, tVan + 3.0), 1.4), bdx = dxIn + dxOut, bAnda = (dxIn > 1 && t < T.posa - .15) || en(tVan, tVan + 3.0), enVilo = t < T.posa ? 1 - seg(t, T.posa - .22, T.posa) : sm(seg(t, tVan - .35, tVan));
  const abierta = sm(seg(t, T.abre, T.abre + .5)) * (1 - sm(seg(t, T.cierra - .12, T.cierra + .2))), hoja = T.hojas.reduce((n, h) => n + sm(seg(t, h, h + .4)), 0), buscando = en(T.hojas[0] - .3, S.noconsta - .1), sello = en(T.expulsa - .2, T.expulsa + .5);
  const b1f = { sad: en(S.lopone - .2, S.talla), wide: en(S.como - .2, S.constarE), happy: t >= S.seexpulsa - .1, blink: blinkAt(t, 3), ...(bAnda ? andarTP(t, .15) : {}) },
    b2f = { wide: en(S.como - .1, S.constarE), happy: t >= S.seexpulsaE, blink: blinkAt(t, 6), ...(bAnda ? andarTP(t + .08, .15) : {}) };
  const b1y = (bAnda ? Math.abs(Math.sin(t * 12)) * 1.6 : 0) + (en(S.lopone + 1.9, S.loponeE + .2) ? -3 * Math.sin(seg(t, S.lopone + 1.9, S.loponeE + .2) * PI) : 0) + conBoteTN(t, S.como, 6) + conBoteTN(t, T.expulsa - .12, 8, .3),
    b2y = (bAnda ? Math.abs(Math.sin(t * 12 + 1)) * 1.6 : 0) + conBoteTN(t, T.abre - .05, 6, .3) + conBoteTN(t, S.como + .08, 5);
  const seVan = t >= tVan, bFlip = seVan;
  /* ----- Madame Dúplex: con los que miran; un paso al frente; mira a Ramiro ----- */
  const DU = rutaCB(t, [[S.duplex + .15, ...M.duplex], [S.duplex + .55, -400, 300], [S.duplex + 1.8, ...Q.DUP]]);
  /* ----- Lina: «¡No es un papel!»; recoge la fedora del suelo y se la pone ----- */
  const tL0 = S.lomejor + .25, tCoge = T.sombrero - 1.0, tLanza = T.sombrero - .22;
  const LI = rutaCB(t, [[tL0, ...M.lina], [tL0 + 1.1, -205, 520], [tCoge, SOMB[0] - 38, SOMB[2] - 8], [tLanza - .15, ...Q.LINA]]);
  const grito = en(S.noespapel - .1, S.noespapelE + .25), enSuelo = t < tCoge, enMano = en(tCoge, tLanza), vuela = en(tLanza, T.sombrero), puesto = t >= T.sombrero;
  /* ----- Ramiro: rodilla en tierra, sin sombrero, sin resuello; oye su nombre; se levanta con el sombrero puesto ----- */
  const can = lerp(1, .45, seg(t, A + 2, S.duplex)) * (1 - .6 * seg(t, T.sombrero, T.sombrero + 1)), enPie = sm(seg(t, T.sombrero + .1, T.sombrero + .4)), miraArr = en(S.circular2 + 2.2, S.circular2E) || en(S.archivo + 1.9, S.archivoE);
  const rEye = t < S.circular2 ? 'o' : miraArr ? 'w' : en(S.talla, S.todopapelE) ? 's' : en(S.constar, S.noconsta) ? 'w' : en(T.sombrero - .1, T.sombrero + .12) ? 's' : 'o';
  /* ----- la Copia: quieta, con la esquina un poco levantada; al final se da la vuelta y se va: tac, tac, tac ----- */
  const faseC = typeof faseTacSV === 'function' ? faseTacSV(t, T.tacs) : clamp((t - T.tacs[0]) / T.q + 1, 0, 3), avC = typeof copiaAvanceSV === 'function' ? copiaAvanceSV(faseC) : faseC, seVa = t >= T.tacs[0] - T.q * .9, kx = kx0 + 27 * avC;
  /* ----- las cámaras ----- */
  const cam = conCamTN, centro = cam(150, 560, 3.25, 300, { d: 420, alt: 80 }), boc = cEnc(CON_TN.BOC[0] - 8, CON_TN.BOC[2], 6.0, -CON_TN.BOC[1] + 6, 0, 420, -200), dosR = cam(15, 610, 5.4, 330, { d: 250, alt: 45 }),
    copCU = cam(kx0 + 15, kz, 9, 400, { d: 170, alt: 40 }), ramCU = cam(rx - 12, rz, 9, 400, { d: 170, alt: 36 }), cajaCU = cam(Q.CAJA[0] - 10, Q.CAJA[1] - 26, 6.6, 330, { d: 300, alt: 40 }), becs = cam(250, 485, 5, 330, { d: 330, alt: 55 }),
    talla = cam(150, 540, 3.2, 300, { d: 380, alt: 60 }), miran = cam(-332, 340, 4.5, 330, { d: 330, alt: 62 }), dupM = cEncXCB(Q.DUP[0], Q.DUP[1], 6.0, 0, 430, 70, Q.DUP[1] - 320, -70), dupW = cam(-265, 330, 3.45, 380, { d: 330, alt: 80 }), dupG = cEncXCB(Q.DUP[0], Q.DUP[1], 4.3, 0, 400, 180, Q.DUP[1] - 320, -70),
    listaC = cam(Q.B1[0] - 8, Q.B1[1], 8.5, 380, { d: 300, alt: 40 }), ramX = cam(rx - 10, rz, 11, 420, { d: 250, alt: 30 }), copX = cam(kx0 + 10, kz, 11, 420, { d: 250, alt: 30 }),
    seVaC = cam(15, 610, 3.9, 300, { d: 250, alt: 55 });
  const c = { dos: S.circular2 + 2.3, orig: S.archivo + 1.95, caja: S.archivo + 3.1, hat: S.lomejorE - .02, espera: T.hojas[3] - .05, va: S.ecoexpE + .08 };
  camSet(planoTP(t, [[A, torLentoMN(centro, A, S.circular2, 1.05)], [S.circular2 - .12, torLentoMN(boc, S.circular2, c.dos, 1.05)], [c.dos, torLentoMN(dosR, c.dos, S.circular2E, 1.05)], [S.archivo - .15, torLentoMN(copCU, S.archivo, c.orig, 1.05)],
    [c.orig, torLentoMN(ramCU, c.orig, c.caja, 1.04)], [c.caja, torLentoMN(cajaCU, c.caja, S.lopone, 1.05)], [S.lopone - .12, torLentoMN(becs, S.lopone, S.loponeE, 1.04)], [S.talla - .12, torLentoMN(talla, S.talla, S.tallaE, 1.06)],
    [S.noespapel - .15, miran], [S.todopapel - .15, torLentoMN(becs, S.todopapel, S.todopapelE, 1.05)], [S.duplex - .05, dupW],
    [S.duplex + 1.45, torLentoMN(dupM, S.consta, S.constaE, 1.04)], [S.como - .12, becs], [S.constar - .12, torLentoMN(dupM, S.constar, S.constarE, 1.06)], [S.buscan - .05, torLentoMN(listaC, S.buscan, c.espera, 1.05)], [c.espera, torLentoMN(centro, c.espera, S.noconsta, 1.04)],
    [S.noconsta - .12, torLentoMN(becs, S.noconsta, S.noconstaE, 1.04)], [S.loqueno - .12, torLentoMN(dupM, S.loqueno, S.loquenoE, 1.05)], [S.seexpulsa - .12, torLentoMN(becs, S.seexpulsa, S.seexpulsaE, 1.05)],
    [S.lomejor - .12, dupG], [c.hat, torLentoMN(ramX, c.hat, S.expulsadoE, 1.04)], [S.ecoexp - .15, torLentoMN(copX, S.ecoexp, S.ecoexpE, 1.03)], [c.va, seVaC]]));
  const suena = Math.max(conMegaTN(t, S.circular2, S.circular2E), conMegaTN(t, S.archivo, S.archivoE));
  fill('#000');
  arcSalaTN(t, { sombrero: enSuelo ? SOMB : null, items: put_ => { conBocinaTN(put_, t, suena);
    /* Ramiro */
    { const o = { p: enPie > .5 ? 'stand' : 'seiza', eye: rEye, hat: puesto ? 1 : 0, cansado: can, sy: 1 - .12 * Math.sin(enPie * PI) };
      if (typeof ramDueloTN === 'function') ramDueloTN(put_, t, rx, conBoteTN(t, T.sombrero, 3, .2), rz, o); else conVecTN(put_, t, 'ramiro', ramTP(t, { nohat: !puesto, sad: true }), rx, rz, {}); }
    /* la Copia */
    if (kz - CAM.z > 20) copiaTN(put_, t, kx, kz, { flip: !seVa, esquina: .15, anda: seVa && t < T.tacs[2] + .04 ? 1 : 0, fase: faseC, brillo: en(S.archivo - .3, S.archivo + 1.6) ? seg(t, S.archivo + .1, S.archivo + 1.3) : undefined, f: { quack: hablaTP('copia', t) } });
    /* los dos becarios y la caja de ARCHIVO */
    { const [x1, z1] = Q.B1, [x2, z2] = Q.B2, [bx, bz] = Q.CAJA, X1 = x1 + bdx, X2 = x2 + bdx, lz_ = z1 - 3, lado = bFlip ? -1 : 1;
      put_(994, () => arcTiraTN([[X1 + lado * 24, lz_ + 1], [X1 + lado * 24 + 26, 548], [X1 + 330, 556], [X1 + 760, 540]]));
      conVecTN(put_, t, 'becario', b1f, X1, z1, { y: b1y, flip: bFlip, after: () => { if (typeof lunAdornoMN === 'function') lunAdornoMN('becario', b1f, X1, b1y, z1, 'bufanda', 2);
        if (typeof listaTN === 'function') listaTN(X1 + lado * 24, b1y + 34 + (buscando ? 3 : 0), lz_, 1, { hoja, rot: lado * -.06 });
        if (sello && typeof ssSello === 'function') ssSello(X1 + lado * 24, b1y + 50, lz_ - 1, clamp((t - T.expulsa + .2) / .4)); } });
      conVecTN(put_, t, 'becarioA', b2f, X2, z2, { y: b2y, flip: bFlip, after: () => { if (typeof lunAdornoMN === 'function') lunAdornoMN('becarioA', b2f, X2, b2y, z2, 'flor', 1); } });
      if (bz - 26 - CAM.z > 30) put_(bz - 26, () => { if (typeof cajaArchivoTN === 'function') cajaArchivoTN(t, bx + bdx, bz, { abierta, y: 16 * enVilo + (bAnda ? Math.abs(Math.sin(t * 12 + .5)) * 1.5 : 0) }); else if (typeof cajaArchivo === 'function') cajaArchivo(t, bx + bdx, 16 * enVilo, bz); }); }
    /* los que miran: Dúplex (que da un paso al frente), Lina, Alba y Blas con su flor */
    if (DU.z - CAM.z > 60) duplexTN(put_, t, DU.x, DU.z, { flip: true, back: false, y: conBoteTN(t, S.duplex + .1, 5, .3), f: t < S.duplex ? {} : t < S.lomejor - .2 ? { happy: true } : { sad: true } });
    { const lf = LI.mueve ? LI.dir > 0 : true, ly = (LI.mueve ? Math.abs(Math.sin(t * 12)) * 2 : 0) + (grito ? 10 * Math.abs(Math.sin((t - S.noespapel + .1) * 9)) : 0) + conBoteTN(t, tCoge, 8, .3) + conBoteTN(t, tLanza, 12, .3);
      conLinaTN(put_, t, { angry: grito || en(S.todopapel, S.duplex), sad: t < S.noespapel - .1 || en(S.duplex, S.consta), wide: en(S.consta, S.loqueno), happy: en(S.seexpulsaE, tL0), ...(LI.mueve ? andarTP(t, .14) : {}) }, LI.x, LI.z, { y: ly, flip: lf, paraguas: grito ? .9 : undefined,
        after: () => { if (enMano && typeof sombreroTN === 'function') sombreroTN(LI.x + 16, ly + 31, LI.z - 2, -.2); } });
      const [ax, az] = M.alba, [bx, bz] = M.blas;
      conAlbaTN(put_, t, { sad: t < S.duplex, wide: en(S.duplex, S.buscan), blink: blinkAt(t, 3.3) }, ax, az, { flip: true, y: conBoteTN(t, S.noespapel, 5) });
      conBlasTN(put_, t, { sad: t < S.duplex, wide: en(S.duplex, S.noconsta), happy: t >= S.seexpulsa + 1, blink: blinkAt(t, 4.7) }, bx, bz, { flip: true, flor: 'plast', y: conBoteTN(t, S.noespapel + .06, 4) + conBoteTN(t, T.expulsa + .15, 6) }); }
    /* la fedora, de la mano de Lina a la cabeza de Ramiro */
    if (vuela && typeof sombreroTN === 'function') { const e = seg(t, tLanza, T.sombrero), hx = lerp(Q.LINA[0] + 16, rx + 2, e), hy = lerp(34, 31, e) + Math.sin(e * PI) * 30; put_(rz - 2, () => sombreroTN(hx, hy, rz - 1, (1 - e) * -2.2)); }
    /* los golpes, por delante de todo */
    put_(-900, () => { ono('¡POM!', t, T.posa, Q.CAJA[0], 78, Q.CAJA[1] - 30, '#e8d8b0', .5); T.hojas.forEach((h, k) => ono('fsh', t, h, Q.B1[0] + 40 + (k % 2) * 16, 58 + (k % 3) * 6, Q.B1[1] - 6, '#f4f4ec', .4));
      ono('¡PAM!', t, T.expulsa, Q.B1[0] + 30, 70, Q.B1[1] - 6, '#f0b0b0', .6); ono('plop', t, T.sombrero, rx + 6, 62, rz - 4, '#e8d8b0', .5);
      T.tacs.forEach((h, k) => ono('tac', t, h, kx0 + 27 * (k + 1) + 30, 40, kz - 4, '#e8ecf4', .4)); });
  } });
  postFx(t, { tone: TONO, vig: CON_TN.VIG });
  conCajaTN(!en(S.circular2 - .12, c.dos));
  if (t > T.tacs[0] - .1) fadeTo('#000', seg(t, T.tacs[0] + .1, S.END - .1)); }
