// ជំពូកទី៦៖ កោនិក — ផ្អែកលើសៀវភៅគណិតវិទ្យា មូលដ្ឋាន ថ្នាក់ទី១២ ទំព័រ ១៧៧–២២០។
// ០១–០៣ មេរៀនទី១ «ប៉ារ៉ាបូល»; ០៤–០៦ មេរៀនទី២ «អេលីប»; ០៧–០៩ មេរៀនទី៣ «អ៊ីពែរបូល»; ១០ រំលឹកជំពូក។
// slug ចាស់ទាំង ៣ (basic-parabola, basic-ellipse, basic-hyperbola) ត្រូវបានរក្សាទុក។
import parabola from './01-parabola.mjs';
import parabolaShifted from './02-parabola-shifted.mjs';
import parabolaGeneralForm from './03-parabola-general-form.mjs';
import ellipse from './04-ellipse.mjs';
import ellipseShifted from './05-ellipse-shifted.mjs';
import ellipseGeneralEccentricity from './06-ellipse-general-eccentricity.mjs';
import hyperbola from './07-hyperbola.mjs';
import hyperbolaShiftedGeneral from './08-hyperbola-shifted-general.mjs';
import hyperbolaApplications from './09-hyperbola-applications.mjs';
import identifyingConics from './10-identifying-conics.mjs';

export const CHAPTER_06 = {
  title: 'ជំពូកទី៦៖ កោនិក',
  description:
    'ប៉ារ៉ាបូល អេលីប និងអ៊ីពែរបូល៖ និយមន័យតាមកំណុំ សមីការស្ដង់ដាដែលមានកំពូល/ផ្ចិតជាគល់ ឬ (h, k) សមីការទូទៅ និងការបំពេញការេ អាស៊ីមតូត អិចសង់ទ្រីស៊ីតេ លក្ខណៈចំណាំងផ្លាត និងការអនុវត្តជាក់ស្ដែង។',
  lessons: [
    parabola,
    parabolaShifted,
    parabolaGeneralForm,
    ellipse,
    ellipseShifted,
    ellipseGeneralEccentricity,
    hyperbola,
    hyperbolaShiftedGeneral,
    hyperbolaApplications,
    identifyingConics,
  ],
};
