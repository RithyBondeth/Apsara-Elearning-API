// ជំពូកទី១ — ទែម៉ូឌីណាមិច (សៀវភៅ ទំព័រ ១–៤០)
// Textbook lessons: ១ ទ្រឹស្តីស៊ីនេទិចនៃឧស្ម័ន · ២ ច្បាប់ទី១ទែម៉ូឌីណាមិច · ៣ ម៉ាស៊ីន
import kineticPressure from './01-kinetic-theory-pressure.mjs';
import idealGas from './02-ideal-gas-equation.mjs';
import kineticEnergy from './03-kinetic-energy-temperature.mjs';
import systemWork from './04-thermo-system-work.mjs';
import pvDiagram from './05-pv-diagram-isothermal.mjs';
import firstLaw from './06-first-law.mjs';
import cycles from './07-cycles-isochoric-adiabatic.mjs';
import carnot from './08-carnot-heat-engine.mjs';
import petrol from './09-petrol-engines.mjs';
import diesel from './10-diesel-engine.mjs';

export const CHAPTER_01 = {
  title: 'ជំពូកទី១៖ ទែម៉ូឌីណាមិច',
  description:
    'ទ្រឹស្តីស៊ីនេទិចនៃឧស្ម័ន សមីការឧស្ម័នបរិសុទ្ធ ថាមពលស៊ីនេទិច និង v_rms កម្មន្ត និងដ្យាក្រាម P–V ច្បាប់ទី១ទែម៉ូឌីណាមិច លំនាំអ៊ីសូបា អ៊ីសូករ អ៊ីសូទែម អាដ្យាបាទិច ស៊ិចកាគណូ ម៉ូទ័របន្ទុះបួនវគ្គ ពីរវគ្គ និងម៉ូទ័រដ្យេសែល។',
  lessons: [
    kineticPressure,
    idealGas,
    kineticEnergy,
    systemWork,
    pvDiagram,
    firstLaw,
    cycles,
    carnot,
    petrol,
    diesel,
  ],
};
