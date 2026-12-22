// Grade 12 Mathematics — ADVANCED track (គណិតវិទ្យា កម្រិតខ្ពស់), Khmer only.
//
// Follows the official MoEYS textbook «គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២» (9 chapters),
// deepened in 2026-12 to one file per lesson (chNN/NN-*.mjs, built with
// helpers.mjs `lesson()`), plus a 10th chapter from the Grade 11 book:
//
//   ជំពូក១ លីមីតនៃស៊ីត                 → ស៊ីត · លីមីត · ស៊េរី              (9 lessons)
//   ជំពូក២ ដេរីវេនៃអនុគមន៍             → ដេរីវេ · ឌីផេរ៉ង់ស្យែល · អនុវត្តន៍  (11)
//   ជំពូក៣ អថេរភាព និងក្រាប            → អសនិទាន · ត្រីកោណមាត្របន្សំ       (10)
//   ជំពូក៤ អាំងតេក្រាលកំណត់            → ផលបូករីម៉ាន · ផ្ទៃ · មាឌ            (12)
//   ជំពូក៥ សមីការឌីផេរ៉ង់ស្យែល         → លំដាប់ទី១ · លំដាប់ទី២ · រំញ័រ       (11)
//   ជំពូក៦ បំណែងចែកប្រូបាប             → អថេរចៃដន្យ · ទ្វេធា · ណរម៉ាល់      (11)
//   ជំពូក៧ វ៉ិចទ័រក្នុងលំហ              → ផលគុណវ៉ិចទ័រ · បន្ទាត់ · ប្លង់       (12)
//   ជំពូក៨ ភាពចែកដាច់                  → វិធីចែកអឺគ្លីត · ចំនួនបឋម · GCD/LCM (10)
//   ជំពូក៩ សមីការប៉ារ៉ាម៉ែត្រ           → ប៉ារ៉ាម៉ែត្រ · កូអរដោនេប៉ូលែ         (8)
//   ជំពូក១០ ចំនួនកុំផ្លិច (Grade 11 book ch.7, examined in BacII)      → ដឺម័រ · ឫស · ធរណីមាត្រ (17)
//
// Every pre-rebuild lesson slug was kept so learner progress survives.
//
// Conventions match ../math-basic:
//  * Khmer only; Khmer lives in title/content directly.
//  * Math: KaTeX — inline `$…$` (single line, NO Khmer inside), display `$$…$$`
//    on their own lines. `npm run validate:katex`.
//  * ```graph fenced blocks (escaped backticks inside template literals) render
//    to SVG in the web via components/learn/graph-plot.
//  * Lesson slugs prefixed `adv-` so they never collide with other courses.
//  * STRING SAFETY: quiz strings containing a prime `'` (f'(x)) use double
//    quotes or backticks, never single quotes.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';
import { CHAPTER_06 } from './ch06/index.mjs';
import { CHAPTER_07 } from './ch07/index.mjs';
import { CHAPTER_08 } from './ch08/index.mjs';
import { CHAPTER_09 } from './ch09/index.mjs';
import { CHAPTER_10 } from './ch10/index.mjs';

export const MATH_GRADE_12_ADVANCED = {
  slug: 'math',
  programType: 'k12',
  subjectSlug: 'mathematics',
  grade: 12,
  title: 'គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២',
  description:
    'មេរៀន​គណិតវិទ្យា​កម្រិត​ខ្ពស់​ថ្នាក់ទី១២ តាម​កម្មវិធី​សិក្សា​ផ្លូវការ​របស់​ក្រសួង​អប់រំ យុវជន និង​កីឡា។ គ្រប​ដណ្តប់​លីមីត​នៃ​ស៊ីត ដេរីវេ អថេរភាព​អនុគមន៍ អាំងតេក្រាល​កំណត់ សមីការ​ឌីផេរ៉ង់ស្យែល បំណែងចែក​ប្រូបាប វ៉ិចទ័រ​ក្នុង​លំហ ភាព​ចែក​ដាច់ សមីការ​ប៉ារ៉ាម៉ែត្រ និង​ចំនួន​កុំផ្លិច ជាមួយ​ក្រាប​និង​លំហាត់​ច្រើន។',
  difficulty: 'advanced',
  estimatedHours: 130,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03, CHAPTER_04, CHAPTER_05, CHAPTER_06, CHAPTER_07, CHAPTER_08, CHAPTER_09, CHAPTER_10],
};
