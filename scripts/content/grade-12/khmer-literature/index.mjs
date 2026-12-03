// Grade 12 Khmer Literature — អក្សរសាស្ត្រខ្មែរ ថ្នាក់ទី១២, Khmer only.
//
// Follows the official MoEYS textbook «អក្សរសាស្ត្រខ្មែរ ថ្នាក់ទី១២» (10 lessons), which is
// also the lesson list of the ministry's e-learning course (elearning.moeys.gov.kh):
//   ១ អក្សរសិល្ប៍ខេមរនិយម        ២ អក្សរសិល្ប៍ព្រាហ្មណ៍និយម     ៣ អក្សរសិល្ប៍ពុទ្ធនិយម
//   ៤ សិល្បៈ                      ៥ ល្ខោន                       ៦ សិលាចារឹក និងរបាំ
//   ៧ ប្រពៃណី ទំនៀមទម្លាប់        ៨ កំណាព្យ                     ៩ ទំនាក់ទំនងអក្សរសិល្ប៍ខ្មែរ និងបរទេស
//   ១០ អក្សរសិល្ប៍បរទេស
//
// Each textbook lesson is one module here; its sections (អំណាន · បំណិន · ការនិយាយ · សំណេរ)
// become separate lessons, each with a quiz. Lesson text is original explanation written
// for this course, not copied from the textbook. Lesson slugs are prefixed `khm-`.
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

export const KHMER_LITERATURE_GRADE_12 = {
  slug: 'khmer-literature',
  programType: 'k12',
  subjectSlug: 'khmer-language',
  grade: 12,
  title: 'អក្សរសាស្ត្រខ្មែរ ថ្នាក់ទី១២',
  description:
    'មេរៀនអក្សរសាស្ត្រខ្មែរថ្នាក់ទី១២ តាមសៀវភៅសិក្សាគោលរបស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ១០ មេរៀន៖ អក្សរសិល្ប៍ខេមរនិយម ព្រាហ្មណ៍និយម ពុទ្ធនិយម សិល្បៈ ល្ខោន សិលាចារឹក និងរបាំ ប្រពៃណីទំនៀមទម្លាប់ កំណាព្យ ទំនាក់ទំនងអក្សរសិល្ប៍ខ្មែរ និងបរទេស និងអក្សរសិល្ប៍បរទេស។ មេរៀននីមួយៗមានការពន្យល់លម្អិត ឧទាហរណ៍ លំហាត់គំរូ និងតេស្ត ដើម្បីត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។',
  difficulty: 'intermediate',
  estimatedHours: 60,
  modules: [
    CHAPTER_01,
    CHAPTER_02,
    CHAPTER_03,
    CHAPTER_04,
    CHAPTER_05,
    CHAPTER_06,
    CHAPTER_07,
    CHAPTER_08,
    CHAPTER_09,
    CHAPTER_10,
  ],
};
