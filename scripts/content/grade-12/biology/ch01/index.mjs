// ជំពូកទី១៖ ស៊ីមណូស្ពែម និងអង់ស្យូស្ពែម — ផ្អែកលើសៀវភៅជីវវិទ្យា ថ្នាក់ទី១២ ទំព័រ ១–២០។
// ០១–០២ មេរៀនទី១ «ស៊ីមណូស្ពែម»; ០៣–០៦ មេរៀនទី២ «អង់ស្យូស្ពែម»។
// slug ចាស់ទាំង ២ (bio-gymnosperms, bio-angiosperms) ត្រូវបានរក្សាទុក។
import gymnosperms from './01-gymnosperms.mjs';
import gymnospermReproduction from './02-gymnosperm-reproduction.mjs';
import angiosperms from './03-angiosperms.mjs';
import flowerPollination from './04-flower-pollination.mjs';
import doubleFertilisation from './05-double-fertilisation.mjs';
import monocotsDicots from './06-monocots-dicots.mjs';

export const CHAPTER_01 = {
  title: 'ជំពូកទី១៖ ស៊ីមណូស្ពែម និងអង់ស្យូស្ពែម',
  description:
    'រុក្ខជាតិមានគ្រាប់ពីរក្រុម៖ ស៊ីមណូស្ពែម (គ្រាប់នល លើស្រកាកោន) និងអង់ស្យូស្ពែម (រុក្ខជាតិមានផ្កា គ្រាប់ក្នុងផ្លែ)។ ក្រុមទាំងបួនរបស់ស៊ីមណូស្ពែម វដ្តជីវិតស្រល់ ឫស ដើម ស្លឹក ផ្កា ដំណើរលំអង ការបង្កកំណើតទ្វេ និងការប្រៀបធៀបម៉ូណូកូទីលេដូន និងឌីកូទីលេដូន។',
  lessons: [
    gymnosperms,
    gymnospermReproduction,
    angiosperms,
    flowerPollination,
    doubleFertilisation,
    monocotsDicots,
  ],
};
