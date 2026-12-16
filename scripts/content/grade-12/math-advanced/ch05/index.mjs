// ជំពូកទី៥៖ សមីការឌីផេរ៉ង់ស្យែល — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ៩១–១៣២។
// ០១–០៦ មេរៀនទី១ «សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែរលំដាប់ទី១»;
// ០៧–១១ មេរៀនទី២ «សមីការឌីផេរ៉ង់ស្យែលលីនេអ៊ែរលំដាប់ទី២»។ slug ចាស់ទាំង ៦ ត្រូវបានរក្សាទុក។
import diffeqIntro from './01-diffeq-intro.mjs';
import separableEquations from './02-separable-equations.mjs';
import firstOrderHomogeneous from './03-first-order-homogeneous.mjs';
import firstOrderNonhomogeneous from './04-first-order-nonhomogeneous.mjs';
import variationOfConstants from './05-variation-of-constants.mjs';
import firstOrderApplications from './06-first-order-applications.mjs';
import secondOrderCharacteristic from './07-second-order-characteristic.mjs';
import secondOrderRealRoots from './08-second-order-real-roots.mjs';
import secondOrderComplexRoots from './09-second-order-complex-roots.mjs';
import secondOrderNonhomogeneous from './10-second-order-nonhomogeneous.mjs';
import springOscillations from './11-spring-oscillations.mjs';

export const CHAPTER_05 = {
  title: 'ជំពូកទី៥៖ សមីការឌីផេរ៉ង់ស្យែល',
  description:
    'ពីសញ្ញាណសមីការឌីផេរ៉ង់ស្យែល ទៅសមីការញែកអថេរ និងសមីការលីនេអ៊ែរលំដាប់ ១ y′ + ay = p(x) (ទាយទម្រង់ និងបម្រែបម្រួលចំនួនថេរ) ជាមួយអនុវត្តន៍វិទ្យុសកម្ម ត្រជាក់ កំណើន និងប្រាក់សន្សំ។ បន្ទាប់មកសមីការលំដាប់ ២ មេគុណថេរ៖ សមីការសម្គាល់ ឫសពិត ឫសឌុប ឫសកុំផ្លិច សមីការមិនអូម៉ូសែន និងចលនារបស់រ៉ឺស័រ។',
  lessons: [
    diffeqIntro,
    separableEquations,
    firstOrderHomogeneous,
    firstOrderNonhomogeneous,
    variationOfConstants,
    firstOrderApplications,
    secondOrderCharacteristic,
    secondOrderRealRoots,
    secondOrderComplexRoots,
    secondOrderNonhomogeneous,
    springOscillations,
  ],
};
