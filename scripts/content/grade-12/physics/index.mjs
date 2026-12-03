// Grade 12 Physics — រូបវិទ្យា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «រូបវិទ្យា ថ្នាក់ទី១២» (four chapters):
//   ១ ទែម៉ូឌីណាមិច              ២ រលក
//   ៣ អគ្គិសនី និងម៉ាញេទិច      ៤ រូបវិទ្យាទំនើប
//
// Each chapter is one module; each textbook lesson is split into focused lessons with
// objectives, worked examples, graphs (```graph blocks), diagrams (web
// public/content/physics-grade-12/*.svg), practice with answers and a ten-question quiz.
// Lesson text is original explanation written for this course, not copied from the
// textbook. Never put Khmer inside $…$ math. Lesson slugs are prefixed `phy-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';

export const PHYSICS_GRADE_12 = {
  slug: 'physics',
  programType: 'k12',
  subjectSlug: 'physics',
  grade: 12,
  title: 'រូបវិទ្យា ថ្នាក់ទី១២',
  description:
    'វគ្គរូបវិទ្យាថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ៤ ជំពូក៖ ទែម៉ូឌីណាមិច រលក អគ្គិសនី និងម៉ាញេទិច និងរូបវិទ្យាទំនើប។ មេរៀននីមួយៗមានការពន្យល់លម្អិត ក្រាប រូបភាព ឧទាហរណ៍ដោះស្រាយ លំហាត់មានចម្លើយ និងតេស្ត ដើម្បីត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។',
  difficulty: 'advanced',
  estimatedHours: 90,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03, CHAPTER_04],
};
