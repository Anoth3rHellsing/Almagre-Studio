/* CARTÓN · PÁGINA 3: EL CASTILLO (esbozo para la prueba) */
PAGS[3] = { suelo: unaVez(() => M.pinta(1320, 830, (g, w, h) => { for (let j = 0; j < 9; j++) for (let i = 0; i < 14; i++) { g.fillStyle = (i + j) % 2 ? '#7fae6a' : '#93c07a'; g.fillRect(i * 96, j * 94, 96, 94); } })), fondo: unaVez(() => M.pinta(1320, 830, (g, w, h) => { ['#5b4a86', '#7a5c9a', '#a877a6', '#dc9aa4', '#f6c39a'].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, h * i * .17, w, h); }); })) };
LUCES[3] = () => horaLuz(10.5, { az: 222, el: 40, k: .8, ambiente: .62, nubes: 0, niebla: { k: .02, col: [200, 206, 214] } });
