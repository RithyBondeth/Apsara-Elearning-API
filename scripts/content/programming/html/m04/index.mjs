import { TABLES } from './01-tables.mjs';
import { MERGED_CELLS } from './02-merged-cells.mjs';
import { FORMS } from './03-forms.mjs';
import { INPUT_TYPES } from './04-input-types.mjs';
import { FORM_CHECKING } from './05-form-checking.mjs';

// In the practice editor a form may only go to the sample pages in the web
// app's public/content/html-course/, so every example here uses
// action="thanks.html" with GET; the editor then shows the address it reached.
export const MODULE_04 = {
  title: 'ជំពូកទី៤៖ តារាង និងទម្រង់បែបបទ',
  description:
    'រៀបព័ត៌មានជាតារាង បង្កើតកាលវិភាគសិក្សា ហើយបង្កើតទម្រង់ឲ្យអ្នកអានបំពេញ និងផ្ញើព័ត៌មាន។',
  lessons: [TABLES, MERGED_CELLS, FORMS, INPUT_TYPES, FORM_CHECKING],
};
