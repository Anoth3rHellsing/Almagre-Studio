-- Copia los textos de Almagre (es_ES) a en_US, para que se lean igual con el juego en inglés.
-- Va después de Almagre_Textos.xml en la misma acción UpdateText.
INSERT OR REPLACE INTO LocalizedText (Language, Tag, Text)
	SELECT 'en_US', Tag, Text FROM LocalizedText WHERE Language = 'es_ES' AND Tag LIKE '%ALMAGRE%';
