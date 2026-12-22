// CSS for beginners — follows HTML in the programming path, Khmer with the
// English terms explained. Original content (there is no MoEYS textbook for it).
//
// 7 modules, 28 lessons.
//   1 Getting started (m01)   5 Phones first (m05)
//   2 Colour and text (m02)   6 Finishing touches (m06)
//   3 Boxes (m03)             7 Final project (m07)
//   4 Layout (m04)
// Lesson slugs are prefixed `css-`.
import { MODULE_01 } from './m01/index.mjs';
import { MODULE_02 } from './m02/index.mjs';
import { MODULE_03 } from './m03/index.mjs';
import { MODULE_04 } from './m04/index.mjs';
import { MODULE_05 } from './m05/index.mjs';
import { MODULE_06 } from './m06/index.mjs';
import { MODULE_07 } from './m07/index.mjs';

export const CSS_FOR_BEGINNERS = {
  slug: 'css',
  programType: 'programming',
  categorySlug: 'web-development',
  title: 'CSS សម្រាប់អ្នកចាប់ផ្ដើម',
  description:
    'រៀនតុបតែងគេហទំព័រឲ្យស្អាត និងងាយអាន ជាភាសាខ្មែរ។ អ្នកនឹងប្រើពណ៌ អក្សរ ប្រអប់ និងការរៀបចំទំព័រ ដែលដំណើរការទាំងលើទូរស័ព្ទ និងកុំព្យូទ័រ។ វគ្គនេះបន្តពីវគ្គ HTML សម្រាប់អ្នកចាប់ផ្ដើម។',
  difficulty: 'beginner',
  estimatedHours: 22,
  modules: [
    MODULE_01,
    MODULE_02,
    MODULE_03,
    MODULE_04,
    MODULE_05,
    MODULE_06,
    MODULE_07,
  ],
};
