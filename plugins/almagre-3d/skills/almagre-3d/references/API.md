# API del motor Almagre 3D

La genera `sync.py` a partir de los comentarios del código: no se edita. Para ver el código de una función: `python scripts/api.py NOMBRE`.

## 3d/00_puente.js
```
BASE · puente: lo poco que los módulos heredados (acuarela, materiales, diálogos) esperan del motor 2D y aquí no hace falta entero
```
- `tex(w, h, d = 1.3)` textura en cm: el pincel g ya dibuja en unidades de mundo; d = px por cm

## 3d/10_mates.js
```
3D · MATEMÁTICAS. Mundo: x derecha, y ARRIBA (suelo = 0), z hacia el fondo; 1 unidad = 1 cm; ángulos en grados.
Matrices 4×4 por columnas (Float32Array de 16), como las quiere WebGL.
```
- `lin(c)` color sRGB 0–255 → lineal 0–1

## 3d/11_gl.js
```
3D · WebGL2 mínimo: contexto, programas, uniformes por nombre, texturas desde lienzos y búferes de dibujo. Las texturas se suben siempre por la unidad 15, para no pisar las que ya están puestas.
El 3D se pinta en GLC (lienzo aparte) y se copia al lienzo 2D de la película (cv): diálogos, rótulos,
transiciones y herramientas/video.py siguen funcionando igual.
```

## 3d/20_mallas.js
```
3D · MALLAS. Un Geo acumula vértices en la CPU (posición, normal, uv en cm, color); una Pieza agrupa Geos por material
y los sube una vez a la GPU: todo lo quieto que comparte material es UNA llamada de dibujo.
Las uv van en centímetros reales: un ladrillo mide lo mismo en cualquier muro, sin estirar nada.
Las normales mandan: tri() da la vuelta a los triángulos que miran al revés, así ninguna primitiva sale «del revés».
PIEZA: el constructor. Todas las primitivas aceptan mat (material), color [r,g,b] (tiñe) e id (nombre para el inspector).
```
- `p.en(o, f)` grupo: coloca un conjunto. en({en:[x,y,z], giro, esc, id}, p => {...})
- `p.caja(o)` caja: {x:[a,b], y:[a,b], z:[a,b]} o {en:[x,yBase,z], tam:[ancho,alto,fondo]}. bisel: canto matado (cm) que recoge la luz. caras: {arriba, abajo, izq, der, frente (hacia la cámara), fondo}: otro material o false para no dibujarla
- `p.torno(o)` torno: perfil [[radio, y]…] de abajo arriba girado alrededor de y (jarrón, farola, taza, pata torneada). liso:false = aristas vivas
- `p.cilindro(o)` cilindro: {en:[x,yBase,z], r, r2 (arriba), alto, lados, tapas}
- `p.esfera(o)` esfera: {en: CENTRO, r, esc:[x,y,z]}
- `p.tubo(o)` tubo a lo largo de puntos 3D: cables, barandillas, ramas. r número o función de 0…1
- `p.extruye(o)` extruye un contorno [[x,y]…] (y arriba) de z a z+fondo: letras, siluetas, hastiales, arcos
- `p.panel(o)` panel de una cara mirando a la cámara (−z): cuadro, cartel, pantalla. La textura se ajusta entera; giro/inclina lo orientan
- `p.suelo(o)` suelo o techo: {x:[a,b], z:[a,b], y, abajo:true (mira hacia abajo: un techo), n (subdivisiones), alt:(x,z)=>altura (terreno)}
- `p.muro(o)` muro de (x,z) a (x,z), con huecos de verdad: huecos = [{u:[desde,hasta] cm a lo largo, y:[abajo,arriba]}]. La cara buena mira a la DERECHA de quien camina de «de» a «a» (sala: fondo de izquierda a derecha). exterior: material de la cara de fuera. y: altura de la base (0; vale también y0)
- `p.siembra(P, L)` la misma pieza muchas veces en UNA llamada: siembra(pieza, [{en, giro, esc, tinte}…]). No cuenta para altura() ni para el inspector: no apoyes personajes encima
- `p.altura(x, z, yMax = 1e9)` altura de la superficie más alta bajo (x, z) sin pasar de yMax: apoya personajes y utilería. −1e9 si no hay nada

## 3d/21_materiales3d.js
```
3D · MATERIALES. Un material = una textura pintada pieza a pieza (los mat* de la acuarela) + cómo responde a la luz.
  relieve  cm de hondo que se leen de la pintura (− si lo claro va hundido: la junta del ladrillo)
  rug      0 espejo … 1 mate · brillo: cuánto reflejo · emite [r,g,b] y emiteK: luz propia
  alfa     'corte' (hojas, rejas) | 'mezcla' (cristal) · doble: se ve por las dos caras · suave: luz envolvente (0…1)
  viento   cm que se mece por cada metro de alto · espejo 0…1: reflejo plano de verdad (suelo pulido, agua)
```
- `liso(c, o = {})` color liso: liso([r,g,b], {rug, brillo, doble, emite, emiteK…})
- `pigmentos()` grano, aguada y secante de la acuarela: se mezclan una vez, en cuanto alguien pinta
- `pintado(w, h, f, o = {})` pinta tu propia textura en cm: pintado(w, h, g => {...}, {relieve, rug…}); d = px por cm
- `vidrio(o = {})` cristal: {c, op opacidad, rug}
- `luzMat(c, k = 3, o = {})` algo que brilla: bombilla, pantalla, letrero. k = intensidad (3 ya hace halo). No ilumina: pon además un foco
- `agua(o = {})` agua: {c color hondo, claro color somero, hondo cm para perder el fondo, ola cm, corre velocidad}

