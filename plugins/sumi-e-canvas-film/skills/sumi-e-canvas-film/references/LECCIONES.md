# Claude-Hollywood — todo lo aprendido

Cinco películas hechas a mano en Canvas 2D, cada una en un solo HTML sin librerías, con sonido 100 % sintetizado:

| Película | Duración | Qué estrenó |
|---|---|---|
| **Kurenai · El Último Pétalo** (samurái) | 6:26 | El motor: acuarela por deformación recursiva, sangrado de tinta, pincel con cerdas, siluetas por esqueleto, corte de pantalla, shakuhachi/koto/taiko |
| **El Juramento Roto · Ep. I (v1)** | 6:36 | Mundo mágico victoriano: castillo, capas, sellos de casa, haces de hechizo, vals en caja de música |
| **El Juramento Roto · Ep. I (v2)** | 10:25 | Figuras suaves (curvas), capa que reacciona a la velocidad, luz de hechizo sobre el cuerpo, sombras proyectadas, transiciones de tinta, duelo coreografiado con escudos y choque de rayos, cámara lenta |
| **El Juramento Roto · Ep. II · La Deuda de Sangre** | 10:12 | Hilo rojo del juramento, insertos de libro y muñecas, tríptico, aparición en remolino, fantasmas de luz, duelo a tres bandas, motas doradas |
| **El Juramento Roto · Ep. III · La Última Luna** (final) | 10:08 | Vena verde que viaja por el hilo, fases de luna, sala común bajo el lago con agua y cáusticas, ruina del páramo, cuervo, magia que se drena en motas, porche en primavera con luciérnagas |

Este documento es el manual de producción: cómo se trabaja, cómo está hecho el motor, qué falla y cómo se arregló. La versión condensada para Claude está en `skill/SKILL.md` (skill `sumi-e-canvas-film`).

> **Para arrancar una producción basta con `REGLAS.md`** (el resumen de este archivo). Este archivo completo se lee **cuando algo se ve raro al verificar**: busca el síntoma en el catálogo (§10) y en la sección de la película más parecida.

---

## 1. Flujo de trabajo que funciona

1. **Guion antes que código.** Tabla de tiempos absolutos: escena, inicio, fin, transición, narración, eventos de sonido. Se escribe en la biblia (`juramento-roto/BIBLIA.md`) antes de tocar el motor.
2. **Reutilizar el motor.** Copiar la carpeta del episodio anterior y escribir solo lo nuevo: un archivo de escenarios (`02d_ep2.js`) y archivos de escenas (`06_ep2a…d.js`). El núcleo (`01_core`, `02_paint`, `03_fig`) no cambió entre el Ep. I v2 y el Ep. II.
3. **Escenarios y utilidades → escenas → textos → partitura.** La partitura va al final, cuando los tiempos ya no se mueven.
4. **Verificar con capturas por escena** (hojas de contacto), corregir, repetir. Después rendimiento y audio.
5. **Entregar:** artifact publicado + el `.html` completo + resumen honesto de lo que no se pudo verificar (balance de audio, FPS con GPU real, fuentes sin internet).

Duraciones que funcionaron: prólogo 25–30 s; tres actos; clímax en un instante (silencio → hechizo → destello); cierre de 25–30 s que queda quieto en «Fin» o «Continuará…». 10 minutos es el techo práctico por sesión: más allá, el coste de verificar cada escena crece más que la película.

---

## 2. Arquitectura del motor

Módulos concatenados por `motor/build.py` en un orden fijo. Sale un HTML completo y una variante sin doctype para publicar como artifact.

| Módulo | Contenido |
|---|---|
| `01_core` | Matemáticas, easings, `rg`, `fade`, RNG con semilla (mulberry32), ruido + fbm, sprites en **unidades** (alto de escena = 1000u, origen en el centro), cámara `L(depth)` con parallax, `L0()` = coordenadas de pantalla, `wash`, `brush`, `Bleed`, papel |
| `02_paint`, `02b_hp`, `02c_hp2`, `02d_ep2` | Generadores de escenarios pintados **una vez** en la carga |
| `03_fig`, `03b_mage` | Esqueleto paramétrico → `Path2D`; vestuario de mago, sellos, luz y sombra sobre la figura |
| `04_audio`, `04b_music` | Primitivas de síntesis; instrumentos del mundo; `auBeds` (lechos continuos) y `score` (eventos) |
| `05_fx`, `05b_magic`, `05c_duel` | Partículas, lluvia, aves, hierba; haces, orbes, chispas; escudos, choque, escombros |
| `06_*` | `scene(t0, t1, fadeIn, fadeOut, {tin, enter, draw})`, `CUES`, `CHAPTERS` |
| `07_main` | Bucle, postproceso, textos DOM, controles, modo prueba `?t=` |

Reglas de oro:
- **Todo es función del tiempo absoluto T.** Así se puede saltar en la línea de tiempo y capturar cualquier fotograma. Lo que tiene estado (partículas) se limpia en `enter()`.
- **Composición:** papel `source-over` → pintura `multiply` → luz y brillos `source-over` → textura `soft-light` → viñeta `multiply` → franjas de cine.
- **Todo lo que brilla va en `source-over`** (velas, luna, sellos, hechizos, fuego). En `multiply` no se ve sobre fondo oscuro.
- Antes de dibujar llama a `L(depth)`: un helper que deja la transformación en pantalla (`L0`) manda lo siguiente fuera de cuadro.

### Transiciones de tinta (`tin`)
La escena nueva se dibuja en un búfer y se enmascara con un mapa de tiempo de llegada a 1/6 de resolución (`bleed`, `bleed2`, `sweep`, `down`) con un anillo de tinta en el frente.
**Regla aprendida en el Ep. II:** la escena anterior debe durar al menos hasta `t0 + fadeIn` de la nueva, y con `fadeOut` corto (0,5 s). Si termina antes, la transición revela **papel en blanco** a mitad del sangrado.

### Cámara
`CAM = {z, x, y}` por escena; planos generales, primeros planos (z 1,6–2,6), insertos a pantalla completa (`insertBg` + objeto), empujes lentos, sacudida `SHK`, destello `FLASH`/`FLASHC`. Cámara lenta: escalar `dt` de partículas y ondulaciones (`dts = dt * (1 − slow * 0,78)`) sin cambiar la coreografía.

---

## 3. Acuarela

- **Lavado por deformación recursiva** (Tyler Hobbs): polígono → `deform` → 15–30 capas de alfa 0,04–0,09. Siempre `densify` (aristas ≤ 36u, 24u en arquitectura) y `gauss` limitado a ±2; si no, salen cuñas y picos fantasma.
- **Arquitectura:** `amt` ~0,03 y pocas capas → bordes rectos pero suaves. Arco ojival equilátero. Ventanas recortadas con `destination-out` para ver el cielo detrás.
- **Nieve sobre tejados:** `destination-out` en bandas sobre el sprite deja ver el papel = nieve. Una baranda rota: recortar y **volver a pintar el muro detrás**, o queda un rectángulo blanco.
- **`Bleed`** (sangrado): mapa de llegada (distancia a semillas + fbm) a baja resolución; máscara `destination-in` + anillo húmedo `source-atop`. Modo `inv` = papel que se quema (cartas ardiendo).
- **Pincel:** cuerpo de ancho variable + 6–16 cerdas; pincel seco por umbral de ruido; semilla fija.
- **Recolorear un sprite** (fuego naranja → fuego verde de la mansión Malfoy): una vez en la carga, `getImageData` y permutar canales.
- **Los sprites son translúcidos:** el suelo no tapa la luna ni el muro tapa lo de detrás. Para ocultar algo hay que subir la opacidad del lavado (más capas, más alfa) o hacerlo aparecer con un fundido, no confiar en que «quede detrás».
- **Insertos claros sobre fondo oscuro** (libro, carta): dibujar el objeto en `source-over`. En `multiply` la página clara se oscurece y no se lee.

---

## 4. Personajes

- **Esqueleto** con poses nombradas (stand, DUEL, LUNGE, BLOCK, DODGE, STAGGER, KNEEL2, SIT, REACH, CAST_P, RAISE, FLINCH, COWER, CLUTCH, ARMS, CUFF…), interpolación `mixP`, marcha `walkW(x)` y carrera `runP`.
- **v2 (`mage`)**: contorno suavizado con cuadráticas (`sPoly`), capa que ondula y se abre con la velocidad (`vx`), peinados como identidad (wild, sleek, swept, short, braid), varita con cinta (`thread`).
- **`drawMage`**: sombra de contacto + sombra proyectada sesgada hacia la luz principal (`shadowFrom`); luz de hechizos **recortada al cuerpo** (`light: [{x,y,c,r,a}]`); ribete de capa y **sello de casa original** (anillo, marcas que giran, runa propia, `green` = arco verde que crece, `flare` = estallido, `ignite < 1` = sello roto/apagado, usado para Damien expulsado; `trimK` = el verde sangrando por la capa).
- **Fantasmas** (niños del recuerdo): la misma figura dibujada en `source-over` con tinta pálida (`ink`, `inkA` ~0,3) y sin halo.
- **Aparecer y desaparecer:** remolino de trazos de tinta que se cierra (`appar`) + la figura aplastada en X (`scale(1 − k, 1)`) y desvanecida.
- Auror = figura genérica con sombrero de copa en `after`.
- Puntos del cuerpo en el mundo con `figPt` (punta de varita, muñeca `W1`, torso `T`).
- **No amontonar personajes:** después de un contacto, separarlos (empujones del hechizo, pasos atrás). Cuatro siluetas negras juntas se leen como una mancha.
- Todos los subtrazados con la misma orientación o el relleno *nonzero* deja huecos.

---

## 5. Magia y duelos

- **Haz:** 3 pasadas (halo ancho, núcleo de color, centro blanco) con onda y orbe en la cabeza. **Choque:** dos haces que se empujan en un punto; en el Ep. II un tercer haz entra al punto de choque (triple choque).
- **Escudo:** cúpula elíptica con anillos internos y ondas de impacto.
- **Impacto:** chispas + escombros con rebote + polvo.
- **Hechizo débil** (luna llena): alfa multiplicado por ruido rápido `weak(T, k)` → el haz parpadea.
- **El hilo rojo** (`hilo`): cuadrática con caída, doble pasada con resplandor, latido sincronizado con el corazón del audio; trazos discontinuos que corren (`gap`) cuando se estira hacia alguien fuera de cuadro; `wristRing` para el anillo en la muñeca.
- **La maldición atrapada:** el haz verde se detiene en un nudo de anillos rojos que giran y se desvía hacia el cielo; el farol estalla; la varita robada se parte.
- **Motas doradas** del perdón: partículas que suben, dibujadas con degradado radial (ver rendimiento).
- La regla de mundo que hace interesante el clímax del Ep. II: **todo hechizo contra otro de los tres hiere también al que lo lanza.**

---

## 6. Sonido procedural

Base: compresor + reverb por convolución con impulso generado. **Lechos** continuos (viento, lluvia, fuego con chasquidos, reloj, multitud, grillos, drone, tensión) con `setTargetAtTime` según T. **Eventos** cuando T cruza su tiempo. Silencio total justo antes del golpe del clímax. El audio arranca con el botón Comenzar.

Instrumentos: shakuhachi, koto (Karplus-Strong), taiko, caja de música, arpa, cuerdas, coro por formantes, campana FM, metales, ostinato, hechizo (`zap`), energía que se acumula (`hum`), varita rota (`snap`), risa fría, golpe, jadeo, búho, cuervos, pasos, chispa fallida (`fizz`), crack de aparición (`crackA`).

Temas de la serie:
- **THEME_A** — vals de la infancia en Re menor (caja de música; en arpa grave para la nostalgia).
- **THEME_B** — respuesta del vals.
- **THEME_D** — tema de Draconida (dórico).
- **THEME_X** — tema de la deuda (Re frigio: D Eb D C Bb A).
- Un acorde mayor inesperado para el momento cálido (el perdón: D F# A).

**Errores de audio aprendidos:** una nota que no está en `NOTE` produce un `AudioParam` no finito y rompe el evento sin aviso. Ampliar `NOTE` con `Object.assign` antes de `auInit` y comprobar con `herramientas/notas.js` y `herramientas/audio.py` (dispara los 170 eventos uno por uno). No llamar a ninguna función gráfica igual que una de audio (`drop` ya existe en audio).

---

## 7. Textos e interfaz

- Capa DOM: narración, carteles de acto, ubicación, voces, gritos de hechizo (`spell` con clases S/A/X/C/O/P), título del prólogo y título final.
- **Legibilidad según el fondo de cada escena:** texto claro (`light`) en noche e interiores; **texto oscuro sobre nieve y papel**. Las voces tienen variante oscura (`.voice:not(.light)`). Revisar cada escena en capturas: es el error más fácil de pasar por alto.
- Al cambiar la duración: actualizar en `07_main.js` los tiempos del título final (`s1…s6`) y la retirada de las franjas, y el tiempo total en `shell.html`.
- Fuentes de Google con pila de reserva; para texto dibujado en canvas, esperar la fuente con tiempo límite. Sin internet (o en el entorno de pruebas) salen las de reserva.

---

## 8. Rendimiento

- Resolución interna ≤ ~1,9 Mpx, DPR ≤ 1,25; sprites grandes a calidad 0,4–0,75.
- Calidad adaptativa `LOWQ`: si la media de fotograma pasa de ~26 ms durante 3 s, se quitan la textura soft-light y los blur de figuras secundarias y sellos.
- `shadowBlur` es caro: solo en protagonistas, sellos y hechizos; en el sello, solo el anillo exterior.
- **Hallazgo del Ep. II:** partículas dibujadas con `drawImage` de un sprite pequeño llegaron a costar 110 ms por fotograma en ciertos contextos; dibujarlas como degradados radiales bajó a 1 ms. Si un instante va lento, desactiva sistemas uno a uno en la página (`B.motes.draw = () => {}`) hasta encontrar el culpable.
- La primera medición de un instante puede incluir un pico de calentamiento: repetir antes de optimizar.
- Sin GPU real las cifras solo sirven para comparar entre escenas o versiones.

---

## 9. Verificación

- Modo prueba `?t=SEG`: construye, precalienta 1,5 s y expone `__seek(t)` y `__perf(t)` (en Escenarios; los motores antiguos, `__perf(n)`). Cuando termina de cargar pone `window.__ready = true`.
- `herramientas/capturas.py` + `hoja.py` → hojas de contacto por escena. Revisar:
  - transiciones a mitad del sangrado (¿papel en blanco?),
  - legibilidad de cada texto,
  - personajes amontonados o fuera de cuadro,
  - objetos tapados por parallax (la luna detrás del tejado al mover la cámara: la luna debe compensar el desplazamiento de cámara),
  - escenas demasiado oscuras o lavadas,
  - insertos oscuros, haces que no aparecen, referencias `B.x` vs `B.x.sp`.
- `herramientas/audio.py`: todos los eventos + reproducción a saltos.
- `herramientas/rendimiento.py`: coste por instante.
- **Las herramientas de prueba tienen que seguir al reproductor.** `capturas.py`, `audio.py` y `rendimiento.py` esperaban `document.title === 'ready'` o la clase `ready` del `<body>` (motores antiguos), pero el reproductor de Escenarios avisa con `window.__ready = true`: con cualquier película de Escenarios se quedaban esperando hasta el tiempo límite, y la verificación acababa en scripts de Node improvisados. Ahora esperan a `window.__ready` (y siguen aceptando las señales antiguas), la prueba de audio usa `__audioTest()` y la medición usa `__perf(t)`, que devuelve `{med, max}`. `navegador.py` usa Playwright de Python o, si falta, el de Node. Si cambias las señales o los ganchos del modo prueba en `19_reproductor.js`, pasa también estas tres herramientas sobre una película recién construida.
- La primera captura puede mostrar la pantalla de inicio desvaneciéndose: es del modo prueba, no un fallo.

---

## 10. Catálogo de errores y arreglos

| Síntoma | Causa | Arreglo |
|---|---|---|
| Cuñas y triángulos fantasma en lavados | Aristas largas al deformar | `densify` ≤ 36u, `gauss` ±2 |
| Huecos en siluetas | Subtrazados con orientación distinta | Corregir por el signo del área |
| Personaje desaparece | Helper dejó la transformación en pantalla | `L(depth)` antes de cada dibujo |
| `SPELL is undefined` | `Object.assign(SPELL…)` en un módulo cargado antes | Moverlo a un módulo posterior (`05c`) |
| Luces con aspecto de rayos X | Trazo de los bordes de subtrazados | Sin trazo; menos alfa y radio ≤ 220 |
| Personajes teñidos por completo | Luz demasiado intensa | Degradado 0,5 → 0,12 → 0 |
| Estallido de la Selección en rojo/dorado | Cambio de casa demasiado lento | Interpolar la casa en 0,45 s |
| Texto ilegible | Variante clara sobre fondo claro (o al revés) | Elegir variante por escena |
| AudioParam no finito | Nota inexistente en `NOTE` | Ampliar `NOTE`; `notas.js` |
| Papel en blanco a mitad de transición | La escena anterior terminaba antes de `t0 + fi` | `t1 ≥ t0_nueva + fi`, `fo` 0,5 |
| Libro/carta oscuros en el inserto | Dibujados en `multiply` sobre fondo oscuro | `source-over` |
| Luna «eclipsada» por el tejado | Parallax: la cámara mueve la casa y no la luna | Compensar la posición de la luna con `CAM.x` |
| Muro que deja ver el castillo de detrás | Lavado demasiado transparente | Más capas y más alfa |
| Rectángulo blanco en la baranda rota | `destination-out` dejó ver el papel | Repintar el muro detrás |
| Personajes amontonados | Posiciones finales demasiado cercanas | Separarlos tras el contacto |
| Escena a 110 ms por fotograma | `drawImage` de partículas | Degradados radiales |
| Choque de nombres | `drop()` gráfico vs `drop()` de audio | Renombrar (`inkDrop`) |
| Lienzo a 4K pese al tope de 1080p | Un `//` en medio de la línea se comía `w = Math.round(w * k); …` | El comentario al final de la línea o como `/* */` |
| Un plano sube 15–25 ms al poner sombras bajo muchos muebles | Rellenos en `multiply`: sin GPU cada uno lee el destino | `source-over` (el kit ya lo hace); `multiply` solo para rellenos grandes y únicos |
| Un primer plano cuesta 10 ms más con una lámpara | `conoVol` y el charco de `conoLuz` con la cámara cerca | Haz de trapecios con degradado; el charco ya se recorta al cuadro; lo fijo, horneado |
| Tablas, juntas o un damero en dientes de sierra en el suelo | `hplane` en tiras afines con cámara rasante | Material a lo ancho; lo que va hacia el fondo, en polígonos (`poly3`) o `quad3T` |
| Hileras de cajas en zigzag en una pared lateral | `vplaneC` dobla las líneas horizontales | `vplaneSW`, con su propia copia de la textura |
| Una pared se vuelve lenta tras pintar otra por software | `getImageData` saca la textura de la GPU | Copia propia de la textura para `vplaneSW` |
| Hueco o muralla medio transparente al recortar | `destination-out`/`-in` usa el alfa del último `fillStyle` | `fillStyle = '#000'` antes de recortar |
| Polvo que brilla en haces que no existen | `solIn` leía la ventana de la escena anterior | Arreglado: `solIn` devuelve 0 con `SOL.on` a 0 |
| Detalle nuevo de noche que no se ve | Pintado antes del velo, que multiplica por ~0,17 | Agujero en el velo o trazo después del velo |
| Una opción nueva del decorado no hace nada en el juego | El juego llama al `draw*` con sus propias opciones o tiene su propio `*Paint` | Pasar la opción en el juego; acabado con `if (!X) acabado()` en el `draw*` |

---

## 10 bis. Lo aprendido en el Episodio III

- **Amontonar personajes otra vez fue el fallo principal.** Al juntar cuatro figuras arrodilladas en una escena emotiva se fundieron en una mancha. Regla práctica: ≥ 150u entre figuras arrodilladas y ≥ 110u entre figuras de pie; si dos se tocan (una mano tendida), que el resto esté lejos.
- **Fases de luna:** recortar el sprite de la luna con dos clips (disco de la luna y, con `evenodd`, un rectángulo menos un círculo desplazado). Tapar con un círculo de color de papel o de cielo se nota.
- **Brillo verde por personaje (dolor):** fácil de pasarse; con varios personajes a la vez se convierte en manchas. Radio ~50u y alfa ≤ 0,55.
- **Agua tras una ventana:** degradado + líneas onduladas claras (cáusticas) + pocas algas cortas; muchas algas verticales parecen barrotes.
- **Una chimenea recortada con `destination-out` deja ver el papel blanco**: píntala oscura y pon el fuego encima.
- **Ruinas y muros que deben tapar la luna:** más capas y alfa; con el valor por defecto la luna se ve a través.
- **Picos de rendimiento al medir:** 100 ms en un instante que, tras 5 fotogramas de calentamiento, costaba 3 ms. Mide siempre después de calentar (`__perf(5)` y luego `__perf(20)`).
- **Partículas de luz:** dos círculos (halo suave + núcleo) son más baratos que un degradado por partícula; limita el número (≈ 250).
- **Prueba de audio:** los 121 eventos del Ep. III pasaron sin errores a la primera porque `notas.js` se ejecutó antes.

## 11. Contenido y propiedad intelectual

- No se dibujan escudos oficiales, logos ni personajes conocidos (el Sombrero Seleccionador solo como voz y luz). Los sellos de casa son **diseños originales** en los colores de cada casa. Nombres, Hogwarts y hechizos sí aparecen en la narración.
- La violencia se insinúa (mancha de tinta roja, corte de pantalla, figura que sale despedida), nunca es gráfica.
- Los personajes no tienen rostro: se reconocen por el pelo, el porte y el sello.

---

## 12. Dirección y narrativa

- **Motivos que abren y cierran:** tres gotas de sangre (dos rojas, una verde), el hilo rojo, la cinta verde de Draconida, el porche y el farol de York, la carta medio quemada.
- **Callbacks** pagan: la roca de la orilla desde donde Draconida miraba (Ep. I) es donde por fin se sienta a su lado (Ep. II); «le pidió el brazo» (Ep. I) → «fue ella quien lo levantó» (Ep. II); los fantasmas de los niños bajo el mismo farol.
- **Una regla de mundo clara hace el clímax:** la luna llena apaga la magia; cada hechizo contra los otros vuelve al que lo lanza; el juramento no deja que se maten.
- **Finales abiertos con una pregunta concreta** para el siguiente episodio: dos hilos siguen rojos y Damien sigue suelto.

### Cómo se resolvió en el Episodio III · *La Última Luna*
- La maldición quedó atrapada en el hilo; no puede matar a uno de los tres, así que busca a quien se ató sin ser de los tres: Draconida (por la cinta). Joy le entrega su magia para ganar tiempo; Anami perdona a Damien y el juramento se rompe. Damien, por primera vez, no huye. Joy enciende el farol con una cerilla.
- Lección de guion: la solución salió de piezas que ya estaban en pantalla (la cinta, el perdón pendiente, la regla del hilo). Antes de inventar algo nuevo para resolver un final, revisar lo que ya se sembró.

### (Notas previas al Episodio III)
- El libro dice «…o cuando uno de los tres deje de respirar», pero el hilo impidió la maldición: el Ep. III tiene que explicar **qué cobra realmente la deuda**.
- Joy sigue atada a Damien; Anami también. ¿Quién perdona a quién, o qué precio se paga?
- Validado por el director en su PC (14-10-2026): imagen, sonido y fluidez del Ep. II sin problemas; el final dejó intriga, que era el objetivo.
- el director quiere episodios más largos (hasta 30 min) cuando tenga el plan Max: dividir en partes de ~10 min que compartan el motor y la biblia.

---

## 13. Laboratorio · fase 1 (rostro, manos, cuerpo, estilos)

Código en `laboratorio/src`, plan en `PLAN.md`. Lo que funcionó y lo que falló al construirlo:

- **Cabeza 2.5D = volúmenes unidos, no un dibujo que se deforma.** Cráneo (elipsoide, contorno exacto con la matriz P·Pᵀ), mandíbula (envolvente convexa de puntos 3D), «quilla» del perfil (frente-nariz-labios-mentón en el plano medio) y orejas. Se proyectan y se rellenan juntos con la regla nonzero (todos los polígonos con la misma orientación). De frente la quilla mide cero y desaparece; de perfil aparece sola.
- **El pelo no puede ser una envolvente convexa**: tapaba la frente. Se hace como malla sobre un elipsoide algo mayor, cortada en la línea del pelo y descartando los cuadros que miran hacia atrás. El grosor del pelo debe ir a 1,0 en la línea del pelo; si no, sale una visera.
- **Los cuadros de una malla no se suavizan**: el suavizado con cuadráticas redondea cada cuadro y abre agujeros. `pathOf` solo suaviza polígonos de más de 4 puntos.
- **Sombra de forma = forma menos copia desplazada hacia la luz.** Con pasadas escalonadas se ven bandas. El borde suave sale con el truco de la sombra lejana: dibujar la forma 20 000u fuera y traer solo su `shadowBlur` con `shadowOffsetX` (en píxeles, no le afecta la transformación). Sirve para el núcleo de sombra, la luz de borde, las cuencas de los ojos y la sombra de la nariz.
- **Contorno solo por fuera de una unión:** trazar primero y rellenar después; el relleno tapa la mitad interior del trazo y las líneas internas (círculos de las articulaciones, borde del cráneo dentro de la cara).
- **Un relleno al 96 % deja ver lo de debajo** (fantasmas de las cápsulas). Las siluetas, al 100 %.
- **Línea de papel entre dedos:** trazar con el propio papel del fondo como patrón alineado a la pantalla (`DOMMatrix([1/U,0,0,1/U,-W/2U,-H/2U])`). Sin ella, un puño en silueta es una mancha.
- **Pulgar:** en vista lateral se apoya delante del puño casi horizontal; si se dobla como los demás dedos, cuelga como una salchicha.
- **Textura de acuarela en figuras:** un patrón pegado al personaje (`setTransform` con su ancla) y en espejo ×4 para que no se vean costuras.
- **Orden de capas:** el cuello va antes que el busto; si va después, su rectángulo se ve sobre la ropa en el estilo boceto.
- **Mechones sueltos = tentáculos** (lo vio el director). El pelo funciona como **manta**: una tela Verlet (filas × columnas, rigidez que baja hacia abajo, restricción horizontal entre columnas) colgada de anclas, que se pinta de una vez y se «corta» (recto, puntas, flecos) para cada peinado. La capa usa el mismo `clothStep`.
- **Una manta anclada a lo largo de la nuca en 3D se pliega al girar la cabeza** (las anclas se cruzan en pantalla y sale un lazo retorcido). La manta trasera cuelga de una **barra en pantalla** detrás de la cabeza, cuyo ancho se encoge con |cos(giro)|. Las mantas delanteras abarcan poco ángulo (3 anclas) y no se pliegan.
- **Orden del pelo:** trasera antes del busto · delantera después del busto y antes de la cara (enmarca sin taparla) · flequillo encima. Si la delantera mira de frente al espectador (nz > 0,72), pasa encima de la cara.
- **Abrir la manta con mesura:** con apertura alta el pelo salvaje parece un sombrero de ala en silueta.
- **Pelo de chico con volumen** (principio de forma de los avatares tipo Mii, sin copiar peinados): casquete bastante mayor que el cráneo que no se aplana hasta muy cerca de la línea del pelo (exponente `vol` 4), y **pocos gajos grandes**: flequillo de 5 gajos ladeado hacia donde mira, corona de puntas hacia arriba (`dy` negativo), mechones sobre las orejas. Damien: tupé como manta que sube y se va hacia atrás.
- **Las puntas se redondean** con el suavizado por cuadráticas y parecen gotas. Los vértices marcados como afilados (`[x, y, true]`) se dibujan con `lineTo`; el corte en puntas los marca.
- **Una manta delgada vista de canto desaparece** (el tupé de Damien de perfil). Ahí manda el casquete; pendiente si hace falta más.
- **Medir:** en Chromium sin GPU el coste aparece donde se fuerza el dibujo (cada pasada en el lienzo auxiliar), no donde se hace el trabajo. Por eso el laboratorio muestra también los FPS reales del navegador, que es la cifra que vale.
- **Lo que decide la escala:** a 30u una mano de cinco dedos y una manopla se ven igual. El detalle nuevo solo paga en plano medio y primer plano.

- **Varita:** se coge como un puntero (foto de referencia de el director): índice estirado a lo largo, pulgar al lado, los otros tres dedos la envuelven y el mango asoma bajo el meñique. La varita va en la línea del antebrazo, no perpendicular.
- **Pose y vestido separados:** el cuerpo sale de articulaciones J; la IK o la física las rellenan y `dressBody` las viste igual (capa, túnica, cabeza, manos). Así el ragdoll no duplica nada y el flip (mirar a la izquierda) es reflejar X.
- **Ragdoll activo:** el «músculo» debe mover a la vez la posición actual y la anterior de cada partícula (mezcla cinemática). Si solo tira de la actual, Verlet lo convierte en velocidad y el personaje sale saltando al levantarse.
- **Dónde se levanta:** fijar la posición de «casa» una vez, cuando el músculo empieza a volver; si sigue a la cadera actual, el cuerpo deriva solo.
- **Ritmo de la recuperación** (el director): menos de 4 s se siente falso. Ahora: 2 s en el suelo, luego 5 s de músculo que vuelve, pasando por una pose agachada antes de ponerse de pie (≈ 7 s en total).
- **El cuello debe salir de la cabeza física**, no del torso; si no, al separarse la cabeza queda flotando. Largo de los huesos = distancias exactas de la pose de pie.
- **Tela con suelo:** sin colisión con el suelo, la capa de un cuerpo tumbado cuelga atravesando el piso.
- **Impacto sugerido:** polvo claro que se abre + astillas oscuras con parábola + temblor de cámara (en `T0`, para que el lienzo auxiliar tiemble igual). Nada de sangre.
- **Efectos: los brillos radiales y las líneas de luz son lenguaje de videojuego**; en tinta y papel desentonan. El hechizo como pincelada (`inkStroke`: cuerpo + cerdas + pincel seco) sí pertenece al mundo.
- **El centro del trazo:** continuo y nítido parece neón; a rayas, una carretera; en vetas finas con el patrón del papel se ve pixelado (el director). Lo que funciona es lo de la acuarela real: bordes con pigmento acumulado (trazo oscuro fino) y el centro «levantado» con un relleno claro desenfocado.
- **Nunca una flor roja sobre un cuerpo**: se lee como sangre. Los impactos usan el color secundario de la casa (oro, bronce, plata) y papel reservado en el centro.
- **Fotograma de impacto:** `difference` con el color del papel sobre la franja durante 1–2 fotogramas a 12 FPS. Barato y muy efectivo.
- **Forma por tipo de hechizo:** ataque en puntas (estrella), escudo como ensō (el círculo zen de un solo trazo, abierto), maldición como zarcillo lento que se arrastra y trepa enroscándose. El tiempo también es forma: la maldición crece despacio, el ataque es seco.
- **Rendimiento real (el director, 14-10-2026):** 144 FPS y ~2 ms de dibujo en su PC con la pestaña Física; los ~30 ms de las pruebas son de Chromium sin GPU.
- **`softFill` dibuja con el color de la sombra, no con el del relleno.** Si no se le pasa color, sale negro aunque el `fillStyle` sea claro (el núcleo del hechizo salió oscuro por esto).
- **Nunca `lerp` con puntos:** `lerp([x,y],[x,y],t)` da `NaN`, y el navegador se salta esos vértices sin avisar: el faldón se estiraba hasta el borde de la pantalla al mover la mano. Para puntos, una función propia (`lerp2`).
- **Escudo:** el ensō debe encerrar al mago entero (el director); un aro pequeño delante se lee como un objeto, no como protección.
- **Maldición ≠ maldición asesina:** el zarcillo lento que trepa sirve para maldiciones que dañan con el tiempo; un rayo que mata de golpe necesitaría otro lenguaje (y en esta serie se insinúa, no se muestra).
- **Estilos = pasadas de dibujo, no shaders de GPU.** Hacen el papel de un shader (misma geometría, distinta forma de pintarla), pero son funciones de Canvas 2D. Papel y boceto cuestan más (borde dentado densificado, tramas) que la tinta.
- **Mano y manga:** el muñón de la muñeca va corto (0,16 de la mano) y la manga se dibuja encima terminando en la muñeca. Con el muñón largo y la manga debajo, en papel recortado la mano parece flotar (el director).
- **Mano que «flota» en papel recortado:** el muñón de muñeca se dibujaba encima de la manga y la sombra de cada pieza lo despegaba. Con manga, la mano va sin muñeca (`noWrist`) y la manga se dibuja encima hasta el puño.
- **Personalidad en el rig:** cada personaje puede llevar un gesto fijo (`tilt`: cabeza ladeada), accesorios que definen la silueta (aros: anillos 3D casi laterales, de canto de frente y redondos de perfil) y color de pelo para los estilos con color (`hairCol`).
- **Mechones delanteros que tapan la cara:** si una manta delantera mira al espectador, empujarla hacia atrás respecto a la cara (`bf` negativo); y estrechar sus anclas para que empiece en la sien, no cerca del centro.
- **Cuello de camisa y corbata:** se dibujan antes que la túnica; la túnica, con la V recortada, los enmarca y recorta lo que sobresale al girar.

### Primera escena con el motor nuevo · «El Perdón» (Ep. III, 7:26)
- **Plano general en silueta, primeros planos en lavado con sombra:** la serie conserva su identidad en los planos abiertos y la luz esculpe las caras sin rasgos en los cerrados.
- **El primer plano de manos es el corazón de la escena:** las manos que se acercan con el hilo entre las muñecas y el oro que nace en el apretón cuentan el perdón sin palabras. Era imposible con la manopla.
- **La luna detrás de la fachada no se ve:** revisar que lo importante del cielo caiga en el hueco entre los postes. Fachadas opacas (~0,97); a 0,78 se transparentan.
- **El farol en medio de los personajes corta la composición:** en planos cerrados, moverlo detrás de uno de ellos (contraluz).
- **Nieve sin estado** (posición = función del tiempo) permite saltar a cualquier instante para las capturas.
- **Sonido guiado por el tiempo de la escena:** parámetros continuos (viento, pad, zumbido de la maldición que se apaga con ella) y eventos al cruzar un instante (campanas, chispas). Pausar o saltar no rompe nada.

### Tráiler y «El Perdón» v2 (15-10-2026)
- **Primeros planos de cara: todavía no** (el director). Con el motor actual se ven raros; se cambian por **planos medios en silueta** (figura grande, recortada por abajo, luz de borde), que es donde el motor brilla.
- **Manos en primer plano: la cámara cerca de las manos**, que solo asomen los antebrazos desde el borde. Brazos largos con manos pequeñas se ven raros.
- **Escala del escenario atada a la de los personajes:** el porche se dibuja en función de `k` (techo ≈ 1,5 alturas, postes cada ≈ 2,6 alturas, farol ≈ 1,15 alturas). Un farol más bajo que la cabeza delata el error de escala enseguida.
- **Película = objeto FILM** (planos, subtítulos, rótulos, acordes, eventos, viento, zumbido) sobre un motor común; el tráiler y la escena comparten todo lo demás.
- **Para capturar un instante con física hay que simular desde el inicio del plano** (`__seek` calienta desde `t0` del plano), si no el ragdoll y las telas no están donde deberían.
- **El epílogo de primavera es de tres, no de cuatro:** Damien se entregó a los aurores. Revisar la biblia antes de poner a alguien en un plano.

### Cambio de personajes y tráiler v2 (15-10-2026)
- **Lo más débil del tráiler v1 eran los fondos** (el director): rehechos a mano para el motor nuevo perdían todo el detalle de la acuarela. Solución: no rehacer escenas, **cambiar solo los personajes** de las películas originales.
- **Un solo punto de entrada para los personajes:** las películas viejas dibujan a cada mago con `dm()`. Sustituir esa función (adaptador `nr_adapter.js`) basta para que las tres películas usen el rig nuevo: la pose vieja (cadera, torso, hombros, manos, pies, cabeza) se traduce a articulaciones nuevas con IK para codos y rodillas. Fondos, cámara, música, efectos y sellos quedan intactos.
- **Dos motores en una página:** el laboratorio va dentro de `const NR = (() => {...})()` para que sus nombres no choquen con los del motor viejo. Se dibuja en una capa aparte con la transformación de la cámara (`sync`) y se compone con el alfa de la escena.
- **Sombras de `softFill` con zoom:** el desplazamiento de la sombra va en píxeles de pantalla; hay que multiplicarlo por la escala real del contexto (`getTransform().a/.b`), no por `U`. Con la cámara de las películas (zoom) salían figuras negras duplicadas arriba a la izquierda. Arreglado también en el laboratorio.
- **Sellos de casa mixtos** (`{a, b, k}` mientras cambian de casa) rompían el rig nuevo: el adaptador elige la casa visible (`nrHouse`).
- **Tráiler que «conduce» películas:** cada episodio va en un iframe del mismo origen y el tráiler les dice en qué segundo están y las dibuja él (`__ctl.drive`), así todo va sincronizado con un solo reloj y sin sonido propio. Los primeros planos van en una capa encima con el motor nuevo.
- **Al saltar, calentar medio segundo** (varios fotogramas antes del corte) para que partículas y telas estén en su sitio; el parpadeo de tinta del corte lo tapa.
- **Zoom de cámara con CSS** (`scale` lento sobre el iframe) acerca a personajes pequeños sin re-renderizar; por encima de ~1,3 se nota blando.
- **Juramento de los niños sin posición rara:** primer plano de tres manos con un corte en la palma; la sangre baja por los dedos, las tres gotas se juntan donde se tocan las yemas y caen como una sola (las dos ideas de el director juntas). La gravedad manda: las gotas no suben.
- **Los hechizos de las películas (texto DOM) se dejan visibles** en el tráiler; el resto del texto se oculta y los subtítulos los pone el tráiler.

### Arreglos tras la revisión de el director (15-10-2026)
- **Pelo y capa congelados a 120/144 Hz:** los pasos de física se calculaban redondeando el tiempo del fotograma a pasos de 60 Hz. A 144 Hz cada fotograma dura 0,42 pasos → redondeo 0 → la tela nunca avanzaba y se quedaba estirada como una bandera. Ahora se acumula el resto entre fotogramas (como el reproductor del laboratorio). **Probar siempre a 60, 144 y 240 Hz** (`dbg/hz.py`): en las capturas de prueba (pasos fijos) el fallo no se ve.
- **Manos en «garra»:** la pose «de pie» del motor viejo lleva el antebrazo hacia delante en horizontal; con mangas anchas parecía reposo, con manos de verdad es una garra. Si el brazo cuelga (no hay gesto), el antebrazo se estira paralelo al torso. Se corrige en la pose (`mage`), no en el dibujo, para que cartas, libros e hilos que van en la muñeca sigan a la mano.
- **Magia con el material nuevo:** `beam`, `orb`, `shield`, `hilo`, `vein` y `wristRing` se sustituyen por pincelada con alma de papel, flor de tinta, ensō que envuelve al mago entero (centrado en el cuerpo, no en la punta de la varita) e hilo de tinta sin brillo. Los tiempos de cada escena no cambian.
- **Queda en estilo viejo:** efectos que cada escena dibuja a mano (estallido de la Selección, motas, chispas, brillos de luz), los insertos de manos de las películas y los niños del fuerte de sábanas.
- **Cuellos larguísimos en los niños (Ep. I):** el motor viejo hace a los niños con torso corto (21) pero la cabeza a distancia de adulto; el adaptador escala el torso a talla de adulto y estiraba también el cuello un 50 %. La cabeza se coloca ahora a distancia de adulto del torso (a los adultos no les cambia nada).
- **Niños que se leen como niños:** piernas al 76 % (la cadera baja y el cuerpo con ella) y cabeza 1,38 veces más grande (`headK` en `dressBody`), con el pivote de la cabeza a distancia de adulto (subirla más alargó el cuello otra vez). **Las manos bajan con el cuerpo**: la primera versión las dejaba donde estaban para no despegar los objetos que sostienen y los brazos se doblaban hacia el pecho como un T-rex (el director). Lo que la escena dibuja en la mano (`after`) y el sello se desplazan lo mismo.
- **Fantasmas de los niños (Ep. II y III)** también con el rig nuevo: tinta clara y translúcida (`ghostKids` llama a `dm` con `ink`).

> Manual de uso del rig nuevo, el adaptador y el tráiler: `RIG.md`.

> Fondos con mucho detalle (acuarela y papel recortado, «Atlas de ciudades»): `FONDOS.md`.

### «El Invernadero de Cristal y Ceniza» (15-10-2026)
Prueba de 3:00 con todo lo nuevo: el rig, la magia de tinta y fondos con mucho detalle. Es un duelo de dos magos en un invernadero victoriano bajo la tormenta. Código en `invernadero/`, película en `peliculas/el-invernadero-de-cristal-y-ceniza.html`, guion en `invernadero/GUION.md`.

**El escenario**
- **Interior en perspectiva viva en vez de capas planas.** Con una cámara de verdad (`PJ(x, y, z)`: x a lo largo de la nave, z en profundidad, una unidad ≈ 1 cm), el paralaje sale solo y la cámara puede ser baja, hacer contrapicado (desplazando la imagen con `ty`) o un travelling sin repintar nada.
  - Lo que se rompe o se dobla se dibuja vivo cada fotograma: costillas del techo, paneles, columnas, plantas.
  - Lo plano se pinta una sola vez: el muro de cristal del fondo y el suelo visto desde arriba.
- **El suelo en perspectiva con Canvas 2D:** se pinta visto desde arriba y se dibuja en franjas horizontales. Cada franja es afín y lleva su propia escala.
  - Las franjas se reparten solo por lo visible del suelo; si no, cerca de la cámara quedan muy altas y sale un suelo «de ladrillos» roto.
  - Hay dos texturas: una cercana más densa y otra lejana.
- **Muro de cristal = dos sprites (entero y roto).** Se dibuja el roto y encima el entero recortado a los paneles que siguen enteros. Romper paneles es cambiar la lista del recorte.
  - El reflejo en los charcos es ese mismo muro con la escala Y invertida: es exacto y cuesta un `drawImage`.
- **El rayo atraviesa el vidrio sucio:** papel en «screen» solo dentro de los paneles, y el hierro queda negro. Las siluetas a contraluz salen solas.
- **La luz de las ventanas en el suelo** son los paneles proyectados con la dirección de la luz. Las «sombras líquidas» son una textura de regueros que se desplaza en z (en el cristal las gotas bajan, así que su sombra se aleja de la cámara).
- **Pasillo central con baldosas hidráulicas en diagonal y cenefa:** da perspectiva y lugar. Las losas lisas en hileras se leían como tablones.
- **Plantas reconocibles:**
  - una platanera con las hojas en abanico desde un punto parece una hoja de marihuana; las hojas tienen que salir a alturas distintas del tallo y arquearse;
  - en los helechos arborescentes, los folíolos de dos tonos alternos hacían un ajedrezado: el tono va por la cara de arriba o la de abajo, no alterno.
- **No pongas columnas de primer plano donde caen los planos importantes:** una tapó el golpe a la columna principal. Hay que revisar las posiciones con las cámaras de todos los planos.

**Efectos (todos en función del tiempo, sin estado: se puede saltar)**
- **Fuego líquido:** la primera versión era un tubo naranja con alma de papel («salchicha»). Funciona mejor con tres hebras finas que se enroscan, una flor de fuego en la punta y lenguas curvas que se quedan atrás. Las púas regulares parecían una oruga.
- **Vapor:** son columnas estrechas que suben (elipses altas, poca opacidad). Las manchas redondas grandes tapaban la escena como niebla sucia.
- **Losas que se levantan:**
  - son bloques gruesos (30) con el borde de arriba apenas roto y oscuros;
  - finos, claros y con el borde dentado parecían bolsas de papel;
  - la base siempre en el suelo: con el rebote flotaban y las raíces parecían patas de mueble.
- **Cristales que se paran en el aire:** tienen que caer despacio (velocidad límite) y desprenderse durante varios segundos. Con gravedad real ya estaban en el suelo cuando B los detiene.
- **Haces que chocan:** con una hélice regular parecían bastones de caramelo; mejor una pincelada con cerdas y ruido. La esfera necesita remolinos de tinta dentro o es solo un disco blanco.
- **Brillo:** con una luz radial a toda intensidad, el centro del cuadro queda blanco y se pierde la tinta. La luz del entorno tiene que ser más ancha y suave, y la del hechizo pequeña.
- **Cortes en las raíces (rodajas):** la cara del corte tiene que ser tono medio. En color claro, decenas de discos claros dominan todos los planos siguientes.
- **La detonación es silenciosa:** el master baja a 0 en 15 ms y vuelven primero la lluvia, luego las respiraciones.

**Personajes**
- **Viento en las telas:** `WIND.x` (global, en pantalla) suma una fuerza con ráfagas e inclina la forma de reposo de la tela. Solo con la fuerza, la rigidez gana y la capa sigue colgando. Medido igual a 60, 144 y 240 Hz.
- **`capeLen`** en `dressBody`: capa larga y pesada (1,22) o corta (0,62). Distingue a los dos magos en silueta tanto como el pelo.
- **La estela de un gesto** (el círculo de B, el arco de A) se calcula con la pose en instantes pasados (`tipAt`), sin guardar historial: así funciona igual al saltar.

**Rendimiento** (Chromium sin GPU, 1280×720): 70–115 ms por fotograma. Pesan las pasadas a pantalla completa (cielo, muro, dos capas de luz, papel) y los dos magos. Con GPU debería ir fluido; falta medirlo en un PC de verdad. Las capas de luz solo se componen si algo dibujó en ellas.

**Revisión de el director (v2)**
- **Pies que no patinan:** al caminar, en cada paso cuerpo y pies se mueven con la misma interpolación, así el pie apoyado queda fijo en el mundo (x + f1 constante). El pie que avanza se levanta (`f1y`/`f2y`).
- **Una carga tiene que leerse como carga:** el círculo de B parecía un ataque que no salió. Ahora, mientras traza el círculo, le reptan chispas por el cuerpo y el brazo, la punta crece, y al terminar descarga un estallido de rayos del que nace la onda. Llevan el mismo sonido: chisporroteo que crece y un chasquido.
- **Lo 2D se lee 3D si tiene profundidad de verdad:**
  - la cúpula hexagonal es una esfera proyectada con la cámara del mundo (celdas en latitud y longitud), que gira despacio;
  - la mitad de atrás va en la lista de profundidad detrás del mago y la de delante encima;
  - las celdas brillan según el ángulo, y cada impacto manda una onda por la superficie (distancia angular);
  - un anillo de luz marca donde toca el suelo.
  - La esfera del choque usa el mismo truco: anillos cuya mitad trasera va antes del núcleo y la delantera después, y tentáculos de energía.
- **Cortes:** la cara del corte sigue el ángulo del tajo (más larga cuanto más oblicuo). Tocón y trozo que cae se recortan por ese plano; el trozo primero resbala por el corte y luego cae. De cada corte salen dos rodajas que giran y quedan en el suelo.
- **Variedad en lo repetido:** cuatro clases de esquirla (astilla, trozo de cuatro lados, aguja y curva de los arcos de abanico).
- **Capas en el choque:** la presión de la esfera las empuja hacia fuera (viento por mago, no global) y el punto negro las aspira.

## Claude Hollywood 101 (Aguada, día de otoño)
- **ElevenLabs desde la nube: una llamada a la vez.** 17 en paralelo dieron 429 y luego «Free Tier disabled» (temporal). Secuencial, esperando cada una, funcionó. Las etiquetas `[excited]` cuentan como caracteres.
- **La voz real es más lenta que el cálculo:** ~10 car/s con eleven_v4 (no 14,5). Medir cada MP3 y sacar de ahí los tiempos; partir los subtítulos en las pausas (silencedetect).
- **De día el vidrio casi no se ve:** un hueco en el muro solo se lee si faltan los hierros y hay polvo y esquirlas; despejar las plantas delante.
- **Lo que está detrás de las palmeras no existe para el espectador:** las pantallas de B3 pasaron del muro a cristales colgados del techo.
- **Personaje pixel art en mundo 3D:** escala `PS(z)` redondeada a píxeles enteros, `imageSmoothingEnabled = false`, sombra y reflejo también en la cuadrícula.
- **Saltar en la línea de tiempo con audio programado:** todos los sonidos van a buses que se reemplazan al saltar o pausar; los eventos se programan con 0,2 s de anticipación.

## Lo-Fi Codes (música 100 % sintetizada, varios escenarios)
- **Grabar la música sin conexión** (`OfflineAudioContext`) sirve para medir niveles y exportar MP3. Ojo: el bucle de la página sigue llamando a `auUpdate` y le pone automatizaciones al grafo de la grabación; bloquearlo con una bandera (`AU.offline`).
- **Medir el balance por bandas** antes de entregar: la primera mezcla tenía los graves 28 dB por encima de los medios (bombo y bajo tapaban el piano). Objetivo lo-fi cálido: graves ≈ bajo-medios, medios −3 a −15, presencia y brillo ≈ −20. Integrado −14 LUFS.
- **Wow & flutter barato:** un solo oscilador lento (0,42 Hz + 6,3 Hz) conectado al `detune` de cada nota; desconectarlo en `onended` para no acumular nodos.
- **El bombo hace respirar al teclado:** bajar la ganancia del bus de teclado en cada bombo (`setValueAtTime` + `setTargetAtTime`).
- **Otro escenario con el mismo motor:** cambiar el decorado y conservar `PJ/PS`, las franjas de suelo (aquí con baldosa que se repite en x) y la lista de profundidad. La carretera, en cambio, va mejor en 2D con capas de paralaje.
- **Personajes pixel art que miran al mar:** hace falta una vista de espaldas (misma cuadrícula sin cara). El respaldo del banco va del lado de la cámara.

## Entre el Vapor y el Bit · fase 1 (motor Escenarios, el estudio)
- **Nuevo estándar de mapas:** cada superficie es una textura pintada una vez sobre un rectángulo 3D (`vplane`, `hplane`, `box3`); todo lo que tiene profundidad va a la lista `put/flush`. El Atlas y los fondos de Lo-Fi quedan como legacy.
- **Las tiras de un plano horizontal son paralelogramos:** el borde derecho del lado cercano se queda corto y la pantalla se ve dentada. Hay que estirar `xr` para cubrir la pantalla en los dos bordes de la tira, y dibujar las paredes *después* del suelo y del techo para que tapen los bordes.
- **La espiga de parqué hacia el fondo se lee como arcos** (moiré en perspectiva); con la espina a lo ancho se lee como espiga.
- **Sol por la persiana:** cada rendija se proyecta en 3D sobre cada receptor y se recorta a sus bordes. Las sombras son los oclusores proyectados con la misma dirección, y las hojas de monstera tienen agujeros (`evenodd`). Una luz rasante (`dir = [1, .22, .6]`) dibuja franjas en diagonal sobre la pared. Para que el polvo de la sábana brille, la cama tiene que estar en el camino de los haces: la planta del cuarto se decide con la luz.
- **El búfer de luz por receptor era carísimo** a pantalla completa (dos composiciones por receptor). Limitado al rectángulo donde cae la luz, y con la sombra ambiente **horneada** en las texturas, el plano general pasó de ~120 a ~60 ms en CPU.
- **Tela horneada:** se simula una vez en la carga y se guarda a 60 Hz (función de t, se puede saltar). **El impulso se aplica UNA vez:** sumarlo en cada subpaso durante 0,1 s lo multiplica por 24 y la sábana atraviesa el techo. Pon también un techo de colisión.
- **El sombreado por cara sale en damero:** se suaviza con normales promediadas por vértice y el sol medio de las esquinas.
- **Una tela en el suelo se ordena como suelo;** si no, tapa al personaje que está encima.
- **Caja de diálogo pixel:** si el que habla está en la mitad de abajo del cuadro, la caja va arriba (como en los RPG de 8 bits). Para asomarse de debajo de la sábana basta un recorte de filas del sprite (`crop`) y una posición que sube con el recorte.
- **Cámara lenta con tiempo físico:** `phys(t)` estira un tramo; tela, polvo y salto usan el tiempo físico y el resto (diálogos, cámara, música) el real.
- **Audio:** la primera mezcla salió a −31 LUFS. Con el volumen general en 2,0 y un compresor firme (umbral −20, razón 8) queda en −15,8 LUFS. La caja de música de la intro ya llena sola los medios: bajarla.
- **Marcas y elenco compartidos:** `marcas/` y `personajes/` se meten en cada película desde `build.py`; los nombres de personajes nuevos son realistas y al azar.

## Entre el Vapor y el Bit · fase 2 (la calle y Molienda)
- **`ctx.filter` por cuadro es veneno:** un `blur(1.5px)` en unos cables subió la calle de 26 a 300 ms por cuadro (CPU). Todo desenfoque se hornea en la carga (`sprBlur`).
- **Travelling en cuatro planos con el mismo motor:** no hacen falta tiras repetidas. Basta poner las cosas a su profundidad (bordillo z 250, Teo 560, fachadas 1400, ciudad 9000) y mover la cámara en x. El paralaje sale solo.
- **Para ver las escaleras de incendio y su vapor** hubo que bajar el zoom (0,86) y empujar la imagen hacia abajo (`ty` = 150). Los cables cuelgan bajo (comba de 2–3 m) para entrar en cuadro.
- **El cromo no es vidrio:** un reflejo con colores saturados (ventanas cian, siluetas) se lee como vitrina. Funciona desaturar la placa, multiplicar un degradado gris con bandas, sumar 5–7 franjas especulares y repintar encima el logo y los manómetros.
- **Ladrillo a distancia:** una baldosa de ladrillo como patrón multiplicado y teñida por edificio. Pintar ladrillo a ladrillo cada fachada lejana costaría segundos de carga.
- **Personajes del mundo con su tema:** Valeria (barista) tiene un tema corto a 96 BPM con swing (pulso 12 %, bajo caminante en triángulo, acordes de caja de música, escobillas). Es liviano: unos 30 eventos por compás.
- **La caja de diálogo sabe quién habla:** el ancla busca al hablante del diálogo activo (Teo en su escena o Valeria) para decidir si va arriba o abajo.

## Entre el Vapor y el Bit · fase 3 (el parque y el Invernadero de día)
- **Un estanque se ve solo si la cámara lo mira desde arriba:** con la cámara a la altura de Teo el agua era una tira. Hay que subirla (`y` −260) y compensar con `ty` negativo para que el personaje no se salga por abajo.
- **El reflejo de alguien que corre junto a un vidrio** va a la profundidad del espejo (`2·z_vidrio − z_personaje`) a la misma x, con poca opacidad y recortado por paneles, cada uno algo corrido (vidrios curvos). Se lee de inmediato.
- **Una hilera de un solo tipo de árbol parece papel tapiz:** hay que alternar sauces y árboles redondos con altura y profundidad al azar, también en el reflejo.
- **Los círculos de color desenfocados en primer plano distraen** (parecen manchas de la lente); en primer plano, verdes.
- **Un parque largo necesita un final:** la reja de salida con el escudo de la ciudad cierra el recorrido.
- **Personajes de paso:** un pato que solo dice «Cuac.» (voz de pulso grave, ánimo de sueño) y la respuesta seca de Teo funcionan mejor que un diálogo largo.

## Entre el Vapor y el Bit · fase 4 (la cocina Brasa y Bruma)
- **Lo que entra y sale por una puerta tiene que estar donde mira la cámara.** La cámara no gira; una puerta en la pared lateral, cerca del plano de cámara, queda fuera de cuadro en todos los planos. En la pared del fondo se ve en el general, en el plano medio y en la espera.
- **Personajes sobre muebles:** si están encima de un mostrador se dibujan dentro del callback de ese mueble (`onPass`, `onRange`), después de la caja; si no, la tapa del mueble les tapa los pies.
- **El mobiliario de delante tapa a quien está detrás.** Para ver a Teo en el fogón por encima del pase, la cámara sube (`y` −230) y `ty` muy negativo recentra la imagen: la impresora queda por debajo de sus pies.
- **Las luces aditivas escalan con el zoom.** Un `LGT` de radio `k·PS(z)` cubre toda la pantalla en un primer plano y lava la imagen (neblina rosa de las lámparas). Hay que bajar el alfa o el radio.
- **Llamas con `lighter`:** muchas lenguas superpuestas se queman a blanco. Con alfas de 0,25–0,5 y unas 45 lenguas se lee naranja, azul en la base y amarillo arriba.
- **Las sombras enormes de una llamarada** solo aparecen si los objetos están entre la llama y la pared y lejos de la pared (factor `(z_pared − z_luz)/(z_obj − z_luz)`). Cucharones pegados al azulejo dan sombras del mismo tamaño.
- **Insertos de receta a pantalla completa** (en unidades de pantalla, sin cámara 3D): el detalle de cocina (microgotas con rebote calculado sin estado, espuma con burbujas que crecen y revientan, láminas pintadas una vez) solo se lee de cerca. Un brillo rojo encima del plato negro lo vuelve marrón: la luz de las lámparas va **debajo** del plato y encima solo un `soft-light` suave.
- **Teo se asoma por el borde del inserto** (pixel grande, cortado): mantiene al personaje en los planos de manos sin dibujar manos.
- **Los textos de diálogo largos se salen de la caja:** tres líneas como máximo; recortar la frase.

## Entre el Vapor y el Bit · fases 5 y 6 (el turno en avance rápido y la noche)
- **Avance rápido con cámara fija:** todo es función de t (caos que crece y se limpia, manchas con hora de aparición y de limpieza, torres de platos, serpentina con largo creciente sobre una ruta 3D). Los personajes como **estelas** (tres copias semitransparentes a pocos milisegundos) leen «velocidad» sin animación nueva. Hay que apagarlas antes de que vuelvan los personajes sólidos o se ven duplicados.
- **Apagar una cocina:** cada luz con su interruptor (`power(t)`) y su «clack»; al final, un velo oscuro *encima* de lo pintado y *debajo* de las luces (`LGT`), y lo que queda encendido (matamoscas UV, cartel de SALIDA, displays de los roners) cuenta la hora.
- **Noche sobre un mapa de día:** el mismo parque con un `multiply` azul después de la lista de profundidad y las luces encima (farolas, luciérnagas, el brillo del invernadero). El personaje se vuelve a dibujar a medio alfa encima del velo para que se lea.
- **Un sprite girado gira sobre el 45 % de su altura:** para tumbar a Teo en la cama hay que bajarle el pie (y ≈ altura del colchón − 0,45·alto del sprite) o queda flotando.
- **Las luces aditivas y el zoom, otra vez:** el neón que entra por la ventana lavaba los primeros planos de cian. Se divide el radio y el alfa por el zoom de la cámara.
- **La tela se hornea otra vez para cada gesto:** la caída en la cama es una sábana nueva (reposo sobre el colchón, una esfera que baja y un empujón hacia arriba de los bordes lejanos), así se ve que se infla y se asienta.
- **La noche suena más baja a propósito** (−17 a −19 LUFS frente a −14/−16 del día), pero no menos: grillos, respiración, la nana. Por debajo de −20 se pierde.

## Entre el Vapor y el Bit · correcciones tras el estreno (notas de el director)
- **Otra vez un nombre repetido:** `paintShelf` de la cocina pisó al del estudio y la estantería de libros salió con frascos y platos. Antes de declarar una función, buscar el nombre en todos los módulos (`grep -n "function nombre"`). El build no avisa porque es JavaScript válido.
- **Suelo en trozos = triángulos vacíos:** cada tira de `hplane` es un paralelogramo; si su ancho sale del borde lejano, el cercano se queda corto y entre trozos contiguos aparece un triángulo. Ahora el ancho sale del borde **cercano** (el más largo): los trozos se solapan un poco en vez de abrirse.
- **Una estructura de vidrio necesita sus caras de cierre:** sin testeros en los extremos de las bóvedas ni laterales en el pabellón que sobresale, se ve hueca. Detrás del vidrio va siempre algo: follaje continuo en el techo, con claros que se abren poco a poco y nunca de golpe.
- **Una calle necesita vida, no solo fachadas:** calzada con tráfico (taxis, coches, furgonetas y autobús con marcas del mundo), vecinos que caminan y otros que esperan y miran pasar al protagonista. El vapor solo sale de donde tiene sentido: alcantarillas y registros, no de las fachadas.
- **Un sprite reflejado refleja también sus rótulos** («IXAT»). Los vehículos que miran a la derecha se pintan ya reflejados, con los textos y logos devueltos a su sentido.
- **Toda tienda que se usa necesita su puerta** (y si se entra por ella, que se vea dónde está).
- **La caja de diálogo admite tres líneas:** si el texto es más largo, sube como en los RPG. Aun así, mejor partir las frases largas en dos cajas.

## Interiores detrás de las ventanas (issue #1, banco en la calle Almagre)
- **No hace falta fingir:** el *interior mapping* de los juegos calcula en un shader qué pared «golpearía» cada píxel porque no hay geometría. Con nuestra cámara 3D basta poner la caja de la habitación detrás del vidrio y proyectarla con `PJ`. Perspectiva exacta, código que ya existía.
- **Dibujar el interior antes que la fachada,** con el vidrio troquelado en el sprite de la fachada: los hierros, marcos, aires acondicionados y macetas quedan delante sin ordenar nada. Troquelar **después** de pintar el marco pero **antes** de la escalera de incendios.
- **Recortar cada ventana a su hueco:** las cajas de habitaciones vecinas se solapan en pantalla, y sin recorte la pared de una se pinta en el hueco de la otra. Y solo se dibujan las caras que miran a la cámara (pared izquierda si `CAM.x > x0`, techo si `CAM.y > techo`…).
- **De día una ventana es oscura y refleja; de noche, al revés.** Interiores claros de día se ven falsos al instante.
- **El velo de noche tapaba el detalle de las encendidas:** sumarles luz uniforme encima las volvía rectángulos planos. Funciona dejarlas fuera del velo (`interiorNightVeil` con `evenodd`) y poner solo el brillo hacia fuera en la capa `LGF`.
- **La luz de un monitor en la capa `LGF` se veía fuera de la ventana** (rectángulos azules flotando en la pared): esa capa no tiene recorte ni la tapa la fachada. Lo que está dentro de la habitación se ilumina dentro del recorte; a `LGF` solo va lo que sale por la ventana.
- **Tamaño real en pantalla:** con la cámara de la película, una ventana mide unos 65 px a 1080p. El nivel completo empieza en 54 px; en planos abiertos (zoom 0,5) bajan a ~38 px y pasan a tarjeta sin que se note.
- **Coste:** ~3 ms con 30 ventanas completas (CPU); tarjeta 1,1 ms con 48; plano 0,8 ms. La calle en sí cuesta 40–50 ms en CPU: los interiores no son el problema.
- **Comprobar que una película no cambió** tras tocar un módulo compartido: renderizar los mismos instantes con el HTML publicado y con el reconstruido, y comparar píxel a píxel (aquí, diferencia cero).

## Fachadas con volumen y tiendas (banco en la calle Almagre)
- **Lo que vende el volumen son las sombras, no las caras.** Una cornisa de 40 cm vista de frente es una franja; su sombra barrida hacia abajo en la pared es lo que la despega. Todas las sombras de un edificio van en un solo `Path2D` con el mismo vector de sol y se pintan con un único `fill`.
- **Retranquear solo hacia atrás.** Con la acera fija, un edificio adelantado se come la acera; uno atrasado solo pide alargar la acera (`floorFx`) y deja ver la esquina del vecino, que es justo lo que quita el efecto cartón.
- **Las escaleras de incendios como losas se ven negras desde abajo.** La plataforma es una reja: un canto delgado delante y barras hacia la pared. Todo el hierro va en un solo trazo, y su sombra es el mismo trazo proyectado en la pared.
- **El velo de noche y lo que cuelga delante de lo encendido:** si el escaparate queda entero fuera del velo, el toldo se ve claro a medias. El rectángulo encendido empieza bajo el faldón.
- **Escalones que se solapan en volumen se pintan mal** por mucho que se ordenen: cada escalón ocupa solo su franja de profundidad y se pintan de la pared hacia fuera.
- **Variedad con baraja:** las tiendas salen de una baraja mezclada con la semilla (todas antes de repetir). Elegirlas al azar daba cuatro lavanderías en una manzana.
- **La gramática de estilos funciona mejor que el azar total:** cada estilo fija pisos, altura de piso, tamaño de ventana, cornisa y elementos propios; el azar solo elige dentro.
- **Lo caro de la calle no eran las fachadas:** al medir por `put`, los coches de noche costaban ~28 ms del cuadro en CPU. Hay que medir por pieza antes de optimizar lo que parece caro.
- **Un velo de noche con huecos tiene que ir en su sitio de la profundidad** (visto en un iPhone): con un solo velo al final del cuadro, un coche que pasaba delante de un escaparate encendido quedaba sin velo justo en ese rectángulo, y el brillo de la ventana le caía encima. Parecía una capa de papel con luz. Se arregla cortando en dos capas: el fondo recibe el velo con huecos y la luz de las ventanas; el primer plano, el mismo velo (multiplicar y luego `destination-in` con su propio alfa) por encima. La luz que sale de un escaparate a la acera va con el fondo (`LGF` antes del primer plano), no encima de los coches.
- **Desde arriba se acaba el decorado:** la manzana tiene 9 m de fondo (`FAC.DEEP`) y detrás no hay nada. Vale para la cámara de calle; un plano cenital necesita la manzana de atrás.

## ¡Tiembla, Fermín! (terror en Almagre, 7:12)
- **Interiores de verdad desde fuera:** cada sala de la mansión es un mapa completo con sus coordenadas propias (z = 0 es la pared de la fachada). Desde fuera se dibuja la misma sala con la cámara desplazada (`CAM − desplazamiento de la sala`), con su propia lista de profundidad, y se recorta a la unión de sus ventanas. Lo que se ve por la ventana es la sala real con quien esté dentro en ese instante (Evaristo leyendo, Pituca cruzando la galería, al amanecer los fantasmas que saludan).
- **Paredes que se alejan sin dientes:** una tira paralelogramo recortada al cuadrilátero deja escalones en la base. Funciona mapear cada tira con dos triángulos (transformación afín exacta por triángulo) y solapar las tiras un 30 %. Primero se pinta la tira entera con el triángulo de abajo; luego el de arriba encima.
- **Las tiras, iguales en pantalla, no en el mundo:** con tiras de 9 unidades había hasta 440 recortes por pared y picos de 200–500 ms por cuadro. El reparto en pantalla es `f = s·dA / (dB − s·(dB − dA))`, con dA y dB las distancias de los extremos a la cámara. Con eso bastan tiras de ~26 unidades (máximo 80) y no se ve la diferencia.
- **Los picos de un cuadro en Chrome sin GPU pueden ser falsos:** el lienzo acumula órdenes y las rasteriza de golpe (todo el tiempo cae en `restore`). Para medir de verdad hay que forzar el rasterizado con `getImageData(0, 0, 1, 1)` tras cada fase. La media real era de 25–50 ms.
- **Encuadrar al personaje, no la sala:** con `PS = FOC·zoom/d`, a 270 cm un flan de 1 m mide 500 unidades y los pies caen fuera del cuadro aunque la cámara «mire» al sitio correcto. Así salieron más de la mitad de los planos de la primera versión. La regla es `encuadre(x, z, d, {ys, sy, cy})`: la cámara se pone a distancia `d` y `ty` se calcula para que el punto `ys` del sujeto quede a la altura `sy` de la pantalla.
- **Lo que queda detrás de la cámara no se dibuja:** `PS` limita la distancia a 6 cm, así que una verja detrás del objetivo se agranda hasta tapar medio cuadro de negro. `bill` ya descarta lo que está detrás; las cajas y trazos propios (`facBox`, verjas) necesitan su propia comprobación.
- **Un objeto entre la cámara y el personaje en un primer plano** (el globo terráqueo de la biblioteca) se resuelve acercando la cámara más allá del objeto y bajando el zoom para conservar la escala.
- **Velo de noche con agujeros:** un velo multiplicado a media resolución con huecos `destination-out`. Los huecos son la linterna (un rayo contra las superficies de la sala, que proyecta una elipse), la luna (cada cristal proyectado en la dirección de la luz sobre suelo y paredes), las velas y el brillo de los fantasmas. La escena se pinta normal y la oscuridad se recorta encima.
- **Espejo de agua sin segundo motor:** se redefine `T0` para voltear alrededor de la línea del agua y se refleja `CAM.y`. La misma función de la sala dibuja el reflejo (`mirrorScene`).
- **Cámara lenta como función del tiempo:** `phys(t)` convierte el tiempo de la película en tiempo físico (más lento dentro de la ventana). El sonido usa la inversa (`real9`) para caer justo en el chapuzón.
- **Un personaje cómico que da miedo:** al piano le bastan la tapa como mandíbula (abierta solo ⅔, con el interior oscuro en degradado) y los colmillos dibujados *después* de la tapa. Con la tapa abierta del todo y roja se leía como una losa.
- **El retrato del cuadro de diálogo necesita `faceRect`:** sin él, el fantasma entero no cabía en la caja.
- **Una línea de diálogo lenta (`agotado`, 7 letras por segundo) tapa la siguiente:** comprueba `t + tw < siguiente − 0,35` para todas las líneas tras `dlgPrep`, y recorta `end` a la siguiente.
- **Correcciones tras el estreno (capturas de el director):**
  - el ventanal redondo de la torre dejaba ver el tejado de atrás: la sala de la torre se pintaba antes que el tejado. Las salas que asoman por encima de otras cubiertas se dibujan dentro del `put` de su muro;
  - el hueco negro de una puerta lateral (`doorX`) se pintaba sobre la pared: todo lo que hay «detrás» de un vano se recorta al vano (`clip3`);
  - Fermín pasaba por detrás de Severino y parecía flotar sobre él: dos personajes que se cruzan necesitan separación en x, y aquí es más natural que uno se aparte;
  - los churretes de la piedra eran rectángulos y se leían como barras: mejor cuñas finas y de poco alfa;
  - un piano negro en una casa a oscuras solo se veía como dientes flotando: le hace falta su propio halo en el velo de noche y un barniz con más reflejo;
  - una manta rectangular con una cabeza encima parece un error; una capucha con un hueco para los ojos cuenta lo mismo (tiene miedo) y se lee al instante.
- **Película → MP4 (`herramientas/video.py`):**
  - no se graba la pantalla: se llama a `drawFrame(t)` en cada tiempo exacto y se toma `cv.toDataURL('image/jpeg')`, así sale sin tirones aunque el ordenador sea lento;
  - el audio sale de `__renderSong` (sin conexión) a 48 kHz;
  - se trabaja en bloques de fotogramas repartidos entre varios navegadores (una página nueva por bloque, medio segundo de calentamiento antes del primer fotograma) y se unen con el `concat` de ffmpeg sin recodificar;
  - el lienzo se fija a la medida pedida reemplazando `resize`, sin el tope de 1080p del reproductor;
  - el bucle `requestAnimationFrame` queda en reposo con `READY = false`.
  - **«Se queda en el 100 %»**: la barra contaba solo fotogramas y el sonido seguía renderizándose sin aviso.
    - El coste de `__renderSong` crece con el cuadrado de la duración: 30 s tardan 2,6 s, 60 s tardan 16 s y 120 s tardan 56 s. Una película de 7 min de una vez son unos 12 min.
    - Ahora se renderiza en tramos de 30 s con 12 s de colchón previo, para que las notas que empezaron antes sigan sonando, y las uniones se funden en 50 ms: 2,5 min en total, sin chasquidos y con el mismo LUFS.
    - Una tarea larga sin fotogramas que contar tiene que decir en qué fase está («Imagen lista ✓ · terminando el sonido (tramo 3 de 15)», «Uniendo imagen y sonido…»).
    - El ffmpeg final lleva `-nostdin` y su error se muestra en vez de esperar en silencio.
  - **Un render largo tiene que poder reanudarse.** Una película de 32 minutos murió al 72 % con el contenedor, y no se podía seguir: los tramos estaban en una carpeta temporal al azar (`mkdtemp`) y ningún MP4 tenía el átomo `moov` (ffmpeg lo escribe al cerrar), así que no se podían leer.
    - Se rescató a mano: del `mdat` de cada tramo (desde el byte 48) se sacaron las unidades NAL (cada una con su longitud delante), se les pusieron delante el SPS y el PPS de un encode de 2 fotogramas hecho con el mismo comando de ffmpeg, y se volvieron a meter en un MP4 con PyAV, con los pts en orden de presentación. Funciona, pero cuesta una tarde.
    - Ahora `video.py` trabaja en una carpeta fija junto a la salida, `<salida>.partes/`: bloques de `--bloque` fotogramas (3600 = 1 min a 60 fps; una película corta se parte en 6 bloques de 2 s o más) en `bNNNN.mp4`, el sonido en `audio.wav`, y un `.ok` al lado de cada uno cuando ffmpeg termina bien. Al relanzarlo con las mismas opciones se salta lo que tiene `.ok`; al terminar, la unión se escribe dentro (`final.mp4`), se mueve a la salida y la carpeta se borra. Un MP4 a medias nunca lleva el nombre de salida, así que el modo «toda la carpeta» no confunde una película cortada con una hecha.
    - `firma.json` guarda la película (su sha1) y los ajustes que deciden cada fotograma (tamaño, fps, tramo, crf, calidad, título, bloque). Si algo cambia, se empieza de cero; `--de-cero` lo fuerza. El número de navegadores (`--jobs`) no entra en la firma, y el tamaño de bloque no depende de él: se puede reanudar con otro.
    - **Para que reanudar no cambie nada, cada bloque se dibuja en una página nueva**, aunque un navegador encadene varios. Así un bloque sale igual en la primera pasada que al repetirlo. Comprobado con un render de 1200 fotogramas cortado con `kill -9` y reanudado: la imagen es idéntica, paquete a paquete, a la de uno que no se cortó, los pts van seguidos de 0 a 1199, y en cada unión con movimiento cada fotograma coincide con el suyo de un render sin uniones (51 dB) y no con sus vecinos (32–46 dB).
    - Los bloques se escriben como MP4 fragmentado (`-movflags +frag_keyframe+empty_moov+default_base_moof`): uno cortado a medias se puede leer hasta su último fotograma clave. A `video.py` no le hace falta (sin `.ok`, el bloque se repite entero), pero ahorra el rescate si alguna vez hiciera falta. Al unir, el `concat` mete el SPS y el PPS en el primer paquete de cada bloque (44 bytes más), pero los fotogramas decodificados son los mismos.
    - Para comprobar si dos MP4 tienen la misma imagen: `ffmpeg -i X -map 0:v -c copy -f framemd5 -` da los pts, el tamaño y el md5 de cada paquete; sin `-c copy`, el md5 de cada fotograma decodificado.
    - El sonido de una película puede variar de una pasada a otra si `__renderSong` usa `Math.random` (pasa con la plantilla: el pico sale 0,39, 0,40 o 0,41). Al reanudar se reutiliza `audio.wav`, así que eso no cambia nada; pero para comparar dos renders, compara la imagen.
- **Una herramienta para todos necesita ventana y lanzador:**
  - `convertir-a-mp4.pyw` (Tkinter, que viene con Python en Windows y Mac) maneja a `video.py` desde un hilo aparte y se comunica por una cola: Tk solo se toca desde su propio hilo;
  - el ffmpeg puede venir con `imageio-ffmpeg`, y así no hay que configurar el PATH;
  - si `pip` falla sin permisos de administrador, se reintenta con `--user`;
  - los lanzadores de doble clic (`.bat`, `.command`, `.sh`) abren python.org si falta Python;
  - en Windows se usa `pythonw`/`pyw` y `CREATE_NO_WINDOW` para que ffmpeg no abra consolas negras;
  - `.gitattributes` fija CRLF para los `.bat`.

## Almagre Studios · imágenes del canal (banner y perfil)
- **El banner de YouTube es una película de un fotograma:**
  - se reutiliza la calle Almagre (fachadas con volumen y noche por capas) y se exporta con el mismo método que `video.py`: el lienzo a la medida exacta y `cv.toDataURL('image/png')`;
  - todo lo importante (letrero y reparto) va en la zona segura de 1546×423 del centro;
  - `?guias=1` la marca para revisar.
- **Quitar piezas de un mapa ajeno sin tocarlo:** `put` es `const`, pero `DLIST` es `let`. Una subclase de `Array` cuyo `push` descarta ciertas profundidades (el bordillo, z 250/410/420) deja fuera los parquímetros y los postes, y `flush()` la sustituye por una lista normal.
- **Un letrero de píxeles se mide por las dos cotas:** la escala de la letra sale del mínimo entre lo que cabe a lo ancho y lo que cabe a lo alto, o el subtítulo pisa las bombillas.
- **Foto de perfil:** se ve como un círculo de ~98 px. Una sola letra grande (Playfair, la de los títulos) con un personaje asomando se lee; un texto pequeño («STUDIOS») no, y se quita.

## ¿Para llevar? (comedia romántica en Molienda, 5:34)
- **Una semana de mañanas con la misma coreografía:** una sola función `teoRush(t, campanilla, o)` hace la visita entera (entra, derrapa, espera, salta al mostrador, coge el vaso, se va). Cada día cambia solo sus opciones: `wet` derrapa más y gotea, `noStop` no se para, `walk` entra caminando con la bandeja. Así los chistes cambian y el ritmo de la visita queda reconocible, que es parte del chiste.
- **Un mapa prestado con opciones en vez de tiempos fijos:** el café de la película original tenía a Iván y los sustos de los clientes clavados a sus segundos. La copia (`10_molienda.js`) los recibe como opciones (`ivan`, `startle`, `custo`, `viewTint`, `rain`, `bulbs`, `outside`) y sirve para seis días distintos.
- **La luz del día sin reconstruir el acabado:** `postFx` guarda su lienzo según el tono; cambiar de tono en cada día lo reconstruye en cada corte y en las cortinillas dos veces por cuadro. El café usa siempre el mismo tono y cada día pone encima un `multiply` y un `screen` baratos (`grade`).
- **`ctx.addPath` no existe:** solo `Path2D.addPath`. Para recortar varios huecos (los ventanales con lluvia) se juntan en un `Path2D` y se hace `ctx.clip(path)`.
- **Encuadrar a quien está sobre el mostrador:** el sprite tiene filas vacías arriba, así que el centro visible de Valeria está unos 20 cm por debajo de su centro teórico. Con `fr(x, z, zoom, yc, sy)` se encuadra el centro visible (y = −130), no el del sprite. El plano a dos (Teo en el suelo, Valeria arriba) necesita `ty` negativo para que no se corten los pies de Teo.
- **Lo que tapa al personaje está en el eje de la cámara:** la mesa con portátil del primer plano (x 520, z 300) quedaba justo entre la cámara e Iván. Se quita de la lista de clientes en lugar de mover la cámara en cada plano.
- **Los postes y parquímetros del primer plano de la calle se repiten cada 380 y 1300 cm:** para un plano corto de Teo parado, se elige su x de modo que la cámara caiga entre dos parquímetros y lejos de un poste.
- **Un texto que el público lee y el personaje no oye:** el miércoles, la confesión sale en la caja de diálogo mientras el molinillo y el vapor tapan los bleeps (volumen ×0,18 en esa ventana) y dos letreros gigantes tiemblan encima. El chiste se entiende sin explicarlo.
- **Las pistas vuelven como insertos:** los mismos insertos de la semana (la espuma, el vaso corrido, la galleta) se reutilizan el viernes con otra luz (`dried`, `grade` azul). Cuesta cero y hace que la deducción de Teo se vea.
- **Limitador suave en el motor:** el compresor (ataque de 4 ms, con ganancia de compensación automática) dejaba pasar picos de bombo y golpes que llegaban a 1,0. Un `WaveShaper` detrás, recto hasta 0,8 y con rodilla `tanh` hasta 0,99, quita la saturación sin cambiar el volumen (−15 LUFS de día). Con sobremuestreo `2x` los filtros volvían a pasar de 1,0: va sin sobremuestreo.
- **Medir dónde satura antes de bajar instrumentos:** el pico por segundo engaña; hubo que contar muestras. En 6 s de prisa solo 4 muestras tocaban el techo.

## Licencia para graznar (espías en Almagre, 6:06)
- **Personajes nuevos sin dibujar de cero:** Ramiro agente es el pato de siempre con opciones (`spy` cambia los colores del cuerpo por los de la gabardina y le pone la fedora en las filas vacías de arriba; `feet`, `step`, `kick`, `chop`, `shades`, `nohat`). Los becarios salen del constructor de NPC (`npcDef`) con un `extra` que pinta la cinta, la corbata y la diadema. El Doctor Beige se construye por código (rectángulos, juntas, ojos, monóculo, bigote) en lugar de con una cuadrícula a mano: así sus variantes (`laugh`, `point`, `party`) son dos líneas cada una.
- **Un «render 3D» a partir de un sprite pixel:** se agranda el cuadro ×8 con suavizado y se desenfoca una vez en la carga; con un umbral en el alfa queda una silueta lisa. Encima, `source-atop` con un degradado de estudio (luz arriba a la izquierda), un brillo especular, un borde oscuro radial y oclusión abajo. Sin cara ni píxeles se lee como un objeto de plastilina gris. La transición (`zapDraw`) funde los dos y pasa una barra de luz por encima; al revés, en arcoíris.
- **`pxFoot` devuelve píxeles de dispositivo; `PJ`, unidades de pantalla:** mezclarlos dentro de un `put` (que dibuja con la transformación del mundo) manda las líneas al otro lado del cuadro. La estela del pato salía cruzando la pantalla. Dentro de `put`, todo con `PJ`; con `setTransform(1,0,0,1,0,0)`, todo con `pxFoot` o `toPx(PJ())`.
- **Un ayudante de texto no debe llamar a `T0()`:** si lo hace, el dibujo en píxeles que lo llama sigue con la transformación del mundo y todo lo que viene detrás se desplaza medio cuadro (el inserto de la consola salía corrido). Los ayudantes de texto restauran su propio estado; el `T0()` va al final del inserto.
- **Colar personajes en un mapa ajeno sin tocarlo:** `drawParque` no tiene gancho de `items`, pero `put` antes de llamarlo funciona: la lista de profundidad no se vacía hasta su `flush()`. Para la noche, la copia de `parkNightPost` tiene un gancho (`PARK_AFTER`) que vuelve a pintar a los personajes por encima del velo, como la película original hacía con Teo.
- **Las cosas de oficina a escala de sus empleados:** con cajas de 63 cm, las mamparas de 75 cm las tapaban enteras. Todo el decorado de la guarida es bajito (mesas a 46 cm, mamparas a 50) y así se ven las cabezas sobre los cubículos.
- **Una película que vive en voz baja** (noche, mar, oficina) se queda en −17 LUFS con el volumen del motor. `AU.vol` se puede subir por película en `audioInit` (2,5 aquí): el limitador nuevo aguanta los picos.

## Frecuencia Medialuna (drama en Rejilla y Almagre, 6:28)
- **Un comienzo triste se cuenta con un número:** el contador de oyentes en cero aparece primero pequeño en la pared, luego a pantalla completa (`contadorBig`) mientras Lola sigue animando a nadie. En la segunda mitad, el mismo contador (y el recuadro «OYENTES» del montaje) sube 1 → 37 → 412 → 2048 → 4096. El público entiende el arco sin una línea de diálogo.
- **Rejilla y Almagre son el mismo motor con otra luz:** Rejilla es gris, con becarios clónicos y paraguas, música ahogada desde la calle y un `grade` frío; Almagre reutiliza la calle, el parque y Molienda de películas anteriores. El contraste visual hace la mitad del trabajo emocional.
- **Pocos planos largos en la parte triste:** la cabina tiene un plano general y un plano medio de Lola, la lluvia sube con `rainScreen` y el pop se ahoga (`muffle`) en cuanto sale a la calle. Las pausas largas (el «…¿Hay alguien?» del autobús, con 1 s de silencio) pesan más que cualquier efecto.
- **Personajes pequeños en un decorado de adultos se pierden:** Lola mide unos 60 cm y en la cabina quedaba diminuta tras la mesa. El taburete sube (y 46), la mesa baja (−58) y la cámara se acerca; en el autobús, el sprite se dibuja en pantalla con un tamaño fijo (H/62 por celda) en lugar de proyectarlo.
- **Lo que tapa al personaje es otra vez la utilería:** el kit en el tejado y el mostrador del hotel tapaban a Lola y a Doña Paz. Se mueve al personaje (al lado de la caja, Paz más alta y girada), no la cámara.
- **Un letrero de neón debajo de un `grade` pierde la luz:** el «RADIO MEDIALUNA 88.8» se pintaba antes de oscurecer la calle y casi no se leía. Se vuelve a pintar después del `grade`, dentro de `fx`, igual que las luces.
- **Encuadrar la fiesta de la calle:** con la multitud a 6 m (la acera de enfrente del bordillo) los personajes salían como puntos al pie del cuadro. A 3,3–3,8 m, delante de los postes, se leen enteros; la cámara empieza en el letrero, alto, y baja hasta ellos.
- **Fuegos artificiales que se vean:** a z 4000 y con partículas de 3 unidades eran puntitos. Funcionan a z 3000 con 36 chispas, una estela corta por chispa, frenado exponencial (`1 − e^(−2,6a)`), caída cuadrática, parpadeo al final y una luz grande al estallar; un cohete sube medio segundo antes. El sonido usa el mismo `FIRE_N`/`FIRE_DT` y empieza 0,5 s antes, para que el silbido acompañe al cohete y el golpe caiga en el estallido.
- **La personalidad de una locutora famosa, sin copiarla:** el pedido pedía una DJ al estilo de una emisora de un videojuego. Se toma solo el tono (pop entusiasta, muletillas, autoironía: «Literal», «¡Holiii!»), nunca el nombre, las frases ni la emisora.
- **Correcciones tras el estreno (capturas del usuario):**
  - **Desde un tejado no se ve la calle:** la azotea usaba los cartones de la calle con la base en el suelo, así que asomaban portales y escaparates. Ahora la ciudad son dos filas de fachadas del motor (`facadeStreet`) dibujadas con la cámara subida a la altura del tejado (`CAM.y −= 1560` y después se restaura): el pretil tapa los pisos bajos y se ven pisos altos, tejados, depósitos de agua y chimeneas. Como esas filas solo salen de noche, sus texturas se oscurecen una vez en la carga (`nightTex`: `multiply` + `destination-in` para no rellenar los huecos de las ventanas).
  - **La calle de verdad:** la calle Almagre pasa a ser fachadas con volumen e interiores (dos tramos a los lados del hotel, `streetSpan` recorta el último edificio para dejar el hueco). La fachada pintada del hotel lleva sus ventanas troqueladas (`S.wins`) y detrás de cada una hay una habitación (`interiorsOf` + `interiorWindows`); de noche, en la fiesta, todas encendidas: el hotel está completo. El hotel va en la lista de profundidad (`put`), no dibujado directamente, para que los cantos de los vecinos no lo pisen.
  - **Noche por capas también en una película:** el patrón del banco (`put(ZV, nightLayerSplit)` y `nightLayerCompose` al terminar) funciona dentro de `drawCalle`. Lo que debe brillar sobre el velo va a la capa `LGF` (el neón recibe la función de luz como parámetro) o se pinta después del compuesto (el texto del neón, las luces de colores de la fiesta).
  - **Rejilla con interiores de oficina:** bloques `corpo` propios de la película (`Object.assign(FAC_STYLES, …)`), generados sin el azar de estilos de `facadeStreet` (que convierte dos iguales seguidos en ladrillo). Al motor le bastaron cuatro opciones nuevas en `facadeDraw` → `interiorWindow`: `tipo` fijo ('oficina'), `litCol` y `glow` (luz fría en lugar de cálida) y `npc` (por las oficinas pasan becarios, no vecinos de Almagre). Con eso, más coches con faros y reflejos en el asfalto mojado, un letrero de cotizaciones LED, semáforo, paso de cebra, conos de luz bajo la lluvia y balizas rojas, la ciudad gris tiene vida sin dejar de ser gris.
  - **Coches que son cajas no son coches:** un `box3` de 4 m se leía como una losa gris. Un perfil pintado una vez (carrocería, ventanillas, ruedas) y reflejado con `sx` para el otro carril basta.
  - **Ojos «vacíos»:** los vecinos tenían ojos de 2×2 todo negro. Lo típico funciona mejor que inventar: mismo 2×2, con el píxel de arriba a la izquierda blanco. Probé ojos de 3×3 con el brillo en el centro (inquietantes) y de 3×3 con las esquinas redondeadas (raros en la mayoría). Los de Sinergia (`CORP`) conservan los ojos vacíos a propósito.
  - **La pareja baila junta:** Valeria salta del mostrador (un arco en 0,8 s) y bailan frente a frente, con los rebotes en contrafase y ojos de corazón cada cuatro tiempos; corazones de píxeles suben entre los dos (`pxHeart`). En la fiesta de la calle, uno al lado del otro.
  - **Nadie atraviesa los muebles:** Doña Paz cruzaba el mostrador en línea recta. Ahora baja de su escalón, va hasta el extremo, sale por delante y llega al abrazo (`route` con cinco puntos), en un plano abierto que se ve entero.
  - **Un vestíbulo con vida** son objetos con historia: la foto de Paz de niña con su radio, un bordado con su frase («Aquí nadie se queda en la calle»), la cesta de lana con las agujas, un gato que respira y mueve la cola cada siete segundos, el libro de huéspedes, reloj, alfombra, estantería y perchero.
  - **Una capa cara y quieta se guarda:** la ciudad del tejado costaba 50–110 ms sin GPU. Si la cámara no se mueve (casi todos esos planos), se reutiliza la imagen del cuadro anterior y también su brillo en `LGF` (`roofCityLayer`). Los planos fijos bajan a ~3 ms.

## Un alcalde de copa (comedia en Almagre, 6:32) y las zonas compartidas
- **Zonas pensadas para durar:** la plaza, la playa y la reserva no son decorados de una película, sino mapas con su planta escrita en la cabecera y opciones de estado. Así una misma zona sirve para «antes», «durante las obras», «después», la fiesta y la noche:
  - `ren` mezcla dos versiones pintadas en la carga (abandonada y renovada) y decide lo vivo: agua de la fuente, sombrillas, hierbajos, vidrios rotos;
  - un banco propio (`mapas/build.py`) las muestra sin película.
- **Una familia entera con un solo generador:** los Copete son cítricos (`citrusFrame`): radio, color, punta o rabito, sombrero de copa a medida, bigote, perlas, pecas y gorra. Añadir un pariente son cuatro líneas.
- **Un sombrero de 36 píxeles necesita su propio dibujo:** para que pueda volar, chocar y doblarse, el sombrero existe también suelto (`hatPx`/`hatAt`), con el mismo tamaño de celda que el personaje (`pxCell`) y una escala extra para los planos lejanos. El personaje lleva `noHat` para cuando lo pierde.
- **La utilería se mide con el personaje:**
  - Próspero mide 65 cm sin sombrero, así que la barandilla del balcón (70 cm) lo tapaba entero; ahora mide 45 cm;
  - la barrera de SALIDA tiene que apuntar hacia el coche para que la punta dé en la copa.
- **La gente no puede estar dentro de la fuente:** el pueblo de la fiesta estaba colocado dentro del pilón y Próspero lo atravesaba al bajar del balcón. Las rutas rodean la fuente (escalinata, lado, frente) y la multitud se pone delante del anillo de losas.
- **`(x / 50 | 0) % 2` con x negativo da −1:** una pierna «levantada −1» se salía de la cuadrícula y rompía el cuadro. Para fases alternas: `((a % 2) + 2) % 2`.
- **Calle cortada por obras:** para un plano sin tráfico se vacían las listas de coches de `LANES` antes de `drawCalle` y se devuelven después. El bache se coloca entre dos parquímetros y lejos de los postes del primer plano.
- **Personajes en el decorado de un mapa ajeno:** el parque infantil se mete con `put` antes de `drawParque` (su `flush` aún no ha pasado), así se ordena en profundidad con el parque.
- **La pantalla de píxeles no tiene comillas «»:** salían como «?». En los diálogos van sin comillas.

## Solo se nada dos veces (espías en Almagre, 6:06)
- **Una secuela crece con lo que ya existe:** el cuartel, la utilería, los títulos y la partitura de *Licencia para graznar*, la utilería de *Un alcalde de copa* y la plaza y la playa compartidas entran tal cual en `build.py`. Lo nuevo son cinco cosas: el Barón Secamanos, el Monte Toalla (fuera, el borde del cráter y la cueva), el carrito de helados, el patín-pato y la marea de la playa.
- **Busca los nombres antes de declararlos, también los cortos:** `ellP` (de `00_wc`) y `TT` (el reloj del reproductor) ya existían, y `node --check` los cazó. El buscador de duplicados ahora entiende `let a = 0, b = 1` en una línea.
- **Pantallas de otra película sin copiarla:** `cuScreen` acepta una función `(g, w, h, t)` en lugar del nombre de un modo. El cuartel de *Graznar* enseña los niveles de agua, la ficha del Barón y una cámara de la playa sin tocar su escena.
- **Una opción nueva en una zona compartida:** la playa tiene `o.tide` (0…1): la orilla, la arena mojada, el mar y las crestas se desplazan juntas hasta 36 m, y el fondo al aire se llena de charcas, estrellas y peces que saltan. No cambia nada si no se usa.
- **La barandilla del paseo corta a los personajes de la arena:** con la cámara en z 0, la barandilla (z 410) cruza el cuadro justo a la altura del carrito. En la arena se encuadra con la cámara adelantada pasado el paseo (`frz(…, cz = 440)`).
- **Mirar dentro de un cráter con una cámara que no se inclina:** desde el borde, la repisa tapa el lago (la línea de visión al agua pasa por debajo del canto). Hay que subir la cámara: si el lago está a una profundidad D, a una distancia dz_L, y el canto a dz_E, la altura h sobre la repisa tiene que cumplir h > D · dz_E / (dz_L − dz_E). Con h = 6 m, zoom 0,7 y `ty` −590 se ven la repisa, los personajes y el lago a la vez.
- **El zoom depende de la profundidad:** en la cueva (z 1300–2600) los zooms que valían para un cuarto (z 700) dejaban a los becarios del tamaño de una miga. Regla rápida para un plano medio de un personaje de 65 cm: zoom ≈ z / 250.
- **Un personaje girado 90° cambia de altura de boca:** el Barón apunta con la boquilla girándose sobre el centro del sprite (pivote a 0,45 de su alto), así que para «ponerse delante de la boquilla» tiene que bajar casi al suelo y el pato acercarse a menos de un metro.
- **Los picos de varios cientos de ms en Chromium sin pantalla no siempre son tuyos:** el render por software vuelca el lienzo cada pocos cuadros. Se mide el coste real forzando el volcado en cada cuadro (`ctx.getImageData(0, 0, 1, 1)`) y se compara con la película anterior antes de tocar el motor: aquí salió entre 3 y 39 ms de media, como *Un alcalde de copa*.
- **Un rótulo de hora y un diálogo arriba se pisan:** si el personaje que habla está en la mitad baja, su caja sube al mismo sitio que el rótulo. Se acorta el rótulo o se retrasa la primera frase de la escena.

## ¡Tic, tac, talento! (gala en el Teatro Principal, 6:52)
- **Un sitio para muchos números:** la gala necesitaba un escenario que cambiara ocho veces sin pintar ocho decorados. El Teatro Principal es una zona compartida (`mapas/src/40_teatro.js`) con tres vistas, la sala (`drawTeatro`), la platea vista desde el escenario (`drawPlatea`) y las bambalinas (`drawBastidores`), y una caja de efectos (cañón de seguimiento, cabezas móviles, láseres, bola de espejos, confeti, chispas frías, llamaradas, humo, serpentinas). Cada número es una combinación de opciones, más su pantalla LED (`teScreen`: logo, llamas, corazón, luna, dojo, disco, jardín, ecualizador, reloj o una función).
- **La oscuridad de la sala es un velo con agujeros:** se dibuja todo con luz y al final se oscurece con un velo a media resolución que tiene agujeros donde hay luz (`teHole`, `teHoleRect`): el escenario, los charcos de los focos, las candilejas, las lamparitas del foso. Así un mismo decorado sirve para «luces de sala», «apagón» y «solo el cañón».
- **La capa de luz va antes que el velo:** `lightsComp(0)` se compone en «screen» sobre todo el cuadro, butacas incluidas. Detrás del velo dejaba un resplandor lechoso sobre el público. Puesta antes, la oscuridad también apaga el resplandor y solo queda luz donde hay agujeros.
- **El humo va en la cola por profundidad:** pintado después de `flush()`, el humo del escenario quedaba encima de las cabezas de la primera fila. Con `put(z, …)` se mezcla con los personajes del escenario y queda detrás del público.
- **Un foco detrás de la cámara blanquea la pantalla:** el cañón de seguimiento sale de la cabina, detrás del público. Recortado a 40 u de la cámara, su boca tenía el ancho de toda la pantalla y el brillo máximo. Ahora el haz empieza 300 u delante de la cámara, con el ancho y el brillo que tiene en ese punto, y sin el destello de la lente.
- **Para ver el número, la cámara se sienta en el pasillo:** desde la fila 0, al acercar el zoom, las cabezas del patio tapaban medio escenario. Los planos de escenario usan `frc`, que es `frz` con la cámara en z 1000 y el zoom compensado (`zoom · (z − cz) / z`) para que el artista mida lo mismo. Los planos generales siguen detrás del público, porque las siluetas son parte del ambiente.
- **Busca cuando algo «se ve raro», no ajustes a ciegas:** para la niebla lechosa se anuló una función cada vez (`window[n] = () => {}`) y se compararon las capturas. En dos pasadas salió el culpable (`lightsComp`, luego `bill` del humo). Lo mismo sirve para el rendimiento: quitando funciones se vio que el humo costaba unos 25 ms en los planos cerrados (16 sprites gigantes, ahora 10).
- **Si el presentador está en el plano, tiene que estar en el decorado:** el plano de Severino («Haga lo que mejor sabe hacer») apuntaba a su atril, pero la escena de Fermín no lo dibujaba (`noHost`). `hostAt` lo deja en el atril hasta esa frase.
- **El jurado detrás de su mesa:** a 66 cm del suelo solo asomaban los ojos por encima del tablero; a 92 cm se ven las caras y las paletas.
- **Un comentario de línea en medio de una línea larga se come el resto:** al añadir `// …` al final de una sentencia que seguía en la misma línea (`… ; if (u1 >= 1) return null; …}`), el resto quedó comentado y el build falló con «Unexpected end of input». En este código de líneas largas, los comentarios van en su propia línea.
- **Con muchos préstamos, algo choca:** `45_reparto` de *¡Tiembla, Fermín!* chocaba con las utilidades de *Graznar*, así que no se tomó y `trem` se redefinió aquí. La canción de Lola se copió como `songL` porque la partitura de *Medialuna* chocaba con la de *Graznar*. Con muchos préstamos, el buscador de duplicados se pasa sobre el conjunto real de módulos antes de construir.
- **Los huecos de una zona prestada se limpian cada cuadro:** `ghostGlow`, `candleFlame` y `drawPiano` abren agujeros en `NOX`, el velo de *¡Tiembla, Fermín!*. En el teatro nadie los gastaba y la lista crecía sin fin. `noxBegin()` al empezar cada cuadro la vacía.

## Algo que traer (trama y subtrama en Almagre, 7:18)
- **Una trama principal y una subtrama que se cruzan una sola vez:**
  - la semana de Tito es la línea larga; el Expediente A.G.U.A. es un microcapítulo con cortinilla propia de entrada y de salida («Mientras tanto…», «Mientras tanto, en la Ribera…»), música propia (el tema de Ramiro) y su propio clímax;
  - el cruce visible es un chiste: la persecución pasa justo por detrás de Tito y él no se entera;
  - el cruce que importa es un objeto: el tarro que Tito suelta al saltar del porche baja por el río y Ramiro lo encuentra a la mañana siguiente. En la feria se lo devuelve. Sin ese tarro, las dos tramas solo comparten pueblo.
- **La pérdida no tiene culpable:** la tormenta es solo una tormenta. Ramiro no la provoca. Si el héroe de la subtrama causara la desgracia, el final feliz quedaría amargo.
- **Un personaje-recipiente cuenta la historia:** Tito es una cesta, así que «llegar con las manos vacías» se ve. La opción `fill` (ciruelas, pan, lana, tarro, todo) cambia lo que asoma por la boca, y en la feria la cesta se llena un regalo detrás de otro. La boca vacía tiene que verse oscura por dentro o parece una cesta cerrada.
- **El trenzado se come la cara:** en un sprite con textura fuerte (mimbre), los ojos de 2×3 se pierden. Se pinta una placa lisa debajo de la cara antes de los ojos.
- **Una zona compartida con estados:** La Ribera (`mapas/src/50_ribera.js`) sirve para el amanecer con niebla, el mediodía, el atardecer de los farolillos, la tormenta con crecida, la mañana gris con barro, la obra y la noche final. Sus opciones son `hour`, `storm`, `flood`, `house` y `build`. La casita está hecha de geometría viva (pilotes, tarima, paredes, hastial, tejado, porche, escalera), así que se puede arrastrar río abajo, romper y volver a levantar por fases.
- **Lo que brilla va después de la noche:** con un tinte de noche multiplicado, los farolillos y las ventanas encendidas se apagan con todo lo demás. Se guardan en una lista (`ORX.emit`) y se vuelven a pintar después del tinte. Si algo se dibuja girado (la casa a la deriva), su luz se pinta en el momento, porque la lista no conoce el giro.
- **Un farolillo encendido sigue siendo de su color:** si el cuerpo se aclara hacia blanco, todos parecen bombillas iguales. El brillo es un degradado del propio color y el halo de luz lleva ese color.
- **Las contraventanas cerradas tapan la luz:** la luz de la ventana se pinta después del tinte, encima de las contraventanas. Hay que bajarla con `shut`.
- **El orden en la lista para quien está encima de algo:** la cama se pone en la lista por su fondo (`z1`) para que Tito, tumbado encima, se dibuje después. Quien está subido a una escalera se ordena con otra z (`actor(…, { zs })`), porque los peldaños tienen el frente delante.
- **Un comentario de línea al final de una línea larga se come el resto, otra vez:** el comentario se puso detrás de `put(…, () => { const B = CSI.BED;` y comentó la cama entera. El build no falla, porque la función sigue cerrando en otra línea. Lo cazó la captura: la cama no estaba. Los comentarios van en su propia línea.
- **Las barandillas, a la altura del personaje:** con Tito de 75 cm, una barandilla de 80 cm le cruza la cara en todos los planos del porche; a 45 cm se le ve. La escala de la utilería es la del elenco, no la de una casa real.
- **El primer plano tiene que caber por debajo de la caja de diálogo:** con dos personajes muy cerca, la caja de arriba tapa al más alto. Para dos personajes de alturas distintas, zoom más bajo y el punto de mira más abajo (`sy` alto).
- **Una cámara alta no se mete en la copa:** `frh` (la cámara a 2,6–5,6 m) es para los planos generales de la Ribera; para un personaje bajo un árbol, la cámara va a la altura de siempre y más lejos, o la copa llena el cuadro.
- **Los bancos de la plaza tapan los puestos:** el patio de la plaza tiene bancos en z 760 y 1300. Los puestos van entre ellos o la cámara se adelanta pasado el banco (`frc` con `cz` 900).
- **Un cambio pequeño en un mapa prestado, sin romper nada:** Molienda tiene ahora `o.noGrinder` (el molinillo robado). Por defecto todo sigue igual en *¿Para llevar?*.
- **El texto de pantalla usa la fuente pixel:** el «…» y las notas musicales no existen en ella (salen como «?»). Se escriben tres puntos y las notas se dibujan a mano.


## El Juramento Roto en Almagre (trilogía en el Cine de Almagre: 6:34, 5:44 y 5:50)
- **Rehacer sin copiar: se queda la forma, cambia la identidad.** De la serie antigua solo quedan la forma de la historia (un juramento de niños, una traición, una deuda, un perdón) y sus motivos (el hilo rojo, el farol del porche, la carta medio quemada). Personajes, casas, escuela, hechizos y nombres son nuevos. Los magos son velas y su magia es su llama: el color de la llama dice la casa y se lee al instante en pixel. Las cuatro casas y la cuarta voz (Ofelia, la que no juró) salen de esa misma regla.
- **Una película dentro de otra:**
  - cada episodio es una función del Cine de Almagre en el Teatro Principal;
  - lo de dentro lleva bandas negras, parpadeo de proyector y rótulos propios (`cineBandas`, `rotuloPeli`);
  - el público corta la película en los momentos fuertes (Tito suelta las palomitas, Fermín se tapa los ojos);
  - cada función abre con un chiste que sigue la historia: Tito se ata un hilo de lana en la segunda y trae cinta verde en la tercera;
  - el final del tercero es una ovación de pie (`cinePlatea` con `cheer` creciente) y el alcalde cierra el ciclo que abrió cortando la cinta.
- **Una trilogía comparte todo menos sus escenas:**
  - `comun/` tiene los decorados, la magia, los insertos, el cine y la música;
  - cada `epN/` tiene solo sus escenas, su partitura y su guion de diálogos;
  - lo que un episodio toma de otro se muda a `comun` (`cartaMundo`, `cinePlatea`, `drawSeq`, `powerDownJ`). El build no avisa de una función que falta: aparece en el barrido como «X is not defined». **Después de mudar algo, se repite el barrido de los tres episodios.**
- **`destination-out` hereda el `fillStyle`:** los arcos del claustro no se recortaban porque el relleno era un degradado que acababa transparente. Antes de recortar: `g.fillStyle = '#000'`.
- **`evenodd` con polígonos que se solapan invierte el recorte:** las ventanas del pueblo se veían a través de la casa. Ahora cada punto de luz se comprueba con `isPointInPath` contra cada polígono que tapa.
- **Lo que queda detrás de la cámara se vuelve gigante:** `PS(z)` limita la distancia a 6 cm, así que una farola detrás de la cámara salía como un rectángulo que llenaba la pantalla. `putz` (el `put` de todos los decorados de Cirial) descarta lo que está a menos de 12 cm, y lo que se dibuja directamente lleva su propia guarda. Ojo: `putz` también descarta las claves simbólicas (`put(1, …)` para «dibujar primero»); esas piezas se dibujan directamente.
- **Lo que brilla después del tinte no sabe de profundidad:** las ventanas y llamas que se repintan después de la noche (`EMIT`) se veían a través de los muros. Cada caso se arregla aparte: una prueba contra el polígono que tapa (las torres detrás de la azotea), un recorte por encima del alero (la Torre Mayor) o dibujar lo lejano antes que lo cercano.
- **Encuadrar por escala de pantalla, no por zoom:**
  - las velas miden unos 90 cm y en los primeros montajes eran puntitos;
  - `fcm(x, z, ps, yc, sy, dx, cz)` fija cuántas unidades de pantalla mide un centímetro a la profundidad del sujeto: 1,2–1,7 para un general, 2,6 para un plano medio, 3,4–4,5 para un primer plano;
  - la cámara queda en `cz`, así que se puede acercar sin que nada de delante tape;
  - antes de un plano a tres, se suma lo que ocupan de punta a punta y se divide el ancho de pantalla entre eso: si sale menos de 1,5, se acercan los personajes o se parte en planos.
- **Un tríptico necesita desplazar cada cámara:** con tres franjas recortadas, la cámara centra al sujeto en el centro de la pantalla entera, así que las franjas de los lados salían vacías. Cada franja lleva `tx = ±W / U / 3`.
- **La luna se desplaza con el `ty` de la cámara como todo lo demás:** en un contrapicado (`ty` grande) la luna a 40 000 cm baja tanto como la casa y queda detrás del tejado. Para verla encima del tejado hay que subirla mucho (y −17 500), y no se ve en los planos normales.
- **En una sala pequeña, las luces se suman en niebla:** la sala Verdín (tres faroles, dos ojos de buey, el fuego y diez ondas del agua) salía lavada de verde. En un interior pequeño se bajan a la mitad el radio y el alfa de cada `LGT`, y se aclara el velo para que los personajes se vean sin tanta luz.
- **La utilería, a la escala del elenco, otra vez:** el pupitre de la biblioteca mide 82 cm y Candela 90, así que el tablero le tapaba la cara. Ahora lee sentada en el suelo, con el libro abierto delante. En un escalón, la huella del escalón tapa a quien se sienta: se dibuja después con `zs` por debajo del frente del escalón.
- **La documentación de un mapa también tiene errores:** el porche decía «escalón y 18 en z 1230» y era z 1150. Si un personaje «se hunde» en un escalón, antes de tocar la cámara hay que mirar la geometría (`box3` de los escalones).
- **Drama para niños sin violencia:** la maldición no apaga a nadie; le quita la magia a quien la atrae. La cerilla de la primavera le devuelve una llama pequeña, sin magia pero suya. El daño se ve como humo, una llama negra y motas de oro, nunca como herida.
- **Verificado:**
  - los tres episodios, sin errores en el barrido cada medio segundo y sin diálogos solapados;
  - audio: 1559, 1337 y 1442 eventos, todos sin fallos;
  - 30–65 ms por cuadro en el render por software;
  - volumen integrado: −15,7 LUFS (I), −16,3 LUFS (II) y −16,1 LUFS (III), con picos por debajo de 0,95.

## ¡Corten! (una película dentro de otra, en el Cine de Almagre, 7:24)
- **Una toma, dos cámaras:**
  - cada toma es una función de su tiempo de acción (`toma1(t, tl, v, o)`) que devuelve `items`, `fx` y la cámara del personaje (`film`);
  - el rodaje la llama con el equipo alrededor, y la película muda del festival la llama con `o.film`, sin equipo, a saltos (`mudoT`) y a otra velocidad (`tl = tl0 + (t − t0) · v`);
  - los gags que solo existen dentro de la película (el calcetín que se mete en el plano, las gotas en la lente) dependen de `o.film`;
  - así la película de Pipa son de verdad las tomas que vimos rodar.
- **Cine mudo sin `ctx.filter`:**
  - `saturation` con gris quita el color;
  - un `multiply` crema da la sepia;
  - el grano es un patrón de ruido pintado una vez y desplazado cada cuadro (`overlay`);
  - encima van rayas, polvo, parpadeo y la viñeta;
  - el iris es un rectángulo con un círculo en `evenodd`;
  - el 4:3 se hace con dos bandas negras.
  - Cuesta casi nada: lo caro sigue siendo el decorado.
- **El cuadro congelado:** se dibuja la escena con el tiempo parado (`tf = min(t, FREEZE)`), el blanco y negro entra poco a poco y el iris se cierra sobre el personaje. Su posición en pantalla se apunta dentro de la propia función de dibujo (`rp = toPx(PJ(...))`), que la lista ejecuta antes de que la escena termine.
- **Una constante en un módulo posterior deja la película colgada en «Preparando…»:** `SPY_R` se definía en `54_tomas.js` y `52_casting.js` la usaba al cargar. El error («Cannot access before initialization») no rompe el build, solo la carga. Las constantes que se usan fuera de una función van en el primer módulo, el de la utilería.
- **`CA` otra vez:** el nombre de la calle de *Vapor y Bit* volvió a chocar. El buscador de duplicados se pasa sobre el conjunto real de módulos antes de la primera captura, y las constantes de escena llevan nombres de dos o tres letras propios de la película (`CAS`, `T1`…`T5`, `FS`, `OV`, `FT`).
- **El equipo de rodaje no puede tapar la acción:** en el plano general del rodaje, la caja de Tito tapaba a Valeria y Teo. El equipo va a los lados y la línea de la cámara a la acción queda libre. En los planos cortos no se dibuja la pértiga, porque cerca de la cámara se convierte en una diagonal enorme.
- **La cámara no puede quedar detrás de un decorado:** para mirar el balcón «desde más cerca» se adelantó la cámara pasada la fuente, y la fuente quedó detrás de ella y salió como manchas gigantes. En la plaza, la cámara se queda delante del pilón (z < 770) y se acerca con la escala (`ps`), no avanzando.
- **Rótulo de día y diálogo a la vez se pisan:** el rótulo de arriba a la izquierda tapaba la caja de diálogo. Cuando una escena empieza hablando, no lleva rótulo, y la información la da la utilería (la claqueta con la escena escrita).
- **Escala del elenco, una vez más:** la mesa del casting mide 30 cm, porque Pipa mide 64.
- **Verificado:**
  - 0 errores en el barrido cada medio segundo;
  - 2123 eventos de audio, todos sin fallos;
  - ningún diálogo solapado;
  - 22–63 ms por cuadro en el render por software (picos de 92 en la tormenta de la película muda).
  - volumen integrado: −14,5 LUFS, con picos por debajo de 0,95. La tormenta y la crisis bajo la lluvia daban −10: la cama de lluvia (.06), el viento (.06) y el soplo de la ráfaga se bajaron a la mitad o menos, y ese tramo quedó en −13/−14. **Una cama de lluvia nunca pasa de .025.**

## Fermín, sin sustos (Almagre y Ciudad Rejilla, 7:50)
- **Un motivo que se cuenta con utilería:**
  - cada susto del prólogo se congela con un sello rojo, «SUSTO Nº 1…4»;
  - en Rejilla, el contador baja a «SUSTOS ESTA SEMANA: 0»;
  - al final vuelve: «SUSTO Nº 5 · Y CONTANDO».
  
  El público entiende el arco sin una palabra. Lo mismo pasa con el temblor (`trem(t, k)`): `k` baja día a día en la rutina, vuelve con el apagón y al final tiembla de risa.
- **El flashback enseña lo que el prólogo cortó:** cada susto se congela en el grito, y en el clímax se ve lo que pasaba justo después (la naranja que le devuelven, la manta, el helado, la risa compartida). Los planos son las mismas escenas con otra `t`, pasados por un `multiply` cálido y una viñeta ovalada (`recuerdoFx`), sin filtros por cuadro.
- **La cámara a 1,5 m no sirve en una oficina de flanes:**
  - `frz`/`ctEnc` fijan la cámara en `y` −150. Con personajes de 55–65 cm y mesas de 56, las mesas tapaban a todos (el becario solo asomaba una raya marrón);
  - `cEnc(x, z, ps, yc, sy, cz, cy)` encuadra igual con la cámara a la altura del elenco (`cy` ≈ −85).
  - El alto real de un sprite son sus filas × `cell` (un becario mide unos 55 cm, aunque `ALTO` diga 90). Para que se vean, se sientan en taburetes.
- **Lo que hay detrás del personaje va a la lista con su `z` del fondo:** el sofá (y la cama de la cápsula) se metían con su `z` delantera, se dibujaban después de Fermín y lo tapaban. Mueble en el que se sienta alguien: `put(zFondo)`.
- **Paredes laterales que empiezan detrás de la cámara dejan triángulos negros:** `vplane` con un extremo detrás del plano cercano se rompe. La pared empieza en `max(Z0, CAM.z + 20)`, con la `u` recortada en proporción.
- **Esconder a alguien no es hundirlo en el suelo:** con `y` negativa, los escondidos detrás de la mesa asomaban los pies por debajo del mantel. Se dejan de dibujar y salen de golpe con un saltito (`hop`). Además, la fuente (50 cm, con chorros) tapaba demasiado; la mesa larga con mantel de 36 cm se lee mucho mejor.
- **En un viaje en pantalla, el autobús mira hacia donde NO corre la carretera:** `carretera()` desplaza las rayas hacia la izquierda, así que el autobús debe mirar a la derecha o parece que va marcha atrás. La barrera de entrada se coloca con la integral del tiempo de carretera (`viajeT`): el autobús frena, se para y arranca sin saltos.
- **Un sprite dibujado después de un fondo «a pantalla completa» siempre queda delante:** las torres sobre las colinas de `carretera()` parecían postes flotando. O se pinta dentro del fondo, o no se pinta. Se quitaron.
- **Apagón en cadena:** `facadeDraw` por edificio con `litP · (1 − off(i))` apaga las ventanas de una en una (cada ventana compara su hash con `litP`). Las torres lejanas cambian a su versión pintada sin luces. Para la luz que vuelve se hace lo mismo al revés, con luz cálida.
- **`CU` ya existía** (`graznar/src/20_cuartel.js`): el buscador de duplicados lo encontró antes del primer build. Quedó en `CM`.
- **En los planos cortos de grupo, el que está cerca de la cámara sale gigante:** Severino, a 1,6 m de la cámara, ocupaba medio cuadro. Los que no hablan se quedan atrás o a los lados.
- **Una película íntima suena baja si no se compensa:**
  - la primera mezcla dio −19,4 LUFS, con la soledad y la fiesta vacía a −27;
  - se subieron la ganancia general (`AU.vol` 4,2) y la música de los tramos tranquilos, y se bajó la de los tramos que ya llegaban al limitador (reencuentro, fiesta, créditos);
  - integrado final: −16,5 LUFS, con picos de 0,95. Los silencios buscados (el chiste con el grillo, la cápsula a oscuras) se quedan en −22/−24.
- **Verificado:**
  - 0 errores en el barrido segundo a segundo;
  - 1492 eventos de audio, todos sin fallos;
  - ningún diálogo solapado;
  - 19–49 ms por cuadro de mediana en el render por software (picos de 76).

## Desde Rejilla con amor (Ramiro Lagos en la Torre Sinergia, 7:32; 8:12 con el duelo)
- **Una regla de mundo que se ve con un solo aparato:** la copiadora con espejo copia a quien escanea; las copias salen grises y, si se mojan o se atascan, se quedan en blanco. Se enseña tres veces antes del clímax (el título con su «(copia)», la copiadora de juguete del cuartel, la copia que sale por la ranura del vestíbulo), y el clímax solo la invierte: el haz rebota en el espejo y la máquina se copia a sí misma hasta atascarse.
- **Copias de un personaje sin dibujarlo dos veces:**
  - `copiaCanvas` pasa el sprite a gris con rayas de tóner, una vez, y se cachea por clave;
  - para los diálogos, `ELENCO.copia` es el mismo personaje con la paleta cambiada a grises. La cara del bocadillo dice quién habla sin texto extra.
- **El alto real manda, otra vez:** Ramiro mide unos 46–50 cm de sprite y Madame Dúplex 96. En la junta y en el tejado se encuadra con `cEnc` a la altura del elenco y se mide cada sprite (filas × `cell`) antes de colocar mesas y consolas.
- **Dos piezas de un mismo mueble, dos `z`:** la máquina de la ranura y el arco del escáner iban en un solo `put` y la máquina tapaba a la copia que salía por la ranura. Se separaron (`maquinaRanura` a `VE.SLOT.z + 50`): cada cosa que algo debe atravesar o rodear tiene su propia `z`.
- **La luz de un aparato lava los primeros planos:** con Ramiro colgado del espejo, el `LGT` del gran escáner, el haz completo y el brillo del espejo lo dejaban blanco. En el primer plano se apaga lo que no cuenta (escáner `dim`, haz reducido a una línea fina hasta el espejo, brillo 0) y se usa un encuadre propio (`hangC`) durante el primer segundo y medio.
- **El que está cerca de la cámara sale gigante (segunda vez):** Lina, junto a la cámara en los planos de Madame Dúplex, ocupaba medio cuadro. En los planos de un personaje, el resto se aparta al lado contrario o se queda atrás.
- **Ventana de autobús de noche:** el brillo del faro hecho con un rectángulo semitransparente se veía como un cristal gris. Un cono con degradado lineal funciona. La cabeza del pasajero se recorta del sprite (filas 0–12) con `cell` más pequeño y se apoya en una tira de caja, en vez de dibujarlo entero y taparlo.
- **El fondo que va «detrás de todo» se pinta antes que todo:** en el tejado, las colinas y la llanura se pintaban después de las torres y las cortaban con una banda verde; y el suelo empezaba demasiado cerca, así que las torres asomaban por debajo. El suelo arranca en `z` −800 y el paisaje se pinta antes de las torres.
- **Choques de nombres encontrados antes de compilar:** `TT` ya existía en el reproductor de Escenarios (quedó `TIT_D`) y `LINA_T` estaba dos veces (quedó `LINA_TJ`). Con 54 módulos concatenados, el buscador de duplicados se pasa antes de cada build.
- **`drawCuartel` espera funciones:** `o.screen` es una función que devuelve `'logo'` o un pintor `(g, w, h)`; pasarle la cadena rompe el plano.
- **Sprites que se leen mal en pequeño:** las pestañas sobre los ojos felices de Madame Dúplex parecían X y su cuerpo, una tostadora. Se rehicieron los ojos (párpado grueso y una sola pestaña) y se le puso una bandeja de papel arriba para que se lea como copiadora. La corbata rosa de Lina parecía una lengua; ahora es pajarita.
- **Medir en dos mitades:** el render de audio de 452 s de un tirón cerró el navegador de prueba a medio camino. En dos tramos de 226 s funciona y da lo mismo: −16,1 y −16,5 LUFS (unos −16,3 en conjunto), picos de 0,949. La parada bajo la lluvia queda en −12 por la lluvia y el tráfico, sin tocar el limitador.
- **Verificado:**
  - 0 errores en el barrido segundo a segundo;
  - 2215 eventos de audio, todos sin fallos;
  - ningún diálogo solapado;
  - hojas de contacto de cada escena revisadas, con los arreglos de arriba comprobados plano a plano.

## Al servicio secreto del estanque (Ramiro Lagos en el Pico Nevado, 10:20)
- **La más larga se planifica en bloques que se verifican por separado:** trece escenas en siete archivos (inicio, subida, huida, fiesta) y cuatro de decorados. Cada bloque se construyó, se fotografió en hoja de contactos y se corrigió antes de pasar al siguiente. Así los errores de un decorado no se descubren al final.
- **Una regla de mundo cotidiana sostiene una película larga:** «un congelador con la puerta abierta no enfría». Se enseña tres veces (la nevera de la Tetera, la cámara frigorífica, la puerta del Profesor), siempre con el mismo objeto (el paraguas de Lina) y con el mismo pitido. El público la reconoce antes que Ramiro.
- **Hielo recortado a una elipse:** el estanque es la nieve en `hplane` y, encima, el hielo con su propia textura dentro de `clip3(anillo)`. El borde blanco es el mismo anillo con `stroke`. Los reflejos de las farolas van dentro del recorte, como manchas alargadas.
- **Lo que queda entre la cámara y la acción la tapa:** bancos, papeleras, arbustos y juncos de la orilla de acá taparon a los personajes en los planos cortos sobre el hielo. Para los planos cortos, la cámara se pone delante del atrezo (`cz` mayor que su `z`), o el atrezo se aparta de las zonas de acción.
- **Plano sin cámara 3D para una ladera:** la persecución se dibuja en coordenadas de pantalla con la pendiente como función (`ladY(X)`), sprites girados con el ángulo (`ladAng`) y capas con paralaje. La primera escala (0,62 unidades/cm) dejaba a Ramiro en el 3 % del alto y los pinos de delante lo tapaban todo; con 1,5, un pino de cada cuatro delante y los perseguidores a menos de 800 cm, la persecución se lee.
- **Un alud no puede ganar a la cámara:** la primera versión crecía con `(t − t0)^1,6` y a los pocos segundos dejaba la pantalla en blanco. Ahora se acerca con una curva acotada (`X − 2000 + u^0,6 · 1600`) y se detiene en la cornisa.
- **Los dibujos «del mundo» dentro de una transformación de pantalla:** `motoNieve` y `munecoNieve` usan `PJ`, así que con una cámara falsa (`camPantalla`: `PS = 1` en `z = FOC`) sirven en planos 2D. Pero `pxDraw` y `pxBlit` dibujan en píxeles absolutos e ignoran la transformación: los jinetes se dibujan aparte, con su posición girada a mano.
- **Personajes helados sin estado:** `heladoCanvas` recolorea el sprite una vez (azul hielo con destellos) y `congelaDraw` funde del normal al helado con `u`. La ola de escarcha es una función de `t` y de `x`, y se deshiela en orden inverso.
- **Nombres que ya existían:** `filmEventsSS`, `placeSS`, `filmBedsSS` y `filmAudioInitSS` eran de *Fermín, sin sustos* (el buscador de duplicados lo vio antes del primer barrido). Quedaron con sufijo `SE`. `drSides` era de un módulo no prestado; en lugar de copiarlo con el mismo nombre se llama `ladosSala`.
- **Bocadillos y rótulos se pisan arriba:** el rótulo de hora va siempre arriba a la izquierda, y la caja de diálogo sube cuando el que habla está abajo. Si coinciden, se tapan. El primer diálogo de una escena con rótulo va después de que el rótulo se vaya, o el rótulo se acorta.
- **Voz lenta para el villano, con cuidado:** el ánimo `lento` (14 letras/s) le da peso al Profesor, pero sus frases largas se pisaban con la siguiente. Las frases largas van en ánimo normal o se acortan.
- **Verificado:**
  - 0 errores en el barrido segundo a segundo de los 620 s;
  - 3333 eventos de audio, todos sin fallos;
  - ningún diálogo solapado;
  - de 2 a 52 ms por cuadro de mediana en el render por software;
  - volumen medido en dos mitades: −16,8 y −15,2 LUFS (unos −16 en conjunto), con picos de 0,949;
  - hojas de contacto de todas las escenas revisadas, con los arreglos de arriba comprobados plano a plano.
- **Las voces no se programan solas (las tres últimas salieron mudas):** `dlgPrep(DLG)` prepara los bleeps en `FILM.bleeps`, pero el reproductor no los toca: la lista de eventos de la película tiene que añadirlos (`for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)])`). *Fermín, sin sustos*, *Desde Rejilla con amor* y esta lo habían perdido al copiar la partitura de una película que no hablaba en el bucle de eventos. `__audioTest` no lo detecta (prueba lo que hay, no lo que falta): compara `FILM.bleeps.length` con lo que entra en `FILM.events()`.
- **Los títulos de la serie tienen una forma reconocible:** cuatro fondos de color planos, siluetas en pose, formas del tema que caen y «ALMAGRE STUDIOS PRESENTA» → «RAMIRO LAGOS» → «EN» → el título, sobre el tema de surf con batería y acordes. Las intros de *Desde Rejilla* y de esta se rehicieron así, con la misma duración, para no mover nada detrás. Las siluetas a `H/42` por píxel; a `H/30` tapaban el texto.

## Revisión de calidad de las dos últimas de Ramiro (fase 1)
- **Nada flota: todo nace del suelo.** En el teleférico, los pinos se colocaban a alturas fijas de pantalla y, al subir la cabina, se veían colgados del aire. Ahora cada pino se planta en una ladera, con `gy(x)` como función de la pendiente, y la ladera se dibuja antes que él. Con las cordilleras de fondo pasa lo mismo: tienen que arrancar del horizonte del valle (`H·0,68`), no de una línea suelta.
- **Una sala nueva necesita una idea propia.** Repetir la recepción con otro rótulo no basta: el público lo ve. El salón del Profesor tiene un ventanal en arco que mete luz en el suelo y haces de aire con polvo, columnas que se reflejan en el hielo pulido (`pxReflect`) y estandartes que ondean con `t`.
- **La velocidad se ve en lo que pasa por delante.** Si la cámara sigue a los personajes, la bajada parece lenta aunque vayan deprisa. Se nota la velocidad con:
  - una capa delante con paralaje mayor que 1 (pinos desenfocados una sola vez con `sprBlur`);
  - líneas de velocidad;
  - perseguidores más pegados.
- **El protagonista habla.** Las últimas películas dejaban a Ramiro en «Cuac» y él perdía carácter. Una o dos frases secas por escena, con el pico moviéndose (`hablaPico` lee el tiempo y la duración de cada línea del diálogo), lo devuelven al tono de *Licencia para graznar*.
- **La acción que promete la intro tiene que estar en la película.** La intro de *Desde Rejilla* enseñaba a Ramiro contra su copia, pero no había duelo. Se añadieron 40 s de duelo en el tejado y se desplazó todo lo de detrás:
  - el desplazamiento se hizo con un guion sobre los números decimales `≥ 350` de los cuatro archivos afectados;
  - los enteros sueltos (`win(t, 357, 361)`, `seg(t, 398 + …)`) se escaparon y hubo que buscarlos aparte;
  - las ventanas que cruzaban el punto de corte (`win(t, 349, 357)` → `349–397`) se estiraron y hubo que partirlas a mano.

  Escribe los tiempos como constantes de la escena (`DUE.HITS`, `TS.SHOTS`) y no como números sueltos: así se mueven solos.
- **Un duelo en espejo se escribe una vez.** La copia es la misma coreografía reflejada en un centro: `xCopia = 2·centro − xRamiro`. Los golpes se definen como una lista de instantes, y en cada uno ambos se acercan, chocan y rebotan. El chiste final sale de la regla ya enseñada en la película («una copia no se moja»): si lo imita todo, también salta al charco.
- **Charcos con reflejo, dentro de su forma:**
  1. Se dibuja una elipse irregular con `poly3`.
  2. Se rellena con el degradado del cielo.
  3. Se recorta (`clip`) y se dibujan las filas invertidas del sprite de quien esté cerca, en su propia `z`. El reflejo de un espejo plano está en el mismo sitio, con la altura cambiada de signo.
  4. Se añaden un brillo, el borde mojado y ondas que se abren desde un instante.

  Los personajes van después y tapan su propio reflejo. `reflejoPx` hace lo mismo que `pxReflect`, pero con un lienzo ya hecho (así sirve para la copia gris).
- **La consola tapaba el duelo.** El primer encuadre ponía el duelo detrás de la consola y de Lina, y con escala 2,7 los patos medían 40 px. El duelo se movió a la zona libre del tejado, a escala 5 y con la cámara a 300–450 cm. Así el atrezo queda fuera del cuadro.
- **Los rótulos de golpe no van donde salta el personaje:** un ¡ZAS! a media altura tapaba el salto. Los golpes llevan el rótulo abajo, en el suelo vacío.
- **Verificado:** en *Desde Rejilla* (8:12):
  - 0 errores en el barrido;
  - 3434 eventos de audio, 964 de ellos bleeps;
  - sin solapes;
  - volumen: −15,5 y −16,0 LUFS por mitades.

  En *Al servicio secreto*:
  - 0 errores;
  - 4894 eventos de audio;
  - sin solapes.

## La cima, rehecha de verdad (fase 1, segunda vuelta)
- **Las montañas no son triángulos.** Los dientes de sierra con un casquete blanco se leen como decorado de cartón. Probé a pintar la silueta y el relieve con ruido sobre una imagen plana, pero seguía pareciendo cartón: picos de aguja y todo del mismo tono. Lo que funcionó fue un terreno alpino de verdad:
  1. Un mapa de alturas con ruido «ridged» multifractal y el dominio deformado, más una envolvente grande para que haya macizos.
  2. Cada celda recibe color según:
     - la luz del sol, en tres bandas suaves para que siga pareciendo ilustración;
     - la pendiente: en invierno la nieve cubre lo suave a cualquier altura y la roca asoma solo en las paredes;
     - la altura: bosque abajo;
     - la concavidad: las canaladas, más oscuras.
  3. Se dibuja columna a columna, de delante hacia atrás, con un búfer de altura (como los simuladores de vuelo antiguos) y bruma según la distancia.

  Es `paintCordilleraVox` (en `servicio-secreto/src/21_cumbres.js`), una vez en la carga y unos 300 ms por cordillera.
- **Tres trampas del dibujo por columnas:**
  - La pendiente para la luz y la nieve no puede medirse con la altura ya escalada a la pantalla, o todo sale vertical y no cuaja la nieve. Usa un factor de relieve propio (`relief`).
  - Si se suaviza el borde de cada tramo (alfa parcial), salen curvas de nivel claras por toda la ladera. Solo se suaviza el borde final de la columna.
  - Lo que queda delante del primer tramo debe quedarse transparente, y el decorado lo tapa con su propio suelo. Guarda la línea de base (`c.bot`) para plantar ahí el bosque.
- **El cable de un teleférico es una recta del mundo en la dirección del viaje.** Si la cámara viaja con la cabina, todo el mundo se desplaza en esa dirección y el cable se queda quieto en pantalla. Las torres se plantan con la base en la ladera y la cabeza en el cable. El cable se comba entre torre y torre, y la cabina sube y baja al pasar. El carro (dos ruedas encima del cable, inclinadas con él) es lo que hace creíble que cuelga.
- **Un pino flota si detrás de él no hay suelo.** En la ladera de lado, los pinos «de detrás» estaban sobre el cielo. Se añadió la franja de la montaña que sigue subiendo detrás de la pista, con su cresta, y cada pino se planta dentro de ella con su sombra azul.
- **Las paredes laterales en perspectiva salen con dientes con `vplane`:** cada tira es un rectángulo y el borde de abajo hace escalones. `vplaneC` (de la mansión) mapea cada tira con dos triángulos exactos y no deja dientes. Ahora lo usan todas las salas de la cima.
- **El hielo pulido refleja la sala entera:** `mirrorScene(0, …)` vuelve a dibujar la arquitectura reflejada y el suelo se pinta encima con alfa 0,75. Para los personajes, un envoltorio de `actor` deja su reflejo debajo mientras `SUELO_ESPEJO.on` está encendido. Hay que encenderlo **antes** de llamar a `o.items`, que es cuando se encolan los personajes, no antes de `flush`. Una lista fija de reflejos deja el reflejo donde estaba el personaje cuando este se mueve.
- **Lavado no es lo mismo que luz.** Las salas de hielo salían blanquecinas por tres causas:
  - luces `LGT` enormes de la lámpara y del ventanal, que con `screen` aclaran todo;
  - niebla en óvalos grandes que se suman;
  - texturas demasiado claras.

  El hotel de hielo pide un ambiente azul oscuro (tinte `multiply` de 0,4), bloques con luz dentro que no toca los bordes, velas cálidas pequeñas y la luz del atardecer solo en el suelo.
- **Interiores a la altura de la mansión:**
  - **salón de hielo:** bloques translúcidos con juntas de nieve, zócalo y friso tallado, pilastras con apliques de vela, vigas en la bóveda, ventanal con jamba, estandartes, alfombras de piel, mesitas con cócteles y el tablero de llaves colgado en la pared (antes flotaba);
  - **cámara frigorífica:** paneles aislantes con escarcha que crece hacia abajo, chapa estriada, estanterías de rejilla con patas en el suelo, evaporador con dos ventiladores, luces enjauladas con su cono, cortina de tiras que se aparta al abrir, termómetro de la puerta y niebla a ras de suelo;
  - **exterior:** un palacio de hielo con torres, almenas, arco de dovelas, banderas al viento, antorchas de llama fría y la estación del teleférico con ventanas y nieve en el tejado.
- **Verificado:**
  - 0 errores en el barrido segundo a segundo;
  - 4894 eventos de audio, sin solapes;
  - unos 25 ms de mediana por cuadro en las salas con espejo, con render por software;
  - hojas de antes y después de toda la cima en `capturas/cima/`.

## Motor vivo y zonas compartidas (fase 2)
- **Lo bueno de una película pasa al motor.** Las paredes sin dientes y el espejo de suelo de la mansión vivían en `tiembla-fermin/src/12_salas.js`. Los charcos con reflejo vivían en el duelo de *Desde Rejilla*. Así, las demás películas no los tenían, o los copiaban con otro nombre. Ahora están en `escenarios/src/24_vida.js`, con el viento, la luz por ventanas, la sombra de una retícula y el cielo vivo.

  Al subirlas hay que **quitarlas del archivo de origen** (o se declaran dos veces) y reconstruir todas las películas que usan el motor. La comprobación de duplicados se hace sobre el HTML final de cada película (`dupsHtml.py`), no módulo a módulo.
- **El viento como función de `t`, no como estado:** `vientoAt(t, x)` suma una base, ráfagas lentas que viajan por el escenario (la fase depende de `x`) y ruido. Todo lo que se mueve lo lee:
  - los árboles se dibujan en tiras horizontales y cada tira se desplaza más cuanto más alta (cuadrático, con el tronco rígido);
  - la bandera se estira más con más viento;
  - el farolillo se inclina.

  Como todos leen la misma función, una ráfaga cruza la plaza de un lado a otro.
- **Un charco necesita reflejar algo con forma.** Un degradado de cielo dentro de una elipse se lee como una mancha de agua. Lo que lo convierte en charco es reflejar algo reconocible, recortado a su forma:
  - el Ayuntamiento (`billMirror` dentro del recorte);
  - las farolas de noche;
  - los personajes que pasan.

  También ayuda que el adoquín se oscurezca un poco cuando está mojado. Los charcos tienen que ser grandes (3 m o más en una plaza vista de lejos) o desaparecen en el plano general.
- **El invernadero del alcalde frente al de la pelea:** la diferencia no estaba en las plantas, sino en el hierro y la luz. Ahora tiene:
  - vidrieras con montantes, travesaños, una banda de arquillos y círculos, zócalo de ladrillo, vidrio con brillos y condensación (y versión abandonada con mugre y huecos);
  - costillas gruesas y costillas intermedias;
  - ménsulas caladas donde el muro se junta con la bóveda;
  - un testero con abanico de radios y rosetón.

  En el suelo, el sol dibuja la retícula de hierro (`sombraReja`: luz por vidrio y sombra por barra). Las palmeras se mecen, hay mesas de trasplante junto a los muros y charcos del riego en la pasarela.
- **Un degradado que termina en un color opaco deja un borde.** La bruma baja de la Reserva acababa en un rectángulo con el último color, y se veía una línea horizontal a media pantalla. Los degradados de bruma deben volver a 0 por los dos lados.
- **Verificado:**
  - las 16 películas que usan el motor, reconstruidas y barridas cada 2 s de principio a fin, sin errores;
  - sin nombres duplicados en ninguna.

## Las películas con el motor vivo (fase 4)
- **Un efecto del motor entra en una película por sus parámetros, no copiándolo.** Las calles con lluvia ya tenían su propio bucle de charcos (Medialuna) o no tenían ninguno (las paradas de Rejilla, la plaza de *¡Corten!*). Ahora todas llaman a `charcoPx` con lo que refleja cada sitio:
  - en Medialuna, las torres, el neón rosa y las farolas;
  - en Rejilla (`drawRJ` con `o.wet`), los edificios del medio, las farolas y quien espera;
  - en la plaza (`o.wet`, `o.rain`), el Ayuntamiento.

  El reflejo de cada personaje se pasa con `reflDe(id, f, x, y, z, flip)`, con la misma cara y el mismo giro que el `actor`, o el reflejo parpadea a destiempo.
- **Un charco grande se prueba en el plano más cercano, no en el general.** En la parada de *Desde Rejilla* los charcos funcionaban en el plano general. En el plano medio de Lina (escala 5), en cambio, uno de 4 m ocupaba media pantalla y el reflejo de las torres se veía como una cuadrícula dura de píxeles. Se arregló así:
  - el espejo de fondo, a alfa 0,12;
  - los charcos del primer término, más pequeños.

  Lo que se reconoce en un charco cercano es el personaje, no el fondo.
- **Luz de ventana también de día:** la oficina de Sinergia lleva `luzVentana` después del `flush()`, con la mancha en el suelo y el polvo. Se apaga con `o.night`, para que no haya sol en las escenas de noche.
- **Verificado:**
  - todas las películas del motor reconstruidas, copiadas a `peliculas/` y barridas de principio a fin, sin errores;
  - hoja de antes y después en `capturas/zonas/peliculas-antes-despues.png`.

## La luz de ventana con polvo, en más interiores
- **La luz de ventana se adapta a cada sitio con su color y su hora, no con un valor fijo.** Ahora `luzVentana` entra en:
  - el piso de Fermín: la luna;
  - la cápsula: el gris de la mañana, y la luna en el apagón (de noche, con el panel del techo, nada);
  - la sala de la Junta: la noche fría de la ciudad;
  - el café Molienda (*Vapor* y *¿Para llevar?*): el sol del ventanal lateral;
  - la guarida del Doctor: el atardecer del mar;
  - la cabina de Medialuna: la ciudad de noche, y el día plano en el epílogo gris;
  - la celda del *Juramento*: solo el polvo, porque el haz y los barrotes ya estaban.

  En *¿Para llevar?* el color y la fuerza salen del tinte de la calle de cada día (`viewTint`). La luminosidad decide cuánta luz entra y la lluvia la apaga, así que el lunes temprano no hay sol y el jueves entra dorado.
- **La luz va después del `flush()` y, si hay velo de noche, después del velo.** Debajo del velo, el haz de luna desaparece.
- **Una ventana en una pared lateral también vale.** Las cuatro esquinas se dan en la pared x = cte y la dirección apunta hacia dentro (`[1, .6, .2]`).
- **Las motas solo se ven si el haz entra en el plano.** En los planos cercanos del mostrador del café no salen. Se comprueba con el plano general.
- **No se repite lo que ya existe.** La mansión de *Tiembla, Fermín* ya tenía su luna por paneles con polvo, y las salas de hielo del Pico Nevado, sus haces con escarcha. A esas no se les añadió nada.
- **Un nombre del motor puede chocar con una película que no se reconstruyó.** `farolillo` (fase 2) pisaba al farolillo del escalón del *Juramento* ep. III. No se notó porque ese episodio no se había vuelto a construir. Se renombró a `farolilloEscalon`.

  Regla: al añadir un nombre al motor, se reconstruyen **todas** las películas que lo usan, con todos sus episodios (`build.py 2`, `build.py 3`), y se pasa `dupsHtml.py` a cada HTML.
- **Verificado:**
  - las 17 películas del motor, barridas de principio a fin sin errores ni nombres duplicados;
  - hoja de antes y después en `capturas/zonas/luz-ventana-antes-despues.png`.

## Vertical para móvil y clips (Reels, Shorts, TikTok)
- **Una película del motor ya es vertical si el lienzo lo es.** Las unidades se miden por la altura (alto = 1000), así que en 9:16 los personajes tienen el mismo tamaño y solo se estrecha el ancho. Los planos de un personaje salen bien sin tocar nada; los de dos personajes los dejan en los bordes.
- **Reencuadrar, no recortar:** la ventana vertical se desliza dentro del encuadre 16:9 original (`CAM.tx`) y nunca sale de él, así no aparece decorado sin construir. Se dibuja a resolución completa: no es un recorte reescalado.
- **A quién se sigue:**
  - al grupo más grande que quepa en la ventana, con ventaja para quien habla (la lista de diálogos ya lo sabe, `d.who`) y para la ventana de antes, así no salta;
  - si nadie cabe con nadie, corta de uno a otro, como plano y contraplano.
- **En una pelea, seguir a quien habla no basta.** En el duelo de Ramiro la frase «Dos patos. Un tejado.» seguía en pantalla durante el primer golpe y la cámara se quedaba con él: la copia, que es la mitad de la acción, no salía. Ahora, antes de elegir ventana, la cámara se aleja lo justo para que quepan todos:
  - el límite lo pone el tamaño de los sprites (que no bajen de 90 unidades de alto) y nunca pasa de 0,35;
  - en un plano general los sprites ya son pequeños, así que no se aleja;
  - al alejarse, el grupo se queda a la misma altura que en el plano original (`CAM.ty`), o quedan arriba con medio cuadro de suelo debajo;
  - si aun así no caben, se elige ventana con la ventana ya ensanchada: centrar el punto medio de dos que no caben deja el cuadro vacío.
- **Una cámara que decide en cada fotograma tiembla y marea.** El encuadre se recalculaba de cero 30 veces por segundo y cualquier paso, saltito o cambio de quién habla lo movía. Medido a 30 fps en «Sin sustos»: 4207 fotogramas con tirones y 374 saltos. Con lo de abajo quedan 130 y 57, y casi todos esos saltos son cortes de la propia película:
  - **zona muerta:** el encuadre elegido solo cambia si se mueve más de 40 unidades (o un 8 % de alejamiento);
  - **tiempo mínimo:** como mucho un cambio cada 0,4 s, y 1,2 s si es para irse a otro grupo;
  - **apego:** quedarse con el grupo de antes suma 0,9, así que para cambiar hace falta un personaje más o que hable otro;
  - **dos suavizados encadenados** (0,28 s cada uno): arranca y frena suave; se calcula con el tiempo transcurrido, no con los fotogramas;
  - **corte mejor que barrido:** si el grupo nuevo queda lejos, la cámara corta en vez de cruzar el cuadro a toda velocidad;
  - **solo un cambio de cámara es un corte.** Que aparezca o se vaya un personaje (una copia impresa, una que se derrite) obliga a redibujar con las posiciones nuevas, pero no a recolocar de golpe; antes cada copia que nacía hacía saltar el plano.
- **Se anotan los sprites, no los nombres:** `pxBlit` guarda dónde y a qué alto se dibuja cada sprite (también la copia, que no pasa por `pxDraw`); `pxDraw` solo dice quién es quién para encontrar a quien habla.
- **Las posiciones salen del fotograma anterior**. En un corte de plano no sirven, porque son de la escena de antes. Si cambian la cámara o los personajes, el fotograma se dibuja dos veces; solo ocurre en los cortes.
- **Lo que se dibuja en pantalla y no en el mundo no se reencuadra solo:**
  - los títulos se encajan en 16:9 sobre su propia imagen difuminada (reducir y ampliar; nada de `ctx.filter`);
  - la bajada en trineo pasa su foco a `laderaDraw`.
- **La letra se mide por el ancho en vertical:** con la medida por la altura cabían 10 letras por línea en el diálogo y el rótulo de hora se salía de la pantalla. La caja va arriba, lejos de los botones y del texto que las apps ponen abajo y a la derecha.
- **Clips que se entienden solos:**
  - de 25 a 60 s;
  - un rótulo de gancho los primeros 3 s, todas sus líneas en grande;
  - la tarjeta «episodio completo» al final;
  - el sonido entra y sale suave.
- **El rótulo del clip se parte también en la línea pequeña:** «Al servicio secreto del estanque» no cabía en una línea a lo ancho del móvil y la caja se salía por los dos lados. El nombre de la película se parte como el título (`dlgWrap`).
- **Renderizar no gasta tokens,** pero los MP4 pesan (unos 20 MB por clip de 40 s) y no van al repositorio (`*.mp4` en `.gitignore`). El modo vertical y los clips se comprueban con capturas aquí, y las películas completas se renderizan en el equipo del usuario.

## Planta 99 (Ramiro Lagos en la Torre Vértigo, la primera hecha en vertical, 4:10 en cuatro capítulos)
- **Pensada en vertical, no reencuadrada.** `FILM.vertical = true` apaga el reencuadre automático (`vertOn()`); diálogos, rótulos y clips siguen midiéndose por el ancho (`portrait()`). La página es 9:16 (`<meta name="formato" content="9:16">`), en un monitor sale como una columna centrada y `video.py` la saca siempre a 1080×1920, sin `--vertical`.
- **Una historia vertical:** la subida por el hueco del ascensor. La pantalla alta enseña lo que en 16:9 no cabe: la cabina que cae desde arriba, el contrapeso que sube a la vez, el agua que sube por el hueco, tres cabinas que se cruzan. La cámara se mueve de arriba abajo (`CAM.y`), sin girar.
- **El decorado se dibuja por plantas:** el hueco son 99 tramos iguales de 350 cm y solo se pintan los que se ven (`huecoRange()` con la altura de la pantalla en la pared del fondo y en la boca). La subida rápida de la 0 a la 99 en dos segundos y medio cuesta lo mismo que un plano quieto.
- **El corte de la torre como casa de muñecas:** a los lados del hueco, el corte del muro y del forjado y los pasillos del hotel de cada planta (con su número). En los planos generales es lo que dice «estás dentro de un edificio de 99 plantas».
- **Cuatro capítulos que funcionan solos:**
  - la etiqueta «PLANTA 99 · n/4» los primeros 3 s, arriba del todo, para que no tape a nadie ni choque con la caja de diálogo;
  - una frase que dice qué pasa;
  - una trampa con su solución;
  - el final congelado (destello, desaturado) con «CONTINUARÁ · n+1/4».
  Seguidos, son el episodio entero. Los cuatro están en `clips.json` sin título, porque ya traen su rótulo.
- **El congelado se hace con el tiempo:** a partir del instante de congelar, la escena se dibuja con `t = FREEZE`. Si `FREEZE` es anterior a `CONT`, la acción sigue entre los dos y luego salta hacia atrás: tienen que coincidir (o casi).
- **Cámara lenta sin trucos:** la cabina que cae va más despacio entre el final del capítulo 1 y el salto del 2 (su planta es una función del tiempo con un tramo lento) y se oscurecen los bordes (`slowVig`). El contrapeso va atado por el cable: planta de la cabina + planta del contrapeso = 33, así se cruzan justo donde está Ramiro.
- **Mirar desde abajo para que algo «caiga encima»:** a la altura de Ramiro, el fondo de la cabina era una franja de dos píxeles. Con la cámara 110 cm por debajo de él, se ve el fondo entero acercándose.
- **El agua se ve sola en la oscuridad:** con el hueco a oscuras, el agua azul no se distinguía del hormigón. Ahora brilla (luces de piscina en la capa de luz, encima del velo oscuro) y lleva ondas de luz que bajan. Bajo el agua: `screen` turquesa y rayos que entran desde arriba.
- **La superficie del agua va en tiras por profundidad:** quien flota tiene que quedar medio dentro. Una sola capa delante lo tapa entero y una detrás no lo moja: la superficie se pone en la lista en ocho tiras, cada una a su `z`.
- **Lo que tapa a un personaje es lo que va después en la lista:** el motor de la polea (una caja en z 700) tapaba a Ramiro, que caminaba en z 703 por detrás de su borde. Y en las cabinas exprés, el travesaño del techo se lo comía: se le pone en el techo, a un lado.
- **Un pato no tiene brazos.** El ala levantada para trepar era una columna de dos píxeles y se leía como un brazo. Ahora es un abanico ancho con las puntas de las plumas sueltas, por detrás de la cabeza y del sombrero (solo ocupa huecos vacíos del cuadro): se lee como un ala que se agarra.
- **Las onomatopeyas se miden por el ancho** (`bigW`): «¡TA-TA-TA-TA!» medido por el alto ocupaba 936 px en una pantalla de 540.
- **La trampa que ayuda al héroe, tres veces, y la cuarta la elige él:** la cabina trae el contrapeso, el agua hace de ascensor para un pato y la cabina que frena en seco lo lanza a la siguiente. Al final no hay trampa: Ramiro usa lo que se enseñó en el vestíbulo (pulsar todos los botones le hace cosquillas a una botonera).
- **El tema del villano es hilo musical de ascensor:** una bossa con vibráfono (`bossaP9`), en mayor cuando hace de amable y en menor cuando amenaza. El mismo hilo musical, amable, cierra la película en la cabina.
- **La primera vez que se dibuja un plano cuesta mucho más** (78 ms frente a 5): se construyen los sprites de cada cara y gesto. Para medir el coste de un plano, mide después de calentarlo.
- **Para móvil, algo más de volumen:** −15 a −16 LUFS integrados, con los tramos bajo el agua a −19/−20 a propósito.

## Almagre Studios (presentación del canal, 1:20)
- **Un vídeo de canal se hace con el reparto, no con el estudio.** Los personajes presentan los géneros (espías, sustos, amor, cine, villanos) haciendo cada uno su número en 3–5 s. La llamada a suscribirse es un chiste del propio mundo: el botón es Monsieur Botones y Ramiro pulsa solo uno.
- **Un decorado compartido y la utilería de otra película bastan.** El vídeo reutiliza el Teatro Principal (`mapas/`) y los módulos de *¡Tic, tac, talento!* sin su montaje (`build.py` salta `60_pelicula.js`), y le pasa a `galaShot` el reloj, el aplausómetro y el presentador explícitos (`clock: null`, `noHost`), porque los automáticos dependen del horario de la gala.
- **Tomar un archivo de otra película trae sus supuestos.** La utilería de *¡Corten!* espera una tabla `ALTO` que allí declara su reparto. Aquí se declara vacía en `00_previo.js`, que se carga justo antes.
- **La utilería en la mano va a la altura del escenario.** El megáfono de *¡Corten!* se dibujó en `y 64`, la altura de la mano en la plaza. En el teatro el suelo está a `STG` (110 cm), así que quedaba debajo de las tablas. En el teatro, todo va a `STG + …`.
- **En el teatro, el plano que parece cercano es lejano.** `CAMG.stage(…, 2.6)` deja a Severino en una quinta parte del alto. Para un plano medio de un personaje pequeño hace falta zoom 5–6. Con 4,5–5 caben dos personajes.
- **La fila de delante tapa a la de detrás.** Con la cámara en el pasillo, los villanos en la fila del fondo quedaban detrás de los héroes. La solución es de puesta en escena: cuando salen los villanos, los héroes retroceden asustados 4,8 m (`asAtras`) y los villanos ocupan la primera fila.
- **Verificado:**
  - barrido cada 0,25 s sin errores;
  - 659 eventos de audio;
  - diálogos sin solapes;
  - −15,0 LUFS integrados, pico 0,95.

## Solo las puntas (especial de Ramiro Lagos fuera de canon, 6:34)
- **Un especial fuera de canon deja su reparto fuera del catálogo.** Don Nack y los Rulos se declaran en el propio especial (`solo-las-puntas/src/05_nack.js`, `ELENCO.nack` y `ELENCO.rulo`), no en `personajes/src/elenco.js`. Así no aparecen en otras películas ni en el catálogo.
- **Un objeto-personaje se diseña desde su forma de trabajar.** Las tijeras están de pie sobre las hojas:
  - las hojas son las piernas, y abrirlas sirve para andar (`step`) y para cortar (`open`);
  - los aros son las gafas, con los ojos dentro;
  - el peinado es su punto débil: el tupé tiene tres estados (`frizz` 0, 1 y 2).
- **La regla del mundo, local y visible:** la neblina encrespa el tupé.
  - Se enseña en el prólogo, cuando un Rulo abre la ventana.
  - En el clímax es la misma ventana, y Ramiro es de A.G.U.A.
- **Un mapa de broma necesita costa de verdad.** La cinta de Chile recorre una lista de puntos de la costa del Pacífico (lon, lat) medida por longitud de arco. El avance `prog` corta la cinta en cualquier punto y el ancho se saca de la normal hacia el interior. Al encogerse, un muelle amortiguado la deja pasar un poco de largo antes de volver (`progAt`).
- **Cambiar de ciudad es cambiar la regla y el decorado, no solo el rótulo.** El especial pasó de Valparaíso a Santiago (Cerro Navia):
  - la camanchaca es niebla de la costa, así que en Santiago pasó a ser la neblina de invierno;
  - el ascensor del cerro no tiene sentido en una comuna llana, así que se cambió por la micro y el paradero;
  - la bahía del ventanal pasó a ser la ciudad baja con la cordillera, que al atardecer se pone rosa.

  La dirección vive en un solo sitio (`00_direccion.js`) y de ahí la toman la puerta, el letrero de la esquina, la ficha del cuartel, el rótulo y el diálogo.
- **Lo que está entre la cámara y la acera tapa a quien baja.** La micro se para entre la cámara y la vereda, así que Ramiro no se ve bajar: aparece en la vereda cuando la micro se va, y al final «se lo lleva» igual. Con la cámara en la calzada, una puerta en la cara visible de la micro no tenía sentido.
- **Alargar una película ya montada con insertos, sin retocar cien tiempos.** La versión larga pasó de 4:30 a 6:34 con siete escenas nuevas en medio, y ninguna escena vieja cambió sus tiempos. Todo sale de una tabla (`58_insertos.js`):

  ```js
  const NK_INSERTS = [{ A: 56.4, base: 0, D: NKNT.END, scene: sceneNoticias, events: evNoticias, dlg: DLG_NOTICIAS, bed: 56.3 }, ...];
  const realOf = o => o + NK_INSERTS.reduce((a, I) => a + (I.A <= o ? I.D : 0), 0);   // tiempo viejo → real
  function nkWhere(t) { /* → { old } o { ins, local } */ }
  const insToReal = (I, td) => td - I.base + I.start;                                 // tiempo del inserto → real
  ```

  - Cada inserto entra en un tiempo viejo `A` y dura `D`. Dos insertos con la misma `A` van uno detrás de otro.
  - Las escenas nuevas se escriben en tiempo local desde 0, con sus diálogos y eventos; `base` sirve para un inserto que sigue un reloj de diseño propio (la tortuga empieza en 95,6).
  - Diálogos, rótulos, capítulos y eventos viejos pasan por `realOf`; los del inserto, por `insToReal`; los bleeps se generan al final, ya en tiempo real.
  - La cama de sonido de un inserto dice qué tiempo viejo imitar (`bed`).
  - Lo que mira el reloj de verdad, como las bocas que hablan, usa el tiempo real (`NK_TNOW`).

  El primer intento era un solo desplazamiento (`NK_INS`). La tabla es lo mismo generalizado; empieza por ella.
- **Separa el reloj de la animación del estado de la historia.** La tortuga y los perros dormidos salen en cinco escenas. `tortugaYPerros(put, t, clock)` recibe dos tiempos: `t` anima los ronquidos y las colas, y `clock` dice dónde está la tortuga y quién duerme. Antes del inserto, `clock = t`; después, `NKX.END` fijo, y la escena sigue viva sin que nada se mueva de sitio.
- **Un personaje nuevo que cambia el final necesita sembrarse.** Cachupín sale de la pila de perros dormidos, sigue a Ramiro, recibe nombre, se esconde detrás del lavacabezas durante el duelo y es quien roba la tarjeta. Sin las tres primeras apariciones, el robo sería un truco; con ellas, es el pago.
- **Un obstáculo nuevo en el clímax vuelve a usar lo que ya existe.** La cerradura de tarjeta es la acreditación de Sinergia que Don Nack lleva colgada desde el primer plano (`badge`). La cuenta atrás (ALASKA EN 0:15) sale en el mismo mapa de la pantalla (`cuenta`).
- **En un interior, la z crece hacia la pared del fondo.** «Junto al ventanal» es z alta, así que queda detrás de todo lo que está más cerca de la cámara. Ramiro, en `NK_WIN = [-430, 930]`, quedaba detrás del lavacabezas (z 880) también en la versión ya entregada. En la calle pasa lo mismo: para que un personaje quede delante de los perros dormidos, se le baja la z. Comprueba el orden en la hoja de contacto, no en el número.
- **Una condición repetida deja una rama muerta sin dar error.** Dos `else if (t < NKX.WALK2[0])` seguidos: el segundo, donde Ramiro le dice «...No» a Cachupín y se da la vuelta, no se ejecutaba nunca. Solo lo delató la hoja de contacto.
- **Un instrumento prestado de otra película no viene con el build.** `jingleEvents` y `shimmer` existen en otras películas pero no en los módulos de este especial. El barrido de imagen no falla, porque los eventos solo se crean al iniciar el audio: lo detecta `__audioTest()`. Pasa la prueba de audio cada vez que añadas una función de eventos, o escribe el instrumento en local (`noticiasJingleN`, `brilloN`).
- **Al caer, que caiga hacia el lado libre.** Don Nack resbalaba y caía hacia Ramiro, con las hojas tapándolo. Se cambia el signo del giro y se coloca un poco a la derecha, y al levantarse acaba donde lo deja la escena vieja (−230). Así el corte de vuelta no salta.
- **Una persecución en círculo se lee en una elipse alrededor de algo grande.** Los diez perros siguen el ángulo de Ramiro con retraso, frenan con una deceleración integrada (sin estado), se marean y caen donde paran. Las mismas posiciones de reposo sirven para dejarlos dormidos en los planos de después.
- **Un bucle que recoloca la x debe comprobar de qué lado está.** Al acortar la casa que chocaba con la peluquería, las casas de después tenían anchos negativos y el bucle no terminaba. La condición correcta es `x < tienda.x0 && x + w > tienda.x0`.
- **Una ladera llena de casas se hace por gradas.** Para cada x, las casas se apilan desde el suelo de la ladera hasta la calle; las de más abajo van un poco más cerca y todas quedan detrás de la vía del ascensor. Con una sola fila de casas, la ladera era un triángulo marrón vacío.
- **Lo que está delante tapa la acción:**
  - las casas en primer plano tapaban la estación del ascensor;
  - las escaleras de colores seguían el mismo trazado que la vía y la tapaban;
  - la baranda del mirador quedaba por delante de quien estaba en la puerta;
  - la silla de barbero tapaba el ventanal donde acaba el duelo.

  Se arregla recolocando, no con la cámara: hay que mirar qué hay entre la cámara y el personaje en cada plano.
- **Un nombre de otra película entra con los préstamos.** `drawSeq` ya existía en un módulo prestado; el del especial se llama `drawSeqN`. Igual que `ROSA` y `TET`, que viven en el montaje de *Licencia para graznar* y no en sus decorados.
- **Un recorrido con `.entries()` desestructura el índice:** `for (const [i, dx] of [[0, -1], [1, 1]].entries())` da a `dx` el par entero y los Rulos de los títulos desaparecían. Lo correcto es `[-1, 1].entries()`.
- **Verificado (versión larga, 6:34):**
  - barrido cada 0,5 s sin errores;
  - 3510 eventos de audio sin errores;
  - diálogos sin solapes;
  - hojas de contacto de cada inserto y de la película entera;
  - −16 LUFS integrados, pico 0,95.

  El cuartel, que solo tenía voces, quedaba en −21; se le puso debajo el tema de espías sin melodía.

## El Pato de Oro (sexta de Ramiro Lagos, película de atracos al revés, 10:12)
- **Un género nuevo pide sus convenciones, no una película concreta.** Del género de atracos salen el equipo presentado con tarjetas («LA AGENTE», «EL ARCHIVO», «LAS MANOS»), el plan sobre una maqueta de tazas y azucarillos, el camión blindado, los láseres y la cuenta atrás. El giro («hay que robar lo que ya robaron» y «dejarse robar») es lo que lo hace de la serie.
- **Tres reglas, tres siembras.**
  - El oro no flota: se enseña con la moneda de chocolate de Pipa.
  - Fermín abre cerraduras temblando: se enseña con la hucha.
  - La pintura de la Tetera se quita con agua.

  Las tres se pagan en el mismo minuto del clímax. La mosca que se posa en el pico durante el cebo es la cuarta: se paga con el ¡ACHÍS!
- **Antes de declarar, compara los nombres con todo lo prestado.** La película toma prestados 20 módulos. `TIT`, `SPY` y `moneda` ya existían, y el build se paró uno a uno. Un script de veinte líneas saca los nombres de nivel superior de `src/` y los busca en los prestados; hay que pasarlo antes del primer build.
- **Una variable local puede tapar una función.** La cámara del plano de la hucha se llamaba `hucha` y pisaba la función `hucha()` solo dentro de esa escena. El barrido lo dio como «hucha is not a function» entre 57 y 124 s.
- **En la partitura, todo sonido va dentro de `at(t, a => …)`.** Una llamada directa a `rollE(t, …)` en `filmEvents` se ejecuta al crear la lista, sin contexto de audio. Falla `__audioTest` («Overload resolution failed»), no el barrido de imagen.
- **`fill()` y `fadeTo()` llaman a `T0()`, que devuelve la transformación del mundo.** Dentro de un inserto que ya hizo `translate`/`rotate`, el periódico salía en una esquina. En un inserto, primero `fill()` y después la transformación.
- **Un foso visto con la cámara baja no enseña el agua.** El borde del suelo de este lado proyecta casi a la misma altura que el pie del muro del otro lado. Con el agua a 70 cm bajo el suelo y la cámara a 1,8 m, el agua desaparecía. Sube el agua hasta casi el borde (18 cm) o sube la cámara. Compruébalo con una captura, no con la planta.
- **Lo que está encima de un puente se ordena con el puente.** El tablero de la Reserva va a la lista con `z0 − 1`. Un personaje de pie sobre él en z 1660 se dibujaba antes y el tablero lo tapaba. El personaje lleva `zs` menor que el del tablero.
- **Mira la planta de la zona compartida antes de poner utilería.** El pedestal, en (520, 840), quedaba detrás del banco de la plaza (560, 760) en todos los planos. Se movió a (320, 780), entre la fuente y el banco. Lo mismo con los mástiles y las farolas del paseo de la playa.
- **El tamaño de un personaje nuevo se decide junto al reparto.** Don Caudal a `cell` 2,8 medía 1,18 m y tapaba la mesa de la Junta y los pedestales. A 2,0 (84 cm) queda a la altura de Beige, que también es un mueble de oficina.
- **Las siluetas de los títulos se escalan por personaje.** `cell = H / 42` está pensado para Ramiro (13 filas). Lina, Beige y Fermín tienen el doble de filas y salían como manchas que llenaban la pantalla. Usa `cell × 0,3–0,42` para ellos.
- **La fuente pixel no tiene «−» (el signo menos).** «PLANTA −3» salía como «PLANTA ?3». Escribe «SÓTANO 3» o usa el guion normal.
- **Dorar un personaje es cambiar la paleta, no redibujarlo.** `goldPal(pal, wash)` lleva cada color a una rampa de oro según su luz; negros (gafas, cinturón) a oro muy oscuro. Para que la pintura «se vaya con el agua», se dibuja el Ramiro normal y encima el dorado con alfa `1 − wash`, en el mismo sitio y con la misma pose.
- **Bajo el agua, a pantalla.** El hundimiento, la nube de pintura, la estatua que cae al fondo y Caudal que la abraza se dibujan en coordenadas de pantalla, con haces, burbujas, piedras y paredes de foso, como la ladera de la cuarta película. Es más claro que un corte del foso en 3D y cuesta menos.
- **Verificado:**
  - barrido cada segundo sin errores;
  - 4730 eventos de audio sin errores;
  - diálogos sin solapes;
  - hojas de contacto de toda la película (una captura cada 3 s);
  - −16,5 LUFS integrados, pico 0,95 (medido en dos mitades: la película entera de una vez pasa del límite de tiempo de la medición).

## ¡A la playa! (episodio de playa de Almagre, sin espías, 7:00)
- **Un episodio de playa vive de sus gags clásicos, pero necesita una regla y un protagonista.** La regla («la marea sube a las seis en punto») se enseña dos veces, con Severino y su tabla y con la marea baja de mediodía, antes de usarla. El protagonista es el Doctor Beige, que no sabe tener vacaciones. Lo que lo hacía villano, el orden, es lo que salva la playa: cadena de cubos por orden alfabético y dique con la arena de sus cajones. Los cajones se siembran dos veces (la ficha del prólogo y la concha «por si acaso») antes de pagarse.
- **Lo que queda detrás de la cámara no siempre se descarta solo.** `pxDraw`, `bill` y `pxShadow` lo comprueban, pero las líneas a mano no. La barandilla del paseo (z 412) quedaba detrás de una cámara en z 440 y `PS` la proyectaba con la distancia mínima (6): sus postes eran trazos enormes de color crema que tapaban medio cuadro.
  - Se arregló en la zona compartida: la barandilla solo se dibuja si `CAM.z < PY.ZB1 − 20`.
  - En la utilería propia, cualquier función que dibuje con `PJ` y `PS` sin pasar por `poly3` necesita la misma guarda.
- **Para encontrar quién pinta un cuadro roto, apaga funciones en la página.** Las funciones de nivel superior son propiedades de `window`: se sustituyen por `() => {}`, se vuelve a dibujar con `__seek(t, 0)` y se lee un píxel. Apagar `flush` (la lista de profundidad) dijo en un paso que el culpable era un objeto ordenado por `z`. El barrido no lo veía porque no había ningún error.
- **Las cámaras no se llaman como funciones (otra vez).** La cámara del plano general se llamaba `isla` y tapaba la función `isla()` en dos escenas. Desde ahora, las cámaras terminan en `C` (`islaC`).
- **La comprobación de nombres solo mira el primer nombre de cada declaración.** `node --check` detecta los `const` repetidos (`CAST` ya estaba en «¡Corten!», `TIT` en «Licencia para graznar»). Una `function` repetida pisa a la otra en silencio: para eso está el script.
- **La playa no admite la cámara pasada la orilla.** El degradado del mar se calcula con la línea de la orilla; si la orilla queda detrás de la cámara, el mar llena la pantalla. Para el plano de Ramiro flotando contra el sol, la cámara se queda en la arena mojada con teleobjetivo (`ps` 3 a 14 m) y muy baja (5 cm): el pato corta el horizonte delante del sol.
- **`bigWord` se mide al revés:** `size` mayor da letras más pequeñas (`p = H / size`). Además, a `y` 0,2 choca con la caja de diálogo cuando esta sube arriba. Para rótulos sobre diálogo, usa `y` entre 0,5 y 0,76.
- **Montones del mismo color que el suelo desaparecen.** Los montículos del dique, mojados, tenían el color de la isla y no se veían. Llevan degradado fuerte (+0,28 / −0,3), contorno oscuro y solo media mezcla hacia lo mojado. La isla, un tono más claro.
- **Un accesorio en la cara es una variante del sprite.** Las gafas de sol de los Ulloa son `ELENCO.evaristoSol`, una envoltura del `frame` que pinta la montura sobre los ojos. Con nombre propio, la caché de lienzos y el retrato del diálogo salen bien sin tocar el catálogo.
- **Los figurantes no van delante del primer plano de otro.** El pánico de la marea alta ponía a diez vecinos entre la cámara y Severino: un fantasma gigante le tapaba la cara. Los figurantes solo aparecen desde el plano general y se mueven detrás de los protagonistas (z mayor).
- **La marea como función del tiempo.** `mareaAlta(t)` vuelve deprisa (1 → 0,2), avanza despacio mientras se hace el dique y, tras la ola, baja a 0. El polígono de la isla se dibuja encima del agua que vuelve, así los castillos quedan en una isla sin recortar el mar.
- **Verificado:**
  - barrido cada segundo sin errores;
  - 4590 eventos de audio sin errores;
  - diálogos sin solapes;
  - hojas de contacto de toda la película (una captura cada 3–4 s) y planos corregidos;
  - −15,4 LUFS integrados, pico 0,95 (medido en dos mitades).

## Agua pasada (séptima de Ramiro Lagos, slow burn de 18:00)
- **Dieciocho minutos se sostienen con un reloj en pantalla.** Cada escena abre con un rótulo de hora (21:10, 22:00, 23:05, 23:20, 00:00, AL DÍA SIGUIENTE): el espectador sabe que todo pasa en una noche y la lentitud se lee como tensión, no como relleno. La lluvia hace lo mismo: `lluviaK(t)` sube durante toda la película y se corta en seco con la última gota (`LLU_FIN`).
- **Pedir prestados módulos de tres películas multiplica los choques de nombres.** «Agua pasada» toma reparto, cosas, bóveda y música de «El Pato de Oro», «Al servicio secreto del estanque» y «¡A la playa!». Salieron tres choques:
  - `DRX` (de «Desde Rejilla») → `DIRX`;
  - `INT` (del motor) → `INTL`;
  - `puesto` (de «Algo que traer») → `puestoCalle`.

  Pasa `dupsBuild.py` cada vez que añadas un préstamo, no solo al final.
- **Una función que no está en los préstamos solo aparece en el barrido.** `flanSquish` vivía en `20_castillos.js` de la playa, pero no en la lista de préstamos al principio: «not defined» solo en el instante en que se usa. Se copió con nombre propio (`flanAplasta`) para no depender de un módulo entero por una función.
- **Las lámparas en un interior oscuro de ladrillo se suman.** Una lámpara colgante por mesa, con el radio y el alfa de una sola, quemó la comisaría en blanco. Con muchas luces, baja el radio y el alfa de cada `LGT` hasta que el ladrillo vuelva a leerse entre los conos.
- **Los haces de sol junto a la ventana lavan el plano.** Con la cámara cerca del ventanal, los haces de `solShafts` se acumulan delante del objetivo y todo queda color crema (el plano de Rosa en el calabozo). `drawAlma` acepta `shaft` para bajarlos solo en ese plano (0,17 → 0,07).
- **Las montañas lejanas se pintan en píxeles, en el horizonte.** Proyectar un lienzo de cordillera con `drawImage` en 3D daba cuentas raras y saltos con la cámara. `montesPx` las dibuja en el espacio de la pantalla anclándolas a la línea del horizonte.
- **En la reserva, el estanque se encuadra desde arriba y a la derecha.** Con la cámara baja junto al puente, los arbustos y la barandilla tapaban a los personajes y salían franjas enormes. Funciona con `cEnc(360–380, 1700, 2–2,4, −30, 90, 1050–1200, −300 a −340)`, los personajes en z 1650–1700 y el agua solo en su franja de x.
- **Un negro largo parece un vídeo roto.** El apagón tras el corcho duraba 11 s; se quedó en 2,4 s (388,6–391) y el miedo lo hace el trueno, no la pantalla negra.
- **El pueblo que entra no se queda entre la cámara y el primer plano (otra vez).** Los vecinos que llegan a A.L.M.A. acababan en z 230–260, justo delante de la cámara del plano de Ramiro: una cesta y un sombrero de copa gigantes tapaban medio cuadro. Ahora terminan en z 470–520, detrás de él.
- **Las hojas de contacto, con teselas de 480 px como mucho.** Una hoja de 80 capturas a 2400 px por tesela no se podía abrir para revisarla.
- **Una traición sin vuelta necesita su última línea.** Rosa no se redime: termina en el calabozo de la comisaría que ayudó a fundar sin querer. Dos frases cortas («Yo solo quería que nos necesitaran» / «Ya no») cierran su arco sin explicar nada más.
- **Verificado:**
  - barrido cada medio segundo sin errores;
  - 4297 eventos de audio sin errores;
  - diálogos sin solapes;
  - hojas de contacto de toda la película (una captura cada 3 s) y planos corregidos;
  - −15,4 LUFS integrados (−17,1 en la primera mitad, lenta, y −14,2 en la segunda, la batalla), pico 0,95.

## Agua pasada v2 (rehecha en modo asistido, 18:15)
- **«Escenas planas» casi siempre son decorados de un solo plano frente a la cámara.** La revisión de la v1 trajo quince notas, y la mitad eran lo mismo: fachada plana, presa sin laderas, dique pequeño, calabozo de rincón. La v2 rehízo menos decorados, pero en volumen:
  - el exterior de A.L.M.A. es un edificio de esquina: chaflán hacia la cámara y dos fachadas que se alejan (una función `alfP(lado, u, y, salida)` da cualquier punto de cada fachada);
  - la presa encaja entre tres capas de roca por lado, con bordes dentados, y lleva chorros en arco, aliviadero y regla;
  - el dique es una muralla de sacos de verdad (tono propio por saco, costura, estacas, lona), con agua alta detrás;
  - el calabozo es una sala propia con celdas, catre, lavabo, ventana enrejada y cono de luz.
- **El modo asistido funciona si se dibuja antes de programar.** Tres bocetos de composición (presa, A.L.M.A. por fuera, dique) y tres variantes de la gabardina, como PNG, bastaron para que el usuario eligiera y corrigiera detalles («los toldos van alineados con la fachada») antes de construir nada.
- **Lluvia que sube: un signo.** En este motor `y` crece hacia abajo. La gota debe ir de `CAM.y − 700` hacia abajo con `+ t · velocidad`; con el módulo restado, la lluvia subía.
- **`destination-out` borra con la opacidad del relleno que haya.** Los recortes de la roca (bordes dentados) apenas borraban porque el último `fillStyle` era un degradado casi transparente. Antes de recortar: `g.fillStyle = '#000'`.
- **`texShade` (multiply) rellena lo transparente.** Si se sombrea una textura después de recortarla, los huecos vuelven opacos. Primero se sombrea y luego se recorta.
- **Un plano largo en profundidad necesita muchas tiras.** Las estanterías del archivo (2300 de largo) se veían torcidas con 40 tiras; con 180 quedan rectas. Y nada de líneas que empiecen detrás de la cámara: `PS` se recorta a 6 y las curva como un túnel. Recorta el punto de inicio a `CAM.z + 30`.
- **Volumen real en vez de pintado.** Los montantes y los cantos de las baldas como `box3` delante de la textura dan más profundidad que pintarlos en ella.
- **Rehacer sin tirar lo que funciona: una lista de cortes.** `EDL = [[inicioNuevo, finNuevo, inicioViejo | null, escenaNueva]]`.
  - Los tramos viejos se dibujan con su tiempo viejo.
  - Sus diálogos, rótulos y eventos de sonido se recolocan con la misma lista (`edlRemap`, `edlRemapEvents`); lo que cae fuera de un tramo se descarta solo.
  - Dos trampas:
    - la boca que habla debe mirar el tiempo nuevo (`CUR_T`), no el de la escena vieja;
    - lo que depende de la historia (la gabardina de Ramiro) va por tiempo nuevo con una función (`ramCoat`).
- **Beat 'em up con sprites pixel.** No hacen falta articulaciones:
  - aplastar y estirar desde los pies (`flanAplasta`), girar y voltear;
  - onomatopeyas ancladas al mundo (`ono`), chispas y salpicaduras;
  - una cámara lateral cerca (ps ≈ 2);
  - enemigos como **árbol de golpes**: cada nodo tiene su hora de golpe y dos hijos más pequeños. El Barón «evapora» por barrido (hora según x) y Témpano congela los que se marcan. Así cien gotas salen de ocho entradas de una tabla.
- **El guiño de recreativa cuenta la historia.** La barra de vida del jefe (con barra fantasma que baja con retraso) y la de Ramiro, el «CONTINUE? 9…» cuando cae y el «INSERT COIN» que paga Don Tarifa («Esta la pago yo») convierten la llegada del equipo en un chiste que también emociona.
- **Mira la altura del personaje antes de colocarlo.** Ramiro mide 40 (`ALTO.ramiro`), no 70. Colgado del pretil apenas asomaba el sombrero. Para esconder el cuerpo tras una pared es más fácil repintar ese trozo de pared encima del sprite que recortar.
- **Una luz cerca de la cámara lo lava todo.** El radio de `LGT` escala con `PS(z)`: un foco a 30 cm de la cámara llena la pantalla de blanco. Aparta los focos de los planos cercanos. La ribera en tormenta ya trae neblina; con `mist: 0` y menos focos, el dique se lee.
- **La motivación del traidor se siembra y se paga.** Rosa (el «síndrome del bombero pirómano»):
  - una carta de PRESUPUESTO EN REVISIÓN en su mesa en el acto I;
  - el cajón lleno de cartas en el acto III;
  - un segundo de duda («Nadie dijo nada de inundar el pueblo») antes de cerrar la puerta.

  Con eso, «Yo solo quería que nos necesitaran» del epílogo llega cargada.
- **El puente entre dos tonos no se acelera.** El banco dura 35 s casi mudos: plano fijo, el charco, «Necesito ayuda», cinco segundos incómodos. El silbido de Beige es el primer golpe de la percusión nueva. Las llegadas van acortándose (9, 7, 6, 5, 4 s) y la batería acelera con ellas.
- **Verificado (v2):**
  - barrido cada segundo sin errores;
  - 6094 eventos de audio sin errores;
  - diálogos sin solapes;
  - hojas de contacto de toda la película (una captura cada 4 s) y planos corregidos;
  - −15,5 LUFS integrados (−16,9 en la primera mitad y −14,5 en la segunda, la de la acción), pico 0,95;
  - render a MP4 de 18:15.

## Agua pasada v3 (suelos que llegan a la cámara y una pelea de verdad)
- **«El suelo no carga» = el suelo empieza delante de la cámara.** Los mapas compartidos (plaza, ribera, playa, coronación de la presa) ponían el suelo desde z 150; con la cámara más atrás, debajo se veía el cielo o un color plano. Regla: si `CAM.z + 12 < z0`, se añade una franja delante con la misma escala de textura (`hplane(T, x0, x1, z0 − largo, z0 + 6, y)`). Nada de rellenar con un polígono de color: se lee como una banda muerta.
- **Paredes en escorzo con «pelos» o dientes de sierra: tiras de paralelogramo.** `vplane` pega cada tira como un paralelogramo; cuando los dos bordes de la tira miden distinto (pared muy en escorzo y cerca), el pie y la cabeza salen en sierra. Ahora el motor arma el paralelogramo con el borde más alto (cubre todo) y lo recorta al cuadrilátero real (ensanchado 1,2 px para que no queden rendijas). Cuesta un 5–20 % más en los planos con muchas paredes.
- **Una fila de cosas en el suelo dice qué es el suelo.** El asfalto liso y oscuro delante de A.L.M.A. parecía un vacío; con paso de cebra, bordillo mojado, sumidero y reflejos temblorosos de farolas y neón se lee como calle. Los reflejos en franjas separadas parecían una escalera: mejor columnas finas pegadas.
- **Personajes que caminan «dentro» del río.** Antes de poner a alguien en un decorado grande, mira qué hay bajo sus pies: el equipo iba por el agua. Camino de servicio en la orilla y cámara más baja.
- **Una pelea no es «se acerca y la parte».** Lo que la hace intensa (y se puede escribir como tablas en función de `t`):
  - **los enemigos atacan**: amago con «!» y cuerpo encogido, embestida estirada con líneas de velocidad, vuelta a su sitio; el protagonista recibe, sale despedido, parpadea y a veces cae al suelo;
  - **variedad de golpes**: carrerilla, combo con gancho que lanza al aire, coz, salto que hace chocar a dos, patada voladora, giro contra un corro, agarre y lanzamiento en bolera;
  - **cada golpe fuerte congela la acción** un instante (hit-stop: `tf = hitStop(t)` devuelve la hora del golpe durante 0,05–0,13 s) y empuja la cámara;
  - **cuadro de impacto** en los golpes grandes: destello y líneas de foco hacia el punto;
  - **jefe con ataques avisados**: cada ataque se anuncia (tiembla, «!», mofletes) y se puede esquivar o devolver;
  - **HUD que cuenta la pelea**: vida que baja, combo, puntos, «ROUND 1», «¡OLEADA SUPERADA!», «¡CUIDADO! JEFE».
- **La coreografía como datos.** Tres tablas: el recorrido de Ramiro (con los empujones dentro), sus movimientos `[hora, tipo, dirección]` y las gotas `[nace, x, lado, distancia, z, tamaño]` con lo que les pasa (golpes, ataques, cómo acaban). La posición de cada gota sale de una formación alrededor de Ramiro y, antes de cada golpe, se planta donde él estará en ese instante. De ahí salen también la lista de golpes (`IMP`), que mueve la cámara, el hit-stop, las onomatopeyas, el combo, los puntos y los sonidos.
- **Un zoom de golpe es alrededor del centro de la pantalla.** Si solo se multiplica `CAM.zoom`, el desplazamiento `ty` no escala y, con cámaras picadas (`ty` grande), el personaje se sale del cuadro. Hay que multiplicar también `tx` y `ty`.
- **Escala en la pelea.** Con la cámara lateral a ps 2 Ramiro (40 de alto) se perdía entre gotas más grandes que él. Gotas al 80 % y cámara a ps 2,9 en la fase 1; los derribos, a ras de suelo (ps 4,6).
- **Verificado (v3):**
  - barrido cada segundo sin errores;
  - 6156 eventos de audio sin errores;
  - diálogos sin solapes;
  - hojas de contacto cada 6 s de toda la película y de la pelea golpe a golpe;
  - −16,9 LUFS en la primera mitad y −14,5 en la segunda (≈ −15,5 integrados), pico 0,95.

## Agua pasada v4 (interiores al nivel del estándar, más intriga y una pelea con más golpes)
- **Paredes en escorzo sin dientes: se pintan por software.** El recorte de la v3 no bastaba: las tiras de `vplane` (y los triángulos de `vplaneC`) aproximan la perspectiva por trozos, y en una pared cercana y alta las hiladas salían dobladas en «v». Ahora `vplane` pasa las paredes en escorzo a `vplaneSW`:
  - en una pared vertical, cada columna de pantalla es una columna de la textura escalada, así que el mapeo es exacto;
  - rip-mapas (`texPx`) prefiltrados a lo ancho y a lo alto por separado: sin moiré de lejos y sin emborronar lo que se ve muy de lado;
  - bordes suavizados por cobertura y un solo `drawImage` desde un búfer del tamaño de la pantalla (`PXBUF`); redimensionar un lienzo por llamada salía más caro;
  - `strips: true` vuelve al camino viejo si hace falta.
- **En un plano fijo, la pared ya pintada se reutiliza** (`SWC`). La clave es la textura, la pared y la cámara. Se guarda a la segunda vez que se pide lo mismo (una cámara en movimiento no reserva nada), con un tope de ocho pantallas de píxeles.
- **Para medir lo que cuesta dibujar hay que forzar el dibujo.** Sin un `getImageData` al final, el perfil solo mide grabar las órdenes. Y con otros procesos usando la CPU (agentes haciendo capturas), los números absolutos no sirven: se comparan dos versiones en la misma tanda.
- **Cada escena enciende su propia luz.** Las escenas que ponían `SOL.on = 0` apagaban la luz de la Dirección; ahora la enciende `drawDireccion`. Y el tinte de color va antes de los haces, o los lava.
- **Escaleras y barandillas, pieza a pieza en la lista de profundidad.** `escalera3D` devuelve `{ put, pos, key, near }`: cada peldaño, zanca y tubo con su clave, la barandilla cercana después del personaje y la lejana antes, y `pos(u)` dice dónde (y con qué clave) va quien sube. Los tubos son `cil3` con sombreado, no líneas.
- **Jaulas con volumen:** `jaula3D` mete cada barrote en la lista, así quien está dentro queda entre los de delante y los de detrás. `jaulaOcc` hace que la jaula también tape los haces de luz.
- **El polvo brilla solo dentro de la luz.** `conoLuz`/`conoVol` registran cada cono y `volIn(p)` dice si una mota está dentro; `dustPut` la colorea con el color del cono.
- **Un cartel cortado por el borde se lee como un fallo.** En el plano cerrado de Ramiro colgado, del cartel «PELIGRO» solo se veía el canto de abajo: parecía una barra amarilla del HUD. En los planos cerrados hay que mirar qué queda cortado por el borde y sacarlo o encuadrarlo entero.
- **`pxDraw` sube con `y` positiva; `PJ`, con `y` negativa.** Se confunde al poner a alguien en una escalera.
- **Intriga: lo que se guarda pesa más que lo que se cuenta.** Lo que funcionó:
  - el prólogo sin caras: los diálogos sin retrato (`face: false`) y una silueta sin sombrero;
  - la mitad del plan («A medianoche…») y el resto descubierto tarde, con un objeto (el dorso de la factura);
  - una pista falsa a la vista: el mismo sello en las cajas de la Tetera;
  - una ficha boca abajo en el corcho que se da la vuelta justo en el sacrificio;
  - el motivo de la antagonista guardado hasta el epílogo; en la traición solo abre un cajón y lo cierra;
  - preguntas sin respuesta en boca de un personaje («¿Qué pasa a medianoche, señor?»).
- **El símbolo del cambio no tiene que ser el vestuario.** Cambiar la gabardina rompía la silueta del personaje. La placa (la de metal colgada en el perchero, la de cartón que le recorta Lina, la vieja enmarcada) cuenta lo mismo sin tocar el sprite.
- **Una pelea plana pide más verbos, cámara lenta y daño a la vista:**
  - tipos de movimiento nuevos en la tabla: deslizarse, montarse, salir lanzado, golpes en el aire, aterrizar, voltereta, parar, empujar;
  - el ralentí es otra función del tiempo (`tf = hitStop(ralenti(t))`) y durante él el cuadro de impacto se suaviza;
  - en vez de barras de vida, el daño se ve en el jefe (abolladuras que echan vapor) y en el escenario (cascotes, chispas de latón).
- **Una inundación se lee por franjas de profundidad.** Una superficie plana de un color tapaba todo. Por franjas, lo sumergido sale teñido y lo que asoma queda limpio, con reflejos, ondas y espuma contra las paredes. Y el nivel se mide en el personaje: Ramiro mide 40, así que «el agua por el pecho» es 16–28, no 70.
- **Un mueble que dibujan dos funciones se dibuja dos veces.** Si la escena pide la mesa de Rosa dentro del cuartel, `mesaRosa` solo apunta su estado (cajón, cartas) y el cuartel la dibuja una vez, en su sitio de la lista.
- **A medio montar se cuenta con objetos, no con oscuridad.** El cuartel nuevo de A.L.M.A. es un almacén de objetos perdidos: bombillas desnudas en vez de lámparas, una lona pintada a mano en vez de neón, ventanas con tablas, una puerta sobre dos cajones como mesa, sillas desparejadas que trae el pueblo. Así el capítulo siguiente puede enseñar cómo mejora.
- **Una sala dentro de otra: la misma geometría con otra cámara.** El calabozo es la esquina de la jaula del mismo almacén, dibujada con la cámara desplazada (`CB_OFF`): las coordenadas de las escenas no cambian y la jaula está donde estaba en los planos generales.
- **Cada pared por software cuesta unos 3 ms fijos en CPU.** Para cristales, mallas y costados de cajas, que son pequeños, sale más a cuenta `strips: true`; el software, para las paredes grandes.
- **Lo que queda a menos de 1,5 m delante de la cámara no se dibuja:** tapa medio cuadro y no cuenta nada.
- **La fuente pixel no tiene «&».** Un rótulo «CAUDAL & HIJOS» salía «CAUDAL ? HIJ»: «Y» en los rótulos de la fuente pixel.
- **Un punto detrás de la cámara dibuja trazos gigantes.** El triángulo beige del archivo en la v3 era la escalera apoyada: proyectaba con `PJ` puntos que quedaban detrás de la cámara. Todo lo que se proyecta a mano se recorta antes contra el plano cercano (`CAM.z + 12`).
- **Suelos de damero vistos de cerca: fila a fila.** `hplane` en un suelo de baldosas grandes y muy cerca dejaba dientes en las juntas; pintado por filas de pantalla (como las paredes por columnas) sale limpio.
- **Haces hacia la cámara.** `solShafts` supone la luz entrando hacia +z; con la luna al fondo del archivo (hacia −z) hace falta recortar los haces contra los planos que tocan y apagarlos cuando pasan por la cámara.
- **El polvo pegado a la cámara se ve como manchas.** Se limita el tamaño de las motas cerca del objetivo.
- **A veces la calidad cuesta lo que cuesta.** Las estanterías ocupan el 60 % del plano general del archivo: pintarlas varias columnas a la vez abarataba, pero devolvía los dientes a 1080p. Se dejó la versión limpia; el plano cuesta lo mismo que en la v3.
- **Una tapa no es una elipse lisa.** La trampilla de vapor era un óvalo amarillo; ahora tiene marco, pernos, anillos, volante y una tapa redonda que gira sobre la bisagra del fondo y se queda detrás del agujero, sin tapar el plano.

- **Un rip-mapa se reduce en una sola dirección por nivel.** En `texPx`, el nivel (ku, kv) sale de (ku − 1, kv) reduciendo solo el ancho; antes se reducía también el alto, que ya venía reducido, y la pared mostraba la mitad de arriba de su textura estirada. Solo pasa cuando la pared se encoge en las dos direcciones a la vez (ventanas pequeñas, paredes lejanas), así que a 1280 no se veía: el zócalo bajo el ventanal del cuartel desaparecía en negro en una ventana de 550 px. **Revisa siempre también a tamaño pequeño.**
- **Una bóveda de cañón necesita su tímpano.** El medio punto entre lo alto de la pared del fondo y la bóveda quedaba en negro; se pinta con su propia textura (sin los rótulos de la pared, que salían repetidos) y un arco de remate.
- **Una lona no es un cuadrilátero de un color:** borde de arriba que cuelga entre ojales, pliegues que se abren hacia abajo, brillo de mojado, gotas que resbalan y cuerdas a las estacas.
- **Verificado (v4):**
  - barrido cada 0,5 s sin errores; nombres sin duplicar; diálogos sin solapes;
  - 6141 eventos de audio sin errores;
  - hojas de contacto cada 8 s de toda la película y de cada escena tocada;
  - −17,0 / −18,0 / −15,4 / −15,3 / −14,5 / −16,2 LUFS por tramos (la noche, más baja a propósito), pico 0,95;
  - en CPU sin GPU, el cuadro más caro es el plano general del archivo (≈ 65 ms, igual que en la v3); el resto, 20–45 ms;
  - el mismo cuadro llegando de un salto, a 60 Hz o a 144 Hz (12 momentos, 0 % de diferencia);
  - MP4 1920 × 1080 a 30 fps, 18:15 exactos, −17,2 LUFS integrados (render en 33 min con tres navegadores).
- **La lluvia de fondo pesa en el volumen.** Con la lluvia a un cuarto (lo pidió el usuario: «más de fondo, no tan pesada»), cada tramo bajó de 1 a 3,7 dB. Subir el volumen general 2,3 dB solo recuperó 0,3–1,4 dB: el compresor del máster (umbral −20, razón 8) se come la subida. Si una capa de fondo domina el volumen, hay que medir de nuevo después de tocarla, y la compensación sale mejor en la música y los efectos que en el máster.
- **Un archivo de más de 400 MiB no se puede enviar por el chat.** 18 minutos a 1080p con CRF 18 son 462 MiB; la copia para enviar va con CRF 20 y el original se queda en `peliculas/`.

## Cuac-fu (short vertical de Ramiro Lagos fuera de canon, 0:52, en bucle)
- **El personaje de la casa se queda como es.** El primer corte rehízo a Ramiro en alta (un rig por piezas de 60 × 60 con el espejuelo, el vermiculado y la pluma rizada). Quedaba bien, pero no era Ramiro: el autor lo pidió con el sprite original. Regla: un personaje del elenco conserva su resolución, su contorno y su paleta en todas las películas, también en los especiales fuera de canon; el detalle se pone en el decorado y en el movimiento, no en el personaje.
- **Las poses nuevas se hacen editando el cuadro original,** como `chop`, `kick` y las alas de *Planta 99* (`kfBuild`):
  - se toma `ELENCO.ramiro.frame(...)` sin patas y se ensancha seis columnas por lado;
  - la cabeza (con sombrero y collar) se baja y se adelanta para la reverencia y para agacharse;
  - cada ala es una cápsula de píxeles desde el hombro, con contorno propio y la punta oscura. La lejana y las que suben por detrás de la cabeza solo ocupan huecos vacíos, así quedan detrás; para que asomen por encima de la cabeza hay que alargarlas;
  - las patas tienen sus posturas: abiertas, a la pata coja, patada alta (la pata sale de la barriga y sube por delante del pecho) y recogidas en el salto;
  - la cinta roja ocupa la fila de la frente, con un nudo y dos colas que ondean.
  
  Las poses son discretas: `kfMix` cambia de cuadro a mitad del tramo, nada se interpola. Los patitos son el mismo cuadro con `chick` a escala 0,55.
- **Lo que el personaje sostiene sale de la pose, no a ojo.** `kfBuild` devuelve, junto al cuadro, dónde quedan la punta de cada ala, la coronilla, el pico y el ala del sombrero, y `kfW` lo pasa al mundo. Así las tazas siguen las alas, el cuenco va en la cabeza, la libélula se posa en el pico, los palillos salen del ala y la gota cae del sombrero. Un punto suelto, sin el alto ni la escala del cuadro, da `NaN` y rompe el degradado del destello (lo cazó la hoja de contacto, no el barrido).
- **`pxBlit` gira alrededor de un punto fijo** (al 45 % del alto del lienzo). Un patito, que ocupa la parte baja de su lienzo, salía volando al rodar. Se compensa el pie con `d·sin θ` y `d·(1 − cos θ)`, donde `d` es la distancia del cuerpo a ese punto.
- **`FILM.draw` tiene que llamar a `T0()` al empezar.** Sin eso, todo se dibuja en píxeles desde la esquina: el acantilado salía en el sitio equivocado y la cámara «no hacía caso».
- **La cámara lenta frena los efectos, no la coreografía.** Un reloj de efectos (`kfClock`, la integral de un ritmo por tramos) mueve la cascada, la espuma, los pétalos y el shishi-odoshi. La gota y el ala que la parte siguen el tiempo real, así que el golpe cae donde se escribió.
- **`__seek` precalienta con tiempos negativos.** `(x) % 1` da negativo, el radio de un degradado sale negativo y salta una excepción. El barrido rápido (`__seek(t, 1)`) no lo vio; las capturas (`__seek(t)`, 30 fotogramas atrás) sí. Usa `x − floor(x)` y `t = max(0, t)` en `draw`.
- **Bandas semitransparentes que se solapan dejan rayas.** La cascada en 60 franjas tenía líneas horizontales. Ahora cada mitad es un solo `Path2D`, rellenado con un degradado, unas cuerdas de agua más claras y un patrón de hebras que corre con `pattern.setTransform`.
- **Una cascada que se parte necesita algo detrás.** El hueco es función de la altura y de dos frentes: abre de abajo arriba y cierra de arriba abajo. En la roca hay un ensō tallado que solo se ve al abrirse, más una onda, el arcoíris en la bruma y el ¡CHOF! cuando se cierra encima.
- **La utilería, a la escala del personaje.** La tarima es de personas, pero lo que usa Ramiro (el muñeco de madera, el perchero, el shishi-odoshi) va a escala de pato. Con el muñeco a 1,5 m, Ramiro parecía un juguete.
- **Lo que está entre la cámara y la acción la tapa.** Los postes del estanque cruzaban el plano medio de la roca. Con la cámara adelantada (`cz` 1250) quedan detrás de ella y no se dibujan.
- **En vertical, los textos se pelean por la parte de arriba:**
  - la caja de diálogo va a 0,1·H y choca con la etiqueta de la escena;
  - un grito de patito se lee mejor como onomatopeya que como diálogo;
  - `labelDraw` (a 0,58·H) tapaba a los patitos de los postes en el plano general: el reloj del avance rápido va arriba, como etiqueta.
- **El bucle:** los últimos 0,8 s dibujan el primer fotograma del gancho bajo un destello blanco que se apaga, y el gancho empieza sin etiqueta. Al repetirse, el corte no se ve.
- **Tres horas en cinco segundos se cuentan con todo a la vez:**
  - el reloj de la etiqueta;
  - el cielo, del rosa al dorado;
  - las nubes que corren (su tiempo va 40 veces más rápido);
  - el vapor del té que se apaga;
  - las sombras de los postes que giran sobre el agua;
  - un tic-tac que se acelera.
  
  Ramiro no se mueve: ese es el chiste.
- **Verificado:**
  - barrido cada 0,1 s sin errores;
  - 347 eventos de audio sin errores;
  - hojas de contacto de cada escena;
  - −14,4 LUFS integrados, pico −0,5 dBFS;
  - MP4 1080 × 1920 a 30 fps.

## Agua pasada · El arcade (el primer juego: sala de pruebas en el Invernadero)
- **Un juego no es una función del tiempo, pero sí de los pasos.** La simulación va a pasos fijos de 1/60 s con acumulador. El dibujo va a lo que dé la pantalla. Nada depende de los Hz. Las pulsaciones se guardan hasta el siguiente paso y **no se consumen durante el hit-stop**: si no, el golpe pulsado justo después de acertar se perdía.
- **El bot tiene que llevar el reloj.** Con `page.evaluate` paso a paso, el bucle real (`requestAnimationFrame`) seguía simulando entre llamada y llamada: G.t avanzaba 0,1 s por paso y la carrerilla «no salía». `__step` pone `MANUAL = true` y el bucle deja de simular. Para jugar minutos enteros, el bot vive dentro de la página (`__stepRaw`) y sale de ella cada 10 s.
- **Un `//` en una línea con varias sentencias se traga el resto, y `node --check` no lo ve.** Un comentario añadido al final de `resize` dejó sin escalar la resolución interna; otro, en `ramAtk`, se comió la llave de cierre. En código denso, comentarios `/* */`.
- **Las piezas prestadas leen cosas de su película.** Los efectos del Invernadero piden `FILM.DUR`, `agAt` y las pantallas colgadas. Lo que hay que hacer:
  - un `FILM` mínimo;
  - no llamar a sus `…Init`;
  - un reloj del decorado que dé la vuelta antes de que la película encienda sus pantallas (98,4 s) y mucho antes del derrumbe.
- **Las franjas del suelo dependen de la cámara.** Con la cámara del juego, más cerca y más picada, las 70 franjas del suelo lejano hacían escalones, y la luz del sol en modo `screen` se sumaba dos veces en cada solape de 1,2 unidades: rayas brillantes. Ahora las franjas miden unas 2,5 unidades de pantalla y la luz va sin solape. Se reasigna `drawFloor`, como el reproductor reasigna `resize`, sin tocar el módulo prestado.
- **Un sprite que gira, rueda o se tumba pivota en lo pintado, no en el lienzo.** El lienzo lleva márgenes (las alas de Cuac-fu ensanchan seis columnas por lado). El centro es el de la caja de lo que no es «.», y la altura de ese centro es la media altura de la caja girada: tumbado, rodando o de pie, siempre toca el suelo.
- **Los enemigos de un beat 'em up no reculan.** Con un sitio fijo a cada lado del protagonista, se alejaban cuando Ramiro se acercaba, y el combo nunca entraba. Además, al cambiar de lado al azar le pasaban por encima. Las reglas:
  - su lado es donde están;
  - si él se acerca, se quedan;
  - solo se apartan si se le meten dentro.
- **El combo pide golpes que empujan poco y un paso adelante.** Con el empujón de la película (70), la segunda ala dejaba la gota fuera del alcance del gancho. Con 22 y un paso de Ramiro en cada golpe, los tres entran.
- **El combo sigue aunque el golpe haya terminado.** Si el ala acertó, la siguiente pulsación en los 0,24 s siguientes sigue la cadena, como en las recreativas. Si falló, vuelve a empezar.
- **La dificultad se mide con un bot torpe.** Uno que solo persigue, pega y salta cuando hay un aviso llegaba a la oleada 14 sin despeinarse. Lo que la ajustó:
  - enfriamiento de 0,7–1,8 s entre ataques;
  - tres atacantes a partir de la tercera oleada;
  - ritmo que sube un 7 % por oleada;
  - un café de la Tetera al terminar cada oleada.

  Con eso, el bot pierde la primera vida hacia la décima.
- **El texto pixel no baja de 2 px por píxel de fuente.** En una ventana de 560 px todo se pisaba. La resolución interna queda entre 960 × 540 y 1280 × 720, y el navegador escala el lienzo.
- **La fuente pixel no tiene « » × © ni «…».** Salían como «?». En el HUD van comillas rectas, «X» y tres puntos.
- **El compresor tiene que ver la señal fuerte.** Con la ganancia después del compresor, este no hacía nada: −25,6 LUFS con pico 0,95 (bombo y caja muy picudos). La cadena buena: ganancia → compresor (−22 dB, 8:1) → recuperación → limitador suave, con la batería más baja frente al bajo y la melodía. Así queda a −14,9 LUFS con golpes y −16,9 solo la música.
- **Un juego se mide grabando sin tiempo real.** `__renderAudio(seg)` monta la misma cadena en un `OfflineAudioContext`, toca la música y una ráfaga de golpes a horas fijas (`AU2.tOver`) y devuelve un WAV para `ffmpeg ebur128`.
- **Verificado:**
  - bot de los verbos (14 situaciones con captura);
  - el bot jugando solo 4 minutos, más de 10 oleadas;
  - teclado real a 1280 y a 560 px;
  - móvil emulado con los botones táctiles;
  - 31 efectos y la música;
  - todo sin errores.

## Archivos de A.G.U.A. (el primer juego de pasear: Almagre de punta a punta, cinco expedientes)
- **Las zonas de las películas sirven para un juego sin tocarlas.** La Ribera, la Plaza, la Playa y la Reserva (`mapas/src`), la calle y el parque de *Entre el Vapor y el Bit*, Molienda y el cuartel de *Licencia para graznar* compilan juntos en un build, como en *Agua pasada*. Lo que hay que dejar fuera:
  - `19_reproductor.js`, que espera los botones de la película;
  - `25_vertical.js`, que envuelve su `drawFrame`.
- **Una zona sin gancho de personajes también sirve.** `drawParque` no tiene `o.items`, pero su lista de profundidad es global y se vacía en su único `flush`. Si los personajes se meten con `put` antes de llamarlo, salen ordenados con todo lo demás.
- **Una calle de película es demasiado larga para un juego.** La calle Almagre mide 125 m: cruzarla andando costaba casi un minuto. Lo que funcionó:
  - recortar cada zona al tramo con más vida (la calle, de 5 000 a 11 300);
  - andar un 45 % más deprisa cuando no hay gotas a la vista.
- **La cámara de cada zona se busca con capturas.** La de la película (zoom 2,2) dejaba el banco del parque tapando medio cuadro; zoom 1,5 con el horizonte alto se lee como un lugar.
  - **En los exteriores**, la cámara frena a 2 m del borde: si frena antes, Ramiro queda medio fuera de cuadro justo al salir.
  - **En la playa** la barandilla del paseo quedaba entre la cámara y la arena. La cámara se adelanta (`zcam`) por detrás de la barandilla, que así no se dibuja.
- **Las fachadas de la calle están al otro lado de la calzada** (z 1 400) y Ramiro anda por la acera de acá (z 560). Para entrar en Molienda «cruza la calle» con una acción.
- **Un bot que juega la partida entera, andando, es la mejor prueba.** `pruebas/recorrido.js` va de zona en zona por los bordes y las puertas (busca la ruta en el grafo de salidas), habla, pelea y cierra los cinco expedientes. Encontró lo que las capturas no ven:
  - la mesa del laboratorio bloqueaba tanto que no se podía llegar a la Tetera;
  - al caer, Ramiro se reanimaba con un `setTimeout`, que va por el reloj real; con el bot llevando los pasos no llegaba nunca. **En un juego, todo lo que pasa «después» va por el reloj de la simulación**, aquí en el propio fundido de vuelta al cuartel.
- **El bot también se equivoca.** Usaba la lista de cosas cercanas del paso anterior, que un diálogo había dejado vieja. Tenía que pedirla de nuevo (`cosasZona()`).
- **`pkill -f texto` se lleva por delante el comando que lo contiene** si el texto aparece en él.
- **Lo que el modo de una pantalla prestada pide de su película.** La pantalla de misión del cuartel en modo `mapa` lee `SC2` de *Licencia para graznar*. `cuScreen` acepta una función que pinta: con ella van los expedientes del año.
- **El volumen por modo de música.** Paseo −16,9 LUFS, pelea con golpes −14,5, café −18,2 y cuartel −20,3 (subido desde −22,8: por debajo de −20 se pierde), pico 0,95. `__renderAudio(seg, conFx, modo)` graba cada modo. *(Ojo: estas cifras llevaban encima la música de la portada; ver la segunda vuelta.)*
- **Verificado:**
  - la partida entera por el bot (5 expedientes, unos 14 minutos de juego, una caída con vuelta al cuartel), sin errores;
  - 39 efectos y los cuatro modos de música;
  - guardar y «Continuar»;
  - teclado real, ventana de 560 px y móvil emulado;
  - unos 32 ms por cuadro en CPU sin GPU.

### Segunda vuelta: una canción por zona, el tema de Ramiro en las peleas, vecinos que se asustan, enemigos nuevos y volumen
- **Grabar sin tiempo real con el bucle en vivo encendido mezcla las dos cosas.** `__renderAudio` cambia el contexto de audio global por un `OfflineAudioContext`; mientras graba, `requestAnimationFrame` sigue llamando a `musTick`, que ve ese contexto y le programa la música de lo que esté en pantalla (la portada). Las medidas de la primera vuelta salían con la portada encima. **Regla: al cambiar el contexto global para grabar, todo programador en vivo se calla** (aquí, `AU2.grabando`). Se nota porque dos canciones con la misma ganancia miden distinto según el orden.
- **Una canción = bpm, pasos por pulso, pasos por compás y una función por paso.** Con tres pasos por pulso salen gratis el swing (la calle) y el 6/8 (la giga de la Ribera); con dos y seis por compás, el vals. `vuelta` dice a qué compás vuelve al repetir, así la intro de la pelea no se repite. Al cambiar de canción se empieza por el compás 0: cada pelea arranca con su intro.
- **Una versión extendida se construye con secciones, no alargando el riff.** El tema de *Licencia para graznar* (cuatro compases) da 24: intro con el acorde de espías, A, A doblada con acordes a contratiempo, una B nueva (Lam · Do · Re · Si7), un puente que sube por cromatismos hasta el fa (que lleva al riff un tono más arriba) y un final con paradas. El espectrograma (`showspectrumpic`) confirma la forma sin oírla.
- **Igualar canciones en LUFS pide dos pasadas.** El compresor no es lineal: bajar 3 dB la entrada baja menos la salida. Medido: canciones de paseo −16,2 a −17 LUFS, Molienda −18, la Reserva −18 (ambiente), el cuartel −20, la pelea con golpes −14,3, pico 0,95.
- **Una familia de enemigos es una sola entidad con variante.** Barro, granizo, chorro y nubarrón son gotas con `g.v`: comparten golpes, combo, agarre, charcos y oleadas; cada una cambia solo lo suyo (vida, velocidad, cómo ataca, cómo muere). El nubarrón flota a la altura de un salto: la comprobación de altura de los golpes ya obliga a la patada en el aire, sin código nuevo. Las migas no miran la altura, así que también lo bajan (y está bien).
- **Un enemigo que espera debe tener un final.** El charco que mira se levanta cuando Ramiro pasa cerca o, si no, a los 6 s: si no, la oleada podía quedarse esperando para siempre.
- **El bot aprende cada enemigo nuevo.** Con el nubarrón se quedaba debajo dando puñetazos al aire; con los charcos, quieto (no son golpeables). Ahora salta y patea lo que está alto y se acerca a los charcos.
- **Un aviso que no para el juego tiene que verse.** El primer bocadillo de los vecinos salía debajo del cartel de la zona, o de un vecino fuera de cuadro. Espera a que acabe el cartel y a que el vecino esté dentro del cuadro.
- **El volumen del jugador, aparte de la partida.** Música y efectos de 0 a 10 (2 dB por punto, el 8 es la mezcla medida) en su propia clave de `localStorage`: borrar la partida no cambia el volumen.

### Tercera vuelta: cinco jefes, cinemáticas, el mapa de las tuberías, la noche y un sexto expediente
- **Una cinemática es una lista de planos como datos** (zona, cámara de x a x2 y de zoom a zoom2, actores, subtítulos, efectos a tiempo, carteles) y corre con su propio reloj a pasos de 1/60 s: el bot las ve igual que una persona, y lo que cambia el juego va en `alAcabar`, que también se ejecuta si se saltan.
- **Los subtítulos van en la franja negra, no en una caja.** La caja de diálogo del juego tapaba la mitad del plano; en una franja inferior más alta que la superior se lee y se ve todo.
- **Cada plano necesita su altura de encuadre.** Con la cámara de la zona, los planos cerrados dejaban al personaje en el borde de abajo; `yc` y `sy` por plano lo ponen donde toca.
- **Los jefes hablan con su cara.** Si `retrato()` sabe pintar al jefe con su propio sprite (`JEFES[id].cara`), sus frases dejan de ser del narrador entre comillas y ganan voz (bleeps con su tono).
- **Un jefe es una gota más** (`g.v = 'jefe'`): los golpes, las migas, las gotas lanzadas, los encuentros y el bot les llegan sin código nuevo.
- **La armadura tiene que doler poco.** Con el golpe acorazado al 30 % el bot tumbaba a tres jefes en unos 30 s, dando golpes sin parar. Al 12 % (y al 140 % en su momento de flojera) cada pelea dura entre medio minuto y dos y medio, y hay que aprender cuándo pegar.
- **La flojera tiene que pillar a mano.** Don Hidrante embestía 1000 unidades y se quedaba destapado fuera del cuadro: nadie llegaba a tiempo. Ahora frena 260 unidades después de pasar a Ramiro.
- **Los avisos, como datos.** Cada ataque deja en `G.peligros` lo que va a doler (rectángulo o círculo en rojo: apártate; amarillo: salta). Se pintan en el suelo y el bot los lee: aviso y bot no pueden discrepar.
- **El bot también se queda enganchado en un combo.** No le daba tiempo a cambiar de carril ante una embestida; ahora la salta en el último momento (la embestida no alcanza a Ramiro en el aire, como a una persona).
- **Ojo con las pruebas que llaman al bot paso a paso.** `P.pelear(1)` reiniciaba su contador en cada llamada y el bot no golpeaba nunca (golpea cada siete pasos): parecía que los jefes eran inmortales.
- **Un reintento solo si no hay pelea.** Tras una caída, el bot volvía a por el jefe; si la pelea seguía en marcha, el mapa (con razón) no le dejaba viajar.
- **La noche que no se veía:** el parque solo pasaba a noche a las 21:00 y la calle no tenía noche. Ahora el parque es de noche desde las 19:30 (con atardecer naranja antes) y las zonas sin noche propia llevan un velo azul que multiplica (con un poco de luz alrededor de Ramiro).
- **Ramiro, tranquilo:** la cara de enfado era la de siempre; ahora solo la pone si hay gotas cerca o un encuentro en marcha.
- **Un mapa con nombres largos se pisa.** Nombres cortos y, alternando, encima o debajo de cada zona.
- **Renumerar expedientes pide migrar las partidas guardadas.** El 005 era la crecida y ahora es el 006; `migraPartida` lo mueve, da por vencidos los jefes de lo ya cerrado y marca las zonas como visitadas.
- **Curarse solo, pero con tope.** Tras 5 s sin golpes Ramiro recupera 5 de vida por segundo, hasta el 75 % paseando y el 50 % peleando: perdona los errores sin quitarle sentido al té de la Tetera ni al café de Valeria. El reloj es el de la pelea (`G.t`), así que no corre en diálogos ni cinemáticas, y la muesca en la barra dice hasta dónde llegará.

### Cuarta vuelta: todos los sitios de la serie, un año de uno en uno, herramientas y jefes secretos
- **Un punto de entrada invisible «desaparece».** La puerta del Invernadero seguía ahí, pero sin dibujo y con un disparador de 40 cm en el borde de la franja: nadie la encontraba. Toda puerta se dibuja (puerta, cartel, felpudo) y se activa en un radio generoso.
- **Los escaparates necesitan su atlas.** `interiorWindow` sale sin pintar nada si nadie llamó a `interiorAtlas(...)` en la carga: las películas lo hacen, el juego no lo hacía, y la plaza perdió los ventanales sin un solo error.
- **Cuando dos películas usan el mismo nombre, un ámbito propio.** Juntar casi toda la serie chocaba en nombres (`vestibuloPaint`, `drawGaleria`, `drawSotano`…). Los módulos de *¡Tiembla, Fermín!* y el vestíbulo del Medialuna van envueltos en `const ULLOA = (() => { …; return { … }; })()` y solo sale lo que se exporta. Un adaptador dentro del mismo ámbito (`adaptadores/ulloa.js`) usa lo de dentro (`SALAS`, la noche, la luna) sin sacarlo. Si un módulo de fuera llama a uno de dentro (`drawHotel` → `lobbyDecor`), una función puente con ese nombre.
- **Si un módulo prestado usa el reloj de su película** (`dustPut` lee `T`), el juego tiene que dárselo: un `ReferenceError` en el primer cuadro del sitio nuevo.
- **Pintar al entrar, por pasos.** Pintar todos los decorados en la carga la alargaría un minuto; pintarlos de golpe al entrar congelaba diez segundos la mansión. Ahora el fundido se queda en negro y pinta un paso por cuadro de simulación, con un rótulo y una barra.
- **Un suelo alto, con la cámara.** En el teatro las tablas están a 1,10 m: en vez de tocar la física, todo lo del juego se dibuja con `CAM.y` bajada esa altura, que en perspectiva es lo mismo que subirlo.
- **`fr()` pone la cámara en z 0.** Para un decorado que se mira desde dentro (la platea, el jardín de la mansión, las salas con la fachada a la espalda) hace falta una cámara a una z fija o que siga a Ramiro (`frZ`), con su propia altura.
- **En un interior caben pocos metros.** A 3 m de la cámara se ven unos 5 m de ancho: en las cinemáticas de la cocina y la azotea, el jefe y los vecinos quedaban fuera del cuadro. Cámara al punto medio y repartir a la gente en ±2 m.
- **El tamaño del jefe depende de la sala.** Con la misma escala que en la plaza, la olla exprés ocupaba media cocina: el `k` de cada jefe se ajusta a la cámara de su sitio (y su caja de golpes con él).
- **Un año de uno en uno es más claro que tres casos abiertos.** El siguiente expediente es siempre el primero que no está cerrado: las partidas antiguas siguen valiendo (lo cerrado, cerrado; los casos nuevos quedan por delante) y no hace falta otra tabla de orden.
- **La mañana como molde.** Hoja del calendario, Almagre esa mañana y el teléfono rojo: siete mañanas distintas son siete listas de frases, no siete cinemáticas escritas a mano.
- **Un juego de golpes para todos los jefes nuevos.** Chorro, arcos, ola, embestida, giro, géiseres, remolino, bumerán, telón y llamada, como datos (`MOV`): un jefe nuevo son su sprite, su ciclo por fase y su estado flojo.
- **Lo que cae a lo ancho se esquiva de lado.** El telón ocupa toda la profundidad del escenario y el bot, que huía siempre hacia el fondo o hacia delante, se lo comía dieciocho veces: los avisos que cubren toda la franja se esquivan en x.
- **Probar los jefes con el encuentro de verdad.** El banco de pruebas los lanzaba con otro nombre de encuentro y sin el multiplicador de dificultad del Rey: allí ganaba siempre y en la partida caía cinco veces. El bot ahora abre el paraguas cuando algo le va a caer encima, como haría una persona.

### Quinta vuelta: ayuda al apuntar
- **En un beat 'em up con profundidad, el carril exacto frustra.** Con el golpe limitado a ~33 cm de profundidad, rodeado de gotas en carriles distintos se falla casi siempre. La ayuda alarga el alcance en z (46 cm más) solo para los golpes de Ramiro, nunca para los de las gotas, y acerca medio carril a la que recibe el golpe para que el combo siga. Activada de serie y desactivable, con su clave aparte en `localStorage`, como el volumen.

### Sexta vuelta: la calle renovada, entradas de verdad y el primer episodio jugable (Licencia para graznar)
- **Las entradas, como en la serie.** Los postes con rótulo que puse para llevar a cada sitio no salen en ninguna película. Ahora se entra como en Molienda: se cruza la calle hacia la fachada del edificio (un paso de cebra delante dice dónde), y los sitios tienen el rótulo que tienen de verdad (la marquesina del teatro, el letrero de Brasa y Bruma) en su propia fachada.
- **La calle renovada sale de los ganchos de la de siempre.** `drawCalle(t, { facades, facadesMirror, floorFx })` cambia los cartones pintados por edificios con volumen e interiores (23_fachadas) sin tocar la película; Molienda y el Hotel Medialuna entran en ese mismo gancho con su fachada pintada.
- **Repintar un edificio ya pintado deja restos.** `facadePaint` guarda en el edificio el escaparate (`shopW`), las ventanas y la puerta: al convertir una tienda de la plaza en portal hay que borrar esas claves antes de volver a pintarlo, o el escaparate sigue ahí sin tienda y revienta en `sh.tipo`.
- **Un módulo que añade a otro tiene que ir detrás.** El episodio añade sus tapas y nodos al mapa: en `63_` la carga se paraba con «Cannot access 'TAPAS' before initialization» y el juego no llegaba a la portada. Pasó a `77_`. (Y el bot, que esperaba la portada, se quedó mudo cinco minutos: la prueba de carga primero.)
- **Un episodio es un expediente más.** Con `episodio: true` en la tabla de casos, el episodio hereda el dormir en el estanque, su «mañana» (el prólogo de la película), el objetivo, el mapa y el guardado; solo hay que pedir que el año esté acabado.
- **Un personaje del elenco como jefe.** El Doctor Beige no es un sprite de jefe pintado en cuadrícula: el jefe usa el juego de golpes común y se dibuja con `pxDraw('beige')`; las cinemáticas preguntan al jefe cómo dibujarse (`actorCine`).
- **Lo gris del Rayo Sinergia, como estado.** Si el rayo toca, Ramiro se dibuja con el «render» de plastilina de la película (`plasticDraw`) y anda lento sin poder pegar un par de segundos: el chiste de la película convertido en mecánica.
- **Donde no hay alcantarilla, se levanta allí.** Caer en la Isla Gris mandaba al cuartel, sin camino de vuelta (la isla aún no está en el mapa): ahora se levanta en la misma zona y la pelea vuelve a empezar.
- **El bot no espera al «hit-stop».** Tras el último golpe del entrenamiento quedan unos cuadros congelados (`G.hs`): el bot pulsaba M, elegía el estanque y pulsaba E en esos cuadros; el mapa se abría después con la selección reiniciada a «estás aquí» y se tragaba la E. Toda la partida siguiente fallaba en cadena desde ahí. El piloto espera a que pase la pausa y a que el mapa esté abierto antes de elegir. Para un jugador no pasa: las pulsaciones esperan y la mano no es tan rápida.

### Séptima vuelta: el jefe del río es difícil (y se queda así)
- **Ayudar sin bajar la dificultad.** Hubo quejas del Rey Gotón de la crecida. En lugar de quitarle vida o golpes, Ramiro lleva ese día una herramienta más: **trozos de pan** que curan. Comer cuesta: quieto casi un segundo y, si le pegan, se le cae. El jefe es el mismo; lo que cambia es el margen del jugador, y hay que elegir el momento.
- **El chiste sale del reparto.** Rosa es un pancito de masa madre: la herramienta nueva trae una escena de silencio (sin música) en la que Ramiro se come el pan delante de ella, con los párpados a media asta (`tired`). Antes de inventar un gag, leer la ficha del personaje en el elenco.
- **Un nombre corto choca seguro.** `PAN` ya existía en las recetas de *Vapor y bit*; el control de nombres repetidos de `build.py` lo paró. Pasó a `PANES`.
- **Un objeto en el pico, a escala de la celda.** El primer trozo de pan medía una celda de Ramiro por píxel y le tapaba la cara entera, como una caja. A 0,6 de la celda, a la altura del pico y algo por delante, se lee como pan.

### Octava vuelta: el episodio 2, *Frecuencia Medialuna* (una película sin villano)
- **Si la película no tiene malo, el juego no se lo inventa en la historia.** *Frecuencia Medialuna* es triste y nadie es malo: Ramiro echa una mano (busca piezas, protege el soldador). El rival sale del ambiente: una semana de lluvia, y de ella **Doña Borrasca**, «siete días lloviendo y nadie la mira». Su derrota repite el tema de la película: nadie la escuchaba, y la primera canción va para ella.
- **El orden de la serie manda en el mapa.** La azotea del hotel (la antena de Lola) estaba abierta desde *Licencia para graznar*; ahora se abre dentro del episodio 2, cuando Lola tiene las piezas, y la lavadora secreta llega después.
- **Un encuentro con «hasta».** Proteger algo un rato no se cuenta en oleadas: `ENCUENTROS[id].hasta()` hace que las oleadas vuelvan a empezar hasta que se cumple, y entonces se evaporan todas. La barra (la antena que sube) baja si una gota llega al soldador.
- **Planos de película en la cinemática del juego.** Un plano puede llevar `cam(t, u)` con las cámaras de la película (`camKeys`), y una zona puede existir solo para las cinemáticas (Rejilla, la cabina) con sus pinturas perezosas, sin salir en el mapa.
- **Un jefe que flota no puede ser enorme ni ir pegado a la pared.** Doña Borrasca empezó al doble de tamaño y se iba al borde del tejado, medio fuera de cámara: el bot no conseguía acabar con ella. Más pequeña, más baja y con la x limitada a lo que se ve. El dibujo flota; la caja de golpes sigue en el suelo y baja de verdad cuando está flojo («¡SIN CHISPA!»).
- **Para fotografiar una cinemática, lánzala a mano.** El piloto pasa las cinemáticas dentro de su pelea (`dialogos`), así que las capturas «a media duración» no llegan nunca. Y si se salta de zona con `__ir` justo antes de una cinemática, la lista de cosas que se dibuja es la de la zona anterior (Rosa apareció en la azotea): es un artefacto de la prueba, no del juego.

## Campaña del final de temporada (cuatro shorts verticales con escenas de *Agua pasada*)
- **Un montaje vertical de una película horizontal no vuelve a dibujar nada.**
  - Se concatena la película entera, sin tocarla, y después un módulo que guarda su `FILM.draw`, `FILM.events` y `FILM.beds` y los sustituye.
  - Cada toma es la película dibujada a su hora (`AP.draw(src)`).
  - La página es 9:16 y la película no lleva `FILM.vertical`, así que el motor reencuadra cada plano solo.
- **El reencuadre busca a quien habla con la hora del cuadro.** En un montaje esa hora es la del short, no la de la película: hay que darle la de la película (`VERT.speaker = vertSpeaker(src)`). Si no, sigue a quien no habla.
- **Cambiar `FILM` después de `bootFilm()` funciona.** La carga lee `FILM.load` después de su primer `await`, y el bucle lee `FILM.DUR` en cada cuadro. Las marcas de capítulo sí hay que rehacerlas (`chap.innerHTML`).
- **El sonido de una toma son los eventos de la película que caen dentro, movidos a su sitio,** más los lechos a la hora de la película. Las notas largas que empezaron antes del corte no suenan. Lo tapan un «tic» de gota en cada corte y un golpe grave al empezar cada short.
- **Las tomas se eligen en la película compilada, no en el guion.** La v4 de *Agua pasada* había cambiado:
  - el prólogo («Siete expedientes… Siempre él», sin caras);
  - la traición (el motivo de Rosa pasa al epílogo);
  - el plan, que se queda en «A medianoche…»;
  - el símbolo del cambio, que pasa de la gabardina a la placa.

  Los tiempos se sacan del `DLG` de la página construida.
- **Vista previa en vertical (`?ap`):** la película entera, a su hora, en la página 9:16. Las capturas de la página original salen en 16:9 porque su escenario es 16:9, y no sirven para elegir encuadres verticales.
- **Una campaña necesita una idea que se repita y avance.** Aquí es la regla del río del episodio: el agua sube un poco en cada tarjeta (3 días → 2 → mañana → hoy) hasta rozar la raya roja. Lo demás también se repite:
  - el gancho, en la mitad de abajo, porque en vertical la caja de diálogo va arriba;
  - la etiqueta FINAL DE TEMPORADA con la cuenta, en la esquina de arriba;
  - el parpadeo negro en cada corte;
  - el mismo cierre de sonido (subida, golpe, neón que zumba y un acorde que se queda).
## Motor · el tope de 1080p que nunca se aplicó
- **El mismo `//` que en el arcade, pero en el reproductor del motor.** Al añadir el tope vertical, `resize` quedó así: `const k = …;   // tope: 1080p, también en vertical (1080×1920) w = Math.round(w * k); h = Math.round(h * k);`. El escalado era parte del comentario y nunca se ejecutaba. En una pantalla 4K, o con `devicePixelRatio` 2, el lienzo salía a resolución completa y cada cuadro costaba mucho más. Ni `node --check` ni el build lo ven, porque la sintaxis sigue siendo válida. Tampoco las capturas: solo cambia el coste, no la imagen. El arcade ya lo había sufrido en su propia `resize`, pero el arreglo no llegó al motor.
- **La regla:**
  - el comentario va al final de la última sentencia de la línea, o en su propia línea;
  - si tiene que ir en medio, como `/* … */`.
- **Cómo buscarlo:** `grep -rnE "; *// .*; " --include=*.js Claude-Hollywood` da los candidatos. Hay que mirarlos a mano, porque casi todos son comentarios con «;» en el texto. Lo que delata el fallo es código detrás del comentario: una asignación, una llamada o una llave.
- **Cada película construida lleva su propia copia del motor.** Arreglar `19_reproductor.js` no arregla `peliculas/*.html` ni los `dist/`. Reconstruirlas tampoco era buena idea: algunas `dist/` están desfasadas respecto al motor, y Cuac-fu habría cambiado 315 líneas. Se cambió solo la línea rota en las 43 copias y se comprobó cada una con Playwright.
- **Cómo comprobar el tope:** abrir la película en una ventana grande (2560 × 1440 con `deviceScaleFactor` 2) y leer `cv.width` y `cv.height`. Con el arreglo dan 1920 × 1080; en vertical, 1080 × 1920.


## ¿Truco o pato? (especial de la Noche de Ánimas, 13:32, la primera tras la temporada)
Hecha en modo asistido: propuesta, notas del director (la segunda Noche de Ánimas, porque la primera se jugó en *Archivos de A.G.U.A.*; Rosa se queda en la jaula, pero ayuda desde ella; el abrazo y el perdón; un tema por personaje en su primer plano) y luego producción.
- **La lista de módulos del juego sirve de base para una película con todo Almagre.** *Archivos de A.G.U.A.* ya concatena sin choques los decorados de toda la temporada. Copiar su `PRESTADOS` y su comprobación de nombres repetidos ahorró la búsqueda a mano. Aun así, `TIT` (los tiempos de los títulos) chocó con `graznar/src/30_insertos.js`: la comprobación lo cazó al primer build.
- **La Mansión Ulloa entra en una película por su ámbito.** Como en el juego, `tiembla-fermin/src/*` va dentro de `const ULLOA = (() => { … })()` con un adaptador propio (`truco-o-pato/ulloa/adaptador.js`: `salaFilm`, `mansionFilm`, `valsUlloa`) que solo exporta lo que la película necesita.
- **Encuadrar por la altura del personaje, no a ojo.** `cuTP(id, x, z, k)` saca la escala de `ALTO[id]` (k = 1: el personaje ocupa un tercio del alto) y pone la cámara a `d` cm. Antes, cada primer plano necesitaba tres pruebas. Lo que sigue fallando es lo que queda delante: una columna de A.L.M.A. (`AL.COLS`) tapaba a Beige, una estantería a Tarifa, un banco a Rosaura y un puesto a Severino. **Antes de colocar a alguien, mira qué hay entre él y su cámara.**
- **`cEnc` no vale con la cámara muy cerca y el decorado lejos.** En Brasa y Bruma el zoom salía a 0,24 y la cocina parecía una maqueta al fondo de una nave. Los decorados con cámara propia (la cocina usa `z: 0` y zoom 0,9) se encuadran con su cámara nativa, calculando `ty` para que los pies caigan donde quieres.
- **Un tinte `screen` en una escena de noche la vuelve lechosa.** Con niebla y halos encima, la plaza parecía vista a través de un cristal. De noche: niebla ≤ 0,25, sin `screen` global, y los halos de las bombillas de los puestos con radio y alfa bajos (los cerca de la cámara crecen con `PS`).
- **Para una escena íntima en una jaula, la cámara va dentro.** Con la cámara fuera, la malla se come el perdón y el abrazo. Con la cámara pasado el frente (`z > AL.CAGE.z0`) y a 60–70 cm, los dos personajes llenan el cuadro y la malla solo aparece a los lados.
- **Disfraces sin tocar los sprites:** sombreros de bruja, fedora de papel, cuernos, sábanas y capas se dibujan en pixel art encima de cada sprite, colocados con su caja real (`cajaTP` lee el contorno opaco una vez y lo guarda). Así cualquier personaje del elenco se disfraza con una línea.
- **Pipa y Tito de Pato de Oro:** la misma ficha con la paleta pasada a cartón dorado según la luz de cada color (`oroPalTP`), manteniendo el contorno y los ojos.
- **Opciones que no son booleanas:** `botones` con `lit: true` rompe el cuadro (espera una lista de botones). Mira la ficha antes de pasar una opción nueva.
- **Un tema por personaje en su primer plano funciona como montaje de equipo.** Quince primeros planos de 5 s, cada uno con su motivo de 4–5 s, sobre un lecho del tema de la noche en voz baja (sin melodía), leen como un desfile y no como quince cortes sueltos.
- **Verificado:** 0 errores en el barrido segundo a segundo (748 s); 5167 eventos de audio sin errores; entre −14,5 y −16,9 LUFS de día y en la fiesta, −17,2 a −18,6 en la Ribera, la jaula y la Junta (a propósito); unos 3 ms de mediana por cuadro en las escenas más cargadas (CPU, sin GPU).
### Segunda vuelta: las notas del director
- **El tono lo marca lo que acaba de pasar.** La primera versión era una fiesta alegre; el director la quiso más dura: Almagre acaba de estar a punto de perderlo todo y la fiesta es para distraerse. Teo y Rosa lloran (una lágrima en pixel art que baja por la mejilla, `lagrimaTP`) y Ramiro dice por fin lo que siente («Mi agencia era mentira. Y mi jefa... La echo de menos»). En una serie cálida, el episodio después de la gran crisis puede y debe doler.
- **El orden de las causas importa.** Rosa no puede estar cocinando antes de que nadie se lo pida: la primera versión le quitaba a Teo su gesto. Ahora está sola y triste, Teo dice «Mi segunda está en una jaula», le pide a Ramiro que se lo pregunte, y solo entonces Rosa se levanta. Revisa que cada acción tenga su causa en pantalla antes.
- **El sonido de ambiente, muy por debajo de la música.** Los lechos (gente, río, cocina, noche) se oían demasiado: van al 10 % de la primera mezcla (`AMB_TP`). Al bajar tanto el ambiente, la película queda entre −15 y −19 LUFS sin tocar la música.
- **Un personaje anda al revés si su `flip` no sigue a su movimiento.** En la plaza, Ramiro caminaba hacia la izquierda mirando a la derecha. Regla: `flip` es `true` cuando la x baja. Repásalo en cada desplazamiento.
- **Los decorados con escalera ocupan su sitio.** En el vestíbulo de la mansión, la escalera empieza en z 260 y ocupa el centro: quien está ahí la atraviesa. Y quien «sale» no puede ir hacia una pared: Ramiro sale hacia la puerta, que está detrás de la cámara (z baja), y se funde.
- **Las puertas que se abren de canto parecen varas.** Al abrir del todo, las hojas de la Mansión Ulloa quedaban casi de perfil; y las dos columnas interiores del pórtico, pegadas a la puerta, se leían como dos varas. Se quitaron solo en esta película con un parche de build (`PARCHES` en `truco-o-pato/build.py`, que exige encontrar el texto exactamente una vez), sin tocar *¡Tiembla, Fermín!*.
- **El motor: `jaula3D` con la puerta abierta dejaba los travesaños cruzando el hueco.** Ahora, con `door.open > 0`, los travesaños de ese lado se cortan en el hueco. Ninguna otra película abre esa puerta, así que no cambia nada más.
- **El horizonte de la ciudad, detrás de la plaza, parecía un esqueleto de cristal.** `CAX.skyline` está a 90 m y con transparencia; detrás del Ayuntamiento se leía como un edificio hueco. En la plaza se quita mientras se dibuja (`plazaSinHorizonteTP`), y se usan las fachadas del juego (el Teatro Principal y Brasa y Bruma con su rótulo).
- **De noche, la noche es azul.** A.L.M.A. de noche usa la farola de sodio (naranja), que se leía como luz de día. Para esta película se envuelve `almaSol` y se cambia a luz de luna mientras dura la escena (`NOCHE_AZUL_TP`).
- **Las cosas del agua no pueden quedar sobre el prado.** Las barquitas del río, con la cámara baja, caían en pantalla por debajo del borde de la orilla y parecían flotar en el pasto. Si el punto queda por debajo del borde del talud (`PJ(x, 0, ORI.BANK)`), no se dibuja: el talud lo tapa.
- **Un corro alrededor de alguien no se resuelve con primeros planos.** Con quince personas en la plaza, cada primer plano de un villano tenía a otro delante. Funcionó que cada uno se adelante hasta Rosa cuando le habla y vuelva al corro, con un plano a dos fijo.
- **Un disfraz no debe tapar la cara si el personaje tiene que emocionarse, ni parecerse a otro efecto.** Las vendas de momia de Teo le tapaban los ojos (y la lágrima); bajadas al cuerpo, las rayas horizontales se leían como las estelas de correr. Teo va de diablillo, con cuernos encima del gorro: un disfraz que se lee en la silueta y deja la cara libre.

- **Verificado (v2):** 0 errores en el barrido de 812 s; 5360 eventos de audio sin errores; de −15,1 a −16,9 LUFS en la mayoría de secciones, −17,2 en la jaula y −18,7 en la Junta (a propósito); el cartel, −14,7.

## Mapa de Almagre (el datapad de Ramiro)
- **El mundo se pinta una vez en un lienzo pequeño (640×360) y se amplía sin suavizado.** El zoom es solo el rectángulo de origen de `drawImage`; el píxel sigue siendo píxel a cualquier aumento.
- **Lo que tiene que leerse va en la pantalla, no en el mundo.** Nombres, chinchetas, Ramiro y las tuberías se dibujan en coordenadas de pantalla (`aPantalla`), con tamaño fijo; si se pintaran en el mundo crecerían con el zoom y taparían el mapa.
- **El terreno con `ImageData` y tramado de Bayer.** 230 000 `fillRect` de un píxel son lentos; un bucle sobre `ImageData` con una rejilla de Bayer 4×4 da los tonos de hierba, arena y mar en un instante y con aspecto de 16 bits.
- **La noche es una copia del día:** `multiply` con un azul y luego las ventanas, farolas y neones que se apuntaron al pintar (`luz(x, y)`). Se mezcla con `globalAlpha`, sin repintar nada.
- **Los rótulos de 3×5 se pisan con las ventanas** si la fachada se pinta después del letrero (pasó con HOTEL y MOLIENDA): primero las ventanas, luego la caja del rótulo, más ancha que el texto.
- **Las chinchetas cercanas se montan en el móvil.** Los nombres de los sitios solo salen siempre en pantallas anchas; en el móvil, al señalar uno. Separar los sitios de una zona pequeña al menos 12 px del mundo.
- **Un sitio fuera de la vista no se aprieta contra el borde:** las guaridas fuera de pantalla se saltan, porque pegadas al borde se pisaban unas con otras.
- **Un mapa web y el mapa de un juego pueden ser el mismo mundo.** *Archivos de A.G.U.A.* toma `mapa-almagre/src` en su propio ámbito (`DATAPAD`, como `ULLOA`), porque nombres como `ZONAS`, `GUARIDAS`, `TAPAS` o `clamp` ya existen en el juego. Solo salen las funciones de la lista; la pantalla web (`40_datapad.js`) se queda fuera.
- **En un mapa de juego, los nombres de las puertas se pisan.** En la calle hay cinco sitios en pocos píxeles: las zonas llevan siempre su nombre, y las puertas solo cuando están elegidas.
- **En una zona compartida, solo lo del motor.** `txt` (la letra pixel) es de los juegos, no de Escenarios: el rótulo de la cocina de Brasa y Bruma va con `fillText`, para que la zona sirva en cualquier película.
- **La bruma que cruza la pantalla va en su profundidad.** Pintada al final, una banda de niebla del mar pasaba por delante de la fachada; metida en la lista con la z del mar, queda detrás del restaurante.
- **Un decorado que el juego necesita cambiar se cambia con una opción, no con una copia.** El sótano inundado de *¡Tiembla, Fermín!* tiene que vaciarse en *Archivos de A.G.U.A.* (el desagüe del episodio 3): `drawSotano` aprendió `o.baja` (cuánto ha bajado el agua: los muros mojados, el suelo con charcos, seis peldaños más, los toneles que se posan) y `o.piano`, recortado en la línea del agua. Sin esas opciones, la película se dibuja igual que antes: se comprobó con el barrido de toda su línea de tiempo.
- **Todo el suelo, de la cámara al horizonte, tiene que tener quien lo pinte.** En el paseo de la Bruma, entre el borde de las tablas (z 1000) y la orilla (z 1500) no pintaba nadie: esa franja enseñaba lo que hubiera en el lienzo (negra después de un fundido, o un trozo del parque si se venía de allí) y se veía como una línea negra a media pantalla, a lo ancho. Ahora es el muelle de piedra (un degradado a todo lo ancho entre las dos profundidades, con su pretil y sus norays). Al hacer una zona, comprobar sus capturas llegando desde un fundido a negro: un hueco sin pintar sale negro y no engaña.
- **Una película reutilizada puede dejar un interruptor, nunca una copia.** El juego enseña el amanecer de *¡Tiembla, Fermín!* también cuando el piano ya salió del agua (la ruta seca), y la película lo dibujaba en el sótano. En vez de copiar la escena, `extRoomsDawn` mira un `PELI_OPT` opcional (`pianoSot: false`) que define quien la reutiliza; sin él, la película es la de siempre. Así el arreglo vive aquí y llega al juego con `traer.py`.

## ¡Protesto! (episodio 23, 11:58: el primer juicio de Almagre)
Hecha en modo asistido: propuesta, dos rondas de notas del director (Rosa no vuelve todavía a la cocina; el fiscal quiere que Rosa huya; el alegato de Ramiro sobre la empresa y la conciencia; los celos de Valeria, de broma) y luego producción.
- **El guion hablado, con su propio generador.** `protesto/dialogos.py` coloca cada línea según lo que tarda en escribirse (el mismo cálculo que `dlgPrep`: letras por segundo del ánimo y pausas en comas, puntos y puntos suspensivos) y escribe `src/06_dialogos.js` con las escenas `Q*` = `{A, END, marcas}`. Las escenas solo leen marcas (`QPRT.pA`, `QVER.noculpable`), así que cambiar una frase no descuadra ningún plano. Con 232 líneas, ajustar los tiempos a mano habría sido imposible.
- **Una sala con plano y contraplano.** La cámara no gira, así que la sala de plenos tiene dos lados: `drawSalaPR` (desde el público hacia la jueza) y `drawGaleriaPR` (desde el estrado hacia el público). El público solo se ve de cara en el contraplano, y entero. Las siluetas oscuras de espaldas en primer plano de los generales se quitaron por nota del director: parecían pieles genéricas, no vecinos (y una acabó delante de un primer plano de Témpano). Si el público importa, se le enseña de verdad.
- **El público se sienta en el banco, no detrás.** Con la persona de pie detrás del banco, el respaldo y la barandilla la tapaban, y la barandilla en primer plano leía como una cárcel. Ahora el respaldo va detrás de quien se sienta (y = 42) y la barandilla no se dibuja en el contraplano.
- **Mide la altura real del sprite antes de esconderlo detrás de un mueble.** `ALTO` es la altura de encuadre, no la del dibujo: una mesa de 80 cm tapaba a Teo entero. `elencoCanvas(id).height * ELENCO[id].cell` da la altura de verdad. Al final los abogados van **delante** de sus mesas, con la mesa detrás, y cada testigo sube de pie a una sillita (`sillitaPR`, altura en `SP.TESTIGO_Y`): con la barandilla del estrado delante, sin ella no se les veía.
- **Lo que se ve por una puerta abierta va después de la lista.** Rosa y Ramiro al fondo de la puerta de A.L.M.A. no salían: la fachada de `drawAlmaFuera` se pintaba encima, y había que dibujarlos en `o.fx`. Al final el director prefirió la puerta cerrada mientras Teo y Valeria cotillean: el secreto queda dentro.
- **A.L.M.A. por dentro sigue teniendo trampas para la cámara:** la columna de `AL.COLS` en x = 380 y el paragüero de (300, 1060) taparon dos primeros planos. Para la jaula, la cámara dentro (`d: 62`), como en *¿Truco o pato?*.
- **Un marcador de tensión dentro del mundo.** La jueza es una báscula y su aguja, el fiel, se mueve con claves (`FIEL_K`, de −1 acusación a 1 defensa) y tiembla cuando la sala estalla. En los planos generales queda pequeña, así que una esfera grande en la esquina (`fielInsertoPR`) repite la aguja en los momentos clave y a pantalla completa en el veredicto.
- **El género sin la franquicia:** bocadillos de pinchos que tiemblan, líneas de velocidad, el corte de «momento clave» (fondo de color, el personaje en grande y el bocadillo), las pruebas que entran con su sello. Diseños propios (una báscula de correos y una trituradora con el flequillo de tiras de papel), nombres propios y música propia.
- **Las protestas tienen que escalar.** Antes del grito de Ramiro fallan dos: la de Teo (pequeña, desafinada, se desinfla) y la de Valeria (correcta pero bajita, «admitida a medias»). Con un segundo y medio de silencio total delante, el bocadillo a pantalla completa pega mucho más. La marcha del alegato gana un instrumento con cada prueba.
- **El que no habla, alega.** Ramiro dice «Cuac» en toda la temporada. Su alegato (dos minutos) se sostiene porque está sembrado: el artículo primero y el doce de la Carta se leen en el acto I, la carta del presupuesto viene de *Agua pasada*, la caja de Botones se etiqueta «NO IMPORTANTE» en el acto II y la nota del coche del fiscal aparece la noche anterior.
- **Herramientas del contenedor:** aquí no había Playwright para Python, pero sí para Node (`require('playwright')`). Las capturas y la medida de LUFS se hicieron con Node y `ffmpeg -af ebur128`. El reproductor avisa de que está listo con `window.__ready` (no con el título de la página).
- **Verificado:** 0 errores en el barrido segundo a segundo (718 s); 5238 eventos de audio sin errores; de −14,6 a −16,3 LUFS en el día y el juicio, de −17,0 a −18,8 en la noche, la lluvia, la Junta y el epílogo (a propósito; el amanecer salió a −20,6 y se subió con el tema de Rosa); de 10 a 14 ms de mediana por cuadro (CPU, sin GPU).
- **Una marcha que crece no se reinicia en cada sección (nota del director).** El alegato llamaba a `theme()` una vez por prueba (y dos tramos se solapaban): la melodía volvía a empezar en cada prueba y sonaba encima de sí misma. Ahora `marchaAlegatoPR` es una sola marcha en fase desde «Primero», que pide sus capas compás a compás (`capas(t)`) y calla los compases de un hueco sin reiniciar. Lo mismo con el tema de Rosa del epílogo: de un tirón, sin notas sueltas encima.
- **El fondo de una ventana va lejos y grande.** Un plano de «fuera» a 2,4 m de la pared, del tamaño justo de la ventana, se veía como edificios gigantes pegados al cristal y asomaba por donde la pared no llegaba (la sala empezaba delante de la cámara). Ahora es un solo plano a 20 m (70 × 29 m) que solo asoma por los huecos, y las paredes empiezan detrás de la cámara (`SP.ZF`, `GP.ZF`).
- **Antes de dibujar una ficha en pantalla, trasládate al centro.** La prueba B (el abanico de cartas) se dibujaba en el origen de la pantalla: salía en la esquina superior izquierda.
- **Una prueba tiene que costar algo (nota del director).** En la primera versión las cuatro pruebas llegaban en la caja de Botones, sin esfuerzo. Ahora la caja trae una nota sin copias y Ramiro bucea en el cuartel de A.G.U.A., inundado desde *Agua pasada*, para sacarlas del cajón de Rosa (las cartas de Rejilla venían plastificadas). Se reutilizaron enteros el cuartel inundado (`cuartelV2` con `lv` hasta el techo, `aguaDentro`, `mesaRosa`) y la laguna de noche (`drawLaguna` con `heads`), más una orilla de barro en primer plano. El cuartel necesita `cuartelPaint()` (la pantalla de misión, de *Licencia para graznar*) además de `valvulasPaint()`.

## De molde (episodio 24, 8:35: la imprenta de Almagre)
Hecha en modo asistido: propuesta, una ronda de notas del director (agridulce; Cícero quiere hablar y se calla porque cree que lo harán con Sinergia; los hijos, solo por videollamada; Ramiro, cameo corto y quemado; la Calle de Molde) y producción. Reutiliza la estructura de *¡Protesto!*: `dialogos.py` coloca las líneas y escribe las marcas, y las escenas solo leen marcas.
- **Un decorado a escala humana con el elenco pequeño.** La imprenta se pintó a escala de persona (mesa de 90, prensa de 4 m) y el elenco mide 50–120: Cícero quedaba a la altura de la mesa. En lugar de rehacer el decorado, ahí dentro el elenco va a ×1,6 con `pxDraw(..., { k })` (`vecIM`, con su sombra a la misma escala, y `cuIM` para encuadrar por la altura escalada). El Barón no tiene `k` en `baronDraw`: se copió en `baronIM`. Regla: si un decorado nuevo sale grande, escala a los personajes **en ese decorado** y encuádralos con su altura escalada; no toques el elenco.
- **El texto al revés a propósito.** El catálogo de errores avisa de los sprites reflejados con texto al revés; aquí era la regla de la película. Para que se lea como espejo y no como fallo: el cristal del escaparate se pinta con `scale(-1, 1)` y **se ve siempre desde dentro**, y en el componedor cada letra va en espejo **y la línea de derecha a izquierda** (pegada al tope). Solo así el papel de debajo, al derecho, se lee como su reflejo. La letra mal puesta (al derecho) se marca en rojo: si no, nadie ve el error de Fermín.
- **Cambiar un decorado prestado sin copiarlo: cambia lo global y devuélvelo en `finally`.** La presa de *Agua pasada* solo existía con tormenta: `cieloTormenta` se sustituye por el cielo del atardecer (o del alba) mientras se dibuja la escena. Lo mismo para la plaza sin luz (`PZ.LAMPS` se vacía y las farolas se pintan apagadas a mano), la calle Almagre sin sus vecinos de pie (`STANDERS.splice`) y el autobús de otra línea (`SSX.busL` con otro rótulo). Siempre con `try { … } finally { restaurar }`: si una escena lanza un error, la siguiente no hereda el cambio.
- **Muchas velas suman una mancha.** Diez velas con `LGT` de 260 u en el pretil de la fuente, o tres en la mesa delante de un primer plano, hacían un borrón naranja. El radio de una luz pequeña se limita en píxeles (`Math.min(320 * s, 260)`) y el alfa se divide por el zoom; en la plaza las velas van a un tercio.
- **El rótulo de hora y la primera caja de diálogo se pisan.** El rótulo dura 3 s arriba a la izquierda y la caja sale arriba cuando el que habla está abajo. Tras cada `R(...)` deja una pausa de 2,6–2,8 s antes de la primera línea.
- **Una marca de pausa marca su inicio.** `P(3.6, 'bus')` pone `bus` donde empieza la pausa; el autobús tiene que llegar de `bus` a `bus + 3`, no antes. Con la llegada calculada hasta `bus − 0,2` el autobús aparecía de golpe en medio segundo.
- **Antes de un primer plano, mira qué hay entre la cámara y el sujeto (otra vez).** En la plaza, un banco a z 760 tapaba a Severino y Teo salía gigante en primer término. Para cada primer plano: `cz = z − d`; nadie del público ni del mobiliario entre `cz` y `z` cerca de su x. El público de las escenas con primeros planos se pone a un lado y al fondo.
- **Un plano de playa con la cámara baja se queda en el paseo.** La barandilla y las tablas del paseo (en y −40, delante) tapan la arena: para ver a alguien solo en la orilla, cámara alta (cy −360) mirando hacia abajo.
- **El tema del protagonista con la utilería de percusión.** El vals de Cícero lleva el clic de los tipos de plomo en el segundo y tercer tiempo, y en la noche del apagón la cadena de letras de mano en mano es el ritmo. En lo agridulce, un clic por letra que vuelve a su cajetín, sin música encima. El sonido del oficio dice más que una melodía nueva.
- **Segunda ronda (notas del director tras ver la v1, 10:15):**
  - **Sin `interiorAtlas` en la carga, todas las ventanas salen vacías** y la calle parece abandonada. Ya estaba escrito para el juego y volvió a pasar en una película: Villapliego, la Calle de Molde y la plaza no tenían interiores. Toda película con fachadas del motor llama a `interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))` en su `load`.
  - **La calle Almagre de hoy es la avenida de *Frecuencia Medialuna*,** no los cartones de *Entre el Vapor y el Bit*: `drawCalle(t, { ...avenida(t, { night }) })` con `hotelPaint()` y `ciudadPaint()` en la carga. Ojo: la avenida solo tiene fachadas a los lados del hotel (`HX ± 4600`); fuera de ese tramo no hay edificios. Las escenas de la calle van entre x 6500 y 15700.
  - **Una calle en obras corta el tráfico:** los coches de `LANES` atravesaban la zanja y las vallas. Se vacían sus listas mientras se dibuja (y se devuelven en `finally`), como `STANDERS`.
  - **Para que una calle viva no se sienta vacía,** además de interiores: paseantes en función de t (posición = `x0 + dir·v·t` en módulo), una terraza con dos vecinos que hablan, palomas que picotean y un gato que mueve la cola. Con la plaza y las calles del juego, todo esto cuesta muy poco.
  - **La plaza del juego trae Brasa y Bruma,** que en la serie está en el paseo de la playa: `plazaRadioMO` rehace las dos fachadas como `plazaJuegoTP`, pero en lugar de Brasa y Bruma pone el estudio de Radio Medialuna.
  - **Las olas de la playa compartida eran rayas.** Sin tocar la zona: series de olas en `o.items` (cara con degradado, cresta, labio y rociada antes de romper, manto de espuma con agujeros después) y una puntilla en la orilla. Con la cámara a ras de la arena (cy −75, en la orilla) se ven; con la cámara en el paseo, la perspectiva las aplasta en una línea.
  - **El vestíbulo del Medialuna choca con el de *Planta 99*** (`vestibuloPaint`): va en un ámbito propio con `ENCAPSULADOS` y una función puente `lobbyDecor` para `drawHotel`.
  - **El estudio nuevo de la radio es la cabina de *Frecuencia Medialuna* con otra vista:** se cambia `CBX.view` por una textura de la plaza mientras se dibuja.
  - **Un final agridulce y dulce a la vez:** la nota baja (deshacer la línea para los hijos, el móvil que no suena) se queda, y la llamada a la puerta llega justo después; el «En Almagre nadie se queda en la calle» del bordado de Doña Paz (de *Frecuencia Medialuna*) cierra el arco del pueblo sin borrar el del padre.
- **Un short hecho para el móvil, no recortado** (`de-molde-short/`, 0:43, `FILM.vertical = true`): reutiliza los módulos de la película desde su `build.py` (sin sus escenas) y compone para 9:16. Lo que se lee de cerca se mide por el ancho (`W / 562`, y el componedor con `tw` calculado para que quepa la palabra). El gancho, en los dos primeros segundos, es la regla de la película dicha como pregunta: el titular AL REVÉS en espejo, que se da la vuelta.
- **Verificado (v1):** 0 errores en el barrido segundo a segundo (515 s); 2910 eventos de audio sin errores; de −14,5 a −16,8 LUFS por secciones, −17,1 en el reparto nocturno, −18,5 en lo agridulce y −17,7 en la Junta (a propósito); 3,1 ms de mediana y 28 ms de p95 por cuadro (CPU, sin GPU, 960×540). **v2:** 0 errores en 615 s; 3650 eventos; de −14,2 a −16,8 LUFS (lo agridulce, −18,5; la Junta, −17,3); 4,7 ms de mediana. El short: 0 errores, 277 eventos, −15,4 LUFS.

## Gotea otro día (episodio 25, Ramiro 8, 6:31: el Eco falso y la Gota espía)
Hecha en modo asistido (propuesta, una ronda de preguntas, «dale») y reutilizando casi entera *De molde*: su `build.py` toma `de-molde/src` sin su guion ni su montaje (`sin=('06_dialogos.js', '70_pelicula.js')`) y le suma lo suyo. Las escenas de la otra película se quedan dentro sin hacer nada: solo leen sus marcas al llamarlas, y nadie las llama.
- **Un archivo prestado que trae código de su película no se puede incluir entero.** El reparto de *¡Protesto!* define a Trizas y también el fiel de la báscula, que lee las marcas de aquel juicio al cargar (`FIEL_K = [[QSE1.A, …]]`): `ReferenceError`. Se copia solo el bloque del personaje (`ELENCO.trizas = {…}`) a un archivo propio, con una nota de dónde sale.
- **Una regla de mundo tiene que ser coherente con el clímax antes de escribir una línea.** El plan decía «la g de Cícero tiene el rabito mellado»; pero si la suya también lo tuviera, la regla de Lola («si la g tiene el rabito roto, es de Sinergia») no serviría para nada. Las letras de Almagre son nuevas y perfectas; la mellada se quedó en Villapliego. Una frase de diferencia en el acto I salva el acto III.
- **El guion hablado mide la película de verdad.** La propuesta prometía unos 12 minutos; con el guion escrito salían 4:36. Se añadieron escenas que hacen trabajo (la mañana normal que enseña la regla, el pánico, la vigilancia de madrugada que ata a los hijos con el falso) en lugar de estirar silencios: 6:31. Mejor prometer la duración después de pasar `dialogos.py`.
- **Una revelación pequeña necesita su plano a medida.** La Gota espía mide 57 cm y está dentro de un cubo de 46: el plano del cubo va a escala 3,2 y a ras de suelo, y la gota sube recortada por el borde del cubo (`clip` hasta la altura del borde en pantalla). Empieza escondida entera (pies a −60) y sale hasta quedar encima.
- **Una pelea de comedia, no de recreativa:** un golpe cada ~0,9 s con su onomatopeya grande (`onomaGO`, que crece, tiembla y se va), la víctima sale en arco con giro (`rot` de `pxDraw`) y la cámara se queda en un general. Con un «¡FUERA DE ALMAGRE!» al final basta.
- **La copistería de Sinergia necesita a Rejilla pintada** (`rejillaFSPaint()` antes de `copisteriaPaint()`): su ventanal dibuja la ciudad (`SSX.far`, `SSX.mid`) y sin ella revienta en el primer cuadro.
- **Verificado:** 0 errores en el barrido segundo a segundo (392 s); 2457 eventos de audio sin errores; de −13,9 a −16,5 LUFS en el día, de −17,3 a −18,3 en la noche y la Junta (a propósito). El short: 0 errores, 243 eventos, −14,9 LUFS.

## El pato que me amó (episodio 26, Ramiro 9, 11:13: la centralita que cruzaba las líneas)
Hecha en modo auto con un solo encargo («resolvamos el triángulo; sorpréndeme») y la estructura de *Gotea otro día*: `build.py` toma `de-molde/src` sin su guion ni su montaje, el A.L.M.A. de *¡Protesto!*, las cosas de *Gotea otro día* (el coche de Headline & Cover, las onomatopeyas) y lo suyo. El guion hablado se escribió entero en `dialogos.py` antes de la primera línea de código: 164 líneas, 9:58.
- **Un triángulo se resuelve con un caso, no con un discurso.** El villano (una centralita jubilada que cruza las líneas) convierte la cena de Teo y Valeria en el malentendido que el público llevaba tres películas esperando, y así cada beat sentimental es también un beat de trama: la invitación cruzada, la radio, la nota del coche, la deducción de Lina. El que casi nunca habla solo habla cuando se le quita la opción del teléfono («Por teléfono no le entiendo, Lagos»): la regla del mundo obliga a la declaración.
- **Al tercero del triángulo se le da la acción, no el consuelo.** Lina deduce el cruce, arranca el cordón, pide la línea correcta y corrige el titular en antena con su nombre. Su «Yo lo sabía. Que era ella. Corra» honra lo sembrado desde *¡Protesto!* sin humillarla. Y la llamada de Fermín del final no se oye (como el secreto de Teo): se ve la tarjeta.
- **La patada que no llega.** Por primera vez el villano no recibe el cuac-fu: Ramiro levanta la pata y Lina lo para; quien la redime es Rosa, con lo que a ella la salvó (la puerta abierta en vez de la jaula). Es lo que hace que Rosa «se lo gane» y vuelva a la cocina. En una serie con fórmula, romper la fórmula una vez es la sorpresa.
- **La fuente pixel no tiene «…».** Las cajas mostraban «?Me alegro». En el guion hablado los puntos suspensivos van como `...` (tres puntos); `dialogos.py` los contaba como pausa larga y al cambiarlos la película se acortó ocho segundos: los tiempos se recalculan solos, pero las capturas hechas antes ya no caen donde uno cree.
- **Un fundido de corte dentro de una escena no es `1 − seg(t, c − .2, c)`:** esa expresión vale 1 (negro) durante toda la escena antes del corte. Para un corte en `c` se usa un pulso (`corteFade(t, c, d) = t > c − d && t < c + d ? 1 − |t − c| / d : 0`) y se juntan con `Math.max`. Tres escenas con intercalados (la radio, la carrera y el epílogo) salieron en negro en la primera hoja por esto.
- **Lo que se lleva en la mano se mide con la caja real del sprite** (`coronaTP`): un auricular de 14 celdas tapaba entera a Lina, que mide 14 celdas. A 7 celdas y al 52 % del ancho queda en la mano.
- **`cEnc(x, z, ps, …)`: `ps` es píxeles por centímetro en la pantalla de 1000 unidades.** Con `ps` 1,5 un pato de 46 cm ocupa un 7 % del alto; para un plano medio se usa `cuTP` (k 0,75…1,25), también en la calle y en la plaza de noche. Las hojas de contacto reducidas engañan: antes de tocar una cámara, mira el fotograma a tamaño real.
- **La terraza de Brasa y Bruma tiene su hueco negro.** Entre el paseo (z ≤ 1000) y la tarima (z ≥ 1080) no hay nada pintado: con la cámara en z 850 mirando a la terraza salía una banda negra abajo. Cámaras desde z ≤ 650 (`cuTP` con `d` 500) y nadie sentado detrás de una mesa (z de las mesas 1190…1300; los personajes en 1150).
- **A.L.M.A. tiene trampas distintas de día y de noche:** de día las mesas plegables (T2 en (−440, 800)) tapan a quien habla con Rosa desde fuera de la jaula (`tables: false` al atardecer, se las imaginamos plegadas); de noche la mesa de la máquina de escribir (560, 700) queda delante del rincón de la centralita, y resulta que le va bien: parece la mesa de una telefonista.
- **Un sprite nuevo con pilotos por ojos** (Doña Clavija) se lee a cualquier tamaño si los ojos son redondos y de color y la boca es una rendija; la funda gris con los dos pilotos encendidos a través (`tapada`) sirve de presentación en dos escenas sin más dibujo.
- **El timbre de baquelita:** dos campanillas (1980 y 2420 Hz, senos con caída) a veinte golpes por segundo durante un segundo, dos veces; con un lecho de ruido en banda de 2200 Hz muy bajo suena a metal y no a pitido. El «tono de línea» (350 + 440 Hz) de fondo del tema de la centralita la identifica sin verla.
- **Notas del director (segunda vuelta).** Cuatro fallos que las hojas de contacto reducidas no enseñaron y la reproducción real sí:
  - **La franja negra de la terraza ya tenía arreglo en otra rama.** El muelle de piedra entre las tablas del paseo y el mar (`60_bruma.js` de la rama del paseo de la Bruma) pinta justo la franja que salía negra; se importó el archivo entero en lugar de parchear la cámara. Antes de tapar un hueco de un decorado compartido con un encuadre, mira si otra rama ya lo pintó.
  - **Un decorado con opciones por hora esconde cosas de noche.** `drawAlma` solo dibuja las mesas plegables de día; el teléfono que puse sobre T1 se quedó flotando de noche. Lo que se apoya en un mueble opcional necesita el mueble en todas las escenas (`tables: true`) o una base propia.
  - **Los tramos de una calle tienen límites.** La avenida solo tiene fachadas entre x 6500 y 15700: una carrera que empieza en 6900 enseña el borde con la cámara pegada. Y la plaza termina en x ±4600: un coche que espera en 3600 y huye hacia +x sale del mundo. Lo que se mueve se planifica dentro del tramo pintado, y mejor hacia el centro.
  - **La cita (escena nueva):** el traje de gala de Ramiro es el pingüino de *Al servicio secreto del estanque* con su propia cabeza (`ELENCO.ramiroGala = { ...pinguino, pal: { ...pinguino.pal, G, g de Ramiro } }`): un sprite nuevo en dos líneas, porque el pingüino ya era Ramiro recoloreado. Rosa se ríe con un `~` sobre la cabeza y un temblor de 4 cm.
- **La terraza de Brasa y Bruma se pinta entera a una sola profundidad** (`put(BRU.TER.z0, …)`: tarima, barandilla del mar, postes, mesas y farolillos). Quien está de pie sobre ella (z 1150) queda detrás de todo eso aunque la barandilla esté a z 1420: la lista ordena por la z de la llamada, no por la del dibujo. Los personajes de la terraza se registran con `zs: BRU.TER.z0 − 1` (su posición real no cambia) y así se dibujan después de la terraza y delante de la barandilla.
- **Un sprite derivado hereda las manchas del original.** El pingüino de *Al servicio secreto del estanque* pinta dos píxeles blancos junto al ojo (la cara del pingüino); con la cabeza de pato se leían como un ojo de más. El traje de gala vuelve a partir del cuadro de Ramiro y solo cambia la paleta del cuerpo y la pajarita.
- **El que no habla puede hablar una vez, si lo dice el guion.** La declaración de Ramiro («La quiero mucho. Muchísimo») funciona porque la película la prepara: «cuac» como regla rota por teléfono, y aquí «esta la he ensayado toda la tarde en el estanque». Un personaje seco se permite un minuto sentimental si se paga en la misma escena (los patitos, el sombrero, Rosa que le manda sentarse).
- **Los patitos son los sobrinos de Ramiro** (los hijos de su hermana, la de la floristería; él los cuida y les enseña), como en *Archivos de A.G.U.A.*: la película lo dice en la cita. Lo que fija el juego vale para la serie.
- **Verificado (v3):** 0 errores en el barrido segundo a segundo (665 s); 3672 eventos de audio sin errores; la cita a −16,3 LUFS;
- **Verificado (v2):** 0 errores en el barrido segundo a segundo (636 s); 3450 eventos de audio sin errores; de −14,7 a −17,5 LUFS por secciones, −17,9 en la Junta y −18,4 en la madrugada de A.L.M.A. (a propósito); medianas de 1,5 a 27 ms por cuadro (CPU, sin GPU, 1280 × 720) salvo la plaza mojada de noche, 43 ms (los siete charcos con reflejo y la lluvia; en GPU no se nota).

## Los Expedientes de Ramiro Lagos (ocho shorts verticales para promocionar la serie, uno por villano)
- **Una serie de shorts necesita tres cosas que se repitan y una que avance.** Se repiten el gancho de dos líneas en los tres primeros segundos, la etiqueta `EXPEDIENTE Nº N` y la tarjeta del archivo con la pregunta para comentarios y Monsieur Botones como botón de suscribirse («Solo uno. Ding», de la presentación del canal). Avanza el cajón del archivo: una carpeta más en cada short, todas con el sello de la gota, que solo se explica en el octavo. Cada objetivo tiene su pieza: la retención la lleva el gancho y el clímax cortado antes de resolverse; la interacción, una pregunta de confesión cotidiana («¿tú también te secas en los pantalones?») que se contesta con una palabra; las suscripciones, la numeración y el «próximo expediente».
- **Una capa común y un archivo de datos por película.** `expedientes/build.py` concatena cada película entera (sus mismas partes, leyendo `PRESTADOS` de su `build.py` con `exec` como hacía la campaña) y, encima, `casos/<película>.js` (tomas y textos) y `src/80_expedientes.js` (todo lo demás). Así ocho shorts de siete películas son siete HTML con un solo módulo de dibujo, y un montador que solo toca datos no puede romper la capa. Lo que la capa no prevé se anota y se resuelve en los datos (`fit`, `fade`, `chipY`), no con una copia del módulo.
- **Las tomas se eligen en la película compilada, no en el guion de la serie ni en el de la película.** Los minutos de los guiones no cuadran con los `DLG` reales (en *El Pato de Oro*, «6:50–7:05» era 401–404). `pruebas/vertical.js --dlg` lista capítulos y diálogos con inicio, fin y quién habla; cada toma empieza 0,3 s antes de la primera frase y acaba 0,2–0,4 s después de la última, y se comprueba en la captura que la caja ya terminó de escribirse.
- **Lo que va encima de un plano encajado en 16:9 se dibuja fuera de `FILM.draw`.** Con `vertFitDraw` todo lo pintado dentro de `FILM.draw` queda metido en la franja central; la etiqueta, el gancho y los parpadeos van en un envoltorio de `drawFrame`, después del reencuadre. Y como el motor busca el capítulo «Títulos» a la hora del short, la capa traduce `FILM.vertFit` y los títulos de la película a la línea de tiempo del montaje.
- **`fit: true` con una caja de diálogo deja una banda oscura en el fondo difuminado:** el difuminado sale del fotograma entero, caja incluida. Sirve para insertos sin diálogo (el botón de NO PULSAR); con diálogo, mejor dejar que el motor reencuadre o elegir otro momento.
- **`pxBlit` llama a `T0()` al final:** cualquier ayudante en coordenadas de pantalla que lo use pierde la transformación para lo que dibuje después (pasó con el sello de la tarjeta). `pxText` no tiene «º»: se dibuja a mano.
- **El gancho tapa lo que esté a 0,64·H.** Al Barón que baja y a la estatua del Pato de Oro los tapó un rato. Empezar la toma un segundo antes (que el personaje entre desde arriba) lo salva en parte; un `hookY` por expediente sería lo limpio. Y una línea de gancho de más de 18 letras encoge la letra: mejor tres líneas cortas que dos largas (el 3 va en tres).
- **La etiqueta en una película que ya es vertical** (*Planta 99*) choca con sus propios rótulos (`PLANTA 99 · n/4`, la caja de diálogo hasta 0,28·H y las onomatopeyas a 0,3·H). Quedó a 0,365·H: no tapa textos, roza la gorra de Botones. Los «CONTINUARÁ» de la película se evitan cortando antes.
- **Lo que no cabe en 46 s se decide por regla, no por gusto:** se protegen el gancho, la regla del mundo y el corte del clímax; se recorta primero el espectáculo sin frase (la bajada en trineo, la persecución), después las frases repetidas. Cinco de los ocho tuvieron que dejar fuera algo del guion.
- **Dos fallos del motor encontrados de paso, sin arreglar aquí:** la persecución de *Al servicio secreto del estanque* revienta si es el primer cuadro que se dibuja (`laderaDraw` → `motoNieve` → `LGT` sin `lightsBegin()` previo: `createRadialGradient` sobre `null`), así que ningún clip puede abrir en 406–470; y en el duelo del tejado de *Desde Rejilla*, el tope `VERT_ALTO = 90` impide alejarse lo bastante cuando los dos patos se separan y uno queda cortado por el borde un instante.
- **`--cap` enseña el encuadre tras medio segundo de calentamiento, no el suavizado de reproducción.** Para juzgar una pelea en vertical hay que reproducir seguido (`drawFrame` a 60 Hz) o renderizar el tramo.
- **Seis montadores a la vez necesitan carpetas propias en el scratchpad** (se pisaron los `hoja.py` y las capturas de `ap/`). Las capturas van a `dist/capturas/<película>/`.
- **Renderizar aquí sí se pudo:** con `--chrome /opt/pw-browsers/chromium-1243/chrome-linux64/chrome` y dos tramos, un short de 45 s a 1080×1920 sale en 2–3,5 min (17–31 MB). Los MP4 no van al repositorio.
- **Verificado:** barridos cada 0,25 s de los ocho expedientes sin errores; pruebas de audio sin errores (228–571 eventos por película); hojas de contacto y tarjetas a 1080×1920 revisadas una a una; duraciones de 43,4 a 46,0 s.

## Capitán Niebla (octava de Ramiro Lagos, la primera de A.L.M.A., 11:12)
Caso de la semana clásico en modo asistido: escaleta acordada con el director (villano nuevo, investigación, trampa, pelea, patada, se vuelve bueno). Primer villano que no viene de Sinergia: la sirena de niebla del puerto viejo.
- **Niebla con profundidad, en la lista.** Velos de textura de niebla puestos con `put` a varias z (`nieblaCapasCN`): lo lejano queda detrás de más velos y se borra más; lo cercano queda limpio. Un velo a pantalla completa encima de todo (lo de siempre) no distingue un farol a 30 m de un personaje a 3 m.
- **De noche, el velo azul claro y la niebla casi blanca.** La niebla va dentro de la lista y luego se multiplica por el azul de la noche: niebla × azul = azul claro luminoso. Con un velo muy oscuro (40, 50, 96) la niebla salía negra y no hay forma de aclararla (haría falta un color > 255). Con (84, 96, 146) y niebla (214, 220, 232) se lee como noche con bruma y los personajes cercanos quedan a la luz de la luna. Una bruma `screen` después del velo solo en el cielo, nunca a la altura del horizonte: en un plano lateral el horizonte cruza a los personajes y los lava.
- **Claros en la niebla sin búfer:** recortar el velo con `clip('evenodd')` (rectángulo + óvalos) en tres pasadas de un tercio con radios crecientes da el borde blando. El intento con el búfer `FX` dejaba la niebla en blanco. Aun así, un pasillo de claros visto de lejos se lee mal: para el aire del Barón funcionó mejor bajar la niebla entera y empujar bancos de niebla en la dirección del chorro.
- **Una silueta de niebla necesita un núcleo.** Solo con manchas radiales se pierde contra la niebla; un trapecio en tres pasadas desplazadas (el abrigo), la gorra con borde nítido y los ojos en `LGF` (atraviesan los velos) la hacen legible. Color bastante más oscuro que la niebla de alrededor (34, 38, 58 sobre azul claro).
- **La cámara no gira, así que un muelle que entra en el mar no se puede recorrer de lado.** El muelle de la playa corre hacia +z: los personajes solo podrían «alejarse». El muelle viejo se hizo a lo largo de la orilla (en x), mar adentro, con una pasarela; el de la playa se apaga con un `PARCHES` de build (`PYX.sinMuelle`). Ahora `build.py` aplica los parches a todos los módulos, no solo a los encapsulados.
- **Lo que está delante de la cámara en cada zona compartida:** en la plaza, la fuente (z 1000, r 230, con chorros que salen más) y los bancos de z 1300 tapan cualquier cámara que pase cerca del eje; en la calle, los parquímetros y bocas de incendio de z ≈ 300 salen enormes y desenfocados si la cámara está detrás (`cuTP` con `d` ≤ 230); en A.L.M.A., la mesa T1, las cajas del laboratorio y la T2. Hubo que mover gente y cámaras en casi todas las escenas: **antes de poner a alguien, mira la planta y lo que queda entre él y su cámara** (ya estaba escrito; se volvió a pagar).
- **Los ánimos de voz viven en el reparto de cada película.** `bajito`, `miedo`, `lento`, `grito` son de «¿Truco o pato?»: al tomar prestadas sus ayudas sin su reparto, `dlgPrep` falla al cargar («Cannot read properties of undefined (reading 'every')») y la película se queda en «Afinando los bleeps…».
- **Para el prólogo con miedo, sin caras:** la voz del Capitán en la niebla va sin retrato (`face: false`) y con un ánimo propio (`niebla`: grave, lento, sierra).
- **Verificado:** barrido segundo a segundo sin errores (672 s); 4327 eventos de audio sin errores; entre −14,5 y −16,9 LUFS por tramos de día, −17 a −19,4 en la noche, el muelle y el motivo (a propósito); mediana por cuadro de 2–8 ms en casi todo y ~110 ms en la plaza de noche con niebla (CPU sin GPU, 720p).

## Risas (22 clips verticales de momentos graciosos, solo para Shorts, Reels y TikTok)
Una serie de clips sin motor nuevo: veintidós tramos de catorce películas en `herramientas/clips.json` (`"serie": "risas"`), renderizados con `clips.py --serie risas`. Un solo objetivo, hacer reír; ni promoción, ni intriga, ni horizontal.
- **Un clip de risa se elige por la réplica, no por la escena.** Cada uno abre en la frase que plantea el chiste y cierra en la que lo remata («¿Y el resto del continente?» · «Interior»; «¡¿Quién pulsa un botón que dice NO PULSAR?!» · «Un pato»). Lo que viene después (la reacción larga, el plan, la carrera) se queda fuera aunque sea bueno: en un short el silencio tras el remate es el usuario pasando al siguiente.
- **Lo que necesita la serie para hacer gracia no entra.** «Barón: solo se enciende cuando te vas» (*Agua pasada*) o «…Me voy a dormir» (*De molde*) son de los mejores momentos para quien ha visto las películas y no se entienden solos; quedaron fuera por regla, y entraron los que llevan el chiste dentro (el periódico con agujeros, la tapa pintada, el pingüino con pajarita).
- **Los tiempos se eligen en la película compilada** (`expedientes/pruebas/vertical.js peliculas/x.html --dlg`), como en los Expedientes: los minutos de las tablas de los guiones se van hasta 20 s (en *¡Protesto!* «4:40–5:05» es 223,9–229,9).
- **Márgenes del rótulo y de la tarjeta de `clips.py`:** el gancho ocupa la misma esquina que la caja de diálogo (arriba, a 0,1·H) durante 3,2 s y la tarjeta «EPISODIO COMPLETO» los últimos 2,4 s. Así que cada clip empieza al menos 3,2 s antes de la primera frase que importa y termina al menos 2,5 s después de la última; cuando la escena anterior no deja hueco, se sacrifica la frase de relleno, nunca el remate.
- **La tarjeta final y la caja de diálogo comparten sitio (arriba, a 0,1·H), y la caja es más ancha:** si una frase nueva empieza en los últimos 2,4 s, sus bordes asoman por los lados de la tarjeta. Y si el clip cruza un corte de escena, lo que se ve bajo la tarjeta es el arranque de otra (un inserto, un fundido, otra playa). En la primera tanda, 8 de 22 clips se volvieron a cortar por esto: el final se pone en el corte de escena o justo antes de la siguiente frase, aunque se pierda medio segundo de reacción.
- **Los insertos de papel (el guion de Pipa, la caja NO IMPORTANTE) salen recortados en vertical** porque se dibujan a pantalla completa en 16:9. Un clip no debe empezar ni acabar sobre uno; en medio, de un instante, se aguantan.
- **El rótulo parte en líneas de 12 letras** a 1080×1920 (`maxc`) y `dlgWrap` no corta palabras: ninguna palabra del gancho puede pasar de 12 letras («PRESUPUESTO:», «INVESTIGADOR» van justas) y tres líneas cortas se leen mejor que dos largas. El nombre de la película va debajo en pequeño, en líneas de 24.
- **`clips.json` ahora admite series.** `"serie"` agrupa (`--serie risas`), `"solo_vertical": true` hace que `--horizontal` salte el clip (estos se pensaron para el móvil y nada más) y `"gag"` cuenta en una línea qué pasa, que sirve para elegir y para el texto de la publicación.
- **Renderizar aquí:** `pip install playwright` (el paquete de Python; el Chromium ya está) y `--chrome /opt/pw-browsers/chromium-1243/chrome-linux64/chrome`. Un clip de 19 s a 1080×1920 sale en 40 s con tres tramos; la serie entera (17,8 min de vídeo) en unos 40 min y pesa unos 700 MB. Los MP4 no van al repositorio.
- **Revisión:** una hoja de seis fotogramas por clip (gancho a 1,5 s, 25/50/75 %, el último chiste a −3,5 s y la tarjeta a −1 s) y los LUFS integrados de cada MP4 (de −14,6 a −17,3). Los dos fotogramas finales son los que más fallos encontraron.

## Las goteras son eternas (episodio 27, Ramiro 10, 10:47 en su segunda versión: el incendio de A.L.M.A., el estanque seco y el búnker de la Junta)
Modo auto con la escaleta acordada antes en un documento (ocho puntos del director, el villano oculto elegido entre tres). Casi todo reutilizado: A.L.M.A. por dentro y por fuera, el cuartel de A.G.U.A., la Junta, el vestíbulo, el sótano y la puerta acorazada; solo el estanque y el búnker son nuevos.
- **Un alfa de un color nunca va en notación científica.** `rgba(30,24,28,${a})` con `a = .6 * Math.sin(ph * PI)` da a veces `1.2e-17`, que no es un color válido: `addColorStop` lanza una excepción, se corta el resto del fotograma y no sale nada después (ni el humo ni la onomatopeya). El barrido no lo cazó porque pasa en instantes sueltos. Con `(a).toFixed(3)` (o `Math.max(0, a).toFixed(3)`) se arregla; vale también para `cssc(col, a)`.
- **El humo oscuro dibujado en `o.fx` puede salir invisible** si el decorado deja el modo de composición en `screen` o `lighter` al llamar a `fx`. Quien pinta humo o sombra fija `globalCompositeOperation = 'source-over'` y `globalAlpha = 1` dentro de su `save/restore`.
- **Las llamas van en `o.fx`, no en la lista:** dentro de la lista las pisa el velo azul de la noche (`tint` multiplicado) y se quedan grises. En `fx` van después del velo y su `LGT` todavía se compone (`lightsComp(0)` es lo último del decorado). Lo que va después de que el decorado ya haya compuesto su luz usa luz directa (`brilloGE`, `lighter`).
- **Un estanque hondo se dibuja en cinco capas:** el suelo entero; el fondo de barro y el ribazo de la mitad de allá; lo que hay en el fondo (cúpula, personajes, patitos) en una lista aparte ordenada por z; el agua (que baja de nivel o entra recortada por un frente); y por último **la orilla de acá otra vez**, recortada por la media elipse cercana, que tapa lo que queda por debajo del suelo. Así un personaje en el fondo (y −260) se ve entero o tapado por el borde según la cámara, sin búfer de profundidad.
- **Para que un hueco se lea, la cámara alta.** El estanque visto desde la orilla a 1,5 m era una raya en el horizonte; con la cámara a 9 m (y −900) y apuntando al centro se ven el agua, el barro y la cúpula.
- **Un «put» que dibuja en el acto** (`const YA_GE = (z, fn) => fn()`) sirve para pasar `vecTP`/`actor` a una lista propia que ya va ordenada. Reasignar el `put` global no se puede (es `const`).
- **Una mesa plegable tapa a quien está detrás si la cámara está alta:** Ramiro desapareció en un plano a dos detrás de la mesa T2 de A.L.M.A. (`x −440, z 800`). Antes de colocar a alguien en un decorado prestado, mira qué muebles tiene delante en esa línea de cámara.
- **`cEnc` con escala 1,7–2,1 es un plano medio largo, no un plano a dos:** para dos personajes de 70 cm hace falta 3,4–3,8 (o `cuTP`, que ya calcula la escala por la altura).
- **Una cosa que cae al cubo en un primer plano tiene que caer desde dentro del encuadre:** con la cámara a 11× el techo queda muy por encima; la gota negra cae desde y −75 en 0,3 s.
- **`onomaGO` dura 0,9 s:** una captura a 1,3 s de su inicio no la enseña, y eso no es un fallo.
- **Rendimiento:** A.L.M.A. de noche cuesta ~21 ms por cuadro en CPU sin GPU; con el fuego (cinco focos, chispas, humo en el techo) ~45 ms. Las lenguas de llama se limitaron a 13 por foco.
- **Verificado:** 0 errores en los barridos (cada 0,5 y 0,7 s, 613 s); 3914 eventos de audio sin errores; entre −14,5 y −18,5 LUFS por capítulos con `AU.vol` 2,95; subido a 3,5, los extremos quedan en −14,2 (títulos) y −17,2 (la Junta).

### Segunda versión de *Las goteras son eternas* (revisión del director, 10:47)
- **Una marca que se borra del guion rompe la música sin error a la vista.** Al quitar la llamada de Próspero desapareció `QPLN.tel`, pero `theme(E, QPLN.corcho, QPLN.tel)` seguía en la partitura: con `b = undefined`, el bucle de compases no termina nunca, la lista de eventos crece hasta agotar la memoria y el navegador se cae (`Target crashed`) al iniciar el audio. El barrido visual no lo ve. **Después de tocar `dialogos.py`, busca las marcas que ya no existen** (un script que cruce `Q*.marca` de `src/` con las de `07_dialogos.js`) y, si `audio.js` revienta, cambia `Array.prototype.push` por uno que lance a los 300 000 elementos: la pila señala al culpable.
- **La prueba de audio, por tandas y sin conexión.** Disparar los 4000 eventos a la vez en el `AudioContext` real tumbaba el navegador sin pantalla; ahora `pruebas/audio.js` crea un `OfflineAudioContext` nuevo cada 300 eventos (`auInit(ctx)` acepta un contexto dado).
- **Una sala vacía se lee como maqueta.** Con cuatro paredes de hormigón y un mueble, el búnker parecía un pasillo. Lo que lo hace un lugar: zócalo pintado con raya de peligro, juntas y remaches, tubos de luz en el techo con su charco en el suelo, bandejas de cables, un extintor, una rejilla con ventilador, un reloj, carteles; y en cada sala el mueble que la explica (consola, taquillas, calderas, pistones). Todo eso cabe en un módulo propio (`21_salas.js`) que la sala llama antes de su atrezo.
- **Los tubos fluorescentes velan la imagen si su luz es grande.** Cuatro `LGT` de 330·s a 0,3 lavaron el cuadro entero de blanco; con 190·s a 0,12 en el suelo y 110·s a 0,06 en el techo se ve el charco de luz sin niebla.
- **Una pelea se escribe como una lista de golpes con hora.** Para cada golpe: quién corre y hasta cuándo, el instante del contacto (`tk`), el vuelo (`vueloGE`: parábola con vueltas que acaba tumbado, o estampado en la pared con `yEnd` y resbalando), el estallido de tebeo, la onomatopeya, la sacudida de cámara y su sonido en la partitura con la misma hora. Un plano por golpe, no un plano general para todos.
- **Quien estorba en la pelea, que entre después.** Beige (120 de alto) delante del equipo tapaba todos los golpes; ahora entra con el «¡Alto!», con un destello blanco que congela la escena.
- **El primer plano de quien habla se encuadra de frente a la sala.** Beige en `x −300` hacía que su primer plano mirase la pared lateral de cerca; en `x −40` la cámara ve el armario detrás.
- **Un chiste de paso estrecho necesita su propio plano.** Caudal atascado en la rendija de las blindadas no se leía en el plano general: un plano corto del hueco durante el «ñññ…» y el ¡POP!.
- **Lo que tapa la puerta, a un lado.** Tarifa delante de la rendija escondía a todos los que pasaban; se aparta al empezar el cruce y pasa la penúltima.
- **Cámara lenta con tiempo propio** (el salto): los cristales y la caída usan un tiempo físico `tl` que avanza más despacio entre dos marcas, y el resto del cuadro sigue con `t`.
- **Bajar en el montacargas es recortar, no mover.** Los que bajan se dibujan con un `clip` cuyo borde inferior es el suelo del sótano: se hunden y desaparecen sin quedarse flotando en el plano.
- **Verificado:** 0 errores en el barrido (648 cuadros, 647 s); 4286 eventos de audio sin errores; entre −14,0 y −17,7 LUFS por capítulos.

## Vive y deja arder (episodio 28, Ramiro 11, 12:10: el Octavo, el primer villano de fuego y el primer jefe grande desde la temporada 1)
Hecho en modo auto con un encargo del director («el capítulo más detallado posible, con un jefe grande») y un cambio a mitad: el guion de *Las burbujas son eternas* (el Conde Burbuja) ya estaba escrito y casi producido cuando el director pidió que el jefe fuera el Octavo, el villano de fuego que *Las goteras son eternas* dejó suelto. El Conde quedó aplazado con su código; esta película se construye sobre la rama de *Las goteras son eternas*, que aún no estaba fusionada. El guion hablado se escribió entero en `dialogos.py` antes que el código (163 líneas) y la producción se repartió en seis agentes en paralelo contra un contrato de firmas (`PRODUCCION.md`): el Octavo y el fuego, la música y cuatro bloques de escenas.
- **Antes de escribir, busca el capítulo anterior en todas las ramas, no solo en `main`.** «El capítulo reciente» del director era uno hecho en otra sesión cuya rama no estaba fusionada: su villano, su continuidad y sus decorados eran la base del siguiente. `git log -1` de cada rama remota, ordenadas por fecha, lo enseña en un minuto; se trae con un `merge` a la rama propia.
- **Un villano «sin cara, sin nombre y sin forma» se revela con lo que ya se vio.** La cerilla que se movía sola sobre el mapa de la Junta en el prólogo de *Las goteras son eternas* era él: la revelación no necesita nada nuevo, solo darle sentido a un plano que ya estaba. Y el sobre N.º 8 que Rosa nunca abrió explica por qué «lo hicimos nosotros»: se lo mandaron a ella para que lo encendiera.
- **Un jefe grande se gana con una regla, no con barra de vida.** El triángulo del fuego (calor, lo que quema, aire) lo enseña un cocinero en su cocina fría con la sartén del primer episodio; la pelea tiene una fase por pata y un error que lo agrava (el Barón le sopla aire: «…Ups»). La barra es un termómetro que baja cuando el pueblo hace lo correcto, no solo cuando Ramiro pega.
- **El villano de fuego necesita una pena del tamaño de su amenaza.** Una cerilla dura diez segundos y a esta la hicieron para una sola vez: por eso lo quema todo, para no apagarse. La regla de la tradición (una llama no se gasta por encender otra) se siembra en el bando, cuando Próspero prohíbe las velas, y paga en el corazón: la cerilla, apagándose, enciende la vela de Teo y el pueblo entero enciende la suya de esa. Al villano se le da un sitio (la llama piloto del horno de Brasa y Bruma), como a Clavija.
- **Seis agentes a la vez se quedan sin cuota.** La primera tanda (la del Conde Burbuja) se cortó por el límite de uso a los cuarenta minutos, con la mitad de los módulos escritos. Lo que salvó el trabajo: que cada agente guardara y construyera a menudo, que el montaje pinte una tarjeta para la escena que aún no existe (`sinEscenaOC`) y que toda llamada a una función de otro agente vaya con guarda (`typeof incendioOC === 'function' && …`). Con eso, cualquier punto intermedio construye y se puede subir.
- **Un contrato de firmas exactas** (nombres, opciones, posiciones del árbol, de la feria, de Caudal; la tabla de grados del termómetro por marcas) permite que cuatro agentes escriban escenas contra funciones que todavía no existen. Lo que no estaba en el contrato chocó: dos agentes declararon una manta con el mismo nombre y el build lo paró a tiempo.
- **Lo que brilla de noche va dos veces.** El velo azul de la noche oscurece el sprite del fuego como a todo; para que el fuego (y los ojos de la cerilla) brillen hay que volver a pintar lo que arde, más suave, en la capa de luz que va por encima del velo (`emiteOC`, `LGF`). En `drawRibera`, las `LGT` de `o.fx` llegan tarde (la capa ya se compuso): ahí, `LGF` o `brilloGE`. En la plaza, `o.fx` va antes del velo.
- **La regla 19, otra vez, y con un gigante.** La luz de un fuego de 16 m crece con su tamaño en pantalla: en los primeros planos de los golpes lo lavaba todo de naranja y Ramiro desaparecía. El radio se topa (1600 en la pantalla de 1000) y la intensidad se divide por cuánto pasa el gigante de la pantalla. Lo mismo con las velas en la mano: una sola no molesta, cinco en un plano cerrado tapan las caras (radio por la escala, no por su raíz).
- **El plano más importante se mira el último, a tamaño real.** En «Diez segundos» la cerilla dentro de Caudal era una silueta negra contra el acero oscuro con una llamita en la que no cabían los ojos: el sprite pone los ojos dentro de la llama y con `llama` 0,16 no hay sitio. La hoja de contacto reducida no lo enseñaba. Llama azul más grande (0,5), una luz fría de relleno sobre el palo y un brillo en la cabeza por encima del velo.
- **Un personaje en sombra se lee mal en un decorado oscuro.** La Junta (el cuadro de Beige todo en negro azulado) desaparecía en la bóveda. Como ya se les había visto con luz, aquí son archivadores de chapa gris con polvo: `ELENCO.junta` se reasigna solo en esta película, con la paleta de Beige apagada y la cara de desprecio.
- **`herramientas/notas.js` no sirve para las películas nuevas:** busca una tabla `NOTE` con nombres de notas y estas calculan cada nota con `NT(n)` desde su número MIDI, así que la herramienta se rompe. No hay nombres de notas que puedan faltar; queda pendiente adaptarla.
- **Verificado:** 0 errores en el barrido segundo a segundo (731 instantes, 730 s); 7749 eventos de audio sin errores; de −14,7 a −16,8 LUFS por capítulos de día y la pelea, −16,4 a −17,7 en la noche, «Diez segundos» y la bóveda (a propósito), picos ≤ 0,95; medianas por cuadro (CPU, sin GPU) de 8 a 50 ms casi en todo, 64–74 ms en la plaza con el árbol y el Incendio y 75–135 ms en el cuartel de A.G.U.A. (el decorado prestado; con GPU no se nota).
- **El short, con las escenas de la película redibujadas en vertical.** En lugar de reencuadrar el vídeo o escribir escenas nuevas, el short incluye la película entera menos su montaje y llama a sus funciones de escena con la hora de la película: como sus cámaras van centradas en quien actúa, en un lienzo 9:16 se componen solas para el vertical. El sonido son los eventos de `filmEventsOC()` que caen dentro de cada tramo, movidos a la hora del short, y los diálogos, las líneas de la película de cada tramo (su `DLG` se renombra con un `PARCHES` del build). Tres arreglos: `DLG` tiene que declararse donde lo declaraba la película (una escena lo consulta al cargar y, si se declara después, «Cannot access 'DLG' before initialization»); el HUD que mide su letra por el alto (`insK()`) se sale por la derecha en 9:16, y se dibuja con un `H` temporal parecido al ancho; y un primer plano que apuntaba entre dos cosas se corre con un envoltorio de `camSet` solo en ese tramo.

## Las burbujas son eternas (episodio 29, Ramiro 12, 13:22: el Conde Burbuja, en Nochevieja)
Escrita primero como episodio 27 y producida en paralelo por seis agentes que se cortaron a los cuarenta minutos por el límite de uso; el director la aplazó para hacer antes el del Octavo y se retomó después de *Vive y deja arder*.
- **Una película aplazada se retoma por su continuidad, no por su código.** Entre medias, la Junta había acabado presa en la bóveda de Caudal y el último plano de *Vive y deja arder* enseñaba un siseo de sifón en esa bóveda. Bastó con mover el prólogo y la Junta del final a la bóveda (el Conde es lo que Caudal custodia del Club), y la fecha a Nochevieja: las Aguas de Almagre para brindar, el Conde con las campanadas, la bajada el 1 de enero. Las escenas leen marcas, así que cambiar líneas y añadir frases en `dialogos.py` no rompe nada: el código se mueve con ellas.
- **Lo que deja un corte por límite de uso:** casi todo escrito, nada integrado. Faltaba un archivo entero (el cielo, la cubierta y el dirigible: los tres decorados del clímax) y había cuatro nombres repetidos entre módulos de agentes distintos (dos idénticos, dos distintos con el mismo nombre). Primero el build; después, la lista de funciones del contrato que no existen (`grep` en `dist/_all.js`); y solo entonces, encargar lo que falta. Las escenas no reventaban porque llamaban con guarda (`typeof drawBandejaCB === 'function'`): sin ellas el barrido habría escondido el hueco.
- **Una función de dibujo en pantalla que no deja la transformación como la encontró** descoloca todo lo que viene después en el mismo cuadro: el título se escribía desplazado mientras sus burbujas volaban y quedaba bien al final. `ctx.setTransform(1, 0, 0, 1, 0, 0)` antes de lo siguiente.
- **Un HUD pegado al borde derecho se mide con su texto, no con su centro:** el manómetro a `W · 0,86` cortaba «BARES». `x = min(W · 0,84, W − r · 4,4)`.
- **`vplaneC` sobre una textura grande costaba unos 200 ms por cuadro sin GPU** (sus copias reducidas viven en lienzos de CPU que se vuelven a subir en cada tira); en tiras afines (`texStrip`), unos 15. Y `hplane` reparte sus tiras por todo el plano, también por lo que cae fuera de pantalla: hay que pedirle `n` según lo que se ve, o el pueblo visto desde el cielo sale en escalones.
- **Verificado:** 0 errores en el barrido segundo a segundo (803 instantes, 802 s); 5560 eventos de audio sin errores; de −14,4 a −17,5 LUFS por capítulos, −18,3 en la bóveda y −19,6 en la orilla de «La cuarta silla» (a propósito); la cubierta del Gran Sifón cuesta unos 55 ms por cuadro forzando el dibujo sin GPU (20–25 del decorado).
- **El short vertical (`las-burbujas-son-eternas-short/`, 0:46) repite el método de *Vive y deja arder*, y en vertical salen tres cosas que en horizontal no se ven.** (1) **Lo que pasa en el borde del plano ancho se queda fuera:** la patada ocurría en el extremo derecho y el Conde volaba hasta el poste de la izquierda; en 9:16 no se veía a nadie. El short corre la cámara por tramos con un envoltorio de `camSet` que suma un desplazamiento en `x`, y ese desplazamiento es función de la hora de la película (`dxBS`: +400 hasta la patada y −200 al llegar al poste, interpolado, así que la cámara sigue el vuelo). El valor se busca rápido: tres capturas con `window.DXP` en −400, +400 y +800 bastan para situarlo. (2) **Antes de escalar algo, mira si su tamaño multiplica o divide:** `bigWord` calcula el píxel como `H / size`, así que para achicar ¡KAPOW! hay que *subir* `size` (`size · max(1, H / W · 16/9)`); multiplicarlo por `W / H` la hizo el triple de grande. (3) **Dos cosas pegadas arriba chocan:** el cuadro de diálogo y el manómetro del jefe ocupan la misma franja en vertical. Donde hay diálogo (el tramo del vaso), el short baja el manómetro un 26 % de la altura envolviendo `manometroCB` solo durante su `hudCB`. Verificado: 0 errores en el barrido (184 instantes) y en 2761 cuadros seguidos; 230 eventos de audio; de −14,2 a −17,7 LUFS por tramos.
- **Las miniaturas se dibujan con el motor, no con un editor** (`las-burbujas-son-eternas-miniaturas/`): la misma lista de módulos que el short, un `FILM` de un solo cuadro (`?mini=ep` o `?mini=short`) y un exportador que abre la página a pantalla completa (1920×1080 o 1080×1920, `deviceScaleFactor: 1`) y guarda `cv.toDataURL()`, los píxeles del lienzo, sin capturar la página. El fondo es una escena de la película llamada con su hora (`sceneSubidaCB(489.6)`, el Gran Sifón con el racimo de burbujas) y oscurecida; encima van los sprites del elenco a celda entera con **contorno claro y halo** (el sprite pintado de un color con `source-in` y dibujado en 16 direcciones), que es lo que los hace legibles a 160 px de ancho. Para usar una pieza sin sus rótulos (la esfera del manómetro sin «CONDE BURBUJA» ni su número), se anula `pxText` solo durante esa llamada. Antes de componer, una hoja con las variantes del sprite (`angry`, `wide`, `talk`…) ahorra vueltas: el Conde solo se ve furioso con las tres juntas, y `ramiroKF` acepta la fedora, que lo hace reconocible en la patada.

## La pasada de calidad de los escenarios (noviembre de 2026: todos los decorados al nivel de A.L.M.A.)
Encargo: que todos los escenarios de todas las películas y del juego lleguen al nivel del almacén de A.L.M.A. (`agua-pasada/src/23_alma.js`), el cuartel de la serie desde *Capitán Niebla*, y que sigan sirviendo a las películas y al juego a la vez. Se hizo con un kit nuevo en el motor (`27_calidad.js`) y diecisiete encargos a agentes, cada uno con sus archivos, la misma receta y los mismos límites (la planta no se mueve, la firma no cambia, la cámara no es suya).

### El método
- **Primero el kit, luego los decorados.** Lo que A.L.M.A. y el cuartel hacían a mano (materiales pieza a pieza, `cqAO`, lámparas con cono, goteras, polvo) se sacó a `escenarios/src/27_calidad.js` antes de tocar ningún mapa. Veinte decorados usan las mismas piezas en vez de veinte copias, y el juego las recibe con `traer.py`.
- **Un banco por módulo nuevo del motor.** `escenarios/banco-calidad/` enseña cada pieza en un interior y un exterior con el cielo de las 5 a las 23. Cazó un mar finito que se estrechaba hacia el horizonte (se pinta como franja de pantalla desde el horizonte hasta la orilla) y las sombras rectangulares que `nubesVivas` deja con `shade`.
- **Los nombres nuevos se comprueban contra el juego antes de usarlos.** `gotaCae` ya existía en `agua-pasada/src/10_cosas.js` y `matStone` en `tiembla-fermin/src/11_casona.js`. `herramientas/nombres.py` repite la comprobación del `build.py` del juego leyendo del árbol de Claude-Hollywood (sin `traer.py`); `herramientas/duplicados.py` mira una película ya construida. Encontró `vestibuloPaint` y `lobbyDecor` repetidos en las películas que llevan *Frecuencia Medialuna* dos veces, que estaban ahí desde antes.
- **La línea base se captura antes de tocar nada** (banco, películas y zonas del juego, con coste por cuadro): sin ella no se sabe si un decorado mejoró o solo cambió.
- **Varios agentes, archivos disjuntos, un solo coordinador para el motor, las lecciones y los commits.** El banco de mapas se construye con un nombre de salida propio por agente (`mapas/dist/mapas.html` lo pisarían entre sí). Un encargo nuevo lleva siempre lo que aprendieron los anteriores: así el segundo no repite los fallos del primero.
- **Antes de vestir una vista, calcula qué encuadra la cámara real.** En el teatro, la mitad de la lista de deseos (candilejas, patas, varas) caía fuera de la cámara del juego; en bastidores, la cortina llenaba el cuadro. Lo que el jugador ve es lo que hay que vestir.

### Medir sin GPU, con la máquina cargada
- **`__perf` sin rasterizado forzado miente** (daba 5 ms para un cuadro de 55), y con otros procesos la mediana bailaba ±30 %. Regla: `getImageData(0, 0, 1, 1)` en cada cuadro; el «antes» se construye con el motor actual y solo tus archivos devueltos al original (`git show HEAD:ruta`); antes y después en la misma ventana, alternados, comparando el mínimo. Una sola medida por encima del 20 % no decide nada.
- **Para saber qué pieza cuesta, se anula** (`pieza.draw = () => {}`) y se mide alternando con y sin ella. Lo caro casi nunca era lo que parecía: una capa transparente escalada con `drawImage`, no los fluorescentes.

### Lo caro en Canvas 2D sin GPU (y su alternativa)
- **Un relleno en `multiply` lee el destino: cuesta como una pantalla entera.** Decenas de sombras de contacto en `multiply` sumaron 15–25 ms en el plano del invernadero. El kit pasó `sombraContacto`, `rinconSombra` y la sombra de `cornisa3D` a `source-over` (`o.multiply` para el modo viejo). El `multiply` se queda para rellenos grandes y únicos.
- **`conoVol` con la cámara cerca cuesta 10–15 ms.** Un haz es un trapecio con degradado; tres anidados (1, 0,7 y 0,42) para que el borde se deshaga y no parezca una carpa. En conos de menos de 70 px, una sola capa.
- **`conoLuz` pintaba el charco entero aunque cayera fuera del cuadro** (8–10 ms en primer plano). Ahora se recorta al cuadro, con los mismos píxeles.
- **Un solo `LGT` o `LGF` enciende la composición de su capa a pantalla completa** (5–10 ms). En un decorado que no la usaba, un brillo pequeño va en `ctx` con un degradado radial local; lo que no se mueve, horneado.
- **Leer píxeles de una textura (`vplaneSW`) la saca de la GPU**, y cualquier otro `drawImage` de esa textura la vuelve a subir cada cuadro (unos 10 ms). Las paredes por software llevan su propia copia de la textura.
- **Una textura de suelo de más de unos 1000 px de lado** hizo que Chromium la subiera en cada cuadro: los primeros planos de *Un alcalde de copa* pasaron de 3 a 25 ms. Se mide el primer plano, no solo el general.
- **`setLineDash` en formas grandes**: 27 trazos discontinuos sobre los anillos del cráter subieron el cuadro de 10 a 57 ms. Una banda es un relleno par-impar de dos elipses.
- **`reflejoVidrio` en un cristal grande** son dos recortes y dos rellenos; en un ventanal entero, un solo degradado sin recorte.
- **Lo que no se mueve, horneado:** fluorescentes, charcos de luz fijos, sombras de muebles quietos y la oclusión de los rincones (`texDesgaste` con `ao`) van en la textura; en vivo solo lo que cambia. Y no se repite en vivo una sombra que la textura ya lleva.
- **Los insertos a pantalla completa pintan lo fijo una vez por tamaño de pantalla** (en un lienzo guardado como propiedad de la función) y agrupan trazos en un `Path2D`.

### Geometría y texturas
- **En un `hplane` con cámara rasante, lo que corre hacia el fondo sale en dientes o torcido por tramos**: cada tira es un paralelogramo y todas sus líneas toman la inclinación de su borde. Tablas y juntas a lo ancho (x); lo que va hacia el fondo, con `quad3T` o polígonos. Un damero no se pinta en la textura: el material va liso y las losas oscuras y las juntas en un `Path2D` de polígonos (1–1,5 ms).
- **Las texturas de suelo van 1:1 con el mundo.** Estirada (1100 cm pintados sobre 740), la acera dejaba las losas ovaladas y el camino gastado en otro sitio. Una textura que se repite necesita bordes continuos (un cuarto en espejo cuatro veces); lo único del sitio (camino gastado, mugre al pie de las casas) va en una veladura de toda la zona a baja densidad.
- **Hileras horizontales en una pared lateral (cajas de seguridad, estantes) van con `vplaneSW`, no con `vplaneC`**: las tiras afines las doblan en zigzag.
- **Una pieza pequeña en una pared en escorzo va con `quad3T`**: con `vplane` pasa por `vplaneSW` y cuesta como la pared entera.
- **`destination-out` y `destination-in` usan el alfa del `fillStyle` que quedó puesto.** Unas motas semitransparentes dejaron la embocadura del teatro medio recortada, y la muralla del castillo de cartón translúcida. Antes de recortar, `fillStyle = '#000'`.
- **`cil3` deja `globalAlpha = 1`**: en un decorado que aparece con fundido, pásale `{ a }`.
- **Una moldura que sobresale se modela solo con lo que sobresale**, no con todo el fondo del mueble: la cara de arriba del zócalo del estrado se pintaba encima del frente.
- **Antes de poner sombra de suelo a un objeto, mira si alguien lo lleva en la mano** (el paraguas de Lina, la caja de Botones).
- **Una textura no se usa en su pintor antes de crearla**: la carga del episodio 2 del Juramento se colgó sin que `cap.js` dijera nada. Abre la película escuchando `pageerror`.

### Luz de noche
- **Lo que se pinta antes del velo de noche no se ve** (el velo multiplica por ~0,17). Los efectos de área van como agujeros en el velo (media resolución, sin composición); los trazos pequeños, después del velo. Cada agujero grande cuesta media pantalla: un rebote por sala, no uno por ventana. Una sola luz por candelabro, con fuerza ≤ 0,4, o la sala se ve de día.
- **El brillo después del velo no tiene profundidad**: un farolillo detrás de algo sigue brillando encima. Hace falta una capa emisiva con profundidad en el motor.
- **`solIn` leía la ventana de `SOL` de la escena anterior con el sol apagado**, y el polvo brillaba en haces que no existían. Ahora devuelve 0 con `SOL.on` a 0.

### Compatibilidad con el juego
- **Un decorado prestado puede tener una copia de su `*Paint` en el juego** (`hotelPaintJuego`): las texturas nuevas que solo pinta `hotelPaint` no existen allí. El acabado va en su propia función, que el `draw*` llama si falta la textura, y el juego la llama en la carga.
- **Una opción nueva solo funciona si alguien la pasa**: las farolas de la calle (`drawCalle(t, { night })`) se quedaban apagadas en el juego hasta que `drawCalleJuego` pasó su `night`.
- **Antes de poner detalle en un suelo o un agua compartidos, mira quién anda o nada por ahí**: juncos y nenúfares dejan libre el tramo donde nadan los patos y duerme Ramiro.
- **Una textura que se pinta sola en el primer cuadro da un tirón** (el cartón del castillo, 67 ms): se engancha a una función de carga que ya llamen la película y el juego (`miniPaint`).

## Roscón Royale (episodio 30, Ramiro 13, 14:16: el Cuarto Rey, la figurita del roscón que fundó Sinergia)
Hecho en modo auto con un solo encargo del director («el siguiente episodio; de momento solo el episodio»). El guion hablado se escribió entero en `dialogos.py` antes que el código (204 líneas) y la producción se repartió en ocho agentes en paralelo contra un contrato de firmas (`PRODUCCION.md`): el Rey y la utilería, la silla y la torre, la música y cinco bloques de escenas. La integración (la plaza compartida, el montaje, las costuras entre escenas y la verificación) se quedó en la sesión principal.
- **Un jefe diminuto es un problema de escala antes que de guion.** Artabán mide 15 cm: con celdas de 0,5 cm el motor no baja de 1 px por celda y en un plano general salía casi tan alto como una niña. `10_rey.js` dibuja reducciones a 1/2, 1/4 y 1/8 por debajo de ese umbral (redefine `pxDraw`/`pxShadow` solo para `'rey'`). La regla para las escenas va en el contrato: cuando el Rey habla hay un plano suyo o va subido en la silla; el general, mirando hacia abajo a un punto, es el chiste.
- **Lo que cruza de una escena a otra es del contrato, no de quien lo dibuja primero.** Tres costuras salieron en la integración y las tres eran estado compartido que nadie tenía asignado: el reloj de la torre (Ramiro lo deja en las doce en «La torre» y la pelea lo devolvía a las 17:05), el vestuario de Pipa (sin chistera bajo la corona de papel en una escena, con chistera en la siguiente) y dónde queda la silla al acabar la pelea. La plaza compartida (`30_plaza.js`: `PZRR` con las posiciones y `plazaRR(t, {dia})` con los cinco estados) evitó casi todas las demás; lo que le faltaba era la hora del reloj y el vestuario por tramos.
- **Ocho navegadores a la vez llenan la máquina.** Cada Chromium con la película cargada se queda en unos 2,3 GB; con ocho agentes capturando y barriendo en segundo plano la memoria (16 GB) se agotó: los barridos completos «se caían» siempre hacia el segundo 300 y el contenedor se reinició. No era la película: con la máquina libre, 857 instantes sin un error. Los agentes se reanudan desde su transcripción; al reanudarlos, un solo navegador cada uno, nada en segundo plano y barrido solo de su tramo.
- **Cada agente construye con su etiqueta** (`python build.py --tag d` escribe `dist/roscon-royale-d.html`; las pruebas leen `RR_TAG`): ocho construcciones a la vez en la misma carpeta sin pisarse. Y **un banco de pruebas sin escena** (`pruebas/probar.js`: inyecta `window.__prueba = function (t) {…}` y el montaje lo dibuja en lugar de la película) deja que quien hace sprites y utilería los vea dentro del decorado real antes de que exista ninguna escena.
- **Antes de culpar a una escena de un cuadro caro, mide el decorado solo.** Varios agentes midieron 30–45 ms por cuadro y buscaron el coste en lo suyo: la Plaza Mayor y la cocina, desde la pasada de calidad, cuestan eso por sí solas sin GPU (40 ms la plaza con una cámara general); lo nuevo sumaba de 1 a 5 ms. Midiendo alternado (escena y decorado solo, en la misma sesión) se ve en un minuto.
- **Las luces aditivas de relleno velan un plano general.** Para que se viera a los personajes de noche, la pelea tenía cinco focos cálidos (`LGT`) de hasta 520 cm de radio a .3: en los generales sumaban una neblina blanca que se comía el contraste. A .13 y con menos radio se sigue viendo a todos y el plano tiene negros. Un foco de relleno se prueba en el plano más abierto de la escena.
- **La fuente pixel no tenía « ni »** y los diálogos las pintaban como «?»: nadie había citado nada en una caja de diálogo hasta que Severino leyó un bando. Están añadidas al motor (`escenarios/src/16_dialogo.js`).
- **La pelea se cuenta en lo que suena.** El marcador del jefe no es una barra de vida: son doce campanadas (`RRCOR.c1…c12` en el guion hablado). La música (`jefeRR`) se construye por tramos entre campanada y campanada, ajustando el tempo de cada tramo para que caigan en el uno, y la coreografía pone sus golpes donde la música ya tiene foley (cascos en cN − 2,3 y golpe en cN − 1,45); la lista de golpes de la escena (`IMP_RR`) la lee la partitura para sonorizar cada onomatopeya. Tres módulos de tres agentes cuadran porque los tres leen las mismas marcas.
- **Del sonido** (medido, no escuchado): el compresor del motor da unas 10× de ganancia a un transitorio que sale del silencio, así que cualquier golpe grave marca pico 0,95; una cama de ruido blanco suena mucho más que una marrón a igual ganancia; y un `noiseHit` de más de 1 s puede cortarse, porque el búfer de ruido dura 3 s y no hace bucle.
- **Del decorado compartido:** `drawPlaza` pinta la fuente aunque quede detrás de la cámara (con la cámara más allá de z ≈ 1230 sale gigante, y sus chorros cruzan la pantalla): los planos de la puerta del Ayuntamiento se hacen desde delante o fuera de eje. Y un objeto grande registrado en la lista de profundidad por su borde de delante (la mesa del roscón) tapa a quien está pegado a él con más z: o se le pone el personaje por delante, o la escena lo registra por su centro.
- **Verificado:** 0 errores en el barrido segundo a segundo (857 instantes, 856 s) y en la reproducción seguida de cinco tramos (4800 cuadros); 5556 eventos de audio sin errores; de −15,1 a −18,6 LUFS por capítulos; hojas de contacto de toda la película cada 5 s, miradas una a una.
- **El short (`roscon-royale-short/`, 0:53), las miniaturas y el render a 60 fps.** (1) **Antes de corregir un encuadre vertical, mira el plano entero en el tiempo, no un fotograma.** La primera hoja del short cayó en los dos instantes en que la silla aún no había entrado y parecía que el galope quedaba fuera de cuadro: una rejilla de tiempos × desplazamientos (`window.DXP`, siete instantes por cinco valores) enseñó que con desplazamiento 0 se leía entero. De los cinco tramos solo uno necesitaba correr la cámara. (2) **Un rótulo de pantalla que se mide por el alto (`insK() = H/1000`) no cabe en 9:16:** el sello del decreto se salía por los lados y caía encima de la caja de diálogo. El short lo arregla con dos parches de texto en su `build.py` (el tamaño y la altura salen de dos funciones suyas, `decKRS` y `decYRS`), sin tocar la película. (3) **Una miniatura necesita una idea, no un fotograma:** «EL JEFE FINAL MIDE 15 CM», con el Rey enorme dentro del agujero del roscón (el de los títulos, `INI_RR.ros`, que hace de halo dorado). El mismo patrón que la vez anterior: un `FILM` de un cuadro, `?mini=ep|short` y `cv.toDataURL()`. (4) **A 60 fps una película de 14 minutos son 51 383 fotogramas**, y `video.py` aún no reanudaba (ya reanuda: «Un render largo tiene que poder reanudarse», en «Película → MP4»): se renderizó en tres tramos de vídeo sin sonido (`--sin-audio --desde/--hasta`, cortando en segundos enteros para que los fotogramas casen), el sonido entero en una pasada aparte a 2 fps (solo se usa su pista) y una unión con ffmpeg sin recodificar. Un tramo que falla se repite solo. La estimación de `video.py` engaña al principio: los interiores van a 20 fotogramas por segundo y la Plaza Mayor a 5.

## El mañana nunca muere (episodio 31, Ramiro 14, 8:11: la de Lina; Rejilla sin jefe)
Primer episodio del arco de Rejilla sin jefe y el primero de la temporada sin villano. El guion hablado se escribió entero antes que el código (112 líneas) y la producción se repartió en siete agentes contra un contrato (`PRODUCCION.md`): la 48 y la utilería, el autobús y la Torre, la música y cuatro bloques de escenas. La integración (el módulo común, las costuras y la verificación) se quedó en la sesión principal.
- **Sin villano, la tensión hay que ponerla en un objeto.** No hay a quién darle una patada, así que la escena de más tensión es un bolígrafo sobre una línea de firma vacía («Quien firma, manda»), con tres mil cabezas vueltas, los sellos parados de golpe y un sillón que llega rodando solo. Y lo que ocupa el sitio de la pelea de jefe es una imagen: tres mil aviones de papel saliendo de una torre gris al atardecer. El héroe de siempre solo arregla una cosa de una patada, y es una ventana.
- **La partitura exporta sus instantes y las escenas los leen.** `65_musica.js` guarda en `SON_MN` el segundo exacto de cada sonido (cada ¡CLAC!, la patada, los tres sellos de Fermín, los cinco pliegues, cuándo paran y vuelven los sellos, el ¡CLIC! de la megafonía). Los cuatro agentes de escenas dibujaron contra esa tabla, con guarda, sin haber oído nada: imagen y sonido casan aunque nadie los haya visto juntos. Es mejor que la costumbre anterior (la música leyendo la lista de golpes de una escena), porque el sonido se termina antes que los dibujos.
- **Dos tandas de agentes en lugar de una.** Cinco primero (lo que no depende de nadie: sprites, decorados, música, y los dos primeros bloques de escenas) y los otros dos bloques cuando ya existían los dibujos y la tabla de sonido: empezaron con todo a la vista y casi no tuvieron nada provisional. Con un navegador por agente y barridos solo de su tramo (`MN_DESDE` / `MN_HASTA` en `pruebas/barrido.js`), la máquina no pasó de 6 GB de 16 y no hubo reinicio.
- **Un módulo compartido escrito a ciegas hay que mirarlo desde las cámaras que lo van a filmar.** `30_comun.js` traía la cola del vestíbulo en serpentín y la oficina con un becario por mesa. La cola cruzaba el mostrador y tapaba el enchufe desde cualquier cámara posible; la oficina daba a cada mesa una fase de sello al azar (sin compás visible, cuando el compás era la música de la escena) y registraba lo de encima de la mesa detrás del tablero. Dos agentes acabaron dibujando su propia sala. La cola se unificó después con la forma del que la había filmado. Un ayudante compartido que anima gente tiene que recibir el pulso (de `SON_MN`), no inventarse una fase.
- **Un decorado prestado no viene pintado.** Las películas de las que vienen el vestíbulo, la oficina, el tejado y el autobús los pintaban en su propio montaje, que aquí no se incluye: `hplane` fallaba con una textura sin definir. El módulo común añade su paso de carga («Cuadriculando Ciudad Rejilla…») con guarda por textura. Y un módulo prestado que consulta `DLG` al cargar (el de los diálogos de su película) hay que parchearlo en `build.py` para que mire el suyo: aquí `DLG` todavía no existe en ese punto.
- **Un sprite con celda distinta de la de sus compañeros cambia de tamaño relativo con el redondeo.** La 48 se dibuja con media celda de becario para tener más detalle; con el redondeo a píxeles enteros salía hasta un tercio más grande o más pequeña que Lina según el plano. `10_alba.js` ata su celda a la de la familia (redefine `pxDraw`, `pxShadow` y `coronaTP` solo para ella), como hizo `10_rey.js` con el Rey.
- **Un interior de lado tapa a quien va en la ventanilla.** El autobús se dibuja en oblicua: lo que se acerca a cámara se desplaza a la izquierda (`BUS_MN.SH`), así el asiento del pasillo no tapa al de la ventanilla y funciona con cualquier cámara. Y como la cámara del motor no se inclina, el contrapicado de la Torre es una pintura con las verticales fugando, con la Torre en geometría encima para que aguante el zoom.
- **Miles de cosas pequeñas, sin GPU:** un triángulo suelto cuesta unos 5 µs y un rectángulo menos de 1; un camino con cientos de triángulos sale más caro que pintarlos sueltos. Los aviones lejanos son dos rectángulos; solo los cercanos son aviones de verdad. Con 2000 a la vez, la Torre queda en 6–10 ms.
- **La fuente pixel no tenía la raya «–»** (el rótulo «ALMAGRE – REJILLA» salía con «?»): añadida al motor junto con «—».
- **Verificado:** 0 errores en el barrido segundo a segundo (491 instantes) y en la reproducción seguida de siete tramos (4564 cuadros); 3114 eventos de audio sin errores; de −14,8 a −18,6 LUFS por capítulos; hojas de contacto de toda la película cada 4 s, miradas una a una. Nadie la ha escuchado ni visto seguida con sonido.
- **El short (9:16): una cámara oblicua pensada para 16:9 enseña el borde del decorado en vertical.** Las cámaras que descentran la fuga (`tx`, las `cEncXCB`) lo hacen en unidades de pantalla ancha: en 9:16 el general del vestíbulo dejaba ver unas cuñas negras a la izquierda (el suelo y el techo se acaban en la pared, y la fuga quedaba fuera del cuadro). No se arregla corriendo la cámara (las cuñas van con la pantalla): el `camSet` del short multiplica `tx` por un factor por plano (`txkMS`, 0,35 en ese) además de sumar su `dx`. Y dos usos nuevos del `dx` por plano: **cortar entre dos caras** que en 16:9 cabían juntas (en el dúo de becarios, −43 cm cuando habla uno y +41 cuando contesta el otro, cambiando mientras está el plano de Lina) y **seguir a un objeto** (`dx` en función del tiempo detrás de la silla que entra rodando: en vertical el plano fijo la enseñaba un instante). Antes de fijar cada valor, la rejilla de tiempo × `dx` de «Roscón Royale»; un cálculo a ojo salió con el signo cambiado y lo cazó la hoja siguiente.
- **Las miniaturas pueden usar un decorado entero de la película.** La del episodio es `drawTorreMN` con todas las ventanas abiertas y una cámara propia (`TORRE_MN.enc` con la Torre corrida a la derecha), un velo en degradado bajo el rótulo y los sprites encima. Ojo con el borde de la pintura del fondo: con la Torre muy a la derecha se veía la costura a la izquierda; se corrió la cámara hasta taparla.

## Solo para tus votos (episodio 32, Ramiro 15, 11:12: las primeras elecciones de Rejilla y la Copia plastificada)
Segundo episodio del arco de Rejilla sin jefe y el primero de la serie en que el antagonista gana y se queda. Guion hablado entero antes que el código (169 líneas), contrato (`PRODUCCION.md`) y ocho agentes en dos tandas: cinco primero (personajes y la Copia, utilería electoral, música y los dos primeros bloques de escenas) y tres después (el resto de las escenas), cuando ya existían los dibujos, la música y un módulo de escenas terminado que sirvió de modelo.
- **Un antagonista que no hace nada ilegal se construye con reglas.** La Copia no amenaza ni pega: la legaliza un notario honrado aplicando el reglamento («una copia cotejada con el original vale lo mismo») con el original delante, y al héroe lo ata otra regla («los observadores observan»). Las reglas se enseñan en un tablero al principio y se pagan una a una; la tensión está en ver venir la consecuencia.
- **Un personaje gris en un mundo gris necesita un soporte.** El pato fotocopiado se fundía con las paredes de Rejilla; dentro de una cartulina casi blanca con su funda de plástico (margen transparente, canto, banda de brillo) se lee a 40 px y además cuenta el chiste. Que sea rígido lo define: no anda, se balancea de esquina a esquina, y cada balanceo es un «tac» que la música da a compás (una negra de su tema) y la escena dibuja con la fase que sale de la tabla de instantes.
- **Lo que se dice en voz baja, que también se vea.** El corazón del episodio es que un eco se lleva el aplauso; se entiende sin sonido porque cada deseo sale en un bocadillo de color y la Copia devuelve el mismo en gris con rayas de tóner. Regla: si la idea de una escena depende de quién dijo qué, dale a cada frase un objeto.
- **Las cabezas simétricas no «se vuelven».** Una caja de cartón de frente y con `flip` es la misma caja. Para que tres mil becarios miren a alguien: inclinar el cuerpo (`rot`) hacia él y un respingo; y en los planos generales, que la inclinación de toda la sala cambie de lado.
- **Un personaje con dos caras se gira solo.** `duplexSV` lee del guion qué líneas van con la cara de atrás y da la vuelta (se estrecha y se abre en 0,3 s) cada vez que cambia: ninguna escena tiene que acordarse, y en cinco módulos distintos se comporta igual.
- **Los personajes enormes mandan en la puesta en escena.** Con una máquina expendedora de 180 cm en la cola, el mostrador y quien esté detrás desaparecen: se movió el turno a un lado del mostrador en vez de delante. Mirar los tamaños relativos del reparto antes de fijar posiciones en el módulo común (las del contrato valían para el plano general y casi todas se movieron al hacer los planos cortos).
- **El módulo común, probado desde cámara antes de repartir.** Las posiciones compartidas se miraron en nueve decorados con un guion de prueba (`pruebas/probar.js`) antes de lanzar a nadie; aun así cada agente de escenas acabó con posiciones propias. Lo que sí aguantó sin tocarse: los envoltorios de personaje (`copiaSV`, `blasSV`, `obsSV`, `duplexSV`) y el decorado vestido (`vestibuloSV`).
- **La tabla de instantes de la música es el contrato real entre sonido e imagen.** `SON_SV` (unas ochenta claves: cada «tac», cada sello, cada voto del recuento) se entregó con el informe de música y se reenvió a los agentes de escenas ya lanzados: todos dibujan contra ella. Un cambio de claves a mitad habría roto cinco archivos.
- **El primer agente que acaba un bloque de escenas es el modelo de los demás.** A la segunda tanda se le señaló el módulo de escenas ya terminado con el mismo contrato; copiaron de él cómo usar los envoltorios y la tabla, y hubo menos diferencias de estilo que en producciones anteriores.
- **Retratos de la caja de diálogo:** un sprite sin `faceRect` sale entero; el de Don Tarifa (46 celdas de alto) se salía de la caja. Se le dio un recorte (la pantalla con sus ojos). Y al retrato de Ramiro se le pone la gabardina desde el generador de diálogos cuando en la película la lleva.
- **`hplane` y las cámaras oblicuas:** deja cuñas negras abajo a la izquierda cuando una cámara en escorzo desde la izquierda mira a su derecha más de media pantalla (`(centro − cx) · ps` por encima de unos 880). Desde la derecha no pasa. (Es el mismo límite que apareció al pasar a vertical el general del vestíbulo.)
- **Sonido:** un pedal grave por debajo de 80 Hz sube los LUFS y mueve el compresor sin oírse en altavoces pequeños; para bajar un pasaje denso hay que quitar capas sostenidas, no bajar `v` (el compresor se lo come). Con mucha voz bajita y sin lecho musical hizo falta más volumen general (`AU.vol` 3,8) para llegar a −15 LUFS.
- **Verificado:** 0 errores en el barrido segundo a segundo (672 instantes) y en la reproducción seguida de todos los cambios de escena; 3442 eventos de audio sin errores; de −14,4 a −17,3 LUFS por capítulos; hojas de contacto de toda la película cada 2,8 s, leídas enteras, además de las de cada agente (una captura por línea de diálogo). Pendiente de oído humano: el audio está medido, no escuchado.
- **El short (9:16): los insertos de pantalla, de golpe.** Los insertos de esta película miden con `insK()` (por el alto) y en vertical se salían todos. En vez de parchear uno a uno (como el sello del decreto de «Roscón Royale»), el `build.py` del short cambia `insK()` por `insKSS()` en los módulos que dibujan insertos (lista `INSK`) y el short define `insKSS = W / 1320`: caben todos, con sus proporciones. Lo que no usa `insK` sigue necesitando su parche (`bigWord` divide el alto por `size`: en 9:16, `size · H/W · 16/9`).
- **El short: personajes del mundo sobre un fondo liso.** La Copia plastificada solo existe como dibujo de mundo (`copiaSV`, con `put_`). Para el gancho, el cartel y las miniaturas basta una lista de profundidad propia y una cámara por personaje (`mundoSM(fx, fy, ps, fn)`: pone el suelo bajo el personaje en un punto de la pantalla, a tantas unidades por cm).
- **El short: con un reparto en fila, un plano vertical es un personaje.** En el cotejo hay cuatro en fila a 120 cm; en 9:16 cabe uno. El `dx` por tramos de tiempo hace de montaje (Severino con la lupa, «¡Cuac!» Ramiro, «Cuec.» la Copia, Severino, el sello) cortando en las mismas marcas del guion. Y un inserto que en horizontal iba al lado del personaje, en vertical le cae encima: se bajó al pie con un parche de una línea.
- **Miniaturas: el sello de tinta necesita papel debajo.** Morado translúcido sobre un fondo oscuro no se lee; cruzado sobre la cartulina blanca de la Copia, sí. Y lo que va «detrás» de una funda de plástico translúcida se ve a través: el personaje que mira va delante.
- **Mide el pico real del MP4, no solo el del motor.** El limitador deja las muestras en 0,95, pero al codificar a AAC el pico entre muestras del episodio subió a +1,1 dBFS (`ffmpeg -af ebur128=peak=true`). Se arregla sin volver a renderizar: copiar el vídeo y bajar el audio lo justo (`-c:v copy -af volume=-1.6dB`). Añadido a la verificación de cada render: LUFS integrado y pico real por debajo de −0,5 dBFS.

## Operación Tóner (episodio 33, Ramiro 16, 7:49: Ramiro contra su copia plastificada, y pierde)
Tercer episodio del arco de Rejilla sin jefe. Guion hablado antes que el código (109 líneas), contrato (`PRODUCCION.md`) y siete agentes en dos tandas: tres primero (la pelea, lo plastificado y la música) con el primer bloque de escenas, y tres bloques de escenas después, cuando ya existían los dibujos y la tabla de instantes.
- **Un enemigo que no ataca se cuenta con un mecanismo que se vea.** La Copia «no hace: devuelve». Para que se entienda sin sonido, la regla es un dibujo: una barra de luz le recorre la cartulina, el pato impreso cambia a la postura que acaba de ver, y la cartulina da ese golpe. Cada intercambio repite los mismos tres planos (golpe, impresión, vuelta): a la segunda vez el espectador ya sabe lo que viene, y de eso vive la escena.
- **Si el héroe pierde, que pierda por la regla, y que la salida sea otra regla.** No hay golpe final ni rescate: a Ramiro lo tumban sus propias patadas, y lo que lo saca es un reglamento bien leído («lo que no consta, se expulsa»), que ya se había pagado con otro personaje. La única victoria física es pequeña y va antes (una patada a un enchufe). El episodio cierra con lo que el enemigo no puede copiar («Yo me mojo»), no con una promesa de revancha.
- **Un sprite pasado a gris pierde lo que se distinguía por color.** El pato fotocopiado en postura de pelea no se leía: pico, ala y pata eran el mismo gris. Las partes que se mueven se imprimen en tóner denso (casi negro) por encima del sello, y el resto, en gris claro.
- **En una pelea, la música es la rejilla y la imagen dibuja contra ella.** `SON_TN` da para cada intercambio `{ ida, boing, scan: [a, b], vuelta, cae }`, con la vuelta 2,4 s exactos (un compás) después de la ida. Las marcas del guion hablado se quedaron hasta 2 s antes de los golpes: quien dibuja lee la tabla, no las marcas. La tabla se reenvió por mensaje a los agentes de escenas que ya estaban trabajando.
- **Un decorado que cruza tres escenas de tres autores: una función y un estado.** La copistería de la conservación, el duelo y el archivo es la misma sala sin fundidos. Funcionó porque el decorado es una sola función (`dueSalaTN(t, o)`), lo que queda roto por el suelo es otra (`dueRestosTN()`), y el último plano de una escena copia la cámara del primero de la siguiente. Se comprueba dibujando el instante del corte con las dos escenas: tienen que salir 0 píxeles distintos.
- **Lo que un envoltorio hace solo «según la línea anterior» no puede cruzar escenas.** `duplexTN` gira a Madame Dúplex cuando cambia de cara; al empezar una escena comparaba con la última línea de la escena anterior y daba una vuelta de más. Se evita pasando `back: false` fuera de sus líneas de cara de atrás.
- **El contrato fija quién, qué y cuándo; el dónde es de quien pone la cámara.** Otra vez se movieron casi todas las posiciones del módulo común: detrás de un arco o de una máquina nadie se ve desde una cámara baja; un personaje de 2 m con chistera se sale de los planos medios; un becario de 56 cm no llega a una ventana que empieza a 110 (se subió a dos cajas de folios, y es mejor chiste).
- **Usa el modo del decorado que pinta lo que necesitas.** A.L.M.A. solo pinta lluvia en los cristales fuera del modo día: la escena va de «madrugada» aunque sean las siete de la tarde.
- **Lluvia de día: gris, pero con los personajes enteros.** La lluvia va después del decorado (rayas en capas lentas y rápidas, con salpicaduras en la línea del suelo) y más floja en los planos cortos, para no tapar las caras; el reflejo del charco, que de serie sale al 55 %, se sube para que tenga color; y el plano importante se recorta sobre una claridad del fondo.
- **Todo lo plastificado es un mismo sobre.** `fundaTN(x, y, z, w, h, { dentro })` dibuja la funda (brillo que pasa, esquina) y recibe una función que pinta lo de dentro: tarjeta, foto, flor, avión, formulario y ventana comparten brillo y esquina, y la esquina que se levanta es un parámetro.
- **Motor: los ruidos nacían con la ganancia a 1.** `noiseHit` programaba `gain.setValueAtTime(0, at)` sobre un nodo recién creado (ganancia 1): si el ruido arranca justo en una muestra entera, esa primera muestra sale a todo volumen. Un clic de una muestra que el limitador deja en 0,95 y que al codificar a AAC sube por encima de 0 dBFS (el pico real de +1,1 del episodio anterior). Arreglo: `g.gain.value = 0` al crear el nodo. Regla: todo nodo cuya ganancia se automatiza desde `at` nace en 0.
- **Verificado:** 0 errores en el barrido segundo a segundo (470 instantes) y en la reproducción seguida de los diez cambios de escena; 2993 eventos de audio sin errores; de −14,0 a −17,7 LUFS por capítulos, con el pico del motor en 0,85 como mucho; hojas de contacto de toda la película cada 2 s, leídas enteras, además de las de cada agente (una captura por línea de diálogo y cada 0,4 s en el duelo). Pendiente de oído humano: el audio está medido, no escuchado.
- **El short (9:16): cuando alguien corre, la cámara lo sigue sola.** Un plano de perfil con dos personajes a dos metros no cabe en vertical, y un `dx` por tramos de tiempo se adelantaba o se atrasaba a la carrera. El short envuelve `ramDueloTN` para anotar dónde está Ramiro y `camSet` para anotar dónde miraba la cámara de la película; en ese plano dibuja la escena dos veces: una para saber dónde está él y otra ya centrada en él, con aire por delante. Como todo es función del tiempo, la primera pasada no deja rastro.
- **El short: lo que mide por el alto, otra vez.** El marcador del duelo medía sus letras con `H / 300`: en vertical los dos nombres se pisaban. Parche en el `build.py` del short (letras por el ancho, y el marcador por encima de la caja de diálogo, que en vertical va arriba). Regla para la próxima película: los tamaños de pantalla, siempre con `insK()`, que el short ya sabe cambiar de golpe.
- **El short: los módulos que miran el guion de su película.** Tres módulos leían `DLG` (quién habla ahora, qué cara de Dúplex toca); en el short `DLG` es el del short. El `build.py` cambia `DLG` por `DLG_PELI` en esos archivos con una expresión regular, en vez de un parche por línea.
- **Miniatura de «versus».** El mismo personaje dos veces se cuenta partiendo la pantalla: mitad cálida y mitad gris, el mismo rótulo a cada lado y un VS enorme en la raya. Se lee a 160 px de ancho.
- **El arreglo de los ruidos, confirmado en el render.** Con `noiseHit` naciendo callado, el MP4 del episodio salió a −15,5 LUFS y −1,4 dBFS de pico real, y el short a −14,5 LUFS y −1,3 dBFS: sin bajar el audio después. Se sigue midiendo en cada render (`ffmpeg -af ebur128=peak=true`).

## Un pato nunca es suficiente (episodio 34, Ramiro 17, 9:00: Martes de Carnaval; la Copia devuelve la visita)
El primero después del arco de Rejilla sin jefe. Guion hablado antes que el código (146 líneas), contrato (`PRODUCCION.md`) y siete agentes en dos tandas: cuatro primero (los dos patos y los disfraces, el Carnaval y los decorados, la música, y el primer bloque de escenas) y tres bloques de escenas después.
- **Una regla ya enseñada se puede leer al revés, y eso es un giro.** «La Copia no hace: devuelve» era, en el episodio anterior, por qué el héroe perdía. Aquí es la solución: si devuelve golpes es porque le dieron golpes, así que hay que darle otra cosa. El giro no añade nada al mundo: vuelve a mirar lo que el espectador ya vio (tres viñetas del duelo con una flecha y `PRIMERO: ORIGINAL`).
- **Si un personaje solo repite, el diálogo lo escribe el otro.** Las preguntas las devuelve; lo que se le cuenta, lo repite. Eso obliga al pato de pocas palabras a hablar, y cada frase suya se oye dos veces: la segunda vez significa otra cosa («Yo no soy una amenaza»). Los dos pasos que da la Copia son mínimos y por eso se notan: cambia un nombre y elige una palabra antigua.
- **El punto débil sembrado se paga no usándolo.** El héroe llega con el arma (el calor que levanta la esquina), la ocasión se presenta sola, alguien le dice «ahora», y el mismo gesto de pegar acaba en apretarle la esquina. Un plano, sin música, del ¡tic! al plop.
- **Un plano en el que no pasa nada necesita un reloj que lo cuente.** El banco frente al estanque aguanta 5,6 s quieto porque hay un contador (`INCIDENCIAS: 0`) que late tres veces: el espectador espera el cuarto latido y no la acción.
- **Un disfraz para todo el elenco: se cuelga de la caja del sprite, con una tabla por personaje.** `disfrazCV` pone una fedora de cartón y un pico de cartulina a cualquiera (una taza, una cebolla, un reloj, una mandarina con chistera); lo que hace gracia es que a cada uno le queda distinto, y eso es una tabla de talla, torcedura y hundimiento por `id`, no geometría.
- **El decorado de media película, envuelto una vez y con horas.** `plazaCV(t, { hora })` viste la plaza de siempre para cuatro momentos del día (luz, confeti en el suelo, puesto que se vacía, tablado que aparece, farolillos) y devuelve el tono de su `postFx` (`tonoPlazaCV`). Tres agentes la usaron sin tocarla. Cuesta 3–5 ms sobre los 27–33 de la plaza.
- **Un decorado sin `items` se envuelve con una lista propia.** El parque del estanque pinta su agua y no deja meter personajes: `parqueCV` lo dibuja y después ordena y pinta lo que le pasen, y `enAguaCV(put_, z)` recorta por la superficie a quien entra en el agua.
- **Mira qué tapa a quién antes de fijar los sitios.** El tablado detrás de la fuente no se veía (se movió delante); el pase de la cocina mide el doble que los patos (todo pasa en el pasillo, con la cámara dentro); un banco de plaza tapa a tres vecinos; un paseante de 150 cm al fondo parece un concursante más. Se probó la plaza desde cinco cámaras antes de lanzar a nadie, y aun así cada bloque movió gente.
- **La tabla de instantes, anidada por escena.** `SON_CV.CVESP.guardia`: los nombres se repiten entre escenas (`tacs`, `scan`, `vuelve`) y una tabla plana obligaba a prefijos. Arriba solo queda lo común (`tac`, `compas`).
- **La música puede pedir segundos, y el guion se los da.** Varios instantes caen hasta 3 s después de su marca (la duda antes del plop, el redoble antes de «fuera»): la tabla lo dice y la imagen dibuja contra ella. Las pausas del guion hablado tienen que tener aire para eso.
- **Una música que está «en algún sitio».** La charanga va por un bus propio y `lugarCV(t)` le pone volumen y filtro según dónde está la cámara (plaza, terraza, parque, cocina): el pueblo suena continuo aunque la escena cambie, y se puede cortar en seco.
- **Un lecho tonal es una nota.** El zumbido del horno (senos graves) medía tanto como las voces; en los silencios, solo ruido. Y un golpe aislado que sale del silencio marca más pico que su volumen (el compresor tarda): los «tac» sueltos, bajos.
- **Reanudar agentes parados.** Un límite de uso paró a los cuatro agentes de la primera tanda a medias; sus archivos estaban en disco. Se guardó lo que había, y al día siguiente se les mandó un mensaje para que siguieran desde donde estaban: ninguno rehízo nada.
- **Verificado:** 0 errores en el barrido segundo a segundo (541 instantes) y en la reproducción seguida de los once cambios de escena; 2974 eventos de audio sin errores; de −14,0 a −17,7 LUFS por capítulos; hojas de contacto de toda la película cada 2 s, leídas enteras, además de las de cada agente (una captura por línea de diálogo). Pendiente de oído humano: el audio está medido, no escuchado.
- **El short (9:16): la cámara va sola con quien habla.** En vez de un `dx` por tramos de tiempo, el short envuelve los dibujos de personaje (`copiaCV`, `ramiroCV`, `vecTP`, `duplexCV`) para que anoten dónde están, dibuja cada cuadro dos veces (una para saber, otra ya encuadrada) y centra la cámara en quien tiene la línea del guion en ese instante. Los planos de acción llevan una orden corta por tramo: `{ s: 'copia' }` (va con ella) o `{ m: ['ramiro', 'copia'] }` (en medio de los dos). El montaje vertical de cinco tramos salió a la primera.
- **El short: para que quepan dos, alejarse lo justo… o acercarlos.** Con `{ m }` la cámara calcula cuánto cabe a su escala y se aleja (multiplica el zoom y la altura del encuadre) hasta que entran los dos con margen. En el número del espejo quedaban pequeños (220 cm entre ellos): como la escena lee sus sitios al dibujar, el short le cambia uno durante ese tramo (130 cm) y saca del cuadro a dos vecinos del fondo. Regla para las escenas: leer las posiciones compartidas al dibujar, no copiarlas en constantes al cargar.
- **El short: lo que no cabe en imagen, que lo diga un rótulo.** En vertical, un plano de dos deja medio cuadro de suelo: ahí va la frase que explica el gag («TODO LO QUE ÉL HACE… …ELLA LO DEVUELVE»), en dos golpes, el segundo sobre el remate.
- **Miniaturas: contar con una fila.** «16 RAMIROS» son cinco vecinos con el mismo sombrero de cartón, el intruso en su hueco un paso por delante, y el de verdad mirándolos desde una esquina. Los tamaños se piensan en unidades de pantalla antes de dibujar (un personaje de 55 cm a 11 unidades por cm ocupa dos tercios del alto: tapó todo en el primer intento).
- **El confeti pesa en el MP4.** Cientos de piezas pequeñas que giran por todo el cuadro son lo peor para el códec: con `--crf 18` el episodio (9:00) salió en 469 MiB, más que ninguno. Se recomprimió la imagen a `-crf 20 -preset slow` copiando el audio (325 MiB; 39 dB de PSNR contra el maestro en el peor cuadro). Con mucho confeti, lluvia o nieve, renderizar ya con `--crf 20`. Los picos de audio, bien a la primera: −2,4 dBFS reales en los dos vídeos.


## Nunca digas cuac jamás (episodio 35, Ramiro 18, 8:50: San Valentín; un Cyrano con una fotocopia)
Guion hablado antes que el código (144 líneas), contrato (`PRODUCCION.md`) y siete agentes en dos tandas: cuatro primero (el registro y el apuntador, los decorados y la utilería, la música, y las cuatro primeras escenas) y tres bloques de escenas después.
- **Antes de escribir, cuenta lo que ya se dijo.** La premisa era «Ramiro no sabe decir te quiero», y el canon decía otra cosa: lo dijo hace nueve episodios («La quiero mucho»). Contando sus líneas a Rosa salió el episodio: 115 frases, todas de usted, y ella lo tutea desde Reyes. Lo que faltaba no era la frase sino el tú. Una serie larga ya tiene sus propios datos; buscarlos antes del guion da premisas que no se pueden inventar.
- **Un personaje que solo devuelve es un archivo, y un archivo se puede consultar.** Todo lo que dice la Copia en este episodio lo dijo Ramiro de verdad en un episodio anterior (la regla va en la cabecera de `dialogos.py`). De ahí salen el número cómico (el registro, dicho en mitad del parque), la carta (un centón de frases suyas) y el apuntador. Y lo que el archivo no tiene («De tú: no consta») es justo lo que el héroe tiene que hacer solo.
- **Lo que un personaje decide no hacer se cuenta con un letrero y un silencio.** `¿REGISTRAR?` con un cursor que duda, y `NO`. La música lo sostiene: el vals se queda colgando de la dominante mientras el cursor parpadea y solo contesta después del NO. La decisión de partir el tema la tomó quien hacía la música, contra el contrato, y era mejor: el contrato dice qué tiene que pasar, no cuántos segundos.
- **Un silencio se dibuja.** De «Llevo desde Reyes…» a «...Te quiero» la tabla de sonido da un tramo (`calla`) sin un solo evento salvo el mar; la imagen hace lo mismo: plano fijo, sin empuje ni parpadeos, y solo se mueven el agua, la vela y un pico. Los gestos de ese tramo (apagar la barra, el paso atrás, el sombrero) tienen instante en la tabla aunque no suenen.
- **Una máquina de escribir necesita un instante por carácter, con el texto al lado.** `SON_NC.NCCAR.carta.c1` trae 41 instantes para 41 caracteres (espacios incluidos) y `textos.c1` la frase: el sonido, la hoja en pantalla (`hojaPantNC` con `ts`) y quien teclea (`faseTeclasNC`) leen la misma lista y no se pueden desincronizar. Los títulos y el cartel van igual, con las teclas en las semicorcheas del tema.
- **Lo que se escribe en escena se escribe de verdad.** La carta se teclea durante el dictado, con sus tres frases tachadas; el inserto final enseña esa misma hoja, quieta. Quien hizo la música se negó a hacer sonar una ráfaga falsa en el inserto: la hoja dice la verdad en cualquier plano.
- **Un inserto largo, en media pantalla.** Una hoja que se teclea durante 40 s no puede tapar a quien dicta: va en una franja (42 % del ancho) y el plano de quien habla, en el resto. Ojo: esa franja supone 16:9.
- **Esconder a alguien debajo de una mesa es un problema de orden, no de dibujo.** La mesa del mantel largo se pinta en tres pasadas (sillas, lo de debajo, mantel, lo de encima) y deja dos ganchos (`debajo`, `encima`); la rendija de luz va después del mantel o no se ve. Con el radio previsto (50) tapaba a los dos comensales: 40, probado desde cámara.
- **Gente de pie sobre una tarima:** la sombra de serie cae en el suelo de la calle (30 cm más abajo) y el orden por profundidad necesita su propia clave (`zsTerrazaNC`). Quien pasa por delante de una mesa con la clave de los sentados queda tapado.
- **Dos trampas de los decorados con hora.** `drawBruma` pinta el sol poniéndose hasta las 20,9 (un disco detrás de la mesa en plena cena): se repinta ese trozo de cielo. Y el reloj de `drawPlaza` suma `t` a la hora: para que marque las 19:59 hay que compensarlo.
- **La segunda tanda puede salir cuando la tabla de sonido existe, no cuando la música está acabada.** Se lanzó con los nombres de `SON_NC` ya escritos y se congelaron al entregar; los instantes llegaron después por mensaje. Y el reparto del contrato se puede corregir al lanzar: una escena pasó de un bloque de 189 s a otro de 78.
- **Imagen y sonido tienen que cortar en el mismo sitio.** `lugarNC(t)` decide los lechos por lugar; si la escena corta de la cabina a la plaza antes que él, la plaza suena a cabina. Al integrar, comparar los cortes de cada escena con la lista del sonido.
- **Verificado:** 0 errores en el barrido segundo a segundo (530 instantes) y en la reproducción seguida de los cambios de escena y de los cortes a la cabina (14 tramos); 2945 eventos de audio sin errores; de −14,5 a −17,5 LUFS por capítulos, picos por debajo de 0,75; hojas de contacto de toda la película cada 2 s, leídas enteras, además de las de cada agente. Pendiente de oído humano: el audio está medido, no escuchado.
- **El short (9:16): los insertos de pantalla se recolocan, no se reencuadran.** Las fichas del registro iban a la derecha y la cuenta junto a un primer plano: en vertical no caben al lado de nadie. El short envuelve las funciones de inserto (`registroNC`, `cuentaNC`) y les cambia sitio y tamaño por tramo (las fichas, debajo de los dos; la cuenta, debajo de Ramiro), y el divisor de `insKSS` baja para agrandar la letra (700 en vez de 1320). La caja de diálogo va arriba: los rótulos propios, abajo o ninguno.
- **El short: la escala del encuadre sale de la profundidad real.** Para saber cuánto cabe hay que dividir por la distancia de la cámara al personaje, no a una profundidad fija: en la terraza (z 1335, cámara a 1010) la cuenta vieja daba un zoom absurdo. Cada personaje anota su `x` y su `z`. Y los patos del estanque también se dibujan con `ramiroCV`: el dibujo propio de la escena manda sobre el genérico al anotar quién es «ramiro».
- **El short: plano de dos, encuadre fijo.** Si la cámara se pone «en medio de los dos» con sus posiciones del momento, cuando uno salta hacia el otro el encuadre bombea. Con los dos sitios fijos (`fx`) el plano es de verdad fijo, y además puede acercarse (`max` > 1) cuando la película los tenía pequeños para dejar sitio a las fichas.
- **Miniatura: un plano de la película, más cerca.** La del episodio no se compone desde cero: llama a la escena en el instante del mantel levantado con la cámara envuelta (corrida y con zoom), le sube la luz con una capa `screen` y apaga una franja para el texto: «CENA PARA DOS …Y UNA FOTOCOPIA».
- **Sin confeti, el MP4 cabe.** 8:50 a `--crf 18`: 330 MB (el episodio anterior, con confeti, 469).

## Sin tiempo para marchitarse (episodio 36, Ramiro 19, 9:18: el clavel se marchita en Rejilla; Blas)
Guion hablado antes que el código (125 líneas), contrato (`PRODUCCION.md`) y nueve agentes en dos tandas: cinco primero (Blas y la Copia, los decorados de Rejilla, la utilería con la plaza y los insertos, la música, y las tres primeras escenas) y tres bloques de escenas después.
- **Un personaje secundario aguanta un episodio si se le da lo contrario de lo que siempre hace.** Blas solo pregunta (lleva 438 preguntas numeradas); la Copia solo devuelve las preguntas. El episodio cambia los papeles: él afirma por primera vez («No es una pregunta») y ella pregunta por primera vez («...¿A qué?»). Las dos frases las registra la megafonía igual: «Primera registrada».
- **Las reglas viejas, con un objeto nuevo.** «El calor levanta las esquinas» y «Una copia no se moja» venían de episodios anteriores; aquí las paga un vaso de café bajo una ventana y una frase de Ramiro que estaba en el registro de la Copia («Yo me mojo»). Antes de escribir, se buscó en el canon qué se había dicho del agua, de las plantas y de las torrijas en Rejilla: salió casi todo el guion.
- **Solo color en lo que cambia.** Rejilla va en gris (`saturation` a pantalla completa, a ≈ .9) y se repinta encima lo que cambia: el clavel, las torrijas, el agua. El decorado acepta `color(put_)`, que **pinta en el acto** después del gris; los personajes se llaman dos veces, la segunda con `capa: 'color'` para que solo repinten lo que llevan en la mano. Lo repintado queda por delante de todo lo gris: hay que vigilar que nadie gris tenga que pasar delante.
- **Un reloj de gotas.** La escena de la planta 30 dura 113 s y su reloj son 31 gotas que la música coloca una a una (`SON_MT.MTGOT.gotas`): la primera se forma en la marca y tarda casi dos segundos en caer (es el chiste); las demás siguen de fondo hasta el giro. El nivel del vaso no lo calcula la escena: lo da la música (`sonNivelMT(t)`), que es quien hace sonar cada gota.
- **El corte de sonido decide el plano.** `lugarMT(t)` da los cortes que el sonido da por hechos; la entrada de la lluvia (de sorda a clara, con agudos, y el hilo musical que se corta) es un corte seco que la imagen sigue al fotograma.
- **Un silencio se dibuja congelando.** Para los tres segundos antes de «...¿A qué?», la escena pinta todo en el instante del corte y solo deja correr el tiempo para el cursor y una gota.
- **La caja de diálogo de quien no tiene cuerpo:** `POS.megafonia = H` la pone arriba (con 0 sale abajo). El contrato lo decía al revés y cada agente lo tuvo que descubrir.
- **Un límite de uso a mitad de la segunda tanda.** Los tres agentes de escenas y el de las primeras escenas se pararon por el límite de uso del modelo; los de escenas aún no habían escrito nada. Se pararon, se relanzaron con otro modelo con el mismo encargo (y las notas de la música, que ya estaban en el contrato), y la revisión final de las primeras escenas la hizo la integración. Las notas de cada módulo en `PRODUCCION.md` son lo que permite cambiar de agente a mitad sin perder nada.
- **Verificado:** 0 errores en el barrido segundo a segundo (558 instantes) y en la reproducción seguida de los cambios de escena; 3883 eventos de audio sin errores; de −15,1 a −17,5 LUFS por capítulos, picos por debajo de 0,65; hojas de contacto de toda la película cada 2 s, leídas enteras, además de las de cada agente. Pendiente de oído humano: el audio está medido, no escuchado.
- **El short (9:16): solo cuenta quien sale en el plano horizontal.** La cámara vertical se va con quien habla o se pone entre los dos, pero una escena dibuja a veces personajes fuera de su plano (de pie al otro lado de la sala, o en llamadas de prueba que no pintan, con `noMark`): si cuentan, la cámara vertical se va lejos o se aleja hasta que todo quepa. Se anota a cada personaje solo si su `x` cae dentro del plano horizontal a su profundidad (`889 / ps(z)` cm del centro). Y en los planos sin personajes que son el chiste (la esquina de la ventana que se levanta) la cámara vertical no se mueve.
- **El short: las voces se retocan a la hora de la película.** La música retoca los bleeps de cada línea (la megafonía por bocina, la subida de «¿A qué?») buscándolos por la hora de la película; el short prepara los bleeps del guion de la película, deja que la música los retoque y después los mueve a su hora.
- **Un render cada vez, y esperar al proceso, no al texto del registro.** Esperar a que aparezca «listo» en el registro del render dio por terminado el episodio cuando no lo estaba (la palabra salía antes); se lanzó el short a la vez y la máquina, sin memoria, tiró el episodio a dos tercios. Se espera a que el proceso haya terminado y exista el archivo.

## Panorama para mordisquear (episodio 37, Ramiro 20, 6:54: Tequila, el conejo, y su bar de cine negro)
Guion hablado antes que el código (95 líneas), contrato (`PRODUCCION.md`) y ocho agentes en dos tandas: cinco primero (Tequila y Ramiro, el bar y la plaza a las horas, la utilería e insertos, la música, y las tres primeras escenas) y tres bloques de escenas después.
- **Un personaje nuevo entra de verdad si el mundo ya tenía su hueco.** Tequila es el conejo de un espectador que se ha visto la serie entera; en la serie es eso mismo: en Rejilla recortaba de noche los casos de Ramiro que llegaban en el siete. Lo echan «por exceso de pelo» (como a Don Próspero, «por exceso de amabilidad»: «Somos lo peor de esa ciudad»), llega en el mismo siete que cerraba el episodio anterior y se sienta en el mismo banco. Nada de él se inventa contra el canon: se busca en el canon lo que ya estaba.
- **Un sprite a partir de una foto: los rasgos que lo identifican, exagerados.** Del conejo real (cabeza de león) quedan la silueta en pan de molde, la melena alrededor de la cara, las orejas cortas y oscuras y el lomo canela; los colores, algo más saturados que la foto para que se lea en plano pequeño. De frente, cara gris en lana blanca puede leerse como oveja: lo que lo hace conejo son las orejas.
- **El chiste visual de «el espectador lo ve y el detective no» necesita su plano.** Cada mordisco va en un plano donde Ramiro y la planta están juntos, y Ramiro mira a otra parte (duerme, mira el reloj, mira a Rosa); la planta, sin parámetros, sigue sola la película con los instantes de la música (`macetaMQ` lee `SON_MQ`), así ningún plano la pinta en otro estado.
- **Cada estado de un objeto que cambia tiene que leerse en el plano más lejano en que sale.** El esqueje de lejos se dibuja 1,3 veces más grande; el último estado («un palito») no puede tener nada verde que parezca hoja.
- **Cine negro con lamas: dos pasadas.** Las rayas de luz fuertes solo en la pared del fondo (antes de los personajes) y suaves (30 %) por encima de todo: si van fuertes sobre los personajes, se les apaga la cara.
- **Un neón: lo apagado, oscuro, y la regleta por encima.** Los tubos apagados claros, bajo el velo de la noche, se leen como encendidos; la regleta que cruza las letras las tacha.
- **Un sitio nuevo de una ciudad que ya existe va en su sitio de la ciudad.** El bar empezó como una casa nueva suelta delante de la parada (era lo cómodo para la cámara del banco) y el director la vio «en mitad de la plaza y de la nada». Se pasó a un bajo de la fila de fachadas, junto a un edificio que el público ya conoce (a la derecha del Teatro Principal): el local pinta solo su planta baja y su neón sobre la fachada que ya estaba. Lo que eso cambia: los planos del local se mueven con él (son `cEnc` con la cámara de frente: se traslada sujeto y cámara a la vez), los recorridos largos se cortan (el personaje sale de un plano y aparece en el siguiente) y los planos con el banco y el bar a la vez se calculan para que quepan los dos (con `cEncXCB`, despejando la cámara y el desplazamiento de las dos posiciones en pantalla que se quieren).
- **Un rótulo de hora y la primera caja de diálogo no pueden coincidir** si los dos van arriba: el rótulo se acorta para que acabe antes de la primera línea.
- **El short: un plano descentrado engaña a la cámara vertical.** Los planos hechos con `cEncXCB` no miran de frente (`tx`): la cámara vertical que se va con un personaje tiene que medir dónde cae en el plano, no su distancia al eje de la cámara (`x − cam.x + tx / ps(z)`). Y en vertical también cuentan las cosas que son el chiste: la planta entre Ramiro y el conejo y el vaso que se desliza se anotan como un personaje más, y el encuadre de varios abarca de la primera a la última.
- **Verificado:** 0 errores en el barrido de medio en medio segundo (828 instantes) y en la reproducción seguida de los cambios de escena; 2140 eventos de audio sin errores; de −15,1 a −17,5 LUFS por capítulos, picos por debajo de 0,65; hojas de contacto de toda la película cada 2 s, leídas enteras. Pendiente de oído humano: el audio está medido, no escuchado.

## Dr. No Consta (episodio 38, Ramiro 21, 8:49: el final de la saga de Rejilla y de la segunda temporada)
Guion hablado antes que el código (91 líneas la primera versión, 114 la segunda), contrato (`PRODUCCION.md`) y ocho agentes en dos tandas; la segunda versión, con otros nueve.
- **Un final de saga se escribe con lo que ya estaba.** Todas las reglas del episodio venían de episodios anteriores: «quien firma, manda», «no pueden constar dos: la otra, al archivo», «una copia no se moja» (las de papel sí), «una fotocopiadora que se ve en un espejo se atasca, y cuando el original se atasca sus copias se quedan en blanco», «la Copia devuelve». La idea del final llevaba apuntada desde el episodio 34 («Alguien firma la orden»); se buscó en los `GUION.md` de la saga qué se había dicho de la orden, del Gran Escáner, del espejo y de la fuente, y salió el guion entero. El villano es la Copia de antes (la que no se mojó ni preguntó), y gana la Copia de ahora atascándose.
- **Dos personajes casi iguales en el mismo plano: diferencia en el contraste y en una marca grande.** La Reserva es la Copia más fría y más dura, con una banda de sello oscura con letras blancas que se lee de lejos; bajo el gris de Rejilla el color del sello se pierde, así que la diferencia no puede estar en el color.
- **Las copias de un personaje se pasan a gris una vez por fotograma de sprite** (caché por personaje, cara y fotograma) y se dibujan como lienzo: seis copias grises cuestan 0,2 ms.
- **Cuando la imagen y el sonido van con agentes distintos, los instantes que cruzan se comprueban a mano.** Los ¡CHOF! de la fuente sonaban antes de que el agua llegara (el sonido usaba sus propios tiempos y la fuente el suyo, `mojaEn`), y el texto que se escribe en la orden aparecía cinco segundos antes de que la megafonía lo dijera. Los dos se vieron en los informes de los agentes, no en las capturas.
- **Verificado:** 0 errores en el barrido de medio en medio segundo (746 instantes) y en 18 tramos de reproducción seguida; 1867 eventos de audio sin errores; de −14,5 a −16,5 LUFS por capítulos, picos por debajo de 0,75; hojas de contacto de toda la película cada 2 s. Pendiente de oído humano: el audio está medido, no escuchado.

### La segunda versión: el director pidió pelea
- **Un final de temporada necesita una subida, no solo una idea.** La primera versión resolvía la saga con ingenio (el espejo, el «Cuac») pero sin acción; la nota fue «le falta sazón». Se rehízo alrededor de una escalada: plaza → camión en marcha → toque de queda → bóveda → vestíbulo → los becarios se rebelan → tejado. Cada tramo sube lo que está en juego (los vecinos, Rosa, el pueblo, ellos dos, Rejilla entera).
- **Para rehacer sin tirar, se reescribe el guion hablado y se conserva todo lo que sigue sirviendo.** El prólogo, los títulos, el tejado y el «Cuac» se quedaron con sus marcas nuevas. El contrato añadió una sección «SEGUNDA VERSIÓN» con los cambios de nombres y de escenas. Los módulos viejos que ya no se usaban (la escena del bar) se borraron, para que no quedaran nombres sin usar.
- **Las peleas se escriben como datos, no como animación.** Un kit común (`12_pelea.js`) recibe la lista de golpes (`t`, quién, a quién, tipo, cómo cae) y lo dibuja todo: la anticipación, el impacto, la onomatopeya, el vuelo y la bola de papel. La música publica los instantes (`SON_DN.*.golpes`, en negras de ♩ = 160) y la escena solo elige quién pega. Así, cuatro agentes hicieron cuatro peleas que se parecen.
- **El golpe doble se lee si el segundo va 0,07 s después**, no a la vez: a la vez parece un solo golpe y con más retraso parece un eco.
- **Si el enemigo nunca pega, la pelea aburre.** En el camión, el Ramiro gris devuelve cada golpe una negra después; en el vestíbulo, tres veces una copia les pega a ellos. Esos golpes tienen que sonar: si no, parecen un fallo de animación.
- **Las multitudes se ven por pisos y por filas, no una a una.** Los tres pisos de becarios son filas con sitios fijos y estados por tiempo (mirar, murmurar, lanzar, bajar). La lluvia y los aviones son una sola capa en el mundo y otra en pantalla.
- **El silencio también es una pausa de la música.** En «Una copia no se moja.», «¡Deja de copiarme!» y la lluvia que entra, la música se para (`pausas`) y vuelve en el primer compás después del golpe.
- **La mezcla de acción se mide con las voces aparte.** Con la primera mezcla, la música de acción tapaba las voces: medidas con ebur128, solo voces frente a todo lo demás, sobresalían +0,3 LU en la plaza y −1,4 en la fuente. Se bajó la acción a v 0,3, y además la música se agacha mientras se habla (`hablaDN`). La referencia es que la voz sobresalga unas +4 LU.
- **Verificado (segunda versión):** el barrido de medio en medio segundo (1058 instantes, 0 errores) y 12 tramos de reproducción seguida, todos a través de los cortes, sin errores; más de 4500 eventos de audio sin errores; de −14,4 a −16,4 LUFS por capítulos, picos por debajo de 0,7; hojas de contacto de toda la película cada 2 s. Pendiente de oído humano.

## Alta voz (la película final de la serie, 32:30: la voz de los altavoces era una máquina de 1962)
El director pidió una película larga y emocional para cerrar la temporada, sin límite de duración. Se hizo en cuatro bloques (prólogo y acto I, acto II, acto III, epílogo y canción), cada uno con su sección en `PRODUCCION.md` y revisión del director entre bloques, con veinte agentes en total.
- **Una película de media hora se rueda por bloques con contrato, y el contrato fija lo que cruza.** Cada bloque tiene su tabla de tiempos, su reparto de archivos y sus firmas. Cuando dos agentes trabajan a la vez sobre lo mismo (la canción y su montaje), el contrato fija las secciones por tiempo antes de empezar: la música las publica en `SON_AV.AVFIN` y el montaje las usa como respaldo. Así nadie espera a nadie.
- **Quien dibuja un sitio primero lo publica como función, y los demás la usan.** La planta 100 la rodaron dos agentes (la escena de la máquina y la explosión) y salió con dos decorados distintos. Se arregló haciendo que la segunda llamara a la función de la primera (`cienClubAV`), con guarda y con su versión de respaldo.
- **El montaje va el último en el orden de módulos.** Para que cupieran los módulos del epílogo y la música nueva, `70_pelicula.js` pasó a ser `99_pelicula.js`. Los módulos de música posteriores se enganchan a la primera por ganchos (`GANCHOS_AV = { eventos, init, lechos }`), sin editarla.
- **Un formato de tiempos que cambia a mitad de rodaje rompe a quien lo lee.** La música cambió la forma de `vasos` (de pares a una lista) y la cámara del bar se quedó en NaN. Quien lee tiempos de otro agente acepta las dos formas, comprueba que cada valor es un número y, si no, usa sus propias marcas.
- **Para cambiar un decorado prestado sin tocar su archivo, se sustituye una función solo durante la llamada y se restaura en un `finally`.** Así se quitaron las rayas de persiana que `barMQ` pinta encima de todo y las láminas de plástico de `vestibuloBecasDN`.

### Las peleas (nota del director: «se repite mucho el mismo golpe»)
- **Nunca dos golpes iguales seguidos.** Hay ocho tipos (canto, voladora, giro, aletazo doble, cabezazo, barrido, fedora bumerán, agarra y rasga) y la rejilla de golpes de la música los reparte.
- **El papel se rompe:** Ramiro gana a las copias de papel con facilidad (¡RAS!). Lo que los pone en peligro es que **son demasiados**, no que sean fuertes. La Copia 3 no es más dura, solo más rápida: copia el golpe antes de que acabe.
- **En una multitud gris el protagonista se pierde.** Ramiro lleva su propia luz, la sala se oscurece durante la pelea, los golpes que importan van en plano corto con el mundo congelado 0,22 s en el impacto, y lo que hay entre la cámara y el sujeto se quita.

### Los planos que importan
- **Mira qué hay detrás del plano más importante.** El abrazo de Ramiro y Rosa salió encuadrado contra el costado naranja del autobús: se leía el autobús, no la emoción. El motor solo mira hacia +z, así que no se puede girar la cámara. Se quitó lo de detrás (el siete se va en cuanto baja Ramiro), la cámara bajó a 12 cm y se puso un contraluz dorado: detrás queda la plaza al amanecer.
- **Las multitudes tapan los planos cortos.** En el primer plano de Doña Paz, una cabeza de becario llenaba la pantalla. Ahora los becarios a menos de 1,4 m de la cámara desaparecen y los que están a menos de 2,6 m se funden.

### La canción final
- **La ventana de −14 a −16 LUFS es para diálogo y acción, no para una balada.** La primera mezcla de «Lo que no se apaga» subía solo de −16 a −14 y no crecía. La segunda va de −20 en la intro a −13 en el clímax (rango de loudness 7,7 LU), y la canción entera integra −14,9.
- **Con el compresor del máster, lo tranquilo se baja y lo grande se llena.** Por debajo del umbral el compresor no trabaja, así que bajar el piano y la voz de la intro baja el nivel casi decibelio por decibelio. Arriba cada décima cuesta mucho, así que el clímax crece sumando capas.
- **El golpe se prepara con un respiro.** En la última corchea antes del estribillo grande calla todo menos la voz; en el golpe entran a la vez el coro y la batería: +4,4 dB y +11 dB de brillo por encima de 3 kHz en el mismo tiempo.
- **El crecimiento se mide también en bandas, no solo en LUFS.** La energía por encima de 3 kHz pasa de −35 dB en la intro a −24,5 en el clímax.
- **`createPeriodicWave` normaliza:** más armónicos dan menos nivel, no más.
- **Para una canción, la mezcla va por secciones** (`MEZCLA_AV4`: el nivel de cada capa en cada sección), sin tocar las notas.

### Memoria y agentes
- **Una película de media hora ocupa unos 3,2 GB por navegador.** Con cinco o seis agentes probando a la vez, el OOM-killer del cgroup mata navegadores (`Target crashed`, `Target page… closed`). No es una fuga de la película: se ve en `dmesg`, y midiendo el propio navegador por CDP (`SystemInfo.getProcessInfo`) el renderizador queda estable. Medir con `ps` todos los chrome mezcla los de otros agentes.
- **La regla:** antes de abrir un navegador, `free -m`; si `available` baja de 4500 MB, no se abre. Un navegador por agente, cerrado siempre. Nunca un `pkill` general, ni borrar de `dist/` lo que es de otro.
- **Un agente cortado por un error de la API se retoma con un mensaje:** su trabajo sigue en disco.
- **Un pico de un segundo cada medio segundo no siempre es un cuadro caro.** En un bucle que no presenta (el barrido), Chrome acumulaba unos 30 cuadros del bar y los rasterizaba de golpe: el bar no forzaba el raster, y otras escenas sí, sin querer, al copiar el lienzo para su luz de noche. Copiar un píxel del lienzo a uno de 1 × 1 al final de cada cuadro reparte el raster; además, la escena se precarga dibujando un cuadro de cada plano en `LOAD_AV`. El corte de la imprenta al bar pasó de 1681 ms a 65 ms.
- **De noche, lo caro es componer la capa de luz:** cuenta las llamadas a `LGT` y su tamaño. Y `vplaneSW` (las caras de las fachadas en escorzo) puede costar 60–75 ms en una calle; las escenas de calle lo apagan mientras duran y lo restauran.
- **Verificado:** el barrido de medio en medio segundo de toda la película (3901 instantes, 0 errores) y 22 tramos de reproducción seguida a través de todos los cortes, sin errores; 17 231 eventos de audio sin errores; de −14,0 a −15,7 LUFS por capítulos (la bóveda, −17,6, y la canción, más bajas a propósito), picos por debajo de 0,85 (en la cúpula, la puerta y la tinta que prende llegaban a 0,86–0,90 según el ruido: se bajaron y queda en 0,76; con ruido aleatorio el pico varía de una pasada a otra, así que se mide dos veces); hojas de contacto de toda la película cada 10 s y de cada escena cada 0,5–2 s. Pendiente de oído humano: el audio está medido, no escuchado.

### El short y las miniaturas
- **El short (`alta-voz-short/`, 0:59) decide el encuadre vertical por el nombre del plano de la película,** no por tramos de tiempo: las escenas ya publican su lista de planos (`ciePlanoAV`, `cupPlanoAV`, `dyuCorteAV`) y el short dice qué hacer en cada uno (`{ s: 'ramiro' }`, `{ m: ['rosa', 'ramiro'] }`, `{ x, z }` para la cúpula). Así la cámara vertical solo cambia donde la película corta, nunca a media toma.
- **Anotar quién está dónde, en lo más bajo:** envolviendo `pxDraw` y `posMark` se anota casi todo el elenco sin tocar una escena. Lo que se pinta con su propio lienzo (el abrazo, `mnaAbrazoAV`) o no es un personaje (la punta del fuego que corre por la tinta, `cupulaAV().frente`) necesita su envoltorio.
- **Al alejarse para que quepan dos, el grupo cae al fondo del cuadro.** Con la altura de la cámara y su `ty` se sabe dónde cae el medio de cada uno, y el short lo pone a la altura que pide el plano (`yPant`). Para acercarse (un plano general donde Ramiro es un punto), lo mismo con `zk` > 1.
- **Memoria: una película de media hora más lo que pinta de todas las anteriores no cabe al lado de un render.** Con la carga entera el navegador del short llegaba a 3 GB y el OOM lo mató mientras se renderizaba la película. El short salta 47 cargas de decorados que no salen en sus tramos (`OMITE_SAV`): pico de 2,4–2,7 GB. Se comprobó píxel a píxel contra capturas con la carga entera (93 cuadros, iguales). Además, las pruebas llevan una guardia (`pruebas/guardia.js`): no abren el navegador con menos de 4,5 GB disponibles y cierran el suyo si bajan de 1,3 GB.
- **Las miniaturas, en dos pasadas:** la máquina mide 250 cm y Ramiro 46, y con una sola cámara no se ven los dos con Ramiro grande. Primero el Club con una cámara propia sobre la máquina y sin Ramiro (`cieRamAV` anulado durante la llamada); después Ramiro con el farol (`ramiroCV`) delante, con la suya. Un filo rojo hecho con la silueta de otra postura (la de `ramiroKF`) dejó píxeles rojos sueltos alrededor del sombrero: el rojo va detrás, como halo.
- **El primer cuadro del short ya es el gancho:** sin fundido de entrada y con el rótulo puesto desde el cuadro 0, porque es el que se ve al pasar el dedo (el short abría con 0,2 s de negro).
- **Un render cortado a medias se rescata sin recodificar.** El contenedor se reinició con el 72 % de la película hecho. Las partes de `video.py` (`p00.mp4`, `p01.mp4`) quedan sin `moov` y ffmpeg no las abre, pero el `mdat` (que empieza en el byte 48) es una lista de NAL con su longitud delante:
  1. Se leen hasta el último fotograma clave completo (un slice por fotograma; con GOP cerrado, todo lo anterior a un IDR está entero).
  2. Se les ponen delante el SPS y el PPS de un vídeo de dos fotogramas codificado con la misma orden. Se comprueba que el SEI de x264 (la línea con todas sus opciones) es idéntico, y así lo es también el SPS.
  3. Se vuelven a empaquetar con PyAV, con el pts sacado del orden de presentación y el dts del de decodificación. `ffmpeg -fflags +genpts -r 60 -i x.h264 -c copy` no sirve: pone pts = dts y descarta los primeros fotogramas.
  4. Se renderiza lo que falta con `video_part` de `video.py` y se une con el concat de ffmpeg y el `audio.wav`, que ya estaba hecho.

  Para comprobarlo sin decodificar, se casan los tamaños de los paquetes de la salida con los de las partes: el concat añade 44 bytes (SPS y PPS) a cada fotograma clave de las partes que no son la primera. Así se vio que solo faltaban los 3 últimos fotogramas, que `-shortest` corta siempre. Se ahorraron dos horas de render.
- **El título en LED se lee a 320 px** si los LED son gordos (radio 0,46 del paso) y llevan una placa oscura detrás; en vertical, en dos líneas (ALTA / VOZ).
- **Verificado:** 0 errores en el barrido de cuarto en cuarto de segundo (237 instantes) y en la reproducción seguida (3548 cuadros); 732 eventos de audio sin errores; −14,6 LUFS y 0,71 de pico en dos medidas (por tramos, de −12,9 en «Buenos días, Almagre» a −16,4 en el bar); hoja de contacto cada segundo y capturas a 1080 × 1920. Pendiente de oído humano.

## El Exportador (película → MP4 con ventana, cola y reanudación, 2026)
El render de *Alta voz* (32:30 a 60 fps) se cortó al 72 % cuando se reinició la máquina, y hubo que rescatarlo a mano. El Exportador (`exportador/`) nace para que eso no vuelva a costar horas.

**Cómo trabaja**
- **Un render largo va en bloques que se pueden reanudar.** Cada bloque de imagen (de 10 a 30 s) es su propio MP4 y se marca con un `.ok` al cerrarse bien. El sonido va en tramos de 30 s, guardados en disco con su `.ok`.
  - Todo vive en `<vídeo>.partes/` con un `plan.json`: los ajustes, más el tamaño y la fecha del HTML. Si algo cambia, se empieza de cero; si no, se rehace solo lo que falta.
  - El tamaño del bloque depende solo de la duración, no de cuántos navegadores haya: al reanudar sale el mismo reparto aunque haya otra memoria libre.
  - Se probó matando el proceso a mitad, como en un apagón. Al volver, el bloque terminado se aprovechó y el vídeo final tenía exactamente sus 2899 fotogramas.
- **Los navegadores toman bloques de una cola, no tramos fijos.** El que acaba antes coge el siguiente, y nadie espera a nadie. Los tramos fijos de `video.py` dejaban un navegador parado si su mitad era más ligera.
- **Varios trabajadores en un bucle asyncio no pueden escribir a ffmpeg con `stdin.write` bloqueante:** uno para a todos. Se usa `asyncio.create_subprocess_exec` y `drain()`.
- **La velocidad se mide desde el primer fotograma, no desde que se abre el navegador.** Si no, la carga de los decorados (20–40 s) da «1 fps, quedan 50 min». El tiempo que queda es el mayor entre lo que falta de imagen y lo que falta de sonido.

**Cómo se comprobó**
- **Dos renders del mismo sonido no son iguales muestra a muestra:** las películas usan ruido aleatorio. Se comparan por correlación, que da ≈ 1,00 con desfase 0, y por volumen. Solo los tramos de puro ruido salen sin correlación, al mismo nivel.
- **La imagen se comparó con la de `video.py` en el mismo tramo:** PSNR medio de 54,7 dB (lo mínimo, 42,9) y los mismos fotogramas.
- **Los colores se dejaron como estaban.** Se midió si convenía convertir a BT.709 y etiquetarlo: la cadena de siempre (JPEG → x264, etiquetada BT.470BG) ya da un error medio de 1–3 niveles. La conversión «buena» empeoraba.

**La ventana**
- **Es Edge o Chrome con `--app=` y un perfil propio.** En Windows siempre hay Edge, así que no hay que instalar nada para tener ventana.
  - El Chromium de Playwright (Chrome for Testing) pone una barra de «solo para pruebas automatizadas»: se quita con `--test-type`.
  - La traducción automática se quita con `translate="no"` y `<meta name="google" content="notranslate">`.
- **Cerrar la ventana cierra el programa:** se vigila su proceso, y lo que se estaba exportando se detiene y queda para reanudar. Si ese proceso termina en menos de 8 s, el navegador pasó la ventana a otro proceso suyo, y entonces se vigila a la interfaz.
- **El servidor local solo escucha en 127.0.0.1** y exige una clave por sesión en la cabecera `X-Clave`; otras webs no pueden poner cabeceras sin CORS. Además, comprueba el `Host`, contra el *DNS rebinding*.
- **La vista previa no empieza en el segundo 0:** muchas películas y capítulos empiezan fundiendo desde negro, y un cuadro negro parece un error. Se enseña 2,5 s después del corte.

## Bocadillos con carácter (el nuevo estándar de diálogo, 2026)
La caja de siempre (fondo negro, borde blanco, retrato y «*») se parecía demasiado a la de un videojuego conocido. Se sustituyó por un bocadillo propio para cada personaje (`escenarios/src/17_bocadillos.js`), con 30 familias de material y 86 estilos.
- **Un estándar nuevo no rompe lo viejo.** `bocDraw`/`bocPrep` tienen la misma firma que `dlgDraw`/`dlgPrep`, y `bocPrep` llama a `dlgPrep` línea a línea: mismos tiempos, mismos bleeps y el mismo `dialogos.py`. Las películas antiguas no lo cargan en su dibujo y se comprobó que salen idénticas píxel a píxel, con los mismos eventos de audio.
- **El carácter está en el material, no en la letra.** Se mantiene la fuente pixel de la serie. Lo que cambia es el soporte (ficha mecanografiada, papel timbrado, pantalla LED, pósit, neón, bolsa de pan…), la entrada, el reposo y cómo llega cada letra. Toda letra acaba quieta y en su tinta: el efecto es cómo llega, no cómo se queda.
- **Se lee siempre:** la tinta se ajusta sola a un contraste WCAG ≥ 7 sobre su fondo, y las texturas fuertes, las burbujas, la niebla y las chispas van por los márgenes, no detrás del texto.
- **Lo estático se pinta una vez** (marco, textura, pestaña, sellos), cacheado por estilo, idioma y tamaño; cada cuadro solo compone. Se pintan todos en la carga para que la primera aparición no cueste un cuadro. 0,3 ms de mediana.
- **Pensado para el inglés desde el principio:** el nombre va en una tabla `es`/`en`, el ancho de línea se mide con el avance de la letra (no con un número de letras) y una línea puede cambiar el nombre (`d.nombre`, para el Octavo que pasa a llamarse Piloto).
- **Pendiente de oído humano:** los timbres (tecleo, chispa, burbuja…) van a ≤ 0,3 del bleep y no se han escuchado.


## Las desventuras de SKI · capítulo 2 «Primer contrato» (9:01, mundo de setas, 2026)
Segundo capítulo de la serie. Es el primero que comparte lo común de la serie (reparto, decorados y música) con el anterior.
- **Lo que va a repetirse se saca a la serie antes de escribir el segundo capítulo.** El tema de SKI, el acorde de Grímr, el éter, el salto, el almacén y la mezcla pasaron de `cap1/src/65_musica.js` a `ski/src/30_musica.js`. El capítulo 1 se midió escena a escena antes y después del cambio: ninguna se movió más de 0,1 LU.
- **Una mezcla día→noche a medias cuesta el doble.** Con `noche` entre 0 y 1 el decorado pinta los dos mundos (45–55 ms por cuadro). Un anochecer barato es `noche: 1` desde el principio, `grado` que sube y un degradado de ocaso encima: 2–5 ms.
- **Los decorados publican sus sitios** (`ALDEA_SK`, `PUENTE_SK`, `SOTANO_SK`…) y los directores los leen en lugar de copiar números. Donde se copiaron, los personajes acabaron detrás de raíces y tocones.
- **La noche bonita no se lee.** La primera versión de la huida y del puente era fiel al decorado y no se veía a nadie. Se arregló así:
  - luz propia y contorno azul en los personajes (`o.luz`, `o.borde`);
  - `grado` más bajo en el decorado;
  - los personajes de los planos de acción ocupan al menos 1/4 del alto del cuadro;
  - en las líneas de diálogo se ve siempre a quien habla.
- **Un personaje de papel sobre un fondo de papel desaparece.** En el sótano de los contratos, a Pliego (lengua de pergamino) se le dio un velo oscuro detrás del escritorio y un filo cálido de vela. Después, ya se le veía.
- **Una sola cadena.** Si el reparto y el decorado dibujan los dos el mismo objeto, se elige uno; el que llega a su ancla en el suelo es el del decorado.
- **Un objeto en la boca tiene que verse antes de comérselo.** El chiste del contrato comido necesita un plano previo con el papel en la mano de la Mayor, y luego en la boca de Brusca.

## Las desventuras de SKI · capítulo 1 · la publicación (MP4, short y miniaturas, 2026)
- **Se exporta una copia fija del HTML, no `dist/<película>.html`.** El Exportador guarda en su plan la huella del HTML (tamaño y fecha): si otro agente reconstruye a mitad de render, la reanudación empezaría de cero. `python build.py --tag pub` y `cmp` contra el `dist/` aprobado; se exporta la copia.
- **El reencuadre vertical del motor sirve para SKI sin tocar el capítulo,** pero se va al grupo más grande: en el primer plano de SKI tirado en la nieve elegía a Brann y los trasgos, y SKI hablaba cortado en el borde. Para esos planos el short envuelve `camSet` y, en sus tramos de la hora de la película, llama a `camSetH` (el `camSet` sin reencuadre) y pone la ventana en el centro del plano 16:9, que es donde la película puso al sujeto (`CENTRO_SKS` en `ski/cap1/short/src/50_short.js`).
- **El guion de la película se queda como está; el short lleva el suyo.** Las escenas (la máscara que brilla al hablar), la música (`sonGrimrTodoSK`) y `sonEscenaSK` (que lee `ESCENAS_SK` y `Q_SK`) leen `DLG` a la hora de la película. El short no renombra nada: hace `DLG_SKS` con las líneas de sus tramos movidas a su hora, afina las dos listas con `bocPrep` y solo dibuja y hace sonar la suya.
- **El motor de SKI no trae `seg`** (era de los módulos de Almagre): un short copiado de otro revienta en el primer fundido. Y en el calentamiento del Exportador se dibuja t < 0: el tramo que se busque tiene que aceptarlo.
- **Las miniaturas salen de la misma página que el short** (`?mini=…`): la escena a pelo llamada con su hora, sin `bocDraw`, oscurecida donde va el texto, la frase en Cinzel con borde y el logo de la serie con la máscara. Un mismo navegador saca las cuatro (`window.__mini`). Ojo con el texto encima de la cabeza del protagonista: en la del short, «DE HVÍTMARK» tapaba el casco y bajó a la esquina.
- **El scratchpad puede ser compartido con otros agentes:** se usan carpetas con nombre propio, nunca `c/`, `s/` o `out/`.
- **Verificado:** el capítulo, 23 314 fotogramas en 47 min con dos navegadores, −14,6 LUFS y −1,1 dBTP; el short (0:56), −13,9 LUFS y −3,6 dBTP, barrido sin errores y 314 eventos de audio sin errores. Pendiente de oído humano.

### Segunda vuelta del capítulo 2 (notas del director)
- **Un capítulo empieza con la cabecera de la serie.** Sin intro, los primeros segundos parecían rotos: había silencio y no había título. La cabecera (`ski/src/40_cabecera.js` y `31_cabecera_musica.js`) toma el número y el título del capítulo como parámetros, y su música enlaza con la primera escena para no dejar ningún hueco.
- **El motor sube el máster en rampa en el primer segundo** (`min(1, t/1.2 + .1)`) para que no haya chasquido. Si la película empieza con un golpe, `FILM.fade` lo compensa. Al exportar no hace falta.
- **El suelo tiene que llegar a los bordes del cuadro en cualquier plano abierto.** Para que no flote nada, la bruma va por encima del horizonte, nunca por debajo. Una falda del color de la lejanía tapa lo que queda bajo el horizonte.
- **Un camino curvo no se pinta dentro de las texturas del suelo,** porque `hplane` lo parte en tiras y sale en dientes de sierra. Va como una cinta propia con su proyección.
- **Una escalera por la que baja alguien es geometría 3D, no un cartel.** El hueco del techo, el primer peldaño y la trayectoria de cada personaje salen de las mismas medidas, y el sonido pisa en cada peldaño, no a un ritmo fijo.
- **Si una pose cambia el arma, el arma cambia en el sprite, no en una capa aparte.** Las amanitas llevan `o.arma` ('lanza', 'rota' o 'ninguna') en todas sus poses. Desde el desarme, eso se mantiene en todas las escenas que vienen después.
- **Al interpolar fotogramas clave,** si a uno de los dos extremos le falta una clave, el valor no puede quedar `undefined`.
- **Una pelea se coreografía en una tabla:** tiempo, golpe, respuesta y plano. Ningún golpe se repite, hay pausas de impacto en los choques buenos y el terreno participa (tablas que saltan, barandilla que se comba).

## Las desventuras de SKI · capítulo 2 · la publicación (MP4, short y miniaturas, 2026)
- **Un inserto pensado para 16:9 no se reencuadra: se compone otra vez para el vertical.** El contrato de las cuatro firmas se salía por los lados. En el short, `aldInsertoSK` se envuelve y, en vertical, dibuja su propio papel a pantalla completa (`insertoVSKS` en `ski/cap2/short/src/50_short.js`): las tres firmas una debajo de otra y la letra pequeña abajo, con los mismos tiempos y la misma pluma.
- **El encuadre vertical por tramos necesita zum, no solo centro.** `ENCUADRE_SKS` lleva `[desde, hasta, c, k, ym]`: centro horizontal, zum y la altura de pantalla que se queda quieta (`CAM.zoom *= k; CAM.ty = ty0*k + ym*(1-k)`). Hay dos motivos:
  - si se aleja la cámara sin fijar el suelo, sale negro por debajo;
  - en vertical los bocadillos van siempre arriba, así que una cara que quede en el tercio superior se tapa (la tapa de Pliego).
- **Una pelea en vertical va en un solo plano abierto** (`k = .6`, con el suelo fijo). Con los cortes de la película, el vertical enseñaba pared vacía en la mitad de los golpes.
- **El nivel de cada tramo del short se iguala después del compresor** (`MUS_SK.post`, en `beds`, con un factor por tramo). Los tres tramos salieron a −16,9, −13,9 y −11,1 LUFS. `FILM.fade` no vale para esto, porque solo actúa en directo y no en el render del Exportador. Al subir un tramo, se vuelve a medir el pico verdadero: el ¡TONC! del bastón pasó a +0,2 dBTP.
- **El logo nuevo de la serie en una miniatura es el de la cabecera, no una versión en Cinzel:**
  - `entM` (la I mordida), con las dos mitades separadas por el tajo y la de arriba desplazada;
  - «LAS DESVENTURAS DE» encima;
  - celda de 10 px o más a 720 de alto, para que se lea a 160 px.
  
  Las frases van con la misma letra pixel (`cabTextoSK`). Con `alto` en `frasesMSK`, la frase no baja hasta el logo.
- **Para rehacer una miniatura vieja con otro logo, primero se comprueba que la vieja sale igual píxel a píxel.** Así se sabe que lo único que cambia es el logo (`presNuevo` en `ski/cap1/short/src/60_miniaturas.js`).
- **La cuenta atrás del Exportador miente cuando la CPU no da para todo.** Mientras x264 y los dos navegadores de imagen trabajaban, cada segmento de sonido de 30 s tardaba media hora y la estimación decía 28 min para el final. Al acabar la imagen, cada segmento tardó unos 40 s.
- **El Exportador borra su carpeta `.partes` al terminar bien, `sonido.wav` incluido.** Si se piensa retocar el audio, hay que guardarlo antes. Aquí no se guardó, y el arreglo del pico se hizo sobre el AAC.
- **Un chasquido de una sola muestra da +1,8 dBTP después del AAC.** Pasó con «¡Un forastero!» a 73,0 s, aunque el render anterior medía −1. El pico verdadero cambia de un render a otro, así que se mide siempre el MP4 final. El arreglo fue recodificar solo el audio, sin tocar la imagen:
  ```
  ffmpeg -i X.mp4 -map 0:v -map 0:a -c:v copy -af "aresample=192000,alimiter=limit=0.79:attack=1:release=30:level=false,aresample=48000" -c:a aac -b:a 256k X.limitado.mp4
  ```
  La imagen queda idéntica (mismo MD5 del flujo de vídeo) y el resultado medía −14,4 LUFS y −1,8 dBTP.
- **Con poco disco, los bloques terminados se pueden mover a `/dev/shm` y dejar un enlace en su sitio.** El Exportador los sigue encontrando, y así cabe el último paso, la unión.
- **Las partes de menos de 380 MiB se cortan en fotogramas clave con el muxer `segment`.** Se comprueban así:
  - `framemd5` de las partes contra el original: los paquetes son iguales;
  - la unión con `concat`, comparada con el original pasado por `h264_mp4toannexb`, porque el demuxer `concat` lo aplica y el `md5` de la unión no coincide con el del original aunque los fotogramas sean los mismos.

## Las desventuras de SKI · capítulo 3 «La espada barata» (9:06, el Mar de Dunas, 2026)
Tercer capítulo, el primero con siete agentes a la vez: dos de reparto (los monstruos nuevos; SKI y la ballena), dos de decorados, música y dos directores.
- **Lo que pinta la carga de la serie se paga en todos los capítulos.** La tierra de nadie del capítulo 1 se pintaba en `LOAD_SERIE_SK` también en los capítulos 2 y 3, que no la usan: 58 de los 89 s de carga. Cada paso de carga que solo sirve a un capítulo pregunta antes por una marca de ese capítulo (`typeof SKNAD === 'undefined'`, como ya hacían las setas con `SKATE`); fuera de él, el decorado se pinta la primera vez que se usa. Para encontrar estos pasos: envolver `FILM.load` y medir cada uno (`scratchpad/pasos.js`: un `addInitScript` que, en `DOMContentLoaded`, cambia cada `[texto, fn]` por una versión cronometrada).
- **Dentro de `at(t, a => …)`, `a` es tiempo de audio.** Las duraciones se calculan siempre con instantes de película (`X.fin − X.inicio`), nunca con `X.fin − a`: en directo casi coincide, pero al renderizar sin conexión o al exportar, las notas y los ruidos se quedan sonando cientos de segundos (una escena daba −11 LUFS con la voz enterrada).
- **Al hornear por píxel, nada de `for (const … of [..])` ni funciones dentro del bucle.** La sombra del suelo de Varadero tardaba 24 s; con constantes, una caché de los toldos y un descarte por caja, 2,5 s.
- **Leer el lienzo principal cuesta caro.** `drawImage(ctx.canvas)` para un reflejo o una calima son unos 40 ms por cuadro en CPU: el reflejo del oasis y la calima se pintan sin copiar la pantalla.
- **Los decorados publican sitios y una función para poner gente encima.** En dunas con pendiente, `D.opcSK(x, z)` da la altura de la arena, la luz de la cara en sombra y quita la sombra plana (que siempre cae en y 0). Donde un director copió números de un respaldo (los arcos de Varadero cada 700 en vez de cada 480), hubo que rehacer el plano.
- **Un personaje enorme no cabe en la rejilla.** La ballena de arena va por partes (aleta, lomo, ojo, boca, cola, salto, estornudo), con su propio dibujo y dos modos: en el mundo 2.5D, ordenada por z, o como capa de pantalla. El ojo y la boca en primer plano dan la escala; el lomo entero lejos se lee como una loma baja.
- **Siete agentes a la vez cargan la máquina.** Con una carga media de 10 en 4 núcleos, la página tardaba hasta 3 minutos en estar lista: las pruebas esperan hasta 900 s, cada agente usa su etiqueta de build y solo guarda cuando su archivo pasa `node --check`, y los informes se reenvían a los directores en cuanto llegan (las API exactas en el mensaje, para que no copien números).

### Pulido tras la revisión del director (cap. 3)
- **Un suelo con relieve no se pinta con tiras y triángulos afines.** Tres `hplane` y una malla de 16 × 13 quads daban bandas, saltos de trama y parches de borde recto (los quads con un vértice tras el plano cercano se descartaban y asomaba el llano). El suelo entero se traza como campo de alturas en un lienzo pequeño, con mapas de luz horneados; además el cuadro sale más barato que con `drawImage` de tiras.
- **Lo pintado y lo pisado salen de la misma función.** La cresta analítica era un filo que la malla no alcanzaba: los personajes «volaban» 17 px. Regla: redondear el filo en la función de altura y pintar con ella; nunca una `y` a ojo ni `y: 0` en una escena con relieve.
- **Un decorado propio dibujado a otra z que quien lo pisa hace flotar al personaje** en cuanto se mueve la cámara.
- **El lienzo del sprite corta lo que el personaje enseña.** La espada que presentaba el tendero se cortaba porque su lienzo medía 100 px: lo que un personaje sostiene y luce se dibuja aparte o el lienzo se dimensiona para ello.
- **Un objeto compartido entre dos personajes se dibuja aparte**, anclado a los dos (mano y dientes), no como parte del sprite de uno.
- **Una calle sin vecinos se nota más que una textura.** Medio centenar de figurantes en bucle función de t cuestan ~10 ms si no llevan luz por sprite (con ella, ~90 ms).
- **Un tinte `screen` complementario al color del personaje lo deja gris**; y espejar una imagen ya girada invierte el giro (no multiplicar además por `dir`).

## Las desventuras de SKI · capítulo 4 «Precio por kilo» (11:46, Bajamar, 2026)
Cuarto capítulo, bajo el agua, con diez agentes en dos tandas: primero reparto, decorados y música (cinco); después cinco directores, cada uno con dos o tres escenas.
- **Hay un tope de unos 30 MB de lienzos distintos por cuadro.** Por encima, el cuadro pasa de ~10 ms a ~40 ms sin que cambie el JS: la GPU empieza a subir y bajar texturas. Se mide sumando `ancho × alto × 4` de cada lienzo que se dibuja en el cuadro; un decorado grande se parte en zonas y cada plano dibuja solo las suyas.
- **El `tono` y la `vig` de `postFx` no se animan.** Cada valor nuevo rehace su capa. Un resplandor que crece es un ítem del mundo en modo `screen` detrás de los personajes, o un nivel que se le pasa al decorado; el tono por plano es fijo.
- **Con la cámara dentro de una sala, las tiras de `hplane` colocan mal el suelo horneado.** El suelo interior se pinta con su propio plano (aquí `negPlanoSK`), no con el del exterior.
- **La luz por sprite cuesta 1–1,5 ms por personaje y pasada.** En un plano corto basta la pasada de oscurecer; tinte y borde se dejan para los generales. Una cola de veinte peces va sin luz propia. `luces: 0` y `rayos: 0` en interiores y planos cortos ahorran 4–6 ms.
- **Un personaje que cambia de aspecto lleva una segunda ficha, no una ficha más grande.** SKI bajo el agua es `ELENCO.ski4`; la de los capítulos 1–3 no se toca. Se comprueba con fotos idénticas píxel a píxel y con un hash de cuadros de los capítulos anteriores, antes y después.
- **La continuidad del protagonista es una sola función de `t`.** `skiEstadoSK(t)` dice qué lleva puesto SKI en cada instante (burbuja, agua, parches, etiqueta, pie). Los cinco directores la llaman igual; quien necesita otra cosa pasa un `extra`, no escribe su propia tabla.
- **Cada director publica sus instantes y el músico los lee.** `<prefijo>TiemposSK()` devuelve `{ SKXXX: { clave: t } }`; la música recorre todas las que encuentra. Así un golpe que el director mueve en el pulido se mueve solo en el sonido. La forma se acuerda antes de rodar: cambiarla a mitad obligó a avisar a los cinco.
- **Un dato mal dado en el encargo se rueda tal cual.** El encargo decía que el marcador de turno pasaba a 18 en la primera escena de Bajamar, y el guion lo deja para horas después (ese es el chiste). Los números y los gags que dependen de otra escena se copian del guion, no de memoria.
- **Dos agentes escriben el mismo texto en dos sitios.** El acta del sello y la de la subasta decían cosas distintas. Los rótulos que salen en más de un decorado se fijan en el encargo común.
- **Lo que un personaje hace entre dos planos se ve o no existe.** Aparecer por corte en otro sitio, un martillazo fuera de cuadro o un sombrero que cambia de mano sin gesto fueron las notas más repetidas del pulido: bajar, coger y volver ocupan medio segundo y van en plano.
- **Un personaje a medias en el borde es peor que ninguno.** En los planos cortos, o entra entero como oyente o sale del cuadro; el plano se abre o el vecino se aparta medio metro.
- **Los testigos van donde no los tapen los que pelean.** En el duelo, Brusca y Pliego no cabían a pie de pista: subidos al estrado quedan por encima de las cabezas en todos los planos que ya existían.
- **El bocadillo se coloca contra lo que tapa en ese plano**, no en un sitio fijo: abajo si lo que importa es un cartel o una talla arriba, arriba si es el suelo.
- **La prueba de audio con voz tarda unos 25 minutos** y solo enseña los ocho primeros avisos; `trim` por encima de 1,8 apenas sube los LUFS (lo frena el limitador): una frase enterrada se arregla bajando la música debajo de ella. Antes de nombrar un instrumento se busca en los `65_musica.js` de los capítulos anteriores.
- **Con la máquina cargada, los milisegundos no se pueden comparar.** La misma medida baila ±4 ms con otros navegadores abiertos. El coste se mide intercalando A y B en la misma pasada, o al final con la máquina libre.

### Notas del director tras la primera proyección (cap. 4)
- **Una frase dicha a algo que el protagonista lleva puesto se entiende dicha a él.** La Recolectora le hablaba a la máscara («Y usted, tranquila») y se leyó como un error de género con SKI. Si el interlocutor es un objeto en la cara de otro, alguien lo dice en voz alta: aquí SKI protesta («¡Soy un hombre!») y ella aclara «No hablaba con usted».
- **Si el mundo impone una regla al protagonista, hay que decir por qué no se la impone a los demás.** SKI necesita burbuja para respirar y sus dos compañeros no llevaban: bastaron dos frases del burbujero y un plano de cada uno.
- **Añadir frases mueve todo lo que viene detrás, y no pasa nada si nadie escribió instantes a mano.** Catorce segundos más en dos escenas: las cámaras, los gestos y la música siguieron solos porque todo cuelga de las marcas de `dialogos.py`. Antes de regenerar, se buscan números absolutos en las escenas (`grep -E "[1-6][0-9]{2}\.[0-9]"`).
- **Los artefactos de GitHub Actions tienen una cuota por cuenta, no por repositorio.** El flujo del Exportador falló al subir sus instaladores porque la cuota de la cuenta estaba llena. Los archivos que hay que entregar pasan de un trabajo a otro por la propia release (marcada «en pruebas» hasta que el instalador supera su prueba), que no cuenta para esa cuota.
- **En PowerShell, `Start-Process -Wait` espera también a los procesos que deja abiertos el programa.** La prueba del instalador en Windows se quedó colgada veinticuatro minutos: el lanzador abre `pythonw` y termina, pero `-Wait` seguía esperando a `pythonw`, que es el servidor y no acaba. Para esperar solo al programa: `$p = Start-Process -PassThru …; $p.WaitForExit(ms)`. Y todo trabajo que abra un programa lleva `timeout-minutes`, porque sin tope son seis horas de minutos de Windows.

### El short del capítulo 4 (0:58)
- **En un plano con la cámara en marcha, el encuadre vertical a mano también se mueve.** `ENCUADRE_SKS` daba un centro fijo por tramo; en el plano en que la Recolectora sale de detrás de la estantería, cualquier centro fijo dejaba fuera a quien hablaba al principio o al final. Ahora `c` puede ser una función de la hora (`ft => lerp(90, 500, …)`) y la ventana la acompaña.
- **Para dejar sitio a un rótulo arriba, el zum de la miniatura puede ser menor que 1 y anclado al borde de abajo** (`[.7, 178, 500]`): la escena baja entera, la cabeza del personaje sale de debajo del texto y lo que se gana por arriba es techo. Anclar en la x de quien no debe moverse evita que acabe debajo del logo.
- **El gancho del short es una pregunta que el primer plano contesta solo:** «¿CUÁNTO VALES AL PESO?» sobre SKI subiendo a una báscula. Los tramos se eligieron para que no haga falta haber visto la serie (se quedó fuera el cruce de Grímr con la báscula, que es mejor chiste pero pide saber quién es Grímr).


## Las desventuras de SKI · capítulos 5–8 y el especial de cruce (temporada 1 completa, 2026)
Cinco películas a la vez (*Los Huecos*, *El hombre de la espada barata*, *Paga doble*, *La Compañía Gris* y *La factura*) con unos cuarenta agentes: reparto, decorados y música; después directores de dos o tres escenas; y al final un **integrador por película** que verifica, arregla y deja el guion al día. El integrador encontró en todas algo que los directores no podían ver solos.

### Producción con muchos agentes
- **Hace falta un integrador por película.** Cada director ve sus escenas. Solo quien monta la película entera ve los bocadillos que saltan en un corte, las claves que la música no lee o un plano pensado para alguien sentado que ya se ha levantado.
- **Lo que publican las escenas y no lee la música se pierde sin aviso.** Basta un Proxy sobre cada `xxxTiemposSK()` que apunte las claves leídas (`cap6/pruebas/claves.js`) para encontrarlo en un segundo. Se pasa antes de entregar.
- **Las pruebas sin etiqueta abren la build vieja.** Antes de sacar conclusiones, se comprueba que la página probada es la recién construida (`typeof sceneXxx` o la hora del archivo).
- **La máquina tiene unos 14 GB para todos.** Con varios agentes, el sistema mata a Chromium por memoria. La regla: un navegador por agente, `free -m` por encima de 3000 antes de abrirlo, `timeout` en todo y cerrarlo entre tandas.

### Bocadillos
- **Un corte en la entrada o la salida de un bocadillo lo hace saltar de lado.** El bocadillo entra 0,12 s antes de su línea y sale 0,15 s después. Si el plano nuevo tiene otro `POS`, la caja aparece tenue en un lado y salta al otro. Se corta al menos 0,15 s antes de la línea o se deja `POS[who]` igual en los dos planos (`cap5/pruebas/bocadillos.js` lista los casos).
- **Dos voces a la vez en el mismo lado:** `bocDraw` usa `setTransform` absoluto, así que el desplazamiento se suma a esa llamada mientras pinta. Un `translate` previo no sirve.
- **Un plano pensado para un personaje sentado no sirve cuando se levanta:** le corta la cabeza y el bocadillo, anclado con `POS`, le tapa la cara. En las hojas cada 2 s se ve enseguida.

### Coste sin GPU
- **Sin GPU, el coste está en el rasterizado, no en el JS.** Hubo planos con 5–6 ms de JS y más de 30 ms por cuadro. Medir funciones envueltas solo mide lo que se encola: hay que medir con el cuadro rasterizado (`PINTA=1`) y apagar piezas de una en una, alternando antes y después.
- **Cada capa de luz de un sprite (`o.luz`, `o.borde`) es otra copia escalada a pantalla.** En los primeros planos eran 13 de 33 ms. Si las capas se componen al tamaño del sprite y se pega una sola copia, el resultado es idéntico píxel a píxel (`cap7/src/97_integracion.js`; queda llevarlo a `ski/src/10_reparto.js`).
- **Nubes de polvo con muchas bocanadas grandes:** con la mitad de bocanadas y más alfa se ve igual y cuesta la mitad.
- **Un brillo aditivo muy cerca de la cámara cuesta mucho y apenas se ve.** Fundir su alfa con la distancia (de 500 a 1200 cm) ahorró ~8 ms.
- **Si detrás de un iris o una máscara va un cuadro quieto, se hornea una vez al cargar:** repintar la escena entera para verla por un agujero eran 30 ms.
- **Lo largo que se pinta de una vez a una sola profundidad** (los cantos de las baldas) se monta encima de los personajes: va en tramos, cada uno con su profundidad.
- **Las motas con tamaño `PS(z)` se vuelven cuadrados enormes con la cámara cerca:** se apagan por debajo de unos 4 m o se limita su tamaño en píxeles.
- **Con la carga cerca del número de núcleos, el primer instante medido siempre sale inflado:** se mide en segunda pasada, después de `__seek`.

### Sonido
- **Para saber qué tapa una línea, se silencia cada bus o cada sonido por separado y se vuelve a medir** (`cap7/pruebas/tapa.js`, o reasignar la función global en el render sin conexión). Casi nunca era la música: eran martillos a compás, pasos sobre papel, el vidrio de un frasco o un tono largo que había empezado antes.
- **Una percusión a compás que cae encima de las sílabas no se arregla con un agache suave:** tiene que bajar a ×0,3–0,4 bajo la voz.
- **`agacheEsp` solo agacha la música.** Los pasos y efectos que coinciden con una voz se bajan en su propia partitura.
- **En las líneas susurradas hay que callar la música:** agacharla no basta.
- **El `trim` va antes del compresor y apenas mueve los LUFS.** El ajuste fino va en `post`. Para subir un tramo flojo dentro de una escena, la ganancia va después del compresor y solo en ese tramo.
- **Un camino de audio que se salta `AU.master` pierde su ganancia** (×3, unos 9,5 dB). Si la mezcla le aplicó un filtro, se deshace antes de volver: un estante RBJ de −G y otro de +G en la misma frecuencia se anulan.
- **El ataque del compresor (4 ms) deja pasar los picos de voz,** y bajar el `trim` no lo arregla. Lo que funciona es un limitador rápido antes del techo (1 ms, 20:1, −3 dB).
- **Un efecto largo con nombre propio** (el éter, la campana) no empieza sobre la línea que lo nombra: el golpe va con la acción y la cola, floja, debajo de la voz.
- **La voz se mide después de añadir efectos,** no solo antes: un freno de aire nuevo bajó un «Llueve.» a 7,5 dB.
- **`__renderSong` usa la partitura que se calcula al cargar:** parchear en caliente una función de construcción no cambia nada al diagnosticar.

### La segunda vuelta: revisión de dirección (caps. 5–8 y el especial)
El director vio los capítulos y pidió otra pasada con libertad. Un agente por película, con el guion cerrado (salvo en el especial, que cambió de trama) y permiso para rodar de nuevo.
- **Primero un diagnóstico escrito, y luego rodar.** Hojas de contacto de la película entera, lista de lo que no se entiende o no emociona y orden por peso. Lo que más subió cada capítulo fueron tres o cuatro escenas, no cien retoques.
- **Los momentos que importan piden un primer plano dibujado aparte.** Ampliar el sprite de cuerpo entero solo enseña píxeles gordos. Una mano que aprieta el respaldo, una máscara con los ojos bajos o una bolsa que cambia de mano, dibujadas en su propia rejilla, cuentan más que cualquier línea de diálogo.
- **Una pelea se escribe por fases, y cada golpe tiene su animación.** De uno a varios y de varios a un gigante; parada de impacto, reacción, trozos que quedan en el suelo y uso del decorado. Si dos golpes se pueden intercambiar sin que se note, sobra uno. Y en medio, un momento quieto que cumpla la promesa de la historia.
- **El silencio también es partitura.** Las dos líneas que más pesan del especial van sin música.
- **La rodilla de un sprite sentado o caído se comprueba de perfil.** El codo de la pierna salía al revés porque la rodilla se colocaba siempre hacia el mismo lado; ahora `skiRodillaBien` la pone del lado al que mira el personaje, y la bota la acompaña. Las caídas se miran en tiras a 8 cuadros por segundo, no en una foto.
- **Si varios viajes seguidos cansan, se enseñan a la vez.** La casa en corte, con las dos salas y el montaplatos entre medias, cuenta en un plano lo que antes eran ocho.
- **Para separar a un personaje oscuro de un fondo oscuro, el velo va solo en el fondo** y el halo, detrás del personaje. Aclararlo todo quita contraste.
- **El bocadillo tampoco puede tapar a quien escucha.** Se mira el plano entero, no solo la cara de quien habla: en dos capítulos el bocadillo alto de un personaje bajito dejaba sin cabeza a SKI.
- **Después del último retoque se repite el barrido entero.** Lo añadido al final es lo único que nadie ha probado.

### Los shorts y las miniaturas de los capítulos 5–8
- **Si el capítulo se vuelve a rodar, el short se vuelve a encuadrar.** Los tramos siguen a sus marcas, pero un corte se puede mover 0,3 s y colar un destello del plano anterior: se miran los cuadros pegados a cada corte, no solo uno por segundo.
- **Un detalle dibujado en 16:9 no se recorta para el vertical: se dibuja otra vez en una rejilla alta** (`ALTO_SKS`). Basta trasladar el lienzo y prolongar el fondo; las tramas empiezan en la fila 0, porque con filas negativas el módulo sale mal.
- **Lo que se pinta a tamaño de lienzo o mide con `SW` no lo arregla el reencuadre:** un mapa a pluma o una casa en corte necesitan sus medidas propias, y sus fondos horneados con ellas al cargar.
- **Si la ventana vertical se va muy a un lado asoma el borde del suelo:** se mueve la cámara, no la ventana. Y si el bocadillo tapa la cabeza, se aleja anclando el borde de abajo.
- **El cuadro 0 es la portada en el móvil:** limpio, sin parpadeo y con el primer bocadillo esperando unas décimas.
- **El cartel hereda el estado de la hora que toma prestada,** y un sonido largo que empezó antes del corte hay que reponerlo.
- **El gancho es una situación que cualquiera ha vivido** («¿Qué le dirías a tu exjefe?»), no un chiste interno.
- **Al igualar tramos, subir uno casi en silencio dispara el pico de sus golpes.** Un respiro de un cuarto de segundo en cada golpe lo arregla sin bajar el tramo entero (`GOLPES_SKS`: de −0,3 a −2,6 dBTP).
- **Los insertos que miden por el alto del cuadro se salen en vertical:** se miden por el lado corto.

## Las desventuras de SKI · capítulo 9 «El mundo callado» (11:50, Sordina, 2026)
Primero de la segunda temporada: una ciudad biblioteca donde no se puede hacer ruido, tres minutos y medio casi sin palabras y un búho enorme que resulta ser el techo. Doce agentes en dos tandas (piezas y escenas), un integrador y dos rondas de revisión de dirección sobre hojas de contacto.

### Contar sin sonido
- **En un mundo mudo, el ruido se dibuja.** Cada golpe suelta un anillo; así se entiende quién ha hecho ruido y hasta dónde llega aunque se vea sin volumen.
- **El silencio necesita un suelo.** Un tramo callado no va a cero: un ronquido muy grave y el roce de la ropa hacen que se note la quietud. El silencio de verdad se guarda para un solo momento.
- **Si algo tapa una frase, se mira primero el ambiente.** En la caída lo que la tapaba era el viento del túnel, no la música: bajarlo al 30 % bajo cada voz subió las líneas de 4–6 a 12–14 dB.
- **Un chiste físico tiene que leerse en un cuadro.** «Le caen los libros en la cara» no se veía con libros de canto, del color del fondo: hicieron falta siete, grandes y claros, y uno que se queda de sombrero.

### Encuadre
- **Un personaje gigante se comprueba con lo que cuelga delante.** Farolas, lámparas y puentes lejanos le cruzaban los ojos en cuatro planos. El decorado admite quitar piezas por plano (`sinFarola`, `sinPuente`, `sinSol`).
- **El píxel de un sprite se redondea a entero (`pxCell`), y una cámara lenta cruza el umbral a mitad de plano:** el personaje cambia de tamaño de golpe. `cap9/pruebas/celdas.js` los lista; se arregla fijando la celda en ese plano, salvo si el zoom es grande.
- **Si la cámara mira muy arriba, la pintura del cielo se acaba.** El relleno lleva el color de su borde y las mismas estrellas; un azul parecido deja una raya.
- **Un fundido entre dos rótulos centrados en el mismo sitio se lee como una errata.** Primero se apaga uno y luego asoma el otro.

### Coste y carga
- **Con la cámara en marcha y sin GPU, trazar la ciudad por píxeles con profundidad cuesta la mitad que cientos de `drawImage` inclinados,** y ya no depende de cuántas casas se tapen. Se calcula a menor resolución y, al parar, entra la capa nítida con un fundido de 0,3 s.
- **Una animación suelta multiplica los sprites que hay que hornear.** El lazo de la espada giraba con su propio reloj y salían seis copias de cada pose: atado al cuadro del cuerpo, la escena pasó de 22 a 13 s de carga.
- **El coste se compara con una película ya entregada, medida el mismo día en la misma máquina.** «57 ms» asusta; «el capítulo 8 da 57 y este 22» se entiende. Una cifra de «máquina libre» sin haberla medido es inventada.
- **Las poses nuevas se ensayan en la carga, no en el primer cuadro que las usa.** Se comprueba saltando con `__seek` en una página recién abierta.

### Pruebas
- **Una prueba que tarda más de un minuto se parte en tramos que se puedan reanudar** (`audio.js` por trozos de 20 s; `fotos.js` con `T0` y `T1`). El barrido entero de una vez nunca llegó a terminar.
- **La prueba de voz lista todas las líneas flojas, no las tres peores:** la cuarta también se tiene que entender.

## Fuera de cámara (especial de Navidad de Ramiro Lagos, 22:48, 2026)
La película se ríe de que en la serie todo pase fuera de cámara, y luego lo enseña. Cinco tomas vacías con una bola espejo en cada una, el otro lado de cada toma, y una mesa que anda. Interiores rehechos desde cero con luz horneada.

### El guion
- **Un chiste sobre un defecto propio funciona si la película lo arregla.** La primera mitad promete («aquí no pasa nada») y la segunda paga cada promesa, una por una. Sin la segunda mitad sería solo una excusa.
- **Lo que se oye fuera y lo que se ve después sale de la misma función y las mismas marcas.** Escrito dos veces, acaba contradiciéndose.
- **El personaje invitado entra con un papel y una frase, no con una trama.** SKI viene contratado para sentarse: eso da su chiste, su emoción y su salida, y la película sigue siendo de Ramiro.

### La luz horneada
- **Una capa por luz y pesos por escena.** El mismo decorado hace de mañana, de tarde y de noche sin volver a hornear; apagar una lámpara es bajar su peso.
- **El personaje se ilumina con lo que hay en su sitio, por píxel y sin tocar su dibujo.** Así entra en el decorado nuevo y sigue siendo su modelo de siempre.
- **Muchas luces pequeñas queman las caras.** Veinte velas suman: se ajustan con todas encendidas, no con una (de .42 a .085 cada una).
- **Un objeto suelto sin luz parece un fallo de imagen.** Las hojas del archivo, planas y sin girar, eran rayas blancas; con la luz del horno y dando vueltas, son hojas.

### La mesa larga
- **La comida tapa las caras.** Los primeros planos pasan la cámara al otro lado de la mesa y esta deja de dibujarse (`CAM.z > z - 24`); en los generales, los platos van bajos y hay un hueco delante de quien habla.
- **Quien se sienta en una mesa se coloca por la altura de los ojos,** no por la de la silla.

### La música y el sonido
- **El tema de otra película se cita con sus notas, no de oído:** se busca en su módulo de música y se transforma (el tema de Ramiro en swing; el vals, partido en dos manos, una para cada uno).
- **Si la imagen avanza (una llama de vela en vela), la partitura suma capas con la misma función que la enciende.**
- **`__renderSong` solo toca lo que empieza dentro del tramo.** Un acorde largo que empezó antes no suena, así que un tramo corto puede medir −70 LUFS sin que falte nada.

### Coste y pruebas
- **`__seek(t)` dibuja 31 cuadros; para barrer errores, `__seek(t, 0)`.** El barrido pasó de más de un segundo por instante a 70 ms.
- **Los resplandores se suman en un lienzo pequeño y van al cuadro de una vez.** «screen» es asociativo: sale lo mismo (0,2 de diferencia sobre 255) con un tercio de las pasadas a pantalla completa.
- **Un modo ligero que solo mira el reloj al reproducir** ayuda a quien no tiene tarjeta gráfica y no cambia ni una captura ni un vídeo exportado.
- **Una prueba que carga solo algunos decorados da errores en el corte con la escena vecina.** Son de la prueba: se confirma con el barrido completo antes de tocar nada.
- **Si el límite de tiempo cierra el navegador, los «errores» no son de la película.** Se mira el primer mensaje, no el recuento.

## Lienzo: el motor del 2D pintado (acuarela, tinta, papel y gouache; demo «La carta de las cuatro estaciones», 1:06)
- **Un material es una forma de pintar, no un decorado.** Las piezas (árbol, casa, monte) se construyen con tres primitivas (`forma`, `trazo`, `velo`) y cada material sabe pintar esas tres: con una sola descripción salen los cuatro, y una pieza nueva también.
- **El papel no se multiplica dos veces.** Rellenar con el crema del papel y encima multiplicar un color que ya lo lleva deja la acuarela sucia y gris. La reserva va en blanco casi puro.
- **El granulado no puede oscurecer de media.** Una textura en `multiply` con valores de 185 a 255 baja toda la imagen un 15 %. La del pigmento lleva motas oscuras y claras que se compensan, en `source-atop`.
- **Una banda de niebla por tiras enseña las costuras.** Se pinta en un lienzo pequeño, píxel a píxel, y se estira.
- **El paso sale de la distancia recorrida, no del tiempo.** Fase = x / zancada, y el pie apoyado retrocede lo mismo que avanza el cuerpo: no patina a ninguna velocidad y se para donde se para la ruta.
- **De pie, la cadera va casi a la altura de las piernas estiradas.** Con un 7 % de sobra ya parecen agachados.
- **Un primer plano se pinta aparte.** Una capa pintada para el plano general sale borrosa con zoom 3. Se vuelve a pintar solo lo que ve esa toma, con la misma semilla y los mismos límites, para que cada brizna quede en su sitio.
- **Las partículas no crecen lo mismo que el zoom:** al acercarse, los copos parecían pelotas. Su tamaño se divide por zoom^0,6.
- **Un aviso que falla siempre no es un aviso.** El verificador decía «habla y no sale en el plano» en películas de Escenarios que guardan sus sprites al cargar, donde no puede saberlo: se quitó ahí y se quedó en Lienzo, donde sí lo sabe.

## Almagre 2D y 2.5D: un mismo mundo, plano o de cartón (demos de 22 s)
- **Dos motores, una sola descripción.** La escena dice qué hay y dónde, en cm; cada motor decide cómo se ve. Así el mismo archivo da la película plana y la de papel, y una corrección en una pieza llega a las dos.
- **Un personaje plano no necesita perspectiva propia: necesita canto.** Una lámina con 2 cm de grosor, borde claro y sombra real se lee como cartón; sin canto, como una pegatina flotando.
- **El recorte mira a la cámara, pero con tope (38°).** Si la sigue del todo, parece un cartel que gira y su sombra baila; si no la sigue, desaparece de canto.
- **Darse la vuelta es girar la lámina 180°,** no cambiar de dibujo: la cara de atrás ya es el dibujo en espejo.
- **Los píxeles ampliados se suavizan mal en la gráfica.** Se amplía antes el dibujo sin suavizar (×2 a ×8) y luego se escala suave: quedan nítidos y el zoom no tiembla.
- **La noche física es negra.** Con personajes de capa oscura, de noche hace falta más luz de cielo, más luna y un relleno propio mínimo en los recortes; el contraste lo da el fondo, no la oscuridad.
- **«Apóyate en lo que haya debajo» necesita un techo.** Buscando la superficie más alta, un personaje acababa de pie sobre las vigas de la taberna. Se busca hasta 200 cm.
- **Un fondo lejano se acaba.** Las siluetas de montes se repiten en espejo a los lados: la junta no se ve y la cámara puede correr.
- **La luz de noche en 2D es un mapa que multiplica,** no un velo encima: se pinta pequeño, con el tono de la hora y manchas de los focos, y lo que brilla se dibuja después.

## Entornos GPU (noviembre de 2026: el mar y el bosque con WebGL2, `28_gl.js`)
El punto de partida fue una presentación hecha con three.js: agua y bosque en tiempo real que el Canvas 2D no puede igualar. Se rehizo lo esencial con WebGL2 del navegador, sin librerías, como un módulo más del motor.
- **WebGL2 dentro del motor 2D: un lienzo aparte y `drawImage`.** La GPU pinta en su propio lienzo (`preserveDrawingBuffer: true`) y el 2D lo pega a pantalla completa en el mismo cuadro; después siguen `postFx`, fundidos, personajes y diálogos. No hace falta tocar el reproductor ni el modo prueba.
- **El agua se lee como agua por tres cosas, no por la forma de las olas:** el reflejo del cielo según el ángulo (Fresnel), el camino del sol (un brillo muy estrecho más uno ancho y suave) y la luz que atraviesa la cresta a contraluz. Las crestas con `1 − |sin|` dejaron arrugas en pico que se veían como facetas: mejor `pow(sin·½ + ½, 1 + 2·chop)`.
- **La espuma tiene que ser poca.** Repartida por toda la ola, de cerca se lee como manchas blancas de leche. Solo en lo más alto de la cresta y rota por un ruido.
- **El cielo cerca del horizonte manda en el agua.** El agua de cerca refleja el horizonte, que es lo más claro del cielo; si no se baja ese reflejo, el mar sale lechoso. El reflejo se oscurece cuanto más rasante es (`mix(.55, 1., smoothstep(0, .35, rf.y))`).
- **Un bosque oscuro es niebla oscura, no luz baja.** La niebla clara lo convierte en sepia; con la niebla casi negra (verde azulada) y el sol solo en la dispersión hacia él y en los rayos, se lee de noche sin perder el sendero.
- **Rayos entre los troncos sin volumen:** el cielo se pinta con alfa 1 y la geometría con alfa 0; la pasada final camina 48 muestras hacia el sol en pantalla sumando ese alfa. Las luciérnagas se pintan con `colorMask` sin alfa para no encender rayos falsos.
- **Sembrar un bosque: una rejilla, no comparar con todos.** Oscurecer el suelo bajo las copas comparando cada vértice con los 1700 árboles eran 60 millones de cuentas en la carga; con una rejilla de celdas de 8 m, unas décimas de segundo.
- **En las pruebas sin GPU (SwiftShader) el bosque tarda unos 20 s por cuadro a 960×540 y el mar unos 2–3 s.** Para capturas, `__seek(t, 0)` (sin calentar 30 cuadros, porque no hay estado que calentar). `video.py` lanza Chromium con `--use-gl=swiftshader`: una película larga con estos entornos se exporta muy despacio; en un equipo con GPU conviene probar sin esa opción.
- **La arena mojada no es un espejo:** reflejaba el disco del sol entero y salía un segundo sol bajo el horizonte. Se recorta el cielo reflejado y el brillo es ancho y suave.
- **Lo propio que se mete en el entorno (`o.extra`) necesita sombra de contacto,** porque no hay mapa de sombras. Mezcla solo el color (`blendFuncSeparate(…, ZERO, ONE)`): el alfa lo usan los rayos de luz.

## «Peaje»: el mismo corto en Almagre 2D y en 2.5D (1:30 y 1:28)
La misma historia de SKI rodada con los dos motores, para compararlos con Escenarios.
- **Cada motor pide su chiste.** En el plano, la broma es la distancia (con una regla delante, SKI mide dos dedos); en el de papel, el canto (de lado mide cero). Si la escena se cuenta igual en los dos, no hacía falta el segundo.
- **Se comparte más de lo que parece:** piezas, decorados, música y la mitad de la acción salen de un solo archivo. Lo propio de cada versión son los tiempos, las cámaras y el truco.
- **Pintar por capas pide recortar lo que queda debajo.** En 2D los suelos van antes que lo demás, y un río hundido tapaba la orilla: los personajes parecían andar sobre el agua. Lo que está más bajo y más lejos que un suelo se recorta ahora con su silueta (2D 1.0.1). Antes de esa versión: poca hondura y una franja de barro.
- **Lo que se apoya en algo se ordena con ese algo,** no con su propia profundidad: una barandilla fija quedaba detrás de su puente (arreglado en 2D 1.0.1).
- **El mismo dato se llama igual en los motores que comparten escenas.** La base de un muro era `y` en 2D e `y0` en 2.5D, y lo que no se conocía se ignoraba sin avisar. Desde 2.5D 1.0.1 valen las dos.
- **Lo que promete la guía se prueba.** Decía que `D.actor` se podía tumbar con `inclina`, y no hacía nada (arreglado en 2.5D 1.0.1).
- **Un signo que falta en la letra sale como «?», sin avisar.** Pasaba con «…», «º», «&», «€» y otros, que ya están. Si un diálogo lleva un signo raro, se mira en pantalla.
- **El verificador no ve si una escena está mal, solo si está rota.** Dio cero fallos con los personajes de pie sobre el río. Hay que mirar los cuadros en grande.
- **Para comparar motores se mide igual en todos:** dibujar un cuadro y leer un píxel. `__seek` dibuja 31 cuadros en Escenarios, y su `__perf` no espera a que el cuadro se pinte. Sin tarjeta gráfica, a 1080p: Escenarios (capítulo 9) 26 ms, 2D 99 ms, 2.5D 702 ms. Carga: 26 s, 3 s y 16 s.

## «Papel mojado»: un corto pensado para el cartón (Almagre 2.5D, 1:51)
- **El cartón luce cuando es parte de la historia.** En «Peaje» era un acabado; aquí el mundo es un libro desplegable y cada chiste usa el material: ponerse de canto, plegarse, mojarse, hacer de techo. Si el guion funciona igual en otro motor, el cartón sobra.
- **Un gesto de papel hay que enseñarlo de lado.** SKI inclinado 41° hacia la cámara parecía estar de pie detrás de la grulla. Con un plano a unos 65° de lado se ve la lámina en cuesta y se entiende que es un tejado. `fijo: true`, o la lámina se vuelve hacia la cámara.
- **Pueblo desplegable:** `D.cosa(pieza, { inclina: 90 * (1 - u) })` con `u` de muelle (se pasa un poco y vuelve) y 0,15 s entre piezas. Con `u` casi 0 no se dibuja: tumbada, se vería el dibujo en el suelo.
- **Manchas y calcomanías en el suelo:** `inclina: 90` y `grosor: 0`. Con el grosor normal, el canto claro las convierte en losas.
- **Colores claros y sol:** el blanco y el amarillo se queman con `k` de 1,1. Con `k: .8` y `ambiente: .62` vuelve el color del papel.
- **Si la cámara rodea el decorado, la habitación necesita la pared de ese lado**, o aparece el cielo detrás.

## «Hace frío»: noche, nieve y mucha gente (SKI, capítulo 10, 13:44)
- **Un decorado de noche se pinta de día.** Se dibuja claro y con todos sus colores, y la noche la pone una sola capa de luz al final (multiplicar el cuadro y sumar los focos). Así el mismo pueblo sirve apagado, con un farol o barrido por un faro, y la lumbre devuelve el color a lo que toca.
- **Una sola fuente por luz.** El farol traía su propio foco y la escena ponía otro encima: la nieve se quemaba. O lo pone el objeto, o lo pone la escena.
- **Filo de luz solo por fuera.** Un filo que se pinta en todos los contornos de un sprite enciende cada pliegue de la ropa: SKI parecía ir en pijama de rayas. El borde se calcula contra la silueta entera.
- **Un punto de luz importante no compite con otros iguales.** Entre quince lucecitas, la que venía andando no se veía. Las demás bajan al 28 %, y la que cuenta lleva figura, charco en el suelo y un camino despejado.
- **Para que una multitud crezca, cada uno entra con su voz.** Los vecinos llegan a empujar justo antes de su primera nota del coro. El crecimiento se mide: la primera versión solo subía 4 LU de principio a fin; la buena, 11 (medido, no oído).
- **Un golpe de luz se oye si antes se vacía el sonido.** Segundo y medio casi en silencio, y el acorde 10 LU por encima, valen más que subir el volumen.
- **Quien está detrás de una pared se recorta por el hueco de la puerta.** Los decorados en corte tienen rendijas entre piezas, y por ahí asomaban brazos y gorros. La máscara se quita cuando el personaje pasa el plano de la pared.
- **Un sprite con la cámara en marcha: ampliar una vez y pegar suavizado.** Rehacer el lienzo a cada tamaño costaba la mitad del cuadro. Se guarda ampliado al entero de arriba y se pega reducido: no se distingue.
- **Lo que no cambia en una fila, fuera del bucle.** El cielo calculaba la columna de la textura en cada píxel; con una tabla por columna, y copiando las filas repetidas, el plano pasó de 70 a 10 ms, idéntico píxel a píxel.
- **Cada capítulo revisa la carga de la serie.** Los módulos comunes preparan a personajes y sitios que quizá no salen. Quitarlos y usar los contornos rápidos del capítulo 9 la bajó de 68 a 35 s. Dos pruebas nuevas: `pruebas/carga.js` (cuánto tarda cada paso) y `pruebas/tirones.js` (la película seguida, cada cuadro por primera vez).
- **Acercar la cámara al muñeco funciona; repetir una ilustración floja, no.** El director aceptaba el píxel gordo del sprite ampliado; lo que no le gustaba eran los primeros planos dibujados aparte, siempre la misma máscara redonda, de frente. Cuando una crítica dice «los primeros planos», pregunta o enseña cuáles antes de rehacer los que ya gustan.
- **Un primer plano es una postura, no una cara.** Si el personaje casi no tiene rasgos (una máscara sin boca), hablan el giro de la cabeza, el párpado, hacia dónde mira y de dónde viene la luz. Cada momento lleva los suyos: `15_skicerca.js` tiene dieciocho posturas del mismo modelo.
- **Girar la cabeza en el parpadeo.** Dos posturas y un parpadeo entre ellas se leen como un giro; no hacen falta intermedios. Para seguir a alguien que cruza, tres posturas (un lado, de frente, el otro) y los ojos moviéndose entre medias.
- **Volúmenes calculados en la carga, en hilos aparte.** Trazar una cabeza por píxel cuesta medio segundo por postura. En `Worker` se hacen mientras carga lo demás, y si el navegador los prohíbe se hacen en la propia página: hay que comprobar que las dos vías dan los mismos píxeles.
- **La luz de un plano cercano respeta la historia.** Antes de que SKI lleve el farol no puede haber luz cálida en su máscara.

## «Etiqueta»: un baile, mucha gente y la misma sala (SKI, capítulo 11, 13:26)
- **De muy cerca, la ropa negra es una mancha.** Ampliar el sprite para enseñar una pierna daba un bulto oscuro sobre otros bultos. Si el plano cuenta un cambio en un detalle, se dibuja aparte, de lado y sobre un fondo claro, con el cambio ocurriendo (el cuero que se va en virutas).
- **Si el chiste es un objeto parado, primero el objeto.** La orquesta callándose no se entendía hasta ver, 0,8 s, la cremallera a medio subir. Después ya vale el plano general.
- **En una conversación larga, un plano para quien escucha.** Varios medios seguidos del que habla cansan. La frase sigue y se ve al que la oye sin querer.
- **Bailar en la misma sala no obliga a repetir el fondo.** La pareja se mueve de sitio entre plano y plano (la pista, los retratos, la orquesta) y cada frase tiene el suyo.
- **En penumbra, quien hace algo lleva más luz que quien mira.** Los nobles que se desmayaban tenían la misma luz que el resto y no se veían caer. Basta subirles el filo y bajarles la sombra.
- **Lo que un personaje lleva encima sigue a la postura.** La sombra hacía la reverencia y los frascos que la forman se quedaban de pie. Cada pieza guarda cuánto se corre con la inclinación entera.
- **Un bocadillo no cambia de lado en un corte.** Si la frase cruza un corte, el plano nuevo hereda el lado del anterior. Lo busca `pruebas/bocadillos.js`; suele ser un actor de fondo que fija su propia posición (`pos: false`).
- **Cámara quieta en los decorados caros.** El fondo se pinta una vez por corte y no en cada cuadro. Los acercamientos lentos costaban mucho y no añadían nada.
- **Los cuadros lentos se ensayan en la carga.** `tirones.js` da la lista de los que tardan la primera vez; se pintan una vez al cargar. En los tramos vueltos a medir, los de más de 60 ms bajaron de diez a seis, y el peor de 124 a 101.
- **Los tiempos se miden con la máquina libre.** Con varios trabajos a la vez la carga parecía de 110–147 s; sola, unos 50. No se recorta nada por una medida hecha con prisa.
- **El sonido se mide a trozos.** Trozos de 20 s, cada uno en su proceso y con 6 s de colchón, que se guardan: si se corta, sigue por donde iba.

## «El anterior»: una posada, un comedor que se repite y un salar vacío (SKI, capítulo 12, 15:20)
- **Un decorado se presta con su luz.** Quien monta una escena dentro del decorado de otro tiene que abrir y componer las luces en la suya. Si no, los focos no se ven, o se ven con el ambiente de la sala equivocada (una balda salió parda y tenía que ser azul).
- **Un hueco en la pared se deshace en rachas, no en puntos.** La trama ordenada va bien en un degradado pequeño. En una pared entera parece un error de la pantalla. Un ruido alargado parece nieve o cal que se lleva el viento.
- **En un primer plano, el bocadillo se aparta de la boca.** La caja centrada tapaba justo lo que se movía. Con el personaje al centro, la caja se arrima a un lado y se estrecha, en vez de encoger la letra.
- **Y se aparta de lo que nombra.** «Trescientos diez. Once. Doce.» salía encima de las pisadas. Que la caja no cambie de sitio no basta: hay que mirar qué tapa.
- **Un cuerpo cortado se termina con algo del sitio.** El busto de primer plano acababa en una línea recta sobre el fondo. Un borde de mantel, de barra o de libro lo cierra y dice dónde está.
- **Si la carga es larga, primero se mira qué la llena.** Quitar ensayos no la acortó: lo caro era pintar por primera vez dibujos que sí salen. En cambio, donde se quitaron de más (la cena) volvieron los tirones, de 100 a 132 ms.
- **Una orden colgada falsea las medidas.** Un `rev` esperando entrada se comió un núcleo entero durante diez minutos. Antes de medir, `uptime` y `ps`; se cierra solo lo que uno ha lanzado.

## «Papel mojado»: un capítulo entero dentro de un libro de cartón (SKI, capítulo 12 ½, 12:30)
- **Otro motor cabe dentro de una película de las de siempre.** El motor de cartón va en su propio ámbito y solo enseña cuatro funciones: pintar en `t`, cambiar la calidad, medir y prestar sus tripas a las pruebas. Bocadillos, sonido, créditos y línea de tiempo no se enteran. El cambio de aspecto se guarda para el cruce de un mundo a otro, que es donde cuenta algo.
- **Se recorta todo al cargar, y luego no hay tirones.** Lo caro no es dibujar el cartón, es recortar por primera vez cada postura (hasta 776 ms). Recorrer la película entera cada 0,1 s durante la carga dejó la mediana en 1 ms por cuadro. Cubre también lo que nadie apuntó en las listas de «estrenos» hechas a mano.
- **Antes de acortar una carga, un perfil.** Un tercio del tiempo se iba en el contorno de los dibujos: tres funciones pequeñas por píxel. Escrito a mano, el mismo contorno (comparado en 400 dibujos al azar) tarda cinco veces menos, y la carga bajó de 80 a 53 segundos.
- **Dos piezas que se tocan dejan una raya de luz.** Una figura doblada son dos recortes, y por la junta se cuela el fondo justo en mitad de la cara. Se montan un pelo una sobre otra y se afina el grosor.
- **Dos suelos casi a la misma altura parpadean de lejos.** El mar sobre el bloque de hojas salía blanco a ratos. En las tomas lejanas se aleja el plano cercano de la cámara, o se separan las láminas (de 0,07 a 0,3 cm).
- **Blanco sobre blanco vive de la sombra.** En la página vacía lo único que dibuja un brazo blanco es su canto y su sombra. Sin nada negro detrás ni al lado; si pasa alguien por el fondo, se le cambia de sitio.
- **El primer plano y el general llevan el mismo papel.** La hoja de instrucciones era rosada en la escena (está mojada), crema cuando se seca y coral por fuera, y los tres insertos la pintaban blanca: parecían objetos distintos. Los colores de un objeto que sale en los dos sitios van en una sola tabla.
- **Un esfuerzo sin fallo parece una pose.** «Todos a una», con los cuatro tirando quietos dos segundos, no pesaba. Tres tirones, la hoja que cede, vuelve y al tercero ya no vuelve: ahora pesa el mundo.
- **Lo que comparten dos escenas se escribe como función con nombre.** La tormenta empieza en una escena y sigue en otra, rodadas por separado. Con la luz y la lluvia en una función de `t`, la segunda la puede llamar y las dos casan aunque una se retoque después.
- **Un vacío se cuenta con algo pequeño dentro.** Cuatro segundos de página en blanco parecían un fallo de carga. Una pelusa que la cruza rodando, se para y mira a los dos lados dice lo mismo («aquí no hay nada») y da la escala.
- **La escena siguiente abre con otro encuadre.** Si las dos cortan en el general, la gente salta de sitio. Abrir cerrado sobre uno solo esconde el cambio y deja respirar el chiste.
- **Un bocadillo que decide arriba o abajo salta si la cabeza cruza la mitad de la pantalla.** Pasó con un cuello que se endereza y con una cabeza justo en la raya. No se ve en las hojas: hay que recorrer cada línea y mirar si cambia de lado (`pruebas/bocadillos.js`).
- **Un personaje sin retrato deja su bocadillo en blanco y no da error.** La prueba de voces tiene que comprobar también que cada uno que habla tiene cara.
- **Un módulo no puede pedirle nada a otro que se carga después.** Los datos de la música se piden al pintar, no al cargar, y se piden otra vez si aún no están.
- **Los guiones de construir y de generar rechazan lo que no conocen.** Un `--help` en uno que no lo tenía reconstruyó la versión buena con el trabajo a medias de otro. Ahora enseña el uso y no toca nada.
- **Si los números de la música son la escena, que salgan de la escena.** En una escena llegan veintiuna gotas y las veintiuna son las negras del vals, en su instante. Las dos leen la misma lista, y una prueba comprueba que cuadran.
- **Una película con WebGL se exporta con la gráfica.** El exportador dibuja con el procesador si no se le dice otra cosa; con el cartón a 1080p son varios segundos por fotograma. En «Dibujar con» se elige «Gráfica», y «Probar la gráfica» dice si de verdad se usa. El vertical 9:16 sale bien sin tocar nada.

## «El desagüe»: debajo del agua, un tarro con tu nombre y una burbuja en silencio (SKI, capítulo 13, 17:22)
- **Un personaje translúcido necesita un relleno.** La Recolectora es de gelatina, y delante de su casa se veían a través la puerta, el cartel y el farol con la misma fuerza que ella: no se sabía dónde acababa. Se hornea debajo un cuerpo de un solo color con su silueta exacta, que deja ver un 15–20 % de lo de detrás. Lo translúcido lo cuentan el brillo, el borde claro y lo que lleva dentro.
- **Y no se rueda delante de lo más dibujado del decorado.** Con el relleno hecho, además se movió la mesa entera cinco metros para que detrás hubiera agua y cielo. La casa sale sola en un plano, y así se lee mejor la casa también.
- **Dos puntos oscuros dentro de un rectángulo son una cara.** Las etiquetas de los frascos, a tamaño de mundo, parecían ojos, y ella, una multitud de robots. Una raya de texto lo arregla.
- **Una tela negra echada sobre algo es un bulto hasta que le dibujas los pliegues.** La capa sobre el tarro era un cilindro. Se reconoce por cuatro cosas: el filo claro de cada pliegue, la caída torcida, la capucha vacía con su broche y el trozo de cristal que asoma por debajo.
- **El objeto que sale en dos sitios tiene un solo color.** El dedal era de latón en la cabeza del pequeño y de plata en la de ella, y es el mismo dedal: el chiste se perdía. Lo vio la primera hoja en la que salían los dos.
- **Lo que tiembla se rueda de cerca y con una pieza propia.** Acercar la cámara a una taza de doce píxeles solo enseña doce píxeles grandes: parecía flotar encima del plato. Un inserto de dos segundos, con el pie siempre apoyado y los ojos de quien pregunta rotos en el té, cuenta la escena entera.
- **En los primeros planos, el bocadillo se aparta de la boca.** Se estrecha y se arrima a un lado, o se sube la cara unos píxeles. La lista va por el texto de la línea, no por su segundo: así sobrevive a los cambios de tiempos.
- **Una conversación en una mesa necesita que la cámara tome partido.** Cinco réplicas con el mismo encuadre de los dos parecían un solo plano. Primero se decide quién manda en cada réplica: por encima del hombro del que manda, los dos cuando empatan, y todos lejos cuando ya no manda nadie.
- **Muchas caídas seguidas se separan en tiempo, y luego se callan.** Siete personajes cayendo en segundo y medio eran ruido. A 0,15 s uno de otro, un hueco, el más grande el último, y casi un segundo con todos quietos: ahora se cuentan, y el silencio es el chiste.
- **Un silencio de verdad es cero.** La burbuja sube diez segundos sin nada: no basta con no poner notas, porque quedan las colas y el ambiente. Una ganancia detrás de todo el máster se cierra y se abre en dos marcas, y la prueba mira que todas las muestras valgan 0, también al saltar dentro.
- **Lo que no existe se puede enseñar con lo que flota.** Un palo invisible se ve un segundo porque las motas del agua se ponen en fila entre las manos, y saltan cuando se parte.
- **Las escenas publican sus instantes y la música los lee; hace falta una prueba que mire si de verdad los lee.** Con ocho escenas rodándose a la vez que la música, al juntarlas había más de cien instantes sin usar. `pruebas/claves.js` dice cuáles; cada uno suena, sustituye a otro o se descarta con su motivo.
- **Medir la fluidez con ocho procesos en marcha no sirve, ni para bien ni para mal.** Compara siempre el antes y el después en tiempo de procesador, y deja la medida buena para cuando la máquina esté libre.
- **Reparte el presupuesto del decorado antes de rodar.** Cada pieza cumplía por separado; juntas (alcoba, luz, personajes) costaban el doble de lo permitido, y arreglarlo con todo rodado obliga a demostrar que la imagen no cambia.
- **Un tirón que sale siempre en el mismo segundo se arregla; el que cambia de sitio es el navegador limpiando memoria.** Pasa la prueba de tirones dos veces y quédate con los que se repiten. De 28 en la primera mitad, eran de verdad cinco seguidos en un solo primer plano, que hacía una postura nueva en cada cuadro: ensayado entero en la carga, de 67 a menos de 15 ms casi siempre.
- **Cuando se rehace un objeto, busca todas las escenas que lo pintan.** La capa nueva estaba en la orilla y la alcoba seguía con la vieja, porque cada escena tenía su función. Se ve mirando el corte entre dos escenas, no cada escena por su lado.
- **Un mismo segundo tiene que salir igual se llegue como se llegue.** La cadena guardaba el primer paso que le tocaba, y la alcoba pintaba con menos detalle el cuadro que sigue a un corte. Al exportar o al saltar, cambiaba la imagen. La prueba: hacia atrás, barajado y de un salto.

## Tinta 3D y «La montaña de tinta» (prototipo de motor 3D, diciembre de 2026, 24 s)
Un motor 3D aparte (`tinta3d/`, WebGL2 sin librerías, global `T3D`) con una demo de cinco planos. Lo que se aprendió:
- **El personaje dentro del mundo, no encima.** Los intentos anteriores pegaban fondos GL bajo personajes 2D; con todo en el mismo mundo la figura proyecta sombra, se refleja en el lago y la tapa el puente sin trucos.
- **El estilo es un pase, no un modelo.** Toda la escena se dibuja con iluminación sencilla a un G-buffer (color, normal, peso de tinta) y el aspecto sale del pase de tinta: contornos por profundidad y normal, trazo que hierve a 12 fps, borde de acuarela, monocromo que deja pasar el almagre. Cada estilo es una tabla de cuatro vec4 (`T3D.ESTILOS`).
- **La niebla en dos capas hace la tinta.** Una aérea por distancia y una bruma baja por altura (`exp(-max(y-h,0)·k)`) dan las cordilleras en bandas de sumi-e; con una sola, o todo se lava o las montañas salen negras.
- **El ojo del puente de media luna es un círculo con su reflejo.** El intradós tiene que bajar hasta el agua (`1.5 − r + √(r² − dz²)`); si no, el reflejo no cierra el círculo y el puente se lee como una losa.
- **Sin navegador en la nube, grabar y reproducir.** `pruebas/grabar.js` corre el motor en Node con un WebGL2 simulado que graba las llamadas; `pruebas/fotogramas.py` las reproduce con OpenGL por software (Mesa llvmpipe, EGL sin superficie) y saca hojas de contacto. Así se encontraron la cámara del primer plano bajo tierra, la bufanda tiesa como un palo y las cañas delante del puente.
- **Pendiente:** verlo en un navegador con GPU real; piel con huesos e IK (el lobo de `la-ultima-tarde` ya tenía esqueleto); suavizar el pliegue del tejado.

## «El mirador» (corto de prueba de personaje con huesos para Tinta 3D, diciembre de 2026, 23 s)

- **Un cuerpo de formas suaves da una malla de una pieza.** Sumar elipsoides y conos con unión suave (`smin`) y sacar la superficie con *surface nets* da hombros, codos y cadera sin costuras; los pesos de piel salen de la misma suma: cada vértice se reparte entre los huesos de las formas más cercanas, **solo entre huesos emparentados** (si no, el muslo arrastra la mano que pasa cerca).
- **Tres centímetros deciden si camina o se agacha.** La pelvis baja «lo justo para que las piernas lleguen»; con un largo de pierna de 0,80 en vez de 0,82 la rodilla de apoyo se dobla 27° y parece que va en cuclillas. Con 0,814 y una zancada de 1,12 m queda natural.
- **En el estilo tinta el color se lava: separa por valor.** Chaqueta y pantalón de tonos parecidos salen grises iguales; una chaqueta índigo clara sobre pantalón casi negro se lee a cualquier distancia, y el rojo de la bufanda pasa entero.
- **Una tela vista de canto desaparece.** La cola de la bufanda, recta y plana, se veía como un palo; torcerla a lo largo (y con la brisa) la hace tela.
- **Gestos con IK en dos pasadas.** Para la mano de visera: primero se posa todo sin la mano, se lee dónde quedó la cabeza, y luego se apunta la muñeca a la ceja (en el marco de la cabeza) y se orienta la palma hacia abajo; la mano sube en arco, no en línea recta.
- **Un pino delante de la cámara es una losa negra.** Al poner instancias al azar, reservar un hueco alrededor de cada cámara; el síntoma es una placa oscura enorme con borde de tinta.
- **Sin navegador ni instalar nada.** `pruebas/gl_ctypes.py` (OpenGL por ctypes + GLX en Xvfb) y la grabación en tubería permiten sacar el vídeo entero en CPU: 552 cuadros en ~3 minutos en tres trozos.
- **Pendiente:** verlo en un navegador con GPU real; elegir personaje por defecto (rígido o con huesos); pies que se deslizan al pararse.

## La última tarde (noviembre de 2026, 1:48: un lobo en 3D lleva bayas y setas a una loba blanca que muere en la playa)
Primer corto de los entornos GPU con personajes en malla. Un lobo hecho de primitivas (elipsoides y cápsulas) convertidas en malla al cargar, con 27 huesos, pelo por capas y patas que pisan de verdad; una tela de cuadros que se tiende, se junta y se muerde por el nudo; el bosque oscuro y la playa al atardecer.
- **Los ángulos de la cabeza no se escriben a mano: se buscan.** Con el lobo quieto, la boca a mano nunca llegaba a la baya (se quedaba a 30–80 cm). `hbApunta(meta)` prueba ángulos de cuello, cabeza y cuánto se agacha hasta dejar la boca en el punto (descenso por coordenadas con pasos que se encogen, ~200 poses, unos milisegundos), y las claves se arman con lo que sale. Igual para las miradas: `hpMira` apunta el hocico a los ojos del otro.
- **Y aun así, lo que hay que coger va donde llega la boca.** Un lobo de pie con las patas fijas no llega al suelo a más de ~30 cm delante de las manos ni a más de ~25 cm de lado. Las setas se siembran en los sitios a los que llega una pose natural, no al revés.
- **Agacharse es girar el tren delantero sobre la cadera.** Girar sobre la mitad de la espalda bajaba poco el pecho; sobre la cadera, las manos siguen plantadas por la IK y los codos se doblan solos.
- **Tumbada de costado, mirar es enderezar la cabeza.** Con el cuerpo girado 90°, el «giro» del cuello levanta la cabeza y el «cabeceo» la lleva de lado: los ángulos de pie no sirven. A la búsqueda se le añadió el giro de la cabeza (rodar) y un premio por dejar la frente hacia arriba; sin él, ella miraba al cielo con un ojo pegado a la arena.
- **Ojos de susto:** sin pelo alrededor del ojo se ve la piel clara y el ojo parece abierto de miedo. Un borde negro (como el de los lobos de verdad) en `manto()` lo arregla. La zona sin pelo se calcula donde están las esferas de los ojos de verdad, no en un punto escrito a mano (estaban corridos y el ojo quedaba bajo el pelo).
- **El hocico se lee cortado si la trufa es una bola grande sobre una tapa sin pelo.** Trufa más pequeña y metida, poca piel sin pelo y la punta y los labios oscuros.
- **Sombras de contacto o el lobo flota.** No hay mapa de sombras: una mancha bajo el cuerpo y una bajo cada pie que pisa (`sombrasDraw`, mallas pegadas al suelo). Mezclan solo el color (`blendFuncSeparate(…, ZERO, ONE)`): el alfa del FBO lo usan los rayos de luz.
- **La arena mojada no es un espejo:** reflejaba el disco del sol entero y salía un segundo sol bajo el horizonte. Se recorta el cielo reflejado y el brillo es ancho y suave.
- **El sonido toma los mismos senos que la imagen:** la ola sube cuando la espuma avanza (`sin(t·.55)`, el de la orilla del *shader*) y la respiración de ella va con su pecho (`sin(t·2,3)`), cada vez más corta hasta parar.
- **Un corto triste suena más bajo:** con el volumen general de las comedias (2,0) salía a −14,6 LUFS con 2 LU de rango, todo aplastado por el compresor. Con `AU.vol = .9`: −18,3 LUFS y 5,8 LU; el piano respira.
- **El lobo, rehecho mirando fotos y modelos de referencia.** Lo que lo hacía parecer un perro de peluche: pelo del mismo largo en todo el cuerpo (patas gordas, hocico de felpa), orejas pequeñas, pecho poco hondo y una sola dirección de peinado. Lo que lo arregló: el largo del pelo por zonas (gorguera de 8–9 cm en cuello, cruz y pecho; 1 cm en hocico y patas), la dirección del pelo por zona (`co` en cada primitiva: hacia atrás en el cuerpo, abajo en la pechera, hacia fuera en las mejillas, a lo largo del hueso en patas y cola), mechones que juntan las hebras hacia la punta, el color agutí (raíz crema, banda clara, punta negra en la silla) con máscara clara en mejillas y labios, orejas grandes, y la trufa como parte de la piel en vez de una esfera aparte.
- **Un banco de estudio para el personaje:** fondo gris, luz de estudio y cuatro vistas en una imagen (de lado, tres cuartos, la cabeza de cerca, la otra paleta), dibujadas en el mismo lienzo con `viewport`. Se compara de un vistazo con las referencias, sin esperar el bosque.
- **Cuando el realismo no llega, cambia de estilo, no de detalle.** El pelo por capas se quedaba en un realismo a medias que no convencía. Pasado a low poly (`12_lowpoly.js`, `LB_ESTILO`) con el mismo esqueleto, las mismas poses y el mismo color por zonas, el lobo convence de golpe, combina con los pinos y el arbusto facetados y cada cuadro se dibuja unas 15 veces más rápido (0,2–0,6 s en SwiftShader, antes 3–8 s).
- **Low poly a partir del campo de distancias:** la malla fina de *surface nets* (celda de 1,4 cm) se simplifica a ~2600 caras con cuádricas de error (Garland–Heckbert: montículo de aristas con versión, condición de enlace para no romper la superficie y rechazo de caras que se dan la vuelta). La cabeza y los ojos pesan 7–18 veces más, para que guarden caras pequeñas.
- **Mechones en punta:** los vértices donde el pelo es largo se sacan hacia fuera y hacia donde se peina, con un azar por vértice. La gorguera, las mejillas, el calzón y la cola salen en esquirlas, como en las esculturas low poly.
- **Una cara, un color:** sin índices, cada triángulo lleva el centro en reposo y un azar. El color por zonas se evalúa en ese centro y el azar reparte la punta oscura del agutí entre caras. La normal sale de `cross(dFdx, dFdy)`. Ojo: una zona de color pequeña (el borde del párpado) sobre una cara grande pinta un cuadro oscuro entero. Hace falta que esas caras sean pequeñas: más peso a esa zona al simplificar.
- **Echado sobre el pecho, el codo va al suelo detrás del hombro y el antebrazo plano hacia delante.** Con la mano muy adelantada la IK no llegaba y el codo se iba bajo la arena: las patas salían en S.
- **Verificado:** barrido cada 2,5 s sin errores, 221 eventos de audio sin errores, sin nombres duplicados. En SwiftShader un cuadro tarda 3–8 s a 960×540: el vídeo se saca en un equipo con GPU.

## Motor: el clic de una muestra, repasado en todos los ruidos
El arreglo de `noiseHit` y `ruidoMN` (en Operación Tóner) se extendió a todo lo que manda ruido por una ganancia programada, y se quitó el desfase de 70 µs que Operación Tóner llevaba mientras tanto.
- **Por qué sale siempre al renderizar y casi nunca en vivo.** `__renderSong` programa cada evento en `te - t0`, y casi todos los tiempos de las partituras tienen dos decimales: a 44,1 kHz y a 48 kHz caen siempre en una muestra entera. En vivo, `currentTime + adelanto` casi nunca cae en una. El clic sale 6 ms después del golpe (el retardo de anticipación del `DynamicsCompressor`: 264 muestras a 44,1 kHz) y el limitador lo deja en 0,949. Los ruidos con paso alto (sellos, charles, maracas, redobles) lo dan casi entero.
- **Medido en Operación Tóner, a 44,1 kHz, capítulo por capítulo, sin el desfase:** con el nodo naciendo a ganancia 1, 222 muestras aisladas a 0,949; con `g.gain.value = 0`, ninguna (y tampoco a 48 kHz). Un pico «aislado» es una muestra por encima de 0,9 × fondo de escala con las dos vecinas por debajo de la mitad.
- **La regla vale para cualquier fuente que no arranque en cero:** ruido (`AU.white`, `AU.brown`) y muestras (`AudioBuffer` con un punteo dentro, como el koto de Kurenai). Los osciladores arrancan en fase cero (también las ondas de pulso del motor, que solo llevan senos) y no la dan. Una ganancia que empieza en `setValueAtTime(v, at)` con `v ≠ 0` tiene el mismo fallo: la primera muestra sale a 1, no a `v`.
- **Si todos los ruidos salen de un mismo sitio, el arreglo va ahí.** En los motores de Juramento y Kurenai (`motor/*/src/04_audio.js`) todos los instrumentos de ruido sacan su fuente de `nsrc()`; ahora `nsrc` devuelve una compuerta que nace en 0 y se abre en `t`, y no hubo que tocar ninguna llamada (todas usan solo `.connect`).
- **Repasados:** `nz` (Hollywood 101, El invernadero), `noiseHit` (Lofi Codes), `rugidoOC` y `vientoNieveOC` (Vive y deja arder), `nsrc` y `koto` (Juramento 1–3, Kurenai). Ya nacían callados los lechos (`auBed`, `bed`), `sonLlenaMT`, `sonVasoDeslizaMQ` y el `whoosh` de El cine. Los juegos (AlmagreStudios-ArchivosdeAgua) tenían dos funciones propias con el mismo fallo, arregladas allí.
- **Lo que no es este fallo.** Quitado el clic, en Operación Tóner aún queda un capítulo con pico real de −0,8 dBFS: una cresta del ruido cuando suenan juntos un tac y la chapa, con vecinas a ±0,5. Es ruido aleatorio y en otro render sale distinta. El compresor del motor no es un limitador de pared y deja pasar esos transitorios de 1 ms.
- **Cómo se comprueba:** renderiza cada capítulo con `__renderSong(t0, dur, 44100)`, cuenta las muestras aisladas de `__song[0]` y `__song[1]` por encima de 0,9 × 32767 (deben ser 0) y pasa el WAV por `ffmpeg -af ebur128=peak=true`. Para saber que la prueba ve el fallo, pásala también sobre una construcción con el arreglo quitado.
