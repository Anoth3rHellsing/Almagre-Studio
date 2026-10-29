"""Arte de los mods de Civ VI de Almagre, sacado del elenco pixel (personajes/src/elenco.js): python build.py
  → Almagre/Textures/*.dds           íconos de la civ, de Próspero y de Ramiro; Próspero en grande y el fondo de la calle
  → ElencoDeAlmagre/Textures/*.dds    íconos del elenco para las unidades normales
  → ElencoDeAlmagre/Data/*            SQL de íconos y textos, generados desde ELENCO_UNIDADES (una sola fuente)
  → cartones/*.obj, *.mtl, *.png      los recortes de cartón para el experimento 3D (la malla sigue el contorno del sprite)
  → vista-previa.png                  hoja de contacto para revisar todo de un vistazo
Opciones: --sin-fondo  no vuelve a pintar la calle (usa el PNG que haya en herramientas/calle.png).
Requiere Python 3 con Pillow y Node (para leer elenco.js); para el fondo, Playwright de Node y canal/dist/canal.html."""
import base64, json, math, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
HERR = os.path.join(AQUI, 'herramientas')
ALM = os.path.join(AQUI, 'Almagre')
ELE = os.path.join(AQUI, 'ElencoDeAlmagre')
CART = os.path.join(AQUI, 'cartones')

ALMAGRE, ORO = (184, 69, 46), (232, 178, 92)   # los de canal/src/70_canal.js

# tamaños que usa el juego para cada clase de ícono (los mismos que los mods de civ publicados)
T_CIV = [22, 30, 32, 36, 44, 45, 48, 50, 64, 80, 128, 200, 256]
T_LIDER = [32, 45, 48, 50, 55, 64, 80, 256]
T_UNIDAD = [22, 32, 38, 50, 70, 80, 95, 200, 256]

# el ejército: unidad del juego → personaje del elenco (id, opciones de cuadro), nombre en el juego
ELENCO_UNIDADES = [
    ('UNIT_WARRIOR', 'becario', {}, 'Becario de cartón', 'Guerrero'),
    ('UNIT_SCOUT', 'ramiro', {'chick': True}, 'Patito', 'Explorador'),
    ('UNIT_SETTLER', 'tito', {'happy': True, 'fill': 'todo'}, 'Tito Mimbre', 'Colono'),
    ('UNIT_BUILDER', 'hortensia', {'dirt': True, 'happy': True}, 'Hortensia', 'Constructor'),
    ('UNIT_ARCHER', 'valeria', {'happy': True}, 'Valeria', 'Arquero'),
    ('UNIT_SWORDSMAN', 'teo', {'clogs': True, 'sarten': True}, 'Teo con sartén', 'Espadachín'),
    ('UNIT_CATAPULT', 'tarifa', {'angry': True}, 'Don Tarifa', 'Catapulta'),
    ('UNIT_KNIGHT', 'duplex', {'angry': True}, 'Madame Dúplex', 'Caballero'),
    ('UNIT_MUSKETMAN', 'rosa', {}, 'Rosa Mijares', 'Mosquetero'),
    ('UNIT_TRADER', 'tetera', {}, 'La Tetera', 'Comerciante'),
    ('UNIT_LINE_INFANTRY', 'cubito', {}, 'Cubito', 'Infantería de línea'),
    ('UNIT_INFANTRY', 'fermin', {'arms': 'torch'}, 'Fermín', 'Infantería'),
    ('UNIT_SPY', 'lina', {}, 'Lina', 'Espía'),
    ('UNIT_TANK', 'tempano', {'angry': True}, 'Profesor Témpano', 'Tanque'),
]
RAMIRO = ('ramiro', {'spy': True, 'feet': True})
RAMIRO_RETRATO = ('ramiro', {'spy': True, 'shades': True, 'feet': True})
PROSPERO = ('prospero', {'happy': True, 'sash': True, 'flower': True})

