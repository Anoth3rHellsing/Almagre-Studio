/* =====================================================================
   SKI · CAPÍTULO 9 «El mundo callado» · 9 LA NANA (SKNAN), 11 SE ANOTA (SKPUM) y 12 LA LOSA (SKFIN) · director de escenas D23 · prefijo nan / NAN_
   9 · LA NANA · la idea: UN DIRECTOR SIN VOZ, CABEZA ABAJO, DELANTE DEL ÚNICO PÚBLICO QUE NO LO OYE. Grímr se lleva la garganta sin que se vea a nadie sufrir (un pico, a
       contraluz, cinco segundos). Después la cámara está tan boca abajo como SKI: se le ve derecho, y es el mundo el que da la vuelta. No le sale la voz dos veces; la tercera
       ya no la busca: levanta a Ganga y marca un compás. La nana crece por capas: una fila de voces rotas, el coro junto, Fa, la ciudad, y una abuela que la dice sin voz
       detrás de su puerta. En lo alto, SKI sigue marcando. Se apagan dos lunas, se abre una garra, y el techo vuelve a respirar.
   11 · SE ANOTA · la idea: DOS AMIGOS EN LA HIERBA QUE NO DICEN LO QUE HA PASADO. Una avellana a medias, un chiste malo, y mucho aire. Lo último es una mano en el pecho.
   Cómo está hecho: NAN_PLANOS_SK / NAN_PUM_SK son la lista de planos ([desde, nombre]); lo que hace cada uno es función de t. La ciudad de noche se pinta una vez en la
   carga (nanPlacaSK) y va detrás, desenfocada; encima, las farolas que vuelven a encenderse (nanLucesSK) y la nana, que se ve pasar (nanOlasSK).
   Lo de otros: K12 dirPicoSK, dirTieneSK, dirLunasSK, dirDuermeSK, dirTechoSK · K11 los primeros planos, topPoneSK · K13 ondaSK, ondaNotaSK, utiAbiertoPintaSK, utiPechoPintaSK ·
   E8 sorCoroSK, sorAvenidaSK, sorVistaSK · E9 praPradoSK, praCenitalSK, praCasitaSK · C9 m9PulsoSK, m9JuntaSK, m9NanaTiemposSK.
   ===================================================================== */
const nanU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), nanS = (t, a, b) => sm(nanU(t, a, b)), nanEn = (t, a, b) => t >= a && t < b;
function nanPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n: L[i][1], a, b, i, u: nanU(t, a, b), e: t - a }; }
/* el tobillo de SKI cuando cuelga, y su cámara: (dx, dy) lo que se aparta del tobillo, ps los px de diseño por cm */
const NAN_PIE_SK = [0, 4200, 0], NAN_D_SK = 1250;
const nanCamSK = (dx, dy, ps, dx2 = dx, dy2 = dy, ps2 = ps, u = 0) => { const q = Math.exp(lerp(Math.log(ps), Math.log(ps2), u)); camSet({ x: NAN_PIE_SK[0] + lerp(dx, dx2, u), y: -(NAN_PIE_SK[1] + lerp(dy, dy2, u)), z: -NAN_D_SK, zoom: q * NAN_D_SK / FOC, tx: 0, ty: 0 }); };
/* pintar algo una vez, en limpio, y guardarlo (del tamaño de la pantalla) */
function nanHornoSK(fn) { const cp = (c, g = c.getContext('2d')) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0); return c; }, limpia = () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); ctx.restore(); };
  const antes = cp(mk(W, H)); limpia(); T0(); fn(); const c = cp(mk(W, H)); limpia(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(antes, 0, 0); ctx.restore(); T0(); return c; }
const NAN_K_SK = {};
const nanGuardaSK = (k, fn) => { const q = k + '|' + W + 'x' + H; if (!NAN_K_SK[q]) { for (const z in NAN_K_SK) if (z.startsWith(k + '|')) delete NAN_K_SK[z]; NAN_K_SK[q] = fn(); } return NAN_K_SK[q]; };

/* =====================================================================
   LA CIUDAD DE NOCHE, DESDE ARRIBA. Una sola pintura (sorVistaSK, encuadre 'garra') y encima lo que cambia
   ===================================================================== */
function nanPlacaSK(cual = 'nitida') { if (cual === 'blanda') return nanGuardaSK('blanda', () => { const n = nanPlacaSK(), q = mk(W / 4, H / 4), g = q.getContext('2d'); g.filter = `blur(${Math.max(1, H / 480)}px)`; g.drawImage(n, 0, 0, q.width, q.height); g.filter = 'none'; return q; });
  return nanGuardaSK('nitida', () => nanHornoSK(() => { camSet(sorCamSK(SOR_ENC_SK.vista.garra)); sorVistaSK(put, 0, { noche: 1, apagadas: 1, gente: 0, directora: false, vig: .3, items: () => { } }); })); }
/* dónde cae el coro en esa pintura y cada farola (y unas cuantas ventanas): [x, y, tamaño, lo lejos que está del coro 0…1], en px de diseño */
function nanFarosSK() { if (NAN_K_SK.faros) return NAN_K_SK.faros; camSet(sorCamSK(SOR_ENC_SK.vista.garra)); const L = [], c = PJ(0, -30, 8300), mete = (x, y, z, r) => { if (z - CAM.z < 500) return; const p = PJ(x, -y, z); if (Math.abs(p[0]) > SW / 2 + 60 || Math.abs(p[1]) > 560) return; L.push([p[0], p[1], r * PS(z), clamp(Math.hypot(x, z - 8300) / 8600)]); };
  for (const q of sorFarolasSK()) mete(q.x, 150, q.z, 26); for (let i = 0; i < 260; i++) mete((hsh(i, 71) - .5) * 9000, 120 + hsh(i, 72) * 700, 900 + hsh(i, 73) * 8600, 9 + 8 * hsh(i, 74)); L.coro = c; return (NAN_K_SK.faros = L); }
/* la pintura en pantalla, girada (rot), acercada (k) y movida; detrás de todo lo demás. o.blanda, o.luces 0…1 (hasta dónde ha llegado el calor), o.olas (t) */
function nanCiudadSK(t, o = {}) { const c = nanPlacaSK(o.blanda === false ? 'nitida' : 'blanda'), rot = o.rot || 0, cu = Math.abs(Math.cos(rot)) + W / H * Math.abs(Math.sin(rot)), k = (o.k ?? 1.06) * cu, a = o.a ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; ctx.translate(W / 2 + (o.dx || 0) * U, H / 2 + (o.dy || 0) * U); if (rot) ctx.rotate(rot); ctx.scale(k, k); ctx.drawImage(c, -W / 2, -H / 2, W, H); ctx.scale(U, U);
  const F = nanFarosSK(), [cx, cy] = F.coro, lu = o.luces || 0; if (lu > .05) { const r = 1250 * lu, c2 = nanGuardaSK('calor', () => { const q = mk(128, 128), g2 = q.getContext('2d'), g = g2.createRadialGradient(64, 64, 1, 64, 64, 64); g.addColorStop(0, 'rgba(255,164,80,.22)'); g.addColorStop(.35, 'rgba(236,126,60,.12)'); g.addColorStop(1, 'rgba(200,100,70,0)'); g2.fillStyle = g; g2.fillRect(0, 0, 128, 128); return q; }); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(c2, cx - r, cy - r * .62, r * 2, r * 1.24); ctx.globalCompositeOperation = 'source-over'; }
  if (o.olas) nanOlasSK(t, cx, cy, o);
  if (lu > 0) { const hal = nanGuardaSK('halo', () => decPixSK(24, 24, (x, y) => { const d = Math.hypot(x - 11.5, y - 11.5) / 12; return d >= 1 ? null : [255, 176, 84, 255 * Math.pow(1 - d, 2)]; })); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
    F.forEach(([x, y, r, d], i) => { const e = clamp((lu * 1.15 - d) * 9); if (e <= 0) return; const v = e * (.82 + .18 * Math.sin(t * 2.1 + i * 2.4)), q = Math.max(4, r * 1.5) * (o.blanda === false ? 1 : 1.35); ctx.globalAlpha = a * v * .75; ctx.drawImage(hal, x - q * 3, y - q * 2.2, q * 6, q * 4.4); ctx.globalAlpha = a * v; ctx.fillStyle = 'rgb(255,206,128)'; ctx.fillRect(x - q * .3, y - q * .3, q * .6, q * .6); }); }
  ctx.restore(); T0(); }
