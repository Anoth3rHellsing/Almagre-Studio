/* =====================================================================
   CATÁLOGO DE BOCADILLOS · una «película» que pasa por todo el reparto (una línea en castellano y otra en inglés, enlazadas)
   y una galería en horizontal y en vertical. Modo prueba: ?t=SEG. Para hojas de contacto: hojas.js (Playwright) llama a
   window.__hoja(); para medir: window.__perfBoc().
   ===================================================================== */
const BCAT = [
  ['ramiro', 'Cuac. Expediente abierto: alguien se ha llevado el agua del estanque.', 'Quack. Case open: someone has taken the water from the pond.', { spy: true }],
  ['ramiroSeco', 'Esponjoso no es una forma de ir de incógnito.', 'Fluffy is not a way to go undercover.'],
  ['ramiroOro', 'No me mires así. La pintura era de secado rápido.', "Don't look at me like that. The paint was quick-dry."],
  ['ramiroKF', 'Primera lección: el agua no se pelea. Se espera.', 'First lesson: you do not fight water. You wait.'],
  ['pinguino', 'Buenas noches. Vengo de la Antártida, por negocios.', 'Good evening. I come from Antarctica, on business.'],
  ['ramiroGala', 'Con pajarita también se puede saltar por la ventana.', 'You can jump out of a window in a bow tie, too.'],
  ['patitoKF', '¡Pío! ¡Pío, pío!', 'Peep! Peep, peep!', null, 'prisa'],
  ['copia', 'Cuec. ¿Por qué? Esa es la pregunta que no consta.', 'Queck. Why? That is the question that is not on file.', { spy: true, shades: true }, 'copia'],
  ['megafonia', 'Parte de incidencias: una. Dirección: dos. Se ruega no llorar en el pasillo.', 'Incident report: one. Management: two. Please do not cry in the hallway.', null, 'megafonia'],
  ['direccion', 'Orden de servicio: copiar Almagre. Efecto: hoy, a las ocho.', 'Service order: copy Almagre. Effective: today, at eight.', null, 'megafonia'],
  ['reserva', 'Por si acaso. Por si acaso.', 'Just in case. Just in case.', { spy: true, shades: true }, 'copia'],
  ['gris', 'No consta. No consta. No consta.', 'Not on file. Not on file. Not on file.', null, 'megafonia'],
  ['severino', 'Doy fe: son las ocho en punto y el sobre sigue cerrado.', "I attest: it is eight o'clock sharp and the envelope is still sealed."],
  ['prospero', 'Por la presente, el lunes es fiesta. Y el martes, si llueve.', 'Hereby, Monday is a holiday. And Tuesday, if it rains.', { sash: true, happy: true }],
  ['beige', 'Todo Almagre cabe en una carpeta. Beige, por supuesto.', 'All of Almagre fits in one folder. Beige, of course.'],
  ['junta', 'La Junta ha votado. La Junta siempre ha votado.', 'The Board has voted. The Board has always voted.'],
  ['trizas', 'Protesto, Señoría. Esa prueba la trituré ayer.', 'Objection, Your Honor. I shredded that evidence yesterday.'],
  ['octavo', 'Me hicieron para una sola vez. Que sea esta.', 'They made me for a single use. Let it be now.', null, 'fuego'],
  ['conde', 'Sesenta años lleno, querido. Ya era hora de soltar el gas.', 'Sixty years full, darling. About time I let off some fizz.', null, 'conde'],
  ['gota', '¡Si me golpeas, me parto en dos! ¡Y entonces somos dos!', 'Hit me and I split in two! And then there are two of us!', null, 'prisa'],
  ['tempano', 'Si nada cambia, nada se estropea. Lo dice el termómetro.', 'If nothing changes, nothing spoils. The thermometer says so.', null, 'tecnico'],
  ['cubito', '¡Clinc! ¡Clinc, clinc!', 'Clink! Clink, clink!', null, 'prisa'],
  ['secamanos', 'Secaré Almagre entero. Treinta segundos por persona.', 'I will dry all of Almagre. Thirty seconds per person.'],
  ['capitan', 'Treinta años sin voz. Esta noche, el puerto me va a oír.', 'Thirty years without a voice. Tonight the harbor will hear me.'],
  ['duplex', 'Por una cara, encantada. Por la otra, ya lo verás.', 'On one side, delighted. On the other, you will see.'],
  ['tequila', 'Aquí el pelo no se cobra. Lo que se cobra es la ronda.', 'Hair is free here. What you pay for is the round.'],
  ['blas', 'Pregunta cuatrocientas cuarenta y cinco: ¿cuál es la de verdad?', 'Question four hundred and forty-five: which one is the real one?', { nombre: true }, 'bajito'],
  ['becario', 'Yo solo grapaba. Me dijeron que grapara.', 'I was only stapling. They told me to staple.'],
  ['becarioA', 'El balneario incluye albornoz, pero no explicaciones.', 'The spa includes a bathrobe, but no explanations.'],
  ['lina', 'Querido A.G.U.A.: os escribo desde Rejilla, con amor.', 'Dear A.G.U.A.: I am writing to you from Rejilla, with love.'],
  ['linaI', 'Agente en prácticas Lina, con paraguas y sin miedo.', 'Trainee agent Lina, with an umbrella and no fear.'],
  ['b48', 'Me llamo Alba. Me lo he puesto yo.', 'My name is Alba. I picked it myself.'],
  ['tetera', 'Un té, dos terrones y cero prisas, cariño.', 'One tea, two sugar cubes and zero rush, dear.'],
  ['aguada', 'Con boina se pinta mejor. Eso lo sabe todo el mundo.', 'Everyone knows you paint better in a beret.'],
  ['teo', '¡Marchando! Mesa cuatro: dos cafés y un plan.', 'Coming up! Table four: two coffees and a plan.', null, 'prisa'],
  ['teoHot', 'No pasa nada. Solo estoy un poco recalentado.', "It's fine. I'm just a little overheated."],
  ['rosa', 'La masa madre no tiene prisa. Tú tampoco.', 'Sourdough is never in a hurry. Neither are you.'],
  ['clemencia', 'Primero se ordena la mesa. Luego, el mundo.', 'First you tidy the table. Then, the world.'],
  ['cicero', 'Cuarenta años de cajista, y nunca una errata en portada.', 'Forty years as a typesetter, and never a typo on page one.'],
  ['titular', '¡Última hora! Mi padre sigue imprimiendo en papel.', 'Breaking news! My father is still printing on paper.', null, 'prisa'],
  ['portada', 'Ya no me llamo Portada. Ahora soy Cover.', "I'm not called Portada anymore. Now I'm Cover."],
  ['rey', 'Yo fundé Sinergia. Y la cuarta silla es mía.', 'I founded Sinergia. And the fourth chair is mine.', null, 'rey'],
  ['botones', 'Planta noventa y nueve. Nadie sube. Nadie baja.', 'Floor ninety-nine. Nobody goes up. Nobody comes down.'],
  ['paz', 'Bienvenidos al Medialuna. La llave, con cariño.', 'Welcome to the Medialuna. Your key, with love.', { happy: true }],
  ['grifo', 'Almagre vivirá bajo el agua. Y estará más limpio.', 'Almagre will live under water. And it will be cleaner.'],
  ['caudal', 'Cuarenta años guardando el dinero. Ahora vive en una nube.', 'Forty years guarding the money. Now it lives in a cloud.'],
  ['fiel', 'Silencio en la sala. Aquí todo se pesa.', 'Silence in the court. Everything here gets weighed.'],
  ['estatua', 'Aquí descansa la pintura de secado rápido.', 'Here rests the quick-dry paint.'],
  ['valeria', 'Un cortado para ti, y otro para el que viene detrás.', 'A cortado for you, and another for whoever comes next.', { happy: true }],
  ['candela', '¡Salto primero y miro después! ¡Siempre funciona!', 'I jump first and look later! It always works!', null, 'prisa'],
  ['lucio', 'La Primera Llama no se comparte, Candela.', 'The First Flame is not shared, Candela.'],
  ['pabilo', '...Mi llama ha cambiado de color.', '...My flame has changed color.'],
  ['ofelia', 'Desde lejos se ve todo. También lo que no quieres ver.', 'From afar you see everything. Even what you would rather not.'],
  ['cirila', 'Silencio en la Academia. Las velas, rectas.', 'Silence in the Academy. Candles, stand up straight.'],
  ['apagador', 'Por orden del Consejo de la Mecha: se apaga.', 'By order of the Council of the Wick: lights out.'],
  ['vela1', '¿Esto entra en el examen?', 'Is this going to be on the exam?'],
  ['rosaura', 'Tararea conmigo, querido: un, dos, tres... un, dos, tres.', 'Hum along with me, dear: one, two, three... one, two, three.'],
  ['evaristo', 'Según el periódico de 1887, aquí no ha pasado nada.', 'According to the 1887 paper, nothing has happened here.'],
  ['pituca', '¡Te encontré! ¡Ahora te toca contar a ti!', "Found you! Now it's your turn to count!", null, 'prisa'],
  ['fermin', 'Esto... ¿alguien más ha oído eso? ¿No? ¿Nadie?', 'Um... did anyone else hear that? No? Nobody?'],
  ['pipa', '¡Papá, papá! ¡Hoy sí que vemos el mar!', 'Dad, Dad! Today we really get to see the sea!', null, 'prisa'],
  ['gaviota', '¡Mío! ¡Mío! ¡Ese bocadillo es mío!', 'Mine! Mine! That sandwich is mine!', null, 'prisa'],
  ['cangrejo', 'De lado se llega igual. Y antes.', 'Going sideways gets you there too. And sooner.'],
  ['estrella', 'Yo de aquí no me muevo. Literalmente.', "I'm not moving from here. Literally."],
  ['tortuga', 'Despertadme en primavera. O en la siguiente.', 'Wake me up in spring. Or the one after.', null, 'sueno'],
  ['perro0', '¡Guau! ¡Guau, guau!', 'Woof! Woof, woof!'],
  ['pazNina', '¡Me ha salido la figurita! ¡Soy la reina!', "I got the figurine! I'm the queen!", null, 'prisa'],
  ['tito', 'Traigo ciruelas, pan y un tarro. Lo que haga falta.', 'I brought plums, bread and a jar. Whatever is needed.', { fill: 'ciruelas', happy: true }],
  ['lola', '¡Buenos días, Almagre! Radio Medialuna, ochenta y ocho con ocho.', 'Good morning, Almagre! Radio Medialuna, eighty-eight point eight.', { happy: true, phones: true }],
  ['teletienda', '¡Llame ya! Treinta años encendida y nadie me ha llamado.', 'Call now! Thirty years switched on and nobody has called.'],
  ['clavija', 'Le pongo con la planta veinte. No cuelgue, cariño.', 'Putting you through to floor twenty. Do not hang up, dear.'],
  ['linea', '¿Hola? ¿Hola? ¿Me oye? Se ha cort...', 'Hello? Hello? Can you hear me? It cut ou...'],
  ['tarifa', 'Hablar conmigo cuesta un euro. Escucharme, dos.', 'Talking to me costs one euro. Listening to me, two.'],
  ['nack', 'Solo las puntas. Te lo prometo. Solo las puntas.', 'Just the tips. I promise. Just the tips.'],
  ['rulo', '¡Rizo va, rizo viene! ¡Jefe, ya está!', 'Curl here, curl there! Boss, all done!', null, 'prisa'],
  ['hortensia', 'Esta hoja tiene cien años. Y sigue verde por dentro.', 'This leaf is a hundred years old. And still green inside.'],
  ['brote', 'Un ritmo lento, una maceta y un poco de sol.', 'A slow beat, a flowerpot and a little sun.'],
  ['mateo', 'Otra vez tarde. El autobús sale cuando yo llego.', 'Late again. The bus leaves the moment I arrive.'],
  ['ines', 'Las flores se abren a las ocho. Yo, a las ocho y cinco.', 'The flowers open at eight. I open at five past.'],
  ['lucia', '¡Que llego tarde a clase! ¡Con mantequilla no!', "I'm late for class! Not with butter!", null, 'prisa'],
  ['anselmo', 'En mis tiempos el alba salía más temprano.', 'In my day, dawn came earlier.'],
  ['carmen', 'Claveles a dos, rosas a tres, y la sonrisa gratis.', 'Carnations for two, roses for three, and the smile is free.'],
  ['ivan', 'Leche fresca. Más fresca que tú a estas horas.', 'Fresh milk. Fresher than you at this hour.'],
  ['nora', 'Hoy toca dictado: Almagre se escribe con ge.', 'Dictation today: Almagre is spelled with a G.'],
  ['bruno', 'Si me caigo del patín, es parte del truco.', 'If I fall off the skateboard, it is part of the trick.'],
  ['narr', 'Aquella noche, en Almagre, nadie durmió del todo.', 'That night, in Almagre, nobody quite slept.'],
].map(([id, es, en, face, mood], i) => ({ id, es, en, face: face || {}, mood: mood || 'normal', i, arriba: i % 2 === 1 }));
const BCAT_D = [];
let BCAT_DUR = 0;
{ let T = .6; for (const e of BCAT) { const mood = MOODS[e.mood] ? e.mood : 'normal'; e.t0 = T;
    const a = { t: T + .5, who: e.id, txt: e.es, mood, face: e.face, hold: 1.3, lang: 'es' }; dlgPrep([a]);
    const b = { t: a.end + .45, who: e.id, txt: e.en, mood, face: e.face, hold: 1.6, lang: 'en' }; dlgPrep([b]);
    BCAT_D.push(a, b); e.a = a; e.b = b; T = b.end + .9; e.t1 = T; }
  BCAT_DUR = T + .5; }
