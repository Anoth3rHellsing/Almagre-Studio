/* =====================================================================
   CARTÓN · SKMAR y SKCAS · EL MAR Y EL CASTILLO (agente OTR). De SKMAR.A a SKCAS.END, con los dos pasos de página.
   ---------------------------------------------------------------------
   El mar: lo más contento que ha estado SKI en toda la serie, y se le va la tinta mientras tira. El castillo: ternura absurda, y luego el chiste se tuerce sin que nadie levante la voz.
   Cada página es un acto (otrMar, otrCas) que coloca a los cinco; los pasos de página, otrPasa(n). Las tomas, al final de cada acto. Todo es función de t.
   Sitios (x, z). Mar: Pliego −235, Brusca −20 → −95, SKI 40 → la lengüeta, Doblez 180. Castillo: los mismos, y SKI va de una lengüeta a la otra.
   ===================================================================== */
const OTR_X = { pliego: -235, brusca: -95, ski: 45, doblez: 180 }, otrMez = (A, B, u) => { const C = { ...A }; for (const k of ['ojo', 'mira']) C[k] = v3.mez(A[k], B[k], u); for (const k of ['fov', 'foco', 'apertura', 'alabeo']) if (A[k] !== undefined && B[k] !== undefined) C[k] = lerp(A[k], B[k], u); return C; };
/* cámara que va de A a B en lo que dura la toma: recto (con la inercia puesta) o frenando (blando) */
const otrVa = (A, B, blando) => (t, u) => otrMez(A, B, blando ? sm(u) : u);
/* una toma larga: [[t, cámara]…]; de clave a clave, frenando. Así una idea y su respuesta van en el mismo plano */
const otrClaves = K => t => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; return otrMez(K[i][1], K[i + 1][1], en01(t, K[i][0], K[i + 1][0])); }, otrC = (ojo, mira, fov, apertura = .1) => ({ ojo, mira, fov, apertura });
/* ---------- LA TINTA QUE SE VA: gotas que vuelan y manchas que se quedan en la página (y se van con ella) ---------- */
const OTR_TIN = [[44, 28, 96], [74, 50, 150], [104, 78, 190], [176, 156, 240]], otrPinta = (w, h, f, cell, pie) => { const P = new Px(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = f(x, y); if (c) P.pon(x, y, c); } return P.acaba(cell, pie); };
const OTR_GOTA = [0, 1, 2].map(k => unaVez(() => { const w = [7, 5, 4][k], h = [11, 6, 4][k], cx = (w - 1) / 2, cy = h - 1 - cx; return otrPinta(w, h, (x, y) => { const d = y > cy ? Math.hypot(x - cx, y - cy) : Math.abs(x - cx) / Math.max(.25, Math.pow(Math.max(0, y + .6) / (cy + .6), .8)); return d > cx + .3 ? null : d > cx - .6 ? OTR_TIN[0] : x < cx && y < cy + .5 && y > cy - 2 ? OTR_TIN[3] : OTR_TIN[1]; }, 1.9, [w / 2, h / 2]); }));
const OTR_CHARCO = [0, 1, 2].map(k => unaVez(() => { const w = 26, h = 18; return otrPinta(w, h, (x, y) => { const dx = (x - 12.5) / 11, dy = (y - 8.5) / 7, a = Math.atan2(dy, dx), r = .72 + .16 * Math.sin(a * 3 + k * 2) + .1 * Math.sin(a * 7 + k * 5), d = Math.hypot(dx, dy); if (d > r) return hsh(x + k * 31, y) < .035 && d < 1.25 ? OTR_TIN[1] : null; return d > r - .12 ? OTR_TIN[0] : x < 11 && y < 7 && x > 7 && y > 4 ? OTR_TIN[2] : OTR_TIN[1]; }, 1.4, [w / 2, h / 2]); }));
/* cada gota: { t, p: de dónde sale, v: velocidad, k: tamaño, hoja, queda } → vuela en parábola y cae en y 0 */
const OTR_G = 900, otrCae = g => (g.v[1] + Math.sqrt(g.v[1] * g.v[1] + 2 * OTR_G * g.p[1])) / OTR_G;
const OTR_GOTAS = unaVez(() => {
  const L = [], G = gotasSK(), M_ = SKMAR, C = SKCAS, a = (i, k) => hsh(i * 13 + 5, k * 7 + 3), una = (t, p, v, k, hoja, queda = true) => L.push({ t, p, v, k, hoja, queda });
  una(G[4].t, [62, 80, 96], [0, 0, 0], 0, 2); // la del principio, mirándose el brazo
  marTirones().forEach((q, n) => { for (let i = 0; i < 4; i++) una(q + .06 + i * .035, [-142 + a(n * 5 + i, 1) * 18, 58 + a(n * 5 + i, 2) * 20, 184], [(i & 1 ? -290 : -40) + a(n * 5 + i, 3) * 170, 60 + a(n * 5 + i, 4) * 170, -190 + a(n * 5 + i, 5) * 110], i ? 1 + (i & 1) : 0, 2, i < 2); });
  G.slice(8, 12).forEach((g, n) => { for (let i = 0; i < 4; i++) una(g.t + i * .04, [36 + i * 3, 84 - i * 9, 142], [60 + a(n * 9 + i, 11) * 260, 30 + a(n * 9 + i, 12) * 190, -190 + a(n * 9 + i, 13) * 150], i ? 1 + (i & 1) : 0, 3, i < 2); });
  una(G[12].t, [-30, 60, 70], [0, 0, 0], 0, 3); return L; });
function otrTinta(t, D, hoja) { const P = PASAN_SK()[hoja - 1]; if (t > P.t1) return; OTR_GOTAS().forEach((g, i) => { if (g.hoja !== hoja) return; const s = t - g.t, c = otrCae(g); if (s < 0) return; const q = Math.min(s, c), x = g.p[0] + g.v[0] * q, z = g.p[2] + g.v[2] * q; if (s < c) { const vy = g.v[1] - OTR_G * s; D.matriz(lamina(OTR_GOTA[g.k](), { grosor: .5, sombra: false }), m4.pon({ en: [x, g.p[1] + g.v[1] * s - OTR_G * s * s / 2, z], alabeo: Math.atan2(g.v[0], Math.max(60, Math.abs(vy))) / RAD * (vy > 0 ? 1 : -1) }), 'tinta'); return; }
  if (!g.queda || z < -66) return; const u = muelle((s - c) / .5), e = [1.25, .7, .5][g.k] * (.3 + .7 * u); D.matriz(lamina(OTR_CHARCO[i % 3](), { grosor: 0, sombra: false }), m4.mul(uHoja(t, hoja) > 0 ? enHoja(t, hoja, x, LOMO - z, .7) : m4.pon({ en: [x, .7, z] }), m4.pon({ inclina: 90, esc: [e, e, 1] })), 'tinta'); }); }
