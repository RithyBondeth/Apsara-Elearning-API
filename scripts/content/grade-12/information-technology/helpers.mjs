// Shared builders for the Grade 12 Information Technology (ICT) course.
//
// Answer-key shapes must match apps/assessment-service graders:
//  * fill_blank — exact match after trimming/collapsing spaces (and zero-width /
//    subscript-ដ normalisation), so accepted answers stay short and list the
//    common spellings (Khmer and the English term where both are used).
//  * numeric — |submitted − value| ≤ tolerance (absolute).
//
// Lesson markdown conventions (rendered by the web app's LessonContent):
//  * `##`/`###` headings starting with និយមន័យ · ឧទាហរណ៍ · កំហុស · ចំណុចសំខាន់ ·
//    លក្ខណៈ become coloured callout boxes.
//  * Diagrams are SVGs served by the web app from /content/ict-grade-12/.
//  * Code (HTML, pseudocode) goes in fenced code blocks only — the renderer has no
//    rehype-raw, and a bare `$` would start KaTeX, so neither appears in prose.

export { mc, trueFalse, fillBlank, numeric } from '../chemistry/helpers.mjs';

/** A diagram served by the web app, with a caption line under it. */
export const figure = (file, alt, caption) =>
  `![${alt}](/content/ict-grade-12/${file})\n\n*${caption ?? alt}*`;

/** Matching question: pairs are [left, right]. */
export const match = (question, pairs, explanation, points = 2) => ({
  type: 'matching',
  question,
  correctAnswer: { pairs: pairs.map(([left, right]) => ({ left, right })) },
  explanation,
  points,
});

/** Markdown data table: `head` is the header row, `rows` the body rows. */
export const table = (head, rows) =>
  `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n${rows
    .map((r) => `| ${r.join(' | ')} |`)
    .join('\n')}`;

/** Key-term table: rows are [English term, Khmer term, meaning]. */
export const terms = (rows) =>
  table(
    ['ពាក្យបច្ចេកទេស', 'ភាសាខ្មែរ', 'អត្ថន័យ'],
    rows.map(([en, km, meaning]) => [`**${en}**`, km, meaning]),
  );

/** A fenced code block (HTML, pseudocode …). */
export const code = (lang, text) => '```' + lang + '\n' + text.trim() + '\n```';

/** A short scenario / case study in a callout. */
export const scenario = (title, paragraphs) =>
  `### ឧទាហរណ៍៖ ${title}\n\n${paragraphs.join('\n\n')}`;

/**
 * One lesson: objectives, the body, review questions followed by model answers,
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

> 📘 ផ្អែកលើសៀវភៅបច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍ ថ្នាក់ទី១២ (ក្រសួងអប់រំ យុវជន និងកីឡា) ទំព័រ ${pages}។

${body.trim()}

## សំណួររំលឹកមេរៀន

${practice.map(([q], i) => `**${i + 1}.** ${q}`).join('\n\n')}

### ចម្លើយគំរូ

> សាកល្បងឆ្លើយដោយខ្លួនឯងសិន (សរសេរជាប្រយោគពេញ) រួចទើបផ្ទៀងផ្ទាត់ជាមួយចម្លើយខាងក្រោម។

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
