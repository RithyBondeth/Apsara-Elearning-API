// ជំពូកទី៣៖ តម្រូវផ្សេងៗរបស់សារពាង្គកាយ — ផ្អែកលើសៀវភៅជីវវិទ្យា ថ្នាក់ទី១២ ទំព័រ ៥៥–១១៦។
// ០១–០៤ មេរៀនទី១ «តម្រូវប្រសាទ»; ០៥–០៨ មេរៀនទី២ «សរីរាង្គវិញ្ញាណ»; ០៩–១១ មេរៀនទី៣ «ប្រព័ន្ធអង់ដូគ្រីន»។
// slug ចាស់ទាំង ៣ ត្រូវបានរក្សាទុក៖ bio-nervous-system (០១) bio-sense-organs (០៥) bio-endocrine-system (០៩)។
// ចំណងជើងចាស់ «តម្រៀប» ជាការអានខុសពី «តម្រូវ» ក្នុងសៀវភៅ។
import nervousSystems from './01-nervous-systems.mjs';
import neuronsSynapses from './02-neurons-synapses.mjs';
import brainSpinalCord from './03-brain-spinal-cord.mjs';
import peripheralAutonomic from './04-peripheral-autonomic.mjs';
import eye from './05-eye.mjs';
import vision from './06-vision.mjs';
import ear from './07-ear.mjs';
import tasteSmellSkin from './08-taste-smell-skin.mjs';
import hormones from './09-hormones.mjs';
import pituitaryThyroid from './10-pituitary-thyroid.mjs';
import adrenalPancreasGonads from './11-adrenal-pancreas-gonads.mjs';

export const CHAPTER_03 = {
  title: 'ជំពូកទី៣៖ តម្រូវផ្សេងៗរបស់សារពាង្គកាយ',
  description:
    'ប្រព័ន្ធដែលសម្របសម្រួលសកម្មភាពរាងកាយ៖ ប្រព័ន្ធប្រសាទពីសត្វឥតឆ្អឹងកង ដល់មនុស្ស (ណឺរ៉ូន ស៊ីណាប់ ខួរក្បាល ខួរឆ្អឹងខ្នង រេភ្លិច ស៊ីមប៉ាទិច និងប៉ារ៉ាស៊ីមប៉ាទិច) សរីរាង្គវិញ្ញាណ (ភ្នែក ត្រចៀក អណ្ដាត ច្រមុះ ស្បែក) និងប្រព័ន្ធអង់ដូគ្រីន (យន្តការអរម៉ូន តំណបត្រឡប់ អ៊ីប៉ូភីស ទីរ៉ូអ៊ីត លំពែង ក្រពេញលើតម្រងនោម និងក្រពេញភេទ)។',
  lessons: [
    nervousSystems,
    neuronsSynapses,
    brainSpinalCord,
    peripheralAutonomic,
    eye,
    vision,
    ear,
    tasteSmellSkin,
    hormones,
    pituitaryThyroid,
    adrenalPancreasGonads,
  ],
};