# la sartén de Teo (el elenco no la tiene): se pinta encima, en alto, con el mango hacia su mano
SARTEN = ['....KKKKK....',
          '..KKsssssKK..',
          '.KsSSSSSSSsK.',
          'KsSSSSSSSSSsK',
          'KsSSSSSSSSSsK',
          '.KsSSSSSSSsK.',
          '..KKsssssKK..',
          '....KKKKK....']
SARTEN_PAL = {'K': (30, 24, 28, 255), 'S': (64, 64, 74, 255), 's': (112, 112, 124, 255), 'h': (126, 74, 40, 255)}


# ---------- lectura del elenco ----------
def cuadros(pedidos):
    """{clave: (id, opciones)} → {clave: (Image RGBA a 1 px por píxel, x del pie)}"""
    limpio = {k: [i, {a: b for a, b in o.items() if a != 'sarten'}] for k, (i, o) in pedidos.items()}
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
        json.dump(limpio, f)
    try:
        r = subprocess.run(['node', os.path.join(HERR, 'sprites.js'), f.name], capture_output=True, text=True, check=True)
    finally:
        os.unlink(f.name)
    d, out = json.loads(r.stdout), {}
    for k, v in d.items():
        im = Image.frombytes('RGBA', (v['w'], v['h']), base64.b64decode(v['rgba']))
        if pedidos[k][1].get('sarten'):
            im = con_sarten(im)
        out[k] = (recorta(im), v['foot'])
    return out


def con_sarten(im):
    """Teo mira a la derecha; su mano está en el borde derecho del cazo (x≈21, y≈20)."""
    w, h = im.size
    g = Image.new('RGBA', (w + 8, h), (0, 0, 0, 0)); g.paste(im, (0, 0))
    px = g.load(); x0, y0 = 21, 4
    for j, fila in enumerate(SARTEN):
        for i, c in enumerate(fila):
            if c != '.': px[x0 + i, y0 + j] = SARTEN_PAL[c]
    for k in range(6):   # el mango en diagonal, de la sartén a la mano
        x, y = x0 + 6 - k, y0 + 8 + k
        px[x, y] = SARTEN_PAL['h']
        for dx, dy in ((-1, 0), (1, 0), (0, 1)):
            if px[x + dx, y + dy][3] == 0: px[x + dx, y + dy] = SARTEN_PAL['K']
    return g


def recorta(im):
    """quita el margen transparente (los cuadros traen aire arriba para sombreros y saltos)"""
    return im.crop(im.getbbox())


# ---------- utilidades de imagen ----------
def silueta(im):
    """ícono de bandera: glifo blanco (el juego lo tiñe con el color del jugador). Los trazos finos de tinta de dentro
    (ojos, costuras, la cinta del sombrero) quedan a media opacidad para que se siga leyendo el personaje;
    las zonas oscuras grandes (un sombrero de copa) siguen siendo glifo."""
    w, h = im.size; src = im.load(); out = Image.new('RGBA', (w, h), (0, 0, 0, 0)); dst = out.load()
    def tinta(x, y):
        if not (0 <= x < w and 0 <= y < h): return False
        r, g, b, a = src[x, y]; return a > 0 and r * .3 + g * .59 + b * .11 < 45
    for y in range(h):
        for x in range(w):
            if not src[x, y][3]: continue
            vec = ((1, 0), (-1, 0), (0, 1), (0, -1))
            borde = any(not (0 <= x + dx < w and 0 <= y + dy < h) or src[x + dx, y + dy][3] == 0 for dx, dy in vec)
            trazo = tinta(x, y) and sum(not tinta(x + dx, y + dy) for dx, dy in vec) >= 2
            dst[x, y] = (255, 255, 255, 110 if trazo and not borde else 255)
    return out