/* la nana, vista desde arriba: cada compás sale un anillo del coro y se tumba sobre la ciudad. Rota (a trozos) mientras no van juntos; luego, entera y dorada */
function nanOlasSK(t, cx, cy, o = {}) { const T = m9NanaTiemposSK(), j = m9JuntaSK(t), vid = 5.2; if (t < T.t0) return; ctx.save(); ctx.lineCap = 'butt'; const A = o.fuerzaOlas ?? 1;
  for (let k = Math.max(0, Math.floor((t - vid - T.t0) / T.c)); T.t0 + k * T.c <= t; k++) { const t0 = T.t0 + k * T.c; if (t0 > SKNAN.luna1 + 1) break; const e = (t - t0) / vid, jj = m9JuntaSK(t0 + .2), r = 24 + 900 * Math.pow(e, .8) * lerp(.35, 1, jj), al = A * clamp(e * 9) * Math.pow(1 - e, 1.3) * lerp(.4, .85, jj); if (e >= 1 || al < .01) continue;
    for (const [w, col, q] of [[13, '255,196,104', .16], [5, '255,220,150', .45], [2, '255,246,214', 1]]) { ctx.strokeStyle = `rgba(${col},${al * q})`; ctx.lineWidth = w * (.6 + .8 * e); if (jj < .9) ctx.setLineDash([r * lerp(.16, .9, jj), r * lerp(.24, .1, jj), r * .07 + 4, r * .12]); else ctx.setLineDash([]); ctx.lineDashOffset = hsh(k, 5) * r * 3; ctx.beginPath(); ctx.ellipse(cx, cy + r * .1, r, r * .42, 0, 0, TAU); ctx.stroke(); } }
  ctx.setLineDash([]); ctx.restore(); }

/* =====================================================================
   SKI COLGADO
   ===================================================================== */
const NAN_LUZ_SK = { luz: [{ col: [120, 150, 230], a: .16 }], borde: [{ col: [196, 216, 255], a: .85, lado: 'izq' }, { col: [150, 176, 240], a: .5, lado: 'der' }] };
/* qué hace en cada segundo (lo mismo se le mire desde donde se le mire) */
function nanPoseSK(t) { const N = SKNAN, P = typeof m9PulsoSK === 'function' ? m9PulsoSK(t) : null;
  if (t < N.muda1 + .2) return { anim: 'colgado' };
  if (t < N.muda2) return { anim: 'mudaColgado', i: Math.min(10, Math.floor((t - N.muda1 - .2) / .235)) };
  if (t < N.muda2 + 1.15) return { anim: 'mudaColgado', i: 11 + Math.min(6, Math.floor((t - N.muda2) / .165)) };
  if (t < N.ladea + .5) return { anim: 'tocaGarganta', u: nanU(t, N.muda2 + 1.15, N.muda2 + 2.5) };
  if (t < N.busca) return { anim: 'colgado', expr: nanEn(t, N.ladea + 1.6, N.ladea + 2.9) ? 'alarma' : undefined };
  if (t < N.libro) return { anim: 'buscaColgado', u: nanU(t, N.busca, N.libro) * .999 };
  if (t < N.compas + 1.05) return { anim: 'entiende', u: nanU(t, N.libro + 3.5, N.compas - .1) };
  if (P) return { anim: 'dirige3', pulso: P };
  return { anim: 'colgado' }; }
function nanSkiSK(put_, t, G, o = {}) { const p = nanPoseSK(t), q = { ...skiEstadoSK(t), ...NAN_LUZ_SK, ...p, garra: G, ...o }; if (q.expr === undefined) delete q.expr; return ski9SK(put_, t, 0, 0, q); }
const nanFinSK = (o = {}) => { flush(); decCierreSK({}, { vig: .34, ...o })(); };

/* EL MUNDO DA LA VUELTA. SKI y la garra, pintados una vez cada uno de los ocho cuadros en que se mece, para poder girarlos con la cámara */
const NAN_FIG_PS_SK = 3.6;
function nanFigurasSK() { return nanGuardaSK('fig', () => { const L = []; for (let i = 0; i < 8; i++) { const c = nanHornoSK(() => { nanCamSK(0, -60, NAN_FIG_PS_SK); lightsBegin(); const G = dirGarraSK(put, 0, ...NAN_PIE_SK, { res: 4.2, balanceo: 0 }); nanSkiSK(put, SKNAN.cuelga + 1, G, { anim: 'colgado', i, expr: undefined }); flush(); }), w = Math.round(W * .62), q = mk(w, H); q.getContext('2d').drawImage(c, -Math.round((W - w) / 2), 0); L.push(q); } return L; }); }
function nanVueltaSK(t) { const C = SKNAN.cuelga, gi = nanS(t, C + 1.35, C + 2.5), rot = PI * (1 - gi), ab = nanU(t, C + 1.5, C + 4.1), z = ab * ab * (3 - 2 * ab), ps = Math.exp(lerp(Math.log(7.2 - .5 * nanU(t, C, C + 1.35)), Math.log(1.18), z)), dy = lerp(-146, -34, nanS(t, C + 1.4, C + 3.2)), blando = clamp((ps - 1.5) / 2);
  nanCiudadSK(t, { rot, k: lerp(1.05, 1.35, clamp((ps - 1.2) / 6)), blanda: false, dy: lerp(0, 0, z) }); if (blando > .02) nanCiudadSK(t, { rot, k: lerp(1.05, 1.35, clamp((ps - 1.2) / 6)), a: blando });
  if (rot > .001 || ps > NAN_FIG_PS_SK) { const L = nanFigurasSK(), f = L[Math.floor(t / .22) % 8], s = ps / NAN_FIG_PS_SK; nanLunaSK(W / 2, H / 2, H * .66, .62); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = s < 1; ctx.translate(W / 2, H / 2); ctx.rotate(rot + Math.sin(t * 1.25) * .02); ctx.scale(s, s); ctx.drawImage(f, -f.width / 2, -H / 2 + (dy + 60) * NAN_FIG_PS_SK * U); ctx.restore(); T0(); lightsBegin(); nanFinSK(); }
  else { nanLunaSK(W / 2, H / 2 + 60 * ps * U, H * .66 * lerp(.6, 1, clamp(ps / 3.6)), .62); nanCamSK(0, dy, ps); lightsBegin(); const G = dirGarraSK(put, t, ...NAN_PIE_SK, { res: 4.2 }); nanSkiSK(put, t, G); nanFinSK(); } }
/* un claro de luna desenfocado detrás de él (es la luna de un ojo, sin decirlo) */
function nanLunaSK(x, y, r, a) { if (a < .01) return; const c = nanGuardaSK('luna', () => decPixSK(128, 128, (i, j) => { const d = Math.hypot(i - 63.5, j - 63.5) / 64; return d >= 1 ? null : [168, 194, 255, 255 * Math.pow(1 - d, 1.4)]; })); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; ctx.drawImage(c, x - r, y - r, r * 2, r * 2); ctx.restore(); T0(); }

