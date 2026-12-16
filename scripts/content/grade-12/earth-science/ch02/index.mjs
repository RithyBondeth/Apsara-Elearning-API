// ជំពូកទី២៖ សកល — ផ្អែកលើសៀវភៅផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២ ទំព័រ ៤៣–១០៤។
// ០១–០៥ មេរៀនទី១ «ចលនាផែនដី និងស្វ៊ែមេឃ»; ០៦ មេរៀនទី២ «ពីប្រព័ន្ធផែនដីនៅចំកណ្ដាល»;
// ០៧–០៨ មេរៀនទី៣ «ច្បាប់កេព្លែ និងញូតុន»; ០៩–១០ មេរៀនទី៤ «ព្រះចន្ទ និងជំនោរ»;
// ១១–១២ មេរៀនទី៥ «ព្រះអាទិត្យ»; ១៣–១៤ មេរៀនទី៦ «ភព»; ១៥ មេរៀនទី៧ «អង្គធាតុតូចៗ»;
// ១៦ មេរៀនទី៨ «កំណកំណើតប្រព័ន្ធព្រះអាទិត្យ»; ១៧ រំលឹក។
import earthMotions from './01-earth-motions.mjs';
import celestialSphere from './02-celestial-sphere.mjs';
import eclipticSeasons from './03-ecliptic-seasons.mjs';
import sunAltitude from './04-sun-altitude.mjs';
import eclipses from './05-eclipses.mjs';
import modelsOfUniverse from './06-models-of-universe.mjs';
import keplerLaws from './07-kepler-laws.mjs';
import newtonGravity from './08-newton-gravity.mjs';
import moon from './09-moon.mjs';
import tides from './10-tides.mjs';
import sunStructure from './11-sun-structure.mjs';
import solarActivity from './12-solar-activity.mjs';
import innerPlanets from './13-inner-planets.mjs';
import outerPlanets from './14-outer-planets.mjs';
import smallBodies from './15-small-bodies.mjs';
import solarSystemFormation from './16-solar-system-formation.mjs';
import chapter2Review from './17-chapter2-review.mjs';

export const CHAPTER_02 = {
  title: 'ជំពូកទី២៖ សកល',
  description:
    'ចលនាផែនដី ស្វ៊ែមេឃ អេក្លីបទិក រដូវ កម្ពស់ព្រះអាទិត្យ និងបាតុភូតគ្រាស។ ពីប្រព័ន្ធផែនដីនៅចំកណ្ដាល ទៅប្រព័ន្ធព្រះអាទិត្យនៅចំកណ្ដាល ច្បាប់កេព្លែ និងច្បាប់ទំនាញសកលរបស់ញូតុន។ ព្រះចន្ទ ជំនោរ ព្រះអាទិត្យ ភពក្នុង ភពក្រៅ ផ្កាយដុះកន្ទុយ ផ្កាយព្រះគ្រោះ ទេពច្យុត និងកំណកំណើតប្រព័ន្ធព្រះអាទិត្យ។',
  lessons: [
    earthMotions,
    celestialSphere,
    eclipticSeasons,
    sunAltitude,
    eclipses,
    modelsOfUniverse,
    keplerLaws,
    newtonGravity,
    moon,
    tides,
    sunStructure,
    solarActivity,
    innerPlanets,
    outerPlanets,
    smallBodies,
    solarSystemFormation,
    chapter2Review,
  ],
};
