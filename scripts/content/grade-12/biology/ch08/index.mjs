// ជំពូកទី៨៖ អេកូឡូស៊ី — ផ្អែកលើសៀវភៅជីវវិទ្យា ថ្នាក់ទី១២ ទំព័រ ២៤១–២៥២។
// ០១–០៥ មេរៀនទី១ «បណ្ដូរថាមពលក្នុងស្ថានប្រព័ន្ធ»; ០៦–១០ មេរៀនទី២ «វដ្តរូបធាតុ»; ១១ រំលឹកជំពូក។
// slug ចាស់ទាំង ២ ត្រូវបានរក្សាទុក៖ bio-energy-flow (០១) bio-matter-cycles (០៦)។
import energyFlow from './01-energy-flow.mjs';
import consumersDecomposers from './02-consumers-decomposers.mjs';
import foodChainsWebs from './03-food-chains-webs.mjs';
import energyPyramid from './04-energy-pyramid.mjs';
import energyFlowExercises from './05-energy-flow-exercises.mjs';
import matterCycles from './06-matter-cycles.mjs';
import carbonCycle from './07-carbon-cycle.mjs';
import nitrogenCycle from './08-nitrogen-cycle.mjs';
import cyclesHumanImpact from './09-cycles-human-impact.mjs';
import cyclesExercises from './10-cycles-exercises.mjs';
import chapterReview from './11-chapter-review.mjs';

export const CHAPTER_08 = {
  title: 'ជំពូកទី៨៖ អេកូឡូស៊ី',
  description:
    'ស្ថានប្រព័ន្ធ អ្នកផលិត អ្នកស៊ី អ្នកបំបែក ខ្សែ និងបណ្ដាញអាហារ ពីរ៉ាមីតថាមពល (ច្បាប់ ១០%); វដ្តទឹក វដ្តកាបូន វដ្តអាសូត និងឥទ្ធិពលមនុស្ស ជាមួយលំហាត់គណនា។',
  lessons: [
    energyFlow,
    consumersDecomposers,
    foodChainsWebs,
    energyPyramid,
    energyFlowExercises,
    matterCycles,
    carbonCycle,
    nitrogenCycle,
    cyclesHumanImpact,
    cyclesExercises,
    chapterReview,
  ],
};
