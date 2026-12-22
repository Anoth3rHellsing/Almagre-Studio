/* =====================================================================
   MUNDO · SPRITES. Un solo trato para los dos elencos: el de Almagre (Ramiro, Teo…, 18×13 píxeles, posturas sueltas) y el de SKI
   (32×48 y más, animaciones por cuadros). Lo usan igual Almagre 2D (planos) y Almagre 2.5D (recortes de papel en un mundo 3D).
   Medidas en cm, y hacia ARRIBA, suelo 0. giro: 0 de frente · 90 hacia la izquierda · −90 hacia la derecha · 180 de espaldas.
   ===================================================================== */
/* animaciones de un personaje de SKI: {L cuadros, T segundos por cuadro, A píxeles que avanza cada cuadro, una} o null si es del elenco de Almagre */
function animDe(id) {
  if (id === 'ski' && typeof SKI !== 'undefined') return { L: SKI.ANIM.tres4, T: SKI.ANIM_T.tres4, A: SKI.AVANCE.tres4, una: SKI.UNA || [] };
  if (typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK[id]) return { L: REP_ANIM_SK[id], T: REP_ANIM_T_SK[id] || {}, A: REP_AVANCE_SK[id] || {}, una: REP_UNA_SK[id] || [] }; return null;
}
const fichaDe = id => { const E = ELENCO[id]; if (!E) throw new Error(`no hay personaje «${id}» en el elenco (hay ${Object.keys(ELENCO).length}): ${Object.keys(ELENCO).slice(0, 14).join(', ')}…  →  python api.py --elenco`); return E; };
/* la postura de un instante. Los pies van con la distancia recorrida (o.rec), así que no patinan. o.f manda: {anim: 'tajo'} (SKI), {happy: true} (Almagre) · o.desde: cuándo empieza una animación de una vez */
function postura(id, o, t) {
  const E = fichaDe(id), A = animDe(id), f = { ...(o.f || {}) }, rec = o.rec || 0; if (o.anda && Math.abs(((o.giro ?? 0) + 540) % 360 - 180) > 140 && id === 'ski' && !f.anim) return { vista: 'espalda', anim: 'alejarse', i: Math.floor(rec / 8) % SKI.ANIM.espalda.alejarse.length };
  if (!A) { if (o.anda && f.legL === undefined && f.legR === undefined) Object.assign(f, [{ legL: 2 }, {}, { legR: 2 }, {}][Math.floor(rec / (o.paso ?? 11)) % 4]); if (f.blink === undefined && !f.happy && !f.sleep && (t * .37 + hsh(id.length, id.charCodeAt(0))) % 1 < .045) f.blink = true; return f; }
  if (f.i === undefined) { const an = f.anim || (o.anda ? (o.corre && A.L.correr ? 'correr' : 'andar') : 'reposo'), L = A.L[an]; if (!L) { if (f.anim) throw new Error(`${id} no tiene la animación «${an}»: ${Object.keys(A.L).join(', ')}`); return f; } const av = o.anda && A.A[an], i = av ? Math.floor(rec / (av * E.cell)) : Math.floor(Math.max(0, t - (o.desde ?? 0)) / (A.T[an] || .2)); f.anim = an; f.i = A.una.includes(an) ? Math.min(L.length - 1, i) : i % L.length; }
  return f;
}
/* quien habla mueve la boca mientras salen las letras (f: {mouthO: false} para impedirlo) */
function boca(id, nom, t, f) { if (f.mouthO !== undefined || typeof FILM === 'undefined' || !FILM.dialogos) return f; const d = FILM.dialogos.find(q => q.rev && (q.who === id || q.who === nom) && t >= q.t && t < q.t + q.rev[q.rev.length - 1]); return d && Math.floor((t - d.t) * 8) % 2 === 0 ? (animDe(id) ? { ...f, boca: 1 } : { ...f, mouthO: true }) : f; }
/* cuadro medido: {c lienzo, cell cm por píxel, pie [columna, fila], caja [x0, y0, x1, y1] en cm respecto al pie} */
const CUADROS = new WeakMap();
function cuadro(id, f) {
  const E = fichaDe(id), c = elencoCanvas(id, f); let q = CUADROS.get(c); if (q) return q; const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const pie = [(E.foot ?? w / 2 - .5) + .5, id === 'ski' ? SKI.PIES[1] + 1 : E.suelo !== undefined ? E.suelo + 1 : y1 + 1], k = E.cell; q = { c, cell: k, pie, caja: [(x0 - pie[0]) * k, (pie[1] - y1 - 1) * k, (x1 + 1 - pie[0]) * k, (pie[1] - y0) * k] }; CUADROS.set(c, q); return q;
}
const altoDe = id => { const q = cuadro(id, animDe(id) ? { anim: 'reposo', i: 0 } : {}); return q.caja[3]; };
/* recorrido por puntos [[t, x, z, y?]…]. Mira hacia donde va; parado, mira a o.mira [x, z] o a o.giro (0 = de frente). o.corre · o.gira: segundos que tarda en darse la vuelta (.3).
   Se reparte en D.actor: D.actor('ski', { ...ruta(t, [[1, -300, 400], [4, 0, 400]]), f: … }) */
