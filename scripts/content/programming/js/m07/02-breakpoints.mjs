import {
  code,
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_BREAKPOINTS = lesson({
  title: 'ផ្អាកកូដ៖ Breakpoint',
  slug: 'js-breakpoints',
  minutes: 45,
  objectives: [
    'ដាក់ breakpoint ក្នុង browser ដើម្បីផ្អាកកូដ។',
    'ដើរម្ដងមួយបន្ទាត់ ហើយមើលតម្លៃអថេរ។',
    'ជ្រើសរើសរវាង breakpoint និង `console.log`។',
  ],
  body: `
## មើលវីដេអូយឺតៗ

អាជ្ញាកណ្ដាលបាល់ទាត់មើលវីដេអូឡើងវិញ៖ ផ្អាក ទៅមុខម្ដងមួយរូប រួចឃើញច្បាស់។ **Breakpoint** ធ្វើដូចគ្នាជាមួយកូដ៖ វាផ្អាកកូដនៅបន្ទាត់មួយ ហើយអ្នកមើលតម្លៃទាំងអស់នៅពេលនោះ។

> មេរៀននេះត្រូវការ **កុំព្យូទ័រ** និងឯកសារក្នុង folder របស់អ្នក។ បើអ្នកប្រើទូរស័ព្ទ សូមអានវាសិន ហើយប្រើផ្នែក «ដោយគ្មាន breakpoint» ខាងក្រោម។

## រៀបចំឯកសារសាក

បង្កើត folder ថ្មី ដាក់ឯកសារពីរ៖

${code(`
<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <title>សាក breakpoint</title>
  <script src="script.js" defer></script>
</head>
<body>
  <h1>សាក breakpoint</h1>
</body>
</html>
`)}

${code(
  `
const prices = [3000, 5000, 2000];

function getTotal(list) {
  let total = 0;
  for (const price of list) {
    total += price;
  }
  return total;
}

const total = getTotal(prices);
console.log("សរុប", total);
`,
  'js',
)}

ទីមួយជា \`index.html\` ទីពីរជា \`script.js\`។

## ដាក់ breakpoint

ក្នុង Chrome ឬ Edge៖

1. បើក \`index.html\` រួចចុច \`F12\` (Mac៖ \`Cmd\` + \`Option\` + \`I\`)។
2. ជ្រើសផ្ទាំង **Sources**។ ក្នុង Firefox វាឈ្មោះ **Debugger**។
3. ចុច \`script.js\` ក្នុងបញ្ជីឯកសារខាងឆ្វេង។
4. ចុចលើ **លេខបន្ទាត់ 6** (\`total += price;\`)។ សញ្ញាពណ៌លេចឡើង៖ នោះជា breakpoint។
5. ផ្ទុកទំព័រឡើងវិញ។

កូដផ្អាក **មុន** បន្ទាត់ទី 6 ដំណើរការ ហើយបន្ទាត់នោះភ្លឺ។

## មើលខាងក្នុង

ពេលផ្អាក៖

- ដាក់កណ្ដុរលើ \`price\` ឬ \`total\` ដើម្បីឃើញតម្លៃ។
- ផ្ទាំង **Scope** បង្ហាញអថេរទាំងអស់។
- ក្នុង **Console** វាយ \`total + price\` ដើម្បីសាកគណនា។

${table(
  ['ប៊ូតុង', 'គ្រាប់ចុច', 'ធ្វើអ្វី?'],
  [
    ['Resume', '`F8`', 'បន្ត រហូតដល់ breakpoint បន្ទាប់'],
    ['Step over', '`F10`', 'ទៅបន្ទាត់បន្ទាប់'],
    ['Step into', '`F11`', 'ចូលក្នុងអនុគមន៍ដែលកំពុងហៅ'],
    ['Step out', '`Shift` + `F11`', 'ដំណើរការឲ្យចប់អនុគមន៍នេះ'],
  ],
)}

លើកុំព្យូទ័រខ្លះ ត្រូវចុច \`Fn\` ជាមួយគ្រាប់ទាំងនេះ ឬចុចប៊ូតុងដោយកណ្ដុរ។

### ឧទាហរណ៍៖ អ្វីដែលអ្នកនឹងឃើញ

រាល់ពេលចុច **Resume** កូដផ្អាកម្ដងទៀតនៅជុំបន្ទាប់៖

${table(
  ['ផ្អាកលើកទី', '`price`', '`total` (មុនបូក)'],
  [
    ['1', '3000', '0'],
    ['2', '5000', '3000'],
    ['3', '2000', '8000'],
  ],
)}

ចុច Resume ម្ដងទៀត ហើយ console បង្ហាញ \`សរុប 10000\`។ អ្នកទើបឃើញរង្វិលជុំធ្វើការពីខាងក្នុង!

ដើម្បីលុប breakpoint ចុចលើលេខបន្ទាត់ម្ដងទៀត។

## ផ្អាកពីក្នុងកូដ៖ debugger

សរសេរពាក្យ \`debugger;\` ក្នុងកូដ ហើយវាផ្អាកនៅទីនោះ **បើ** ឧបករណ៍អ្នកអភិវឌ្ឍន៍បើក៖

${code(
  `
for (const price of list) {
  debugger;
  total += price;
}
`,
  'js',
)}

កុំភ្លេចលុបវា មុនឲ្យអ្នកដទៃប្រើ។

## Breakpoint មានលក្ខខណ្ឌ

បើរង្វិលជុំមាន 1000 ជុំ អ្នកមិនចង់ចុច Resume 1000 ដងទេ។ ចុចកណ្ដុរស្ដាំលើលេខបន្ទាត់ ជ្រើស **Add conditional breakpoint** រួចវាយ៖

${code('price > 4000', 'js')}

កូដផ្អាកតែពេលលក្ខខណ្ឌពិត។

## ដោយគ្មាន breakpoint

នៅលើទូរស័ព្ទ ឬក្នុងកន្លែងសរសេរកូដនេះ យើងបង្ហាញរឿងដដែលដោយ \`console.log\`៖

### ឧទាហរណ៍៖ កំណត់ហេតុរាល់ជុំ

${playJs(`
const prices = [3000, 5000, 2000];

let total = 0;
for (const price of prices) {
  console.log("មុន", { price, total });
  total += price;
}

console.log("សរុប", total);
`)}

${table(
  ['ពេល', 'ប្រើ'],
  [
    ['ចង់ដឹងតម្លៃមួយ ឬពីរ', '`console.log`'],
    ['ចង់មើលអថេរច្រើន ឬមិនដឹងថាត្រូវមើលអ្វី', 'Breakpoint'],
    ['កំហុសកើតពេលចុច ឬវាយលឿនៗ', '`console.log` ព្រោះការផ្អាករំខាន'],
    ['ចង់យល់កូដរបស់អ្នកដទៃ', 'Breakpoint ហើយដើរម្ដងមួយបន្ទាត់'],
  ],
)}

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេចផ្ទុកទំព័រឡើងវិញ** — កូដដំណើរការរួចហើយ មុនអ្នកដាក់ breakpoint។
- **ទំព័រ «គាំង»** — ប្រហែលវាកំពុងផ្អាក។ ចុច Resume (\`F8\`)។
- **គិតថាបន្ទាត់ភ្លឺបានដំណើរការហើយ** — វា **មិនទាន់** ដំណើរការទេ។
- **ចុច Step into ចូលកូដដែលមិនស្គាល់** — ចុច Step out ដើម្បីចេញ។
- **ភ្លេច \`debugger;\` ក្នុងកូដ** — ស្វែងរក និងលុបវាចេញ។
`,
  task: `
កូដនេះរកពិន្ទុខ្ពស់ជាងគេ តែចម្លើយខុស។

1. បើមានកុំព្យូទ័រ៖ ចម្លងវាទៅ \`script.js\` របស់អ្នក ដាក់ breakpoint លើបន្ទាត់ \`if\` ហើយមើល \`score\` និង \`highest\` រាល់ជុំ។
2. បើគ្មាន៖ បន្ថែម \`console.log({ score, highest })\` មុន \`if\`។
3. ជុំណាដែល \`highest\` ប្ដូរខុស? កែវា។

${playJs(`
const scores = [72, 95, 88, 60];

let highest = scores[0];
for (const score of scores) {
  if (score < highest) {
    highest = score;
  }
}

console.log("ខ្ពស់ជាងគេ", highest);
`)}

ចម្លើយត្រូវជា 95។
`,
  answer: `
${playJs(`
const scores = [72, 95, 88, 60];

let highest = scores[0];
for (const score of scores) {
  console.log({ score, highest });
  if (score > highest) {
    highest = score;
  }
}

console.log("ខ្ពស់ជាងគេ", highest);
`)}

ក្នុងកូដចាស់ ជុំទីពីរមាន \`score\` 95 និង \`highest\` 72 តែ \`highest\` មិនប្ដូរ។ នៅជុំទី 4 វាប្ដូរទៅ 60! សញ្ញា \`<\` ត្រូវជា \`>\`។ ពេលកែរួច លុប \`console.log\` ក្នុងរង្វិលជុំ។
`,
  keyPoints: [
    'Breakpoint ផ្អាកកូដ មុនបន្ទាត់នោះដំណើរការ។',
    'ដាក់វាក្នុងផ្ទាំង Sources រួចផ្ទុកទំព័រឡើងវិញ។',
    'Step over (`F10`) ទៅបន្ទាត់បន្ទាប់។ Resume (`F8`) បន្ត។',
    'ផ្ទាំង Scope បង្ហាញតម្លៃអថេរ។',
    'លុប `debugger;` មុនផ្សាយ។',
  ],
  questions: [
    mc(
      'Breakpoint ធ្វើអ្វី?',
      [
        ['ផ្អាកកូដនៅបន្ទាត់មួយ', true],
        ['លុបបន្ទាត់មួយ', false],
        ['កែកំហុសដោយស្វ័យប្រវត្តិ', false],
        ['ធ្វើឲ្យកូដលឿន', false],
      ],
      'បន្ទាប់មក អ្នកមើលតម្លៃអថេរ។',
    ),
    mc(
      'ក្នុង Chrome ដាក់ breakpoint ក្នុងផ្ទាំងណា?',
      [
        ['Sources', true],
        ['Elements', false],
        ['Network', false],
        ['Console', false],
      ],
      'ចុចលើលេខបន្ទាត់។ ក្នុង Firefox ផ្ទាំងឈ្មោះ Debugger។',
    ),
    mc(
      'កូដផ្អាកនៅបន្ទាត់ 6 ដែលភ្លឺ។ បន្ទាត់ 6 ស្ថានភាពអ្វី?',
      [
        ['មិនទាន់ដំណើរការ', true],
        ['ដំណើរការរួច', false],
        ['មានកំហុស', false],
        ['ត្រូវបានលុប', false],
      ],
      'វាផ្អាកមុនបន្ទាត់នោះ។',
    ),
    mc(
      'ប៊ូតុងណាទៅបន្ទាត់បន្ទាប់ម្ដងមួយ?',
      [
        ['Step over', true],
        ['Resume', false],
        ['Reload', false],
        ['Clear', false],
      ],
      'គ្រាប់ចុច `F10`។',
    ),
    mc(
      'ដាក់ breakpoint ហើយ តែកូដមិនផ្អាក។ គួរធ្វើអ្វីមុន?',
      [
        ['ផ្ទុកទំព័រឡើងវិញ', true],
        ['លុប `script.js`', false],
        ['ប្ដូរពណ៌', false],
        ['ដំឡើង browser ថ្មី', false],
      ],
      'កូដបានដំណើរការរួច មុនអ្នកដាក់វា។',
    ),
    mc(
      'រង្វិលជុំមាន 1000 ជុំ ហើយចង់ផ្អាកតែពេល `price` ធំជាង 4000។ ប្រើអ្វី?',
      [
        ['Conditional breakpoint', true],
        ['ចុច Resume 1000 ដង', false],
        ['`alert` រាល់ជុំ', false],
        ['លុបរង្វិលជុំ', false],
      ],
      'វាផ្អាកតែពេលលក្ខខណ្ឌពិត។',
    ),
    trueFalse(
      '`debugger;` ផ្អាកកូដ តែពេលឧបករណ៍អ្នកអភិវឌ្ឍន៍បើក។',
      true,
      'លុបវាមុនផ្សាយ។',
    ),
    trueFalse(
      'ពេលផ្អាក អ្នកអាចមើលតម្លៃអថេរ។',
      true,
      'មើលក្នុង Scope ឬដាក់កណ្ដុរលើឈ្មោះ។',
    ),
    trueFalse(
      '`console.log` គ្មានប្រយោជន៍ទេ បើចេះ breakpoint។',
      false,
      'សម្រាប់តម្លៃមួយ ឬពីរ វាលឿនជាង។',
    ),
    fillBlank(
      'បំពេញពាក្យដែលផ្អាកកូដពីក្នុង `script.js`៖ `________;`',
      ['debugger'],
      '`debugger;` ធ្វើដូច breakpoint។',
    ),
  ],
});
