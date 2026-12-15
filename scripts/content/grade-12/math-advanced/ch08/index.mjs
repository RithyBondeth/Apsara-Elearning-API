// ជំពូកទី៨៖ ភាពចែកដាច់ — ផ្អែកលើសៀវភៅគណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១២ ទំព័រ ២០១–២៣៤។
// ០១–០៣ មេរៀនទី១ «ភាពចែកដាច់និងវិធីចែកអឺគ្លីត»; ០៤–០៥ មេរៀនទី២ «ចំនួនបឋម»;
// ០៦–១០ មេរៀនទី៣ «តួចែករួមនិងពហុគុណរួម» (រួមទាំងបេស៊ូ ហ្គោស និងសមីការ ax + by = c)។
// slug ចាស់ទាំង ៤ ត្រូវបានរក្សាទុក។
import divisibility from './01-divisibility.mjs';
import euclideanDivision from './02-euclidean-division.mjs';
import divisibilityProofs from './03-divisibility-proofs.mjs';
import primeNumbers from './04-prime-numbers.mjs';
import primeFactorization from './05-prime-factorization.mjs';
import gcdEuclidean from './06-gcd-euclidean.mjs';
import gcdProperties from './07-gcd-properties.mjs';
import bezoutGauss from './08-bezout-gauss.mjs';
import linearDiophantine from './09-linear-diophantine.mjs';
import lcm from './10-lcm.mjs';

export const CHAPTER_08 = {
  title: 'ជំពូកទី៨៖ ភាពចែកដាច់',
  description:
    'ភាពចែកដាច់ក្នុង ℤ លក្ខណៈចែកដាច់ វិធីចែកបែបអឺគ្លីត និងសំណល់ ការស្រាយភាពចែកដាច់ ចំនួនបឋម និងការបំបែកជាកត្តាបឋម តួចែករួមធំបំផុត (អាល់ក្លរីតអឺគ្លីត) ទ្រឹស្ដីបទបេស៊ូ និងហ្គោស សមីការ ax + by = c ក្នុងចំនួនគត់ និងពហុគុណរួមតូចបំផុត។',
  lessons: [
    divisibility,
    euclideanDivision,
    divisibilityProofs,
    primeNumbers,
    primeFactorization,
    gcdEuclidean,
    gcdProperties,
    bezoutGauss,
    linearDiophantine,
    lcm,
  ],
};
