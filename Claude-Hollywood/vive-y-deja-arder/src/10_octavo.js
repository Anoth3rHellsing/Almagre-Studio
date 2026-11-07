/* =====================================================================
   VIVE Y DEJA ARDER · EL OCTAVO, la cerilla N.º 8 de la caja de A.G.U.A. (el villano de fuego)
   Una cerilla de seguridad de unos 34 cm (como el ala de Ramiro): el palo de pino claro con su veta, la cabeza roja con la gota de
   A.G.U.A. impresa en blanco y, encima, la llama, que es su cara: dos ojos blancos de puro calor dentro del fuego, sin boca (habla
   crepitando: la llama se aviva). El contorno de la llama es rojo oscuro (no negro): se lee como fuego y no como una pegatina.
   Paleta de fuego: blanco amarillo en el corazón (abajo), naranja en el cuerpo (donde van los ojos: así se leen), rojo en los bordes.
   Opciones del cuadro (frame(o)):
     ph 0…3 (el cuadro de la llama: Math.floor(t * 10) % 4), llama 0…1 (tamaño: 0 = apagada; el hilo de humo lo pone la escena),
     palo 1…0 (lo que queda de palo sin quemar; lo quemado, negro y retorcido desde arriba; con palo < 1 la cabeza ya es carbón),
     azul (la llamita azul de cuando se apaga), talk (la llama se aviva: más alta, con lenguas y una chispa), blink, wide,
     angry (rendijas inclinadas hacia dentro, con ceja de brasa), sad (las rendijas al revés: la pena), miedo (muy abiertos, con
     una pupila de brasa, y tiemblan con ph), hit (ojos en X).
   Se lee a 30 px (la llama, dos puntos blancos y el palo) y a 300 px (cada cuadro de la llama cambia la punta y las lenguas).
   ===================================================================== */
