import {
  fillBlank,
  lesson,
  mc,
  playJs,
  playPage,
  table,
  trueFalse,
} from '../helpers.mjs';

export const JS_LOCAL_STORAGE = lesson({
  title: 'ចងចាំទិន្នន័យ៖ localStorage',
  slug: 'js-local-storage',
  minutes: 55,
  objectives: [
    'រក្សាទុក និងអានអក្សរពី `localStorage`។',
    'រក្សាទុកបញ្ជី និងវត្ថុដោយ JSON។',
    'ដឹងថាអ្វីមិនគួររក្សាទុកទីនេះ។',
  ],
  body: `
## អថេរភ្លេច

បញ្ជីទិញឥវ៉ាន់របស់យើងដំណើរការល្អ។ តែផ្ទុកទំព័រឡើងវិញ ហើយវាបាត់អស់! អថេររស់នៅតែពេលទំព័របើក។

\`localStorage\` ជា **សៀវភៅកត់ត្រា** ក្នុង browser។ បិទទំព័រ ឬបិទកុំព្យូទ័រ វានៅតែចាំ។

### ឧទាហរណ៍៖ រាប់ចំនួនដង

${playJs(`
const before = Number(localStorage.getItem("visits"));
const now = before + 1;

localStorage.setItem("visits", now);

console.log(\`អ្នកមកទីនេះ \${now} ដង\`);
`)}

ចុច **ដំណើរការ** ច្រើនដង។ លេខកើន ទោះកូដចាប់ផ្ដើមពីដើមរាល់ដង! ចុច **កូដដើម** ដើម្បីសម្អាត។

${table(
  ['កូដ', 'ធ្វើអ្វី?'],
  [
    ['`localStorage.setItem("name", "ដារ៉ា")`', 'កត់ចុះ'],
    ['`localStorage.getItem("name")`', 'អាន។ គ្មាន ឲ្យ `null`'],
    ['`localStorage.removeItem("name")`', 'លុបមួយ'],
    ['`localStorage.clear()`', 'លុបទាំងអស់'],
  ],
)}

\`"name"\` ហៅថា **key** (កូនសោ)៖ ឈ្មោះដែលអ្នកប្រើដើម្បីរកវាវិញ។

> ក្នុងកន្លែងសរសេរកូដនេះ ការចងចាំនៅតែពេលមេរៀនបើក។ ក្នុងទំព័ររបស់អ្នកផ្ទាល់ វានៅយូរ។

## វារក្សាទុកតែអក្សរ

### ឧទាហរណ៍៖ លេខក្លាយជាអក្សរ

${playJs(`
localStorage.setItem("score", 10);

const score = localStorage.getItem("score");
console.log(typeof score);
console.log(score + 5);
console.log(Number(score) + 5);
`)}

\`getItem\` ឲ្យអក្សរជានិច្ច ដូច \`input.value\`។ បំប្លែងដោយ \`Number()\`។

## បញ្ជី និងវត្ថុ៖ JSON

ចុះបញ្ជី? បើរក្សាទុកវត្ថុផ្ទាល់ អ្នកបានតែ \`"[object Object]"\` ហើយទិន្នន័យបាត់។ យើងត្រូវបំប្លែងវាជាអក្សរដោយ **JSON**៖

### ឧទាហរណ៍៖ វេចខ្ចប់ និងបើក

${playJs(`
const student = { name: "ម៉ាលី", scores: [80, 95] };

const text = JSON.stringify(student);
console.log(typeof text);
console.log(text);

const copy = JSON.parse(text);
console.log(copy.name);
console.log(copy.scores[1]);
`)}

- \`JSON.stringify\` **វេចខ្ចប់** វត្ថុជាអក្សរ។
- \`JSON.parse\` **បើក** អក្សរជាវត្ថុវិញ។

JSON មើលទៅដូចវត្ថុ JavaScript តែឈ្មោះលក្ខណៈមាន \`" "\` ជានិច្ច។

## បញ្ជីដែលចងចាំ

លំនាំពីជំពូកទី 5 គឺ «ប្ដូរទិន្នន័យ → បង្ហាញ»។ បន្ថែមមួយជំហាន៖ **ប្ដូរ → រក្សាទុក → បង្ហាញ**។

### ឧទាហរណ៍៖ បញ្ជីទិញឥវ៉ាន់ដែលមិនភ្លេច

${playPage(
  `
<form id="form">
  <label for="item">របស់ត្រូវទិញ</label>
  <input id="item" required>
  <button>បន្ថែម</button>
</form>
<ul id="list"></ul>
<button id="clear">សម្អាតទាំងអស់</button>
`,
  `
let items = JSON.parse(localStorage.getItem("shopping")) ?? [];

const list = document.querySelector("#list");
const input = document.querySelector("#item");

function show() {
  list.replaceChildren();
  for (const item of items) {
    const row = document.createElement("li");
    row.textContent = item;
    list.append(row);
  }
}

function saveAndShow() {
  localStorage.setItem("shopping", JSON.stringify(items));
  show();
}

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  items.push(input.value);
  event.target.reset();
  saveAndShow();
});

