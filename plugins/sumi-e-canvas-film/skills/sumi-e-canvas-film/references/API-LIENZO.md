# API del motor Lienzo (2D pintado)

La genera `sync.py` a partir de los comentarios del código: no se edita. Para ver el código de una función: `python scripts/api.py NOMBRE`.

## lienzo/00_puente.js
```
LIENZO · puente: lo poco que los módulos heredados (acuarela, diálogos, transiciones) esperan del motor Escenarios
```

## lienzo/10_lienzo.js
```
LIENZO · 2D DE VERDAD: una escena se describe UNA vez, por capas con profundidad, y se pinta en el material que pidas:
  'acuarela' (papel reservado, veladuras, borde húmedo) · 'tinta' (sumi-e: grises, y solo conserva el color de acento)
  'papel' (recortes con sombra y fibras) · 'gouache' (plano, con sombra de grano)
Unidades: la pantalla mide 1000 de alto · x derecha · y ARRIBA, suelo en 0 · cámara de partida {x: 0, y: 330, zoom: 1}.
Profundidad (prof): 0 = infinito (no se mueve) · 1 = donde actúan los personajes · más de 1 = primer término.
  escena('valle', { estilo: 'acuarela', aire: { color: [214, 224, 226], k: .7 }, viento: 1,
    capas: [[0, p => p.cielo(['#8fb6cf', '#f3dcb4'])], [.3, p => p.monte({ y: 120, alto: 260, color: '#6f8f94' })], [1, p => p.suelo({ y: 0, color: '#7f9a4f' })]],
    vivo(t, D) { D.figura('ana', { x: ruta(t, …) }); } })
Lo de `capas` se pinta una vez al cargar, solo hasta donde llegan las cámaras de la película y a la resolución de su zoom más cercano.
PINCEL (p): pinta una capa. Todo se construye con forma(), trazo() y velo(), así que cualquier pieza nueva sale en los cuatro materiales.
p.x0, p.x1, p.y0 (abajo), p.y1 (arriba) = hasta dónde hay que cubrir · p.r() azar con semilla · p.g = contexto 2D crudo (ojo: ahí la y va hacia abajo)
```
- `rgb(c)` color: [r,g,b], '#rrggbb' → [r,g,b]
- `aPantalla(x, y, p = 1, cam = ULT.cam)` punto del mundo → píxel del lienzo
- `curva(P, cerrada = true, seg = 6)` curva cerrada (o abierta) y suave por los puntos
- `p.forma(pts, color, o = {})` LA pieza básica: polígono relleno. o: curva (suaviza) · luz [−1…1, −1…1] de dónde viene · sombra 0…1 (cuánto oscurece el lado contrario) · funde 0…1 (parte de abajo que se pierde en la niebla) flor: color que florece dentro (acuarela) · borde 0…1 · tiembla (irregularidad del contorno) · huecos: [[pts]…] · a (opacidad) · alza (altura del papel: cuánta sombra echa) · crudo (sin aire ni hora) · plano (sin textura propia)
- `p.trazo(pts, w, color, o = {})` pincelada: w = grosor, [w0, w1] (se afila) o función de 0…1. o: seco 0…1 (se rompe al final) · a · crudo · recta (sin suavizar)
- `p.velo(y0, y1, color, a = .6)` banda de niebla o de luz que nace y muere en 0 (de y0 a y1, todo el ancho)
- `p.brilla(q, color = [255, 206, 120], o = {})` algo que da luz (ventana, farol, brasa): no lo apaga la noche ni el aire. pts o {x, y, r}. halo = radio del resplandor
- `p.suelta(x, y, caja, pinta, o = {})` pieza suelta que se mueve con el viento (o con mueve(t) → {dx, dy, giro, esc}): se pinta aparte, con su pie en (x, y). caja = [izq, abajo, der, arriba] relativa al pie
- `viento(t, x = 0)` viento en un punto: ráfagas que cruzan la pantalla, −0,3…1,3

