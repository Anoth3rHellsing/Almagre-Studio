"""Almagre Studios · guarda el banner y la foto de perfil del canal en PNG, al tamaño exacto que pide YouTube.
uso:  python build.py && python render.py            → dist/almagre-studios-banner.png (2560×1440) y -perfil.png (800×800)
      python render.py --guias                       → además, copias con la zona segura marcada (para revisar)
Usa el mismo método que herramientas/video.py: el lienzo a la medida exacta y un fotograma dibujado con drawFrame(t)."""
import asyncio, base64, os, pathlib, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, '..', 'herramientas'))
import video   # noqa: E402
from playwright.async_api import async_playwright   # noqa: E402

PIEZAS = [('banner', 2560, 1440, 2.0), ('perfil', 800, 800, 2.0)]   # (modo, ancho, alto, instante t: fija bombillas y vapor)

async def main():
    url = pathlib.Path(os.path.join(here, 'dist', 'canal.html')).resolve().as_uri(); guias = '--guias' in sys.argv
    async with async_playwright() as p:
        b = await video.launch(p, {})
        for modo, w, h, t in PIEZAS:
            for g in ([False, True] if guias else [False]):
                pg, errs = await video.open_film(b, url, w, h, '&modo=%s%s' % (modo, '&guias=1' if g else ''))
                png = await pg.evaluate("t => { for (let i = 30; i > 0; i--) drawFrame(t - i / 60, 1); drawFrame(t, 1); return cv.toDataURL('image/png').slice(22); }", t)
                out = os.path.join(here, 'dist', 'almagre-studios-%s%s.png' % (modo, '-guias' if g else ''))
                open(out, 'wb').write(base64.b64decode(png)); await pg.close()
                print('%s · %d×%d · %.1f MB%s' % (os.path.basename(out), w, h, os.path.getsize(out) / 1e6, ('  errores: %s' % errs[:3]) if errs else ''))
        await b.close()

asyncio.run(main())