## 3d/22_voxel.js
```
3D · PERSONAJES CON VOLUMEN. Cada cuadro del elenco (la misma cuadrícula pixel de siempre) se infla a vóxeles:
el grosor de cada píxel sale de su distancia al borde, así el cuerpo es redondo, las patas finas y la cara queda igual de frente.
La espalda toma el color dominante de su fila (sin ojos ni boca). Una malla por postura, en caché.
```
- `voxeles(grid, pal, o = {})` cuadrícula [[clave…]…] + paleta → Pieza. o.cell cm por píxel, o.foot columna del pie, o.grosor 0…1 (cuánto se infla; 0 = cartón)
- `voxElenco(id, f = {})` personaje del elenco en una postura: caché por postura
- `ruta(t, P, o = {})` recorrido por puntos [[t, x, z, y?]…]: devuelve {en, giro, f, anda}. Mira hacia donde va; parado, mira a o.mira [x,z] o a la cámara (0). Los giros duran o.gira s (0,25). Los pasos van con la distancia recorrida, no con el reloj: nunca patina
- `boca(id, nom, t, f)` quien habla mueve la boca mientras salen las letras (f: {mouthO: false} para impedirlo)

## 3d/30_shaders.js
```
3D · SOMBREADORES. Todo se calcula en luz lineal de alto rango; la curva de tono es recta hasta 0,6: lo pintado a la luz justa
sale con su color de acuarela, y solo los brillos se doblan suave hacia el blanco.
```

## 3d/31_luz.js
```
3D · LUZ. Una escena da luz(t) → { sol, cielo, focos, ambiente, niebla, haz }. Todo función de t.
  sol    {az, el, col, k, sombra}   az: de dónde viene (0 fondo · 90 derecha · 180 detrás de la cámara · 270 izquierda); el: grados sobre el horizonte
  cielo  {arriba, horizonte, suelo, k, estrellas, nubes, nubeCol}  o  {hora}
  focos  [{en, col, k, radio, dir, cono (semiángulo), sombra, haz}]   k = luz a 1 m (1 ≈ la pintura con su color); máximo 8 (3 con sombra)
  haz    cuánto se ve el sol en el aire (0…3) · niebla {k, col, alto} · ambiente: multiplica la luz del cielo · rebote: refuerza la luz rebotada de un interior con gi (3; 1 = física, más oscura)
REBOTE: rejilla de sondas. En la carga, cada sonda mira en las seis direcciones y guarda qué luz le llega (cielo, sol y lámparas por
separado, con dos rebotes). Al dibujar se suman con la intensidad de ese instante: si la lámpara baja, su rebote baja con ella.
```
- `horaLuz(h, o = {})` la luz entera de Almagre a una hora (0…24): sol o luna, cielo, estrellas. o: {az, k, nubes, haz, niebla, focos, ambiente}

## 3d/32_render.js
```
3D · DIBUJO. Orden de un cuadro: sombras → reflejo plano → opaco (con z-buffer) → cielo → transparente y partículas →
oclusión y haces a media resolución → destello → desenfoque de lente → acabado (tono, tinta, papel, viñeta) → lienzo de la película.
ESCENA: escena(id, { monta(p, E), vivo(t, D, E), luz(t), gi, sombraR })
  monta  lo quieto, una vez: p es una Pieza (caja, muro, torno…)      vivo  lo que se mueve, cada cuadro (función de t)
  gi     true o {caja:{x,y,z}, n:[…], rebotes:2}: hornea la luz rebotada (interiores)
D en vivo: D.pon(pieza, {en, giro, esc, id}) · D.actor(id, {en:[x,y,z] o [x,z] (se apoya solo), giro, f, esc}) · D.luz(foco)
  giro 0 = de frente a la cámara (−z), 90 = hacia la izquierda, −90 = hacia la derecha · f = postura del elenco {happy, blink, sleep, mouthO, wide, cup…}
  D.particulas({tipo: 'polvo'|'nieve'|'lluvia'|'hojas'|'chispas'|'humo'|'luciernagas'|'burbujas', x:[a,b], y:[a,b], z:[a,b], n, tam, col, cae, viento, vida})
```
- `D.luz(f)` D.luz: un foco que se mueve o depende de lo vivo: {en, col, k, radio, dir, cono, sombra, haz}
- `D.particulas(o)` D.particulas: {tipo, x:[a,b], y:[a,b], z:[a,b], n cuántas, tam:[mín,máx] cm, a opacidad 0…1, col, col2, cae cm/s, viento, vida s, luz:false (brilla sola), brillo}. Lo que falte sale de PBASE (python api.py PBASE)
- `aPantalla(p, c = CAMU)` punto del mundo → [x, y] en px del lienzo y profundidad en cm (última cámara dibujada)

