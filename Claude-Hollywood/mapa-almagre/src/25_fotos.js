/* =====================================================================
   MAPA DE ALMAGRE · LAS FOTOS DE CADA SITIO (128×80 píxeles, con el elenco de verdad)
   Cada foto es una función que pinta en el lienzo activo (pen). fotoLienzo(id) la pinta una vez y la guarda.
   ===================================================================== */
const FW = 128, FH = 80;
const fCielo = (c1, c2, h = 50) => bandas(0, 0, FW, h, c1, c2, 6);
const fSuelo = (y, c1, c2) => D(0, y, FW, FH - y, c1, c2);
function fEstrellas(n, ymax, rnd) { for (let i = 0; i < n; i++) P(Math.floor(rnd() * FW), Math.floor(rnd() * ymax), rnd() < .3 ? '#fff6d0' : '#c8d0ff'); }
function fLuna(x, y, r, fondo) { E(x, y, r, r, '#fff4c8'); if (fondo) E(x + Math.round(r * .6), y - Math.round(r * .3), r, r, fondo); }
function fVentana(x, y, w, h, lit, marco = '#5a4a3a') { R(x - 1, y - 1, w + 2, h + 2, marco); R(x, y, w, h, lit ? '#ffd88a' : '#6a86a8'); if (!lit) R(x, y, w, 1, '#a8c8e8'); R(x + (w >> 1), y, 1, h, marco); R(x, y + (h >> 1), w, 1, marco); }
function fInterior(muro, muro2, suelo, suelo2, ys = 58) { R(0, 0, FW, ys, muro); for (let x = 0; x < FW; x += 6) R(x, 0, 2, ys, muro2); R(0, ys - 3, FW, 3, tono(muro, .7)); D(0, ys, FW, FH - ys, suelo, suelo2); for (let y = ys + 3; y < FH; y += 5) R(0, y, FW, 1, tono(suelo, .82)); }
function fAgua(y, c1, c2, t = 0, rnd) { R(0, y, FW, FH - y, c1); for (let j = y + 2; j < FH; j += 3) for (let x = (j * 7) % 11; x < FW; x += 9 + (j % 4)) R(x, j, 4, 1, c2); }
function fLadrillos(x, y, w, h, c1, c2) { R(x, y, w, h, c1); for (let j = 0; j < h; j += 4) { R(x, y + j, w, 1, c2); for (let i = (j / 4 % 2) * 4; i < w; i += 8) R(x + i, y + j, 1, 4, c2); } }
function fCuadro(x, y, w, h, c) { R(x - 1, y - 1, w + 2, h + 2, '#c8a050'); R(x, y, w, h, c); }
function fOla(x, y, cara) { E(x, y, 14, 10, '#3f9ad6'); E(x - 2, y - 2, 11, 8, '#5ab4ea'); E(x + 5, y - 6, 6, 4, '#eaf6ff'); P(x + 9, y - 3, '#eaf6ff');
  if (cara) { R(x - 5, y - 3, 2, 3, '#1a2a4a'); R(x + 1, y - 3, 2, 3, '#1a2a4a'); P(x - 5, y - 3, '#fff'); P(x + 1, y - 3, '#fff'); L(x - 5, y + 3, x + 2, y + 3, '#1a2a4a'); P(x - 6, y + 2, '#1a2a4a'); P(x + 3, y + 2, '#1a2a4a'); } }
