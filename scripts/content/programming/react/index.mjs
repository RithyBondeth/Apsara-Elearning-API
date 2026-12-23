// React for beginners — follows JavaScript, Git and Tailwind in the web
// development path, Khmer with the English terms explained. Original content.
//
// 6 modules, 21 lessons:
//   1 Getting ready (m01)          4 Thinking in React (m04)
//   2 Components (m02)             5 Saving and loading data (m05)
//   3 State (m03)                  6 Real projects (m06)
// Lesson slugs are prefixed `react-`.
import { MODULE_01 } from './m01/index.mjs';
import { MODULE_02 } from './m02/index.mjs';
import { MODULE_03 } from './m03/index.mjs';
import { MODULE_04 } from './m04/index.mjs';
import { MODULE_05 } from './m05/index.mjs';
import { MODULE_06 } from './m06/index.mjs';

export const REACT_FOR_BEGINNERS = {
  // `react` is the placeholder course of scripts/demo.
  slug: 'react-for-beginners',
  programType: 'programming',
  categorySlug: 'web-development',
  title: 'React សម្រាប់អ្នកចាប់ផ្ដើម',
  description:
    'រៀនបង្កើតកម្មវិធីលើគេហទំព័រដោយ React ម្ដងមួយជំហាន។ ផែនទី component ក្នុងមេរៀនបង្ហាញថា ផ្នែកណាប្ដូរពេលអ្នកចុច។ វគ្គនេះបន្តពីវគ្គ JavaScript និង Tailwind CSS សម្រាប់អ្នកចាប់ផ្ដើម។',
  difficulty: 'beginner',
  estimatedHours: 22,
  modules: [MODULE_01, MODULE_02, MODULE_03, MODULE_04, MODULE_05, MODULE_06],
};
