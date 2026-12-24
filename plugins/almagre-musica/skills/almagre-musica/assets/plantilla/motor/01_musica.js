/* =====================================================================
   ALMAGRE MÚSICA · EL MOTOR. Un solo nombre global: Musica. Sin librerías ni muestras: WebAudio.
   Una canción son datos: compás, acordes, líneas en texto y pistas repartidas en capas. Se comprueba al declararla (compases que no cuadran,
   notas mal escritas, instrumentos que no existen) y se toca igual en directo que al grabarla.
   · DECLARAR
     Musica.cancion(id, {...})              ver references/CANCION.md
     Musica.instrumento(id, {...})          ver 02_instrumentos.js
   · EN DIRECTO (tras el primer clic o tecla: el navegador lo exige)
     Musica.arranca({ ac, destino, vol, maestro })   todo opcional; en un juego con su propio sonido, pásale su AudioContext y su bus de música
     Musica.cambia(id, { en, capas, remate, fundido, recuerda, semitonos })   en: 'compas' (por defecto) · 'parte' · 'pulso' · 'ya'
     Musica.capas({ combate: 1, peligro: 0 }, { en, sube, baja })   enciende y apaga capas de lo que suena, al compás
     Musica.remate(id, { agacha, en })      una canción corta sin bucle encima de lo que suena (victoria, objeto nuevo); se afina sola a su tono
     Musica.agacha(k, seg) · Musica.filtro(hz, seg) · Musica.ritmo(k) · Musica.volumen(0…10) · Musica.pausa() · Musica.sigue() · Musica.para({ fundido })
     Musica.pulso()                         { compas, paso, fase, golpe, parte, id } para que la imagen siga a la música
     Musica.director({...})                 decide sola qué suena según el estado del juego: ver references/JUEGO.md
   · GRABAR
     Musica.render(id, { seg, vueltas, capas, solo, calla, lineal, desde }) → AudioBuffer (sin tiempo real y sin tocar lo que suena en directo)
   ===================================================================== */
