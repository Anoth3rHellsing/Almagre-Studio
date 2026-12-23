/* FUERA DE CÁMARA · lo común: los relojes, la lista de carga y las ayudas de siempre. Todos los nombres nuevos acaban en FC. */
let T_FC = 0;                                          // el reloj del montaje
const LOAD_FC = [];                                    // [[texto, función]] de la carga
let POS = {};                                          // anclas de los bocadillos: quién → x de pantalla (unidades)
const blinkFC = (t, s) => { const q = (t * .9 + s * 7.31) % 4.1; return q > 3.95 || (q > 1.62 && q < 1.72 && (Math.floor(t * .22 + s * 3) % 3 === 0)); };
function hablaFC(who, t = T_FC) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
const pasoFC = (t, per = .15) => { const s = Math.floor(t / per) % 4; return s === 0 ? { legL: 0, legR: 1 } : s === 2 ? { legL: 1, legR: 0 } : { legL: 1, legR: 1 }; };
/* un valor por tramos: L = [[t, v], …]; suave entre uno y otro */
function porFC(t, L, f = sm) { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const [a, va] = L[i - 1], [b, vb] = L[i], k = f((t - a) / (b - a)); return Array.isArray(va) ? va.map((v, j) => lerp(v, vb[j], k)) : lerp(va, vb, k); } return L[L.length - 1][1]; }
/* una cámara por tramos: L = [[t, {x, y, z, zoom, tx, ty}], …] */
function camFC(t, L, f = eio) { const D = { x: 0, y: -100, z: 0, zoom: 1, tx: 0, ty: 0 }; let a = L[0], b = L[0]; for (let i = 0; i < L.length; i++) { if (t >= L[i][0]) { a = L[i]; b = L[i + 1] || L[i]; } } const k = a === b ? 0 : f(clamp((t - a[0]) / (b[0] - a[0]))), o = {}; for (const q in D) o[q] = lerp(a[1][q] ?? D[q], b[1][q] ?? D[q], k); return o; }
const pulsoFC = (t, a, b, fi = .3, fo = .3) => clamp(Math.min((t - a) / fi, (b - t) / fo));
const temblorFC = (t, a, n = 1) => [(Math.sin(t * 61) + Math.sin(t * 37.3)) * a * n, (Math.sin(t * 53.7) + Math.sin(t * 71.1)) * a * n];
const llamaFC = (t, s = 0) => .86 + .09 * Math.sin(t * 9.1 + s) + .06 * Math.sin(t * 17.3 + s * 2.1) + .05 * Math.sin(t * 5.3 + s * .7);
