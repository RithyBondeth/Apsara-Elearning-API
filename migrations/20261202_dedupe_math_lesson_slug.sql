-- Two Grade 12 Math (Advanced) lessons were imported with the same slug,
-- 'adv-integration-by-parts'. Lesson lookup by slug is global and takes the
-- first match, so one of the two could not be opened reliably.
--
-- The substitution-and-parts lesson now uses 'adv-integration-techniques'
-- (scripts/content/math-grade-12-advanced.mjs). This renames it in databases
-- that imported the course before that change. Matching on the title leaves the
-- "par parties" lesson alone, and a database without the duplicate is untouched.

UPDATE "lessons"
SET "slug" = 'adv-integration-techniques',
    "updated_at" = now()
WHERE "slug" = 'adv-integration-by-parts'
  AND "title" = 'បច្ចេកទេសអាំងតេក្រាល៖ ជំនួស និងដោយផ្នែក'
  AND NOT EXISTS (
    SELECT 1 FROM "lessons" WHERE "slug" = 'adv-integration-techniques'
  );
