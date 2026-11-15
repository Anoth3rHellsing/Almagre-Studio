/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · EL PASEO y TODOS LOS DÍAS (agente F)
   scenePaseoCV (CVPAS): las tres de la tarde. Ramiro, que no habla, hace de guía; ella, a su lado: tac, tac, tac. Tres sitios:
     LA PLAZA · el viaje con los dos (él, delante, a su paso; ella, a «tacs»; de lejos, con disimulo, Lina y Alba) · la plaza entera: «Esto es
       Almagre» · el reloj de la torre, como lo ve ella (RELOJ: 14:56 · RELOJ: ATRASA 4 MIN) · los dos al pie de la torre (ellos, abajo; el
       reloj, arriba a la izquierda, con sus letreros debajo): «El reloj atrasa» · ¿CORREGIR? · «Nadie lo arregla» · NADIE CORRIGE.
     EL ESTANQUE · llegan a la orilla · los dos: «Aquí se moja uno» · carrerilla, salto y ¡CHOF!: flota · «Una copia no se moja» «Ya. Tú entra» ·
       tac, tac, tac, chof: el agua le llega a media cartulina y le resbala; los patos del estanque vienen y le dan vueltas (PATO · PATO ·
       PATO · AGUA: SIN EFECTO · AMENAZA: NO CONSTA).
     EL BANCO · él se sube de un salto y se sienta; ella no se dobla: se deja caer hacia atrás contra el canto del respaldo (tac) · los dos:
       «Aquí no pasa nada» · NADA: el plano de conjunto, quieto, 5,7 s: el banco, el estanque detrás, dos palomas, los patos, y su contador,
       que late tres veces: INCIDENCIAS: 0 · los dos: «Es lo mejor que tiene» · Lina y Alba, asomadas detrás de un árbol (el banco, al fondo) ·
       y el conjunto otra vez, a negro.
   sceneHornoCV (CVHOR): Brasa y Bruma, a las cuatro y media. Todo pasa en el pasillo entre el pase y el fogón, con la cámara dentro:
     la cocina (Madame Dúplex, Teo, la Copia delante del horno, Ramiro, la mesa y Rosa) · Rosa y el pan de ayer (toc, toc) · la mesa · la fuente
     de torrijas · los dos: «Hacemos torrijas» · el tarro de 1937, que burbujea · Rosa · la mesa: «Se le da de comer» (una cucharada de harina) ·
     los dos: «Todos los días» · ella y el horno: el aire tiembla · PLANO CORTO: LA ESQUINA SE DESPEGA: ¡tic! (al lado, Piloto en su ventanita:
     «...La esquina») · los tres (Teo, a su espalda: «Un tirón y se acabó») · Ramiro, que duda · EL GESTO, en un solo plano: dos pasos; el ala
     arriba (la de pegar); la lleva a la esquina, la coge… y SE LA APRIETA: plop. El ala se queda. «Hoy no.» · los tres: dos pasos atrás · lo que
     ve ella: ORIGINAL · ESQUINA: SELLADA · POR: ORIGINAL · MOTIVO: NO CONSTA · EL PLANO DE DOS, que no se mueve: tres frases y sus tres ecos ·
     Teo y Madame Dúplex · los dos patos, uno junto al otro, y a negro.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_CV.CVPAS y SON_CV.CVHOR: se leen al dibujar, nunca en la carga)
   y, si no está, las mismas cuentas desde las marcas. Lo de otros módulos (10_patos.js, 20_carnaval.js) se llama con guarda y tiene aquí su
   reserva. La caja de diálogo se coloca por plano (pasCajaCV): arriba casi siempre (ellos están abajo), abajo en la plaza abierta y en el banco.
   ===================================================================== */
