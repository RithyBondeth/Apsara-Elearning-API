// ជំពូកទី៤៖ អាំងតេក្រាលកំណត់ — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ៦៣–៩០។
// ០១–០៤ មេរៀនទី១ «អាំងតេក្រាលកំណត់»; ០៥–០៩ មេរៀនទី២ «មាឌសូលីត និងប្រវែងធ្នូ»;
// ១០–១២ ជាបច្ចេកទេសអាំងតេក្រាលបំពេញបន្ថែម (ត្រូវការសម្រាប់លំហាត់ជំពូក) ដែលរក្សា slug ចាស់។
import riemannSums from './01-riemann-sums.mjs';
import definiteIntegralProperties from './02-definite-integral-properties.mjs';
import areaUnderCurve from './03-area-under-curve.mjs';
import areaBetweenCurves from './04-area-between-curves.mjs';
import volumesRevolution from './05-volumes-revolution.mjs';
import volumesYAxis from './06-volumes-y-axis.mjs';
import integralFunction from './07-integral-function-ftc.mjs';
import averageValue from './08-average-value.mjs';
import arcLength from './09-arc-length.mjs';
import integrationTechniques from './10-integration-techniques.mjs';
import integrationByParts from './11-integration-by-parts.mjs';
import partialFractions from './12-partial-fractions.mjs';

export const CHAPTER_04 = {
  title: 'ជំពូកទី៤៖ អាំងតេក្រាលកំណត់',
  description:
    'ពីផលបូករីម៉ានទៅអាំងតេក្រាលកំណត់ F(b) − F(a) និងលក្ខណៈរបស់វា បន្ទាប់មកអនុវត្តគណនាផ្ទៃក្រឡា (ជាមួយអ័ក្ស និងរវាងក្រាបពីរ) មាឌសូលីតបរិវត្តជុំវិញអ័ក្ស x′x និង y′y អនុគមន៍កំណត់តាមអាំងតេក្រាល តម្លៃមធ្យម និងប្រវែងធ្នូ។ បញ្ចប់ដោយបច្ចេកទេសប្ដូរអថេរ អាំងតេក្រាលដោយផ្នែក និងប្រភាគសាមញ្ញ។',
  lessons: [
    riemannSums,
    definiteIntegralProperties,
    areaUnderCurve,
    areaBetweenCurves,
    volumesRevolution,
    volumesYAxis,
    integralFunction,
    averageValue,
    arcLength,
    integrationTechniques,
    integrationByParts,
    partialFractions,
  ],
};
