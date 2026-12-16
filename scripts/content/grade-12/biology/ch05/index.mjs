// ជំពូកទី៥៖ ព័ត៌មានសេនេទិច និងការសំដែងនៃសែន — ផ្អែកលើសៀវភៅជីវវិទ្យា ថ្នាក់ទី១២ ទំព័រ ១៤៥–១៩០។
// ០១–០៣ មេរៀនទី១ «ADN ជាទម្រង់ព័ត៌មានសេនេទិច»; ០៤–០៦ លំហាត់ ADN;
// ០៧–១០ មេរៀនទី២ «ការសំដែងចេញនៃសែន»; ១១–១៤ លំហាត់ ARN និងមុយតាស្យុង; ១៥–១៦ លំហាត់ប្រឡង;
// ១៧–២០ មេរៀនទី៣ «បច្ចេកវិទ្យាជីវៈ»; ២១ រំលឹកជំពូក។
// slug ចាស់ទាំង ៧ ត្រូវបានរក្សាទុក៖ bio-dna (០១) bio-dna-exercises (០៤) bio-gene-expression (០៧)
// bio-transcription-exercises (១១) bio-dna-exercises-exam (១៥) bio-dna-exercises-advanced (១៦) bio-biotechnology (១៧)។
import dnaEvidence from './01-dna-evidence.mjs';
import dnaStructure from './02-dna-structure.mjs';
import dnaReplication from './03-dna-replication.mjs';
import dnaExercises from './04-dna-exercises.mjs';
import dnaCalculations from './05-dna-calculations.mjs';
import replicationExercises from './06-replication-exercises.mjs';
import geneExpression from './07-gene-expression.mjs';
import transcription from './08-transcription.mjs';
import geneticCode from './09-genetic-code.mjs';
import translation from './10-translation.mjs';
import transcriptionExercises from './11-transcription-exercises.mjs';
import translationExercises from './12-translation-exercises.mjs';
import proteinSynthesisCalculations from './13-protein-synthesis-calculations.mjs';
import mutationExercises from './14-mutation-exercises.mjs';
import dnaExercisesExam from './15-dna-exercises-exam.mjs';
import dnaExercisesAdvanced from './16-dna-exercises-advanced.mjs';
import selectionBreeding from './17-selection-breeding.mjs';
import cloningPolyploidy from './18-cloning-polyploidy.mjs';
import geneticEngineering from './19-genetic-engineering.mjs';
import biotechApplications from './20-biotech-applications.mjs';
import chapterReview from './21-chapter-review.mjs';

export const CHAPTER_05 = {
  title: 'ជំពូកទី៥៖ ព័ត៌មានសេនេទិច និងការសំដែងនៃសែន',
  description:
    'ADN ជាសម្ភារៈសេនេទិច (គ្រីភីត អាវើរី ហឺស៊ី–ឆាស) ទម្រង់ខ្សែវង់ទ្វេ និងស្វ័យដំឡើងទ្វេ ការចម្លងក្រម ក្រមសេនេទិច និងការបកប្រែក្រម បច្ចេកវិទ្យាជីវៈ (ជម្រើស ការបង្កាត់ ក្លូន ប៉ូលីប្លូអ៊ីឌី វិស្វកម្មសេនេទិច) និងលំហាត់អនុវត្ត ADN/ARN ជាច្រើនកម្រិត៖ ច្រវាក់បំពេញ ភាគរយបាស ប្រវែង សម្ព័ន្ធអ៊ីដ្រូសែន ស្វ័យដំឡើងទ្វេច្រើនដង ការចម្លងក្រម ការបកប្រែដោយតារាងកូដុង មុយតាស្យុង និងលំហាត់ប្រឡង។',
  lessons: [
    dnaEvidence,
    dnaStructure,
    dnaReplication,
    dnaExercises,
    dnaCalculations,
    replicationExercises,
    geneExpression,
    transcription,
    geneticCode,
    translation,
    transcriptionExercises,
    translationExercises,
    proteinSynthesisCalculations,
    mutationExercises,
    dnaExercisesExam,
    dnaExercisesAdvanced,
    selectionBreeding,
    cloningPolyploidy,
    geneticEngineering,
    biotechApplications,
    chapterReview,
  ],
};
