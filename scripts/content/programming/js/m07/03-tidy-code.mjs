import {
  code,
  fillBlank,
  lesson,
  mc,
  playJs,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_TIDY_CODE = lesson({
  title: 'កូដស្អាត ងាយអាន ងាយកែ',
  slug: 'js-tidy-code',
  minutes: 55,
  objectives: [
    'ដាក់ឈ្មោះ និងបំបែកអនុគមន៍ឲ្យច្បាស់។',
    'លុបកូដស្ទួន ហើយប្រើទិន្នន័យជំនួស `if` វែងៗ។',
    'កែកូដដោយសុវត្ថិភាព ដោយមានការពិនិត្យស្វ័យប្រវត្តិ។',
  ],
  body: `
## កូដសរសេរម្ដង អានច្រើនដង

បីខែទៀត អ្នកបើកកូដនេះ ហើយសួរថា «នរណាសរសេរអ្វីនេះ?»។ គឺអ្នកផ្ទាល់! កូដស្អាតជាសំបុត្រទៅ **ខ្លួនអ្នកនៅថ្ងៃអនាគត**។

### ឧទាហរណ៍៖ មុនរៀបចំ

${playJs(`
function f(a, b) {
  let x = 0;
  if (b === "s") {
    x = a * 200;
  } else if (b === "c") {
    x = a * 1000;
  }
  if (a >= 100) {
    x = x * 0.8;
  }
  return x;
}

console.log(f(100, "s"));
`)}

វាដំណើរការ។ តែ \`f\` ជាអ្វី? \`200\` មកពីណា? \`"s"\` មានន័យអ្វី?

### ឧទាហរណ៍៖ ក្រោយរៀបចំ

${playJs(`
const PAGE_PRICES = { blackWhite: 200, color: 1000 };
const BULK_PAGES = 100;
const BULK_DISCOUNT_PERCENT = 20;

function getPrintCost(pages, type) {
  const cost = pages * PAGE_PRICES[type];

  if (pages < BULK_PAGES) {
    return cost;
  }
  return (cost * (100 - BULK_DISCOUNT_PERCENT)) / 100;
}

console.log(getPrintCost(100, "blackWhite"));
`)}

លទ្ធផលដដែល 16000។ ឥឡូវកូដពន្យល់ខ្លួនឯង។ តោះមើលវិធីម្ដងមួយ។

## 1. ឈ្មោះដែលប្រាប់ន័យ

${table(
  ['ខ្សោយ', 'ល្អ', 'ហេតុអ្វី?'],
  [
    ['`x`', '`cost`', 'ប្រាប់ថាជាអ្វី'],
    ['`data`', '`students`', 'ពហុវចនៈ ដូច្នេះជាបញ្ជី'],
    ['`flag`', '`isOpen`', 'សំណួរ `true`/`false`'],
    ['`f`', '`getPrintCost`', 'កិរិយាសព្ទ ដូច្នេះជាអនុគមន៍'],
  ],
)}

## 2. លេខដែលមានឈ្មោះ

លេខ \`100\` នៅកណ្ដាលកូដជា «លេខអាថ៌កំបាំង»។ ដាក់វាក្នុង \`const\` នៅខាងលើ។ តម្លៃដែលមិនប្ដូរសោះ ច្រើនតែសរសេរ **អក្សរធំ** ដូចជា \`BULK_PAGES\`។

## 3. ទិន្នន័យជំនួស if វែង

\`PAGE_PRICES[type]\` ជារឿងថ្មី៖ ប្រើ \`[ ]\` ជាមួយវត្ថុ ពេលឈ្មោះលក្ខណៈនៅ **ក្នុងអថេរ**។

### ឧទាហរណ៍៖ តម្លៃតាមទំហំ

${playJs(`
const sizes = { small: 5000, medium: 7000, large: 9000 };

const choice = "medium";

console.log(sizes[choice]);
console.log(sizes.choice);
`)}

- \`sizes[choice]\` យកតម្លៃក្នុង \`choice\` សិន រួចរក \`sizes.medium\`។
- \`sizes.choice\` រកលក្ខណៈឈ្មោះ choice ផ្ទាល់ ដូច្នេះ \`undefined\`។

ចង់បន្ថែមទំហំថ្មី? បន្ថែមទិន្នន័យមួយ។ មិនប៉ះតក្កវិជ្ជាទេ។

## 4. អនុគមន៍មួយ ការងារមួយ

បើអ្នកពន្យល់អនុគមន៍ដោយប្រើពាក្យ «**ហើយ**» ច្រើនដង វាធ្វើច្រើនពេក៖ «វាអានទម្រង់ **ហើយ** គណនា **ហើយ** បង្ហាញ»។ បំបែកជាបី។

ជាពិសេស បំបែក **ការគណនា** ពី **ទំព័រ**។ \`getPrintCost\` មិនស្គាល់ទំព័រទេ ដូច្នេះប្រើ និងសាកបានគ្រប់ទីកន្លែង។

## 5. ចេញមុន ជំនួស if ជាន់ៗ

${code(
  `
// ពិបាកអាន៖ ចូលជ្រៅទៅៗ
function getMessage(user) {
  if (user) {
    if (user.isActive) {
      return "សួស្ដី " + user.name;
    } else {
      return "គណនីបិទ";
    }
  } else {
    return "សូមចូលគណនី";
  }
}

// ងាយអាន៖ ដោះស្រាយករណីពិសេសសិន
function getMessage(user) {
  if (!user) {
    return "សូមចូលគណនី";
  }
  if (!user.isActive) {
    return "គណនីបិទ";
  }
  return "សួស្ដី " + user.name;
}
`,
  'js',
)}

\`if (user)\` ពិតពេលមានវត្ថុ។ \`null\` និង \`undefined\` រាប់ថាមិនពិត។

## 6. កំណត់ចំណាំប្រាប់ «ហេតុអ្វី»

${code(
  `
// មិនល្អ៖ និយាយអ្វីដែលកូដប្រាប់ស្រាប់
total += 1000; // បន្ថែម 1000

// ល្អ៖ ប្រាប់មូលហេតុ
// ហាងយកថ្លៃថង់ 1000 រៀល ចាប់ពីខែមករា
total += BAG_PRICE;
`,
  'js',
)}

## 7. លុបអ្វីដែលមិនប្រើ

លុប \`console.log\` ចាស់ៗ អថេរមិនប្រើ និងកូដដែលដាក់ជាកំណត់ចំណាំ «ក្រែងត្រូវការ»។

ចំពោះដកឃ្លា និងចុះបន្ទាត់ ឲ្យម៉ាស៊ីនធ្វើ៖ ក្នុង Visual Studio Code ចុចកណ្ដុរស្ដាំ រួចជ្រើស **Format Document**។

## កែដោយមិនខូច

ការរៀបចំកូដដោយមិនប្ដូរលទ្ធផលហៅថា **refactoring**។ ធ្វើដូចម្ដេចដឹងថាមិនខូច? សរសេរការពិនិត្យតូចៗ **មុន** ចាប់ផ្ដើម៖

### ឧទាហរណ៍៖ អនុគមន៍ពិនិត្យ

${playJs(`
function getPrintCost(pages, pagePrice) {
  const cost = pages * pagePrice;
  if (pages < 100) {
    return cost;
  }
  return (cost * 80) / 100;
}

function check(name, actual, expected) {
  if (actual === expected) {
    console.log("✓", name);
  } else {
    console.error("✗", name, { actual, expected });
  }
}

check("មួយសន្លឹក", getPrintCost(1, 200), 200);
check("មុនព្រំដែន", getPrintCost(99, 200), 19800);
check("នៅព្រំដែន", getPrintCost(100, 200), 16000);
check("សូន្យ", getPrintCost(0, 200), 0);
`)}

ប្ដូរ \`<\` ទៅ \`<=\` ហើយដំណើរការ។ ការពិនិត្យ «នៅព្រំដែន» ចាប់កំហុសភ្លាម! អ្នកជំនាញហៅវាថា **test** ហើយកម្មវិធីធំៗមានរាប់ពាន់។

## កំហុសដែលជួបញឹកញាប់

- **រៀបចំ និងបន្ថែមមុខងារព្រមគ្នា** — ធ្វើម្ដងមួយ បើខូចដឹងថាមកពីណា។
- **កូដខ្លីបំផុតជាកូដល្អបំផុត** — ទេ។ កូដ **ច្បាស់** ល្អជាងកូដខ្លី។
- **រៀបចំមុនវាដំណើរការ** — ធ្វើឲ្យដំណើរការសិន រួចធ្វើឲ្យស្អាត។
- **\`sizes.choice\` ពេលចង់បាន \`sizes[choice]\`** — ឲ្យ \`undefined\`។
- **ចម្លងកូដដដែលបីកន្លែង** — បង្កើតអនុគមន៍។
`,
  task: `
កូដនេះត្រឹមត្រូវ តែរញ៉េរញ៉ៃ។ រៀបចំវា ដោយឲ្យការពិនិត្យទាំងបួននៅតែ ✓៖

1. ដាក់ឈ្មោះល្អឲ្យ \`p\`, \`a\`, \`t\` និង \`r\`។
2. ប្រើវត្ថុតម្លៃ ជំនួស \`if\` វែង។
3. ដាក់ឈ្មោះឲ្យលេខ \`5000\` និង \`10\`។

${playJs(`
function p(a, t) {
  let r = 0;
  if (t === "child") {
    r = 10000;
  } else if (t === "adult") {
    r = 20000;
  } else if (t === "senior") {
    r = 5000;
  }
  r = r * a;
  if (a >= 10) {
    r = r - 5000;
  }
  return r;
}

function check(name, actual, expected) {
  if (actual === expected) {
    console.log("✓", name);
  } else {
    console.error("✗", name, { actual, expected });
  }
}

check("ក្មេងម្នាក់", p(1, "child"), 10000);
check("មនុស្សចាស់ 2 នាក់", p(2, "senior"), 10000);
check("9 នាក់", p(9, "adult"), 180000);
check("10 នាក់", p(10, "adult"), 195000);
`)}

ដំណើរការការពិនិត្យ **ក្រោយរាល់ការកែតូចៗ**។
`,
  answer: `
${playJs(`
const TICKET_PRICES = { child: 10000, adult: 20000, senior: 5000 };
const GROUP_SIZE = 10;
const GROUP_DISCOUNT = 5000;

function getTicketTotal(people, type) {
  const total = people * TICKET_PRICES[type];

  if (people < GROUP_SIZE) {
    return total;
  }
  return total - GROUP_DISCOUNT;
}

function check(name, actual, expected) {
  if (actual === expected) {
    console.log("✓", name);
  } else {
    console.error("✗", name, { actual, expected });
  }
}

check("ក្មេងម្នាក់", getTicketTotal(1, "child"), 10000);
check("មនុស្សចាស់ 2 នាក់", getTicketTotal(2, "senior"), 10000);
check("9 នាក់", getTicketTotal(9, "adult"), 180000);
check("10 នាក់", getTicketTotal(10, "adult"), 195000);
`)}

ប្រយ័ត្ន៖ មាន \`5000\` ពីរកន្លែងដែលមានន័យ **ខុសគ្នា** (តម្លៃមនុស្សចាស់ និងការបញ្ចុះតម្លៃ)។ ដូច្នេះវាត្រូវការឈ្មោះពីរ។

**សម្រាប់គេហទំព័ររបស់អ្នក៖** បើក \`script.js\` របស់អ្នក ជ្រើសអនុគមន៍មួយ ហើយរៀបចំវាតាមបញ្ជីនេះ។
`,
  keyPoints: [
    'សរសេរឲ្យមនុស្សអាន មិនមែនតែកុំព្យូទ័រទេ។',
    'ដាក់ឈ្មោះច្បាស់ រួមទាំងលេខអាថ៌កំបាំង។',
    '`prices[type]` ជំនួស `if` វែងៗ។',
    'អនុគមន៍មួយ ការងារមួយ ហើយចេញមុនពេលអាច។',
    'សរសេរការពិនិត្យ មុនរៀបចំកូដ។',
  ],
  questions: [
    mc(
      'ឈ្មោះណាល្អជាងគេសម្រាប់បញ្ជីសិស្ស?',
      [
        ['`students`', true],
        ['`x`', false],
        ['`data2`', false],
        ['`theListThing`', false],
      ],
      'ពហុវចនៈ ហើយប្រាប់ថាជាអ្វី។',
    ),
    mc(
      '`const p = { a: 1, b: 2 }; const k = "b";` តើ `p[k]` ឲ្យអ្វី?',
      [
        ['`2`', true],
        ['`1`', false],
        ['`undefined`', false],
        ['`"b"`', false],
      ],
      'យកតម្លៃក្នុង `k` គឺ `"b"` រួចរក `p.b`។',
    ),
    mc(
      'កំណត់ចំណាំល្អប្រាប់អ្វី?',
      [
        ['ហេតុអ្វីកូដធ្វើបែបនេះ', true],
        ['អ្វីដែលកូដប្រាប់ស្រាប់', false],
        ['ឈ្មោះអថេរទាំងអស់', false],
        ['លេខបន្ទាត់', false],
      ],
      'កូដប្រាប់ថា «អ្វី» ហើយកំណត់ចំណាំប្រាប់ថា «ហេតុអ្វី»។',
    ),
    mc(
      'Refactoring ជាអ្វី?',
      [
        ['រៀបចំកូដ ដោយលទ្ធផលនៅដដែល', true],
        ['បន្ថែមមុខងារថ្មី', false],
        ['លុបកម្មវិធី', false],
        ['ប្ដូរភាសាកូដ', false],
      ],
      'ការពិនិត្យជួយបញ្ជាក់ថាលទ្ធផលមិនប្ដូរ។',
    ),
    mc(
      'អនុគមន៍មួយ «អានទម្រង់ ហើយគណនា ហើយបង្ហាញ»។ គួរធ្វើអ្វី?',
      [
        ['បំបែកជាអនុគមន៍បី', true],
        ['ដាក់ឈ្មោះវែងជាង', false],
        ['ចម្លងវាបីដង', false],
        ['លុបការគណនា', false],
      ],
      'អនុគមន៍មួយ ការងារមួយ។',
    ),
    mc(
      'ហេតុអ្វីដាក់ `100` ក្នុង `const BULK_PAGES`?',
      [
        ['ប្រាប់ន័យ ហើយកែតែមួយកន្លែង', true],
        ['ធ្វើឲ្យកូដលឿន', false],
        ['JavaScript ហាមលេខ', false],
        ['ដើម្បីលាក់លេខ', false],
      ],
      'លេខដែលគ្មានឈ្មោះជាអាថ៌កំបាំង។',
    ),
    trueFalse('កូដខ្លីជាង តែងតែល្អជាង។', false, 'កូដច្បាស់ល្អជាងកូដខ្លី។'),
    trueFalse(
      'គួររៀបចំកូដ និងបន្ថែមមុខងារថ្មីក្នុងពេលតែមួយ។',
      false,
      'ធ្វើម្ដងមួយ ដើម្បីដឹងថាអ្វីធ្វើឲ្យខូច។',
    ),
    trueFalse(
      'ការពិនិត្យស្វ័យប្រវត្តិគួររួមទាំងលេខនៅព្រំដែន។',
      true,
      'កំហុសច្រើនតែលាក់នៅទីនោះ។',
    ),
    fillBlank(
      'ឈ្មោះទំហំនៅក្នុងអថេរ `size`។ បំពេញដើម្បីយកតម្លៃ៖ `prices______`',
      ['[size]'],
      'ប្រើ `[ ]` ពេលឈ្មោះលក្ខណៈនៅក្នុងអថេរ។',
    ),
  ],
});