def encaja(im, lado, margen=0.08, abajo=False):
    """el sprite en un cuadrado de `lado`: escala entera (píxel nítido) desde ×2; entre ×1 y ×2, vecino a la escala
    justa (si no, los personajes altos quedarían diminutos); por debajo de ×1, reducción suave"""
    w, h = im.size; caja = lado * (1 - 2 * margen); s = min(caja / w, caja / h)
    if s >= 1:
        s = math.floor(s) if s >= 2 else s; im2 = im.resize((round(w * s), round(h * s)), Image.NEAREST)
    else:
        im2 = im.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)
    c = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
    y = lado - im2.height - round(lado * margen) if abajo else (lado - im2.height) // 2
    c.alpha_composite(im2, ((lado - im2.width) // 2, y)); return c


def escala_nativa(nativa, lado):
    """de un dibujo a resolución nativa (pixel art) al tamaño del juego: múltiplo exacto → vecino; si no, desde el grande"""
    n = nativa.width
    if lado % n == 0: return nativa.resize((lado, lado), Image.NEAREST)
    grande = nativa.resize((n * max(1, 256 // n), n * max(1, 256 // n)), Image.NEAREST)
    return grande.resize((lado, lado), Image.LANCZOS)


def circulo_pixel(n, color, borde):
    """disco pixelado de n×n con anillo"""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); px = im.load(); c = (n - 1) / 2; r = n / 2 - .2
    for y in range(n):
        for x in range(n):
            d = math.hypot(x - c, y - c)
            if d <= r: px[x, y] = borde + (255,) if d > r - 1.3 else color + (255,)
    return im


def guarda(im, carpeta, nombre):
    """DDS sin comprimir (B8G8R8A8, lo que pide el Asset Editor) y una copia PNG para mirarla"""
    os.makedirs(carpeta, exist_ok=True)
    im.save(os.path.join(carpeta, nombre + '.dds'))
    os.makedirs(os.path.join(carpeta, 'png'), exist_ok=True)
    im.save(os.path.join(carpeta, 'png', nombre + '.png'))


def atlas(celdas, lado, por_fila):
    filas = math.ceil(len(celdas) / por_fila)
    a = Image.new('RGBA', (lado * por_fila, lado * filas), (0, 0, 0, 0))
    for i, c in enumerate(celdas):
        a.alpha_composite(c, ((i % por_fila) * lado, (i // por_fila) * lado))
    return a


# ---------- cartones: la malla sigue el contorno del sprite (no hace falta transparencia en el material) ----------
def rectangulos(im):
    """tramos horizontales de píxeles opacos, fundidos hacia abajo cuando se repiten: (x0, y0, x1, y1)"""
    w, h = im.size; a = im.load(); tramos = []
    for y in range(h):
        x = 0
        while x < w:
            if a[x, y][3]:
                x0 = x
                while x < w and a[x, y][3]: x += 1
                tramos.append([x0, y, x, y + 1])
            else: x += 1
    hechos = []
    for t in sorted(tramos, key=lambda t: (t[1], t[0])):
        for r in hechos:
            if r[0] == t[0] and r[2] == t[2] and r[3] == t[1]: r[3] = t[3]; break
        else: hechos.append(list(t))
    return hechos


def carton(im, pie, nombre, k=8, tex=512, px_m=0.1):
    """OBJ de doble cara en el plano XZ (Z arriba, como Blender): 1 píxel del sprite = px_m unidades.
    La cara trasera usa las mismas UV con el orden invertido: vista por detrás, el sprite sale en espejo
    (si la tarjeta va de perfil, el pato mira hacia donde camina en los dos sentidos)."""
    os.makedirs(CART, exist_ok=True)
    w, h = im.size
    t = Image.new('RGBA', (tex, tex), (0, 0, 0, 0)); t.alpha_composite(im.resize((w * k, h * k), Image.NEAREST), (0, 0))
    t.save(os.path.join(CART, nombre + '.png')); t.save(os.path.join(CART, nombre + '.dds'))
    rs = rectangulos(im); v, vt, f = [], [], []
    for x0, y0, x1, y1 in rs:
        base = len(v)
        for x, y in ((x0, y1), (x1, y1), (x1, y0), (x0, y0)):
            v.append(((x - pie) * px_m, 0.0, (h - y) * px_m)); vt.append((x * k / tex, 1 - y * k / tex))
        a, b, c, d = (base + i + 1 for i in range(4))
        f += [(a, b, c), (a, c, d), (a, c, b), (a, d, c)]   # delante y detrás
    with open(os.path.join(CART, nombre + '.obj'), 'w', encoding='utf-8') as o:
        o.write('# Recorte de cartón de %s · %d triángulos · 1 píxel = %g\nmtllib %s.mtl\no %s\n' % (nombre, len(f), px_m, nombre, nombre))
        for p in v: o.write('v %.4f %.4f %.4f\n' % p)
        for p in vt: o.write('vt %.6f %.6f\n' % p)
        o.write('usemtl %s\n' % nombre)
        for a, b, c in f: o.write('f %d/%d %d/%d %d/%d\n' % (a, a, b, b, c, c))
    with open(os.path.join(CART, nombre + '.mtl'), 'w', encoding='utf-8') as o:
        o.write('newmtl %s\nKd 1 1 1\nmap_Kd %s.png\n' % (nombre, nombre))
    return len(f)


# ---------- piezas ----------
def iconos_civ(ramiro):
    nat = Image.new('RGBA', (24, 24), (0, 0, 0, 0)); s = silueta(ramiro)
    nat.alpha_composite(s, ((24 - s.width) // 2, (24 - s.height) // 2))
    for t in T_CIV: guarda(escala_nativa(nat, t), os.path.join(ALM, 'Textures'), 'Almagre_Civ%d' % t)
    return escala_nativa(nat, 256)


def iconos_lider(prospero):
    """retrato redondo: Próspero de la banda para arriba, con el ala del sombrero, sobre almagre con anillo de oro"""
    nat = circulo_pixel(32, ALMAGRE, ORO)
    cara = prospero.crop((0, prospero.height - 27, prospero.width, prospero.height))
    mask = circulo_pixel(32, (255, 255, 255), (255, 255, 255)); capa = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    capa.alpha_composite(cara, ((32 - cara.width) // 2, 32 - cara.height - 1))
    capa.putalpha(Image.composite(capa.getchannel('A'), Image.new('L', (32, 32), 0), mask.getchannel('A')))
    nat.alpha_composite(capa)
    for t in T_LIDER: guarda(escala_nativa(nat, t), os.path.join(ALM, 'Textures'), 'Almagre_Prospero%d' % t)
    return escala_nativa(nat, 256)


def iconos_unidad(retrato, figura, carpeta, prefijo):
    """atlas de 2 por fila: índice 0 = retrato a color, índice 1 = glifo de bandera"""
    for t in T_UNIDAD:
        guarda(atlas([encaja(retrato, t, abajo=True), encaja(silueta(figura), t)], t, 2), carpeta, '%s%d' % (prefijo, t))


def lider_grande(prospero):
    """FALLBACK_NEUTRAL: Próspero entero, de pie abajo y al centro (se ve en carga y diplomacia sin escena 3D)"""
    k = 15; im = prospero.resize((prospero.width * k, prospero.height * k), Image.NEAREST)
    c = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); c.alpha_composite(im, ((1024 - im.width) // 2, 1024 - im.height - 24))
    guarda(c, os.path.join(ALM, 'Textures'), 'FALLBACK_NEUTRAL_ALMAGRE_PROSPERO'); return c


def fondo(sin_fondo):
    png = os.path.join(HERR, 'calle.png')
    if not sin_fondo:
        canal = os.path.join(AQUI, '..', 'canal')
        subprocess.run([sys.executable, os.path.join(canal, 'build.py')], check=True, capture_output=True)
        env = dict(os.environ); raiz = subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()
        if raiz: env['NODE_PATH'] = raiz
        subprocess.run(['node', os.path.join(HERR, 'fondos.js'), png, '1920', '1080'], check=True, env=env)
    if not os.path.exists(png):
        print('  (sin fondo: falta herramientas/calle.png)'); return None
    im = Image.open(png).convert('RGBA')
    guarda(im, os.path.join(ALM, 'Textures'), 'LEADER_ALMAGRE_PROSPERO_BACKGROUND'); return im


# ---------- datos del mod del elenco (generados para que no se desincronicen del arte) ----------
def datos_elenco():
    os.makedirs(os.path.join(ELE, 'Data'), exist_ok=True); os.makedirs(os.path.join(ELE, 'Text'), exist_ok=True)
    n = len(ELENCO_UNIDADES)
    filas = ['<?xml version="1.0" encoding="utf-8"?>', '<!-- Generado por build.py desde ELENCO_UNIDADES: no lo edites a mano. -->', '<GameInfo>', '\t<IconTextureAtlases>']
    for t in T_UNIDAD:
        filas.append('\t\t<Row Name="ICON_ATLAS_ELENCO_ALMAGRE" IconSize="%d" IconsPerRow="2" IconsPerColumn="%d" Filename="Elenco_Unidades%d.dds"/>' % (t, n, t))
    filas += ['\t</IconTextureAtlases>', '\t<IconDefinitions>']
    for i, (u, *_r) in enumerate(ELENCO_UNIDADES):
        filas.append('\t\t<Replace Name="ICON_%s_PORTRAIT" Atlas="ICON_ATLAS_ELENCO_ALMAGRE" Index="%d"/>' % (u, 2 * i))
        filas.append('\t\t<Replace Name="ICON_%s" Atlas="ICON_ATLAS_ELENCO_ALMAGRE" Index="%d"/>' % (u, 2 * i + 1))
    filas += ['\t</IconDefinitions>', '</GameInfo>', '']
    open(os.path.join(ELE, 'Data', 'Elenco_Iconos.xml'), 'w', encoding='utf-8').write('\n'.join(filas))
    t = ['<?xml version="1.0" encoding="utf-8"?>', '<!-- Generado por build.py desde ELENCO_UNIDADES: no lo edites a mano. -->', '<GameData>', '\t<LocalizedText>']
    for u, _id, _o, nombre, clase in ELENCO_UNIDADES:
        for lang in ('es_ES', 'en_US'):
            t.append('\t\t<Replace Tag="LOC_%s_NAME" Language="%s"><Text>%s (%s)</Text></Replace>' % (u, lang, nombre, clase))
    t += ['\t</LocalizedText>', '</GameData>', '']
    open(os.path.join(ELE, 'Text', 'Elenco_Textos.xml'), 'w', encoding='utf-8').write('\n'.join(t))


# ---------- hoja de contacto ----------
def vista_previa(civ, lider, ramiro_atlas, elenco_atlas, grande, calle, cartones):
    W = 1800; hoja = Image.new('RGBA', (W, 2000), (243, 236, 220, 255)); d = ImageDraw.Draw(hoja)
    try: letra = ImageFont.truetype('DejaVuSans.ttf', 13)
    except OSError: letra = ImageFont.load_default()
    def rotulo(x, y, s): d.text((x, y), s, fill=(42, 33, 28, 255), font=letra)
    # pantalla de carga simulada
    y = 20; rotulo(20, y, 'Pantalla de carga y diplomacia: fondo (calle Almagre) + FALLBACK_NEUTRAL de Próspero'); y += 18
    if calle is not None:
        esc = calle.resize((960, 540), Image.LANCZOS); g = grande.resize((540, 540), Image.LANCZOS)
        esc.alpha_composite(g, (60, 0)); hoja.alpha_composite(esc, (20, y))
    # íconos sobre los colores del juego
    x0 = 1000; rotulo(x0, 20, 'Ícono de la civ (glifo, teñido)'); fondo_c = Image.new('RGBA', (256, 256), ALMAGRE + (255,)); fondo_c.alpha_composite(civ); hoja.alpha_composite(fondo_c, (x0, 38))
    rotulo(x0 + 280, 20, 'Ícono del líder'); hoja.alpha_composite(lider, (x0 + 280, 38))
    rotulo(x0, 310, 'Ramiro: retrato y bandera (256)'); osc = Image.new('RGBA', ramiro_atlas.size, (52, 46, 60, 255)); osc.alpha_composite(ramiro_atlas); hoja.alpha_composite(osc, (x0, 328))
    # el ejército
    y = 600; rotulo(20, y, 'El ejército del elenco (retrato y bandera, 80 px)'); y += 18
    osc = Image.new('RGBA', (elenco_atlas.width, elenco_atlas.height), (52, 46, 60, 255)); osc.alpha_composite(elenco_atlas)
    # el atlas es de 2 columnas; se reparte en filas de 7 parejas
    for i, (u, _id, _o, nombre, clase) in enumerate(ELENCO_UNIDADES):
        cx, cy = 20 + (i % 7) * 250, y + (i // 7) * 120
        hoja.alpha_composite(osc.crop((0, i * 80, 160, i * 80 + 80)), (cx, cy)); rotulo(cx, cy + 84, '%s · %s' % (clase, nombre))
    # cartones
    y = 880; rotulo(20, y, 'Recortes de cartón (malla = contorno del sprite; número de triángulos con las dos caras)'); y += 18
    x = 20
    for nombre, (im, tri) in cartones.items():
        g = im.resize((im.width * 4, im.height * 4), Image.NEAREST)
        if x + g.width > W - 20: x = 20; y += 260
        hoja.alpha_composite(g, (x, y + 240 - g.height)); rotulo(x, y + 244, '%s · %d tri' % (nombre.replace('Carton_', ''), tri)); x += max(g.width, 120) + 24
    hoja = hoja.crop((0, 0, W, y + 270)); hoja.save(os.path.join(AQUI, 'vista-previa.png'))


def main():
    sin_fondo = '--sin-fondo' in sys.argv
    pedidos = {'ramiro': RAMIRO, 'ramiro_retrato': RAMIRO_RETRATO, 'prospero': PROSPERO}
    for u, i, o, *_r in ELENCO_UNIDADES: pedidos[u] = (i, o)
    C = cuadros(pedidos)
    print('elenco leído: %d cuadros' % len(C))
    civ = iconos_civ(C['ramiro'][0])
    lider = iconos_lider(C['prospero'][0])
    iconos_unidad(C['ramiro_retrato'][0], C['ramiro'][0], os.path.join(ALM, 'Textures'), 'Almagre_Ramiro')
    ramiro256 = Image.open(os.path.join(ALM, 'Textures', 'png', 'Almagre_Ramiro256.png'))
    grande = lider_grande(C['prospero'][0])
    calle = fondo(sin_fondo)
    # el ejército: un atlas por tamaño, 2 columnas (retrato, bandera) y una fila por unidad
    for t in T_UNIDAD:
        celdas = []
        for u, *_r in ELENCO_UNIDADES:
            im = C[u][0]; celdas += [encaja(im, t, abajo=True), encaja(silueta(im), t)]
        guarda(atlas(celdas, t, 2), os.path.join(ELE, 'Textures'), 'Elenco_Unidades%d' % t)
    datos_elenco()
    elenco80 = Image.open(os.path.join(ELE, 'Textures', 'png', 'Elenco_Unidades80.png'))
    cart = {'Carton_Ramiro': (C['ramiro'][0], carton(C['ramiro'][0], C['ramiro'][0].width / 2, 'Carton_Ramiro'))}
    for u, *_r in ELENCO_UNIDADES:
        nombre = 'Carton_' + u.replace('UNIT_', '').title().replace('_', '')
        cart[nombre] = (C[u][0], carton(C[u][0], C[u][0].width / 2, nombre))
    vista_previa(civ, lider, ramiro256, elenco80, grande, calle, cart)
    print('listo: Almagre/Textures, ElencoDeAlmagre/Textures y Data, cartones/ (%d), vista-previa.png' % len(cart))


if __name__ == '__main__':
    main()
