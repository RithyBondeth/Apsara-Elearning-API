// JavaScript for beginners — follows CSS in the programming path, Khmer with
// the English terms explained. Original content (there is no MoEYS textbook).
//
// 8 modules, 33 lessons:
//   1 Getting started (m01)     5 Changing the page (m05)
//   2 Making decisions (m02)    6 Time, memory and data (m06)
//   3 Functions and loops (m03) 7 Finding mistakes (m07)
//   4 Lists and objects (m04)   8 Final project (m08)
// Lesson slugs are prefixed `js-`.
import { MODULE_01 } from './m01/index.mjs';
import { MODULE_02 } from './m02/index.mjs';
import { MODULE_03 } from './m03/index.mjs';
import { MODULE_04 } from './m04/index.mjs';
import { MODULE_05 } from './m05/index.mjs';
import { MODULE_06 } from './m06/index.mjs';
import { MODULE_07 } from './m07/index.mjs';
import { MODULE_08 } from './m08/index.mjs';

export const JAVASCRIPT_FOR_BEGINNERS = {
  slug: 'javascript',
  programType: 'programming',
  categorySlug: 'web-development',
  title: 'JavaScript សម្រាប់អ្នកចាប់ផ្ដើម',
  description:
    'រៀនធ្វើឲ្យគេហទំព័រគិត និងឆ្លើយតប ជាភាសាខ្មែរ។ អ្នកនឹងសរសេរកូដដែលគណនា សម្រេចចិត្ត ធ្វើការដដែលៗជំនួសអ្នក និងប្ដូរទំព័រពេលគេចុច។ វគ្គនេះបន្តពីវគ្គ HTML និង CSS សម្រាប់អ្នកចាប់ផ្ដើម។',
  difficulty: 'beginner',
  estimatedHours: 30,
  modules: [
    MODULE_01,
    MODULE_02,
    MODULE_03,
    MODULE_04,
    MODULE_05,
    MODULE_06,
    MODULE_07,
    MODULE_08,
  ],
};
