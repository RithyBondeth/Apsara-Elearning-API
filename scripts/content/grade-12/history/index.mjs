// Grade 12 History — ប្រវត្តិវិទ្យា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «ប្រវត្តិវិទ្យា ថ្នាក់ទី១២» (three chapters):
//   ១ ប្រវត្តិសាស្ត្រពិភពលោក (1919–1991 និងបញ្ហាសកល)
//   ២ ប្រវត្តិសាស្ត្រប្រទេសកម្ពុជា (1863–1993)
//   ៣ ប្រវត្តិសាស្ត្រតំបន់ (អាស៊ីអាគ្នេយ៍ និងមជ្ឈិមបូព៌ា)
//
// Each chapter is one module; each textbook lesson is split into focused lessons with
// objectives, explanation, timelines, data charts (```graph blocks), maps and diagrams
// (web public/content/history-grade-12/*.svg), practice with model answers and a
// ten-question quiz. Lesson text is original explanation written for this course, not
// copied from the textbook; known slips in the textbook are corrected. Lesson slugs are
// prefixed `his-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';

export const HISTORY_GRADE_12 = {
  slug: 'history',
  programType: 'k12',
  subjectSlug: 'history',
  grade: 12,
  title: 'ប្រវត្តិវិទ្យា ថ្នាក់ទី១២',
  description:
    'វគ្គប្រវត្តិវិទ្យាថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ៣ ជំពូក៖ ប្រវត្តិសាស្ត្រពិភពលោក ប្រវត្តិសាស្ត្រប្រទេសកម្ពុជា (1863–1993) និងប្រវត្តិសាស្ត្រតំបន់អាស៊ីអាគ្នេយ៍ និងមជ្ឈិមបូព៌ា។ មេរៀននីមួយៗមានការពន្យល់លម្អិត ផែនទី ដ្យាក្រាម ក្រាបទិន្នន័យ កាលប្បវត្តិ សំណួររំលឹកមានចម្លើយគំរូ និងតេស្ត ដើម្បីត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។',
  difficulty: 'advanced',
  estimatedHours: 80,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03],
};