/* un bote de papel: sube, cae y se aplasta. L: cuándo · → altura en cm */
const otrBote = (t, L, h, dura = .4, d = 0) => { let y = 0; for (const q of L) { const s = (t - q - d) / dura; if (s > 0 && s < 1) y = Math.max(y, Math.sin(s * PI) * h); } return y; };
/* saltos seguidos de alegría entre a y z */
const otrSaltos = (t, a, z, T_ = .42, h = 20) => t < a || t > z ? 0 : Math.abs(Math.sin((t - a) / T_ * PI)) * h;

/* ---------- PASAR LA PÁGINA: de pie en la cubierta, colgados del borde, y resbalando ---------- */
const otrDob = (t, p, o = {}) => dobQ(p, { mojada: Math.round(dobMojada(t) * 8) / 8, ...o });
/* s del tobogán (cm desde arriba) de alguien que se suelta en t1 + d y tarda T_ en llegar a z */
const otrS = (t, P, d, T_, s0, z) => { const u = lin01(t, P.t1 + d, P.t1 + d + T_); return lerp(s0, S2 + LOMO - 6 - RT_ - z, u < .5 ? 2 * u * u * (1.18 - .36 * u) : 1 - Math.pow(1 - u, 2) * 2); };
/* una caja (Pliego) por el tobogán: apoyada en la espalda */
const otrCaja = (s, t, n) => { const [y, z, a] = tobogan(s, t, n); return { y: y + 29 * Math.sin(a * RAD), z: z - 30 * Math.cos(a * RAD), a }; };
const OTR_BAJA = { ski: [0, .84], brusca: [.1, .84], pliego: [.2, .86], doblez: [.26, .98] };
/* los cinco, de P.t0 a que se paran. n: la hoja · Z: dónde acaba cada uno */
function otrPasa(t, D, n, Z, o = {}) {
  const P = PASAN_SK()[n - 1], X = OTR_X, moj = mojadaSK(t), B = OTR_BAJA, s = (k, s0) => otrS(t, P, B[k][0] + (o.d || 0), B[k][1], s0, Z[k]), cu = k => t < P.t1 + B[k][0] + (o.d || 0), e = puntoHoja(t, n, ALTO), f = (t - P.t0) / (P.t1 - P.t0);
  if (cu('ski')) D.cuelga('ski', viaPieza(t, 'cuelga', { vista: 'espalda' }), { hoja: n, x: X.ski, agarre: 164 }); else D.resbala('ski', viaPieza(t, 'resbala', {}), { hoja: n, s: s('ski', 164), x: X.ski, alza: 5 });
  if (cu('brusca')) D.cuelga('brusca', viaBruscaQ(t, 'muerdeBorde', {}), { hoja: n, x: X.brusca, agarre: 74, bal: 1.6 }); else D.resbala('brusca', viaBruscaQ(t, 'sentada', {}), { hoja: n, s: s('brusca', 80), x: X.brusca, alza: 3 });
  if (cu('doblez')) D.cuelga('doblez', otrDob(t, f < .55 ? 'aletea' : 'alza'), { hoja: n, x: X.doblez, agarre: 92, bal: 1.3 }); else D.resbala('doblez', otrDob(t, 'tapa'), { hoja: n, s: s('doblez', 92), x: X.doblez, alza: 4 });
  /* Pliego cuelga de su propia lengua */
  if (cu('pliego')) { const y = Math.max(-15, e.y - 128), a = clamp((e.y - 113) / 60); D.viaPliego({ en: [X.pliego, y, Math.min(-100, 1e9) * (1 - a) + (e.z - 44) * a], giro: 8 * Math.sin(t * 5), alabeo: a * 7 * Math.sin(t * 4.4), lengua: 1, hacia: [X.pliego + 6, Math.max(6, e.y + 1), e.z - 3], ojos: 'susto', mojado: moj }); }
  else { const c = otrCaja(s('pliego', 128), t, n); D.viaPliego({ en: [X.pliego, c.y, c.z], inclina: c.a, ojos: 'susto', tapa: .5, mojado: moj }); }
  /* la pelusa va sentada en el canto, y baja la última, a botes */
  const up = lin01(t, P.t1 + .3 + (o.d || 0), P.t1 + 1.2 + (o.d || 0)), sp = otrS(t, P, .3 + (o.d || 0), .9, 0, Z.pelusa), [py, pz] = tobogan(sp, t, n); D.viaPelusa({ en: up <= 0 ? [-24, e.y + 1, e.z + 3] : [-24, py + Math.abs(Math.sin(up * 11)) * 22 * (1 - up), pz], ojos: 's', sq: up > 0 ? Math.sin(up * 22) * .8 : -.3 });
}
/* de pie en la cubierta, de espaldas, agarrando la hoja. ta: cuándo se agachan */
function otrAgarran(t, D, ta) { const X = OTR_X, a = t > ta; viaSki(t, D, a ? 'agarra' : 'quieto', { en: [X.ski, -15, -103], vista: 'espalda', giro: 180, t0: ta }); D.viaBrusca({ pos: a ? 'muerdeBorde' : 'quieta', t0: ta, en: [X.brusca, -15, -104] }); D.viaPliego({ en: [X.pliego, -15, -102], giro: 10, tapa: a ? .5 : .1, ojos: 'arriba', lengua: a ? en01(t, ta, ta + .3) * .4 : 0, mojado: mojadaSK(t) }); D.doblez({ en: [X.doblez, -15, -104], guion: [[0, 'reposo'], [ta, 'gacha', .2]] }); D.viaPelusa({ en: [-24, -15, -98], pos: 'susto', t0: ta }); }