/* ---------- ayudas de las dos escenas ---------- */
const pasR2CV = v => Math.round(v * 100) / 100;
/* un instante de la tabla de la música (SON_CV[escena][clave]), o el de reserva */
const pasSonCV = (esc, k, def) => { const Z = typeof SON_CV !== 'undefined' && SON_CV ? SON_CV[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
/* la fase de los «tac» (cuántos lleva dados, con decimales) y lo que ha avanzado con ellos */
const pasFaseCV = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const pasAvanceCV = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* LA COPIA y RAMIRO (los de 10_patos.js; si no están, la del duelo y el de siempre) */
function pasCopiaCV(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); const { apoyada, confeti, clavel, empuja, ...r } = o; return typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, { flip: true, ...r }) : null; }
function pasRamiroCV(put_, t, x, z, o = {}) { if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o); vecTP(put_, t, 'ramiro', ramTP(t, { ...(o.f || {}), ...(o.anda ? andarTP(t, .26) : {}) }), x, z, { flip: o.flip, y: o.y }); return null; }
/* lo que ve la Copia (después de postFx) */
function pasVisionCV(t, o) { if (o.a > .01 && typeof visionCV === 'function') visionCV(t, o); }
/* dónde va la caja de diálogo en este plano: arriba (true) o abajo, para todos los que hablan aquí */
function pasCajaCV(arriba) { for (const k of ['ramiro', 'copia', 'lina', 'b48', 'rosa', 'teo', 'duplex', 'octavo']) POS[k] = arriba ? H : 0; }
/* LINA, con su paraguas rosa cerrado */
function pasLinaCV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z >= 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + 10, o.y ?? 0, z, false, .12); } }); }
/* una gota de agua que sube y cae (salpicadura corta, en el mundo) */
function pasGotasCV(t, t0, x, y, z, n = 10, k = 1) { const e = t - t0; if (e < 0 || e > .9 || z - CAM.z < 20) return; const s = PS(z);
  for (let i = 0; i < n; i++) { const an = -PI * (.12 + .76 * hsh(i + t0, 31)), v = (50 + hsh(i + t0, 32) * 70) * k, px = x + Math.cos(an) * v * e, py = y - Math.sin(an) * v * e * 1.5 - 230 * e * e; if (py < y - 2) continue; const p = PJ(px, -py, z), r = Math.max(1.2 / U, (1.6 + hsh(i, 33) * 1.6) * s * k);
    ctx.fillStyle = `rgba(226,244,255,${.9 * clamp((.9 - e) / .3)})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r * 1.5); } }

/* =====================================================================
   EL PASEO · Almagre, a las tres de la tarde
   ===================================================================== */
/* LA PLAZA: C0 → C1, por dónde va la Copia (Ramiro, SEP cm por delante; Lina y Alba, LINA y ALBA cm por detrás, con disimulo); HORA: la que
     marca el reloj de la torre al empezar (atrasa cuatro minutos: a las tres menos cuatro cuando el rótulo dice las 15:00).
   EL ESTANQUE: ORI, la z de la orilla por donde llegan; CE0 → CE1, la Copia; RE1, Ramiro; SALTO y FLOTA, de dónde salta y dónde flota;
     CEN, los tres «tac» con que ella llega al borde y dónde queda, con el agua a media cartulina (HONDO).
   EL BANCO (el de drawParque en (700, 700): ocupa x ± 94; el asiento, a 44; el canto del respaldo, en x 606): RB0 → RB, Ramiro (se sube de un
     salto); CB, la Copia, de pie junto al canto; ARBOL (uno del paseo, cerca de la cámara) y dónde se asoman Lina y Alba (Alba, subida a una raíz) */
const PAS_CV = { C0: [650, 640], C1: [320, 700], SEP: 130, LINA: 360, ALBA: 475, HORA: 14.865,
  ORI: 748, CE0: [1380, 748], CE1: [1500, 748], RE1: [1630, 748], SALTO: [1668, 772], FLOTA: [1745, 838], CEN: [[1520, 758], [1540, 768], [1560, 778], [1592, 852]], HONDO: -21,
  RB0: [716, 668], RB: [682, 699], CB: [564, 700], PALOMAS: [[610, 606], [850, 584]], ARB2: [1000, 700], ARBOL: [392, 430], LINA_A: [417, 437], ALBA_A: [423, 439, 35] };
let PAS_T_CV = null;
function pasTiemposCV() { if (PAS_T_CV) return PAS_T_CV; const S = CVPAS, r2 = pasR2CV, q = (typeof SON_CV !== 'undefined' && SON_CV && SON_CV.tac) || (typeof TEMACOP_SV !== 'undefined' ? TEMACOP_SV.q : .6), serie = (t0, n) => Array.from({ length: n }, (_, k) => r2(t0 + k * q)), E = 'CVPAS';
  return PAS_T_CV = { q, tacs: pasSonCV(E, 'tacs', serie(S.calle + .35, 11)), campanas: pasSonCV(E, 'campanas', [r2(S.reloj + .5), r2(S.reloj + 1.4), r2(S.reloj + 2.3)]), tacsE: pasSonCV(E, 'tacsEstanque', serie(S.estanque + .2, 4)),
    carr: pasSonCV(E, 'carrerilla', r2(S.chof + .2)), chof: pasSonCV(E, 'chof', r2(S.chof + .9)), entra: pasSonCV(E, 'entraTacs', serie(S.entra + .3, 3)), chofC: pasSonCV(E, 'chofC', r2(S.entra + .3 + 3 * q)), patos: pasSonCV(E, 'patos', r2(S.entra + 2.8)),
    sienta: pasSonCV(E, 'sienta', r2(S.banco + .7)), banco: pasSonCV(E, 'banco', r2(S.banco + 1.8)), cuenta: pasSonCV(E, 'cuenta', [r2(S.nada + 1.2), r2(S.nada + 2.8), r2(S.nada + 4.4)]), paloma: pasSonCV(E, 'paloma', r2(S.nada + 1.9)) }; }
/* el decorado de cada sitio (los de 20_carnaval.js; si no están, los de siempre) */
function pasPlazaCV(t, o) { if (typeof plazaCV === 'function') return plazaCV(t, o); plazaRR(t, { dia: 'siete', mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: o.hour ?? 15, items: o.items }); }
function pasParqueCV(t, o) { if (typeof parqueCV === 'function') return parqueCV(t, o); if (o.items) o.items(put, t); drawParque(t, { teo: () => ({ hide: true }), rings: () => (o.ondas || []).map(w => [w.t0, w.x, w.z, w.k ?? .45]) }); }
const pasAguaCV = (put_, z) => typeof enAguaCV === 'function' ? enAguaCV(put_, z) : put_;
/* un árbol del parque, de los pintados (los de la otra orilla), plantado en (x, z) */
function pasArbolCV(put_, x, z, k = 1, n = 0) { put_(z, () => { if (typeof PKX !== 'undefined' && PKX.trees && PKX.trees[n]) bill(PKX.trees[n], x, 0, z, { k }); else { const a = PJ(x - 14 * k, -420 * k, z), b = PJ(x + 14 * k, 0, z); ctx.fillStyle = 'rgb(96,70,52)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } }); }

/* (1) LA PLAZA: el paseo, «Esto es Almagre» y el reloj que atrasa */
function pasTramoPlazaCV(t, T) { const S = CVPAS, Q = PAS_CV, q = T.q, n = T.tacs.length, ta = T.tacs[0] - q, tb = T.tacs[n - 1] + .1;
  /* ella, a «tacs»; él, a su paso, delante; Lina y Alba, detrás, a lo suyo */
  const fase = pasFaseCV(t, T.tacs), av = pasAvanceCV(fase) / n, u = seg(t, ta, tb), cx = lerp(Q.C0[0], Q.C1[0], av), cz = lerp(Q.C0[1], Q.C1[1], av), lx = lerp(Q.C0[0], Q.C1[0], u), rx = lx - Q.SEP, rz = lerp(Q.C0[1], Q.C1[1], u), anda = u > 0 && u < 1;
  const tW = S.almagre - .2, tR = S.reloj - .06, tT = S.atrasa - .12, enReloj = t >= tR && t < tT, enTorre = t >= tT, aElla = win(t, S.nadie - .12, S.nadieC - .15);
  /* ----- las cámaras: el viaje con los dos · la plaza entera · el reloj · al pie de la torre (ella y él abajo; la torre, arriba a la izquierda) ----- */
  const viaje = t2 => cEnc(lerp(Q.C0[0], Q.C1[0], seg(t2, ta, tb)) - Q.SEP / 2 - 20, 660, 2.8, -40, 150, 150, -100), ancho = cEnc(330, 680, 1.5, 0, 225, -260, -175),
    reloj = cEncXCB(0, 1800, 1.5, -1650, 0, 0, 700, -200), torre = cEncXCB(195, 700, 2.2, 0, 430, -100, 420, -25);
  camSet(planoTP(t, [[S.A, viaje], [tW, torLentoMN(ancho, tW, tR, 1.04)], [tR, torLentoMN(reloj, tR, tT, 1.05)], [tT, torLentoMN(torre, tT, S.estanque, 1.03)]])); fill('#000');
  pasPlazaCV(t, { hora: 'mediodia', hour: Q.HORA, charanga: 1, gente: 1, confeti: .3, suelo: .55, items: put_ => {
    pasRamiroCV(put_, t, rx, rz, { flip: !aElla, anda, f: { wide: false } });
    pasCopiaCV(put_, t, cx, cz, { anda: av < 1 && t > ta ? 1 : 0, fase });
    put_(cz, () => posMark('copia', cx, 0, cz, 55));
    if (!enReloj && !enTorre) { const f = anda ? andarTP(t, .3) : {}; pasLinaCV(put_, t, { ...f, wide: !anda && t > tb }, lx + Q.LINA, 724, {}); if (typeof albaCV === 'function') albaCV(put_, t, { ...f }, lx + Q.ALBA, 738, {}); else vecTP(put_, t, 'b48', f, lx + Q.ALBA, 738, {}); }
    /* los «tac» */
    put_(-300, () => { T.tacs.forEach((c, k) => { if (t >= c && t < c + .4) ono('tac', t, c, lerp(Q.C0[0], Q.C1[0], (k + 1) / n) + 46, 8, cz - 4, '#5a6072', .4); }); });
  } });
  postFx(t, typeof tonoPlazaCV === 'function' ? tonoPlazaCV('mediodia') : { tone: [255, 254, 246], vig: .38 });
  /* lo que ve ella: el reloj; y sus letreros, que siguen al pie de la torre */
  if (t >= tR) pasVisionCV(t, { a: seg(t, tR, tR + .2) * (1 - seg(t, S.estanque - .4, S.estanque - .12)), gris: enReloj ? .5 : 0, pie: enReloj ? .72 : .6,
    cajas: [{ x0: -138, x1: 138, y0: 1512, y1: 1788, z: 1798, txt: 'RELOJ: 14:56', t0: S.reloj + .25, px: enReloj ? 24 : 20 }],
    lineas: [[S.reloj + .85, 'RELOJ: ATRASA 4 MIN'], [S.atrasaCE + .04, '¿CORREGIR?'], [S.nadieE + .12, 'NADIE CORRIGE']] });
  pasCajaCV(enTorre); }

/* los patos del estanque: a lo suyo, lejos; cuando ella entra en el agua, vienen y le dan vueltas */
function pasPatosCV(t, T) { const [ox, oz] = PAS_CV.CEN[3], u = sm(seg(t, T.chofC + .1, T.patos + 1.0));
  return [[1900, 965, .11], [1390, 1010, .09], [1950, 1120, .13], [1340, 950, .1]].map(([x, z, w], i) => { const cr = i === 3, a0 = t * w + i * 1.9, a1 = (t - T.chofC) * (cr ? .7 : .5) + i * TAU / 3 + .9, x0 = x + Math.cos(a0) * 60, z0 = z + Math.sin(a0) * 24, x1 = ox + Math.cos(a1) * (cr ? 62 : 104), z1 = cr ? oz - 16 + Math.sin(a1) * 7 : oz + 36 + Math.sin(a1) * 30;   /* los tres grandes, siempre por detrás de ella (no la tapan); la cría, por delante */
    return { x: lerp(x0, x1, u), z: lerp(z0, z1, u), dir: u > 0 && u < 1 ? (x1 > x0 ? 1 : -1) : (u >= 1 ? -Math.sin(a1) : -Math.sin(a0)) > 0 ? 1 : -1, cria: i === 3, cuac: i < 3 && t >= T.patos + i * .25 && t < T.patos + .5 + i * .25 && Math.floor(t * 9) % 2 === 0 }; }); }
/* (2) EL ESTANQUE: «Aquí se moja uno» */
function pasTramoEstanqueCV(t, T) { const S = CVPAS, Q = PAS_CV, q = T.q, HON = Q.HONDO;
  /* la Copia: cuatro «tac» hasta la orilla; se queda mirando; tres «tac» hasta el borde y, chof, se desliza dentro hasta media cartulina */
  const f1 = pasFaseCV(t, T.tacsE), a1 = pasAvanceCV(f1) / T.tacsE.length, f2 = pasFaseCV(t, T.entra), a2 = Math.min(3, pasAvanceCV(f2)), eC = t - T.chofC, tE = T.entra[0] - q; let cx, cz, cy = 0, cAnda = 0, cFase = 0;
  if (t < tE) { cx = lerp(Q.CE0[0], Q.CE1[0], a1); cz = Q.ORI; cAnda = a1 < 1 && t > T.tacsE[0] - q ? 1 : 0; cFase = f1; }
  else if (eC < 0) { const P = [Q.CE1, Q.CEN[0], Q.CEN[1], Q.CEN[2]], i = Math.min(2, Math.floor(a2)), v = a2 - i; cx = lerp(P[i][0], P[i + 1][0], v); cz = lerp(P[i][1], P[i + 1][1], v); cAnda = a2 < 3 ? 1 : 0; cFase = f2; }
  else { const v = sm(clamp(eC / .5)); cx = lerp(Q.CEN[2][0], Q.CEN[3][0], v); cz = lerp(Q.CEN[2][1], Q.CEN[3][1], v); cy = HON * sm(clamp(eC / .32)) - 7 * Math.exp(-eC * 3) * Math.sin(eC * 8) + 1.1 * Math.sin(t * 1.9) * clamp(eC - .5); }
  const cDentro = eC >= 0, gotas = cDentro ? lerp(1, .7, seg(t, T.chofC + .4, S.banco)) : 0;
  /* Ramiro: llega a su paso; se lo dice; carrerilla (tres pasos), salta y ¡CHOF!; sale a flote y se queda ahí, mirándola */
  const u1 = seg(t, T.tacsE[0] - q, T.tacsE[3] + .1), tS = T.carr + .46, eR = t - T.chof; let rx, rz, ry = 0, rAnda = false, rFase;
  if (t < T.carr) { rx = lerp(Q.CE0[0] + Q.SEP, Q.RE1[0], u1); rz = Q.ORI; rAnda = u1 > 0 && u1 < 1; }
  else if (t < tS) { const v = seg(t, T.carr, tS); rx = lerp(Q.RE1[0], Q.SALTO[0], v); rz = lerp(Q.RE1[1], Q.SALTO[1], v); rAnda = true; rFase = (t - T.carr) / .11; }
  else if (eR < 0) { const v = seg(t, tS, T.chof); rx = lerp(Q.SALTO[0], Q.FLOTA[0], v); rz = lerp(Q.SALTO[1], Q.FLOTA[1], v); ry = Math.sin(v * PI) * 36 - 14 * v * v; }
  else { rx = Q.FLOTA[0]; rz = Q.FLOTA[1]; ry = -14 - 15 * Math.exp(-eR * 3) * Math.sin(eR * 8) + 1.6 * Math.sin(t * 2.2) * clamp(eR - .4); }
  const rDentro = eR >= 0, rFlip = win(t, S.semoja - .15, S.semojaE + .25) || rDentro, rAire = t >= tS && eR < 0;
  /* ----- las cámaras: el estanque · los dos en la orilla · el salto y la conversación · ella, dentro ----- */
  const gen = cEnc(1560, 900, 1.5, -40, 60, 300, -120), orilla = cEnc(1565, 748, 3.4, -30, 60, 400, -85), salto = cEnc(1622, 800, 3.0, -22, 110, 430, -95), dentro = cEnc(1652, 852, 3.5, -16, 100, 440, -88), tO = S.semoja - .16, tC = S.chof - .08, tD = S.entra - .1;
  camSet(planoTP(t, [[S.A, torLentoMN(gen, S.estanque, tO, 1.04)], [tO, torLentoMN(orilla, tO, tC, 1.03)], [tC, salto], [tD, torLentoMN(dentro, tD, S.banco + .29, 1.05)]])); fill('#000');
  const patos = pasPatosCV(t, T), ondas = [];
  if (rDentro) { ondas.push({ x: rx, z: rz, t0: T.chof, k: .9 }, { x: rx, z: rz, t0: T.chof + .35, k: .6 }, { x: rx, z: rz, t0: T.chof + Math.floor((t - T.chof) / 1.5) * 1.5, k: .32 }); }
  if (cDentro) { ondas.push({ x: Q.CEN[3][0], z: Q.CEN[3][1], t0: T.chofC, k: .6 }, { x: Q.CEN[3][0], z: Q.CEN[3][1], t0: T.chofC + .1 + Math.floor((t - T.chofC) / 1.7) * 1.7, k: .28 }); }
  else if (t >= T.entra[2]) ondas.push({ x: Q.CEN[2][0] + 20, z: Q.CEN[2][1] + 8, t0: T.entra[2], k: .22 });
  pasParqueCV(t, { patos, ondas, palomas: 3, items: put_ => { pasArbolCV(put_, ...Q.ARB2, .6, 2);
    /* Ramiro: en la orilla, en el aire o a flote (recortado por la superficie) */
    pasRamiroCV(rDentro || (rAire && rz > 790) ? pasAguaCV(put_, rz) : put_, t, rx, rz, { y: ry, flip: rFlip, anda: rAnda, fase: rFase, mojado: rDentro ? 1 : 0, f: { wide: rAire, happy: false } });
    /* la Copia: en la orilla; y dentro: el agua le llega a media cartulina y le resbala */
    pasCopiaCV(cDentro ? pasAguaCV(put_, cz) : put_, t, cx, cz, { y: cy, flip: false, anda: cAnda, fase: cFase, gotas, shadow: !cDentro });
    put_(cz, () => posMark('copia', cx, Math.max(0, cy + 14), cz, 55));
    put_(-300, () => { const tac = (c, x, z) => { if (t >= c && t < c + .4) ono('tac', t, c, x - 46, 8, z - 4, '#5a6072', .4); };
      T.tacsE.forEach((c, k) => tac(c, lerp(Q.CE0[0], Q.CE1[0], (k + 1) / T.tacsE.length), Q.ORI)); T.entra.forEach((c, k) => tac(c, Q.CEN[k][0], Q.CEN[k][1]));
      /* ¡CHOF! (el de él, entero) y chof (el de ella, pequeño) */
      pasGotasCV(t, T.chof, Q.FLOTA[0], -6, Q.FLOTA[1], 16, 1.5); pasGotasCV(t, T.chof + .06, Q.FLOTA[0] + 6, -6, Q.FLOTA[1], 10, 1); pasGotasCV(t, T.chofC, Q.CEN[3][0] - 8, -6, Q.CEN[3][1] - 30, 8, .8);
      if (t >= T.chof && t < T.chof + .7) ono('¡CHOF!', t, T.chof, Q.FLOTA[0] - 30, 58, Q.FLOTA[1], '#dff2ff', .7);
      if (t >= T.chofC && t < T.chofC + .55) ono('chof', t, T.chofC, Q.CEN[3][0] - 64, 40, Q.CEN[3][1], '#c8e6f8', .55);
      patos.forEach((d, i) => { const c = T.patos + i * .25; if (i < 3 && t >= c && t < c + .5) ono('cuac', t, c, d.x + 6, 34, d.z, '#fff3c4', .5); }); });
  } });
  postFx(t, { tone: [255, 249, 232], vig: .4 });
  /* lo que ve ella desde dentro del agua: patos; y nada más */
  { const a = seg(t, T.chofC + .25, T.chofC + .5) * (1 - seg(t, S.banco + .12, S.banco + .27)); pasVisionCV(t, { a, gris: .1, pie: .74,
    cajas: patos.slice(0, 3).map((d, i) => ({ x0: d.x - 24, x1: d.x + 24, y0: -8, y1: 30, z: d.z, txt: 'PATO', t0: T.patos + .12 + i * .2, px: 18 })),
    lineas: [[T.chofC + .45, 'AGUA: SIN EFECTO'], [T.patos + .5, 'AMENAZA: NO CONSTA']] }); }
  pasCajaCV(true); }

/* (3) EL BANCO: «Aquí no pasa nada» */
function pasTramoBancoCV(t, T) { const S = CVPAS, Q = PAS_CV, AS = typeof CAR_PARQUE_CV !== 'undefined' ? CAR_PARQUE_CV.asiento : 44;
  /* Ramiro: dos pasos, se sube al banco de un salto y se sienta. Ella: quieta, de pie junto al canto; y se deja caer hacia atrás: tac */
  const llega = seg(t, S.banco - .05, T.sienta - .4), hs = seg(t, T.sienta - .34, T.sienta), arriba = hs >= 1, rx = arriba ? Q.RB[0] : lerp(lerp(Q.RB0[0] + 34, Q.RB0[0], llega), Q.RB[0], sm(hs)), rz = lerp(Q.RB0[1], Q.RB[1], hs),
    ry = arriba ? AS - 1.6 * Math.exp(-(t - T.sienta) * 9) * Math.sin((t - T.sienta) * 26) : AS * hs + Math.sin(hs * PI) * 15;
  const cae = seg(t, T.banco - .3, T.banco), ap = t < T.banco ? cae * cae : 1 - .05 * Math.exp(-(t - T.banco) * 11) * Math.abs(Math.sin((t - T.banco) * 24)), gotas = clamp(.6 - (t - S.banco) * .1);
  /* ----- las cámaras: el banco · los dos · NADA (el general, quieto) · los dos · las que miran · el general ----- */
  const banco = cEnc(640, 700, 2.4, -50, 60, 340, -100), dos = cEnc(622, 700, 3.3, -46, 40, 340, -90), nada = cEnc(660, 760, 2.0, -62, 110, 250, -130), miran = cEnc(545, 430, 4.0, -40, 120, 296, -70),
    tD = S.nopasa - .12, tN = S.nopasaCE + .16, tD2 = S.lomejor - .1, tM = S.lodice - .16, tF = S.despacioE + .12, enNada = (t >= tN && t < tD2) || t >= tF, enMiran = t >= tM && t < tF;
  camSet(planoTP(t, [[S.A, banco], [tD, dos], [tN, nada], [tD2, dos], [tM, torLentoMN(miran, tM, tF, 1.03)], [tF, nada]])); fill('#000');
  pasParqueCV(t, { palomas: 3, items: put_ => { pasArbolCV(put_, ...Q.ARB2, .6, 2);
    /* una paloma, delante del banco, a lo suyo (y otra, más allá) */
    if (typeof carPalomaCV === 'function') for (const [i, [px, pz]] of Q.PALOMAS.entries()) put_(pz, () => carPalomaCV(t, px, pz, 5 + i));
    pasRamiroCV(put_, t, rx, rz, { y: ry, flip: true, sentado: arriba ? 1 : 0, anda: llega > 0 && llega < 1, mojado: t < tD ? 1 : 0, wet: t < tD, f: enNada && t < tD2 ? { blink: ((t - S.nada) % 2.3) > 2.16 } : {} });
    const C = pasCopiaCV(put_, t, ...Q.CB, { apoyada: ap, gotas });
    put_(Q.CB[1], () => posMark('copia', Q.CB[0], 0, Q.CB[1], 55));
    put_(-300, () => { if (t >= T.banco && t < T.banco + .4) ono('tac', t, T.banco, (C && C.apoyo ? C.apoyo[0] : Q.CB[0] + 42) + 4, 66, Q.CB[1] - 4, '#5a6072', .4); });
    /* Lina y Alba, asomadas detrás de un árbol del paseo (Alba, de puntillas en una raíz, por encima de Lina) */
    if (enMiran) { const [lx, lz] = Q.LINA_A, [ax, az, ay] = Q.ALBA_A, asoma = sm(seg(t, tM, tM + .3)), baja = sm(seg(t, S.despacioE - .1, S.despacioE + .1));
      if (typeof albaCV === 'function') albaCV(put_, t, { happy: t >= S.despacio - .2 }, ax - 22 * (1 - asoma), az, { y: ay - 6 * baja, flip: true }); else vecTP(put_, t, 'b48', { happy: t >= S.despacio - .2 }, ax, az, { y: ay });
      pasLinaCV(put_, t, { wide: t < S.despacio - .2 }, lx - 22 * (1 - asoma), lz, { flip: true });
      pasArbolCV(put_, ...Q.ARBOL, 1, 0); }
  } });
  postFx(t, { tone: [255, 249, 232], vig: .4 });
  /* NADA: su contador late tres veces: INCIDENCIAS: 0 */
  if (t >= tN && t < tD2) pasVisionCV(t, { a: seg(t, tN + .2, tN + .5) * (1 - seg(t, tD2 - .3, tD2 - .05)), gris: 0, contador: { txt: 'INCIDENCIAS', n: 0, t0: S.nada + .15, ts: T.cuenta } });
  pasCajaCV(enMiran); }

function scenePaseoCV(t) { T_TP = t; SOL.on = 0; const S = CVPAS, T = pasTiemposCV(), tP = S.estanque - .08, tB = S.banco + .29;
  if (t < tP) { pasTramoPlazaCV(t, T); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, tP - .28, tP - .02)); }
  else if (t < tB) { pasTramoEstanqueCV(t, T); fadeTo('#000', 1 - seg(t, tP, tP + .35)); }
  else { pasTramoBancoCV(t, T); fadeTo('#000', seg(t, S.END - .62, S.END - .08)); } }

/* =====================================================================
   TODOS LOS DÍAS · la cocina de Brasa y Bruma, a las cuatro y media
   ===================================================================== */
/* quién está dónde, en el pasillo (z 645…672; la cámara, en z 566): DUP y TEO, a la izquierda; COP, la Copia, delante del horno de Piloto (su
   ventanita queda a su espalda, a la izquierda; mira a la derecha: la esquina que se despega es la de arriba a la derecha, la del lado de
   Ramiro); RAM, Ramiro, a 130; la mesa baja de Rosa (34 de alto) y ROSA, a su derecha. PAN, TOR y MASA: lo de la mesa; MANO: donde lo enseña
   Rosa. FAROL: el de esta mañana, vacío, encima del fogón (Piloto ha vuelto a su ventanita). */
const HOR_CV = { DUP: [-70, 655], TEO: [75, 655], COP: [312, 645], RAM: [442, 645], ROSA: [622, 672], MESA: 34, PAN: [466, 34, 664], TOR: [506, 34, 676], MASA: [540, 34, 670], MANO: [592, 40, 662], CANTO: [556, 38, 660], FAROL: [118, 90, 716] };
/* el ala estirada hasta la esquina (más larga que la de pegar): la misma ala, el otro gesto */
if (typeof KFPOSE !== 'undefined') Object.assign(KFPOSE, { horEstiraCV: { legs: 'stand', wn: [-1.0, 13] } });
let HOR_T_CV = null;
function horTiemposCV() { if (HOR_T_CV) return HOR_T_CV; const S = CVHOR, r2 = pasR2CV, E = 'CVHOR', tic = pasSonCV(E, 'tic', r2(S.calor + 1.9)), plop = pasSonCV(E, 'plop', r2(S.aprieta + 2.9));
  /* la punta del ala, por delante de sus pies y sobre el suelo, en las dos posturas del gesto */
  const punta = p => { if (typeof patJuntasCV !== 'function') return [26, 44]; const J = patJuntasCV({ p, coat: 1, hat: 1 }).tipN; return [(J[0] - KFS.FOOT) * J[3], (J[2] - J[1]) * J[3]]; };
  return HOR_T_CV = { pan: pasSonCV(E, 'pan', r2(S.pan + .65)), burbujas: pasSonCV(E, 'burbujas', [r2(S.masa + .6), r2(S.masa + 1.5), r2(S.masa + 2.1), r2(S.masa1E + .2), r2(S.masa2E + .2), r2(S.todosCE + .1)]), calor: pasSonCV(E, 'calor', [r2(S.calor + .3), tic]), tic, plop,
    pasos: pasSonCV(E, 'pasosR', r2(S.aprieta + .5)), ala: pasSonCV(E, 'ala', r2(S.aprieta + 1.9)), letrero: pasSonCV(E, 'letrero', r2(S.letrero + .2)), estira: punta('horEstiraCV') }; }
function horCocinaCV(t, o) { if (typeof cocinaCV === 'function') return cocinaCV(t, o); const { items, piloto, calor, ...r } = o; drawCocina(t, { burner: () => .22, ...r, items: put_ => { if (typeof pilotoOC === 'function') put_(689, () => { pilotoOC(t, 260, -40, 690, { ojos: true }); posMark('octavo', 260, 40, 690, 24); }); if (items) items(put_); } }); }
/* la harina que Rosa le echa al tarro: una cucharada que cae */
function horHarinaCV(t, t0, a, b) { const e = t - t0; if (e < 0 || e > 1.1 || a[2] - CAM.z < 15) return; const s = PS(a[2]);
  for (let i = 0; i < 16; i++) { const d = i * .022, v = clamp((e - d) / .45); if (v <= 0 || v >= 1) continue; const p = PJ(lerp(a[0], b[0], v) + (hsh(i, 61) - .5) * 2.4, -(lerp(a[1], b[1], v) + Math.sin(v * PI) * 7 + (hsh(i, 62) - .5) * 1.6), a[2]), r = Math.max(1.2 / U, (.8 + hsh(i, 63) * .9) * s);
    ctx.fillStyle = 'rgba(252,248,236,.95)'; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
  if (e > .4) { const p = PJ(b[0], -(b[1] + 2 + (e - .4) * 7), b[2]), r = (2 + (e - .4) * 7) * s; ctx.fillStyle = `rgba(252,248,236,${.4 * clamp((1.1 - e) / .5)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } }
function sceneHornoCV(t) { T_TP = t; SOL.on = 0; const S = CVHOR, Q = HOR_CV, T = horTiemposCV(), A = S.A, [dx, dz] = Q.DUP, [tx, tz] = Q.TEO, [cx, cz] = Q.COP, [rx0, rz] = Q.RAM, [ox, oz] = Q.ROSA, M = Q.MESA;
  /* ----- el horno, la esquina y el gesto ----- */
  /* el calor: sube hasta el ¡tic!; cuando Ramiro la aprieta, Piloto se baja solo */
  const calor = .26 + .74 * sm(seg(t, T.calor[0], T.tic)) - .56 * sm(seg(t, T.plop + .9, T.plop + 2.4)), eT = t - T.tic, eP = t - T.plop, tEst = T.ala + .46, tSuelta = S.hoynoE - .3, tVuelve = S.hoynoE + .06;
  /* la esquina: tiembla, se levanta un pelo… ¡tic!; cuando él la coge, da de sí; plop: plana */
  const esq = eP >= 0 ? 1 - seg(t, T.plop, T.plop + .08) : eT >= 0 ? Math.min(1, .86 + .2 * Math.exp(-eT * 8) * Math.cos(eT * 30)) + (t >= tEst ? .14 * seg(t, tEst, tEst + .12) : 0) + .03 * Math.sin(t * 21) * (t < tEst ? 1 : 0) : .2 * sm(seg(t, T.tic - .95, T.tic)) * (.8 + .2 * Math.sin(t * 26));
  /* Ramiro: escucha; mira a Teo; duda; dos pasos; el ala arriba (como para pegar); la estira hasta la esquina; aprieta; se queda; «Hoy no.»; dos pasos atrás */
  const XE = cx + (typeof PAT_CV !== 'undefined' ? PAT_CV.WC : 54.6) / 2 - 5 + T.estira[0], ida = sm(seg(t, T.pasos, T.pasos + .84)), vuelta = sm(seg(t, tVuelve, tVuelve + .5)), enGesto = t >= T.pasos - .06 && t < tVuelve + .5, rx = t < tVuelve ? lerp(rx0, XE + 1.5, ida) : lerp(XE + 1.5, rx0, vuelta),
    rAnda = (ida > 0 && ida < 1) || (vuelta > 0 && vuelta < 1), alaArriba = t >= T.ala && t < tEst, estira = t >= tEst && t < tSuelta, aprieta = eP >= 0 && t < tSuelta,
    rPose = alaArriba ? 'alaArriba' : estira ? 'horEstiraCV' : null, /* la coge y empieza a tirar (un pelo hacia atrás, temblando)… y empuja */
    rDx = estira ? (aprieta ? -3.2 * sm(clamp(eP / .1)) : 2.2 * sm(seg(t, tEst + .12, T.plop - .12)) + (Math.floor(t * 30) % 2 ? .3 : -.3) * seg(t, tEst + .15, T.plop)) : 0,
    rSy = aprieta ? 1 - .05 * Math.exp(-eP * 9) : alaArriba ? 1 + .03 * Math.exp(-(t - T.ala) * 10) : 1,
    rEye = alaArriba || (estira && !aprieta && t < T.plop - .14) ? 'f' : estira && eP < .5 ? 's' : undefined,
    rMiraRosa = t < S.torrijasC - .2 || win(t, S.masa - .1, S.todos - .2), rF = { sad: win(t, S.tiron + .4, T.pasos) || win(t, S.losiento - .15, S.losientoE + .3), wide: win(t, T.tic, S.tiron + .4) };
  /* ----- lo de la mesa: el pan de ayer (a la mano de Rosa: toc, toc; y a la mesa), las torrijas y el tarro ----- */
  const coge = sm(seg(t, S.cocina + 1.5, S.cocina + 2.0)) - sm(seg(t, S.plastificarE + .05, S.plastificarE + .5)), golpe = Math.max(0, 1 - Math.abs(t - T.pan) / .09, 1 - Math.abs(t - T.pan - .2) / .09),
    pan = [lerp(lerp(Q.PAN[0], Q.MANO[0], coge), Q.CANTO[0] + 8, golpe), lerp(lerp(Q.PAN[1], Q.MANO[1], coge) + Math.sin(coge * PI) * 5, Q.CANTO[1] + 3, golpe), lerp(Q.PAN[2], Q.MANO[2], coge)],
    tComer = S.masa2 + 1.95, alza = sm(seg(t, S.masa + .05, S.masa + .5)) - sm(seg(t, S.masa1E + .1, S.masa1E + .55)), tarro = [lerp(Q.MASA[0], Q.MANO[0] - 2, alza), lerp(Q.MASA[1], Q.MANO[1] + 2, alza) + Math.sin(alza * PI) * 3, lerp(Q.MASA[2], Q.MANO[2], alza)],
    sube = .3 + .7 * sm(seg(t, tComer + .5, S.todosCE));
  /* ----- las cámaras (todas dentro del pasillo, en z 566) ----- */
  const grupo = cEnc(270, 650, 2.3, -45, 170, 566, -75), rosaC = cEnc(566, 668, 8.4, -50, 20, 566, -66), mesa = cEnc(535, 668, 5.4, -44, 40, 566, -66), fuente = cEnc(560, 672, 9.2, -52, 10, 566, -68), dos = cEnc(377, 645, 6.4, -30, 150, 566, -52),
    tarroC = cEnc(Q.MANO[0] - 3, Q.MANO[2], 20, -(Q.MANO[1] + 9), 0, 566, -(Q.MANO[1] + 10)), copM = cEncXCB(300, 645, 8.5, -34, 20, 300, 566, -50), ticC = cEncXCB(300, 645, 16, -48, 0, 300, 566, -52), tres = cEnc(256, 648, 3.5, -46, 140, 566, -64),
    duda = cEnc(rx0 - 6, 645, 10, -26, 20, 566, -40), gesto = cEncXCB(325, 645, 10.6, -38, 60, 312, 566, -50), pov = cEncXCB(458, 645, 10, -24, 10, 458, 566, -38), teoDup = cEnc(2, 655, 4.5, -52, 110, 566, -66), fin = cEnc(392, 645, 4.0, -34, 130, 566, -58);
  const c = { rosa: S.pan - .15, mesa: S.plastificar - .16, fuente: S.torrijas - .16, dos1: S.torrijasC - .16, tarro: S.masa - .08, rosa2: S.masa1 - .14, mesa2: S.masa2 - .14, dos2: S.todos - .18, cop: S.calor - .1, tic: T.tic - .85, tres: S.tiron - .1, duda: S.aprieta - .1,
    gesto: T.pasos - .06, tres2: tVuelve, pov: T.letrero - .04, dos3: S.tepegue - .1, teoDup: S.repite - .14, fin: S.lomismoE + .12 };
  camSet(planoTP(t, [[A, torLentoMN(grupo, A, c.rosa, 1.05)], [c.rosa, rosaC], [c.mesa, torLentoMN(mesa, c.mesa, c.fuente, 1.03)], [c.fuente, torLentoMN(fuente, c.fuente, c.dos1, 1.04)], [c.dos1, dos], [c.tarro, torLentoMN(tarroC, c.tarro, c.rosa2, 1.08)], [c.rosa2, rosaC], [c.mesa2, torLentoMN(mesa, c.mesa2, c.dos2, 1.03)],
    [c.dos2, dos], [c.cop, torLentoMN(copM, c.cop, c.tic, 1.05)], [c.tic, torLentoMN(ticC, c.tic, c.tres, 1.04)], [c.tres, torLentoMN(tres, c.tres, c.duda, 1.03)], [c.duda, duda], [c.gesto, gesto], [c.tres2, tres], [c.pov, torLentoMN(pov, c.pov, c.dos3, 1.04)], [c.dos3, dos], [c.teoDup, teoDup], [c.fin, torLentoMN(fin, c.fin, S.END, 1.03)]]));
  fill('#000');
  const enPov = t >= c.pov && t < c.dos3, feliz = t >= T.plop + 1;
  horCocinaCV(t, { calor: clamp(calor), piloto: { ojos: true, happy: feliz && t >= S.tepegue, blink: win(t, T.tic + .12, T.tic + .26) ? true : undefined }, items: put_ => {
    /* el farol de esta mañana, vacío, encima del fogón */
    put_(KI.RANGE.z0 - .2, () => { if (typeof farolCV === 'function') farolCV(...Q.FAROL, { llama: 0, ojos: false, asa: 1, marca: false }); });
    /* Madame Dúplex (mira) y Teo, a la espalda de la Copia */
    duplexCV(put_, t, dx, dz, { f: { happy: t >= S.lomismo - .2 } });
    vecTP(put_, t, 'teo', { wide: win(t, T.tic, S.tiron - .2) || win(t, T.plop, S.hoynoE), sad: win(t, S.hoynoE, S.tepegue), happy: t < S.calor }, tx + (win(t, S.tiron, S.tironE) ? 7 * Math.sin(clamp((t - S.tiron) / .5) * PI / 2) : 0), tz, { flip: true });
    /* Rosa, a la derecha de su mesa */
    vecTP(put_, t, 'rosa', { happy: (t < S.plastificar - .2 && t >= S.cocina) || win(t, S.torrijas - .1, S.masa2) || feliz, worry: win(t, T.tic, T.plop), wide: win(t, T.plop, T.plop + 1) }, ox, oz, {});
    /* lo de la mesa (después que la mesa: va encima) */
    put_((typeof CAR_COCINA_CV !== 'undefined' ? CAR_COCINA_CV.mesa.z0 : 652) - 1, () => { if (typeof torrijasCV === 'function') torrijasCV(...Q.TOR, { n: 7, vapor: .7, t }); if (typeof panDuroCV === 'function') panDuroCV(...pan, { rot: lerp(-.06, -.5, coge) + .32 * golpe }); else { const p = PJ(pan[0], -pan[1] - 3, pan[2]), s = PS(pan[2]); ctx.fillStyle = 'rgb(214,170,112)'; ctx.fillRect(p[0] - 17 * s, p[1] - 3 * s, 34 * s, 6 * s); }
      if (typeof masaMadreCV === 'function') masaMadreCV(...tarro, { sube, t }); horHarinaCV(t, tComer, [Q.MANO[0] + 4, Q.MANO[1] + 12, Q.MASA[2]], [Q.MASA[0], Q.MASA[1] + 15.5, Q.MASA[2]]);
      /* toc, toc · blup */
      for (const k of [0, 1]) { const g = T.pan + k * .2; if (t >= g && t < g + .32) ono('toc', t, g, Q.CANTO[0] - 20 - k * 16, Q.CANTO[1] + 16 + k * 5, Q.CANTO[2], '#fff3c4', .32); }
      T.burbujas.forEach((b, k) => { if (t >= b && t < b + .36) ono('blup', t, b, tarro[0] + (k % 2 ? -12 : 10), tarro[1] + 22, tarro[2], '#f4e6c0', .36); }); });
    /* la Copia, delante del horno: el aire caliente le sube por la espalda y le levanta la esquina */
    pasCopiaCV(put_, t, cx, cz, { flip: false, esquina: clamp(esq) });
    put_(cz, () => posMark('copia', cx, 0, cz, 55));
    put_(cz - 1.2, () => { const k = sm(seg(t, T.calor[0], T.tic)) * (1 - seg(t, T.plop + .1, T.plop + .9)); if (k > .02 && typeof calorCV === 'function') calorCV(t, cx + 24, 30, cz - 1, { a: .75 * k, alto: 40, ancho: 20, n: 4 });
      if (eT >= 0 && eT < .7) { ono('¡tic!', t, T.tic, cx + 30, 68, cz, '#eaf6ff', .7); if (typeof nicLineasTN === 'function') nicLineasTN(t, T.tic, cx + 25, 57, cz, .3, { dur: .3, dir: 1 }); }
      if (eP >= 0 && eP < .6) { ono('plop', t, T.plop, cx + 6, 70, cz, '#ffe9a8', .6); if (typeof nicLineasTN === 'function') nicLineasTN(t, T.plop, cx + 24, 55, cz, .34, { dur: .26, dir: -1 }); } });
    /* Ramiro */
    pasRamiroCV(put_, t, rx, rz - 1, { flip: !rMiraRosa || enGesto, f: rF, anda: rAnda, fase: rAnda ? (t - (t < tVuelve ? T.pasos : tVuelve)) / .21 : undefined, ...(enGesto ? { sx: 1, sy: rSy, pose: rPose, dx: rDx, eye: rEye } : {}) });
  } });
  postFx(t, { tone: [255, 244, 228], vig: .45 });
  /* lo que ve ella: ORIGINAL, y tres renglones */
  if (enPov) pasVisionCV(t, { a: seg(t, c.pov, c.pov + .15) * (1 - seg(t, c.dos3 - .25, c.dos3 - .03)), gris: .5, pie: .8, cajas: typeof cajaVisionCV === 'function' ? [cajaVisionCV('ramiro', rx0, rz, { txt: 'ORIGINAL', t0: T.letrero - .1, flip: true })] : [],
    lineas: [[T.letrero, 'ESQUINA: SELLADA'], [T.letrero + .62, 'POR: ORIGINAL'], [T.letrero + 1.24, 'MOTIVO: NO CONSTA']] });
  /* la caja de diálogo, siempre arriba (el rótulo de la hora queda a su izquierda): abajo están ellos */
  pasCajaCV(true);
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - .6, S.END - .06)); }