/* una sombra suave detrás de él, para que ni la capa ni la batuta se confundan con las plumas */
function nanSombraSK(x, y, rx, ry, a) { const c = nanGuardaSK('sombra', () => decPixSK(64, 64, (i, j) => { const d = Math.hypot(i - 31.5, j - 31.5) / 32; return d >= 1 ? null : [8, 11, 34, 255 * Math.pow(1 - d * d, 1.5)]; })); ctx.save(); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; ctx.drawImage(c, x - rx, y - ry, rx * 2, ry * 2); ctx.restore(); }

/* CON ELLA. o: lo que se le pasa a dirTieneSK (ojos, ladea, sacude, aprieta) y la cámara [dx, dy, ps, dx2, dy2, ps2] */
function nanConEllaSK(t, P, cam, o = {}, s = {}) { nanCiudadSK(t, { k: 1.25, dy: -40, luces: s.luces, olas: s.olas, a: 1 }); if (s.oscuro) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(4,6,20,${s.oscuro})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } if (o.cabeza === false) nanLunaSK(W * .5, H * .52, H * .72, .6);
  nanCamSK(...cam, cam.length > 3 ? sm(P.u) * .7 + P.u * .3 : undefined); lightsBegin(); const G = dirTieneSK(put, t, ...NAN_PIE_SK, { res: 4.2, resGarra: 4.2, ladea: .42, ...o }); if (o.cara === NAN_CARA_SK) put(.6, () => { const p = PJ(-14, -(G.pie[1] - 46), 0), q = PS(0); nanSombraSK(p[0], p[1], 78 * q, 62 * q, .6); }); const R = nanSkiSK(put, t, G, s.ski); if (s.mas) s.mas(G, R); nanFinSK(); return R; }
/* ELLA: los ojos despiertos y lo que la nana le va haciendo (dirEstadoSK), más lo de esta escena */
function nanOjosSK(t, o = {}) { const E = dirEstadoSK(t); return { abre: E.abre, pup: E.pup, pen: E.pen, mira: [.35, 0], ...o }; }

/* =====================================================================
   ABAJO: EL CORO DE NOCHE. Los doce en la grada, el director delante, el atril con el libro abierto
   ===================================================================== */
/* cada uno en su sitio, desfasado mientras junta es bajo (la misma cuenta que topCoroSK, que no sabe subirse a la grada) */
function nanCoroSK(put_, t, D, o = {}) { const j = clamp(o.junta ?? 1), an = o.anim || 'manos', A = TOP_ANIM_SK[an] || TOP_ANIM_SK.manos, no = o.noche ?? .67, orden = [3, 1, 20, 4, 0, 2, 5, 6, 7, 8, 9, 10], R = [];
  D.coro.forEach(([x, z, y], k) => { const c = orden[k], fa = c === 20, q = { y, suelo: y, noche: no, dir: x > 0 ? -1 : 1, sem: c }, a = fa ? o.fa || { anim: 'fi' } : { anim: an };
    if (!fa || a.anim === an) { const f = (topHashSK(c, 41) - .35) * (1 - j) * A.n * .9; if (!A.una) q.fase = f + (/manos|reposo|mira/.test(an) ? topHashSK(c, 5) * A.n : 0); else if (o.u !== undefined) q.u = o.u; else q.t0 = (o.t0 ?? 0) + topHashSK(c, 43) * .22 * (1 - j); if (an === 'canta') { q.mal = j < .35 + .4 * topHashSK(c, 47) ? 1 : 0; q.vel = 1 + (topHashSK(c, 45) - .5) * .3 * (1 - j); } }
    const r = topPoneSK(put_, t, fa ? 'fa' : 'c' + c, x, z, { ...q, ...a }); R[k] = r; if (fa) R.fa = r; });
  R.bocas = R.map(r => r.boca || r.cabeza); return R; }
function nanDirectorSK(put_, t, D, o = {}) { const N = SKNAN, [x, z, y] = D.sitios.director, a = N.director; let p = { anim: 'dirigeNana', noche: .67 };
  if (t < a + .1) p = { anim: 'reposo', noche: .67 }; else if (t < a + 1.5) p = { anim: 'miraBatuta', u: nanU(t, a + .1, a + 2.3), noche: .67 }; else if (t < a + 2.75) { const g = [a + 1.6, a + 1.98, a + 2.36], e = Math.max(0, ...g.map(q => 1 - Math.abs(t - q) / .12)); p = { anim: 'dirigeNana', u: undefined, i: e > .4 ? 0 : 2, noche: .67 }; } else if (t < N.canta1) p = { anim: 'levantaBrazos', t0: a + 2.85, noche: .67 };
  return topPoneSK(put_, t, 'director', x, z, { y, suelo: y, dir: 1, ...p, ...o }); }
/* el sitio donde lo ven cantar. cam: un encuadre (o dos y u) · o: noche, junta, anim… · mas(put_, D, R) */
function nanSalaSK(t, cam, o = {}, mas) { camSet(cam.cams ? sorCamSK(cam.cams[0], cam.cams[1], cam.u) : sorCamSK(cam)); let R = null;
  sorCoroSK(put, t, { noche: o.sala ?? .9, apagadas: o.apagadas ?? 1, gente: 0, atril: { libro: 'abierto' }, directora: o.directora ?? { vacia: true }, foco: o.foco ?? 1, ...o.deco, items: (put_, tt, D) => { if (o.coro !== false) R = nanCoroSK(put_, t, D, o); if (o.director !== false) nanDirectorSK(put_, t, D, o.dire); if (mas) mas(put_, D, R); const c = o.calor ?? 0; if (c > .01) for (const [x, y, z, r, a] of [[0, 90, 1080, 260, .3], [0, 60, 1040, 110, .24]]) { const p = PJ(x, -y, z); LGF(p[0], p[1], r * PS(z), '255,176,92', a * c); } } }); return R; }

/* =====================================================================
   9 · LA NANA
   ===================================================================== */
let NAN_PL_SK = null;
function nanPlanosSK() { if (NAN_PL_SK) return NAN_PL_SK; const N = SKNAN; return NAN_PL_SK = [
  [N.A, 'pico'], [N.cuelga, 'vuelta'], [N.muda1, 'muda1'], [N.muda2, 'muda2'], [N.ladea, 'ladea'], [N.ladea + 3.1, 'aprieta'], [N.fi2 - .4, 'baja'], [N.fi2 + 1.4, 'fi'],
  [N.busca, 'busca'], [N.libro, 'reves'], [N.libro + 2.3, 'libro'], [N.libro + 3.6, 'entiende'], [N.compas, 'compas'], [N.director, 'mira'], [N.director + 1.15, 'golpes'], [N.aire, 'aire'],
  [N.canta1, 'sala1'], [N.canta1 + 3.1, 'trio'], [N.canta1 + 5.5, 'molesta'], [N.canta2, 'marca'], [N.canta2 + 3.4, 'juntos'], [N.canta3, 'fa'], [N.canta3 + 3.6, 'nota'],
  [N.calles, 'calle'], [N.calles + 4.4, 'sopa'], [N.calles + 7.6, 'ronca'], [N.lirona, 'casita'], [N.lirona + 1.75, 'labios'], [N.sigue, 'sigue'], [N.luna1, 'lunas'], [N.luna2 + 3.1, 'suelta'], [N.suelta + 1.15, 'puf'], [N.puf + 1.2, 'techo'], [N.ronca, 'duerme']]; }