const bcatEn = t => { let e = BCAT[0]; for (const q of BCAT) if (t >= q.t0) e = q; return e; };
/* un color de su paleta para el fondo (el primero que no sea contorno ni blanco) */
function bcatTono(id) { const E = ELENCO[id]; if (!E) return [150, 130, 110]; for (const k of ['C', 'G', 'B', 'R', 'P', 'O', 'Y', 'W', 'S', 'A', 'V', 'M', 'L']) if (E.pal[k] && k !== 'K') return E.pal[k].slice(0, 3); return [150, 130, 110]; }
/* el plano: papel, una aguada del color del personaje, el suelo y el personaje grande (a un lado, para ver que el bocadillo no lo tapa) */
function bcatFondo(e, t) {
  const g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(PAPER, 0, 0, W, H);
  const c = bcatTono(e.id), vt = portrait(); g.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},.22)`; g.fillRect(0, H * .58, W, H * .42);
  const gr = g.createLinearGradient(0, 0, 0, H * .58); gr.addColorStop(0, 'rgba(120,150,190,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H * .58);
  g.fillStyle = 'rgba(60,40,30,.25)'; g.fillRect(0, Math.round(H * .58), W, Math.max(1, Math.round(H / 360)));
  if (ELENCO[e.id]) {
    let cv0; try { cv0 = elencoCanvas(e.id, e.face || {}); } catch (er) { cv0 = null; }
    if (cv0) { const alto = vt ? H * .3 : H * .42, cell = Math.max(1, Math.round(alto / cv0.height)), fx = vt ? W * .5 : W * (e.i % 4 < 2 ? .22 : .78), fy = vt ? H * .86 : e.arriba ? H * .97 : H * .66;
      g.fillStyle = 'rgba(40,24,16,.22)'; g.beginPath(); g.ellipse(fx, fy, cv0.width * cell * .38, cell * 2.2, 0, 0, TAU); g.fill();
      g.imageSmoothingEnabled = false; g.drawImage(cv0, Math.round(fx - (cv0.foot ?? cv0.width / 2) * cell), Math.round(fy - cv0.height * cell), cv0.width * cell, cv0.height * cell); }
  }
  T0();
}
const FILM = {
  DUR: BCAT_DUR, CHAPTERS: BCAT.map(e => [e.t0, BOCADILLO_NOMBRES[e.id] ? BOCADILLO_NOMBRES[e.id].es : e.id]),
  load: [['Cortando papel, cera, vidrio y latón…', () => { FILM.bleeps = bocPrep(BCAT_D); }]],
  events: () => FILM.bleeps.map(b => [b.t, a => bleep(a, b)]),
  draw(t) { const e = bcatEn(t); bcatFondo(e, t); bocDraw(BCAT_D, t, { anchor: d => { const q = BCAT.find(x => x.id === d.who); return q && q.arriba ? H * .8 : H * .3; } });
    const el = document.getElementById('quien'); if (el && el._e !== e) { el._e = e; const S = bocEstilo(e.id); el.textContent = `${BOCADILLO_NOMBRES[e.id] ? BOCADILLO_NOMBRES[e.id].es : e.id} · ${e.id} · familia ${S._r.fam}${S.variante ? ' (' + S.variante + ')' : ''}`; } },
};
/* ---------- tamaño del lienzo a mano (galería y hojas) ---------- */
const BCAT_PAPEL = {};
function bcatTam(w, h) { if (W === w && H === h) return; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; const k = w + 'x' + h; PAPER = BCAT_PAPEL[k] || (BCAT_PAPEL[k] = makePaper(w, h)); FX = mk(W, H); fx = FX.getContext('2d'); }
/* un fotograma de un personaje en el instante que se pide (fase: 'lleno' = la línea entera escrita y un segundo de reposo) */
function bcatFoto(e, w, h, lang = 'es', tt) { bcatTam(w, h); const d = lang === 'en' ? e.b : e.a; FILM.draw(tt ?? (d.t + d.tw + .9)); return cv; }
/* ---------- galería (al terminar de cargar, en tandas, para no congelar la página) ---------- */
function bcatGaleria() {
  const G = document.getElementById('gal'), sel = document.getElementById('sel'); if (!G) return;
  BCAT.forEach(e => { const o = document.createElement('option'); o.value = e.t0; o.textContent = (BOCADILLO_NOMBRES[e.id] || { es: e.id }).es; sel.appendChild(o); });
  sel.onchange = () => { seekTo(+sel.value + .01); };
  let i = 0; const W0 = W, H0 = H;
  const tanda = () => { const fin = Math.min(BCAT.length, i + 6);
    for (; i < fin; i++) { const e = BCAT[i], S = bocEstilo(e.id), card = document.createElement('div'); card.className = 'card';
      const h = bcatFoto(e, 960, 540).toDataURL('image/jpeg', .82), v = bcatFoto(e, 540, 960, 'en').toDataURL('image/jpeg', .82);
      card.innerHTML = `<div class="pair"><img alt="" src="${h}"><img alt="" src="${v}"></div><b>${(BOCADILLO_NOMBRES[e.id] || { es: e.id }).es}</b><span>${e.id} · ${S._r.fam}${S.variante ? ' · ' + S.variante : ''}</span>`;
      card.querySelector('img').alt = 'Bocadillo de ' + card.querySelector('b').textContent; card.onclick = () => { seekTo(e.t0 + .01); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      G.appendChild(card); }
    bcatTam(W0, H0); if (i < BCAT.length) setTimeout(tanda, 30); };
  setTimeout(tanda, 50);
}
{ const bH = document.getElementById('bH'), bV = document.getElementById('bV'), st = document.getElementById('stage');
  if (bH && bV) { bH.onclick = () => { st.classList.remove('vertical'); bH.setAttribute('aria-pressed', 'true'); bV.setAttribute('aria-pressed', 'false'); }; bV.onclick = () => { st.classList.add('vertical'); bV.setAttribute('aria-pressed', 'true'); bH.setAttribute('aria-pressed', 'false'); }; } }
/* ---------- para las hojas de contacto (hojas.js) ---------- */
/* fase 'lleno': una celda por personaje con la línea entera; fase 'anim': una fila por personaje con seis momentos (entra, primera letra, a medias, entera, reposo, sale) */
window.__hoja = (o = {}) => {
  const vt = o.modo === 'v', w = vt ? 720 : 1280, h = vt ? 1280 : 720, k = o.k ?? .5, L = o.ids ? BCAT.filter(e => o.ids.includes(e.id)) : BCAT, lang = o.lang || 'es', out = [];
  if (o.fase === 'recorte') {   /* el bocadillo a tamaño real, dos por fila: para ver el detalle */
    const cols = 2, filas = o.filas || 6, x0 = vt ? 0 : 290, cw = vt ? 720 : 700, y0 = vt ? 40 : 470, ch = vt ? 360 : 250;
    for (let p0 = 0; p0 < L.length; p0 += cols * filas) { const P = L.slice(p0, p0 + cols * filas), S = mk(cw * cols, ch * Math.ceil(P.length / cols)), g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height);
      P.forEach((e, j) => { const arr = e.arriba; e.arriba = false; bcatFoto(e, w, h, lang, o.t ? (lang === 'en' ? e.b : e.a).t + o.t : undefined); e.arriba = arr; g.drawImage(cv, x0, y0, cw, ch, (j % cols) * cw, Math.floor(j / cols) * ch, cw, ch); g.fillStyle = '#fff'; g.font = '13px monospace'; g.fillText(e.id, (j % cols) * cw + 5, Math.floor(j / cols) * ch + 15); });
      out.push(S.toDataURL('image/png')); }
    return out;
  }
  if (o.fase === 'anim') {
    const filas = o.filas || 8, y0 = vt ? 0 : Math.round(h * .64), hh = vt ? Math.round(h * .3) : h - y0, cw = Math.round(w * k), ch = Math.round(hh * k);
    for (let p0 = 0; p0 < L.length; p0 += filas) { const P = L.slice(p0, p0 + filas), S = mk(cw * 6, ch * P.length), g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height);
      P.forEach((e, r) => { const d = lang === 'en' ? e.b : e.a, arr = e.arriba; e.arriba = false; const ts = [d.t - .06, d.t + .04, d.t + d.tw * .45, d.t + d.tw + .25, d.t + d.tw + 1.05, (lang === 'en' ? d.end : e.b.end) + .07];
        ts.forEach((tt, c) => { bcatFoto(e, w, h, lang, tt); g.drawImage(cv, 0, y0, w, hh, c * cw, r * ch, cw, ch); }); e.arriba = arr; g.fillStyle = '#fff'; g.font = '14px monospace'; g.fillText(e.id, 6, r * ch + 16); });
      out.push(S.toDataURL('image/png')); }
  } else {
    const cols = o.cols || (vt ? 6 : 3), filas = o.filas || (vt ? 2 : 3), cw = Math.round(w * k), ch = Math.round(h * k), n = cols * filas;
    for (let p0 = 0; p0 < L.length; p0 += n) { const P = L.slice(p0, p0 + n), S = mk(cw * cols, ch * Math.ceil(P.length / cols)), g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height);
      P.forEach((e, j) => { bcatFoto(e, w, h, lang); g.drawImage(cv, (j % cols) * cw, Math.floor(j / cols) * ch, cw, ch); g.fillStyle = '#fff'; g.font = '13px monospace'; g.fillText(e.id, (j % cols) * cw + 5, Math.floor(j / cols) * ch + 15); });
      out.push(S.toDataURL('image/png')); }
  }
  return out;
};
/* rendimiento: solo bocDraw, con el rasterizado forzado antes y después (getImageData), tras calentar */
window.__perfBoc = (o = {}) => {
  const vt = o.modo === 'v'; bcatTam(vt ? 720 : 1280, vt ? 1280 : 720); const R = [];
  for (const e of BCAT) { const d = e.a, A = []; for (let i = 0; i < (o.n || 40) + 6; i++) { const tt = d.t + (i % 20) / 20 * d.tw; bcatFondo(e, tt); ctx.getImageData(0, 0, 1, 1); const t0 = performance.now(); bocDraw(BCAT_D, tt, {}); ctx.getImageData(0, 0, 1, 1); const dt = performance.now() - t0; if (i >= 6) A.push(dt); }
    A.sort((a, b) => a - b); R.push({ id: e.id, fam: bocEstilo(e.id)._r.fam, med: +A[A.length >> 1].toFixed(3), p90: +A[Math.floor(A.length * .9)].toFixed(3), max: +A[A.length - 1].toFixed(3) }); }
  return R;
};
/* en frío: lo que cuesta pintar el lienzo estático de cada estilo la primera vez (bocPrep lo deja hecho en la carga) */
window.__frioBoc = (o = {}) => { const vt = o.modo === 'v'; bcatTam(vt ? 720 : 1280, vt ? 1280 : 720); const R = [];
  for (const e of BCAT) { BOCADILLO.cache.clear(); const d = e.a, tt = d.t + d.tw + .5; bcatFondo(e, tt); ctx.getImageData(0, 0, 1, 1); const t0 = performance.now(); bocDraw(BCAT_D, tt, {}); ctx.getImageData(0, 0, 1, 1); R.push({ id: e.id, ms: +(performance.now() - t0).toFixed(2) }); }
  BOCADILLO.cache.clear(); return R.sort((a, b) => b.ms - a.ms); };
/* contraste del texto sobre su papel (WCAG): para revisar que se lea siempre */
window.__contraste = () => { bcatTam(1280, 720); const { p, wu } = bocMedida(); return BCAT.map(e => { const S = bocEstilo(e.id), F = BOCADILLO_FAMILIAS[S._r.fam], { Z } = bocLienzo(e.id, S, F, wu, p, bocConCara(e.a, S, F), 'es'); return { id: e.id, fam: S._r.fam, ratio: +BOCADILLO_KIT.contraste(Z.C.tinta, Z.C.fondo).toFixed(2) }; }); };
const LOAD0 = FILM.load[0][1]; FILM.load[0][1] = () => { LOAD0(); setTimeout(bcatGaleria, 200); };
window.__bcat = { BCAT, BCAT_D };
bootFilm();
