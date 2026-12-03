import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const webRequire = createRequire(
  path.join(here, '../../apsara-elearning-web/package.json'),
);
const katex = webRequire('katex');

const { MATH_GRADE_12_ADVANCED } =
  await import('./content/math-grade-12-advanced.mjs');
const { MATH_GRADE_12_BASIC } =
  await import('./content/math-grade-12-basic.mjs');
const { BIOLOGY_GRADE_12 } = await import('./content/biology-grade-12.mjs');
const { CHEMISTRY_GRADE_12 } =
  await import('./content/chemistry-grade-12/index.mjs');
const { KHMER_LITERATURE_GRADE_12 } =
  await import('./content/khmer-literature-grade-12/index.mjs');
const { PHYSICS_GRADE_12 } =
  await import('./content/physics-grade-12/index.mjs');
const { HISTORY_GRADE_12 } =
  await import('./content/history-grade-12/index.mjs');

/** Pulls display then inline snippets out of a markdown/plain string. */
function extractMath(text) {
  const found = [];
  if (typeof text !== 'string') return found;

  // Display first, so its inner $-free body isn't re-scanned as inline.
  const withoutDisplay = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, body) => {
    found.push({ mode: 'display', tex: body.trim() });
    return '\0'; // placeholder keeps surrounding text intact
  });

  for (const m of withoutDisplay.matchAll(/\$([^$\n]+?)\$/g)) {
    found.push({ mode: 'inline', tex: m[1].trim() });
  }
  return found;
}

const failures = [];
let checked = 0;

function check(where, text) {
  for (const { mode, tex } of extractMath(text)) {
    checked++;
    try {
      katex.renderToString(tex, {
        displayMode: mode === 'display',
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      failures.push({ where, mode, tex, message: err.message });
    }
  }
}

/** Quiz questions carry math in the prompt, the option labels and the answer note. */
function checkQuestions(where, questions = []) {
  questions.forEach((q, i) => {
    check(`${where} · q${i + 1} prompt`, q.question);
    check(`${where} · q${i + 1} explanation`, q.explanation);
    (q.options ?? []).forEach(([answer], oi) =>
      check(`${where} · q${i + 1} option${oi + 1}`, answer),
    );
  });
}

for (const course of [
  MATH_GRADE_12_ADVANCED,
  MATH_GRADE_12_BASIC,
  BIOLOGY_GRADE_12,
  CHEMISTRY_GRADE_12,
  KHMER_LITERATURE_GRADE_12,
  PHYSICS_GRADE_12,
  HISTORY_GRADE_12,
]) {
  for (const mod of course.modules) {
    for (const lesson of mod.lessons) {
      check(`${lesson.slug} · body`, lesson.content);
      checkQuestions(`${lesson.slug} · quiz`, lesson.quiz?.questions);
    }
  }
}

console.log(`Checked ${checked} LaTeX snippets.`);
if (failures.length === 0) {
  console.log('✓ All snippets compile.');
  process.exit(0);
}

console.error(`\n✗ ${failures.length} snippet(s) failed:\n`);
for (const f of failures) {
  console.error(`  [${f.mode}] ${f.where}`);
  console.error(`    tex: ${f.tex.slice(0, 120)}`);
  console.error(`    err: ${f.message.split('\n')[0]}\n`);
}
process.exit(1);
