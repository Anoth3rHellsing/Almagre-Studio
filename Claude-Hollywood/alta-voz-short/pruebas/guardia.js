/* La guardia de memoria de las pruebas: en esta máquina se renderiza a la vez la película (dos navegadores de ~3,2 GB cada uno).
   · antes de abrir: si quedan menos de 4500 MB disponibles, no se abre (sale con código 2);
   · mientras corre: si bajan de `minimo` MB, cierra SU navegador (solo el suyo, por su pid) antes de que el OOM elija a otro.
   uso: const guardia = require('./guardia'); guardia.antes(); const b = await chromium.launch(); const g = guardia(b); … g.parar() → pico de RSS (MB) */
const { execSync } = require('child_process'), fs = require('fs');
const disponible = () => +fs.readFileSync('/proc/meminfo', 'utf8').match(/MemAvailable:\s+(\d+)/)[1] / 1024;
function rssArbol(pid) { const L = execSync('ps -eo pid,ppid,rss --no-headers').toString().trim().split('\n').map(l => l.trim().split(/\s+/).map(Number)), hijos = {};
  for (const [p, pp, r] of L) (hijos[pp] = hijos[pp] || []).push([p, r]); let s = 0; const ver = p => { for (const [q, r] of hijos[p] || []) { s += r; ver(q); } }; ver(pid); return s / 1024; }
function guardia(browser, minimo = 1300) { const pid = process.pid; let pico = 0;   /* lo mío: los procesos que cuelgan de este node (el navegador que ha lanzado) */
  const iv = setInterval(() => { let d = 0, r = 0; try { d = disponible(); r = pid ? rssArbol(pid) : 0; } catch (e) { return; } if (r > pico) pico = r;
    if (d < minimo) { console.log(`GUARDIA: quedan ${d | 0} MB disponibles (mi navegador, ${r | 0} MB): lo cierro`); clearInterval(iv); try { const L = execSync('ps -eo pid,ppid --no-headers').toString().trim().split('\n').map(l => l.trim().split(/\s+/).map(Number)); for (const [q, pp] of L) if (pp === pid) try { process.kill(q, 'SIGKILL'); } catch (e) { } } catch (e) { } process.exit(3); } }, 400);
  return { parar: () => { clearInterval(iv); return Math.round(pico); } }; }
/* con ESPERA=segundos (variable de entorno) espera a que haya memoria, mirando cada 3 s, en vez de salir */
guardia.antes = (min = 4500) => { let d = disponible(); const fin = Date.now() + 1000 * +(process.env.ESPERA || 0);
  while (d < min && Date.now() < fin) { execSync('sleep 3'); d = disponible(); }
  if (d < min) { console.log(`no abro el navegador: ${d | 0} MB disponibles (< ${min})`); process.exit(2); } return d; };
guardia.disponible = disponible;
module.exports = guardia;
