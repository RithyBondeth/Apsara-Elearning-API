// Shared builders for the HTML for beginners course.
//
// Lesson markdown conventions (rendered by the web app's LessonContent):
//  * `##`/`###` headings starting with និយមន័យ · ឧទាហរណ៍ · កំហុស · ចំណុចសំខាន់ ·
//    លក្ខណៈ become coloured callout boxes.
//  * `play(html)` becomes an editable practice editor with a live preview; `code`
//    is a read-only block. Neither may contain ``` or a line starting with `## `.
//  * Tags in prose and quizzes always go in `backticks`: the renderer has no
//    rehype-raw, so a bare <p> would show as odd text. A bare `$` starts KaTeX.
//  * fill_blank answers match exactly after trimming, so list every fair spelling.
export { mc, trueFalse, fillBlank } from '../../grade-12/chemistry/helpers.mjs';
export { table } from '../../grade-12/information-technology/helpers.mjs';

/** A read-only code block. */
export const code = (text, lang = 'html') =>
  '```' + lang + '\n' + text.trim() + '\n```';

/** An editor the student can change and run, with a preview of the page. */
export const play = (html) => code(html, 'html-live');

/**
 * One lesson: objectives, the body, a hands-on task with its answer, key
 * points, and an auto-graded quiz.
 */
export const lesson = ({
  title,
  slug,
  minutes,
  objectives,
  body,
  task,
  answer,
  keyPoints,
  questions,
}) => ({
  title,
  slug,
  minutes,
  content: `## គោលបំណងមេរៀន

ចប់មេរៀននេះ អ្នកអាច៖

${objectives.map((item) => `- ${item}`).join('\n')}

${body.trim()}

## សាកល្បងដោយខ្លួនឯង

${task.trim()}

### ចម្លើយគំរូ

> សាកធ្វើដោយខ្លួនឯងសិន រួចទើបផ្ទៀងផ្ទាត់ជាមួយចម្លើយខាងក្រោម។

${answer.trim()}

## ចំណុចសំខាន់ត្រូវចងចាំ

${keyPoints.map((item) => `- ${item}`).join('\n')}`,
  quiz: {
    title: `តេស្ត៖ ${title}`,
    description: 'តេស្តពិនិត្យការយល់ដឹងបន្ទាប់ពីអានមេរៀនចប់។',
    xpReward: 30,
    questions,
  },
});
