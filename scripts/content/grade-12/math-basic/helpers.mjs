// Shared quiz builders for this course.
//
/** Answer-key helpers — shapes must match apps/assessment-service graders. */
export const mc = (question, options, explanation, points = 1) => ({
  type: 'multiple_choice',
  question,
  options, // [answer, isCorrect][]
  explanation,
  points,
});
export const numeric = (
  question,
  value,
  explanation,
  { tolerance = 0.01, points = 2 } = {},
) => ({
  type: 'numeric',
  question,
  correctAnswer: { value, tolerance },
  explanation,
  points,
});
export const trueFalse = (question, value, explanation, points = 1) => ({
  type: 'true_false',
  question,
  correctAnswer: { value },
  explanation,
  points,
});
export const fillBlank = (question, accepted, explanation, points = 2) => ({
  type: 'fill_blank',
  question,
  correctAnswer: { accepted },
  explanation,
  points,
});

// ── Deepened lessons (rebuild of 2026-12) ─────────────────────────────────
// Same lesson format, graph fences and authoring rules as ../math-advanced
// (see the notes in its helpers.mjs); lessons cite the Basic textbook.
import { lessonFor } from '../math-advanced/helpers.mjs';

export { curve, graph, polar } from '../math-advanced/helpers.mjs';

/** One lesson citing «គណិតវិទ្យា មូលដ្ឋាន ថ្នាក់ទី១២». */
export const lesson = lessonFor('គណិតវិទ្យា មូលដ្ឋាន ថ្នាក់ទី១២');
