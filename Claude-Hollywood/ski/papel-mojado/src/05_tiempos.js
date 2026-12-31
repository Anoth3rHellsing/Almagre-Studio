/* PAPEL MOJADO · tiempos (s) y ayudas */
const K = { clac: 8, pop: 8.2, visita: 13.4, canto: 21.8, pan: 28.4, nube: 38, gota: 43.5, aviso: 45.5, pliega: 46.6, solos: 49.6, techo: 61.4, lluvia: 62.6, campo: 70.6, dentro: 78, sol: 87.4, vuelve: 88.6, cuerda: 92.4, mordisco: 100.2, cierra: 106.6, DUR: 111.5 };
const en01 = (t, a, b) => sm(clamp((t - a) / (b - a))), entre = (t, a, b) => t >= a && t < b, unaVez = f => { let q; return () => q || (q = f()); };
/* muelle: de 0 a 1 pasándose un poco, como el cartón al abrirse */
const muelle = s => s <= 0 ? 0 : s > 1.6 ? 1 : 1 - Math.exp(-4.6 * s) * Math.cos(10.5 * s);
const PX0 = [-660, 660], PZ0 = [-70, 760], ALTO = 830;   // la página: x, z. La del fondo mide lo mismo de alto que esta de hondo, para que el libro cierre
