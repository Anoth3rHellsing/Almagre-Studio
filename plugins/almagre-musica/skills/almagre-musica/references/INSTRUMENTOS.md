# Instrumentos

*Generado por `scripts/instrumentos.py`: no se edita a mano.* Todos están igualados: con `v: 1` suenan igual de fuerte. El rango es donde suenan bien; `verifica.py` avisa si te sales.

## Se apagan solos: cuerda pulsada, arcos cortos, bajos y timbal
| `inst` | Rango | Para |
|---|---|---|
| `pizz` | c2–g6 | comedia, sigilo, pasos de puntillas |
| `arpa` | g1–c7 | arpegios, magia, transiciones |
| `kantele` | g2–f#6 | frío, cuento, nórdico |
| `laud` | d2–g5 | melodía de desierto o taberna; `o: { trem: 9 }` |
| `guitarra` | e2–b5 | acordes de camino y taberna |
| `clave` | c2–d6 | nobleza, burocracia, intriga |
| `spiccato` | g1–g6 | motor de pelea o de viaje |
| `contrabajo` | e1–c4 | bajo de casi todo lo acústico |
| `bajo` | e1–c4 | bajo eléctrico: pelea, ciudad |
| `timbal` | c2–a3 | solemne, jefe; se afina con el acorde |

## Láminas y campanas
| `inst` | Rango | Para |
|---|---|---|
| `celesta` | c4–e7 | brillo, sueño, hallazgo |
| `cajita` | c4–d7 | infancia, recuerdo; `o: { roto: 1 }` la desafina |
| `vibrafono` | f3–f6 | noche de ciudad, misterio amable |
| `marimba` | a2–g6 | selva, cueva, curiosidad |
| `campana` | c3–c7 | distancia, iglesia, aviso; pocas notas |

## Aguantan la nota: cuerda, voz, viento, fuelles, fondos y 8 bits
| `inst` | Rango | Para |
|---|---|---|
| `cuerdas` | e1–c7 | colchón de acordes; `o: { trem: 11 }` tensión, `sordina` |
| `violin` | g3–c7 | melodía cantada, viaje |
| `violonchelo` | c2–c5 | melodía triste o bajo cantado |
| `coro` | d2–g5 | lo sagrado, segunda fase; `o: { voc: "aa" }` |
| `organo` | c2–g6 | jefe, templo |
| `acordeon` | g2–g6 | taberna, puerto, vals |
| `zanfona` | d3–c6 | folclore, bordón con melodía |
| `silbido` | g4–e7 | camino, soledad con humor |
| `flauta` | c4–c7 | campo, segunda voz aguda |
| `ocarina` | c4–f6 | bosque, inocencia |
| `fagot` | bb1–a4 | bajo cómico, torpeza |
| `clarinete` | d3–f6 | melodía cálida, misterio en grave |
| `metales` | d2–bb5 | acordes con golpe; `o: { sfz: 1 }` |
| `trompeta` | g3–d6 | pelea, victoria |
| `trompa` | f2–g5 | heroico, amplio, pelea |
| `tuba` | e1–bb3 | bajo de marcha, cosa enorme |
| `cuerno` | c2–f4 | llamada lejana, nieve, vikingo |
| `colchon` | c2–e6 | fondo que no se nota |
| `cristal` | c4–d7 | hielo, magia, vacío |
| `pulso12` | c2–e7 | 8 bits, fino |
| `pulso25` | c2–e7 | 8 bits, melodía |
| `pulso50` | c2–e7 | 8 bits, hueco |
| `triangulo` | c2–e7 | 8 bits, bajo o flauta |

## Percusión
Cada letra del `ritmo` es un golpe.

| `inst` | Letras | Para |
|---|---|---|
| `bombo` | `x` normal · `X` fuerte · `o` flojo | batería |
| `caja` | `x` normal · `X` fuerte · `o` flojo · `r` roce suave | batería |
| `charles` | `x` normal · `X` fuerte · `o` flojo · `a` abierto | batería |
| `plato` | `x` normal · `X` fuerte · `o` flojo · `s` crece hasta el golpe siguiente | solo al empezar una parte |
| `toms` | `g` grave · `m` medio · `a` agudo · `G` grave, fuerte · `M` medio, fuerte · `A` agudo, fuerte | redobles, tribal |
| `tambor` | `x` normal · `X` fuerte · `o` flojo | combate, marcha, guerra |
| `marco` | `b` grave, al centro · `B` grave, al centro, fuerte · `a` agudo, al borde · `A` agudo, al borde, fuerte · `r` roce | pandero grande: folclore, paseo |
| `darbuka` | `D` dum (grave) · `t` tak (agudo) · `k` tak flojo · `s` palmada | desierto |
| `pandereta` | `x` normal · `X` fuerte · `o` flojo | baile, estribillo |
| `palmas` | `x` normal · `X` fuerte · `o` flojo | taberna, fiesta |
| `madera` | `x` normal · `X` fuerte · `o` flojo · `a` agudo · `g` grave | reloj, gotas, comedia |
| `castanuelas` | `x` normal · `o` flojo · `r` repique | adorno |
| `maraca` | `x` normal · `X` fuerte · `o` flojo | pulso suave |
| `triangulo_metal` | `x` normal · `o` flojo · `m` apagado | brillo suelto |
| `yunque` | `x` normal · `X` fuerte · `o` flojo | fragua, máquina |
| `redoble` | `x` normal · `o` flojo | puente que lleva a otra parte |
| `impacto` | `x` normal · `X` fuerte · `o` flojo | golpe de cine; uno por canción |