/* =====================================================================  EL MAR  ===================================================================== */
const OTR_M = unaVez(() => { const M_ = SKMAR, T_ = marTirones(), P = PASAN_SK()[1]; return { T: T_, P, corre: M_.c41b + .1, llega: M_.tira - .42, suelta: M_.primo + .7, canto: [M_.separa + .56, M_.cerco - .06], sale: M_.cerco + .24, borde: M_.cerco + 1.3, baja: M_.pasa - .32 }; });
/* SKI con la mano en el ojal: la postura y el sitio salen de lo que se ha tirado. Mira a la derecha */
const otrCuadro = u => u < .07 ? 0 : u < .32 ? 1 : u < .68 ? 2 : u < .93 ? 3 : 4;
function otrTira(t, D, mano, u, lado, nombre, esc = 1) { const i = otrCuadro(u), h = viaPieza(t, nombre, { i }).p.manoI, y = mano[1] - h[1] * esc; return viaSki(t, D, nombre, { i, en: [mano[0] - lado * h[0] * esc, Math.max(-1, y), mano[2] - 5], giro: -90 * lado, fijo: true, esc }); }
actua(SKMAR.A, SKMAR.clac, (t, D) => {
  const M_ = SKMAR, Q = OTR_M(), P = Q.P, X = OTR_X, moj = mojadaSK(t); otrTinta(t, D, 2);
  if (t >= P.t0) { otrPasa(t, D, 2, OTR_ZC); return; }
  if (t >= Q.baja + .3) { otrAgarran(t, D, M_.pasa - .02); return; }
  /* entre tirón y tirón no se está quieto: tironcitos */ const u0 = marTira(t), u = Math.max(u0, t > Q.llega + .3 && t < Q.suelta ? .2 * Math.pow(Math.sin(t * 9.5), 2) : 0), R = marBarco(D, { en: [120, 13, 256], u }), bot = d => otrBote(t, Q.T, 1, .4, d), va = t >= Q.borde, tras = t >= Q.suelta;
  /* SKI */
  let tir = null;
  if (t >= Q.sale) viaSki(t, D, 'corre', ruta(t, [[Q.sale, -205, 118], [Q.borde, 0, 100], [Q.baja, X.ski, -58], [Q.baja + .28, X.ski, -100]], { corre: true, giro: 180 }));
  else if (tras) { if (t > M_.separa + .3) viaCanto(t, D, { en: [-205, 118], a0: Q.canto[0], a1: Q.canto[1], dura: .26 }); else viaSki(t, D, 'senala', { en: [-205, 118], t0: Q.suelta, giro: -90 }); }
  else if (t >= Q.llega) tir = otrTira(t, D, R.lengua, u, 1, 'tiraContento');
  else if (t >= Q.corre) viaSki(t, D, 'corre', ruta(t, [[Q.corre, 40, 110], [Q.llega, -113, 197]], { corre: true, giro: -90 }));
  else if (t >= M_.dilo - .06) viaSki(t, D, 'rie', { en: [40, otrSaltos(t, M_.dilo, Q.corre - .05, .42, 26), 110], alabeo: 7 * Math.sin((t - M_.dilo) / .42 * PI), vuela: true });
  else if (t >= M_.c41 + .75) viaSki(t, D, 'abreBoca', { en: [40, 110], t0: M_.c41 + .75 });
  else if (t >= M_.A + 2.75) viaSki(t, D, 'miraArriba', { en: [40, 110], i: 1 });
  else viaSki(t, D, 'miraBrazo', { en: [40, 110], t0: M_.A + .3 });
  /* Pliego */
  { const b = bot(.05), mira = t > M_.avion - .1 && t < M_.cerco, e = va ? ruta(t, [[Q.borde + .06, -300, 96], [Q.baja + .05, X.pliego, -50], [Q.baja + .3, X.pliego, -100]], { giro: 0 }) : { en: [-300, b * 16 + otrBote(t, [M_.primo - .02, M_.primo + .36], 20, .34), 96], giro: mira ? -14 : -38 };
    D.viaPliego({ ...e, ojos: va ? 'feliz' : t > Q.canto[0] + .2 && t < Q.canto[1] + .1 ? 'susto' : mira ? 'arriba' : t > M_.cerco ? 'der' : t > M_.tira ? 'feliz' : 'der', tapa: mira ? .3 : t > M_.tira ? .08 + b * .6 : .06, mojado: moj, aplasta: b > .05 ? -.4 : undefined }); }
  /* Brusca: lo huele; corre tras él y tira también, de la capa; y cuando se queda de canto, huele el sitio donde estaba */
  if (va) D.viaBrusca({ ...ruta(t, [[Q.borde + .02, -112, 98], [Q.baja, X.brusca, -56], [Q.baja + .28, X.brusca, -100]], { giro: -90 }) });
  else if (tras) D.viaBrusca({ en: [-112, 98], giro: 90, pos: t > Q.canto[0] + .22 && t < Q.canto[1] + .1 ? 'huele' : t > M_.cerco ? 'quieta' : 'mira', t0: Q.canto[0] });
  else if (t > Q.llega + .4) { const q = viaBruscaQ(t, 'muerdeCapa', { i: 2 }), i = otrCuadro(u), c = tir ? tir.punto([-15 - i * 3.4, q.p.boca[1]]) : [-150, 60, 192]; D.persona('brusca', q, { en: [c[0] - q.p.boca[0], bot(.02) * 7, 201], giro: -90, fijo: true, alabeo: 3 * u, quien: 'brusca' }); }
  else if (t > Q.corre + .3) D.viaBrusca({ ...ruta(t, [[Q.corre + .3, -58, 72], [Q.llega + .38, -214, 201]], { giro: -90 }) });
  else D.viaBrusca({ en: [-58, t > M_.dilo ? otrSaltos(t, M_.dilo + .2, Q.corre, .42, 10) : 0, 72], vuela: true, pos: t < M_.c41 - .6 ? 'huele' : 'quieta', t0: M_.A });
  /* la pelusa: con cada tirón sale por los aires */
  D.viaPelusa({ en: va ? [lerp(44, -24, en01(t, Q.borde, Q.baja)), lerp(56, -52, en01(t, Q.borde + .1, Q.baja + .1))] : [t < Q.corre ? -116 : lerp(-116, 44, en01(t, Q.corre + .2, Q.corre + 1.2)), bot(.08) * 58 + bot(.42) * 12 + otrSaltos(t, Q.corre + .2, Q.corre + 1.2, .25, 9), 60], pos: va ? 'anda' : 'quieta', ojos: bot(.08) > .1 ? 's' : undefined, sq: bot(.08) > .1 ? -.6 : undefined, mira: t < Q.corre ? 1 : 0, sopla: tras && t < M_.cerco ? 1 : undefined });
  /* Doña Doblez: mira la gota, aletea para no caerse, busca a SKI cuando se queda de canto, y ve el cerco antes que nadie */
  if (va) D.doblez({ ...ruta(t, [[Q.borde + .1, 176, 104], [Q.baja + .08, X.doblez, -52], [Q.baja + .3, X.doblez, -100]], { giro: -90 }), postura: 'reposo' });
  else D.doblez({ en: [176, bot(.12) * 13, 104], giro: t > M_.cerco + .1 ? -90 : 90, guion: OTR_GDM() });
});
const OTR_ZC = { ski: 110, brusca: 85, pliego: 60, doblez: 100, pelusa: 40 };
const OTR_GDM = unaVez(() => { const M_ = SKMAR, Q = OTR_M(); return [[0, 'reposo'], [M_.A + 1.9, 'gacha', .4], [M_.c41 - .3, 'mira', .4], [M_.dilo, 'asombro', .2], [Q.corre + .3, 'reposo', .4], ...Q.T.filter(q => q < M_.avion).flatMap(q => [[q + .05, 'aletea', .1], [q + .34, 'alza', .16], [q + .62, 'reposo', .2]]), [M_.avion + .1, 'mira', .3], [M_.separa + .1, 'tapa', .2], [M_.cerco + .2, 'mira', .3], [M_.cerco + 1.1, 'disimula', .3]].sort((a, b) => a[0] - b[0]); });
/* el primo Avión: entra lejos por la izquierda, por detrás de Pliego, y cruza por delante de todos sin poder parar */
const otrAvionR = t => { const M_ = SKMAR; return t < M_.separa - .12 ? (u => [lerp(-560, -40, u), 330 - 70 * Math.sin(u * PI * .5) + 14 * Math.sin(u * 9), lerp(640, 330, u)])(lin01(t, M_.avion + .1, M_.separa - .12)) : (u => [lerp(-520, 420, u), 176 + 90 * Math.pow(Math.abs(u - .4) * 1.7, 2) + 8 * Math.sin(u * 13), lerp(60, 10, u)])((t - M_.separa + .12) / 1.5); };
actua(SKMAR.avion + .1, SKMAR.cerco + .5, (t, D) => { const s0 = SKMAR.separa - .12; D.vecAvion({ ruta: otrAvionR, desde: t < s0 ? SKMAR.avion + .1 : s0, estela: .7 }); });

