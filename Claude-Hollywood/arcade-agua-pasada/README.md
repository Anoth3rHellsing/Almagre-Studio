# Agua pasada · El arcade (sala de pruebas)

El beat 'em up que *Agua pasada* dejó apuntado en «Para el futuro»: Ramiro Lagos contra las Gotas del Gran Grifo, ahora **jugable**. Esta primera versión es una **sala de pruebas** para crear y afinar las mecánicas antes de hacer niveles. El decorado es el Invernadero de día de otoño de *Claude Hollywood 101*.

Todo es código, como en las películas: un HTML, Canvas 2D y WebAudio, sin librerías.

```
python build.py                      # → dist/agua-pasada-arcade.html (+ -artifact.html para publicar)
node pruebas/verbos.js [carpeta]     # cada golpe contra gotas puestas a mano, con una captura de cada uno
node pruebas/juega.js 4              # el bot juega solo 4 minutos de oleadas: dificultad, errores y coste de dibujo
node pruebas/sonido.js               # graba la mezcla → ffmpeg -i mezcla.wav -af ebur128 -f null -
```

## Qué se juega

Basado en la pelea de la presa de la **v3**: Ramiro lleva la gabardina de A.L.M.A. (ladrillo y neón). Con la tecla Y se cambia a la beige de la v4.

**Los verbos de Ramiro** son los de la coreografía de la película, ahora a mano:

| Mando | Qué hace |
|---|---|
| Flechas / WASD | andar por la nave (también en profundidad) |
| J / Z | ala, ala y **gancho** que lanza la gota al aire, donde revienta (¡PAF! ¡PAF! ¡ZAS!) |
| dos toques a un lado + J | **carrerilla** con líneas de velocidad (¡POW!) |
| K / X / espacio | salto; con J en el aire, **patada voladora** (¡PUM!) |
| atrás + J | **coz** sin darse la vuelta, si hay una gota detrás |
| L / C | **giro de gabardina** contra el corro: es invencible mientras gira, pero si acierta le cuesta 4 de vida |
| andar contra una gota | **agarrarla**; con J la lanza en bolera (¡STRIKE! si tumba a tres) |
| U / V · I / B | ayudas de A.L.M.A.: **Témpano** (media barra) congela las gotas que tiene delante y los cubitos se patean (¡GOOOL!); **el Barón** (la barra entera) cruza soplando y las evapora (¡PFFF!) |

**Las reglas del mundo** que se juegan:
- **Una gota golpeada se parte en dos:** si la rematas con un golpe flojo (el ala) salen dos gotitas; con uno fuerte revienta del todo.
- **Dos que embisten a la vez desde los lados y fallan, porque Ramiro salta, chocan y se funden en un Gotón.** El Gotón no se inmuta con los golpes flojos y ataca con un pisotón avisado que manda una onda por el suelo: hay que saltarla.
- **Cada ataque se avisa:** la gota se encoge con un «!» rojo y luego embiste. Como mucho atacan dos a la vez (tres desde la tercera oleada).
- Las oleadas caen del techo del invernadero como goteras. Al superar una, la Tetera trae un café (+25 de vida).
- Si Ramiro cae, sale **CONTINUE?**. Don Tarifa mete la moneda: «Esta la pago yo».

**Teclas de la sala de pruebas** (Tab las enseña):
- `1` gota · `2` Gotón · `3` corro de seis · `4` dos que embisten a la vez (para probar la fusión) · `0` limpiar;
- `N` siguiente oleada · `O` oleadas solas sí / no;
- `H` cajas de golpe · `G` invencible · `M` gotas en calma · `T` cámara lenta · `E` llenar A.L.M.A.

También funciona con mando (A salto, X golpe, B giro, Y Témpano, LB Barón) y en el móvil, con cruceta y botones en pantalla.

## Cómo está hecho

