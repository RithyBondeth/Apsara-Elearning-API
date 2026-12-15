// ជំពូកទី៣៖ អថេរភាព និងក្រាបនៃអនុគមន៍ — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ៤១–៦២។
// ០១–០៤ មេរៀនទី១ «អនុគមន៍អសនិទាន»; ០៥–០៧ មេរៀនទី២ «អនុគមន៍ត្រីកោណមាត្រចម្រុះ»;
// ០៨–១០ ជាការបំពេញបន្ថែម (e^x/ln x និងត្រីកោណមាត្រច្រាស) ដែលរក្សា slug ចាស់។
import irrationalLinear from './01-irrational-linear.mjs';
import irrationalQuadratic from './02-irrational-quadratic.mjs';
import obliqueAsymptotes from './03-oblique-asymptotes.mjs';
import irrationalApplications from './04-irrational-applications.mjs';
import trigFunctionsGraphs from './05-trig-functions-graphs.mjs';
import trigCombinationStudy from './06-trig-combination-study.mjs';
import trigRationalStudy from './07-trig-rational-study.mjs';
import compositeFunctionStudy from './08-composite-function-study.mjs';
import inverseTrig from './09-inverse-trig.mjs';
import inverseTrigDerivative from './10-inverse-trig-derivative.mjs';

export const CHAPTER_03 = {
  title: 'ជំពូកទី៣៖ អថេរភាព និងក្រាបនៃអនុគមន៍',
  description:
    'សិក្សាអថេរភាព និងសង់ក្រាបនៃអនុគមន៍អសនិទាន √(ax + b) និង √(ax² + bx + c) រួមទាំងអាស៊ីមតូតទ្រេត និងបញ្ហាអនុវត្តន៍ (ផ្លូវខ្លីបំផុត មាឌធំបំផុត) ហើយអនុគមន៍ត្រីកោណមាត្រចម្រុះ (ខួប ភាពគូ/សេស ទម្រង់ R sin(x + φ) និងអាស៊ីមតូតឈរ) បន្ថែមដោយអនុគមន៍ e^x/ln x និងអនុគមន៍ត្រីកោណមាត្រច្រាស។',
  lessons: [
    irrationalLinear,
    irrationalQuadratic,
    obliqueAsymptotes,
    irrationalApplications,
    trigFunctionsGraphs,
    trigCombinationStudy,
    trigRationalStudy,
    compositeFunctionStudy,
    inverseTrig,
    inverseTrigDerivative,
  ],
};