document.querySelector("#clear").addEventListener("click", () => {
  items = [];
  saveAndShow();
});

show();
`,
)}

បន្ថែមរបស់ពីរបី រួចចុច **ដំណើរការ**។ បញ្ជីនៅដដែល!

បន្ទាត់ទីមួយសំខាន់៖ លើកដំបូង \`getItem\` ឲ្យ \`null\` ហើយ \`JSON.parse(null)\` ក៏ឲ្យ \`null\`។ សញ្ញា \`??\` មានន័យថា «បើខាងឆ្វេងគ្មានអ្វី យកខាងស្ដាំ»។ ដូច្នេះយើងចាប់ពីបញ្ជីទទេ។

## អ្វីមិនគួររក្សាទុក

${table(
  ['ល្អ', 'មិនល្អ'],
  [
    ['ពណ៌ដែលជ្រើស (ភ្លឺ/ងងឹត)', 'លេខសម្ងាត់'],
    ['បញ្ជីកិច្ចការ', 'លេខកាតធនាគារ'],
    ['ពិន្ទុខ្ពស់បំផុតក្នុងល្បែង', 'ព័ត៌មានសម្ងាត់របស់អ្នកដទៃ'],
  ],
)}

- អ្នកណាប្រើ browser នេះ ក៏អានវាបាន។
- វានៅតែក្នុង **ឧបករណ៍នេះ**។ ទូរស័ព្ទ និងកុំព្យូទ័រមិនឃើញគ្នាទេ។
- អ្នកប្រើអាចលុបវាពេលណាក៏បាន។ កុំទុកអ្វីដែលបាត់មិនបាន។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`JSON.stringify\`** — ទទួលបាន \`"[object Object]"\`។
- **ភ្លេច \`JSON.parse\`** — អ្នកមានអក្សរ ដូច្នេះ \`items.push\` ឲ្យ \`TypeError\`។
- **ភ្លេច \`?? []\`** — លើកដំបូង \`items\` គឺ \`null\`។
- **Key មិនដូចគ្នា** — \`"Shopping"\` និង \`"shopping"\` ខុសគ្នា។
- **ប្ដូរបញ្ជី តែមិនរក្សាទុក** — ទំព័រត្រឹមត្រូវ តែបាត់ពេលផ្ទុកឡើងវិញ។
`,
  task: `
បង្កើតប៊ូតុងប្ដូរពណ៌ដែលចងចាំ៖

1. ចុចប៊ូតុង បិទ ឬបើក class \`dark\` លើ \`<main>\`។
2. រក្សាទុក \`"dark"\` ឬ \`"light"\` ក្រោម key \`"theme"\`។
3. ពេលកូដចាប់ផ្ដើម អានវា ហើយដាក់ពណ៌ត្រឹមត្រូវ។

សាក៖ ប្ដូរទៅងងឹត រួចចុច **ដំណើរការ**។ វាត្រូវនៅងងឹត។

${playPage(
  `
<main>
  <h1>គេហទំព័ររបស់ខ្ញុំ</h1>
  <button id="theme">ប្ដូរពណ៌</button>
</main>
`,
  `
const main = document.querySelector("main");
`,
  `
main {
  padding: 16px;
  background-color: white;
  color: black;
}

main.dark {
  background-color: #1e293b;
  color: white;
}
`,
)}
`,
  answer: `
${playPage(
  `
<main>
  <h1>គេហទំព័ររបស់ខ្ញុំ</h1>
  <button id="theme">ប្ដូរពណ៌</button>
</main>
`,
  `
const main = document.querySelector("main");

if (localStorage.getItem("theme") === "dark") {
  main.classList.add("dark");
}

