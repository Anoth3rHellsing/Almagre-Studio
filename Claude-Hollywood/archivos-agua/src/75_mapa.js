/* =====================================================================
   ARCHIVOS DE A.G.U.A. · EL MAPA DE LAS TUBERÍAS (el viaje rápido)
   Rosa se lo da al acabar el entrenamiento: «Todas las alcantarillas de Almagre llevan a alguna parte».
   M (o el botón MAPA, o LB en el mando) abre un mapa dibujado de Almagre: las zonas visitadas, dónde está Ramiro
   y una «!» donde hay algo que hacer. Elegir una zona y E: Ramiro se mete por la alcantarilla (¡GLUB!) y sale por la de allí.
   En cada zona hay una tapa con la gota de A.G.U.A.; las de los interiores son su puerta (o el estanque, para el cuartel).
   ===================================================================== */
const TAPAS = { ribera: { x: 200, z: 640 }, plaza: { x: -900, z: 620 }, calle: { x: 7400, z: 560 }, parque: { x: 2700, z: 520 }, playa: { x: -1400, z: 700 },
  molienda: { x: -400, z: 540, puerta: true }, cuartel: { x: -380, z: 640, puerta: true }, reserva: { x: 0, z: 360, puerta: true },
  teatro: { x: -700, z: 1700, puerta: true }, cocina: { x: 600, z: 330, puerta: true }, estudio: { x: 520, z: 450, puerta: true }, piso: { x: -200, z: 260, puerta: true },
  hotel: { x: -300, z: 400, puerta: true }, ulloa: { x: 0, z: -500 } };
/* las salas que no salen en el mapa cuentan como su sitio (para el «ESTÁS AQUÍ») */
const MAPA_PADRE = { bastidores: 'teatro', azotea: 'hotel', vestibulo: 'ulloa', biblioteca: 'ulloa', comedor: 'ulloa', musica: 'ulloa', galeria: 'ulloa', alcoba: 'ulloa', sotano: 'ulloa' };
const mapaDe = z => MAPA_PADRE[z] || z;
/* las zonas en el mapa (en fracciones del pergamino) y sus caminos */
const MAPA_N = { ribera: [.13, .58], plaza: [.33, .55], calle: [.52, .55], molienda: [.52, .29], parque: [.71, .55], cuartel: [.71, .82], reserva: [.83, .3], playa: [.91, .6],
  teatro: [.27, .3], cocina: [.42, .8], estudio: [.53, .84], piso: [.62, .8], hotel: [.63, .27], ulloa: [.19, .24] };
const MAPA_CAMINOS = [['ribera', 'plaza'], ['plaza', 'calle'], ['calle', 'parque'], ['parque', 'playa'], ['calle', 'molienda'], ['parque', 'reserva'], ['plaza', 'teatro'], ['calle', 'cocina'], ['calle', 'estudio'], ['calle', 'piso'], ['calle', 'hotel'], ['ribera', 'ulloa']];
const MAPA = { sel: 'parque', pag: 0 };
/* el nombre corto de cada zona en el pergamino y si va encima (-1) o debajo (1) del círculo */
const MAPA_ROT = { ribera: ['RIBERA', 1], plaza: ['PLAZA', -1], calle: ['CALLE', 1], molienda: ['MOLIENDA', -1], parque: ['PARQUE', -1], cuartel: ['CUARTEL', 1], reserva: ['INVERNADERO', -1], playa: ['PLAYA', 1],
  teatro: ['TEATRO', -1], cocina: ['BRASA Y BRUMA', 1], estudio: ['TEO', 1], piso: ['CUARTO B', 1], hotel: ['MEDIALUNA', -1], ulloa: ['MANSIÓN ULLOA', 1] };