Se concatenan, **sin tocarlos**:
- el núcleo (`laboratorio/src/01_base.js`);
- el Invernadero de *Claude Hollywood 101* (`hollywood101/src/18–24`, `30`, `31`);
- la fuente pixel de los diálogos (`escenarios/src/16_dialogo.js`);
- el elenco (`personajes/src/elenco.js`);
- el reparto de *Agua pasada*: las Gotas, el Grifo y la gabardina de A.L.M.A. (`agua-pasada/src/05_reparto.js`);
- las poses de *Cuac-fu* sobre el sprite de siempre (`cuac-fu/src/10_ramiro.js`): alas que pegan, patada alta, salto encogido.

`build.py` falla si un nombre se declara dos veces.

| Archivo | Qué hace |
|---|---|
| `src/10_sala.js` | El Invernadero como sala de pruebas: se retiran las mesas, helechos y flores de la franja de pelea. La cámara del juego (lateral, picada y más atrás, con menos perspectiva). Sprites con pivote en lo pintado (tumbado, rodando o de pie siempre tocan el suelo), sombra cuadrada, reflejo pixelado en los charcos y hojas del suelo que se apartan. El suelo en franjas a la medida de la cámara. |
| `src/20_ramiro.js` | Teclado, mando y táctil con pulsaciones que esperan al siguiente paso. Ramiro: la tabla de golpes (`ATK`: pose, ventana activa, alcance, daño, empujón, fuerza) y su máquina de estados. |
| `src/30_gotas.js` | Las Gotas: caen, se reparten a los lados, avisan y embisten; se parten, se funden, se agarran, se lanzan, se congelan y se evaporan. El Gotón con su pisotón. |
| `src/40_combate.js` | Golpes que entran: hit-stop, temblor, onomatopeyas que no se pisan, salpicaduras, charcos, la onda del pisotón, combo, puntos, oleadas y las ayudas de Témpano y el Barón. |
| `src/50_hud.js` | El HUD de recreativa: vida con «fantasma», A.L.M.A., la vida de la última gota golpeada, puntos, combo, carteles, CONTINUE? con Don Tarifa, portada y ayuda. |
| `src/60_sonido.js` | Sonido en tiempo real: golpes, ¡PLOC!, el «¡Cuac!» de Ramiro, hielo, secador, bolos y moneda. La marcha de A.L.M.A. en versión jefe de recreativa (150 ppm, re mayor y si menor), programada 0,2 s por delante. |
| `src/70_juego.js` | El bucle: simulación a pasos fijos de 1/60 s y fases (portada, partida, pausa, CONTINUE, moneda, fin). Las teclas de prueba y el modo prueba para los bots. |

**Modo prueba:**
- `__game()`: el estado;
- `__step(n, 'R atk', 'jump')`: n pasos con teclas mantenidas y pulsadas;
- `__stepRaw(held, press)`;
- `__spawn(k, dx, dz)`;
- `__perf(n)`;
- `__audioTest()`;
- `__renderAudio(seg, conFx)`: graba sin tiempo real y devuelve un WAV para medir los LUFS.

## Verificado

- Bot de los verbos: cada golpe acierta y hace lo que dice la tabla. Combo con gancho, división en dos, carrerilla, patada voladora, coz, giro contra cinco, agarre y ¡STRIKE!, aviso y embestida, fusión en Gotón, pisotón con onda, Témpano y ¡GOOOL!, el Barón, CONTINUE? y moneda.
- El bot jugando solo varios minutos (más de diez oleadas) sin errores. Con la dificultad actual pierde la primera vida hacia la oleada 10.
- Teclado real, ventana pequeña (560 × 315) y móvil emulado con los botones táctiles, sin errores.
- 31 efectos y la música sin errores. Mezcla de música y golpes a −14,9 LUFS (solo la música, −16,9), pico 0,95; graves ≈ bajo-medios, medios −5, brillo −10.
- Dibujo: unos 45 ms por cuadro en CPU sin GPU (como los planos de las películas). Casi todo es el relleno de la acuarela del decorado.

## Lo siguiente

- El Gran Grifo como jefe, con los ataques avisados de la fase 2 de la presa: chorro que barre, hélice, pisotón, bala de agua que se devuelve y latigazo.
- Las Copias de Dúplex como tercera ayuda.
- Niveles de verdad: la coronación de la presa, el dique y el cuartel inundándose.