/* las tomas del mar */
{ const M_ = SKMAR, Q = OTR_M(), P = Q.P, T_ = (t0, cam, nombre, o) => toma(t0, 'libro', cam, { nombre, ...o });
  T_(M_.A, otrVa({ ojo: [-34, 74, -214], mira: [36, 88, 118], fov: 35, apertura: .5 }, { ojo: [-12, 80, -186], mira: [44, 86, 118], fov: 35, apertura: .5 }), 'gris hasta el hombro');
  T_(M_.c41 - .14, otrClaves([[M_.c41 - .14, otrC([150, 122, -196], [62, 74, 116], 39, .4)], [M_.dilo - .2, otrC([136, 120, -182], [59, 76, 116], 39, .4)], [M_.dilo + .35, otrC([30, 40, -310], [14, 74, 130], 43, .2)], [M_.c41b - .06, otrC([0, 30, -270], [10, 76, 130], 43, .2)]]), 'cuarenta y uno, y otra vez');
  T_(M_.c41b - .06, otrClaves([[M_.c41b - .06, otrC([-110, 122, -440], [-46, 78, 180], 39)], [M_.tira - .5, otrC([-160, 116, -404], [-74, 80, 190], 39)], [M_.tira + .35, otrC([-60, 126, -408], [-30, 118, 236], 38)], [Q.T[2] - .12, otrC([-44, 120, -370], [-30, 122, 240], 38)]]), 'corre a la lengüeta y tira');
  T_(Q.T[2] - .12, t => { const c = otrClaves([[Q.T[2] - .12, otrC([-150, 84, -138], [-106, 84, 204], 38, .45)], [Q.T[4] - .14, otrC([-128, 80, -112], [-104, 86, 204], 38, .45)], [Q.T[4] + .34, otrC([30, 34, -300], [-40, 112, 210], 48)], [M_.avion, otrC([44, 30, -316], [-38, 112, 210], 48)]])(t), b = otrBote(t, Q.T, 7, .3); return { ...c, ojo: [c.ojo[0], c.ojo[1] + b, c.ojo[2]], mira: [c.mira[0], c.mira[1] + b * 1.2, c.mira[2]] }; }, 'tira como un loco y botan todos');
  T_(M_.avion, otrClaves([[M_.avion, otrC([-336, 56, -150], [-262, 96, 110], 42, .3)], [M_.separa - .3, otrC([-338, 58, -134], [-266, 98, 110], 42, .3)], [M_.separa + .25, otrC([-60, 92, -360], [-90, 92, 130], 43)], [M_.separa + .74, otrC([-64, 94, -346], [-80, 92, 130], 43)]]), 'primo: no sabe cómo se para');
  T_(M_.separa + .74, otrVa({ ojo: [-150, 88, -150], mira: [-196, 70, 112], fov: 41, apertura: .35 }, { ojo: [-154, 88, -140], mira: [-198, 70, 112], fov: 41, apertura: .35 }), 'de canto');
  T_(Q.sale - .03, otrClaves([[Q.sale - .03, otrC([-90, 118, -500], [40, 150, 340], 41)], [Q.borde + .1, otrC([-66, 124, -466], [64, 158, 356], 41)], [Q.baja + .1, otrC([-40, 36, -470], [-24, 62, 20], 46)], [P.t0 - .06, otrC([-44, 20, -480], [-24, 56, 0], 46)]]), 'el cerco, y corren al borde');
  T_(P.t0 - .06, t => { const e = puntoHoja(t, 2, ALTO), u = en01(t, P.t0, P.t1); return { ojo: [lerp(-290, -170, u), Math.max(60, e.y - 150), e.z - lerp(420, 412, u)], mira: [lerp(-64, -62, u), Math.max(50, e.y - 98), e.z], fov: 43 }; }, 'la hoja sube');
  T_(P.t1 - .02, t => { const u = en01(t, P.t1 + .02, P.cae + .22); return { ojo: [lerp(170, 60, u), lerp(420, 330, u), lerp(-60, -300, u)], mira: [lerp(-20, -40, u), lerp(690, 20, u), lerp(740, 160, u)], fov: 48 }; }, 'resbalan');
}

