# Cómo se calcula: antes y ahora

## Motor Escenarios (sumi-e-canvas-film)
Pinta en Canvas 2D. Un punto se proyecta con `escala = FOC·zoom / (z − cámara.z)`. Cada pared es una textura cortada en tiras; las piezas se ordenan de lejos a cerca y se pintan una encima de otra.
- **Consecuencias:** la cámara avanza y se desplaza pero **no gira**; dos objetos que se cruzan se dibujan mal; la luz del sol, las sombras y los rincones oscuros se pintan a mano; el coste es de procesador y crece con los píxeles tapados.
- **Lo que hace mejor:** acuarela plana, papel, siluetas, los decorados ya hechos y funcionar sin WebGL2.

## Motor 3D
| | Escenarios | Almagre 3D |
|---|---|---|
| Orden | por pieza, de lejos a cerca | z-buffer, por píxel |
| Cámara | avanza, no gira | libre: posición, giro, lente, enfoque |
| Sol y sombras | polígonos dibujados | mapa de sombras, penumbra de 9 muestras |
| Luz indirecta | tintes a mano | sondas horneadas, 2 rebotes |
| Rincones | degradados pintados | oclusión en pantalla |
| Relieve | pintado | sale de la propia pintura |
| Reflejos y agua | copia volteada | segunda cámara reflejada, absorción por profundidad |
| Personajes | cromos planos | la misma cuadrícula inflada a vóxeles |
| Quién calcula | procesador | gráfica |

**Un cuadro** (`32_render.js`): sombras → reflejo → opaco → cielo → transparente y partículas → oclusión y haces (media resolución) → destello → desenfoque → acabado → copia al lienzo 2D. Diálogos, rótulos, transiciones y `video.py` siguen siendo los de la casa porque trabajan sobre ese lienzo.

- **Luz lineal de alto rango.** Los colores 0–255 pasan a lineal, se suman y vuelven. La curva de tono es recta hasta 0,6: lo bien expuesto conserva el color pintado.
- **Relieve.** El gradiente de luminosidad de la textura, medido en cm, inclina la normal. `relieve` negativo: lo claro va hundido (juntas).
- **Rebote** (`31_luz.js`). Una rejilla de sondas mira en seis direcciones a 16×16 px y guarda armónicos esféricos de orden 1 en una textura 3D. Se hornean **por separado** cielo, sol y lámparas; en cada cuadro se suman con su intensidad, así una lámpara que se enciende enciende también su rebote. Límites: no ve a los personajes ni sigue a un sol que cambia de **dirección** (se hornea en su momento más intenso); `rebote` lo refuerza porque la física pura deja los interiores oscuros.
- **Haces.** Se recorre el aire en 8–28 pasos y se pregunta al mapa de sombras. Coste fijo por píxel, a media resolución.
- **Partículas.** Sin memoria: la posición de cada una es función de su número y de `t`; por eso el vídeo sale idéntico.
- **Personajes.** El grosor de cada píxel depende de su distancia al borde: cuerpo redondo, patas finas. Una malla por postura, en caché.
- **Sombras del sol.** Un solo mapa que abarca `sombraR` cm (interiores: la escena). En exteriores grandes, bájalo si las sombras salen blandas o a escalones.

## Calidades
`alta` (suavizado 4×, sombra 2048), `media`, `baja`. En directo baja sola si la mediana pasa de 24 ms; con `?t=` o en vídeo nunca cambia. Forzar: `?calidad=media`. Ver capas: `?ver=profundidad|sombra|haz`.

## Tocar el motor
`motor/3d/` es de este plugin. `motor/base/` es copia de Claude-Hollywood: se cambia allí. Tras tocar algo: `python plugins/almagre-3d/sync.py` y mira el muestrario (`build.py --src plugins/almagre-3d/pruebas --nombre muestrario`).
