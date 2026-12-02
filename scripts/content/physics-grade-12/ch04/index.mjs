// ជំពូកទី៤ — រូបវិទ្យាទំនើប (សៀវភៅ ទំព័រ ១៩៩–២៥០)
// Textbook lessons: ១ រូបវិទ្យានៃអង្គធាតុរឹង · ២ ទម្រង់អាតូម · ៣ រូបវិទ្យានុយក្លេអ៊ែ · ៤ ភាគល្អិតនៃផង់ (ផូតុង)
import semiconductors from './01-semiconductors.mjs';
import diodes from './02-diodes-transistors.mjs';
import electronNucleus from './03-electron-nucleus.mjs';
import photoelectric from './04-photoelectric-effect.mjs';
import binding from './05-nucleus-binding-energy.mjs';
import radioactivity from './06-radioactivity.mjs';
import halfLife from './07-half-life-reactions.mjs';
import photons from './08-photons.mjs';
import spectra from './09-spectra-bohr.mjs';

export const CHAPTER_04 = {
  title: 'ជំពូកទី៤៖ រូបវិទ្យាទំនើប',
  description:
    'សឺមីកុងឌុចទ័រ ស្រទាប់បញ្ជាប់ P–N ឌីយ៉ូត និងត្រង់ស៊ីស្ទ័រ អេឡិចត្រុង និងណ្វៃយ៉ូ ផលផូតូអគ្គិសនី ថាមពលសម្ព័ន្ធ វិទ្យុសកម្ម α β γ កន្លះជីវិត ប្រតិកម្មបំបែក និងរំលាយបញ្ចូលគ្នា ផូតុង ម៉ូដែលអាតូមបឺរ និងស្ប៉ិចពន្លឺ។',
  lessons: [
    semiconductors,
    diodes,
    electronNucleus,
    photoelectric,
    binding,
    radioactivity,
    halfLife,
    photons,
    spectra,
  ],
};