const nanPSK = t => nanPlanoSK(t, nanPlanosSK(), SKNAN.END);
/* la cara, un poco más abajo que de costumbre: la luna de un ojo queda justo detrás de SKI y la batuta se recorta */
const NAN_CARA_SK = [-310, -296, 1500];
const NAN_ESC_SK = {
  pico: t => dirPicoSK(t),
  vuelta: t => nanVueltaSK(t),
  muda1: (t, P) => nanConEllaSK(t, P, [20, -112, 4.3, 14, -116, 4.6], nanOjosSK(t, { cara: [-250, -190, 1500], ladea: 0 })),
  muda2: (t, P) => nanConEllaSK(t, P, [6, -124, 6.4, 4, -122, 6.9], nanOjosSK(t, { cara: [-250, -190, 1500], ladea: 0 })),
  ladea: (t, P) => { const N = SKNAN, k = nanS(t, N.ladea + .45, N.ladea + 1.15), s = nanS(t, N.ladea + 1.6, N.ladea + 1.8) * (1 - nanS(t, N.ladea + 2.6, N.ladea + 2.9)); nanConEllaSK(t, P, [-190, -20, .95, -190, -20, 1.0], nanOjosSK(t, { ladea: k > .5 ? .42 : 0, sacude: s, abre: 1, mira: [.4, -.05] })); },
  aprieta: (t, P) => { const N = SKNAN, ap = nanS(t, N.ladea + 3.7, N.ladea + 4.0), m = nanS(t, N.fi2 - 1, N.fi2 - .6); nanConEllaSK(t, P, [-60, -60, 2.3, -56, -62, 2.4], nanOjosSK(t, { aprieta: ap, abre: 1, pup: lerp(.35, .1, m), mira: [lerp(.4, -.3, m), lerp(0, .9, m)] }), { ski: { expr: ap > .5 && m < .5 ? 'dolor' : undefined } }); },
  baja: (t, P) => { const N = SKNAN, k = nanS(t, N.fi2 - .1, N.fi2 + .35); dirLunasSK(t, { abre: 1, pup: lerp(.3, .02, k), cenyo: .7 * k, mira: [-.25 * k, .95 * k], penumbra: .1 }); },
  fi: (t, P) => { const N = SKNAN, f = [N.fi2 + 1.7, N.fi2 + 2.4, N.fi2 + 3.2].reduce((s, q) => Math.max(s, t > q ? Math.exp(-(t - q) * 5) : 0), 0); topFaTapaPpSK(t, { lunas: 1, fi: f, noche: 1 }); },
  busca: (t, P) => nanConEllaSK(t, P, [30, -92, 3.1, 24, -96, 3.3], nanOjosSK(t, { cabeza: false })),
  entiende: (t, P) => nanConEllaSK(t, P, [-20, -118, 4.6, -18, -120, 5], nanOjosSK(t, { cara: [-250, -190, 1500], ladea: 0, mira: [-.2, .9], pup: .2 })),
  compas: (t, P) => nanConEllaSK(t, P, [-70, -84, 2.7], nanOjosSK(t, { cara: NAN_CARA_SK, ladea: .42, mira: [lerp(-.2, .4, nanS(t, SKNAN.compas + 1, SKNAN.compas + 1.6)), lerp(.9, .05, nanS(t, SKNAN.compas + 1, SKNAN.compas + 1.6))] })),
  reves: (t, P) => nanRevesSK(t, P),
  libro: (t, P) => { utiFondoSK({ noche: 1 }); utiAbiertoPintaSK(t, { pagina: 1, brillo: nanS(t, P.a + .3, P.a + 1), esc: 5, x: .5 - .01 * P.u, y: .52 - .012 * P.u }); fadeTo('#081030', .16); },
  mira: (t, P) => nanMiraSK(t, P),
  golpes: (t, P) => nanSalaSK(t, { cams: [[70, 840, 5.2, -52, 120, 420, -90], [70, 840, 5.6, -54, 130, 420, -90]], u: P.u }, { anim: 'mira', junta: 1, fa: { anim: 'fi' } }),
  aire: (t, P) => topCoroAirePpSK(t, { u: nanU(t, P.a + .7, P.b - .35), noche: 1 }),
  sala1: (t, P) => nanCantaSalaSK(t, P, [-50, 1080, 4.7, -118, -24, 420, -160], { noche: .33, sala: .9, director: false, calor: .9, rotas: true }),
  trio: (t, P) => topCoroAirePpSK(t, { u: 1, canta: true, junta: m9JuntaSK(t) * .5, noche: 1 }),
  molesta: (t, P) => { const k = nanS(t, P.a + .4, P.a + .8); nanConEllaSK(t, P, [-90, -72, 2.2], nanOjosSK(t, { cara: NAN_CARA_SK, abre: lerp(1, .72, k), cenyo: k, pup: lerp(.3, .06, k), mira: [lerp(.4, -.15, nanS(t, P.a + .3, P.a + .6)), lerp(0, .8, nanS(t, P.a + .3, P.a + .6))] }), { olas: 1 }); },
  marca: (t, P) => nanConEllaSK(t, P, [16, -100, 4, 12, -102, 4.3], nanOjosSK(t, { cabeza: false }), { olas: 1, luces: .12 }),
  juntos: (t, P) => nanCantaSalaSK(t, P, [14, 1080, 2.75, -112, 20, 460, -170], { noche: .33, sala: .84 }),
  fa: (t, P) => { const N = SKNAN, F = m9NanaTiemposSK().fa, d = nanU(t, F - .95, F - .05); topFaTapaPpSK(t, { lunas: 1 - d, fi: 0, destapa: d, canta: t >= F, noche: 1 }); nanNotaPpSK(t, F); },
  nota: (t, P) => nanCantaSalaSK(t, P, { x: 0, y: -260, z: 60, zoom: .98, ty: 120 }, { fa: { anim: 'cantaFa' }, nota: 1, sala: .76, noche: .33 }),
  calle: (t, P) => nanCalleSK(t, P), sopa: (t, P) => nanCalleSK(t, P), ronca: (t, P) => nanCalleSK(t, P),
  casita: (t, P) => nanCasitaSK(t, P),
  labios: (t, P) => topLironaLabiosPpSK(t, { u: .08 + .92 * P.u, fondo: 'casita' }),
  sigue: (t, P) => nanSigueSK(t, P),
  lunas: t => dirDuermeSK(t), techo: t => dirDuermeSK(t),
  suelta: (t, P) => nanSueltaSK(t, P), puf: (t, P) => nanPufSK(t, P), duerme: (t, P) => nanDuermeSK(t, P) };
function sceneNanaSK(t) { T_TP = t; SHX = 0; SHY = 0; t = clamp(t, SKNAN.A, SKNAN.END); const P = nanPSK(t); (NAN_ESC_SK[P.n] || NAN_ESC_SK.pico)(t, P); }

