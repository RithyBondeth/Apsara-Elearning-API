// ជំពូកទី១ — លីមីតនៃស៊ីត (សៀវភៅ ទំព័រ ១–១៨)
// Textbook lesson: ១ លីមីតនៃស៊ីត (ស៊ីតអនន្ត · ប្រមាណវិធីលើលីមីត · ស៊ីតធរណីមាត្រ ·
// លីមីតនៃសេរី · អនុវត្តន៍), split into nine focused lessons. The six slugs of the
// first version are kept so existing learner progress stays attached.
import infiniteSequences from './01-infinite-sequences.mjs';
import convergentDivergent from './02-convergent-divergent.mjs';
import limitOperations from './03-limit-operations.mjs';
import comparisonSqueeze from './04-comparison-squeeze.mjs';
import geometricLimit from './05-geometric-limit.mjs';
import infiniteSeries from './06-infinite-series.mjs';
import geometricSeries from './07-geometric-series.mjs';
import recurrence from './08-recurrence.mjs';
import applications from './09-applications.mjs';

export const CHAPTER_01 = {
  title: 'ជំពូកទី១៖ លីមីតនៃស៊ីត',
  description:
    'ស៊ីតអនន្ត ស៊ីតរួម និងស៊ីតរីក ប្រមាណវិធីលើលីមីត ទ្រឹស្តីបទសង្កត់ លីមីតនៃស៊ីតធរណីមាត្រ សេរីអនន្ត និងសេរីធរណីមាត្រ ស៊ីតកំណត់ដោយទំនាក់ទំនងកំណើន និងអនុវត្តន៍លើទសភាគខួប និងផ្ទៃក្រឡាក្រោមខ្សែកោង។',
  lessons: [
    infiniteSequences,
    convergentDivergent,
    limitOperations,
    comparisonSqueeze,
    geometricLimit,
    infiniteSeries,
    geometricSeries,
    recurrence,
    applications,
  ],
};
