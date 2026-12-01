-- Lives opened by Memora ask their roll-call
UPDATE "calendar_events" AS e
SET "rollCall" = true,
    "description" = COALESCE(e."description", t."body")
FROM "lives" AS l, "event_templates" AS t
WHERE l."calendarEventId" = e."id"
  AND t."id" = e."templateId"
  AND t."platform" IS NOT NULL
  AND l."status" <> 'CANCELLED'
  AND e."rollCall" = false;

-- A live is shown to its creator's team
UPDATE "calendar_events" AS e
SET "visibility" = 'YOUTUBER'
FROM "event_templates" AS t
WHERE t."id" = e."templateId"
  AND t."platform" IS NOT NULL
  AND e."youtuberId" IS NOT NULL
  AND (e."visibility" IS NULL OR e."visibility" = 'EVERYONE');
