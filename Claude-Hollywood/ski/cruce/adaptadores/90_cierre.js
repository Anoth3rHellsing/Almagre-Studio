/* SKI · especial de cruce · lo último que hay dentro de la caja ALMAGRE: lo poco que hay que decirles a los módulos prestados desde dentro
   (aquí se ven sus nombres internos; fuera, solo lo que build.py exporta). Los nombres nuevos llevan el sufijo CR. */
/* La fachada del Hotel Medialuna, que es lo único del hotel que la ciudad necesita (ciudadPaint la mira para amueblar sus ventanas).
   hotelPaint() entero pinta también el vestíbulo, que aquí no se trae. */
function hotelFachadaCR() { if (!HLX.front) HLX.front = paintHotelFront(); }