## 3d/40_camara.js
```
3D · CÁMARA. Una cámara es {ojo, mira, fov, alabeo, foco, apertura}. Estos ayudantes la calculan; todos son función de t.
```
- `travel(t, K)` recorrido por claves [[t, {ojo, mira, fov…}]…]: arranca y frena suave y pasa sin parar por las intermedias
- `orbita(o, u = 0)` giro alrededor de un punto: ángulo 0 = desde el frente (−z), + hacia la derecha; o.angulo y o.radio, o.alto pueden ir de [a, b] con u 0…1
- `temblor(c, t, k = 1)` pulso de cámara en mano
- `rayo(E, ro, rd, max = 1e9, o = {})` primer choque de un rayo con lo quieto (cm) o Infinity. o.dobles: cuenta también las caras de espaldas
- `hablaEn(t)` ¿alguien habla durante la toma que contiene t?
- `encuadra(esc, t, S, o = {})` encuadre automático: pone la cámara para que los sujetos llenen el plano, en horizontal o en vertical, sin atravesar muros. encuadra('taller', t, ['teo', 'rosa'], {plano: 'general'|'entero'|'medio'|'primero', angulo: 20, picado: 8, fov: 32, aire: 1, lado: 0}) lado −1…1 deja aire a un lado (regla de los tercios). techo 0…0,4: sitio arriba para la caja de diálogo (solo, .2 si alguien habla en esa toma). Los sujetos son ids de vivo() o puntos [x,y,z]

## 3d/50_reproductor.js
```
3D · REPRODUCTOR. La película es un objeto FILM declarativo:
  { DUR, tomas: [{t0, t1, escena, nombre, camara: (t, u, s) => cámara, acabado, post, entra: 'corte'|'disolver'|'negro'|'mosaico', dur}],
    dialogos: [{t, who, txt, mood, face, hold}], rotulos: [{t0, t1, big, small}], encima(t): dibujo 2D final,
    events(): [[t, at => sonido]…], beds(t, now), audioInit(ac), fade(t) }
Modo prueba: ?t=SEG (o &calidad=baja|media|alta, &ver=profundidad|sombra|haz). window.__seek, __perf, __audioTest, __renderSong, __inspecciona, __planta, __hoja.
```
- `bootFilm()` la película llama a bootFilm() al final de su último módulo

## 3d/60_inspector.js
```
3D · INSPECTOR. Lo que un agente necesita saber de un cuadro sin mirar la imagen: quién sale, dónde, cuánto se le ve, si flota,
si la luz está quemada y cuánto cuesta. Un cuadro entero cabe en ~150 tokens.
```
- `__planta(id, t = 0, cols = 48)` plano de la escena visto desde arriba, en texto: # muro, = ventana, - puerta · letras = objetos con id · MAYÚSCULA con @ = actor · ^ cámara. Fondo arriba. Encuadra los muros; otra zona: planta: [x0, 0, z0, x1, 1, z1] en la escena
- `__hoja(ts, cols = 4, ancho = 1600)` hoja de contactos en un solo JPEG (base64): menos imágenes que mirar
- `__huella(t)` huella del cuadro: dos llegadas distintas al mismo t deben dar la misma (nada depende del camino)

## Recetas de material: `M3.nombre({c, w, h, relieve, rug, brillo…})`

`ladrillo`, `yeso`, `madera`, `parque`, `lino`, `hormigon`, `asfalto`, `hidraulica`, `marmol`, `grava`, `cesped`, `metro`, `acero`, `barro`, `adoquin`, `arena`, `tablones`, `teja`, `papel`, `azulejo`, `chapa`, `terciopelo`, `silleria`

## De la casa 2D (motor/base): se usan igual

- **02_acuarela.js**: `wcWash(g, pts, col, a, o = {})` · `wcTex(g, w, h, a = .5, gr = .3)` · `wcInk(g, pts, w, a, s, lost = .15, col = INKC)`
- **21_audio.js**: `NT(n)` · `auBed(name, buf, type, f, q, dest)` · `bedSet(name, v, n, tc = .4)` · `env(g, at, v, atk, dur, rel = .08)` · `tone(f, at, dur, vol, type = 'sine', f2, dest = AU.bS, atk = .005)` · `noiseHit(at, dur, o)` · `bleep(at, b)` · `yawn(at, base = 300)` · `stepTap(at, v = 1, f = 1800)` · `clogClack(at, v = 1)` · `thump(at, v = 1, f = 90)` · `whoosh(at, dur = .6, v = 1, f0 = 400, f1 = 2400)` · `creak(at, v = 1)` · `doorSlam(at, v = 1)` · `doorStop(at, v = 1)` · `frameRattle(at, v = 1, n = 9)` · `alarmBeep(at, n = 4)` · `chirp(at, v = 1)` · `cloth(at, dur = .5, v = 1)` · `paperFlip(at, v = 1)`
