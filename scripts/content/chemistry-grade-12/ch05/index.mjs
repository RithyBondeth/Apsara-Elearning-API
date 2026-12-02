// ជំពូកទី៥ — ឧស្ម័ន (សៀវភៅ ទំព័រ ១៤៩–១៨៦)
// Textbook lessons: ១ លក្ខណៈឧស្ម័ន · ២ ច្បាប់ឧស្ម័ន · ៣ សមាសភាពម៉ូលេគុលនៃឧស្ម័ន
import properties from './01-gas-properties-pressure.mjs';
import kmt from './02-kinetic-molecular-theory.mjs';
import boyleCharles from './03-boyle-charles.mjs';
import gayLussac from './04-gay-lussac-avogadro.mjs';
import idealGas from './05-ideal-gas-law.mjs';
import diffusion from './06-diffusion-dalton.mjs';

export const CHAPTER_05 = {
  title: 'ជំពូកទី៥៖ ឧស្ម័ន',
  description:
    'លក្ខណៈ និងសម្ពាធឧស្ម័ន ទ្រឹស្តីស៊ីនេទិច-ម៉ូលេគុល ច្បាប់បយល៍ សាល កាយ-លុយសាក់ អាវ៉ូកាដ្រូ ច្បាប់ឧស្ម័នរួម PV = nRT ស្តូគីយ៉ូមេទ្រីឧស្ម័ន បន្សាយ ច្បាប់ក្រាហាំ និងច្បាប់ដាល់តុន។',
  lessons: [properties, kmt, boyleCharles, gayLussac, idealGas, diffusion],
};
