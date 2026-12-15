// ជំពូកទី៦៖ បំណែងចែកប្រូបាប — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ១៣៣–១៧២។
// ០១–០៤ មេរៀនទី១ «អថេរចៃដន្យ»; ០៥–០៦ មេរៀនទី២ «ច្បាប់ទ្វេធា»; ០៧–០៩ មេរៀនទី៣ «ច្បាប់ណរម៉ាល់»;
// ១០–១១ ជាមេរៀនរំលឹក (ការរាប់ និងប្រូបាបមានលក្ខខណ្ឌ)។ slug ចាស់ទាំង ៦ ត្រូវបានរក្សាទុក។
import randomVariable from './01-random-variable.mjs';
import probabilityFunction from './02-probability-function.mjs';
import expectedValue from './03-expected-value.mjs';
import varianceDiscrete from './04-variance-discrete.mjs';
import binomial from './05-binomial.mjs';
import binomialMeanMode from './06-binomial-mean-mode.mjs';
import normalDistribution from './07-normal-distribution.mjs';
import standardNormal from './08-standard-normal.mjs';
import normalApplications from './09-normal-applications.mjs';
import combinatorics from './10-combinatorics.mjs';
import conditionalProbability from './11-conditional-probability.mjs';

export const CHAPTER_06 = {
  title: 'ជំពូកទី៦៖ បំណែងចែកប្រូបាប',
  description:
    'អថេរចៃដន្យដាច់ និងបំណែងចែកប្រូបាប (តារាង និងរូបមន្ត) សង្ឃឹមគណិត E(X) វ៉ារ្យង់ និងគម្លាតស្តង់ដា។ ច្បាប់ទ្វេធា Bin(n, p) ជាមួយ E = np, Var = npq និងម៉ូត។ អថេរចៃដន្យជាប់ និងច្បាប់ណរម៉ាល់ N(μ, σ²)៖ ច្បាប់ 68–95–99.7 អថេរស្តង់ដា Z តារាងណរម៉ាល់ និងការរកតម្លៃ a, μ, σ។ បញ្ចប់ដោយមេរៀនរំលឹកការរាប់ និងប្រូបាបមានលក្ខខណ្ឌ។',
  lessons: [
    randomVariable,
    probabilityFunction,
    expectedValue,
    varianceDiscrete,
    binomial,
    binomialMeanMode,
    normalDistribution,
    standardNormal,
    normalApplications,
    combinatorics,
    conditionalProbability,
  ],
};
