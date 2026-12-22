import { createHash } from 'node:crypto';

/**
 * Options that only make sense after the others: "all of the above", "both",
 * "none". Matched against the whole answer, so an ordinary option that merely
 * contains such a word ("all metals", "none of its bonds break") still moves.
 */
const CATCH_ALL = [
  /^(all|both|any|none|neither)( (of )?(the )?(above|these|them|answers))?$/i,
  /^(all|both|none|neither) of (the )?(above|these|them|answers|options)$/i,
  /^(ចម្លើយ)?(ខាងលើ)?ទាំង(អស់|ពីរ|បី|បួន)(ខាងលើ|នេះ)?$/,
  /^គ្មាន(ចម្លើយ(ណា)?(មួយ)?(ត្រឹមត្រូវ|ត្រូវ)?|ទាំង(អស់|ពីរ|បី))?(ខាងលើ|ទេ)?$/,
];

export function isCatchAllOption(answer: string): boolean {
  // Khmer text may carry zero-width spaces between words.
  const text = answer
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.។]$/, '');
  return CATCH_ALL.some((pattern) => pattern.test(text));
}

/**
 * Shuffles one question's options for one attempt, catch-alls last.
 *
 * Authored content mostly lists the correct option first, so the stored order
 * gives the answer away. The order is derived from the attempt id instead of
 * `Math.random`: a retake gets a new order, while the review of an attempt
 * shows the order the learner saw, without storing it.
 */
export function orderOptions<T extends { id: string; answer: string }>(
  options: T[],
  attemptId: string,
): T[] {
  return options
    .map((option) => ({
      option,
      last: isCatchAllOption(option.answer) ? 1 : 0,
      rank: createHash('sha256')
        .update(`${attemptId}:${option.id}`)
        .digest('hex'),
    }))
    .sort((a, b) => a.last - b.last || (a.rank < b.rank ? -1 : 1))
    .map(({ option }) => option);
}
