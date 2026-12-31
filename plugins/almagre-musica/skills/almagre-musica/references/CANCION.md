# Cómo se escribe una canción

## Los datos
| Campo | Qué es |
|---|---|
| `bpm` | pulsaciones por minuto. En 6/8, 9/8 y 12/8 el pulso es la negra con punto |
| `compas` | `4/4` (16 pasos, 4 por pulso) · `3/4` (12, 4) · `2/4` (8, 4) · `6/8` (6, 3) · `9/8` (9, 3) · `12/8` (12, 3) · `5/4` (20, 4) · `7/8` (14, 4) · o `[pasos, pasosPorPulso]` |
| `tono` | nota y modo: `d mixolidio`. Modos: mayor, menor, armonica, melodica, dorico, frigio, lidio, mixolidio, hijaz, penta, pentamenor, blues, tonos |
| `partes` | `{ A: { ac, mel, otraLinea… } }`. `ac` es obligatorio y manda en cuántos compases tiene la parte |
| `forma` | el orden: `'I A A2 B A3'`. `A2` usa la parte `A` si no hay una `A2` propia |
| `vuelve` | a qué sección salta el bucle, contando desde 0. Con introducción, 1 |
| `capas` | `{ base: [pistas], combate: [pistas] }`. La primera suena de entrada; las demás, cuando el juego las enciende. También `{ v0: 1, v: .8, pistas: [] }` |
| `nivel` | `calma` · `normal` · `pelea` · `remate`: el volumen al que la llevará `--iguala` |
| `sala` | `seca` · `sala` · `teatro` · `cueva` · `aire` |
| `swing` | 0 a .33: retrasa los pasos impares |
| `humano` | 1 por defecto; 0 = cuadriculado (8 bits) |
| `bucle: false`, `corta: true` | para remates |
| `ambiente: true` | no lleva melodía a propósito |

## Líneas: `'d4:3 a4:2 b4:1 | r:6'`
`nota:pasos`, compases separados por `|`. Si no pones duración, se queda la anterior. `r` silencio, `d4!` acento, `d4?` flojo, `d4+f4` dos a la vez, `=:4` alarga la última nota (sirve para ligar con el compás siguiente). Las notas en inglés: c d e f g a b, `#` y `b`. do central = `c4`.

## Acordes: `'D | C,D | G/B:4,A:2 | %'`
Varios en un compás se reparten por igual, o con `:pasos`. `%` repite. `/B` pone otro bajo. Tipos: (nada) m 5 6 m6 7 m7 maj7 mmaj7 sus2 sus4 7sus4 add9 madd9 9 m9 dim dim7 m7b5 aug.

## Pistas
Cada una lleva `inst` y **o** una `linea` **o** un `ritmo`.

| Campo | Qué hace |
|---|---|
| `linea: 'mel'` | toca esa línea de cada parte; donde no existe, calla |
| `ritmo` | un carácter por paso; varios compases con `\|`, que van rotando. `.` silencio, `-` se mantiene |
| `v` | volumen según su papel (los instrumentos ya están igualados) |
| `oct`, `dia` | octavas; y grados de la escala (`dia: -2` = tercera por debajo, `dia: 5` = sexta por encima) |
| `reg` | la nota MIDI (36 = c2, 48 = c3, 60 = c4) desde la que coloca un `ritmo`: el `1` es la primera fundamental que hay de `reg` hacia arriba y los demás grados se cuentan desde ella; `a` pone el acorde entero dentro de la octava de `reg`. Para verlo en notas: `verifica.py --rapido --notas` |
| `en`, `no` | en qué secciones suena o calla: `'A2 B'`, `'B*'` (todas las B) |
| `pan`, `sala` | −1 a 1; cuánto va a la reverberación |
| `corta` | qué parte de la nota suena (.5 = picado) |
| `crece: [.3, 1]` | sube a lo largo de la sección |
| `papel` | `melodia` · `voz` · `acomp` · `bajo` · `percusion`. Se deduce solo; pon `papel: 'voz'` cuando una pista doble la melodía sin ser la principal |
| `o` | del instrumento: `trem: 9` (cuerdas, laúd), `voc: 'aa'` (coro), `sfz`, `sordina`, `cae: -2` (metales) |

**Letras de un ritmo con notas:** `1 3 5 7` grados del acorde, `8 9 0` lo mismo una octava arriba (fundamental, tercera, quinta), `v` la quinta por debajo, `a` el acorde entero, `A` acentuado.
**De percusión:** cada instrumento tiene las suyas (`INSTRUMENTOS.md`); casi todos `x`, `X` fuerte y `o` flojo.

## Un remate
```js
Musica.cancion('llave', { titulo: 'Llave', bpm: 140, compas: '4/4', tono: 'd mayor', sala: 'sala', nivel: 'remate', bucle: false, corta: true, vol: 1, forma: 'A',
  partes: { A: { ac: 'G:4,A:4,D:8', mel: 'g4:2 b4:2 a4:2 c#5:2 d5:8' } },
  capas: { base: [ { inst: 'celesta', linea: 'mel', oct: 1, v: 1 }, { inst: 'arpa', ritmo: '1.5.1.5.13589...', reg: 50, v: .6, pan: -.3 } ] } });
```
De 1 a 5 s de notas; la cola de la sala va aparte. Suena encima de cualquier canción y se transporta a su tónica, pero no cambia de modo: si va a sonar sobre canciones mayores y menores, evita la tercera en la nota final o haz dos. En la tabla, su «dinám.» sale 0: es normal.

## Lo que `build.py` rechaza
Compases que no suman, notas o acordes mal escritos, instrumentos o letras que no existen, secciones que no están en la forma. Lo dice todo de una vez, con parte y compás.

## Un instrumento nuevo
Se añade en `motor/02_instrumentos.js` copiando el más parecido, con `cal: 1`, y se pasa `python scripts/calibra.py mi-musica`. Reglas: nace a volumen 0 (`M.env`), nada por encima de `M.tope`, y todo nodo se crea con las piezas de `M` (`M.osc`, `M.env`, `M.filtro`…) para que se desconecte solo al acabar.