/* LO QUE VE ÉL: la sala, del revés, y se endereza */
const NAN_REVES_SK = { cams: [[0, 1000, 1.75, -190, 40, 200, -330]] };
function nanRevesPintaSK(t) { nanSalaSK(t, NAN_REVES_SK, { anim: 'manos', fa: { anim: 'fi' }, dire: { anim: 'reposo' } }); }
function nanRevesHornoSK() { return nanGuardaSK('reves', () => [0, .3, .6, .9].map(q => nanHornoSK(() => nanRevesPintaSK(SKNAN.libro + q)))); }
function nanRevesSK(t, P) { const g = nanS(t, P.a + 1, P.a + 1.75), rot = PI * (1 - g) + Math.sin(t * 1.25) * .03 * (1 - g); if (rot < .002) return nanRevesPintaSK(t); const L = nanRevesHornoSK(), f = L[Math.floor((t - P.a) / .3) % 4], k = 1.04 * (1 - g) + g; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const q = k * (Math.abs(Math.cos(rot)) + W / H * Math.abs(Math.sin(rot))); ctx.imageSmoothingEnabled = true; ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.scale(q, q); ctx.drawImage(f, -W / 2, -H / 2); ctx.restore(); T0(); }
function nanMiraSK(t, P) { nanSalaSK(t, { x: 0, y: -110, z: 330, zoom: .74, ty: 410 }, { anim: 'mira', fa: { anim: 'fi' }, directora: { vacia: true, luz: 'luna' } }, put_ => { const y = 1010 + 12 * Math.sin(t * .8); dirVuelaSK(put_, t, 0, y, 1500, { vista: 'abajo', planea: true, k: .19, res: 24, mira: [0, .6] }); ski9SK(put_, t, 0, 1440, { ...skiEstadoSK(t), ...NAN_LUZ_SK, y: y - 480, k: .95, anim: 'dirige3', pulso: m9PulsoSK(t) || undefined, sombra: false }); }); }
/* LA SALA, CANTANDO: las ondas salen de las bocas; rotas al principio, una sola al final */
/* la primera vez que cantan: de cada boca sale un anillo que ya sale roto. Cuatro trozos, cada uno torcido hacia su lado, y algunos se caen */
function nanRotasSK(put_, t, bocas, t0) { const vida = 1.25; bocas.forEach((b, i) => { if (i === 2 || !b) return; const per = 1.05 + .5 * hsh(i, 61), t1 = t0 - .12 + hsh(i, 62) * .55; for (let k = Math.max(0, Math.floor((t - vida - t1) / per)); t1 + k * per <= t; k++) { const e = t - t1 - k * per, u = e / vida; if (u >= 1) continue;
    put_(b[2] + .6, () => { const px = H / 720, r = 7 + 58 * (1 - Math.pow(1 - u, 1.8)), al = Math.min(1, e / .07) * Math.pow(1 - u, .8), L = []; for (let q = 0; q < 4; q++) { const h = z => hsh(i * 7 + q, k * 5 + z), a0 = (q + (h(1) - .5) * .5) * TAU / 4, an = .62 + .5 * h(2), tu = (h(3) - .5) * 1.5 * (.35 + u), rr = r * (1 + (h(4) - .5) * .34), cae = h(5) > .55 ? u * u * 20 : 0, T_ = []; for (let j = 0; j <= 6; j++) { const w = j / 6 - .5, a = a0 + w * an, R = rr * (1 + tu * w); T_.push(toPx(PJ(b[0] + Math.cos(a) * R, -(b[1] + Math.sin(a) * R - cae), b[2]))); } L.push(T_); }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'butt'; for (const [w, c, m] of [[15, '255,140,56', .2], [7, '236,140,52', .85], [3, '255,226,156', 1]]) { ctx.strokeStyle = `rgba(${c},${al * m})`; ctx.lineWidth = w * px * (1 - .3 * u); ctx.beginPath(); for (const T_ of L) T_.forEach((P, j) => j ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1])); ctx.stroke(); } ctx.restore(); T0(); }); } }); }
function nanCantaSalaSK(t, P, cam, o = {}) { const T = m9NanaTiemposSK(), j = m9JuntaSK(t); nanSalaSK(t, cam, { anim: 'canta', junta: j, fa: { anim: 'fi' }, calor: .25 + .75 * j, ...o }, (put_, D, R) => { if (o.rotas) nanRotasSK(put_, t, R.bocas, T.t0); else ondasNanaSK(put_, t, R.bocas.filter((_, i) => i !== 2 && i % 2 === (j < .5 ? 0 : 1)), { junta: Math.max(j, .24), t0: T.t0, t1: SKNAN.luna1, pulso: T.c, fuerza: lerp(900, 640, j) }); if (o.nota && R.fa) { const b = R.fa.boca || R.fa.cabeza; ondaNotaSK(put_, t, P.a - .1, b[0], b[1], b[2] - 4, { alto: 760, dur: 4.4 }); } }); }
function nanNotaPpSK(t, F) { if (t < F) return; camSet({ x: 0, y: 0, z: 0, zoom: 1, tx: 0, ty: 0 }); lightsBegin(); ondaSK(put, t, F, 0, -96, FOC, { fuerza: 900, color: 'oro', crestas: 2, vida: 2.6, a: .75 }); ondaNotaSK(put, t, F + .1, 0, -96, FOC - 1, { alto: 900, dur: 3.2, k: 2.2 }); flush(); lightsComp(0); }
/* LA CIUDAD: la onda llega por la derecha (del coro), los carteles se caen de las manos, se quita el plato, se despierta el que roncaba. Detrás de la onda, las farolas */
const NAN_GENTE_SK = [[880, 470, 5, -1], [800, 452, 0, 1], [724, 480, 2, 1], [952, 446, 7, -1], [640, 462, 9, 1], [1010, 486, 11, -1], [576, 484, 3, 1]];
function nanCalleSK(t, P) { const N = SKNAN, c = N.calles, T = nanTiemposSK().SKNAN, pl = P.n, luz = nanS(t, c + .4, c + 6), olas = [c + .15, c + 2.45, c + 4.75, c + 7.05, c + 9.35];
  const cam = { calle: [796, 450, 4.5, -66, -10, 20, -110], sopa: [1500, 560, 5.2, -62, 60, 20, -100], ronca: [1420, 606, 8.6, -58, 40, 60, -86] }[pl]; camSet(sorCamSK(cam));
  sorAvenidaSK(put, t, { noche: lerp(1, .84, luz), apagadas: i => 1 - clamp((luz * 1.4 - hsh(i % 1000, 6) * .3) * 2.5), gente: 0, items: (put_, tt, D) => { const no = .67, op = (x, z) => ({ noche: no, y: D.altoSK(x, z) });
    if (pl === 'calle') NAN_GENTE_SK.forEach(([x, z, q, dir], i) => { const s = T.sueltan[i]; topPoneSK(put_, t, q, x, z, { ...op(x, z), dir, sem: i, txt: 'SHHH', ...(t < s ? { anim: 'muestra' } : t < s + 1.12 ? { anim: 'sueltaCartel', t0: s } : { anim: 'escucha' }) }); });
    if (pl === 'sopa') { const a = P.a + .25, b = T.sopa - .35; topSopaSK(put_, t, 1520, 540, { ...op(1520, 540), dir: 1, ...(t < a ? { anim: 'escucha' } : t < b ? { anim: 'tocaPlato', t0: a } : { anim: 'quitaPlato', t0: b }) }); [[1434, 556, 4, 1], [1604, 552, 8, -1]].forEach(([x, z, q, dir], i) => topPoneSK(put_, t, q, x, z, { ...op(x, z), dir, anim: 'escucha', sem: i })); }
    if (pl === 'ronca') { const [x, y, z] = D.sitios.ronca, a = P.a + 1.1; topRoncaSK(put_, t, x, z, { noche: no, y: Math.abs(y), dir: 1, ...(t < a ? { anim: 'ronca' } : t < a + 1.4 ? { anim: 'despierta', t0: a } : { anim: 'lloraSentado' }) }); }
    for (const q of olas) ondaSK(put_, t, q, cam[0] + 640 / cam[2] * 1.9, 110, 640, { fuerza: 1000, color: 'nana', crestas: 2, vida: 3, rota: 0, a: .9, luz: false }); } }); }
