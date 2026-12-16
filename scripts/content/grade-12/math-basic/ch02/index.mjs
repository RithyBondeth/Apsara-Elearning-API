// ជំពូកទី២៖ ដេរីវេនៃអនុគមន៍ — ផ្អែកលើសៀវភៅគណិតវិទ្យា មូលដ្ឋាន ថ្នាក់ទី១២ ទំព័រ ៤៣–៦២។
// ០១–០៦ មេរៀនទី១ «ដេរីវេនៃអនុគមន៍» (០២ រំលឹករូបមន្តថ្នាក់ទី១១ ដែលសៀវភៅប្រើ);
// ០៧–០៨ មេរៀនទី២ «អនុវត្តន៍នៃដេរីវេ»។ slug ចាស់ទាំង ៣ ត្រូវបានរក្សាទុក។
import derivativeDefinition from './01-derivative-definition.mjs';
import derivativeRules from './02-derivative-rules.mjs';
import chainRule from './03-chain-rule.mjs';
import trigDerivatives from './04-trig-derivatives.mjs';
import secondDerivativeImplicit from './05-second-derivative-implicit.mjs';
import higherDerivatives from './06-higher-derivatives.mjs';
import optimization from './07-optimization.mjs';
import velocityAcceleration from './08-velocity-acceleration.mjs';

export const CHAPTER_02 = {
  title: 'ជំពូកទី២៖ ដេរីវេនៃអនុគមន៍',
  description:
    'ដេរីវេត្រង់ x₀ និងបន្ទាត់ប៉ះ រូបមន្តដេរីវេនៃផលបូក ផលគុណ ផលចែក ដេរីវេនៃអនុគមន៍បណ្ដាក់ ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រ ដេរីវេទី២ និងដេរីវេនៃសមីការ F(x, y) = 0 ដេរីវេលំដាប់ខ្ពស់ ការអនុវត្តក្នុងបញ្ហាតម្លៃបរមា និងល្បឿន សំទុះនៃចលនា។',
  lessons: [
    derivativeDefinition,
    derivativeRules,
    chainRule,
    trigDerivatives,
    secondDerivativeImplicit,
    higherDerivatives,
    optimization,
    velocityAcceleration,
  ],
};
