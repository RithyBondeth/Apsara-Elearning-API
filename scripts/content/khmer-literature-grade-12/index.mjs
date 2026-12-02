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
import { MODULE_01 } from './module-01.mjs';
import { MODULE_02 } from './module-02.mjs';
import { MODULE_03 } from './module-03.mjs';
import { MODULE_04 } from './module-04.mjs';
import { MODULE_05 } from './module-05.mjs';
import { MODULE_06 } from './module-06.mjs';
import { MODULE_07 } from './module-07.mjs';
import { MODULE_08 } from './module-08.mjs';
import { MODULE_09 } from './module-09.mjs';
import { MODULE_10 } from './module-10.mjs';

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
    MODULE_01,
    MODULE_02,
    MODULE_03,
    MODULE_04,
    MODULE_05,
    MODULE_06,
    MODULE_07,
    MODULE_08,
    MODULE_09,
    MODULE_10,
  ],
};
