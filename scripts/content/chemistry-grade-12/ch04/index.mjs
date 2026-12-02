// ជំពូកទី៤ — លំនឹងគីមី (សៀវភៅ ទំព័រ ១០៧–១៤៧)
// Textbook lessons: ១ ធម្មជាតិនៃលំនឹងគីមី · ២ ការរំកិលលំនឹង · ៣ លំនឹងនៃអាស៊ីត បាស និងអំបិល
import reversible from './01-reversible-dynamic.mjs';
import constant from './02-equilibrium-constant.mjs';
import calculations from './03-equilibrium-calculations.mjs';
import pressureConcentration from './04-le-chatelier-pressure-concentration.mjs';
import temperature from './05-le-chatelier-temperature.mjs';
import commonIon from './06-completion-common-ion.mjs';
import kaKb from './07-ka-kb.mjs';
import buffers from './08-hydrolysis-buffers.mjs';

export const CHAPTER_04 = {
  title: 'ជំពូកទី៤៖ លំនឹងគីមី',
  description:
    'ប្រតិកម្មទៅមក និងលំនឹងឌីណាមិច ថេរលំនឹង K និងការគណនាដោយតារាងកំហាប់ គោលការណ៍ឡឺសាតឺលីយេ (សម្ពាធ កំហាប់ សីតុណ្ហភាព កាតាលីករ) ផលអ៊ីយ៉ុងរួម Ka/Kb អ៊ីដ្រូលីសនៃអំបិល និងសូលុយស្យុងតំប៉ុង។',
  lessons: [
    reversible,
    constant,
    calculations,
    pressureConcentration,
    temperature,
    commonIon,
    kaKb,
    buffers,
  ],
};
