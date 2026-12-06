// Grade 12 Information Technology — បច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍ ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «បច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍ ថ្នាក់ទី១២» (2015),
// a careers-oriented book in five chapters:
//   ១ ការងារនៅក្នុងសម័យបច្ចេកវិទ្យា     ៤ ការរចនា (ក្រាហ្វិក វេបសាយ ប្រព័ន្ធផ្សព្វផ្សាយសង្គម)
//   ២ ប្រព័ន្ធ                          ៥ បំណិនបង្រៀន លក់ និងការងារ
//   ៣ ការសរសេរកូដកម្មវិធី
//
// Each chapter is one module; each textbook lesson is split into focused lessons with
// objectives, explanation, tables, scenarios that reuse the book's characters, diagrams
// (web public/content/ict-grade-12/*.svg), practice with model answers and a ten-question
// quiz. Lesson text is original explanation written for this course, not copied from the
// textbook; content that has dated since 2015 is flagged with 🔄 notes. Lesson slugs are
// prefixed `ict-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';

export const INFORMATION_TECHNOLOGY_GRADE_12 = {
  slug: 'information-technology',
  programType: 'k12',
  subjectSlug: 'information-technology',
  grade: 12,
  title: 'បច្ចេកវិទ្យាព័ត៌មាន និងសារគមនាគមន៍ ថ្នាក់ទី១២',
  description:
    'វគ្គ ICT ថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ៥ ជំពូក៖ ការងារនៅក្នុងសម័យបច្ចេកវិទ្យា ប្រព័ន្ធ និងបណ្ដាញ ការសរសេរកូដកម្មវិធី (ក្បួនដោះស្រាយ និងគំនូសតាងលំហូរ) ការរចនាក្រាហ្វិក វេបសាយ និងប្រព័ន្ធផ្សព្វផ្សាយសង្គម និងបំណិនបង្រៀន លក់ និងការជ្រើសរើសសាកលវិទ្យាល័យ។ មេរៀននីមួយៗមានការពន្យល់លម្អិត ដ្យាក្រាម ស្ថានភាពជាក់ស្ដែង ព័ត៌មានធ្វើបច្ចុប្បន្នភាព សំណួររំលឹកមានចម្លើយគំរូ និងតេស្ត។',
  difficulty: 'intermediate',
  estimatedHours: 40,
  modules: [CHAPTER_01, CHAPTER_02, CHAPTER_03, CHAPTER_04, CHAPTER_05],
};