## lienzo/20_piezas.js
```
LIENZO · PIEZAS: lo que se repite en cualquier decorado. Son métodos del pincel (p.arbol, p.casa…), hechos con forma/trazo/velo.
Los colores son '#rrggbb' o [r,g,b]; x, y es siempre el pie de la pieza. En lo que ocupa todo el ancho, y puede ser función de x.
```
- `p.cielo(cols, o = {})` cielo entero: colores de arriba abajo. o: nubes 0…1, estrellas (cuántas)
- `p.astro({ x, y, r = 46, color = '#fff0c8', halo = 170, creciente = 0 })` sol o luna. o: halo (radio), fases: 0…1 (luna creciente)
- `p.nube({ x, y, ancho = 260, alto, color = '#fbf6ea', a = .92 })` nube de bollos con la base plana
- `p.monte({ y = 0, alto = 220, color = '#6f8a90', tipo = 'pico', semilla = 1, escala = 1, funde, nieve, flor })` perfil de montañas de lado a lado. tipo: 'pico' (afiladas) | 'loma' (redondas) | 'mesa'. y = base; se rellena hasta abajo. funde: se pierden en la niebla hacia la base
- `p.suelo({ y = 0, color = '#7f9a4f', hierba = 0, flor, sombra = .5, colorHierba })` suelo de lado a lado (y número o función de x): además es la altura que usan los personajes de esta profundidad. o: hierba (alto de las matas), flor
- `p.hierba({ x = this.x0, x2 = this.x1, y = 0, alto = 26, color = '#6c8a42', dens: dn = 16, fondo = 0 })` hierba de x a x2, briznas de verdad. dens: briznas cada 100 u
- `p.flores({ x = this.x0, x2 = this.x1, y = 0, alto = 24, colores = ['#d8493f', '#f3c64b', '#f7efe2'], n = 30, fondo = 20 })` flores sueltas en una franja
- `p.arbol({ x, y = 0, alto = 240, tipo = 'copa', color, tronco = '#5b4636', mece = 0, semilla })` árbol. tipo: 'copa' | 'pino' | 'cipres' | 'cerezo' | 'desnudo' | 'sauce' | 'bambu'. mece: 0 = quieto; 1 = lo mueve el viento
- `p.casa({ x, y = 0, ancho = 170, pisos = 1, color = '#ead9b8', tejado = '#b5563c', luz = false, puerta = '#5d7a6b', chimenea = true, ladea = 0 })` casa de cuento, de frente. pisos 1…3 · luz: ventanas encendidas · humo sale de {x, y} que devuelve en this.chimenea
- `p.farol({ x, y = 0, alto = 170, luz = true, color = '#3c3a44', halo = 120 })` farol de pie; encendido por defecto
- `p.valla({ x, x2, y = 0, alto = 46, color = '#a98a63', paso = 34 })` valla de madera
- `p.roca({ x, y = 0, ancho = 70, alto, color = '#8d8a88' })` piedra o roca
- `p.puente({ x, x2, y = 0, alto = 60, color = '#a5553c', baranda = 42 })` puente curvo de x a x2
- `p.mata({ x, y = 0, ancho = 110, alto = 60, color = '#5f7f45' })` seto, arbusto o mata de follaje

