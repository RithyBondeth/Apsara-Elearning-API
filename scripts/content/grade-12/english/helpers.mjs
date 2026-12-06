// Shared builders for the Grade 12 English course (English for Cambodia, Book Six).
//
// Explanations are in Khmer; everything the student practises (reading texts,
// dialogues, example sentences, quiz items) is in English. Reading texts and
// dialogues are original, written for this course on the textbook's topics — the
// textbook's own passages are not reproduced.
//
// Answer-key shapes must match apps/assessment-service graders:
//  * fill_blank — case-insensitive exact match after trimming/collapsing spaces, so
//    accepted answers are short and list the usual variants (contractions etc.).
//  * matching — { pairs: [{ left, right }] }; the client gets the left items and a
//    shuffled pool of right items.
//
// Lesson markdown conventions (rendered by the web app's LessonContent):
//  * `##`/`###` headings starting with និយមន័យ · ឧទាហរណ៍ · កំហុស · ចំណុចសំខាន់ ·
//    លក្ខណៈ become coloured callout boxes.
//  * Diagrams are SVGs served by the web app from /content/english-grade-12/.

export { mc, trueFalse, fillBlank } from '../chemistry/helpers.mjs';

/** A diagram served by the web app, with a caption line under it. */
export const figure = (file, alt, caption) =>
  `![${alt}](/content/english-grade-12/${file})\n\n*${caption ?? alt}*`;

/** Matching question: pairs are [left, right]; every left must get its right. */
export const match = (question, pairs, explanation, points = 2) => ({
  type: 'matching',
  question,
  correctAnswer: { pairs: pairs.map(([left, right]) => ({ left, right })) },
  explanation,
  points,
});

/** Markdown table: `head` is the header row, `rows` the body rows. */
export const table = (head, rows) =>
  `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n${rows
    .map((r) => `| ${r.join(' | ')} |`)
    .join('\n')}`;

/** Vocabulary table: rows are [word, part of speech, Khmer meaning, example]. */
export const vocab = (rows) =>
  table(
    ['ពាក្យ', 'ថ្នាក់ពាក្យ', 'អត្ថន័យ', 'ឧទាហរណ៍ប្រយោគ'],
    rows.map(([w, pos, km, ex]) => [`**${w}**`, pos, km, `*${ex}*`]),
  );

/** A reading text: title line, then paragraphs as a quoted block. */
export const reading = (heading, paragraphs) =>
  `#### 📖 ${heading}\n\n${paragraphs.map((p) => `> ${p}`).join('\n>\n')}`;

/** A dialogue: rows are [speaker, line]. */
export const dialogue = (heading, rows) =>
  `#### 💬 ${heading}\n\n${rows.map(([who, said]) => `> **${who}:** ${said}`).join('  \n')}`;

/** Grammar form box: rows are [use, pattern, example]. */
export const forms = (rows) =>
  table(
    ['ប្រើពេល', 'ទម្រង់', 'ឧទាហរណ៍'],
    rows.map(([use, pattern, ex]) => [use, `\`${pattern}\``, `*${ex}*`]),
  );

/** Bulleted list of example sentences with a Khmer gloss each: [en, km]. */
export const examples = (rows) =>
  rows.map(([en, km]) => `- *${en}*${km ? ` — ${km}` : ''}`).join('\n');

/**
 * One lesson: objectives, the body, practice followed by model answers, key
 * points, and an auto-graded quiz. (Plain markdown only: the renderer has no
 * rehype-raw, so HTML such as <details> would show as literal text.)
 *
 * `source` says where the lesson sits in the textbook, e.g. 'Chapter 1, Unit 1 (pp. 1–3)'.
 */
export const lesson = ({
  title,
  slug,
  minutes,
  source,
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

> 📘 ផ្អែកលើសៀវភៅ *English for Cambodia, Book Six* (ក្រសួងអប់រំ យុវជន និងកីឡា) — ${source}។

${body.trim()}

## លំហាត់អនុវត្ត

${practice.map(([q], i) => `**${i + 1}.** ${q}`).join('\n\n')}

### ចម្លើយគំរូ

> សាកល្បងធ្វើដោយខ្លួនឯងសិន (សរសេរជាប្រយោគពេញជាភាសាអង់គ្លេស) រួចទើបផ្ទៀងផ្ទាត់ជាមួយចម្លើយខាងក្រោម។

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
