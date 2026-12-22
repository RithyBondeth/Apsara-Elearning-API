// HTML for beginners — the first step of the programming path, Khmer with the
// English terms explained. Original content (there is no MoEYS textbook for it).
//
// 6 modules, 24 lessons:
//   1 Getting started (m01)   4 Tables and forms (m04)
//   2 Text (m02)              5 Well-built pages (m05)
//   3 Links and media (m03)   6 Final project (m06)
// Each lesson has a practice editor (see helpers `play`) and a ten-question quiz.
// Lesson slugs are prefixed `html-`.
import { MODULE_01 } from './m01/index.mjs';
import { MODULE_02 } from './m02/index.mjs';
import { MODULE_03 } from './m03/index.mjs';
import { MODULE_04 } from './m04/index.mjs';
import { MODULE_05 } from './m05/index.mjs';
import { MODULE_06 } from './m06/index.mjs';

export const HTML_FOR_BEGINNERS = {
  slug: 'html',
  programType: 'programming',
  categorySlug: 'web-development',
  title: 'HTML សម្រាប់អ្នកចាប់ផ្ដើម',
  description:
    'រៀនបង្កើតគេហទំព័រពីចំណុចសូន្យ ជាភាសាខ្មែរ ដោយមិនចាំបាច់ធ្លាប់សរសេរកូដពីមុនមក។ មេរៀននីមួយៗមានការពន្យល់ងាយយល់ ឧទាហរណ៍ កន្លែងសរសេរកូដដែលបង្ហាញលទ្ធផលភ្លាមៗ លំហាត់មានចម្លើយគំរូ និងតេស្ត។',
  difficulty: 'beginner',
  estimatedHours: 18,
  modules: [MODULE_01, MODULE_02, MODULE_03, MODULE_04, MODULE_05, MODULE_06],
};
