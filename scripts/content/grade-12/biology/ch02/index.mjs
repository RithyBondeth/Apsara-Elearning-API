// ជំពូកទី២៖ ការលូតលាស់ និងតំណបរំញោចរុក្ខជាតិ — ផ្អែកលើសៀវភៅជីវវិទ្យា ថ្នាក់ទី១២ ទំព័រ ២១–៥៤។
// ០១–០៥ មេរៀនទី១ «ដំណឹកនាំ និងការលូតលាស់»; ០៦–០៨ មេរៀនទី២ «តំណបរំញោច» (អរម៉ូន និងទំនោរទិស)។
// slug ចាស់ទាំង ២ ត្រូវបានរក្សាទុក៖ bio-plant-transport-growth (០១) និង bio-plant-reproduction (០៦ អុកស៊ីន)
// — ចំណងជើងចាស់ «តំណបន្តពូជ» ជាការអានខុសពី «តំណបរំញោច» ក្នុងសៀវភៅ។
import waterUptake from './01-water-uptake.mjs';
import transpiration from './02-transpiration.mjs';
import mineralsPhloem from './03-minerals-phloem.mjs';
import primaryGrowth from './04-primary-growth.mjs';
import secondaryGrowth from './05-secondary-growth.mjs';
import auxin from './06-auxin.mjs';
import otherHormones from './07-other-hormones.mjs';
import tropisms from './08-tropisms.mjs';

export const CHAPTER_02 = {
  title: 'ជំពូកទី២៖ ការលូតលាស់ និងតំណបរំញោចរុក្ខជាតិ',
  description:
    'ការស្រូបទឹក និងអំបិលរ៉ែតាមឫស ចលនាទឹកឡើងក្នុងស៊ីឡែម វិភាយចំហាយទឹក និងស្តូម៉ាត ដំណឹកនាំស្ករក្នុងផ្លូអែម ការលូតលាស់តាមបណ្ដោយ និងផ្នែកទទឹង អរម៉ូនរុក្ខជាតិ (អុកស៊ីន ស៊ីប៊េរីលីន ស៊ីតូគីនីន អេទីឡែន ABA) និងទំនោរទិស។',
  lessons: [
    waterUptake,
    transpiration,
    mineralsPhloem,
    primaryGrowth,
    secondaryGrowth,
    auxin,
    otherHormones,
    tropisms,
  ],
};