/* DOÑA LIRONA: está cenando sola; la nana entra por la ventana redonda, que es desde donde se ve la puerta */
function nanCasitaSK(t, P) { camSet(praCamSK([86, 690, 7.4, -58, 20, 0, -66])); praCasitaSK(put, t, { sobreMesa: 'platos', items: (put_, tt, D) => { topLironaSK(put_, t, 114, 652, D.opcSK(114, 652, { dir: -1, anim: t < P.a + .55 ? 'reposo' : 'oye', t0: P.a + .55 })); for (const q of [P.a + .1, P.a + 1.25]) ondaSK(put_, t, q, 50, 80, 794, { fuerza: 210, color: 'nana', crestas: 1, vida: 2.2, a: .6, luz: false }); } }); }
/* EL PLANO LARGO: SKI, pequeño, marcando; la ciudad entera debajo, encendida */
function nanSigueSK(t, P) { nanCiudadSK(t, { blanda: false, k: 1.12, dy: 60, luces: 1, olas: 1 }); nanLunaSK(W / 2, H * .5, H * .56, .7); nanCamSK(0, -92, 2.2, 0, -98, 1.9, P.u); lightsBegin(); const G = dirGarraSK(put, t, ...NAN_PIE_SK, { res: 4.2 }); nanSkiSK(put, t, G); nanFinSK(); }
function nanSueltaSK(t, P) { const N = SKNAN, a = nanS(t, N.suelta - .15, N.suelta + .5), e = t - (N.suelta + .28); nanCiudadSK(t, { k: 1.2, luces: 1 }); nanCamSK(0, 20, 2); lightsBegin(); const G = dirGarraSK(put, t, ...NAN_PIE_SK, { res: 4.2, afloja: a }); if (e < 0) nanSkiSK(put, t, G, { anim: 'colgado' }); else { const c = sk9CaeDesdeSK(G.pie, {}); const y = c[1] - 40 * e - 700 * e * e; ski9SK(put, t, c[0], c[2], { ...skiEstadoSK(t), ...NAN_LUZ_SK, anim: 'cae', y, u: clamp(e / .9) }); } nanFinSK(); }
/* cae a plomo desde fuera del cuadro y lo cruza entero; en el golpe saltan almohadones y uno se lo piensa. [color, x al salir, x al caer, z, altura del salto, cuándo cae, alto en que queda, giro] */
const NAN_SALTAN_SK = [[0, -604, -716, 930, 120, .62, 3, -7], [3, -590, -676, 918, 170, .74, 3, -5], [4, -528, -432, 926, 105, .58, 3, 6], [2, -540, -470, 912, 150, .7, 3, 4.6], [1, -566, -600, 905, 78, .5, 3, 3], [5, -552, -398, 900, 262, 1.0, 3, 9.6]];
function nanSaltanSK(put_, t, no) { const F = SKNAN.puf; NAN_SALTAN_SK.forEach(([c, x0, x1, z, h, d, y1, g], i) => { const u = nanU(t, F, F + d), e = t - F - d, y0 = 34; if (t < F) return; const y = lerp(y0, y1, u) + h * 4 * u * (1 - u);
    utiAlmohadonSK(put_, t, lerp(x0, x1, u), y, z, { color: c, rot: u < 1 ? g * (1 - u) * .5 : .04 * (i % 3 - 1), aplasta: e > 0 ? .8 * Math.exp(-e * 9) : 0, noche: no, sombra: u >= 1 }); if (i === 5 && e > 0) ondaSK(put_, t, F + d, x1, 6, z - 4, { fuerza: 60, color: 'tela', a: .6, luz: false }); }); }
function nanPufSK(t, P) { const F = SKNAN.puf, a = F - .95, pu = nanU(t, F, F + 1.6); nanSalaSK(t, [-500, 1000, 2.75, -118, 60, 200, -150], { anim: 'canta', junta: 1, fa: { anim: 'cantaFa' }, sala: .7, noche: .33, deco: { puf: t < F ? 0 : pu } }, (put_, D) => { const [x, z, y] = D.sitios.encima, L = D.opcSK(x, z, { y, sombra: false });
    if (nanEn(t, a, F)) { const u = nanU(t, a, F); ski9SK(put_, t, x + 26 * (1 - u), z, { ...skiEstadoSK(t), ...L, anim: 'cae', y: y + 10 + 300 * (1 - Math.pow(u, 1.35)), u: .15 + .85 * u }); } else if (t >= F) { ski9SK(put_, t, x, z, { ...skiEstadoSK(t), ...L, anim: 'almohadon', i: Math.floor((t - F) / .22) % 2 }); ondaSK(put_, t, F, x, y, z - 6, { fuerza: 150, color: 'tela', a: .7 }); } nanSaltanSK(put_, t, .33); }); }
/* EL TECHO VUELVE A RESPIRAR, y todos debajo */
function nanDuermeSK(t, P) { nanSalaSK(t, { x: -256, y: -110, z: 330, zoom: .8, ty: 292 }, { anim: t < SKNAN.END - 1.6 ? 'canta' : 'mira', junta: 1, fa: { anim: t < SKNAN.END - 1.6 ? 'cantaFa' : 'mira' }, noche: 0, sala: 0, apagadas: 0, foco: 0, directora: { resp: ronquidoSK(t) }, dire: { noche: 0 }, deco: { gente: 0 } }, (put_, D) => { const [x, z, y] = D.sitios.encima; ski9SK(put_, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z, { y, sombra: false }), anim: 'almohadon', i: t < P.a + 1.6 ? 0 + Math.floor(t / .3) % 2 : 2 + Math.floor(t / 1.4) % 4 }); nanSaltanSK(put_, t, 0); }); }

/* LOS INSTANTES FINOS, para la música y los efectos */
let NAN_T_SK = null;
function nanTiemposSK() { if (NAN_T_SK) return NAN_T_SK; const N = SKNAN, P = SKPUM, c = N.calles; return NAN_T_SK = {
  SKNAN: { eter: [N.contraluz + .8, N.contraluz + 4.6], muda1: N.muda1 + .67, muda2: N.muda2 + .17, sacude: [N.ladea + 1.7, N.ladea + 2.1, N.ladea + 2.5], aprieta: N.ladea + 3.75, fi: [N.fi2 + 1.7, N.fi2 + 2.4, N.fi2 + 3.2], aire: N.aire + .75,
    sueltan: [c + .75, c + 1.35, c + 1.75, c + 2.2, c + 2.6, c + 3.05, c + 3.3], sopa: c + 6.35, afloja: N.suelta, cae: N.suelta + .28, puf: N.puf, ronca: N.ronca },
  SKPUM: { zapatillas: P.zapatillas + 1, tose: P.tose + .2, entra: P.entra + .5, cruje: P.avellana + 1.6, mitad: P.avellana + 2.8, tumba: [P.tumba + .3, P.tumba + 1.9], ojo: P.ojo, mano: P.mano + .6 } }; }

/* =====================================================================
   11 · SE ANOTA
   ===================================================================== */
let NAN_PUM_SK = null;
function nanPumSK() { if (NAN_PUM_SK) return NAN_PUM_SK; const P = SKPUM, E = PRA_ENC_SK.prado; return NAN_PUM_SK = [
  [P.A, 'final', E.final], [P.zapatillas - .1, 'umbral', [328, 796, 6, -50, 110], [330, 796, 6.4, -50, 110]], [P.avellana, 'casca', [22, 790, 5.4, -92, 40], [20, 790, 5.7, -92, 40]],
  [P.yano - .3, 'tres', [96, 790, 3.7, -40, 300], [98, 790, 3.8, -40, 300]], [P.que - .14, 'mascara', [66, 790, 11.5, -124, 40], [66, 790, 12, -124, 40]], [P.cofre - .16, 'ski', [66, 790, 6.2, -118, 100], [66, 790, 6.7, -119, 100]],
  [P.silencio, 'ancho', [140, 700, 1.45, 0, 330, 0, -150], [140, 700, 1.5, 0, 330, 0, -150]], [P.clientes - .1, 'mascara', [66, 790, 11.5, -124, 40], [66, 790, 11.9, -124, 40]], [P.dentro - .2, 'ski', [66, 790, 6.2, -118, 100], [66, 790, 6.4, -118, 100]],
  [P.anotarlos - .16, 'mascara', [66, 790, 13, -125, 40], [66, 790, 13.6, -125, 40]], [P.chiste - .2, 'tres', [96, 790, 4.3, -56, 285], [98, 790, 4.4, -56, 285]], [P.gracia - .16, 'pliego', [204, 760, 7.4, -46, 0], [200, 760, 7.7, -46, 0]],
  [P.tumba + .1, 'tumba', 'medio'], [P.tararea, 'oye', [4, -34, 5.2], [2, -46, 7]], [P.ojo, 'ojo', [2, -56, 10.5], [2, -56, 10.8]], [P.acaba, 'alto', [150, -60, 1.15], [150, -60, 1.2]], [P.pum1 - .1, 'pum', [26, -34, 5.4], [24, -32, 5.9]], [P.mano, 'pecho']]; }