## lienzo/30_vivo.js
```
LIENZO · LO VIVO: lo que se mueve en cada cuadro. vivo(t, D) recibe D y le pide cosas; D las ordena por profundidad con las capas pintadas.
Todo es función de t: nada de contadores ni Math.random(). `prof` por defecto 1. Si falta `y`, los pies van al suelo de esa profundidad.
```
- `D.en(prof, f, o)` dibujo propio a una profundidad: f(g) con el contexto ya colocado en unidades de mundo (ojo: aquí la y va hacia ABAJO; el suelo sigue en 0)
- `D.actor(id, o = {})` personaje pixel del elenco. o: ruta [[t, x(, y)]…] o x, y · alto (150) · f: postura {happy, blink…} · flip (mira a la izquierda) · prof · a · vuela. Devuelve {x, y, cabeza}
- `D.figura(id, o = {})` personaje articulado (ver personaje() y FIGURA). Devuelve {x, y, mano, mano2, cabeza} en unidades de mundo, para atar cosas a la mano
- `D.luz({ x, y, r = 200, color = [255, 200, 120], k = .8, prof = 1, titila = .25, z = 1 })` resplandor que se suma. titila 0…1 (llama)
- `D.haces({ x, y, angulo = -70, abre = 34, largo = 1100, n = 6, color = [255, 236, 190], k = .3, prof = 1.2 })` haces de luz desde un punto: angulo en grados (−90 = hacia abajo), abre = abanico total
- `D.niebla({ y0 = 0, y1 = 160, color = '#eef0ea', k = .5, vel = 14, prof = .8 })` niebla que corre entre y0 e y1
- `D.agua({ y = 0, y0 = -900, color = '#5f8791', k = .42, onda = 1, prof = .9, brillos = 1 })` agua desde la orilla de enfrente (y) hacia abajo (hasta y0): refleja todo lo que está detrás. onda 0…2 · color · k = cuánto tapa el color
- `D.particulas(tipo, o = {})` partículas: 'petalos' | 'hojas' | 'nieve' | 'lluvia' | 'polen' | 'luciernagas' | 'pajaros' en todo el cuadro; 'humo' | 'chispas' desde {x, y}. o: n, color, k (tamaño), vel, prof
- `D.hilo(a, b, { comba = 40, ancho = 1.6, color = '#3a3034', prof = 1, tiembla = 1 } = {})` hilo o cuerda entre dos puntos, con comba
- `D.pieza(id, pinta, o = {})` pieza pintada con el pincel y movida cada cuadro: D.pieza('barco', p => { p.forma(…) }, { x, y, caja: [izq, abajo, der, arriba], giro (grados), esc, flip, a, mece, prof }). Se pinta una vez por nombre y estilo
- `ruta(t, K)` recorrido por claves [[t, x(, y)]…]: pasa por todas, para donde se repite el valor y no se pasa de largo. Devuelve número o [x, y]

## lienzo/32_figura.js
```
LIENZO · FIGURA: personaje articulado que se pinta en el material de la escena y camina sin patinar (el paso sale de la distancia recorrida).
  personaje('ana', { nombre: 'Ana', alto: 230, nina: true, ropa: '#3f6f8f', prenda: 'abrigo'|'vestido'|'camisa'|'tunica', pantalon, botas, piel, pelo: '#3b2a26',
    peinado: 'corto'|'melena'|'moño'|'trenza'|'rizos'|'calvo', sombrero: 'gorro'|'ala'|'boina'|'paja', bufanda: '#c8322e', capa, barba, voz: { base: 520, onda: 'triangle' } })
  D.figura('ana', { ruta: [[0, -400], [5, 100]], pose: 'pie', cara: 'feliz', lleva: 'farol', flip, corre, mano: [x, y] })
pose: pie, saluda, senala, sentado, agachado, celebra, piensa, ofrece, sujeta, triste · o ['pie', 'saluda', u] para pasar de una a otra. mano/mano2: punto del mundo al que lleva la mano.
cara: normal, feliz, triste, sorpresa, dormida, enfado · mira: 'lado' (tres cuartos) | 'frente' | 'espalda' · lleva: farol, paraguas, flor, baston, carta, cesta o función (g, mano)
```

## lienzo/40_camara.js
```
LIENZO · CÁMARA: {x, y, zoom, giro}. x, y = punto del mundo (profundidad 1) en el centro; zoom 1 = 1000 unidades de alto; giro en grados. Todo es función de t.
```
- `travel(t, K)` recorrido de cámara por claves [[t, {x, y, zoom, giro}]…]: arranca y frena suave y pasa sin parar por las intermedias
- `temblor(c, t, k = 1)` pulso de cámara en mano
- `encuadra(esc, t, S, o = {})` encuadre automático: los sujetos llenan el plano, en horizontal o en vertical, y deja sitio abajo si alguien habla en la toma. encuadra('valle', t, ['ana'], {plano: 'general'|'entero'|'medio'|'primero', lado: −1…1 (aire a un lado), aire: 1, dy: 0, giro}). t fijo = cámara quieta; t = tiempo → la sigue. Los sujetos son ids de vivo() o puntos [x, y]

