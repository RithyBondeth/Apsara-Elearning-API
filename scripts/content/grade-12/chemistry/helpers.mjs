// Shared builders for the Grade 12 Chemistry course.
//
// Answer-key shapes must match apps/assessment-service graders:
//  * fill_blank — exact match after trimming/collapsing spaces (and zero-width /
//    subscript-ដ normalisation), so accepted answers stay short and list the
//    common spellings.
//  * numeric — |submitted − value| ≤ tolerance (absolute). Ask for numbers of a
//    sensible size ("in units of 10⁻⁵ mol·L⁻¹·s⁻¹") so students type ordinary
//    decimals.
//
// Lesson markdown conventions (rendered by the web app's LessonContent):
//  * `##`/`###` headings starting with និយមន័យ · រូបមន្ត · ឧទាហរណ៍ · កំហុស ·
//    ចំណុចសំខាន់ become coloured callout boxes.
//  * A ```graph fence holds a JSON plot spec (functions of x, points, segments).
//  * Diagrams are SVGs served by the web app from /content/chemistry-grade-12/.
//  * KaTeX: inline `$…$`, display `$$…$$`; never put Khmer inside math.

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
  { tolerance = 0.01, points = 2 } = {},
) => ({
  type: 'numeric',
  question,
  correctAnswer: { value, tolerance },
  explanation,
  points,
});

/** A ```graph fence from a plot spec object (see GraphPlot in the web app). */
export const graph = (spec) => '```graph\n' + JSON.stringify(spec) + '\n```';

/** A diagram served by the web app, with a caption line under it. */
export const figure = (file, alt, caption) =>
  `![${alt}](/content/chemistry-grade-12/${file})\n\n*${caption ?? alt}*`;

/**
 * One lesson: objectives, the body, self-practice followed by worked answers,
 * key points, and an auto-graded quiz. (Plain markdown only: the renderer has
 * no rehype-raw, so HTML such as <details> would show as literal text.)
 */
export const lesson = ({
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

> 📘 ផ្អែកលើសៀវភៅគីមីវិទ្យា ថ្នាក់ទី១២ (ក្រសួងអប់រំ យុវជន និងកីឡា) ទំព័រ ${pages}។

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
