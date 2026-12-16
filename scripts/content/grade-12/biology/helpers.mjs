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
export const numeric = (
  question,
  value,
  explanation,
  { tolerance = 0, points = 2 } = {},
) => ({
  type: 'numeric',
  question,
  correctAnswer: { value, tolerance },
  explanation,
  points,
});

// ── Deepened lessons (rebuild of 2026-12) ─────────────────────────────────
//
// One file per lesson (chNN/NN-name.mjs) built with `lesson()`: objectives, the
// 📘 textbook page reference, the body, practice + model answers, key points and
// a 10-question quiz. Terms follow the MoEYS textbook «ជីវវិទ្យា ថ្នាក់ទី១២»
// (PDF page = book page + 5). Figures are SVGs drawn by the web repo's
// scripts/figures/biology-grade-12 generator and served from
// /content/biology-grade-12/<name>.svg.
import { lessonFor } from '../math-advanced/helpers.mjs';

/** Lessons of this course cite «ជីវវិទ្យា ថ្នាក់ទី១២». */
export const lesson = lessonFor('ជីវវិទ្យា ថ្នាក់ទី១២');

/** A lesson figure with alt text and a caption line under it. */
export const fig = (name, alt, caption) =>
  `![${alt}](/content/biology-grade-12/${name}.svg)\n\n> **រូប៖** ${caption}`;
