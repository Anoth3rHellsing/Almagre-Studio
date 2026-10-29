"""Units.artdef de Ramiro, a partir del Robot Gigante de la Muerte del juego instalado.

  python herramientas/artdef.py robot  "RUTA/Sid Meier's Civilization VI"
      Ramiro se ve como el robot: copia la entrada UNIT_GIANT_DEATH_ROBOT y la llama UNIT_ALMAGRE_RAMIRO.
      Es lo seguro: la unidad del juego, con otro nombre (así lo explica la «Rough Guide to Units.artdef»).

  python herramientas/artdef.py carton "RUTA/Sid Meier's Civilization VI"
      EXPERIMENTO: Ramiro es un recorte de cartón. Usa el esqueleto y las animaciones del robot, pero sus piezas
      se cambian por una sola, el cartón (bin «Carton/Carton_Ramiro»), que hay que haber preparado antes en
      Blender, CivNexus6 y el Asset Editor (ver README.md, «El cartón 3D»).

Escribe Almagre/ArtDefs/Units.artdef. Lee los .artdef del juego (son XML) sin tocarlos."""
import copy, os, sys
import xml.etree.ElementTree as ET

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, '..', 'Almagre', 'ArtDefs', 'Units.artdef')
ROBOT, RAMIRO = 'UNIT_GIANT_DEATH_ROBOT', 'UNIT_ALMAGRE_RAMIRO'
MIEMBRO, BIN_CAT, BIN = 'AlmagreRamiroCarton', 'Carton', 'Carton_Ramiro'


def nombre(el):
    n = el.find('m_Name'); return n.get('text') if n is not None else None


def coleccion(padre, cual):
    """el <Element> con <m_CollectionName text=cual> entre los hijos de padre (m_RootCollections o m_ChildCollections)"""
    for e in padre.findall('Element'):
        c = e.find('m_CollectionName')
        if c is not None and c.get('text') == cual: return e


def buscar(ruta_civ, coleccion_raiz, elemento):
    """primer .artdef del juego cuya colección raíz tenga ese elemento (las expansiones van después de Base)"""
    hallado = None
    for raiz, _d, archivos in os.walk(ruta_civ):
        if 'artdefs' not in raiz.lower(): continue
        for a in sorted(archivos):
            if not a.lower().endswith('.artdef'): continue
            p = os.path.join(raiz, a)
            try: arbol = ET.parse(p)
            except ET.ParseError: continue
            col = coleccion(arbol.getroot().find('m_RootCollections'), coleccion_raiz)
            if col is None: continue
            for e in col.findall('Element'):
                if nombre(e) == elemento: hallado = (p, e)
    return hallado


def renombra(el, nuevo):
    el.find('m_Name').set('text', nuevo); return el


def plantilla():
    """Units.artdef vacío con las colecciones que usa un mod de unidades"""
    r = ET.Element('AssetObjects..ArtDefSet')
    v = ET.SubElement(r, 'm_Version')
    for k, x in (('major', '4'), ('minor', '0'), ('build', '451'), ('revision', '343')): ET.SubElement(v, k).text = x
    ET.SubElement(r, 'm_TemplateName', text='Units')
    rc = ET.SubElement(r, 'm_RootCollections')
    for c in ('Units', 'UnitMemberTypes', 'UnitAttachmentBins'):
        e = ET.SubElement(rc, 'Element'); ET.SubElement(e, 'm_CollectionName', text=c)
        ET.SubElement(e, 'm_ReplaceMergedCollectionElements').text = 'false'
    return r


def elemento(nombre_el, valores=(), hijos=()):
    """un <Element> de artdef con sus m_Fields, sus colecciones hijas y su nombre"""
    e = ET.Element('Element'); f = ET.SubElement(e, 'm_Fields'); mv = ET.SubElement(f, 'm_Values')
    for v in valores: mv.append(v)
    ch = ET.SubElement(e, 'm_ChildCollections')
    for nombre_col, elems in hijos:
        c = ET.SubElement(ch, 'Element'); ET.SubElement(c, 'm_CollectionName', text=nombre_col)
        ET.SubElement(c, 'm_ReplaceMergedCollectionElements').text = 'false'
        for x in elems: c.append(x)
    ET.SubElement(e, 'm_Name', text=nombre_el); ET.SubElement(e, 'm_AppendMergedParameterCollections').text = 'false'
    return e


