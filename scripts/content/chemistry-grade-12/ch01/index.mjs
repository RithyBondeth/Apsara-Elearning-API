// ជំពូកទី១ — ស៊ីនេទិចគីមី (សៀវភៅ ទំព័រ ១–៣០)
// Textbook lessons: ១ ល្បឿនប្រតិកម្មគីមី · ២ កត្តាជះឥទ្ធិពលលើល្បឿនប្រតិកម្ម
import timescale from './01-reaction-timescale.mjs';
import averageRate from './02-average-rate.mjs';
import instantaneousRate from './03-instantaneous-rate.mjs';
import rateStoichiometry from './04-rate-stoichiometry.mjs';
import collisions from './05-collisions-surface-area.mjs';
import concentration from './06-concentration-pressure.mjs';
import temperature from './07-temperature.mjs';
import catalysts from './08-catalysts.mjs';
import mechanism from './09-catalysis-mechanism.mjs';

export const CHAPTER_01 = {
  title: 'ជំពូកទី១៖ ស៊ីនេទិចគីមី',
  description:
    'ល្បឿនមធ្យម និងល្បឿនខណៈ (វិធីបន្ទាត់ប៉ះ) ទំនាក់ទំនងល្បឿនតាមសមីការតុល្យការ ទ្រឹស្តីទង្គិច និងកត្តាដែលជះឥទ្ធិពលលើល្បឿន៖ ទំហំភាគល្អិត កំហាប់ សម្ពាធ សីតុណ្ហភាព និងកាតាលីករ។',
  lessons: [
    timescale,
    averageRate,
    instantaneousRate,
    rateStoichiometry,
    collisions,
    concentration,
    temperature,
    catalysts,
    mechanism,
  ],
};