/* =====================================================================  EL CASTILLO  ===================================================================== */
const OTR_C = unaVez(() => { const C = SKCAS, K = CAS_TMK(), P = PASAN_SK()[2], pie = SKMAR.clac; return { K, P, pie, va1: C.gengueta + .7, en1: K.agarra - .1, deja1: K.palpa[0] - .75, va2: C.ay + .5, en2: K.agarra2 - .12, deja2: K.visera + .32, borde: C.blando + 2.12, baja: C.pasa - .1 }; });
/* el guion de cada uno: [[desde, lo que hace]…] */
const otrDesde = (t, L) => { let r = L[0]; for (const q of L) if (t >= q[0]) r = q; return r; };
const OTR_SC = unaVez(() => { const C = SKCAS, Q = OTR_C();
  const S = [6, 148], S1 = casTiraSki(1, 1).en; return [[0, 'mira', [45, 110]], [C.dragon + 1.7, 'quieto', [45, 110], { vista: 'espalda', giro: 180 }], [C.que - .12, 'nosabe', [45, 110], { t0: C.que - 1 }], [Q.va1, 'ruta1'], [Q.en1, 'tira1'], [Q.deja1, 'miraArriba', S1, { giro: 90, i: 1 }], [Q.va2, 'ruta2'], [Q.en2, 'tira2'], [Q.deja2, 'ruta3'], [Q.deja2 + 1.05, 'mira', S, {}], [C.ganaba - .15, 'mira', S, { giro: 90 }], [C.yahora + .5, 'nosabe', S, { t0: C.yahora + .5 }],
    [C.descansar - .05, 'quieto', S], [C.descansar + .75, 'miraArriba', S], [C.mirando + 2.3, 'espera', S, { t0: C.mirando + 2.3 }], [C.sacude - .1, 'miraBrazo', S, { t0: C.sacude - .5 }], [C.sacude + .5, 'sacude', S], [C.sacude + 2.05, 'miraBrazo', S, { t0: C.sacude + 1.6 }], [C.mequedo - .35, 'rie', S], [C.donde + .5, 'mira', S, { i: 0, expr: 'risa' }], [C.enblanco - .05, 'senala', S, { t0: C.enblanco - .05, expr: 'risa' }], [C.enblanco + 1.3, 'rie', S], [C.runas + .7, 'quieto', S, { i: 0 }], [C.runas + 1.35, 'miraArriba', S],
    [C.esunaviso - .06, 'abreBoca', S, { t0: C.esunaviso - .3 }], [C.esunaviso + .8, 'quieto', S], [C.esquenome + 1.5, 'tocaBrazo', S], [C.cerco - .1, 'quieto', [-10, 96], { vista: 'espalda', giro: 180 }], [C.cuello - .1, 'quieto', [-58, 76], { vista: 'espalda', giro: 180 }], [C.blando - .12, 'mira', [-20, 78], { i: 0 }], [C.blando + .95, 'quieto', [-20, 78]]]; });
