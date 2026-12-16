// ជំពូកទី៤៖ នាទីរបស់ប្រូតេអ៊ីនក្នុងសារពាង្គកាយ — ផ្អែកលើសៀវភៅជីវវិទ្យា ថ្នាក់ទី១២ ទំព័រ ១១៧–១៤៤។
// ០១–០២ មេរៀនទី១ «អាស៊ីតអាមីណេ»; ០៣–០៥ មេរៀនទី២ «ប្រូតេអ៊ីន»; ០៦–០៩ មេរៀនទី៣ «អង់ស៊ីម»។
// slug ចាស់ទាំង ៣ ត្រូវបានរក្សាទុក៖ bio-amino-acids (០១) bio-proteins (០៣) bio-enzymes (០៦)។
import aminoAcids from './01-amino-acids.mjs';
import peptideBonds from './02-peptide-bonds.mjs';
import proteinStructure from './03-protein-structure.mjs';
import proteinFunctions from './04-protein-functions.mjs';
import proteinDenaturation from './05-protein-denaturation.mjs';
import enzymes from './06-enzymes.mjs';
import enzymeClasses from './07-enzyme-classes.mjs';
import enzymeFactors from './08-enzyme-factors.mjs';
import enzymePracticals from './09-enzyme-practicals.mjs';

export const CHAPTER_04 = {
  title: 'ជំពូកទី៤៖ នាទីរបស់ប្រូតេអ៊ីនក្នុងសារពាង្គកាយ',
  description:
    'ប្រូតេអ៊ីនពីឯកតាដល់នាទី៖ អាស៊ីតអាមីណេ ២០ ប្រភេទ ចំណងប៉ិបទីត និងការគណនាប៉ិបទីត ទម្រង់ទាំងបួនរបស់ប្រូតេអ៊ីន នាទី និងប្រភេទប្រូតេអ៊ីន ការបាត់បង់គុណភាព និងតេស្តប៊ីយូរ៉េ អង់ស៊ីម (E + S → ES → E + P) ចំណាត់ថ្នាក់អង់ស៊ីម ៦ ក្រុម កត្តាសីតុណ្ហភាព pH និងកំហាប់ និងការពិសោធន៍កាតាឡាស និងអាមីឡាស។',
  lessons: [
    aminoAcids,
    peptideBonds,
    proteinStructure,
    proteinFunctions,
    proteinDenaturation,
    enzymes,
    enzymeClasses,
    enzymeFactors,
    enzymePracticals,
  ],
};
