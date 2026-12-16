// ជំពូកទី៥៖ ស្ថិតិពីរអថេរ — ផ្អែកលើសៀវភៅគណិតវិទ្យា មូលដ្ឋាន ថ្នាក់ទី១២ ទំព័រ ១៤៥–១៧៦។
// ០១–០២ មេរៀនទី១ «ស្ថិតិមានពីរអថេរ»; ០៣–០៦ មេរៀនទី២ «សមីការបន្ទាត់តម្រែតម្រង់លីនេអ៊ែ»។
// slug ចាស់ទាំង ២ (basic-two-variable-statistics, basic-linear-regression) ត្រូវបានរក្សាទុក។
import twoVariableStatistics from './01-two-variable-statistics.mjs';
import meanPointLine from './02-mean-point-mayer.mjs';
import linearRegression from './03-linear-regression.mjs';
import regressionPredictions from './04-regression-predictions.mjs';
import correlationCoefficient from './05-correlation-coefficient.mjs';
import regressionApplications from './06-regression-applications.mjs';

export const CHAPTER_05 = {
  title: 'ជំពូកទី៥៖ ស្ថិតិពីរអថេរ',
  description:
    'ស្ថិតិមានពីរអថេរ ពពកចំណុចទិន្នន័យ ចំណុចមធ្យម និងបន្ទាត់កាត់តាមចំណុចមធ្យមពីរ រួចបន្ទាត់តម្រែតម្រង់លីនេអ៊ែតាមវិធីការេតូចបំផុត មេគុណ r និងការប៉ាន់ស្មានក្នុងបញ្ហាជាក់ស្ដែង។',
  lessons: [
    twoVariableStatistics,
    meanPointLine,
    linearRegression,
    regressionPredictions,
    correlationCoefficient,
    regressionApplications,
  ],
};
