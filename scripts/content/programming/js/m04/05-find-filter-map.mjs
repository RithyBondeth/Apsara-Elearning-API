import {
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_FIND_FILTER_MAP = lesson({
  title: 'រក ច្រោះ បំប្លែង៖ find, filter, map',
  slug: 'js-find-filter-map',
  minutes: 55,
  objectives: [
    'សរសេរអនុគមន៍ខ្លីដោយ `=>`។',
    'ប្រើ `find`, `filter` និង `map` លើបញ្ជី។',
    'ភ្ជាប់ `filter` និង `map` ជាមួយគ្នា។',
  ],
  body: `
## ការងារបីដែលជួបញឹក

ជាមួយបញ្ជី យើងតែងតែធ្វើរឿងដដែលៗ៖

${table(
  ['ការងារ', 'ក្នុងផ្សារ', 'កូដ', 'ឲ្យអ្វី?'],
  [
    ['រក **មួយ**', 'រកស្វាយទុំដំបូង', '`find`', 'តម្លៃមួយ'],
    [
      'ច្រោះយក **ខ្លះ**',
      'រើសតែស្វាយទុំ',
      '`filter`',
      'បញ្ជីថ្មី ខ្លីជាង ឬស្មើ',
    ],
    [
      'បំប្លែង **ទាំងអស់**',
      'ចិតស្វាយគ្រប់ផ្លែ',
      '`map`',
      'បញ្ជីថ្មី ប្រវែងដដែល',
    ],
  ],
)}

អ្នកអាចធ្វើវាដោយ \`for...of\` តែវិធីទាំងនេះខ្លីជាង ហើយឈ្មោះវាប្រាប់គោលបំណង។

## អនុគមន៍ខ្លី៖ សញ្ញា =>

វិធីទាំងបីត្រូវការ **អនុគមន៍** មួយ ដែលប្រាប់ថាត្រូវធ្វើអ្វីជាមួយតម្លៃនីមួយៗ។ មានវិធីសរសេរខ្លី ហៅថា **arrow function**៖

### ឧទាហរណ៍៖ វែង និងខ្លី

${playJs(`
function double(n) {
  return n * 2;
}

const doubleShort = (n) => n * 2;

console.log(double(5));
console.log(doubleShort(5));
`)}

អាន \`(n) => n * 2\` ថា៖ «យក \`n\` រួចឲ្យ \`n * 2\`»។

- ខាងឆ្វេង \`=>\` ជាប៉ារ៉ាម៉ែត្រ។
- ខាងស្ដាំ ជាចម្លើយ។ បើគ្មាន \`{ }\` វា \`return\` ដោយស្វ័យប្រវត្តិ។

កុំច្រឡំ៖ \`=>\` ជាអនុគមន៍ ហើយ \`>=\` ជាការប្រៀបធៀប។

## filter៖ យកតែខ្លះ

### ឧទាហរណ៍៖ ពិន្ទុជាប់

${playJs(`
const scores = [70, 45, 90, 38, 50];

const passed = scores.filter((score) => score >= 50);

console.log(passed);
console.log(scores);
`)}

\`filter\` សួរសំណួរជាមួយតម្លៃ **នីមួយៗ**។ ចម្លើយ \`true\` រក្សាទុក \`false\` ចោល។ ប្រៀបធៀបជាមួយមេរៀនទី 2៖ 6 បន្ទាត់ ឥឡូវនៅ 1!

បញ្ជីដើមមិនប្ដូរទេ។ បើគ្មានអ្វីត្រូវ អ្នកទទួលបញ្ជីទទេ \`[]\`។

## map៖ បំប្លែងទាំងអស់

### ឧទាហរណ៍៖ តម្លៃជាដុល្លារ

${playJs(`
const prices = [4000, 12000, 20000];

const dollars = prices.map((price) => price / 4000);
const labels = prices.map((price) => \`\${price} រៀល\`);

console.log(dollars);
console.log(labels);
`)}

3 តម្លៃចូល 3 តម្លៃចេញ។ \`map\` មិនដែលប្ដូរ **ចំនួន** ទេ។

## find៖ រកមួយ

### ឧទាហរណ៍៖ រកតាមឈ្មោះ

${playJs(`
const students = [
  { name: "សុខា", score: 78 },
  { name: "ម៉ាលី", score: 92 },
];

const found = students.find((student) => student.name === "ម៉ាលី");
console.log(found.score);

const missing = students.find((student) => student.name === "វិចិត្រ");
console.log(missing);

if (missing === undefined) {
  console.log("រកមិនឃើញ");
}
`)}

\`find\` ឲ្យតម្លៃ **ទីមួយ** ដែលត្រូវ រួចឈប់។ បើគ្មាន វាឲ្យ \`undefined\`។ ដូច្នេះពិនិត្យជានិច្ច មុនប្រើ \`.score\`។

## ភ្ជាប់គ្នា

ព្រោះ \`filter\` ឲ្យបញ្ជី យើងអាចហៅ \`map\` លើវាភ្លាម៖

### ឧទាហរណ៍៖ ឈ្មោះសិស្សដែលជាប់

${playJs(`
const students = [
  { name: "សុខា", score: 78 },
  { name: "ម៉ាលី", score: 92 },
  { name: "ដារ៉ា", score: 41 },
];

const names = students
  .filter((student) => student.score >= 50)
  .map((student) => student.name);

console.log(names);
console.log(\`ជាប់៖ \${names.join(", ")}\`);
`)}

អានពីលើចុះក្រោម៖ ចាប់ពីសិស្សទាំងអស់ → យកតែអ្នកជាប់ → យកតែឈ្មោះ។ បើច្រឡំ ដាក់ \`console.log\` ក្រោយជំហាននីមួយៗ។

## ពេលណាប្រើអ្វី?

- ត្រូវការ **តម្លៃមួយ** → \`find\`
- ត្រូវការ **តម្លៃខ្លះ** → \`filter\`
- ត្រូវការ **ប្ដូររូបរាងតម្លៃទាំងអស់** → \`map\`
- ត្រូវការ **ផលបូក** ឬគ្រាន់តែបង្ហាញ → \`for...of\`

## កំហុសដែលជួបញឹកញាប់

- **\`(n) => { n * 2 }\`** — មាន \`{ }\` តែគ្មាន \`return\` ដូច្នេះ \`undefined\`។ លុប \`{ }\` ឬបន្ថែម \`return\`។
- **ហៅ \`scores.filter(...)\` តែមិនរក្សាទុក** — បញ្ជីដើមមិនប្ដូរ ដូច្នេះចម្លើយបាត់។
- **\`filter\` ពេលចង់បានមួយ** — អ្នកទទួលបញ្ជី មិនមែនវត្ថុ។ \`.score\` ឲ្យ \`undefined\`។
- **\`score => 50\`** — \`=>\` មិនមែន \`>=\`។ វាបង្កើតអនុគមន៍!
- **\`found.score\` ពេលរកមិនឃើញ** — \`TypeError\`។ ពិនិត្យ \`undefined\` សិន។
`,
  task: `
ប្រើបញ្ជីផលិតផលនេះ ដោយ **មិនប្រើ** \`for\`៖

1. \`cheap\`៖ ផលិតផលតម្លៃក្រោម 5000។
2. \`names\`៖ ឈ្មោះផលិតផលទាំងអស់។
3. \`bag\`៖ ផលិតផលដែលមានឈ្មោះ \`កាតាប\`។
4. \`sale\`៖ ឈ្មោះផលិតផលដែលមានក្នុងស្តុក ភ្ជាប់ដោយ \`, \`។

${playJs(`
const products = [
  { name: "ប៊ិច", price: 1000, inStock: true },
  { name: "សៀវភៅ", price: 4000, inStock: false },
  { name: "កាតាប", price: 45000, inStock: true },
  { name: "បន្ទាត់", price: 1500, inStock: true },
];
`)}
`,
  answer: `
${playJs(`
const products = [
  { name: "ប៊ិច", price: 1000, inStock: true },
  { name: "សៀវភៅ", price: 4000, inStock: false },
  { name: "កាតាប", price: 45000, inStock: true },
  { name: "បន្ទាត់", price: 1500, inStock: true },
];

const cheap = products.filter((product) => product.price < 5000);
const names = products.map((product) => product.name);
const bag = products.find((product) => product.name === "កាតាប");
const sale = products
  .filter((product) => product.inStock)
  .map((product) => product.name)
  .join(", ");

console.log("ថោក", cheap.length);
console.log(names);
console.log("កាតាប", bag.price);
console.log("មានលក់៖", sale);
`)}

\`product.inStock\` ជា \`true\` ឬ \`false\` ស្រាប់ ដូច្នេះមិនចាំបាច់ប្រៀបធៀបទេ។

**សម្រាប់គេហទំព័ររបស់អ្នក៖** គិតពីបញ្ជីមួយដែលអ្នកចង់បង្ហាញ ដូចជា សៀវភៅ ឬរូបថត។ សរសេរវាជាបញ្ជីនៃវត្ថុក្នុង \`script.js\`។ ជំពូកបន្ទាប់ យើងនឹងបង្ហាញវាលើទំព័រ!
`,
  keyPoints: [
    '`(n) => n * 2` ជាអនុគមន៍ខ្លី។',
    '`filter` ឲ្យបញ្ជីនៃតម្លៃដែលត្រូវលក្ខខណ្ឌ។',
    '`map` បំប្លែងគ្រប់តម្លៃ ចំនួនដដែល។',
    '`find` ឲ្យតម្លៃទីមួយ ឬ `undefined`។',
    'វិធីទាំងបីមិនប្ដូរបញ្ជីដើមទេ។',
  ],
  questions: [
    mc(
      '`[1, 5, 9].filter((n) => n > 4)` ឲ្យអ្វី?',
      [
        ['`[5, 9]`', true],
        ['`5`', false],
        ['`[1]`', false],
        ['`[false, true, true]`', false],
      ],
      '`filter` រក្សាទុកតម្លៃដែលចម្លើយ `true`។',
    ),
    mc(
      '`[1, 2, 3].map((n) => n * 10)` ឲ្យអ្វី?',
      [
        ['`[10, 20, 30]`', true],
        ['`60`', false],
        ['`[1, 2, 3, 10]`', false],
        ['`10`', false],
      ],
      '`map` បំប្លែងគ្រប់តម្លៃ។',
    ),
    mc(
      '`[4, 7, 8].find((n) => n > 5)` ឲ្យអ្វី?',
      [
        ['`7`', true],
        ['`[7, 8]`', false],
        ['`8`', false],
        ['`true`', false],
      ],
      '`find` ឲ្យតម្លៃទីមួយដែលត្រូវ។',
    ),
    mc(
      '`find` រកមិនឃើញ ឲ្យអ្វី?',
      [
        ['`undefined`', true],
        ['`[]`', false],
        ['`0`', false],
        ['`false`', false],
      ],
      'ពិនិត្យវាមុនប្រើលក្ខណៈ។',
    ),
    mc(
      'ចង់បានតែឈ្មោះរបស់សិស្សទាំងអស់ ពីបញ្ជីនៃវត្ថុ។ ប្រើអ្វី?',
      [
        ['`map`', true],
        ['`find`', false],
        ['`push`', false],
        ['`pop`', false],
      ],
      'វត្ថុនីមួយៗបំប្លែងទៅឈ្មោះមួយ។',
    ),
    mc(
      'បញ្ជីមាន 8 តម្លៃ។ ក្រោយ `map` បញ្ជីថ្មីមានប៉ុន្មាន?',
      [
        ['8', true],
        ['1', false],
        ['0', false],
        ['16', false],
      ],
      '`map` មិនប្ដូរចំនួនទេ។',
    ),
    trueFalse(
      '`filter` លុបតម្លៃចេញពីបញ្ជីដើម។',
      false,
      'វាបង្កើតបញ្ជីថ្មី។ បញ្ជីដើមនៅដដែល។',
    ),
    trueFalse(
      '`(x) => x + 1` ប្រគល់ `x + 1` ដោយមិនចាំបាច់សរសេរ `return`។',
      true,
      'ពេលគ្មាន `{ }` វាប្រគល់ដោយស្វ័យប្រវត្តិ។',
    ),
    trueFalse(
      'អាចហៅ `map` លើលទ្ធផលរបស់ `filter`។',
      true,
      '`filter` ឲ្យបញ្ជី ហើយ `map` ដំណើរការលើបញ្ជី។',
    ),
    fillBlank(
      'បំពេញសញ្ញាអនុគមន៍ខ្លី៖ `const add = (a, b) ____ a + b;`',
      ['=>'],
      '`=>` ញែកប៉ារ៉ាម៉ែត្រ និងចម្លើយ។',
    ),
  ],
});