def bin_carton():
    """UnitAttachmentBins › Carton › Groups › Carton_Ramiro › Cultures › Any › Assets › Carton_Ramiro
    (la forma del ejemplo del T-34 de CivFanatics). El BLP lo crea ModBuddy desde Almagre_Cartones.xlp."""
    blp = ET.Element('Element', {'class': 'AssetObjects..BLPEntryValue'})
    for k, x in (('m_EntryName', BIN), ('m_XLPClass', 'Unit'), ('m_XLPPath', 'Almagre_Cartones.xlp'),
                 ('m_BLPPackage', 'units/almagre_cartones'), ('m_LibraryName', 'Unit'), ('m_ParamName', 'Asset')):
        ET.SubElement(blp, k, text=x)
    esc = ET.Element('Element', {'class': 'AssetObjects..FloatValue'}); ET.SubElement(esc, 'm_fValue').text = '1.000000'; ET.SubElement(esc, 'm_ParamName', text='Scale')
    asset = elemento(BIN, [blp, esc])
    any_ = elemento('Any', hijos=[('Assets', [asset])])
    grupo = elemento(BIN, hijos=[('Cultures', [any_])])
    return elemento(BIN_CAT, hijos=[('Groups', [grupo])])


def carton(miembro_robot):
    """el miembro del robot con una sola pieza: el cartón, en el mismo punto que su primera pieza"""
    m = renombra(copy.deepcopy(miembro_robot), MIEMBRO)
    for att in m.iter('Element'):
        c = att.find('m_CollectionName')
        if c is None or c.get('text') != 'Attachments': continue
        piezas = att.findall('Element')
        for p in piezas[1:]: att.remove(p)
        if piezas:
            for b in piezas[0].iter('Element'):
                cb = b.find('m_CollectionName')
                if cb is not None and cb.get('text') == 'Bins':
                    for x in b.findall('Element')[1:]: b.remove(x)
                    for x in b.findall('Element'): renombra(x, '%s/%s' % (BIN_CAT, BIN))
            for t in piezas[0].iter('Element'):   # sin tinte: el cartón ya trae sus colores
                if t.get('class') == 'AssetObjects..ArtDefReferenceValue' and (t.find('m_ParamName') is not None and t.find('m_ParamName').get('text') == 'Tint'):
                    t.find('m_ElementName').set('text', '')
    return m


def main():
    if len(sys.argv) < 3 or sys.argv[1] not in ('robot', 'carton'):
        print(__doc__); sys.exit(1)
    modo, ruta = sys.argv[1], sys.argv[2]
    h = buscar(ruta, 'Units', ROBOT)
    if not h: sys.exit('No encuentro %s en los .artdef de %s (¿tienes Gathering Storm?)' % (ROBOT, ruta))
    origen, robot = h; print('robot en', origen)
    r = plantilla(); rc = r.find('m_RootCollections')
    unidad = renombra(copy.deepcopy(robot), RAMIRO)
    if modo == 'carton':
        miembros = [m for m in unidad.iter('Element') if m.find('m_CollectionName') is not None and m.find('m_CollectionName').get('text') == 'Members']
        tipos = [t for t in miembros[0].iter('Element') if t.find('m_ParamName') is not None and t.find('m_ParamName').get('text') == 'Type'] if miembros else []
        if not tipos: sys.exit('La entrada del robot no tiene Members/Type: ábrela en el Asset Editor y mira cómo está hecha.')
        mr = buscar(ruta, 'UnitMemberTypes', tipos[0].find('m_ElementName').get('text'))
        if not mr: sys.exit('No encuentro el miembro %s del robot' % tipos[0].find('m_ElementName').get('text'))
        print('miembro del robot:', nombre(mr[1]), 'en', mr[0])
        for m in miembros[0].findall('Element')[1:]: miembros[0].remove(m)
        tipos[0].find('m_ElementName').set('text', MIEMBRO)
        for v in miembros[0].find('Element').iter('Element'):
            if v.find('m_ParamName') is not None and v.find('m_ParamName').get('text') == 'Count': v.find('m_nValue').text = '1'
        coleccion(rc, 'UnitMemberTypes').append(carton(mr[1]))
        coleccion(rc, 'UnitAttachmentBins').append(bin_carton())
    coleccion(rc, 'Units').append(unidad)
    ET.indent(r, '\t')
    os.makedirs(os.path.dirname(SALIDA), exist_ok=True)
    with open(SALIDA, 'wb') as f:
        f.write(b'<?xml version="1.0" encoding="UTF-8" ?>\n'); f.write(ET.tostring(r, encoding='utf-8'))
    print('escrito', os.path.normpath(SALIDA), '(%s)' % ('Ramiro con el aspecto del robot' if modo == 'robot' else 'Ramiro de cartón, experimental'))


if __name__ == '__main__':
    main()
