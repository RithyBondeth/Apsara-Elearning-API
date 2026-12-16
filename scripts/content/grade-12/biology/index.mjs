// Grade 12 Biology — ជីវវិទ្យា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS Grade 12 Biology textbook (8 chapters):
//   ជំពូក១ ស៊ីមណូស្ពែម និងអង់ស្យូស្ពែម
//   ជំពូក២ ការលូតលាស់ និងតំណបរំញោចរុក្ខជាតិ
//   ជំពូក៣ តម្រៀបផ្សេងៗរបស់សារពាង្គកាយ (ប្រសាទ · វិញ្ញាណ · អង់ដូគ្រីន)
//   ជំពូក៤ នាទីរបស់ប្រូតេអ៊ីន (អាមីណេ · ប្រូតេអ៊ីន · អង់ស៊ីម)
//   ជំពូក៥ ព័ត៌មានសេនេទិច និងការសំដែងនៃសែន (ADN · សំដែងសែន · បច្ចេកវិទ្យាជីវៈ)
//   ជំពូក៦ ការវិវត្តនៃភាវៈរស់ (ដាវីន · ភ័ស្តុតាង · ផូស៊ីល)
//   ជំពូក៧ ពពួក និងសហគមន៍
//   ជំពូក៨ អេកូឡូស៊ី
//
// Conventions:
//  * Khmer only; text lives directly in title/content.
//  * Visuals: raster biology illustrations include Khmer labels beside numbered callouts and are
//    served from the web public content folder; captions remain in markdown for accessibility.
//  * Lesson slugs prefixed `bio-` so they never collide with other courses.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';
import { CHAPTER_06 } from './ch06/index.mjs';
import { CHAPTER_07 } from './ch07/index.mjs';
import { CHAPTER_08 } from './ch08/index.mjs';
import { EXTRA_QUESTIONS } from './extra-questions.mjs';

for (const module of [
  CHAPTER_01,
  CHAPTER_02,
  CHAPTER_03,
  CHAPTER_04,
  CHAPTER_05,
  CHAPTER_06,
  CHAPTER_07,
  CHAPTER_08,
]) {
  for (const lesson of module.lessons) {
    // Rebuilt lessons (helpers.mjs `lesson()`) carry their own 10 questions.
    if (lesson.quiz.questions.length >= 10) continue;
    const additions = EXTRA_QUESTIONS[lesson.slug];
    if (!additions) {
      throw new Error(`Missing expanded Biology questions for ${lesson.slug}`);
    }
    lesson.quiz.questions.push(...additions);
  }
}

export const BIOLOGY_GRADE_12 = {
  slug: 'biology',
  programType: 'k12',
  subjectSlug: 'biology',
  grade: 12,
  title: 'ជីវវិទ្យា ថ្នាក់ទី១២',
  description:
    'មេរៀន​ជីវវិទ្យា​ថ្នាក់ទី១២ តាម​កម្មវិធី​សិក្សា​ផ្លូវការ​របស់​ក្រសួង​អប់រំ យុវជន និង​កីឡា។ គ្រប​ដណ្តប់​រុក្ខជាតិ​មាន​គ្រាប់ ការ​លូតលាស់​និង​តំណ​បរំញោច ប្រព័ន្ធ​សារពាង្គកាយ ប្រូតេអ៊ីន​និង​អង់ស៊ីម ព័ត៌មាន​សេនេទិច (ADN) ការ​វិវត្ត ពពួក​និង​សហគមន៍ និង​អេកូឡូស៊ី ជាមួយ​រូបភាព​ពន្យល់​និង​លំហាត់​ច្រើន។',
  difficulty: 'intermediate',
  estimatedHours: 90,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03, CHAPTER_04, CHAPTER_05, CHAPTER_06, CHAPTER_07, CHAPTER_08],
};
