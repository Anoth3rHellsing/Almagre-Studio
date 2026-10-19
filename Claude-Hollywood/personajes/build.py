"""Catálogo del elenco pixel: python build.py → catalogo.html (una ficha por personaje con sus cuadros)."""
import os
here = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(here, 'src', 'elenco.js'), encoding='utf-8').read()
page = r'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Elenco pixel</title>
<style>
:root { --bg:#f3ecdc; --fg:#2a211c; --dim:#7a6c5c; --card:#fbf7ee; --line:#d9ccb2; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --bg:#1d1916; --fg:#f1e8d6; --dim:#a89a86; --card:#27221d; --line:#3b332b; } }
:root[data-theme="dark"] { --bg:#1d1916; --fg:#f1e8d6; --dim:#a89a86; --card:#27221d; --line:#3b332b; }
body { margin:0; background:var(--bg); color:var(--fg); font:16px/1.45 Georgia, serif; padding:24px 16px 48px; }
h1 { font-size:28px; margin:0 0 4px; } p.sub { color:var(--dim); margin:0 0 24px; max-width:70ch; }
.grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 420px), 1fr)); gap:16px; }
.card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:16px; }
.card h2 { margin:0; font-size:21px; } .card .rol { color:var(--dim); font-style:italic; margin:2px 0 12px; }
.frames { display:flex; flex-wrap:wrap; gap:10px; align-items:flex-end; }
.frames figure { margin:0; text-align:center; font:12px/1.2 ui-monospace, monospace; color:var(--dim); }
canvas { image-rendering:pixelated; display:block; background:repeating-conic-gradient(rgba(127,127,127,.12) 0 25%, transparent 0 50%) 0 0/8px 8px; }
</style></head><body>
<h1>Elenco pixel · mundo de Almagre</h1>
<p class="sub">Todos los personajes de este mundo son sprites de 8 bits nítidos sobre escenarios en acuarela. Cada ficha guarda su paleta, su cuadrícula y sus cuadros, y su voz de bleeps (nota base y onda) para las cajas de diálogo.</p>
<div class="grid" id="g"></div>
<script>
''' + js + r'''
const FR = { teo: [['quieto', {}], ['parpadeo', { blink: true }], ['dormido', { sleep: true }], ['sorpresa', { wide: true, mouthO: true }], ['feliz', { happy: true }], ['agotado', { tired: true, flat: true }], ['corre', { legL: 2 }], ['zuecos', { clogs: true, legR: 1 }], ['cuaderno', { top: 'cuaderno', clogs: true }], ['café', { cup: true, clogs: true }], ['sorbo', { cup: true, sip: true, happy: true, clogs: true }], ['sonrojo', { blush: true, happy: true }], ['enamorado', { love: true, blush: true }]],
  lola: [['quieta', {}], ['feliz', { happy: true, phones: true }], ['canta', { sing: true, phones: true }], ['triste', { sad: true }], ['llora', { sad: true, tears: true }], ['gafas', { shades: true, happy: true }]],
  paz: [['quieta', {}], ['feliz', { happy: true }], ['emocionada', { happy: true, tears: true }], ['triste', { sad: true }]],
  prospero: [['quieto', {}], ['feliz', { happy: true }], ['habla', { talk: true }], ['alcalde', { happy: true, sash: true }], ['con flor', { happy: true, sash: true, flower: true }], ['sin sombrero', { sad: true, noHat: true }], ['sorpresa', { wide: true }]],
  clemencia: [['quieta', {}], ['feliz', { happy: true }], ['habla', { talk: true }], ['triste', { sad: true }]],
  pipa: [['quieta', {}], ['feliz', { happy: true }], ['sorpresa', { wide: true }], ['corre', { legL: 1 }]],
  bruno: [['quieto', {}], ['feliz', { happy: true }], ['aburrido', { blink: true }], ['sorpresa', { wide: true }]],
  hortensia: [['quieta', {}], ['feliz', { happy: true }], ['habla', { talk: true }], ['tierra', { dirt: true, happy: true }], ['triste', { sad: true }]],
  beige: [['quieto', {}], ['risa', { laugh: true }], ['furioso', { angry: true, point: true }], ['sorpresa', { wide: true }], ['de fiesta', { party: true, laugh: true }]],
  becario: [['quieto', {}], ['enfadado', { angry: true }], ['camina', { legL: 1 }]],
  tito: [['quieto', {}], ['feliz', { happy: true }], ['habla', { talk: true }], ['ciruelas', { happy: true, fill: 'ciruelas' }], ['tarro', { wide: true, fill: 'tarro' }], ['mojado', { sad: true, wet: true, mud: true, tears: true }], ['rebosa', { happy: true, fill: 'todo', scarf: true }]],
  tarifa: [['quieto', {}], ['risa', { laugh: true }], ['furioso', { angry: true, talk: true }], ['corre', { legL: 1, angry: true }], ['mojado', { wet: true, wide: true }], ['fuera de servicio', { wet: true, broken: true, empty: true }]],
  ramiro: [['nada', {}], ['cuac', { quack: true }], ['patito', { chick: true }], ['agente', { spy: true, feet: true }], ['gafas', { spy: true, shades: true, feet: true }], ['kárate', { spy: true, chop: true, angry: true, feet: true, kick: true }]],
  valeria: [['quieta', {}], ['guiño', { wink: true }], ['feliz', { happy: true }], ['sorpresa', { wide: true, mouthO: true }], ['sonrojo', { blush: true, happy: true }], ['enamorada', { love: true, blush: true }], ['triste', { sad: true }]],
  rosa: [['quieta', {}], ['parpadeo', { blink: true }], ['feliz', { happy: true }], ['camina', { legL: 1 }]],
  fermin: [['quieto', {}], ['parpadeo', { blink: true }], ['linterna', { arms: 'torch' }], ['grito', { mouthO: true, wide: true, arms: 'up', melt: true, sweat: true }], ['corre', { legL: 2, arms: 'torch', wide: true }], ['feliz', { happy: true }], ['sonrisa', { smile: true, arms: 'torch' }], ['aspiradora', { arms: 'hose', happy: true }], ['teléfono', { arms: 'phone', flat: true }], ['sábana', { sheet: true, arms: 'up', ph: 1 }], ['empapado', { wet: true, wide: true }], ['espalda', { back: true, arms: 'torch' }]],
  severino: [['quieto', {}], ['paraguas', { umbrella: true, lantern: true }], ['sorpresa', { wide: true, mouthO: true }], ['feliz', { happy: true, card: true }], ['parpadeo', { blink: true }]],
  rosaura: [['flota', { ph: 0 }], ['flota 2', { ph: 2 }], ['enfadada', { angry: true, arms: 'up', ph: 1 }], ['canta', { mouthO: true, ph: 3 }], ['adiós', { arms: 'wave', laugh: true }]],
  evaristo: [['flota', { ph: 0 }], ['¡buu!', { arms: 'up', mouthO: true, ph: 1 }], ['susto', { wide: true, mouthO: true }], ['enfadado', { angry: true }], ['adiós', { arms: 'wave', ph: 2 }]],
  pituca: [['flota', { ph: 0 }], ['risa', { laugh: true, ph: 2 }], ['¡te encontré!', { arms: 'up', mouthO: true }], ['susto', { wide: true, mouthO: true }], ['adiós', { arms: 'wave', laugh: true }]],
  candela: [['quieta', {}], ['feliz', { happy: true }], ['enfadada', { angry: true }], ['con hilo', { thread: true }], ['llama negra', { flame: 'negro', hurt: true, thread: true }], ['sin llama', { flame: 'off', smoke: true, sad: true }], ['de niña', { nino: true, happy: true }]],
  lucio: [['quieto', { lidded: true }], ['sonrisa', { smirk: true }], ['furioso', { angry: true }], ['con hilo', { thread: true, lidded: true }], ['hilo de oro', { thread: true, gold: true, sad: true }], ['de niño', { nino: true }]],
  pabilo: [['quieto', {}], ['tímido', { sad: true }], ['Verdín', { flame: 'verdin', scarf: 'verdin' }], ['con cinta', { flame: 'verdin', scarf: 'verdin', ribbon: true, happy: true }], ['de niño', { nino: true }]],
  ofelia: [['quieta', {}], ['media sonrisa', { smirk: true }], ['feliz', { happy: true }], ['la marca', { mark: true, sad: true }], ['con cinta', { ribbon: true, happy: true }]],
  cirila: [['quieta', {}], ['habla', { talk: true }]], apagador: [['quieto', {}], ['sorpresa', { wide: true }]],
  brote: [['quieto', {}], ['feliz', { happy: true }]], tetera: [['quieta', {}], ['parpadeo', { blink: true }]], aguada: [['quieta', {}], ['parpadeo', { blink: true }]] };
const G = document.getElementById('g');
for (const id in ELENCO) { const E = ELENCO[id], d = document.createElement('div'); d.className = 'card';
  d.innerHTML = `<h2>${E.nombre}</h2><div class="rol">${E.rol} · <span>${E.pelicula}</span> · voz ${E.voz.base} Hz ${E.voz.onda}</div><div class="frames"></div>`;
  const fr = d.querySelector('.frames');
  for (const [n, o] of (FR[id] || [['quieto', {}]])) { const c = elencoCanvas(id, o), k = 4, v = document.createElement('canvas'); v.width = c.width * k; v.height = c.height * k; const g = v.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, v.width, v.height); const f = document.createElement('figure'); f.appendChild(v); f.insertAdjacentHTML('beforeend', `<figcaption>${n}</figcaption>`); fr.appendChild(f); }
  G.appendChild(d); }
</script></body></html>'''
open(os.path.join(here, 'catalogo.html'), 'w', encoding='utf-8').write(page)
print('ok catalogo.html')
