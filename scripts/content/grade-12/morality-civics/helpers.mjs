// Shared builders for Grade 12 Morality–Civics (សីលធម៌-ពលរដ្ឋវិជ្ជា).
//
// One file per lesson (chNN/NN-name.mjs) built with `lesson()`: objectives, the
// 📘 textbook page reference, a table of key terms in plain Khmer, the body, review
// questions + model answers, key points and a 10-question quiz. Terms follow the MoEYS
// textbook «សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី១២» (PDF page = book page + 5); lesson text is
// original. Known slips in the textbook are corrected in a comment in the lesson file.
//
// Markdown conventions (web LessonContent): `###` headings starting with និយមន័យ ·
// ឧទាហរណ៍ · កំហុស · ចំណុចសំខាន់ · លក្ខណៈ become coloured callouts. Figures are SVGs drawn
// by the web repo's scripts/figures/morality-civics-grade-12 generator.
export { mc, trueFalse, fillBlank, numeric } from '../biology/helpers.mjs';

/** Match each left item to its right item. Pairs are [left, right]. */
export const matching = (question, pairs, explanation, points = 2) => ({
  type: 'matching',
  question,
  correctAnswer: { pairs: pairs.map(([left, right]) => ({ left, right })) },
  explanation,
  points,
});

/** A lesson figure with alt text and a caption line under it. */
export const fig = (name, alt, caption) =>
  `![${alt}](/content/morality-civics-grade-12/${name}.svg)\n\n> **រូប៖** ${caption}`;

export const lesson = ({
  title,
  slug,
  minutes,
  pages,
  objectives,
  terms,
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

> 📘 ផ្អែកលើសៀវភៅសីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី១២ (ក្រសួងអប់រំ យុវជន និងកីឡា) ទំព័រ ${pages}។

## ពាក្យគន្លឹះ

| ពាក្យ | អត្ថន័យងាយៗ |
| --- | --- |
${terms.map(([term, meaning]) => `| **${term}** | ${meaning} |`).join('\n')}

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