## lienzo/45_musica.js
```
LIENZO · MÚSICA: instrumentos acústicos sintetizados y partitura en texto. Devuelve eventos [[t, at => …]…] para FILM.events.
  melodia('A4 C5:.5 D5:.5 - E5:2', { t0: 1, ppm: 72, inst: caja, vol: .12 })      nota:pulsos · «-» silencio · [A3 C4 E4]:2 acorde · notas en inglés con # o b
```
- `cuerda(at, f, dur, vol = .15)` cuerda pulsada (koto, guitarra, arpa): Karplus-Strong, una vez por nota
- `caja(at, f, dur, vol = .12)` caja de música
- `flauta(at, f, dur, vol = .1)` flauta con soplo y vibrato
- `piano(at, f, dur, vol = .12)` piano suave
- `cuerdas(at, f, dur, vol = .05)` colchón de cuerdas para acordes largos
- `pasos(K, { zancada = 78, suelo = 'hierba', vol = 1, t0 = K[0][0], t1 = K[K.length - 1][0] } = {})` pasos de alguien que se mueve por una ruta: uno cada `zancada` unidades. suelo: 'hierba' | 'madera' | 'piedra' | 'nieve'

## lienzo/48_letra.js
```
LIENZO · LETRA: narración y diálogos con letra de libro sobre una tira de papel (se lee encima de cualquier fondo) y rótulos.
  dialogos: [{ t, who, txt, mood, hold }]  sin `who` = narrador (cursiva, sin bleeps) · letra: 'pixel' = caja de 8 bits (por defecto con el elenco pixel)
  rotulos: [{ t0, t1, big, small, centro: true (título en el centro), color }]
```

## lienzo/50_reproductor.js
```
LIENZO · REPRODUCTOR. La película es un objeto FILM (el mismo contrato que Almagre 3D):
  { titulo, DUR, vertical: true (si nace en 9:16),
    tomas: [{t0, escena, nombre, estilo (si no, el de la escena), camara: (t, u, s) => cámara, entra: 'corte'|'disolver'|'negro'|'papel'|'tinta'|'pagina'|'mosaico', dur, aparece: seg (la escena se pinta sola), post}],
    dialogos, rotulos (ver LETRA), encima(t): dibujo final, events(): [[t, at => sonido]…], beds(t, now), audioInit(ac), fade(t), post: {marco, vineta, papel, tono} }
Modo prueba: ?t=SEG (&calidad=baja|media|alta). window.__seek, __perf, __audioTest, __renderSong, __inspecciona, __planta, __hoja, __huella.
```

## lienzo/60_inspector.js
```
LIENZO · INSPECTOR. Lo que un agente necesita saber de un cuadro sin mirar la imagen: quién sale, dónde, si se distingue del fondo, si algo lo tapa,
si flota, si la letra le cae encima y cuánto cuesta.
```
- `__planta(id, t = 0)` capas de una escena en texto: profundidad, qué ocupa y dónde pisa cada quien

## De la casa 2D (motor/base): se usan igual

- **02_acuarela.js**: `wcWash(g, pts, col, a, o = {})` · `wcTex(g, w, h, a = .5, gr = .3)` · `wcInk(g, pts, w, a, s, lost = .15, col = INKC)`
- **21_audio.js**: `NT(n)` · `auBed(name, buf, type, f, q, dest)` · `bedSet(name, v, n, tc = .4)` · `env(g, at, v, atk, dur, rel = .08)` · `tone(f, at, dur, vol, type = 'sine', f2, dest = AU.bS, atk = .005)` · `noiseHit(at, dur, o)` · `bleep(at, b)` · `yawn(at, base = 300)` · `stepTap(at, v = 1, f = 1800)` · `clogClack(at, v = 1)` · `thump(at, v = 1, f = 90)` · `whoosh(at, dur = .6, v = 1, f0 = 400, f1 = 2400)` · `creak(at, v = 1)` · `doorSlam(at, v = 1)` · `doorStop(at, v = 1)` · `frameRattle(at, v = 1, n = 9)` · `alarmBeep(at, n = 4)` · `chirp(at, v = 1)` · `cloth(at, dur = .5, v = 1)` · `paperFlip(at, v = 1)`
