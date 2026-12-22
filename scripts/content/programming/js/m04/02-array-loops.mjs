import {
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_ARRAY_LOOPS = lesson({
  title: 'ដើរកាត់បញ្ជី៖ for...of',
  slug: 'js-array-loops',
  minutes: 45,
  objectives: [
    'ដើរកាត់គ្រប់តម្លៃក្នុងបញ្ជីដោយ `for...of`។',
    'រកផលបូក មធ្យមភាគ និងតម្លៃធំជាងគេ។',
    'បង្កើតបញ្ជីថ្មីពីបញ្ជីចាស់។',
  ],
  body: `
## ម្ដងមួយថត

គ្រូហៅឈ្មោះសិស្សពីបញ្ជី ម្ដងម្នាក់ រហូតចប់។ កុំព្យូទ័រធ្វើដូចគ្នាដោយ \`for...of\`៖

### ឧទាហរណ៍៖ ហៅឈ្មោះ

${playJs(`
const students = ["សុខា", "ម៉ាលី", "ដារ៉ា"];

for (const student of students) {
  console.log(\`\${student} មកហើយ\`);
}
`)}

អានថា៖ «សម្រាប់ \`student\` នីមួយៗក្នុង \`students\`»។

- ជុំទី 1 \`student\` គឺ \`"សុខា"\` ជុំទី 2 \`"ម៉ាលី"\` ជុំទី 3 \`"ដារ៉ា"\`។
- បន្ថែមឈ្មោះទីបួនក្នុងបញ្ជី។ មិនចាំបាច់កែរង្វិលជុំទេ!
- ដាក់ឈ្មោះបញ្ជីជា **ពហុវចនៈ** (\`students\`) និងតម្លៃជា **ឯកវចនៈ** (\`student\`)។

## ពេលត្រូវការលេខរៀង

\`for...of\` មិនប្រាប់លេខទេ។ បើត្រូវការលេខ ប្រើ \`for\` ធម្មតា៖

### ឧទាហរណ៍៖ បញ្ជីមានលេខ

${playJs(`
const steps = ["ដាំទឹក", "ដាក់មី", "រង់ចាំ 3 នាទី"];

for (let i = 0; i < steps.length; i++) {
  console.log(\`\${i + 1}. \${steps[i]}\`);
}
`)}

ចាប់ពី **0** ហើយប្រើ \`<\` មិនមែន \`<=\`។ មនុស្សរាប់ពី 1 ដូច្នេះបង្ហាញ \`i + 1\`។

${table(
  ['ត្រូវការអ្វី?', 'ប្រើ'],
  [
    ['តែតម្លៃ', '`for (const x of list)`'],
    ['តម្លៃ និងលេខរៀង', '`for (let i = 0; i < list.length; i++)`'],
  ],
)}

## ផលបូក និងមធ្យមភាគ

លំនាំប្រអប់សរុបពីជំពូកទី 3 ត្រឡប់មកវិញ៖

### ឧទាហរណ៍៖ មធ្យមភាគពិន្ទុ

${playJs(`
const scores = [70, 85, 90, 55];

let total = 0;
for (const score of scores) {
  total += score;
}

console.log("សរុប", total);
console.log("មធ្យមភាគ", total / scores.length);
`)}

ចែកនឹង \`scores.length\` មិនមែនលេខ 4 ទេ។ ដូច្នេះវាត្រឹមត្រូវសម្រាប់បញ្ជីវែងណាក៏បាន។

## តម្លៃធំជាងគេ

តើអ្នករកកូនឈើវែងជាងគេដោយរបៀបណា? កាន់មួយ រួចប្រៀបធៀបជាមួយបន្ទាប់។ បើវែងជាង ប្ដូរ៖

### ឧទាហរណ៍៖ ថ្ងៃក្ដៅជាងគេ

${playJs(`
const temperatures = [31, 34, 29, 37, 33];

let highest = temperatures[0];
for (const temperature of temperatures) {
  if (temperature > highest) {
    highest = temperature;
  }
}

console.log("ក្ដៅជាងគេ", highest);
`)}

ចាប់ផ្ដើមពី **តម្លៃទីមួយ** មិនមែន 0 ទេ។ បើគ្រប់លេខតូចជាង 0 ដូចជា សីតុណ្ហភាពនៅប្រទេសត្រជាក់ 0 នឹងឈ្នះដោយខុស!

## បង្កើតបញ្ជីថ្មី

ចាប់ផ្ដើមពីបញ្ជីទទេ រួច \`push\` តែអ្វីដែលត្រូវការ៖

### ឧទាហរណ៍៖ ពិន្ទុដែលជាប់

${playJs(`
const scores = [70, 45, 90, 38, 50];
const passed = [];

for (const score of scores) {
  if (score >= 50) {
    passed.push(score);
  }
}

console.log(passed);
console.log(\`\${passed.length} នាក់ជាប់\`);
console.log(scores);
`)}

បញ្ជីដើមនៅដដែល។ នៅមេរៀនទី 5 អ្នកនឹងរៀនវិធីខ្លីជាងនេះ។

## កំហុសដែលជួបញឹកញាប់

- **\`i <= list.length\`** — ជុំលើសមួយ ឲ្យ \`undefined\`។ ប្រើ \`<\`។
- **\`for (const x in list)\`** — \`in\` ឲ្យលេខរៀងជាអក្សរ មិនមែនតម្លៃ។ ប្រើ \`of\`។
- **ចែកនឹងចំនួនថេរ** — ប្រើ \`list.length\`។
- **មធ្យមភាគនៃបញ្ជីទទេ** — \`0 / 0\` ឲ្យ \`NaN\`។ ពិនិត្យ \`list.length === 0\` សិន។
- **\`push\` ចូលបញ្ជីដែលកំពុងដើរកាត់** — រង្វិលជុំមិនចេះចប់។ ប្រើបញ្ជីថ្មី។
`,
  task: `
ហាងមួយកត់ចំនួននំដែលលក់បានក្នុង 7 ថ្ងៃ។ សរសេរ **អនុគមន៍** ពីរ៖

1. \`getTotal(list)\` ប្រគល់ផលបូក។
2. \`getLowest(list)\` ប្រគល់តម្លៃ **តូចជាងគេ**។

រួចបង្ហាញសរុប មធ្យមភាគ (បង្គត់) តម្លៃតូចជាងគេ និងចំនួនថ្ងៃដែលលក់បានចាប់ពី 30 ឡើងទៅ។

${playJs(`
const sales = [24, 31, 18, 40, 35, 52, 29];
`)}

ចម្លើយ៖ 229, 33, 18 និង 4 ថ្ងៃ។
`,
  answer: `
${playJs(`
const sales = [24, 31, 18, 40, 35, 52, 29];

function getTotal(list) {
  let total = 0;
  for (const item of list) {
    total += item;
  }
  return total;
}

function getLowest(list) {
  let lowest = list[0];
  for (const item of list) {
    if (item < lowest) {
      lowest = item;
    }
  }
  return lowest;
}

let goodDays = 0;
for (const sale of sales) {
  if (sale >= 30) {
    goodDays++;
  }
}

const total = getTotal(sales);
console.log("សរុប", total);
console.log("មធ្យមភាគ", Math.round(total / sales.length));
console.log("តូចជាងគេ", getLowest(sales));
console.log("ថ្ងៃលក់ដាច់", goodDays);
`)}

អនុគមន៍ទាំងពីរប្រើបានជាមួយបញ្ជីលេខណាក៏បាន។
`,
  keyPoints: [
    '`for...of` ដើរកាត់តម្លៃម្ដងមួយ។',
    'បើត្រូវការលេខរៀង ប្រើ `for` ជាមួយ `i < list.length`។',
    'មធ្យមភាគ = ផលបូកចែកនឹង `list.length`។',
    'រកតម្លៃធំជាងគេ ដោយចាប់ពីតម្លៃទីមួយ។',
    'បង្កើតបញ្ជីថ្មីដោយ `[]` និង `push`។',
  ],
  questions: [
    mc(
      'ក្នុង `for (const fruit of fruits)` តើ `fruit` ជាអ្វី?',
      [
        ['តម្លៃមួយពីបញ្ជី រាល់ជុំ', true],
        ['បញ្ជីទាំងមូល', false],
        ['លេខរៀង', false],
        ['ចំនួនតម្លៃ', false],
      ],
      'វាប្ដូរទៅតម្លៃបន្ទាប់រាល់ជុំ។',
    ),
    mc(
      'បញ្ជីមាន 6 តម្លៃ។ `for...of` ដំណើរការប៉ុន្មានជុំ?',
      [
        ['6', true],
        ['5', false],
        ['7', false],
        ['1', false],
      ],
      'មួយជុំសម្រាប់មួយតម្លៃ។',
    ),
    mc(
      'លក្ខខណ្ឌណាត្រឹមត្រូវ ពេលដើរកាត់បញ្ជីចាប់ពី `i = 0`?',
      [
        ['`i < list.length`', true],
        ['`i <= list.length`', false],
        ['`i > list.length`', false],
        ['`i === list.length`', false],
      ],
      'លេខរៀងចុងក្រោយគឺ `list.length - 1`។',
    ),
    mc(
      '`let t = 0; for (const n of [5, 10, 1]) { t += n; }` តើ `t` ស្មើប៉ុន្មាន?',
      [
        ['16', true],
        ['3', false],
        ['1', false],
        ['`"5101"`', false],
      ],
      '5 + 10 + 1 = 16។',
    ),
    mc(
      'រកតម្លៃធំជាងគេ គួរចាប់ផ្ដើម `highest` ពីអ្វី?',
      [
        ['`list[0]`', true],
        ['`0`', false],
        ['`list.length`', false],
        ['`"ធំ"`', false],
      ],
      'បើចាប់ពី 0 បញ្ជីដែលមានតែលេខអវិជ្ជមានឲ្យចម្លើយខុស។',
    ),
    mc(
      'បង្ហាញលេខរៀងឲ្យមនុស្សអានចាប់ពី 1 ត្រូវប្រើអ្វី?',
      [
        ['`i + 1`', true],
        ['`i - 1`', false],
        ['`i * 1`', false],
        ['`list[i]`', false],
      ],
      '`i` ចាប់ពី 0 តែមនុស្សរាប់ពី 1។',
    ),
    trueFalse(
      '`for...of` ប្រាប់លេខរៀងដោយស្វ័យប្រវត្តិ។',
      false,
      'វាឲ្យតែតម្លៃ។',
    ),
    trueFalse(
      'បើបន្ថែមតម្លៃក្នុងបញ្ជី មិនចាំបាច់កែ `for...of` ទេ។',
      true,
      'វាដើរកាត់គ្រប់តម្លៃ ទោះមានប៉ុន្មាន។',
    ),
    trueFalse(
      '`for (const x in list)` និង `for (const x of list)` ឲ្យលទ្ធផលដូចគ្នា។',
      false,
      '`in` ឲ្យលេខរៀង។ `of` ឲ្យតម្លៃ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `for (const name ____ names) { }`',
      ['of'],
      '`of` ដើរកាត់តម្លៃក្នុងបញ្ជី។',
    ),
  ],
});
