# Peaje · un corto de SKI, rodado dos veces

Prueba de los motores **Almagre 2D** y **Almagre 2.5D**. La historia, los decorados, el reparto y la música son los mismos; cambia el truco, que en cada versión solo es posible con su motor.

**La historia:** un trasgo cobra por cruzar un puente, y cobra por el ancho. SKI, con capa, bolsa y espada, mide cinco palmos y tiene una moneda. Al otro lado, un ogro cobra por el alto.

| Tramo | 2D (1:30) | 2.5D (1:28) |
|---|---|---|
| Entrada (0–26 s) | igual en las dos: «¡Alto! Peaje», la tarifa, la medida, «Tengo una moneda» | |
| El ancho | se aleja por el camino hasta que, con la regla delante, mide dos dedos. «Se redondea a una» | se pone de canto: es un recorte y mide cero. «¿Y cuánto es por cero?» |
| El puente | cruce de lado, con música | el mismo, con la cámara en grúa |
| El alto | se arrastra: un palmo. «No me queda suelto» | se deja caer plano; Brusca lo empuja como una alfombra. «…Cero» |
| La otra orilla | Brusca ha robado la regla y se la está comiendo. «…Corre» | |

No toca el argumento de la serie: es una aventura suelta.

## Archivos
- `comun/`: piezas, decorados, acción y música que comparten las dos.
- `2d/` y `25d/`: tiempos, escenas y montaje de cada una.
- Necesita Almagre 2D 1.0.1 y 2.5D 1.0.1 o posteriores. `python3 build.py` construye las dos en `dist/`. `pruebas/fotos.sh 2d "7 38 57"` saca cuadros sueltos y `pruebas/mide.js` mide la carga y los ms por cuadro.
