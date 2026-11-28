-- Stars and dock entries saved before the English rename point at the new addresses
CREATE OR REPLACE FUNCTION pg_temp.modern_path(path text) RETURNS text AS $$
DECLARE
  rule record;
BEGIN
  -- First match wins, nested pages come first
  FOR rule IN
    SELECT * FROM (VALUES
      (1, '^/recrutements/([^/]+)/([^/]+)/entretien$', '/recruitments/\1/\2/interview'),
      (2, '^/lives/([^/]+)/bilan-createur$', '/lives/\1/creator-report'),
      (3, '^/lives/([^/]+)/bilan$', '/lives/\1/report'),
      (4, '^/lives/apercu$', '/lives/preview'),
      (5, '^/pages/corbeille$', '/pages/trash'),
      (6, '^/play/classement$', '/play/ranking'),
      (7, '^/play/trophees$', '/play/trophies'),
      (8, '^/play/parties/', '/play/sessions/'),
      (9, '^/play/joueurs/', '/play/players/'),
      (10, '^/configuration/acces$', '/settings/access'),
      (11, '^/configuration/equipes$', '/settings/teams'),
      (12, '^/configuration/youtubeurs(/|$)', '/settings/creators\1'),
      (13, '^/configuration/formations(/|$)', '/settings/trainings\1'),
      (14, '^/systeme/activite$', '/system/activity'),
      (15, '^/systeme/employes$', '/system/employees'),
      (16, '^/systeme/files$', '/system/queues'),
      (17, '^/systeme/journaux$', '/system/logs'),
      (18, '^/systeme/sante$', '/system/health'),
      (19, '^/systeme/sondes$', '/system/probes'),
      (20, '^/systeme/stockage$', '/system/storage'),
      (21, '^/tableau-de-bord(/|$)', '/dashboard\1'),
      (22, '^/moderateurs(/|$)', '/members\1'),
      (23, '^/projets(/|$)', '/projects\1'),
      (24, '^/taches(/|$)', '/tasks\1'),
      (25, '^/reunions(/|$)', '/meetings\1'),
      (26, '^/calendrier(/|$)', '/calendar\1'),
      (27, '^/formations(/|$)', '/trainings\1'),
      (28, '^/recrutements(/|$)', '/recruitments\1'),
      (29, '^/maturite(/|$)', '/maturity\1'),
      (30, '^/nouveautes(/|$)', '/changelog\1'),
      (31, '^/statut(/|$)', '/status\1'),
      (32, '^/parametres(/|$)', '/preferences\1'),
      (33, '^/configuration(/|$)', '/settings\1'),
      (34, '^/systeme(/|$)', '/system\1')
    ) AS rules(position, pattern, replacement) ORDER BY position
  LOOP
    IF path ~ rule.pattern THEN
      RETURN regexp_replace(path, rule.pattern, rule.replacement);
    END IF;
  END LOOP;
  RETURN path;
END;
$$ LANGUAGE plpgsql;

-- A page starred under both addresses keeps its newest name once
UPDATE "accounts" SET "favorites" = (
  SELECT COALESCE(jsonb_agg(kept.star ORDER BY kept.position), '[]'::jsonb)
  FROM (
    SELECT DISTINCT ON (pg_temp.modern_path(entry.star ->> 'path'))
      jsonb_set(entry.star, '{path}', to_jsonb(pg_temp.modern_path(entry.star ->> 'path'))) AS star,
      entry.position
    FROM jsonb_array_elements("favorites") WITH ORDINALITY AS entry(star, position)
    ORDER BY pg_temp.modern_path(entry.star ->> 'path'), entry.position DESC
  ) AS kept
)
WHERE EXISTS (
  SELECT 1 FROM jsonb_array_elements("favorites") AS entry(star)
  WHERE pg_temp.modern_path(entry.star ->> 'path') <> entry.star ->> 'path'
);

UPDATE "accounts" SET "mobileDock" = ARRAY(
  SELECT pg_temp.modern_path(entry.path)
  FROM unnest("mobileDock") WITH ORDINALITY AS entry(path, position)
  GROUP BY pg_temp.modern_path(entry.path)
  ORDER BY MIN(entry.position)
)
WHERE EXISTS (
  SELECT 1 FROM unnest("mobileDock") AS entry(path)
  WHERE pg_temp.modern_path(entry.path) <> entry.path
);
