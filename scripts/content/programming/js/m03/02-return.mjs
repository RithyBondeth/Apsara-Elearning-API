import {
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_RETURN = lesson({
  title: 'អនុគមន៍ដែលឲ្យចម្លើយ៖ return',
  slug: 'js-return',
  minutes: 45,
  objectives: [
    'ឲ្យអនុគមន៍ប្រគល់ចម្លើយដោយ `return`។',
    'បែងចែក `return` ពី `console.log`។',
    'ភ្ជាប់អនុគមន៍តូចៗជាមួយគ្នា។',
  ],
  body: `
## ម៉ាស៊ីនក្រឡុកទឹកផ្លែឈើ

ដាក់ស្វាយចូល ម៉ាស៊ីនធ្វើការ រួច **ប្រគល់** ទឹកស្វាយមកវិញ។ អ្នកអាចផឹកវា ដាក់ទូទឹកកក ឬលក់វា។

អនុគមន៍ក៏អាចប្រគល់តម្លៃមកវិញដែរ ដោយពាក្យ \`return\`។

### ឧទាហរណ៍៖ គណនាតម្លៃ

${playJs(`
function getTotal(price, quantity) {
  return price * quantity;
}

const books = getTotal(4000, 3);
const pens = getTotal(1000, 5);

console.log("សៀវភៅ", books);
console.log("សរុប", books + pens);
`)}

អាន \`const books = getTotal(4000, 3);\` ថា៖

1. ផ្ញើ 4000 និង 3 ចូល។
2. អនុគមន៍គណនា 12000។
3. \`return\` ប្រគល់ 12000 មកវិញ **ត្រង់កន្លែងដែលយើងហៅ**។
4. តម្លៃនោះចូលក្នុង \`books\`។

## return ខុសពី console.log

នេះជាកន្លែងដែលអ្នករៀនច្រឡំច្រើនជាងគេ៖

${table(
  ['', '`console.log(5)`', '`return 5`'],
  [
    ['ធ្វើអ្វី?', 'បង្ហាញឲ្យ **មនុស្ស** មើល', 'ប្រគល់ឲ្យ **កូដ** ប្រើ'],
    ['យកទៅគណនាបន្តបានទេ?', 'មិនបាន', 'បាន'],
    ['បញ្ចប់អនុគមន៍ទេ?', 'ទេ', 'បញ្ចប់ភ្លាម'],
  ],
)}

### ឧទាហរណ៍៖ បង្ហាញ ឬប្រគល់?

${playJs(`
function showDouble(n) {
  console.log(n * 2);
}

function getDouble(n) {
  return n * 2;
}

const a = showDouble(5);
const b = getDouble(5);

console.log("a =", a);
console.log("b =", b);
`)}

\`showDouble\` បង្ហាញ 10 លើអេក្រង់ តែវាមិនប្រគល់អ្វីទេ ដូច្នេះ \`a\` គឺ \`undefined\`។ \`b\` មាន 10 ពិតប្រាកដ។

បើឃើញ \`undefined\` ដែលមិនរំពឹងទុក សួរខ្លួនឯង៖ «ខ្ញុំភ្លេច \`return\` ឬទេ?»

## return បញ្ចប់អនុគមន៍

កូដក្រោយ \`return\` មិនដំណើរការទេ។ យើងប្រើវាដើម្បីចេញមុន៖

### ឧទាហរណ៍៖ តម្លៃតាមអាយុ

${playJs(`
function getPrice(age) {
  if (age < 5) {
    return 0;
  }

  if (age < 18) {
    return 10000;
  }

  return 20000;
}

console.log(getPrice(3));
console.log(getPrice(14));
console.log(getPrice(30));
`)}

មិនត្រូវការ \`else\` ទេ។ បើអាយុ 3 អនុគមន៍ចេញនៅ \`return 0\` ហើយមិនទៅដល់បន្ទាត់ក្រោម។

## ប្រគល់ true ឬ false

ការប្រៀបធៀបជាតម្លៃស្រាប់ ដូច្នេះប្រគល់វាផ្ទាល់៖

### ឧទាហរណ៍៖ លេខគូ

${playJs(`
function isEven(n) {
  return n % 2 === 0;
}

if (isEven(8)) {
  console.log("8 ជាលេខគូ");
}

console.log(isEven(7));
`)}

លេខគូចែកនឹង 2 មិនសល់។ ឈ្មោះចាប់ផ្ដើមដោយ \`is\` ធ្វើឲ្យ \`if (isEven(8))\` អានដូចប្រយោគ។

## អនុគមន៍ហៅអនុគមន៍

### ឧទាហរណ៍៖ ពីតូចទៅធំ

${playJs(`
function getTotal(price, quantity) {
  return price * quantity;
}

function addDelivery(total) {
  if (total >= 50000) {
    return total;
  }
  return total + 6000;
}

const total = getTotal(8000, 3);
console.log(addDelivery(total));
console.log(addDelivery(getTotal(8000, 10)));
`)}

បន្ទាត់ចុងក្រោយ៖ កុំព្យូទ័រធ្វើ **ខាងក្នុងសិន** ដូចវង់ក្រចកក្នុងគណិតវិទ្យា។ \`getTotal\` ឲ្យ 80000 រួចលេខនោះចូលក្នុង \`addDelivery\`។

អនុគមន៍នីមួយៗតូច ហើយសាកដាច់ពីគ្នាបាន។ បើចម្លើយខុស អ្នករកឃើញលឿនថាមួយណាខុស។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`return\`** — អ្នកទទួល \`undefined\` ឬ \`NaN\` ពេលគណនាបន្ត។
- **ហៅតែមិនរក្សាទុក** — \`getTotal(4000, 3);\` តែឯង បាត់ចម្លើយ។ ដាក់ក្នុងអថេរ ឬ \`console.log\`។
- **ចុះបន្ទាត់ក្រោយ \`return\`** — JavaScript បិទបន្ទាត់ភ្លាម ហើយប្រគល់ \`undefined\`។ សរសេរតម្លៃលើបន្ទាត់ដដែល។
- **\`return\` ក្រៅអនុគមន៍** — \`SyntaxError: Illegal return statement\`។
- **សរសេរកូដក្រោយ \`return\`** — វាមិនដំណើរការសោះ។
`,
  task: `
បង្កើតអនុគមន៍បី៖

1. \`getAverage(a, b, c)\` ប្រគល់មធ្យមភាគនៃពិន្ទុបី។
2. \`hasPassed(average)\` ប្រគល់ \`true\` បើមធ្យមភាគចាប់ពី 50 ឡើងទៅ។
3. \`getMessage(name, average)\` ប្រគល់អក្សរ \`សុខា៖ ជាប់\` ឬ \`សុខា៖ ធ្លាក់\` ដោយប្រើ \`hasPassed\`។

អនុគមន៍ទាំងបី **មិនត្រូវ** មាន \`console.log\` ខាងក្នុងទេ។

${playJs(`
// បង្កើតអនុគមន៍នៅទីនេះ


// រួចសាក៖
// console.log(getMessage("សុខា", getAverage(60, 45, 75)));
`)}
`,
  answer: `
${playJs(`
function getAverage(a, b, c) {
  return (a + b + c) / 3;
}

function hasPassed(average) {
  return average >= 50;
}

function getMessage(name, average) {
  if (hasPassed(average)) {
    return \`\${name}៖ ជាប់\`;
  }
  return \`\${name}៖ ធ្លាក់\`;
}

console.log(getMessage("សុខា", getAverage(60, 45, 75)));
console.log(getMessage("ដារ៉ា", getAverage(40, 50, 45)));
console.log(getMessage("ម៉ាលី", getAverage(50, 50, 50)));
`)}

កុំភ្លេច \`( )\` ជុំវិញ \`a + b + c\`។ ម៉ាលីបាន 50 គត់ ដើម្បីសាកព្រំដែន។
`,
  keyPoints: [
    '`return` ប្រគល់តម្លៃទៅកន្លែងដែលហៅ។',
    '`console.log` សម្រាប់មនុស្សមើល មិនប្រគល់តម្លៃទេ។',
    '`return` បញ្ចប់អនុគមន៍ភ្លាម។',
    'អនុគមន៍គ្មាន `return` ឲ្យ `undefined`។',
    'អនុគមន៍តូចៗភ្ជាប់គ្នាបាន ហើយងាយសាក។',
  ],
  questions: [
    mc(
      '`function f(n) { return n + 1; } const x = f(4);` តើ `x` ស្មើអ្វី?',
      [
        ['5', true],
        ['4', false],
        ['`undefined`', false],
        ['`"41"`', false],
      ],
      '`return` ប្រគល់ 4 + 1។',
    ),
    mc(
      '`function f(n) { console.log(n); } const x = f(4);` តើ `x` ស្មើអ្វី?',
      [
        ['`undefined`', true],
        ['4', false],
        ['0', false],
        ['`"4"`', false],
      ],
      'អនុគមន៍នេះបង្ហាញ 4 តែមិនប្រគល់អ្វីទេ។',
    ),
    mc(
      'កូដក្រោយ `return` ក្នុងផ្លូវតែមួយ ធ្វើអ្វី?',
      [
        ['មិនដំណើរការ', true],
        ['ដំណើរការមុន', false],
        ['ដំណើរការពីរដង', false],
        ['លុប `return`', false],
      ],
      '`return` បញ្ចប់អនុគមន៍ភ្លាម។',
    ),
    mc(
      '`function g(a) { if (a > 10) { return "ធំ"; } return "តូច"; }` តើ `g(10)` ឲ្យអ្វី?',
      [
        ['`"តូច"`', true],
        ['`"ធំ"`', false],
        ['`undefined`', false],
        ['ទាំងពីរ', false],
      ],
      '10 មិនធំជាង 10 ទេ ដូច្នេះវាទៅ `return` ទីពីរ។',
    ),
    mc(
      '`double` ប្រគល់លេខគុណ 2។ `double(double(3))` ឲ្យអ្វី?',
      [
        ['12', true],
        ['6', false],
        ['9', false],
        ['33', false],
      ],
      'ខាងក្នុងសិន៖ 6 រួច 6 គុណ 2។',
    ),
    mc(
      'អនុគមន៍ណាពិនិត្យថា `n` ជាលេខគូ?',
      [
        ['`return n % 2 === 0;`', true],
        ['`return n / 2 === 0;`', false],
        ['`return n = 2;`', false],
        ['`console.log(n % 2);`', false],
      ],
      'លេខគូចែកនឹង 2 មិនសល់។',
    ),
    trueFalse(
      '`return` និង `console.log` ធ្វើការដូចគ្នា។',
      false,
      'មួយប្រគល់ឲ្យកូដ មួយបង្ហាញឲ្យមនុស្ស។',
    ),
    trueFalse(
      'អនុគមន៍អាចប្រគល់ `true` ឬ `false`។',
      true,
      'ឧទាហរណ៍៖ `return age >= 18;`។',
    ),
    trueFalse(
      'អនុគមន៍មួយអាចហៅអនុគមន៍ផ្សេងទៀត។',
      true,
      'យើងសង់កម្មវិធីធំពីអនុគមន៍តូចៗ។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីប្រគល់ចម្លើយ៖ `function add(a, b) { ______ a + b; }`',
      ['return'],
      '`return` ប្រគល់ផលបូកទៅកន្លែងដែលហៅ។',
    ),
  ],
});