document.querySelector("#theme").addEventListener("click", () => {
  main.classList.toggle("dark");

  if (main.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
`,
  `
main {
  padding: 16px;
  background-color: white;
  color: black;
}

main.dark {
  background-color: #1e293b;
  color: white;
}
`,
)}

នេះជាអក្សរធម្មតា ដូច្នេះមិនត្រូវការ JSON ទេ។ អ្នកនឹងដាក់ប៊ូតុងនេះក្នុងគេហទំព័ររបស់អ្នក នៅគម្រោងចុងក្រោយ។
`,
  keyPoints: [
    '`localStorage` ចាំទិន្នន័យ ក្រោយបិទទំព័រ។',
    'វារក្សាទុកតែអក្សរ។ លេខត្រូវ `Number()` ពេលអាន។',
    'បញ្ជី និងវត្ថុ៖ `JSON.stringify` និង `JSON.parse`។',
    'លើកដំបូងគ្មានអ្វី ដូច្នេះប្រើ `?? []`។',
    'កុំរក្សាទុកលេខសម្ងាត់ ឬរឿងសម្ងាត់។',
  ],
  questions: [
    mc(
      'កូដណារក្សាទុកឈ្មោះ?',
      [
        ['`localStorage.setItem("name", "សុខា")`', true],
        ['`localStorage.getItem("name", "សុខា")`', false],
        ['`localStorage.save("សុខា")`', false],
        ['`localStorage("name") = "សុខា"`', false],
      ],
      '`setItem` ទទួល key និងតម្លៃ។',
    ),
    mc(
      '`getItem` រកមិនឃើញ key ឲ្យអ្វី?',
      [
        ['`null`', true],
        ['`""`', false],
        ['`0`', false],
        ['សារកំហុស', false],
      ],
      'ដូច្នេះយើងប្រើ `??` ដើម្បីផ្ដល់តម្លៃដំបូង។',
    ),
    mc(
      'រក្សាទុកលេខ 7 រួចអានវិញ។ `getItem("n") + 1` ឲ្យអ្វី?',
      [
        ['`"71"`', true],
        ['`8`', false],
        ['`7`', false],
        ['`NaN`', false],
      ],
      'វាជាអក្សរ ដូច្នេះ `+` តភ្ជាប់។',
    ),
    mc(
      'អ្វីបំប្លែងបញ្ជីជាអក្សរ មុនរក្សាទុក?',
      [
        ['`JSON.stringify(list)`', true],
        ['`JSON.parse(list)`', false],
        ['`Number(list)`', false],
        ['`list.trim()`', false],
      ],
      '`parse` ធ្វើបញ្ច្រាស ពេលអាន។',
    ),
    mc(
      '`null ?? []` ឲ្យអ្វី?',
      [
        ['`[]`', true],
        ['`null`', false],
        ['`true`', false],
        ['`"null"`', false],
      ],
      'ខាងឆ្វេងគ្មានអ្វី ដូច្នេះយកខាងស្ដាំ។',
    ),
    mc(
      'អ្វីសមរក្សាទុកក្នុង `localStorage`?',
      [
        ['ពណ៌ដែលអ្នកប្រើជ្រើស', true],
        ['លេខសម្ងាត់', false],
        ['លេខកាតធនាគារ', false],
        ['លេខកូដ PIN', false],
      ],
      'អ្នកណាប្រើ browser នោះ ក៏អានវាបាន។',
    ),
    trueFalse(
      'ទិន្នន័យក្នុង `localStorage` បាត់ពេលបិទ browser។',
      false,
      'វានៅរហូតដល់លុប។',
    ),
    trueFalse(
      '`localStorage` លើទូរស័ព្ទ និងកុំព្យូទ័ររបស់អ្នកតែមួយ ចែករំលែកគ្នា។',
      false,
      'ឧបករណ៍ និង browser នីមួយៗមានរបស់ខ្លួន។',
    ),
    trueFalse(
      '`JSON.parse` បំប្លែងអក្សរ JSON ជាវត្ថុ ឬបញ្ជី។',
      true,
      'ក្រោយនោះ អ្នកប្រើ `push` ឬ `.name` បាន។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីអាន៖ `localStorage.____Item("theme")`',
      ['get'],
      '`getItem` អាន ហើយ `setItem` កត់ចុះ។',
    ),
  ],
});
