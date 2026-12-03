// Demo course reviews for local development only (npm run seed). Each one is
// written by its own demo reviewer account (@DEMO_EMAIL_DOMAIN in users.mjs),
// which is enrolled in the course it reviews.
// [first, last, avatar, course slug, stars, review | null, featured]
export const DEMO_REVIEWS = [
  ['Sokha', 'Pich', 'flower', 'math', 5,
    'មេរៀនស៊្វីត និងលីមីត ពន្យល់ច្បាស់ណាស់ ហើយលំហាត់ជួយខ្ញុំត្រៀមបាក់ឌុបបានល្អ។', true],
  ['Dara', 'Chan', 'rocket', 'chemistry', 5,
    'The step-by-step explanations finally made organic chemistry click for me.', true],
  ['Bopha', 'Meas', 'star', 'biology', 4,
    'មាតិកាជីវវិទ្យាល្អ ហើយគ្រូ AI ឆ្លើយសំណួររបស់ខ្ញុំជាភាសាខ្មែរ។', true],
  ['Rithy', 'Keo', 'brain', 'python', 5,
    'Great first course in Python — short lessons I could finish after school.', true],
  ['Vannak', 'Lim', 'bot', 'math-basic', 4,
    'Practice quizzes after every lesson helped me see what I still got wrong.', true],
  ['Srey', 'Noun', 'leaf', 'english', 3,
    'Useful, but I would like more listening exercises.', false],
  ['Visal', 'Heng', 'cat', 'biology', 5, null, false],
];
