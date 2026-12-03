// ជំពូកទី៣ — អាស៊ីត-បាស (សៀវភៅ ទំព័រ ៥៥–១០៦)
// Textbook lessons: ១ ទ្រឹស្តីអាស៊ីត-បាស · ២ ប្រតិកម្មអាស៊ីត-បាស · ៣ សូលុយស្យុងទឹក និង pH · ៤ អត្រាកម្មអាស៊ីត-បាស
import properties from './01-acid-base-properties.mjs';
import theories from './02-acid-base-theories.mjs';
import conjugate from './03-conjugate-pairs.mjs';
import neutralization from './04-neutralization-acid-rain.mjs';
import water from './05-water-autoionization.mjs';
import phScale from './06-ph-scale.mjs';
import phCalc from './07-ph-calculations.mjs';
import titration from './08-titration-technique.mjs';
import curves from './09-titration-curves.mjs';

export const CHAPTER_03 = {
  title: 'ជំពូកទី៣៖ អាស៊ីត និងបាស',
  description:
    'លក្ខណៈ និងការហៅឈ្មោះអាស៊ីត-បាស ទ្រឹស្តីអារេញ៉ូស ប្រុងស្ដេត-ឡូរី និងលូវីស គូអាស៊ីត-បាសឆ្លាស់ ប្រតិកម្មបន្សាប ភ្លៀងអាស៊ីត Kw និង pH អង្គធាតុចង្អុលពណ៌ អត្រាកម្ម និងខ្សែកោងអត្រាកម្ម។',
  lessons: [
    properties,
    theories,
    conjugate,
    neutralization,
    water,
    phScale,
    phCalc,
    titration,
    curves,
  ],
};
