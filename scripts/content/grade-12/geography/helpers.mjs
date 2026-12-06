// Shared builders for the Grade 12 Geography course (same shapes as History).
//
// Answer-key shapes must match apps/assessment-service graders:
//  * fill_blank — exact match after trimming/collapsing spaces (and zero-width /
//    subscript-ដ normalisation), so accepted answers stay short and list the
//    common spellings (Khmer and, for names, the Latin form too).
//  * numeric — |submitted − value| ≤ tolerance (absolute). Years use tolerance 0.
//
// Lesson markdown conventions (rendered by the web app's LessonContent):
//  * `##`/`###` headings starting with និយមន័យ · ឧទាហរណ៍ · កំហុស · ចំណុចសំខាន់ ·
//    លក្ខណៈ become coloured callout boxes.
//  * A ```graph fence holds a JSON plot spec (line charts of historical data are
//    built from points + segments by `chart`).
//  * Maps, timelines and diagrams are SVGs served by the web app from
//    /content/geography-grade-12/.
//  * Years are written in Arabic digits, as in the textbook.

export {
  mc,
  trueFalse,
  fillBlank,
  numeric,
  graph,
} from '../chemistry/helpers.mjs';
import { graph } from '../chemistry/helpers.mjs';

/** A map/timeline/diagram served by the web app, with a caption line under it. */
export const figure = (file, alt, caption) =>
  `![${alt}](/content/geography-grade-12/${file})\n\n*${caption ?? alt}*`;

/** A year question: whole-number answer, no tolerance. */
export const year = (question, value, explanation, points = 2) => ({
  type: 'numeric',
  question,
  correctAnswer: { value, tolerance: 0 },
  explanation,
  points,
});

/** Markdown chronology table: rows are [when, what]. */
export const timeline = (rows) =>
  `| ពេលវេលា | ព្រឹត្តិការណ៍ |\n| --- | --- |\n${rows
    .map(([when, what]) => `| ${when} | ${what} |`)
    .join('\n')}`;

/**
 * Line chart of historical data. Each series is { data: [[x, y], …], color, label };
 * points are joined by segments (the graph renderer only plots whole-axis
 * functions, so data lines are drawn piecewise). `step: true` draws a staircase
 * (a value that holds until the next change, e.g. EU membership).
 */
export const chart = ({ series, step = false, ...spec }) => {
  const points = [];
  const segments = [];
  for (const { data, color = 'violet', label, pointLabels = false } of series) {
    data.forEach(([x, y], i) => {
      points.push({
        x,
        y,
        color,
        ...(pointLabels ? { label: String(y) } : {}),
      });
      if (i === 0) return;
      const [px, py] = data[i - 1];
      if (step) {
        segments.push({ from: [px, py], to: [x, py], color });
        segments.push({ from: [x, py], to: [x, y], color, dashed: true });
      } else {
        segments.push({
          from: [px, py],
          to: [x, y],
          color,
          ...(i === data.length - 1 && label ? { label } : {}),
        });
      }
    });
    if (step && label) {
      const [lx, ly] = data[data.length - 1];
      points[points.length - 1] = { x: lx, y: ly, color, label };
    }
  }
  return graph({ grid: true, ...spec, points, segments });
};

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

> 📘 ផ្អែកលើសៀវភៅភូមិវិទ្យា ថ្នាក់ទី១២ (ក្រសួងអប់រំ យុវជន និងកីឡា) ទំព័រ ${pages}។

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

/** Markdown data table: `head` is the header row, `rows` the body rows. */
export const table = (head, rows) =>
  `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n${rows
    .map((r) => `| ${r.join(' | ')} |`)
    .join('\n')}`;

/** A short "calculate it yourself" worked example in a callout. */
export const worked = (title, steps) =>
  `### ឧទាហរណ៍៖ ${title}\n\n${steps.map((s) => `- ${s}`).join('\n')}`;
