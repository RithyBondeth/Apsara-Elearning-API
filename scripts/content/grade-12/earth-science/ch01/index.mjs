// ជំពូកទី១៖ ភពផែនដី — ផ្អែកលើសៀវភៅផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២ ទំព័រ ៣–៤២។
// ០១–០៥ មេរៀនទី១ «ធនធានរ៉ែ»; ០៦–០៩ មេរៀនទី២ «សិលា»;
// ១០–១១ មេរៀនទី៣ «ដំណើរពុកផុយនិងកំណកកំណើតដី»; ១២–១៣ មេរៀនទី៤ «សំណឹកនិងការចាក់បង្គរ»; ១៤ រំលឹក។
import mineralProperties from './01-mineral-properties.mjs';
import mohsCrystals from './02-mohs-crystals.mjs';
import mineralFormation from './03-mineral-formation.mjs';
import mineralResources from './04-mineral-resources.mjs';
import miningImpacts from './05-mining-impacts.mjs';
import igneousRocks from './06-igneous-rocks.mjs';
import sedimentaryRocks from './07-sedimentary-rocks.mjs';
import metamorphicRocks from './08-metamorphic-rocks.mjs';
import rockCycle from './09-rock-cycle.mjs';
import weathering from './10-weathering.mjs';
import soil from './11-soil.mjs';
import erosionMassMovement from './12-erosion-mass-movement.mjs';
import erosionAgents from './13-erosion-agents.mjs';
import chapter1Review from './14-chapter1-review.mjs';

export const CHAPTER_01 = {
  title: 'ជំពូកទី១៖ ភពផែនដី',
  description:
    'រ៉ែ និងលក្ខណៈសម្គាល់ (មាត្រដ្ឋានម៉ូស) កំណកកំណើតរ៉ែ ធនធានរ៉ែនៅកម្ពុជា និងផលប៉ះពាល់នៃការជីករ៉ែ។ សិលាម៉ាក់ម៉ា កម្ទេចកំណក ប្រែកំណើត និងវដ្តសិលា។ ដំណើរពុកផុយ កំណកកំណើតដី ប្រភេទដីនៅកម្ពុជា សំណឹក និងការចាក់បង្គរ។',
  lessons: [
    mineralProperties,
    mohsCrystals,
    mineralFormation,
    mineralResources,
    miningImpacts,
    igneousRocks,
    sedimentaryRocks,
    metamorphicRocks,
    rockCycle,
    weathering,
    soil,
    erosionMassMovement,
    erosionAgents,
    chapter1Review,
  ],
};