const OTR_GDC = unaVez(() => { const C = SKCAS, Q = OTR_C(); return [[0, 'asombro'], [C.dragon + .9, 'gacha', .5], [C.uted - .1, 'mira', .4], [C.que, 'lado', .3], [C.gengueta, 'mira', .4], [Q.K.cierra, 'salta', .1], [Q.K.cierra + .3, 'reposo', .3], [Q.K.espada, 'aletea', .1], [Q.K.espada + .3, 'mira', .3], [C.ganaba, 'reposo', .4], [C.descansar + .5, 'mira', .35], [C.sacude + .5, 'tapa', .2], [C.c33 - .2, 'gacha', .5], [C.c33 + 1.1, 'mira', .5], [C.mequedo, 'asombro', .3], [C.donde, 'reposo', .4], [C.enblanco + 1.6, 'gacha', .8], [C.runas + .6, 'mira', .5], [C.nomegusta + .3, 'gacha', .5], [C.esunaviso, 'reposo', .5], [C.esquenome + 1, 'reposo'], [C.esquenome + 2.2, 'gacha', .7], [C.esquenome + 3, 'reposo', .35]]; });
const OTR_ZB = { ski: -290, brusca: -250, pliego: -270, doblez: -260, pelusa: -240 };
actua(SKMAR.clac, SKCAS.END, (t, D) => {
  const C = SKCAS, Q = OTR_C(), K = Q.K, P = Q.P, X = OTR_X, moj = mojadaSK(t), pr = OTR_CERCA().find(([a, z]) => t >= a && t < z); casPelea(t, D, { detalle: pr ? 2 : 1 }); otrTinta(t, D, 3);
  if (t >= P.t0) { if (t < P.t1 + 1.35) otrPasa(t, D, 3, OTR_ZB, { d: .02 }); return; }
  if (t >= Q.baja + .3) { otrAgarran(t, D, C.pasa + .2); return; }
  /* el clac los pone de pie, como a todo lo demás */
  const tum = 90 * (1 - muelle((t - Q.pie) / .8)), hoj = t < Q.pie + 1.3, va = t >= Q.borde, golpe = otrBote(t, [K.cierra, K.espada], 1, .34);
  const [t0, pos, en, o = {}] = otrDesde(t, OTR_SC());
  if (hoj) viaSki(t, D, t < Q.pie + .5 ? 'resbala' : 'mira', { en: [X.ski, 0, OTR_ZC.ski], inclina: tum, t0: Q.pie + .5 });
  else if (va) viaSki(t, D, 'anda', ruta(t, [[Q.borde, -20, 78], [Q.baja, X.ski, -58], [Q.baja + .28, X.ski, -100]], { giro: 180 }));
  else if (pos === 'ruta3') viaSki(t, D, 'anda', ruta(t, [[Q.deja2, ...casTiraSki(2, 1).en], [Q.deja2 + 1.05, 6, 148]], { giro: 90 }));
  else if (pos === 'ruta1' || pos === 'ruta2') { const n = pos === 'ruta1' ? 1 : 2, d = casTiraSki(n, 0).en; viaSki(t, D, 'anda', ruta(t, n === 1 ? [[Q.va1, X.ski, 110], [Q.en1, d[0], d[1]]] : [[Q.va2, ...casTiraSki(1, 1).en], [Q.va2 + .4, -10, 262], [Q.en2, d[0], d[1]]], { giro: n === 1 ? 90 : -90 })); }
  else if (pos === 'tira1' || pos === 'tira2') { const n = pos === 'tira1' ? 1 : 2, u = n === 1 ? en01(t, K.tira, K.cierra) : en01(t, K.tira2, K.baja), s = casTiraSki(n, u), b = n === 1 ? 0 : 0; otrTira(t, D, [s.mano[0], s.mano[1] - b, s.mano[2]], u * (1 - en01(t, (n === 1 ? K.cierra : K.baja) + .25, (n === 1 ? K.cierra : K.baja) + .6)), n === 1 ? -1 : 1, 'tira', n === 1 ? 1.07 : .95); }
  else { const rie = pos === 'rie', h = rie ? otrSaltos(t, t0, t0 + 9, .5, t > C.enblanco ? 7 : 11) : 0; viaSki(t, D, pos, { en: [en[0], h, en[1]], ...o, runas: viaRunas(t, C.runas + .25, C.runas + 1.75), alabeo: rie ? 4 * Math.sin((t - t0) / .5 * PI) : 0 }); }
  /* Pliego, Brusca y la pelusa */
  const lee = t > C.descansar + .4 && t < C.sacude, piso = t > C.cerco - .1;
  if (hoj) { const a = tum * RAD; D.viaPliego({ en: [X.pliego, 29 * Math.max(0, Math.sin(a)), OTR_ZC.pliego], inclina: tum, ojos: 'susto', tapa: .4, mojado: moj }); }
  else if (va) D.viaPliego({ ...ruta(t, [[Q.borde + .1, -180, 74], [Q.baja, X.pliego, -50], [Q.baja + .3, X.pliego, -100]], { giro: 0 }), ojos: 'abajo', mojado: moj });
  else { const x = lerp(X.pliego, -180, en01(t, C.ay, C.ay + 1.2)), mv = t > C.ay && t < C.ay + 1.2; D.viaPliego({ en: [x, golpe * 12, lerp(60, 74, en01(t, C.ay, C.ay + 1.2))], anda: mv, rec: mv ? x - X.pliego : 0, giro: t < C.que ? 18 : t < C.descansar ? -26 : piso ? 24 : -44, ojos: t < C.dragon + 3 ? 'arriba' : t < Q.va1 ? 'susto' : t < C.ay ? 'arriba' : t < K.tira2 ? 'feliz' : lee ? 'der' : t > C.runas && t < C.cerco ? (t < C.esunaviso ? 'triste' : 'abajo') : piso ? 'arriba' : 'der', tapa: golpe > .1 ? .5 : t > C.sacude + .7 && t < C.sacude + 2.2 ? .35 : .05, mojado: moj }); }
  const rb = ruta(t, [[Q.va1 + .1, X.brusca, OTR_ZC.brusca], [Q.en1, 96, 236], [C.ay + .3, 96, 236], [C.ay + 1.5, X.brusca, OTR_ZC.brusca]], { giro: -90 }), bx = X.brusca, bz = OTR_ZC.brusca;
  if (hoj) D.viaBrusca({ pos: t < Q.pie + .45 ? 'sentada' : 'quieta', en: [bx, 0, bz], inclina: tum });
  else if (va) D.viaBrusca({ ...ruta(t, [[Q.borde + .04, bx, bz], [Q.baja, bx, -56], [Q.baja + .28, bx, -100]], { giro: -90 }) });
  else if (rb.anda) D.viaBrusca(rb);
  else { const [a, p, g = -90] = otrDesde(t, OTR_GBC()); D.viaBrusca({ en: [rb.en[0], golpe * 15, rb.en[1]], pos: p, giro: g, t0: a, vuela: golpe > .02 }); }
  D.viaPelusa({ en: hoj ? [-24, Math.max(0, Math.sin(clamp((t - Q.pie) / .5) * PI)) * 40, 40] : va ? [lerp(-140, -24, en01(t, Q.borde, Q.baja)), lerp(50, -50, en01(t, Q.borde, Q.baja))] : [lerp(-24, -146, en01(t, C.dragon + 1, C.dragon + 1.6)), golpe * 34, 48], pos: va || (t > C.dragon + 1 && t < C.dragon + 1.6) ? 'anda' : 'quieta', mira: t < C.tira2 ? 0 : 1, ojos: t < C.dragon + 2.4 || golpe > .05 ? 's' : undefined });
  /* Doña Doblez. En SKCAS.cuello se le vence, detrás de todos, mientras los demás miran el castillo */
  const rd = ruta(t, [[C.dragon + 1, X.doblez, OTR_ZC.doblez], [C.dragon + 1.6, 268, 66], [C.miran - .3, 268, 66], [C.miran + .95, 206, 242], [C.cerco + .45, 206, 242], [C.cuello - .15, 96, 92]], { giro: 90 });
  if (hoj) D.doblez({ en: [X.doblez, 0, OTR_ZC.doblez], inclina: tum, postura: t < Q.pie + .3 ? 'tapa' : 'asombro' });
  else if (va) D.doblez({ ...ruta(t, [[Q.borde + .02, 96, 92], [Q.baja + .1, X.doblez, -50], [Q.baja + .3, X.doblez, -100]], { giro: -90 }), postura: 'reposo' });
  else if (t >= C.cuello - .1) { const cerca = t > C.blando - .12, g = t < C.cuello + 2.15 ? dobCuello(t, C.cuello + .02, 3.4) : dobGuion(t, [[0, 'disimula'], [C.blando + .1, 'habla', .3], [C.blando + 1.5, 'lado', .4]]); D.doblez({ en: [96, 92], postura: g, cell: cerca ? 1.3 : undefined, giro: -90 }); }
  else D.doblez({ ...rd, ...(rd.anda ? {} : { giro: 90, vuelta: undefined }), en: [rd.en[0], golpe * 8, rd.en[1]], guion: OTR_GDC() });
});
const OTR_GBC = unaVez(() => { const C = SKCAS, Q = OTR_C(); return [[0, 'mira'], [C.dragon + 1.7, 'quieta', 90], [C.dragon + 2.7, 'quieta', -90], [C.uted - .2, 'huele', 90], [C.gengueta, 'quieta', -90], [Q.K.cierra - .3, 'quieta', 90], [C.ay, 'asiente', 90], [C.tira2 - .1, 'quieta', -90], [C.ganaba, 'sentada', -90], [C.descansar + .45, 'mira', -90], [C.comosehace, 'sentada', -90], [C.mirando + 2.4, 'tumbada', -90], [C.sacude + .7, 'ofendida', -90], [C.c33, 'quieta', -90], [C.mequedo + .8, 'asiente', -90], [C.enblanco + .4, 'sentada', -90], [C.runas + .5, 'quieta', -90], [C.nomegusta, 'mira', -90], [C.esquenome, 'quieta', -90], [C.cerco - .1, 'huele', 90], [C.cuello + .5, 'quieta', 90], [C.blando + .3, 'quieta', -90]]; });
/* los tramos en los que el dragón o el caballero están cerca (se dibujan al doble) */
const OTR_CERCA = unaVez(() => { const C = SKCAS, K = CAS_TMK(); return [[K.cierra - .1, C.tira2 - .18], [C.ganaba - .14, C.yahora - .12], [C.comosehace - .12, C.mirando - .12]]; });

