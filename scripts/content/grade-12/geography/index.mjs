// Grade 12 Geography — ភូមិវិទ្យា ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «ភូមិវិទ្យា ថ្នាក់ទី១២» (eight chapters):
//   ១ លក្ខណៈសង្គមកម្ពុជា                 ៥ មជ្ឈមណ្ឌលជុំវិញសេដ្ឋកិច្ចពិភពលោក
//   ២ អភិវឌ្ឍន៍ប្រជាជនមិនស្មើគ្នា          ៦ សហរដ្ឋអាមេរិក
//   ៣ សេដ្ឋកិច្ចកម្ពុជា                    ៧ ប្រទេសជប៉ុន
//   ៤ នគរូបនីយកម្មនៅកម្ពុជា               ៨ សហភាពអឺរ៉ុប
//
// Each chapter is one module; each textbook lesson is split into focused lessons with
// objectives, explanation, tables, worked data examples, data charts (```graph blocks),
// maps and diagrams (web public/content/geography-grade-12/*.svg), practice with model
// answers and a ten-question quiz. Lesson text is original explanation written for this
// course, not copied from the textbook; outdated figures and known slips in the textbook
// are flagged with 🔄 notes. Lesson slugs are prefixed `geo-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';
import { CHAPTER_06 } from './ch06/index.mjs';
import { CHAPTER_07 } from './ch07/index.mjs';
import { CHAPTER_08 } from './ch08/index.mjs';

export const GEOGRAPHY_GRADE_12 = {
  slug: 'geography',
  programType: 'k12',
  subjectSlug: 'geography',
  grade: 12,
  title: 'ភូមិវិទ្យា ថ្នាក់ទី១២',
  description:
    'វគ្គភូមិវិទ្យាថ្នាក់ទី១២ជាភាសាខ្មែរ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ៨ ជំពូក៖ លក្ខណៈសង្គមកម្ពុជា អភិវឌ្ឍន៍ប្រជាជនមិនស្មើគ្នា សេដ្ឋកិច្ចកម្ពុជា នគរូបនីយកម្មនៅកម្ពុជា មជ្ឈមណ្ឌលសេដ្ឋកិច្ចពិភពលោក សហរដ្ឋអាមេរិក ជប៉ុន និងសហភាពអឺរ៉ុប។ មេរៀននីមួយៗមានការពន្យល់លម្អិត ផែនទី ដ្យាក្រាម ក្រាបទិន្នន័យ តារាងប្រៀបធៀប ព័ត៌មានធ្វើបច្ចុប្បន្នភាព សំណួររំលឹកមានចម្លើយគំរូ និងតេស្ត ដើម្បីត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។',
  difficulty: 'advanced',
  estimatedHours: 80,
  modules: [
    CHAPTER_01,
    CHAPTER_02,
    CHAPTER_03,
    CHAPTER_04,
    CHAPTER_05,
    CHAPTER_06,
    CHAPTER_07,
    CHAPTER_08,
  ],
};
