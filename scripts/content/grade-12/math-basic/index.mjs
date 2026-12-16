// Grade 12 Mathematics — BASIC track (គណិតវិទ្យា មូលដ្ឋាន), Khmer only.
//
// This is the "Basic" (មូលដ្ឋាន) Grade 12 programme — the track taken by the
// social-science stream — and is a SEPARATE course from the "Advanced" track
// (../math-advanced). Follows the official MoEYS textbook «គណិតវិទ្យា មូលដ្ឋាន
// ថ្នាក់ទី១២» (6 chapters), deepened in 2026-12 to one file per lesson
// (chNN/NN-*.mjs, built with helpers.mjs `lesson()`):
//
//   ជំពូក១ លីមីត                       → លីមីតនៃអនុគមន៍ · ភាពជាប់             (11 lessons)
//   ជំពូក២ ដេរីវេនៃអនុគមន៍             → ដេរីវេ · អនុវត្តន៍                   (8)
//   ជំពូក៣ សិក្សាអថេរភាព និងសង់ក្រាប   → សនិទាន · អ៊ិចស្ប៉ូណង់ស្យែល · លោការីត (12)
//   ជំពូក៤ អាំងតេក្រាល                  → ព្រីមីទីវ/មិនកំណត់ · កំណត់           (11)
//   ជំពូក៥ ស្ថិតិពីរអថេរ                → ស្ថិតិពីរអថេរ · បន្ទាត់តម្រែតម្រង់   (6)
//   ជំពូក៦ កោនិក                        → ប៉ារ៉ាបូល · អេលីប · អ៊ីពែរបូល        (10)
//
// Every pre-rebuild lesson slug was kept so learner progress survives.
//
// Conventions (identical to ../math-advanced):
//  * Language: Khmer only. `modules`/`lessons` have no *_km columns, so Khmer
//    lives directly in `title`/`content`; the course row gets the Khmer string
//    in both title and title_km.
//  * Math: LaTeX rendered by KaTeX — inline `$…$` (single line, NO Khmer inside),
//    display `$$…$$` fenced on their own lines. Run `npm run validate:katex`.
//  * Lesson slugs are prefixed `basic-` so they never collide with the Advanced
//    course's lessons.
//  * STRING SAFETY: quiz question/option/explanation strings that contain a
//    prime `'` (derivative notation like f'(x)) MUST use double quotes or
//    backticks, never single quotes.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';
import { CHAPTER_06 } from './ch06/index.mjs';

export const MATH_GRADE_12_BASIC = {
  slug: 'math-basic',
  programType: 'k12',
  subjectSlug: 'mathematics',
  grade: 12,
  // Khmer-only: the course row has *_km columns, so both sides get the Khmer string.
  title: 'គណិតវិទ្យា មូលដ្ឋាន ថ្នាក់ទី១២',
  description:
    'មេរៀន​គណិតវិទ្យា​មូលដ្ឋាន​ថ្នាក់ទី១២ តាម​កម្មវិធី​សិក្សា​របស់​ក្រសួង​អប់រំ យុវជន និង​កីឡា។ គ្រប​ដណ្តប់​លីមីត ដេរីវេ សិក្សា​អថេរភាព​និង​ការ​សង់​ក្រាប អាំងតេក្រាល ស្ថិតិ​ពីរ​អថេរ និង​កោនិក ជាមួយ​ឧទាហរណ៍​និង​លំហាត់​ច្រើន។',
  difficulty: 'intermediate',
  estimatedHours: 110,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03, CHAPTER_04, CHAPTER_05, CHAPTER_06],
};
