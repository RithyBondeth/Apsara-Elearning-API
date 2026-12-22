import {
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_OBJECT_LISTS = lesson({
  title: 'បញ្ជីនៃវត្ថុ',
  slug: 'js-object-lists',
  minutes: 50,
  objectives: [
    'រក្សាទុកវត្ថុច្រើនក្នុងបញ្ជីមួយ។',
    'ដើរកាត់ គណនា និងស្វែងរកក្នុងបញ្ជីនៃវត្ថុ។',
    'រៀបចំទិន្នន័យពិតសម្រាប់កម្មវិធី។',
  ],
  body: `
## តារាងក្នុងកូដ

មើលតារាងតម្លៃរបស់ហាងមួយ៖

${table(
  ['ឈ្មោះ', 'តម្លៃ', 'ចំនួន'],
  [
    ['សៀវភៅ', '3000', '4'],
    ['ប៊ិច', '1000', '10'],
    ['កាតាប', '45000', '1'],
  ],
)}

- **ជួរដេកមួយ** ជារបស់មួយ → **Object**
- **តារាងទាំងមូល** មានជួរដេកច្រើន → **Array**

ដូច្នេះតារាង = បញ្ជីនៃវត្ថុ។ គេហទំព័រស្ទើរតែទាំងអស់ប្រើទម្រង់នេះ៖ ផលិតផល សារ វីដេអូ សិស្ស។

### ឧទាហរណ៍៖ តារាងតម្លៃ

${playJs(`
const items = [
  { name: "សៀវភៅ", price: 3000, quantity: 4 },
  { name: "ប៊ិច", price: 1000, quantity: 10 },
  { name: "កាតាប", price: 45000, quantity: 1 },
];

console.log(items.length);
console.log(items[0]);
console.log(items[0].name);
console.log(items[2].price);
`)}

អាន \`items[0].name\` ពីឆ្វេងទៅស្ដាំ៖

1. \`items\` បញ្ជីទាំងមូល
2. \`[0]\` វត្ថុទីមួយ
3. \`.name\` ឈ្មោះរបស់វា

## ដើរកាត់គ្រប់ជួរ

### ឧទាហរណ៍៖ វិក្កយបត្រ

${playJs(`
const items = [
  { name: "សៀវភៅ", price: 3000, quantity: 4 },
  { name: "ប៊ិច", price: 1000, quantity: 10 },
  { name: "កាតាប", price: 45000, quantity: 1 },
];

let total = 0;

for (const item of items) {
  const cost = item.price * item.quantity;
  console.log(\`\${item.name} x \${item.quantity} = \${cost}\`);
  total += cost;
}

console.log(\`សរុប \${total} រៀល\`);
`)}

ក្នុងរង្វិលជុំ \`item\` ជា **វត្ថុមួយ** ដូច្នេះប្រើ \`item.price\`។ បន្ថែមជួរទីបួន ហើយសរុបប្ដូរតាម។

## ស្វែងរកវត្ថុមួយ

### ឧទាហរណ៍៖ សិស្សពូកែជាងគេ

${playJs(`
const students = [
  { name: "សុខា", score: 78 },
  { name: "ម៉ាលី", score: 92 },
  { name: "ដារ៉ា", score: 65 },
];

let best = students[0];

for (const student of students) {
  if (student.score > best.score) {
    best = student;
  }
}

console.log(\`\${best.name} បាន \${best.score}\`);
`)}

យើងរក្សាទុក **វត្ថុទាំងមូល** ក្នុង \`best\` មិនមែនតែពិន្ទុទេ។ ដូច្នេះយើងដឹងទាំងឈ្មោះ ទាំងពិន្ទុ។

## បន្ថែម និងប្ដូរ

### ឧទាហរណ៍៖ បញ្ជីកិច្ចការ

${playJs(`
const tasks = [
  { title: "លាងចាន", done: true },
  { title: "ធ្វើលំហាត់", done: false },
];

tasks.push({ title: "ស្រោចផ្កា", done: false });
tasks[1].done = true;

for (const task of tasks) {
  if (task.done) {
    console.log(\`[x] \${task.title}\`);
  } else {
    console.log(\`[ ] \${task.title}\`);
  }
}
`)}

នេះជាបេះដូងនៃកម្មវិធីបញ្ជីកិច្ចការ ដែលអ្នកនឹងសង់នៅគម្រោងចុងក្រោយ!

## វត្ថុតែមួយ ឈ្មោះពីរ

### ឧទាហរណ៍៖ មិនមែនច្បាប់ចម្លងទេ

${playJs(`
const first = { name: "សុខា" };
const second = first;

second.name = "ដារ៉ា";
console.log(first.name);
`)}

\`second = first\` មិនចម្លងវត្ថុទេ។ ទាំងពីរជា **ឈ្មោះពីរសម្រាប់របស់តែមួយ** ដូចមនុស្សម្នាក់មានឈ្មោះពិត និងឈ្មោះហៅក្រៅ។ ដូច្នេះហើយ \`student.score = 100\` ក្នុងរង្វិលជុំ ប្ដូរទិន្នន័យក្នុងបញ្ជីពិតប្រាកដ។

## កំហុសដែលជួបញឹកញាប់

- **\`items.name\`** — បញ្ជីគ្មាន \`name\` ទេ។ ប្រើ \`items[0].name\` ឬដើរកាត់។
- **ភ្លេច \`,\` រវាង \`{ }\` និង \`{ }\`** — \`SyntaxError\`។
- **ឈ្មោះលក្ខណៈមិនដូចគ្នា** — ជួរមួយ \`price\` ជួរមួយ \`cost\` ឲ្យ \`NaN\`។
- **\`items[3].name\` ពេលមានតែ 3 ជួរ** — \`TypeError: Cannot read properties of undefined\`។
- **\`price: "3000"\`** — អក្សរ មិនមែនលេខ។ ពេលបូក វាតភ្ជាប់។
`,
  task: `
បង្កើតបញ្ជី \`movies\` មានខ្សែភាពយន្តបួន។ នីមួយៗមាន \`title\`, \`minutes\` និង \`rating\` (1 ដល់ 5)។

1. បង្ហាញខ្សែភាពយន្តទាំងអស់ដែលមាន \`rating\` ចាប់ពី 4។
2. គណនារយៈពេលសរុប ជាម៉ោង និងនាទី។
3. រកខ្សែភាពយន្តខ្លីជាងគេ។

**ជំនួយ៖** 135 នាទី គឺ \`Math.floor(135 / 60)\` ម៉ោង និង \`135 % 60\` នាទី។

${playJs(`
const movies = [
  { title: "ព្រះចន្ទពណ៌ខៀវ", minutes: 95, rating: 4 },
];
`)}
`,
  answer: `
${playJs(`
const movies = [
  { title: "ព្រះចន្ទពណ៌ខៀវ", minutes: 95, rating: 4 },
  { title: "ដំណើរទៅភ្នំ", minutes: 120, rating: 3 },
  { title: "ឆ្កែស្មោះត្រង់", minutes: 82, rating: 5 },
  { title: "អាថ៌កំបាំងបឹង", minutes: 103, rating: 2 },
];

let total = 0;
let shortest = movies[0];

for (const movie of movies) {
  if (movie.rating >= 4) {
    console.log(\`ល្អ៖ \${movie.title}\`);
  }

  total += movie.minutes;

  if (movie.minutes < shortest.minutes) {
    shortest = movie;
  }
}

console.log(\`សរុប \${Math.floor(total / 60)} ម៉ោង \${total % 60} នាទី\`);
console.log(\`ខ្លីជាងគេ៖ \${shortest.title}\`);
`)}

រង្វិលជុំតែមួយធ្វើការបី។ បើអ្នកប្រើរង្វិលជុំបីដាច់ពីគ្នា ក៏ត្រឹមត្រូវដែរ ហើយងាយអាន។
`,
  keyPoints: [
    'តារាងមួយ = បញ្ជីនៃវត្ថុ។',
    '`items[0].name`៖ បញ្ជី → វត្ថុ → លក្ខណៈ។',
    'ក្នុង `for...of` អថេរជាវត្ថុមួយ។',
    'វត្ថុទាំងអស់គួរមានឈ្មោះលក្ខណៈដូចគ្នា។',
    '`second = first` មិនចម្លងវត្ថុទេ។',
  ],
  questions: [
    mc(
      '`const p = [{ n: "ក" }, { n: "ខ" }];` តើ `p[1].n` ឲ្យអ្វី?',
      [
        ['`"ខ"`', true],
        ['`"ក"`', false],
        ['`{ n: "ខ" }`', false],
        ['`undefined`', false],
      ],
      'វត្ថុលេខរៀង 1 រួចលក្ខណៈ `n`។',
    ),
    mc(
      'តារាងមាន 30 ជួរដេក ជួរនីមួយៗជាសិស្សម្នាក់។ រក្សាទុកយ៉ាងណាល្អ?',
      [
        ['បញ្ជីមួយមាន 30 វត្ថុ', true],
        ['អថេរ 30', false],
        ['អក្សរវែងមួយ', false],
        ['លេខមួយ', false],
      ],
      'ជួរដេកជាវត្ថុ តារាងជាបញ្ជី។',
    ),
    mc(
      'ក្នុង `for (const item of items)` ដែល `items` ជាបញ្ជីនៃវត្ថុ យកតម្លៃយ៉ាងណា?',
      [
        ['`item.price`', true],
        ['`items.price`', false],
        ['`item[price]`', false],
        ['`price.item`', false],
      ],
      '`item` ជាវត្ថុមួយ។',
    ),
    mc(
      'កូដណាបន្ថែមវត្ថុថ្មីក្នុង `tasks`?',
      [
        ['`tasks.push({ title: "ថ្មី" })`', true],
        ['`tasks.push(title: "ថ្មី")`', false],
        ['`tasks.title = "ថ្មី"`', false],
        ['`tasks + { title: "ថ្មី" }`', false],
      ],
      'ដាក់វត្ថុទាំងមូលក្នុង `push( )`។',
    ),
    mc(
      'បញ្ជីមាន 2 វត្ថុ។ `list[2].name` ធ្វើអ្វី?',
      [
        ['បង្ហាញ `TypeError`', true],
        ['ឲ្យឈ្មោះវត្ថុទីពីរ', false],
        ['ឲ្យ `0`', false],
        ['បង្កើតវត្ថុថ្មី', false],
      ],
      '`list[2]` គឺ `undefined` ដែលគ្មានលក្ខណៈ។',
    ),
    mc(
      '`const a = { n: 1 }; const b = a; b.n = 9;` តើ `a.n` ស្មើអ្វី?',
      [
        ['9', true],
        ['1', false],
        ['10', false],
        ['`undefined`', false],
      ],
      '`a` និង `b` ជាឈ្មោះពីរសម្រាប់វត្ថុតែមួយ។',
    ),
    trueFalse(
      '`items.length` ប្រាប់ចំនួនវត្ថុក្នុងបញ្ជី។',
      true,
      'វត្ថុមួយរាប់ជាមួយ។',
    ),
    trueFalse(
      'ត្រូវដាក់ `,` រវាងវត្ថុពីរក្នុងបញ្ជី។',
      true,
      'ដូចតម្លៃផ្សេងទៀតក្នុងបញ្ជី។',
    ),
    trueFalse(
      'មិនអាចប្ដូរ `tasks[0].done` បានទេ បើ `tasks` ជា `const`។',
      false,
      '`const` មិនហាមប្ដូរខាងក្នុងទេ។',
    ),
    fillBlank(
      'វត្ថុនីមួយៗមាន `name` និង `score`។ បំពេញដើម្បីយកឈ្មោះសិស្សទីមួយ៖ `students[0].____`',
      ['name', '.name'],
      'វត្ថុទីមួយ រួចលក្ខណៈ `name`។',
    ),
  ],
});
