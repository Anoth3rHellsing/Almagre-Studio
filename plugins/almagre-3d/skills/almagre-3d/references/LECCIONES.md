# Lecciones del motor 3D

Síntoma → causa → regla. Se busca con `python scripts/lecciones.py síntoma`; las de producción en 2D (guion, sonido, dirección) están en LECCIONES-2D.md.

## Luz
- **Interior casi negro aunque entra sol.** La física es así: por una persiana entra poca luz. Sube `cielo.k` (3–5) y `rebote` (3–5) antes que añadir focos.
- **Exterior lavado, amarillo, sin montañas.** `haz` de interior usado al aire libre: se acumula en 25 m de aire. 0,02–0,06 en exteriores.
- **Todo quemado de día.** Sol 2,4 + cielo 0,8 pasa de 1 en cualquier pared clara. De día, sol 1 y cielo 0,6.
- **Muebles con el filo blanco junto a la pared.** La consulta del rebote se salía de la rejilla al desplazarse según el reflejo y devolvía cielo. Se decide con el punto sin desplazar.
- **Mancha oscura al lado de una ventana.** Los armónicos de orden 1 se pasan de negativo junto a una luz muy fuerte: la parte direccional va atenuada (0,5).
- **Línea de luz en la esquina de dos muros.** El muro con `grosor` termina justo en la esquina y el sol se cuela. Alárgalo 20–25 cm por cada lado (y corre los `huecos` lo mismo).
- **Trama de rayas en el haz a través de una persiana.** Muestrear siempre en las mismas alturas crea moiré: cada paso se desplaza unos cm con un ruido que el desenfoque borra.

## Geometría y cámara
- **Una pared no se ve.** Las paredes son de una cara: invierte `de` y `a`. (`exterior:` pinta la otra.)
- **El inspector dice que alguien flota sobre tablones.** El rayo cae por la junta. Se mide en cinco puntos.
- **La caja de diálogo tapa la cabeza.** `encuadra` deja sitio si alguien habla en esa toma; con cámara a mano, sube `mira`.
- **El personaje sale cortado en vertical.** El `lado` horizontal es demasiado en 9:16; `encuadra` ya lo reduce. Prueba siempre `--vertical` si va a redes.

## Aspecto
- **Caleidoscopio en el cielo.** Una textura de papel repetida en espejo dibuja figuras si tiene manchas grandes. Se divide por su propia versión borrosa y se mezclan dos giros.

## WebGL
- **«attempt to use a deleted object» y el rebote sale a cero.** Se guardaba el búfer activo después de crear otro. Guarda el estado **antes** de cambiar nada.
- **Una textura cambia sola a mitad de un cuadro.** Subirla por la unidad 0 pisa la que está puesta. Todas las subidas van por la unidad 15.
- **Tras perder el contexto, todo negro.** El objeto `gl` es el mismo pero lo que contenía no: las cachés llevan un número de generación (`GLK`).

## Personajes
- **Un personaje muy redondo parece una pelota de tres cuartos.** Los ojos se hundían en la curva. El frente va aplanado; aun así, no lo gires más de 30° respecto a la cámara en los diálogos.
- **Gotas de lluvia en el cristal que parecen bolitas.** Esferas opacas: hazlas planas, pocas y pintadas en una tarjeta con `alfa: 'mezcla'`.
