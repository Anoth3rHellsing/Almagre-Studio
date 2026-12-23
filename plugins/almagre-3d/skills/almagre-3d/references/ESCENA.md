# Montar una escena que se vea bien

## Orden (cada paso se comprueba antes del siguiente)
1. **Planta.** Suelo, muros, muebles grandes con `id`. Medidas reales: puerta 80×205, mesa 73 de alto, techo 260–280, silla 45, calle 600–900. Los personajes miden 50–75 cm (`voxElenco('teo').alto`): con ellos, mira a 40–60 cm de alto. No tienen postura de sentado y una barra normal (105) los tapa: baja el mueble (60–70) o súbelos a una tarima.
2. **Cámara provisional** en cada toma y `verifica.py . --planta ID T`.
3. **Luz antes que detalle.** Si en gris no tiene interés, con utilería tampoco.
4. **Materiales** (`M3.*`, `pintado`) y **utilería**. 5. **Aire:** haz, polvo, niebla. 6. **Acabado.**

## Luz
La unidad: **1 = la pintura se ve con su color**. Por encima se quema despacio.
| Ambiente | sol.k | cielo.k | otros |
|---|---|---|---|
| Exterior de día | 1–1,3 | 0,6 | `ambiente: .6` |
| Atardecer | `horaLuz(18.9, {el: 9, k: 2})` | | `haz: .04, niebla: {k: .05}` |
| Interior con ventana | 4–6 | 3–5 (ventana quemada: correcto) | `gi: true, rebote: 3–5, haz: 1` |
| Interior de noche | 0 | 0,1 | focos k 1,5–3 con `cono`, `sombra`, `haz: .5` |
- La `k` de un foco es a 1 m y cae con el cuadrado de la distancia: a 70 cm de la mesa, 0,5–0,8; a 1,5 m, 2–2,5.
- Una luz principal con dirección, un relleno (el rebote o el cielo) y un acento de otro color. Cálida contra fría.
- **El `haz` se acumula con la distancia:** 1 en una habitación, 0,02–0,06 al aire libre. Un exterior lavado y amarillo es casi siempre `haz` de más.
- La bombilla (`luzMat`) solo brilla; quien ilumina es el foco. Pon los dos y anima la misma función en `emiteF` y en `k`.
- La persiana, la reja o las hojas proyectan solas: haz la geometría y deja que el sol trabaje.
- El sol en el plano o detrás del sujeto (`az` cerca de 0) da contorno; de lado (90/270), volumen; a la espalda de la cámara (180), aplana.

## Cámara
- `plano`: general (sitio), entero (acción), medio (hablar), primero (emoción). Cambia de tamaño **y** al menos 30° de ángulo entre tomas seguidas.
- En `encuadra`, fija el instante (`encuadra('x', 5.5, …)`) para una cámara quieta; pasa `t` para seguir al sujeto.
- Un movimiento por toma y con motivo. `apertura` 0,5–1 en planos medios; 0 en generales. `temblor(cámara, t, .5)` quita lo mecánico.
- Algo cerca, algo en medio y algo lejos: un primer término desenfocado vale más que diez objetos al fondo.

## Materiales y objetos
- Las texturas van en cm: no se estiran. Color con `{c: [r,g,b]}`; menos repetición con `w` y `h` mayores.
- `bisel` 0,8–1,5 en madera y piedra: el canto que coge luz es lo que hace que un objeto parezca real.
- Vegetación: `alfa: 'corte'`, `doble: true`, `viento: 2–9`. Suelo pulido: `espejo: .2–.5` (un solo plano de espejo por escena).
- Desorden con motivo: tres objetos distintos con giros distintos, no una fila.

## Presupuesto por cuadro
Menos de 300 llamadas y 300 mil triángulos va holgado. Cada material distinto dentro de una pieza es una llamada; cada foco con sombra repite la escena (máximo 3). La calidad baja sola en directo si la gráfica no llega.
