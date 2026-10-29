-- Almagre · menú de partida (FrontEnd): la civ y su líder en la pantalla de elegir líder.
-- Solo con Gathering Storm (el Robot Gigante de la Muerte, al que sustituye Ramiro, es de esa expansión).

INSERT INTO Players
	(Domain, CivilizationType, CivilizationName, CivilizationIcon, CivilizationAbilityName, CivilizationAbilityDescription, CivilizationAbilityIcon,
	 LeaderType, LeaderName, LeaderIcon, LeaderAbilityName, LeaderAbilityDescription, LeaderAbilityIcon)
VALUES
	('Players:Expansion2_Players', 'CIVILIZATION_ALMAGRE', 'LOC_CIVILIZATION_ALMAGRE_NAME', 'ICON_CIVILIZATION_ALMAGRE',
	 'LOC_TRAIT_CIVILIZATION_ALMAGRE_FERIA_NAME', 'LOC_TRAIT_CIVILIZATION_ALMAGRE_FERIA_DESCRIPTION', 'ICON_CIVILIZATION_ALMAGRE',
	 'LEADER_ALMAGRE_PROSPERO', 'LOC_LEADER_ALMAGRE_PROSPERO_NAME', 'ICON_LEADER_ALMAGRE_PROSPERO',
	 'LOC_TRAIT_LEADER_ALMAGRE_ALCALDE_NAME', 'LOC_TRAIT_LEADER_ALMAGRE_ALCALDE_DESCRIPTION', 'ICON_LEADER_ALMAGRE_PROSPERO');

INSERT INTO PlayerItems
	(Domain, CivilizationType, LeaderType, Type, Icon, Name, Description, SortIndex)
VALUES
	('Players:Expansion2_Players', 'CIVILIZATION_ALMAGRE', 'LEADER_ALMAGRE_PROSPERO', 'UNIT_ALMAGRE_RAMIRO', 'ICON_UNIT_ALMAGRE_RAMIRO',
	 'LOC_UNIT_ALMAGRE_RAMIRO_NAME', 'LOC_UNIT_ALMAGRE_RAMIRO_DESCRIPTION', 10);
