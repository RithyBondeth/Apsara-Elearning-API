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
//
// Lesson markdown conventions (rendered by the web app's LessonContent):
//  * `##`/`###` headings starting with និយមន័យ · រូបមន្ត · ឧទាហរណ៍ · កំហុស ·
//    ចំណុចសំខាន់ become coloured callout boxes.
//  * KaTeX: inline `$…$` (one line, never Khmer inside), display `$$…$$` on
//    their own lines. Check with `npm run validate:katex`.
//  * Terms follow the MoEYS textbook «គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២»
//    (ស៊ីត ស៊ីតរួម ស៊ីតរីក សេរី ...). Explanations are original, not copied.

/** A ```graph fence from a plot spec object (see GraphPlot in the web app). */
export const graph = (spec) =>
  '```graph\n' +
  JSON.stringify(spec, (_k, v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v)) +
  '\n```';

/**
 * A parametric curve x = fx(t), y = fy(t), t ∈ [t0, t1], as `segments` for a
 * graph spec (GraphPlot only draws y = f(x), so other curves are polylines).
 * `arrowAt` (0–1) puts one arrow on the curve to show its orientation.
 */
export const curve = (fx, fy, t0, t1, { n = 90, color = 'violet', dashed = false, arrowAt } = {}) => {
  const segs = [];
  const arrowIdx = arrowAt === undefined ? -1 : Math.min(n - 1, Math.floor(arrowAt * n));
  for (let i = 0; i < n; i++) {
    const a = t0 + ((t1 - t0) * i) / n;
    const b = t0 + ((t1 - t0) * (i + 1)) / n;
    const seg = { from: [fx(a), fy(a)], to: [fx(b), fy(b)], color };
    if (dashed) seg.dashed = true;
    if (i === arrowIdx) seg.arrow = true;
    segs.push(seg);
  }
  return segs;
};

/** A polar curve r = r(θ), θ ∈ [t0, t1], as graph segments (see `curve`). */
export const polar = (r, t0, t1, opts) =>
  curve((th) => r(th) * Math.cos(th), (th) => r(th) * Math.sin(th), t0, t1, opts);

/**
 * One lesson: objectives, the body, self-practice followed by worked answers,
 * key points, and an auto-graded quiz. (Plain markdown only: the renderer has
 * no rehype-raw, so HTML such as <details> would show as literal text.)
 */
export const lessonFor = (book) => ({
  title,
  slug,
  minutes,
  pages,
  objectives,
  body,
  practice,
  keyPoints,
  questions,
}) => ({
  title,
  slug,
  minutes,
  content: `## គោលបំណងមេរៀន

ចប់មេរៀននេះ សិស្សអាច៖

${objectives.map((item) => `- ${item}`).join('\n')}

> 📘 ផ្អែកលើសៀវភៅ${book} (ក្រសួងអប់រំ យុវជន និងកីឡា) ទំព័រ ${pages}។

${body.trim()}

## លំហាត់អនុវត្តដោយខ្លួនឯង

${practice.map(([q], i) => `**${i + 1}.** ${q}`).join('\n\n')}

### ចម្លើយ និងវិធីដោះស្រាយ

> សាកល្បងដោះស្រាយដោយខ្លួនឯងសិន រួចទើបផ្ទៀងផ្ទាត់ជាមួយចម្លើយខាងក្រោម។

${practice.map(([, a], i) => `**${i + 1}.** ${a}`).join('\n\n')}

## ចំណុចសំខាន់ត្រូវចងចាំ

${keyPoints.map((item) => `- ${item}`).join('\n')}`,
  quiz: {
    title: `តេស្ត៖ ${title}`,
    description: 'តេស្តពិនិត្យការយល់ដឹងបន្ទាប់ពីអានមេរៀនចប់។',
    xpReward: 30,
    questions,
  },
});

/** Lessons of this course cite «គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២». */
export const lesson = lessonFor('គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២');