/* de los tarareos de Grímr sale un hilo de luz en los ojos de la máscara (nota a nota; él no la ve) */
function nanTararaSK(t) { const P = SKPUM, T = m9NanaTiemposSK(); if (t < P.tararea || t > P.ojo) return 0; const e = (t - P.tararea) / T.negra; return clamp((t - P.tararea) / .6) * clamp((P.ojo - t) / .5) * (.25 + .75 * Math.exp(-(e % 1) * 2.6)); }
function nanSkiPraSK(put_, t, x, z, q, g = aviGrimrSK(t)) { const d = q.expr === undefined && aviLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; if (q.expr === undefined) delete q.expr; const R = ski9SK(put_, t, x, z, q);
  if (g > .01 && R && R.cara) put_(z - 1, () => { const s = PS(z), p = PJ(R.cara[0], -R.cara[1], z), v = g * (.75 + .25 * Math.sin(t * 17)); LGF(p[0], p[1], Math.max(14, Math.min(300, 36 * s)), '255,170,70', .42 * v); LGF(p[0], p[1], Math.max(6, Math.min(110, 12 * s)), '255,236,170', .4 * v); }); return R; }
function sceneCuentaSK(t) { T_TP = t; SHX = 0; SHY = 0; t = clamp(t, SKPUM.A, SKPUM.END); const P = nanPlanoSK(t, nanPumSK(), SKPUM.END), L = nanPumSK()[P.i], C = SKPUM; P.A = L[2]; P.B = L[3];
  if (P.n === 'pecho') { utiPechoPintaSK(t); POS.oreja = [W * .68, H * .3]; POS.orejaLado = 1; }
  else if (/tumba|oye|ojo|alto|pum/.test(P.n)) nanTumbadoSK(t, P); else nanMonteSK(t, P);
  const y = /umbral/.test(P.n) ? H : /mascara|ski|pliego/.test(P.n) ? 0 : H; for (const w of ['ski', 'grimr', 'pliego', 'lirona', 'brusca']) POS[w] = y;
  fadeTo('#000', 1 - nanU(t, C.A, C.A + .5)); }
/* EN EL MONTÍCULO */
function nanMonteSK(t, P) { const C = SKPUM, T = nanTiemposSK().SKPUM, u = sm(P.u) * .7 + P.u * .3; camSet(praCamSK(P.A, P.B || P.A, u));
  praPradoSK(put, t, { abre: 1, items: (put_, tt, D) => { const S = PRA_SITIOS_SK, a = S.asiento, casca = t >= C.avellana, vivo = { ...skiEstadoSK(t), espada: 'ninguna' };
    const im = Math.floor(t / .5) % 8; let k = P.n === 'mascara' ? { anim: 'monticulo', i: im === 5 ? 4 : im } : { anim: 'monticulo' }; if (casca) { const ac = T.cruje - sk9AcentoSK('casca'), da = T.mitad - .75; if (nanEn(t, ac, da)) k = { anim: 'casca', t0: ac }; else if (nanEn(t, da, da + 1.35)) k = { anim: 'daMitad', t0: da, dur: 1.35 }; else if (t < ac) k = { anim: 'casca', i: 0 }; else if (nanEn(t, da, C.yano - .1) || nanEn(t, C.silencio - .1, C.clientes)) k = { anim: 'masca' }; }
    nanSkiPraSK(put_, t, a.x, a.z, { ...vivo, ...D.opcSK(a.x, a.z), y: a.y, dir: casca ? -1 : 1, ...k });
    const co = t > T.mitad - .35; brusca9SK(put_, t, S.bruscaAsiento.x - (casca ? 10 : 0), S.bruscaAsiento.z, D.opcSK(S.bruscaAsiento.x, S.bruscaAsiento.z, { dir: 1, anim: co && t < C.tumba ? 'masticaMira' : 'quieta' }));
    const hp = aviHablaSK('pliego', t); pliego9SK(put_, t, S.pliegoAsiento.x, S.pliegoAsiento.z, D.opcSK(S.pliegoAsiento.x, S.pliegoAsiento.z, { dir: casca ? -1 : 1, anim: hp ? 'habla' : 'reposo' }));
    /* el umbral: el topillo, las zapatillas, y ella */ const z0 = C.zapatillas, da = z0 + 1.75, en = T.entra, w = clamp((t - en) / 2.1), lx = lerp(S.lirona.x + 8, S.puerta.x + 2, Math.min(1, w * 1.5)), lz = lerp(S.lirona.z, S.puerta.z + 6, clamp(w * 1.6 - .6)), la = 1 - clamp((w - .72) / .28), op = (x, z, e) => D.opcSK(x, z, e);
    if (la > 0) topLironaSK(put_, t, lx, lz, op(lx, lz, { dir: -1, k: 1, a: la, sombra: la > .6, ...(t < z0 - .1 ? { anim: 'oye' } : t < T.tose ? { anim: 'puerta' } : t < T.tose + 1.8 ? { anim: 'tose', t0: T.tose } : t < en ? { anim: 'puerta' } : { anim: 'entra', paso: w * 60 }) }));
    const R = topPoneSK(put_, t, 3, S.topillo.x, S.topillo.z, op(S.topillo.x, S.topillo.z, { dir: 1, ...(t < z0 + .35 || t > da + .7 ? { anim: t > T.tose + .1 && t < T.tose + 1.6 ? 'mira' : 'escucha' } : { anim: 'muestra', sin: true }) })), m = R.cartel || [S.topillo.x + 16, 26, S.topillo.z];
    const v = sm(clamp((t - da) / .6)), q = t < z0 + .35 ? null : t < en ? [lerp(m[0] + 5, lx - 20, v), lerp(m[1] + 2, 0, v * v), lerp(m[2] - 2, lz - 6, v)] : null; if (q) for (const i of [0, 1]) utiZapatillaSK(put_, t, q[0] + i * 13 - 6, q[1], q[2] - i, { largo: 17, color: 1, sombra: false, luz: [{ col: [255, 190, 110], a: .12 }] });
  } }); }