function ruta(t, P, o = {}) {
  let i = 0; while (i < P.length - 2 && t >= P[i + 1][0]) i++; const n = P.length, a = P[i], b = P[Math.min(i + 1, n - 1)], u = n < 2 || b[0] === a[0] ? 0 : clamp((t - a[0]) / (b[0] - a[0])), L = Math.hypot(b[1] - a[1], b[2] - a[2]), x = lerp(a[1], b[1], u), z = lerp(a[2], b[2], u), anda = u > 0 && u < 1 && L > 1;
  const rumbo = k => { const p = P[k], q = P[k + 1]; return !p || !q || Math.hypot(q[1] - p[1], q[2] - p[2]) < 1 ? null : Math.atan2(p[1] - q[1], p[2] - q[2]) * 180 / PI; }, fin = t >= P[n - 1][0]; let ult = null; for (let k = Math.min(i, n - 2); k >= 0 && ult === null; k--) ult = rumbo(k);
  const quieto = o.mira ? Math.atan2(x - o.mira[0], z - o.mira[1]) * 180 / PI : o.giro ?? ult ?? rumbo(0) ?? 0, g = k => rumbo(k) ?? quieto, act = fin || t < P[0][0] ? quieto : g(i), ant = fin ? g(n - 2) : i ? g(i - 1) : t < P[0][0] ? quieto : g(0), te = fin ? t - P[n - 1][0] : t - a[0]; let d = ((act - ant + 540) % 360 + 360) % 360 - 180;
  let rec = 0; for (let k = 0; k < i; k++) rec += Math.hypot(P[k + 1][1] - P[k][1], P[k + 1][2] - P[k][2]); rec += L * u; const v = sm(te / (o.gira ?? .3)), R_ = { en: [x, z], anda, rec, corre: !!o.corre, giro: ant + d * v, vuelta: { de: ant, a: act, u: v } }; if (a[3] || b[3]) R_.en = [x, lerp(a[3] || 0, b[3] || 0, u), z]; return R_;
}
/* hacia qué lado enseña el dibujo: 1 como está pintado (derecha), −1 espejado; entre medias, el recorte dándose la vuelta de canto */
const ladoDe = (g, cam = 0) => Math.sin((g - cam) * PI / 180) > .2 ? -1 : 1;
function vuelta(o, cam = 0) { const v = o.vuelta; if (!v || v.u >= 1) return ladoDe(o.giro || 0, cam); return Math.cos(PI * (1 - (ladoDe(v.de, cam) * (1 - v.u) + ladoDe(v.a, cam) * v.u)) / 2); }
/* silueta de un lienzo en un color (sombras y neblina), en caché */
const SILS = new WeakMap();
function silueta(c, col = '#000') { let m = SILS.get(c); if (!m) SILS.set(c, m = {}); if (m[col]) return m[col]; const o = mk(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, o.width, o.height); return m[col] = o; }
/* el mismo dibujo con cada píxel ×k: al escalarlo suave, los píxeles quedan nítidos y el zoom no da saltos */
const GRANDES = new WeakMap();
function grande(c, k = 4) { let m = GRANDES.get(c); if (!m) GRANDES.set(c, m = {}); if (m[k]) return m[k]; const o = mk(c.width * k, c.height * k), g = o.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, o.width, o.height); return m[k] = o; }
/* comprueba los diálogos antes de repartir los tiempos: quién habla y con qué ánimo */
function revisaDialogos(D) { for (const d of D) { if (d.who) fichaDe(d.who); if (d.mood && !MOODS[d.mood]) throw new Error(`diálogo a los ${d.t} s: no hay ánimo «${d.mood}» (hay: ${Object.keys(MOODS).join(', ')})`); } return D; }
