// Shared builders for Grade 12 Earth and Environmental Science.
//
// One file per lesson (chNN/NN-name.mjs) built with `lesson()`: objectives, the
// 📘 textbook page reference, the body, practice + model answers, key points and
// a 10-question quiz. Terms follow the MoEYS textbook «ផែនដីនិងបរិស្ថានវិទ្យា
// ថ្នាក់ទី១២» (PDF page = book page + 5). Lesson text is original; some photos
// and diagrams are cropped from the textbook itself (`bookFig`, credited in the
// caption), the rest are SVGs drawn by the web repo's
// scripts/figures/earth-science-grade-12 generator (`fig`). Both are served from
// /content/earth-science-grade-12/.
import { lessonFor } from '../math-advanced/helpers.mjs';

export { mc, trueFalse, fillBlank, numeric } from '../biology/helpers.mjs';

/** Lessons of this course cite «ផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២». */
export const lesson = lessonFor('ផែនដីនិងបរិស្ថានវិទ្យា ថ្នាក់ទី១២');

const DIR = '/content/earth-science-grade-12';

/** A generated SVG figure with alt text and a caption line under it. */
export const fig = (name, alt, caption) =>
  `![${alt}](${DIR}/${name}.svg)\n\n> **រូប៖** ${caption}`;

/** A photo or diagram cropped from the textbook (JPEG), credited in the caption. */
export const bookFig = (name, alt, caption, page) =>
  `![${alt}](${DIR}/${name}.jpg)\n\n> **រូប៖** ${caption} *(រូបពីសៀវភៅសិក្សាគោល ទំព័រ ${page})*`;
