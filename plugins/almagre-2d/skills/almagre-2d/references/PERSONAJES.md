# Personajes de las dos series

`D.actor(id, {en, giro, f, …})`. Todos caminan solos con `ruta()`: los pies van con la distancia recorrida. La boca se mueve sola al hablar.

## Reparto de SKI (32×48 píxeles o más, por animaciones)
`f: { anim: 'tajo' }` elige la animación; `desde: 3.2` dice cuándo empieza (las de una vez se quedan en el último cuadro); `f: { anim, i: 4 }` fija un cuadro. Si `src/` nombra a uno de ellos, `build.py` incluye el reparto (0,3 MB).

| id | alto | animaciones |
|---|---|---|
| `ski` | 161 cm | reposo, andar, correr · **pelea:** guardia, tajo, tajoH, tajoArriba, estocada, parada, contra, esquiva, rodar, golpe, recibe, espadaAtascada, eter · **caídas:** tropiezo, caida, arrastrarse, levantarse, enderezar · **gestos:** alzar, senala, senalaAtras, escucha, firma, piensa, palpa, rasca, susto, miraAtras, miraArriba, miraMano, cruz, apoyado, agachado, agachadoSenala, mano, taza, bebe, llora · **sentarse:** sentadoBorde, sentadoBalda, sentadoMesa · **esfuerzo:** trepa, empuja, tira, arrastra, carga, cargaAnda, ariete, cabezazo, puntillas, agachadoAnda, andarAgua, flotarAtras. Yéndose al fondo (`giro` cerca de 180) se le ve la espalda |
| `brusca` (cabra) | 127 cm | reposo, mirar, andar, masticar, embiste, topetazo, carrerilla, empuja, lameton, olfatea, asiente, ofendida, digna, asco, estira, agachada, duermeHombro |
| `brann` | 257 cm | reposo, andar, apunta, senala, mira |
| `ogro` | 216 cm | reposo, andar, hurra |
| `trasgo1`, `trasgo2`, `trasgo3` | 140, 101, 120 cm | reposo, andar, hurra, arrastra |
| `pim` | 101 cm | reposo, andar, correr, atrapado, hurra, mira |
| `escarchero` | 122 cm | reposo, andar, atacar, resbalar, caer, tendido |

## Elenco de Almagre (18×13 píxeles, por posturas)
`f: { happy: true }`, y también blink, sleep, tired, wide, blush, mouthO, legL/legR (no todos tienen todas). `ramiro` mide 34 cm; `teo`, 77; `rosa`, 61. **Son mucho más pequeños que SKI:** súbelos a una mesa o una barra, o dales `esc: 1.5`. La lista completa: `python scripts/api.py --elenco`.

## Uno nuevo
Dibújalo con el pincel de píxeles (`new Px(…)`, ver ESCENA.md) y muévelo con `D.cosa(pieza, {en, id})`; dos o tres piezas distintas y `Math.floor(t * 6) % n` dan una animación. Para que hable, usa `who` con un id del elenco.
<!-- elenco -->
