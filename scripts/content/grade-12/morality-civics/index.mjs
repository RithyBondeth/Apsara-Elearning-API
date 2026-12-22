// Grade 12 Morality–Civics — សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី១២» (3 chapters):
//   ជំពូក១ តម្លៃមនុស្ស (11 textbook lessons, pp. 1–64)
//   ជំពូក២ វប្បធម៌សន្តិភាព (13, pp. 65–138)
//   ជំពូក៣ ការចូលរួមអភិវឌ្ឍសង្គម (12, pp. 139–200)
//
// Long textbook lessons are split into focused ones (see helpers.mjs for the
// lesson shape). Lesson slugs are prefixed `civ-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';

export const MORALITY_CIVICS_GRADE_12 = {
  slug: 'morality-civics',
  programType: 'k12',
  subjectSlug: 'morality-civics',
  grade: 12,
  title: 'សីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី១២',
  description:
    'វគ្គសីលធម៌-ពលរដ្ឋវិជ្ជា ថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា។ ជំពូកទី១ «តម្លៃមនុស្ស»៖ បញ្ញា ការបង្កើតថ្មី គំនិត ទំនោរ ឆន្ទៈ តម្លៃ សីលញាណ ទំនួលខុសត្រូវ គុណធម៌ សិទ្ធិ ច្បាប់ និងយុត្តិធម៌។ ជំពូកទី២ «វប្បធម៌សន្តិភាព»៖ មង្គល៣៨ សាសនា និងសិទ្ធិមនុស្ស។ ជំពូកទី៣ «ការចូលរួមអភិវឌ្ឍសង្គម»៖ រដ្ឋ តុលាការ សេដ្ឋកិច្ច និងបរិស្ថានពិភពលោក។ មេរៀននីមួយៗមានពាក្យគន្លឹះពន្យល់ងាយៗ ឧទាហរណ៍ពីជីវិតប្រចាំថ្ងៃនៅកម្ពុជា សំណួរមានចម្លើយគំរូ និងតេស្ត។',
  difficulty: 'intermediate',
  estimatedHours: 40,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03],
};