const mapaNodos = () => Object.entries(MAPA_N).filter(([z]) => !(typeof MAPA_OCULTO !== 'undefined' && MAPA_OCULTO[z] && MAPA_OCULTO[z]()));
const mapaVisitada = z => !!(PRG.f.visitadas && PRG.f.visitadas[z]);
function mapaAbre() {
  if (!PRG.f.mapa) { fxNota('AÚN NO TIENES EL MAPA DE LAS TUBERÍAS', 1.6); sfxNo(); return; }
  if (G.enc || enDialogo() || G.cine || G.fade) { sfxNo(); return; }
  MAPA.sel = mapaDe(G.zona); MAPA.pag = 0; G.phase = 'mapa'; sfxPuerta();
}
function mapaTick(hit) {
  if (hit.mapa || hit.pause || hit.archivo) { G.phase = 'play'; return; }
  if (hit.jump) { MAPA.pag = 1 - MAPA.pag; sfxTic(1); return; }
  if (MAPA.pag) return;
  for (const [k, dx, dy] of [['L', -1, 0], ['R', 1, 0], ['U', 0, -1], ['D', 0, 1]]) if (hit[k]) {
    const [x0, y0] = MAPA_N[MAPA.sel]; let best = null, bs = 1e9;
    for (const [z, [x, y]] of mapaNodos()) { if (z === MAPA.sel) continue; const ex = x - x0, ey = (y - y0) * .8, d = Math.hypot(ex, ey), dot = (ex * dx + ey * dy) / (d || 1); if (dot < .35) continue; const sc = d / dot; if (sc < bs) { bs = sc; best = z; } }
    if (best) { MAPA.sel = best; sfxTic(2); } }
  if (hit.act || hit.atk) { const z = MAPA.sel; if (z === mapaDe(G.zona) || !mapaVisitada(z)) { sfxNo(); return; } viajeA(z); }
}
/* el viaje: se mete por la alcantarilla y sale por la otra (el fundido de siempre, con su chapoteo) */
function viajeA(z) {
  const T = TAPAS[z]; G.phase = 'play'; sfxGlub(); fxOno('¡GLUB!', G.R.x, 60, G.R.z, '#bfe8ff'); fxSalpica(G.R.x, 4, G.R.z, 1);
  cambiaZona(z, T.x, T.z); G.fade.viaje = true;
}
/* las zonas con algo que hacer (la «!» del mapa) */
function mapaObjetivos() {
  const F = PRG.f, c = PRG.casos, S = new Set(), hoy = casoHoy();
  if (c['001'] !== 'cerrado') S.add(F.rosa1 ? 'cuartel' : 'parque');
  else if (!hoy && casoSiguiente()) S.add('parque');   // a dormir al estanque: el siguiente día
  if (hoy === '002') S.add('plaza');
  if (hoy === '003') { if (F.patitos.length < 3) PATITOS.forEach(([z], i) => { if (!F.patitos.includes(i)) S.add(z); }); else S.add('parque'); }
  if (hoy === '004') S.add('molienda');
  if (hoy === '005') S.add('reserva');
  if (hoy === '006') S.add(F.hidrante ? 'cuartel' : 'calle');
  if (hoy === '007') S.add('teatro');
  if (hoy === '008') S.add(F.crecida ? 'cuartel' : 'ribera');
  if (F.final) for (const X of SECRETOS) if (!F.secretos[X.id] && (X.zona !== 'azotea' || EPIS_HECHO('medialuna'))) S.add(mapaDe(X.zona));
  if (hoy === 'E1' && !F.gCalle) S.add('calle');
  mapaObjetivosML(S);
  return S;
}
/* la tapa de alcantarilla con la gota de A.G.U.A. (se pinta en el suelo de cada zona exterior) */
function tapaDraw(x, z) {
  const pts = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; pts.push(PJ(x + Math.cos(a) * 34, 0, z + Math.sin(a) * 12)); }
  ctx.fillStyle = 'rgb(58,60,64)'; ctx.fill(pPolys([pts])); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.stroke(pPolys([pts]));
  ctx.strokeStyle = 'rgba(150,152,160,.6)'; ctx.lineWidth = Math.max(1, PS(z)); for (const r of [.55, .8]) { const q = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU; q.push(PJ(x + Math.cos(a) * 34 * r, -.5, z + Math.sin(a) * 12 * r)); } ctx.stroke(pLine(q)); }
  const c = PJ(x, -.5, z), s = PS(z); ctx.fillStyle = 'rgb(120,190,236)'; ctx.beginPath(); ctx.moveTo(c[0], c[1] - 7 * s); ctx.quadraticCurveTo(c[0] + 6 * s, c[1] + 1 * s, c[0], c[1] + 3 * s); ctx.quadraticCurveTo(c[0] - 6 * s, c[1] + 1 * s, c[0], c[1] - 7 * s); ctx.fill();
}
/* ---------- el dibujo del mapa ---------- */
function hudMapa() {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(8,8,14,.78)'; ctx.fillRect(0, 0, W, H);
  const mx = W * .05, my = H * .08, mw = W * .9, mh = H * .76, p = hpx(1), P = (x, y) => [mx + x * mw, my + y * mh], t = G.rt;
  /* el pergamino */
  ctx.fillStyle = 'rgb(226,208,164)'; ctx.fillRect(mx, my, mw, mh); ctx.strokeStyle = 'rgb(120,92,56)'; ctx.lineWidth = 2 * p; ctx.strokeRect(mx + p, my + p, mw - 2 * p, mh - 2 * p);
  ctx.fillStyle = 'rgba(120,90,50,.18)'; for (let i = 0; i < 60; i++) ctx.fillRect(mx + hsh(i, 21) * mw, my + hsh(i, 22) * mh, 2 * p, p);
  /* el río al oeste y el mar al este */
  ctx.fillStyle = 'rgb(126,176,206)'; ctx.beginPath(); ctx.moveTo(mx + mw * .03, my); for (let k = 0; k <= 20; k++) { const y = k / 20; ctx.lineTo(mx + mw * (.035 + .015 * Math.sin(y * 9 + t * .5)), my + y * mh); } for (let k = 20; k >= 0; k--) { const y = k / 20; ctx.lineTo(mx + mw * (.075 + .015 * Math.sin(y * 9 + t * .5)), my + y * mh); } ctx.fill();
  ctx.fillStyle = 'rgb(116,170,206)'; ctx.beginPath(); ctx.moveTo(mx + mw, my); for (let k = 0; k <= 20; k++) { const y = k / 20; ctx.lineTo(mx + mw * (.965 + .01 * Math.sin(y * 14 + t)), my + y * mh); } ctx.lineTo(mx + mw, my + mh); ctx.fill();
  txt('RÍO', mx + mw * .055, my + mh * .1, p, '#2a4a66', { align: 'c', sombra: false }); txt('MAR', mx + mw * .985, my + mh * .1, p, '#2a4a66', { align: 'c', sombra: false });
  /* las tuberías de A.G.U.A. (en azul, discontinuas: todas pasan por el cuartel) y los caminos (en marrón) */
  ctx.setLineDash([4 * p, 3 * p]); ctx.strokeStyle = 'rgba(60,120,170,.55)'; ctx.lineWidth = 2 * p;
  for (const [z] of mapaNodos()) if (z !== 'cuartel') { const a = P(...MAPA_N.cuartel), b = P(...MAPA_N[z]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0], b[1] + (b[1] < a[1] ? mh * .04 : 0)); ctx.lineTo(b[0], b[1] + (b[1] < a[1] ? mh * .04 : 0)); ctx.stroke(); }
  ctx.setLineDash([]); ctx.strokeStyle = 'rgb(156,118,74)'; ctx.lineWidth = 4 * p; ctx.lineCap = 'round';
  const vis_ = new Set(mapaNodos().map(([z]) => z)); for (const [a, b] of MAPA_CAMINOS.filter(([a, b]) => vis_.has(a) && vis_.has(b))) { const A = P(...MAPA_N[a]), B = P(...MAPA_N[b]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
  /* el estanque del parque */
  { const c = P(.71, .7); ctx.fillStyle = 'rgb(126,176,206)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], mw * .05, mh * .045, 0, 0, TAU); ctx.fill(); }
  /* las zonas */
  const obj = mapaObjetivos(), r = 8 * p, COL = { ribera: '#7fae6a', plaza: '#d49a5a', calle: '#a08a7a', molienda: '#8a5a3a', parque: '#5f9e5a', cuartel: '#4a8a9a', reserva: '#6ab08a', playa: '#e8c47a', teatro: '#a8303c', cocina: '#8a8f98', estudio: '#b07a50', piso: '#7a5a8e', hotel: '#5a3c7a', ulloa: '#4a4658', isla: '#9a9aa4' };
  for (const [z, [x, y]] of mapaNodos()) { const [cx, cy] = P(x, y), vis = mapaVisitada(z), sel = MAPA.sel === z;
    ctx.fillStyle = '#2a2018'; ctx.beginPath(); ctx.arc(cx, cy, r + p, 0, TAU); ctx.fill(); ctx.fillStyle = vis ? COL[z] : 'rgb(170,160,140)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    if (TAPAS[z].puerta) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(cx - 2 * p, cy - 3 * p, 4 * p, 6 * p); } else { ctx.fillStyle = 'rgb(58,60,64)'; ctx.beginPath(); ctx.arc(cx, cy, 4 * p, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(120,190,236)'; ctx.fillRect(cx - p, cy - p, 2 * p, 2 * p); }
    if (sel && Math.floor(t * 3) % 2 === 0) { ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 2 * p; ctx.beginPath(); ctx.arc(cx, cy, r + 4 * p, 0, TAU); ctx.stroke(); }
    const [rot, lado] = MAPA_ROT[z]; txt(vis ? rot : '???', cx, lado > 0 ? cy + r + 4 * p : cy - r - 11 * p, p, sel ? '#7a1a10' : '#3a2a18', { align: 'c', sombra: false });
    if (obj.has(z)) txt('!', cx + r, cy - r - 8 * p, Math.round(p * 1.6), Math.floor(t * 4) % 2 ? '#d22' : '#f44', { sombra: false });
    if (z === mapaDe(G.zona)) { const face = ramCanvas({ p: 'stand', coat: G.R.coat }), bb = gridBox(face), fc = Math.round(p * 1.2), fy = lado < 0 ? cy + r + 2 * p : cy - r - 15 * fc; ctx.imageSmoothingEnabled = false; ctx.drawImage(face, bb.x0 + 3, 0, 15, 13, cx - 7 * fc, fy + Math.sin(t * 4) * p, 15 * fc, 13 * fc); } }
  txt('TUBERÍAS DE A.G.U.A. · ALMAGRE', mx + 8 * p, my + 6 * p, p, '#3a2a18', { sombra: false });
  /* abajo: la zona elegida y qué se puede hacer */
  const z = MAPA.sel, vis = mapaVisitada(z), q = hpx(1.15), y = my + mh + 8 * p;
  txt(vis ? `${ZONAS[z].nombre} · ${ZONAS[z].sub}` : 'SIN EXPLORAR: LLEGA ANDANDO LA PRIMERA VEZ', W / 2, y, q, '#ffffff', { align: 'c' });
  txt(z === mapaDe(G.zona) ? 'ESTÁS AQUÍ' : vis ? (TOUCH ? 'USAR: VIAJAR POR LA ALCANTARILLA' : 'E: VIAJAR POR LA ALCANTARILLA') : '', W / 2, y + 12 * q, q, '#ffd84a', { align: 'c' });
  txt(TOUCH ? 'CRUCETA: ELEGIR · SALTO: GUARIDAS · MAPA: CERRAR' : 'FLECHAS: ELEGIR · K: GUARIDAS · M: CERRAR', W - 10, H - 12 * p, hpx(.85), 'rgba(255,255,255,.6)', { align: 'r' });
  if (MAPA.pag) hudGuaridas(mx, my, mw, mh, p);
  ctx.restore(); T0();
}
/* la segunda hoja: las guaridas de los villanos (y lo que aún no ha pasado), con candado y el episodio que las abrirá */
function hudGuaridas(mx, my, mw, mh, p) {
  ctx.fillStyle = 'rgb(40,34,30)'; ctx.fillRect(mx, my, mw, mh); ctx.strokeStyle = 'rgb(150,120,80)'; ctx.lineWidth = 2 * p; ctx.strokeRect(mx + p, my + p, mw - 2 * p, mh - 2 * p);
  txt('GUARIDAS Y SITIOS CERRADOS · AÚN NO HAY TUBERÍA', mx + 10 * p, my + 8 * p, hpx(1.1), '#ffd84a');
  const L = GUARIDAS.filter(([, ep]) => !(ep === 'LICENCIA PARA GRAZNAR' && EPIS_HECHO('graznar')) && !(ep === 'FRECUENCIA MEDIALUNA' && EPIS_HECHO('medialuna'))), n = L.length, fila = (mh - 34 * p) / n;
  L.forEach(([sitio, ep], i) => { const y = my + 26 * p + i * fila;
    ctx.fillStyle = 'rgb(200,170,90)'; ctx.fillRect(mx + 12 * p, y + 2 * p, 6 * p, 5 * p); ctx.strokeStyle = 'rgb(200,170,90)'; ctx.lineWidth = p; ctx.beginPath(); ctx.arc(mx + 15 * p, y + 2 * p, 2 * p, PI, 0); ctx.stroke();   // el candado
    txt(sitio, mx + 24 * p, y, hpx(.9), 'rgba(255,255,255,.85)'); txt(`SE ABRE CON «${ep}»`, mx + mw - 10 * p, y, hpx(.8), 'rgba(255,216,74,.7)', { align: 'r' }); });
}
