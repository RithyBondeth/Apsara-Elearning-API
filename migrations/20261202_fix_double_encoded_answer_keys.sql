-- Repair quiz answer keys that were stored as a JSON *string* instead of a
-- JSON object.
--
-- The course import (scripts/lib/course-content.mjs) used to send
-- JSON.stringify(answerKey) and cast it to jsonb; postgres.js encoded that
-- string once more, so correct_answer held "{\"accepted\":[...]}" rather than
-- {"accepted":[...]}. The graders read correct_answer.accepted / .value, found
-- nothing, and sent every seeded true/false, fill-in-the-blank and numeric
-- answer to manual review.
--
-- Only strings that themselves hold a JSON object or array are unwrapped, so
-- the update is safe to run more than once and leaves anything else alone.

UPDATE "quiz_questions"
SET "correct_answer" = ("correct_answer" #>> '{}')::jsonb,
    "updated_at" = now()
WHERE jsonb_typeof("correct_answer") = 'string'
  AND ("correct_answer" #>> '{}') ~ '^\s*[\{\[]';
