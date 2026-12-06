// ជំពូកទី២ — អភិវឌ្ឍន៍ប្រជាជនមិនស្មើគ្នា (សៀវភៅ ទំព័រ ១៩–៤៤)
// Textbook lessons: ១ សុខភាព · ២ វិសមភាពចំពោះការអប់រំ · ៣ សេវាមូលដ្ឋាន
import hdiMalaria from './01-hdi-malaria.mjs';
import hivNutrition from './02-hiv-nutrition.mjs';
import literacy from './03-literacy.mjs';
import schoolEnrolment from './04-school-enrolment.mjs';
import healthWater from './05-health-water.mjs';
import sanitationEnergy from './06-sanitation-energy.mjs';

export const CHAPTER_02 = {
  title: 'ជំពូកទី២៖ អភិវឌ្ឍន៍ប្រជាជនមិនស្មើគ្នា',
  description:
    'សន្ទស្សន៍អភិវឌ្ឍន៍មនុស្ស សុខភាព (គ្រុនចាញ់ អេដស៍ អាហារូបត្ថម្ភ) អក្ខរភាព និងវិសមភាពនៃការចូលរៀន ព្រមទាំងសេវាមូលដ្ឋាន៖ សុខាភិបាល ទឹកស្អាត អនាម័យ អគ្គិសនី និងឥន្ធនៈ — រវាងទីប្រជុំជន និងជនបទ។',
  lessons: [
    hdiMalaria,
    hivNutrition,
    literacy,
    schoolEnrolment,
    healthWater,
    sanitationEnergy,
  ],
};
