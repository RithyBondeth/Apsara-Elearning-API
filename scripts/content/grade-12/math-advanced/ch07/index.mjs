// ជំពូកទី៧៖ វ៉ិចទ័រក្នុងលំហ — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ១៧៣–២០០។
// ០១–០២ ជាមេរៀនរំលឹកមូលដ្ឋាន; ០៣–០៦ មេរៀនទី១ «ផលគុណនៃពីរវ៉ិចទ័រក្នុងលំហ»;
// ០៧–១២ មេរៀនទី២ «អនុវត្តន៍នៃផលគុណវ៉ិចទ័រ»។ slug ចាស់ទាំង ៧ ត្រូវបានរក្សាទុក។
import vectorsOperations from './01-vectors-operations.mjs';
import dotProduct from './02-dot-product.mjs';
import crossProduct from './03-cross-product.mjs';
import crossProductProperties from './04-cross-product-properties.mjs';
import vectorApplications from './05-vector-applications.mjs';
import tripleProduct from './06-triple-product.mjs';
import linesInSpace from './07-lines-in-space.mjs';
import planesInSpace from './08-planes-in-space.mjs';
import planeAnglesIntersections from './09-plane-angles-intersections.mjs';
import sphereEquation from './10-sphere-equation.mjs';
import distancesSpace from './11-distances-space.mjs';
import distancePointLine from './12-distance-point-line.mjs';

export const CHAPTER_07 = {
  title: 'ជំពូកទី៧៖ វ៉ិចទ័រក្នុងលំហ',
  description:
    'រំលឹកវ៉ិចទ័រក្នុងលំហ និងផលគុណស្កាលែ រួចសិក្សាផលគុណវ៉ិចទ័រ u × v (ដេទែរមីណង់ លក្ខណៈ ច្បាប់ដៃស្ដាំ) ផ្ទៃក្រឡា ម៉ូម៉ង់នៃកម្លាំង និងផលគុណចម្រុះសម្រាប់មាឌ។ បន្ទាប់មកអនុវត្ត៖ សមីការបន្ទាត់ និងប្លង់ មុំរវាងប្លង់ បន្ទាត់ប្រសព្វ សមីការស្វ៊ែ និងចម្ងាយពីចំណុចទៅប្លង់ និងទៅបន្ទាត់។',
  lessons: [
    vectorsOperations,
    dotProduct,
    crossProduct,
    crossProductProperties,
    vectorApplications,
    tripleProduct,
    linesInSpace,
    planesInSpace,
    planeAnglesIntersections,
    sphereEquation,
    distancesSpace,
    distancePointLine,
  ],
};