/* TUMBADO, visto desde arriba */
function nanTumbadoSK(t, P) { const C = SKPUM, A = typeof P.A === 'string' ? PRA_ENC_SK.cenital[P.A] : P.A, u = P.n === 'oye' ? sm(P.u) : P.u, g = nanTararaSK(t), e = t - P.a, cae = P.n === 'tumba' ? 26 * Math.exp(-e * 9) : 0; camSet(praCamCenSK(P.B ? A : [A[0], A[1] - cae, A[2] * (1 + .02 * Math.exp(-e * 7))], P.B, u));
  const cierra = C.tumba + 2.4, ojo = nanS(t, C.ojo + .35, C.ojo + .7) * (1 - nanS(t, C.acaba + .4, C.acaba + .7));
  praCenitalSK(put, t, { nidos: [[0, 0], [-132, 14, .8], [108, 14, .5]], abre: 1, items: (put_, tt, D) => { const S = D.sitios;
    nanSkiPraSK(put_, t, 0, 620, { ...skiEstadoSK(t), ...D.opcSK(0, 620), y: -2, vista: 'frente', anim: 'tumbadoHierba', centro: true, espada: 'ninguna', ojo, ...(t < cierra ? { expr: t > cierra - .5 && t < cierra - .25 ? 'parpadeo' : 'neutro' } : {}) }, Math.max(g, aviGrimrSK(t), nanBajoSK(t)));
    brusca9SK(put_, t, S.brusca.x, 620, D.opcSK(S.brusca.x, 620, { y: S.brusca.alto, anim: 'tumbadaHierba' })); pliego9SK(put_, t, S.pliego.x, 620, D.opcSK(S.pliego.x, 620, { y: S.pliego.alto, anim: 'reposo', dir: -1 })); } });
  if (P.n === 'pum') { const p = toPx(PJ(24, -50, 620)); POS.oreja = [p[0], p[1]]; POS.orejaLado = 1; } }
const nanBajoSK = t => { let h = 0; for (const d of DLG) if (d.who === 'grimrbajo') { const z = d.end ?? d.t + 1; h = Math.max(h, .5 * nanU(t, d.t - .05, d.t + .1) * (1 - nanU(t, z, z + .3))); } return h; };

/* =====================================================================
   12 · LA LOSA (SKFIN) · la tarjeta de los capítulos anteriores. No hay música: la luz de la talla late con el corazón (latidoSK)
   ===================================================================== */
const NAN_REPARTO_SK = ['Doña Lirona', 'Fa', 'La Jefa', 'El coro de Sordina', 'El director', 'La Directora'];
function nanRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function nanMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function nanLosaSK() { if (NAN_K_SK.losa) return NAN_K_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3); const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20); g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (NAN_K_SK.losa = c); }
function nanTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1, peso = 700) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `${peso} ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip(); ctx.globalAlpha = a * lerp(.55, 1, pul); ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .5 * pul; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = `rgba(255,240,200,${.6 * pul})`; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; t = clamp(t, SKFIN.A, SKFIN.END); const S = SKFIN, L = nanLosaSK(), la = clamp(latidoSK(t)), pul = .42 + .58 * la; fill('#000');
  const cred = nanU(t, S.creditos - .2, S.creditos + .25); /* la losa se apaga antes de que asome el reparto: los dos títulos caen en el mismo sitio */
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, nanS(t, S.A, S.creditos)); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const n = 22, u = nanU(t, S.piedra, S.eter24 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i) * lerp(.55, 1, la), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .7, R = nanRunaSK(910 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    nanTalladoSK('ÉTER: 24 %', W / 2, H * .31, H * .13, nanS(t, S.eter24, S.eter24 + 1.4), 1 - cred, pul); nanTalladoSK('Se anota.', W / 2, H * .5, H * .08, nanS(t, S.seanota, S.seanota + .9), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .1 / U, H * .9 / U, '255,160,60', (.08 + .22 * la) * nanS(t, S.eter24, S.eter24 + 1.4) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const c0 = S.creditos, a1 = nanS(t, c0 + .25, c0 + .75), a2 = nanS(t, c0 + .4, c0 + .9), a3 = nanS(t, c0 + 1.5, c0 + 2);
    nanMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .3 + .7 * la, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('9  ·  El mundo callado', W / 2, H * .445);
    ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = nanS(t, c0 + .7, c0 + 1.1) * .9; ctx.fillText('con', W / 2, H * .55);
    ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; NAN_REPARTO_SK.forEach((s, i) => { ctx.globalAlpha = nanS(t, c0 + .8 + i * .1, c0 + 1.3 + i * .1); ctx.fillText(s, W * (.5 + (i % 3 - 1) * .27), H * (.62 + Math.floor(i / 3) * .065)); });
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83); ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .2;
  fadeTo('#000', 1 - nanU(t, S.A, S.piedra + .2)); fadeTo('#000', nanU(t, S.END - .5, S.END)); }

/* ---------- la carga: lo que saldría a tirones si se pintara al vuelo. Las pinturas fijas y, después, un cuadro de cada postura (los sprites quedan guardados) ---------- */
function nanCalientaSK(fn, ts) { ctx.save(); try { for (const t of ts) fn(t); } catch (e) { if (typeof console !== 'undefined') console.warn('nana · carga: ' + e.message); } ctx.restore(); T0(); }
const nanTramoSK = (a, b, s) => { const L = []; for (let t = a; t < b; t += s) L.push(t); return L; };
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(
  ['Subiendo cuarenta metros…', () => { nanPlacaSK(); nanPlacaSK('blanda'); nanFarosSK(); dirPrecargaSK('garra', { pata: 'arriba', res: 4.2, afloja: true }); dirPrecargaSK('cabeza', { ladea: 0, res: 4.2 }); dirPrecargaSK('vuela', { vista: 'abajo', planea: true, res: 24 }); }],
  ['Poniendo el mundo del revés…', () => { nanFigurasSK(); nanRevesHornoSK(); nanLosaSK(); }],
  ['Buscando la voz…', () => { const N = SKNAN; nanCalientaSK(sceneNanaSK, [N.cuelga + 3.9, ...nanTramoSK(N.muda1 + .25, N.muda2 + 2.6, .235), N.ladea + 2, N.ladea + 3.95, ...nanTramoSK(N.busca + .1, N.libro, .25), ...nanTramoSK(N.libro + 3.7, N.compas, .1)]); }],
  ['Aprendiendo a dirigir…', () => { const T = m9NanaTiemposSK(); nanCalientaSK(sceneNanaSK, nanTramoSK(SKNAN.canta2 + .1, SKNAN.canta2 + .1 + T.c, T.c / 24)); }],
  ['Calentando la voz…', () => { const N = SKNAN, H1 = (q, an, n, o = {}) => { const A = TOP_ANIM_SK[an]; if (A) for (let i = 0; i < A.n; i++) topLzCuadroSK(q, an, i, o, n); }; for (let i = 0; i < 11; i++) { H1('c' + i, 'canta', 1); H1('c' + i, 'manos', 2); H1('c' + i, 'mira', 2); } for (const n of [0, 1]) H1('fa', 'cantaFa', n);
    nanCalientaSK(sceneNanaSK, [N.director + .3, N.director + 2, N.director + 3.6, N.aire + .5, N.aire + 1.4, N.aire + 2.4, N.canta1 + 1, N.canta1 + 3.5, N.canta1 + 6.5, N.canta2 + 4, N.canta3 + .5, N.canta3 + 1, N.canta3 + 2, N.canta3 + 4.5, N.lirona + .3, N.lirona + 1, N.lirona + 2.5, N.lirona + 5.5, N.puf - .1, N.puf + .1, N.puf + .4, N.ronca + 1, N.ronca + 3.5]); }],
  ['Bajando los carteles…', () => { const c = SKNAN.calles; nanCalientaSK(sceneNanaSK, nanTramoSK(c + .1, SKNAN.lirona, .33)); }],
  ['Tumbándonos en la hierba…', () => { const P = SKPUM; nanCalientaSK(sceneCuentaSK, [P.A + 1, P.zapatillas + 1, P.zapatillas + 2.2, ...nanTramoSK(P.tose, P.entra + 2, .3), ...nanTramoSK(P.avellana + .1, P.yano, .25), P.yano + .4, P.que + .3, P.silencio + 1, P.gracia + 1, P.tumba + .5, P.tumba + 2.2, P.tumba + 3.5, P.tararea + 2, P.ojo + .9, P.acaba + 1, P.pum1 + .3, P.mano + .4, P.mano + 2]); }]);
