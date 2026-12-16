// Grade 12 Earth and Environmental Science — ផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «ផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២» (4 chapters):
//   ជំពូក១ ភពផែនដី (ធនធានរ៉ែ · សិលា · ពុកផុយ និងដី · សំណឹក និងការចាក់បង្គរ)
//   ជំពូក២ សកល (ផែនដី · ព្រះចន្ទ · ព្រះអាទិត្យ · ប្រព័ន្ធព្រះអាទិត្យ)
//   ជំពូក៣ តារា កាឡាក់ស៊ី និងសកល
//   ជំពូក៤ បញ្ហាបរិស្ថានលើពិភពលោក
//
// Each textbook lesson is split into focused lessons (see helpers.mjs for the
// lesson shape). Lesson slugs are prefixed `es-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';

export const EARTH_SCIENCE_GRADE_12 = {
  slug: 'earth-science',
  programType: 'k12',
  subjectSlug: 'earth-science',
  grade: 12,
  title: 'ផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២',
  description:
    'វគ្គផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា៖ ធនធានរ៉ែ សិលា ដំណើរពុកផុយ ដី សំណឹក និងការចាក់បង្គរ ប្រព័ន្ធព្រះអាទិត្យ តារា កាឡាក់ស៊ី និងសកល ព្រមទាំងបញ្ហាបរិស្ថានលើពិភពលោក។ មេរៀននីមួយៗមានការពន្យល់លម្អិត រូបភាព ឧទាហរណ៍ពីប្រទេសកម្ពុជា លំហាត់មានចម្លើយគំរូ និងតេស្ត។',
  difficulty: 'intermediate',
  estimatedHours: 60,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03, CHAPTER_04],
};
