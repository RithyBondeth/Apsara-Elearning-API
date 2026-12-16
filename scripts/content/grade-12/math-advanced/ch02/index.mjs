// ជំពូកទី២៖ ដេរីវេនៃអនុគមន៍ — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ១៩–៤០។
// មេរៀន ០១–០៤ រំលឹកមូលដ្ឋានដេរីវេ; ០៥–០៨ ជាខ្លឹមសារមេរៀន «អនុវត្តន៍ដេរីវេ» នៃសៀវភៅ;
// ០៩–១១ ជាការអនុវត្តបន្ថែម។ Slug ចាស់ៗត្រូវរក្សាទុក (វឌ្ឍនភាពសិស្ស)។
import derivativeRules from './01-derivative-rules.mjs';
import logExpDerivatives from './02-log-exp-derivatives.mjs';
import higherDerivatives from './03-higher-derivatives-concavity.mjs';
import variationExtrema from './04-variation-extrema.mjs';
import differentials from './05-differentials.mjs';
import meanValueInequality from './06-mean-value-inequality.mjs';
import rolleMeanValue from './07-rolle-mean-value.mjs';
import marginalAnalysis from './08-marginal-analysis.mjs';
import optimization from './09-optimization.mjs';
import fullCurveStudy from './10-full-curve-study.mjs';
import relatedRates from './11-related-rates.mjs';

export const CHAPTER_02 = {
  title: 'ជំពូកទី២៖ ដេរីវេនៃអនុគមន៍',
  description:
    'រំលឹកវិធានដេរីវេ ដេរីវេលំដាប់ខ្ពស់ និងអថេរភាព រួចសិក្សាអនុវត្តន៍ដេរីវេតាមសៀវភៅ៖ ឌីផេរ៉ង់ស្យែល និងតម្លៃប្រហែល វិសមភាពកំណើនមានកំណត់ ទ្រឹស្តីបទរ៉ូល និងតម្លៃមធ្យម ប្រាក់ចំណាយ ចំណូល និងចំណេញបន្ថែមក្នុងសេដ្ឋកិច្ច បញ្ហាតម្លៃធំបំផុត/តូចបំផុត ការសង់ក្រាប និងអត្រាប្រែប្រួលទាក់ទងគ្នា។',
  lessons: [
    derivativeRules,
    logExpDerivatives,
    higherDerivatives,
    variationExtrema,
    differentials,
    meanValueInequality,
    rolleMeanValue,
    marginalAnalysis,
    optimization,
    fullCurveStudy,
    relatedRates,
  ],
};