/* las tomas del castillo */
{ const C = SKCAS, Q = OTR_C(), K = Q.K, P = Q.P, T_ = (t0, cam, nombre, o) => toma(t0, 'libro', cam, { nombre, ...o });
  T_(SKMAR.clac - .05, otrVa({ ojo: [-70, 230, -1120], mira: [0, 240, 400], fov: 38 }, { ojo: [-20, 150, -780], mira: [0, 200, 400], fov: 38 }), 'clac: el castillo');
  T_(C.dragon + 1.7, otrClaves([[C.dragon + 1.7, otrC([44, 96, -330], [6, 196, 306], 52)], [C.uted - .55, otrC([22, 102, -306], [0, 200, 306], 52)], [C.uted + .1, otrC([-150, 176, -400], [-280, 196, 306], 40)], [C.que - .12, otrC([-160, 186, -350], [-272, 206, 306], 40)]]), 'quietos, y el dragón, atascado');
  T_(C.que - .12, otrClaves([[C.que - .12, otrC([4, 104, -206], [58, 78, 110], 40, .4)], [C.que + .6, otrC([12, 106, -210], [64, 80, 114], 40, .4)], [C.gengueta + .25, otrC([170, 140, -190], [262, 140, 292], 37, .2)], [C.gengueta + 1.1, otrC([172, 138, -186], [262, 140, 292], 37, .2)], [C.gengueta + 1.75, otrC([176, 104, -120], [256, 78, 292], 37, .2)]]), '¿qué? el caballero, y lo que pone');
  T_(Q.en1 - .16, otrVa({ ojo: [-60, 108, -220], mira: [-136, 150, 310], fov: 46 }, { ojo: [-66, 110, -200], mira: [-140, 156, 310], fov: 46 }), 'tira de la primera');
  T_(K.cierra + .1, t => temblor(otrClaves([[K.cierra + .1, otrC([-104, 250, -80], [-206, 282, 300], 39, .3)], [K.palpa[0] - .6, otrC([-102, 250, -86], [-206, 280, 300], 39, .3)], [K.palpa[0] - .1, otrC([-88, 226, -116], [-196, 238, 300], 42, .25)], [C.ay + .5, otrC([-88, 226, -104], [-196, 238, 300], 42, .25)], [C.ay + 1.5, otrC([-88, 236, -94], [-196, 256, 300], 42, .25)]])(t), t, .5 * (1 - en01(t, K.cierra + .3, K.cierra + .8))), 'clac de la mandíbula, y se la palpa');
  T_(C.tira2 - .18, otrClaves([[C.tira2 - .18, otrC([-20, 118, -230], [152, 128, 300], 42)], [C.miran - .4, otrC([-16, 118, -212], [152, 132, 300], 42)], [C.miran + .4, otrC([-10, 186, -490], [-16, 196, 300], 37)], [C.ganaba - .14, otrC([-10, 186, -440], [-16, 200, 300], 37)]]), 'tira de la otra, y se miran');
  T_(C.ganaba - .14, otrVa({ ojo: [196, 164, -90], mira: [260, 134, 292], fov: 37, apertura: .3 }, { ojo: [198, 166, -72], mira: [260, 136, 292], fov: 37, apertura: .3 }), '¿quién ganaba?');
  T_(C.segun - .14, otrVa({ ojo: [-140, 214, -190], mira: [-256, 240, 306], fov: 41, apertura: .25 }, { ojo: [-146, 216, -160], mira: [-250, 242, 306], fov: 41, apertura: .25 }), 'según de dónde tirasen');
  T_(C.yahora - .12, otrVa({ ojo: [-34, 104, -440], mira: [-14, 96, 280], fov: 45 }, { ojo: [-26, 106, -424], mira: [-12, 98, 280], fov: 45 }), '¿y ahora qué hacemos?');
  T_(C.descansar - .12, otrClaves([[C.descansar - .12, otrC([30, 92, -250], [6, 86, 146], 42, .3)], [C.careta - .35, otrC([22, 94, -214], [4, 88, 146], 42, .3)], [C.careta + .45, otrC([0, 128, -470], [0, 188, 306], 43)], [C.comosehace - .12, otrC([0, 126, -430], [0, 186, 306], 42)]]), 'descansar: todos miran a la careta');
  T_(C.comosehace - .12, otrVa({ ojo: [70, 196, -170], mira: [-196, 200, 300], fov: 41 }, { ojo: [60, 198, -150], mira: [-192, 202, 300], fov: 41 }), '¿y eso cómo se hace?');
  T_(C.mirando - .12, otrClaves([[C.mirando - .12, otrC([-70, 84, -236], [6, 86, 150], 38, .4)], [C.mirando + 1.9, otrC([-40, 86, -220], [8, 86, 150], 38, .4)], [C.mirando + 3.7, otrC([190, 196, -580], [-8, 66, 200], 41)], [C.sacude - .12, otrC([206, 202, -625], [-10, 62, 200], 41)]]), 'lo está mirando, y esperan');
  T_(C.sacude - .12, otrClaves([[C.sacude - .12, otrC([52, 96, -200], [26, 82, 150], 38, .45)], [C.sacude + 1.1, otrC([44, 92, -150], [30, 80, 150], 36, .45)], [C.sacude + 2, otrC([44, 92, -142], [30, 80, 150], 36, .45)], [C.c33 + .15, otrC([112, 104, -186], [46, 74, 146], 38, .4)], [C.mequedo - .12, otrC([98, 102, -170], [44, 74, 146], 38, .4)]]), 'se lo sacude: treinta y tres');
  T_(C.mequedo - .12, otrClaves([[C.mequedo - .12, otrC([-20, 120, -540], [0, 84, 240], 42)], [C.mequedo + 1.6, otrC([-14, 112, -500], [0, 84, 240], 42)], [C.donde + .25, otrC([-120, 94, -240], [-10, 88, 190], 40, .3)], [C.enblanco - .12, otrC([-128, 92, -226], [-10, 88, 190], 40, .3)]]), '¿y si me quedo? ¿dónde?');
  T_(C.enblanco - .12, otrClaves([[C.enblanco - .12, otrC([40, 84, -214], [14, 90, 146], 40, .4)], [C.enblanco + 1.4, otrC([34, 86, -198], [14, 90, 146], 40, .4)], [C.runas - .12, otrC([130, 90, -200], [28, 88, 150], 40, .35)]]), 'debajo de la nube, y me voy en blanco');
  T_(C.runas - .12, otrClaves([[C.runas - .12, otrC([-6, 116, -330], [4, 104, 160], 38, .2)], [C.nomegusta - .2, otrC([-2, 112, -290], [6, 100, 160], 38, .2)], [C.nomegusta + .5, otrC([-52, 78, -272], [-50, 70, 116], 42, .3)], [C.esunaviso - .12, otrC([-48, 76, -256], [-48, 68, 116], 42, .3)]]), 'las runas: no me gusta');
  T_(C.esunaviso - .12, otrClaves([[C.esunaviso - .12, otrC([66, 98, -190], [22, 88, 140], 38, .4)], [C.esquenome - .1, otrC([60, 98, -200], [24, 88, 140], 38, .4)], [C.esquenome + 3, otrC([-90, 142, -480], [16, 84, 240], 42)], [C.cerco - .1, otrC([-110, 150, -520], [20, 84, 260], 43)]]), '¿es un aviso? es que no me gusta');
  T_(C.cerco - .1, otrVa({ ojo: [30, 268, -110], mira: [-70, 262, 520], fov: 43 }, { ojo: [130, 236, -440], mira: [-30, 196, 480], fov: 45 }, true), 'medio castillo');
  T_(C.cuello - .1, t => { const u = en01(t, C.cuello + .25, C.cuello + .95); return { ojo: [-116, 88, -186], mira: [20, 74, 84], fov: 40, foco: lerp(272, 352, u), apertura: 1 }; }, 'el cuello, detrás');
  T_(C.blando - .12, otrClaves([[C.blando - .12, otrC([150, 92, -138], [58, 74, 90], 40, .3)], [C.blando + 1.75, otrC([140, 90, -124], [60, 74, 90], 40, .3)], [C.blando + 2.4, otrC([146, 170, -560], [-10, -4, 60], 42)], [C.pasa - .25, otrC([138, 150, -585], [-10, 10, 60], 42)], [P.t0 - .06, otrC([130, 132, -600], [-10, 74, 60], 42)]]), 'es el tiempo, y otra vez al borde');
  T_(P.t0 - .06, t => { const e = puntoHoja(t, 3, ALTO), u = en01(t, P.t0, P.t1); return { ojo: [lerp(90, 40, u), Math.max(90, e.y + 40), e.z - lerp(520, 470, u)], mira: [-20, Math.max(44, e.y - 74), e.z], fov: 46 }; }, 'la última hoja sube');
  T_(P.t1 + .06, t => { const u = en01(t, P.t1 + .1, P.cae + .3); return { ojo: [0, lerp(150, 96, u), lerp(-250, -190, u)], mira: [0, lerp(560, 250, u), 760], fov: 54 }; }, 'resbalan y se van');
}