const Musica = (() => {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   /* siempre el mismo para los mismos números */
  const INST = {}, CANC = {};
  /* ===================================================================== EL TEXTO: notas, acordes, escalas, líneas y ritmos ===================================================================== */
  const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, alt = x => x === '#' ? 1 : x === 'b' ? -1 : 0;
  const TIPOS = { '': [0, 4, 7], m: [0, 3, 7], 5: [0, 7], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], mmaj7: [0, 3, 7, 11], sus2: [0, 2, 7], sus4: [0, 5, 7], '7sus4': [0, 5, 7, 10], add9: [0, 4, 7, 14], madd9: [0, 3, 7, 14], 9: [0, 4, 7, 10, 14], m9: [0, 3, 7, 10, 14], dim: [0, 3, 6], dim7: [0, 3, 6, 9], m7b5: [0, 3, 6, 10], aug: [0, 4, 8] };
  const MODOS = { mayor: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10], armonica: [0, 2, 3, 5, 7, 8, 11], melodica: [0, 2, 3, 5, 7, 9, 11], dorico: [0, 2, 3, 5, 7, 9, 10], frigio: [0, 1, 3, 5, 7, 8, 10], lidio: [0, 2, 4, 6, 7, 9, 11], mixolidio: [0, 2, 4, 5, 7, 9, 10], hijaz: [0, 1, 4, 5, 7, 8, 10], penta: [0, 2, 4, 7, 9], pentamenor: [0, 3, 5, 7, 10], blues: [0, 3, 5, 6, 7, 10], tonos: [0, 2, 4, 6, 8, 10] };
  const COMPASES = { '4/4': [16, 4], '3/4': [12, 4], '2/4': [8, 4], '6/8': [6, 3], '9/8': [9, 3], '12/8': [12, 3], '5/4': [20, 4], '7/8': [14, 4] };   /* [pasos por compás, pasos por pulso] */
  function nota(t) { const m = /^([a-g])([#b]?)(-?\d)$/.exec(t); if (!m) throw new Error(`nota mal escrita «${t}» (se escribe c4, f#3, bb5; silencio: r)`); return 12 * (+m[3] + 1) + PC[m[1]] + alt(m[2]); }
  const NOMBRES = ['c', 'c#', 'd', 'eb', 'e', 'f', 'f#', 'g', 'ab', 'a', 'bb', 'b'], nombre = n => NOMBRES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 1);
  function acorde(t) { const m = /^([A-G])([#b]?)([^/]*)(?:\/([A-G])([#b]?))?$/.exec(t), iv = m && TIPOS[m[3]]; if (!iv) throw new Error(`acorde mal escrito «${t}» (tipos: ${Object.keys(TIPOS).filter(Boolean).join(' ')})`);
    const pc = (PC[m[1].toLowerCase()] + alt(m[2]) + 12) % 12; return { t, pc, iv, bajo: m[4] ? (PC[m[4].toLowerCase()] + alt(m[5]) + 12) % 12 : pc, pcs: iv.map(i => (pc + i) % 12) }; }
  function escala(t) { const m = /^([a-g])([#b]?)\s+(\w+)$/.exec(t || ''); if (!m || !MODOS[m[3]]) throw new Error(`tono mal escrito «${t}» (por ejemplo «d mixolidio»; modos: ${Object.keys(MODOS).join(' ')})`); const pc = (PC[m[1]] + alt(m[2]) + 12) % 12; return { pc, modo: m[3], pcs: MODOS[m[3]].map(i => (pc + i) % 12) }; }
  /* «d4:3 a4:2 b4:1 | …»: nota:pasos; la duración se hereda; r = silencio; ! acento, ? flojo; la última nota de un compás puede seguir en el siguiente con «=:pasos» */
  function linea(txt, pasos, donde, E) { const out = []; let d = 2, prev = null;
    txt.split('|').forEach((bar, b) => { let p = 0; const L = []; for (const tok of bar.trim().split(/\s+/).filter(Boolean)) { const m = /^([^:!?]+)(?::([\d.]+))?([!?]?)$/.exec(tok); if (!m) { E.push(`${donde}, compás ${b + 1}: «${tok}» no se entiende`); continue; } if (m[2]) d = +m[2];
        if (m[1] === '=') { if (prev) prev.d += d; } else if (m[1] !== 'r') { try { prev = { p, d, n: m[1].split('+').map(nota), v: m[3] === '!' ? 1.22 : m[3] === '?' ? .7 : 1 }; L.push(prev); } catch (e) { E.push(`${donde}, compás ${b + 1}: ${e.message}`); } } else prev = null;
        p += d; }
      if (Math.abs(p - pasos) > 1e-6) E.push(`${donde}, compás ${b + 1}: mide ${+p.toFixed(3)} pasos y el compás tiene ${pasos} («${bar.trim()}»)`); out.push(L); }); return out; }
  function acordes(txt, pasos, donde, E) { let ult = null; return txt.split('|').map((bar, b) => { const L = [], X = bar.trim().split(',').map(x => x.trim()).filter(Boolean); if (!X.length) E.push(`${donde}, compás ${b + 1}: vacío (repite con %)`); let p = 0;
      for (const x of X) { const [nm, dd] = x.split(':'), d = dd ? +dd : pasos / X.length; if (nm === '%' && ult) L.push({ p, d, a: ult }); else try { ult = acorde(nm); L.push({ p, d, a: ult }); } catch (e) { E.push(`${donde}, compás ${b + 1}: ${e.message}`); } p += d; }
      if (Math.abs(p - pasos) > 1e-6) E.push(`${donde}, compás ${b + 1}: los acordes suman ${p} pasos y el compás tiene ${pasos}`); return L; }); }
  function ritmo(txt, pasos, donde, E, I) { return txt.split('|').map((bar, b) => { const s = bar.replace(/\s+/g, ''), L = []; if (s.length !== pasos) E.push(`${donde}, compás ${b + 1}: «${s}» mide ${s.length} pasos y el compás tiene ${pasos}`);
      for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '.' ) continue; if (c === '-') { const u = L[L.length - 1]; if (u && u.p + u.d === i) u.d++; continue; } const G = I && I.golpes; if (G ? !G[c] : !/[1357890vaA]/.test(c)) E.push(`${donde}, compás ${b + 1}: «${c}» no vale para este instrumento (${G ? Object.keys(G).join(' ') : '1 3 5 7 8 9 0 v a A'}, punto = silencio, guion = se mantiene)`); else L.push({ p: i, d: 1, c }); } return L; }); }
  /* ===================================================================== DECLARAR: de los datos a la lista de notas de cada compás ===================================================================== */
  const lista = x => x == null ? null : Array.isArray(x) ? x : String(x).trim().split(/\s+/), casa = (L, tok) => L.some(x => x === tok || (x.endsWith('*') && tok.replace(/\d+$/, '') === x.slice(0, -1)));
  function cancion(id, d) { const E = [], [pasos, porPulso] = COMPASES[d.compas] || (Array.isArray(d.compas) ? d.compas : (E.push(`compás «${d.compas}» desconocido (${Object.keys(COMPASES).join(' ')}, o [pasos por compás, pasos por pulso])`), [16, 4]));
    let esc = { pc: 0, modo: 'mayor', pcs: MODOS.mayor }; try { esc = escala(d.tono); } catch (e) { E.push(e.message); }
    const C = { id, d, titulo: d.titulo || id, bpm: d.bpm, pasos, porPulso, esc, bucle: d.bucle !== false, compases: [], secciones: [], capas: {}, pistas: [], vol: d.vol ?? 1, sala: d.sala || 'sala', swing: d.swing ?? 0, dPaso: 60 / d.bpm / porPulso };
    C.dCompas = C.dPaso * pasos; if (!(d.bpm > 20 && d.bpm < 320)) E.push(`bpm «${d.bpm}» imposible (es el pulso: en 6/8, la negra con punto)`);
    const P = {}; for (const [nm, p] of Object.entries(d.partes || {})) { const q = P[nm] = { nm, lineas: {} }; if (!p.ac) { E.push(`parte ${nm}: faltan los acordes (ac)`); q.ac = []; q.n = 0; continue; } q.ac = acordes(p.ac, pasos, `parte ${nm}, acordes`, E); q.n = q.ac.length;
      for (const [k, t] of Object.entries(p)) if (k !== 'ac' && typeof t === 'string') { q.lineas[k] = linea(t, pasos, `parte ${nm}, línea «${k}»`, E); if (q.lineas[k].length !== q.n) E.push(`parte ${nm}: «${k}» tiene ${q.lineas[k].length} compases y los acordes ${q.n}`); } }
    for (const tok of lista(d.forma) || (E.push('falta la forma (por ejemplo «I A A2 B A»)'), [])) { const p = P[tok] || P[tok.replace(/\d+$/, '')]; if (!p) { E.push(`la forma nombra «${tok}» y no hay parte con ese nombre`); continue; } C.secciones.push({ tok, p, b0: C.compases.length, n: p.n }); for (let k = 0; k < p.n; k++) C.compases.push({ s: C.secciones.length - 1, k, ac: p.ac[k], ev: [] }); }
    const v = d.vuelve ?? 0, sv = C.secciones[v]; if (C.bucle && !sv) E.push(`vuelve: ${v}, pero la forma tiene ${C.secciones.length} secciones (se cuenta desde 0)`); C.vuelve = sv ? sv.b0 : 0;
    for (const [nmc, L] of Object.entries(d.capas || {})) { const pistas = Array.isArray(L) ? L : L.pistas; C.capas[nmc] = { nm: nmc, v0: Array.isArray(L) ? (Object.keys(C.capas).length ? 0 : 1) : (L.v0 ?? 0), v: Array.isArray(L) ? 1 : (L.v ?? 1) };
      pistas.forEach((t, i) => { const donde = `capa ${nmc}, pista ${i + 1} (${t.inst})`, I = INST[t.inst]; if (!I) { E.push(`${donde}: no hay instrumento «${t.inst}» (hay: ${Object.keys(INST).join(' ')})`); return; }
        const pi = { ...t, I, capa: nmc, i: C.pistas.length, nm: `${nmc}/${t.inst}${t.linea ? ':' + t.linea : ''}`, en: lista(t.en), no: lista(t.no), papel: t.papel || (t.linea === 'mel' ? 'melodia' : I.golpes ? 'percusion' : t.linea ? 'voz' : (t.reg ?? I.reg) < 48 ? 'bajo' : 'acomp') }; C.pistas.push(pi);
        for (const x of [...(pi.en || []), ...(pi.no || [])]) if (!C.secciones.some(s => casa([x], s.tok))) E.push(`${donde}: «${x}» no está en la forma`);
        const R = t.ritmo ? ritmo(t.ritmo, pasos, `${donde}, ritmo`, E, I) : null; if (!R && !t.linea) { E.push(`${donde}: le falta «linea» o «ritmo»`); return; } if (t.linea && !Object.values(P).some(p => p.lineas[t.linea])) E.push(`${donde}: ninguna parte tiene la línea «${t.linea}»`);
        const oct = 12 * (t.oct || 0), reg = t.reg ?? I.reg ?? 48;
        C.compases.forEach((B, b) => { const S = C.secciones[B.s]; if ((pi.en && !casa(pi.en, S.tok)) || (pi.no && casa(pi.no, S.tok))) return; const cr = t.crece ? t.crece[0] + (t.crece[1] - t.crece[0]) * (B.k / Math.max(1, S.n - 1)) : 1, pon = e => B.ev.push({ ...e, v: e.v * cr, pi, b });
          const acAt = p => { let a = B.ac[0]; for (const x of B.ac) if (x.p <= p + 1e-6) a = x; return a && a.a; };
          if (t.linea) { const L = S.p.lineas[t.linea]; if (!L) return; for (const e of L[B.k] || []) pon({ p: e.p, d: e.d, n: e.n.map(n => (t.dia ? diatonica(n, t.dia, esc) : n) + oct), v: e.v }); return; }
          for (const e of R[B.k % R.length]) { if (I.golpes) { const G = I.golpes[e.c]; pon({ p: e.p, d: e.d, n: [0], g: G[0], v: G[1], c: e.c }); continue; }
            const a = acAt(e.p); if (!a) continue; const base = reg + ((((e.c === '1' || e.c === 'v') ? a.bajo : a.pc) - reg) % 12 + 12) % 12 + oct, iv = a.iv; let n;   /* la fundamental más grave que cabe por encima de reg */
            if (e.c === 'a' || e.c === 'A') n = a.iv.map(i => reg + (((a.pc + i - reg) % 12) + 12) % 12 + oct).sort((x, y) => x - y);   /* el acorde en la inversión que cae en [reg, reg + 12) */
            else n = [{ 1: base, 8: base + 12, 3: base + iv[1], 5: base + (iv[2] ?? iv[1]), 7: base + (iv[3] ?? 12), 9: base + 12 + iv[1], 0: base + 12 + (iv[2] ?? iv[1]), v: base - 5 }[e.c]];
            pon({ p: e.p, d: e.d, n, v: e.c === 'A' ? 1.25 : 1 }); } }); }); }
    for (const B of C.compases) B.ev.sort((a, b) => a.p - b.p); C.seg = C.compases.length * C.dCompas; C.segVuelta = (C.compases.length - C.vuelve) * C.dCompas;
    if (E.length) throw new Error(`CANCIÓN «${id}»: ${E.length} ${E.length > 1 ? 'fallos' : 'fallo'}\n  - ` + E.join('\n  - ')); return CANC[id] = C; }
  function diatonica(n, k, esc) { const S = esc.pcs.map(p => (p - esc.pc + 12) % 12).sort((a, b) => a - b), r = n - esc.pc, o = Math.floor(r / 12), x = r - 12 * o; let i = 0; S.forEach((s, j) => { if (Math.abs(s - x) < Math.abs(S[i] - x)) i = j; }); const j = i + k; return esc.pc + 12 * (o + Math.floor(j / S.length)) + S[((j % S.length) + S.length) % S.length]; }
  /* ===================================================================== EL MOTOR: un contexto, sus salas y su máster. Hay uno en directo y otro nuevo por cada grabación ===================================================================== */
  const SALAS = { seca: [.5, 3.5, .35], sala: [1.5, 3, .8], teatro: [2.4, 2.6, .9], cueva: [4.2, 2.2, 1], aire: [3.2, 3.4, .7] };   /* [segundos, caída, nivel] */
  class Motor {
    constructor(ac, destino, o = {}) { this.ac = ac; this.o = o; this.tocas = []; this.hor = 0; this.fuentes = o.cuenta ? [] : null; this.nodos = []; this.finN = 0; this.basura = []; this.tope = ac.sampleRate * .45; this.salas = {}; const g = v => { const x = ac.createGain(); x.gain.value = v; return x; };
      this.entra = g(1); this.agache = g(1); this.lp = ac.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.Q.value = .5; this.lp.frequency.value = this.tope; this.sale = g(o.vol ?? 1); this.encima = g(1);   /* encima: los remates, que no se agachan */
      this.entra.connect(this.agache); this.agache.connect(this.lp); let fin = this.sale;
      if (o.lineal) this.lp.connect(fin); else { const c = ac.createDynamicsCompressor(), t = ac.createWaveShaper(), cv = new Float32Array(4097); c.threshold.value = -18; c.knee.value = 10; c.ratio.value = 3; c.attack.value = .012; c.release.value = .25;   /* pega sin aplastar; el techo es recto hasta 0,75 */
        for (let i = 0; i < cv.length; i++) { const x = i / 2048 - 1, m = Math.abs(x); cv[i] = Math.sign(x) * (m <= .75 ? m : .75 + .15 * Math.tanh((m - .75) / .15)); } t.curve = cv; fin = c; this.lp.connect(c); c.connect(t); t.connect(this.sale); }
      this.encima.connect(fin); this.sale.connect(destino); this.blanco = this.ruidoBuf(3, 0); this.marron = this.ruidoBuf(3, 1);
      this.pulsos = {}; for (const [k, a] of [['pulso12', .125], ['pulso25', .25], ['pulso50', .5]]) { const n = 40, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) im[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * a); this.pulsos[k] = ac.createPeriodicWave(re, im); } }
    ruidoBuf(s, marron) { const b = this.ac.createBuffer(1, this.ac.sampleRate * s, this.ac.sampleRate), d = b.getChannelData(0); let l = 0, x = 12345 + marron; for (let i = 0; i < d.length; i++) { x = (x * 1664525 + 1013904223) >>> 0; const w = x / 2147483648 - 1; if (marron) { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w; } return b; }
    sala(nm) { if (this.salas[nm]) return this.salas[nm]; const [seg, k, niv] = SALAS[nm] || SALAS.sala, ac = this.ac, n = Math.ceil(ac.sampleRate * seg), b = ac.createBuffer(2, n, ac.sampleRate); let x = 777;
      for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { x = (x * 1664525 + 1013904223) >>> 0; const u = i / n, a = .75 - .55 * u; y += a * ((x / 2147483648 - 1) - y); d[i] = y * Math.pow(1 - u, k) * Math.min(1, i / (ac.sampleRate * .012)); } }   /* más oscura cuanto más tarde, como una sala de verdad */
      const cv = ac.createConvolver(), g = ac.createGain(), hp = ac.createBiquadFilter(); cv.buffer = b; g.gain.value = niv; hp.type = 'highpass'; hp.frequency.value = 180; hp.connect(cv); cv.connect(g); return this.salas[nm] = { en: hp, sale: g }; }
    /* ---------- las piezas con que se hacen los instrumentos ---------- */
    fuente(n, at, fin) { n.start(at); n.stop(fin); this.apunta(n); this.finN = Math.max(this.finN, fin); if (this.fuentes) this.fuentes.push(at, fin); return n; }
    /* cada nota deja sus nodos en una lista y se desconectan al acabar. Sin esto se acumulan y todo va cada vez más lento (al grabar, cuatro veces más) */
    apunta(n) { this.nodos.push(n); return n; }
    nota(f) { this.nodos = []; this.finN = 0; f(); if (this.nodos.length) this.basura.push([this.finN + .15, this.nodos]); this.nodos = []; }
    limpia() { const n = this.ac.currentTime, Q = []; for (const x of this.basura) { if (x[0] < n) { for (const q of x[1]) q.disconnect(); } else Q.push(x); } this.basura = Q; }
    gan(v, dest) { const g = this.apunta(this.ac.createGain()); g.gain.value = v; g.connect(dest); return g; }
    /* una ganancia con envolvente: puntos [segundos desde at, valor]; el último con 'e' cae en exponencial. Nace a cero: sin clics */
    env(at, pts, dest) { const g = this.apunta(this.ac.createGain()); g.gain.value = 0; g.gain.setValueAtTime(0, at); for (const [t, v, e] of pts) e ? g.gain.exponentialRampToValueAtTime(Math.max(v, 1e-4), at + t) : g.gain.linearRampToValueAtTime(v, at + t); g.connect(dest); return g; }
    osc(tipo, f, at, fin, dest, o = {}) { const w = this.ac.createOscillator(); if (this.pulsos[tipo]) w.setPeriodicWave(this.pulsos[tipo]); else w.type = tipo; f = Math.min(f, this.tope); if (o.desde) { w.frequency.setValueAtTime(Math.min(f * o.desde, this.tope), at); w.frequency.exponentialRampToValueAtTime(f, at + (o.llega ?? .04)); } else w.frequency.setValueAtTime(f, at);
      if (o.hasta) w.frequency.exponentialRampToValueAtTime(Math.min(Math.max(8, f * o.hasta), this.tope), o.cuando ?? fin); if (o.cents) w.detune.value = o.cents; if (o.vib) o.vib.connect(w.detune); w.connect(o.g != null ? this.gan(o.g, dest) : dest); return this.fuente(w, at, fin); }
    /* vibrato o trémolo: devuelve la ganancia que se conecta a un detune (cents) o a un gain */
    lfo(hzs, prof, at, fin, tarda = 0) { const l = this.ac.createOscillator(), g = this.apunta(this.ac.createGain()); l.frequency.value = hzs; if (tarda) { g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0, at + tarda * .5); g.gain.linearRampToValueAtTime(prof, at + tarda * 1.5); } else g.gain.value = prof; l.connect(g); this.fuente(l, at, fin); return g; }
    filtro(tipo, f, q, dest, gan) { const b = this.apunta(this.ac.createBiquadFilter()); b.type = tipo; b.frequency.value = Math.min(f, this.tope); b.Q.value = q; if (gan != null) b.gain.value = gan; b.connect(dest); return b; }
    abre(b, at, pts) { b.frequency.setValueAtTime(Math.min(pts[0][1], this.tope), at); for (const [t, f] of pts.slice(1)) b.frequency.exponentialRampToValueAtTime(Math.min(f, this.tope), at + t); return b; }
    /* un tono que cae (percusión, púas) y un golpe de ruido filtrado */
    tono(f, at, dur, vol, dest, tipo = 'sine', caeA, atk = .002) { this.osc(tipo, f, at, at + dur + .03, this.env(at, [[atk, vol], [dur, 1e-4, 'e']], dest), caeA ? { hasta: caeA, cuando: at + dur } : {}); }
    ruido(at, dur, o, dest) { const s = this.ac.createBufferSource(), atk = Math.min(o.atk ?? .002, dur * .9); s.buffer = o.marron ? this.marron : this.blanco; s.loop = true; const f = this.filtro(o.tipo || 'bandpass', o.f, o.q ?? 1, this.env(at, o.sigue ? [[atk, o.vol], [Math.max(atk, dur - (o.rel ?? .1)), o.vol2 ?? o.vol], [dur, 0]] : [[atk, o.vol], [dur, 1e-4, 'e']], dest)); if (o.f2) { f.frequency.setValueAtTime(o.f, at); f.frequency.exponentialRampToValueAtTime(Math.min(o.f2, this.tope), at + dur); }
      s.connect(f); this.apunta(s); this.finN = Math.max(this.finN, at + dur + .03); s.start(at, azar(at, o.f) * 2.5); s.stop(at + dur + .03); if (this.fuentes) this.fuentes.push(at, at + dur + .03); }
    pan(p, dest) { if (!p) return dest; const s = this.ac.createStereoPanner(); s.pan.value = clamp(p, -1, 1); s.connect(dest); return s; }
    agenda(hasta) { this.limpia(); this.hor = Math.max(this.hor, hasta); for (const T of [...this.tocas]) T.agenda(hasta); } }
  const va = (p, v, at, tc) => { p.cancelScheduledValues(at); if (tc > 0) p.setTargetAtTime(v, at, tc); else p.setValueAtTime(v, at); };
  /* una canción sonando: sus pistas con su sitio en el estéreo y su envío a la sala, agrupadas por capas */
  class Toca {
    constructor(M, C, o = {}) { const ac = M.ac, g = v => { const x = ac.createGain(); x.gain.value = v; return x; }; this.M = M; this.C = C; this.o = o; this.b = o.desde ?? 0; this.i = 0; this.tb = o.t0; this.rit = 1; this.semi = o.semitonos || 0; this.corte = Infinity; this.vueltas = 0; this.nac = o.t0; this.marcas = [];
      const sala = M.sala(C.sala); this.seco = g(C.vol); this.hum = g(C.vol); this.seco.connect(o.encima ? M.encima : M.entra); this.hum.connect(sala.en); if (!sala.con) { sala.sale.connect(M.entra); sala.con = 1; }
      this.capas = {}; for (const k in C.capas) { const c = C.capas[k], q = o.capas && o.capas[k] != null ? o.capas[k] : c.v0, a = this.capas[k] = { s: g(q * c.v), h: g(q * c.v), q, viva: q > 0 ? Infinity : -1, desde: -1 }; a.s.connect(this.seco); a.h.connect(this.hum); }
      this.pn = C.pistas.map(p => { const c = this.capas[p.capa], solo = o.solo && !o.solo(p), calla = o.calla && o.calla(p), en = g((solo || calla ? 0 : 1) * (p.v ?? 1) * (p.I.cal ?? 1)), pan = p.pan ? M.pan(p.pan, c.s) : c.s; en.connect(pan); const e = g(p.sala ?? p.I.sala ?? .25); en.connect(e); e.connect(c.h); return { en, mudo: solo || calla }; });
      if (o.fundido) { this.seco.gain.value = this.hum.gain.value = 0; va(this.seco.gain, C.vol, o.t0, o.fundido / 3); va(this.hum.gain, C.vol, o.t0, o.fundido / 3); } M.tocas.push(this); }
    dC() { return this.C.dCompas / this.rit; }
    agenda(hasta) { const C = this.C, M = this.M, ahora = M.ac.currentTime; for (let vueltas = 0; vueltas < 20000; vueltas++) { if (this.fin) return; const B = C.compases[this.b], dp = C.dPaso / this.rit; if (this.i === 0) { if (this.tb >= Math.min(hasta, this.corte)) { if (this.tb >= this.corte) this.acaba(this.tb); return; } this.marcas.push([this.tb, this.b, this.rit]); if (this.marcas.length > 12) this.marcas.shift(); }
        if (this.i >= B.ev.length) { const t = this.tb + this.dC(); if (this.quiereRit) { this.rit = this.quiereRit; this.quiereRit = 0; } this.tb = t; this.i = 0; this.b++; if (this.b >= C.compases.length) { if (!C.bucle) { this.acaba(t); return; } this.b = C.vuelve; this.vueltas++; } continue; }
        const e = B.ev[this.i], at = this.tb + (e.p + (C.swing && e.p % 2 === 1 ? C.swing : 0)) * dp; if (at >= this.corte - 1e-4) { this.acaba(this.corte); return; } if (at >= hasta) return; this.i++; if (at < ahora - .06 || at < this.nac - 1e-4) continue;   /* si la pestaña durmió, se salta lo perdido en vez de soltarlo de golpe */
        this.suena(e, at, dp); } }
    suena(e, at, dp) { const pi = e.pi, c = this.capas[pi.capa], P = this.pn[pi.i]; if (P.mudo || at > c.viva || at < c.desde - 1e-4) return; const C = this.C, I = pi.I, hu = (pi.humano ?? I.humano ?? 1) * (C.d.humano ?? 1), k = e.b * 64 + e.p * 3 + pi.i * 17 + this.vueltas * .37, fuerte = e.p % C.porPulso ? .86 : e.p === 0 ? 1 : .94;
      const v = e.v * (I.plano ? 1 : fuerte) * (1 + (azar(k, 3) - .5) * .18 * hu), t = Math.max(this.M.ac.currentTime + .001, at + (azar(k, 9) - .35) * .011 * hu * (e.p === 0 ? .4 : 1)), dur = Math.max(.03, e.d * dp * (pi.corta ?? I.liga ?? .94)), x = 1 / Math.sqrt(e.n.length);
      e.n.forEach((n, j) => { try { this.M.nota(() => I.toca(this.M, n + (I.golpes ? 0 : this.semi), t + (I.rasguea ?? 0) * j, dur, v * x, { ...(I.o || {}), ...(pi.o || {}), g: e.g, k: k + j }, P.en)); } catch (err) { (this.M.fallos ||= []).push(`${pi.nm}, compás ${e.b + 1}: ${err.message}`); } }); }
    acaba(t) { if (this.fin) return; this.fin = t; this.M.tocas = this.M.tocas.filter(x => x !== this); if (this.o.alAcabar) this.o.alAcabar(t); const M = this.M; if (!M.o.graba) setTimeout(() => { this.seco.disconnect(); this.hum.disconnect(); }, Math.max(0, (t - M.ac.currentTime) * 1000) + 9000); }
    /* el próximo sitio limpio para cambiar algo, siempre más allá de lo ya programado */
    proximo(en = 'compas') { const C = this.C, M = this.M, n = Math.max(M.ac.currentTime + .03, M.hor); if (en === 'ya') return M.ac.currentTime + .04; const ini = this.i === 0 && this.tb >= n ? this.tb : this.tb + this.dC();
      if (en === 'pulso') { const dP = C.dPaso * C.porPulso / this.rit; let t = this.tb; while (t < n) t += dP; return t; }
      if (en === 'parte') { let b = this.i === 0 && this.tb >= n ? this.b : this.b + 1, t = ini; for (let k = 0; k < 64; k++, b++, t += this.dC()) { if (b >= C.compases.length) b = C.vuelve; if (C.compases[b].k === 0) { if (t - n > (this.M.o.espera ?? 9)) break; return t; } } }
      return ini; }
    pon(capas, o = {}) { const at = o.en === 'ya' ? this.M.ac.currentTime + .03 : this.proximo(o.en || 'compas'); for (const k in capas) { const c = this.capas[k], q = capas[k]; if (!c || c.q === q) continue; const sube = q > c.q, tc = (sube ? (o.sube ?? .06) : (o.baja ?? 1.2)) / 3, v = q * this.C.capas[k].v; if (sube && !c.q) c.desde = at; c.q = q; c.viva = q > 0 ? Infinity : at + tc * 5; va(c.s.gain, v, Math.max(0, at - (sube ? .02 : 0)), tc); va(c.h.gain, v, Math.max(0, at - (sube ? .02 : 0)), tc); } return at; }
    calla(at, fundido) { this.corte = Math.min(this.corte, at + (fundido || 0)); const tc = fundido ? fundido / 3 : .35; va(this.seco.gain, 0, at, tc); va(this.hum.gain, 0, at, tc * 1.3); } }
  /* ===================================================================== EN DIRECTO ===================================================================== */
  let V = null, reloj = 0, puesta = null, memoria = {}, vol10 = 8, agachado = 1;
  const curva = x => x <= 0 ? 0 : Math.pow(10, (x - 8) * 2 / 20);   /* 2 dB por punto; el 8 es la mezcla medida */
  const API = { INST, CANC, SALAS, MODOS, TIPOS, nota, nombre, hz, azar, acorde, escala, cancion, Motor, Toca,
    instrumento(id, I) { INST[id] = { id, ...I }; },
    arranca(o = {}) { if (V) { if (V.ac.state === 'suspended') V.ac.resume(); return V; } const ac = o.ac || new (window.AudioContext || window.webkitAudioContext)(); V = new Motor(ac, o.destino || ac.destination, { espera: o.espera, lineal: o.maestro === false, vol: (o.vol ?? 1) * curva(vol10) }); V.k = o.vol ?? 1; if (ac.state === 'suspended') ac.resume(); reloj = setInterval(API.tic, 60); return V; },
    get vivo() { return V; }, get suena() { return puesta && !puesta.fin ? puesta.C.id : null; }, get puesta() { return puesta; },
    tic() { if (V && V.ac.state === 'running') V.agenda(V.ac.currentTime + .32); },
    cambia(id, o = {}) { if (!V) API.arranca(); const C = CANC[id]; if (!C) throw new Error(`no hay canción «${id}» (hay: ${Object.keys(CANC).join(' ')})`); const vieja = puesta && !puesta.fin ? puesta : null; if (vieja && vieja.C.id === id && !o.denuevo) { if (o.capas) vieja.pon(o.capas, o); return vieja; }
      const at = vieja ? vieja.proximo(o.en) : V.ac.currentTime + .08; if (vieja) { memoria[vieja.C.id] = vieja.enCompas(at); vieja.calla(at, o.fundido); if (o.remate) API.redobla(at, o.remate === true ? 'redoble' : o.remate, vieja); }
      puesta = new Toca(V, C, { t0: at, desde: o.recuerda && memoria[id] ? memoria[id] : 0, capas: o.capas, fundido: o.recuerda ? (o.fundido ?? .8) : o.fundido, semitonos: o.semitonos }); API.tic(); return puesta; },
    /* el puente entre dos canciones: un redoble (o lo que sea de percusión) que acaba justo en el cambio */
    redobla(at, inst, T) { const n = V.ac.currentTime + .02, d = Math.min(at - n, T.C.dPaso * T.C.porPulso * 2), I = INST[inst]; if (d < .12 || !I) return; const G = Object.values(I.golpes || { x: ['x', 1] })[0], o = { ...(I.o || {}), g: G[0], k: 1 }; V.nota(() => I.toca(V, 0, at - d, d, 1, o, V.gan((I.cal ?? 1) * .9, V.encima))); },
    capas(q, o) { return puesta && !puesta.fin ? puesta.pon(q, o) : null; },
    remate(id, o = {}) { if (!V) API.arranca(); const C = CANC[id]; if (!C) throw new Error(`no hay canción «${id}»`); const T = puesta && !puesta.fin ? puesta : null, at = T ? T.proximo(o.en || 'pulso') : V.ac.currentTime + .05; let s = 0; if (T && !C.d.fijo) { s = ((T.C.esc.pc + T.semi - C.esc.pc) % 12 + 12) % 12; if (s > 6) s -= 12; }
      const k = o.agacha ?? .12; va(V.agache.gain, k * agachado, at - .03, .03); va(V.agache.gain, agachado, at + C.seg, .5); const R = new Toca(V, C, { t0: at, encima: true, semitonos: s, alAcabar: o.alAcabar }); API.tic(); return R; },
    agacha(k = 1, seg = .25) { agachado = k; if (V) va(V.agache.gain, k, V.ac.currentTime, seg / 3); },
    filtro(f = 0, seg = .4) { if (V) va(V.lp.frequency, f ? Math.min(f, V.tope) : V.tope, V.ac.currentTime, seg / 3); },
    ritmo(k = 1) { if (puesta) puesta.quiereRit = k; },
    volumen(x) { if (x != null) { vol10 = clamp(x, 0, 10); if (V) va(V.sale.gain, V.k * curva(vol10), V.ac.currentTime, .03); } return vol10; },
    pausa() { if (V) V.ac.suspend(); }, sigue() { if (V) V.ac.resume(); },
    para(o = {}) { if (puesta && !puesta.fin) { const at = o.en ? puesta.proximo(o.en) : V.ac.currentTime + .03; memoria[puesta.C.id] = puesta.enCompas(at); puesta.calla(at, o.fundido ?? 1.2); } puesta = null; },
    pulso() { if (!puesta || !V) return null; const n = V.ac.currentTime; let m = null; for (const x of puesta.marcas) if (x[0] <= n) m = x; if (!m) return null; const C = puesta.C, p = (n - m[0]) / (C.dPaso / m[2]), S = C.secciones[C.compases[m[1]].s], f = (p / C.porPulso) % 1; return { id: C.id, compas: m[1], paso: p, fase: f, golpe: Math.pow(1 - f, 3), parte: S.tok }; },
    /* lo que se oye ahora no depende de los cuadros por segundo: se llama en cada cuadro y solo actúa cuando el estado cambia de verdad */
    director(R) { let est = {}, tC = -1e9, tP = -1e9, jefeAntes = null; const H = R.histeresis ?? 5; return s => { if (!V) return; const n = V.ac.currentTime, base = R.lugares[s.lugar]; if (s.combate) tC = n; if (s.peligro > .5) tP = n; const pelea = s.combate || n - tC < H, tenso = !pelea && (s.peligro > .5 || n - tP < H);
        const propia = base && CANC[base] && CANC[base].capas.combate && !R.combateAparte, id = s.jefe ? (R.jefes || {})[s.jefe] || R.jefe : pelea && R.combate && !propia ? R.combate : base; if (!id) { if (API.suena) API.para({ fundido: 2 }); return; } const C = CANC[id]; if (!C) throw new Error(`director: no hay canción «${id}»`);   /* si la canción del lugar tiene capa de combate, se queda y la enciende */
        if (API.suena !== id) { const pega = s.jefe || (pelea && id !== base); API.cambia(id, { en: pega ? 'pulso' : jefeAntes || est.pelea ? 'compas' : 'parte', remate: pega, recuerda: !s.jefe && id === base, fundido: pega ? 0 : R.fundido ?? 1.6 }); }
        const q = {}; if (C.capas.peligro) q.peligro = tenso || pelea ? 1 : 0; if (C.capas.combate) q.combate = pelea ? 1 : 0; if (s.capas) Object.assign(q, s.capas); const cambian = Object.keys(q).filter(k => puesta.capas[k] && puesta.capas[k].q !== q[k]); if (cambian.length) puesta.pon(q, { en: q.combate ? 'pulso' : 'compas', baja: 2.5 });
        const f = s.menu ? R.menuHz ?? 900 : s.hondo ? R.hondoHz ?? 500 : 0; if (f !== est.f) { API.filtro(f, .5); est.f = f; } const a = s.habla ? R.habla ?? .5 : s.menu ? .7 : 1; if (a !== est.a) { API.agacha(a, .4); est.a = a; } est.pelea = pelea; jefeAntes = s.jefe; }; },
    /* grabar: motor nuevo en un contexto sin tiempo real; se programa a trozos para no juntar miles de nodos */
    async render(id, o = {}) { const C = CANC[id], sr = o.sr || 44100, seg = o.seg ?? (C.bucle ? C.seg + (o.vueltas ? o.vueltas - 1 : 0) * C.segVuelta : C.seg) + (o.cola ?? 2.5), oc = new OfflineAudioContext(2, Math.ceil(sr * seg), sr), M = new Motor(oc, oc.destination, { graba: true, lineal: o.lineal, cuenta: o.cuenta, vol: o.vol });
      const capas = o.capas === 'todas' ? Object.fromEntries(Object.keys(C.capas).map(k => [k, 1])) : o.capas; const T = new Toca(M, C, { t0: .02, capas, desde: o.desde, solo: o.solo, calla: o.calla, semitonos: o.semitonos }); if (o.finNotas) T.corte = o.finNotas + .02; M.agenda(2.5); for (let t = 2; t < seg; t += 2) oc.suspend(t).then(() => { M.agenda(oc.currentTime + 2.5); oc.resume(); });
      const buf = await oc.startRendering(); buf.fallos = M.fallos || []; buf.fuentes = M.fuentes; return buf; } };
  Toca.prototype.enCompas = function (at) { let b = this.b, t = this.tb; const dC = this.dC(); while (t > at + .01) { t -= dC; b--; } while (t + dC <= at + .01) { t += dC; b++; } const n = this.C.compases.length; if (b >= n) b = this.C.vuelve + (b - n) % Math.max(1, n - this.C.vuelve); return Math.max(0, b); };
  return API; })();
if (typeof module !== 'undefined') module.exports = Musica;