Object.assign(MOODS, { fuego: { cps: 17, every: 2, pitch: .82, wave: 'sawtooth', vol: .045, dur: .05 } });
ELENCO.octavo = {
  nombre: 'El Octavo', rol: 'La cerilla N.º 8 de la caja de A.G.U.A.; la hicieron para una sola vez', pelicula: 'Vive y deja arder',
  voz: { base: 130, paso: 1.03, onda: 'sawtooth' },
  pal: { K: PXK, d: [118, 26, 16], R: [226, 62, 26], O: [255, 140, 34], Y: [255, 212, 84], W: [255, 248, 206], T: [255, 255, 255], e: [176, 40, 18],
    z: [30, 44, 120], b: [52, 92, 230], B: [96, 160, 255], C: [214, 236, 255],
    H: [204, 36, 32], h: [138, 20, 24], j: [240, 104, 84], P: [236, 208, 152], p: [204, 168, 112], q: [168, 128, 80],
    N: [30, 26, 26], n: [64, 54, 52], E: [255, 120, 40] },
  cell: 1.6, foot: 7, faceRect: [0, 0, 15, 19],
  frame(o = {}) {
    const W_ = 15, Hh = 26, cx = 7, g = gridBlank(W_, Hh), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    const ph = ((Math.floor(o.ph ?? 0) % 4) + 4) % 4, L = clamp(o.llama ?? 1), az = !!o.azul, palo = clamp(o.palo ?? 1);
    const HT = 13, ST = 18, SB = 24;   // la cabeza (13…17), el palo (18…24), la fila 25 para el contorno
    /* ---- la llama: un lagrimón con la punta que se mece, rojo en el borde, naranja donde van los ojos, amarillo y blanco abajo ---- */
    const FL = az ? { R: 'b', O: 'B', Y: 'C', W: 'C', e: 'z' } : { R: 'R', O: 'O', Y: 'Y', W: 'W', e: 'e' };
    const Fh = L > .01 ? Math.max(2, Math.round(11 * L)) + (o.talk && L > .2 ? 1 : 0) : 0;
    const yb = HT, ytip = yb - Fh + 1, sway = [0, 1, 0, -1][ph] * (Fh > 5 ? 1.4 : .6), maxHW = lerp(1, 4.3, clamp(L * 1.25)) + (o.talk ? .35 : 0);
    const rows = [];
    for (let r = 0; r < Fh; r++) { const u = (r + .5) / Fh, sh = u < .74 ? Math.pow(u / .74, 1.2) : 1 - Math.pow((u - .74) / .26, 2) * .3, hw = Math.max(.4, maxHW * sh), xc = cx + sway * Math.pow(1 - u, 1.6);
      const x0 = Math.round(xc - hw), x1 = Math.round(xc + hw), y = ytip + r; rows.push([y, x0, x1, u]);
      for (let x = x0; x <= x1; x++) { const dd = Math.min(x - x0, x1 - x); let c;
        if (dd === 0) c = u > .86 ? 'O' : 'R';
        else if (u < .66) c = 'O';
        else { const dc = Math.abs(x - Math.round(xc)); c = dc === 0 && u > .8 ? 'W' : dc <= 1 ? 'Y' : 'O'; }
        set(x, y, FL[c]); } }
    /* las lenguas de los lados y la chispa de arriba (cambian con ph; talk: más) */
    if (Fh > 5) { const lk = [[.32, -1], [.5, 1], [.28, 1], [.45, -1]][ph], R_ = rows[Math.min(rows.length - 1, Math.round(lk[0] * Fh))]; if (R_) { const xx = lk[1] < 0 ? R_[1] - 1 : R_[2] + 1; set(xx, R_[0], FL.R); set(xx + lk[1], R_[0] - 1, FL.R); }
      if (o.talk) { const R2 = rows[Math.round(Fh * .55)]; if (R2) { set(R2[1] - 1, R2[0], FL.R); set(R2[2] + 1, R2[0], FL.R); set(R2[1] - 1, R2[0] - 1, FL.O); set(R2[2] + 1, R2[0] - 1, FL.O); } set(cx + (ph % 2 ? 1 : -1), ytip - 2, FL.Y); }
      else if (ph % 2) set(Math.round(cx + sway * .6) + (ph === 1 ? -1 : 1), ytip - 2, FL.O); }
    /* ---- los ojos (la cara es la llama): blancos, con su cuenca de rojo oscuro para que se lean ---- */
    if (Fh >= 3) { const big = Fh >= 7, ye = yb - Math.round(Fh * (big ? .58 : .55)), tr = o.miedo ? (ph % 2 ? 1 : 0) : 0, eye = 'T', lid = FL.e;
      if (!big) { for (const ex of [cx - 1, cx + 1]) set(ex, ye, o.blink ? FL.Y : eye); set(cx, ye, lid); }
      else for (const sd of [-1, 1]) { const ex = sd < 0 ? cx - 2 + tr : cx + 1 + tr, E = (dx, dy, c = eye) => set(sd < 0 ? ex + dx : ex + 1 - dx, ye + dy, c);
        /* dx = 0 es el lado de fuera, 1 el de dentro (se refleja para el ojo derecho) */
        const cuenca = (pts) => { for (const [dx, dy] of pts) E(dx, dy, lid); };
        if (o.hit) { E(-1, -1); E(1, -1); E(0, 0); E(-1, 1); E(1, 1); }
        else if (o.blink) { cuenca([[-1, 1], [0, 2], [1, 2]]); E(0, 1); E(1, 1); }
        else if (o.angry) { cuenca([[-1, 1], [0, 2], [1, 2], [-1, -1], [0, -1], [1, 0]]); E(-1, -1, 'd'); E(0, -1, 'd'); E(1, 0, 'd'); E(-1, 0); E(0, 0); E(0, 1); E(1, 1); }
        else if (o.sad) { cuenca([[-1, 2], [0, 2], [1, 1]]); E(1, -1, 'd'); E(0, -1, 'd'); E(-1, 0, 'd'); E(1, 0); E(0, 0); E(0, 1); E(-1, 1); }
        else if (o.wide || o.miedo) { cuenca([[-1, 2], [0, 2], [1, 2]]); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!(dx === 1 && Math.abs(dy) === 1 && o.miedo)) E(dx, dy); if (o.miedo) E(0, 1, 'd'); }
        else { cuenca([[-1, 0], [-1, 1], [0, 2], [1, 2]]); E(0, 0); E(1, 0); E(0, 1); E(1, 1); } }
      if (big && !o.wide && !o.miedo && !o.hit) { set(cx, ye, lid); set(cx, ye + 1, lid); } }
    /* ---- la cabeza: el botón rojo de la cerilla, con la gota de A.G.U.A. impresa (carbón si el palo ya ha empezado a quemarse) ---- */
    const quem = palo < .985, HC = quem ? ['N', 'n', 'n'] : ['H', 'h', 'j'];
    for (const [y, a, b] of [[HT, cx - 2, cx + 2], [HT + 1, cx - 3, cx + 3], [HT + 2, cx - 3, cx + 3], [HT + 3, cx - 2, cx + 2], [HT + 4, cx - 1, cx + 1]]) for (let x = a; x <= b; x++) set(x, y, x >= b - (y < HT + 3 ? 1 : 0) ? HC[1] : (x === a && y <= HT + 2) ? HC[2] : HC[0]);
    if (!quem) { set(cx - 1, HT + 1, 'T'); set(cx - 2, HT + 2, 'T'); set(cx - 1, HT + 2, 'T'); set(cx - 2, HT + 3, 'T'); set(cx - 1, HT + 3, 'T'); }
    else if (L > .01) { set(cx - 3, HT + 2, 'E'); set(cx + 1, HT + 3, 'E'); }
    /* ---- el palo de pino: veta clara, lo quemado negro, más fino y retorcido desde arriba, y la brasa en el borde ---- */
    const nq = Math.round((1 - palo) * (SB - ST + 1));
    for (let y = ST; y <= SB; y++) { const k = y - ST;
      if (k < nq) { const sh = (k % 3 === 1) ? 1 : (k % 3 === 2 ? 0 : -1) * (k % 2); set(cx + sh, y, 'N'); set(cx + sh + (k % 2 ? -1 : 1), y, k % 2 ? 'n' : 'N'); }
      else { set(cx - 1, y, 'P'); set(cx, y, (k % 3 === 1) ? 'p' : 'P'); set(cx + 1, y, 'q'); if (k === nq && nq > 0 && L > .01) { set(cx - 1, y, 'E'); set(cx, y, 'E'); } } }
    /* ---- contorno: rojo oscuro alrededor del fuego, el de siempre en lo demás ---- */
    const out = gridOutline(g), FLC = az ? 'bBC' : 'ROYW';
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W_; x++) if (out[y][x] === 'K' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[y + dy] && FLC.includes(g[y + dy][x + dx]))) out[y][x] = az ? 'z' : 'd';
    return out;
  },
};
Object.assign(ALTO, { octavo: 34, patitoKF: 26, caudal: 110, junta: 140 });
/* LA JUNTA, CON LUZ (desde «Las goteras son eternas» ya se les ve): en esta película los tres archivadores dejan de ser una mancha negra
   (sobre el fondo oscuro de la bóveda no se leían) y son archivadores viejos de chapa gris, con polvo y los tiradores sin brillo:
   el cuadro de Beige con su paleta apagada. Solo cambia aquí; la Junta de las demás películas sigue en sombra. */
ELENCO.junta = { ...ELENCO.junta, frame: o => ELENCO.beige.frame({ ...o, angry: true }),
  pal: { ...ELENCO.beige.pal, B: [120, 116, 110], b: [92, 88, 84], H: [86, 86, 92], h: [62, 62, 70], M: [128, 112, 80], m: [150, 156, 160], R: [70, 40, 44], r: [52, 30, 34], E: [120, 96, 90] } };
