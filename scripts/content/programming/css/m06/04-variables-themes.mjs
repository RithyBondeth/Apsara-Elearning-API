import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_VARIABLES_THEMES = lesson({
  title: 'អថេរ CSS និងផ្ទៃភ្លឺ-ងងឹត',
  slug: 'css-variables-themes',
  minutes: 50,
  objectives: [
    'បង្កើត និងប្រើអថេរ CSS។',
    'ប្ដូរពណ៌ទំព័រទាំងមូលពីកន្លែងតែមួយ។',
    'បង្កើតផ្ទៃងងឹតតាមការកំណត់ឧបករណ៍។',
  ],
  body: `
## ពណ៌ដដែល សរសេរ 20 ដង

ស្រមៃថាអ្នកប្រើ \`#0f766e\` ក្នុង 20 កន្លែង។ ថ្ងៃមួយអ្នកចង់ប្ដូរទៅពណ៌ខៀវ។ ត្រូវកែ 20 ដង ហើយប្រហែលភ្លេចមួយ!

**អថេរ** (variable) ដូចប្រអប់មានស្លាកឈ្មោះ។ ដាក់ពណ៌ក្នុងប្រអប់ រួចហៅតាមឈ្មោះ៖

${code(
  `
:root {
  --main: #0f766e;
}

h1 {
  color: var(--main);
}
`,
  'css',
)}

- \`:root\` គឺ \`<html>\`។ អថេរដែលដាក់ទីនេះប្រើបានគ្រប់កន្លែង។
- ឈ្មោះចាប់ផ្ដើមដោយ \`--\` ជានិច្ច។
- \`var()\` យកតម្លៃមកប្រើ។

### ឧទាហរណ៍៖ ប្ដូរតែមួយកន្លែង

${playCss(
  `
<header>ហាងកាហ្វេភូមិ</header>
<h1>កាហ្វេស្រស់រាល់ព្រឹក</h1>
<p>លីងដោយដៃពីមណ្ឌលគិរី។</p>
<a class="button" href="contact.html">កុម្ម៉ង់</a>
`,
  `
:root {
  --main: #0f766e;
  --space: 1rem;
}

header {
  color: white;
  background-color: var(--main);
  padding: var(--space);
}

h1 {
  border-left: 6px solid var(--main);
  padding-left: var(--space);
}

.button {
  color: white;
  background-color: var(--main);
  display: inline-block;
  padding: 0.75rem var(--space);
  border-radius: 8px;
}
`,
)}

ប្ដូរ \`#0f766e\` ក្នុង \`:root\` ទៅ \`#7c2d12\`។ បីកន្លែងប្ដូរព្រមគ្នា!

## ដាក់ឈ្មោះតាមតួនាទី

${table(
  ['ឈ្មោះ', 'ល្អទេ?', 'ហេតុអ្វី'],
  [
    ['`--green`', 'មិនសូវល្អ', 'បើប្ដូរទៅខៀវ ឈ្មោះកុហក'],
    ['`--main`', 'ល្អ', 'តួនាទីមិនប្ដូរ'],
    ['`--text`, `--page`, `--card`', 'ល្អ', 'ដឹងភ្លាមថាប្រើនៅណា'],
  ],
)}

ឈ្មោះដែលមានតួនាទីសំខាន់ខ្លាំង ព្រោះឥឡូវយើងនឹងធ្វើ **ផ្ទៃងងឹត**។

## ផ្ទៃងងឹតតាមឧបករណ៍

ទូរស័ព្ទមានការកំណត់ Light និង Dark។ Media query អាចសួរវា៖

${code(
  `
:root {
  --page: #ffffff;
  --text: #222222;
}

@media (prefers-color-scheme: dark) {
  :root {
    --page: #0f172a;
    --text: #f1f5f9;
  }
}

body {
  color: var(--text);
  background-color: var(--page);
}
`,
  'css',
)}

យើងប្ដូរតែ **តម្លៃអថេរ**។ ច្បាប់ \`body\` នៅដដែល ហើយទំព័រទាំងមូលប្ដូរតាម។

### ឧទាហរណ៍៖ ទំព័រតាមការកំណត់របស់អ្នក

${playCss(
  `
<h1>កំណត់ហេតុរាត្រី</h1>
<div class="card">
  <p>យប់នេះមេឃស្រឡះ។ ខ្ញុំរាប់ផ្កាយបាន 53។</p>
</div>
`,
  `
:root {
  color-scheme: light dark;
  --page: #ffffff;
  --card: #f1f5f9;
  --text: #222222;
  --main: #0f766e;
}

@media (prefers-color-scheme: dark) {
  :root {
    --page: #0f172a;
    --card: #1e293b;
    --text: #f1f5f9;
    --main: #5eead4;
  }
}

body {
  color: var(--text);
  background-color: var(--page);
  padding: 1rem;
}

h1 {
  color: var(--main);
}

.card {
  background-color: var(--card);
  padding: 1rem;
  border-radius: 12px;
}
`,
)}

ដើម្បីសាក ប្ដូរ Light ឬ Dark ក្នុង **ការកំណត់ទូរស័ព្ទ ឬកុំព្យូទ័ររបស់អ្នក**។ ប៊ូតុងព្រះអាទិត្យ-ព្រះចន្ទរបស់កម្មវិធីសរសេរកូដនេះ **មិន** ប្ដូរវាទេ។

\`color-scheme: light dark\` ប្រាប់ browser ឲ្យធ្វើរបារអូស និងប្រអប់បំពេញងងឹតតាមដែរ។

## ប៊ូតុងប្ដូរដោយខ្លួនឯង

យើងអាចឲ្យអ្នកអានជ្រើស ដោយប្រើ checkbox និង \`:has()\`។ \`:root:has(#dark:checked)\` អាន៖ «ទំព័រដែលមាន \`#dark\` ដែលបានធីក»។

### ឧទាហរណ៍៖ ធីកដើម្បីងងឹត

${playCss(
  `
<label><input type="checkbox" id="dark"> ផ្ទៃងងឹត</label>
<h1>បណ្ណាល័យភូមិ</h1>
<div class="card">
  <p>បើករាល់ថ្ងៃ ពីម៉ោង 8 ដល់ម៉ោង 5។</p>
  <a href="contact.html">សួរព័ត៌មាន</a>
</div>
`,
  `
:root {
  --page: #ffffff;
  --card: #f1f5f9;
  --text: #222222;
  --main: #0f766e;
}

:root:has(#dark:checked) {
  --page: #0f172a;
  --card: #1e293b;
  --text: #f1f5f9;
  --main: #5eead4;
}

body {
  color: var(--text);
  background-color: var(--page);
  padding: 1rem;
  transition: background-color 200ms;
}

h1,
a {
  color: var(--main);
}

.card {
  background-color: var(--card);
  padding: 1rem;
  border-radius: 12px;
}
`,
)}

ប៉ុន្តែពេលបើកទំព័រម្ដងទៀត វាភ្លេចជម្រើស។ ដើម្បីចងចាំ ត្រូវការ JavaScript។

## ផ្ទៃងងឹតល្អ

- កុំប្រើខ្មៅពេញ \`#000000\` ជាមួយស \`#ffffff\`។ ពណ៌ប្រផេះចាស់ស្រួលភ្នែកជាង។
- ពណ៌មេត្រូវ **ភ្លឺជាង**៖ \`#0f766e\` ពិបាកអានលើផ្ទៃងងឹត ដូច្នេះយើងប្រើ \`#5eead4\`។
- ស្រមោលស្ទើរមើលមិនឃើញ។ ប្រើផ្ទៃកាតភ្លឺជាងទំព័របន្តិច។

## កំហុសដែលជួបញឹកញាប់

- **\`color: --main;\`** — ខ្វះ \`var()\`។
- **\`main: teal;\`** — ឈ្មោះអថេរត្រូវមាន \`--\`។
- **អក្សរតូច-ធំ** — \`--Main\` និង \`--main\` ជាអថេរពីរផ្សេងគ្នា។
- **ពណ៌ខ្លះនៅភ្លឺក្នុងផ្ទៃងងឹត** — កន្លែងនោះមិនទាន់ប្រើអថេរ។
`,
  task: `
ធ្វើឲ្យទំព័រនេះមានផ្ទៃងងឹត៖

1. បង្កើតអថេរ \`--page\`, \`--text\` និង \`--main\` ក្នុង \`:root\` ពីពណ៌ដែលមានស្រាប់។
2. ប្រើអថេរក្នុង \`body\`, \`h1\` និង \`.line\`។
3. ពេលធីក \`#dark\`៖ \`--page: #0f172a\`, \`--text: #f1f5f9\`, \`--main: #fdba74\`។

${playCss(
  `
<label><input type="checkbox" id="dark"> ផ្ទៃងងឹត</label>
<h1>រឿងព្រេងមុនចូលគេង</h1>
<p class="line">កាលពីព្រេងនាយ មានទន្សាយមួយឆ្លាតវៃរស់នៅក្បែរព្រៃ។</p>
`,
  `
body {
  color: #222222;
  background-color: #fffaf0;
  padding: 1rem;
}

h1 {
  color: #7c2d12;
}

.line {
  border-left: 6px solid #7c2d12;
  padding-left: 1rem;
}
`,
)}
`,
  answer: `
${playCss(
  `
<label><input type="checkbox" id="dark"> ផ្ទៃងងឹត</label>
<h1>រឿងព្រេងមុនចូលគេង</h1>
<p class="line">កាលពីព្រេងនាយ មានទន្សាយមួយឆ្លាតវៃរស់នៅក្បែរព្រៃ។</p>
`,
  `
:root {
  --page: #fffaf0;
  --text: #222222;
  --main: #7c2d12;
}

:root:has(#dark:checked) {
  --page: #0f172a;
  --text: #f1f5f9;
  --main: #fdba74;
}

body {
  color: var(--text);
  background-color: var(--page);
  padding: 1rem;
}

h1 {
  color: var(--main);
}

.line {
  border-left: 6px solid var(--main);
  padding-left: 1rem;
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** ដាក់ពណ៌ទាំងអស់ជាអថេរក្នុង \`:root\` រួចបន្ថែមផ្ទៃងងឹតដោយ \`prefers-color-scheme\`។ វាដំណើរការលើទំព័រទាំងបី ដោយមិនប៉ះ HTML។
`,
  keyPoints: [
    'បង្កើតអថេរដោយ `--ឈ្មោះ` ហើយប្រើដោយ `var(--ឈ្មោះ)`។',
    'អថេរក្នុង `:root` ប្រើបានគ្រប់កន្លែង។',
    'ដាក់ឈ្មោះតាមតួនាទី មិនមែនតាមពណ៌។',
    '`prefers-color-scheme: dark` តាមការកំណត់ឧបករណ៍។',
    'ក្នុងផ្ទៃងងឹត ប្ដូរតែតម្លៃអថេរ។',
  ],
  questions: [
    mc(
      'កូដណាបង្កើតអថេរត្រឹមត្រូវ?',
      [
        ['`--main: #0f766e;`', true],
        ['`main: #0f766e;`', false],
        ['`var(main): #0f766e;`', false],
        ['`$main = #0f766e;`', false],
      ],
      'ឈ្មោះអថេរ CSS ចាប់ផ្ដើមដោយ `--`។',
    ),
    mc(
      'កូដណាប្រើអថេរ `--main` ត្រឹមត្រូវ?',
      [
        ['`color: var(--main);`', true],
        ['`color: --main;`', false],
        ['`color: var(main);`', false],
        ['`color: (--main);`', false],
      ],
      'ត្រូវការ `var()` និង `--`។',
    ),
    mc(
      '`:root` គឺធាតុណា?',
      [
        ['`<html>`', true],
        ['`<head>`', false],
        ['`<main>`', false],
        ['`<footer>`', false],
      ],
      'វាជាធាតុខាងក្រៅបំផុត ដូច្នេះអថេរទៅដល់គ្រប់កន្លែង។',
    ),
    mc(
      'ឈ្មោះអថេរណាល្អបំផុតសម្រាប់ពណ៌មេ ដែលអាចប្ដូរនៅថ្ងៃក្រោយ?',
      [
        ['`--main`', true],
        ['`--green`', false],
        ['`--x`', false],
        ['`--color-number-seven`', false],
      ],
      'តួនាទីមិនប្ដូរ ទោះពណ៌ប្ដូរ។',
    ),
    mc(
      'Media query ណាពិនិត្យថាឧបករណ៍ប្រើផ្ទៃងងឹត?',
      [
        ['`@media (prefers-color-scheme: dark)`', true],
        ['`@media (dark: true)`', false],
        ['`@media (min-width: dark)`', false],
        ['`@media (background: black)`', false],
      ],
      'វាអានការកំណត់ Light ឬ Dark របស់ឧបករណ៍។',
    ),
    mc(
      'ក្នុងផ្ទៃងងឹត កាតមួយនៅតែស។ មូលហេតុទំនងអ្វី?',
      [
        ['កាតប្រើពណ៌ផ្ទាល់ មិនមែនអថេរ', true],
        ['កាតមាន padding', false],
        ['អថេរច្រើនពេក', false],
        ['កាតជា `<div>`', false],
      ],
      'មានតែកន្លែងដែលប្រើ `var()` ទេដែលប្ដូរតាម។',
    ),
    trueFalse(
      '`--Main` និង `--main` ជាអថេរតែមួយ។',
      false,
      'ឈ្មោះអថេរបែងចែកអក្សរតូច និងធំ។',
    ),
    trueFalse(
      'អថេរ CSS ប្រើបានសម្រាប់គម្លាតដែរ មិនមែនតែពណ៌។',
      true,
      'ឧទាហរណ៍៖ `--space: 1rem;`។',
    ),
    trueFalse(
      'ពណ៌មេចាស់ៗពីផ្ទៃភ្លឺ តែងតែអានស្រួលលើផ្ទៃងងឹត។',
      false,
      'ត្រូវជ្រើសពណ៌ភ្លឺជាង ដើម្បីរក្សា contrast។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `background-color: ___(--page);`',
      ['var', 'Var', 'VAR'],
      '`var()` យកតម្លៃអថេរមកប្រើ។',
    ),
  ],
});