function fBombillas(x0, x1, y, c = '#ffe08a') { for (let x = x0; x < x1; x += 3) P(x, y, c); }
function fToldo(x, y, w, c1, c2) { for (let i = 0; i < w; i++) R(x + i, y, 1, 5, Math.floor(i / 3) % 2 ? c1 : c2); for (let i = 0; i < w; i += 3) P(x + i + 1, y + 5, Math.floor(i / 3) % 2 ? c1 : c2); }
function fHumo(x, y, n, col, rnd) { for (let i = 0; i < n; i++) { const k = i / n; E(x + Math.round(Math.sin(i * 1.7) * 3 + k * 8), y - Math.round(k * 26), 2 + Math.round(k * 4), 1 + Math.round(k * 3), col); } }
const FOTOS = {
  /* ---------------- LA MANSIÓN ULLOA ---------------- */
  jardin(rnd) { fCielo('#1a1838', '#4a3a6a', 56); fEstrellas(30, 40, rnd); fLuna(108, 14, 7, null);
    R(30, 22, 64, 38, '#3a3448'); for (const tx of [26, 86]) { R(tx, 14, 14, 46, '#423c52'); for (let k = 0; k < 10; k++) R(tx + k * .7, 4 + k, 14 - k * 1.4, 1, '#2a2038'); }
    for (let k = 0; k < 12; k++) R(40 + k * 1.5, 10 + k, 44 - k * 3, 1, '#2a2038');
    for (const [x, y] of [[44, 30], [56, 30], [68, 30], [80, 30], [44, 44], [80, 44], [30, 26], [90, 26], [30, 40], [90, 40]]) fVentana(x, y, 5, 7, hash1(x + y) > .3, '#2a2030');
    R(58, 44, 10, 16, '#1a1020'); R(62, 44, 2, 16, '#0a0610'); fSuelo(60, '#2a3a2e', '#26342a'); camino([[63, 60], [63, 80]], 3, '#5a5650');
    for (let x = 0; x < FW; x += 3) { R(x, 62, 1, 12, '#14101a'); P(x, 61, '#14101a'); } R(0, 64, FW, 1, '#14101a'); R(0, 70, FW, 1, '#14101a');
    L(10, 79, 10, 50, '#241c1c'); L(10, 60, 2, 50, '#241c1c'); L(10, 56, 18, 46, '#241c1c'); L(14, 52, 20, 50, '#241c1c');
    SPR('pituca', {}, 108, 58); },
  biblioteca(rnd) { fInterior('#4a2a2a', '#42262a', '#5a3a2a', '#523424', 60);
    for (const sx of [2, 92]) { R(sx, 6, 34, 54, '#3a2418'); for (let y = 10; y < 58; y += 10) { R(sx + 2, y + 7, 30, 2, '#5a3a24'); for (let x = sx + 3; x < sx + 32; x += 2) R(x, y + Math.floor(hash1(x * y) * 3), 2, 7 - Math.floor(hash1(x * y) * 3), ['#8a3a3a', '#3a5a8a', '#4a7a4a', '#c8a050', '#6a4a7a'][Math.floor(hash1(x + y * 3) * 5)]); } }
    R(46, 26, 36, 34, '#8a7a6a'); R(46, 26, 36, 3, '#a89a8a'); R(52, 34, 24, 26, '#1a1010'); E(64, 54, 8, 5, '#f2802a'); E(64, 52, 5, 6, '#ffb84a'); E(64, 54, 2, 3, '#fff2a0');
    fCuadro(56, 8, 16, 12, '#3a4a3a'); E(64, 14, 3, 4, '#d8c8a8'); R(30, 66, 68, 10, '#6a2a3a'); R(32, 68, 64, 6, '#8a3a4a');
    SPR('evaristo', {}, 92, 64, true); },
  musica(rnd) { fInterior('#2a4a3a', '#26443a', '#6a4a30', '#604428', 58); fCuadro(14, 10, 14, 18, '#4a3a5a'); fCuadro(100, 10, 14, 18, '#5a3a3a'); fVentana(52, 8, 22, 26, 0, '#3a2a20'); fLuna(66, 14, 3, '#6a86a8');
    R(20, 44, 56, 12, '#141218'); R(20, 44, 56, 1, '#3a3640'); R(24, 56, 3, 14, '#141218'); R(70, 56, 3, 14, '#141218'); L(22, 44, 50, 26, '#141218'); L(23, 44, 51, 27, '#2a2630');
    for (let x = 22; x < 74; x += 3) { R(x, 52, 2, 4, '#f4f0e6'); P(x + 2, 52, '#141218'); } for (let x = 22; x < 74; x += 4) { P(x, 51, '#f4f0e6'); P(x + 1, 50, '#f4f0e6'); }
    P(36, 47, '#f24a4a'); P(56, 47, '#f24a4a'); R(84, 30, 2, 26, '#c8a050'); for (const dx of [-3, 0, 3]) { P(85 + dx, 29, '#ffe08a'); P(85 + dx, 28, '#fff6c0'); }
    SPR('rosaura', {}, 104, 62, true); },
  sotano(rnd) { fLadrillos(0, 0, FW, 62, '#3a4250', '#2a3040'); for (let i = 0; i < 6; i++) R(4 + i * 6, 30 + i * 6, 14, 6, '#5a5a62');
    R(90, 26, 14, 20, '#5a3a24'); R(90, 30, 14, 1, '#3a2418'); R(90, 40, 14, 1, '#3a2418'); R(106, 32, 12, 14, '#5a3a24'); R(106, 36, 12, 1, '#3a2418');
    fAgua(58, '#2a5a7a', '#4a8aaa'); R(0, 58, FW, 1, '#7ab4d4'); E(100, 20, 6, 4, '#ffe9a0'); R(99, 10, 2, 6, '#3a3640');
    SPR('fermin', { wide: true }, 40, 42); },
  /* ---------------- LA RIBERA ---------------- */
  casita(rnd) { fCielo('#7ac0ea', '#cfeaf6', 46); E(20, 46, 30, 8, '#7aa85a'); E(100, 48, 40, 10, '#6a9a50'); fSuelo(48, CL.pasto, CL.pasto3); fAgua(64, CL.rio, CL.rioL); R(0, 64, FW, 1, '#2d5f94');
    for (const x of [22, 30, 38, 46]) R(x, 50, 2, 22, '#4a3020'); R(16, 48, 38, 3, '#8a5a34'); R(18, 28, 34, 20, '#c9935a'); for (let y = 30; y < 48; y += 3) R(18, y, 34, 1, '#b07a44');
    for (let k = 0; k < 12; k++) R(14 + k, 28 - k, 42 - k * 2, 1, k % 2 ? '#c0583a' : '#a84a30'); fVentana(22, 34, 6, 6, 0); fVentana(42, 34, 6, 6, 0); R(32, 38, 6, 10, '#6a4430'); R(46, 12, 4, 8, '#7a6a5a');
    E(84, 30, 13, 11, '#3a7a44'); for (let x = 72; x < 97; x += 2) L(x, 26, x + (x < 84 ? -2 : 2), 46, '#5aa04e'); R(83, 36, 3, 12, '#5a3b26');
    SPR('tito', {}, 108, 62); },
  puente(rnd) { fCielo('#f2a86a', '#ffe0a8', 40); E(98, 18, 9, 9, '#fff0b0'); E(30, 42, 40, 8, '#8a9a5a'); E(110, 44, 30, 6, '#7a8a4a'); R(0, 40, FW, 6, '#7a9a50');
    R(76, 18, 26, 24, '#b8b0a0'); for (let k = 0; k < 9; k++) R(73 + k, 18 - k, 32 - k * 2, 1, '#7a5a44'); fVentana(84, 26, 6, 6, 1); E(70, 40, 10, 10, '#5a3a24'); E(70, 40, 8, 8, '#8a6040'); for (let k = 0; k < 4; k++) { const a = k * .785; L(70 - Math.cos(a) * 8, 40 - Math.sin(a) * 8, 70 + Math.cos(a) * 8, 40 + Math.sin(a) * 8, '#4a2a18'); }
    fAgua(46, '#4a80b0', '#f2c08a'); R(0, 46, FW, 1, '#3a6a9a');
    R(10, 52, 108, 5, '#a07850'); for (let x = 10; x < 118; x += 3) R(x, 52, 1, 5, '#7a5634'); R(10, 50, 108, 1, '#5a3a24'); for (let x = 12; x < 118; x += 12) R(x, 47, 1, 5, '#5a3a24');
    for (const x of [16, 40, 64, 88, 112]) R(x, 57, 2, 14, '#4a3020'); },
  huerto(rnd) { fCielo('#9ad0f0', '#e0f2fa', 30); fSuelo(30, '#7aa85a', '#86b462');
    for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) { const x = 10 + i * 22 + row * 6, y = 44 + row * 14, r = 5 + row; arbol(x, y, r, rnd); for (let k = 0; k < 4 + row; k++) P(x + Math.round((hash1(k + i * 9 + row) - .5) * r * 1.6), y - r + Math.round((hash1(k * 3 + i) - .5) * r * 1.4), '#8a3a8a'); }
    E(110, 74, 9, 6, '#b86a3a'); E(108, 72, 6, 4, '#d88a5a'); R(108, 74, 4, 3, '#3a2018'); for (let x = 0; x < FW; x += 4) R(x, 76, 1, 4, '#8a6a4a'); R(0, 77, FW, 1, '#8a6a4a'); },
  /* ---------------- LA PLAZA MAYOR ---------------- */
  fuente(rnd) { fCielo('#8ac8f0', '#d8eefa', 34); R(10, 6, 108, 30, '#efe2c4'); R(10, 6, 108, 3, '#9a4430'); for (let x = 14; x < 116; x += 8) fVentana(x, 14, 4, 6, 0); R(56, 0, 16, 36, '#e8d9b8'); E(64, 8, 4, 4, '#fff8e8'); Eo(64, 8, 4, 4, '#5a4a3a'); P(64, 6, CL.K); P(64, 7, CL.K); P(65, 8, CL.K);
    fSuelo(36, '#bcae96', '#c6b9a2'); for (let y = 40; y < FH; y += 5) R(0, y, FW, 1, '#a99b84');
    E(64, 66, 34, 9, '#8d8778'); E(64, 64, 32, 7, '#a6a090'); E(64, 64, 28, 5, CL.rio); E(60, 63, 10, 2, CL.rioL); R(60, 40, 8, 24, '#cfc8b6'); E(64, 40, 10, 3, '#d8d0c0'); E(64, 36, 5, 4, '#c8a050'); P(62, 35, CL.K); P(66, 35, CL.K); R(63, 38, 3, 1, CL.K);
    for (let k = 0; k < 14; k++) { const u = k / 14; P(64 + Math.round(u * 22), 40 + Math.round(u * u * 22 - u * 6), '#dff2ff'); P(64 - Math.round(u * 22), 40 + Math.round(u * u * 22 - u * 6), '#dff2ff'); }
    arbol(12, 56, 9, rnd); arbol(116, 56, 9, rnd); for (const [x, y] of [[8, 46], [16, 48], [112, 44], [120, 50]]) P(x, y, '#f29a2e'); R(40, 74, 3, 2, '#7a7a8a'); R(84, 76, 3, 2, '#8a8a9a'); },
  ayuntamiento(rnd) { fCielo('#7ac0ea', '#cfeaf6', 40); R(4, 22, 120, 58, '#efe2c4'); R(4, 22, 120, 4, '#9a4430'); R(48, 0, 32, 80, '#e8d9b8'); R(48, 0, 32, 2, '#9a4430');
    E(64, 12, 7, 7, '#fff8e8'); Eo(64, 12, 7, 7, '#5a4a3a'); L(64, 12, 64, 7, CL.K); L(64, 12, 67, 12, CL.K);
    for (const x of [10, 24, 36, 88, 100, 114]) { fVentana(x, 32, 6, 9, 0); fVentana(x, 52, 6, 9, 0); }
    R(50, 30, 28, 3, '#c8b896'); for (let x = 50; x < 78; x += 3) R(x, 33, 1, 5, '#8a7a5a'); R(50, 38, 28, 1, '#8a7a5a'); R(54, 22, 8, 6, '#c03a3a'); R(54, 22, 1, 10, '#5a5050'); fVentana(56, 40, 16, 14, 0);
    R(54, 60, 20, 20, '#6a4430'); R(63, 60, 2, 20, '#4a2a20'); R(44, 76, 40, 4, '#d8cdb8');
    SPR('prospero', {}, 98, 79); },
  teatro(rnd) { fCielo('#2a2a5a', '#6a4a8a', 30); fEstrellas(10, 20, rnd); R(4, 14, 120, 66, '#c9a07a'); R(4, 14, 120, 4, '#7a2e3a'); for (let k = 0; k < 6; k++) R(30 + k * 2, 8 + k, 68 - k * 4, 1, '#7a2e3a');
    R(14, 22, 100, 14, '#3a2a30'); fBombillas(15, 113, 23); fBombillas(15, 113, 34); TXTc('TEATRO PRINCIPAL', 64, 27, '#ffe7b0');
    R(14, 40, 100, 3, '#3a2a30'); for (const x of [18, 100]) { R(x, 46, 12, 18, '#f4e6c0'); R(x + 1, 47, 10, 8, '#c84a5a'); E(x + 6, 51, 3, 3, '#ffe08a'); R(x + 2, 57, 8, 1, '#5a3a3a'); R(x + 2, 59, 6, 1, '#5a3a3a'); }
    R(40, 46, 48, 34, '#5a1a24'); for (const x of [40, 64]) { R(x + 2, 48, 20, 30, '#7a2430'); E(x + 12, 60, 2, 2, '#f4d06a'); }
    SPR('severino', {}, 104, 79, true); },
  quiosco(rnd) { fCielo('#9ad0f0', '#e8f4fa', 44); for (let x = 0; x < FW; x += 8) { L(x, 6, x + 8, 10, '#f2f0e8'); P(x + 4, 9, ['#f24a6a', '#ffd84a', '#4ab4f2', '#6ad46a'][(x / 8) % 4]); P(x + 5, 10, ['#f24a6a', '#ffd84a', '#4ab4f2', '#6ad46a'][(x / 8) % 4]); }
    fSuelo(56, '#bcae96', '#c6b9a2'); E(54, 62, 40, 8, '#d9d2c4'); E(54, 60, 40, 6, '#e8e2d4'); for (const x of [18, 34, 54, 74, 90]) R(x, 26, 3, 34, '#5a5050'); for (let x = 18; x < 92; x += 3) R(x, 46, 1, 10, '#5a5050'); R(16, 46, 78, 1, '#5a5050');
    E(54, 24, 44, 8, '#8f97a6'); E(54, 20, 36, 7, '#b3bac6'); E(54, 15, 16, 5, '#c8ced8'); R(53, 4, 2, 8, '#5a5050'); P(54, 3, '#c8a050');
    SPR('pipa', {}, 108, 76, true); },
  /* ---------------- LA CALLE ALMAGRE ---------------- */
  molienda(rnd) { fLadrillos(0, 0, FW, 80, '#a85a3a', '#8a4a30'); R(8, 6, 112, 14, '#2b2420'); R(10, 8, 108, 10, '#3a302a'); TXTc('MOLIENDA RESERVA', 64, 11, '#f2dfa8');
    fToldo(6, 22, 116, '#f1ead6', '#2f7a5a'); R(10, 30, 70, 40, '#ffd890'); R(10, 30, 70, 1, '#5a3a28'); R(44, 30, 1, 40, '#5a3a28'); R(16, 50, 22, 12, '#9a9aa8'); R(18, 46, 6, 4, '#7a7a8a'); R(28, 46, 6, 4, '#7a7a8a'); R(16, 50, 22, 2, '#c8c8d4');
    for (let x = 50; x < 78; x += 6) { R(x, 52, 3, 4, '#f4f0e6'); R(x + 3, 53, 1, 2, '#f4f0e6'); } R(84, 30, 30, 50, '#5a3a28'); R(86, 32, 26, 46, '#7a4a30'); R(88, 34, 22, 20, '#ffd890'); E(108, 60, 1, 1, '#f4d06a');
    R(0, 74, FW, 6, '#cfc6b4'); SPR('valeria', {}, 64, 77); },
  hotel(rnd) { fCielo('#3a3a7a', '#e88aa8', 30); R(6, 10, 116, 70, '#e4c9c4'); R(6, 10, 116, 3, '#4a3a5a'); for (let y = 30; y < 62; y += 10) for (let x = 12; x < 120; x += 12) fVentana(x, y, 6, 6, hash1(x * y) > .4);
    R(20, 14, 88, 12, '#2a1c2a'); TXTc('HOTEL MEDIALUNA', 64, 18, '#ff8ac0'); for (let x = 22; x < 106; x += 2) { P(x, 15, '#ff4a9a'); P(x, 24, '#ff4a9a'); } E(112, 8, 6, 6, '#ffe9a0'); E(115, 6, 5, 5, '#3a3a7a');
    R(44, 62, 40, 18, '#7a3a4a'); R(48, 64, 32, 16, '#ffcf8a'); R(63, 64, 2, 16, '#7a3a4a'); R(40, 60, 48, 3, '#c8a050'); R(0, 76, FW, 4, '#cfc6b4');
    SPR('paz', {}, 98, 78, true); },
  azotea(rnd) { fCielo('#0e1030', '#3a2a5a', 60); fEstrellas(36, 50, rnd); for (let x = 0; x < FW; x += 10) { const h = 10 + Math.floor(hash1(x) * 20); R(x, 60 - h, 10, h, '#1a1838'); for (let k = 0; k < 4; k++) P(x + 2 + Math.floor(hash1(x + k) * 6), 62 - h + Math.floor(hash1(x * k) * h), '#ffd27a'); }
    R(0, 60, FW, 20, '#4a4050'); R(0, 60, FW, 2, '#6a6070'); R(0, 58, FW, 2, '#3a3040'); R(92, 10, 2, 50, '#b0b0bc'); for (let k = 0; k < 4; k++) L(84 + k, 14 + k * 8, 102 - k, 14 + k * 8, '#b0b0bc'); P(93, 8, '#ff6aa8'); P(93, 7, '#ff6aa8');
    for (let r = 4; r < 20; r += 6) Eo(93, 9, r, r, 'rgba(255,106,168,.4)'); R(20, 30, 40, 12, '#2a1c2a'); TXTc('88.8', 40, 34, '#ff8ac0'); R(18, 42, 2, 18, '#5a5050'); R(60, 42, 2, 18, '#5a5050');
    R(100, 64, 16, 12, '#e8e8f0'); E(108, 70, 4, 4, '#9ab4d4'); SPR('lola', {}, 70, 74); },
  estudio(rnd) { fInterior('#e8d8b8', '#e0cfae', '#9a6a44', '#8e623e', 56); fVentana(80, 8, 36, 28, 0, '#7a5a3a'); bandas(80, 8, 36, 28, '#ffd08a', '#ffefc8', 3); R(97, 8, 2, 28, '#7a5a3a'); R(80, 21, 36, 2, '#7a5a3a');
    R(4, 44, 50, 16, '#6a4a6a'); R(4, 40, 50, 6, '#f4f0e6'); R(4, 38, 12, 6, '#f4f0e6'); R(4, 46, 50, 2, '#8a6a8a'); fCuadro(22, 10, 16, 20, '#c86a3a'); E(30, 20, 4, 5, '#b8733a');
    R(60, 26, 12, 8, '#2a2a30'); TXT('8:30', 61, 28, '#ff5a4a'); R(84, 60, 30, 3, '#d8b8a0');
    SPR('teo', { tired: true }, 74, 72); },
  cuartob(rnd) { fInterior('#b8c8a8', '#b0c0a0', '#8a7060', '#806858', 56); fVentana(8, 10, 22, 20, 1); R(40, 8, 18, 30, '#7a5a3a'); TXT('4B', 45, 14, '#ffe7b0'); E(52, 26, 1, 1, '#c8a050');
    R(70, 30, 30, 22, '#3a3a40'); R(73, 33, 24, 16, '#7ab4c8'); for (let y = 34; y < 49; y += 2) R(73, y, 24, 1, '#8ac4d8'); L(80, 30, 74, 18, '#9a9aa8'); L(90, 30, 96, 18, '#9a9aa8'); R(80, 52, 10, 4, '#3a3a40');
    R(4, 52, 44, 14, '#c84a4a'); R(4, 48, 44, 6, '#d85a5a'); R(4, 48, 6, 18, '#b83a3a'); R(42, 48, 6, 18, '#b83a3a'); R(108, 34, 2, 30, '#5a5050'); E(109, 32, 6, 4, '#f2e6b8');
    SPR('fermin', {}, 30, 60); },
  kiosko(rnd) { fCielo('#8ac8f0', '#d8eefa', 40); fLadrillos(0, 0, FW, 60, '#d8c8a8', '#c8b898'); for (let x = 6; x < FW; x += 30) fVentana(x, 8, 12, 14, 0);
    R(14, 26, 70, 46, '#2f6a4a'); R(10, 22, 78, 6, '#3f8a5a'); R(10, 22, 78, 1, '#5aa070'); R(20, 32, 58, 22, '#1f4a34'); TXTc('EL ECO', 49, 36, '#f4f0e0');
    for (let x = 22; x < 76; x += 9) { R(x, 44, 8, 9, '#f4f0e6'); R(x + 1, 45, 6, 1, '#3a3a3a'); R(x + 1, 47, 4, 1, '#9a9a9a'); R(x + 1, 49, 6, 1, '#9a9a9a'); if (x % 2) R(x + 4, 46, 3, 3, '#c84a4a'); }
    R(0, 72, FW, 8, '#cfc6b4'); SPR('anselmo', {}, 104, 76, true); },
  /* ---------------- EL PARQUE DEL INVERNADERO ---------------- */
  estanque(rnd) { fCielo('#8ac8f0', '#e0f2fa', 30); for (let i = 0; i < 9; i++) arbol(8 + i * 15, 36, 8 + (i % 3) * 2, rnd); fSuelo(34, CL.pasto3, CL.pasto);
    E(64, 60, 64, 18, '#8d8a78'); E(64, 60, 62, 16, CL.rio2); E(64, 60, 60, 15, CL.rio); for (let j = 50; j < 76; j += 3) for (let x = (j * 5) % 13; x < FW; x += 14) R(x, j, 5, 1, CL.rioL);
    for (const [x, y] of [[16, 56], [104, 66], [26, 70], [110, 52]]) { E(x, y, 4, 2, '#4f9a4a'); P(x + 1, y - 1, '#e88ab0'); } for (const x of [4, 8, 120, 124]) { L(x, 60, x, 46, '#4f8a46'); R(x, 44, 1, 3, '#7a5634'); }
    SPR('ramiro', { spy: true }, 58, 64); R(46, 62, 26, 3, CL.rio); R(46, 62, 26, 1, CL.rioL);
    for (const [i, x] of [[0, 80], [1, 92], [2, 104]]) { const c = elencoCanvas('ramiro', { chick: true }); PEN.g.drawImage(c, 0, 6, c.width, c.height - 6, x, 58 + i, 9, 7); R(x - 1, 64 + i, 11, 1, CL.rioL); } },
  cuartel(rnd) { R(0, 0, FW, FH, '#1e3a44'); for (let x = 0; x < FW; x += 16) R(x, 0, 1, 60, '#2a4a54'); R(0, 14, FW, 1, '#2a4a54'); R(0, 40, FW, 1, '#2a4a54');
    for (const x of [16, 100]) { E(x, 24, 9, 9, '#8a9aa0'); E(x, 24, 7, 7, '#2a6a8a'); E(x - 2, 22, 3, 2, '#5aa0c0'); P(x + 2, 26, '#f2a24a'); P(x + 3, 26, '#f2a24a'); }
    E(58, 22, 10, 11, '#3a7aa0'); E(58, 26, 8, 7, '#5aa0c8'); for (let k = 0; k < 8; k++) R(58 - k * .8, 12 + k, Math.max(1, k * 1.6), 1, '#5aa0c8'); TXTc('A.G.U.A.', 58, 36, '#bfe8ff');
    R(0, 58, FW, 22, '#3a3a44'); D(0, 60, FW, 20, '#3a3a44', '#34343e'); R(30, 50, 60, 4, '#7a5634'); R(32, 54, 3, 14, '#5a3a24'); R(85, 54, 3, 14, '#5a3a24');
    R(70, 44, 10, 6, '#d8433a'); R(72, 42, 6, 2, '#d8433a'); R(74, 46, 2, 2, '#8a2a2a'); R(40, 40, 16, 10, '#2a2a30'); R(42, 42, 12, 6, '#5ad4a0');
    SPR('rosa', {}, 22, 76); SPR('tetera', {}, 100, 76, true); },
  invernadero(rnd) { fCielo('#9ad0f0', '#e8f6fa', 50); fSuelo(64, CL.pasto3, CL.pasto); camino([[64, 64], [64, 80]], 4, CL.tierra);
    R(10, 34, 108, 30, '#e8eef0'); R(12, 36, 104, 28, '#9ad6dc'); for (let x = 12; x < 116; x += 8) R(x, 36, 1, 28, '#f4f8f8'); R(12, 48, 104, 1, '#f4f8f8');
    E(64, 34, 30, 22, '#e8eef0'); E(64, 34, 28, 20, '#a6dce2'); R(30, 34, 68, 2, '#e8eef0'); for (let k = -24; k <= 24; k += 6) L(64, 13, 64 + k, 34, '#f4f8f8'); R(63, 6, 2, 8, '#5a6a70');
    for (let i = 0; i < 24; i++) { const x = 16 + Math.floor(rnd() * 96), y = 40 + Math.floor(rnd() * 20); E(x, y, 3, 2, rnd() < .5 ? '#4f9a5a' : '#6fb35a'); }
    for (let x = 16; x < 112; x += 9) { L(x, 36, x + 6, 46, 'rgba(255,255,255,.5)'); } R(58, 50, 12, 14, '#5a7a78'); R(63, 50, 2, 14, '#3a5a58'); },
  reserva(rnd) { R(0, 0, FW, FH, '#bfe6e0'); for (let x = 0; x < FW; x += 12) L(x, 0, x, 50, '#f4f8f8'); for (let k = 0; k < 4; k++) Eo(64, 70, 70 - k * 2, 70 - k * 2, '#e8f4f4');
    for (let i = 0; i < 6; i++) palmera(8 + i * 22, 64, 26 + (i % 2) * 8); for (let i = 0; i < 14; i++) E(Math.floor(rnd() * FW), 50 + Math.floor(rnd() * 12), 6, 4, ['#2f8a44', '#3f9a50', '#1d6a3a'][i % 3]);
    D(0, 62, FW, 18, '#5a4030', '#523a2c'); R(36, 66, 56, 6, '#4f8fd0'); R(30, 62, 68, 3, '#a07850'); for (let x = 30; x < 98; x += 3) R(x, 62, 1, 3, '#7a5634');
    for (let i = 0; i < 10; i++) P(Math.floor(rnd() * FW), 50 + Math.floor(rnd() * 14), ['#f25a7a', '#ffd84a', '#c86af2'][i % 3]); SPR('hortensia', {}, 104, 76, true); },
  /* ---------------- BRASA Y BRUMA (el paseo de la Bruma) ---------------- */
  brasaFachada(rnd) { fCielo('#4a4a8a', '#f2a07a', 40); fAgua(46, '#4a6aa0', '#f2b08a'); R(0, 46, FW, 1, '#f2c8a0');
    R(8, 22, 76, 50, '#5a3a30'); for (let k = 0; k < 10; k++) R(4 + k, 22 - k, 84 - k * 2, 1, k % 2 ? '#b8733a' : '#d08a4a'); R(66, 4, 8, 14, '#7a4a34'); fHumo(70, 2, 8, 'rgba(240,242,246,.8)', rnd);
    R(16, 28, 60, 14, '#2a1a14'); TXTc('BRASA Y BRUMA', 46, 33, '#f6c66a'); for (const x of [40, 50]) { P(x, 24, '#ffe14a'); R(x - 1, 25, 3, 1, '#ffe14a'); P(x - 1, 26, '#ffe14a'); P(x + 1, 26, '#ffe14a'); }
    fVentana(16, 48, 14, 12, 1, '#3a2420'); fVentana(62, 48, 14, 12, 1, '#3a2420'); R(38, 48, 16, 24, '#2a1a14'); R(40, 50, 12, 22, '#ffb06a');
    R(0, 72, FW, 8, '#b78a5a'); for (let x = 0; x < FW; x += 4) R(x, 72, 1, 8, '#8a6440'); for (const x of [94, 118]) { R(x, 52, 1, 20, '#3a3640'); R(x - 1, 50, 3, 3, '#ffe9a0'); }
    PEN.g.globalAlpha = .45; for (let i = 0; i < 6; i++) R(Math.floor(rnd() * 100), 40 + i * 6, 30 + Math.floor(rnd() * 30), 2, '#ffffff'); PEN.g.globalAlpha = 1; },
  brasaCocina(rnd) { R(0, 0, FW, 50, '#d8dee4'); for (let y = 0; y < 50; y += 5) for (let x = (y / 5 % 2) * 4; x < FW; x += 8) R(x, y, 7, 4, '#e8eef2'); R(10, 0, 108, 14, '#9aa4ae'); R(10, 14, 108, 2, '#6a747e');
    for (const x of [20, 34, 48]) { L(x, 16, x, 22, '#5a5050'); E(x, 26, 5, 4, '#c87a3a'); E(x - 1, 25, 3, 2, '#e8a060'); }
    R(0, 50, FW, 30, '#aab4be'); R(0, 50, FW, 2, '#d8e0e8'); for (let x = 0; x < FW; x += 10) R(x, 52, 1, 28, '#9aa4ae');
    R(64, 42, 40, 8, '#3a3a40'); for (const x of [72, 92]) { E(x, 40, 6, 2, '#2a2a30'); for (let k = 0; k < 8; k++) P(x + Math.round(Math.sin(k * 2.1) * 4), 38 - k * 2, k < 4 ? '#ffb84a' : '#f2602a'); } E(92, 30, 8, 10, 'rgba(255,140,40,.6)'); E(92, 32, 5, 7, '#ffd84a');
    SPR('teo', {}, 40, 66); },
  brasaPase(rnd) { R(0, 0, FW, FH, '#3a3a44'); fLadrillos(0, 0, FW, 40, '#e8eef2', '#c8d0d8'); R(0, 6, FW, 2, '#5a5050'); for (let x = 6; x < FW; x += 14) { R(x, 8, 9, 10, '#f8f4e8'); R(x + 1, 10, 7, 1, '#3a3a3a'); R(x + 1, 12, 5, 1, '#8a8a8a'); R(x + 1, 14, 6, 1, '#8a8a8a'); }
    for (const x of [24, 64, 104]) { R(x - 8, 22, 16, 3, '#5a5050'); E(x, 26, 6, 2, 'rgba(255,170,90,.7)'); }
    R(0, 44, FW, 8, '#c8d0d8'); R(0, 44, FW, 1, '#f4f8fa'); for (const x of [20, 44, 84, 108]) { E(x, 42, 8, 2, '#f8f8f4'); E(x, 41, 3, 1, ['#c84a3a', '#6aaa4a', '#e8a04a', '#8a4a6a'][x % 4]); P(x + 2, 40, '#4a8a3a'); }
    D(0, 52, FW, 28, '#5a5a66', '#545460'); SPR('rosa', {}, 64, 76); },
  brasaTerraza(rnd) { fCielo('#141838', '#3a3a6a', 46); fEstrellas(26, 36, rnd); fLuna(104, 12, 6, null); fAgua(44, '#2a3a6a', '#8a8ac0'); R(96, 44, 16, 1, '#fff4c8');
    PEN.g.globalAlpha = .35; for (let i = 0; i < 8; i++) R(Math.floor(rnd() * 110), 40 + i * 2, 20 + Math.floor(rnd() * 20), 1, '#e8e8ff'); PEN.g.globalAlpha = 1;
    R(0, 56, FW, 24, '#7a5a40'); for (let x = 0; x < FW; x += 4) R(x, 56, 1, 24, '#6a4a34'); for (let x = 0; x < FW; x++) { const y = 6 + Math.round(Math.sin(x / FW * Math.PI) * 6); P(x, y, '#3a3640'); if (x % 6 === 0) { P(x, y + 1, '#ffd27a'); P(x, y + 2, '#ffe9a0'); } }
    R(46, 58, 36, 3, '#f4f0e6'); R(62, 61, 3, 12, '#5a5050'); E(64, 56, 2, 1, '#ffd27a'); P(64, 54, '#ff9a4a');
    SPR('valeria', { blush: true }, 34, 76); SPR('teo', { happy: true }, 96, 76, true); },
  /* ---------------- LA PLAYA ---------------- */
  chiringuito(rnd) { fCielo('#6ab8f0', '#d8f0fa', 34); fAgua(34, '#2f8ac0', '#bfe8f8'); fSuelo(48, CL.arena, CL.arena2); R(0, 48, FW, 2, CL.arenaM);
    R(14, 30, 50, 34, '#3f9ad6'); for (let k = 0; k < 10; k++) R(8 + k * .5, 30 - k, 62 - k, 1, k % 2 ? '#d6b46a' : '#c8a050'); R(20, 36, 38, 10, '#f4f0e6'); TXTc('LA OLA', 39, 39, '#2f6aa6');
    R(16, 50, 46, 4, '#a07850'); for (const x of [72, 100]) { L(x, 46, x, 70, '#f4f0e6'); E(x, 44, 10, 4, x > 80 ? '#e84a4a' : '#f2c94c'); E(x - 3, 43, 3, 1, '#fff'); }
    R(84, 70, 22, 6, '#f6a6c8'); SPR('ivan', {}, 46, 72); },
  torre(rnd) { fCielo('#6ab8f0', '#d8f0fa', 30); fAgua(30, '#2f8ac0', '#bfe8f8'); fOla(92, 40, true); fSuelo(56, CL.arena, CL.arena2); R(0, 56, FW, 2, CL.arenaM);
    for (const x of [20, 44]) R(x, 30, 3, 44, '#f4f0e6'); L(22, 40, 44, 60, '#f4f0e6'); L(22, 60, 44, 40, '#f4f0e6'); R(14, 18, 38, 14, '#f4f0e6'); R(14, 18, 38, 3, '#e84a4a'); R(18, 22, 30, 6, '#7ab4d4');
    R(48, 2, 1, 18, '#5a5050'); R(49, 2, 10, 6, '#e84a4a'); TXT('OLGA LA OLA', 66, 64, '#2f6aa6'); },
  muelle(rnd) { fCielo('#f2906a', '#ffd8a0', 40); E(40, 40, 10, 10, '#fff0b0'); fAgua(40, '#4a7ab0', '#f2b08a'); R(0, 40, FW, 1, '#f8d0a8');
    E(116, 40, 20, 6, '#6a6a7a'); R(108, 14, 7, 26, '#f4f0e6'); for (let y = 16; y < 40; y += 6) R(108, y, 7, 3, '#d8433a'); R(107, 10, 9, 4, '#3a3640'); R(109, 6, 5, 4, '#ffe9a0');
    for (let k = 0; k < 40; k++) { const u = k / 40, y = 52 + Math.round(u * 26), w = 4 + Math.round(u * 40); R(64 - w, y, w * 2, 1, k % 3 ? '#a07850' : '#7a5634'); }
    for (const [x, y] of [[50, 52], [78, 52], [40, 62], [88, 62]]) R(x, y, 2, 10, '#4a3020'); P(80, 20, '#f8f8f8'); P(79, 19, '#f8f8f8'); P(81, 19, '#f8f8f8'); },
  helados(rnd) { fCielo('#6ab8f0', '#d8f0fa', 30); fAgua(30, '#2f8ac0', '#bfe8f8'); fSuelo(50, CL.arena, CL.arena2); R(0, 50, FW, 2, CL.arenaM);
    R(64, 44, 44, 22, '#f6eee0'); R(64, 44, 44, 3, '#f6b0c8'); TXTc('HELADOS', 86, 52, '#c86a8a'); E(72, 68, 4, 4, '#3a3640'); E(100, 68, 4, 4, '#3a3640'); E(72, 68, 2, 2, '#9a9aa8'); E(100, 68, 2, 2, '#9a9aa8');
    R(85, 14, 2, 30, '#5a5050'); E(86, 14, 24, 7, '#f6b0c8'); for (let x = 64; x < 110; x += 8) E(x, 16, 4, 3, '#a8e0f0'); E(86, 9, 10, 3, '#fff0f4');
    for (const [x, c] of [[70, '#f6b0c8'], [78, '#fff4c8'], [94, '#a8e0c0']]) { R(x, 40, 3, 4, '#d8a060'); E(x + 1, 39, 2, 2, c); }
    SPR('beige', { happy: true }, 36, 74); },
  /* ---------------- LAS GUARIDAS (con candado) ---------------- */
  presa(rnd) { fCielo('#1a2030', '#3a4a5a', 40); for (let i = 0; i < 60; i++) L(Math.floor(rnd() * FW), Math.floor(rnd() * 70), 0, 0, 'rgba(0,0,0,0)');
    R(10, 20, 108, 46, '#8a8a96'); for (let y = 24; y < 66; y += 6) R(10, y, 108, 1, '#6c6c7a'); for (let x = 18; x < 118; x += 16) R(x, 20, 1, 46, '#6c6c7a'); R(10, 18, 108, 3, '#b4b4c0');
    for (const x of [30, 64, 98]) { E(x, 50, 6, 6, '#3a3a48'); E(x, 50, 4, 4, '#5a6a7a'); L(x - 4, 50, x + 4, 50, '#c8a050'); L(x, 46, x, 54, '#c8a050'); }
    fAgua(66, '#2a4a6a', '#6a8ab0'); for (let i = 0; i < 70; i++) { const x = Math.floor(rnd() * FW), y = Math.floor(rnd() * 76); L(x, y, x - 1, y + 3, 'rgba(180,200,230,.55)'); }
    TXTc('A.L.M.A.', 64, 30, '#ffd84a'); SPR('becario', {}, 110, 66, true); },
  pico(rnd) { fCielo('#9ac0e8', '#e8f0fa', 50); for (const [x, t, w] of [[30, 20, 40], [70, 4, 56], [112, 24, 34]]) for (let y = t; y < 64; y++) { const k = (y - t) / (64 - t), ww = Math.round(w * k); R(x - ww, y, ww, 1, k < .35 ? CL.nieve : CL.roca); R(x, y, ww, 1, k < .35 ? CL.nieve2 : CL.roca2); }
    fSuelo(62, '#f2f6ff', '#e0e8f8'); R(40, 44, 48, 20, '#a8c8e0'); R(40, 44, 48, 2, '#f2f6ff'); for (let x = 44; x < 86; x += 8) fVentana(x, 50, 4, 5, 1); TXTc('BALNEARIO', 64, 38, '#3a5a7a');
    L(0, 20, 128, 2, '#3a3640'); R(18, 15, 6, 5, '#d8433a'); for (let i = 0; i < 20; i++) P(Math.floor(rnd() * FW), Math.floor(rnd() * 60), '#ffffff'); SPR('tempano', {}, 104, 76, true); },
  toalla(rnd) { fCielo('#6ab8f0', '#d8f0fa', 40); fAgua(40, '#2f6aa6', '#7ab4e0'); E(64, 54, 54, 16, '#c8ad7a'); for (let y = 16; y < 54; y++) { const w = Math.round(14 + (y - 16) * 1.1); R(64 - w, y, w, 1, CL.roca); R(64, y, w, 1, CL.roca2); }
    E(64, 18, 16, 4, CL.roca3); E(64, 18, 14, 3, '#4f8fd0'); E(60, 17, 5, 1, '#bfe4ff'); TXTc('MONTE TOALLA', 64, 72, '#f4f0e6'); SPR('secamanos', {}, 104, 60, true); },
  rejilla(rnd) { fCielo('#6a7080', '#9aa0aa', 60); for (let x = 0; x < FW; x += 12) { const h = 26 + Math.floor(hash1(x) * 30); R(x, 70 - h, 11, h, '#7a8090'); for (let y = 72 - h; y < 68; y += 4) for (let i = 2; i < 10; i += 3) P(x + i, y, '#5a6070'); }
    R(54, 2, 20, 70, '#5a6070'); R(54, 2, 20, 2, '#8a90a0'); for (let y = 6; y < 70; y += 4) R(57, y, 14, 1, '#7a8090'); TXT('99', 60, 8, '#ffd84a');
    for (let i = 0; i < 80; i++) { const x = Math.floor(rnd() * FW), y = Math.floor(rnd() * 76); P(x, y, 'rgba(200,210,230,.6)'); }
    R(0, 70, FW, 10, '#4a5060'); for (let x = 0; x < FW; x += 8) R(x, 74, 4, 1, '#c8c8c8'); SPR('duplex', {}, 100, 78, true); },
  isla(rnd) { fCielo('#6a7080', '#b0b4ba', 40); fAgua(40, '#4a5a70', '#8a9ab0'); R(20, 30, 70, 20, '#7a7a84'); R(20, 30, 70, 3, '#9a9aa4'); R(84, 22, 18, 10, '#6a6a74'); R(24, 26, 60, 4, '#5a5a64');
    fHumo(54, 24, 9, 'rgba(90,90,100,.8)', rnd); for (let i = 0; i < 6; i++) R(30 + i * 10, 36, 6, 2, '#2a2a30'); TXTc('SINERGIA S.A.', 54, 42, '#c8c8d0');
    SPR('becario', { wide: true }, 106, 74, true); },
};
const FOTO_CACHE = {};
function fotoLienzo(id) { if (FOTO_CACHE[id]) return FOTO_CACHE[id]; const [c, g] = lienzo(FW, FH); pen(g); try { FOTOS[id](mRng(id.length * 97 + id.charCodeAt(0))); } catch (e) { console.error('foto', id, e); } FOTO_CACHE[id] = c; return c; }
