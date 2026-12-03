// Demo courses for local development only (npm run seed): placeholder lessons
// that fill the catalog beyond the authored Grade 12 courses.
//
// Their slugs ('english', 'python', 'react', 'algorithms') match the slugs the
// web frontend already references (catalog.constant.ts,
// course-content.constant.ts), so wiring up the real API needs no remapping.

/** Exercises every feature on one small course: a quiz with a multiple-choice
 *  and a numeric (tolerance-graded) question, and a coding challenge. */
export const INTRO_TO_JAVASCRIPT = {
  programType: 'k12',
  subjectSlug: 'information-technology',
  grade: 10,
  title: 'Intro to JavaScript',
  titleKm: 'ការណែនាំអំពី JavaScript',
  slug: 'intro-to-javascript',
  description: 'JavaScript fundamentals for absolute beginners',
  difficulty: 'beginner',
  estimatedHours: 8,
  module: { title: 'Getting Started', description: 'Setup and the basics' },
  lessons: [
    {
      title: 'Variables and Types',
      slug: 'variables-and-types',
      minutes: 15,
      content: '# Variables\n\nUse const and let to declare variables…',
      quiz: {
        title: 'Variables Quiz',
        description: 'Check your understanding of variables',
        xpReward: 25,
        questions: [
          {
            type: 'multiple_choice',
            question: 'Which keyword declares a constant in JS?',
            explanation: 'const creates a read-only binding.',
            points: 1,
            options: [
              ['const', true],
              ['var', false],
              ['let', false],
            ],
          },
          {
            type: 'numeric',
            question: 'What does 12 / 8 evaluate to in JavaScript?',
            correctAnswer: { value: 1.5, tolerance: 0.01 },
            explanation: 'JavaScript division returns a float, not an integer.',
            points: 2,
          },
        ],
      },
    },
    {
      title: 'Functions',
      slug: 'functions',
      minutes: 20,
      content: '# Functions\n\nFunctions are reusable blocks…',
      challenge: {
        title: 'Sum two numbers',
        description: 'Read two integers from stdin and print their sum.',
        starterCode:
          'const [a, b] = input.split(" ").map(Number);\n// print a + b',
        solutionCode:
          'const [a, b] = input.split(" ").map(Number);\nconsole.log(a + b);',
        xpReward: 50,
        testCases: [
          { input: '2 3', expectedOutput: '5', isHidden: false },
          { input: '10 20', expectedOutput: '30', isHidden: true },
        ],
      },
    },
  ],
};

/** One module of placeholder lessons each. A course is placed either on a
 *  subject + grade (k12) or on a programming category. */
export const CATALOG_DEMO_COURSES = [
  {
    programType: 'k12',
    subjectSlug: 'english',
    grade: 12,
    title: 'English',
    titleKm: 'ភាសាអង់គ្លេស',
    slug: 'english',
    description: 'Grammar, reading comprehension, and exam writing skills.',
    difficulty: 'beginner',
    estimatedHours: 30,
    moduleTitle: 'Grammar Essentials',
    lessons: [
      {
        title: 'Tenses Overview',
        slug: 'tenses-overview',
        minutes: 20,
        content: '# Tenses\n\nPast, present, and future forms…',
      },
      {
        title: 'Reading Comprehension',
        slug: 'reading-comprehension',
        minutes: 25,
        content: '# Reading\n\nStrategies for exam passages…',
      },
    ],
  },
  {
    programType: 'programming',
    categorySlug: 'programming-fundamentals',
    title: 'Python Fundamentals',
    titleKm: 'មូលដ្ឋានគ្រឹះ Python',
    slug: 'python',
    description:
      'Learn Python from scratch — variables, loops, functions, and object-oriented programming.',
    difficulty: 'beginner',
    estimatedHours: 12,
    moduleTitle: 'Getting Started',
    lessons: [
      {
        title: 'What is Python?',
        slug: 'what-is-python',
        minutes: 10,
        content: '# Python\n\nA high-level, readable programming language…',
      },
      {
        title: 'Variables & Data Types',
        slug: 'variables-data-types',
        minutes: 15,
        content: '# Variables\n\nint, float, str, bool…',
      },
      {
        title: 'Loops',
        slug: 'loops',
        minutes: 15,
        content: '# Loops\n\nfor and while…',
      },
      {
        title: 'Functions',
        slug: 'python-functions',
        minutes: 20,
        content: '# Functions\n\ndef and return…',
      },
    ],
  },
  {
    programType: 'programming',
    categorySlug: 'web-development',
    title: 'Web Dev with React',
    titleKm: 'បង្កើតគេហទំព័រ React',
    slug: 'react',
    description:
      'Build modern web applications with React components, hooks, and state management.',
    difficulty: 'intermediate',
    estimatedHours: 16,
    moduleTitle: 'React Basics',
    lessons: [
      {
        title: 'Components & JSX',
        slug: 'components-and-jsx',
        minutes: 20,
        content: '# Components\n\nJSX is JavaScript + XML…',
      },
      {
        title: 'Props',
        slug: 'props',
        minutes: 15,
        content: '# Props\n\nPassing data into components…',
      },
      {
        title: 'useState Hook',
        slug: 'use-state-hook',
        minutes: 20,
        content: '# useState\n\nComponent-local state…',
      },
      {
        title: 'useEffect Hook',
        slug: 'use-effect-hook',
        minutes: 20,
        content: '# useEffect\n\nSide effects and lifecycle…',
      },
    ],
  },
  {
    programType: 'programming',
    categorySlug: 'computer-science',
    title: 'Algorithms & DSA',
    titleKm: 'ក្បួនដោះស្រាយ & DSA',
    slug: 'algorithms',
    description:
      'Master data structures and algorithms — arrays, trees, sorting, and dynamic programming.',
    difficulty: 'advanced',
    estimatedHours: 20,
    moduleTitle: 'Foundations',
    lessons: [
      {
        title: 'Big-O Notation',
        slug: 'big-o-notation',
        minutes: 20,
        content: '# Big-O\n\nMeasuring time and space complexity…',
      },
      {
        title: 'Arrays & Linked Lists',
        slug: 'arrays-and-linked-lists',
        minutes: 25,
        content: '# Arrays vs Linked Lists\n\nTrade-offs…',
      },
      {
        title: 'Sorting Algorithms',
        slug: 'sorting-algorithms',
        minutes: 30,
        content: '# Sorting\n\nBubble, merge, and quick sort…',
      },
    ],
  },
];
