# Mezcla: leer las medidas y arreglar lo que falla

## La tabla de verifica.py
La columna «Bien» es a lo que hay que tender; el aviso salta más tarde, cuando ya es un problema.

| Columna | Qué es | Bien |
|---|---|---|
| LUFS | volumen percibido | calma −19,5 a −16,5 · normal −17,5 a −15 · pelea −15,5 a −13 |
| pico | la muestra más alta | por debajo de .9 |
| dinám. | diferencia entre el momento más fuerte y el más flojo | 3 a 9 (hasta 11 si la intro es muy suave: también cuenta); menos de 2 es plana |
| <160 · 160–2k · 2–5k · >5k | reparto de la energía en dB respecto al total | graves −3 a −9, medios −1 a −3, presencia −12 a −22, brillo por debajo de −20 |
| pequeño | lo que se pierde en el altavoz de un móvil | menos de 3 |
| melodía | % de notas que asoman 9 dB sobre todo lo demás, y cuánto asoman de mediana | más de 95 %, más de 20 dB |
| voces | fuentes de sonido a la vez | menos de 120 |

**Lo que no mide:** si es bonita, si el violín parece un violín, si la melodía se recuerda, si cansa. Eso, un oído.

## Mirar el dibujo
- Arriba, la partitura: ámbar melodía, crema segunda voz, violeta acompañamiento, verde bajo; lo apagado son capas sin encender. Si el violeta está mezclado con el ámbar, se taparán.
- En medio, el volumen. Debería tener escalones donde cambian las secciones.
- Abajo, el espectro: la línea de la melodía se tiene que poder seguir con el dedo.

## Síntoma → arreglo
| Pasa esto | Porque | Haz |
|---|---|---|
| Suena a pitidos | melodía en una onda pelada, sin compañía ni sala | instrumento de verdad, `sala` .3, `humano: 1`, una voz secundaria |
| Suena a relleno | no hay gancho, o la melodía es el acorde partido | reescribe A: célula de ritmo propia y notas de paso |
| Suena desafinado | nota larga a un semitono del acorde | mira el aviso; cambia el acorde antes que la nota |
| La melodía no se oye | algo sostenido en su misma octava | sube la melodía con `oct`, o baja el `reg` de lo otro. Subir `v`, lo último |
| Barro | dos o tres cosas por debajo de c3 | un solo instrumento en el grave; acordes desde c3 (48) o más arriba |
| Cansa | brillo, platos, melodía aguda sin descanso | sección sin melodía; plato solo al empezar parte |
| La capa no se nota | la base está en lo alto de su nivel y el compresor se la come | baja `vol` hacia la parte baja del nivel (`--iguala` lo respeta) o quita pistas a la base |
| El combate no impresiona | la base ya iba llena | vacía la base; que el combate traiga lo que falta |
| Se oye el salto del bucle | acaba en la tónica, o la intro se repite | último compás en V o bVII; `vuelve: 1` |
| Bajo `v` y sigue igual | el compresor lo recupera | quita pistas de esa sección |
| Más fuerte que otra con el mismo `vol` | el compresor no es lineal | `--iguala` |
| Un clic al cortar | se paró un nodo a volumen distinto de cero | `Musica.para({ fundido })`, no apagues el contexto |
| En vivo se amontona de golpe | la pestaña estuvo dormida | ya lo salta el motor; pausa al ocultarse |
| Cada vez va más lento | nodos que no se sueltan | crea nodos solo con las piezas de `M` |
| No suena nada | no hubo clic, o el contexto está suspendido | `Musica.arranca()` dentro del clic |

## Si va con voces o vídeo
Para un vídeo, la mezcla entera a −14 LUFS. Bajo una voz, `Musica.agacha(.4)` unas décimas antes de que empiece y de vuelta en medio segundo. Un silencio justo antes del golpe vale más que un golpe más fuerte.
