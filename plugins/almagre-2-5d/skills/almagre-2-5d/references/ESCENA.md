# Montar una escena que se vea bien (sirve igual en Almagre 2D y 2.5D)

## Orden
1. **Planta** con medidas reales: SKI mide 161, una puerta 90×200, una barra 95, un techo 280, una casa de dos plantas 300–380, un árbol 300–380. `verifica.py . --planta ID T` la escribe en texto.
2. **Tres profundidades siempre:** algo cerca (z menor que la del personaje: hierba, una valla, una roca), la acción (z 150–350) y algo lejos (`p.fondo` a 2500–4500). La profundidad es lo que distingue a estas series de un juego plano.
3. **Luz**, después **materiales y cosas**, después **aire** (partículas, niebla).

## Decorado
- `M.nombre({c: [r, g, b]})`: ladrillo, yeso, madera, parque, hormigon, asfalto, hidraulica, marmol, grava, cesped, acero, barro (baldosa de barro), adoquin, arena (también camino de tierra), tablones, teja, papel, azulejo, chapa, terciopelo, silleria, liso, agua, nieve. `M.pinta(w, h, g => {…})` para pintar la tuya en cm.
- `FILM.pixel: 2.6` pasa los materiales a pixel art (serie SKI). `FILM.pixel: 0` los deja pintados con acuarela (serie de Ramiro Lagos): los personajes siguen siendo píxel.
- `p.cosa(nombre, {en: [x, z], alto, sem, mece})`: arbol, pino, seta, mata, hierba, roca, farol, banco, valla, cartel (`txt`), cajon, barril, nube. Cambia `sem` y `alto` entre las repetidas.
- `p.fondo('montes' | 'bosque' | 'ciudad', {z, alto, ancho, color, nieve, luces})`: dos capas, la de atrás más clara y azul. El suelo tiene que llegar hasta el fondo (misma `z`) o se verá una franja vacía en el horizonte.
- `p.casa({en: [x, z], ancho, alto, pared, tejado, toldo, luz: 0…1})`: `luz` es la proporción de ventanas encendidas; `nieve: true` blanquea el tejado.
- **Las opciones de cada pieza** (`pino {nieve}`, `valla {ancho}`, `arbol {flor}`…): `python scripts/api.py pino`.

## Una pieza propia con el pincel de píxeles
```js
const cofre = (() => { let q; return () => { if (q) return q; const p = new Px(26, 18), R = rampa([150, 96, 54], 5, .5);   // 26×18 píxeles, y hacia abajo
  p.rect(1, 4, 24, 13, R, .5); p.bola(13, 6, 12, 5, R, { y1: 6 }); p.rect(1, 7, 24, 1, [60, 40, 34]); p.rect(11, 6, 4, 4, [240, 200, 90]);
  p.contorno([30, 24, 28]); return q = p.acaba(2.6, [13, 17]); }; })();   // cm por píxel, y qué columna y fila toca el suelo
// p.cosa(cofre(), { en: [80, 260], id: 'cofre' })   ·   D.cosa(cofre(), { en: [80, 0, 260], alabeo: 4 })
```
Usa la misma medida de píxel que los sprites (2,6 SKI, unos 3 Almagre): mezclar tamaños de píxel es lo que más delata un decorado ajeno. Lo que brilla va con `p.luce(x, y, w, h, color)`.
- **Llevar algo en la mano:** `D.cosa` con la misma `x` e `y` que el actor más la mano (en SKI, unos 25 cm delante y 60 de alto; en un trasgo, 30 y 45) y `z` 2 cm menor. El verificador puede decir que quien lo lleva está «tapado»: ese aviso se ignora.
- **Tumbar o desplegar un recorte (solo 2.5D):** `inclina: 90` lo deja tendido hacia el fondo y `0`, de pie.

## Luz
- Empieza por `horaLuz(h, {focos})`: 10 mañana, 17,5 tarde dorada, 19 ocaso, 22 noche. Interiores: además `tinte: [160, 126, 130]` (solo 2D) y focos cálidos.
- `focos: [{en: [x, y, z], col, k, radio}]`: ponlo unos 40 cm **delante** de la bombilla o la chimenea, no dentro. La lámpara dibujada brilla sola, pero no ilumina.
- `niebla: {k: .2–.4, col}` separa los planos del fondo; sin ella, un bosque es una mancha.
- De noche, con montes y bosque al fondo, dales colores bien distintos y `niebla.k` ≤ .15, o se funden en una sola mancha.
- La cara de SKI es blanca y la capa negra: que detrás de la capa haya algo claro o medio, nunca negro.

## Cámara
- `encuadra(escena, t, ['ski', 'brusca'], {plano})`: general, entero, medio, primero. Deja sitio arriba si alguien habla (si aun así la caja toca la cabeza, `techo: .3`) y sirve en vertical; un `travel` a mano hay que revisarlo aparte con `--vertical`. Con `t` fijo la cámara queda quieta; con `t` sigue al sujeto.
- `travel(t, [[t0, cámara], [t1, cámara]])` para recorridos. Un traveling lateral lento con tres profundidades es el plano más agradecido de este estilo.
- Transiciones: `entra: 'mosaico'` (la de la casa), `'disolver'`, `'negro'`.

## Diálogo
Cada personaje habla en su propio material (la nota arrugada de SKI, la ficha de Ramiro…): sale solo. `mood`: normal, prisa, tecnico, sueno, agotado; con el reparto de SKI, además grito, bajito, lento, pensar, seco, abuela, viejo, pedante. Frases de menos de 60 letras.