/* ---------- LO QUE OYE LA MÚSICA ---------- */
{ const v = TMK, m0 = Object.getOwnPropertyDescriptor(v, 'mar'), c0 = Object.getOwnPropertyDescriptor(v, 'cas'), lee = d => d ? d.get ? d.get.call(v) : d.value : {};
  Object.defineProperty(v, 'mar', { configurable: true, enumerable: true, get: () => { const M_ = SKMAR, Q = OTR_M(); return { ...lee(m0), avion: [M_.avion + .1, M_.cerco + .1], corren: Array.from({ length: 6 }, (_, k) => Q.borde + .06 + k * .19), agarra: Q.P.t0, canto: Q.canto, saltos: [0, 1, 2, 3].map(k => M_.dilo + .42 * (k + 1)) }; } });
  Object.defineProperty(v, 'cas', { configurable: true, enumerable: true, get: () => { const C = SKCAS, Q = OTR_C(); return { ...lee(c0), sacude: gotasSK().slice(8, 11).map(g => g.t), runas: [C.runas + .25, C.runas + .75, C.runas + 1.45], cuello: [C.cuello + .1, C.cuello + 1.18], endereza: C.cuello + 1.75, agarra3: Q.P.t0 }; } }); }
/* los instantes en los que se estrena algo (para pintarlos en la carga) */
const OTR_ESTRENO = (() => { const M_ = SKMAR, C = SKCAS, Q = OTR_M(), K = CAS_TMK(), P2 = PASAN_SK()[1], P3 = PASAN_SK()[2];
  return [M_.A + .1, M_.A + 2, M_.c41 + .8, M_.dilo + .3, M_.dilo + .7, M_.c41b + .3, Q.corre + .2, Q.llega + .3, ...marTirones().slice(0, 2).map(x => x + .18), M_.avion + .5, M_.primo + .3, M_.separa + .3, Q.canto + .4, M_.cerco + .5, Q.borde + .3, P2.t0 + .1, P2.t0 + .5, P2.t1 + .2, P2.t1 + .7, M_.clac + .15, M_.clac + .7,
    C.dragon + 1.8, C.uted + .5, C.que + .1, C.gengueta + .5, K.agarra + .1, K.tira + .3, K.cierra + .2, K.palpa[0] + .1, C.ay + 1.2, K.tira2 + .25, K.visera + .2, C.miran + .3, C.ganaba + .3, C.yahora + .8, C.descansar + .9, C.mirando + 2.5, C.sacude + .7, C.sacude + 1.4, C.mequedo + .3, C.donde + .1, C.enblanco + .3, C.runas + .4, C.runas + 1.5, C.esunaviso + .2, C.esquenome + 1.7, C.cerco + 1, C.cuello + .7, C.cuello + 1.3, C.blando + .2, C.blando + 2.4, P3.t0 + .1, P3.t0 + .5, P3.t1 + .2, P3.t1 + .7]; })();
