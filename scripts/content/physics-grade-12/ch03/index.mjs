// ជំពូកទី៣ — អគ្គិសនី និងម៉ាញេទិច (សៀវភៅ ទំព័រ ៩៥–១៩៨)
// Textbook lessons: ១ ដែន និងកម្លាំងម៉ាញេទិច · ២ អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច · ៣ អូតូអាំងឌុចស្យុង
//                   ៤ សៀគ្វីចរន្តឆ្លាស់ · ៥ រលកអេឡិចត្រូម៉ាញេទិច
import magneticField from './01-magnetic-field.mjs';
import fieldOfCurrents from './02-field-of-currents.mjs';
import laplace from './03-laplace-force.mjs';
import lorentz from './04-lorentz-force.mjs';
import spectrograph from './05-deflection-spectrograph.mjs';
import faraday from './06-flux-faraday.mjs';
import motional from './07-motional-emf-lenz.mjs';
import generators from './08-generators-motors.mjs';
import selfInductance from './09-self-inductance.mjs';
import rlLc from './10-rl-lc-circuits.mjs';
import acBasics from './11-ac-basics.mjs';
import acRlc from './12-ac-rlc.mjs';
import acResonance from './13-ac-resonance-power.mjs';
import transformer from './14-transformer-rectifier.mjs';
import emWaves from './15-em-waves.mjs';

export const CHAPTER_03 = {
  title: 'ជំពូកទី៣៖ អគ្គិសនី និងម៉ាញេទិច',
  description:
    'ដែនម៉ាញេទិច ដែននៃចរន្ត កម្លាំងអេឡិចត្រូម៉ាញេទិច កម្លាំងឡូរិន ស្ប៉ិចក្រាប អាំងឌុចស្យុងអេឡិចត្រូម៉ាញេទិច ច្បាប់ផារ៉ាដេ និងឡង់ ជនិតា និងម៉ូទ័រ អូតូអាំងឌុចស្យុង សៀគ្វី RL និង LC ចរន្តឆ្លាស់ សៀគ្វី RLC រេសូណង់ អានុភាព ត្រង់ស្វូម៉ាទ័រ និងរលកអេឡិចត្រូម៉ាញេទិច។',
  lessons: [
    magneticField,
    fieldOfCurrents,
    laplace,
    lorentz,
    spectrograph,
    faraday,
    motional,
    generators,
    selfInductance,
    rlLc,
    acBasics,
    acRlc,
    acResonance,
    transformer,
    emWaves,
  ],
};
