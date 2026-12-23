// The catalog: where courses are placed, and which authored courses exist.
//
// - GRADE_12_CURRICULA is the one list of authored Grade 12 courses. Each course
//   lives in its own folder under ./grade-12/<course>/ (index.mjs, helpers.mjs,
//   one chNN/ folder per textbook chapter). To add a course, create its folder
//   and add it here — `npm run seed`, `npm run seed:content` and
//   `npm run validate:katex` all read this list.
// - PROGRAMMING_CURRICULA is the same for the programming track (./programming/).
// - Grade levels and subjects are upserted by both seeds (lib/course-content.mjs).
// - Programming categories are upserted by both seeds too; the university faculty/major
//   is seeded by `npm run seed` only.
import { MATH_GRADE_12_ADVANCED } from './grade-12/math-advanced/index.mjs';
import { MATH_GRADE_12_BASIC } from './grade-12/math-basic/index.mjs';
import { BIOLOGY_GRADE_12 } from './grade-12/biology/index.mjs';
import { CHEMISTRY_GRADE_12 } from './grade-12/chemistry/index.mjs';
import { KHMER_LITERATURE_GRADE_12 } from './grade-12/khmer-literature/index.mjs';
import { PHYSICS_GRADE_12 } from './grade-12/physics/index.mjs';
import { HISTORY_GRADE_12 } from './grade-12/history/index.mjs';
import { GEOGRAPHY_GRADE_12 } from './grade-12/geography/index.mjs';
import { ENGLISH_GRADE_12 } from './grade-12/english/index.mjs';
import { INFORMATION_TECHNOLOGY_GRADE_12 } from './grade-12/information-technology/index.mjs';
import { EARTH_SCIENCE_GRADE_12 } from './grade-12/earth-science/index.mjs';
import { MORALITY_CIVICS_GRADE_12 } from './grade-12/morality-civics/index.mjs';
import { HTML_FOR_BEGINNERS } from './programming/html/index.mjs';
import { CSS_FOR_BEGINNERS } from './programming/css/index.mjs';
import { GIT_AND_PUBLISHING } from './programming/git/index.mjs';
import { JAVASCRIPT_FOR_BEGINNERS } from './programming/js/index.mjs';
import { REACT_FOR_BEGINNERS } from './programming/react/index.mjs';
import { TAILWIND_FOR_BEGINNERS } from './programming/tailwind/index.mjs';

/** The authored Grade 12 curricula, in catalog order. */
export const GRADE_12_CURRICULA = [
  MATH_GRADE_12_ADVANCED,
  MATH_GRADE_12_BASIC,
  BIOLOGY_GRADE_12,
  CHEMISTRY_GRADE_12,
  KHMER_LITERATURE_GRADE_12,
  PHYSICS_GRADE_12,
  HISTORY_GRADE_12,
  GEOGRAPHY_GRADE_12,
  ENGLISH_GRADE_12,
  INFORMATION_TECHNOLOGY_GRADE_12,
  EARTH_SCIENCE_GRADE_12,
  MORALITY_CIVICS_GRADE_12,
];

/**
 * The authored programming courses, in learning-path order. A course marked
 * `inProgress` is seeded locally by `npm run seed` but skipped by the
 * production import, which would otherwise freeze it half-written.
 */
export const PROGRAMMING_CURRICULA = [
  HTML_FOR_BEGINNERS,
  CSS_FOR_BEGINNERS,
  JAVASCRIPT_FOR_BEGINNERS,
  GIT_AND_PUBLISHING,
  TAILWIND_FOR_BEGINNERS,
  REACT_FOR_BEGINNERS,
];

/** Every authored course, whichever track it is on. */
export const AUTHORED_CURRICULA = [
  ...GRADE_12_CURRICULA,
  ...PROGRAMMING_CURRICULA,
];

// Cambodia's K–12 structure: primary 1–6, lower secondary 7–9, upper secondary 10–12.
export const KHMER_NUMERALS = [
  '១',
  '២',
  '៣',
  '៤',
  '៥',
  '៦',
  '៧',
  '៨',
  '៩',
  '១០',
  '១១',
  '១២',
];

// [name, name_km, slug, icon]
export const SUBJECTS = [
  ['Mathematics', 'គណិតវិទ្យា', 'mathematics', 'calculator'],
  ['Khmer Language', 'ភាសាខ្មែរ', 'khmer-language', 'book-open'],
  ['English', 'ភាសាអង់គ្លេស', 'english', 'languages'],
  ['Physics', 'រូបវិទ្យា', 'physics', 'atom'],
  ['Chemistry', 'គីមីវិទ្យា', 'chemistry', 'flask-conical'],
  ['Biology', 'ជីវវិទ្យា', 'biology', 'leaf'],
  ['History', 'ប្រវត្តិវិទ្យា', 'history', 'landmark'],
  ['Geography', 'ភូមិវិទ្យា', 'geography', 'globe'],
  ['Information Technology', 'ព័ត៌មានវិទ្យា', 'information-technology', 'code'],
  [
    'Earth & Environmental Science',
    'ផែនដីនិងបរិស្ថានវិទ្យា',
    'earth-science',
    'mountain',
  ],
  ['Morality & Civics', 'សីលធម៌-ពលរដ្ឋវិជ្ជា', 'morality-civics', 'scale'],
];

// Placement taxonomy for the 'programming' track — flat, like SUBJECTS.
// `slug` mirrors PROGRAMMING_CATEGORIES in the web app's catalog.constant.ts.
// [name, name_km, slug, icon]
export const PROGRAMMING_CATEGORIES = [
  [
    'Programming Fundamentals',
    'មូលដ្ឋានគ្រឹះកម្មវិធី',
    'programming-fundamentals',
    'terminal',
  ],
  ['Web Development', 'ការអភិវឌ្ឍន៍គេហទំព័រ', 'web-development', 'globe'],
  [
    'Mobile App Development',
    'ការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ',
    'mobile-app-development',
    'smartphone',
  ],
  [
    'Data Science & AI',
    'វិទ្យាសាស្ត្រទិន្នន័យ និង AI',
    'data-science-ai',
    'brain',
  ],
  ['Computer Science', 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', 'computer-science', 'binary'],
  ['Game Development', 'ការអភិវឌ្ឍន៍ហ្គេម', 'game-development', 'gamepad-2'],
  ['DevOps & Cloud', 'DevOps និង Cloud', 'devops-cloud', 'cloud'],
  ['Cybersecurity', 'សន្តិសុខតាមអ៊ីនធឺណិត', 'cybersecurity', 'shield-check'],
];

/** The university track's one faculty and its one major. */
export const UNIVERSITY = {
  faculty: {
    name: 'Faculty of Engineering',
    nameKm: 'មហាវិទ្យាល័យវិស្វកម្ម',
    slug: 'engineering',
    description: 'Engineering disciplines and programs',
    icon: 'cpu',
  },
  major: {
    name: 'Computer Science',
    nameKm: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
    slug: 'computer-science',
    description: 'Software, algorithms and systems',
  },
};
