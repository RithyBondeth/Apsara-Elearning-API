// Grade 12 Chemistry — គីមីវិទ្យា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «គីមីវិទ្យា ថ្នាក់ទី១២» (six chapters):
//   ១ ស៊ីនេទិចគីមី                         ២ សមាសធាតុក្នុងសូលុយស្យុងទឹក និងកម្លាំងអន្តរម៉ូលេគុល
//   ៣ អាស៊ីត និងបាស                       ៤ លំនឹងគីមី
//   ៥ ឧស្ម័ន                               ៦ គីមីសរីរាង្គ
//
// Each chapter is one module; each textbook lesson is split into focused lessons with
// objectives, worked examples, graphs (```graph blocks), diagrams (web
// public/content/chemistry-grade-12/*.svg), practice with answers and a ten-question quiz.
// Lesson text is original explanation written for this course, not copied from the
// textbook. Never put Khmer inside $…$ math. Lesson slugs are prefixed `chem-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';
import { CHAPTER_06 } from './ch06/index.mjs';

export const CHEMISTRY_GRADE_12 = {
  slug: 'chemistry',
  programType: 'k12',
  subjectSlug: 'chemistry',
  grade: 12,
  title: 'គីមីវិទ្យា ថ្នាក់ទី១២',
  description:
    'វគ្គគីមីវិទ្យាថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ៦ ជំពូក៖ ស៊ីនេទិចគីមី សូលុយស្យុងទឹក និងកម្លាំងអន្តរម៉ូលេគុល អាស៊ីត និងបាស លំនឹងគីមី ឧស្ម័ន និងគីមីសរីរាង្គ។ មេរៀននីមួយៗមានការពន្យល់លម្អិត ក្រាប រូបភាព ឧទាហរណ៍ដោះស្រាយ លំហាត់មានចម្លើយ និងតេស្ត ដើម្បីត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។',
  difficulty: 'advanced',
  estimatedHours: 90,
  modules: [
    CHAPTER_01,
    CHAPTER_02,
    CHAPTER_03,
    CHAPTER_04,
    CHAPTER_05,
    CHAPTER_06,
  ],
};
